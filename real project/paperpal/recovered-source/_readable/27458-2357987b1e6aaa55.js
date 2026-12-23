(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[27458], { 317: (e, t, n) => {
  "use strict";
  n.d(t, { l: () => a });
  var l = n(79002), r = n(53239);
  function a(e2) {
    let { editor: t2 } = (0, l.aA)(), n2 = (0, r.useMemo)(() => e2 || t2, [e2, t2]);
    return (0, l.er)({ editor: n2, selector: (e3) => e3.editor ? { editor: e3.editor, editorState: e3.editor.state, canCommand: e3.editor.can } : { editor: null, editorState: void 0, canCommand: void 0 } }) || { editor: null };
  }
}, 458: (e, t, n) => {
  "use strict";
  n.d(t, { Jd: () => c, vu: () => s });
  var l = n(80263), r = n(60450), a = n(48883), i = n(53239);
  let o = (0, i.createContext)({ loggedInUserName: "", user: { color: "", id: "", name: "", avatar: "" } });
  function s(e2) {
    let { children: t2, collabToken: n2 } = e2, { authState: s2 } = (0, a.Z)(), c2 = (0, i.useMemo)(() => {
      var e3;
      return "logged in" === s2.name && null != (e3 = s2.user.name) ? e3 : "";
    }, [s2]), d = (0, i.useMemo)(() => {
      var e3;
      return "logged in" === s2.name && null != (e3 = s2.user.ssoUserId) ? e3 : "";
    }, [s2]), u = (0, i.useMemo)(() => {
      let e3 = (0, r.f)(n2);
      return { id: String(d), name: c2, color: e3.indicatorColor, isReadOnlyAccess: e3.isReadOnlyAccess, isOwner: e3.isOwner };
    }, [n2, d, c2]);
    return (0, l.jsx)(o.Provider, { value: { user: u, loggedInUserName: c2 }, children: t2 });
  }
  let c = () => (0, i.useContext)(o);
}, 1214: (e, t, n) => {
  "use strict";
  n.d(t, { W1: () => I, IU: () => k, D4: () => R, rm: () => N, rX: () => E, N0: () => S, Dr: () => L });
  var l = n(80263), r = n(46947), a = n(5685), i = n(93066), o = n(43299), s = n(32192), c = n(64573), d = n(54183), u = n(95064), p = n(53296), m = n(72862);
  n(30879);
  var h = n(96610), g = n(53239);
  let f = (0, g.forwardRef)((e2, t2) => {
    let { as: n2 = "div", ...l2 } = e2, r2 = { ...l2 };
    return "label" === n2 && (r2.onMouseDown = (e3) => {
      var t3;
      e3.target.closest("button, input, select, textarea") || (null == (t3 = l2.onMouseDown) || t3.call(l2, e3), !e3.defaultPrevented && e3.detail > 1 && e3.preventDefault());
    }), (0, g.createElement)(n2, { ...r2, ref: t2, className: (0, h.cn)("tiptap-label", l2.className) });
  });
  f.displayName = "Label";
  let x = (0, g.createContext)(false), C = (0, g.createContext)({ isRootMenu: false, open: false }), b = () => (0, g.useContext)(x), v = () => (0, g.useContext)(C);
  var w = n(46017);
  n(69859);
  var y = n(15679), j = n(39687);
  function I(e2) {
    let { children: t2, trigger: n2, value: i2, onOpenChange: o2, onValueChange: s2, onValuesChange: c2, ...d2 } = e2, u2 = !r.KZ(), [p2, h2] = (0, g.useState)(false), f2 = !!c2 || u2, b2 = (0, g.useCallback)((e3) => {
      void 0 === d2.open && h2(e3), null == o2 || o2(e3);
    }, [d2.open, o2]), v2 = (0, g.useMemo)(() => {
      var e3;
      return { isRootMenu: u2, open: null != (e3 = d2.open) ? e3 : p2 };
    }, [u2, d2.open, p2]), w2 = (0, l.jsxs)(a.B, { open: p2, setOpen: b2, setValues: c2, showTimeout: 100, ...d2, children: [n2, (0, l.jsx)(C.Provider, { value: v2, children: (0, l.jsx)(x.Provider, { value: f2, children: t2 }) })] });
    return f2 ? (0, l.jsx)(m.vY, { value: i2, setValue: s2, children: w2 }) : w2;
  }
  function N(e2) {
    let { children: t2, className: n2, ref: r2, onClickOutside: a2, ...o2 } = e2, s2 = (0, g.useRef)(null), { open: c2 } = v(), d2 = (0, w.uB)();
    return !(function(e3, t3) {
      let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "mousedown", l2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      !(function(e4, t4, n4, l3) {
        let r3 = (0, g.useRef)(t4);
        (0, j.E)(() => {
          r3.current = t4;
        }, [t4]), (0, g.useEffect)(() => {
          var t5;
          let a3 = null != (t5 = null == n4 ? void 0 : n4.current) ? t5 : window;
          if (!(a3 && a3.addEventListener)) return;
          let i2 = (e5) => {
            r3.current(e5);
          };
          return a3.addEventListener(e4, i2, l3), () => {
            a3.removeEventListener(e4, i2, l3);
          };
        }, [e4, n4, l3]);
      })(n3, (n4) => {
        let l3 = n4.target;
        l3 && l3.isConnected && (Array.isArray(e3) ? e3.filter((e4) => !!e4.current).every((e4) => e4.current && !e4.current.contains(l3)) : e3.current && !e3.current.contains(l3)) && (n4.stopPropagation(), n4.preventDefault(), n4.stopImmediatePropagation(), t3(n4));
      }, void 0, l2);
    })(s2, a2 || (() => {
    })), (0, l.jsx)(i.W, { ref: (0, y.r)(s2, r2), className: (0, h.cn)("tiptap-menu-content", n2), "data-side": d2, "data-state": c2 ? "open" : "closed", gutter: 4, flip: true, unmountOnHide: true, ...o2, children: t2 });
  }
  let k = (0, g.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(o.I, { ref: t2, ...r2, className: (0, h.cn)("tiptap-menu-button", n2) });
  });
  k.displayName = "MenuButton";
  let R = (0, g.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(s.D, { ref: t2, ...r2, className: (0, h.cn)("tiptap-menu-button-arrow", n2) });
  });
  R.displayName = "MenuButtonArrow";
  let E = (0, g.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(c.r, { ref: t2, ...r2, className: (0, h.cn)("tiptap-menu-group", n2) });
  });
  E.displayName = "MenuGroup";
  let S = (0, g.forwardRef)((e2, t2) => (0, l.jsx)(f, { ref: t2, ...e2 }));
  S.displayName = "MenuGroupLabel", (0, g.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(d.p, { ref: t2, ...r2, className: (0, h.cn)("tiptap-menu-item-check", n2) });
  }).displayName = "MenuItemCheck";
  let M = (0, g.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(u.s, { ref: t2, ...r2, className: (0, h.cn)("tiptap-menu-item-radio", n2) });
  });
  M.displayName = "MenuItemRadio";
  let L = function(e2) {
    let { name: t2, value: n2, preventClose: a2, className: i2, ...o2 } = e2, s2 = r.KZ(), c2 = b(), d2 = (0, w.Ix)(s2, a2), u2 = { blurOnHoverEnd: false, focusOnHover: true, className: (0, h.cn)("tiptap-menu-item", i2), ...o2 };
    return c2 ? (0, l.jsx)(m.x4, { ...u2, hideOnClick: d2 }) : t2 && n2 ? (0, l.jsx)(M, { ...u2, hideOnClick: true, name: t2, value: n2 }) : (0, l.jsx)(p.D, { ...u2 });
  };
}, 1241: (e, t, n) => {
  "use strict";
  n.d(t, { D: () => r });
  var l = n(53239);
  function r() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "max", t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 768, [n2, r2] = (0, l.useState)(void 0);
    return (0, l.useEffect)(() => {
      let n3 = window.matchMedia("min" === e2 ? "(min-width: ".concat(t2, "px)") : "(max-width: ".concat(t2 - 1, "px)")), l2 = (e3) => r2(e3.matches);
      return r2(n3.matches), n3.addEventListener("change", l2), () => n3.removeEventListener("change", l2);
    }, [e2, t2]), !!n2;
  }
}, 1405: (e, t, n) => {
  "use strict";
  n.d(t, { L: () => m });
  var l = n(80263), r = n(44020), a = n(90802);
  let i = (e2, t2) => {
    if (!t2 || !e2) return false;
    let n2 = e2.view.dom.parentElement, l2 = e2.view.dom;
    return !!n2 && (n2 === t2 || l2 === t2 || n2.contains(t2));
  };
  var o = n(12e3), s = n(317), c = n(48392), d = n(96610), u = n(30131), p = n(53239);
  let m = (0, p.forwardRef)((e2, t2) => {
    let { editor: n2, shouldShow: m2, floatingOptions: h, zIndex: g = 48, onOpenChange: f, referenceElement: x, getBoundingClientRect: C = c.L5, closeOnEscape: b = true, children: v, style: w, resetTextSelectionOnClose: y = true, ...j } = e2, [I, N] = (0, p.useState)(void 0 !== m2 && m2), k = (0, p.useRef)(null), R = (0, p.useRef)(false), E = (0, p.useRef)(false), S = (0, p.useRef)(null), M = (0, p.useRef)(C), { editor: L } = (0, s.l)(n2);
    (0, p.useEffect)(() => {
      S.current = L, M.current = C;
    }, [L, C]);
    let A = (0, p.useCallback)((e3) => {
      null == f || f(e3), N(e3);
    }, [f]), H = (0, p.useMemo)(() => x || (() => S.current ? M.current(S.current) : null), [x]), { isMounted: T, ref: Z, style: V, getFloatingProps: B } = (0, o.K)(I, H, g, { placement: "top", middleware: [(0, r.BN)(), (0, r.UU)(), (0, r.cY)(4)], onOpenChange: (e3) => {
      if (!e3 && L && y) {
        let e4 = L.state.tr.setSelection(u.LN.near(L.state.doc.resolve(0)));
        L.view.dispatch(e4);
      }
      A(e3);
    }, dismissOptions: { enabled: true, escapeKey: true, outsidePress(e3) {
      let t3 = e3.target;
      return !!t3 && !i(L, t3);
    } }, ...h }), G = (0, p.useCallback)(() => {
      if (!L) return;
      let e3 = C(L);
      if (e3 && void 0 !== m2 && !E.current) return void A(m2);
      let t3 = (0, c.$9)(L);
      e3 && !E.current && (t3 || R.current) ? A(true) : R.current || t3 && !E.current && L.isEditable || A(false);
    }, [L, C, A, m2]);
    (0, p.useEffect)(() => {
      if (!L || !b) return;
      let e3 = (e4) => "Escape" === e4.key && !!I && (A(false), true), t3 = L.view.dom;
      return t3.addEventListener("keydown", e3), () => {
        t3.removeEventListener("keydown", e3);
      };
    }, [L, I, b, A]), (0, p.useEffect)(() => {
      if (!L) return;
      let e3 = (e4) => {
        if (R.current) {
          R.current = false;
          return;
        }
        let t4 = e4.relatedTarget;
        if (!t4) return;
        let n3 = i(L, t4), l2 = k.current, r2 = l2 && (l2 === t4 || l2.contains(t4));
        n3 || r2 || !I || A(false);
      }, t3 = L.view.dom;
      return t3.addEventListener("blur", e3), () => {
        t3.removeEventListener("blur", e3);
      };
    }, [L, A, I]), (0, p.useEffect)(() => {
      if (!L) return;
      let e3 = () => {
        I && A(false);
      }, t3 = L.view.dom;
      return t3.addEventListener("dragstart", e3), t3.addEventListener("dragover", e3), () => {
        t3.removeEventListener("dragstart", e3), t3.removeEventListener("dragover", e3);
      };
    }, [L, I, A]), (0, p.useEffect)(() => {
      if (!L) return;
      let e3 = (e4) => {
        if (0 !== e4.button || (E.current = true, 1 !== e4.detail)) return;
        let { state: t4, view: n4 } = L, l3 = n4.posAtCoords({ left: e4.clientX, top: e4.clientY });
        if (!l3 || !(0, d.u1)(l3.pos)) return;
        let r2 = t4.doc.resolve(l3.pos).nodeBefore;
        if (!r2 || r2.isBlock) return;
        let a2 = t4.tr.setSelection(u.LN.near(t4.doc.resolve(l3.pos)));
        n4.dispatch(a2);
      }, t3 = () => {
        E.current && (E.current = false, G());
      }, n3 = L.view.dom, l2 = L.view.root;
      return n3.addEventListener("mousedown", e3), l2.addEventListener("mouseup", t3), () => {
        n3.removeEventListener("mousedown", e3), l2.removeEventListener("mouseup", t3);
      };
    }, [L, G]), (0, p.useEffect)(() => {
      if (L) return L.on("selectionUpdate", G), () => {
        L.off("selectionUpdate", G);
      };
    }, [L, G]), (0, p.useEffect)(() => {
      L && G();
    }, [L, G]);
    let W = (0, p.useMemo)(() => w && Object.keys(w).length > 0 ? w : V, [w, V]), F = (0, a.SV)([Z, t2, k]);
    return L && T && I ? (0, l.jsx)("div", { ref: F, style: { ...W }, ...j, ...B(), children: v }) : null;
  });
  m.displayName = "FloatingElement";
}, 1831: (e, t, n) => {
  "use strict";
  n.d(t, { i: () => l });
  let l = { type: "doc", content: [{ type: "heading", attrs: { id: "ade1f2db-c75d-49f8-9581-aab5589a874a", textAlign: "left", backgroundColor: null, nodeTextAlign: null, nodeVerticalAlign: null, level: 1 }, content: [{ type: "text", text: "Writing samples to get you started" }] }, { type: "paragraph", attrs: { id: "31a1b112-ef3f-46db-8488-380fc57e57e6", textAlign: "left", backgroundColor: null, nodeTextAlign: null, nodeVerticalAlign: null }, content: [{ type: "text", text: "Digital transformations has revolutionized many sectors, reshaping business models, operational process and customer interaction across many industries and geographical regions in the post-pandemic era " }, { type: "paperpal-citation", attrs: { id: "b0be94f881b33d05ab0f9cf643492dfc", label: "IihLcmF1cyBldCBhbC4sIDIwMjEpIg==", citations: "Ilt7XCJpZFwiOlwiYjBiZTk0Zjg4MWIzM2QwNWFiMGY5Y2Y2NDM0OTJkZmNcIixcImR5c29uX2lkXCI6XCJiMGJlOTRmODgxYjMzZDA1YWIwZjljZjY0MzQ5MmRmY1wiLFwiaXRlbVR5cGVcIjpcImpvdXJuYWxBcnRpY2xlXCIsXCJhYnN0cmFjdFwiOlwiVGhlIGluY3JlYXNpbmcgZGlnaXRhbGl6YXRpb24gb2YgZWNvbm9taWVzIGhhcyBoaWdobGlnaHRlZCB0aGUgaW1wb3J0YW5jZSBvZiBkaWdpdGFsIHRyYW5zZm9ybWF0aW9uIGFuZCBob3cgaXQgY2FuIGhlbHAgYnVzaW5lc3NlcyBzdGF5IGNvbXBldGl0aXZlIGluIHRoZSBtYXJrZXQuIEhvd2V2ZXIsIGRpc3J1cHRpdmUgY2hhbmdlcyBub3Qgb25seSBvY2N1ciBhdCB0aGUgY29tcGFueSBsZXZlbDsgdGhleSBhbHNvIGhhdmUgZW52aXJvbm1lbnRhbCwgc29jaWV0YWwsIGFuZCBpbnN0aXR1dGlvbmFsIGltcGxpY2F0aW9ucy4gVGhpcyBpcyB0aGUgcmVhc29uIHdoeSBkdXJpbmcgdGhlIHBhc3QgdHdvIGRlY2FkZXMgdGhlIHJlc2VhcmNoIG9uIGRpZ2l0YWwgdHJhbnNmb3JtYXRpb24gaGFzIHJlY2VpdmVkIGdyb3dpbmcgYXR0ZW50aW9uLCB3aXRoIGEgd2lkZSByYW5nZSBvZiB0b3BpY3MgaW52ZXN0aWdhdGVkIGluIHRoZSBsaXRlcmF0dXJlLiBUaGUgZm9sbG93aW5nIGFpbXMgdG8gcHJvdmlkZSBpbnNpZ2h0IHJlZ2FyZGluZyB0aGUgY3VycmVudCBzdGF0ZSBvZiB0aGUgbGl0ZXJhdHVyZSBvbiBkaWdpdGFsIHRyYW5zZm9ybWF0aW9uIChEVCkgYnkgY29uZHVjdGluZyBhIHN5c3RlbWF0aWMgbGl0ZXJhdHVyZSByZXZpZXcuIEFuIGFuYWx5c2lzIG9mIGNvLW9jY3VycmVuY2UgdXNpbmcgdGhlIHNvZnR3YXJlIFZPU3ZpZXdlciB3YXMgY29uZHVjdGVkIHRvIGdyYXBoaWNhbGx5IHZpc3VhbGl6ZSB0aGUgbGl0ZXJhdHVyZeKAmXMgbm9kZSBuZXR3b3JrLiBBcHByb2FjaGVkIHRoaXMgd2F5LCB0aGUgc3lzdGVtYXRpYyBsaXRlcmF0dXJlIHJldmlldyBkaXNwbGF5cyBtYWpvciByZXNlYXJjaCBhdmVudWVzIG9mIGRpZ2l0YWwgdHJhbnNmb3JtYXRpb24gdGhhdCBjb25zaWRlciB0ZWNobm9sb2d5IGFzIHRoZSBtYWluIGRyaXZlciBvZiB0aGVzZSBjaGFuZ2VzLiBUaGlzIHBhcGVyIHF1YWxpdGF0aXZlbHkgY2xhc3NpZmllcyB0aGUgbGl0ZXJhdHVyZSBvbiBkaWdpdGFsIGJ1c2luZXNzIHRyYW5zZm9ybWF0aW9uIGludG8gdGhyZWUgZGlmZmVyZW50IGNsdXN0ZXJzIGJhc2VkIG9uIHRlY2hub2xvZ2ljYWwsIGJ1c2luZXNzLCBhbmQgc29jaWV0YWwgaW1wYWN0cy4gU2V2ZXJhbCByZXNlYXJjaCBnYXBzIGlkZW50aWZpZWQgaW4gdGhlIGxpdGVyYXR1cmUgb24gRFQgYXJlIHByb3Bvc2VkIGFzIGZ1dHVyZXMgbGluZXMgb2YgcmVzZWFyY2ggd2hpY2ggY291bGQgcHJvdmlkZSB1c2VmdWwgaW5zaWdodHMgdG8gdGhlIGdvdmVybm1lbnQgYW5kIHByaXZhdGUgc2VjdG9ycyBpbiBvcmRlciB0byBhZGFwdCB0byB0aGUgZGlzcnVwdGl2ZSBjaGFuZ2VzIGZvdW5kIGluIGJ1c2luZXNzIGFzIGEgcmVzdWx0IG9mIHRoaXMgcGhlbm9tZW5vbiwgYXMgd2VsbCBhcyB0byByZWR1Y2UgaXRzIG5lZ2F0aXZlIGltcGFjdHMgb24gc29jaWV0eSBhbmQgdGhlIGVudmlyb25tZW50LlwiLFwidHlwZVwiOlwiYXJ0aWNsZS1qb3VybmFsXCIsXCJwdWJsaXNoZXJcIjpcIlwiLFwicmV0cmFjdGVkXCI6ZmFsc2UsXCJzaG9ydC1jb250YWluZXItdGl0bGVcIjpbXCJTYWdlIE9wZW5cIl0sXCJjb250YWluZXItdGl0bGUtc2hvcnRcIjpcIlNhZ2UgT3BlblwiLFwiYXV0aG9yXCI6W3tcImZhbWlseVwiOlwiS3JhdXNcIixcImdpdmVuXCI6XCJTYXNjaGFcIn0se1wiZmFtaWx5XCI6XCJKb25lc1wiLFwiZ2l2ZW5cIjpcIlBhdWxcIn0se1wiZmFtaWx5XCI6XCJLYWlsZXJcIixcImdpdmVuXCI6XCJOb3JiZXJ0XCJ9LHtcImZhbWlseVwiOlwiV2Vpbm1hbm5cIixcImdpdmVuXCI6XCJBbGV4YW5kcmFcIn0se1wiZmFtaWx5XCI6XCJDaGFwYXJyby1CYW5lZ2FzXCIsXCJnaXZlblwiOlwiTnVyaWFcIn0se1wiZmFtaWx5XCI6XCJSb2lnLVRpZXJub1wiLFwiZ2l2ZW5cIjpcIk5vcmF0XCJ9XSxcImFjY2Vzc2VkXCI6e1wiZGF0ZS1wYXJ0c1wiOltbXCIyMDI2XCIsXCI4XCIsXCIxMVwiXV19LFwiaXNzdWVkXCI6e1wiZGF0ZS1wYXJ0c1wiOltbXCIyMDIxXCIsXCI3XCIsXCIxXCJdXX0sXCJjb250YWluZXItdGl0bGVcIjpcIlNhZ2UgT3BlblwiLFwiRE9JXCI6XCIxMC4xMTc3LzIxNTgyNDQwMjExMDQ3NTc2XCIsXCJpc3N1ZVwiOlwiM1wiLFwicGFnZVwiOlwiMjE1ODI0NDAyMTEwNDc1XCIsXCJ0aXRsZVwiOlwiRGlnaXRhbCBUcmFuc2Zvcm1hdGlvbjogQW4gT3ZlcnZpZXcgb2YgdGhlIEN1cnJlbnQgU3RhdGUgb2YgdGhlIEFydCBvZiBSZXNlYXJjaFwiLFwidm9sdW1lXCI6XCIxMVwifV0i", citationMode: null, narrativeIds: null } }, { type: "text", text: ". " }, { type: "text", marks: [{ type: "aiInsert", attrs: { "data-insertion-type": "ai-generated", "data-req-id": "c4f3e8fd-3df7-429e-b127-6bf9b69a8b17", "data-feature-name": "AI_CHAT", "data-source": "SIDE_BAR" } }], text: "From booking medical appointments to making payments and participating in classroom activities, digital tools have become increasingly integrated into everyday life through interconnected platforms. In particular, digital payment use has expanded substantially as consumers adopt convenient electronic payment options" }, { type: "text", text: " " }, { type: "paperpal-citation", attrs: { id: "10.2866/9860161", label: "IihFdXJvcGVhbiBDZW50cmFsIEJhbmssIDIwMjQpIg==", citations: "Ilt7XCJpZFwiOlwiMTAuMjg2Ni85ODYwMTYxXCIsXCJkeXNvbl9pZFwiOlwiXCIsXCJ0eXBlXCI6XCJqb3VybmFsQXJ0aWNsZVwiLFwiY3NsVHlwZVwiOlwiYXJ0aWNsZS1qb3VybmFsXCIsXCJ0aXRsZVwiOlwiU3R1ZHkgb24gdGhlIHBheW1lbnQgYXR0aXR1ZGVzIG9mIGNvbnN1bWVycyBpbiB0aGUgZXVybyBhcmVhIDIwMjRcIixcImFic3RyYWN0XCI6XCJUaGUgRXVyb3BlYW4gQ2VudHJhbCBCYW5rIChFQ0IpIGlzIHRoZSBjZW50cmFsIGJhbmsgb2YgdGhlIEV1cm9wZWFuIFVuaW9uIGNvdW50cmllcyB3aGljaCBoYXZlIGFkb3B0ZWQgdGhlIGV1cm8uIE91ciBtYWluIHRhc2sgaXMgdG8gbWFpbnRhaW4gcHJpY2Ugc3RhYmlsaXR5IGluIHRoZSBldXJvIGFyZWEgYW5kIHNvIHByZXNlcnZlIHRoZSBwdXJjaGFzaW5nIHBvd2VyIG9mIHRoZSBzaW5nbGUgY3VycmVuY3kuXCIsXCJpc3N1ZWRcIjp7XCJkYXRlLXBhcnRzXCI6W1tcIjIwMjRcIixcIjEyXCIsXCIxOVwiXV19LFwiRE9JXCI6XCIxMC4yODY2Lzk4NjAxNjFcIixcIlVSTFwiOlwiaHR0cHM6Ly93d3cuZWNiLmV1cm9wYS5ldS9zdGF0cy9lY2Jfc3VydmV5cy9zcGFjZS9odG1sL2VjYi5zcGFjZTIwMjR+MTlkNDZmMGYxNy5lbi5odG1sXCIsXCJJU1NOXCI6XCIyODExLTY4MVhcIixcImxhbmd1YWdlXCI6XCJlblwiLFwic291cmNlXCI6XCJ3d3cuZWNiLmV1cm9wYS5ldVwiLFwiYXV0aG9yXCI6W3tcImdpdmVuXCI6XCJcIixcImZhbWlseVwiOlwiRXVyb3BlYW4gQ2VudHJhbCBCYW5rXCJ9XX1dIg==", citationMode: null, narrativeIds: null } }, { type: "text", text: "." }] }, { type: "paragraph", attrs: { id: "1438b6c4-b9ab-4dfc-a1ce-b2f7b0f47402", textAlign: "left", backgroundColor: null, nodeTextAlign: null, nodeVerticalAlign: null }, content: [{ type: "text", text: "Green total factor productivity (GTFP) has emerged as a crucial metric in this context, measuring the efficiency of economic growth while considering environmental factors with statistical significance observed across 15 OECD countries using multi-level modeling approaches (F(2,43) = 8.92, p = 0.004, \u03B7\xB2 = 0.29) " }, { type: "paperpal-citation", attrs: { id: "ff4d438892ce38678c150a2f1aa1116b;f09397a8dca53a6db50c6a8d2fbd7519", label: "IihBYmJhbiwgMjAyNjsgSmluIGV0IGFsLiwgMjAyMiki", citations: "Ilt7XCJpZFwiOlwiZmY0ZDQzODg5MmNlMzg2NzhjMTUwYTJmMWFhMTExNmJcIixcImR5c29uX2lkXCI6XCJmZjRkNDM4ODkyY2UzODY3OGMxNTBhMmYxYWExMTE2YlwiLFwiaXRlbVR5cGVcIjpcImpvdXJuYWxBcnRpY2xlXCIsXCJhYnN0cmFjdFwiOlwiQUJTVFJBQ1QgVGhpcyBzdHVkeSBpbnZlc3RpZ2F0ZXMgd2hldGhlciB0b3RhbCBmYWN0b3IgcHJvZHVjdGl2aXR5IChURlApIHByb21vdGVzIGVudmlyb25tZW50YWwgc3VzdGFpbmFiaWxpdHkgYW5kIGV4YW1pbmVzIHRoZSBtb2RlcmF0aW5nIGFuZCBtZWRpYXRpbmcgcm9sZXMgb2YgZmluYW5jaWFsIGRldmVsb3BtZW50IGluIHNoYXBpbmcgdGhpcyByZWxhdGlvbnNoaXAuIFVzaW5nIGJhbGFuY2VkIHBhbmVsIGRhdGEgZm9yIDkyIGNvdW50cmllcyBmcm9tIDIwMDAgdG8gMjAyMywgdGhlIGFuYWx5c2lzIGVtcGxveXMgZHluYW1pYyB0d2/igJBzdGVwIEdlbmVyYWxpc2VkIE1ldGhvZCBvZiBNb21lbnRzIChHTU0pLCBMZXdiZWwncyAyU0xTLCBhbmQgcGFuZWwgdGhyZXNob2xkIHJlZ3Jlc3Npb24gdGVjaG5pcXVlcyB0byBhZGRyZXNzIGVuZG9nZW5laXR5IGFuZCBjYXB0dXJlIG5vbmxpbmVhciBkeW5hbWljcy4gRW52aXJvbm1lbnRhbCBkZWdyYWRhdGlvbiBpcyBtZWFzdXJlZCB1c2luZyB0aGUgZWNvbG9naWNhbCBmb290cHJpbnQgYW5kIENPIDIgZW1pc3Npb25zLiBUaGUgZmluZGluZ3MgaW5kaWNhdGUgdGhhdCBwcm9kdWN0aXZpdHkgZ3Jvd3RoIHNpZ25pZmljYW50bHkgcmVkdWNlcyBlbnZpcm9ubWVudGFsIGRlZ3JhZGF0aW9uIGJ5IGltcHJvdmluZyByZXNvdXJjZeKAkHVzZSBlZmZpY2llbmN5IGFuZCBmb3N0ZXJpbmcgY2xlYW5lciBwcm9kdWN0aW9uIHByb2Nlc3Nlcy4gRmluYW5jaWFsIGRldmVsb3BtZW50IGFuZCBmaW5hbmNpYWwgaW5zdGl0dXRpb25zIGZ1cnRoZXIgc3RyZW5ndGhlbiB0aGlzIGVmZmVjdCBieSBmYWNpbGl0YXRpbmcgaW52ZXN0bWVudCBpbiBncmVlbiB0ZWNobm9sb2dpZXMgYW5kIHN1c3RhaW5hYmxlIGluZnJhc3RydWN0dXJlLiBIb3dldmVyLCBmaW5hbmNpYWwgbWFya2V0cyBleGhpYml0IG1peGVkIGVudmlyb25tZW50YWwgaW1wYWN0cywgcmVmbGVjdGluZyBzaG9ydOKAkHRlcm0gcHJvZml0IGluY2VudGl2ZXMuIFRocmVzaG9sZCBlc3RpbWF0aW9ucyByZXZlYWwgdGhhdCBURlAgaW5pdGlhbGx5IGludGVuc2lmaWVzIGVudmlyb25tZW50YWwgcHJlc3N1cmUgYXQgbG93IGxldmVscyBvZiBmaW5hbmNpYWwgZGV2ZWxvcG1lbnQgYnV0IGJlY29tZXMgZW52aXJvbm1lbnRhbGx5IGJlbmVmaWNpYWwgb25jZSBjcml0aWNhbCBmaW5hbmNpYWwgdGhyZXNob2xkcyBhcmUgc3VycGFzc2VkLiBUaGUgbWVkaWF0aW9uIGFuYWx5c2lzIGlkZW50aWZpZXMgZW5lcmd5IGVmZmljaWVuY3kgYXMgdGhlIGRvbWluYW50IHRyYW5zbWlzc2lvbiBjaGFubmVsIHRocm91Z2ggd2hpY2ggVEZQIHJlZHVjZXMgZW52aXJvbm1lbnRhbCBkZWdyYWRhdGlvbiwgd2hpbGUgaW5kdXN0cmlhbCBleHBhbnNpb24gcGFydGlhbGx5IG9mZnNldHMgdGhlc2UgZ2FpbnMuIEFkZGl0aW9uYWwgY2hhbm5lbHMgaW5jbHVkZSB0ZWNobm9sb2dpY2FsIGlubm92YXRpb24gYW5kIHRyYWRlIG9wZW5uZXNzLCB0aG91Z2ggdGhlaXIgbWVkaWF0aW5nIHJvbGVzIGFyZSByZWxhdGl2ZWx5IG1vZGVzdC4gT3ZlcmFsbCwgdGhlIHJlc3VsdHMgaGlnaGxpZ2h0IHRoZSBpbXBvcnRhbmNlIG9mIHdlbGzigJBkZXZlbG9wZWQgYW5kIHdlbGzigJByZWd1bGF0ZWQgZmluYW5jaWFsIHN5c3RlbXMgaW4gY29udmVydGluZyBwcm9kdWN0aXZpdHkgZ2FpbnMgaW50byBlbnZpcm9ubWVudGFsIGJlbmVmaXRzLiBUaGUgc3R1ZHkgcHJvdmlkZXMgcG9saWN54oCQcmVsZXZhbnQgaW5zaWdodHMgZm9yIGRlc2lnbmluZyBpbnRlZ3JhdGVkIHByb2R1Y3Rpdml0eSwgZmluYW5jaWFsLCBhbmQgZW52aXJvbm1lbnRhbCBzdHJhdGVnaWVzIHRvIHN1cHBvcnQgc3VzdGFpbmFibGUgZGV2ZWxvcG1lbnQuXCIsXCJ0eXBlXCI6XCJhcnRpY2xlLWpvdXJuYWxcIixcInB1Ymxpc2hlclwiOlwiXCIsXCJyZXRyYWN0ZWRcIjpmYWxzZSxcInNob3J0LWNvbnRhaW5lci10aXRsZVwiOltcIlN1c3RhaW5hYmxlIERldmVsb3BtZW50XCJdLFwiY29udGFpbmVyLXRpdGxlLXNob3J0XCI6XCJTdXN0YWluYWJsZSBEZXZlbG9wbWVudFwiLFwiYXV0aG9yXCI6W3tcImZhbWlseVwiOlwiQWJiYW5cIixcImdpdmVuXCI6XCJPbGl2aWVyIEpvc2VwaFwifV0sXCJhY2Nlc3NlZFwiOntcImRhdGUtcGFydHNcIjpbW1wiMjAyNlwiLFwiOFwiLFwiMTFcIl1dfSxcImlzc3VlZFwiOntcImRhdGUtcGFydHNcIjpbW1wiMjAyNlwiLFwiNFwiLFwiMTNcIl1dfSxcImNvbnRhaW5lci10aXRsZVwiOlwiU3VzdGFpbmFibGUgRGV2ZWxvcG1lbnRcIixcIkRPSVwiOlwiMTAuMTAwMi9zZC43MTAzN1wiLFwidGl0bGVcIjpcIkRvZXMgUHJvZHVjdGl2aXR5IEdyb3d0aCBQcm9tb3RlIEVudmlyb25tZW50YWwgU3VzdGFpbmFiaWxpdHk/IFRoZSBSb2xlIG9mIEZpbmFuY2lhbCBEZXZlbG9wbWVudFwifSx7XCJpZFwiOlwiZjA5Mzk3YThkY2E1M2E2ZGI1MGM2YThkMmZiZDc1MTlcIixcImR5c29uX2lkXCI6XCJmMDkzOTdhOGRjYTUzYTZkYjUwYzZhOGQyZmJkNzUxOVwiLFwiaXRlbVR5cGVcIjpcImpvdXJuYWxBcnRpY2xlXCIsXCJhYnN0cmFjdFwiOlwiR3JlZW4gdG90YWwgZmFjdG9yIHByb2R1Y3Rpdml0eSAoR1RGUCkgaW1wcm92ZW1lbnQgaXMgYW4gaW1wb3J0YW50IHdheSB0byBhY2hpZXZlIHN1c3RhaW5hYmxlIGRldmVsb3BtZW50LCBhbmQgaG93IHRvIGltcHJvdmUgR1RGUCBoYXMgYmVjb21lIHRoZSBmb2N1cyBvZiBhdHRlbnRpb24gb2YgZ292ZXJubWVudHMgYW5kIHNjaG9sYXJzLiBUaGlzIHBhcGVyIGNvbnN0cnVjdHMgYSBHVEZQIGV2YWx1YXRpb24gaW5kZXggc3lzdGVtIHRvIGNoYXJhY3Rlcml6ZSBzb2NpYWwsIGVjb25vbWljLCBlY29sb2dpY2FsLCBjdWx0dXJhbCwgYW5kIHBvbGl0aWNhbGx5IHN1c3RhaW5hYmxlIGRldmVsb3BtZW50LCBhbmQgYW5hbHl6ZXMgdGhlIGltcGFjdCBvZiBlbnZpcm9ubWVudGFsIHJlZ3VsYXRpb25zIG9uIEdURlAgaW4gdGhlIGNvbnRleHQgb2YgaW5jcmVhc2luZyBpbm5vdmF0aXZlIGxhYm9yIGZvcmNlLiBUaGUgcmVzdWx0cyBvZiB0aGUgc3R1ZHkgYXJlIGFzIGZvbGxvd3M6IEZpcnN0bHksIENoaW5hJ3MgR1RGUCBjb250aW51ZXMgdG8gaW1wcm92ZSwgd2l0aCBhIGRlY3JlYXNlIGluIGxvdy12YWx1ZSBwcm92aW5jZXMgYW5kIGFuIGluY3JlYXNlIGluIGhpZ2gtdmFsdWUgcHJvdmluY2VzOyB0aGVyZSBpcyBhbiBhZ2dsb21lcmF0aW9uIGVmZmVjdCBvZiBHVEZQIGluIHRoZSBlYXN0ZXJuIGFuZCB3ZXN0ZXJuIHJlZ2lvbnMuIFNlY29uZGx5LCB1bmRlciB0aGUgcm9sZSBvZiBpbm5vdmF0aXZlIGh1bWFuIGNhcGl0YWwsIHRoZSB0aHJlc2hvbGQgZWZmZWN0IG9mIENoaW5hIGFuZCB0aGUgZWFzdGVybiBhbmQgd2VzdGVybiByZWdpb25zIGlzIHNpZ25pZmljYW50bHkgcG9zaXRpdmUgaW4gdGhlIGZpcnN0IHN0YWdlIGFuZCBpbnNpZ25pZmljYW50IGluIHRoZSBzZWNvbmQgc3RhZ2UuIFRoZSB0aHJlc2hvbGQgZWZmZWN0IG9mIHRoZSBjZW50cmFsIHJlZ2lvbiBpcyBub3Qgc2lnbmlmaWNhbnQgaW4gdGhlIGZpcnN0IHN0YWdlLCBidXQgc2lnbmlmaWNhbnRseSBuZWdhdGl2ZSBpbiB0aGUgc2Vjb25kIHN0YWdlICgtIDExLjY1MCk7IHRoZSBlZmZlY3Qgb2YgZW52aXJvbm1lbnRhbCByZWd1bGF0aW9uIGluIHRoZSBlYXN0ZXJuIHJlZ2lvbiBpcyB0aGUgc3Ryb25nZXN0LiBUaGlyZGx5LCB0aGUgY29udHJvbCB2YXJpYWJsZXMgaW4gdGhlIHVwcGVyIHBlcmlvZCBHVEZQLCBuYXRpb25hbCBhbmQgZWFzdGVybiBSJkQgaW52ZXN0bWVudCwgbGV2ZWwgb2YgZm9yZWlnbiBvcGVubmVzcywgbG9jYWwgZmlzY2FsIGV4cGVuZGl0dXJlLCBjZW50cmFsIGFuZCB3ZXN0ZXJuIGluZm9ybWF0aW9uIGNvbnN0cnVjdGlvbiwgd2VzdGVybiB0ZXJ0aWFyeSBpbmR1c3RyeSBkZXZlbG9wbWVudCwgdXJiYW5pemF0aW9uLCBmb3JlaWduIGRpcmVjdCBpbnZlc3RtZW50LCBsZXZlbCBvZiBmb3JlaWduIG9wZW5uZXNzLCBhbmQgbG9jYWwgZmlzY2FsIGV4cGVuZGl0dXJlIGNhbiBpbmNyZWFzZSBHVEZQLiBJbiB0aGlzIHJlZ2FyZCwgdGhlIGdvdmVybm1lbnQgc2hvdWxkIGFkaGVyZSB0byBpbm5vdmF0aXZlIHRhbGVudCBjdWx0aXZhdGlvbiBhbmQgaW52ZXN0bWVudCBpbiBzY2llbmNlIGFuZCB0ZWNobm9sb2d5IHRvIGJ1aWxkIGEgdGFsZW50IGVjb2xvZ2ljYWwgZW52aXJvbm1lbnQgZm9yIHJlZ2lvbmFsIHN1c3RhaW5hYmxlIGRldmVsb3BtZW50LCBhZGp1c3QgZW52aXJvbm1lbnRhbCByZWd1bGF0aW9ucyBpbiB0aW1lIHRvIG1lZXQgdGhlIGRlbWFuZCBmb3Igc3VzdGFpbmFibGUgZGV2ZWxvcG1lbnQgdG8gcmVhbGl6ZSB0aGUgR1RGUCByZWdpb25hbCBsaW5rYWdlIGVuaGFuY2VtZW50LlwiLFwidHlwZVwiOlwiYXJ0aWNsZS1qb3VybmFsXCIsXCJwdWJsaXNoZXJcIjpcIlwiLFwicmV0cmFjdGVkXCI6ZmFsc2UsXCJzaG9ydC1jb250YWluZXItdGl0bGVcIjpbXCJFbnZpcm9uIFNjaSBQb2xsdXQgUmVzXCJdLFwiY29udGFpbmVyLXRpdGxlLXNob3J0XCI6XCJFbnZpcm9uIFNjaSBQb2xsdXQgUmVzXCIsXCJhdXRob3JcIjpbe1wiZmFtaWx5XCI6XCJKaW5cIixcImdpdmVuXCI6XCJXZWlcIn0se1wiZmFtaWx5XCI6XCJHYW9cIixcImdpdmVuXCI6XCJTaHVoYW5cIn0se1wiZmFtaWx5XCI6XCJQYW5cIixcImdpdmVuXCI6XCJTaWZhblwifV0sXCJhY2Nlc3NlZFwiOntcImRhdGUtcGFydHNcIjpbW1wiMjAyNlwiLFwiOFwiLFwiMTFcIl1dfSxcImlzc3VlZFwiOntcImRhdGUtcGFydHNcIjpbW1wiMjAyMlwiLFwiN1wiLFwiMjhcIl1dfSxcImNvbnRhaW5lci10aXRsZVwiOlwiRW52aXJvbm1lbnRhbCBTY2llbmNlIGFuZCBQb2xsdXRpb24gUmVzZWFyY2hcIixcIkRPSVwiOlwiMTAuMTAwNy9zMTEzNTYtMDIyLTIyMTIwLXhcIixcImlzc3VlXCI6XCIxXCIsXCJwYWdlXCI6XCIzNTItMzcwXCIsXCJ0aXRsZVwiOlwiUmVzZWFyY2ggb24gdGhlIGltcGFjdCBtZWNoYW5pc20gb2YgZW52aXJvbm1lbnRhbCByZWd1bGF0aW9uIG9uIGdyZWVuIHRvdGFsIGZhY3RvciBwcm9kdWN0aXZpdHkgZnJvbSB0aGUgcGVyc3BlY3RpdmUgb2YgaW5ub3ZhdGl2ZSBodW1hbiBjYXBpdGFsLlwiLFwidm9sdW1lXCI6XCIzMFwifV0i", citationMode: null, narrativeIds: null } }, { type: "text", text: ". GTFP evaluates how effectively an economy or industry utilizes it's resources to generate output while minimizing negative environmental impacts in both post-industrial and non-traditional sectors, thus providing a more holistic assessment of productivity in the context of sustainable development which have been validated through multiple regression analysis using multi-variate techniques (R\xB2 = 0.67, p < 0.001) " }, { type: "paperpal-citation", attrs: { id: "173ecfee943035f3a5f7abf6dd7d41a2", label: "IihIZSBldCBhbC4sIDIwMjUpIg==", citations: "Ilt7XCJpZFwiOlwiMTczZWNmZWU5NDMwMzVmM2E1ZjdhYmY2ZGQ3ZDQxYTJcIixcImR5c29uX2lkXCI6XCIxNzNlY2ZlZTk0MzAzNWYzYTVmN2FiZjZkZDdkNDFhMlwiLFwiaXRlbVR5cGVcIjpcImpvdXJuYWxBcnRpY2xlXCIsXCJhYnN0cmFjdFwiOlwiUmVzZWFyY2ggYmFja2dyb3VuZDogQmFsYW5jaW5nIGVjb25vbWljIGV4cGFuc2lvbiB3aXRoIGVudmlyb25tZW50YWwgc3VzdGFpbmFiaWxpdHkgaGFzIGJlY29tZSBhIGNlbnRyYWwgcG9saWN5IGNoYWxsZW5nZS4gR3JlZW4gdG90YWwgZmFjdG9yIHByb2R1Y3Rpdml0eSAoR1RGUCkgaW50ZWdyYXRlcyBlbnZpcm9ubWVudGFsIGNvbnN0cmFpbnRzIGludG8gcHJvZHVjdGl2aXR5IGFuYWx5c2lzIGFuZCBpcyBpbmNyZWFzaW5nbHkgdXNlZCBhcyBhIG1lYXN1cmUgb2YgZ3JlZW4gZ3Jvd3RoLiBIb3dldmVyLCBldmlkZW5jZSBvbiBob3cgR1RGUCBzaGFwZXMgbWFjcm/igJFsZXZlbCBlY29ub21pYyBwZXJmb3JtYW5jZSByZW1haW5zIGxpbWl0ZWQsIHdpdGggZXhpc3RpbmcgcmVzZWFyY2ggbGFyZ2VseSBjb25maW5lZCB0byBhIHNtYWxsIG51bWJlciBvZiBzaW5nbGXigJFjb3VudHJ5IHN0dWRpZXMuIFB1cnBvc2Ugb2YgdGhlIGFydGljbGU6IFRoaXMgc3R1ZHkgYWltcyB0byBpbnZlc3RpZ2F0ZSB0aGUgY2F1c2FsIGVmZmVjdCBvZiBHVEZQIG9uIGVjb25vbWljIGdyb3d0aCB1c2luZyBhIGdsb2JhbCBzYW1wbGUgb2YgMTUwIGNvdW50cmllcy4gSXQgZnVydGhlciBzZWVrcyB0byBpZGVudGlmeSB0aGUga2V5IHRyYW5zbWlzc2lvbiBtZWNoYW5pc21zIHRocm91Z2ggd2hpY2ggR1RGUCBpbmZsdWVuY2VzIG1hY3JvZWNvbm9taWMgb3V0Y29tZXMgYW5kIGV4YW1pbmVzIHRoZSBtb2RlcmF0aW5nIHJvbGUgb2YgaG91c2Vob2xkIHNhdmluZ3MgcmF0ZXMgaW4gdGhpcyByZWxhdGlvbnNoaXAuIE1ldGhvZHM6IFVzaW5nIGEgbWFjcm8gcGFuZWwgZGF0YXNldCBmb3IgMTUwIGNvdW50cmllcyBmcm9tIDIwMTQgdG8gMjAyMywgdGhpcyBzdHVkeSBmaXJzdCBtZWFzdXJlcyBHVEZQIHdpdGggYSBtYWNoaW5lIGxlYXJuaW5nLWVuaGFuY2VkIHRocmVlLXN0YWdlIHNsYWNrLWJhc2VkIG1lYXN1cmUtZGF0YSBlbnZlbG9wbWVudCBhbmFseXNpcyBtb2RlbCBjb21iaW5lZCB3aXRoIHRoZSBnbG9iYWwgTWFsbXF1aXN0IHByb2R1Y3Rpdml0eSBpbmRleC4gU3Vic2VxdWVudGx5LCBhIGRvdWJsZS9kZWJpYXNlZCBtYWNoaW5lIGxlYXJuaW5nIChERE1MKSBtb2RlbCBpcyBlbXBsb3llZCB0byBlc3RpbWF0ZSB0aGUgY2F1c2FsIGltcGFjdCBvZiBHVEZQIG9uIGVjb25vbWljIGdyb3d0aCwgZWZmZWN0aXZlbHkgYWRkcmVzc2luZyB0aGUgY2hhbGxlbmdlcyBvZiBoaWdoLWRpbWVuc2lvbmFsIGNvbmZvdW5kZXJzIGFuZCBub25saW5lYXJpdGllcyBwcmVzZW50IGluIHRoZSBkYXRhLiBGaW5kaW5ncyAmYW1wOyB2YWx1ZSBhZGRlZDogVGhlIHJlc3VsdHMgZGVtb25zdHJhdGUgYSBzaWduaWZpY2FudCBhbmQgcm9idXN0IHBvc2l0aXZlIHJlbGF0aW9uc2hpcCBiZXR3ZWVuIEdURlAgYW5kIGVjb25vbWljIGdyb3d0aC4gVGhpcyBlZmZlY3QgaXMgcHJpbWFyaWx5IHRyYW5zbWl0dGVkIHRocm91Z2ggdHdvIGNoYW5uZWxzLCB3aGljaCBhcmUgZW5oYW5jaW5nIGV4cG9ydHMgYW5kIGluY3JlYXNpbmcgaG91c2Vob2xkIGNvbnN1bXB0aW9uLiBGdXJ0aGVybW9yZSwgYSBoaWdoIGhvdXNlaG9sZCBzYXZpbmdzIHJhdGUgaXMgZm91bmQgdG8gYW1wbGlmeSB0aGUgcG9zaXRpdmUgaW1wYWN0IG9mIEdURlAgb24gZWNvbm9taWMgZ3Jvd3RoLCB2YWxpZGF0aW5nIHRoZSDigJhHb2xkZW4gUnVsZeKAmSBzYXZpbmdzIHJhdGUgcHJvcG9zaXRpb24uIFRoaXMgc3R1ZHkgY29udHJpYnV0ZXMgdG8gdGhlIGxpdGVyYXR1cmUgYnkgcHJvdmlkaW5nIHRoZSBmaXJzdCBsYXJnZS1zY2FsZSwgZ2xvYmFsIGV2aWRlbmNlIG9uIHRoZSBtYWNyb2Vjb25vbWljIGJlbmVmaXRzIG9mIGltcHJvdmluZyBHVEZQLiBCeSBpZGVudGlmeWluZyBzcGVjaWZpYyB0cmFuc21pc3Npb24gcGF0aHdheXMgYW5kIG1vZGVyYXRpbmcgZWZmZWN0cyBlbXBsb3lpbmcgRERNTCB0ZWNobmlxdWVzIGZvciBjYXVzYWwgaW5mZXJlbmNlLCB0aGlzIHN0dWR5IG9mZmVycyBlbXBpcmljYWwgaW5zaWdodHMgZm9yIHBvbGljeW1ha2VycyB0byBkZXNpZ24gZWZmZWN0aXZlIGdyZWVuIGdyb3d0aCBwb2xpY2llcy5cIixcInR5cGVcIjpcImFydGljbGUtam91cm5hbFwiLFwicHVibGlzaGVyXCI6XCJcIixcInJldHJhY3RlZFwiOmZhbHNlLFwic2hvcnQtY29udGFpbmVyLXRpdGxlXCI6W1wib2NcIl0sXCJjb250YWluZXItdGl0bGUtc2hvcnRcIjpcIm9jXCIsXCJhdXRob3JcIjpbe1wiZmFtaWx5XCI6XCJIZVwiLFwiZ2l2ZW5cIjpcIkp1bmxpblwifSx7XCJmYW1pbHlcIjpcIkxhdVwiLFwiZ2l2ZW5cIjpcIldlZS1ZZWFwXCJ9LHtcImZhbWlseVwiOlwiTmdcIixcImdpdmVuXCI6XCJLb2sgSGF1clwifSx7XCJmYW1pbHlcIjpcIkTDoXZpZFwiLFwiZ2l2ZW5cIjpcIkzDs3LDoW50IETDqW5lc1wifV0sXCJhY2Nlc3NlZFwiOntcImRhdGUtcGFydHNcIjpbW1wiMjAyNlwiLFwiOFwiLFwiMTFcIl1dfSxcImlzc3VlZFwiOntcImRhdGUtcGFydHNcIjpbW1wiMjAyNVwiLFwiOVwiLFwiMzBcIl1dfSxcImNvbnRhaW5lci10aXRsZVwiOlwiT2Vjb25vbWlhIENvcGVybmljYW5hXCIsXCJET0lcIjpcIjEwLjI0MTM2L29jLjM4MDhcIixcImlzc3VlXCI6XCIzXCIsXCJwYWdlXCI6XCI5MjEtOTc1XCIsXCJ0aXRsZVwiOlwiVHVybmluZyBncmVlbiBpbnRvIGdvbGQ6IEhvdyBkb2VzIGdyZWVuIHRvdGFsIGZhY3RvciBwcm9kdWN0aXZpdHkgYm9vc3QgZWNvbm9taWMgZ3Jvd3RoP1wiLFwidm9sdW1lXCI6XCIxNlwifV0i", citationMode: null, narrativeIds: null } }, { type: "text", text: "." }] }, { type: "paragraph", attrs: { id: "259bd569-1b30-4221-bc85-bae9a1862842", textAlign: "left", backgroundColor: null, nodeTextAlign: null, nodeVerticalAlign: null }, content: [{ type: "text", text: "In this study we checked the affects of Novel Compound X on cellular proliferation rates in HeLa cell cultures over a 72-hour period using multi-well plate configurations, with measurements took at 24-hour intervals using standard MTT assays in post-treatment analysis. The treated cells exhibited a dose-dependent response where higher concentrations of the compound resulted in decreased proliferation rates, with statistical significance observed at concentrations above 50 \u03BCM in both non-confluent and confluent cell populations (F(3,20) = 8.67, P < 0.01, \u03B7\xB2 = 0.57) compared to vehicle controls." }] }] };
}, 2218: (e, t, n) => {
  "use strict";
  n.d(t, { $Q: () => u, M7: () => d, lR: () => p });
  var l = n(80263), r = n(80866);
  n(11115);
  var a = n(15679), i = n(20925), o = n(96610), s = n(53239);
  let c = (e2) => {
    let [t2, n2] = (0, s.useState)([]), l2 = (0, s.useCallback)(() => e2.current ? Array.from(e2.current.querySelectorAll('button:not([disabled]), [role="button"]:not([disabled]), [tabindex="0"]:not([disabled])')) : [], [e2]);
    (0, s.useEffect)(() => {
      let t3 = e2.current;
      if (!t3) return;
      let r3 = () => n2(l2());
      r3();
      let a2 = new MutationObserver(r3);
      return a2.observe(t3, { childList: true, subtree: true }), () => a2.disconnect();
    }, [l2, e2]);
    let { selectedIndex: r2 } = (0, i.X)({ containerRef: e2, items: t2, orientation: "horizontal", onSelect: (e3) => e3.click(), autoSelectFirstItem: false });
    (0, s.useEffect)(() => {
      let t3 = e2.current;
      if (!t3) return;
      let n3 = (e3) => {
        let n4 = e3.target;
        t3.contains(n4) && n4.setAttribute("data-focus-visible", "true");
      }, l3 = (e3) => {
        let n4 = e3.target;
        t3.contains(n4) && n4.removeAttribute("data-focus-visible");
      };
      return t3.addEventListener("focus", n3, true), t3.addEventListener("blur", l3, true), () => {
        t3.removeEventListener("focus", n3, true), t3.removeEventListener("blur", l3, true);
      };
    }, [e2]), (0, s.useEffect)(() => {
      if (void 0 !== r2 && t2[r2]) {
        var e3;
        null == (e3 = t2[r2]) || e3.focus();
      }
    }, [r2, t2]);
  }, d = (0, s.forwardRef)((e2, t2) => {
    let { children: n2, className: r2, variant: i2 = "fixed", ...d2 } = e2, u2 = (0, s.useRef)(null), p2 = (0, a.r)(u2, t2);
    return c(u2), (0, l.jsx)("div", { ref: p2, role: "toolbar", "aria-label": "toolbar", "data-variant": i2, className: (0, o.cn)("tiptap-toolbar", r2), ...d2, children: n2 });
  });
  d.displayName = "Toolbar";
  let u = (0, s.forwardRef)((e2, t2) => {
    let { children: n2, className: r2, ...a2 } = e2;
    return (0, l.jsx)("div", { ref: t2, role: "group", className: (0, o.cn)("tiptap-toolbar-group", r2), ...a2, children: n2 });
  });
  u.displayName = "ToolbarGroup";
  let p = (0, s.forwardRef)((e2, t2) => {
    let { ...n2 } = e2;
    return (0, l.jsx)(r.w, { ref: t2, orientation: "vertical", decorative: true, ...n2 });
  });
  p.displayName = "ToolbarSeparator";
}, 2673: (e, t, n) => {
  "use strict";
  n.d(t, { j: () => c });
  var l = n(80263), r = n(78885), a = n(91397), i = n(16669);
  let o = (0, a.X)((0, i.I4)(r.bL, { width: "42px", height: "20px", backgroundColor: i.w4.colors.gray10, borderRadius: "9999px", border: "none", cursor: "pointer", "&:disabled": { cursor: "not-allowed", opacity: 0.6 }, variants: { customBackgroundColor: { true: { backgroundColor: i.w4.colors.gray9, "&[data-state=checked]": { backgroundColor: i.w4.colors.blue9 } } }, customBlue: { true: { backgroundColor: "rgba(214, 230, 255, 1)", "&[data-state=checked]": { backgroundColor: "rgba(0, 98, 255, 1)" } }, false: { backgroundColor: "rgba(121, 121, 121, 0.16)", "&[data-state=checked]": { backgroundColor: "rgba(121, 121, 121, 0.16)" } } }, solidGrey: { true: { backgroundColor: "rgb(158, 158, 158)", "&[data-state=checked]": { backgroundColor: "rgba(0, 98, 255, 1)" } } }, customWidth: { large: { width: "44px" } }, customHeight: { large: { height: "24px" } } } })), s = (0, i.I4)(r.zi, { display: "block", borderRadius: "9999px", width: "15px", height: "15px", backgroundColor: i.w4.colors.white, transition: "transform 100ms", willChange: "transform", transform: "translateX(-3px)", "&[data-state=checked]": { transform: "translateX(16px)" }, variants: { customSize: { large: { width: "18px", height: "18px", "&[data-state=checked]": { transform: "translateX(18px)" } }, xl: { width: "22px", height: "22px", border: "1px solid #E4EAF7", boxShadow: "16px 8px 32px 16px #00000005", transform: "translateX(-6px)", marginTop: "-1px", "&[data-state=checked]": { transform: "translateX(12px)" } } }, isDisabled: { true: { backgroundColor: "rgba(214, 214, 214, 1)" } } } }), c = (e2) => {
    let { customSize: t2, disabled: n2, checkedColor: r2, ...a2 } = e2;
    return (0, l.jsx)(o, { ...a2, disabled: n2, customBlue: !e2.solidGrey && false !== e2.customBlue && !n2, solidGrey: e2.solidGrey, css: { "&[data-state=checked]": { backgroundColor: r2 || i.w4.colors.blue11 } }, children: (0, l.jsx)(s, { customSize: t2, isDisabled: n2 }) });
  };
}, 3407: (e, t, n) => {
  "use strict";
  n.d(t, { n: () => M });
  var l = n(80263), r = n(43401), a = n(73231), i = n(50309), o = n(30846), s = n(26842), c = n(96610), d = n(6601), u = n(58282), p = n(33802), m = n(21647), h = n(32245), g = n(16669), f = n(2341), x = n(53239), C = n(13211), b = n(7604);
  let v = (e2) => {
    let { color: t2 = "#5D6A81", ...n2 } = e2;
    return (0, l.jsx)("svg", { width: n2.width || "16", height: n2.height || "16", viewBox: "0 0 640 640", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z", fill: t2 }) });
  }, w = (e2) => {
    let { isLoading: t2, onSubmit: n2, placeholder: a2, onChange: i2, value: o2, showLoading: s2, disabled: c2, allowSearchClick: d2, isPromptModal: u2 = false } = e2, { register: p2, getValues: m2 } = (0, b.mN)({});
    return (0, l.jsx)("form", { style: { width: u2 ? "60%" : "100%" }, onSubmit: (e3) => e3.preventDefault(), children: (0, l.jsxs)("div", { className: "relative", children: [(0, l.jsx)("input", { style: { paddingTop: 8, paddingBottom: 8, paddingRight: 30, textOverflow: "ellipsis" }, onKeyDown: (e3) => {
      let t3 = m2("title");
      t3 && "Enter" === e3.key && n2 && (e3.preventDefault(), n2(t3 || ""));
    }, placeholder: a2, ...p2("title", { required: { value: true, message: "This is a required field." }, onChange: (e3) => {
      null == i2 || i2(e3.target.value);
    } }), value: o2, disabled: c2, autoComplete: "off", className: "w-full border border-solid border-gray-8 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-2 focus:border-transparent ${ px-3 py-2" }), (0, l.jsx)("div", { className: "absolute right-2.5 top-2 cursor-pointer ".concat(d2 ? "" : "pointer-events-none cursor-default"), onClick: (e3) => {
      e3.preventDefault(), null == n2 || n2(m2("title"));
    }, children: t2 && s2 ? (0, l.jsx)("div", { style: { marginTop: 5 }, children: (0, l.jsx)(r.y, { size: 16 }) }) : (0, l.jsx)(v, {}) })] }) });
  };
  var y = n(78773), j = n(40219), I = n(78407);
  let N = function(e2, t2, n2) {
    let l2 = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3], { showToast: r2 } = (0, I._)(), { applySelectedCitationStyle: a2, isLoading: i2 } = (0, j.Y)(), o2 = (0, y.useQueryClient)(), s2 = (0, x.useCallback)((t3) => {
      o2.setQueryData(["document-citation-style", e2], (e3) => e3 ? { ...e3, name: t3.name, key: t3.key, id: t3.id } : e3);
    }, [e2, o2]);
    return { saveSelectedCitationStyle: (0, x.useCallback)(async (i3) => {
      try {
        let o3 = i3 || n2;
        if (o3) {
          t2.afterCitationStyleChange({ documentCitationStyle: { name: o3.name, key: o3.key } });
          let n3 = await a2(o3.name, o3.key, o3.id, e2);
          n3 && (s2(n3), l2 && r2({ title: "Citation style applied", color: "success" }));
        }
      } catch (e3) {
        console.error("Error in apply citation style", e3), r2({ title: "Something went wrong", color: "danger" });
      }
    }, [l2, n2, a2, e2, t2, s2]), isApplying: i2 };
  }, k = (e2) => {
    let { color: t2 = "#7D8AA1", ...n2 } = e2;
    return (0, l.jsx)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "28", height: "29", viewBox: "0 0 18 19", fill: "none", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M11.25 1.4375H8.208C6.8295 1.4375 5.7375 1.4375 4.88325 1.55225C4.00425 1.67075 3.2925 1.91975 2.73075 2.48075C2.16975 3.0425 1.92075 3.75425 1.80225 4.63325C1.6875 5.48825 1.6875 6.5795 1.6875 7.958V12.5C1.68752 13.1701 1.9267 13.8181 2.362 14.3275C2.7973 14.8369 3.40014 15.1742 4.062 15.2787C4.16475 15.8518 4.3635 16.3408 4.761 16.739C5.2125 17.1905 5.781 17.384 6.456 17.4755C7.10625 17.5625 7.9335 17.5625 8.95875 17.5625H11.2913C12.3165 17.5625 13.1438 17.5625 13.794 17.4755C14.469 17.384 15.0375 17.1905 15.489 16.739C15.9405 16.2875 16.134 15.719 16.2255 15.044C16.3125 14.3938 16.3125 13.5665 16.3125 12.5413V8.70875C16.3125 7.6835 16.3125 6.85625 16.2255 6.206C16.134 5.531 15.9405 4.9625 15.489 4.511C15.0908 4.1135 14.6018 3.91475 14.0287 3.812C13.9242 3.15014 13.5869 2.5473 13.0775 2.112C12.5681 1.6767 11.9201 1.43752 11.25 1.4375ZM12.8475 3.70325C12.7335 3.37025 12.5181 3.08124 12.2317 2.87669C11.9452 2.67214 11.602 2.56229 11.25 2.5625H8.25C6.81975 2.5625 5.80425 2.564 5.0325 2.6675C4.27875 2.76875 3.84375 2.95925 3.5265 3.2765C3.20925 3.59375 3.01875 4.02875 2.9175 4.78325C2.814 5.55425 2.8125 6.56975 2.8125 8V12.5C2.81229 12.852 2.92214 13.1952 3.12669 13.4817C3.33124 13.7681 3.62025 13.9835 3.95325 14.0975C3.9375 13.64 3.9375 13.1225 3.9375 12.5413V8.70875C3.9375 7.6835 3.9375 6.85625 4.02525 6.206C4.11525 5.531 4.31025 4.9625 4.761 4.511C5.2125 4.0595 5.781 3.866 6.456 3.77525C7.10625 3.6875 7.9335 3.6875 8.95875 3.6875H11.2913C11.8725 3.6875 12.39 3.6875 12.8475 3.70325ZM5.556 5.3075C5.76375 5.09975 6.05475 4.96475 6.606 4.8905C7.1715 4.81475 7.923 4.81325 8.99925 4.81325H11.2492C12.3255 4.81325 13.0763 4.81475 13.6432 4.8905C14.1938 4.96475 14.4847 5.1005 14.6925 5.3075C14.9003 5.51525 15.0352 5.80625 15.1095 6.3575C15.1853 6.923 15.1868 7.6745 15.1868 8.75075V12.5007C15.1868 13.577 15.1853 14.3278 15.1095 14.8948C15.0352 15.4453 14.8995 15.7362 14.6925 15.944C14.4847 16.1517 14.1938 16.2868 13.6425 16.361C13.0763 16.4368 12.3255 16.4382 11.2492 16.4382H8.99925C7.923 16.4382 7.1715 16.4368 6.60525 16.361C6.05475 16.2868 5.76375 16.151 5.556 15.944C5.34825 15.7362 5.21325 15.4452 5.139 14.894C5.06325 14.3277 5.06175 13.577 5.06175 12.5007V8.75075C5.06175 7.6745 5.06325 6.923 5.139 6.35675C5.21325 5.80625 5.349 5.51525 5.556 5.3075Z", fill: t2, strokeWidth: "0.5" }) });
  }, R = (e2) => (0, l.jsxs)("svg", { ...e2, width: "20", height: "19", viewBox: "0 0 20 19", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, l.jsx)("path", { opacity: "0.2", d: "M18.3749 4.69308L8.93819 0.740427C8.04062 0.364468 7.00821 0.787321 6.63225 1.6849L2.6796 11.1216C2.30364 12.0191 2.7265 13.0515 3.62407 13.4275L13.0607 17.3802C13.9583 17.7561 14.9907 17.3333 15.3667 16.4357L19.3193 6.99902C19.6953 6.10144 19.2724 5.06904 18.3749 4.69308Z", fill: "#ECB441" }), (0, l.jsx)("path", { opacity: "0.4", d: "M16.3 2.99615L6.39334 0.440193C5.45106 0.197081 4.49011 0.763866 4.247 1.70614L1.69104 11.6128C1.44793 12.555 2.01471 13.516 2.95699 13.7591L12.8636 16.3151C13.8059 16.5582 14.7668 15.9914 15.01 15.0491L17.5659 5.14249C17.809 4.20021 17.2422 3.23926 16.3 2.99615Z", fill: "#ECB441" }), (0, l.jsx)("path", { d: "M12.536 1.50513H1.76201C0.78888 1.50513 0 2.29401 0 3.26714V14.0411C0 15.0142 0.78888 15.8031 1.76201 15.8031H12.536C13.5091 15.8031 14.298 15.0142 14.298 14.0411V3.26714C14.298 2.29401 13.5091 1.50513 12.536 1.50513Z", fill: "#F1C468" }), (0, l.jsx)("path", { d: "M11.0202 7.16522L8.53872 6.82189L7.42944 4.681C7.39914 4.62237 7.34927 4.57493 7.28769 4.54607C7.13329 4.47352 6.94564 4.534 6.86842 4.681L5.7591 6.82189L3.2776 7.16522C3.20918 7.17451 3.14663 7.20522 3.09874 7.25178C3.04084 7.30843 3.00894 7.38463 3.01004 7.46366C3.01114 7.54269 3.04515 7.61806 3.1046 7.67325L4.90003 9.33963L4.47582 11.6927C4.46591 11.7474 4.47226 11.8037 4.49419 11.8552C4.51618 11.9067 4.55282 11.9512 4.60005 11.9839C4.64722 12.0165 4.70312 12.0359 4.76131 12.0399C4.81955 12.0438 4.87774 12.0322 4.92932 12.0062L7.14893 10.8953L9.36849 12.0062C9.42911 12.0369 9.49946 12.0472 9.5669 12.036C9.73698 12.0081 9.85133 11.8546 9.82199 11.6927L9.39783 9.33963L11.1932 7.67325C11.2421 7.62766 11.2744 7.5681 11.2841 7.50295C11.3105 7.34014 11.1913 7.1894 11.0202 7.16522Z", fill: "#956A11" })] }), E = (e2) => {
    let { color: t2 = "#5D6A81", ...n2 } = e2;
    return (0, l.jsx)("svg", { width: n2.width || "16", height: n2.height || "16", viewBox: "0 0 512 512", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M464 32H336c-26.5 0-48 21.5-48 48v128c0 26.5 21.5 48 48 48h80v64c0 35.3-28.7 64-64 64h-8c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24h8c88.4 0 160-71.6 160-160V80c0-26.5-21.5-48-48-48zm-288 0H48C21.5 32 0 53.5 0 80v128c0 26.5 21.5 48 48 48h80v64c0 35.3-28.7 64-64 64h-8c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24h8c88.4 0 160-71.6 160-160V80c0-26.5-21.5-48-48-48z", fill: t2 }) });
  }, S = "APA 7th edition", M = (e2) => {
    var t2;
    let { editor: n2, isIARevampEnabled: r2 } = e2, { openPayload: a2 } = (function(e3) {
      let [t3, n3] = (0, x.useState)(null);
      return (0, x.useEffect)(() => {
        if (!e3) return;
        let t4 = e3.storage[p.A.CITATION_REFERENCE_PANEL];
        if (!(null == t4 ? void 0 : t4.eventEmitter)) return;
        let l2 = (e4) => {
          e4 && n3(e4);
        }, r3 = () => {
          n3(null);
        };
        return t4.eventEmitter.on("open", l2), t4.eventEmitter.on("close", r3), () => {
          var e4, n4;
          null == (e4 = t4.eventEmitter) || e4.off("open", l2), null == (n4 = t4.eventEmitter) || n4.off("close", r3);
        };
      }, [e3]), { openPayload: t3, openPanel: (0, x.useCallback)((t4) => {
        null == e3 || e3.commands.setCitationReferences(t4);
      }, [e3]), closePanel: (0, x.useCallback)(() => null == e3 ? void 0 : e3.commands.closeCitationPanel(), [e3]) };
    })(n2), { documentController: s2 } = (0, o.R1)(), { documentId: d2, isPrime: u2 } = (0, i.On)();
    if (!a2 || !n2 || !s2) return null;
    let m2 = (e3) => {
      let t3 = 0, l2 = -1;
      n2.state.doc.descendants((n3, r4) => !(l2 >= 0) && (n3.type.name === p.A.PAPERPAL_CITATION && (t3 === e3 && (l2 = r4), t3 += 1), true));
      let r3 = l2 >= 0 ? n2.view.nodeDOM(l2) : null;
      r3 instanceof HTMLElement && (r3.scrollIntoView({ behavior: "smooth", block: "center" }), r3.animate([{ backgroundColor: "rgba(59, 130, 246, 0.3)" }, { backgroundColor: "transparent" }], { duration: 1600, easing: "ease-out" }));
    };
    return (0, l.jsxs)("div", { className: (0, c.cn)("paperpal-editor-content relative", r2 ? "border-none" : "border-t-1 border border-solid border-gray-4"), id: "citations-panel-wrapper", children: [!!(null == (t2 = a2.notes) ? void 0 : t2.length) && (0, l.jsxs)("div", { className: "pt-12 md:px-12 px-4 font-ibm text-sm", children: [(0, l.jsx)("hr", { className: "w-1/3 m-0 mb-6 border-0 border-t border-solid border-gray-6" }), (0, l.jsx)("ol", { className: "list-none m-0 p-0 grid gap-1", children: a2.notes.map((e3, t3) => (0, l.jsx)("li", { children: (0, l.jsxs)("button", { type: "button", onClick: () => m2(t3), className: "flex gap-4 w-full text-left font-ibm text-sm text-inherit bg-transparent border-0 rounded-md px-2 py-1.5 cursor-pointer hover:bg-gray-3 focus-visible:bg-gray-3", children: [(0, l.jsx)("span", { className: "text-blue-11 text-xs min-w-[1rem]", children: t3 + 1 }), (0, l.jsx)("span", { dangerouslySetInnerHTML: { __html: e3 } })] }) }, t3)) })] }), (0, l.jsx)(L, { citations: a2.citations, editor: n2, documentController: s2, documentId: d2, isPrime: u2, isIARevampEnabled: r2 })] });
  }, L = (e2) => {
    var t2, n2, i2, o2;
    let { citations: g2, editor: f2, documentController: b2, documentId: v2, isPrime: y2, isIARevampEnabled: j2 } = e2, [I2, M2] = (0, x.useState)(null != (n2 = null == (t2 = f2.storage[p.A.CITATION_REFERENCE_PANEL]) ? void 0 : t2.citationStyle) ? n2 : void 0), L2 = (0, x.useRef)(null), H = (0, x.useRef)(null), [T, Z] = (0, x.useState)(false), { searchTerm: V, debouncedTerm: B, selectedCitationStyle: G, setSelectedCitationStyle: W, handleChange: F, hasUserTyped: O } = (0, u.T)(""), { citationStyleData: P, isLoading: D, hasNextSetOfStyle: X, isFetchingNextCitationStyle: _, fetchNextCitationStyle: U } = (0, d.G3)(B, false), { saveSelectedCitationStyle: Y } = N(v2, b2, G), { successToast: z, errorToast: J } = (0, s.d)(), $ = (0, x.useCallback)((e3) => {
      let { scrollTop: t3, clientHeight: n3, scrollHeight: l2 } = e3.currentTarget;
      t3 + n3 >= l2 - 20 && !V && X && !_ && U();
    }, [U, X, _, V]);
    (0, x.useEffect)(() => {
      let e3 = f2.storage[p.A.CITATION_REFERENCE_PANEL], t3 = (e4) => {
        e4 && M2(e4);
      };
      return (null == e3 ? void 0 : e3.eventEmitter) && e3.eventEmitter.on("citationStyleUpdated", t3), () => {
        (null == e3 ? void 0 : e3.eventEmitter) && e3.eventEmitter.off("citationStyleUpdated", t3);
      };
    }, [f2]), (0, x.useEffect)(() => {
      let e3 = (e4) => {
        H.current && !H.current.contains(e4.target) && Z(false);
      };
      return T && document.addEventListener("mousedown", e3), () => {
        document.removeEventListener("mousedown", e3);
      };
    }, [T]);
    let q = async (e3) => {
      M2(e3), Z(false), Y(e3);
    }, K = (0, x.useCallback)(() => {
      Z(true), F("");
    }, [F]);
    return (0, l.jsxs)("div", { className: (0, c.cn)("citation-panel flex-1 pt-6  pb-[20vh]", j2 ? "sm:px-[6.5rem] pt-6 px-4" : "md:px-12 pt-12 px-4"), children: [(0, l.jsxs)("div", { className: "w-full flex justify-between flex-wrap mb-[30px] font-ibm", children: [(0, l.jsxs)("div", { className: "inline-flex items-center", children: [(0, l.jsx)("span", { className: "font-bold text-xl font-ibm text-gray-11", children: "References" }), y2 ? (0, l.jsx)(a.$n, { tooltip: "Copy references", className: "border-0 cursor-pointer bg-transparent !p-0 ml-[10px] !shadow-none", onClick: () => {
      try {
        let e3 = g2.map((e4) => ({ html: "".concat(e4), text: "".concat((0, m.v)(e4)) })), t3 = e3.map((e4) => e4.html).join("<br>"), n3 = e3.map((e4) => e4.text).join("\n"), l2 = (0, h.w)(t3, "Research"), r2 = new Blob([l2], { type: "text/html" }), a2 = new Blob([n3], { type: "text/plain" }), i3 = [new ClipboardItem({ "text/html": r2, "text/plain": a2 })];
        navigator.clipboard.write(i3).then(() => {
          z({ message: "Copied to clipboard" });
        });
      } catch (e3) {
        console.error("TipTap Error: CitationReferencePanel copying citations ", JSON.stringify(e3)), J({ message: "Unable to copy" });
      }
    }, children: (0, l.jsx)(k, { width: 20 }) }) : (0, l.jsxs)(A, { href: "/plans", id: "upgrade-to-copy-references", children: ["Upgrade to unlock", " ", (0, l.jsx)(R, { style: { border: "none", strokeWidth: 0, marginTop: 2, padding: "0px !important" } })] })] }), (0, l.jsx)("div", { className: "relative min-w-[250px]", ref: H, children: T ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w, { onChange: (e3) => {
      G && W(null), F(e3);
    }, placeholder: "Search style", isLoading: D, showLoading: !G, validationError: "", showSearchButton: false, value: V, ctaSearchLabel: "Search" }), !G && O && (0, l.jsxs)("ul", { className: " list-none p-0 m-0 absolute w-full z-[1001] border border-gray-8 border-t-0 rounded-b-lg rounded-t-none pt-[10px] max-h-[200px] overflow-auto bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)] ", ref: L2, onScroll: $, children: [P.length ? (0, l.jsx)(C.h, { viewportRef: L2, items: P, children: (e3) => (0, l.jsx)("li", { className: "text-left w-full flex items-center gap-2 py-2 px-4 hover:bg-gray-2 cursor-pointer", onClick: () => q(e3), children: (0, l.jsx)("label", { className: "cursor-pointer text-sm  font-normal text-gray-11", children: e3.name }) }, e3.id) }) : (0, l.jsx)("p", { className: "flex items-center font-bold px-4 my-[10px] text-xs leading-4 text-red-11", children: "No results found" }), X && (0, l.jsxs)("p", { className: "flex items-center font-bold px-4 my-[10px] text-gray-8 text-xs leading-4", children: [_ && (0, l.jsx)(r.y, { size: 15 }), " ", "\xA0", "Search from 10,000+ styles..."] })] })] }) : (0, l.jsxs)(a.$n, { tooltip: "Choose citation style", className: " flex w-full items-center gap-2 text-sm font-normal text-blue-12  border  border-solid border-gray-8 border-[1px] rounded-md bg-blue-2 cursor-pointer px-[10px] py-[8px]  ", "data-test-id": "citation-style-".concat(null != (i2 = null == I2 ? void 0 : I2.name) ? i2 : S), "aria-readonly": true, onClick: K, children: [(0, l.jsx)(E, { width: 12, height: 12 }), null != (o2 = null == I2 ? void 0 : I2.name) ? o2 : S] }) })] }), (0, l.jsx)("div", { className: "grid gap-[6px] break-all", "data-insertion-type": "ai-generated", "data-feature-name": "Research", "data-source": "INLINE", children: g2.map((e3, t3) => (0, l.jsx)("div", { className: "font-ibm ".concat(y2 ? "select-text" : "pointer-events-none blur-[3px] select-none"), dangerouslySetInnerHTML: { __html: e3 } }, t3)) })] });
  }, A = (0, g.I4)(f.u, { display: "inline-flex", alignItems: "center", fontWeight: 500, fontSize: "15px", margin: "5px 0px 5px 20px", color: g.w4.colors.blue9, textDecoration: "underline", background: "transparent", border: "none", boxShadow: "none", padding: 0, flexShrink: 1, "&:hover": { textDecoration: "none", boxShadow: "none" } });
}, 3473: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => c, d: () => s });
  var l = n(80263), r = n(49863), a = n(48883), i = n(53239);
  let o = (0, i.createContext)(void 0), s = (e2) => {
    let { children: t2 } = e2, { authState: n2 } = (0, a.Z)(), { data: i2 } = (0, r.Yq)({ authState: n2 });
    return (0, l.jsx)(o.Provider, { value: { discountPackageData: i2 }, children: t2 });
  }, c = () => {
    let e2 = (0, i.useContext)(o);
    if (!e2) throw Error("useDiscountBannerContext must be used within a DiscountBannerProvider");
    return e2;
  };
}, 4587: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => a });
  var l = n(53239), r = n(49318);
  let a = (e2, t2) => {
    let n2 = (0, r.o)(e2), a2 = (0, l.useMemo)(() => !!t2 && t2.totalBalance > 0 && t2.usedBalance / t2.totalBalance >= 0.5, [t2]), i = n2.shouldShowProUpgradeNudge && a2;
    return { ...n2, hasReachedHalfBalanceUsage: a2, showProUpgrade: i };
  };
}, 5110: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => u, a: () => d });
  var l = n(80263), r = n(11546), a = n(73231), i = n(98760), o = n(317), s = n(96610), c = n(53239);
  function d(e2) {
    let { shortcutKeys: t2 = i.C2 } = e2;
    return (0, l.jsx)(r.E, { children: (0, s.wi)({ shortcutKeys: t2 }) });
  }
  let u = (0, c.forwardRef)((e2, t2) => {
    let { editor: n2, text: r2, copyWithFormatting: s2 = true, hideWhenUnavailable: u2 = false, onCopied: p, showShortcut: m = false, onClick: h, children: g, ...f } = e2, { editor: x } = (0, o.l)(n2), { isVisible: C, handleCopyToClipboard: b, label: v, shortcutKeys: w, Icon: y } = (0, i.Cj)({ editor: x, copyWithFormatting: s2, hideWhenUnavailable: u2, onCopied: p }), j = (0, c.useCallback)(async (e3) => {
      null == h || h(e3), e3.defaultPrevented || await b();
    }, [b, h]);
    return C ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", role: "button", tabIndex: -1, "aria-label": v, tooltip: "Copy to clipboard", onClick: j, ...f, ref: t2, children: null != g ? g : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(y, { className: "tiptap-button-icon" }), r2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: r2 }), m && (0, l.jsx)(d, { shortcutKeys: w })] }) }) : null;
  });
  u.displayName = "CopyToClipboardButton";
}, 5422: (e, t, n) => {
  "use strict";
  n.d(t, { JQ: () => r, uA: () => s, zV: () => o });
  var l = n(53239);
  let r = Object.freeze({ canSubmit: false, hasText: false, isFileAttached: false, isProcessing: false, isOverlayOpen: false }), a = (e2, t2) => e2.canSubmit === t2.canSubmit && e2.hasText === t2.hasText && e2.isFileAttached === t2.isFileAttached && e2.isProcessing === t2.isProcessing && e2.isOverlayOpen === t2.isOverlayOpen, i = () => {
    let e2 = r, t2 = /* @__PURE__ */ new Set();
    return { subscribe: (e3) => (t2.add(e3), () => {
      t2.delete(e3);
    }), getSnapshot: () => e2, publish: (n2) => {
      a(e2, n2) || (e2 = n2, t2.forEach((e3) => e3()));
    } };
  }, o = () => {
    let [e2] = (0, l.useState)(i);
    return e2;
  }, s = (e2) => (0, l.useSyncExternalStore)(e2.subscribe, e2.getSnapshot, e2.getSnapshot);
}, 5638: (e, t, n) => {
  "use strict";
  n.d(t, { r: () => H });
  var l = n(80263), r = n(44020), a = n(95761), i = n(33617), o = n(38597), s = n(73231), c = n(70690), d = n(33624), u = n(2218), p = n(1405), m = n(64482), h = n(56718), g = n(64840), f = n(29250), x = n(74168), C = n(35918), b = n(86227), v = n(78295), w = n(81342), y = n(91727), j = n(57622), I = n(1241), N = n(23170), k = n(317), R = n(34333), E = n(48392), S = n(96610), M = n(53239);
  let L = (0, M.memo)(g.A), A = (0, M.memo)(f.r);
  function H(e2) {
    var t2, n2;
    let { setOpenFromCTA: i2 } = e2, { editor: c2 } = (0, k.l)(), g2 = (0, I.D)("max", 480), { lockDragHandle: f2, aiGenerationActive: b2, commentInputVisible: v2 } = (0, R.W)(c2), { isEditorEmpty: w2 } = (0, N.y)(c2), { shouldShow: M2, setShouldShow: H2 } = (0, j.Fk)({ editor: c2, isSelectionValid: E.$9, extraHideWhen: !!(b2 || v2) });
    return f2 || g2 || w2 ? null : (0, l.jsx)(p.L, { shouldShow: M2, resetTextSelectionOnClose: false, floatingOptions: { placement: "top", middleware: [(0, r.UU)({ padding: 8, boundary: null != (t2 = null == c2 ? void 0 : c2.view.dom.parentElement) ? t2 : "clippingAncestors", fallbackPlacements: ["bottom"] }), (0, r.cY)(8), (0, r.BN)({ padding: 20, boundary: null != (n2 = null == c2 ? void 0 : c2.view.dom.parentElement) ? n2 : "clippingAncestors" })] }, children: (0, l.jsxs)(u.M7, { variant: "floating", children: [(0, l.jsx)(u.$Q, { children: (0, l.jsx)(m.m, { "data-style": "primary", showTooltip: true }) }), !(0, S.ee)(c2, ["image"], true) && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsxs)(s.$n, { className: "text-xs gap-1", "data-style": "ghost", "aria-label": "Cite", onMouseDown: (e3) => e3.preventDefault(), onClick: () => {
      H2(false), i2(true);
    }, tooltip: (0, l.jsx)(d.U, { label: "Add citation", shortcutKeys: "@" }), children: [(0, l.jsx)(a.jH, { className: "w-3 h-3" }), "Cite"] }) }), (0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsxs)(s.$n, { className: "text-xs", tooltip: "Add a comment", "data-style": "ghost", "aria-label": "comment", trackingProperties: { CTALabel: "Comment" }, "data-testid": "Comment", onClick: () => {
      null == c2 || c2.chain().focus().commentInputShow().run();
    }, children: [(0, l.jsx)(a.by, { className: "w-3 h-3 flex-shrink-0" }), "Comment"] }) })] }), (0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsx)(y.T, { hideWhenUnavailable: true }) }), (0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsx)(A, { hideWhenUnavailable: true }) }), (0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsx)(L, { hideWhenUnavailable: true }) }), (0, l.jsx)(u.lR, { className: "hidden lg:flex" }), (0, l.jsxs)(u.$Q, { className: "hidden lg:flex items-center gap-1", children: [(0, l.jsx)(C.G, { type: "bold", hideWhenUnavailable: true }), (0, l.jsx)(C.G, { type: "italic", hideWhenUnavailable: true }), (0, l.jsx)(C.G, { type: "underline", hideWhenUnavailable: true }), (0, l.jsx)(C.G, { type: "strike", hideWhenUnavailable: true })] }), (0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsx)(o.q, {}) }), (0, l.jsxs)(u.$Q, { children: [(0, l.jsx)(x.Op, { autoOpenOnLinkActive: false, hideWhenUnavailable: true }), (0, l.jsx)(h.iS, { hideWhenUnavailable: true })] }), (0, l.jsx)(T, { hideWhenUnavailable: true })] }) });
  }
  function T(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, ...r2 } = e2, { editor: a2 } = (0, k.l)(t2), [o2, d2] = (0, M.useState)(false);
    return ((0, M.useEffect)(() => {
      if (!a2) return;
      let e3 = () => {
        d2((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          if (!t3) return false;
          if (n3 && !t3.isActive("code")) {
            if (!t3) return false;
            let e5 = ["left", "center", "right", "justify"].some((e6) => (0, v.Xd)(t3, e6));
            return ["superscript", "subscript"].some((e6) => (0, b.sT)(t3, e6)) || e5;
          }
          return !!(null == t3 ? void 0 : t3.isEditable);
        })({ editor: a2, hideWhenUnavailable: n2 }));
      };
      return e3(), a2.on("selectionUpdate", e3), () => {
        a2.off("selectionUpdate", e3);
      };
    }, [a2, n2]), o2 && a2 && a2.isEditable) ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(u.lR, {}), (0, l.jsx)(u.$Q, { children: (0, l.jsxs)(c.AM, { children: [(0, l.jsx)(c.Wv, { asChild: true, children: (0, l.jsx)(s.$n, { type: "button", "data-style": "ghost", role: "button", tabIndex: -1, tooltip: "More options", ...r2, children: (0, l.jsx)(i.F, { className: "tiptap-button-icon" }) }) }), (0, l.jsx)(c.hl, { side: "top", align: "end", alignOffset: 4, sideOffset: 4, asChild: true, children: (0, l.jsxs)(u.M7, { variant: "floating", tabIndex: 0, children: [(0, l.jsxs)(u.$Q, { children: [(0, l.jsx)(C.G, { type: "superscript" }), (0, l.jsx)(C.G, { type: "subscript" })] }), (0, l.jsx)(u.lR, {}), (0, l.jsxs)(u.$Q, { children: [(0, l.jsx)(w.H, { align: "left" }), (0, l.jsx)(w.H, { align: "center" }), (0, l.jsx)(w.H, { align: "right" }), (0, l.jsx)(w.H, { align: "justify" })] }), (0, l.jsx)(u.lR, {})] }) })] }) })] }) : null;
  }
}, 6361: (e, t, n) => {
  "use strict";
  n.d(t, { zN: () => N });
  var l = n(80263), r = n(14512), a = n(96178), i = n(73231), o = n(72862), s = n(46017), c = n(1214), d = n(39687), u = n(53239), p = n(86379);
  function m(e2) {
    let { ...t2 } = e2, [n2, r2] = (0, u.useState)(false);
    return (0, d.E)(() => r2(true), []), n2 ? (0, l.jsx)(p.A, { ...t2 }) : null;
  }
  m.displayName = "TextareaAutosize";
  var h = n(46264), g = n(23814), f = n(14631);
  let x = (0, u.createContext)(null), C = { isOpen: false, shouldShowInput: true, inputIsFocused: false, fallbackAnchor: { element: null, rect: null } };
  n(96463);
  var b = n(458), v = n(93302), w = n(317), y = n(34333);
  function j(e2) {
    let { children: t2 } = e2, { value: n2, CommentMenuStateContext: r2 } = (function() {
      let [e3, t3] = (0, u.useState)(C), n3 = (0, u.useCallback)((e4) => {
        t3((t4) => ({ ...t4, ...e4 }));
      }, []), l2 = (0, u.useCallback)((e4, t4) => {
        let l3 = t4 || (null == e4 ? void 0 : e4.getBoundingClientRect()) || null;
        n3({ fallbackAnchor: { element: e4, rect: l3 } });
      }, [n3]), r3 = (0, u.useCallback)(() => {
        t3(C), (0, h.Tr)();
      }, []);
      return { value: (0, u.useMemo)(() => ({ state: e3, updateState: n3, setFallbackAnchor: l2, reset: r3 }), [e3, n3, l2, r3]), CommentMenuStateContext: x };
    })();
    return (0, l.jsx)(r2.Provider, { value: n2, children: t2 });
  }
  function I(e2) {
    var t2;
    let { editor: n2 } = e2, [d2, p2] = (0, u.useState)(""), { editor: h2 } = (0, w.l)(n2), { loggedInUserName: C2 } = (0, b.Jd)(), { state: j2, updateState: I2, setFallbackAnchor: N2, reset: k } = (function() {
      let e3 = (0, u.useContext)(x);
      if (!e3) throw Error("useCommentMenuState must be used within an CommentMenuStateProvider");
      return e3;
    })(), { createThread: R } = (0, v.s)({ editor: h2 }), { show: E, store: S } = (0, s.w6)(), { commentInputVisible: M, aiGenerationIsLoading: L } = (0, y.W)(h2), A = (0, u.useRef)(void 0), H = (0, u.useCallback)(() => {
      h2 && (k(), null == S || S.hideAll(), h2.commands.resetUiState(), A.current = void 0);
    }, [h2, k, S]), T = (0, u.useCallback)((e3, t3, n3) => {
      N2(e3, t3), n3 && (A.current = n3);
    }, [N2]), Z = (0, u.useCallback)(() => {
      M && H();
    }, [M, H]);
    if (!(function(e3) {
      let { editor: t3, commentMenuVisible: n3, showMenuAtElement: l2, setMenuVisible: r2, onSelectionChange: a2, prevent: i2 = false } = e3;
      (0, u.useEffect)(() => {
        if (!t3 || !n3 || i2) return;
        let e4 = (e5) => {
          var t4;
          let { editor: i3, transaction: o2 } = e5;
          if (null == (t4 = o2.selection) ? void 0 : t4.empty) return;
          let s2 = (0, f.sI)(i3), c2 = !!(s2 && n3);
          if (r2(c2), c2 && s2) {
            let e6 = s2.getBoundingClientRect(), t5 = (0, g.Q)(i3);
            null == a2 || a2(s2, e6, t5 ? t5.bottom - e6.bottom : void 0), l2(s2);
          }
        };
        return t3.on("transaction", e4), () => {
          t3.off("transaction", e4);
        };
      }, [t3, n3, l2, r2, a2, i2]);
    })({ editor: h2, commentMenuVisible: M, showMenuAtElement: E, setMenuVisible: (e3) => I2({ isOpen: e3 }), onSelectionChange: T, prevent: L }), (0, u.useEffect)(() => {
      M && I2({ isOpen: true, shouldShowInput: true });
    }, [M, I2]), (0, u.useEffect)(() => {
      (null == h2 ? void 0 : h2.state.selection.empty) && j2.isOpen && H();
    }, [H, null == h2 ? void 0 : h2.state.selection.empty, j2.isOpen]), !h2 || !j2.isOpen || !M) return null;
    let V = () => {
      d2.trim() && (R(d2), p2(""));
    };
    return (0, l.jsx)(c.W1, { open: j2.isOpen, placement: "bottom-start", store: S, children: (0, l.jsx)(c.rm, { onClickOutside: Z, className: "tiptap-ai-menu", flip: false, style: { top: A.current ? A.current : "auto" }, children: (0, l.jsxs)("div", { className: "tiptap-ai-prompt-input shadow-md flex flex-row items-center !gap-1.5", children: [(0, l.jsx)(a.eu, { size: "lg", children: (0, l.jsx)(a.q5, { children: null == (t2 = C2[0]) ? void 0 : t2.toUpperCase() }) }), (0, l.jsx)(o.G3, { autoSelect: "always", autoFocus: true, render: (0, l.jsx)(m, { id: "comment-prompt-box", onChange: (e3) => p2(e3.target.value), value: d2, onKeyDown: (e3) => {
      if ("Escape" === e3.key) {
        e3.preventDefault(), e3.stopPropagation(), H();
        return;
      }
      if ("Enter" === e3.key) {
        if (e3.ctrlKey || e3.shiftKey) return;
        e3.preventDefault(), V();
      }
    }, className: "tiptap-ai-prompt-input-content", placeholder: "Add your comment" }) }), (0, l.jsx)(i.$n, { onClick: V, disabled: !d2.trim(), "data-style": "primary", "aria-label": "Submit prompt", "data-test-id": "comment-input-submit", children: (0, l.jsx)(r.K, { className: "tiptap-button-icon" }) })] }) }) });
  }
  function N(e2) {
    let { editor: t2 } = e2;
    return (0, l.jsx)(j, { children: (0, l.jsx)(I, { editor: t2 }) });
  }
}, 6479: (e, t, n) => {
  "use strict";
  n.d(t, { _: () => B });
  var l = n(80263), r = n(16166), a = n(53239);
  let i = (0, a.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M20.7071 5.29289C21.0976 5.68342 21.0976 6.31658 20.7071 6.70711L9.70711 17.7071C9.31658 18.0976 8.68342 18.0976 8.29289 17.7071L3.29289 12.7071C2.90237 12.3166 2.90237 11.6834 3.29289 11.2929C3.68342 10.9024 4.31658 10.9024 4.70711 11.2929L9 15.5858L19.2929 5.29289C19.6834 4.90237 20.3166 4.90237 20.7071 5.29289Z", fill: "currentColor" }) });
  });
  i.displayName = "CheckIcon";
  var o = n(69939), s = n(39168);
  let c = (0, a.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M15 3h6v6" }), (0, l.jsx)("path", { d: "M9 21H3v-6" }), (0, l.jsx)("path", { d: "M21 3l-7 7" }), (0, l.jsx)("path", { d: "M3 21l7-7" })] });
  });
  c.displayName = "ExpandIcon";
  let d = (0, a.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5Z" }), (0, l.jsx)("path", { d: "m15 5 4 4" })] });
  });
  d.displayName = "PencilIcon";
  var u = n(73231), p = n(27232), m = n(91034), h = n(39687);
  let g = (e2) => Math.min(4, Math.max(0.25, e2));
  function f(e2) {
    let t2 = e2.item(0), n2 = e2.item(1);
    return t2 && n2 && 2 === e2.length ? { spread: Math.hypot(t2.clientX - n2.clientX, t2.clientY - n2.clientY), clientX: (t2.clientX + n2.clientX) / 2, clientY: (t2.clientY + n2.clientY) / 2 } : null;
  }
  var x = n(26842), C = n(96610), b = n(36959), v = n(37034);
  n(56097);
  let w = (e2) => e2.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), y = (e2) => '<pre><code class="language-mermaid">'.concat(w(e2), "</code></pre>"), j = (e2) => decodeURIComponent(e2.slice(e2.indexOf(",") + 1)), I = "data-diagram-actions";
  function N(e2, t2) {
    let n2 = URL.createObjectURL(e2), l2 = document.createElement("a");
    l2.href = n2, l2.download = t2, document.body.appendChild(l2), l2.click(), l2.remove(), setTimeout(() => URL.revokeObjectURL(n2), 0);
  }
  let k = [{ label: "SVG", save: async (e2) => {
    let { url: t2 } = await (0, b.dQ)(e2);
    N(new Blob([j(t2)], { type: "image/svg+xml" }), "diagram.svg");
  } }, { label: "PNG", save: async (e2) => N((await (0, b.r8)(e2)).png, "diagram.png") }, { label: "MMD", save: (e2) => N(new Blob([e2], { type: "text/plain" }), "diagram.mmd") }];
  function R(e2) {
    let { source: t2, open: n2, onOpenChange: a2 } = e2, { errorToast: i2 } = (0, x.d)(), o2 = async (e3) => {
      let { label: n3, save: l2 } = e3;
      try {
        await l2(t2);
      } catch (e4) {
        i2({ message: "Couldn't download the diagram. Try again." }), console.error("[Editor] Diagram not downloaded", JSON.stringify({ format: n3, error: e4 instanceof Error ? e4.message : String(e4) }));
      }
    };
    return (0, l.jsxs)(m.rI, { open: n2, onOpenChange: a2, children: [(0, l.jsx)(m.ty, { asChild: true, children: (0, l.jsx)(u.$n, { type: "button", "data-style": "ghost", "aria-label": "Download diagram", tooltip: "Download diagram", onPointerEnter: b.Eh, onFocus: b.Eh, trackingProperties: { CTALabel: "Download diagram" }, children: (0, l.jsx)(r.m, { className: "tiptap-button-icon" }) }) }), (0, l.jsx)(m.SQ, { align: "end", portal: true, children: (0, l.jsx)(p.Zp, { children: (0, l.jsx)(p.bw, { children: (0, l.jsx)(p.Vt, { children: k.map((e3) => (0, l.jsx)(m._2, { asChild: true, children: (0, l.jsx)(u.$n, { type: "button", "data-style": "ghost", onClick: () => void o2(e3), trackingProperties: { CTALabel: "Download diagram as ".concat(e3.label) }, children: (0, l.jsx)("span", { className: "tiptap-button-text", children: e3.label }) }) }, e3.label)) }) }) }) })] });
  }
  function E(e2) {
    let { src: t2, source: n2, onClose: r2 } = e2, i2 = (0, a.useRef)(null), s2 = (0, a.useRef)(null), c2 = (0, a.useRef)(null), d2 = (0, a.useRef)(null), [p2, m2] = (0, a.useState)(), [x2, C2] = (0, a.useState)(), w2 = (function(e3) {
      let { area: t3, scroller: n3, picture: l2 } = e3, [r3, i3] = (0, a.useState)(1), o2 = (0, a.useRef)(1), s3 = (0, a.useRef)(null);
      return (0, a.useEffect)(() => {
        let e4 = t3.current;
        if (!e4) return;
        let n4 = (e5, t4, n5) => {
          var r5;
          let a3 = null == (r5 = l2.current) ? void 0 : r5.getBoundingClientRect(), c4 = g(e5);
          (null == a3 ? void 0 : a3.width) && a3.height && c4 !== o2.current && (s3.current = { x: (t4 - a3.left) / a3.width, y: (n5 - a3.top) / a3.height, clientX: t4, clientY: n5 }, o2.current = c4, i3(c4));
        }, r4 = (e5) => {
          if (!e5.ctrlKey) return;
          e5.preventDefault();
          let t4 = Math.max(-50, Math.min(50, e5.deltaY));
          n4(o2.current * Math.exp(-(0.01 * t4)), e5.clientX, e5.clientY);
        }, a2 = 1, c3 = (e5) => {
          e5.preventDefault(), a2 = o2.current;
        }, d3 = (e5) => {
          e5.preventDefault();
          let { scale: t4, clientX: l3, clientY: r5 } = e5;
          n4(a2 * t4, l3, r5);
        }, u2 = (e5) => e5.preventDefault(), p3 = null, m3 = (e5) => {
          let t4 = f(e5.touches);
          p3 = t4 && { spread: t4.spread, zoom: o2.current };
        }, h2 = (e5) => {
          let t4 = f(e5.touches);
          p3 && t4 && (e5.preventDefault(), n4(p3.zoom * t4.spread / p3.spread, t4.clientX, t4.clientY));
        }, x3 = (e5) => {
          e5.touches.length < 2 && (p3 = null);
        }, C3 = !("GestureEvent" in window);
        return e4.addEventListener("wheel", r4, { passive: false }), e4.addEventListener("gesturestart", c3), e4.addEventListener("gesturechange", d3), e4.addEventListener("gestureend", u2), C3 && (e4.addEventListener("touchstart", m3), e4.addEventListener("touchmove", h2, { passive: false }), e4.addEventListener("touchend", x3), e4.addEventListener("touchcancel", x3)), () => {
          e4.removeEventListener("wheel", r4), e4.removeEventListener("gesturestart", c3), e4.removeEventListener("gesturechange", d3), e4.removeEventListener("gestureend", u2), C3 && (e4.removeEventListener("touchstart", m3), e4.removeEventListener("touchmove", h2), e4.removeEventListener("touchend", x3), e4.removeEventListener("touchcancel", x3));
        };
      }, [t3, l2]), (0, h.E)(() => {
        var e4;
        let t4 = s3.current, r4 = n3.current, a2 = null == (e4 = l2.current) ? void 0 : e4.getBoundingClientRect();
        t4 && r4 && a2 && (s3.current = null, r4.scrollLeft += a2.left + t4.x * a2.width - t4.clientX, r4.scrollTop += a2.top + t4.y * a2.height - t4.clientY);
      }, [r3, l2, n3]), r3;
    })({ area: s2, scroller: c2, picture: d2 }), y2 = (0, a.useRef)(null), [j2, I2] = (0, a.useState)(), N2 = (0, a.useCallback)(() => {
      var e3;
      let t3 = null == (e3 = y2.current) ? void 0 : e3.getBoundingClientRect();
      t3 && I2((e4) => null != e4 ? e4 : { width: t3.width, height: t3.height });
    }, []);
    return (0, a.useEffect)(() => {
      let e3 = true;
      return (0, b.dQ)(n2).then((t3) => e3 && m2(t3), () => e3 && m2(null)), () => {
        e3 = false;
      };
    }, [n2]), (0, a.useEffect)(() => {
      var e3;
      let t3 = document.activeElement;
      null == (e3 = i2.current) || e3.focus();
      let n3 = (e4) => {
        if ("Escape" === e4.key) e4.stopPropagation(), r2();
        else if ("Tab" === e4.key) {
          var t4;
          e4.preventDefault(), null == (t4 = i2.current) || t4.focus();
        }
      };
      return document.addEventListener("keydown", n3, true), () => {
        document.removeEventListener("keydown", n3, true), t3 instanceof HTMLElement && t3.focus();
      };
    }, [r2]), (0, v.createPortal)((0, l.jsx)("div", { ref: s2, className: "diagram-lightbox", onClick: r2, children: (0, l.jsxs)("div", { ref: y2, className: "diagram-lightbox-window", style: j2, role: "dialog", "aria-modal": "true", "aria-label": "Diagram", onClick: (e3) => e3.stopPropagation(), children: [(0, l.jsxs)("div", { className: "diagram-lightbox-header", children: [(0, l.jsx)("span", { className: "diagram-lightbox-title", children: "Diagram" }), (0, l.jsx)(u.$n, { ref: i2, type: "button", "data-style": "ghost", "aria-label": "Close", onClick: r2, children: (0, l.jsx)(o.U, { className: "tiptap-button-icon" }) })] }), (0, l.jsxs)("div", { ref: c2, className: "diagram-lightbox-body", children: [void 0 === p2 && (0, l.jsx)("span", { className: "diagram-lightbox-spinner" }), p2 && (0, l.jsx)("img", { ref: d2, className: "diagram-lightbox-picture", src: p2.url, alt: "Diagram", style: { width: 2 * p2.width * w2 }, onLoad: N2 }), null === p2 && (0, l.jsx)("img", { ref: d2, className: "diagram-lightbox-picture", src: t2, alt: "Diagram", style: { width: void 0 === x2 ? void 0 : x2 * w2 }, onLoad: (e3) => {
      C2(e3.currentTarget.naturalWidth), N2();
    } })] })] }) }), document.body);
  }
  function S(e2) {
    let { editor: t2, getPos: n2, src: r2, source: o2 } = e2, { errorToast: p2 } = (0, x.d)(), [m2, h2] = (0, a.useState)(false), g2 = (0, a.useCallback)(() => h2(false), []), [f2, v2] = (0, a.useState)(false), [w2, j2] = (0, a.useState)(false);
    return (0, a.useEffect)(() => {
      if (!w2) return;
      let e3 = setTimeout(() => j2(false), 1500);
      return () => clearTimeout(e3);
    }, [w2]), (0, l.jsxs)("div", { className: "diagram-node-actions", "data-open": f2 ? "" : void 0, contentEditable: false, [I]: "", children: [(null == t2 ? void 0 : t2.isEditable) && (0, l.jsx)(u.$n, { type: "button", "data-style": "ghost", "aria-label": "Edit diagram", tooltip: "Edit diagram", onPointerEnter: b.Eh, onFocus: b.Eh, onClick: () => {
      let e3 = n2();
      (0, C.u1)(e3) && (null == t2 || t2.commands.editDiagram(e3));
    }, trackingProperties: { CTALabel: "Edit diagram" }, children: (0, l.jsx)(d, { className: "tiptap-button-icon" }) }), (0, l.jsx)(u.$n, { type: "button", "data-style": "ghost", "aria-label": "Expand diagram", tooltip: "Expand diagram", onPointerEnter: b.Eh, onFocus: b.Eh, onClick: () => h2(true), trackingProperties: { CTALabel: "Expand diagram" }, children: (0, l.jsx)(c, { className: "tiptap-button-icon" }) }), (0, l.jsx)(R, { source: o2, open: f2, onOpenChange: v2 }), (0, l.jsx)(u.$n, { type: "button", "data-style": "ghost", "aria-label": "Copy diagram source", tooltip: w2 ? "Copied" : "Copy diagram source", onClick: () => {
      ("undefined" == typeof ClipboardItem || !navigator.clipboard.write ? navigator.clipboard.writeText(o2) : navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([o2], { type: "text/plain" }), "text/html": new Blob([y(o2)], { type: "text/html" }) })])).then(() => j2(true), (e3) => {
        p2({ message: "Couldn't copy the diagram source. Try again." }), console.error("[Editor] Diagram source not copied", JSON.stringify({ error: e3 instanceof Error ? e3.message : String(e3) }));
      });
    }, trackingProperties: { CTALabel: "Copy diagram source" }, children: w2 ? (0, l.jsx)(i, { className: "tiptap-button-icon" }) : (0, l.jsx)(s.T, { className: "tiptap-button-icon" }) }), m2 && (0, l.jsx)(E, { src: r2, source: o2, onClose: g2 })] });
  }
  var M = n(97085), L = n(30131), A = n(79002);
  function H(e2) {
    let { editor: t2, node: n2, updateAttributes: r2, getPos: a2 } = e2, i2 = n2.content.size > 0;
    return (0, l.jsx)(T, { src: n2.attrs.src, alt: n2.attrs.alt || "", editor: t2, align: n2.attrs["data-align"], initialWidth: n2.attrs.width, showCaption: n2.attrs.showCaption, hasContent: i2, nodeSize: n2.nodeSize, diagramSource: (0, M.s)(n2), onImageResize: (e3) => r2({ width: e3 }), onUpdateAttributes: r2, getPos: a2 });
  }
  n(79113);
  let T = (e2) => {
    let { src: t2, alt: n2 = "", editor: r2, minWidth: i2 = 96, maxWidth: o2 = 800, align: s2 = "left", initialWidth: c2, showCaption: d2 = false, hasContent: u2 = false, nodeSize: p2, diagramSource: m2, onImageResize: h2, onUpdateAttributes: g2, getPos: f2 } = e2, [x2, b2] = (0, a.useState)(), [v2, w2] = (0, a.useState)(c2), [y2, j2] = (0, a.useState)(false), I2 = (0, a.useRef)(false), N2 = (0, a.useRef)(null), k2 = (0, a.useRef)(null), R2 = (0, a.useRef)(null), E2 = (0, a.useRef)(null);
    (0, a.useEffect)(() => {
      if (!r2 || !d2) return;
      let e3 = () => {
        let e4 = f2();
        if (!(0, C.u1)(e4) || !p2) return;
        let { from: t3, to: n3 } = r2.state.selection, l2 = e4 + p2;
        (n3 < e4 || t3 > l2) && !u2 && g2 && g2({ showCaption: false });
      };
      return r2.on("selectionUpdate", e3), () => {
        r2.off("selectionUpdate", e3);
      };
    }, [r2, d2, u2, f2, p2, g2]);
    let M2 = (0, a.useCallback)((e3) => {
      if (!r2 || !f2 || x2) return;
      e3.preventDefault(), e3.stopPropagation();
      let t3 = f2();
      (0, C.u1)(t3) && r2.chain().focus().setNodeSelection(t3).run();
    }, [r2, f2, x2]), H2 = (0, a.useCallback)((e3) => {
      var t3, n3, l2, a2;
      if (!x2 || !r2) return;
      let c3 = "touches" in e3 ? null != (a2 = null == (t3 = e3.touches[0]) ? void 0 : t3.clientX) ? a2 : 0 : e3.clientX, d3 = "left" === x2.handleUsed, u3 = "center" === s2 ? 2 : 1, p3 = d3 ? (x2.initialClientX - c3) * u3 : (c3 - x2.initialClientX) * u3, m3 = Math.min(Math.max(x2.initialWidth + p3, i2), (null == (l2 = r2.view.dom) || null == (n3 = l2.firstElementChild) ? void 0 : n3.clientWidth) || o2);
      w2(m3), N2.current && (N2.current.style.width = "".concat(m3, "px"));
    }, [r2, s2, o2, i2, x2]), T2 = (0, a.useCallback)((e3) => {
      var t3, n3, l2, a2, i3;
      if (!r2) return;
      let o3 = "touches" in e3 ? document.elementFromPoint(null != (a2 = null == (t3 = e3.changedTouches[0]) ? void 0 : t3.clientX) ? a2 : 0, null != (i3 = null == (n3 = e3.changedTouches[0]) ? void 0 : n3.clientY) ? i3 : 0) : e3.target;
      if (o3 && (null == (l2 = N2.current) ? void 0 : l2.contains(o3)) && r2.isEditable || !y2 || j2(false), !x2) return;
      let s3 = r2.state.selection instanceof L.nh && "image" === r2.state.selection.node.type.name;
      b2(void 0), null == h2 || h2(v2);
      let c3 = f2();
      (0, C.u1)(c3) && s3 && r2.chain().focus().setNodeSelection(c3).run(), I2.current = false;
    }, [r2, f2, h2, x2, y2, v2]), Z2 = (0, a.useCallback)((e3, t3) => {
      var n3, l2;
      b2({ handleUsed: e3, initialWidth: null != (l2 = null == (n3 = N2.current) ? void 0 : n3.clientWidth) ? l2 : i2, initialClientX: t3 }), I2.current = true;
    }, [i2]);
    (0, a.useEffect)(() => (window.addEventListener("mousemove", H2), window.addEventListener("mouseup", T2), window.addEventListener("touchmove", H2, { passive: false }), window.addEventListener("touchend", T2), () => {
      window.removeEventListener("mousemove", H2), window.removeEventListener("mouseup", T2), window.removeEventListener("touchmove", H2), window.removeEventListener("touchend", T2);
    }), [H2, T2]);
    let V2 = d2 || u2;
    return (0, l.jsx)(A.VR, { onMouseEnter: () => {
      (null == r2 ? void 0 : r2.isEditable) && j2(true);
    }, onMouseLeave: (e3) => {
      e3.relatedTarget !== k2.current && e3.relatedTarget !== R2.current && !x2 && (null == r2 ? void 0 : r2.isEditable) && j2(false);
    }, onTouchStart: () => {
      (null == r2 ? void 0 : r2.isEditable) && j2(true);
    }, "data-align": s2, "data-width": v2, className: "tiptap-image", children: (0, l.jsxs)("div", { ref: N2, className: "tiptap-image-container", style: { width: v2 ? "".concat(v2, "px") : "fit-content" }, children: [(0, l.jsxs)("div", { className: "tiptap-image-content", children: [(0, l.jsx)("img", { ref: E2, src: t2, alt: null != n2 ? n2 : "img", className: "tiptap-image-img", contentEditable: false, draggable: false, onClick: M2, loading: "lazy", style: { cursor: (null == r2 ? void 0 : r2.isEditable) ? "pointer" : "default" } }), m2 && (0, l.jsx)(S, { editor: r2, getPos: f2, src: t2, source: m2 }), y2 && (null == r2 ? void 0 : r2.isEditable) && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { ref: k2, className: "tiptap-image-handle tiptap-image-handle-left", onMouseDown: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), Z2("left", e3.clientX);
    }, onTouchStart: (e3) => {
      e3.preventDefault();
      let t3 = e3.touches[0];
      t3 && Z2("left", t3.clientX);
    } }), (0, l.jsx)("div", { ref: R2, className: "tiptap-image-handle tiptap-image-handle-right", onMouseDown: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), Z2("right", e3.clientX);
    }, onTouchStart: (e3) => {
      e3.preventDefault();
      let t3 = e3.touches[0];
      t3 && Z2("right", t3.clientX);
    } })] })] }), (null == r2 ? void 0 : r2.isEditable) && V2 && (0, l.jsx)(A.$p, { as: "div", className: "tiptap-image-caption", "data-placeholder": "Add a caption..." })] }) });
  };
  var Z = n(47944);
  let V = (e2) => ({ src: e2.getAttribute("src"), alt: e2.getAttribute("alt"), title: e2.getAttribute("title"), width: e2.getAttribute("width"), height: e2.getAttribute("height") }), B = Z._V.extend({ content: "inline*", addAttributes() {
    var e2;
    return { ...null == (e2 = this.parent) ? void 0 : e2.call(this), "data-align": { default: null }, diagramSource: M.f, showCaption: { default: false, parseHTML: (e3) => "FIGURE" === e3.tagName || "true" === e3.getAttribute("data-show-caption"), renderHTML: (e3) => e3.showCaption ? { "data-show-caption": "true" } : {} } };
  }, parseHTML: () => [{ tag: "figure", getAttrs: (e2) => {
    let t2 = e2.querySelector("img");
    return !!t2 && { ...V(t2), "data-align": e2.getAttribute("data-align"), showCaption: true };
  }, contentElement: "figcaption" }, { tag: "img[src]", getAttrs: (e2) => !e2.closest("figure") && { ...V(e2), "data-align": e2.getAttribute("data-align"), showCaption: false } }], renderHTML(e2) {
    var t2;
    let { node: n2 } = e2, { src: l2, alt: r2, title: a2, width: i2, height: o2, showCaption: s2 } = n2.attrs, c2 = n2.attrs["data-align"], d2 = { ...(function(e3) {
      let t3 = { src: e3.src || "" };
      return e3.alt && (t3.alt = e3.alt), e3.title && (t3.title = e3.title), e3.width && (t3.width = e3.width), e3.height && (t3.height = e3.height), t3;
    })({ src: l2, alt: r2, title: a2, width: i2, height: o2 }), ...null == (t2 = M.f.renderHTML) ? void 0 : t2.call(M.f, n2.attrs) }, u2 = n2.content.size > 0;
    if (s2 || u2) {
      let e3 = { "data-url": l2 || "" };
      return s2 && (e3["data-show-caption"] = "true"), c2 && (e3["data-align"] = c2), ["figure", e3, ["img", d2], ["figcaption", {}, 0]];
    }
    return c2 && (d2["data-align"] = c2), ["img", d2];
  }, addKeyboardShortcuts() {
    return { "Mod-a": (e2) => {
      let { editor: t2 } = e2, { state: n2, view: l2 } = t2, { selection: r2 } = n2, { $from: a2 } = r2, i2 = null, o2 = null;
      for (let e3 = a2.depth; e3 >= 0; e3--) {
        let t3 = a2.node(e3);
        if (t3.type === this.type) {
          o2 = t3, i2 = 0 === e3 ? 0 : a2.before(e3);
          break;
        }
      }
      if (!o2 || null === i2 || 0 === o2.content.size || 0 === o2.textContent.length) return false;
      let s2 = i2 + 1, c2 = i2 + o2.nodeSize - 1, d2 = n2.tr.setSelection(L.U3.create(n2.doc, s2, c2));
      return l2.dispatch(d2), true;
    } };
  }, addNodeView: () => (0, A.gu)(H, { stopEvent: (e2) => {
    let { event: t2 } = e2;
    return !!(t2.target instanceof Element && t2.target.closest("[".concat(I, "]"))) || !/dragstart|dragover|dragend|drop/.test(t2.type) && !/mousedown|drag|drop/.test(t2.type);
  } }) });
}, 6546: (e, t, n) => {
  "use strict";
  n.d(t, { j: () => r });
  var l = n(80263);
  n(53239);
  let r = (e2) => (0, l.jsxs)("svg", { width: "44", height: "45", viewBox: "0 0 44 45", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e2, children: [(0, l.jsx)("path", { opacity: "0.1", d: "M21.6067 45C28.5583 45 34.1936 44.5777 34.1936 44.0566C34.1936 43.5356 28.5583 43.1132 21.6067 43.1132C14.6551 43.1132 9.01978 43.5356 9.01978 44.0566C9.01978 44.5777 14.6551 45 21.6067 45Z", fill: "#0060FF" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.01934 0H21.6062L36.713 15.1066V37.7655C36.713 39.157 35.5846 40.2829 34.1955 40.2829H9.01934C7.6279 40.2829 6.50195 39.1545 6.50195 37.7655V2.51738C6.50195 1.12594 7.63028 0 9.01934 0Z", fill: "#0060FF" }), (0, l.jsxs)("g", { opacity: "0.1", children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.01934 0H21.6062V40.2805H9.01934C7.6279 40.2805 6.50195 39.1521 6.50195 37.7631V2.51738C6.50195 1.12594 7.63028 0 9.01934 0Z", fill: "url(#paint0_linear_30_222)" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M21.6064 0L36.7131 15.1042L21.6064 18.8804V0Z", fill: "url(#paint1_linear_30_222)" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.01975 0H21.6066L6.5 15.1066V2.51975C6.5 1.12832 7.62832 0.00236912 9.01738 0.00236912L9.01975 0Z", fill: "url(#paint2_linear_30_222)" })] }), (0, l.jsx)("path", { opacity: "0.35", fillRule: "evenodd", clipRule: "evenodd", d: "M21.6064 0L36.7131 15.1066H24.1261C22.7347 15.1066 21.6088 13.9784 21.6088 12.5893V0.00236912L21.6064 0Z", fill: "white" }), (0, l.jsx)("path", { d: "M11.8836 25.1667C12.5544 24.5479 13.6424 24.5479 14.3132 25.1667C18.3856 28.9237 24.9896 28.9237 29.062 25.1667C29.7328 24.5479 30.8208 24.5479 31.4917 25.1667C32.1625 25.7853 32.1625 26.788 31.4917 27.4067C26.0776 32.4011 17.3 32.4011 11.8859 27.4067C11.2151 26.788 11.2151 25.7853 11.8859 25.1667H11.8836Z", fill: "white" }), (0, l.jsxs)("defs", { children: [(0, l.jsxs)("linearGradient", { id: "paint0_linear_30_222", x1: "14.0043", y1: "19.9945", x2: "21.1196", y2: "37.6046", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { stopOpacity: "0" }), (0, l.jsx)("stop", { offset: "1" })] }), (0, l.jsxs)("linearGradient", { id: "paint1_linear_30_222", x1: "21.514", y1: "9.37974", x2: "36.7605", y2: "9.37974", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { stopOpacity: "0" }), (0, l.jsx)("stop", { offset: "1" })] }), (0, l.jsxs)("linearGradient", { id: "paint2_linear_30_222", x1: "6.49526", y1: "7.49526", x2: "21.5142", y2: "7.49526", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { stopOpacity: "0" }), (0, l.jsx)("stop", { offset: "1" })] })] })] });
}, 6554: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => a, y: () => i });
  var l = n(10089), r = n(68102);
  let a = () => ({ isCiteMenuOpen: false, aiMenuIsOpen: false, aiGenerationIsSelection: false, aiGenerationIsLoading: false, aiGenerationActive: false, aiGenerationHasMessage: false, commentInputVisible: false, lockDragHandle: false, isDragging: false, aiGenerationError: "", selectedCount: 0, isCitationPresent: false, activeGroup: null, activeFeature: "", results: {}, resultRequestIds: {}, activeResultIndexByFeature: {}, citationSelection: null, processHtmlContent: "", requestId: void 0, selectedText: "", processedFinalText: "", manualCitationPositions: [], activeManualCitationIndex: 0 }), i = r.YY.create({ name: "uiState", addStorage: () => a(), addCommands() {
    let e2 = (e3) => (t3) => () => (this.storage[e3] = t3, true), t2 = (e3, t3) => () => () => (this.storage[e3] = t3, true);
    return { aiGenerationSetIsSelection: e2("aiGenerationIsSelection"), aiGenerationSetIsLoading: e2("aiGenerationIsLoading"), aiGenerationHasMessage: e2("aiGenerationHasMessage"), aiGenerationSetError: (e3) => () => (this.storage.aiGenerationError = e3, true), aiGenerationShow: t2("aiGenerationActive", true), aiGenerationHide: t2("aiGenerationActive", false), uiStateSetActiveFeature: (e3, t3) => () => {
      let n2 = this.storage;
      if (n2.activeFeature = e3, !e3) return true;
      if (t3) {
        var r2;
        let t4 = (0, l.T)(e3);
        n2.activeGroup = null == t4 ? void 0 : t4.groupName, 0 === Object.keys(n2.results).length && (null == t4 || t4.features.forEach((e4) => {
          var t5, l2, r3, a3;
          null != (t5 = n2.results)[e4] || (t5[e4] = []), null != (l2 = n2.activeResultIndexByFeature)[e4] || (l2[e4] = 0);
        }));
        let a2 = null != (r2 = n2.results[e3]) ? r2 : [];
        n2.activeResultIndexByFeature[e3] = 0 === a2.length ? 0 : a2.length;
      }
      return true;
    }, uiStateUpdateResult: (e3, t3) => () => {
      var n2, l2;
      let r2 = this.storage, a2 = r2.results, i2 = null != (n2 = a2[e3]) ? n2 : [], o = null != (l2 = r2.activeResultIndexByFeature[e3]) ? l2 : i2.length, s = [...i2];
      return s[o] = t3, r2.results = { ...a2, [e3]: s }, r2.activeResultIndexByFeature = { ...r2.activeResultIndexByFeature, [e3]: o }, true;
    }, uiStateUpdateResultRequestIds: (e3) => () => {
      var t3, n2;
      let l2 = this.storage, r2 = l2.requestId, a2 = l2.resultRequestIds, i2 = null != (t3 = a2[e3]) ? t3 : [];
      if (!r2) return false;
      let o = null != (n2 = l2.activeResultIndexByFeature[e3]) ? n2 : i2.length;
      if (i2[o] === r2 || i2.includes(r2)) return false;
      let s = [...i2];
      return s[o] = r2, l2.resultRequestIds = { ...a2, [e3]: s }, true;
    }, uiStateSetActiveResultIndexByFeature: (e3) => () => {
      var t3;
      let n2 = this.storage, l2 = n2.activeFeature;
      if (!l2) return false;
      let r2 = null != (t3 = n2.results[l2]) ? t3 : [];
      return !(e3 < 0) && !(e3 >= r2.length) && (n2.activeResultIndexByFeature = { ...n2.activeResultIndexByFeature, [l2]: e3 }, true);
    }, uiStateResetRequestId: () => () => (this.storage.requestId = void 0, true), commentInputShow: t2("commentInputVisible", true), commentInputHide: t2("commentInputVisible", false), setLockDragHandle: e2("lockDragHandle"), setIsDragging: e2("isDragging"), showCiteMenu: t2("isCiteMenuOpen", true), hideCiteMenu: t2("isCiteMenuOpen", false), setAiMenuOpen: e2("aiMenuIsOpen"), resetUiState: () => () => (Object.assign(this.storage, a()), true), setManualCitationPositions: (e3) => () => (this.storage.manualCitationPositions = e3, this.storage.activeManualCitationIndex = 0, true), updateActiveManualCitationIndex: (e3) => () => {
      var t3;
      let n2 = null != (t3 = this.storage.manualCitationPositions) ? t3 : [];
      return e3 >= 0 && e3 < n2.length && (this.storage.activeManualCitationIndex = e3, true);
    }, nextManualCitation: () => () => {
      var e3, t3;
      let n2 = null != (e3 = this.storage.manualCitationPositions) ? e3 : [], l2 = (null != (t3 = this.storage.activeManualCitationIndex) ? t3 : 0) + 1;
      return l2 < n2.length && (this.storage.activeManualCitationIndex = l2, true);
    }, prevManualCitation: () => () => {
      var e3;
      let t3 = (null != (e3 = this.storage.activeManualCitationIndex) ? e3 : 0) - 1;
      return t3 >= 0 && (this.storage.activeManualCitationIndex = t3, true);
    } };
  }, addKeyboardShortcuts() {
    return { "mod-j": (e2) => {
      let { editor: t2 } = e2, { selection: n2 } = t2.state;
      return n2.empty ? this.editor.chain().focus().selectParentNode().aiGenerationShow().run() : this.editor.chain().blur().aiGenerationShow().run(), true;
    } };
  }, onCreate() {
    this.storage = a();
  } });
}, 7113: (e, t, n) => {
  "use strict";
  n.d(t, { k: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M7 6C7 5.44772 7.44772 5 8 5H21C21.5523 5 22 5.44772 22 6C22 6.55228 21.5523 7 21 7H8C7.44772 7 7 6.55228 7 6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M7 12C7 11.4477 7.44772 11 8 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H8C7.44772 13 7 12.5523 7 12Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M7 18C7 17.4477 7.44772 17 8 17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H8C7.44772 19 7 18.5523 7 18Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 6C2 5.44772 2.44772 5 3 5H3.01C3.56228 5 4.01 5.44772 4.01 6C4.01 6.55228 3.56228 7 3.01 7H3C2.44772 7 2 6.55228 2 6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 12C2 11.4477 2.44772 11 3 11H3.01C3.56228 11 4.01 11.4477 4.01 12C4.01 12.5523 3.56228 13 3.01 13H3C2.44772 13 2 12.5523 2 12Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 18C2 17.4477 2.44772 17 3 17H3.01C3.56228 17 4.01 17.4477 4.01 18C4.01 18.5523 3.56228 19 3.01 19H3C2.44772 19 2 18.5523 2 18Z", fill: "currentColor" })] });
  });
  r.displayName = "ListIcon";
}, 8771: (e, t, n) => {
  "use strict";
  n.d(t, { a: () => a, s: () => i });
  var l = n(53239);
  let r = (0, l.createContext)(null), a = r.Provider, i = () => (0, l.useContext)(r);
}, 8787: (e, t, n) => {
  "use strict";
  n.d(t, { $5: () => m, Yz: () => p });
  var l = n(53239), r = n(11445), a = n(66138), i = n(20866), o = n(11408), s = n(93873);
  let c = r.z.object({ id: r.z.number().int().positive(), citationId: r.z.number().int().nullish(), collections: r.z.array(r.z.number().int().positive()).nullish() }), d = r.z.union([r.z.object({ data: c }), c]).transform((e2) => {
    var t2, n2;
    let l2 = "data" in e2 ? e2.data : e2;
    return { id: l2.id, citationId: null != (t2 = l2.citationId) ? t2 : void 0, collections: null != (n2 = l2.collections) ? n2 : [] };
  }), u = r.z.object({ data: r.z.array(c) }).transform((e2) => {
    let { data: t2 } = e2;
    return t2.map((e3) => {
      var t3, n2;
      return { id: e3.id, citationId: null != (t3 = e3.citationId) ? t3 : void 0, collections: null != (n2 = e3.collections) ? n2 : [] };
    });
  });
  function p(e2) {
    var t2;
    let n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], l2 = arguments.length > 2 ? arguments[2] : void 0;
    return { itemType: null != (t2 = e2.docType) ? t2 : "article", sourceDocId: e2.sourceDocId, citationItem: e2, source: l2, title: e2.title, ...n2.length > 0 ? { collections: n2 } : {}, csl: "", labels: [], notes: [], attachments: [], isUnknownSource: false };
  }
  function m(e2) {
    let { mutateAsync: t2 } = (0, i.z)(), { mutateAsync: n2 } = (0, o.q)(), { mutateAsync: r2 } = (0, s.O)(), { moveRemoveCollectionsFromItem: c2 } = (0, a.v)(e2), p2 = (0, l.useCallback)(async (n3) => {
      let l2;
      if (void 0 === e2) throw Error("Library is not ready yet");
      try {
        l2 = await t2({ libraryId: e2, ...n3 });
      } catch (e3) {
        var r3;
        if ((null == e3 || null == (r3 = e3.json) ? void 0 : r3.errorCode) === "BIGINT_ID_ALREADY_EXISTS") return null;
        throw e3;
      }
      let a2 = d.safeParse(l2);
      if (!a2.success) throw Error("Unexpected add-library-item response: ".concat(a2.error.message));
      return a2.data;
    }, [t2, e2]), m2 = (0, l.useCallback)(async (t3) => {
      if (void 0 === e2) throw Error("Library is not ready yet");
      let l2 = await n2({ libraryId: e2, items: t3 }), r3 = u.safeParse(l2);
      if (!r3.success) throw Error("Unexpected bulk-add-library-items response: ".concat(r3.error.message));
      return r3.data;
    }, [n2, e2]), h = (0, l.useCallback)(async (t3) => {
      if (void 0 === e2) throw Error("Library is not ready yet");
      await r2({ libraryId: e2, itemIds: [t3] });
    }, [r2, e2]), g = (0, l.useCallback)(async (e3, t3, n3) => {
      let { added: l2, removed: r3 } = t3;
      if (0 !== l2.length || 0 !== r3.length) {
        if (void 0 !== n3) return void await c2({ itemIds: [n3], addToCollectionIds: l2, removeToCollectionIds: r3 });
        l2.length > 0 && await p2({ ...e3, collections: l2 });
      }
    }, [p2, c2]);
    return { addItem: p2, addItems: m2, removeItem: h, saveToCollections: g };
  }
}, 10089: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => a });
  var l = n(66381);
  let r = { rewrite: l.ih, trim: l.kz, tone: l.Oe };
  function a(e2) {
    for (let [t2, n2] of Object.entries(r)) if (n2.includes(e2)) return { groupName: t2, features: n2 };
    return null;
  }
}, 10943: () => {
}, 10998: () => {
}, 11115: () => {
}, 11179: (e, t, n) => {
  "use strict";
  n.d(t, { U: () => r });
  var l = n(53239);
  function r(e2, t2) {
    let n2 = (0, l.useRef)(null);
    return (0, l.useEffect)(() => {
      if (!e2 || !n2.current) return;
      let l2 = n2.current.parentElement;
      for (; l2; ) {
        let { overflow: e3, overflowY: t3 } = window.getComputedStyle(l2);
        if (/auto|scroll/.test(e3 + t3)) break;
        l2 = l2.parentElement;
      }
      if (!l2) return;
      let r2 = () => t2(false);
      return l2.addEventListener("scroll", r2, { passive: true }), () => l2.removeEventListener("scroll", r2);
    }, [e2, t2]), n2;
  }
}, 11302: (e, t, n) => {
  "use strict";
  n.d(t, { Dh: () => i, NG: () => o });
  var l = n(68102), r = n(97085);
  let a = (0, n(46061).f)("paperpalDiagramEdit", (e2) => !!(0, r.s)(e2), "diagram-node--editing");
  function i(e2) {
    var t2;
    let n2 = a.edited(e2), l2 = (0, r.s)(null == n2 ? void 0 : n2.node);
    return n2 && l2 ? { pos: n2.pos, session: n2.session, source: l2, src: String(null != (t2 = n2.node.attrs.src) ? t2 : "") } : null;
  }
  let o = l.YY.create({ name: "paperpalDiagramEditing", addCommands: () => ({ editDiagram: (e2) => (t2) => {
    let { state: n2, tr: l2, dispatch: i2, editor: o2 } = t2;
    return !!o2.isEditable && !!(0, r.s)(n2.doc.nodeAt(e2)) && (null == i2 || i2(a.open(l2, e2)), true);
  }, saveDiagram: (e2) => {
    let { src: t2, source: n2, session: l2 } = e2;
    return (e3) => {
      let { state: r2, tr: o2, dispatch: s } = e3, c = i(r2);
      return !!c && c.session === l2 && (o2.setNodeAttribute(c.pos, "src", t2).setNodeAttribute(c.pos, "diagramSource", n2).setNodeAttribute(c.pos, "height", null), null == s || s(a.close(o2, c.pos)), true);
    };
  }, closeDiagramEditor: () => (e2) => {
    let { state: t2, tr: n2, dispatch: l2 } = e2, r2 = i(t2);
    return !!r2 && (null == l2 || l2(a.close(n2, r2.pos)), true);
  } }), addProseMirrorPlugins: () => [a.plugin()] });
}, 11408: (e, t, n) => {
  "use strict";
  n.d(t, { S: () => a, q: () => i });
  var l = n(78773), r = n(78370);
  let a = 100;
  function i() {
    let { webApiClient: e2 } = (0, r.p)();
    return (0, l.useMutation)({ mutationFn: async (t2) => {
      let { libraryId: n2, items: l2 } = t2;
      return await e2.post("/api/v1/libraries/".concat(n2, "/items/bulk"), { items: l2 });
    } });
  }
}, 11546: (e, t, n) => {
  "use strict";
  n.d(t, { E: () => r });
  var l = n(80263);
  n(88916), n(26409), n(23627);
  let r = (0, n(53239).forwardRef)((e2, t2) => {
    let { variant: n2, size: r2 = "default", appearance: a = "default", trimText: i = false, className: o, children: s, ...c } = e2;
    return (0, l.jsx)("div", { ref: t2, className: "tiptap-badge ".concat(o || ""), "data-style": n2, "data-size": r2, "data-appearance": a, "data-text-trim": i ? "on" : "off", ...c, children: s });
  });
  r.displayName = "Badge";
}, 12e3: (e, t, n) => {
  "use strict";
  n.d(t, { K: () => i });
  var l = n(90802), r = n(53563), a = n(53239);
  function i(e2, t2, n2, i2, o) {
    let { dismissOptions: s, ...c } = i2 || {}, { refs: d, context: u, floatingStyles: p } = (0, l.we)({ open: e2, whileElementsMounted: (e3, t3, n3) => (0, r.ll)(e3, t3, n3, o), ...c }), { isMounted: m, styles: h } = (0, l.DL)(u), g = (0, l.s9)(u, s), { getReferenceProps: f, getFloatingProps: x } = (0, l.bv)([g]);
    return (0, a.useEffect)(() => null === t2 ? void d.setReference(null) : t2 instanceof HTMLElement ? void d.setReference(t2) : void d.setReference({ getBoundingClientRect: () => ("function" == typeof t2 ? t2() : t2) || new DOMRect() }), [t2, d]), (0, a.useMemo)(() => ({ isMounted: m, ref: d.setFloating, style: { ...h, ...p, zIndex: n2 }, getFloatingProps: x, getReferenceProps: f }), [p, m, d.setFloating, h, n2, x, f]);
  }
}, 12762: (e, t, n) => {
  "use strict";
  n.d(t, { Ge: () => u, FT: () => g });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M6.94924 1.68544C6.81364 1.27624 6.43108 1 6 1C5.56892 1 5.18636 1.27624 5.05076 1.68544L4.3711 3.73642C4.2717 4.03638 4.03638 4.2717 3.73642 4.3711L1.68544 5.05076C1.27624 5.18636 1 5.56892 1 6C1 6.43108 1.27624 6.81364 1.68544 6.94924L3.73642 7.6289C4.03638 7.7283 4.2717 7.96362 4.3711 8.26358L5.05076 10.3146C5.18636 10.7238 5.56892 11 6 11C6.43108 11 6.81364 10.7238 6.94924 10.3146L7.6289 8.26358C7.7283 7.96362 7.96362 7.7283 8.26358 7.6289L10.3146 6.94924C10.7238 6.81364 11 6.43108 11 6C11 5.56892 10.7238 5.18636 10.3146 5.05076L8.26358 4.3711C7.96362 4.2717 7.7283 4.03638 7.6289 3.73642L6.94924 1.68544ZM4.95595 6C5.38537 5.74447 5.74447 5.38537 6 4.95595C6.25554 5.38537 6.61463 5.74447 7.04405 6C6.61463 6.25554 6.25554 6.61463 6 7.04405C5.74447 6.61463 5.38537 6.25554 4.95595 6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M14.9492 5.68544C14.8136 5.27624 14.4311 5 14 5C13.5689 5 13.1864 5.27624 13.0508 5.68544L11.3755 10.7408C11.2761 11.0408 11.0408 11.2761 10.7408 11.3755L5.68544 13.0508C5.27624 13.1864 5 13.5689 5 14C5 14.4311 5.27624 14.8136 5.68544 14.9492L10.7408 16.6245C11.0408 16.7239 11.2761 16.9592 11.3755 17.2592L13.0508 22.3146C13.1864 22.7238 13.5689 23 14 23C14.4311 23 14.8136 22.7238 14.9492 22.3146L16.6245 17.2592C16.7239 16.9592 16.9592 16.7239 17.2592 16.6245L22.3146 14.9492C22.7238 14.8136 23 14.4311 23 14C23 13.5689 22.7238 13.1864 22.3146 13.0508L17.2592 11.3755C16.9592 11.2761 16.7239 11.0408 16.6245 10.7408L14.9492 5.68544ZM13.274 11.3699L14 9.17903L14.726 11.3699C15.0242 12.2698 15.7302 12.9758 16.6301 13.274L18.821 14L16.6301 14.726C15.7302 15.0242 15.0242 15.7302 14.726 16.6301L14 18.821L13.274 16.6301C12.9758 15.7302 12.2698 15.0242 11.3699 14.726L9.17903 14L11.3699 13.274C12.2698 12.9758 12.9758 12.2698 13.274 11.3699Z", fill: "currentColor" })] });
  });
  a.displayName = "AiSparklesIcon";
  var i = n(1241), o = n(317), s = n(96610), c = n(68102), d = n(34556);
  let u = "mod+j", p = ["aiGeneration", "ai"], m = ["codeBlock", "image", "imageUpload"], h = (e2) => {
    if (!e2 || !e2.isEditable || !(0, s.xU)(e2, p) || (0, s.ee)(e2, ["image", "horizontalRule"])) return false;
    let { selection: t2 } = e2.state;
    if (!t2 || t2.empty) return false;
    if ((0, c.BQ)(t2)) {
      let e3 = t2.node;
      if (m.includes(e3.type.name)) return false;
    }
    return !(e2.isActive("table") || e2.isActive("tableCell") || e2.isActive("tableHeader"));
  };
  function g() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { editor: t2, hideWhenUnavailable: n2 = false, onAiAsked: l2 } = e2, { editor: c2 } = (0, o.l)(t2), m2 = (0, i.D)(), [g2, f] = (0, r.useState)(true), x = h(c2), C = (0, r.useCallback)(() => {
      if (!c2 || !x) return false;
      let e3 = c2.chain().focus().aiGenerationShow().run();
      return e3 && (null == l2 || l2()), e3;
    }, [x, c2, l2]);
    return (0, r.useEffect)(() => {
      if (!c2) return void f(false);
      let e3 = () => {
        f((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, s.xU)(t3, p) && (!n3 || !!t3.isActive("code") || h(t3));
        })({ editor: c2, hideWhenUnavailable: n2 }));
      };
      return e3(), c2.on("selectionUpdate", e3), () => {
        c2.off("selectionUpdate", e3);
      };
    }, [c2, n2]), (0, d.vC)(u, (e3) => {
      e3.preventDefault(), C();
    }, { enabled: g2 && x, enableOnContentEditable: !m2, enableOnFormTags: true }), { isVisible: g2, handleAiAsk: C, canAiAsk: x, label: "Ask AI Assistant", shortcutKeys: u, Icon: a };
  }
}, 13209: () => {
}, 14110: (e, t, n) => {
  "use strict";
  n.d(t, { rb: () => g, CB: () => x });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M5 6C5 5.44772 4.55228 5 4 5C3.44772 5 3 5.44772 3 6V18C3 18.5523 3.44772 19 4 19C4.55228 19 5 18.5523 5 18V13H11V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V6C13 5.44772 12.5523 5 12 5C11.4477 5 11 5.44772 11 6V11H5V6Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M16 10C16 9.44772 16.4477 9 17 9H21C21.5523 9 22 9.44772 22 10C22 10.5523 21.5523 11 21 11H18V12H18.3C20.2754 12 22 13.4739 22 15.5C22 17.5261 20.2754 19 18.3 19C17.6457 19 17.0925 18.8643 16.5528 18.5944C16.0588 18.3474 15.8586 17.7468 16.1055 17.2528C16.3525 16.7588 16.9532 16.5586 17.4472 16.8056C17.7074 16.9357 17.9542 17 18.3 17C19.3246 17 20 16.2739 20 15.5C20 14.7261 19.3246 14 18.3 14H17C16.4477 14 16 13.5523 16 13L16 12.9928V10Z", fill: "currentColor" })] });
  });
  a.displayName = "HeadingFiveIcon";
  let i = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M4 5C4.55228 5 5 5.44772 5 6V11H11V6C11 5.44772 11.4477 5 12 5C12.5523 5 13 5.44772 13 6V18C13 18.5523 12.5523 19 12 19C11.4477 19 11 18.5523 11 18V13H5V18C5 18.5523 4.55228 19 4 19C3.44772 19 3 18.5523 3 18V6C3 5.44772 3.44772 5 4 5Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M17 9C17.5523 9 18 9.44772 18 10V13H20V10C20 9.44772 20.4477 9 21 9C21.5523 9 22 9.44772 22 10V18C22 18.5523 21.5523 19 21 19C20.4477 19 20 18.5523 20 18V15H17C16.4477 15 16 14.5523 16 14V10C16 9.44772 16.4477 9 17 9Z", fill: "currentColor" })] });
  });
  i.displayName = "HeadingFourIcon";
  var o = n(64888);
  let s = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M5 6C5 5.44772 4.55228 5 4 5C3.44772 5 3 5.44772 3 6V18C3 18.5523 3.44772 19 4 19C4.55228 19 5 18.5523 5 18V13H11V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V6C13 5.44772 12.5523 5 12 5C11.4477 5 11 5.44772 11 6V11H5V6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M20.7071 9.29289C21.0976 9.68342 21.0976 10.3166 20.7071 10.7071C19.8392 11.575 19.2179 12.2949 18.7889 13.0073C18.8587 13.0025 18.929 13 19 13C20.6569 13 22 14.3431 22 16C22 17.6569 20.6569 19 19 19C17.3431 19 16 17.6569 16 16C16 14.6007 16.2837 13.4368 16.8676 12.3419C17.4384 11.2717 18.2728 10.3129 19.2929 9.29289C19.6834 8.90237 20.3166 8.90237 20.7071 9.29289ZM19 17C18.4477 17 18 16.5523 18 16C18 15.4477 18.4477 15 19 15C19.5523 15 20 15.4477 20 16C20 16.5523 19.5523 17 19 17Z", fill: "currentColor" })] });
  });
  s.displayName = "HeadingSixIcon";
  let c = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M4 5C4.55228 5 5 5.44772 5 6V11H11V6C11 5.44772 11.4477 5 12 5C12.5523 5 13 5.44772 13 6V18C13 18.5523 12.5523 19 12 19C11.4477 19 11 18.5523 11 18V13H5V18C5 18.5523 4.55228 19 4 19C3.44772 19 3 18.5523 3 18V6C3 5.44772 3.44772 5 4 5Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M19.4608 11.2169C19.1135 11.0531 18.5876 11.0204 18.0069 11.3619C17.5309 11.642 16.918 11.4831 16.638 11.007C16.358 10.531 16.5169 9.91809 16.9929 9.63807C18.1123 8.97962 19.3364 8.94691 20.314 9.40808C21.2839 9.86558 21.9999 10.818 21.9999 12C21.9999 12.7957 21.6838 13.5587 21.1212 14.1213C20.5586 14.6839 19.7956 15 18.9999 15C18.4476 15 17.9999 14.5523 17.9999 14C17.9999 13.4477 18.4476 13 18.9999 13C19.2651 13 19.5195 12.8947 19.707 12.7071C19.8946 12.5196 19.9999 12.2652 19.9999 12C19.9999 11.6821 19.8159 11.3844 19.4608 11.2169Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M18.0001 14C18.0001 13.4477 18.4478 13 19.0001 13C19.7957 13 20.5588 13.3161 21.1214 13.8787C21.684 14.4413 22.0001 15.2043 22.0001 16C22.0001 17.2853 21.2767 18.3971 20.1604 18.8994C19.0257 19.41 17.642 19.2315 16.4001 18.3C15.9582 17.9686 15.8687 17.3418 16.2001 16.9C16.5314 16.4582 17.1582 16.3686 17.6001 16.7C18.3581 17.2685 18.9744 17.24 19.3397 17.0756C19.7234 16.9029 20.0001 16.5147 20.0001 16C20.0001 15.7348 19.8947 15.4804 19.7072 15.2929C19.5196 15.1054 19.2653 15 19.0001 15C18.4478 15 18.0001 14.5523 18.0001 14Z", fill: "currentColor" })] });
  });
  c.displayName = "HeadingThreeIcon";
  let d = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M5 6C5 5.44772 4.55228 5 4 5C3.44772 5 3 5.44772 3 6V18C3 18.5523 3.44772 19 4 19C4.55228 19 5 18.5523 5 18V13H11V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V6C13 5.44772 12.5523 5 12 5C11.4477 5 11 5.44772 11 6V11H5V6Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M22.0001 12C22.0001 10.7611 21.1663 9.79297 20.0663 9.42632C18.9547 9.05578 17.6171 9.28724 16.4001 10.2C15.9582 10.5314 15.8687 11.1582 16.2001 11.6C16.5314 12.0418 17.1582 12.1314 17.6001 11.8C18.383 11.2128 19.0455 11.1942 19.4338 11.3237C19.8339 11.457 20.0001 11.7389 20.0001 12C20.0001 12.4839 19.8554 12.7379 19.6537 12.9481C19.4275 13.1837 19.1378 13.363 18.7055 13.6307C18.6313 13.6767 18.553 13.7252 18.4701 13.777C17.9572 14.0975 17.3128 14.5261 16.8163 15.2087C16.3007 15.9177 16.0001 16.8183 16.0001 18C16.0001 18.5523 16.4478 19 17.0001 19H21.0001C21.5523 19 22.0001 18.5523 22.0001 18C22.0001 17.4477 21.5523 17 21.0001 17H18.131C18.21 16.742 18.3176 16.5448 18.4338 16.385C18.6873 16.0364 19.0429 15.7775 19.5301 15.473C19.5898 15.4357 19.6536 15.3966 19.7205 15.3556C20.139 15.0992 20.6783 14.7687 21.0964 14.3332C21.6447 13.7621 22.0001 13.0161 22.0001 12Z", fill: "currentColor" })] });
  });
  d.displayName = "HeadingTwoIcon";
  var u = n(317), p = n(96610), m = n(30131);
  let h = { 1: o.W, 2: d, 3: c, 4: i, 5: a, 6: s }, g = { 1: "ctrl+alt+1", 2: "ctrl+alt+2", 3: "ctrl+alt+3", 4: "ctrl+alt+4", 5: "ctrl+alt+5", 6: "ctrl+alt+6" };
  function f(e2, t2) {
    let n2 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
    return !(!e2 || !e2.isEditable || !(0, p.HR)("heading", e2) || (0, p.ee)(e2, ["image"])) && (n2 ? !!(0, p.k)(e2, ["paragraph", "heading", "bulletList", "orderedList", "taskList", "blockquote", "codeBlock"]) && (t2 ? e2.can().setNode("heading", { level: t2 }) || e2.can().clearNodes() : e2.can().setNode("heading") || e2.can().clearNodes()) : t2 ? e2.can().setNode("heading", { level: t2 }) : e2.can().setNode("heading"));
  }
  function x(e2) {
    let { editor: t2, level: n2, hideWhenUnavailable: l2 = false, onToggled: a2 } = e2, { editor: i2 } = (0, u.l)(t2), [o2, s2] = (0, r.useState)(true), c2 = f(i2, n2), d2 = !!i2 && !!i2.isEditable && (Array.isArray(n2) ? n2.some((e3) => i2.isActive("heading", { level: e3 })) : n2 ? i2.isActive("heading", { level: n2 }) : i2.isActive("heading"));
    return (0, r.useEffect)(() => {
      if (!i2) return;
      let e3 = () => {
        s2((function(e4) {
          let { editor: t3, level: n3, hideWhenUnavailable: l3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, p.HR)("heading", t3) && (!l3 || !!t3.isActive("code") || (Array.isArray(n3) ? n3.some((e5) => f(t3, e5)) : f(t3, n3)));
        })({ editor: i2, level: n2, hideWhenUnavailable: l2 }));
      };
      return e3(), i2.on("selectionUpdate", e3), () => {
        i2.off("selectionUpdate", e3);
      };
    }, [i2, n2, l2]), { isVisible: o2, isActive: d2, handleToggle: (0, r.useCallback)(() => {
      if (!i2) return false;
      let e3 = (function(e4, t3) {
        if (!e4 || !e4.isEditable) return false;
        let n3 = Array.isArray(t3) ? t3 : [t3], l3 = n3.find((t4) => f(e4, t4));
        if (!l3) return false;
        try {
          var r2, a3, i3;
          let t4 = e4.view, o3 = t4.state, s3 = o3.tr;
          if (o3.selection.empty) {
            let n4 = null == (r2 = (0, p.po)({ editor: e4, node: o3.selection.$anchor.node(1) })) ? void 0 : r2.pos;
            if (!(0, p.u1)(n4)) return false;
            s3 = s3.setSelection(m.nh.create(o3.doc, n4)), t4.dispatch(s3), o3 = t4.state;
          }
          let c3 = o3.selection, d3 = e4.chain().focus();
          if (c3 instanceof m.nh) {
            let e5 = null == (a3 = c3.node.firstChild) ? void 0 : a3.firstChild, t5 = null == (i3 = c3.node.lastChild) ? void 0 : i3.lastChild, n4 = e5 ? c3.from + e5.nodeSize : c3.from + 1, l4 = t5 ? c3.to - t5.nodeSize : c3.to - 1, r3 = o3.doc.resolve(n4), s4 = o3.doc.resolve(l4);
            d3 = d3.setTextSelection(m.U3.between(r3, s4)).clearNodes();
          } else c3.empty || (d3 = d3.clearNodes());
          return (n3.some((t5) => e4.isActive("heading", { level: t5 })) ? d3.setNode("paragraph") : d3.setNode("heading", { level: l3 })).run(), e4.chain().focus().selectTextblockEnd().run(), true;
        } catch (e5) {
          return false;
        }
      })(i2, n2);
      return e3 && (null == a2 || a2()), e3;
    }, [i2, n2, a2]), canToggle: c2, label: "Heading ".concat(n2), shortcutKeys: g[n2], Icon: h[n2] };
  }
}, 14512: (e, t, n) => {
  "use strict";
  n.d(t, { K: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.7071 4.29289C12.3166 3.90237 11.6834 3.90237 11.2929 4.29289L4.29289 11.2929C3.90237 11.6834 3.90237 12.3166 4.29289 12.7071C4.68342 13.0976 5.31658 13.0976 5.70711 12.7071L11 7.41421V19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19V7.41421L18.2929 12.7071C18.6834 13.0976 19.3166 13.0976 19.7071 12.7071C20.0976 12.3166 20.0976 11.6834 19.7071 11.2929L12.7071 4.29289Z", fill: "currentColor" }) });
  });
  r.displayName = "ArrowUpIcon";
}, 14631: (e, t, n) => {
  "use strict";
  n.d(t, { Mj: () => c, hF: () => d, hh: () => s, ln: () => a, o9: () => i, sI: () => o });
  var l = n(96610), r = n(30131);
  function a(e2, t2) {
    return Array.from({ length: Math.ceil(e2.length / t2) }, (n2, l2) => e2.slice(l2 * t2, l2 * t2 + t2));
  }
  function i(e2, t2) {
    if (!e2) return null;
    let { state: n2 } = e2, { from: l2, to: r2, empty: a2, $from: i2 } = n2.selection;
    if (a2) {
      var o2;
      let e3 = i2.marks().find((e4) => e4.type.name === t2);
      return null != (o2 = null == e3 ? void 0 : e3.attrs) ? o2 : null;
    }
    let s2 = /* @__PURE__ */ new Set(), c2 = null;
    return n2.doc.nodesBetween(l2, r2, (e3) => {
      if (e3.isText) for (let n3 of e3.marks) n3.type.name !== t2 || s2.has(n3.type.name) || (s2.add(n3.type.name), c2 = n3.attrs);
    }), c2;
  }
  function o(e2) {
    let { state: t2, view: n2 } = e2, { selection: l2 } = t2;
    if (l2 instanceof r.nh) return n2.nodeDOM(l2.from);
    if (l2 instanceof r.U3) {
      let e3 = l2.$anchor;
      if (e3.depth >= 1) {
        let t3 = n2.nodeDOM(e3.before(1));
        if (t3 instanceof HTMLElement) return t3;
      }
    }
    if (l2 instanceof r.i5) {
      let e3 = n2.dom.firstElementChild;
      if (e3 instanceof HTMLElement) return e3;
    }
    return null;
  }
  function s(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    if (!e2) return null;
    let { state: n2 } = e2, { selection: a2 } = n2;
    if (a2 instanceof r.nh) {
      let e3 = a2.node, t3 = a2.from;
      if (e3 && (0, l.u1)(t3)) return { node: e3, pos: t3 };
    }
    if (a2.empty && !t2) return null;
    let i2 = a2.$anchor;
    return { node: i2.node(1), pos: i2.before(1) };
  }
  function c(e2) {
    if (!e2) return false;
    let { state: t2 } = e2, { selection: n2, doc: l2 } = t2;
    return !n2.empty && l2.textBetween(n2.from, n2.to, "\n", "\0").trim().length > 0;
  }
  function d(e2, t2) {
    if (!e2) return null;
    let n2 = e2.extensionManager.extensions.find((e3) => e3.name === t2);
    return n2 || (console.warn('Extension "'.concat(t2, '" not found in the editor schema. Ensure it is included in the editor configuration.')), null);
  }
}, 14665: (e, t, n) => {
  "use strict";
  n.d(t, { R: () => o });
  var l = n(68102), r = n(33802), a = n(98805), i = n.n(a);
  let o = l.YY.create({ name: r.A.CITATION_REFERENCE_PANEL, addOptions: () => ({ ydoc: null }), addStorage() {
    let { ydoc: e2 } = this.options, t2 = null == e2 ? void 0 : e2.getMap("citationStyle");
    return { citations: [], citationStyle: null == t2 ? void 0 : t2.get("style"), editor: {}, eventEmitter: new (i())() };
  }, addCommands() {
    var e2 = this;
    return { setCitationReferences: function(t2) {
      let n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
      return () => {
        if (e2.storage.citations = t2, t2.length > 0 || n2.length > 0) {
          var l2, r2;
          e2.storage.eventEmitter.emit("open", { citations: t2, notes: n2 }), null == (l2 = (r2 = e2.options).onRequestOpen) || l2.call(r2, { citations: t2, notes: n2 });
        } else e2.storage.eventEmitter.emit("close");
        return true;
      };
    }, setDocumentCitationStyle: (e3) => () => (this.storage.citationStyle = e3, this.storage.eventEmitter.emit("citationStyleUpdated", e3), true), closeCitationPanel: () => () => (this.storage.eventEmitter.emit("close"), true) };
  } });
}, 14858: (e, t, n) => {
  "use strict";
  n.d(t, { l: () => u });
  var l = n(53239), r = n(78773), a = n(84908), i = n(78370), o = n(29867), s = n(77205), c = n(57261);
  let d = "paperpal-library-id", u = function() {
    var e2;
    let t2 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0], { data: n2, isLoading: u2, isError: p } = (function() {
      let e3 = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0], { webApiClient: t3 } = (0, i.p)(), { isExtension: n3 } = (0, s.Gz)();
      return (0, r.useQuery)({ queryKey: ["library-id", n3], queryFn: async () => {
        if (n3) try {
          let e5 = await (0, c.c)().getItem(d);
          if (e5) return Number(e5);
        } catch (e5) {
        }
        let e4 = await t3.get("/api/v1/libraries/stats"), { data: l2 } = a.ek.parse(e4);
        if (n3) try {
          await (0, c.c)().setItem(d, String(l2.libraryId));
        } catch (e5) {
        }
        return l2.libraryId;
      }, enabled: e3, staleTime: 1 / 0, retry: 1, retryDelay: 2e3, refetchOnWindowFocus: false });
    })(t2), { data: m, isLoading: h, isError: g } = (0, o.L)(n2, t2), { mutateAsync: f, isLoading: x } = (function(e3) {
      let { webApiClient: t3 } = (0, i.p)(), n3 = (0, r.useQueryClient)();
      return (0, r.useMutation)({ mutationFn: async (n4) => {
        let l2 = await t3.post("/api/v1/libraries/".concat(e3, "/collections"), n4);
        return a.Rc.parse(l2);
      }, onSuccess: (t4, l2) => {
        n3.setQueryData([o.H, e3], (e4) => e4 ? { ...e4, data: (function e5(t5, n4, l3) {
          return null === l3 ? t5.some((e6) => e6.id === n4.id) ? t5 : [...t5, n4] : t5.map((t6) => {
            var r2, a2;
            if (t6.id === l3) {
              let e6 = null != (a2 = t6.children) ? a2 : [];
              return e6.some((e7) => e7.id === n4.id) ? t6 : { ...t6, children: [...e6, n4] };
            }
            return (null == (r2 = t6.children) ? void 0 : r2.length) ? { ...t6, children: e5(t6.children, n4, l3) } : t6;
          });
        })(e4.data, t4.data, l2.parentId) } : e4), n3.invalidateQueries([o.H]);
      } });
    })(n2);
    return { libraryId: n2, collections: null != (e2 = null == m ? void 0 : m.data) ? e2 : [], isCollectionsLoading: h && !p, isLibraryIdLoading: u2, isError: p || g, createCollection: (0, l.useCallback)(async (e3, t3) => await f({ name: e3, parentId: t3 }), [f]), isCreatingCollection: x };
  };
}, 15406: (e, t, n) => {
  "use strict";
  n.d(t, { Hk: () => v });
  var l = n(80263), r = n(25923), a = n(72616), i = n(54078), o = n(73231), s = n(72862), c = n(1214), d = n(80866), u = n(99280), p = n(80843), m = n(63159), h = n(32794), g = n(317), f = n(53239);
  let x = (e2) => {
    let { color: t2 } = e2, { addRecentColor: n2 } = (0, h.ZZ)(), { isActive: r2, handleColorText: a2, label: s2 } = (0, m.y6)({ label: t2.label, textColor: t2.value, onApplied: (e3) => {
      let { color: t3, label: l2 } = e3;
      return n2({ type: "text", label: l2, value: t3 });
    } });
    return (0, l.jsxs)(c.Dr, { render: (0, l.jsx)(o.$n, { "data-style": "ghost", "data-active-state": r2 ? "on" : "off" }), onClick: a2, children: [(0, l.jsx)("span", { className: "tiptap-button-color-text", style: { color: t2.value }, children: (0, l.jsx)(i.j, { className: "tiptap-button-icon", style: { color: t2.value, flexGrow: 1 } }) }), (0, l.jsx)("span", { className: "tiptap-button-text", children: s2 })] });
  }, C = (e2) => {
    let { color: t2 } = e2, { addRecentColor: n2 } = (0, h.ZZ)(), { isActive: r2, handleColorHighlight: a2, label: i2 } = (0, p.Ji)({ label: t2.label, highlightColor: t2.value, mode: "node", onApplied: (e3) => {
      let { color: t3, label: l2 } = e3;
      return n2({ type: "highlight", label: l2, value: t3 });
    } });
    return (0, l.jsxs)(c.Dr, { render: (0, l.jsx)(o.$n, { "data-style": "ghost", "data-active-state": r2 ? "on" : "off" }), onClick: a2, children: [(0, l.jsx)("span", { className: "tiptap-button-highlight", style: { "--highlight-color": t2.value } }), (0, l.jsx)("span", { className: "tiptap-button-text", children: i2 })] });
  }, b = (e2) => {
    let { colorObj: t2 } = e2, n2 = "text" === t2.type ? m.VF : p.um, r2 = (0, h.gb)(t2.value, n2), a2 = "text" === t2.type ? x : C;
    return (0, l.jsx)(a2, { color: r2 });
  }, v = (e2) => {
    let { editor: t2, trigger: n2, label: i2 = "Color", placement: v2 = "right" } = e2, [w, y] = (0, f.useState)(false), { editor: j } = (0, g.l)(t2), { recentColors: I, isInitialized: N } = (0, h.ZZ)(), k = !!(null == j ? void 0 : j.can().setMark("textStyle")) || !!(null == j ? void 0 : j.can().setMark("highlight")) || !!(null == j ? void 0 : j.can().toggleNodeBackgroundColor("yellow"));
    if (!j || !k) return null;
    let R = (0, l.jsx)(c.Dr, { onMouseEnter: () => y(true), onMouseLeave: () => y(false), render: (0, l.jsx)(c.IU, { render: (0, l.jsxs)(o.$n, { "data-style": "ghost", children: [(0, l.jsx)(a.M, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: i2 }), (0, l.jsx)(u.h, {}), (0, l.jsx)(r.v, { className: "tiptap-button-icon" })] }) }) });
    return (0, l.jsx)(c.W1, { open: w, placement: v2, trigger: n2 || R, onOpenChange: y, children: (0, l.jsx)(c.rm, { onMouseLeave: () => y(false), className: "max-h-[200px] overflow-auto", children: (0, l.jsxs)(s.ex, { children: [N && I.length > 0 && (0, l.jsxs)(c.rX, { children: [(0, l.jsx)(c.N0, { children: "Recent colors" }), I.map((e3) => (0, l.jsx)(b, { colorObj: e3 }, e3.value)), (0, l.jsx)(d.w, { orientation: "horizontal" })] }), (0, l.jsxs)(c.rX, { children: [(0, l.jsx)(c.N0, { children: "Text color" }), m.VF.map((e3) => (0, l.jsx)(x, { color: e3 }, e3.value))] }), (0, l.jsx)(d.w, { orientation: "horizontal" }), (0, l.jsxs)(c.rX, { children: [(0, l.jsx)(c.N0, { children: "Background color" }), p.um.map((e3) => (0, l.jsx)(C, { color: e3 }, e3.value))] })] }) }) });
  };
}, 15679: (e, t, n) => {
  "use strict";
  n.d(t, { r: () => a });
  var l = n(53239);
  let r = (e2, t2) => {
    "function" == typeof e2 ? e2(t2) : e2 && "object" == typeof e2 && "current" in e2 && (e2.current = t2);
  }, a = (e2, t2) => {
    let n2 = (0, l.useRef)(null);
    return (0, l.useCallback)((l2) => {
      e2 && "current" in e2 && (e2.current = l2), n2.current && r(n2.current, null), n2.current = t2, t2 && r(t2, l2);
    }, [e2, t2]);
  };
}, 15692: () => {
}, 16071: () => {
}, 16166: (e, t, n) => {
  "use strict";
  n.d(t, { m: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M12 2C12.5523 2 13 2.44772 13 3V14.5858L17.2929 10.2929C17.6834 9.90237 18.3166 9.90237 18.7071 10.2929C19.0976 10.6834 19.0976 11.3166 18.7071 11.7071L12.7071 17.7071C12.3166 18.0976 11.6834 18.0976 11.2929 17.7071L5.29289 11.7071C4.90237 11.3166 4.90237 10.6834 5.29289 10.2929C5.68342 9.90237 6.31658 9.90237 6.70711 10.2929L11 14.5858V3C11 2.44772 11.4477 2 12 2Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M5 20C4.44772 20 4 20.4477 4 21C4 21.5523 4.44772 22 5 22H19C19.5523 22 20 21.5523 20 21C20 20.4477 19.5523 20 19 20H5Z", fill: "currentColor" })] });
  });
  r.displayName = "ArrowDownToLineIcon";
}, 16317: (e, t, n) => {
  "use strict";
  n.d(t, { l: () => g });
  var l = n(80263), r = n(11546), a = n(73231), i = n(95761), o = n(1241), s = n(317), c = n(96610), d = n(53239), u = n(34556);
  let p = "mod+/";
  function m(e2, t2, n2) {
    if (!e2 || !e2.isEditable || (0, c.ee)(e2, ["image"])) return false;
    if (t2 || (0, c.u1)(n2)) {
      if ((0, c.u1)(n2) && n2 >= 0) return true;
      if (t2) return null !== (0, c.po)({ editor: e2, node: t2 });
    }
    return true;
  }
  function h(e2) {
    let { shortcutKeys: t2 = p } = e2;
    return (0, l.jsx)(r.E, { children: (0, c.wi)({ shortcutKeys: t2 }) });
  }
  let g = (0, d.forwardRef)((e2, t2) => {
    let { editor: n2, node: r2, nodePos: g2, text: f, trigger: x = "/", hideWhenUnavailable: C = false, onTriggered: b, showShortcut: v = false, onClick: w, children: y, ...j } = e2, { editor: I } = (0, s.l)(n2), { isVisible: N, canInsert: k, handleSlashCommand: R, label: E, shortcutKeys: S, Icon: M } = (function(e3) {
      let { editor: t3, node: n3, nodePos: l2, trigger: r3 = "/", hideWhenUnavailable: a2 = false, onTriggered: h2 } = e3 || {}, { editor: g3 } = (0, s.l)(t3), f2 = (0, o.D)(), [x2, C2] = (0, d.useState)(true), b2 = m(g3, n3, l2);
      (0, d.useEffect)(() => {
        if (!g3) return;
        let e4 = () => {
          C2((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4, node: l3, nodePos: r4 } = e5;
            return !!t4 && !!t4.isEditable && (!n4 || !!t4.isActive("code") || m(t4, l3, r4));
          })({ editor: g3, hideWhenUnavailable: a2, node: n3, nodePos: l2 }));
        };
        return e4(), g3.on("selectionUpdate", e4), () => {
          g3.off("selectionUpdate", e4);
        };
      }, [g3, a2, n3, l2]);
      let v2 = (0, d.useCallback)(() => {
        if (!g3) return false;
        let e4 = (function(e5) {
          let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "/", n4 = arguments.length > 2 ? arguments[2] : void 0, l3 = arguments.length > 3 ? arguments[3] : void 0;
          if (!e5 || !e5.isEditable || !m(e5, n4, l3)) return false;
          try {
            if (null != n4 || (0, c.u1)(l3)) {
              let r5 = (0, c.po)({ editor: e5, node: n4 || void 0, nodePos: l3 || void 0 });
              if (!r5) return false;
              let a4 = "paragraph" === r5.node.type.name && 0 === r5.node.content.size, i3 = a4 ? r5.pos : r5.pos + r5.node.nodeSize;
              e5.view.dispatch(e5.view.state.tr.scrollIntoView().insertText(t4, i3, i3));
              let o3 = t4.length + 1, s3 = a4 ? r5.pos + o3 : r5.pos + r5.node.nodeSize + o3;
              return e5.commands.focus(s3), true;
            }
            let { $from: r4 } = e5.state.selection, a3 = r4.node(), i2 = 0 === a3.textContent.length, o2 = 0 === r4.parentOffset, s2 = 0 === r4.depth;
            if (!i2 || !o2) {
              let n5 = s2 ? e5.state.doc.content.size : r4.after();
              return e5.chain().insertContentAt(n5, { type: "paragraph", content: [{ type: "text", text: t4 }] }).focus().run();
            }
            return e5.chain().insertContent({ type: "text", text: t4 }).focus().run();
          } catch (e6) {
            return false;
          }
        })(g3, r3, n3, l2);
        return e4 && (null == h2 || h2(r3)), e4;
      }, [g3, r3, n3, l2, h2]);
      return (0, u.vC)(p, (e4) => {
        e4.preventDefault(), v2();
      }, { enabled: x2 && b2, enableOnContentEditable: !f2, enableOnFormTags: true }, [x2, b2, v2]), { isVisible: x2, handleSlashCommand: v2, canInsert: b2, label: "Insert block", shortcutKeys: p, trigger: r3, Icon: i.uI };
    })({ editor: I, node: r2, nodePos: g2, trigger: x, hideWhenUnavailable: C, onTriggered: b }), L = (0, d.useCallback)((e3) => {
      null == w || w(e3), e3.defaultPrevented || R();
    }, [R, w]);
    return N ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", role: "button", tabIndex: -1, disabled: !k, "data-disabled": !k, "aria-label": E, tooltip: E, onClick: L, ...j, ref: t2, children: null != y ? y : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(M, { className: "tiptap-button-icon" }), f && (0, l.jsx)("span", { className: "tiptap-button-text", children: f }), v && (0, l.jsx)(h, { shortcutKeys: S })] }) }) : null;
  });
  g.displayName = "SlashCommandTriggerButton";
}, 16342: (e, t, n) => {
  "use strict";
  n.d(t, { S: () => g });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5 4C4.44772 4 4 4.44772 4 5V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V5C20 4.44772 19.5523 4 19 4H5ZM2 5C2 3.34315 3.34315 2 5 2H19C20.6569 2 22 3.34315 22 5V19C22 20.6569 20.6569 22 19 22H5C3.34315 22 2 20.6569 2 19V5ZM15.7071 8.29289C16.0976 8.68342 16.0976 9.31658 15.7071 9.70711L13.4142 12L15.7071 14.2929C16.0976 14.6834 16.0976 15.3166 15.7071 15.7071C15.3166 16.0976 14.6834 16.0976 14.2929 15.7071L12 13.4142L9.70711 15.7071C9.31658 16.0976 8.68342 16.0976 8.29289 15.7071C7.90237 15.3166 7.90237 14.6834 8.29289 14.2929L10.5858 12L8.29289 9.70711C7.90237 9.31658 7.90237 8.68342 8.29289 8.29289C8.68342 7.90237 9.31658 7.90237 9.70711 8.29289L12 10.5858L14.2929 8.29289C14.6834 7.90237 15.3166 7.90237 15.7071 8.29289Z", fill: "currentColor" }) });
  });
  a.displayName = "SquareXIcon";
  var i = n(52394), o = n(317), s = n(96610), c = n(72904);
  let d = ["table"], u = { row: "Clear row contents", column: "Clear column contents" }, p = { backgroundColor: null, nodeVerticalAlign: null, nodeTextAlign: null };
  function m(e2) {
    try {
      return (0, i.i4)(p)(e2.state, e2.view.dispatch);
    } catch (e3) {
      return console.error("Error resetting cell attributes:", e3), false;
    }
  }
  function h(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2 } = e2;
    if (!t2 || !t2.isEditable || !(0, s.xU)(t2, d)) return false;
    try {
      if (!(0, i.VI)(t2, r2)) return false;
      let e3 = (0, i.JC)(t2, n2, l2, r2);
      if (e3) {
        let n3 = (0, i.ZZ)(t2, e3.index, e3.orientation, r2);
        if (0 === n3.cells.length) return false;
        return n3.cells.some((e4) => e4.node && !(0, i.Ol)(e4.node));
      }
      {
        let { selection: e4 } = t2.state;
        if (e4 instanceof c.rn) {
          let t3 = false;
          return e4.forEachCell((e5) => {
            (0, i.Ol)(e5) || (t3 = true);
          }), t3;
        }
        let { $anchor: n3 } = e4, l3 = (0, c.KW)(n3);
        if (!l3) return false;
        let r3 = t2.state.doc.nodeAt(l3.pos);
        return !!r3 && !(0, i.Ol)(r3);
      }
    } catch (e3) {
      return false;
    }
  }
  function g() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { editor: t2, index: n2, orientation: l2, tablePos: g2, hideWhenUnavailable: f = false, resetAttrs: x = false, onCleared: C } = e2, { editor: b } = (0, o.l)(t2), v = (0, i.JC)(b, n2, l2, g2), w = (function(e3) {
      let { editor: t3, index: n3, orientation: l3, tablePos: r2, hideWhenUnavailable: a2 } = e3;
      if (!t3 || !t3.isEditable || !(0, s.xU)(t3, d) || !(0, i.VI)(t3, r2)) return false;
      let o2 = (0, i.JC)(t3, n3, l3, r2), { selection: u2 } = t3.state, p2 = u2 instanceof c.rn || (0, c.KW)(u2.$anchor);
      return (!!o2 || !!p2) && (!a2 || h({ editor: t3, index: n3, orientation: l3, tablePos: r2 }));
    })({ editor: b, index: n2, orientation: l2, tablePos: g2, hideWhenUnavailable: f }), y = h({ editor: b, index: n2, orientation: l2, tablePos: g2 }), j = (0, r.useCallback)(() => {
      let e3 = (function(e4) {
        let { editor: t3, index: n3, orientation: l3, tablePos: r2, resetAttrs: a2 = false } = e4;
        if (!h({ editor: t3, index: n3, orientation: l3, tablePos: r2 }) || !t3) return false;
        try {
          let e5 = (0, i.JC)(t3, n3, l3, r2);
          if (e5) return (function(e6) {
            let { editor: t4, index: n4, orientation: l4, tablePos: r3, resetAttrs: a3 = false } = e6;
            try {
              let { state: e7, view: o2 } = t4, s2 = e7.tr, c2 = (0, i.ZZ)(t4, n4, l4, r3);
              if (0 === c2.cells.length) return false;
              if ([...c2.cells].reverse().forEach((e8) => {
                if (e8.node && !(0, i.Ol)(e8.node)) {
                  let t5 = e8.pos + 1, n5 = e8.pos + e8.node.nodeSize - 1;
                  t5 < n5 && s2.delete(t5, n5), a3 && s2.setNodeMarkup(e8.pos, null, { ...e8.node.attrs, ...p });
                }
              }), s2.docChanged) return o2.dispatch(s2), true;
              return false;
            } catch (e7) {
              return console.error("Error clearing ".concat(l4, " content:"), e7), false;
            }
          })({ editor: t3, index: e5.index, orientation: e5.orientation, resetAttrs: a2, tablePos: r2 });
          return (function(e6) {
            let t4 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              let { selection: n4 } = e6.state;
              if (n4 instanceof c.rn) return t4 && m(e6), (0, c.MT)(e6.state, e6.view.dispatch), true;
              let { $anchor: l4 } = n4, r3 = (0, c.KW)(l4);
              if (!r3) return false;
              let a3 = e6.state.doc.nodeAt(r3.pos);
              if (!a3) return false;
              let i2 = r3.pos + 1, o2 = r3.pos + a3.nodeSize - 1;
              if (i2 >= o2) return false;
              return t4 && m(e6), e6.view.dispatch(e6.state.tr.delete(i2, o2)), true;
            } catch (e7) {
              return console.error("Error clearing selected cells:", e7), false;
            }
          })(t3, a2);
        } catch (e5) {
          return console.error("Error clearing table content:", e5), false;
        }
      })({ editor: b, index: n2, orientation: l2, tablePos: g2, resetAttrs: x });
      return e3 && (null == C || C()), e3;
    }, [b, n2, l2, g2, x, C]);
    return { isVisible: w, canClearRowColumnContent: y, handleClear: j, label: (0, r.useMemo)(() => v ? u[v.orientation] : "Clear contents", [v]), Icon: a };
  }
}, 17188: (e, t, n) => {
  "use strict";
  n.d(t, { m: () => d });
  var l = n(78773), r = n(54833), a = n(79671), i = n(53239), o = n(11445), s = n(78370);
  let c = o.z.object({ papers: o.z.array(r.qP.transform((e2) => ({ ...e2, source: "SEARCH" }))), cslJsonMap: a.$s.optional(), styleId: o.z.number().optional(), totalPapers: o.z.number().optional() }), d = function(e2, t2, n2, r2) {
    var a2, o2, d2, u, p, m, h;
    let g = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 10, { webApiClient: f } = (0, s.p)(), x = async (e3) => {
      let { page: t3, pageSize: n3, sessionId: l2, searchTerm: r3, sortBy: a3, citationInfo: i2, webApiClient: o3 } = e3, s2 = "/api/v3/citation/find-paper?" + "searchTerm=".concat(encodeURIComponent(r3), "&sessionId=").concat(l2) + "".concat(a3 ? "&sortBy=".concat(a3) : "") + "".concat(i2 ? "&citationInfo=".concat(i2) : "") + "&offset=".concat(t3, "&size=").concat(n3), d3 = await o3.get(s2);
      return c.parse(d3);
    }, C = async (l2) => {
      let { pageParam: a3 = 0 } = l2;
      return x({ page: a3, pageSize: g, sessionId: e2, searchTerm: t2, sortBy: n2, citationInfo: r2, webApiClient: f });
    }, b = (0, l.useInfiniteQuery)({ queryKey: ["doi-title-search", t2, e2, n2, r2, g], queryFn: C, enabled: ((null == t2 ? void 0 : t2.length) || 0) > 0, refetchOnWindowFocus: false, refetchOnMount: false, retry: false, getNextPageParam: (e3, t3) => {
      let n3 = e3.totalPapers && e3.totalPapers > 200 ? 200 : e3.totalPapers, l2 = t3.length * g;
      return l2 < (null != n3 ? n3 : 0) ? l2 : void 0;
    } });
    (0, i.useEffect)(() => {
      if (b.error) {
        let e3 = r2 ? "Select and cite error: " : "";
        console.error("".concat(e3, "Error while fetching searched papers"), JSON.stringify(b.error));
      }
    }, [b.error]);
    let v = null != (p = null == (a2 = b.data) ? void 0 : a2.pages.reduce((e3, t3) => {
      var n3;
      return { ...e3, ...null != (n3 = t3.cslJsonMap) ? n3 : {} };
    }, {})) ? p : {};
    return { ...b, papers: null != (m = null == (o2 = b.data) ? void 0 : o2.pages.flatMap((e3) => e3.papers)) ? m : [], cslJsonMap: v, styleId: null != (h = null == (u = b.data) || null == (d2 = u.pages[0]) ? void 0 : d2.styleId) ? h : -1 };
  };
}, 17450: (e, t, n) => {
  "use strict";
  n.d(t, { k: () => e7 });
  var l = n(80263), r = n(44020), a = n(82524), i = n(317), o = n(34333), s = n(30131), c = n(78538), d = n(53239), u = n(1405);
  let p = (e3) => {
    var t2, n2, p2, m2;
    let { editor: h2, floatingOptions: g2, selector: f2 = "tiptap-suggestion-menu", children: x2, maxHeight: C2 = 384, pluginKey: b2 = c.X3, openFromCTA: v2 = false, setOpenFromCTA: w2, ...y2 } = e3, { editor: j2 } = (0, i.l)(h2), { isCiteMenuOpen: I2 } = (0, o.W)(j2), [N2, k2] = (0, d.useState)(false), [R2, E2] = (0, d.useState)(), [S2, M2] = (0, d.useState)(null), L2 = (0, d.useRef)(y2);
    (0, d.useEffect)(() => {
      L2.current = y2;
    }, [y2]);
    let A2 = (0, d.useCallback)(() => {
      k2(false), null == w2 || w2(false), E2(void 0);
    }, [w2]), H2 = (0, d.useCallback)(() => {
      setTimeout(() => {
        let e6 = document.querySelector(".tiptap-suggestion-menu");
        e6 && e6.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }, 50);
    }, []), T2 = (0, d.useCallback)(() => {
      if (!j2) return;
      let { state: e6, view: t3 } = j2, { from: n3 } = e6.selection, l2 = t3.domAtPos(n3).node;
      l2.nodeType === Node.TEXT_NODE && (l2 = l2.parentElement || l2), M2(l2), setTimeout(() => {
        k2(true), H2(), null == j2 || j2.commands.hideCiteMenu();
      }, 0);
    }, [j2]);
    return ((0, d.useEffect)(() => {
      (v2 || I2) && (E2(v2 ? "suggestion" : "search"), T2());
    }, [v2, I2, T2]), (0, d.useEffect)(() => {
      if (!N2 || !j2) return;
      let e6 = (e8) => {
        let t4 = e8.target;
        (null == t4 || !t4.closest(".tiptap-card")) && (null != t4 && t4.closest("[data-tiptap-cite-portal]") || A2());
      }, t3 = j2.view.dom;
      return t3.addEventListener("keydown", e6), document.addEventListener("mousedown", e6), () => {
        t3.removeEventListener("keydown", e6), document.removeEventListener("mousedown", e6);
      };
    }, [N2, j2]), (0, d.useEffect)(() => {
      if (!j2 || j2.isDestroyed) return;
      j2.state.plugins.find((e8) => e8.spec.key === b2) && j2.unregisterPlugin(b2);
      let e6 = (0, c.V0)({ pluginKey: b2 instanceof s.hs ? b2 : new s.hs(b2), editor: j2, allow(e8) {
        let t3 = j2.state.doc.resolve(e8.range.from);
        for (let e9 = t3.depth; e9 > 0; e9--) if ("image" === t3.node(e9).type.name) return false;
        return true;
      }, command(e8) {
        var t3, n3;
        let { editor: l2, range: r2, props: i2 } = e8;
        if (!r2) return;
        let { view: o2, state: s2 } = l2, { selection: c2 } = s2;
        if (!l2.extensionManager.extensions.some((e9) => {
          var t4, n4;
          return "mention" === e9.name && (null == (n4 = e9.options) || null == (t4 = n4.suggestion) ? void 0 : t4.char) === L2.current.char;
        })) {
          let e9 = c2.$from.pos, t4 = null == (n3 = c2.$head) ? void 0 : n3.nodeBefore, l3 = t4 ? (0, a.K)(e9, t4, L2.current.char) : c2.$from.start(), r3 = s2.tr.deleteRange(l3, e9);
          o2.dispatch(r3);
        }
        let d2 = o2.state.selection.$to.nodeAfter, u2 = null == d2 || null == (t3 = d2.text) ? void 0 : t3.startsWith(" "), p3 = { ...r2 };
        u2 && (p3.to += 1), i2.onSelect({ editor: l2, range: p3, context: i2.context });
      }, render: () => ({ onStart: (e8) => {
        let { from: t3, to: n3 } = e8.range;
        if ("@" === e8.editor.state.doc.textBetween(t3, n3, "")) {
          E2(void 0), k2(true), H2();
          return;
        }
      }, onUpdate: (e8) => {
        var t3;
        M2(null != (t3 = e8.decorationNode) ? t3 : null);
      }, onKeyDown: (e8) => "Escape" === e8.event.key && (A2(), true), onExit: () => {
        M2(null);
      } }), ...L2.current });
      return j2.registerPlugin(e6), () => {
        j2.isDestroyed || j2.unregisterPlugin(b2);
      };
    }, [j2, b2, A2]), j2) ? (0, l.jsx)(u.L, { "data-selector": f2, className: "tiptap-suggestion-menu overflow-hidden", shouldShow: N2, referenceElement: S2, floatingOptions: { placement: "bottom", middleware: [(0, r.cY)(8), (0, r.BN)({ padding: 12, boundary: null != (n2 = null != (t2 = j2.view.dom.closest("[data-editor-container]")) ? t2 : j2.view.dom.parentElement) ? n2 : "clippingAncestors" }), (0, r.Ej)({ boundary: null != (m2 = null != (p2 = j2.view.dom.closest("[data-editor-container]")) ? p2 : j2.view.dom.parentElement) ? m2 : "clippingAncestors", apply(e6) {
      let { availableHeight: t3, availableWidth: n3, elements: l2 } = e6;
      l2.floating && (l2.floating.style.setProperty("--suggestion-menu-max-height", "".concat(Math.min(C2, t3), "px")), l2.floating.style.setProperty("--suggestion-menu-max-width", "".concat(n3, "px")));
    } })], onOpenChange(e6) {
      e6 || (k2(false), null == w2 || w2(false));
    }, ...g2 }, children: x2({ editor: j2, openFromCTA: R2 }) }) : null;
  };
  var m = n(36120), h = n(73231), g = n(27232), f = n(14858), x = n(80208), C = n(96393), b = n(42984), v = n(38688), w = (function(e3) {
    return e3.SUGGESTIONS = "Suggestions", e3.LIBRARY = "Library", e3.SEARCH_PAPERS = "Search Papers", e3;
  })({}), y = n(53698), j = n(31461), I = n(77651), N = n(7604);
  let k = (e3) => {
    let { setSearchTerm: t2, searchTerm: n2, activeTab: r2 } = e3, a2 = (0, N.mN)({}), { setCitationEditorOverlay: i2 } = (0, x.h)(), { register: o2, handleSubmit: s2, reset: c2, control: u2 } = a2, p2 = (0, N.FH)({ control: u2, name: "searchSuggestion" });
    (0, d.useEffect)(() => {
      c2({ searchSuggestion: n2 });
    }, [n2, c2]);
    let m2 = async () => {
      s2(async (e6) => {
        t2(e6.searchSuggestion);
      })();
    };
    (0, d.useEffect)(() => {
      (null == p2 ? void 0 : p2.length) === 0 && t2(p2);
    }, [p2, t2]);
    let g2 = "absolute  min-h-[26px] !h-[26px]  !min-w-[26px] bottom-1 right-[4px] border-none font-medium mx-1 text-gray-6 bg-gray-2 font-sans px-0.5 py-0.5 rounded hover:!bg-gray-3 hover:!text-gray-7 ".concat((null == p2 ? void 0 : p2.length) > 0 ? "!bg-blue-9 !text-gray-1 hover:!bg-blue-10" : ""), f2 = r2 === w.LIBRARY ? "Search your library" : "Enter keywords, title, or a DOI";
    return (0, l.jsx)("div", { className: "flex", children: (0, l.jsxs)("form", { className: "relative mx-2 flex-1", onSubmit: (e6) => {
      e6.preventDefault(), m2();
    }, children: [(0, l.jsx)(y.p, { placeholder: f2, id: "searchSuggestion", "data-test-id": "searchSuggestion", className: "w-full !h-[35px] py-4 pl-8 pr-12 text-sm focus:ring-0 border border-solid border-gray-7 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-9", ...o2("searchSuggestion", { required: { value: true, message: "This is a required field." } }), style: { paddingLeft: "25px" }, autoComplete: "off" }), r2 === w.LIBRARY ? (0, l.jsx)(h.$n, { type: "button", id: "add-citation", className: "absolute bottom-1 !min-h-[24px] !h-[24px] !min-w-[24px] right-[4px] !border-none !font-medium !mx-1 !text-gray-6 !bg-gray-2 !font-sans !px-0.5 !py-0.5 !rounded hover:!bg-gray-3 hover:!text-gray-7", onClick: () => i2({ mode: "csl-add" }), "data-testid": "add-citation", children: (0, l.jsx)(j.X, { width: 18, height: 18 }) }) : (0, l.jsx)(h.$n, { id: "submit", className: g2, onClick: m2, "data-testid": "submit", children: (0, l.jsx)(I.I, { name: "arrowDownLeft", variant: "regular" }) }), (0, l.jsx)("div", { className: "!absolute !flex !items-center !justify-center !top-[1px] !left-0 !text-gray-11 !h-8 !w-8", children: (0, l.jsx)(I.I, { name: "magnifyingGlass", variant: "regular", height: 12, width: 12 }) })] }) });
  };
  var R = n(30964), E = n(54849), S = n(11421), M = n(66381);
  let L = (e3) => {
    let { requestId: t2, submissionId: n2 } = e3, { onComment: r2, onDislike: a2, onLike: i2, showFeedback: o2 } = (function(e6, t3) {
      let [n3, l2] = (0, d.useState)(true), { likeOutput: r3, dislikeOutput: a3, commentOnOutput: i3 } = (0, E.j)(), o3 = (0, d.useCallback)(async () => {
        r3(S.f.GENAI, { feature: M.A9.Enum.CITE_ON_HIGHLIGHT, rating: 0, requestId: e6, submissionId: t3 });
      }, [r3, e6, t3]);
      return { onLike: o3, onDislike: (0, d.useCallback)(async () => {
        a3(S.f.GENAI, { feature: M.A9.Enum.CITE_ON_HIGHLIGHT, rating: 10, requestId: e6, submissionId: t3 });
      }, [a3, e6, t3]), onComment: (0, d.useCallback)(async (n4) => {
        let { comment: r4, like: a4 } = n4;
        i3({ apiparam: S.f.GENAI, feedback: r4, isLike: a4, params: { feature: M.A9.Enum.CITE_ON_HIGHLIGHT, requestId: e6, rating: 10 * !!a4, submissionId: t3 } }), l2(false);
      }, [i3, e6, t3]), showFeedback: n3 };
    })(t2, n2);
    return o2 ? (0, l.jsxs)("div", { className: "flex justify-center bg-gray-2 items-center gap-4 rounded-b-[5px]", children: [(0, l.jsx)("p", { className: "text-gray-11 font-medium text-sm/[16px]", children: "Tell us about your experience" }), (0, l.jsx)(R.G, { onLike: i2, onDislike: a2, onComment: r2, buttonContainerStyle: { backgroundColor: "transparent !important" } })] }) : null;
  };
  var A = n(20417);
  let H = (e3) => {
    let { refetchCountry: t2, isFetching: n2 } = e3, { t: r2 } = (0, A.B)("tip-tap-web-editor-v3");
    return (0, l.jsxs)("div", { className: "flex flex-col justify-center items-center w-full h-full py-8 px-4 gap-4 text-center", children: [(0, l.jsx)("p", { className: "font-semibold text-sm text-blue-12", children: r2("empty_china_view_message", "This feature is currently unavailable in your region due to local regulations.") }), t2 && (0, l.jsx)(h.$n, { onClick: t2, disabled: n2, className: "!px-10 !text-sm", children: n2 ? "".concat(r2("empty_china_view_retry_cta", "Retry"), "...") : r2("empty_china_view_retry_cta", "Retry") })] });
  };
  var T = n(89301);
  let Z = { noSuggestions: "No suggestions found", noPaperFound: "No Papers Found. Try again.", findInPaper: "Search specific papers to cite." }, V = [w.SUGGESTIONS, w.LIBRARY, w.SEARCH_PAPERS];
  var B = n(50309), G = n(17188);
  let W = (e3) => {
    let { message: t2, url: n2 } = e3;
    return (0, l.jsxs)("div", { className: "flex flex-col justify-center items-center w-full h-full pb-8", children: [(0, l.jsx)("img", { src: null != n2 ? n2 : "https://cdn.paperpal.com/assets/images/features/edit-empty-illustration.webp", alt: "Word count exceeded" }), (0, l.jsx)("p", { className: "font-semibold text-center text-sm text-blue-11 mt-4", children: t2 })] });
  };
  var F = n(43401), O = n(71006), P = n(80649), D = n(57653), X = n(10718), _ = n(78407), U = n(82142), Y = n(2575), z = n(23013), J = n(58972), $ = n(42955), q = n(90448), K = n(3865), Q = n(8787), ee = n(31259), et = n(77205), en = n(40744), el = n(33802), er = n(20812), ea = n(13645), ei = n(59532), eo = n(31951), es = n(32245), ec = n(894), ed = n(93873), eu = n(66138);
  let ep = function() {
    let { selectedCollection: e3, libraryId: t2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { showToast: n2 } = (0, _._)(), { mutateAsync: r2 } = (0, ed.O)(), { moveRemoveCollectionsFromItem: a2 } = (0, eu.v)(t2);
    return { removeFromLibrary: (0, d.useCallback)(async (i2, o2) => {
      try {
        let i3 = (null == e3 ? void 0 : e3.locked) === true, s2 = "https://edit.paperpal.com", c2 = s2 ? "".concat(s2, "/library") : "/library";
        if (void 0 === o2 || void 0 === t2) return void n2({ color: "danger", title: "Unable to remove this item. Please try again." });
        if (i3) await r2({ libraryId: t2, itemIds: [o2] }), n2({ color: "success", title: (0, l.jsxs)("span", { children: ["Reference moved to", " ", (0, l.jsx)("a", { href: c2, target: "_blank", rel: "noopener noreferrer", style: { color: "inherit", textDecoration: "underline", cursor: "pointer" }, children: "Trash" }), "."] }) });
        else {
          if (!e3) return;
          await a2({ itemIds: [o2], removeToCollectionIds: [e3.id], addToCollectionIds: [] }), n2({ color: "success", title: (0, l.jsxs)("span", { children: ["Removed from ", e3.name, ". Available in", " ", (0, l.jsx)("a", { href: c2, target: "_blank", rel: "noopener noreferrer", style: { color: "inherit", textDecoration: "underline", cursor: "pointer" }, children: "Library" }), " ", "and other collections."] }) });
        }
      } catch (t3) {
        let { errorReason: e6 } = (0, T.F)(t3);
        n2({ color: "danger", title: e6 || "Something went wrong!" });
      }
    }, [e3, t2, r2, a2, n2]) };
  };
  function em(e3) {
    var t2;
    return (0, ea.nA)(null == e3 ? void 0 : e3.attachments, { fallbackName: null != (t2 = null == e3 ? void 0 : e3.title) ? t2 : "" }).length > 0;
  }
  function eh(e3) {
    let { editor: t2, onUpdatePaper: n2, cslJsonMap: l2, cardType: r2, styleId: a2, selectedCollection: i2, libraryId: o2, sourceDocIdToItemIdMap: s2 } = e3, { postTrackCitation: c2 } = (0, K.u)(), { trackCommonEvent: u2 } = (0, en._)(), { productName: p2 } = (0, et.Gz)(), { showToast: m2 } = (0, _._)(), { documentId: h2 } = (0, B.On)(), { generateCitationRender: g2, citationSchema: C2 } = (0, x.h)(), { triggerConfetti: b2 } = (0, q.A1)(), v2 = (0, f.l)(void 0 === o2), w2 = null != o2 ? o2 : v2.libraryId, { addItem: y2, removeItem: j2, saveToCollections: I2 } = (0, Q.$5)(w2), { removeFromLibrary: N2 } = ep({ selectedCollection: i2, libraryId: o2 }), [k2, R2] = (0, d.useState)(null), { startChatWithPdf: E2, startChatWithLibraryCitationAttachments: S2, progress: M2, isProcessingChatWithPdf: L2, clickedSourceDocId: A2 } = (0, ee._)({ showToast: m2 }), H2 = (0, d.useCallback)(async (e6, t3) => y2((0, Q.Yz)(e6, [], t3)), [y2]), T2 = (0, d.useCallback)((e6, t3, n3) => I2((0, Q.Yz)(e6, []), t3, n3), [I2]), Z2 = (0, d.useCallback)(async (e6) => {
      let t3 = e6.isBookmarked;
      try {
        if (n2({ ...e6, isBookmarked: !t3 }), t3) {
          R2(e6.sourceDocId);
          let t4 = null == s2 ? void 0 : s2[e6.sourceDocId];
          await N2(e6.sourceDocId, t4);
        } else await H2(e6);
      } catch (l3) {
        n2({ ...e6, isBookmarked: t3 }), m2({ color: "danger", title: "Something went wrong!" });
      } finally {
        R2(null);
      }
    }, [H2, n2, N2, m2, s2]), V2 = (0, d.useCallback)((e6, t3) => {
      t3 && h2 && c2({ documentId: h2, sourceDocId: t3, status: e6, styleId: a2 });
    }, [h2, c2, a2]), G2 = (0, d.useCallback)(async (e6) => {
      let { selection: a3 } = t2.state, { from: i3, to: o3 } = a3, s3 = t2.state.doc.textBetween(i3 - 1, o3, ""), c3 = t2.isActive(J.Gw);
      "@" === s3 && t2.commands.deleteRange({ from: i3 - 1, to: o3 });
      let d2 = s3 && "@" !== s3 ? o3 : i3 - 1;
      t2.commands.setTextSelection(d2);
      let p3 = null == l2 ? void 0 : l2[e6.sourceDocId], { id: h3 } = p3 || {};
      if (!h3 || !p3) {
        m2({ title: "Unable to insert citation", color: "danger" }), console.error("Select and cite error: Citation details are missing", JSON.stringify(p3));
        return;
      }
      let f2 = t2.extensionStorage[el.A.PAPERPAL_CITATION].citationStyle || "apa";
      try {
        var x2;
        let l3 = { ...p3 };
        l3 = (0, ei.W)(p3, C2.csl);
        let { inlineCitation: a4 } = await g2({ citations: [l3], style: f2 });
        t2.chain().blur().insertCitationCiteProc({ id: p3.id, label: (0, eo.bK)(a4), citations: [p3] }), null == b2 || b2(), V2(er.EM.INSERT_INLINE, h3), p3.source_origin || (null == (x2 = e6.authors) ? void 0 : x2.length) || m2({ title: "Author data may be incomplete\u2014please verify this citation.", color: "danger" }), "library" === r2 ? n2({ ...e6, isCited: true }) : (H2(e6).catch((e8) => console.error("Cite: failed to add to library", e8)), n2({ ...e6, isBookmarked: true, isCited: true })), c3 && ((0, $.ku)(t2), u2({ type: "click-to-track-paperpal", CTALabel: "Cite Failed Citation", sectionName: "Cite Dropdown Menu" }));
      } catch (e8) {
        m2({ title: "unable to insert citation, please try again later.", color: "danger" }), console.error("TipTap Error GC handleCite ".concat(f2, " "), JSON.stringify(p3));
      }
    }, [t2, l2, V2, r2, m2, n2, H2, g2, C2, b2]), W2 = (0, d.useCallback)(async (e6, t3) => {
      if (t3) {
        let t4 = (0, ea.nA)(e6.attachments, { fallbackName: e6.title });
        if (t4.length > 0) return void await S2(t4, e6.sourceDocId);
      }
      let n3 = e6.citationId;
      if ("library" !== r2) try {
        var l3;
        let t4 = await H2(e6);
        n3 = null != (l3 = null == t4 ? void 0 : t4.citationId) ? l3 : e6.citationId;
      } catch (e8) {
        m2({ color: "danger", title: "Something went wrong!" });
        return;
      }
      if (n3) {
        let t4 = n3;
        await E2(t4, e6.sourceDocId, { name: e6.title, type: "application/pdf", citationId: t4 });
      } else m2({ color: "danger", title: "Unable to start chat. Please try again." });
    }, [H2, r2, m2, E2, S2]);
    return { handleBookmark: Z2, handleCite: G2, handleChatPdf: W2, handleReadMoreClick: (0, d.useCallback)(async (e6) => {
      let t3 = "https://discovery.researcher.life/article/".concat(e6.slug, "/").concat(e6.sourceDocId, "?expiry_in_minutes=5&usersource=paperpal&utm_source=paperpal&utm_medium=website&utm_campaign=organic");
      e6 && window.open(t3, "blank");
    }, []), handleCopyDOI: (0, d.useCallback)((e6) => {
      let t3 = "https://doi.org/".concat(e6), n3 = (0, es.w)(t3, "Research");
      try {
        (0, ec.x)(n3, t3, p2), m2({ color: "success", title: "DOI Copied to clipboard" });
      } catch (e8) {
        m2({ color: "danger", title: "Uh oh. Automatic copying failed. Please copy manually. Sorry about that." }), console.error("CB-CitationBuilder citation error in Copy doi", JSON.stringify(e8));
      }
    }, [p2, m2]), addSilently: H2, saveToCollections: T2, removeFromLibrary: N2, removeItem: j2, progress: M2, isProcessingChatWithPdf: L2, clickedSourceDocId: A2, removingId: k2 };
  }
  var eg = n(84392);
  let ef = (0, d.memo)((e3) => {
    let { paper: t2, actions: n2, togglePreviewPaper: r2, handleReadMoreClick: a2, handleCopyDOI: i2, cslJsonObject: o2 } = e3, { citationSchema: s2 } = (0, x.h)(), c2 = (0, d.useMemo)(() => {
      var e6, n3;
      return (0, D.c)(s2, null != (n3 = null != (e6 = null == o2 ? void 0 : o2.itemType) ? e6 : null == o2 ? void 0 : o2.type) ? n3 : t2.docType);
    }, [s2, o2, t2.docType]), u2 = (0, d.useMemo)(() => ({ ...n2, copyDOI: i2 && t2.doi ? { onClick: () => i2(t2.doi) } : void 0, readMore: "USER_ADDED" === t2.sourceOrigin || "DOCUMENT_IMPORT" === t2.source ? void 0 : { onClick: () => {
      a2(t2), null == r2 || r2(null);
    } } }), [n2, i2, a2, t2, r2]), p2 = (0, d.useMemo)(() => t2 ? (0, X.nC)({ ...t2, docType: c2 }) : null, [t2, c2]);
    return p2 ? (0, l.jsx)(Y.o5, { variant: "full", paper: p2, actions: u2 }) : (0, l.jsx)(eg.P, { color: "error", children: "Something went wrong" });
  }), ex = () => (0, l.jsxs)("div", { className: "flex flex-col gap-2 p-4 w-full max-w-[400px] bg-white", children: [(0, l.jsxs)("div", { className: "flex items-center gap-3", children: [(0, l.jsx)("div", { className: "w-5 h-5 rounded-full bg-gray-200 flex-shrink-0 animate-pulse" }), (0, l.jsx)("div", { className: "h-4 bg-gray-300 rounded w-[60%] animate-pulse" })] }), (0, l.jsx)("div", { className: "h-4 bg-gray-300 rounded w-[80%] animate-pulse" }), (0, l.jsx)("div", { className: "h-4 bg-gray-300 rounded w-[50%] animate-pulse" })] }), eC = (0, d.memo)((e3) => {
    let { papers: t2, onUpdatePaper: n2, cardType: r2, editor: a2, cslJsonMap: i2, togglePreviewPaper: o2, previewPaper: s2, styleId: c2, selectedCollection: u2, libraryId: p2, sourceDocIdToItemIdMap: m2, onEndReached: h2, isFetchingNextPage: g2, scrollParent: f2 } = e3, { handleChatPdf: C2, handleCite: b2, handleReadMoreClick: v2, handleCopyDOI: w2, addSilently: y2, saveToCollections: j2, removeItem: I2, progress: N2, isProcessingChatWithPdf: k2, clickedSourceDocId: R2 } = eh({ editor: a2, onUpdatePaper: n2, cslJsonMap: i2, cardType: r2, styleId: c2, selectedCollection: u2, libraryId: p2, sourceDocIdToItemIdMap: m2 }), { citationSchema: E2 } = (0, x.h)(), { showToast: S2 } = (0, _._)(), { collections: M2, createCollection: L2 } = (0, O.g)({ onSuccess: () => {
    }, onError: (e6, t3) => {
      var n3;
      let l2 = (0, P.d)(e6) && (null == (n3 = e6.json) ? void 0 : n3.errorCode) === "BIGINT_ID_ALREADY_EXISTS";
      S2({ color: l2 ? "warning" : "danger", title: l2 ? "Already exists in ".concat(t3.name, ".") : "Something went wrong!" });
    } }), A2 = (0, d.useCallback)((e6) => {
      let t3 = (function(e8) {
        var t4, n3;
        return null != (n3 = null == e8 || null == (t4 = e8.attachments) ? void 0 : t4.some((e9) => (null == e9 ? void 0 : e9.fileType) === "pdf")) && n3;
      })(e6), r3 = k2 && R2 === e6.sourceDocId;
      return { cite: { onClick: () => b2(e6), disabled: e6.isCited, tooltip: e6.isCited ? "Already cited" : void 0 }, bookmark: { isBookmarked: e6.isBookmarked, tooltip: e6.isBookmarked ? "Manage Library & Collections" : "Add to Library", renderMenu: (t4) => {
        var r4;
        return (0, l.jsx)(U.g, { collections: M2.filter((e8) => !e8.locked), isBookmarked: null != (r4 = e6.isBookmarked) && r4, addToLibrary: async () => {
          let t5 = await y2(e6);
          if (t5) return t5;
          let n3 = null == m2 ? void 0 : m2[e6.sourceDocId];
          return void 0 !== n3 ? { id: n3, collections: [] } : null;
        }, removeFromLibrary: async (t5) => {
          let n3 = null != t5 ? t5 : null == m2 ? void 0 : m2[e6.sourceDocId];
          if (void 0 === n3) throw Error("Missing library item id");
          await I2(n3);
        }, saveCollections: (t5, n3) => j2(e6, t5, null != n3 ? n3 : null == m2 ? void 0 : m2[e6.sourceDocId]), onBookmarkChange: (t5) => n2({ ...e6, isBookmarked: t5 }), onCreateCollection: async (e8) => {
          let { name: t5, parentId: n3 } = e8, l2 = await L2(t5, n3);
          return (null == l2 ? void 0 : l2.success) ? l2.data : null;
        }, onClose: t4, cacheKey: e6.sourceDocId });
      } }, ...e6.pdfURL || t3 ? { chat: { mode: e6.pdfURL || t3 ? "chat" : "upload", onClick: async () => {
        k2 || await C2(e6, t3);
      }, disabled: r3, tooltip: r3 ? "".concat(N2, "%") : "Get Summaries and Extract Insights", icon: r3 ? (0, l.jsx)(F.y, { size: 15 }) : void 0 } } : {}, onCardClick: () => null == o2 ? void 0 : o2(e6) };
    }, [k2, R2, N2, b2, C2, M2, L2, y2, I2, j2, n2, o2, m2]), H2 = (0, d.useMemo)(() => s2 && i2 ? i2[s2.sourceDocId] : void 0, [i2, s2]), T2 = (0, d.useCallback)((e6) => {
      var t3, n3;
      let r3 = null == i2 ? void 0 : i2[e6.sourceDocId], a3 = (0, D.c)(E2, null != (n3 = null != (t3 = null == r3 ? void 0 : r3.itemType) ? t3 : null == r3 ? void 0 : r3.type) ? n3 : e6.docType);
      return (0, l.jsx)(Y.o5, { variant: "research", paper: (0, X.nC)({ ...e6, docType: a3 }), actions: A2(e6) }, e6.sourceDocId);
    }, [E2, i2, A2]);
    return (0, l.jsxs)(l.Fragment, { children: [!s2 && (h2 && f2 ? (0, l.jsx)(z.aY, { customScrollParent: f2, totalCount: t2.length, overscan: 10, endReached: h2, components: { Footer: () => g2 ? (0, l.jsxs)("center", { className: "my-2", children: [(0, l.jsx)(ex, {}), (0, l.jsx)(ex, {})] }) : null }, itemContent: (e6) => T2(t2[e6]) }) : t2.map(T2)), s2 && (0, l.jsx)(ef, { paper: s2, togglePreviewPaper: o2, handleCopyDOI: w2, handleReadMoreClick: v2, cslJsonObject: H2, actions: A2(s2) })] });
  }), eb = (0, d.memo)((e3) => {
    let { searchTerm: t2, activeTab: n2 } = e3;
    return n2 !== w.SEARCH_PAPERS ? null : t2 ? (0, l.jsx)(ev, { ...e3 }) : (0, l.jsx)(W, { message: Z.findInPaper, url: "https://cdn.paperpal.com/assets/images/research/searchPapers.svg" });
  }), ev = (e3) => {
    let { searchTerm: t2, editor: n2, sortBy: r2, previewPaper: a2, togglePreviewPaper: i2 } = e3, { isFetching: o2, onUpdatePaper: s2, papers: c2, cslJsonMap: u2, error: p2, styleId: m2 } = (function(e6, t3) {
      let { sessionId: n3 } = (0, B.On)(), [l2, r3] = (0, d.useState)([]), { isFetching: a3, data: i3, cslJsonMap: o3, error: s3, styleId: c3 } = (0, G.m)(null != n3 ? n3 : "", null != e6 ? e6 : "", t3, true), u3 = (0, d.useCallback)((e8) => {
        r3((t4) => t4.map((t5) => t5.sourceDocId === e8.sourceDocId ? e8 : t5));
      }, []);
      return (0, d.useEffect)(() => {
        if (i3) {
          var e8;
          r3(null != (e8 = i3.pages.flatMap((e9) => e9.papers)) ? e8 : []);
        }
      }, [i3]), { isFetching: a3, papers: l2, onUpdatePaper: u3, cslJsonMap: o3, error: s3, styleId: c3 };
    })(t2, r2);
    if (o2) return (0, l.jsxs)("center", { className: "my-2", children: [(0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {})] });
    if (!(null == c2 ? void 0 : c2.length) || p2) {
      var h2;
      let e6 = p2 ? null == (h2 = (0, T.F)(p2).errorDetails) ? void 0 : h2.message : Z.noPaperFound;
      return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(W, { message: null != e6 ? e6 : "Error occurred while fetching papers", url: "https://cdn.paperpal.com/assets/images/research/noPaperFound.svg" }), (0, l.jsx)(ew, {})] });
    }
    return (0, l.jsx)(eC, { editor: n2, papers: c2, onUpdatePaper: s2, cslJsonMap: u2, togglePreviewPaper: i2, previewPaper: a2, styleId: null != m2 ? m2 : -1 });
  }, ew = () => {
    let { setCitationEditorOverlay: e3 } = (0, x.h)();
    return (0, l.jsxs)("div", { className: "text-gray-12 font-medium text-sm bg-blue-4 px-3 py-2 -mx-1.5 -mb-1.5 flex-shrink-0 flex items-center gap-1 rounded-b-[11px]", children: ["Can't find what you're looking for?", " ", (0, l.jsx)(h.$n, { className: "!text-blue-9 !hover:text-blue-10 !shadow-none !bg-transparent !p-0", id: "try-citing-manually", onClick: () => e3({ mode: "csl-add" }), children: "Try citing manually" })] });
  };
  var ey = n(60522), ej = n(78759), eI = n(84908);
  let eN = (e3) => {
    let { collections: t2, selectedLibraryCollection: n2, onSelectCollection: l2 } = e3;
    (0, d.useEffect)(() => {
      if (t2 && !n2) {
        let e6 = t2.find((e8) => e8.name.trim().toLowerCase() === eI.Oh.REFERENCES);
        e6 && l2(e6);
      }
    }, [t2, n2, l2]);
  };
  var ek = n(55098), eR = n(89337), eE = n(16669), eS = n(50692), eM = n(74340), eL = n(59447), eA = n(85753);
  let eH = (0, eE.I4)("div", { background: eE.w4.colors.gray1, borderRadius: (0, eS.D)(12), padding: (0, eS.D)(20), width: (0, eS.D)(360), maxWidth: "100%", boxShadow: "hsl(206 22% 7% / 35%) 0px 10px 38px -10px, hsl(206 22% 7% / 20%) 0px 10px 20px -15px" }), eT = (0, eE.I4)("div", { fontSize: (0, eS.D)(15), lineHeight: (0, eS.D)(20), fontWeight: 600, color: eE.w4.colors.gray12, marginBottom: (0, eS.D)(8) }), eZ = (e3) => {
    let { close: t2, confirmAction: n2 } = e3, [r2, a2] = (0, d.useState)(false), i2 = (0, d.useCallback)(async () => {
      try {
        a2(true), await n2(), a2(false), t2();
      } catch (e6) {
        a2(false);
      }
    }, [n2, t2]);
    return (0, l.jsx)(eM.y, { style: "fullScreenOverlay", onClose: t2, children: (0, l.jsxs)(eH, { children: [(0, l.jsx)(eT, { children: "Delete 1 item" }), (0, l.jsx)(eg.P, { css: { color: eE.w4.colors.gray9, fontSize: (0, eS.D)(13) }, children: "This file will move to Trash and be permanently deleted after 90 days. You can restore it any time before then." }), (0, l.jsxs)(eL.B, { css: { justifyContent: "space-between", marginTop: (0, eS.D)(16) }, direction: "row", spacing: 8, children: [(0, l.jsx)(eA.$, { size: "small", color: "danger", variant: "link", loading: r2, onClick: i2, dataId: "remove-library-item-confirm", children: "Yes, Proceed" }), (0, l.jsx)(eA.$, { size: "small", color: "secondaryBlue", disabled: r2, onClick: t2, dataId: "remove-library-item-cancel", children: "No, don't proceed" })] })] }) });
  }, eV = (e3) => {
    let { papers: t2, editor: n2, onUpdatePaper: r2, cslJsonMap: a2, togglePreviewPaper: i2, previewPaper: o2, styleId: s2, selectedCollection: c2, libraryId: u2, sourceDocIdToItemIdMap: p2, onEndReached: m2, isFetchingNextPage: h2, scrollParent: g2 } = e3, { handleBookmark: f2, handleCite: C2, handleChatPdf: b2, handleReadMoreClick: v2, handleCopyDOI: w2, isProcessingChatWithPdf: y2, clickedSourceDocId: j2, removingId: I2 } = eh({ editor: n2, onUpdatePaper: r2, cslJsonMap: a2, cardType: "library", styleId: s2, selectedCollection: c2, libraryId: u2, sourceDocIdToItemIdMap: p2 }), { setEditCitationCslObject: N2, setCitationEditorOverlay: k2, citationSchema: R2, citationEditorOverlay: E2 } = (0, x.h)(), [S2, M2] = (0, d.useState)(null), L2 = (0, d.useCallback)(async () => {
      S2 && await f2(S2);
    }, [f2, S2]), A2 = (0, d.useCallback)((e6, t3) => {
      let { selection: l2 } = n2.state, { from: r3, to: a3 } = l2;
      "@" === n2.state.doc.textBetween(r3, a3, "") && n2.commands.deleteRange({ from: r3, to: a3 }), t3 && (null == N2 || N2(t3), k2({ mode: "csl-edit", itemId: null == p2 ? void 0 : p2[e6.sourceDocId] }));
    }, [n2, N2, k2, p2]), H2 = (0, d.useCallback)((e6, t3) => {
      let n3 = em(e6), l2 = y2 && j2 === e6.sourceDocId;
      return { cite: { onClick: () => C2(e6), disabled: e6.isCited }, edit: { onClick: () => A2(e6, t3), disabled: !t3, tooltip: t3 ? void 0 : 'Add details via "Edit Citation" to enable editing' }, bookmark: { isBookmarked: e6.isBookmarked, disabled: I2 === e6.sourceDocId, tooltip: e6.isBookmarked ? "Remove from Library" : "Add to collection", onClick: () => M2(e6) }, ...e6.pdfURL || n3 ? { chat: { mode: e6.pdfURL || n3 ? "chat" : "upload", onClick: async () => {
        y2 || (E2 && k2(null), await b2(e6, n3));
      }, disabled: l2, tooltip: "Get Summaries and Extract Insights" } } : {}, onTitleClick: () => null == i2 ? void 0 : i2(e6), onCardClick: () => null == i2 ? void 0 : i2(e6) };
    }, [y2, j2, I2, C2, A2, E2, b2, k2, i2]), T2 = (0, d.useCallback)((e6, t3) => {
      var n3, l2;
      let r3 = (0, D.c)(R2, null != (l2 = null != (n3 = null == t3 ? void 0 : t3.itemType) ? n3 : null == t3 ? void 0 : t3.type) ? l2 : e6.docType), a3 = em(e6);
      return (0, X.nC)({ ...e6, docType: r3 }, { quartileOverride: (0, eR.P)(e6, t3), hasAttachment: !!(e6.pdfURL || a3) });
    }, [R2]), Z2 = (0, d.useCallback)((e6) => {
      let t3 = null == a2 ? void 0 : a2[e6.sourceDocId];
      return (0, l.jsx)(Y.o5, { showCheckbox: false, variant: "libraryInline", paper: T2(e6, t3), actions: H2(e6, t3) }, e6.sourceDocId);
    }, [a2, H2, T2]);
    return (0, l.jsxs)(l.Fragment, { children: [!o2 && (m2 && g2 ? (0, l.jsx)(z.aY, { customScrollParent: g2, totalCount: t2.length, overscan: 10, endReached: m2, components: { Footer: () => h2 ? (0, l.jsxs)("center", { className: "my-2", children: [(0, l.jsx)(ex, {}), (0, l.jsx)(ex, {})] }) : null }, itemContent: (e6) => Z2(t2[e6]) }) : t2.map(Z2)), o2 && ((e6) => {
      var t3;
      let n3 = null == a2 ? void 0 : a2[e6.sourceDocId], r3 = !!e6.sourceDocId && !e6.sourceDocId.startsWith("edit_"), i3 = H2(e6, n3);
      return (0, l.jsx)(Y.o5, { variant: "full", paper: T2(e6, n3), actions: { ...i3, edit: i3.edit ? { ...i3.edit, tooltip: null != (t3 = i3.edit.tooltip) ? t3 : "Edit Citation" } : void 0, copyDOI: e6.doi ? { onClick: () => w2(e6.doi) } : void 0, readMore: r3 ? { onClick: () => v2(e6) } : void 0 } });
    })(o2), S2 && (0, l.jsx)(eZ, { close: () => M2(null), confirmAction: L2 })] });
  }, eB = (0, d.memo)((e3) => e3.activeTab !== w.LIBRARY ? null : (0, l.jsx)(eF, { ...e3 })), eG = (e3) => {
    var t2, n2, l2;
    return (null == (t2 = e3.paper) ? void 0 : t2.sourceDocId) || String(null != (l2 = null == (n2 = e3.csl) ? void 0 : n2.id) ? l2 : e3.id);
  }, eW = (e3) => {
    var t2, n2, l2, r2;
    let a2 = e3.csl;
    return { title: (null == a2 ? void 0 : a2.title) || e3.title, slug: e3.key, sourceDocId: eG(e3), docType: e3.itemType, doi: null == a2 ? void 0 : a2.DOI, journalName: null == a2 ? void 0 : a2["container-title"], publicationDate: String(null != (r2 = null == a2 || null == (l2 = a2.issued) || null == (n2 = l2["date-parts"]) || null == (t2 = n2[0]) ? void 0 : t2[0]) ? r2 : ""), pdfURL: (null == a2 ? void 0 : a2.URL) || e3.url, authors: a2 ? (0, ek.Y)(a2).map((e6) => ({ full_name: e6.full_name || e6.literal || "", first_name: e6.given, last_name: e6.family })) : [] };
  }, eF = (e3) => {
    var t2, n2, r2;
    let { searchTerm: a2, editor: i2, sortField: o2 = "updatedAt", sortDirection: s2 = "desc", previewPaper: c2, togglePreviewPaper: u2, selectedCollection: p2, onSelectCollection: m2 } = e3, { libraryId: h2, collections: g2, isCollectionsLoading: x2 } = (0, f.l)();
    eN({ collections: g2, selectedLibraryCollection: p2, onSelectCollection: null != m2 ? m2 : () => {
    } });
    let { documentId: C2 } = (0, B.On)(), { documentCitationStyle: b2 } = (0, ey.B)(C2), v2 = null != (t2 = null == b2 ? void 0 : b2.id) ? t2 : -1, { data: w2, isLoading: y2, isFetchingNextPage: j2, hasNextPage: I2, fetchNextPage: N2 } = (0, ej.u)({ libraryId: h2, collectionId: null != (n2 = null == p2 ? void 0 : p2.id) ? n2 : void 0, size: 25, sort: { sortBy: o2, sortDir: s2 }, searchQuery: a2 || void 0, includePaper: true }), [k2, R2] = (0, d.useState)({}), E2 = (0, d.useCallback)((e6) => {
      R2((t3) => ({ ...t3, [e6.sourceDocId]: e6 }));
    }, []), { collectionPapers: S2, collectionCslJsonMap: M2, sourceDocIdToItemIdMap: L2 } = (0, d.useMemo)(() => {
      var e6;
      let t3 = null != (e6 = null == w2 ? void 0 : w2.pages.flatMap((e8) => e8.data.content)) ? e6 : [], n3 = [], l2 = {}, r3 = {};
      return t3.filter((e8) => {
        var t4;
        return e8.paper || (null == (t4 = e8.csl) ? void 0 : t4.title);
      }).forEach((e8) => {
        var t4;
        let a3 = eG(e8), i3 = null != (t4 = e8.paper) ? t4 : eW(e8);
        n3.push({ ...i3, sourceDocId: a3, isBookmarked: true, isAddedToLibrary: true, attachments: e8.attachments.filter((e9) => !!e9.uploadId && !!e9.fileType && !!e9.parentItemId).map((e9) => {
          let { uploadId: t5, fileType: n4, parentItemId: l3, contentType: r4, title: a4, filename: i4 } = e9;
          return { uploadId: t5, fileType: n4, parentItemId: l3, contentType: r4, title: a4, filename: i4 };
        }) }), e8.csl && (l2[a3] = e8.csl), r3[a3] = e8.id;
      }), { collectionPapers: n3, collectionCslJsonMap: l2, sourceDocIdToItemIdMap: r3 };
    }, [w2]), A2 = (0, d.useMemo)(() => S2.map((e6) => {
      var t3;
      return null != (t3 = k2[e6.sourceDocId]) ? t3 : e6;
    }), [S2, k2]), H2 = (0, d.useCallback)(() => {
      I2 && !j2 && N2();
    }, [I2, j2, N2]);
    return x2 || !p2 ? (0, l.jsxs)("center", { className: "my-2", children: [(0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {})] }) : (0, l.jsx)(l.Fragment, { children: y2 ? (0, l.jsxs)("center", { className: "my-2", children: [(0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {})] }) : A2.length ? (0, l.jsx)("div", { className: "h-full flex flex-col", children: (0, l.jsx)(eV, { papers: A2, onUpdatePaper: E2, editor: i2, cslJsonMap: M2, togglePreviewPaper: u2, previewPaper: c2, styleId: v2, selectedCollection: p2, libraryId: h2, sourceDocIdToItemIdMap: L2, scrollParent: e3.scrollParent, isFetchingNextPage: j2, onEndReached: H2 }) }) : (0, l.jsx)(W, { message: a2 ? Z.noPaperFound : 'No citations in "'.concat(null != (r2 = null == p2 ? void 0 : p2.name) ? r2 : "this collection", '"'), url: "https://cdn.paperpal.com/assets/images/features/edit-empty-illustration.webp" }) });
  };
  var eO = n(67381), eP = n(3473), eD = n(99280), eX = n(72301), e_ = n(37383), eU = n(42459), eY = n(33300);
  let ez = (0, d.memo)((e3) => {
    let { activeTab: t2 } = e3;
    return t2 !== w.SUGGESTIONS ? null : (0, l.jsx)(eJ, { ...e3 });
  }), eJ = (e3) => {
    var t2, n2, r2, a2;
    let { editor: i2, sortBy: o2, submissionIdRef: s2, requestIdRef: c2, togglePreviewPaper: u2, previewPaper: p2, disableSuggestions: m2 } = e3, { selectedText: h2, context: g2 } = (function(e6) {
      let { selection: t3 } = e6.state, { state: n3 } = e6, { from: l2, to: r3 } = t3, a3 = (0, eU.f)(n3.doc, 0, l2), i3 = (0, eU.f)(n3.doc, l2, r3), o3 = (0, eU.f)(n3.doc, r3, n3.doc.content.size), s3 = a3.trim().split(/\s+/), c3 = i3.trim().split(/\s+/), d2 = o3.trim().split(/\s+/);
      return { selectedText: i3, context: [...s3.slice(-20), ...c3, ...d2.slice(0, 20)].join(" ") };
    })(i2), { suggestedPapers: f2, isLoading: x2, error: C2, onUpdatePaper: b2 } = (function(e6) {
      let { sortBy: t3, context: n3, selectedText: l2, submissionIdRef: r3, requestIdRef: a3, disabled: i3 = false } = e6, o3 = (0, d.useRef)(true), { sessionId: s3 } = (0, B.On)(), { isLoading: c3, error: u3, suggestedPapers: p3, setSuggestedPapers: m3, mutate: h3 } = (0, eY.p)(r3, a3, M.UG.INLINE_EDITOR), g3 = (0, d.useCallback)((e8) => {
        m3((t4) => (null == t4 ? void 0 : t4.papers) ? { ...t4, papers: t4.papers.map((t5) => t5.sourceDocId === e8.sourceDocId ? e8 : t5) } : t4);
      }, [m3]), f3 = (0, d.useRef)(t3);
      return (0, d.useEffect)(() => () => {
        o3.current = false;
      }, []), (0, d.useEffect)(() => {
        if (i3 || !o3.current && f3.current === t3 || c3) return;
        f3.current !== t3 && (f3.current = t3);
        let e8 = t3 && (null == r3 ? void 0 : r3.current);
        setTimeout(() => {
          h3((null == r3 ? void 0 : r3.current) && !e8 ? { sortBy: "", submissionId: r3.current } : e8 ? { sortBy: t3, submissionId: null == r3 ? void 0 : r3.current } : { statement: l2, context: n3, sessionId: s3 });
        }, 0);
      }, [t3]), { isLoading: c3, suggestedPapers: p3, onUpdatePaper: g3, error: u3 };
    })({ sortBy: o2, context: g2, selectedText: h2, submissionIdRef: s2, requestIdRef: c2, disabled: m2 });
    if ((0, d.useMemo)(() => {
      let e6 = !f2 || o2, t3 = h2 && "@" !== h2, n3 = !!(null == s2 ? void 0 : s2.current);
      return x2 && e6 && !C2 && (t3 || n3);
    }, [C2, x2, h2, o2, s2, f2])) return (null == s2 ? void 0 : s2.current) ? (0, l.jsxs)("center", { className: "my-2", children: [(0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {}), (0, l.jsx)(ex, {})] }) : (0, l.jsx)(eO.iS, { loop: true, state: "canvas", color: "dark" });
    if (!f2 || (null == f2 ? void 0 : f2.papers.length) === 0 || C2) {
      if (C2 instanceof Error && (0, P.d)(C2) && (null == (t2 = C2.json) ? void 0 : t2.errorCode) === "PAYMENT_REQUIRED") return (0, l.jsxs)(eP.d, { children: [(0, l.jsx)(e_.Z, { selectedTab: "cite" }), (0, l.jsx)(eD.h, {}), (0, l.jsx)(eX.a, {})] });
      let e6 = "https://cdn.paperpal.com/assets/images/research/noPaperFound.svg";
      return m2 ? (0, l.jsx)(W, { message: "Please select 10\u2013200 words for clearer, relevant results.", url: e6 }) : (0, l.jsx)(W, { message: null != (r2 = null == (n2 = (0, T.F)(C2).errorDetails) ? void 0 : n2.message) ? r2 : Z.noSuggestions, url: e6 });
    }
    return (0, l.jsx)("div", { children: (0, l.jsx)(eC, { papers: f2.papers, onUpdatePaper: b2, editor: i2, cslJsonMap: f2.cslJsonMap, togglePreviewPaper: u2, previewPaper: p2, styleId: null != (a2 = f2.styleId) ? a2 : -1 }) });
  }, e$ = (e3) => {
    let { isChinaRegion: t2, refetchCountry: n2, isFetchingCountry: r2 } = e3, a2 = t2 && (e3.activeTab === w.SUGGESTIONS || e3.activeTab === w.SEARCH_PAPERS);
    return (0, l.jsx)("div", { className: "flex min-h-[400px] w-full", children: a2 ? (0, l.jsx)("div", { className: "w-full", children: (0, l.jsx)(H, { refetchCountry: n2, isFetching: r2 }) }) : (0, l.jsxs)(l.Fragment, { children: [e3.activeTab === w.SUGGESTIONS && (0, l.jsx)("div", { className: "w-full", children: (0, l.jsx)(ez, { ...e3 }) }), e3.activeTab === w.LIBRARY && (0, l.jsx)("div", { className: "w-full", children: (0, l.jsx)(eB, { ...e3 }) }), e3.activeTab === w.SEARCH_PAPERS && (0, l.jsx)("div", { className: "w-full", children: (0, l.jsx)(eb, { ...e3 }) })] }) });
  };
  var eq = n(95761), eK = n(96610), eQ = n(62600), e0 = n(88515);
  let e1 = (e3) => {
    let { activeTab: t2, sortBy: n2, setSortBy: r2 } = e3, [a2, i2] = (0, d.useState)(false), o2 = (0, d.useRef)(null), s2 = n2 === v.z.PUBLISHING_DATE ? v.e.PUBLISHING_DATE : n2 === v.z.CITATION_COUNT ? v.e.CITATION_COUNT : n2 === v.z.RELEVANCE ? v.e.RELEVANCE : "Sort";
    return (0, d.useEffect)(() => {
      function e6(e8) {
        o2.current && !o2.current.contains(e8.target) && i2(false);
      }
      return a2 && document.addEventListener("mousedown", e6), () => {
        document.removeEventListener("mousedown", e6);
      };
    }, [a2]), (0, l.jsxs)("div", { className: "relative", ref: o2, children: [(0, l.jsxs)(h.$n, { onClick: () => i2((e6) => !e6), className: "flex !items-center !justify-center !text-sm hover:!bg-gray-3 active:!bg-gray-5 font-medium !text-gray-12 !bg-gray-1 !font-sans !px-4 !py-1 !rounded-md !border-solid !border-gray-5 !border", "data-testid": "sort-dropdown", children: [(0, l.jsx)("p", { className: "max-w-[64px] overflow-hidden truncate", children: s2 }), (0, l.jsx)(e0.D, { className: "w-4 h-4 text-gray-11" })] }), a2 && (0, l.jsx)("div", { className: "absolute right-0 mt-1 z-10 min-w-[10rem]", children: (0, l.jsxs)(g.Zp, { className: "p-0 rounded-md border-0", children: [t2 !== w.LIBRARY && (0, l.jsx)(h.$n, { className: "block w-full rounded text-left px-4 py-2.5 text-xs !bg-transparent hover:!bg-gray-2 leading-none", onClick: () => {
      r2(v.z.RELEVANCE), i2(false);
    }, "data-testid": "sort-relevance", "aria-label": "Sort by relevance", children: v.e.RELEVANCE }), (0, l.jsx)(h.$n, { className: "block w-full rounded text-left px-4 py-2.5 text-xs !bg-transparent hover:!bg-gray-2 leading-none", onClick: () => {
      r2(v.z.PUBLISHING_DATE), i2(false);
    }, "data-testid": "sort-publishing-date", "aria-label": "Sort by publishing date", children: v.e.PUBLISHING_DATE }), (0, l.jsx)(h.$n, { className: "block w-full rounded text-left px-4 py-2.5 text-xs !bg-transparent hover:!bg-gray-2 leading-none", onClick: () => {
      r2(v.z.CITATION_COUNT), i2(false);
    }, "data-testid": "sort-citation-count", "aria-label": "Sort by citation count", children: v.e.CITATION_COUNT })] }) })] });
  }, e2 = (e3) => {
    let { setActiveTab: t2, activeTab: n2, setSortBy: r2, openFromCTA: a2, sortBy: i2, sortField: o2 = "updatedAt", sortDirection: s2 = "asc", onSortChange: c2 } = e3, [u2, p2] = (0, d.useState)(null);
    return "search" === a2 ? (0, l.jsx)(e5, {}) : (0, l.jsxs)("div", { ref: p2, className: "flex justify-between items-center px-2 ", children: [(0, l.jsx)("div", { className: "flex justify-start p-0 gap-x-1 flex-1", children: V.map((e6, r3) => (0, l.jsx)(h.$n, { onClick: () => t2(e6), className: (0, eK.cn)("!border !border-gray-7 !border-solid !font-medium !rounded-md !text-sm !leading-[24px] !px-2 !py-1 !bg-gray-1", n2 === e6 ? "!border-blue-11 !text-blue-11" : "!text-gray-11"), children: (0, l.jsx)("span", { children: e6 }) }, r3)) }), n2 === w.LIBRARY && c2 ? (0, l.jsx)(eQ.N, { sortField: o2, sortDirection: s2, onSortChange: c2, iconOnly: true, portalContainer: u2 }) : (0, l.jsx)(e1, { activeTab: n2, setSortBy: r2, sortBy: i2 })] });
  }, e5 = () => {
    let { editor: e3 } = (0, i.l)(), { manualCitationPositions: t2, activeManualCitationIndex: n2 } = (0, o.W)(e3), r2 = (0, d.useCallback)(() => {
      e3 && e3.commands.prevManualCitation() && (0, $.kZ)(e3, t2, n2 - 1);
    }, [e3, t2, n2]), a2 = (0, d.useCallback)(() => {
      e3 && e3.commands.nextManualCitation() && (0, $.kZ)(e3, t2, n2 + 1);
    }, [e3, t2, n2]);
    return (0, l.jsx)("div", { className: "flex justify-between items-center px-2 ", children: (0, l.jsxs)("div", { className: "flex justify-between items-center p-0 gap-x-1 flex-1", children: [(0, l.jsx)("span", { className: "text-grey-11 font-medium text-default", children: "Add Citations" }), (0, l.jsxs)("div", { className: "flex items-center gap-2", children: [(0, l.jsx)("span", { className: "text-xs font-medium", children: t2.length > 0 ? "".concat(n2 + 1, "/").concat(t2.length) : "0/0" }), (0, l.jsxs)("div", { className: "flex items-center gap-1", children: [(0, l.jsx)(h.$n, { id: "find-prev-manual-citation", "aria-label": "Find previous manual citation", onClick: r2, disabled: 0 === n2, className: "!bg-gray-1 !border !border-gray-7 !border-solid !text-xs", children: (0, l.jsx)(eq.ow, { className: "w-3 h-3" }) }), (0, l.jsx)(h.$n, { id: "find-next-manual-citation", "aria-label": "Find next manual citation", onClick: a2, disabled: n2 === t2.length - 1, className: "!bg-gray-1 !border !border-gray-7 !border-solid !text-xs", children: (0, l.jsx)(eq.rI, { className: "w-3 h-3" }) })] })] })] }) });
  }, e4 = (e3) => {
    let { openFromCTA: t2, currentCountry: n2, isFetchingCountry: r2, refetchCountry: a2, ...i2 } = e3, { activeTab: o2, hadleTabChange: s2, librarySearchTerm: c2, setLibrarySearchTerm: u2, findPaperSearchTerm: p2, setFindPaperSearchTerm: y2, setSortBy: j2, sortBy: I2, sortField: N2, sortDirection: R2, handleLibrarySortChange: E2, submissionIdRef: S2, requestIdRef: M2 } = (function(e6) {
      let [t3, n3] = (0, d.useState)(""), [l2, r3] = (0, d.useState)(""), [a3, i3] = (0, d.useState)(null != e6 ? e6 : w.LIBRARY), o3 = (0, d.useRef)(void 0), s3 = (0, d.useRef)(void 0), c3 = a3 !== w.LIBRARY ? v.z.RELEVANCE : "", [u3, p3] = (0, d.useState)(c3), [m2, h2] = (0, d.useState)("updatedAt"), [g2, f2] = (0, d.useState)("desc"), x2 = (0, d.useCallback)((e8) => {
        i3(e8), s3.current = void 0, e8 !== w.LIBRARY ? p3(v.z.RELEVANCE) : p3("");
      }, []), C2 = (0, d.useRef)(false);
      return (0, d.useEffect)(() => {
        if (!C2.current) {
          C2.current = true;
          return;
        }
        x2(null != e6 ? e6 : w.LIBRARY);
      }, [e6, x2]), { librarySearchTerm: t3, setLibrarySearchTerm: n3, findPaperSearchTerm: l2, setFindPaperSearchTerm: r3, sortBy: u3, setSortBy: p3, sortField: m2, sortDirection: g2, handleLibrarySortChange: (0, d.useCallback)((e8, t4) => {
        h2(e8), f2(t4);
      }, []), activeTab: a3, hadleTabChange: x2, submissionIdRef: o3, requestIdRef: s3 };
    })("search" === t2 ? w.SEARCH_PAPERS : "suggestion" === t2 ? w.SUGGESTIONS : w.LIBRARY), [A2, H2] = (0, d.useState)(null), [T2, Z2] = (0, d.useState)(void 0), [V2, B2] = (0, d.useState)(""), [G2, W2] = (0, d.useState)(null), F2 = (0, d.useRef)(""), O2 = "CN" === n2;
    (0, d.useEffect)(() => {
      F2.current && !V2 && u2(""), F2.current = V2;
    }, [V2]);
    let P2 = o2 === w.LIBRARY, { collections: D2, isCollectionsLoading: X2 } = (0, f.l)(P2), { setCitationEditorOverlay: _2 } = (0, x.h)(), U2 = (0, d.useCallback)(() => {
      _2({ mode: "csl-add", collectionId: P2 ? null == T2 ? void 0 : T2.id : void 0 });
    }, [_2, P2, null == T2 ? void 0 : T2.id]), Y2 = (0, d.useCallback)(() => {
      B2(""), u2("");
    }, [B2, u2]), z2 = o2 === w.LIBRARY ? c2 : p2;
    return (0, l.jsx)("div", { className: "w-full relative block", children: (0, l.jsx)(g.Zp, { className: "w-full !min-w-[440px] max-w-[440px] !border-gray-5 !bg-gray-1 relative !rounded-xl flex-wrap absolute justify-between paperpal-dropdown-options\n          ".concat(A2 ? "!pt-0" : "!pt-4 !max-h-[550px]"), children: (0, l.jsxs)(g.bw, { className: "flex-1 w-full p-0 flex flex-col min-h-0", style: { overflowY: "hidden" }, children: [(0, l.jsxs)("div", { className: "w-full flex flex-col flex-1 min-h-0", children: [(0, l.jsx)("div", { className: "flex flex-col gap-2 flex-shrink-0", children: A2 ? (0, l.jsxs)("div", { className: "flex items-center gap-2 py-2 px-2", children: [(0, l.jsx)(h.$n, { className: "flex items-center text-gray-11", onClick: () => H2(null), id: "go-back-button", "aria-label": "Go back", children: (0, l.jsx)(m.A, { className: "w-5 h-5" }) }), (0, l.jsx)("p", { className: "font-medium text-base/[32px] text-blue-12", children: "Abstract" })] }) : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(e2, { setActiveTab: s2, activeTab: o2, setSortBy: j2, sortBy: I2, sortField: N2, openFromCTA: t2, sortDirection: R2, onSortChange: E2 }), o2 !== w.SUGGESTIONS && (P2 ? (0, l.jsxs)("div", { className: "px-2", children: [(0, l.jsx)(C.r, { value: V2, onChange: B2, onCommit: () => u2(V2), onClear: Y2, placeholder: "Search in collection... ", showAddCitationButton: true, updateRoute: U2 }), T2 && (0, l.jsx)("div", { className: "mt-2 -mx-2", children: (0, l.jsx)(b.w, { collections: D2, selectedCollection: T2, isCollectionsLoading: X2, onSelect: Z2, isInline: true, fullWidth: true }) })] }) : (0, l.jsx)(l.Fragment, { children: !O2 && (0, l.jsx)(k, { setSearchTerm: y2, searchTerm: p2, activeTab: o2 }) }))] }) }), (0, l.jsx)("div", { ref: W2, className: "flex-1 overflow-y-auto min-h-0 px-2", children: (0, l.jsx)(e$, { scrollParent: G2, searchTerm: z2, sortBy: I2, sortField: N2, sortDirection: R2, submissionIdRef: S2, requestIdRef: M2, togglePreviewPaper: H2, previewPaper: A2, activeTab: o2, disableSuggestions: "suggestion" !== t2, isChinaRegion: O2, refetchCountry: a2, isFetchingCountry: r2, selectedCollection: T2, onSelectCollection: Z2, ...i2 }) })] }), o2 === w.SUGGESTIONS && M2.current && (0, l.jsx)(L, { requestId: M2.current, submissionId: S2.current })] }) }) });
  };
  e4.displayName = "CiteTabView";
  let e7 = (e3) => (0, l.jsx)(p, { char: "@", pluginKey: "citeDropdownMenu", decorationClass: "tiptap-mention-decoration", selector: "tiptap-mention-dropdown-menu", ...e3, children: (t2) => (0, l.jsx)(e4, { ...t2, currentCountry: e3.currentCountry, isFetchingCountry: e3.isFetchingCountry, refetchCountry: e3.refetchCountry }) });
}, 19338: () => {
}, 20335: (e, t, n) => {
  "use strict";
  n.d(t, { p: () => a });
  var l = n(80263), r = n(53239);
  let a = function(e2, t2, n2, a2, i, o, s, c, d, u) {
    var p, m;
    let h = !(arguments.length > 10) || void 0 === arguments[10] || arguments[10], g = null == e2 ? void 0 : e2.freeCreditsBalanceDtoList, f = (null != (p = null == e2 ? void 0 : e2.totalBalance) ? p : 0) - (null != (m = null == e2 ? void 0 : e2.usedBalance) ? m : 0), x = !!o && "paperpal-free-trial-7-days" !== s, C = (e3) => {
      if (!e3) return;
      let { usedFeatureLimit: t3, featureLimit: n3 } = e3, l2 = n3 - t3;
      if (t3 !== n3) return "\u{1F381} ".concat(l2, "/").concat(n3, " claimed uses left today");
    };
    return (0, r.useMemo)(() => {
      let r2 = () => h ? n2("monthly_uses_refill", { defaultValue: "Your limit refreshes on the 1st of every month. Get more with Pro." }) : n2("monthly_uses_refill_no_pro", { defaultValue: "Your limit refreshes on the 1st of every month." });
      if (c && d) return { message: (0, l.jsx)("span", { style: { fontSize: "14px", lineHeight: "20px", color: "#5D6A81", fontWeight: 500 }, children: "Unlimited scans \xB7 Limited-time access" }), toolTipMessage: (0, l.jsx)(l.Fragment, { children: "You are enjoying unlimited AI detection scans today, after which you will be shifted to the free plan." }) };
      if (a2) return { message: "".concat(null == i ? void 0 : i.toLocaleString("en-US"), " words left for this month"), toolTipMessage: x ? "Your ".concat(u, " word limit will renew on the 1st of every month.") : "Your 7,000 word limit will renew on the 1st of every month." };
      if (c) return { message: (0, l.jsx)("p", { style: { fontSize: "14px", lineHeight: "22px", color: "#5D6A81", fontWeight: 500 }, children: "Don\u2019t stop now, get more checks" }) };
      if ((!g || 0 === g.length) && e2 && e2.usedBalance < e2.totalBalance) return x ? { message: n2("uses_left", { remainingBalance: f, totalBalance: e2.totalBalance, defaultValue: "{{remainingBalance}}/{{totalBalance}} uses left" }), toolTipMessage: r2() } : { message: (null == e2 ? void 0 : e2.daysForRefill) && e2.daysForRefill <= 1 ? n2("free_uses_left_today", { remainingBalance: f, totalBalance: e2.totalBalance, defaultValue: "{{remainingBalance}}/{{totalBalance}} free uses left today" }) : n2("free_uses_left", { remainingBalance: f, totalBalance: e2.totalBalance, defaultValue: "{{remainingBalance}}/{{totalBalance}} free uses left" }), toolTipMessage: e2.daysForRefill && e2.daysForRefill <= 1 ? n2("free_uses_refill_tomorrow", { dailyTotalBalance: t2, defaultValue: "Your {{dailyTotalBalance}} free uses refill tomorrow" }) : n2("next_refill_of_free_uses", { dailyTotalBalance: t2, balanceDaysForRefill: null == e2 ? void 0 : e2.daysForRefill, defaultValue: "Next refill of {{dailyTotalBalance}} free uses in {{balanceDaysForRefill}} days" }) };
      if (g) for (let e3 of g) {
        var o2;
        let { featuresAndLimits: n3 } = e3;
        if (n3 && n3.length > 0 && (null == (o2 = n3[0]) ? void 0 : o2.featureName) === "GENAI" && n3[0].usedFeatureLimit < n3[0].featureLimit) {
          let e4 = C(n3[0]);
          if (e4) return { message: e4, toolTipMessage: "Your claimed uses expire today. Your daily ".concat(t2, " free uses refill tomorrow.") };
        }
      }
      return { message: x ? n2("monthly_limit_reached_footer", { defaultValue: "Monthly usage limit reached" }) : "No free uses left", toolTipMessage: x ? r2() : (null == e2 ? void 0 : e2.daysForRefill) && e2.daysForRefill <= 1 ? n2("free_uses_refill_tomorrow", { dailyTotalBalance: t2, defaultValue: "Your {{dailyTotalBalance}} free uses refill tomorrow" }) : n2("next_refill_of_free_uses", { dailyTotalBalance: t2, balanceDaysForRefill: null == e2 ? void 0 : e2.daysForRefill, defaultValue: "Next refill of {{dailyTotalBalance}} free uses in {{balanceDaysForRefill}} days" }) };
    }, [t2, g, a2, i, e2, f, c, d, x, n2, u, h]);
  };
}, 20866: (e, t, n) => {
  "use strict";
  n.d(t, { w: () => a, z: () => i });
  var l = n(78773), r = n(78370);
  function a(e2, t2, n2) {
    var l2;
    let r2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "RESEARCH";
    return { libraryId: e2, itemType: null != (l2 = n2.docType) ? l2 : "article", sourceDocId: n2.sourceDocId, citationItem: n2, source: r2, title: n2.title, ...t2.length > 0 ? { collections: t2 } : {}, csl: "", labels: [], notes: [], attachments: [], isUnknownSource: false };
  }
  function i() {
    let { webApiClient: e2 } = (0, r.p)();
    return (0, l.useMutation)({ mutationFn: async (t2) => {
      let { libraryId: n2, ...l2 } = t2;
      return await e2.post("/api/v1/libraries/".concat(n2, "/items"), l2);
    } });
  }
}, 20925: (e, t, n) => {
  "use strict";
  n.d(t, { X: () => r });
  var l = n(53239);
  function r(e2) {
    let { editor: t2, containerRef: n2, query: r2, items: a, onSelect: i, onClose: o, orientation: s = "vertical", autoSelectFirstItem: c = true } = e2, [d, u] = (0, l.useState)(c ? 0 : -1);
    return (0, l.useEffect)(() => {
      let e3 = (e4) => {
        if (!a.length) return false;
        let t3 = () => u((e5) => -1 === e5 ? 0 : (e5 + 1) % a.length), n3 = () => u((e5) => -1 === e5 ? a.length - 1 : (e5 - 1 + a.length) % a.length);
        switch (e4.key) {
          case "ArrowUp":
            if ("horizontal" === s) return false;
            return e4.preventDefault(), n3(), true;
          case "ArrowDown":
            if ("horizontal" === s) return false;
            return e4.preventDefault(), t3(), true;
          case "ArrowLeft":
            if ("vertical" === s) return false;
            return e4.preventDefault(), n3(), true;
          case "ArrowRight":
            if ("vertical" === s) return false;
            return e4.preventDefault(), t3(), true;
          case "Tab":
            return e4.preventDefault(), e4.shiftKey ? n3() : t3(), true;
          case "Home":
            return e4.preventDefault(), u(0), true;
          case "End":
            return e4.preventDefault(), u(a.length - 1), true;
          case "Enter":
            if (e4.isComposing) return false;
            return e4.preventDefault(), -1 !== d && a[d] && (null == i || i(a[d])), true;
          case "Escape":
            return e4.preventDefault(), null == o || o(), true;
          default:
            return false;
        }
      }, l2 = null;
      if (t2 ? l2 = t2.view.dom : (null == n2 ? void 0 : n2.current) && (l2 = n2.current), l2) return l2.addEventListener("keydown", e3, true), () => {
        null == l2 || l2.removeEventListener("keydown", e3, true);
      };
    }, [t2, n2, a, d, i, o, s]), (0, l.useEffect)(() => {
      r2 && u(c ? 0 : -1);
    }, [r2, c]), { selectedIndex: a.length ? d : void 0, setSelectedIndex: u };
  }
}, 22136: (e, t, n) => {
  "use strict";
  n.d(t, { T8: () => r, rz: () => a });
  var l = n(58972);
  let r = (e2, t2) => {
    let n2 = /* @__PURE__ */ new Set(), l2 = /* @__PURE__ */ new Set();
    return null == e2 || e2.forEach((e3) => {
      var r2;
      let a2 = null === e3.ppref || void 0 === e3.ppref ? NaN : parseInt(e3.ppref, 10), i = isNaN(a2) || null == (r2 = t2[a2]) ? void 0 : r2.sources;
      "completed" === e3.status ? null == i || i.forEach((e4) => {
        let t3 = (null == e4 ? void 0 : e4.dyson_id) || (null == e4 ? void 0 : e4.id);
        t3 && n2.add(String(t3));
      }) : "failed" === e3.status && ((null == i ? void 0 : i.some((e4) => (null == e4 ? void 0 : e4.dyson_id) || (null == e4 ? void 0 : e4.id))) || l2.add(e3.label.trim()));
    }), { importedSourceCount: n2.size, unresolvedFailedCount: l2.size };
  }, a = (e2) => {
    let t2 = [];
    return e2.state.doc.descendants((e3, n2) => {
      "text" === e3.type.name && e3.marks.forEach((r2) => {
        if (r2.type.name === l.YT) {
          let l2 = (e3.text || "").replace(/^ppref:\d+:\s*/, ""), a2 = r2.attrs.ppref || null;
          t2.push({ pos: n2, node: e3, label: l2, ppref: a2, editorText: l2 });
        }
      });
    }), t2.sort((e3, t3) => e3.pos - t3.pos);
  };
}, 23170: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => r });
  var l = n(53239);
  function r(e2) {
    let [t2, n2] = (0, l.useState)(true);
    return (0, l.useEffect)(() => {
      if (!e2) return void n2(true);
      let t3 = () => {
        try {
          let t4 = e2.getText({ blockSeparator: "\n" }), l2 = e2.isEmpty && "" === t4.trim() && t4.length <= 0;
          n2(l2);
        } catch (e3) {
          console.error("TipTap Error: checkIfEditorIsEmpty", JSON.stringify(e3)), n2(true);
        }
      };
      return t3(), e2.on("update", t3), () => {
        e2.off("update", t3);
      };
    }, [e2]), { isEditorEmpty: t2 };
  }
}, 23627: () => {
}, 23814: (e, t, n) => {
  "use strict";
  function l(e2) {
    var t2;
    let n2 = e2.view.dom.querySelectorAll(".selection"), l2 = null != (t2 = n2[n2.length - 1]) ? t2 : null;
    return l2 ? l2.getBoundingClientRect() : null;
  }
  n.d(t, { Q: () => l });
}, 24162: (e, t, n) => {
  "use strict";
  n.d(t, { lC: () => u, FV: () => m });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M3 4C3 3.44772 3.44772 3 4 3H20C20.5523 3 21 3.44772 21 4V7C21 7.55228 20.5523 8 20 8C19.4477 8 19 7.55228 19 7V5H13V19H15C15.5523 19 16 19.4477 16 20C16 20.5523 15.5523 21 15 21H9C8.44772 21 8 20.5523 8 20C8 19.4477 8.44772 19 9 19H11V5H5V7C5 7.55228 4.55228 8 4 8C3.44772 8 3 7.55228 3 7V4Z", fill: "currentColor" }) });
  });
  a.displayName = "TypeIcon";
  var i = n(1241), o = n(317), s = n(96610), c = n(30131), d = n(34556);
  let u = "mod+alt+0";
  function p(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return !!e2 && !!e2.schema.nodes.paragraph && (t2 ? !!(0, s.k)(e2, ["paragraph", "heading", "bulletList", "orderedList", "taskList", "blockquote", "codeBlock"]) && (e2.can().setNode("paragraph") || e2.can().clearNodes()) : e2.can().setNode("paragraph"));
  }
  function m(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, onToggled: l2 } = e2 || {}, { editor: m2 } = (0, o.l)(t2), h = (0, i.D)(), [g, f] = (0, r.useState)(true), x = p(m2), C = !!m2 && m2.isActive("paragraph");
    (0, r.useEffect)(() => {
      if (!m2) return;
      let e3 = () => {
        f((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, s.HR)("paragraph", t3) && (!n3 || !!t3.isActive("code") || p(t3));
        })({ editor: m2, hideWhenUnavailable: n2 }));
      };
      return e3(), m2.on("selectionUpdate", e3), () => {
        m2.off("selectionUpdate", e3);
      };
    }, [m2, n2]);
    let b = (0, r.useCallback)(() => {
      if (!m2) return false;
      let e3 = (function(e4) {
        if (!e4 || !e4.isEditable || !p(e4)) return false;
        try {
          var t3, n3, l3;
          let r2 = e4.view, a2 = r2.state, i2 = a2.tr;
          if (a2.selection.empty) {
            let n4 = null == (t3 = (0, s.po)({ editor: e4, node: a2.selection.$anchor.node(1) })) ? void 0 : t3.pos;
            if (!(0, s.u1)(n4)) return false;
            i2 = i2.setSelection(c.nh.create(a2.doc, n4)), r2.dispatch(i2), a2 = r2.state;
          }
          let o2 = a2.selection, d2 = e4.chain().focus();
          if (o2 instanceof c.nh) {
            let e5 = null == (n3 = o2.node.firstChild) ? void 0 : n3.firstChild, t4 = null == (l3 = o2.node.lastChild) ? void 0 : l3.lastChild, r3 = e5 ? o2.from + e5.nodeSize : o2.from + 1, i3 = t4 ? o2.to - t4.nodeSize : o2.to - 1, s2 = a2.doc.resolve(r3), u2 = a2.doc.resolve(i3);
            d2 = d2.setTextSelection(c.U3.between(s2, u2)).clearNodes();
          } else o2.empty || (d2 = d2.clearNodes());
          return e4.isActive("paragraph") || d2.setNode("paragraph").run(), e4.chain().focus().selectTextblockEnd().run(), true;
        } catch (e5) {
          return false;
        }
      })(m2);
      return e3 && (null == l2 || l2()), e3;
    }, [m2, l2]);
    return (0, d.vC)(u, (e3) => {
      e3.preventDefault(), b();
    }, { enabled: g && x, enableOnContentEditable: !h, enableOnFormTags: true }), { isVisible: g, isActive: C, handleToggle: b, canToggle: x, label: "Text", shortcutKeys: u, Icon: a };
  }
}, 24681: (e, t, n) => {
  "use strict";
  n.d(t, { $C: () => o, H_: () => c, N3: () => d, QP: () => s });
  var l = n(80263), r = n(84392), a = n(16669), i = n(50692);
  let o = (e2) => {
    let { chunk: t2 } = e2;
    return "replace" === t2.type ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(s, { "data-insertion-type": "ai-generated", "data-feature-name": "LanguageSuggestion", children: t2.with }), (0, l.jsx)(c, { children: t2.text })] }) : "add" === t2.type ? (0, l.jsx)(s, { "data-insertion-type": "ai-generated", "data-feature-name": "LanguageSuggestion", children: t2.text }) : "remove" === t2.type ? (0, l.jsx)(c, { children: t2.text }) : (0, l.jsx)("span", { children: t2.text });
  }, s = (0, a.I4)("span", { backgroundColor: a.w4.colors.green5, color: a.w4.colors.blue12, paddingInline: (0, i.D)(2) }), c = (0, a.I4)("span", { backgroundColor: a.w4.colors.red5, color: a.w4.colors.blue12, paddingInline: (0, i.D)(2), textDecoration: "line-through", textDecorationThickness: "2px", textDecorationColor: a.w4.colors.redAlpha9 }), d = (0, a.I4)(r.P, { fontSize: (0, i.D)(16), color: a.w4.colors.blue12, wordBreak: "break-word", variants: { size: { tiny: { fontSize: (0, i.D)(12), lineHeight: (0, i.D)(24) } } } });
}, 25923: (e, t, n) => {
  "use strict";
  n.d(t, { v: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M8.29289 5.29289C8.68342 4.90237 9.31658 4.90237 9.70711 5.29289L15.7071 11.2929C16.0976 11.6834 16.0976 12.3166 15.7071 12.7071L9.70711 18.7071C9.31658 19.0976 8.68342 19.0976 8.29289 18.7071C7.90237 18.3166 7.90237 17.6834 8.29289 17.2929L13.5858 12L8.29289 6.70711C7.90237 6.31658 7.90237 5.68342 8.29289 5.29289Z", fill: "currentColor" }) });
  });
  r.displayName = "ChevronRightIcon";
}, 26409: () => {
}, 26513: (e, t, n) => {
  "use strict";
  n.d(t, { p: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M14 3C14 2.44772 14.4477 2 15 2H21C21.5523 2 22 2.44772 22 3V9C22 9.55228 21.5523 10 21 10C20.4477 10 20 9.55228 20 9V5.41421L10.7071 14.7071C10.3166 15.0976 9.68342 15.0976 9.29289 14.7071C8.90237 14.3166 8.90237 13.6834 9.29289 13.2929L18.5858 4H15C14.4477 4 14 3.55228 14 3Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M4.29289 7.29289C4.48043 7.10536 4.73478 7 5 7H11C11.5523 7 12 6.55228 12 6C12 5.44772 11.5523 5 11 5H5C4.20435 5 3.44129 5.31607 2.87868 5.87868C2.31607 6.44129 2 7.20435 2 8V19C2 19.7957 2.31607 20.5587 2.87868 21.1213C3.44129 21.6839 4.20435 22 5 22H16C16.7957 22 17.5587 21.6839 18.1213 21.1213C18.6839 20.5587 19 19.7957 19 19V13C19 12.4477 18.5523 12 18 12C17.4477 12 17 12.4477 17 13V19C17 19.2652 16.8946 19.5196 16.7071 19.7071C16.5196 19.8946 16.2652 20 16 20H5C4.73478 20 4.48043 19.8946 4.29289 19.7071C4.10536 19.5196 4 19.2652 4 19V8C4 7.73478 4.10536 7.48043 4.29289 7.29289Z", fill: "currentColor" })] });
  });
  r.displayName = "ExternalLinkIcon";
}, 26842: (e, t, n) => {
  "use strict";
  n.d(t, { d: () => a });
  var l = n(53239), r = n(10413);
  function a() {
    let e2 = (0, l.useCallback)((e3) => {
      let { message: t3, position: n2 = "bottom-center" } = e3;
      r.Ay.success(t3, { duration: 2e3, position: n2, className: "bg-green-600/50 text-white" });
    }, []), t2 = (0, l.useCallback)((e3) => {
      let { message: t3, duration: n2 = 4e3 } = e3;
      (0, r.Ay)(t3, { duration: n2, position: "bottom-center", style: { width: "800px", maxWidth: "90vw", padding: "5px", borderRadius: "8px", fontWeight: 500, border: "1px solid rgb(183, 205, 248)", backgroundColor: "rgb(245, 248, 255)", color: "rgb(0, 84, 241)" } });
    }, []);
    return { successToast: e2, errorToast: (0, l.useCallback)((e3) => {
      let { message: t3, position: n2 = "bottom-center" } = e3;
      r.Ay.error(t3, { duration: 4e3, position: n2 });
    }, []), infoToast: t2 };
  }
}, 26896: (e, t, n) => {
  "use strict";
  n.d(t, { b: () => M });
  var l = n(80263), r = n(44020), a = n(1405), i = n(50309), o = n(26842), s = n(30131), c = n(80208), d = n(20812), u = n(33802), p = n(31951), m = n(21647), h = n(32245), g = n(894), f = n(53239), x = n(73231), C = n(27232), b = n(55098), v = n(3578), w = n(49651), y = n(19366), j = n(95761), I = n(26513);
  let N = (0, f.memo)((e2) => {
    let { color: t2 = "#5D6A81", ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 80 64", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M6.025 8.35C6.0125 8.25 6 8.1375 6 8.0375V8.0125C6 6.9125 6.9 6.0125 8 6.0125C8.1125 6.0125 8.2375 6.025 8.35 6.0375C9.2875 6.2 10 7.025 10 8.0125C10 9.1125 9.1 10.0125 8 10.0125C7.0125 10.0125 6.1875 9.3 6.025 8.3625V8.35ZM0 8C0 11.3625 2.0625 14.2375 5 15.4125V28.575C2.0625 29.7625 0 32.6375 0 35.9875C0 40.4 3.5875 43.9875 8 43.9875C11.3625 43.9875 14.2375 41.925 15.4125 38.9875H40.575C41.7625 41.925 44.6375 43.9875 47.9875 43.9875C52.4 43.9875 55.9875 40.4 55.9875 35.9875C55.9875 32.625 53.925 29.75 50.9875 28.575V15.4125C53.925 14.225 55.9875 11.35 55.9875 8C55.9875 3.5875 52.4 0 47.9875 0C44.625 0 41.75 2.0625 40.575 5H15.4125C14.2375 2.0625 11.3625 0 8 0C3.5875 0 0 3.5875 0 8ZM46 8C46 7.46957 46.2107 6.96086 46.5858 6.58579C46.9609 6.21071 47.4696 6 48 6C48.5304 6 49.0391 6.21071 49.4142 6.58579C49.7893 6.96086 50 7.46957 50 8C50 8.53043 49.7893 9.03914 49.4142 9.41421C49.0391 9.78929 48.5304 10 48 10C47.4696 10 46.9609 9.78929 46.5858 9.41421C46.2107 9.03914 46 8.53043 46 8ZM40.5875 11C41.4 13 43 14.6125 45 15.4125V28.575C43 29.3875 41.3875 30.9875 40.5875 32.9875H15.425C14.6125 30.9875 13.0125 29.375 11.0125 28.575V15.4125C13.0125 14.6 14.625 13 15.425 11H40.5875ZM48 34C48.5304 34 49.0391 34.2107 49.4142 34.5858C49.7893 34.9609 50 35.4696 50 36C50 36.5304 49.7893 37.0391 49.4142 37.4142C49.0391 37.7893 48.5304 38 48 38C47.4696 38 46.9609 37.7893 46.5858 37.4142C46.2107 37.0391 46 36.5304 46 36C46 35.4696 46.2107 34.9609 46.5858 34.5858C46.9609 34.2107 47.4696 34 48 34ZM10 36C10 36.9875 9.2875 37.8125 8.35 37.975C8.25 37.9875 8.1375 38 8.0375 38H8.0125C6.9125 38 6.0125 37.1 6.0125 36C6.0125 35.8875 6.025 35.7625 6.0375 35.65C6.2 34.7125 7.025 34 8.0125 34C9.1125 34 10.0125 34.9 10.0125 36H10ZM64.5875 31C65.4 33 67 34.6125 69 35.4125V48.575C67 49.3875 65.3875 50.9875 64.5875 52.9875H39.425C38.6125 50.9875 37.0125 49.375 35.0125 48.575V45.9875H29.0125V48.575C26.075 49.7625 24.0125 52.6375 24.0125 55.9875C24.0125 60.4 27.6 63.9875 32.0125 63.9875C35.375 63.9875 38.25 61.925 39.425 58.9875H64.5875C65.775 61.925 68.65 63.9875 72 63.9875C76.4125 63.9875 80 60.4 80 55.9875C80 52.625 77.9375 49.75 75 48.575V35.4125C77.9375 34.225 80 31.35 80 28C80 23.5875 76.4125 20 72 20C68.6375 20 65.7625 22.0625 64.5875 25H58V26.2C59.3375 27.5625 60.3875 29.1875 61.075 31H64.575H64.5875ZM72 30C71.4696 30 70.9609 29.7893 70.5858 29.4142C70.2107 29.0391 70 28.5304 70 28C70 27.4696 70.2107 26.9609 70.5858 26.5858C70.9609 26.2107 71.4696 26 72 26C72.5304 26 73.0391 26.2107 73.4142 26.5858C73.7893 26.9609 74 27.4696 74 28C74 28.5304 73.7893 29.0391 73.4142 29.4142C73.0391 29.7893 72.5304 30 72 30ZM33.975 56.3375C33.9389 56.6042 33.8494 56.8608 33.7117 57.092C33.5741 57.3232 33.3912 57.5243 33.1741 57.6832C32.9569 57.8421 32.7099 57.9556 32.4479 58.0168C32.1858 58.0779 31.9142 58.0856 31.6491 58.0393C31.384 57.9931 31.131 57.8938 30.9052 57.7474C30.6794 57.601 30.4855 57.4106 30.335 57.1875C30.1845 56.9644 30.0806 56.7133 30.0295 56.4491C29.9784 56.1849 29.9811 55.9131 30.0375 55.65C30.0736 55.3833 30.1631 55.1267 30.3008 54.8955C30.4384 54.6642 30.6213 54.4632 30.8384 54.3043C31.0556 54.1454 31.3026 54.0319 31.5646 53.9707C31.8266 53.9095 32.0983 53.9019 32.3634 53.9482C32.6285 53.9944 32.8815 54.0937 33.1073 54.2401C33.3331 54.3865 33.527 54.5769 33.6775 54.8C33.828 55.0231 33.9319 55.2742 33.983 55.5384C34.0341 55.8026 34.0314 56.0744 33.975 56.3375ZM71.6625 57.9625C70.725 57.8 70.0125 56.975 70.0125 55.9875C70.0125 54.8875 70.9125 53.9875 72.0125 53.9875C73 53.9875 73.825 54.7 73.9875 55.6375V55.65C74 55.7625 74.0125 55.875 74.0125 55.9875C74.0125 57.0875 73.1125 57.9875 72.0125 57.9875C71.9 57.9875 71.775 57.975 71.6625 57.9625Z", fill: t2 }) });
  });
  N.displayName = "ObjectUngroupIcon";
  let k = (e2) => {
    var t2, n2, r2, a2, i2, o2, s2, c2, d2, u2, p2, m2;
    let { handleCitationClick: h2, citationDetails: g2, citationSchema: k2, citationMode: E2, onCitationModeChange: S2 } = e2, [M2, L] = (0, f.useState)(0), [A, H] = (0, f.useState)(250), T = g2.length, Z = null != (d2 = null == k2 || null == (n2 = k2.locales) || null == (t2 = n2["en-GB"]) ? void 0 : t2.itemTypes) ? d2 : {}, V = null != (u2 = null == k2 || null == (r2 = k2.csl) ? void 0 : r2.types) ? u2 : {}, B = (0, f.useCallback)(() => {
      H(250), L((e3) => e3 > 0 ? e3 - 1 : T - 1);
    }, [T]), G = (0, f.useCallback)(() => {
      H(250), L((e3) => e3 < T - 1 ? e3 + 1 : 0);
    }, [T]), W = (0, f.useCallback)((e3) => {
      let t3 = (0, b.Y)(e3);
      return null == t3 ? void 0 : t3.map((e4) => [e4.given, e4.family].filter(Boolean).join(" ")).join(", ");
    }, []), F = (e3) => {
      var t3, n3;
      let l2 = null == e3 ? void 0 : e3.type;
      if (!l2) return null;
      let r3 = null == (t3 = V[l2]) ? void 0 : t3[0];
      return r3 ? Z[r3] : null != (n3 = Z[l2]) ? n3 : l2;
    }, O = null != (p2 = null == g2 || null == (a2 = g2[M2]) ? void 0 : a2.abstract) ? p2 : "", P = O.length > 250, D = (0, f.useMemo)(() => 250 === A && P ? O.slice(0, 250) : O, [O, A, P]), X = (0, f.useCallback)(() => {
      H((e3) => 250 === e3 ? O.length : 250);
    }, [O.length]);
    if ((0, f.useEffect)(() => {
      L(0), H(250);
    }, [g2]), 0 === g2.length) return (0, l.jsx)("div", { className: "rounded-md shadow-[0px_5px_28px_-12px_rgba(0,78,223,0.41)] w-full max-w-full sm:max-w-md md:max-w-lg  min-h-[300px] bg-[#051E57]", children: (0, l.jsx)("div", { className: "flex flex-col items-start gap-[6px] p-[14px]", children: (0, l.jsx)("p", { className: "w-full font-light text-[12px] leading-normal font-inherit text-white", children: "Error fetching citation details" }) }) });
    if (0 === g2.length) return (0, l.jsx)("div", { className: "rounded-md shadow-lg w-full min-h-[300px] bg-[#051E57] flex items-center justify-center p-4", children: (0, l.jsx)("p", { className: "text-white text-sm font-light", children: "Error fetching citation details" }) });
    let _ = g2[M2], U = (null == _ ? void 0 : _.type) === "webpage";
    return (0, l.jsx)(C.Zp, { className: "rounded-md shadow-[0px_5px_28px_-12px_rgba(0,78,223,0.41)] w-full max-w-[500px]  bg-white border border-[#E4EAF7]", children: _ && (0, l.jsx)("div", { className: "px-4", children: (0, l.jsxs)(f.Fragment, { children: [(0, l.jsx)("div", { className: "flex flex-col mt-1", style: { userSelect: "text", pointerEvents: "auto" }, children: U ? (0, l.jsxs)("div", { className: "flex flex-col gap-3", children: [_.type && (0, l.jsx)(x.$n, { tooltip: "Document type", className: "!inline-block !rounded !bg-gray-4 !text-gray-11 !font-medium !uppercase !inline-flex !items-center !text-[10px] !leading-4 !py-0.5 !px-1 !min-w-[10px] !h-auto !cursor-default w-fit", children: F(_) }), (_.source_origin || _.URL) && (0, l.jsxs)("button", { onClick: () => _.URL && window.open(_.URL, "_blank"), className: "flex items-center gap-2 text-xs font-medium text-gray-11 hover:text-blue-11 cursor-pointer group transition-colors w-fit border-0 bg-transparent p-0", style: { pointerEvents: "auto" }, children: [_.URL && (0, l.jsx)("img", { src: (0, v.qP)(_.URL), alt: "favicon", className: "w-4 h-4 rounded-sm flex-shrink-0", onError: (e3) => {
      e3.currentTarget.style.display = "none";
    } }), (0, l.jsxs)("span", { className: "flex items-center gap-1", children: [_.source_origin || _.URL, (0, l.jsx)(I.p, { className: "w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" })] })] }), (0, l.jsx)("div", { className: "text-blue-12 font-medium text-[14px] leading-snug", children: _.title }), _.issued && (0, l.jsxs)("div", { className: "flex items-center gap-1 text-gray-10 text-[12px]", children: [(0, l.jsx)(j._v, { className: "w-3 h-3" }), (0, w.eN)((null == (o2 = _.issued["date-parts"]) || null == (i2 = o2[0]) ? void 0 : i2.join("-")) || "")] })] }) : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsxs)("div", { className: "flex justify-between items-center flex-wrap gap-2", children: [(0, l.jsxs)("div", { className: "flex items-center gap-2 ".concat(1 === T ? "pt-1" : ""), children: [_.source_origin && (0, l.jsxs)(x.$n, { tooltip: "Source Origin", className: "!rounded !bg-green-4 !text-green-11 !font-medium !uppercase !inline-flex !items-center !text-[10px] !leading-4 !py-0.5 !px-1 !min-w-[10px] !h-auto !cursor-default", children: [(0, l.jsx)(j.vg, { className: "w-3 h-3" }), (0, l.jsxs)("span", { className: "text-green-10", children: [" ", (0, y.l)(_.source_origin).sourceField] })] }), _.retracted && (0, l.jsx)(x.$n, { tooltip: "This paper is retracted", className: "!inline-block !rounded !bg-red-4 !text-red-11 !font-medium !uppercase !inline-flex !items-center !text-[10px] !leading-4 !py-0.5 !px-1 !min-w-[10px] !h-auto !cursor-default", children: "RETRACTED" }), _.type && (0, l.jsx)(x.$n, { tooltip: "Document type", className: "!inline-block !rounded !bg-gray-4 !text-gray-11 !font-medium !uppercase !inline-flex !items-center !text-[10px] !leading-4 !py-0.5 !px-1 !min-w-[10px] !h-auto !cursor-default", children: F(_) })] }), T > 1 && (0, l.jsxs)("div", { className: "flex justify-between items-center flex-wrap gap-2", children: [(0, l.jsxs)(x.$n, { className: "!all-[unset] !px-2 !py-1 !inline-flex !gap-1 !rounded-md !bg-white !text-gray-11 !text-xs !font-medium !cursor-pointer hover:!bg-gray-3", "data-test-id": "split-citation", onClick: () => h2("split-citation", g2), children: [(0, l.jsx)(N, { className: "w-3" }), " Split citation block"] }), (0, l.jsxs)("div", { className: "flex items-center gap-0.5text-gray-600 text-xs", children: [(0, l.jsx)("button", { className: "border-0 bg-transparent text-gray-11 cursor-pointer disabled:text-gray-6 disabled:cursor-default", onClick: B, children: (0, l.jsx)(j.ls, { className: "w-3 h-3" }) }), (0, l.jsxs)("span", { children: [M2 + 1, " of ", T] }), (0, l.jsx)("button", { className: "border-0 bg-transparent text-gray-11 cursor-pointer disabled:text-gray-6 disabled:cursor-default", onClick: G, children: (0, l.jsx)(j.yf, { className: "w-3 h-3" }) })] })] })] }), (0, l.jsx)("div", { className: "text-blue-12 font-medium text-[16px] leading-tight", children: _.title }), (0, l.jsxs)("div", { className: "flex flex-wrap items-center gap-1 text-gray-10 text-[12px]", children: [(0, l.jsxs)("div", { className: "flex items-center flex-wrap gap-1 text-gray-11 text-xs leading-4", children: [(0, l.jsx)("div", { className: "py-[3px] px-1", children: (0, l.jsx)(j.vg, { className: "w-3 h-3" }) }), ((e3) => {
      let t3 = (0, b.Y)(e3);
      if (!t3.length) return (0, l.jsx)("span", { className: "italic", children: "Author data not available" });
      let n3 = t3.slice(0, 2), r3 = t3.length - n3.length;
      return (0, l.jsxs)(l.Fragment, { children: [n3.map((e4, t4) => (0, l.jsxs)("span", { children: [e4.given, " ", e4.family, t4 < n3.length - 1 ? ", " : ""] }, t4)), r3 > 0 && (0, l.jsx)(x.$n, { className: "p-0 !bg-transparent cursor-default min-w-0 !hover:bg-trasparent", tooltip: (0, l.jsx)("div", { className: "max-w-[300px]", children: W(e3) }), children: (0, l.jsxs)("strong", { children: [" +", r3] }) })] });
    })(_)] }), _.issued && (0, l.jsxs)("div", { className: "inline-flex items-center gap-1", children: [(0, l.jsx)("div", { className: "py-[3px] px-1", children: (0, l.jsx)(j._v, { className: "w-3 h-3" }) }), (0, w.eN)((null == (c2 = _.issued["date-parts"]) || null == (s2 = c2[0]) ? void 0 : s2.join("-")) || "")] }), _["container-title"] && (0, l.jsxs)("div", { className: "inline-flex items-center gap-[5px]", children: [(0, l.jsx)("div", { className: "px-[6px]", children: (0, l.jsx)("span", { className: "block h-1 w-1 rounded-full bg-gray-9" }) }), _["container-title"]] })] }), !!D && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("p", { className: "text-blue-12 text-sm font-semibold my-1", children: "Abstract" }), (0, l.jsxs)("p", { className: "text-gray-700 text-xs  leading-relaxed overflow-y-auto max-h-[200px]", children: [D, P && (0, l.jsx)(x.$n, { className: "!contents !border-0 rounded  !text-blue-9 text-sm font-medium leading-3  !px-1 !py-1.5 !shadow-none cursor-pointer !hover:bg-blue-4 !hover:text-blue-10 !margin-0 !bg-transparent", onClick: X, "data-test-id": A > 250 ? "read-less" : "read-more", children: A > 250 ? "read less" : "...read more" })] })] })] }) }), (0, l.jsx)(R, { citationId: null != (m2 = _.id) ? m2 : "", citationDetails: g2, handleCitationClick: h2, citationMode: E2, onCitationModeChange: S2 })] }, _.id) }) });
  }, R = (0, f.memo)((e2) => {
    let { citationId: t2, citationDetails: n2, handleCitationClick: r2, citationMode: a2, onCitationModeChange: i2 } = e2;
    return (0, l.jsx)("div", { className: "flex flex-wrap justify-between w-full gap-2 py-2", children: (0, l.jsxs)("div", { className: "flex gap-2 flex-wrap", children: [(0, l.jsxs)(x.$n, { tooltip: "Edit citation details", className: " all-[unset] px-2 py-1 inline-flex gap-1 rounded-md !bg-white !text-gray-11 text-sm font-medium cursor-pointer hover:!bg-gray-3", "data-test-id": "edit-citation", onClick: () => r2("edit-citation", n2, t2), trackingProperties: { CTALabel: "Edit Citation", sectionName: "feed-cite-popup" }, children: [(0, l.jsx)(j.r9, { className: "w-4 h-4 mr-1" }), " Edit"] }), i2 && (0, l.jsxs)(x.$n, { tooltip: (0, l.jsxs)("div", { className: "max-w-[300px]", children: [(0, l.jsx)("p", { className: "m-0", children: "Use Parenthetical if quoting or paraphrasing a source." }), (0, l.jsx)("p", { className: "m-0", children: "Use Narrative if referring to a source." })] }), className: " all-[unset] px-2 py-1 inline-flex gap-1 rounded-md !bg-white !text-gray-11 text-sm font-medium cursor-pointer hover:!bg-gray-3 capitalize", "data-test-id": "toggle-citation-mode", onClick: () => i2(a2 === d.Xo.NARRATIVE ? d.Xo.PARENTHETICAL : d.Xo.NARRATIVE), children: [(0, l.jsx)(j.PQ, { className: "w-4 h-4 mr-1" }), " ", a2 === d.Xo.NARRATIVE ? d.Xo.PARENTHETICAL : d.Xo.NARRATIVE] }), (0, l.jsxs)(x.$n, { className: " all-[unset] px-2 py-1 inline-flex gap-1 rounded-md !bg-white !text-gray-11 text-sm font-medium cursor-pointer hover:!bg-gray-3", "data-test-id": "copy-citation", onClick: () => r2("copy", n2, t2), children: [(0, l.jsx)(j.bz, { className: "w-4 h-4 mr-1" }), " Copy"] }), (0, l.jsxs)(x.$n, { className: " all-[unset] px-2 py-1 inline-flex gap-1 !bg-transparent rounded-md bg-white !text-red-10 text-sm font-medium !cursor-pointer hover:!bg-red-4", "data-test-id": "delete-citation", onClick: () => r2("delete", n2, t2), color: "danger", children: [(0, l.jsx)(j.WM, { className: "w-4 h-4 mr-1" }), " Remove"] })] }) });
  });
  var E = n(56222), S = n(70868);
  let M = (e2) => {
    var t2, n2;
    let { editor: x2 } = e2, { infoToast: C2, successToast: b2, errorToast: v2 } = (0, o.d)(), { documentId: w2 } = (0, i.On)(), { generateCitationRender: y2, getCSLResourcesByStyle: j2, citationSchema: I2, setEditCitationCslObject: N2, setCitationEditorOverlay: R2 } = (0, c.h)(), { updateInlineCitations: M2 } = (0, E.k)(), [L, A] = (0, f.useState)(null), [H, T] = (0, f.useState)(d.Xo.PARENTHETICAL), [Z, V] = (0, f.useState)(false), B = x2.extensionStorage[u.A.PAPERPAL_CITATION], [G, W] = (0, f.useState)([]), F = (0, f.useRef)(""), O = (0, f.useCallback)(async (e3, t3) => {
      try {
        var n3, l2;
        let { state: r2, view: a2 } = x2, { tr: i2, selection: o2 } = r2, { $from: c2 } = o2, d2 = null != (n3 = c2.nodeAfter) ? n3 : c2.nodeBefore;
        if (!d2 || d2.type.name !== u.A.PAPERPAL_CITATION) return void console.warn("Selection is not on a citation node");
        let m2 = c2.pos, h2 = (null != (l2 = t3.map((e4) => e4.id)) ? l2 : []).filter((t4) => t4 !== e3);
        if (0 === h2.length) {
          let e4 = d2.nodeSize;
          a2.dispatch(i2.delete(m2, m2 + e4)), x2.chain().blur().run();
        } else {
          let n4 = t3.filter((t4) => t4.id !== e3), l3 = await y2({ citations: n4, style: B.citationStyle, isBiblographyRequired: false }), r3 = d2.type.create({ ...d2.attrs, id: h2.join(";"), label: (0, p.bK)(l3.inlineCitation), citations: (0, p.bK)(JSON.stringify(n4)) }, d2.content, d2.marks), o3 = i2.replaceWith(m2, m2 + d2.nodeSize, r3);
          o3 = o3.setSelection(s.nh.create(o3.doc, m2));
          let c3 = await M2({ editor: x2, transaction: o3, citationStyle: B.citationStyle });
          a2.dispatch(null != c3 ? c3 : o3);
        }
        b2({ message: "Citation removed successfully." });
      } catch (e4) {
        console.error("TipTap Error GC : deleteInlineCitation deleting inline citation ", JSON.stringify(e4));
      }
    }, [x2, y2, b2, M2, B]), P = (0, f.useCallback)(async (e3, t3) => {
      try {
        let n3 = t3.find((t4) => t4.id === e3);
        if (n3) {
          let e4 = x2.extensionStorage[u.A.PAPERPAL_CITATION], { inlineCitation: t4 } = await y2({ citations: [n3], style: e4.citationStyle, isBiblographyRequired: false });
          if (t4) {
            let e5 = (0, p.bK)(JSON.stringify([n3])), l2 = (0, m.v)(t4), r2 = '<span data-type="'.concat(u.A.PAPERPAL_CITATION, '" translate="no"  class="').concat(u.A.PAPERPAL_CITATION, '" data-id-paperpal="').concat(n3.id, '" data-label="').concat((0, p.bK)(t4), '"  data-citations="').concat(e5, '">').concat(l2, "</span>"), a2 = (0, m.v)(r2), i2 = (0, h.w)(r2, "Research");
            (0, g.x)(i2, a2), b2({ message: "Copied to clipboard" }), A(null);
          }
        }
      } catch (e4) {
        v2({ message: "unable to copy" }), console.error("TipTap Error GC: copying inline citation ", JSON.stringify(e4));
      }
    }, [x2, b2, v2, y2]), D = (0, f.useCallback)(async (e3) => {
      try {
        if (0 === e3.length) return void C2({ message: "No citations to split" });
        let t3 = x2.extensionStorage[u.A.PAPERPAL_CITATION], { state: n3 } = x2, { tr: l2, selection: r2 } = n3, { from: a2, to: i2 } = r2, o2 = (0, S.fO)(x2.getAttributes(u.A.PAPERPAL_CITATION));
        l2.delete(a2, i2);
        let s2 = a2;
        for (let n4 of e3) {
          let e4 = o2.includes(n4.id) ? d.Xo.NARRATIVE : void 0, { inlineCitation: r3 } = await y2({ citations: [n4], style: t3.citationStyle, isBiblographyRequired: false, citationMode: e4 });
          if (r3) {
            let t4 = x2.schema.nodes[u.A.PAPERPAL_CITATION];
            if (!t4) continue;
            let a3 = t4.create({ id: n4.id, label: (0, p.bK)(r3), citations: (0, p.bK)(JSON.stringify([n4])), citationMode: null != e4 ? e4 : null });
            l2.insert(s2, a3), s2 += a3.nodeSize, l2.insertText(" ", s2), s2 += 1;
          }
        }
        let c2 = await M2({ editor: x2, transaction: l2, citationStyle: t3.citationStyle });
        x2.view.dispatch(null != c2 ? c2 : l2);
      } catch (e4) {
        console.error("TipTap Error GC : splitting inline citations ", JSON.stringify(e4)), v2({ message: "Unable to split citations" });
      }
    }, [x2, v2, C2, y2, M2]), X = (0, f.useCallback)(async (e3) => {
      try {
        var t3, n3, l2;
        let { state: r2, view: a2 } = x2, { $from: i2 } = r2.selection, o2 = (null == (t3 = i2.nodeAfter) ? void 0 : t3.type.name) === u.A.PAPERPAL_CITATION ? i2.pos : i2.pos - (null != (l2 = null == (n3 = i2.nodeBefore) ? void 0 : n3.nodeSize) ? l2 : 0), c2 = r2.doc.nodeAt(o2);
        if ((null == c2 ? void 0 : c2.type.name) !== u.A.PAPERPAL_CITATION) return;
        let { inlineCitation: m2 } = await y2({ citations: JSON.parse((0, p.hb)(c2.attrs.citations)), style: B.citationStyle, citationMode: e3 }), h2 = r2.tr.setNodeMarkup(o2, void 0, { ...c2.attrs, label: (0, p.bK)(m2), citationMode: e3 === d.Xo.NARRATIVE ? e3 : null });
        h2 = h2.setSelection(s.nh.create(h2.doc, o2));
        let g2 = await M2({ editor: x2, transaction: h2, citationStyle: B.citationStyle });
        a2.dispatch(null != g2 ? g2 : h2);
      } catch (e4) {
        v2({ message: "Unable to change citation type" }), console.error("TipTap Error GC : changing citation mode ", JSON.stringify(e4));
      }
    }, [x2, v2, y2, M2, B]), _ = (0, f.useCallback)(async (e3, t3, n3) => {
      switch (e3) {
        case "delete":
          n3 && await O(n3, t3);
          break;
        case "copy":
          n3 && await P(n3, t3);
          break;
        case "split-citation":
          await D(t3);
          break;
        case "edit-citation":
          if (n3) {
            let e4 = t3.find((e5) => e5.id === n3);
            e4 && (null == N2 || N2(null != e4 ? e4 : null), R2({ mode: "csl-edit" }));
          }
      }
      null == A || A(null);
    }, [D, O, P, N2, R2]);
    (0, f.useEffect)(() => {
      var e3;
      if (!x2.isActive(u.A.PAPERPAL_CITATION)) return;
      let t3 = x2.getAttributes(u.A.PAPERPAL_CITATION), n3 = null == t3 ? void 0 : t3.id, l2 = null != (e3 = null == t3 ? void 0 : t3.citations) ? e3 : "";
      T((null == t3 ? void 0 : t3.citationMode) === d.Xo.NARRATIVE ? d.Xo.NARRATIVE : d.Xo.PARENTHETICAL), (n3 !== L || l2 !== F.current) && (A(n3), W(l2 ? JSON.parse((0, p.hb)(l2)) : []), F.current = l2), setTimeout(() => {
        let e4 = document.querySelector(".inline-citation-details-dialog");
        e4 && e4.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }, 50);
    }, [x2.state]);
    let U = (0, f.useRef)(null), [Y, z] = (0, f.useState)(false), J = (0, f.useCallback)(() => {
      let e3 = U.current;
      e3 && (clearTimeout(e3.timer), e3.timer = setTimeout(() => {
        if (document.querySelector(".inline-citation-details-dialog:hover")) return;
        U.current = null, z(false);
        let { selection: t3, tr: n3 } = x2.state;
        t3 instanceof s.nh && t3.node.type.name === u.A.PAPERPAL_CITATION && x2.view.dispatch(n3.setSelection(e3.restore && t3.from === e3.pos ? e3.restore.resolve(n3.doc) : s.U3.near(n3.doc.resolve(t3.to))));
      }, 200));
    }, [x2]);
    (0, f.useEffect)(() => {
      let e3 = x2.view.dom, t3 = (e4) => {
        var t4;
        return null == e4 || null == (t4 = e4.closest) ? void 0 : t4.call(e4, ".".concat(u.A.PAPERPAL_CITATION));
      }, n3 = (e4) => {
        var n4;
        let l3 = t3(e4.target);
        if (!l3 || l3.contains(e4.relatedTarget)) return;
        clearTimeout(null == (n4 = U.current) ? void 0 : n4.timer);
        let r2 = setTimeout(() => {
          var e5, t4, n5;
          let r3 = x2.view.posAtDOM(l3, 0);
          if ((null == (e5 = x2.state.doc.nodeAt(r3)) ? void 0 : e5.type.name) !== u.A.PAPERPAL_CITATION) return;
          let { selection: a2 } = x2.state, i2 = a2 instanceof s.nh && a2.from === r3;
          U.current = { restore: i2 ? null != (n5 = null == (t4 = U.current) ? void 0 : t4.restore) ? n5 : null : a2.getBookmark(), pos: r3 }, i2 || x2.view.dispatch(x2.state.tr.setSelection(s.nh.create(x2.state.doc, r3))), z(true);
        }, 150);
        U.current = U.current ? { ...U.current, timer: r2 } : { restore: null, pos: -1, timer: r2 };
      }, l2 = (e4) => {
        let n4 = t3(e4.target);
        n4 && !n4.contains(e4.relatedTarget) && J();
      };
      return e3.addEventListener("mouseover", n3), e3.addEventListener("mouseout", l2), () => {
        var t4;
        e3.removeEventListener("mouseover", n3), e3.removeEventListener("mouseout", l2), clearTimeout(null == (t4 = U.current) ? void 0 : t4.timer);
      };
    }, [x2, J]), (0, f.useEffect)(() => {
      1 === G.length && j2(B.citationStyle).then((e3) => {
        let { supportsNarrative: t3 } = e3;
        return V(t3);
      });
    }, [G, B.citationStyle]);
    let $ = (0, f.useCallback)(() => Y && x2.isActive(u.A.PAPERPAL_CITATION), [x2, Y]);
    return (0, l.jsx)(a.L, { shouldShow: $(), className: "inline-citation-details-dialog z-[52]", onMouseEnter: () => {
      var e3;
      return clearTimeout(null == (e3 = U.current) ? void 0 : e3.timer);
    }, onMouseLeave: J, floatingOptions: { placement: "bottom-start", middleware: [(0, r.cY)(8), (0, r.BN)({ padding: 12, boundary: null != (t2 = x2.view.dom.parentElement) ? t2 : "clippingAncestors" }), (0, r.Ej)({ boundary: null != (n2 = x2.view.dom.parentElement) ? n2 : "clippingAncestors", apply(e3) {
      let { availableWidth: t3, elements: n3 } = e3;
      n3.floating && (n3.floating.style.maxWidth = "".concat(t3, "px"));
    } })] }, children: w2 && L && (0, l.jsx)(k, { handleCitationClick: _, citationDetails: G, citationSchema: I2, citationMode: H, onCitationModeChange: 1 === G.length && Z ? X : void 0 }) });
  };
}, 27021: (e, t, n) => {
  "use strict";
  n.d(t, { C: () => f });
  var l = n(80263), r = n(44020), a = n(28705), i = n(91959), o = n(73231), s = n(27232);
  n(58631);
  var c = n(6164), d = n(12e3), u = n(85197), p = n(79002), m = n(53239), h = n(86379);
  function g(e2) {
    let { editor: t2, math: n2 } = e2, [a2, p2] = (0, m.useState)(n2.latex), g2 = (0, u.B)(), f2 = a2.trim(), x = (0, m.useMemo)(() => (function(e3, t3) {
      if (!e3.trim()) return null;
      try {
        return c.default.renderToString(e3, { displayMode: t3, throwOnError: true, strict: "ignore" });
      } catch (e4) {
        return null;
      }
    })(f2, n2.display), [f2, n2.display]), C = (0, m.useRef)(x);
    x && (C.current = x);
    let b = () => {
      t2.commands.closeMathEditor(), t2.view.focus();
    }, v = () => {
      x ? (t2.commands.saveMath(f2), t2.view.focus()) : b();
    }, w = t2.view.nodeDOM(n2.pos), { isMounted: y, ref: j, style: I, getFloatingProps: N } = (0, d.K)(true, w instanceof HTMLElement ? w : null, 50, { placement: n2.display ? "bottom" : "bottom-start", middleware: [(0, r.cY)(8), (0, r.UU)({ padding: 8 }), (0, r.BN)({ padding: 8 })], onOpenChange: (e3, t3, n3) => {
      e3 || ("escape-key" === n3 ? b() : v());
    }, dismissOptions: { outsidePress: (e3) => !(e3.target instanceof Node && (null == w ? void 0 : w.contains(e3.target))) } });
    if (!y) return null;
    let k = null != x ? x : C.current, R = f2 ? x ? "Esc to cancel" : "Can't draw this yet. Check the LaTeX." : "Type the equation in LaTeX";
    return (0, l.jsx)("div", { ref: j, style: I, ...N(), children: (0, l.jsxs)(s.Zp, { className: "math-edit", role: "dialog", "aria-label": "Edit equation", children: [k && (0, l.jsx)("div", { className: "math-edit-preview", "data-stale": x ? void 0 : "", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: k } }), (0, l.jsx)(h.A, { ref: g2, className: "math-edit-input", value: a2, onChange: (e3) => p2(e3.target.value), onKeyDown: (e3) => {
      "Enter" !== e3.key || e3.shiftKey || e3.nativeEvent.isComposing || (e3.preventDefault(), x && v());
    }, minRows: 1, maxRows: 6, spellCheck: false, autoCapitalize: "off", autoCorrect: "off", autoComplete: "off", placeholder: "\\frac{a}{b}", "aria-label": "Equation in LaTeX", "aria-invalid": !!f2 && !x }), (0, l.jsxs)("div", { className: "math-edit-footer", children: [(0, l.jsx)("span", { className: "math-edit-hint", "data-error": f2 && !x ? "" : void 0, role: "status", children: R }), (0, l.jsxs)(o.$n, { type: "button", "data-style": "primary", disabled: !x, onClick: v, trackingProperties: { CTALabel: "Save equation" }, children: ["Done", (0, l.jsx)(i.K, { className: "tiptap-button-icon" })] })] })] }) });
  }
  function f(e2) {
    let { editor: t2 } = e2, n2 = (0, p.er)({ editor: t2, selector: (e3) => {
      let { editor: t3 } = e3;
      return (null == t3 ? void 0 : t3.isEditable) ? (0, a.Ew)(t3.state) : null;
    } });
    return t2 && n2 ? (0, l.jsx)(g, { editor: t2, math: n2 }, n2.session) : null;
  }
}, 27458: (e, t, n) => {
  "use strict";
  n.d(t, { T0: () => eF });
  var l = n(80263), r = n(14665), a = n(3407), i = n(94837), o = n(97925), s = n(76272), c = n(74046), d = n(81312), u = n(56222), p = n(26896), m = n(47817), h = n(91973);
  n(52241), n(65781), n(80369), n(67271), n(57647), n(70289), n(53841), n(70569), n(79174), n(96812);
  var g = n(92041), f = n(60065), x = n(57887), C = n(75450);
  n(77262);
  var b = n(45589), v = n(17450), w = n(6361), y = n(94803), j = n(87821), I = n(43e3), N = n(88761), k = n(27021), R = n(60782), E = n(30689), S = n(50309), M = n(90448), L = n(63636), A = n(458), H = n(30846), T = n(43291), Z = n(55899), V = n(74270), B = n(87532), G = n(34333), W = n(81124), F = n(96610), O = n(61355), P = n(7544), D = n(2028), X = n(46515), _ = n(35655), U = n(43810), Y = n(79002), z = n(78188), J = n(33250), $ = n(60522), q = n(10500), K = n(89301), Q = n(36014);
  n(14302), n(28083);
  var ee = n(53239), et = n(10413);
  n(92097);
  var en = n(79808), el = n(53225), er = n(47732), ea = n(53449), ei = n(71835);
  n(90782);
  var eo = n(53093), es = n(23170), ec = n(317), ed = n(96949), eu = n(1831), ep = n(51850), em = n(8122), eh = n(20417), eg = n(68579), ef = n(77205), ex = n(93701), eC = n(22102), eb = n(26204), ev = n(16669), ew = n(78407), ey = n(32138), ej = n(77651), eI = n(81802), eN = n(58973), ek = n(48883), eR = n(30305), eE = n(73231), eS = n(27232), eM = n(91034), eL = n(85014);
  let eA = (0, ee.lazy)(() => Promise.all([n.e(10397), n.e(66171), n.e(98911), n.e(59804), n.e(61721), n.e(33327), n.e(49544), n.e(38506), n.e(69794), n.e(88639), n.e(44496), n.e(60391), n.e(82996), n.e(62806), n.e(30807), n.e(40124), n.e(83802)]).then(n.bind(n, 30807)).then((e2) => ({ default: e2.VideoPopup }))), eH = (0, ev.I4)("button", { display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", height: "32px", padding: "0 12px", borderRadius: "6px", fontWeight: "500", fontSize: "14px", lineHeight: "20px", background: "transparent", color: ev.w4.colors.blue10, border: "1px solid ".concat(ev.w4.colors.blue10), cursor: "pointer", transition: "background 0.2s ease, color 0.2s ease", "& svg": { width: "14px", height: "14px" } }), eT = (0, ee.memo)((e2) => {
    let { editor: t2, isMobileWeb: n2 } = e2, { editor: r2 } = (0, ec.l)(t2), { isEditorEmpty: a2 } = (0, es.y)(r2), { setIsWordFileDownloaded: i2, headerSlot: o2 } = (0, M.A1)(), { words: s2, selectedWords: c2 } = (0, ed.D)(r2), { authState: d2 } = (0, ek.Z)(), { user: u2 } = (0, A.Jd)(), { isPrime: p2, documentId: m2, isPrimeWriteDisabled: h2, isFreeTrialPlan: g2 } = (0, S.On)(), { isOwner: f2, isReadOnlyAccess: x2 } = u2, { updateRoute: C2, query: b2 } = (0, eg.G)(), { openCollabModal: v2, ...w2 } = b2, [y2, j2] = (0, ee.useState)(false), [I2, N2] = (0, ee.useState)(false), k2 = (0, ee.useCallback)(() => {
      N2((e3) => !e3);
    }, []), [R2, E2] = (0, ee.useState)(false), L2 = (0, ee.useCallback)(() => {
      var e3;
      E2((e4) => !e4);
      let t3 = null == (e3 = window.document.querySelector(".ProseMirror")) ? void 0 : e3.parentElement;
      t3 && t3.classList.toggle("ai-insert-active");
    }, []), { t: H2 } = (0, eh.B)("tip-tap-web-editor-v3"), [T2, Z2] = (0, ee.useState)(false), [V2, B2] = (0, ee.useState)(false), [G2, W2] = (0, ee.useState)(false), [F2, O2] = (0, ee.useState)(false), { showToast: P2 } = (0, ew._)(), { data: D2 } = (0, ep.b)(m2), { onDownload: X2, onUndo: _2, onRedo: U2, onPaperpalAIClick: Y2 } = (0, eo.Q)(r2), { productName: z2 } = (0, ef.Gz)(), J2 = (0, ee.useMemo)(() => (0, eb.e)(), []), $2 = (0, ee.useMemo)(() => "paperpal-lifesciences-for-web" === z2, [z2]), q2 = (0, ee.useMemo)(() => ("web" === z2 || "word" === z2 || $2) && !n2, [n2, z2, $2]), K2 = (0, ee.useCallback)(() => {
      r2 && (r2.commands.clearContent(), r2.chain().focus().setContent(eu.i).run(), r2.commands.focus("end", { scrollIntoView: true }), r2.commands.insertContent(" "));
    }, [r2]), Q2 = (0, ee.useCallback)(() => {
      a2 && K2();
    }, [a2, K2]), et2 = (0, ee.useCallback)(async (e3) => {
      try {
        await X2(e3), "word" === e3 && (null == i2 || i2(true));
      } catch (e4) {
        P2({ title: "Failed to download the document.", color: "danger" });
      }
    }, [X2, i2, P2]), en2 = (0, ee.useCallback)(() => {
      O2(true);
    }, []), em2 = (0, ee.useCallback)(() => {
      O2(false);
    }, []), ex2 = (0, ee.useMemo)(() => "logged in" === d2.name && !!$2 && 15 >= (d2.user.daysSinceUserCreated || 0), [d2, $2]);
    return (0, ee.useEffect)(() => {
      "logged in" !== d2.name || d2.user.showPersona || "true" !== v2 || (j2(true), C2(void 0, w2, true));
    }, [d2, v2, w2, C2]), (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("header", { id: "editor-info", className: "paperpal-editor-header rounded-t-md top-[58px]", children: (0, l.jsxs)("div", { className: "flex items-center justify-between w-full flex-wrap", children: [(0, l.jsxs)("div", { className: "flex items-center gap-1", children: [(0, l.jsx)("div", { className: "flex items-center", children: a2 ? (0, l.jsx)(eE.$n, { id: "sample-text", onClick: Q2, tooltip: H2("insert_sample_text", "Insert sample text"), className: "h-auto min-w-auto text-sm border-0 bg-gray-2 hover:bg-black/5 active:bg-black/5 font-medium mx-2 text-black px-1.5 py-1.5 rounded-md hidden font-sans md:block m-0", children: H2("sample_text", "Sample Text") }) : (0, l.jsxs)("div", { className: "flex mx-1 flex-wrap text-left", children: [(0, l.jsxs)("div", { className: "text-xs font-normal text-gray-11 leading-4", children: [s2, " ", 1 === s2 ? "word" : "words"] }), !!c2 && (0, l.jsxs)("div", { className: "text-xs font-normal text-gray-11 leading-4", children: ["\xA0| ", c2, " ", 1 === c2 ? "word " : "words ", "selected"] })] }) }), x2 && (0, l.jsx)(ey.E, { css: { fontSize: 10 }, size: "tiny", children: "View Only" }), !n2 && (0, l.jsx)("div", { className: "flex flex-row items-center pointer-events-auto", children: (0, l.jsx)("div", { className: "relative flex flex-row items-center", children: (0, l.jsx)(eL.y, {}) }) })] }), (0, l.jsxs)("div", { className: "flex items-center flex-1 justify-end", children: [(0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [o2, ex2 && (0, l.jsxs)(eH, { id: "watch-demo", onClick: en2, className: "text-sm mx-0 text-blue-10 px-2.5 py-1.5 rounded-md font-sans hidden lg:flex items-center gap-1", "data-test-id": "video-tutorial-btn", children: [(0, l.jsx)("span", { className: "text-", children: (0, l.jsx)(ej.I, { name: "play", variant: "solid", height: 11, width: 11 }) }), "Tutorial"] }), !$2 && (0, l.jsx)(eE.$n, { id: "share", onClick: () => j2(true), tooltip: "Share this document", className: "h-auto min-w-auto text-xs border-0 bg-gray-2 hover:bg-black/5 active:bg-black/5 font-large mx-0 text-gray-11 px-2 py-2 rounded-md font-sans hidden lg:block", children: (0, l.jsx)(ej.I, { name: "shareNodes", variant: "regular" }) })] }), !n2 && !$2 && !J2 && (0, l.jsx)(eR.A, {}), !p2 && !g2 && (0, l.jsx)(er.d, { disabled: I2 }), (0, l.jsxs)(eM.rI, { onOpenChange: k2, open: I2, children: [(0, l.jsx)(eM.ty, { asChild: true, children: (0, l.jsx)(eE.$n, { tooltip: !y2 && !G2 && H2("more_options", "More options"), id: "more-menu-option", className: "text-sm text-gray-12 border-none bg-gray-2 hover:bg-black/5 active:bg-black/5 font-medium m-0 text-blue-12 font-sans px-[15px] rounded-md min-w-[1] relative ml-1", children: (0, l.jsx)(ej.I, { name: "ellipsisVertical", variant: "regular" }) }) }), I2 && r2 && (0, l.jsx)(eZ, { isPrimeWriteDisabled: h2, setVersioningModalOpen: B2, editor: r2, isMobileWeb: n2, handleDownload: et2, onPaperpalAIClick: Y2, toggleAiWrittenText: L2, isAiWrittenToggleActive: R2, setIsInviteDialogOpen: j2, setIsFootprintModalOpen: W2, onCommentClick: () => C2("comments", void 0, true), isOwner: !!f2, onUndo: _2, onRedo: U2, disableUndoButton: !r2.can().undo(), disableRedoButton: !r2.can().redo(), isPrime: p2, shouldShowDownloadWithTrackChangesOption: q2, isEditorEmpty: a2, isPplsForWeb: $2 })] })] })] }) }), V2 && !n2 && (0, l.jsx)(ei.o, { isOpen: V2, onClose: () => B2(false), editor: r2 }), y2 && (0, l.jsx)(ea.InviteCollaborationModal, { isOpen: y2, documentId: m2, onClose: () => j2(false), isOwner: !!f2, collaborators: (null == D2 ? void 0 : D2.collaborators) || [] }), G2 && !n2 && (0, l.jsx)(el.Z, { isOpen: G2, onClose: () => W2(false), documentId: m2 }), F2 && (0, l.jsx)(eA, { open: F2, onClose: em2, videoUrl: "tLoc6dDjASM", title: "Welcome to Paperpal for Life Sciences!", description: "This short demo shows how you can convert your research artifacts into structured drafts in just a few steps.", footerText: "This tutorial will be available in your editor for 15 days and can be revisited anytime from the 'Help & Resources' section on the right hand sidebar.", trackingSection: "watch-demo-button", isYouTube: true }), T2 && (0, l.jsx)(eI.j, { onClose: () => Z2(false) })] });
  });
  eT.displayName = "PaperpalEditorHeader";
  let eZ = (0, ee.memo)((e2) => {
    var t2;
    let { editor: n2, isOwner: r2, isMobileWeb: a2, handleDownload: i2, onPaperpalAIClick: o2, toggleAiWrittenText: s2, isAiWrittenToggleActive: c2, setIsInviteDialogOpen: d2, setVersioningModalOpen: u2, setIsFootprintModalOpen: p2, onCommentClick: m2, onUndo: h2, onRedo: g2, disableUndoButton: f2, disableRedoButton: x2, isPrime: C2, isPrimeWriteDisabled: b2, isEditorEmpty: v2, isPplsForWeb: w2, shouldShowDownloadWithTrackChangesOption: y2 } = e2, { openDrawer: j2 } = (0, ex.OZ)(), [I2, N2] = (0, ee.useState)(false), k2 = (0, ee.useCallback)(() => {
      N2((e3) => !e3);
    }, []), { getAsset: R2 } = (0, em.Q)(), { snapshot: { versions: E2 } } = null != (t2 = null == n2 ? void 0 : n2.storage) ? t2 : { versions: [] }, { t: S2 } = (0, eh.B)("tip-tap-web-editor-v3"), M2 = (0, ee.useCallback)(() => a2 ? j2() : o2(), [a2, j2, o2]), L2 = (0, ee.useCallback)((e3) => {
      let t3 = "Macintosh" === (0, F.Dj)();
      switch (e3) {
        case "undo":
          return t3 ? "\u2318 + Z" : "Ctrl + Z";
        case "redo":
          return t3 ? "\u21E7 \u2318 + Z" : "Ctrl + Y";
        case "paperpal_ai":
          return t3 ? "\u2318 + J" : "Ctrl + J";
        default:
          return "";
      }
    }, []), { updateRoute: A2 } = (0, eg.G)(), H2 = "w-full h-auto cursor-pointer disabled:cursor-default  !justify-between  p-4 py-2.5 text-sm text-gray-12 border-0 border-gray-200 box-border bg-transparent rounded disabled:opacity-50", T2 = "w-full h-auto cursor-pointer !justify-between outline-none p-4 py-2.5 text-sm text-gray-12 border-0 border-gray-200 box-border bg-transparent rounded";
    return (0, l.jsx)(l.Fragment, { children: (0, l.jsx)(eM.SQ, { side: "bottom", align: "end", className: "rounded-xl px-0 py-1 box-shadow-none border border-gray-200", children: (0, l.jsx)(eC.o, { sectionName: "header-menu", children: (0, l.jsxs)(eS.Zp, { className: "px-0 py-2  min-w-[15rem] rounded-xl border-0 border-neutral-200", children: [(0, l.jsx)(eM._2, { className: "w-full", onClick: h2, children: (0, l.jsxs)(eE.$n, { disabled: f2, id: "undo", "data-style": "ghost", className: H2, children: [(0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "arrowRotateLeft", variant: "regular" }), S2("undo", "Undo")] }), !a2 && (0, l.jsx)("span", { className: "text-gray-9 text-xs", children: L2("undo") })] }) }), (0, l.jsx)(eM._2, { className: "w-full", onClick: g2, children: (0, l.jsxs)(eE.$n, { disabled: x2, id: "redo", "data-style": "ghost", className: H2, children: [(0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "arrowRotateRight", variant: "regular" }), S2("redo", "Redo")] }), !a2 && (0, l.jsx)("span", { className: "text-gray-9 text-xs", children: L2("redo") })] }) }), !a2 && (0, l.jsx)(eM._2, { className: "w-full", onClick: () => u2(true), children: (0, l.jsx)(eE.$n, { "data-style": "ghost", disabled: !(null == E2 ? void 0 : E2.length) || !r2, id: "document-version-history", className: H2, children: (0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "history", variant: "regular" }), S2("document_timeline", "Document Timeline")] }) }) }), !w2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(eM.$e, { className: "w-[90%] h-[1px] my-1 mx-2 bg-gray-7" }), (0, l.jsx)(eM._2, { className: "w-full", onClick: () => d2(true), children: (0, l.jsx)(eE.$n, { id: "invite-collaborator", "data-style": "ghost", className: T2, children: (0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "userGroup", variant: "light" }), S2("share", "Share")] }) }) })] }), (0, l.jsx)(eM._2, { onClick: (e3) => {
      e3.preventDefault(), k2();
    }, className: "w-full", children: (0, l.jsxs)(eE.$n, { disabled: v2 || !r2, id: "download-document", "data-style": "ghost", className: "w-full h-auto cursor-pointer disabled:cursor-default !justify-between p-4 py-2.5 text-sm text-gray-12 border-0 border-gray-200 box-border bg-transparent rounded disabled:opacity-50", children: [(0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "fileArrowDown", variant: "light" }), "Download File"] }), (0, l.jsx)(ej.I, { name: I2 ? "chevronUp" : "chevronDown", variant: "light" })] }) }), I2 && (0, l.jsxs)("div", { className: "bg-gray-2", children: [(0, l.jsx)(eM._2, { className: "w-full", onClick: () => i2("pdf"), children: (0, l.jsx)(eE.$n, { disabled: v2 || !r2, id: "export-pdf-header", "data-style": "ghost", className: H2, children: (0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "pdfFile", variant: "light" }), S2("download_as_pdf", "Download as PDF")] }) }) }), (0, l.jsx)(eM._2, { className: "w-full", onClick: () => i2("word"), children: (0, l.jsx)(eE.$n, { disabled: v2 || !r2, id: "export-word-header", "data-style": "ghost", className: H2, children: (0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "wordFile", variant: "light" }), S2("download_as_word", "Download as Word")] }) }) }), y2 && (0, l.jsx)(eM._2, { className: "w-full", onClick: () => A2("track-changes"), children: (0, l.jsx)(eE.$n, { "data-style": "ghost", disabled: v2 || !r2, id: "export-word-with-track-changes-header-button", "data-test-id": "export-word-with-track-changes-header-button", className: H2, children: (0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [C2 ? (0, l.jsx)(ej.I, { name: "wordFile", variant: "light" }) : (0, l.jsx)(eN.h, { tipInfo: "Available with prime", children: (0, l.jsx)("img", { alt: "Upgrade", src: R2("/plans-icon.png"), width: 14, height: 14 }) }), "Download with Track Changes"] }) }) })] }), (0, l.jsx)(eM.$e, { className: "w-[90%] h-[1px] my-1 mx-2 bg-gray-7" }), !b2 && (0, l.jsx)(eM._2, { className: "w-full", onClick: () => M2(), children: (0, l.jsxs)(eE.$n, { disabled: !r2, id: "paperpal-ai", "data-style": "ghost", className: T2, children: [(0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "bolt", variant: "light" }), S2("paperpal_ai", "Paperpal AI")] }), !a2 && (0, l.jsx)("span", { className: "text-gray-9 text-xs", children: L2("paperpal_ai") })] }) }), (0, l.jsx)(eM.$e, { className: "w-[90%] h-[1px] my-1 mx-2 bg-gray-7" }), (0, l.jsx)(eM._2, { className: "w-full", children: (0, l.jsx)(en.R, { toggleAiWrittenText: s2, isAiWrittenToggleActive: c2, onQuestionClick: () => p2(true) }) }), (0, l.jsx)(eM.$e, { className: "w-[90%] h-[1px] my-1 mx-2 bg-gray-7" }), (0, l.jsx)(eM._2, { className: "w-full", onClick: m2, children: (0, l.jsx)(eE.$n, { id: "view-all-comments", className: T2, "data-style": "ghost", children: (0, l.jsxs)("div", { className: "flex items-center gap-2 text-gray-12", children: [(0, l.jsx)(ej.I, { name: "messageDot", variant: "light" }), "All comments"] }) }) })] }) }) }) });
  });
  var eV = n(5638);
  function eB(e2) {
    let { text: t2 = "Connecting...", editorType: n2 } = e2;
    return (0, l.jsx)("div", { "data-style": n2, className: "spinner-container animate-pulse", children: (0, l.jsxs)("div", { className: "spinner-content gap-0.5", children: [(0, l.jsx)("span", { className: "w-4 h-4 border-2 border-solid border-blue-11 border-t-transparent rounded-full animate-spin" }), (0, l.jsx)("div", { className: "spinner-loading-text", children: t2 })] }) });
  }
  function eG(e2) {
    let { isMobileWeb: t2, documentId: n2 } = e2, [r2, a2] = (0, ee.useState)(false), { editorType: i2 } = (0, M.A1)(), { editor: o2 } = (0, ee.useContext)(Y.pl), { aiGenerationIsLoading: s2, aiGenerationIsSelection: c2, aiGenerationHasMessage: d2, isDragging: u2 } = (0, G.W)(o2), { user: { isReadOnlyAccess: m2 } } = (0, A.Jd)(), { currentCountry: g2, isFetchingCountry: f2, refetchCountry: x2 } = (0, Z.F)();
    return ((0, ee.useEffect)(() => {
      o2 && !s2 && c2 && d2 && (o2.chain().focus().aiAccept().run(), o2.commands.resetUiState());
    }, [d2, s2, c2, o2]), (0, y.q)(), o2) ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsxs)(Y.$Z, { editor: o2, role: "presentation", id: "tip-tap-editor", "data-test-id": "tip-tap-editor", disabled: d2 || s2, style: { cursor: u2 ? "grabbing" : "auto" }, children: [i2 === E.zR.DraftEditor && (0, l.jsxs)(l.Fragment, { children: [!t2 && (0, l.jsx)(eT, { isMobileWeb: t2 }), (0, l.jsx)(b.ym, {}), (0, l.jsx)(w.zN, {}), (0, l.jsx)(v.k, { openFromCTA: r2, setOpenFromCTA: a2, currentCountry: g2, isFetchingCountry: f2, refetchCountry: x2 }), (0, l.jsx)(R.k, {}), !m2 && (0, l.jsx)(eV.r, { setOpenFromCTA: a2 }), (0, l.jsx)(I.t, {}), (0, l.jsx)(N.r, {}), (0, l.jsx)(p.b, { editor: o2 })] }), (0, l.jsx)(k.C, { editor: o2 }), (0, l.jsx)(j.N, { editor: o2 })] }, i2), i2 === E.zR.DraftEditor && !m2 && !o2.isEmpty && n2 && (0, l.jsx)(h.V, { editor: o2, documentId: n2 })] }) : null;
  }
  function eW(e2) {
    let { provider: t2, ydoc: n2, updateInlineCitations: u2, placeholder: p2, shouldRunOnPersistence: h2 } = e2, { user: b2 } = (0, A.Jd)(), { setDocumentcontroller: v2, handleSelectionUpdate: w2 } = (0, H.R1)(), { editorType: y2, syncDocumentCitationStyle: j2, extraExtensions: I2, isEditable: N2, setPastedTextLength: k2, handleRedirectToLanguageTab: R2, handleRedirectToCommentThread: L2 } = (0, M.A1)(), { documentId: Z2, aiToken: G2 } = (0, S.On)(), { isMobileWeb: en2 } = (0, q.m)(), el2 = null != p2 ? p2 : en2 ? "Write or paste text to improve grammar, tone, and clarity." : "Write or paste text to improve grammar, tone, and clarity. ".concat((0, F.cX)() ? "\u2318J" : "Ctrl+J", " for AI assistance"), { generateStreamResponse: er2, generatePlainResponse: ea2 } = (0, V.V)(), { insertCitationsToLibrary: ei2 } = (0, z.J)(), { insertCitationsToDocument: eo2 } = (0, J.L)(), { documentCitationStyle: es2 } = (0, $.B)(Z2, y2 === E.zR.DraftEditor || true === j2);
    if (es2) {
      let e3 = n2.getMap("citationStyle"), t3 = e3.get("style"), l2 = true === j2 && (null == t3 ? void 0 : t3.key) !== es2.key;
      (!t3 || l2) && e3.set("style", es2);
    }
    let { formattingExtensions: ec2 } = (0, c.z)({ updateInlineCitations: u2, ydoc: n2 }), ed2 = (0, ee.useMemo)(() => [P.xg.configure({ provider: t2 }), _.Z.configure({ provider: t2, user: { id: b2.id, name: b2.name, color: b2.color } })], [t2, b2]), eu2 = (0, ee.useRef)(""), ep2 = (0, ee.useCallback)(ea2, [ea2]), em2 = (0, ee.useCallback)(er2, [er2]), eh2 = (0, ee.useMemo)(() => y2 === E.zR.DraftEditor ? [...ed2, O.Ai.configure({ token: G2, autocompletion: false, showDecorations: true, hideDecorationsOnStreamEnd: false, aiCompletionResolver: async (e3) => ep2({ option: e3 }), aiStreamResolver: async (e3) => em2({ option: e3 }), onLoading: (e3) => {
      let t3 = (0, W.B)(e3);
      e3.editor.commands.uiStateSetActiveFeature(t3, true), e3.editor.commands.uiStateUpdateResult(t3, ""), e3.editor.commands.aiGenerationSetIsLoading(true), e3.editor.commands.aiGenerationHasMessage(false);
    }, onChunk: (e3) => {
      var t3, n3, l2, r2;
      if (!(null == (t3 = e3.editor.storage.uiState) ? void 0 : t3.aiGenerationActive)) {
        null == (l2 = e3.editor.commands) || null == (n3 = l2.resetUiState) || n3.call(l2), eu2.current = "";
        return;
      }
      let a2 = null != (r2 = e3.response) ? r2 : "";
      if (!eu2.current) {
        let t4 = (0, W.B)(e3);
        eu2.current = t4, e3.editor.commands.uiStateUpdateResultRequestIds(t4), e3.editor.commands.aiGenerationSetIsLoading(true), e3.editor.commands.aiGenerationHasMessage(true);
      }
      requestAnimationFrame(() => {
        eu2.current && e3.editor.commands.uiStateUpdateResult(eu2.current, a2);
      });
    }, onSuccess: (e3) => {
      let t3 = e3.editor.storage.uiState;
      if (!(null == t3 ? void 0 : t3.aiGenerationActive)) {
        var n3, l2;
        null == (l2 = e3.editor.commands) || null == (n3 = l2.resetUiState) || n3.call(l2), eu2.current = "";
        return;
      }
      let r2 = t3.processedFinalText || e3.response, a2 = (0, W.B)(e3);
      e3.editor.commands.uiStateUpdateResult(a2, null != r2 ? r2 : ""), t3.processedFinalText = "", e3.editor.commands.aiGenerationSetIsLoading(false), e3.editor.commands.aiGenerationHasMessage(!!r2), e3.editor.commands.uiStateResetRequestId(), eu2.current = "";
    }, onError: (e3, t3) => {
      eu2.current = "";
      let { errorCode: n3, errorReason: l2 } = (0, K.F)(e3), r2 = "PAYMENT_REQUIRED" === n3 || n3 === Q.a.REWRITE_WORD_COUNT_LIMIT_EXCEEDED ? n3 : null != l2 ? l2 : "Something went wrong";
      t3.editor.commands.aiGenerationSetIsLoading(false), t3.editor.commands.aiGenerationSetError(r2), t3.editor.commands.uiStateResetRequestId();
    } }), m.d.configure({ provider: t2 }), s.jB.configure({ handleRedirect: R2 }), i.D.configure({ handleRedirectToCommentThread: L2 }), r.R.configure({ ydoc: n2 }), o.R.configure({ updateInlineCitations: u2, documentId: Z2, insertCitationsToDocument: eo2, insertCitationsToLibrary: ei2, setPastedTextLength: k2 })] : y2 === E.zR.NotesEditor ? [...ed2] : [], [G2, Z2, y2, ep2, em2, u2, L2, R2, eo2, ei2, t2, k2, n2, ed2]), eg2 = (0, Y.hG)({ immediatelyRender: false, enableContentCheck: true, shouldRerenderOnTransaction: false, autofocus: !en2, editable: N2, editorProps: { handleKeyDown: (e3, t3) => {
      if (b2.isReadOnlyAccess) return t3.preventDefault(), true;
    }, attributes: { autocomplete: "off", autocorrect: "off", autocapitalize: "off", class: (0, F.cn)("flex-1 paperpal-editor", en2 ? "pp-editor-mobile" : ""), role: "textbox", "aria-multiline": "true", "aria-label": "Write your content here" } }, extensions: [X.OV.configure({ document: n2 }), D.Ay.configure({ provider: t2 }), U.Or.configure({ placeholder: el2, emptyNodeClass: "is-empty with-slash" }), ...ec2, ...eh2, ...null != I2 ? I2 : []], onCreate: (e3) => {
      e3.editor.view.dom.setAttribute("spellcheck", "false");
    }, onSelectionUpdate: (e3) => {
      let { editor: t3 } = e3;
      w2 && w2(t3);
    }, onUpdate: (e3) => {
      let { editor: t3 } = e3, n3 = t3.state, l2 = n3.doc.textBetween(n3.selection.$from.pos - 1, n3.selection.$from.pos);
      " " === l2 && t3.isActive("superscript") && t3.chain().focus().toggleSuperscript().run(), " " === l2 && t3.isActive("subscript") && t3.chain().focus().toggleSubscript().run();
    }, onContentError: (e3) => {
      let { editor: t3, error: n3, disableCollaboration: l2 } = e3;
      if (!(null == t3 ? void 0 : t3.isEditable)) {
        console.error("Error in Editor onContentError disable: ".concat(n3)), l2();
        return;
      }
      try {
        if (window.document && "function" == typeof window.document.hasFocus && "visible" === document.visibilityState) return void console.error("Error in Editor onContentError success: ".concat(n3));
        l2(), null == t3 || t3.setEditable(false, false), setTimeout(() => {
          console.error("Error in Editor onContentError reloading : ".concat(n3)), window.location.reload();
        }, 1e3);
      } catch (e4) {
        console.error("Error in Editor in Catch : ".concat(e4));
      }
    } });
    return ((0, T.I)(n2, eg2, Z2), (0, ee.useEffect)(() => {
      eg2 && v2 && v2(eg2);
    }, [eg2, v2]), (0, ee.useEffect)(() => () => {
      null == eg2 || eg2.destroy();
    }, [eg2]), (0, B.s)(eg2, t2, h2), eg2) ? (0, l.jsxs)(Y.pl.Provider, { value: { editor: eg2 }, children: [(0, l.jsx)(eG, { isMobileWeb: en2, documentId: Z2 }), y2 === E.zR.DraftEditor && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(f.u, {}), (0, l.jsx)(x.T, {}), (0, l.jsx)(C.P, { showResizeHandles: true, cellMenu: (e3) => (0, l.jsx)(g.S, { editor: e3.editor, onMouseDown: (t3) => {
      var n3;
      return null == (n3 = e3.onResizeStart) ? void 0 : n3.call(e3, "br")(t3);
    } }) }), (0, l.jsx)(a.n, { editor: eg2 }), (0, l.jsx)(d.Z, { editor: eg2 }), (0, l.jsx)(et.l$, {})] })] }) : (0, l.jsx)(eB, { editorType: y2, text: "Initializing editor" });
  }
  function eF(e2) {
    let { collabToken: t2, placeholder: n2, aiToken: r2, documentId: a2, sessionId: i2, shouldRunOnPersistence: o2, editorSkeletonLoader: s2, shouldClearTextOnLoad: c2, indexedDBName: d2, ...u2 } = e2;
    return (0, l.jsx)(A.vu, { collabToken: t2, children: (0, l.jsx)(M.Dv, { ...u2, children: (0, l.jsx)(L.VK, { collabToken: t2, documentId: a2, shouldRunOnPersistence: o2, shouldClearTextOnLoad: c2, indexedDBName: d2, children: (0, l.jsx)(S.KH, { aiToken: r2, sessionId: i2, documentId: a2, children: (0, l.jsx)(eO, { placeholder: n2, editorSkeletonLoader: s2 }) }) }) }) });
  }
  function eO(e2) {
    let { placeholder: t2, editorSkeletonLoader: n2 } = e2, { aiToken: r2, documentId: a2, sessionId: i2 } = (0, S.On)(), { editorType: o2 } = (0, M.A1)(), { provider: s2, ydoc: c2, isSynced: d2, shouldRunOnPersistence: u2 } = (0, L.Hb)();
    return s2 && d2 && (r2 || u2) && (o2 !== E.zR.DraftEditor || i2) ? o2 === E.zR.AiDetectionEditor || o2 === E.zR.GuestEditor ? (0, l.jsx)(eP, { ydoc: c2, provider: s2, placeholder: t2, shouldRunOnPersistence: u2 }, "".concat(o2, "-").concat(a2)) : (0, l.jsx)(eD, { ydoc: c2, provider: s2, placeholder: t2, shouldRunOnPersistence: u2 }, "".concat(o2, "-").concat(a2)) : null != n2 ? n2 : (0, l.jsx)(eB, { editorType: o2, text: "Initializing the editor..." });
  }
  let eP = (e2) => (0, l.jsx)(eW, { ...e2 }), eD = (e2) => {
    let { updateInlineCitations: t2 } = (0, u.k)();
    return (0, l.jsx)(eW, { ...e2, updateInlineCitations: t2 });
  };
}, 28705: (e, t, n) => {
  "use strict";
  n.d(t, { Ew: () => s, Qz: () => c });
  var l = n(68102), r = n(30131), a = n(46061);
  let i = (e2) => (null == e2 ? void 0 : e2.type.name) === "inlineMath" || (null == e2 ? void 0 : e2.type.name) === "blockMath", o = (0, a.f)("paperpalMathEdit", i, "math-node--editing");
  function s(e2) {
    var t2;
    let n2 = o.edited(e2);
    return n2 && { pos: n2.pos, session: n2.session, latex: String(null != (t2 = n2.node.attrs.latex) ? t2 : ""), display: "blockMath" === n2.node.type.name };
  }
  let c = l.YY.create({ name: "paperpalMathEditing", priority: 1e3, addCommands: () => ({ editMath: (e2) => (t2) => {
    let { state: n2, tr: l2, dispatch: r2, editor: a2 } = t2;
    return !!a2.isEditable && !!i(n2.doc.nodeAt(e2)) && (null == r2 || r2(o.open(l2, e2)), true);
  }, saveMath: (e2) => (t2) => {
    let { state: n2, tr: l2, dispatch: r2 } = t2, a2 = s(n2);
    return !!a2 && (a2.latex !== e2 && l2.setNodeAttribute(a2.pos, "latex", e2), null == r2 || r2(o.close(l2, a2.pos)), true);
  }, closeMathEditor: () => (e2) => {
    let { state: t2, tr: n2, dispatch: l2 } = e2, r2 = s(t2);
    return !!r2 && (null == l2 || l2(o.close(n2, r2.pos)), true);
  } }), addKeyboardShortcuts: () => ({ Enter: (e2) => {
    let { editor: t2 } = e2, { selection: n2 } = t2.state;
    return n2 instanceof r.nh && i(n2.node) && t2.commands.editMath(n2.from);
  } }), addProseMirrorPlugins() {
    return [o.plugin((e2, t2, n2, l2, r2, a2) => {
      let o2 = r2.metaKey || r2.ctrlKey || r2.shiftKey || r2.altKey;
      return !!a2 && !!e2.editable && !!i(n2) && !r2.button && !o2 && this.editor.commands.editMath(l2);
    })];
  } });
}, 29250: (e, t, n) => {
  "use strict";
  n.d(t, { r: () => p });
  var l = n(80263), r = n(73231), a = n(27232), i = n(91034), o = n(93776), s = n(317), c = n(79002), d = n(53239);
  let u = [{ label: "Smaller", value: "12px" }, { label: "Small", value: "14px" }, { label: "Medium", value: "" }, { label: "Large", value: "18px" }, { label: "Extra Large", value: "24px" }], p = (0, d.forwardRef)((e2, t2) => {
    let { editor: n2, hideWhenUnavailable: p2 = false, blockTypes: m, onOpenChange: h, children: g, alwaysVisible: f = false, ...x } = e2, { editor: C } = (0, s.l)(n2), b = (0, c.er)({ editor: C, selector: (e3) => {
      var t3, n3;
      return e3 ? { currentSize: (null == e3 || null == (n3 = e3.editor) || null == (t3 = n3.getAttributes("textStyle")) ? void 0 : t3.fontSize) || void 0 } : { currentSize: void 0 };
    } }), v = u.find((e3) => e3.value === (null == b ? void 0 : b.currentSize)), w = (null == v ? void 0 : v.label.split(" ")[0]) || "Medium", { isVisible: y, canToggle: j, isOpen: I, handleOpenChange: N, label: k, Icon: R } = (0, o.O_)({ editor: C, hideWhenUnavailable: p2, blockTypes: m, onOpenChange: h }), E = (0, d.useCallback)((e3) => {
      if (C) return e3 && 0 !== e3.length ? C.chain().focus().setFontSize(e3).run() : C.chain().focus().unsetFontSize().run();
    }, [C]), S = (0, d.useCallback)((e3) => () => {
      E(e3), N(false);
    }, [N, E]);
    return y || f ? (0, l.jsxs)(i.rI, { open: I, onOpenChange: N, children: [(0, l.jsx)(i.ty, { asChild: true, children: (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", disabled: !j, "data-disabled": !j, role: "button", tabIndex: -1, "aria-label": k, tooltip: "Text size", ...x, ref: t2, children: null != g ? g : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-button-text", children: w }), (0, l.jsx)(R, { className: "tiptap-button-dropdown-small" })] }) }) }), (0, l.jsx)(i.SQ, { align: "start", children: (0, l.jsx)(a.Zp, { children: (0, l.jsx)(a.bw, { children: (0, l.jsxs)(a.Vt, { children: [(0, l.jsx)(a.kF, { children: "Font size" }), (0, l.jsx)(r.e2, { children: u.map((e3, t3) => (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(r.$n, { onClick: S(e3.value), type: "button", "data-style": "ghost", role: "button", tabIndex: -1, "aria-label": e3.label, className: "!justify-start", children: (0, l.jsx)("span", { style: { fontSize: e3.value }, children: e3.label }) }, "".concat(e3.label, "_").concat(e3.value)) }, t3)) })] }) }) }) })] }) : null;
  });
  p.displayName = "FontSizePicker";
}, 30800: (e, t, n) => {
  "use strict";
  n.d(t, { S: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 8 10", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8418)", children: (0, l.jsx)("path", { d: "M0.5625 0.9375C0.250781 0.9375 0 1.18828 0 1.5C0 1.81172 0.250781 2.0625 0.5625 2.0625H6.1875C6.49922 2.0625 6.75 1.81172 6.75 1.5C6.75 1.18828 6.49922 0.9375 6.1875 0.9375H0.5625ZM0.5625 3.9375C0.250781 3.9375 0 4.18828 0 4.5C0 4.81172 0.250781 5.0625 0.5625 5.0625H9.9375C10.2492 5.0625 10.5 4.81172 10.5 4.5C10.5 4.18828 10.2492 3.9375 9.9375 3.9375H0.5625ZM0 7.5C0 7.81172 0.250781 8.0625 0.5625 8.0625H6.1875C6.49922 8.0625 6.75 7.81172 6.75 7.5C6.75 7.18828 6.49922 6.9375 6.1875 6.9375H0.5625C0.250781 6.9375 0 7.18828 0 7.5ZM0.5625 9.9375C0.250781 9.9375 0 10.1883 0 10.5C0 10.8117 0.250781 11.0625 0.5625 11.0625H9.9375C10.2492 11.0625 10.5 10.8117 10.5 10.5C10.5 10.1883 10.2492 9.9375 9.9375 9.9375H0.5625Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8418", children: (0, l.jsx)("rect", { width: "10.5", height: "12", fill: "white" }) }) })] });
  });
  r.displayName = "AlignLeftIcon";
}, 30879: () => {
}, 31259: (e, t, n) => {
  "use strict";
  n.d(t, { _: () => o });
  var l = n(68579), r = n(89301), a = n(66685), i = n(53239);
  let o = (e2) => {
    let { showToast: t2 } = e2, n2 = (0, i.useRef)(""), [o2, s] = (0, i.useState)(false), { updateRoute: c } = (0, l.G)(), d = (0, i.useCallback)((e3) => {
      s(false), n2.current = "", t2({ title: "Error while processing file", description: (0, r.F)(e3).errorReason || "Something went wrong during processing chat. Please try again.", color: "danger" }), console.error("Functional error: Error occurred while processing chat with PDF file in research tab");
    }, [t2]), u = (0, i.useCallback)(async (e3) => {
      (0, a.UK)(e3.map((e4) => ({ uploadId: e4.uploadId, citationId: e4.citationId, name: e4.name, type: e4.type, parentItemId: e4.parentItemId, resourceType: e4.citationId ? "RESEARCH" : "LIBRARY" }))), await c("agents");
    }, [c]);
    return { progress: 1, startChatWithPdf: (0, i.useCallback)(async (e3, t3, l2) => {
      if (!e3) return void d(Error("No citation IDs provided"));
      n2.current = t3;
      try {
        s(true), await u(l2 ? [l2] : [{ name: "Research paper.pdf", type: "application/pdf", citationId: e3 }]);
      } catch (e4) {
        (0, a.co)(), d(e4);
      } finally {
        s(false);
      }
    }, [d, u]), startChatWithLibraryCitationAttachments: (0, i.useCallback)(async (e3, t3) => {
      if (!e3 || 0 === e3.length) return void d(Error("No attachments provided"));
      n2.current = t3;
      try {
        s(true), await u(e3);
      } catch (e4) {
        (0, a.co)(), d(e4);
      } finally {
        s(false);
      }
    }, [d, u]), clickedSourceDocId: n2.current, isProcessingChatWithPdf: o2 };
  };
}, 32563: (e, t, n) => {
  "use strict";
  n.d(t, { V_: () => m, UH: () => g });
  var l = n(7113), r = n(99637), a = n(80263), i = n(53239);
  let o = (0, i.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, a.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, a.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 6C2 4.89543 2.89543 4 4 4H8C9.10457 4 10 4.89543 10 6V10C10 11.1046 9.10457 12 8 12H4C2.89543 12 2 11.1046 2 10V6ZM8 6H4V10H8V6Z", fill: "currentColor" }), (0, a.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.70711 14.2929C10.0976 14.6834 10.0976 15.3166 9.70711 15.7071L5.70711 19.7071C5.31658 20.0976 4.68342 20.0976 4.29289 19.7071L2.29289 17.7071C1.90237 17.3166 1.90237 16.6834 2.29289 16.2929C2.68342 15.9024 3.31658 15.9024 3.70711 16.2929L5 17.5858L8.29289 14.2929C8.68342 13.9024 9.31658 13.9024 9.70711 14.2929Z", fill: "currentColor" }), (0, a.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 6C12 5.44772 12.4477 5 13 5H21C21.5523 5 22 5.44772 22 6C22 6.55228 21.5523 7 21 7H13C12.4477 7 12 6.55228 12 6Z", fill: "currentColor" }), (0, a.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 12C12 11.4477 12.4477 11 13 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H13C12.4477 13 12 12.5523 12 12Z", fill: "currentColor" }), (0, a.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 18C12 17.4477 12.4477 17 13 17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H13C12.4477 19 12 18.5523 12 18Z", fill: "currentColor" })] });
  });
  o.displayName = "ListTodoIcon";
  var s = n(317), c = n(96610), d = n(30131);
  let u = { bulletList: l.k, orderedList: r.d, taskList: o }, p = { bulletList: "Bullet List", orderedList: "Ordered List", taskList: "Task List" }, m = { bulletList: "mod+shift+8", orderedList: "mod+shift+7", taskList: "mod+shift+9" };
  function h(e2, t2) {
    let n2 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
    if (!e2 || !e2.isEditable || !(0, c.HR)(t2, e2) || (0, c.ee)(e2, ["image"])) return false;
    if (!n2) switch (t2) {
      case "bulletList":
        return e2.can().toggleBulletList();
      case "orderedList":
        return e2.can().toggleOrderedList();
      case "taskList":
        return e2.can().toggleList("taskList", "taskItem");
      default:
        return false;
    }
    if (!(0, c.k)(e2, ["paragraph", "heading", "bulletList", "orderedList", "taskList", "blockquote", "codeBlock"])) return false;
    switch (t2) {
      case "bulletList":
        return e2.can().toggleBulletList() || e2.can().clearNodes();
      case "orderedList":
        return e2.can().toggleOrderedList() || e2.can().clearNodes();
      case "taskList":
        return e2.can().toggleList("taskList", "taskItem") || e2.can().clearNodes();
      default:
        return false;
    }
  }
  function g(e2) {
    let { editor: t2, type: n2, hideWhenUnavailable: l2 = false, onToggled: r2 } = e2, { editor: a2 } = (0, s.l)(t2), [o2, g2] = (0, i.useState)(true), f = h(a2, n2), x = (function(e3, t3) {
      if (!e3 || !e3.isEditable) return false;
      switch (t3) {
        case "bulletList":
          return e3.isActive("bulletList");
        case "orderedList":
          return e3.isActive("orderedList");
        case "taskList":
          return e3.isActive("taskList");
        default:
          return false;
      }
    })(a2, n2);
    return (0, i.useEffect)(() => {
      if (!a2) return;
      let e3 = () => {
        g2((function(e4) {
          let { editor: t3, type: n3, hideWhenUnavailable: l3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, c.HR)(n3, t3) && (!l3 || !!t3.isActive("code") || h(t3, n3));
        })({ editor: a2, type: n2, hideWhenUnavailable: l2 }));
      };
      return e3(), a2.on("selectionUpdate", e3), () => {
        a2.off("selectionUpdate", e3);
      };
    }, [a2, n2, l2]), { isVisible: o2, isActive: x, handleToggle: (0, i.useCallback)(() => {
      if (!a2) return false;
      let e3 = (function(e4, t3) {
        if (!e4 || !e4.isEditable || !h(e4, t3)) return false;
        try {
          var n3, l3, r3;
          let a3 = e4.view, i2 = a3.state, o3 = i2.tr;
          if (i2.selection.empty) {
            let t4 = null == (n3 = (0, c.po)({ editor: e4, node: i2.selection.$anchor.node(1) })) ? void 0 : n3.pos;
            if (!(0, c.u1)(t4)) return false;
            o3 = o3.setSelection(d.nh.create(i2.doc, t4)), a3.dispatch(o3), i2 = a3.state;
          }
          let s2 = i2.selection, u2 = e4.chain().focus();
          if (s2 instanceof d.nh) {
            let e5 = null == (l3 = s2.node.firstChild) ? void 0 : l3.firstChild, t4 = null == (r3 = s2.node.lastChild) ? void 0 : r3.lastChild, n4 = e5 ? s2.from + e5.nodeSize : s2.from + 1, a4 = t4 ? s2.to - t4.nodeSize : s2.to - 1, o4 = i2.doc.resolve(n4), c2 = i2.doc.resolve(a4);
            u2 = u2.setTextSelection(d.U3.between(o4, c2)).clearNodes();
          } else s2.empty || (u2 = u2.clearNodes());
          if (e4.isActive(t3)) u2.liftListItem("listItem").lift("bulletList").lift("orderedList").lift("taskList").run();
          else {
            let e5 = { bulletList: () => u2.toggleBulletList(), orderedList: () => u2.toggleOrderedList(), taskList: () => u2.toggleList("taskList", "taskItem") }[t3];
            if (!e5) return false;
            e5().run();
          }
          return e4.chain().focus().selectTextblockEnd().run(), true;
        } catch (e5) {
          return false;
        }
      })(a2, n2);
      return e3 && (null == r2 || r2()), e3;
    }, [a2, n2, r2]), canToggle: f, label: p[n2], shortcutKeys: m[n2], Icon: u[n2] };
  }
}, 32743: (e, t, n) => {
  "use strict";
  n.d(t, { S: () => r });
  var l = n(75121);
  async function r(e2, t2) {
    let n2 = await (0, l.y)(e2, { gfm: true, breaks: false, math: null == t2 ? void 0 : t2.math });
    return n2.replace(/<br\s*\/?>/gi, "").replace(/\n\n+/g, "\n").replace(/\n/g, "").trim();
  }
}, 32794: (e, t, n) => {
  "use strict";
  n.d(t, { HJ: () => p, ZZ: () => u, gb: () => d });
  var l = n(54078), r = n(80843), a = n(63159), i = n(317), o = n(14631), s = n(96610), c = n(53239);
  function d(e2, t2) {
    var n2;
    return null != (n2 = t2.find((t3) => t3.value === e2)) ? n2 : { value: e2, label: e2 };
  }
  function u() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3, [t2, n2] = (0, c.useState)([]), [l2, r2] = (0, c.useState)(false);
    return (0, c.useEffect)(() => {
      try {
        let t3 = localStorage.getItem("tiptapRecentlyUsedColors");
        if (t3) {
          let l3 = JSON.parse(t3);
          n2(l3.slice(0, e2));
        }
      } catch (e3) {
        console.error("Failed to load stored colors:", e3);
      } finally {
        r2(true);
      }
    }, [e2]), { recentColors: t2, addRecentColor: (0, c.useCallback)((t3) => {
      let { type: l3, label: r3, value: a2 } = t3;
      n2((t4) => {
        let n3 = t4.filter((e3) => e3.type !== l3 || e3.value !== a2), i2 = [{ type: l3, label: r3, value: a2 }, ...n3].slice(0, e2);
        try {
          localStorage.setItem("tiptapRecentlyUsedColors", JSON.stringify(i2));
        } catch (e3) {
          console.error("Failed to store colors:", e3);
        }
        return i2;
      });
    }, [e2]), isInitialized: l2 };
  }
  function p(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, onColorChanged: d2 } = e2 || {}, { editor: u2 } = (0, i.l)(t2), [p2, m] = (0, c.useState)(true), h = (0, s.qi)("textStyle", u2), g = (0, s.qi)("highlight", u2), f = (0, o.o9)(u2, "textStyle") || {}, x = (0, o.o9)(u2, "highlight") || {}, C = (0, a.XY)(u2) || (0, r.ae)(u2);
    return (0, c.useEffect)(() => {
      if (!u2) return;
      let e3 = () => {
        m((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && (!n3 || !!t3.isActive("code") || (0, a.XY)(t3) || (0, r.ae)(t3));
        })({ editor: u2, hideWhenUnavailable: n2 }));
      };
      return e3(), u2.on("selectionUpdate", e3), () => {
        u2.off("selectionUpdate", e3);
      };
    }, [u2, n2, g, h]), { isVisible: p2, canToggle: C, activeTextStyle: f, activeHighlight: x, handleColorChanged: (0, c.useCallback)((e3) => {
      let { type: t3, label: n3, value: l2 } = e3;
      null == d2 || d2({ type: t3, label: n3, value: l2 });
    }, [d2]), label: "Text color", Icon: l.j };
  }
}, 33250: (e, t, n) => {
  "use strict";
  n.d(t, { L: () => o });
  var l = n(78773), r = n(53239), a = n(78370);
  let i = () => {
    let { webApiClient: e2 } = (0, a.p)();
    return async function(t2) {
      let n2 = t2.sourceDocIds.join("&sourceDocIds=");
      return await e2.put("/api/v1/citation/document/".concat(t2.documentId, "/source-docs?sourceDocIds=").concat(n2));
    };
  }, o = () => {
    let e2 = i(), t2 = (0, l.useMutation)({ mutationFn: e2, retry: false });
    return { insertCitationsToDocument: (0, r.useCallback)(async (e3, n2) => {
      await t2.mutateAsync({ documentId: e3, sourceDocIds: n2 });
    }, [t2]) };
  };
}, 33300: (e, t, n) => {
  "use strict";
  n.d(t, { p: () => s });
  var l = n(78773), r = n(97470), a = n(53239), i = n(78370), o = n(75568);
  let s = (e2, t2, n2) => {
    let [s2, c] = (0, a.useState)(), { webApiClient: d } = (0, i.p)(), { updateSubscriptionQuery: u } = (0, o.U)(), p = async (l2) => {
      let a2 = "submissionId" in l2;
      if (!a2) {
        let { statement: e3, context: t3 } = l2;
        e3 && t3 || console.error("Select and cite error: Statement or context missing.");
      }
      try {
        let i2, o2 = "/api/v2/citation/recommendation";
        a2 && l2.sortBy && (o2 += "?sortBy=".concat(l2.sortBy));
        let s3 = a2 ? { submissionId: l2.submissionId } : { ...l2, ...n2 && { source: n2 } }, p2 = await d.post(o2, s3);
        try {
          i2 = r.T.parse(p2);
        } catch (e3) {
          throw console.error("Select and cite error: Failed to parse recommendation response", JSON.stringify(e3)), Error("Invalid response format");
        }
        return c(i2), e2 && (e2.current = i2.submissionId), t2 && (t2.current = i2.requestId), i2.balance && u(i2.balance, "researchBalance"), i2;
      } catch (e3) {
        throw t2 && (t2.current = void 0), console.error("Select and cite error: Error while fetching suggested papers", JSON.stringify(e3)), e3;
      }
    }, m = (0, l.useMutation)({ mutationKey: ["research-recommended-papers"], mutationFn: p, retry: false });
    return { mutate: m.mutate, isLoading: m.isLoading, error: m.error, suggestedPapers: s2, setSuggestedPapers: c };
  };
}, 33617: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10 12C10 10.8954 10.8954 10 12 10C13.1046 10 14 10.8954 14 12C14 13.1046 13.1046 14 12 14C10.8954 14 10 13.1046 10 12Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10 5C10 3.89543 10.8954 3 12 3C13.1046 3 14 3.89543 14 5C14 6.10457 13.1046 7 12 7C10.8954 7 10 6.10457 10 5Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10 19C10 17.8954 10.8954 17 12 17C13.1046 17 14 17.8954 14 19C14 20.1046 13.1046 21 12 21C10.8954 21 10 20.1046 10 19Z", fill: "currentColor" })] });
  });
  r.displayName = "MoreVerticalIcon";
}, 33624: (e, t, n) => {
  "use strict";
  n.d(t, { U: () => i });
  var l = n(80263);
  function r(e2) {
    let { keys: t2, className: n2 } = e2;
    return t2 && 0 !== t2.length ? (0, l.jsx)("div", { className: "shortcut-key-display ".concat(n2 || ""), children: t2.map((e3, n3) => (0, l.jsxs)("span", { children: [(0, l.jsx)("kbd", { className: "shortcut-key", children: e3 }), n3 < t2.length - 1 && (0, l.jsx)("span", { className: "shortcut-separator", children: "+" })] }, "".concat(e3, "-").concat(n3))) }) : null;
  }
  n(48055);
  var a = n(96610);
  let i = (0, n(53239).memo)(function(e2) {
    let { label: t2, shortcutKeys: n2, className: i2 = "" } = e2;
    if (!n2) return (0, l.jsx)("span", { children: t2 });
    let o = (0, a.wi)({ shortcutKeys: n2 });
    return (0, l.jsxs)("div", { className: "flex flex-col gap-2 items-center text-xs ".concat(i2), children: [(0, l.jsx)("div", { children: t2 }), (0, l.jsx)(r, { keys: o })] });
  });
  i.displayName = "ShortcutTooltip";
}, 34306: (e, t, n) => {
  "use strict";
  n.d(t, { Hr: () => c, jz: () => u });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M12 2L11.9962 2.00001C9.22213 2.01045 6.55946 3.0929 4.56496 5.02104L4.55289 5.0329L4 5.58579V3C4 2.44772 3.55228 2 3 2C2.44772 2 2 2.44772 2 3V8C2 8.55228 2.44772 9 3 9H8C8.55228 9 9 8.55228 9 8C9 7.44772 8.55228 7 8 7H5.41422L5.96097 6.45325C7.58329 4.88786 9.7473 4.00897 12.0019 4.00001C13.5835 4.00038 15.1295 4.46955 16.4446 5.34825C17.7602 6.2273 18.7855 7.47673 19.391 8.93854C19.9965 10.4003 20.155 12.0089 19.8463 13.5607C19.5376 15.1126 18.7757 16.538 17.6569 17.6569C16.538 18.7757 15.1126 19.5376 13.5607 19.8463C12.0089 20.155 10.4003 19.9965 8.93853 19.391C7.47672 18.7855 6.22729 17.7602 5.34824 16.4446C4.46919 15.129 4 13.5823 4 12C4 11.4477 3.55228 11 3 11C2.44772 11 2 11.4477 2 12C2 13.9778 2.58649 15.9112 3.6853 17.5557C4.78412 19.2002 6.3459 20.4819 8.17317 21.2388C10.0004 21.9957 12.0111 22.1937 13.9509 21.8079C15.8907 21.422 17.6725 20.4696 19.0711 19.0711C20.4696 17.6726 21.422 15.8907 21.8079 13.9509C22.1937 12.0111 21.9957 10.0004 21.2388 8.17317C20.4819 6.34591 19.2002 4.78412 17.5557 3.68531C15.9112 2.5865 13.9778 2.00001 12 2Z", fill: "currentColor" }) });
  });
  a.displayName = "RotateCcwIcon";
  var i = n(1241), o = n(317), s = n(34556);
  let c = "mod+r";
  function d(e2, t2) {
    return !!e2 && !!e2.isEditable && (function(e3) {
      let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], { selection: n2 } = e3, { empty: l2, ranges: r2 } = n2;
      if (l2) return false;
      for (let n3 of r2) {
        let l3 = n3.$from.pos, r3 = n3.$to.pos, a2 = false;
        if (e3.doc.nodesBetween(l3, r3, (e4) => {
          if (!e4.isInline) return true;
          for (let n4 of e4.marks) if (!t3.includes(n4.type.name)) return a2 = true, false;
          return true;
        }), a2) return true;
      }
      return false;
    })(e2.state.tr, t2);
  }
  function u(e2) {
    let { editor: t2, preserveMarks: n2, hideWhenUnavailable: l2 = false, onResetAllFormatting: u2 } = e2 || {}, { editor: p } = (0, o.l)(t2), m = (0, i.D)(), [h, g] = (0, r.useState)(true), f = d(p, n2);
    (0, r.useEffect)(() => {
      if (!p) return;
      let e3 = () => {
        g((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3, preserveMarks: l3 } = e4;
          return !!t3 && !!t3.isEditable && (!n3 || !!t3.isActive("code") || d(t3, l3));
        })({ editor: p, hideWhenUnavailable: l2, preserveMarks: n2 }));
      };
      return e3(), p.on("selectionUpdate", e3), () => {
        p.off("selectionUpdate", e3);
      };
    }, [p, l2, n2]);
    let x = (0, r.useCallback)(() => {
      if (!p) return false;
      let e3 = (function(e4, t3) {
        if (!e4 || !e4.isEditable) return false;
        try {
          let { view: n3, state: l3 } = e4, { tr: r2 } = l3, a2 = (function(e5) {
            let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], { selection: n4 } = e5, { empty: l4, ranges: r3 } = n4;
            return l4 || r3.forEach((n5) => {
              let l5 = n5.$from.pos, r4 = n5.$to.pos;
              e5.doc.nodesBetween(l5, r4, (n6, l6) => !n6.isInline || (n6.marks.forEach((r5) => {
                t4.includes(r5.type.name) || e5.removeMark(l6, l6 + n6.nodeSize, r5.type);
              }), true));
            }), e5;
          })(r2, t3);
          return n3.dispatch(a2), e4.commands.focus(), true;
        } catch (e5) {
          return false;
        }
      })(p, n2);
      return e3 && (null == u2 || u2()), e3;
    }, [p, u2, n2]);
    return (0, s.vC)(c, (e3) => {
      e3.preventDefault(), x();
    }, { enabled: h && f, enableOnContentEditable: !m, enableOnFormTags: true }), { isVisible: h, handleResetFormatting: x, canReset: f, label: "Reset formatting", shortcutKeys: c, Icon: a };
  }
}, 34333: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => o });
  var l = n(6554), r = n(79002), a = n(42459), i = n(66793);
  function o(e2) {
    let t2 = (0, r.er)({ editor: e2, selector: (e3) => {
      let { editor: t3 } = e3;
      if (!t3) return { ...l.F };
      let { processHtmlContent: n2, citationSelection: r2, isCitationPresentInSelection: o2 } = (0, i.B)(t3), { state: s } = t3, { from: c, to: d } = s.selection, u = (0, a.f)(s.doc, c, d), p = u.trim().split(/\s+/).filter(Boolean).length, m = t3.storage.uiState;
      return m ? { ...l.F, ...m, selectedText: u, isCitationPresent: o2, citationSelection: r2, processHtmlContent: n2, selectedCount: p } : (console.warn("uiState not initialized"), { ...l.F });
    } });
    return null != t2 ? t2 : { ...l.F };
  }
}, 35127: (e, t, n) => {
  "use strict";
  n.d(t, { p: () => R });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M3 16C3.55228 16 4 16.4477 4 17V19L4.00488 19.0986C4.02757 19.3276 4.12883 19.5429 4.29297 19.707C4.48051 19.8946 4.73478 20 5 20H7C7.55228 20 8 20.4477 8 21C8 21.5523 7.55228 22 7 22H5C4.20435 22 3.44151 21.6837 2.87891 21.1211C2.3163 20.5585 2 19.7957 2 19V17C2 16.4477 2.44772 16 3 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M21 16C21.5523 16 22 16.4477 22 17V19C22 19.7957 21.6837 20.5585 21.1211 21.1211C20.5585 21.6837 19.7957 22 19 22H17C16.4477 22 16 21.5523 16 21C16 20.4477 16.4477 20 17 20H19C19.2652 20 19.5195 19.8946 19.707 19.707C19.8946 19.5195 20 19.2652 20 19V17C20 16.4477 20.4477 16 21 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M7 16C7.55228 16 8 16.4477 8 17C8 17.5523 7.55228 18 7 18C6.44772 18 6 17.5523 6 17C6 16.4477 6.44772 16 7 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M12 16C12.5523 16 13 16.4477 13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M17 16C17.5523 16 18 16.4477 18 17C18 17.5523 17.5523 18 17 18C16.4477 18 16 17.5523 16 17C16 16.4477 16.4477 16 17 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M7 11C7.55228 11 8 11.4477 8 12C8 12.5523 7.55228 13 7 13C6.44772 13 6 12.5523 6 12C6 11.4477 6.44772 11 7 11Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M12 11C12.5523 11 13 11.4477 13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12C11 11.4477 11.4477 11 12 11Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M17 11C17.5523 11 18 11.4477 18 12C18 12.5523 17.5523 13 17 13C16.4477 13 16 12.5523 16 12C16 11.4477 16.4477 11 17 11Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M7 2C7.55228 2 8 2.44772 8 3C8 3.55228 7.55228 4 7 4H5C4.73478 4 4.4805 4.10543 4.29297 4.29297C4.10543 4.4805 4 4.73478 4 5V7C4 7.55228 3.55228 8 3 8C2.44772 8 2 7.55228 2 7V5C2 4.20435 2.3163 3.44152 2.87891 2.87891C3.44152 2.3163 4.20435 2 5 2H7Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M7 6C7.55228 6 8 6.44772 8 7C8 7.55228 7.55228 8 7 8C6.44772 8 6 7.55228 6 7C6 6.44772 6.44772 6 7 6Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M12 6C12.5523 6 13 6.44772 13 7C13 7.55228 12.5523 8 12 8C11.4477 8 11 7.55228 11 7C11 6.44772 11.4477 6 12 6Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M17 6C17.5523 6 18 6.44772 18 7C18 7.55228 17.5523 8 17 8C16.4477 8 16 7.55228 16 7C16 6.44772 16.4477 6 17 6Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M19 2C19.7957 2 20.5585 2.3163 21.1211 2.87891C21.6837 3.44151 22 4.20435 22 5V7C22 7.55228 21.5523 8 21 8C20.4477 8 20 7.55228 20 7V5C20 4.73478 19.8946 4.48051 19.707 4.29297C19.5429 4.12883 19.3276 4.02757 19.0986 4.00488L19 4H17C16.4477 4 16 3.55228 16 3C16 2.44772 16.4477 2 17 2H19Z", fill: "currentColor" })] });
  });
  a.displayName = "AlignmentIcon";
  var i = n(25923), o = n(71826), s = n(81012), c = n(90195), d = n(30800);
  let u = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M3 12H21", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), (0, l.jsx)("path", { d: "M12 22V16", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), (0, l.jsx)("path", { d: "M12 2L12 8", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), (0, l.jsx)("path", { d: "M15 19L12 16L9 19", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), (0, l.jsx)("path", { d: "M9 5L12 8L15 5", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })] });
  });
  u.displayName = "AlignMiddleIcon";
  var p = n(56649), m = n(73524), h = n(52394), g = n(317), f = n(96610);
  let x = ["table"], C = { text: { left: "Align left", center: "Align center", right: "Align right", justify: "Justify" }, vertical: { top: "Align top", middle: "Align middle", bottom: "Align bottom" } }, b = { text: { left: d.S, center: s.k, right: p.n, justify: c.x }, vertical: { top: m.m, middle: u, bottom: o.u } };
  function v(e2) {
    if (!e2 || !e2.isEditable || !(0, f.xU)(e2, x)) return false;
    try {
      return e2.isActive("tableCell") || e2.isActive("tableHeader");
    } catch (e3) {
      return false;
    }
  }
  function w(e2) {
    let { editor: t2, index: n2, orientation: l2 } = e2;
    if (!t2 || !t2.isEditable || !(0, f.xU)(t2, x)) return false;
    try {
      if (!(0, h.VI)(t2)) return false;
      let e3 = (0, h.ZZ)(t2, n2, l2);
      if (0 === e3.cells.length) return false;
      return true;
    } catch (e3) {
      return false;
    }
  }
  function y(e2) {
    let { editor: t2, alignmentType: n2, alignment: l2, index: a2, orientation: i2, hideWhenUnavailable: o2 = false, onAligned: s2 } = e2, { editor: c2 } = (0, g.l)(t2), d2 = (function(e3) {
      let { editor: t3, hideWhenUnavailable: n3, index: l3, orientation: r2 } = e3;
      return !!t3 && !!t3.isEditable && !!(0, f.xU)(t3, x) && (!n3 || ("number" == typeof l3 && r2 ? w({ editor: t3, index: l3, orientation: r2 }) : v(t3)));
    })({ editor: c2, hideWhenUnavailable: o2, index: a2, orientation: i2 }), u2 = () => {
      if ("number" == typeof a2 && i2) {
        if (!c2) return null;
        try {
          let e3 = (0, h.ZZ)(c2, a2, i2);
          if (0 === e3.cells.length) return null;
          let t3 = e3.cells[0];
          if (!(null == t3 ? void 0 : t3.node)) return null;
          let l3 = t3.node.attrs || {};
          if ("text" === n2) return l3.nodeTextAlign || "left";
          return l3.nodeVerticalAlign || "top";
        } catch (e3) {
          return null;
        }
      }
      return (function(e3, t3) {
        if (!v(e3) || !e3) return null;
        try {
          let { selection: n3 } = e3.state, l3 = n3.$anchor, r2 = null;
          for (let e4 = l3.depth; e4 >= 0; e4--) {
            let t4 = l3.node(e4);
            if ("tableCell" === t4.type.name || "tableHeader" === t4.type.name) {
              r2 = t4;
              break;
            }
          }
          if (!r2) return null;
          let a3 = r2.attrs || {};
          if ("text" === t3) return a3.nodeTextAlign || "left";
          return a3.nodeVerticalAlign || "top";
        } catch (e4) {
          return null;
        }
      })(c2, n2);
    }, p2 = u2() === l2, m2 = (0, r.useCallback)(() => {
      let e3 = (function(e4) {
        let { editor: t3, alignmentType: n3, alignment: l3, index: r2, orientation: a3 } = e4;
        if (!t3) return false;
        try {
          if ("number" == typeof r2 && a3) return (function(e5) {
            let { editor: t4, alignmentType: n4, alignment: l4, index: r3, orientation: a4 } = e5;
            if (!w({ editor: t4, index: r3, orientation: a4 }) || !t4) return false;
            try {
              let { state: e6, view: i3 } = t4, o3 = e6.tr, s3 = (0, h.ZZ)(t4, r3, a4);
              if (0 === s3.cells.length) return false;
              let c3 = /* @__PURE__ */ new Map();
              if (s3.cells.forEach((e7) => {
                e7.node && void 0 !== e7.pos && c3.set(e7.pos, e7);
              }), 0 === c3.size) return false;
              let d3 = Array.from(c3.values()).sort((e7, t5) => t5.pos - e7.pos), u3 = "text" === n4 ? "nodeTextAlign" : "nodeVerticalAlign";
              if (d3.forEach((e7) => {
                if (e7.node && void 0 !== e7.pos) {
                  let t5 = e7.node.type.create({ ...e7.node.attrs, [u3]: l4 }, e7.node.content, e7.node.marks), n5 = e7.pos + e7.node.nodeSize;
                  o3.replaceWith(e7.pos, n5, t5);
                }
              }), o3.docChanged) return i3.dispatch(o3), true;
              return false;
            } catch (e6) {
              return console.error("Error aligning table ".concat(a4, ":"), e6), false;
            }
          })({ editor: t3, alignmentType: n3, alignment: l3, index: r2, orientation: a3 });
          if (!v(t3) || !t3) return false;
          try {
            if ("text" === n3) return t3.commands.setCellAttribute("nodeTextAlign", l3);
            return t3.commands.setCellAttribute("nodeVerticalAlign", l3);
          } catch (e5) {
            return console.error("Error setting table cell alignment:", e5), false;
          }
        } catch (e5) {
          return console.error("Error aligning table cell:", e5), false;
        }
      })({ editor: c2, alignmentType: n2, alignment: l2, index: a2, orientation: i2 });
      return e3 && (null == s2 || s2(l2)), e3;
    }, [c2, n2, l2, a2, i2, s2]);
    return { isVisible: d2, canAlignCell: () => "number" == typeof a2 && i2 ? w({ editor: c2, index: a2, orientation: i2 }) : v(c2), handleAlign: m2, label: (0, r.useMemo)(() => "text" === n2 ? C.text[l2] : C.vertical[l2], [n2, l2]), Icon: (0, r.useMemo)(() => "text" === n2 ? b.text[l2] : b.vertical[l2], [n2, l2]), isActive: p2, currentAlignment: u2 };
  }
  var j = n(73231), I = n(72862), N = n(1214), k = n(80866);
  let R = (e2) => {
    let { index: t2, orientation: n2 } = e2, r2 = { left: y({ alignmentType: "text", alignment: "left", index: t2, orientation: n2 }), center: y({ alignmentType: "text", alignment: "center", index: t2, orientation: n2 }), right: y({ alignmentType: "text", alignment: "right", index: t2, orientation: n2 }) }, o2 = { top: y({ alignmentType: "vertical", alignment: "top", index: t2, orientation: n2 }), middle: y({ alignmentType: "vertical", alignment: "middle", index: t2, orientation: n2 }), bottom: y({ alignmentType: "vertical", alignment: "bottom", index: t2, orientation: n2 }) };
    return r2.left.canAlignCell() ? (0, l.jsx)(N.W1, { placement: "right", trigger: (0, l.jsx)(N.IU, { render: (0, l.jsx)(N.Dr, { render: (0, l.jsxs)(j.$n, { "data-style": "ghost", children: [(0, l.jsx)(a, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: "Alignment" }), (0, l.jsx)(N.D4, { render: (0, l.jsx)(i.v, {}) })] }) }) }), children: (0, l.jsx)(N.rm, { children: (0, l.jsx)(I.ex, { children: (0, l.jsxs)(N.rX, { children: [Object.values(r2).map((e3, t3) => (0, l.jsx)(E, { icon: e3.Icon, label: e3.label, disabled: !e3.canAlignCell, isActive: e3.isActive, onClick: e3.handleAlign }, "text-".concat(t3))), (0, l.jsx)(k.w, { orientation: "horizontal" }), Object.values(o2).map((e3, t3) => (0, l.jsx)(E, { icon: e3.Icon, label: e3.label, disabled: !e3.canAlignCell, isActive: e3.isActive, onClick: e3.handleAlign }, "vertical-".concat(t3)))] }) }) }) }) : null;
  }, E = (e2) => {
    let { icon: t2, label: n2, onClick: r2, disabled: a2 = false, isActive: i2 = false, shortcutBadge: o2 } = e2;
    return (0, l.jsxs)(N.Dr, { render: (0, l.jsx)(j.$n, { "data-style": "ghost", "data-active-state": i2 ? "on" : "off" }), onClick: r2, disabled: a2, children: [(0, l.jsx)(t2, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: n2 }), o2] });
  };
  E.displayName = "ActionItem";
}, 35918: (e, t, n) => {
  "use strict";
  n.d(t, { G: () => p });
  var l = n(80263), r = n(11546), a = n(73231), i = n(33624), o = n(86227), s = n(317), c = n(96610), d = n(53239);
  function u(e2) {
    let { type: t2, shortcutKeys: n2 = o.cX[t2] } = e2;
    return (0, l.jsx)(r.E, { children: (0, c.wi)({ shortcutKeys: n2 }) });
  }
  let p = (0, d.forwardRef)((e2, t2) => {
    let { editor: n2, type: r2, text: c2, hideWhenUnavailable: p2 = false, onToggled: m, showShortcut: h = false, onClick: g, children: f, ...x } = e2, { editor: C } = (0, s.l)(n2), { isVisible: b, handleMark: v, label: w, canToggle: y, isActive: j, Icon: I, shortcutKeys: N } = (0, o.H5)({ editor: C, type: r2, hideWhenUnavailable: p2, onToggled: m }), k = (0, d.useCallback)((e3) => {
      null == g || g(e3), e3.defaultPrevented || v();
    }, [v, g]);
    return b ? (0, l.jsx)(a.$n, { type: "button", disabled: !y, "data-style": "ghost", "data-active-state": j ? "on" : "off", "data-disabled": !y, role: "button", tabIndex: -1, "aria-label": w, "aria-pressed": j, tooltip: (0, l.jsx)(i.U, { label: w, shortcutKeys: N }), onClick: k, ...x, ref: t2, children: null != f ? f : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(I, { className: "tiptap-button-icon" }), c2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: c2 }), h && (0, l.jsx)(u, { type: r2, shortcutKeys: N })] }) }) : null;
  });
  p.displayName = "MarkButton";
}, 36003: () => {
}, 36014: (e, t, n) => {
  "use strict";
  n.d(t, { a: () => r, f: () => l });
  let l = 150, r = { REWRITE_WORD_COUNT_LIMIT_EXCEEDED: "REWRITE_WORD_COUNT_LIMIT_EXCEEDED" };
}, 36120: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M12.7071 5.70711C13.0976 5.31658 13.0976 4.68342 12.7071 4.29289C12.3166 3.90237 11.6834 3.90237 11.2929 4.29289L4.29289 11.2929C3.90237 11.6834 3.90237 12.3166 4.29289 12.7071L11.2929 19.7071C11.6834 20.0976 12.3166 20.0976 12.7071 19.7071C13.0976 19.3166 13.0976 18.6834 12.7071 18.2929L7.41421 13L19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11L7.41421 11L12.7071 5.70711Z", fill: "currentColor" }) });
  });
  r.displayName = "ArrowLeftIcon";
}, 36959: (e, t, n) => {
  "use strict";
  n.d(t, { Eh: () => d, dQ: () => h, r8: () => g });
  let l = { startOnLoad: false, securityLevel: "strict", suppressErrorRendering: true, ...n(94123).r5.config }, r = /^---\n[\s\S]*?\n---\n/, a = null, i = 0, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = () => (null != a || (a = Promise.all([n.e(22232), n.e(98144), n.e(16635)]).then(n.bind(n, 98144)).then((e2) => e2.default)), a);
  function d() {
    c().catch(() => {
      a = null;
    });
  }
  async function u(e2) {
    let { url: t2, width: n2, height: l2 } = e2, r2 = new Image();
    r2.src = t2, await r2.decode();
    let a2 = Math.min(2, Math.sqrt(16e6 / (n2 * l2))), i2 = document.createElement("canvas");
    i2.width = Math.round(n2 * a2), i2.height = Math.round(l2 * a2);
    let o2 = i2.getContext("2d");
    if (!o2) throw Error("No canvas context");
    return o2.fillStyle = "#ffffff", o2.fillRect(0, 0, i2.width, i2.height), o2.drawImage(r2, 0, 0, i2.width, i2.height), { png: await new Promise((e3, t3) => {
      i2.toBlob((n3) => n3 ? e3(n3) : t3(Error("PNG encoding failed")), "image/png");
    }), width: n2, height: l2 };
  }
  async function p(e2) {
    let t2 = await c();
    t2.initialize(l), i += 1;
    let { svg: n2 } = await t2.render("pp-diagram-export-".concat(i), (function(e3) {
      var t3, n3;
      let l2 = null != (n3 = null == (t3 = r.exec(e3)) ? void 0 : t3[0]) ? n3 : "";
      return "".concat(l2).concat('%%{init: {"htmlLabels": false, "flowchart": {"htmlLabels": false}, "fontFamily": "Arial, Helvetica, sans-serif", "themeVariables": {"fontFamily": "Arial, Helvetica, sans-serif"}}}%%', "\n").concat(e3.slice(l2.length));
    })(e2));
    return (function(e3) {
      var t3, n3, l2;
      let r2 = new DOMParser().parseFromString(e3, "image/svg+xml").documentElement, a2 = null == (t3 = r2.getAttribute("viewBox")) ? void 0 : t3.split(/[\s,]+/).map(Number), i2 = null != (n3 = null == a2 ? void 0 : a2[2]) ? n3 : 0, o2 = null != (l2 = null == a2 ? void 0 : a2[3]) ? l2 : 0;
      if (!(i2 > 0 && o2 > 0)) throw Error("Diagram has no size");
      return r2.setAttribute("width", String(i2)), r2.setAttribute("height", String(o2)), r2.removeAttribute("style"), { url: "data:image/svg+xml;charset=utf-8,".concat(encodeURIComponent(new XMLSerializer().serializeToString(r2))), width: i2, height: o2 };
    })(n2);
  }
  function m(e2, t2, n2) {
    let l2 = e2.get(t2);
    return !l2 && (l2 = n2(t2), e2.set(t2, l2), l2.catch(() => e2.delete(t2)), e2.size > 20 && e2.delete(e2.keys().next().value)), l2;
  }
  function h(e2) {
    return m(o, e2, p);
  }
  function g(e2) {
    return m(s, e2, (e3) => h(e3).then(u));
  }
}, 37383: (e, t, n) => {
  "use strict";
  n.d(t, { Z: () => g });
  var l = n(80263), r = n(50309), a = n(3473), i = n(40744), o = n(36014), s = n(2341), c = n(49155), d = n(16669), u = n(77651), p = n(53239), m = n(77205);
  let h = (e2) => {
    var t2;
    let { showProPricing: n2 } = e2, { discountPackageData: r2 } = (0, a.W)(), { productName: i2 } = (0, m.Gz)(), o2 = n2 ? r2.proAnnualPackage : "paperpal-lifesciences-for-web" === i2 ? r2.monthlyPackage : r2.annualPackage, s2 = null != (t2 = null == o2 ? void 0 : o2.effectivePricePerMonth) ? t2 : "$11.5", c2 = null == o2 ? void 0 : o2.discountedEffectivePricePerMonthDisplay, d2 = (0, l.jsxs)(l.Fragment, { children: ["starting at just ", (0, l.jsxs)("span", { children: [s2, "/month"] }), "."] }), u2 = (0, l.jsxs)(l.Fragment, { children: ["starting at just", " ", (0, l.jsxs)("span", { children: [c2, " ", (0, l.jsxs)("span", { style: { textDecoration: "line-through" }, children: [s2, " "] }), "/month"] })] });
    return (0, l.jsx)(l.Fragment, { children: c2 ? u2 : d2 });
  }, g = (e2) => {
    let { showRewriteModePaywall: t2 = false, aiGenerationError: n2, selectedTab: m2 } = e2, g2 = n2 === o.a.REWRITE_WORD_COUNT_LIMIT_EXCEEDED, { trackCommonEvent: f } = (0, i._)(), { isPrime: x } = (0, r.On)(), { discountPackageData: C } = (0, a.W)(), b = x && !!(null == C ? void 0 : C.proAnnualPackage), v = (0, p.useRef)(void 0), w = (0, p.useMemo)(() => {
      var e3, t3;
      return null != (t3 = null == m2 || null == (e3 = m2.toLowerCase()) ? void 0 : e3.replace(" ", "-")) ? t3 : "";
    }, [m2]);
    (0, p.useEffect)(() => {
      if (v.current !== m2) {
        if (void 0 === v.current || v.current !== m2) {
          let e3 = g2 ? "word-limit-paywall-".concat(w) : t2 ? "rewrite-mode-paywall-".concat(w) : "daily-limit-paywall-".concat(w);
          f({ type: "view-to-track-paperpal", elementName: e3, sectionName: "paywall-card-popup" }, { intent: g2 ? "word-limit-paywall-upgrade-to-prime" : t2 ? "rewrite-mode-paywall-upgrade-to-prime" : "daily-limit-paywall-upgrade-to-prime" });
        }
        v.current = m2;
      }
    }, [m2, f, t2, g2, w]);
    let y = (0, p.useCallback)(() => g2 ? (0, l.jsxs)("div", { className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-gray-6 border bg-white p-4 rounded-lg w-3/4", children: [(0, l.jsxs)("p", { className: "text-sm font-semibold mb-1", children: ["Free plan allows rewriting upto", " ", (0, l.jsxs)("span", { className: "text-blue-9", children: [o.f, " words"] }), " ", "."] }), (0, l.jsxs)("p", { className: "text-sm font-medium mb-3", children: [(0, l.jsx)("span", { className: "text-blue-9", children: "Unlock higher limits," }), " ", (0, l.jsx)(h, {})] }), (0, l.jsxs)("div", { className: "flex items-center gap-3 mt-2", children: [(0, l.jsx)("div", { className: "no-twp shrink-0", children: (0, l.jsx)(s.u, { onClick: () => {
      window.open("/plans", "_self", "noopener,noreferrer");
    }, leftIcon: (0, l.jsx)(c.v, { stroke: "transparent", width: 20 }), size: "small", id: "word-limit-upgrade-button", trackingProperties: { intent: "upgrade-intent" }, trackingName: "word-limit-paywall-".concat(w), ariaLabel: "Upgrade", css: { display: "block" }, children: "Upgrade" }) }), (0, l.jsxs)("div", { className: "flex items-center gap-1.5 py-2 px-3 rounded-full text-xs", style: { backgroundColor: d.w4.colors.yellow2.value }, children: [(0, l.jsx)("span", { className: "shrink-0", children: (0, l.jsx)(u.I, { name: "lightbulb", variant: "regular", height: 14, width: 14 }) }), (0, l.jsxs)("span", { children: [(0, l.jsx)("span", { className: "font-bold", children: "Tip" }), " - Select up to ", o.f, " words to rewrite with free plan"] })] })] }), (0, l.jsx)("p", { className: "text-xs text-gray-10 mt-2 italic", children: "7 days money back guarantee!" })] }) : t2 ? (0, l.jsx)("div", { className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-gray-6 border bg-white p-4 rounded-lg w-3/4", children: (0, l.jsxs)("div", { className: "flex flex-col", children: [(0, l.jsxs)("p", { className: "text-sm font-semibold mb-1", children: ["This premium mode is available only with", " ", (0, l.jsx)("span", { className: "font-semibold text-yellow-9", children: "Prime" })] }), (0, l.jsxs)("p", { className: "text-sm font-medium mb-3", children: [(0, l.jsx)("span", { className: "text-blue-9", children: "Upgrade to get higher limits " }), " ", (0, l.jsx)(h, {})] }), (0, l.jsxs)("div", { className: "no-twp flex justify-between items-center gap-7 mt-2", children: [(0, l.jsx)("div", { className: "text-xs font-semibold", children: "Only available with Prime" }), (0, l.jsx)("div", { className: "text-xs", children: "7 days money back guarantee!" }), (0, l.jsx)(s.u, { onClick: () => {
      window.open("/plans", "_self", "noopener,noreferrer");
    }, leftIcon: (0, l.jsx)(c.v, { stroke: "transparent", width: 20 }), size: "small", id: "rewrite-mode-upgrade-button", trackingProperties: { intent: "upgrade-intent" }, trackingName: "rewrite-mode-paywall-".concat(w), ariaLabel: "Upgrade to View", children: "Upgrade" })] })] }) }) : (0, l.jsxs)("div", { className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-gray-6 border bg-white p-4 rounded-lg w-3/4", children: [(0, l.jsx)("p", { className: "text-sm font-semibold mb-1", children: b ? "Monthly limit reached." : "You have reached your daily free limit." }), (0, l.jsxs)("p", { className: "text-sm font-medium mb-3", children: [(0, l.jsx)("span", { className: "text-blue-9", children: b ? "Get unlimited usage for your research and writing with Pro " : "Upgrade to get higher limits " }), " ", (0, l.jsx)(h, { showProPricing: b })] }), (0, l.jsxs)("div", { className: "no-twp flex justify-between items-center gap-7 mt-2", children: [(0, l.jsx)("div", { className: "text-xs font-semibold", children: "No free uses left" }), (0, l.jsx)(s.u, { onClick: () => {
      window.open("/plans", "_self", "noopener,noreferrer");
    }, id: "daily-limit-upgrade-button", leftIcon: b ? (0, l.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/pro_icon.webp", alt: "pro", width: 20, height: 20 }) : (0, l.jsx)(c.v, { stroke: "transparent", width: 20 }), size: "small", trackingProperties: { intent: "upgrade-intent" }, trackingName: "daily-limit-paywall-".concat(w), ariaLabel: "Upgrade to View", children: "Upgrade" })] })] }), [g2, t2, w, b]);
    return (0, l.jsxs)("div", { className: "relative overflow-hidden", children: [(0, l.jsx)("p", { className: "blur-sm text-base font-normal text-gray-12 select-none", children: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Let me know if you'd like me to generate more placeholder text or use it for a specific purpose! Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Let me know if you'd like me to generate more placeholder text or use it for a specific purpose!" }), (0, l.jsx)("div", { className: "flex justify-center", children: y() })] });
  };
}, 38597: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => L });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M4 3C4 2.44772 3.55228 2 3 2C2.44772 2 2 2.44772 2 3V8C2 8.55228 2.44772 9 3 9H8C8.55228 9 9 8.55228 9 8C9 7.44772 8.55228 7 8 7H5.41416L5.96091 6.45325C7.58323 4.88786 9.74725 4.00897 12.0018 4.00001C14.1229 4.0005 16.1569 4.8433 17.6568 6.34315C19.1571 7.84344 19.9999 9.87827 19.9999 12C19.9999 12.5523 20.4477 13 20.9999 13C21.5522 13 21.9999 12.5523 21.9999 12C21.9999 9.34784 20.9464 6.8043 19.071 4.92894C17.1956 3.05358 14.6521 2.00001 11.9999 2L11.9962 2.00001C9.22207 2.01045 6.5594 3.0929 4.5649 5.02104L4.55283 5.0329L4 5.58573V3Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M3 11C3.55228 11 4 11.4477 4 12C4 14.1217 4.84285 16.1566 6.34315 17.6569C7.84297 19.1567 9.87701 19.9995 11.998 20C14.2526 19.9911 16.4167 19.1122 18.039 17.5468L18.5858 17H16C15.4477 17 15 16.5523 15 16C15 15.4477 15.4477 15 16 15H21C21.5523 15 22 15.4477 22 16V21C22 21.5523 21.5523 22 21 22C20.4477 22 20 21.5523 20 21V18.4142L19.4471 18.9671L19.435 18.979C17.4405 20.9071 14.7779 21.9896 12.0038 22L12 22C9.34784 22 6.8043 20.9464 4.92893 19.0711C3.05357 17.1957 2 14.6522 2 12C2 11.4477 2.44772 11 3 11Z", fill: "currentColor" })] });
  });
  a.displayName = "RefreshCcwIcon";
  var i = n(80866), o = n(42334), s = n(11546), c = n(73231);
  let d = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M12 1C12.5523 1 13 1.44772 13 2V22C13 22.5523 12.5523 23 12 23C11.4477 23 11 22.5523 11 22V2C11 1.44772 11.4477 1 12 1Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M2 7C2 5.34315 3.34315 4 5 4H7C7.55228 4 8 4.44772 8 5C8 5.55228 7.55228 6 7 6H5C4.44772 6 4 6.44772 4 7V17C4 17.5523 4.44772 18 5 18H7C7.55228 18 8 18.4477 8 19C8 19.5523 7.55228 20 7 20H5C3.34315 20 2 18.6569 2 17V7Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M19 4C20.6569 4 22 5.34315 22 7V17C22 18.6569 20.6569 20 19 20H17C16.4477 20 16 19.5523 16 19C16 18.4477 16.4477 18 17 18H19C19.5523 18 20 17.5523 20 17V7C20 6.44772 19.5523 6 19 6H17C16.4477 6 16 5.55228 16 5C16 4.44772 16.4477 4 17 4H19Z", fill: "currentColor" })] });
  });
  d.displayName = "AlignCenterVerticalIcon";
  let u = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M21 1C21.5523 1 22 1.44772 22 2V22C22 22.5523 21.5523 23 21 23C20.4477 23 20 22.5523 20 22V2C20 1.44772 20.4477 1 21 1Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 7C2 5.34315 3.34315 4 5 4H14C15.6569 4 17 5.34315 17 7V17C17 18.6569 15.6569 20 14 20H5C3.34315 20 2 18.6569 2 17V7ZM5 6C4.44772 6 4 6.44772 4 7V17C4 17.5523 4.44772 18 5 18H14C14.5523 18 15 17.5523 15 17V7C15 6.44772 14.5523 6 14 6H5Z", fill: "currentColor" })] });
  });
  u.displayName = "AlignEndVerticalIcon";
  let p = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M4 2C4 1.44772 3.55228 1 3 1C2.44772 1 2 1.44772 2 2V22C2 22.5523 2.44772 23 3 23C3.55228 23 4 22.5523 4 22V2Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10 4C8.34315 4 7 5.34315 7 7V17C7 18.6569 8.34315 20 10 20H19C20.6569 20 22 18.6569 22 17V7C22 5.34315 20.6569 4 19 4H10ZM9 7C9 6.44772 9.44772 6 10 6H19C19.5523 6 20 6.44772 20 7V17C20 17.5523 19.5523 18 19 18H10C9.44772 18 9 17.5523 9 17V7Z", fill: "currentColor" })] });
  });
  p.displayName = "AlignStartVerticalIcon";
  var m = n(1241), h = n(317), g = n(96610), f = n(30131), x = n(34556);
  let C = { left: "alt+shift+l", center: "alt+shift+e", right: "alt+shift+r" }, b = { left: p, center: d, right: u }, v = { left: "Image align left", center: "Image align center", right: "Image align right" };
  function w(e2, t2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image", l2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "data-align";
    return !!e2 && !!e2.isEditable && !!(0, g.xU)(e2, [n2]) && e2.can().updateAttributes(n2, { [l2]: t2 });
  }
  function y(e2) {
    let { align: t2, shortcutKeys: n2 = C[t2] } = e2;
    return (0, l.jsx)(s.E, { children: (0, g.wi)({ shortcutKeys: n2 }) });
  }
  let j = (0, r.forwardRef)((e2, t2) => {
    let { editor: n2, align: a2, text: i2, extensionName: o2, attributeName: s2 = "data-align", hideWhenUnavailable: d2 = false, onAligned: u2, showShortcut: p2 = false, onClick: j2, children: I2, ...N2 } = e2, { editor: k2 } = (0, h.l)(n2), { isVisible: R2, handleImageAlign: E2, label: S2, canAlign: M2, isActive: L2, Icon: A, shortcutKeys: H } = (function(e3) {
      let { editor: t3, align: n3, extensionName: l2 = "image", attributeName: a3 = "data-align", hideWhenUnavailable: i3 = false, onAligned: o3 } = e3, { editor: s3 } = (0, h.l)(t3), c2 = (0, m.D)(), [d3, u3] = (0, r.useState)(true), p3 = w(s3, n3, l2, a3), y2 = (function(e4, t4) {
        let n4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image", l3 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "data-align";
        return !!e4 && !!e4.isEditable && !!(0, g.xU)(e4, [n4]) && (e4.getAttributes(n4)[l3] || "left") === t4;
      })(s3, n3, l2, a3);
      (0, r.useEffect)(() => {
        if (!s3) return;
        let e4 = () => {
          u3((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4, align: l3, extensionName: r2 = "image", attributeName: a4 = "data-align" } = e5;
            return !!t4 && !!t4.isEditable && !!(0, g.xU)(t4, [r2]) && (!n4 || w(t4, l3, r2, a4));
          })({ editor: s3, align: n3, hideWhenUnavailable: i3, extensionName: l2, attributeName: a3 }));
        };
        return e4(), s3.on("selectionUpdate", e4), () => {
          s3.off("selectionUpdate", e4);
        };
      }, [s3, i3, n3, l2, a3]);
      let j3 = (0, r.useCallback)(() => {
        if (!s3) return false;
        let e4 = (function(e5, t4) {
          let n4 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image", l3 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "data-align";
          if (!(null == e5 ? void 0 : e5.isEditable) || !(0, g.xU)(e5, [n4]) || !w(e5, t4, n4, l3)) return false;
          try {
            let { selection: r2 } = e5.state, a4 = r2 instanceof f.nh, i4 = a4 ? r2.from : r2.$anchor.pos, o4 = e5.chain().focus().updateAttributes(n4, { [l3]: t4 }).run();
            return o4 && a4 && e5.commands.setNodeSelection(i4), o4;
          } catch (e6) {
            return false;
          }
        })(s3, n3, l2, a3);
        return e4 && (null == o3 || o3()), e4;
      }, [s3, n3, l2, a3, o3]);
      return (0, x.vC)(C[n3], (e4) => {
        e4.preventDefault(), j3();
      }, { enabled: d3 && p3, enableOnContentEditable: !c2, enableOnFormTags: true }), { isVisible: d3, isActive: y2, handleImageAlign: j3, canAlign: p3, label: v[n3], shortcutKeys: C[n3], Icon: b[n3] };
    })({ editor: k2, align: a2, extensionName: o2, attributeName: s2, hideWhenUnavailable: d2, onAligned: u2 }), T = (0, r.useCallback)((e3) => {
      null == j2 || j2(e3), e3.defaultPrevented || E2();
    }, [E2, j2]);
    return R2 ? (0, l.jsx)(c.$n, { type: "button", disabled: !M2, "data-style": "ghost", "data-active-state": L2 ? "on" : "off", "data-disabled": !M2, role: "button", tabIndex: -1, "aria-label": S2, "aria-pressed": L2, tooltip: S2, onClick: T, ...N2, ref: t2, children: null != I2 ? I2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(A, { className: "tiptap-button-icon" }), i2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: i2 }), p2 ? (0, l.jsx)(y, { align: a2, shortcutKeys: H }) : null] }) }) : null;
  });
  j.displayName = "ImageAlignButton";
  let I = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M7 22C7 21.4477 7.44772 21 8 21H16C16.5523 21 17 21.4477 17 22C17 22.5523 16.5523 23 16 23H8C7.44772 23 7 22.5523 7 22Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3 18C3 17.4477 3.44772 17 4 17H20C20.5523 17 21 17.4477 21 18C21 18.5523 20.5523 19 20 19H4C3.44772 19 3 18.5523 3 18Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3 5C3 3.34315 4.34315 2 6 2H18C19.6569 2 21 3.34315 21 5V11C21 12.6569 19.6569 14 18 14H6C4.34315 14 3 12.6569 3 11V5ZM6 4C5.44772 4 5 4.44772 5 5V11C5 11.5523 5.44772 12 6 12H18C18.5523 12 19 11.5523 19 11V5C19 4.44772 18.5523 4 18 4H6Z", fill: "currentColor" })] });
  });
  function N(e2) {
    return !!e2 && !!e2.isEditable && !!(0, g.xU)(e2, ["image"]) && (0, g.ee)(e2, ["image"]);
  }
  I.displayName = "ImageCaptionIcon";
  let k = r.forwardRef((e2, t2) => {
    let { editor: n2, text: a2, hideWhenUnavailable: i2 = false, onSet: o2, onClick: s2, children: d2, ...u2 } = e2, { editor: p2 } = (0, h.l)(n2), { isVisible: m2, isActive: x2, canToggle: C2, handleToggleCaption: b2, label: v2, Icon: w2 } = (function(e3) {
      let { editor: t3, hideWhenUnavailable: n3 = false, onSet: l2 } = e3 || {}, { editor: a3 } = (0, h.l)(t3), [i3, o3] = (0, r.useState)(true), [s3, c2] = (0, r.useState)(false), d3 = N(a3);
      return (0, r.useEffect)(() => {
        if (!a3) return;
        let e4 = () => {
          o3((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4 } = e5;
            return !!t4 && !!t4.isEditable && !!(0, g.xU)(t4, ["image"]) && (!n4 || N(t4));
          })({ editor: a3, hideWhenUnavailable: n3 })), c2((function(e5) {
            if (!e5) return false;
            try {
              let { selection: t4 } = e5.state;
              if (!(t4 instanceof f.nh && "image" === t4.node.type.name)) return false;
              let n4 = t4.node;
              return true === n4.attrs.showCaption || n4.content.size > 0;
            } catch (e6) {
              return false;
            }
          })(a3));
        };
        return e4(), a3.on("selectionUpdate", e4), () => {
          a3.off("selectionUpdate", e4);
        };
      }, [a3, n3]), { isVisible: i3, isActive: s3, canToggle: d3, handleToggleCaption: (0, r.useCallback)(() => {
        if (!a3) return false;
        let e4 = (function(e5) {
          if (!(null == e5 ? void 0 : e5.isEditable) || !N(e5)) return false;
          try {
            let { selection: t4 } = e5.state;
            if (!(t4 instanceof f.nh && "image" === t4.node.type.name) || !e5.chain().focus().updateAttributes("image", { showCaption: true }).run()) return false;
            let n4 = t4.from;
            return e5.chain().focus(n4 + 1).selectTextblockEnd().run(), true;
          } catch (e6) {
            return false;
          }
        })(a3);
        return e4 && (null == l2 || l2()), e4;
      }, [a3, l2]), label: "Caption", Icon: I };
    })({ editor: p2, hideWhenUnavailable: i2, onSet: o2 }), y2 = r.useCallback((e3) => {
      null == s2 || s2(e3), e3.defaultPrevented || b2();
    }, [b2, s2]);
    return m2 ? (0, l.jsx)(c.$n, { type: "button", "data-style": "ghost", "data-active-state": x2 ? "on" : "off", role: "button", tabIndex: -1, disabled: !C2, "data-disabled": !C2, "aria-label": v2, tooltip: v2, onClick: y2, ...u2, ref: t2, children: null != d2 ? d2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w2, { className: "tiptap-button-icon" }), a2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: a2 })] }) }) : null;
  });
  k.displayName = "ImageCaptionButton";
  var R = n(52027);
  function E(e2) {
    let { shortcutKeys: t2 = R.K$ } = e2;
    return (0, l.jsx)(s.E, { children: (0, g.wi)({ shortcutKeys: t2 }) });
  }
  let S = (0, r.forwardRef)((e2, t2) => {
    let { editor: n2, text: a2, hideWhenUnavailable: i2 = false, onDownloaded: o2, resolveFileUrl: s2, showShortcut: d2 = false, onClick: u2, children: p2, ...m2 } = e2, { editor: g2 } = (0, h.l)(n2), { isVisible: f2, canDownload: x2, handleDownload: C2, label: b2, shortcutKeys: v2, Icon: w2 } = (0, R.Xb)({ editor: g2, hideWhenUnavailable: i2, onDownloaded: o2, resolveFileUrl: s2 }), y2 = (0, r.useCallback)(async (e3) => {
      null == u2 || u2(e3), e3.defaultPrevented || await C2();
    }, [C2, u2]);
    return f2 ? (0, l.jsx)(c.$n, { type: "button", "data-style": "ghost", "data-active-state": "off", role: "button", tabIndex: -1, disabled: !x2, "data-disabled": !x2, "aria-label": b2, tooltip: b2, onClick: y2, ...m2, ref: t2, children: null != p2 ? p2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w2, { className: "tiptap-button-icon" }), a2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: a2 }), d2 && (0, l.jsx)(E, { shortcutKeys: v2 })] }) }) : null;
  });
  S.displayName = "ImageDownloadButton";
  var M = n(78876);
  function L(e2) {
    let { editor: t2 } = e2, { editor: n2 } = (0, h.l)(t2), r2 = (0, g.ee)(n2, ["image"]);
    return n2 && r2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(j, { align: "left" }), (0, l.jsx)(j, { align: "center" }), (0, l.jsx)(j, { align: "right" }), (0, l.jsx)(i.w, {}), (0, l.jsx)(k, {}), (0, l.jsx)(i.w, {}), (0, l.jsx)(S, {}), (0, l.jsx)(M.l, { icon: a, tooltip: "Replace" }), (0, l.jsx)(i.w, {}), (0, l.jsx)(o.G, {})] }) : null;
  }
}, 38688: (e, t, n) => {
  "use strict";
  n.d(t, { e: () => r, z: () => l });
  var l = (function(e2) {
    return e2.PUBLISHING_DATE = "PUBLISHING_DATE", e2.CITATION_COUNT = "CITATION_COUNT", e2.RELEVANCE = "RELEVANCE", e2;
  })({}), r = (function(e2) {
    return e2.PUBLISHING_DATE = "Publishing Date", e2.CITATION_COUNT = "Citation Count", e2.RELEVANCE = "Relevance", e2;
  })({});
}, 39168: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: n2.width || "24", height: n2.height || "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10 9C9.44772 9 9 9.44772 9 10V20C9 20.5523 9.44772 21 10 21H20C20.5523 21 21 20.5523 21 20V10C21 9.44772 20.5523 9 20 9H10ZM7 10C7 8.34315 8.34315 7 10 7H20C21.6569 7 23 8.34315 23 10V20C23 21.6569 21.6569 23 20 23H10C8.34315 23 7 21.6569 7 20V10Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4 3C3.45228 3 3 3.45228 3 4V14C3 14.5477 3.45228 15 4 15C4.55228 15 5 15.4477 5 16C5 16.5523 4.55228 17 4 17C2.34772 17 1 15.6523 1 14V4C1 2.34772 2.34772 1 4 1H14C15.6523 1 17 2.34772 17 4C17 4.55228 16.5523 5 16 5C15.4477 5 15 4.55228 15 4C15 3.45228 14.5477 3 14 3H4Z", fill: "currentColor" })] });
  });
  r.displayName = "CopyIcon";
}, 39687: (e, t, n) => {
  "use strict";
  n.d(t, { E: () => l });
  let l = n(53239).useLayoutEffect;
}, 40243: () => {
}, 42334: (e, t, n) => {
  "use strict";
  n.d(t, { G: () => u, p: () => d });
  var l = n(80263), r = n(11546), a = n(73231), i = n(67499), o = n(317), s = n(96610), c = n(53239);
  function d(e2) {
    let { shortcutKeys: t2 = i.wM } = e2;
    return (0, l.jsx)(r.E, { children: (0, s.wi)({ shortcutKeys: t2 }) });
  }
  let u = (0, c.forwardRef)((e2, t2) => {
    let { editor: n2, text: r2, hideWhenUnavailable: s2 = false, onDeleted: u2, showShortcut: p = false, onClick: m, children: h, ...g } = e2, { editor: f } = (0, o.l)(n2), { isVisible: x, handleDeleteNode: C, label: b, shortcutKeys: v, Icon: w } = (0, i.BJ)({ editor: f, hideWhenUnavailable: s2, onDeleted: u2 }), y = (0, c.useCallback)((e3) => {
      null == m || m(e3), e3.defaultPrevented || C();
    }, [C, m]);
    return x ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", role: "button", tabIndex: -1, "aria-label": b, tooltip: "Delete", onClick: y, ...g, ref: t2, children: null != h ? h : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w, { className: "tiptap-button-icon" }), r2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: r2 }), p && (0, l.jsx)(d, { shortcutKeys: v })] }) }) : null;
  });
  u.displayName = "DeleteNodeButton";
}, 42955: (e, t, n) => {
  "use strict";
  n.d(t, { kZ: () => i, ku: () => o });
  var l = n(30131), r = n(58972);
  let a = (e2) => {
    let t2 = [];
    return e2.state.doc.descendants((e3, n2) => {
      "text" === e3.type.name && e3.marks.forEach((l2) => {
        if (l2.type.name === r.Gw) {
          let r2 = l2.attrs.label || "";
          t2.push({ pos: n2, node: e3, label: r2 });
        }
      });
    }), t2.sort((e3, t3) => e3.pos - t3.pos);
  }, i = (e2, t2, n2) => {
    if (n2 < 0 || n2 >= t2.length) return false;
    try {
      let { state: r2, view: a2 } = e2, i2 = t2[n2];
      if (void 0 === i2 || i2 < 0 || i2 > r2.doc.content.size) return false;
      let o2 = r2.doc.resolve(i2), s = o2.parent.nodeAt(i2 - o2.start());
      if (!s || "text" !== s.type.name) return false;
      let c = i2 + s.nodeSize, d = r2.tr.setSelection(l.U3.create(r2.doc, i2, c));
      return a2.dispatch(d.setMeta("addToHistory", false)), requestAnimationFrame(() => {
        let { node: e3 } = a2.domAtPos(i2), t3 = e3.nodeType === Node.ELEMENT_NODE ? e3 : e3.parentElement;
        null == t3 || t3.scrollIntoView({ behavior: "smooth", block: "center" });
      }), true;
    } catch (e3) {
      return console.error("Failed to select failed citation:", e3), false;
    }
  }, o = (e2) => {
    let t2 = a(e2);
    if (0 === t2.length) return;
    let n2 = t2.map((e3) => e3.pos);
    return e2.commands.setManualCitationPositions(n2), { positions: n2 };
  };
}, 43e3: (e, t, n) => {
  "use strict";
  n.d(t, { t: () => q });
  var l = n(80263), r = n(44020), a = n(95761), i = n(25923), o = n(86589), s = n(35127), c = n(16342), d = n(53239);
  let u = (0, d.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M17.293 7.29303C17.6835 6.90251 18.3165 6.90251 18.707 7.29303L22.707 11.293C22.7548 11.3408 22.7976 11.3936 22.835 11.4503C22.8597 11.4877 22.8812 11.5267 22.9004 11.5665C22.9222 11.6117 22.9412 11.6584 22.9561 11.7071C22.9622 11.7274 22.9668 11.748 22.9717 11.7686C22.9893 11.843 23 11.9203 23 12.0001C23 12.0831 22.9878 12.1632 22.9688 12.2403C22.9646 12.2572 22.9611 12.2743 22.9561 12.2911C22.9421 12.337 22.9244 12.3811 22.9043 12.4239C22.8833 12.4686 22.859 12.5119 22.8311 12.5538C22.8185 12.5726 22.8048 12.5905 22.791 12.6085C22.7649 12.6423 22.738 12.6761 22.707 12.7071L18.707 16.7071C18.3165 17.0976 17.6835 17.0975 17.293 16.7071C16.9024 16.3166 16.9025 15.6836 17.293 15.293L19.5859 13.0001H4.41406L6.70703 15.293C7.09747 15.6836 7.09753 16.3166 6.70703 16.7071C6.31654 17.0976 5.6835 17.0975 5.29297 16.7071L1.29297 12.7071C1.26185 12.676 1.23417 12.6424 1.20801 12.6085C1.19423 12.5906 1.18053 12.5726 1.16797 12.5538C1.14006 12.5119 1.11566 12.4686 1.09473 12.4239C1.07465 12.3811 1.0569 12.3369 1.04297 12.2911C1.0379 12.2743 1.03445 12.2572 1.03027 12.2403C1.01124 12.1633 1.00001 12.083 1 12.0001C1 11.9204 1.00974 11.8429 1.02734 11.7686C1.03221 11.7481 1.03678 11.7274 1.04297 11.7071C1.05787 11.6583 1.07777 11.6117 1.09961 11.5665C1.11877 11.5267 1.1403 11.4877 1.16504 11.4503C1.20242 11.3936 1.24516 11.3408 1.29297 11.293L5.29297 7.29303C5.68349 6.90251 6.31651 6.90251 6.70703 7.29303C7.09747 7.68356 7.09753 8.3166 6.70703 8.70709L4.41406 11.0001H19.5859L17.293 8.70709C16.9024 8.31657 16.9025 7.68356 17.293 7.29303Z", fill: "currentColor" }) });
  });
  u.displayName = "MoveHorizontalIcon";
  var p = n(52394), m = n(317), h = n(96610);
  let g = ["table", "tableHandleExtension"];
  function f(e2) {
    if (!e2 || !e2.isEditable || !(0, h.xU)(e2, g)) return false;
    try {
      return e2.isActive("table") || e2.isActive("tableCell") || e2.isActive("tableHeader");
    } catch (e3) {
      return false;
    }
  }
  var x = n(73231), C = n(72862), b = n(1214), v = n(80866), w = n(99280), y = n(12762), j = n(64482), I = n(15406), N = n(98760), k = n(5110), R = n(67499), E = n(42334), S = n(62577), M = n(97500), L = n(14110), A = n(52027), H = n(32563), T = n(34306), Z = n(16317), V = n(24162), B = n(57622), G = n(1241), W = n(34333), F = n(48392), O = n(80319);
  n(81355);
  let P = () => {
    let e2 = (0, V.FV)(), t2 = (0, L.CB)({ level: 1 }), n2 = (0, L.CB)({ level: 2 }), l2 = (0, L.CB)({ level: 3 }), r2 = (0, H.UH)({ type: "bulletList" }), a2 = (0, H.UH)({ type: "orderedList" }), i2 = (e3) => ({ icon: e3.Icon, label: e3.label, onClick: e3.handleToggle, disabled: !e3.canToggle, isActive: e3.isActive }), o2 = [i2(e2), ...[t2, n2, l2].map(i2), i2(r2), i2(a2)];
    return o2.every((e3) => e3.disabled) ? null : o2;
  }, D = (e2) => {
    let { icon: t2, label: n2, onClick: r2, disabled: a2 = false, isActive: i2 = false, shortcutBadge: o2 } = e2;
    return (0, l.jsxs)(b.Dr, { render: (0, l.jsx)(x.$n, { "data-style": "ghost", "data-active-state": i2 ? "on" : "off" }), onClick: r2, disabled: a2, children: [(0, l.jsx)(t2, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: n2 }), o2] });
  }, X = (e2) => {
    let { icon: t2, label: n2, children: r2 } = e2, [a2, o2] = (0, d.useState)(false);
    return (0, l.jsx)(b.W1, { open: a2, onOpenChange: o2, placement: "right", trigger: (0, l.jsx)(b.Dr, { onMouseEnter: () => o2(true), onMouseLeave: () => o2(false), render: (0, l.jsx)(b.IU, { render: (0, l.jsxs)(x.$n, { "data-style": "ghost", children: [(0, l.jsx)(t2, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: n2 }), (0, l.jsx)(w.h, {}), (0, l.jsx)(i.v, { className: "tiptap-button-icon" })] }) }) }), children: (0, l.jsx)(b.rm, { onMouseLeave: () => o2(false), portal: true, children: (0, l.jsx)(C.ex, { children: r2 }) }) });
  }, _ = () => {
    let e2 = P(), { canReset: t2, handleResetFormatting: n2, label: r2, Icon: a2 } = (0, T.jz)({ hideWhenUnavailable: true, preserveMarks: ["inlineThread"] });
    return e2 || t2 ? (0, l.jsxs)(l.Fragment, { children: [e2 && (0, l.jsx)(X, { icon: o.h, label: "Turn Into", children: (0, l.jsxs)(b.rX, { children: [(0, l.jsx)(b.N0, { children: "Turn into" }), e2.map((e3) => (0, l.jsx)(D, { ...e3 }, e3.label))] }) }), t2 && (0, l.jsx)(D, { icon: a2, label: r2, disabled: !t2, onClick: n2 }), (0, l.jsx)(v.w, { orientation: "horizontal" })] }) : null;
  }, U = () => {
    let { canFitToWidth: e2, handleFitToWidth: t2, label: n2, Icon: r2 } = (function() {
      let e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { editor: t3, hideWhenUnavailable: n3 = false, onWidthAdjusted: l2 } = e3, { editor: r3 } = (0, m.l)(t3), a3 = (function(e4) {
        let { editor: t4, hideWhenUnavailable: n4 } = e4;
        return !!t4 && !!t4.isEditable && !!(0, h.xU)(t4, g) && (!n4 || f(t4));
      })({ editor: r3, hideWhenUnavailable: n3 }), i2 = f(r3);
      return { isVisible: a3, canFitToWidth: i2, handleFitToWidth: (0, d.useCallback)(() => {
        let e4 = (function(e5) {
          let { editor: t4 } = e5;
          if (!f(t4) || !t4) return false;
          try {
            return (function(e6) {
              if (!f(e6) || !e6) return false;
              try {
                let t5 = (0, p.VI)(e6);
                if (!t5) return false;
                let n4 = e6.view.dom, l3 = getComputedStyle(n4), r4 = parseFloat(l3.paddingLeft) || 0, a4 = parseFloat(l3.paddingRight) || 0, i3 = n4.clientWidth - r4 - a4, o2 = t5.map.width;
                if (0 === o2) return false;
                let s2 = 0;
                s2 = Math.floor((i3 - o2 - 8) / o2);
                let c2 = Math.max(s2, p.bT), d2 = e6.state.tr;
                return t5.node.descendants((e7, n5) => {
                  if ("tableCell" === e7.type.name || "tableHeader" === e7.type.name) {
                    let l4 = t5.start + n5, r5 = e7.attrs.colspan || 1, a5 = Array(r5).fill(c2);
                    d2.setNodeMarkup(l4, void 0, { ...e7.attrs, colwidth: a5 });
                  }
                }), d2.docChanged && e6.view.dispatch(d2), true;
              } catch (e7) {
                return console.error("Error setting table auto width:", e7), false;
              }
            })(t4);
          } catch (e6) {
            return console.error("Error adjusting table width:", e6), false;
          }
        })({ editor: r3 });
        return e4 && (null == l2 || l2()), e4;
      }, [r3, l2]), label: "Fit to width", Icon: u };
    })({ hideWhenUnavailable: true }), a2 = (0, c.S)({ resetAttrs: true });
    return (0, l.jsxs)(l.Fragment, { children: [e2 && (0, l.jsx)(D, { icon: r2, label: n2, disabled: !e2, onClick: t2 }), a2.canClearRowColumnContent && (0, l.jsx)(D, { icon: a2.Icon, label: "Clear all contents", disabled: !a2.canClearRowColumnContent, onClick: a2.handleClear })] });
  }, Y = () => {
    let { canDownload: e2, handleDownload: t2, label: n2, Icon: r2 } = (0, A.Xb)({ hideWhenUnavailable: true });
    return e2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(D, { icon: r2, label: n2, disabled: !e2, onClick: t2 }), (0, l.jsx)(v.w, { orientation: "horizontal" })] }) : null;
  }, z = () => {
    let { handleDuplicate: e2, canDuplicate: t2, label: n2, Icon: r2 } = (0, S.FG)(), { handleCopyToClipboard: a2, canCopyToClipboard: i2, label: o2, Icon: s2 } = (0, N.Cj)();
    return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsxs)(b.rX, { children: [(0, l.jsx)(D, { icon: r2, label: n2, onClick: e2, disabled: !t2, shortcutBadge: (0, l.jsx)(M.t, {}) }), (0, l.jsx)(D, { icon: s2, label: o2, onClick: a2, disabled: !i2, shortcutBadge: (0, l.jsx)(k.a, {}) })] }), (0, l.jsx)(v.w, { orientation: "horizontal" })] });
  }, J = () => {
    let { handleAiAsk: e2, canAiAsk: t2, Icon: n2 } = (0, y.FT)();
    return t2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(b.rX, { children: t2 && (0, l.jsx)(D, { icon: n2, label: "Ask AI", onClick: e2, shortcutBadge: (0, l.jsx)(j.v, {}) }) }), (0, l.jsx)(v.w, { orientation: "horizontal" })] }) : null;
  }, $ = () => {
    let { handleDeleteNode: e2, canDeleteNode: t2, label: n2, Icon: r2 } = (0, R.BJ)();
    return (0, l.jsx)(b.rX, { children: (0, l.jsx)(D, { icon: r2, label: n2, onClick: e2, disabled: !t2, shortcutBadge: (0, l.jsx)(E.p, {}) }) });
  }, q = (e2) => {
    let { editor: t2, withSlashCommandTrigger: n2 = true, mobileBreakpoint: i2 = 768, ...o2 } = e2, { editor: c2 } = (0, m.l)(t2), { aiGenerationActive: u2, isDragging: p2 } = (0, W.W)(c2), g2 = (0, G.D)("max", i2), [f2, v2] = (0, d.useState)(false), [w2, y2] = (0, d.useState)(null), [j2, N2] = (0, d.useState)(-1), k2 = (0, d.useCallback)((e3) => {
      e3.node && y2(e3.node), N2(e3.pos);
    }, []);
    (0, d.useEffect)(() => {
      c2 && (c2.commands.setLockDragHandle(f2), c2.commands.setMeta("lockDragHandle", f2));
    }, [c2, f2]);
    let R2 = (0, d.useMemo)(() => ({ middleware: [(0, r.cY)((e3) => {
      let { rects: t3 } = e3, n3 = t3.reference.height, l2 = t3.floating.height;
      return { mainAxis: 20, crossAxis: n3 > 40 ? 0 : n3 / 2 - l2 / 2 };
    })] }), []), E2 = (0, d.useCallback)(() => {
      c2 && c2.commands.setMeta("hideDragHandle", true);
    }, [c2]), S2 = (0, d.useCallback)(() => {
      c2 && c2.commands.setIsDragging(true);
    }, [c2]), M2 = (0, d.useCallback)(() => {
      c2 && (c2.commands.setIsDragging(false), setTimeout(() => {
        c2.view.dom.blur(), c2.view.focus();
      }, 0));
    }, [c2]);
    if (!c2) return null;
    let L2 = (0, F.KW)(c2);
    return (0, l.jsx)("div", { style: { "--drag-handle-main-axis-offset": "".concat(20, "px") }, children: (0, l.jsx)(O.t, { editor: c2, onNodeChange: k2, computePositionConfig: R2, onElementDragStart: S2, onElementDragEnd: M2, ...o2, children: (0, l.jsxs)(x.e2, { orientation: "vertical", style: { ...u2 || g2 || (0, F.MC)(c2) ? { opacity: 0, pointerEvents: "none" } : {}, ...p2 ? { opacity: 0 } : {} }, children: [(0, l.jsx)(b.W1, { open: f2, onOpenChange: v2, placement: "left", trigger: (0, l.jsx)(b.IU, { render: (0, l.jsx)(x.$n, { "data-style": "ghost", tabIndex: -1, tooltip: (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { children: "Click for options" }), (0, l.jsx)("div", { children: "Hold for drag" })] }), "data-weight": "small", style: { cursor: "grab", ...f2 ? { pointerEvents: "none" } : {} }, onMouseDown: () => (0, B.OA)(c2, j2), className: "border-gray-4 border-solid border", children: (0, l.jsx)(a.ko, { className: "tiptap-button-icon" }) }) }), children: (0, l.jsxs)(b.rm, { onClose: E2, autoFocusOnHide: false, preventBodyScroll: true, portal: true, children: [(0, l.jsx)(C.G3, { style: h.X6 }), (0, l.jsxs)(C.ex, { style: { minWidth: "15rem" }, children: [(0, l.jsxs)(b.rX, { children: [(0, l.jsx)(b.N0, { children: L2 }), (0, l.jsx)(I.Hk, {}), (0, l.jsx)(s.p, {}), (0, l.jsx)(U, {}), (0, l.jsx)(_, {}), (0, l.jsx)(Y, {})] }), (0, l.jsx)(z, {}), (0, l.jsx)(J, {}), (0, l.jsx)($, {})] })] }) }), n2 && (0, l.jsx)(Z.l, { node: w2, nodePos: j2, "data-weight": "small", className: "mt-1 border-gray-4 border-solid !border" })] }) }) });
  };
}, 43291: (e, t, n) => {
  "use strict";
  n.d(t, { I: () => i });
  var l = n(78773), r = n(33802), a = n(53239);
  function i(e2, t2, n2) {
    let i2 = (0, l.useQueryClient)();
    (0, a.useEffect)(() => {
      if (!e2 || !t2) return;
      let l2 = e2.getMap("citationStyle"), a2 = t2.extensionStorage[r.A.PAPERPAL_CITATION], o = async () => {
        let e3 = l2.get("style");
        e3 && a2.citationStyle !== e3.key && (t2.commands.updateCitationStyle(e3), i2 && n2 && i2.setQueryData(["document-citation-style", n2], (t3) => t3 ? { ...t3, name: e3.name, key: e3.key, id: e3.id } : t3));
      };
      return l2.observe(o), () => l2.unobserve(o);
    }, [e2, t2, n2, i2]);
  }
}, 43401: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => a });
  var l = n(80263);
  function r(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return t2 ? "".concat(e2, "px") : "".concat(e2 / 16, "rem");
  }
  let a = (e2) => {
    var t2;
    let { color: n2, size: a2 } = e2, i = a2 / 2 - 2, o = a2 / 2, s = a2 / 2;
    return (0, l.jsx)("svg", { className: "animate-spin", width: r(a2), height: r(a2), viewBox: "0 0 ".concat(a2, " ").concat(a2), children: (0, l.jsx)("path", { d: "\n          M ".concat(o - i, ", ").concat(s, "\n          a ").concat(i, ",").concat(i, " 0 1,0 ").concat(2 * i, ",0\n        "), fill: "transparent", stroke: null != (t2 = null == n2 ? void 0 : n2.value) ? t2 : "currentColor", strokeWidth: 2 }) });
  };
}, 43475: () => {
}, 45589: (e, t, n) => {
  "use strict";
  n.d(t, { ym: () => eO });
  var l = n(80263), r = n(11757), a = n(6546), i = n(53239), o = n(73231), s = n(27232);
  let c = (0, i.memo)((e2) => {
    let { setOpenDialogBox: t2, openDialogBox: n2, handleOnAccept: i2, handleOnReject: c2, aiGenerationHasMessage: d2 } = e2;
    return (0, l.jsx)(r.lG, { open: n2, setOpen: t2, children: (0, l.jsxs)(s.Zp, { className: "font-sans flex flex-col items-center gap-4 p-4  rounded-xl", children: [(0, l.jsx)("div", { children: (0, l.jsx)(a.j, {}) }), (0, l.jsx)("div", { className: "font-sans text-center font-medium text-blue-12", children: (0, l.jsx)("p", { children: "Do you want to discard the current writing?" }) }), (0, l.jsxs)("div", { className: "w-full flex flex-col gap-2", children: [d2 && (0, l.jsx)(o.$n, { className: "w-full h-10 text-md font-medium cursor-pointer rounded-md", onClick: () => {
      i2(), t2(false);
    }, "aria-label": "Keep", children: "Keep" }), (0, l.jsx)(o.$n, { className: "w-full h-10 text-md font-medium cursor-pointer rounded-md", onClick: () => {
      t2(false), c2();
    }, title: "Discard", "aria-label": "Discard", children: "Discard" }), (0, l.jsx)(o.$n, { className: "w-full h-10 text-md font-medium cursor-pointer rounded-md", onClick: () => {
      t2(false);
    }, "aria-label": "Cancel", children: "Cancel" })] })] }) });
  });
  var d = n(95761);
  let u = (0, i.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12ZM8 9C8 8.44772 8.44772 8 9 8H15C15.5523 8 16 8.44772 16 9V15C16 15.5523 15.5523 16 15 16H9C8.44772 16 8 15.5523 8 15V9Z", fill: "currentColor" }) });
  });
  u.displayName = "StopCircle2Icon";
  var p = n(72862), m = n(46017), h = n(1214), g = n(39168);
  let f = (0, i.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M11.9949 2.00001C9.22128 2.01079 6.55914 3.0932 4.56496 5.02103L4.55289 5.03289L4 5.58579V3C4 2.44771 3.55228 2 3 2C2.44771 2 2 2.44771 2 3V7.99931L2 8.003C2.0004 8.1375 2.02735 8.26575 2.07588 8.38278C2.12357 8.49805 2.19374 8.6062 2.2864 8.70055L2.29945 8.7136C2.3938 8.80626 2.50195 8.87643 2.61722 8.92412C2.73512 8.97301 2.86441 9 3 9H8C8.55228 9 9 8.55228 9 8C9 7.44772 8.55228 7 8 7H5.41421L5.96097 6.45325C7.58334 4.8878 9.74744 4.00891 12.0021 4C13.7624 4.00045 15.4735 4.58152 16.8701 5.65317C18.2673 6.72525 19.2716 8.22838 19.7274 9.92945C19.8704 10.4629 20.4187 10.7795 20.9522 10.6366C21.4856 10.4936 21.8022 9.94528 21.6593 9.41181C21.0895 7.28548 19.8341 5.40656 18.0876 4.06647C16.3412 2.72637 14.2014 2 12 2L11.9962 2.00001L11.9949 2.00001Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M10.6366 20.9522C10.4936 21.4856 9.9453 21.8022 9.41183 21.6593C7.2855 21.0895 5.40658 19.8341 4.06649 18.0876C2.72639 16.3412 2.00002 14.2013 2.00002 12C2.00002 11.4477 2.44774 11 3.00002 11C3.55231 11 4.00002 11.4477 4.00002 12C4.00002 13.7611 4.58112 15.4729 5.65319 16.8701C6.72527 18.2672 8.2284 19.2716 9.92947 19.7274C10.4629 19.8703 10.7795 20.4187 10.6366 20.9522Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M17.9379 11.653C17.7926 11.2605 17.4184 11 17 11C16.5816 11 16.2074 11.2605 16.0621 11.653L14.9511 14.6556C14.9004 14.7925 14.7925 14.9004 14.6556 14.9511L11.653 16.0621C11.2605 16.2074 11 16.5816 11 17C11 17.4184 11.2605 17.7926 11.653 17.9379L14.6556 19.0489C14.7925 19.0996 14.9004 19.2075 14.9511 19.3444L16.0621 22.347C16.2074 22.7395 16.5816 23 17 23C17.4184 23 17.7926 22.7395 17.9379 22.347L19.0489 19.3444C19.0996 19.2075 19.2075 19.0996 19.3444 19.0489L22.347 17.9379C22.7395 17.7926 23 17.4184 23 17C23 16.5816 22.7395 16.2074 22.347 16.0621L19.3444 14.9511C19.2075 14.9004 19.0996 14.7925 19.0489 14.6556L17.9379 11.653ZM16.8268 15.3497L17 14.8815L17.1732 15.3497C17.4265 16.034 17.966 16.5735 18.6503 16.8268L19.1185 17L18.6503 17.1732C17.966 17.4265 17.4265 17.966 17.1732 18.6503L17 19.1185L16.8268 18.6503C16.5735 17.966 16.034 17.4265 15.3497 17.1732L14.8815 17L15.3497 16.8268C16.034 16.5735 16.5735 16.034 16.8268 15.3497Z", fill: "currentColor" })] });
  });
  f.displayName = "RefreshAiIcon";
  let x = (0, i.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 640 640", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M566.6 214.6L470.6 310.6C461.4 319.8 447.7 322.5 435.7 317.5C423.7 312.5 416 300.9 416 288L416 224L96 224C78.3 224 64 209.7 64 192C64 174.3 78.3 160 96 160L416 160L416 96C416 83.1 423.8 71.4 435.8 66.4C447.8 61.4 461.5 64.2 470.7 73.3L566.7 169.3C579.2 181.8 579.2 202.1 566.7 214.6zM169.3 566.6L73.3 470.6C60.8 458.1 60.8 437.8 73.3 425.3L169.3 329.3C178.5 320.1 192.2 317.4 204.2 322.4C216.2 327.4 224 339.1 224 352L224 416L544 416C561.7 416 576 430.3 576 448C576 465.7 561.7 480 544 480L224 480L224 544C224 556.9 216.2 568.6 204.2 573.6C192.2 578.6 178.5 575.8 169.3 566.7z", fill: "currentColor" }) });
  });
  x.displayName = "RightLeftIcon", n(49266);
  var C = n(34333), b = n(66381);
  function v(e2) {
    var t2, n2;
    let { feature: r2, editor: a2, options: s2, onAccept: c2, onReject: u2, onCopy: p2 } = e2, { aiGenerationIsLoading: m2 } = (0, C.W)(a2), h2 = (null == a2 || null == (t2 = a2.storage) ? void 0 : t2.ai) || (null == a2 || null == (n2 = a2.storage) ? void 0 : n2.aiAdvanced), v2 = (0, i.useCallback)((e3) => {
      if (a2) {
        if (null == h2 ? void 0 : h2.generatedWith) {
          var t3;
          let n3 = (function(e4) {
            switch (e4) {
              case b.vI.MAKE_ACADEMIC:
                return "restructure";
              case b.vI.TRIM:
              case b.vI.TRIM_HIGH:
              case b.vI.TRIM_MODERATE:
              case b.vI.TRIM_LESS:
                return "shorten";
              case b.vI.KEEP_WRITING_CONTINUE:
              default:
                return "rephrase";
            }
          })(e3);
          h2.generatedWith.action = n3, (null == (t3 = h2.generatedWith) ? void 0 : t3.options) && (h2.generatedWith.options.tone = e3);
        }
        a2.chain().focus().aiRegenerate().run();
      }
    }, [a2, h2]), w2 = (0, i.useCallback)(() => {
      a2 && u2();
    }, [a2, u2]), y2 = (0, i.useCallback)(() => {
      a2 && c2();
    }, [a2, c2]), j2 = (0, i.useCallback)(() => {
      a2 && p2();
    }, [a2, p2]);
    return m2 ? null : (0, l.jsx)("div", { className: "tiptap-ai-menu-actions mb-1 ml-2", children: (0, l.jsx)("div", { className: "tiptap-ai-menu-results", children: (0, l.jsxs)(o.e2, { className: "gap-2", orientation: "horizontal", children: [(0, l.jsxs)(o.$n, { "data-style": "primary", className: "tiptap-button mr-2", onClick: y2, id: "inline-replace", children: [(0, l.jsx)(x, { className: "tiptap-button-icon" }), "Replace"] }), "simplify" !== r2 && (0, l.jsxs)(o.$n, { "data-style": "ghost", className: "tiptap-button mr-2", onClick: j2, disabled: m2, id: "inline-copy", children: [(0, l.jsx)(g.T, { className: "tiptap-button-icon" }), "Copy"] }), s2.stream && (0, l.jsxs)(o.$n, { "data-style": "ghost", className: "tiptap-button", onClick: () => v2(r2), disabled: m2, id: "inline-retry", children: [(0, l.jsx)(f, { className: "tiptap-button-icon" }), "Retry"] }), (0, l.jsxs)(o.$n, { "data-style": "ghost", className: "tiptap-button mr-2", onClick: w2, id: "inline-discard", children: [(0, l.jsx)(d.gz, { className: "tiptap-button-icon" }), "Discard"] })] }) }) });
  }
  var w = n(46264), y = n(23814), j = n(14631), I = n(77816), N = n(32743), k = n(32245), R = n(894), E = n(15123), S = n(90448), M = n(26842);
  let L = (0, i.createContext)(null), A = { isOpen: false, language: "en", fallbackAnchor: { element: null, rect: null } };
  function H() {
    let e2 = (0, i.useContext)(L);
    if (!e2) throw Error("useAiMenuState must be used within an AiMenuStateProvider");
    return e2;
  }
  let T = (e2, t2) => t2 ? (0, E.J)(t2, e2) : e2;
  var Z = n(25923);
  function V(e2, t2) {
    let { items: n2 = [], ...l2 } = e2;
    if (!t2.trim()) return n2;
    let r2 = t2.toLowerCase().trim();
    return [l2.label, ...l2.keywords || []].filter(Boolean).join(" ").toLowerCase().includes(r2) ? n2 : n2.filter((e3) => !!e3.filterItems || [e3.label, ...e3.keywords || []].filter(Boolean).join(" ").toLowerCase().includes(r2));
  }
  var B = n(80866), G = n(75735);
  let W = () => {
    let { supportedLanguageList: e2 } = (0, G.Q)(), t2 = (0, i.useMemo)(() => {
      if (!e2) return [];
      let { supportedLanguages: t3, recentlyUsed: n2 } = e2;
      return t3.filter((e3) => !n2.includes(e3));
    }, [e2]);
    return { recentlyUsedLanguage: (null == e2 ? void 0 : e2.recentlyUsed) || [], supportedLanguages: t2 };
  }, F = [{ label: b.vI.PROFESSIONAL, value: b.vI.PROFESSIONAL }, { label: b.vI.CONVERSATIONAL, value: b.vI.CONVERSATIONAL }, { label: b.vI.POLITE, value: b.vI.POLITE }, { label: b.vI.PERSUASIVE, value: b.vI.PERSUASIVE }, { label: b.vI.CREATIVE, value: b.vI.CREATIVE }], O = [{ label: b.vI.TRIM_LESS, value: b.vI.TRIM_LESS }, { label: b.vI.TRIM_MODERATE, value: b.vI.TRIM_MODERATE }, { label: b.vI.TRIM_HIGH, value: b.vI.TRIM_HIGH }];
  var P = n(50309), D = n(38534), X = n(65432), _ = n(5796);
  let U = [b.vI.PARAPHRASE, b.vI.IMPROVE_FLUENCY], Y = (e2) => {
    let { isPrime: t2, selectedTab: n2 } = e2, { data: l2 } = (0, _.w)(), r2 = (0, i.useCallback)((e3) => !!e3 && !t2 && !!(null == l2 ? void 0 : l2.AB_PAYWALL_REWRITE) && !U.includes(e3), [t2, null == l2 ? void 0 : l2.AB_PAYWALL_REWRITE]);
    return { showRewriteModePaywall: (0, i.useMemo)(() => r2(n2), [n2, r2]), getShowRewriteModePaywall: r2 };
  }, z = (e2) => {
    let { isPrime: t2 } = (0, P.On)(), { getShowRewriteModePaywall: n2 } = Y({ isPrime: t2 }), { processHtmlContent: l2 } = (0, C.W)(e2), r2 = (0, i.useMemo)(() => ({ stream: true, insert: false, format: "rich-text", regenerate: false }), []), a2 = (0, i.useCallback)((t3) => {
      if (e2) {
        if (t3 && n2(t3)) return e2.chain().focus().run();
        e2.chain().focus().aiGenerationShow().run(), setTimeout(() => {
          if (t3 === b.vI.MAKE_ACADEMIC) return void e2.commands.aiRestructure({ ...r2, tone: t3, text: l2 });
          e2.commands.aiRephrase({ ...r2, tone: t3, text: l2 });
        }, 0);
      }
    }, [e2, n2, r2, l2]), o2 = (0, i.useCallback)((t3) => {
      e2 && (e2.chain().focus().aiGenerationShow().run(), setTimeout(() => {
        e2.commands.aiRephrase({ ...r2, tone: t3, text: l2 });
      }, 0));
    }, [e2, r2, l2]), s2 = (0, i.useCallback)((t3) => {
      e2 && (e2.chain().focus().aiGenerationShow().run(), setTimeout(() => {
        e2.commands.aiShorten({ ...r2, tone: t3, text: l2 });
      }, 0));
    }, [e2, r2, l2]);
    return { executeAICommand: a2, adjustTone: o2, trim: s2, translate: (0, i.useCallback)((t3) => {
      e2 && (e2.chain().focus().aiGenerationShow().run(), setTimeout(() => {
        e2.commands.aiTranslate(t3, { ...r2, stream: false, text: l2 });
      }, 0));
    }, [e2, r2, l2]), synonyms: (0, i.useCallback)(async () => {
      if (!e2) return;
      (0, X.K)(e2);
      let { from: t3, to: n3 } = e2.state.selection, l3 = e2.state.doc.textBetween(t3, n3, ""), { currentSentence: a3 } = await (0, D.m)(e2, n3 - 1), i2 = a3 ? a3.toLowerCase().indexOf(l3.toLowerCase().trim()) : -1;
      a3 && i2 > -1 && (e2.chain().focus().aiGenerationShow().run(), setTimeout(() => {
        e2.commands.aiSimplify({ ...r2, tone: JSON.stringify({ startIndex: i2, endIndex: i2 + l3.length }), text: a3, insert: false, stream: false });
      }, 0));
    }, [e2, r2]) };
  };
  var J = n(11179), $ = n(317);
  function q(e2) {
    let { aiActions: t2, state: n2 } = e2;
    return { [b.O5.PARAPHRASE]: { type: "executable", icon: (0, l.jsx)(d.lA, { className: "tiptap-button-icon" }), label: b.vI.PARAPHRASE, value: b.O5.PARAPHRASE, onSelect: () => {
      t2.executeAICommand(b.vI.PARAPHRASE);
    }, check: (e3) => !!(0, j.Mj)(e3) }, [b.O5.IMPROVE_FLUENCY]: { type: "executable", icon: (0, l.jsx)(d.oX, { className: "tiptap-button-icon" }), label: b.vI.IMPROVE_FLUENCY, value: b.O5.IMPROVE_FLUENCY, onSelect: () => {
      t2.executeAICommand(b.vI.IMPROVE_FLUENCY);
    }, check: (e3) => !!(0, j.Mj)(e3) }, [b.O5.ACADEMIC_TONE]: { type: "executable", icon: (0, l.jsx)(d.aw, { className: "tiptap-button-icon" }), label: b.vI.MAKE_ACADEMIC, value: b.O5.ACADEMIC_TONE, onSelect: () => {
      t2.executeAICommand(b.vI.MAKE_ACADEMIC);
    }, check: (e3) => !!(0, j.Mj)(e3) }, [b.O5.SIMPLIFY]: { type: "executable", icon: (0, l.jsx)(d.Go, { className: "tiptap-button-icon" }), label: b.vI.SIMPLIFY, value: b.O5.SIMPLIFY, onSelect: () => {
      t2.executeAICommand(b.vI.SIMPLIFY);
    }, check: (e3) => !!(0, j.Mj)(e3) }, [b.O5.TRIM]: { type: "nested", component: et, filterItems: true, icon: (0, l.jsx)(d.tH, { className: "tiptap-button-icon" }), items: O, label: b.vI.TRIM, value: b.O5.TRIM, check: (e3) => !!(0, j.Mj)(e3) }, [b.O5.CHANGE_TONE]: { type: "nested", component: ee, filterItems: true, icon: (0, l.jsx)(d.nV, { className: "tiptap-button-icon" }), items: F, label: b.vI.CHANGE_TONE, value: b.O5.CHANGE_TONE, check: (e3) => !!(0, j.Mj)(e3) }, [b.O5.SYNONYMS]: { type: "executable", icon: (0, l.jsx)(d.NC, { className: "tiptap-button-icon" }), label: b.vI.SYNONYMS, value: b.O5.SYNONYMS, onSelect: () => {
      t2.synonyms();
    }, check: () => !!n2 && n2.selectedCount >= 1 && n2.selectedCount <= 3 && !n2.isCitationPresent }, translateTo: { type: "nested", component: Q, filterItems: false, icon: (0, l.jsx)(d.SR, { className: "tiptap-button-icon" }), label: "Languages", value: "translateTo", check: (e3) => !!(0, j.Mj)(e3) } };
  }
  function K(e2) {
    return "nested" === e2.type;
  }
  function Q(e2) {
    let { editor: t2 } = e2, [n2] = (0, m.jV)(), [r2, a2] = (0, i.useState)(false), s2 = (0, J.U)(r2, a2), c2 = z(t2), { supportedLanguages: u2, recentlyUsedLanguage: g2 } = W(), f2 = (0, i.useCallback)((e3) => {
      c2.translate(e3);
    }, [c2]), x2 = (0, l.jsxs)(l.Fragment, { children: [g2.length > 0 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(h.N0, { children: "Recently Used" }), g2.map((e3) => (0, l.jsx)(h.Dr, { onClick: () => e3 && f2(e3), render: (0, l.jsx)(o.$n, { id: e3, "data-style": "ghost", children: (0, l.jsx)("span", { className: "tiptap-button-text", children: e3 }) }) }, e3))] }), (0, l.jsxs)(l.Fragment, { children: [u2.length > 0 && (0, l.jsx)(h.N0, { className: "capitalize", children: b.vI.TRANSLATE }), u2.map((e3) => (0, l.jsx)(h.Dr, { onClick: () => e3 && f2(e3), render: (0, l.jsx)(o.$n, { id: e3, "data-style": "ghost", children: (0, l.jsx)("span", { className: "tiptap-button-text", children: e3 }) }) }, e3))] })] });
    return n2 ? x2 : (0, l.jsx)("div", { ref: s2, children: (0, l.jsx)(h.W1, { placement: "right", open: r2, onOpenChange: a2, trigger: (0, l.jsx)(h.IU, { onMouseEnter: () => a2(true), onMouseLeave: () => a2(false), render: (0, l.jsx)(h.Dr, { render: (0, l.jsxs)(o.$n, { id: "inline-".concat(b.vI.TRANSLATE), "data-style": "ghost", children: [(0, l.jsx)(d.SR, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text capitalize", children: b.vI.TRANSLATE }), (0, l.jsx)(h.D4, { render: (0, l.jsx)(Z.v, {}) })] }) }) }), children: (0, l.jsx)(h.rm, { onMouseLeave: () => a2(false), children: (0, l.jsx)(p.ex, { children: (0, l.jsx)(h.rX, { className: "max-h-[300px] overflow-auto", children: x2 }) }) }) }) });
  }
  function ee(e2) {
    let { editor: t2 } = e2, [n2] = (0, m.jV)(), r2 = z(t2), [a2, s2] = (0, i.useState)(false), c2 = (0, J.U)(a2, s2), u2 = (0, i.useMemo)(() => V({ items: q({ aiActions: r2 }).CHANGE_TONE.items }, n2), [r2, n2]), g2 = (0, i.useCallback)((e3) => {
      r2.adjustTone(e3);
    }, [r2]), f2 = u2.map((e3) => (0, l.jsx)(h.Dr, { onClick: () => g2(e3.value || ""), render: (0, l.jsx)(o.$n, { id: "inline-".concat(e3.label), "data-style": "ghost", children: (0, l.jsx)("span", { className: "tiptap-button-text", children: e3.label }) }) }, e3.value));
    return n2 ? f2 : (0, l.jsx)("div", { ref: c2, children: (0, l.jsx)(h.W1, { placement: "right", open: a2, onOpenChange: s2, trigger: (0, l.jsx)(h.IU, { onMouseEnter: () => s2(true), onMouseLeave: () => s2(false), render: (0, l.jsx)(h.Dr, { render: (0, l.jsxs)(o.$n, { id: "inline-".concat(b.vI.CHANGE_TONE), "data-style": "ghost", children: [(0, l.jsx)(d.nV, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: b.vI.CHANGE_TONE }), (0, l.jsx)(h.D4, { render: (0, l.jsx)(Z.v, {}) })] }) }) }), children: (0, l.jsx)(h.rm, { onMouseLeave: () => s2(false), children: (0, l.jsx)(p.ex, { children: (0, l.jsx)(h.rX, { children: f2 }) }) }) }) });
  }
  function et(e2) {
    let { editor: t2 } = e2, [n2] = (0, m.jV)(), r2 = z(t2), [a2, s2] = (0, i.useState)(false), c2 = (0, J.U)(a2, s2), u2 = (0, i.useMemo)(() => V({ items: q({ aiActions: r2 }).TRIM.items }, n2), [r2, n2]), g2 = (0, i.useCallback)((e3) => {
      r2.trim(e3);
    }, [r2]), f2 = u2.map((e3) => (0, l.jsx)(h.Dr, { onClick: () => g2(e3.value || ""), render: (0, l.jsx)(o.$n, { id: "inline-".concat(e3.label), "data-style": "ghost", children: (0, l.jsx)("span", { className: "tiptap-button-text", children: e3.label }) }) }, e3.value));
    return n2 ? f2 : (0, l.jsx)("div", { ref: c2, children: (0, l.jsx)(h.W1, { placement: "right", open: a2, onOpenChange: s2, trigger: (0, l.jsx)(h.IU, { onMouseEnter: () => s2(true), onMouseLeave: () => s2(false), render: (0, l.jsx)(h.Dr, { render: (0, l.jsxs)(o.$n, { id: "inline-".concat(b.vI.TRIM), "data-style": "ghost", children: [(0, l.jsx)(d.tH, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: b.vI.TRIM }), (0, l.jsx)(h.D4, { render: (0, l.jsx)(Z.v, {}) })] }) }) }), children: (0, l.jsx)(h.rm, { onMouseLeave: () => s2(false), children: (0, l.jsx)(p.ex, { children: (0, l.jsx)(h.rX, { children: f2 }) }) }) }) });
  }
  function en(e2) {
    let { menuItem: t2, availableActions: n2, editor: r2 } = e2, { state: a2 } = H();
    if (!t2.value) return null;
    let i2 = n2[t2.value];
    if (!i2) return null;
    if (K(i2)) {
      let e3 = i2.component;
      return (0, l.jsx)(e3, { editor: r2 }, t2.value);
    }
    if ("executable" === i2.type) {
      let e3 = { stream: true, format: "rich-text", insert: false, language: a2.language };
      return (0, l.jsx)(h.Dr, { onClick: () => i2.onSelect({ editor: r2, options: e3 }), render: (0, l.jsxs)(o.$n, { id: "inline-".concat(i2.label), "data-style": "ghost", children: [i2.icon, (0, l.jsx)("span", { className: "tiptap-button-text", children: i2.label })] }) }, t2.value);
    }
    return null;
  }
  function el(e2) {
    let { editor: t2 } = e2, { editor: n2 } = (0, $.l)(t2), [r2] = (0, m.jV)(), a2 = z(n2), o2 = (0, C.W)(n2), s2 = (0, i.useMemo)(() => q({ aiActions: a2, state: o2 }), [a2, o2]), c2 = (0, i.useMemo)(() => {
      let e3 = {};
      return Object.entries(s2).forEach((t3) => {
        let [l2, r3] = t3;
        r3.check && n2 ? r3.check(n2) && (e3[l2] = r3) : e3[l2] = r3;
      }), e3;
    }, [s2, n2]), d2 = (0, i.useMemo)(() => (function(e3) {
      let t3 = (e4) => ({ label: e4.label, value: e4.value, icon: e4.icon, filterItems: "nested" === e4.type ? e4.filterItems : void 0 }), n3 = (e4) => e4.filter((e5) => !!e5).map(t3);
      return [{ label: "Rewrite", items: n3(Object.values([e3[b.O5.PARAPHRASE], e3[b.O5.IMPROVE_FLUENCY], e3[b.O5.ACADEMIC_TONE], e3[b.O5.SIMPLIFY], e3[b.O5.TRIM], e3[b.O5.CHANGE_TONE], e3[b.O5.SYNONYMS]])) }, { label: "Translate", items: n3(Object.values([e3.translateTo])) }];
    })(c2), [c2]), u2 = (0, i.useMemo)(() => (r2.trim() ? d2.reduce((e3, t3) => {
      let n3 = V(t3, r2);
      return n3.length > 0 && e3.push({ ...t3, items: n3 }), e3;
    }, []) : d2) || d2, [d2, r2]), p2 = (0, i.useCallback)((e3) => {
      if (!e3.value) return false;
      let t3 = s2[e3.value];
      return !!t3 && (!(K(t3) && t3.filterItems && r2.trim()) || V({ items: t3.items || [] }, r2).length > 0);
    }, [s2, r2]);
    if (!n2) return null;
    let g2 = u2.map((e3) => {
      var t3, n3;
      return { ...e3, items: null != (n3 = null == (t3 = e3.items) ? void 0 : t3.filter(p2)) ? n3 : [] };
    }).filter((e3) => e3.items.length > 0);
    return 0 === g2.length ? null : g2.map((e3, t3) => (0, l.jsxs)(i.Fragment, { children: [(0, l.jsxs)(h.rX, { children: [(0, l.jsx)(h.N0, { children: e3.label }), e3.items.map((e4) => (0, l.jsx)(en, { menuItem: e4, availableActions: s2, editor: n2 }, e4.value || t3))] }, t3), t3 < g2.length - 1 && (0, l.jsx)(B.w, { orientation: "horizontal" })] }, t3));
  }
  n(95287);
  var er = n(3473), ea = n(42459), ei = n(66793), eo = n(96610), es = n(5422), ec = n(36014), ed = n(69939), eu = n(89301), ep = n(37383);
  function em(e2) {
    var t2, n2;
    let { editor: r2, showRewriteModePaywall: a2, showPaymentError: i2, aiGenerationError: s2 } = e2, { activeFeature: c2 } = (0, C.W)(r2), d2 = (null == (t2 = r2.storage) ? void 0 : t2.ai) || (null == (n2 = r2.storage) ? void 0 : n2.aiAdvanced), u2 = null == d2 ? void 0 : d2.state;
    return i2 || a2 ? (0, l.jsxs)("div", { className: "flex flex-col", children: [(0, l.jsxs)("div", { className: "ml-0 flex flex-row justify-between items-center font-semibold text-sm text-gray-11 font-bold capitalize mb-4", children: [(0, l.jsx)("div", {}), (0, l.jsx)(o.$n, { className: "!bg-transparent hover:bg-gray-6 !p-0.5 focus:bg-gray-6 active:bg-gray-6 text-black", onClick: () => r2.commands.resetUiState(), tooltip: "discard", children: (0, l.jsx)(ed.U, {}) })] }), (0, l.jsx)(ep.Z, { showRewriteModePaywall: a2, aiGenerationError: s2, selectedTab: c2 })] }) : (0, l.jsx)("p", { className: "text-sm font-medium text-red-900 mb-1 pb-2", children: "string" == typeof u2 ? u2 : (0, eu.F)(u2).errorReason });
  }
  let eh = (e2) => (0, l.jsxs)("svg", { xmlns: "http://www.w3.org/2000/svg", width: "18", height: "18", viewBox: "0 0 18 18", fill: "none", ...e2, children: [(0, l.jsx)("path", { d: "M14.6704 3.69658L5.7543 1.39618C4.90624 1.17738 4.04137 1.68749 3.82257 2.53555L1.52217 11.4517C1.30337 12.2997 1.81348 13.1646 2.66154 13.3834L11.5776 15.6838C12.4257 15.9026 13.2906 15.3925 13.5094 14.5444L15.8098 5.62831C16.0286 4.78025 15.5185 3.91538 14.6704 3.69658Z", fill: "url(#paint0_linear_800_7971)", fillOpacity: "0.4" }), (0, l.jsx)("path", { d: "M11.2826 2.35474H1.58584C0.710003 2.35474 0 3.06474 0 3.94057V13.6373C0 14.5131 0.710003 15.2231 1.58584 15.2231H11.2826C12.1584 15.2231 12.8684 14.5131 12.8684 13.6373V3.94057C12.8684 3.06474 12.1584 2.35474 11.2826 2.35474Z", fill: "url(#paint1_linear_800_7971)" }), (0, l.jsx)("path", { d: "M9.91831 7.44885L7.6849 7.13985L6.68654 5.21302C6.65926 5.16026 6.61438 5.11756 6.55896 5.09159C6.42 5.02629 6.2511 5.08073 6.18161 5.21302L5.1832 7.13985L2.94982 7.44885C2.88824 7.45722 2.83195 7.48485 2.78884 7.52676C2.73673 7.57774 2.70802 7.64633 2.70901 7.71746C2.71 7.78858 2.74061 7.85641 2.79412 7.90609L4.41003 9.40586L4.02824 11.5236C4.01932 11.5729 4.02503 11.6236 4.04477 11.6699C4.06455 11.7162 4.09754 11.7563 4.14004 11.7857C4.1825 11.8151 4.23281 11.8325 4.28518 11.8361C4.3376 11.8397 4.38997 11.8292 4.43639 11.8058L6.43407 10.806L8.43171 11.8058C8.48626 11.8335 8.54958 11.8427 8.61027 11.8326C8.76335 11.8075 8.86627 11.6693 8.83986 11.5236L8.45811 9.40586L10.074 7.90609C10.118 7.86506 10.147 7.81146 10.1558 7.75282C10.1796 7.60629 10.0723 7.47062 9.91831 7.44885Z", fill: "url(#paint2_linear_800_7971)" }), (0, l.jsxs)("defs", { children: [(0, l.jsxs)("linearGradient", { id: "paint0_linear_800_7971", x1: "14.934", y1: "5.1104", x2: "2.70327", y2: "13.3941", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { offset: "0.0480121", stopColor: "#ECB441" }), (0, l.jsx)("stop", { offset: "1", stopColor: "#FFF1D6" })] }), (0, l.jsxs)("linearGradient", { id: "paint1_linear_800_7971", x1: "11.8525", y1: "3.7093", x2: "-5.07962", y2: "19.9641", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { offset: "0.0480121", stopColor: "#ECB441" }), (0, l.jsx)("stop", { offset: "1", stopColor: "#FFF1D6" })] }), (0, l.jsxs)("linearGradient", { id: "paint2_linear_800_7971", x1: "2.70898", y1: "14.3766", x2: "15.4784", y2: "-1.85479", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { stopColor: "#956A11" }), (0, l.jsx)("stop", { offset: "1", stopColor: "#CC9014", stopOpacity: "0.08" })] })] })] });
  var eg = n(4587), ef = n(20335), ex = n(20417), eC = n(16669), eb = n(2341), ev = n(48883);
  function ew(e2) {
    var t2, n2;
    let { toolbarName: r2 } = e2, { genAiBalance: a2, isPrime: i2, isFreeTrialPlan: o2 } = (0, P.On)(), { authState: s2 } = (0, ev.Z)(), { showProUpgrade: c2 } = (0, eg.F)(s2, a2), d2 = (null == a2 || null == (t2 = a2.freeCreditsBalanceDtoList) ? void 0 : t2.reduce((e3, t3) => {
      if (t3.freeCreditsName.includes("GENAI") && t3.featuresAndLimits) {
        var n3;
        return e3 + ((null == (n3 = t3.featuresAndLimits[0]) ? void 0 : n3.featureLimit) || 0);
      }
      return e3;
    }, 0)) || 0, u2 = (null != (n2 = null == a2 ? void 0 : a2.totalBalance) ? n2 : 0) - d2, { t: p2 } = (0, ex.B)("tip-tap-web-editor-v3"), { message: m2 } = (0, ef.p)(a2, u2, p2, void 0, void 0, i2, o2 ? "paperpal-free-trial-7-days" : void 0);
    return !a2 || a2.isUnlimited || i2 && !c2 ? null : (0, l.jsx)("div", { className: "no-twp w-full", children: (0, l.jsxs)("div", { className: "bg-gray-4 flex items-center justify-between\n            px-[10px] py-2 mt-[5px]\n            border border-gray-4\n            ".concat("KeepWritingToolbar" === r2 ? "rounded-b-[5px]" : "rounded-b-[13px]", "\n          "), children: [(0, l.jsx)("p", { className: "text-[10px] leading-tight", children: m2 }), (0, l.jsxs)(ey, { href: "/plans", target: "_blank", "data-intent": "upgrade-intent", "data-test-id": c2 ? "upgrade-to-pro-cta-footer" : "upgrade-cta-footer", id: "upgrade-cta-footer", children: [c2 ? "UPGRADE TO PRO" : "UPGRADE", c2 ? (0, l.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/pro_icon.webp", alt: "pro", width: 20, height: 20 }) : (0, l.jsx)(eh, { stroke: "transparent", width: 20 })] })] }) });
  }
  let ey = (0, eC.I4)(eb.u, { display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", fontWeight: 500, paddingInline: "8px", paddingBlock: "4px", borderRadius: "4px", background: eC.w4.colors.blue9, color: eC.w4.colors.white, "&:hover": { opacity: 0.9 } });
  var ej = n(72301), eI = n(52899);
  class eN extends i.Component {
    static getDerivedStateFromError(e2) {
      return { hasError: true, error: e2 };
    }
    componentDidCatch(e2, t2) {
      console.error("MarkdownErrorBoundary error details:", { error: e2, errorInfo: t2, thisText: this.props.text, reqId: this.props["data-req-id"] });
    }
    render() {
      return this.state.hasError ? this.props.fallback || (0, l.jsx)("div", { className: "markdown-error-fallback", children: (0, l.jsx)("pre", { style: { whiteSpace: "pre-wrap", fontFamily: "inherit" }, children: this.props.text || "Error rendering content" }) }) : this.props.children;
    }
    constructor(e2) {
      super(e2), this.state = { hasError: false };
    }
  }
  var ek = n(75440), eR = n(98549), eE = n(24681), eS = n(20992), eM = n(2673);
  function eL(e2) {
    let { editor: t2, isError: n2, showPaymentError: r2, setShowTrackChange: a2, showTrackChange: s2 } = e2, { results: c2, activeFeature: u2, activeResultIndexByFeature: p2, activeGroup: m2, aiGenerationIsLoading: h2 } = (0, C.W)(t2), g2 = z(t2), f2 = (0, i.useMemo)(() => Object.keys(null != c2 ? c2 : {}), [c2]), x2 = (0, i.useMemo)(() => !!m2, [m2]), b2 = (0, i.useMemo)(() => {
      var e3, t3;
      return u2 && null != (t3 = null == c2 || null == (e3 = c2[u2]) ? void 0 : e3.length) ? t3 : 0;
    }, [c2, u2]), v2 = (0, i.useMemo)(() => {
      var e3;
      return u2 && null != (e3 = null == p2 ? void 0 : p2[u2]) ? e3 : 0;
    }, [u2, p2]), w2 = (0, i.useCallback)(() => {
      let e3 = v2 > 0 ? v2 - 1 : b2 - 1;
      t2.commands.uiStateSetActiveResultIndexByFeature(e3);
    }, [v2, t2, b2]), y2 = (0, i.useCallback)(() => {
      let e3 = v2 < b2 - 1 ? v2 + 1 : 0;
      t2.commands.uiStateSetActiveResultIndexByFeature(e3);
    }, [v2, t2, b2]), j2 = (0, i.useCallback)((e3) => {
      var n3;
      if (t2.commands.uiStateSetActiveFeature(e3), (null == c2 || null == (n3 = c2[e3]) || !n3.length) && !r2) switch (m2) {
        case "trim":
          g2.trim(e3);
          break;
        case "tone":
          g2.adjustTone(e3);
          break;
        default:
          g2.executeAICommand(e3);
      }
    }, [t2, c2, m2, g2, r2]), I2 = m2 || u2;
    return (0, l.jsx)(l.Fragment, { children: (0, l.jsxs)("div", { className: "flex w-full border-b border-gray-300 overflow-hidden flex-col", children: [(I2 || b2 > 1) && (0, l.jsxs)("div", { className: "flex w-full ".concat(x2 ? "m-3" : "mx-3 mt-3", "  justify-between"), children: [(0, l.jsx)("div", { className: "flex items-center  font-semibold text-sm text-gray-600 mx-1", children: (0, l.jsx)("span", { className: "capitalize", children: I2 }) }), (0, l.jsxs)("div", { className: "flex items-center gap-2 mr-5", children: [!n2 && x2 && (0, l.jsxs)("div", { className: "flex text-xs font-medium text-blue-12 items-center gap-2 ml-auto", children: ["Show changes", (0, l.jsx)(eM.j, { checked: s2, trackingProperties: { CTALabel: "Show track change", sectionName: "Inline editor" }, onClick: () => a2(!s2) })] }), b2 > 1 && (0, l.jsxs)("div", { className: "flex items-center text-sm text-gray-600", children: [(0, l.jsx)(o.$n, { className: "border-0 !bg-transparent text-gray-11 cursor-pointer disabled:text-gray-6 disabled:cursor-default", onClick: w2, "data-type": "small", "data-size": "small", disabled: h2, children: (0, l.jsx)(d.gu, { className: "tiptap-button-icon" }) }), (0, l.jsxs)("span", { children: [v2 + 1, " of ", b2] }), (0, l.jsx)(o.$n, { className: "border-0 !bg-transparent text-gray-11 cursor-pointer disabled:text-gray-6 disabled:cursor-default", onClick: y2, "data-type": "small", "data-size": "small", disabled: h2, children: (0, l.jsx)(d.Vj, { className: "tiptap-button-icon" }) })] })] })] }), (0, l.jsx)("div", { className: "flex w-full", children: x2 && (0, l.jsx)("div", { className: "flex gap-1 ml-6 relative z-10 ", children: f2.map((e3) => {
      var t3, n3;
      let r3 = null != (n3 = null == c2 || null == (t3 = c2[e3]) ? void 0 : t3.filter((e4) => "" !== e4.trim()).length) ? n3 : 0, a3 = e3 === u2;
      return (0, l.jsxs)(o.$n, { onClick: () => j2(e3), disabled: h2, className: "\n                      shrink-0 px-3 py-2 text-sm font-medium \n                      inline-flex\n                      !rounded-t-md !rounded-b-none\n                      focus:outline-none\n                      !border !border-solid\n                     \n                      ".concat(a3 ? "!text-gray-600 !bg-white !border-gray-300 !border-b-transparent" : "!text-blue-600 !bg-blue-50 !border-blue-50 !border-b-gray-300", " \n                       ").concat(h2 || a3 ? "cursor-not-allowed !text-gray-300" : "cursor-pointer hover:!text-gray-800 hover:!bg-blue-4", "\n                    "), children: [e3, r3 > 0 && (0, l.jsx)("span", { className: "rounded-full bg-blue-200 px-2 text-xs hidden md:inline-flex", children: r3 })] }, e3);
    }) }) })] }) });
  }
  let eA = () => (0, l.jsx)(l.Fragment, { children: (0, l.jsxs)("div", { role: "status", className: "flex flex-col w-full items-start gap-[2px] animate-pulse", children: [(0, l.jsx)("div", { className: "w-full h-[20px] bg-gray-5" }), (0, l.jsx)("div", { className: "w-full h-[20px] bg-gray-5" }), (0, l.jsx)("div", { className: "w-full h-[20px] bg-gray-5" }), (0, l.jsx)("div", { className: "w-2/3 h-[20px] bg-gray-5" })] }) }), eH = (e2) => {
    let { editor: t2, activeResult: n2, showPaymentError: r2, showRewriteModePaywall: a2, aiGenerationError: o2, activeFeature: s2, isTabView: c2, selectedText: d2, finished: u2 = true } = e2, [p2, m2] = (0, i.useState)(false), h2 = r2 || a2, g2 = (0, i.useMemo)(() => s2 === b.vI.TRIM || s2 === b.vI.TRIM_HIGH || s2 === b.vI.TRIM_LESS || s2 === b.vI.TRIM_MODERATE, [s2]), f2 = (0, i.useMemo)(() => c2 && u2 && d2 && n2 && p2 ? (0, ek.o)(d2, n2) : null, [c2, u2, d2, n2, p2]);
    return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(eL, { editor: t2, isError: h2 && !n2, showTrackChange: p2, showPaymentError: r2, setShowTrackChange: m2 }), (0, l.jsxs)("div", { className: "w-[97%] overflow-auto  ".concat(c2 ? "border-[1px] border-solid border-gray-7 dark:border-neutral-700 rounded-md mx-2 mb-2 p-4 -mt-px" : "p-1 m-3"), children: [!n2 && !h2 && (0, l.jsx)("div", { className: "mb-2 -mx-4", children: g2 ? (0, l.jsx)(eR.M, { showLottie: false }) : (0, l.jsx)(eA, {}) }), c2 && u2 && p2 && f2 && f2.length > 0 ? (0, l.jsx)(eE.N3, { css: { whiteSpace: "break-spaces" }, children: f2.map((e3, t3) => (0, l.jsx)(eE.$C, { chunk: e3 }, t3)) }) : n2 ? (0, l.jsx)(eN, { text: n2, fallback: (0, l.jsx)("p", { dangerouslySetInnerHTML: { __html: n2 }, className: "block text-base font-normal text-gray-12 notranslate", "data-insertion-type": "ai-generated", "data-feature-name": s2 ? s2.toString() : "", "data-req-id": "", "data-source": "INLINE" }), children: (0, l.jsx)(i.Suspense, { fallback: (0, l.jsx)(eA, {}), children: (0, l.jsx)("div", { "data-insertion-type": "ai-generated", "data-feature-name": s2 ? s2.toString() : "", "data-req-id": "", "data-source": "INLINE", children: (0, l.jsx)(eS.l5, { className: "notranslate", mode: u2 ? "static" : "streaming", parseIncompleteMarkdown: !u2, children: n2 }) }) }) }) : (0, l.jsx)(l.Fragment, { children: h2 && (0, l.jsx)("div", { className: "max-h-80 mx-2 overflow-auto rounded-md", children: (0, l.jsx)(em, { editor: t2, showRewriteModePaywall: a2, showPaymentError: r2, aiGenerationError: o2 }) }) })] })] });
  };
  var eT = n(30689);
  let eZ = (e2) => {
    var t2;
    let { results: n2, selectedSynonyms: r2, setSelectedSynonyms: a2 } = e2, i2 = null == (t2 = n2[b.vI.SYNONYMS]) ? void 0 : t2[0];
    return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "grid w-full px-5 py-3 font-medium text-gray-9", children: "Synonyms" }), (0, l.jsx)(eV, { currentResponse: i2, selectedSynonyms: r2, setSelectedSynonyms: a2 })] });
  }, eV = (e2) => {
    let { currentResponse: t2, selectedSynonyms: n2, setSelectedSynonyms: r2 } = e2;
    return (0, i.useEffect)(() => {
      let e3 = null == t2 ? void 0 : t2.split(eT.Fp)[0];
      e3 && r2(e3);
    }, [t2, r2]), (0, l.jsx)("ul", { className: "grid text-sm w-full gap-2 grid-cols-1 mb-2", children: null == t2 ? void 0 : t2.split(eT.Fp).map((e3) => (0, l.jsxs)("li", { className: "flex gap-3 items-center", children: [(0, l.jsx)("input", { type: "radio", className: "w-[16px] h-[16px]", id: e3, checked: n2 === e3, name: "synonymSelection", onChange: (e4) => {
      r2(e4.target.id);
    } }), (0, l.jsx)("div", { className: "flex gap-2", "data-insertion-type": "ai-generated", "data-feature-name": "Synonyms", "data-source": "INLINE", children: (0, l.jsx)("label", { className: "block w-[200px] text-blue-11 font-medium", children: e3 }) })] })) });
  };
  function eB(e2) {
    let { children: t2 } = e2, { value: n2, AiMenuStateContext: r2 } = (function() {
      let [e3, t3] = (0, i.useState)(A), n3 = (0, i.useCallback)((e4) => {
        t3((t4) => ({ ...t4, ...e4 }));
      }, []), l2 = (0, i.useCallback)((e4, t4) => {
        let l3 = t4 || (null == e4 ? void 0 : e4.getBoundingClientRect()) || null;
        n3({ fallbackAnchor: { element: e4, rect: l3 } });
      }, [n3]), r3 = (0, i.useCallback)(() => {
        t3(A), (0, w.Tr)();
      }, []);
      return { value: (0, i.useMemo)(() => ({ state: e3, updateState: n3, setFallbackAnchor: l2, reset: r3 }), [e3, n3, l2, r3]), AiMenuStateContext: L };
    })();
    return (0, l.jsx)(r2.Provider, { value: n2, children: t2 });
  }
  function eG(e2) {
    var t2;
    let { editor: n2 } = e2, { editor: r2 } = (0, $.l)(n2), [a2, o2] = (0, i.useState)(false), { state: d2, updateState: u2, setFallbackAnchor: g2, reset: f2 } = H(), { show: x2, store: E2 } = (0, m.w6)(), L2 = (0, i.useRef)(null), { aiGenerationActive: A2, aiGenerationIsLoading: Z2, aiGenerationError: V2, aiGenerationHasMessage: B2, activeFeature: G2, activeGroup: W2, results: F2, resultRequestIds: O2, activeResultIndexByFeature: D2, selectedText: X2 } = (0, C.W)(r2), [_2, U2] = (0, i.useState)(""), { isPrime: z2 } = (0, P.On)(), J2 = (0, es.zV)(), { hasText: q2, isFileAttached: K2 } = (0, es.uA)(J2), { activeResult: Q2, activeRequestId: ee2 } = (function(e3) {
      var t3, n3, l2, r3, a3;
      let { results: i2, activeFeature: o3, activeResultIndexByFeature: s2, resultRequestIds: c2 } = e3, d3 = null != (l2 = null == s2 ? void 0 : s2[o3]) ? l2 : 0;
      return { activeResult: null != (r3 = null == i2 || null == (t3 = i2[o3]) ? void 0 : t3[d3]) ? r3 : "", activeRequestId: null != (a3 = null == c2 || null == (n3 = c2[o3]) ? void 0 : n3[d3]) ? a3 : "" };
    })({ results: F2, activeFeature: G2, activeResultIndexByFeature: D2, resultRequestIds: O2 }), et2 = (0, i.useCallback)(() => {
      r2 && (f2(), null == E2 || E2.hideAll(), r2.commands.resetUiState(), o2(false), L2.current = null);
    }, [r2, f2, E2]), en2 = (0, i.useCallback)((e3) => {
      E2.setAnchorElement(e3);
    }, [E2]), er2 = (0, i.useCallback)((e3, t3, n3) => {
      g2(e3, t3), n3 && (L2.current = n3);
    }, [g2]), { showRewriteModePaywall: ed2 } = Y({ isPrime: z2, selectedTab: G2 }), eu2 = (0, i.useCallback)(() => {
      if (!J2.getSnapshot().isOverlayOpen) {
        if (V2) return void et2();
        Z2 || B2 ? o2(true) : et2();
      }
    }, [Z2, V2, B2, et2, J2]);
    !(function(e3) {
      let { editor: t3, aiGenerationActive: n3, setAnchorElement: l2, fallbackAnchor: r3 } = e3, a3 = (0, i.useRef)(null);
      (0, i.useEffect)(() => {
        if (!t3 || !n3) return;
        let e4 = (e5) => {
          let { editor: t4 } = e5, n4 = t4.storage.ai || t4.storage.aiAdvanced;
          if ((null == n4 ? void 0 : n4.state) === "loading") {
            let e6 = (0, w.PR)(t4);
            e6 && e6 !== t4.view.dom && (a3.current && (a3.current.remove(), a3.current = null), l2(e6));
          }
        };
        return t3.on("transaction", e4), () => {
          t3.off("transaction", e4), a3.current && (a3.current.remove(), a3.current = null);
        };
      }, [t3, n3, l2, r3]);
    })({ editor: r2, aiGenerationActive: A2, setAnchorElement: en2, fallbackAnchor: d2.fallbackAnchor }), (function(e3) {
      let { editor: t3, aiGenerationActive: n3, showMenuAtElement: l2, setMenuVisible: r3, onSelectionChange: a3, prevent: o3 = false } = e3;
      (0, i.useEffect)(() => {
        if (!t3 || !n3 || o3) return;
        let e4 = (e5) => {
          var t4;
          if (null == (t4 = e5.state.selection) ? void 0 : t4.empty) return;
          let i3 = (0, j.sI)(e5), o4 = !!(i3 && n3);
          if (o4 && i3) {
            let t5 = i3.getBoundingClientRect(), n4 = (0, y.Q)(e5);
            null == a3 || a3(i3, t5, n4 ? n4.bottom - t5.bottom : void 0), l2(i3);
          }
          r3(o4);
        };
        e4(t3);
        let i2 = (t4) => {
          let { editor: n4 } = t4;
          e4(n4);
        };
        return t3.on("transaction", i2), () => {
          t3.off("transaction", i2);
        };
      }, [t3, n3, l2, r3, a3, o3]);
    })({ editor: r2, aiGenerationActive: A2, showMenuAtElement: x2, setMenuVisible: (e3) => u2({ isOpen: e3 }), onSelectionChange: er2, prevent: Z2 }), (0, i.useEffect)(() => {
      A2 && d2.fallbackAnchor.element && E2.setAnchorElement(d2.fallbackAnchor.element);
    }, [A2, d2.fallbackAnchor.element, E2]), (0, i.useEffect)(() => {
      !A2 && d2.isOpen && et2();
    }, [A2, d2.isOpen, et2]);
    let ep2 = (e3) => (null == e3 || e3.focus(), e3 && !eh2(e3) && e3.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }), setTimeout(() => E2.setAutoFocusOnShow(false), 0), false), eh2 = (e3) => {
      let t3 = e3.getBoundingClientRect();
      return (window.innerHeight || document.documentElement.clientHeight) - t3.bottom >= 200;
    }, eg2 = (0, i.useMemo)(() => {
      var e3;
      return { ...(null == r2 || null == (e3 = r2.storage.ai.generatedWith) ? void 0 : e3.options) || {}, tone: G2, format: "rich-text" };
    }, [r2, G2]), ef2 = (0, i.useMemo)(() => {
      let e3 = "PAYMENT_REQUIRED" === V2 || V2 === ec.a.REWRITE_WORD_COUNT_LIMIT_EXCEEDED, t3 = !!V2 && !e3, n3 = !!V2 && !W2, l2 = e3 || ed2, r3 = "" === Q2 && (e3 || ed2);
      return { isPaymentRequired: e3, showErrorView: t3, showActions: !Z2 && !!G2 && !n3 && !r3, showPaywallCard: l2 };
    }, [V2, Z2, G2, W2, Q2, ed2]), ex2 = (0, i.useCallback)(() => (function(e3) {
      if (!e3 || e3.state.selection.empty) return;
      let { from: t3, to: n3 } = e3.state.selection, l2 = (0, ea.f)(e3.state.doc, t3, n3);
      if (!l2.trim()) return;
      let { citationSelection: r3, processHtmlContent: a3 } = (0, ei.B)(e3);
      return r3.length > 0 && a3 ? { text: l2, html: a3, citations: r3 } : { text: l2 };
    })(r2), [r2]), { handleOnAccept: eC2, handleOnCopy: eb2, handleOnReject: ev2 } = (function(e3) {
      let { editor: t3, activeResult: n3, closeAiMenu: l2, selectedSynonyms: r3, activeRequestId: a3, isOpen: o3 } = e3, { incSynonymsAccepted: s2 } = (0, I.C)(), { successToast: c2, errorToast: d3 } = (0, M.d)(), { triggerConfetti: u3 } = (0, S.A1)(), { activeFeature: p2, citationSelection: m2 } = (0, C.W)(t3), h2 = (0, i.useCallback)(() => {
        t3 && (t3.commands.aiReject(), l2());
      }, [l2, t3]), g3 = (0, i.useCallback)(async (e4) => {
        var i2, o4, c3;
        let { isMarkDown: d4 } = e4;
        if (!t3) return;
        let h3 = null != (c3 = null == (i2 = t3.storage) ? void 0 : i2.ai) ? c3 : null == (o4 = t3.storage) ? void 0 : o4.aiAdvanced, g4 = p2 === b.vI.SYNONYMS ? r3 : T(n3, m2), f4 = "";
        try {
          f4 = d4 ? await (0, N.S)(g4) : g4;
        } catch (e5) {
          console.error("AI Menu hook Error processing markdown text:".concat(p2), e5), f4 = g4;
        }
        null == u3 || u3(), h3.response = f4, h3.pastResponses = [f4], p2 === b.vI.SYNONYMS && s2();
        let { from: x3, to: C2 } = t3.state.selection;
        t3.commands.aiAccept({ append: false }), l2();
        let { to: v2 } = t3.state.selection, w2 = p2 === b.vI.KEEP_WRITING ? C2 : x3;
        t3.chain().focus().setTextSelection({ from: w2, to: v2 }).setAiInsertMark({ "data-insertion-type": "ai-generated", "data-req-id": null != a3 ? a3 : "", "data-feature-name": p2, "data-source": "INLINE" }).setTextSelection(v2).run();
      }, [t3, m2, n3, l2, u3, p2, r3, s2, a3]), f3 = (0, i.useCallback)(async () => {
        try {
          if (!t3) return;
          let e4 = T(n3, m2);
          l2();
          let r4 = await (0, N.S)(e4), i2 = (0, k.w)(r4, null != p2 ? p2 : "", null != a3 ? a3 : "", "INLINE"), o4 = new DOMParser().parseFromString(i2, "text/html").body.innerText;
          (0, R.x)(i2, o4), c2({ message: "Copied to clipboard" });
        } catch (e4) {
          d3({ message: "Failed to copy" });
        }
      }, [t3, n3, p2, a3, l2, c2, d3, m2]);
      return (0, i.useEffect)(() => {
        t3 && (o3 ? t3.commands.setAiMenuOpen(true) : t3.commands.setAiMenuOpen(false));
      }, [t3, o3]), { handleOnReject: h2, handleOnAccept: g3, handleOnCopy: f3 };
    })({ activeResult: Q2, editor: r2, selectedSynonyms: _2, closeAiMenu: et2, activeRequestId: ee2, isOpen: d2.isOpen }), ey2 = (0, i.useCallback)(() => {
      eC2({ isMarkDown: !W2 });
    }, [W2, eC2]), eN2 = (0, i.useCallback)((e3) => {
      var t3, n3;
      "Escape" === e3.key && (null != (t3 = (n3 = e3.target).closest) && t3.call(n3, '[aria-expanded="true"]') || (e3.preventDefault(), eu2()));
    }, [eu2]);
    return r2 && d2.isOpen && A2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(h.W1, { open: d2.isOpen, placement: "bottom-start", store: E2, children: (0, l.jsxs)(h.rm, { onClickOutside: eu2, onKeyDownCapture: eN2, className: "tiptap-ai-menu flex flex-col", autoFocusOnShow: ep2, flip: false, style: { width: (0, eo.Qt)(r2), top: null != (t2 = L2.current) ? t2 : "auto" }, children: [(0, l.jsxs)(s.Zp, { className: "[&_[data-test-id='writing-text-area']]:w-full", children: [ef2.showErrorView && (0, l.jsx)(eF, { editor: r2, error: V2 }), Z2 && G2 === b.vI.SYNONYMS && (0, l.jsx)(eW, { editor: r2, closeAiMenu: et2 }), !ef2.showErrorView && (0, l.jsxs)(l.Fragment, { children: [G2 ? (0, l.jsx)(l.Fragment, { children: G2 === b.vI.SYNONYMS ? (0, l.jsx)(l.Fragment, { children: Z2 ? null : ef2.showPaywallCard ? (0, l.jsx)("div", { className: "max-h-80 mx-2 overflow-auto rounded-md", children: (0, l.jsx)(em, { editor: r2, showRewriteModePaywall: ed2, showPaymentError: ef2.isPaymentRequired, aiGenerationError: V2 }) }) : (0, l.jsx)(eZ, { results: F2, selectedSynonyms: _2, setSelectedSynonyms: U2 }) }) : (0, l.jsx)(eH, { editor: r2, activeResult: Q2, activeFeature: G2, showPaymentError: ef2.isPaymentRequired, showRewriteModePaywall: ed2, aiGenerationError: V2, isTabView: !!W2, selectedText: X2, finished: ef2.showActions }) }) : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(eI.U, { onClose: et2, statusStore: J2, surface: "ai_menu", getSelection: ex2 }), !(q2 || K2) && (0, l.jsx)(p.Nf, { flip: false, unmountOnHide: true, autoFocus: false, autoFocusOnShow: ep2, autoFocusOnHide: ep2, getAnchorRect: () => {
      var e3;
      return (null == (e3 = document.querySelector(".tiptap-ai-menu")) ? void 0 : e3.getBoundingClientRect()) || null;
    }, children: (0, l.jsx)(p.ex, { style: { display: "block", minWidth: "300px" }, children: (0, l.jsx)(el, {}) }) })] }), ef2.showActions && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(v, { editor: r2, feature: G2, options: eg2, onAccept: ey2, onReject: ev2, onCopy: eb2 }), (0, l.jsx)(ew, {})] })] })] }), (ef2.isPaymentRequired || ed2) && (0, l.jsx)(ej.a, {})] }) }), a2 && (0, l.jsx)(c, { openDialogBox: a2, handleOnAccept: ey2, handleOnReject: ev2, setOpenDialogBox: o2, aiGenerationHasMessage: B2 })] }) : null;
  }
  function eW(e2) {
    let { editor: t2, closeAiMenu: n2 } = e2, r2 = (0, i.useCallback)(() => {
      t2 && (t2.commands.aiReject(), n2());
    }, [t2, n2]);
    return (0, l.jsxs)("div", { className: "tiptap-ai-menu-progress", children: [(0, l.jsxs)("div", { className: "tiptap-spinner-alt", children: [(0, l.jsx)("span", { children: "Paperpal is writing..." }), (0, l.jsxs)("div", { className: "dots-container", children: [(0, l.jsx)("div", { className: "dot" }), (0, l.jsx)("div", { className: "dot" }), (0, l.jsx)("div", { className: "dot" })] })] }), (0, l.jsx)(o.e2, { children: (0, l.jsx)(o.$n, { "data-style": "ghost", title: "Stop", onClick: r2, children: (0, l.jsx)(u, { className: "tiptap-button-icon" }) }) })] });
  }
  function eF(e2) {
    let { editor: t2, error: n2 } = e2, { reset: r2 } = H(), a2 = (0, i.useCallback)(() => {
      t2 && (t2.chain().aiReject({ type: "reset" }).run(), r2(), t2.commands.resetUiState());
    }, [t2, r2]);
    return (0, l.jsxs)("div", { className: "tiptap-ai-menu-error", children: [(0, l.jsx)("div", { className: "tiptap-spinner-alt", children: (0, l.jsx)("span", { className: "text-red-9", children: n2 }) }), (0, l.jsx)(o.e2, { children: (0, l.jsx)(o.$n, { "data-style": "ghost", title: "Close", onClick: a2, children: (0, l.jsx)(d.MR, { className: "tiptap-button-icon" }) }) })] });
  }
  function eO(e2) {
    let { editor: t2 } = e2;
    return (0, l.jsx)(eB, { children: (0, l.jsx)(er.d, { children: (0, l.jsx)(eG, { editor: t2 }) }) });
  }
}, 45863: (e, t, n) => {
  "use strict";
  n.d(t, { L: () => i });
  var l = n(54615), r = n(39382), a = n(53239);
  function i() {
    return { downloadDocument: (0, a.useCallback)(async (e2, t2, n2) => {
      try {
        let a2 = localStorage.getItem(l.h), i2 = await fetch("".concat("https://edit-api.paperpal.com", "/api/v2/draft/").concat(t2, "/export/").concat(e2), { method: "POST", headers: { ...{ "X-Product": "paperpal-edit-for-web" }, "X-Host": (0, r.y)(), authorization: "Bearer ".concat(a2), "Content-Type": "application/json" }, body: n2 ? JSON.stringify(n2) : JSON.stringify({ citations: [] }), credentials: "omit" });
        if (i2.ok) {
          let t3 = await i2.blob(), n3 = (function(e3, t4) {
            let n4 = e3.get("Content-Disposition"), l3 = n4 && n4.match(/filename="(.+)"/);
            return l3 && l3[1] ? (function(e4, t5) {
              try {
                let t6 = e4.replace(/\+/g, " ");
                return decodeURIComponent(t6);
              } catch (e5) {
                return t5;
              }
            })(l3[1], t4) : t4;
          })(i2.headers, "file".concat("word" === e2 ? ".docx" : ".pdf")), l2 = URL.createObjectURL(t3), r2 = document.createElement("a");
          r2.href = l2, r2.download = n3, r2.click(), URL.revokeObjectURL(l2);
        } else throw console.error("Downloading document ", e2, t2, JSON.stringify(i2)), Error("Failed to download document: ".concat(i2.status, " ").concat(i2.statusText));
      } catch (n3) {
        throw console.error("Downloading document ", e2, t2, JSON.stringify(n3)), Error("Failed to download document");
      }
    }, []) };
  }
}, 46017: (e, t, n) => {
  "use strict";
  n.d(t, { Ix: () => d, jV: () => o, uB: () => s, w6: () => c });
  var l = n(8912), r = n(32617), a = n(76176), i = n(53239);
  function o() {
    var e2;
    let t2 = l.Ay(), n2 = null != (e2 = r.O$(t2, "value")) ? e2 : "";
    if (!t2) throw Error("useComboboxValueState must be used within ComboboxProvider");
    return [n2, t2.setValue];
  }
  function s() {
    let e2 = a.c();
    return r.O$(e2, (e3) => {
      var t2;
      return (null == (t2 = e3.currentPlacement) ? void 0 : t2.split("-")[0]) || "bottom";
    });
  }
  function c() {
    let e2 = a.c(), t2 = (0, i.useCallback)((t3) => {
      e2.setAnchorElement(t3), e2.show(), e2.setAutoFocusOnShow(true);
    }, [e2]);
    return (0, i.useMemo)(() => ({ store: e2, show: t2 }), [e2, t2]);
  }
  function d(e2, t2) {
    return (0, i.useCallback)((n2) => !n2.currentTarget.hasAttribute("aria-expanded") && !t2 && (null == e2 || e2.hideAll(), false), [e2, t2]);
  }
}, 46061: (e, t, n) => {
  "use strict";
  n.d(t, { f: () => s });
  var l = n(30131), r = n(12029), a = n(96590);
  let i = (e2) => {
    var t2, n2;
    return null != (n2 = null == (t2 = a.pJ.getState(e2)) ? void 0 : t2.binding) ? n2 : null;
  }, o = (e2) => {
    var t2;
    return !!(null == (t2 = e2.getMeta(a.pJ)) ? void 0 : t2.isChangeOrigin);
  };
  function s(e2, t2, n2) {
    let s2 = new l.hs(e2), c = 0, d = (e3) => {
      let n3 = s2.getState(e3), l2 = n3 && e3.doc.nodeAt(n3.pos);
      return n3 && l2 && t2(l2) ? { pos: n3.pos, node: l2, session: n3.session } : null;
    }, u = (e3, t3) => {
      var n3, r2;
      let a2 = null != (r2 = null == (n3 = e3.doc.nodeAt(t3)) ? void 0 : n3.nodeSize) ? r2 : 0, i2 = Math.min(t3 + a2, e3.doc.content.size);
      return e3.setMeta(s2, null).setSelection(l.LN.near(e3.doc.resolve(i2), 1));
    };
    return { edited: d, open: (e3, t3) => u(e3, t3).setMeta(s2, { pos: t3 }), close: u, plugin: (e3) => new l.k_({ key: s2, state: { init: () => null, apply(e4, n3, l2, r2) {
      let d2 = e4.getMeta(s2);
      if (void 0 !== d2) return c += 1, d2 && { pos: d2.pos, session: c, anchor: (function(e5, t3) {
        let n4 = i(e5);
        return n4 ? (0, a.Bw)(t3, n4.type, n4.mapping) : null;
      })(r2, d2.pos) };
      if (!n3 || !e4.docChanged) return n3;
      let u2 = o(e4) ? (function(e5, t3) {
        let n4 = i(e5);
        return n4 && t3 ? (0, a.bL)(n4.doc, n4.type, t3, n4.mapping) : null;
      })(r2, n3.anchor) : (function(e5, t3) {
        let { pos: n4, deleted: l3 } = e5.mapping.mapResult(t3, 1);
        return l3 ? null : n4;
      })(e4, n3.pos), p = null === u2 ? null : r2.doc.nodeAt(u2);
      return null !== u2 && p && t2(p) ? { ...n3, pos: u2 } : null;
    } }, props: { handleClickOn: e3, decorations(e4) {
      let t3 = d(e4);
      return t3 ? r.zF.create(e4.doc, [r.NZ.node(t3.pos, t3.pos + t3.node.nodeSize, { class: n2 })]) : r.zF.empty;
    } } }) };
  }
}, 46264: (e, t, n) => {
  "use strict";
  n.d(t, { PR: () => a, Tr: () => r });
  var l = n(14631);
  function r() {
    document.querySelectorAll('[data-fallback-anchor="true"]').forEach((e2) => e2.remove());
  }
  function a(e2) {
    let t2 = (function(e3) {
      let t3 = e3.view, n3 = t3.dom.querySelectorAll(".tiptap-ai-insertion");
      if (0 === n3.length) return null;
      let l2 = n3[n3.length - 1];
      if (l2 && t3.dom) try {
        var r2 = t3.dom;
        if (!l2 || !r2) throw Error("Both element and editorRoot must be provided");
        if (l2 === r2) return l2;
        if (!r2.contains(l2)) throw Error("Element is not inside the editor root");
        let e4 = l2;
        for (; e4.parentElement && e4.parentElement !== r2; ) e4 = e4.parentElement;
        return e4;
      } catch (e4) {
      }
      return l2 || null;
    })(e2);
    if (t2) return t2;
    let n2 = (0, l.sI)(e2);
    return n2 || null;
  }
}, 46749: (e, t, n) => {
  "use strict";
  n.d(t, { c: () => l });
  let l = (e2) => !!e2 && ((null == e2 ? void 0 : e2.planMachineName) === "paperpal-prime-write-disabled" || (null == e2 ? void 0 : e2.planMachineName) === "editage-plus-write-disabled");
}, 47472: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => o });
  var l = n(68102), r = n(23961), a = n(30503);
  n(79175);
  var i = n(28705);
  let o = l.YY.create({ name: "paperpalMath", addExtensions: () => [r.OO.extend({ markdownTokenizer: { name: "blockMath", level: "block", start: a.aQ, tokenize: (e2) => {
    let t2 = (0, a.B_)(e2);
    return t2 && { type: "blockMath", ...t2 };
  } } }).configure({ katexOptions: { displayMode: true } }), r.GP.extend({ markdownTokenizer: { name: "inlineMath", level: "inline", start: a.i5, tokenize: (e2) => {
    let t2 = (0, a.hK)(e2);
    return t2 && { type: "inlineMath", ...t2 };
  } }, renderMarkdown: (e2) => {
    var t2, n2;
    return "$$".concat(null != (n2 = null == (t2 = e2.attrs) ? void 0 : t2.latex) ? n2 : "", "$$");
  } }), i.Qz] });
}, 47732: (e, t, n) => {
  "use strict";
  n.d(t, { d: () => y });
  var l = n(80263), r = n(74356), a = n(29685), i = n(8122), o = n(20417), s = n(68579), c = n(61622), d = n(21562), u = n(75751), p = n(14594), m = n(86053), h = n(16669), g = n(53239), f = n(77651), x = n(58973);
  let C = () => {
    let { t: e2 } = (0, o.B)("tip-tap-web-editor-v3");
    return { Language: e2("language", "Language"), GenAI: e2("gen_ai", "Gen AI"), Research: e2("research", "Research"), ChatPDF: e2("chat_pdf", "Chat PDF"), Plagiarism: e2("plagiarism", "Plagiarism") };
  }, b = () => {
    let { t: e2 } = (0, o.B)("tip-tap-web-editor-v3"), t2 = C();
    return [{ featureTag: t2.Language, tipInfo: e2("grammar_tip_info", "You get 200 free grammar suggestions on the 1st of every month.") }, { featureTag: t2.GenAI, tipInfo: e2("gen_ai_tip_info", "You get 5 free uses/day across Gen AI features such as Rewrite, Write, Translate & Templates.") }, { featureTag: t2.Research, tipInfo: e2("research_tip_info", "You get 5 free uses/day for science-backed answers and citation suggestions.") }, { featureTag: t2.ChatPDF, tipInfo: e2("chat_pdf_tip_info", "You get 5 PDF uploads per month \u2014 50 MB/100 pages per PDF. Prime users get 50x more uploads per month with support for 100 MB/500 pages per PDF.") }, { featureTag: t2.Plagiarism, tipInfo: e2("plagiarism_tip_info", "Get similarity range and top sources for 7000 words/month. Refills on 1st of every month.") }];
  }, v = (e2) => {
    let { onClose: t2, freeUsesBalance: n2, isLanguageExhausted: r2, isGenExhausted: a2, allExhausted: i2, percentageUsed: d2, isPlagiarismExhausted: u2, isChatPdfFreemiumExhausted: p2, isResearchExhausted: h2, isCorporateEssential: v2 } = e2, { t: y2 } = (0, o.B)("tip-tap-web-editor-v3"), { navigateTo: j2 } = (0, s.G)(), I = b(), N = C(), k = (0, g.useMemo)(() => ({ [N.Language]: y2("grammar_display", "Grammar"), [N.Research]: y2("research", "Research & Cite"), [N.Plagiarism]: y2("plagiarism", "Plagiarism"), [N.GenAI]: y2("gen_ai", "Gen AI"), [N.ChatPDF]: y2("chat_pdf", "Chat PDF") }), [y2, N]), R = (0, g.useMemo)(() => ({ [N.Language]: y2("grammar_tip_info", "You get 200 free grammar suggestions on the 1st of every month."), [N.Research]: y2("research_tip_info", "You get 5 free uses/day for science-backed answers and citation suggestions."), [N.Plagiarism]: y2("plagiarism_tip_info", "Get similarity range and top sources for 7000 words/month. Refills on 1st of every month."), [N.GenAI]: y2("gen_ai_tip_info", "You get 5 free uses/day across Gen AI features such as Rewrite, Write, Translate & Templates."), [N.ChatPDF]: y2("chat_pdf_tip_info", "You get 5 PDF uploads per month \u2014 50 MB/100 pages per PDF. Prime users get 50x more uploads per month with support for 100 MB/500 pages per PDF.") }), [y2, N]), E = (0, g.useMemo)(() => v2 ? I.filter((e3) => e3.featureTag !== N.Language) : I, [v2, I, N]);
    return (0, l.jsxs)("div", { className: "relative flex flex-col gap-y-3 rounded-[10px] p-4 shadow-[0px_4px_8px_-6px_#2E559E40] border border-gray-6 w-[min(360px,calc(100vw-24px))]", children: [(0, l.jsx)("button", { className: "w-3 h-4 absolute top-3 right-3 flex items-center text-gray-11 border-none outline-none cursor-pointer p-0 bg-gray-1", onClick: t2, id: "close", children: (0, l.jsx)(f.I, { name: "x", variant: "regular" }) }), (0, l.jsxs)("div", { className: "flex items-center gap-x-3.5", children: [i2 ? (0, l.jsx)("div", { className: "border-4 border-blue-4 border-solid h-8 w-8 rounded-full flex flex-row justify-center items-center", children: (0, l.jsx)("div", { className: "flex flex-row items-center h-5 w-5 rounded-full text-sm/5 bg-red-9 text-gray-1 font-bold justify-center", children: "!" }) }) : (0, l.jsx)(m.A, { size: 32, percentage: d2 }), (0, l.jsxs)("div", { className: "flex flex-col font-sans text-sm/5 text-blue-12", children: [(0, l.jsx)("p", { className: "font-semibold", children: y2("you_are_on_paperpal_free_plan", "You are on Paperpal Free Plan") }), (0, l.jsx)("p", { className: "font-normal", children: y2("with_limited_free_uses", "with limited free uses") })] })] }), (0, l.jsx)("div", { className: "border border-solid border-gray-6" }), (0, l.jsxs)("table", { className: "table-auto", children: [(0, l.jsx)("thead", { children: (0, l.jsxs)("tr", { children: [(0, l.jsx)("th", { className: "text-left font-normal text-gray-11 text-sm/6 py-0.5 pl-1.5 ", children: y2("all_free_uses", "All free uses") }), (0, l.jsx)("th", { className: "text-right font-normal text-gray-11 text-sm/6 py-0.5 pr-1.5 ", children: y2("limit", "Limit") })] }, "header") }), (0, l.jsx)("tbody", { children: E.map((e3) => {
      var t3, i3;
      let o2 = e3.featureTag === N.Language && r2 || e3.featureTag === N.Plagiarism && u2 || e3.featureTag === N.GenAI && a2 || e3.featureTag === N.ChatPDF && p2 || e3.featureTag === N.Research && h2, s2 = e3.featureTag === N.Language ? "".concat(n2.languageAvailableBalance, " / ").concat(n2.languageTotalBalance) : e3.featureTag === N.ChatPDF ? "".concat(n2.chatPdfFreemiumBalanceAvailable, " / ").concat(n2.chatPdfFreemiumBalanceTotal) : e3.featureTag === N.Plagiarism ? "".concat(n2.plagiarismBalanceAvailable, " / ").concat(n2.plagiarismBalanceTotal) : e3.featureTag === N.Research ? "".concat(n2.researchBalanceAvailable, " / ").concat(n2.researchBalanceTotal) : "".concat(n2.genAiBalanceAvailable, " / ").concat(n2.genAiTotalBalance);
      return (0, l.jsxs)("tr", { children: [(0, l.jsxs)("td", { className: "flex gap-x-1 items-center text-left font-medium py-0.5 pl-1.5 ".concat(o2 ? e3.featureTag === N.ChatPDF ? "text-yellow-10" : "text-red-9" : "text-blue-12", " text-sm/6"), children: [null != (t3 = k[e3.featureTag]) ? t3 : e3.featureTag, " ", (0, l.jsx)(x.h, { isCustomStyled: true, tipInfo: null != (i3 = null == R ? void 0 : R[e3.featureTag]) ? i3 : e3.tipInfo, children: (0, l.jsx)("div", { className: "flex items-center text-gray-11", children: (0, l.jsx)(f.I, { name: "circleInfo", variant: "regular", width: 12, height: 12 }) }) })] }), (0, l.jsx)("td", { className: "text-right font-medium py-0.5 pr-1.5 ".concat(o2 ? e3.featureTag === N.ChatPDF ? "text-yellow-10" : "text-red-9" : "text-blue-12", "  text-sm/6"), children: s2 })] }, e3.featureTag);
    }) })] }), (0, l.jsx)("div", { className: "border-[1px] border-solid border-gray-6" }), (0, l.jsxs)("div", { className: "flex gap-x-0.5 items-center font-normal  px-3", children: [(0, l.jsx)("img", { alt: "Upgrade", src: "/plans-icon.png", width: 16, height: 16 }), (0, l.jsx)("p", { className: "text-sm/5 text-blue-12", children: y2("get_unlimited_with_paperpal_prime", "Upgrade to get higher limits") })] }), (0, l.jsx)(w, { className: "font-sans font-medium text-sm/6 text-center bg-blue-9 text-gray-1 py-0.5 px-4 rounded-md border-none cursor-pointer shadow-[0px_4px_12px_-6px_#004EDF69]", onClick: () => {
      (0, c.ph)(), j2("/plans");
    }, id: "see-pricing", "data-test-id": "see-pricing", trackingProperties: { CTALabel: "See Pricing", sectionName: "free-uses-dropdown" }, children: y2("see_pricing", "See Pricing") })] });
  }, w = (0, r.j)((0, h.I4)("button", {})), y = (e2) => {
    let { isMobileWeb: t2 = false, disabled: n2 } = e2, [r2, f2] = (0, g.useState)(false), x2 = () => f2((e3) => !e3), { getAsset: C2 } = (0, i.Q)(), { t: b2 } = (0, o.B)("tip-tap-web-editor-v3"), { navigateTo: w2 } = (0, s.G)(), y2 = (0, a.l)(0, "free-uses-display").data, I = (0, g.useMemo)(() => {
      var e3;
      return null != (e3 = y2 && (null == y2 ? void 0 : y2.planMachineName) === "corporate-essential") && e3;
    }, [y2]), N = (e3) => e3 ? { availableBalance: e3.totalBalance < e3.usedBalance ? 0 : e3.totalBalance - e3.usedBalance, totalBalance: e3.totalBalance } : { availableBalance: -1, totalBalance: 5 }, { availableBalance: k, totalBalance: R } = (0, g.useMemo)(() => N(null == y2 ? void 0 : y2.balance), [y2]), { availableBalance: E, totalBalance: S } = (0, g.useMemo)(() => N(null == y2 ? void 0 : y2.genAIBalance), [y2]), { availableBalance: M, totalBalance: L } = (0, g.useMemo)(() => N(null == y2 ? void 0 : y2.researchBalance), [y2]), { availableBalance: A, totalBalance: H } = (0, g.useMemo)(() => N(null == y2 ? void 0 : y2.chatPdfFreemiumBalance), [y2]), { availableBalance: T, totalBalance: Z } = (0, g.useMemo)(() => N(null == y2 ? void 0 : y2.plagiarismBalance), [y2]), V = { languageAvailableBalance: k, languageTotalBalance: R, genAiBalanceAvailable: E, genAiTotalBalance: S, chatPdfFreemiumBalanceAvailable: A, chatPdfFreemiumBalanceTotal: H, plagiarismBalanceAvailable: T, plagiarismBalanceTotal: Z, researchBalanceAvailable: M, researchBalanceTotal: L }, B = V.languageAvailableBalance <= 0, G = V.genAiBalanceAvailable <= 0, W = V.chatPdfFreemiumBalanceAvailable <= 0, F = V.plagiarismBalanceAvailable <= 0, O = V.researchBalanceAvailable <= 0, P = B && G && W && F && O, D = V.languageAvailableBalance < V.languageTotalBalance || V.genAiBalanceAvailable < V.genAiTotalBalance || V.chatPdfFreemiumBalanceAvailable < V.chatPdfFreemiumBalanceTotal || V.plagiarismBalanceAvailable < V.plagiarismBalanceTotal || V.researchBalanceAvailable < V.researchBalanceTotal, X = B || G || W || F || O, _ = (0, g.useMemo)(() => X ? 66 : 33 * !!D, [X, D]);
    return (null == y2 ? void 0 : y2.isPrime) ? null : (0, l.jsx)(d.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, l.jsx)(d.sb, { children: (0, l.jsx)(d.k$, { css: { all: "initial", pointerEvents: n2 ? "none" : "auto" }, children: (0, l.jsx)(u.az, { onClick: () => !r2 && x2, onMouseEnter: () => f2(true), onMouseLeave: () => {
      f2(false), document.body.removeAttribute("style");
    }, "data-test-id": "free-uses-modal", children: (0, l.jsxs)(p.A.Root, { open: r2, onOpenChange: x2, children: [(0, l.jsx)(p.A.Anchor, { noGap: true, children: (0, l.jsxs)("div", { className: "flex gap-x-1 rounded-md items-center text-xs cursor-pointer bg-gray-2 hover:bg-black/5 active:bg-black/5 font-medium mx-0 text-blue-12 font-sans pl-1.5 pr-1 py-1 ml-1 whitespace-nowrap", children: [P ? (0, l.jsx)("div", { className: "border-2 border-gray-4 border-solid h-3.5 w-3.5 rounded-full flex flex-row justify-center items-center", children: (0, l.jsx)("div", { className: "h-1.5 w-1.5 rounded-full bg-red-9" }) }) : (0, l.jsx)(m.A, { size: 14, percentage: _ }), P ? "No Free Uses" : b2("free_uses", "Free uses"), (0, l.jsx)(j, { as: "div", role: "button", className: "font-sans font-medium text-xs bg-blue-9 text-gray-1 p-1 rounded-[4px] border-0", onClick: () => {
      (0, c.ph)(), w2("/plans");
    }, trackingProperties: { CTALabel: "Get Unlimited", sectionName: "tip-tap-editor-top-toolbar" }, "data-test-id": "get-unlimited-button", children: t2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("img", { alt: "Upgrade", src: C2("/plans-icon.png"), width: 16, height: 16 }), b2("upgrade", "Upgrade")] }) : b2("get_unlimited_cta", "Get Unlimited") })] }) }), (0, l.jsx)(p.A.Popup, { arrowColor: "".concat(h.w4.colors.gray1), align: "end", side: "bottom", avoidCollisions: true, collisionPadding: 12, sideOffset: 4, children: (0, l.jsx)(v, { onClose: () => f2(false), freeUsesBalance: V, isLanguageExhausted: B, isResearchExhausted: O, isChatPdfFreemiumExhausted: W, isGenExhausted: G, isPlagiarismExhausted: F, allExhausted: P, percentageUsed: _, isCorporateEssential: I }) })] }) }) }) }) });
  }, j = (0, r.j)((0, h.I4)("button", { display: "flex", alignItems: "center", gap: 2 }));
}, 47817: (e, t, n) => {
  "use strict";
  n.d(t, { d: () => l });
  let l = n(68102).YY.create({ name: "providerExtension", addOptions: () => ({ provider: null }), addStorage: () => ({ provider: null }), onCreate() {
    this.storage.provider = this.options.provider;
  } });
}, 48055: () => {
}, 48392: (e, t, n) => {
  "use strict";
  n.d(t, { $9: () => u, KW: () => c, L5: () => m, MC: () => p, aI: () => d });
  var l = n(58972), r = n(30131), a = n(72904), i = n(68102), o = n(33802);
  let s = { paragraph: "Text", heading: "Heading", blockquote: "Blockquote", listItem: "List Item", codeBlock: "Code Block", table: "Table" }, c = (e2) => {
    if (!e2) return "Node";
    let { selection: t2 } = e2.state;
    if (t2 instanceof r.nh) {
      let e3 = t2.node.type.name;
      return s[e3] || e3.toLowerCase();
    }
    if (t2 instanceof a.rn) return "Table";
    let { $anchor: n2 } = t2, l2 = n2.parent.type.name;
    return s[l2] || l2.toLowerCase();
  };
  function d(e2, t2) {
    let n2 = e2.getBoundingClientRect(), l2 = t2.getBoundingClientRect(), r2 = n2.top < l2.top, a2 = n2.bottom > l2.bottom;
    return r2 && a2 ? "both" : r2 ? "top" : a2 ? "bottom" : "none";
  }
  let u = function(e2, t2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ["imageUpload", "horizontalRule"];
    if (!e2) return false;
    t2 || (t2 = e2.state.selection);
    let { state: r2 } = e2, { doc: s2 } = r2, { empty: c2, from: d2, to: u2 } = t2, p2 = !s2.textBetween(d2, u2).trim().length && (0, i.eE)(t2), m2 = t2.$from.parent.type.spec.code || (0, i.BQ)(t2) && t2.node.type.spec.code, h = (0, i.BQ)(t2) && n2.includes(t2.node.type.name), g = t2 instanceof a.rn, f = "@" === s2.textBetween(d2, u2, " "), x = e2.isActive(l.Gw) || e2.isActive(l.YT) || e2.isActive(o.A.PAPERPAL_CITATION);
    return !c2 && !p2 && !m2 && !h && !g && !f && !x && !(() => {
      if (u2 - d2 > 200) return false;
      let e3 = false;
      return s2.nodesBetween(d2, u2, (t3) => {
        ["imageUpload", "horizontalRule"].includes(t3.type.name) && (e3 = true);
      }), e3;
    })();
  }, p = (e2) => {
    if (!e2) return false;
    let { state: t2 } = e2, { selection: n2 } = t2;
    return (0, i.eE)(n2) && !n2.empty && !n2.$from.parent.type.spec.code && !(0, i.BQ)(n2);
  }, m = (e2) => {
    let { state: t2 } = e2.view, { selection: n2 } = t2, { ranges: l2 } = n2, r2 = Math.min(...l2.map((e3) => e3.$from.pos)), a2 = Math.max(...l2.map((e3) => e3.$to.pos));
    if ((0, i.BQ)(n2)) {
      let t3 = e2.view.nodeDOM(r2);
      if (t3) return t3.getBoundingClientRect();
    }
    return (0, i.MG)(e2.view, r2, a2);
  };
}, 48751: (e, t, n) => {
  "use strict";
  n.d(t, { $: () => a });
  var l = n(317), r = n(53239);
  function a() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { editor: t2, initialState: n2 = null, watchFields: a2, onStateChange: i } = e2, { editor: o } = (0, l.l)(t2), [s, c] = (0, r.useState)(n2), d = (0, r.useRef)(n2), u = (0, r.useCallback)((e3) => {
      (!a2 || !d.current || a2.some((t3) => d.current[t3] !== e3[t3])) && (c(e3), d.current = e3, null == i || i(e3));
    }, [a2, i]);
    return (0, r.useEffect)(() => {
      if (!o) {
        c(null), d.current = null, null == i || i(null);
        return;
      }
      return o.on("tableHandleState", u), () => {
        o.off("tableHandleState", u);
      };
    }, [o, i, u]), s;
  }
}, 49266: () => {
}, 50163: () => {
}, 50309: (e, t, n) => {
  "use strict";
  n.d(t, { KH: () => c, On: () => s });
  var l = n(80263), r = n(29685), a = n(46749), i = n(53239);
  let o = (0, i.createContext)({ aiToken: void 0, sessionId: "", documentId: "", isPrime: false, isPrimeWriteDisabled: false, genAiBalance: { totalBalance: 0, usedBalance: 0 }, isFreeTrialPlan: false });
  o.Consumer;
  let s = () => {
    let e2 = (0, i.useContext)(o);
    if (!e2) throw Error("useAi must be used within an AiProvider");
    return e2;
  };
  function c(e2) {
    let { children: t2, aiToken: n2, documentId: s2, sessionId: c2 } = e2, { data: d } = (0, r.l)(0, "tip-tap-editor-v3", false), u = (0, i.useMemo)(() => (null == d ? void 0 : d.isPrime) || false, [d]), p = (0, i.useMemo)(() => (null == d ? void 0 : d.planMachineName) === "paperpal-free-trial-7-days", [d]), m = (0, i.useMemo)(() => (null == d ? void 0 : d.genAIBalance) ? d.genAIBalance : { totalBalance: 0, usedBalance: 0 }, [d]), h = (0, a.c)(d), g = (0, i.useMemo)(() => ({ isPrime: u, aiToken: n2, sessionId: c2, documentId: s2, isPrimeWriteDisabled: h, genAiBalance: m, isFreeTrialPlan: p }), [u, n2, c2, s2, h, m, p]);
    return (0, l.jsx)(o.Provider, { value: g, children: t2 });
  }
}, 51009: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 15 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M13.6035 6.26223C14.9207 4.94504 14.9207 2.80989 13.6035 1.4927C12.3496 0.238791 10.3363 0.170822 9.00039 1.34035L8.85742 1.46692C8.62305 1.67082 8.59961 2.02707 8.80352 2.26145C9.00742 2.49582 9.36367 2.51926 9.59805 2.31535L9.74102 2.18879C10.6316 1.41067 11.9723 1.4552 12.809 2.29192C13.6855 3.16848 13.6855 4.59114 12.809 5.47004L10.1535 8.12317C9.27695 8.99973 7.85195 8.99973 6.97539 8.12317C6.13867 7.28645 6.09414 5.94582 6.87227 5.0552L6.98242 4.92864C7.18633 4.69426 7.16289 4.34035 6.92852 4.1341C6.69414 3.92785 6.34023 3.95364 6.13398 4.18801L6.02383 4.31457C4.85664 5.65051 4.92461 7.66379 6.17852 8.9177C7.4957 10.2349 9.63086 10.2349 10.948 8.9177L13.6035 6.26223ZM1.40195 5.73723C0.0847656 7.05442 0.0847656 9.18957 1.40195 10.5044C2.6582 11.7607 4.67148 11.8263 6.00742 10.6568L6.15039 10.5302C6.38477 10.3263 6.4082 9.97004 6.2043 9.73567C6.00039 9.50129 5.64414 9.47785 5.40977 9.68176L5.2668 9.80832C4.37617 10.5864 3.03555 10.5419 2.19883 9.7052C1.32227 8.82864 1.32227 7.40598 2.19883 6.52707L4.8543 3.87629C5.73086 2.99973 7.15352 2.99973 8.03242 3.87629C8.86914 4.71301 8.91367 6.05364 8.13555 6.94426L8.00898 7.08723C7.80508 7.3216 7.82852 7.67551 8.06289 7.88176C8.29727 8.08801 8.65117 8.06223 8.85742 7.82785L8.98398 7.68489C10.1535 6.34895 10.0855 4.33567 8.83164 3.07942C7.51445 1.76223 5.3793 1.76223 4.06211 3.07942L1.40195 5.73723Z", fill: "currentColor" }) });
  });
  r.displayName = "LinkIcon";
}, 52027: (e, t, n) => {
  "use strict";
  n.d(t, { K$: () => d, Xb: () => C });
  var l = n(16166), r = n(1241), a = n(317), i = n(96610), o = n(30131), s = n(53239), c = n(34556);
  let d = "mod+shift+d";
  function u(e2, t2) {
    let n2 = e2.match(/\.([a-zA-Z0-9]+)(?:\?|#|$)/);
    return n2 && n2[1] ? ".".concat(n2[1].toLowerCase()) : t2 && { "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/png": ".png", "image/gif": ".gif", "image/webp": ".webp", "image/svg+xml": ".svg", "image/bmp": ".bmp" }[t2.toLowerCase()] || ".jpg";
  }
  function p(e2) {
    return !!e2 && !!e2.isEditable && !!(0, i.xU)(e2, ["image"]) && (0, i.ee)(e2, ["image"]);
  }
  function m(e2) {
    if (!e2 || !p(e2)) return null;
    let { selection: t2 } = e2.state;
    if (t2 instanceof o.nh) {
      let e3 = t2.node;
      if ("image" === e3.type.name) return { src: e3.attrs.src, alt: e3.attrs.alt, title: e3.attrs.title };
    }
    return null;
  }
  async function h(e2, t2) {
    try {
      let n2 = await fetch(e2);
      if (!n2.ok) return false;
      let l2 = await n2.blob(), r2 = URL.createObjectURL(l2), a2 = /\.[a-zA-Z0-9]+$/.test(t2) ? t2 : t2 + u(e2, n2.headers.get("content-type") || void 0), i2 = document.createElement("a");
      return i2.href = r2, i2.download = a2, i2.style.display = "none", document.body.appendChild(i2), i2.click(), i2.remove(), URL.revokeObjectURL(r2), true;
    } catch (e3) {
      return console.warn("Fetch download failed:", e3), false;
    }
  }
  function g(e2, t2) {
    try {
      let n2 = /\.[a-zA-Z0-9]+$/.test(t2) ? t2 : t2 + u(e2), l2 = document.createElement("a");
      return l2.href = e2, l2.download = n2, l2.style.display = "none", document.body.appendChild(l2), l2.click(), document.body.removeChild(l2), true;
    } catch (e3) {
      return console.warn("Direct download failed:", e3), false;
    }
  }
  function f(e2) {
    try {
      return window.open(e2, "_blank"), true;
    } catch (e3) {
      return console.error("Failed to open image:", e3), false;
    }
  }
  async function x(e2, t2, n2) {
    let l2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "auto";
    if (!e2 || !p(e2)) return false;
    let r2 = m(e2);
    if (!(null == r2 ? void 0 : r2.src)) return false;
    try {
      let e3 = r2.src;
      n2 && (e3 = await n2(r2.src));
      let a2 = window.location.href, o2 = (0, i.Jf)(e3, a2);
      if ("#" === o2) return console.error("Invalid or unsafe URL after sanitization"), false;
      let s2 = t2 || r2.alt || r2.title || "image-".concat(Date.now());
      switch (l2) {
        case "open":
          return f(o2);
        case "download":
          if (o2.startsWith(window.location.origin) || o2.startsWith("data:")) return g(o2, s2);
          return await h(o2, s2) || f(o2);
        default:
          if (o2.startsWith("data:") || o2.startsWith(window.location.origin)) return g(o2, s2);
          if (await h(o2, s2)) return true;
          return f(o2);
      }
    } catch (e3) {
      console.error("Failed to download image:", e3);
      try {
        let e4 = window.location.href, t3 = (0, i.Jf)(r2.src, e4);
        if ("#" !== t3) return f(t3);
      } catch (e4) {
      }
      return false;
    }
  }
  function C(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, onDownloaded: o2, resolveFileUrl: u2, downloadMethod: h2 = "auto" } = e2 || {}, { editor: g2 } = (0, a.l)(t2), f2 = (0, r.D)(), [C2, b] = (0, s.useState)(true), v = p(g2);
    (0, s.useEffect)(() => {
      if (!g2) return;
      let e3 = () => {
        b((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, i.xU)(t3, ["image", "imageUpload"]) && (!n3 || p(t3));
        })({ editor: g2, hideWhenUnavailable: n2 }));
      };
      return e3(), g2.on("selectionUpdate", e3), () => {
        g2.off("selectionUpdate", e3);
      };
    }, [g2, n2]);
    let w = (0, s.useCallback)(async () => {
      if (!g2) return false;
      let e3 = m(g2), t3 = (null == e3 ? void 0 : e3.alt) || (null == e3 ? void 0 : e3.title), n3 = await x(g2, t3, u2, h2);
      return n3 && (null == o2 || o2(t3)), n3;
    }, [g2, o2, u2, h2]);
    return (0, c.vC)(d, (e3) => {
      e3.preventDefault(), w();
    }, { enabled: C2 && v, enableOnContentEditable: !f2, enableOnFormTags: true }), { isVisible: C2, canDownload: v, handleDownload: w, label: "Download image", shortcutKeys: d, Icon: l.m };
  }
}, 52241: () => {
}, 52394: (e, t, n) => {
  "use strict";
  n.d(t, { Dr: () => S, GG: () => H, GR: () => C, J0: () => E, J6: () => M, JC: () => w, Nr: () => b, Ol: () => v, PC: () => s, QV: () => o, RI: () => R, VI: () => x, ZD: () => u, ZZ: () => y, bT: () => i, dl: () => Z, gj: () => T, hj: () => V, i4: () => k, jl: () => A, qE: () => m, rR: () => L, sE: () => I, sb: () => d, y5: () => N, yL: () => j, yT: () => p });
  var l = n(30131), r = n(72904), a = n(75373);
  let i = 35, o = 120, s = 40, c = { cells: [], mergedCells: [] };
  function d(e2) {
    return e2 instanceof HTMLElement;
  }
  function u(e2, t2) {
    var n2, l2;
    return null != (l2 = null == e2 || null == (n2 = e2.closest) ? void 0 : n2.call(e2, t2)) ? l2 : null;
  }
  function p(e2) {
    let t2 = e2;
    for (; t2 && "TD" !== t2.tagName && "TH" !== t2.tagName && !t2.classList.contains("tableWrapper"); ) {
      if (t2.classList.contains("ProseMirror")) return;
      t2 = d(t2.parentNode) ? t2.parentNode : null;
    }
    if (t2) return "TD" === t2.tagName || "TH" === t2.tagName ? { type: "cell", domNode: t2, tbodyNode: u(t2, "tbody") } : { type: "wrapper", domNode: t2, tbodyNode: t2.querySelector("tbody") };
  }
  function m(e2, t2, n2) {
    return Math.max(t2, Math.min(e2, n2));
  }
  function h(e2, t2, n2) {
    return e2 >= 0 && e2 < n2.height && t2 >= 0 && t2 < n2.width;
  }
  function g(e2, t2, n2, l2) {
    if (!e2) return c;
    let { state: a2 } = e2, i2 = x(e2, l2);
    if (!i2) return c;
    let o2 = i2.start, s2 = i2.node, d2 = i2.map, u2 = (function(e3, t3, n3, l3) {
      var a3;
      if ("number" == typeof l3) return l3;
      if (e3.selection instanceof r.rn) {
        let t4 = (0, r._t)(e3);
        return "row" === n3 ? t4.top : t4.left;
      }
      let i3 = null != (a3 = (0, r.KW)(e3.selection.$anchor)) ? a3 : (0, r.t6)(e3);
      if (!i3) return null;
      let o3 = i3.pos - t3.start, s3 = t3.map.findCell(o3);
      return "row" === n3 ? s3.top : s3.left;
    })(a2, i2, t2, n2);
    if (null === u2) return c;
    let p2 = "row" === t2 ? d2.height : d2.width;
    if (u2 < 0 || u2 >= p2) return c;
    let m2 = [], h2 = [], g2 = /* @__PURE__ */ new Set(), f2 = "row" === t2 ? d2.width : d2.height;
    for (let e3 = 0; e3 < f2; e3++) {
      let n3 = "row" === t2 ? u2 : e3, l3 = "row" === t2 ? e3 : u2, r2 = n3 * d2.width + l3, a3 = d2.map[r2];
      if (void 0 === a3) continue;
      let i3 = o2 + a3, c2 = s2.nodeAt(a3);
      if (!c2) continue;
      let p3 = { row: n3, column: l3, pos: i3, node: c2, start: i3 + 1, depth: c2 ? c2.content.size : 0 };
      (function(e4) {
        var t3, n4;
        if (!e4) return false;
        let l4 = null != (t3 = e4.attrs.colspan) ? t3 : 1, r3 = null != (n4 = e4.attrs.rowspan) ? n4 : 1;
        return l4 > 1 || r3 > 1;
      })(c2) && !g2.has(i3) && (h2.push(p3), g2.add(i3)), m2.push(p3);
    }
    return { cells: m2, mergedCells: h2 };
  }
  function f(e2, t2, n2) {
    let l2 = x(e2, t2);
    if (!l2) return 0;
    let { doc: r2 } = e2.state, a2 = "row" === n2 ? l2.map.height : l2.map.width, i2 = 0;
    for (let e3 = a2 - 1; e3 >= 0; e3--) {
      let a3 = /* @__PURE__ */ new Set(), o2 = true, s2 = "row" === n2 ? l2.map.width : l2.map.height;
      for (let i3 = 0; i3 < s2; i3++) {
        let s3 = "row" === n2 ? e3 : i3, c2 = "row" === n2 ? i3 : e3, d2 = l2.map.positionAt(s3, c2, l2.node);
        if (a3.has(d2)) continue;
        a3.add(d2);
        let u2 = t2 + 1 + d2, p2 = r2.nodeAt(u2);
        if (p2 && !v(p2)) {
          o2 = false;
          break;
        }
      }
      if (o2) i2++;
      else break;
    }
    return i2;
  }
  function x(e2, t2) {
    if (!e2) return null;
    let n2 = null;
    if ("number" == typeof t2) {
      let l3 = e2.state.doc.nodeAt(t2);
      (null == l3 ? void 0 : l3.type.name) === "table" && (n2 = { node: l3, pos: t2, start: t2 + 1, depth: e2.state.doc.resolve(t2).depth });
    }
    if (!n2) return null;
    let l2 = r.J3.get(n2.node);
    return l2 ? { ...n2, map: l2 } : null;
  }
  function C(e2, t2) {
    let { width: n2, height: l2, map: r2 } = e2, a2 = t2.top * n2 + t2.left, i2 = a2, o2 = (t2.bottom - 1) * n2 + t2.left, s2 = a2 + (t2.right - t2.left - 1);
    for (let e3 = t2.top; e3 < t2.bottom; e3++) {
      if (t2.left > 0 && r2[i2] === r2[i2 - 1] || t2.right < n2 && r2[s2] === r2[s2 + 1]) return true;
      i2 += n2, s2 += n2;
    }
    for (let e3 = t2.left; e3 < t2.right; e3++) {
      if (t2.top > 0 && r2[a2] === r2[a2 - n2] || t2.bottom < l2 && r2[o2] === r2[o2 + n2]) return true;
      a2++, o2++;
    }
    return false;
  }
  function b(e2, t2) {
    let n2 = e2.view, r2 = n2.state.selection, i2 = r2.getBookmark(), o2 = new a.X9(), s2 = n2.dispatch;
    n2.dispatch = (e3) => {
      o2.appendMapping(e3.mapping), s2(e3);
    };
    try {
      t2();
    } finally {
      n2.dispatch = s2;
    }
    try {
      let e3 = i2.map(o2).resolve(n2.state.doc);
      return n2.dispatch(n2.state.tr.setSelection(e3)), true;
    } catch (a2) {
      let e3 = m(o2.map(r2.from, -1), 0, n2.state.doc.content.size), t3 = l.LN.near(n2.state.doc.resolve(e3), -1);
      return n2.dispatch(n2.state.tr.setSelection(t3)), false;
    }
  }
  function v(e2) {
    if (0 === e2.childCount) return true;
    let t2 = true;
    return e2.descendants((e3) => {
      var n2;
      return !(e3.isText && (null == (n2 = e3.text) ? void 0 : n2.trim())) && (!e3.isLeaf || !!e3.isText) || (t2 = false, false);
    }), t2;
  }
  function w(e2, t2, n2, l2) {
    if ("number" == typeof t2 && n2) return { orientation: n2, index: t2 };
    if (!e2) return null;
    let { state: a2 } = e2;
    if (!x(e2, l2)) return null;
    if (a2.selection instanceof r.rn) {
      let e3 = (0, r._t)(a2), t3 = e3.right - e3.left, n3 = e3.bottom - e3.top;
      if (1 === n3 && t3 >= 1) return { orientation: "row", index: e3.top };
      if (1 === t3 && n3 >= 1) return { orientation: "column", index: e3.left };
    }
    return null;
  }
  function y(e2, t2, n2, l2) {
    let a2 = { cells: [], mergedCells: [], index: void 0, orientation: void 0, tablePos: void 0 };
    if (!e2 || "number" != typeof t2 && !(e2.state.selection instanceof r.rn)) return a2;
    let i2 = t2, o2 = n2;
    if ("number" != typeof i2 || !o2 || !["row", "column"].includes(o2)) {
      let t3 = w(e2);
      if (!t3) return a2;
      i2 = t3.index, o2 = t3.orientation;
    }
    return { ...g(e2, o2, i2, l2), index: i2, orientation: o2 };
  }
  function j(e2, t2, n2) {
    return g(e2, "row", t2, n2);
  }
  function I(e2, t2, n2) {
    return g(e2, "column", t2, n2);
  }
  function N(e2, t2, n2, l2) {
    try {
      let a2 = x(e2, l2);
      if (!a2) return;
      let { state: i2 } = e2, { map: o2 } = a2;
      if ("row" === t2) {
        if (n2 >= 0 && n2 < o2.height) {
          let t3 = o2.width - 1, l3 = a2.start + o2.positionAt(n2, 0, a2.node), s2 = a2.start + o2.positionAt(n2, t3, a2.node), c2 = i2.doc.resolve(l3), d2 = i2.doc.resolve(s2), u2 = r.rn.create(i2.doc, c2.pos, d2.pos), p2 = i2.tr.setSelection(u2);
          e2.view.dispatch(p2);
        }
      } else if ("column" === t2 && n2 >= 0 && n2 < o2.width) {
        let t3 = o2.height - 1, l3 = a2.start + o2.positionAt(0, n2, a2.node), s2 = a2.start + o2.positionAt(t3, n2, a2.node), c2 = i2.doc.resolve(l3), d2 = i2.doc.resolve(s2), u2 = r.rn.create(i2.doc, c2.pos, d2.pos), p2 = i2.tr.setSelection(u2);
        e2.view.dispatch(p2);
      }
    } catch (e3) {
      console.warn("Failed to update selection after move:", e3);
    }
  }
  function k(e2, t2) {
    return function(n2, l2) {
      if (!(0, r.aH)(n2)) return false;
      let a2 = (0, r.t6)(n2), i2 = "string" == typeof e2 ? { [e2]: t2 } : e2;
      if (l2) {
        let e3 = n2.tr;
        n2.selection instanceof r.rn ? n2.selection.forEachCell((t3, n3) => {
          Object.entries(i2).some((e4) => {
            let [n4, l3] = e4;
            return t3.attrs[n4] !== l3;
          }) && e3.setNodeMarkup(n3, null, { ...t3.attrs, ...i2 });
        }) : Object.entries(i2).some((e4) => {
          let [t3, n3] = e4;
          return a2.nodeAfter.attrs[t3] !== n3;
        }) && e3.setNodeMarkup(a2.pos, null, { ...a2.nodeAfter.attrs, ...i2 }), l2(e3);
      }
      return true;
    };
  }
  function R(e2, t2) {
    return f(e2, t2, "row");
  }
  function E(e2, t2) {
    return f(e2, t2, "column");
  }
  function S(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0.3, n2 = Math.floor(e2), l2 = Math.ceil(e2);
    return e2 < n2 + t2 ? n2 : e2 > l2 - t2 ? l2 : Math.round(e2);
  }
  function M(e2, t2) {
    return !e2 && !t2 || !!e2 && !!t2 && e2.left === t2.left && e2.top === t2.top && e2.width === t2.width && e2.height === t2.height;
  }
  function L(e2, t2, n2) {
    let l2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : { mode: "state" };
    if (!e2) return;
    let a2 = x(e2, t2);
    if (!a2) return;
    let { state: i2 } = e2, o2 = a2.map, s2 = n2.map((e3) => ({ row: m(e3.row, 0, o2.height - 1), col: m(e3.col, 0, o2.width - 1) })).filter((e3) => h(e3.row, e3.col, o2));
    if (0 === s2.length) return;
    let c2 = s2.map((e3) => e3.row), d2 = Math.min(...c2), u2 = Math.max(...c2), p2 = s2.map((e3) => e3.col), g2 = Math.min(...p2), f2 = Math.max(...p2), C2 = (e3, n3) => {
      let l3 = o2.map[e3 * o2.width + n3];
      return void 0 === l3 ? null : t2 + 1 + l3;
    }, b2 = C2(d2, g2);
    if (null === b2) return;
    let v2 = C2(u2, f2);
    if (null !== v2) {
      if (v2 === b2) {
        let e3 = false;
        for (let t3 = u2; t3 >= d2 && !e3; t3--) for (let n3 = f2; n3 >= g2 && !e3; n3--) {
          let l3 = C2(t3, n3);
          null !== l3 && l3 !== b2 && (v2 = l3, e3 = true);
        }
      }
      try {
        let e3 = i2.doc.resolve(b2), t3 = i2.doc.resolve(v2), n3 = new r.rn(e3, t3), a3 = i2.tr.setSelection(n3);
        var w2, y2 = i2, j2 = a3, I2 = l2;
        switch (null != (w2 = I2.mode) ? w2 : "state") {
          case "dispatch":
            "function" == typeof I2.dispatch && I2.dispatch(j2);
            return;
          case "transaction":
            return j2;
          default:
            return y2.apply(j2);
        }
      } catch (e3) {
        console.error("Failed to create cell selection:", e3);
        return;
      }
    }
  }
  function A(e2, t2, n2, l2) {
    let a2 = r.J3.get(t2), i2 = "row" === l2, o2 = i2 ? a2.height - 1 : 0, s2 = i2 ? 0 : a2.width - 1, c2 = o2 * a2.width + s2, d2 = a2.map[c2];
    if (!d2 && 0 !== d2) return console.warn("selectLastCell: cell position not found in map", { index: c2, row: o2, col: s2, map: a2 }), false;
    let u2 = a2.map.indexOf(d2);
    return (function(e3) {
      let { editor: t3, row: n3, col: l3, tablePos: a3, dispatch: i3 } = e3;
      if (!t3) return false;
      let { state: o3, view: s3 } = t3, c3 = x(t3, a3);
      if (!c3 || !h(n3, l3, c3.map)) return false;
      let d3 = c3.map.positionAt(n3, l3, c3.node), u3 = c3.start + d3, p2 = o3.doc.resolve(u3), m2 = (0, r.KW)(p2), g2 = m2 ? m2.pos : u3, f2 = r.rn.create(o3.doc, g2), C2 = null != i3 ? i3 : null == s3 ? void 0 : s3.dispatch;
      return !!C2 && (C2(o3.tr.setSelection(f2)), true);
    })({ editor: e2, row: u2 >= 0 ? Math.floor(u2 / a2.width) : 0, col: u2 >= 0 ? u2 % a2.width : 0, tablePos: n2, dispatch: e2.view.dispatch.bind(e2.view) });
  }
  function H(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2 } = e2;
    if (!t2) return null;
    let a2 = x(t2, r2);
    if (!a2) return null;
    let { map: i2 } = a2, { width: o2, height: s2 } = i2;
    return n2 < 0 || "row" === l2 && n2 >= s2 || "column" === l2 && n2 >= o2 ? null : "row" === l2 ? Array.from({ length: i2.width }, (e3, t3) => ({ row: n2, col: t3 })) : Array.from({ length: i2.height }, (e3, t3) => ({ row: t3, col: n2 }));
  }
  function T(e2, t2, n2) {
    if (!t2) return null;
    try {
      let l2 = n2.view.posAtDOM(e2, 0), a2 = n2.view.state.doc.resolve(l2);
      for (let e3 = a2.depth; e3 > 0; e3--) {
        let n3 = a2.node(e3);
        if ("tableCell" === n3.type.name || "tableHeader" === n3.type.name) {
          let n4 = r.J3.get(t2), l3 = a2.before(e3), i2 = a2.start(e3 - 2), o2 = l3 - i2, s2 = n4.map.indexOf(o2);
          return { rowIndex: Math.floor(s2 / n4.width), colIndex: s2 % n4.width };
        }
      }
    } catch (e3) {
      console.warn("Could not get cell position:", e3);
    }
    return null;
  }
  function Z(e2, t2) {
    try {
      let n2 = t2.view.posAtDOM(e2, 0), l2 = t2.view.state.doc.resolve(n2);
      for (let e3 = l2.depth; e3 >= 0; e3--) {
        let t3 = l2.node(e3);
        if (V(t3)) return { node: t3, pos: 0 === e3 ? 0 : l2.before(e3) };
      }
    } catch (e3) {
      console.warn("Could not get table from DOM:", e3);
    }
    return null;
  }
  function V(e2) {
    return !!e2 && ("table" === e2.type.name || "table" === e2.type.spec.tableRole);
  }
}, 52899: (e, t, n) => {
  "use strict";
  n.d(t, { U: () => a });
  var l = n(80263), r = n(8771);
  let a = (e2) => {
    let t2 = (0, r.s)();
    return t2 ? (0, l.jsx)(l.Fragment, { children: t2.renderPromptInput(e2) }) : null;
  };
}, 53093: (e, t, n) => {
  "use strict";
  n.d(t, { Q: () => s });
  var l = n(50309), r = n(45863), a = n(80208), i = n(53239), o = n(26842);
  let s = (e2, t2, n2) => {
    let { errorToast: s2 } = (0, o.d)(), { downloadDocument: c } = (0, r.L)(), { isPrime: d, documentId: u } = (0, l.On)(), { exportBiblographyRef: p } = (0, a.h)(), m = (0, i.useCallback)(() => setTimeout(() => {
      null == e2 || e2.chain().focus().undo().run();
    }), [e2]), h = (0, i.useCallback)(() => setTimeout(() => {
      null == e2 || e2.chain().focus().redo().run();
    }), [e2]), g = (0, i.useCallback)(() => null == e2 ? void 0 : e2.commands.selectAll(), [e2]), f = (0, i.useCallback)(() => {
      navigator.clipboard.readText().then((t3) => {
        null == e2 || e2.chain().insertContent(t3).focus().run();
      });
    }, [e2]), x = (0, i.useCallback)(() => {
      let t3 = 0;
      null == e2 || e2.chain().command((e3) => {
        let { dispatch: n3, tr: l2, state: r2 } = e3, { doc: a2 } = r2;
        return t3 = a2.content.size, !n3 || (l2.insertText(" / ", t3 - 1), n3(l2));
      }).focus(t3 + 1).run();
    }, [e2]);
    return { onUndo: m, onRedo: h, onSelectAll: g, onPaste: f, onDownload: (0, i.useCallback)(async (e3) => {
      try {
        await c(e3, u || t2, d || n2 ? null == p ? void 0 : p.current : void 0);
      } catch (e4) {
        s2({ message: "Failed to download the document. Please try again." });
      }
    }, [c, u, t2, d, n2, p, s2]), onPaperpalAIClick: x };
  };
}, 53225: (e, t, n) => {
  "use strict";
  n.d(t, { Z: () => f });
  var l = n(80263), r = n(69939), a = n(73231), i = n(11757), o = n(50692), s = n(65977), c = n(55998), d = n(54849), u = n(11421), p = n(66381), m = n(30964), h = n(53239);
  let g = (e2) => {
    let { documentId: t2 } = e2, { likeOutput: n2, dislikeOutput: r2, commentOnOutput: a2 } = (0, d.j)(), [i2, o2] = (0, h.useState)(true);
    return i2 ? (0, l.jsxs)("div", { className: "flex gap-2 items-center", children: [(0, l.jsx)("p", { className: "font-medium text-xs/[16px] text-gray-11 italic", children: "Find AI Footprint useful?" }), (0, l.jsx)(m.G, { onLike: async () => n2(u.f.GENAI, { feature: p.A9.Enum.AI_FOOTPRINT, requestId: t2 || "" }), onDislike: async () => r2(u.f.GENAI, { feature: p.A9.Enum.AI_FOOTPRINT, requestId: t2 || "" }), onComment: async (e3) => {
      let { comment: n3, like: l2 } = e3;
      a2({ apiparam: u.f.GENAI, feedback: n3, isLike: l2, params: { feature: p.A9.Enum.AI_FOOTPRINT, rating: 10 * !!l2, requestId: t2 || "" } }), o2(false);
    }, isComingOnModal: true })] }) : null;
  }, f = (e2) => {
    let { isOpen: t2, onClose: n2, documentId: d2 } = e2;
    return (0, l.jsx)(i.lG, { open: t2, setOpen: n2, closeOnEscape: true, css: { borderRadius: (0, o.D)(12), boxShadow: "10.69px 5.34px 21.38px 10.69px #00000005, 2.67px 2.67px 10.69px 0px #00000014;", maxWidth: "448px", overflowX: "hidden" }, children: (0, l.jsxs)("div", { className: "relative pt-6 pb-6 rounded-xl w-full flex flex-col gap-4", children: [(0, l.jsx)(a.$n, { onClick: n2, id: "cancel-invite", className: "p-0 absolute top-5 right-6 cursor-pointer text-gray-12 bg-white hover:text-gray-12 hover:bg-transparent focus:bg-transparent active:bg-transparent border-0", children: (0, l.jsx)(r.U, {}) }), (0, l.jsxs)("div", { className: "flex gap-4 pl-6 pr-4", children: [(0, l.jsx)(s.E, { height: 44, width: 32 }), (0, l.jsxs)("div", { children: [(0, l.jsx)("p", { className: "font-semibold text-base/[21px] text-gray-12", children: "AI Footprint" }), (0, l.jsx)("p", { className: "text-gray-11 font-semibold text-xs/[16px]", children: "Understand how Paperpal assists your writing process." })] })] }), (0, l.jsx)("div", { className: "rounded-xl w-[450px] h-[250px] mx-auto", children: (0, l.jsx)(c.j, { src: "https://cdn.paperpal.com/assets/lottie-animation/edit/lottie_AI_Footprint.lottie", width: 450, height: 250 }) }), (0, l.jsxs)("div", { className: "pl-6 pr-4", children: [(0, l.jsxs)("div", { className: "flex justify-between items-center", children: [(0, l.jsx)("p", { className: "font-semibold text-gray-12 text-xl/[26px]", children: "How it works" }), (0, l.jsx)(a.$n, { className: " bg-gray-2 pt-2 pb-2 pl-4 pr-4 rounded-xl border-0 outline-0 cursor-pointer hover:bg-gray-3 focus:bg-gray-3 active:bg-gray-3", onClick: () => window.open("https://www.youtube.com/watch?v=3Afx37wkNKU", "_blank"), id: "watch-demo-video-button", children: (0, l.jsxs)("div", { className: "flex items-center gap-2", children: [(0, l.jsx)("p", { className: "text-gray-12 font-semibold text-sm/[16px]", children: "Watch demo video" }), (0, l.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/features/youtube-logo.svg", alt: "Paperpal Prime", width: 34, height: 24 })] }) })] }), (0, l.jsxs)("div", { className: "flex gap-4 items-center mt-2", children: [(0, l.jsx)("p", { className: "h-6 w-6 rounded-full bg-blue-11 flex items-center justify-center px-2 py-1 text-xs text-gray-1 font-semibold", children: "1" }), (0, l.jsxs)("div", { children: [(0, l.jsx)("p", { className: "text-gray-12 text-sm/[18px] font-semibold", children: "Real time highlighting" }), (0, l.jsx)("p", { className: "text-[10px]/[13px] font-semibold text-gray-11", children: "When Paperpal enhances your text, it's highlighted with subtle blue highlight." })] })] }), (0, l.jsxs)("div", { className: "flex gap-4 items-center mt-[18px]", children: [(0, l.jsx)("p", { className: "h-6 w-6 rounded-full bg-blue-11 flex items-center justify-center px-2 py-1 text-xs text-gray-1 font-semibold", children: "2" }), (0, l.jsxs)("div", { children: [(0, l.jsx)("p", { className: "text-gray-12 text-sm/[18px] font-semibold", children: "Toggle anytime" }), (0, l.jsx)("p", { className: "text-[10px]/[13px] font-semibold text-gray-11", children: "Turn the footprint view on or off based on your preference." })] })] })] }), (0, l.jsxs)("div", { className: "bg-blue-3 pt-4 pr-4 pb-4 pl-6 gap-2 flex flex-col", children: [(0, l.jsx)("p", { className: "text-base/[21px] font-semibold text-blue-11", children: "Stay in control of your work" }), (0, l.jsx)("p", { className: "text-gray-11 font-medium text-sm/[18px]", children: "AI footprint is not an AI detector, nor does it claim any rights over the content in your document. It's a tool for transparency designed to encourage responsible use of AI." })] }), (0, l.jsxs)("div", { className: "flex justify-between items-center w-full pl-6 pr-4 h-10", children: [(0, l.jsx)(a.$n, { onClick: n2, id: "got-it-button", className: " text-sm/[24px] px-11 bg-blue-9 border-0 outline-0 cursor-pointer hover:bg-blue-10 focus:bg-blue-10 active:bg-blue-10 text-white", children: "Got it" }), (0, l.jsx)(g, { documentId: d2 })] })] }) });
  };
}, 53698: (e, t, n) => {
  "use strict";
  n.d(t, { M: () => i, p: () => a });
  var l = n(80263);
  n(43475);
  var r = n(96610);
  let a = n(53239).forwardRef((e2, t2) => {
    let { className: n2, type: a2, ...i2 } = e2;
    return (0, l.jsx)("input", { ref: t2, type: a2, className: (0, r.cn)("tiptap-input", n2), ...i2 });
  });
  function i(e2) {
    let { className: t2, children: n2, ...a2 } = e2;
    return (0, l.jsx)("div", { className: (0, r.cn)("tiptap-input-group", t2), ...a2, children: n2 });
  }
  a.displayName = "Input";
}, 53841: () => {
}, 54034: (e, t, n) => {
  "use strict";
  n.d(t, { u: () => a });
  var l = n(78773), r = n(78370);
  let a = () => {
    let { webApiClient: e2 } = (0, r.p)(), t2 = async (t3) => {
      let { documentId: n3, file: l2 } = t3, r2 = new FormData();
      r2.append("file", l2);
      try {
        return (await e2.post("/api/v1/tiptap/images?documentId=".concat(n3), r2)).url;
      } catch (e3) {
        throw console.error("Failed to upload image:", e3), Error("Failed to upload image");
      }
    }, { mutateAsync: n2, isLoading: a2, isError: i, error: o } = (0, l.useMutation)({ mutationFn: t2 });
    return { upload: n2, isLoading: a2, isError: i, error: o };
  };
}, 54078: (e, t, n) => {
  "use strict";
  n.d(t, { j: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.8944 5.55279C12.725 5.214 12.3787 5 12 5C11.6212 5 11.2749 5.214 11.1055 5.55279L5.10555 17.5528C4.85856 18.0468 5.05878 18.6474 5.55276 18.8944C6.04674 19.1414 6.64741 18.9412 6.8944 18.4472L8.64957 14.9369C8.75862 14.9777 8.87671 15 9 15H15C15.1233 15 15.2413 14.9777 15.3504 14.9369L17.1055 18.4472C17.3525 18.9412 17.9532 19.1414 18.4472 18.8944C18.9412 18.6474 19.1414 18.0468 18.8944 17.5528L12.8944 5.55279ZM14.3819 13L12 8.23607L9.61801 13H14.3819Z", fill: "currentColor" }) });
  });
  r.displayName = "TextColorSmallIcon";
}, 55899: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => a });
  var l = n(46096), r = n(53239);
  let a = () => {
    let [e2, t2] = (0, r.useState)(""), [n2, a2] = (0, r.useState)(false), i = (0, r.useCallback)(async () => {
      try {
        a2(true);
        let e3 = await (0, l.g)();
        t2(e3);
      } catch (e3) {
      } finally {
        a2(false);
      }
    }, []);
    return (0, r.useEffect)(() => {
      i();
    }, [i]), { currentCountry: e2, isFetchingCountry: n2, refetchCountry: i };
  };
}, 56097: () => {
}, 56222: (e, t, n) => {
  "use strict";
  n.d(t, { k: () => m });
  var l = n(80208), r = n(33802), a = n(20812), i = n(31951), o = n(16673), s = n(59532), c = n(72703), d = n(99700), u = n(53239), p = n(70868);
  function m() {
    let { getCiteprocEngine: e2, updateCitationNumberMap: t2, exportBiblographyRef: n2, citationSchema: m2 } = (0, l.h)(), h = (e3) => e3 ? JSON.parse((0, i.hb)(e3)) : [], g = (0, u.useCallback)(async (l2) => {
      let { editor: u2, transaction: f, ignoreHistory: x, citationStyle: C = "apa", skipMergeCitation: b, isRegenerate: v = false, cslResponse: w } = l2, { state: y } = u2, j = f || y.tr, I = m2.csl.names, N = /* @__PURE__ */ new Set(), k = false, R = [], E = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), M = [], L = null;
      if (j.doc.descendants((e3, t3) => {
        if (e3.type.name === r.A.PAPERPAL_CITATION) {
          var n3, l3;
          let a2 = null != (n3 = e3.attrs.id) ? n3 : "";
          if (!a2) return;
          let c2 = a2.split(";").map((e4) => e4.trim()).filter(Boolean), d2 = c2.slice().sort().join(","), u3 = e3.attrs.citations ? h(e3.attrs.citations) : [], m3 = u3.map((e4) => (null == w ? void 0 : w.find((t4) => t4.id === e4.id)) || e4), g2 = { ...e3.attrs, citations: (0, i.bK)(JSON.stringify(m3)) }, f2 = v ? (0, o.$)(m3) : m3;
          if (c2.forEach((e4) => {
            if (!E.has(e4)) {
              let t4 = f2.find((t5) => t5.id === e4);
              t4 && (t4["short-container-title"] && !t4["container-title-short"] && (t4["container-title-short"] = t4["short-container-title"].reduce((e5, t5) => e5.length <= t5.length ? e5 : t5)), Object.assign(t4, (0, s.W)(t4, I)), E.set(e4, t4), M.push(e4));
            }
          }), b) R.push({ citationIDs: c2, attrs: g2, pos: t3, key: d2 });
          else {
            let n4 = false;
            if (L && t3 === L.pos + L.node.nodeSize && L.node.type.name === r.A.PAPERPAL_CITATION) {
              let l4 = Array.from(/* @__PURE__ */ new Set([...(L.node.attrs.id || "").split(";").map((e4) => e4.trim()).filter(Boolean), ...c2])), r2 = (L.node.attrs.citations ? h(L.node.attrs.citations) : []).map((e4) => (null == w ? void 0 : w.find((t4) => t4.id === e4.id)) || e4), a3 = /* @__PURE__ */ new Map();
              [...r2, ...u3].forEach((e4) => a3.set(e4.id, e4));
              let o2 = Array.from(a3.values());
              L = { node: e3.type.create({ ...e3.attrs, id: l4.join(";"), citations: (0, i.bK)(JSON.stringify(o2)), citationMode: null, narrativeIds: (0, p.lx)(L.node.attrs, e3.attrs) }), pos: t3 }, n4 = true;
            }
            if (n4 || (L = { node: e3, pos: t3 }), n4 && R.length > 0) {
              let e4 = R[R.length - 1];
              e4 && (e4.citationIDs = (null != (l3 = null == L ? void 0 : L.node.attrs.id) ? l3 : "").split(";").map((e5) => e5.trim()).filter(Boolean), e4.attrs = { ...null == L ? void 0 : L.node.attrs }, N.add(t3));
            } else R.push({ citationIDs: c2, attrs: g2, pos: t3, key: d2 });
          }
        }
      }), console.log("citationClusters", R), 0 === R.length) return u2.commands.setCitationReferences && u2.commands.setCitationReferences([]), n2.current = null, null;
      if (!e2) return console.error("No citeproc engine available."), null;
      let { engine: A, isNoteStyle: H, supportsNarrative: T } = await e2({ style: C, bibData: E, excludeCacheEngine: v || !!w }), Z = [];
      try {
        A.updateItems(M);
        for (let e3 = 0; e3 < R.length; e3++) {
          var V, B, G;
          let t3 = R[e3], n3 = e3 + 1;
          if (!t3) {
            console.error("Cluster is undefined.");
            continue;
          }
          let l3 = A.appendCitationCluster({ citationItems: t3.citationIDs.map((e4) => ({ id: e4 })), properties: (0, a.hH)(n3, null != (B = t3.attrs.citationMode) ? B : void 0, T) });
          H && (0, c.HJ)(Z, l3);
          let r2 = H ? (0, c.m7)(e3) : null != (G = null == l3 || null == (V = l3[0]) ? void 0 : V[1]) ? G : "";
          A.registry.reflist.forEach((e4) => {
            e4.id && e4.seq && S.set(e4.id, String(e4.seq));
          });
          let o2 = (0, i.bK)(r2);
          (o2 !== t3.attrs.label || w) && (j.setNodeMarkup(t3.pos, void 0, { ...t3.attrs, label: o2 }), k = true);
        }
      } catch (e3) {
        if (console.error("TipTap Error GC appendCitationCluster UpdateInlineCitation: ".concat(C, " "), e3, JSON.stringify(Array.from(E.values()))), v) return console.error("TipTap Error GC appendCitationCluster UpdateInlineCitation 2: ".concat(C, " failed after sanitize retry "), e3, JSON.stringify(Array.from(E.values()))), null;
        return g({ editor: u2, transaction: f, ignoreHistory: x, citationStyle: C, skipMergeCitation: b, isRegenerate: true, cslResponse: w });
      }
      N.size > 0 && (Array.from(N).sort((e3, t3) => t3 - e3).forEach((e3) => {
        j.delete(e3, e3 + 1);
      }), k = true), t2 && t2(S, R.length), x && j.setMeta("addToHistory", false);
      try {
        let [e3, t3] = A.makeBibliography(), l3 = t3.map((e4) => (0, d.x)(e4));
        return u2.commands.setCitationReferences && u2.commands.setCitationReferences(l3, Z), n2 && Array.isArray(e3.entry_ids) && (n2.current = { citations: e3.entry_ids.map((e4, n3) => {
          let [l4] = e4, r2 = t3[n3];
          return { sourceDocId: l4, reference: (0, i.bK)(r2 ? (0, d.x)(r2) : "") };
        }) }), k ? j : null;
      } catch (e3) {
        if (console.error("TipTap Error GC generateCitationRender UpdateInlineCitation 1: ".concat(C, " "), JSON.stringify(E)), v) return console.error("TipTap Error GC generateCitationRender UpdateInlineCitation 2: ".concat(C, " "), "".concat(JSON.stringify(E))), null;
        {
          let e4 = await g({ editor: u2, transaction: j, ignoreHistory: x, citationStyle: C, skipMergeCitation: b, isRegenerate: true, cslResponse: w });
          return null != e4 ? e4 : k ? j : null;
        }
      }
    }, [e2, t2, n2, m2]);
    return { updateInlineCitations: g };
  }
}, 56316: () => {
}, 56649: (e, t, n) => {
  "use strict";
  n.d(t, { n: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 11 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8422)", children: (0, l.jsx)("path", { d: "M9.9375 0.9375C10.2492 0.9375 10.5 1.18828 10.5 1.5C10.5 1.81172 10.2492 2.0625 9.9375 2.0625H4.3125C4.00078 2.0625 3.75 1.81172 3.75 1.5C3.75 1.18828 4.00078 0.9375 4.3125 0.9375H9.9375ZM9.9375 3.9375C10.2492 3.9375 10.5 4.18828 10.5 4.5C10.5 4.81172 10.2492 5.0625 9.9375 5.0625H0.5625C0.250781 5.0625 0 4.81172 0 4.5C0 4.18828 0.250781 3.9375 0.5625 3.9375H9.9375ZM10.5 7.5C10.5 7.81172 10.2492 8.0625 9.9375 8.0625H4.3125C4.00078 8.0625 3.75 7.81172 3.75 7.5C3.75 7.18828 4.00078 6.9375 4.3125 6.9375H9.9375C10.2492 6.9375 10.5 7.18828 10.5 7.5ZM9.9375 9.9375C10.2492 9.9375 10.5 10.1883 10.5 10.5C10.5 10.8117 10.2492 11.0625 9.9375 11.0625H0.5625C0.250781 11.0625 0 10.8117 0 10.5C0 10.1883 0.250781 9.9375 0.5625 9.9375H9.9375Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8422", children: (0, l.jsx)("rect", { width: "10.5", height: "12", fill: "white" }) }) })] });
  });
  r.displayName = "AlignRightIcon";
}, 56718: (e, t, n) => {
  "use strict";
  n.d(t, { iS: () => w });
  var l = n(80263), r = n(88515), a = n(73231), i = n(27232), o = n(70690), s = n(80843), c = n(77494), d = n(63159), u = n(96922), p = n(32794);
  n(73351);
  var m = n(20925), h = n(317), g = n(14631), f = n(53239);
  let x = (e2) => {
    let { colorObj: t2, withLabel: n2 = false, onColorChanged: r2, ...a2 } = e2, i2 = "text" === t2.type ? d.VF : s.um, o2 = (0, p.gb)(t2.value, i2), m2 = { tooltip: o2.label, text: n2 ? o2.label : void 0, onApplied: () => null == r2 ? void 0 : r2({ type: t2.type, label: o2.label, value: o2.value }), ...a2 };
    return "text" === t2.type ? (0, l.jsx)(u.x, { textColor: o2.value, label: o2.label, ...m2 }) : (0, l.jsx)(c.Y, { highlightColor: o2.value, ...m2 });
  }, C = (e2) => {
    let { type: t2, colors: n2, onColorSelected: r2, selectedIndex: i2, startIndexOffset: o2 } = e2;
    return n2.map((e3, s2) => (0, l.jsx)(a.e2, { orientation: "horizontal", children: e3.map((e4, a2) => {
      let d2 = i2 === o2 + n2.slice(0, s2).reduce((e5, t3) => e5 + t3.length, 0) + a2, p2 = { tooltip: e4.label, onApplied: () => r2({ type: t2, label: e4.label, value: e4.value }), tabIndex: d2 ? 0 : -1, "data-highlighted": d2, "aria-label": "".concat(e4.label, " ").concat("text" === t2 ? "text" : "highlight", " color") };
      return "text" === t2 ? (0, l.jsx)(u.x, { textColor: e4.value, label: e4.label, ...p2 }, "".concat(t2, "-").concat(e4.value, "-").concat(a2)) : (0, l.jsx)(c.Y, { highlightColor: e4.value, ...p2 }, "".concat(t2, "-").concat(e4.value, "-").concat(a2));
    }) }, "".concat(t2, "-group-").concat(s2)));
  }, b = (e2) => {
    let { recentColors: t2, onColorSelected: n2, selectedIndex: r2 } = e2;
    return 0 === t2.length ? null : (0, l.jsxs)(i.Vt, { children: [(0, l.jsx)(i.kF, { children: "Recently used" }), (0, l.jsx)(a.e2, { orientation: "horizontal", children: t2.map((e3, t3) => (0, l.jsx)(x, { colorObj: e3, onColorChanged: n2, tabIndex: r2 === t3 ? 0 : -1, "data-highlighted": r2 === t3 }, "recent-".concat(e3.type, "-").concat(e3.value))) })] });
  }, v = (e2) => {
    let { maxColorsPerGroup: t2 = 5, maxRecentColors: n2 = 3, onColorChanged: r2 } = e2, { recentColors: a2, addRecentColor: o2, isInitialized: c2 } = (0, p.ZZ)(n2), u2 = (0, f.useRef)(null), h2 = (0, f.useMemo)(() => (0, g.ln)(d.VF, t2), [t2]), x2 = (0, f.useMemo)(() => (0, g.ln)(s.um, t2), [t2]), v2 = (0, f.useMemo)(() => h2.flat(), [h2]), w2 = (0, f.useMemo)(() => x2.flat(), [x2]), y = (0, f.useMemo)(() => c2 ? a2.length : 0, [c2, a2.length]), j = (0, f.useMemo)(() => y + v2.length, [y, v2.length]), I = (0, f.useMemo)(() => {
      let e3 = [];
      return c2 && a2.length > 0 && e3.push(...a2.map((e4) => ({ type: e4.type, value: e4.value, label: "Recent ".concat("text" === e4.type ? "text" : "highlight", " color"), group: "recent" }))), e3.push(...v2.map((e4) => ({ type: "text", value: e4.value, label: e4.label, group: "text" }))), e3.push(...w2.map((e4) => ({ type: "highlight", value: e4.value, label: e4.label, group: "highlight" }))), e3;
    }, [c2, a2, v2, w2]), N = (0, f.useCallback)((e3) => {
      let { type: t3, label: n3, value: l2 } = e3;
      if (!u2.current) return false;
      let a3 = u2.current.querySelector('[data-highlighted="true"]');
      a3 && a3.click(), o2({ type: t3, label: n3, value: l2 }), null == r2 || r2({ type: t3, label: n3, value: l2 });
    }, [o2, r2]), { selectedIndex: k } = (0, m.X)({ containerRef: u2, items: I, onSelect: (e3) => {
      e3 && N({ type: e3.type, label: e3.label, value: e3.value });
    }, orientation: "both", autoSelectFirstItem: false });
    return (0, l.jsx)(i.Zp, { ref: u2, tabIndex: 0, role: "menu", children: (0, l.jsxs)(i.bw, { children: [c2 && (0, l.jsx)(b, { recentColors: a2, onColorSelected: N, selectedIndex: k }), (0, l.jsxs)(i.Vt, { children: [(0, l.jsx)(i.kF, { children: "Text color" }), (0, l.jsx)(C, { type: "text", colors: h2, onColorSelected: N, selectedIndex: k, startIndexOffset: y })] }), (0, l.jsxs)(i.Vt, { children: [(0, l.jsx)(i.kF, { children: "Highlight color" }), (0, l.jsx)(C, { type: "highlight", colors: x2, onColorSelected: N, selectedIndex: k, startIndexOffset: j })] })] }) });
  }, w = (0, f.forwardRef)((e2, t2) => {
    let { editor: n2, hideWhenUnavailable: i2 = false, onColorChanged: s2, onClick: c2, children: d2, ...u2 } = e2, { editor: m2 } = (0, h.l)(n2), [g2, x2] = (0, f.useState)(false), { isVisible: C2, canToggle: b2, activeTextStyle: w2, activeHighlight: y, handleColorChanged: j, label: I, Icon: N } = (0, p.HJ)({ editor: m2, hideWhenUnavailable: i2, onColorChanged: s2 }), k = (0, f.useCallback)((e3) => {
      null == c2 || c2(e3), e3.defaultPrevented || x2(!g2);
    }, [c2, g2, x2]);
    return C2 ? (0, l.jsxs)(o.AM, { open: g2, onOpenChange: x2, children: [(0, l.jsx)(o.Wv, { asChild: true, children: (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", "data-appearance": "default", role: "button", "aria-label": I, tooltip: I, disabled: !b2, "data-disabled": !b2, onClick: k, ...u2, ref: t2, children: null != d2 ? d2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-button-color-text-popover", style: y.color ? { "--active-highlight-color": y.color } : {}, children: (0, l.jsx)(N, { className: "tiptap-button-icon", style: { color: w2.color || void 0 } }) }), (0, l.jsx)(r.D, { className: "tiptap-button-dropdown-small" })] }) }) }), (0, l.jsx)(o.hl, { "aria-label": "Text color options", side: "bottom", align: "start", children: (0, l.jsx)(v, { onColorChanged: j }) })] }) : null;
  });
  w.displayName = "ColorTextPopover";
}, 57622: (e, t, n) => {
  "use strict";
  n.d(t, { Fk: () => o, OA: () => s });
  var l = n(30131), r = n(68102), a = n(53239);
  let i = "hideFloatingToolbar";
  function o(e2) {
    let { editor: t2, isSelectionValid: n2, extraHideWhen: o2 = false } = e2, [s2, c] = (0, a.useState)(false), d = (0, a.useRef)(false);
    return (0, a.useEffect)(() => {
      if (!t2) return;
      let e3 = (e4) => {
        let { transaction: t3 } = e4;
        t3.getMeta(i) ? d.current = true : t3.selectionSet && (d.current = false);
      };
      return t2.on("transaction", e3), () => {
        t2.off("transaction", e3);
      };
    }, [t2]), (0, a.useEffect)(() => {
      var e3;
      if (!t2 || !(null == (e3 = t2.view) ? void 0 : e3.dom)) return;
      let r2 = t2.view.dom, a2 = (e4) => {
        let r3 = t2.state.selection;
        if (!(r3 instanceof l.nh)) return;
        let a3 = t2.view.nodeDOM(r3.from);
        a3 && a3.contains(e4.target) && (d.current = false, c(n2(t2, r3) && !o2));
      };
      return r2.addEventListener("pointerdown", a2, { capture: true }), () => r2.removeEventListener("pointerdown", a2, { capture: true });
    }, [t2, o2, n2]), (0, a.useEffect)(() => {
      if (!t2) return;
      let e3 = () => {
        let { selection: e4 } = t2.state, l2 = n2(t2, e4);
        if (o2 || (0, r.BQ)(e4) && d.current || !t2.isFocused) return void c(false);
        c(l2);
      };
      return e3(), t2.on("selectionUpdate", e3), () => {
        t2.off("selectionUpdate", e3);
      };
    }, [t2, o2, n2]), { shouldShow: s2, setShouldShow: c };
  }
  let s = (e2, t2) => {
    if (!e2) return;
    let { state: n2, view: r2 } = e2;
    r2.dispatch(n2.tr.setSelection(l.nh.create(n2.doc, t2)).setMeta(i, true));
  };
}, 57647: () => {
}, 57887: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => eC });
  var l = n(80263), r = n(90802), a = n(79404), i = n(48751), o = n(33617), s = n(52394), c = n(53239);
  let d = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M19 2C20.6569 2 22 3.34315 22 5V19C22 20.6569 20.6569 22 19 22H15C13.3431 22 12 20.6569 12 19V5C12 3.34315 13.3431 2 15 2H19ZM14 19C14 19.5523 14.4477 20 15 20H19C19.5523 20 20 19.5523 20 19V13H14V19ZM15 4C14.4477 4 14 4.44772 14 5V11H20V5C20 4.44772 19.5523 4 19 4H15Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M6 8C6.55228 8 7 8.44772 7 9V11H9C9.55228 11 10 11.4477 10 12C10 12.5523 9.55228 13 9 13H7V15C7 15.5523 6.55228 16 6 16C5.44772 16 5 15.5523 5 15V13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H5V9C5 8.44772 5.44772 8 6 8Z", fill: "currentColor" })] });
  });
  d.displayName = "AddColLeftIcon";
  let u = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9 2C10.6569 2 12 3.34315 12 5V19C12 20.6569 10.6569 22 9 22H5C3.34315 22 2 20.6569 2 19V5C2 3.34315 3.34315 2 5 2H9ZM4 19C4 19.5523 4.44772 20 5 20H9C9.55228 20 10 19.5523 10 19V13H4V19ZM5 4C4.44772 4 4 4.44772 4 5V11H10V5C10 4.44772 9.55228 4 9 4H5Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M18 8C18.5523 8 19 8.44772 19 9V11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H19V15C19 15.5523 18.5523 16 18 16C17.4477 16 17 15.5523 17 15V13H15C14.4477 13 14 12.5523 14 12C14 11.4477 14.4477 11 15 11H17V9C17 8.44772 17.4477 8 18 8Z", fill: "currentColor" })] });
  });
  u.displayName = "AddColRightIcon";
  let p = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M12 14C12.5523 14 13 14.4477 13 15V17H15C15.5523 17 16 17.4477 16 18C16 18.5523 15.5523 19 15 19H13V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V19H9C8.44772 19 8 18.5523 8 18C8 17.4477 8.44772 17 9 17H11V15C11 14.4477 11.4477 14 12 14Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M19 2C20.6569 2 22 3.34315 22 5V9C22 10.6569 20.6569 12 19 12H5C3.34315 12 2 10.6569 2 9V5C2 3.34315 3.34315 2 5 2H19ZM5 4C4.44772 4 4 4.44772 4 5V9C4 9.55228 4.44772 10 5 10H11V4H5ZM13 10H19C19.5523 10 20 9.55228 20 9V5C20 4.44772 19.5523 4 19 4H13V10Z", fill: "currentColor" })] });
  });
  p.displayName = "AddRowBottomIcon";
  let m = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M19 12C20.6569 12 22 13.3431 22 15V19C22 20.6569 20.6569 22 19 22H5C3.34315 22 2 20.6569 2 19V15C2 13.3431 3.34315 12 5 12H19ZM5 14C4.44772 14 4 14.4477 4 15V19C4 19.5523 4.44772 20 5 20H11V14H5ZM13 20H19C19.5523 20 20 19.5523 20 19V15C20 14.4477 19.5523 14 19 14H13V20Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M12 2C12.5523 2 13 2.44772 13 3V5H15C15.5523 5 16 5.44772 16 6C16 6.55228 15.5523 7 15 7H13V9C13 9.55228 12.5523 10 12 10C11.4477 10 11 9.55228 11 9V7H9C8.44772 7 8 6.55228 8 6C8 5.44772 8.44772 5 9 5H11V3C11 2.44772 11.4477 2 12 2Z", fill: "currentColor" })] });
  });
  m.displayName = "AddRowTopIcon";
  var h = n(317), g = n(96610), f = n(72904);
  let x = ["table"], C = { row: { above: "Insert row above", below: "Insert row below" }, column: { left: "Insert column left", right: "Insert column right" } };
  function b(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2, side: a2 } = e2;
    if (!t2 || !t2.isEditable || !(0, g.xU)(t2, x)) return false;
    let i2 = (0, s.VI)(t2, r2);
    if (!i2) return false;
    let o2 = (0, s.JC)(t2, n2, l2);
    if (!o2) return false;
    let { map: c2, node: d2 } = i2, u2 = o2.index, p2 = o2.orientation;
    return !("number" != typeof u2 || u2 < 0 || "column" === p2 && u2 >= c2.width || "row" === p2 && u2 >= c2.height || "left" === a2 && "column" === p2 && (function(e3, t3, n3) {
      try {
        return (0, f.Ui)(e3, t3, n3);
      } catch (e4) {
        return false;
      }
    })(c2, d2, u2) || "above" === a2 && "row" === p2 && (function(e3, t3, n3) {
      try {
        return (0, f.KL)(e3, t3, n3);
      } catch (e4) {
        return false;
      }
    })(c2, d2, u2));
  }
  function v(e2) {
    let { editor: t2, index: n2, orientation: l2, side: r2, tablePos: a2, hideWhenUnavailable: i2 = false, onAdded: o2 } = e2, { editor: v2 } = (0, h.l)(t2), w2 = (0, s.JC)(v2, n2, l2), y2 = (function(e3) {
      let { editor: t3, index: n3, orientation: l3, tablePos: r3, side: a3, hideWhenUnavailable: i3 } = e3;
      return !!t3 && !!t3.isEditable && !!(0, g.xU)(t3, x) && (i3 ? b({ editor: t3, index: n3, orientation: l3, tablePos: r3, side: a3 }) : !!(0, s.JC)(t3, n3, l3));
    })({ editor: v2, index: n2, orientation: l2, tablePos: a2, side: r2, hideWhenUnavailable: i2 }), j2 = b({ editor: v2, index: n2, orientation: l2, tablePos: a2, side: r2 }), I2 = (0, c.useCallback)(() => {
      let e3 = (function(e4) {
        let { editor: t3, index: n3, orientation: l3, side: r3, tablePos: a3 } = e4;
        if (!b({ editor: t3, index: n3, orientation: l3, tablePos: a3, side: r3 }) || !t3) return false;
        let i3 = (0, s.JC)(t3, n3, l3);
        if (!i3) return false;
        let { orientation: o3, index: c2 } = i3, d2 = (e5) => t3.view.dispatch(e5), u2 = "row" === o3 ? "above" === r3 ? f.JD : f.gC : "left" === r3 ? f.RC : f.GU;
        try {
          let e5 = false;
          if (t3.state.selection instanceof f.rn) e5 = u2(t3.state, d2);
          else {
            let n4 = (0, s.VI)(t3, a3);
            if (!n4) return false;
            let l4 = (0, s.rR)(t3, n4.pos, ["row" === o3 ? { row: c2, col: 0 } : { row: 0, col: c2 }], { mode: "state" });
            if (!l4) return false;
            e5 = u2(l4, d2);
          }
          if (e5) {
            let e6 = "row" === o3 ? "above" === r3 ? c2 : c2 + 1 : "left" === r3 ? c2 : c2 + 1;
            (0, s.y5)(t3, o3, e6, a3);
          }
          return e5;
        } catch (e5) {
          return console.error("Error adding row/column:", e5), false;
        }
      })({ editor: v2, index: n2, orientation: l2, tablePos: a2, side: r2 });
      return e3 && (null == o2 || o2()), e3;
    }, [v2, n2, l2, a2, r2, o2]);
    return { isVisible: y2, canAddRowColumn: j2, handleAdd: I2, label: (null == w2 ? void 0 : w2.orientation) === "row" ? C.row[r2] : C.column[r2], Icon: (null == w2 ? void 0 : w2.orientation) === "row" ? "above" === r2 ? m : p : "left" === r2 ? d : u };
  }
  var w = n(35127), y = n(16342), j = n(99709);
  let I = ["table"], N = { row: "Delete row", column: "Delete column" };
  function k(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2 } = e2;
    if (!t2 || !t2.isEditable || !(0, g.xU)(t2, I)) return false;
    try {
      if (!(0, s.VI)(t2, r2) || !(0, s.JC)(t2, n2, l2)) return false;
      return true;
    } catch (e3) {
      return false;
    }
  }
  var R = n(39168);
  let E = ["tableHandleExtension"], S = { row: "Duplicate row", column: "Duplicate column" };
  function M(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2 } = e2;
    if (!t2 || !t2.isEditable || !(0, g.xU)(t2, E)) return false;
    try {
      if (!(0, s.VI)(t2, r2)) return false;
      let e3 = (0, s.ZZ)(t2, n2, l2, r2);
      if (e3.mergedCells.length > 0) return false;
      return e3.cells.length > 0;
    } catch (e3) {
      return false;
    }
  }
  let L = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M22 19V5C22 3.34315 20.6569 2 19 2H5C3.34315 2 2 3.34315 2 5V19C2 20.6569 3.34315 22 5 22H19C20.6569 22 22 20.6569 22 19ZM8 20V16H20V19C20 19.5523 19.5523 20 19 20H8ZM8 14L20 14V10L8 10V14ZM20 8L8 8V4H19C19.5523 4 20 4.44772 20 5V8Z", fill: "currentColor" }) });
  });
  L.displayName = "TableHeaderColumnIcon";
  let A = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 5V7V19C2 20.6569 3.34315 22 5 22H19C20.6569 22 22 20.6569 22 19V7V5C22 3.34315 20.6569 2 19 2H5C3.34315 2 2 3.34315 2 5ZM20 19V8H16V20H19C19.5523 20 20 19.5523 20 19ZM14 20L14 8H10L10 20H14ZM8 20L8 8H4V19C4 19.5523 4.44772 20 5 20H8Z", fill: "currentColor" }) });
  });
  A.displayName = "TableHeaderRowIcon";
  let H = ["table"], T = { row: "Header row", column: "Header column" }, Z = { row: A, column: L };
  function V(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2 } = e2;
    if (!t2 || !t2.isEditable || !(0, g.xU)(t2, H)) return false;
    let a2 = (0, s.JC)(t2, n2, l2, r2);
    return !!a2 && 0 === a2.index;
  }
  let B = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M12.707 19.707C12.3165 20.0976 11.6835 20.0976 11.293 19.707L4.29297 12.707C3.90245 12.3165 3.90245 11.6835 4.29297 11.293C4.68349 10.9024 5.31651 10.9024 5.70703 11.293L11 16.5859L11 5C11 4.44771 11.4477 4 12 4C12.5523 4 13 4.44771 13 5L13 16.5859L18.293 11.293C18.6835 10.9024 19.3165 10.9024 19.707 11.293C20.0976 11.6835 20.0976 12.3165 19.707 12.707L12.707 19.707Z", fill: "currentColor" }) });
  });
  B.displayName = "ArrowDownIcon";
  var G = n(36120);
  let W = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.7071 4.29289C12.3166 3.90237 11.6834 3.90237 11.2929 4.29289C10.9024 4.68342 10.9024 5.31658 11.2929 5.70711L16.5858 11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H16.5858L11.2929 18.2929C10.9024 18.6834 10.9024 19.3166 11.2929 19.7071C11.6834 20.0976 12.3166 20.0976 12.7071 19.7071L19.7071 12.7071C20.0976 12.3166 20.0976 11.6834 19.7071 11.2929L12.7071 4.29289Z", fill: "currentColor" }) });
  });
  W.displayName = "ArrowRightIcon";
  var F = n(14512);
  let O = ["tableHandleExtension"], P = { row: { up: "Move row up", down: "Move row down", left: "Move row left", right: "Move row right" }, column: { up: "Move column up", down: "Move column down", left: "Move column left", right: "Move column right" } }, D = { up: F.K, down: B, left: G.A, right: W };
  function X(e2, t2) {
    return "row" === e2 ? "up" === t2 || "down" === t2 : "column" === e2 && ("left" === t2 || "right" === t2);
  }
  function _(e2) {
    let { editor: t2, index: n2, orientation: l2, direction: r2, tablePos: a2 } = e2;
    if (!t2 || !t2.isEditable || !(0, g.xU)(t2, O)) return false;
    try {
      let e3 = (0, s.VI)(t2, a2);
      if (!e3) return false;
      let i2 = (0, s.JC)(t2, n2, l2);
      if (!i2) return false;
      let { orientation: o2, index: c2 } = i2;
      if (!X(o2, r2) || "row" === o2 && (function(e4, t3, n3) {
        try {
          return (0, f.KL)(e4, t3, n3);
        } catch (e5) {
          return false;
        }
      })(e3.map, e3.node, c2) || "column" === o2 && (function(e4, t3, n3) {
        try {
          return (0, f.Ui)(e4, t3, n3);
        } catch (e5) {
          return false;
        }
      })(e3.map, e3.node, c2)) return false;
      let { width: d2, height: u2 } = e3.map, p2 = "row" === o2 ? "up" === r2 ? c2 - 1 : c2 + 1 : "left" === r2 ? c2 - 1 : c2 + 1, m2 = "row" === o2 ? u2 : d2;
      if (p2 < 0 || p2 >= m2) return false;
      let h2 = (0, s.GG)({ editor: t2, index: c2, orientation: o2, tablePos: a2 }), g2 = (0, s.GG)({ editor: t2, index: p2, orientation: o2, tablePos: a2 });
      if (!h2 || !g2) return false;
      let x2 = (0, s.rR)(t2, e3.pos, h2, { mode: "state" });
      if (!x2) return false;
      let C2 = (0, f._t)(x2), b2 = (0, s.rR)(t2, e3.pos, g2, { mode: "state" });
      if (!b2) return false;
      let v2 = (0, f._t)(b2);
      if ((0, s.GR)(e3.map, C2) && (0, s.GR)(e3.map, v2)) return false;
      return "row" === o2 ? "up" === r2 ? c2 > 0 : c2 < u2 - 1 : "left" === r2 ? c2 > 0 : c2 < d2 - 1;
    } catch (e3) {
      return false;
    }
  }
  function U(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2, direction: a2, hideWhenUnavailable: i2 = false, onMoved: o2 } = e2, { editor: d2 } = (0, h.l)(t2), u2 = (0, s.JC)(d2, n2, l2), p2 = (function(e3) {
      let { editor: t3, index: n3, orientation: l3, direction: r3, hideWhenUnavailable: a3, tablePos: i3 } = e3;
      if (!t3 || !t3.isEditable || !(0, g.xU)(t3, O)) return false;
      let o3 = (0, s.JC)(t3, n3, l3);
      return !!o3 && !!X(o3.orientation, r3) && (!a3 || _({ editor: t3, index: n3, orientation: l3, direction: r3, tablePos: i3 }));
    })({ editor: d2, index: n2, orientation: l2, direction: a2, hideWhenUnavailable: i2, tablePos: r2 }), m2 = _({ editor: d2, index: n2, orientation: l2, direction: a2, tablePos: r2 }), x2 = (0, c.useCallback)(() => {
      let e3 = (function(e4) {
        let { editor: t3, index: n3, orientation: l3, direction: r3, tablePos: a3 } = e4;
        if (!_({ editor: t3, index: n3, orientation: l3, direction: r3, tablePos: a3 }) || !t3) return false;
        try {
          let e5 = (0, s.VI)(t3, a3);
          if (!e5) return false;
          let i3 = (0, s.JC)(t3, n3, l3);
          if (!i3) return false;
          let { orientation: o3, index: c2 } = i3;
          if (!X(o3, r3)) return false;
          if (t3.state.selection instanceof f.rn) return console.warn("CellSelection move not implemented yet."), true;
          {
            let n4 = (0, s.GG)({ editor: t3, index: c2, orientation: o3, tablePos: a3 });
            if (!n4 || !(0, s.rR)(t3, e5.pos, n4, { mode: "state" })) return false;
            return true;
          }
        } catch (e5) {
          return console.error("Error moving table row/column:", e5), false;
        }
      })({ editor: d2, index: n2, orientation: l2, direction: a2, tablePos: r2 });
      return e3 && (null == o2 || o2()), e3;
    }, [d2, n2, l2, a2, r2, o2]);
    return { isVisible: p2, canMoveRowColumn: m2, handleMove: x2, label: (0, c.useMemo)(() => P[(null == u2 ? void 0 : u2.orientation) || "row"][a2] || "Move ".concat(null == u2 ? void 0 : u2.orientation, " ").concat(a2), [u2, a2]), Icon: (0, c.useMemo)(() => D[a2], [a2]) };
  }
  let Y = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M7.00017 3C7.55242 3.00004 8.00017 3.44774 8.00017 4V17.5859L10.2931 15.293C10.6837 14.9025 11.3167 14.9025 11.7072 15.293C12.0976 15.6835 12.0976 16.3165 11.7072 16.707L7.7072 20.707C7.66067 20.7536 7.60881 20.7944 7.55388 20.8311C7.51475 20.8572 7.47445 20.8804 7.43279 20.9004C7.38729 20.9223 7.34018 20.9412 7.29118 20.9561C7.27445 20.9611 7.25734 20.9646 7.2404 20.9688C7.2248 20.9726 7.20941 20.9774 7.19353 20.9805C7.18643 20.9819 7.17916 20.9822 7.17204 20.9834C7.1161 20.9931 7.05889 21 7.00017 21L6.89763 20.9951C6.87615 20.9929 6.85521 20.9879 6.83415 20.9844C6.82375 20.9826 6.81326 20.9816 6.8029 20.9795C6.7914 20.9772 6.78008 20.9744 6.76872 20.9717C6.74815 20.9668 6.72749 20.9622 6.7072 20.9561C6.65855 20.9412 6.61176 20.9222 6.56658 20.9004C6.5247 20.8802 6.48381 20.8574 6.4445 20.8311C6.39008 20.7946 6.3393 20.7532 6.29314 20.707L2.29314 16.707C1.90261 16.3165 1.90261 15.6835 2.29314 15.293C2.68367 14.9025 3.3167 14.9025 3.7072 15.293L6.00017 17.5859V4C6.00017 3.44772 6.44788 3 7.00017 3Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M20.1437 13.0107C20.4734 13.0585 20.7615 13.2687 20.9054 13.5762C21.0699 13.9275 21.0171 14.3426 20.7687 14.6406L17.1359 19H20.0002C20.5524 19 21.0002 19.4477 21.0002 20C21.0002 20.5523 20.5524 21 20.0002 21H15.0002C14.6122 21 14.2595 20.7752 14.0949 20.4238C13.9304 20.0725 13.9832 19.6574 14.2316 19.3594L17.8644 15H15.0002C14.4479 15 14.0002 14.5523 14.0002 14C14.0002 13.4477 14.4479 13 15.0002 13H20.0002L20.1437 13.0107Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M17.5002 3C18.4284 3.00002 19.3184 3.36903 19.9748 4.02539C20.6311 4.68176 21.0002 5.57176 21.0002 6.5V10C21.0002 10.5523 20.5524 11 20.0002 11C19.4479 11 19.0002 10.5523 19.0002 10V9H16.0002V10C16.0002 10.5523 15.5524 11 15.0002 11C14.4479 11 14.0002 10.5523 14.0002 10V6.5C14.0002 5.57174 14.3692 4.68177 15.0256 4.02539C15.6819 3.36904 16.5719 3 17.5002 3ZM17.5002 5C17.1024 5 16.7209 5.15817 16.4396 5.43945C16.1583 5.72076 16.0002 6.10218 16.0002 6.5V7H19.0002V6.5C19.0002 6.10219 18.842 5.72075 18.5607 5.43945C18.2794 5.15817 17.898 5.00002 17.5002 5Z", fill: "currentColor" })] });
  });
  Y.displayName = "ArrowDownAZIcon";
  let z = (0, c.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M7.00017 3C7.55242 3.00004 8.00017 3.44774 8.00017 4V17.5859L10.2931 15.293C10.6837 14.9025 11.3167 14.9025 11.7072 15.293C12.0976 15.6835 12.0976 16.3165 11.7072 16.707L7.7072 20.707C7.66067 20.7536 7.60881 20.7944 7.55388 20.8311C7.51475 20.8572 7.47445 20.8804 7.43279 20.9004C7.38729 20.9223 7.34018 20.9412 7.29118 20.9561C7.27445 20.9611 7.25734 20.9646 7.2404 20.9688C7.2248 20.9726 7.20941 20.9774 7.19353 20.9805C7.18643 20.9819 7.17916 20.9822 7.17204 20.9834C7.1161 20.9931 7.05889 21 7.00017 21L6.89763 20.9951C6.87615 20.9929 6.85521 20.9879 6.83415 20.9844C6.82375 20.9826 6.81326 20.9816 6.8029 20.9795C6.7914 20.9772 6.78008 20.9744 6.76872 20.9717C6.74815 20.9668 6.72749 20.9622 6.7072 20.9561C6.65855 20.9412 6.61176 20.9222 6.56658 20.9004C6.5247 20.8802 6.48381 20.8574 6.4445 20.8311C6.39008 20.7946 6.3393 20.7532 6.29314 20.707L2.29314 16.707C1.90261 16.3165 1.90261 15.6835 2.29314 15.293C2.68367 14.9025 3.3167 14.9025 3.7072 15.293L6.00017 17.5859V4C6.00017 3.44772 6.44788 3 7.00017 3Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M17.5002 13C18.4284 13 19.3184 13.369 19.9748 14.0254C20.6311 14.6818 21.0002 15.5718 21.0002 16.5V20C21.0002 20.5523 20.5524 21 20.0002 21C19.4479 21 19.0002 20.5523 19.0002 20V19H16.0002V20C16.0002 20.5523 15.5524 21 15.0002 21C14.4479 21 14.0002 20.5523 14.0002 20V16.5C14.0002 15.5717 14.3692 14.6818 15.0256 14.0254C15.6819 13.369 16.5719 13 17.5002 13ZM17.5002 15C17.1024 15 16.7209 15.1582 16.4396 15.4395C16.1583 15.7208 16.0002 16.1022 16.0002 16.5V17H19.0002V16.5C19.0002 16.1022 18.842 15.7208 18.5607 15.4395C18.2794 15.1582 17.898 15 17.5002 15Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M20.1437 3.01074C20.4734 3.05854 20.7615 3.26875 20.9054 3.57617C21.0699 3.9275 21.0171 4.34259 20.7687 4.64062L17.1359 9H20.0002C20.5524 9.00004 21.0002 9.44774 21.0002 10C21.0002 10.5523 20.5524 11 20.0002 11H15.0002C14.6122 11 14.2595 10.7752 14.0949 10.4238C13.9304 10.0725 13.9832 9.65742 14.2316 9.35938L17.8644 5H15.0002C14.4479 5 14.0002 4.55228 14.0002 4C14.0002 3.44772 14.4479 3 15.0002 3H20.0002L20.1437 3.01074Z", fill: "currentColor" })] });
  });
  z.displayName = "ArrowDownZAIcon";
  let J = ["tableHandleExtension"], $ = { row: { asc: "Sort row A-Z", desc: "Sort row Z-A" }, column: { asc: "Sort column A-Z", desc: "Sort column Z-A" } }, q = { asc: Y, desc: z };
  function K(e2) {
    var t2;
    return !!e2 && ("tableHeader" === e2.type.name || "table_header" === e2.type.name || (null == (t2 = e2.attrs) ? void 0 : t2.header) === true);
  }
  function Q(e2) {
    let { editor: t2, index: n2, orientation: l2, tablePos: r2 } = e2;
    if (!t2 || !t2.isEditable || !(0, g.xU)(t2, J)) return false;
    try {
      let e3 = (0, s.VI)(t2, r2);
      if (!e3) return false;
      let a2 = (0, s.ZZ)(t2, n2, l2, r2);
      if ("row" === a2.orientation) {
        if (e3.map.width < 2) return false;
      } else if (e3.map.height < 2) return false;
      if (a2.mergedCells.length > 0 || !a2.cells.some((e4) => e4.node && !K(e4.node) && !(0, s.Ol)(e4.node))) return false;
      return true;
    } catch (e3) {
      return false;
    }
  }
  function ee() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { direction: "asc" }, { editor: t2, index: n2, orientation: l2, tablePos: r2, direction: a2, hideWhenUnavailable: i2 = false, onSorted: o2 } = e2, { editor: d2 } = (0, h.l)(t2), u2 = (0, s.JC)(d2, n2, l2), p2 = (function(e3) {
      let { editor: t3, index: n3, orientation: l3, hideWhenUnavailable: r3, tablePos: a3 } = e3;
      return !!t3 && !!t3.isEditable && !!(0, g.xU)(t3, J) && !!(0, s.VI)(t3, a3) && !!(0, s.JC)(t3, n3, l3, a3) && (!r3 || Q({ editor: t3, index: n3, orientation: l3, tablePos: a3 }));
    })({ editor: d2, index: n2, orientation: l2, hideWhenUnavailable: i2, tablePos: r2 }), m2 = Q({ editor: d2, index: n2, orientation: l2, tablePos: r2 }), f2 = (0, c.useCallback)(() => {
      let e3 = (function(e4) {
        let { editor: t3, index: n3, orientation: l3, direction: r3, tablePos: a3 } = e4;
        if (!Q({ editor: t3, index: n3, orientation: l3, tablePos: a3 }) || !t3) return false;
        try {
          let { state: e5, view: i3 } = t3, o3 = e5.tr, c2 = (0, s.ZZ)(t3, n3, l3, a3);
          if (c2.mergedCells.length > 0) return console.warn("Cannot sort ".concat(l3, " ").concat(n3, ": contains merged cells")), false;
          if (c2.cells.length < 2) return false;
          let d3 = c2.cells.map((e6, t4) => {
            let n4 = K(e6.node), l4 = !e6.node || (0, s.Ol)(e6.node);
            return { sortText: (function(e7) {
              if (!e7) return "";
              let t5 = "";
              return e7.descendants((e8) => (e8.isText && (t5 += e8.text || ""), true)), t5.trim().toLowerCase();
            })(e6.node), originalNode: e6.node, cellInfo: e6, originalIndex: t4, isHeader: n4, isEmpty: l4 };
          }), u3 = d3.filter((e6) => !e6.isHeader);
          if (u3.length < 2) return console.warn("No sortable data cells found (excluding headers)"), false;
          u3.sort((e6, t4) => {
            if (e6.isEmpty && !t4.isEmpty) return 1;
            if (!e6.isEmpty && t4.isEmpty) return -1;
            if (e6.isEmpty && t4.isEmpty) return 0;
            let n4 = e6.sortText.localeCompare(t4.sortText, void 0, { sensitivity: "base" });
            return "asc" === r3 ? n4 : -n4;
          });
          let p3 = [], m3 = 0;
          for (let e6 = 0; e6 < d3.length; e6++) {
            let t4 = d3[e6], n4 = c2.cells[e6];
            if (!n4 || !t4) continue;
            let l4 = null;
            if (t4.isHeader) l4 = t4.originalNode;
            else {
              let e7 = u3[m3];
              l4 = (null == e7 ? void 0 : e7.originalNode) || null, m3++;
            }
            if (l4 && n4.node) {
              let e7 = n4.node.type.create(l4.attrs, l4.content, l4.marks);
              p3.push(e7);
            } else p3.push(n4.node);
          }
          let h2 = [...c2.cells].reverse(), g2 = [...p3].reverse();
          if (h2.forEach((e6, t4) => {
            let n4 = g2[t4];
            if (n4 && e6.node) {
              let t5 = e6.pos + e6.node.nodeSize;
              o3.replaceWith(e6.pos, t5, n4);
            }
          }), o3.docChanged) return i3.dispatch(o3), true;
          return false;
        } catch (e5) {
          return console.error("Error sorting table ".concat(l3, ":"), e5), false;
        }
      })({ editor: d2, index: n2, orientation: l2, direction: a2, tablePos: r2 });
      return e3 && (null == o2 || o2()), e3;
    }, [d2, n2, l2, a2, r2, o2]);
    return { isVisible: p2, canSortRowColumn: m2, handleSort: f2, label: (0, c.useMemo)(() => $[(null == u2 ? void 0 : u2.orientation) || "row"][a2] || "Sort ".concat(null == u2 ? void 0 : u2.orientation, " ").concat(a2), [u2, a2]), Icon: (0, c.useMemo)(() => q[a2] || Y, [a2]) };
  }
  var et = n(73231), en = n(72862), el = n(1214), er = n(80866), ea = n(15406);
  n(56316);
  let ei = { row: "top-start", column: "bottom-start" }, eo = { row: "Row actions", column: "Column actions" }, es = (0, c.createContext)(null);
  function ec() {
    let e2 = (0, c.useContext)(es);
    if (!e2) throw Error("useTableHandleContext must be used within TableHandleProvider");
    return e2;
  }
  function ed(e2, t2) {
    let { editor: n2, orientation: l2, index: r2, tableNode: a2, tablePos: i2 } = ec(), [o2, d2] = (0, c.useState)(false), [u2, p2] = (0, c.useState)(false), m2 = (0, c.useMemo)(() => ei[l2], [l2]), h2 = (0, c.useCallback)(() => {
      if (n2 && a2 && (0, g.u1)(i2) && (0, g.u1)(r2)) try {
        let { width: e3, height: t3 } = f.J3.get(a2), o3 = "row" === l2 ? { row: r2, col: 0 } : { row: 0, col: r2 }, c2 = "row" === l2 ? { row: r2, col: e3 - 1 } : { row: t3 - 1, col: r2 };
        (0, s.rR)(n2, i2, [o3, c2], { mode: "dispatch", dispatch: n2.view.dispatch.bind(n2.view) });
      } catch (e3) {
        console.warn("Failed to select row/column:", e3);
      }
    }, [n2, a2, i2, l2, r2]);
    return { isMenuOpen: o2, isDragging: u2, setIsDragging: p2, menuPlacement: m2, handleMenuToggle: (0, c.useCallback)((l3) => {
      n2 && (d2(l3), null == t2 || t2(l3), l3 ? (n2.commands.freezeHandles(), h2(), null == e2 || e2(false)) : (n2.commands.unfreezeHandles(), null == e2 || e2(true)));
    }, [n2, t2, e2, h2]), resetMenu: (0, c.useCallback)(() => {
      n2 && (d2(false), null == t2 || t2(false), n2.commands.unfreezeHandles(), null == e2 || e2(true));
    }, [n2, t2, e2]) };
  }
  let eu = (e2) => {
    let { icon: t2, label: n2, onClick: r2, disabled: a2 = false, isActive: i2 = false, shortcutBadge: o2 } = e2;
    return (0, l.jsxs)(el.Dr, { render: (0, l.jsx)(et.$n, { "data-style": "ghost", "data-active-state": i2 ? "on" : "off" }), onClick: r2, disabled: a2, children: [(0, l.jsx)(t2, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: n2 }), o2] });
  }, ep = () => {
    let { index: e2, orientation: t2 } = ec(), { deleteAction: n2, duplicateAction: r2, clearContentAction: a2, headerAction: i2, addItems: o2, moveItems: d2, sortItems: u2 } = (function() {
      let { editor: e3, index: t3, orientation: n3, tablePos: l2 } = ec(), r3 = (function(e4) {
        let { editor: t4, index: n4, orientation: l3, tablePos: r4, hideWhenUnavailable: a4 = false, onDeleted: i4 } = e4, { editor: o4 } = (0, h.l)(t4), d4 = (0, s.JC)(o4, n4, l3), u4 = (function(e5) {
          let { editor: t5, index: n5, orientation: l4, hideWhenUnavailable: r5, tablePos: a5 } = e5;
          return !!t5 && !!t5.isEditable && !!(0, g.xU)(t5, I) && (!r5 || k({ editor: t5, index: n5, orientation: l4, tablePos: a5 }));
        })({ editor: o4, index: n4, orientation: l3, hideWhenUnavailable: a4 }), p4 = k({ editor: o4, index: n4, orientation: l3, tablePos: r4 }), m4 = (0, c.useCallback)(() => {
          let e5 = (function(e6) {
            let { editor: t5, index: n5, orientation: l4, tablePos: r5 } = e6;
            if (!k({ editor: t5, index: n5, orientation: l4, tablePos: r5 }) || !t5) return false;
            try {
              let e7 = (0, s.JC)(t5, n5, l4);
              if (!e7) return false;
              let { orientation: a5, index: i5 } = e7, o5 = "row" === a5, c2 = (e8) => t5.view.dispatch(e8), d5 = o5 ? f.aR : f.gR;
              if (t5.state.selection instanceof f.rn) return d5(t5.state, c2);
              let u5 = (0, s.VI)(t5, r5);
              if (!u5) return false;
              let p5 = (0, s.rR)(t5, u5.pos, [o5 ? { row: i5, col: 0 } : { row: 0, col: i5 }], { mode: "state" });
              if (!p5) return false;
              return d5(p5, c2);
            } catch (e7) {
              return console.error("Error deleting table row/column:", e7), false;
            }
          })({ editor: o4, index: n4, orientation: l3, tablePos: r4 });
          return e5 && (null == i4 || i4()), e5;
        }, [o4, n4, l3, r4, i4]);
        return { isVisible: u4, canDeleteRowColumn: p4, handleDelete: m4, label: (0, c.useMemo)(() => N[(null == d4 ? void 0 : d4.orientation) || "row"], [d4]), Icon: j.u };
      })({ editor: e3, index: t3, orientation: n3, tablePos: l2 }), a3 = (function(e4) {
        let { editor: t4, index: n4, orientation: l3, tablePos: r4, hideWhenUnavailable: a4 = false, onDuplicated: i4 } = e4, { editor: o4 } = (0, h.l)(t4), d4 = (0, s.JC)(o4, n4, l3), u4 = (function(e5) {
          let { editor: t5, index: n5, orientation: l4, hideWhenUnavailable: r5 } = e5;
          return !!t5 && !!t5.isEditable && !!(0, g.xU)(t5, E) && (!r5 || M({ editor: t5, index: n5, orientation: l4 }));
        })({ editor: o4, index: n4, orientation: l3, hideWhenUnavailable: a4 }), p4 = M({ editor: o4, index: n4, tablePos: r4, orientation: l3 }), m4 = (0, c.useCallback)(() => {
          let e5 = (function(e6) {
            let { editor: t5, index: n5, orientation: l4, tablePos: r5 } = e6;
            if (!M({ editor: t5, index: n5, orientation: l4, tablePos: r5 }) || !t5 || !(0, s.VI)(t5, r5)) return false;
            let a5 = (0, s.JC)(t5, n5, l4, r5);
            if (!a5) return false;
            try {
              if ("row" === a5.orientation) return (function(e7) {
                let { editor: t6, index: n6, tablePos: l5 } = e7;
                try {
                  let e8 = (0, s.ZZ)(t6, n6, "row", l5);
                  if (0 === e8.cells.length) return false;
                  let r6 = false;
                  if (t6.state.selection instanceof f.rn) r6 = t6.chain().focus().addRowAfter().run();
                  else {
                    if (!l5) return false;
                    let e9 = (0, s.GG)({ editor: t6, index: n6, orientation: "row", tablePos: l5 });
                    if (!e9) return false;
                    let a7 = (0, s.rR)(t6, l5, e9, { mode: "state" });
                    r6 = (0, f.gC)(a7, t6.view.dispatch);
                  }
                  if (!r6) return false;
                  let a6 = (0, s.ZZ)(t6, n6 + 1, "row", l5);
                  if (0 === a6.cells.length) return false;
                  let { state: i5, view: o5 } = t6, c2 = i5.tr, d5 = [...a6.cells].reverse(), u5 = [...e8.cells].reverse();
                  if (d5.forEach((e9, t7) => {
                    let n7 = u5[t7];
                    if (e9.node && (null == n7 ? void 0 : n7.node)) {
                      let t8 = e9.node.type.create({ ...n7.node.attrs }, n7.node.content, n7.node.marks), l6 = e9.pos + e9.node.nodeSize;
                      c2.replaceWith(e9.pos, l6, t8);
                    }
                  }), c2.docChanged) return o5.dispatch(c2), (0, s.y5)(t6, "row", n6 + 1, l5), true;
                  return false;
                } catch (e8) {
                  return console.error("Error duplicating row:", e8), false;
                }
              })({ editor: t5, index: a5.index, tablePos: r5 });
              if ("column" === a5.orientation) return (function(e7) {
                let { editor: t6, index: n6, tablePos: l5 } = e7;
                try {
                  let e8 = (0, s.ZZ)(t6, n6, "column", l5);
                  if (0 === e8.cells.length) return false;
                  let r6 = false;
                  if (t6.state.selection instanceof f.rn) r6 = t6.chain().focus().addColumnAfter().run();
                  else {
                    if (!l5) return false;
                    let e9 = (0, s.GG)({ editor: t6, index: n6, orientation: "column", tablePos: l5 });
                    if (!e9) return false;
                    let a7 = (0, s.rR)(t6, l5, e9, { mode: "state" });
                    r6 = (0, f.GU)(a7, t6.view.dispatch);
                  }
                  if (!r6) return false;
                  let a6 = (0, s.ZZ)(t6, n6 + 1, "column", l5);
                  if (0 === a6.cells.length) return false;
                  let { state: i5, view: o5 } = t6, c2 = i5.tr, d5 = [...a6.cells].reverse(), u5 = [...e8.cells].reverse();
                  if (d5.forEach((e9, t7) => {
                    let n7 = u5[t7];
                    if (e9.node && (null == n7 ? void 0 : n7.node)) {
                      let t8 = e9.node.type.create({ ...n7.node.attrs }, n7.node.content, n7.node.marks), l6 = e9.pos + e9.node.nodeSize;
                      c2.replaceWith(e9.pos, l6, t8);
                    }
                  }), c2.docChanged) return o5.dispatch(c2), (0, s.y5)(t6, "column", n6 + 1, l5), true;
                  return false;
                } catch (e8) {
                  return console.error("Error duplicating column:", e8), false;
                }
              })({ editor: t5, index: a5.index, tablePos: r5 });
              return false;
            } catch (e7) {
              return console.error("Error duplicating row/column:", e7), false;
            }
          })({ editor: o4, index: n4, orientation: l3, tablePos: r4 });
          return e5 && (null == i4 || i4()), e5;
        }, [o4, n4, l3, r4, i4]);
        return { isVisible: u4, canDuplicateRowColumn: p4, handleDuplicate: m4, label: (0, c.useMemo)(() => S[(null == d4 ? void 0 : d4.orientation) || "row"], [d4]), Icon: R.T };
      })({ editor: e3, index: t3, orientation: n3, tablePos: l2 }), i3 = ee({ editor: e3, tablePos: l2, index: t3, orientation: n3, direction: "asc", hideWhenUnavailable: true }), o3 = ee({ editor: e3, tablePos: l2, index: t3, orientation: n3, direction: "desc", hideWhenUnavailable: true }), d3 = (0, y.S)({ editor: e3, index: t3, orientation: n3, tablePos: l2, resetAttrs: true, hideWhenUnavailable: true }), u3 = (function(e4) {
        let { editor: t4, index: n4, orientation: l3, tablePos: r4, hideWhenUnavailable: a4 = false, onToggled: i4 } = e4, { editor: o4 } = (0, h.l)(t4), d4 = (0, s.JC)(o4, n4, l3), u4 = (function(e5) {
          let { editor: t5, index: n5, orientation: l4, hideWhenUnavailable: r5, tablePos: a5 } = e5;
          return !!t5 && !!t5.isEditable && !!(0, g.xU)(t5, H) && (r5 ? V({ editor: t5, index: n5, orientation: l4, tablePos: a5 }) : !!(0, s.JC)(t5, n5, l4));
        })({ editor: o4, index: n4, orientation: l3, hideWhenUnavailable: a4, tablePos: r4 }), p4 = V({ editor: o4, index: n4, orientation: l3, tablePos: r4 }), m4 = false;
        if ((null == o4 ? void 0 : o4.state.selection) instanceof f.rn) m4 = (null == o4 ? void 0 : o4.isActive("tableHeader")) || false;
        else {
          let e5 = (0, s.ZZ)(o4, n4, null == d4 ? void 0 : d4.orientation, r4);
          if (e5) {
            var x4, C4;
            let t5 = +(e5.cells.length > 1);
            m4 = (null == (C4 = e5.cells[t5]) || null == (x4 = C4.node) ? void 0 : x4.type.name) === "tableHeader";
          }
        }
        let b4 = (0, c.useCallback)(() => {
          let e5 = (function(e6) {
            let { editor: t5, index: n5, orientation: l4, tablePos: r5 } = e6;
            if (!t5 || !V({ editor: t5, index: n5, orientation: l4, tablePos: r5 })) return false;
            try {
              let e7 = (0, s.JC)(t5, n5, l4, r5);
              if (!e7) return false;
              let a5 = "row" === e7.orientation;
              if (t5.state.selection instanceof f.rn) return a5 ? t5.commands.toggleHeaderRow() : t5.commands.toggleHeaderColumn();
              if (!(0, g.u1)(r5)) return false;
              let i5 = (0, s.GG)({ editor: t5, index: e7.index, orientation: e7.orientation, tablePos: r5 });
              if (!i5) return false;
              let o5 = (0, s.rR)(t5, r5, i5, { mode: "state" });
              if (!o5) return false;
              let c2 = (e8) => t5.view.dispatch(e8);
              return a5 ? (0, f.iS)("row")(o5, c2) : (0, f.iS)("column")(o5, c2);
            } catch (e7) {
              return false;
            }
          })({ editor: o4, index: n4, orientation: l3, tablePos: r4 });
          return e5 && (null == i4 || i4()), e5;
        }, [o4, n4, l3, r4, i4]);
        return { isVisible: u4, canToggleHeader: p4, handleToggle: b4, label: T[(null == d4 ? void 0 : d4.orientation) || "row"], Icon: Z[(null == d4 ? void 0 : d4.orientation) || "row"], isActive: m4 };
      })({ editor: e3, index: t3, orientation: n3, tablePos: l2, hideWhenUnavailable: true }), p3 = U({ editor: e3, index: t3, tablePos: l2, orientation: "row", direction: "up", hideWhenUnavailable: true }), m3 = U({ editor: e3, index: t3, tablePos: l2, orientation: "row", direction: "down", hideWhenUnavailable: true }), x3 = U({ editor: e3, index: t3, tablePos: l2, orientation: "column", direction: "left", hideWhenUnavailable: true }), C3 = U({ editor: e3, index: t3, tablePos: l2, orientation: "column", direction: "right", hideWhenUnavailable: true }), b3 = v({ editor: e3, index: t3, tablePos: l2, orientation: "row", side: "above", hideWhenUnavailable: true }), w2 = v({ editor: e3, index: t3, tablePos: l2, orientation: "row", side: "below", hideWhenUnavailable: true }), L2 = v({ editor: e3, index: t3, tablePos: l2, orientation: "column", side: "left", hideWhenUnavailable: true }), A2 = v({ editor: e3, index: t3, tablePos: l2, orientation: "column", side: "right", hideWhenUnavailable: true }), B2 = (0, c.useMemo)(() => ({ moveUp: p3, moveDown: m3, moveLeft: x3, moveRight: C3 }), [p3, m3, x3, C3]), G2 = (0, c.useMemo)(() => ({ addAbove: b3, addBelow: w2, addLeft: L2, addRight: A2 }), [b3, w2, L2, A2]), W2 = (0, c.useMemo)(() => ({ sortAsc: i3, sortDesc: o3 }), [i3, o3]), F2 = (0, c.useCallback)(() => {
        let e4 = [];
        return W2.sortAsc.isVisible && e4.push({ icon: W2.sortAsc.Icon, label: W2.sortAsc.label, disabled: !W2.sortAsc.canSortRowColumn, onClick: W2.sortAsc.handleSort }), W2.sortDesc.isVisible && e4.push({ icon: W2.sortDesc.Icon, label: W2.sortDesc.label, disabled: !W2.sortDesc.canSortRowColumn, onClick: W2.sortDesc.handleSort }), e4;
      }, [W2]), O2 = (0, c.useCallback)(() => {
        let e4 = [];
        return "row" === n3 ? (G2.addAbove.isVisible && e4.push({ icon: G2.addAbove.Icon, label: G2.addAbove.label, disabled: !G2.addAbove.canAddRowColumn, onClick: G2.addAbove.handleAdd }), G2.addBelow.isVisible && e4.push({ icon: G2.addBelow.Icon, label: G2.addBelow.label, disabled: !G2.addBelow.canAddRowColumn, onClick: G2.addBelow.handleAdd })) : (G2.addLeft.isVisible && e4.push({ icon: G2.addLeft.Icon, label: G2.addLeft.label, disabled: !G2.addLeft.canAddRowColumn, onClick: G2.addLeft.handleAdd }), G2.addRight.isVisible && e4.push({ icon: G2.addRight.Icon, label: G2.addRight.label, disabled: !G2.addRight.canAddRowColumn, onClick: G2.addRight.handleAdd })), e4;
      }, [n3, G2]), P2 = (0, c.useCallback)(() => {
        let e4 = [];
        return "row" === n3 ? (B2.moveUp.isVisible && e4.push({ icon: B2.moveUp.Icon, label: B2.moveUp.label, disabled: !B2.moveUp.canMoveRowColumn, onClick: B2.moveUp.handleMove }), B2.moveDown.isVisible && e4.push({ icon: B2.moveDown.Icon, label: B2.moveDown.label, disabled: !B2.moveDown.canMoveRowColumn, onClick: B2.moveDown.handleMove })) : (B2.moveLeft.isVisible && e4.push({ icon: B2.moveLeft.Icon, label: B2.moveLeft.label, disabled: !B2.moveLeft.canMoveRowColumn, onClick: B2.moveLeft.handleMove }), B2.moveRight.isVisible && e4.push({ icon: B2.moveRight.Icon, label: B2.moveRight.label, disabled: !B2.moveRight.canMoveRowColumn, onClick: B2.moveRight.handleMove })), e4;
      }, [n3, B2]);
      return { deleteAction: r3, duplicateAction: a3, clearContentAction: d3, headerAction: u3, addItems: O2(), moveItems: P2(), sortItems: F2() };
    })(), p2 = n2.isVisible || r2.isVisible || a2.isVisible, m2 = o2.length > 0, x2 = d2.length > 0, C2 = u2.length > 0, b2 = i2.isVisible && 0 === e2;
    return p2 || m2 || x2 || C2 || b2 ? (0, l.jsxs)(l.Fragment, { children: [b2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(el.rX, { children: (0, l.jsx)(eu, { icon: i2.Icon, label: i2.label, disabled: !i2.canToggleHeader, isActive: i2.isActive, onClick: i2.handleToggle }) }), (0, l.jsx)(er.w, { orientation: "horizontal" })] }), m2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(el.rX, { children: o2.map((e3, t3) => (0, l.jsx)(eu, { ...e3 }, "add-".concat(t3))) }), (0, l.jsx)(er.w, { orientation: "horizontal" })] }), C2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(el.rX, { children: u2.map((e3, t3) => (0, l.jsx)(eu, { ...e3 }, "sort-".concat(t3))) }), (0, l.jsx)(er.w, { orientation: "horizontal" })] }), (0, l.jsxs)(l.Fragment, { children: [(0, l.jsxs)(el.rX, { children: [(0, l.jsx)(ea.Hk, {}), (0, l.jsx)(w.p, { index: e2, orientation: t2 }), a2.isVisible && (0, l.jsx)(eu, { icon: a2.Icon, label: a2.label, disabled: !a2.canClearRowColumnContent, onClick: a2.handleClear })] }), (0, l.jsx)(er.w, { orientation: "horizontal" })] }), p2 && (0, l.jsxs)(el.rX, { children: [r2.isVisible && (0, l.jsx)(eu, { icon: r2.Icon, label: r2.label, disabled: !r2.canDuplicateRowColumn, onClick: r2.handleDuplicate }), n2.isVisible && (0, l.jsx)(eu, { icon: n2.Icon, label: n2.label, disabled: !n2.canDeleteRowColumn, onClick: n2.handleDelete })] })] }) : null;
  }, em = () => {
    let { resetMenu: e2 } = ed();
    return (0, l.jsxs)(el.rm, { autoFocusOnShow: true, autoFocusOnHide: false, modal: true, onClose: e2, children: [(0, l.jsx)(en.G3, { style: g.X6 }), (0, l.jsx)(en.ex, { style: { minWidth: "15rem" }, children: (0, l.jsx)(ep, {}) })] });
  }, eh = (e2) => {
    let { editor: t2, orientation: n2, index: r2, tableNode: a2, tablePos: i2, onToggleOtherHandle: o2, onOpenChange: s2, dragStart: d2 } = e2, { editor: u2 } = (0, h.l)(t2), p2 = (0, c.useMemo)(() => ({ editor: u2, orientation: n2, index: r2, tableNode: a2, tablePos: i2 }), [u2, n2, r2, a2, i2]);
    return (0, l.jsx)(es.Provider, { value: p2, children: (0, l.jsx)(eg, { onToggleOtherHandle: o2, onOpenChange: s2, dragStart: d2 }) });
  }, eg = (e2) => {
    let { onToggleOtherHandle: t2, onOpenChange: n2, dragStart: r2 } = e2, { orientation: i2 } = ec(), { isMenuOpen: s2, isDragging: d2, setIsDragging: u2, menuPlacement: p2, handleMenuToggle: m2 } = ed(t2, n2), h2 = eo[i2], f2 = (0, c.useCallback)((e3) => {
      u2(true), null == r2 || r2(e3);
    }, [r2, u2]), x2 = (0, c.useCallback)(() => {
      u2(false), (0, a.G)();
    }, [u2]);
    return (0, l.jsx)(el.W1, { open: s2, onOpenChange: m2, placement: p2, trigger: (0, l.jsx)(el.IU, { className: (0, g.cn)("tiptap-table-handle-menu", s2 && "menu-opened", d2 && "is-dragging", i2), draggable: true, "aria-label": h2, "aria-haspopup": "menu", "aria-expanded": s2, onDragStart: f2, onDragEnd: x2, children: (0, l.jsx)(o.F, { className: "tiptap-button-icon" }) }), children: (0, l.jsx)(em, {}) });
  };
  var ef = n(44020);
  function ex(e2, t2, n2, l2, a2) {
    let i2 = (0, c.useMemo)(() => (function(e3) {
      switch (e3) {
        case "row":
          return "left";
        case "col":
          return "top";
        default:
          return "bottom-end";
      }
    })(e2), [e2]), o2 = (0, c.useMemo)(() => (function(e3) {
      switch (e3) {
        case "row":
        case "col":
          return 4;
        default:
          return { mainAxis: 1, crossAxis: -1 };
      }
    })(e2), [e2]), { refs: d2, update: u2, context: p2, floatingStyles: m2 } = (0, r.we)({ open: t2, placement: i2, middleware: [(0, ef.cY)(o2), (0, ef.Ej)({ apply(t3) {
      var r2, a3, i3, o3;
      let { rects: s2, elements: c2 } = t3;
      if (!c2.floating) return;
      let d3 = null != (a3 = "col" === e2 && null != (r2 = null == n2 ? void 0 : n2.width) ? r2 : null == l2 ? void 0 : l2.width) ? a3 : s2.reference.width, u3 = null != (o3 = "row" === e2 && null != (i3 = null == n2 ? void 0 : n2.height) ? i3 : null == l2 ? void 0 : l2.height) ? o3 : s2.reference.height;
      c2.floating.style.setProperty("--table-handle-ref-width", "".concat(d3, "px")), c2.floating.style.setProperty("--table-handle-ref-height", "".concat(u3, "px"));
      let p3 = "row" === e2 ? u3 : d3;
      c2.floating.style.setProperty("--table-handle-available-size", "".concat(p3, "px"));
    } })] }), { isMounted: h2, styles: g2 } = (0, r.DL)(p2);
    return (0, c.useEffect)(() => {
      u2();
    }, [u2, t2, e2, n2, l2, a2]), (0, c.useEffect)(() => {
      n2 && l2 && (a2 && "cell" === e2 || d2.setReference({ getBoundingClientRect: () => (function(e3, t3, n3, l3) {
        var r2, a3;
        switch (e3) {
          case "row":
            if ((null == l3 ? void 0 : l3.draggedCellOrientation) === "row") {
              let e4 = l3.mousePos + (null != (r2 = l3.initialOffset) ? r2 : 0), a4 = (0, s.qE)(e4, n3.y, n3.bottom - t3.height);
              return new DOMRect(n3.x, a4, n3.width, t3.height);
            }
            return new DOMRect(n3.x, t3.y, n3.width, t3.height);
          case "col":
            if ((null == l3 ? void 0 : l3.draggedCellOrientation) === "col") {
              let e4 = l3.mousePos + (null != (a3 = l3.initialOffset) ? a3 : 0);
              return new DOMRect((0, s.qE)(e4, n3.x, n3.right - t3.width), n3.y, t3.width, n3.height);
            }
            return new DOMRect(t3.x, n3.y, t3.width, n3.height);
          default:
            return new DOMRect(t3.x, t3.y, t3.width, 0);
        }
      })(e2, n2, l2, a2) }));
    }, [d2, e2, n2, l2, a2]), (0, c.useMemo)(() => ({ isMounted: h2, ref: d2.setFloating, style: { display: "flex", ...g2, ...m2 } }), [h2, d2.setFloating, g2, m2]);
  }
  function eC(e2) {
    let { editor: t2, rowButton: n2, columnButton: o2 } = e2, { editor: s2 } = (0, h.l)(t2), d2 = (0, i.$)({ editor: s2 }), [u2, p2] = (0, c.useState)(true), [m2, g2] = (0, c.useState)(true), [f2, x2] = (0, c.useState)(null), C2 = (0, c.useMemo)(() => {
      if (null == d2 ? void 0 : d2.draggingState) return { draggedCellOrientation: d2.draggingState.draggedCellOrientation, mousePos: d2.draggingState.mousePos, initialOffset: d2.draggingState.initialOffset };
    }, [null == d2 ? void 0 : d2.draggingState]), { rowHandle: b2, colHandle: v2 } = (function(e3, t3, n3, l2) {
      let r2 = ex("row", e3, t3, n3, l2), a2 = ex("col", e3, t3, n3, l2), i2 = ex("cell", e3, t3, n3, l2);
      return (0, c.useMemo)(() => ({ rowHandle: r2, colHandle: a2, cellHandle: i2 }), [r2, a2, i2]);
    })((null == d2 ? void 0 : d2.show) || false, (null == d2 ? void 0 : d2.referencePosCell) || null, (null == d2 ? void 0 : d2.referencePosTable) || null, C2), w2 = (0, c.useCallback)((e3) => {
      p2(e3);
    }, []), y2 = (0, c.useCallback)((e3) => {
      g2(e3);
    }, []), j2 = (0, c.useCallback)((e3, t3) => {
      x2(t3 ? e3 : null);
    }, []);
    if (!s2 || !d2) return null;
    let I2 = "number" == typeof d2.rowIndex, N2 = "number" == typeof d2.colIndex, k2 = u2 && b2.isMounted && I2 || "row" === f2, R2 = m2 && v2.isMounted && N2 || "column" === f2, E2 = n2 || eh, S2 = o2 || eh;
    return (0, l.jsxs)(r.XF, { root: d2.widgetContainer, children: [k2 && (0, l.jsx)("div", { ref: b2.ref, style: b2.style, children: (0, l.jsx)(E2, { editor: s2, orientation: "row", index: d2.rowIndex, tablePos: d2.blockPos, tableNode: d2.block, onToggleOtherHandle: y2, dragStart: a.vk, onOpenChange: (e3) => j2("row", e3) }) }), R2 && (0, l.jsx)("div", { ref: v2.ref, style: v2.style, children: (0, l.jsx)(S2, { editor: s2, orientation: "column", index: d2.colIndex, tablePos: d2.blockPos, tableNode: d2.block, onToggleOtherHandle: w2, dragStart: a.fV, onOpenChange: (e3) => j2("column", e3) }) })] });
  }
  eC.displayName = "TableHandle";
}, 58631: () => {
}, 58972: (e, t, n) => {
  "use strict";
  n.d(t, { Gw: () => l, YT: () => r, jE: () => a });
  let l = "FailedInlineCitation", r = "InlineCitation", a = "Cite via Paperpal";
}, 59532: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => r });
  var l = n(69144);
  function r(e2, t2) {
    let n2 = {}, r2 = t2.names || {}, a = t2.types || {};
    return Object.entries(e2).forEach((e3) => {
      let [t3, r3] = e3;
      if (!l.JL.includes(t3)) {
        if ("type" === t3) {
          let e4 = Object.keys(a).find((e5) => a[e5].includes(r3));
          n2[t3] = e4 || r3;
          return;
        }
        n2[t3] = r3;
      }
    }), Object.entries(e2).filter((e3) => {
      let [t3] = e3;
      return l.JL.includes(t3);
    }).forEach((e3) => {
      let [t3, l2] = e3, a2 = r2[t3] ? r2[t3] : "author";
      if (!a2) return;
      n2[a2] || (n2[a2] = []);
      let i = l2.map((e4) => ({ family: e4.family || "", given: e4.given || "" }));
      n2[a2].push(...i);
    }), n2;
  }
}, 60065: (e, t, n) => {
  "use strict";
  n.d(t, { u: () => f });
  var l = n(80263), r = n(90802), a = n(53239);
  let i = (0, a.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M13.5 8C13.5 7.17157 12.8284 6.5 12 6.5C11.1716 6.5 10.5 7.17157 10.5 8V10.5H8C7.17157 10.5 6.5 11.1716 6.5 12C6.5 12.8284 7.17157 13.5 8 13.5H10.5V16C10.5 16.8284 11.1716 17.5 12 17.5C12.8284 17.5 13.5 16.8284 13.5 16V13.5H16C16.8284 13.5 17.5 12.8284 17.5 12C17.5 11.1716 16.8284 10.5 16 10.5H13.5V8Z", fill: "currentColor" }) });
  });
  i.displayName = "PlusSmallIcon";
  var o = n(48751), s = n(52394), c = n(44020);
  let d = { row: { placement: "bottom", sizeProperty: "width" }, column: { placement: "right", sizeProperty: "height" } };
  function u(e2, t2, n2) {
    let l2 = d[e2], { refs: i2, update: o2, context: s2, floatingStyles: u2 } = (0, r.we)({ open: t2, placement: l2.placement, middleware: [(0, c.cY)(4), (0, c.Ej)({ apply(e3) {
      let { rects: t3, elements: n3 } = e3, r2 = n3.floating;
      if (!r2) return;
      let a2 = "".concat(t3.reference[l2.sizeProperty], "px");
      r2.style[l2.sizeProperty] = a2;
    } })] }), { isMounted: p2, styles: m2 } = (0, r.DL)(s2), h2 = (0, a.useCallback)((e3) => ({ getBoundingClientRect: () => e3 }), []);
    return (0, a.useEffect)(() => {
      n2 && (i2.setReference(h2(n2)), o2());
    }, [n2, i2, o2, h2]), (0, a.useMemo)(() => ({ isMounted: p2, ref: i2.setFloating, style: { display: "flex", ...m2, ...u2 } }), [u2, p2, i2.setFloating, m2]);
  }
  var p = n(317), m = n(96610), h = n(72904);
  n(19338);
  let g = (e2) => {
    let { editor: t2, onMouseDown: n2, onMouseUp: r2, orientation: c2, children: d2 } = e2, { editor: u2 } = (0, p.l)(t2), g2 = (0, o.$)({ editor: u2 }), f2 = "row" === c2, x = (0, a.useRef)(false), [C, b] = (0, a.useState)(null), v = (0, a.useCallback)((e3) => {
      if (!g2) return;
      let t3 = h.J3.get(g2.block);
      x.current = false, b({ startPos: f2 ? e3.clientY : e3.clientX, originalHeight: t3.height, originalWidth: t3.width }), n2(), e3.preventDefault();
    }, [g2, f2, n2]), w = (0, a.useCallback)(() => {
      !x.current && u2 && g2 && (0, s.Nr)(u2, () => {
        (0, s.jl)(u2, g2.block, g2.blockPos, c2), f2 ? u2.commands.addRowAfter() : u2.commands.addColumnAfter();
      });
    }, [u2, f2, c2, g2]);
    return ((0, a.useEffect)(() => {
      if (!C || !u2 || !g2) return;
      let e3 = (e4) => {
        x.current = true;
        let t4 = (f2 ? e4.clientY : e4.clientX) - C.startPos, n3 = f2 ? s.PC : s.QV, l2 = h.J3.get(g2.block), r3 = f2 ? l2.height : l2.width, a2 = Math.max(1, (f2 ? C.originalHeight : C.originalWidth) + (0, s.Dr)(t4 / n3, 0.3)) - r3;
        0 !== a2 && (a2 > 0 ? (0, s.Nr)(u2, () => {
          (0, s.jl)(u2, g2.block, g2.blockPos, c2);
          for (let e5 = 0; e5 < a2; e5++) f2 ? u2.commands.addRowAfter() : u2.commands.addColumnAfter();
        }) : (0, s.Nr)(u2, () => {
          let e5 = Math.min(Math.abs(a2), f2 ? (0, s.RI)(u2, g2.blockPos) : (0, s.J0)(u2, g2.blockPos), r3 - 1);
          (0, s.jl)(u2, g2.block, g2.blockPos, c2);
          for (let t5 = 0; t5 < e5; t5++) f2 ? u2.commands.deleteRow() : u2.commands.deleteColumn();
        }));
      }, t3 = () => {
        b(null), r2();
      };
      return window.addEventListener("mousemove", e3), window.addEventListener("mouseup", t3), () => {
        window.removeEventListener("mousemove", e3), window.removeEventListener("mouseup", t3);
      };
    }, [C, u2, f2, c2, r2, g2]), null == u2 ? void 0 : u2.isEditable) ? (0, l.jsx)("button", { className: (0, m.cn)("tiptap-table-extend-row-column-button", f2 ? "tiptap-table-row-end-add-remove" : "tiptap-table-column-end-add-remove", C && "editing"), onClick: w, onMouseDown: v, type: "button", "aria-label": f2 ? "Add or remove rows" : "Add or remove columns", children: null != d2 ? d2 : (0, l.jsx)(i, { className: "tiptap-button-icon" }) }) : null;
  }, f = (e2) => {
    var t2, n2, i2;
    let { editor: s2, onMouseDown: c2, onMouseUp: d2 } = e2, { editor: m2 } = (0, p.l)(s2), h2 = (0, o.$)({ editor: m2 }), { columnButton: f2, rowButton: x } = (function(e3, t3, n3) {
      let l2 = u("row", t3, n3), r2 = u("column", e3, n3);
      return (0, a.useMemo)(() => ({ rowButton: l2, columnButton: r2 }), [l2, r2]);
    })(null != (t2 = null == h2 ? void 0 : h2.showAddOrRemoveColumnsButton) && t2, null != (n2 = null == h2 ? void 0 : h2.showAddOrRemoveRowsButton) && n2, null != (i2 = null == h2 ? void 0 : h2.referencePosTable) ? i2 : null), C = (0, a.useCallback)(() => {
      m2 && (m2.commands.freezeHandles(), null == c2 || c2());
    }, [m2, c2]), b = (0, a.useCallback)(() => {
      m2 && (m2.commands.unfreezeHandles(), null == d2 || d2());
    }, [m2, d2]);
    return h2 ? (0, l.jsxs)(r.XF, { root: h2.widgetContainer, children: [(0, l.jsx)("div", { ref: x.ref, style: x.style, children: (0, l.jsx)(g, { editor: m2, orientation: "row", block: h2.block, onMouseDown: C, onMouseUp: b }) }), (0, l.jsx)("div", { ref: f2.ref, style: f2.style, children: (0, l.jsx)(g, { editor: m2, orientation: "column", block: h2.block, onMouseDown: C, onMouseUp: b }) })] }) : null;
  };
}, 60450: (e, t, n) => {
  "use strict";
  n.d(t, { f: () => l });
  let l = (e2) => {
    let t2 = e2.split(".")[1];
    if (t2) {
      let e3 = JSON.parse(atob(t2.replace(/-/g, "+").replace(/_/g, "/")));
      return { name: e3.allowedDocumentNames[0], isReadOnlyAccess: e3.isReadOnlyAccess, isOwner: e3.isOwner, indicatorColor: e3.indicatorColor };
    }
    return { name: "", isReadOnlyAccess: false, isOwner: false, indicatorColor: "" };
  };
}, 60782: (e, t, n) => {
  "use strict";
  n.d(t, { k: () => E });
  var l = n(80263), r = n(95761), a = n(73231), i = n(27232), o = n(72862), s = n(1214), c = n(80866), d = n(93450), u = n(82524), p = n(52899);
  n(16071);
  var m = n(64888), h = n(53239);
  let g = (0, h.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5 4C4.44772 4 4 4.44772 4 5V19C4 19.5523 4.44772 20 5 20H5.58579L14.379 11.2068C14.9416 10.6444 15.7045 10.3284 16.5 10.3284C17.2955 10.3284 18.0584 10.6444 18.621 11.2068L20 12.5858V5C20 4.44772 19.5523 4 19 4H5ZM22 14.998V5C22 3.34315 20.6569 2 19 2H5C3.34315 2 2 3.34315 2 5V19C2 20.6569 3.34315 22 5 22H5.99781C5.99927 22 6.00073 22 6.00219 22H19C20.6569 22 22 20.6569 22 19V15.002C22 15.0007 22 14.9994 22 14.998ZM20 15.4142L17.207 12.6212C17.0195 12.4338 16.7651 12.3284 16.5 12.3284C16.2349 12.3284 15.9806 12.4337 15.7931 12.6211L8.41422 20H19C19.5523 20 20 19.5523 20 19V15.4142ZM9 8C8.44772 8 8 8.44772 8 9C8 9.55228 8.44772 10 9 10C9.55228 10 10 9.55228 10 9C10 8.44772 9.55228 8 9 8ZM6 9C6 7.34315 7.34315 6 9 6C10.6569 6 12 7.34315 12 9C12 10.6569 10.6569 12 9 12C7.34315 12 6 10.6569 6 9Z", fill: "currentColor" }) });
  });
  g.displayName = "ImageIcon";
  var f = n(7113), x = n(99637);
  let C = (0, h.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4 12C4 11.4477 4.44772 11 5 11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H5C4.44772 13 4 12.5523 4 12Z", fill: "currentColor" }) });
  });
  C.displayName = "MinusIcon";
  var b = n(77791), v = n(96610), w = n(8771);
  let y = { draft_an_outline: { title: "Draft an outline", subtext: "Draft an outline for your content", keywords: ["outline", "draft"], badge: r.eY, group: "Get Started" }, search_papers: { title: "Search papers", subtext: "Search for relevant papers for your content", keywords: ["search", "papers"], badge: r.Sh, group: "Get Started" }, review_document_with_ai: { title: "Review document with AI", subtext: "Review your document with AI assistance", keywords: ["review", "document", "AI"], badge: r.oJ, group: "Get Started", keepMenuOpen: true }, brainstorm: { title: "Brainstorm", subtext: "Brainstorm your idea", keywords: ["brainstorm", "idea"], badge: r.oJ, group: "Templates" }, generate_from_document: { title: "Generate from document", subtext: "Generate template from your document", keywords: ["generarte", "document"], badge: r.Xu, group: "Templates", hasSubmenu: true, subMenuItems: [{ onSelect: () => {
  }, name: "template_title", title: "Title", subtext: "Generate title from your document", keywords: ["generarte", "title"], badge: r.Xu, group: "Templates" }, { onSelect: () => {
  }, name: "template_abstract", title: "Abstract", subtext: "Generate abstract from your document", keywords: ["generarte", "abstract"], badge: r.Mu, group: "Templates" }, { onSelect: () => {
  }, name: "template_keywords", title: "Keywords", subtext: "Generate keywords from your document", keywords: ["generarte", "keywords"], badge: r.k5, group: "Templates" }, { onSelect: () => {
  }, name: "template_plain_language_summary", title: "Plain language summary", subtext: "Generate plain language summary from your document", keywords: ["generarte", "plain", "language", "summary"], badge: r.xn, group: "Templates" }, { onSelect: () => {
  }, name: "template_summary", title: "Summary", subtext: "Generate summary from your document", keywords: ["generarte", "summary"], badge: r.j2, group: "Templates" }, { onSelect: () => {
  }, name: "template_study_highlights", title: "Study highlights", subtext: "Generate study highlights from your document", keywords: ["generarte", "study", "highlight"], badge: r.b1, group: "Templates" }] }, more_templates: { title: "More templates", subtext: "Generate more template from your document", keywords: ["generarte", "email"], badge: r.Xu, group: "Templates", hasSubmenu: true, subMenuItems: [{ onSelect: () => {
  }, name: "template_email", title: "Email", subtext: "Generate email", keywords: ["generarte", "email"], badge: r.Rb, group: "Templates" }, { onSelect: () => {
  }, name: "template_cover_letter", title: "Cover letter", subtext: "Generate abstract from your cover letter", keywords: ["generarte", "cover", "letter"], badge: r.Rb, group: "Templates" }, { onSelect: () => {
  }, name: "template_enquiry_about_status", title: "Enquiry about status", subtext: "Generate enquiry", keywords: ["generarte", "enquiry", "status"], badge: r.Rb, group: "Templates" }, { onSelect: () => {
  }, name: "template_ask_for_an_extension", title: "Ask for an extension", subtext: "Generate as for extension", keywords: ["generarte", "ask", "extension"], badge: r.Rb, group: "Templates" }, { onSelect: () => {
  }, name: "template_resubmit_a_revision", title: "Resubmit a revision", subtext: "Generate revision resubmission", keywords: ["generarte", "revision", "resubmission"], badge: r.Rb, group: "Templates" }, { onSelect: () => {
  }, name: "template_withdraw_the_paper", title: "Withdraw the paper", subtext: "Generate withdrawal paper", keywords: ["generarte", "withdraw", "paper"], badge: r.Rb, group: "Templates" }] }, heading_1: { title: "Heading 1", subtext: "Top-level heading", keywords: ["h", "heading1", "h1"], badge: m.W, group: "Format" }, bullet_list: { title: "Bullet List", subtext: "List with unordered items", keywords: ["ul", "li", "list", "bulletlist", "bullet list"], badge: f.k, group: "Format" }, ordered_list: { title: "Numbered List", subtext: "List with ordered items", keywords: ["ol", "li", "list", "numberedlist", "numbered list"], badge: x.d, group: "Format" }, table: { title: "Table", subtext: "Insert a table", aliases: ["table", "insertTable"], badge: b.K, group: "Insert" }, image: { title: "Image", subtext: "Resizable image with caption", keywords: ["image", "imageUpload", "upload", "img", "picture", "media", "url"], badge: g, group: "Insert" }, divider: { title: "Separator", subtext: "Horizontal line to separate content", keywords: ["hr", "horizontalRule", "line", "separator"], badge: C, group: "Insert" } }, j = (e2) => {
    let { openRoute: t2, runSkill: n2 } = e2;
    return { draft_an_outline: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == n2 || n2("draft_an_outline");
    } }, search_papers: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == n2 || n2("search_papers");
    } }, review_document_with_ai: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == n2 || n2("review_document_with_ai");
    } }, brainstorm: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("brainstorm");
    } }, generate_from_document: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
    } }, template_title: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Title");
    } }, template_abstract: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Abstract");
    } }, template_keywords: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Keywords");
    } }, template_plain_language_summary: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Plain language summary");
    } }, template_summary: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Summary");
    } }, template_study_highlights: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Study highlights");
    } }, more_templates: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
    } }, template_email: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Email");
    } }, template_cover_letter: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Write a cover letter");
    } }, template_enquiry_about_status: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Enquire about status");
    } }, template_ask_for_an_extension: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Ask for an extension");
    } }, template_resubmit_a_revision: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Resubmit a revision");
    } }, template_withdraw_the_paper: { check: (e3) => (0, v.HR)("paragraph", e3), action: () => {
      null == t2 || t2("Withdraw the paper");
    } }, heading_1: { check: (e3) => (0, v.HR)("heading", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleHeading({ level: 1 }).run();
    } }, heading_2: { check: (e3) => (0, v.HR)("heading", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleHeading({ level: 2 }).run();
    } }, heading_3: { check: (e3) => (0, v.HR)("heading", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleHeading({ level: 3 }).run();
    } }, bullet_list: { check: (e3) => (0, v.HR)("bulletList", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleBulletList().run();
    } }, ordered_list: { check: (e3) => (0, v.HR)("orderedList", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleOrderedList().run();
    } }, task_list: { check: (e3) => (0, v.HR)("taskList", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleTaskList().run();
    } }, quote: { check: (e3) => (0, v.HR)("blockquote", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleBlockquote().run();
    } }, code_block: { check: (e3) => (0, v.HR)("codeBlock", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().toggleNode("codeBlock", "paragraph").run();
    } }, mention: { check: (e3) => (0, v.xU)(e3, ["mention", "mentionAdvanced"]), action: (e3) => {
      let { editor: t3 } = e3;
      return (function(e4) {
        let t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "@", n3 = arguments.length > 2 ? arguments[2] : void 0, l2 = arguments.length > 3 ? arguments[3] : void 0;
        if (!e4 || !e4.isEditable || !(function(e5, t5, n4) {
          if (!e5 || !e5.isEditable || (0, v.ee)(e5, ["image"])) return false;
          if (t5 || (0, v.u1)(n4)) {
            if ((0, v.u1)(n4) && n4 >= 0) return true;
            if (t5) return null !== (0, v.po)({ editor: e5, node: t5 });
          }
          return true;
        })(e4, n3, l2)) return false;
        try {
          let { $from: r2 } = e4.state.selection, a2 = r2.node();
          if (a2.isBlock && !a2.isTextblock) return (function(e5, t5, n4, l3) {
            if (null != n4 || (0, v.u1)(l3)) {
              let r4 = (0, v.po)({ editor: e5, node: n4 || void 0, nodePos: l3 || void 0 });
              if (!r4) return false;
              let a3 = "paragraph" === r4.node.type.name && 0 === r4.node.content.size, i2 = a3 ? r4.pos : r4.pos + r4.node.nodeSize, o2 = t5.length + 1, s2 = a3 ? r4.pos + o2 : r4.pos + r4.node.nodeSize + o2;
              return e5.chain().insertContentAt(a3 ? r4.pos : i2, { type: "paragraph", content: [{ type: "text", text: t5 }] }).focus(s2).run();
            }
            let { $from: r3 } = e5.state.selection;
            return e5.chain().insertContentAt(r3.after(), { type: "paragraph", content: [{ type: "text", text: t5 }] }).focus().run();
          })(e4, t4, n3, l2);
          return (function(e5, t5, n4, l3) {
            if (null != n4 || (0, v.u1)(l3)) {
              let r4 = (0, v.po)({ editor: e5, node: n4 || void 0, nodePos: l3 || void 0 });
              if (!r4) return false;
              let a4 = "paragraph" === r4.node.type.name && 0 === r4.node.content.size, i3 = a4 ? r4.pos : r4.pos + r4.node.nodeSize;
              e5.view.dispatch(e5.view.state.tr.scrollIntoView().insertText(t5, i3, i3));
              let o2 = t5.length + 1, s2 = a4 ? r4.pos + o2 : r4.pos + r4.node.nodeSize + o2;
              return e5.commands.focus(s2), true;
            }
            let { $from: r3 } = e5.state.selection, a3 = r3.node(), i2 = r3.parentOffset > 0 && " " !== a3.textContent[r3.parentOffset - 1];
            return e5.chain().insertContent({ type: "text", text: i2 ? " ".concat(t5) : t5 }).focus().run();
          })(e4, t4, n3, l2);
        } catch (e5) {
          return false;
        }
      })(t3);
    } }, emoji: { check: (e3) => (0, v.xU)(e3, ["emoji", "emojiPicker"]), action: (e3) => {
      let { editor: t3 } = e3;
      return (function(e4) {
        var t4;
        let n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ":", l2 = arguments.length > 2 ? arguments[2] : void 0, r2 = arguments.length > 3 ? arguments[3] : void 0;
        if (!e4 || !e4.isEditable || !(t4 = e4) || !t4.isEditable || (0, v.ee)(t4, ["image"])) return false;
        try {
          let { $from: t5 } = e4.state.selection, a2 = t5.node();
          if (a2.isBlock && !a2.isTextblock) {
            if (null != l2 || (0, v.u1)(r2)) {
              let t7 = (0, v.po)({ editor: e4, node: l2 || void 0, nodePos: r2 || void 0 });
              if (!t7) return false;
              let a3 = "paragraph" === t7.node.type.name && 0 === t7.node.content.size, i2 = t7.pos + t7.node.nodeSize;
              return e4.chain().insertContentAt(a3 ? t7.pos : i2, { type: "paragraph", content: [{ type: "text", text: n3 }] }).focus(a3 ? t7.pos + 2 : i2 + n3.length + 1).run();
            }
            let { $from: t6 } = e4.state.selection;
            return e4.chain().insertContentAt(t6.after(), { type: "paragraph", content: [{ type: "text", text: n3 }] }).focus().run();
          }
          return (function(e5, t6, n4, l3) {
            if (null != n4 || (0, v.u1)(l3)) {
              let r4 = (0, v.po)({ editor: e5, node: n4 || void 0, nodePos: l3 || void 0 });
              if (!r4) return false;
              let a4 = "paragraph" === r4.node.type.name && 0 === r4.node.content.size, i3 = r4.pos + r4.node.nodeSize;
              return e5.view.dispatch(e5.view.state.tr.scrollIntoView().insertText(t6, a4 ? r4.pos : i3, a4 ? r4.pos : i3)), e5.commands.focus(a4 ? r4.pos + 2 : i3 + t6.length + 1), true;
            }
            let { $from: r3 } = e5.state.selection, a3 = r3.node(), i2 = r3.parentOffset > 0 && " " !== a3.textContent[r3.parentOffset - 1];
            return e5.chain().insertContent({ type: "text", text: i2 ? " ".concat(t6) : t6 }).focus().run();
          })(e4, n3, l2, r2);
        } catch (e5) {
          return false;
        }
      })(t3);
    } }, divider: { check: (e3) => (0, v.HR)("horizontalRule", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().setHorizontalRule().run();
    } }, table: { check: (e3) => (0, v.HR)("table", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: false }).run();
    } }, image: { check: (e3) => (0, v.HR)("image", e3), action: (e3) => {
      let { editor: t3 } = e3;
      t3.chain().focus().insertContent({ type: "imageUpload" }).run();
    } } };
  };
  var I = n(48392), N = n(5422), k = n(11179), R = n(317);
  let E = (e2) => {
    let { config: t2, isIARevampEnabled: n2, ...r2 } = e2, { editor: a2 } = (0, R.l)(), { getSlashMenuItems: i2 } = (function(e3) {
      let { config: t3 } = e3, n3 = (0, w.s)(), l2 = null == n3 ? void 0 : n3.openRoute, r3 = null == n3 ? void 0 : n3.runSkill;
      return { getSlashMenuItems: (0, h.useCallback)((e4) => {
        let n4 = [], a3 = (null == t3 ? void 0 : t3.enabledItems) || Object.keys(y), i3 = (null == t3 ? void 0 : t3.showGroups) !== false, o2 = j({ openRoute: l2, runSkill: r3 });
        a3.forEach((l3) => {
          let r4 = o2[l3], a4 = y[l3];
          if (r4 && a4 && r4.check(e4)) {
            var s3, c3, d2;
            let e5 = { onSelect: (e6) => {
              let { editor: t4 } = e6;
              return r4.action({ editor: t4 });
            }, ...a4 };
            "hasSubmenu" in a4 && a4.hasSubmenu && "subMenuItems" in a4 && a4.subMenuItems && (e5.subMenuItems = null != (d2 = null == (c3 = a4.subMenuItems) ? void 0 : c3.map((e6) => {
              let t4 = o2[e6.name];
              return { ...e6, onSelect: t4 ? (e7) => {
                let { editor: n5 } = e7;
                return t4.action({ editor: n5 });
              } : () => {
              } };
            })) ? d2 : []), (null == t3 || null == (s3 = t3.itemGroups) ? void 0 : s3[l3]) ? e5.group = t3.itemGroups[l3] : i3 || (e5.group = ""), n4.push(e5);
          }
        }), (null == t3 ? void 0 : t3.customItems) && n4.push(...t3.customItems);
        if (!i3) return n4.map((e5) => ({ ...e5, group: "" }));
        let s2 = {};
        n4.forEach((e5) => {
          var t4;
          let n5 = e5.group || "";
          s2[n5] || (s2[n5] = []), null == (t4 = s2[n5]) || t4.push(e5);
        });
        let c2 = [];
        return Object.entries(s2).forEach((e5) => {
          let [, t4] = e5;
          c2.push(...t4);
        }), c2;
      }, [t3, l2, r3]), config: t3 };
    })({ config: t2 });
    return (0, l.jsx)(d.W, { char: "/", pluginKey: "slashDropdownMenu", decorationClass: "tiptap-slash-decoration", decorationContent: "Filter...", selector: "tiptap-slash-dropdown-menu", items: (e3) => {
      let { query: t3, editor: n3 } = e3;
      return (0, u.n)(i2(n3), t3);
    }, ...r2, children: (e3) => (0, l.jsx)(H, { ...e3, editor: a2, config: t2, isIARevampEnabled: n2 }) });
  }, S = { title: "Ask Paperpal", onSelect: () => void 0 }, M = (e2) => {
    let { editor: t2, onSelect: n2, statusStore: r2 } = e2, a2 = (0, h.useCallback)(() => {
      n2(S);
    }, [n2]);
    return (0, l.jsx)("div", { className: "max-w-[740px] mb-2", style: { width: (0, v.Qt)(t2) - 80 }, onPointerDown: (e3) => e3.stopPropagation(), children: (0, l.jsx)(p.U, { onClose: a2, statusStore: r2, surface: "slash_menu" }) });
  }, L = (e2) => {
    var t2;
    let { item: n2, isSelected: i2 } = e2, [c2, d2] = (0, h.useState)(false), u2 = (0, k.U)(c2, d2), p2 = n2.badge;
    return (0, l.jsx)("div", { ref: u2, children: (0, l.jsx)(s.W1, { open: c2, placement: "right", onOpenChange: d2, trigger: (0, l.jsx)(s.IU, { onMouseEnter: () => {
      d2(true);
    }, onMouseLeave: () => d2(false), render: (0, l.jsxs)(a.$n, { "data-style": "ghost", "data-active-state": i2 ? "on" : "off", type: "button", className: "w-full", id: "inline-".concat(n2.title), children: [p2 && (0, l.jsx)(p2, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: n2.title }), (0, l.jsx)(r.Vj, { className: "tiptap-button-icon-sub" })] }) }), children: (0, l.jsx)(s.rm, { onMouseLeave: () => d2(false), children: (0, l.jsx)(o.ex, { children: (0, l.jsx)(s.rX, { children: null == (t2 = n2.subMenuItems) ? void 0 : t2.map((e3) => {
      let t3 = e3.badge;
      return (0, l.jsx)(s.Dr, { tabIndex: -1, onClick: (t4) => {
        t4.preventDefault(), d2(false), e3.onSelect(e3);
      }, children: (0, l.jsxs)(a.$n, { id: "inline-".concat(e3.title), className: "w-full", type: "button", "data-style": "ghost", children: [t3 && (0, l.jsx)(t3, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text text-xs", children: e3.title })] }) }, e3.title);
    }) }) }) }) }) });
  }, A = (e2) => {
    let { item: t2, isSelected: n2, onSelect: r2 } = e2, i2 = (0, h.useRef)(null);
    (0, h.useEffect)(() => {
      let e3 = document.querySelector('[data-selector="tiptap-slash-dropdown-menu"]');
      if (!i2.current || !n2 || !e3) return;
      let t3 = (0, I.aI)(i2.current, e3);
      "top" === t3 ? i2.current.scrollIntoView(true) : "bottom" === t3 && i2.current.scrollIntoView(false);
    }, [n2]);
    let o2 = t2.badge;
    return t2.hasSubmenu ? (0, l.jsx)(L, { item: t2, isSelected: n2 }) : (0, l.jsxs)(a.$n, { ref: i2, "data-style": "ghost", id: "inline-".concat(t2.title), "data-active-state": n2 ? "on" : "off", onClick: r2, className: "w-full", children: [o2 && (0, l.jsx)(o2, { className: "tiptap-button-icon" }), (0, l.jsx)("div", { className: "tiptap-button-text", children: t2.title })] });
  }, H = (e2) => {
    let { items: t2, selectedIndex: n2, onSelect: r2, editor: o2, config: s2, isIARevampEnabled: d2 } = e2, u2 = (0, h.useMemo)(() => {
      let e3 = [], o3 = (null == s2 ? void 0 : s2.showGroups) !== false, u3 = d2 ? t2.filter((e4) => "Templates" !== e4.group) : t2;
      if (!o3) return u3.forEach((t3, a2) => {
        e3.push((0, l.jsx)(A, { item: t3, isSelected: a2 === n2, onSelect: () => r2(t3) }, "item-".concat(a2, "-").concat(t3.title)));
      }), e3;
      let p3 = {};
      return u3.forEach((e4, t3) => {
        var n3, l2;
        let r3 = e4.group || "";
        p3[r3] || (p3[r3] = { items: [], indices: [] }), null == (n3 = p3[r3]) || n3.items.push(e4), null == (l2 = p3[r3]) || l2.indices.push(t3);
      }), Object.entries(p3).forEach((t3, o4) => {
        let [s3, d3] = t3;
        o4 > 0 && e3.push((0, l.jsx)(c.w, { orientation: "horizontal" }, "separator-".concat(o4)));
        let u4 = d3.items.map((e4, t4) => {
          let a2 = d3.indices[t4];
          return (0, l.jsx)(A, { item: e4, isSelected: a2 === n2, onSelect: () => r2(e4) }, "item-".concat(a2, "-").concat(e4.title));
        });
        "Templates" === s3 ? e3.push((0, l.jsxs)("div", { children: [(0, l.jsx)(i.kF, { children: s3 }), (0, l.jsx)(l.Fragment, { children: u4 })] }, "group-".concat(o4, "-").concat(s3))) : s3 ? e3.push((0, l.jsxs)(i.Vt, { children: [(0, l.jsx)(i.kF, { children: s3 }), (0, l.jsx)(a.e2, { children: u4 })] }, "group-".concat(o4, "-").concat(s3))) : e3.push(...u4);
      }), e3;
    }, [t2, n2, r2, null == s2 ? void 0 : s2.showGroups, d2]), p2 = (null == s2 ? void 0 : s2.showWritingInput) !== false, m2 = (0, N.zV)(), { hasText: g2, isFileAttached: f2 } = (0, N.uA)(m2);
    return u2.length || p2 ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(M, { editor: o2, onSelect: r2, statusStore: m2 }), !(p2 && (g2 || f2)) && u2.length > 0 && (0, l.jsx)(i.Zp, { className: "max-w-[20rem]", style: { maxHeight: "var(--suggestion-menu-max-height)" }, children: (0, l.jsx)(i.bw, { className: "tiptap-slash-card-body", children: u2 }) })] }) : null;
  };
}, 62577: (e, t, n) => {
  "use strict";
  n.d(t, { FG: () => u, PJ: () => c });
  var l = n(39168), r = n(1241), a = n(317), i = n(30131), o = n(53239), s = n(34556);
  let c = "mod+d";
  function d(e2) {
    if (!e2 || !e2.isEditable) return false;
    try {
      let { state: t2 } = e2, { selection: n2 } = t2;
      if (n2 instanceof i.nh) return !!n2.node;
      return !!n2.$anchor.node(1);
    } catch (e3) {
      return false;
    }
  }
  function u(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, onDuplicated: u2 } = e2 || {}, { editor: p } = (0, a.l)(t2), m = (0, r.D)(), [h, g] = (0, o.useState)(true), f = d(p);
    (0, o.useEffect)(() => {
      if (!p) return;
      let e3 = () => {
        g((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && (!n3 || !!t3.isActive("code") || d(t3));
        })({ editor: p, hideWhenUnavailable: n2 }));
      };
      return e3(), p.on("selectionUpdate", e3), () => {
        p.off("selectionUpdate", e3);
      };
    }, [p, n2]);
    let x = (0, o.useCallback)(() => {
      if (!p) return false;
      let e3 = (function(e4) {
        if (!e4 || !e4.isEditable) return false;
        try {
          let { state: t3 } = e4, { selection: n3 } = t3, l2 = e4.chain().focus();
          if (n3 instanceof i.nh) {
            let e5 = n3.node, t4 = n3.to;
            return l2.insertContentAt(t4, e5.toJSON()).run(), true;
          }
          let r2 = n3.$anchor;
          for (let e5 = 1; e5 <= r2.depth; e5++) {
            let n4 = r2.node(e5);
            if ("doc" === n4.type.name || !n4.type.spec.group) continue;
            let a2 = r2.start(e5), i2 = Math.min(a2 + n4.nodeSize, t3.doc.content.size);
            return l2.insertContentAt(i2, n4.toJSON()).run(), true;
          }
          return false;
        } catch (e5) {
          return false;
        }
      })(p);
      return e3 && (null == u2 || u2()), e3;
    }, [p, u2]);
    return (0, s.vC)(c, (e3) => {
      e3.preventDefault(), x();
    }, { enabled: h && f, enableOnContentEditable: !m, enableOnFormTags: true }), { isVisible: h, handleDuplicate: x, canDuplicate: f, label: "Duplicate node", shortcutKeys: c, Icon: l.T };
  }
}, 62817: (e, t, n) => {
  "use strict";
  n.d(t, { o: () => o });
  var l = n(78773), r = n(79671), a = n(53239), i = n(78370);
  let o = () => {
    let { webApiClient: e2 } = (0, i.p)(), t2 = async (t3) => {
      var n3;
      let l2 = await e2.post("/api/v2/citation/csl", t3);
      return null != (n3 = r.mf.parse(l2)) ? n3 : {};
    }, n2 = (0, l.useMutation)({ mutationKey: ["get-citations-csl-response"], mutationFn: t2, onError: (e3) => {
      console.error("Error in getting citation csl response", e3);
    } });
    return { getCitationsCslResponse: (0, a.useCallback)(async (e3) => {
      let t3 = await n2.mutateAsync(e3);
      return null != t3 ? t3 : {};
    }, [n2]) };
  };
}, 63159: (e, t, n) => {
  "use strict";
  n.d(t, { Ji: () => c, VF: () => d, XY: () => u, y6: () => p });
  var l = n(54078), r = n(1241), a = n(317), i = n(96610), o = n(53239), s = n(34556);
  let c = "mod+shift+t", d = [{ label: "Default text", value: "#0e0e11", border: "#ffffff00" }, { label: "Gray text", value: "#787673", border: "#54473126" }, { label: "Brown text", value: "#7c5243", border: "#b8948259" }, { label: "Orange text", value: "#c45e08", border: "#c4824845" }, { label: "Yellow text", value: "#b8892e", border: "#dcb95063" }, { label: "Green text", value: "#3e7c52", border: "#82c49845" }, { label: "Blue text", value: "#317fa0", border: "#5aa8c845" }, { label: "Purple text", value: "#8a6aab", border: "#a894d245" }, { label: "Pink text", value: "#b84e7e", border: "#dc94b845" }, { label: "Red text", value: "#c45252", border: "#f0a8a066" }];
  function u(e2) {
    if (!e2 || !e2.isEditable || !(0, i.qi)("textStyle", e2) || (0, i.ee)(e2, ["image"])) return false;
    try {
      return e2.can().setMark("textStyle", { color: "currentColor" });
    } catch (e3) {
      return false;
    }
  }
  function p(e2) {
    let { editor: t2, label: n2, textColor: d2, hideWhenUnavailable: p2 = false, onApplied: m } = e2, { editor: h } = (0, a.l)(t2), g = (0, r.D)(), [f, x] = (0, o.useState)(true), C = u(h), b = !!h && !!h.isEditable && h.isActive("textStyle", { color: d2 });
    (0, o.useEffect)(() => {
      if (!h) return;
      let e3 = () => {
        x((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, i.qi)("textStyle", t3) && (!n3 || !!t3.isActive("code") || u(t3));
        })({ editor: h, hideWhenUnavailable: p2 }));
      };
      return e3(), h.on("selectionUpdate", e3), () => {
        h.off("selectionUpdate", e3);
      };
    }, [h, p2]);
    let v = (0, o.useCallback)(() => {
      if (!h || !C) return false;
      if (h.state.storedMarks) {
        let e3 = h.schema.marks.textStyle;
        e3 && h.view.dispatch(h.state.tr.removeStoredMark(e3));
      }
      setTimeout(() => {
        (0, i.So)(h);
        let e3 = h.chain().focus().toggleMark("textStyle", { color: d2 }).run();
        return e3 && (null == m || m({ color: d2, label: n2 })), e3;
      }, 0);
    }, [h, C, d2, m, n2]);
    return (0, s.vC)(c, (e3) => {
      e3.preventDefault(), v();
    }, { enabled: f && C, enableOnContentEditable: !g, enableOnFormTags: true }), { isVisible: f, isActive: b, handleColorText: v, canColorText: C, label: n2 || "Color text to ".concat(d2), shortcutKeys: c, Icon: l.j };
  }
}, 63636: (e, t, n) => {
  "use strict";
  n.d(t, { Hb: () => x, VK: () => b });
  var l = n(80263), r = n(78773), a = n(30689), i = n(13238), o = n(99828), s = n(44003), c = n(70316), d = n(60450), u = n(53239), p = n(40403), m = n(39231), h = n(90448), g = n(458);
  let f = (0, u.createContext)({ provider: null, isSynced: false, ydoc: new m.JA() });
  f.Consumer;
  let x = () => {
    let e2 = (0, u.useContext)(f);
    if (!e2) throw Error("useCollab must be used within an CollabProvider");
    return e2;
  }, C = (e2) => {
    let { collabToken: t2, documentId: n2, shouldRunOnPersistence: l2, shouldClearTextOnLoad: f2 = false, indexedDBName: x2 } = e2, C2 = (0, u.useRef)(false), b2 = (0, u.useRef)(0), v = (0, u.useRef)(false), w = (0, u.useRef)(false), y = (0, r.useQueryClient)(), j = (0, o.L)(), [I, N] = (0, u.useState)(null), [k, R] = (0, u.useState)(false), { editorType: E } = (0, h.A1)(), S = (0, u.useMemo)(() => new m.JA(), []), { loggedInUserName: M, user: { id: L } } = (0, g.Jd)(), A = (0, u.useMemo)(() => {
      let e3 = E === a.zR.AiDetectionEditor ? "https://collab-report-editor.paperpal.com" : "https://collaboration.paperpal.com";
      return (0, c.E6)() && (e3 = e3.replace(/^https:\/\//, "wss://")), e3;
    }, [E]);
    return (0, u.useEffect)(() => {
      if (!t2 || l2) return;
      let e3 = E === a.zR.DraftEditor || E === a.zR.NotesEditor, r2 = new i.d3({ baseUrl: "".concat(A, "?shard=").concat((0, d.f)(t2).name), name: (0, d.f)(t2).name, token: t2, document: S, user: e3 ? M : void 0, onSynced: () => {
        R(true);
      }, onConnect: () => {
        j.endPerformanceTracking({ featureName: s.SD.TIPTAP, operationType: s.S5.CONNECTION, detail: { documentId: n2 } });
      }, onAuthenticationFailed: () => {
        console.error("TipTap Authentication Error: Failed to authenticate with collab server");
      }, onDisconnect: (e4) => {
        var t3, n3;
        j.startPerformanceTracking({ featureName: s.SD.TIPTAP, operationType: s.S5.CONNECTION }), (null == e4 || null == (n3 = e4.event) || null == (t3 = n3.reason) ? void 0 : t3.includes("JWT verification failed")) && (console.error("TipTap JWT verification failed: Failed to verify collab token"), C2.current || (C2.current = true, y.invalidateQueries(["tip-tap-editor-token"])));
      } });
      return N(r2), () => {
        S.destroy(), r2.destroy();
      };
    }, [t2, M, l2, S]), (0, u.useEffect)(() => {
      if (l2) {
        if (w.current) return;
        w.current = true;
        let e3 = x2 || "collaborative-editor-with-indexed-db", t3 = null;
        return (async () => {
          try {
            f2 && await new Promise((t4, n3) => {
              let l3 = indexedDB.deleteDatabase(e3);
              l3.onsuccess = () => t4(true), l3.onerror = () => n3(l3.error);
            });
          } catch (e4) {
            console.error("Collaborative editor error: failed to clear IndexedDB:", JSON.stringify(e4));
          }
          (t3 = new p.nS(e3, S)).on("synced", () => {
            R(true);
          }), N(t3);
        })(), () => {
          t3 && (S.destroy(), t3.destroy());
        };
      }
    }, [l2, f2, x2, S]), (0, u.useEffect)(() => {
      var e3;
      if (I && !v.current && (null == (e3 = I.configuration) ? void 0 : e3.websocketProvider)) {
        let e4 = setTimeout(() => {
          try {
            I.configuration.websocketProvider.status !== i.UK.Connected ? console.error("TipTap Connection Warning: User not connected to collaboration server after 10 seconds", JSON.stringify({ status: I.configuration.websocketProvider.status, synced: I.synced, unsyncedChanges: I.unsyncedChanges })) : console.log("TipTap Connection: Successfully connected to collaboration server"), v.current = true;
          } catch (e5) {
            console.error("Error in TipTap connection check:", e5);
          }
        }, 1e4);
        return () => clearTimeout(e4);
      }
    }, [I]), (0, u.useEffect)(() => {
      if (!(b2.current >= 3) && I && !k) {
        b2.current += 1;
        let e3 = setTimeout(() => {
          k || console.error("TipTap Sync Warning: Document not synced with collaboration server after 10 seconds", JSON.stringify({ status: I.connect, synced: I.synced, unsyncedChanges: I.unsyncedChanges, userId: L, userName: M }));
        }, 15e3);
        return () => clearTimeout(e3);
      }
    }, [I, k, L, M]), { provider: I, ydoc: S, isSynced: k };
  };
  function b(e2) {
    let { children: t2, documentId: n2, collabToken: r2, shouldRunOnPersistence: a2 = false, shouldClearTextOnLoad: i2 = false, indexedDBName: o2 } = e2, { provider: s2, ydoc: c2, isSynced: d2 } = C({ collabToken: r2, documentId: n2, shouldRunOnPersistence: a2, shouldClearTextOnLoad: i2, indexedDBName: o2 }), p2 = (0, u.useMemo)(() => ({ ydoc: c2, provider: s2, isSynced: d2, shouldRunOnPersistence: a2 }), [d2, a2, s2, c2]);
    return (0, l.jsx)(f.Provider, { value: p2, children: t2 });
  }
}, 64482: (e, t, n) => {
  "use strict";
  n.d(t, { m: () => m, v: () => p });
  var l = n(80263), r = n(11546), a = n(73231), i = n(33624), o = n(12762), s = n(317), c = n(96610), d = n(53239), u = n(95761);
  function p(e2) {
    let { shortcutKeys: t2 = o.Ge } = e2;
    return (0, l.jsx)(r.E, { children: (0, c.wi)({ shortcutKeys: t2 }) });
  }
  let m = (0, d.forwardRef)(function(e2, t2) {
    let { editor: n2, hideWhenUnavailable: r2 = false, onAiAsked: c2, showShortcut: m2 = false, onClick: h, children: g, ...f } = e2, { editor: x } = (0, s.l)(n2), { isVisible: C, canAiAsk: b, handleAiAsk: v, label: w, shortcutKeys: y } = (0, o.FT)({ editor: x, hideWhenUnavailable: r2, onAiAsked: c2 }), j = (0, d.useCallback)((e3) => {
      null == h || h(e3), e3.defaultPrevented || v();
    }, [v, h]);
    return C && b ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", disabled: !b, "data-disabled": !b, role: "button", tabIndex: -1, "aria-label": w, tooltip: (0, l.jsx)(i.U, { label: "AI", shortcutKeys: y }), onClick: j, "data-test-id": "paperpal-ai-button", ...f, ref: t2, children: null != g ? g : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(u.Tl, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "hidden lg:inline xl:hidden", children: "AI" }), (0, l.jsx)("span", { className: "hidden xl:inline", children: "Paperpal AI" }), m2 && (0, l.jsx)(p, { shortcutKeys: y })] }) }) : null;
  });
}, 64840: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => m });
  var l = n(80263), r = n(73231), a = n(27232), i = n(91034), o = n(93776), s = n(317), c = n(79002), d = n(53239);
  let u = [{ label: "Sans Serif", options: [{ label: "Inter", value: "" }, { label: "Arial", value: "Arial" }, { label: "Helvetica", value: "Helvetica" }] }, { label: "Serif", options: [{ label: "Times New Roman", value: "Times" }, { label: "Garamond", value: "Garamond" }, { label: "Georgia", value: "Georgia" }] }, { label: "Monospace", options: [{ label: "Courier", value: "Courier" }, { label: "Courier New", value: "Courier New" }] }], p = u.flatMap((e2) => [e2.options]).flat(), m = (0, d.forwardRef)((e2, t2) => {
    let { editor: n2, hideWhenUnavailable: m2 = false, blockTypes: h, onOpenChange: g, children: f, alwaysVisible: x = false, ...C } = e2, { editor: b } = (0, s.l)(n2), v = (0, c.er)({ editor: b, selector: (e3) => {
      var t3, n3;
      return { currentFont: (null == (n3 = e3.editor) || null == (t3 = n3.getAttributes("textStyle")) ? void 0 : t3.fontFamily) || void 0 };
    } }), w = (0, d.useMemo)(() => p.find((e3) => e3.value === (null == v ? void 0 : v.currentFont)), [null == v ? void 0 : v.currentFont]), y = (null == w ? void 0 : w.label.split(" ")[0]) || "Inter", { isVisible: j, canToggle: I, isOpen: N, handleOpenChange: k, label: R, Icon: E } = (0, o.O_)({ editor: b, hideWhenUnavailable: m2, blockTypes: h, onOpenChange: g }), S = (0, d.useCallback)((e3) => {
      if (b) return e3 && 0 !== e3.length ? b.chain().focus().setFontFamily(e3).run() : b.chain().focus().unsetFontFamily().run();
    }, [b]), M = (0, d.useCallback)((e3) => () => {
      S(e3), k(false);
    }, [k, S]);
    return j || x ? (0, l.jsxs)(i.rI, { open: N, onOpenChange: k, children: [(0, l.jsx)(i.ty, { asChild: true, children: (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", disabled: !I, "data-disabled": !I, role: "button", tabIndex: -1, "aria-label": R, tooltip: "Font", ...C, ref: t2, children: null != f ? f : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-button-text", children: y }), (0, l.jsx)(E, { className: "tiptap-button-dropdown-small" })] }) }) }), (0, l.jsx)(i.SQ, { align: "start", children: (0, l.jsx)(a.Zp, { children: (0, l.jsx)(a.bw, { children: (0, l.jsx)(a.Vt, { children: (0, l.jsx)(r.e2, { children: u.map((e3) => (0, l.jsxs)("div", { className: "mt-2.5 first:mt-0 gap-0.5 flex flex-col w-full", children: [(0, l.jsx)(a.kF, { children: e3.label }), (0, l.jsx)(r.e2, { children: e3.options.map((e4) => (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(r.$n, { onClick: M(e4.value), type: "button", "data-style": "ghost", role: "button", tabIndex: -1, "aria-label": e4.label, className: "!justify-start", children: (0, l.jsx)("span", { style: { fontFamily: e4.value }, children: e4.label }) }, "".concat(e4.label, "_").concat(e4.value)) }, e4.value)) })] }, e3.label)) }) }) }) }) })] }) : null;
  });
  m.displayName = "FontFamilyPicker";
}, 64888: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M5 6C5 5.44772 4.55228 5 4 5C3.44772 5 3 5.44772 3 6V18C3 18.5523 3.44772 19 4 19C4.55228 19 5 18.5523 5 18V13H11V18C11 18.5523 11.4477 19 12 19C12.5523 19 13 18.5523 13 18V6C13 5.44772 12.5523 5 12 5C11.4477 5 11 5.44772 11 6V11H5V6Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M21.0001 10C21.0001 9.63121 20.7971 9.29235 20.472 9.11833C20.1468 8.94431 19.7523 8.96338 19.4454 9.16795L16.4454 11.168C15.9859 11.4743 15.8617 12.0952 16.1681 12.5547C16.4744 13.0142 17.0953 13.1384 17.5548 12.8321L19.0001 11.8685V18C19.0001 18.5523 19.4478 19 20.0001 19C20.5524 19 21.0001 18.5523 21.0001 18V10Z", fill: "currentColor" })] });
  });
  r.displayName = "HeadingOneIcon";
}, 65781: () => {
}, 65977: (e, t, n) => {
  "use strict";
  n.d(t, { E: () => r });
  var l = n(80263);
  let r = (e2) => {
    let { height: t2 = 30, width: n2 = 22 } = e2;
    return (0, l.jsxs)("svg", { width: n2, height: t2, viewBox: "0 0 22 30", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, l.jsx)("path", { opacity: "0.1", d: "M10.9586 29.9999C15.5931 29.9999 19.3501 29.7182 19.3501 29.3706C19.3501 29.023 15.5931 28.7412 10.9586 28.7412C6.32404 28.7412 2.56702 29.023 2.56702 29.3706C2.56702 29.7182 6.32404 29.9999 10.9586 29.9999Z", fill: "#0060FF" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2.56979 0H10.9613L21.0312 10.0699V25.1747C21.0312 26.1016 20.2798 26.853 19.3529 26.853H2.56979C1.64288 26.853 0.891479 26.1016 0.891479 25.1747V1.67831C0.891479 0.751405 1.64288 0 2.56979 0Z", fill: "#0060FF" }), (0, l.jsxs)("g", { opacity: "0.1", children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2.56979 0H10.9613V26.853H2.56979C1.64288 26.853 0.891479 26.1016 0.891479 25.1747V1.67831C0.891479 0.751405 1.64288 0 2.56979 0Z", fill: "url(#paint0_linear_2493_5982)" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10.9606 0L21.0304 10.0699L10.9606 12.5873V0Z", fill: "url(#paint1_linear_2493_5982)" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2.56979 0H10.9613L0.891479 10.0699V1.67831C0.891479 0.751406 1.64288 0 2.56979 0Z", fill: "url(#paint2_linear_2493_5982)" })] }), (0, l.jsx)("path", { opacity: "0.35", fillRule: "evenodd", clipRule: "evenodd", d: "M10.9606 0L21.0304 10.0699H12.6389C11.712 10.0699 10.9606 9.31846 10.9606 8.39156V0Z", fill: "white" }), (0, l.jsx)("path", { d: "M4.47834 16.7779C4.92552 16.3654 5.65056 16.3654 6.09775 16.7779C8.81266 19.2825 13.2144 19.2825 15.9293 16.7779C16.3765 16.3654 17.1015 16.3654 17.5487 16.7779C17.9959 17.1905 17.9959 17.8593 17.5487 18.2719C13.9394 21.6016 8.08762 21.6016 4.47834 18.2719C4.03115 17.8593 4.03115 17.1905 4.47834 16.7779Z", fill: "white" }), (0, l.jsxs)("defs", { children: [(0, l.jsxs)("linearGradient", { id: "paint0_linear_2493_5982", x1: "5.92641", y1: "13.4265", x2: "10.4278", y2: "25.4305", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { offset: "0.00084", stopOpacity: "0" }), (0, l.jsx)("stop", { offset: "1" })] }), (0, l.jsxs)("linearGradient", { id: "paint1_linear_2493_5982", x1: "10.9606", y1: "12.5873", x2: "21.0304", y2: "12.5873", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { offset: "0.00084", stopOpacity: "0" }), (0, l.jsx)("stop", { offset: "1" })] }), (0, l.jsxs)("linearGradient", { id: "paint2_linear_2493_5982", x1: "0.891479", y1: "0", x2: "10.9613", y2: "0", gradientUnits: "userSpaceOnUse", children: [(0, l.jsx)("stop", { offset: "0.00084", stopOpacity: "0" }), (0, l.jsx)("stop", { offset: "1" })] })] })] });
  };
}, 67271: () => {
}, 67499: (e, t, n) => {
  "use strict";
  n.d(t, { BJ: () => p, wM: () => c });
  var l = n(99709), r = n(1241), a = n(317), i = n(30131), o = n(53239), s = n(34556);
  let c = "backspace";
  function d(e2) {
    if (!e2 || !e2.isEditable) return false;
    let { state: t2 } = e2, { selection: n2 } = t2;
    if (n2 instanceof i.nh) return true;
    let l2 = n2.$anchor;
    for (let e3 = l2.depth; e3 > 0; e3--) {
      let n3 = l2.node(e3), r2 = l2.before(e3);
      if (t2.tr.delete(r2, r2 + n3.nodeSize).doc !== t2.doc) return true;
    }
    return false;
  }
  function u(e2, t2, n2) {
    let l2 = e2.chain().focus();
    return !!l2.deleteRange({ from: t2, to: t2 + n2 }).run() || l2.setNodeSelection(t2).deleteSelection().run();
  }
  function p(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, onDeleted: p2 } = e2 || {}, { editor: m } = (0, a.l)(t2), h = (0, r.D)(), [g, f] = (0, o.useState)(true), x = d(m);
    (0, o.useEffect)(() => {
      if (!m) return;
      let e3 = () => {
        f((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && (!n3 || !!t3.isActive("code") || d(t3));
        })({ editor: m, hideWhenUnavailable: n2 }));
      };
      return e3(), m.on("selectionUpdate", e3), () => {
        m.off("selectionUpdate", e3);
      };
    }, [m, n2]);
    let C = (0, o.useCallback)(() => {
      if (!m) return false;
      let e3 = (function(e4) {
        if (!e4 || !e4.isEditable) return false;
        try {
          let { state: t3 } = e4, { selection: n3 } = t3;
          if (n3 instanceof i.nh) {
            let t4 = n3.from, l3 = n3.node;
            if (!l3) return false;
            return u(e4, t4, l3.nodeSize);
          }
          let l2 = n3.$from;
          for (let t4 = l2.depth; t4 > 0; t4--) {
            let l3 = n3.$from.node(t4), r2 = n3.$from.before(t4);
            if (l3 && l3.isBlock && "tableRow" !== l3.type.name && "tableHeader" !== l3.type.name && "tableCell" !== l3.type.name) return u(e4, r2, l3.nodeSize);
          }
          return false;
        } catch (e5) {
          return false;
        }
      })(m);
      return e3 && (null == p2 || p2()), e3;
    }, [m, p2]);
    return (0, s.vC)(c, (e3) => {
      e3.preventDefault(), C();
    }, { enabled: g && x, enableOnContentEditable: !h, enableOnFormTags: true }), { isVisible: g, handleDeleteNode: C, canDeleteNode: x, label: "Delete", shortcutKeys: c, Icon: l.u };
  }
}, 69859: () => {
}, 70289: () => {
}, 70569: () => {
}, 70690: (e, t, n) => {
  "use strict";
  n.d(t, { AM: () => i, Wv: () => o, hl: () => s });
  var l = n(80263), r = n(15761);
  n(40243);
  var a = n(96610);
  function i(e2) {
    let { ...t2 } = e2;
    return (0, l.jsx)(r.bL, { ...t2 });
  }
  function o(e2) {
    let { ...t2 } = e2;
    return (0, l.jsx)(r.l9, { ...t2 });
  }
  function s(e2) {
    let { className: t2, align: n2 = "center", sideOffset: i2 = 4, ...o2 } = e2;
    return (0, l.jsx)(r.ZL, { children: (0, l.jsx)(r.UC, { align: n2, sideOffset: i2, className: (0, a.cn)("tiptap-popover", t2), ...o2 }) });
  }
}, 71006: (e, t, n) => {
  "use strict";
  n.d(t, { g: () => i });
  var l = n(53239), r = n(20866), a = n(14858);
  function i() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { enabled: t2 = true, onSuccess: n2, onError: i2 } = e2, { collections: o, isCollectionsLoading: s, createCollection: c, isCreatingCollection: d } = (0, a.l)(t2), { mutateAsync: u } = (0, r.z)();
    return { collections: o, isCollectionsLoading: s, createCollection: c, isCreatingCollection: d, onCollectionSelect: (0, l.useCallback)(async (e3, t3) => {
      try {
        await u((0, r.w)(e3.libraryId, [e3.id], t3)), null == n2 || n2(e3, t3);
      } catch (n3) {
        null == i2 || i2(n3, e3, t3);
      }
    }, [u, n2, i2]) };
  }
}, 71826: (e, t, n) => {
  "use strict";
  n.d(t, { u: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M11 11.5858L9.70711 10.2929C9.31658 9.90237 8.68342 9.90237 8.29289 10.2929C7.90237 10.6834 7.90237 11.3166 8.29289 11.7071L11.2929 14.7071C11.6834 15.0976 12.3166 15.0976 12.7071 14.7071L15.7071 11.7071C16.0976 11.3166 16.0976 10.6834 15.7071 10.2929C15.3166 9.90237 14.6834 9.90237 14.2929 10.2929L13 11.5858V4C13 3.44771 12.5523 3 12 3C11.4477 3 11 3.44771 11 4V11.5858Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M2 18C2 17.4477 2.44772 17 3 17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H3C2.44772 19 2 18.5523 2 18Z", fill: "currentColor" })] });
  });
  r.displayName = "AlignBottomIcon";
}, 71827: () => {
}, 71835: (e, t, n) => {
  "use strict";
  n.d(t, { o: () => y });
  var l = n(80263), r = n(94837), a = n(74046), i = n(73231), o = n(62817), s = n(33802), c = n(53239);
  let d = () => {
    let { getCitationsCslResponse: e2 } = (0, o.o)();
    return { migrateCitations: (0, c.useCallback)(async (t2, n2) => {
      let l2 = [], { state: r2 } = t2.view;
      if (r2.doc.descendants((e3) => {
        "paperpal-inline-citation" === e3.type.name && e3.attrs.id && !l2.includes(e3.attrs.id) && l2.push(e3.attrs.id);
      }), 0 === l2.length) {
        n2 && n2(false);
        return;
      }
      try {
        let a2 = await e2({ dysonIds: l2 });
        if (a2) {
          let e3 = r2.tr;
          r2.doc.descendants((t3, n3) => {
            if (t3.type.name === s.A.PAPERPAL_INLINE_CITATION && t3.attrs.id) {
              let l3 = a2[t3.attrs.id];
              if (l3) {
                let a3 = r2.schema.nodes[s.A.PAPERPAL_CITATION];
                if (a3) {
                  let r3 = a3.create({ id: t3.attrs.id, label: t3.attrs.label, citations: l3 });
                  e3.replaceWith(n3, n3 + t3.nodeSize, r3);
                }
              }
            }
          }), e3.setMeta("addToHistory", false), t2.commands.setContent(e3.doc.toJSON()), n2 && n2(false);
        }
      } catch (e3) {
        n2 && n2(false), console.error("Citation migration fetch failed:", e3);
      }
    }, [e2]) };
  };
  var u = n(317);
  let p = (e2) => {
    try {
      let t2 = new Date(e2), n2 = /* @__PURE__ */ new Date(), l2 = /* @__PURE__ */ new Date();
      l2.setDate(n2.getDate() - 1);
      let r2 = t2.getHours(), a2 = String(t2.getMinutes()).padStart(2, "0"), i2 = r2 >= 12 ? "PM" : "AM";
      r2 %= 12, r2 = r2 || 12;
      let o2 = String(r2).padStart(2, "0");
      if (t2.toDateString() === n2.toDateString()) return "Today   \u2022   ".concat(o2, ":").concat(a2, " ").concat(i2);
      if (t2.toDateString() === l2.toDateString()) return "Yesterday   \u2022   ".concat(o2, ":").concat(a2, " ").concat(i2);
      let s2 = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][t2.getMonth()], c2 = t2.getDate(), d2 = t2.getFullYear();
      return "".concat(s2, " ").concat(c2, ", ").concat(d2, " ", "  \u2022  ", " ").concat(o2, ":").concat(a2, " ").concat(i2);
    } catch (e3) {
      return "Invalid date";
    }
  };
  var m = n(7544), h = n(2028), g = n(55367), f = n(79002), x = n(11757), C = n(95761), b = n(96610);
  let v = (e2) => {
    let { title: t2, date: n2, isActive: r2, onClick: a2 } = e2, i2 = (0, b.cn)("md:p-4 px-2 py-1 font-medium md:mb-2 mb-1 md:text-sm text-xs md:rounded-xl rounded bg-transparent w-full border-0 cursor-pointer text-gray-12 hover:bg-blue-2 flex text-left flex-col md:gap-2 gap-1", r2 ? "bg-blue-2 text-blue-10" : "bg-transparent"), o2 = (0, b.cn)("md:text-sm text-xs", r2 ? "text-blue-10" : "text-gray-11");
    return (0, l.jsxs)("button", { "aria-label": t2, onClick: a2, className: i2, children: [t2, (0, l.jsx)("span", { className: o2, children: p(n2) })] });
  }, w = (e2, t2) => {
    var n2;
    return e2.name ? e2.name : (t2 ? e2.version === (null == (n2 = t2[0]) ? void 0 : n2.version) : 0 === e2.version) ? "Initial version" : "Version ".concat(e2.version);
  }, y = (0, c.memo)((e2) => {
    var t2, n2;
    let { editor: o2, isOpen: b2, onClose: y2 } = e2, { formattingExtensions: j } = (0, a.z)(), { editor: I } = (0, u.l)(o2), { snapshot: { versions: N } } = null != (t2 = null == I ? void 0 : I.storage) ? t2 : { versions: [] }, k = null != (n2 = null == I ? void 0 : I.storage.providerExtension.provider) ? n2 : null, R = (0, c.useMemo)(() => (null == I ? void 0 : I.storage.collaborationCaret.users.map((e3) => ({ clientId: e3.clientId, id: String(e3.clientId), name: e3.name || "Anonymous", color: e3.color || "#000000" }))) || [], [null == I ? void 0 : I.storage.collaborationCaret.users]), { migrateCitations: E } = d(), [S, M] = (0, c.useState)(false), [L, A] = (0, c.useState)(false), [H, T] = (0, c.useState)(-1), Z = (0, c.useCallback)((e3) => {
      var t3;
      return e3 ? (null == (t3 = R.filter((t4) => t4 && (null == t4 ? void 0 : t4.name) === e3 && (null == t4 ? void 0 : t4.color))[0]) ? void 0 : t3.color) || "#bbf7d0" : "";
    }, [R]), V = (0, f.hG)({ editable: false, content: "", immediatelyRender: false, onContentError: (e3) => {
      console.error("Error in version control modal", JSON.stringify(null == e3 ? void 0 : e3.error));
    }, extensions: [...j, m.Ay.configure({ provider: k, useLegacyWrapping: false }), r.D, g.IB.configure({ provider: k, mapDiffToDecorations: (e3) => e3.defaultMapDiffToDecorations({ ...e3, attributes: { "data-custom-attribute": "true" } }) })] }), B = (0, f.er)({ editor: V, selector: (e3) => {
      if (!e3.editor) return { isDiffing: false, users: [] };
      let t3 = e3.editor.storage.snapshotCompare;
      return { isDiffing: t3.isPreviewing, users: Array.from(t3.diffs.reduce((e4, t4) => {
        var n3;
        let { attribution: l2 } = t4;
        return (null == l2 ? void 0 : l2.userId) && (null == (n3 = l2.id) ? void 0 : n3.client) !== void 0 && e4.set(l2.userId, { userName: l2.userId, clientId: l2.id.client }), e4;
      }, /* @__PURE__ */ new Map()).values()) };
    } }), { isDiffing: G, users: W } = (0, c.useMemo)(() => {
      var e3, t3;
      return { isDiffing: null != (e3 = null == B ? void 0 : B.isDiffing) && e3, users: null != (t3 = null == B ? void 0 : B.users) ? t3 : [] };
    }, [B]), F = (0, c.useMemo)(() => {
      var e3;
      return !!N && N.length > 0 && H === (null == (e3 = N.at(-1)) ? void 0 : e3.version);
    }, [H, N]), O = (0, c.useMemo)(() => {
      var e3;
      return null != (e3 = N.slice().reverse()) ? e3 : [];
    }, [N]), P = (0, c.useMemo)(() => -1 === H ? null : N.find((e3) => e3.version === H), [H, N]), D = (0, c.useMemo)(() => {
      var e3;
      let t3 = N.findIndex((e4) => e4.version === H);
      if (t3 <= 0) return null;
      let n3 = null == (e3 = N[t3 - 1]) ? void 0 : e3.version;
      return (0, l.jsxs)("div", { className: "text-xs bg-green-100 text-green-10 font-medium md:rounded-xl md:relative absolute top-0 left-0 md:w-[auto] w-full px-4 py-1 md:border-1 border-0 border-solid border-green-10", children: ["Comparing Version ", H, " & Version ", n3] });
    }, [H, N]), X = (0, c.useCallback)((e3) => {
      var t3;
      if (!V) return;
      V.chain().hideDiff().run(), T(e3), A(true);
      let n3 = N.findIndex((t4) => t4.version === e3);
      if (n3 <= 0 && k) return void (0, g.cS)({ provider: k, fromVersion: e3 }).then((e4) => {
        let { prevSnapshot: t4 } = e4;
        return (0, g.Jt)({ snapshot: t4, prevSnapshot: t4, schema: V.state.schema });
      }).then((e4) => {
        V.commands.setContent(e4.doc.toJSON()), A(false);
      }).catch((e4) => {
        console.error("Failed to load initial version:", e4), A(false);
      });
      let l2 = null == (t3 = N[n3 - 1]) ? void 0 : t3.version;
      if (void 0 === l2) return void A(false);
      V.chain().compareVersions({ toVersion: e3, fromVersion: l2, hydrateUserData: (e4) => {
        let { userId: t4 } = e4;
        return { color: { backgroundColor: "".concat(Z(t4), "B0"), delete: { color: "#77777", backgroundColor: "".concat(Z(t4), "50") } } };
      }, onCompare: (e4) => {
        if (e4.error) {
          console.error("TipTap error in version modal: ".concat(e4.error)), A(false);
          return;
        }
        V.commands.showDiff(e4.tr), A(false);
      } }).run() || A(false);
    }, [Z, V, N, k]), _ = (0, c.useCallback)(() => {
      y2(), T(-1), A(false), null == V || V.commands.clearContent();
    }, [y2, V]), U = (0, c.useCallback)(async () => {
      confirm("Are you sure you want to revert to this version? Any changes not saved to a version will be lost.") && -1 !== H && (M(true), null == I || I.commands.revertToVersion(H, "Revert to version ".concat(H), "Unsaved changes before revert to ".concat(H)), setTimeout(async () => {
        if (I) {
          let { schema: e3 } = I.state;
          e3.nodes[s.A.PAPERPAL_INLINE_CITATION] && await E(I), M(false), y2();
        }
      }, 500));
    }, [H, I, y2, E]);
    return (0, c.useEffect)(() => {
      if (b2 && -1 === H && N.length > 0 && V) {
        var e3, t3;
        X(null != (t3 = null == (e3 = N.at(-1)) ? void 0 : e3.version) ? t3 : 0);
      }
    }, [H, N, b2, k, V, X]), (0, c.useEffect)(() => {
      if (b2 && k) {
        let e3 = (0, h.XN)(k, (e4) => {
          V && V.commands.setContent(e4);
        });
        return () => {
          e3();
        };
      }
    }, [b2, k, V]), (0, c.useEffect)(() => {
      b2 || A(false);
    }, [b2]), (0, l.jsx)(x.lG, { isMobileStickyBottom: true, open: true, closeOnEscape: !S, setOpen: y2, children: (0, l.jsxs)("div", { className: "bg-white overflow-hidden m-auto  min-h-[90vh] max-h-[90vh] rounded-xl grid grid-cols-4 w-[90vw] max-w-[90vw]  editor-version-modal", children: [(0, l.jsxs)("div", { className: "sidebar-options md:pt-4 pt-8 pb-2 border-0 border-r border-solid border-gray-7 max-h-[90vh] grid grid-rows-[auto_1fr_auto]", children: [(0, l.jsx)("h4", { className: "font-semibold pb-4 md:px-4 px-2 md:text-sm text-xs", children: "Document Timeline" }), (0, l.jsx)("div", { className: "versions-group overflow-y-auto md:px-4 px-2", children: O.map((e3) => (0, l.jsx)(v, { date: e3.date, title: w(e3, N), onClick: () => !L && X(e3.version), isActive: H === e3.version }, "version_item_".concat(e3.version))) })] }), (0, l.jsxs)("div", { className: "col-span-3 md:pt-4 pt-8 pb-2 max-h-[90vh] overflow-hidden relative", children: [L && (0, l.jsx)("div", { className: "absolute inset-0 z-20 flex items-center justify-center bg-gray-11/10 pointer-events-none", children: (0, l.jsxs)("div", { className: "flex items-center gap-2 rounded-md bg-white/80 px-3 py-2 shadow-sm border border-solid border-gray-6", children: [(0, l.jsx)(C.x3, { className: "w-4 h-4 animate-spin text-gray-11" }), (0, l.jsx)("span", { className: "text-xs font-medium text-gray-11", children: "Loading..." })] }) }), (0, l.jsxs)("div", { className: "h-full grid grid-rows-[auto_auto_auto_1fr]", children: [(0, l.jsx)("div", { className: "md:px-4 px-2 border-0 border-b border-solid border-gray-7", children: (0, l.jsxs)("div", { className: "flex flex-row items-center justify-between gap-2 md:pb-4 pb-2", children: [P && (0, l.jsx)("p", { className: "text-gray-11 font-medium md:text-sm text-xs", children: p(P.date) }), (0, l.jsxs)("div", { className: "flex flex-row  items-center gap-2", children: [D, (0, l.jsxs)("div", { className: "flex flex-row items-center gap-2", children: [(0, l.jsx)(i.$n, { "data-style": "primary", type: "button", disabled: !P || F || S, onClick: U, title: "Restore", children: (0, l.jsx)("span", { className: S ? "animate-spin" : "", children: S ? (0, l.jsx)(C.x3, { className: "w-3 h-3" }) : (0, l.jsx)(C.El, { className: "w-3 h-3" }) }) }), (0, l.jsx)(i.$n, { disabled: S, className: "cursor-pointer rounded-full md:text-xs text-sm md:px-2.5 md:py-2 p-1.5 md:relative absolute top-0 right-2 md:right-0 md:bg-gray-11 bg-transparent hover:bg-gray-12 md:text-white text-black hover:text-white border-0", onClick: _, children: (0, l.jsx)(C.gz, { className: "w-2.5 h-5 font-solid" }) })] })] })] }) }), G && (0, l.jsxs)("div", { className: "diff-users", children: [!!W.length && (0, l.jsx)("span", { className: "text-xs font-medium text-black", children: "Contributors:" }), Array.from(W).map((e3) => (0, l.jsxs)("div", { className: "diff-user", children: [(0, l.jsx)("span", { className: "diff-user-color text-xs", style: { backgroundColor: Z(String(e3.userName)) } }), String(e3.userName)] }, String(e3.userName)))] }), (0, l.jsx)("div", { className: "bg-yellow-100 text-center text-xs text-red-10 font-medium  px-4 py-0.5 ", children: "When you restore your document, all citations and references\u2014including their links\u2014will be preserved." }), (0, l.jsx)("div", { className: "overflow-y-auto min-h-0", children: L ? (0, l.jsx)("div", { className: "h-full bg-gray-11/10" }) : (0, l.jsx)(f.$Z, { className: "h-full", editor: V }) })] })] })] }) });
  });
  y.displayName = "VersioningModal";
}, 72301: (e, t, n) => {
  "use strict";
  n.d(t, { a: () => c });
  var l = n(80263), r = n(3473), a = n(96699), i = n(23537), o = n(47304), s = n(53239);
  let c = () => {
    let { discountPackageData: e2 } = (0, r.W)(), t2 = (0, a.m)(), n2 = (0, s.useMemo)(() => !!(e2 && Object.values(null == e2 ? void 0 : e2.Packs).some((e3) => e3.offer)) || false, [e2]), c2 = (0, s.useMemo)(() => i.N[null == e2 ? void 0 : e2.country], [null == e2 ? void 0 : e2.country]);
    return e2 && n2 ? (0, l.jsx)("div", { className: "w-full mx-auto", children: (0, l.jsx)(o.l, { packs: null == e2 ? void 0 : e2.Packs, isDifferentialPricingEnabled: null == e2 ? void 0 : e2.annualPackage.isDifferentialPricingEnabled, country: c2, partnerId: e2.partnerId, offerBannerText: t2, showBubbles: false }) }) : null;
  };
}, 72616: (e, t, n) => {
  "use strict";
  n.d(t, { M: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.70711 1.29289C5.31658 0.902369 4.68342 0.902369 4.29289 1.29289C3.90237 1.68342 3.90237 2.31658 4.29289 2.70711L7.08575 5.49997L1.69282 10.8929L1.68582 10.9C1.13614 11.4608 0.828247 12.2147 0.828247 13C0.828247 13.7853 1.1361 14.5392 1.68578 15.1L6.89285 20.3071C8.08338 21.4976 9.91654 21.4976 11.1071 20.3071L19.7071 11.7071C20.0976 11.3166 20.0976 10.6834 19.7071 10.2929L11.7071 2.29289C11.3165 1.90237 10.6834 1.90237 10.2929 2.29289L8.49997 4.08576L5.70711 1.29289ZM17.5857 11L16.5857 12H3.41418L8.49998 6.91419L9.29289 7.70711C9.68342 8.09763 10.3166 8.09763 10.7071 7.70711C11.0976 7.31658 11.0976 6.68342 10.7071 6.29289L9.91419 5.49998L11 4.41421L17.5857 11ZM14.5857 14H3.41418L8.30707 18.8929C8.71654 19.3024 9.28338 19.3024 9.69285 18.8929L14.5857 14Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M20.9829 15.8157C20.8942 15.3427 20.4812 15 20 15C19.5188 15 19.1058 15.3427 19.0171 15.8157C18.9233 16.3161 18.6226 16.706 18.1385 17.3337L18.0955 17.3895C17.6418 17.9781 17 18.8237 17 20C17 20.7957 17.3161 21.5587 17.8787 22.1213C18.4413 22.6839 19.2043 23 20 23C20.7957 23 21.5587 22.6839 22.1213 22.1213C22.6839 21.5587 23 20.7957 23 20C23 18.8237 22.3582 17.9781 21.9045 17.3895L21.8615 17.3337C21.3774 16.706 21.0767 16.3161 20.9829 15.8157ZM19 20C19 19.5763 19.2082 19.2219 19.6795 18.6105C19.714 18.5658 19.7503 18.5192 19.7881 18.4709C19.855 18.3851 19.9265 18.2935 20 18.1963C20.0735 18.2935 20.1449 18.385 20.2119 18.4708C20.2496 18.5192 20.286 18.5658 20.3205 18.6105C20.7918 19.2219 21 19.5763 21 20C21 20.2652 20.8946 20.5196 20.7071 20.7071C20.5196 20.8946 20.2652 21 20 21C19.7348 21 19.4804 20.8946 19.2929 20.7071C19.1054 20.5196 19 20.2652 19 20Z", fill: "currentColor" })] });
  });
  r.displayName = "MoreVerticalIcon";
}, 72862: (e, t, n) => {
  "use strict";
  n.d(t, { G3: () => h, Nf: () => m, ex: () => p, vY: () => u, x4: () => g });
  var l = n(80263), r = n(84660), a = n(12690), i = n(34865), o = n(34201), s = n(17648);
  n(10943);
  var c = n(96610), d = n(53239);
  function u(e2) {
    let { ...t2 } = e2;
    return (0, l.jsx)(r.v, { includesBaseElement: false, resetValueOnHide: true, ...t2 });
  }
  let p = (0, d.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(a.e, { ref: t2, className: (0, c.cn)("tiptap-combobox-list", n2), ...r2 });
  });
  p.displayName = "ComboboxList";
  let m = (0, d.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(i.N, { ref: t2, className: (0, c.cn)("tiptap-combobox-popover", n2), ...r2 });
  });
  m.displayName = "ComboboxPopover";
  let h = (0, d.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(o.G, { ref: t2, autoSelect: true, ...r2, className: (0, c.cn)("tiptap-combobox", n2) });
  });
  h.displayName = "Combobox";
  let g = (0, d.forwardRef)((e2, t2) => {
    let { className: n2, ...r2 } = e2;
    return (0, l.jsx)(s.x, { ref: t2, className: (0, c.cn)("tiptap-combobox-item", n2), ...r2 });
  });
  g.displayName = "ComboboxItem";
}, 73351: () => {
}, 73524: (e, t, n) => {
  "use strict";
  n.d(t, { m: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M2 4C2 3.44772 2.44772 3 3 3H21C21.5523 3 22 3.44772 22 4C22 4.55228 21.5523 5 21 5H3C2.44772 5 2 4.55228 2 4Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M13 10.4142L14.2929 11.7071C14.6834 12.0976 15.3166 12.0976 15.7071 11.7071C16.0976 11.3166 16.0976 10.6834 15.7071 10.2929L12.7071 7.29289C12.3166 6.90237 11.6834 6.90237 11.2929 7.29289L8.29289 10.2929C7.90237 10.6834 7.90237 11.3166 8.29289 11.7071C8.68342 12.0976 9.31658 12.0976 9.70711 11.7071L11 10.4142L11 20C11 20.5523 11.4477 21 12 21C12.5523 21 13 20.5523 13 20L13 10.4142Z", fill: "currentColor" })] });
  });
  r.displayName = "AlignTopIcon";
}, 74046: (e, t, n) => {
  "use strict";
  n.d(t, { z: () => ej });
  var l = n(68102), r = n(30131), a = n(58972);
  let i = l.CU.create({ name: a.YT, inclusive: false, addOptions: () => ({ HTMLAttributes: {}, onClick: null }), addAttributes: () => ({ ppref: { default: null, parseHTML: (e2) => e2.getAttribute("data-ppref"), renderHTML: (e2) => e2.ppref ? { "data-ppref": e2.ppref } : {} } }), parseHTML: () => [{ tag: "span[data-inline-citation]" }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["span", (0, l.KV)(this.options.HTMLAttributes, t2, { "data-inline-citation": "", class: "inline-citation", contenteditable: "false" }), 0];
  }, addCommands() {
    var e2 = this;
    return { setInlineCitation: function() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return (n2) => {
        let { commands: l2 } = n2;
        return l2.setMark(e2.name, t2);
      };
    }, toggleInlineCitation: function() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return (n2) => {
        let { commands: l2 } = n2;
        return l2.toggleMark(e2.name, t2);
      };
    }, unsetInlineCitation: () => (e3) => {
      let { commands: t2 } = e3;
      return t2.unsetMark(this.name);
    } };
  }, addProseMirrorPlugins: () => [new r.k_({ key: new r.hs("inlineCitationClick"), props: {} })] });
  var o = n(42955);
  let s = l.CU.create({ name: a.Gw, inclusive: false, addOptions: () => ({ HTMLAttributes: {}, onClick: null }), addAttributes: () => ({ label: { default: "", parseHTML: (e2) => e2.getAttribute("data-label") || "", renderHTML: (e2) => e2.label ? { "data-label": e2.label } : {} } }), parseHTML: () => [{ tag: "span[data-inline-failed-citation]" }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["span", (0, l.KV)(this.options.HTMLAttributes, t2, { "data-inline-failed-citation": "", class: "inline-failed-citation" }), 0];
  }, addCommands() {
    var e2 = this;
    return { setFailedInlineCitation: function() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return (n2) => {
        let { commands: l2 } = n2;
        return l2.setMark(e2.name, t2);
      };
    }, toggleFailedInlineCitation: function() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return (n2) => {
        let { commands: l2 } = n2;
        return l2.toggleMark(e2.name, t2);
      };
    }, unsetFailedInlineCitation: () => (e3) => {
      let { commands: t2 } = e3;
      return t2.unsetMark(this.name);
    } };
  }, addProseMirrorPlugins() {
    let { onClick: e2 } = this.options;
    return [new r.k_({ key: new r.hs("failedInlineCitationClick"), props: { handleClick: (t2, n2, l2) => {
      let a2 = l2.target;
      if (!(a2 instanceof HTMLElement)) return false;
      let i2 = a2.closest("[data-inline-failed-citation]");
      if (!i2) return false;
      "function" == typeof e2 && e2(l2);
      let { state: s2, dispatch: c2 } = t2, d2 = s2.schema.marks[this.name];
      if (!d2) return false;
      let u2 = null, p2 = null;
      return s2.doc.descendants((e3, n3) => {
        if (null !== u2) return false;
        if (e3.isText && d2.isInSet(e3.marks)) {
          let l3 = t2.nodeDOM(n3), r2 = l3 instanceof HTMLElement ? l3 : null == l3 ? void 0 : l3.parentElement;
          if (r2 && (r2 === i2 || i2.contains(r2) || r2.contains(i2))) return u2 = n3, p2 = n3 + e3.nodeSize, false;
        }
      }), null !== u2 && null !== p2 && (c2(s2.tr.setSelection(r.U3.create(s2.doc, u2, p2))), (0, o.ku)(this.editor), requestAnimationFrame(() => {
        this.editor.commands.showCiteMenu();
      }), false);
    } } })];
  } });
  var c = n(6479), d = n(80263), u = n(95761), p = n(69939);
  n(97557);
  var m = n(73231), h = n(50309), g = n(96610), f = n(79002), x = n(54034), C = n(1495), b = n(53239);
  let v = () => (0, d.jsxs)("svg", { width: "24", height: "24", viewBox: "0 0 24 24", className: "tiptap-image-upload-icon", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: [(0, d.jsx)("path", { d: "M11.1953 4.41771C10.3478 4.08499 9.43578 3.94949 8.5282 4.02147C7.62062 4.09345 6.74133 4.37102 5.95691 4.83316C5.1725 5.2953 4.50354 5.92989 4.00071 6.68886C3.49788 7.44783 3.17436 8.31128 3.05465 9.2138C2.93495 10.1163 3.0222 11.0343 3.3098 11.8981C3.5974 12.7619 4.07781 13.5489 4.71463 14.1995C5.10094 14.5942 5.09414 15.2274 4.69945 15.6137C4.30476 16 3.67163 15.9932 3.28532 15.5985C2.43622 14.731 1.79568 13.6816 1.41221 12.5299C1.02875 11.3781 0.91241 10.1542 1.07201 8.95084C1.23162 7.74748 1.66298 6.59621 2.33343 5.58425C3.00387 4.57229 3.89581 3.72617 4.9417 3.10998C5.98758 2.4938 7.15998 2.1237 8.37008 2.02773C9.58018 1.93176 10.7963 2.11243 11.9262 2.55605C13.0561 2.99968 14.0703 3.69462 14.8919 4.58825C15.5423 5.29573 16.0585 6.11304 16.4177 7.00002H17.4999C18.6799 6.99991 19.8288 7.37933 20.7766 8.08222C21.7245 8.78515 22.4212 9.7743 22.7637 10.9036C23.1062 12.0328 23.0765 13.2423 22.6788 14.3534C22.2812 15.4644 21.5367 16.4181 20.5554 17.0736C20.0962 17.3803 19.4752 17.2567 19.1684 16.7975C18.8617 16.3382 18.9853 15.7172 19.4445 15.4105C20.069 14.9934 20.5427 14.3865 20.7958 13.6794C21.0488 12.9724 21.0678 12.2027 20.8498 11.4841C20.6318 10.7655 20.1885 10.136 19.5853 9.6887C18.9821 9.24138 18.251 8.99993 17.5001 9.00002H15.71C15.2679 9.00002 14.8783 8.70973 14.7518 8.28611C14.4913 7.41374 14.0357 6.61208 13.4195 5.94186C12.8034 5.27164 12.0427 4.75043 11.1953 4.41771Z", fill: "currentColor" }), (0, d.jsx)("path", { d: "M11 14.4142V21C11 21.5523 11.4477 22 12 22C12.5523 22 13 21.5523 13 21V14.4142L15.2929 16.7071C15.6834 17.0976 16.3166 17.0976 16.7071 16.7071C17.0976 16.3166 17.0976 15.6834 16.7071 15.2929L12.7078 11.2936C12.7054 11.2912 12.703 11.2888 12.7005 11.2864C12.5208 11.1099 12.2746 11.0008 12.003 11L12 11L11.997 11C11.8625 11.0004 11.7343 11.0273 11.6172 11.0759C11.502 11.1236 11.3938 11.1937 11.2995 11.2864C11.297 11.2888 11.2946 11.2912 11.2922 11.2936L7.29289 15.2929C6.90237 15.6834 6.90237 16.3166 7.29289 16.7071C7.68342 17.0976 8.31658 17.0976 8.70711 16.7071L11 14.4142Z", fill: "currentColor" })] }), w = () => (0, d.jsx)("svg", { width: "43", height: "57", viewBox: "0 0 43 57", fill: "currentColor", className: "tiptap-image-upload-dropzone-rect-primary", xmlns: "http://www.w3.org/2000/svg", children: (0, d.jsx)("path", { d: "M0.75 10.75C0.75 5.64137 4.89137 1.5 10 1.5H32.3431C33.2051 1.5 34.0317 1.84241 34.6412 2.4519L40.2981 8.10876C40.9076 8.71825 41.25 9.5449 41.25 10.4069V46.75C41.25 51.8586 37.1086 56 32 56H10C4.89137 56 0.75 51.8586 0.75 46.75V10.75Z", fill: "currentColor", fillOpacity: "0.11", stroke: "currentColor", strokeWidth: "1.5" }) }), y = () => (0, d.jsx)("svg", { width: "10", height: "10", className: "tiptap-image-upload-dropzone-rect-secondary", viewBox: "0 0 10 10", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: (0, d.jsx)("path", { d: "M0 0.75H0.343146C1.40401 0.75 2.42143 1.17143 3.17157 1.92157L8.82843 7.57843C9.57857 8.32857 10 9.34599 10 10.4069V10.75H4C1.79086 10.75 0 8.95914 0 6.75V0.75Z", fill: "currentColor" }) }), j = (e2) => {
    let { onFile: t2, children: n2 } = e2, [l2, r2] = (0, b.useState)(false), [a2, i2] = (0, b.useState)(false);
    return (0, d.jsx)("div", { className: "tiptap-image-upload-drag-area mt-[20px]  ".concat(a2 ? "drag-active" : "", " ").concat(l2 ? "drag-over" : ""), onDragEnter: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), i2(true);
    }, onDragLeave: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), e3.currentTarget.contains(e3.relatedTarget) || (i2(false), r2(false));
    }, onDragOver: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), r2(true);
    }, onDrop: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), i2(false), r2(false);
      let n3 = Array.from(e3.dataTransfer.files);
      n3.length > 0 && t2(n3);
    }, children: (0, d.jsx)("div", { className: "bg-gray-2 py-2 px-1", children: n2 }) });
  }, I = (e2) => {
    let { fileItem: t2, onRemove: n2 } = e2;
    return (0, d.jsxs)("div", { className: "tiptap-image-upload-preview", children: ["uploading" === t2.status && (0, d.jsx)("div", { className: "tiptap-image-upload-progress", style: { width: "".concat(t2.progress, "%") } }), "error" === t2.status ? (0, d.jsxs)("div", { className: "tiptap-image-upload-preview-content bg-red-4", children: [(0, d.jsxs)("div", { className: "tiptap-image-upload-file-info", children: [(0, d.jsx)("div", { className: "text-red-11", children: (0, d.jsx)(u.ZE, { className: "w-4 h-4 " }) }), (0, d.jsxs)("div", { className: "tiptap-image-upload-details", children: [(0, d.jsx)("span", { className: "tiptap-image-upload-text !text-red-11", children: t2.file.name }), (0, d.jsx)("span", { className: "tiptap-image-upload-subtext !text-red-11", children: "Upload Failed. Please try again with a different file or contact support if the issue persists." })] })] }), (0, d.jsx)("div", { className: "tiptap-image-upload-actions", children: (0, d.jsx)(m.$n, { type: "button", "data-style": "ghost", onClick: (e3) => {
      e3.stopPropagation(), n2();
    }, children: (0, d.jsx)(p.U, { className: "tiptap-button-icon" }) }) })] }) : (0, d.jsxs)("div", { className: "tiptap-image-upload-preview-content", children: [(0, d.jsxs)("div", { className: "tiptap-image-upload-file-info", children: [(0, d.jsx)("div", { className: "tiptap-image-upload-file-icon", children: (0, d.jsx)(v, {}) }), (0, d.jsxs)("div", { className: "tiptap-image-upload-details", children: [(0, d.jsx)("span", { className: "tiptap-image-upload-text", children: t2.file.name }), (0, d.jsx)("span", { className: "tiptap-image-upload-subtext", children: ((e3) => {
      if (0 === e3) return "0 Bytes";
      let t3 = Math.floor(Math.log(e3) / Math.log(1024));
      return "".concat(parseFloat((e3 / Math.pow(1024, t3)).toFixed(2)), " ").concat(["Bytes", "KB", "MB", "GB"][t3]);
    })(t2.file.size) })] })] }), (0, d.jsxs)("div", { className: "tiptap-image-upload-actions", children: ["uploading" === t2.status && (0, d.jsxs)("span", { className: "tiptap-image-upload-progress-text", children: [t2.progress, "%"] }), (0, d.jsx)(m.$n, { type: "button", "data-style": "ghost", onClick: (e3) => {
      e3.stopPropagation(), n2();
    }, children: (0, d.jsx)(p.U, { className: "tiptap-button-icon" }) })] })] })] });
  }, N = () => (0, d.jsxs)(d.Fragment, { children: [(0, d.jsxs)("div", { className: "tiptap-image-upload-dropzone", children: [(0, d.jsx)(w, {}), (0, d.jsx)(y, {}), (0, d.jsx)("div", { className: "tiptap-image-upload-icon-container", children: (0, d.jsx)(v, {}) })] }), (0, d.jsx)("div", { className: "tiptap-image-upload-content", children: (0, d.jsxs)("span", { className: "tiptap-image-upload-text", children: [(0, d.jsx)("em", { children: "Upload" }), " or drag and drop"] }) })] }), k = (e2) => {
    let { accept: t2, limit: n2, maxSize: l2 } = e2.node.attrs, r2 = (0, b.useRef)(null), a2 = e2.extension, { fileItems: i2, uploadFiles: o2, removeFileItem: s2, clearAllFiles: c2 } = (function(e3) {
      let [t3, n3] = (0, b.useState)([]), { upload: l3 } = (0, x.u)(), { documentId: r3 } = (0, h.On)(), a3 = async (t4) => {
        var a4, i3, o3;
        if (t4.size > e3.maxSize) {
          let t5 = Error("File size exceeds maximum allowed (".concat(e3.maxSize / 1024 / 1024, "MB)"));
          return null == (a4 = e3.onError) || a4.call(e3, t5), null;
        }
        let s3 = new AbortController(), c3 = (0, C.Y)(), d2 = { id: c3, file: t4, progress: 0, status: "uploading", abortController: s3 };
        n3((e4) => [...e4, d2]);
        let u3 = setInterval(() => {
          n3((e4) => e4.map((e5) => e5.id === c3 && e5.progress < 90 ? { ...e5, progress: Math.min(e5.progress + 5, 90) } : e5));
        }, 500);
        try {
          if (!e3.upload) throw Error("Upload function is not defined");
          let a5 = await l3({ documentId: r3, file: t4 });
          if (!a5) throw Error("Upload failed: No URL returned");
          if (clearInterval(u3), !s3.signal.aborted) return n3((e4) => e4.map((e5) => e5.id === c3 ? { ...e5, status: "success", url: a5, progress: 100 } : e5)), null == (i3 = e3.onSuccess) || i3.call(e3, a5), a5;
          return null;
        } catch (t5) {
          return clearInterval(u3), s3.signal.aborted || (n3((e4) => e4.map((e5) => e5.id === c3 ? { ...e5, status: "error", progress: 0 } : e5)), null == (o3 = e3.onError) || o3.call(e3, t5 instanceof Error ? t5 : Error("Upload failed"))), null;
        }
      };
      return { fileItems: t3, uploadFiles: async (t4) => {
        var n4, l4;
        if (!t4 || 0 === t4.length) return null == (n4 = e3.onError) || n4.call(e3, Error("No files to upload")), [];
        if (e3.limit && t4.length > e3.limit) return null == (l4 = e3.onError) || l4.call(e3, Error("Maximum ".concat(e3.limit, " file").concat(1 === e3.limit ? "" : "s", " allowed"))), [];
        let r4 = t4.map((e4) => a3(e4));
        return (await Promise.all(r4)).filter((e4) => null !== e4);
      }, removeFileItem: (e4) => {
        n3((t4) => {
          let n4 = t4.find((t5) => t5.id === e4);
          return (null == n4 ? void 0 : n4.abortController) && n4.abortController.abort(), (null == n4 ? void 0 : n4.url) && URL.revokeObjectURL(n4.url), t4.filter((t5) => t5.id !== e4);
        });
      }, clearAllFiles: () => {
        t3.forEach((e4) => {
          e4.abortController && e4.abortController.abort(), e4.url && URL.revokeObjectURL(e4.url);
        }), n3([]);
      } };
    })({ maxSize: l2, limit: n2, accept: t2, upload: a2.options.upload, onSuccess: a2.options.onSuccess, onError: a2.options.onError }), u2 = async (t3) => {
      let n3 = await o2(t3);
      if (n3.length > 0) {
        let l3 = e2.getPos();
        if ((0, g.u1)(l3)) {
          let r3 = n3.map((e3, n4) => {
            var l4;
            let r4 = (null == (l4 = t3[n4]) ? void 0 : l4.name.replace(/\.[^/.]+$/, "")) || "unknown";
            return { type: a2.options.type, attrs: { ...a2.options, src: e3, alt: r4, title: r4 } };
          });
          e2.editor.chain().focus().deleteRange({ from: l3, to: l3 + e2.node.nodeSize }).insertContentAt(l3, r3).run(), (0, g.A8)(e2.editor);
        }
      }
    }, p2 = i2.length > 0;
    return (0, d.jsxs)(f.VR, { className: "tiptap-image-upload", tabIndex: 0, onClick: () => {
      r2.current && 0 === i2.length && (r2.current.value = "", r2.current.click());
    }, children: [!p2 && (0, d.jsx)(j, { onFile: u2, children: (0, d.jsx)(N, { maxSize: l2, limit: n2 }) }), p2 && (0, d.jsxs)("div", { className: "tiptap-image-upload-previews", children: [i2.length > 1 && (0, d.jsxs)("div", { className: "tiptap-image-upload-header", children: [(0, d.jsxs)("span", { children: ["Uploading ", i2.length, " files"] }), (0, d.jsx)(m.$n, { type: "button", "data-style": "ghost", onClick: (e3) => {
      e3.stopPropagation(), c2();
    }, children: "Clear All" })] }), i2.map((e3) => (0, d.jsx)(I, { fileItem: e3, onRemove: () => s2(e3.id) }, e3.id))] }), (0, d.jsx)("input", { ref: r2, name: "file", accept: t2, type: "file", multiple: n2 > 1, onChange: (e3) => {
      let t3 = e3.target.files;
      if (!t3 || 0 === t3.length) {
        var n3, l3;
        null == (n3 = (l3 = a2.options).onError) || n3.call(l3, Error("No file selected"));
        return;
      }
      u2(Array.from(t3));
    }, onClick: (e3) => e3.stopPropagation() })] });
  }, R = l.bP.create({ name: "imageUpload", group: "block", draggable: true, selectable: true, atom: true, addOptions: () => ({ type: "image", accept: "image/*", limit: 1, maxSize: 0, upload: void 0, onError: void 0, onSuccess: void 0, HTMLAttributes: {} }), addAttributes() {
    return { accept: { default: this.options.accept }, limit: { default: this.options.limit }, maxSize: { default: this.options.maxSize } };
  }, parseHTML: () => [{ tag: 'div[data-type="image-upload"]' }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["div", (0, l.KV)({ "data-type": "image-upload" }, t2)];
  }, addNodeView: () => (0, f.gu)(k), addCommands() {
    return { setImageUploadNode: (e2) => (t2) => {
      let { commands: n2 } = t2;
      return n2.insertContent({ type: this.name, attrs: e2 });
    } };
  }, addKeyboardShortcuts: () => ({ Enter: (e2) => {
    let { editor: t2 } = e2, { selection: n2 } = t2.state, { nodeAfter: l2 } = n2.$from;
    if (l2 && "imageUpload" === l2.type.name && t2.isActive("imageUpload")) {
      let e3 = t2.view.nodeDOM(n2.$from.pos);
      if (e3 && e3 instanceof HTMLElement) {
        let t3 = e3.firstChild;
        if (t3 && t3 instanceof HTMLElement) return t3.click(), true;
      }
    }
    return false;
  } }) });
  var E = n(79404);
  let S = l.YY.create({ name: "tableHandleExtension", addCommands: () => ({ freezeHandles: () => (e2) => {
    let { tr: t2, dispatch: n2 } = e2;
    return n2 && t2.setMeta(E.VK, true), true;
  }, unfreezeHandles: () => (e2) => {
    let { tr: t2, dispatch: n2 } = e2;
    return n2 && t2.setMeta(E.VK, false), true;
  } }), addProseMirrorPlugins() {
    let { editor: e2 } = this;
    return [(0, E.Wt)(e2, (e3) => {
      this.editor.emit("tableHandleState", e3);
    })];
  } });
  var M = n(52394), L = n(32762), A = n(87437), H = n(72904);
  let T = A.XI.extend({ parseHTML() {
    var e2, t2;
    return [...null != (t2 = null == (e2 = this.parent) ? void 0 : e2.call(this)) ? t2 : [], { tag: "thead", skip: true }, { tag: "tbody", skip: true }, { tag: "tfoot", skip: true }];
  }, addProseMirrorPlugins() {
    let e2 = this.options.resizable && this.editor.isEditable, t2 = this.options.cellMinWidth < M.QV ? M.QV : this.options.cellMinWidth;
    return [...e2 ? [(0, H.AL)({ handleWidth: this.options.handleWidth, cellMinWidth: M.bT, defaultCellMinWidth: t2, View: null, lastColumnResizable: this.options.lastColumnResizable })] : [], (0, H.LF)({ allowTableNodeSelection: this.options.allowTableNodeSelection })];
  }, addNodeView() {
    return (e2) => {
      let { node: t2, HTMLAttributes: n2 } = e2;
      class l2 extends H.Qg {
        createBlockContainer() {
          let e3 = document.createElement("div");
          return e3.setAttribute("data-content-type", "table"), this.applyContainerAttributes(e3), e3;
        }
        createInnerTableContainer() {
          let e3 = document.createElement("div");
          return e3.className = "table-container", e3;
        }
        createWidgetsContainer() {
          let e3 = document.createElement("div");
          return e3.className = "table-controls", e3.style.position = "relative", e3;
        }
        createOverlayContainer() {
          let e3 = document.createElement("div");
          return e3.className = "table-selection-overlay-container", e3;
        }
        applyContainerAttributes(e3) {
          Object.entries(this.containerAttributes).forEach((t3) => {
            let [n3, l3] = t3;
            "class" !== n3 && e3.setAttribute(n3, l3);
          });
        }
        setupDOMStructure() {
          let e3 = this.dom, t3 = e3.firstChild;
          this.innerTableContainer.appendChild(t3), e3.appendChild(this.innerTableContainer), e3.appendChild(this.widgetsContainer), e3.appendChild(this.overlayContainer), this.blockContainer.appendChild(e3), this.dom = this.blockContainer;
        }
        ignoreMutation(e3) {
          return !e3.target.closest(".table-container") || super.ignoreMutation(e3);
        }
        constructor(e3, t3, n3) {
          super(e3, t3), this.containerAttributes = null != n3 ? n3 : {}, this.blockContainer = this.createBlockContainer(), this.innerTableContainer = this.createInnerTableContainer(), this.widgetsContainer = this.createWidgetsContainer(), this.overlayContainer = this.createOverlayContainer(), this.setupDOMStructure();
        }
      }
      return new l2(t2, this.options.cellMinWidth < M.QV ? M.QV : this.options.cellMinWidth, n2);
    };
  } }), Z = L.nA.extend({ addKeyboardShortcuts() {
    var e2;
    return { ...null == (e2 = this.parent) ? void 0 : e2.call(this), "Mod-a": () => {
      let { state: e3, view: t2 } = this.editor, { selection: n2, doc: l2 } = e3, a2 = n2.$anchor, i2 = (0, H.KW)(a2);
      if (!i2) return false;
      let o2 = l2.nodeAt(i2.pos);
      if (!o2 || !o2.textContent) return false;
      let s2 = i2.pos + 1, c2 = i2.pos + o2.nodeSize - 1;
      if (s2 >= c2) return true;
      let d2 = l2.resolve(s2), u2 = l2.resolve(c2), p2 = r.U3.between(d2, u2, 1);
      return !!(!p2 || e3.selection.eq(p2)) || (t2.dispatch(e3.tr.setSelection(p2)), true);
    } };
  } }), V = l.YY.create({ name: "tableKit", addExtensions() {
    let e2 = [];
    return false !== this.options.table && e2.push(T.configure(this.options.table)), false !== this.options.tableCell && e2.push(Z.configure(this.options.tableCell)), false !== this.options.tableHeader && e2.push(L.A0.configure(this.options.tableHeader)), false !== this.options.tableRow && e2.push(L.Hj.configure(this.options.tableRow)), e2;
  } });
  var B = n(82402), G = n(40744), W = n(26842);
  let F = ["image/png", "image/jpeg", "image/gif", "image/webp"], O = () => {
    let { documentId: e2 } = (0, h.On)(), { errorToast: t2 } = (0, W.d)(), { upload: n2 } = (0, x.u)(), { trackCommonEvent: l2 } = (0, G._)(), r2 = (e3, t3, n3) => {
      l2({ type: e3 ? "file-upload" : "file-upload-failed", message: t3, Success: e3, feature: "IMAGE", ...n3 && { uploadMethod: n3 } });
    }, a2 = (e3, n3) => !e3.type || !!F.includes(e3.type) || (t2({ message: "File type unsupported" }), r2(false, "Image file type unsupported: type:".concat(e3.type, ", size:").concat(e3.size), n3), false), i2 = (e3, n3) => !(e3.size > 5242880) || (t2({ message: "File size exceeded" }), r2(false, "Image file size exceeded: type:".concat(e3.type, ", size:").concat(e3.size), n3), false), o2 = (e3, t3) => a2(e3, t3) && i2(e3, t3), s2 = (e3) => {
      let { editor: t3, pos: n3, uploadId: l3, url: r3 } = e3;
      t3.chain().insertContentAt(n3, { type: "image", attrs: { src: r3 || "", alt: l3 } }).blur().run();
    }, c2 = (e3) => {
      let { editor: t3, uploadId: n3, url: l3 } = e3, { view: r3 } = t3, { tr: a3 } = r3.state;
      a3.doc.descendants((e4, t4) => {
        if ("image" === e4.type.name && e4.attrs.alt === n3) return a3.setNodeMarkup(t4, void 0, { ...e4.attrs, src: l3, alt: void 0 }), false;
      }), a3.docChanged && r3.dispatch(a3);
    }, d2 = (e3) => {
      let { editor: t3, uploadId: n3 } = e3, { view: l3 } = t3, { tr: r3 } = l3.state;
      r3.doc.descendants((e4, t4) => {
        if ("image" === e4.type.name && e4.attrs.alt === n3) return r3.delete(t4, t4 + e4.nodeSize), false;
      }), r3.docChanged && l3.dispatch(r3);
    }, u2 = async (l3, a3, i3, o3) => {
      let u3 = "upload-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)), p3 = new FileReader();
      p3.readAsDataURL(a3), p3.onload = () => {
        s2({ editor: l3, pos: i3, uploadId: u3, url: p3.result });
      };
      try {
        let t3 = await n2({ file: a3, documentId: e2 });
        c2({ editor: l3, uploadId: u3, url: t3 }), r2(true, "Image uploaded: type:".concat(a3.type, ", size:").concat(a3.size), o3);
      } catch (e3) {
        console.error("Error in image processing:", JSON.stringify(e3)), t2({ message: "Failed to upload image. Please try again." }), r2(false, "Failed to upload image during processing", o3), d2({ editor: l3, uploadId: u3 });
      }
    }, p2 = async (e3, t3, n3, l3) => {
      for (let r3 of t3) o2(r3, l3) && await u2(e3, r3, n3, l3);
    }, m2 = (e3) => {
      if (!e3) return true;
      let n3 = /<img[^>]+>/i.test(e3), l3 = e3.trim(), a3 = /^<meta[^>]*>?\s*<img[^>]+>$/i.test(l3);
      return !!n3 && !!a3 || (n3 && !a3 && t2({ message: "Your pasted content contains images that might be lost. Please add images manually." }), console.error("Pasted HTML content with images:", e3), r2(false, "Image upload failed: paste html content"), false);
    };
    return B.Ay.configure({ allowedMimeTypes: F, onDrop: async (e3, t3, n3) => {
      await p2(e3, t3, n3, "drag-drop");
    }, onPaste: async (e3, t3, n3) => {
      if (!m2(n3)) return false;
      await p2(e3, t3, e3.state.selection.anchor, "paste");
    } });
  };
  var P = n(46515), D = n(51322), X = n(1704), _ = n(83262), U = n(7150), Y = n(76861), z = n(98158), J = n(88010), $ = n(73166), q = n(12858), K = n(66626), Q = n(96079), ee = n(43810), et = n(76897), en = n(43359), el = n(33250), er = n(33802), ea = n(31648);
  let ei = l.CU.create({ name: "aiDetection", addOptions: () => ({ HTMLAttributes: {} }), addAttributes: () => ({ "data-sentence-id": { default: null, parseHTML: (e2) => e2.getAttribute("data-sentence-id"), renderHTML: (e2) => null === e2["data-sentence-id"] ? {} : { "data-sentence-id": e2["data-sentence-id"] } }, "data-ai-score": { default: null, parseHTML: (e2) => {
    var t2;
    return null != (t2 = e2.getAttribute("data-ai-score")) ? t2 : e2.getAttribute("score");
  }, renderHTML: (e2) => {
    let t2 = null !== e2["data-ai-score"] ? e2["data-ai-score"] : e2.score;
    return null === t2 ? {} : { "data-ai-score": t2 };
  } }, "data-ai-label": { default: null, parseHTML: (e2) => {
    var t2;
    return null != (t2 = e2.getAttribute("data-ai-label")) ? t2 : e2.getAttribute("label");
  }, renderHTML: (e2) => {
    let t2 = null !== e2["data-ai-label"] ? e2["data-ai-label"] : e2.label;
    return null === t2 ? {} : { "data-ai-label": t2 };
  } }, "data-text-label": { default: null, parseHTML: (e2) => e2.getAttribute("data-text-label"), renderHTML: (e2) => {
    let t2 = null !== e2["data-text-label"] ? e2["data-text-label"] : "";
    return null === t2 ? {} : { "data-text-label": t2 };
  } } }), parseHTML: () => [{ tag: "span[data-ai-detection]", getAttrs: (e2) => ({ "data-sentence-id": e2.getAttribute("data-sentence-id"), "data-ai-score": e2.getAttribute("data-ai-score"), "data-ai-label": e2.getAttribute("data-ai-label"), "data-text-label": e2.getAttribute("data-text-label") }) }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2, n2 = t2["data-ai-label"], r2 = (0, ea.XC)(n2), a2 = n2 || "", i2 = t2["data-text-label"] || "";
    return ["span", (0, l.KV)(t2, { "data-ai-detection": "", "data-tooltip-label": "unprocessed-text" !== i2 ? r2 : "", class: "unprocessed-text" === i2 ? "ai-detection-".concat(i2).trim() : "ai-detection ".concat(a2).trim() }), 0];
  }, addCommands() {
    return { setAIDetected: (e2) => (t2) => {
      let { commands: n2 } = t2;
      return n2.setMark(this.name, e2);
    }, unsetAIDetected: () => (e2) => {
      let { commands: t2 } = e2;
      return t2.unsetMark(this.name);
    } };
  }, addProseMirrorPlugins: () => [new r.k_({ key: new r.hs("ai-detected-tracker"), props: { handleTextInput(e2, t2) {
    let { state: n2, dispatch: l2 } = e2, { selection: r2 } = n2, a2 = n2.schema.marks.aiDetection;
    if (!a2 || !r2.empty || 0 === t2) return false;
    let i2 = n2.doc.resolve(t2), o2 = i2.nodeBefore, s2 = i2.nodeAfter, c2 = null == o2 ? void 0 : o2.marks.some((e3) => e3.type === a2), d2 = null == s2 ? void 0 : s2.marks.some((e3) => e3.type === a2);
    if (c2 && d2) {
      let e3 = n2.tr;
      e3.removeStoredMark(a2), l2(e3);
    }
    return false;
  } } }), new r.k_({ key: new r.hs("ai-detection-tooltip"), view() {
    let e2 = null, t2 = (t3) => {
      var n3;
      let r2 = t3.target;
      (null == r2 || null == (n3 = r2.classList) ? void 0 : n3.contains("ai-detection")) && (e2 = r2, l2(r2));
    }, n2 = (t3) => {
      t3.target === e2 && (e2 = null);
    }, l2 = (e3) => {
      let t3 = e3.getBoundingClientRect(), n3 = Math.round(t3.top), l3 = Math.round(t3.left + t3.width / 2);
      e3.style.setProperty("--tooltip-top", "".concat(n3, "px")), e3.style.setProperty("--tooltip-left", "".concat(l3, "px"));
    };
    return document.addEventListener("mouseenter", t2, true), document.addEventListener("mouseleave", n2, true), { destroy() {
      document.removeEventListener("mouseenter", t2, true), document.removeEventListener("mouseleave", n2, true);
    } };
  } })] });
  var eo = n(30689), es = n(6226);
  let ec = l.CU.create({ name: eo.Vi, inclusive: false, addOptions: () => ({}), addAttributes: () => ({ "data-insertion-type": { default: null }, "data-req-id": { default: null }, "data-feature-name": { default: null }, "data-source": { default: "SIDE_BAR" } }), parseHTML: () => [{ tag: "span[data-ai-insert]", getAttrs: (e2) => ({ "data-insertion-type": e2.getAttribute("data-insertion-type"), "data-req-id": e2.getAttribute("data-req-id"), "data-feature-name": e2.getAttribute("data-feature-name"), "data-source": e2.getAttribute("data-source") }) }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["span", (0, l.KV)(t2, { "data-ai-insert": "true", class: "ai-insert" }), 0];
  }, addCommands() {
    var e2 = this;
    return { setAiInsertMark: function() {
      let t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return (n2) => {
        let { commands: l2 } = n2;
        return l2.setMark(e2.name, t2);
      };
    }, revealAiInsert: (e3) => {
      let { from: t2, to: n2 } = e3;
      return (e4) => {
        let { tr: l2, dispatch: r2 } = e4;
        if (r2) {
          let e5 = { type: "start", from: t2, to: n2, startedAt: performance.now() };
          l2.setMeta(es.o0, e5), l2.setMeta("addToHistory", false);
        }
        return true;
      };
    } };
  }, addProseMirrorPlugins: () => [(0, es.od)(), new r.k_({ key: new r.hs("ai-insert-tracker"), props: { handleTextInput(e2, t2) {
    let { state: n2, dispatch: l2 } = e2, { selection: r2 } = n2, a2 = n2.schema.marks.aiInsert;
    if (!a2 || !r2.empty || 0 === t2) return false;
    let i2 = n2.doc.resolve(t2), o2 = i2.nodeBefore, s2 = i2.nodeAfter, c2 = null == o2 ? void 0 : o2.marks.some((e3) => e3.type === a2), d2 = null == s2 ? void 0 : s2.marks.some((e3) => e3.type === a2);
    if (c2 && d2) {
      let e3 = n2.tr;
      e3.removeStoredMark(a2), l2(e3);
    }
    return false;
  } } })] }), ed = n(34669).A.extend({ content: "(paragraph | heading) block*" });
  var eu = n(20358), ep = n(75373);
  let em = l.YY.create({ name: "listNormalization", addKeyboardShortcuts() {
    let e2 = ["bulletList", "orderedList", "taskList"];
    return { Backspace: (t2) => {
      let { editor: n2 } = t2, { state: l2, view: a2 } = n2, { selection: i2 } = l2, { $from: o2, empty: s2 } = i2;
      if (!s2 || 0 !== o2.parentOffset) return false;
      let c2 = o2.parent;
      if ("paragraph" !== c2.type.name || c2.content.size > 0) return false;
      let d2 = o2.depth - 1;
      if (d2 < 0) return false;
      let u2 = o2.node(d2), p2 = o2.index(d2);
      if (0 === p2 || p2 >= u2.childCount - 1) return false;
      let m2 = u2.child(p2 - 1), h2 = u2.child(p2 + 1), g2 = e2.includes(m2.type.name), f2 = e2.includes(h2.type.name);
      if (!g2 || !f2 || m2.type.name !== h2.type.name) return false;
      let x2 = o2.before(d2 + 1), C2 = o2.after(d2 + 1), b2 = l2.doc.resolve(x2 - 1), v2 = r.U3.findFrom(b2, -1, true);
      if (!v2) return false;
      let w2 = v2.from, y2 = l2.tr;
      y2.delete(x2, C2), (0, ep.n9)(y2.doc, x2) && y2.join(x2);
      let j2 = y2.mapping.map(w2);
      return y2.setSelection(r.U3.create(y2.doc, j2)), a2.dispatch(y2), true;
    } };
  } });
  function eh(e2, t2, n2) {
    if (0 === e2.length) return null;
    for (let a2 of e2) {
      var l2, r2;
      if ((null != (r2 = null == (l2 = a2.node.attrs) ? void 0 : l2[t2]) ? r2 : null) !== n2) return n2;
    }
    return null;
  }
  let eg = l.YY.create({ name: "nodeAlignment", addOptions: () => ({ types: ["paragraph", "heading", "blockquote", "tableCell", "tableHeader"], useStyle: true, textAlignValues: ["left", "center", "right", "justify"], verticalAlignValues: ["top", "middle", "bottom"] }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { nodeTextAlign: { default: null, parseHTML: (e2) => {
      var t2;
      let n2 = null == (t2 = e2.style) ? void 0 : t2.textAlign;
      if (n2 && this.options.textAlignValues.includes(n2)) return n2;
      let l2 = e2.getAttribute("data-node-text-align");
      return l2 && this.options.textAlignValues.includes(l2) ? l2 : null;
    }, renderHTML: (e2) => {
      let t2 = e2.nodeTextAlign;
      return t2 && this.options.textAlignValues.includes(t2) ? this.options.useStyle ? { style: "text-align: ".concat(t2) } : { "data-node-text-align": t2 } : {};
    } }, nodeVerticalAlign: { default: null, parseHTML: (e2) => {
      var t2;
      let n2 = null == (t2 = e2.style) ? void 0 : t2.verticalAlign;
      if (n2 && this.options.verticalAlignValues.includes(n2)) return n2;
      let l2 = e2.getAttribute("data-node-vertical-align");
      return l2 && this.options.verticalAlignValues.includes(l2) ? l2 : null;
    }, renderHTML: (e2) => {
      let t2 = e2.nodeVerticalAlign;
      return t2 && this.options.verticalAlignValues.includes(t2) ? this.options.useStyle ? { style: "vertical-align: ".concat(t2) } : { "data-node-vertical-align": t2 } : {};
    } } } }];
  }, addCommands() {
    let e2 = (e3, t2) => (n2) => (l2) => {
      let { state: r2, tr: a2 } = l2, i2 = (0, g.cy)(r2.selection, this.options.types);
      if (0 === i2.length) return false;
      let o2 = t2(i2, n2);
      return (0, g.w6)(a2, i2, e3, o2);
    };
    return { setNodeTextAlign: e2("nodeTextAlign", (e3, t2) => t2 && this.options.textAlignValues.includes(t2) ? t2 : null), unsetNodeTextAlign: e2("nodeTextAlign", () => null), toggleNodeTextAlign: e2("nodeTextAlign", (e3, t2) => t2 && this.options.textAlignValues.includes(t2) ? eh(e3, "nodeTextAlign", t2) : null), setNodeVAlign: e2("nodeVerticalAlign", (e3, t2) => t2 && this.options.verticalAlignValues.includes(t2) ? t2 : null), unsetNodeVAlign: e2("nodeVerticalAlign", () => null), toggleNodeVAlign: e2("nodeVerticalAlign", (e3, t2) => t2 && this.options.verticalAlignValues.includes(t2) ? eh(e3, "nodeVerticalAlign", t2) : null), setNodeAlignment: (e3, t2) => (n2) => {
      let { state: l2, tr: r2 } = n2, a2 = (0, g.cy)(l2.selection, this.options.types);
      if (0 === a2.length) return false;
      let i2 = false;
      for (let { node: n3, pos: l3 } of a2) {
        let a3 = { ...n3.attrs };
        e3 && this.options.textAlignValues.includes(e3) && (a3.nodeTextAlign = e3, i2 = true), t2 && this.options.verticalAlignValues.includes(t2) && (a3.nodeVerticalAlign = t2, i2 = true), i2 && r2.setNodeMarkup(l3, void 0, a3);
      }
      return i2;
    }, unsetNodeAlignment: () => (e3) => {
      let { state: t2, tr: n2 } = e3, l2 = (0, g.cy)(t2.selection, this.options.types);
      if (0 === l2.length) return false;
      let r2 = false;
      for (let { node: e4, pos: t3 } of l2) {
        var a2, i2, o2, s2;
        let l3 = null != (o2 = null == (a2 = e4.attrs) ? void 0 : a2.nodeTextAlign) ? o2 : null, c2 = null != (s2 = null == (i2 = e4.attrs) ? void 0 : i2.nodeVerticalAlign) ? s2 : null;
        if (l3 || c2) {
          let l4 = { ...e4.attrs, nodeTextAlign: null, nodeVerticalAlign: null };
          n2.setNodeMarkup(t3, void 0, l4), r2 = true;
        }
      }
      return r2;
    } };
  } }), ef = l.YY.create({ name: "nodeBackground", addOptions: () => ({ types: ["paragraph", "heading", "blockquote", "taskList", "bulletList", "orderedList", "tableCell", "tableHeader"], useStyle: true }), addGlobalAttributes() {
    return [{ types: this.options.types, attributes: { backgroundColor: { default: null, parseHTML: (e2) => {
      var t2;
      let n2 = null == (t2 = e2.style) ? void 0 : t2.backgroundColor;
      return n2 || e2.getAttribute("data-background-color") || null;
    }, renderHTML: (e2) => {
      let t2 = e2.backgroundColor;
      return t2 ? this.options.useStyle ? { style: "background-color: ".concat(t2) } : { "data-background-color": t2 } : {};
    } } } }];
  }, addCommands() {
    let e2 = (e3) => (t2) => (n2) => {
      let { state: l2, tr: r2 } = n2, a2 = (0, g.cy)(l2.selection, this.options.types);
      if (0 === a2.length) return false;
      let i2 = e3(a2, t2);
      return (0, g.w6)(r2, a2, "backgroundColor", i2);
    };
    return { setNodeBackgroundColor: e2((e3, t2) => t2 || null), unsetNodeBackgroundColor: e2(() => null), toggleNodeBackgroundColor: e2((e3, t2) => (function(e4, t3) {
      if (0 === e4.length) return null;
      for (let r2 of e4) {
        var n2, l2;
        if ((null != (l2 = null == (n2 = r2.node.attrs) ? void 0 : n2.backgroundColor) ? l2 : null) !== t3) return t3;
      }
      return null;
    })(e3, t2 || "")) };
  } }), ex = l.bP.create({ name: "figcaption", content: "inline*", group: "block", defining: true, addAttributes: () => ({ style: { default: null, parseHTML: (e2) => e2.getAttribute("style"), renderHTML: (e2) => e2.style ? { style: e2.style } : {} } }), parseHTML: () => [{ tag: "figcaption" }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["figcaption", (0, l.KV)(t2), 0];
  } }), eC = l.bP.create({ name: "figure", group: "block", content: "image figcaption?", defining: true, addAttributes: () => ({ align: { default: null, parseHTML: (e2) => e2.getAttribute("align") || e2.getAttribute("data-align"), renderHTML: (e2) => e2.align ? { align: e2.align } : {} }, style: { default: null, parseHTML: (e2) => e2.getAttribute("style"), renderHTML: (e2) => e2.style ? { style: e2.style } : {} } }), parseHTML: () => [{ tag: "figure", priority: 51 }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["figure", (0, l.KV)(t2), 0];
  }, addProseMirrorPlugins() {
    let e2 = new r.hs("transformFigure");
    return [new r.k_({ key: e2, appendTransaction: (e3, t2, n2) => {
      if (!e3.some((e4) => e4.docChanged)) return null;
      let { tr: l2 } = n2, { schema: r2 } = n2, a2 = false, i2 = [];
      return n2.doc.descendants((e4, t3) => {
        "figure" === e4.type.name && i2.push({ pos: t3, node: e4 });
      }), i2.reverse().forEach((e4) => {
        let { pos: t3, node: n3 } = e4, i3 = null, o2 = null;
        if (n3.forEach((e5) => {
          "image" === e5.type.name ? i3 = e5 : "figcaption" === e5.type.name && (o2 = e5.content);
        }), i3 && r2.nodes.image) try {
          let e5 = { ...i3.attrs, "data-align": n3.attrs.align || i3.attrs["data-align"] || null, showCaption: true }, s2 = r2.nodes.image.create(e5, o2);
          l2.replaceRangeWith(t3, t3 + n3.nodeSize, s2), a2 = true;
        } catch (e5) {
          console.error("Error transforming figure to image:", e5);
        }
      }), a2 ? l2 : null;
    } })];
  } });
  var eb = n(11302), ev = n(47472), ew = n(6554);
  let ey = l.CU.create({ name: eo.G2, inclusive: false, addAttributes: () => ({ "data-insertion-type": { default: null }, "data-copy-source": { default: "unknown" } }), parseHTML: () => [{ tag: "span[data-copy-source]", getAttrs: (e2) => ({ "data-insertion-type": e2.getAttribute("data-insertion-type"), "data-copy-source": e2.getAttribute("data-copy-source") }) }], renderHTML(e2) {
    let { HTMLAttributes: t2 } = e2;
    return ["span", (0, l.KV)(t2, { class: "unknown-copy-source" }), 0];
  }, addProseMirrorPlugins: () => [new r.k_({ props: { handleTextInput(e2, t2) {
    let { state: n2, dispatch: l2 } = e2, { selection: r2 } = n2, a2 = n2.schema.marks[eo.G2];
    if (!a2 || !r2.empty || 0 === t2) return false;
    let i2 = n2.doc.resolve(t2), o2 = i2.nodeBefore, s2 = i2.nodeAfter, c2 = null == o2 ? void 0 : o2.marks.some((e3) => e3.type === a2), d2 = null == s2 ? void 0 : s2.marks.some((e3) => e3.type === a2);
    if (c2 && d2) {
      let e3 = n2.tr;
      e3.removeStoredMark(a2), l2(e3);
    }
    return false;
  } } })] }), ej = function() {
    let { updateInlineCitations: e2, ydoc: t2 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n2 = O(), { documentId: l2 } = (0, h.On)(), { insertCitationsToDocument: r2 } = (0, el.L)();
    return { formattingExtensions: (0, b.useMemo)(() => [en.W.configure({ undoRedo: false, horizontalRule: false, dropcursor: { width: 2 }, link: { openOnClick: false }, listItem: false }), ed, et.oz.configure({ markedOptions: { gfm: true } }), _.A, $.A.configure({ types: ["heading", "paragraph"] }), Y.A, D.Ay.configure({ emojis: D.bH.filter((e3) => !e3.name.includes("regional")), forceFallbackImages: true }), V.configure({ table: { resizable: true, cellMinWidth: 120 } }), ef, eg, q.ds.configure({ backgroundColor: { types: ["textStyle"] }, color: { types: ["textStyle"] }, fontFamily: { types: ["textStyle"] }, fontSize: { types: ["textStyle"] }, lineHeight: { types: ["textStyle"] } }), i, s, ev.q, ee.n4, J.A, z.A, U._0, U.L2.configure({ nested: true }), X.f4.configure({ multicolor: true }), ee.LN.configure({ className: "selection" }), ex, eC, c._, eb.NG, S, em, R.configure({ accept: "image/*", maxSize: g.w3, limit: 3, upload: g.f5, onError: (e3) => console.error("Upload failed:", e3) }), Q.Ay.configure({ types: ["table", "paragraph", "bulletList", "orderedList", "taskList", "heading", "blockquote", "codeBlock"], filterTransaction: (e3) => !(0, P.f)(e3) }), K.Ay, n2, ew.y, eu.N.configure({ documentId: l2 || "", updateInlineCitations: e2, insertCitationsToDocument: r2, ydoc: t2, HTMLAttributes: { class: er.A.PAPERPAL_CITATION, translate: "no" } }), ec, ei, ey], [n2, l2, r2, e2, t2]) };
  };
}, 74168: (e, t, n) => {
  "use strict";
  n.d(t, { Op: () => v, s8: () => b, z9: () => x });
  var l = n(80263), r = n(91959), a = n(26513), i = n(51009), o = n(99709), s = n(73231), c = n(27232), d = n(53698), u = n(70690), p = n(80866), m = n(92952), h = n(1241), g = n(317), f = n(53239);
  let x = (0, f.forwardRef)((e2, t2) => {
    let { className: n2, children: r2, ...a2 } = e2;
    return (0, l.jsx)(s.$n, { type: "button", className: n2, "data-style": "ghost", role: "button", tabIndex: -1, "aria-label": "Link", tooltip: "Link", ref: t2, ...a2, children: r2 || (0, l.jsx)(i.q, { className: "tiptap-button-icon" }) });
  });
  x.displayName = "LinkButton";
  let C = (e2) => {
    let { url: t2, setUrl: n2, setLink: i2, removeLink: u2, openLink: m2, isActive: g2 } = e2, f2 = (0, h.D)();
    return (0, l.jsx)(c.Zp, { style: { ...f2 ? { boxShadow: "none", border: 0 } : {} }, children: (0, l.jsx)(c.bw, { style: { ...f2 ? { padding: 0 } : {} }, children: (0, l.jsxs)(c.Vt, { orientation: "horizontal", children: [(0, l.jsx)(d.M, { children: (0, l.jsx)(d.p, { type: "url", placeholder: "Paste a link...", value: t2, onChange: (e3) => n2(e3.target.value), onKeyDown: (e3) => {
      "Enter" === e3.key && (e3.preventDefault(), i2());
    }, autoFocus: true, autoComplete: "off", autoCorrect: "off", autoCapitalize: "off" }) }), (0, l.jsx)(s.e2, { orientation: "horizontal", children: (0, l.jsx)(s.$n, { type: "button", onClick: i2, title: "Apply link", disabled: !t2 && !g2, "data-style": "ghost", children: (0, l.jsx)(r.K, { className: "tiptap-button-icon" }) }) }), (0, l.jsx)(p.w, {}), (0, l.jsxs)(s.e2, { orientation: "horizontal", children: [(0, l.jsx)(s.$n, { type: "button", onClick: m2, title: "Open in new window", disabled: !t2 && !g2, "data-style": "ghost", children: (0, l.jsx)(a.p, { className: "tiptap-button-icon" }) }), (0, l.jsx)(s.$n, { type: "button", onClick: u2, title: "Remove link", disabled: !t2 && !g2, "data-style": "ghost", children: (0, l.jsx)(o.u, { className: "tiptap-button-icon" }) })] })] }) }) });
  }, b = (e2) => {
    let { editor: t2 } = e2, n2 = (0, m.No)({ editor: t2 });
    return (0, l.jsx)(C, { ...n2 });
  }, v = (0, f.forwardRef)((e2, t2) => {
    let { editor: n2, hideWhenUnavailable: r2 = false, onSetLink: a2, onOpenChange: i2, autoOpenOnLinkActive: o2 = true, onClick: s2, children: c2, ...d2 } = e2, { editor: p2 } = (0, g.l)(n2), [h2, b2] = (0, f.useState)(false), { isVisible: v2, canSet: w, isActive: y, url: j, setUrl: I, setLink: N, removeLink: k, openLink: R, label: E, Icon: S } = (0, m.No)({ editor: p2, hideWhenUnavailable: r2, onSetLink: a2 }), M = (0, f.useCallback)((e3) => {
      b2(e3), null == i2 || i2(e3);
    }, [i2]), L = (0, f.useCallback)(() => {
      N(), b2(false);
    }, [N]), A = (0, f.useCallback)((e3) => {
      null == s2 || s2(e3), e3.defaultPrevented || b2(!h2);
    }, [s2, h2]);
    return ((0, f.useEffect)(() => {
      o2 && y && b2(true);
    }, [o2, y]), v2) ? (0, l.jsxs)(u.AM, { open: h2, onOpenChange: M, children: [(0, l.jsx)(u.Wv, { asChild: true, children: (0, l.jsx)(x, { disabled: !w, "data-active-state": y ? "on" : "off", "data-disabled": !w, "aria-label": E, "aria-pressed": y, onClick: A, ...d2, ref: t2, children: null != c2 ? c2 : (0, l.jsx)(S, { className: "tiptap-button-icon" }) }) }), (0, l.jsx)(u.hl, { children: (0, l.jsx)(C, { url: j, setUrl: I, setLink: L, removeLink: k, openLink: R, isActive: y }) })] }) : null;
  });
  v.displayName = "LinkPopover";
}, 74270: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => v });
  var l = n(30689), r = n(50309), a = n(10089), i = n(66381), o = n(78773), s = n(81713), c = n(78370);
  let d = () => {
    let { webApiClient: e2 } = (0, c.p)();
    return async function(t2, n2) {
      return await e2.post("/api/v3/synonyms/".concat(t2), n2).then(s.C.parse);
    };
  };
  var u = n(72619), p = n(75735), m = n(94141), h = n(75568), g = n(77816), f = n(93275), x = n(88002), C = n(53239);
  let b = "".concat("https://edit-api.paperpal.com", "/api"), v = () => {
    let e2 = (0, C.useRef)(void 0), t2 = (0, C.useRef)({}), { getSynonyms: n2 } = (function() {
      let e3 = d();
      return { getSynonyms: (0, o.useMutation)({ mutationFn: (t3) => e3(t3.sessionId, t3.input) }).mutateAsync };
    })(), { getTranslation: s2, updateLastUsedLanguage: v2 } = (function() {
      let { webApiClient: e3 } = (0, c.p)(), { updateLastUsedLanguage: t3 } = (0, p.x)();
      return { getTranslation: async function(t4, n3) {
        return e3.post("/api/v2/session/".concat(t4, "/translate"), n3).then(u.Pu.parse);
      }, updateLastUsedLanguage: t3 };
    })(), { fetchRewriteResponse: w, fetchWriteResponse: y } = (0, m.b)(), { updateSubscriptionQuery: j } = (0, h.U)(), { incTranslationsRequested: I } = (0, g.C)(), { documentId: N, sessionId: k } = (0, r.On)(), R = (0, C.useCallback)(async (n3) => {
      var l2, r2;
      let { option: { textOptions: o2, action: s3, text: c2, editor: d2 } } = n3, u2 = null == d2 ? void 0 : d2.storage.uiState;
      u2.requestId = void 0, u2.processedFinalText = "";
      let p2 = "complete" === s3 ? i.vI.KEEP_WRITING : o2.tone, m2 = o2.regenerate, h2 = o2.tone ? (function(e3) {
        switch (true) {
          case i.Oe.includes(e3):
            return null == e3 ? void 0 : e3.toLowerCase();
          case i.kz.includes(e3):
            switch (e3) {
              case i.vI.TRIM_LESS:
                return i.Cm.SLIGHT;
              case i.vI.TRIM_MODERATE:
                return i.Cm.MODERATE;
              default:
                return i.Cm.SIGNIFICANT;
            }
          case e3 === i.vI.IMPROVE_FLUENCY:
            return i.Cm.FLUENCY;
          case e3 === i.vI.SIMPLIFY:
            return i.Cm.SIMPLIFY;
          default:
            return;
        }
      })(o2.tone) : "";
      if (!m2 && "complete" !== s3) {
        e2.current = void 0;
        let n4 = Object.keys(t2.current).length > 0, l3 = p2 in t2.current;
        n4 && (l3 ? t2.current[p2] = "" : t2.current = {});
      }
      let g2 = [], C2 = null != (l2 = o2.context) ? l2 : [];
      "complete" === s3 && (g2 = null != (r2 = null == C2 ? void 0 : C2.map((e3) => e3.citationId).filter((e3) => !!e3)) ? r2 : []);
      let v3 = "restructure" === s3 ? i.O5.ACADEMIC_TONE : "shorten" === s3 ? i.O5.TRIM : "complete" === s3 ? i.O5.WRITE : i.O5.PARAPHRASE, I2 = (0, a.T)(p2);
      if (I2 && 0 === Object.keys(t2.current).length) {
        let { features: e3 } = I2;
        e3.forEach((e4) => {
          void 0 === t2.current[e4] && (t2.current[e4] = "");
        });
      }
      let R2 = t2.current && t2.current[p2] ? t2.current[p2] : e2.current, E = "complete" === s3 ? await y({ sessionId: k, userContext: m2 ? "" : c2, query: o2.tone, userCitationIds: g2, conversationId: m2 ? R2 : void 0, source: i.UG.INLINE_EDITOR }) : await w(v3, R2 ? { submissionId: parseInt(R2, 10), source: i.UG.INLINE_EDITOR } : { documentId: N, sessionId: k, input: c2, source: i.UG.INLINE_EDITOR, writingMode: h2 });
      if (!E) throw console.error("TipTap Error: generateStreamResponse"), Error("Someting went wrong");
      e2.current = "".concat(E.submissionId), t2.current[p2] || (t2.current[p2] = E.submissionId.toString()), u2.requestId = E.requestId;
      let S = v3 === i.O5.WRITE ? "".concat(b, "/v3/write/sse?requestId=").concat(E.requestId) : v3 === i.O5.TRIM ? "".concat(b, "/v2/trim/sse?requestId=").concat(E.requestId) : "".concat(b, "/v1/gen-ai/sse?requestId=").concat(E.requestId, "&feature=").concat(v3), M = new TextEncoder();
      return new ReadableStream({ async start(n4) {
        try {
          await (0, x.a)({ url: S, onError: (e3) => {
            console.error("Inline SSE error:", JSON.stringify(e3)), u2.processedFinalText = "", n4.error(e3);
          }, onSuccess: (l3) => {
            try {
              let a2 = f.L.parse(JSON.parse(l3));
              if (a2.text) {
                let e3 = M.encode(a2.text);
                n4.enqueue(e3);
              }
              if (a2.is_last_event || "stop" === a2.finish_reason) {
                if (u2 && a2.processed_final_text && (u2.processedFinalText = a2.processed_final_text), "complete" === s3) {
                  var r3;
                  e2.current = a2.conversation_id, t2.current[p2] = null != (r3 = a2.conversation_id) ? r3 : "";
                }
                j(E.balance), n4.close();
              }
              return a2.text;
            } catch (e3) {
              console.error("Error parsing message:", e3), n4.error(e3);
            }
          } });
          try {
            n4.close();
          } catch (e3) {
          }
        } catch (e3) {
          console.error("Stream error:", e3), u2.processedFinalText = "", n4.error(e3);
        }
      } });
    }, [N, w, y, k, j]);
    return { generatePlainResponse: (0, C.useCallback)(async (e3) => {
      let { option: t3 } = e3, { textOptions: { language: r2, tone: a2 }, text: o2, action: c2 } = t3;
      if ("translate" === c2 && r2) {
        I();
        let e4 = await s2(k, { text: o2, targetLanguage: r2, ignoreHtml: true, source: i.UG.INLINE_EDITOR });
        if (!e4) throw Error("Something went wrong");
        return j(e4.balance), v2(r2), e4.target.text;
      }
      if ("simplify" === c2 && a2) {
        let e4 = await n2({ sessionId: k, input: { context: o2, selectedWordIndex: JSON.parse(a2), source: i.UG.INLINE_EDITOR } });
        if (!e4) throw Error("Something went wrong");
        return j(e4.balance), e4.synonyms.join(l.Fp);
      }
      return null;
    }, [I, s2, k, j, v2, n2]), generateStreamResponse: R };
  };
}, 75440: (e, t, n) => {
  "use strict";
  function l(e2) {
    let t2 = [], n2 = "";
    for (let l2 of e2) !(function(e3) {
      var t3;
      let n3 = null != (t3 = e3.codePointAt(0)) ? t3 : 0;
      return n3 >= 19968 && n3 <= 40959 || n3 >= 13312 && n3 <= 19903 || n3 >= 131072 && n3 <= 173791 || n3 >= 12352 && n3 <= 12447 || n3 >= 12448 && n3 <= 12543 || n3 >= 44032 && n3 <= 55215 || n3 >= 4352 && n3 <= 4607 || n3 >= 3584 && n3 <= 3711;
    })(l2) ? /\s/.test(l2) ? (n2 && (t2.push(n2), n2 = ""), t2.length && " " !== t2[t2.length - 1] && t2.push(" ")) : n2 += l2 : (n2 && (t2.push(n2), n2 = ""), t2.push(l2));
    return n2 && t2.push(n2), t2.filter(Boolean);
  }
  function r(e2, t2) {
    let n2 = e2.trim(), r2 = t2.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim(), a = l(n2), i = l(r2);
    if (!a.length && !i.length) return [];
    if (!a.length) return [{ type: "add", text: r2 }];
    if (!i.length) return [{ type: "remove", text: n2 }];
    let o = a.length, s = i.length;
    if (o * s > 9e5) return console.error("Error in GenAI: Input too large : ", e2), [{ type: "keep", text: r2 }];
    let c = Array.from({ length: o + 1 }, () => Array(s + 1).fill(0));
    for (let e3 = 1; e3 <= o; e3++) for (let t3 = 1; t3 <= s; t3++) c[e3][t3] = a[e3 - 1] === i[t3 - 1] ? c[e3 - 1][t3 - 1] + 1 : Math.max(c[e3 - 1][t3], c[e3][t3 - 1]);
    let d = [], u = o, p = s;
    for (; u > 0 || p > 0; ) 0 === u ? (d.unshift({ type: "add", token: i[p - 1] }), p--) : 0 === p ? (d.unshift({ type: "remove", token: a[u - 1] }), u--) : a[u - 1] === i[p - 1] ? (d.unshift({ type: "keep", token: a[u - 1] }), u--, p--) : c[u - 1][p] >= c[u][p - 1] ? (d.unshift({ type: "remove", token: a[u - 1] }), u--) : (d.unshift({ type: "add", token: i[p - 1] }), p--);
    let m = [];
    for (let { type: e3, token: t3 } of d) {
      let n3 = m[m.length - 1];
      n3 && n3.type === e3 ? n3.text += t3 : m.push({ type: e3, text: t3 });
    }
    return m;
  }
  n.d(t, { o: () => r });
}, 75450: (e, t, n) => {
  "use strict";
  n.d(t, { P: () => x });
  var l = n(80263), r = n(90802), a = n(52394), i = n(72904), o = n(53239), s = n(317);
  let c = (e2, t2, n2, l2) => {
    var r2;
    let a2 = null == (r2 = t2.posAtCoords({ left: n2, top: l2 })) ? void 0 : r2.pos;
    if (!a2) return null;
    let o2 = e2.doc.resolve(a2);
    return (0, i.KW)(o2);
  }, d = (e2, t2) => {
    if (!(t2 instanceof i.rn)) return null;
    let n2 = [];
    if (t2.forEachCell((t3, l3) => {
      let r2 = e2.nodeDOM(l3);
      r2 && n2.push(r2);
    }), 0 === n2.length) return null;
    let l2 = { left: 1 / 0, top: 1 / 0, right: -1 / 0, bottom: -1 / 0 };
    return n2.forEach((e3) => {
      let t3 = e3.getBoundingClientRect();
      l2.left = Math.min(l2.left, t3.left), l2.top = Math.min(l2.top, t3.top), l2.right = Math.max(l2.right, t3.right), l2.bottom = Math.max(l2.bottom, t3.bottom);
    }), new DOMRect(l2.left, l2.top, l2.right - l2.left, l2.bottom - l2.top);
  }, u = (e2, t2) => {
    let n2 = e2.nodeDOM(t2);
    if (!n2) return null;
    let l2 = n2.getBoundingClientRect();
    return new DOMRect(l2.left, l2.top, l2.width, l2.height);
  }, p = (e2) => ({ getBoundingClientRect: () => e2 }), m = (e2, t2, n2) => {
    let l2 = { topLeft: null, topRight: null, bottomLeft: null, bottomRight: null }, r2 = (e3, t3) => 5 > Math.abs(e3 - t3);
    return t2.forEachCell((t3, a2) => {
      let i2 = e2.nodeDOM(a2);
      if (!i2) return;
      let o2 = i2.getBoundingClientRect();
      r2(o2.left, n2.left) && r2(o2.top, n2.top) && (l2.topLeft = a2), r2(o2.right, n2.right) && r2(o2.top, n2.top) && (l2.topRight = a2), r2(o2.left, n2.left) && r2(o2.bottom, n2.bottom) && (l2.bottomLeft = a2), r2(o2.right, n2.right) && r2(o2.bottom, n2.bottom) && (l2.bottomRight = a2);
    }), l2;
  }, h = (e2, t2, n2, l2) => {
    if (!l2) return null;
    let r2 = m(e2, t2, n2)[{ tl: "bottomRight", tr: "bottomLeft", bl: "topRight", br: "topLeft" }[l2]];
    return r2 ? { pos: r2 } : null;
  }, g = () => ({ position: "absolute", width: 15, height: 15, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent", pointerEvents: "auto", zIndex: 10 }), f = function(e2, t2) {
    let n2 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    return { ...g(), ...{ tl: { top: -7.5, left: -7.5, cursor: n2 ? "default" : "nwse-resize" }, tr: { top: -7.5, right: -7.5, cursor: n2 ? "default" : "nesw-resize" }, bl: { bottom: -7.5, left: -7.5, cursor: n2 ? "default" : "nesw-resize" }, br: { bottom: -7.5, right: -7.5, cursor: n2 ? "default" : "nwse-resize" } }[e2], opacity: n2 ? 0.3 : t2 ? 1 : 0.5, pointerEvents: n2 ? "none" : "auto" };
  }, x = (e2) => {
    let { editor: t2, cellMenu: n2, showResizeHandles: m2 = true, onMenuOpenChange: g2 } = e2, { editor: x2 } = (0, s.l)(t2), [C, b] = (0, o.useState)(true), [v, w] = (0, o.useState)(null), [y, j] = (0, o.useState)(null), [I, N] = (0, o.useState)(null), [k, R] = (0, o.useState)(false), E = (0, o.useRef)(null), S = (0, o.useRef)(null), M = (0, o.useRef)(null), { refs: L, floatingStyles: A, update: H } = (0, r.we)({ placement: "top-start" });
    (0, o.useEffect)(() => {
      if (v) {
        let e3 = p(v);
        L.setPositionReference(e3);
      }
    }, [v, L]);
    let T = (0, o.useCallback)(() => {
      if (!x2) return;
      let { selection: e3 } = x2.state;
      if (e3 instanceof i.rn) {
        let t4 = d(x2.view, e3);
        if (!t4) {
          b(false), w((e4) => e4 ? null : e4);
          return;
        }
        w((e4) => (0, a.J6)(e4, t4) ? e4 : t4), b(true);
        return;
      }
      let { $anchor: t3 } = e3, n3 = (0, i.KW)(t3);
      if (n3) {
        let e4 = u(x2.view, n3.pos);
        if (e4) {
          w((t4) => (0, a.J6)(t4, e4) ? t4 : e4), b(true);
          return;
        }
      }
      b(false), w((e4) => e4 ? null : e4);
    }, [x2]);
    !(function(e3, t3) {
      let n3 = (0, o.useRef)(null), l2 = (0, o.useCallback)(() => {
        null !== n3.current && (cancelAnimationFrame(n3.current), n3.current = null);
      }, []), r2 = (0, o.useCallback)(() => {
        if (null !== n3.current) return;
        let r3 = () => {
          let a2 = i.QQ.getState(e3.state), o2 = !!(null == a2 ? void 0 : a2.dragging);
          t3(), o2 ? n3.current = requestAnimationFrame(r3) : (l2(), t3());
        };
        n3.current = requestAnimationFrame(r3);
      }, [e3, t3, l2]);
      (0, o.useEffect)(() => {
        if (!e3) return;
        let n4 = (e4) => {
          let { transaction: n5 } = e4;
          t3();
          let a2 = n5.getMeta(i.QQ);
          a2 && (Object.prototype.hasOwnProperty.call(a2, "setDragging") && a2.setDragging && r2(), Object.prototype.hasOwnProperty.call(a2, "setDragging") && null === a2.setDragging && (l2(), t3()), Object.prototype.hasOwnProperty.call(a2, "setHandle") && t3());
        };
        return e3.on("transaction", n4), () => {
          e3.off("transaction", n4), l2();
        };
      }, [e3, r2, l2, t3]);
    })(x2, T), (0, o.useEffect)(() => {
      H && v && H();
    }, [H, v]);
    let Z = (0, o.useCallback)((e3) => (t3) => {
      if (!x2 || !e3 || !v || k || !m2) return;
      t3.preventDefault(), t3.stopPropagation();
      let { selection: n3 } = x2.state, l2 = null;
      if (n3 instanceof i.rn) l2 = n3;
      else {
        let { $anchor: e4 } = n3, t4 = (0, i.KW)(e4);
        if (t4) try {
          l2 = i.rn.create(x2.state.doc, t4.pos, t4.pos);
        } catch (e5) {
          console.warn("Could not create single cell selection for resize:", e5);
          return;
        }
      }
      if (!l2) return;
      let r2 = h(x2.view, l2, v, e3);
      if (!r2) return;
      j(e3), S.current = e3, E.current = r2.pos;
      let o2 = (e4) => {
        if (!x2 || null === E.current) return;
        let t4 = (0, a.yT)(e4.target);
        if (!t4 || "cell" !== t4.type) return;
        let n4 = c(x2.state, x2.view, e4.clientX, e4.clientY);
        if (n4) try {
          let e5 = i.rn.create(x2.state.doc, E.current, n4.pos), t5 = x2.state.tr.setSelection(e5);
          x2.view.dispatch(t5);
        } catch (e5) {
          console.warn("Invalid cell selection during resize:", e5);
        }
      }, s2 = () => {
        j(null), S.current = null, E.current = null, window.removeEventListener("mousemove", o2), window.removeEventListener("mouseup", s2);
      };
      window.addEventListener("mousemove", o2), window.addEventListener("mouseup", s2);
    }, [x2, v, k, m2]), V = (0, o.useCallback)(() => {
      if (!x2) return void N(null);
      let e3 = (0, a.VI)(x2);
      if (!e3) return void N(null);
      N((t3) => {
        let n3 = x2.view.nodeDOM(e3.pos);
        return t3 === n3 ? t3 : n3;
      });
    }, [x2]), B = (0, o.useCallback)((e3) => {
      R(e3), null == g2 || g2(e3);
    }, [g2]);
    return ((0, o.useEffect)(() => {
      if (!x2) return;
      let e3 = () => {
        T(), V();
      };
      return x2.on("selectionUpdate", e3), T(), V(), () => {
        x2.off("selectionUpdate", e3);
      };
    }, [x2, T, V]), (0, o.useEffect)(() => {
      let e3 = null == I ? void 0 : I.querySelector(".table-selection-overlay-container");
      M.current = null != e3 ? e3 : null;
    }, [I]), C && v && x2) ? (0, l.jsx)(r.XF, { root: M.current, children: (0, l.jsx)("div", { ref: L.setFloating, style: { ...A, pointerEvents: "none", zIndex: 10 }, children: (0, l.jsxs)("div", { className: "tiptap-table-selection-overlay", children: [(0, l.jsx)("div", { style: { position: "absolute", width: v.width, height: v.height, zIndex: 2, borderRadius: 2, top: 0, left: 0 } }), (0, l.jsxs)("div", { style: { position: "absolute", width: v.width, height: v.height, border: "2px solid var(--tt-brand-color-400)", borderRadius: 2, zIndex: 3, top: 0, left: 0 }, children: [n2 ? (0, l.jsx)("span", { onMouseDown: (e3) => e3.stopPropagation(), style: { pointerEvents: "auto" }, children: (0, l.jsx)(n2, { onOpenChange: B, editor: x2, onResizeStart: Z }) }) : null, m2 && (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { style: f("tl", !y || "tl" === y, k), onMouseDown: Z("tl") }), (0, l.jsx)("div", { style: f("tr", !y || "tr" === y, k), onMouseDown: Z("tr") }), (0, l.jsx)("div", { style: f("bl", !y || "bl" === y, k), onMouseDown: Z("bl") }), (0, l.jsx)("div", { style: f("br", !y || "br" === y, k), onMouseDown: Z("br") })] })] })] }) }) }) : null;
  };
}, 75735: (e, t, n) => {
  "use strict";
  n.d(t, { Q: () => s, x: () => c });
  var l = n(78773), r = n(72619), a = n(53239), i = n(78370);
  let o = () => {
    let { webApiClient: e2 } = (0, i.p)();
    return async function() {
      return await e2.get("/api/v4/translation/languages").then(r.jB.parse);
    };
  };
  function s() {
    let e2 = o();
    return { supportedLanguageList: (0, l.useQuery)({ queryKey: ["language-list"], queryFn: e2, staleTime: 36e5 }).data };
  }
  function c() {
    let e2 = (0, l.useQueryClient)();
    return { updateLastUsedLanguage: (0, a.useCallback)((t2) => {
      let n2 = (e3) => {
        if (!e3) return e3;
        let n3 = [...e3.supportedLanguages.filter((e4) => e4 !== t2)], l2 = Array.from(/* @__PURE__ */ new Set([t2, ...e3.recentlyUsed])).slice(0, 3);
        return { ...e3, supportedLanguages: n3, recentlyUsed: l2 };
      };
      e2.setQueryData(["language-list"], n2), e2.setQueryData(["translation-supported-languages"], n2);
    }, [e2]) };
  }
}, 76272: (e, t, n) => {
  "use strict";
  n.d(t, { jB: () => d });
  var l = n(14455), r = n(68102), a = n(30131), i = n(12029), o = n(33802), s = n(31951);
  new a.hs("decorateLanguageSuggestions");
  let c = new a.hs("decorateLanguageSuggestionPlugin"), d = r.YY.create({ name: "decorateLanguageSuggestions", addOptions: () => ({ decorationClass: "search-result", disableRegex: true }), addStorage: () => ({ suggestions: [] }), addCommands: () => ({ setDecoration: (e2) => (t2) => {
    let { editor: n2 } = t2;
    return n2.storage.decorateLanguageSuggestions.suggestions = e2, false;
  } }), addProseMirrorPlugins() {
    let { handleRedirect: e2 } = this.options, t2 = this.editor;
    return [new a.k_({ key: c, state: { init: () => i.zF.empty, apply(e3, n2, r2, a2) {
      let { suggestions: c2 } = t2.storage.decorateLanguageSuggestions;
      var d2 = a2, u = t2.view, p = c2;
      let { doc: m } = d2, h = [];
      return p ? (m.descendants((e4, t3) => {
        var n3, r3, a3;
        if (!e4.isText && !e4.textContent) return;
        let c3 = { text: "", citations: [] };
        for (let t4 of null != (n3 = e4.children) ? n3 : []) t4.isText ? c3.text += null != (a3 = t4.text) ? a3 : "" : t4.type.name === o.A.PAPERPAL_CITATION && (null == (r3 = t4.attrs) ? void 0 : r3.label) && (c3.text += (0, s.hb)(t4.attrs.label), c3.citations.find((e5) => e5.attrs.label === t4.attrs.label) || c3.citations.push(t4.toJSON()));
        let d3 = c3.citations.map((e5) => (0, s.hb)(e5.attrs.label)), u2 = d3.reduce((e5, t4) => e5.split(t4).join(""), c3.text);
        p.filter((e5) => e5.text && c3.text.includes(e5.text)).map((e5) => {
          var t4;
          let n4 = c3.citations.filter((t5) => {
            var n5;
            let l2 = (0, s.hb)(t5.attrs.label);
            return (null == (n5 = e5.text) ? void 0 : n5.includes(l2)) && "" !== l2;
          }).map((e6) => ({ text: (0, s.hb)(e6.attrs.label), html: "" })), r4 = (0, l.B)(null != (t4 = e5.text) ? t4 : "", e5.languageSuggestions, n4);
          return { ...e5, newUpdatedText: r4.updatedSentence, languageSuggestions: r4.updatedSuggestions };
        }).forEach((e5) => {
          if (!(null == e5 ? void 0 : e5.newUpdatedText) || !c3 || !(null == e5 ? void 0 : e5.text)) return;
          let n4 = e5.newUpdatedText, l2 = c3.text.indexOf(e5.text), r4 = c3.text.substring(0, l2), a4 = d3.reduce((e6, t4) => {
            let n5 = r4.split(t4).length - 1;
            return e6 + (n5 > 0 ? n5 : 0);
          }, 0), o2 = u2.indexOf(n4);
          for (; -1 !== o2; ) {
            var s2;
            null == (s2 = e5.languageSuggestions) || s2.forEach((e6) => {
              let n5 = t3 + o2 + e6.start + 1 + a4, l3 = t3 + o2 + e6.end + 1 + a4;
              h.push(i.NZ.inline(n5, l3, { class: "suggestion-highlighted", nodeName: "paperpal-".concat(e6.id), attributes: "paperpal-".concat(e6.id) }));
            }), o2 = u2.indexOf(n4, o2 + n4.length);
          }
        });
      }), i.zF.create(m, h)) : i.zF.empty;
    } }, props: { decorations(e3) {
      return this.getState(e3);
    }, handleDOMEvents: { click(t3, n2) {
      var l2;
      return null != n2 && null != (l2 = n2.target) && !!l2.closest(".suggestion-highlighted") && (e2 && e2("language"), true);
    } } } })];
  } });
}, 77262: () => {
}, 77494: (e, t, n) => {
  "use strict";
  n.d(t, { Y: () => u });
  var l = n(80263), r = n(11546), a = n(73231), i = n(80843);
  n(15692);
  var o = n(317), s = n(96610), c = n(53239);
  function d(e2) {
    let { shortcutKeys: t2 = i.SP } = e2;
    return (0, l.jsx)(r.E, { children: (0, s.wi)({ shortcutKeys: t2 }) });
  }
  let u = (0, c.forwardRef)((e2, t2) => {
    let { editor: n2, highlightColor: r2, text: s2, hideWhenUnavailable: u2 = false, mode: p = "mark", onApplied: m, showShortcut: h = false, onClick: g, children: f, style: x, ...C } = e2, { editor: b } = (0, o.l)(n2), { isVisible: v, canColorHighlight: w, isActive: y, handleColorHighlight: j, label: I, shortcutKeys: N } = (0, i.Ji)({ editor: b, highlightColor: r2, label: s2 || "Toggle highlight (".concat(r2, ")"), hideWhenUnavailable: u2, mode: p, onApplied: m }), k = (0, c.useCallback)((e3) => {
      null == g || g(e3), e3.defaultPrevented || j();
    }, [j, g]), R = (0, c.useMemo)(() => ({ ...x, "--highlight-color": r2 }), [r2, x]);
    return v ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", "data-active-state": y ? "on" : "off", role: "button", tabIndex: -1, disabled: !w, "data-disabled": !w, "aria-label": I, "aria-pressed": y, tooltip: I, onClick: k, style: R, ...C, ref: t2, children: null != f ? f : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-button-highlight", style: { "--highlight-color": r2 } }), s2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: s2 }), h && (0, l.jsx)(d, { shortcutKeys: N })] }) }) : null;
  });
  u.displayName = "ColorHighlightButton";
}, 77791: (e, t, n) => {
  "use strict";
  n.d(t, { K: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M2 5C2 3.34315 3.34315 2 5 2H19C20.6569 2 22 3.34315 22 5V19C22 20.6569 20.6569 22 19 22H5C3.34315 22 2 20.6569 2 19V5ZM4 5C4 4.44772 4.44772 4 5 4H11V8H4V5ZM4 10H11V14H4V10ZM20 14V10H13V14H20ZM13 16H20V19C20 19.5523 19.5523 20 19 20H13V16ZM11 16V20H5C4.44772 20 4 19.5523 4 19V16H11ZM13 8H20V5C20 4.44772 19.5523 4 19 4H13V8Z", fill: "currentColor" }) });
  });
  r.displayName = "TableIcon";
}, 78295: (e, t, n) => {
  "use strict";
  n.d(t, { Cc: () => h, Xd: () => m, m_: () => d });
  var l = n(81012), r = n(90195), a = n(30800), i = n(56649), o = n(317), s = n(96610), c = n(53239);
  let d = { left: "mod+shift+l", center: "mod+shift+e", right: "mod+shift+r", justify: "mod+shift+j" }, u = { left: a.S, center: l.k, right: i.n, justify: r.x }, p = { left: "Align left", center: "Align center", right: "Align right", justify: "Align justify" };
  function m(e2, t2) {
    return !(!e2 || !e2.isEditable || !(0, s.xU)(e2, "textAlign") || (0, s.ee)(e2, ["image", "horizontalRule"])) && e2.can().setTextAlign(t2);
  }
  function h(e2) {
    let { editor: t2, align: n2, hideWhenUnavailable: l2 = false, onAligned: r2 } = e2, { editor: a2 } = (0, o.l)(t2), [i2, h2] = (0, c.useState)(true), g = m(a2, n2), f = !!a2 && !!a2.isEditable && a2.isActive({ textAlign: n2 });
    return (0, c.useEffect)(() => {
      if (!a2) return;
      let e3 = () => {
        h2((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3, align: l3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, s.xU)(t3, "textAlign") && (!n3 || !!t3.isActive("code") || m(t3, l3));
        })({ editor: a2, align: n2, hideWhenUnavailable: l2 }));
      };
      return e3(), a2.on("selectionUpdate", e3), () => {
        a2.off("selectionUpdate", e3);
      };
    }, [a2, l2, n2]), { isVisible: i2, isActive: f, handleTextAlign: (0, c.useCallback)(() => {
      if (!a2) return false;
      let e3 = (function(e4, t3) {
        if (!e4 || !e4.isEditable || !m(e4, t3)) return false;
        let n3 = e4.chain().focus();
        return "setTextAlign" in n3 && n3.setTextAlign(t3).run();
      })(a2, n2);
      return e3 && (null == r2 || r2()), e3;
    }, [a2, n2, r2]), canAlign: g, label: p[n2], shortcutKeys: d[n2], Icon: u[n2] };
  }
}, 78876: (e, t, n) => {
  "use strict";
  n.d(t, { l: () => g });
  var l = n(80263), r = n(11546), a = n(73231), i = n(53239);
  let o = (0, i.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M20 2C20 1.44772 19.5523 1 19 1C18.4477 1 18 1.44772 18 2V4H16C15.4477 4 15 4.44772 15 5C15 5.55228 15.4477 6 16 6H18V8C18 8.55228 18.4477 9 19 9C19.5523 9 20 8.55228 20 8V6H22C22.5523 6 23 5.55228 23 5C23 4.44772 22.5523 4 22 4H20V2ZM5 4C4.73478 4 4.48043 4.10536 4.29289 4.29289C4.10536 4.48043 4 4.73478 4 5V19C4 19.2652 4.10536 19.5196 4.29289 19.7071C4.48043 19.8946 4.73478 20 5 20H5.58579L14.379 11.2068C14.9416 10.6444 15.7045 10.3284 16.5 10.3284C17.2955 10.3284 18.0584 10.6444 18.621 11.2068L20 12.5858V12C20 11.4477 20.4477 11 21 11C21.5523 11 22 11.4477 22 12V14.998C22 14.9994 22 15.0007 22 15.002V19C22 19.7957 21.6839 20.5587 21.1213 21.1213C20.5587 21.6839 19.7957 22 19 22H6.00219C6.00073 22 5.99927 22 5.99781 22H5C4.20435 22 3.44129 21.6839 2.87868 21.1213C2.31607 20.5587 2 19.7957 2 19V5C2 4.20435 2.31607 3.44129 2.87868 2.87868C3.44129 2.31607 4.20435 2 5 2H12C12.5523 2 13 2.44772 13 3C13 3.55228 12.5523 4 12 4H5ZM8.41422 20H19C19.2652 20 19.5196 19.8946 19.7071 19.7071C19.8946 19.5196 20 19.2652 20 19V15.4142L17.207 12.6212C17.0195 12.4338 16.7651 12.3284 16.5 12.3284C16.2349 12.3284 15.9806 12.4337 15.7931 12.6211L8.41422 20ZM6.87868 6.87868C7.44129 6.31607 8.20435 6 9 6C9.79565 6 10.5587 6.31607 11.1213 6.87868C11.6839 7.44129 12 8.20435 12 9C12 9.79565 11.6839 10.5587 11.1213 11.1213C10.5587 11.6839 9.79565 12 9 12C8.20435 12 7.44129 11.6839 6.87868 11.1213C6.31607 10.5587 6 9.79565 6 9C6 8.20435 6.31607 7.44129 6.87868 6.87868ZM9 8C8.73478 8 8.48043 8.10536 8.29289 8.29289C8.10536 8.48043 8 8.73478 8 9C8 9.26522 8.10536 9.51957 8.29289 9.70711C8.48043 9.89464 8.73478 10 9 10C9.26522 10 9.51957 9.89464 9.70711 9.70711C9.89464 9.51957 10 9.26522 10 9C10 8.73478 9.89464 8.48043 9.70711 8.29289C9.51957 8.10536 9.26522 8 9 8Z", fill: "currentColor" }) });
  });
  o.displayName = "ImagePlusIcon";
  var s = n(1241), c = n(317), d = n(96610), u = n(34556);
  let p = "mod+shift+i";
  function m(e2) {
    return !!e2 && !!e2.isEditable && !!(0, d.xU)(e2, "imageUpload") && e2.can().insertContent({ type: "imageUpload" });
  }
  function h(e2) {
    let { shortcutKeys: t2 = p } = e2;
    return (0, l.jsx)(r.E, { children: (0, d.wi)({ shortcutKeys: t2 }) });
  }
  let g = (0, i.forwardRef)((e2, t2) => {
    let { editor: n2, text: r2, hideWhenUnavailable: g2 = false, onInserted: f, showShortcut: x = false, onClick: C, icon: b, children: v, ...w } = e2, { editor: y } = (0, c.l)(n2), { isVisible: j, canInsert: I, handleImage: N, label: k, isActive: R, shortcutKeys: E, Icon: S } = (function(e3) {
      let { editor: t3, hideWhenUnavailable: n3 = false, onInserted: l2 } = e3 || {}, { editor: r3 } = (0, c.l)(t3), a2 = (0, s.D)(), [h2, g3] = (0, i.useState)(true), f2 = m(r3), x2 = !!r3 && !!r3.isEditable && r3.isActive("imageUpload");
      (0, i.useEffect)(() => {
        if (!r3) return;
        let e4 = () => {
          g3((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4 } = e5;
            return !!t4 && !!t4.isEditable && !!(0, d.xU)(t4, "imageUpload") && (!n4 || !!t4.isActive("code") || m(t4));
          })({ editor: r3, hideWhenUnavailable: n3 }));
        };
        return e4(), r3.on("selectionUpdate", e4), () => {
          r3.off("selectionUpdate", e4);
        };
      }, [r3, n3]);
      let C2 = (0, i.useCallback)(() => {
        if (!r3) return false;
        let e4 = (function(e5) {
          if (!e5 || !e5.isEditable || !m(e5)) return false;
          try {
            return e5.chain().focus().insertContent({ type: "imageUpload" }).run();
          } catch (e6) {
            return false;
          }
        })(r3);
        return e4 && (null == l2 || l2()), e4;
      }, [r3, l2]);
      return (0, u.vC)(p, (e4) => {
        e4.preventDefault(), C2();
      }, { enabled: h2 && f2, enableOnContentEditable: !a2, enableOnFormTags: true }), { isVisible: h2, isActive: x2, handleImage: C2, canInsert: f2, label: "Add image", shortcutKeys: p, Icon: o };
    })({ editor: y, hideWhenUnavailable: g2, onInserted: f }), M = (0, i.useCallback)((e3) => {
      null == C || C(e3), e3.defaultPrevented || N();
    }, [N, C]);
    return j ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", "data-active-state": R ? "on" : "off", role: "button", tabIndex: -1, disabled: !I, "data-disabled": !I, "aria-label": k, "aria-pressed": R, tooltip: k, onClick: M, ...w, ref: t2, children: null != v ? v : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(null != b ? b : S, { className: "tiptap-button-icon" }), r2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: r2 }), x && (0, l.jsx)(h, { shortcutKeys: E })] }) }) : null;
  });
  g.displayName = "ImageUploadButton";
}, 79113: () => {
}, 79174: () => {
}, 79404: (e, t, n) => {
  "use strict";
  n.d(t, { Wt: () => f, fV: () => C, G: () => v, vk: () => b, VK: () => m });
  let l = ["boxSizing", "backgroundColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "borderTopStyle", "borderRightStyle", "borderBottomStyle", "borderLeftStyle", "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth", "borderRadius", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "color", "font", "fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing", "textTransform", "textDecoration", "textAlign", "verticalAlign", "whiteSpace", "width", "minWidth", "maxWidth", "height", "minHeight", "maxHeight", "backgroundClip"], r = (e2) => e2.replace(/[A-Z]/g, (e3) => "-".concat(e3.toLowerCase()));
  function a(e2) {
    let t2 = e2.cloneNode(true), n2 = [{ src: e2, dst: t2 }];
    for (; n2.length; ) {
      let { src: e3, dst: t3 } = n2.shift();
      e3 instanceof HTMLElement && t3 instanceof HTMLElement && (function(e4, t4) {
        let n3 = getComputedStyle(e4);
        for (let e5 of l) {
          let l2 = String(e5), a3 = n3.getPropertyValue(r(l2));
          a3 && (t4.style[l2] = a3);
        }
        t4.style.overflow = "hidden", t4.style.textOverflow = "ellipsis", ("" === n3.whiteSpace || "normal" === n3.whiteSpace) && (t4.style.whiteSpace = "nowrap");
      })(e3, t3);
      let a2 = Array.from(e3.children), i2 = Array.from(t3.children), o2 = Math.min(a2.length, i2.length);
      for (let e4 = 0; e4 < o2; e4++) {
        let t4 = a2[e4], l2 = i2[e4];
        t4 && l2 && n2.push({ src: t4, dst: l2 });
      }
    }
    return t2;
  }
  function i(e2, t2) {
    let n2 = getComputedStyle(e2);
    t2.style.borderCollapse = n2.borderCollapse, t2.style.borderSpacing = n2.borderSpacing, t2.style.tableLayout = "fixed", t2.className = e2.className;
  }
  function o(e2, t2) {
    let n2 = e2.getBoundingClientRect();
    n2.width > 0 && (t2.style.width = "".concat(n2.width, "px"), t2.style.maxWidth = "".concat(n2.width, "px"));
  }
  var s = n(52394), c = n(96610), d = n(30131), u = n(72904), p = n(12029);
  let m = new d.hs("tableHandlePlugin");
  class h {
    hideHandles() {
      var e2;
      (null == (e2 = this.state) ? void 0 : e2.show) && (this.state = { ...this.state, show: false, showAddOrRemoveRowsButton: false, showAddOrRemoveColumnsButton: false, colIndex: void 0, rowIndex: void 0, referencePosCell: void 0 }, this.emitUpdate());
    }
    _handleMouseMoveNow(e2) {
      var t2, n2, l2, r2, a2, i2, o2;
      let c2, d2 = (0, s.yT)(e2.target);
      if ((null == d2 ? void 0 : d2.type) === "cell" && "down" === this.mouseState && !(null == (t2 = this.state) ? void 0 : t2.draggingState)) {
        this.mouseState = "selecting", this.hideHandles();
        return;
      }
      if (!d2 || !this.editor.isEditable) return void this.hideHandles();
      let u2 = d2.tbodyNode;
      if (!u2) return;
      let p2 = u2.getBoundingClientRect(), m2 = this.editor.view.posAtCoords({ left: e2.clientX, top: e2.clientY });
      if (!m2) return;
      let h2 = this.editor.view.state.doc.resolve(m2.pos);
      for (let e3 = h2.depth; e3 >= 0; e3--) {
        let t3 = h2.node(e3);
        if ((0, s.hj)(t3)) {
          c2 = { node: t3, pos: 0 === e3 ? 0 : h2.before(e3) };
          break;
        }
      }
      if (!c2 || "table" !== c2.node.type.name) return;
      this.tableElement = this.editor.view.nodeDOM(c2.pos), this.tablePos = c2.pos, this.tableId = c2.node.attrs.id;
      let g2 = (0, s.ZD)(d2.domNode, ".tableWrapper"), f2 = null == g2 ? void 0 : g2.querySelector(".table-controls");
      if ("wrapper" === d2.type) {
        let t3 = e2.clientY >= p2.bottom - 1 && e2.clientY < p2.bottom + 20, a3 = e2.clientX >= p2.right - 1 && e2.clientX < p2.right + 20, i3 = e2.clientX > p2.right || e2.clientY > p2.bottom;
        this.state = { ...this.state, show: true, showAddOrRemoveRowsButton: t3, showAddOrRemoveColumnsButton: a3, referencePosTable: p2, block: c2.node, blockPos: c2.pos, widgetContainer: f2, colIndex: i3 || null == (n2 = this.state) ? void 0 : n2.colIndex, rowIndex: i3 || null == (l2 = this.state) ? void 0 : l2.rowIndex, referencePosCell: i3 || null == (r2 = this.state) ? void 0 : r2.referencePosCell };
      } else {
        let e3 = (0, s.gj)(d2.domNode, c2.node, this.editor);
        if (!e3) return;
        let { rowIndex: t3, colIndex: n3 } = e3, l3 = d2.domNode.getBoundingClientRect(), r3 = c2.node.content.childCount - 1, u3 = (null != (o2 = null == (a2 = c2.node.content.firstChild) ? void 0 : a2.content.childCount) ? o2 : 0) - 1;
        if ((null == (i2 = this.state) ? void 0 : i2.show) && this.tableId === c2.node.attrs.id && this.state.rowIndex === t3 && this.state.colIndex === n3) return;
        this.state = { show: true, showAddOrRemoveColumnsButton: n3 === u3, showAddOrRemoveRowsButton: t3 === r3, referencePosTable: p2, block: c2.node, blockPos: c2.pos, draggingState: void 0, referencePosCell: l3, colIndex: n3, rowIndex: t3, widgetContainer: f2 };
      }
      return this.emitUpdate(), false;
    }
    update(e2) {
      var t2, n2, l2;
      let r2 = m.getState(e2.state);
      if (void 0 !== r2 && r2 !== this.menuFrozen && (this.menuFrozen = r2), !(null == (t2 = this.state) ? void 0 : t2.show)) return;
      if (!(null == (n2 = this.tableElement) ? void 0 : n2.isConnected)) return void this.hideHandles();
      let a2 = (0, s.dl)(this.tableElement, this.editor);
      if (!a2) return void this.hideHandles();
      let i2 = this.state.block !== a2.node || this.state.blockPos !== a2.pos;
      if (!a2.node || "table" !== a2.node.type.name || !(null == (l2 = this.tableElement) ? void 0 : l2.isConnected)) return void this.hideHandles();
      let { height: o2, width: c2 } = u.J3.get(a2.node), d2 = this.state.rowIndex, p2 = this.state.colIndex;
      void 0 !== d2 && d2 >= o2 && (d2 = o2 ? o2 - 1 : void 0), void 0 !== p2 && p2 >= c2 && (p2 = c2 ? c2 - 1 : void 0);
      let h2 = this.tableElement.querySelector("tbody");
      if (!h2) throw Error("Table block does not contain a 'tbody' HTML element. This should never happen.");
      let g2 = this.state.referencePosCell;
      if (void 0 !== d2 && void 0 !== p2) {
        let e3 = h2.children[d2], t3 = null == e3 ? void 0 : e3.children[p2];
        t3 ? g2 = t3.getBoundingClientRect() : (d2 = void 0, p2 = void 0, g2 = void 0);
      }
      let f2 = h2.getBoundingClientRect(), x2 = d2 !== this.state.rowIndex || p2 !== this.state.colIndex, C2 = g2 !== this.state.referencePosCell || f2 !== this.state.referencePosTable;
      (i2 || x2 || C2) && (this.state = { ...this.state, block: a2.node, blockPos: a2.pos, rowIndex: d2, colIndex: p2, referencePosCell: g2, referencePosTable: f2 }, this.emitUpdate());
    }
    destroy() {
      this.editorView.dom.removeEventListener("mousemove", this.mouseMoveHandler), window.removeEventListener("mouseup", this.mouseUpHandler), this.editorView.dom.removeEventListener("mousedown", this.viewMousedownHandler), this.editorView.root.removeEventListener("dragover", this.dragOverHandler), this.editorView.root.removeEventListener("drop", this.dropHandler);
    }
    constructor(e2, t2, n2) {
      this.state = void 0, this.menuFrozen = false, this.mouseState = "up", this.viewMousedownHandler = (e3) => {
        this.mouseState = "down";
        let { state: t3, view: n3 } = this.editor;
        if (!(t3.selection instanceof u.rn) || this.editor.isFocused) return;
        let l2 = n3.posAtCoords({ left: e3.clientX, top: e3.clientY });
        if (!l2) return;
        let r2 = t3.doc.resolve(l2.pos), { nodes: a2 } = t3.schema, i2 = -1, o2 = false;
        for (let e4 = r2.depth; e4 >= 0; e4--) {
          let t4 = r2.node(e4);
          if (o2 || t4.type !== a2.tableCell && t4.type !== a2.tableHeader || (o2 = true), -1 === i2 && t4.type === a2.paragraph && (i2 = e4), o2 && -1 !== i2) break;
        }
        if (!o2 || -1 === i2) return;
        let s2 = r2.start(i2), c2 = r2.end(i2), p2 = d.U3.create(t3.doc, s2, c2);
        t3.selection.eq(p2) || (n3.dispatch(t3.tr.setSelection(p2)), n3.focus());
      }, this.mouseUpHandler = (e3) => {
        this.mouseState = "up", this.mouseMoveHandler(e3);
      }, this.mouseMoveHandler = (e3) => {
        if (this.menuFrozen || "selecting" === this.mouseState) return;
        let t3 = e3.target;
        (0, s.sb)(t3) && this.editorView.dom.contains(t3) && this._handleMouseMoveNow(e3);
      }, this.dragOverHandler = (e3) => {
        var t3;
        if ((null == (t3 = this.state) ? void 0 : t3.draggingState) === void 0) return;
        e3.preventDefault(), e3.dataTransfer.dropEffect = "move", this.editorView.root.querySelectorAll(".prosemirror-dropcursor-block, .prosemirror-dropcursor-inline").forEach((e4) => {
          e4.style.visibility = "hidden";
        });
        let { left: n3, right: l2, top: r2, bottom: a2 } = this.state.referencePosTable, i2 = { left: (0, s.qE)(e3.clientX, n3 + 1, l2 - 1), top: (0, s.qE)(e3.clientY, r2 + 1, a2 - 1) }, o2 = this.editorView.root.elementsFromPoint(i2.left, i2.top).filter((e4) => "TD" === e4.tagName || "TH" === e4.tagName);
        if (0 === o2.length) return;
        let c2 = o2[0];
        if (!(0, s.sb)(c2)) return;
        let d2 = (0, s.gj)(c2, this.state.block, this.editor);
        if (!d2) return;
        let { rowIndex: u2, colIndex: p2 } = d2, h2 = "row" === this.state.draggingState.draggedCellOrientation ? this.state.rowIndex : this.state.colIndex, g2 = "row" === this.state.draggingState.draggedCellOrientation ? u2 : p2, f2 = "row" === this.state.draggingState.draggedCellOrientation ? i2.top : i2.left, x2 = this.state.rowIndex !== u2 || this.state.colIndex !== p2, C2 = this.state.draggingState.mousePos !== f2;
        (x2 || C2) && (this.state = { ...this.state, rowIndex: u2, colIndex: p2, referencePosCell: c2.getBoundingClientRect(), draggingState: { ...this.state.draggingState, mousePos: f2 } }, this.emitUpdate()), g2 !== h2 && this.editor.view.dispatch(this.editor.state.tr.setMeta(m, true));
      }, this.dropHandler = () => {
        this.mouseState = "up";
        let e3 = this.state;
        if (!(null == e3 ? void 0 : e3.draggingState)) return false;
        let { draggingState: t3, rowIndex: n3, colIndex: l2, blockPos: r2 } = e3;
        if (!(0, c.u1)(r2)) return false;
        if ("row" === t3.draggedCellOrientation && void 0 === n3 || "col" === t3.draggedCellOrientation && void 0 === l2) throw Error("Attempted to drop table row or column, but no table block was hovered prior.");
        let a2 = "row" === t3.draggedCellOrientation, i2 = (0, s.GG)({ editor: this.editor, index: t3.originalIndex, orientation: a2 ? "row" : "column", tablePos: r2 });
        return !!i2 && !!(0, s.rR)(this.editor, r2, i2, { mode: "state" }) && (this.state = { ...e3, draggingState: void 0 }, this.emitUpdate(), this.editor.view.dispatch(this.editor.state.tr.setMeta(m, null)), true);
      }, this.editor = e2, this.editorView = t2, this.emitUpdate = () => this.state && n2(this.state), this.editorView.dom.addEventListener("mousemove", this.mouseMoveHandler), this.editorView.dom.addEventListener("mousedown", this.viewMousedownHandler), window.addEventListener("mouseup", this.mouseUpHandler), this.editorView.root.addEventListener("dragover", this.dragOverHandler), this.editorView.root.addEventListener("drop", this.dropHandler);
    }
  }
  let g = null;
  function f(e2, t2) {
    return new d.k_({ key: m, state: { init: () => false, apply: (e3, t3) => {
      let n2 = e3.getMeta(m);
      return void 0 !== n2 ? n2 : t3;
    } }, view: (n2) => g = new h(e2, n2, t2), props: { decorations: (t3) => {
      if (!g) return null;
      if (void 0 === g || void 0 === g.state || void 0 === g.state.draggingState || void 0 === g.tablePos) return;
      let n2 = "row" === g.state.draggingState.draggedCellOrientation ? g.state.rowIndex : g.state.colIndex;
      if (void 0 === n2) return;
      let l2 = [], { draggingState: r2 } = g.state, { originalIndex: a2 } = r2;
      return "row" === g.state.draggingState.draggedCellOrientation ? (0, s.yL)(e2, a2, g.state.blockPos).cells.forEach((e3) => {
        e3.node && l2.push(p.NZ.node(e3.pos, e3.pos + e3.node.nodeSize, { class: "table-cell-dragging-source" }));
      }) : (0, s.sE)(e2, a2, g.state.blockPos).cells.forEach((e3) => {
        e3.node && l2.push(p.NZ.node(e3.pos, e3.pos + e3.node.nodeSize, { class: "table-cell-dragging-source" }));
      }), n2 !== a2 && e2 && ("row" === g.state.draggingState.draggedCellOrientation ? (0, s.yL)(e2, n2, g.state.blockPos).cells.forEach((e3) => {
        let t4 = e3.node;
        if (!t4) return;
        let r3 = e3.pos + (n2 > a2 ? t4.nodeSize - 2 : 2);
        l2.push(p.NZ.widget(r3, () => {
          let e4 = document.createElement("div");
          return e4.className = "tiptap-table-dropcursor", e4.style.left = "0", e4.style.right = "0", n2 > a2 ? e4.style.bottom = "-1px" : e4.style.top = "-1px", e4.style.height = "3px", e4;
        }));
      }) : (0, s.sE)(e2, n2, g.state.blockPos).cells.forEach((e3) => {
        let t4 = e3.node;
        if (!t4) return;
        let r3 = e3.pos + (n2 > a2 ? t4.nodeSize - 2 : 2);
        l2.push(p.NZ.widget(r3, () => {
          let e4 = document.createElement("div");
          return e4.className = "tiptap-table-dropcursor", e4.style.top = "0", e4.style.bottom = "0", n2 > a2 ? e4.style.right = "-1px" : e4.style.left = "-1px", e4.style.width = "3px", e4;
        }));
      })), p.zF.create(t3.doc, l2);
    } } });
  }
  let x = (e2, t2) => {
    if (!(null == g ? void 0 : g.state)) throw Error("Attempted to drag table ".concat(e2, ", but no table block was hovered prior."));
    let { state: n2, editor: l2 } = g, r2 = "col" === e2 ? n2.colIndex : n2.rowIndex;
    if (void 0 === r2) throw Error("Attempted to drag table ".concat(e2, ", but no table block was hovered prior."));
    let { blockPos: s2, referencePosCell: c2 } = n2, p2 = "col" === e2 ? t2.clientX : t2.clientY;
    if (l2.state.selection instanceof u.rn) {
      let e3 = d.U3.near(l2.state.doc.resolve(s2), 1);
      l2.view.dispatch(l2.state.tr.setSelection(e3));
    }
    let h2 = (function(e3, t3, n3, l3) {
      let r3 = e3.view.dom.getBoundingClientRect(), s3 = Math.max(0, r3.width), c3 = document.createElement("div");
      Object.assign(c3.style, { position: "fixed", top: "-10000px", left: "-10000px", pointerEvents: "none", zIndex: "2147483647", maxWidth: "".concat(s3, "px"), borderRadius: "12px", background: "transparent", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.18)) drop-shadow(0 2px 8px rgba(0,0,0,0.10))", overflow: "hidden" });
      let d2 = e3.view.nodeDOM(l3);
      if (!d2) return document.body.appendChild(c3), c3;
      let u2 = Math.min(d2.getBoundingClientRect().width, r3.width);
      c3.style.width = "".concat(u2, "px");
      let p3 = "row" === t3 ? (function(e4, t4) {
        var n4, l4, r4;
        let s4 = null != (r4 = null == (n4 = e4.tBodies) ? void 0 : n4[0]) ? r4 : e4.querySelector("tbody");
        if (!s4) return null;
        let c4 = null == (l4 = s4.rows) ? void 0 : l4[t4];
        if (!c4) return null;
        let d3 = document.createElement("table"), u3 = document.createElement("tbody"), p4 = a(c4);
        i(e4, d3);
        for (let e5 = 0; e5 < c4.cells.length; e5++) {
          let t5 = c4.cells[e5], n5 = p4.cells[e5];
          n5 && o(t5, n5);
        }
        return u3.appendChild(p4), d3.appendChild(u3), d3;
      })(d2, n3) : (function(e4, t4) {
        var n4, l4, r4;
        let s4 = null != (l4 = null == (n4 = e4.tBodies) ? void 0 : n4[0]) ? l4 : e4.querySelector("tbody");
        if (!s4) return null;
        let c4 = document.createElement("table"), d3 = document.createElement("tbody");
        i(e4, c4);
        let u3 = 0;
        for (let e5 = 0; e5 < s4.rows.length; e5++) {
          let n5 = s4.rows[e5];
          if (!n5) continue;
          let l5 = null == (r4 = n5.cells) ? void 0 : r4[t4];
          if (!l5) continue;
          let i2 = document.createElement("tr"), c5 = a(l5), p4 = l5.getBoundingClientRect();
          !u3 && p4.width > 0 && (u3 = p4.width), o(l5, c5), i2.appendChild(c5), d3.appendChild(i2);
        }
        return u3 > 0 && (c4.style.width = "".concat(u3, "px"), c4.style.maxWidth = "".concat(u3, "px")), c4.appendChild(d3), c4;
      })(d2, n3);
      if (p3) {
        let e4 = document.createElement("div");
        Object.assign(e4.style, { background: "var(--drag-image-bg, transparent)", overflow: "hidden" }), e4.appendChild(p3), c3.appendChild(e4);
      }
      c3.isConnected || document.body.appendChild(c3);
      let m2 = c3.getBoundingClientRect();
      if (m2.width > s3 && m2.width > 0) {
        let e4 = s3 / m2.width;
        c3.style.transformOrigin = "top left", c3.style.transform = "scale(".concat(e4, ")");
      }
      return c3;
    })(l2, e2, r2, s2);
    if (t2.dataTransfer) {
      let n3 = t2.currentTarget.getBoundingClientRect(), l3 = "col" === e2 ? { x: n3.width / 2, y: 0 } : { x: 0, y: n3.height / 2 };
      t2.dataTransfer.effectAllowed = "col" === e2 ? "move" : "copyMove", t2.dataTransfer.setDragImage(h2, l3.x, l3.y);
    }
    let f2 = () => {
      var e3;
      return null == (e3 = h2.parentNode) ? void 0 : e3.removeChild(h2);
    };
    document.addEventListener("drop", f2, { once: true }), document.addEventListener("dragend", f2, { once: true });
    let x2 = c2 ? ("col" === e2 ? c2.left : c2.top) - p2 : 0;
    g.state = { ...n2, draggingState: { draggedCellOrientation: e2, originalIndex: r2, mousePos: p2, initialOffset: x2 } }, g.emitUpdate(), l2.view.dispatch(l2.state.tr.setMeta(m, true));
  }, C = (e2) => x("col", { ...e2, clientY: 0 }), b = (e2) => x("row", { ...e2, clientX: 0 }), v = () => {
    if (!g || void 0 === g.state) return;
    g.state = { ...g.state, draggingState: void 0 }, g.emitUpdate();
    let e2 = g.editor;
    e2.view.dispatch(e2.state.tr.setMeta(m, null));
  };
}, 79808: (e, t, n) => {
  "use strict";
  n.d(t, { R: () => u });
  var l = n(80263), r = n(20417), a = n(58973), i = n(77651), o = n(2673), s = n(16669), c = n(85753), d = n(53239);
  let u = (0, d.memo)((e2) => {
    let { toggleAiWrittenText: t2, isAiWrittenToggleActive: n2, onQuestionClick: s2, theme: c2 } = e2, u2 = (0, d.useCallback)(() => {
      null == t2 || t2();
    }, [t2]), { t: m } = (0, r.B)("tip-tap-web-editor-v3");
    return (0, l.jsx)(a.h, { tipInfo: "Highlights text generated or edited only by Paperpal AI", sideOffset: 0, css: { marginTop: "-8px" }, children: (0, l.jsxs)("div", { className: "flex px-4 py-2.5 items-center justify-between ".concat("regular" === c2 ? "text-gray-11 " : "text-gray-12 ", " text-sm gap-[4px]"), id: "ai-written-toggle", children: [(0, l.jsxs)("div", { className: "flex items-center gap-2", children: [(0, l.jsx)(i.I, { name: "magnifyingGlassChart", variant: null != c2 ? c2 : "light" }), (0, l.jsx)("div", { className: "flex flex-col gap-0.25", children: (0, l.jsxs)("div", { className: "flex items-center gap-1", children: [(0, l.jsx)("span", { className: "font-medium", children: m("ai_footprint", "AI Footprint") }), (0, l.jsx)(p, { onClick: s2, trackingProperties: { CTALabel: "How-footprint-works" }, dataId: "how-footprint-works-button", children: (0, l.jsx)(i.I, { name: "faq", variant: "solid", size: "lg" }) })] }) })] }), (0, l.jsx)(o.j, { onClick: u2, checked: n2, trackingProperties: { CTALabel: "AI Footprint Toggle Turned-".concat(n2 ? "Off" : "On") } })] }) });
  }), p = (0, s.I4)(c.$, { width: 12, height: 12, color: s.w4.colors.blue12, display: "flex", alignItems: "center", justifyContent: "center", background: "none", boxShadow: "none", padding: 0, "&:hover": { background: "none", boxShadow: "none" } });
}, 80369: () => {
}, 80633: (e, t, n) => {
  "use strict";
  n.d(t, { d: () => s, o: () => o });
  var l = n(78773), r = n(48999), a = n(53239), i = n(78370);
  let o = "get-citation-mapping";
  function s(e2, t2) {
    let { webApiClient: n2 } = (0, i.p)(), s2 = (0, a.useCallback)(async (e3) => n2.get("/api/v1/tiptap/citation-mapping?documentId=".concat(e3)).then(r.wf.parse).catch((e4) => {
      throw console.error("Failed to fetch citation mapping data:", e4), e4;
    }), [n2]);
    return (0, l.useQuery)({ queryKey: [o, e2], queryFn: () => s2(e2), enabled: !!e2 && !!t2, refetchOnReconnect: false, refetchOnWindowFocus: false, retry: false, refetchOnMount: "always", select: (e3) => {
      let t3 = new Set(e3.flatMap((e4) => e4.sources.map((e5) => e5.id)));
      return { citations: e3, uniqueSourceCount: t3.size };
    } });
  }
}, 80843: (e, t, n) => {
  "use strict";
  n.d(t, { Ji: () => m, SP: () => c, aN: () => u, ae: () => p, um: () => d });
  var l = n(96248), r = n(1241), a = n(317), i = n(96610), o = n(53239), s = n(34556);
  let c = "mod+shift+h", d = [{ label: "Default background", value: "#ffffff", border: "#ffffff00" }, { label: "Gray background", value: "#f8f8f7", border: "#54483126" }, { label: "Brown background", value: "#f4eeee", border: "#d2a28d59" }, { label: "Orange background", value: "#fbecdd", border: "#e07c3945" }, { label: "Yellow background", value: "#fef9c3", border: "#fbe60463" }, { label: "Green background", value: "#dcfce7", border: "#c7fad845" }, { label: "Blue background", value: "#e0f2fe", border: "#ceeafd45" }, { label: "Purple background", value: "#f3e8ff", border: "#e4ccff45" }, { label: "Pink background", value: "#fcf1f6", border: "#e188b345" }, { label: "Red background", value: "#ffe4e6", border: "#ffccd066" }];
  function u(e2) {
    let t2 = new Map(d.map((e3) => [e3.value, e3]));
    return e2.map((e3) => t2.get(e3)).filter((e3) => !!e3);
  }
  function p(e2) {
    let t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mark";
    if (!e2 || !e2.isEditable) return false;
    if ("mark" === t2) return !(!(0, i.qi)("highlight", e2) || (0, i.ee)(e2, ["image"])) && e2.can().setMark("highlight");
    if (!(0, i.xU)(e2, ["nodeBackground"])) return false;
    try {
      return e2.can().toggleNodeBackgroundColor("test");
    } catch (e3) {
      return false;
    }
  }
  function m(e2) {
    let { editor: t2, label: n2, highlightColor: d2, hideWhenUnavailable: u2 = false, mode: m2 = "mark", onApplied: h } = e2, { editor: g } = (0, a.l)(t2), f = (0, r.D)(), [x, C] = (0, o.useState)(true), b = p(g, m2), v = (function(e3, t3) {
      let n3 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "mark";
      if (!e3 || !e3.isEditable) return false;
      if ("mark" === n3) return t3 ? e3.isActive("highlight", { color: t3 }) : e3.isActive("highlight");
      if (!t3) return false;
      try {
        let { state: n4 } = e3, { selection: r2 } = n4, a2 = r2.$anchor;
        for (let e4 = a2.depth; e4 >= 0; e4--) {
          var l2;
          let n5 = a2.node(e4);
          if (n5 && (null == (l2 = n5.attrs) ? void 0 : l2.backgroundColor) === t3) return true;
        }
        return false;
      } catch (e4) {
        return false;
      }
    })(g, d2, m2);
    (0, o.useEffect)(() => {
      if (!g) return;
      let e3 = () => {
        C((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3, mode: l2 } = e4;
          if (!t3 || !t3.isEditable) return false;
          if ("mark" === l2) {
            if (!(0, i.qi)("highlight", t3)) return false;
          } else if (!(0, i.xU)(t3, ["nodeBackground"])) return false;
          return !n3 || !!t3.isActive("code") || p(t3, l2);
        })({ editor: g, hideWhenUnavailable: u2, mode: m2 }));
      };
      return e3(), g.on("selectionUpdate", e3), () => {
        g.off("selectionUpdate", e3);
      };
    }, [g, u2, m2]);
    let w = (0, o.useCallback)(() => {
      if (!g || !b || !d2 || !n2) return false;
      if ("mark" === m2) {
        if (g.state.storedMarks) {
          let e3 = g.schema.marks.highlight;
          e3 && g.view.dispatch(g.state.tr.removeStoredMark(e3));
        }
        return setTimeout(() => {
          let e3 = g.chain().focus().toggleMark("highlight", { color: d2 }).run();
          return e3 && (null == h || h({ color: d2, label: n2, mode: m2 })), e3;
        }, 0), true;
      }
      {
        let e3 = g.chain().focus().toggleNodeBackgroundColor(d2).run();
        return e3 && (null == h || h({ color: d2, label: n2, mode: m2 })), e3;
      }
    }, [b, d2, g, n2, h, m2]), y = (0, o.useCallback)(() => {
      let e3 = (function(e4) {
        let t3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mark";
        return !!e4 && !!e4.isEditable && !!p(e4, t3) && ("mark" === t3 ? e4.chain().focus().unsetMark("highlight").run() : e4.chain().focus().unsetNodeBackgroundColor().run());
      })(g, m2);
      return e3 && (null == h || h({ color: "", label: "Remove highlight", mode: m2 })), e3;
    }, [g, h, m2]);
    return (0, s.vC)(c, (e3) => {
      e3.preventDefault(), w();
    }, { enabled: x && b, enableOnContentEditable: !f, enableOnFormTags: true }), { isVisible: x, isActive: v, handleColorHighlight: w, handleRemoveHighlight: y, canColorHighlight: b, label: n2 || "Highlight", shortcutKeys: c, Icon: l.F, mode: m2 };
  }
}, 80866: (e, t, n) => {
  "use strict";
  n.d(t, { w: () => a });
  var l = n(80263);
  n(71827);
  var r = n(96610);
  let a = (0, n(53239).forwardRef)((e2, t2) => {
    let { decorative: n2, orientation: a2 = "vertical", className: i, ...o } = e2;
    return (0, l.jsx)("div", { className: (0, r.cn)("tiptap-separator", i), "data-orientation": a2, ...n2 ? { role: "none" } : { "aria-orientation": "vertical" === a2 ? a2 : void 0, role: "separator" }, ...o, ref: t2 });
  });
  a.displayName = "Separator";
}, 81012: (e, t, n) => {
  "use strict";
  n.d(t, { k: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 11 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8420)", children: (0, l.jsx)("path", { d: "M2.8125 0.9375C2.50078 0.9375 2.25 1.18828 2.25 1.5C2.25 1.81172 2.50078 2.0625 2.8125 2.0625H7.6875C7.99922 2.0625 8.25 1.81172 8.25 1.5C8.25 1.18828 7.99922 0.9375 7.6875 0.9375H2.8125ZM0.5625 3.9375C0.250781 3.9375 0 4.18828 0 4.5C0 4.81172 0.250781 5.0625 0.5625 5.0625H9.9375C10.2492 5.0625 10.5 4.81172 10.5 4.5C10.5 4.18828 10.2492 3.9375 9.9375 3.9375H0.5625ZM2.25 7.5C2.25 7.81172 2.50078 8.0625 2.8125 8.0625H7.6875C7.99922 8.0625 8.25 7.81172 8.25 7.5C8.25 7.18828 7.99922 6.9375 7.6875 6.9375H2.8125C2.50078 6.9375 2.25 7.18828 2.25 7.5ZM0.5625 9.9375C0.250781 9.9375 0 10.1883 0 10.5C0 10.8117 0.250781 11.0625 0.5625 11.0625H9.9375C10.2492 11.0625 10.5 10.8117 10.5 10.5C10.5 10.1883 10.2492 9.9375 9.9375 9.9375H0.5625Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8420", children: (0, l.jsx)("rect", { width: "10.5", height: "12", fill: "white" }) }) })] });
  });
  r.displayName = "AlignCenterIcon";
}, 81124: (e, t, n) => {
  "use strict";
  n.d(t, { B: () => r });
  var l = n(66381);
  function r(e2) {
    var t2, n2, r2;
    return "complete" === e2.action ? l.vI.KEEP_WRITING : "simplify" === e2.action ? l.vI.SYNONYMS : null != (r2 = null == (n2 = e2.editor.storage.ai.generatedWith) || null == (t2 = n2.options) ? void 0 : t2.tone) ? r2 : e2.action;
  }
}, 81312: (e, t, n) => {
  "use strict";
  n.d(t, { Z: () => s });
  var l = n(80263), r = n(88895), a = n(33802), i = n(53239), o = n(95761);
  let s = (e2) => {
    let { editor: t2 } = e2, n2 = t2.storage[a.A.PAPERPAL_CITATION], [s2, c] = (0, i.useState)(!!n2.loadingMessage), d = (0, i.useRef)("");
    return ((0, i.useEffect)(() => {
      var e3;
      let t3 = () => {
        var e4;
        c(!!n2.loadingMessage), d.current = null != (e4 = n2.loadingMessage) ? e4 : "";
      };
      return null == (e3 = n2.eventEmitter) || e3.on("loading-message-update", t3), () => {
        var e4;
        null == (e4 = n2.eventEmitter) || e4.off("loading-message-update", t3);
      };
    }, [n2]), s2) ? (0, l.jsx)(r.bL, { open: s2, onOpenChange: c, children: (0, l.jsxs)(r.ZL, { children: [(0, l.jsx)(r.hJ, { className: "fixed inset-0 bg-black/30" }), (0, l.jsx)(r.UC, { className: "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2", children: (0, l.jsxs)("div", { className: "relative bg-white px-6 py-3 rounded-xl shadow-xl flex items-center gap-3 pointer-events-auto", children: [(0, l.jsx)("div", { className: "animate-spin", children: (0, l.jsx)(o.x3, {}) }), (0, l.jsx)("span", { className: "font-medium text-blue-600", children: d.current })] }) })] }) }) : null;
  };
}, 81342: (e, t, n) => {
  "use strict";
  n.d(t, { H: () => p });
  var l = n(80263), r = n(11546), a = n(73231), i = n(33624), o = n(78295), s = n(317), c = n(96610), d = n(53239);
  function u(e2) {
    let { align: t2, shortcutKeys: n2 = o.m_[t2] } = e2;
    return (0, l.jsx)(r.E, { children: (0, c.wi)({ shortcutKeys: n2 }) });
  }
  let p = (0, d.forwardRef)((e2, t2) => {
    let { editor: n2, align: r2, text: c2, hideWhenUnavailable: p2 = false, onAligned: m, showShortcut: h = false, onClick: g, icon: f, children: x, ...C } = e2, { editor: b } = (0, s.l)(n2), { isVisible: v, handleTextAlign: w, label: y, canAlign: j, isActive: I, Icon: N, shortcutKeys: k } = (0, o.Cc)({ editor: b, align: r2, hideWhenUnavailable: p2, onAligned: m }), R = (0, d.useCallback)((e3) => {
      null == g || g(e3), e3.defaultPrevented || w();
    }, [w, g]);
    return v ? (0, l.jsx)(a.$n, { type: "button", disabled: !j, "data-style": "ghost", "data-active-state": I ? "on" : "off", "data-disabled": !j, role: "button", tabIndex: -1, "aria-label": y, "aria-pressed": I, tooltip: (0, l.jsx)(i.U, { label: y, shortcutKeys: k }), onClick: R, ...C, ref: t2, children: null != x ? x : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(null != f ? f : N, { className: "tiptap-button-icon" }), c2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: c2 }), h && (0, l.jsx)(u, { align: r2, shortcutKeys: k })] }) }) : null;
  });
  p.displayName = "TextAlignButton";
}, 81355: () => {
}, 81802: (e, t, n) => {
  "use strict";
  n.d(t, { j: () => R });
  var l = n(80263), r = n(20417), a = n(85753), i = n(50692), o = n(11757), s = n(79838), c = n(77651), d = n(16669);
  let u = (0, d.I4)("div", { backgroundColor: d.w4.colors.white, position: "relative", fontFamily: "IBM Plex Sans", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)", maxWidth: "28rem", width: "100%", overflow: "hidden" }), p = (0, d.I4)("div", { position: "absolute", left: "-0.5rem", top: 0 }), m = (0, d.I4)("div", { position: "relative", padding: "1.5rem", paddingTop: "2rem", paddingBottom: 0 }), h = (0, d.I4)(a.$, { cursor: "pointer", position: "absolute", top: "1rem", right: "1rem", border: 0, width: "1.5rem", height: "1.5rem", borderRadius: "9999px", backgroundColor: "rgba(0, 0, 0, 0.4)", color: d.w4.colors.white, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.2s", "&:hover": { backgroundColor: "rgba(0, 0, 0, 1)" } }), g = (0, d.I4)("div", { paddingLeft: "2rem", paddingRight: "2rem" }), f = (0, d.I4)("div", { fontSize: (0, i.D)(28), fontWeight: 700, color: d.w4.colors.blue12, marginBottom: (0, i.D)(10) }), x = (0, d.I4)("p", { color: d.w4.colors.gray11, fontSize: (0, i.D)(20), fontWeight: 500, marginBottom: (0, i.D)(36) }), C = (0, d.I4)("div", { display: "flex", flexDirection: "column", gap: (0, i.D)(34), marginBottom: (0, i.D)(34) }), b = (0, d.I4)("div", { display: "flex", gap: "0.75rem" }), v = (0, d.I4)("div", { width: "2.5rem", height: "2.5rem", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }), w = (0, d.I4)("div", { flex: 1 }), y = (0, d.I4)("div", { fontSize: (0, i.D)(20), fontWeight: 600, color: d.w4.colors.blue12, marginBottom: "0.25rem" }), j = (0, d.I4)("p", { fontSize: (0, i.D)(14), color: d.w4.colors.gray11, fontWeight: 500, letterSpacing: 0 }), I = (0, d.I4)("div", { marginTop: "1rem", marginLeft: "-1.5rem", marginRight: "-1.5rem", display: "flex", alignItems: "center", backgroundColor: d.w4.colors.blue5, justifyContent: "space-between", gap: "1rem", paddingTop: "1rem", paddingBottom: "1rem", paddingLeft: "1.5rem", paddingRight: "1.5rem", borderRadius: 0, fontWeight: 600 }), N = (0, d.I4)("span", { color: d.w4.colors.blue12, fontSize: (0, i.D)(20), lineHeight: (0, i.D)(24), letterSpacing: 0, fontWeight: 500 }), k = (0, d.I4)(a.$, { cursor: "pointer", backgroundColor: d.w4.colors.blue9, border: 0, width: (0, i.D)(224), color: d.w4.colors.white, paddingLeft: (0, i.D)(10), paddingRight: (0, i.D)(10), paddingTop: (0, i.D)(16), paddingBottom: (0, i.D)(16), borderRadius: (0, i.D)(12), fontWeight: 600, transition: "background-color 0.2s", "&:hover": { backgroundColor: d.w4.colors.blue10 } });
  function R(e2) {
    let { onClose: t2 } = e2, { t: n2 } = (0, r.B)("edit-feed");
    return (0, l.jsx)(o.lG, { setOpen: t2, open: true, closeOnEscape: true, children: (0, l.jsxs)(u, { children: [(0, l.jsx)(p, { children: (0, l.jsx)(s.e, { src: "https://cdn.paperpal.com/assets/images/icons/flame.webp", alt: "flame", width: 74, height: 146 }) }), (0, l.jsxs)(m, { children: [(0, l.jsx)(h, { "aria-label": "Close", onClick: t2, children: (0, l.jsx)(c.I, { name: "x", variant: "regular" }) }), (0, l.jsxs)(g, { children: [(0, l.jsx)(f, { children: "What's new" }), (0, l.jsx)(x, { children: "Paperpal's top-tier editing mode is here and you've got early access!" })] }), (0, l.jsxs)(C, { children: [(0, l.jsxs)(b, { children: [(0, l.jsx)(v, { children: (0, l.jsxs)("svg", { width: "60", height: "60", viewBox: "0 0 60 60", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, l.jsx)("path", { opacity: "0.4", d: "M6.75 31.5C6.75 33.9562 7.93125 36.1313 9.75 37.5C8.8125 38.7562 8.25 40.3125 8.25 42C8.25 46.1437 11.6062 49.5 15.75 49.5C15.8156 49.5 15.8719 49.5 15.9375 49.5C16.6031 52.0875 18.9563 54 21.75 54H24.75C26.4094 54 27.75 52.6594 27.75 51V34.875H22.5C21.8813 34.875 21.375 35.3813 21.375 36V36.4125C22.9219 37.125 24 38.6906 24 40.5C24 42.9844 21.9844 45 19.5 45C17.0156 45 15 42.9844 15 40.5C15 38.6813 16.0781 37.1156 17.625 36.4125V36C17.625 33.3094 19.8094 31.125 22.5 31.125H27.75V24.375H23.5875C22.875 25.9219 21.3094 27 19.5 27C17.0156 27 15 24.9844 15 22.5C15 20.0156 17.0156 18 19.5 18C21.3188 18 22.8844 19.0781 23.5875 20.625H27.75V9C27.75 7.34062 26.4094 6 24.75 6H22.5C19.6031 6 17.25 8.35313 17.25 11.25V13.5C13.1062 13.5 9.75 16.8562 9.75 21C9.75 22.4062 10.1344 23.7188 10.8 24.8344C8.39062 26.0812 6.75 28.5938 6.75 31.5ZM32.25 9V20.625H36.4125C37.125 19.0781 38.6906 18 40.5 18C42.9844 18 45 20.0156 45 22.5C45 24.9844 42.9844 27 40.5 27C38.6812 27 37.1156 25.9219 36.4125 24.375H32.25V43.125H37.5C38.1187 43.125 38.625 42.6188 38.625 42V41.5875C37.0781 40.875 36 39.3094 36 37.5C36 35.0156 38.0156 33 40.5 33C42.9844 33 45 35.0156 45 37.5C45 39.3187 43.9219 40.8844 42.375 41.5875V42C42.375 44.6906 40.1906 46.875 37.5 46.875H32.25V51C32.25 52.6594 33.5906 54 35.25 54H38.25C41.0438 54 43.3969 52.0875 44.0625 49.5C44.1281 49.5 44.1844 49.5 44.25 49.5C48.3937 49.5 51.75 46.1437 51.75 42C51.75 40.3125 51.1875 38.7562 50.25 37.5C52.0687 36.1313 53.25 33.9562 53.25 31.5C53.25 28.6031 51.6 26.0812 49.2 24.8344C49.8656 23.7094 50.25 22.3969 50.25 21C50.25 16.8562 46.8937 13.5 42.75 13.5V11.25C42.75 8.35313 40.3969 6 37.5 6H35.25C33.5906 6 32.25 7.34062 32.25 9Z", fill: "#B52749" }), (0, l.jsx)("path", { d: "M32.25 9.00006H27.75V20.6251H23.5875C22.875 19.0782 21.3094 18.0001 19.5 18.0001C17.0156 18.0001 15 20.0157 15 22.5001C15 24.9844 17.0156 27.0001 19.5 27.0001C21.3187 27.0001 22.8844 25.9219 23.5875 24.3751H27.75V31.1251H22.5C19.8094 31.1251 17.625 33.3094 17.625 36.0001V36.4126C16.0781 37.1251 15 38.6907 15 40.5001C15 42.9844 17.0156 45.0001 19.5 45.0001C21.9844 45.0001 24 42.9844 24 40.5001C24 38.6813 22.9219 37.1157 21.375 36.4126V36.0001C21.375 35.3813 21.8812 34.8751 22.5 34.8751H27.75V51.0001H32.25V46.8751H37.5C40.1906 46.8751 42.375 44.6907 42.375 42.0001V41.5876C43.9219 40.8751 45 39.3094 45 37.5001C45 35.0157 42.9844 33.0001 40.5 33.0001C38.0156 33.0001 36 35.0157 36 37.5001C36 39.3188 37.0781 40.8844 38.625 41.5876V42.0001C38.625 42.6188 38.1187 43.1251 37.5 43.1251H32.25V24.3751H36.4125C37.125 25.9219 38.6906 27.0001 40.5 27.0001C42.9844 27.0001 45 24.9844 45 22.5001C45 20.0157 42.9844 18.0001 40.5 18.0001C38.6812 18.0001 37.1156 19.0782 36.4125 20.6251H32.25V9.00006ZM40.5 24.0001C40.1022 24.0001 39.7206 23.842 39.4393 23.5607C39.158 23.2794 39 22.8979 39 22.5001C39 22.1022 39.158 21.7207 39.4393 21.4394C39.7206 21.1581 40.1022 21.0001 40.5 21.0001C40.8978 21.0001 41.2794 21.1581 41.5607 21.4394C41.842 21.7207 42 22.1022 42 22.5001C42 22.8979 41.842 23.2794 41.5607 23.5607C41.2794 23.842 40.8978 24.0001 40.5 24.0001ZM42 37.5001C42 37.8979 41.842 38.2794 41.5607 38.5607C41.2794 38.842 40.8978 39.0001 40.5 39.0001C40.1022 39.0001 39.7206 38.842 39.4393 38.5607C39.158 38.2794 39 37.8979 39 37.5001C39 37.1022 39.158 36.7207 39.4393 36.4394C39.7206 36.1581 40.1022 36.0001 40.5 36.0001C40.8978 36.0001 41.2794 36.1581 41.5607 36.4394C41.842 36.7207 42 37.1022 42 37.5001ZM21 40.5001C21 40.8979 20.842 41.2794 20.5607 41.5607C20.2794 41.842 19.8978 42.0001 19.5 42.0001C19.1022 42.0001 18.7206 41.842 18.4393 41.5607C18.158 41.2794 18 40.8979 18 40.5001C18 40.1022 18.158 39.7207 18.4393 39.4394C18.7206 39.1581 19.1022 39.0001 19.5 39.0001C19.8978 39.0001 20.2794 39.1581 20.5607 39.4394C20.842 39.7207 21 40.1022 21 40.5001ZM21 22.5001C21 22.8979 20.842 23.2794 20.5607 23.5607C20.2794 23.842 19.8978 24.0001 19.5 24.0001C19.1022 24.0001 18.7206 23.842 18.4393 23.5607C18.158 23.2794 18 22.8979 18 22.5001C18 22.1022 18.158 21.7207 18.4393 21.4394C18.7206 21.1581 19.1022 21.0001 19.5 21.0001C19.8978 21.0001 20.2794 21.1581 20.5607 21.4394C20.842 21.7207 21 22.1022 21 22.5001Z", fill: "#B52749" })] }) }), (0, l.jsxs)(w, { children: [(0, l.jsx)(y, { children: "Our smartest editor yet" }), (0, l.jsxs)(j, { children: ["Powered by state-of-the-art tech, '", n2("expert_title", "Expert"), "' is Paperpal's most intelligent language model yet."] })] })] }), (0, l.jsxs)(b, { children: [(0, l.jsx)(v, { children: (0, l.jsxs)("svg", { width: "60", height: "60", viewBox: "0 0 60 60", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, l.jsx)("path", { opacity: "0.4", d: "M15 41.2501C15 42.497 16.0031 43.5001 17.25 43.5001H33.75C34.9969 43.5001 36 42.497 36 41.2501C36 40.0032 34.9969 39.0001 33.75 39.0001H17.25C16.0031 39.0001 15 40.0032 15 41.2501ZM33 18.0001V24.0001H36C42.6281 24.0001 48 29.372 48 36.0001C48 42.6282 42.6281 48.0001 36 48.0001H49.4156C52.2656 44.8126 54 40.6126 54 36.0001C54 26.0626 45.9375 18.0001 36 18.0001H33Z", fill: "#F7B900" }), (0, l.jsx)("path", { d: "M22.5 5.99997C20.0156 5.99997 18 8.01559 18 10.5V30C18 32.4843 20.0156 34.5 22.5 34.5H28.5C30.9844 34.5 33 32.4843 33 30V10.5C33 8.01559 30.9844 5.99997 28.5 5.99997H22.5ZM9 48C7.34062 48 6 49.3406 6 51C6 52.6593 7.34062 54 9 54H51C52.6594 54 54 52.6593 54 51C54 49.3406 52.6594 48 51 48H9Z", fill: "#F7B900" })] }) }), (0, l.jsxs)(w, { children: [(0, l.jsx)(y, { children: "Impressive domain expertise" }), (0, l.jsx)(j, { children: "Better niche-domain understanding, resulting in writing clarity with accurate terminology use." })] })] }), (0, l.jsxs)(b, { children: [(0, l.jsx)(v, { children: (0, l.jsxs)("svg", { width: "60", height: "60", viewBox: "0 0 60 60", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, l.jsx)("path", { opacity: "0.4", d: "M6 30C6 33.45 7.94062 36.45 10.7906 37.9594C9.84375 41.0438 10.5938 44.5312 13.0312 46.9688C15.4688 49.4062 18.9656 50.1562 22.0406 49.2094C23.55 52.0594 26.55 54 30 54C33.45 54 36.45 52.0594 37.9594 49.2094C41.0438 50.1562 44.5312 49.4062 46.9688 46.9688C49.4062 44.5312 50.1562 41.0344 49.2094 37.9594C52.0594 36.45 54 33.45 54 30C54 26.55 52.0594 23.55 49.2094 22.0406C50.1562 18.9563 49.4062 15.4688 46.9688 13.0312C44.5312 10.5938 41.0344 9.84375 37.9594 10.7906C36.45 7.94062 33.45 6 30 6C26.55 6 23.55 7.94062 22.0406 10.7906C18.9563 9.84375 15.4688 10.5938 13.0312 13.0312C10.5938 15.4688 9.84375 18.9656 10.7906 22.0406C7.94062 23.55 6 26.55 6 30ZM20.2781 33.9C19.4156 33.0094 19.4344 31.5844 20.3344 30.7219C21.225 29.8594 22.65 29.8875 23.5125 30.7781L26.8688 34.2469L36.8156 20.5781C37.5469 19.575 38.9531 19.35 39.9563 20.0812C40.9594 20.8125 41.1844 22.2188 40.4531 23.2219L28.9406 39.0656C28.5469 39.6 27.9375 39.9469 27.2719 39.9844C26.6062 40.0312 25.9594 39.7781 25.5 39.3L20.2781 33.9Z", fill: "#089738" }), (0, l.jsx)("path", { d: "M36.8156 20.5782C37.5469 19.5751 38.9531 19.3501 39.9563 20.0814C40.9594 20.8126 41.1844 22.2189 40.4531 23.222L28.9406 39.0657C28.5469 39.6001 27.9375 39.947 27.2719 39.9845C26.6063 40.0314 25.9594 39.7782 25.5 39.3001L20.2781 33.9001C19.4156 33.0095 19.4344 31.5845 20.3344 30.722C21.225 29.8595 22.65 29.8876 23.5125 30.7782L26.8688 34.247L36.8156 20.5782Z", fill: "#089738" })] }) }), (0, l.jsxs)(w, { children: [(0, l.jsx)(y, { children: "Your meaning and intent preserved" }), (0, l.jsx)(j, { children: "Context-aware clearer, polished writing without changing what you mean." })] })] }), (0, l.jsxs)(b, { children: [(0, l.jsx)(v, { children: (0, l.jsxs)("svg", { width: "60", height: "60", viewBox: "0 0 60 60", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, l.jsx)("path", { opacity: "0.4", d: "M6.05636 51.5624C6.01886 52.9312 7.10636 54.0187 8.48449 53.9906C11.7189 53.9156 17.4001 53.3343 20.3345 50.3999C23.2876 47.4468 23.2876 42.6656 20.3345 39.7124C17.3814 36.7593 12.6001 36.7593 9.64699 39.7124C6.71261 42.6468 6.13136 48.3374 6.05636 51.5624ZM8.77511 28.4531C7.57511 30.4593 9.00949 32.9999 11.3439 32.9999H21.047C22.3782 26.6812 24.2626 21.7781 26.4939 17.9999H17.5876C16.0032 17.9999 14.5407 18.8249 13.7251 20.1843L8.77511 28.4531ZM11.3626 47.3906C11.4282 46.1906 11.7095 44.4656 12.647 43.5187C13.7157 42.4499 15.4595 42.4499 16.5282 43.5187C17.597 44.5874 17.597 46.3312 16.5282 47.3999C15.5814 48.3468 13.8564 48.6187 12.6564 48.6843C11.9064 48.7312 11.3157 48.1312 11.3532 47.3812L11.3626 47.3906ZM27.047 38.9999V48.7031C27.047 51.0374 29.5876 52.4718 31.5939 51.2718L39.8626 46.3124C41.222 45.4968 42.047 44.0343 42.047 42.4499V33.5437C38.2689 35.7749 33.3657 37.6593 27.047 38.9906V38.9999Z", fill: "#0054F1" }), (0, l.jsx)("path", { d: "M21.0467 33C26.6342 6.45936 42.0467 4.97811 51.3842 6.34686C52.5842 6.52498 53.5217 7.46248 53.6905 8.65311C55.0592 17.9906 53.578 33.4031 27.0374 38.9906C27.0374 35.6812 24.3467 32.9906 21.0374 32.9906L21.0467 33ZM46.5467 18C46.5467 16.8065 46.0726 15.6619 45.2287 14.818C44.3848 13.9741 43.2402 13.5 42.0467 13.5C40.8533 13.5 39.7087 13.9741 38.8647 14.818C38.0208 15.6619 37.5467 16.8065 37.5467 18C37.5467 19.1935 38.0208 20.3381 38.8647 21.182C39.7087 22.0259 40.8533 22.5 42.0467 22.5C43.2402 22.5 44.3848 22.0259 45.2287 21.182C46.0726 20.3381 46.5467 19.1935 46.5467 18Z", fill: "#0054F1" })] }) }), (0, l.jsxs)(w, { children: [(0, l.jsx)(y, { children: "5x better editor performance" }), (0, l.jsx)(j, { children: "Faster, smoother, more reliable editing across Web and Word." })] })] })] }), (0, l.jsxs)(I, { children: [(0, l.jsx)(N, { children: "Ready to try it?" }), (0, l.jsx)(k, { onClick: t2, children: "Try Now" })] })] })] }) });
  }
}, 82142: (e, t, n) => {
  "use strict";
  n.d(t, { g: () => s });
  var l = n(80263), r = n(53239), a = n(78407), i = n(97349);
  let o = /* @__PURE__ */ new Map();
  function s(e2) {
    var t2;
    let { collections: n2, libraryLabel: s2 = "My Library", isBookmarked: c, addToLibrary: d, removeFromLibrary: u, saveCollections: p, onBookmarkChange: m, onCollectionsSaved: h, onCreateCollection: g, onClose: f, cacheKey: x, closeOnOutsideClick: C = false } = e2, { showToast: b } = (0, a._)(), v = x ? o.get(x) : void 0, [w, y] = (0, r.useState)(c || !!v), [j, I] = (0, r.useState)(null != (t2 = null == v ? void 0 : v.collections) ? t2 : []), N = (0, r.useRef)(null == v ? void 0 : v.id), k = (0, r.useRef)(null), R = (0, r.useRef)(false), E = (0, r.useRef)(true), S = (0, r.useRef)(m);
    S.current = m;
    let M = (e3, t3) => {
      var n3;
      y(true), null == (n3 = S.current) || n3.call(S, true);
      let l2 = d().then((t4) => {
        t4 && (N.current = t4.id, x && o.set(x, t4), E.current && I(t4.collections)), e3 && b({ color: "success", title: "Added to library." });
      }).catch(() => {
        var e4;
        E.current && y(t3), null == (e4 = S.current) || e4.call(S, t3), b({ color: "danger", title: "Something went wrong!" });
      });
      return k.current = l2, l2;
    };
    return (0, r.useEffect)(() => (E.current = true, !R.current && (R.current = true, v || M(!c, c)), () => {
      E.current = false;
    }), []), (0, l.jsx)(i.K, { collections: n2, initialSelectedIds: j, libraryRow: { label: s2, isBookmarked: w, onSave: async () => {
      await M(true, false);
    }, onUnsave: async () => {
      try {
        var e3;
        await k.current, await u(N.current), x && o.delete(x), y(false), I([]), N.current = void 0, null == (e3 = S.current) || e3.call(S, false), b({ color: "danger", title: "Removed from library." }), f();
      } catch (e4) {
        b({ color: "danger", title: "Something went wrong!" });
      }
    } }, onCreateCollection: g, onSave: async (e3) => {
      var t3, n3, l2;
      try {
        if (await k.current, await p(e3, N.current), x && void 0 !== N.current) {
          let t4 = null != (l2 = null == (n3 = o.get(x)) ? void 0 : n3.collections) ? l2 : [], r2 = new Set([...t4, ...e3.added].filter((t5) => !e3.removed.includes(t5)));
          o.set(x, { id: N.current, collections: Array.from(r2) });
        }
      } catch (e4) {
        throw b({ color: "danger", title: "Something went wrong!" }), e4;
      }
      y(true), null == (t3 = S.current) || t3.call(S, true), null == h || h(e3), b({ color: "success", title: e3.added.length > 0 ? "Added to collection." : "Collections updated." });
    }, onClose: f, closeOnOutsideClick: C });
  }
}, 82524: (e, t, n) => {
  "use strict";
  function l(e2, t2, n2) {
    if (!(null == t2 ? void 0 : t2.text) || !n2) return e2;
    let l2 = t2.text, r2 = l2.lastIndexOf(n2);
    return -1 === r2 ? e2 : e2 - l2.substring(r2).length;
  }
  function r(e2, t2) {
    let n2 = t2.trim().toLowerCase();
    return n2 ? e2.filter((e3) => {
      var t3, l2;
      return !!(e3.title.toLowerCase().includes(n2) || (null == (t3 = e3.subtext) ? void 0 : t3.toLowerCase().includes(n2)) || (null == (l2 = e3.keywords) ? void 0 : l2.some((e4) => e4.toLowerCase().includes(n2))));
    }).sort((e3, t3) => {
      let l2 = e3.title.toLowerCase(), r2 = t3.title.toLowerCase();
      return l2 === n2 && r2 !== n2 ? -1 : r2 === n2 && l2 !== n2 ? 1 : l2.startsWith(n2) && !r2.startsWith(n2) ? -1 : r2.startsWith(n2) && !l2.startsWith(n2) ? 1 : 0;
    }) : e2;
  }
  n.d(t, { K: () => l, n: () => r });
}, 85014: (e, t, n) => {
  "use strict";
  n.d(t, { y: () => c });
  var l = n(80263), r = n(96178), a = n(73231), i = n(27232), o = n(91034), s = n(317);
  function c() {
    let { editor: e2 } = (0, s.l)();
    if (!e2 || !e2.storage.collaborationCaret) return null;
    let t2 = e2.storage.collaborationCaret.users.map((e3) => ({ clientId: e3.clientId, id: String(e3.clientId), name: e3.name || "", color: e3.color || "#000000" })).filter((e3) => e3.name.trim().length);
    return t2.length ? (0, l.jsxs)(o.rI, { children: [(0, l.jsx)(o.ty, { asChild: true, children: (0, l.jsx)(a.$n, { "data-style": "ghost", "data-appearence": "subdued", style: { padding: "0.25rem" }, children: (0, l.jsx)(r.Z7, { maxVisible: 3, children: t2.map((e3) => {
      var t3;
      return (0, l.jsx)(r.eu, { userColor: e3.color, children: (0, l.jsx)(r.q5, { children: null == (t3 = e3.name) ? void 0 : t3.toUpperCase()[0] }) }, e3.id);
    }) }) }) }), (0, l.jsx)(o.SQ, { align: "end", children: (0, l.jsx)(i.Zp, { children: (0, l.jsx)(i.bw, { children: (0, l.jsx)(i.Vt, { children: (0, l.jsx)(a.e2, { children: t2.map((e3) => {
      var t3;
      return (0, l.jsx)(o._2, { asChild: true, children: (0, l.jsxs)(a.$n, { "data-style": "ghost", children: [(0, l.jsx)(r.eu, { userColor: e3.color, children: (0, l.jsx)(r.q5, { children: null == (t3 = e3.name) ? void 0 : t3.toUpperCase()[0] }) }), (0, l.jsx)("span", { className: "tiptap-button-text", children: e3.name })] }) }, e3.id);
    }) }) }) }) }) })] }) : null;
  }
}, 85197: (e, t, n) => {
  "use strict";
  n.d(t, { B: () => r });
  var l = n(53239);
  function r() {
    let e2 = (0, l.useRef)(false);
    return (0, l.useCallback)((t2) => {
      t2 && !e2.current && (e2.current = true, t2.focus({ preventScroll: true }), t2.setSelectionRange(t2.value.length, t2.value.length));
    }, []);
  }
}, 86053: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => i });
  var l = n(80263), r = n(53239), a = n(16669);
  let i = (0, r.memo)((e2) => {
    let { percentage: t2 = 0, size: n2 = 14 } = e2, r2 = 0 === t2 ? "conic-gradient(".concat(a.w4.colors.blue9, " 360deg, ").concat(a.w4.colors.gray4, " 0deg)") : t2 <= 33 ? "conic-gradient(".concat(a.w4.colors.yellow10, " ").concat((100 - t2) * 3.6, "deg, ").concat(a.w4.colors.blue4, " 0deg)") : t2 <= 66 ? "conic-gradient(".concat(a.w4.colors.red9, " ").concat((100 - t2) * 3.6, "deg, ").concat(a.w4.colors.blue4, " 0deg)") : "conic-gradient(".concat(a.w4.colors.red9, " 0deg, 360deg)");
    return (0, l.jsx)("div", { className: "relative flex items-center justify-center rounded-full ", style: { height: "".concat(n2, "px"), width: "".concat(n2, "px"), background: r2 }, children: (0, l.jsx)("div", { className: "absolute rounded-full bg-gray-1", style: { width: "".concat(n2 - 6, "px"), height: "".concat(n2 - 6, "px") } }) });
  });
}, 86227: (e, t, n) => {
  "use strict";
  n.d(t, { cX: () => g, sT: () => f, H5: () => x });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 9 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M0 1.3125C0 1.00078 0.250781 0.75 0.5625 0.75H1.6875H2.0625H4.96875C6.57422 0.75 7.875 2.05078 7.875 3.65625C7.875 4.46953 7.53984 5.20781 7.00078 5.73516C7.96172 6.20859 8.625 7.19766 8.625 8.34375C8.625 9.94922 7.32422 11.25 5.71875 11.25H2.0625H1.6875H0.5625C0.250781 11.25 0 10.9992 0 10.6875C0 10.3758 0.250781 10.125 0.5625 10.125H1.125V6V1.875H0.5625C0.250781 1.875 0 1.62422 0 1.3125ZM4.96875 5.4375C5.95312 5.4375 6.75 4.64062 6.75 3.65625C6.75 2.67188 5.95312 1.875 4.96875 1.875H2.25V5.4375H4.96875ZM2.25 6.5625V10.125H5.71875C6.70312 10.125 7.5 9.32812 7.5 8.34375C7.5 7.35938 6.70312 6.5625 5.71875 6.5625H4.96875H2.25Z", fill: "currentColor" }) });
  });
  a.displayName = "BoldIcon";
  let i = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 9 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { "clip-path": "url(#clip0_1887_8406)", children: (0, l.jsx)("path", { d: "M1.5 10.875C1.29375 10.875 1.125 10.7063 1.125 10.5V1.5C1.125 1.29375 1.29375 1.125 1.5 1.125H5.25V3C5.25 3.41484 5.58516 3.75 6 3.75H7.875V10.5C7.875 10.7063 7.70625 10.875 7.5 10.875H1.5ZM1.5 0C0.672656 0 0 0.672656 0 1.5V10.5C0 11.3273 0.672656 12 1.5 12H7.5C8.32734 12 9 11.3273 9 10.5V3.62109C9 3.22266 8.84297 2.84062 8.56172 2.55937L6.43828 0.438281C6.15703 0.157031 5.77734 0 5.37891 0H1.5ZM3.77344 6.77344C3.99375 6.55312 3.99375 6.19688 3.77344 5.97891C3.55312 5.76094 3.19687 5.75859 2.97891 5.97891L1.85156 7.10156C1.63125 7.32188 1.63125 7.67812 1.85156 7.89609L2.97656 9.02109C3.19688 9.24141 3.55312 9.24141 3.77109 9.02109C3.98906 8.80078 3.99141 8.44453 3.77109 8.22656L3.04453 7.5L3.77109 6.77344H3.77344ZM6.02344 5.97656C5.80312 5.75625 5.44688 5.75625 5.22891 5.97656C5.01094 6.19688 5.00859 6.55312 5.22891 6.77109L5.95547 7.49766L5.22891 8.22422C5.00859 8.44453 5.00859 8.80078 5.22891 9.01875C5.44922 9.23672 5.80547 9.23906 6.02344 9.01875L7.14844 7.89375C7.36875 7.67344 7.36875 7.31719 7.14844 7.09922L6.02344 5.97422V5.97656Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8406", children: (0, l.jsx)("rect", { width: "9", height: "12", fill: "white" }) }) })] });
  });
  i.displayName = "Code2Icon";
  let o = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 9 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M3 1.3125C3 1.00078 3.25078 0.75 3.5625 0.75H8.4375C8.74922 0.75 9 1.00078 9 1.3125C9 1.62422 8.74922 1.875 8.4375 1.875H6.82734L3.39141 10.125H5.4375C5.74922 10.125 6 10.3758 6 10.6875C6 10.9992 5.74922 11.25 5.4375 11.25H0.5625C0.250781 11.25 0 10.9992 0 10.6875C0 10.3758 0.250781 10.125 0.5625 10.125H2.17266L5.60859 1.875H3.5625C3.25078 1.875 3 1.62422 3 1.3125Z", fill: "currentColor" }) });
  });
  o.displayName = "ItalicIcon";
  let s = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 12 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8402)", children: (0, l.jsx)("path", { d: "M3.41016 3.23412C3.50391 2.73022 3.82969 2.35756 4.3875 2.12319C4.96641 1.87944 5.77969 1.80209 6.72891 1.9474C7.02891 1.99428 7.95703 2.17006 8.25 2.2474C8.55 2.32475 8.85703 2.14662 8.93672 1.84428C9.01641 1.54194 8.83594 1.23725 8.53359 1.15756C8.18906 1.0685 7.21875 0.883342 6.9 0.834123C5.81719 0.667717 4.78125 0.738029 3.95391 1.0849C3.10781 1.43881 2.47031 2.09506 2.30156 3.05131C2.29922 3.06069 2.29922 3.0724 2.29688 3.08178C2.23125 3.63022 2.30859 4.11772 2.52656 4.53959C2.74219 4.95678 3.07031 5.27084 3.43594 5.51225C3.49219 5.54975 3.55313 5.58725 3.61172 5.6224L0.5625 5.62475C0.250781 5.62475 0 5.87553 0 6.18725C0 6.49897 0.250781 6.74975 0.5625 6.74975H11.4375C11.7492 6.74975 12 6.49897 12 6.18725C12 5.87553 11.7492 5.62475 11.4375 5.62475H6.93281C6.70078 5.55209 6.47109 5.48412 6.24844 5.4185L6.24141 5.41615C5.35781 5.156 4.58906 4.931 4.05469 4.57709C3.79922 4.40834 3.62812 4.22787 3.525 4.02631C3.42656 3.83412 3.37031 3.58334 3.41016 3.23412ZM8.53125 7.90053C8.61797 8.10209 8.66016 8.37162 8.59219 8.75131C8.50313 9.26225 8.175 9.63959 7.6125 9.87631C7.03359 10.1201 6.22031 10.1974 5.27344 10.0521C4.80234 9.97709 4.00078 9.7099 3.37031 9.49897C3.23203 9.45209 3.10313 9.40991 2.98828 9.37241C2.69297 9.27631 2.37656 9.43803 2.27812 9.73334C2.17969 10.0287 2.34375 10.3474 2.63906 10.4435C2.73281 10.474 2.84531 10.5115 2.96719 10.5537C3.59063 10.7622 4.52344 11.074 5.09766 11.1677H5.1C6.18281 11.3341 7.21875 11.2638 8.04609 10.9169C8.89219 10.563 9.52969 9.90678 9.69844 8.95053C9.79219 8.41381 9.75469 7.931 9.58125 7.50444H8.24063C8.37422 7.62866 8.46797 7.76225 8.52891 7.90522L8.53125 7.90053Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8402", children: (0, l.jsx)("rect", { width: "12", height: "12", fill: "white" }) }) })] });
  });
  s.displayName = "StrikeIcon";
  let c = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 14 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8414)", children: (0, l.jsx)("path", { d: "M2.0625 1.5C1.75078 1.5 1.5 1.75078 1.5 2.0625C1.5 2.37422 1.75078 2.625 2.0625 2.625H2.7L4.95 6L2.7 9.375H2.0625C1.75078 9.375 1.5 9.62578 1.5 9.9375C1.5 10.2492 1.75078 10.5 2.0625 10.5H3C3.1875 10.5 3.36328 10.4062 3.46875 10.2492L5.625 7.01484L7.78125 10.2492C7.88672 10.4062 8.0625 10.5 8.25 10.5H9.1875C9.49922 10.5 9.75 10.2492 9.75 9.9375C9.75 9.62578 9.49922 9.375 9.1875 9.375H8.55L6.3 6L8.55 2.625H9.1875C9.49922 2.625 9.75 2.37422 9.75 2.0625C9.75 1.75078 9.49922 1.5 9.1875 1.5H8.25C8.0625 1.5 7.88672 1.59375 7.78125 1.75078L5.625 4.98516L3.46875 1.75078C3.36328 1.59375 3.1875 1.5 3 1.5H2.0625ZM12.5625 7.3125C12.5625 7.125 12.4711 6.95156 12.3164 6.84609C12.1617 6.74063 11.9648 6.71953 11.7914 6.78984L10.8539 7.16484C10.5656 7.27969 10.425 7.60781 10.5398 7.89609C10.6547 8.18437 10.9828 8.325 11.2711 8.21016L11.4375 8.14453V10.8773H11.0625C10.7508 10.8773 10.5 11.1281 10.5 11.4398C10.5 11.7516 10.7508 12.0023 11.0625 12.0023H12.9375C13.2492 12.0023 13.5 11.7516 13.5 11.4398C13.5 11.1281 13.2492 10.8773 12.9375 10.8773H12.5625V7.31484V7.3125Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8414", children: (0, l.jsx)("rect", { width: "13.5", height: "12", fill: "white" }) }) })] });
  });
  c.displayName = "SubscriptIcon";
  let d = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 14 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8416)", children: (0, l.jsx)("path", { d: "M12.5625 0.561677C12.5625 0.374177 12.4711 0.20074 12.3164 0.095271C12.1617 -0.0101978 11.9648 -0.0312915 11.7914 0.039021L10.8539 0.414021C10.5656 0.528865 10.425 0.85699 10.5398 1.14527C10.6547 1.43355 10.9828 1.57418 11.2711 1.45933L11.4375 1.39371V4.12652H11.0625C10.7508 4.12652 10.5 4.3773 10.5 4.68902C10.5 5.00074 10.7508 5.25152 11.0625 5.25152H12.9375C13.2492 5.25152 13.5 5.00074 13.5 4.68902C13.5 4.3773 13.2492 4.12652 12.9375 4.12652H12.5625V0.564021V0.561677ZM2.0625 1.49918C1.75078 1.49918 1.5 1.74996 1.5 2.06168C1.5 2.3734 1.75078 2.62418 2.0625 2.62418H2.7L4.95 5.99918L2.7 9.37418H2.0625C1.75078 9.37418 1.5 9.62496 1.5 9.93668C1.5 10.2484 1.75078 10.4992 2.0625 10.4992H3C3.1875 10.4992 3.36328 10.4054 3.46875 10.2484L5.625 7.01402L7.78125 10.2484C7.88672 10.4054 8.0625 10.4992 8.25 10.4992H9.1875C9.49922 10.4992 9.75 10.2484 9.75 9.93668C9.75 9.62496 9.49922 9.37418 9.1875 9.37418H8.55L6.3 5.99918L8.55 2.62418H9.1875C9.49922 2.62418 9.75 2.3734 9.75 2.06168C9.75 1.74996 9.49922 1.49918 9.1875 1.49918H8.25C8.0625 1.49918 7.88672 1.59293 7.78125 1.74996L5.625 4.98433L3.46875 1.74996C3.36328 1.59293 3.1875 1.49918 3 1.49918H2.0625Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8416", children: (0, l.jsx)("rect", { width: "13.5", height: "12", fill: "white" }) }) })] });
  });
  d.displayName = "SuperscriptIcon";
  let u = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 11 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8400)", children: (0, l.jsx)("path", { d: "M0.375 1.3125C0.375 1.00078 0.625781 0.75 0.9375 0.75H3.1875C3.49922 0.75 3.75 1.00078 3.75 1.3125C3.75 1.62422 3.49922 1.875 3.1875 1.875H2.625V5.25C2.625 6.70078 3.79922 7.875 5.25 7.875C6.70078 7.875 7.875 6.70078 7.875 5.25V1.875H7.3125C7.00078 1.875 6.75 1.62422 6.75 1.3125C6.75 1.00078 7.00078 0.75 7.3125 0.75H9.5625C9.87422 0.75 10.125 1.00078 10.125 1.3125C10.125 1.62422 9.87422 1.875 9.5625 1.875H9V5.25C9 7.32188 7.32188 9 5.25 9C3.17812 9 1.5 7.32188 1.5 5.25V1.875H0.9375C0.625781 1.875 0.375 1.62422 0.375 1.3125ZM0 10.6875C0 10.3758 0.250781 10.125 0.5625 10.125H9.9375C10.2492 10.125 10.5 10.3758 10.5 10.6875C10.5 10.9992 10.2492 11.25 9.9375 11.25H0.5625C0.250781 11.25 0 10.9992 0 10.6875Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8400", children: (0, l.jsx)("rect", { width: "10.5", height: "12", fill: "white" }) }) })] });
  });
  u.displayName = "UnderlineIcon";
  var p = n(317), m = n(96610);
  let h = { bold: a, italic: o, underline: u, strike: s, code: i, superscript: d, subscript: c }, g = { bold: "mod+b", italic: "mod+i", underline: "mod+u", strike: "mod+shift+s", code: "mod+e", superscript: "mod+.", subscript: "mod+," };
  function f(e2, t2) {
    return !(!e2 || !e2.isEditable || !(0, m.qi)(t2, e2) || (0, m.ee)(e2, ["image"])) && e2.can().toggleMark(t2);
  }
  function x(e2) {
    let { editor: t2, type: n2, hideWhenUnavailable: l2 = false, onToggled: a2 } = e2, { editor: i2 } = (0, p.l)(t2), [o2, s2] = (0, r.useState)(true), c2 = f(i2, n2), d2 = !!i2 && !!i2.isEditable && i2.isActive(n2);
    return (0, r.useEffect)(() => {
      if (!i2) return;
      let e3 = () => {
        s2((function(e4) {
          let { editor: t3, type: n3, hideWhenUnavailable: l3 } = e4;
          return !!t3 && !!t3.isEditable && !!(0, m.qi)(n3, t3) && (!l3 || !!t3.isActive("code") || f(t3, n3));
        })({ editor: i2, type: n2, hideWhenUnavailable: l2 }));
      };
      return e3(), i2.on("selectionUpdate", e3), () => {
        i2.off("selectionUpdate", e3);
      };
    }, [i2, n2, l2]), { isVisible: o2, isActive: d2, handleMark: (0, r.useCallback)(() => {
      if (!i2) return false;
      let e3 = !!i2 && !!i2.isEditable && !!f(i2, n2) && i2.chain().focus().toggleMark(n2).run();
      return e3 && (null == a2 || a2()), e3;
    }, [i2, n2, a2]), canToggle: c2, label: n2.charAt(0).toUpperCase() + n2.slice(1), shortcutKeys: g[n2], Icon: h[n2] };
  }
}, 86589: (e, t, n) => {
  "use strict";
  n.d(t, { h: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.70711 5.29289C5.31658 4.90237 4.68342 4.90237 4.29289 5.29289L1.29289 8.29289C0.902369 8.68342 0.902369 9.31658 1.29289 9.70711C1.68342 10.0976 2.31658 10.0976 2.70711 9.70711L4 8.41421V16C4 16.7956 4.31607 17.5587 4.87868 18.1213C5.44129 18.6839 6.20435 19 7 19H13C13.5523 19 14 18.5523 14 18C14 17.4477 13.5523 17 13 17H7C6.73478 17 6.48043 16.8946 6.29289 16.7071C6.10536 16.5196 6 16.2652 6 16V8.41421L7.29289 9.70711C7.68342 10.0976 8.31658 10.0976 8.70711 9.70711C9.09763 9.31658 9.09763 8.68342 8.70711 8.29289L5.70711 5.29289ZM15.2929 14.2929C15.6834 13.9024 16.3166 13.9024 16.7071 14.2929L18 15.5858V8C18 7.73478 17.8946 7.48043 17.7071 7.29289C17.5196 7.10536 17.2652 7 17 7H11C10.4477 7 10 6.55228 10 6C10 5.44772 10.4477 5 11 5H17C17.7957 5 18.5587 5.31607 19.1213 5.87868C19.6839 6.44129 20 7.20435 20 8V15.5858L21.2929 14.2929C21.6834 13.9024 22.3166 13.9024 22.7071 14.2929C23.0976 14.6834 23.0976 15.3166 22.7071 15.7071L19.7071 18.7071C19.3166 19.0976 18.6834 19.0976 18.2929 18.7071L15.2929 15.7071C14.9024 15.3166 14.9024 14.6834 15.2929 14.2929Z", fill: "currentColor" }) });
  });
  r.displayName = "Repeat2Icon";
}, 87532: (e, t, n) => {
  "use strict";
  n.d(t, { s: () => r });
  var l = n(53239);
  function r(e2, t2, n2) {
    let r2 = (0, l.useRef)(false);
    (0, l.useEffect)(() => {
      if (!e2 || !t2 || n2 || "function" != typeof t2.createVersion || "function" != typeof t2.on || "function" != typeof t2.off) return;
      let l2 = () => {
        var n3;
        if (r2.current) return;
        let l3 = null == (n3 = t2.document) ? void 0 : n3.getArray("__tiptapcollab__versions");
        l3 && !(l3.length > 0) && (r2.current = true, e2.commands.saveVersion("Initial version"));
      };
      return t2.on("synced", l2), t2.synced && l2(), () => {
        var e3;
        return null == (e3 = t2.off) ? void 0 : e3.call(t2, "synced", l2);
      };
    }, [e2, t2, n2]);
  }
}, 87821: (e, t, n) => {
  "use strict";
  n.d(t, { N: () => C });
  var l = n(80263), r = n(44020), a = n(11302), i = n(73231), o = n(27232);
  n(13209);
  var s = n(36959), c = n(53239), d = n(50309), u = n(12e3), p = n(85197), m = n(96610), h = n(79002), g = n(54034), f = n(86379);
  function x(e2) {
    var t2, n2;
    let { editor: a2, diagram: h2 } = e2, { documentId: x2 } = (0, d.On)(), { upload: C2 } = (0, g.u)(), [b, v] = (0, c.useState)(h2.source), w = (0, p.B)(), [y, j] = (0, c.useState)(false), [I, N] = (0, c.useState)(false), k = b.trim(), R = (function(e3, t3) {
      let [n3, l2] = (0, c.useState)(null), [r2, a3] = (0, c.useState)(null);
      return (0, c.useEffect)(() => {
        if (!t3 || !e3) return;
        let n4 = true, r3 = setTimeout(() => {
          (0, s.r8)(e3).then((t4) => {
            let { png: r4 } = t4;
            n4 && l2({ source: e3, png: r4, url: URL.createObjectURL(r4) });
          }, () => {
            n4 && a3(e3);
          });
        }, 150);
        return () => {
          n4 = false, clearTimeout(r3);
        };
      }, [e3, t3]), (0, c.useEffect)(() => {
        let e4 = null == n3 ? void 0 : n3.url;
        return () => {
          e4 && URL.revokeObjectURL(e4);
        };
      }, [n3]), { drawn: n3, failed: r2 === e3 };
    })(k, k !== h2.source), E = (function(e3) {
      let { source: t3, original: n3, drawnSource: l2, previewFailed: r2 } = e3, a3 = t3 === n3, i2 = !a3 && !!t3 && l2 === t3, o2 = a3 || i2, s2 = !!t3 && !a3 && r2;
      return { unchanged: a3, drawn: i2, ready: o2, failed: s2, drawing: !!t3 && !o2 && !s2 };
    })({ source: k, original: h2.source, drawnSource: null == (t2 = R.drawn) ? void 0 : t2.source, previewFailed: R.failed }), { unchanged: S, ready: M, failed: L } = E, A = E.drawn ? R.drawn : null, H = () => {
      a2.commands.closeDiagramEditor(), a2.view.focus();
    }, T = async (e3) => {
      j(true), N(false);
      try {
        let t3 = await C2({ documentId: x2, file: new File([e3.png], "diagram.png", { type: "image/png" }) });
        a2.commands.saveDiagram({ src: t3, source: e3.source, session: h2.session }) ? a2.view.focus() : console.warn("[Editor] Diagram not saved: its form closed while its picture uploaded");
      } catch (e4) {
        console.error("[Editor] Diagram not saved: its picture could not be uploaded", JSON.stringify({ error: e4 instanceof Error ? e4.message : String(e4) })), j(false), N(true);
      }
    }, Z = () => {
      !y && M && (A ? T(A) : H());
    }, V = () => {
      j(true), (0, s.r8)(k).then((e3) => {
        let { png: t3 } = e3;
        return T({ source: k, png: t3 });
      }, () => j(false));
    }, B = a2.view.nodeDOM(h2.pos), { isMounted: G, ref: W, style: F, getFloatingProps: O } = (0, u.K)(true, B instanceof HTMLElement ? B : null, 50, { placement: "bottom", middleware: [(0, r.cY)(8), (0, r.UU)({ padding: 8 }), (0, r.BN)({ padding: 8, crossAxis: true })], onOpenChange: (e3, t3, n3) => {
      if (e3 || y) return;
      let l2 = (function(e4, t4) {
        let { ready: n4, drawing: l3 } = t4;
        return "escape-key" === e4 ? "cancel" : l3 ? "saveOnceDrawn" : n4 ? "done" : "cancel";
      })(n3, E);
      "saveOnceDrawn" === l2 ? V() : "done" === l2 ? Z() : H();
    }, dismissOptions: { outsidePress: (e3) => !(e3.target instanceof Node && (null == B ? void 0 : B.contains(e3.target))) } });
    if (!G) return null;
    let P = (function(e3) {
      let { saving: t3, saveFailed: n3, source: l2, state: r2 } = e3;
      return t3 ? { text: "Saving\u2026", isError: false } : n3 ? { text: "Couldn't save the diagram. Try again.", isError: true } : l2 ? r2.failed ? { text: "Can't draw this yet. Check the Mermaid source.", isError: true } : r2.ready ? { text: "Esc to cancel", isError: false } : { text: "Drawing\u2026", isError: false } : { text: "Type the diagram in Mermaid", isError: false };
    })({ saving: y, saveFailed: I, source: k, state: E });
    return (0, l.jsx)("div", { ref: W, style: F, ...O(), children: (0, l.jsxs)(o.Zp, { className: "diagram-edit", role: "dialog", "aria-label": "Edit diagram", "aria-busy": y, children: [(0, l.jsxs)("div", { className: "diagram-edit-header", children: [(0, l.jsx)("span", { className: "diagram-edit-title", children: "Edit diagram" }), (0, l.jsx)("span", { className: "diagram-edit-language", children: "Mermaid" })] }), (0, l.jsx)("div", { className: "diagram-edit-preview", "data-stale": M ? void 0 : "", "aria-hidden": "true", children: (0, l.jsx)("img", { src: !S && (null == (n2 = R.drawn) ? void 0 : n2.url) || h2.src, alt: "" }) }), (0, l.jsx)(f.A, { ref: w, className: "diagram-edit-input", value: b, onChange: (e3) => {
      v(e3.target.value), N(false);
    }, onKeyDown: (e3) => {
      "Enter" === e3.key && (e3.metaKey || e3.ctrlKey) && (e3.preventDefault(), Z());
    }, readOnly: y, minRows: 4, maxRows: 10, spellCheck: false, autoCapitalize: "off", autoCorrect: "off", autoComplete: "off", wrap: "off", placeholder: "flowchart TD\n  A --> B", "aria-label": "Diagram in Mermaid", "aria-invalid": L }), (0, l.jsxs)("div", { className: "diagram-edit-footer", children: [(0, l.jsx)("span", { className: "diagram-edit-hint", "data-error": P.isError ? "" : void 0, role: "status", children: P.text }), (0, l.jsxs)(i.$n, { type: "button", "data-style": "primary", disabled: !M || y, onClick: Z, trackingProperties: { CTALabel: "Save diagram" }, children: ["Done", (0, l.jsx)("kbd", { className: "diagram-edit-shortcut", children: (0, m.cX)() ? "\u2318\u21B5" : "Ctrl \u21B5" })] })] })] }) });
  }
  function C(e2) {
    let { editor: t2 } = e2, n2 = (0, h.er)({ editor: t2, selector: (e3) => {
      let { editor: t3 } = e3;
      return (null == t3 ? void 0 : t3.isEditable) ? (0, a.Dh)(t3.state) : null;
    } });
    return t2 && n2 ? (0, l.jsx)(x, { editor: t2, diagram: n2 }, n2.session) : null;
  }
}, 88515: (e, t, n) => {
  "use strict";
  n.d(t, { D: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.29289 8.29289C5.68342 7.90237 6.31658 7.90237 6.70711 8.29289L12 13.5858L17.2929 8.29289C17.6834 7.90237 18.3166 7.90237 18.7071 8.29289C19.0976 8.68342 19.0976 9.31658 18.7071 9.70711L12.7071 15.7071C12.3166 16.0976 11.6834 16.0976 11.2929 15.7071L5.29289 9.70711C4.90237 9.31658 4.90237 8.68342 5.29289 8.29289Z", fill: "currentColor" }) });
  });
  r.displayName = "ChevronDownIcon";
}, 88761: (e, t, n) => {
  "use strict";
  n.d(t, { r: () => m });
  var l = n(80263), r = n(73231), a = n(27232), i = n(93450);
  let o = (e2, t2) => e2.name.localeCompare(t2.name), s = (e2, t2) => {
    let n2 = e2.toLowerCase().trim();
    return t2.name.toLowerCase().includes(n2) || t2.shortcodes.some((e3) => e3.toLowerCase().includes(n2)) || t2.tags.some((e3) => e3.toLowerCase().includes(n2));
  }, c = (e2) => {
    let { query: t2, emojis: n2 } = e2, l2 = t2.trim();
    return (l2 ? n2.filter((e3) => s(l2, e3)).slice(0, 100) : n2.slice(0, 100)).sort(o);
  };
  n(93653);
  var d = n(48392), u = n(53239);
  let p = (e2) => {
    let { emoji: t2, isSelected: n2, onSelect: a2, selector: i2 } = e2, o2 = (0, u.useRef)(null);
    return ((0, u.useEffect)(() => {
      let e3 = document.querySelector(i2);
      if (!o2.current || !n2 || !e3) return;
      let t3 = (0, d.aI)(o2.current, e3);
      "top" === t3 ? o2.current.scrollIntoView(true) : "bottom" === t3 && o2.current.scrollIntoView(false);
    }, [n2, i2]), t2) ? (0, l.jsxs)(r.$n, { ref: o2, "data-style": "ghost", "data-active-state": n2 ? "on" : "off", onClick: () => a2(t2), children: [t2.fallbackImage ? (0, l.jsx)("img", { className: "tiptap-button-emoji", src: t2.fallbackImage, alt: t2.name }) : (0, l.jsx)("span", { className: "tiptap-button-emoji", children: t2.emoji }), (0, l.jsxs)("span", { className: "tiptap-button-text", children: [":", t2.name, ":"] })] }) : null;
  }, m = (e2) => (0, l.jsx)(i.W, { char: ":", pluginKey: "emojiDropdownMenu", decorationClass: "tiptap-emoji-decoration", selector: "tiptap-emoji-dropdown-menu", items: h, ...e2, children: (e3) => (0, l.jsx)(g, { ...e3 }) }), h = async (e2) => {
    let t2 = e2.editor.extensionStorage.emoji.emojis || [];
    return c({ query: e2.query, emojis: t2 }).map((e3) => ({ title: e3.name, subtext: e3.shortcodes.join(", "), context: e3, onSelect: (e4) => {
      e4.editor && e4.range && e4.context && e4.editor.chain().focus().setEmoji(e4.context.name).run();
    } }));
  }, g = (e2) => {
    let { items: t2, selectedIndex: n2, onSelect: i2 } = e2, o2 = (0, u.useMemo)(() => {
      let e3 = [];
      return t2.forEach((t3, r2) => {
        t3.context && e3.push((0, l.jsx)(p, { emoji: t3.context, index: r2, isSelected: r2 === n2, onSelect: () => i2(t3), selector: "[data-selector='tiptap-emoji-dropdown-menu']" }, t3.title));
      }), e3;
    }, [t2, n2, i2]);
    return o2.length ? (0, l.jsx)(a.Zp, { style: { maxHeight: "var(--suggestion-menu-max-height)" }, children: (0, l.jsx)(a.bw, { children: (0, l.jsx)(r.e2, { children: o2 }) }) }) : null;
  };
}, 88916: () => {
}, 90195: (e, t, n) => {
  "use strict";
  n.d(t, { x: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 11 12", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("g", { clipPath: "url(#clip0_1887_8424)", children: (0, l.jsx)("path", { d: "M0.5625 0.9375C0.250781 0.9375 0 1.18828 0 1.5C0 1.81172 0.250781 2.0625 0.5625 2.0625H9.9375C10.2492 2.0625 10.5 1.81172 10.5 1.5C10.5 1.18828 10.2492 0.9375 9.9375 0.9375H0.5625ZM0.5625 3.9375C0.250781 3.9375 0 4.18828 0 4.5C0 4.81172 0.250781 5.0625 0.5625 5.0625H9.9375C10.2492 5.0625 10.5 4.81172 10.5 4.5C10.5 4.18828 10.2492 3.9375 9.9375 3.9375H0.5625ZM0 7.5C0 7.81172 0.250781 8.0625 0.5625 8.0625H9.9375C10.2492 8.0625 10.5 7.81172 10.5 7.5C10.5 7.18828 10.2492 6.9375 9.9375 6.9375H0.5625C0.250781 6.9375 0 7.18828 0 7.5ZM0.5625 9.9375C0.250781 9.9375 0 10.1883 0 10.5C0 10.8117 0.250781 11.0625 0.5625 11.0625H9.9375C10.2492 11.0625 10.5 10.8117 10.5 10.5C10.5 10.1883 10.2492 9.9375 9.9375 9.9375H0.5625Z", fill: "currentColor" }) }), (0, l.jsx)("defs", { children: (0, l.jsx)("clipPath", { id: "clip0_1887_8424", children: (0, l.jsx)("rect", { width: "10.5", height: "12", fill: "white" }) }) })] });
  });
  r.displayName = "AlignJustifyIcon";
}, 90448: (e, t, n) => {
  "use strict";
  n.d(t, { A1: () => c, Dv: () => s });
  var l = n(80263), r = n(30689), a = n(68579), i = n(53239);
  let o = (0, i.createContext)({ activeThread: null, setActiveThread: () => {
  }, threadBubbles: {}, triggerConfetti: () => {
  }, addThreadBubble: () => {
  }, removeThreadBubble: () => {
  }, setPastedTextLength: () => {
  }, setIsWordFileDownloaded: () => {
  }, handleRedirectToLanguageTab: () => {
  }, handleRedirectToCommentThread: () => {
  }, editorType: r.zR.DraftEditor, isEditable: true });
  o.Consumer;
  let s = (e2) => {
    let { children: t2, isEditable: n2 = true, ...r2 } = e2, [s2, c2] = (0, i.useState)(null), [d, u] = (0, i.useState)({}), p = (0, i.useRef)({}), m = (0, i.useCallback)((e3, t3) => {
      (Array.isArray(e3) ? e3 : [e3]).forEach((e4) => {
        var n3;
        let l2 = null != (n3 = p.current[e4]) ? n3 : [];
        l2.includes(t3) || (p.current[e4] = [...l2, t3]);
      }), u({ ...p.current });
    }, []), h = (0, i.useCallback)((e3) => {
      if ("string" == typeof e3) {
        delete p.current[e3], u({ ...p.current });
        return;
      }
      if ("string" != typeof e3) {
        Object.keys(p.current).forEach((t3) => {
          let n3 = p.current[t3];
          if (n3 && n3.includes(e3)) {
            let l2 = n3.filter((t4) => t4 !== e3);
            0 === l2.length ? delete p.current[t3] : p.current[t3] = l2;
          }
        }), u({ ...p.current });
        return;
      }
    }, []);
    p.current = d;
    let { query: g, updateRoute: f } = (0, a.G)(), x = (0, i.useCallback)((e3) => {
      if (e3) return g.tab ? void 0 : void f(e3, void 0, true);
    }, [g, f]), C = (0, i.useCallback)((e3) => {
      (e3 || "comments" === g.tab) && (e3 || "comments" !== g.tab ? f(void 0, { ...g, tab: "comments", type: e3 }, true) : f("comments", void 0, true));
    }, [g, f]), b = (0, i.useMemo)(() => ({ activeThread: s2, setActiveThread: c2, threadBubbles: d, addThreadBubble: m, removeThreadBubble: h, handleRedirectToLanguageTab: x, handleRedirectToCommentThread: C, isEditable: n2, ...r2 }), [r2, s2, n2, c2, d, m, h, x, C]);
    return (0, l.jsx)(o.Provider, { value: b, children: t2 });
  }, c = () => {
    let e2 = (0, i.useContext)(o);
    if (!e2) throw Error("useAppState must be used within an AppProvider");
    return e2;
  };
}, 90782: () => {
}, 91727: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => H, y: () => A });
  var l = n(80263), r = n(73231), a = n(27232), i = n(91034), o = n(11546), s = n(53239);
  let c = (0, s.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M8 6C8 5.44772 8.44772 5 9 5H16C16.5523 5 17 5.44772 17 6C17 6.55228 16.5523 7 16 7H9C8.44772 7 8 6.55228 8 6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4 3C4.55228 3 5 3.44772 5 4L5 20C5 20.5523 4.55229 21 4 21C3.44772 21 3 20.5523 3 20L3 4C3 3.44772 3.44772 3 4 3Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M8 12C8 11.4477 8.44772 11 9 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H9C8.44772 13 8 12.5523 8 12Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M8 18C8 17.4477 8.44772 17 9 17H16C16.5523 17 17 17.4477 17 18C17 18.5523 16.5523 19 16 19H9C8.44772 19 8 18.5523 8 18Z", fill: "currentColor" })] });
  });
  c.displayName = "BlockquoteIcon";
  var d = n(317), u = n(96610), p = n(30131);
  let m = "mod+shift+b";
  function h(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return !(!e2 || !e2.isEditable || !(0, u.HR)("blockquote", e2) || (0, u.ee)(e2, ["image"])) && (t2 ? !!(0, u.k)(e2, ["paragraph", "heading", "bulletList", "orderedList", "taskList", "blockquote", "codeBlock"]) && (e2.can().toggleWrap("blockquote") || e2.can().clearNodes()) : e2.can().toggleWrap("blockquote"));
  }
  function g(e2) {
    let { shortcutKeys: t2 = m } = e2;
    return (0, l.jsx)(o.E, { children: (0, u.wi)({ shortcutKeys: t2 }) });
  }
  let f = (0, s.forwardRef)((e2, t2) => {
    let { editor: n2, text: a2, hideWhenUnavailable: i2 = false, onToggled: o2, showShortcut: f2 = false, onClick: x2, children: C2, ...b2 } = e2, { editor: v2 } = (0, d.l)(n2), { isVisible: w2, canToggle: y2, isActive: j2, handleToggle: I2, label: N2, shortcutKeys: k2, Icon: R2 } = (function(e3) {
      let { editor: t3, hideWhenUnavailable: n3 = false, onToggled: l2 } = e3 || {}, { editor: r2 } = (0, d.l)(t3), [a3, i3] = (0, s.useState)(true), o3 = h(r2), g2 = (null == r2 ? void 0 : r2.isActive("blockquote")) || false;
      return (0, s.useEffect)(() => {
        if (!r2) return;
        let e4 = () => {
          i3((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4 } = e5;
            return !!t4 && !!t4.isEditable && !!(0, u.HR)("blockquote", t4) && (!n4 || !!t4.isActive("code") || h(t4));
          })({ editor: r2, hideWhenUnavailable: n3 }));
        };
        return e4(), r2.on("selectionUpdate", e4), () => {
          r2.off("selectionUpdate", e4);
        };
      }, [r2, n3]), { isVisible: a3, isActive: g2, handleToggle: (0, s.useCallback)(() => {
        if (!r2) return false;
        let e4 = (function(e5) {
          if (!e5 || !e5.isEditable || !h(e5)) return false;
          try {
            var t4, n4, l3;
            let r3 = e5.view, a4 = r3.state, i4 = a4.tr;
            if (a4.selection.empty) {
              let n5 = null == (t4 = (0, u.po)({ editor: e5, node: a4.selection.$anchor.node(1) })) ? void 0 : t4.pos;
              if (!(0, u.u1)(n5)) return false;
              i4 = i4.setSelection(p.nh.create(a4.doc, n5)), r3.dispatch(i4), a4 = r3.state;
            }
            let o4 = a4.selection, s2 = e5.chain().focus();
            if (o4 instanceof p.nh) {
              let e6 = null == (n4 = o4.node.firstChild) ? void 0 : n4.firstChild, t5 = null == (l3 = o4.node.lastChild) ? void 0 : l3.lastChild, r4 = e6 ? o4.from + e6.nodeSize : o4.from + 1, i5 = t5 ? o4.to - t5.nodeSize : o4.to - 1, c2 = a4.doc.resolve(r4), d2 = a4.doc.resolve(i5);
              s2 = s2.setTextSelection(p.U3.between(c2, d2)).clearNodes();
            } else o4.empty || (s2 = s2.clearNodes());
            return (e5.isActive("blockquote") ? s2.lift("blockquote") : s2.wrapIn("blockquote")).run(), e5.chain().focus().selectTextblockEnd().run(), true;
          } catch (e6) {
            return false;
          }
        })(r2);
        return e4 && (null == l2 || l2()), e4;
      }, [r2, l2]), canToggle: o3, label: "Blockquote", shortcutKeys: m, Icon: c };
    })({ editor: v2, hideWhenUnavailable: i2, onToggled: o2 }), E2 = (0, s.useCallback)((e3) => {
      null == x2 || x2(e3), e3.defaultPrevented || I2();
    }, [I2, x2]);
    return w2 ? (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", "data-active-state": j2 ? "on" : "off", role: "button", tabIndex: -1, disabled: !y2, "data-disabled": !y2, "aria-label": N2, "aria-pressed": j2, tooltip: "Blockquote", onClick: E2, ...b2, ref: t2, children: null != C2 ? C2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(R2, { className: "tiptap-button-icon" }), a2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: a2 }), f2 && (0, l.jsx)(g, { shortcutKeys: k2 })] }) }) : null;
  });
  f.displayName = "BlockquoteButton";
  let x = (0, s.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M6.70711 2.29289C7.09763 2.68342 7.09763 3.31658 6.70711 3.70711L4.41421 6L6.70711 8.29289C7.09763 8.68342 7.09763 9.31658 6.70711 9.70711C6.31658 10.0976 5.68342 10.0976 5.29289 9.70711L2.29289 6.70711C1.90237 6.31658 1.90237 5.68342 2.29289 5.29289L5.29289 2.29289C5.68342 1.90237 6.31658 1.90237 6.70711 2.29289Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M10.2929 2.29289C10.6834 1.90237 11.3166 1.90237 11.7071 2.29289L14.7071 5.29289C15.0976 5.68342 15.0976 6.31658 14.7071 6.70711L11.7071 9.70711C11.3166 10.0976 10.6834 10.0976 10.2929 9.70711C9.90237 9.31658 9.90237 8.68342 10.2929 8.29289L12.5858 6L10.2929 3.70711C9.90237 3.31658 9.90237 2.68342 10.2929 2.29289Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M17 4C17 3.44772 17.4477 3 18 3H19C20.6569 3 22 4.34315 22 6V18C22 19.6569 20.6569 21 19 21H5C3.34315 21 2 19.6569 2 18V12C2 11.4477 2.44772 11 3 11C3.55228 11 4 11.4477 4 12V18C4 18.5523 4.44772 19 5 19H19C19.5523 19 20 18.5523 20 18V6C20 5.44772 19.5523 5 19 5H18C17.4477 5 17 4.55228 17 4Z", fill: "currentColor" })] });
  });
  x.displayName = "CodeBlockIcon";
  let C = "mod+alt+c";
  function b(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return !(!e2 || !e2.isEditable || !(0, u.HR)("codeBlock", e2) || (0, u.ee)(e2, ["image"])) && (t2 ? !!(0, u.k)(e2, ["paragraph", "heading", "bulletList", "orderedList", "taskList", "blockquote", "codeBlock"]) && (e2.can().toggleNode("codeBlock", "paragraph") || e2.can().clearNodes()) : e2.can().toggleNode("codeBlock", "paragraph"));
  }
  function v(e2) {
    let { shortcutKeys: t2 = C } = e2;
    return (0, l.jsx)(o.E, { children: (0, u.wi)({ shortcutKeys: t2 }) });
  }
  let w = (0, s.forwardRef)((e2, t2) => {
    let { editor: n2, text: a2, hideWhenUnavailable: i2 = false, onToggled: o2, showShortcut: c2 = false, onClick: m2, children: h2, ...g2 } = e2, { editor: f2 } = (0, d.l)(n2), { isVisible: w2, canToggle: y2, isActive: j2, handleToggle: I2, label: N2, shortcutKeys: k2, Icon: R2 } = (function(e3) {
      let { editor: t3, hideWhenUnavailable: n3 = false, onToggled: l2 } = e3 || {}, { editor: r2 } = (0, d.l)(t3), [a3, i3] = (0, s.useState)(true), o3 = b(r2), c3 = (null == r2 ? void 0 : r2.isActive("codeBlock")) || false;
      return (0, s.useEffect)(() => {
        if (!r2) return;
        let e4 = () => {
          i3((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4 } = e5;
            return !!t4 && !!t4.isEditable && !!(0, u.HR)("codeBlock", t4) && (!n4 || !!t4.isActive("code") || b(t4));
          })({ editor: r2, hideWhenUnavailable: n3 }));
        };
        return e4(), r2.on("selectionUpdate", e4), () => {
          r2.off("selectionUpdate", e4);
        };
      }, [r2, n3]), { isVisible: a3, isActive: c3, handleToggle: (0, s.useCallback)(() => {
        if (!r2) return false;
        let e4 = (function(e5) {
          if (!e5 || !e5.isEditable || !b(e5)) return false;
          try {
            var t4, n4, l3;
            let r3 = e5.view, a4 = r3.state, i4 = a4.tr;
            if (a4.selection.empty) {
              let n5 = null == (t4 = (0, u.po)({ editor: e5, node: a4.selection.$anchor.node(1) })) ? void 0 : t4.pos;
              if (!(0, u.u1)(n5)) return false;
              i4 = i4.setSelection(p.nh.create(a4.doc, n5)), r3.dispatch(i4), a4 = r3.state;
            }
            let o4 = a4.selection, s2 = e5.chain().focus();
            if (o4 instanceof p.nh) {
              let e6 = null == (n4 = o4.node.firstChild) ? void 0 : n4.firstChild, t5 = null == (l3 = o4.node.lastChild) ? void 0 : l3.lastChild, r4 = e6 ? o4.from + e6.nodeSize : o4.from + 1, i5 = t5 ? o4.to - t5.nodeSize : o4.to - 1, c4 = a4.doc.resolve(r4), d2 = a4.doc.resolve(i5);
              s2 = s2.setTextSelection(p.U3.between(c4, d2)).clearNodes();
            } else o4.empty || (s2 = s2.clearNodes());
            return (e5.isActive("codeBlock") ? s2.setNode("paragraph") : s2.toggleNode("codeBlock", "paragraph")).run(), e5.chain().focus().selectTextblockEnd().run(), true;
          } catch (e6) {
            return false;
          }
        })(r2);
        return e4 && (null == l2 || l2()), e4;
      }, [r2, l2]), canToggle: o3, label: "Code Block", shortcutKeys: C, Icon: x };
    })({ editor: f2, hideWhenUnavailable: i2, onToggled: o2 }), E2 = (0, s.useCallback)((e3) => {
      null == m2 || m2(e3), e3.defaultPrevented || I2();
    }, [I2, m2]);
    return w2 ? (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", "data-active-state": j2 ? "on" : "off", role: "button", disabled: !y2, "data-disabled": !y2, tabIndex: -1, "aria-label": N2, "aria-pressed": j2, tooltip: "Code Block", onClick: E2, ...g2, ref: t2, children: null != h2 ? h2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(R2, { className: "tiptap-button-icon" }), a2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: a2 }), c2 && (0, l.jsx)(v, { shortcutKeys: k2 })] }) }) : null;
  });
  w.displayName = "CodeBlockButton";
  var y = n(14110);
  function j(e2) {
    let { level: t2, shortcutKeys: n2 = y.rb[t2] } = e2;
    return (0, l.jsx)(o.E, { children: (0, u.wi)({ shortcutKeys: n2 }) });
  }
  let I = (0, s.forwardRef)((e2, t2) => {
    let { editor: n2, level: a2, text: i2, hideWhenUnavailable: o2 = false, onToggled: c2, showShortcut: u2 = false, onClick: p2, children: m2, ...h2 } = e2, { editor: g2 } = (0, d.l)(n2), { isVisible: f2, canToggle: x2, isActive: C2, handleToggle: b2, label: v2, Icon: w2, shortcutKeys: I2 } = (0, y.CB)({ editor: g2, level: a2, hideWhenUnavailable: o2, onToggled: c2 }), N2 = (0, s.useCallback)((e3) => {
      null == p2 || p2(e3), e3.defaultPrevented || b2();
    }, [b2, p2]);
    return f2 ? (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", "data-active-state": C2 ? "on" : "off", role: "button", tabIndex: -1, disabled: !x2, "data-disabled": !x2, "aria-label": v2, "aria-pressed": C2, tooltip: v2, onClick: N2, ...h2, ref: t2, children: null != m2 ? m2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w2, { className: "tiptap-button-icon" }), i2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: i2 }), u2 && (0, l.jsx)(j, { level: a2, shortcutKeys: I2 })] }) }) : null;
  });
  I.displayName = "HeadingButton";
  var N = n(32563);
  function k(e2) {
    let { type: t2, shortcutKeys: n2 = N.V_[t2] } = e2;
    return (0, l.jsx)(o.E, { children: (0, u.wi)({ shortcutKeys: n2 }) });
  }
  let R = (0, s.forwardRef)((e2, t2) => {
    let { editor: n2, type: a2, text: i2, hideWhenUnavailable: o2 = false, onToggled: c2, showShortcut: u2 = false, onClick: p2, children: m2, ...h2 } = e2, { editor: g2 } = (0, d.l)(n2), { isVisible: f2, canToggle: x2, isActive: C2, handleToggle: b2, label: v2, shortcutKeys: w2, Icon: y2 } = (0, N.UH)({ editor: g2, type: a2, hideWhenUnavailable: o2, onToggled: c2 }), j2 = (0, s.useCallback)((e3) => {
      null == p2 || p2(e3), e3.defaultPrevented || b2();
    }, [b2, p2]);
    return f2 ? (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", "data-active-state": C2 ? "on" : "off", role: "button", tabIndex: -1, disabled: !x2, "data-disabled": !x2, "aria-label": v2, "aria-pressed": C2, tooltip: v2, onClick: j2, ...h2, ref: t2, children: null != m2 ? m2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(y2, { className: "tiptap-button-icon" }), i2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: i2 }), u2 && (0, l.jsx)(k, { type: a2, shortcutKeys: w2 })] }) }) : null;
  });
  R.displayName = "ListButton";
  var E = n(24162);
  function S(e2) {
    let { shortcutKeys: t2 = E.lC } = e2;
    return (0, l.jsx)(o.E, { children: (0, u.wi)({ shortcutKeys: t2 }) });
  }
  let M = (0, s.forwardRef)((e2, t2) => {
    let { editor: n2, text: a2, hideWhenUnavailable: i2 = false, onToggled: o2, showShortcut: c2 = false, onClick: u2, children: p2, ...m2 } = e2, { editor: h2 } = (0, d.l)(n2), { isVisible: g2, canToggle: f2, isActive: x2, handleToggle: C2, label: b2, shortcutKeys: v2, Icon: w2 } = (0, E.FV)({ editor: h2, hideWhenUnavailable: i2, onToggled: o2 }), y2 = (0, s.useCallback)((e3) => {
      null == u2 || u2(e3), e3.defaultPrevented || C2();
    }, [C2, u2]);
    return g2 ? (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", "data-active-state": x2 ? "on" : "off", role: "button", tabIndex: -1, disabled: !f2, "data-disabled": !f2, "aria-label": b2, "aria-pressed": x2, tooltip: "Text", onClick: y2, ...m2, ref: t2, children: null != p2 ? p2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w2, { className: "tiptap-button-icon" }), a2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: a2 }), c2 && (0, l.jsx)(S, { shortcutKeys: v2 })] }) }) : null;
  });
  M.displayName = "TextButton";
  var L = n(93776);
  let A = (e2) => {
    let { blockTypes: t2, useCardLayout: n2 = true } = e2, o2 = (0, L.pc)(t2), s2 = () => (0, l.jsx)(r.e2, { children: o2.map((e3, t3) => {
      var n3;
      return (function(e4, t4) {
        switch (e4.type) {
          case "paragraph":
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(M, { showTooltip: false, text: e4.label }) }, t4);
          case "heading":
            if (!e4.level) return null;
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(I, { level: e4.level || 1, showTooltip: false, text: e4.label }) }, t4);
          case "bulletList":
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(R, { type: "bulletList", showTooltip: false, text: e4.label }) }, t4);
          case "orderedList":
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(R, { type: "orderedList", showTooltip: false, text: e4.label }) }, t4);
          case "taskList":
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(R, { type: "taskList", showTooltip: false, text: e4.label }) }, t4);
          case "blockquote":
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(f, { showTooltip: false, text: e4.label }) }, t4);
          case "codeBlock":
            return (0, l.jsx)(i._2, { asChild: true, children: (0, l.jsx)(w, { showTooltip: false, text: e4.label }) }, t4);
          default:
            return null;
        }
      })(e3, "".concat(e3.type, "-").concat(null != (n3 = e3.level) ? n3 : t3));
    }) });
    return n2 ? (0, l.jsx)(a.Zp, { children: (0, l.jsx)(a.bw, { children: (0, l.jsxs)(a.Vt, { children: [(0, l.jsx)(a.kF, { children: "Turn into" }), s2()] }) }) }) : s2();
  }, H = (0, s.forwardRef)((e2, t2) => {
    let { editor: n2, hideWhenUnavailable: a2 = false, blockTypes: o2, useCardLayout: s2 = true, onOpenChange: c2, children: u2, alwaysVisible: p2 = false, ...m2 } = e2, { editor: h2 } = (0, d.l)(n2), { isVisible: g2, canToggle: f2, isOpen: x2, activeBlockType: C2, handleOpenChange: b2, label: v2, Icon: w2 } = (0, L.O_)({ editor: h2, hideWhenUnavailable: a2, blockTypes: o2, onOpenChange: c2 });
    return g2 || p2 ? (0, l.jsxs)(i.rI, { open: x2, onOpenChange: b2, children: [(0, l.jsx)(i.ty, { asChild: true, children: (0, l.jsx)(r.$n, { type: "button", "data-style": "ghost", disabled: !f2, "data-disabled": !f2, role: "button", tabIndex: -1, "aria-label": v2, tooltip: "Text options", ...m2, ref: t2, children: null != u2 ? u2 : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-button-text truncate max-w-xs", children: (null == C2 ? void 0 : C2.label) || "Text" }), (0, l.jsx)(w2, { className: "tiptap-button-dropdown-small" })] }) }) }), (0, l.jsx)(i.SQ, { align: "start", children: (0, l.jsx)(A, { blockTypes: o2, useCardLayout: s2 }) })] }) : null;
  });
  H.displayName = "TurnIntoDropdown";
}, 91959: (e, t, n) => {
  "use strict";
  n.d(t, { K: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M21 4C21 3.44772 20.5523 3 20 3C19.4477 3 19 3.44772 19 4V11C19 11.7956 18.6839 12.5587 18.1213 13.1213C17.5587 13.6839 16.7956 14 16 14H6.41421L9.70711 10.7071C10.0976 10.3166 10.0976 9.68342 9.70711 9.29289C9.31658 8.90237 8.68342 8.90237 8.29289 9.29289L3.29289 14.2929C2.90237 14.6834 2.90237 15.3166 3.29289 15.7071L8.29289 20.7071C8.68342 21.0976 9.31658 21.0976 9.70711 20.7071C10.0976 20.3166 10.0976 19.6834 9.70711 19.2929L6.41421 16H16C17.3261 16 18.5979 15.4732 19.5355 14.5355C20.4732 13.5979 21 12.3261 21 11V4Z", fill: "currentColor" }) });
  });
  r.displayName = "CornerDownLeftIcon";
}, 91973: (e, t, n) => {
  "use strict";
  n.d(t, { V: () => b });
  var l = n(80263), r = n(26842), a = n(51850), i = n(80633), o = n(53239), s = n(95761), c = n(43401);
  let d = (e2, t2, n2, l2) => {
    let [a2, i2] = (0, o.useState)(null), s2 = (0, o.useRef)(null), c2 = (0, o.useRef)(false), d2 = (0, o.useRef)(l2), { successToast: u2 } = (0, r.d)();
    (0, o.useEffect)(() => {
      d2.current = l2;
    }, [l2]);
    let p2 = () => {
      s2.current && (clearInterval(s2.current), s2.current = null);
    };
    (0, o.useEffect)(() => {
      if (!e2) {
        c2.current = false, p2(), i2(null);
        return;
      }
      if (!c2.current) {
        if (c2.current = true, n2 && !t2) {
          d2.current(), i2(null), u2({ message: "Citations converted successfully!" });
          return;
        }
        t2 && i2(10);
      }
    }, [e2, n2, t2]);
    let m2 = null !== a2;
    return (0, o.useEffect)(() => m2 ? (s2.current = setInterval(() => {
      i2((e3) => null === e3 ? null : e3 <= 1 ? (p2(), d2.current(), null) : e3 - 1);
    }, 1e3), p2) : void p2(), [m2]), { resetCountdown: a2 };
  };
  var u = n(78773), p = n(31951), m = n(78370);
  let h = () => {
    let { webApiClient: e2 } = (0, m.p)(), t2 = (0, o.useCallback)((t3) => {
      if (0 === t3.length) return Promise.reject({ success: false });
      let n2 = t3.map((e3) => (0, p.X8)(e3));
      return e2.post("/api/v1/citation/user/add/csl", n2);
    }, [e2]);
    return (0, u.useMutation)({ mutationFn: (e3) => t2(e3), onError: (e3) => {
      console.error("Error inserting non-Paperpal citations to library:", e3);
    } });
  };
  var g = n(22136), f = n(42955);
  let x = () => {
    let e2 = h(), [t2, n2] = (0, o.useState)(false), [l2, r2] = (0, o.useState)(false), [a2, i2] = (0, o.useState)(false), s2 = (0, o.useCallback)((e3) => {
      if (!e3) return { hasInlineCitation: false, hasFailedCitation: false };
      if ((0, g.rz)(e3).length <= 0) {
        var t3, n3;
        return { hasInlineCitation: false, hasFailedCitation: (null != (n3 = null == (t3 = (0, f.ku)(e3)) ? void 0 : t3.positions.length) ? n3 : 0) > 0 };
      }
      return { hasInlineCitation: true, hasFailedCitation: false };
    }, []), c2 = (0, o.useCallback)(() => {
      r2(true), i2(false), n2(false);
    }, []), d2 = (0, o.useCallback)(() => {
      n2(true);
    }, []), u2 = (0, o.useCallback)(() => {
      n2(false);
    }, []), p2 = (0, o.useCallback)(() => {
      i2(true), n2(false);
    }, []);
    return { isConversionModalOpen: t2, conversionStarted: l2, conversionComplete: a2, startConversion: c2, openConversionModal: d2, closeConversionModal: u2, handleConversionComplete: p2, reset: (0, o.useCallback)(() => {
      n2(false), r2(false), i2(false);
    }, []), hasInlineCitations: s2, insertCitationsToLibrary: (0, o.useCallback)(async (t3, n3) => {
      if (null == t3 ? void 0 : t3.citations) {
        let l3 = [];
        t3.citations.forEach((e3, t4) => {
          var r3, a3;
          if ("completed" === e3.status && (null == (r3 = n3[t4]) ? void 0 : r3.sources)) {
            let e4 = null == (a3 = n3[t4]) ? void 0 : a3.sources;
            l3.push(...e4);
          }
        }), l3.length > 0 && await e2.mutateAsync(l3);
      }
    }, [e2]) };
  }, C = (0, o.lazy)(() => n.e(72094).then(n.bind(n, 72094)).then((e2) => ({ default: e2.ConversionProgressModal }))), b = (e2) => {
    var t2, n2, s2;
    let { editor: d2, documentId: u2 } = e2, { errorToast: p2 } = (0, r.d)(), { reset: m2, isConversionModalOpen: h2, conversionStarted: g2, conversionComplete: f2, handleConversionComplete: C2, openConversionModal: b2, closeConversionModal: w2, hasInlineCitations: y, insertCitationsToLibrary: j, startConversion: I } = x(), { data: N } = (0, a.b)(u2), k = (0, o.useRef)(null), R = (null == N ? void 0 : N.documentTag) === "UPLOAD_DOCUMENT" && (null == (t2 = k.current) ? void 0 : t2.hasInlineCitation), { data: E, isLoading: S, isFetching: M, isError: L } = (0, i.d)(u2, R), A = null != (n2 = null == E ? void 0 : E.uniqueSourceCount) ? n2 : 0, H = (0, o.useCallback)(() => {
      m2(), k.current = null;
    }, [m2]);
    return ((0, o.useEffect)(() => {
      !R || !E || S || M || L || I();
    }, [R, S, M, L, E]), (0, o.useEffect)(() => {
      L && p2({ message: "Failed to fetch citation mapping data. Please try again later." });
    }, [L]), (0, o.useEffect)(() => {
      d2 && (k.current || (d2.commands.setManualCitationPositions([]), k.current = y(d2)));
    }, [d2]), R && S) ? (0, l.jsxs)("button", { disabled: true, title: "citation conversion ", className: "cursor-pointer border-2 border-blue-9 bg-white text-gray-12 font-medium py-2 px-5 rounded-full shadow-md transition-colors flex items-center gap-2 whitespace-nowrap hover:shadow-lg animate-slide-up", children: [(0, l.jsx)(c.y, { size: 16, color: { value: "#0062FF" } }), "Importing reference"] }) : !S && !L && (R && k.current || g2) ? (0, l.jsx)(v, { documentId: u2, reset: H, isConversionModalOpen: h2, conversionStarted: g2, conversionComplete: f2, openConversionModal: b2, closeConversionModal: w2, handleConversionComplete: C2, data: null != (s2 = null == E ? void 0 : E.citations) ? s2 : [], editor: d2, uniqueSourceCount: A, insertCitationsToLibrary: j }, u2) : null;
  }, v = (e2) => {
    let { data: t2, editor: n2, uniqueSourceCount: r2, isConversionModalOpen: a2, conversionStarted: i2, conversionComplete: s2, documentId: c2, openConversionModal: d2, closeConversionModal: u2, reset: p2, handleConversionComplete: m2, insertCitationsToLibrary: h2 } = e2, [g2, f2] = (0, o.useState)({ completed: 0, total: 0, failed: 0, importedSourceCount: 0, displaySourceTotal: 0 }), x2 = (i2 || s2) && !a2, b2 = (0, o.useCallback)(() => {
      p2(), f2({ completed: 0, total: 0, failed: 0, importedSourceCount: 0, displaySourceTotal: 0 });
    }, [p2]), v2 = (0, o.useCallback)((e3, t3, n3, l2, r3) => {
      f2({ completed: e3, total: t3, failed: n3, importedSourceCount: l2, displaySourceTotal: r3 });
    }, []);
    return (0, o.useEffect)(() => {
      s2 && g2.failed > 0 && d2();
    }, [s2, g2.failed, d2]), (0, l.jsxs)(l.Fragment, { children: [x2 && (0, l.jsx)("div", { className: "fixed bottom-10 left-1/2 -translate-x-1/2 z-50", children: (0, l.jsx)(w, { uniqueSourceCount: r2, conversionComplete: s2, conversionProgress: g2, onClick: d2, handleReset: b2 }) }), (0, l.jsx)(o.Suspense, { fallback: null, children: (0, l.jsx)(C, { isOpen: a2, documentId: c2, shouldStart: i2, editor: n2, citationListResp: t2, uniqueSourceCount: r2, onClose: u2, onReset: b2, onComplete: m2, insertCitationsToLibrary: h2, onProgressChange: v2, autoStart: true }) })] });
  }, w = (0, o.memo)((e2) => {
    let { conversionComplete: t2, conversionProgress: n2, onClick: r2, uniqueSourceCount: a2, handleReset: i2 } = e2, o2 = !t2, u2 = t2 && n2.failed > 0, p2 = t2 && 0 === n2.failed;
    d(t2, u2, p2, i2);
    let m2 = u2 ? "border-red-9" : "border-blue-9", h2 = u2 ? "text-red-9" : "text-blue-9";
    return (0, l.jsxs)("button", { onClick: r2, title: "View citation conversion progress", className: "cursor-pointer border-2 ".concat(m2, " bg-white text-gray-12 font-medium py-2 px-5 rounded-full shadow-md transition-colors flex items-center gap-2 whitespace-nowrap hover:shadow-lg animate-slide-up"), children: [o2 && (0, l.jsx)(c.y, { size: 16, color: { value: u2 ? "#DC2626" : "#0062FF" } }), p2 && (0, l.jsx)(s.iQ, { className: "w-4 h-4 flex-shrink-0 ".concat(h2) }), u2 && (0, l.jsx)(s.ZE, { className: "w-4 h-4 flex-shrink-0 ".concat(h2) }), o2 && (0, l.jsxs)("span", { className: "text-sm", children: ["Importing reference", n2.total > 0 && (0, l.jsxs)("span", { className: "ml-1 tabular-nums font-semibold", children: [n2.importedSourceCount, "/", n2.displaySourceTotal || a2] })] }), p2 && (0, l.jsx)("span", { className: "text-sm", children: "References imported" }), u2 && (0, l.jsx)("span", { className: "text-sm", children: "".concat(n2.importedSourceCount, "/").concat(n2.displaySourceTotal || a2, " imported") })] });
  }, (e2, t2) => e2.conversionComplete === t2.conversionComplete && e2.conversionProgress.completed === t2.conversionProgress.completed && e2.conversionProgress.total === t2.conversionProgress.total && e2.conversionProgress.failed === t2.conversionProgress.failed && e2.conversionProgress.importedSourceCount === t2.conversionProgress.importedSourceCount && e2.conversionProgress.displaySourceTotal === t2.conversionProgress.displaySourceTotal && e2.onClick === t2.onClick && e2.uniqueSourceCount === t2.uniqueSourceCount && e2.handleReset === t2.handleReset);
}, 92041: (e, t, n) => {
  "use strict";
  n.d(t, { S: () => k });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M8 14C9.10457 14 10 14.8954 10 16C10 17.1046 9.10457 18 8 18C6.89543 18 6 17.1046 6 16C6 14.8954 6.89543 14 8 14ZM16 14C17.1046 14 18 14.8954 18 16C18 17.1046 17.1046 18 16 18C14.8954 18 14 17.1046 14 16C14 14.8954 14.8954 14 16 14ZM8 6C9.10457 6 10 6.89543 10 8C10 9.10457 9.10457 10 8 10C6.89543 10 6 9.10457 6 8C6 6.89543 6.89543 6 8 6ZM16 6C17.1046 6 18 6.89543 18 8C18 9.10457 17.1046 10 16 10C14.8954 10 14 9.10457 14 8C14 6.89543 14.8954 6 16 6Z", fill: "currentColor" }) });
  });
  a.displayName = "Grip4Icon";
  var i = n(35127), o = n(16342);
  let s = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M10 16C10.5177 16 10.9438 16.3933 10.9951 16.8975L11 17V19C11 20.6569 9.65685 22 8 22H4C2.34315 22 1 20.6569 1 19V17C1 16.4477 1.44772 16 2 16C2.55228 16 3 16.4477 3 17V19C3 19.5523 3.44772 20 4 20H8C8.55228 20 9 19.5523 9 19V17L9.00488 16.8975C9.05621 16.3933 9.48232 16 10 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M22 16C22.5177 16 22.9438 16.3933 22.9951 16.8975L23 17V19C23 20.6569 21.6569 22 20 22H16C14.3431 22 13 20.6569 13 19V17C13 16.4477 13.4477 16 14 16C14.5523 16 15 16.4477 15 17V19C15 19.5523 15.4477 20 16 20H20C20.5523 20 21 19.5523 21 19V17L21.0049 16.8975C21.0562 16.3933 21.4823 16 22 16Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M5.29297 8.29297C5.68349 7.90244 6.31651 7.90244 6.70703 8.29297L9.70703 11.293L9.77539 11.3691C10.0957 11.7619 10.0731 12.3409 9.70703 12.707L6.70703 15.707C6.31651 16.0975 5.68349 16.0975 5.29297 15.707C4.90245 15.3165 4.90245 14.6835 5.29297 14.293L6.58594 13H3C2.44772 13 2 12.5523 2 12C2 11.4477 2.44772 11 3 11H6.58594L5.29297 9.70703C4.90245 9.31651 4.90245 8.68349 5.29297 8.29297Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M17.293 8.29297C17.6835 7.90245 18.3165 7.90246 18.707 8.29297C19.0976 8.68349 19.0976 9.31651 18.707 9.70703L17.4141 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H17.4141L18.707 14.293C19.0976 14.6835 19.0976 15.3165 18.707 15.707C18.3165 16.0976 17.6835 16.0976 17.293 15.707L14.293 12.707L14.2246 12.6309C13.9043 12.2381 13.9269 11.6591 14.293 11.293L17.293 8.29297Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M8 2C9.65685 2 11 3.34315 11 5V7C11 7.55228 10.5523 8 10 8C9.44771 8 9 7.55228 9 7V5C9 4.44772 8.55228 4 8 4H4C3.44772 4 3 4.44772 3 5V7C3 7.55228 2.55228 8 2 8C1.44772 8 1 7.55228 1 7V5C1 3.34315 2.34315 2 4 2H8Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M20 2C21.6569 2 23 3.34315 23 5V7C23 7.55228 22.5523 8 22 8C21.4477 8 21 7.55228 21 7V5C21 4.44772 20.5523 4 20 4H16C15.4477 4 15 4.44772 15 5V7C15 7.55228 14.5523 8 14 8C13.4477 8 13 7.55228 13 7V5C13 3.34315 14.3431 2 16 2H20Z", fill: "currentColor" })] });
  });
  s.displayName = "TableCellMergeIcon";
  let c = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { d: "M4 2C2.34315 2 1 3.34315 1 5V7C1 7.55228 1.44772 8 2 8C2.55228 8 3 7.55228 3 7V5C3 4.44772 3.44772 4 4 4H8C8.55228 4 9 4.44772 9 5V7C9 7.55228 9.44772 8 10 8C10.5523 8 11 7.55228 11 7V5C11 3.34315 9.65685 2 8 2H4Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M20 22C21.6569 22 23 20.6569 23 19V17C23 16.4477 22.5523 16 22 16C21.4477 16 21 16.4477 21 17V19C21 19.5523 20.5523 20 20 20H16C15.4477 20 15 19.5523 15 19V17C15 16.4477 14.5523 16 14 16C13.4477 16 13 16.4477 13 17V19C13 20.6569 14.3431 22 16 22H20Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M13 5C13 3.34315 14.3431 2 16 2H20C21.6569 2 23 3.34315 23 5V7C23 7.55228 22.5523 8 22 8C21.4477 8 21 7.55228 21 7V5C21 4.44772 20.5523 4 20 4H16C15.4477 4 15 4.44772 15 5V7C15 7.55228 14.5523 8 14 8C13.4477 8 13 7.55228 13 7V5Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M8 22C9.65685 22 11 20.6569 11 19V17C11 16.4477 10.5523 16 10 16C9.44772 16 9 16.4477 9 17V19C9 19.5523 8.55229 20 8 20H4C3.44772 20 3 19.5523 3 19L3 17C3 16.4477 2.55229 16 2 16C1.44772 16 1 16.4477 1 17V19C1 20.6569 2.34315 22 4 22H8Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M18.7071 15.7071L21.7061 12.7081C21.8877 12.527 22 12.2766 22 12L22 11.997C21.9992 11.7421 21.9016 11.4874 21.7071 11.2929L18.7071 8.29289C18.3166 7.90237 17.6834 7.90237 17.2929 8.29289C16.9024 8.68342 16.9024 9.31658 17.2929 9.70711L18.5858 11H15C14.4477 11 14 11.4477 14 12C14 12.5523 14.4477 13 15 13H18.5858L17.2929 14.2929C16.9024 14.6834 16.9024 15.3166 17.2929 15.7071C17.6834 16.0976 18.3166 16.0976 18.7071 15.7071Z", fill: "currentColor" }), (0, l.jsx)("path", { d: "M2.07588 11.6172C2.02699 11.7351 2 11.8644 2 12C2 12.2728 2.10925 12.5201 2.2864 12.7005C2.28879 12.703 2.2912 12.7054 2.29362 12.7078L5.29289 15.7071C5.68342 16.0976 6.31658 16.0976 6.70711 15.7071C7.09763 15.3166 7.09763 14.6834 6.70711 14.2929L5.41421 13L9 13C9.55228 13 10 12.5523 10 12C10 11.4477 9.55229 11 9 11L5.41421 11L6.70711 9.70711C7.09763 9.31658 7.09763 8.68342 6.70711 8.29289C6.31658 7.90237 5.68342 7.90237 5.29289 8.29289L2.29366 11.2921C2.29122 11.2946 2.2888 11.297 2.2864 11.2995C2.19374 11.3938 2.12357 11.502 2.07588 11.6172Z", fill: "currentColor" })] });
  });
  c.displayName = "TableCellSplitIcon";
  var d = n(317), u = n(96610), p = n(72904);
  let m = ["table"], h = { merge: "Merge cells", split: "Split cell" }, g = { merge: s, split: c };
  function f(e2) {
    if (!e2 || !e2.isEditable || !(0, u.xU)(e2, m)) return false;
    try {
      return (0, p.w7)(e2.state, void 0);
    } catch (e3) {
      return false;
    }
  }
  function x(e2) {
    if (!e2 || !e2.isEditable || !(0, u.xU)(e2, m)) return false;
    try {
      return (0, p.L0)(e2.state, void 0);
    } catch (e3) {
      return false;
    }
  }
  function C(e2) {
    let { editor: t2, action: n2, hideWhenUnavailable: l2 = false, onExecuted: a2 } = e2, { editor: i2 } = (0, d.l)(t2), o2 = (function(e3) {
      let { editor: t3, action: n3, hideWhenUnavailable: l3 } = e3;
      return !!t3 && !!t3.isEditable && !!(0, u.xU)(t3, m) && (!l3 || ("merge" === n3 ? f(t3) : x(t3)));
    })({ editor: i2, action: n2, hideWhenUnavailable: l2 }), s2 = "merge" === n2 ? f(i2) : x(i2), c2 = (0, r.useCallback)(() => {
      let e3 = (function(e4) {
        let { editor: t3, action: n3 } = e4;
        if (!t3) return false;
        try {
          return "merge" === n3 ? (function(e5) {
            if (!f(e5) || !e5) return false;
            try {
              let { state: t4, view: n4 } = e5;
              return (0, p.w7)(t4, n4.dispatch.bind(n4));
            } catch (e6) {
              return console.error("Error merging table cells:", e6), false;
            }
          })(t3) : (function(e5) {
            if (!x(e5) || !e5) return false;
            try {
              let { state: t4, view: n4 } = e5;
              return (0, p.L0)(t4, n4.dispatch.bind(n4));
            } catch (e6) {
              return console.error("Error splitting table cell:", e6), false;
            }
          })(t3);
        } catch (e5) {
          return console.error("Error ".concat(n3, "ing table cell:"), e5), false;
        }
      })({ editor: i2, action: n2 });
      return e3 && (null == a2 || a2(n2)), e3;
    }, [i2, n2, a2]);
    return { isVisible: o2, canExecute: s2, handleExecute: c2, label: h[n2], Icon: g[n2] };
  }
  var b = n(73231), v = n(72862), w = n(1214), y = n(80866), j = n(15406);
  n(10998);
  let I = (e2) => {
    let { action: t2 } = e2, { icon: n2, label: r2, onClick: a2, isActive: i2 = false, shortcutBadge: o2 } = t2;
    return (0, l.jsxs)(w.Dr, { render: (0, l.jsx)(b.$n, { "data-style": "ghost", "data-active-state": i2 ? "on" : "off" }), onClick: a2, children: [(0, l.jsx)(n2, { className: "tiptap-button-icon" }), (0, l.jsx)("span", { className: "tiptap-button-text", children: r2 }), o2] });
  }, N = (e2) => {
    let { onClose: t2 } = e2, { mergeAction: n2, splitAction: r2, clearAction: a2 } = (function() {
      let e3 = C({ action: "merge" }), t3 = C({ action: "split" }), n3 = (0, o.S)({ resetAttrs: true }), l2 = { icon: e3.Icon, label: e3.label, onClick: e3.handleExecute, isAvailable: e3.canExecute };
      return { mergeAction: l2, splitAction: { icon: t3.Icon, label: t3.label, onClick: t3.handleExecute, isAvailable: t3.canExecute }, clearAction: { icon: n3.Icon, label: n3.label, onClick: n3.handleClear, isAvailable: n3.canClearRowColumnContent } };
    })(), s2 = n2.isAvailable || r2.isAvailable;
    return (0, l.jsxs)(w.rm, { autoFocusOnShow: true, modal: true, onClose: t2, children: [(0, l.jsx)(v.G3, { style: u.X6 }), (0, l.jsxs)(v.ex, { style: { minWidth: "15rem" }, children: [s2 && (0, l.jsxs)(w.rX, { children: [n2.isAvailable && (0, l.jsx)(I, { action: n2 }), r2.isAvailable && (0, l.jsx)(I, { action: r2 }), (0, l.jsx)(y.w, { orientation: "horizontal" })] }), (0, l.jsxs)(w.rX, { children: [(0, l.jsx)(j.Hk, {}), (0, l.jsx)(i.p, {}), a2.isAvailable && (0, l.jsx)(I, { action: a2 })] })] })] });
  }, k = (0, r.forwardRef)((e2, t2) => {
    let { editor: n2, onOpenChange: i2, className: o2, ...s2 } = e2, { editor: c2 } = (0, d.l)(n2), { isMenuOpen: p2, handleMenuToggle: m2, closeMenu: h2 } = (function(e3) {
      let { editor: t3 } = e3, [n3, l2] = (0, r.useState)(false), a2 = (0, r.useCallback)(() => {
        l2(false), null == t3 || t3.commands.unfreezeHandles();
      }, [t3]);
      return { isMenuOpen: n3, handleMenuToggle: (0, r.useCallback)((e4) => {
        l2(e4), t3 && (e4 ? t3.commands.freezeHandles() : t3.commands.unfreezeHandles());
      }, [t3]), closeMenu: a2 };
    })({ editor: c2 });
    return (0, r.useEffect)(() => {
      null == i2 || i2(p2);
    }, [p2, i2]), (0, l.jsx)(w.W1, { open: p2, onOpenChange: m2, placement: "bottom-start", trigger: (0, l.jsx)(w.IU, { ref: t2, className: (0, u.cn)("expandable-menu-button", p2 && "menu-opened", o2), "aria-label": "Table cells option", "aria-haspopup": "menu", "aria-expanded": p2, ...s2, children: (0, l.jsx)(a, { className: "tiptap-button-icon" }) }), children: (0, l.jsx)(N, { onClose: h2 }) });
  });
  k.displayName = "TableCellHandleMenu";
}, 92952: (e, t, n) => {
  "use strict";
  n.d(t, { No: () => c, zQ: () => o });
  var l = n(51009), r = n(317), a = n(96610), i = n(53239);
  function o(e2) {
    return !(!e2 || !e2.isEditable || (0, a.ee)(e2, ["image"], true)) && e2.can().setMark("link");
  }
  function s(e2) {
    return !!e2 && !!e2.isEditable && e2.isActive("link");
  }
  function c(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, onSetLink: c2 } = e2 || {}, { editor: d } = (0, r.l)(t2), { isVisible: u, canSet: p, isActive: m } = (function(e3) {
      let { editor: t3, hideWhenUnavailable: n3 = false } = e3, l2 = o(t3), r2 = s(t3), [c3, d2] = (0, i.useState)(true);
      return (0, i.useEffect)(() => {
        if (!t3) return;
        let e4 = () => {
          d2((function(e5) {
            let { editor: t4, hideWhenUnavailable: n4 } = e5;
            return !!(0, a.qi)("link", t4) && !!t4 && (!n4 || !!t4.isActive("code") || o(t4));
          })({ editor: t3, hideWhenUnavailable: n3 }));
        };
        return e4(), t3.on("selectionUpdate", e4), () => {
          t3.off("selectionUpdate", e4);
        };
      }, [t3, n3]), { isVisible: c3, canSet: l2, isActive: r2 };
    })({ editor: d, hideWhenUnavailable: n2 }), h = (function(e3) {
      let { editor: t3, onSetLink: n3 } = e3, [l2, r2] = (0, i.useState)(null);
      (0, i.useEffect)(() => {
        if (!t3) return;
        let { href: e4 } = t3.getAttributes("link");
        s(t3) && null === l2 && r2(e4 || "");
      }, [t3, l2]), (0, i.useEffect)(() => {
        if (!t3) return;
        let e4 = () => {
          let { href: e5 } = t3.getAttributes("link");
          r2(e5 || "");
        };
        return t3.on("selectionUpdate", e4), () => {
          t3.off("selectionUpdate", e4);
        };
      }, [t3]);
      let o2 = (0, i.useCallback)(() => {
        if (!l2 || !t3) return;
        let { selection: e4 } = t3.state, a2 = e4.empty, i2 = t3.chain().focus();
        i2 = i2.extendMarkRange("link").setLink({ href: l2 }), a2 && (i2 = i2.insertContent({ type: "text", text: l2 })), i2.run(), r2(null), null == n3 || n3();
      }, [t3, n3, l2]), c3 = (0, i.useCallback)(() => {
        t3 && (t3.chain().focus().extendMarkRange("link").unsetLink().setMeta("preventAutolink", true).run(), r2(""));
      }, [t3]), d2 = (0, i.useCallback)(function() {
        let e4 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "_blank", t4 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "noopener,noreferrer";
        if (!l2) return;
        let n4 = (0, a.Jf)(l2, window.location.href);
        "#" !== n4 && window.open(n4, e4, t4);
      }, [l2]);
      return { url: l2 || "", setUrl: r2, setLink: o2, removeLink: c3, openLink: d2 };
    })({ editor: d, onSetLink: c2 });
    return { isVisible: u, canSet: p, isActive: m, label: "Link", Icon: l.q, ...h };
  }
}, 93302: (e, t, n) => {
  "use strict";
  n.d(t, { s: () => o });
  var l = n(458), r = n(60450), a = n(48883), i = n(53239);
  let o = (e2) => {
    var t2, n2;
    let { editor: o2, collabToken: s } = e2, c = null == o2 || null == (n2 = o2.storage) || null == (t2 = n2.providerExtension) ? void 0 : t2.provider, { user: d } = (0, l.Jd)(), { authState: u } = (0, a.Z)(), p = (0, i.useMemo)(() => {
      var e3;
      return "logged in" === u.name && null != (e3 = u.user.name) ? e3 : "";
    }, [u]), m = (0, i.useMemo)(() => {
      var e3;
      return "logged in" === u.name && null != (e3 = u.user.ssoUserId) ? e3 : "";
    }, [u]), { color: h, isOwner: g, name: f, id: x } = d, C = (0, r.f)(null != s ? s : ""), b = (0, i.useMemo)(() => ({ indicatorColor: null != h ? h : "#BCC7DC", name: f.length ? f : p, id: (null == x ? void 0 : x.length) ? x : m }), [h, f, p, x, m]), v = (0, i.useCallback)((e3) => {
      o2 && o2.chain().focus().unselectThread().setThread({ content: e3, commentData: { user: b, createdAt: Date.now(), updatedAt: Date.now() }, data: { user: b } }).setTextSelection({ from: o2.state.selection.from, to: o2.state.selection.to }).commentInputHide().run();
    }, [o2, b]);
    return { provider: c, isOwner: null != g ? g : C.isOwner, userDetails: b, createThread: v };
  };
}, 93450: (e, t, n) => {
  "use strict";
  n.d(t, { W: () => p });
  var l = n(80263), r = n(44020), a = n(82524), i = n(12e3), o = n(20925), s = n(317), c = n(30131), d = n(78538), u = n(53239);
  let p = (e2) => {
    let { editor: t2, floatingOptions: n2, selector: p2 = "tiptap-suggestion-menu", children: m, maxHeight: h = 384, pluginKey: g = d.X3, ...f } = e2, { editor: x } = (0, s.l)(t2), [C, b] = (0, u.useState)(false), [v, w] = (0, u.useState)(null), [y, j] = (0, u.useState)(null), [I, N] = (0, u.useState)([]), [k, R] = (0, u.useState)(""), [, E] = (0, u.useState)(null), { ref: S, style: M, getFloatingProps: L, isMounted: A } = (0, i.K)(C, v, 1e3, { placement: "bottom-start", middleware: [(0, r.cY)(10), (0, r.UU)({ mainAxis: true, crossAxis: false }), (0, r.BN)(), (0, r.Ej)({ apply(e3) {
      let { availableHeight: t3, elements: n3 } = e3;
      if (n3.floating) {
        let e4 = h ? Math.min(h, t3) : t3;
        n3.floating.style.setProperty("--suggestion-menu-max-height", "".concat(e4, "px"));
      }
    } })], onOpenChange(e3) {
      e3 || b(false);
    }, ...n2 }), H = (0, u.useRef)(f);
    (0, u.useEffect)(() => {
      H.current = f;
    }, [f]);
    let T = (0, u.useCallback)(() => {
      b(false);
    }, []);
    (0, u.useEffect)(() => {
      if (!x || x.isDestroyed) return;
      x.state.plugins.find((e4) => e4.spec.key === g) && x.unregisterPlugin(g);
      let e3 = (0, d.V0)({ pluginKey: g instanceof c.hs ? g : new c.hs(g), editor: x, allow(e4) {
        try {
          let t3 = x.state.doc.resolve(e4.range.from);
          for (let e5 = t3.depth; e5 > 0; e5--) if ("image" === t3.node(e5).type.name || "table" === t3.node(e5).type.name) return false;
          return true;
        } catch (e5) {
          return false;
        }
      }, command(e4) {
        var t3, n3;
        let { editor: l2, range: r2, props: i2 } = e4;
        if (!r2) return;
        let { view: o2, state: s2 } = l2, { selection: c2 } = s2;
        if (!l2.extensionManager.extensions.some((e5) => {
          var t4, n4;
          return "mention" === e5.name && (null == (n4 = e5.options) || null == (t4 = n4.suggestion) ? void 0 : t4.char) === H.current.char;
        }) && !(null == i2 ? void 0 : i2.keepMenuOpen)) {
          let e5 = c2.$from.pos, t4 = null == (n3 = c2.$head) ? void 0 : n3.nodeBefore, l3 = t4 ? (0, a.K)(e5, t4, H.current.char) : c2.$from.start(), r3 = s2.tr.deleteRange(l3, e5);
          o2.dispatch(r3);
        }
        let d2 = o2.state.selection.$to.nodeAfter, u2 = null == d2 || null == (t3 = d2.text) ? void 0 : t3.startsWith(" "), p3 = { ...r2 };
        u2 && (p3.to += 1), i2.onSelect({ editor: l2, range: p3, context: i2.context });
      }, render: () => ({ onStart: (e4) => {
        var t3;
        w(null != (t3 = e4.decorationNode) ? t3 : null), j(() => e4.command), N(e4.items), R(e4.query), E(e4.range), b(true);
      }, onUpdate: (e4) => {
        var t3;
        w(null != (t3 = e4.decorationNode) ? t3 : null), j(() => e4.command), N(e4.items), R(e4.query), E(e4.range);
      }, onKeyDown: (e4) => "Escape" === e4.event.key && (T(), true), onExit: () => {
        w(null), j(null), N([]), R(""), E(null), b(false);
      } }), ...H.current });
      return x.registerPlugin(e3), () => {
        x.isDestroyed || x.unregisterPlugin(g);
      };
    }, [x, g, T]);
    let Z = (0, u.useCallback)((e3) => {
      e3.keepMenuOpen || T(), y && y(e3);
    }, [T, y]), { selectedIndex: V } = (0, o.X)({ editor: x, query: k, items: I, onSelect: Z });
    return A && C && x ? (0, l.jsx)("div", { ref: S, style: M, ...L(), "data-selector": p2, className: "tiptap-suggestion-menu", role: "listbox", "aria-label": "Suggestions", onPointerDown: (e3) => e3.preventDefault(), children: m({ items: I, selectedIndex: V, onSelect: Z }) }) : null;
  };
}, 93653: () => {
}, 93776: (e, t, n) => {
  "use strict";
  n.d(t, { O_: () => u, pc: () => d });
  var l = n(88515), r = n(317), a = n(30131), i = n(53239);
  let o = ["doc", "paragraph", "heading", "bulletList", "orderedList"], s = [{ type: "paragraph", label: "Text", isActive: (e2) => e2.isActive("paragraph") && !e2.isActive("heading") && !e2.isActive("bulletList") && !e2.isActive("orderedList") && !e2.isActive("taskList") && !e2.isActive("blockquote") && !e2.isActive("codeBlock") }, { type: "heading", label: "Heading 1", level: 1, isActive: (e2) => e2.isActive("heading", { level: 1 }) }, { type: "heading", label: "Heading 2", level: 2, isActive: (e2) => e2.isActive("heading", { level: 2 }) }, { type: "heading", label: "Heading 3", level: 3, isActive: (e2) => e2.isActive("heading", { level: 3 }) }, { type: "bulletList", label: "Bulleted list", isActive: (e2) => e2.isActive("bulletList") }, { type: "orderedList", label: "Numbered list", isActive: (e2) => e2.isActive("orderedList") }];
  function c(e2, t2) {
    if (!e2 || !e2.isEditable) return false;
    let n2 = t2 || o, { selection: l2 } = e2.state;
    if (l2 instanceof a.nh) {
      let e3 = l2.node.type.name;
      return n2.includes(e3);
    }
    let { $anchor: r2 } = l2, i2 = r2.parent.type.name;
    return n2.includes(i2);
  }
  function d(e2) {
    return e2 ? s.filter((t2) => e2.includes(t2.type)) : s;
  }
  function u(e2) {
    let { editor: t2, hideWhenUnavailable: n2 = false, blockTypes: a2, onOpenChange: o2 } = e2 || {}, { editor: s2 } = (0, r.l)(t2), [u2, p] = (0, i.useState)(false), [m, h] = (0, i.useState)(true), g = c(s2, a2), f = (function(e3, t3) {
      if (!e3) return d(t3)[0];
      let n3 = d(t3);
      return n3.find((t4) => t4.isActive(e3)) || n3[0];
    })(s2, a2), x = (0, i.useCallback)((e3) => {
      s2 && g && (p(e3), null == o2 || o2(e3));
    }, [g, s2, o2]);
    return (0, i.useEffect)(() => {
      if (!s2) return;
      let e3 = () => {
        h((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3, blockTypes: l2 } = e4;
          return !(!t3 || t3.isActive("table")) && (!n3 || !!t3.isActive("code") || c(t3, l2));
        })({ editor: s2, hideWhenUnavailable: n2, blockTypes: a2 }));
      };
      return e3(), s2.on("selectionUpdate", e3), () => {
        s2.off("selectionUpdate", e3);
      };
    }, [s2, n2, a2]), { isVisible: m, canToggle: g, isOpen: u2, setIsOpen: p, activeBlockType: f, handleOpenChange: x, filteredOptions: d(a2), label: "Turn into (current: ".concat((null == f ? void 0 : f.label) || "Text", ")"), Icon: l.D };
  }
}, 93873: (e, t, n) => {
  "use strict";
  n.d(t, { O: () => i });
  var l = n(78773), r = n(78370), a = n(78759);
  function i() {
    let { webApiClient: e2 } = (0, r.p)(), t2 = (0, l.useQueryClient)();
    return (0, l.useMutation)({ mutationFn: async (t3) => {
      let { libraryId: n2, itemIds: l2 } = t3, r2 = l2.map((e3) => "itemIds=".concat(e3)).join("&");
      return await e2.delete("/api/v1/libraries/".concat(n2, "/items/bulk?").concat(r2));
    }, onSuccess: () => {
      t2.invalidateQueries({ queryKey: [a.l] });
    } });
  }
}, 94141: (e, t, n) => {
  "use strict";
  n.d(t, { b: () => i });
  var l = n(66381), r = n(49588), a = n(78370);
  function i() {
    let { webApiClient: e2 } = (0, a.p)();
    return { fetchWriteResponse: async function(t2) {
      return e2.post("/api/v3/write", t2).then((e3) => r.Lo.parse(e3));
    }, fetchRewriteResponse: async function(t2, n2, a2) {
      let i2 = a2 ? { ...n2, source: a2 } : n2;
      switch (t2) {
        case l.O5.PARAPHRASE:
          return e2.post("/api/v2/paraphrase/rewrite", i2).then(r.i.parse);
        case l.O5.ACADEMIC_TONE:
          return e2.post("/api/v1/paraphrase/academic-tone", i2).then(r.i.parse);
        case l.O5.TRIM:
          return e2.post("/api/v2/paraphrase/trim", i2).then(r.i.parse);
        default:
          return e2.post("/api/v2/paraphrase/rewrite", i2).then(r.i.parse);
      }
    }, fetchTemplatesResponse: async function(t2, n2) {
      if (t2 !== l.O5.OUTLINES) return void console.warn("Unsupported feature: ".concat(t2));
      {
        if (!("articleType" in n2 && "sessionId" in n2 && "subjectArea" in n2 && "description" in n2 || "submissionId" in n2)) throw Error("Invalid input type for feature: ".concat(t2));
        let l2 = new FormData();
        return n2.submissionId ? l2.append("submissionId", "".concat(n2.submissionId)) : (n2.file && l2.append("file", n2.file), n2.description && l2.append("description", "".concat(n2.description)), l2.append("subjectArea", "".concat(n2.subjectArea)), l2.append("articleType", "".concat(n2.articleType)), l2.append("sessionId", "".concat(n2.sessionId))), n2.source && l2.append("source", "".concat(n2.source)), e2.post("/api/v2/generate-outline", l2).then(r.i.parse);
      }
    } };
  }
}, 94803: (e, t, n) => {
  "use strict";
  n.d(t, { q: () => o });
  var l = n(57622), r = n(317), a = n(14631), i = n(53239);
  function o() {
    let e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, { editor: t2, onTargetFound: n2 = () => {
    }, onTargetNotFound: o2 = () => {
    } } = e2, { editor: s } = (0, r.l)(t2), c = (0, i.useCallback)((e3) => {
      var t3, n3, r2;
      if (!s) return false;
      let i2 = null != (r2 = null == (n3 = (0, a.hF)(s, "uniqueID")) || null == (t3 = n3.options) ? void 0 : t3.attributeName) ? r2 : "data-id", o3 = null;
      return s.state.doc.descendants((t4, n4) => {
        var l2;
        return (null == (l2 = t4.attrs) ? void 0 : l2[i2]) !== e3 || (o3 = n4, false);
      }), null !== o3 && ((0, l.OA)(s, o3), setTimeout(() => {
        let e4 = s.view.nodeDOM(o3);
        e4 && e4.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 0), true);
    }, [s]), d = (0, i.useCallback)(function() {
      var e3;
      let t3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0, l2 = null == (e3 = window.location.hash) ? void 0 : e3.substring(1);
      l2 && setTimeout(() => {
        c(l2) ? n2(l2) : o2(l2);
      }, t3);
    }, [c, n2, o2]);
    return (0, i.useEffect)(() => {
      var e3, t3;
      if (!s) return;
      let n3 = null == (t3 = s.extensionManager.extensions.find((e4) => "collaborationCaret" === e4.name)) || null == (e3 = t3.options) ? void 0 : e3.provider;
      if (null == n3 ? void 0 : n3.on) {
        let e4 = () => d(500);
        return n3.on("synced", e4), () => {
          var t4;
          null == (t4 = n3.off) || t4.call(n3, "synced", e4);
        };
      }
      d(500);
    }, [s, d]), (0, i.useEffect)(() => {
      let e3 = () => d(), t3 = () => d(500);
      return window.addEventListener("hashchange", e3), window.addEventListener("pageshow", t3), window.addEventListener("popstate", e3), () => {
        window.removeEventListener("hashchange", e3), window.removeEventListener("pageshow", t3), window.removeEventListener("popstate", e3);
      };
    }, [d]), { scrollToHash: c };
  }
}, 94837: (e, t, n) => {
  "use strict";
  n.d(t, { D: () => o });
  var l = n(68102), r = n(30131), a = n(12029);
  let i = new r.hs("commentIndicator"), o = l.YY.create({ name: "commentIndicator", addProseMirrorPlugins() {
    return [new r.k_({ key: i, state: { init: () => ({ lastUpdate: 0 }), apply: (e2, t2) => (null == e2 ? void 0 : e2.getMeta("commentStorageUpdate")) ? { ...t2, lastUpdate: Date.now() } : t2 }, props: { decorations: (e2) => {
      let { doc: t2 } = e2, n2 = [], l2 = /* @__PURE__ */ new Map();
      for (let [e3, u] of (t2.descendants((e4, n3) => {
        let r3 = e4.marks.find((e5) => e5.attrs["data-thread-id"]), a2 = null == r3 ? void 0 : r3.attrs["data-thread-id"];
        if (a2 && !l2.has(a2)) {
          let e5 = t2.resolve(n3), r4 = false;
          for (let t3 = e5.depth; t3 > 0; t3--) if ("tableCell" === e5.node(t3).type.name || "tableHeader" === e5.node(t3).type.name) {
            r4 = true;
            break;
          }
          l2.set(a2, { pos: n3, isInsideTable: r4 });
        }
      }), l2.entries())) {
        var r2, i2, o2;
        let { pos: t3, isInsideTable: l3 } = u, p = null == (i2 = this.editor.storage.comments) || null == (r2 = i2.threads) ? void 0 : r2.find((t4) => t4.id === e3), m = (null == p || null == (o2 = p.comments) ? void 0 : o2.length) || 0, h = null == p ? void 0 : p.resolvedAt, g = h ? d : m ? c : s;
        n2.push(a.NZ.widget(t3, () => {
          let t4 = document.createElement("span");
          return t4.className = l3 ? "comment-indicator comment-indicator-table" : "comment-indicator", t4.dataset.threadId = e3, t4.innerHTML = '\n            <div id="'.concat(h ? "resolved" : "unresolved", '" class="count-container">\n              ').concat(g, "\n              ").concat(m && !h ? '<span class="comment-count">'.concat(m > 9 ? "+9" : m > 1 ? "+".concat(m) : m, "</span>") : "", "\n            </div>"), t4.addEventListener("mousedown", (t5) => {
            var n3, l4;
            t5.preventDefault(), t5.stopImmediatePropagation(), null == (n3 = (l4 = this.options).handleRedirectToCommentThread) || n3.call(l4, e3), this.editor.commands.selectThread({ id: e3 });
          }), t4;
        }, { side: -1, key: "comment-".concat(e3, "-").concat(m) }));
      }
      return a.zF.create(t2, n2);
    } } })];
  }, addCommands: () => ({ updateCommentIndicators: () => (e2) => {
    let { tr: t2, dispatch: n2 } = e2;
    return n2 && (t2.setMeta("commentStorageUpdate", true), n2(t2)), true;
  } }) }), s = '\n  <svg\n    class="comment-icon"\n    width="16"\n    height="16"\n    viewBox="0 0 16 16"\n    fill="none"\n    xmlns="http://www.w3.org/2000/svg"\n  >\n    <path\n      opacity="0.4"\n      d="M0 2.99988V9.99988C0 11.6561 1.34375 12.9999 3 12.9999H4V15.2499C4 15.6655 4.33437 15.9999 4.75 15.9999C4.9125 15.9999 5.06875 15.9468 5.2 15.8499L8.8 13.1499C8.93125 13.053 9.0875 12.9999 9.25 12.9999H13C14.6562 12.9999 16 11.6561 16 9.99988V2.99988C16 1.34363 14.6562 -0.00012207 13 -0.00012207H3C1.34375 -0.00012207 0 1.34363 0 2.99988ZM5 6.49988C5 6.76509 4.89464 7.01945 4.70711 7.20698C4.51957 7.39452 4.26522 7.49988 4 7.49988C3.73478 7.49988 3.48043 7.39452 3.29289 7.20698C3.10536 7.01945 3 6.76509 3 6.49988C3 6.23466 3.10536 5.98031 3.29289 5.79277C3.48043 5.60524 3.73478 5.49988 4 5.49988C4.26522 5.49988 4.51957 5.60524 4.70711 5.79277C4.89464 5.98031 5 6.23466 5 6.49988ZM9 6.49988C9 6.76509 8.89464 7.01945 8.70711 7.20698C8.51957 7.39452 8.26522 7.49988 8 7.49988C7.73478 7.49988 7.48043 7.39452 7.29289 7.20698C7.10536 7.01945 7 6.76509 7 6.49988C7 6.23466 7.10536 5.98031 7.29289 5.79277C7.48043 5.60524 7.73478 5.49988 8 5.49988C8.26522 5.49988 8.51957 5.60524 8.70711 5.79277C8.89464 5.98031 9 6.23466 9 6.49988ZM13 6.49988C13 6.76509 12.8946 7.01945 12.7071 7.20698C12.5196 7.39452 12.2652 7.49988 12 7.49988C11.7348 7.49988 11.4804 7.39452 11.2929 7.20698C11.1054 7.01945 11 6.76509 11 6.49988C11 6.23466 11.1054 5.98031 11.2929 5.79277C11.4804 5.60524 11.7348 5.49988 12 5.49988C12.2652 5.49988 12.5196 5.60524 12.7071 5.79277C12.8946 5.98031 13 6.23466 13 6.49988Z"\n      fill="currentColor"\n    />\n  </svg>\n', c = ' <svg class="comment-icon" width="16" height="16" viewBox="0 0 16 16" \n       xmlns="http://www.w3.org/2000/svg">\n    <path \n          d="M0 2.99988V9.99988C0 11.6561 1.34375 12.9999 3 12.9999H4V15.2499C4 15.6655 4.33437 15.9999 4.75 15.9999C4.9125 15.9999 5.06875 15.9468 5.2 15.8499L8.8 13.1499C8.93125 13.053 9.0875 12.9999 9.25 12.9999H13C14.6562 12.9999 16 11.6561 16 9.99988V2.99988C16 1.34363 14.6562 -0.00012207 13 -0.00012207H3C1.34375 -0.00012207 0 1.34363 0 2.99988Z" \n          opacity="0.4" fill="currentColor"/>\n  </svg>', d = '<svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path opacity="1" d="M0.875 3.04688V8.40625C0.875 9.67432 1.90381 10.7031 3.17188 10.7031H3.9375V12.4258C3.9375 12.744 4.19351 13 4.51172 13C4.63613 13 4.75576 12.9593 4.85625 12.8852L7.6125 10.818C7.71299 10.7438 7.83262 10.7031 7.95703 10.7031H10.8281C12.0962 10.7031 13.125 9.67432 13.125 8.40625V3.04688C13.125 1.77881 12.0962 0.75 10.8281 0.75H3.17188C1.90381 0.75 0.875 1.77881 0.875 3.04688ZM5.00938 5.87969C4.81797 5.62607 4.87061 5.26719 5.12422 5.07578C5.37783 4.88438 5.73672 4.93701 5.92812 5.19063L6.57412 6.05195L8.04316 3.70005C8.21064 3.43208 8.56475 3.34834 8.83511 3.51821C9.10547 3.68809 9.18682 4.03979 9.01694 4.31016L7.10288 7.37266C7.00239 7.53296 6.83013 7.63345 6.64111 7.64302C6.4521 7.65259 6.27026 7.56645 6.15781 7.41333L5.00938 5.88208V5.87969Z" fill="#BCC7DC"/>\n</svg>\n';
}, 95287: () => {
}, 96178: (e, t, n) => {
  "use strict";
  n.d(t, { Z7: () => d, eu: () => s, q5: () => c });
  var l = n(80263);
  n(36003);
  var r = n(53239);
  let a = (0, r.createContext)(void 0), i = () => {
    let e2 = (0, r.useContext)(a);
    if (!e2) throw Error("Avatar components must be used within an Avatar.Root");
    return e2;
  }, o = (e2, t2) => {
    let n2 = e2 ? "loading" : "error", [l2, a2] = (0, r.useState)(n2);
    return (0, r.useLayoutEffect)(() => {
      if (!e2) return;
      let n3 = true, l3 = new window.Image(), r2 = (e3) => () => {
        n3 && a2(e3);
      };
      return l3.onload = r2("loaded"), l3.onerror = r2("error"), l3.src = e2, t2 && (l3.referrerPolicy = t2), () => {
        n3 = false;
      };
    }, [e2, t2]), l2;
  }, s = (0, r.forwardRef)((e2, t2) => {
    let { children: n2, className: i2 = "", size: o2 = "default", userColor: s2, ...c2 } = e2, [d2, u] = (0, r.useState)("idle"), p = (0, r.useCallback)((e3) => {
      u(e3);
    }, []), m = (0, r.useMemo)(() => ({ imageLoadingStatus: d2, onImageLoadingStatusChange: p, size: o2 }), [d2, p, o2]);
    return (0, l.jsx)(a.Provider, { value: m, children: (0, l.jsx)("span", { ...c2, ref: t2, className: "tiptap-avatar ".concat(i2), style: s2 ? { "--dynamic-user-color": s2 } : void 0, "data-size": o2, children: (0, l.jsx)("span", { className: "tiptap-avatar-item", children: n2 }) }) });
  });
  s.displayName = "Avatar", (0, r.forwardRef)((e2, t2) => {
    let { onLoadingStatusChange: n2, src: a2, className: s2 = "", ...c2 } = e2, { onImageLoadingStatusChange: d2 } = i(), u = o(a2, c2.referrerPolicy);
    return ((0, r.useLayoutEffect)(() => {
      "idle" !== u && (null == n2 || n2(u), d2(u));
    }, [u, n2, d2]), "loaded" !== u) ? null : (0, l.jsx)("img", { ...c2, ref: t2, src: a2, className: "tiptap-avatar-image ".concat(s2) });
  }).displayName = "AvatarImage";
  let c = (0, r.forwardRef)((e2, t2) => {
    let { delayMs: n2, className: a2 = "", children: o2, ...s2 } = e2, c2 = i(), [d2, u] = (0, r.useState)(void 0 === n2);
    return ((0, r.useEffect)(() => {
      if (void 0 !== n2) {
        let e3 = window.setTimeout(() => u(true), n2);
        return () => window.clearTimeout(e3);
      }
    }, [n2]), d2 && "loaded" !== c2.imageLoadingStatus) ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-avatar-bg ".concat(a2) }), (0, l.jsx)("span", { ...s2, ref: t2, className: "tiptap-avatar-fallback ".concat(a2), children: o2 })] }) : null;
  });
  c.displayName = "AvatarFallback";
  let d = (e2) => {
    let { maxVisible: t2, children: n2, className: a2 = "", ...i2 } = e2, o2 = r.Children.toArray(n2), d2 = t2 ? o2.slice(0, t2) : o2, u = o2.length - d2.length, p = {};
    return r.Children.forEach(n2, (e3) => {
      if ((0, r.isValidElement)(e3) && e3.type && "string" != typeof e3.type && "Avatar" === e3.type.displayName) {
        p = { ...p, ...e3.props };
        return;
      }
    }), (0, l.jsxs)("div", { ...i2, className: "tiptap-avatar-group ".concat(a2), "data-max-user-visible": t2, children: [d2, u > 0 && (0, l.jsx)(s, { ...p, children: (0, l.jsxs)(c, { children: ["+", u] }) })] });
  };
  d.displayName = "AvatarGroup";
}, 96248: (e, t, n) => {
  "use strict";
  n.d(t, { F: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M14.7072 4.70711C15.0977 4.31658 15.0977 3.68342 14.7072 3.29289C14.3167 2.90237 13.6835 2.90237 13.293 3.29289L8.69294 7.89286L8.68594 7.9C8.13626 8.46079 7.82837 9.21474 7.82837 10C7.82837 10.2306 7.85491 10.4584 7.90631 10.6795L2.29289 16.2929C2.10536 16.4804 2 16.7348 2 17V20C2 20.5523 2.44772 21 3 21H12C12.2652 21 12.5196 20.8946 12.7071 20.7071L15.3205 18.0937C15.5416 18.1452 15.7695 18.1717 16.0001 18.1717C16.7853 18.1717 17.5393 17.8639 18.1001 17.3142L22.7072 12.7071C23.0977 12.3166 23.0977 11.6834 22.7072 11.2929C22.3167 10.9024 21.6835 10.9024 21.293 11.2929L16.6971 15.8887C16.5105 16.0702 16.2605 16.1717 16.0001 16.1717C15.7397 16.1717 15.4897 16.0702 15.303 15.8887L10.1113 10.697C9.92992 10.5104 9.82837 10.2604 9.82837 10C9.82837 9.73963 9.92992 9.48958 10.1113 9.30297L14.7072 4.70711ZM13.5858 17L9.00004 12.4142L4 17.4142V19H11.5858L13.5858 17Z", fill: "currentColor" }) });
  });
  r.displayName = "HighlighterIcon";
}, 96463: () => {
}, 96812: () => {
}, 96922: (e, t, n) => {
  "use strict";
  n.d(t, { x: () => u });
  var l = n(80263), r = n(11546), a = n(73231), i = n(63159);
  n(50163);
  var o = n(317), s = n(96610), c = n(53239);
  function d(e2) {
    let { shortcutKeys: t2 = i.Ji } = e2;
    return (0, l.jsx)(r.E, { children: (0, s.wi)({ shortcutKeys: t2 }) });
  }
  let u = (0, c.forwardRef)((e2, t2) => {
    let { editor: n2, textColor: r2, text: s2, hideWhenUnavailable: u2 = false, onApplied: p, showShortcut: m = false, onClick: h, children: g, style: f, ...x } = e2, { editor: C } = (0, o.l)(n2), { isVisible: b, canColorText: v, isActive: w, handleColorText: y, label: j, shortcutKeys: I, Icon: N } = (0, i.y6)({ editor: C, textColor: r2, label: s2 || "Color text to ".concat(r2), hideWhenUnavailable: u2, onApplied: p }), k = (0, c.useCallback)((e3) => {
      null == h || h(e3), e3.defaultPrevented || y();
    }, [y, h]), R = (0, c.useMemo)(() => ({ ...f, "--color-text-button-color": r2 }), [r2, f]);
    return b ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", "data-active-state": w ? "on" : "off", role: "button", tabIndex: -1, disabled: !v, "data-disabled": !v, "aria-label": j, "aria-pressed": w, tooltip: j, onClick: k, style: R, ...x, ref: t2, children: null != g ? g : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("span", { className: "tiptap-button-color-text", style: { color: r2 }, children: (0, l.jsx)(N, { className: "tiptap-button-icon", style: { color: r2, flexGrow: 1 } }) }), s2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: s2 }), m && (0, l.jsx)(d, { shortcutKeys: I })] }) }) : null;
  });
  u.displayName = "ColorTextButton";
}, 96949: (e, t, n) => {
  "use strict";
  n.d(t, { D: () => a });
  var l = n(79002), r = n(42459);
  let a = (e2) => {
    let t2 = (0, l.er)({ editor: e2, selector: (t3) => {
      if (!e2 || null === t3.editor) return { characters: 0, words: 0, selectedWords: 0 };
      try {
        var n2, l2, a2, i;
        let { characters: e3, words: o } = (null == (n2 = t3.editor) ? void 0 : n2.storage.characterCount) || { characters: () => 0, words: () => 0 }, s = null == (a2 = t3.editor) || null == (l2 = a2.state) ? void 0 : l2.selection, c = 0;
        return s && !s.empty && (c = (0, r.f)(null == (i = t3.editor) ? void 0 : i.state.doc, s.from, s.to).trim().split(/\s+/).filter(Boolean).length), { characters: e3(), words: o(), selectedWords: c };
      } catch (e3) {
        return console.error("TipTap Error: useEditorWordCount", JSON.stringify(e3)), { characters: 0, words: 0, selectedWords: 0 };
      }
    } });
    return { words: (null == t2 ? void 0 : t2.words) || 0, selectedWords: (null == t2 ? void 0 : t2.selectedWords) || 0 };
  };
}, 97085: (e, t, n) => {
  "use strict";
  n.d(t, { f: () => r, s: () => a });
  var l = n(82579);
  let r = { default: null, parseHTML: (e2) => {
    var t2;
    return (0, l.Hx)(null == (t2 = "FIGURE" === e2.tagName ? e2.querySelector("img") : e2) ? void 0 : t2.getAttribute(l.K9));
  }, renderHTML: (e2) => {
    let { diagramSource: t2 } = e2;
    return t2 ? { [l.K9]: (0, l.Nk)(t2) } : {};
  } }, a = (e2) => (null == e2 ? void 0 : e2.type.name) === "image" && "string" == typeof e2.attrs.diagramSource && e2.attrs.diagramSource || null;
}, 97349: (e, t, n) => {
  "use strict";
  n.d(t, { K: () => x });
  var l = n(80263), r = n(11230), a = n.n(r), i = n(53239), o = n(29037), s = n(99770);
  function c(e2) {
    let { ancestorIsLast: t2 } = e2;
    return (0, l.jsx)(l.Fragment, { children: t2.map((e3, n2) => {
      let r2 = n2 === t2.length - 1;
      return (0, l.jsxs)("span", { className: "relative self-stretch -my-1.5 shrink-0", style: { width: 20 }, "aria-hidden": true, children: [(!e3 || r2) && (0, l.jsx)("span", { className: a()("absolute right-0 top-0 border-0 border-l border-dashed border-gray-6", e3 ? "h-1/2" : "bottom-0") }), r2 && (0, l.jsx)("span", { className: "absolute left-full top-1/2 w-2 border-0 border-t border-dashed border-gray-6" })] }, n2);
    }) });
  }
  function d(e2) {
    let { ancestorIsLast: t2, name: n2, onNameChange: r2, onSubmit: a2, onCancel: i2, showValidation: d2, errorMessage: u2, isSubmitting: p2, inputRef: m2 } = e2;
    return (0, l.jsxs)("div", { className: "py-2 pl-3 pr-3", "data-test-id": "inline-create-row", children: [(0, l.jsxs)("div", { className: "flex items-center gap-2", children: [(0, l.jsx)("span", { className: "w-4 h-4 flex-shrink-0", "aria-hidden": true }), (0, l.jsx)(c, { ancestorIsLast: t2 }), (0, l.jsx)(o.W6, { className: "w-4 h-4 text-gray-11 flex-shrink-0" }), (0, l.jsx)("input", { ref: m2, type: "text", value: n2, disabled: p2, onChange: (e3) => r2(e3.target.value), placeholder: "Collection name", onKeyDown: (e3) => {
      "Enter" === e3.key && a2(), "Escape" === e3.key && i2();
    }, className: "flex-1 min-w-0 text-[15px] outline-none bg-gray-2 text-gray-12 placeholder-gray-9 px-2 py-1 !border !border-solid !border-blue-9 rounded-md focus:!border-blue-9 transition-colors disabled:opacity-60" }), (0, l.jsx)(s.V, { type: "button", onClick: a2, disabled: 0 === n2.trim().length || p2, "aria-label": "Create collection", className: "flex items-center justify-center w-7 h-7 p-0 flex-shrink-0 ml-1 bg-transparent border-none cursor-pointer text-gray-10 hover:bg-gray-4 rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed", children: (0, l.jsx)(o.jP, { className: "w-4 h-4" }) }), (0, l.jsx)(s.V, { type: "button", onClick: i2, disabled: p2, "aria-label": "Cancel new collection", className: "flex items-center justify-center w-7 h-7 p-0 flex-shrink-0 bg-transparent border-none cursor-pointer text-gray-10 hover:text-gray-12 hover:bg-gray-4 rounded transition-colors disabled:opacity-40", children: (0, l.jsx)(o.bp, { className: "w-4 h-4" }) })] }), d2 && (0, l.jsx)("p", { className: "mt-1 text-[14px] text-red-9", children: "Collection name cannot be blank." }), !d2 && u2 && (0, l.jsx)("p", { className: "mt-1 text-[14px] text-red-9", children: u2 })] });
  }
  function u(e2) {
    var t2, n2, r2;
    let { collection: i2, ancestorIsLast: d2, checkedIds: p2, disabledIds: m2, expandedIds: h2, forceExpand: g2, onToggleExpand: f2, onToggleCheck: x2, inlineCreate: C } = e2, b = (null != (r2 = null == (t2 = i2.children) ? void 0 : t2.length) ? r2 : 0) > 0, v = g2 || h2.has(i2.id), w = p2.has(i2.id), y = m2.has(i2.id);
    return (0, l.jsxs)("div", { "data-test-id": "checklist-row", children: [(0, l.jsxs)("div", { onPointerDown: (e3) => e3.stopPropagation(), onClick: (e3) => {
      e3.stopPropagation(), y || x2(i2.id);
    }, className: a()("group relative flex items-center h-12 px-4 transition-colors duration-100 gap-2", { "hover:bg-gray-3": !y, "opacity-50 cursor-not-allowed": y, "cursor-pointer": !y }), children: [w && !y ? (0, l.jsx)(o.LT, { className: "w-4 h-4 flex-shrink-0 text-blue-9" }) : (0, l.jsx)(o.pn, { className: "w-4 h-4 flex-shrink-0 text-blue-8" }), (0, l.jsx)(c, { ancestorIsLast: d2 }), (0, l.jsx)(o.W6, { className: a()("w-4 h-4 flex-shrink-0 transition-colors", w && !y ? "text-blue-9" : "text-gray-10") }), (0, l.jsx)("div", { className: a()("flex-1 text-[15px] truncate transition-colors", w && !y ? "font-semibold text-blue-12" : "font-medium text-gray-12"), children: i2.name }), b && (0, l.jsx)(s.V, { type: "button", className: "flex items-center justify-center w-6 h-6 p-0 flex-shrink-0 ml-auto bg-transparent border-none cursor-pointer rounded-md hover:bg-gray-5 transition-colors", onClick: (e3) => {
      e3.stopPropagation(), f2(i2.id);
    }, tabIndex: -1, "aria-label": v ? "Collapse collection" : "Expand collection", children: (0, l.jsx)(o.rI, { className: a()("w-3.5 h-3.5 text-gray-10 transition-transform duration-200", v && "rotate-180") }) })] }), v && b && (0, l.jsx)("div", { children: null == (n2 = i2.children) ? void 0 : n2.map((e3, t3) => {
      var n3, r3;
      return (0, l.jsx)(u, { collection: e3, ancestorIsLast: [...d2, t3 === (null != (r3 = null == (n3 = i2.children) ? void 0 : n3.length) ? r3 : 0) - 1], checkedIds: p2, disabledIds: m2, expandedIds: h2, forceExpand: g2, onToggleExpand: f2, onToggleCheck: x2, inlineCreate: C }, e3.id);
    }) })] });
  }
  function p(e2) {
    let { collections: t2, checkedIds: n2, disabledIds: r2 = /* @__PURE__ */ new Set(), expandedIds: a2, searchQuery: i2, onToggleExpand: s2, onToggleCheck: c2, inlineCreate: p2, renderEmptyState: m2 } = e2, h2 = i2.trim().length > 0, g2 = (function e3(t3, n3, l2) {
      let r3 = n3.trim().toLowerCase(), a3 = [];
      for (let o2 of t3) {
        var i3;
        if (l2.has(o2.id)) continue;
        let t4 = e3(null != (i3 = o2.children) ? i3 : [], n3, l2);
        if (!r3) {
          a3.push({ ...o2, children: t4 });
          continue;
        }
        (o2.name.toLowerCase().includes(r3) || t4.length > 0) && a3.push({ ...o2, children: t4 });
      }
      return a3;
    })(t2, i2, r2);
    return (0, l.jsxs)(l.Fragment, { children: [p2 && null === p2.parentId && (0, l.jsx)(d, { ancestorIsLast: [], ...p2 }), 0 !== g2.length || p2 ? g2.map((e3) => (0, l.jsx)(u, { collection: e3, ancestorIsLast: [], checkedIds: n2, disabledIds: r2, expandedIds: a2, forceExpand: h2, onToggleExpand: s2, onToggleCheck: c2, inlineCreate: p2 }, e3.id)) : m2 ? m2(h2) : (0, l.jsxs)("div", { className: "h-full flex flex-col items-center justify-center text-center px-4 py-6", children: [(0, l.jsx)("div", { className: "mb-2 p-2 rounded-full bg-gray-3", children: (0, l.jsx)(o.C0, { className: "w-4 h-4 text-gray-9" }) }), (0, l.jsx)("p", { className: "text-[14px] text-gray-10", children: h2 ? "No collections match your search." : "No collections available." })] })] });
  }
  let m = (e2) => 1 === e2 ? "Collection" : "Collections", h = "https://edit.paperpal.com", g = h ? "".concat(h, "/library") : "/library";
  function f(e2) {
    var t2, n2, l2;
    let r2 = null == (l2 = window.Office) || null == (n2 = l2.context) || null == (t2 = n2.ui) ? void 0 : t2.openBrowserWindow;
    r2 && (e2.preventDefault(), r2(g));
  }
  function x(e2) {
    var t2;
    let { collections: n2, initialSelectedIds: r2, disabledIds: c2, initialExpandedIds: d2, libraryRow: u2, searchPlaceholder: h2 = "Search in Collections...", sectionLabel: x2 = "Add to Collection", saveLabel: C = "Save", onCreateCollection: b, onSave: v, onClose: w, className: y, closeOnOutsideClick: j = false, outsideClickIgnoreSelector: I = '[aria-haspopup][aria-expanded="true"]' } = e2, [N, k] = (0, i.useState)(n2), R = (0, i.useRef)(null), E = (0, i.useRef)(w);
    E.current = w, (0, i.useEffect)(() => {
      if (!j) return;
      let e3 = (e4) => {
        let t3 = R.current, n3 = e4.target;
        !(!t3 || !(n3 instanceof Node) || t3.contains(n3)) && (n3 instanceof Element && I && n3.closest(I) || E.current());
      };
      return document.addEventListener("pointerdown", e3, true), () => document.removeEventListener("pointerdown", e3, true);
    }, [j, I]), (0, i.useEffect)(() => {
      0 === N.length && n2.length > 0 && k(n2);
    }, [n2, N.length]);
    let S = r2.join(","), M = (0, i.useRef)(false), L = (0, i.useMemo)(() => new Set(r2), [S]), [A, H] = (0, i.useState)(() => new Set(r2));
    (0, i.useEffect)(() => {
      M.current || H(new Set(r2));
    }, [S]);
    let [T, Z] = (0, i.useState)(() => null != d2 ? d2 : (function(e3) {
      let t3 = /* @__PURE__ */ new Set(), n3 = (e4) => {
        for (let r3 of e4) {
          var l2;
          (null == (l2 = r3.children) ? void 0 : l2.length) && (t3.add(r3.id), n3(r3.children));
        }
      };
      return n3(e3), t3;
    })(n2)), [V, B] = (0, i.useState)(""), [G, W] = (0, i.useState)(false), [F, O] = (0, i.useState)(null), [P, D] = (0, i.useState)(""), [X, _] = (0, i.useState)(false), [U, Y] = (0, i.useState)(), z = (0, i.useRef)(null), [J, $] = (0, i.useState)(false), [q, K] = (0, i.useState)(), Q = (0, i.useMemo)(() => {
      let e3 = /* @__PURE__ */ new Set(), t3 = (n3) => {
        for (let r3 of n3) {
          var l2;
          (null == c2 ? void 0 : c2.has(r3.id)) || e3.add(r3.id), t3(null != (l2 = r3.children) ? l2 : []);
        }
      };
      return t3(N), e3;
    }, [N, c2]), ee = [...L].filter((e3) => Q.has(e3)).length, et = [...A].filter((e3) => !L.has(e3)).length, en = [...L].filter((e3) => !A.has(e3)).length, el = et + en > 0;
    function er(e3) {
      O(e3), D(""), Y(void 0), W(true), ea();
    }
    function ea() {
      setTimeout(() => {
        var e3;
        return null == (e3 = z.current) ? void 0 : e3.focus();
      }, 0);
    }
    function ei() {
      var e3;
      null == (e3 = R.current) || e3.focus({ preventScroll: true });
    }
    let eo = 0 === P.trim().length, es = G && P.length > 0 && eo;
    async function ec() {
      let e3 = P.trim();
      if (e3 && !X) {
        ei(), _(true), Y(void 0);
        try {
          let t3 = await b({ name: e3, parentId: F });
          if (!t3) {
            Y("Could not create the collection. Try again."), ea();
            return;
          }
          k((e4) => (function e5(t4, n3, l2) {
            return null === l2 ? [...t4, n3] : t4.map((t5) => {
              var r3, a2;
              return t5.id === l2 ? { ...t5, children: [...null != (a2 = t5.children) ? a2 : [], n3] } : (null == (r3 = t5.children) ? void 0 : r3.length) ? { ...t5, children: e5(t5.children, n3, l2) } : t5;
            });
          })(e4, t3, F)), M.current = true, H((e4) => new Set(e4).add(t3.id)), null !== F && Z((e4) => new Set(e4).add(F)), W(false), D("");
        } catch (e4) {
          Y("Could not create the collection. Try again."), ea();
        } finally {
          _(false);
        }
      }
    }
    let ed = G ? { parentId: F, name: P, onNameChange: D, onSubmit: ec, onCancel: function() {
      ei(), W(false), D(""), Y(void 0);
    }, showValidation: es, errorMessage: U, isSubmitting: X, inputRef: z } : null, eu = !G && !N.some((e3) => !(null == c2 ? void 0 : c2.has(e3.id)));
    async function ep() {
      let e3 = [...A].filter((e4) => !L.has(e4)), t3 = [...L].filter((e4) => !A.has(e4));
      $(true), K(void 0);
      try {
        await v({ added: e3, removed: t3 }), w();
      } catch (e4) {
        K("Failed to update collections. Please try again.");
      } finally {
        $(false);
      }
    }
    return (0, l.jsxs)("div", { ref: R, tabIndex: -1, className: a()("w-[360px] max-w-[var(--radix-popover-content-available-width,calc(100vw-16px))] min-h-[390px] max-h-[470px] rounded-xl flex flex-col overflow-hidden bg-white border-none outline-none", y), style: { boxShadow: "16px 8px 32px 16px #00000005, 4px 4px 16px 0px #00000014" }, "data-test-id": "add-to-collection-menu", children: [u2 && (0, l.jsx)("div", { className: "flex flex-shrink-0 items-center gap-2 h-14 px-4 bg-gray-3", children: u2.isBookmarked ? (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(o.fE, { className: "w-4 h-4 text-green-9 flex-shrink-0" }), (0, l.jsx)("span", { className: "flex-1 text-[15px]/[24px] font-medium text-gray-12", children: "Saved to Library" }), u2.onUnsave && (0, l.jsxs)(s.V, { type: "button", onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == (t3 = u2.onUnsave) || t3.call(u2);
    }, "aria-label": "Remove from Library", className: "flex items-center gap-1.5 p-0 flex-shrink-0 bg-transparent border-none cursor-pointer font-['IBM_Plex_Sans',sans-serif] text-[12px] leading-none tracking-normal font-medium text-right text-gray-11 hover:text-gray-12 transition-colors", children: [(0, l.jsx)(o.Ut, { className: "w-3.5 h-3.5" }), "Remove"] })] }) : (0, l.jsxs)(l.Fragment, { children: [u2.onSave && (0, l.jsx)(s.V, { type: "button", onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == (t3 = u2.onSave) || t3.call(u2);
    }, "aria-label": "Add to Library", title: "Add to Library", className: "flex items-center justify-center w-5 h-5 p-0 flex-shrink-0 bg-transparent border-none cursor-pointer text-blue-9 hover:opacity-70 transition-opacity", children: (0, l.jsx)(o.WO, { className: "w-[10px] h-3.5" }) }), null != (t2 = u2.icon) ? t2 : (0, l.jsx)(o.lT, { className: "w-4 h-4 text-blue-9 flex-shrink-0" }), (0, l.jsx)("span", { className: "flex-1 text-[14px]/[24px] font-medium text-gray-12", children: u2.label })] }) }), (N.length > 0 || (null == u2 ? void 0 : u2.isBookmarked)) && (0, l.jsx)("div", { className: "px-3 pt-2 pb-4", children: (0, l.jsxs)("div", { className: "flex items-center gap-2 h-10 px-2.5 rounded-lg border border-gray-6 bg-white", children: [(0, l.jsx)(o.C0, { className: "w-3.5 h-3.5 text-gray-11 flex-shrink-0" }), (0, l.jsx)("input", { type: "text", value: V, onChange: (e3) => B(e3.target.value), placeholder: h2, className: "flex-1 min-w-0 text-[14px]/[18px] outline-none bg-transparent placeholder-gray-11" })] }) }), !eu && (0, l.jsxs)("div", { className: "flex flex-shrink-0 items-center justify-between px-4 pb-1.5", children: [(0, l.jsx)("span", { className: "text-[13px] font-medium text-gray-10", children: x2 }), (0, l.jsxs)(s.V, { type: "button", onClick: () => er(null), className: "flex items-center gap-1 h-7 px-2 rounded-md border border-blue-9 bg-white text-[13px] font-medium text-blue-9 hover:bg-blue-2 cursor-pointer transition-colors", children: [(0, l.jsx)(o.yw, { className: "w-3 h-3" }), "Create"] })] }), (0, l.jsx)("div", { className: "flex-1 min-h-0 overflow-y-auto", children: (0, l.jsx)(p, { collections: N, checkedIds: A, disabledIds: c2, expandedIds: T, searchQuery: V, onToggleExpand: function(e3) {
      Z((t3) => {
        let n3 = new Set(t3);
        return n3.has(e3) ? n3.delete(e3) : n3.add(e3), n3;
      });
    }, onToggleCheck: function(e3) {
      M.current = true, H((t3) => {
        let n3 = new Set(t3);
        return n3.has(e3) ? n3.delete(e3) : n3.add(e3), n3;
      });
    }, inlineCreate: ed, renderEmptyState: (e3) => e3 ? (0, l.jsx)("p", { className: "px-4 py-6 text-center text-[14px] text-gray-10", children: "No collections match your search." }) : (0, l.jsxs)("div", { className: "h-full flex flex-col items-center justify-center gap-4 px-4 py-8", "data-test-id": "add-to-collection-empty", children: [(0, l.jsx)(o.y8, { className: "w-16 h-16 text-blue-11" }), (0, l.jsxs)("button", { type: "button", onClick: () => er(null), className: "flex items-center gap-1.5 p-0 bg-transparent border-none cursor-pointer font-['IBM_Plex_Sans',sans-serif] text-[14px] leading-none tracking-normal font-medium text-blue-9 hover:text-blue-10 transition-colors", children: ["Create collection", (0, l.jsx)(o.yw, { className: "w-3.5 h-3.5" })] }), (null == u2 ? void 0 : u2.isBookmarked) && (0, l.jsxs)("p", { className: "m-0 text-center text-[13px]/[18px] text-gray-11", children: ["Your source is saved to the", " ", (0, l.jsx)("a", { href: g, target: "_blank", rel: "noopener noreferrer", onClick: f, className: "font-medium text-blue-9 underline", children: "Library" }), ",", (0, l.jsx)("br", {}), "but it's not in any collection."] })] }) }) }), !eu && (0, l.jsxs)("div", { className: "flex flex-shrink-0 flex-col justify-center gap-1 min-h-[52px] px-4 py-2 bg-gray-3", children: [q && (0, l.jsx)("p", { className: "text-[12px] font-medium text-red-9", children: q }), (0, l.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [(0, l.jsxs)("span", { className: "text-[14px] text-gray-10 truncate", children: [0 === ee && 0 === et && 0 === en ? "Not in any collection" : ee > 0 && "Saved in ".concat(ee, " ").concat(m(ee).toLowerCase()), et > 0 && (0, l.jsxs)("span", { className: "font-medium text-blue-9", children: [" + ".concat(et), 0 === ee && " ".concat(m(et))] }), en > 0 && (0, l.jsx)("span", { className: "font-medium text-orange-10", children: " - ".concat(en) })] }), (0, l.jsxs)("div", { className: "flex flex-shrink-0 gap-1", children: [(0, l.jsx)(s.V, { type: "button", onClick: w, className: "border border-blue-9 bg-white text-blue-9 hover:bg-blue-2 transition-colors px-4 text-[14px] font-medium min-w-[72px] h-9 rounded-lg cursor-pointer whitespace-nowrap", children: "Cancel" }), (0, l.jsx)(s.V, { type: "button", disabled: !el || J, onClick: ep, className: "border border-transparent bg-blue-11 text-white hover:bg-blue-12 transition-colors px-4 text-[14px] font-medium min-w-[72px] h-9 rounded-lg cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed", children: J ? "..." : C })] })] })] })] });
  }
}, 97470: (e, t, n) => {
  "use strict";
  n.d(t, { T: () => o });
  var l = n(11445), r = n(54833), a = n(94713), i = n(79671);
  let o = l.z.object({ submissionId: l.z.number(), papers: l.z.array(r.qP), cslJsonMap: i.$s, requestId: l.z.string(), styleId: l.z.number().optional(), balance: a.s.optional() });
}, 97500: (e, t, n) => {
  "use strict";
  n.d(t, { U: () => u, t: () => d });
  var l = n(80263), r = n(11546), a = n(73231), i = n(62577), o = n(317), s = n(96610), c = n(53239);
  function d(e2) {
    let { shortcutKeys: t2 = i.PJ } = e2;
    return (0, l.jsx)(r.E, { children: (0, s.wi)({ shortcutKeys: t2 }) });
  }
  let u = (0, c.forwardRef)((e2, t2) => {
    let { editor: n2, text: r2, hideWhenUnavailable: s2 = false, onDuplicated: u2, showShortcut: p = false, onClick: m, children: h, ...g } = e2, { editor: f } = (0, o.l)(n2), { isVisible: x, handleDuplicate: C, label: b, shortcutKeys: v, Icon: w } = (0, i.FG)({ editor: f, hideWhenUnavailable: s2, onDuplicated: u2 }), y = (0, c.useCallback)((e3) => {
      null == m || m(e3), e3.defaultPrevented || C();
    }, [C, m]);
    return x ? (0, l.jsx)(a.$n, { type: "button", "data-style": "ghost", role: "button", tabIndex: -1, "aria-label": b, tooltip: "Duplicate", onClick: y, ...g, ref: t2, children: null != h ? h : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(w, { className: "tiptap-button-icon" }), r2 && (0, l.jsx)("span", { className: "tiptap-button-text", children: r2 }), p && (0, l.jsx)(d, { shortcutKeys: v })] }) }) : null;
  });
  u.displayName = "DuplicateButton";
}, 97557: () => {
}, 97925: (e, t, n) => {
  "use strict";
  n.d(t, { R: () => m });
  var l = n(30689), r = n(68102), a = n(30131), i = n(33802), o = n(31951), s = n(76629);
  function c(e2, t2, n2, l2) {
    let r2 = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    return t2.content.descendants((t3, a2) => {
      let i2 = t3.nodeSize;
      if (t3.isInline && !t3.marks.some((e3) => {
        var t4, n3;
        return ["ai-generated", "copied"].includes(null != (n3 = null == (t4 = e3.attrs) ? void 0 : t4["data-insertion-type"]) ? n3 : "");
      })) {
        var o2;
        let s2 = l2.create({ "data-insertion-type": "copied", "data-copy-source": r2 ? "paperpal_editor" : null != (o2 = t3.attrs["data-copy-source"]) ? o2 : "unknown" });
        e2.addMark(n2 + a2, n2 + a2 + i2, s2);
      }
      return true;
    }), e2;
  }
  let d = (e2) => e2.split(/\s+/).filter((e3) => "" !== e3).length, u = (e2, t2, n2) => {
    try {
      let l2 = e2.doc.content.size, r2 = Math.min(Math.max(t2, 0), l2), i2 = Math.min(Math.max(n2, 0), l2), o2 = Math.min(r2, i2), s2 = Math.max(r2, i2), c2 = e2.doc.resolve(o2), d2 = e2.doc.resolve(s2);
      return e2.setSelection(a.U3.between(c2, d2));
    } catch (t3) {
      return e2;
    }
  };
  function p(e2) {
    var t2, n2, l2, r2;
    if (!(e2 instanceof HTMLElement) || "P" !== e2.tagName) return null;
    let a2 = null != (n2 = e2.getAttribute("style")) ? n2 : "", i2 = null != (l2 = e2.className) ? l2 : "", o2 = null != (r2 = null == (t2 = e2.textContent) ? void 0 : t2.trim()) ? r2 : "";
    return a2.includes("mso-list") || /MsoList/i.test(i2) ? /MsoListNumber/i.test(i2) || /^\d+[.)]\s/.test(o2) ? "ordered" : "bullet" : /^[•·◦▸▪▫●○■□]\s/.test(o2) ? "bullet" : /^\d+[.)]\s/.test(o2) ? "ordered" : null;
  }
  let m = r.YY.create({ name: "customPasteHandler", addProseMirrorPlugins() {
    let { documentId: e2, insertCitationsToDocument: t2, insertCitationsToLibrary: n2, setPastedTextLength: r2, updateInlineCitations: m2 } = this.options;
    return [new a.k_({ key: new a.hs("customPasteHandler"), props: { transformPastedHTML: (e3) => (function(e4) {
      try {
        let t3 = new DOMParser().parseFromString(e4, "text/html"), n3 = t3.body;
        return Array.from(n3.querySelectorAll("p")).forEach((e5) => {
          let n4 = (function(e6) {
            var t4, n5;
            let l2 = (null != (t4 = e6.className) ? t4 : "").match(/MsoHeading(\d+)/i);
            if (!l2) return null;
            let r3 = parseInt(null != (n5 = l2[1]) ? n5 : "", 10);
            return r3 >= 1 && r3 <= 6 ? r3 : null;
          })(e5);
          if (n4) {
            let l2 = t3.createElement("h".concat(n4));
            l2.innerHTML = e5.innerHTML, e5.replaceWith(l2);
          }
        }), !(function(e5, t4) {
          let n4 = 0;
          for (; n4 < e5.children.length; ) {
            let l2 = e5.children[n4];
            if (!l2) {
              n4++;
              continue;
            }
            let r3 = p(l2);
            if (!r3) {
              n4++;
              continue;
            }
            let a2 = [], i2 = n4;
            for (; i2 < e5.children.length; ) {
              let t5 = e5.children[i2];
              if (t5 && p(t5) !== r3) break;
              a2.push(t5), i2++;
            }
            let o2 = t4.createElement("bullet" === r3 ? "ul" : "ol");
            for (let n5 of (e5.insertBefore(o2, l2), a2)) o2.appendChild((function(e6, t5) {
              let n6 = t5.createElement("li"), l3 = e6.cloneNode(true);
              l3.querySelectorAll("[style]").forEach((e7) => {
                var t6;
                (null != (t6 = e7.getAttribute("style")) ? t6 : "").includes("mso-list:Ignore") && e7.remove();
              });
              let r4 = t5.createTreeWalker(l3, NodeFilter.SHOW_TEXT).nextNode();
              if (r4) {
                var a3;
                r4.textContent = (null != (a3 = r4.textContent) ? a3 : "").replace(/^\s*[•·◦▸▪▫●○■□]\s+/, "");
              }
              return n6.innerHTML = l3.innerHTML, n6;
            })(n5, t4)), n5.remove();
            n4++;
          }
        })(n3, t3), n3.querySelectorAll("p").forEach((e5) => {
          var t4, n4, l2, r3;
          let a2 = 1 === e5.children.length && (null == (t4 = e5.children[0]) ? void 0 : t4.tagName) === "BR" && !(null == (n4 = e5.textContent) ? void 0 : n4.trim());
          (null == (r3 = e5.textContent) || null == (l2 = r3.replace(/\u00a0/g, "")) ? void 0 : l2.trim()) && !a2 || e5.remove();
        }), n3.innerHTML;
      } catch (t3) {
        return console.error("TipTap Error: Error transforming pasted HTML, falling back to original"), e4;
      }
    })(e3), handlePaste: (a2, p2, h) => {
      var g, f, x, C;
      let b = p2.clipboardData, v = null == b ? void 0 : b.getData("text/html"), w = null == b ? void 0 : b.getData("text/plain"), y = null == b ? void 0 : b.getData("application/x-custom-attributes"), { state: j } = a2, { tr: I, selection: N } = j, { from: k } = N;
      if (!w) return;
      let R = d(w || ""), E = R > 0 && R <= 500;
      null == r2 || r2(R);
      let S = (e3) => {
        E && u(e3, k, e3.selection.to), this.editor.view.dispatch(e3);
      };
      if (!v && !y && (null == w ? void 0 : w.trim())) {
        let e3 = a2.state.schema.marks[l.G2];
        if (e3) {
          let { from: t3 } = a2.state.selection, n3 = a2.state.tr;
          return n3.replaceSelection(h), c(n3, h, t3, e3, false), S(n3), true;
        }
        return false;
      }
      let M = new DOMParser().parseFromString(null != v ? v : "", "text/html"), L = {};
      if (y) L = JSON.parse(null != y ? y : "");
      else {
        let e3 = M.querySelector('[data-insertion-type="ai-generated"]');
        e3 && (L = { reqId: null != (f = e3.getAttribute("data-req-id")) ? f : void 0, featureName: null != (x = e3.getAttribute("data-feature-name")) ? x : void 0, "data-insertion-type": "ai-generated" });
      }
      let A = null != (C = null == (g = this.editor.storage[i.A.PAPERPAL_CITATION]) ? void 0 : g.citationStyle) ? C : "apa", H = (e3, t3) => {
        if (L) {
          let r3 = "true" === L["data-is-copied-from-editor"], a3 = "ai-generated" === L["data-insertion-type"] || "ai-generated" === L.insertionType;
          if (r3) return I;
          let i2 = this.editor.schema.marks[l.Vi], o2 = this.editor.schema.marks[l.G2];
          if (i2 && a3) {
            let n4 = { "data-insertion-type": "ai-generated", "data-req-id": L.reqId, "data-feature-name": L.featureName };
            I.addMark(e3, t3, i2.create(n4));
          }
          if (o2 && !a3) {
            var n3;
            let l2 = { "data-insertion-type": "copied", "data-copy-source": null != (n3 = L["data-copy-source"]) ? n3 : "unknown" };
            try {
              I.addMark(e3, t3, o2.create(l2));
            } catch (e4) {
              console.error("Failed to apply mark:", JSON.stringify(e4));
            }
          }
        }
        return I;
      }, T = (() => {
        let e3 = M.querySelectorAll("#paperpal-research-cite-citation");
        return 0 === e3.length ? null : { uniqueSourceDocIds: Array.from(new Set(Array.from(e3).flatMap((e4) => {
          var t3, n3;
          return null != (n3 = null == (t3 = e4.getAttribute("data-id-paperpal")) ? void 0 : t3.split(";")) ? n3 : [];
        }))), uniquePaperArticleResponses: Array.from(new Set(Array.from(e3).map((e4) => e4.getAttribute("data-article-response")).filter(Boolean))).map((e4) => e4 ? JSON.parse((0, o.hb)(e4)) : null).filter(Boolean).flatMap((e4) => Array.isArray(e4) ? e4 : [e4]) };
      })();
      if (T) {
        let { uniqueSourceDocIds: l2, uniquePaperArticleResponses: r3 } = T;
        l2.length > 0 && t2(null != e2 ? e2 : "", l2), r3.length > 0 && n2(r3), I.replaceSelection(h);
        let a3 = H(k, k + h.size);
        return m2({ editor: this.editor, transaction: a3, citationStyle: A }).then((e3) => {
          S(null != e3 ? e3 : a3);
        }), true;
      }
      let Z = M.querySelector("#paperpal-chat-pdf-citation, #paperpal-library-citation"), V = null == Z ? void 0 : Z.getAttribute("data-id-paperpal");
      if (V && Z) {
        I.replaceSelection(h);
        let e3 = H(k, k + h.size);
        return m2({ editor: this.editor, transaction: e3, citationStyle: A }).then((t3) => {
          S(null != t3 ? t3 : e3);
        }), true;
      }
      let B = Array.from(new Set(Array.from(M.querySelectorAll('[data-type="'.concat(i.A.PAPERPAL_CITATION, '"]'))).flatMap((e3) => {
        var t3, n3;
        return null != (n3 = null == (t3 = e3.getAttribute("data-id-paperpal")) ? void 0 : t3.split(";")) ? n3 : [];
      })));
      if (B.length > 0) {
        t2(null != e2 ? e2 : "", B), I.replaceSelection(h);
        let n3 = H(k, k + h.size);
        return m2({ editor: this.editor, transaction: n3, citationStyle: A }).then((e3) => {
          S(null != e3 ? e3 : n3);
        }), true;
      }
      let G = () => {
        var n3, l2, r3;
        V && t2(null != e2 ? e2 : "", V), null == (r3 = M.getElementById("citation-reference")) || r3.remove(), this.editor.commands.insertContent(M.body.innerHTML);
        let { to: a3 } = this.editor.state.selection;
        this.editor.chain().setTextSelection({ from: k, to: a3 }).setAiInsertMark({ "data-insertion-type": "ai-generated", "data-req-id": null != (n3 = L.reqId) ? n3 : "", "data-feature-name": null != (l2 = L.featureName) ? l2 : "" }).run();
      };
      if (V && "apa" !== A) {
        I.replaceSelection(h);
        let e3 = H(k, k + h.size);
        return m2({ editor: this.editor, transaction: e3, citationStyle: A }).then((t3) => {
          S(null != t3 ? t3 : e3);
        }).catch(() => {
          G();
        }), true;
      }
      if (V && "apa" === A) return G(), true;
      let W = (function(e3) {
        let t3 = 1 === e3.content.childCount ? e3.content.firstChild : null;
        return (null == t3 ? void 0 : t3.type.name) === "image" && (e3.openStart > 0 || e3.openEnd > 0) ? new s.Ji(e3.content, 0, 0) : e3;
      })(h);
      I.replaceSelection(W);
      let F = H(k, k + W.size), O = this.editor.schema.marks[l.G2];
      return v && (null === y || "true" === L["data-is-copied-from-editor"]) && O && (F = c(F, W, k, O, "true" === L["data-is-copied-from-editor"])), S(F), true;
    } } })];
  } });
}, 98549: (e, t, n) => {
  "use strict";
  n.d(t, { M: () => m });
  var l = n(80263), r = n(16669), a = n(50692), i = n(55998), o = n(65e3), s = n(84392);
  let c = (0, r.I4)("div", { display: "flex", alignItems: "flex-start", gap: (0, a.D)(8), paddingInline: (0, a.D)(16) }), d = (0, r.i7)({ "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } }), u = (0, r.I4)(s.P, { background: "linear-gradient(\n    90deg,\n    rgba(125, 138, 161, 1) 0%,\n    rgba(125, 138, 161, 1) 35%,\n    rgba(255, 255, 255, 0.5) 50%,\n    rgba(125, 138, 161, 1) 65%,\n    rgba(125, 138, 161, 1) 100%\n  )", backgroundSize: "200% 100%", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", color: "transparent", fontSize: (0, a.D)(14), animation: "".concat(d, " 7s linear 2s infinite") }), p = (e2) => {
    let { src: t2 } = e2;
    return (0, l.jsx)(i.j, { width: 150, height: 150, src: t2 });
  }, m = (e2) => {
    let { showLottie: t2 } = e2;
    return (0, l.jsxs)(l.Fragment, { children: [t2 && (0, l.jsx)("div", { style: { overflow: "hidden", height: 150, width: 150, minHeight: 150, maxHeight: 150, marginInline: "auto" }, children: (0, l.jsx)(p, { src: "https://cdn.paperpal.com/assets/lottie-animation/edit/trim-loading-2.lottie" }) }), (0, l.jsxs)(c, { children: [(0, l.jsx)("div", { style: { marginTop: "2px" }, children: (0, l.jsx)(o.y, { size: 18 }) }), (0, l.jsx)(u, { children: "Thinking through the perfect trim. Time for a quick stretch..." })] })] });
  };
}, 98760: (e, t, n) => {
  "use strict";
  n.d(t, { C2: () => p, Cj: () => g });
  var l = n(80263), r = n(53239);
  let a = (0, r.memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { d: "M15 1C16.1046 1 17 1.89543 17 3H18C18.7956 3 19.5585 3.3163 20.1211 3.87891C20.6837 4.44151 21 5.20435 21 6V20C21 20.7957 20.6837 21.5585 20.1211 22.1211C19.5585 22.6837 18.7957 23 18 23H6C5.20435 23 4.44151 22.6837 3.87891 22.1211C3.3163 21.5585 3 20.7957 3 20V6C3 5.20435 3.3163 4.44152 3.87891 3.87891C4.44152 3.3163 5.20435 3 6 3H7C7 1.89543 7.89543 1 9 1H15ZM6 5C5.73478 5 5.4805 5.10543 5.29297 5.29297C5.10543 5.4805 5 5.73478 5 6V20L5.00488 20.0986C5.02757 20.3276 5.12883 20.5429 5.29297 20.707C5.48051 20.8946 5.73478 21 6 21H18C18.2652 21 18.5195 20.8946 18.707 20.707C18.8946 20.5195 19 20.2652 19 20V6C19 5.73478 18.8946 5.48051 18.707 5.29297C18.5429 5.12883 18.3276 5.02757 18.0986 5.00488L18 5H17C17 6.10457 16.1046 7 15 7H9C7.89543 7 7 6.10457 7 5H6ZM9 5H15V3H9V5Z", fill: "currentColor" }) });
  });
  a.displayName = "ClipboardIcon";
  var i = n(1241), o = n(317), s = n(76629), c = n(30131), d = n(894), u = n(34556);
  let p = "mod+c";
  function m(e2) {
    if (!e2 || !e2.isEditable) return false;
    let { selection: t2 } = e2.state.tr, { empty: n2 } = t2;
    return !n2;
  }
  async function h(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    if (!e2 || !e2.isEditable) return false;
    try {
      let { textContent: n2, htmlContent: l2 } = (function(e3) {
        let t3 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], { selection: n3 } = e3.state, { $anchor: l3 } = n3, r2 = n3.content();
        if (n3.empty || n3 instanceof c.U3) {
          let e4 = l3.node(1);
          r2 = new s.Ji(s.FK.from(e4), 0, 0);
        }
        return { textContent: r2.content.textBetween(0, r2.content.size, "\n"), htmlContent: t3 ? e3.view.serializeForClipboard(r2).dom.innerHTML : void 0 };
      })(e2, t2);
      return await (0, d.x)(null != l2 ? l2 : "", n2), true;
    } catch (e3) {
      return false;
    }
  }
  function g(e2) {
    let { editor: t2, copyWithFormatting: n2 = true, hideWhenUnavailable: l2 = false, onCopied: s2 } = e2 || {}, { editor: c2 } = (0, o.l)(t2), d2 = (0, i.D)(), [g2, f] = (0, r.useState)(true), x = m(c2);
    (0, r.useEffect)(() => {
      if (!c2) return;
      let e3 = () => {
        f((function(e4) {
          let { editor: t3, hideWhenUnavailable: n3 } = e4;
          return !!t3 && !!t3.isEditable && (!n3 || !!t3.isActive("code") || m(t3));
        })({ editor: c2, hideWhenUnavailable: l2 }));
      };
      return e3(), c2.on("selectionUpdate", e3), () => {
        c2.off("selectionUpdate", e3);
      };
    }, [c2, l2]);
    let C = (0, r.useCallback)(async () => {
      if (!c2) return false;
      let e3 = await h(c2, n2);
      return e3 && (null == s2 || s2()), e3;
    }, [c2, n2, s2]);
    return (0, u.vC)(p, (e3) => {
      e3.preventDefault(), C();
    }, { enabled: g2 && x, enableOnContentEditable: !d2, enableOnFormTags: true }), { isVisible: g2, handleCopyToClipboard: C, canCopyToClipboard: x, label: "Copy to clipboard", shortcutKeys: p, Icon: a };
  }
}, 99280: (e, t, n) => {
  "use strict";
  n.d(t, { h: () => r });
  var l = n(80263);
  function r(e2) {
    let { orientation: t2 = "horizontal", size: n2, style: r2 = {}, ...a } = e2, i = { ...r2, ..."horizontal" === t2 && !n2 && { flex: 1 }, ...n2 && { width: "vertical" === t2 ? "1px" : n2, height: "horizontal" === t2 ? "1px" : n2 } };
    return (0, l.jsx)("div", { ...a, style: i });
  }
}, 99637: (e, t, n) => {
  "use strict";
  n.d(t, { d: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsxs)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: [(0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9 6C9 5.44772 9.44772 5 10 5H21C21.5523 5 22 5.44772 22 6C22 6.55228 21.5523 7 21 7H10C9.44772 7 9 6.55228 9 6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9 12C9 11.4477 9.44772 11 10 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H10C9.44772 13 9 12.5523 9 12Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9 18C9 17.4477 9.44772 17 10 17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H10C9.44772 19 9 18.5523 9 18Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3 6C3 5.44772 3.44772 5 4 5H5C5.55228 5 6 5.44772 6 6V10C6 10.5523 5.55228 11 5 11C4.44772 11 4 10.5523 4 10V7C3.44772 7 3 6.55228 3 6Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M3 10C3 9.44772 3.44772 9 4 9H6C6.55228 9 7 9.44772 7 10C7 10.5523 6.55228 11 6 11H4C3.44772 11 3 10.5523 3 10Z", fill: "currentColor" }), (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M5.82219 13.0431C6.54543 13.4047 6.99997 14.1319 6.99997 15C6.99997 15.5763 6.71806 16.0426 6.48747 16.35C6.31395 16.5814 6.1052 16.8044 5.91309 17H5.99997C6.55226 17 6.99997 17.4477 6.99997 18C6.99997 18.5523 6.55226 19 5.99997 19H3.99997C3.44769 19 2.99997 18.5523 2.99997 18C2.99997 17.4237 3.28189 16.9575 3.51247 16.65C3.74323 16.3424 4.03626 16.0494 4.26965 15.8161C4.27745 15.8083 4.2852 15.8006 4.29287 15.7929C4.55594 15.5298 4.75095 15.3321 4.88748 15.15C4.96287 15.0495 4.99021 14.9922 4.99911 14.9714C4.99535 14.9112 4.9803 14.882 4.9739 14.8715C4.96613 14.8588 4.95382 14.845 4.92776 14.8319C4.87723 14.8067 4.71156 14.7623 4.44719 14.8944C3.95321 15.1414 3.35254 14.9412 3.10555 14.4472C2.85856 13.9533 3.05878 13.3526 3.55276 13.1056C4.28839 12.7378 5.12272 12.6934 5.82219 13.0431Z", fill: "currentColor" })] });
  });
  r.displayName = "ListOrderedIcon";
}, 99709: (e, t, n) => {
  "use strict";
  n.d(t, { u: () => r });
  var l = n(80263);
  let r = (0, n(53239).memo)((e2) => {
    let { className: t2, ...n2 } = e2;
    return (0, l.jsx)("svg", { width: "24", height: "24", className: t2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...n2, children: (0, l.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M7 5V4C7 3.17477 7.40255 2.43324 7.91789 1.91789C8.43324 1.40255 9.17477 1 10 1H14C14.8252 1 15.5668 1.40255 16.0821 1.91789C16.5975 2.43324 17 3.17477 17 4V5H21C21.5523 5 22 5.44772 22 6C22 6.55228 21.5523 7 21 7H20V20C20 20.8252 19.5975 21.5668 19.0821 22.0821C18.5668 22.5975 17.8252 23 17 23H7C6.17477 23 5.43324 22.5975 4.91789 22.0821C4.40255 21.5668 4 20.8252 4 20V7H3C2.44772 7 2 6.55228 2 6C2 5.44772 2.44772 5 3 5H7ZM9 4C9 3.82523 9.09745 3.56676 9.33211 3.33211C9.56676 3.09745 9.82523 3 10 3H14C14.1748 3 14.4332 3.09745 14.6679 3.33211C14.9025 3.56676 15 3.82523 15 4V5H9V4ZM6 7V20C6 20.1748 6.09745 20.4332 6.33211 20.6679C6.56676 20.9025 6.82523 21 7 21H17C17.1748 21 17.4332 20.9025 17.6679 20.6679C17.9025 20.4332 18 20.1748 18 20V7H6Z", fill: "currentColor" }) });
  });
  r.displayName = "TrashIcon";
} }]);
