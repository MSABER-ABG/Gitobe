(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[64996], { 1961: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => o });
  var r = "uppy-file-input", a = n(53239), i = n(9628);
  function o(e2) {
    var t2 = (0, i.v1)();
    return (0, a.useMemo)(function() {
      return (function(e3) {
        var t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = function() {
          var e4 = document.getElementById(r);
          null == e4 || e4.click();
        }, a2 = function(t4) {
          var n3 = t4.target, r2 = Array.from(n3.files || []);
          r2.length && (e3.uppy.addFiles(r2.map(function(e4) {
            return { name: e4.name, type: e4.type, data: e4 };
          })), n3.value = "");
        };
        return { getInputProps: function() {
          var e4;
          return { id: r, type: "file", multiple: null == (e4 = t3.multiple) || e4, accept: t3.accept, onChange: a2 };
        }, getButtonProps: function() {
          return { type: "button", onClick: n2 };
        } };
      })(t2, e2);
    }, [t2, null == e2 ? void 0 : e2.accept, null == e2 ? void 0 : e2.multiple, e2]);
  }
}, 11230: (e, t) => {
  var n;
  !(function() {
    "use strict";
    var r = {}.hasOwnProperty;
    function a() {
      for (var e2 = "", t2 = 0; t2 < arguments.length; t2++) {
        var n2 = arguments[t2];
        n2 && (e2 = i(e2, (function(e3) {
          if ("string" == typeof e3 || "number" == typeof e3) return e3;
          if ("object" != typeof e3) return "";
          if (Array.isArray(e3)) return a.apply(null, e3);
          if (e3.toString !== Object.prototype.toString && !e3.toString.toString().includes("[native code]")) return e3.toString();
          var t3 = "";
          for (var n3 in e3) r.call(e3, n3) && e3[n3] && (t3 = i(t3, n3));
          return t3;
        })(n2)));
      }
      return e2;
    }
    function i(e2, t2) {
      return t2 ? e2 ? e2 + " " + t2 : e2 + t2 : e2;
    }
    e.exports ? (a.default = a, e.exports = a) : void 0 === (n = (function() {
      return a;
    }).apply(t, [])) || (e.exports = n);
  })();
}, 22690: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => r });
  let r = (e2) => e2.flatMap((e3) => 0 === e3.attachments.length ? e3.uploadId ? [e3.uploadId] : [] : e3.attachments.filter((e4) => !!e4.uploadId).map((e4) => e4.uploadId));
}, 24633: (e, t, n) => {
  "use strict";
  n.d(t, { a: () => a });
  var r = n(53239);
  function a() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 768, [t2, n2] = (0, r.useState)(() => window.matchMedia("(max-width: ".concat(e2, "px)")).matches);
    return (0, r.useEffect)(() => {
      let t3 = window.matchMedia("(max-width: ".concat(e2, "px)")), r2 = (e3) => n2(e3.matches);
      return t3.addEventListener("change", r2), () => t3.removeEventListener("change", r2);
    }, [e2]), t2;
  }
}, 27809: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => o });
  var r = n(78773), a = n(84908), i = n(78370);
  function o() {
    let { webApiClient: e2 } = (0, i.p)();
    return (0, r.useMutation)({ mutationFn: async (t2) => {
      let { libraryId: n2, uploadId: r2, collectionId: i2, vectorizationEnabled: o2 } = t2;
      return await e2.post("".concat(a.m4).concat(n2, "/items/from-upload"), { uploadId: r2, collectionId: i2, vectorizationEnabled: o2 });
    } });
  }
}, 29867: (e, t, n) => {
  "use strict";
  n.d(t, { H: () => o, L: () => l });
  var r = n(78773), a = n(84908), i = n(78370);
  let o = "library-collection-list";
  function l(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], { webApiClient: n2 } = (0, i.p)();
    return (0, r.useQuery)({ queryKey: [o, e2], queryFn: async () => {
      let t3 = await n2.get("/api/v1/libraries/".concat(e2, "/collections"));
      return a.E_.parse(t3);
    }, enabled: !!e2 && t2, retry: false, refetchOnWindowFocus: false, staleTime: 3e5 });
  }
}, 30918: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => i });
  var r = n(53239), a = n(76890);
  function i(e2, t2) {
    var n2 = (0, r.useMemo)(function() {
      return e2.store.subscribe.bind(e2.store);
    }, [e2.store]), i2 = (0, r.useCallback)(function() {
      return e2.store.getState();
    }, [e2.store]);
    return (0, a.useSyncExternalStoreWithSelector)(n2, i2, i2, t2);
  }
}, 41112: (e, t, n) => {
  "use strict";
  n.d(t, { L5: () => d, QP: () => o, nj: () => u, nn: () => s, p6: () => l, vu: () => c });
  var r = n(16669), a = n(50692), i = n(85753);
  let o = (0, r.I4)("div", { position: "absolute", left: 0, zIndex: 1, top: 0, display: "flex", width: "100%", alignItems: "center", paddingTop: (0, a.D)(8), variants: { showBackDropFilter: { true: { backdropFilter: "blur(1px)", left: 2, top: 2, borderRadius: 12, width: "calc(100% - 4px)" } }, isOnDashboardBackDrop: { true: { height: "46px", top: "auto", bottom: 0, justifyContent: "flex-start", width: "auto", left: 40, right: "auto", backdropFilter: "none", "& > div": { width: "fit-content" }, paddingTop: 0 } }, isUngated: { true: {} }, shouldShowPaywall: { true: {} }, stackAbove: { true: {} }, isExtension: { true: { zIndex: 0 } } }, compoundVariants: [{ isOnDashboardBackDrop: true, isUngated: true, css: { "@sm": { right: 60, "& > div": { width: "100%" } } } }, { isOnDashboardBackDrop: true, shouldShowPaywall: true, css: { left: 40, right: "auto" } }] }), l = (0, r.I4)("div", { gap: (0, a.D)(8), display: "flex", width: "100%", paddingLeft: 0 }), s = (0, r.I4)("div", { display: "flex", gap: (0, a.D)(8), alignItems: "center", overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }), c = (0, r.I4)("div", { maxWidth: 100, flexShrink: 0, display: "flex", alignItems: "center", gap: (0, a.D)(4), backgroundColor: r.w4.colors.white, borderRadius: 6, padding: (0, a.D)(3), paddingLeft: (0, a.D)(3), fontSize: (0, a.D)(12), fontWeight: 500, color: r.w4.colors.gray12, cursor: "pointer", border: "1px solid ".concat(r.w4.colors.gray5), transition: "background 0.2s ease", maxHeight: 32, "&:hover": { backgroundColor: r.w4.colors.blue3 }, span: { whiteSpace: "nowrap", textOverflow: "ellipsis", overflow: "hidden", display: "block" }, "&:first-child": { marginLeft: (0, a.D)(10) }, "&:last-child": { marginRight: (0, a.D)(5) }, variants: { variant: { default: {}, loading: { color: r.w4.colors.blue12, backgroundColor: r.w4.colors.blue2 }, error: { color: r.w4.colors.blue9, backgroundColor: r.w4.colors.red2 } } } }), d = (0, r.I4)("div", { width: (0, a.D)(20), height: (0, a.D)(20), minWidth: (0, a.D)(20), display: "flex", alignItems: "center", justifyContent: "center", fontSize: (0, a.D)(12), position: "relative", color: r.w4.colors.white, variants: { variant: { add: { background: r.w4.colors.white, border: "1px solid ".concat(r.w4.colors.gray10), color: r.w4.colors.gray12, fontSize: (0, a.D)(16) }, doc: {} } } }), u = (0, r.I4)(i.$, { background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: r.w4.colors.gray12, borderRadius: 4, boxShadow: "none", "&:hover": { background: r.w4.colors.gray6, opacity: 0.7 } });
}, 42984: (e, t, n) => {
  "use strict";
  n.d(t, { w: () => B });
  var r = n(80263), a = n(53239), i = n(16669), o = n(50692), l = n(85753), s = n(77651), c = n(65e3), d = n(84908), u = n(22543);
  let h = (e2) => (0, r.jsx)("svg", { width: e2.width || "21", height: e2.height || "16", viewBox: "0 0 21 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", color: "currentcolor", ...e2, children: (0, r.jsx)("path", { d: "M2.44875 13.8L4.32375 7.8H18.5512L16.6762 13.8H2.44875ZM9.6 15.6H16.68C17.4675 15.6 18.165 15.09 18.3975 14.3362L20.2725 8.33625C20.6362 7.1775 19.77 6 18.555 6H4.3275C3.54 6 2.8425 6.51 2.61 7.26375L1.8 9.84V2.4C1.8 2.07 2.07 1.8 2.4 1.8H7.60125C7.7325 1.8 7.85625 1.84125 7.96125 1.92L9.40125 3C9.91875 3.39 10.5525 3.6 11.2012 3.6H15.6C15.93 3.6 16.2 3.87 16.2 4.2H18C18 2.87625 16.9237 1.8 15.6 1.8H11.2012C10.9425 1.8 10.6875 1.7175 10.4812 1.56L9.04125 0.48C8.625 0.16875 8.1225 0 7.60125 0H2.4C1.07625 0 0 1.07625 0 2.4V13.2C0 14.5237 1.07625 15.6 2.4 15.6H9.6Z", fill: e2.color || "#5D6A81" }) }), g = (e2) => {
    let { collection: t2, folderWidth: n2, folderHeight: a2 } = e2;
    switch ((0, u._)(t2)) {
      case u.A.REFERENCES:
        return (0, r.jsx)(s.I, { name: "IconReference", variant: "regular" });
      case u.A.PAPERPAL_DOCS:
        return (0, r.jsx)(s.I, { name: "paperpalDocs", variant: "regular" });
      case u.A.UPLOADS:
        return (0, r.jsx)(s.I, { name: "paperclipVertical", variant: "regular" });
      case u.A.FOLDER:
        return (0, r.jsx)(h, { width: n2, height: a2 });
    }
  }, p = (e2) => {
    var t2;
    return !!e2.locked && (null == (t2 = e2.name) ? void 0 : t2.trim().toLowerCase()) === d.Oh.PAPERPAL_DOCUMENTS;
  };
  var m = n(94892);
  let f = (e2, t2) => {
    let [n2, r2] = (0, m.Q)(), [i2, o2] = (0, a.useState)(""), l2 = i2.trim().toLowerCase(), s2 = l2.length > 0, c2 = (0, a.useMemo)(() => {
      let r3 = (function e3(t3, n3) {
        let r4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, a2 = [];
        for (let o3 of t3) {
          var i3;
          a2.push({ collection: o3, depth: r4 }), (null == (i3 = o3.children) ? void 0 : i3.length) && !n3.has(o3.id) && a2.push(...e3(o3.children, n3, r4 + 1));
        }
        return a2;
      })(e2, n2).filter((e3) => !p(e3.collection));
      return t2 ? [{ collection: t2, depth: 0 }, ...r3] : r3;
    }, [e2, n2, t2]), d2 = (0, a.useMemo)(() => s2 ? (function e3(t3) {
      let n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, r3 = [];
      for (let i3 of t3) {
        var a2;
        r3.push({ collection: i3, depth: n3 }), (null == (a2 = i3.children) ? void 0 : a2.length) && r3.push(...e3(i3.children, n3 + 1));
      }
      return r3;
    })(e2).filter((e3) => {
      let { collection: t3 } = e3;
      return t3.name.toLowerCase().includes(l2) && !p(t3);
    }) : [], [e2, s2, l2]);
    return { search: i2, setSearch: o2, isSearching: s2, collapsedIds: n2, toggleExpand: r2, rows: s2 ? d2 : c2 };
  };
  var x = n(84118);
  let w = (0, i.I4)("div", { paddingInline: (0, o.D)(8), marginTop: (0, o.D)(12), position: "relative", fontFamily: i.w4.fonts.sansSerif, variants: { isInline: { true: { marginTop: 0, "@sm": { flex: 1, minWidth: 0, paddingInline: 0 } } } } }), v = (0, i.I4)("button", { display: "flex", alignItems: "center", justifyContent: "center", gap: (0, o.D)(6), padding: "".concat((0, o.D)(6), " ").concat((0, o.D)(12)), border: "none", borderRadius: (0, o.D)(8), background: i.w4.colors.gray2, fontSize: (0, o.D)(14), fontWeight: 500, color: i.w4.colors.blue11, cursor: "pointer", width: "100%", height: (0, o.D)(32), "&:hover": { backgroundColor: i.w4.colors.blue2 }, "&:disabled": { backgroundColor: i.w4.colors.gray3, color: i.w4.colors.gray9, opacity: 0.4 }, variants: { isInline: { true: { width: (0, o.D)(200), gap: (0, o.D)(16), padding: "".concat((0, o.D)(4), " ").concat((0, o.D)(8)), borderRadius: (0, o.D)(6), border: "".concat((0, o.D)(1), " solid ").concat(i.w4.colors.gray7), background: "transparent", lineHeight: (0, o.D)(24), "@sm": { width: "100%", justifyContent: "space-between" } } }, fullWidth: { true: { width: "100%", justifyContent: "space-between" } } } }), b = (0, i.I4)("span", { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "left", flex: 1, minWidth: 0, gap: (0, o.D)(6), display: "flex", alignItems: "center", justifyContent: "flex-start", fontFamily: "IBM Plex Sans", fontWeight: 500, fontStyle: "Medium", fontSize: "14px", leadingTrim: "NONE", lineHeight: "24px", letterSpacing: "0px", color: i.w4.colors.gray12, "& svg": { color: "".concat(i.w4.colors.gray11, " !important") }, variants: { isInline: { true: { color: i.w4.colors.blue11 } } } }), y = (0, i.I4)("div", { position: "absolute", top: "100%", left: (0, o.D)(0), right: (0, o.D)(0), zIndex: 1e3, backgroundColor: "white", border: "1px solid ".concat(i.w4.colors.gray7), borderRadius: (0, o.D)(6), boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)", display: "flex", flexDirection: "column", maxHeight: (0, o.D)(316), marginTop: (0, o.D)(4), variants: { isInline: { true: { right: "auto", minWidth: (0, o.D)(260), width: "max-content", maxWidth: (0, o.D)(300), "@sm": { right: (0, o.D)(0), width: "auto", minWidth: 0, maxWidth: "none" } } }, fullWidth: { true: { right: (0, o.D)(0), width: "auto", minWidth: 0, maxWidth: "none" } } } }), D = (0, i.I4)("div", { margin: "".concat((0, o.D)(0), " ").concat((0, o.D)(10)), padding: "".concat((0, o.D)(8), " ").concat((0, o.D)(0)), position: "relative", borderBottom: "1px solid ".concat(i.w4.colors.gray5), flexShrink: 0 }), j = (0, i.I4)("div", { position: "absolute", left: (0, o.D)(10), top: "50%", transform: "translateY(-50%)", color: i.w4.colors.gray9, pointerEvents: "none", fontSize: (0, o.D)(12) }), C = (0, i.I4)("input", { width: "100%", height: (0, o.D)(44), border: "1px solid ".concat(i.w4.colors.gray7), borderRadius: (0, o.D)(6), padding: "".concat((0, o.D)(6), " ").concat((0, o.D)(8)), paddingLeft: (0, o.D)(28), fontFamily: "inherit", fontSize: (0, o.D)(14), outline: "none", color: i.w4.colors.gray11, boxSizing: "border-box", "&::placeholder": { color: i.w4.colors.gray9 }, "&:focus": { borderColor: i.w4.colors.blue9 }, "@sm": { fontSize: (0, o.D)(16) }, variants: { isInline: { true: { height: (0, o.D)(32), "@sm": { height: (0, o.D)(36) } } } } }), I = (0, i.I4)("div", { flex: 1, overflowY: "auto", maxHeight: (0, o.D)(200), WebkitOverflowScrolling: "touch" }), k = "1px dotted ".concat(i.w4.colors.gray7), S = { top: "-".concat((0, o.D)(14)), borderLeft: k }, N = { "&::before, &::after": { content: '""', position: "absolute", left: "$$railX" }, "&::after": { top: "50%", width: "calc($$indentStep - ".concat((0, o.D)(8), ")"), borderTop: k } }, P = (0, i.I4)("div", { $$indentStep: (0, o.D)(16), $$railX: "calc(".concat((0, o.D)(16), " + (var(--indent-depth, 0) - 1) * $$indentStep)"), position: "relative", display: "flex", alignItems: "center", gap: (0, o.D)(8), padding: "".concat((0, o.D)(8), " ").concat((0, o.D)(12)), paddingLeft: "calc(".concat((0, o.D)(8), " + var(--indent-depth, 0) * $$indentStep)"), cursor: "pointer", height: (0, o.D)(40), fontSize: (0, o.D)(14), fontWeight: 500, color: i.w4.colors.gray12, transition: "background-color 0.15s", "&:hover": { backgroundColor: i.w4.colors.blue3 }, "@sm": { $$indentStep: (0, o.D)(8) }, variants: { active: { true: { backgroundColor: i.w4.colors.blue2, color: i.w4.colors.blue11 } }, rail: { full: { ...N, "&::before": { ...S, bottom: 0 } }, elbow: { ...N, "&::before": { ...S, height: (0, o.D)(34) } } } } }), T = (0, i.I4)("div", { display: "flex", alignItems: "center", gap: (0, o.D)(8), flex: 1, overflow: "hidden", cursor: "pointer" }), E = (0, i.I4)("span", { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }), W = (0, i.I4)("span", { display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, width: (0, o.D)(16), color: i.w4.colors.gray9 }), z = (0, i.I4)("button", { background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", color: i.w4.colors.gray9, flexShrink: 0, "&:hover": { color: i.w4.colors.gray12 } }), A = (0, i.I4)("span", { width: (0, o.D)(12), flexShrink: 0 }), F = (0, i.I4)("div", { display: "flex", justifyContent: "center", alignItems: "center", padding: (0, o.D)(16) }), R = (0, i.I4)("div", { padding: (0, o.D)(16), textAlign: "center", fontSize: (0, o.D)(13), color: i.w4.colors.gray9 }), M = (0, i.I4)("div", { borderTop: "1px solid ".concat(i.w4.colors.gray5), flexShrink: 0 }), L = (0, i.I4)(l.$, { display: "flex", alignItems: "center", justifyContent: "center", gap: (0, o.D)(6), border: "none", padding: "".concat((0, o.D)(8), " ").concat((0, o.D)(10)), background: "".concat(i.w4.colors.gray3, " !important"), fontSize: (0, o.D)(14), fontWeight: 500, borderRadius: (0, o.D)(0), color: i.w4.colors.blue11, cursor: "pointer", width: "100%", transition: "background-color 0.15s", height: (0, o.D)(40), "&:hover": { backgroundColor: "".concat(i.w4.colors.blue3, " !important"), borderRadius: (0, o.D)(0) } }), B = (e2) => {
    let { collections: t2, isCollectionsLoading: n2, selectedCollection: o2, onSelect: l2, onCreateCollection: d2, selectedCollectionCount: u2, isInline: h2 = false, fullWidth: p2 = false, libraryRoot: m2 } = e2, [k2, S2] = (0, a.useState)(false), { search: N2, setSearch: B2, isSearching: H, collapsedIds: U, toggleExpand: O, rows: $ } = f(t2, m2), _ = (0, a.useRef)(null);
    (0, a.useEffect)(() => {
      let e3 = (e4) => {
        _.current && !_.current.contains(e4.target) && (S2(false), B2(""));
      };
      return k2 && document.addEventListener("mousedown", e3), () => document.removeEventListener("mousedown", e3);
    }, [k2, B2]);
    let Y = (0, a.useCallback)((e3, t3) => {
      t3.stopPropagation(), O(e3);
    }, [O]), K = (0, a.useCallback)((e3) => {
      l2(e3), S2(false), B2("");
    }, [l2, B2]), Q = (0, a.useCallback)(() => {
      d2 && (d2(true), S2(false), B2(""));
    }, [d2, B2]);
    return (0, r.jsxs)(w, { ref: _, isInline: h2, children: [(0, r.jsxs)(v, { isInline: h2, fullWidth: p2, onClick: () => S2((e3) => !e3), disabled: n2, children: [(0, r.jsxs)(b, { isInline: h2, children: [null == o2 ? void 0 : o2.name, void 0 !== u2 && u2 > 0 && " (".concat(u2, ")")] }), (0, r.jsx)(s.I, { name: k2 ? "chevronUp" : "chevronDown", variant: "regular", width: h2 ? 14 : 12, height: h2 ? 14 : 12 })] }), k2 && (0, r.jsx)(y, { isInline: h2, fullWidth: p2, children: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)(D, { children: [(0, r.jsx)(j, { children: (0, r.jsx)(s.I, { name: "search", variant: "regular" }) }), (0, r.jsx)(C, { placeholder: "Search collections...", value: N2, onChange: (e3) => B2(e3.target.value), autoFocus: true, isInline: h2 })] }), (0, r.jsx)(I, { children: n2 ? (0, r.jsx)(F, { children: (0, r.jsx)(c.y, { size: 16, color: i.w4.colors.blue10 }) }) : 0 === $.length ? (0, r.jsx)(R, { children: "No collections found" }) : $.map((e3, t3) => {
      var n3;
      let { collection: a2, depth: i2 } = e3, l3 = !!(null == (n3 = a2.children) ? void 0 : n3.length), c2 = !U.has(a2.id), d3 = $.slice(t3 + 1).find((e4) => e4.depth <= i2), u3 = H || 0 === i2 ? void 0 : !d3 || d3.depth < i2 ? "elbow" : "full";
      return (0, r.jsxs)(P, { active: (null == o2 ? void 0 : o2.id) === a2.id, rail: u3, onClick: () => K(a2), style: { "--indent-depth": Math.min(i2, 4) }, children: [(0, r.jsxs)(T, { children: [(0, r.jsx)(W, { children: a2.id === x.vQ ? (0, r.jsx)(s.I, { name: "buildingColumns", variant: "regular", width: 14, height: 14 }) : (0, r.jsx)(g, { collection: a2, folderWidth: 16, folderHeight: 12 }) }), (0, r.jsx)(E, { title: a2.name, children: a2.name })] }), l3 ? (0, r.jsx)(z, { onClick: (e4) => Y(a2.id, e4), children: (0, r.jsx)(s.I, { name: c2 ? "chevronUp" : "chevronDown", variant: "regular", width: 12, height: 12 }) }) : (0, r.jsx)(A, {})] }, a2.id);
    }) }), d2 && (0, r.jsx)(M, { children: (0, r.jsxs)(L, { onClick: Q, children: [(0, r.jsx)(s.I, { name: "Plus", variant: "regular", width: 16, height: 16 }), "Create Collection"] }) })] }) })] });
  };
}, 55562: (e, t, n) => {
  "use strict";
  var r = n(53239), a = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, i = r.useSyncExternalStore, o = r.useRef, l = r.useEffect, s = r.useMemo, c = r.useDebugValue;
  t.useSyncExternalStoreWithSelector = function(e2, t2, n2, r2, d) {
    var u = o(null);
    if (null === u.current) {
      var h = { hasValue: false, value: null };
      u.current = h;
    } else h = u.current;
    var g = i(e2, (u = s(function() {
      function e3(e4) {
        if (!l2) {
          if (l2 = true, i2 = e4, e4 = r2(e4), void 0 !== d && h.hasValue) {
            var t3 = h.value;
            if (d(t3, e4)) return o2 = t3;
          }
          return o2 = e4;
        }
        if (t3 = o2, a(i2, e4)) return t3;
        var n3 = r2(e4);
        return void 0 !== d && d(t3, n3) ? (i2 = e4, t3) : (i2 = e4, o2 = n3);
      }
      var i2, o2, l2 = false, s2 = void 0 === n2 ? null : n2;
      return [function() {
        return e3(t2());
      }, null === s2 ? void 0 : function() {
        return e3(s2());
      }];
    }, [t2, n2, r2, d]))[0], u[1]);
    return l(function() {
      h.hasValue = true, h.value = g;
    }, [g]), c(g), g;
  };
}, 76890: (e, t, n) => {
  "use strict";
  e.exports = n(55562);
}, 80520: (e, t, n) => {
  "use strict";
  n.r(t), n.d(t, { ChatPdfTabsAndTable: () => tn });
  var r = n(80263), a = n(41600), i = n(87762), o = n(22690), l = n(78407), s = n(53191), c = n(16669), d = n(50692), u = n(89553), h = n(60937), g = n(7578), p = n(53239);
  let m = (e10) => "title" === e10 ? "asc" : "desc", f = () => {
    let [e10, t2] = (0, p.useState)("chats"), [n2, r2] = (0, p.useState)([]), [a2, i2] = (0, p.useState)([]), [o2, l2] = (0, p.useState)(0), [s2, c2] = (0, p.useState)(""), [d2, f2] = (0, p.useState)(""), [x2, w2] = (0, p.useState)("desc"), v2 = (0, p.useRef)(null), { configStats: b2, isLoading: y2 } = (0, u.F)(), D2 = (0, p.useRef)(false);
    (0, p.useEffect)(() => {
      !D2.current && !y2 && (null == b2 ? void 0 : b2.isFirstTimeChatPdfUser) && t2("library");
    }, [y2, b2]);
    let j2 = (0, h.K)({ searchText: s2, pageSize: 10, enabled: "chats" === e10, sortBy: d2, sortDir: x2 }), { data: C2, isLoading: I2, error: k2 } = (0, p.useMemo)(() => {
      var t3, n3;
      return "chats" !== e10 ? { data: null, isLoading: false, error: null } : { data: null != (n3 = null == (t3 = j2.data) ? void 0 : t3.pages.flatMap((e11) => e11.content)) ? n3 : null, isLoading: j2.isLoading, error: j2.error };
    }, [e10, j2.data, j2.error, j2.isLoading]), S2 = (0, p.useMemo)(() => {
      if (!C2) return [];
      try {
        if ("chats" === e10) return (0, g.Jc)(C2);
        return [];
      } catch (t3) {
        return console.error("Error transforming ".concat(e10, " data:"), t3), [];
      }
    }, [C2, e10]), N2 = j2.hasNextPage, P2 = j2.isFetchingNextPage, T2 = j2.fetchNextPage, E2 = j2.refetch, W2 = (0, p.useCallback)(() => {
      "chats" === e10 && T2();
    }, [e10, T2]), z2 = (0, p.useCallback)(() => {
      "chats" === e10 && E2();
    }, [e10, E2]), A2 = (0, p.useCallback)((e11) => {
      r2((t3) => t3.some((t4) => t4.id === e11.id) ? t3.filter((t4) => t4.id !== e11.id) : [...t3, e11]);
    }, []), F2 = (0, p.useCallback)(() => {
      r2((e11) => e11.length === S2.length ? [] : S2.map((e12) => ({ title: e12.title, id: e12.id, citationId: e12.citationId })));
    }, [S2]), R2 = (0, p.useCallback)(() => "library" === e10 ? a2.map((e11) => e11.id.toString()) : n2.map((e11) => e11.id), [e10, a2, n2]), M2 = (0, p.useCallback)((e11) => {
      D2.current = true, t2(e11), r2([]), l2((e12) => e12 + 1), c2(""), f2(""), w2("desc"), v2.current && (v2.current.value = "");
    }, []), L2 = (0, p.useCallback)(() => {
      var e11;
      c2(((null == (e11 = v2.current) ? void 0 : e11.value) || "").trim());
    }, []), B2 = (0, p.useCallback)((e11) => {
      f2((t3) => (w2((n3) => t3 === e11 ? "asc" === n3 ? "desc" : "asc" : m(e11)), e11));
    }, []), H2 = (0, p.useCallback)(() => {
      r2([]), l2((e11) => e11 + 1);
    }, []);
    return (0, p.useMemo)(() => ({ activeTab: e10, selectedItems: n2, librarySelection: a2, librarySelectionClearKey: o2, searchQuery: s2, searchInputRef: v2, sortBy: d2, sortDir: x2, onSortChange: B2, filteredData: S2, isLoading: I2, error: k2, hasNextPage: !!N2, isFetchingNextPage: !!P2, fetchNextPage: W2, refetch: z2, handleItemSelect: A2, handleSelectAll: F2, handleTabChange: M2, handleSearchSubmit: L2, handleDeselectAll: H2, setSelectedItems: r2, setLibrarySelection: i2, getSelectedIds: R2 }), [e10, n2, a2, o2, s2, d2, x2, B2, S2, I2, k2, N2, P2, W2, z2, A2, F2, M2, L2, H2, r2, i2, R2]);
  };
  var x = n(35492), w = n(89301);
  let v = (e10) => {
    let { activeTab: t2, selectedItems: n2, onClearSelection: r2, refetch: a2, isAllSelected: i2, totalCount: o2 } = e10, { mutateAsync: l2, isLoading: s2 } = (0, x.b)();
    return { handleDelete: (0, p.useCallback)(async (e11) => {
      let s3 = [...n2];
      if ((null == e11 ? void 0 : e11.id) && (s3 = [e11.id]), 0 === s3.length) return { success: false };
      try {
        return await l2(s3.map(String)), r2(), (i2 || (null == e11 ? void 0 : e11.id) && o2 === s3.length) && a2(), { success: true };
      } catch (e12) {
        return console.error("ChatPdf error: Failed to delete items ".concat(t2, " :"), e12), { success: false, errorReason: (0, w.F)(e12).errorReason || "Something went wrong while deleting. Please try again." };
      }
    }, [t2, n2, r2, l2, a2, i2, o2]), isDeleting: s2 };
  };
  var b = n(4815), y = n(52089), D = n(88661), j = n(77651), C = n(58973), I = n(85753), k = n(26797);
  let S = p.memo((e10) => {
    var t2;
    let { searchInputRef: n2, sortBy: a2, sortDir: i2, onSortChange: o2, onSearchSubmit: l2, activeTab: s2 } = e10, [c2, d2] = (0, p.useState)(false), [u2, h2] = (0, p.useState)(!!(null == (t2 = n2.current) ? void 0 : t2.value)), m2 = (0, p.useRef)(null), f2 = (0, p.useMemo)(() => s2.toLowerCase(), [s2]), x2 = (0, p.useMemo)(() => g.QB[s2] || [], [s2]), w2 = (0, p.useMemo)(() => {
      var e11;
      return (null == (e11 = x2.find((e12) => e12.value === a2)) ? void 0 : e11.label) || "Sort";
    }, [x2, a2]), v2 = (0, p.useCallback)((e11) => {
      o2(e11), d2(false);
    }, [o2]), b2 = (0, p.useCallback)(() => {
      d2((e11) => !e11);
    }, []), y2 = (0, p.useCallback)(() => {
      setTimeout(() => {
        var e11;
        (null == (e11 = m2.current) ? void 0 : e11.contains(document.activeElement)) || d2(false);
      }, 0);
    }, []), D2 = (0, p.useCallback)((e11) => {
      "Escape" === e11.key ? d2(false) : "ArrowDown" === e11.key || "ArrowUp" === e11.key ? (e11.preventDefault(), c2 || d2(true)) : "Enter" === e11.key && (e11.preventDefault(), d2((e12) => !e12));
    }, [c2]), I2 = (0, p.useCallback)((e11) => {
      "Enter" === e11.key && l2();
    }, [l2]), k2 = (0, p.useCallback)(() => {
      n2.current && (n2.current.value = "", n2.current.focus()), h2(false), l2();
    }, [n2, l2]), S2 = (0, p.useMemo)(() => x2.map((e11) => (0, r.jsxs)(B, { onClick: () => v2(e11.value), isSelected: a2 === e11.value, "aria-selected": a2 === e11.value, children: [e11.label, a2 === e11.value && (0, r.jsx)(R, { children: "asc" === i2 ? "\u2191" : "\u2193" })] }, e11.value)), [x2, a2, i2, v2]);
    return (0, r.jsxs)(N, { children: [(0, r.jsxs)(P, { ref: m2, onBlur: y2, onKeyDown: D2, children: [(0, r.jsxs)(T, { dataId: "Sort dropdown button", onClick: b2, "aria-expanded": c2, "aria-haspopup": "listbox", children: [(0, r.jsx)(E, { children: w2 }), (0, r.jsx)(j.I, { name: "asc" === i2 ? "arrowUpShortWide" : "arrowDownShortWide", variant: "solid", width: 12, height: 12 }), (0, r.jsx)(M, { isOpen: c2, children: (0, r.jsx)(j.I, { name: "chevronDown", variant: "regular", width: 16, height: 16 }) })] }), c2 && (0, r.jsx)(L, { role: "listbox", "aria-label": "Sort options", children: S2 })] }), (0, r.jsxs)(W, { children: [(0, r.jsx)(z, { ref: n2, name: "search", type: "text", placeholder: "Search in ".concat(f2, "..."), onChange: (e11) => {
      h2(!!e11.target.value), e11.target.value || l2();
    }, onKeyDown: I2 }), u2 && (0, r.jsx)(C.h, { tipInfo: "Clear", children: (0, r.jsx)(A, { onClick: k2, dataId: "clear-search-".concat(f2), "aria-label": "Clear search", children: (0, r.jsx)(j.I, { name: "circleXmark", variant: "regular", width: 14, height: 14 }) }) }), (0, r.jsx)(C.h, { tipInfo: "Search", children: (0, r.jsx)(F, { onClick: l2, dataId: "search-citation-".concat(f2), children: (0, r.jsx)(j.I, { name: "search", variant: "regular", width: 14, height: 14 }) }) })] })] });
  });
  S.displayName = "SearchControls";
  let N = (0, c.I4)("div", { display: "flex", gap: (0, d.D)(10), alignItems: "center", flexWrap: "nowrap", flex: "1 1 auto", minWidth: 0, justifyContent: "flex-end", fontFamily: "IBM Plex Sans", "@media (max-width: 639px)": { display: "contents" } }), P = (0, c.I4)("div", { position: "relative", display: "flex", alignItems: "center", gap: (0, d.D)(8), minWidth: "fit-content", "@media (max-width: 639px)": { width: "fit-content", flexShrink: 0, order: 2 } }), T = (0, c.I4)(I.$, { display: "inline-flex", alignItems: "center", gap: (0, d.D)(10), padding: "".concat((0, d.D)(4), " ").concat((0, d.D)(16)), border: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.gray7), borderRadius: (0, d.D)(6), backgroundColor: c.w4.colors.white, color: c.w4.colors.gray11, fontSize: (0, d.D)(14), cursor: "pointer", transition: "all 0.2s ease", height: (0, d.D)(40), boxShadow: "none", "@media (max-width: 639px)": { padding: "".concat((0, d.D)(4), " ").concat((0, d.D)(10)), gap: (0, d.D)(6), height: (0, d.D)(32), fontSize: (0, d.D)(13) }, "&:hover": { boxShadow: "none", backgroundColor: c.w4.colors.blue2 }, "&:focus": { outline: "none", boxShadow: "".concat((0, d.D)(0), " ").concat((0, d.D)(0), " ").concat((0, d.D)(0), " ").concat((0, d.D)(2), " ").concat(c.w4.colors.blue6) } }), E = (0, c.I4)("span", { fontSize: (0, d.D)(14), fontWeight: c.w4.fontWeights.medium, whiteSpace: "nowrap", "@media (max-width: 639px)": { fontSize: (0, d.D)(13) } }), W = (0, c.I4)("div", { position: "relative", flex: "1 1 auto", minWidth: (0, d.D)(160), maxWidth: 480, height: (0, d.D)(40), border: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.gray7), borderRadius: (0, d.D)(6), backgroundColor: c.w4.colors.gray1, padding: "9px ".concat((0, d.D)(16)), lineHeight: "normal", "@media (max-width: 639px)": { flex: "1 1 100%", minWidth: 0, maxWidth: "none", width: "auto", height: (0, d.D)(36), padding: "".concat((0, d.D)(6), " ").concat((0, d.D)(10)), order: 4 } }), z = (0, c.I4)("input", { fontSize: (0, d.D)(16), color: c.w4.colors.gray12, outline: "none", boxShadow: "none", border: "none", fontWeight: c.w4.fontWeights.normal, width: "100%", paddingRight: (0, d.D)(80), backgroundColor: "transparent", "@media (max-width: 639px)": { paddingRight: (0, d.D)(72) } }), A = (0, c.I4)(k.b7, { position: "absolute", right: (0, d.D)(40), top: "50%", transform: "translateY(-50%)", margin: 0, marginInline: 0, padding: 0, fontSize: (0, d.D)(14), backgroundColor: c.w4.colors.blue4, border: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.blue4), boxShadow: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: c.w4.colors.gray11, height: (0, d.D)(32), width: (0, d.D)(32), "&:hover": { color: c.w4.colors.gray12, backgroundColor: c.w4.colors.blue5, borderColor: c.w4.colors.blue5, boxShadow: "none" }, "@media (max-width: 639px)": { right: (0, d.D)(36), height: (0, d.D)(30), width: (0, d.D)(30) } }), F = (0, c.I4)(k.b7, { position: "absolute", right: (0, d.D)(3), top: "50%", transform: "translateY(-50%)", margin: 0, padding: 0, fontSize: (0, d.D)(14), backgroundColor: c.w4.colors.blue11, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: c.w4.colors.white, height: (0, d.D)(32), width: (0, d.D)(32), "@media (max-width: 639px)": { right: (0, d.D)(2), height: (0, d.D)(30), width: (0, d.D)(30) } }), R = (0, c.I4)("span", { marginLeft: "auto", paddingLeft: (0, d.D)(8), fontSize: (0, d.D)(12), color: c.w4.colors.gray9 }), M = (0, c.I4)("div", { display: "flex", alignItems: "center", transition: "transform 0.2s ease", variants: { isOpen: { true: { transform: "rotate(180deg)" }, false: { transform: "rotate(0deg)" } } } }), L = (0, c.I4)("div", { position: "absolute", top: "100%", left: 0, right: 0, backgroundColor: c.w4.colors.white, border: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.gray7), borderRadius: (0, d.D)(6), boxShadow: "".concat((0, d.D)(0), " ").concat((0, d.D)(4), " ").concat((0, d.D)(12), " rgba(0, 0, 0, 0.1)"), zIndex: 1e3, marginTop: (0, d.D)(4), overflow: "hidden", width: "max-content", minWidth: "100%", maxWidth: "calc(100vw - 2rem)", padding: "".concat((0, d.D)(4), " ").concat((0, d.D)(0)), "@media (max-width: 639px)": { left: "auto", right: 0 } }), B = (0, c.I4)(I.$, { display: "flex", justifyContent: "flex-start", alignItems: "center", width: "100%", height: (0, d.D)(36), padding: "".concat((0, d.D)(0), " ").concat((0, d.D)(12)), textAlign: "left", whiteSpace: "nowrap", border: "none", borderRadius: (0, d.D)(0), backgroundColor: "transparent", color: c.w4.colors.gray11, fontSize: (0, d.D)(14), lineHeight: (0, d.D)(20), fontWeight: c.w4.fontWeights.normal, cursor: "pointer", transition: "background-color 0.2s ease", boxShadow: "".concat((0, d.D)(0), " ").concat((0, d.D)(0), " ").concat((0, d.D)(0), " ").concat((0, d.D)(0), " var(--shadowColor)"), "&:hover": { boxShadow: "none", backgroundColor: c.w4.colors.gray3 }, "&:focus": { outline: "none", boxShadow: "none", backgroundColor: c.w4.colors.gray3 }, variants: { isSelected: { true: { backgroundColor: c.w4.colors.blue3, color: c.w4.colors.blue11, fontWeight: c.w4.fontWeights.medium } } } });
  var H = n(8403), U = n(29867), O = n(78759), $ = n(39184), _ = n(84118), Y = n(22605), K = n(60170), Q = n(42984), V = n(6960), q = n(55129), G = n(76870), X = n(98280), Z = n(23013), J = n(24633), ee = n(78773), et = n(27809), en = n(82696), er = n(66381), ea = n(38506), ei = n(65e3), eo = n(98956), el = n(78206);
  let es = { uploading: "Uploading", adding: "Adding to collection", extracting: "Extracting text", done: "Done", error: "Failed" }, ec = (e10) => "adding" === e10.status, ed = (e10) => "uploading" === e10.status || "extracting" === e10.status ? e10.percent : 100, eu = (e10) => {
    let { progress: t2, onClose: n2 } = e10;
    if (!t2) return null;
    let a2 = "uploading" === t2.status || "adding" === t2.status || "extracting" === t2.status;
    return (0, r.jsxs)("div", { className: "fixed bottom-6 right-6 z-50 w-[300px] rounded-[10px] border border-gray-4 bg-white shadow-lg font-sans", children: [(0, r.jsxs)("div", { className: "flex items-center gap-2 px-4 py-3", children: ["done" === t2.status ? (0, r.jsx)(el.Jl, { className: "w-4 h-4 flex-shrink-0 text-green-600" }) : "error" === t2.status ? (0, r.jsx)(el.hZ, { className: "w-4 h-4 flex-shrink-0 text-red-600" }) : (0, r.jsx)("img", { src: (0, $.I3)("application/pdf"), alt: "", className: "w-4 h-4 flex-shrink-0" }), (0, r.jsx)("span", { className: "flex-1 min-w-0 truncate text-sm font-medium text-gray-12", children: t2.fileName }), a2 && (0, r.jsx)(el.kr, { className: "w-3.5 h-3.5 flex-shrink-0 animate-spin text-gray-9" }), !a2 && (0, r.jsx)("button", { type: "button", onClick: n2, "aria-label": "Dismiss", className: "flex-shrink-0 text-gray-9 hover:text-gray-12", children: (0, r.jsx)(el.X, { className: "w-3 h-3" }) })] }), (0, r.jsxs)("div", { className: "px-4 pb-4 flex flex-col gap-2", children: [(0, r.jsxs)("span", { className: "text-xs font-medium ".concat("error" === t2.status ? "text-red-600" : "done" === t2.status ? "text-green-600" : "text-gray-10"), children: ["error" === t2.status ? t2.errorMessage : es[t2.status], ("uploading" === t2.status || "extracting" === t2.status) && " (".concat(Math.round(t2.percent), "%)")] }), "error" !== t2.status && (0, r.jsx)("div", { className: "h-1.5 w-full rounded-full bg-gray-4 overflow-hidden", children: (0, r.jsx)("div", { className: "h-full rounded-full transition-[width] duration-200 ".concat("done" === t2.status ? "bg-green-600" : "bg-blue-11", " ").concat(ec(t2) ? "animate-pulse" : ""), style: { width: "".concat(ed(t2), "%") } }) })] })] });
  };
  var eh = n(54027);
  let eg = (e10) => {
    let { onProgress: t2 } = e10, n2 = (0, p.useRef)(null), { files: a2 } = (0, ea.v)(), i2 = Object.keys(a2).length > 0;
    return (0, p.useEffect)(() => {
      var e11, n3, r2, i3;
      let o2 = Object.values(a2)[0];
      o2 && (null == (e11 = o2.progress) || !e11.uploadComplete) && t2(null != (r2 = o2.name) ? r2 : "", null != (i3 = null == (n3 = o2.progress) ? void 0 : n3.percentage) ? i3 : 0);
    }, [a2, t2]), (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)(eh.$, { type: "button", disabled: i2, onClick: () => {
      var e11;
      return null == (e11 = n2.current) ? void 0 : e11.click();
    }, className: "border-0 cursor-pointer inline-flex items-center gap-2 bg-blue-11 text-white px-4 py-2 hover:bg-blue-10 font-sans text-sm font-medium justify-center rounded-[12px] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500", trackingProperties: { sectionName: "Chat PDF Library empty state" }, children: [i2 ? (0, r.jsx)(ei.y, { size: 14, color: c.w4.colors.gray11 }) : (0, r.jsx)(el.kH, { className: "w-4 h-4" }), i2 ? "Uploading" : "Upload"] }), (0, r.jsx)("div", { style: { display: "none" }, children: (0, r.jsx)(eo.E, { accept: "application/pdf", multiple: false, inputRef: n2 }) })] });
  }, ep = (e10) => {
    let { libraryId: t2, collectionId: n2, fileSizeLimit: a2 } = e10, [i2, o2] = (0, p.useState)(0), [l2, s2] = (0, p.useState)(null), [c2, d2] = (0, p.useState)(null), u2 = (0, ee.useQueryClient)(), { mutateAsync: h2 } = (0, et.q)(), m2 = (0, p.useRef)(/* @__PURE__ */ new Set()), f2 = (0, p.useCallback)((e11, t3) => {
      s2({ status: "uploading", fileName: e11, percent: t3 });
    }, []), x2 = (0, p.useCallback)(async (e11) => {
      var r2, a3;
      let { files: i3 } = e11, l3 = null == i3 ? void 0 : i3[0], c3 = null == l3 ? void 0 : l3.uploadId, g2 = "string" == typeof c3 ? c3 : "", p2 = null != (r2 = null == l3 ? void 0 : l3.fileName) ? r2 : "document.pdf";
      if (!g2) return void o2((e12) => e12 + 1);
      if (!m2.current.has(g2)) {
        m2.current.add(g2), s2({ status: "adding", fileName: p2 });
        try {
          let e12 = await h2({ libraryId: t2, uploadId: g2, collectionId: n2 });
          await u2.invalidateQueries({ queryKey: [O.l] });
          let r3 = null == e12 || null == (a3 = e12.data) ? void 0 : a3.id;
          "number" == typeof r3 ? (s2({ status: "extracting", fileName: p2, percent: 0 }), d2(r3)) : s2({ status: "done", fileName: p2 });
        } catch (e12) {
          s2({ status: "error", fileName: p2, errorMessage: "Could not add the file. Please try again." });
        } finally {
          o2((e12) => e12 + 1);
        }
      }
    }, [h2, n2, t2, u2]), { data: w2, error: v2 } = (0, en.M)({ libraryId: t2, itemId: c2, enabled: null !== c2 });
    return ((0, p.useEffect)(() => {
      if (null === c2) return;
      let e11 = null == w2 ? void 0 : w2.data;
      if (v2 || (null == e11 ? void 0 : e11.processingFailed)) {
        s2((e12) => (null == e12 ? void 0 : e12.status) === "extracting" ? { status: "error", fileName: e12.fileName, errorMessage: "Could not process the file. Please try again." } : e12), d2(null);
        return;
      }
      if (e11) {
        if (e11.processingComplete && e11.item) {
          s2((e12) => (null == e12 ? void 0 : e12.status) === "extracting" ? { status: "done", fileName: e12.fileName } : e12), u2.invalidateQueries({ queryKey: [O.l] }), d2(null);
          return;
        }
        s2((t3) => (null == t3 ? void 0 : t3.status) === "extracting" ? { ...t3, percent: e11.processingPercentage } : t3);
      }
    }, [c2, w2, v2, u2]), (0, p.useEffect)(() => {
      if ((null == l2 ? void 0 : l2.status) !== "done") return;
      let e11 = setTimeout(() => s2(null), 3e3);
      return () => clearTimeout(e11);
    }, [l2]), a2) ? (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(ea.o, { feature: er.A9.Enum.CHAT_PDF, maxFiles: 1, maxFileSize: 1024 * a2 * 1024, allowedFileTypes: g.RY, onUploadSuccess: x2, children: (0, r.jsx)(eg, { onProgress: f2 }) }, i2), (0, r.jsx)(eu, { progress: l2, onClose: () => s2(null) })] }) : null;
  }, em = /* @__PURE__ */ new Set(), ef = (e10) => {
    let { libraryUrl: t2 } = e10;
    return (0, r.jsxs)(r.Fragment, { children: ["This view shows PDFs only. Open your", " ", (0, r.jsx)("a", { href: t2, target: "_blank", rel: "noopener noreferrer", style: { color: "inherit", textDecoration: "underline", cursor: "pointer" }, children: "main Library" }), " ", "to see all your file types."] });
  }, ex = [{ value: "CITATION_WITH_ATTACHMENT", label: "References with Attachment" }, { value: "PDF", label: "PDF" }], ew = (e10) => {
    var t2, n2;
    let { searchQuery: a2, sortBy: i2, sortDir: o2, maxFiles: l2, clearSelectionKey: s2, onSelectionChange: c2 } = e10, [d2, u2] = (0, p.useState)([]), [h2, m2] = (0, p.useState)([]), [f2, x2] = (0, p.useState)([]), [w2, v2] = (0, p.useState)(), [y2, D2] = (0, p.useState)(em), C2 = (0, J.a)(640), { data: I2 } = (0, H.o)(), k2 = null == I2 || null == (t2 = I2.data) ? void 0 : t2.libraryId, S2 = (0, b.f)((e11) => e11.configStats), N2 = S2.isPrimeUser ? l2 : Number.POSITIVE_INFINITY, P2 = "https://edit.paperpal.com", T2 = P2 ? "".concat(P2, "/library") : "/library", { data: E2, isLoading: W2 } = (0, U.L)(k2), z2 = (0, p.useMemo)(() => {
      var e11;
      return null != (e11 = null == E2 ? void 0 : E2.data) ? e11 : [];
    }, [null == E2 ? void 0 : E2.data]), A2 = (0, p.useMemo)(() => k2 ? { id: _.vQ, name: _.hm, libraryId: k2, itemCount: 0, children: [] } : void 0, [k2]);
    (0, p.useEffect)(() => {
      void 0 === w2 && A2 && v2(A2);
    }, [A2, w2]);
    let F2 = null == w2 ? void 0 : w2.id, R2 = F2 === _.vQ, { selectedIds: M2, selectedIdsSet: L2, selectedAttachmentIds: B2, toggleItem: $2, toggleAllAttachmentsForItem: X2, toggleAttachment: ee2, clearSelection: et2, getSelectedItems: en2 } = (0, Y.v)(F2), er2 = (0, p.useMemo)(() => ({ itemTypes: d2.length > 0 ? d2 : void 0, labelIds: f2.length > 0 ? f2 : void 0, dateFilter: h2[0] && "CUSTOM_DATE_RANGE" !== h2[0] ? h2[0] : void 0, fromYear: "CUSTOM_DATE_RANGE" === h2[0] ? h2[1] : void 0, toYear: "CUSTOM_DATE_RANGE" === h2[0] ? h2[2] : void 0 }), [d2, f2, h2]), ea2 = (0, p.useMemo)(() => ({ sortBy: i2 || "updatedAt", sortDir: o2 }), [i2, o2]), { data: ei2, isLoading: eo2, isFetching: el2, isFetchingNextPage: es2, hasNextPage: ec2, fetchNextPage: ed2, refetch: eu2 } = (0, O.u)({ libraryId: k2, collectionId: R2 ? void 0 : F2, allCollections: R2, size: 10, filters: er2, sort: ea2, searchQuery: a2 || void 0, attachmentItemTypes: d2.length > 0 ? void 0 : g.Wf }), eh2 = (0, p.useMemo)(() => {
      var e11;
      return null != (e11 = null == ei2 ? void 0 : ei2.pages.flatMap((e12) => e12.data.content)) ? e11 : [];
    }, [ei2]), eg2 = (0, p.useMemo)(() => new Map(eh2.map((e11) => [e11.id, e11])), [eh2]), ew2 = (0, p.useMemo)(() => new Map(eh2.map((e11) => [e11.id, (0, K.HH)(e11, g.RY)])), [eh2]), eD2 = (0, p.useMemo)(() => eh2.filter((e11) => {
      var t3;
      return (null != (t3 = ew2.get(e11.id)) ? t3 : 0) > 0 || L2.has(e11.id);
    }), [eh2, ew2, L2]), ej2 = (0, p.useMemo)(() => {
      let e11 = /* @__PURE__ */ new Map();
      return eh2.forEach((t3) => {
        var n3;
        return null == (n3 = t3.labels) ? void 0 : n3.forEach((t4) => {
          t4.color && !e11.has(t4.id) && e11.set(t4.id, t4);
        });
      }), Array.from(e11.values());
    }, [eh2]), eC2 = (0, p.useMemo)(() => M2.reduce((e11, t3) => {
      var n3;
      let r2 = B2[t3];
      return r2 && r2.size > 0 ? e11 + r2.size : e11 + (null != (n3 = ew2.get(t3)) ? n3 : 0);
    }, 0), [M2, B2, ew2]), eI2 = (0, p.useCallback)((e11) => {
      var t3, n3, r2;
      let a3 = null != (n3 = ew2.get(e11.id)) ? n3 : 0, i3 = N2 - (eC2 - (e11.attachments.length > 0 ? null != (r2 = null == (t3 = B2[e11.id]) ? void 0 : t3.size) ? r2 : 0 : L2.has(e11.id) ? a3 : 0));
      return { validCount: a3, wouldExceedLimit: a3 > i3, isAtCapacityForChild: eC2 >= N2 };
    }, [ew2, B2, L2, eC2, N2]), ek2 = (0, p.useCallback)((e11) => {
      D2((t3) => {
        let n3 = new Set(t3);
        return n3.has(e11) ? n3.delete(e11) : n3.add(e11), n3;
      });
    }, []);
    (0, p.useEffect)(() => {
      c2(en2(eg2));
    }, [en2, eg2, c2]), (0, p.useEffect)(() => {
      et2();
    }, [s2, et2]), (0, p.useEffect)(() => {
      let e11 = () => {
        "visible" === document.visibilityState && eu2();
      };
      return document.addEventListener("visibilitychange", e11), () => document.removeEventListener("visibilitychange", e11);
    }, [eu2]);
    let eS2 = (null != (n2 = null == ei2 ? void 0 : ei2.pages.length) ? n2 : 0) > 0, eN2 = !k2 || W2 || !F2 || eo2 && !es2;
    (0, p.useEffect)(() => {
      eS2 && !el2 && !es2 && ec2 && 0 === eD2.length && ed2();
    }, [eS2, el2, es2, ec2, eD2.length, ed2]);
    let eP2 = (0, p.useCallback)(() => {
      ec2 && !es2 && eS2 && ed2();
    }, [ec2, es2, eS2, ed2]), eT2 = (0, p.useCallback)((e11, t3, n3) => {
      u2(e11), m2(t3), x2(n3);
    }, []), eE2 = (0, p.useCallback)(() => {
      u2([]), m2([]), x2([]);
    }, []), eW2 = !eN2 && !es2 && 0 === eD2.length, ez2 = !!a2 || d2.length > 0 || h2.length > 0 || f2.length > 0;
    return (0, r.jsxs)("div", { className: "flex flex-1 flex-col min-w-0", children: [(0, r.jsxs)("div", { className: "flex flex-shrink-0 flex-col gap-2 py-2 pr-4 bg-gray-2 md:h-14 md:flex-row md:items-center md:gap-0 md:py-0 ".concat(ey), children: [(0, r.jsxs)("div", { className: "flex w-full min-w-0 items-center gap-1.5 md:w-auto md:ml-[44px]", children: [(0, r.jsx)("span", { className: "hidden flex-shrink-0 font-sans text-sm font-semibold text-gray-11 md:inline", children: "Collection:" }), (0, r.jsx)("div", { className: "flex-1 min-w-0 md:flex-none", children: W2 ? (0, r.jsx)("div", { className: "h-7 w-full md:w-[160px] animate-pulse rounded bg-gray-6" }) : (0, r.jsx)(Q.w, { collections: z2, isCollectionsLoading: W2, selectedCollection: w2, onSelect: v2, isInline: true, libraryRoot: A2 }) })] }), (0, r.jsxs)("div", { className: "flex min-w-0 items-center gap-3 md:ml-auto", children: [(0, r.jsx)(V.m, { position: "bottom", delay: 200, interactive: true, content: (0, r.jsx)("span", { className: "text-[14px]", children: (0, r.jsx)(ef, { libraryUrl: T2 }) }), contentClassName: "bg-blue-12 text-white shadow-sm max-w-[240px] !whitespace-normal text-center", children: (0, r.jsxs)("span", { className: "inline-flex min-w-0 cursor-pointer items-center gap-1.5", children: [(0, r.jsx)("span", { className: "flex flex-shrink-0 items-center", children: (0, r.jsx)(j.I, { name: "pdfFile", variant: "regular", width: 16, height: 16 }) }), (0, r.jsx)("span", { className: "font-sans text-xs font-medium leading-4 text-gray-11 md:hidden", children: (0, r.jsx)(ef, { libraryUrl: T2 }) }), (0, r.jsxs)("span", { className: "hidden items-center gap-1 whitespace-nowrap font-sans text-xs font-medium leading-6 text-gray-11 md:inline-flex lg:text-sm", children: ["PDFs only", (0, r.jsx)(j.I, { name: "circleInfo", variant: "regular", width: 14, height: 14 })] })] }) }), (0, r.jsx)("div", { className: "ml-auto flex-shrink-0 md:ml-0", children: (0, r.jsx)(q.I, { activeTypes: d2, activeDates: h2, activeLabels: f2, coloredLabels: ej2, onApply: eT2, onReset: eE2, disabled: eN2, typeOptions: ex, hideHeaderText: true, triggerWidth: C2 ? 36 : 81, triggerHeight: C2 ? 28 : 32 }) })] })] }), eN2 ? (0, r.jsx)("div", { className: "flex-1 overflow-hidden", children: (0, r.jsx)(ev, { count: 10 }) }) : eW2 ? (0, r.jsxs)("div", { className: "flex flex-1 animate-in flex-col items-center justify-center px-4 text-center fade-in slide-in-from-bottom-2 duration-300", children: [(0, r.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/library/library-illustration-rc.webp", alt: "No files found", className: "mb-4 h-24 w-24 object-contain sm:mb-6 sm:h-32 sm:w-32", style: { mixBlendMode: "darken" } }), (0, r.jsx)("h2", { className: "mb-2 font-sans text-sm font-medium text-gray-11", children: "No files found" }), (0, r.jsx)("p", { className: "max-w-sm font-sans text-sm text-gray-10", children: ez2 ? "Try adjusting your search or filters." : "" }), !ez2 && k2 && F2 && (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)("div", { className: "mt-4", children: (0, r.jsx)(ep, { libraryId: k2, collectionId: R2 ? void 0 : F2, fileSizeLimit: S2.fileSizeLimit }) }), (0, r.jsx)("p", { className: "pt-2 font-sans text-xs font-medium text-gray-11", children: "Maximum size ".concat(S2.fileSizeLimit, " MB | ").concat(S2.pageLimitPerFile, " pages per PDF") })] })] }) : (0, r.jsx)(Z.aY, { className: (0, G.ph)(), style: { flex: 1, minHeight: 0 }, overscan: 200, data: eD2, computeItemKey: (e11, t3) => t3.id, endReached: eP2, components: { Footer: () => es2 ? (0, r.jsx)(ev, { count: 3 }) : null }, itemContent: (e11, t3) => {
      var n3;
      let { validCount: a3, wouldExceedLimit: i3, isAtCapacityForChild: o3 } = eI2(t3);
      return (0, r.jsx)(eb, { item: t3, validCount: a3, isItemSelected: L2.has(t3.id), selectedAttachmentSet: null != (n3 = B2[t3.id]) ? n3 : em, isExpanded: t3.attachments.length > 0 && !y2.has(t3.id), wouldExceedLimit: i3, isAtCapacityForChild: o3, onToggleExpand: ek2, onToggleItem: $2, onToggleAllAttachments: X2, onToggleAttachment: ee2 });
    } })] });
  }, ev = (e10) => {
    let { count: t2 } = e10;
    return (0, r.jsx)(r.Fragment, { children: Array.from({ length: t2 }, (e11, t3) => (0, r.jsxs)("div", { className: ej, children: [(0, r.jsx)("div", { className: "h-4 w-4 flex-shrink-0 overflow-hidden", children: (0, r.jsx)(X.j, { height: "16px", width: "16px" }) }), (0, r.jsx)("div", { className: "ml-3 h-[14px] w-[55%] overflow-hidden", children: (0, r.jsx)(X.j, { height: "14px", width: "100%" }) })] }, t3)) });
  }, eb = (e10) => {
    let { item: t2, validCount: n2, isItemSelected: a2, selectedAttachmentSet: i2, isExpanded: o2, wouldExceedLimit: l2, isAtCapacityForChild: s2, onToggleExpand: c2, onToggleItem: d2, onToggleAllAttachments: u2, onToggleAttachment: h2 } = e10, m2 = n2 > 0, f2 = t2.attachments.length > 0, x2 = (0, p.useMemo)(() => {
      var e11, n3;
      return null != (n3 = null == (e11 = t2.labels) ? void 0 : e11.filter((e12) => e12.color)) ? n3 : [];
    }, [t2.labels]), w2 = (0, p.useMemo)(() => f2 ? (0, K.Rh)(t2, g.RY) : [], [f2, t2]), v2 = w2.filter((e11) => i2.has(e11.id)).length, b2 = f2 ? w2.length > 0 && v2 === w2.length : a2, y2 = f2 && !b2 && v2 > 0;
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsxs)("div", { className: ej, children: [(0, r.jsx)("input", { type: "checkbox", className: eD, "aria-label": "Select ".concat(t2.title || "Untitled"), checked: b2, disabled: !b2 && (!m2 || l2), ref: (e11) => {
      e11 && (e11.indeterminate = y2);
    }, onChange: () => {
      if (m2) {
        if (f2) return void u2(t2.id, w2.map((e11) => e11.id));
        d2(t2.id);
      }
    } }), f2 ? (0, r.jsx)("button", { type: "button", className: "ml-1.5 flex w-4 flex-shrink-0 items-center justify-center border-0 bg-transparent p-0 text-gray-11 cursor-pointer", "aria-label": o2 ? "Collapse attachments" : "Expand attachments", onClick: () => c2(t2.id), children: (0, r.jsx)(j.I, { name: o2 ? "chevronDown" : "ChevronRight", size: "sm", variant: "regular" }) }) : (0, r.jsx)("div", { className: "ml-1.5 w-4 flex-shrink-0" }), (0, r.jsx)("img", { className: "ml-1.5 ".concat(eS), src: (0, $.vw)(t2), alt: "" }), (0, r.jsx)("span", { className: "ml-2 ".concat(eP), children: t2.title || "Untitled" }), x2.length > 0 && (0, r.jsxs)("div", { className: eE, children: [x2.slice(0, eT).map((e11) => (0, r.jsx)("span", { className: eW, style: { backgroundColor: e11.color }, title: e11.name, children: e11.name }, e11.id)), x2.length > eT && (0, r.jsxs)("span", { className: ez, children: ["+", x2.length - eT] })] }), f2 && o2 && (0, r.jsx)("span", { className: "".concat(eC, " ").concat(eI, " bottom-0") })] }), f2 && o2 && w2.map((e11, n3) => {
      var a3, o3, l3, c3, d3;
      let u3 = i2.has(e11.id), g2 = n3 === w2.length - 1;
      return (0, r.jsxs)("div", { className: ej, children: [(0, r.jsx)("div", { className: "w-[73px] flex-shrink-0" }), (0, r.jsx)("input", { type: "checkbox", className: eD, "aria-label": "Select ".concat(null != (o3 = null != (a3 = e11.filename) ? a3 : e11.title) ? o3 : "attachment"), checked: u3, disabled: !u3 && s2, onChange: () => h2(t2.id, e11.id) }), (0, r.jsx)("span", { className: "".concat(eC, " top-0 ").concat(g2 ? "h-1/2" : "bottom-0") }), (0, r.jsx)("span", { className: ek }), (0, r.jsx)("img", { className: "ml-1.5 ".concat(eS), src: (0, $.I3)(null != (l3 = e11.fileType) ? l3 : e11.contentType), alt: "" }), (0, r.jsx)("span", { className: "ml-2 ".concat(eP), children: null != (d3 = null != (c3 = e11.filename) ? c3 : e11.title) ? d3 : "Untitled" }), (0, r.jsx)("span", { className: "ml-4 ".concat(eN), children: e11.size ? (function(e12) {
        if (0 === e12) return "0 Bytes";
        let t3 = Math.floor(Math.log(e12) / Math.log(1024));
        return "".concat(parseFloat((e12 / Math.pow(1024, t3)).toFixed(2)), " ").concat(["Bytes", "KB", "MB", "GB"][t3]);
      })(e11.size) : "" })] }, e11.id);
    })] });
  }, ey = "pl-[8px] lg:pl-[34px]", eD = "h-4 w-4 flex-shrink-0 rounded-[3px] border border-solid border-gray-7 accent-blue-11 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed", ej = "relative flex min-h-[56px] py-1 lg:h-14 lg:py-0 items-center pr-4 border-0 border-b border-solid border-gray-4 ".concat(ey), eC = "absolute left-[62px] lg:left-[88px] border-0 border-l border-dotted border-gray-7", eI = "top-[38px]", ek = "absolute top-1/2 left-[62px] lg:left-[88px] w-[19px] border-0 border-t border-dotted border-gray-7", eS = "h-5 w-5 flex-shrink-0", eN = "hidden lg:inline flex-shrink-0 min-w-[72px] font-sans text-sm font-medium leading-6 tracking-normal text-right text-gray-9", eP = "flex-1 min-w-0 overflow-hidden break-words line-clamp-2 lg:line-clamp-none lg:overflow-hidden lg:text-ellipsis lg:whitespace-nowrap font-sans text-[13px] leading-[18px] lg:text-sm lg:leading-6 font-semibold tracking-normal text-gray-12", eT = 3, eE = "hidden lg:flex items-center gap-1.5 flex-shrink-0 ml-3", eW = "h-5 max-w-[100px] flex-shrink-0 overflow-hidden text-ellipsis whitespace-nowrap rounded-full px-2 font-sans text-[11px] font-medium leading-5 text-white", ez = "h-5 flex-shrink-0 rounded-full bg-gray-4 px-1.5 font-sans text-[11px] font-medium leading-5 text-gray-11";
  var eA = n(75751);
  let eF = (e10) => {
    let { activeTab: t2, onSelectAll: n2, isAllSelected: a2 } = e10, i2 = g.gl[t2];
    return (0, r.jsxs)(eA.az, { css: { display: "grid", minWidth: 0, gridTemplateColumns: i2.gridTemplate, height: (0, d.D)(56), alignItems: "center", padding: "".concat(0, " ", 0, " ", 0, " ").concat((0, d.D)(8)), "@media (min-width: 1024px)": { paddingLeft: (0, d.D)(34) }, fontSize: c.w4.fontSizes.sm, fontWeight: c.w4.fontWeights.medium, color: c.w4.colors.gray10, fontFamily: "IBM Plex Sans", backgroundColor: c.w4.colors.gray2, "@media (max-width: 639px)": { gridTemplateColumns: "".concat((0, d.D)(32), " 1fr") } }, children: [(0, r.jsx)(eA.az, { css: { display: "flex", alignItems: "center" }, children: (0, r.jsx)("input", { type: "checkbox", checked: a2, onChange: n2, style: { margin: 0, cursor: "pointer", width: (0, d.D)(16), height: (0, d.D)(16) } }) }), i2.columns.map((e11) => (0, r.jsx)(eA.az, { css: { width: e11.width, minWidth: e11.width, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", "@media (max-width: 639px)": { display: "title" === e11.key ? "block" : "none" } }, children: e11.label }, e11.key))] });
  };
  var eR = n(84392);
  let eM = (e10) => {
    let { width: t2, height: n2 = (0, d.D)(14) } = e10;
    return (0, r.jsx)(eA.az, { css: { width: t2, height: n2, overflow: "hidden" }, children: (0, r.jsx)(X.j, { height: n2, width: "100%" }) });
  }, eL = () => (0, r.jsx)(eA.az, { children: Array.from({ length: 5 }).map((e10, t2) => (0, r.jsxs)(eA.az, { css: { display: "grid", gridTemplateColumns: g.gl.chats.gridTemplate, alignItems: "center", height: (0, d.D)(56), paddingLeft: (0, d.D)(8), borderBottom: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.gray7), "@media (max-width: 639px)": { gridTemplateColumns: "".concat((0, d.D)(32), " 1fr") }, "@media (min-width: 1024px)": { paddingLeft: (0, d.D)(34) } }, children: [(0, r.jsx)(eM, { width: (0, d.D)(16), height: (0, d.D)(16) }), (0, r.jsx)(eM, { width: "70%" }), (0, r.jsx)(eA.az, { css: { "@media (max-width: 639px)": { display: "none" } }, children: (0, r.jsx)(eM, { width: (0, d.D)(64) }) }), (0, r.jsx)(eA.az, { css: { "@media (max-width: 639px)": { display: "none" } }, children: (0, r.jsx)(eM, { width: (0, d.D)(80) }) })] }, t2)) }), eB = (e10) => {
    let { activeTab: t2 } = e10;
    return (0, r.jsx)(eA.az, { css: { display: "flex", justifyContent: "center", alignItems: "center", padding: (0, d.D)(40), color: c.w4.colors.red9 }, children: (0, r.jsxs)(eR.P, { color: "error", children: ["Error in ", t2, ". Please try again."] }) });
  }, eH = (0, c.i7)({ from: { opacity: 0, transform: "translateY(".concat((0, d.D)(8), ")") }, to: { opacity: 1, transform: "translateY(0)" } }), eU = (0, c.i7)({ "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-".concat((0, d.D)(6), ")") } }), eO = (e10) => {
    let { activeTab: t2, isFiltered: n2 = false } = e10;
    return (0, r.jsxs)(eA.az, { css: { display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: (0, d.D)(12), height: "100%", padding: (0, d.D)(40), textAlign: "center", color: c.w4.colors.gray11, animation: "".concat(eH, " 320ms ease-out both") }, children: [(0, r.jsx)(eA.az, { css: { display: "flex", alignItems: "center", justifyContent: "center", width: (0, d.D)(56), height: (0, d.D)(56), borderRadius: "50%", backgroundColor: c.w4.colors.gray3, color: c.w4.colors.gray11, animation: n2 ? "none" : "".concat(eU, " 2.4s ease-in-out infinite"), "@media (prefers-reduced-motion: reduce)": { animation: "none" } }, children: (0, r.jsx)(j.I, { name: n2 ? "search" : "messageSmile", variant: "regular", width: 24, height: 24, color: c.w4.colors.gray11.value }) }), (0, r.jsx)(eR.P, { children: n2 ? "No matches found. Try a different search or filter." : "No data found in ".concat(t2) })] });
  };
  var e$ = n(97614), e_ = n(41112), eY = n(69794);
  let eK = p.memo(function(e10) {
    let { item: t2, activeTab: n2, isSelected: a2, isDeleting: i2, onItemSelect: o2, setSelectedItems: l2, onDeleteItem: s2, actionInProgress: c2, redirectToPDFChat: u2 } = e10, [h2, m2] = (0, p.useState)(false), [f2, x2] = (0, p.useState)(false), [w2, v2] = (0, p.useState)(false), [b2, y2] = (0, p.useState)(t2.title || ""), D2 = g.gl[n2], C2 = (0, J.a)(639), { mutateAsync: I2 } = (0, e$.$)(), k2 = (0, p.useCallback)((e11) => {
      if (e11.stopPropagation(), l2([]), o2(t2), "chats" === n2) {
        if (t2.conversationId) return m2(true), u2(t2.conversationId, "chat");
      } else console.warn("Chatpdf Error: Invalid tabs");
    }, [n2, t2, l2, o2, u2]), S2 = (0, p.useCallback)(() => {
      if (!c2 && (o2(t2), "chats" === n2 && t2.conversationId)) return m2(true), u2(t2.conversationId, "chat");
    }, [n2, c2, t2, o2, u2]), N2 = (0, p.useCallback)((e11) => {
      e11.stopPropagation(), v2(true), x2(false);
    }, []), P2 = (0, p.useCallback)(() => {
      v2(false), t2.conversationId && I2({ conversationTitle: b2, conversationId: t2.conversationId });
    }, [t2.conversationId, I2, b2]), T2 = (0, p.useCallback)((e11) => {
      "Enter" === e11.key && e11.target.blur(), "Escape" === e11.key && (y2(t2.title || ""), v2(false));
    }, [t2.title]), E2 = (0, p.useCallback)(async (e11) => {
      e11.stopPropagation(), null == s2 || s2(t2);
    }, [t2, s2]), W2 = (0, p.useCallback)(() => (0, r.jsxs)(e2, { children: [(0, r.jsxs)(e6, { "aria-label": "Chat", disabled: c2, onClick: k2, trackingProperties: { sectionName: "Multi-Chat HomePage", CTALabel: "Click Chat from Hover Actions" }, children: [(0, r.jsx)(j.I, { name: "messageSmile", variant: "regular", width: 14, height: 14 }), "Chat"] }), "chats" === n2 && (0, r.jsxs)(e6, { "aria-label": "Rename", onClick: N2, trackingProperties: { sectionName: "Multi-Chat HomePage", CTALabel: "Click Rename from Hover Actions" }, children: [(0, r.jsx)(j.I, { name: "Pen", variant: "regular", width: 14, height: 14 }), "Rename"] }), (0, r.jsxs)(e6, { "aria-label": "Delete", onClick: E2, trackingProperties: { sectionName: "Multi-Chat HomePage", CTALabel: "Click Delete from Hover Actions" }, children: [(0, r.jsx)(j.I, { name: "trash", variant: "regular", width: 14, height: 14 }), "Delete"] })] }), [n2, k2, c2, N2, E2]), z2 = (0, p.useCallback)((e11) => "lastUsed" === e11.key && (0, g.hI)(t2) && f2 && !a2 || "type" === e11.key && (0, g.Ri)(t2) && f2 ? W2() : "title" === e11.key && w2 ? (0, r.jsx)(e3, { value: b2, onChange: (e12) => y2(e12.target.value), onBlur: P2, onKeyDown: T2, autoFocus: true }) : "title" === e11.key && (0, g.Ri)(t2) ? (0, r.jsxs)("div", { style: { gap: (0, d.D)(24), display: "flex", maxWidth: "100%", alignItems: "center" }, children: [(0, r.jsx)(e_.L5, { variant: "doc", children: (0, r.jsx)(eY.M, { type: t2.type.toLowerCase(), height: 24, width: 24 }) }), (0, r.jsx)(eR.P, { title: "title" === e11.key ? t2.title : "", css: { ...eQ(e11.key, c2) }, className: e11.key, onClick: "title" === e11.key ? S2 : void 0, children: t2.title })] }) : (0, r.jsx)(eR.P, { title: b2 || t2.title, css: eQ(e11.key, c2), className: e11.key, onClick: "title" === e11.key ? S2 : void 0, children: ((e12) => {
      switch (e12) {
        case "title":
          return b2 || t2.title || "N/A";
        case "sources":
          return (0, g.hI)(t2) ? t2.sources : "N/A";
        case "lastUsed":
          return (0, g.hI)(t2) || (0, g.Ri)(t2) ? t2.lastUsed : "N/A";
        case "type":
          return (0, g.Ri)(t2) ? t2.type.toUpperCase() : "N/A";
        default:
          return "N/A";
      }
    })(e11.key) }), [t2, c2, a2, S2, f2, W2, w2, b2, P2, T2]), A2 = (i2 || h2) && a2 ? (0, r.jsx)(ei.y, { size: 20 }) : (0, r.jsx)(e4, { type: "checkbox", checked: a2, onChange: () => o2(t2) });
    return C2 ? (0, r.jsxs)(eX, { disabled: a2 && (i2 || h2), isSelected: a2, children: [(0, r.jsx)(eZ, { children: A2 }), (0, r.jsxs)(eJ, { children: [w2 ? (0, r.jsx)(e3, { value: b2, onChange: (e11) => y2(e11.target.value), onBlur: P2, onKeyDown: T2, autoFocus: true }) : (0, r.jsx)(eR.P, { title: b2 || t2.title, className: "title", css: { ...eQ("title", c2), paddingRight: 0, lineHeight: (0, d.D)(24) }, onClick: S2, children: b2 || t2.title || "N/A" }), (0, r.jsxs)(e0, { children: [(0, r.jsxs)(e1, { children: [(0, r.jsx)("span", { children: (0, g.hI)(t2) ? t2.sources : (0, g.Ri)(t2) ? t2.type.toUpperCase() : "" }), (0, r.jsx)("span", { children: (0, g.hI)(t2) || (0, g.Ri)(t2) ? t2.lastUsed : "" })] }), W2()] })] })] }, t2.id) : (0, r.jsx)(eV, { children: (0, r.jsxs)(eq, { css: { gridTemplateColumns: D2.gridTemplate }, disabled: a2 && (i2 || h2), isSelected: a2, isChatTab: "chats" === n2, onMouseEnter: () => x2(true), onMouseLeave: () => x2(false), children: [(0, r.jsx)("div", { style: { display: "flex", alignItems: "center" }, children: A2 }), D2.columns.map((e11) => (0, r.jsx)(eG, { css: { width: e11.width, minWidth: e11.width }, children: z2(e11) }, e11.key))] }, t2.id) });
  }), eQ = (e10, t2) => ({ fontSize: "title" === e10 ? c.w4.fontSizes.base : c.w4.fontSizes.sm, color: "title" === e10 ? c.w4.colors.gray12 : c.w4.colors.gray9, fontWeight: "title" === e10 ? c.w4.fontWeights.medium : c.w4.fontWeights.semiBold, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%", cursor: "title" !== e10 || t2 ? "default" : "pointer", paddingRight: "title" === e10 ? "67px" : void 0 }), eV = (0, c.I4)("div", { display: "grid", minWidth: 0 }), eq = (0, c.I4)("div", { position: "relative", display: "grid", height: (0, d.D)(56), alignItems: "center", paddingLeft: (0, d.D)(8), "@media (min-width: 1024px)": { paddingLeft: (0, d.D)(34) }, borderBottom: "".concat((0, d.D)(1), " solid"), transition: "background-color 0.2s ease", variants: { disabled: { true: { pointerEvents: "none", opacity: 0.6 } }, isSelected: { true: { borderBottomColor: c.w4.colors.blue9, backgroundColor: c.w4.colors.blue2, "&:hover": { backgroundColor: c.w4.colors.blue2 } }, false: { borderBottomColor: c.w4.colors.gray7, backgroundColor: "transparent", "&:hover": { backgroundColor: c.w4.colors.gray2 } } }, isChatTab: { true: { "&:hover": { ".title": { color: c.w4.colors.blue11, textDecoration: "underline" } } }, false: {} } } }), eG = (0, c.I4)("div", { display: "flex", alignItems: "center", minWidth: 0 }), eX = (0, c.I4)("div", { display: "flex", alignItems: "flex-start", padding: "".concat((0, d.D)(12), " ").concat((0, d.D)(16), " ").concat((0, d.D)(12), " ").concat((0, d.D)(8)), fontFamily: c.w4.fonts.sansSerif, borderBottom: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.gray7), variants: { disabled: { true: { pointerEvents: "none", opacity: 0.6 } }, isSelected: { true: { borderBottomColor: c.w4.colors.blue9, backgroundColor: c.w4.colors.blue2 } } } }), eZ = (0, c.I4)("div", { width: (0, d.D)(32), height: (0, d.D)(24), flexShrink: 0, display: "flex", alignItems: "center" }), eJ = (0, c.I4)("div", { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: (0, d.D)(4) }), e0 = (0, c.I4)("div", { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "".concat((0, d.D)(4), " ").concat((0, d.D)(16)) }), e1 = (0, c.I4)("div", { display: "flex", alignItems: "center", gap: (0, d.D)(8), fontFamily: c.w4.fonts.sansSerif, fontSize: c.w4.fontSizes.sm, fontWeight: c.w4.fontWeights.medium, lineHeight: (0, d.D)(20), color: c.w4.colors.gray9, "& > span + span::before": { content: '"\xB7"', marginRight: (0, d.D)(8) } }), e4 = (0, c.I4)("input", { margin: 0, cursor: "pointer", width: (0, d.D)(16), height: (0, d.D)(16) }), e2 = (0, c.I4)("div", { display: "inline-flex", alignItems: "center", gap: (0, d.D)(16), whiteSpace: "nowrap", "@media (min-width: 640px)": { position: "absolute", right: (0, d.D)(16), top: 0, bottom: 0, paddingLeft: (0, d.D)(16), backgroundColor: c.w4.colors.gray2 } }), e6 = (0, c.I4)(I.$, { display: "flex", alignItems: "center", gap: (0, d.D)(6), padding: 0, boxShadow: "none", fontSize: c.w4.fontSizes.sm, fontFamily: c.w4.fonts.sansSerif, fontWeight: c.w4.fontWeights.medium, border: "none", borderRadius: (0, d.D)(0), cursor: "pointer", color: c.w4.colors.gray11, background: "inherit", "&:hover": { color: c.w4.colors.blue11 }, variants: { disabled: { true: { pointerEvents: "none", opacity: 0.5 } } } }), e3 = (0, c.I4)("input", { boxSizing: "border-box", width: "100%", marginRight: (0, d.D)(16), height: (0, d.D)(28), padding: "".concat((0, d.D)(0), " ").concat((0, d.D)(8)), fontFamily: c.w4.fonts.sansSerif, fontSize: c.w4.fontSizes.base, fontWeight: c.w4.fontWeights.medium, color: c.w4.colors.gray12, backgroundColor: c.w4.colors.white, border: "".concat((0, d.D)(1), " solid ").concat(c.w4.colors.blue8), borderRadius: (0, d.D)(4), outline: "none", "&:focus": { borderColor: c.w4.colors.blue9, boxShadow: "".concat((0, d.D)(0), " ").concat((0, d.D)(0), " ").concat((0, d.D)(0), " ").concat((0, d.D)(2), " ").concat(c.w4.colors.blue6) } });
  var e5 = n(2360), e8 = n(82580), e9 = n(26004), e7 = n(36495), te = n(65175), tt = n(34852);
  let tn = () => {
    let { activeTab: e10, selectedItems: t2, librarySelection: n2, librarySelectionClearKey: c2, searchQuery: d2, searchInputRef: u2, sortBy: h2, sortDir: g2, onSortChange: m2, filteredData: x2, isLoading: w2, error: j2, hasNextPage: C2, isFetchingNextPage: I2, fetchNextPage: k2, refetch: N2, handleItemSelect: P2, handleSelectAll: T2, handleTabChange: E2, handleSearchSubmit: W2, handleDeselectAll: z2, setSelectedItems: A2, setLibrarySelection: F2, getSelectedIds: R2 } = f(), [M2, L2] = (0, p.useState)(), [B2, H2] = (0, p.useState)(false), [U2, O2] = (0, p.useState)(false), $2 = (0, e7.M)(), { redirectToPDFChat: _2 } = (0, tt._)(), Y2 = x2.map((e11) => e11.id), K2 = Y2.filter((e11) => R2().includes(e11)).length, Q2 = Y2.length > 0 && K2 === Y2.length, { showToast: V2 } = (0, l._)(), { mutateAsync: q2 } = (0, a.F)(), { startChatWithLibraryCitationAttachments: G2, isProcessingChatWithPdf: X2 } = (0, i.m)({ initiateConversation: q2, showToast: V2, baseUrl: "https://edit.paperpal.com" }), { handleDelete: Z2, isDeleting: J2 } = v({ activeTab: e10, selectedItems: R2(), onClearSelection: () => A2([]), refetch: N2, isAllSelected: Q2, totalCount: x2.length }), ee2 = (0, p.useCallback)(async (e11) => {
      let t3 = await Z2(e11);
      t3.success ? V2({ title: "Deleted successfuly!", color: "danger" }) : t3.errorReason && V2({ title: t3.errorReason, color: "danger" });
    }, [Z2, V2]), { configStats: et2, setLibrarySelectedUploadIds: en2 } = (0, b.f)((0, e9.k)((e11) => ({ configStats: e11.configStats, setLibrarySelectedUploadIds: e11.setLibrarySelectedUploadIds }))), er2 = (0, p.useCallback)((e11) => {
      L2(e11);
    }, []), ea2 = (0, p.useMemo)(() => (0, o.V)(n2), [n2]), { shouldShowChatPrimeNudge: ei2, shouldShowChatProNudge: eo2, isChatDisabled: el2, chatTooltip: es2 } = (0, y.$)(ea2.length);
    (0, p.useEffect)(() => (en2("library" === e10 ? ea2 : []), () => en2([])), [e10, ea2, en2]);
    let ec2 = (0, p.useRef)(false);
    (0, p.useEffect)(() => {
      let e11 = ei2 || eo2;
      if (e11 && !ec2.current) {
        let e12 = et2.monthlyFileUploadBalance, t3 = ei2 ? "Prime" : "Pro";
        V2({ title: e12 <= 0 ? "You have exhausted your maximum monthly uses limit. Purchase ".concat(t3, " for more.") : "Only ".concat(e12, " file use").concat(1 === e12 ? "" : "s", " remaining. Purchase ").concat(t3, " for more."), color: "warning" });
      }
      ec2.current = e11;
    }, [ei2, eo2, et2.monthlyFileUploadBalance, V2]);
    let ed2 = (0, p.useCallback)(() => {
      if ("chats" !== e10) {
        if (ei2 || eo2) return void O2(true);
        V2({ title: "Setting up your chat......", color: "info" }), G2(ea2, "");
      }
    }, [e10, ea2, G2, ei2, eo2, V2]);
    (0, p.useEffect)(() => {
      H2(X2);
    }, [X2]);
    let eu2 = (0, p.useCallback)((e11) => {
      let t3 = e11.currentTarget;
      t3.scrollHeight - t3.scrollTop - t3.clientHeight < 80 && C2 && !I2 && k2();
    }, [C2, I2, k2]), eh2 = "library" === e10 ? ea2.length : t2.length;
    return (0, r.jsxs)(tl, { children: [(0, r.jsxs)(tr, { children: [(0, r.jsx)(ta, { children: (0, r.jsx)(D.tU, { actionInProgress: B2, activeTab: e10, onTabChange: E2 }) }), (0, r.jsx)(ti, { children: (0, r.jsx)(D.Ey, { actionInProgress: B2, selectedCount: eh2, activeTab: e10, onChatAction: ed2, onDeleteAction: er2, onDeselectAll: z2, isChatDisabled: el2, chatTooltip: es2, shouldShowChatPrimeNudge: ei2, shouldShowChatProNudge: eo2 }) }), (0, r.jsx)(to, { children: (0, r.jsx)(S, { searchInputRef: u2, sortBy: h2, sortDir: g2, onSortChange: m2, onSearchSubmit: W2, activeTab: e10 }) })] }), "library" === e10 ? (0, r.jsx)(td, { children: (0, r.jsx)(ew, { searchQuery: d2, sortBy: h2, sortDir: g2, maxFiles: et2.fileUploadCap, clearSelectionKey: c2, onSelectionChange: F2 }) }) : (0, r.jsx)(r.Fragment, { children: (0, r.jsxs)(tc, { children: [(0, r.jsx)(eF, { activeTab: e10, isAllSelected: Q2, onSelectAll: T2 }), (0, r.jsxs)(tu, { onScroll: eu2, children: [w2 ? (0, r.jsx)(eL, {}) : null, j2 && !w2 ? (0, r.jsx)(eB, { activeTab: e10 }) : null, w2 || j2 || 0 !== x2.length ? null : (0, r.jsx)(eO, { activeTab: e10, isFiltered: !!d2 }), !w2 && !j2 && x2.map((t3) => (0, r.jsx)(eK, { item: t3, activeTab: e10, isSelected: R2().includes(t3.id), onItemSelect: P2, onDeleteItem: er2, setSelectedItems: A2, isDeleting: J2, actionInProgress: B2, redirectToPDFChat: _2 }, t3.id)), I2 && (0, r.jsx)(eL, {})] })] }) }), !!M2 && (0, r.jsx)(s.K, { size: "small", title: "Delete ".concat(t2.length > 1 ? "these conversations" : "this conversation", "?"), description: "This will permanently delete the entire chat ".concat(t2.length > 1 ? "threads" : "history", ". Your uploaded file(s) will remain in your Library and can be used in new conversations."), closeCaption: "No, don\u2019t delete", confirmCaption: "Yes, delete permanently", open: !!M2, confirmAction: () => ee2(M2), close: () => L2(void 0) }), U2 && (0, r.jsx)(e5.b, { coreApi: te.kg, isChinaUser: $2, children: (0, r.jsx)(e8.k, { onClose: O2 }) })] });
  }, tr = (0, c.I4)("div", { position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", marginBottom: (0, d.D)(24), paddingBottom: (0, d.D)(8), gap: (0, d.D)(16), "@container (min-width: 1200px)": { display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)" }, "@media (max-width: 639px)": { display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: (0, d.D)(8), marginBottom: (0, d.D)(12), paddingBottom: 0 } }), ta = (0, c.I4)("div", { display: "flex", alignItems: "center", justifyContent: "flex-start", "@container (max-width: 1199px)": { flex: 1, minWidth: 0, order: 1 }, "@container (min-width: 1200px)": { gridColumn: "1" } }), ti = (0, c.I4)("div", { display: "flex", alignItems: "center", justifyContent: "center", "&:empty": { display: "none" }, "@container (max-width: 1199px)": { flex: "1 1 100%", order: 5 }, "@container (min-width: 1200px)": { gridColumn: "2" } }), to = (0, c.I4)("div", { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: (0, d.D)(16), minWidth: 0, "@container (max-width: 1199px)": { marginLeft: "auto", flex: "0 1 auto", minWidth: 0, order: 2 }, "@container (min-width: 1200px)": { gridColumn: "3" }, "@media (max-width: 639px)": { display: "contents" } }), tl = (0, c.I4)("div", { position: "relative", width: "100%", containerType: "inline-size" }), ts = "26rem", tc = (0, c.I4)("div", { borderRadius: (0, d.D)(8), overflow: "hidden", width: "100%", height: ts, display: "flex", flexDirection: "column", "@media (max-width: 639px)": { borderRadius: (0, d.D)(6), maxWidth: "100vw" } }), td = (0, c.I4)("div", { height: ts, display: "flex", borderRadius: (0, d.D)(8), overflow: "hidden" }), tu = (0, c.I4)("div", { flex: 1, minHeight: 0, overflowY: "auto", scrollbarGutter: "stable", "&::-webkit-scrollbar": { width: (0, d.D)(8) }, "&::-webkit-scrollbar-thumb": { background: c.w4.colors.gray7, borderRadius: (0, d.D)(4) } });
}, 82696: (e, t, n) => {
  "use strict";
  n.d(t, { M: () => u, e: () => h });
  var r = n(78773), a = n(84908), i = n(53239), o = n(11445), l = n(78370);
  let s = (e2) => {
    let t2 = Date.now() - e2;
    return t2 < 3e4 ? 5e3 : t2 < 12e4 ? 1e4 : 3e4;
  }, c = o.z.object({ success: o.z.boolean().optional(), data: o.z.object({ chatPdfDocumentId: o.z.string().optional(), processingPercentage: o.z.number(), processingComplete: o.z.boolean(), processingFailed: o.z.boolean(), oldItemId: o.z.number().optional(), item: a.m2.optional() }) }), d = () => {
    let { webApiClient: e2 } = (0, l.p)();
    return async function(t2, n2) {
      let r2 = await e2.get("/api/v1/libraries/".concat(t2, "/items/").concat(n2, "/from-upload/status"));
      return c.parse(r2);
    };
  }, u = (e2) => {
    let { libraryId: t2, itemId: n2, enabled: a2 = true } = e2, o2 = d(), l2 = "".concat(t2, "-").concat(n2), c2 = (0, i.useRef)({ key: l2, startedAt: Date.now() });
    return c2.current.key !== l2 && (c2.current = { key: l2, startedAt: Date.now() }), (0, r.useQuery)({ queryKey: ["from-upload-status", t2, n2], queryFn: async () => {
      if (t2 && n2) return await o2(t2, n2);
    }, enabled: !!(a2 && t2 && n2), refetchInterval: (e3) => {
      let t3 = null == e3 ? void 0 : e3.data;
      return t3 ? !t3.processingFailed && (100 !== t3.processingPercentage || !t3.processingComplete || !!t3.processingFailed || !t3.item) && s(c2.current.startedAt) : s(c2.current.startedAt);
    }, retry: false, refetchOnWindowFocus: false, cacheTime: 0 });
  }, h = (e2) => {
    let t2 = d(), n2 = (0, i.useRef)(/* @__PURE__ */ new Map());
    return (0, r.useQueries)({ queries: e2.map((e3) => {
      n2.current.has(e3.itemId) || n2.current.set(e3.itemId, Date.now());
      let r2 = n2.current.get(e3.itemId);
      return { queryKey: ["from-upload-status", e3.libraryId, e3.itemId], queryFn: async () => await t2(e3.libraryId, e3.itemId), enabled: !!(e3.libraryId && e3.itemId), refetchInterval: (e4) => {
        let t3 = null == e4 ? void 0 : e4.data;
        return t3 ? !t3.processingFailed && (100 !== t3.processingPercentage || !t3.processingComplete || !!t3.processingFailed || !t3.item) && s(r2) : s(r2);
      }, retry: false, refetchOnWindowFocus: false, cacheTime: 0 };
    }) });
  };
}, 94892: (e, t, n) => {
  "use strict";
  n.d(t, { Q: () => a });
  var r = n(53239);
  let a = (e2) => {
    let [t2, n2] = (0, r.useState)(() => null != e2 ? e2 : /* @__PURE__ */ new Set());
    return [t2, (0, r.useCallback)((e3) => {
      n2((t3) => {
        let n3 = new Set(t3);
        return n3.has(e3) ? n3.delete(e3) : n3.add(e3), n3;
      });
    }, []), n2];
  };
}, 95982: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => o });
  var r = "uppy-dropzone-file-input", a = n(53239), i = n(9628);
  function o(e2) {
    var t2 = (0, i.v1)();
    return (0, a.useMemo)(function() {
      return (function(e3) {
        var t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = function(n3) {
          n3.preventDefault(), n3.stopPropagation();
          var r2, a3, i3, o3 = Array.from(null != (r2 = null == (a3 = n3.dataTransfer) ? void 0 : a3.files) ? r2 : []);
          o3.length && (null == (i3 = t3.onDrop) || i3.call(t3, o3), e3.uppy.addFiles(o3.map(function(e4) {
            return { name: e4.name, type: e4.type, data: e4 };
          })));
        }, a2 = function(e4) {
          var n3;
          e4.preventDefault(), e4.stopPropagation(), null == (n3 = t3.onDragOver) || n3.call(t3, e4);
        }, i2 = function(e4) {
          var n3;
          e4.preventDefault(), e4.stopPropagation(), null == (n3 = t3.onDragEnter) || n3.call(t3, e4);
        }, o2 = function(e4) {
          var n3;
          e4.preventDefault(), e4.stopPropagation(), null == (n3 = t3.onDragLeave) || n3.call(t3, e4);
        }, l = function() {
          if (!t3.noClick) {
            var e4 = document.getElementById(r);
            null == e4 || e4.click();
          }
        }, s = function(e4) {
          (" " === e4.key || "Enter" === e4.key || 32 === e4.keyCode || 13 === e4.keyCode) && l();
        }, c = function(n3) {
          var r2, a3, i3 = n3.target, o3 = Array.from(null != (r2 = i3.files) ? r2 : []);
          o3.length && (null == (a3 = t3.onFileInputChange) || a3.call(t3, o3), e3.uppy.addFiles(o3.map(function(e4) {
            return { source: "drag-drop", name: e4.name, type: e4.type, data: e4 };
          })), i3.value = "");
        };
        return { getRootProps: function() {
          return { onDragEnter: i2, onDragOver: a2, onDragLeave: o2, onDrop: n2, onClick: l, onKeyPress: s };
        }, getInputProps: function() {
          return { id: r, type: "file", multiple: true, onChange: c };
        } };
      })(t2, e2);
    }, [t2, null == e2 ? void 0 : e2.noClick, null == e2 ? void 0 : e2.onDragOver, null == e2 ? void 0 : e2.onDragEnter, null == e2 ? void 0 : e2.onDragLeave, null == e2 ? void 0 : e2.onDrop, null == e2 ? void 0 : e2.onFileInputChange, e2]);
  }
}, 98956: (e, t, n) => {
  "use strict";
  n.d(t, { E: () => l });
  var r = n(80263), a = n(95982), i = n(1961), o = n(53239);
  let l = (0, o.forwardRef)((e2, t2) => {
    let { accept: n2, multiple: l2, maxFiles: s, inputRef: c } = e2, d = (0, o.useMemo)(() => void 0 !== l2 ? l2 : (null != s ? s : 1) > 1, [l2, s]), { getRootProps: u, getInputProps: h } = (0, a.V)({ noClick: true }), { getButtonProps: g, getInputProps: p } = (0, i.W)({ multiple: d, accept: n2 });
    return (0, r.jsxs)("div", { className: "s3-input-container", children: [(0, r.jsx)("input", { ...h(), style: { display: "none" } }), (0, r.jsxs)("div", { style: { height: "inherit" }, ...u(), children: [(0, r.jsx)("input", { ...p(), ref: c, style: { opacity: 0 }, className: "w-full" }), (0, r.jsx)("button", { ...g(), ref: t2, children: "Upload" })] })] });
  });
  l.displayName = "S3UploadButton";
} }]);
