;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "0c142432-1941-5104-8609-e1b701eee289");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 816536, (e) => {
  "use strict";
  var t = e.i(391398);
  e.i(723844);
  var i = e.i(342009), n = e.i(411999), r = e.i(439600), s = e.i(81117), l = e.i(191788), a = e.i(686736), o = e.i(559107), d = e.i(655083), c = e.i(899478);
  let u = (0, l.memo)(function({ tab: e2, pane: u2, describers: f, replaceRef: p, replaceLabel: h, closeTab: x }) {
    let m = (0, l.useMemo)(() => ({ id: e2.id, ref: e2.ref, label: e2.label, view: e2.view }), [e2.id, e2.label, e2.ref, e2.view]), b = (0, l.useMemo)(() => (0, a.b)(e2.ref), [e2.ref]), g = (0, l.useCallback)((t2) => p(e2.id, t2), [p, e2.id]), v = (0, l.useCallback)(() => x(u2, e2.id), [x, u2, e2.id]), j = (0, l.useCallback)((t2) => p(e2.id, (0, s.f)(e2.ref, t2)), [p, e2.id, e2.ref]), w = (0, l.useCallback)((t2) => p(e2.id, (0, r.f)(e2.ref, t2)), [p, e2.id, e2.ref]), S = (0, l.useCallback)((t2) => h(e2.id, t2), [h, e2.id]), k = (0, l.useCallback)((t2) => (f.set(e2.id, t2), () => {
      f.get(e2.id) === t2 && f.delete(e2.id);
    }), [f, e2.id]), y = (0, l.useMemo)(() => b ? { ...a.y, tab: m, ari: b.ari, params: (0, n.f)(m.ref), location: (0, i.f)(m.ref), updateRef: g, updateParams: j, updateLocation: w, closeSelf: v, updateTabLabel: S, registerDescriber: k } : null, [v, k, b, m, w, j, g, S]);
    if (!b || !y) return (0, t.jsx)(d.f, {});
    let C = b.definition.renderer;
    return (0, t.jsx)(o.Z, { value: y, children: (0, t.jsx)(c.f, { tab: e2, loadingRenderer: b.definition.loadingRenderer, children: (0, t.jsx)(C, { pane: u2 }) }) });
  });
  e.s(["f", 0, u]);
}, 977202, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(555145), n = e.i(887527);
  e.i(723844);
  var r = e.i(758781);
  e.i(709366);
  var s = e.i(592411), l = e.i(191788), a = e.i(671111), o = e.i(806268), d = e.i(13929);
  e.s(["c", 0, ({ children: e2 }) => {
    let n2 = (0, l.useRef)(null), r2 = (0, l.useCallback)((e3) => {
      if (n2.current?.disconnect(), n2.current = null, !e3) return;
      let t2 = e3.closest(".agent-session-root");
      if (!t2) return;
      let i2 = new ResizeObserver(() => {
        t2.style.setProperty("--agents-band-cluster-width", `${e3.offsetWidth}px`);
      });
      i2.observe(e3), n2.current = i2;
    }, []);
    return (0, t.jsx)(i.f, { ref: r2, spacing: 2, children: e2 });
  }, "B", 0, () => (0, t.jsx)(i.f, { ref: (0, a.G)(), spacing: 2, flexShrink: 0, "data-testid": "band-document-actions", sx: { "&:empty": { display: "none" } } }), "y", 0, ({ tab: e2 }) => {
    let t2 = (0, l.useContext)(o.f), { title: i2 } = (0, d.b)(e2.ref, e2.label), n2 = (0, s.f)(e2.ref);
    return t2 && (0, r.f)(n2) ? t2({ fileId: n2.fileId, pageId: n2.pageId, fallbackTitle: i2 }) : null;
  }, "v", 0, ({ tab: e2 }) => {
    let { title: l2 } = (0, d.b)(e2.ref, e2.label);
    return (0, r.f)((0, s.f)(e2.ref)) ? null : (0, t.jsx)(i.f, { spacing: 2, minW: 0, px: 1, "data-testid": "band-tab-title", children: (0, t.jsx)(n.f, { fontSize: "sm", fontWeight: 600, noOfLines: 1, minW: 0, children: l2 }) });
  }]);
}, 876296, 489107, 555746, 677743, 161411, 610285, 256049, 514511, 437417, 514633, 74989, 922998, 55683, 763175, 483595, 743806, 859169, 897839, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(555145), n = e.i(721455), r = e.i(148318), s = e.i(826480), l = e.i(932786), a = e.i(285042), o = e.i(704273), d = e.i(935020), c = e.i(406112), u = e.i(524473), f = e.i(541075);
  e.i(828525);
  var p = e.i(896620), h = e.i(358280), x = e.i(408122);
  e.i(185340);
  var m = e.i(727961), b = e.i(749e3), g = e.i(82050), v = e.i(749796), j = e.i(588882), w = e.i(331432), S = e.i(222655), k = e.i(418755), y = e.i(237775);
  e.i(615835);
  var C = e.i(25747), I = e.i(29924);
  let R = { prefix: "far", iconName: "folder-arrow-right", icon: [512, 512, [], "e7d3", "M202.7 32c13.8 0 27.3 4.5 38.4 12.8l38.4 28.8c4.2 3.1 9 5.2 14.1 6l5.1 .4 149.3 0c35.3 0 64 28.7 64 64l0 240c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l138.7 0zM64 80c-8.8 0-16 7.2-16 16l0 288c0 8.8 7.2 16 16 16l384 0c8.8 0 16-7.2 16-16l0-240c0-8.8-7.2-16-16-16l-149.3 0c-15.1 0-29.9-4.3-42.7-12.3l-5.3-3.7-38.4-28.8c-2.1-1.6-4.5-2.6-7-3L202.7 80 64 80zM247 183c9.4-9.4 24.6-9.4 33.9 0l64 64 1.7 1.8c7.7 9.4 7.1 23.3-1.7 32.1l-64 64-1.8 1.7c-9.4 7.7-23.3 7.1-32.1-1.7s-9.3-22.7-1.7-32.1l1.7-1.8 23-23-86.1 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l86.1 0-23-23c-9.4-9.4-9.4-24.6 0-33.9z"] }, W = { prefix: "far", iconName: "folder-open", icon: [576, 512, [], "f07c", "M97.5 400l50-160 379.4 0-50 160-379.4 0zm190.7 48L477 448c21 0 39.6-13.6 45.8-33.7l50-160c9.7-30.9-13.4-62.3-45.8-62.3l-379.4 0c-21 0-39.6 13.6-45.8 33.7L80.2 294.4 80.2 96c0-8.8 7.2-16 16-16l138.7 0c3.5 0 6.8 1.1 9.6 3.2L282.9 112c13.8 10.4 30.7 16 48 16l117.3 0c8.8 0 16 7.2 16 16l48 0c0-35.3-28.7-64-64-64L330.9 80c-6.9 0-13.7-2.2-19.2-6.4L273.3 44.8C262.2 36.5 248.8 32 234.9 32L96.2 32c-35.3 0-64 28.7-64 64l0 288c0 35.3 28.7 64 64 64l192 0z"] };
  var E = e.i(685732);
  let M = "agents-band-switcher", T = (e10) => {
    e10.currentTarget.matches(":focus-visible") || e10.preventDefault();
  }, $ = ({ file: e10, workspaceId: m2, folderState: b2, onViewFolder: g2, viewedFolderId: v2 }) => {
    let { currentWorkspace: k2 } = (0, C.G)(), y2 = (0, c.f)(), { pinnedFolders: $2, recentFolders: L2 } = (0, w.f)({ workspaceId: m2 }), O2 = b2.folder, z2 = O2?.name, _2 = { id: e10.id, workspace: e10.workspace, hasFolder: b2.hasFolder, folder: O2 }, D2 = e10.title ?? "", { moveTo: A2, isMoving: F2, confirmation: H2 } = (0, E.d)({ target: _2, fileTitle: D2, workspaceId: m2 }), X2 = (e11) => e11.id !== O2?.id && !(0, S.A)({ files: [_2], fileTitle: D2, canManageFile: true, folder: e11 }), N2 = $2.filter(X2).slice(0, 5), B2 = L2.filter((e11) => X2(e11) && !N2.some((t10) => t10.id === e11.id)).slice(0, 3), U2 = (0, S._)(_2, true, k2?.id), q2 = !O2 && 0 === N2.length && 0 === B2.length, V2 = x.X._({ id: "rrK_fH" }), G2 = x.X._({ id: "KmCmUJ" }), K2 = O2 && v2 === O2.id ? x.X._({ id: "5D3Ior" }) : x.X._({ id: "Acy6W6" }), Y2 = (0, t.jsx)(d.f, { children: (0, t.jsxs)(o.f, { minW: "15rem", maxW: "22rem", zIndex: "popover", children: [O2 && g2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(l.f, { title: z2, noOfLines: 2, children: (0, t.jsx)(a.f, { icon: (0, t.jsx)(f.f, { icon: W, fixedWidth: true }), onClick: () => g2(O2), "data-testid": "band-file-folder-view", children: K2 }) }), (0, t.jsx)(s.f, {})] }), (0, t.jsx)(P, { pinned: N2, recent: B2, isDisabled: F2 || !!U2, onPick: (e11) => void A2(e11) }), (0, t.jsx)(p.f, { placement: "right", isDisabled: !U2, label: U2, children: (0, t.jsx)(a.f, { icon: (0, t.jsx)(f.f, { icon: u.Fs, fixedWidth: true }), isDisabled: !!U2 || F2, onClick: y2.onOpen, "data-testid": "band-file-folder-all", children: (0, t.jsx)(h.O, { id: "1Us-jw" }) }) })] }) });
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(i.f, { spacing: 2, flexShrink: 0, minW: 0, sx: { [`@container ${M} (max-width: 200px)`]: { display: "none" } }, children: q2 ? (0, t.jsx)(p.f, { placement: "bottom", label: U2 ?? G2, children: (0, t.jsx)(I.f, { icon: (0, t.jsx)(f.f, { icon: u.Dp }), iconOnly: true, variant: "ghost", flexShrink: 0, "aria-label": G2, isDisabled: !!U2 || F2, onClick: y2.onOpen, onFocus: T, "data-testid": "band-file-folder" }) }) : (0, t.jsxs)(n.k, { isLazy: true, placement: "bottom-start", children: [(0, t.jsx)(p.f, { placement: "bottom", label: O2 ? V2 : G2, children: (0, t.jsx)(r.f, { as: I.f, icon: (0, t.jsx)(f.f, { icon: O2 ? R : u.Dp }), iconOnly: true, variant: "ghost", flexShrink: 0, "aria-label": O2 ? x.X._({ id: "M3Wpcw", values: { folderName: z2 } }) : G2, onFocus: T, "data-testid": "band-file-folder" }) }), Y2] }) }), y2.isOpen && (0, t.jsx)(j.f, { files: [_2], fileTitle: D2, workspaceId: m2, isOpen: true, onClose: y2.onClose }), H2] });
  }, P = ({ pinned: e10, recent: i2, isDisabled: n2, onPick: r2 }) => {
    let o2 = (e11) => (0, t.jsx)(a.f, { icon: (0, t.jsx)(f.f, { icon: u.Aq, fixedWidth: true }), isDisabled: n2, onClick: () => r2(e11), "data-testid": `band-file-folder-shortcut-${e11.id}`, whiteSpace: "normal", overflowWrap: "anywhere", textAlign: "start", sx: { "& > span": { minWidth: 0 } }, children: e11.name }, e11.id);
    return 0 === e10.length && 0 === i2.length ? null : (0, t.jsxs)(t.Fragment, { children: [e10.length > 0 && (0, t.jsx)(l.f, { title: x.X._({ id: "kNiQp6" }), children: e10.map(o2) }), i2.length > 0 && (0, t.jsx)(l.f, { title: x.X._({ id: "CCTop_" }), children: i2.map(o2) }), (0, t.jsx)(s.f, {})] });
  };
  e.s(["U", 0, M, "l", 0, ({ fileId: e10, onViewFolder: i2, viewedFolderId: n2 }) => {
    let r2 = (0, k.g)(g.o), s2 = r2?.id === e10 ? r2 : void 0, l2 = (0, b.f)("manage", s2), { data: a2 } = (0, m.eg)({ variables: { id: e10 }, skip: !s2 }), o2 = (0, E.T)(a2?.file);
    return s2 && s2.workspace?.id && o2 && (!o2.hasFolder || o2.folder) ? l2 && !(0, y.C)(s2) ? (0, t.jsx)($, { file: s2, workspaceId: s2.workspace.id, folderState: o2, onViewFolder: i2, viewedFolderId: n2 }) : o2.folder ? (0, t.jsx)(v.o, { name: o2.folder.name, size: "md" }) : null : null;
  }], 876296);
  var L = e.i(723844), O = e.i(626492), z = e.i(191788), _ = e.i(594387), D = e.i(612500), A = e.i(686736), F = e.i(259644), H = e.i(584465);
  let X = (e10, t10) => null != e10 && (0, O.f)(t10) === (0, O.f)(e10), N = (e10, t10) => {
    if (!t10) return e10;
    let i2 = (0, O.f)(t10.tab.ref), n2 = e10.map((e11) => {
      let t11 = e11.tabs.filter((e12) => (0, O.f)(e12.ref) !== i2), n3 = t11.some((t12) => t12.id === e11.activeTabId);
      return { ...e11, tabs: t11, activeTabId: n3 ? e11.activeTabId : t11[0]?.id ?? null };
    }), r2 = n2[0] ?? { tabs: [], activeTabId: null, canSplit: false }, s2 = t10.active ? t10.tab.id : r2.activeTabId ?? t10.tab.id;
    return [{ ...r2, tabs: [t10.tab, ...r2.tabs], activeTabId: s2 }, ...n2.slice(1)];
  }, B = ({ host: e10, openTab: t10, selectTab: i2, closeTab: n2, moveTab: r2, tabRefById: s2 }) => {
    let l2 = e10?.tab.id;
    return { openTab: (i3) => {
      if (e10 && X(e10.tab.ref, i3.ref)) return void e10.onSelect();
      let n3 = t10(i3);
      return (n3 || !i3.ref.startsWith("builtin:")) && e10?.onSessionSelect(i3.ref), n3;
    }, selectTab: (t11, n3) => {
      n3 === l2 ? e10?.onSelect() : (e10?.onSessionSelect(s2?.(n3) ?? null), i2(t11, n3));
    }, closeTab: (e11, t11) => {
      t11 !== l2 && n2(e11, t11);
    }, moveTab: (t11, i3, n3) => {
      let s3 = n3.filter((e11) => e11 !== l2);
      0 !== s3.length && (e10?.onSessionSelect(), r2(t11, i3, s3));
    } };
  };
  e.s(["B", 0, B, "a", 0, X, "e", 0, N, "N", 0, ({ sessionId: e10, panes: t10, host: i2, onPrimaryDocRef: n2 }) => {
    var r2;
    let s2, l2 = !!i2 && (r2 = i2.tab.ref, s2 = (0, O.f)(r2), t10.some((e11) => e11.tabs.some((t11) => t11.id === e11.activeTabId && (0, O.f)(t11.ref) === s2))), a2 = (0, z.useRef)(false);
    (0, z.useEffect)(() => {
      let e11 = l2 && !a2.current;
      a2.current = l2, e11 && i2?.onSelect();
    }, [i2, l2]);
    let o2 = (0, z.useRef)(null);
    (0, z.useEffect)(() => {
      if (!i2) return;
      let n3 = t10[0], r3 = o2.current;
      if (o2.current = { sessionId: e10, tabId: n3?.activeTabId ?? null }, !r3 || r3.sessionId !== e10) return;
      let s3 = ((e11, t11, i3) => {
        let n4 = t11?.activeTabId ?? null;
        if (null === n4 || n4 === e11) return null;
        let r4 = t11?.tabs.find((e12) => e12.id === n4);
        return !r4 || (0, F.s)(r4.ref) || X(i3, r4.ref) ? null : r4.ref;
      })(r3.tabId, n3, i2.tab.ref);
      s3 && i2.onSessionSelect(s3);
    }, [i2, e10, t10]);
    let d2 = (0, z.useMemo)(() => (0, H.$)(t10), [t10]);
    (0, z.useEffect)(() => {
      n2?.(d2);
    }, [n2, d2]);
  }], 489107), e.s(["f", 0, ({ client: e10, handle: t10, hostPane: i2, tabs: n2, onFormFinished: r2 }) => {
    let s2 = (0, _.j)(), { openTab: l2, panes: a2, selectTab: o2, closeTab: d2, moveTab: c2, form: u2, formControls: f2 } = n2, p2 = (0, z.useMemo)(() => N(a2, i2), [i2, a2]), h2 = (0, z.useCallback)((e11) => {
      for (let t11 of a2) {
        let i3 = t11.tabs.find((t12) => t12.id === e11);
        if (i3) return i3.ref;
      }
      return null;
    }, [a2]), { openTab: x2, selectTab: m2, closeTab: b2, moveTab: g2 } = (0, z.useMemo)(() => B({ host: i2, openTab: l2, selectTab: o2, closeTab: d2, moveTab: c2, tabRefById: h2 }), [d2, i2, c2, l2, o2, h2]), v2 = (0, z.useCallback)((e11, t11) => {
      let i3 = p2[e11]?.tabs.find((e12) => e12.id === t11);
      u2 && "open" === u2.status && i3 && (0, F.i)(i3.ref) === u2.id && (f2.dismissForm(), r2()), b2(e11, t11);
    }, [u2, f2, b2, r2, p2]), j2 = (0, z.useCallback)((e11, t11, i3) => {
      if (!i3) return;
      let n3 = u2 && "open" === u2.status ? u2.id : null, r3 = t11.find((e12) => e12.id === i3);
      if (null == n3 || null == r3 || (0, F.i)(r3.ref) !== n3) for (let r4 of t11) r4.id !== i3 && (n3 && (0, F.i)(r4.ref) === n3 || v2(e11, r4.id));
    }, [u2, v2]), w2 = (0, z.useRef)(null), S2 = (0, z.useRef)({ panes: p2 });
    (0, z.useEffect)(() => {
      S2.current = { panes: p2 };
    });
    let k2 = (0, z.useCallback)((n3, r3 = 0) => {
      s2.canEditUi(e10) && (i2?.onSessionSelect(n3.ref), t10.ui.openTab(n3.ref, { label: n3.label, pane: r3 }));
    }, [e10, s2, t10.ui, i2]), y2 = (0, z.useCallback)((e11, t11) => {
      let { panes: n3 } = S2.current, r3 = (0, A.b)(e11)?.recognized ? (0, F.w)(e11, t11) : null;
      if (!r3) return;
      if (i2 && X(i2.tab.ref, r3.ref)) {
        i2.onSelect();
        let e12 = n3.findIndex((e13) => e13.tabs.some((e14) => e14.id === i2.tab.id));
        e12 >= 0 && w2.current?.(e12);
        return;
      }
      if (1 === (0, A.O)(r3.ref) && (0, O.f)(r3.ref) !== F.F) {
        let e12 = n3[1]?.tabs ?? [], t12 = e12.find((e13) => e13.id === n3[1]?.activeTabId), i3 = (0, A.b)(r3.ref)?.definition.standalone, s4 = i3 ? r3 : { ref: (0, D.v)(r3.ref), label: F.r };
        j2(1, e12, i3 ? l2(s4) : x2(s4)), t12 && (0, O.f)(t12.ref) === (0, O.f)(s4.ref) && w2.current?.(1);
        return;
      }
      let s3 = n3.findIndex((e12) => {
        let t12 = e12.tabs.find((t13) => t13.id === e12.activeTabId);
        return void 0 !== t12 && (0, O.f)(t12.ref) === (0, O.f)(r3.ref);
      }), a3 = s3 >= 0 ? s3 : n3.findIndex((e12) => e12.tabs.some((e13) => (0, O.f)(e13.ref) === (0, O.f)(r3.ref)));
      k2(r3, Math.max(a3, 0)), s3 >= 0 && w2.current?.(a3);
    }, [i2, k2, x2, l2, j2]), C2 = (0, z.useCallback)((e11) => {
      let { panes: t11 } = S2.current;
      j2(1, t11[1]?.tabs ?? [], x2((0, F.N)(e11)));
    }, [x2, j2]), I2 = (0, z.useCallback)((e11) => {
      j2(1, S2.current.panes[1]?.tabs ?? [], l2(e11));
    }, [l2, j2]), R2 = (0, z.useCallback)((e11) => {
      let { panes: t11 } = S2.current, i3 = (t11[1]?.tabs ?? []).find((t12) => (0, O.f)(t12.ref) === (0, O.f)(e11));
      i3 && v2(1, i3.id);
    }, [v2]);
    return { panes: p2, openTab: x2, selectTab: m2, moveTab: g2, closeTabAndDismissForm: v2, closeOtherTabs: j2, paneAttentionRef: w2, revealTab: y2, openResearch: C2, openSidePanelView: I2, closeSidePanelView: R2 };
  }], 555746), e.s(["f", 0, ({ panes: e10, form: t10, openTab: i2, selectTab: n2, moveTab: r2, closeOtherTabs: s2, closeTabAndDismissForm: l2 }) => {
    let a2 = e10[1], o2 = a2?.tabs.find((e11) => e11.id === a2.activeTabId), d2 = (0, O.f)(o2?.ref ?? "") === F.F, c2 = (0, z.useRef)(null), u2 = (0, z.useRef)(null), f2 = (0, z.useCallback)(() => {
      let i3 = e10[1]?.tabs ?? [], n3 = t10 && "open" === t10.status ? t10.id : null, s3 = null != n3 ? i3.find((e11) => (0, F.i)(e11.ref) === n3) : void 0;
      for (let e11 of (s3 && r2(1, 0, [s3.id]), [...i3].reverse())) e11 !== s3 && l2(1, e11.id);
    }, [l2, t10, r2, e10]), p2 = (0, z.useCallback)(() => {
      if (d2) return c2.current;
      let e11 = u2.current;
      return e11?.isConnected ? e11 : document.querySelector("[data-template-preview-trigger]");
    }, [d2]), h2 = (0, z.useCallback)((t11, l3) => {
      document.activeElement instanceof HTMLElement && (u2.current = document.activeElement);
      let a3 = e10.flatMap((e11, i3) => e11.tabs.filter((e12) => (0, O.f)(e12.ref) === (0, O.f)(t11.ref)).map((t12) => ({ pane: i3, id: t12.id, active: t12.id === e11.activeTabId })))[0];
      if (a3) {
        if (1 === a3.pane && a3.active) return void l3();
        if (1 === a3.pane) {
          n2(1, a3.id), s2(1, e10[1]?.tabs ?? [], a3.id);
          return;
        }
        return f2(), void r2(a3.pane, 1, [a3.id]);
      }
      s2(1, e10[1]?.tabs ?? [], i2(t11));
    }, [s2, f2, r2, i2, e10, n2]);
    return { sourcesActive: d2, sourcesButtonRef: c2, commitSidePanelClose: f2, getCloseFocusTarget: p2, togglePanel: h2 };
  }], 677743);
  var U = e.i(428683), q = e.i(613616), V = e.i(887527), G = e.i(892194), K = e.i(620020), Y = e.i(654656), Z = e.i(85583), Q = e.i(168489), J = e.i(127050), ee = e.i(334437), et = e.i(849187), ei = e.i(608141), en = e.i(103104);
  e.i(734710);
  var er = e.i(78387), es = e.i(468738), el = e.i(343159), ea = e.i(103279), eo = e.i(14506), ed = e.i(402818), ec = e.i(306841), eu = e.i(977790), ef = e.i(891494), ep = e.i(882255), eh = e.i(50034), ex = e.i(708848), em = e.i(892845), eb = e.i(498402), eg = e.i(24951);
  let ev = /* @__PURE__ */ new Set(["synthetic", "host-reply", "credit-refusal"]), ej = (e10) => "assistant" === e10.role && !ev.has(e10.model), ew = "compactionSummary", eS = (e10) => "toolResult" !== e10.role ? [] : e10.cost?.entries ?? [], ek = (e10, t10) => {
    e10.cost += t10.costUsd ?? 0, "priced" !== t10.status && (e10.unpricedEntries += 1);
  }, ey = (e10) => e10.role !== ew ? 0 : e10.usage?.cost?.total ?? 0, eC = (e10, t10) => {
    let i2 = t10.gammaCost;
    i2 && "priced" !== i2.status && (e10.unpricedEntries += 1);
  }, eI = (e10, t10) => {
    e10.cost += t10.usage?.cost?.total ?? 0, e10.unpricedEntries += t10.unpricedCalls ?? 0;
  }, eR = (e10) => "toolResult" === e10.role ? "subagent" === e10.toolName ? e10.details : void 0 : "subagent-notify" === e10.customType ? e10.details : void 0, eW = (e10) => e10 < 1e3 ? String(e10) : e10 < 1e4 ? `${(e10 / 1e3).toFixed(1)}k` : `${Math.round(e10 / 1e3)}k`, eE = (e10) => e10 < 1e3 ? String(e10) : `${(e10 / 1e3).toFixed(1)}k`, eM = (e10) => `$${e10.toFixed(4)}`;
  var eT = e.i(862462);
  let e$ = ({ client: e10, sessionId: n2, messages: r2 }) => {
    let s2, { costRecords: l2 } = (0, em.P)(e10, n2, ["costRecords"]), a2 = (0, ex.L)(e10, n2, ["model", "subagentModels", "thinkingLevel", "imageModel", "deepResearch"]), o2 = (0, G.W)((0, eg.u)("warm2"), "gray.600"), d2 = (0, G.W)((0, eg.u)("warm"), "gray.400"), c2 = ((e11, t10 = []) => {
      let i2 = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, cost: 0, contextTokens: 0, unpricedEntries: 0 }, n3 = /* @__PURE__ */ new Map();
      for (let t11 of e11) {
        for (let e13 of eS(t11)) ek(i2, e13);
        i2.cost += ey(t11), ("assistant" === t11.role || t11.role === ew) && eC(i2, t11);
        let e12 = eR(t11);
        if ((e12?.usage || e12?.unpricedCalls) && (e12.runId ? n3.set(e12.runId, e12) : eI(i2, e12)), "assistant" !== t11.role) continue;
        let r3 = t11.usage;
        r3 && (i2.input += r3.input, i2.output += r3.output, i2.cacheRead += r3.cacheRead, i2.cacheWrite += r3.cacheWrite, i2.cost += r3.cost?.total ?? 0, ej(t11) && (i2.contextTokens = r3.input + r3.cacheRead + r3.cacheWrite));
      }
      for (let e12 of n3.values()) eI(i2, e12);
      for (let e12 of t10) for (let t11 of e12.entries ?? []) ek(i2, t11);
      return i2;
    })(r2, l2);
    if (!(0, eb.L)() || !(c2.input > 0 || c2.output > 0 || c2.cacheRead > 0 || c2.cacheWrite > 0 || c2.cost > 0 || c2.unpricedEntries > 0)) return null;
    let u2 = ((e11) => {
      for (let t10 = e11.length - 1; t10 >= 0; t10--) {
        let i2 = e11[t10];
        if ("assistant" === i2.role && ej(i2)) return { model: i2.model };
      }
      return null;
    })(r2), f2 = a2?.model?.id ?? u2?.model, p2 = a2?.subagentModels?.writer, h2 = [...f2 ? [{ label: "Model", value: f2 }] : [], ...u2 && f2 && u2.model !== f2 ? [{ label: "Last turn", value: u2.model }] : [], ...a2?.thinkingLevel ? [{ label: "Thinking", value: a2.thinkingLevel }] : [], ...p2?.model ? [{ label: "Writer model", value: p2.model }] : [], ...p2?.thinking ? [{ label: "Writer thinking", value: p2.thinking }] : [], ...a2?.imageModel ? [{ label: "Image model", value: a2.imageModel }] : [], ...a2?.deepResearch ? [{ label: "Deep research", value: "on" }] : []], x2 = [{ label: "Context", value: eE(c2.contextTokens) }, { label: "Input \u2191", value: eE(c2.input) }, { label: "Output \u2193", value: eE(c2.output) }, { label: "Cache read R", value: eE(c2.cacheRead) }, { label: "Cache write W", value: eE(c2.cacheWrite) }, { label: "Cost", value: eM(c2.cost) }, ...c2.unpricedEntries > 0 ? [{ label: "Unpriced", value: String(c2.unpricedEntries) }] : []];
    return (0, t.jsx)(q.f, { justify: "flex-end", px: eT.C, pt: 1, children: (0, t.jsxs)(ec.f, { trigger: "hover", placement: "top-end", openDelay: 200, isLazy: true, children: [(0, t.jsx)(eh.f, { children: (0, t.jsx)(V.f, { as: "span", fontSize: "xs", fontFamily: "mono", color: o2, cursor: "default", noOfLines: 1, children: (s2 = [], c2.input && s2.push(`\u2191${eW(c2.input)}`), c2.output && s2.push(`\u2193${eW(c2.output)}`), c2.cacheRead && s2.push(`R${eW(c2.cacheRead)}`), c2.cacheWrite && s2.push(`W${eW(c2.cacheWrite)}`), [`ctx ${eW(c2.contextTokens)}`, s2.join(" "), eM(c2.cost)].filter(Boolean).join(" \xB7 ")) }) }), (0, t.jsxs)(ep.f, { w: "auto", minW: "180px", fontSize: "xs", children: [(0, t.jsx)(eu.f, {}), (0, t.jsx)(ef.f, { children: (0, t.jsxs)(Y.f, { align: "stretch", spacing: 1, children: [h2.map((e11) => (0, t.jsxs)(i.f, { justify: "space-between", spacing: 6, children: [(0, t.jsx)(V.f, { color: d2, children: e11.label }), (0, t.jsx)(V.f, { fontFamily: "mono", children: e11.value })] }, e11.label)), h2.length > 0 && (0, t.jsx)(ed.f, { my: 1 }), x2.map((e11) => (0, t.jsxs)(i.f, { justify: "space-between", spacing: 6, children: [(0, t.jsx)(V.f, { color: d2, children: e11.label }), (0, t.jsx)(V.f, { fontFamily: "mono", children: e11.value })] }, e11.label))] }) })] })] }) });
  };
  var eP = e.i(723759), eL = e.i(687415), eO = e.i(421937), ez = e.i(486634), e_ = e.i(278547), eD = e.i(921610);
  e.i(574930);
  var eA = e.i(139286), eA = eA;
  e.i(323641);
  var eF = e.i(829789), eH = e.i(652474), eX = e.i(973886), eN = e.i(736386);
  let eB = ({ client: e10, sessionId: i2 }) => {
    let { product: n2, openUpsellModal: r2 } = (0, eN.l)(), s2 = (0, ex.L)(e10, i2, ["messages"])?.messages, [l2, a2] = (0, z.useState)(null), o2 = s2?.findLast((e11) => "toolResult" === e11.role && e11.toolName === eF.f.MediaSearch);
    if (n2 || o2?.role !== "toolResult" || o2.isError) return null;
    let d2 = (0, eA.R)(o2), c2 = `${i2}:${o2.toolCallId}`;
    return d2?.status !== "unavailable" || true !== d2.upgradeRequired || l2 === c2 ? null : (0, t.jsx)(eU, { onUpgrade: () => r2({ targetFeature: null, targetProduct: eH.PRODUCT_KEY_PLUS, segmentEvent: er.o.GAMMA_UPSELL_CALLOUT_MEDIA_SEARCH, upsellLocation: "mediaSearch" }), onDismiss: () => a2(c2) });
  }, eU = ({ onUpgrade: e10, onDismiss: i2 }) => {
    let n2 = !!(0, ee.U)();
    return (0, t.jsx)(eX.v, { status: "neutral", title: n2 ? (0, t.jsx)(h.O, { id: "Dp5LWi", values: { PLUS_PROPER_NOUN: en.cb }, components: { 0: (0, t.jsx)("br", {}) } }) : (0, t.jsx)(h.O, { id: "sUN6i3", values: { PLUS_PROPER_NOUN: en.cb } }), subtitle: n2 ? (0, t.jsx)(h.O, { id: "SRtDQy" }) : (0, t.jsx)(h.O, { id: "5900eT" }), cta: (0, t.jsx)(h.O, { id: "qmiOss", values: { PLUS_PROPER_NOUN: en.cb } }), onClick: e10, upsell: true, onDismiss: i2 });
  };
  e.s(["f", 0, eB], 161411);
  var eq = e.i(900515), eV = e.i(491210), eG = e.i(135715), eK = e.i(655942);
  let eY = (e10, t10) => t10 ? { ...e10, quickEditId: t10 } : e10;
  e.s(["f", 0, eY], 610285);
  var eZ = e.i(654570), eQ = e.i(322040), eJ = e.i(929966);
  let e0 = (e10) => {
    let t10 = (0, z.useRef)(null);
    return (0, z.useMemo)(() => {
      let i2 = (0, eJ.C)(e10);
      return i2 && t10.current?.revision === i2.revision ? t10.current : (t10.current = i2, i2);
    }, [e10]);
  };
  e.s(["f", 0, e0], 256049);
  var e1 = e.i(792958), e2 = e.i(76810), e4 = e.i(98926), e8 = e.i(432171), e3 = e.i(976154), e6 = e.i(892578), e5 = e.i(803972), e9 = e.i(193882), e7 = e.i(226984), te = e.i(275885), tt = e.i(985960), ti = e.i(348978);
  let tn = ({ messages: e10, workspaceId: t10, onResolved: i2, declinedConnectorOffers: n2 = {}, onDeclined: r2 }) => {
    let s2 = (0, K.f)(), l2 = (0, e4.f)(), a2 = (0, z.useRef)(i2);
    a2.current = i2;
    let o2 = (0, z.useRef)(false), d2 = (0, z.useRef)(null);
    (0, z.useEffect)(() => (o2.current = false, () => {
      o2.current = true, d2.current?.abort(), d2.current = null;
    }), []);
    let c2 = (0, z.useRef)(false), u2 = (0, z.useCallback)(() => {
      c2.current = true;
    }, []), [f2, p2] = (0, z.useState)(() => /* @__PURE__ */ new Set()), [h2, m2] = (0, z.useState)(() => /* @__PURE__ */ new Map()), b2 = (0, z.useRef)(null), g2 = (0, z.useMemo)(() => (0, e1.j)(e10), [e10]), v2 = (0, z.useMemo)(() => g2.filter((e11) => !f2.has(e11.resolutionId) && n2[e11.providerIdentifier] !== e11.resolutionId), [g2, f2, n2]), j2 = v2.some((e11) => "action" === e11.kind), w2 = v2.filter((e11) => "action" === e11.kind).map((e11) => `${e11.resolutionId}:${e11.action}`).join("\n"), [S2, k2] = (0, z.useState)(null), y2 = (0, z.useRef)(0), { data: C2, error: I2, networkStatus: R2, refetch: W2 } = (0, e8.t)(e5.B, { variables: { workspaceId: t10 ?? "" }, skip: !t10 || !j2, fetchPolicy: "cache-and-network", notifyOnNetworkStatusChange: true }), E2 = (0, z.useCallback)(async () => {
      if (!t10 || !w2) return;
      let e11 = y2.current + 1;
      y2.current = e11;
      try {
        await W2();
      } catch {
        return;
      }
      y2.current === e11 && k2(w2);
    }, [w2, W2, t10]);
    (0, z.useEffect)(() => {
      if (!t10 || !w2) {
        y2.current += 1;
        return;
      }
      E2();
    }, [w2, E2, t10]), (0, z.useEffect)(() => {
      if (!t10 || !j2) return;
      let e11 = () => {
        "visible" === document.visibilityState && E2();
      };
      return document.addEventListener("visibilitychange", e11), () => {
        document.removeEventListener("visibilitychange", e11);
      };
    }, [j2, E2, t10]);
    let M2 = (0, z.useMemo)(() => {
      let e11 = /* @__PURE__ */ new Set();
      if (S2 !== w2 || R2 !== e2.L.ready || I2) return e11;
      for (let t11 of C2?.mcpIntegrations ?? []) t11.status === e3.eh.Connected && t11.enabled && (t11.provider ? e11.add((0, e6.U)({ kind: "provider", provider: t11.provider })) : t11.customMcpServerId && e11.add((0, e6.U)({ kind: "custom", serverId: t11.customMcpServerId })));
      return e11;
    }, [w2, C2, I2, R2, S2]), T2 = (0, z.useMemo)(() => v2.filter((e11) => "action" !== e11.kind || !M2.has((0, e6.U)(e11.provider)) || true === e11.discoveryFailed), [v2, M2]), { runOAuthFlow: $2, cancelOAuthFlow: P2 } = (0, ti.b)({ workspaceId: t10 ?? "", connectingLabel: x.X._({ id: "JrFTcr" }) }), L2 = (0, z.useCallback)((e11, t11) => {
      m2((i3) => new Map(i3).set(e11, t11));
    }, []), O2 = (0, z.useCallback)((e11) => {
      m2((t11) => {
        let i3 = new Map(t11);
        return i3.delete(e11), i3;
      });
    }, []), _2 = (0, z.useCallback)((e11) => {
      let t11 = g2.find((t12) => t12.resolutionId === e11);
      t11 && r2?.(t11.providerIdentifier, e11) !== false && p2((t12) => new Set(t12).add(e11));
    }, [g2, r2]), D2 = (0, z.useCallback)((e11, t11) => {
      p2((t12) => new Set(t12).add(e11.resolutionId));
      let i3 = e11.displayName;
      s2({ title: x.X._({ id: "p9xtyE", values: { displayName: i3 } }), description: ((e12) => {
        let t12 = e12.displayName;
        switch (e12.action) {
          case "connect":
            return x.X._({ id: "6D-eGE", values: { displayName: t12 } });
          case "reconnect":
            return x.X._({ id: "Ps-9BV", values: { displayName: t12 } });
          case "enable":
            return x.X._({ id: "aF66TT", values: { displayName: t12 } });
        }
      })(e11), status: "success", position: "top", duration: 5e3, isClosable: true }), t11 && a2.current?.(e11);
    }, [s2]);
    return { resolutions: T2, statuses: h2, performAction: (0, z.useCallback)(async (e11, i3) => {
      if (!t10) return;
      let n3 = b2.current;
      if (n3) {
        if (n3.action.resolutionId !== e11.resolutionId || "enable" === n3.action.action || "enable" === e11.action) return;
        P2();
      }
      let r3 = { action: e11 };
      b2.current = r3, c2.current = false, L2(e11.resolutionId, "performing");
      try {
        if ("enable" === e11.action) {
          let i4 = new AbortController();
          d2.current = i4;
          try {
            "custom" === e11.provider.kind ? await (0, e9.f)({ client: l2, workspaceId: t10, serverId: e11.provider.serverId, enabled: true, signal: i4.signal }) : await (0, e7.f)({ workspaceId: t10, provider: e11.provider.provider, enabled: true, signal: i4.signal });
          } finally {
            d2.current === i4 && (d2.current = null);
          }
          if (o2.current) return;
          D2(e11, !c2.current), O2(e11.resolutionId);
          return;
        }
        let n4 = await $2(e11.provider, { instanceUrl: i3?.instanceUrl });
        if (b2.current !== r3) return;
        "ready" === n4 ? (D2(e11, !c2.current), O2(e11.resolutionId)) : "popupBlocked" === n4 ? L2(e11.resolutionId, "popupBlocked") : O2(e11.resolutionId);
      } catch (i4) {
        if (o2.current || b2.current !== r3) return;
        (({ operation: e12, provider: t11, workspaceId: i5, error: n4 }) => {
          te.y(n4, { level: "warning", fingerprint: ["agent-connector-action", e12], extra: { provider: "provider" === t11.kind ? (0, tt.$)(t11.provider) : (0, e6.U)(t11), operation: e12, workspaceId: i5 } });
        })({ operation: "enable" === e11.action ? "enable_connector" : "oauth_connector", provider: e11.provider, workspaceId: t10, error: i4 }), L2(e11.resolutionId, "failed");
      } finally {
        b2.current === r3 && (b2.current = null);
      }
    }, [P2, O2, l2, D2, $2, L2, t10]), dismissResolution: _2, suppressInFlightWake: u2 };
  };
  e.s(["f", 0, tn], 514511);
  var tr = e.i(182684);
  e.i(709366);
  var ts = e.i(455437);
  let tl = ({ pending: e10, sessionId: t10, messages: i2, isStreaming: n2 }) => {
    let r2 = e10 && (e10.sessionId === t10 || null === e10.sessionId) ? e10 : null, s2 = null !== r2 && i2.slice(r2.baselineMessageCount).some((e11) => "user" === e11.role), l2 = null !== r2 && !(0, ts.f)(r2.content.prompt);
    return { pendingBubble: s2 || !l2 ? null : r2, showSettingUp: null !== r2 && r2.settingUp && !n2 };
  };
  e.s(["f", 0, tl], 437417);
  var ta = e.i(491243), to = e.i(90968), td = e.i(124896), tc = e.i(55155), tu = e.i(297669), tf = e.i(714057), tp = e.i(934360), th = e.i(372845), tx = e.i(990820);
  function tm(e10) {
    let i2 = (0, _.L)();
    return i2 ? (0, t.jsx)(tb, { ...e10, controller: i2 }) : (0, t.jsx)(t.Fragment, { children: e10.children });
  }
  function tb({ sessionId: e10, known: i2, children: n2, controller: r2 }) {
    let s2 = (0, _.G)(), { user: l2, currentWorkspace: a2 } = (0, C.G)();
    return l2 && a2 ? (0, t.jsxs)(th.i, { owner: r2, scope: { memberId: l2.id, workspaceId: a2.id, surface: tp.h.Agent, sessionId: e10 }, known: i2, adapter: { list: (t10) => (0, tx.x)(e10, a2.id, t10), resume: async (t10, i3) => {
      let n3 = async () => {
        let n4 = r2.sessionAction(e10, "resume-connector-approval", i3);
        if (!n4) throw Error("Connector approval action is unavailable");
        await n4.run({ approvalId: t10.id, toolCallId: t10.toolCallId });
      };
      try {
        await n3();
      } catch (s3) {
        if (!(s3 instanceof L.s && 409 === s3.status && "session is busy" === s3.message) || await r2.waitForTurnToFinish(e10, i3)) throw s3;
        try {
          await n3();
        } catch (n4) {
          throw i3.aborted || Z.f.logger.warn("agent.connector_approval.resume_failed", { harness_session_id: e10, approval_id: t10.id, status: n4 instanceof L.s ? n4.status : null, error: n4 instanceof Error ? n4.message : String(n4) }), n4;
        }
      }
    }, update: () => {
    }, getResumeDisabledReason: () => s2 ? x.X._({ id: "mSSO3-" }) : null, onInvalidate: (e11) => r2.connectorApprovalEvents.on("interrupt", e11) }, children: [(0, t.jsx)(tg, { controller: r2 }), n2] }, `${l2.id}:${a2.id}:${e10}`) : (0, t.jsx)(t.Fragment, { children: n2 });
  }
  function tg({ controller: e10 }) {
    let t10 = (0, td.f)(e10.store, (e11) => e11.connStatus), i2 = (0, th.c)();
    return (0, z.useEffect)(() => {
      "connected" === t10 && i2?.refresh();
    }, [t10]), null;
  }
  var tv = e.i(438821), tj = e.i(194834), tw = e.i(669817);
  let tS = [], tk = (e10) => e10.timestamp ?? 0, ty = (0, z.memo)(function({ client: e10, sessionId: i2, ...n2 }) {
    let r2 = (0, ex.L)(e10, i2, ["messages", "streamingMessage", "toolUpdates", "toolResults", "isStreaming", "errorMessage", "stopReason"]), s2 = (0, td.f)(tj.q, (e11) => e11[i2] ?? tj.r), l2 = r2?.messages ?? tS, a2 = (0, z.useMemo)(() => s2.length > 0 ? ((e11, t10) => {
      let i3 = [], n3 = 0;
      for (let r3 of e11) {
        for (; n3 < t10.length && tk(t10[n3]) < tk(r3); ) i3.push(t10[n3++]);
        i3.push(r3);
      }
      return [...i3, ...t10.slice(n3)];
    })(l2, s2) : l2, [l2, s2]), o2 = r2?.isStreaming ?? false, { footer: d2 } = n2, c2 = !!(0, tc.K)(i2), u2 = (0, z.useMemo)(() => c2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(tv.q, { sessionId: i2, secondary: o2 }), d2] }) : d2, [c2, o2, i2, d2]), f2 = (0, tw.H)(r2), p2 = "high" === (0, _.l)();
    return (0, t.jsx)(tm, { sessionId: i2, known: (function(e11, t10) {
      let i3 = /* @__PURE__ */ new Map();
      for (let n3 of [...e11, ...Object.values(t10 ?? {})]) {
        if ("toolResult" !== n3.role) continue;
        let e12 = (0, tf.f)(n3.details);
        e12 && i3.set(e12.id, e12);
      }
      return [...i3.values()];
    })(r2?.messages ?? tS, r2?.toolResults), children: (0, t.jsx)(tu.f, { ...n2, messages: a2, streamingMessage: r2?.streamingMessage, toolUpdates: r2?.toolUpdates, toolResults: r2?.toolResults, footer: u2, isStreaming: o2, slowModelMessage: f2, showThinking: p2, errorMessage: r2?.errorMessage, stopReason: r2?.stopReason ?? null }) });
  });
  e.s(["f", 0, ty], 514633);
  var tC = e.i(884501);
  let tI = ({ client: e10, sessionId: t10, source: i2, cta: n2, clearCta: r2, submit: s2, turnBusy: l2, blockedReason: a2 }) => {
    let o2 = (0, ex.a)(e10, t10)?.planMode === false && null !== (0, eQ.N)(e10, t10), d2 = (0, z.useRef)(() => {
    });
    d2.current = () => {
      if (!n2 || o2) return;
      let l3 = (0, eQ.N)(e10, t10), a3 = l3 ? (0, el.V)(l3) : null;
      (0, el.k)({ ...(0, eQ.W)(e10, t10), source: i2, directoryHash: a3, ...(0, tC.b)(t10, a3), ctaLabel: n2.label }), r2(), s2(n2.message, []).catch((e11) => {
        console.warn("[agentSession] cta send failed", e11);
      });
    };
    let c2 = (0, z.useCallback)(() => d2.current(), []);
    return { ctaLabel: o2 ? null : n2?.label ?? null, ctaDisabledReason: a2 ?? (l2 ? x.X._({ id: "6QdW8I" }) : void 0), onCtaClick: c2 };
  };
  e.s(["f", 0, tI], 74989);
  let tR = (0, Q.default)(() => e.A(2216).then((e10) => e10.ConnectorResolutionCard), { loadableGenerated: { modules: [887589] } }), tW = [], tE = (0, z.memo)(function({ client: e10, handle: i2, onSubmit: n2, connStatus: r2, onOpenFile: s2, footer: l2, getClientContext: a2, composerPrefill: o2, pending: d2, researchRuns: c2, onOpenResearch: u2, composerBanner: f2 }) {
    let p2 = i2.sessionId, m2 = eB({ client: e10, sessionId: p2 }), b2 = (0, ea.p)("mediaSearch"), g2 = "hide" === b2 ? null : "show" === b2 ? m2 ?? (0, t.jsx)(eo.n, {}) : m2, v2 = (0, e_.G)(), j2 = (0, ez.P)(), w2 = (0, ea.p)("hostNotice"), S2 = (0, eO.p)(), k2 = (0, ea.p)("cardCap"), y2 = (0, ea.B)(!!f2 && !!S2, k2), I2 = (0, _.H)((e11) => e11.sandboxDied), R2 = (0, ea.p)("sandboxDied"), W2 = y2 || !!g2 || (0, ea.B)(I2 || "error" === r2, R2), E2 = (0, K.f)(), M2 = (0, ex.L)(e10, p2, ["messages", "isStreaming", "errorMessage", "deepResearch"]), T2 = (0, es.T)(), $2 = (0, _.j)(), P2 = (0, _.H)((e11) => e11.uiReadOnly), O2 = (0, _.H)((e11) => e11.composerAttachRequest), D2 = (0, _.H)((e11) => e11.pendingDeepResearch), A2 = (0, _.H)((e11) => e11.outbox.some(({ id: t10, request: i3 }) => void 0 !== i3.requestId && "sending" === e11.queuedMessageStateById.get(t10))), F2 = M2?.deepResearch ?? false;
    null !== D2 && (F2 = D2);
    let { cta: H2, panes: X2, declinedConnectorOffers: N2 } = (0, em.P)(e10, p2, ["cta", "panes", "declinedConnectorOffers"]), { clearCta: B2, declineConnectorOffer: Q2 } = (0, em.t)(e10, p2, $2.canEditUi), ed2 = (0, eG.f)(e10), { currentWorkspace: ec2 } = (0, C.G)(), eu2 = (0, G.W)((0, eg.u)("muted"), "gray.400"), ef2 = (0, eV.C)({ onOpen: s2, files: i2.files }), ep2 = (0, z.useCallback)((e11) => i2.files.url(e11), [i2]), eh2 = (0, z.useRef)(X2);
    eh2.current = X2;
    let eb2 = (0, z.useCallback)(() => eh2.current, []), { onboardingAttachTip: ev2, dismissOnboardingAttachTip: ej2 } = (0, eD.d)({ handle: i2, sessionId: p2, agentState: M2 }), [ew2, eS2] = (0, z.useState)(0), ek2 = (0, z.useCallback)(() => {
      eS2((e11) => e11 + 1), ej2();
    }, [ej2]), ey2 = M2?.isStreaming ?? false, eC2 = (0, eZ.b)(), eI2 = (0, z.useCallback)((e11) => eC2?.setLiveStatus(e11), [eC2]);
    (0, z.useEffect)(() => {
      if (!eC2) return;
      let e11 = i2.subscribe((e12) => {
        "agent_start" === e12.type && eC2.startInlineRun(), "agent_end" === e12.type && eC2.endInlineRun();
      });
      return () => {
        e11(), eC2.clearInlineTracking();
      };
    }, [i2, eC2]), (0, z.useEffect)(() => {
      ("reconnecting" === ed2 || "closed" === ed2) && eC2?.clearInlineTracking();
    }, [ed2, eC2]);
    let eR2 = async (e11, t10, i3, r3, s3) => {
      ek2();
      let l3 = r3?.requestId, a3 = eC2?.beginInlineTracking(l3), o3 = { selectedSkills: s3, inline: eC2 && void 0 !== l3 ? { targetingEvents: eC2, requestId: l3 } : void 0, exclusiveTurn: void 0 !== r3 };
      try {
        if (n2) return await n2(e11, t10, i3, o3);
        return await $2.sendMessage(e11, t10, i3, o3);
      } catch (e12) {
        throw a3 && eC2?.rejectInlineTracking(a3), e12;
      }
    }, eW2 = (0, z.useRef)(eR2);
    (0, z.useEffect)(() => {
      eW2.current = eR2;
    });
    let eE2 = (0, z.useCallback)((e11) => eW2.current(e11, []), []), { creditWarning: eM2, isBlocking: eA2 } = (0, eK.T)(), eF2 = (0, _.U)(), eH2 = (0, _.G)(), eX2 = eF2.isAwaitingRun, eN2 = (e11) => eF2.enqueue({ ...e11, targetingEvents: eC2 ?? void 0 }), eU2 = tn({ declinedConnectorOffers: N2, onDeclined: Q2, messages: M2?.messages ?? tW, workspaceId: ec2?.id, onResolved: (e11) => {
      "error" !== $2.store.getState().connStatus && (ek2(), eN2({ content: (0, e1.D)(e11), attachments: [], clientContext: { interactive: true } }));
    } }), { resolutions: eJ2, statuses: e22, performAction: e42, dismissResolution: e82 } = eU2, e32 = e0(M2?.messages ?? tW), e62 = (0, ei.f)(), e52 = e62.blocksExistingSessions ? e62.blockedReason : void 0, e92 = (0, _.H)((e11) => e11.connectError), { retainedError: e72, blockedReason: te2, sendBlockedReason: tt2 } = (0, eP.Y)(r2, e92), ti2 = (0, eZ.R)(), ts2 = (e11) => ({ clientContext: eY(a2(), e11), targetCapture: ti2?.capture() }), td2 = async (e11, t10, i3, n3) => {
      let { clientContext: r3, targetCapture: s3 } = ts2(i3);
      await eR2(e11, t10, r3, void 0, n3), ti2?.release(s3);
    }, [tc2, tu2] = (0, z.useState)(() => eC2?.isInlineEditPending() ?? false), tf2 = (0, z.useRef)(async () => {
    });
    tf2.current = async (t10, i3, n3 = [], s3, l3) => {
      let o3 = (0, eK.A)(eM2);
      if (o3) throw Error(o3);
      if (tt2) throw Error(tt2);
      if (e52) throw Error(e52);
      let d3 = (({ sendAwaitingRun: e11, isStreaming: t11, isFlushing: i4 }) => e11 || t11 || i4)({ sendAwaitingRun: eX2, isStreaming: ey2, isFlushing: eF2.isFlushing });
      (0, el.Y)({ ...(0, eQ.W)(e10, p2), hasText: true, quickEdit: s3, selectionId: l3, resume: "preview" === r2, queued: d3, fileCount: n3.length, templateCount: 0, gammaCount: 0 }), await eR2(t10, n3, eY(a2(), s3), { requestId: i3 }), tu2(true);
    }, (0, z.useEffect)(() => eC2?.on("inlineEditDelivered", () => tu2(true)), [eC2]), (0, z.useEffect)(() => {
      if (!eC2) return;
      let e11 = (...e12) => tf2.current(...e12);
      return eC2.setInlineSubmit(e11), () => eC2.clearInlineSubmit(e11);
    }, [eC2]);
    let tp2 = (({ sendAwaitingRun: e11, isStreaming: t10, isFlushing: i3 }) => e11 || t10 || i3)({ sendAwaitingRun: eX2, isStreaming: ey2, isFlushing: eF2.isFlushing }), th2 = void 0 !== M2;
    (0, z.useEffect)(() => {
      !th2 || tp2 || A2 || tu2(false);
    }, [th2, tp2, A2]);
    let tx2 = (({ inlineSent: e11, sendAwaitingRun: t10, isStreaming: i3, isFlushing: n3, outboxInlineEdit: r3 }) => r3 || e11 && (({ sendAwaitingRun: e12, isStreaming: t11, isFlushing: i4 }) => e12 || t11 || i4)({ sendAwaitingRun: t10, isStreaming: i3, isFlushing: n3 }))({ inlineSent: tc2, sendAwaitingRun: eX2, isStreaming: ey2, isFlushing: eF2.isFlushing, outboxInlineEdit: A2 });
    (0, z.useEffect)(() => {
      th2 && eC2?.setInlineEditPending(tx2);
    }, [th2, tx2, eC2]);
    let { ctaLabel: tm2, ctaDisabledReason: tb2, onCtaClick: tg2 } = tI({ client: e10, sessionId: p2, source: "chat_cta", cta: H2, clearCta: B2, submit: td2, turnBusy: ey2 || eF2.isFlushing || eX2, blockedReason: te2 ?? e52 ?? (0, eK.A)(eM2) }), tv2 = "connecting" === ed2 || "idle" === ed2, { pendingBubble: tj2, showSettingUp: tw2 } = tl({ pending: d2 ?? null, sessionId: p2, messages: M2?.messages ?? tW, isStreaming: ey2 }), tS2 = (0, z.useMemo)(() => {
      let e11 = eJ2.at(-1);
      if (e11) return { resolutionId: e11.resolutionId, card: (0, t.jsx)(U.f, { px: eT.C, py: 1, children: (0, t.jsx)(tR, { resolutions: eJ2, statuses: e22, onAction: e42, onDismiss: e82, isDismissDisabled: P2 }) }) };
    }, [eJ2, e22, e42, e82, P2]), tk2 = (0, z.useMemo)(() => tj2 || tw2 || eF2.pending.length > 0 ? (0, t.jsxs)(t.Fragment, { children: [tj2 && (0, t.jsx)(ta.S, { pending: tj2, onOpenRef: s2 }), tw2 && d2 && (0, t.jsx)(ta.k, { line: d2.setupLine }), eF2.pending.length > 0 && (0, t.jsx)(ta.i, { rows: eF2.pending, onOpenRef: s2 })] }) : void 0, [tj2, d2, tw2, eF2.pending, s2]), tC2 = (0, z.useMemo)(() => (0, t.jsxs)(Y.f, { pt: 12, px: eT.C, spacing: 3, color: eu2, children: [(0, t.jsx)(U.f, { color: (0, eg.u)("primary"), fontSize: "20px", children: (0, t.jsx)(J.f, {}) }), (0, t.jsx)(V.f, { fontSize: "sm", textAlign: "center", children: tv2 ? (0, t.jsx)(h.O, { id: "ogp5OK" }) : (0, t.jsx)(h.O, { id: "3R_s8Z", values: { GAMMA_ARTIFACT_PROPER_NOUN: en.rS } }) })] }), [tv2, eu2]), tE2 = (0, et.S)("agentDetachedAlerts"), tM2 = (0, t.jsxs)(t.Fragment, { children: ["hide" !== k2 && ("show" !== k2 || S2 ? f2 && (0, t.jsx)(U.f, { mx: 1, flexShrink: 0, children: f2 }) : (0, t.jsx)(U.f, { mx: 1, flexShrink: 0, children: (0, t.jsx)(eo.M, {}) })), g2 && (0, t.jsx)(U.f, { mx: 1, flexShrink: 0, children: g2 }), "show" === R2 ? (0, t.jsx)(eo.t, {}) : "hide" !== R2 && (0, t.jsx)(to.f, { sessionId: p2, attached: true, onOpenFile: s2, yieldDormant: (0, ea.B)(!!j2?.node, w2) })] }), tT2 = [(0, ea.e)("cardCap", "hide" !== k2 && ("show" !== k2 || S2 ? f2 : (0, t.jsx)(eo.M, {}))), (0, ea.e)("mediaSearch", g2), (0, ea.e)("sandboxDied", "show" === R2 ? (0, t.jsx)(eo.t, {}) : "hide" !== R2 && (0, t.jsx)(to.f, { sessionId: p2, onOpenFile: s2, yieldDormant: (0, ea.B)(!!j2?.node, w2) }))];
    return (0, t.jsx)(tr.x, { onChange: eI2, children: (0, t.jsxs)(q.f, { direction: "column", h: "100%", w: "100%", minW: 0, ps: 3, pe: 0, pb: 4, children: [(0, t.jsx)(ty, { client: e10, sessionId: p2, researchRuns: c2, onOpenResearch: u2, onOpenFile: s2, footer: tk2, connectorResolution: tS2, todos: e32, sentCount: ew2, ctaLabel: tm2, ctaDisabledReason: tb2, onCtaClick: tg2, fileUrl: ep2, files: i2.files, onSendMessage: e72 || (0, eq.d)(r2) ? void 0 : eE2, renderAriLink: ef2, emptyState: tC2, panes: X2, getPanes: eb2, turnRatingSessionId: eF2.isFlushing || eX2 || eF2.pending.length > 0 || eA2 ? null : p2 }), l2 && (0, t.jsx)(U.f, { flexShrink: 1, minH: 0, overflowY: "auto", children: l2 }), (0, t.jsx)(e$, { messages: M2?.messages ?? tW, client: e10, sessionId: p2 }), (0, t.jsx)(U.f, { display: "contents", sx: { "--composer-attached-radius": `${(0, e_.F)(v2)}px` }, children: (0, t.jsxs)(ee.i, { children: [!tE2 && tM2, (0, t.jsx)(eL.f, { onSubmit: td2, isStreaming: ey2, agentBusy: eH2, onboardingAttachTip: ev2, onStop: () => {
      $2.connectorApprovalEvents.emit("interrupt", {}), eU2.suppressInFlightWake(), e72 || i2.abort().catch((e11) => {
        Z.f.logger.warn("agent.stop.failed", { harness_session_id: p2, surface: "desktop", status: e11 instanceof L.s ? e11.status : null }), E2({ title: x.X._({ id: "2zXn4I" }), status: "error", position: "top", duration: 5e3, isClosable: true });
      });
    }, deepResearch: { enabled: F2, onToggle: (e11) => {
      $2.setDeepResearch(e11), T2?.track(e11 ? er.o.AGENT_ENTRY_DEEP_RESEARCH_ENABLED : er.o.AGENT_ENTRY_DEEP_RESEARCH_DISABLED, { surface: er.Q.SESSION });
    } }, queue: { ...eF2, enqueue: (e11, t10, i3, n3) => {
      ek2();
      let { clientContext: r3, targetCapture: s3 } = ts2(i3);
      eN2({ content: e11, attachments: t10, selectedSkills: n3, clientContext: r3 }), ti2?.release(s3);
    } }, sendDisabled: !!tt2 || e62.blocksExistingSessions, resume: "preview" === r2, onPrepareResume: $2.prepareResume, sendDisabledReason: tt2 ?? e52, creditWarning: eM2, sessionId: p2, client: e10, richInput: true, prefill: o2, attachRequest: O2, onAttachRequestHandled: $2.clearComposerAttachRequest, onStagedRefsChange: $2.setComposerStagedRefs, hostNoticeBlocked: W2, alerts: tE2 ? tT2 : void 0 })] }) })] }) });
  });
  e.s(["f", 0, tE], 922998);
  var tM = e.i(84178);
  e.s(["f", 0, (e10, { layoutOverride: t10, isPaneVisible: i2 } = {}) => {
    let n2 = (0, tM.k)(), r2 = t10 ?? n2, s2 = (0, z.useRef)(/* @__PURE__ */ new Map()), l2 = (0, z.useRef)({ panes: e10, viewportLayout: r2, isPaneVisible: i2 });
    (0, z.useEffect)(() => {
      l2.current = { panes: e10, viewportLayout: r2, isPaneVisible: i2 };
    });
    let a2 = (0, z.useCallback)(() => {
      let { panes: e11, viewportLayout: t11, isPaneVisible: i3 } = l2.current, n3 = e11.flatMap((e12, t12) => {
        if (i3 && !i3(t12)) return [];
        let n4 = e12.tabs.find((t13) => t13.id === e12.activeTabId);
        if (!n4) return [];
        let r3 = s2.current.get(n4.id)?.(n4);
        return [{ tabId: n4.id, ref: n4.ref, description: r3?.summary ?? "", ...r3?.selection ? { selection: r3.selection } : {}, ...r3?.cardOrder ? { cardOrder: r3.cardOrder } : {}, ...r3?.cardsInView ? { cardsInView: r3.cardsInView } : {}, ...r3?.currentCardId ? { currentCardId: r3.currentCardId } : {} }];
      });
      return { ...(0, tM.Z)(t11), ...n3.length > 0 ? { tabViews: n3 } : {} };
    }, []);
    return { describers: s2.current, getPromptClientContext: a2 };
  }], 55683);
  var tT = e.i(713006), t$ = e.i(784339), tP = e.i(288139), tL = e.i(107059), tO = e.i(565355);
  e.s(["f", 0, ({ client: e10, handle: t10, filesManager: i2, maxPanes: n2 }) => {
    let r2, s2 = t10.sessionId, l2 = (0, _.j)(), a2 = (0, K.f)(), o2 = (0, _.H)((e11) => e11.uiReadOnly), d2 = (0, tO.q)(e10), c2 = (0, _.H)((e11) => e11.connStatus), u2 = (0, _.H)((e11) => e11.pendingMessage);
    (0, z.useEffect)(() => {
      i2.refreshAll();
    }, [i2, d2]);
    let f2 = (r2 = (0, z.useCallback)(() => (0, tP.f)(e10.store.getState().agents[s2]?.state), [e10, s2]), (0, z.useEffect)(() => {
      let t11 = () => {
        let e11 = r2();
        i2.setStreaming(e11?.path ?? null, e11?.content ?? null);
      };
      return t11(), e10.store.subscribe(t11);
    }, [e10, i2, r2]), (0, ex.F)(e10, s2, (e11) => (0, tP.f)(e11)?.path ?? null)), p2 = (0, z.useCallback)((e11) => {
      let t11 = l2.formSubmitter(e11);
      if (t11) return (e12, i3) => t11(e12, i3).catch((e13) => {
        e13 instanceof tT.$ || a2({ title: x.X._({ id: "dy7Fhi" }), description: e13 instanceof Error ? e13.message : void 0, status: "error" });
      });
    }, [l2, a2]), h2 = (0, t$.c)({ client: e10, sessionId: s2, maxPanes: n2, canEdit: l2.canEditUi, formSubmitter: p2 }), m2 = (0, _.H)((e11) => {
      let t11 = h2.form?.id, i3 = void 0 === t11 ? void 0 : e11.queuedMessageStateById.get((0, tL.f)(t11));
      return "sending" === i3 || "held" === i3;
    }), b2 = (0, z.useMemo)(() => m2 && h2.form ? { ...h2.form, status: "submitted" } : h2.form, [m2, h2.form]), g2 = { ...h2, form: b2 }, v2 = (0, z.useCallback)(() => {
      "preview" === c2 && l2.resumeChat(s2).catch((e11) => {
        a2({ title: x.X._({ id: "QrvH27" }), description: e11 instanceof Error ? e11.message : void 0, status: "error" });
      });
    }, [c2, l2, s2, a2]), j2 = (0, z.useMemo)(() => ({ ...g2.formControls, readOnly: o2, submitForm: (e11) => g2.formControls.submitForm({ ...e11, dormant: "preview" === c2 }), onFinished: v2 }), [g2.formControls, o2, v2, c2]);
    return { workspaceVersion: d2, connStatus: c2, pendingMessage: u2, streamingWritePath: f2, onFormFinished: v2, formControlsWithWake: j2, miniFormOpen: !!g2.form && "mini" === g2.form.surface && "dismissed" !== g2.form.status, tabs: g2, cta: g2.cta, clearCta: g2.clearCta };
  }], 763175);
  var tz = e.i(969641), t_ = e.i(344233), tD = e.i(229521), tA = e.i(940174), tF = e.i(526719), tH = e.i(758781), tX = e.i(592411), tN = e.i(830021), tB = e.i(229198);
  let tU = ({ viewableFiles: e10, panes: t10 }) => [...new Set([...e10.map((e11) => e11.ref), ...t10.flatMap((e11) => e11.tabs.map((e12) => e12.ref))].map(O.f))], tq = (e10) => {
    let t10 = (0, tX.f)(e10);
    return (0, tH.f)(t10);
  }, tV = (e10) => (0, tX.f)(e10)?.scheme === "form", tG = ({ provenance: e10 = [], viewableFiles: t10, panes: i2, paneIndex: n2, recentRefs: r2 = [], generations: s2 = tN.a, gammaRefByHtmlPage: l2 = {} }) => {
    let a2 = i2[n2], o2 = a2?.tabs ?? [], d2 = a2?.activeTabId ?? null, c2 = /* @__PURE__ */ new Map();
    for (let e11 of Object.values(l2)) {
      let t11 = (0, O.f)(e11);
      c2.set(t11, (c2.get(t11) ?? 0) + 1);
    }
    let u2 = (e11) => ((e12) => {
      let t11 = l2[(0, O.f)(e12)];
      if (void 0 === t11) return;
      let i3 = (0, O.f)(t11);
      return 1 === c2.get(i3) ? i3 : void 0;
    })(e11) ?? (0, O.f)(e11), f2 = /* @__PURE__ */ new Map();
    for (let e11 of r2) {
      let t11 = u2(e11.ref), i3 = f2.get(t11);
      (void 0 === i3 || e11.at > i3) && f2.set(t11, e11.at);
    }
    let p2 = (e11, t11, r3, s3, l3 = null, a3 = 0) => {
      let c3 = u2(e11), p3 = o2.filter((e12) => u2(e12.ref) === c3), h3 = p3.find((e12) => e12.id === d2) ?? p3[0], x3 = void 0 === h3 ? "closed" : h3.id === d2 ? "active" : "background", m3 = f2.get(c3), b3 = void 0 === m3 ? l3 : Math.max(m3, l3 ?? -1 / 0);
      return { ref: h3?.ref ?? e11, label: h3?.label ?? t11, view: h3?.view ?? r3, section: s3, depth: a3, openState: x3, tabId: h3?.id ?? null, otherPane: ((e12) => {
        for (let [t12, r4] of i2.entries()) {
          if (t12 === n2) continue;
          let i3 = r4.tabs.find((t13) => u2(t13.ref) === e12);
          if (i3) return { paneIndex: t12, tabId: i3.id };
        }
        return null;
      })(c3), lastActiveAt: b3 };
    }, h2 = /* @__PURE__ */ new Set(), x2 = (e11) => h2.has(u2(e11)), m2 = (e11) => {
      h2.add(u2(e11));
    }, b2 = [], g2 = [], v2 = [], j2 = e10.filter((e11) => "created" === e11.role && e11.archived), w2 = new Set(j2.map((e11) => u2(e11.ref))), S2 = new Set(j2.map((e11) => e11.fileId)), k2 = e10.filter((e11) => "created" === e11.role).length > 1;
    if (0 === n2) for (let e11 of i2.flatMap((e12) => e12.tabs)) tV(e11.ref) && (x2(e11.ref) || (m2(e11.ref), b2.push(p2(e11.ref, e11.label, (0, A.t)(e11.ref).id, "form"))));
    for (let t11 of e10) "created" === t11.role && (x2(t11.ref) || (m2(t11.ref), g2.push(p2(t11.ref, t11.title ?? (0, tB.b)(t11.ref).title, (0, A.t)(t11.ref).id, "created", t11.updatedAt))));
    for (let e11 of t10) {
      if (x2(e11.ref)) continue;
      let t11 = "created" === e11.category && tq(e11.ref), i3 = "brief" === e11.view, n3 = "imagine" === e11.view, r3 = "htmlWorkspaceFile" === e11.view, s3 = "brandBoard" === e11.view, l3 = "brandTemplates" === e11.view;
      (t11 || i3 || n3 || r3 || s3 || l3) && (m2(e11.ref), g2.push(p2(e11.ref, e11.label, e11.view, "created")));
    }
    for (let e11 of i2.flatMap((e12) => e12.tabs)) {
      if (x2(e11.ref)) continue;
      let t11 = (0, A.t)(e11.ref).id;
      "htmlWorkspaceFile" === t11 && (m2(e11.ref), g2.push(p2(e11.ref, e11.label, t11, "created")));
    }
    for (let e11 of [...r2].sort((e12, t11) => t11.at - e12.at)) tq(e11.ref) && (x2(e11.ref) || (m2(e11.ref), v2.push(p2(e11.ref, (0, tB.b)(e11.ref).title, (0, A.t)(e11.ref).id, "recents"))));
    let y2 = (e11, t11) => (t11.lastActiveAt ?? 0) - (e11.lastActiveAt ?? 0);
    if (g2.sort(y2), v2.sort(y2), k2) for (let e11 of s2.generations) e11.briefRef && e11.fileIds.length > 0 && e11.fileIds.every((e12) => S2.has(e12)) && w2.add(u2(e11.briefRef));
    let C2 = (e11) => k2 && w2.has(u2(e11.ref)), I2 = g2.filter(C2).map((e11) => ({ ...e11, section: "archived" }));
    return [...b2, ...tK(g2.filter((e11) => !C2(e11)), s2), ...v2.slice(0, 5), ...tK(I2, s2)];
  }, tK = (e10, t10) => {
    let i2 = /* @__PURE__ */ new Map(), n2 = /* @__PURE__ */ new Map();
    for (let t11 of e10) {
      let e11 = (0, tX.f)(t11.ref);
      (0, tH.f)(e11) ? i2.set(e11.fileId, t11) : "brief" === t11.view && n2.set((0, O.f)(t11.ref), t11);
    }
    let r2 = [], s2 = /* @__PURE__ */ new Set();
    for (let { generation: e11, children: l2 } of t10.generations.map((e12) => ({ generation: e12, children: e12.fileIds.map((e13) => i2.get(e13)).filter((e13) => void 0 !== e13) })).sort((e12, t11) => tY(t11.children) - tY(e12.children))) {
      if (null === e11.briefRef) continue;
      for (let e12 of l2) s2.add(e12.ref), r2.push(e12);
      let t11 = n2.get((0, O.f)(e11.briefRef));
      t11 && (s2.add(t11.ref), r2.push({ ...t11, lastActiveAt: Math.max(t11.lastActiveAt ?? 0, tY(l2)) || null, label: e11.slug, childCount: l2.length, depth: +(l2.length > 0), showRail: l2.length > 0 }));
    }
    return [...r2, ...e10.filter((e11) => !s2.has(e11.ref))];
  }, tY = (e10) => e10.reduce((e11, t10) => Math.max(e11, t10.lastActiveAt ?? 0), 0), tZ = (e10) => "active" === e10.openState ? "none" : "background" === e10.openState ? "activate" : e10.otherPane ? "move-here" : "open";
  e.s(["R", 0, tG, "f", 0, tU, "E", 0, tZ], 483595);
  var tQ = e.i(998296), tJ = e.i(148554);
  let t0 = ({ viewableFiles: e10, panes: t10 }) => {
    let i2 = (0, z.useMemo)(() => tU({ viewableFiles: e10, panes: t10 }), [e10, t10]), n2 = (0, tJ.f)(i2);
    return (0, z.useMemo)(() => {
      let e11 = {};
      return i2.forEach((t11, i3) => {
        let r2 = n2[i3];
        r2 && (e11[t11] = r2);
      }), e11;
    }, [i2, n2]);
  };
  e.s(["f", 0, t0], 743806);
  let t1 = (e10, t10) => {
    let i2 = e10.filter((e11) => "brief" === e11.view).map((e11) => (0, F.t)(e11.ref)).filter((e11) => null !== e11), [, n2] = (0, z.useState)(0), r2 = i2.join("\0");
    return (0, z.useEffect)(() => {
      let e11 = r2.split("\0").filter(Boolean).map((e12) => t10.subscribe(e12, () => n2((e13) => e13 + 1)));
      return () => e11.forEach((e12) => e12());
    }, [t10, r2]), e10.filter((e11) => {
      let i3 = (0, F.t)(e11.ref);
      if (i3 && (0, F.I)(i3)) return false;
      if ("brief" !== e11.view) return true;
      if (!i3) return false;
      let n3 = t10.getSnapshot(i3);
      return n3.loaded && !!(n3.content ?? "").trim();
    });
  };
  e.s(["f", 0, t1], 859169);
  var t2 = e.i(296343), t4 = e.i(214445), t8 = e.i(249424), t3 = e.i(13929);
  let t6 = (0, eg.u)("ink"), t5 = (0, eg.u)("muted"), t9 = (0, eg.u)("surface"), t7 = (0, eg.u)("faint"), ie = (0, eg.u)("canvas2"), it = (0, eg.u)("a1"), ii = "#1E57E8", ir = "420px", is = ["form", "created", "recents", "archived"], il = (e10) => "form" === e10 ? x.X._({ id: "lB5-sS" }) : "created" === e10 ? x.X._({ id: "XM8GW9" }) : "recents" === e10 ? x.X._({ id: "fpjFp6" }) : null, ia = ({ item: e10, onPick: n2, onClose: r2, onCompare: s2, showCurrent: l2 = true }) => {
    let { title: a2, displayTitle: o2, thumbnailUrl: d2, docType: c2, subline: p2, timeText: m2 } = (0, tQ.K)({ refValue: e10.ref, labelHint: e10.label, view: e10.view, childCount: e10.childCount, lastActiveAt: e10.lastActiveAt }), [b2, g2] = (0, z.useState)(null), v2 = "active" === e10.openState, j2 = "move-here" === tZ(e10) ? x.X._({ id: "eh-BIs" }) : null, w2 = m2 ? x.X._({ id: "exSm3l", values: { timeText: m2 } }) : void 0;
    return (0, t.jsxs)(U.f, { position: "relative", children: [(0, t.jsxs)(i.f, { role: "button", tabIndex: 0, "data-group": true, title: j2 ?? w2, w: "100%", h: "52px", position: "relative", _before: e10.showRail ? { content: '""', position: "absolute", insetInlineStart: "16px", top: "-4px", bottom: "50%", width: "8px", borderInlineStart: `1.5px solid ${tQ.Q}`, borderBottom: `1.5px solid ${tQ.Q}`, borderEndStartRadius: "6px", pointerEvents: "none" } : void 0, cursor: "pointer", textAlign: "start", spacing: 2, px: 2, ps: 1 === e10.depth ? 8 : void 0, borderRadius: "8px", _focusVisible: { outline: `2px solid ${ii}`, outlineOffset: "-2px" }, onKeyDown: (t10) => {
      ("Enter" === t10.key || " " === t10.key) && (t10.preventDefault(), n2(e10));
    }, bg: l2 && v2 ? it : void 0, _hover: { bg: l2 && v2 ? it : ie }, onClick: () => n2(e10), onContextMenu: v2 ? (e11) => {
      e11.preventDefault(), g2({ x: e11.clientX, y: e11.clientY });
    } : void 0, children: [(0, t.jsx)(tQ.p, { view: e10.view, refValue: e10.ref, title: a2, thumbnailUrl: d2, docType: c2 }), (0, t.jsxs)(Y.f, { align: "stretch", spacing: 0, minW: 0, flex: 1, children: [(0, t.jsx)(V.f, { fontSize: "12.5px", fontWeight: v2 ? 600 : 500, color: t6, lineHeight: "1.2", isTruncated: true, children: o2 }), p2 && (0, t.jsx)(V.f, { fontSize: "10.5px", color: t5, isTruncated: true, children: p2 })] }), s2 && (0, t.jsx)(tz.f, { size: "xs", variant: "ghost", borderWidth: "1px", borderColor: "orange.600", color: "orange.600", flexShrink: 0, onClick: (t10) => {
      t10.stopPropagation(), s2(e10);
    }, onKeyDown: (e11) => e11.stopPropagation(), children: "Compare" })] }), b2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(U.f, { position: "fixed", inset: 0, zIndex: 10, onClick: () => g2(null), onContextMenu: (e11) => {
      e11.preventDefault(), g2(null);
    } }), (0, t.jsx)(U.f, { position: "fixed", zIndex: 11, style: { left: b2.x, top: b2.y }, bg: t9, borderRadius: "8px", borderWidth: "1px", borderStyle: "solid", borderColor: tQ.Q, boxShadow: "md", py: 1, children: (0, t.jsxs)(i.f, { as: "button", spacing: 2, px: 3, py: 1, w: "100%", fontSize: "12.5px", color: t6, _hover: { bg: ie }, onClick: (t10) => {
      t10.stopPropagation(), g2(null), r2(e10);
    }, children: [(0, t.jsx)(f.f, { icon: u.gP, fontSize: "11px" }), (0, t.jsx)(h.O, { id: "yz7wBu" })] }) })] })] });
  };
  e.s(["j", 0, ({ provenance: e10, viewableFiles: n2, panes: r2, paneIndex: s2, recentRefs: l2, onOpen: a2, onActivate: o2, onClose: m2, onMoveHere: b2, onCompare: g2, compact: v2 = false }) => {
    let { isOpen: j2, onOpen: w2, onClose: S2 } = (0, c.f)(), k2 = (0, G.W)(t6, "whiteAlpha.900"), y2 = (0, G.W)("white", "elevation.2"), C2 = (0, G.W)((0, eg.u)("border"), "elevation.6"), I2 = (0, G.W)((0, eg.u)("wash"), "elevation.4"), R2 = (0, G.W)((0, eg.u)("a1"), "elevation.5"), W2 = (0, G.W)("0 1px 2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)", "none"), { client: E2, harnessSessionId: M2, files: T2, filesManager: $2 } = (0, t4.j)(), P2 = t1(n2, $2), L2 = (0, tO.q)(E2), O2 = M2 ?? "", _2 = (0, z.useMemo)(() => (0, tN.Z)(n2), [n2]);
    O2 && t2.P.getState().resolve({ sessionId: O2, files: T2, publishRefs: _2, version: L2 });
    let D2 = (0, t2.P)((e11) => e11.bySession[O2] ?? null), A2 = (0, z.useMemo)(() => (0, tN.q)({ viewableFiles: n2, publishBySlug: (0, t2.S)(D2) }), [n2, D2]), H2 = t0({ viewableFiles: P2, panes: r2 }), X2 = (0, z.useMemo)(() => tG({ provenance: e10, viewableFiles: P2, panes: r2, paneIndex: s2, recentRefs: l2, generations: A2, gammaRefByHtmlPage: H2 }), [e10, r2, s2, l2, A2, P2, H2]), N2 = r2[s2], B2 = N2?.tabs.find((e11) => e11.id === N2.activeTabId), q2 = X2.find((e11) => "active" === e11.openState), K2 = (0, t3.b)(B2?.ref ?? "", B2?.label), Z2 = K2.title, Q2 = B2 ? (0, tQ.L)(B2.ref) : null, J2 = (0, z.useRef)(null), [ee2, et2] = (0, z.useState)(1 / 0), [ei2, en2] = (0, z.useState)(false);
    (0, z.useEffect)(() => {
      let e11 = J2.current?.closest(".pane-column") ?? J2.current;
      if (!e11) return;
      let t10 = new ResizeObserver((e12) => {
        et2(e12[0]?.contentRect.width ?? 1 / 0);
      });
      return t10.observe(e11), () => t10.disconnect();
    }, []);
    let er2 = (e11) => {
      let t10 = tZ(e11);
      "activate" === t10 && e11.tabId ? o2(e11.tabId) : "move-here" === t10 && b2 ? b2(e11) : "open" === t10 && a2(e11), S2();
    }, es2 = (e11) => {
      B2 && g2?.(B2.ref, e11.ref), S2();
    }, el2 = (e11) => {
      e11.tabId && m2(e11.tabId);
    }, ea2 = q2 ? (0, tQ.B)({ refValue: q2.ref, childCount: q2.childCount, title: Z2 }) : Z2, eo2 = B2 ? (0, F.i)(B2.ref) ? `${Z2} \xB7 ${(0, tF.H)()}` : ea2 : x.X._({ id: "FpIIE4" }), ed2 = v2 ? d.f : z.Fragment, eu2 = x.X._({ id: "gAUvqj" }), ex2 = v2 && X2.every((e11) => "active" === e11.openState);
    return ((0, z.useEffect)(() => {
      ex2 && S2();
    }, [ex2, S2]), ex2) ? null : (0, t.jsx)(U.f, { ref: J2, minW: 0, flexShrink: v2 ? 0 : void 0, children: (0, t.jsxs)(ec.f, { isOpen: j2, onOpen: w2, onClose: S2, placement: "bottom-start", isLazy: true, children: [v2 ? (0, t.jsx)(p.f, { label: eu2, placement: "bottom", isDisabled: j2, children: (0, t.jsx)(U.f, { as: "span", display: "inline-flex", children: (0, t.jsx)(eh.f, { children: (0, t.jsx)(t_.f, { "aria-label": eu2, size: "sm", variant: "ghost", color: k2, "data-testid": "pane-switcher-trigger", icon: (0, t.jsx)(f.f, { icon: u.F2, fixedWidth: true }) }) }) }) }) : (0, t.jsx)(eh.f, { children: (0, t.jsxs)(i.f, { role: "button", tabIndex: 0, onKeyDown: (e11) => {
      ("Enter" === e11.key || " " === e11.key) && (e11.preventDefault(), j2 ? S2() : w2());
    }, cursor: "pointer", userSelect: "none", title: eo2, h: "36px", w: ir, maxW: "100%", spacing: 2, px: 3, borderRadius: tD.I, borderWidth: "1px", borderStyle: "solid", borderColor: C2, bg: j2 ? I2 : y2, boxShadow: W2, transition: "background 120ms", _hover: { bg: I2 }, _active: { bg: R2 }, _focusVisible: { outline: `2px solid ${ii}`, outlineOffset: "2px" }, children: [ee2 >= 220 && B2 && (0, t.jsx)(tQ.p, { view: q2?.view ?? B2.view ?? "binary", refValue: B2.ref, title: Z2, thumbnailUrl: K2.thumbnailUrl, docType: Q2, w: tQ.$, h: tQ.j, tile: "18px" }), (0, t.jsx)(U.f, { fontSize: "md", fontWeight: "semibold", color: k2, lineHeight: "1.2", minW: 0, children: (0, t.jsx)(tA.f, { gammaRef: B2?.ref, title: eo2 }) }), (0, t.jsx)(U.f, { flex: 1 }), (0, t.jsx)(U.f, { color: t7, fontSize: "10px", flexShrink: 0, transform: j2 ? "rotate(180deg)" : void 0, transition: "transform 120ms, color 120ms", children: (0, t.jsx)(f.f, { icon: u.dH }) })] }) }), (0, t.jsx)(ed2, { children: (0, t.jsx)(ep.f, { w: ir, bg: t9, border: "none", boxShadow: "lg", children: (0, t.jsx)(ef.f, { p: 0, children: (0, t.jsxs)(Y.f, { align: "stretch", spacing: 0, maxH: "min(60vh, 480px)", overflowY: "auto", p: 1, sx: { scrollbarWidth: "thin" }, children: [0 === X2.length && (0, t.jsx)(V.f, { fontSize: "12px", color: t5, px: 2, py: 1, children: (0, t.jsx)(h.O, { id: "WpXcBJ" }) }), is.filter((e11) => X2.some((t10) => t10.section === e11)).map((e11, n3) => {
      let r3 = il(e11), s3 = X2.filter((t10) => t10.section === e11);
      return (0, t.jsxs)(Y.f, { align: "stretch", spacing: 1, children: [n3 > 0 && (0, t.jsx)(U.f, { h: "1px", bg: (0, eg.u)("border"), my: 1 }), "archived" === e11 && (0, t.jsx)(tz.f, { variant: "ghost", size: "sm", justifyContent: "flex-start", color: t5, "aria-expanded": ei2, onClick: () => en2((e12) => !e12), children: (0, t.jsxs)(i.f, { spacing: 2, children: [(0, t.jsx)(f.f, { icon: u.dH, rotation: ei2 ? void 0 : 270 }), (0, t.jsx)(h.O, { id: "TdfEV7" }), (0, t.jsxs)(V.f, { as: "span", children: ["(", s3.length, ")"] })] }) }), r3 && (0, t.jsx)(V.f, { px: 2, pt: 2, pb: 1, fontSize: "10.5px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: t5, children: r3 }), ("archived" !== e11 || ei2) && s3.map((e12) => (0, t.jsx)(ia, { item: e12, onPick: er2, onClose: el2, onCompare: g2 && B2 && (0, t8.m)(B2.ref, e12.ref) ? es2 : void 0 }, e12.ref))] }, e11);
    })] }) }) }) })] }) });
  }, "G", 0, is, "r", 0, ia, "H", 0, il], 897839);
}, 549673, 108295, 584465, 308031, 146245, 229521, 776656, 65797, 162422, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = (0, t.createContext)(null), n = i.Provider;
  e.s(["u", 0, n, "E", 0, () => (0, t.useContext)(i)], 549673);
  var r = e.i(391398), s = e.i(529363), l = e.i(900910);
  e.s(["f", 0, () => (0, r.jsx)(l.f, { children: (0, r.jsx)(s.f, { showShortcuts: false }) })], 108295);
  var a = e.i(126406), o = e.i(259644);
  let d = ["agent", "session", "view"], c = ({ host: e2, selection: t2, primaryDoc: i2, currentUrl: n2 }) => {
    let r2 = new URL(n2, "https://gamma.local"), s2 = t2 && i2 ? { kind: "doc", ...i2 } : e2, l2 = "doc" === s2.kind ? `/docs/${encodeURIComponent(s2.docId)}` : "/agents", o2 = "doc" === s2.kind && ((e3, t3) => {
      if (!e3.pathname.startsWith("/docs/")) return false;
      let i3 = (0, a.h)(e3.href);
      if (i3) return i3 === t3;
      let n3 = decodeURIComponent(e3.pathname.split("/").filter(Boolean)[1] ?? "");
      return n3 === t3 || n3.endsWith(`-${t3}`);
    })(r2, s2.docId), c2 = "agents" === s2.kind && r2.pathname === l2, u2 = o2 || c2 ? new URL(r2) : new URL(l2, r2.origin);
    for (let e3 of (u2.pathname = o2 ? r2.pathname : l2, d)) u2.searchParams.delete(e3);
    if (t2) {
      let e3 = "doc" === s2.kind ? "agent" : "session";
      u2.searchParams.set(e3, t2);
    }
    return `${u2.pathname}${u2.search}${u2.hash}`;
  };
  e.s(["a", 0, c, "$", 0, (e2) => {
    for (let t2 of e2) {
      let e3 = t2.tabs.find((e4) => e4.id === t2.activeTabId);
      if (e3 && (0, o.s)(e3.ref)) return e3.ref;
    }
    for (let t2 of e2) for (let e3 of t2.tabs) if ((0, o.s)(e3.ref)) return e3.ref;
    return null;
  }], 584465);
  let u = ({ host: e2, selection: i2, primaryDoc: n2 }) => ((({ host: e3, selection: i3, primaryDoc: n3 }) => {
    (0, t.useEffect)(() => {
      let t2 = `${window.location.pathname}${window.location.search}${window.location.hash}`, r2 = c({ host: e3, selection: i3, primaryDoc: n3, currentUrl: t2 });
      r2 !== t2 && window.history.replaceState({ ...window.history.state, as: r2, url: r2 }, "", r2);
    }, [e3, n3, i3]);
  })({ host: e2, selection: i2, primaryDoc: n2 }), null);
  e.s(["f", 0, ({ host: e2, selection: i2, primaryDocRef: n2 }) => {
    let s2;
    return (0, r.jsx)(u, { host: e2, selection: i2, primaryDoc: (s2 = n2 ? (0, o.s)(n2) : null, (0, t.useMemo)(() => s2 ? { docId: s2 } : null, [s2])) });
  }], 308031);
  var f = e.i(428683), p = e.i(613616), h = e.i(213312), x = e.i(344233), m = e.i(892194), b = e.i(879913), g = e.i(524473), v = e.i(541075);
  e.i(828525);
  var j = e.i(896620), w = e.i(408122), S = e.i(328270), k = e.i(849187), y = e.i(195525), C = e.i(69939), I = e.i(501312), R = e.i(325059), W = e.i(188407), E = e.i(291702), M = e.i(591165), T = e.i(216246), $ = e.i(887527), P = e.i(555145), L = e.i(41158), O = e.i(593482), z = e.i(24951);
  let _ = "30px", D = ({ label: e2, icon: t2, isStatic: i2 = false, onClick: n2, href: s2, attention: l2 = false, swapPill: a2 }) => {
    let o2 = (0, z.t)(), d2 = (0, m.W)("white", "gray.800"), c2 = (0, m.W)((0, z.u)("border"), "whiteAlpha.300"), u2 = (0, m.W)((0, z.u)("muted"), "gray.300"), p2 = (0, r.jsx)(x.f, { "aria-label": e2, icon: (0, r.jsx)(v.f, { icon: t2, fontSize: "13px", fixedWidth: true }), variant: "unstyled", display: "inline-flex", alignItems: "center", justifyContent: "center", boxSize: _, minW: _, borderRadius: "full", borderWidth: "1px", borderColor: c2, bg: d2, color: u2, cursor: i2 ? "default" : "pointer", _hover: i2 ? void 0 : { bg: o2.bg, color: o2.accent }, transition: `background-color ${O.S}ms ${O.L}, color ${O.S}ms ${O.L}, border-color ${O.S}ms ${O.L}`, onClick: i2 ? void 0 : n2, as: s2 ? L.default : void 0, href: s2, "data-swap-pill": a2 }), h2 = l2 ? (0, r.jsxs)(f.f, { position: "relative", display: "inline-flex", children: [p2, (0, r.jsx)(f.f, { "aria-hidden": true, position: "absolute", top: "1px", insetEnd: "1px", boxSize: 2, borderRadius: "full", bg: o2.accent, pointerEvents: "none", "data-testid": "agent-chat-question-dot" })] }) : p2;
    return i2 ? h2 : (0, r.jsx)(j.f, { placement: "bottom", label: e2, children: h2 });
  }, A = () => (0, r.jsx)(P.f, { spacing: 1.5, flexShrink: 0, children: (0, r.jsx)(D, { label: w.X._({ id: "2R-6Sk" }), icon: g.As, href: "/" }) }), F = ({ title: e2, placeholder: t2, leading: i2, children: n2 }) => {
    let s2 = (0, m.W)((0, z.u)("ink"), "gray.50"), l2 = (0, m.W)((0, z.u)("muted"), "gray.400");
    return (0, r.jsxs)(p.f, { h: "48px", flexShrink: 0, align: "center", position: "relative", ps: 3, pe: 0, gap: 2.5, children: [i2, (e2 || t2) && (0, r.jsx)($.f, { fontSize: "sm", fontWeight: "semibold", color: e2 ? s2 : l2, noOfLines: 1, children: e2 || t2 }), n2] });
  };
  e.s(["d", 0, 48, "C", 0, F, "x", 0, ({ title: e2, showTitleRow: t2 = true }) => (0, r.jsx)(r.Fragment, { children: t2 && (0, r.jsx)(F, { title: e2, leading: (0, r.jsx)(A, {}) }) })], 146245);
  let H = T.z, X = (0, z.u)("border"), N = (e2) => void 0, B = (e2) => null, U = ({ isResizing: e2, onMouseDown: t2, onDoubleClick: i2 }) => {
    let n2 = null != t2;
    return (0, r.jsx)(f.f, { position: "relative", w: `${H}px`, flexShrink: 0, zIndex: 5, children: (0, r.jsx)(f.f, { position: "absolute", top: "48px", bottom: 0, insetStart: 0, w: `${H}px`, children: (0, r.jsx)(y.f, { gap: H, isResizing: e2 ?? false, hidden: !n2, onMouseDown: t2 ?? N, onDoubleClick: i2 ?? N }) }) });
  }, q = ({ pane: e2, isFixed: i2, isOverlay: n2, reservedWidth: s2, showDividerBefore: l2, showDividerAfter: a2 }) => {
    let { id: o2, minWidth: d2, maxWidth: c2, width: u2, onResize: p2, onReset: h2, w: x2, maxW: m2, noDivider: b2, overlay: g2, ...v2 } = e2, j2 = (0, t.useRef)(null), w2 = u2 ?? d2, [S2, k2] = (0, t.useState)(null), y2 = (0, R.i)(), C2 = (0, t.useCallback)((e3) => {
      k2(null), p2?.(e3);
    }, [p2]), I2 = (0, M.f)({ currentWidth: w2, minWidth: d2, maxWidth: c2 ?? 9999, direction: y2 ? "right" : "left", onResize: k2, onResizeEnd: C2, onDoubleClick: h2 }), W2 = (0, M.f)({ currentWidth: w2, minWidth: d2, maxWidth: c2 ?? 9999, direction: y2 ? "left" : "right", onResize: k2, onResizeEnd: C2, onDoubleClick: h2 }), E2 = `calc(100% - ${s2}px)`, T2 = n2 ? null == c2 ? void 0 : `${c2}px` : null == c2 ? E2 : `min(${c2}px, ${E2})`, $2 = (e3, t2) => {
      e3.startResize(t2, j2.current?.getBoundingClientRect().width ?? w2);
    };
    return (0, r.jsxs)(r.Fragment, { children: [l2 ? (0, r.jsx)(U, { isResizing: i2 ? W2.isResizing : void 0, onMouseDown: i2 ? (e3) => $2(W2, e3) : void 0, onDoubleClick: i2 ? W2.handleDoubleClick : void 0 }) : null, (0, r.jsx)(f.f, { ref: j2, w: x2 ?? (i2 ? `${S2 ?? w2}px` : void 0), flex: n2 || i2 ? void 0 : 1, minW: n2 ? 0 : `${d2}px`, maxW: m2 ?? (i2 ? T2 : void 0), flexShrink: n2 || i2 ? 0 : void 0, position: n2 ? "absolute" : "relative", top: n2 ? 0 : void 0, bottom: n2 ? 0 : void 0, ...v2 }), a2 ? (0, r.jsx)(U, { isResizing: I2.isResizing, onMouseDown: (e3) => $2(I2, e3), onDoubleClick: I2.handleDoubleClick }) : null] });
  }, V = ({ children: e2 }) => {
    let i2 = t.Children.toArray(e2).filter((e3) => (0, t.isValidElement)(e3) && e3.type === B), n2 = i2.filter((e3) => !e3.props.overlay);
    return (0, r.jsx)(p.f, { h: "100%", w: "100%", minH: 0, align: "stretch", overflow: "visible", position: "relative", children: i2.map((e3) => {
      let t2 = e3.props, i3 = t2.overlay ?? false, s2 = null != t2.width, l2 = n2.findIndex((e4) => e4.props.id === t2.id), a2 = !i3 && l2 > 0 ? n2[l2 - 1].props : null, o2 = !i3 && l2 < n2.length - 1 ? n2[l2 + 1].props : null, d2 = a2?.width != null, c2 = i3 ? 0 : n2.reduce((e4, t3, i4) => i4 === l2 ? e4 : e4 + t3.props.minWidth, 0) + (n2.length - 1) * H, u2 = null != a2 && !a2.noDivider && !t2.noDivider, f2 = null != o2 && !t2.noDivider && !o2.noDivider;
      return (0, r.jsx)(q, { pane: t2, isFixed: s2, isOverlay: i3, reservedWidth: c2, showDividerBefore: u2 && !d2, showDividerAfter: s2 && f2 }, t2.id);
    }) });
  };
  e.s(["B", 0, B, "O", 0, V, "I", 0, "xl", "N", 0, "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06)", "k", 0, "whiteAlpha.300", "_", 0, X, "C", 0, "1px"], 229521);
  var G = e.i(520763), K = e.i(402818), Y = e.i(707065), Z = e.i(103104);
  let Q = ({ direction: e2, tooltip: t2, label: i2, animation: n2, attention: s2 = false, onClick: l2 }) => {
    let a2 = (0, R.i)(), o2 = (0, b.f)(), d2 = "show" === e2 !== a2 ? g.T1 : g.ZM, c2 = (0, z.t)(), u2 = (0, m.W)("white", "gray.800"), p2 = (0, m.W)((0, z.u)("border"), "whiteAlpha.300");
    return (0, r.jsx)(j.f, { placement: "bottom", label: t2, children: (0, r.jsx)(f.f, { as: "button", "aria-label": t2, "data-swap-pill": e2, h: "30px", px: 3, borderRadius: "full", borderWidth: "1px", borderColor: p2, bg: u2, animation: o2 ? void 0 : n2, _hover: { bg: c2.bg, color: c2.accent }, _focus: { boxShadow: "none" }, onClick: l2, children: (0, r.jsxs)(P.f, { spacing: 1.5, children: [(0, r.jsx)(v.f, { icon: d2, fontSize: "12px" }), (0, r.jsx)($.f, { fontSize: "sm", fontWeight: "medium", as: "span", children: i2 ?? Z.Hq }), s2 && (0, r.jsx)(f.f, { "aria-hidden": true, boxSize: 1.5, borderRadius: "full", bg: c2.accent, flexShrink: 0, "data-testid": "agent-chat-question-dot" })] }) }) });
  }, J = ({ chatShown: e2, label: t2, attention: i2 = false, onClick: n2 }) => (0, r.jsx)(D, { label: t2, icon: g.X7, attention: i2, swapPill: e2 ? "hide" : "show", onClick: n2 }), ee = ({ visible: e2, showRestore: i2 = true, flash: n2, questionWaiting: s2 = false, hasChatToggle: l2 = false, divider: a2 = false, onRestore: o2 }) => {
    let d2 = (0, m.W)("white", "var(--chakra-colors-gray-800)"), c2 = (0, m.W)((0, z.u)("canvas3"), "whiteAlpha.400"), u2 = (0, m.W)("#d0e6fe", "rgba(99, 179, 237, 0.35)"), p2 = (0, t.useMemo)(() => {
      let e3 = Y.q`
      0% { background-color: ${d2}; }
      35% { background-color: ${u2}; }
      100% { background-color: ${d2}; }
    `;
      return `${e3} 1100ms ease 1`;
    }, [d2, u2]), h2 = s2 ? w.X._({ id: "oothFw" }) : w.X._({ id: "d-HlhQ" });
    return (0, r.jsx)(f.f, { display: "grid", gridTemplateColumns: e2 ? "1fr" : "0fr", opacity: +!!e2, overflow: "hidden", pointerEvents: e2 ? "auto" : "none", "aria-hidden": !e2, transition: `grid-template-columns ${O.N}ms ${O.L}, opacity ${O.N}ms ${O.L}`, children: (0, r.jsx)(f.f, { minW: 0, overflow: "hidden", children: (0, r.jsxs)(P.f, { spacing: 1.5, minW: "max-content", pe: 3, children: [(0, r.jsx)(A, {}), i2 && l2 && (0, r.jsx)(J, { chatShown: false, label: h2, attention: s2, onClick: o2 }), i2 && !l2 && (0, r.jsx)(Q, { direction: "show", tooltip: h2, animation: n2 ? p2 : void 0, attention: s2, onClick: o2 }), a2 && (0, r.jsx)(K.f, { orientation: "vertical", h: 5, ms: 1.5, opacity: 1, borderColor: c2 })] }) }) });
  };
  var et = e.i(214445), ei = e.i(13141), en = e.i(784339);
  let er = ({ runtime: e2, children: t2 }) => (0, r.jsx)(ei.O, { setTabIndicator: e2.setTabIndicator, children: (0, r.jsx)(et.g, { value: e2.workspace, children: (0, r.jsx)(et.O, { value: e2.form, children: (0, r.jsx)(et.P, { value: e2.stage, children: (0, r.jsx)(et.G, { value: e2.chatCreditWarning ?? null, children: t2 }) }) }) }) });
  e.s(["w", 0, er, "W", 0, ({ client: e2, sessionId: i2, files: n2, filesManager: r2, panes: s2, form: l2, formControls: a2, setTabIndicator: o2, scaleLegacyCardsToFit: d2, isHostAgentOpen: c2, isChatOverlayOpen: u2, onOpenHostAgent: f2, openTab: p2, chatCreditWarning: h2 = null }) => {
    let x2 = (0, t.useMemo)(() => ({ client: e2, harnessSessionId: i2, files: n2, filesManager: r2 }), [e2, n2, r2, i2]), m2 = (0, t.useMemo)(() => ({ form: l2, formControls: a2 }), [l2, a2]), b2 = (0, en.I)(s2), g2 = (0, t.useMemo)(() => ({ liveEditorPane: b2, scaleLegacyCardsToFit: d2, isHostAgentOpen: c2, isChatOverlayOpen: u2, onOpenHostAgent: f2, openTab: p2 }), [c2, u2, b2, f2, p2, d2]);
    return (0, t.useMemo)(() => ({ workspace: x2, form: m2, stage: g2, setTabIndicator: o2, chatCreditWarning: h2 }), [h2, m2, o2, g2, x2]);
  }], 776656), e.i(795399);
  var es = e.i(919575), el = e.i(979928), ea = e.i(526719), eo = e.i(229198), ed = e.i(13929);
  let ec = () => w.X._({ id: "7Zdnlq" });
  var eu = e.i(491243), ef = e.i(421937), ep = e.i(177380), eh = e.i(348562), ex = O, em = e.i(84178), eb = e.i(498402), eg = e.i(872563), ev = e.i(654570);
  let ej = (e2) => (window.addEventListener("resize", e2), () => window.removeEventListener("resize", e2)), ew = (0, t.createContext)(null), eS = ({ drawer: e2, fullWidth: i2, onClose: n2, children: s2 }) => {
    let l2 = (0, t.useMemo)(() => ({ drawer: e2, fullWidth: i2, onClose: n2 }), [e2, i2, n2]);
    return (0, r.jsx)(ew.Provider, { value: l2, children: s2 });
  }, ek = ({ title: e2, workspaceId: i2, sessionId: n2, centerOpen: s2, centerActiveTab: l2, sidePanelOpen: a2, sidePanelPrefersDockOverDrawer: o2 = false, renderCenterPane: d2, sidePanel: c2, renderStageCorner: u2, runtime: M2, commitSidePanelClose: $2, getCloseFocusTarget: P2, chat: L2, chatHeaderEnd: _2, chatHiddenSetting: D2, paneAttentionRef: H2, chatOverlayRef: X2 }) => {
    let N2, U2, q2, K2, Y2 = (0, k.S)("harnessMultipage"), Z2 = s2 || a2, [ei2] = (0, t.useState)(() => (0, eg.V)({})), [en2, ef2] = (0, eb.Z)({ sessionId: n2, workspaceId: i2, sessionlessSetting: D2 ?? ei2 }), { filesVisible: ep2, chatVisible: ew2, chatCentered: ek2 } = (0, em.m)({ centerOpen: s2, sidePanelOpen: a2, chatPreference: en2 ? "shown" : "hidden" }), ey2 = (0, t.useRef)(null), [eC2, eI] = (0, t.useState)(1728);
    (0, t.useLayoutEffect)(() => {
      let e10 = ey2.current;
      if (!e10) return;
      let t2 = (e11) => {
        e11 > 0 && eI(e11);
      };
      t2(e10.getBoundingClientRect().width || e10.clientWidth);
      let i3 = new ResizeObserver((e11) => {
        let i4 = e11[0];
        i4 && t2(i4.contentRect.width);
      });
      return i3.observe(e10), () => i3.disconnect();
    }, []);
    let [eR, eW] = (0, t.useState)(0), [eE, eM] = (0, t.useState)(false), { stageRef: eT, drawAttention: e$ } = (N2 = (0, t.useRef)(null), U2 = (0, t.useRef)(/* @__PURE__ */ new Map()), q2 = (0, t.useRef)(null), (0, t.useEffect)(() => () => {
      for (let e10 of U2.current.values()) e10.cancel();
      U2.current.clear();
    }, []), K2 = (0, t.useCallback)((e10) => {
      let t2 = N2.current?.querySelector(`[data-agent-pane="${e10}"]`);
      if (!t2?.animate) return;
      U2.current.get(e10)?.cancel();
      let i3 = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false, n3 = t2.parentElement;
      i3 || !n3 || q2.current || (q2.current = { group: n3, overflow: n3.style.overflow }, n3.style.overflow = "visible");
      let [r2, s3] = i3 ? [{ opacity: 0.65 }, { opacity: 1 }] : [{ transform: "scale(1.05)", zIndex: 30, transformOrigin: "top center" }, { transform: "scale(1)" }], l3 = t2.animate([{ ...r2, ...s3, offset: 0 }, { ...r2, offset: 230 / 540 }, { ...r2, offset: 320 / 540 }, { ...r2, ...s3, offset: 1 }], { duration: 540, easing: O.L });
      U2.current.set(e10, l3), l3.finished.catch(() => void 0).finally(() => {
        if (U2.current.get(e10) === l3 && U2.current.delete(e10), q2.current && 0 === U2.current.size) {
          let { group: e11, overflow: t3 } = q2.current;
          e11.style.overflow = t3, q2.current = null;
        }
      });
    }, []), { stageRef: N2, drawAttention: K2 }), eP = (0, t.useCallback)((e10) => {
      eM(false), e$(e10);
    }, [e$]);
    (0, t.useLayoutEffect)(() => {
      if (H2) return H2.current = eP, () => {
        H2.current === eP && (H2.current = null);
      };
    }, [eP, H2]);
    let eL = (0, R.i)(), { chatPaneWidth: eO, sidePanelPaneWidth: ez, sessionUserResized: e_, markUserResized: eD, sidePanelResize: eA, sidePanelReset: eF, chatReset: eH } = (() => {
      let e10 = (0, C.n)({ storageKey: "agent-session-panes", paneId: "chat", defaultWidth: T.F, minWidth: T.t, maxWidth: T.I }), i3 = (0, C.n)({ storageKey: "agent-session-panes", paneId: "side-panel", defaultWidth: T.u, minWidth: T.x, maxWidth: T.B }), [n3, r2] = (0, t.useState)(false), s3 = (0, t.useCallback)(() => r2(true), []), l3 = i3.setWidth, a3 = (0, t.useCallback)((e11) => {
        l3(e11), r2(true);
      }, [l3]), o3 = i3.reset, d3 = (0, t.useCallback)(() => {
        o3(), r2(false);
      }, [o3]), c3 = e10.reset;
      return { chatPaneWidth: e10, sidePanelPaneWidth: i3, sessionUserResized: n3, markUserResized: s3, sidePanelResize: a3, sidePanelReset: d3, chatReset: (0, t.useCallback)(() => {
        c3(), r2(false);
      }, [c3]) };
    })(), eX = (0, T.f)({ harnessWidth: eC2, chatRequested: ew2, centerOpen: s2, sidePanelOpen: a2, chatPreferredWidth: eO.width, sidePanelPreferredWidth: ez.width, hasUserResize: e_, sidePanelPrefersDockOverDrawer: o2 }), eN = eX.chatVisible, eB = s2 && !eX.chatFits, eU = l2?.id ?? null, eq = ((e10) => {
      let { format: t2 } = (0, ed.b)(e10?.view === "doc" ? e10.ref : "");
      var i3 = e10?.view, n3 = e10?.ref;
      switch (i3) {
        case "form":
          return (0, ea.H)();
        case "brief":
          return n3 ? (0, eo.b)(n3).title : ec();
        case "imagine":
          return w.X._({ id: "SL8jyD" });
        case "doc":
          if (t2 && (0, es.f)(t2)) return el.m[t2].name();
          return ec();
        default:
          return ec();
      }
    })(l2 ?? void 0), eV = l2?.view === "form", [eG, eK] = (0, t.useState)({ stageSwap: eB, centerOpen: s2, centerActiveTabId: eU, sessionId: n2 });
    eG.sessionId !== n2 ? eM(false) : eG.stageSwap !== eB ? eM(eB && !eG.centerOpen && ew2 && !eV) : eB && eG.centerActiveTabId !== eU && eM(false), (eG.stageSwap !== eB || eG.centerOpen !== s2 || eG.centerActiveTabId !== eU || eG.sessionId !== n2) && eK({ stageSwap: eB, centerOpen: s2, centerActiveTabId: eU, sessionId: n2 });
    let eY = eB && eE, eZ = eN || eY, eQ = M2.form?.form?.status === "open" && M2.form?.form?.surface === "mini" && !eZ, eJ = (0, t.useCallback)(() => {
      eB ? eM(false) : (eW((e10) => e10 + 1), ef2(false));
    }, [eB, ef2]), e0 = (0, t.useCallback)(() => {
      eB ? eM(true) : ef2(true);
    }, [eB, ef2]);
    (0, t.useLayoutEffect)(() => {
      X2 && (X2.current = eY);
    }, [eY, X2]), (({ stageSwap: e10, chatOverlay: i3 }) => {
      let n3 = (0, t.useRef)(null);
      (0, t.useEffect)(() => {
        let t2 = n3.current;
        if (n3.current = { stageSwap: e10, chatOverlay: i3 }, !t2 || !e10 || t2.stageSwap === e10 && t2.chatOverlay === i3) return;
        let r2 = (e11) => null !== e11.closest('[aria-hidden="true"], [inert]'), s3 = document.activeElement;
        if (!s3 || s3 === document.body || r2(s3)) {
          for (let e11 of document.querySelectorAll(`[data-swap-pill="${i3 ? "hide" : "show"}"]`)) if (!r2(e11)) return void e11.focus();
        }
      }, [i3, e10]);
    })({ stageSwap: eB, chatOverlay: eY });
    let e1 = (0, b.f)(), { requestSidePanelClose: e22, finishDrawerClose: e4, drawerClosing: e8, animateDrawerEntrance: e3, sidePanelRenderMode: e6, drawerModalActive: e5, drawerExitRef: e9, sidePanelContentRef: e7 } = (({ harnessLayout: e10, sidePanelOpen: i3, prefersReducedMotion: n3, closeSidePanel: r2, getCloseFocusTarget: s3, sessionRootRef: l3 }) => {
      let a3 = (0, t.useRef)(null), o3 = (0, t.useRef)(i3), d3 = "drawer" === e10.sidePanelMode && i3 && !o3.current;
      (0, t.useLayoutEffect)(() => {
        o3.current = i3;
      }, [i3]);
      let [c3, u3] = (0, t.useState)(false), f2 = (0, t.useRef)({ width: T.u, fullWidth: false }), p2 = (0, t.useRef)(null), h2 = (0, t.useRef)(e10);
      (0, t.useLayoutEffect)(() => {
        h2.current = e10;
      });
      let x2 = (0, t.useCallback)(() => {
        if (!c3) {
          if (a3.current = s3(), "drawer" === h2.current.sidePanelMode) {
            if (n3) return void r2();
            let e11 = p2.current?.getBoundingClientRect().width ?? h2.current.sidePanelWidth, t2 = l3.current?.getBoundingClientRect().width ?? 0;
            return f2.current = { width: e11, fullWidth: t2 > 0 && e11 >= t2 - 1 }, void u3(true);
          }
          r2();
        }
      }, [r2, c3, s3, n3, l3]), m2 = (0, t.useCallback)(() => {
        c3 && r2();
      }, [r2, c3]);
      (0, t.useEffect)(() => {
        c3 && !i3 && u3(false);
      }, [c3, i3]), (0, t.useEffect)(() => {
        if (c3 || i3) return;
        let e11 = a3.current;
        a3.current = null, e11?.isConnected && e11.focus();
      }, [c3, i3]);
      let b2 = c3 ? "drawer" : e10.sidePanelMode, g2 = "drawer" === b2 && i3;
      return (0, t.useEffect)(() => {
        if (!c3 || n3) return;
        let e11 = window.setTimeout(m2, O.e + 50);
        return () => window.clearTimeout(e11);
      }, [c3, m2, n3]), { requestSidePanelClose: x2, finishDrawerClose: m2, drawerClosing: c3, animateDrawerEntrance: d3, sidePanelRenderMode: b2, drawerModalActive: g2, drawerExitRef: f2, sidePanelContentRef: p2 };
    })({ harnessLayout: eX, sidePanelOpen: a2, prefersReducedMotion: e1, closeSidePanel: $2, getCloseFocusTarget: P2, sessionRootRef: ey2 }), [te, tt] = (0, t.useState)(null), ti = null !== te, [tn, tr] = (0, t.useState)(false), [ts, tl] = (0, t.useState)(false), ta = (0, t.useCallback)((e10) => {
      ey2.current?.style.setProperty("--agent-chat-width", `${e10}px`);
    }, []), { width: to, setWidth: td } = eO, tc = (0, t.useRef)(to), tu = (0, t.useCallback)(() => ek2 ? to : eX.chatWidth, [ek2, to, eX.chatWidth]);
    (0, t.useEffect)(() => {
      if (null === te) return;
      let e10 = eL ? -1 : 1, t2 = (t3) => (0, C.O)(tc.current + e10 * (t3 - te), 110, (0, T.h)({ harnessWidth: eC2, sidePanelMode: eX.sidePanelMode, sidePanelWidth: eX.sidePanelWidth })), i3 = false, n3 = (e11) => {
        if (e11.clientX !== te && (i3 = true), !i3) return;
        let n4 = t2(e11.clientX), r3 = n4 < 180 ? 0 : Math.max(n4, T.t);
        ta(r3), tr(0 === r3), tl(n4 < T.t);
      }, r2 = (e11) => {
        if (tt(null), tr(false), tl(false), !i3) return;
        let n4 = t2(e11.clientX);
        n4 < 180 ? eJ() : (td(n4), eD());
      };
      return document.addEventListener("mousemove", n3), document.addEventListener("mouseup", r2), document.body.style.cursor = "col-resize", document.body.style.userSelect = "none", () => {
        document.removeEventListener("mousemove", n3), document.removeEventListener("mouseup", r2), document.body.style.cursor = "", document.body.style.userSelect = "";
      };
    }, [te, eL, eJ, td, eD, ta, eC2, eX.sidePanelMode, eX.sidePanelWidth]);
    let tf = (0, t.useCallback)((e10) => {
      e10.preventDefault(), tc.current = tu(), tt(e10.clientX);
    }, [tu]), tp = eX.chatWidth;
    (0, t.useLayoutEffect)(() => {
      ti || ta(tp);
    }, [ti, tp, ta]);
    let th = `var(--agent-chat-width, ${T.F}px)`, tx = (0, t.useSyncExternalStore)(ej, () => window.innerWidth, () => 1280), tm = "docked" === eX.sidePanelMode ? tx - eX.sidePanelWidth - T.z : tx, tb = Math.max(0, (tm - eu.V) / 2), tg = eZ ? tn ? `translateX(${eL ? 24 : -24}px)` : ek2 ? `translateX(${(eL ? -1 : 1) * tb}px)` : "translateX(0)" : eL ? "translateX(calc(100% + 24px))" : "translateX(calc(-100% - 24px))", tv = (0, S.M)().canvas, tj = (0, m.W)((0, z.u)("muted"), "gray.300"), tw = (0, m.W)("blackAlpha.600", "blackAlpha.800"), tS = (0, W.Z)({ base: "100%", md: `${eX.sidePanelWidth}px` }) ?? `${eX.sidePanelWidth}px`, tk = e8 ? `${e9.current.width}px` : "100%" === tS ? `calc(100% + ${2 * T.z}px)` : tS, ty = e8 ? e9.current.fullWidth : "100%" === tS, tC = { hiddenChatControls: (0, r.jsx)(ee, { visible: !ew2 || tn || !eZ || eY, flash: !ew2 && eR > 0, questionWaiting: eQ, hasChatToggle: Y2, divider: Y2, onRestore: e0 }, eR), requestSidePanelClose: e22, chatOverlay: eY }, tI = (0, t.useMemo)(() => ({ workspace: M2.workspace, form: M2.form, stage: { ...M2.stage, isHostAgentOpen: eZ || !(eX.chatFits || eB), onOpenHostAgent: e0, hostAgentCoversDocument: eB && !eZ, isChatOverlayOpen: eY }, setTabIndicator: M2.setTabIndicator }), [eY, eZ, eX.chatFits, eB, M2.form, M2.setTabIndicator, M2.stage, M2.workspace, e0]), tR = (e10, t2, i3 = ex.e) => e10 ? t2 : `${t2}, visibility 0s linear ${i3}ms`, tW = (0, ev.X)(M2.workspace?.harnessSessionId ?? null), tE = "drawer" === e6, tM = a2 && !e8, tT = tE && !e1 ? `transform ${ex.e}ms ${ex.L}` : "none", t$ = !e1 && (e3 || e8) ? `opacity ${ex.e}ms ${ex.L}` : "none";
    return (0, r.jsx)(ev.I, { scope: tW, children: (0, r.jsx)(eh.z, { children: (0, r.jsx)(I.O, { children: (0, r.jsx)(f.f, { ref: ey2, h: "100%", minH: 0, overflow: "clip", position: "relative", className: "agent-session-root", "data-side-panel-drawer": tE ? "" : void 0, children: (0, r.jsxs)(E.r, { children: [(0, r.jsxs)(p.f, { h: "100%", minH: 0, children: [(0, r.jsx)(f.f, { flexShrink: 0, w: eN ? ep2 ? `calc(${th} + ${T.z}px)` : th : "0px", transition: ti ? "none" : eN ? `width 180ms ${ex.L}` : `width ${ex.N}ms ${ex.L}` }), (0, r.jsx)(f.f, { ref: eT, flex: 1, minW: 0, ps: 4 * !eN, pe: 4, pb: 4, className: "agent-pane-stage", children: (0, r.jsxs)(er, { runtime: tI, children: [(0, r.jsxs)(V, { children: [s2 ? (0, r.jsx)(B, { id: "content", minWidth: eB ? 0 : T.v, inert: e5 || eY || void 0, "data-agent-pane": 0, children: d2(tC) }, "center") : (0, r.jsx)(B, { id: "content", minWidth: 0, noDivider: true, "data-agent-pane": 0, children: null }, "center-spacer"), (0, r.jsx)(B, { id: "right-1", overlay: "docked" !== e6, minWidth: T.x, width: eX.sidePanelWidth, maxWidth: "docked" === e6 && s2 ? (0, T.o)({ harnessWidth: eC2, chatVisible: eX.chatVisible, chatWidth: eX.chatWidth }) : T.B, onResize: eA, onReset: eF, w: tE ? tk : void 0, maxW: tE ? tk : void 0, bottom: tE && ty ? `-${T.z}px` : 0, insetEnd: tE ? `-${T.z}px` : "closed" === e6 ? 0 : void 0, zIndex: tE ? "modal" : void 0, transform: tM ? "translateX(0)" : `translateX(${eL ? "-100%" : "100%"})`, transition: tT, visibility: a2 ? "visible" : "hidden", pointerEvents: a2 ? tE ? "none" : "auto" : "none", "aria-hidden": !a2, "data-agent-pane": 1, "data-testid": "agent-side-panel-host", "data-side-panel-state": e8 ? "closing" : a2 ? "open" : "closed", "data-side-panel-entrance": e3 ? "slide" : "none", onTransitionEnd: (e10) => {
      e8 && e10.currentTarget === e10.target && "transform" === e10.propertyName && e4();
    }, children: null != c2 && (0, r.jsx)(h.f, { isDisabled: "drawer" !== e6, contentRef: e7, lockFocusAcrossFrames: true, children: (0, r.jsx)(f.f, { ref: e7, position: "absolute", inset: 0, role: "drawer" === e6 ? "dialog" : "complementary", "aria-modal": "drawer" === e6 || void 0, "aria-label": w.X._({ id: "P7rcbf" }), tabIndex: "drawer" === e6 ? -1 : void 0, "data-testid": "agent-side-panel-surface", "data-side-panel-mode": e6, onKeyDown: (e10) => {
      "Escape" !== e10.key || "drawer" !== e6 || e8 || e10.defaultPrevented || (e10.stopPropagation(), e22());
    }, children: (0, r.jsx)(eS, { drawer: "drawer" === e6, fullWidth: "drawer" === e6 && ty, onClose: e22, children: c2 }) }) }) }, "side-panel")] }), (0, r.jsx)(f.f, { position: "absolute", inset: 0, bg: tw, zIndex: "overlay", opacity: e5 && !e8 ? 1 : 0, visibility: e5 ? "visible" : "hidden", pointerEvents: e5 && !e8 ? "auto" : "none", transition: t$, onClick: e22, "data-testid": "agent-side-panel-scrim", "aria-hidden": "true" }), u2 && (0, r.jsx)(p.f, { position: "absolute", top: 0, insetEnd: 4, h: "48px", align: "center", zIndex: 20, inert: e5 || void 0, "data-testid": "agent-stage-corner", children: u2(tC) }), !s2 && (0, r.jsx)(p.f, { position: "absolute", top: 0, insetStart: 4, h: "48px", align: "center", zIndex: 20, inert: e5 || void 0, children: (0, r.jsx)(ee, { visible: !eZ || tn, showRestore: eX.chatFits, flash: !ew2 && eR > 0, questionWaiting: eQ, hasChatToggle: Y2, onRestore: e0 }, eR) })] }) })] }), (0, r.jsx)(f.f, { className: "agent-chat-column", position: "absolute", top: 0, bottom: 0, insetStart: 0, w: ek2 ? `${Math.min(eu.V, tm)}px` : eB ? "100%" : th, maxW: "100%", zIndex: 10, bg: tv, transform: tg, opacity: +!!eZ, visibility: eZ ? "visible" : "hidden", pointerEvents: eZ ? "auto" : "none", inert: e5 || void 0, "aria-hidden": !eZ, transition: ti ? ts ? `transform ${ex.N}ms ${ex.L}, width ${ex.N}ms ${ex.L}` : "none" : eB ? e1 ? "none" : tR(eZ, `transform ${ex.N}ms ${eZ ? ex.L : "cubic-bezier(0.64, 0, 0.78, 0)"}, opacity ${ex.N}ms linear`, ex.N) : tR(eZ, `transform ${ex.N}ms ${ex.L}, width 180ms ${ex.L}, opacity ${ex.e}ms ${ex.L}`), overflow: ek2 ? "visible" : "hidden", children: (0, r.jsxs)(p.f, { direction: "column", h: "100%", children: [(0, r.jsx)(f.f, { transform: ek2 && eZ ? `translateX(${(eL ? 1 : -1) * tb}px)` : "translateX(0)", transition: `transform ${ex.N}ms ${ex.L}`, pe: eY ? `calc(var(--agents-band-cluster-width, 0px) + ${T.z}px)` : Z2 ? void 0 : `max(0px, calc(var(--agents-band-cluster-width, 0px) + ${T.z - 2 * tb}px))`, "data-testid": "agent-chat-header", children: (0, r.jsxs)(F, { title: e2, placeholder: w.X._({ id: "Ds-arr" }), leading: (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(A, {}), Y2 && (s2 || eY) && (0, r.jsx)(J, { chatShown: true, label: eY ? w.X._({ id: "XJx1dM", values: { swapBackName: eq } }) : w.X._({ id: "zH94fL" }), onClick: eJ }), !Y2 && eY && (0, r.jsx)(Q, { direction: "hide", label: eq, tooltip: w.X._({ id: "XJx1dM", values: { swapBackName: eq } }), onClick: eJ })] }), children: [Y2 && _2 && (0, r.jsx)(f.f, { ms: ek2 && eZ ? void 0 : "auto", me: eY ? 2 : void 0, flexShrink: 0, children: (0, r.jsx)(et.g, { value: M2.workspace, children: _2 }) }), !Y2 && s2 && !eB && (0, r.jsx)(f.f, { ms: "auto", children: (0, r.jsx)(j.f, { placement: "bottom", label: w.X._({ id: "zH94fL" }), children: (0, r.jsx)(x.f, { "aria-label": w.X._({ id: "zH94fL" }), icon: (0, r.jsx)(v.f, { icon: g.ZM, fontSize: "13px", fixedWidth: true }), size: "sm", variant: "ghost", borderRadius: "full", color: tj, onClick: eJ }) }) })] }) }), (0, r.jsx)(p.f, { flex: 1, minH: 0, minW: 0, w: "100%", className: "agent-chat-panel", children: (0, r.jsx)(et.P, { value: tI.stage, children: (0, r.jsx)(G.R.Provider, { value: eZ, children: L2 }) }) })] }) }), eN && ep2 && !ek2 && (0, r.jsx)(f.f, { className: "agent-chat-resize-lane", position: "absolute", top: "48px", bottom: 0, insetStart: th, zIndex: 15, inert: e5 || void 0, children: (0, r.jsx)(y.f, { gap: T.z, isResizing: ti, onMouseDown: tf, onDoubleClick: eH }) })] }) }) }) }) });
  }, ey = (e2) => (0, r.jsx)(ef.u, { client: e2.runtime.workspace?.client ?? null, sessionId: e2.runtime.workspace?.harnessSessionId ?? null, children: (0, r.jsx)(ep.g, { children: (0, r.jsx)(ek, { ...e2 }) }) });
  e.s(["d", 0, ey, "Q", 0, () => (0, t.useContext)(ew)], 65797);
  let eC = (0, t.createContext)(null);
  e.s(["B", 0, ({ sessionless: e2, children: i2 }) => {
    let [n2, s2] = (0, t.useState)(null), l2 = (0, t.useCallback)((e3) => {
      s2(e3);
    }, []), a2 = (0, t.useCallback)((e3) => {
      s2((t2) => t2?.owner === e3 ? null : t2);
    }, []), o2 = (0, t.useMemo)(() => ({ register: l2, unregister: a2 }), [l2, a2]), d2 = n2?.props ?? null, c2 = d2 ? { ...d2, chatHiddenSetting: e2.chatHiddenSetting ?? d2.chatHiddenSetting } : e2;
    return (0, r.jsxs)(eC.Provider, { value: o2, children: [(0, r.jsx)(ey, { ...c2 }), i2] });
  }, "A", 0, (e2) => {
    let i2 = (0, t.useContext)(eC), n2 = (0, t.useMemo)(() => /* @__PURE__ */ Symbol("agent-session-shell"), []);
    return (0, t.useLayoutEffect)(() => {
      i2?.register({ owner: n2, props: e2 });
    }, [i2, n2, e2]), (0, t.useLayoutEffect)(() => () => {
      i2?.unregister(n2);
    }, [i2, n2]), null !== i2;
  }], 162422);
}, 663048, 340056, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), n = e.i(613616), r = e.i(147349), s = e.i(191788), l = e.i(484772), a = e.i(188407), o = e.i(549673), d = e.i(108295), c = e.i(491243), u = e.i(997854), f = e.i(594387), p = e.i(308031), h = e.i(900515), x = e.i(633558), m = e.i(549971), b = e.i(852647), g = e.i(9072), v = e.i(671111), j = e.i(162422), w = e.i(555145);
  e.i(723844);
  var S = e.i(626492), k = e.i(758781), y = e.i(663592), C = e.i(342009), I = e.i(294608), R = e.i(499793);
  e.i(709366);
  var W = e.i(592411), E = e.i(849187), M = e.i(977202), T = e.i(876296), $ = e.i(555746), P = e.i(677743), L = e.i(922998), O = e.i(165106), z = e.i(249424), _ = e.i(612500), D = e.i(494922), A = e.i(55683), F = e.i(763175), H = e.i(686736), X = e.i(184727), N = e.i(498402), B = e.i(65797), U = e.i(489107), q = e.i(268498), V = e.i(897839), G = e.i(259644), K = e.i(816536), Y = e.i(887527), Z = e.i(892194), Q = e.i(524473), J = e.i(541075);
  e.i(828525);
  var ee = e.i(896620), et = e.i(358280), ei = e.i(408122), en = e.i(214445), er = e.i(736161), es = e.i(24951);
  et.O;
  var el = e.i(784339), ea = e.i(859169), eo = e.i(9765), ed = e.i(969641), ec = e.i(344233), eu = e.i(306841), ef = e.i(891494), ep = e.i(882255), eh = e.i(50034), ex = e.i(809701), em = e.i(406112), eb = e.i(654656), eg = e.i(158580), ev = e.i(13929), ej = e.i(49662);
  let ew = (e2) => {
    let t2 = (0, G.t)(e2.ref);
    return null == t2 ? e2.ref : t2.replace(RegExp("^gamma-agent/session/"), "");
  }, eS = { created: (0, t.jsx)(et.O, { id: "d-F6q9" }), uploads: (0, t.jsx)(et.O, { id: "TJhjLh" }), research: (0, t.jsx)(et.O, { id: "bdztP2" }) }, ek = /* @__PURE__ */ new Set(["brief"]), ey = (e2) => "created" === e2.category && null !== (0, G.t)(e2.ref) && !ek.has(e2.view), eC = ({ tab: e2, harnessDebug: n2, onPick: r2 }) => {
    let s2 = (0, Z.W)("gray.100", "whiteAlpha.100"), l2 = (0, Z.W)("gray.500", "gray.400"), a2 = (0, Z.W)((0, es.u)("faint"), "gray.500"), { title: o2 } = (0, ev.b)(e2.ref, e2.label);
    return (0, t.jsxs)(w.f, { as: "button", w: "100%", textAlign: "start", align: "flex-start", spacing: 2, px: 2, py: 1, borderRadius: "md", _hover: { bg: s2 }, onClick: () => r2(e2), children: [(0, t.jsx)(i.f, { color: l2, fontSize: "11px", flexShrink: 0, pt: "2px", children: (0, t.jsx)(J.f, { icon: (0, ej.Z)(e2.view) }) }), (0, t.jsxs)(eb.f, { align: "stretch", spacing: "1px", minW: 0, flex: 1, children: [(0, t.jsx)(Y.f, { fontSize: "13px", fontWeight: "medium", lineHeight: "1.3", noOfLines: 1, children: o2 }), n2 && (0, t.jsx)(Y.f, { fontSize: "10px", fontFamily: "mono", lineHeight: "1.3", color: a2, noOfLines: 1, title: ew(e2), sx: { direction: "rtl", textAlign: "start" }, children: ew(e2) })] })] });
  }, eI = ({ files: e2, onOpen: n2, isDisabled: r2, trigger: l2 = "icon" }) => {
    let { isOpen: a2, onOpen: o2, onClose: d2 } = (0, em.f)(), [c2, u2] = (0, s.useState)(false), f2 = (0, N.L)(), p2 = (0, es.t)(), h2 = (0, Z.W)("gray.500", "gray.400"), x2 = (0, Z.W)("white", "gray.800"), m2 = (0, Z.W)((0, es.u)("border"), "whiteAlpha.300"), b2 = (0, Z.W)((0, es.u)("muted"), "gray.300"), g2 = (0, Z.W)("0 -4px 12px rgba(0, 0, 0, 0.04), 0 12px 28px rgba(0, 0, 0, 0.08)", "0 -4px 12px rgba(0, 0, 0, 0.25), 0 12px 28px rgba(0, 0, 0, 0.3)"), v2 = (0, s.useMemo)(() => e2.some(ey), [e2]), j2 = (0, s.useMemo)(() => {
      let t2 = c2 ? e2 : e2.filter((e3) => !ey(e3)), i2 = { created: [], uploads: [], research: [] };
      for (let e3 of t2) i2[(0, eg.H)(e3.category)].push(e3);
      return eg.G.map((e3) => ({ key: e3, files: [...i2[e3].filter((e4) => !ey(e4)), ...i2[e3].filter(ey)] })).filter((e3) => e3.files.length > 0);
    }, [e2, c2]), w2 = (e3) => {
      n2(e3), d2();
    };
    return (0, t.jsxs)(eu.f, { isOpen: a2, onOpen: o2, onClose: () => {
      d2(), u2(false);
    }, placement: "bottom-start", isLazy: true, children: [(0, t.jsx)(eh.f, { children: (0, t.jsx)(i.f, { flexShrink: 0, children: "pill" === l2 ? (0, t.jsx)(ed.f, { variant: "unstyled", display: "inline-flex", alignItems: "center", h: "30px", px: 3, borderRadius: "full", borderWidth: "1px", borderColor: m2, bg: x2, color: b2, fontSize: "sm", fontWeight: "medium", _hover: { bg: p2.bg, color: p2.accent }, leftIcon: (0, t.jsx)(J.f, { icon: Q.$E, fontSize: "11px" }), isDisabled: r2, children: ei.X._({ id: "3YvS-c" }) }) : (0, t.jsx)(ex.f, { label: ei.X._({ id: "1TNIig" }), placement: "top", children: (0, t.jsx)(ec.f, { "aria-label": ei.X._({ id: "1TNIig" }), icon: (0, t.jsx)(J.f, { icon: Q.$E, fontSize: "11px" }), size: "sm", variant: "ghost", isDisabled: r2 }) }) }) }), (0, t.jsx)(ep.f, { w: "360px", boxShadow: g2, children: (0, t.jsx)(ef.f, { p: 0, children: (0, t.jsxs)(eb.f, { align: "stretch", spacing: 0, children: [(0, t.jsx)(eb.f, { align: "stretch", spacing: 3, maxH: "320px", overflowY: "auto", p: 2, sx: { scrollbarWidth: "thin" }, children: 0 === j2.length ? (0, t.jsx)(Y.f, { fontSize: "sm", color: h2, px: 2, py: 3, children: (0, t.jsx)(et.O, { id: "VphsQP" }) }) : j2.map((e3) => (0, t.jsxs)(eb.f, { align: "stretch", spacing: 0, children: [(0, t.jsx)(Y.f, { px: 2, pb: 1, fontSize: "xs", fontWeight: "semibold", color: h2, children: eS[e3.key] }), e3.files.map((e4) => (0, t.jsx)(eC, { tab: e4, harnessDebug: f2, onPick: w2 }, e4.ref))] }, e3.key)) }), v2 && (0, t.jsx)(i.f, { px: 2, pb: 2, children: (0, t.jsx)(ed.f, { size: "xs", variant: "ghost", color: h2, justifyContent: "flex-start", leftIcon: (0, t.jsx)(J.f, { icon: c2 ? Q.GM : Q.dH }), onClick: () => u2((e3) => !e3), children: c2 ? (0, t.jsx)(et.O, { id: "6lGV3K" }) : (0, t.jsx)(et.O, { id: "fMPkxb" }) }) })] }) }) })] });
  };
  var eR = e.i(115142), eW = e.i(589566), eE = e.i(454874), eM = e.i(529363), eT = e.i(146245), e$ = e.i(105587), eP = e.i(229521), eL = e.i(536911), eO = e.i(940174), ez = e.i(998296);
  let e_ = ({ refValue: e2, label: n2, showArt: r2 = true }) => {
    let { title: s2, thumbnailUrl: l2 } = (0, ev.b)(e2, n2);
    return (0, t.jsxs)(w.f, { spacing: 2, flex: 1, minW: 0, w: "full", children: [r2 && (0, t.jsx)(ez.p, { view: (0, H.t)(e2).id, refValue: e2, title: s2, thumbnailUrl: l2, docType: (0, ez.L)(e2), hugTile: true }), (0, t.jsx)(i.f, { minW: 0, fontWeight: "semibold", children: (0, t.jsx)(eO.f, { gammaRef: e2, title: (0, ez.B)({ refValue: e2, title: s2 }) }) })] });
  };
  e.s(["f", 0, e_], 340056);
  var eD = e.i(54118), eA = e.i(741880), eF = e.i(574178), eH = e.i(924743);
  let eX = ({ tab: e2, view: i2 }) => (0, t.jsx)(eL.s, { leading: null, opticalNudge: false, actions: i2.offersDownload && (0, G.D)(e2.ref) ? (0, t.jsx)(eH.Y, { refValue: e2.ref }) : void 0, children: (0, t.jsx)(e_, { refValue: e2.ref, label: e2.label }) }), eN = "860px", eB = (0, s.memo)(function({ pane: e2, paneCount: r2, tabs: l2, activeTabId: a2, lockRef: o2, renderTab: d2, stripLeading: c2, switcher: u2, activeTabStreaming: f2 }) {
    let p2 = (0, B.Q)(), h2 = p2?.onClose, x2 = p2?.fullWidth, m2 = p2?.fullWidth || p2?.drawer, b2 = l2.find((e3) => e3.id === a2), g2 = b2 ? (0, H.t)(b2.ref) : null, v2 = null != h2 && !(b2 && b2.ref === o2), j2 = (0, e$.p)({ streaming: f2 }), [S2, k2] = (0, s.useState)(false), y2 = (0, Z.W)("white", "gray.800"), C2 = (0, Z.W)(eP._, eP.k);
    return (0, t.jsx)(i.f, { position: "relative", h: "100%", className: "pane-column", children: (0, t.jsxs)(n.f, { direction: "column", h: "100%", children: [(0, t.jsx)(i.f, { h: `${eT.d}px`, flexShrink: 0, children: (0, t.jsxs)(w.f, { h: "100%", spacing: 0, align: "center", pe: e2 === r2 - 1 ? "var(--agents-band-cluster-width, 0px)" : void 0, sx: 0 === e2 && r2 > 1 ? { ".agent-session-root[data-side-panel-drawer] &": { paddingInlineEnd: "var(--agents-band-cluster-width, 0px)" } } : void 0, children: [c2 && (0, t.jsx)(n.f, { h: "100%", align: "center", flexShrink: 0, children: c2 }), u2] }) }), (0, t.jsx)(i.f, { flex: 1, minH: 0, bg: y2, borderTopStartRadius: x2 ? 0 : eP.I, borderBottomStartRadius: x2 ? 0 : eP.I, borderTopEndRadius: m2 ? 0 : eP.I, borderBottomEndRadius: m2 ? 0 : eP.I, borderWidth: eP.C, borderStyle: "solid", borderColor: C2, boxShadow: eP.N, position: "relative", pointerEvents: p2?.drawer ? "auto" : void 0, overflow: "clip", display: "flex", flexDirection: "column", className: "pane-content", "data-agent-pane-content": true, style: v2 ? { "--agent-side-panel-header-end-space": "48px" } : void 0, children: (0, t.jsxs)(eF.h, { value: k2, children: [b2 && g2?.paneHeader ? (0, t.jsx)(eX, { tab: b2, view: g2 }) : null, S2 ? (0, t.jsx)(eA.f, {}) : null, b2 && (0, H.t)(b2.ref).layout.fullBleed ? (0, t.jsx)(i.f, { position: "relative", flex: 1, minH: 0, children: d2(b2, e2) }) : (0, t.jsxs)(i.f, { position: "relative", flex: 1, minH: 0, display: "flex", children: [(0, t.jsx)(i.f, { ref: j2.containerRef, flex: 1, minW: 0, overflowY: "auto", px: 8, pb: 4, pt: 4 * !S2, sx: (0, eW.f)({ isAtTop: j2.isAtTop, hasOverflow: j2.showJump }), children: (0, t.jsx)(n.f, { direction: "column", maxW: b2 ? (0, H.t)(b2.ref).layout.wide ? "1200px" : eN : eN, mx: "auto", minH: "100%", children: b2 ? d2(b2, e2) : null }) }), (0, t.jsx)(eR.f, { visible: j2.showJump && f2, onClick: j2.pin, bottom: "16px" })] }), b2 && (0, t.jsx)(eD.v, { tabId: b2.id, tabRef: b2.ref }, b2.id), v2 ? (0, t.jsx)(ec.f, { position: "absolute", top: 2, insetEnd: 2, zIndex: 3, "aria-label": ei.X._({ id: "saip_v" }), icon: (0, t.jsx)(J.f, { icon: Q.gP }), size: "sm", variant: "ghost", borderRadius: "8px", onClick: h2 }) : null, b2 && !g2?.paneHeader && g2?.offersDownload && (0, G.D)(b2.ref) && (0, t.jsx)(i.f, { position: "absolute", top: 2, insetEnd: v2 ? 12 : 2, zIndex: 2, bg: y2, borderRadius: "8px", borderWidth: eP.C, borderStyle: "solid", borderColor: C2, boxShadow: "0 1px 2px rgba(15, 23, 42, 0.08)", children: (0, t.jsx)(eH.Y, { refValue: b2.ref }) }), b2 && g2?.hostsHelpWidget && (0, t.jsx)(i.f, { position: "absolute", bottom: eE.C, insetEnd: eE.X, zIndex: 2, "data-print-hidden": true, children: (0, t.jsx)(eM.f, { showShortcuts: false }) })] }) })] }) });
  }), eU = (0, s.memo)(function({ hostPane: e2, pane: t2, describers: i2 }) {
    return e2.renderTab(e2.tab, t2, i2);
  }), eq = ({ client: e2, handle: i2, files: n2, filesManager: r2, onSubmit: l2, title: a2, scaleLegacyCardsToFit: c2, hostPane: u2, onPrimaryDocRef: p2 }) => {
    let h2 = i2.sessionId, x2 = (0, N.L)(), m2 = (0, f.H)((e10) => e10.composerPrefill), b2 = (0, E.S)("harnessMultipage"), { connStatus: Y2, pendingMessage: Z2, streamingWritePath: Q2, onFormFinished: J2, formControlsWithWake: ee2, miniFormOpen: et2, workspaceVersion: ei2, tabs: en2 } = (0, F.f)({ client: e2, handle: i2, filesManager: r2, maxPanes: el.a });
    (0, eo.v)(h2, ei2);
    let er2 = (0, eo.s)(h2), { panes: es2, viewableFiles: ed2, recentRefs: ec2, replaceRef: eu2, replaceLabel: ef2, form: ep2, setTabIndicator: eh2 } = en2;
    (0, U.N)({ sessionId: h2, panes: es2, host: u2, onPrimaryDocRef: p2 });
    let { panes: ex2, openTab: em2, selectTab: eb2, moveTab: eg2, closeTabAndDismissForm: ev2, closeOtherTabs: ej2, paneAttentionRef: ew2, revealTab: eS2, openResearch: ek2, openSidePanelView: ey2, closeSidePanelView: eC2 } = (0, $.f)({ client: e2, handle: i2, hostPane: u2, tabs: en2, onFormFinished: J2 }), { sourcesActive: eR2, sourcesButtonRef: eW2, commitSidePanelClose: eE2, getCloseFocusTarget: eM2, togglePanel: eT2 } = (0, P.f)({ panes: ex2, form: ep2, openTab: em2, selectTab: eb2, moveTab: eg2, closeOtherTabs: ej2, closeTabAndDismissForm: ev2 }), e$2 = (0, s.useMemo)(() => et2 && ep2 ? (0, t.jsx)(q.f, { client: e2, form: ep2, controls: ee2, sessionId: h2 }, ep2.id) : void 0, [et2, ep2, ee2, h2, e2]), eP2 = (0, o.E)(), eL2 = (0, s.useRef)(false), eO2 = (0, s.useCallback)((e10) => 0 !== e10 || !eL2.current, []), { describers: ez2, getPromptClientContext: e_2 } = (0, A.f)(ex2, { isPaneVisible: eO2 }), eD2 = ep2 && "open" === ep2.status && "tab" === ep2.surface ? (0, G.b)(ep2.id) : null, eA2 = (0, f.O)(h2), { runs: eF2 } = (0, X.f)(n2, ei2, eA2), eH2 = (0, ea.f)(ed2, r2), eX2 = true === (0, E.S)("harnessFolders"), eN2 = (ex2[0]?.tabs.length ?? 0) > 0, eq2 = (ex2[1]?.tabs.length ?? 0) > 0, eV2 = ex2[1]?.tabs.find((e10) => e10.id === ex2[1]?.activeTabId) ?? null, eG2 = (0, W.f)(ex2[1]?.tabs.find((e10) => e10.id === ex2[1]?.activeTabId)?.ref ?? ""), eK2 = (0, y.f)(eG2) ? eG2.folderId : null, eY2 = (0, s.useCallback)((e10, i3) => u2 && e10.id === u2.tab.id ? (0, t.jsx)(eU, { hostPane: u2, pane: i3, describers: ez2 }, u2.tab.id) : (0, t.jsx)(D.f, { children: (0, t.jsx)(K.f, { tab: e10, pane: i3, describers: ez2, replaceRef: eu2, replaceLabel: ef2, closeTab: ev2 }) }, e10.id), [ev2, ez2, u2, ef2, eu2]), [eZ2] = (0, N.T)(h2), eQ2 = ((0, _.v)(eZ2), (e10, i3, n3) => (0, t.jsx)(V.j, { provenance: er2, viewableFiles: ed2, panes: ex2, paneIndex: e10, recentRefs: ec2, onOpen: (t2) => {
      u2 && (0, U.a)(u2.tab.ref, t2.ref) ? u2.onSelect() : ej2(e10, i3, em2({ ref: t2.ref, label: t2.label }));
    }, onActivate: (t2) => {
      eb2(e10, t2), t2 !== u2?.tab.id && ej2(e10, i3, t2);
    }, onClose: (t2) => ev2(e10, t2), onCompare: x2 ? (e11, t2) => {
      let i4 = (0, S.f)(e11) === z.t ? (0, z.V)((0, C.f)(e11)) : null;
      (0, S.f)(e11) === z.t && (i4?.length !== 2 || i4.some((e13) => e13 && (0, S.f)(e13) === (0, S.f)(t2))) || (console.debug("agent.document_compare.open"), em2({ ref: i4 ? (0, z.L)(i4[0], i4[1], t2) : (0, z.L)(e11, t2), label: "Comparison" }));
    } : void 0, onMoveHere: (t2) => {
      if (t2.otherPane) {
        if (t2.otherPane.tabId === u2?.tab.id) return void u2.onSelect();
        eg2(t2.otherPane.paneIndex, e10, [t2.otherPane.tabId]), ej2(e10, i3, t2.otherPane.tabId);
      }
    }, compact: n3 })), eJ2 = (e10, { tabs: i3, activeTabId: n3 }, r3) => {
      let s2 = i3.find((e11) => e11.id === n3), l3 = null != eD2 && i3.some((e11) => e11.ref === eD2);
      return (0, t.jsx)(eB, { pane: e10, paneCount: ex2.length, tabs: i3, activeTabId: n3, lockRef: l3 ? eD2 : null, renderTab: eY2, stripLeading: r3, activeTabStreaming: null != Q2 && void 0 !== s2 && (0, G.t)(s2.ref) === Q2, switcher: (0, t.jsxs)(w.f, { spacing: 2, minW: 0, flex: 1, sx: { containerType: "inline-size", containerName: T.U }, children: [0 === e10 && !b2 && eQ2(e10, i3, false), b2 && 0 === e10 && s2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(M.v, { tab: s2 }), (0, t.jsx)(M.y, { tab: s2 })] }), 0 === e10 && eX2 && e8 && (0, t.jsx)(T.l, { fileId: e8, viewedFolderId: eK2, onViewFolder: (e11) => {
        let t2 = (0, I.f)((0, R.f)({ folderId: e11.id }));
        eK2 === e11.id ? eC2(t2) : ey2({ ref: t2, label: e11.name });
      } })] }) });
    }, e02 = (0, s.useMemo)(() => ({ client: e2, harnessSessionId: h2, files: n2, filesManager: r2 }), [e2, n2, r2, h2]), e12 = (0, s.useMemo)(() => ({ form: ep2, formControls: ee2 }), [ep2, ee2]), e22 = (0, el.I)(ex2), e4 = (0, W.f)(ex2[0]?.tabs.find((e10) => e10.id === ex2[0]?.activeTabId)?.ref ?? ""), e8 = (0, k.f)(e4) ? e4.fileId : null, e3 = (0, s.useMemo)(() => ({ liveEditorPane: e22, stageGammaFileId: e8, scaleLegacyCardsToFit: c2, openTab: em2, openSidePanelView: ey2, closeSidePanelView: eC2 }), [eC2, e22, ey2, em2, c2, e8]), e6 = (0, s.useMemo)(() => (0, t.jsx)(O.f, {}), []), e5 = { title: a2, workspaceId: eP2?.workspaceId, sessionId: i2.sessionId, centerOpen: eN2, centerActiveTab: ex2[0]?.tabs.find((e10) => e10.id === ex2[0]?.activeTabId) ?? null, sidePanelOpen: eq2, sidePanelPrefersDockOverDrawer: !!eV2 && true === (0, H.t)(eV2.ref).prefersDockOverDrawer, renderCenterPane: ({ hiddenChatControls: e10 }) => ex2[0] ? eJ2(0, ex2[0], e10) : null, sidePanel: ex2[1] ? eJ2(1, ex2[1]) : null, renderStageCorner: ({ requestSidePanelClose: e10, chatOverlay: i3 }) => (0, t.jsxs)(M.c, { children: [!eN2 && !eq2 && eH2.length > 0 && (0, t.jsx)(eI, { files: eH2, onOpen: (e11) => em2(e11), trigger: "pill" }), !i3 && (0, t.jsx)(M.B, {}), false, (0, t.jsx)(g.f, { showRing: true })] }), chatHeaderEnd: b2 ? eQ2(0, ex2[0]?.tabs ?? [], true) : void 0, runtime: { workspace: e02, form: e12, stage: e3, setTabIndicator: eh2 }, commitSidePanelClose: eE2, getCloseFocusTarget: eM2, paneAttentionRef: ew2, chatOverlayRef: eL2, chat: (0, t.jsx)(D.f, { children: (0, t.jsx)(L.f, { client: e2, handle: i2, onSubmit: l2, getClientContext: e_2, connStatus: Y2, pending: Z2, composerPrefill: m2, composerBanner: e6, footer: e$2, researchRuns: eF2, onOpenResearch: ek2, onOpenFile: eS2 }) }) }, e9 = (0, j.A)(e5), e7 = !eN2 && !eq2;
    return e9 ? !u2 && e7 ? (0, t.jsx)(d.f, {}) : null : (0, t.jsxs)(v.f, { children: [(0, t.jsx)(B.d, { ...e5 }), e7 && (0, t.jsx)(d.f, {})] });
  }, eV = () => {
  }, eG = () => null, eK = ({ sessionless: e2, connected: i2, hostPane: n2 }) => {
    let r2 = (0, s.useMemo)(() => ({ ...e2, centerOpen: !!n2, sidePanelOpen: false, runtime: { ...e2.runtime, stage: { ...e2.runtime.stage, liveEditorPane: 0 } }, renderCenterPane: ({ hiddenChatControls: e3 }) => n2 ? (0, t.jsx)(eB, { pane: 0, tabs: [n2.tab], activeTabId: n2.tab.id, lockRef: null, paneCount: 1, renderTab: (e4, i3) => (0, t.jsx)(eU, { hostPane: n2, pane: i3, describers: n2.sessionlessDescribers }, n2.tab.id), stripLeading: e3, switcher: n2.sessionlessSwitcher, activeTabStreaming: false }) : null, renderStageCorner: ({ chatOverlay: e3 }) => (0, t.jsxs)(M.c, { children: [!e3 && (0, t.jsx)(M.B, {}), (0, t.jsx)(g.f, { showRing: true })] }), sidePanel: null, commitSidePanelClose: eV, getCloseFocusTarget: eG }), [n2, e2]);
    return (0, t.jsx)(v.f, { children: (0, t.jsx)(j.B, { sessionless: r2, children: i2 ? (0, t.jsx)(eq, { ...i2, hostPane: n2 }) : null }) });
  };
  var eY = e.i(84178);
  let eZ = { kind: "agents" }, eQ = (e2, t2) => {
    let [i2, n2] = (0, s.useState)(() => ({ key: e2 ?? "new", sessionId: e2 })), r2 = i2.sessionId === e2 ? i2 : { key: null === i2.sessionId && null !== e2 && e2 === t2 ? i2.key : e2 ?? "new", sessionId: e2 };
    return r2 !== i2 && n2(r2), r2.key;
  }, eJ = () => void 0, e0 = ({ routerReady: e2, selectedId: t2, hasHandle: i2, connStatus: n2, hasPendingMessage: r2 }) => t2 && i2 ? "connected" : r2 ? "pending" : !e2 || t2 && (0, h.G)(n2) ? "connecting" : t2 ? "error" : "sessionless", e1 = ({ entrySidebarInset: e2, connectError: n2, onSend: r2 }) => {
    let s2 = (0, a.Z)({ base: 4, md: 6 }) ?? 6, o2 = (0, a.Z)({ base: 6, sm: 8, md: "min(8vw, 14vh)", "4xl": "min(8vw, 25vh)" }) ?? "min(8vw, 14vh)";
    return (0, t.jsx)(i.f, { h: "100%", minH: 0, overflowY: "auto", overflowX: "clip", overscrollBehavior: "contain", children: (0, t.jsx)(i.f, { minH: "100%", paddingStart: `${e2}px`, children: (0, t.jsx)(i.f, { minH: "100%", p: s2, pt: o2, children: (0, t.jsx)(x.f, { ownsViewport: false, onSend: r2, route: l.i.Agents, connectError: n2 }) }) }) });
  };
  e.s(["f", 0, ({ entrySidebarInset: e2 = 0, scaleLegacyCardsToFit: l2, hostedSurface: a2 }) => {
    let h2 = (0, f.j)(), x2 = (0, f.H)((e3) => e3.client), g2 = (0, f.H)((e3) => e3.handle), v2 = (0, f.H)((e3) => e3.filesClient), j2 = (0, f.H)((e3) => e3.filesManager), w2 = (0, f.H)((e3) => e3.connStatus), S2 = (0, f.H)((e3) => e3.connectError), k2 = (0, f.H)((e3) => e3.selectedId), y2 = (0, u.i)(k2), C2 = (0, f.H)((e3) => e3.routerReady), I2 = (0, f.H)((e3) => e3.pendingMessage), R2 = (0, b.h)(), W2 = (0, o.E)(), [E2, M2] = (0, s.useState)(null), T2 = (0, s.useCallback)((e3) => {
      k2 && M2({ sessionId: k2, ref: e3 });
    }, [k2]), $2 = E2?.sessionId === k2 ? E2.ref : null, P2 = e0({ routerReady: C2, selectedId: k2, hasHandle: !!g2, connStatus: w2, hasPendingMessage: !!I2 }), L2 = y2?.title, O2 = "connected" === P2 && g2 && x2 && v2 && j2 ? { handle: g2, client: x2, filesClient: v2, filesManager: j2 } : null, z2 = "pending" === P2 ? I2 : null, _2 = eQ(O2 ? O2.handle.sessionId : k2, I2?.sessionId ?? null), D2 = !!a2 || !!O2, A2 = (0, s.useCallback)((e3, t2, i2, n2) => h2.sendMessage(e3, t2, i2, n2), [h2]), F2 = (0, s.useCallback)(async (e3) => {
      let t2 = await h2.startChat(e3.content, e3.modelConfig ?? void 0, (0, eY.Z)((0, eY.N)()), { powerLevel: e3.preset, destinationFolder: e3.destinationFolder ?? void 0, brandId: e3.sessionBrandId ?? void 0 });
      R2.resetSubmission(), (0, m.f)(e3, t2);
    }, [h2, R2]), H2 = (0, s.useMemo)(() => ({ title: z2 ? null : L2, workspaceId: W2?.workspaceId ?? null, sessionId: k2, runtime: { workspace: null, form: null, stage: { scaleLegacyCardsToFit: l2, openTab: eJ } }, chat: z2 ? (0, t.jsx)(c.v, { pending: z2 }) : null }), [W2?.workspaceId, z2, l2, k2, L2]);
    return (0, t.jsxs)(i.f, { h: "100%", minH: 0, minW: 0, overflow: "clip", children: [!a2 && (0, t.jsx)(p.f, { host: eZ, selection: k2, primaryDocRef: $2 }), a2 ? (0, t.jsx)(eK, { sessionless: a2.sessionless, hostPane: a2.hostPane, connected: "connected" === P2 && g2 && x2 && v2 && j2 ? { client: x2, handle: g2, files: v2, filesManager: j2, onSubmit: A2, title: L2, scaleLegacyCardsToFit: l2, onPrimaryDocRef: a2.onPrimaryDocRef } : null }) : O2 || z2 ? (0, t.jsx)(eK, { sessionless: H2, connected: O2 ? { client: O2.client, handle: O2.handle, files: O2.filesClient, filesManager: O2.filesManager, onSubmit: A2, title: L2, scaleLegacyCardsToFit: l2, onPrimaryDocRef: T2 } : null }, _2) : "connecting" === P2 ? (0, t.jsx)(n.f, { align: "center", justify: "center", h: "100%", children: (0, t.jsx)(r.f, { color: "purple.500" }) }) : (0, t.jsx)(e1, { entrySidebarInset: e2, onSend: F2, connectError: "error" === P2 ? S2 ?? { kind: "unknown", message: "" } : null }), !D2 && (0, t.jsx)(d.f, {})] });
  }, "a", 0, e0, "c", 0, eQ], 663048);
}]);
