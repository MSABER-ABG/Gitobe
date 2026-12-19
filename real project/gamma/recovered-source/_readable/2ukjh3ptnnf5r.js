;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "1f34f0f0-61a1-0491-2a9c-a2bd77a3cab0");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 925333, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(969641), r = e.i(970346), t = e.i(402818), l = e.i(555145), a = e.i(344233), o = e.i(887527), d = e.i(654656), c = e.i(524473), f = e.i(541075), x = e.i(358280), u = e.i(408122), p = e.i(191788), j = e.i(103104), m = e.i(418755), h = e.i(551880), g = e.i(657056), b = e.i(933926);
  e.s(["f", 0, ({ onFix: e2 }) => {
    let v = (0, m.g)(g.Y), O = (0, m.g)(h.CM), k = (0, b.f)(v), [C, y] = (0, p.useState)(false), w = k.length;
    return 0 === w ? null : (0, i.jsxs)(s.f, { bg: "orange.50", borderRadius: "md", px: 3, py: 2, w: "100%", children: [(0, i.jsxs)(l.f, { spacing: 2, w: "100%", alignItems: "flex-start", children: [(0, i.jsxs)(d.f, { spacing: 0, alignItems: "flex-start", flex: 1, children: [(0, i.jsxs)(l.f, { spacing: 2, children: [(0, i.jsx)(s.f, { color: "orange.500", flexShrink: 0, children: (0, i.jsx)(f.f, { icon: c.Pr }) }), (0, i.jsx)(o.f, { fontSize: "sm", fontWeight: "bold", color: "orange.700", children: "slide" === O ? (0, i.jsx)(x.O, { id: "cCNK3J", values: { cardCount: w } }) : (0, i.jsx)(x.O, { id: "-aY-4l", values: { cardCount: w } }) })] }), (0, i.jsx)(o.f, { fontSize: "sm", color: "orange.700", children: (0, i.jsx)(x.O, { id: "5JQFuk", values: { POWERPOINT_PROPER_NOUN: j.Nm, GOOGLE_SLIDES_PROPER_NOUN: j.PI } }) })] }), (0, i.jsx)(n.f, { size: "xs", variant: "outline", colorScheme: "orange", borderColor: "orange.500", color: "orange.600", fontWeight: "semibold", borderRadius: "full", flexShrink: 0, onClick: () => e2(), children: "slide" === O ? (0, i.jsx)(x.O, { id: "71kKcx" }) : (0, i.jsx)(x.O, { id: "g8uh7m" }) }), (0, i.jsx)(a.f, { "aria-label": C ? u.X._({ id: "H86f9p" }) : u.X._({ id: "1A3EXy" }), icon: (0, i.jsx)(f.f, { icon: C ? c.GM : c.dH, size: "sm" }), size: "xs", variant: "ghost", color: "orange.700", onClick: () => y((e3) => !e3) })] }), (0, i.jsx)(r.f, { in: C, animateOpacity: true, children: (0, i.jsx)(d.f, { spacing: 0, alignItems: "stretch", pt: 2, maxH: 56, overflowY: "auto", divider: (0, i.jsx)(t.f, { borderColor: "orange.100" }), children: k.map((r2) => (0, i.jsxs)(l.f, { spacing: 3, py: 2, children: [(0, i.jsx)(s.f, { borderWidth: "1px", borderColor: "orange.600", color: "orange.700", borderRadius: "md", minW: 6, h: 6, px: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "sm", fontWeight: "semibold", flexShrink: 0, children: r2.number }), (0, i.jsx)(o.f, { fontSize: "sm", noOfLines: 1, flex: 1, color: "orange.800", children: r2.title || (0, i.jsx)(x.O, { id: "wja8aL" }) }), (0, i.jsx)(n.f, { size: "xs", variant: "link", color: "orange.600", fontWeight: "bold", textDecoration: "underline", flexShrink: 0, rightIcon: (0, i.jsx)(f.f, { icon: c.t6 }), onClick: () => e2(r2.cardId), children: "slide" === O ? (0, i.jsx)(x.O, { id: "jySYMy" }) : (0, i.jsx)(x.O, { id: "moMsE-" }) })] }, r2.cardId)) }) })] });
  }]);
}, 793741, (e) => {
  "use strict";
  var i = e.i(191788), s = e.i(82050), n = e.i(418755), r = e.i(89699), t = e.i(657056);
  let l = (e2) => `gamma:exportOverflowGuidesActivated:${e2}`;
  e.s(["V", 0, () => {
    let e2 = (0, n.t)(), a = (0, n.g)(s.$);
    return (0, i.useCallback)(() => {
      if (a) try {
        r.k.setItem(l(a), "true");
      } catch (e3) {
        console.error("[useActivateOverflowGuides] Error persisting activation", e3);
      }
      e2((0, t.r)(true));
    }, [e2, a]);
  }, "j", 0, () => {
    let e2 = (0, n.t)(), a = (0, n.g)(s.$);
    (0, i.useEffect)(() => {
      if (e2((0, t.H)(a ?? null)), !a) return;
      let i2 = false;
      try {
        i2 = "true" === r.k.getItem(l(a));
      } catch (e3) {
        console.error("[useSyncOverflowGuidesActivation] Error reading activation", e3);
      }
      e2((0, t.r)(i2));
    }, [e2, a]);
  }]);
}, 933926, (e) => {
  "use strict";
  var i = e.i(191788), s = e.i(189938), n = e.i(418755), r = e.i(551880);
  e.s(["f", 0, (e2) => {
    let t = (0, n.g)(r.XR), l = (0, n.g)(s.R);
    return (0, i.useMemo)(() => {
      let i2 = /* @__PURE__ */ new Set();
      return e2.filter((e3) => !i2.has(e3) && (i2.add(e3), true)).map((e3) => ({ cardId: e3, number: t.indexOf(e3) + 1, title: l[e3]?.title ?? "" })).filter((e3) => e3.number > 0).sort((e3, i3) => e3.number - i3.number);
    }, [e2, t, l]);
  }]);
}, 690443, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(865799), n = e.i(428683), r = e.i(969641), t = e.i(53158), l = e.i(721455), a = e.i(555145), o = e.i(148318), d = e.i(182895), c = e.i(704273), f = e.i(259658), x = e.i(935020), u = e.i(887527), p = e.i(216912), j = e.i(524473), m = e.i(541075), h = e.i(358280), g = e.i(408122), b = e.i(902362);
  let v = { slide: { enter: { visibility: "visible", opacity: 1, scaleY: 1, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } }, exit: { transitionEnd: { visibility: "hidden" }, opacity: 0, scaleY: 0.1, transition: { duration: 0.1, ease: "easeOut" } } } }, O = (0, p.f)(({ file: e2, selectedPageId: p2, onPageSelected: O2, getMenuItemProps: k, children: C, animation: y, matchWidth: w = true, currentPageId: S, maxHeight: _, maxH: I, ...A }, E) => {
    let M = e2.pages.find((e3) => e3.id === p2);
    return (0, i.jsxs)(l.k, { isLazy: true, matchWidth: w, children: [(0, i.jsx)(o.f, { textAlign: "start", as: r.f, variant: "plain", rightIcon: (0, i.jsx)(m.f, { icon: j.es }), leftIcon: (0, i.jsx)(b.f, { isMainPage: M?.id === e2.mainPageId }), ref: E, ...A, children: C ?? (0, i.jsx)(u.f, { noOfLines: 1, fontSize: ["xs", "sm"], children: M?.title ?? (0, i.jsx)(h.O, { id: "wtrAUY" }) }) }), (0, i.jsx)(x.f, { children: (0, i.jsx)(c.f, { zIndex: "modalPopover", maxWidth: w ? void 0 : "sm", maxHeight: I ?? _ ?? "45vh", overflowY: "auto", motionProps: y ? { variants: v[y] } : void 0, children: (0, i.jsx)(f.f, { type: "radio", value: p2, title: g.X._({ id: "wRR604" }), onChange: (i2) => {
      O2(e2.pages.find((e3) => e3.id === i2));
    }, children: e2.pages.map((r2) => (0, i.jsx)(d.f, { fontSize: "sm", value: r2.id, ...k?.(r2) ?? {}, children: (0, i.jsxs)(a.f, { as: "span", gap: 2, alignItems: "center", w: "100%", children: [(0, i.jsx)(b.f, { isMainPage: r2.id === e2.mainPageId, isSelected: r2.id === p2 }), (0, i.jsx)(u.f, { as: "span", noOfLines: 1, flex: "1", children: r2.title }), r2.id === S && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(n.f, { as: "span", flex: 1, justifySelf: "flex-end" }), (0, i.jsx)(s.f, { colorScheme: "blue", display: { base: "none", md: "block" }, children: (0, i.jsx)(h.O, { id: "VJUm9p" }) }), (0, i.jsx)(t.f, { display: { base: "block", md: "none" }, size: "1.5", bg: "blue.100" })] })] }) }, r2.id)) }) }) })] });
  });
  e.s(["f", 0, O]);
}, 961587, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(969641), r = e.i(402818), t = e.i(613616), l = e.i(555145), a = e.i(344233), o = e.i(775493), d = e.i(704077), c = e.i(112010), f = e.i(588183), x = e.i(75495), u = e.i(575329), p = e.i(751827), j = e.i(96095), m = e.i(864860), h = e.i(918228), g = e.i(865786), b = e.i(878726), v = e.i(595995), O = e.i(887527), k = e.i(892194), C = e.i(524473), y = e.i(541075);
  e.i(828525);
  var w = e.i(876533), S = e.i(358280), _ = e.i(408122), I = e.i(191788), A = e.i(717993);
  e.i(185340);
  var E = e.i(727961), M = e.i(976154), R = e.i(606004), P = e.i(202593), D = e.i(588882), z = e.i(418755), N = e.i(989568), L = e.i(25890), F = e.i(236800), T = e.i(471103), G = e.i(13177), W = e.i(948484), X = e.i(717381), U = e.i(663012), B = e.i(854097), H = e.i(846237), V = e.i(48474), K = e.i(943598), q = e.i(681151), $ = e.i(64550), Q = e.i(465836), Y = e.i(326384), J = e.i(237775);
  e.i(195305);
  var Z = e.i(994633), ee = e.i(25747), ei = e.i(818888), es = e.i(576897), en = e.i(902362);
  let er = (e2) => {
    let i2 = (0, Z.X)(), { canView: s2, canComment: n2, canEdit: r2, canManageFile: t2, canOpenSharePanel: l2 } = (0, Q.f)(e2);
    return { manage_workspace: i2, manage: t2, edit: r2, comment: n2, view: s2, open_share: l2 };
  };
  function et(e2, i2) {
    let s2 = i2.canAccess;
    return void 0 === s2 || ("function" == typeof s2 ? s2(e2) : "string" == typeof s2 ? e2[s2] : !s2.find((i3) => !e2[i3]));
  }
  let el = ({ editorCtx: e2, isSitesSupported: n2 = true, isPasswordSupported: r2 = true, isEmbedSupported: t2 = true, isSearchIndexingSupported: l2 = true, onOpenFolderSharing: a2, onOpenGroupMembers: o2 }) => {
    let d2 = (0, k.W)("gray.100", "gray.700"), c2 = (0, k.W)("gray.600", "gray.500"), f2 = (0, z.g)(P.P), x2 = (0, z.g)(P.e), u2 = (0, z.g)(P.V), p2 = (0, z.g)(P.$), { user: j2 } = (0, ee.G)(), m2 = (0, Y.z)(u2, j2), C2 = m2 ? (0, Y.W)()[m2] : null, y2 = (0, z.t)(), w2 = f2[x2.panel], S2 = (0, v.t)(), _2 = x2.subPanel, A2 = er(u2);
    if (!u2 || !p2 || !et(A2, w2)) return null;
    let E2 = u2.contentType === M.xF.Html, R2 = l2 && !E2, D2 = Object.entries(w2.panels).flatMap((e3) => {
      let [s2, l3] = e3;
      if (E2 && ("export" === s2 || "embed" === s2 || "publishing" === s2) || !n2 && "publishing" === s2 || !t2 && "embed" === s2 || "general" === s2 && !n2 && !r2 && !R2 || "general" === s2 && E2 && u2.pages.length < 2) return [];
      let { getLabelSpec: a3, ...o3 } = l3, d3 = a3();
      return "page_selector" === d3.type ? u2.pages.map((e4, n3) => [s2, { ...o3, type: "page", id: e4.id, heading: 0 === n3 ? d3.heading : void 0, labelSpec: { label: (0, i.jsx)(O.f, { children: e4.title }), icon: (0, i.jsx)(en.f, { isMainPage: u2.mainPageId === e4.id }) } }]) : [[s2, { ...o3, type: "label", labelSpec: d3 }]];
    }).filter(([e3, i2]) => et(A2, i2));
    if (!D2.length) return null;
    let N2 = D2.findIndex(([e3, i2]) => e3 === _2 && ("page" !== i2.type || i2.id === p2.id));
    N2 < 0 && (N2 = 0);
    let [T2, B2] = D2.at(N2);
    return (0, i.jsxs)(h.f, { __css: S2.tabpanel, spacing: 4, px: "0", pb: "0", children: ["sharing" === x2.panel && C2 && (0, i.jsx)(O.f, { fontSize: "sm", opacity: 0.7, children: C2.title(u2.workspace?.name) }), (0, i.jsxs)(v.i, { isLazy: true, variant: "soft-rounded", orientation: "vertical", size: "sm", index: N2, onChange: (e3) => {
      let i2 = D2.at(e3);
      if (!i2) return void console.error(`Index=${e3} out of range`);
      let [s2, n3] = i2, r3 = "page" === n3.type && u2.pages.find((e4) => e4.id === n3.id);
      y2((0, P.y)({ file: u2, pageId: r3 ? r3.id : p2.id, panel: x2.panel, subPanel: s2 }));
    }, children: [(0, i.jsx)(b.f, { display: D2.length > 1 ? void 0 : "none", borderInlineEndWidth: "1px", borderColor: d2, w: "3xs", pe: 4, flexShrink: 0, flexGrow: 0, children: D2.map(([e3, n3]) => {
      let r3 = n3.labelSpec;
      return (0, i.jsxs)(I.Fragment, { children: ["page" === n3.type && n3.heading ? (0, i.jsx)(O.f, { borderTop: 1, borderStyle: "solid", pt: 2, mt: "1", borderColor: d2, color: c2, fontSize: "sm", children: n3.heading }) : null, (0, i.jsxs)(g.f, { display: "flex", gap: 2, alignItems: "center", justifyContent: "flex-start", textAlign: "start", children: [(0, i.jsx)(s.f, { as: "span", children: r3.icon }), (0, i.jsx)(s.f, { as: "span", noOfLines: 1, children: r3.label })] })] }, "page" === n3.type ? `${e3}-${n3.id}` : e3);
    }) }), (0, i.jsx)(s.f, { __css: S2.tabpanel, flexGrow: 1, pt: "0", pe: 0, ps: D2.length > 1 ? void 0 : 0, minH: "300px", children: (() => {
      switch (x2.panel) {
        case "sharing":
          switch (T2) {
            case "share":
              return (0, i.jsx)(X.f, { isPasswordSupported: r2, onOpenFolderSharing: a2, onOpenGroupMembers: o2 });
            case "export":
              return (0, i.jsx)(F.f, { editorCtx: e2 });
            case "embed":
              return (0, i.jsx)(L.f, {});
          }
          break;
        case "settings":
          switch (T2) {
            case "general":
              return (0, i.jsx)(W.f, { isSitesSupported: n2, isSearchIndexingSupported: R2 });
            case "page":
              return (0, i.jsx)(U.f, { editorCtx: e2 });
            case "publishing":
              return (0, i.jsx)(G.f, {});
          }
      }
      return B2.labelSpec.label;
    })() })] })] });
  };
  e.s(["f", 0, ({ onAnalyticsPanelOpen: e2, isDark: k2 = false, editorCtx: L2, isSitesSupported: F2 = true, isPasswordSupported: G2 = true, isEmbedSupported: W2 = true, isSearchIndexingSupported: X2 = true }) => {
    var U2;
    let Z2, { isInOfflineMode: en2 } = (0, R.f)(), { user: ea, currentWorkspace: eo } = (0, ee.G)(), ed = (0, z.g)(P.V), ec = (0, z.g)(P.$), ef = (0, z.g)(P.T), ex = (0, z.g)(P.g), eu = (0, Y.z)(ed, ea), ep = eu ? (0, Y.W)()[eu] : null, ej = (0, B.K)(ed, eo), em = ed?.title || (0, i.jsx)(S.O, { id: "wja8aL" }), eh = er(ed), { canManageFile: eg } = (0, Q.f)(ed), eb = ed && eg && e2 && ed.contentType !== M.xF.Html, ev = (0, B.I)(ed), eO = (0, z.g)(P.P), ek = (0, z.t)(), eC = (0, z.g)(P.e), ey = (0, z.g)(P.R), ew = (0, I.useRef)(null), [eS, e_] = (0, I.useState)(null), [eI, eA] = (0, I.useState)(null), [eE, eM] = (0, I.useState)(false);
    (0, I.useEffect)(() => {
      ey || eM(false);
    }, [ey]);
    let eR = (0, I.useCallback)((e3) => {
      eM(true), e_(e3);
    }, []), eP = (0, I.useCallback)((e3) => {
      eM(true), eA(e3);
    }, []), [eD, ez] = (0, I.useState)(false), { data: eN } = (0, E.eg)({ variables: { id: ed?.id ?? "" }, skip: !ed || !eD }), eL = !!(eD && ed && ed.workspace?.id && eN?.file), eF = (0, I.useMemo)(() => (0, es.E)({ docTitle: ed?.contentType === M.xF.Html ? ed.title ?? "" : ec?.title, docId: ec?.id, token: ed?.accessLinks?.[0]?.token, absolute: true }), [ed, ec]), eT = (0, I.useCallback)(() => {
      e_(null), eA(null), ez(false), ek((0, P.a)());
    }, [ek]), eG = (0, I.useCallback)(() => {
      e2 && (eT(), e2());
    }, [e2, eT]), eW = eC?.panel === "sharing", eX = Object.entries(eO).map(([e3, i2], s2) => [e3, { ...i2, ix: s2 }]).filter(([e3, i2]) => et(eh, i2)), eU = !ed || !ec || !eX.length, eB = (e3) => {
      let i2 = eX.at(e3);
      if (!i2) return;
      let [s2, n2] = i2;
      return n2.ix;
    };
    if (!eU && !eX.find(([e3]) => e3 === eC.panel)) {
      if (eU = true, void 0 === eB(0)) throw Error("Could not determine active panel");
      ek((0, P.x)(eB(0)));
    }
    return (0, i.jsx)(w.f, { isDark: k2, children: (0, i.jsxs)(ei.G.Provider, { value: !!ex, children: [eL && ed && ed.workspace?.id && eN?.file && (0, i.jsx)(D.f, { files: [{ id: ed.id, workspace: ed.workspace, hasFolder: eN.file.hasFolder, folder: eN.file.folder }], fileTitle: ed.title ?? "", workspaceId: ed.workspace.id, isOpen: true, onClose: () => ez(false) }), eS && ed?.workspace?.id && (0, i.jsx)(H.f, { folder: { ...eS, workspaceId: ed.workspace.id }, isOpen: true, onClose: eT, onBack: () => e_(null) }), eI && ed?.workspace?.id && (0, i.jsx)(K.f, { groupId: eI, workspaceId: ed.workspace.id, isOpen: true, onClose: eT, onBack: () => eA(null), motionPreset: "none" }), (0, i.jsxs)(o.n, { onEsc: eT, motionPreset: eE || ex ? "none" : "scale", isOpen: ey && !eS && !eI && !eL, onClose: eT, trapFocus: !ef, initialFocusRef: ew, size: "4xl", returnFocusOnClose: false, scrollBehavior: "inside", children: [(0, i.jsx)(p.f, { bg: ex ? "transparent" : void 0 }), (0, i.jsxs)(f.f, { mx: 2, maxH: "min(44rem, calc(100% - 7.5rem))", ...ex ? ei.s : {}, children: [(0, i.jsx)(u.f, { children: ed && ed.workspace?.id ? (0, i.jsxs)(l.f, { as: "span", spacing: 2, me: 20, minW: 0, alignItems: "baseline", children: [ex && (0, i.jsx)(a.f, { "aria-label": _.X._({ id: "Dssdnv", values: { backLabel: ex } }), icon: (0, i.jsx)(y.f, { icon: C.eI }), size: "sm", variant: "ghost", alignSelf: "center", onClick: eT, "data-testid": "share-panel-back" }), ep && (0, i.jsx)(s.f, { as: "span", me: 1, alignSelf: "center", children: (0, i.jsx)(q.f, { visibility: ep, isFromOtherOrg: ej }) }), (0, i.jsx)(O.f, { as: "span", noOfLines: 1, minW: 0, flexShrink: 1, children: em ? (0, i.jsx)(S.O, { id: "sit2to", values: { displayName: em } }) : (0, i.jsx)(S.O, { id: "Z8lGw6" }) }), (0, i.jsx)(T.r, { file: ed, canManage: !!eg && !ej && !(0, J.C)(ed), isDisabled: en2, onOpenFolderSharing: eR, onAddToFolder: () => ez(true) })] }) : (0, i.jsxs)(i.Fragment, { children: [ep && (0, i.jsx)(s.f, { as: "span", me: 3, children: (0, i.jsx)(q.f, { visibility: ep, isFromOtherOrg: ej }) }), em ? (0, i.jsx)(S.O, { id: "sit2to", values: { displayName: em } }) : (0, i.jsx)(S.O, { id: "Z8lGw6" })] }) }), ed && ed.workspace?.id && (0, i.jsx)(s.f, { position: "absolute", top: 4, insetEnd: 12, children: (0, i.jsx)(T.D, { file: ed, workspaceId: ed.workspace.id, canManage: !!eg && !ej && !(0, J.C)(ed), isDisabled: en2, onMoveToFolder: () => ez(true) }) }), (0, i.jsx)(c.f, { onClick: eT, ref: ew, top: ed ? 4 : void 0 }), eU && (0, i.jsx)(d.f, { pb: 6, children: (0, i.jsxs)(h.f, { children: [(0, i.jsx)(j.f, { height: 14 }), (0, i.jsx)(j.f, { height: 14 }), (0, i.jsx)(j.f, { height: 14 }), (0, i.jsx)(j.f, { height: 14 })] }) }), !eU && (0, i.jsx)(d.f, { pb: 6, onKeyDown: (e3) => {
      e3.stopPropagation();
      let i2 = e3.target, s2 = i2 === i2.ownerDocument.activeElement;
      "Escape" === e3.key && s2 && ew.current && ew.current.focus();
    }, children: (0, i.jsxs)(v.i, { variant: "line", isLazy: true, index: (U2 = eC.panel, -1 === (Z2 = eX.findIndex(([e3]) => e3 === U2)) ? 0 : Z2), onChange: (e3) => {
      let i2 = eB(e3);
      void 0 !== i2 && ek((0, P.x)(i2));
    }, children: [(0, i.jsx)(b.f, { children: eX.length > 1 && eX.map(([e3, s2]) => (0, i.jsx)(g.f, { children: s2.getLabelSpec().label }, e3)) }), (0, i.jsx)(el, { editorCtx: L2, isSitesSupported: F2, isPasswordSupported: G2, isEmbedSupported: W2, isSearchIndexingSupported: X2, onOpenFolderSharing: eR, onOpenGroupMembers: eP })] }) }), eW && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(x.f, { children: (0, i.jsxs)(t.f, { justifyContent: "space-between", flex: 1, alignItems: "center", gap: 3, children: [eb && (0, i.jsx)(n.f, { flexShrink: 0, isDisabled: en2, leftIcon: (0, i.jsx)(y.f, { icon: C.UP }), variant: "ghost", onClick: eG, children: (0, i.jsx)(S.O, { id: "YaUqUV" }) }), (0, i.jsx)(m.f, {}), (0, i.jsx)($.f, { url: eF, leftIcon: (0, i.jsx)(A.f, { isLocked: !ev }), isDisabled: eU, toastOptions: (0, V.f)("link-copied-toast"), onClick: () => {
      (0, N.W)({ fileId: ed.id, source: "sharePanel" });
    }, children: (0, i.jsx)(S.O, { id: "RGCCrg" }) }), ex && (0, i.jsx)(n.f, { variant: "solid", onClick: eT, children: (0, i.jsx)(S.O, { id: "DPfwMq" }) })] }) })] })] })] }, eE || ex ? "cut" : "animated")] }) });
  }]);
}, 25890, 178940, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(918228), n = e.i(358280), r = e.i(408122), t = e.i(191788), l = e.i(690443), a = e.i(202593), o = e.i(103104), d = e.i(180939), c = e.i(418755), f = e.i(78387), x = e.i(576897), u = e.i(428683), p = e.i(969641), j = e.i(887527), m = e.i(963912), h = e.i(847092), g = e.i(892194), b = e.i(620020), v = e.i(654656);
  e.i(828525);
  var O = e.i(896620), k = e.i(989568);
  let C = "embed-copied-toast", y = ({ embedCode: e2, disabledMessage: s2, docId: r2 }) => {
    let l2 = (0, b.f)(), a2 = (0, g.W)("whiteAlpha.800", "blackAlpha.800"), [o2, d2] = (0, t.useState)(false), { hasCopied: c2, onCopy: f2 } = (0, h.f)(e2), x2 = (0, t.useRef)(null);
    (0, t.useEffect)(() => {
      x2.current && o2 && (x2.current.focus(), x2.current.select());
    }, [o2]);
    let y2 = (0, t.useCallback)(() => d2(true), []), w2 = (0, t.useCallback)(() => d2(false), []), S2 = (0, t.useCallback)(() => {
      f2(), l2.isActive(C) || l2({ id: C, title: (0, i.jsx)(n.O, { id: "ETv-Uw" }), status: "success", duration: 5e3 }), (0, k._)({ docId: r2, source: "sharePanel", type: "embed" });
    }, [r2, f2, l2]), _2 = !!s2;
    return (0, i.jsxs)(v.f, { spacing: 4, align: "stretch", children: [(0, i.jsxs)(u.f, { position: "relative", children: [(0, i.jsx)(m.f, { ref: x2, rows: 5, variant: "filled", fontFamily: "mono", colorScheme: "gray", disabled: _2, onClick: y2, onBlur: w2, isReadOnly: true, resize: "none", pointerEvents: _2 ? "none" : void 0, value: e2, filter: _2 ? "blur(3px)" : void 0 }), _2 && (0, i.jsx)(u.f, { position: "absolute", top: 0, insetStart: 0, insetEnd: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", bg: a2, borderRadius: "md", children: (0, i.jsx)(j.f, { fontSize: "sm", color: "gray.500", textAlign: "center", px: 4, children: s2 }) })] }), (0, i.jsx)(O.f, { label: s2 || "", isDisabled: !_2, placement: "top", children: (0, i.jsx)(p.f, { alignSelf: "flex-end", onClick: S2, isDisabled: _2, size: "sm", ..._2 ? { opacity: "1 !important", color: "gray.400", _hover: { opacity: "1" }, _active: { boxShadow: "0 none" } } : {}, children: c2 ? (0, i.jsx)(n.O, { id: "6V3Ea3" }) : (0, i.jsx)(n.O, { id: "Sx4kHi" }) }) })] });
  };
  var w = e.i(641790), S = e.i(854097);
  let _ = ({ children: e2 }) => (0, i.jsx)(j.f, { fontSize: "sm", children: e2 });
  e.s(["f", 0, _], 178940), e.s(["f", 0, () => {
    let e2 = (0, c.g)(a.e), u2 = (0, c.g)(a.V), p2 = !(0, d.x)(u2) && !(0, S.I)(u2), j2 = (0, c.g)(a.$), m2 = (0, c.t)(), [h2, g2] = (0, t.useState)(j2 ?? { id: "" }), b2 = (0, t.useCallback)(() => {
      u2 && j2 ? m2((0, a.y)({ file: u2, pageId: j2.id, ...e2 })) : console.error("Trying to reopen panel without file or page");
    }, [m2, e2, u2, j2]), v2 = (0, t.useCallback)(() => {
      m2((0, a.a)());
    }, [m2]), O2 = (0, t.useMemo)(() => (0, x.N)({ docId: h2.id, docTitle: h2.title }), [h2.id, h2.title]), k2 = u2.pages.length > 1, C2 = k2 ? (0, i.jsx)(n.O, { id: "lRmAaJ" }) : (0, i.jsx)(n.O, { id: "2QJhbq", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } });
    return u2 && j2 ? (0, i.jsxs)(s.f, { children: [(0, i.jsx)(_, { children: C2 }), k2 && (0, i.jsx)(l.f, { size: "sm", maxW: "md", file: u2, animation: "slide", currentPageId: j2.id, selectedPageId: h2.id, onPageSelected: g2 }), (0, i.jsx)(y, { embedCode: O2, docId: h2.id, disabledMessage: p2 ? r.X._({ id: "9BTB_i" }) : void 0 }), (0, i.jsx)(w.f, { includeTopDivider: true, onClose: v2, onOpen: b2, segmentEvent: f.o.GAMMA_PRO_UPSELL_SHARE_SETTINGS_REMOVE_WATERMARK, targetWorkspace: u2.workspace, upsellLocation: "shareSettingsRemoveWatermark" })] }) : null;
  }], 25890);
}, 236800, 391663, 239508, 93039, 578881, 471103, 264441, 13177, 948484, 252173, 618027, 717381, 663012, 884246, 943598, 64550, 541304, 846237, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(887527), n = e.i(358280), r = e.i(191788), t = e.i(690443), l = e.i(202593), a = e.i(418755), o = e.i(40317), d = e.i(404529), c = e.i(531768), f = e.i(131669), x = e.i(865799), u = e.i(428683), p = e.i(969641), j = e.i(970346), m = e.i(996651), h = e.i(579650), g = e.i(555145), b = e.i(865639), v = e.i(721455), O = e.i(148318), k = e.i(182895), C = e.i(704273), y = e.i(259658), w = e.i(864860), S = e.i(918228), _ = e.i(7820), I = e.i(431408), A = e.i(346903), E = e.i(654656), M = e.i(550530), R = e.i(524473), P = e.i(541075);
  e.i(828525);
  var D = e.i(896620), z = e.i(315261), N = e.i(408122), L = e.i(762368), F = e.i(168489), T = e.i(203828), G = e.i(367792), W = e.i(268236), X = e.i(925333), U = e.i(657056), B = e.i(793741);
  e.i(144786);
  var H = e.i(849187), V = i, K = e.i(575084), q = n;
  let $ = ({ title: e10 = (0, V.jsx)(q.O, { id: "uKp64B" }), description: i10 = (0, V.jsx)(q.O, { id: "iUGE-t" }), buttonLabel: n2 = (0, V.jsx)(q.O, { id: "u5hSeG" }), completedMessage: t2 = (0, V.jsx)(q.O, { id: "ZOLfB_" }), onClick: l2 }) => {
    let [a2, d2] = (0, r.useState)(false);
    return (0, V.jsx)(o.f, { colorScheme: "purple", children: (0, V.jsxs)(g.f, { w: "100%", spacing: "4", children: [(0, V.jsxs)(S.f, { alignItems: "center", spacing: "0", children: [(0, V.jsx)(u.f, { color: "purple.500", children: (0, V.jsx)(P.f, { icon: K.A9, size: "lg" }) }), (0, V.jsx)(s.f, { fontWeight: "bold", fontSize: "xs", color: "purple.600", children: (0, V.jsx)(q.O, { id: "ICUIAA" }) })] }), (0, V.jsxs)(S.f, { spacing: "0", w: "100%", children: [(0, V.jsx)(s.f, { fontWeight: "bold", fontSize: "sm", children: e10 }), (0, V.jsx)(s.f, { fontSize: "xs", children: i10 })] }), a2 ? (0, V.jsxs)(g.f, { spacing: "2", children: [(0, V.jsx)(P.f, { icon: K.JT }), (0, V.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", whiteSpace: "nowrap", children: t2 })] }) : (0, V.jsx)(p.f, { size: "sm", variant: "plain", flexShrink: 0, onClick: () => {
      d2(true), l2();
    }, children: n2 })] }) });
  };
  var Q = e.i(103104), Y = e.i(180939);
  e.i(734710);
  var J = e.i(430378), Z = e.i(78387), ee = e.i(241619), ei = e.i(592190);
  let es = () => {
    let e10 = (0, H.S)("videoExport"), i10 = (0, H.S)("videoExportTransitions");
    return e10 && i10;
  };
  e.s(["f", 0, es], 391663);
  var en = e.i(854097), er = e.i(49202), et = e.i(647031), el = e.i(551880), ea = e.i(820555), eo = e.i(792565), ed = e.i(576897), ec = e.i(641790), ef = e.i(650292);
  let ex = (e10) => ((e11) => {
    if (!e11.trim()) return 0;
    let i10 = 0;
    for (let s10 of e11.split(",")) {
      let e12 = s10.trim();
      if (e12) if (e12.includes("-")) {
        let [s11, n2] = e12.split("-"), r2 = parseInt(s11, 10), t2 = parseInt(n2, 10);
        isNaN(r2) || isNaN(t2) || !(t2 >= r2) || (i10 += t2 - r2 + 1);
      } else isNaN(parseInt(e12, 10)) || (i10 += 1);
    }
    return i10;
  })(e10) > ef.g;
  var eu = e.i(210406), ep = e.i(716004), ej = e.i(725178), em = e.i(50219), eh = e.i(770194), eg = e.i(852888), eb = e.i(882167), ev = e.i(335799), eO = e.i(24790), ek = e.i(344233), eC = e.i(963912), ey = e.i(892194), ew = e.i(620020), eS = e.i(83002), e_ = e.i(727961), eI = e.i(976154), eA = e.i(789255), eE = e.i(601583);
  let eM = [{ key: "layout-shifted", label: (0, i.jsx)(n.O, { id: "B0ylj_" }) }, { key: "text-cut-off", label: (0, i.jsx)(n.O, { id: "691_ts" }) }, { key: "text-too-small", label: (0, i.jsx)(n.O, { id: "5glLt1" }) }, { key: "fonts-changed", label: (0, i.jsx)(n.O, { id: "_Xg6XV" }) }, { key: "export-failed", label: (0, i.jsx)(n.O, { id: "lpYill" }) }, { key: "cant-open-file", label: (0, i.jsx)(n.O, { id: "wGU7M-" }) }, { key: "wrong-colors", label: (0, i.jsx)(n.O, { id: "Lx0mWG" }) }, { key: "background", label: (0, i.jsx)(n.O, { id: "GtJbUa" }) }, { key: "missing-content", label: (0, i.jsx)(n.O, { id: "XoKzka" }) }, { key: "other", label: (0, i.jsx)(n.O, { id: "_IX_7x" }) }], eR = { pdf: ".pdf", pptx: ".pptx", image: ".png", video: ".mp4", google_slides: "Google Slides" }, eP = ({ exportFormat: e10, exportFormatLabel: t2, exportTimestamp: l2, exportId: o2, onDismiss: d2 }) => {
    let [c2] = (0, e_.MO)(), f2 = (0, ew.f)(), x2 = (0, a.t)(), j2 = (0, a.g)(ee.r), m2 = (0, a.g)(ee.y), h2 = (0, a.g)(ee.G), b2 = (0, a.g)(ee.c), v2 = (0, a.g)(ee.i), [O2, k2] = (0, r.useState)(false), C2 = (0, r.useRef)(null), y2 = eR[e10] || t2, w2 = ((e11) => {
      let [, i10] = (0, r.useState)(0);
      return ((0, r.useEffect)(() => {
        let e12 = setInterval(() => i10((e13) => e13 + 1), 3e4);
        return () => clearInterval(e12);
      }, []), Date.now() - e11 < 6e4) ? N.X._({ id: "xOTzt5" }) : (0, eE.$)(new Date(e11));
    })(l2), _2 = (0, ey.W)("gray.200", "gray.700"), I2 = (0, ey.W)("gray.500", "titanium.300"), A2 = (0, ey.W)("gray.100", "elevation.2"), E2 = (0, ey.W)("gray.300", "elevation.6"), R2 = { bg: (0, ey.W)("green.100", "green.900"), color: (0, ey.W)("green.600", "green.200"), borderColor: (0, ey.W)("green.600", "green.500") }, z2 = { bg: (0, ey.W)("red.100", "red.900"), color: (0, ey.W)("red.600", "red.200"), borderColor: (0, ey.W)("red.600", "red.500") }, L2 = (0, r.useCallback)(async (e11, i10, s10, n2) => {
      try {
        if (!o2) throw Error("missing exportId");
        let r2 = await c2({ variables: { input: { exportId: o2, source: eI.ob.Banner, rating: "good" === e11 ? eI.Ew.Good : eI.Ew.Bad, tags: s10 && s10.length > 0 ? s10 : void 0, feedback: i10 || void 0, screenshotUrls: n2 && n2.length > 0 ? n2 : void 0 } } });
        if (r2.data?.addExportFeedback.ok) return;
      } catch {
      }
      x2((0, ee.W)(false)), f2({ id: "export-feedback-error", title: N.X._({ id: "F86vOk" }), description: N.X._({ id: "fpFO3h" }), status: "error", position: "top", duration: 5e3, isClosable: true });
    }, [c2, o2, x2, f2]), F2 = (0, r.useCallback)((e11) => {
      x2((0, ee.U)(e11)), "good" === e11 && L2(e11);
    }, [x2, L2]), T2 = (0, r.useCallback)(() => {
      d2();
    }, [d2]), G2 = (0, r.useCallback)(() => {
      m2 || (x2((0, ee.W)(true)), L2("bad", h2, b2, v2));
    }, [m2, h2, b2, v2, L2, x2]), W2 = (0, r.useCallback)((e11) => x2((0, ee.M)(e11)), [x2]), X2 = (0, r.useCallback)((e11) => x2((0, ee.F)(e11)), [x2]);
    return m2 ? (0, i.jsxs)(g.f, { bg: "green.50", borderRadius: "md", px: 3, py: 2, spacing: 3, w: "100%", children: [(0, i.jsx)(u.f, { color: "green.700", flexShrink: 0, fontSize: "lg", children: (0, i.jsx)(P.f, { icon: K.BV }) }), (0, i.jsxs)(S.f, { spacing: 0, flex: 1, children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", color: "green.800", children: (0, i.jsx)(n.O, { id: "YjNxdI" }) }), (0, i.jsx)(s.f, { fontSize: "xs", color: "green.700", children: (0, i.jsx)(n.O, { id: "CkoyIJ" }) })] }), (0, i.jsx)(eO.f, { size: "sm", color: "green.700", onClick: d2 })] }) : "bad" === j2 ? (0, i.jsx)(u.f, { borderWidth: "1px", borderColor: _2, borderRadius: "md", p: 3, w: "100%", children: (0, i.jsxs)(S.f, { spacing: 3, children: [(0, i.jsxs)(g.f, { justify: "space-between", children: [(0, i.jsxs)(S.f, { spacing: 0, children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(n.O, { id: "i1ExMO" }) }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", children: "google_slides" === e10 ? (0, i.jsx)(n.O, { id: "BGztjP", values: { relativeTime: w2, formatSuffix: y2 } }) : (0, i.jsx)(n.O, { id: "cytKMY", values: { relativeTime: w2, formatSuffix: y2 } }) })] }), (0, i.jsxs)(g.f, { spacing: 1, children: [(0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "d3oQiA" }), placement: "top", children: (0, i.jsx)(ek.f, { "aria-label": N.X._({ id: "yIqZx_" }), "aria-pressed": "true", isDisabled: true, icon: (0, i.jsx)(P.f, { icon: K.Rp }), size: "xs", variant: "unstyled", display: "flex", alignItems: "center", justifyContent: "center", w: 7, h: 7, borderRadius: "md", color: "red.500", bg: "red.50", borderWidth: "2px", borderColor: "red.500", _disabled: { opacity: 1 } }) }), (0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "SGqzta" }), placement: "top", children: (0, i.jsx)(ek.f, { "aria-label": N.X._({ id: "R1bRVT" }), icon: (0, i.jsx)(P.f, { icon: K.OG }), size: "xs", variant: "unstyled", display: "flex", alignItems: "center", justifyContent: "center", w: 7, h: 7, borderRadius: "md", color: I2, bg: A2, borderWidth: "1px", borderColor: E2, _hover: R2, onClick: () => F2("good") }) }), (0, i.jsx)(eO.f, { size: "sm", onClick: d2 })] })] }), (0, i.jsxs)(S.f, { spacing: 2, children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(n.O, { id: "tq89gP" }) }), (0, i.jsx)(M.b, { spacing: 1, children: eM.map(({ key: e11, label: s10 }) => (0, i.jsx)(M.Z, { cursor: "pointer", onClick: () => {
      x2((0, ee.o)(e11));
    }, children: (0, i.jsx)(eS.E, { label: s10, isSelected: b2.includes(e11) }) }, e11)) })] }), (0, i.jsx)(eA.f, { uploadedUrls: v2, onUploaded: W2, onRemoved: X2, onUploadingChange: k2, pasteTargetRef: C2 }), (0, i.jsx)(eC.f, { ref: C2, value: h2, onChange: (e11) => x2((0, ee.e)(e11.target.value)), placeholder: N.X._({ id: "yGWISV" }), size: "sm", fontSize: "sm", rows: 2, resize: "none", maxLength: 500 }), (0, i.jsx)(g.f, { justify: "flex-end", children: (0, i.jsxs)(ev.f, { size: "sm", spacing: 2, children: [(0, i.jsx)(p.f, { variant: "ghost", onClick: T2, children: (0, i.jsx)(n.O, { id: "dEgA5A" }) }), (0, i.jsx)(p.f, { variant: "solid", colorScheme: "blue", isDisabled: O2, onClick: G2, children: (0, i.jsx)(n.O, { id: "1m41_U" }) })] }) })] }) }) : (0, i.jsxs)(g.f, { borderWidth: "1px", borderColor: _2, borderRadius: "md", px: 3, py: 2, spacing: 2, w: "100%", children: [(0, i.jsxs)(S.f, { spacing: 0, flex: 1, children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(n.O, { id: "i1ExMO" }) }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", children: "google_slides" === e10 ? (0, i.jsx)(n.O, { id: "BGztjP", values: { relativeTime: w2, formatSuffix: y2 } }) : (0, i.jsx)(n.O, { id: "cytKMY", values: { relativeTime: w2, formatSuffix: y2 } }) })] }), (0, i.jsxs)(g.f, { spacing: 1, children: [(0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "d3oQiA" }), placement: "top", children: (0, i.jsx)(ek.f, { "aria-label": N.X._({ id: "yIqZx_" }), icon: (0, i.jsx)(P.f, { icon: K.Rp }), size: "xs", variant: "unstyled", display: "flex", alignItems: "center", justifyContent: "center", w: 7, h: 7, borderRadius: "md", color: I2, bg: A2, borderWidth: "1px", borderColor: E2, _hover: z2, onClick: () => F2("bad") }) }), (0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "SGqzta" }), placement: "top", children: (0, i.jsx)(ek.f, { "aria-label": N.X._({ id: "R1bRVT" }), icon: (0, i.jsx)(P.f, { icon: K.OG }), size: "xs", variant: "unstyled", display: "flex", alignItems: "center", justifyContent: "center", w: 7, h: 7, borderRadius: "md", color: I2, bg: A2, borderWidth: "1px", borderColor: E2, _hover: R2, onClick: () => F2("good") }) }), (0, i.jsx)(eO.f, { size: "sm", onClick: d2 })] })] });
  };
  var eD = e.i(341277), ez = e.i(455079);
  let eN = (0, F.default)(() => e.A(733506), { loadableGenerated: { modules: [122932] } }), eL = ({ canEdit: e10, doc: t2, file: l2, editor: c2, onSharePanelOpen: u2, onSharePanelClose: I2, onTryVideoExport: A2, isMultipage: M2 = false, cardRangesDefault: F2 = "" }) => {
    let T2 = (0, ei.u)(l2.theme), V2 = !!(c2 && e10), K2 = !(0, Y.x)(l2) && !(0, en.I)(l2), [q2, ed2] = (0, r.useState)(F2), [ef2, ep2] = (0, r.useState)(""), [ej2, eh2] = (0, r.useState)("" !== F2 ? "custom" : "all"), [eg2, ev2] = (0, r.useState)("med"), eO2 = (0, a.t)(), ek2 = (0, a.g)(ee.h), eC2 = (0, a.g)(el.CM), ey2 = (0, r.useCallback)((e11, i10, s10, n2) => {
      eO2((0, ee.m)({ docId: t2.id, format: e11, formatLabel: i10, exportId: n2 ?? null, ts: Date.now() }));
    }, [eO2, t2.id]), ew2 = (0, r.useCallback)(() => {
      eO2((0, ee.$)());
    }, [eO2]), eS2 = (0, H.S)("docShowcase"), e_2 = (0, H.S)("export"), eI2 = (0, H.S)("exportQualityChoice"), eA2 = (0, H.S)("googleSlidesExport"), eE2 = (0, ea.Q)(), eM2 = es(), [eR2, eL2] = (0, eo.j)("exportZoomToFit", true), [eG2, eX2] = (0, eu.S)(), [eU2, eB2] = (0, r.useState)([]), eH2 = (0, H.S)("pptxNativeTables"), [eV2, eK2] = (0, eo.j)("exportPptxNativeTables", true), [eq2, e$2] = (0, eo.j)("exportExpandToggles", false), eQ2 = (0, eb.f)(c2);
    (0, r.useEffect)(() => (eO2((0, U.p)()), () => {
      eO2((0, U.e)());
    }), [eO2]);
    let eY2 = (0, a.g)(U.E), eJ2 = !!c2 && eY2, eZ2 = (0, B.V)(), e02 = (0, r.useCallback)((e11) => {
      eZ2(), eO2((0, U.D)()), e11 && c2 && (0, et.I)({ cardId: e11, editor: c2 }), I2();
    }, [eZ2, eO2, c2, I2]);
    return e_2 ? (0, i.jsx)(E.f, { spacing: 4, align: "start", pt: 2, children: (0, i.jsxs)(L.u, { clientId: G.S.GOOGLE_DRIVE_IMPORT_CLIENT_ID, children: [(0, i.jsxs)(g.f, { width: "100%", children: [(0, i.jsxs)(v.k, { closeOnSelect: true, children: [(0, i.jsxs)(O.f, { size: "md", boxShadow: "none", textAlign: "start", alignSelf: "flex-start", flex: 1, as: p.f, rightIcon: (0, i.jsx)(P.f, { icon: R.dH }), children: ["all" === ej2 && ("slide" === eC2 ? (0, i.jsx)(n.O, { id: "CRvofG" }) : (0, i.jsx)(n.O, { id: "xa50On" })), "custom" === ej2 && (0, i.jsx)(n.O, { id: "ioxL7D" })] }), (0, i.jsx)(C.f, { children: (0, i.jsxs)(y.f, { defaultValue: ej2, value: ej2, type: "radio", onChange: (e11) => eh2(e11), children: [(0, i.jsx)(k.f, { value: "all", children: "slide" === eC2 ? (0, i.jsx)(n.O, { id: "CRvofG" }) : (0, i.jsx)(n.O, { id: "xa50On" }) }, "all"), (0, i.jsx)(k.f, { value: "custom", children: (0, i.jsx)(n.O, { id: "ioxL7D" }) }, "custom")] }) })] }), (0, i.jsxs)(m.K, { flex: 1, isInvalid: !!ef2, children: ["custom" === ej2 && (0, i.jsx)(b.f, { id: "card-range", type: "text", value: q2, onKeyUp: () => {
      if (!q2) return void ep2("");
      let e11 = q2.match(/^\d+(?:-\d+)?(?:,\h*\d+(?:-\d+)?)*$/gm);
      e11 || ep2(N.X._({ id: "nmWMk6" })), ef2 && e11 && ep2("");
    }, onChange: (e11) => ed2(e11.currentTarget.value), placeholder: N.X._({ id: "pHUJ_X" }) }), (0, i.jsx)(j.f, { in: "" !== ef2, children: (0, i.jsx)(h.f, { children: ef2 }) })] })] }), ek2 && ek2.docId === t2.id && ek2.exportId && (0, i.jsx)(eP, { exportFormat: ek2.format, exportFormatLabel: ek2.formatLabel, exportTimestamp: ek2.ts, exportId: ek2.exportId, onDismiss: ew2 }, ek2.ts), eI2 && (0, i.jsxs)(S.f, { spacing: 2, width: "100%", children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(n.O, { id: "XYfyH2" }) }), (0, i.jsx)(eW, { value: eg2, onChange: ev2 })] }), eJ2 && (0, i.jsx)(X.f, { onFix: e02 }), eQ2 && "custom" !== ej2 && (0, i.jsx)(em.f, { variant: "allCards" }), "custom" === ej2 && ex(q2) && (0, i.jsx)(em.f, { variant: "customRange" }), (0, i.jsxs)(S.f, { spacing: 2, width: "100%", children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(n.O, { id: "523ydf" }) }), (0, i.jsx)(eT, { format: "pdf", label: "PDF", icon: eD.f.pdf.icon, accentColor: eD.f.pdf.accentColor, doc: t2, fileWorkspace: l2.workspace, editor: c2, cardRanges: "custom" === ej2 && "" !== q2 ? q2 : void 0, quality: eI2 ? eg2 : void 0, zoomToFit: eR2, onExportSuccess: ey2 }), (0, i.jsx)(eT, { format: "pptx", label: "PowerPoint", icon: eD.f.pptx.icon, accentColor: eD.f.pptx.accentColor, doc: t2, fileWorkspace: l2.workspace, editor: c2, cardRanges: "custom" === ej2 && "" !== q2 ? q2 : void 0, quality: eI2 ? eg2 : void 0, zoomToFit: eR2, pptxRasterizeCharts: eG2 && eU2.length ? eU2 : void 0, pptxNativeTables: eH2 ? eV2 : void 0, pptxNativeCharts: eG2, expandToggles: eq2, onExportSuccess: ey2, isDisabled: eQ2 && "custom" !== ej2 || "custom" === ej2 && ex(q2) }), eA2 && !eE2 && (0, i.jsx)(eT, { format: "google_slides", label: "Google Slides", icon: eD.f.google_slides.icon, accentColor: eD.f.google_slides.accentColor, doc: t2, fileWorkspace: l2.workspace, editor: c2, cardRanges: "custom" === ej2 && "" !== q2 ? q2 : void 0, customLabel: N.X._({ id: "wj3Fyq" }), customInProgressMessage: N.X._({ id: "9ZkGtt" }), quality: eI2 ? eg2 : void 0, zoomToFit: eR2, pptxNativeTables: eH2 ? eV2 : void 0, expandToggles: eq2, onExportSuccess: ey2, isDisabled: eQ2 && "custom" !== ej2 || "custom" === ej2 && ex(q2) }), (0, i.jsx)(eT, { format: "image", label: "PNG", icon: eD.f.png.icon, accentColor: eD.f.png.accentColor, doc: t2, fileWorkspace: l2.workspace, editor: c2, cardRanges: "custom" === ej2 && "" !== q2 ? q2 : void 0, customLabel: N.X._({ id: "wAyz08" }), customInProgressMessage: N.X._({ id: "RSRVl9" }), quality: eI2 ? eg2 : void 0, zoomToFit: eR2, onExportSuccess: ey2 }), eM2 && A2 && (0, i.jsxs)(p.f, { leftIcon: (0, i.jsx)(P.f, { icon: R.q9 }), rightIcon: (0, i.jsx)(P.f, { icon: R.t6 }), onClick: A2, children: [(0, i.jsx)(n.O, { id: "x7oikH" }), (0, i.jsx)(W.f, { badge: "beta", ms: 2 })] })] }), e10 && !eE2 && (0, i.jsxs)(S.f, { children: [(0, i.jsxs)(g.f, { children: [(0, i.jsx)(s.f, { fontSize: "sm", children: M2 ? (0, i.jsx)(n.O, { id: "ZQ1V5I" }) : (0, i.jsx)(n.O, { id: "If_5-e" }) }), K2 && (0, i.jsx)(D.f, { label: N.X._({ id: "E2_LzJ" }), placement: "top", children: (0, i.jsx)(x.f, { fontSize: "xs", colorScheme: "gray", children: (0, i.jsx)(n.O, { id: "E_QGRL" }) }) })] }), (0, i.jsx)(ez.p, { exportMode: ej2, cardRangesInput: q2, doc: t2, disabledMessage: K2 ? N.X._({ id: "E2_LzJ" }) : void 0 })] }), e10 && (0, i.jsx)(ec.f, { onClose: I2, onOpen: u2, segmentEvent: Z.o.GAMMA_PRO_UPSELL_EXPORT_SETTINGS_REMOVE_WATERMARK, targetWorkspace: l2.workspace, upsellLocation: "exportSettingsRemoveWatermark" }), (0, i.jsxs)(S.f, { w: "full", spacing: 1, children: [(0, i.jsx)(eu.u, { checked: eG2, onChange: eX2 }), eG2 && c2 && (0, i.jsx)(eN, { editor: c2, range: "custom" === ej2 ? q2 : "", onGoToCard: (e11) => {
      I2(), (0, et.I)({ cardId: e11, editor: c2 });
    }, pictureCharts: eU2, setPictureCharts: eB2 })] }), eH2 && (0, i.jsxs)(g.f, { w: "100%", children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "_6-BEp" }) }), (0, i.jsx)(z.f, { label: N.X._({ id: "x_1KZd" }) }), (0, i.jsx)(w.f, {}), (0, i.jsx)(_.f, { isChecked: eV2, onChange: (e11) => eK2(e11.target.checked) })] }), (0, i.jsxs)(g.f, { w: "100%", children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "o0nsd3" }) }), (0, i.jsx)(z.f, { label: N.X._({ id: "lGZlrW" }) }), (0, i.jsx)(w.f, {}), (0, i.jsx)(_.f, { isChecked: eq2, onChange: (e11) => e$2(e11.target.checked) })] }), (0, i.jsxs)(g.f, { w: "100%", children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "pLI1Is" }) }), (0, i.jsx)(z.f, { label: "slide" === eC2 ? N.X._({ id: "5XEQJY" }) : N.X._({ id: "cux_yE" }) }), (0, i.jsx)(w.f, {}), (0, i.jsx)(_.f, { isChecked: eR2, onChange: (e11) => eL2(e11.target.checked) })] }), (0, i.jsx)(eF, { fontDownloadLinks: T2, showPageSetupTip: V2, onOpenPageSetup: () => {
      I2(), er.T.emit(er.X.OPEN_PAGE_SETUP, "cards");
    } }), (0, i.jsx)(S.f, { w: "100%", children: eS2 && (0, i.jsx)($, { title: (0, i.jsx)(n.O, { id: "Dj23Em" }), description: (0, i.jsx)(n.O, { id: "vmddJA", values: { GAMMA_PROPER_NOUN: Q.Wk } }), buttonLabel: (0, i.jsx)(n.O, { id: "p9wZJA", values: { GAMMA_PROPER_NOUN: Q.Wk } }), onClick: () => {
      J.f?.track(Z.o.AI_DOC_SHOWCASE_ALLOWED, { doc_id: t2.id });
    } }) })] }) }) : (0, i.jsxs)(o.f, { status: "warning", children: [(0, i.jsx)(f.f, { children: (0, i.jsx)(n.O, { id: "CfztD3" }) }), (0, i.jsx)(d.f, { children: (0, i.jsx)(n.O, { id: "iKtv2V" }) })] });
  }, eF = ({ fontDownloadLinks: e10, showPageSetupTip: r2, onOpenPageSetup: t2 }) => {
    let l2 = (0, a.g)(el.CM), d2 = e10.length > 0;
    return d2 || r2 ? (0, i.jsxs)(S.f, { spacing: 2.5, w: "100%", children: [d2 && (0, i.jsxs)(o.f, { variant: "subtle", colorScheme: "gray", children: [(0, i.jsx)(c.f, { pt: "1", children: (0, i.jsx)(P.f, { icon: R.Xo, fixedWidth: true }) }), (0, i.jsxs)(S.f, { spacing: 0.5, children: [(0, i.jsx)(f.f, { children: (0, i.jsx)(n.O, { id: "UcLOKc" }) }), (0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "izsdAT" }) }), (0, i.jsx)(M.b, { spacing: "2", pt: "2", children: e10.map(({ name: e11, url: s10 }) => (0, i.jsx)(p.f, { size: "xs", onClick: s10 ? () => window.open(s10, "_blank") : void 0, cursor: s10 ? "pointer" : void 0, leftIcon: s10 ? (0, i.jsx)(P.f, { icon: R.P2, size: "sm", fixedWidth: true }) : void 0, children: e11 }, `${e11}-${s10 ?? "no-url"}`)) })] })] }), (0, i.jsxs)(o.f, { variant: "subtle", colorScheme: "gray", children: [(0, i.jsx)(c.f, { pt: "1", children: (0, i.jsx)(P.f, { icon: R.Pr, fixedWidth: true }) }), (0, i.jsxs)(S.f, { spacing: 0.5, children: [(0, i.jsx)(f.f, { children: (0, i.jsx)(n.O, { id: "6ME5PO" }) }), (0, i.jsxs)(s.f, { children: [(0, i.jsx)(n.O, { id: "SzpzHw" }), " ", (0, i.jsx)(z.f, { label: (0, i.jsx)(n.O, { id: "ilpuoj", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) })] })] })] }), r2 && (0, i.jsx)(s.f, { fontSize: "sm", children: "slide" === l2 ? (0, i.jsx)(n.O, { id: "-ry3_e", components: { 0: (0, i.jsx)(p.f, { variant: "link", fontSize: "inherit", cursor: "pointer", onClick: t2 }) } }) : (0, i.jsx)(n.O, { id: "EZ1pNj", components: { 0: (0, i.jsx)(p.f, { variant: "link", fontSize: "inherit", cursor: "pointer", onClick: t2 }) } }) })] }) : null;
  }, eT = ({ format: e10, doc: s10, fileWorkspace: t2, editor: l2, icon: a2, accentColor: o2, label: d2, badge: c2, customLabel: f2, customInProgressMessage: x2, cardRanges: u2, quality: p2, zoomToFit: j2, pptxNativeCharts: m2, pptxNativeTables: h2, pptxRasterizeCharts: g2, expandToggles: b2, isDisabled: v2, onBeforeExport: O2, onExportSuccess: k2 }) => {
    let { pathname: C2 } = (0, T.useRouter)(), y2 = (0, ed.Y)(C2) ? "share_panel" : "share_panel_dashboard", w2 = (0, H.S)("googleSlidesExport"), { isEligibleForBadgeUpsell: S2, isUpsellOpen: _2, onUpsellClose: I2, handleExportAttempt: A2 } = (0, eg.f)({ format: e10, fileWorkspace: t2 }), { interceptFileExport: E2 } = (0, eh.f)({ doc: s10, source: y2, editor: l2, cardRanges: u2, quality: p2, zoomToFit: j2, pptxNativeTables: h2, expandToggles: b2 }), { handleExport: M2, exportInProgress: R2 } = (0, ei.z)({ doc: s10, source: y2, editor: l2, format: e10, formatLabel: d2, cardRanges: u2, quality: p2, zoomToFit: j2, pptxNativeCharts: m2, pptxNativeTables: h2, pptxRasterizeCharts: g2, expandToggles: b2, onExportSuccess: k2, ...w2 ? { interceptFileExport: E2 } : {} }), P2 = (0, r.useCallback)(() => {
      O2?.(), M2(), A2();
    }, [O2, M2, A2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(ej.f, { onClick: P2, icon: a2, formatLabel: d2, accentColor: o2, exportInProgress: R2, exportInProgressNote: (0, i.jsx)(n.O, { id: "57bp6s" }), badge: c2, customLabel: f2, customInProgressMessage: x2, isDisabled: v2 }), S2 && (0, i.jsx)(ep.f, { isOpen: _2, onClose: I2, formatLabel: d2 })] });
  }, eG = (e10) => {
    let { label: n2, description: r2, tooltip: t2, ...l2 } = e10, { getInputProps: a2, getRadioProps: o2 } = (0, I.f)(l2), d2 = a2(), c2 = o2();
    return (0, i.jsx)(D.f, { label: t2, allowMobileTouch: true, children: (0, i.jsxs)(u.f, { as: "label", flex: 1, cursor: "pointer", children: [(0, i.jsx)("input", { ...d2 }), (0, i.jsx)(u.f, { ...c2, p: 3, borderWidth: "1px", borderRadius: "md", borderColor: "gray.200", bg: "white", _hover: { borderColor: "gray.300", bg: "gray.50" }, _checked: { borderColor: "blue.500", bg: "blue.50", _hover: { borderColor: "blue.500", bg: "blue.50" } }, _disabled: { opacity: 0.4, cursor: "not-allowed", _hover: { borderColor: "gray.200", bg: "white" } }, _focus: { boxShadow: "outline" }, transition: "all 0.2s", textAlign: "start", children: (0, i.jsxs)(E.f, { align: "start", spacing: 0.5, children: [(0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "bold", color: "gray.900", children: n2 }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.600", children: r2 })] }) })] }) });
  }, eW = ({ value: e10, onChange: s10 }) => {
    let { getRootProps: r2, getRadioProps: t2 } = (0, A.f)({ name: "exportQuality", value: e10, onChange: (e11) => s10(e11) }), l2 = r2();
    return (0, i.jsxs)(g.f, { spacing: 2, width: "100%", ...l2, children: [(0, i.jsx)(eG, { ...t2({ value: "low" }), label: (0, i.jsx)(n.O, { id: "0wJVK-" }), description: (0, i.jsx)(n.O, { id: "s-d29X" }) }), (0, i.jsx)(eG, { ...t2({ value: "med" }), label: (0, i.jsx)(n.O, { id: "JTNtDw" }), description: (0, i.jsx)(n.O, { id: "WEYdDv" }) }), (0, i.jsx)(eG, { ...t2({ value: "high" }), label: (0, i.jsx)(n.O, { id: "tUVwfQ" }), description: (0, i.jsx)(n.O, { id: "9py_Cx" }) })] });
  };
  e.s(["C", 0, eL, "h", 0, eG], 239508);
  let eX = new (e.i(161385)).f();
  e.s(["f", 0, eX], 93039), e.i(615835);
  var eU = e.i(994633), eB = e.i(178940);
  e.s(["f", 0, ({ editorCtx: e10 }) => {
    let o2 = (0, a.g)(l.V), d2 = (0, a.g)(l.$), c2 = (0, a.g)(l.e), f2 = c2.context?.cardRangesInput, x2 = (0, eU.r)("edit", o2), u2 = o2?.theme, p2 = (0, a.t)(), j2 = (0, r.useMemo)(() => u2 && d2 ? { ...d2, theme: u2, organization: o2?.workspace } : null, [d2, u2, o2?.workspace]);
    if (!o2 || !d2 || !j2) return null;
    let m2 = e10?.docId === d2.id ? e10.editor : void 0, h2 = d2.title;
    return (0, i.jsxs)(eB.f, { children: [(0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(n.O, { id: "PlpYOW", values: { pageTitle: h2 }, components: { 0: (0, i.jsx)("strong", {}) } }) }), o2.pages.length > 1 && (0, i.jsx)(t.f, { size: "md", width: "19.3rem", file: o2, selectedPageId: d2.id, onPageSelected: (e11) => {
      p2((0, l.X)(e11.id));
    }, mt: 4 }), (0, i.jsx)(eL, { canEdit: x2, file: o2, doc: j2, isMultipage: true, onSharePanelClose: () => {
      p2((0, l.a)());
    }, onSharePanelOpen: () => {
      p2((0, l.y)({ file: o2, pageId: d2.id, panel: "sharing", subPanel: "export" }));
    }, onTryVideoExport: m2 ? () => {
      p2((0, l.a)()), eX.emit("open", void 0);
    } : void 0, editor: m2, cardRangesDefault: f2 })] });
  }], 236800);
  var eH = e.i(285042), eV = e.i(156518), eK = e.i(809701), eq = e.i(406112);
  e.i(185340);
  var e$ = e.i(749796), eQ = e.i(44875), eY = e.i(827546), eJ = e.i(903657), eZ = e.i(813254), e0 = e.i(138922);
  let e1 = ({ fileCount: e10, folderName: t2, isOpen: l2, onCancel: a2, onConfirm: o2, finalFocusRef: d2 }) => {
    let c2 = (0, r.useRef)(null), f2 = (0, ey.W)("gray.600", "gray.400");
    return (0, i.jsx)(eQ.m, { isOpen: l2, leastDestructiveRef: c2, onClose: a2, finalFocusRef: d2, isCentered: true, children: (0, i.jsx)(e0.f, { children: (0, i.jsxs)(eQ.B, { children: [(0, i.jsx)(eZ.f, { children: (0, i.jsx)(n.O, { id: "gwrpA_", components: { 0: (0, i.jsx)(e$.o, { name: t2 }) } }) }), (0, i.jsx)(eY.f, { children: (0, i.jsxs)(S.f, { spacing: 2, children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "7EnExv" }) }), (0, i.jsx)(s.f, { fontSize: "sm", color: f2, children: (0, i.jsx)(n.O, { id: "G9Ga3C", values: { fileCount: e10, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: Q.H0 } }) })] }) }), (0, i.jsx)(eJ.f, { children: (0, i.jsxs)(g.f, { spacing: 2, children: [(0, i.jsx)(p.f, { ref: c2, variant: "ghost", onClick: a2, children: (0, i.jsx)(n.O, { id: "dEgA5A" }) }), (0, i.jsx)(p.f, { variant: "solid", onClick: o2, "data-testid": "remove-from-folder-confirm", children: (0, i.jsx)(n.O, { id: "t_YqKh" }) })] }) })] }) }) });
  };
  e.s(["f", 0, e1], 578881);
  var e5 = e.i(222655);
  e.s(["D", 0, ({ file: e10, workspaceId: s10, canManage: r2, isDisabled: t2, onMoveToFolder: l2 }) => {
    let { data: a2 } = (0, e_.eg)({ variables: { id: e10.id } }), o2 = (0, eq.f)(), { removeFilesFromFolder: d2, isRemoving: c2 } = (0, e5.V)(), { canRemoveChangeAccess: f2 } = (0, e5.h)(), x2 = a2?.file;
    if (!x2?.hasFolder || !r2) return null;
    let u2 = x2.folder, p2 = (0, e5._)(x2, r2, s10), j2 = async () => {
      o2.onClose(), await d2({ workspaceId: s10, fileIds: [e10.id] });
    }, m2 = async () => {
      !u2 || await f2({ folderId: u2.id }) ? o2.onOpen() : await j2();
    }, h2 = u2 ? (0, i.jsx)(e$.o, { name: u2.name }) : null;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(e1, { fileCount: 1, folderName: u2?.name ?? "", isOpen: o2.isOpen, onCancel: o2.onClose, onConfirm: j2 }), (0, i.jsxs)(v.k, { isLazy: true, children: [(0, i.jsx)(O.f, { as: ek.f, size: "sm", variant: "ghost", "aria-label": N.X._({ id: "JcD7qf" }), icon: (0, i.jsx)(P.f, { icon: R.vm }), isDisabled: t2, "data-testid": "share-heading-overflow" }), (0, i.jsxs)(C.f, { zIndex: "popover", children: [(0, i.jsx)(eK.f, { isDisabled: !p2, label: p2, children: (0, i.jsx)(eH.f, { isDisabled: !!p2 || c2, onClick: l2, "data-testid": "share-heading-move-to-folder", children: (0, i.jsx)(n.O, { id: "TDKnf-" }) }) }), u2 && (0, i.jsx)(eK.f, { isDisabled: !p2, label: p2, children: (0, i.jsx)(eH.f, { isDisabled: !!p2 || c2, onClick: () => void m2(), "data-testid": "share-heading-remove-from-folder", children: (0, i.jsx)(n.O, { id: "UVybfi", values: { folderChip: h2 } }) }) })] })] })] });
  }, "r", 0, ({ file: e10, canManage: r2, isDisabled: t2, onOpenFolderSharing: l2, onAddToFolder: a2 }) => {
    let { data: o2 } = (0, e_.eg)({ variables: { id: e10.id } }), d2 = o2?.file, c2 = d2?.hasFolder === false && r2, f2 = (0, e$.v)();
    if (!d2) return null;
    if (d2.hasFolder) {
      let e11 = d2.folder, r3 = e11 ? (0, i.jsx)(e$.o, { name: e11.name, size: "lg", onClick: l2 ? () => l2(e11) : void 0 }) : null;
      return e11 ? (0, i.jsx)(s.f, { as: "span", fontSize: "md", fontWeight: "normal", whiteSpace: "nowrap", flexShrink: 0, children: (0, i.jsx)(n.O, { id: "Y2JhNY", values: { folderChip: r3 } }) }) : (0, i.jsx)(s.f, { as: "span", fontSize: "md", fontWeight: "normal", color: "gray.500", flexShrink: 0, children: (0, i.jsx)(n.O, { id: "zodiNJ" }) });
    }
    return c2 ? (0, i.jsxs)(eV.E, { as: "button", size: "lg", flexShrink: 0, cursor: "pointer", bg: f2.bg, color: f2.color, _hover: { bg: f2.hoverBg }, disabled: t2, onClick: a2, "data-testid": "share-heading-add-to-folder", children: [(0, i.jsx)(eV.l, { boxSize: e$.t.lg, as: P.f, icon: R.Dp }), (0, i.jsx)(eV.w, { fontWeight: "normal", children: (0, i.jsx)(n.O, { id: "KmCmUJ" }) })] }) : null;
  }], 471103);
  var e2 = e.i(116734), e3 = e.i(402818), e8 = e.i(860686), e4 = e.i(857051);
  let e6 = ({ pixelSize: e10 = 6 }) => {
    let s10 = 1.33 * e10;
    return (0, i.jsxs)(u.f, { position: "relative", w: `${s10}px`, h: `${s10}px`, children: [(0, i.jsx)(u.f, { position: "absolute", top: "0", insetStart: "0", w: `${s10}px`, h: `${s10}px`, borderRadius: "full", bg: "green.500", opacity: 0.4, animation: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite", sx: { "@keyframes ping": { "0%": { transform: "scale(1)", opacity: 0.4 }, "75%, 100%": { transform: "scale(2)", opacity: 0 } } } }), (0, i.jsx)(u.f, { position: "absolute", top: "50%", insetStart: "50%", transform: "translate(-50%, -50%)", w: `${e10}px`, h: `${e10}px`, borderRadius: "full", bg: "green.500" })] });
  };
  var e7 = e.i(47735), e9 = e.i(185038), ie = e.i(382167), ii = e.i(346037), is = e.i(775493), ir = e.i(704077), it = e.i(588183), il = e.i(75495), ia = e.i(575329), io = e.i(751827), id = e.i(609589);
  let ic = ({ onClose: e10, domainName: r2, onDelete: t2, isDeleting: l2 }) => {
    let a2 = (0, ey.W)("blue.50", "elevation.3"), o2 = (0, ey.W)("blue.600", "blue.500"), d2 = [{ icon: R.ko, color: "red.500", text: (0, i.jsx)(n.O, { id: "1qESbF" }) }, { icon: R.ko, color: "red.500", text: (0, i.jsx)(n.O, { id: "GkV7CV" }) }, { icon: R.Ld, color: "green.500", text: (0, i.jsx)(n.O, { id: "Gf-uYk", values: { GAMMA_PROPER_NOUN: Q.Wk } }) }, { icon: R.Ld, color: "green.500", text: (0, i.jsx)(n.O, { id: "Tvl9G3" }) }], c2 = "string" == typeof r2 && (0, i.jsx)(ie.f, { href: (0, id.B)({ domain: { name: r2 } }), target: "_blank", color: o2, textDecoration: "underline", children: r2 });
    return (0, i.jsxs)(is.n, { isOpen: true, onClose: e10, trapFocus: false, size: "xl", isCentered: true, closeOnOverlayClick: false, children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ia.f, { children: (0, i.jsx)(S.f, { spacing: 0, children: (0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "KgOxk4" }) }) }) }), (0, i.jsx)(ir.f, { children: (0, i.jsxs)(S.f, { spacing: 4, children: [(0, i.jsx)(ii.S, { spacing: 2, alignItems: "center", bg: a2, p: 4, rounded: "lg", children: d2.map(({ icon: e11, color: n2, text: r3 }, t3) => (0, i.jsxs)(ii.I, { display: "flex", flexDirection: "row", gap: 2, alignItems: "center", children: [(0, i.jsx)(u.f, { color: n2, children: (0, i.jsx)(P.f, { icon: e11, size: "xs" }) }), (0, i.jsx)(s.f, { children: r3 })] }, t3)) }), (0, i.jsx)(s.f, { children: c2 ? (0, i.jsx)(n.O, { id: "WOQUJu", values: { domainLink: c2 } }) : (0, i.jsx)(n.O, { id: "BEnwMG" }) })] }) }), (0, i.jsx)(il.f, { children: (0, i.jsxs)(ev.f, { children: [(0, i.jsx)(p.f, { isDisabled: l2, variant: "ghost", onClick: e10, children: (0, i.jsx)(n.O, { id: "dEgA5A" }) }), (0, i.jsx)(p.f, { variant: "hazardous", isLoading: l2, onClick: t2, loadingText: N.X._({ id: "EF2EU9" }), children: (0, i.jsx)(n.O, { id: "t_YqKh" }) })] }) })] })] });
  };
  var ix = e.i(250203), iu = e.i(910347), ip = e.i(370379), ij = e.i(963214), im = e.i(523986);
  let ih = (e10) => {
    let i10 = (0, im.f)(e10), s10 = /* @__PURE__ */ new Date();
    return 30 >= Math.abs((0, ij.f)(s10, i10));
  };
  var ig = e.i(826480);
  let ib = ({ domain: e10, numDomains: r2, canManageDomains: t2, onDomainSetupClick: l2, onEditBuiltInDomainNameModalOpen: a2, onSetPreferredDomainClick: o2, onDeleteClick: d2 }) => {
    let c2 = !e10.builtin && ("verified" !== e10.status || "verified" === e10.status && r2 > 1), f2 = e10.canonical || !t2;
    return (0, i.jsxs)(v.k, { placement: "bottom-end", children: [(0, i.jsx)(O.f, { as: ek.f, "aria-label": N.X._({ id: "0GlsS5" }), size: "sm", variant: "ghost", icon: (0, i.jsx)(P.f, { icon: R.vm }) }), (0, i.jsxs)(C.f, { children: [!e10.builtin && (0, i.jsx)(eH.f, { icon: (0, i.jsx)(P.f, { icon: R.rp, fixedWidth: true }), onClick: () => l2(e10.name), children: (0, i.jsx)(n.O, { id: "Nn7vhd" }) }), e10.builtin && (0, i.jsx)(eH.f, { icon: (0, i.jsx)(P.f, { icon: R.Vq, fixedWidth: true }), onClick: a2, children: (0, i.jsx)(n.O, { id: "VMKg48" }) }), !e10.canonical && (0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "_gbv3b" }), placement: "right", isDisabled: t2, children: (0, i.jsxs)(eH.f, { icon: (0, i.jsx)(P.f, { icon: R.nE, fixedWidth: true }), onClick: t2 ? () => o2(e10.id) : void 0, isDisabled: !t2, alignItems: "baseline", children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "AZUBKO" }) }), (0, i.jsx)(s.f, { fontSize: "sm", color: "gray.500", maxW: "220px", children: (0, i.jsx)(n.O, { id: "8nEUqj" }) })] }) }), c2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(ig.f, {}), (0, i.jsx)(D.f, { label: t2 ? e10.canonical && (0, i.jsx)(n.O, { id: "tnf3ov" }) : (0, i.jsx)(n.O, { id: "aIuyFE" }), placement: t2 ? "top" : "right", children: (0, i.jsx)(eH.f, { icon: (0, i.jsx)(P.f, { icon: R.LT, fixedWidth: true }), color: "red.500", onClick: () => {
      f2 || d2(e10.id);
    }, isDisabled: f2, children: (0, i.jsx)(n.O, { id: "C2YqXi" }) }) })] })] })] });
  };
  var iv = e.i(843946), iO = e.i(112010), ik = e.i(272191);
  let iC = ({ isOpen: e10, onClose: t2, domain: l2, siteId: a2 }) => {
    let o2 = (0, ew.f)(), d2 = l2?.name, c2 = d2?.split(".")[0].split("-").slice(-1)[0], [f2, x2] = (0, r.useState)(d2?.split(".")[0].split("-").slice(0, -1).join("-")), u2 = d2?.split(".").slice(1).join("."), [j2, { loading: h2 }] = (0, e_.kc)(), v2 = (0, r.useCallback)(() => {
      j2({ variables: { input: { siteId: a2, name: f2 } } }).then(() => {
        o2({ title: (0, i.jsx)(n.O, { id: "oMgC5V" }), description: (0, i.jsx)(n.O, { id: "tIBLtD" }), duration: 3e3, position: "top", isClosable: false, status: "success" }), t2();
      }).catch((e11) => {
        o2({ title: (0, i.jsx)(n.O, { id: "YoFYYT" }), description: (0, i.jsx)(n.O, { id: "Wd0ucu" }), duration: 3e3, position: "top", isClosable: false, status: "error" }), console.error("[BuiltInDomainEditModal] Failed to change domain name:", e11);
      });
    }, [j2, a2, f2, o2, t2]);
    return (0, i.jsxs)(is.n, { isOpen: e10, onClose: t2, size: "md", closeOnOverlayClick: false, children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ia.f, { children: (0, i.jsx)(n.O, { id: "VMKg48" }) }), (0, i.jsx)(iO.f, {}), (0, i.jsx)(ir.f, { children: (0, i.jsxs)(m.K, { children: [(0, i.jsxs)(g.f, { children: [(0, i.jsx)(b.f, { value: f2, onKeyDown: (e11) => {
      "Enter" === e11.key && v2();
    }, onChange: (e11) => {
      x2((0, ik.slugifyLowercase)(e11.target.value));
    }, placeholder: N.X._({ id: "dcSbw0" }) }), (0, i.jsxs)(iv.f, { whiteSpace: "nowrap", children: ["-", c2, ".", u2] })] }), (0, i.jsx)(m.v, { lineHeight: "normal", children: (0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "bvN4Vx" }) }) })] }) }), (0, i.jsxs)(il.f, { children: [(0, i.jsx)(p.f, { onClick: t2, mr: 3, variant: "ghost", children: (0, i.jsx)(n.O, { id: "dEgA5A" }) }), (0, i.jsx)(p.f, { variant: "solid", onClick: v2, isLoading: h2, isDisabled: f2.length < 3, children: (0, i.jsx)(n.O, { id: "tfDRzk" }) })] })] })] });
  }, iy = { pending: { tooltip: (0, i.jsx)(n.O, { id: "_BjVEU" }), badgeText: (0, i.jsx)(n.O, { id: "bl9677" }), badgeColorScheme: "yellow" }, failed: { tooltip: (0, i.jsx)(n.O, { id: "7Bj3x9" }), badgeText: (0, i.jsx)(n.O, { id: "7Bj3x9" }), badgeColorScheme: "red" } }, iw = ({ status: e10, onClick: s10 }) => {
    if ("verified" === e10) return null;
    let { tooltip: n2, badgeText: r2, badgeColorScheme: t2 } = iy[e10];
    return (0, i.jsx)(D.f, { label: n2, placement: "top", children: (0, i.jsx)(x.f, { display: "flex", justifyContent: "center", colorScheme: t2, cursor: s10 ? "pointer" : "default", onClick: s10 || void 0, children: r2 }) });
  }, iS = ({ domain: e10, onDomainSetupClick: t2, path: l2, onDeleteClick: a2, siteId: o2, numDomains: d2, canManageDomains: c2 }) => {
    let [f2] = (0, e_.cV)(), u2 = (0, id.B)({ domain: e10, path: l2 }), j2 = (0, ew.f)(), [m2] = (0, e_.Jo)(), { checkDomainActions: h2, showDNSIssues: b2 } = (({ domain: e11 }) => {
      let [i10, s10] = (0, r.useState)(false), n2 = (0, r.useRef)(null), { data: t3 } = (0, e_.js)({ variables: { name: e11.name }, skip: e11.builtin || "failed" === e11.status }), l3 = !!(t3?.checkDomain && t3.checkDomain.actions?.length && t3.checkDomain?.dns?.status !== eI.jq.Ok);
      return (0, r.useEffect)(() => {
        let { createdTime: i11, setupMethod: r2 } = e11;
        if (!("string" == typeof i11 && l3 && (r2 === eI.yS.Automatic || r2 === eI.yS.Purchase))) return void s10(false);
        let t4 = ih(i11);
        if (s10(t4), t4) return n2.current = setInterval(() => {
          let e12 = ih(i11);
          if (s10(e12), !e12) {
            s10(false), n2.current && (clearInterval(n2.current), n2.current = null);
            return;
          }
        }, 3e5), () => {
          n2.current && clearInterval(n2.current);
        };
      }, [e11, l3]), (0, r.useMemo)(() => ({ showDNSIssues: l3 && !i10, checkDomainActions: t3?.checkDomain?.actions || [] }), [l3, i10, t3]);
    })({ domain: e10 }), v2 = (0, r.useCallback)(async () => {
      await m2({ variables: { id: e10.id } }), j2({ title: (0, i.jsx)(n.O, { id: "LIAJwx" }), status: "success", duration: 3e3, position: "top", isClosable: true });
    }, [m2, e10.id, j2]), O2 = (0, r.useCallback)((e11) => {
      e11 && f2({ variables: { id: e11 } });
    }, [f2]), { isOpen: k2, onOpen: C2, onClose: y2 } = (0, eq.f)({ id: "edit-domain-modal" });
    return (0, i.jsxs)(ix.f, { variant: "outline", children: [(0, i.jsx)(iu.f, { py: 3, pe: 3, children: (0, i.jsx)(S.f, { direction: "row", alignItems: "baseline", children: (0, i.jsxs)(S.f, { spacing: 1, w: "100%", children: [(0, i.jsxs)(g.f, { children: [(0, i.jsx)(S.f, { children: "verified" === e10.status ? (0, i.jsx)(D.f, { label: u2, placement: "top", children: (0, i.jsx)(p.f, { as: ie.f, variant: "link", href: u2, wordBreak: "break-all", target: "_blank", rightIcon: (0, i.jsx)(P.f, { icon: K.MR, size: "xs" }), whiteSpace: "normal", children: e10.name }) }) : (0, i.jsx)(s.f, { children: e10.name }) }), (0, i.jsx)(w.f, {}), (0, i.jsx)(g.f, { children: (0, i.jsx)(iw, { status: e10.status, onClick: "failed" === e10.status ? v2 : null }) }), (0, i.jsx)(ib, { domain: e10, numDomains: d2, canManageDomains: c2, onDomainSetupClick: t2, onEditBuiltInDomainNameModalOpen: C2, onSetPreferredDomainClick: O2, onDeleteClick: a2 })] }), e10.canonical && (0, i.jsx)(x.f, { colorScheme: "gray", w: "fit-content", children: (0, i.jsx)(n.O, { id: "lEMup4" }) }), b2 && (0, i.jsxs)(S.f, { spacing: 2, fontSize: "xs", color: "gray.500", children: [(0, i.jsxs)(s.f, { children: [(0, i.jsx)(n.O, { id: "ezr3_E" }), " "] }), (0, i.jsx)(ii.$, { ps: "0", spacing: "2", children: h2.map((e11, s10) => (0, i.jsx)(ii.I, { sx: { code: { fontSize: "xxs", bg: "gray.50", color: "gray.700" } }, children: ((e12) => {
      let { code: s11, data: r2 } = e12;
      switch (s11) {
        case eI.PQ.AddARecord:
          return (0, i.jsx)(n.O, { id: "ZIfa5n", values: { 0: r2.ip }, components: { 0: (0, i.jsx)("strong", {}), 1: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.AddCnameRecordSubdomain:
          return (0, i.jsx)(n.O, { id: "edcjuc", values: { 0: r2.subdomain, 1: r2.cnameDomain }, components: { 0: (0, i.jsx)("strong", {}), 1: (0, i.jsx)(ip.f, {}), 2: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.EditCnameRecordSubdomain:
          return (0, i.jsx)(n.O, { id: "ngCUo8", values: { 0: r2.subdomain, 1: r2.cnameDomain }, components: { 0: (0, i.jsx)(ip.f, {}), 1: (0, i.jsx)("strong", {}), 2: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.RemoveARecord:
          return (0, i.jsx)(n.O, { id: "GLzRh5", values: { 0: r2.ip }, components: { 0: (0, i.jsx)("strong", {}), 1: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.RemoveAaaaRecord:
          return (0, i.jsx)(n.O, { id: "g1KLfp", values: { 0: r2.ip }, components: { 0: (0, i.jsx)("strong", {}), 1: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.AddCnameRecordWww:
          return (0, i.jsx)(n.O, { id: "Hb2_CF", values: { 0: r2.cnameDomain }, components: { 0: (0, i.jsx)("strong", {}), 1: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.EditCnameRecordWww:
          return (0, i.jsx)(n.O, { id: "LmV2TD", values: { 0: r2.cnameDomain }, components: { 0: (0, i.jsx)(ip.f, {}), 1: (0, i.jsx)("strong", {}), 2: (0, i.jsx)(ip.f, {}) } });
        case eI.PQ.ContactGammaSupport:
          return (0, i.jsx)(n.O, { id: "Wr1wrv", values: { GAMMA_PROPER_NOUN: Q.Wk } });
        case eI.PQ.SslModeFullCloudflare:
          return (0, i.jsx)(n.O, { id: "D61i6v" });
        case eI.PQ.CheckDnsCloudflare:
          return (0, i.jsx)(n.O, { id: "gYfbYc" });
      }
      return (0, i.jsx)(i.Fragment, {});
    })(e11) }, e11.code + s10)) })] })] }) }) }), (0, i.jsx)(iC, { isOpen: k2, onClose: y2, domain: e10, siteId: o2 })] });
  };
  var i_ = e.i(25747), iI = e.i(35585);
  e.i(905506);
  var iA = e.i(267158), iE = e.i(816350), iM = e.i(468738);
  e.i(195305);
  var iR = e.i(497980);
  let iP = () => {
    let e10 = (0, r.useRef)(false), [i10, s10] = (0, r.useState)(() => void 0 !== window.entri);
    return (0, iR.f)("https://cdn.goentri.com/entri.js", { predicate: () => void 0 === window.entri, onload: () => {
      s10(true), e10.current = true;
    } }), { entriReady: i10 };
  };
  var iD = e.i(132421);
  let iz = async (e10) => {
    if (!window.entri) throw Error("Entri not found");
    let i10 = await fetch(`${G.S.API_HOST}/sites/entri/token`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e10 ? { product: e10 } : {}) }), s10 = i10.ok ? await i10.json() : void 0;
    if (!s10?.auth_token) throw Error("No auth token returned");
    return s10.auth_token;
  }, iN = async ({ firstName: e10, lastName: i10, email: s10, locale: n2 }) => {
    let r2 = await iz("sell");
    if (!window.entri) throw Error("Entri not found");
    let { dnsRecords: t2 } = (0, id.E)(""), l2 = { applicationId: "gamma", applicationName: "Gamma", token: r2, dnsRecords: t2, sellVersion: "v3", locale: n2, whiteLabel: { theme: { primary: "#dcebfd", onPrimary: "#262527", secondary: "#0540ad", onSecondary: "#ffffff", headerBackground: "#dcebfd", interactive: "#0540ad", premiumBadge: "#fee9fb", onPremiumBadge: "#b71f97", priceBadge: "#e2f7e1", onPriceBadge: "#1a561c", activating: "#0540ad", onActivating: "#ffffff" }, sell: { flowTarget: "_blank", overlayScreenHeight: "60%", partnerName: "Gamma", partnerLogo: iD.T, partnerIcon: iD._, contact: { firstName: e10, lastName: i10, email: s10 } } } };
    return console.log("[launchEntri] Purchasing Entri with config", l2), window.entri.purchaseDomain(l2), iF();
  }, iL = async (e10, i10) => {
    let s10 = await iz(), { domain: n2, dnsRecords: r2, isRootDomain: t2, subdomain: l2 } = (0, id.E)(e10), a2 = { applicationId: "gamma", token: s10, prefilledDomain: n2, dnsRecords: r2, locale: i10, ...!t2 && { defaultSubdomain: l2, forceSubdomain: true } };
    return console.log("[launchEntri] Launching Entri with config", a2), window.entri.showEntri(a2), iF();
  }, iF = () => new Promise((e10, i10) => {
    let s10 = (n2) => {
      if (window.removeEventListener("onEntriClose", s10), n2.detail.success) e10(n2.detail);
      else {
        let e11 = n2?.detail?.error;
        if (!e11 || e11.details?.includes("Please refresh")) return i10();
        let s11 = e11.title || "", r2 = e11.details || "";
        i10(`${s11}${s11 && r2 ? ": " : ""}${r2}`.trim() || void 0);
      }
    };
    window.addEventListener("onEntriClose", s10, false);
  }), iT = ({ siteId: e10, isDisabled: s10, onOpen: t2, onClose: l2 }) => {
    let a2 = (0, iM.T)(), { user: o2 } = (0, i_.G)(), d2 = (0, iE.d)(), { entriReady: c2 } = iP(), f2 = (0, ew.f)(), x2 = (0, r.useRef)(false), [u2, j2] = (0, r.useState)(false), [m2, { loading: h2 }] = (0, e_.NL)();
    (0, r.useEffect)(() => {
      u2 !== x2.current && (x2.current = u2, u2 ? t2?.() : l2?.());
    }, [u2, t2, l2]);
    let g2 = (0, r.useCallback)(async () => {
      e10 && (j2(true), iN({ firstName: o2?.firstName || "", lastName: o2?.lastName || "", email: o2?.email || "", locale: d2 }).then((s11) => {
        if (s11 && "purchase" === s11.setupType && s11.domain) {
          let r2 = s11.domain;
          a2?.track(Z.o.SITE_DOMAIN_PURCHASED, { domain: r2, siteId: e10 }), m2({ variables: { input: { name: r2, siteId: e10, method: eI.yS.Purchase } } }).then(() => {
            a2?.track(Z.o.SITE_DOMAIN_ADDED, { domain: r2, siteId: e10, source: "entriSell" }), f2({ title: (0, i.jsx)(n.O, { id: "5Ae0kE" }), description: (0, i.jsx)(n.O, { id: "HqV46b" }), status: "success", duration: 3e3, isClosable: true, position: "top" });
          }).catch((e11) => {
            console.error("[DomainListWrapper] error adding domain error", e11), f2({ title: (0, i.jsx)(n.O, { id: "JXFM3z" }), description: e11?.message && e11.message, status: "error", duration: null, position: "top", isClosable: true });
          });
        }
      }).catch((e11) => {
        let s11 = e11 instanceof Error ? e11.message : e11;
        console.error("[DomainListWrapper] entriPurchaseDomain error", s11), f2({ title: s11 ? (0, i.jsx)(n.O, { id: "JXFM3z" }) : (0, i.jsx)(n.O, { id: "vr6nIz" }), description: s11 ? String(s11) : void 0, status: "error", duration: s11 ? null : 3e3, position: "top", isClosable: true });
      }).finally(() => {
        j2(false);
      }));
    }, [m2, a2, e10, f2, o2, d2]);
    return e10 ? (0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "zCWMJE" }), placement: "top", shouldWrapChildren: true, isDisabled: !s10, children: (0, i.jsx)(p.f, { variant: "plain", size: "md", w: "100%", onClick: g2, isLoading: u2, isDisabled: s10 || !c2, leftIcon: (0, i.jsx)(P.f, { icon: R.Z7 }), children: (0, i.jsx)(n.O, { id: "b2BZV7" }) }) }) : null;
  };
  var iG = e.i(876533);
  let iW = ({ isOpen: e10, onClose: t2, domainName: l2, onTransferConfirm: a2, onTransferCancel: o2, domainToTransfer: d2, isTransferring: c2 }) => {
    let f2 = (0, r.useCallback)(() => {
      o2(), t2();
    }, [t2, o2]), x2 = (0, r.useCallback)(async () => {
      a2(), t2();
    }, [t2, a2]);
    return d2 ? (0, i.jsx)(iG.f, { isDark: false, children: (0, i.jsxs)(is.n, { isOpen: e10, onClose: f2, size: "lg", children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ia.f, { children: (0, i.jsx)(n.O, { id: "hqplvI" }) }), (0, i.jsx)(iO.f, {}), (0, i.jsx)(ir.f, { children: (0, i.jsxs)(S.f, { spacing: 2, children: [(0, i.jsx)(s.f, { children: d2.siteArchived ? (0, i.jsx)(n.O, { id: "SeHn75", values: { domainName: l2, 0: d2.siteName } }) : (0, i.jsx)(n.O, { id: "tX38ij", values: { domainName: l2, 0: d2.siteName } }) }), (0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "rKH6wM" }) })] }) }), (0, i.jsxs)(il.f, { children: [(0, i.jsx)(p.f, { variant: "ghost", mr: 3, onClick: f2, children: (0, i.jsx)(n.O, { id: "yz7wBu" }) }), (0, i.jsx)(p.f, { isLoading: c2, variant: "hazardous", onClick: x2, children: (0, i.jsx)(n.O, { id: "vTZxnA" }) })] })] })] }) }) : (0, i.jsx)(i.Fragment, {});
  }, iX = "example.com", iU = ({ site: e10, workspaceId: t2, path: l2, onDomainSetupClick: o2, onDomainPurchaseOpen: d2, onDomainPurchaseClose: c2, onAddDomain: f2, isAddingDomain: x2, refetchSites: u2 }) => {
    let j2 = (0, ew.f)(), { currentWorkspace: m2 } = (0, i_.G)(), h2 = (0, a.g)((0, r.useMemo)(() => (0, iI.i)(t2 ?? ""), [t2])), [v2, O2] = (0, r.useState)(), [k2, C2] = (0, r.useState)(), [y2, w2] = (0, r.useState)(""), { isOpen: _2, onOpen: I2, onClose: A2 } = (0, eq.f)({ id: "delete-domain-modal" }), { isOpen: E2, onOpen: M2, onClose: R2 } = (0, e7.f)({ id: "transferDomainModal" }), [P2, { loading: L2 }] = (0, e_.$G)({ fetchPolicy: "network-only", nextFetchPolicy: "network-only" }), F2 = e10.domains.find((e11) => e11.id === v2), T2 = (0, id.c)(y2) && void 0 === e10.domains.find((e11) => e11.name === y2), [G2, { loading: W2 }] = (0, e_.gt)(), [X2, { loading: U2 }] = (0, e_.fN)(), [B2, H2] = (0, r.useState)(void 0), V2 = (0, r.useCallback)(async (i10) => {
      let s10 = await P2({ variables: { name: i10, workspaceId: m2?.id } }), n2 = s10?.data?.domains, r2 = n2?.[0];
      if (e10 && r2) {
        C2(r2), M2();
        return;
      }
      f2(i10), C2(void 0), w2("");
    }, [m2?.id, P2, f2, M2, e10]);
    (0, iA.f)(() => {
      v2 ? H2(F2?.name) : H2(void 0);
    }, [v2, F2?.name], [v2]);
    let K2 = (0, r.useCallback)(() => {
      A2(), O2(() => void 0);
    }, [A2]), q2 = (0, r.useCallback)(async () => {
      if (!F2) return;
      await G2({ variables: { id: v2 } }), await u2();
      let e11 = F2.name;
      j2({ title: (0, i.jsx)(n.O, { id: "r7yH7u", values: { domainName: e11 } }), status: "success", duration: 3e3, position: "top", isClosable: true }), K2();
    }, [u2, G2, v2, F2, K2, j2]), $2 = (0, Y.m)("custom_domains"), J2 = (0, id.T)(e10.domains) ?? [], ee2 = (0, r.useCallback)(() => {
      C2(void 0);
    }, []), ei2 = (0, r.useCallback)(async () => {
      if (!k2) return;
      let s10 = k2.name;
      try {
        await X2({ variables: { id: k2?.id, siteId: e10.id }, refetchQueries: ["GetSite"] });
      } catch {
        j2({ title: (0, i.jsx)(n.O, { id: "wqalam", values: { domainName: s10 } }), position: "top", status: "error", duration: 5e3 }), C2(void 0);
        return;
      }
      j2({ title: (0, i.jsx)(n.O, { id: "-RWig0", values: { domainName: s10 } }), position: "top", status: "success", duration: 5e3 }), w2(""), C2(void 0);
    }, [k2, e10.id, j2, X2]);
    return (0, i.jsxs)(S.f, { spacing: 5, children: [(0, i.jsxs)(S.f, { spacing: 2, children: [(0, i.jsx)(n.O, { id: "AZ4xlc" }), J2.map((s10) => (0, i.jsx)(iS, { domain: s10, onDomainSetupClick: o2, path: l2, onDeleteClick: (e11) => {
      O2(e11), I2();
    }, numDomains: e10.domains.length || 0, siteId: e10.id, canManageDomains: h2 }, s10.id))] }), ($2 || !h2) && (0, i.jsxs)(S.f, { spacing: 4, mb: 2, children: [(0, i.jsxs)(S.f, { children: [(0, i.jsxs)(s.f, { children: [(0, i.jsx)(n.O, { id: "49fW8i" }), " ", (0, i.jsx)(z.f, { label: (0, i.jsx)(n.O, { id: "S_My8z", values: { TOP_LEVEL_DOMAIN_EXAMPLE: iX, SUBDOMAIN_EXAMPLE: "gamma.example.com" } }) })] }), (0, i.jsxs)(g.f, { children: [(0, i.jsx)(b.f, { placeholder: e10?.domains?.length ? iX : N.X._({ id: "1y9z1r" }), value: y2, isDisabled: !h2, onChange: (e11) => w2(e11.target.value), onKeyDown: (e11) => {
      "Enter" === e11.key && T2 && (e11.preventDefault(), V2(y2));
    } }), (0, i.jsx)(S.f, { children: (0, i.jsx)(D.f, { label: h2 ? (0, i.jsx)(n.O, { id: "aUB5ST" }) : (0, i.jsx)(n.O, { id: "Do1311" }), placement: "top", shouldWrapChildren: true, isDisabled: h2 && T2, children: (0, i.jsx)(p.f, { isDisabled: !h2 || !T2, variant: "plain", onClick: () => {
      V2(y2);
    }, isLoading: x2 || L2, children: (0, i.jsx)(n.O, { id: "iSLIjg" }) }) }) })] })] }), (0, i.jsxs)(g.f, { children: [(0, i.jsx)(e3.f, {}), (0, i.jsx)(s.f, { color: "gray.500", fontSize: "sm", children: (0, i.jsx)(n.O, { id: "BzEFor" }) }), (0, i.jsx)(e3.f, {})] }), (0, i.jsx)(iT, { onOpen: d2, onClose: c2, siteId: e10?.id, isDisabled: !h2 })] }), !$2 && h2 && (0, i.jsx)(e9.f, { segmentEvent: Z.o.GAMMA_PRO_UPSELL_DOMAINS, title: (0, i.jsx)(n.O, { id: "m6aLo0" }), description: (0, i.jsx)(n.O, { id: "U5_1Bz", values: { GAMMA_PRO_PROPER_NOUN: Q.F7, GAMMA_PROPER_NOUN: Q.Wk } }), targetFeature: "custom_domains", upsellLocation: "domains" }), _2 && (0, i.jsx)(ic, { onClose: K2, onDelete: q2, domainName: B2, isDeleting: W2 }), (0, i.jsx)(iW, { isOpen: E2, onClose: R2, onTransferCancel: ee2, domainName: y2, domainToTransfer: k2, onTransferConfirm: ei2, isTransferring: U2 })] });
  };
  var iB = e.i(613616), iH = e.i(280318), iV = e.i(4751), iK = e.i(400506), iq = e.i(616315), i$ = e.i(715056), iQ = e.i(576750), iY = e.i(275885), iJ = e.i(361108);
  let iZ = ({ isOpen: e10, onClose: t2, domainName: l2, onDomainConfirmed: a2 }) => {
    let [d2, f2] = (0, r.useState)("initial"), x2 = (0, iE.d)(), { entriReady: u2 } = iP(), [j2, m2] = (0, r.useState)(false), h2 = (0, ew.f)(), { dnsRecords: b2, isRootDomain: v2, subdomain: O2 } = (0, r.useMemo)(() => (0, id.E)(l2 || ""), [l2]), k2 = (0, ey.W)("gray.600", "gray.200"), C2 = (0, ey.W)("gray.200", "gray.500");
    return (0, i.jsxs)(is.n, { isOpen: e10, onClose: t2, size: "3xl", trapFocus: false, children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ia.f, { children: (0, i.jsx)(n.O, { id: "YSyDVG", values: { domainName: l2, GAMMA_PROPER_NOUN: Q.Wk } }) }), (0, i.jsx)(iO.f, {}), (0, i.jsxs)(ir.f, { children: ["initial" === d2 && (0, i.jsx)(ix.f, { variant: "filled", children: (0, i.jsx)(iu.f, { children: (0, i.jsxs)(S.f, { spacing: 4, py: 4, mx: "auto", children: [(0, i.jsxs)(S.f, { spacing: 2, children: [(0, i.jsxs)(S.f, { spacing: 1, children: [(0, i.jsx)(s.f, { textAlign: "center", fontSize: "2xl", children: (0, i.jsx)(P.f, { icon: R.U2, size: "lg" }) }), (0, i.jsx)(s.f, { fontWeight: "semibold", fontSize: "lg", textAlign: "center", children: (0, i.jsx)(n.O, { id: "w5l5pM" }) })] }), (0, i.jsx)(s.f, { textAlign: "center", maxW: "unset", children: (0, i.jsx)(n.O, { id: "aV1OpM", values: { GAMMA_PROPER_NOUN: Q.Wk } }) })] }), (0, i.jsx)(iB.f, { align: "center", justify: "center", w: "100%", children: (0, i.jsxs)(S.f, { w: 64, maxW: "100%", children: [(0, i.jsx)(p.f, { size: "md", variant: "solid", isDisabled: !u2, isLoading: j2, onClick: () => {
      l2 && (m2(true), iL(l2, x2).then((e11) => {
        console.log("[ENTRI] Successfully setup domain", e11), a2?.({ domainName: l2, source: "automatic" });
      }).catch((e11) => {
        let s10 = e11 instanceof Error ? e11.message : e11;
        s10 && iY.y(`[entri.showEntri] Error setting up domain: ${s10}`), h2({ title: s10 ? (0, i.jsx)(n.O, { id: "l_2jzv" }) : (0, i.jsx)(n.O, { id: "FZ1Qqq" }), description: s10 ? String(s10) : void 0, status: "error", duration: 3e3, isClosable: true, position: "top" });
      }).finally(() => {
        m2(false);
      }));
    }, children: (0, i.jsx)(n.O, { id: "qu-sXe" }) }), (0, i.jsxs)(g.f, { children: [(0, i.jsx)(e3.f, { borderColor: C2 }), (0, i.jsx)(s.f, { color: k2, children: (0, i.jsx)(n.O, { id: "BzEFor" }) }), (0, i.jsx)(e3.f, { borderColor: C2 })] }), (0, i.jsx)(p.f, { size: "md", variant: "plain", onClick: () => {
      f2("manualSetup");
    }, children: (0, i.jsx)(n.O, { id: "ANIrop" }) })] }) })] }) }) }), "manualSetup" === d2 && (0, i.jsx)(ix.f, { variant: "filled", children: (0, i.jsx)(iu.f, { children: (0, i.jsxs)(S.f, { spacing: 6, children: [(0, i.jsx)(s.f, { fontWeight: "semibold", fontSize: "lg", children: (0, i.jsx)(n.O, { id: "L5N7HX" }) }), (0, i.jsxs)(iH.s, { variant: "simple", children: [(0, i.jsx)(i$.f, { children: (0, i.jsxs)(iQ.f, { children: [(0, i.jsx)(iq.f, { children: (0, i.jsx)(n.O, { id: "6YtxFj" }) }), (0, i.jsx)(iq.f, { children: (0, i.jsx)(n.O, { id: "-zy2Nq" }) }), (0, i.jsx)(iq.f, { isNumeric: true, children: (0, i.jsx)(n.O, { id: "HKH-W-" }) })] }) }), (0, i.jsx)(iV.f, { children: (b2 || []).map((e11) => (0, i.jsxs)(iQ.f, { children: [(0, i.jsx)(iK.f, { fontFamily: "mono", children: e11.host }), (0, i.jsx)(iK.f, { fontFamily: "mono", children: e11.type }), (0, i.jsx)(iK.f, { isNumeric: true, fontFamily: "mono", children: e11.value })] }, e11.value)) })] }), (0, i.jsxs)(o.f, { status: "info", colorScheme: "orange", children: [(0, i.jsx)(c.f, {}), (0, i.jsxs)(S.f, { children: [(0, i.jsx)(s.f, { fontWeight: "bold", fontSize: "md", children: (0, i.jsx)(n.O, { id: "NxHkkp" }) }), (0, i.jsxs)(ii.M, { ps: "4", spacing: "2", children: [v2 ? 1 === iJ.P.length ? (0, i.jsx)(ii.I, { children: (0, i.jsx)(n.O, { id: "wz2Cgq", values: { 0: iJ.P[0] }, components: { 0: (0, i.jsx)(ip.f, { colorScheme: "gray" }), 1: (0, i.jsx)(ip.f, { colorScheme: "gray" }) } }) }) : (0, i.jsx)(ii.I, { children: (0, i.jsx)(n.O, { id: "-kOqFW", values: { 0: iJ.P.slice(0, -1).map((e11) => (0, i.jsx)(ip.f, { colorScheme: "gray", children: e11 }, e11)), 1: iJ.P.slice(-1)[0] }, components: { 0: (0, i.jsx)(ip.f, { colorScheme: "gray" }), 1: (0, i.jsx)(g.f, { display: "inline", divider: (0, i.jsx)("span", { children: ", " }) }), 2: (0, i.jsx)(ip.f, { colorScheme: "gray" }) } }) }) : null, v2 && (0, i.jsx)(ii.I, { children: (0, i.jsx)(n.O, { id: "vLov0O", components: { 0: (0, i.jsx)(ip.f, { colorScheme: "gray" }), 1: (0, i.jsx)(ip.f, { colorScheme: "gray" }) } }) }), (0, i.jsx)(ii.I, { children: (0, i.jsx)(n.O, { id: "Jmb6Yp", values: { subdomain: O2, GAMMA_SITES_HOST: iJ.w }, components: { 0: (0, i.jsx)(ip.f, { colorScheme: "gray" }), 1: (0, i.jsx)(ip.f, { colorScheme: "gray" }), 2: (0, i.jsx)(ip.f, { colorScheme: "gray" }) } }) })] })] })] }), a2 && (0, i.jsxs)(g.f, { justifyContent: "space-between", children: [(0, i.jsx)(p.f, { variant: "plain", onClick: () => f2("initial"), children: (0, i.jsx)(n.O, { id: "iH8pgl" }) }), (0, i.jsx)(p.f, { variant: "solid", onClick: () => {
      t2(), a2?.({ domainName: l2, source: "manual" });
    }, size: "md", mx: "auto", children: (0, i.jsx)(n.O, { id: "RyhVuk" }) })] })] }) }) })] }), (0, i.jsx)(il.f, {})] })] });
  }, i0 = ({ site: e10 }) => {
    let t2 = e10?.currentDeployment?.deploymentTime, l2 = (0, r.useMemo)(() => ({ fromNow: (0, eE.l)(t2), calendar: (0, eE.C)(t2, "PPpp") }), [t2]), a2 = l2.fromNow;
    return (0, i.jsx)(n.O, { id: "v2az68", values: { lastPublishedRelativeDisplayTime: a2 }, components: { 0: (0, i.jsx)(D.f, { label: l2.calendar, placement: "top", shouldWrapChildren: true }), 1: (0, i.jsx)(s.f, { as: "span", cursor: "pointer", style: { textDecoration: "underline" } }) } });
  };
  var i1 = e.i(957481), i5 = e.i(84760), i2 = e.i(82050), i3 = e.i(349324);
  let i8 = (e10, s10) => {
    let t2 = (0, id.D)(e10), l2 = !(0, id.l)(e10?.site), o2 = (0, a.g)(i2.C), d2 = (0, a.g)(i3.f), { icon: c2, text: f2, color: x2 } = (0, r.useCallback)(() => s10 ? { icon: (0, i.jsx)(P.f, { icon: R.BX, height: 13, width: 13 }), text: (0, i.jsx)(n.O, { id: "mkk40-" }), color: "gray.500" } : l2 ? { icon: (0, i.jsx)(P.f, { icon: R.yG, height: 13, width: 13 }), text: (0, i.jsx)(n.O, { id: "r5OY1d" }), color: "gray.500" } : t2 ? o2 > 0 || d2 ? { icon: (0, i.jsx)(P.f, { icon: R.IY, height: 13, width: 13 }), text: (0, i.jsx)(n.O, { id: "eVV2pl" }), color: "orange.500" } : { icon: (0, i.jsx)(P.f, { icon: R.LZ, height: 13, width: 13 }), text: (0, i.jsx)(n.O, { id: "Rgbxkx" }), color: "green.500" } : { icon: (0, i.jsx)(P.f, { icon: R.U2, height: 13, width: 13 }), text: (0, i.jsx)(n.O, { id: "tpB6bH" }), color: "gray.600" }, [s10, l2, t2, o2, d2])(), u2 = s10 ? null : l2 ? (0, i.jsx)(n.O, { id: "u8Rqhk" }) : false === t2 || o2 > 0 || d2 ? (0, i.jsx)(n.O, { id: "Ys0XoA" }) : null, p2 = false === l2 && !s10;
    return { statusText: f2, statusIcon: c2, statusColor: x2, detailText: u2, needsPublish: !t2 || d2 || o2 > 0, lastPublishedTime: e10?.site ? (0, i.jsx)(i0, { site: e10.site }) : null, publishEnabled: p2 };
  };
  e.s(["f", 0, i8], 264441);
  var i4 = e.i(179261);
  let i6 = ({ file: e10, isSiteCreationDisabledByAdmin: r2 }) => {
    let { bg: t2 } = (0, i4.k)(), l2 = (0, ew.f)(), [a2, { loading: o2 }] = (0, e_.gy)(), d2 = (0, ey.W)("gray.600", "gray.500"), { hasPassword: c2 } = (0, i4.j)({ file: e10 });
    return (0, i.jsxs)(S.f, { spacing: 3, children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "mSRYZG", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) }), (0, i.jsxs)(e8.f, { bg: t2, templateAreas: "'icon label'", gridTemplateColumns: "var(--chakra-sizes-5) 1fr", gridRowGap: 4, gridColumnGap: 3, borderRadius: "base", p: 4, mb: 3, children: [(0, i.jsx)(i7, { icon: K.U2, children: (0, i.jsx)(n.O, { id: "EGFUIR" }) }), (0, i.jsx)(i7, { icon: K.t7, children: (0, i.jsx)(n.O, { id: "T4Mi0X" }) }), (0, i.jsx)(i7, { icon: K.pG, children: (0, i.jsx)(n.O, { id: "TBb495" }) }), (0, i.jsx)(i7, { icon: K.Y2, children: (0, i.jsx)(n.O, { id: "Qg3PQI" }) }), (0, i.jsx)(i7, { icon: K.cj, children: (0, i.jsx)(n.O, { id: "Lofu1x" }) })] }), (0, i.jsx)(D.f, { label: r2 ? (0, i.jsx)(n.O, { id: "ru5hQd" }) : c2 ? (0, i.jsx)(n.O, { id: "EAVgMg" }) : e10.isTemplate ? (0, i.jsx)(n.O, { id: "Z-THRg" }) : "", isDisabled: !r2 && !c2 && !e10.isTemplate, placement: "top", isFocusable: false, children: (0, i.jsx)(p.f, { variant: "solid", w: "100%", isLoading: o2, isDisabled: r2 || e10.isTemplate || c2, onClick: () => {
      a2({ variables: { id: e10.id } }).then(() => {
        l2({ title: (0, i.jsx)(n.O, { id: "5Ebc95" }), status: "success", position: "top", duration: 2e3, isClosable: false });
      }).catch(() => {
        l2({ title: (0, i.jsx)(n.O, { id: "PsW5kY" }), status: "error", position: "top", isClosable: true });
      });
    }, children: (0, i.jsx)(n.O, { id: "cL7vXm" }) }) }), (0, i.jsx)(s.f, { w: "100%", textAlign: "center", fontSize: "sm", color: d2, children: r2 ? (0, i.jsx)(n.O, { id: "ru5hQd" }) : (0, i.jsx)(n.O, { id: "AKjNDY" }) })] });
  }, i7 = ({ icon: e10, children: n2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(e4.f, { gridColumn: "icon", children: (0, i.jsx)(u.f, { as: P.f, icon: e10, fontSize: "md", fixedWidth: true, color: "blue.600" }) }), (0, i.jsx)(e4.f, { as: s.f, gridColumn: "label", children: n2 })] }), i9 = ({ file: e10 }) => {
    let { site: t2, refetch: o2 } = (0, i4.y)(e10), d2 = (0, a.t)(), c2 = (0, ew.f)(), [f2, x2] = (0, r.useState)(false), [u2, { loading: j2 }] = (0, e_.Px)(), m2 = (0, id.D)(e10), h2 = t2?.domains.find((e11) => "pending" === e11.status), b2 = (0, ey.W)("red.700", "red.400"), v2 = (0, ey.W)("gray.600", "gray.400"), { onDomainSetupModalOpen: O2, onDomainSetupModalClose: k2 } = (0, r.useMemo)(() => ({ onDomainSetupModalOpen: () => {
      d2((0, l.B)(true)), x2(true);
    }, onDomainSetupModalClose: () => {
      d2((0, l.B)(false)), x2(false);
    } }), [x2, d2]), { isAddingDomain: C2, onAddDomain: y2, onDomainConfirmed: w2, onDomainSetupClick: _2, onDomainModalClose: I2, domainNameToEdit: A2 } = (({ site: e11, onModalOpen: i10, onModalClose: s10 }) => {
      let n2 = (0, iM.T)(), t3 = (0, ew.f)(), [l2, a2] = (0, r.useState)(), [o3, d3] = (0, r.useState)(null), [c3, { loading: f3 }] = (0, e_.NL)(), x3 = (0, r.useCallback)((e12) => {
        a2(e12), i10();
      }, [i10]), u3 = (0, r.useCallback)(({ domainName: i11, source: r2 }) => {
        "addDomain" === o3 && c3({ variables: { input: { siteId: e11?.id, name: i11, method: "automatic" === r2 ? eI.yS.Automatic : eI.yS.Manual } } }).then(() => {
          n2?.track(Z.o.SITE_DOMAIN_ADDED, { domain: i11, siteId: e11?.id, source: r2 }), t3({ title: N.X._({ id: "p8Oc6N" }), description: N.X._({ id: "HqV46b" }), status: "success", duration: 3e3, isClosable: true, position: "top" }), s10();
        }).catch((e12) => {
          let i12 = (0, i1.P)(e12).some((e13) => "max_domains_reached" === e13);
          t3({ title: i12 ? N.X._({ id: "634yzf" }) : N.X._({ id: "HugOMA" }), description: i12 ? N.X._({ id: "aMKkZK" }) : N.X._({ id: "PZCqeW" }), status: "error", isClosable: true, position: "top" });
        });
      }, [c3, n2, o3, s10, e11?.id, t3]), p2 = (0, r.useCallback)(() => {
        s10(), d3(null);
      }, [s10]);
      return { onDomainConfirmed: u3, onAddDomain: (0, r.useCallback)((e12) => {
        i10(), a2(e12), d3("addDomain");
      }, [i10]), onDomainSetupClick: x3, onDomainModalClose: p2, isAddingDomain: f3, domainNameToEdit: l2 };
    })({ site: t2, onModalOpen: O2, onModalClose: k2 });
    (0, r.useEffect)(() => {
      if (!h2) return;
      let e11 = setInterval(() => {
        o2();
      }, 1e4);
      return () => {
        clearInterval(e11);
      };
    }, [h2, o2, t2]);
    let E2 = (0, r.useCallback)(() => {
      u2({ variables: { id: e10.id }, refetchQueries: ["GetSiteForFile"] }).then(() => {
        c2({ title: (0, i.jsx)(n.O, { id: "cpusP_" }), status: "info", position: "top", duration: 2e3, isClosable: false });
      }).catch(() => {
        c2({ title: (0, i.jsx)(n.O, { id: "nvajLA" }), status: "error", position: "top", isClosable: true });
      });
    }, [u2, e10.id, c2]);
    return t2 ? (0, i.jsx)(e2.f, { px: 0, minH: 4, children: (0, i.jsxs)(S.f, { spacing: 4, children: [(0, i.jsx)(se, { site: t2, file: e10 }), (0, i.jsx)(iU, { site: t2, workspaceId: e10.workspace?.id, onDomainSetupClick: _2, onAddDomain: y2, isAddingDomain: C2, refetchSites: o2, onDomainPurchaseOpen: () => {
      d2((0, l.B)(true));
    }, onDomainPurchaseClose: () => {
      d2((0, l.B)(false));
    } }), (0, i.jsx)(e3.f, {}), m2 ? (0, i.jsx)(s.f, { fontSize: "sm", textAlign: "center", color: v2, children: (0, i.jsx)(n.O, { id: "nco1sL" }) }) : (0, i.jsxs)(g.f, { w: "100%", justify: "center", children: [(0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(n.O, { id: "Kg1hpk", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) }), (0, i.jsx)(D.f, { placement: "top", label: (0, i.jsx)(n.O, { id: "HrUBDP" }), children: (0, i.jsx)(p.f, { variant: "link", size: "sm", color: b2, _hover: { textDecoration: "underline", color: b2 }, isLoading: j2, flexShrink: "0", onClick: E2, children: (0, i.jsx)(n.O, { id: "irStjT" }) }) })] }), f2 && A2 && (0, i.jsx)(iZ, { domainName: A2, isOpen: f2, onClose: I2, onDomainConfirmed: w2 })] }) }) : null;
  }, se = ({ site: e10, file: t2 }) => {
    let { publishSite: l2, isPublishing: a2, unpublishSite: o2, isUnpublishing: d2 } = (0, i5.f)({ site: e10 }), { needsPublish: c2, publishEnabled: f2, statusColor: x2, statusIcon: j2, statusText: m2 } = i8(t2, a2), { bg: h2 } = (0, i4.k)(), b2 = (0, ey.W)(void 0, "gray.200"), v2 = (0, ey.W)("gray.600", "gray.400"), O2 = (0, id.D)(t2), k2 = (0, r.useMemo)(() => O2 ? x2 : b2, [O2, x2, b2]);
    return (0, i.jsxs)(S.f, { w: "100%", bg: h2, borderRadius: "md", p: 4, align: "center", direction: "row", spacing: 1, children: [(0, i.jsxs)(g.f, { alignItems: "start", children: [(0, i.jsx)(u.f, { color: k2, children: j2 }), (0, i.jsxs)(E.f, { spacing: 1, textAlign: "start", align: O2 ? "start" : "center", children: [(0, i.jsx)(s.f, { fontWeight: "500", fontSize: "sm", color: k2, children: m2 }), O2 && (0, i.jsxs)(g.f, { divider: (0, i.jsx)(s.f, { px: 1, color: "gray.600", children: "\xB7" }), fontSize: "xs", color: "gray.600", children: [(0, i.jsxs)(g.f, { spacing: 1, align: "center", children: [(0, i.jsx)(e6, { pixelSize: 6 }), (0, i.jsx)(s.f, { color: "green.500", children: (0, i.jsx)(n.O, { id: "dF6vP6" }) })] }), (0, i.jsx)(s.f, { color: v2, children: (0, i.jsx)(i0, { site: e10 }) })] })] })] }), (0, i.jsx)(w.f, {}), (0, i.jsxs)(g.f, { spacing: 2, children: [O2 && (0, i.jsx)(p.f, { flexShrink: "0", size: "sm", variant: "plain", onClick: o2, isLoading: d2, isDisabled: a2, children: (0, i.jsx)(n.O, { id: "4DLZUa" }) }), (0, i.jsx)(p.f, { flexShrink: "0", size: "sm", variant: c2 ? "solid" : "plain", leftIcon: (0, i.jsx)(P.f, { icon: R.Iw }), isDisabled: !f2 || d2, onClick: l2, isLoading: a2, children: (0, i.jsx)(n.O, { id: "EEYbdt" }) })] })] });
  };
  e.s(["f", 0, () => {
    let e10 = (0, a.g)(l.V), s10 = (0, Y.P)(e10 ?? void 0), n2 = e10?.site?.enabled;
    return e10 ? n2 ? (0, i.jsx)(i9, { file: e10 }) : (0, i.jsx)(i6, { file: e10, isSiteCreationDisabledByAdmin: !s10 }) : null;
  }], 13177);
  var si = e.i(162690), ss = e.i(606004), sn = e.i(749e3), sr = e.i(103492), st = e.i(48142), sl = e.i(534904);
  e.i(832019);
  var sa = e.i(736386), so = e.i(292750), sd = e.i(189225);
  let sc = ({ isOpen: e10, onClose: t2, onCancel: l2, domains: a2, onSelectPreferredDomain: o2 }) => {
    let d2 = a2.toSorted((e11, i10) => {
      if (e11.builtin && !i10.builtin) return 1;
      if (!e11.builtin && i10.builtin) return -1;
      let s10 = { verified: 0, pending: 1, failed: 2 }, n2 = s10[e11.status] - s10[i10.status];
      return 0 !== n2 ? n2 : new Date(e11.createdTime).getTime() - new Date(i10.createdTime).getTime();
    }), [c2, f2] = (0, r.useState)(d2[0].id), x2 = () => {
      f2(""), l2();
    };
    return (0, i.jsxs)(is.n, { isOpen: e10, onClose: x2, isCentered: true, size: "lg", children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ia.f, { pb: 3, children: (0, i.jsx)(n.O, { id: "C5F8B8" }) }), (0, i.jsx)(iO.f, {}), (0, i.jsx)(ir.f, { children: (0, i.jsxs)(S.f, { spacing: 4, children: [(0, i.jsx)(s.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(n.O, { id: "DH6iym" }) }), (0, i.jsx)(sd.x, { value: c2, onChange: f2, children: (0, i.jsx)(S.f, { spacing: 2, children: d2.map((e11) => (0, i.jsx)(so.f, { value: e11.id, children: e11.name }, e11.id)) }) })] }) }), (0, i.jsx)(il.f, { children: (0, i.jsxs)(g.f, { spacing: 3, children: [(0, i.jsx)(p.f, { variant: "ghost", onClick: x2, children: (0, i.jsx)(n.O, { id: "dEgA5A" }) }), (0, i.jsx)(p.f, { colorScheme: "green", onClick: () => {
      c2 && o2(c2), t2();
    }, isDisabled: !c2, children: (0, i.jsx)(n.O, { id: "4sCfSM" }) })] }) })] })] });
  };
  var sf = e.i(84723), sx = e.i(818315), su = e.i(641099);
  let sp = { src: e.i(641664).default, width: 212, height: 124, blurWidth: 8, blurHeight: 5, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAUUlEQVR42oWMMQ6AMAwD+//XwcBcibkSlJY0KCmGdMkGlmwPPjngR8HiYsZZCqhWNCKoKu7eHdhSwjJPo0vOr3dwIwfqkbHGOEZ7MYuIA196AH+anJOmLRoiAAAAAElFTkSuQmCC" }, sj = { src: e.i(731694).default, width: 212, height: 124, blurWidth: 8, blurHeight: 5, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAYAAAB4ka1VAAAAbElEQVR42kWNWw6FIBBD3f/K7v1xGeroKIjIQ8EKk6hNmmknJ2mjZwb1HRQzamYapDOR9AZFOWek8xTnlIDrwiMB3G6xTBOsMXDWIgYv8AvMI6H9/8odsWkNoxSCdx8QQ8BantF7yUdxna26AZ8+mpa+agfKAAAAAElFTkSuQmCC" };
  var sm = e.i(147349);
  e.i(261991);
  var sh = e.i(146626), sg = e.i(297194);
  let sb = ({ site: e10, onChange: s10, onUploadFailed: t2 }) => {
    let { colorMode: l2 } = (0, ey.w)(), a2 = (0, ey.W)("gray.200", "transparent"), [o2, d2] = (0, r.useState)(false), [c2, f2] = (0, r.useState)(null), x2 = (0, r.useCallback)(async (i10) => {
      e10?.id && (d2(true), await s10(i10 ?? null), d2(false));
    }, [e10.id, s10]), u2 = (0, ey.W)("gray.100", "gray.800");
    return (0, i.jsx)(iB.f, { w: "100%", position: "relative", justify: "start", align: "left", className: l2, children: e10?.faviconUrl ? (0, i.jsx)(i.Fragment, { children: (0, i.jsxs)(iB.f, { display: "flex", align: "center", justify: "center", w: 32, h: 32, borderRadius: "md", position: "relative", role: "group", bg: u2, children: [(0, i.jsx)(sx.f, { src: e10?.faviconUrl, maxW: 24, maxH: 24, borderRadius: "sm" }), (0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "XyBdok" }), placement: "top", children: (0, i.jsx)(ek.f, { zIndex: 2, position: "absolute", top: 2, insetEnd: 2, isRound: true, isDisabled: o2, size: "sm", variant: "hazardous", icon: (0, i.jsx)(P.f, { icon: R.LT }), "aria-label": N.X._({ id: "XyBdok" }), onClick: () => x2(null), opacity: 0, _groupHover: { opacity: 1 }, _focus: { opacity: 1 } }) })] }) }) : o2 || c2 === sg.f.Uploading ? (0, i.jsx)(iB.f, { align: "center", justify: "center", w: 32, h: 32, children: (0, i.jsx)(sm.f, {}) }) : (0, i.jsx)(sh.UploadBox, { orgId: e10.workspaceId, uploadType: "favicon", editType: "favicon", dropHereText: N.X._({ id: "hVCCpY", values: { 0: "%{browse}" } }), customHeight: "150px", customFontSize: "xs", onUploadStart: () => {
      f2(sg.f.Uploading);
    }, onUploadSuccess: async (e11, i10) => {
      let { src: s11, uploadResultStep: n2 } = e11;
      "optimized" === n2 && (await x2(s11), f2(sg.f.Done));
    }, onUploadFailed: (e11) => {
      f2(sg.f.Error), t2?.(), console.error("[Site SettingsPanel] Favicon upload error", e11);
    }, sx: { width: "100%", ".uppy-Root": { border: "1px solid", borderColor: a2, borderRadius: "md", width: "100%" }, ".uppy-DragDrop-label": { fontSize: "xs", color: "gray.500" }, ".uppy-DragDrop-arrow": { transform: "scale(0.85)" } } }) });
  };
  var sv = e.i(812056), sO = e.i(187150);
  let sk = ({ file: e10 }) => {
    let t2 = (0, ew.f)(), { site: l2 } = (0, i4.y)(e10), [a2, o2] = (0, r.useState)(l2?.gtmContainerId), [d2, c2] = (0, r.useState)(l2?.metaPixelId), [f2] = (0, e_.kv)(), x2 = (0, r.useCallback)((i10, s10, n2) => f2({ variables: { input: { siteId: i10.id, ...s10 } }, optimisticResponse: n2 ? { updateSite: { themeId: e10.theme?.id, ...i10, ...n2 } } : void 0 }), [f2, e10.theme]), u2 = (0, r.useMemo)(() => ({ trailing: true }), []), p2 = (0, sf.C)(x2, 500, u2);
    if ((0, r.useEffect)(() => {
      o2(l2?.gtmContainerId);
    }, [l2?.gtmContainerId]), (0, r.useEffect)(() => {
      c2(l2?.metaPixelId);
    }, [l2?.metaPixelId]), e10.workspace && l2) return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(m.K, { children: [(0, i.jsx)(g.f, { justifyContent: "center", children: (0, i.jsx)(iv.f, { flex: "1", children: (0, i.jsx)(n.O, { id: "-Qaboy" }) }) }), (0, i.jsx)(sb, { site: l2, onChange: (e11) => {
      x2(l2, { faviconUrl: e11 }, { faviconUrl: e11 });
    }, onUploadFailed: () => {
      t2({ title: (0, i.jsx)(n.O, { id: "aECahe" }) });
    } }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", mt: 2, children: (0, i.jsx)(n.O, { id: "TvUKq9" }) })] }), (0, i.jsx)(sC, { navEnabled: l2.navEnabled, onChange: (e11) => x2(l2, { navEnabled: e11 }, { navEnabled: e11 }) }), (0, i.jsx)(sv.H, { gtmContainerId: a2, setGtmContainerId: (e11) => {
      if ("string" != typeof e11 && void 0 !== e11) throw Error("Unsupported");
      o2(e11), (!e11 || (0, sv._)(e11)) && p2(l2, { gtmContainerId: e11 });
    } }), (0, i.jsx)(sO.$, { pixelId: d2, setPixelId: (e11) => {
      if ("string" != typeof e11 && void 0 !== e11) throw Error("Unsupported");
      c2(e11), (!e11 || (0, sO.Q)(e11)) && p2(l2, { metaPixelId: e11 });
    } })] });
  }, sC = ({ navEnabled: e10, onChange: s10 }) => (0, i.jsxs)(m.K, { children: [(0, i.jsx)(g.f, { justifyContent: "center", children: (0, i.jsx)(iv.f, { flex: "1", children: (0, i.jsx)(n.O, { id: "UxKoFf" }) }) }), (0, i.jsxs)(su.f, { columns: 2, spacing: 6, flex: 1, children: [(0, i.jsx)(sy, { name: N.X._({ id: "Nom9QG" }), src: sj.src, isSelected: e10, onClick: () => {
    s10(true);
  } }), (0, i.jsx)(sy, { name: N.X._({ id: "BvDFuc" }), src: sp.src, isSelected: !e10, onClick: () => {
    s10(false);
  } })] })] }), sy = ({ name: e10, src: n2, onClick: r2, isSelected: t2, ...l2 }) => {
    let a2 = (0, ey.W)("transparent", "elevation.3"), o2 = (0, ey.W)("blue.50", "elevation.4"), d2 = (0, ey.W)("gray.50", "elevation.5"), c2 = (0, ey.W)(void 0, "invert(80%)");
    return (0, i.jsxs)(S.f, { p: 2, bg: t2 ? o2 : a2, _hover: { bg: o2, cursor: "pointer" }, borderRadius: "md", spacing: 2, ...l2, transitionProperty: "common", transitionDuration: "normal", onClick: r2, children: [(0, i.jsx)(u.f, { height: "80px", bg: d2, borderRadius: "md", borderWidth: "1px", overflow: "hidden", borderColor: "transparent", children: n2 && (0, i.jsx)(sx.f, { src: n2, width: "100%", height: "100%", objectFit: "contain", borderRadius: "md", filter: c2 }) }), (0, i.jsxs)(g.f, { children: [t2 && (0, i.jsx)(u.f, { children: (0, i.jsx)(P.f, { icon: R.Ld }) }), (0, i.jsx)(s.f, { fontSize: "sm", fontWeight: "500", children: e10 })] })] });
  }, sw = ({ file: e10 }) => {
    let [s10, t2] = (0, r.useState)(() => e10.title || ""), { isInOfflineMode: l2 } = (0, ss.f)(), [a2] = (0, sr.f)(), o2 = (0, r.useCallback)((i10) => a2(e10, i10), [a2, e10]);
    (0, r.useEffect)(() => {
      t2(e10.title ?? "");
    }, [e10.id]);
    let d2 = (0, sf.C)(o2, 500);
    return (0, i.jsxs)(m.K, { children: [(0, i.jsxs)(g.f, { justifyContent: "center", children: [(0, i.jsx)(iv.f, { flex: "1", children: (0, i.jsx)(n.O, { id: "YBQU0H" }) }), (0, i.jsx)(si.f, { length: s10.length || 0, idealLength: iJ.R, maxLength: iJ.D })] }), (0, i.jsx)(b.f, { value: s10, maxLength: iJ.D, placeholder: N.X._({ id: "bTzMt5" }), onKeyDown: (e11) => {
      "Enter" === e11.key && o2(s10);
    }, onBlur: async (e11) => {
      if (e11.target.value) return;
      let i10 = await o2("");
      t2(i10?.data?.updateFile.title ?? "");
    }, onChange: (e11) => {
      let i10 = e11.target.value;
      t2(i10), i10 && d2(i10);
    }, isDisabled: l2, "data-title-input": true })] });
  }, sS = ({ file: e10, page: t2, canEnableIndexing: o2, hasPassword: d2, hasSearchIndex: c2 }) => {
    let f2 = (0, Y.H)(e10), u2 = (0, Y.f)("search_engine_indexing", e10.workspace), p2 = (0, sn.f)("manage", e10), { isInOfflineMode: j2 } = (0, ss.f)(), m2 = (0, a.t)(), { openUpsellModal: h2 } = (0, sa.l)(), { site: b2 } = (0, i4.y)(e10), { isOpen: v2, onOpen: O2, onClose: k2 } = (0, eq.f)(), C2 = (0, ew.f)(), y2 = (0, en.I)(e10), [I2] = (0, e_.nF)(), [A2] = (0, e_.cV)(), E2 = !f2 && !c2, M2 = !p2 || j2 || E2, R2 = (0, r.useCallback)(() => {
      m2((0, l.a)());
    }, [m2]), P2 = (0, r.useCallback)(() => {
      m2((0, l.y)({ file: e10, pageId: t2.id, panel: "settings", subPanel: "general" }));
    }, [m2, e10, t2.id]), z2 = (0, r.useCallback)((e11, i10, s10, n2) => {
      e11.preventDefault(), h2({ onOpenCallback: R2, onCloseCallback: P2, segmentEvent: i10, upsellLocation: s10, targetFeature: n2 });
    }, [R2, P2, h2]), L2 = (s10) => Promise.all([A2({ variables: { id: s10 } }), I2({ variables: { id: e10.id, enabled: true } })]).catch(() => {
      C2({ title: (0, i.jsx)(n.O, { id: "j9xEmd" }), description: (0, i.jsx)(n.O, { id: "lkE00_" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
    });
    return (0, i.jsxs)(S.f, { gap: 4, children: [(0, i.jsxs)(g.f, { children: [(0, i.jsxs)(S.f, { spacing: 0, children: [(0, i.jsxs)(g.f, { children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "9Mdt3l" }) }), !f2 && u2 && !c2 && (0, i.jsx)(D.f, { label: N.X._({ id: "7BFd4K" }), placement: "top", children: (0, i.jsx)(x.f, { fontSize: "xs", colorScheme: "gray", children: (0, i.jsx)(n.O, { id: "E_QGRL" }) }) }), !u2 && !o2 && (0, i.jsx)(sl.D, { product: "pro" })] }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", children: (0, i.jsx)(n.O, { id: "ey2XCa", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) })] }), (0, i.jsx)(w.f, {}), (0, i.jsxs)(D.f, { label: f2 ? "" : N.X._({ id: "7BFd4K" }), isDisabled: !u2 || !M2, placement: "top", isFocusable: false, shouldWrapChildren: true, children: [(0, i.jsx)(_.f, { isChecked: c2, disabled: u2 && M2, onChange: (i10) => {
      let s10 = i10.target.checked;
      if (s10 && !o2) return z2(i10, Z.o.GAMMA_PRO_UPSELL_SHARE_SETTINGS_SEARCH_ENGINE_INDEXING, "shareSettingsSearchEngineIndexing", "search_engine_indexing");
      let n2 = b2?.domains ?? [], r2 = n2.some((e11) => true === e11.canonical);
      return s10 && n2.length && !r2 ? 1 === n2.length ? L2(n2.at(0).id) : O2() : I2({ variables: { id: e10.id, enabled: s10 } });
    } }), b2 && (0, i.jsx)(sc, { isOpen: v2, onClose: k2, onCancel: k2, domains: b2.domains, onSelectPreferredDomain: L2 })] })] }), c2 && (0, i.jsx)(s_, { hasPassword: d2, hasAccessLinkPermission: y2, siteEnabled: !!b2?.enabled })] });
  }, s_ = ({ hasPassword: e10, hasAccessLinkPermission: s10, siteEnabled: r2 }) => {
    let t2 = r2 || s10 && !e10, l2 = r2 ? (0, i.jsx)(n.O, { id: "qfS5PU" }) : s10 ? e10 ? (0, i.jsx)(n.O, { id: "mOuBUX" }) : (0, i.jsx)(n.O, { id: "l_MgfG" }) : (0, i.jsx)(n.O, { id: "MU5wFj" });
    return (0, i.jsxs)(o.f, { status: t2 ? "success" : "warning", borderRadius: "md", "data-testid": "settings-indexing-status", children: [(0, i.jsx)(c.f, {}), (0, i.jsxs)(u.f, { flex: 1, children: [(0, i.jsx)(f.f, { fontSize: "sm", display: "block", children: t2 ? (0, i.jsx)(n.O, { id: "2YBUt0", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) : (0, i.jsx)(n.O, { id: "oE0VMb", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) }), (0, i.jsx)(d.f, { fontSize: "sm", children: l2 })] })] });
  };
  e.s(["f", 0, ({ isSitesSupported: e10 = true, isSearchIndexingSupported: r2 = true }) => {
    let t2 = (0, a.g)(l.V), d2 = t2 && t2.pages.length > 1, f2 = (0, a.g)(l.$), { bg: x2 } = (0, i4.k)(), { hasPassword: u2, hasSearchIndex: p2, canEnableIndexing: j2 } = (0, i4.j)({ file: t2 }), m2 = !r2, h2 = (0, sn.f)("manage", t2), g2 = (0, Y.H)(t2);
    return t2 && f2 && t2.workspace ? (0, i.jsxs)(S.f, { spacing: 4, children: [d2 && (0, i.jsx)(sw, { file: t2 }), h2 && !m2 && (0, i.jsxs)(S.f, { spacing: 3, children: [(0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "Tz0i8g" }) }), !m2 && !g2 && p2 && (0, i.jsxs)(o.f, { status: "warning", borderRadius: "md", children: [(0, i.jsx)(c.f, {}), (0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(n.O, { id: "FgXnHJ", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) })] }), (0, i.jsx)(S.f, { p: 4, bg: x2, borderRadius: "md", children: (0, i.jsx)(sS, { file: t2, page: f2, hasPassword: u2, hasSearchIndex: p2, canEnableIndexing: j2 }) })] }), e10 && (0, st.l)(t2) && t2.site.enabled && (0, i.jsx)(sk, { file: t2 })] }) : null;
  }], 948484);
  var sI = e.i(743373), sA = e.i(53158);
  e.i(21676);
  var sE = e.i(607663);
  let sM = () => N.X._({ id: "hjrKNN", values: { GAMMA_PROPER_NOUN: Q.Wk } });
  var sR = e.i(264714);
  let sP = ({ children: e10 }) => (0, i.jsxs)(g.f, { spacing: 1, color: "gray.500", children: [(0, i.jsx)(P.f, { icon: R.Yy, fontSize: "0.65rem" }), (0, i.jsx)(s.f, { fontSize: "xs", children: e10 })] }), sD = ({ folder: e10, onFolderClick: r2 }) => (0, i.jsx)(g.f, { spacing: 1.5, fontSize: "xs", color: "gray.500", whiteSpace: "nowrap", minW: 0, children: e10 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, { flexShrink: 0, children: (0, i.jsx)(n.O, { id: "B9IKUw" }) }), (0, i.jsx)(e$.o, { name: e10.name, onClick: r2 ? (i10) => {
    i10.stopPropagation(), r2(e10);
  } : void 0 })] }) : (0, i.jsx)(s.f, { whiteSpace: "normal", children: (0, i.jsx)(n.O, { id: "j04Oj0" }) }) });
  e.s(["f", 0, sD], 252173);
  let sz = ({ onClick: e10 }) => (0, i.jsx)(p.f, { size: "xs", variant: "ghost", colorScheme: "alpha", leftIcon: (0, i.jsx)(P.f, { icon: sR.X }), onClick: e10, children: (0, i.jsx)(n.O, { id: "wlQNTg" }) });
  e.s(["f", 0, sz], 618027);
  var sN = e.i(317495), sL = e.i(380408), sF = e.i(880407), sT = e.i(718899), sG = e.i(106591), sW = e.i(611637), sX = e.i(252100), sU = e.i(505319), sB = e.i(933278), sH = e.i(884467), sV = e.i(921220), sK = e.i(168578), sq = e.i(623184), s$ = e.i(965837), sQ = e.i(774314), sY = e.i(935020), sJ = e.i(892939), sZ = e.i(490091), s0 = e.i(198311), s1 = e.i(482239);
  let s5 = ({ invitationCount: e10, isOpen: r2, onClose: t2, onSendInvitationsClick: l2, onDiscardClick: a2 }) => r2 ? (0, i.jsxs)(is.n, { returnFocusOnClose: false, onClose: t2, closeOnOverlayClick: true, isOpen: true, isCentered: true, children: [(0, i.jsx)(io.f, {}), (0, i.jsxs)(it.f, { children: [(0, i.jsx)(ia.f, { children: (0, i.jsx)(n.O, { id: "tW_kB6", values: { invitationCount: e10 } }) }), (0, i.jsx)(iO.f, {}), (0, i.jsx)(ir.f, { children: (0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "qxNK2k", values: { invitationCount: e10 } }) }) }), (0, i.jsx)(il.f, { children: (0, i.jsxs)(S.f, { spacing: 2, direction: "row", align: "center", children: [(0, i.jsx)(p.f, { onClick: a2, children: (0, i.jsx)(n.O, { id: "bzSI52" }) }), (0, i.jsx)(p.f, { variant: "solid", onClick: l2, children: (0, i.jsx)(n.O, { id: "6dWGPZ", values: { invitationCount: e10 } }) })] }) })] })] }) : null;
  var s2 = e.i(781332), s3 = e.i(698282), s8 = e.i(179712), s4 = e.i(402429), s6 = e.i(778396), s7 = e.i(326384), s9 = e.i(453216), ne = e.i(732231), ni = e.i(932069);
  let ns = s0.f.create(u.f), nn = (e10, i10, s10) => {
    if (!(s10 = s10.trim())) return e10;
    let n2 = [...e10], r2 = e10.findIndex((e11) => "email" in e11 && (0, s4.z)(e11.email, s10)), t2 = i10.find((e11) => (0, s4.z)(e11.email, s10));
    return -1 !== r2 && n2.splice(r2, 1), [...n2, t2 || { email: s10 }];
  }, nr = ({ file: e10, user: t2, registerDoneFn: l2, isDisabled: a2, pending: o2, includeGroups: d2 = false, excludedGroupIds: c2 = [] }) => {
    let f2 = (0, ew.f)(), [x2, j2] = (0, r.useState)(false), m2 = (0, r.useRef)(void 0), h2 = (0, r.useRef)(null), [b2, v2] = (0, r.useState)(""), [O2, k2] = (0, r.useState)(false), [C2, y2] = (0, r.useState)([]), [S2, _2] = (0, r.useState)(eI.LF.Edit), [I2, A2] = (0, r.useState)(new s9.f()), [M2, z2] = (0, r.useState)([]), [L2, F2] = (0, r.useState)([]), T2 = (0, r.useMemo)(() => M2.filter((e11) => "email" in e11), [M2]), G2 = o2?.workspaceId ?? e10?.workspace?.id, W2 = (0, r.useMemo)(() => e10 ? e10.collaborators.map((e11) => e11.user) : [t2], [e10, t2]), X2 = (0, eU.r)("invite_guests_to_workspace", e10), U2 = (0, r.useMemo)(() => (0, s4.J)(e10?.invitations ?? []), [e10?.invitations]), B2 = (0, r.useCallback)((i10) => !!e10 && !X2 && !("__typename" in i10 && "User" === i10.__typename) && (0, s4.p)(i10.email ?? "", U2), [e10, X2, U2]), { isOpen: H2, onOpen: V2, onClose: K2 } = (0, eq.f)({ id: "unsentInvitationsModalDisclosure" }), { addCollaborators: q2, loading: $2 } = (0, i4.b)(), { addGroups: Y2, loading: J2 } = (0, i4.c)(), Z2 = $2 || J2, ee2 = (0, s1.f)(e_.G1), ei2 = b2.trim(), { data: es2, loading: en2 } = (0, e_.nS)({ variables: { query: ei2, workspaceId: G2 }, skip: !G2 || a2 }), er2 = d2 && !!e10 && !o2, et2 = (0, r.useMemo)(() => [...c2, ...L2.map((e11) => e11.id)], [c2, L2]), { groups: el2, previousGroups: ea2, loading: eo2 } = (0, s3.i)({ query: ei2, workspaceId: G2 ?? "", excludedGroupIds: et2, skip: !er2 || !G2 || a2 }), ed2 = en2 || eo2 ? ea2 : el2;
    (0, r.useEffect)(() => {
      en2 || eo2 || !es2 || y2(es2.search.filter(Boolean));
    }, [es2, en2, eo2]);
    let ec2 = (0, r.useMemo)(() => C2.filter((e11) => "User" === e11.__typename && !T2.concat(W2).find((i10) => (0, s4.z)(i10.email, e11.email))), [C2, W2, T2]), ef2 = e10?.workspace?.name ?? "", ex2 = !!b2 && !ec2.find((e11) => (0, s4.z)(e11.email, b2)) && !(o2 && (0, s4.z)(t2.email, b2)), eu2 = ex2 && B2({ email: b2 }), ep2 = e10 ? e10.collaborators.filter((e11) => e11.permission === eI.LF.Manage && !e11.guest).length : 1, ej2 = S2 === eI.LF.Manage && 0 === ep2 && T2.some((e11) => !("__typename" in e11 && "User" === e11.__typename && !e11.workspaceGuest)) && !T2.some((e11) => "__typename" in e11 && "User" === e11.__typename && !e11.workspaceGuest), em2 = nn(M2, ec2, b2).filter((e11) => (0, sZ.validate)(e11.email || "") && !B2(e11)), eh2 = M2.length + L2.length > 0, eg2 = em2.length + L2.length > 0;
    (0, r.useEffect)(() => {
      l2?.(() => () => (eg2 ? V2() : I2.resolve(), I2.promise));
    }, [l2, I2, eg2, V2]);
    let eb2 = (0, r.useCallback)(async (e11) => {
      j2(true), z2((i11) => e11.reduce((e12, i12) => nn(e12, ec2, i12), i11));
      let i10 = (await Promise.all(e11.map((e12) => ee2({ workspaceId: G2, query: e12 }).then((i11) => i11.data?.search.find((i12) => "User" === i12.__typename && (0, s4.z)(i12.email, e12)))))).filter(Boolean);
      z2((s10) => e11.reduce((e12, s11) => nn(e12, i10, s11), s10).filter((e12) => !B2(e12))), (0, s4.g)({ emails: e11, resolvedUsers: i10, isBlockedGuest: B2, toast: f2 }), j2(false);
    }, [ec2, ee2, G2, B2, f2]), eO2 = (0, r.useRef)(o2?.onChange);
    eO2.current = o2?.onChange;
    let ek2 = !!o2?.onChange;
    (0, r.useEffect)(() => {
      let e11 = eO2.current;
      e11 && e11(nn(T2, ec2, b2).filter((e12) => (0, sZ.validate)(e12.email || "") && !("id" in e12 && e12.id === t2.id) && !(0, s4.z)(e12.email, t2.email)).map((e12) => "id" in e12 ? { userId: e12.id, email: e12.email, permission: S2 } : { email: e12.email, permission: S2 }), ej2);
    }, [ek2, M2, b2, S2, ej2]);
    let eC2 = (0, r.useCallback)(async () => {
      if (!e10 || 0 === T2.length) return;
      let { validCollaborators: i10, blockedCollaborators: s10 } = nn(T2, ec2, b2).reduce((e11, i11) => ((0, sZ.validate)(i11.email || "") && (B2(i11) ? e11.blockedCollaborators.push(i11) : e11.validCollaborators.push(i11)), e11), { validCollaborators: [], blockedCollaborators: [] });
      if (s10.length > 0 && f2({ title: N.X._({ id: "GX-G4b" }), status: "error", duration: 5e3, isClosable: true, position: "top" }), 0 === i10.length) return;
      let n2 = i10.map((e11) => "id" in e11 ? { id: e11.id, permission: S2, displayName: e11.displayName, email: e11.email, profileImageUrl: e11.profileImageUrl } : { email: e11.email, permission: S2 }), r2 = i10.flatMap((i11) => {
        if (!("id" in i11)) return [];
        let s11 = (0, sH.h)(e10, { userId: i11.id, requested: S2, isGuest: !!i11.workspaceGuest });
        return s11 ? [{ name: i11.displayName ?? i11.email ?? N.X._({ id: "N1MXku" }), existingAccess: s11 }] : [];
      });
      return q2(e10, n2).then(() => {
        var e11, s11;
        let n3;
        for (let t3 of (f2({ title: N.X._({ id: "Ka86rB", values: { 0: i10.length } }), description: (e11 = S2, s11 = i10, n3 = (0, ne.K)(s11.map((e12) => "displayName" in e12 ? e12.displayName : e12.email), 3), e11 === eI.LF.Manage ? N.X._({ id: "4bKxWq", values: { 0: s11.length, userNames: n3, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) : e11 === eI.LF.Edit ? N.X._({ id: "3rbi6Y", values: { 0: s11.length, userNames: n3, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) : e11 === eI.LF.Comment ? N.X._({ id: "uGWY40", values: { 0: s11.length, userNames: n3, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) : e11 === eI.LF.View ? N.X._({ id: "p5IG6F", values: { 0: s11.length, userNames: n3, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) : N.X._({ id: "Ai1TAT", values: { 0: s11.length, userNames: n3, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } })), status: "success", duration: 5e3, isClosable: true, position: "top" }), r2)) f2({ title: (0, sU.Y)(t3.name, t3.existingAccess), status: "info", duration: 7e3, isClosable: true, position: "top" });
      }).catch((e11) => {
        f2({ title: (0, s4.R)(e11) ? N.X._({ id: "GX-G4b" }) : N.X._({ id: "H_zIHM" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
      });
    }, [q2, b2, S2, ec2, T2, B2, e10, f2]), eS2 = (0, r.useCallback)(async () => {
      if (!e10 || 0 === L2.length) return;
      let i10 = (0, ne.K)(L2.map((e11) => e11.name), 3), s10 = sT.b[S2].title();
      return Y2(e10, L2.map((e11) => e11.id), S2).then(() => {
        f2({ title: N.X._({ id: "0jpn-c", values: { 0: L2.length } }), description: N.X._({ id: "qZDaRv", values: { 0: L2.length, groupNames: i10, level: s10, GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }), status: "success", duration: 5e3, isClosable: true, position: "top" });
      }).catch((e11) => {
        f2({ title: N.X._({ id: "f5HK-R", values: { 0: L2.length } }), description: e11 instanceof Error ? e11.message : void 0, status: "error", duration: 5e3, isClosable: true, position: "top" });
      });
    }, [e10, L2, S2, Y2, f2]), eA2 = (0, r.useCallback)(async () => Promise.all([eC2(), eS2()]).then(() => {
      z2([]), F2([]), v2(""), m2.current?.resetItems(false), k2(true), I2.resolve(), A2(new s9.f());
    }).catch((e11) => {
      console.warn(e11);
    }), [eC2, eS2, I2]), eE2 = a2 || Z2 || x2, eM2 = (0, ey.W)("light", "dark"), eR2 = (0, ey.W)("trueblue.50", "whiteAlpha.100"), eP2 = (0, ey.W)("trueblue.100", "whiteAlpha.200"), eD2 = (0, ey.W)("gray.600", "gray.400"), ez2 = ec2.filter((e11) => !e11.workspaceGuest), eN2 = ec2.filter((e11) => e11.workspaceGuest), eL2 = ({ id: n2, email: r2, displayName: t3, profileImageUrl: l3, workspaceGuest: a3 }) => {
      let o3 = n2 && e10 ? (0, sH.H)(e10, { userId: n2, isGuest: !!a3 }) : null;
      return (0, i.jsx)(sJ.J, { "data-testid": `autocomplete-item-user-${n2}`, value: { email: r2, type: "collaborator" }, getValue: (e11) => e11.email, label: `${t3 ?? ""} ${r2 ?? ""}`, align: "center", _focus: { bg: eR2 }, children: (0, i.jsxs)(g.f, { w: "100%", children: [(0, i.jsx)(sI.E, { size: "sm", name: t3, src: l3 }), (0, i.jsxs)(u.f, { children: [(0, i.jsxs)(g.f, { spacing: 2, children: [(0, i.jsx)(s.f, { textTransform: "capitalize", children: t3 }), a3 && (0, i.jsx)(s8.f, {})] }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", children: r2?.toLowerCase() })] }), o3 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(w.f, {}), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", flexShrink: 0, children: (0, sU.f)(o3) })] })] }) }, n2);
    };
    return (0, i.jsxs)(ev.f, { w: "100%", mb: 2, alignItems: "flex-start", "data-testid": "sharepanel-search-bar", children: [(0, i.jsx)(E.f, { flex: 1, align: "stretch", spacing: 2, children: (0, i.jsxs)(s$.H, { w: "100%", justifyContent: "center", zIndex: 2, children: [(0, i.jsx)(iB.f, { display: x2 ? "flex" : "none", position: "absolute", h: "100%", w: "100%", alignItems: "center", justifyContent: "center", zIndex: "overlay", opacity: 0.4, children: (0, i.jsx)(sm.f, {}) }), (0, i.jsxs)(sJ.E, { ref: m2, values: M2, maxSelections: 100, creatable: true, multiple: true, freeSolo: true, suggestWhenEmpty: true, openOnFocus: true, filter: (e11, i10, s10) => !T2.find((e12) => (0, s4.z)(e12.email, i10)) && (0, s7.O)(s10, e11), onSelectOption: ({ item: e11 }) => {
      if (O2) return void k2(false);
      if (e11.originalValue) {
        if ("group" === e11.originalValue.type) {
          let { groupId: i10 } = e11.originalValue, s10 = ed2.find(({ id: e12 }) => e12 === i10);
          s10 && F2((e12) => [...e12, s10]), v2("");
          return;
        }
        if ("collaborator" === e11.originalValue.type) {
          if (B2(ec2.find((i10) => (0, s4.z)(i10.email, e11.value)) ?? { email: e11.value })) return;
          z2((i10) => nn(i10, ec2, e11.value));
        }
        v2("");
      }
    }, onTagRemoved: (e11) => {
      z2((i10) => [...i10].filter((i11) => "email" in i11 ? !(0, s4.z)(i11.email, e11) : !("id" in i11) || i11.id !== e11));
    }, children: [(0, i.jsxs)(sQ.K, { pointerEvents: "none", color: (0, ey.W)("gray.300", "gray.600"), h: "100%", flexDirection: "column", children: [(0, i.jsx)(iB.f, { flex: 1 }), (0, i.jsx)(iB.f, { h: 10, py: 4, alignItems: "center", children: (0, i.jsx)(sK.f, { w: 10 }) })] }), (0, i.jsxs)(sJ.F, { ref: h2, "data-testid": "autocomplete-collaborators-input", cursor: eE2 ? "not-allowed" : void 0, disabled: eE2, w: "100%", paddingInlineStart: 5, wrapStyles: { px: 2 }, fontSize: "md", placeholder: er2 ? N.X._({ id: "0VQsQU" }) : N.X._({ id: "P8H57Z" }), transition: "width 1s ease-in-out", value: b2, onKeyDown: ({ key: e11 }) => {
      if (k2(false), "Backspace" === e11 && 0 === b2.length && L2.length > 0) return void F2((e12) => e12.slice(0, -1));
      if ("Backspace" === e11 && 0 === b2.length && M2.length > 0) {
        let e12 = M2.slice(-1).pop();
        e12 && m2.current?.removeItem("email" in e12 ? e12.email : e12.id);
      }
    }, onPaste: (e11) => {
      e11.preventDefault(), e11.stopPropagation();
      let i10 = e11.clipboardData.getData("Text");
      eb2((0, ni.f)(i10)), v2(""), y2([]);
    }, onChange: ({ target: e11 }) => {
      let { value: i10 } = e11;
      v2(i10), k2(false), i10 || y2([]);
    }, onClick: () => k2(false), onBlur: () => k2(false), children: [M2.map((e11, s10) => (0, i.jsx)(s6.b, { selectedCollaborator: e11, saveRoomForPermissionChooser: 0 === s10, handleRemoveClick: () => {
      m2.current?.removeItem(e11.email);
    } }, "id" in e11 ? e11.id : e11.email)), L2.map((e11, s10) => (0, i.jsx)(s6.X, { selectedGroup: e11, saveRoomForPermissionChooser: 0 === M2.length && 0 === s10, handleRemoveClick: () => F2((i10) => i10.filter(({ id: i11 }) => i11 !== e11.id)) }, e11.id))] }), (0, i.jsx)(sY.f, { children: (0, i.jsx)(sJ.V, { rootProps: { zIndex: "modalPopover" }, w: "100%", mt: 0, display: O2 ? "none" : void 0, "data-theme": eM2, children: ez2.map(eL2).concat(ed2.map((e11) => (0, i.jsx)(sJ.J, { "data-testid": `autocomplete-item-group-${e11.id}`, value: { groupId: e11.id, type: "group" }, getValue: (e12) => `group:${e12.groupId}`, label: e11.name, align: "center", _focus: { bg: eR2 }, children: (0, i.jsx)(s3.f, { group: e11 }) }, `group:${e11.id}`))).concat(eN2.map(eL2)).concat((0, i.jsx)(sJ.J, { value: { email: b2, type: "collaborator" }, align: "center", display: ex2 ? "flex" : "none", disabled: eu2, "data-testid": "autocomplete-item-creatable", _focus: { bg: eR2 }, children: (0, i.jsxs)(g.f, { alignItems: "flex-start", children: [(0, i.jsx)(sA.f, { bg: eP2, size: 8, children: (0, i.jsx)(P.f, { icon: R.m_ }) }), (0, i.jsxs)(u.f, { children: [(0, i.jsx)(s.f, { size: "md", children: b2 }), eu2 && (0, i.jsx)(s.f, { fontSize: "xs", color: eD2, whiteSpace: "normal", "data-testid": "guest-invites-restricted-message", children: (0, i.jsx)(n.O, { id: "MoTO5c", values: { workspaceName: ef2 } }) })] })] }) }, b2)) }) })] }), (0, i.jsx)(sq.A, { in: eh2, unmountOnExit: true, children: (0, i.jsx)(sQ.w, { w: "auto", justifyContent: "flex-end", pe: 1, children: (0, i.jsx)(s2.f, { file: e10, isDisabled: Z2, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], variant: "ghost", selected: S2, onClick: (e11) => _2(e11) }) }) })] }) }), (0, i.jsx)(ns, { overflowX: "hidden", me: -2, transition: "slow", animate: { maxWidth: eh2 && !o2 ? "200px" : "0px" }, children: (0, i.jsx)(D.f, { label: (0, i.jsx)(n.O, { id: "LHMpn_" }), "aria-label": N.X._({ id: "LHMpn_" }), isDisabled: !ej2, placement: "top", children: (0, i.jsx)(u.f, { children: (0, i.jsx)(p.f, { variant: "solid", onClick: eA2, isDisabled: !eg2 || ej2, isLoading: Z2, "data-testid": "add-selected-items", children: (0, i.jsx)(n.O, { id: "m16xKo" }) }) }) }) }), (0, i.jsx)(iG.f, { isDark: false, children: (0, i.jsx)(s5, { invitationCount: em2.length + L2.length, onDiscardClick: () => {
      K2(), I2.resolve(), A2(new s9.f());
    }, onSendInvitationsClick: () => {
      K2(), eA2();
    }, onClose: () => {
      K2(), I2.reject(), A2(new s9.f());
    }, isOpen: H2 }) })] });
  };
  var nt = e.i(96095);
  let nl = ({ file: e10, pageId: t2 }) => {
    let { hasPassword: o2, canSetPassword: d2 } = (0, i4.j)({ file: e10 }), c2 = (0, sn.f)("manage", e10), { isInOfflineMode: f2 } = (0, ss.f)(), u2 = (0, a.t)(), { openUpsellModal: v2 } = (0, sa.l)(), O2 = (0, Y.x)(e10), k2 = (0, en.I)(e10), [C2, y2] = (0, r.useState)(false), { passwordValue: I2, setPasswordValue: A2, storedPassword: E2, isSettingPassword: M2, setIsSettingPassword: z2, errorMessage: L2, clearError: F2, savePassword: T2, removePassword: G2, isLoading: W2, isGettingPassword: X2, isSavingPassword: U2, isRemovingPassword: B2 } = (0, i4.f)({ file: e10, pageId: t2, onPasswordSaved: () => y2(false) }), H2 = !O2 && !k2, V2 = !c2 || f2 || W2 || H2, K2 = (0, r.useCallback)(() => {
      u2((0, l.a)());
    }, [u2]), q2 = (0, r.useCallback)(() => {
      u2((0, l.y)({ file: e10, pageId: t2, panel: "sharing", subPanel: "share" }));
    }, [u2, e10, t2]), $2 = (0, r.useCallback)((e11) => {
      if (!d2) {
        e11.preventDefault(), v2({ onOpenCallback: K2, onCloseCallback: q2, segmentEvent: Z.o.GAMMA_PRO_UPSELL_SHARE_SETTINGS_SET_PASSWORD, upsellLocation: "shareSettingsSetPassword", targetFeature: "password_protected_docs" });
        return;
      }
      e11.target.checked && z2(true), !e11.target.checked && o2 && G2(), e11.target.checked || o2 || z2(false);
    }, [d2, o2, K2, q2, v2, G2, z2]);
    return (0, i.jsxs)(S.f, { spacing: 1, "data-testid": "link-password-control", children: [(0, i.jsxs)(g.f, { children: [(0, i.jsx)(P.f, { icon: R.wK, fontSize: "0.75rem" }), (0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(n.O, { id: "8ZsakT" }) }), H2 && (0, i.jsx)(D.f, { label: N.X._({ id: "PLSqsN" }), placement: "top", children: (0, i.jsx)(x.f, { fontSize: "xs", colorScheme: "gray", children: (0, i.jsx)(n.O, { id: "E_QGRL" }) }) }), !d2 && !H2 && (0, i.jsx)(sl.D, { product: "pro" }), (0, i.jsx)(w.f, {}), o2 && !V2 && (0, i.jsx)(p.f, { size: "xs", variant: "ghost", onClick: () => y2((e11) => !e11), "data-testid": "link-password-edit", children: C2 ? (0, i.jsx)(n.O, { id: "DPfwMq" }) : (0, i.jsx)(n.O, { id: "ePK91l" }) }), (0, i.jsx)(D.f, { label: H2 ? N.X._({ id: "PLSqsN" }) : "", isDisabled: !d2 || !V2, placement: "top", isFocusable: false, shouldWrapChildren: true, children: (0, i.jsx)(_.f, { size: "sm", me: 3, isChecked: o2 || M2, disabled: d2 && V2, onChange: $2 }) })] }), (0, i.jsx)(j.f, { in: c2 && !f2 && (M2 && !o2 || C2), children: (0, i.jsxs)(m.K, { isInvalid: !!L2, isDisabled: V2, pt: 1, pb: 2, children: [(0, i.jsx)(g.f, { children: X2 || B2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(nt.f, { height: "2.5em", width: "79%", borderRadius: "md" }), (0, i.jsx)(nt.f, { height: "2.5em", width: "20%", borderRadius: "md" })] }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(b.f, { id: "link-password", type: "text", size: "sm", value: I2, onChange: (e11) => A2(e11.currentTarget.value), onKeyUp: (e11) => {
      "Enter" === e11.key && T2(), L2 && I2.length >= 4 && I2.length <= 64 && F2();
    }, width: "50%", placeholder: N.X._({ id: "f7sXvi" }), flexGrow: 1 }), I2 && I2 !== E2 && !U2 && (0, i.jsx)(p.f, { size: "sm", variant: "ghost", onClick: (e11) => {
      e11.preventDefault(), A2(E2 ?? "");
    }, children: (0, i.jsx)(n.O, { id: "dEgA5A" }) }), (0, i.jsx)(p.f, { size: "sm", isDisabled: I2 === E2, variant: "plain", onClick: T2, isLoading: U2, children: (0, i.jsx)(n.O, { id: "tfDRzk" }) })] }) }), (0, i.jsx)(j.f, { in: "" !== L2, children: (0, i.jsx)(h.f, { children: L2 }) })] }) })] });
  };
  var na = e.i(673707);
  let no = () => {
    let e10 = sM();
    return { view: { subtitle: N.X._({ id: "ihPQra" }), tooltip: e10 }, comment: { subtitle: N.X._({ id: "qPZYdC" }), tooltip: N.X._({ id: "3Y1utf", values: { dontNeedAnAccount: e10 } }) }, edit: { subtitle: N.X._({ id: "TVFcVE" }), tooltip: N.X._({ id: "4wnQPV", values: { dontNeedAnAccount: e10 } }) } };
  }, nd = (e10, i10) => {
    let s10, n2;
    if (e10.permission !== i10.permission) {
      if ("manage" === e10.permission) return -1;
      if ("manage" === i10.permission) return 1;
    }
    return s10 = "collaborator" === e10.type ? e10.user.displayName || "" : "invitation" === e10.type ? e10.email : "", n2 = "collaborator" === i10.type ? i10.user.displayName || "" : "invitation" === i10.type ? i10.email : "", s10.localeCompare(n2, void 0, { sensitivity: "base", numeric: true });
  }, nc = ({ cue: e10, children: s10 }) => e10 ? (0, i.jsxs)(g.f, { spacing: 2, role: "group", children: [(0, i.jsx)(u.f, { opacity: 0, transition: "opacity 0.12s", _groupHover: { opacity: 1 }, _groupFocusWithin: { opacity: 1 }, maxW: "16em", minW: 0, children: e10 }), s10] }) : (0, i.jsx)(i.Fragment, { children: s10 });
  e.s(["f", 0, ({ isPasswordSupported: e10 = true, onOpenFolderSharing: t2, onOpenGroupMembers: d2 }) => {
    let f2 = (0, a.g)(l.V), [x2] = (0, e_.Cm)(), p2 = (0, ew.f)(), [j2, m2] = (0, r.useState)(null), [h2] = (0, e_.Vv)(), { isInOfflineMode: g2 } = (0, ss.f)(), { user: b2 } = (0, i_.G)(), { hasPassword: v2, hidePassword: O2 } = (0, i4.j)({ file: f2 }), k2 = (0, sn.f)("manage", f2), C2 = (0, sB.T)(f2), y2 = N.X._({ id: "2JK0kO", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }), w2 = (0, en.J)(f2), _2 = f2?.workspaceAccess || sT._.NoAccess, I2 = (0, r.useMemo)(() => (f2?.collaborators ?? []).map((e11) => ({ type: "collaborator", ...e11 })), [f2?.collaborators]), A2 = (0, r.useMemo)(() => f2 ? (0, sH.U)(f2) : null, [f2]), E2 = (0, r.useMemo)(() => f2 ? (0, sH.I)(f2, { viewerId: b2?.id ?? null }) : null, [f2, b2?.id]), M2 = (0, H.S)("groups"), z2 = (0, Y.m)("groups", f2?.workspace), L2 = (0, r.useMemo)(() => M2 && f2 ? (0, sH.$)(f2) : [], [f2, M2]), F2 = (0, r.useMemo)(() => L2.map((e11) => e11.groupId), [L2]), T2 = A2 ? A2.effective ?? sT._.NoAccess : _2, G2 = A2 ? null !== A2.effective : w2, W2 = (0, r.useMemo)(() => (f2?.invitations ?? []).map((e11) => ({ type: "invitation", ...e11 })), [f2?.invitations]), X2 = (0, en.l)(f2), { isPreexisting: U2, isAccessLinkDisabledByWorkspace: B2, isAccessLinkHidden: V2 } = (0, sL.f)(f2), K2 = (0, Y.E)(f2), q2 = (0, eU.X)(), $2 = false === K2 && !q2, J2 = $2 && w2, Z2 = (0, sE.f)(() => (0, sF.g)(_2), [_2]), ee2 = (0, sE.f)(() => (0, sF.G)(_2), [_2]), ei2 = (0, r.useMemo)(() => [...I2, ...W2].sort(nd), [I2, W2]), es2 = (0, sE.f)(no), er2 = X2?.permission ?? sT._.NoAccess, et2 = (0, sE.f)(() => (0, sF.H)(er2), [er2]), el2 = (0, sE.f)(() => (0, sF.t)(er2), [er2]), ea2 = I2.filter((e11) => e11.permission === eI.LF.Manage).length + W2.filter((e11) => e11.permission === eI.LF.Manage).length, eo2 = I2.filter((e11) => e11.permission === eI.LF.Manage && !e11.guest).length, ed2 = A2?.effective === eI.LF.Manage, ec2 = f2?.workspace?.id, ef2 = f2?.workspace?.name, { addCollaborators: ex2, removeCollaborators: eu2, loading: ep2 } = (0, i4.b)(), { setGroupPermissions: ej2, removeGroup: em2, loading: eh2 } = (0, i4.c)();
    if (!b2 || !ec2 || !f2) return null;
    let eg2 = (e11) => p2({ title: N.X._({ id: "EZfG6t" }), description: e11 instanceof Error ? e11.message : void 0, status: "error", duration: 5e3, isClosable: true, position: "top" }), eb2 = (e11) => p2({ title: (0, sU.B)(), description: (0, sU.$)(e11), status: "error", duration: 5e3, isClosable: true, position: "top" }), ev2 = (e11) => {
      ex2(f2, [e11]).catch(eb2);
    }, eO2 = (e11) => eu2(f2, [e11]).catch(eb2), ek2 = (e11) => (0, sH.k)({ permission: e11.permission, guest: !!e11.guest, managerCount: ea2, workspaceManagerCount: eo2, workspaceHasFullAccess: ed2 }), eC2 = (e11) => x2({ variables: { id: f2.id, access: e11 } }), ey2 = (e11, i10) => {
      e11.folderGrant && i10 === e11.folderGrant.permission ? eO2({ userId: e11.collaborator.user.id }) : ev2({ id: e11.collaborator.user.id, permission: i10 });
    }, eS2 = (e11) => {
      null !== e11 && A2?.folderGrant?.permission === e11 ? eC2(null) : eC2(e11);
    }, eA2 = !!E2?.some((e11) => ("collaborator" === e11.kind && e11.collaborator.user.id === b2.id || "folderOnly" === e11.kind && e11.subjectId === b2.id) && e11.effectivePermission === eI.LF.Manage), eE2 = [...(E2 ?? []).filter((e11) => (0, sH.J)(e11) === b2.id), ...L2, ...(E2 ?? []).filter((e11) => (0, sH.J)(e11) !== b2.id)];
    return (0, i.jsxs)(S.f, { children: [(0, i.jsx)(D.f, { isDisabled: k2, label: y2, placement: "top", children: (0, i.jsx)(u.f, { children: (0, i.jsx)(nr, { file: f2, user: b2, includeGroups: M2 && z2, excludedGroupIds: F2, isDisabled: !k2 }) }) }), k2 ? (0, i.jsx)(sV.a, { file: f2, isDisabled: g2 }) : (0, i.jsx)(iB.f, { justify: "flex-end", children: (0, i.jsx)(na.s, { file: f2, currentPermission: C2, source: "sharePanel" }) }), U2 && k2 && (0, i.jsxs)(o.f, { status: "warning", borderRadius: "md", mb: 2, children: [(0, i.jsx)(c.f, {}), (0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(n.O, { id: "EaeTcO", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) })] }), !V2 && (0, i.jsx)(sG.f, { folderPermissionsLayout: true, title: (0, i.jsxs)(i.Fragment, { children: [v2 ? (0, i.jsx)(n.O, { id: "gbBlJ4" }) : (0, i.jsx)(n.O, { id: "qZu20V" }), (0, i.jsx)(D.f, { label: X2?.permission ? es2[X2.permission].tooltip : sM(), placement: "top", "aria-label": N.X._({ id: "0gB_Jh" }), children: (0, i.jsx)(u.f, { as: "span", color: "gray.500", ms: 2, fontSize: "sm", "data-testid": "link-row-info-icon", children: (0, i.jsx)(P.f, { icon: R.Yy }) }) })] }), subtitle: B2 ? N.X._({ id: "UeF2qe" }) : void 0, img: (0, i.jsx)(sW.f, { icon: v2 ? R.wK : R.dl, showDisabled: !X2?.permission }), isDisabled: !k2 || g2 || B2, tooltipText: k2 ? void 0 : y2, disabledText: sT.b[X2?.permission ?? sT._.NoAccess].title(), permissionsControl: (0, i.jsx)(s2.f, { file: f2, selected: X2?.permission ?? sT._.NoAccess, options: [eI.LF.Edit, eI.LF.Comment, eI.LF.View, sT._.NoAccess], disabledOptions: [...U2 ? et2 : [], { permission: sT._.NoAccess, reason: N.X._({ id: "oW3s50" }), disableIf: v2 }], warningOptions: U2 ? el2 : [], footerMessage: U2 ? (0, i.jsxs)(o.f, { status: "warning", children: [(0, i.jsx)(c.f, { w: "1.1em", h: "1.1em", alignSelf: "center" }), (0, i.jsx)(n.O, { id: "02g-Eh" })] }) : void 0, onClick: (e11) => {
      let i10 = e11 === sT._.NoAccess ? null : e11;
      h2({ variables: { id: f2.id, access: i10 } });
    } }) }), k2 && !(O2 || !e10) && (!!X2?.permission || v2) && (0, i.jsx)(u.f, { ps: 12, "data-testid": "link-password-subrow", children: (0, i.jsx)(nl, { file: f2, pageId: f2.mainPageId }) }), (0, i.jsx)(e3.f, {}), J2 && k2 && (0, i.jsxs)(o.f, { status: "warning", borderRadius: "md", mb: 2, children: [(0, i.jsx)(c.f, {}), (0, i.jsx)(s.f, { fontSize: "sm", children: (0, i.jsx)(n.O, { id: "_qjBkw", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) })] }), (0, i.jsx)(sG.f, { title: (0, i.jsx)(n.O, { id: "wtxjAY" }), folderPermissionsLayout: true, subtitle: $2 ? N.X._({ id: "xQ4akB" }) : G2 ? ef2 ? N.X._({ id: "U1Ggla", values: { workspaceName: ef2 } }) : N.X._({ id: "X_l25Q" }) : "", img: (0, i.jsx)(sW.f, { icon: R.a, showDisabled: !G2 }), isDisabled: !k2 || g2 || $2 && !J2, tooltipText: k2 ? void 0 : y2, disabledText: sT.b[T2].title(), permissionsControl: (0, i.jsx)(nc, { cue: A2?.boundByFolder && A2.folderGrant ? (0, i.jsx)(sD, { folder: A2.folderGrant.folder, onFolderClick: t2 }) : null, children: (0, i.jsx)(s2.f, { file: f2, inheritedPermission: A2?.folderGrant?.permission, selected: T2, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View, sT._.NoAccess], disabledOptions: [...J2 ? Z2 : [], ...A2?.folderGrant ? (0, sF.O)(A2.folderGrant.permission, A2.folderGrant.folder?.name ?? null) : [], ...ed2 && 0 === eo2 ? (0, sF.Z)(eI.LF.Manage, N.X._({ id: "jqUB09" })) : []], warningOptions: J2 ? ee2 : [], footerMessage: J2 ? (0, i.jsxs)(o.f, { status: "warning", children: [(0, i.jsx)(c.f, { w: "1.1em", h: "1.1em", alignSelf: "center" }), (0, i.jsx)(n.O, { id: "eKi5rx" })] }) : void 0, onClick: (e11) => {
      let i10 = e11 === sT._.NoAccess ? null : e11;
      A2?.effective !== eI.LF.Manage || i10 === eI.LF.Manage || A2.folderGrant?.permission === eI.LF.Manage || eA2 ? eS2(i10) : m2({ target: "workspace", access: i10 });
    } }) }) }), (0, i.jsx)(e3.f, {}), eE2.map((e11) => {
      if ("group" === e11.kind) {
        let s11, n2, r2, l2;
        return s11 = e11.group?.name ?? N.X._({ id: "AwyeUn" }), n2 = e11.folderGrant?.folder?.name ?? null, r2 = !k2 || g2, l2 = e11.group && d2 ? () => d2(e11.groupId) : void 0, (0, i.jsx)(sG.f, { testId: `group-${e11.groupId}`, folderPermissionsLayout: true, title: s11, onTitleClick: l2, titleAction: l2 ? (0, i.jsx)(sz, { onClick: l2 }) : void 0, subtitle: e11.group ? N.X._({ id: "pkIIls", values: { 0: e11.group.memberCount ?? 0 } }) : N.X._({ id: "L8fEEm" }), img: (0, i.jsx)(sW.f, { icon: sR.X }), isDisabled: r2, tooltipText: k2 ? void 0 : y2, disabledText: sT.b[e11.effectivePermission].title(), permissionsControl: (0, i.jsx)(nc, { cue: e11.boundByFolder && e11.folderGrant ? (0, i.jsx)(sD, { folder: e11.folderGrant.folder, onFolderClick: t2 }) : null, children: (0, i.jsx)(s2.f, { file: f2, inheritedPermission: e11.folderGrant?.permission, isDisabled: r2, selected: e11.effectivePermission, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], disabledOptions: e11.folderGrant ? (0, sF.M)(e11.folderGrant.permission, n2, s11) : [], removeDisabledReason: e11.folderGrant ? (0, sF.a)(n2, s11) : void 0, onClick: (i10) => {
          eh2 || i10 === e11.effectivePermission || ej2(f2, [e11.groupId], i10).catch(eg2);
        }, onRemove: e11.folderGrant ? void 0 : () => {
          eh2 || em2(f2, e11.groupId).catch(eg2);
        } }) }) }, e11.groupId);
      }
      if ("collaborator" === e11.kind) {
        let s11 = e11.collaborator, n2 = s11.user, r2 = ek2(s11), l2 = !k2 || g2 || !!r2;
        return (0, i.jsx)(sG.f, { testId: n2.email ?? n2.id, folderPermissionsLayout: true, title: `${n2.displayName} ${n2.id === b2.id ? N.X._({ id: "dDUgzP" }) : ""}`, img: (0, i.jsx)(sI.E, { name: n2.displayName, src: n2.profileImageUrl, size: "sm" }), subtitle: n2.email, isDisabled: l2, disabledText: sT.b[e11.effectivePermission].title(), tooltipText: k2 ? r2 ? (0, sU.R)(r2) : void 0 : y2, workspaceGuestInvite: !l2 && s11.guest ? (0, i.jsx)(sX.f, { name: n2.displayName, workspaceName: f2.workspace?.name, workspaceId: ec2, email: s11.user.email }) : void 0, permissionsSubnote: e11.existingAccess ? (0, i.jsx)(sP, { children: (0, sU.m)(e11.existingAccess) }) : void 0, permissionsControl: (0, i.jsx)(nc, { cue: e11.boundByFolder && e11.folderGrant ? (0, i.jsx)(sD, { folder: e11.folderGrant.folder, onFolderClick: t2 }) : null, children: (0, i.jsx)(s2.f, { file: f2, inheritedPermission: e11.folderGrant?.permission, isDisabled: l2, selected: e11.effectivePermission, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], disabledOptions: [...s11.guest && 0 === eo2 ? [{ permission: eI.LF.Manage, reason: N.X._({ id: "LHMpn_" }) }] : [], ...e11.folderGrant ? (0, sF.M)(e11.folderGrant.permission, e11.folderGrant.folder?.name ?? null, n2.displayName ?? n2.email ?? N.X._({ id: "N1MXku" })) : []], warningOptions: e11.existingAccess ? (0, sF.q)(e11.existingAccess) : [], onClick: (i10) => {
          if (!ep2) {
            if (n2.id === b2.id && s11.permission === eI.LF.Manage && i10 !== eI.LF.Manage && (s11.guest || A2?.effective !== eI.LF.Manage) && e11.folderGrant?.permission !== eI.LF.Manage) return void m2({ target: "ownRow", permission: i10 });
            ey2(e11, i10);
          }
        }, removeDisabledReason: e11.folderGrant ? (0, sF.a)(e11.folderGrant.folder?.name ?? null, n2.displayName ?? n2.email ?? N.X._({ id: "N1MXku" })) : void 0, onRemove: e11.folderGrant ? void 0 : () => {
          if (ep2) return;
          if (n2.id === b2.id && s11.permission === eI.LF.Manage && (s11.guest || A2?.effective !== eI.LF.Manage)) return void m2({ target: "ownRow", permission: null });
          let e12 = (0, sH.c)(f2, n2.id);
          eu2(f2, [{ userId: n2.id }]).then(() => {
            e12 && p2({ title: (0, sU.P)(n2.displayName ?? n2.email ?? N.X._({ id: "N1MXku" }), e12), status: "info", duration: 7e3, isClosable: true, position: "top" });
          }, eb2);
        } }) }) }, n2.id);
      }
      if ("folderOnly" === e11.kind) {
        let s11 = e11.user, n2 = !k2 || g2;
        return (0, i.jsx)(sG.f, { testId: s11?.email ?? e11.subjectId, folderPermissionsLayout: true, title: `${s11?.displayName ?? N.X._({ id: "OvoEq7" })} ${e11.subjectId === b2.id ? N.X._({ id: "dDUgzP" }) : ""}`, img: (0, i.jsx)(sI.E, { name: s11?.displayName, src: s11?.profileImageUrl, size: "sm" }), subtitle: s11?.email, isDisabled: n2, tooltipText: k2 ? void 0 : y2, disabledText: sT.b[e11.effectivePermission].title(), permissionsSubnote: e11.existingAccess ? (0, i.jsx)(sP, { children: (0, sU.m)(e11.existingAccess) }) : void 0, permissionsControl: (0, i.jsx)(nc, { cue: (0, i.jsx)(sD, { folder: e11.folderGrant.folder, onFolderClick: t2 }), children: (0, i.jsx)(s2.f, { file: f2, isDisabled: n2, selected: e11.effectivePermission, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], disabledOptions: (0, sF.M)(e11.folderGrant.permission, e11.folderGrant.folder?.name ?? null, s11?.displayName ?? N.X._({ id: "N1MXku" })), removeDisabledReason: (0, sF.a)(e11.folderGrant.folder?.name ?? null, s11?.displayName ?? N.X._({ id: "N1MXku" })), warningOptions: e11.existingAccess ? (0, sF.q)(e11.existingAccess) : [], onClick: (i10) => {
          ep2 || i10 !== e11.folderGrant.permission && ev2({ id: e11.subjectId, permission: i10, displayName: s11?.displayName, email: s11?.email, profileImageUrl: s11?.profileImageUrl });
        } }) }) }, e11.subjectId);
      }
      let s10 = e11.invitation;
      return (0, i.jsx)(sG.f, { testId: s10.email, folderPermissionsLayout: true, title: s10.email, subtitle: N.X._({ id: "MActeE" }), img: (0, i.jsx)(sA.f, { bg: "blue.50", size: 8, children: (0, i.jsx)(P.f, { icon: R.m_, size: "sm" }) }), isDisabled: !k2 || g2, tooltipText: k2 ? void 0 : y2, disabledText: sT.b[s10.permission].title(), permissionsControl: (0, i.jsx)(s2.f, { file: f2, selected: s10.permission, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], disabledOptions: [...0 === eo2 ? [{ permission: eI.LF.Manage, reason: N.X._({ id: "LHMpn_" }) }] : []], onClick: (e12) => {
        ep2 || ev2({ email: s10.email, permission: e12 });
      }, onRemove: () => {
        ep2 || eO2({ email: s10.email });
      } }) }, s10.email);
    }), !E2 && ei2.map((e11) => {
      let s10 = "collaborator" === e11.type ? ek2(e11) : (0, sH.k)({ permission: e11.permission, guest: true, managerCount: ea2, workspaceManagerCount: eo2, workspaceHasFullAccess: ed2 }), n2 = !k2 || g2 || !!s10, r2 = k2 ? s10 ? (0, sU.R)(s10) : void 0 : y2, t3 = sT.b[e11.permission].title();
      if ("collaborator" === e11.type) {
        let s11 = e11.user;
        return (0, i.jsx)(sG.f, { testId: s11.email ?? s11.id, title: `${s11.displayName} ${s11.id === b2.id ? N.X._({ id: "dDUgzP" }) : ""}`, img: (0, i.jsx)(sI.E, { name: s11.displayName, src: s11.profileImageUrl, size: "sm" }), subtitle: s11.email, isDisabled: n2, disabledText: t3, tooltipText: r2, workspaceGuestInvite: !n2 && e11.guest ? (0, i.jsx)(sX.f, { name: s11.displayName, workspaceName: f2.workspace?.name, workspaceId: ec2, email: e11.user.email }) : void 0, permissionsControl: (0, i.jsx)(s2.f, { file: f2, isDisabled: n2, selected: e11.permission, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], disabledOptions: [...e11.guest && 0 === eo2 ? [{ permission: eI.LF.Manage, reason: N.X._({ id: "LHMpn_" }) }] : []], onClick: (i10) => {
          ep2 || ev2({ id: e11.user.id, permission: i10 });
        }, onRemove: () => {
          ep2 || eO2({ userId: e11.user.id });
        } }) }, s11.id);
      }
      return "invitation" === e11.type ? (0, i.jsx)(sG.f, { testId: e11.email, title: e11.email, subtitle: N.X._({ id: "MActeE" }), img: (0, i.jsx)(sA.f, { bg: "blue.50", size: 8, children: (0, i.jsx)(P.f, { icon: R.m_, size: "sm" }) }), isDisabled: n2, disabledText: t3, permissionsControl: (0, i.jsx)(s2.f, { file: f2, selected: e11.permission, options: [eI.LF.Manage, eI.LF.Edit, eI.LF.Comment, eI.LF.View], disabledOptions: [...0 === eo2 ? [{ permission: eI.LF.Manage, reason: N.X._({ id: "LHMpn_" }) }] : []], onClick: (i10) => {
        ep2 || ev2({ email: e11.email, permission: i10 });
      }, onRemove: () => {
        ep2 || eO2({ email: e11.email });
      } }) }, e11.email) : null;
    }), (0, i.jsx)(sN.f, { isOpen: null !== j2, onClose: () => m2(null), isLoading: ep2, onConfirm: () => {
      if (m2(null), !j2) return;
      if ("workspace" === j2.target) return void eS2(j2.access);
      if (j2.permission) {
        let e12 = E2?.find((e13) => "collaborator" === e13.kind && e13.collaborator.user.id === b2.id);
        e12 && "collaborator" === e12.kind ? ey2(e12, j2.permission) : ev2({ id: b2.id, permission: j2.permission });
        return;
      }
      let e11 = (0, sH.c)(f2, b2.id);
      eu2(f2, [{ userId: b2.id }]).then(() => {
        e11 && p2({ title: (0, sU.P)(N.X._({ id: "kWJmRL" }), e11), status: "info", duration: 7e3, isClosable: true, position: "top" });
      }, eb2);
    }, confirmTestId: "confirm-self-demotion", children: (0, i.jsx)(n.O, { id: "KcnhL-", values: { GAMMA_ARTIFACT_PROPER_NOUN: Q.rS } }) })] });
  }], 717381);
  var nf = e.i(514791), nx = e.i(81167), nu = e.i(510126), np = e.i(819197);
  e.i(47061);
  var nj = e.i(516188), nm = e.i(379575), nh = e.i(261234);
  e.i(989619);
  let ng = ({ pageTitle: e10, pageDescription: r2, screenshotUrl: t2, isInOfflineMode: l2, isSiteOn: a2, hideGammaBranding: o2 = false }) => {
    let { bg: d2 } = (0, i4.k)(), c2 = (0, ey.W)("gray.200", "gray.600"), f2 = (0, nh.W)(e10, o2), x2 = (0, nh.h)(r2, o2);
    return (0, i.jsxs)(S.f, { p: 4, pt: 3, bg: d2, borderRadius: "md", direction: "row", spacing: 3, children: [(0, i.jsxs)(S.f, { spacing: 2, flex: 1, children: [(0, i.jsx)(s.f, { size: "sm", children: (0, i.jsx)(n.O, { id: "h8sMnd" }) }), (0, i.jsx)(nb, { title: f2, description: x2, screenshotUrl: t2, isOffline: l2 })] }), a2 && (0, i.jsxs)(S.f, { spacing: 2, flex: 1, ps: 3, pt: void 0, borderStart: "1px solid", borderTop: void 0, borderColor: c2, children: [(0, i.jsx)(s.f, { size: "sm", children: (0, i.jsx)(n.O, { id: "d3xOlk" }) }), (0, i.jsx)(nv, { title: f2, description: x2, screenshotUrl: t2, isOffline: l2 }), (0, i.jsx)(s.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(n.O, { id: "Ubf8D8" }) })] })] });
  }, nb = ({ title: e10, description: n2, screenshotUrl: r2, isOffline: t2 }) => {
    let l2 = (0, ey.W)("gray.200", "gray.600");
    return (0, i.jsxs)(u.f, { cursor: "not-allowed", bg: "white", border: "1px solid", borderColor: l2, borderRadius: "md", overflow: "hidden", children: [(0, i.jsx)(nf.f, { ratio: 1200 / 630, bg: "gray.300", borderBottom: "1px solid", borderColor: "gray.200", children: (0, i.jsx)(u.f, { bgColor: "gray.200", bgImage: `url(${r2})`, backgroundSize: "cover", position: "relative", children: t2 && (0, i.jsx)(P.f, { icon: R.NE, size: "lg" }) }) }), (0, i.jsxs)(S.f, { px: 4, py: 3, spacing: 1, children: [(0, i.jsx)(s.f, { color: "gray.700", fontSize: "md", fontWeight: "bold", noOfLines: 2, children: e10 }), (0, i.jsx)(s.f, { color: "gray.700", fontSize: "xs", noOfLines: 2, children: n2 })] })] });
  }, nv = ({ title: e10, description: n2 }) => (0, i.jsxs)(S.f, { cursor: "not-allowed", bg: "white", border: "1px solid", borderColor: "gray.200", borderRadius: "md", overflow: "hidden", px: 4, py: 3, spacing: 1, pos: "relative", children: [(0, i.jsx)(s.f, { color: "blue.600", fontSize: "lg", lineHeight: 1.3, noOfLines: 2, children: e10 }), (0, i.jsx)(s.f, { color: "gray.600", fontSize: "sm", noOfLines: 3, children: n2 })] }), nO = ({ file: e10, page: t2, disabled: l2 }) => {
    let [a2, { loading: o2 }] = (0, e_._4)(), [d2, c2] = (0, r.useState)(t2.path ?? "/"), [f2, x2] = (0, r.useState)(t2.pathEdited ?? false), j2 = t2.id === e10.mainPageId, v2 = (0, r.useCallback)((e11) => {
      let i10 = [...e11].at(-1)?.toLocaleLowerCase(), s10 = (0, st.y)(e11);
      void 0 === i10 || s10.endsWith(i10) || (s10 += i10), c2(s10.slice(1));
    }, [c2]);
    (0, r.useEffect)(() => {
      v2(t2.path ?? "");
    }, [t2.path, v2]), (0, r.useEffect)(() => {
      x2(t2.pathEdited ?? false);
    }, [t2.pathEdited]);
    let [O2, k2] = (0, r.useMemo)(() => [(0, st.o)({ docId: t2.id, path: d2, pages: e10.pages }), (0, st.b)({ docId: t2.id, path: d2, pages: e10.pages })], [d2, t2.id, e10.pages]), C2 = `/${d2}` !== k2, y2 = f2 && !C2 && (0, st.y)(d2) !== t2.path, _2 = (e11 = d2, i10 = true) => {
      o2 || l2 || a2({ variables: { id: t2.id, path: e11, pathEdited: i10 } });
    };
    return (0, i.jsxs)(S.f, { children: [(0, i.jsx)(S.f, { direction: "row", children: (0, i.jsx)(s.f, { children: (0, i.jsx)(n.O, { id: "dq8-qI" }) }) }), (0, i.jsx)(w.f, {}), (0, i.jsx)(S.f, { spacing: 2, children: (0, i.jsx)(np.f, { disabled: l2 || o2 || j2 && f2, isChecked: !f2, onChange: (i10) => {
      let s10 = !i10.target.checked;
      _2(s10 ? t2.path : (0, st.b)({ docId: t2.id, path: t2.title, pages: e10.pages }), s10), x2(s10);
    }, children: (0, i.jsx)(n.O, { id: "qo3L1h" }) }) }), (0, i.jsx)(S.f, { spacing: 2, children: (0, i.jsx)(g.f, { spacing: 1, children: (0, i.jsxs)(m.K, { as: "fieldset", isInvalid: C2, children: [(0, i.jsx)(g.f, { children: (0, i.jsxs)(s$.H, { children: [(0, i.jsx)(nx.u, { children: "/" }), (0, i.jsx)(b.f, { isDisabled: l2 || !f2, flex: 2, value: d2, maxLength: iJ.r, onKeyDown: (e11) => {
      "Enter" === e11.key && (e11.preventDefault(), _2());
    }, onChange: (e11) => {
      v2(e11.target.value);
    } }), (0, i.jsx)(nu.H, { in: y2, unmountOnExit: true, children: (0, i.jsx)(u.f, { ms: 2, children: (0, i.jsxs)(ev.f, { w: "100%", children: [(0, i.jsx)(p.f, { variant: "solid", isLoading: o2, isDisabled: C2, onClick: () => _2(), children: (0, i.jsx)(n.O, { id: "tfDRzk" }) }), (0, i.jsx)(p.f, { onClick: () => {
      v2(t2.path ?? "");
    }, isDisabled: o2, children: (0, i.jsx)(n.O, { id: "dEgA5A" }) })] }) }) })] }) }), C2 ? (0, i.jsx)(h.f, { justifyContent: "flex-end", alignItems: "flex-start", children: (0, i.jsx)(s.f, { fontSize: "xs", children: (0, i.jsx)(n.O, { id: "X6Bpzk", values: { suggested: k2 }, components: { 0: (0, i.jsx)(ie.f, { textDecoration: "underline", onClick: () => {
      v2(k2);
    } }) } }) }) }) : (0, i.jsx)(S.f, { spacing: 2, children: false })] }) }) })] });
  };
  e.s(["f", 0, ({ editorCtx: e10 }) => {
    let s10 = (0, a.g)(l.$), t2 = (0, a.g)(l.V), o2 = (0, a.g)(i2.K), [d2, c2] = (0, r.useState)(false), f2 = (0, Y.r)(t2?.workspace), [x2, u2] = (0, r.useState)(() => s10?.title || ""), [p2, j2] = (0, r.useState)(() => s10?.description || ""), { isInOfflineMode: h2 } = (0, ss.f)(), v2 = (0, nj.f)({ editorCtx: e10, page: s10, useFileWording: t2?.pages.length === 1 }), [O2] = (0, nm.f)(v2), [k2] = (0, e_._u)(), C2 = (0, r.useCallback)((e11) => s10 ? O2(s10, e11) : void console.error("Tried to save title without page"), [O2, s10]);
    (0, r.useEffect)(() => {
      u2(s10?.title ?? ""), j2(s10?.description ?? "");
    }, [s10?.id]);
    let y2 = (0, sf.C)(C2, 500), w2 = (0, r.useCallback)((e11) => {
      s10 ? k2({ variables: { id: s10.id, description: e11.trim() } }) : console.error("Tried to save description without page");
    }, [s10, k2]), _2 = (0, sf.C)(w2, 300);
    return s10 && t2 ? (0, i.jsxs)(S.f, { spacing: 4, children: [!(0, st.g)(t2) && (0, i.jsxs)(m.K, { children: [(0, i.jsxs)(g.f, { justifyContent: "center", children: [(0, i.jsx)(iv.f, { flex: "1", children: (0, i.jsx)(n.O, { id: "MHrjPM" }) }), (0, i.jsx)(si.f, { length: x2.length || 0, idealLength: iJ.R, maxLength: iJ.D })] }), (0, i.jsx)(b.f, { value: x2, placeholder: N.X._({ id: "bTzMt5" }), maxLength: iJ.D, onBlur: async (e11) => {
      if (e11.target.value) return;
      c2(true);
      let i10 = await C2("");
      c2(false), u2(i10?.data?.updatePage.title ?? "");
    }, onKeyDown: (e11) => {
      "Enter" === e11.key && C2(x2);
    }, onChange: (e11) => {
      let i10 = e11.target.value;
      u2(i10), i10 && y2(i10);
    }, isDisabled: h2 || d2, "data-title-input": true })] }), (0, i.jsxs)(m.K, { children: [(0, i.jsxs)(g.f, { justifyContent: "center", children: [(0, i.jsx)(iv.f, { flex: "1", pt: 0, children: (0, i.jsx)(n.O, { id: "Nu4oKW" }) }), (0, i.jsx)(si.f, { length: p2.length || 0, idealLength: iJ.O, maxLength: iJ.W })] }), (0, i.jsx)(eC.f, { rows: 4, value: p2, placeholder: N.X._({ id: "2VBqT4" }), onChange: (e11) => {
      let i10 = e11.target.value.replace(/\s+$/, " ").slice(0, iJ.W);
      j2(i10), i10.trim() !== p2.trim() && _2(i10);
    }, isDisabled: h2 })] }), o2 && s10 && t2 && (0, i.jsx)(nO, { page: s10, file: t2, disabled: h2 }), (0, i.jsx)(ng, { pageTitle: (0, st.g)(t2) ? t2.title ?? "" : s10.title, pageDescription: p2, screenshotUrl: s10.previewUrl, isInOfflineMode: h2, isSiteOn: o2, hideGammaBranding: f2 })] }) : null;
  }], 663012);
  var nk = e.i(98926), nC = e.i(41158), ny = eI, nw = e.i(962835);
  let nS = (e10) => "user" === e10.kind ? `user:${e10.user.id}` : `group:${e10.group.id}`, n_ = ({ workspaceId: e10, excludedUserIds: t2, includeGroups: l2 = false, excludedGroupIds: a2 = [], permissionOptions: o2, defaultPermission: d2, onAdd: c2, isSaving: f2 = false, isDisabled: x2 = false, testId: j2 = "collaborator-search", descriptions: m2, placeholder: h2 }) => {
    let b2 = (0, ew.f)(), v2 = (0, r.useRef)(void 0), [O2, k2] = (0, r.useState)(""), [C2, y2] = (0, r.useState)(d2), [w2, _2] = (0, r.useState)([]), [I2, A2] = (0, r.useState)(false), [E2, M2] = (0, r.useState)(false), R2 = (0, ey.W)("blue.50", "whiteAlpha.100"), { data: P2, previousData: D2, loading: z2 } = (0, e_.Rl)({ variables: { query: O2, workspaceId: e10 }, skip: x2 }), L2 = (0, r.useMemo)(() => new Set(w2.map(nS)), [w2]), F2 = (0, r.useMemo)(() => [...a2, ...w2.flatMap((e11) => "group" === e11.kind ? [e11.group.id] : [])], [a2, w2]), { groups: T2, previousGroups: G2, loading: W2 } = (0, s3.i)({ query: O2, workspaceId: e10, excludedGroupIds: F2, skip: x2 || !l2 }), X2 = z2 || W2, U2 = X2 ? D2 : P2, B2 = X2 ? G2 : T2, H2 = (0, r.useMemo)(() => {
      let e11 = new Set(t2);
      return (U2?.search ?? []).filter((e12) => "User" === e12.__typename && !e12.workspaceGuest).filter((i10) => !e11.has(i10.id) && !L2.has(`user:${i10.id}`));
    }, [U2, t2, L2]), V2 = w2.length > 0, K2 = f2 || I2, q2 = x2 || K2, $2 = (e11) => _2((i10) => i10.filter((i11) => nS(i11) !== e11)), Q2 = async () => {
      if (0 !== w2.length) {
        A2(true);
        try {
          await c2({ users: w2.flatMap((e11) => "user" === e11.kind ? [e11.user] : []), groups: w2.flatMap((e11) => "group" === e11.kind ? [e11.group] : []) }, C2), _2([]), k2(""), v2.current?.resetItems(false), M2(true);
        } catch (e11) {
          b2({ title: l2 ? N.X._({ id: "qMXRKA" }) : N.X._({ id: "01RY--" }), description: e11 instanceof Error ? e11.message : void 0, status: "error", duration: 5e3, isClosable: true, position: "top" });
        } finally {
          A2(false);
        }
      }
    };
    return (0, i.jsxs)(g.f, { w: "100%", align: "flex-start", spacing: 2, "data-testid": j2, children: [(0, i.jsx)(u.f, { flex: 1, minW: 0, children: (0, i.jsx)(s$.H, { w: "100%", children: (0, i.jsxs)(sJ.E, { ref: v2, multiple: true, rollNavigation: true, openOnFocus: true, suggestWhenEmpty: true, filter: (e11, i10, s10) => (0, s7.O)(s10, e11), emptyState: (0, i.jsx)(u.f, { px: 3, py: 2, children: (0, i.jsx)(s.f, { fontSize: "sm", color: "gray.500", children: X2 ? (0, i.jsx)(n.O, { id: "SBTElJ" }) : O2.includes("@") ? (0, i.jsx)(n.O, { id: "6MDKou" }) : l2 ? (0, i.jsx)(n.O, { id: "uUszn1" }) : (0, i.jsx)(n.O, { id: "ehVZKJ" }) }) }), onSelectOption: ({ item: e11 }) => {
      if (E2) return void M2(false);
      let i10 = H2.find((i11) => `user:${i11.id}` === e11.value), s10 = B2.find((i11) => `group:${i11.id}` === e11.value);
      i10 ? _2((e12) => [...e12, { kind: "user", user: i10 }]) : s10 && _2((e12) => [...e12, { kind: "group", group: s10 }]), k2("");
    }, children: [(0, i.jsxs)(sQ.K, { pointerEvents: "none", color: (0, ey.W)("gray.300", "gray.600"), h: "100%", flexDirection: "column", children: [(0, i.jsx)(iB.f, { flex: 1 }), (0, i.jsx)(iB.f, { h: 10, py: 4, alignItems: "center", children: (0, i.jsx)(sK.f, {}) })] }), (0, i.jsx)(sJ.F, { disabled: q2, w: "100%", paddingInlineStart: 5, wrapStyles: { px: 2 }, placeholder: h2 ?? (l2 ? N.X._({ id: "QE6RSd" }) : N.X._({ id: "-1O5zr" })), value: O2, onChange: (e11) => {
      k2(e11.target.value), M2(false);
    }, onClick: () => M2(false), onBlur: () => M2(false), onKeyDown: ({ key: e11 }) => {
      M2(false), "Backspace" === e11 && 0 === O2.length && w2.length > 0 && $2(nS(w2[w2.length - 1]));
    }, "data-testid": `${j2}-input`, children: w2.map((e11, s10) => "user" === e11.kind ? (0, i.jsx)(s6.b, { selectedCollaborator: e11.user, saveRoomForPermissionChooser: 0 === s10, handleRemoveClick: () => $2(nS(e11)) }, nS(e11)) : (0, i.jsx)(s6.X, { selectedGroup: e11.group, saveRoomForPermissionChooser: 0 === s10, handleRemoveClick: () => $2(nS(e11)) }, nS(e11))) }), (0, i.jsx)(sY.f, { children: (0, i.jsxs)(sJ.V, { w: "100%", mt: 0, rootProps: { zIndex: "modalPopover" }, display: E2 ? "none" : void 0, children: [H2.map((e11) => (0, i.jsx)(sJ.J, { value: { key: `user:${e11.id}` }, getValue: (e12) => e12.key, label: `${e11.displayName ?? ""} ${e11.email ?? ""}`, align: "center", _focus: { bg: R2 }, "data-testid": `${j2}-item-${e11.id}`, children: (0, i.jsxs)(g.f, { spacing: 3, children: [(0, i.jsx)(sI.E, { size: "sm", name: e11.displayName ?? void 0, src: e11.profileImageUrl ?? void 0 }), (0, i.jsxs)(S.f, { spacing: 0, textAlign: "start", children: [(0, i.jsx)(s.f, { children: e11.displayName }), (0, i.jsx)(s.f, { fontSize: "xs", color: "gray.500", children: e11.email })] })] }) }, e11.id)), B2.map((e11) => (0, i.jsx)(sJ.J, { value: { key: `group:${e11.id}` }, getValue: (e12) => e12.key, label: e11.name, align: "center", _focus: { bg: R2 }, "data-testid": `${j2}-item-${e11.id}`, children: (0, i.jsx)(s3.f, { group: e11 }) }, e11.id))] }) }), (0, i.jsx)(sq.A, { in: V2, unmountOnExit: true, children: (0, i.jsx)(sQ.w, { w: "auto", justifyContent: "flex-end", pe: 1, children: (0, i.jsx)(sT.y, { isDisabled: K2, options: o2, variant: "ghost", selected: C2, descriptions: m2, onClick: (e11) => y2(e11) }) }) })] }) }) }), (0, i.jsx)(p.f, { flexShrink: 0, variant: "solid", onClick: Q2, isDisabled: !V2 || x2, isLoading: K2, "data-testid": `${j2}-add`, children: (0, i.jsx)(n.O, { id: "m16xKo" }) })] });
  };
  e.s(["f", 0, n_], 884246);
  var nI = e.i(48474), nA = e.i(438787), nE = e.i(818888);
  let nM = ({ groupId: e10, workspaceId: r2, isOpen: t2, onClose: l2, onBack: a2, motionPreset: o2 }) => {
    let { overlayProps: d2, contentProps: c2 } = (0, nE.H)(), { data: f2, error: x2 } = (0, e_.Kr)({ variables: { id: e10 } });
    return f2?.group ? (0, i.jsx)(nA.f, { group: f2.group, workspaceId: r2, isOpen: t2, source: "share_panel", onClose: l2, onBack: a2, motionPreset: o2 }) : (0, i.jsxs)(is.n, { isOpen: t2, onClose: l2, size: "2xl", motionPreset: o2, children: [(0, i.jsx)(io.f, { ...d2 }), (0, i.jsxs)(it.f, { "data-testid": "group-members-modal-placeholder", ...c2, children: [(0, i.jsx)(ia.f, { children: (0, i.jsxs)(g.f, { spacing: 3, children: [a2 && (0, i.jsx)(ek.f, { "aria-label": N.X._({ id: "iH8pgl" }), icon: (0, i.jsx)(P.f, { icon: R.eI }), size: "sm", variant: "ghost", onClick: a2, "data-testid": "group-detail-back" }), x2 ? (0, i.jsx)(s.f, { fontWeight: "bold", children: (0, i.jsx)(n.O, { id: "wsKFii" }) }) : (0, i.jsx)(nt.f, { h: 10, w: "50%" })] }) }), (0, i.jsx)(iO.f, {}), (0, i.jsx)(ir.f, { pb: 6, children: x2 ? (0, i.jsx)(s.f, { fontSize: "sm", color: "red.500", children: (0, i.jsx)(n.O, { id: "uOuPHb" }) }) : (0, i.jsxs)(S.f, { spacing: 2, children: [(0, i.jsx)(nt.f, { h: 12 }), (0, i.jsx)(nt.f, { h: 12 }), (0, i.jsx)(nt.f, { h: 12 })] }) })] })] });
  };
  e.s(["f", 0, nM], 943598);
  var nR = e.i(847092);
  let nP = ({ url: e10, toastOptions: s10, leftIcon: n2, onClick: r2, ...t2 }) => {
    let { onCopy: l2, hasCopied: a2 } = (0, nR.f)(e10), o2 = (0, ew.f)();
    return (0, i.jsx)(p.f, { ...t2, flexShrink: 0, variant: "plain", leftIcon: a2 ? (0, i.jsx)(P.f, { icon: R.Ld }) : n2, onClick: (e11) => {
      l2(), void 0 !== s10.id && o2.isActive(s10.id) || o2(s10), r2?.(e11);
    } });
  };
  e.s(["f", 0, nP], 64550);
  var nD = e.i(76810);
  let nz = ({ folder: e10, source: i10 }) => {
    let s10 = (0, iM.T)(), { onSent: n2, onError: t2 } = (0, sB.B)("folder"), l2 = e10?.id, { pendingRequest: a2, deniedRequest: o2 } = (0, sB.X)(e10?.accessRequest ?? null), [d2, { loading: c2 }] = (0, e_.tb)();
    return { pendingRequest: a2, deniedRequest: o2, requestAccess: (0, r.useCallback)(async (e11) => {
      if (!l2) return false;
      try {
        return await d2({ variables: { resourceType: eI.K9.Folder, resourceId: l2, permission: e11 }, context: { handlesUnauthenticated: true }, refetchQueries: ["GetFolder"], awaitRefetchQueries: true }), s10?.track(Z.o.FOLDER_ACCESS_REQUESTED, { folderId: l2, permission: e11, source: i10 }), n2(e11), true;
      } catch (e12) {
        return t2(e12), false;
      }
    }, [s10, l2, t2, n2, d2, i10]), isRequesting: c2 };
  }, nN = (e10, { skip: i10 = false } = {}) => {
    let { data: s10, loading: n2, fetchMore: t2, networkStatus: l2 } = (0, e_.dZ)({ variables: { folderId: e10, first: sV.M }, skip: i10 || !e10, notifyOnNetworkStatusChange: true }), a2 = (s10?.accessRequests.nodes ?? []).filter(sB._), o2 = s10?.accessRequests.pageInfo, d2 = o2?.hasNextPage ? o2.endCursor : void 0, c2 = !!d2;
    return { pendingRequests: a2, loading: n2, hasMore: c2, isLoadingMore: l2 === nD.L.fetchMore, loadMore: (0, r.useCallback)(async () => {
      d2 && e10 && await t2({ variables: { folderId: e10, first: sV.M, after: d2 } });
    }, [d2, t2, e10]) };
  };
  e.s(["u", 0, nz, "Q", 0, nN], 541304);
  var nL = e.i(358540);
  let nF = (e10) => ({ subjectType: eI.cN.User, subjectId: e10 }), nT = (e10) => ({ subjectType: eI.cN.Group, subjectId: e10 }), nG = ["GetCurrentPage", "GetFile", "GetWorkspaceSavedMedia", "GetWorkspaceMediaLibrary", "SearchSavedMedia", "GetSavedMediaPermissions"], nW = (e10) => sT.b[e10].title(), nX = (e10) => sT.G[e10].description(), nU = ({ fullAccessHolders: e10, isWorkspaceAdmin: r2, onNavigate: t2 }) => {
    if (0 === e10.length) return (0, i.jsx)(s.f, { color: "gray.500", fontSize: "xs", "data-testid": "folder-share-invite-helper", children: r2 ? (0, i.jsx)(n.O, { id: "QOikiz", components: { 0: (0, i.jsx)(ie.f, { as: nC.default, href: "/settings/unowned-folders", fontWeight: "semibold", onClick: t2 }) } }) : (0, i.jsx)(n.O, { id: "18QKDv", components: { 0: (0, i.jsx)(ie.f, { as: nC.default, href: "/settings/members", fontWeight: "semibold", onClick: t2 }) } }) });
    let l2 = e10.map(({ user: e11 }) => {
      let i10 = e11?.displayName ?? e11?.email ?? N.X._({ id: "v9xNDE" });
      return e11?.email && e11.email !== i10 ? `${i10} (${e11.email})` : i10;
    }), a2 = e10.length, o2 = l2[0], d2 = l2[1], c2 = 1 === a2 ? N.X._({ id: "gMiRpb", values: { firstHolderContact: o2 } }) : 2 === a2 ? N.X._({ id: "sg2XGW", values: { firstHolderContact: o2, secondHolderContact: d2 } }) : N.X._({ id: "qKjxVS", values: { holderCount: a2 } });
    return (0, i.jsx)(s.f, { color: "gray.500", fontSize: "xs", "data-testid": "folder-share-invite-helper", userSelect: "text", children: (0, i.jsx)(n.O, { id: "DD6ZK5", values: { askLabel: c2 }, components: { 0: (0, i.jsx)(s.f, { as: "span", fontWeight: "semibold" }) } }) });
  }, nB = () => N.X._({ id: "jqUB09" });
  e.s(["f", 0, ({ folder: e10, isOpen: t2, onClose: l2, onBack: a2, resourceType: o2 = ny.SN.File }) => {
    let d2, c2, { overlayProps: f2, contentProps: x2 } = (0, nE.H)(), { user: u2, currentWorkspace: p2 } = (0, i_.G)(), { setSubjectPermission: j2, addSubjects: m2, removeSubject: h2, setWorkspaceAccess: b2, loading: v2 } = ((e11) => {
      let i10 = (0, iM.T)(), [s10, { loading: n2 }] = (0, e_.JH)({ refetchQueries: nG, onQueryUpdated: (e12) => {
        "GetWorkspaceMediaLibrary" === e12.queryName && e12.options.context?.refreshSavedMediaAccess ? e12.options.context.refreshSavedMediaAccess(e12).catch(nL.f) : e12.queryName && nG.includes(e12.queryName) && e12.refetch().catch(nL.f);
      } }), t3 = (0, r.useCallback)((i11, n3) => s10({ variables: { input: { folderId: e11.id, workspaceId: e11.workspaceId, add: [{ ...i11, permission: n3 }] } } }), [e11.id, e11.workspaceId, s10]), l3 = (0, r.useCallback)(async (n3, r2) => {
        let t4 = await s10({ variables: { input: { folderId: e11.id, workspaceId: e11.workspaceId, add: n3.map((e12) => ({ ...e12, permission: r2 })) } } });
        for (let s11 of n3) s11.subjectType === eI.cN.Group && i10?.track(Z.o.SHARING_GROUP_ADDED, { workspace_id: e11.workspaceId, resource_type: "folder", resource_id: e11.id, group_id: s11.subjectId, permission: r2 });
        return t4;
      }, [i10, e11.id, e11.workspaceId, s10]);
      return { setSubjectPermission: t3, addSubjects: l3, removeSubject: (0, r.useCallback)(async (n3) => {
        let r2 = await s10({ variables: { input: { folderId: e11.id, workspaceId: e11.workspaceId, remove: [n3] } } });
        return n3.subjectType === eI.cN.Group && i10?.track(Z.o.SHARING_GROUP_REMOVED, { workspace_id: e11.workspaceId, resource_type: "folder", resource_id: e11.id, group_id: n3.subjectId }), r2;
      }, [i10, e11.id, e11.workspaceId, s10]), setWorkspaceAccess: (0, r.useCallback)((i11) => s10({ variables: { input: { folderId: e11.id, workspaceId: e11.workspaceId, ...i11 ? { add: [{ subjectType: eI.cN.Workspace, subjectId: e11.workspaceId, permission: i11 }] } : { remove: [{ subjectType: eI.cN.Workspace, subjectId: e11.workspaceId }] } } } }), [e11.id, e11.workspaceId, s10]), loading: n2 };
    })(e10), O2 = (0, Y.e)(), k2 = (0, eU.X)(), C2 = (0, H.S)("groups"), y2 = u2?.organizations?.find((i10) => i10.id === e10.workspaceId), w2 = (0, Y.m)("groups", y2), _2 = (0, ew.f)(), I2 = (e11) => void e11.catch((e12) => {
      _2({ title: N.X._({ id: "eAHbCZ" }), description: e12.message, status: "error", duration: 5e3, isClosable: true, position: "top" });
    }), A2 = (0, nk.f)(), E2 = (e11, i10) => I2(e11.then((e12) => {
      let s10 = e12.data?.modifyFolderPermissions.myPermission;
      s10 ? i10?.(s10) : (A2.refetchQueries({ include: ["GetFolders", "GetFolderFiles", "GetFolder"] }).catch(() => void 0), l2());
    })), { data: M2, loading: D2, error: z2 } = (0, e_.ZM)({ variables: { id: e10.id }, skip: !t2 }), L2 = M2?.folder, F2 = D2 && !L2, T2 = L2?.myPermission ?? e10.myPermission, W2 = !!L2 && T2 === ny.LF.Manage, X2 = nz({ folder: { id: e10.id, accessRequest: L2?.accessRequest }, source: "sharePanel" }), U2 = nN(e10.id, { skip: !t2 || !W2 }), B2 = T2 === ny.LF.View, V2 = p2?.name, K2 = e10.name, q2 = L2?.permissions ?? [], $2 = q2.find((e11) => e11.subjectType === ny.cN.Workspace), J2 = y2?.name;
    switch (L2?.visibility) {
      case ny.dv.Workspace:
        d2 = J2 ? N.X._({ id: "zHDuzO", values: { sharingWorkspaceName: J2 } }) : N.X._({ id: "WaotSc" });
        break;
      case ny.dv.SpecificPeople:
        d2 = N.X._({ id: "1v1Gke" });
        break;
      case ny.dv.Private:
        d2 = N.X._({ id: "DjOODj" });
    }
    let ee2 = q2.filter((e11) => e11.subjectType === ny.cN.User), ei2 = q2.filter((e11) => C2 && e11.subjectType === ny.cN.Group), es2 = (0, r.useMemo)(() => ee2.filter((e11) => e11.subjectId !== u2?.id && e11.user).sort((e11, i10) => (0, sF.E)(i10.permission, e11.permission)), [ee2, u2?.id]), en2 = (0, r.useMemo)(() => es2.filter((e11) => e11.permission === ny.LF.Manage), [es2]), er2 = (0, r.useMemo)(() => ei2.filter((e11) => e11.group).sort((e11, i10) => (0, sF.E)(i10.permission, e11.permission)), [ei2]), et2 = ee2.filter((e11) => e11.subjectId !== u2?.id && !e11.user).length + ei2.filter((e11) => !e11.group).length, el2 = !B2 || !!$2, ea2 = (0, r.useMemo)(() => ee2.map((e11) => e11.subjectId), [ee2]), eo2 = (0, r.useMemo)(() => ei2.map((e11) => e11.subjectId), [ei2]), ec2 = (0, r.useMemo)(() => new Map(ee2.map((e11) => [e11.subjectId, e11.permission])), [ee2]), ef2 = $2?.permission ?? sT._.NoAccess, ex2 = ee2.find((e11) => e11.subjectId === u2?.id), eu2 = ex2?.subjectId, ep2 = en2.length > 0 || ef2 === ny.LF.Manage, ej2 = W2 && !!ex2 && ep2;
    W2 && ex2 && !ep2 ? c2 = nB() : !ej2 && T2 && (c2 = nX(T2));
    let em2 = ef2 === ny.LF.Manage && 0 === en2.length && ex2?.permission !== ny.LF.Manage, eh2 = !!$2 && (0, sF.E)($2.permission, ej2 && ex2 ? ex2.permission : T2) >= 0, [eg2, eb2] = (0, r.useState)(null), ev2 = (0, r.useRef)(null), [eO2, eC2] = (0, r.useState)(null), [ey2, eS2] = (0, r.useState)(false), eA2 = (e11) => {
      eS2(true), eC2(e11);
    }, eE2 = (e11) => {
      if (eu2) {
        if (e11) return void E2(j2(nF(eu2), e11));
        E2(h2(nF(eu2)), (e12) => {
          e12 === $2?.permission && _2({ title: ((e13) => {
            switch (e13) {
              case ny.LF.Manage:
                return N.X._({ id: "QqSWa4" });
              case ny.LF.Edit:
                return N.X._({ id: "hGWXGu" });
              case ny.LF.Comment:
                return N.X._({ id: "gQACD3" });
              case ny.LF.View:
                return N.X._({ id: "vbTA7j" });
            }
          })(e12), status: "info", duration: 5e3, isClosable: true, position: "top" });
        });
      }
    }, eM2 = (e11) => {
      e11 !== ny.LF.Manage && ex2?.permission === ny.LF.Manage && ef2 !== ny.LF.Manage ? eb2({ target: "ownRow", permission: e11 }) : eE2(e11);
    }, eR2 = false === O2 && !k2, eP2 = eR2 && !!$2, eD2 = $2 ? V2 ? N.X._({ id: "U1Ggla", values: { workspaceName: V2 } }) : N.X._({ id: "X_l25Q" }) : eR2 ? N.X._({ id: "xQ4akB" }) : N.X._({ id: "SBGUKa" }), ez2 = u2?.displayName, eN2 = ez2 ? N.X._({ id: "4yp_Bh", values: { myName: ez2 } }) : N.X._({ id: "kWJmRL" });
    return eO2 ? (0, i.jsx)(nM, { groupId: eO2, workspaceId: e10.workspaceId, isOpen: t2, onClose: () => {
      eC2(null), l2();
    }, onBack: () => eC2(null), motionPreset: "none" }) : (0, i.jsxs)(is.n, { isOpen: t2, onClose: l2, size: "4xl", initialFocusRef: ev2, motionPreset: a2 || ey2 ? "none" : "scale", scrollBehavior: "inside", children: [(0, i.jsx)(io.f, { ...f2 }), (0, i.jsxs)(it.f, { "data-testid": "folder-share-panel", ...x2, maxH: "min(44rem, calc(100% - 7.5rem))", children: [(0, i.jsx)(ia.f, { children: (0, i.jsxs)(g.f, { spacing: 3, children: [a2 && (0, i.jsx)(ek.f, { "aria-label": N.X._({ id: "iH8pgl" }), icon: (0, i.jsx)(P.f, { icon: R.eI }), size: "sm", variant: "ghost", onClick: a2, "data-testid": "folder-share-back" }), (0, i.jsx)(s.f, { fontWeight: "bold", children: (0, i.jsx)(n.O, { id: "Z8lGw6" }) }), (0, i.jsx)(e$.o, { name: K2, size: "lg" })] }) }), (0, i.jsx)(iO.f, { ref: ev2 }), (0, i.jsx)(ir.f, { pb: 6, children: (0, i.jsx)(g.f, { align: "start", spacing: 6, children: (0, i.jsxs)(S.f, { flex: 1, minW: 0, spacing: 4, children: [d2 && !D2 && !z2 && (0, i.jsx)(s.f, { fontSize: "sm", opacity: 0.7, children: d2 }), (0, i.jsxs)(S.f, { spacing: 1, children: [(0, i.jsx)(n_, { workspaceId: e10.workspaceId, excludedUserIds: ea2, includeGroups: !!(C2 && y2 && w2), excludedGroupIds: eo2, permissionOptions: sF.D, defaultPermission: ny.LF.View, descriptions: sT.G, onAdd: ({ users: e11, groups: i10 }, s10) => m2([...e11.map((e12) => nF(e12.id)), ...i10.map((e12) => nT(e12.id))], s10), isSaving: v2, isDisabled: !W2, testId: "folder-share-search" }), !W2 && !F2 && (0, i.jsx)(nU, { fullAccessHolders: en2, isWorkspaceAdmin: k2, onNavigate: l2 })] }), W2 && (0, i.jsx)(sV.k, { requests: U2, permissionByUserId: ec2, baselinePermission: $2?.permission, testId: "folder-access-requests" }), !W2 && !F2 && (0, i.jsx)(g.f, { justify: "flex-end", children: (0, i.jsx)(na.D, { request: X2, descriptions: sT.G, currentPermission: T2 ?? sT._.NoAccess }) }), F2 ? (0, i.jsx)(S.f, { align: "center", py: 8, children: (0, i.jsx)(sm.f, { "data-testid": "folder-share-grants-loading" }) }) : (0, i.jsxs)(S.f, { spacing: 0, divider: (0, i.jsx)(e3.f, {}), children: [el2 && (0, i.jsx)(sG.f, { folderPermissionsLayout: true, testId: "workspace", title: (0, i.jsx)(n.O, { id: "wtxjAY" }), subtitle: eD2, img: (0, i.jsx)(sW.f, { icon: R.a, showDisabled: !$2 }), isDisabled: !W2 || eR2 && !eP2, disabledText: nW(ef2), tooltipText: W2 ? void 0 : nX(ef2), permissionsControl: (0, i.jsx)(sT.y, { options: sF.Y, selected: ef2, descriptions: sT.G, disabledOptions: [...eP2 ? (0, sF.g)(ef2) : [], ...em2 ? (0, sF.Z)(ny.LF.Manage, nB()) : []], warningOptions: eP2 ? (0, sF.G)(ef2) : [], onClick: (e11) => {
      var i10;
      (i10 = e11 === sT._.NoAccess ? null : e11) !== ny.LF.Manage && ef2 === ny.LF.Manage && ex2?.permission !== ny.LF.Manage ? eb2({ target: "workspace", permission: i10 }) : E2(b2(i10));
    } }) }), ex2 && T2 && (0, i.jsx)(sG.f, { folderPermissionsLayout: true, testId: "me", title: eN2, subtitle: N.X._({ id: "OvoEq7" }), permissionsSubnote: eh2 && $2 ? (0, i.jsx)(sP, { children: (0, sU.f)({ permission: $2.permission, via: "workspace", folderName: null }) }) : void 0, img: (0, i.jsx)(sI.E, { size: "sm", src: u2?.profileImageUrl ?? void 0, name: u2?.displayName ?? void 0 }), isDisabled: !ej2, disabledText: nW(T2), tooltipText: c2, permissionsControl: (0, i.jsx)(sT.y, { options: sF.D, selected: ej2 && ex2 ? ex2.permission : T2, descriptions: sT.G, onClick: (e11) => eM2(e11), onRemove: eu2 ? () => eM2(null) : void 0 }) }), er2.map((e11) => (0, i.jsx)(sG.f, { folderPermissionsLayout: true, testId: e11.subjectId, title: e11.group?.name, onTitleClick: () => eA2(e11.subjectId), titleAction: (0, i.jsx)(sz, { onClick: () => eA2(e11.subjectId) }), subtitle: N.X._({ id: "pkIIls", values: { 0: e11.group?.memberCount ?? 0 } }), img: (0, i.jsx)(sW.f, { icon: sR.X }), isDisabled: !W2, disabledText: nW(e11.permission), tooltipText: W2 ? void 0 : nX(e11.permission), permissionsSubnote: $2 && (0, sF.E)($2.permission, e11.permission) > 0 ? (0, i.jsx)(sP, { children: (0, sU.F)($2.permission) }) : void 0, permissionsControl: (0, i.jsx)(sT.y, { options: sF.D, selected: e11.permission, descriptions: sT.G, disabledOptions: C2 && y2 && w2 ? [] : (0, sF.F)(e11.permission, N.X._({ id: "av-MJh", values: { ENTERPRISE_PROPER_NOUN: Q.Us } })), onClick: (i10) => I2(j2(nT(e11.subjectId), i10)), onRemove: () => I2(h2(nT(e11.subjectId))) }) }, e11.subjectId)), es2.map((e11) => (0, i.jsx)(sG.f, { folderPermissionsLayout: true, testId: e11.subjectId, title: e11.user?.displayName ?? N.X._({ id: "OvoEq7" }), subtitle: e11.user?.email ?? void 0, img: (0, i.jsx)(sI.E, { size: "sm", name: e11.user?.displayName ?? void 0 }), isDisabled: !W2, disabledText: nW(e11.permission), tooltipText: W2 ? void 0 : nX(e11.permission), permissionsSubnote: $2 && (0, sF.E)($2.permission, e11.permission) > 0 ? (0, i.jsx)(sP, { children: (0, sU.F)($2.permission) }) : void 0, permissionsControl: (0, i.jsx)(sT.y, { options: sF.D, selected: e11.permission, descriptions: sT.G, onClick: (i10) => I2(j2(nF(e11.subjectId), i10)), onRemove: () => I2(h2(nF(e11.subjectId))) }) }, e11.subjectId)), B2 && et2 > 0 && (0, i.jsx)(sG.f, { folderPermissionsLayout: true, testId: "others", title: 1 === et2 ? (0, i.jsx)(n.O, { id: "hBqunQ" }) : (0, i.jsx)(n.O, { id: "gXuL0d", values: { viewerOtherGrantCount: et2 } }), img: (0, i.jsx)(sW.f, { icon: R.VX }), isDisabled: true, disabledText: "" })] })] }) }) }), (0, i.jsx)(sN.f, { isOpen: null !== eg2, onClose: () => eb2(null), onConfirm: () => {
      eg2?.target === "workspace" ? E2(b2(eg2.permission)) : eg2 && eE2(eg2.permission), eb2(null);
    }, confirmTestId: "confirm-folder-self-demotion", children: (0, i.jsx)(n.O, { id: "FURNes" }) }), (0, i.jsx)(e3.f, {}), (0, i.jsx)(il.f, { children: (0, i.jsx)(g.f, { w: "100%", justify: "flex-end", align: "center", spacing: 3, children: (0, i.jsx)(nP, { url: o2 === ny.SN.Media ? `${G.S.FRONTEND_URL}${nw.f}?folderId=${e10.id}` : (0, ed.$)({ ...e10, relative: false }), leftIcon: (0, i.jsx)(P.f, { icon: R.dl }), toastOptions: (0, nI.f)(), "data-testid": "folder-share-copy-link", children: (0, i.jsx)(n.O, { id: "alYpud" }) }) }) })] })] });
  }], 846237);
}, 681151, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), n = e.i(892194), r = e.i(524473), t = e.i(575084), l = e.i(541075);
  e.s(["f", 0, ({ visibility: e2, isFromOtherOrg: a }) => {
    let o = (0, n.W)("white", "var(--chakra-colors-gray-800)");
    return (0, i.jsxs)(i.Fragment, { children: [a && (0, i.jsx)(l.f, { icon: r.L }), (0, i.jsxs)(s.f, { as: "span", className: "fa-layers fa-fw", children: [(0, i.jsx)(l.f, { icon: e2.primaryIcon }), e2.secondaryIcon && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(l.f, { icon: t.YH, color: o, transform: "down-6 right-6" }), (0, i.jsx)(l.f, { icon: e2.secondaryIcon, transform: "shrink-7 right-6 down-6" })] })] })] });
  }]);
}]);
