;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ca4fdb1d-a604-6a57-3123-57042907ed88");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 832187, (e) => {
  "use strict";
  var i = e.i(391398), n = e.i(428683), o = e.i(191788), t = e.i(82050), r = e.i(202593), l = e.i(418755), s = e.i(957631), d = e.i(81882), a = e.i(300975), c = e.i(88279);
  e.i(256266);
  var u = e.i(820555), f = e.i(995938), h = e.i(382136), m = e.i(406112);
  e.i(828525);
  var p = e.i(209971), O = e.i(730943), x = e.i(487888), j = e.i(749e3);
  e.i(910287);
  var C = e.i(999361), g = e.i(839495), w = e.i(228208), v = e.i(351800), E = e.i(8443), b = e.i(280589);
  let y = ({ rootElement: e2 }) => {
    let n2 = (0, x.r)(), o2 = (0, x.j)(), { editor: r2 } = (0, c.U)(), s2 = (0, l.g)(t.Q), d2 = (0, l.g)(t.o), a2 = (0, j.f)("manage", d2), { showShare: u2, requestAccess: f2, pendingRequestLabel: h2 } = (0, w.f)(d2), { isOpen: y2, onOpen: P2, onClose: R2 } = (0, m.f)({ id: "mobile-toc-drawer" }), { isOpen: T2, onOpen: I2, onClose: A2 } = (0, m.f)({ id: "mobile-comment-feed-panel-drawer" }), { isOpen: F2, onOpen: M2, onClose: S } = (0, m.f)();
    return n2 && s2 ? (0, i.jsxs)(i.Fragment, { children: [(0, O.createPortal)((0, i.jsx)(C.f, { requestAccess: f2, showShare: u2, pendingRequestLabel: h2, showToc: !o2, onTocOpen: P2, showMenu: a2, onMenuOpen: M2 }), n2), (0, i.jsx)(b.f, { doc: s2, file: d2, showButton: false }), y2 && (0, i.jsx)(p.J, { isOpen: y2, onClose: R2, drawerProps: { returnFocusOnClose: false }, children: (0, i.jsx)(E.f, { rootElement: e2, handleClose: R2 }) }), T2 && (0, i.jsx)(p.J, { isOpen: T2, onClose: A2, drawerProps: { autoFocus: false, returnFocusOnClose: false }, children: (0, i.jsx)(v.f, { onClose: A2, editor: r2 }) }), (0, i.jsx)(g.f, { doc: s2, file: d2, isOpen: F2, onClose: S, editingEnabled: false, commentsEnabled: true, onCommentFeedOpen: I2 })] }) : null;
  };
  var P = e.i(191261), R = e.i(62902), T = e.i(541083), I = e.i(129199);
  let A = () => {
    let [e2, i2] = (0, o.useState)(null);
    return (0, o.useLayoutEffect)(() => {
      if (!e2) return;
      let i3 = () => {
        e2.style.setProperty("--editor-width", `${e2.getBoundingClientRect().width}px`);
      };
      i3();
      let n2 = new ResizeObserver(i3);
      return n2.observe(e2), () => {
        n2.disconnect(), e2.style.removeProperty("--editor-width");
      };
    }, [e2]), i2;
  }, F = () => ((0, T.f)(), null), M = ({ fileId: e2, docId: i2, requestId: n2, onHandled: s2 }) => {
    let d2 = (0, l.t)(), a2 = (0, l.g)(t.o), f2 = (0, l.g)(t.Q), { editor: m2 } = (0, c.U)(), p2 = (0, h.M)() || (0, u.Q)();
    return (0, o.useEffect)(() => {
      if (!n2 || a2?.id !== e2 || f2?.id !== i2 || !p2 && !m2) return;
      let o2 = requestAnimationFrame(() => {
        p2 ? P.f.emit("openSharePanel", { view: "export", source: "agentChat" }) : d2((0, r.W)({ file: a2, pageId: f2.id, panel: "sharing", subPanel: "export", source: "agentChat" })), s2(n2);
      });
      return () => cancelAnimationFrame(o2);
    }, [d2, f2, i2, m2, a2, e2, s2, n2, p2]), null;
  };
  e.s(["EmbeddedDocEditor", 0, ({ fileId: e2, docId: o2, isHostAgentOpen: t2, onOpenHostAgent: r2, exportRequestId: l2, onExportRequestHandled: c2, onEditorReady: u2, onFileThemeReady: h2, syncModeWithUrl: m2, canPickCardForAgent: p2 = false, canToggleAgentEditing: O2 = false, canAddCardWithAgent: x2 = false, canEditImageWithAgent: j2 = false }) => {
    let C2 = (0, I.f)(f.z.COLLABORATIVE);
    (0, s.f)();
    let g2 = A();
    return (0, i.jsx)(n.f, { ref: g2, w: "100%", h: "100%", minH: 0, position: "relative", overflow: "clip", children: (0, i.jsx)(d.O.Provider, { value: { isHostAgentOpen: t2, onOpenHostAgent: r2, canPickCardForAgent: p2, canToggleAgentEditing: O2, canAddCardWithAgent: x2, canEditImageWithAgent: j2 }, children: (0, i.jsx)(a.f, { forceHeight: "100%", children: (0, i.jsx)(R.f, { docEditorType: C2, docId: o2, canonicalizeUrl: m2, chrome: "embedded", editorStatusPresentation: "inline", onEditorReady: u2, onFileThemeReady: h2, condensedDocumentActions: true, syncModeWithUrl: m2, children: (0, i.jsx)(M, { fileId: e2, docId: o2, requestId: l2, onHandled: c2 }) }) }) }) });
  }, "MinimalEmbeddedDocEditor", 0, ({ fileId: e2, docId: t2, exportRequestId: r2, onExportRequestHandled: l2, onEditorReady: d2, onFileThemeReady: c2, syncModeWithUrl: u2 = false }) => {
    let h2 = (0, I.f)(f.z.COLLABORATIVE);
    (0, s.f)();
    let [m2, p2] = (0, o.useState)(null), O2 = A(), x2 = (0, o.useCallback)((e3) => {
      p2(e3), O2(e3);
    }, [O2]), j2 = (0, o.useMemo)(() => (0, i.jsx)(y, { rootElement: m2 }), [m2]), C2 = (0, o.useMemo)(() => (0, i.jsx)(F, {}), []);
    return (0, i.jsx)(n.f, { ref: x2, w: "100%", position: "relative", overflow: "clip", children: (0, i.jsx)(a.f, { forceHeight: "auto", children: (0, i.jsxs)(R.f, { docEditorType: h2, docId: t2, canonicalizeUrl: u2, chrome: "minimal", editorStatusPresentation: "inline", onEditorReady: d2, onFileThemeReady: c2, syncModeWithUrl: u2, isReadOnly: true, viewportScroll: true, children: [(0, i.jsx)(M, { fileId: e2, docId: t2, requestId: r2, onHandled: l2 }), j2, C2] }) }) });
  }], 832187);
}, 903583, function(e) {
  e.n(e.i(832187));
}]);
