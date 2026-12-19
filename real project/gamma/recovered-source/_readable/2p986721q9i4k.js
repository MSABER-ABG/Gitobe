;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "11265ad4-1286-5c3e-e654-5838a0c3a624");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 47112, (e) => {
  "use strict";
  var t = e.i(601428), n = e.i(191788), r = e.i(782652);
  e.s(["f", 0, function(e2) {
    let { isOpen: i, ref: a } = e2, [o, s] = (0, n.useState)(i), [l, c] = (0, n.useState)(false);
    return (0, n.useEffect)(() => {
      l || (s(i), c(true));
    }, [i, l, o]), (0, r.f)(() => a.current, "animationend", () => {
      s(i);
    }), { present: !(!i && !o), onComplete() {
      let e3 = new ((0, t.d)(a.current)).CustomEvent("animationend", { bubbles: true });
      a.current?.dispatchEvent(e3);
    } };
  }]);
}, 403379, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(836241);
  e.s(["f", 0, function(e2) {
    let { value: r, defaultValue: i, onChange: a, shouldUpdate: o = (e3, t2) => e3 !== t2 } = e2, s = (0, n.f)(a), l = (0, n.f)(o), [c, d] = (0, t.useState)(i), f = void 0 !== r, u = f ? r : c, p = (0, n.f)((e3) => {
      let t2 = "function" == typeof e3 ? e3(u) : e3;
      l(u, t2) && (f || d(t2), s(t2));
    }, [f, s, u, l]);
    return [u, p];
  }]);
}, 406112, (e) => {
  "use strict";
  var t = e.i(836241), n = e.i(191788);
  e.s(["f", 0, function(e2 = {}) {
    let { onClose: r, onOpen: i, isOpen: a, id: o } = e2, s = (0, t.f)(i), l = (0, t.f)(r), [c, d] = (0, n.useState)(e2.defaultIsOpen || false), f = void 0 !== a ? a : c, u = void 0 !== a, p = (0, n.useId)(), m = o ?? `disclosure-${p}`, h = (0, n.useCallback)(() => {
      u || d(false), l?.();
    }, [u, l]), b = (0, n.useCallback)(() => {
      u || d(true), s?.();
    }, [u, s]), y = (0, n.useCallback)(() => {
      f ? h() : b();
    }, [f, b, h]);
    return { isOpen: f, onOpen: b, onClose: h, onToggle: y, isControlled: u, getButtonProps: function(e3 = {}) {
      return { ...e3, "aria-expanded": f, "aria-controls": m, onClick(t2) {
        e3.onClick?.(t2), y();
      } };
    }, getDisclosureProps: function(e3 = {}) {
      return { ...e3, hidden: !f, id: m };
    } };
  }]);
}, 782652, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(836241);
  e.s(["f", 0, function(e2, r, i, a) {
    let o = (0, n.f)(i);
    return (0, t.useEffect)(() => {
      let t2 = "function" == typeof e2 ? e2() : e2 ?? document;
      if (i && t2) return t2.addEventListener(r, o, a), () => {
        t2.removeEventListener(r, o, a);
      };
    }, [r, e2, a, o, i]), () => {
      let t2 = "function" == typeof e2 ? e2() : e2 ?? document;
      t2?.removeEventListener(r, o, a);
    };
  }]);
}, 149412, (e) => {
  "use strict";
  var t = e.i(917554), n = e.i(601428), r = e.i(383092), i = e.i(191788), a = e.i(782652), o = e.i(751482), s = e.i(441224);
  let l = { preventScroll: true, shouldFocus: false };
  e.s(["O", 0, function(e2, t2) {
    let { shouldFocus: i2, visible: a2, focusRef: o2 } = t2, l2 = i2 && !a2;
    (0, s.f)(() => {
      let t3;
      if (!l2 || (function(e3) {
        let t4 = e3.current;
        if (!t4) return false;
        let i4 = (0, n.z)(t4);
        return !(!i4 || t4.contains(i4)) && !!(0, r.m)(i4);
      })(e2)) return;
      let i3 = o2?.current || e2.current;
      if (i3) return t3 = requestAnimationFrame(() => {
        i3.focus({ preventScroll: true });
      }), () => {
        cancelAnimationFrame(t3);
      };
    }, [l2, e2, o2]);
  }, "b", 0, function(e2, n2 = l) {
    let { focusRef: r2, preventScroll: c, shouldFocus: d, visible: f } = n2, u = "current" in e2 ? e2.current : e2, p = d && f, m = (0, i.useRef)(p), h = (0, i.useRef)(f);
    (0, o.f)(() => {
      !h.current && f && (m.current = p), h.current = f;
    }, [f, p]);
    let b = (0, i.useCallback)(() => {
      if (f && u && m.current && (m.current = false, !u.contains(document.activeElement))) if (r2?.current) requestAnimationFrame(() => {
        r2.current?.focus({ preventScroll: c });
      });
      else {
        let e3 = (0, t.f)(u);
        e3.length > 0 && requestAnimationFrame(() => {
          e3[0].focus({ preventScroll: c });
        });
      }
    }, [f, c, u, r2]);
    (0, s.f)(() => {
      b();
    }, [b]), (0, a.f)(u, "transitionend", b);
  }]);
}, 53294, (e) => {
  "use strict";
  var t = e.i(782652);
  e.s(["f", 0, function(e2) {
    let { ref: n, elements: r, enabled: i } = e2, a = () => n.current?.ownerDocument ?? document;
    (0, t.f)(a, "pointerdown", (e3) => {
      var t2;
      let o, s;
      if (t2 = /mac|iphone|ipad|ipod/i, !("u" > typeof window && t2.test((o = navigator.userAgentData, o?.platform ?? navigator.platform)) && (s = /apple/i, "u" > typeof window && s.test(navigator.vendor))) || !i) return;
      let l = e3.composedPath?.()?.[0] ?? e3.target, c = (r ?? [n]).some((e4) => {
        let t3 = "current" in e4 ? e4.current : e4;
        return t3?.contains(l) || t3 === l;
      });
      a().activeElement !== l && c && (e3.preventDefault(), l.focus());
    });
  }]);
}, 966033, (e) => {
  "use strict";
  var t = e.i(191788);
  function n(e2, n2) {
    let r = (0, t.useId)();
    return (0, t.useMemo)(() => e2 || [n2, r].filter(Boolean).join("-"), [e2, n2, r]);
  }
  e.s(["H", 0, n, "Z", 0, function(e2, ...r) {
    let i = n(e2);
    return (0, t.useMemo)(() => r.map((e3) => `${e3}-${i}`), [i, r]);
  }]);
}, 865080, (e) => {
  "use strict";
  var t = e.i(191788), n = e.i(836241);
  function r(e2, t2) {
    let n2 = e2.composedPath?.()[0] ?? e2.target;
    return (!n2 || !!i(n2).contains(n2)) && !t2.current?.contains(n2);
  }
  function i(e2) {
    return e2?.ownerDocument ?? document;
  }
  e.s(["f", 0, function(e2) {
    let { ref: a, handler: o, enabled: s = true } = e2, l = (0, n.f)(o), c = (0, t.useRef)({ isPointerDown: false, ignoreEmulatedMouseEvents: false }).current;
    (0, t.useEffect)(() => {
      if (!s) return;
      let e3 = (e4) => {
        r(e4, a) && (c.isPointerDown = true);
      }, t2 = (e4) => {
        if (c.ignoreEmulatedMouseEvents) {
          c.ignoreEmulatedMouseEvents = false;
          return;
        }
        c.isPointerDown && o && r(e4, a) && (c.isPointerDown = false, l(e4));
      }, n2 = (e4) => {
        c.ignoreEmulatedMouseEvents = true, o && c.isPointerDown && r(e4, a) && (c.isPointerDown = false, l(e4));
      }, d = i(a.current);
      return d.addEventListener("mousedown", e3, true), d.addEventListener("mouseup", t2, true), d.addEventListener("touchstart", e3, true), d.addEventListener("touchend", n2, true), () => {
        d.removeEventListener("mousedown", e3, true), d.removeEventListener("mouseup", t2, true), d.removeEventListener("touchstart", e3, true), d.removeEventListener("touchend", n2, true);
      };
    }, [o, a, l, c, s]);
  }]);
}, 612748, 314305, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(866187), i = e.i(216912), a = e.i(358003);
  let o = { "top-start": { top: "0", insetStart: "0", transform: "translate(-25%, -25%)" }, "top-end": { top: "0", insetEnd: "0", transform: "translate(25%, -25%)" }, "bottom-start": { bottom: "0", insetStart: "0", transform: "translate(-25%, 25%)" }, "bottom-end": { bottom: "0", insetEnd: "0", transform: "translate(25%, 25%)" } }, s = (0, i.f)(function(e2, i2) {
    let { placement: s2 = "bottom-end", className: l2, ...c2 } = e2, d2 = (0, r.j)(), f2 = { position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", ...o[s2], ...d2.badge };
    return (0, t.jsx)(a.f.div, { ref: i2, ...c2, className: (0, n.f)("chakra-avatar__badge", l2), __css: f2 });
  });
  s.displayName = "AvatarBadge", e.s(["f", 0, s], 612748);
  var l = e.i(66657), c = e.i(628996), d = e.i(218154), f = e.i(191788), u = e.i(743373), p = e.i(244180);
  let m = (0, i.f)(function(e2, r2) {
    let i2 = (0, p.T)("Avatar", e2), { children: o2, borderColor: s2, max: m2, spacing: h = "-0.75rem", borderRadius: b = "full", ...y } = (0, l.f)(e2), g = (0, c.f)(o2), v = null != m2 ? g.slice(0, m2) : g, x = null != m2 ? g.length - m2 : 0, k = v.reverse().map((t2, n2) => {
      let r3 = { marginEnd: 0 === n2 ? 0 : h, size: e2.size, borderColor: t2.props.borderColor ?? s2, showBorder: true };
      return (0, f.cloneElement)(t2, (0, d.f)(r3));
    }), S = { display: "flex", alignItems: "center", justifyContent: "flex-end", flexDirection: "row-reverse", ...i2.group }, w = { borderRadius: b, marginStart: h, ...u.H, ...i2.excessLabel };
    return (0, t.jsxs)(a.f.div, { ref: r2, role: "group", __css: S, ...y, className: (0, n.f)("chakra-avatar__group", e2.className), children: [x > 0 && (0, t.jsx)(a.f.span, { className: "chakra-avatar__excess", __css: w, children: `+${x}` }), k] });
  });
  m.displayName = "AvatarGroup", e.s(["f", 0, m], 314305);
}, 866187, 724236, 473701, (e) => {
  "use strict";
  let [t, n] = (0, e.i(233924).f)({ name: "AvatarStylesContext", hookName: "useAvatarStyles", providerName: "<Avatar/>" });
  e.s(["r", 0, t, "j", 0, n], 866187);
  var r = e.i(391398), i = e.i(358003);
  function a(e2) {
    let { name: t2, getInitials: a2, ...o } = e2, s = n();
    return (0, r.jsx)(i.f.div, { role: "img", "aria-label": t2, ...o, __css: s.label, children: t2 ? a2?.(t2) : null });
  }
  a.displayName = "AvatarName", e.s(["l", 0, a, "u", 0, function(e2) {
    let t2 = e2.trim().split(" "), n2 = t2[0] ?? "", r2 = t2.length > 1 ? t2[t2.length - 1] : "";
    return n2 && r2 ? `${n2.charAt(0)}${r2.charAt(0)}` : n2.charAt(0);
  }], 724236), e.s(["f", 0, (e2) => (0, r.jsxs)(i.f.svg, { viewBox: "0 0 128 128", color: "#fff", width: "100%", height: "100%", className: "chakra-avatar__svg", ...e2, children: [(0, r.jsx)("path", { fill: "currentColor", d: "M103,102.1388 C93.094,111.92 79.3504,118 64.1638,118 C48.8056,118 34.9294,111.768 25,101.7892 L25,95.2 C25,86.8096 31.981,80 40.6,80 L87.4,80 C96.019,80 103,86.8096 103,95.2 L103,102.1388 Z" }), (0, r.jsx)("path", { fill: "currentColor", d: "M63.9961647,24 C51.2938136,24 41,34.2938136 41,46.9961647 C41,59.7061864 51.2938136,70 63.9961647,70 C76.6985159,70 87,59.7061864 87,46.9961647 C87,34.2938136 76.6985159,24 63.9961647,24" })] })], 473701);
}, 743373, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(616726), r = e.i(66657), i = e.i(470645), a = e.i(988082), o = e.i(455902), s = e.i(191788), l = e.i(866187), c = e.i(724236), d = e.i(473701), f = e.i(809298), u = e.i(358003);
  function p(e2) {
    let { src: n2, srcSet: r2, onError: i2, onLoad: a2, getInitials: o2, name: l2, borderRadius: p2, loading: m2, iconLabel: h2, icon: b2 = (0, t.jsx)(d.f, {}), ignoreFallback: y2, referrerPolicy: g, crossOrigin: v } = e2, x = (0, f.o)({ src: n2, onError: i2, crossOrigin: v, ignoreFallback: y2 });
    return n2 && "loaded" === x ? (0, t.jsx)(u.f.img, { src: n2, srcSet: r2, alt: l2 ?? h2, onLoad: a2, referrerPolicy: g, crossOrigin: v ?? void 0, className: "chakra-avatar__img", loading: m2, __css: { width: "100%", height: "100%", objectFit: "cover", borderRadius: p2 } }) : l2 ? (0, t.jsx)(c.l, { className: "chakra-avatar__initials", getInitials: o2, name: l2 }) : (0, s.cloneElement)(b2, { role: "img", "aria-label": h2 });
  }
  p.displayName = "AvatarImage";
  var m = e.i(216912), h = e.i(244180);
  let b = (0, n.h)({ display: "inline-flex", alignItems: "center", justifyContent: "center", textAlign: "center", textTransform: "uppercase", fontWeight: "medium", position: "relative", flexShrink: 0 }), y = (0, m.f)((e2, n2) => {
    let f2 = (0, h.T)("Avatar", e2), [m2, y2] = (0, s.useState)(false), { src: g, srcSet: v, name: x, showBorder: k, borderRadius: S = "full", onError: w, onLoad: E, getInitials: C = c.u, icon: T = (0, t.jsx)(d.f, {}), iconLabel: j = " avatar", loading: L, children: O, borderColor: _, ignoreFallback: I, crossOrigin: N, referrerPolicy: A, ...P } = (0, r.f)(e2), D = { borderRadius: S, borderWidth: k ? "2px" : void 0, ...b, ...f2.container };
    return _ && (D.borderColor = _), (0, t.jsx)(u.f.span, { ref: n2, ...P, className: (0, i.f)("chakra-avatar", e2.className), "data-loaded": (0, a.b)(m2), __css: D, children: (0, t.jsxs)(l.r, { value: f2, children: [(0, t.jsx)(p, { src: g, srcSet: v, loading: L, onLoad: (0, o.c)(E, () => {
      y2(true);
    }), onError: w, getInitials: C, name: x, borderRadius: S, icon: T, iconLabel: j, ignoreFallback: I, crossOrigin: N, referrerPolicy: A }), O] }) });
  });
  y.displayName = "Avatar", e.s(["E", 0, y, "H", 0, b], 743373);
}, 865799, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(470645), i = e.i(216912), a = e.i(244180), o = e.i(358003);
  let s = (0, i.f)(function(e2, i2) {
    let s2 = (0, a.y)("Badge", e2), { className: l, ...c } = (0, n.f)(e2);
    return (0, t.jsx)(o.f.span, { ref: i2, className: (0, r.f)("chakra-badge", e2.className), ...c, __css: { display: "inline-block", whiteSpace: "nowrap", verticalAlign: "middle", ...s2 } });
  });
  s.displayName = "Badge", e.s(["f", 0, s]);
}, 344233, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(191788), r = e.i(969641);
  let i = (0, e.i(216912).f)((e2, i2) => {
    let { icon: a, children: o, isRound: s, "aria-label": l, ...c } = e2, d = a || o, f = (0, n.isValidElement)(d) ? (0, n.cloneElement)(d, { "aria-hidden": true, focusable: false }) : null;
    return (0, t.jsx)(r.f, { px: "0", py: "0", borderRadius: s ? "full" : void 0, ref: i2, "aria-label": l, ...c, children: f });
  });
  i.displayName = "IconButton", e.s(["f", 0, i]);
}, 202375, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(697991), r = e.i(400474), r = r, i = e.i(191788), a = e.i(892194);
  let o = "chakra-ui-light", s = "chakra-ui-dark", l = "chakra-ui-color-mode", c = { ssr: false, type: "localStorage", get(e2) {
    let t2;
    if (!globalThis?.document) return e2;
    try {
      t2 = localStorage.getItem(l) || e2;
    } catch (e3) {
    }
    return t2 || e2;
  }, set(e2) {
    try {
      localStorage.setItem(l, e2);
    } catch (e3) {
    }
  } }, d = () => {
  }, f = (0, n.F)() ? i.useLayoutEffect : i.useEffect;
  function u(e2, t2) {
    return "cookie" === e2.type && e2.ssr ? e2.get(t2) : t2;
  }
  let p = function(e2) {
    let { value: n2, children: l2, options: { useSystemColorMode: p2, initialColorMode: m2, disableTransitionOnChange: h2 } = {}, colorModeManager: b = c } = e2, y = (0, r._)(), g = "dark" === m2 ? "dark" : "light", [v, x] = (0, i.useState)(() => u(b, g)), [k, S] = (0, i.useState)(() => u(b)), { getSystemTheme: w, setClassName: E, setDataset: C, addListener: T } = (0, i.useMemo)(() => (function(e3 = {}) {
      let { preventTransition: t2 = true, nonce: n3 } = e3, r2 = { setDataset: (e4) => {
        let n4 = t2 ? r2.preventTransition() : void 0;
        document.documentElement.dataset.theme = e4, document.documentElement.style.colorScheme = e4, n4?.();
      }, setClassName(e4) {
        document.body.classList.add(e4 ? s : o), document.body.classList.remove(e4 ? o : s);
      }, query: () => window.matchMedia("(prefers-color-scheme: dark)"), getSystemTheme: (e4) => r2.query().matches ?? "dark" === e4 ? "dark" : "light", addListener(e4) {
        let t3 = r2.query(), n4 = (t4) => {
          e4(t4.matches ? "dark" : "light");
        };
        return "function" == typeof t3.addListener ? t3.addListener(n4) : t3.addEventListener("change", n4), () => {
          "function" == typeof t3.removeListener ? t3.removeListener(n4) : t3.removeEventListener("change", n4);
        };
      }, preventTransition() {
        let e4 = document.createElement("style");
        return e4.appendChild(document.createTextNode("*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}")), void 0 !== n3 && (e4.nonce = n3), document.head.appendChild(e4), () => {
          window.getComputedStyle(document.body), requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              document.head.removeChild(e4);
            });
          });
        };
      } };
      return r2;
    })({ preventTransition: h2, nonce: y?.nonce }), [h2, y?.nonce]), j = "system" !== m2 || v ? v : k, L = (0, i.useCallback)((e3) => {
      let t2 = "system" === e3 ? w() : e3;
      x(t2), E("dark" === t2), C(t2), b.set(t2);
    }, [b, w, E, C]);
    f(() => {
      "system" === m2 && S(w());
    }, []), (0, i.useEffect)(() => {
      let e3 = b.get();
      e3 ? L(e3) : "system" === m2 ? L("system") : L(g);
    }, [b, g, m2, L]);
    let O = (0, i.useCallback)(() => {
      L("dark" === j ? "light" : "dark");
    }, [j, L]);
    (0, i.useEffect)(() => {
      if (p2) return T(L);
    }, [p2, T, L]);
    let _ = (0, i.useMemo)(() => ({ colorMode: n2 ?? j, toggleColorMode: n2 ? d : O, setColorMode: n2 ? d : L, forced: void 0 !== n2 }), [j, O, L, n2]);
    return (0, t.jsx)(a.V.Provider, { value: _, children: l2 });
  };
  function m(e2) {
    let n2 = (0, i.useMemo)(() => ({ colorMode: "dark", toggleColorMode: d, setColorMode: d, forced: true }), []);
    return (0, t.jsx)(a.V.Provider, { value: n2, ...e2 });
  }
  function h(e2) {
    let n2 = (0, i.useMemo)(() => ({ colorMode: "light", toggleColorMode: d, setColorMode: d, forced: true }), []);
    return (0, t.jsx)(a.V.Provider, { value: n2, ...e2 });
  }
  p.displayName = "ColorModeProvider", m.displayName = "DarkMode", h.displayName = "LightMode", e.s(["V", 0, p, "B", 0, m, "a", 0, h], 202375);
}, 116734, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(470645), i = e.i(216912), a = e.i(244180), o = e.i(358003);
  let s = (0, i.f)(function(e2, i2) {
    let { className: s2, centerContent: l, ...c } = (0, n.f)(e2), d = (0, a.y)("Container", e2);
    return (0, t.jsx)(o.f.div, { ref: i2, className: (0, r.f)("chakra-container", s2), ...c, __css: { ...d, ...l && { display: "flex", flexDirection: "column", alignItems: "center" } } });
  });
  s.displayName = "Container", e.s(["f", 0, s]);
}, 344028, (e) => {
  "use strict";
  var t = e.i(897325), n = e.i(233924), r = e.i(191788);
  function i(e2) {
    return e2.sort((e3, t2) => {
      let n2 = e3.compareDocumentPosition(t2);
      if (n2 & Node.DOCUMENT_POSITION_FOLLOWING || n2 & Node.DOCUMENT_POSITION_CONTAINED_BY) return -1;
      if (n2 & Node.DOCUMENT_POSITION_PRECEDING || n2 & Node.DOCUMENT_POSITION_CONTAINS) return 1;
      if (!(n2 & Node.DOCUMENT_POSITION_DISCONNECTED) && !(n2 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)) return 0;
      throw Error("Cannot sort the given nodes.");
    });
  }
  function a(e2, t2, n2) {
    let r2 = e2 + 1;
    return n2 && r2 >= t2 && (r2 = 0), r2;
  }
  function o(e2, t2, n2) {
    let r2 = e2 - 1;
    return n2 && r2 < 0 && (r2 = t2), r2;
  }
  let s = "u" > typeof window ? r.useLayoutEffect : r.useEffect;
  var l = Object.defineProperty, c = (e2, t2, n2) => {
    let r2;
    return (r2 = "symbol" != typeof t2 ? t2 + "" : t2) in e2 ? l(e2, r2, { enumerable: true, configurable: true, writable: true, value: n2 }) : e2[r2] = n2, n2;
  };
  class d {
    constructor() {
      c(this, "descendants", /* @__PURE__ */ new Map()), c(this, "register", (e2) => {
        if (null != e2) return "object" == typeof e2 && "nodeType" in e2 && e2.nodeType === Node.ELEMENT_NODE ? this.registerNode(e2) : (t2) => {
          this.registerNode(t2, e2);
        };
      }), c(this, "unregister", (e2) => {
        this.descendants.delete(e2);
        let t2 = i(Array.from(this.descendants.keys()));
        this.assignIndex(t2);
      }), c(this, "destroy", () => {
        this.descendants.clear();
      }), c(this, "assignIndex", (e2) => {
        this.descendants.forEach((t2) => {
          let n2 = e2.indexOf(t2.node);
          t2.index = n2, t2.node.dataset.index = t2.index.toString();
        });
      }), c(this, "count", () => this.descendants.size), c(this, "enabledCount", () => this.enabledValues().length), c(this, "values", () => Array.from(this.descendants.values()).sort((e2, t2) => e2.index - t2.index)), c(this, "enabledValues", () => this.values().filter((e2) => !e2.disabled)), c(this, "item", (e2) => {
        if (0 !== this.count()) return this.values()[e2];
      }), c(this, "enabledItem", (e2) => {
        if (0 !== this.enabledCount()) return this.enabledValues()[e2];
      }), c(this, "first", () => this.item(0)), c(this, "firstEnabled", () => this.enabledItem(0)), c(this, "last", () => this.item(this.descendants.size - 1)), c(this, "lastEnabled", () => {
        let e2 = this.enabledValues().length - 1;
        return this.enabledItem(e2);
      }), c(this, "indexOf", (e2) => e2 ? this.descendants.get(e2)?.index ?? -1 : -1), c(this, "enabledIndexOf", (e2) => null == e2 ? -1 : this.enabledValues().findIndex((t2) => t2.node.isSameNode(e2))), c(this, "next", (e2, t2 = true) => {
        let n2 = a(e2, this.count(), t2);
        return this.item(n2);
      }), c(this, "nextEnabled", (e2, t2 = true) => {
        let n2 = this.item(e2);
        if (!n2) return;
        let r2 = a(this.enabledIndexOf(n2.node), this.enabledCount(), t2);
        return this.enabledItem(r2);
      }), c(this, "prev", (e2, t2 = true) => {
        let n2 = o(e2, this.count() - 1, t2);
        return this.item(n2);
      }), c(this, "prevEnabled", (e2, t2 = true) => {
        let n2 = this.item(e2);
        if (!n2) return;
        let r2 = o(this.enabledIndexOf(n2.node), this.enabledCount() - 1, t2);
        return this.enabledItem(r2);
      }), c(this, "registerNode", (e2, t2) => {
        if (!e2 || this.descendants.has(e2)) return;
        let n2 = i(Array.from(this.descendants.keys()).concat(e2));
        t2?.disabled && (t2.disabled = !!t2.disabled);
        let r2 = { node: e2, index: -1, ...t2 };
        this.descendants.set(e2, r2), this.assignIndex(n2);
      });
    }
  }
  e.s(["f", 0, function() {
    let [e2, i2] = (0, n.f)({ name: "DescendantsProvider", errorMessage: "useDescendantsContext must be used within DescendantsProvider" });
    return [e2, i2, () => {
      let e3 = (0, r.useRef)(new d());
      return s(() => () => e3.current.destroy()), e3.current;
    }, (e3) => {
      let n2 = i2(), [a2, o2] = (0, r.useState)(-1), l2 = (0, r.useRef)(null);
      s(() => () => {
        l2.current && n2.unregister(l2.current);
      }, []), s(() => {
        if (!l2.current) return;
        let e4 = Number(l2.current.dataset.index);
        a2 == e4 || Number.isNaN(e4) || o2(e4);
      });
      let c2 = e3 ? n2.register(e3) : n2.register;
      return { descendants: n2, index: a2, enabledIndex: n2.enabledIndexOf(l2.current), register: (0, t.Y)(c2, l2) };
    }];
  }], 344028);
}, 402818, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(470645), i = e.i(216912), a = e.i(244180), o = e.i(358003);
  let s = (0, i.f)(function(e2, i2) {
    let { borderLeftWidth: s2, borderBottomWidth: l, borderTopWidth: c, borderRightWidth: d, borderWidth: f, borderStyle: u, borderColor: p, ...m } = (0, a.y)("Divider", e2), { className: h, orientation: b = "horizontal", __css: y, ...g } = (0, n.f)(e2);
    return (0, t.jsx)(o.f.hr, { ref: i2, "aria-orientation": b, ...g, __css: { ...m, border: "0", borderColor: p, borderStyle: u, ...{ vertical: { borderLeftWidth: s2 || d || f || "1px", height: "100%" }, horizontal: { borderBottomWidth: l || c || f || "1px", width: "100%" } }[b], ...y }, className: (0, r.f)("chakra-divider", h) });
  });
  s.displayName = "Divider", e.s(["f", 0, s]);
}, 953540, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, function(e2) {
    let n = t.version;
    return "string" != typeof n || n.startsWith("18.") ? e2?.ref : e2?.props?.ref;
  }]);
}, 757632, (e) => {
  "use strict";
  var t = e.i(442959), n = e.i(867289), r = e.i(73363), i = e.i(95201);
  function a(e2) {
    return "function" == typeof e2;
  }
  let o = (e2) => function(...n2) {
    let r2 = [...n2], i2 = n2[n2.length - 1];
    return (0, t.f)(i2) && r2.length > 1 ? r2 = r2.slice(0, r2.length - 1) : i2 = e2, (/* @__PURE__ */ (function(...e3) {
      return (t2) => e3.reduce((e4, t3) => t3(e4), t2);
    })(...r2.map((e3) => (t2) => a(e3) ? e3(t2) : l(t2, e3))))(i2);
  }, s = o(n.B);
  function l(...e2) {
    return (0, r.mergeWith)({}, ...e2, c);
  }
  function c(e2, t2, n2, o2) {
    return (a(e2) || a(t2)) && Object.prototype.hasOwnProperty.call(o2, n2) ? (...n3) => {
      let i2 = a(e2) ? e2(...n3) : e2, o3 = a(t2) ? t2(...n3) : t2;
      return (0, r.mergeWith)({}, i2, o3, c);
    } : (0, i.C)(e2) && (0, i.o)(t2) || (0, i.o)(e2) && (0, i.C)(t2) ? t2 : void 0;
  }
  o(n.K), e.s(["Z", 0, s, "Y", 0, l]);
}, 860686, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(216912), r = e.i(358003);
  let i = (0, n.f)(function(e2, n2) {
    let { templateAreas: i2, gap: a, rowGap: o, columnGap: s, column: l, row: c, autoFlow: d, autoRows: f, templateRows: u, autoColumns: p, templateColumns: m, ...h } = e2;
    return (0, t.jsx)(r.f.div, { ref: n2, __css: { display: "grid", gridTemplateAreas: i2, gridGap: a, gridRowGap: o, gridColumnGap: s, gridAutoColumns: p, gridColumn: l, gridRow: c, gridAutoFlow: d, gridAutoRows: f, gridTemplateRows: u, gridTemplateColumns: m }, ...h });
  });
  i.displayName = "Grid", e.s(["f", 0, i]);
}, 641099, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(724836), r = e.i(860686), i = e.i(16120), a = e.i(530521);
  let o = (0, e.i(216912).f)(function(e2, o2) {
    var s, l, c;
    let { columns: d, spacingX: f, spacingY: u, spacing: p, minChildWidth: m, ...h } = e2, b = (0, i.f)(), y = m ? (s = m, l = b, (0, n.b)(s, (e3) => {
      let t2 = (0, a.T)("sizes", e3, "number" == typeof e3 ? `${e3}px` : e3)(l);
      return null === e3 ? null : `repeat(auto-fit, minmax(${t2}, 1fr))`;
    })) : (c = d, (0, n.b)(c, (e3) => null === e3 ? null : `repeat(${e3}, minmax(0, 1fr))`));
    return (0, t.jsx)(r.f, { ref: o2, gap: p, columnGap: f, rowGap: u, templateColumns: y, ...h });
  });
  o.displayName = "SimpleGrid", e.s(["f", 0, o]);
}, 818315, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(173899), r = e.i(743469), i = e.i(809298), a = e.i(216912), o = e.i(358003);
  let s = (0, a.f)(function(e2, a2) {
    let { fallbackSrc: s2, fallback: l, src: c, srcSet: d, align: f, fit: u, loading: p, ignoreFallback: m, crossOrigin: h, fallbackStrategy: b = "beforeLoadOrError", referrerPolicy: y, ...g } = e2, v = void 0 !== s2 || void 0 !== l, x = null != p || m || !v, k = (0, i.o)({ ...e2, crossOrigin: h, ignoreFallback: x }), S = (0, i.R)(k, b), w = { ref: a2, objectFit: u, objectPosition: f, ...x ? g : (0, n.f)(g, ["onError", "onLoad"]) };
    return S ? l || (0, t.jsx)(o.f.img, { as: r.f, className: "chakra-image__placeholder", src: s2, ...w }) : (0, t.jsx)(o.f.img, { as: r.f, src: c, srcSet: d, crossOrigin: h, loading: p, referrerPolicy: y, className: "chakra-image", ...w });
  });
  s.displayName = "Image", e.s(["f", 0, s]);
}, 743469, (e) => {
  "use strict";
  var t = e.i(391398);
  let n = (0, e.i(216912).f)(function(e2, n2) {
    let { htmlWidth: r, htmlHeight: i, alt: a, ...o } = e2;
    return (0, t.jsx)("img", { width: r, height: i, ref: n2, alt: a, ...o });
  });
  n.displayName = "NativeImage", e.s(["f", 0, n]);
}, 809298, (e) => {
  "use strict";
  var t = e.i(751482), n = e.i(191788);
  e.s(["R", 0, (e2, t2) => "loaded" !== e2 && "beforeLoadOrError" === t2 || "failed" === e2 && "onError" === t2, "o", 0, function(e2) {
    let { loading: r, src: i, srcSet: a, onLoad: o, onError: s, crossOrigin: l, sizes: c, ignoreFallback: d } = e2, [f, u] = (0, n.useState)("pending");
    (0, n.useEffect)(() => {
      u(i ? "loading" : "pending");
    }, [i]);
    let p = (0, n.useRef)(null), m = (0, n.useCallback)(() => {
      if (!i) return;
      h();
      let e3 = new Image();
      e3.src = i, l && (e3.crossOrigin = l), a && (e3.srcset = a), c && (e3.sizes = c), r && (e3.loading = r), e3.onload = (e4) => {
        h(), u("loaded"), o?.(e4);
      }, e3.onerror = (e4) => {
        h(), u("failed"), s?.(e4);
      }, p.current = e3;
    }, [i, l, a, c, o, s, r]), h = () => {
      p.current && (p.current.onload = null, p.current.onerror = null, p.current = null);
    };
    return (0, t.f)(() => {
      if (!d) return "loading" === f && m(), () => {
        h();
      };
    }, [f, m, d]), d ? "loaded" : f;
  }]);
}, 382167, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(470645), i = e.i(216912), a = e.i(244180), o = e.i(358003);
  let s = (0, i.f)(function(e2, i2) {
    let s2 = (0, a.y)("Link", e2), { className: l, isExternal: c, ...d } = (0, n.f)(e2);
    return (0, t.jsx)(o.f.a, { target: c ? "_blank" : void 0, rel: c ? "noopener" : void 0, ref: i2, className: (0, r.f)("chakra-link", l), ...d, __css: s2 });
  });
  s.displayName = "Link", e.s(["f", 0, s]);
}, 783468, 987e3, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t2, n, r) {
    if (null == t2) return r;
    if (!r) return e2.find((e3) => n(e3).toLowerCase().startsWith(t2.toLowerCase()));
    let i = e2.filter((e3) => n(e3).toLowerCase().startsWith(t2.toLowerCase()));
    if (i.length > 0) {
      let t3;
      return i.includes(r) ? ((t3 = i.indexOf(r) + 1) === i.length && (t3 = 0), i[t3]) : (t3 = e2.indexOf(i[0]), e2[t3]);
    }
    return r;
  }], 783468);
  var t = e.i(191788);
  e.s(["f", 0, function(e2 = {}) {
    let { timeout: n = 300, preventDefault: r = () => true } = e2, [i, a] = (0, t.useState)([]), o = (0, t.useRef)(void 0), s = () => {
      o.current && (clearTimeout(o.current), o.current = null);
    };
    return (0, t.useEffect)(() => s, []), function(e3) {
      return (t2) => {
        if ("Backspace" === t2.key) {
          let e4 = [...i];
          e4.pop(), a(e4);
          return;
        }
        if ((function(e4) {
          let { key: t3 } = e4;
          return 1 === t3.length || t3.length > 1 && /[^a-zA-Z0-9]/.test(t3);
        })(t2)) {
          let l = i.concat(t2.key);
          r(t2) && (t2.preventDefault(), t2.stopPropagation()), a(l), e3(l.join("")), s(), o.current = setTimeout(() => {
            a([]), o.current = null;
          }, n);
        }
      };
    };
  }], 987e3);
}, 148318, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(721455), i = e.i(499210), a = e.i(216912), o = e.i(358003);
  let s = (0, a.f)((e2, n2) => {
    let i2 = (0, r.f)();
    return (0, t.jsx)(o.f.button, { ref: n2, ...e2, __css: { display: "inline-flex", appearance: "none", alignItems: "center", outline: 0, ...i2.button } });
  }), l = (0, a.f)((e2, r2) => {
    let { children: a2, as: l2, ...c } = e2, d = (0, i.C)(c, r2);
    return (0, t.jsx)(l2 || s, { ...d, className: (0, n.f)("chakra-menu__menu-button", e2.className), children: (0, t.jsx)(o.f.span, { __css: { pointerEvents: "none", flex: "1 1 auto", minW: 0 }, children: e2.children }) });
  });
  l.displayName = "MenuButton", e.s(["f", 0, l]);
}, 925545, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(721455), r = e.i(216912), i = e.i(358003);
  let a = (0, r.f)((e2, r2) => {
    let a2 = (0, n.f)();
    return (0, t.jsx)(i.f.span, { ref: r2, ...e2, __css: a2.command, className: "chakra-menu__command" });
  });
  a.displayName = "MenuCommand", e.s(["f", 0, a]);
}, 215880, 788779, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(191788), i = e.i(721455), a = e.i(358003);
  let o = (e2) => {
    let { className: o2, children: s2, ...l } = e2, c = (0, i.f)(), d = r.Children.only(s2), f = (0, r.isValidElement)(d) ? (0, r.cloneElement)(d, { focusable: "false", "aria-hidden": true, className: (0, n.f)("chakra-menu__icon", d.props.className) }) : null, u = (0, n.f)("chakra-menu__icon-wrapper", o2);
    return (0, t.jsx)(a.f.span, { className: u, ...l, __css: c.icon, children: f });
  };
  o.displayName = "MenuIcon", e.s(["f", 0, o], 215880);
  let s = (0, e.i(216912).f)((e2, n2) => {
    let { type: o2, ...s2 } = e2, l = (0, i.f)(), c = s2.as || o2 ? o2 ?? void 0 : "button", d = (0, r.useMemo)(() => ({ textDecoration: "none", color: "inherit", userSelect: "none", display: "flex", width: "100%", alignItems: "center", textAlign: "start", flex: "0 0 auto", outline: 0, ...l.item }), [l.item]);
    return (0, t.jsx)(a.f.button, { ref: n2, type: c, ...s2, __css: d });
  });
  e.s(["f", 0, s], 788779);
}, 182895, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(215880), i = e.i(788779), a = e.i(499210), o = e.i(216912);
  let s = (e2) => (0, t.jsx)("svg", { viewBox: "0 0 14 14", width: "1em", height: "1em", ...e2, children: (0, t.jsx)("polygon", { fill: "currentColor", points: "5.5 11.9993304 14 3.49933039 12.5 2 5.5 8.99933039 1.5 4.9968652 0 6.49933039" }) }), l = (0, o.f)((e2, o2) => {
    let { icon: l2, iconSpacing: c = "0.75rem", iconPlacement: d = "start", ...f } = e2, u = (0, a.K)(f, o2);
    return (0, t.jsxs)(i.f, { ...u, className: (0, n.f)("chakra-menu__menuitem-option", f.className), children: [null !== l2 && "start" === d && (0, t.jsx)(r.f, { fontSize: "0.8em", marginEnd: c, opacity: +!!e2.isChecked, children: l2 || (0, t.jsx)(s, {}) }), (0, t.jsx)("span", { style: { flex: 1 }, children: u.children }), null !== l2 && "end" === d && (0, t.jsx)(r.f, { fontSize: "0.8em", marginStart: c, opacity: +!!e2.isChecked, children: l2 || (0, t.jsx)(s, {}) })] });
  });
  l.id = "MenuItemOption", l.displayName = "MenuItemOption", e.s(["f", 0, l]);
}, 285042, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(925545), i = e.i(215880), a = e.i(788779), o = e.i(499210);
  let s = (0, e.i(216912).f)((e2, s2) => {
    let { icon: l, iconSpacing: c = "0.75rem", command: d, commandSpacing: f = "0.75rem", children: u, ...p } = e2, m = (0, o.U)(p, s2), h = l || d ? (0, t.jsx)("span", { style: { pointerEvents: "none", flex: 1 }, children: u }) : u;
    return (0, t.jsxs)(a.f, { ...m, className: (0, n.f)("chakra-menu__menuitem", m.className), children: [l && (0, t.jsx)(i.f, { fontSize: "0.8em", marginEnd: c, children: l }), h, d && (0, t.jsx)(r.f, { marginStart: f, children: d })] });
  });
  s.displayName = "MenuItem", e.s(["f", 0, s]);
}, 704273, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(455902), i = e.i(198311), a = e.i(721455), o = e.i(499210), s = e.i(358003), l = e.i(216912);
  let c = { enter: { visibility: "visible", opacity: 1, scale: 1, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } }, exit: { transitionEnd: { visibility: "hidden" }, opacity: 0, scale: 0.8, transition: { duration: 0.1, easings: "easeOut" } } }, d = (0, s.f)(i.f.div), f = (0, l.f)(function(e2, i2) {
    let { rootProps: l2, motionProps: f2, ...u } = e2, { isOpen: p, onTransitionEnd: m, unstable__animationState: h } = (0, o.h)(), b = (0, o.H)(u, i2), y = (0, o.D)(l2), g = (0, a.f)();
    return (0, t.jsx)(s.f.div, { ...y, __css: { zIndex: e2.zIndex ?? g.list?.zIndex }, children: (0, t.jsx)(d, { variants: c, initial: false, animate: p ? "enter" : "exit", __css: { outline: 0, ...g.list }, ...f2, ...b, className: (0, n.f)("chakra-menu__menu-list", b.className), onUpdate: m, onAnimationComplete: (0, r.n)(h.onComplete, b.onAnimationComplete) }) });
  });
  f.displayName = "MenuList", e.s(["f", 0, f]);
}, 259658, 932786, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(721455), i = e.i(216912), a = e.i(358003);
  let o = (0, i.f)((e2, i2) => {
    let { title: o2, children: s2, className: l2, ...c } = e2, d = (0, n.f)("chakra-menu__group__title", l2), f = (0, r.f)();
    return (0, t.jsxs)("div", { ref: i2, className: "chakra-menu__group", role: "group", children: [o2 && (0, t.jsx)(a.f.p, { className: d, ...c, __css: f.groupTitle, children: o2 }), s2] });
  });
  o.displayName = "MenuGroup", e.s(["f", 0, o], 932786);
  var s = e.i(499210);
  let l = (e2) => {
    let { className: r2, title: i2, ...a2 } = e2, l2 = (0, s.Y)(a2);
    return (0, t.jsx)(o, { title: i2, className: (0, n.f)("chakra-menu__option-group", r2), ...l2 });
  };
  l.displayName = "MenuOptionGroup", e.s(["f", 0, l], 259658);
}, 721455, 963614, 499210, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(233924), i = e.i(859621), a = e.i(191788), o = e.i(406112), s = e.i(865080), l = e.i(149412), c = e.i(47112), d = e.i(966033), f = e.i(441224), u = e.i(897325), p = e.i(403379), m = e.i(988082), h = e.i(455902), b = e.i(782064), y = e.i(628996), g = e.i(783468), v = e.i(987e3), x = e.i(344028), k = e.i(467868);
  function S(e2) {
    let { tagName: t2, isContentEditable: n2 } = e2.composedPath?.()?.[0] ?? e2.target;
    return "INPUT" !== t2 && "TEXTAREA" !== t2 && true !== n2;
  }
  function w(e2 = {}) {
    let t2, n2, r2, i2, { ref: o2, isDisabled: s2, isFocusable: l2, clickOnEnter: c2 = true, clickOnSpace: d2 = true, onMouseDown: f2, onMouseUp: p2, onClick: h2, onKeyDown: b2, onKeyUp: y2, tabIndex: g2, onMouseOver: v2, onMouseLeave: x2, ...k2 } = e2, [E2, C2] = (0, a.useState)(true), [T2, j2] = (0, a.useState)(false), L2 = (n2 = (t2 = (0, a.useRef)(/* @__PURE__ */ new Map())).current, r2 = (0, a.useCallback)((e3, n3, r3, i3) => {
      t2.current.set(r3, { type: n3, el: e3, options: i3 }), e3.addEventListener(n3, r3, i3);
    }, []), i2 = (0, a.useCallback)((e3, n3, r3, i3) => {
      e3.removeEventListener(n3, r3, i3), t2.current.delete(r3);
    }, []), (0, a.useEffect)(() => () => {
      n2.forEach((e3, t3) => {
        i2(e3.el, e3.type, t3, e3.options);
      });
    }, [i2, n2]), { add: r2, remove: i2 }), O2 = E2 ? g2 : g2 || 0, _2 = s2 && !l2, I2 = (0, a.useCallback)((e3) => {
      if (s2) {
        e3.stopPropagation(), e3.preventDefault();
        return;
      }
      e3.currentTarget.focus(), h2?.(e3);
    }, [s2, h2]), N2 = (0, a.useCallback)((e3) => {
      T2 && S(e3) && (e3.preventDefault(), e3.stopPropagation(), j2(false), L2.remove(document, "keyup", N2, false));
    }, [T2, L2]), A2 = (0, a.useCallback)((e3) => {
      if (b2?.(e3), s2 || e3.defaultPrevented || e3.metaKey || !S(e3.nativeEvent) || E2) return;
      let t3 = c2 && "Enter" === e3.key;
      d2 && " " === e3.key && (e3.preventDefault(), j2(true)), t3 && (e3.preventDefault(), e3.currentTarget.click()), L2.add(document, "keyup", N2, false);
    }, [s2, E2, b2, c2, d2, L2, N2]), P2 = (0, a.useCallback)((e3) => {
      y2?.(e3), s2 || e3.defaultPrevented || e3.metaKey || !S(e3.nativeEvent) || E2 || d2 && " " === e3.key && (e3.preventDefault(), j2(false), e3.currentTarget.click());
    }, [d2, E2, s2, y2]), D2 = (0, a.useCallback)((e3) => {
      0 === e3.button && (j2(false), L2.remove(document, "mouseup", D2, false));
    }, [L2]), B2 = (0, a.useCallback)((e3) => {
      if (0 === e3.button) {
        if (s2) {
          e3.stopPropagation(), e3.preventDefault();
          return;
        }
        E2 || j2(true), e3.currentTarget.focus({ preventScroll: true }), L2.add(document, "mouseup", D2, false), f2?.(e3);
      }
    }, [s2, E2, f2, L2, D2]), M2 = (0, a.useCallback)((e3) => {
      0 === e3.button && (E2 || j2(false), p2?.(e3));
    }, [p2, E2]), z2 = (0, a.useCallback)((e3) => {
      s2 ? e3.preventDefault() : v2?.(e3);
    }, [s2, v2]), R = (0, a.useCallback)((e3) => {
      T2 && (e3.preventDefault(), j2(false)), x2?.(e3);
    }, [T2, x2]), $ = (0, u.Y)(o2, (e3) => {
      e3 && "BUTTON" !== e3.tagName && C2(false);
    });
    return E2 ? { ...k2, ref: $, type: "button", "aria-disabled": _2 ? void 0 : s2, disabled: _2, onClick: I2, onMouseDown: f2, onMouseUp: p2, onKeyUp: y2, onKeyDown: b2, onMouseOver: v2, onMouseLeave: x2 } : { ...k2, ref: $, role: "button", "data-active": (0, m.b)(T2), "aria-disabled": s2 ? "true" : void 0, tabIndex: _2 ? void 0 : O2, onClick: I2, onMouseDown: B2, onMouseUp: M2, onKeyUp: P2, onKeyDown: A2, onMouseOver: z2, onMouseLeave: R };
  }
  e.s(["f", 0, w], 963614);
  let [E, C, T, j] = (0, x.f)(), [L, O] = (0, r.f)({ strict: false, name: "MenuContext" });
  function _(e2) {
    return e2?.ownerDocument ?? document;
  }
  function I(e2 = {}) {
    let { id: t2, closeOnSelect: n2 = true, closeOnBlur: r2 = true, initialFocusRef: i2, autoSelect: u2 = true, isLazy: p2, isOpen: m2, defaultIsOpen: h2, onClose: b2, onOpen: y2, placement: g2 = "bottom-start", lazyBehavior: v2 = "unmount", direction: x2, computePositionOnMount: S2 = false, ...w2 } = e2, E2 = (0, a.useRef)(null), C2 = (0, a.useRef)(null), j2 = (0, a.useRef)(true), L2 = T(), O2 = (0, a.useCallback)(() => {
      requestAnimationFrame(() => {
        E2.current?.focus({ preventScroll: false });
      });
    }, []), N2 = (0, a.useCallback)(() => {
      let e3 = setTimeout(() => {
        if (i2) i2.current?.focus();
        else if (L2.count()) {
          let e4 = L2.firstEnabled();
          e4 && K(e4.index);
        } else E2.current?.focus({ preventScroll: false });
      });
      Y.current.add(e3);
    }, [L2, i2]), A2 = (0, a.useCallback)(() => {
      let e3 = setTimeout(() => {
        if (L2.count()) {
          let e4 = L2.lastEnabled();
          e4 && K(e4.index);
        } else E2.current?.focus({ preventScroll: false });
      });
      Y.current.add(e3);
    }, [L2]), P2 = (0, a.useCallback)(() => {
      y2?.(), u2 ? N2() : O2();
    }, [u2, N2, O2, y2]), { isOpen: D2, onOpen: B2, onClose: M2, onToggle: z2 } = (0, o.f)({ isOpen: m2, defaultIsOpen: h2, onClose: b2, onOpen: P2 });
    (0, s.f)({ enabled: D2 && r2, ref: E2, handler: (e3) => {
      let t3 = e3.composedPath?.()?.[0] ?? e3.target;
      C2.current?.contains(t3) || M2();
    } });
    let R = (0, k.f)({ ...w2, enabled: D2 || S2, placement: g2, direction: x2 }), [$, K] = (0, a.useState)(-1);
    (0, l.O)(E2, { focusRef: C2, visible: D2, shouldFocus: true });
    let H = (0, c.f)({ isOpen: D2, ref: E2 }), [F, W] = (0, d.Z)(t2, "menu-button", "menu-list"), q = (0, a.useCallback)(() => {
      B2(), O2();
    }, [B2, O2]), Y = (0, a.useRef)(/* @__PURE__ */ new Set([]));
    (0, a.useEffect)(() => {
      let e3 = Y.current;
      return () => {
        e3.forEach((e4) => clearTimeout(e4)), e3.clear();
      };
    }, []), (0, f.f)(() => {
      D2 || (K(-1), E2.current?.scrollTo(0, 0));
    }, [D2]), (0, f.f)(() => {
      D2 && -1 === $ && O2();
    }, [$, D2]), (0, a.useEffect)(() => {
      if (!D2) return;
      let e3 = L2.item($);
      e3?.node?.focus({ preventScroll: !j2.current });
    }, [L2, $, D2]);
    let U = (0, a.useCallback)(() => {
      B2(), N2();
    }, [N2, B2]);
    return { openAndFocusMenu: q, openAndFocusFirstItem: U, openAndFocusLastItem: (0, a.useCallback)(() => {
      j2.current = true, B2(), A2();
    }, [B2, A2]), onTransitionEnd: (0, a.useCallback)(() => {
      let e3 = _(E2.current), t3 = E2.current?.contains(e3.activeElement);
      if (!(D2 && !t3)) return;
      let n3 = L2.item($)?.node;
      n3?.focus({ preventScroll: !j2.current });
    }, [D2, $, L2]), unstable__animationState: H, descendants: L2, popper: R, buttonId: F, menuId: W, forceUpdate: R.forceUpdate, orientation: "vertical", isOpen: D2, onToggle: z2, onOpen: B2, onClose: M2, menuRef: E2, buttonRef: C2, focusedIndex: $, closeOnSelect: n2, closeOnBlur: r2, autoSelect: u2, setFocusedIndex: K, isLazy: p2, lazyBehavior: v2, initialFocusRef: i2, scrollIntoViewRef: j2 };
  }
  function N(e2) {
    return (function(e3) {
      var t2;
      if (!(null != (t2 = e3) && "object" == typeof t2 && "nodeType" in t2 && t2.nodeType === Node.ELEMENT_NODE)) return false;
      let n2 = e3.ownerDocument.defaultView ?? window;
      return e3 instanceof n2.HTMLElement;
    })(e2) && !!e2?.getAttribute("role")?.startsWith("menuitem");
  }
  function A(e2 = {}, t2 = null) {
    let { onMouseEnter: n2, onMouseMove: r2, onMouseLeave: i2, onClick: o2, onFocus: s2, isDisabled: l2, isFocusable: c2, closeOnSelect: d2, type: f2, ...p2 } = e2, { setFocusedIndex: m2, focusedIndex: h2, closeOnSelect: b2, onClose: y2, menuId: g2, scrollIntoViewRef: v2 } = O(), x2 = (0, a.useRef)(null), k2 = `${g2}-menuitem-${(0, a.useId)()}`, { index: S2, register: E2 } = j({ disabled: l2 && !c2 }), C2 = (0, a.useCallback)((e3) => {
      n2?.(e3), l2 || (v2.current = false, m2(S2));
    }, [m2, S2, l2, n2, v2]), T2 = (0, a.useCallback)((e3) => {
      var t3;
      r2?.(e3), x2.current && _(t3 = x2.current).activeElement !== t3 && C2(e3);
    }, [C2, r2]), L2 = (0, a.useCallback)((e3) => {
      i2?.(e3), l2 || m2(-1);
    }, [m2, l2, i2]), I2 = (0, a.useCallback)((e3) => {
      o2?.(e3), N(e3.currentTarget) && (d2 ?? b2) && y2();
    }, [y2, o2, b2, d2]), P2 = (0, a.useCallback)((e3) => {
      s2?.(e3), m2(S2);
    }, [m2, s2, S2]), D2 = S2 === h2, B2 = w({ onClick: I2, onFocus: P2, onMouseEnter: C2, onMouseMove: T2, onMouseLeave: L2, ref: (0, u.Y)(E2, x2, t2), isDisabled: l2, isFocusable: c2 });
    return { ...p2, ...B2, type: f2 ?? B2.type, id: k2, role: "menuitem", tabIndex: D2 ? 0 : -1 };
  }
  e.s(["s", 0, E, "k", 0, L, "F", 0, I, "C", 0, function(e2 = {}, t2 = null) {
    let n2 = O(), { onToggle: r2, popper: i2, openAndFocusFirstItem: o2, openAndFocusLastItem: s2, scrollIntoViewRef: l2 } = n2, c2 = (0, a.useCallback)((e3) => {
      let t3 = { Enter: o2, ArrowDown: o2, ArrowUp: s2 }[e3.key];
      t3 && (l2.current = true, e3.preventDefault(), e3.stopPropagation(), t3(e3));
    }, [o2, s2, l2]);
    return { ...e2, ref: (0, u.Y)(n2.buttonRef, t2, i2.referenceRef), id: n2.buttonId, "data-active": (0, m.b)(n2.isOpen), "aria-expanded": n2.isOpen, "aria-haspopup": "menu", "aria-controls": n2.menuId, onClick: (0, h.c)(e2.onClick, r2), onKeyDown: (0, h.c)(e2.onKeyDown, c2) };
  }, "h", 0, O, "U", 0, A, "H", 0, function(e2 = {}, t2 = null) {
    let n2 = O();
    if (!n2) throw Error("useMenuContext: context is undefined. Seems you forgot to wrap component within <Menu>");
    let { focusedIndex: r2, setFocusedIndex: i2, menuRef: o2, isOpen: s2, onClose: l2, menuId: c2, isLazy: d2, lazyBehavior: f2, scrollIntoViewRef: p2, unstable__animationState: m2 } = n2, y2 = C(), x2 = (0, v.f)({ preventDefault: (e3) => " " !== e3.key && N(e3.target) }), k2 = (0, a.useCallback)((e3) => {
      if (!e3.currentTarget.contains(e3.target)) return;
      let t3 = { Tab: (e4) => e4.preventDefault(), Escape: (e4) => {
        e4.stopPropagation(), l2();
      }, ArrowDown: () => {
        p2.current = true;
        let e4 = y2.nextEnabled(r2) ?? y2.firstEnabled();
        e4 && i2(e4.index);
      }, ArrowUp: () => {
        p2.current = true;
        let e4 = y2.prevEnabled(r2) ?? y2.firstEnabled();
        e4 && i2(e4.index);
      } }[e3.key];
      if (t3) {
        e3.preventDefault(), t3(e3);
        return;
      }
      let n3 = x2((e4) => {
        let t4 = (0, g.f)(y2.values(), e4, (e5) => e5?.node?.textContent ?? "", y2.item(r2));
        t4 && i2(y2.indexOf(t4.node));
      });
      N(e3.target) && n3(e3);
    }, [y2, r2, x2, l2, i2, p2]), S2 = (0, a.useRef)(false);
    s2 && (S2.current = true);
    let w2 = (0, b.f)({ wasSelected: S2.current, enabled: d2, mode: f2, isSelected: m2.present });
    return { ...e2, ref: (0, u.Y)(o2, t2), children: w2 ? e2.children : null, tabIndex: -1, role: "menu", id: c2, style: { ...e2.style, transformOrigin: "var(--popper-transform-origin)" }, "aria-orientation": "vertical", onKeyDown: (0, h.c)(e2.onKeyDown, k2) };
  }, "K", 0, function(e2 = {}, t2 = null) {
    let { type: n2 = "radio", isChecked: r2, ...i2 } = e2;
    return { ...A(i2, t2), role: `menuitem${n2}`, "aria-checked": r2 };
  }, "Y", 0, function(e2 = {}) {
    let { children: t2, type: n2 = "radio", value: r2, defaultValue: i2, onChange: o2, ...s2 } = e2, l2 = "radio" === n2, [c2, d2] = (0, p.f)({ defaultValue: i2 ?? (l2 ? "" : []), value: r2, onChange: o2 }), f2 = (0, a.useCallback)((e3) => {
      "radio" === n2 && "string" == typeof c2 && d2(e3), "checkbox" === n2 && Array.isArray(c2) && d2(c2.includes(e3) ? c2.filter((t3) => t3 !== e3) : c2.concat(e3));
    }, [c2, d2, n2]), u2 = (0, y.f)(t2).map((e3) => {
      if ("MenuItemOption" !== e3.type.id) return e3;
      let t3 = "radio" === n2 ? e3.props.value === c2 : c2.includes(e3.props.value);
      return (0, a.cloneElement)(e3, { type: n2, onClick: (t4) => {
        f2(e3.props.value), e3.props.onClick?.(t4);
      }, isChecked: t3 });
    });
    return { ...s2, children: u2 };
  }, "D", 0, function(e2 = {}) {
    let { popper: t2, isOpen: n2 } = O();
    return t2.getPopperProps({ ...e2, style: { visibility: n2 ? "visible" : "hidden", ...e2.style } });
  }], 499210);
  var P = e.i(16120), D = e.i(244180);
  let [B, M] = (0, r.f)({ name: "MenuStylesContext", errorMessage: `useMenuStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Menu />" ` }), z = (e2) => {
    let { children: r2 } = e2, o2 = (0, D.T)("Menu", e2), s2 = (0, n.f)(e2), { direction: l2 } = (0, P.f)(), { descendants: c2, ...d2 } = I({ ...s2, direction: l2 }), f2 = (0, a.useMemo)(() => d2, [d2]), { isOpen: u2, onClose: p2, forceUpdate: m2 } = f2;
    return (0, t.jsx)(E, { value: c2, children: (0, t.jsx)(L, { value: f2, children: (0, t.jsx)(B, { value: o2, children: (0, i.f)(r2, { isOpen: u2, onClose: p2, forceUpdate: m2 }) }) }) });
  };
  z.displayName = "Menu", e.s(["k", 0, z, "f", 0, M], 721455);
}, 281107, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(52307), i = e.i(775493), a = e.i(413868), o = e.i(499419), s = e.i(358003), l = e.i(216912);
  let c = (0, s.f)(o.f), d = (0, l.f)((e2, o2) => {
    let { className: l2, children: d2, motionProps: f, containerProps: u, ...p } = e2, { getDialogProps: m, getDialogContainerProps: h, isOpen: b } = (0, i.G)(), y = m(p, o2), g = h(u), v = (0, n.f)("chakra-modal__content", l2), x = (0, i.e)(), k = { display: "flex", flexDirection: "column", position: "relative", width: "100%", outline: 0, ...x.dialog }, S = { display: "flex", width: "100vw", height: "$100vh", position: "fixed", left: 0, top: 0, ...x.dialogContainer }, { placement: w } = (0, r.f)();
    return (0, t.jsx)(a.f, { children: (0, t.jsx)(s.f.div, { ...g, className: "chakra-modal__content-container", __css: S, children: (0, t.jsx)(c, { motionProps: f, direction: w, in: b, className: v, ...y, __css: k, children: d2 }) }) });
  });
  d.displayName = "DrawerContent", e.s(["f", 0, d]);
}, 52307, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(233924), r = e.i(775493), i = e.i(16120);
  let [a, o] = (0, n.f)(), s = { start: { ltr: "left", rtl: "right" }, end: { ltr: "right", rtl: "left" } };
  e.s(["S", 0, function(e2) {
    let { isOpen: n2, onClose: o2, placement: l = "right", children: c, ...d } = e2, f = (0, i.f)(), u = f.components?.Drawer, p = (function(e3, t2) {
      if (e3) return s[e3]?.[t2] ?? e3;
    })(l, f.direction);
    return (0, t.jsx)(a, { value: { placement: p }, children: (0, t.jsx)(r.n, { isOpen: n2, onClose: o2, styleConfig: u, ...d, children: c }) });
  }, "f", 0, o]);
}, 704077, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(191788), i = e.i(775493), a = e.i(216912), o = e.i(358003);
  let s = (0, a.f)((e2, a2) => {
    let { className: s2, ...l } = e2, { bodyId: c, setBodyMounted: d } = (0, i.G)();
    (0, r.useEffect)(() => (d(true), () => d(false)), [d]);
    let f = (0, n.f)("chakra-modal__body", s2), u = (0, i.e)();
    return (0, t.jsx)(o.f.div, { ref: a2, className: f, id: c, ...l, __css: u.body });
  });
  s.displayName = "ModalBody", e.s(["f", 0, s]);
}, 387451, (e) => {
  "use strict";
  var t = e.i(704077);
  e.s(["f", () => t.f]);
}, 413868, 213312, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(986398), r = e.i(191788), i = e.i(153233), a = e.i(775493), o = e.i(113773), s = e.i(155918), l = e.i(917554);
  let c = s.f.default ?? s.f, d = (e2) => {
    let { initialFocusRef: n2, finalFocusRef: i2, contentRef: a2, restoreFocus: o2, children: s2, isDisabled: d2, autoFocus: f, persistentFocus: u, lockFocusAcrossFrames: p } = e2, m = (0, r.useCallback)(() => {
      n2?.current ? n2.current.focus() : a2?.current && 0 === (0, l.f)(a2.current).length && requestAnimationFrame(() => {
        a2.current?.focus();
      });
    }, [n2, a2]), h = (0, r.useCallback)(() => {
      i2?.current?.focus();
    }, [i2]), b = o2 && !i2;
    return (0, t.jsx)(c, { crossFrame: p, persistentFocus: u, autoFocus: f, disabled: d2, onActivation: m, onDeactivation: h, returnFocus: b, children: s2 });
  };
  d.displayName = "FocusLock", e.s(["f", 0, d], 213312), e.s(["f", 0, function(e2) {
    let { autoFocus: s2, trapFocus: l2, dialogRef: c2, initialFocusRef: f, blockScrollOnMount: u, allowPinchZoom: p, finalFocusRef: m, returnFocusOnClose: h, preserveScrollBarGap: b, lockFocusAcrossFrames: y, isOpen: g } = (0, a.G)(), [v, x] = (0, n.X)();
    (0, r.useEffect)(() => {
      !v && x && setTimeout(x);
    }, [v, x]);
    let k = (0, o.Z)(c2, g);
    return (0, t.jsx)(d, { autoFocus: s2, isDisabled: !l2, initialFocusRef: f, finalFocusRef: m, restoreFocus: h, contentRef: c2, lockFocusAcrossFrames: y, children: (0, t.jsx)(i.f, { removeScrollBar: !b, allowPinchZoom: p, enabled: 1 === k && u, forwardProps: true, children: e2.children }) });
  }], 413868);
}, 575329, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(616726), r = e.i(470645), i = e.i(191788), a = e.i(775493), o = e.i(216912), s = e.i(358003);
  let l = (0, o.f)((e2, o2) => {
    let { className: l2, ...c } = e2, { headerId: d, setHeaderMounted: f } = (0, a.G)();
    (0, i.useEffect)(() => (f(true), () => f(false)), [f]);
    let u = (0, r.f)("chakra-modal__header", l2), p = (0, a.e)(), m = (0, n.h)({ flex: 0, ...p.header });
    return (0, t.jsx)(s.f.header, { ref: o2, className: u, id: d, ...c, __css: m });
  });
  l.displayName = "ModalHeader", e.s(["f", 0, l]);
}, 279920, (e) => {
  "use strict";
  var t = e.i(575329);
  e.s(["f", () => t.f]);
}, 751827, 623184, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(198311), i = e.i(775493), a = e.i(498817), o = e.i(191788), s = e.i(613648);
  let l = { initial: "exit", animate: "enter", exit: "exit", variants: { enter: ({ transition: e2, transitionEnd: t2, delay: n2 } = {}) => ({ opacity: 1, transition: e2?.enter ?? s.P.enter(s.t.enter, n2), transitionEnd: t2?.enter }), exit: ({ transition: e2, transitionEnd: t2, delay: n2 } = {}) => ({ opacity: 0, transition: e2?.exit ?? s.P.exit(s.t.exit, n2), transitionEnd: t2?.exit }) } }, c = (0, o.forwardRef)(function(e2, i2) {
    let { unmountOnExit: o2, in: s2, className: c2, transition: d2, transitionEnd: f2, delay: u2, animatePresenceProps: p2, ...m } = e2, h = s2 || o2 ? "enter" : "exit", b = !o2 || s2 && o2, y = { transition: d2, transitionEnd: f2, delay: u2 };
    return (0, t.jsx)(a.f, { ...p2, custom: y, children: b && (0, t.jsx)(r.f.div, { ref: i2, className: (0, n.f)("chakra-fade", c2), custom: y, ...l, animate: h, ...m }) });
  });
  c.displayName = "Fade", e.s(["A", 0, c, "Q", 0, l], 623184);
  var d = e.i(358003), f = e.i(216912);
  let u = (0, d.f)(r.f.div), p = (0, f.f)((e2, r2) => {
    let { className: a2, transition: o2, motionProps: s2, ...c2 } = e2, d2 = (0, n.f)("chakra-modal__overlay", a2), f2 = { pos: "fixed", left: "0", top: "0", w: "100vw", h: "100vh", ...(0, i.e)().overlay }, { motionPreset: p2 } = (0, i.G)(), m = "none" === p2 ? {} : l;
    return (0, t.jsx)(u, { ...s2 || m, __css: f2, ref: r2, className: d2, ...c2 });
  });
  p.displayName = "ModalOverlay", e.s(["f", 0, p], 751827);
}, 285256, (e) => {
  "use strict";
  var t = e.i(751827);
  e.s(["f", () => t.f]);
}, 775493, 113773, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(233924), r = e.i(498817), i = e.i(897325), a = e.i(455902), o = e.i(369131), s = e.i(191788), l = Object.defineProperty;
  let c = new class {
    constructor() {
      var e2;
      let t2, n2;
      n2 = void 0, (t2 = "symbol" != typeof (e2 = "modals") ? e2 + "" : e2) in this ? l(this, t2, { enumerable: true, configurable: true, writable: true, value: n2 }) : this[t2] = n2, this.modals = /* @__PURE__ */ new Set();
    }
    add(e2) {
      return this.modals.add(e2), this.modals.size;
    }
    remove(e2) {
      this.modals.delete(e2);
    }
    isTopModal(e2) {
      return !!e2 && e2 === Array.from(this.modals)[this.modals.size - 1];
    }
  }();
  function d(e2, t2) {
    let [n2, r2] = (0, s.useState)(0);
    return (0, s.useEffect)(() => {
      let n3 = e2.current;
      if (n3) return t2 && r2(c.add(n3)), () => {
        c.remove(n3), r2(0);
      };
    }, [t2, e2]), n2;
  }
  e.s(["D", 0, c, "Z", 0, d], 113773);
  var f = e.i(935020), u = e.i(244180);
  let [p, m] = (0, n.f)({ name: "ModalStylesContext", errorMessage: `useModalStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Modal />" ` }), [h, b] = (0, n.f)({ strict: true, name: "ModalContext", errorMessage: "useModalContext: `context` is undefined. Seems you forgot to wrap modal components in `<Modal />`" }), y = (e2) => {
    let n2 = { scrollBehavior: "outside", autoFocus: true, trapFocus: true, returnFocusOnClose: true, blockScrollOnMount: true, allowPinchZoom: false, preserveScrollBarGap: true, motionPreset: "scale", ...e2, lockFocusAcrossFrames: e2.lockFocusAcrossFrames ?? true }, { portalProps: l2, children: m2, autoFocus: b2, trapFocus: y2, initialFocusRef: g, finalFocusRef: v, returnFocusOnClose: x, blockScrollOnMount: k, allowPinchZoom: S, preserveScrollBarGap: w, motionPreset: E, lockFocusAcrossFrames: C, animatePresenceProps: T, onCloseComplete: j } = n2, L = (0, u.T)("Modal", n2), O = { ...(function(e3) {
      var t2, n3;
      let r2, { isOpen: l3, onClose: f2, id: u2, closeOnOverlayClick: p2 = true, closeOnEsc: m3 = true, useInert: h2 = true, onOverlayClick: b3, onEsc: y3 } = e3, g2 = (0, s.useRef)(null), v2 = (0, s.useRef)(null), [x2, k2, S2] = (function(e4, ...t3) {
        let n4 = (0, s.useId)(), r3 = e4 || n4;
        return (0, s.useMemo)(() => t3.map((e5) => `${e5}-${r3}`), [r3, t3]);
      })(u2, "chakra-modal", "chakra-modal--header", "chakra-modal--body");
      t2 = g2, n3 = l3 && h2, r2 = t2.current, (0, s.useEffect)(() => {
        if (t2.current && n3) return (0, o.f)(t2.current);
      }, [n3, t2, r2]);
      let w2 = d(g2, l3), E2 = (0, s.useRef)(null), C2 = (0, s.useCallback)((e4) => {
        E2.current = e4.target;
      }, []), T2 = (0, s.useCallback)((e4) => {
        "Escape" === e4.key && (e4.stopPropagation(), m3 && f2?.(), y3?.());
      }, [m3, f2, y3]), [j2, L2] = (0, s.useState)(false), [O2, _] = (0, s.useState)(false), I = (0, s.useCallback)((e4 = {}, t3 = null) => ({ role: "dialog", ...e4, ref: (0, i.Y)(t3, g2), id: x2, tabIndex: -1, "aria-modal": true, "aria-labelledby": j2 ? k2 : void 0, "aria-describedby": O2 ? S2 : void 0, onClick: (0, a.c)(e4.onClick, (e5) => e5.stopPropagation()) }), [S2, O2, x2, k2, j2]), N = (0, s.useCallback)((e4) => {
        e4.stopPropagation(), E2.current !== e4.target || c.isTopModal(g2.current) && (p2 && f2?.(), b3?.());
      }, [f2, p2, b3]), A = (0, s.useCallback)((e4 = {}, t3 = null) => ({ ...e4, ref: (0, i.Y)(t3, v2), onClick: (0, a.c)(e4.onClick, N), onKeyDown: (0, a.c)(e4.onKeyDown, T2), onMouseDown: (0, a.c)(e4.onMouseDown, C2) }), [T2, C2, N]);
      return { isOpen: l3, onClose: f2, headerId: k2, bodyId: S2, setBodyMounted: _, setHeaderMounted: L2, dialogRef: g2, overlayRef: v2, getDialogProps: I, getDialogContainerProps: A, index: w2 };
    })(n2), autoFocus: b2, trapFocus: y2, initialFocusRef: g, finalFocusRef: v, returnFocusOnClose: x, blockScrollOnMount: k, allowPinchZoom: S, preserveScrollBarGap: w, motionPreset: E, lockFocusAcrossFrames: C };
    return (0, t.jsx)(h, { value: O, children: (0, t.jsx)(p, { value: L, children: (0, t.jsx)(r.f, { ...T, onExitComplete: j, children: O.isOpen && (0, t.jsx)(f.f, { ...l2, children: m2 }) }) }) });
  };
  y.displayName = "Modal", e.s(["n", 0, y, "G", 0, b, "e", 0, m], 775493);
}, 891494, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(760853), i = e.i(216912), a = e.i(358003);
  let o = (0, i.f)(function(e2, i2) {
    let { getBodyProps: o2 } = (0, r.p)(), s = (0, r.u)();
    return (0, t.jsx)(a.f.div, { ...o2(e2, i2), className: (0, n.f)("chakra-popover__body", e2.className), __css: s.body });
  });
  o.displayName = "PopoverBody", e.s(["f", 0, o]);
}, 882255, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(616726), r = e.i(455902), i = e.i(470645), a = e.i(760853), o = e.i(198311), s = e.i(358003), l = e.i(216912);
  let c = { exit: { opacity: 0, scale: 0.95, transition: { duration: 0.1, ease: [0.4, 0, 1, 1] } }, enter: { scale: 1, opacity: 1, transition: { duration: 0.15, ease: [0, 0, 0.2, 1] } } }, d = (0, s.f)(o.f.section), f = (0, l.f)(function(e2, n2) {
    let { variants: r2 = c, ...i2 } = e2, { isOpen: o2 } = (0, a.p)();
    return (0, t.jsx)(d, { ref: n2, variants: (function(e3) {
      if (e3) return { enter: { ...e3.enter, visibility: "visible" }, exit: { ...e3.exit, transitionEnd: { visibility: "hidden" } } };
    })(r2), initial: false, animate: o2 ? "enter" : "exit", ...i2 });
  });
  f.displayName = "PopoverTransition";
  let u = (0, l.f)(function(e2, o2) {
    let { rootProps: l2, motionProps: c2, ...d2 } = e2, { getPopoverProps: u2, getPopoverPositionerProps: p, onAnimationComplete: m } = (0, a.p)(), h = (0, a.u)(), b = (0, n.h)({ position: "relative", display: "flex", flexDirection: "column", ...h.content });
    return (0, t.jsx)(s.f.div, { ...p(l2), __css: h.popper, className: "chakra-popover__popper", children: (0, t.jsx)(f, { ...c2, ...u2(d2, o2), onAnimationComplete: (0, r.n)(m, d2.onAnimationComplete), className: (0, i.f)("chakra-popover__content", e2.className), __css: b }) });
  });
  u.displayName = "PopoverContent", e.s(["f", 0, u], 882255);
}, 760853, (e) => {
  "use strict";
  var t = e.i(233924);
  let [n, r] = (0, t.f)({ name: "PopoverContext", errorMessage: "usePopoverContext: `context` is undefined. Seems you forgot to wrap all popover components within `<Popover />`" }), [i, a] = (0, t.f)({ name: "PopoverStylesContext", errorMessage: `usePopoverStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Popover />" ` });
  e.s(["S", 0, n, "h", 0, i, "p", 0, r, "u", 0, a]);
}, 50034, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(191788), r = e.i(760853), i = e.i(953540);
  function a(e2) {
    let a2 = n.Children.only(e2.children), { getTriggerProps: o } = (0, r.p)();
    return (0, t.jsx)(t.Fragment, { children: (0, n.cloneElement)(a2, o(a2.props, (0, i.f)(a2))) });
  }
  a.displayName = "PopoverTrigger", e.s(["f", 0, a]);
}, 306841, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(859621), i = e.i(760853), a = e.i(406112), o = e.i(47112), s = e.i(53294), l = e.i(149412), c = e.i(865080), d = e.i(897325), f = e.i(383092), u = e.i(782064), p = e.i(455902), m = e.i(191788), h = e.i(467868), b = e.i(779040);
  let y = "click", g = "hover";
  function v(e2, t2) {
    return e2 === t2 || e2?.contains(t2);
  }
  function x(e2) {
    let t2 = e2.currentTarget.ownerDocument.activeElement;
    return e2.relatedTarget ?? t2;
  }
  var k = e.i(16120), S = e.i(244180);
  function w(e2) {
    let w2 = (0, S.T)("Popover", e2), { children: E, ...C } = (0, n.f)(e2), T = (0, k.f)(), j = (function(e3 = {}) {
      let { closeOnBlur: t2 = true, closeOnEsc: n2 = true, initialFocusRef: r2, id: i2, returnFocusOnClose: k2 = true, autoFocus: S2 = true, arrowSize: w3, arrowShadowColor: E2, trigger: C2 = y, openDelay: T2 = 200, closeDelay: j2 = 200, isLazy: L, lazyBehavior: O = "unmount", computePositionOnMount: _, ...I } = e3, { isOpen: N, onClose: A, onOpen: P, onToggle: D } = (0, a.f)(e3), [B, M] = (0, m.useState)(k2);
      (0, m.useEffect)(() => M(k2), [k2]);
      let z = (0, m.useRef)(null), R = (0, m.useRef)(null), $ = (0, m.useRef)(null), K = (0, m.useRef)(false), H = (0, m.useRef)(false);
      N && (H.current = true);
      let [F, W] = (0, m.useState)(false), [q, Y] = (0, m.useState)(false), U = (0, m.useId)(), G = i2 ?? U, [V, X, Z, J] = ["popover-trigger", "popover-content", "popover-header", "popover-body"].map((e4) => `${e4}-${G}`), { referenceRef: Q, getArrowProps: ee, getPopperProps: et, getArrowInnerProps: en, forceUpdate: er } = (0, h.f)({ ...I, enabled: N || !!_ }), ei = (0, o.f)({ isOpen: N, ref: $ });
      (0, s.f)({ enabled: N, ref: R }), (0, l.O)($, { focusRef: R, visible: N, shouldFocus: B && C2 === y }), (0, l.b)($, { focusRef: r2, visible: N, shouldFocus: S2 && C2 === y }), (0, c.f)({ enabled: N && t2, ref: $, handler(e4) {
        let t3 = e4.composedPath?.()[0] ?? [e4.target];
        v(R.current, t3) || (t3 && M(!(0, f.x)(t3)), A());
      } });
      let ea = (0, u.f)({ wasSelected: H.current, enabled: L, mode: O, isSelected: ei.present }), eo = (0, m.useCallback)((e4 = {}, r3 = null) => {
        let i3 = { ...e4, style: { ...e4.style, transformOrigin: b.$.transformOrigin.varRef, [b.$.arrowSize.var]: w3 ? `${w3}px` : void 0, [b.$.arrowShadowColor.var]: E2 }, ref: (0, d.Y)($, r3), children: ea ? e4.children : null, id: X, tabIndex: -1, role: "dialog", onKeyDown: (0, p.c)(e4.onKeyDown, (e5) => {
          !e5.nativeEvent.isComposing && n2 && "Escape" === e5.key && (e5.preventDefault(), e5.stopPropagation(), A());
        }), onBlur: (0, p.c)(e4.onBlur, (e5) => {
          let n3 = x(e5), r4 = v($.current, n3), i4 = v(R.current, n3);
          n3 && M(!(0, f.x)(n3)), N && t2 && !r4 && !i4 && A();
        }), "aria-labelledby": F ? Z : void 0, "aria-describedby": q ? J : void 0 };
        return C2 === g && (i3.role = "tooltip", i3.onMouseEnter = (0, p.c)(e4.onMouseEnter, () => {
          K.current = true;
        }), i3.onMouseLeave = (0, p.c)(e4.onMouseLeave, (e5) => {
          null !== e5.nativeEvent.relatedTarget && (K.current = false, setTimeout(() => A(), j2));
        })), i3;
      }, [ea, X, F, Z, q, J, C2, n2, A, N, t2, j2, E2, w3]), es = (0, m.useCallback)((e4 = {}, t3 = null) => et({ ...e4, style: { visibility: N ? "visible" : "hidden", ...e4.style } }, t3), [N, et]), el = (0, m.useCallback)((e4, t3 = null) => ({ ...e4, ref: (0, d.Y)(t3, z, Q) }), [z, Q]), ec = (0, m.useRef)(void 0), ed = (0, m.useRef)(void 0), ef = (0, m.useCallback)((e4) => {
        null == z.current && Q(e4);
      }, [Q]), eu = (0, m.useCallback)((e4 = {}, n3 = null) => {
        let r3 = { ...e4, ref: (0, d.Y)(R, n3, ef), id: V, "aria-haspopup": "dialog", "aria-expanded": N, "aria-controls": X };
        return C2 === y && (r3.onClick = (0, p.c)(e4.onClick, D)), C2 === g && (r3.onFocus = (0, p.c)(e4.onFocus, () => {
          void 0 === ec.current && P();
        }), r3.onBlur = (0, p.c)(e4.onBlur, (e5) => {
          let n4 = x(e5), r4 = !v($.current, n4);
          N && t2 && r4 && A();
        }), r3.onKeyDown = (0, p.c)(e4.onKeyDown, (e5) => {
          "Escape" === e5.key && A();
        }), r3.onMouseEnter = (0, p.c)(e4.onMouseEnter, () => {
          K.current = true, ec.current = window.setTimeout(() => P(), T2);
        }), r3.onMouseLeave = (0, p.c)(e4.onMouseLeave, () => {
          K.current = false, ec.current && (clearTimeout(ec.current), ec.current = void 0), ed.current = window.setTimeout(() => {
            false === K.current && A();
          }, j2);
        })), r3;
      }, [V, N, X, C2, ef, D, P, t2, A, T2, j2]);
      (0, m.useEffect)(() => () => {
        ec.current && clearTimeout(ec.current), ed.current && clearTimeout(ed.current);
      }, []);
      let ep = (0, m.useCallback)((e4 = {}, t3 = null) => ({ ...e4, id: Z, ref: (0, d.Y)(t3, (e5) => {
        W(!!e5);
      }) }), [Z]), em = (0, m.useCallback)((e4 = {}, t3 = null) => ({ ...e4, id: J, ref: (0, d.Y)(t3, (e5) => {
        Y(!!e5);
      }) }), [J]);
      return { forceUpdate: er, isOpen: N, onAnimationComplete: ei.onComplete, onClose: A, getAnchorProps: el, getArrowProps: ee, getArrowInnerProps: en, getPopoverPositionerProps: es, getPopoverProps: eo, getTriggerProps: eu, getHeaderProps: ep, getBodyProps: em };
    })({ ...C, direction: T.direction });
    return (0, t.jsx)(i.S, { value: j, children: (0, t.jsx)(i.h, { value: w2, children: (0, r.f)(E, { isOpen: j.isOpen, onClose: j.onClose, forceUpdate: j.forceUpdate }) }) });
  }
  w.displayName = "Popover", e.s(["f", 0, w], 306841);
}, 467868, (e) => {
  "use strict";
  var t = e.i(897325), n = e.i(891532), r = e.i(191788), i = e.i(779040);
  let a = { name: "matchWidth", enabled: true, phase: "beforeWrite", requires: ["computeStyles"], fn: ({ state: e2 }) => {
    e2.styles.popper.width = `${e2.rects.reference.width}px`;
  }, effect: ({ state: e2 }) => () => {
    let t2 = e2.elements.reference;
    e2.elements.popper.style.width = `${t2.offsetWidth}px`;
  } }, o = { name: "transformOrigin", enabled: true, phase: "write", fn: ({ state: e2 }) => {
    s(e2);
  }, effect: ({ state: e2 }) => () => {
    s(e2);
  } }, s = (e2) => {
    e2.elements.popper.style.setProperty(i.$.transformOrigin.var, (0, i.a)(e2.placement));
  }, l = { name: "positionArrow", enabled: true, phase: "afterWrite", fn: ({ state: e2 }) => {
    c(e2);
  } }, c = (e2) => {
    if (!e2.placement) return;
    let t2 = d(e2.placement);
    if (e2.elements?.arrow && t2) {
      Object.assign(e2.elements.arrow.style, { [t2.property]: t2.value, width: i.$.arrowSize.varRef, height: i.$.arrowSize.varRef, zIndex: -1 });
      let n2 = { [i.$.arrowSizeHalf.var]: `calc(${i.$.arrowSize.varRef} / 2 - 1px)`, [i.$.arrowOffset.var]: `calc(${i.$.arrowSizeHalf.varRef} * -1)` };
      for (let t3 in n2) e2.elements.arrow.style.setProperty(t3, n2[t3]);
    }
  }, d = (e2) => e2.startsWith("top") ? { property: "bottom", value: i.$.arrowOffset.varRef } : e2.startsWith("bottom") ? { property: "top", value: i.$.arrowOffset.varRef } : e2.startsWith("left") ? { property: "right", value: i.$.arrowOffset.varRef } : e2.startsWith("right") ? { property: "left", value: i.$.arrowOffset.varRef } : void 0, f = { name: "innerArrow", enabled: true, phase: "main", requires: ["arrow"], fn: ({ state: e2 }) => {
    u(e2);
  }, effect: ({ state: e2 }) => () => {
    u(e2);
  } }, u = (e2) => {
    if (!e2.elements.arrow) return;
    let t2 = e2.elements.arrow.querySelector("[data-popper-arrow-inner]");
    if (!t2) return;
    let n2 = (0, i.L)(e2.placement);
    n2 && t2.style.setProperty("--popper-arrow-default-shadow", n2), Object.assign(t2.style, { transform: "rotate(45deg)", background: i.$.arrowBg.varRef, top: 0, left: 0, width: "100%", height: "100%", position: "absolute", zIndex: "inherit", boxShadow: "var(--popper-arrow-shadow, var(--popper-arrow-default-shadow))" });
  }, p = { "start-start": { ltr: "left-start", rtl: "right-start" }, "start-end": { ltr: "left-end", rtl: "right-end" }, "end-start": { ltr: "right-start", rtl: "left-start" }, "end-end": { ltr: "right-end", rtl: "left-end" }, start: { ltr: "left", rtl: "right" }, end: { ltr: "right", rtl: "left" } }, m = { "auto-start": "auto-end", "auto-end": "auto-start", "top-start": "top-end", "top-end": "top-start", "bottom-start": "bottom-end", "bottom-end": "bottom-start" };
  e.s(["f", 0, function(e2 = {}) {
    let { enabled: s2 = true, modifiers: c2, placement: d2 = "bottom", strategy: u2 = "absolute", arrowPadding: h = 8, eventListeners: b = true, offset: y, gutter: g = 8, flip: v = true, boundary: x = "clippingParents", preventOverflow: k = true, matchWidth: S, direction: w = "ltr" } = e2, E = (0, r.useRef)(null), C = (0, r.useRef)(null), T = (0, r.useRef)(null), j = (function(e3, t2 = "ltr") {
      let n2 = p[e3]?.[t2] || e3;
      return "ltr" === t2 ? n2 : m[e3] ?? n2;
    })(d2, w), L = (0, r.useRef)(() => {
    }), O = (0, r.useCallback)(() => {
      s2 && E.current && C.current && (L.current?.(), T.current = (0, n.f)(E.current, C.current, { placement: j, modifiers: [f, l, o, { ...a, enabled: !!S }, { name: "eventListeners", ...(0, i.M)(b) }, { name: "arrow", options: { padding: h } }, { name: "offset", options: { offset: y ?? [0, g] } }, { name: "flip", enabled: !!v, options: { padding: 8 } }, { name: "preventOverflow", enabled: !!k, options: { boundary: x } }, ...c2 ?? []], strategy: u2 }), T.current.forceUpdate(), L.current = T.current.destroy);
    }, [j, s2, c2, S, b, h, y, g, v, k, x, u2]);
    (0, r.useEffect)(() => () => {
      E.current || C.current || (T.current?.destroy(), T.current = null);
    }, []);
    let _ = (0, r.useCallback)((e3) => {
      E.current = e3, O();
    }, [O]), I = (0, r.useCallback)((e3 = {}, n2 = null) => ({ ...e3, ref: (0, t.Y)(_, n2) }), [_]), N = (0, r.useCallback)((e3) => {
      C.current = e3, O();
    }, [O]), A = (0, r.useCallback)((e3 = {}, n2 = null) => ({ ...e3, ref: (0, t.Y)(N, n2), style: { ...e3.style, position: u2, minWidth: S ? void 0 : "max-content", inset: "0 auto auto 0" } }), [u2, N, S]), P = (0, r.useCallback)((e3 = {}, t2 = null) => {
      let { size: n2, shadowColor: r2, bg: i2, style: a2, ...o2 } = e3;
      return { ...o2, ref: t2, "data-popper-arrow": "", style: (function(e4) {
        let { size: t3, shadowColor: n3, bg: r3, style: i3 } = e4, a3 = { ...i3, position: "absolute" };
        return t3 && (a3["--popper-arrow-size"] = t3), n3 && (a3["--popper-arrow-shadow-color"] = n3), r3 && (a3["--popper-arrow-bg"] = r3), a3;
      })(e3) };
    }, []), D = (0, r.useCallback)((e3 = {}, t2 = null) => ({ ...e3, ref: t2, "data-popper-arrow-inner": "" }), []);
    return { update() {
      T.current?.update();
    }, forceUpdate() {
      T.current?.forceUpdate();
    }, transformOrigin: i.$.transformOrigin.varRef, referenceRef: _, popperRef: N, getPopperProps: A, getArrowProps: P, getArrowInnerProps: D, getReferenceProps: I };
  }], 467868);
}, 779040, (e) => {
  "use strict";
  let t = (e2, t2) => ({ var: e2, varRef: t2 ? `var(${e2}, ${t2})` : `var(${e2})` }), n = { arrowShadowColor: t("--popper-arrow-shadow-color"), arrowSize: t("--popper-arrow-size", "8px"), arrowSizeHalf: t("--popper-arrow-size-half"), arrowBg: t("--popper-arrow-bg"), transformOrigin: t("--popper-transform-origin"), arrowOffset: t("--popper-arrow-offset") }, r = { top: "bottom center", "top-start": "bottom left", "top-end": "bottom right", bottom: "top center", "bottom-start": "top left", "bottom-end": "top right", left: "right center", "left-start": "right top", "left-end": "right bottom", right: "left center", "right-start": "left top", "right-end": "left bottom" }, i = { scroll: true, resize: true };
  e.s(["$", 0, n, "L", 0, function(e2) {
    return e2.includes("top") ? "1px 1px 0px 0 var(--popper-arrow-shadow-color)" : e2.includes("bottom") ? "-1px -1px 0px 0 var(--popper-arrow-shadow-color)" : e2.includes("right") ? "-1px 1px 0px 0 var(--popper-arrow-shadow-color)" : e2.includes("left") ? "1px -1px 0px 0 var(--popper-arrow-shadow-color)" : void 0;
  }, "M", 0, function(e2) {
    return "object" == typeof e2 ? { enabled: true, options: { ...i, ...e2 } } : { enabled: e2, options: i };
  }, "a", 0, (e2) => r[e2]]);
}, 17615, (e) => {
  "use strict";
  var t = e.i(779040);
  e.s(["f", () => t.$]);
}, 864860, (e) => {
  "use strict";
  let t = (0, e.i(358003).f)("div", { baseStyle: { flex: 1, justifySelf: "stretch", alignSelf: "stretch" } });
  t.displayName = "Spacer", e.s(["f", 0, t]);
}, 499419, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(470645), r = e.i(498817), i = e.i(198311), a = e.i(191788), o = e.i(613648);
  let s = { exit: { duration: 0.15, ease: o.R.easeInOut }, enter: { type: "spring", damping: 25, stiffness: 180 } }, l = { exit: ({ direction: e2, transition: t2, transitionEnd: n2, delay: r2 }) => {
    let { exit: i2 } = (0, o.U)({ direction: e2 });
    return { ...i2, transition: t2?.exit ?? o.P.exit(s.exit, r2), transitionEnd: n2?.exit };
  }, enter: ({ direction: e2, transitionEnd: t2, transition: n2, delay: r2 }) => {
    let { enter: i2 } = (0, o.U)({ direction: e2 });
    return { ...i2, transition: n2?.enter ?? o.P.enter(s.enter, r2), transitionEnd: t2?.enter };
  } }, c = (0, a.forwardRef)(function(e2, a2) {
    let { direction: s2 = "right", style: c2, unmountOnExit: d, in: f, className: u, transition: p, transitionEnd: m, delay: h, motionProps: b, animatePresenceProps: y, ...g } = e2, v = Object.assign({ position: "fixed" }, (0, o.U)({ direction: s2 }).position, c2), x = !d || f && d, k = f || d ? "enter" : "exit", S = { transitionEnd: m, transition: p, direction: s2, delay: h };
    return (0, t.jsx)(r.f, { ...y, custom: S, children: x && (0, t.jsx)(i.f.div, { ...g, ref: a2, initial: "exit", className: (0, n.f)("chakra-slide", u), animate: k, exit: "exit", custom: S, variants: l, style: v, ...b }) });
  });
  c.displayName = "Slide", e.s(["f", 0, c]);
}, 613648, (e) => {
  "use strict";
  let t = { ease: [0.25, 0.1, 0.25, 1], easeIn: [0.4, 0, 1, 1], easeOut: [0, 0, 0.2, 1], easeInOut: [0.4, 0, 0.2, 1] }, n = { position: { left: 0, top: 0, bottom: 0, width: "100%" }, enter: { x: 0, y: 0 }, exit: { x: "-100%", y: 0 } }, r = { position: { right: 0, top: 0, bottom: 0, width: "100%" }, enter: { x: 0, y: 0 }, exit: { x: "100%", y: 0 } }, i = { position: { top: 0, left: 0, right: 0, maxWidth: "100vw" }, enter: { x: 0, y: 0 }, exit: { x: 0, y: "-100%" } }, a = { position: { bottom: 0, left: 0, right: 0, maxWidth: "100vw" }, enter: { x: 0, y: 0 }, exit: { x: 0, y: "100%" } }, o = { enter: { duration: 0.2, ease: t.easeOut }, exit: { duration: 0.1, ease: t.easeIn } };
  e.s(["t", 0, o, "R", 0, t, "U", 0, function(e2) {
    switch (e2?.direction ?? "right") {
      case "right":
      default:
        return r;
      case "left":
        return n;
      case "bottom":
        return a;
      case "top":
        return i;
    }
  }, "P", 0, { enter: (e2, t2) => ({ ...e2, delay: "number" == typeof t2 ? t2 : t2?.enter }), exit: (e2, t2) => ({ ...e2, delay: "number" == typeof t2 ? t2 : t2?.exit }) }]);
}, 676828, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(66657), r = e.i(470645), i = e.i(216912), a = e.i(244180), o = e.i(358003);
  let s = (0, i.f)(function(e2, i2) {
    let s2 = (0, a.y)("Heading", e2), { className: l, ...c } = (0, n.f)(e2);
    return (0, t.jsx)(o.f.h2, { ref: i2, className: (0, r.f)("chakra-heading", e2.className), ...c, __css: s2 });
  });
  s.displayName = "Heading", e.s(["f", 0, s]);
}, 571838, (e) => {
  "use strict";
  var t = e.i(766366), n = e.i(358003);
  let r = (0, n.f)("span", { baseStyle: t.f });
  r.displayName = "VisuallyHidden";
  let i = (0, n.f)("input", { baseStyle: t.f });
  i.displayName = "VisuallyHiddenInput", e.s(["F", 0, r, "$", 0, i]);
}, 766366, (e) => {
  "use strict";
  e.s(["f", 0, { border: "0", clip: "rect(0, 0, 0, 0)", height: "1px", width: "1px", margin: "-1px", padding: "0", overflow: "hidden", whiteSpace: "nowrap", position: "absolute" }]);
}, 153233, (e) => {
  "use strict";
  var t = e.i(189280), n = e.i(191788), r = e.i(986636), i = e.i(790631), a = (0, e.i(952606).p)(), o = function() {
  }, s = n.forwardRef(function(e2, r2) {
    var s2 = n.useRef(null), l2 = n.useState({ onScrollCapture: o, onWheelCapture: o, onTouchMoveCapture: o }), c2 = l2[0], d2 = l2[1], f2 = e2.forwardProps, u2 = e2.children, p2 = e2.className, m2 = e2.removeScrollBar, h2 = e2.enabled, b2 = e2.shards, y2 = e2.sideCar, g2 = e2.noRelative, v2 = e2.noIsolation, x2 = e2.inert, k2 = e2.allowPinchZoom, S2 = e2.as, w2 = e2.gapMode, E2 = (0, t.z)(e2, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), C2 = (0, i.f)([s2, r2]), T = (0, t.u)((0, t.u)({}, E2), c2);
    return n.createElement(n.Fragment, null, h2 && n.createElement(y2, { sideCar: a, removeScrollBar: m2, shards: b2, noRelative: g2, noIsolation: v2, inert: x2, setCallbacks: d2, allowPinchZoom: !!k2, lockRef: s2, gapMode: w2 }), f2 ? n.cloneElement(n.Children.only(u2), (0, t.u)((0, t.u)({}, T), { ref: C2 })) : n.createElement(void 0 === S2 ? "div" : S2, (0, t.u)({}, T, { className: p2, ref: C2 }), u2));
  });
  s.defaultProps = { enabled: true, removeScrollBar: true, inert: false }, s.classNames = { fullWidth: r.l, zeroRight: r.Y };
  var l = e.i(930409);
  e.i(25543);
  var c = e.i(689949);
  e.i(486719);
  var d = e.i(260171), f = false;
  if ("u" > typeof window) try {
    var u = Object.defineProperty({}, "passive", { get: function() {
      return f = true, true;
    } });
    window.addEventListener("test", u, u), window.removeEventListener("test", u, u);
  } catch (e2) {
    f = false;
  }
  var p = !!f && { passive: false }, m = function(e2, t2) {
    if (!(e2 instanceof Element)) return false;
    var n2 = window.getComputedStyle(e2);
    return "hidden" !== n2[t2] && (n2.overflowY !== n2.overflowX || "TEXTAREA" === e2.tagName || "visible" !== n2[t2]);
  }, h = function(e2, t2) {
    var n2 = t2.ownerDocument, r2 = t2;
    do {
      if ("u" > typeof ShadowRoot && r2 instanceof ShadowRoot && (r2 = r2.host), b(e2, r2)) {
        var i2 = y(e2, r2);
        if (i2[1] > i2[2]) return true;
      }
      r2 = r2.parentNode;
    } while (r2 && r2 !== n2.body);
    return false;
  }, b = function(e2, t2) {
    return "v" === e2 ? m(t2, "overflowY") : m(t2, "overflowX");
  }, y = function(e2, t2) {
    return "v" === e2 ? [t2.scrollTop, t2.scrollHeight, t2.clientHeight] : [t2.scrollLeft, t2.scrollWidth, t2.clientWidth];
  }, g = function(e2, t2, n2, r2, i2) {
    var a2, o2 = (a2 = window.getComputedStyle(t2).direction, "h" === e2 && "rtl" === a2 ? -1 : 1), s2 = o2 * r2, l2 = n2.target, c2 = t2.contains(l2), d2 = false, f2 = s2 > 0, u2 = 0, p2 = 0;
    do {
      var m2 = y(e2, l2), h2 = m2[0], g2 = m2[1] - m2[2] - o2 * h2;
      (h2 || g2) && b(e2, l2) && (u2 += g2, p2 += h2), l2 = l2.parentNode.host || l2.parentNode;
    } while (!c2 && l2 !== document.body || c2 && (t2.contains(l2) || t2 === l2));
    return f2 && (i2 && 1 > Math.abs(u2) || !i2 && s2 > u2) ? d2 = true : !f2 && (i2 && 1 > Math.abs(p2) || !i2 && -s2 > p2) && (d2 = true), d2;
  }, v = function(e2) {
    return "changedTouches" in e2 ? [e2.changedTouches[0].clientX, e2.changedTouches[0].clientY] : [0, 0];
  }, x = function(e2) {
    return [e2.deltaX, e2.deltaY];
  }, k = function(e2) {
    return e2 && "current" in e2 ? e2.current : e2;
  }, S = 0, w = [];
  let E = (0, l.f)(a, function(e2) {
    var r2 = n.useRef([]), i2 = n.useRef([0, 0]), a2 = n.useRef(), o2 = n.useState(S++)[0], s2 = n.useState(d.f)[0], l2 = n.useRef(e2);
    n.useEffect(function() {
      l2.current = e2;
    }, [e2]), n.useEffect(function() {
      if (e2.inert) {
        document.body.classList.add("block-interactivity-".concat(o2));
        var n2 = (0, t.p)([e2.lockRef.current], (e2.shards || []).map(k), true).filter(Boolean);
        return n2.forEach(function(e3) {
          return e3.classList.add("allow-interactivity-".concat(o2));
        }), function() {
          document.body.classList.remove("block-interactivity-".concat(o2)), n2.forEach(function(e3) {
            return e3.classList.remove("allow-interactivity-".concat(o2));
          });
        };
      }
    }, [e2.inert, e2.lockRef.current, e2.shards]);
    var f2 = n.useCallback(function(e3, t2) {
      if ("touches" in e3 && 2 === e3.touches.length || "wheel" === e3.type && e3.ctrlKey) return !l2.current.allowPinchZoom;
      var n2, r3 = v(e3), o3 = i2.current, s3 = "deltaX" in e3 ? e3.deltaX : o3[0] - r3[0], c2 = "deltaY" in e3 ? e3.deltaY : o3[1] - r3[1], d2 = e3.target, f3 = Math.abs(s3) > Math.abs(c2) ? "h" : "v";
      if ("touches" in e3 && "h" === f3 && "range" === d2.type) return false;
      var u3 = h(f3, d2);
      if (!u3) return true;
      if (u3 ? n2 = f3 : (n2 = "v" === f3 ? "h" : "v", u3 = h(f3, d2)), !u3) return false;
      if (!a2.current && "changedTouches" in e3 && (s3 || c2) && (a2.current = n2), !n2) return true;
      var p2 = a2.current || n2;
      return g(p2, t2, e3, "h" === p2 ? s3 : c2, true);
    }, []), u2 = n.useCallback(function(e3) {
      if (w.length && w[w.length - 1] === s2) {
        var t2 = "deltaY" in e3 ? x(e3) : v(e3), n2 = r2.current.filter(function(n3) {
          var r3;
          return n3.name === e3.type && (n3.target === e3.target || e3.target === n3.shadowParent) && (r3 = n3.delta, r3[0] === t2[0] && r3[1] === t2[1]);
        })[0];
        if (n2 && n2.should) {
          e3.cancelable && e3.preventDefault();
          return;
        }
        if (!n2) {
          var i3 = (l2.current.shards || []).map(k).filter(Boolean).filter(function(t3) {
            return t3.contains(e3.target);
          });
          (i3.length > 0 ? f2(e3, i3[0]) : !l2.current.noIsolation) && e3.cancelable && e3.preventDefault();
        }
      }
    }, []), m2 = n.useCallback(function(e3, t2, n2, i3) {
      var a3 = { name: e3, delta: t2, target: n2, should: i3, shadowParent: (function(e4) {
        for (var t3 = null; null !== e4; ) e4 instanceof ShadowRoot && (t3 = e4.host, e4 = e4.host), e4 = e4.parentNode;
        return t3;
      })(n2) };
      r2.current.push(a3), setTimeout(function() {
        r2.current = r2.current.filter(function(e4) {
          return e4 !== a3;
        });
      }, 1);
    }, []), b2 = n.useCallback(function(e3) {
      i2.current = v(e3), a2.current = void 0;
    }, []), y2 = n.useCallback(function(t2) {
      m2(t2.type, x(t2), t2.target, f2(t2, e2.lockRef.current));
    }, []), E2 = n.useCallback(function(t2) {
      m2(t2.type, v(t2), t2.target, f2(t2, e2.lockRef.current));
    }, []);
    n.useEffect(function() {
      return w.push(s2), e2.setCallbacks({ onScrollCapture: y2, onWheelCapture: y2, onTouchMoveCapture: E2 }), document.addEventListener("wheel", u2, p), document.addEventListener("touchmove", u2, p), document.addEventListener("touchstart", b2, p), function() {
        w = w.filter(function(e3) {
          return e3 !== s2;
        }), document.removeEventListener("wheel", u2, p), document.removeEventListener("touchmove", u2, p), document.removeEventListener("touchstart", b2, p);
      };
    }, []);
    var C2 = e2.removeScrollBar, T = e2.inert;
    return n.createElement(n.Fragment, null, T ? n.createElement(s2, { styles: "\n  .block-interactivity-".concat(o2, " {pointer-events: none;}\n  .allow-interactivity-").concat(o2, " {pointer-events: all;}\n") }) : null, C2 ? n.createElement(c.f, { noRelative: e2.noRelative, gapMode: e2.gapMode }) : null);
  });
  var C = n.forwardRef(function(e2, r2) {
    return n.createElement(s, (0, t.u)({}, e2, { ref: r2, sideCar: E }));
  });
  C.classNames = s.classNames, e.s(["f", 0, C], 153233);
}, 543971, (e) => {
  "use strict";
  var t = e.i(95201);
  function n(e2) {
    return (0, t.C)(e2) && e2.reference ? e2.reference : String(e2);
  }
  let r = (e2, ...t2) => t2.map(n).join(` ${e2} `).replace(/calc/g, ""), i = (...e2) => `calc(${r("+", ...e2)})`, a = (...e2) => `calc(${r("-", ...e2)})`, o = (...e2) => `calc(${r("*", ...e2)})`, s = (...e2) => `calc(${r("/", ...e2)})`, l = (e2) => {
    let t2 = n(e2);
    return null == t2 || Number.isNaN(parseFloat(t2)) ? o(t2, -1) : String(t2).startsWith("-") ? String(t2).slice(1) : `-${t2}`;
  }, c = Object.assign((e2) => ({ add: (...t2) => c(i(e2, ...t2)), subtract: (...t2) => c(a(e2, ...t2)), multiply: (...t2) => c(o(e2, ...t2)), divide: (...t2) => c(s(e2, ...t2)), negate: () => c(l(e2)), toString: () => e2.toString() }), { add: i, subtract: a, multiply: o, divide: s, negate: l });
  e.s(["f", 0, c]);
}, 66539, (e) => {
  "use strict";
  function t(e2, t2, n) {
    let r = (function(e3, t3 = "") {
      var n2;
      return ((n2 = (function(e4, t4 = "-") {
        return e4.replace(/\s+/g, t4);
      })(`--${(function(e4, t4 = "") {
        return [t4, e4].filter(Boolean).join("-");
      })(e3, t3)}`.toString())).includes("\\.") || Number.isInteger(parseFloat(n2.toString())) ? n2 : n2.replace(".", "\\.")).replace(/[!-,/:-@[-^`{-~]/g, "\\$&");
    })(e2, n);
    return { variable: r, reference: `var(${r}${t2 ? `, ${t2}` : ""})` };
  }
  e.s(["T", 0, t, "Y", 0, function(e2, n) {
    let r = {};
    for (let i of n) {
      if (Array.isArray(i)) {
        let [n2, a] = i;
        r[n2] = t(`${e2}-${n2}`, a);
        continue;
      }
      r[i] = t(`${e2}-${i}`);
    }
    return r;
  }]);
}, 18571, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t, n) {
    return e2.__cssMap?.[`${t}.${n}`]?.varRef ?? n;
  }]);
}, 100744, 155562, (e) => {
  "use strict";
  function t(e2, n2 = {}) {
    let r2 = false;
    function i2(t2) {
      let n3 = (["container", "root"].includes(t2 ?? "") ? [e2] : [e2, t2]).filter(Boolean).join("__"), r3 = `chakra-${n3}`;
      return { className: r3, selector: `.${r3}`, toString: () => t2 };
    }
    return { parts: function(...a2) {
      for (let e3 of (!(function() {
        if (!r2) {
          r2 = true;
          return;
        }
        throw Error("[anatomy] .part(...) should only be called once. Did you mean to use .extend(...) ?");
      })(), a2)) n2[e3] = i2(e3);
      return t(e2, n2);
    }, toPart: i2, extend: function(...r3) {
      for (let e3 of r3) e3 in n2 || (n2[e3] = i2(e3));
      return t(e2, n2);
    }, selectors: function() {
      return Object.fromEntries(Object.entries(n2).map(([e3, t2]) => [e3, t2.selector]));
    }, classnames: function() {
      return Object.fromEntries(Object.entries(n2).map(([e3, t2]) => [e3, t2.className]));
    }, get keys() {
      return Object.keys(n2);
    }, __type: {} };
  }
  let n = t("accordion").parts("root", "container", "button", "panel", "icon"), r = t("alert").parts("title", "description", "container", "icon", "spinner"), i = t("avatar").parts("label", "badge", "container", "excessLabel", "group"), a = t("breadcrumb").parts("link", "item", "container", "separator");
  t("button").parts();
  let o = t("checkbox").parts("control", "icon", "container", "label");
  t("progress").parts("track", "filledTrack", "label");
  let s = t("drawer").parts("overlay", "dialogContainer", "dialog", "header", "closeButton", "body", "footer"), l = t("editable").parts("preview", "input", "textarea"), c = t("form").parts("container", "requiredIndicator", "helperText"), d = t("formError").parts("text", "icon"), f = t("input").parts("addon", "field", "element", "group"), u = t("list").parts("container", "item", "icon"), p = t("menu").parts("button", "list", "item", "groupTitle", "icon", "command", "divider"), m = t("modal").parts("overlay", "dialogContainer", "dialog", "header", "closeButton", "body", "footer"), h = t("numberinput").parts("root", "field", "stepperGroup", "stepper");
  t("pininput").parts("field");
  let b = t("popover").parts("content", "header", "body", "footer", "popper", "arrow", "closeButton"), y = t("progress").parts("label", "filledTrack", "track"), g = t("radio").parts("container", "control", "label"), v = t("select").parts("field", "icon"), x = t("slider").parts("container", "track", "thumb", "filledTrack", "mark"), k = t("stat").parts("container", "label", "helpText", "number", "icon"), S = t("switch").parts("container", "track", "thumb", "label"), w = t("table").parts("table", "thead", "tbody", "tr", "th", "td", "tfoot", "caption"), E = t("tabs").parts("root", "tab", "tablist", "tabpanel", "tabpanels", "indicator"), C = t("tag").parts("container", "label", "closeButton"), T = t("card").parts("container", "header", "body", "footer");
  t("stepper").parts("stepper", "step", "title", "description", "indicator", "separator", "icon", "number"), e.s(["a", 0, n, "o", 0, r, "y", 0, i, "N", 0, a, "_", 0, T, "n", 0, o, "P", 0, s, "w", 0, l, "d", 0, c, "Z", 0, d, "K", 0, f, "E", 0, u, "Q", 0, p, "b", 0, m, "X", 0, h, "m", 0, b, "r", 0, y, "z", 0, g, "H", 0, v, "B", 0, x, "D", 0, k, "J", 0, S, "q", 0, w, "t", 0, E, "i", 0, C], 155562);
  var j = e.i(616726);
  let { definePartsStyle: L, defineMultiStyleConfig: O } = (0, j.e)(n.keys), _ = O({ baseStyle: L({ container: (0, j.h)({ borderTopWidth: "1px", borderColor: "inherit", _last: { borderBottomWidth: "1px" } }), button: (0, j.h)({ transitionProperty: "common", transitionDuration: "normal", fontSize: "md", _focusVisible: { boxShadow: "outline" }, _hover: { bg: "blackAlpha.50" }, _disabled: { opacity: 0.4, cursor: "not-allowed" }, px: "4", py: "2" }), panel: (0, j.h)({ pt: "2", px: "4", pb: "5" }), icon: (0, j.h)({ fontSize: "1.25em" }) }) });
  e.s(["f", 0, _], 100744);
}, 514222, 481539, 157611, 835545, 24546, 83319, 732734, 534334, 173577, 747055, 960560, 118008, 596070, 783281, 993647, 346697, 725304, 43049, 903271, 98848, 321545, 187126, 723588, 724614, 986335, 468378, 319108, 20330, 771984, 225906, 737526, 186135, 987183, 998622, 973696, 603867, 637219, 743307, (e) => {
  "use strict";
  var t = e.i(155562), n = e.i(616726), r = e.i(66539);
  e.i(18571);
  var i = e.i(705218);
  let a = (e10, t10, n2) => {
    let r2 = (function(e11, t11, n3, r3) {
      for (t11 = t11.split ? t11.split(".") : t11, r3 = 0; r3 < t11.length; r3++) e11 = e11 ? e11[t11[r3]] : void 0;
      return void 0 === e11 ? n3 : e11;
    })(e10, `colors.${t10}`, t10);
    try {
      return (0, i.g)(r2), r2;
    } catch {
      return n2 ?? "#000000";
    }
  }, o = (e10) => (t10) => "dark" === ((t11) => 128 > ((e11) => {
    let [t12, n2, r2] = (0, i.u)(e11);
    return (299 * t12 + 587 * n2 + 114 * r2) / 1e3;
  })(a(t11, e10)) ? "dark" : "light")(t10), s = (e10, t10) => (n2) => {
    let r2 = a(n2, e10);
    return (0, i.z)(r2, 1 - t10);
  };
  function l(e10 = "1rem", t10 = "rgba(255, 255, 255, 0.15)") {
    return { backgroundImage: `linear-gradient(
    45deg,
    ${t10} 25%,
    transparent 25%,
    transparent 50%,
    ${t10} 50%,
    ${t10} 75%,
    transparent 75%,
    transparent
  )`, backgroundSize: `${e10} ${e10}` };
  }
  function c(e10) {
    var t10;
    let n2 = `#${Math.floor(16777215 * Math.random()).toString(16).padEnd(6, "0")}`;
    return e10 && 0 !== Object.keys(e10).length ? e10.string && e10.colors ? (function(e11, t11) {
      let n3 = 0;
      if (0 === e11.length) return t11[0];
      for (let t12 = 0; t12 < e11.length; t12 += 1) n3 = e11.charCodeAt(t12) + ((n3 << 5) - n3), n3 &= n3;
      return n3 = (n3 % t11.length + t11.length) % t11.length, t11[n3];
    })(e10.string, e10.colors) : e10.string && !e10.colors ? (function(e11) {
      let t11 = 0;
      if (0 === e11.length) return t11.toString();
      for (let n4 = 0; n4 < e11.length; n4 += 1) t11 = e11.charCodeAt(n4) + ((t11 << 5) - t11), t11 &= t11;
      let n3 = "#";
      for (let e12 = 0; e12 < 3; e12 += 1) {
        let r2 = t11 >> 8 * e12 & 255;
        n3 += `00${r2.toString(16)}`.substr(-2);
      }
      return n3;
    })(e10.string) : e10.colors && !e10.string ? (t10 = e10.colors)[Math.floor(Math.random() * t10.length)] : n2 : n2;
  }
  e.s(["R", 0, l, "U", 0, a, "l", 0, o, "d", 0, c, "y", 0, s], 481539);
  let { definePartsStyle: d, defineMultiStyleConfig: f } = (0, n.e)(t.o.keys), u = (0, r.T)("alert-fg"), p = (0, r.T)("alert-bg");
  function m(e10) {
    let { theme: t10, colorScheme: n2 } = e10, r2 = s(`${n2}.200`, 0.16)(t10);
    return { light: `colors.${n2}.100`, dark: r2 };
  }
  let h = f({ baseStyle: d({ container: { bg: p.reference, px: "4", py: "3" }, title: { fontWeight: "bold", lineHeight: "6", marginEnd: "2" }, description: { lineHeight: "6" }, icon: { color: u.reference, flexShrink: 0, marginEnd: "3", w: "5", h: "6" }, spinner: { color: u.reference, flexShrink: 0, marginEnd: "3", w: "5", h: "5" } }), variants: { subtle: d((e10) => {
    let { colorScheme: t10 } = e10, n2 = m(e10);
    return { container: { [u.variable]: `colors.${t10}.600`, [p.variable]: n2.light, _dark: { [u.variable]: `colors.${t10}.200`, [p.variable]: n2.dark } } };
  }), "left-accent": d((e10) => {
    let { colorScheme: t10 } = e10, n2 = m(e10);
    return { container: { [u.variable]: `colors.${t10}.600`, [p.variable]: n2.light, _dark: { [u.variable]: `colors.${t10}.200`, [p.variable]: n2.dark }, paddingStart: "3", borderStartWidth: "4px", borderStartColor: u.reference } };
  }), "top-accent": d((e10) => {
    let { colorScheme: t10 } = e10, n2 = m(e10);
    return { container: { [u.variable]: `colors.${t10}.600`, [p.variable]: n2.light, _dark: { [u.variable]: `colors.${t10}.200`, [p.variable]: n2.dark }, pt: "2", borderTopWidth: "4px", borderTopColor: u.reference } };
  }), solid: d((e10) => {
    let { colorScheme: t10 } = e10;
    return { container: { [u.variable]: "colors.white", [p.variable]: `colors.${t10}.600`, _dark: { [u.variable]: "colors.gray.900", [p.variable]: `colors.${t10}.200` }, color: u.reference } };
  }) }, defaultProps: { variant: "subtle", colorScheme: "blue" } });
  e.s(["f", 0, h], 514222);
  let b = { px: "1px", 0.5: "0.125rem", 1: "0.25rem", 1.5: "0.375rem", 2: "0.5rem", 2.5: "0.625rem", 3: "0.75rem", 3.5: "0.875rem", 4: "1rem", 5: "1.25rem", 6: "1.5rem", 7: "1.75rem", 8: "2rem", 9: "2.25rem", 10: "2.5rem", 12: "3rem", 14: "3.5rem", 16: "4rem", 20: "5rem", 24: "6rem", 28: "7rem", 32: "8rem", 36: "9rem", 40: "10rem", 44: "11rem", 48: "12rem", 52: "13rem", 56: "14rem", 60: "15rem", 64: "16rem", 72: "18rem", 80: "20rem", 96: "24rem" };
  e.s(["f", 0, b], 157611);
  let y = { ...b, max: "max-content", min: "min-content", full: "100%", "3xs": "14rem", "2xs": "16rem", xs: "20rem", sm: "24rem", md: "28rem", lg: "32rem", xl: "36rem", "2xl": "42rem", "3xl": "48rem", "4xl": "56rem", "5xl": "64rem", "6xl": "72rem", "7xl": "80rem", "8xl": "90rem", prose: "60ch", container: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" } };
  function g(e10, ...t10) {
    return "function" == typeof e10 ? e10(...t10) : e10;
  }
  e.s(["f", 0, y], 835545);
  let { definePartsStyle: v, defineMultiStyleConfig: x } = (0, n.e)(t.y.keys), k = (0, r.T)("avatar-border-color"), S = (0, r.T)("avatar-bg"), w = (0, r.T)("avatar-font-size"), E = (0, r.T)("avatar-size"), C = (0, n.h)({ borderRadius: "full", border: "0.2em solid", borderColor: k.reference, [k.variable]: "white", _dark: { [k.variable]: "colors.gray.800" } }), T = (0, n.h)({ bg: S.reference, fontSize: w.reference, width: E.reference, height: E.reference, lineHeight: "1", [S.variable]: "colors.gray.200", _dark: { [S.variable]: "colors.whiteAlpha.400" } }), j = (0, n.h)((e10) => {
    let { name: t10, theme: n2 } = e10, r2 = t10 ? c({ string: t10 }) : "colors.gray.400", i2 = o(r2)(n2), a2 = "white";
    return i2 || (a2 = "gray.800"), { bg: S.reference, fontSize: w.reference, color: a2, borderColor: k.reference, verticalAlign: "top", width: E.reference, height: E.reference, "&:not([data-loaded])": { [S.variable]: r2 }, [k.variable]: "colors.white", _dark: { [k.variable]: "colors.gray.800" } };
  }), L = (0, n.h)({ fontSize: w.reference, lineHeight: "1" });
  function O(e10) {
    let t10 = "100%" !== e10 ? y[e10] : void 0;
    return v({ container: { [E.variable]: t10 ?? e10, [w.variable]: `calc(${t10 ?? e10} / 2.5)` }, excessLabel: { [E.variable]: t10 ?? e10, [w.variable]: `calc(${t10 ?? e10} / 2.5)` } });
  }
  let _ = x({ baseStyle: v((e10) => ({ badge: g(C, e10), excessLabel: g(T, e10), container: g(j, e10), label: L })), sizes: { "2xs": O(4), xs: O(6), sm: O(8), md: O(12), lg: O(16), xl: O(24), "2xl": O(32), full: O("100%") }, defaultProps: { size: "md" } });
  e.s(["f", 0, _], 24546);
  let I = (0, r.Y)("badge", ["bg", "color", "shadow"]), N = (0, n.h)({ px: 1, textTransform: "uppercase", fontSize: "xs", borderRadius: "sm", fontWeight: "bold", bg: I.bg.reference, color: I.color.reference, boxShadow: I.shadow.reference }), A = (0, n.h)((e10) => {
    let { colorScheme: t10, theme: n2 } = e10, r2 = s(`${t10}.500`, 0.6)(n2);
    return { [I.bg.variable]: `colors.${t10}.500`, [I.color.variable]: "colors.white", _dark: { [I.bg.variable]: r2, [I.color.variable]: "colors.whiteAlpha.800" } };
  }), P = (0, n.h)((e10) => {
    let { colorScheme: t10, theme: n2 } = e10, r2 = s(`${t10}.200`, 0.16)(n2);
    return { [I.bg.variable]: `colors.${t10}.100`, [I.color.variable]: `colors.${t10}.800`, _dark: { [I.bg.variable]: r2, [I.color.variable]: `colors.${t10}.200` } };
  }), D = (0, n.h)((e10) => {
    let { colorScheme: t10, theme: n2 } = e10, r2 = s(`${t10}.200`, 0.8)(n2);
    return { [I.color.variable]: `colors.${t10}.500`, _dark: { [I.color.variable]: r2 }, [I.shadow.variable]: `inset 0 0 0px 1px ${I.color.reference}` };
  }), B = (0, n.r)({ baseStyle: N, variants: { solid: A, subtle: P, outline: D }, defaultProps: { variant: "subtle", colorScheme: "gray" } });
  e.s(["J", 0, B, "k", 0, I], 83319);
  let { defineMultiStyleConfig: M, definePartsStyle: z } = (0, n.e)(t.N.keys), R = (0, r.T)("breadcrumb-link-decor"), $ = M({ baseStyle: z({ link: (0, n.h)({ transitionProperty: "common", transitionDuration: "fast", transitionTimingFunction: "ease-out", outline: "none", color: "inherit", textDecoration: R.reference, [R.variable]: "none", "&:not([aria-current=page])": { cursor: "pointer", _hover: { [R.variable]: "underline" }, _focusVisible: { boxShadow: "outline" } } }) }) });
  function K(e10, t10) {
    return (n2) => "dark" === n2.colorMode ? t10 : e10;
  }
  e.s(["f", 0, $], 732734), e.s(["c", 0, K, "V", 0, function(e10) {
    let { orientation: t10, vertical: n2, horizontal: r2 } = e10;
    return t10 ? "vertical" === t10 ? n2 : r2 : {};
  }], 534334);
  let H = (0, n.h)({ lineHeight: "1.2", borderRadius: "md", fontWeight: "semibold", transitionProperty: "common", transitionDuration: "normal", _focusVisible: { boxShadow: "outline" }, _disabled: { opacity: 0.4, cursor: "not-allowed", boxShadow: "none" }, _hover: { _disabled: { bg: "initial" } } }), F = (0, n.h)((e10) => {
    let { colorScheme: t10, theme: n2 } = e10;
    if ("gray" === t10) return { color: K("gray.800", "whiteAlpha.900")(e10), _hover: { bg: K("gray.100", "whiteAlpha.200")(e10) }, _active: { bg: K("gray.200", "whiteAlpha.300")(e10) } };
    let r2 = s(`${t10}.200`, 0.12)(n2), i2 = s(`${t10}.200`, 0.24)(n2);
    return { color: K(`${t10}.600`, `${t10}.200`)(e10), bg: "transparent", _hover: { bg: K(`${t10}.50`, r2)(e10) }, _active: { bg: K(`${t10}.100`, i2)(e10) } };
  }), W = (0, n.h)((e10) => {
    let { colorScheme: t10 } = e10, n2 = K("gray.200", "whiteAlpha.300")(e10);
    return { border: "1px solid", borderColor: "gray" === t10 ? n2 : "currentColor", ".chakra-button__group[data-attached][data-orientation=horizontal] > &:not(:last-of-type)": { marginEnd: "-1px" }, ".chakra-button__group[data-attached][data-orientation=vertical] > &:not(:last-of-type)": { marginBottom: "-1px" }, ...g(F, e10) };
  }), q = { yellow: { bg: "yellow.400", color: "black", hoverBg: "yellow.500", activeBg: "yellow.600" }, cyan: { bg: "cyan.400", color: "black", hoverBg: "cyan.500", activeBg: "cyan.600" } }, Y = (0, n.h)((e10) => {
    let { colorScheme: t10 } = e10;
    if ("gray" === t10) {
      let t11 = K("gray.100", "whiteAlpha.200")(e10);
      return { bg: t11, color: K("gray.800", "whiteAlpha.900")(e10), _hover: { bg: K("gray.200", "whiteAlpha.300")(e10), _disabled: { bg: t11 } }, _active: { bg: K("gray.300", "whiteAlpha.400")(e10) } };
    }
    let { bg: n2 = `${t10}.500`, color: r2 = "white", hoverBg: i2 = `${t10}.600`, activeBg: a2 = `${t10}.700` } = q[t10] ?? {}, o2 = K(n2, `${t10}.200`)(e10);
    return { bg: o2, color: K(r2, "gray.800")(e10), _hover: { bg: K(i2, `${t10}.300`)(e10), _disabled: { bg: o2 } }, _active: { bg: K(a2, `${t10}.400`)(e10) } };
  }), U = (0, n.h)((e10) => {
    let { colorScheme: t10 } = e10;
    return { padding: 0, height: "auto", lineHeight: "normal", verticalAlign: "baseline", color: K(`${t10}.500`, `${t10}.200`)(e10), _hover: { textDecoration: "underline", _disabled: { textDecoration: "none" } }, _active: { color: K(`${t10}.700`, `${t10}.500`)(e10) } };
  }), G = (0, n.h)({ bg: "none", color: "inherit", display: "inline", lineHeight: "inherit", m: "0", p: "0" }), V = { lg: (0, n.h)({ h: "12", minW: "12", fontSize: "lg", px: "6" }), md: (0, n.h)({ h: "10", minW: "10", fontSize: "md", px: "4" }), sm: (0, n.h)({ h: "8", minW: "8", fontSize: "sm", px: "3" }), xs: (0, n.h)({ h: "6", minW: "6", fontSize: "xs", px: "2" }) }, X = (0, n.r)({ baseStyle: H, variants: { ghost: F, outline: W, solid: Y, link: U, unstyled: G }, sizes: V, defaultProps: { variant: "solid", size: "md", colorScheme: "gray" } });
  e.s(["f", 0, X], 173577);
  let { definePartsStyle: Z, defineMultiStyleConfig: J } = (0, n.e)(t._.keys), Q = (0, r.T)("card-bg"), ee = (0, r.T)("card-padding"), et = (0, r.T)("card-shadow"), en = (0, r.T)("card-radius"), er = (0, r.T)("card-border-width", "0"), ei = (0, r.T)("card-border-color"), ea = Z({ container: { [Q.variable]: "colors.chakra-body-bg", backgroundColor: Q.reference, boxShadow: et.reference, borderRadius: en.reference, color: "chakra-body-text", borderWidth: er.reference, borderColor: ei.reference }, body: { padding: ee.reference, flex: "1 1 0%" }, header: { padding: ee.reference }, footer: { padding: ee.reference } }), eo = { sm: Z({ container: { [en.variable]: "radii.base", [ee.variable]: "space.3" } }), md: Z({ container: { [en.variable]: "radii.md", [ee.variable]: "space.5" } }), lg: Z({ container: { [en.variable]: "radii.xl", [ee.variable]: "space.7" } }) }, es = J({ baseStyle: ea, variants: { elevated: Z({ container: { [et.variable]: "shadows.base", _dark: { [Q.variable]: "colors.gray.700" } } }), outline: Z({ container: { [er.variable]: "1px", [ei.variable]: "colors.chakra-border-color" } }), filled: Z({ container: { [Q.variable]: "colors.chakra-subtle-bg" } }), unstyled: { body: { [ee.variable]: 0 }, header: { [ee.variable]: 0 }, footer: { [ee.variable]: 0 } } }, sizes: eo, defaultProps: { variant: "elevated", size: "md" } });
  e.s(["f", 0, es], 747055);
  let { definePartsStyle: el, defineMultiStyleConfig: ec } = (0, n.e)(t.n.keys), ed = (0, r.T)("checkbox-size"), ef = (0, n.h)((e10) => {
    let { colorScheme: t10 } = e10;
    return { w: ed.reference, h: ed.reference, transitionProperty: "box-shadow", transitionDuration: "normal", border: "2px solid", borderRadius: "sm", borderColor: "inherit", color: "white", _checked: { bg: K(`${t10}.500`, `${t10}.200`)(e10), borderColor: K(`${t10}.500`, `${t10}.200`)(e10), color: K("white", "gray.900")(e10), _hover: { bg: K(`${t10}.600`, `${t10}.300`)(e10), borderColor: K(`${t10}.600`, `${t10}.300`)(e10) }, _disabled: { borderColor: K("gray.200", "transparent")(e10), bg: K("gray.200", "whiteAlpha.300")(e10), color: K("gray.500", "whiteAlpha.500")(e10) } }, _indeterminate: { bg: K(`${t10}.500`, `${t10}.200`)(e10), borderColor: K(`${t10}.500`, `${t10}.200`)(e10), color: K("white", "gray.900")(e10) }, _disabled: { bg: K("gray.100", "whiteAlpha.100")(e10), borderColor: K("gray.100", "transparent")(e10) }, _focusVisible: { boxShadow: "outline" }, _invalid: { borderColor: K("red.500", "red.300")(e10) } };
  }), eu = (0, n.h)({ _disabled: { cursor: "not-allowed" } }), ep = (0, n.h)({ userSelect: "none", _disabled: { opacity: 0.4 } }), em = (0, n.h)({ transitionProperty: "transform", transitionDuration: "normal" }), eh = ec({ baseStyle: el((e10) => ({ icon: em, container: eu, control: g(ef, e10), label: ep })), sizes: { sm: el({ control: { [ed.variable]: "sizes.3" }, label: { fontSize: "sm" }, icon: { fontSize: "3xs" } }), md: el({ control: { [ed.variable]: "sizes.4" }, label: { fontSize: "md" }, icon: { fontSize: "2xs" } }), lg: el({ control: { [ed.variable]: "sizes.5" }, label: { fontSize: "lg" }, icon: { fontSize: "2xs" } }) }, defaultProps: { size: "md", colorScheme: "blue" } });
  function eb(e10) {
    let t10 = (function(e11, t11 = "-") {
      return e11.replace(/\s+/g, t11);
    })(e10.toString());
    return t10.includes("\\.") ? e10 : Number.isInteger(parseFloat(e10.toString())) ? e10 : t10.replace(".", "\\.");
  }
  function ey(e10, t10) {
    var n2, r2;
    let i2 = (function(e11, t11 = "") {
      return `--${(function(e12, t12 = "") {
        return [t12, eb(e12)].filter(Boolean).join("-");
      })(e11, t11)}`;
    })(e10, t10?.prefix);
    return { variable: i2, reference: (n2 = "string" == typeof (r2 = t10?.fallback) ? r2 : r2?.reference, `var(${eb(i2)}${n2 ? `, ${n2}` : ""})`) };
  }
  e.s(["f", 0, eh], 960560), e.s(["f", 0, ey], 118008);
  let eg = ey("close-button-size"), ev = ey("close-button-bg"), ex = (0, n.h)({ w: [eg.reference], h: [eg.reference], borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", _disabled: { opacity: 0.4, cursor: "not-allowed", boxShadow: "none" }, _hover: { [ev.variable]: "colors.blackAlpha.100", _dark: { [ev.variable]: "colors.whiteAlpha.100" } }, _active: { [ev.variable]: "colors.blackAlpha.200", _dark: { [ev.variable]: "colors.whiteAlpha.200" } }, _focusVisible: { boxShadow: "outline" }, bg: ev.reference }), ek = { lg: (0, n.h)({ [eg.variable]: "sizes.10", fontSize: "md" }), md: (0, n.h)({ [eg.variable]: "sizes.8", fontSize: "xs" }), sm: (0, n.h)({ [eg.variable]: "sizes.6", fontSize: "2xs" }) }, eS = (0, n.r)({ baseStyle: ex, sizes: ek, defaultProps: { size: "md" } });
  e.s(["f", 0, eS], 596070);
  let { variants: ew, defaultProps: eE } = B, eC = (0, n.h)({ fontFamily: "mono", fontSize: "sm", px: "0.2em", borderRadius: "sm", bg: I.bg.reference, color: I.color.reference, boxShadow: I.shadow.reference }), eT = (0, n.r)({ baseStyle: eC, variants: ew, defaultProps: eE });
  e.s(["f", 0, eT], 783281);
  let ej = (0, n.h)({ w: "100%", mx: "auto", maxW: "prose", px: "4" }), eL = (0, n.r)({ baseStyle: ej });
  e.s(["f", 0, eL], 993647);
  let eO = (0, n.h)({ opacity: 0.6, borderColor: "inherit" }), e_ = (0, n.h)({ borderStyle: "solid" }), eI = (0, n.h)({ borderStyle: "dashed" }), eN = (0, n.r)({ baseStyle: eO, variants: { solid: e_, dashed: eI }, defaultProps: { variant: "solid" } });
  e.s(["f", 0, eN], 346697);
  let { definePartsStyle: eA, defineMultiStyleConfig: eP } = (0, n.e)(t.P.keys), eD = (0, r.T)("drawer-bg"), eB = (0, r.T)("drawer-box-shadow");
  function eM(e10) {
    return "full" === e10 ? eA({ dialog: { maxW: "100vw", h: "100vh" } }) : eA({ dialog: { maxW: e10 } });
  }
  let ez = (0, n.h)({ bg: "blackAlpha.600", zIndex: "modal" }), eR = (0, n.h)({ display: "flex", zIndex: "modal", justifyContent: "center" }), e$ = (0, n.h)((e10) => {
    let { isFullHeight: t10 } = e10;
    return { ...t10 && { height: "100vh" }, zIndex: "modal", maxH: "100vh", color: "inherit", [eD.variable]: "colors.white", [eB.variable]: "shadows.lg", _dark: { [eD.variable]: "colors.gray.700", [eB.variable]: "shadows.dark-lg" }, bg: eD.reference, boxShadow: eB.reference };
  }), eK = (0, n.h)({ px: "6", py: "4", fontSize: "xl", fontWeight: "semibold" }), eH = (0, n.h)({ position: "absolute", top: "2", insetEnd: "3" }), eF = (0, n.h)({ px: "6", py: "2", flex: "1", overflow: "auto" }), eW = (0, n.h)({ px: "6", py: "4" }), eq = eP({ baseStyle: eA((e10) => ({ overlay: ez, dialogContainer: eR, dialog: g(e$, e10), header: eK, closeButton: eH, body: eF, footer: eW })), sizes: { xs: eM("xs"), sm: eM("md"), md: eM("lg"), lg: eM("2xl"), xl: eM("4xl"), full: eM("full") }, defaultProps: { size: "xs" } });
  e.s(["f", 0, eq], 725304);
  let { definePartsStyle: eY, defineMultiStyleConfig: eU } = (0, n.e)(t.w.keys), eG = eU({ baseStyle: eY({ preview: (0, n.h)({ borderRadius: "md", py: "1", transitionProperty: "common", transitionDuration: "normal" }), input: (0, n.h)({ borderRadius: "md", py: "1", transitionProperty: "common", transitionDuration: "normal", width: "full", _focusVisible: { boxShadow: "outline" }, _placeholder: { opacity: 0.6 } }), textarea: (0, n.h)({ borderRadius: "md", py: "1", transitionProperty: "common", transitionDuration: "normal", width: "full", _focusVisible: { boxShadow: "outline" }, _placeholder: { opacity: 0.6 } }) }) });
  e.s(["f", 0, eG], 43049);
  let { definePartsStyle: eV, defineMultiStyleConfig: eX } = (0, n.e)(t.d.keys), eZ = (0, r.T)("form-control-color"), eJ = eX({ baseStyle: eV({ container: { width: "100%", position: "relative" }, requiredIndicator: (0, n.h)({ marginStart: "1", [eZ.variable]: "colors.red.500", _dark: { [eZ.variable]: "colors.red.300" }, color: eZ.reference }), helperText: (0, n.h)({ mt: "2", [eZ.variable]: "colors.gray.600", _dark: { [eZ.variable]: "colors.whiteAlpha.600" }, color: eZ.reference, lineHeight: "normal", fontSize: "sm" }) }) });
  e.s(["f", 0, eJ], 903271);
  let { definePartsStyle: eQ, defineMultiStyleConfig: e0 } = (0, n.e)(t.Z.keys), e1 = (0, r.T)("form-error-color"), e2 = e0({ baseStyle: eQ({ text: (0, n.h)({ [e1.variable]: "colors.red.500", _dark: { [e1.variable]: "colors.red.300" }, color: e1.reference, mt: "2", fontSize: "sm", lineHeight: "normal" }), icon: (0, n.h)({ marginEnd: "0.5em", [e1.variable]: "colors.red.500", _dark: { [e1.variable]: "colors.red.300" }, color: e1.reference }) }) });
  e.s(["f", 0, e2], 98848);
  let e5 = (0, n.h)({ fontSize: "md", marginEnd: "3", mb: "2", fontWeight: "medium", transitionProperty: "common", transitionDuration: "normal", opacity: 1, _disabled: { opacity: 0.4 } }), e3 = (0, n.r)({ baseStyle: e5 });
  e.s(["f", 0, e3], 321545);
  let e4 = (0, n.h)({ fontFamily: "heading", fontWeight: "bold" }), e8 = { "4xl": (0, n.h)({ fontSize: ["6xl", null, "7xl"], lineHeight: 1 }), "3xl": (0, n.h)({ fontSize: ["5xl", null, "6xl"], lineHeight: 1 }), "2xl": (0, n.h)({ fontSize: ["4xl", null, "5xl"], lineHeight: [1.2, null, 1] }), xl: (0, n.h)({ fontSize: ["3xl", null, "4xl"], lineHeight: [1.33, null, 1.2] }), lg: (0, n.h)({ fontSize: ["2xl", null, "3xl"], lineHeight: [1.33, null, 1.2] }), md: (0, n.h)({ fontSize: "xl", lineHeight: 1.2 }), sm: (0, n.h)({ fontSize: "md", lineHeight: 1.2 }), xs: (0, n.h)({ fontSize: "sm", lineHeight: 1.2 }) }, e6 = (0, n.r)({ baseStyle: e4, sizes: e8, defaultProps: { size: "xl" } });
  e.s(["f", 0, e6], 187126);
  let { definePartsStyle: e9, defineMultiStyleConfig: e7 } = (0, n.e)(t.K.keys), te = (0, r.T)("input-height"), tt = (0, r.T)("input-font-size"), tn = (0, r.T)("input-padding"), tr = (0, r.T)("input-border-radius"), ti = e9({ addon: { height: te.reference, fontSize: tt.reference, px: tn.reference, borderRadius: tr.reference }, field: { width: "100%", height: te.reference, fontSize: tt.reference, px: tn.reference, borderRadius: tr.reference, minWidth: 0, outline: 0, position: "relative", appearance: "none", transitionProperty: "common", transitionDuration: "normal", _disabled: { opacity: 0.4, cursor: "not-allowed" } } }), ta = { lg: (0, n.h)({ [tt.variable]: "fontSizes.lg", [tn.variable]: "space.4", [tr.variable]: "radii.md", [te.variable]: "sizes.12" }), md: (0, n.h)({ [tt.variable]: "fontSizes.md", [tn.variable]: "space.4", [tr.variable]: "radii.md", [te.variable]: "sizes.10" }), sm: (0, n.h)({ [tt.variable]: "fontSizes.sm", [tn.variable]: "space.3", [tr.variable]: "radii.sm", [te.variable]: "sizes.8" }), xs: (0, n.h)({ [tt.variable]: "fontSizes.xs", [tn.variable]: "space.2", [tr.variable]: "radii.sm", [te.variable]: "sizes.6" }) };
  function to(e10) {
    let { focusBorderColor: t10, errorBorderColor: n2 } = e10;
    return { focusBorderColor: t10 || K("blue.500", "blue.300")(e10), errorBorderColor: n2 || K("red.500", "red.300")(e10) };
  }
  let ts = e7({ baseStyle: ti, sizes: { lg: e9({ field: ta.lg, group: ta.lg }), md: e9({ field: ta.md, group: ta.md }), sm: e9({ field: ta.sm, group: ta.sm }), xs: e9({ field: ta.xs, group: ta.xs }) }, variants: { outline: e9((e10) => {
    let { theme: t10 } = e10, { focusBorderColor: n2, errorBorderColor: r2 } = to(e10);
    return { field: { border: "1px solid", borderColor: "inherit", bg: "inherit", _hover: { borderColor: K("gray.300", "whiteAlpha.400")(e10) }, _readOnly: { boxShadow: "none !important", userSelect: "all" }, _invalid: { borderColor: a(t10, r2), boxShadow: `0 0 0 1px ${a(t10, r2)}` }, _focusVisible: { zIndex: 1, borderColor: a(t10, n2), boxShadow: `0 0 0 1px ${a(t10, n2)}` } }, addon: { border: "1px solid", borderColor: K("inherit", "whiteAlpha.50")(e10), bg: K("gray.100", "whiteAlpha.300")(e10) } };
  }), filled: e9((e10) => {
    let { theme: t10 } = e10, { focusBorderColor: n2, errorBorderColor: r2 } = to(e10);
    return { field: { border: "2px solid", borderColor: "transparent", bg: K("gray.100", "whiteAlpha.50")(e10), _hover: { bg: K("gray.200", "whiteAlpha.100")(e10) }, _readOnly: { boxShadow: "none !important", userSelect: "all" }, _invalid: { borderColor: a(t10, r2) }, _focusVisible: { bg: "transparent", borderColor: a(t10, n2) } }, addon: { border: "2px solid", borderColor: "transparent", bg: K("gray.100", "whiteAlpha.50")(e10) } };
  }), flushed: e9((e10) => {
    let { theme: t10 } = e10, { focusBorderColor: n2, errorBorderColor: r2 } = to(e10);
    return { field: { borderBottom: "1px solid", borderColor: "inherit", borderRadius: "0", px: "0", bg: "transparent", _readOnly: { boxShadow: "none !important", userSelect: "all" }, _invalid: { borderColor: a(t10, r2), boxShadow: `0px 1px 0px 0px ${a(t10, r2)}` }, _focusVisible: { borderColor: a(t10, n2), boxShadow: `0px 1px 0px 0px ${a(t10, n2)}` } }, addon: { borderBottom: "2px solid", borderColor: "inherit", borderRadius: "0", px: "0", bg: "transparent" } };
  }), unstyled: e9({ field: { bg: "transparent", px: "0", height: "auto" }, addon: { bg: "transparent", px: "0", height: "auto" } }) }, defaultProps: { size: "md", variant: "outline" } });
  e.s(["f", 0, ts], 723588);
  let tl = (0, r.T)("kbd-bg"), tc = (0, n.h)({ [tl.variable]: "colors.gray.100", _dark: { [tl.variable]: "colors.whiteAlpha.100" }, bg: tl.reference, borderRadius: "md", borderWidth: "1px", borderBottomWidth: "3px", fontSize: "0.8em", fontWeight: "bold", lineHeight: "normal", px: "0.4em", whiteSpace: "nowrap" }), td = (0, n.r)({ baseStyle: tc });
  e.s(["f", 0, td], 724614);
  let tf = (0, n.h)({ transitionProperty: "common", transitionDuration: "fast", transitionTimingFunction: "ease-out", cursor: "pointer", textDecoration: "none", outline: "none", color: "inherit", _hover: { textDecoration: "underline" }, _focusVisible: { boxShadow: "outline" } }), tu = (0, n.r)({ baseStyle: tf });
  e.s(["f", 0, tu], 986335);
  let { defineMultiStyleConfig: tp, definePartsStyle: tm } = (0, n.e)(t.E.keys), th = tp({ baseStyle: tm({ icon: (0, n.h)({ marginEnd: "2", display: "inline", verticalAlign: "text-bottom" }) }) });
  e.s(["f", 0, th], 468378);
  let { defineMultiStyleConfig: tb, definePartsStyle: ty } = (0, n.e)(t.Q.keys), tg = (0, r.T)("menu-bg"), tv = (0, r.T)("menu-shadow"), tx = (0, n.h)({ [tg.variable]: "#fff", [tv.variable]: "shadows.sm", _dark: { [tg.variable]: "colors.gray.700", [tv.variable]: "shadows.dark-lg" }, color: "inherit", minW: "3xs", py: "2", zIndex: "dropdown", borderRadius: "md", borderWidth: "1px", bg: tg.reference, boxShadow: tv.reference }), tk = (0, n.h)({ py: "1.5", px: "3", transitionProperty: "background", transitionDuration: "ultra-fast", transitionTimingFunction: "ease-in", _focus: { [tg.variable]: "colors.gray.100", _dark: { [tg.variable]: "colors.whiteAlpha.100" } }, _active: { [tg.variable]: "colors.gray.200", _dark: { [tg.variable]: "colors.whiteAlpha.200" } }, _expanded: { [tg.variable]: "colors.gray.100", _dark: { [tg.variable]: "colors.whiteAlpha.100" } }, _disabled: { opacity: 0.4, cursor: "not-allowed" }, bg: tg.reference }), tS = (0, n.h)({ mx: 4, my: 2, fontWeight: "semibold", fontSize: "sm" }), tw = (0, n.h)({ display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }), tE = (0, n.h)({ opacity: 0.6 }), tC = (0, n.h)({ border: 0, borderBottom: "1px solid", borderColor: "inherit", my: "2", opacity: 0.6 }), tT = tb({ baseStyle: ty({ button: (0, n.h)({ transitionProperty: "common", transitionDuration: "normal" }), list: tx, item: tk, groupTitle: tS, icon: tw, command: tE, divider: tC }) });
  e.s(["f", 0, tT], 319108);
  let { defineMultiStyleConfig: tj, definePartsStyle: tL } = (0, n.e)(t.b.keys), tO = (0, r.T)("modal-bg"), t_ = (0, r.T)("modal-shadow"), tI = (0, n.h)({ bg: "blackAlpha.600", zIndex: "modal" }), tN = (0, n.h)((e10) => {
    let { isCentered: t10, scrollBehavior: n2 } = e10;
    return { display: "flex", zIndex: "modal", justifyContent: "center", alignItems: t10 ? "center" : "flex-start", overflow: "inside" === n2 ? "hidden" : "auto", overscrollBehaviorY: "none" };
  }), tA = (0, n.h)((e10) => {
    let { isCentered: t10, scrollBehavior: n2 } = e10;
    return { borderRadius: "md", color: "inherit", my: t10 ? "auto" : "16", mx: t10 ? "auto" : void 0, zIndex: "modal", maxH: "inside" === n2 ? "calc(100% - 7.5rem)" : void 0, [tO.variable]: "colors.white", [t_.variable]: "shadows.lg", _dark: { [tO.variable]: "colors.gray.700", [t_.variable]: "shadows.dark-lg" }, bg: tO.reference, boxShadow: t_.reference };
  }), tP = (0, n.h)({ px: "6", py: "4", fontSize: "xl", fontWeight: "semibold" }), tD = (0, n.h)({ position: "absolute", top: "2", insetEnd: "3" }), tB = (0, n.h)((e10) => {
    let { scrollBehavior: t10 } = e10;
    return { px: "6", py: "2", flex: "1", overflow: "inside" === t10 ? "auto" : void 0 };
  }), tM = (0, n.h)({ px: "6", py: "4" });
  function tz(e10) {
    return "full" === e10 ? tL({ dialog: { maxW: "100vw", minH: "$100vh", my: "0", borderRadius: "0" } }) : tL({ dialog: { maxW: e10 } });
  }
  let tR = tj({ baseStyle: tL((e10) => ({ overlay: tI, dialogContainer: g(tN, e10), dialog: g(tA, e10), header: tP, closeButton: tD, body: g(tB, e10), footer: tM })), sizes: { xs: tz("xs"), sm: tz("sm"), md: tz("md"), lg: tz("lg"), xl: tz("xl"), "2xl": tz("2xl"), "3xl": tz("3xl"), "4xl": tz("4xl"), "5xl": tz("5xl"), "6xl": tz("6xl"), full: tz("full") }, defaultProps: { size: "md" } });
  e.s(["f", 0, tR], 20330);
  var t$ = e.i(95201);
  function tK(e10) {
    return (0, t$.C)(e10) && e10.reference ? e10.reference : String(e10);
  }
  let tH = (e10, ...t10) => t10.map(tK).join(` ${e10} `).replace(/calc/g, ""), tF = (...e10) => `calc(${tH("+", ...e10)})`, tW = (...e10) => `calc(${tH("-", ...e10)})`, tq = (...e10) => `calc(${tH("*", ...e10)})`, tY = (...e10) => `calc(${tH("/", ...e10)})`, tU = (e10) => {
    let t10 = tK(e10);
    return null == t10 || Number.isNaN(parseFloat(t10)) ? tq(t10, -1) : String(t10).startsWith("-") ? String(t10).slice(1) : `-${t10}`;
  }, tG = Object.assign((e10) => ({ add: (...t10) => tG(tF(e10, ...t10)), subtract: (...t10) => tG(tW(e10, ...t10)), multiply: (...t10) => tG(tq(e10, ...t10)), divide: (...t10) => tG(tY(e10, ...t10)), negate: () => tG(tU(e10)), toString: () => e10.toString() }), { add: tF, subtract: tW, multiply: tq, divide: tY, negate: tU });
  e.s(["f", 0, tG], 771984);
  let tV = { letterSpacings: { tighter: "-0.05em", tight: "-0.025em", normal: "0", wide: "0.025em", wider: "0.05em", widest: "0.1em" }, lineHeights: { normal: "normal", none: 1, shorter: 1.25, short: 1.375, base: 1.5, tall: 1.625, taller: "2", 3: ".75rem", 4: "1rem", 5: "1.25rem", 6: "1.5rem", 7: "1.75rem", 8: "2rem", 9: "2.25rem", 10: "2.5rem" }, fontWeights: { hairline: 100, thin: 200, light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 }, fonts: { heading: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"', body: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"', mono: 'SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace' }, fontSizes: { "3xs": "0.45rem", "2xs": "0.625rem", xs: "0.75rem", sm: "0.875rem", md: "1rem", lg: "1.125rem", xl: "1.25rem", "2xl": "1.5rem", "3xl": "1.875rem", "4xl": "2.25rem", "5xl": "3rem", "6xl": "3.75rem", "7xl": "4.5rem", "8xl": "6rem", "9xl": "8rem" } };
  e.s(["f", 0, tV], 225906);
  let { defineMultiStyleConfig: tX, definePartsStyle: tZ } = (0, n.e)(t.X.keys), tJ = ey("number-input-stepper-width"), tQ = ey("number-input-input-padding"), t0 = tG(tJ).add("0.5rem").toString(), t1 = ey("number-input-bg"), t2 = ey("number-input-color"), t5 = ey("number-input-border-color"), t3 = (0, n.h)({ [tJ.variable]: "sizes.6", [tQ.variable]: t0 }), t4 = (0, n.h)((e10) => g(ts.baseStyle, e10)?.field ?? {}), t8 = (0, n.h)({ width: tJ.reference }), t6 = (0, n.h)({ borderStart: "1px solid", borderStartColor: t5.reference, color: t2.reference, bg: t1.reference, [t2.variable]: "colors.chakra-body-text", [t5.variable]: "colors.chakra-border-color", _dark: { [t2.variable]: "colors.whiteAlpha.800", [t5.variable]: "colors.whiteAlpha.300" }, _active: { [t1.variable]: "colors.gray.200", _dark: { [t1.variable]: "colors.whiteAlpha.300" } }, _disabled: { opacity: 0.4, cursor: "not-allowed" } });
  function t9(e10) {
    let t10 = ts.sizes?.[e10], n2 = { lg: "md", md: "md", sm: "sm", xs: "sm" }, r2 = t10.field?.fontSize ?? "md", i2 = tV.fontSizes[r2];
    return tZ({ field: { ...t10.field, paddingInlineEnd: tQ.reference, verticalAlign: "top" }, stepper: { fontSize: tG(i2).multiply(0.75).toString(), _first: { borderTopEndRadius: n2[e10] }, _last: { borderBottomEndRadius: n2[e10], mt: "-1px", borderTopWidth: 1 } } });
  }
  let t7 = tX({ baseStyle: tZ((e10) => ({ root: t3, field: g(t4, e10) ?? {}, stepperGroup: t8, stepper: t6 })), sizes: { xs: t9("xs"), sm: t9("sm"), md: t9("md"), lg: t9("lg") }, variants: ts.variants, defaultProps: ts.defaultProps });
  e.s(["f", 0, t7], 737526);
  let ne = (0, n.h)({ ...ts.baseStyle?.field, textAlign: "center" }), nt = { lg: (0, n.h)({ fontSize: "lg", w: 12, h: 12, borderRadius: "md" }), md: (0, n.h)({ fontSize: "md", w: 10, h: 10, borderRadius: "md" }), sm: (0, n.h)({ fontSize: "sm", w: 8, h: 8, borderRadius: "sm" }), xs: (0, n.h)({ fontSize: "xs", w: 6, h: 6, borderRadius: "sm" }) }, nn = { outline: (0, n.h)((e10) => g(ts.variants?.outline, e10)?.field ?? {}), flushed: (0, n.h)((e10) => g(ts.variants?.flushed, e10)?.field ?? {}), filled: (0, n.h)((e10) => g(ts.variants?.filled, e10)?.field ?? {}), unstyled: ts.variants?.unstyled.field ?? {} }, nr = (0, n.r)({ baseStyle: ne, sizes: nt, variants: nn, defaultProps: ts.defaultProps });
  e.s(["f", 0, nr], 186135);
  let { defineMultiStyleConfig: ni, definePartsStyle: na } = (0, n.e)(t.m.keys), no = ey("popper-bg"), ns = ey("popper-arrow-bg"), nl = ey("popper-arrow-shadow-color"), nc = ni({ baseStyle: na({ popper: (0, n.h)({ zIndex: "popover" }), content: (0, n.h)({ [no.variable]: "colors.white", bg: no.reference, [ns.variable]: no.reference, [nl.variable]: "colors.gray.200", _dark: { [no.variable]: "colors.gray.700", [nl.variable]: "colors.whiteAlpha.300" }, width: "xs", border: "1px solid", borderColor: "inherit", borderRadius: "md", boxShadow: "sm", zIndex: "inherit", _focusVisible: { outline: 0, boxShadow: "outline" } }), header: (0, n.h)({ px: 3, py: 2, borderBottomWidth: "1px" }), body: (0, n.h)({ px: 3, py: 2 }), footer: (0, n.h)({ px: 3, py: 2, borderTopWidth: "1px" }), closeButton: (0, n.h)({ position: "absolute", borderRadius: "md", top: 1, insetEnd: 2, padding: 2 }) }) });
  e.s(["f", 0, nc], 987183);
  let { defineMultiStyleConfig: nd, definePartsStyle: nf } = (0, n.e)(t.r.keys), nu = (0, n.h)((e10) => {
    let { colorScheme: t10, theme: n2, isIndeterminate: r2, hasStripe: i2 } = e10, o2 = K(l(), l("1rem", "rgba(0,0,0,0.1)"))(e10), s2 = K(`${t10}.500`, `${t10}.200`)(e10), c2 = `linear-gradient(
    to right,
    transparent 0%,
    ${a(n2, s2)} 50%,
    transparent 100%
  )`;
    return { ...!r2 && i2 && o2, ...r2 ? { bgImage: c2 } : { bgColor: s2 } };
  }), np = (0, n.h)({ lineHeight: "1", fontSize: "0.25em", fontWeight: "bold", color: "white" }), nm = (0, n.h)((e10) => ({ bg: K("gray.100", "whiteAlpha.300")(e10) })), nh = (0, n.h)((e10) => ({ transitionProperty: "common", transitionDuration: "slow", ...nu(e10) })), nb = nf((e10) => ({ label: np, filledTrack: nh(e10), track: nm(e10) })), ny = nd({ sizes: { xs: nf({ track: { h: "1" } }), sm: nf({ track: { h: "2" } }), md: nf({ track: { h: "3" } }), lg: nf({ track: { h: "4" } }) }, baseStyle: nb, defaultProps: { size: "md", colorScheme: "blue" } });
  e.s(["f", 0, ny], 998622);
  let { defineMultiStyleConfig: ng, definePartsStyle: nv } = (0, n.e)(t.z.keys), nx = (0, n.h)((e10) => {
    let t10 = g(eh.baseStyle, e10)?.control;
    return { ...t10, borderRadius: "full", _checked: { ...t10?._checked, _before: { content: '""', display: "inline-block", pos: "relative", w: "50%", h: "50%", borderRadius: "50%", bg: "currentColor" } } };
  }), nk = ng({ baseStyle: nv((e10) => ({ label: eh.baseStyle?.(e10).label, container: eh.baseStyle?.(e10).container, control: nx(e10) })), sizes: { md: nv({ control: { w: "4", h: "4" }, label: { fontSize: "md" } }), lg: nv({ control: { w: "5", h: "5" }, label: { fontSize: "lg" } }), sm: nv({ control: { width: "3", height: "3" }, label: { fontSize: "sm" } }) }, defaultProps: { size: "md", colorScheme: "blue" } });
  e.s(["f", 0, nk], 973696);
  let { defineMultiStyleConfig: nS, definePartsStyle: nw } = (0, n.e)(t.H.keys), nE = (0, r.T)("select-bg"), nC = nw({ field: (0, n.h)({ ...ts.baseStyle?.field, appearance: "none", paddingBottom: "1px", lineHeight: "normal", bg: nE.reference, [nE.variable]: "colors.white", _dark: { [nE.variable]: "colors.gray.700" }, "> option, > optgroup": { bg: nE.reference } }), icon: (0, n.h)({ width: "6", height: "100%", insetEnd: "2", position: "relative", color: "currentColor", fontSize: "xl", _disabled: { opacity: 0.5 } }) }), nT = (0, n.h)({ paddingInlineEnd: "8" }), nj = nS({ baseStyle: nC, sizes: { lg: { ...ts.sizes?.lg, field: { ...ts.sizes?.lg.field, ...nT } }, md: { ...ts.sizes?.md, field: { ...ts.sizes?.md.field, ...nT } }, sm: { ...ts.sizes?.sm, field: { ...ts.sizes?.sm.field, ...nT } }, xs: { ...ts.sizes?.xs, field: { ...ts.sizes?.xs.field, ...nT }, icon: { insetEnd: "1" } } }, variants: ts.variants, defaultProps: ts.defaultProps });
  e.s(["f", 0, nj], 603867);
  let nL = (0, r.T)("skeleton-start-color"), nO = (0, r.T)("skeleton-end-color"), n_ = (0, n.h)({ [nL.variable]: "colors.gray.100", [nO.variable]: "colors.gray.400", _dark: { [nL.variable]: "colors.gray.800", [nO.variable]: "colors.gray.600" }, background: nL.reference, borderColor: nO.reference, opacity: 0.7, borderRadius: "sm" }), nI = (0, n.r)({ baseStyle: n_ });
  e.s(["f", 0, nI], 637219);
  let nN = (0, r.T)("skip-link-bg"), nA = (0, n.h)({ borderRadius: "md", fontWeight: "semibold", _focusVisible: { boxShadow: "outline", padding: "4", position: "fixed", top: "6", insetStart: "6", [nN.variable]: "colors.white", _dark: { [nN.variable]: "colors.gray.700" }, bg: nN.reference } }), nP = (0, n.r)({ baseStyle: nA });
  e.s(["f", 0, nP], 743307);
}, 867289, (e) => {
  "use strict";
  var t = e.i(100744), n = e.i(514222), r = e.i(24546), i = e.i(83319), a = e.i(732734), o = e.i(173577), s = e.i(747055), l = e.i(960560), c = e.i(596070), d = e.i(783281), f = e.i(993647), u = e.i(346697), p = e.i(725304), m = e.i(43049), h = e.i(903271), b = e.i(98848), y = e.i(321545), g = e.i(187126), v = e.i(723588), x = e.i(724614), k = e.i(986335), S = e.i(468378), w = e.i(319108), E = e.i(20330), C = e.i(737526), T = e.i(186135), j = e.i(987183), L = e.i(998622), O = e.i(973696), _ = e.i(603867), I = e.i(637219), N = e.i(743307), A = e.i(155562), P = e.i(616726), D = e.i(66539), B = e.i(543971), M = e.i(534334);
  let { defineMultiStyleConfig: z, definePartsStyle: R } = (0, P.e)(A.B.keys), $ = (0, D.T)("slider-thumb-size"), K = (0, D.T)("slider-track-size"), H = (0, D.T)("slider-bg"), F = (0, P.h)((e10) => {
    let { orientation: t2 } = e10;
    return { display: "inline-block", position: "relative", cursor: "pointer", _disabled: { opacity: 0.6, cursor: "default", pointerEvents: "none" }, ...(0, M.V)({ orientation: t2, vertical: { h: "100%", px: (0, B.f)($.reference).divide(2).toString() }, horizontal: { w: "100%", py: (0, B.f)($.reference).divide(2).toString() } }) };
  }), W = (0, P.h)((e10) => ({ ...(0, M.V)({ orientation: e10.orientation, horizontal: { h: K.reference }, vertical: { w: K.reference } }), overflow: "hidden", borderRadius: "sm", [H.variable]: "colors.gray.200", _dark: { [H.variable]: "colors.whiteAlpha.200" }, _disabled: { [H.variable]: "colors.gray.300", _dark: { [H.variable]: "colors.whiteAlpha.300" } }, bg: H.reference })), q = (0, P.h)((e10) => {
    let { orientation: t2 } = e10;
    return { ...(0, M.V)({ orientation: t2, vertical: { left: "50%" }, horizontal: { top: "50%" } }), w: $.reference, h: $.reference, display: "flex", alignItems: "center", justifyContent: "center", position: "absolute", outline: 0, zIndex: 1, borderRadius: "full", bg: "white", boxShadow: "base", border: "1px solid", borderColor: "transparent", transitionProperty: "transform", transitionDuration: "normal", _focusVisible: { boxShadow: "outline" }, _active: { "--slider-thumb-scale": "1.15" }, _disabled: { bg: "gray.300" } };
  }), Y = (0, P.h)((e10) => {
    let { colorScheme: t2 } = e10;
    return { width: "inherit", height: "inherit", [H.variable]: `colors.${t2}.500`, _dark: { [H.variable]: `colors.${t2}.200` }, bg: H.reference };
  }), U = z({ baseStyle: R((e10) => ({ container: F(e10), track: W(e10), thumb: q(e10), filledTrack: Y(e10) })), sizes: { lg: R({ container: { [$.variable]: "sizes.4", [K.variable]: "sizes.1" } }), md: R({ container: { [$.variable]: "sizes.3.5", [K.variable]: "sizes.1" } }), sm: R({ container: { [$.variable]: "sizes.2.5", [K.variable]: "sizes.0.5" } }) }, defaultProps: { size: "md", colorScheme: "blue" } });
  var G = e.i(118008);
  let V = (0, G.f)("spinner-size"), X = (0, P.h)({ width: [V.reference], height: [V.reference] }), Z = { xs: (0, P.h)({ [V.variable]: "sizes.3" }), sm: (0, P.h)({ [V.variable]: "sizes.4" }), md: (0, P.h)({ [V.variable]: "sizes.6" }), lg: (0, P.h)({ [V.variable]: "sizes.8" }), xl: (0, P.h)({ [V.variable]: "sizes.12" }) }, J = (0, P.r)({ baseStyle: X, sizes: Z, defaultProps: { size: "md" } }), { defineMultiStyleConfig: Q, definePartsStyle: ee } = (0, P.e)(A.D.keys), et = Q({ baseStyle: ee({ container: {}, label: (0, P.h)({ fontWeight: "medium" }), helpText: (0, P.h)({ opacity: 0.8, marginBottom: "2" }), number: (0, P.h)({ verticalAlign: "baseline", fontWeight: "semibold" }), icon: (0, P.h)({ marginEnd: 1, w: "3.5", h: "3.5", verticalAlign: "middle" }) }), sizes: { md: ee({ label: { fontSize: "sm" }, helpText: { fontSize: "sm" }, number: { fontSize: "2xl" } }) }, defaultProps: { size: "md" } }), { defineMultiStyleConfig: en, definePartsStyle: er } = (0, P.e)(["stepper", "step", "title", "description", "indicator", "separator", "icon", "number"]), ei = (0, D.T)("stepper-indicator-size"), ea = (0, D.T)("stepper-icon-size"), eo = (0, D.T)("stepper-title-font-size"), es = (0, D.T)("stepper-description-font-size"), el = (0, D.T)("stepper-accent-color"), ec = en({ baseStyle: er(({ colorScheme: e10 }) => ({ stepper: { display: "flex", justifyContent: "space-between", gap: "4", "&[data-orientation=vertical]": { flexDirection: "column", alignItems: "flex-start" }, "&[data-orientation=horizontal]": { flexDirection: "row", alignItems: "center" }, [el.variable]: `colors.${e10}.500`, _dark: { [el.variable]: `colors.${e10}.200` } }, title: { fontSize: eo.reference, fontWeight: "medium" }, description: { fontSize: es.reference, color: "chakra-subtle-text" }, number: { fontSize: eo.reference }, step: { flexShrink: 0, position: "relative", display: "flex", gap: "2", "&[data-orientation=horizontal]": { alignItems: "center" }, flex: "1", "&:last-of-type:not([data-stretch])": { flex: "initial" } }, icon: { flexShrink: 0, width: ea.reference, height: ea.reference }, indicator: { flexShrink: 0, borderRadius: "full", width: ei.reference, height: ei.reference, display: "flex", justifyContent: "center", alignItems: "center", "&[data-status=active]": { borderWidth: "2px", borderColor: el.reference }, "&[data-status=complete]": { bg: el.reference, color: "chakra-inverse-text" }, "&[data-status=incomplete]": { borderWidth: "2px" } }, separator: { bg: "chakra-border-color", flex: "1", "&[data-status=complete]": { bg: el.reference }, "&[data-orientation=horizontal]": { width: "100%", height: "2px", marginStart: "2" }, "&[data-orientation=vertical]": { width: "2px", position: "absolute", height: "100%", maxHeight: `calc(100% - ${ei.reference} - 8px)`, top: `calc(${ei.reference} + 4px)`, insetStart: `calc(${ei.reference} / 2 - 1px)` } } })), sizes: { xs: er({ stepper: { [ei.variable]: "sizes.4", [ea.variable]: "sizes.3", [eo.variable]: "fontSizes.xs", [es.variable]: "fontSizes.xs" } }), sm: er({ stepper: { [ei.variable]: "sizes.6", [ea.variable]: "sizes.4", [eo.variable]: "fontSizes.sm", [es.variable]: "fontSizes.xs" } }), md: er({ stepper: { [ei.variable]: "sizes.8", [ea.variable]: "sizes.5", [eo.variable]: "fontSizes.md", [es.variable]: "fontSizes.sm" } }), lg: er({ stepper: { [ei.variable]: "sizes.10", [ea.variable]: "sizes.6", [eo.variable]: "fontSizes.lg", [es.variable]: "fontSizes.md" } }) }, defaultProps: { size: "md", colorScheme: "blue" } });
  var ed = e.i(771984);
  let { defineMultiStyleConfig: ef, definePartsStyle: eu } = (0, P.e)(A.J.keys), ep = (0, G.f)("switch-track-width"), em = (0, G.f)("switch-track-height"), eh = (0, G.f)("switch-track-diff"), eb = ed.f.subtract(ep, em), ey = (0, G.f)("switch-thumb-x"), eg = (0, G.f)("switch-bg"), ev = (0, P.h)((e10) => {
    let { colorScheme: t2 } = e10;
    return { borderRadius: "full", p: "0.5", width: [ep.reference], height: [em.reference], transitionProperty: "common", transitionDuration: "fast", [eg.variable]: "colors.gray.300", _dark: { [eg.variable]: "colors.whiteAlpha.400" }, _focusVisible: { boxShadow: "outline" }, _disabled: { opacity: 0.4, cursor: "not-allowed" }, _checked: { [eg.variable]: `colors.${t2}.500`, _dark: { [eg.variable]: `colors.${t2}.200` } }, bg: eg.reference };
  }), ex = (0, P.h)({ bg: "white", transitionProperty: "transform", transitionDuration: "normal", borderRadius: "inherit", width: [em.reference], height: [em.reference], _checked: { transform: `translateX(${ey.reference})` } }), ek = ef({ baseStyle: eu((e10) => ({ container: { [eh.variable]: eb, [ey.variable]: eh.reference, _rtl: { [ey.variable]: (0, ed.f)(eh).negate().toString() } }, track: ev(e10), thumb: ex })), sizes: { sm: eu({ container: { [ep.variable]: "1.375rem", [em.variable]: "sizes.3" } }), md: eu({ container: { [ep.variable]: "1.875rem", [em.variable]: "sizes.4" } }), lg: eu({ container: { [ep.variable]: "2.875rem", [em.variable]: "sizes.6" } }) }, defaultProps: { size: "md", colorScheme: "blue" } }), { defineMultiStyleConfig: eS, definePartsStyle: ew } = (0, P.e)(A.q.keys), eE = ew({ table: { fontVariantNumeric: "lining-nums tabular-nums", borderCollapse: "collapse", width: "full" }, th: { fontFamily: "heading", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "wider", textAlign: "start" }, td: { textAlign: "start" }, caption: { mt: 4, fontFamily: "heading", textAlign: "center", fontWeight: "medium" } }), eC = (0, P.h)({ "&[data-is-numeric=true]": { textAlign: "end" } }), eT = eS({ baseStyle: eE, variants: { simple: ew((e10) => {
    let { colorScheme: t2 } = e10;
    return { th: { color: (0, M.c)("gray.600", "gray.400")(e10), borderBottom: "1px", borderColor: (0, M.c)(`${t2}.100`, `${t2}.700`)(e10), ...eC }, td: { borderBottom: "1px", borderColor: (0, M.c)(`${t2}.100`, `${t2}.700`)(e10), ...eC }, caption: { color: (0, M.c)("gray.600", "gray.100")(e10) }, tfoot: { tr: { "&:last-of-type": { th: { borderBottomWidth: 0 } } } } };
  }), striped: ew((e10) => {
    let { colorScheme: t2 } = e10;
    return { th: { color: (0, M.c)("gray.600", "gray.400")(e10), borderBottom: "1px", borderColor: (0, M.c)(`${t2}.100`, `${t2}.700`)(e10), ...eC }, td: { borderBottom: "1px", borderColor: (0, M.c)(`${t2}.100`, `${t2}.700`)(e10), ...eC }, caption: { color: (0, M.c)("gray.600", "gray.100")(e10) }, tbody: { tr: { "&:nth-of-type(odd)": { "th, td": { borderBottomWidth: "1px", borderColor: (0, M.c)(`${t2}.100`, `${t2}.700`)(e10) }, td: { background: (0, M.c)(`${t2}.100`, `${t2}.700`)(e10) } } } }, tfoot: { tr: { "&:last-of-type": { th: { borderBottomWidth: 0 } } } } };
  }), unstyled: (0, P.h)({}) }, sizes: { sm: ew({ th: { px: "4", py: "1", lineHeight: "4", fontSize: "xs" }, td: { px: "4", py: "2", fontSize: "sm", lineHeight: "4" }, caption: { px: "4", py: "2", fontSize: "xs" } }), md: ew({ th: { px: "6", py: "3", lineHeight: "4", fontSize: "xs" }, td: { px: "6", py: "4", lineHeight: "5" }, caption: { px: "6", py: "2", fontSize: "sm" } }), lg: ew({ th: { px: "8", py: "4", lineHeight: "5", fontSize: "sm" }, td: { px: "8", py: "5", lineHeight: "6" }, caption: { px: "6", py: "2", fontSize: "md" } }) }, defaultProps: { variant: "simple", size: "md", colorScheme: "gray" } });
  var ej = e.i(481539);
  let eL = (0, D.T)("tabs-color"), eO = (0, D.T)("tabs-bg"), e_ = (0, D.T)("tabs-border-color"), { defineMultiStyleConfig: eI, definePartsStyle: eN } = (0, P.e)(A.t.keys), eA = (0, P.h)((e10) => {
    let { orientation: t2 } = e10;
    return { display: "vertical" === t2 ? "flex" : "block" };
  }), eP = (0, P.h)((e10) => {
    let { isFitted: t2 } = e10;
    return { flex: t2 ? 1 : void 0, transitionProperty: "common", transitionDuration: "normal", _focusVisible: { zIndex: 1, boxShadow: "outline" }, _disabled: { cursor: "not-allowed", opacity: 0.4 } };
  }), eD = (0, P.h)((e10) => {
    let { align: t2 = "start", orientation: n2 } = e10;
    return { justifyContent: { end: "flex-end", center: "center", start: "flex-start" }[t2], flexDirection: "vertical" === n2 ? "column" : "row" };
  }), eB = (0, P.h)({ p: 4 }), eM = eI({ baseStyle: eN((e10) => ({ root: eA(e10), tab: eP(e10), tablist: eD(e10), tabpanel: eB })), sizes: { sm: eN({ tab: { py: 1, px: 4, fontSize: "sm" } }), md: eN({ tab: { fontSize: "md", py: 2, px: 4 } }), lg: eN({ tab: { fontSize: "lg", py: 3, px: 4 } }) }, variants: { line: eN((e10) => {
    let { colorScheme: t2, orientation: n2 } = e10, r2 = "vertical" === n2, i2 = r2 ? "borderStart" : "borderBottom";
    return { tablist: { [i2]: "2px solid", borderColor: "inherit" }, tab: { [i2]: "2px solid", borderColor: "transparent", [r2 ? "marginStart" : "marginBottom"]: "-2px", _selected: { [eL.variable]: `colors.${t2}.600`, _dark: { [eL.variable]: `colors.${t2}.300` }, borderColor: "currentColor" }, _active: { [eO.variable]: "colors.gray.200", _dark: { [eO.variable]: "colors.whiteAlpha.300" } }, _disabled: { _active: { bg: "none" } }, color: eL.reference, bg: eO.reference } };
  }), enclosed: eN((e10) => {
    let { colorScheme: t2 } = e10;
    return { tab: { borderTopRadius: "md", border: "1px solid", borderColor: "transparent", mb: "-1px", [e_.variable]: "transparent", _selected: { [eL.variable]: `colors.${t2}.600`, [e_.variable]: "colors.white", _dark: { [eL.variable]: `colors.${t2}.300`, [e_.variable]: "colors.gray.800" }, borderColor: "inherit", borderBottomColor: e_.reference }, color: eL.reference }, tablist: { mb: "-1px", borderBottom: "1px solid", borderColor: "inherit" } };
  }), "enclosed-colored": eN((e10) => {
    let { colorScheme: t2 } = e10;
    return { tab: { border: "1px solid", borderColor: "inherit", [eO.variable]: "colors.gray.50", _dark: { [eO.variable]: "colors.whiteAlpha.50" }, mb: "-1px", _notLast: { marginEnd: "-1px" }, _selected: { [eO.variable]: "colors.white", [eL.variable]: `colors.${t2}.600`, _dark: { [eO.variable]: "colors.gray.800", [eL.variable]: `colors.${t2}.300` }, borderColor: "inherit", borderTopColor: "currentColor", borderBottomColor: "transparent" }, color: eL.reference, bg: eO.reference }, tablist: { mb: "-1px", borderBottom: "1px solid", borderColor: "inherit" } };
  }), "soft-rounded": eN((e10) => {
    let { colorScheme: t2, theme: n2 } = e10;
    return { tab: { borderRadius: "full", fontWeight: "semibold", color: "gray.600", _selected: { color: (0, ej.U)(n2, `${t2}.700`), bg: (0, ej.U)(n2, `${t2}.100`) } } };
  }), "solid-rounded": eN((e10) => {
    let { colorScheme: t2 } = e10;
    return { tab: { borderRadius: "full", fontWeight: "semibold", [eL.variable]: "colors.gray.600", _dark: { [eL.variable]: "inherit" }, _selected: { [eL.variable]: "colors.white", [eO.variable]: `colors.${t2}.600`, _dark: { [eL.variable]: "colors.gray.800", [eO.variable]: `colors.${t2}.300` } }, color: eL.reference, bg: eO.reference } };
  }), unstyled: eN({}) }, defaultProps: { size: "md", variant: "line", colorScheme: "blue" } }), { defineMultiStyleConfig: ez, definePartsStyle: eR } = (0, P.e)(A.i.keys), e$ = (0, D.T)("tag-bg"), eK = (0, D.T)("tag-color"), eH = (0, D.T)("tag-shadow"), eF = (0, D.T)("tag-min-height"), eW = (0, D.T)("tag-min-width"), eq = (0, D.T)("tag-font-size"), eY = (0, D.T)("tag-padding-inline"), eU = eR({ container: (0, P.h)({ fontWeight: "medium", lineHeight: 1.2, outline: 0, [eK.variable]: i.k.color.reference, [e$.variable]: i.k.bg.reference, [eH.variable]: i.k.shadow.reference, color: eK.reference, bg: e$.reference, boxShadow: eH.reference, borderRadius: "md", minH: eF.reference, minW: eW.reference, fontSize: eq.reference, px: eY.reference, _focusVisible: { [eH.variable]: "shadows.outline" } }), label: (0, P.h)({ lineHeight: 1.2, overflow: "visible" }), closeButton: (0, P.h)({ fontSize: "lg", w: "5", h: "5", transitionProperty: "common", transitionDuration: "normal", borderRadius: "full", marginStart: "1.5", marginEnd: "-1", opacity: 0.5, _disabled: { opacity: 0.4 }, _focusVisible: { boxShadow: "outline", bg: "rgba(0, 0, 0, 0.14)" }, _hover: { opacity: 0.8 }, _active: { opacity: 1 } }) }), eG = { sm: eR({ container: { [eF.variable]: "sizes.5", [eW.variable]: "sizes.5", [eq.variable]: "fontSizes.xs", [eY.variable]: "space.2" }, closeButton: { marginEnd: "-2px", marginStart: "0.35rem" } }), md: eR({ container: { [eF.variable]: "sizes.6", [eW.variable]: "sizes.6", [eq.variable]: "fontSizes.sm", [eY.variable]: "space.2" } }), lg: eR({ container: { [eF.variable]: "sizes.8", [eW.variable]: "sizes.8", [eq.variable]: "fontSizes.md", [eY.variable]: "space.3" } }) }, eV = ez({ variants: { subtle: eR((e10) => ({ container: i.J.variants?.subtle(e10) })), solid: eR((e10) => ({ container: i.J.variants?.solid(e10) })), outline: eR((e10) => ({ container: i.J.variants?.outline(e10) })) }, baseStyle: eU, sizes: eG, defaultProps: { size: "md", variant: "subtle", colorScheme: "gray" } }), eX = (0, P.h)({ ...v.f.baseStyle?.field, paddingY: "2", minHeight: "20", lineHeight: "short", verticalAlign: "top" }), eZ = { outline: (0, P.h)((e10) => v.f.variants?.outline(e10).field ?? {}), flushed: (0, P.h)((e10) => v.f.variants?.flushed(e10).field ?? {}), filled: (0, P.h)((e10) => v.f.variants?.filled(e10).field ?? {}), unstyled: v.f.variants?.unstyled.field ?? {} }, eJ = { xs: v.f.sizes?.xs.field ?? {}, sm: v.f.sizes?.sm.field ?? {}, md: v.f.sizes?.md.field ?? {}, lg: v.f.sizes?.lg.field ?? {} }, eQ = (0, P.r)({ baseStyle: eX, sizes: eJ, variants: eZ, defaultProps: { size: "md", variant: "outline" } }), e0 = (0, G.f)("tooltip-bg"), e1 = (0, G.f)("tooltip-fg"), e2 = (0, G.f)("popper-arrow-bg"), e5 = (0, P.h)({ bg: e0.reference, color: e1.reference, [e0.variable]: "colors.gray.700", [e1.variable]: "colors.whiteAlpha.900", _dark: { [e0.variable]: "colors.gray.300", [e1.variable]: "colors.gray.900" }, [e2.variable]: e0.reference, px: "2", py: "0.5", borderRadius: "sm", fontWeight: "medium", fontSize: "sm", boxShadow: "md", maxW: "xs", zIndex: "tooltip" }), e3 = (0, P.r)({ baseStyle: e5 }), e4 = { Accordion: t.f, Alert: n.f, Avatar: r.f, Badge: i.J, Breadcrumb: a.f, Button: o.f, Checkbox: l.f, CloseButton: c.f, Code: d.f, Container: f.f, Divider: u.f, Drawer: p.f, Editable: m.f, Form: h.f, FormError: b.f, FormLabel: y.f, Heading: g.f, Input: v.f, Kbd: x.f, Link: k.f, List: S.f, Menu: w.f, Modal: E.f, NumberInput: C.f, PinInput: T.f, Popover: j.f, Progress: L.f, Radio: O.f, Select: _.f, Skeleton: I.f, SkipLink: N.f, Slider: U, Spinner: J, Stat: et, Switch: ek, Table: eT, Tabs: eM, Tag: eV, Textarea: eQ, Tooltip: e3, Card: s.f, Stepper: ec };
  var e8 = e.i(835545), e6 = e.i(157611);
  let e9 = { breakpoints: { base: "0em", sm: "30em", md: "48em", lg: "62em", xl: "80em", "2xl": "96em" }, zIndices: { hide: -1, auto: "auto", base: 0, docked: 10, dropdown: 1e3, sticky: 1100, banner: 1200, overlay: 1300, modal: 1400, popover: 1500, skipLink: 1600, toast: 1700, tooltip: 1800 }, radii: { none: "0", sm: "0.125rem", base: "0.25rem", md: "0.375rem", lg: "0.5rem", xl: "0.75rem", "2xl": "1rem", "3xl": "1.5rem", full: "9999px" }, blur: { none: 0, sm: "4px", base: "8px", md: "12px", lg: "16px", xl: "24px", "2xl": "40px", "3xl": "64px" }, colors: { transparent: "transparent", current: "currentColor", black: "#000000", white: "#FFFFFF", whiteAlpha: { 50: "rgba(255, 255, 255, 0.04)", 100: "rgba(255, 255, 255, 0.06)", 200: "rgba(255, 255, 255, 0.08)", 300: "rgba(255, 255, 255, 0.16)", 400: "rgba(255, 255, 255, 0.24)", 500: "rgba(255, 255, 255, 0.36)", 600: "rgba(255, 255, 255, 0.48)", 700: "rgba(255, 255, 255, 0.64)", 800: "rgba(255, 255, 255, 0.80)", 900: "rgba(255, 255, 255, 0.92)" }, blackAlpha: { 50: "rgba(0, 0, 0, 0.04)", 100: "rgba(0, 0, 0, 0.06)", 200: "rgba(0, 0, 0, 0.08)", 300: "rgba(0, 0, 0, 0.16)", 400: "rgba(0, 0, 0, 0.24)", 500: "rgba(0, 0, 0, 0.36)", 600: "rgba(0, 0, 0, 0.48)", 700: "rgba(0, 0, 0, 0.64)", 800: "rgba(0, 0, 0, 0.80)", 900: "rgba(0, 0, 0, 0.92)" }, gray: { 50: "#F7FAFC", 100: "#EDF2F7", 200: "#E2E8F0", 300: "#CBD5E0", 400: "#A0AEC0", 500: "#718096", 600: "#4A5568", 700: "#2D3748", 800: "#1A202C", 900: "#171923" }, red: { 50: "#FFF5F5", 100: "#FED7D7", 200: "#FEB2B2", 300: "#FC8181", 400: "#F56565", 500: "#E53E3E", 600: "#C53030", 700: "#9B2C2C", 800: "#822727", 900: "#63171B" }, orange: { 50: "#FFFAF0", 100: "#FEEBC8", 200: "#FBD38D", 300: "#F6AD55", 400: "#ED8936", 500: "#DD6B20", 600: "#C05621", 700: "#9C4221", 800: "#7B341E", 900: "#652B19" }, yellow: { 50: "#FFFFF0", 100: "#FEFCBF", 200: "#FAF089", 300: "#F6E05E", 400: "#ECC94B", 500: "#D69E2E", 600: "#B7791F", 700: "#975A16", 800: "#744210", 900: "#5F370E" }, green: { 50: "#F0FFF4", 100: "#C6F6D5", 200: "#9AE6B4", 300: "#68D391", 400: "#48BB78", 500: "#38A169", 600: "#2F855A", 700: "#276749", 800: "#22543D", 900: "#1C4532" }, teal: { 50: "#E6FFFA", 100: "#B2F5EA", 200: "#81E6D9", 300: "#4FD1C5", 400: "#38B2AC", 500: "#319795", 600: "#2C7A7B", 700: "#285E61", 800: "#234E52", 900: "#1D4044" }, blue: { 50: "#ebf8ff", 100: "#bee3f8", 200: "#90cdf4", 300: "#63b3ed", 400: "#4299e1", 500: "#3182ce", 600: "#2b6cb0", 700: "#2c5282", 800: "#2a4365", 900: "#1A365D" }, cyan: { 50: "#EDFDFD", 100: "#C4F1F9", 200: "#9DECF9", 300: "#76E4F7", 400: "#0BC5EA", 500: "#00B5D8", 600: "#00A3C4", 700: "#0987A0", 800: "#086F83", 900: "#065666" }, purple: { 50: "#FAF5FF", 100: "#E9D8FD", 200: "#D6BCFA", 300: "#B794F4", 400: "#9F7AEA", 500: "#805AD5", 600: "#6B46C1", 700: "#553C9A", 800: "#44337A", 900: "#322659" }, pink: { 50: "#FFF5F7", 100: "#FED7E2", 200: "#FBB6CE", 300: "#F687B3", 400: "#ED64A6", 500: "#D53F8C", 600: "#B83280", 700: "#97266D", 800: "#702459", 900: "#521B41" } }, ...e.i(225906).f, sizes: e8.f, shadows: { xs: "0 0 0 1px rgba(0, 0, 0, 0.05)", sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", base: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)", md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)", lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)", xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)", outline: "0 0 0 3px rgba(66, 153, 225, 0.6)", inner: "inset 0 2px 4px 0 rgba(0,0,0,0.06)", none: "none", "dark-lg": "rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px 5px 10px, rgba(0, 0, 0, 0.4) 0px 15px 40px" }, space: e6.f, borders: { none: 0, "1px": "1px solid", "2px": "2px solid", "4px": "4px solid", "8px": "8px solid" }, transition: { property: { common: "background-color, border-color, color, fill, stroke, opacity, box-shadow, transform", colors: "background-color, border-color, color, fill, stroke", dimensions: "width, height", position: "left, right, top, bottom", background: "background-color, background-image, background-position" }, easing: { "ease-in": "cubic-bezier(0.4, 0, 1, 1)", "ease-out": "cubic-bezier(0, 0, 0.2, 1)", "ease-in-out": "cubic-bezier(0.4, 0, 0.2, 1)" }, duration: { "ultra-fast": "50ms", faster: "100ms", fast: "150ms", normal: "200ms", slow: "300ms", slower: "400ms", "ultra-slow": "500ms" } } }, e7 = { colors: { "chakra-body-text": { _light: "gray.800", _dark: "whiteAlpha.900" }, "chakra-body-bg": { _light: "white", _dark: "gray.800" }, "chakra-border-color": { _light: "gray.200", _dark: "whiteAlpha.300" }, "chakra-inverse-text": { _light: "white", _dark: "gray.800" }, "chakra-subtle-bg": { _light: "gray.100", _dark: "gray.700" }, "chakra-subtle-text": { _light: "gray.600", _dark: "gray.400" }, "chakra-placeholder-color": { _light: "gray.500", _dark: "whiteAlpha.400" } } }, te = { global: { body: { fontFamily: "body", color: "chakra-body-text", bg: "chakra-body-bg", transitionProperty: "background-color", transitionDuration: "normal", lineHeight: "base" }, "*::placeholder": { color: "chakra-placeholder-color" }, "*, *::before, &::after": { borderColor: "chakra-border-color" } } }, tt = { useSystemColorMode: false, initialColorMode: "light", cssVarPrefix: "chakra" }, tn = { semanticTokens: e7, direction: "ltr", ...e9, components: e4, styles: te, config: tt }, tr = { semanticTokens: e7, direction: "ltr", components: {}, ...e9, styles: te, config: tt };
  e.s(["K", 0, tr, "B", 0, tn], 867289);
}, 442959, (e) => {
  "use strict";
  var t = e.i(95201);
  let n = ["borders", "breakpoints", "colors", "components", "config", "direction", "fonts", "fontSizes", "fontWeights", "letterSpacings", "lineHeights", "radii", "shadows", "sizes", "space", "styles", "transition", "zIndices"];
  e.s(["f", 0, function(e2) {
    return !!(0, t.C)(e2) && n.every((t2) => Object.prototype.hasOwnProperty.call(e2, t2));
  }]);
}, 455902, (e) => {
  "use strict";
  e.s(["n", 0, function(...e2) {
    return function(...t) {
      e2.forEach((e3) => e3?.(...t));
    };
  }, "c", 0, function(...e2) {
    return function(t) {
      e2.some((e3) => (e3?.(t), t?.defaultPrevented));
    };
  }]);
}, 917554, 383092, (e) => {
  "use strict";
  var t = e.i(697991);
  function n(e2) {
    if (!(0, t.E)(e2) || (0, t.$)(e2) || (0, t.W)(e2)) return false;
    let { localName: n2 } = e2;
    if (["input", "select", "textarea", "button"].indexOf(n2) >= 0) return true;
    let r = { a: () => e2.hasAttribute("href"), audio: () => e2.hasAttribute("controls"), video: () => e2.hasAttribute("controls") };
    return n2 in r ? r[n2]() : !!(0, t.t)(e2) || e2.hasAttribute("tabindex");
  }
  e.s(["x", 0, n, "m", 0, function(e2) {
    let r;
    return !!e2 && (0, t.E)(e2) && n(e2) && !((r = e2).hasAttribute("tabindex") && -1 === r.tabIndex);
  }], 383092);
  e.s(["f", 0, function(e2) {
    let t2 = Array.from(e2.querySelectorAll("input:not(:disabled):not([disabled]),select:not(:disabled):not([disabled]),textarea:not(:disabled):not([disabled]),embed,iframe,object,a[href],area[href],button:not(:disabled):not([disabled]),[tabindex],audio[controls],video[controls],*[tabindex]:not([aria-disabled]),*[contenteditable]"));
    return t2.unshift(e2), t2.filter((e3) => n(e3) && e3.offsetWidth > 0 && e3.offsetHeight > 0);
  }], 917554);
}, 697991, (e) => {
  "use strict";
  e.s(["F", 0, function() {
    return !!globalThis?.document;
  }, "t", 0, function(e2) {
    let t = e2.getAttribute("contenteditable");
    return "false" !== t && null != t;
  }, "W", 0, function(e2) {
    return true == !!e2.getAttribute("disabled") || true == !!e2.getAttribute("aria-disabled");
  }, "E", 0, function(e2) {
    return null != e2 && "object" == typeof e2 && "nodeType" in e2 && e2.nodeType === Node.ELEMENT_NODE;
  }, "$", 0, function e2(t) {
    return !!(t.parentElement && e2(t.parentElement)) || t.hidden;
  }]);
}, 782064, (e) => {
  "use strict";
  e.s(["f", 0, function(e2) {
    let { wasSelected: t, enabled: n, isSelected: r, mode: i = "unmount" } = e2;
    return !n || !!r || "keepMounted" === i && !!t;
  }]);
}, 601428, (e) => {
  "use strict";
  var t = e.i(697991);
  function n(e2) {
    return (0, t.E)(e2) ? e2.ownerDocument : document;
  }
  e.s(["z", 0, function(e2) {
    return n(e2).activeElement;
  }, "f", 0, function(e2) {
    return e2.view ?? window;
  }, "d", 0, function(e2) {
    return n(e2)?.defaultView ?? window;
  }]);
}, 172621, (e) => {
  "use strict";
  e.s(["f", 0, function(e2, t) {
    let n = {};
    for (let r of t) r in e2 && (n[r] = e2[r]);
    return n;
  }]);
}, 479668, (e, t, n) => {
  "use strict";
  var r, i, a = e.r(191788), o = e.r(177548), s = function() {
    return (s = Object.assign || function(e2) {
      for (var t2, n2 = 1, r2 = arguments.length; n2 < r2; n2++) for (var i2 in t2 = arguments[n2]) Object.prototype.hasOwnProperty.call(t2, i2) && (e2[i2] = t2[i2]);
      return e2;
    }).apply(this, arguments);
  };
  "function" == typeof SuppressedError && SuppressedError;
  var l = ((r = {})[o.BLOCKS.DOCUMENT] = function(e2, t2) {
    return t2;
  }, r[o.BLOCKS.PARAGRAPH] = function(e2, t2) {
    return a.createElement("p", null, t2);
  }, r[o.BLOCKS.HEADING_1] = function(e2, t2) {
    return a.createElement("h1", null, t2);
  }, r[o.BLOCKS.HEADING_2] = function(e2, t2) {
    return a.createElement("h2", null, t2);
  }, r[o.BLOCKS.HEADING_3] = function(e2, t2) {
    return a.createElement("h3", null, t2);
  }, r[o.BLOCKS.HEADING_4] = function(e2, t2) {
    return a.createElement("h4", null, t2);
  }, r[o.BLOCKS.HEADING_5] = function(e2, t2) {
    return a.createElement("h5", null, t2);
  }, r[o.BLOCKS.HEADING_6] = function(e2, t2) {
    return a.createElement("h6", null, t2);
  }, r[o.BLOCKS.EMBEDDED_ENTRY] = function(e2, t2) {
    return a.createElement("div", null, t2);
  }, r[o.BLOCKS.EMBEDDED_RESOURCE] = function(e2, t2) {
    return a.createElement("div", null, t2);
  }, r[o.BLOCKS.UL_LIST] = function(e2, t2) {
    return a.createElement("ul", null, t2);
  }, r[o.BLOCKS.OL_LIST] = function(e2, t2) {
    return a.createElement("ol", null, t2);
  }, r[o.BLOCKS.LIST_ITEM] = function(e2, t2) {
    return a.createElement("li", null, t2);
  }, r[o.BLOCKS.QUOTE] = function(e2, t2) {
    return a.createElement("blockquote", null, t2);
  }, r[o.BLOCKS.HR] = function() {
    return a.createElement("hr", null);
  }, r[o.BLOCKS.TABLE] = function(e2, t2) {
    return a.createElement("table", null, a.createElement("tbody", null, t2));
  }, r[o.BLOCKS.TABLE_ROW] = function(e2, t2) {
    return a.createElement("tr", null, t2);
  }, r[o.BLOCKS.TABLE_HEADER_CELL] = function(e2, t2) {
    return a.createElement("th", null, t2);
  }, r[o.BLOCKS.TABLE_CELL] = function(e2, t2) {
    return a.createElement("td", null, t2);
  }, r[o.INLINES.ASSET_HYPERLINK] = function(e2) {
    return d(o.INLINES.ASSET_HYPERLINK, e2);
  }, r[o.INLINES.ENTRY_HYPERLINK] = function(e2) {
    return d(o.INLINES.ENTRY_HYPERLINK, e2);
  }, r[o.INLINES.RESOURCE_HYPERLINK] = function(e2) {
    return f(o.INLINES.RESOURCE_HYPERLINK, e2);
  }, r[o.INLINES.EMBEDDED_ENTRY] = function(e2) {
    return d(o.INLINES.EMBEDDED_ENTRY, e2);
  }, r[o.INLINES.EMBEDDED_RESOURCE] = function(e2, t2) {
    return f(o.INLINES.EMBEDDED_RESOURCE, e2);
  }, r[o.INLINES.HYPERLINK] = function(e2, t2) {
    return a.createElement("a", { href: e2.data.uri }, t2);
  }, r), c = ((i = {})[o.MARKS.BOLD] = function(e2) {
    return a.createElement("b", null, e2);
  }, i[o.MARKS.ITALIC] = function(e2) {
    return a.createElement("i", null, e2);
  }, i[o.MARKS.UNDERLINE] = function(e2) {
    return a.createElement("u", null, e2);
  }, i[o.MARKS.CODE] = function(e2) {
    return a.createElement("code", null, e2);
  }, i[o.MARKS.SUPERSCRIPT] = function(e2) {
    return a.createElement("sup", null, e2);
  }, i[o.MARKS.SUBSCRIPT] = function(e2) {
    return a.createElement("sub", null, e2);
  }, i[o.MARKS.STRIKETHROUGH] = function(e2) {
    return a.createElement("s", null, e2);
  }, i);
  function d(e2, t2) {
    return a.createElement("span", { key: t2.data.target.sys.id }, "type: ", t2.nodeType, " id: ", t2.data.target.sys.id);
  }
  function f(e2, t2) {
    return a.createElement("span", { key: t2.data.target.sys.urn }, "type: ", t2.nodeType, " urn: ", t2.data.target.sys.urn);
  }
  n.documentToReactComponents = function(e2, t2) {
    return (void 0 === t2 && (t2 = {}), e2) ? (function e3(t3, n2) {
      var r2 = n2.renderNode, i2 = n2.renderMark, s2 = n2.renderText, l2 = n2.preserveWhitespace;
      if (o.helpers.isText(t3)) {
        var c2 = s2 ? s2(t3.value) : t3.value;
        if (l2 && !s2) {
          var d2 = (c2 = c2.replace(/ {2,}/g, function(e4) {
            return "\xA0".repeat(e4.length);
          })).split("\n"), f2 = [];
          d2.forEach(function(e4, t4) {
            f2.push(e4), t4 !== d2.length - 1 && f2.push(a.createElement("br", null));
          }), c2 = f2;
        }
        return t3.marks.reduce(function(e4, t4) {
          return i2[t4.type] ? i2[t4.type](e4) : e4;
        }, c2);
      }
      var u, p = (u = t3.content, u.map(function(t4, r3) {
        var i3;
        return i3 = e3(t4, n2), a.isValidElement(i3) && null === i3.key ? a.cloneElement(i3, { key: r3 }) : i3;
      }));
      return t3.nodeType && r2[t3.nodeType] ? r2[t3.nodeType](t3, p) : a.createElement(a.Fragment, null, p);
    })(e2, { renderNode: s(s({}, l), t2.renderNode), renderMark: s(s({}, c), t2.renderMark), renderText: t2.renderText, preserveWhitespace: t2.preserveWhitespace }) : null;
  };
}, 177548, (e, t, n) => {
  "use strict";
  var r, i, a, o, s, l = e.r(698935);
  n.BLOCKS = void 0, (r = n.BLOCKS || (n.BLOCKS = {})).DOCUMENT = "document", r.PARAGRAPH = "paragraph", r.HEADING_1 = "heading-1", r.HEADING_2 = "heading-2", r.HEADING_3 = "heading-3", r.HEADING_4 = "heading-4", r.HEADING_5 = "heading-5", r.HEADING_6 = "heading-6", r.OL_LIST = "ordered-list", r.UL_LIST = "unordered-list", r.LIST_ITEM = "list-item", r.HR = "hr", r.QUOTE = "blockquote", r.EMBEDDED_ENTRY = "embedded-entry-block", r.EMBEDDED_ASSET = "embedded-asset-block", r.EMBEDDED_RESOURCE = "embedded-resource-block", r.TABLE = "table", r.TABLE_ROW = "table-row", r.TABLE_CELL = "table-cell", r.TABLE_HEADER_CELL = "table-header-cell", n.INLINES = void 0, (i = n.INLINES || (n.INLINES = {})).ASSET_HYPERLINK = "asset-hyperlink", i.EMBEDDED_ENTRY = "embedded-entry-inline", i.EMBEDDED_RESOURCE = "embedded-resource-inline", i.ENTRY_HYPERLINK = "entry-hyperlink", i.HYPERLINK = "hyperlink", i.RESOURCE_HYPERLINK = "resource-hyperlink", n.MARKS = void 0, (a = n.MARKS || (n.MARKS = {})).BOLD = "bold", a.ITALIC = "italic", a.UNDERLINE = "underline", a.CODE = "code", a.SUPERSCRIPT = "superscript", a.SUBSCRIPT = "subscript", a.STRIKETHROUGH = "strikethrough";
  var c = function(e2, t2) {
    return (c = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e3, t3) {
      e3.__proto__ = t3;
    } || function(e3, t3) {
      for (var n2 in t3) Object.prototype.hasOwnProperty.call(t3, n2) && (e3[n2] = t3[n2]);
    })(e2, t2);
  };
  function d(e2, t2) {
    if ("function" != typeof t2 && null !== t2) throw TypeError("Class extends value " + String(t2) + " is not a constructor or null");
    function n2() {
      this.constructor = e2;
    }
    c(e2, t2), e2.prototype = null === t2 ? Object.create(t2) : (n2.prototype = t2.prototype, new n2());
  }
  function f(e2, t2, n2) {
    if (n2 || 2 == arguments.length) for (var r2, i2 = 0, a2 = t2.length; i2 < a2; i2++) !r2 && i2 in t2 || (r2 || (r2 = Array.prototype.slice.call(t2, 0, i2)), r2[i2] = t2[i2]);
    return e2.concat(r2 || Array.prototype.slice.call(t2));
  }
  "function" == typeof SuppressedError && SuppressedError;
  var u = [n.BLOCKS.PARAGRAPH, n.BLOCKS.HEADING_1, n.BLOCKS.HEADING_2, n.BLOCKS.HEADING_3, n.BLOCKS.HEADING_4, n.BLOCKS.HEADING_5, n.BLOCKS.HEADING_6, n.BLOCKS.OL_LIST, n.BLOCKS.UL_LIST, n.BLOCKS.HR, n.BLOCKS.QUOTE, n.BLOCKS.EMBEDDED_ENTRY, n.BLOCKS.EMBEDDED_ASSET, n.BLOCKS.EMBEDDED_RESOURCE, n.BLOCKS.TABLE], p = [n.BLOCKS.PARAGRAPH, n.BLOCKS.HEADING_1, n.BLOCKS.HEADING_2, n.BLOCKS.HEADING_3, n.BLOCKS.HEADING_4, n.BLOCKS.HEADING_5, n.BLOCKS.HEADING_6, n.BLOCKS.OL_LIST, n.BLOCKS.UL_LIST, n.BLOCKS.HR, n.BLOCKS.QUOTE, n.BLOCKS.EMBEDDED_ENTRY, n.BLOCKS.EMBEDDED_ASSET, n.BLOCKS.EMBEDDED_RESOURCE], m = [n.BLOCKS.TABLE, n.BLOCKS.TABLE_ROW, n.BLOCKS.TABLE_CELL, n.BLOCKS.TABLE_HEADER_CELL], h = [n.BLOCKS.HR, n.BLOCKS.EMBEDDED_ENTRY, n.BLOCKS.EMBEDDED_ASSET, n.BLOCKS.EMBEDDED_RESOURCE], b = ((o = {})[n.BLOCKS.OL_LIST] = [n.BLOCKS.LIST_ITEM], o[n.BLOCKS.UL_LIST] = [n.BLOCKS.LIST_ITEM], o[n.BLOCKS.LIST_ITEM] = p, o[n.BLOCKS.QUOTE] = [n.BLOCKS.PARAGRAPH], o[n.BLOCKS.TABLE] = [n.BLOCKS.TABLE_ROW], o[n.BLOCKS.TABLE_ROW] = [n.BLOCKS.TABLE_CELL, n.BLOCKS.TABLE_HEADER_CELL], o[n.BLOCKS.TABLE_CELL] = [n.BLOCKS.PARAGRAPH, n.BLOCKS.UL_LIST, n.BLOCKS.OL_LIST], o[n.BLOCKS.TABLE_HEADER_CELL] = [n.BLOCKS.PARAGRAPH], o), y = [n.BLOCKS.HEADING_1, n.BLOCKS.HEADING_2, n.BLOCKS.HEADING_3, n.BLOCKS.HEADING_4, n.BLOCKS.HEADING_5, n.BLOCKS.HEADING_6], g = f([n.BLOCKS.PARAGRAPH], y, true), v = [n.BLOCKS.DOCUMENT, n.BLOCKS.PARAGRAPH, n.BLOCKS.HEADING_1, n.BLOCKS.HEADING_2, n.BLOCKS.HEADING_3, n.BLOCKS.HEADING_4, n.BLOCKS.HEADING_5, n.BLOCKS.HEADING_6, n.BLOCKS.OL_LIST, n.BLOCKS.UL_LIST, n.BLOCKS.LIST_ITEM, n.BLOCKS.HR, n.BLOCKS.QUOTE, n.BLOCKS.EMBEDDED_ENTRY, n.BLOCKS.EMBEDDED_ASSET, n.INLINES.HYPERLINK, n.INLINES.ENTRY_HYPERLINK, n.INLINES.ASSET_HYPERLINK, n.INLINES.EMBEDDED_ENTRY, "text"], x = [n.MARKS.BOLD, n.MARKS.CODE, n.MARKS.ITALIC, n.MARKS.UNDERLINE], k = { nodeType: n.BLOCKS.DOCUMENT, data: {}, content: [{ nodeType: n.BLOCKS.PARAGRAPH, data: {}, content: [{ nodeType: "text", value: "", marks: [], data: {} }] }] };
  function S(e2, t2) {
    for (var n2 = 0, r2 = Object.keys(e2); n2 < r2.length; n2++) if (t2 === e2[r2[n2]]) return true;
    return false;
  }
  var w = Object.freeze({ __proto__: null, isBlock: function(e2) {
    return S(n.BLOCKS, e2.nodeType);
  }, isInline: function(e2) {
    return S(n.INLINES, e2.nodeType);
  }, isText: function(e2) {
    return "text" === e2.nodeType;
  } }), E = function(e2) {
    var t2 = e2.path, n2 = e2.property, r2 = e2.typeName, i2 = e2.value;
    return { details: 'The type of "'.concat(n2, '" is incorrect, expected type: ').concat(r2), name: "type", path: t2.toArray(), type: r2, value: i2 };
  }, C = function(e2) {
    var t2 = e2.min, n2 = e2.value;
    return { name: "size", min: t2, path: e2.path.toArray(), details: "Size must be at least ".concat(t2), value: n2 };
  }, T = function(e2) {
    var t2 = e2.max, n2 = e2.value;
    return { name: "size", max: t2, path: e2.path.toArray(), details: "Size must be at most ".concat(t2), value: n2 };
  }, j = function(e2) {
    var t2 = e2.expected, n2 = e2.value, r2 = e2.path;
    return { details: "Value must be one of expected values", name: "in", expected: f([], t2, true).sort(), path: r2.toArray(), value: n2 };
  }, L = function(e2) {
    var t2 = e2.property, n2 = e2.path;
    return { details: 'The property "'.concat(t2, '" is not expected'), name: "unexpected", path: n2.toArray() };
  }, O = function(e2) {
    var t2 = e2.property, n2 = e2.path;
    return { details: 'The property "'.concat(t2, '" is required here'), name: "required", path: n2.toArray() };
  }, _ = (function() {
    function e2(e3, t2) {
      var n2 = this;
      this.obj = e3, this.path = t2, this._errors = [], this.catch = function() {
        for (var e4, t3 = [], r2 = 0; r2 < arguments.length; r2++) t3[r2] = arguments[r2];
        (e4 = n2._errors).push.apply(e4, t3);
      }, this.exists = function(e4) {
        return e4 in n2.obj || (n2.catch(O({ property: e4, path: n2.path.of(e4) })), false);
      }, this.object = function(e4) {
        var t3, r2 = e4 ? n2.obj[e4] : n2.obj;
        if (e4 && !n2.exists(e4)) return false;
        if (l(r2)) return true;
        var i2 = e4 ? n2.path.of(e4) : n2.path, a2 = null != (t3 = null != e4 ? e4 : n2.path.last()) ? t3 : "value";
        return n2.catch(E({ typeName: "Object", property: a2, path: i2, value: r2 })), false;
      }, this.string = function(e4) {
        var t3 = n2.obj[e4];
        return (!e4 || !!n2.exists(e4)) && ("string" == typeof t3 || (n2.catch(E({ typeName: "String", property: e4, path: n2.path.of(e4), value: t3 })), false));
      }, this.number = function(e4, t3) {
        var r2 = n2.obj[e4];
        return !!t3 && !(e4 in n2.obj) || !!n2.exists(e4) && (!("number" != typeof r2 || Number.isNaN(r2)) || (n2.catch(E({ typeName: "Number", property: e4, path: n2.path.of(e4), value: r2 })), false));
      }, this.array = function(e4) {
        var t3 = n2.obj[e4];
        return (!e4 || !!n2.exists(e4)) && (!!Array.isArray(t3) || (n2.catch(E({ typeName: "Array", property: e4, path: n2.path.of(e4), value: t3 })), false));
      }, this.enum = function(e4, t3) {
        var r2 = n2.obj[e4];
        return !!("string" == typeof r2 && t3.includes(r2)) || (n2.catch(j({ expected: t3, value: r2, path: n2.path.of(e4) })), false);
      }, this.empty = function(e4) {
        if (!n2.array(e4)) return false;
        var t3 = n2.obj[e4];
        return 0 === t3.length || (n2.catch(T({ max: 0, value: t3, path: n2.path.of(e4) })), false);
      }, this.minLength = function(e4, t3) {
        if (!n2.array(e4)) return false;
        var r2 = n2.obj[e4];
        return r2.length >= t3 || (n2.catch(C({ min: t3, value: r2, path: n2.path.of(e4) })), false);
      }, this.noAdditionalProperties = function(e4) {
        var t3 = Object.keys(n2.obj).sort().filter(function(t4) {
          return !e4.includes(t4);
        });
        return t3.forEach(function(e5) {
          return n2.catch(L({ property: e5, path: n2.path.of(e5) }));
        }), 0 === t3.length;
      }, this.each = function(e4, t3) {
        if (n2.array(e4)) {
          var r2 = n2.obj[e4], i2 = false;
          r2.forEach(function(r3, a2) {
            if (!i2) {
              var o2 = t3(r3, n2.path.of(e4).of(a2));
              o2.length > 0 && (i2 = true), n2.catch.apply(n2, o2);
            }
          });
        }
      };
    }
    return Object.defineProperty(e2.prototype, "errors", { get: function() {
      var e3 = this, t2 = function(e4) {
        return JSON.stringify({ details: e4.details, path: e4.path });
      };
      return this._errors.filter(function(n2, r2) {
        return e3._errors.findIndex(function(e4) {
          return t2(n2) === t2(e4);
        }) === r2;
      });
    }, enumerable: false, configurable: true }), e2;
  })(), I = [], N = (function() {
    function e2(e3, t2) {
      this.contentRule = e3, this.validateData = t2;
    }
    return e2.prototype.assert = function(e3, t2) {
      var n2, r2, i2 = new _(e3, t2);
      if (!i2.object()) return i2.errors;
      i2.noAdditionalProperties(["nodeType", "data", "content"]);
      var a2 = Array.isArray(this.contentRule) ? { nodeTypes: this.contentRule } : this.contentRule(e3, t2), o2 = a2.nodeTypes, s2 = a2.min, l2 = void 0 === s2 ? 0 : s2;
      if (0 === o2.length && l2 > 0) throw Error("Invalid content rule. Cannot have enforce a 'min' of ".concat(l2, " with no nodeTypes"));
      if (i2.minLength("content", l2), 0 === o2.length ? i2.empty("content") : i2.each("content", function(e4, t3) {
        var n3 = new _(e4, t3);
        return n3.object() && n3.enum("nodeType", o2), n3.errors;
      }), i2.object("data")) {
        var c2 = null != (r2 = null == (n2 = this.validateData) ? void 0 : n2.call(this, e3.data, t2.of("data"))) ? r2 : [];
        i2.catch.apply(i2, c2);
      }
      return i2.errors;
    }, e2;
  })(), A = (function(e2) {
    function t2(t3, n2) {
      var r2 = e2.call(this, n2, function(e3, t4) {
        return r2.assertLink(e3, t4);
      }) || this;
      return r2.linkType = t3, r2.assertLink = function(e3, t4) {
        var n3 = new _(e3, t4);
        if (n3.object("target")) {
          var i2 = new _(e3.target.sys, t4.of("target").of("sys"));
          i2.object() && (i2.enum("type", [r2.type]), i2.enum("linkType", [r2.linkType]), "Link" === r2.type ? (i2.string("id"), i2.noAdditionalProperties(["type", "linkType", "id"])) : "ResourceLink" === r2.type && (i2.string("urn"), i2.noAdditionalProperties(["type", "linkType", "urn"]))), n3.catch.apply(n3, i2.errors);
        }
        return n3.noAdditionalProperties(["target"]), n3.errors;
      }, r2.type = r2.linkType.startsWith("Contentful:") ? "ResourceLink" : "Link", r2;
    }
    return d(t2, e2), t2;
  })(N), P = (function(e2) {
    function t2() {
      var t3 = e2.call(this, ["text"], function(e3, n2) {
        return t3.assertLink(e3, n2);
      }) || this;
      return t3.assertLink = function(e3, t4) {
        var n2 = new _(e3, t4);
        return n2.string("uri"), n2.noAdditionalProperties(["uri"]), n2.errors;
      }, t3;
    }
    return d(t2, e2), t2;
  })(N), D = function(e2, t2) {
    return new N(e2, t2);
  }, B = function(e2, t2) {
    return new A(e2, t2);
  }, M = function e2(t2) {
    void 0 === t2 && (t2 = []);
    var n2 = this;
    this.path = t2, this.of = function(t3) {
      return new e2(f(f([], n2.path, true), [t3], false));
    }, this.isRoot = function() {
      return 0 === n2.path.length;
    }, this.last = function() {
      return n2.path[n2.path.length - 1];
    }, this.toArray = function() {
      return n2.path;
    };
  }, z = D(f(f([], Object.values(n.INLINES), true), ["text"], false).sort()), R = D([n.BLOCKS.LIST_ITEM]), $ = B("Entry", I), K = D(function() {
    return { nodeTypes: [n.BLOCKS.PARAGRAPH], min: 1 };
  }, function(e2, t2) {
    var n2 = new _(e2, t2);
    return n2.noAdditionalProperties(["colspan", "rowspan"]), n2.number("colspan", true), n2.number("rowspan", true), n2.errors;
  }), H = ((s = {})[n.BLOCKS.DOCUMENT] = D(u), s[n.BLOCKS.PARAGRAPH] = z, s[n.BLOCKS.HEADING_1] = z, s[n.BLOCKS.HEADING_2] = z, s[n.BLOCKS.HEADING_3] = z, s[n.BLOCKS.HEADING_4] = z, s[n.BLOCKS.HEADING_5] = z, s[n.BLOCKS.HEADING_6] = z, s[n.BLOCKS.QUOTE] = D(b[n.BLOCKS.QUOTE]), s[n.BLOCKS.EMBEDDED_ENTRY] = $, s[n.BLOCKS.EMBEDDED_ASSET] = B("Asset", I), s[n.BLOCKS.EMBEDDED_RESOURCE] = B("Contentful:Entry", I), s[n.BLOCKS.HR] = D(I), s[n.BLOCKS.OL_LIST] = R, s[n.BLOCKS.UL_LIST] = R, s[n.BLOCKS.LIST_ITEM] = D(f([], p, true).sort()), s[n.BLOCKS.TABLE] = D(function() {
    return { nodeTypes: [n.BLOCKS.TABLE_ROW], min: 1 };
  }), s[n.BLOCKS.TABLE_ROW] = D(function() {
    return { nodeTypes: [n.BLOCKS.TABLE_CELL, n.BLOCKS.TABLE_HEADER_CELL], min: 1 };
  }), s[n.BLOCKS.TABLE_CELL] = K, s[n.BLOCKS.TABLE_HEADER_CELL] = K, s[n.INLINES.HYPERLINK] = new P(), s[n.INLINES.EMBEDDED_ENTRY] = $, s[n.INLINES.EMBEDDED_RESOURCE] = B("Contentful:Entry", I), s[n.INLINES.ENTRY_HYPERLINK] = B("Entry", ["text"]), s[n.INLINES.ASSET_HYPERLINK] = B("Asset", ["text"]), s[n.INLINES.RESOURCE_HYPERLINK] = B("Contentful:Entry", ["text"]), s);
  n.CONTAINERS = b, n.EMPTY_DOCUMENT = k, n.HEADINGS = y, n.LIST_ITEM_BLOCKS = p, n.TABLE_BLOCKS = m, n.TEXT_CONTAINERS = g, n.TOP_LEVEL_BLOCKS = u, n.V1_MARKS = x, n.V1_NODE_TYPES = v, n.VOID_BLOCKS = h, n.helpers = w, n.validateRichTextDocument = function(e2) {
    var t2 = new M(), r2 = new _(e2, t2);
    return (r2.object() && r2.enum("nodeType", [n.BLOCKS.DOCUMENT]), r2.errors.length > 0) ? r2.errors : (function e3(t3, n2) {
      if ("text" === t3.nodeType) {
        var r3;
        return (r3 = new _(t3, n2)).object() && (r3.noAdditionalProperties(["nodeType", "data", "value", "marks"]), r3.object("data"), r3.each("marks", function(e4, t4) {
          var n3 = new _(e4, t4);
          return n3.object() && n3.string("type"), n3.errors;
        }), r3.string("value")), r3.errors;
      }
      var i2 = H[t3.nodeType].assert(t3, n2);
      if (i2.length > 0) return i2;
      var a2 = new _(t3, n2);
      return a2.each("content", function(t4, n3) {
        return e3(t4, n3);
      }), a2.errors;
    })(e2, t2);
  };
}, 668362, (e, t, n) => {
  "use strict";
  var r, i;
  Object.defineProperty(n, "__esModule", { value: true }), n.BLOCKS = void 0, (i = r || (n.BLOCKS = r = {})).DOCUMENT = "document", i.PARAGRAPH = "paragraph", i.HEADING_1 = "heading-1", i.HEADING_2 = "heading-2", i.HEADING_3 = "heading-3", i.HEADING_4 = "heading-4", i.HEADING_5 = "heading-5", i.HEADING_6 = "heading-6", i.OL_LIST = "ordered-list", i.UL_LIST = "unordered-list", i.LIST_ITEM = "list-item", i.HR = "hr", i.QUOTE = "blockquote", i.EMBEDDED_ENTRY = "embedded-entry-block", i.EMBEDDED_ASSET = "embedded-asset-block", i.EMBEDDED_RESOURCE = "embedded-resource-block", i.TABLE = "table", i.TABLE_ROW = "table-row", i.TABLE_CELL = "table-cell", i.TABLE_HEADER_CELL = "table-header-cell";
}, 868258, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.EMPTY_DOCUMENT = void 0;
  var r = e.r(668362);
  n.EMPTY_DOCUMENT = { nodeType: r.BLOCKS.DOCUMENT, data: {}, content: [{ nodeType: r.BLOCKS.PARAGRAPH, data: {}, content: [{ nodeType: "text", value: "", marks: [], data: {} }] }] };
}, 505357, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.isInline = function(e2) {
    return a(i.INLINES, e2.nodeType);
  }, n.isBlock = function(e2) {
    return a(r.BLOCKS, e2.nodeType);
  }, n.isText = function(e2) {
    return "text" === e2.nodeType;
  };
  var r = e.r(668362), i = e.r(595397);
  function a(e2, t2) {
    for (var n2 = 0, r2 = Object.keys(e2); n2 < r2.length; n2++) if (t2 === e2[r2[n2]]) return true;
    return false;
  }
}, 148075, (e, t, n) => {
  "use strict";
  var r = e.e && e.e.__createBinding || (Object.create ? function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2);
    var i2 = Object.getOwnPropertyDescriptor(t2, n2);
    (!i2 || ("get" in i2 ? !t2.__esModule : i2.writable || i2.configurable)) && (i2 = { enumerable: true, get: function() {
      return t2[n2];
    } }), Object.defineProperty(e2, r2, i2);
  } : function(e2, t2, n2, r2) {
    void 0 === r2 && (r2 = n2), e2[r2] = t2[n2];
  }), i = e.e && e.e.__setModuleDefault || (Object.create ? function(e2, t2) {
    Object.defineProperty(e2, "default", { enumerable: true, value: t2 });
  } : function(e2, t2) {
    e2.default = t2;
  }), a = e.e && e.e.__exportStar || function(e2, t2) {
    for (var n2 in e2) "default" === n2 || Object.prototype.hasOwnProperty.call(t2, n2) || r(t2, e2, n2);
  }, o = e.e && e.e.__importStar || function(e2) {
    if (e2 && e2.__esModule) return e2;
    var t2 = {};
    if (null != e2) for (var n2 in e2) "default" !== n2 && Object.prototype.hasOwnProperty.call(e2, n2) && r(t2, e2, n2);
    return i(t2, e2), t2;
  };
  Object.defineProperty(n, "__esModule", { value: true }), n.getSchemaWithNodeType = n.helpers = n.EMPTY_DOCUMENT = n.MARKS = n.INLINES = n.BLOCKS = void 0;
  var s = e.r(668362);
  Object.defineProperty(n, "BLOCKS", { enumerable: true, get: function() {
    return s.BLOCKS;
  } });
  var l = e.r(595397);
  Object.defineProperty(n, "INLINES", { enumerable: true, get: function() {
    return l.INLINES;
  } });
  var c = e.r(936591);
  Object.defineProperty(n, "MARKS", { enumerable: true, get: function() {
    return c.MARKS;
  } }), a(e.r(677253), n), a(e.r(533704), n), a(e.r(753898), n);
  var d = e.r(868258);
  Object.defineProperty(n, "EMPTY_DOCUMENT", { enumerable: true, get: function() {
    return d.EMPTY_DOCUMENT;
  } }), n.helpers = o(e.r(505357));
  var f = e.r(48572);
  Object.defineProperty(n, "getSchemaWithNodeType", { enumerable: true, get: function() {
    return f.getSchemaWithNodeType;
  } });
}, 595397, (e, t, n) => {
  "use strict";
  var r, i;
  Object.defineProperty(n, "__esModule", { value: true }), n.INLINES = void 0, (i = r || (n.INLINES = r = {})).ASSET_HYPERLINK = "asset-hyperlink", i.EMBEDDED_ENTRY = "embedded-entry-inline", i.EMBEDDED_RESOURCE = "embedded-resource-inline", i.ENTRY_HYPERLINK = "entry-hyperlink", i.HYPERLINK = "hyperlink", i.RESOURCE_HYPERLINK = "resource-hyperlink";
}, 936591, (e, t, n) => {
  "use strict";
  var r, i;
  Object.defineProperty(n, "__esModule", { value: true }), n.MARKS = void 0, (i = r || (n.MARKS = r = {})).BOLD = "bold", i.ITALIC = "italic", i.UNDERLINE = "underline", i.CODE = "code", i.SUPERSCRIPT = "superscript", i.SUBSCRIPT = "subscript", i.STRIKETHROUGH = "strikethrough";
}, 753898, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
}, 677253, (e, t, n) => {
  "use strict";
  var r, i = e.e && e.e.__spreadArray || function(e2, t2, n2) {
    if (n2 || 2 == arguments.length) for (var r2, i2 = 0, a2 = t2.length; i2 < a2; i2++) !r2 && i2 in t2 || (r2 || (r2 = Array.prototype.slice.call(t2, 0, i2)), r2[i2] = t2[i2]);
    return e2.concat(r2 || Array.prototype.slice.call(t2));
  };
  Object.defineProperty(n, "__esModule", { value: true }), n.V1_MARKS = n.V1_NODE_TYPES = n.TEXT_CONTAINERS = n.HEADINGS = n.CONTAINERS = n.VOID_BLOCKS = n.TABLE_BLOCKS = n.LIST_ITEM_BLOCKS = n.TOP_LEVEL_BLOCKS = void 0;
  var a = e.r(668362), o = e.r(595397), s = e.r(936591);
  n.TOP_LEVEL_BLOCKS = [a.BLOCKS.PARAGRAPH, a.BLOCKS.HEADING_1, a.BLOCKS.HEADING_2, a.BLOCKS.HEADING_3, a.BLOCKS.HEADING_4, a.BLOCKS.HEADING_5, a.BLOCKS.HEADING_6, a.BLOCKS.OL_LIST, a.BLOCKS.UL_LIST, a.BLOCKS.HR, a.BLOCKS.QUOTE, a.BLOCKS.EMBEDDED_ENTRY, a.BLOCKS.EMBEDDED_ASSET, a.BLOCKS.EMBEDDED_RESOURCE, a.BLOCKS.TABLE], n.LIST_ITEM_BLOCKS = [a.BLOCKS.PARAGRAPH, a.BLOCKS.HEADING_1, a.BLOCKS.HEADING_2, a.BLOCKS.HEADING_3, a.BLOCKS.HEADING_4, a.BLOCKS.HEADING_5, a.BLOCKS.HEADING_6, a.BLOCKS.OL_LIST, a.BLOCKS.UL_LIST, a.BLOCKS.HR, a.BLOCKS.QUOTE, a.BLOCKS.EMBEDDED_ENTRY, a.BLOCKS.EMBEDDED_ASSET, a.BLOCKS.EMBEDDED_RESOURCE], n.TABLE_BLOCKS = [a.BLOCKS.TABLE, a.BLOCKS.TABLE_ROW, a.BLOCKS.TABLE_CELL, a.BLOCKS.TABLE_HEADER_CELL], n.VOID_BLOCKS = [a.BLOCKS.HR, a.BLOCKS.EMBEDDED_ENTRY, a.BLOCKS.EMBEDDED_ASSET, a.BLOCKS.EMBEDDED_RESOURCE], (r = {})[a.BLOCKS.OL_LIST] = [a.BLOCKS.LIST_ITEM], r[a.BLOCKS.UL_LIST] = [a.BLOCKS.LIST_ITEM], r[a.BLOCKS.LIST_ITEM] = n.LIST_ITEM_BLOCKS, r[a.BLOCKS.QUOTE] = [a.BLOCKS.PARAGRAPH], r[a.BLOCKS.TABLE] = [a.BLOCKS.TABLE_ROW], r[a.BLOCKS.TABLE_ROW] = [a.BLOCKS.TABLE_CELL, a.BLOCKS.TABLE_HEADER_CELL], r[a.BLOCKS.TABLE_CELL] = [a.BLOCKS.PARAGRAPH, a.BLOCKS.UL_LIST, a.BLOCKS.OL_LIST], r[a.BLOCKS.TABLE_HEADER_CELL] = [a.BLOCKS.PARAGRAPH], n.CONTAINERS = r, n.HEADINGS = [a.BLOCKS.HEADING_1, a.BLOCKS.HEADING_2, a.BLOCKS.HEADING_3, a.BLOCKS.HEADING_4, a.BLOCKS.HEADING_5, a.BLOCKS.HEADING_6], n.TEXT_CONTAINERS = i([a.BLOCKS.PARAGRAPH], n.HEADINGS, true), n.V1_NODE_TYPES = [a.BLOCKS.DOCUMENT, a.BLOCKS.PARAGRAPH, a.BLOCKS.HEADING_1, a.BLOCKS.HEADING_2, a.BLOCKS.HEADING_3, a.BLOCKS.HEADING_4, a.BLOCKS.HEADING_5, a.BLOCKS.HEADING_6, a.BLOCKS.OL_LIST, a.BLOCKS.UL_LIST, a.BLOCKS.LIST_ITEM, a.BLOCKS.HR, a.BLOCKS.QUOTE, a.BLOCKS.EMBEDDED_ENTRY, a.BLOCKS.EMBEDDED_ASSET, o.INLINES.HYPERLINK, o.INLINES.ENTRY_HYPERLINK, o.INLINES.ASSET_HYPERLINK, o.INLINES.EMBEDDED_ENTRY, "text"], n.V1_MARKS = [s.MARKS.BOLD, s.MARKS.CODE, s.MARKS.ITALIC, s.MARKS.UNDERLINE];
}, 741367, (e, t, n) => {
  t.exports = { $ref: "#/definitions/AssetHyperlink", definitions: { AssetHyperlink: { type: "object", properties: { nodeType: { type: "string", enum: ["asset-hyperlink"] }, data: { type: "object", properties: { target: { $ref: '#/definitions/Link<"Asset">' } }, additionalProperties: false, required: ["target"] }, content: { type: "array", items: { $ref: "#/definitions/Text" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, 'Link<"Asset">': { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["Link"] }, linkType: { type: "string", enum: ["Asset"] }, id: { type: "string" } }, additionalProperties: false, required: ["id", "linkType", "type"] } }, additionalProperties: false, required: ["sys"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 210211, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Quote", definitions: { Quote: { type: "object", properties: { nodeType: { type: "string", enum: ["blockquote"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { $ref: "#/definitions/Paragraph" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Paragraph: { type: "object", properties: { nodeType: { type: "string", enum: ["paragraph"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 348740, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Document", definitions: { Document: { type: "object", properties: { nodeType: { type: "string", enum: ["document"] }, content: { type: "array", items: { $ref: "#/definitions/TopLevelBlock" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, TopLevelBlock: { type: "object", properties: { nodeType: { $ref: "#/definitions/TopLevelBlockEnum" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, TopLevelBlockEnum: { enum: ["blockquote", "embedded-asset-block", "embedded-entry-block", "embedded-resource-block", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "hr", "ordered-list", "paragraph", "table", "unordered-list"], type: "string" }, Block: { type: "object", properties: { nodeType: { $ref: "#/definitions/BLOCKS" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, BLOCKS: { description: "Map of all Contentful block types. Blocks contain inline or block nodes.", type: "string", enum: ["document", "paragraph", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "ordered-list", "unordered-list", "list-item", "hr", "blockquote", "embedded-entry-block", "embedded-asset-block", "embedded-resource-block", "table", "table-row", "table-cell", "table-header-cell"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 371092, (e, t, n) => {
  t.exports = { $ref: "#/definitions/AssetLinkBlock", definitions: { AssetLinkBlock: { type: "object", properties: { nodeType: { type: "string", enum: ["embedded-asset-block"] }, data: { type: "object", properties: { target: { $ref: '#/definitions/Link<"Asset">' } }, additionalProperties: false, required: ["target"] }, content: { maxItems: 0, type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, 'Link<"Asset">': { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["Link"] }, linkType: { type: "string", enum: ["Asset"] }, id: { type: "string" } }, additionalProperties: false, required: ["id", "linkType", "type"] } }, additionalProperties: false, required: ["sys"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 795220, (e, t, n) => {
  t.exports = { $ref: "#/definitions/EntryLinkBlock", definitions: { EntryLinkBlock: { type: "object", properties: { nodeType: { type: "string", enum: ["embedded-entry-block"] }, data: { type: "object", properties: { target: { $ref: '#/definitions/Link<"Entry">' } }, additionalProperties: false, required: ["target"] }, content: { maxItems: 0, type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, 'Link<"Entry">': { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["Link"] }, linkType: { type: "string", enum: ["Entry"] }, id: { type: "string" } }, additionalProperties: false, required: ["id", "linkType", "type"] } }, additionalProperties: false, required: ["sys"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 703653, (e, t, n) => {
  t.exports = { $ref: "#/definitions/EntryLinkInline", definitions: { EntryLinkInline: { type: "object", properties: { nodeType: { type: "string", enum: ["embedded-entry-inline"] }, data: { type: "object", properties: { target: { $ref: '#/definitions/Link<"Entry">' } }, additionalProperties: false, required: ["target"] }, content: { maxItems: 0, type: "array", items: { $ref: "#/definitions/Text" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, 'Link<"Entry">': { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["Link"] }, linkType: { type: "string", enum: ["Entry"] }, id: { type: "string" } }, additionalProperties: false, required: ["id", "linkType", "type"] } }, additionalProperties: false, required: ["sys"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 449698, (e, t, n) => {
  t.exports = { $ref: "#/definitions/ResourceLinkBlock", definitions: { ResourceLinkBlock: { type: "object", properties: { nodeType: { type: "string", enum: ["embedded-resource-block"] }, data: { type: "object", properties: { target: { $ref: "#/definitions/ResourceLink" } }, additionalProperties: false, required: ["target"] }, content: { maxItems: 0, type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ResourceLink: { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["ResourceLink"] }, linkType: { type: "string", enum: ["Contentful:Entry"] }, urn: { type: "string" } }, additionalProperties: false, required: ["linkType", "type", "urn"] } }, additionalProperties: false, required: ["sys"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 824512, (e, t, n) => {
  t.exports = { $ref: "#/definitions/ResourceLinkInline", definitions: { ResourceLinkInline: { type: "object", properties: { nodeType: { type: "string", enum: ["embedded-resource-inline"] }, data: { type: "object", properties: { target: { $ref: "#/definitions/ResourceLink" } }, additionalProperties: false, required: ["target"] }, content: { maxItems: 0, type: "array", items: { $ref: "#/definitions/Text" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ResourceLink: { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["ResourceLink"] }, linkType: { type: "string", enum: ["Contentful:Entry"] }, urn: { type: "string" } }, additionalProperties: false, required: ["linkType", "type", "urn"] } }, additionalProperties: false, required: ["sys"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 459336, (e, t, n) => {
  t.exports = { $ref: "#/definitions/EntryHyperlink", definitions: { EntryHyperlink: { type: "object", properties: { nodeType: { type: "string", enum: ["entry-hyperlink"] }, data: { type: "object", properties: { target: { $ref: '#/definitions/Link<"Entry">' } }, additionalProperties: false, required: ["target"] }, content: { type: "array", items: { $ref: "#/definitions/Text" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, 'Link<"Entry">': { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["Link"] }, linkType: { type: "string", enum: ["Entry"] }, id: { type: "string" } }, additionalProperties: false, required: ["id", "linkType", "type"] } }, additionalProperties: false, required: ["sys"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 256212, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Heading1", definitions: { Heading1: { type: "object", properties: { nodeType: { type: "string", enum: ["heading-1"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 707512, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Heading2", definitions: { Heading2: { type: "object", properties: { nodeType: { type: "string", enum: ["heading-2"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 942284, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Heading3", definitions: { Heading3: { type: "object", properties: { nodeType: { type: "string", enum: ["heading-3"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 11161, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Heading4", definitions: { Heading4: { type: "object", properties: { nodeType: { type: "string", enum: ["heading-4"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 574505, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Heading5", definitions: { Heading5: { type: "object", properties: { nodeType: { type: "string", enum: ["heading-5"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 264728, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Heading6", definitions: { Heading6: { type: "object", properties: { nodeType: { type: "string", enum: ["heading-6"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 219907, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Hr", definitions: { Hr: { type: "object", properties: { nodeType: { type: "string", enum: ["hr"] }, data: { maxItems: 0, type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 906869, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Hyperlink", definitions: { Hyperlink: { type: "object", properties: { nodeType: { type: "string", enum: ["hyperlink"] }, data: { type: "object", properties: { uri: { type: "string" } }, additionalProperties: false, required: ["uri"] }, content: { type: "array", items: { $ref: "#/definitions/Text" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 92948, (e, t, n) => {
  t.exports = { $ref: "#/definitions/ListItem", definitions: { ListItem: { type: "object", properties: { nodeType: { type: "string", enum: ["list-item"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { $ref: "#/definitions/ListItemBlock" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItemBlock: { type: "object", properties: { nodeType: { $ref: "#/definitions/ListItemBlockEnum" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItemBlockEnum: { enum: ["blockquote", "embedded-asset-block", "embedded-entry-block", "embedded-resource-block", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "hr", "ordered-list", "paragraph", "unordered-list"], type: "string" }, Block: { type: "object", properties: { nodeType: { $ref: "#/definitions/BLOCKS" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, BLOCKS: { description: "Map of all Contentful block types. Blocks contain inline or block nodes.", type: "string", enum: ["document", "paragraph", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "ordered-list", "unordered-list", "list-item", "hr", "blockquote", "embedded-entry-block", "embedded-asset-block", "embedded-resource-block", "table", "table-row", "table-cell", "table-header-cell"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 428486, (e, t, n) => {
  t.exports = { $ref: "#/definitions/OrderedList", definitions: { OrderedList: { type: "object", properties: { nodeType: { type: "string", enum: ["ordered-list"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { $ref: "#/definitions/ListItem" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItem: { type: "object", properties: { nodeType: { type: "string", enum: ["list-item"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { $ref: "#/definitions/ListItemBlock" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItemBlock: { type: "object", properties: { nodeType: { $ref: "#/definitions/ListItemBlockEnum" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItemBlockEnum: { enum: ["blockquote", "embedded-asset-block", "embedded-entry-block", "embedded-resource-block", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "hr", "ordered-list", "paragraph", "unordered-list"], type: "string" }, Block: { type: "object", properties: { nodeType: { $ref: "#/definitions/BLOCKS" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, BLOCKS: { description: "Map of all Contentful block types. Blocks contain inline or block nodes.", type: "string", enum: ["document", "paragraph", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "ordered-list", "unordered-list", "list-item", "hr", "blockquote", "embedded-entry-block", "embedded-asset-block", "embedded-resource-block", "table", "table-row", "table-cell", "table-header-cell"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 327613, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Paragraph", definitions: { Paragraph: { type: "object", properties: { nodeType: { type: "string", enum: ["paragraph"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 221343, (e, t, n) => {
  t.exports = { $ref: "#/definitions/ResourceHyperlink", definitions: { ResourceHyperlink: { type: "object", properties: { nodeType: { type: "string", enum: ["resource-hyperlink"] }, data: { type: "object", properties: { target: { $ref: "#/definitions/ResourceLink" } }, additionalProperties: false, required: ["target"] }, content: { type: "array", items: { $ref: "#/definitions/Text" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ResourceLink: { type: "object", properties: { sys: { type: "object", properties: { type: { type: "string", enum: ["ResourceLink"] }, linkType: { type: "string", enum: ["Contentful:Entry"] }, urn: { type: "string" } }, additionalProperties: false, required: ["linkType", "type", "urn"] } }, additionalProperties: false, required: ["sys"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 546724, (e, t, n) => {
  t.exports = { $ref: "#/definitions/TableCell", definitions: { TableCell: { type: "object", properties: { nodeType: { enum: ["table-cell", "table-header-cell"], type: "string" }, data: { type: "object", properties: { colspan: { type: "number" }, rowspan: { type: "number" } }, additionalProperties: false }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/Paragraph" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Paragraph: { type: "object", properties: { nodeType: { type: "string", enum: ["paragraph"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 78891, (e, t, n) => {
  t.exports = { $ref: "#/definitions/TableHeaderCell", definitions: { TableHeaderCell: { type: "object", properties: { nodeType: { type: "string", enum: ["table-header-cell"] }, data: { type: "object", properties: { colspan: { type: "number" }, rowspan: { type: "number" } }, additionalProperties: false }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/Paragraph" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Paragraph: { type: "object", properties: { nodeType: { type: "string", enum: ["paragraph"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 615934, (e, t, n) => {
  t.exports = { $ref: "#/definitions/TableRow", definitions: { TableRow: { type: "object", properties: { nodeType: { type: "string", enum: ["table-row"] }, data: { type: "object", properties: {} }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/TableCell" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, TableCell: { type: "object", properties: { nodeType: { enum: ["table-cell", "table-header-cell"], type: "string" }, data: { type: "object", properties: { colspan: { type: "number" }, rowspan: { type: "number" } }, additionalProperties: false }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/Paragraph" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Paragraph: { type: "object", properties: { nodeType: { type: "string", enum: ["paragraph"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 625442, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Table", definitions: { Table: { type: "object", properties: { nodeType: { type: "string", enum: ["table"] }, data: { type: "object", properties: {} }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/TableRow" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, TableRow: { type: "object", properties: { nodeType: { type: "string", enum: ["table-row"] }, data: { type: "object", properties: {} }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/TableCell" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, TableCell: { type: "object", properties: { nodeType: { enum: ["table-cell", "table-header-cell"], type: "string" }, data: { type: "object", properties: { colspan: { type: "number" }, rowspan: { type: "number" } }, additionalProperties: false }, content: { minItems: 1, type: "array", items: { $ref: "#/definitions/Paragraph" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Paragraph: { type: "object", properties: { nodeType: { type: "string", enum: ["paragraph"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 937947, (e, t, n) => {
  t.exports = { $ref: "#/definitions/Text", definitions: { Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 63687, (e, t, n) => {
  t.exports = { $ref: "#/definitions/UnorderedList", definitions: { UnorderedList: { type: "object", properties: { nodeType: { type: "string", enum: ["unordered-list"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { $ref: "#/definitions/ListItem" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItem: { type: "object", properties: { nodeType: { type: "string", enum: ["list-item"] }, data: { type: "object", properties: {} }, content: { type: "array", items: { $ref: "#/definitions/ListItemBlock" } } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItemBlock: { type: "object", properties: { nodeType: { $ref: "#/definitions/ListItemBlockEnum" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, ListItemBlockEnum: { enum: ["blockquote", "embedded-asset-block", "embedded-entry-block", "embedded-resource-block", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "hr", "ordered-list", "paragraph", "unordered-list"], type: "string" }, Block: { type: "object", properties: { nodeType: { $ref: "#/definitions/BLOCKS" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Block" }, { $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, BLOCKS: { description: "Map of all Contentful block types. Blocks contain inline or block nodes.", type: "string", enum: ["document", "paragraph", "heading-1", "heading-2", "heading-3", "heading-4", "heading-5", "heading-6", "ordered-list", "unordered-list", "list-item", "hr", "blockquote", "embedded-entry-block", "embedded-asset-block", "embedded-resource-block", "table", "table-row", "table-cell", "table-header-cell"] }, Inline: { type: "object", properties: { nodeType: { $ref: "#/definitions/INLINES" }, content: { type: "array", items: { anyOf: [{ $ref: "#/definitions/Inline" }, { $ref: "#/definitions/Text" }] } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["content", "data", "nodeType"] }, INLINES: { description: "Map of all Contentful inline types. Inline contain inline or text nodes.", type: "string", enum: ["asset-hyperlink", "embedded-entry-inline", "embedded-resource-inline", "entry-hyperlink", "hyperlink", "resource-hyperlink"] }, Text: { type: "object", properties: { nodeType: { type: "string", enum: ["text"] }, value: { type: "string" }, marks: { type: "array", items: { $ref: "#/definitions/Mark" } }, data: { $ref: "#/definitions/NodeData" } }, additionalProperties: false, required: ["data", "marks", "nodeType", "value"] }, Mark: { type: "object", properties: { type: { type: "string" } }, additionalProperties: false, required: ["type"] }, NodeData: { additionalProperties: true, type: "object" } }, $schema: "http://json-schema.org/draft-07/schema#" };
}, 48572, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), n.getSchemaWithNodeType = function(t2) {
    try {
      return e.f({ "./generated/asset-hyperlink.json": { id: () => 741367, module: () => e.r(741367) }, "./generated/blockquote.json": { id: () => 210211, module: () => e.r(210211) }, "./generated/document.json": { id: () => 348740, module: () => e.r(348740) }, "./generated/embedded-asset-block.json": { id: () => 371092, module: () => e.r(371092) }, "./generated/embedded-entry-block.json": { id: () => 795220, module: () => e.r(795220) }, "./generated/embedded-entry-inline.json": { id: () => 703653, module: () => e.r(703653) }, "./generated/embedded-resource-block.json": { id: () => 449698, module: () => e.r(449698) }, "./generated/embedded-resource-inline.json": { id: () => 824512, module: () => e.r(824512) }, "./generated/entry-hyperlink.json": { id: () => 459336, module: () => e.r(459336) }, "./generated/heading-1.json": { id: () => 256212, module: () => e.r(256212) }, "./generated/heading-2.json": { id: () => 707512, module: () => e.r(707512) }, "./generated/heading-3.json": { id: () => 942284, module: () => e.r(942284) }, "./generated/heading-4.json": { id: () => 11161, module: () => e.r(11161) }, "./generated/heading-5.json": { id: () => 574505, module: () => e.r(574505) }, "./generated/heading-6.json": { id: () => 264728, module: () => e.r(264728) }, "./generated/hr.json": { id: () => 219907, module: () => e.r(219907) }, "./generated/hyperlink.json": { id: () => 906869, module: () => e.r(906869) }, "./generated/list-item.json": { id: () => 92948, module: () => e.r(92948) }, "./generated/ordered-list.json": { id: () => 428486, module: () => e.r(428486) }, "./generated/paragraph.json": { id: () => 327613, module: () => e.r(327613) }, "./generated/resource-hyperlink.json": { id: () => 221343, module: () => e.r(221343) }, "./generated/table-cell.json": { id: () => 546724, module: () => e.r(546724) }, "./generated/table-header-cell.json": { id: () => 78891, module: () => e.r(78891) }, "./generated/table-row.json": { id: () => 615934, module: () => e.r(615934) }, "./generated/table.json": { id: () => 625442, module: () => e.r(625442) }, "./generated/text.json": { id: () => 937947, module: () => e.r(937947) }, "./generated/unordered-list.json": { id: () => 63687, module: () => e.r(63687) } })("./generated/".concat(t2, ".json"));
    } catch (e2) {
      throw Error('Schema for nodeType "'.concat(t2, '" was not found.'));
    }
  };
}, 533704, (e, t, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
}, 891532, 113335, (e) => {
  "use strict";
  function t(e2) {
    if (null == e2) return window;
    if ("[object Window]" !== e2.toString()) {
      var t2 = e2.ownerDocument;
      return t2 && t2.defaultView || window;
    }
    return e2;
  }
  function n(e2) {
    var n2 = t(e2).Element;
    return e2 instanceof n2 || e2 instanceof Element;
  }
  function r(e2) {
    var n2 = t(e2).HTMLElement;
    return e2 instanceof n2 || e2 instanceof HTMLElement;
  }
  function i(e2) {
    if ("u" < typeof ShadowRoot) return false;
    var n2 = t(e2).ShadowRoot;
    return e2 instanceof n2 || e2 instanceof ShadowRoot;
  }
  var a, o, s, l, c, d = Math.max, f = Math.min, u = Math.round;
  function p() {
    var e2 = navigator.userAgentData;
    return null != e2 && e2.brands && Array.isArray(e2.brands) ? e2.brands.map(function(e3) {
      return e3.brand + "/" + e3.version;
    }).join(" ") : navigator.userAgent;
  }
  function m() {
    return !/^((?!chrome|android).)*safari/i.test(p());
  }
  function h(e2, i2, a2) {
    void 0 === i2 && (i2 = false), void 0 === a2 && (a2 = false);
    var o2 = e2.getBoundingClientRect(), s2 = 1, l2 = 1;
    i2 && r(e2) && (s2 = e2.offsetWidth > 0 && u(o2.width) / e2.offsetWidth || 1, l2 = e2.offsetHeight > 0 && u(o2.height) / e2.offsetHeight || 1);
    var c2 = (n(e2) ? t(e2) : window).visualViewport, d2 = !m() && a2, f2 = (o2.left + (d2 && c2 ? c2.offsetLeft : 0)) / s2, p2 = (o2.top + (d2 && c2 ? c2.offsetTop : 0)) / l2, h2 = o2.width / s2, b2 = o2.height / l2;
    return { width: h2, height: b2, top: p2, right: f2 + h2, bottom: p2 + b2, left: f2, x: f2, y: p2 };
  }
  function b(e2) {
    var n2 = t(e2);
    return { scrollLeft: n2.pageXOffset, scrollTop: n2.pageYOffset };
  }
  function y(e2) {
    return e2 ? (e2.nodeName || "").toLowerCase() : null;
  }
  function g(e2) {
    return ((n(e2) ? e2.ownerDocument : e2.document) || window.document).documentElement;
  }
  function v(e2) {
    return h(g(e2)).left + b(e2).scrollLeft;
  }
  function x(e2) {
    return t(e2).getComputedStyle(e2);
  }
  function k(e2) {
    var t2 = x(e2), n2 = t2.overflow, r2 = t2.overflowX, i2 = t2.overflowY;
    return /auto|scroll|overlay|hidden/.test(n2 + i2 + r2);
  }
  function S(e2) {
    var t2 = h(e2), n2 = e2.offsetWidth, r2 = e2.offsetHeight;
    return 1 >= Math.abs(t2.width - n2) && (n2 = t2.width), 1 >= Math.abs(t2.height - r2) && (r2 = t2.height), { x: e2.offsetLeft, y: e2.offsetTop, width: n2, height: r2 };
  }
  function w(e2) {
    return "html" === y(e2) ? e2 : e2.assignedSlot || e2.parentNode || (i(e2) ? e2.host : null) || g(e2);
  }
  function E(e2, n2) {
    void 0 === n2 && (n2 = []);
    var i2, a2 = (function e3(t2) {
      return ["html", "body", "#document"].indexOf(y(t2)) >= 0 ? t2.ownerDocument.body : r(t2) && k(t2) ? t2 : e3(w(t2));
    })(e2), o2 = a2 === (null == (i2 = e2.ownerDocument) ? void 0 : i2.body), s2 = t(a2), l2 = o2 ? [s2].concat(s2.visualViewport || [], k(a2) ? a2 : []) : a2, c2 = n2.concat(l2);
    return o2 ? c2 : c2.concat(E(w(l2)));
  }
  function C(e2) {
    return r(e2) && "fixed" !== x(e2).position ? e2.offsetParent : null;
  }
  function T(e2) {
    for (var n2 = t(e2), a2 = C(e2); a2 && ["table", "td", "th"].indexOf(y(a2)) >= 0 && "static" === x(a2).position; ) a2 = C(a2);
    return a2 && ("html" === y(a2) || "body" === y(a2) && "static" === x(a2).position) ? n2 : a2 || (function(e3) {
      var t2 = /firefox/i.test(p());
      if (/Trident/i.test(p()) && r(e3) && "fixed" === x(e3).position) return null;
      var n3 = w(e3);
      for (i(n3) && (n3 = n3.host); r(n3) && 0 > ["html", "body"].indexOf(y(n3)); ) {
        var a3 = x(n3);
        if ("none" !== a3.transform || "none" !== a3.perspective || "paint" === a3.contain || -1 !== ["transform", "perspective"].indexOf(a3.willChange) || t2 && "filter" === a3.willChange || t2 && a3.filter && "none" !== a3.filter) return n3;
        n3 = n3.parentNode;
      }
      return null;
    })(e2) || n2;
  }
  var j = "bottom", L = "right", O = "left", _ = "auto", I = ["top", j, L, O], N = "start", A = "viewport", P = "popper", D = I.reduce(function(e2, t2) {
    return e2.concat([t2 + "-" + N, t2 + "-end"]);
  }, []), B = [].concat(I, [_]).reduce(function(e2, t2) {
    return e2.concat([t2, t2 + "-" + N, t2 + "-end"]);
  }, []), M = ["beforeRead", "read", "afterRead", "beforeMain", "main", "afterMain", "beforeWrite", "write", "afterWrite"];
  function z(e2, t2) {
    var n2 = t2.getRootNode && t2.getRootNode();
    if (e2.contains(t2)) return true;
    if (n2 && i(n2)) {
      var r2 = t2;
      do {
        if (r2 && e2.isSameNode(r2)) return true;
        r2 = r2.parentNode || r2.host;
      } while (r2);
    }
    return false;
  }
  function R(e2) {
    return Object.assign({}, e2, { left: e2.x, top: e2.y, right: e2.x + e2.width, bottom: e2.y + e2.height });
  }
  function $(e2, r2, i2) {
    var a2, o2, s2, l2, c2, f2, u2, p2, y2, k2;
    return r2 === A ? R((function(e3, n2) {
      var r3 = t(e3), i3 = g(e3), a3 = r3.visualViewport, o3 = i3.clientWidth, s3 = i3.clientHeight, l3 = 0, c3 = 0;
      if (a3) {
        o3 = a3.width, s3 = a3.height;
        var d2 = m();
        (d2 || !d2 && "fixed" === n2) && (l3 = a3.offsetLeft, c3 = a3.offsetTop);
      }
      return { width: o3, height: s3, x: l3 + v(e3), y: c3 };
    })(e2, i2)) : n(r2) ? ((a2 = h(r2, false, "fixed" === i2)).top = a2.top + r2.clientTop, a2.left = a2.left + r2.clientLeft, a2.bottom = a2.top + r2.clientHeight, a2.right = a2.left + r2.clientWidth, a2.width = r2.clientWidth, a2.height = r2.clientHeight, a2.x = a2.left, a2.y = a2.top, a2) : R((o2 = g(e2), l2 = g(o2), c2 = b(o2), f2 = null == (s2 = o2.ownerDocument) ? void 0 : s2.body, u2 = d(l2.scrollWidth, l2.clientWidth, f2 ? f2.scrollWidth : 0, f2 ? f2.clientWidth : 0), p2 = d(l2.scrollHeight, l2.clientHeight, f2 ? f2.scrollHeight : 0, f2 ? f2.clientHeight : 0), y2 = -c2.scrollLeft + v(o2), k2 = -c2.scrollTop, "rtl" === x(f2 || l2).direction && (y2 += d(l2.clientWidth, f2 ? f2.clientWidth : 0) - u2), { width: u2, height: p2, x: y2, y: k2 }));
  }
  function K(e2) {
    return e2.split("-")[0];
  }
  function H(e2) {
    return e2.split("-")[1];
  }
  function F(e2) {
    return ["top", "bottom"].indexOf(e2) >= 0 ? "x" : "y";
  }
  function W(e2) {
    var t2, n2 = e2.reference, r2 = e2.element, i2 = e2.placement, a2 = i2 ? K(i2) : null, o2 = i2 ? H(i2) : null, s2 = n2.x + n2.width / 2 - r2.width / 2, l2 = n2.y + n2.height / 2 - r2.height / 2;
    switch (a2) {
      case "top":
        t2 = { x: s2, y: n2.y - r2.height };
        break;
      case j:
        t2 = { x: s2, y: n2.y + n2.height };
        break;
      case L:
        t2 = { x: n2.x + n2.width, y: l2 };
        break;
      case O:
        t2 = { x: n2.x - r2.width, y: l2 };
        break;
      default:
        t2 = { x: n2.x, y: n2.y };
    }
    var c2 = a2 ? F(a2) : null;
    if (null != c2) {
      var d2 = "y" === c2 ? "height" : "width";
      switch (o2) {
        case N:
          t2[c2] = t2[c2] - (n2[d2] / 2 - r2[d2] / 2);
          break;
        case "end":
          t2[c2] = t2[c2] + (n2[d2] / 2 - r2[d2] / 2);
      }
    }
    return t2;
  }
  function q() {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }
  function Y(e2) {
    return Object.assign({}, q(), e2);
  }
  function U(e2, t2) {
    return t2.reduce(function(t3, n2) {
      return t3[n2] = e2, t3;
    }, {});
  }
  function G(e2, t2) {
    void 0 === t2 && (t2 = {});
    var i2, a2, o2, s2, l2, c2, u2, p2, m2 = t2, b2 = m2.placement, v2 = void 0 === b2 ? e2.placement : b2, k2 = m2.strategy, S2 = void 0 === k2 ? e2.strategy : k2, C2 = m2.boundary, O2 = m2.rootBoundary, _2 = m2.elementContext, N2 = void 0 === _2 ? P : _2, D2 = m2.altBoundary, B2 = m2.padding, M2 = void 0 === B2 ? 0 : B2, K2 = Y("number" != typeof M2 ? M2 : U(M2, I)), H2 = e2.rects.popper, F2 = e2.elements[void 0 !== D2 && D2 ? N2 === P ? "reference" : P : N2], q2 = (i2 = n(F2) ? F2 : F2.contextElement || g(e2.elements.popper), a2 = void 0 === C2 ? "clippingParents" : C2, o2 = void 0 === O2 ? A : O2, u2 = (c2 = [].concat("clippingParents" === a2 ? (s2 = E(w(i2)), !n(l2 = ["absolute", "fixed"].indexOf(x(i2).position) >= 0 && r(i2) ? T(i2) : i2) ? [] : s2.filter(function(e3) {
      return n(e3) && z(e3, l2) && "body" !== y(e3);
    })) : [].concat(a2), [o2]))[0], (p2 = c2.reduce(function(e3, t3) {
      var n2 = $(i2, t3, S2);
      return e3.top = d(n2.top, e3.top), e3.right = f(n2.right, e3.right), e3.bottom = f(n2.bottom, e3.bottom), e3.left = d(n2.left, e3.left), e3;
    }, $(i2, u2, S2))).width = p2.right - p2.left, p2.height = p2.bottom - p2.top, p2.x = p2.left, p2.y = p2.top, p2), G2 = h(e2.elements.reference), V2 = W({ reference: G2, element: H2, strategy: "absolute", placement: v2 }), X2 = R(Object.assign({}, H2, V2)), Z2 = N2 === P ? X2 : G2, J2 = { top: q2.top - Z2.top + K2.top, bottom: Z2.bottom - q2.bottom + K2.bottom, left: q2.left - Z2.left + K2.left, right: Z2.right - q2.right + K2.right }, Q2 = e2.modifiersData.offset;
    if (N2 === P && Q2) {
      var ee2 = Q2[v2];
      Object.keys(J2).forEach(function(e3) {
        var t3 = [L, j].indexOf(e3) >= 0 ? 1 : -1, n2 = ["top", j].indexOf(e3) >= 0 ? "y" : "x";
        J2[e3] += ee2[n2] * t3;
      });
    }
    return J2;
  }
  var V = { placement: "bottom", modifiers: [], strategy: "absolute" };
  function X() {
    for (var e2 = arguments.length, t2 = Array(e2), n2 = 0; n2 < e2; n2++) t2[n2] = arguments[n2];
    return !t2.some(function(e3) {
      return !(e3 && "function" == typeof e3.getBoundingClientRect);
    });
  }
  e.s(["f", 0, G], 113335);
  var Z = { passive: true }, J = { top: "auto", right: "auto", bottom: "auto", left: "auto" };
  function Q(e2) {
    var n2, r2, i2, a2, o2, s2, l2, c2 = e2.popper, d2 = e2.popperRect, f2 = e2.placement, p2 = e2.variation, m2 = e2.offsets, h2 = e2.position, b2 = e2.gpuAcceleration, y2 = e2.adaptive, v2 = e2.roundOffsets, k2 = e2.isFixed, S2 = m2.x, w2 = void 0 === S2 ? 0 : S2, E2 = m2.y, C2 = void 0 === E2 ? 0 : E2, _2 = "function" == typeof v2 ? v2({ x: w2, y: C2 }) : { x: w2, y: C2 };
    w2 = _2.x, C2 = _2.y;
    var I2 = m2.hasOwnProperty("x"), N2 = m2.hasOwnProperty("y"), A2 = O, P2 = "top", D2 = window;
    if (y2) {
      var B2 = T(c2), M2 = "clientHeight", z2 = "clientWidth";
      B2 === t(c2) && "static" !== x(B2 = g(c2)).position && "absolute" === h2 && (M2 = "scrollHeight", z2 = "scrollWidth"), ("top" === f2 || (f2 === O || f2 === L) && "end" === p2) && (P2 = j, C2 -= (k2 && B2 === D2 && D2.visualViewport ? D2.visualViewport.height : B2[M2]) - d2.height, C2 *= b2 ? 1 : -1), (f2 === O || ("top" === f2 || f2 === j) && "end" === p2) && (A2 = L, w2 -= (k2 && B2 === D2 && D2.visualViewport ? D2.visualViewport.width : B2[z2]) - d2.width, w2 *= b2 ? 1 : -1);
    }
    var R2 = Object.assign({ position: h2 }, y2 && J), $2 = true === v2 ? (n2 = { x: w2, y: C2 }, r2 = t(c2), i2 = n2.x, a2 = n2.y, { x: u(i2 * (o2 = r2.devicePixelRatio || 1)) / o2 || 0, y: u(a2 * o2) / o2 || 0 }) : { x: w2, y: C2 };
    return (w2 = $2.x, C2 = $2.y, b2) ? Object.assign({}, R2, ((l2 = {})[P2] = N2 ? "0" : "", l2[A2] = I2 ? "0" : "", l2.transform = 1 >= (D2.devicePixelRatio || 1) ? "translate(" + w2 + "px, " + C2 + "px)" : "translate3d(" + w2 + "px, " + C2 + "px, 0)", l2)) : Object.assign({}, R2, ((s2 = {})[P2] = N2 ? C2 + "px" : "", s2[A2] = I2 ? w2 + "px" : "", s2.transform = "", s2));
  }
  var ee = { left: "right", right: "left", bottom: "top", top: "bottom" };
  function et(e2) {
    return e2.replace(/left|right|bottom|top/g, function(e3) {
      return ee[e3];
    });
  }
  var en = { start: "end", end: "start" };
  function er(e2) {
    return e2.replace(/start|end/g, function(e3) {
      return en[e3];
    });
  }
  function ei(e2, t2, n2) {
    return d(e2, f(t2, n2));
  }
  function ea(e2, t2, n2) {
    return void 0 === n2 && (n2 = { x: 0, y: 0 }), { top: e2.top - t2.height - n2.y, right: e2.right - t2.width + n2.x, bottom: e2.bottom - t2.height + n2.y, left: e2.left - t2.width - n2.x };
  }
  function eo(e2) {
    return ["top", L, j, O].some(function(t2) {
      return e2[t2] >= 0;
    });
  }
  var es = (s = void 0 === (o = (a = { defaultModifiers: [{ name: "eventListeners", enabled: true, phase: "write", fn: function() {
  }, effect: function(e2) {
    var n2 = e2.state, r2 = e2.instance, i2 = e2.options, a2 = i2.scroll, o2 = void 0 === a2 || a2, s2 = i2.resize, l2 = void 0 === s2 || s2, c2 = t(n2.elements.popper), d2 = [].concat(n2.scrollParents.reference, n2.scrollParents.popper);
    return o2 && d2.forEach(function(e3) {
      e3.addEventListener("scroll", r2.update, Z);
    }), l2 && c2.addEventListener("resize", r2.update, Z), function() {
      o2 && d2.forEach(function(e3) {
        e3.removeEventListener("scroll", r2.update, Z);
      }), l2 && c2.removeEventListener("resize", r2.update, Z);
    };
  }, data: {} }, { name: "popperOffsets", enabled: true, phase: "read", fn: function(e2) {
    var t2 = e2.state, n2 = e2.name;
    t2.modifiersData[n2] = W({ reference: t2.rects.reference, element: t2.rects.popper, strategy: "absolute", placement: t2.placement });
  }, data: {} }, { name: "computeStyles", enabled: true, phase: "beforeWrite", fn: function(e2) {
    var t2 = e2.state, n2 = e2.options, r2 = n2.gpuAcceleration, i2 = n2.adaptive, a2 = n2.roundOffsets, o2 = void 0 === a2 || a2, s2 = { placement: K(t2.placement), variation: H(t2.placement), popper: t2.elements.popper, popperRect: t2.rects.popper, gpuAcceleration: void 0 === r2 || r2, isFixed: "fixed" === t2.options.strategy };
    null != t2.modifiersData.popperOffsets && (t2.styles.popper = Object.assign({}, t2.styles.popper, Q(Object.assign({}, s2, { offsets: t2.modifiersData.popperOffsets, position: t2.options.strategy, adaptive: void 0 === i2 || i2, roundOffsets: o2 })))), null != t2.modifiersData.arrow && (t2.styles.arrow = Object.assign({}, t2.styles.arrow, Q(Object.assign({}, s2, { offsets: t2.modifiersData.arrow, position: "absolute", adaptive: false, roundOffsets: o2 })))), t2.attributes.popper = Object.assign({}, t2.attributes.popper, { "data-popper-placement": t2.placement });
  }, data: {} }, { name: "applyStyles", enabled: true, phase: "write", fn: function(e2) {
    var t2 = e2.state;
    Object.keys(t2.elements).forEach(function(e3) {
      var n2 = t2.styles[e3] || {}, i2 = t2.attributes[e3] || {}, a2 = t2.elements[e3];
      r(a2) && y(a2) && (Object.assign(a2.style, n2), Object.keys(i2).forEach(function(e4) {
        var t3 = i2[e4];
        false === t3 ? a2.removeAttribute(e4) : a2.setAttribute(e4, true === t3 ? "" : t3);
      }));
    });
  }, effect: function(e2) {
    var t2 = e2.state, n2 = { popper: { position: t2.options.strategy, left: "0", top: "0", margin: "0" }, arrow: { position: "absolute" }, reference: {} };
    return Object.assign(t2.elements.popper.style, n2.popper), t2.styles = n2, t2.elements.arrow && Object.assign(t2.elements.arrow.style, n2.arrow), function() {
      Object.keys(t2.elements).forEach(function(e3) {
        var i2 = t2.elements[e3], a2 = t2.attributes[e3] || {}, o2 = Object.keys(t2.styles.hasOwnProperty(e3) ? t2.styles[e3] : n2[e3]).reduce(function(e4, t3) {
          return e4[t3] = "", e4;
        }, {});
        r(i2) && y(i2) && (Object.assign(i2.style, o2), Object.keys(a2).forEach(function(e4) {
          i2.removeAttribute(e4);
        }));
      });
    };
  }, requires: ["computeStyles"] }, { name: "offset", enabled: true, phase: "main", requires: ["popperOffsets"], fn: function(e2) {
    var t2 = e2.state, n2 = e2.options, r2 = e2.name, i2 = n2.offset, a2 = void 0 === i2 ? [0, 0] : i2, o2 = B.reduce(function(e3, n3) {
      var r3, i3, o3, s3, l3, c3;
      return e3[n3] = (r3 = t2.rects, o3 = [O, "top"].indexOf(i3 = K(n3)) >= 0 ? -1 : 1, l3 = (s3 = "function" == typeof a2 ? a2(Object.assign({}, r3, { placement: n3 })) : a2)[0], c3 = s3[1], l3 = l3 || 0, c3 = (c3 || 0) * o3, [O, L].indexOf(i3) >= 0 ? { x: c3, y: l3 } : { x: l3, y: c3 }), e3;
    }, {}), s2 = o2[t2.placement], l2 = s2.x, c2 = s2.y;
    null != t2.modifiersData.popperOffsets && (t2.modifiersData.popperOffsets.x += l2, t2.modifiersData.popperOffsets.y += c2), t2.modifiersData[r2] = o2;
  } }, { name: "flip", enabled: true, phase: "main", fn: function(e2) {
    var t2 = e2.state, n2 = e2.options, r2 = e2.name;
    if (!t2.modifiersData[r2]._skip) {
      for (var i2 = n2.mainAxis, a2 = void 0 === i2 || i2, o2 = n2.altAxis, s2 = void 0 === o2 || o2, l2 = n2.fallbackPlacements, c2 = n2.padding, d2 = n2.boundary, f2 = n2.rootBoundary, u2 = n2.altBoundary, p2 = n2.flipVariations, m2 = void 0 === p2 || p2, h2 = n2.allowedAutoPlacements, b2 = t2.options.placement, y2 = K(b2) === b2, g2 = l2 || (y2 || !m2 ? [et(b2)] : (function(e3) {
        if (K(e3) === _) return [];
        var t3 = et(e3);
        return [er(e3), t3, er(t3)];
      })(b2)), v2 = [b2].concat(g2).reduce(function(e3, n3) {
        var r3, i3, a3, o3, s3, l3, u3, p3, b3, y3, g3, v3;
        return e3.concat(K(n3) === _ ? (i3 = (r3 = { placement: n3, boundary: d2, rootBoundary: f2, padding: c2, flipVariations: m2, allowedAutoPlacements: h2 }).placement, a3 = r3.boundary, o3 = r3.rootBoundary, s3 = r3.padding, l3 = r3.flipVariations, p3 = void 0 === (u3 = r3.allowedAutoPlacements) ? B : u3, 0 === (g3 = (y3 = (b3 = H(i3)) ? l3 ? D : D.filter(function(e4) {
          return H(e4) === b3;
        }) : I).filter(function(e4) {
          return p3.indexOf(e4) >= 0;
        })).length && (g3 = y3), Object.keys(v3 = g3.reduce(function(e4, n4) {
          return e4[n4] = G(t2, { placement: n4, boundary: a3, rootBoundary: o3, padding: s3 })[K(n4)], e4;
        }, {})).sort(function(e4, t3) {
          return v3[e4] - v3[t3];
        })) : n3);
      }, []), x2 = t2.rects.reference, k2 = t2.rects.popper, S2 = /* @__PURE__ */ new Map(), w2 = true, E2 = v2[0], C2 = 0; C2 < v2.length; C2++) {
        var T2 = v2[C2], A2 = K(T2), P2 = H(T2) === N, M2 = ["top", j].indexOf(A2) >= 0, z2 = M2 ? "width" : "height", R2 = G(t2, { placement: T2, boundary: d2, rootBoundary: f2, altBoundary: u2, padding: c2 }), $2 = M2 ? P2 ? L : O : P2 ? j : "top";
        x2[z2] > k2[z2] && ($2 = et($2));
        var F2 = et($2), W2 = [];
        if (a2 && W2.push(R2[A2] <= 0), s2 && W2.push(R2[$2] <= 0, R2[F2] <= 0), W2.every(function(e3) {
          return e3;
        })) {
          E2 = T2, w2 = false;
          break;
        }
        S2.set(T2, W2);
      }
      if (w2) for (var q2 = m2 ? 3 : 1, Y2 = function(e3) {
        var t3 = v2.find(function(t4) {
          var n3 = S2.get(t4);
          if (n3) return n3.slice(0, e3).every(function(e4) {
            return e4;
          });
        });
        if (t3) return E2 = t3, "break";
      }, U2 = q2; U2 > 0 && "break" !== Y2(U2); U2--) ;
      t2.placement !== E2 && (t2.modifiersData[r2]._skip = true, t2.placement = E2, t2.reset = true);
    }
  }, requiresIfExists: ["offset"], data: { _skip: false } }, { name: "preventOverflow", enabled: true, phase: "main", fn: function(e2) {
    var t2 = e2.state, n2 = e2.options, r2 = e2.name, i2 = n2.mainAxis, a2 = n2.altAxis, o2 = n2.boundary, s2 = n2.rootBoundary, l2 = n2.altBoundary, c2 = n2.padding, u2 = n2.tether, p2 = void 0 === u2 || u2, m2 = n2.tetherOffset, h2 = void 0 === m2 ? 0 : m2, b2 = G(t2, { boundary: o2, rootBoundary: s2, padding: c2, altBoundary: l2 }), y2 = K(t2.placement), g2 = H(t2.placement), v2 = !g2, x2 = F(y2), k2 = "x" === x2 ? "y" : "x", w2 = t2.modifiersData.popperOffsets, E2 = t2.rects.reference, C2 = t2.rects.popper, _2 = "function" == typeof h2 ? h2(Object.assign({}, t2.rects, { placement: t2.placement })) : h2, I2 = "number" == typeof _2 ? { mainAxis: _2, altAxis: _2 } : Object.assign({ mainAxis: 0, altAxis: 0 }, _2), A2 = t2.modifiersData.offset ? t2.modifiersData.offset[t2.placement] : null, P2 = { x: 0, y: 0 };
    if (w2) {
      if (void 0 === i2 || i2) {
        var D2, B2 = "y" === x2 ? "top" : O, M2 = "y" === x2 ? j : L, z2 = "y" === x2 ? "height" : "width", R2 = w2[x2], $2 = R2 + b2[B2], W2 = R2 - b2[M2], Y2 = p2 ? -C2[z2] / 2 : 0, U2 = g2 === N ? E2[z2] : C2[z2], V2 = g2 === N ? -C2[z2] : -E2[z2], X2 = t2.elements.arrow, Z2 = p2 && X2 ? S(X2) : { width: 0, height: 0 }, J2 = t2.modifiersData["arrow#persistent"] ? t2.modifiersData["arrow#persistent"].padding : q(), Q2 = J2[B2], ee2 = J2[M2], et2 = ei(0, E2[z2], Z2[z2]), en2 = v2 ? E2[z2] / 2 - Y2 - et2 - Q2 - I2.mainAxis : U2 - et2 - Q2 - I2.mainAxis, er2 = v2 ? -E2[z2] / 2 + Y2 + et2 + ee2 + I2.mainAxis : V2 + et2 + ee2 + I2.mainAxis, ea2 = t2.elements.arrow && T(t2.elements.arrow), eo2 = ea2 ? "y" === x2 ? ea2.clientTop || 0 : ea2.clientLeft || 0 : 0, es2 = null != (D2 = null == A2 ? void 0 : A2[x2]) ? D2 : 0, el = ei(p2 ? f($2, R2 + en2 - es2 - eo2) : $2, R2, p2 ? d(W2, R2 + er2 - es2) : W2);
        w2[x2] = el, P2[x2] = el - R2;
      }
      if (void 0 !== a2 && a2) {
        var ec, ed, ef = "x" === x2 ? "top" : O, eu = "x" === x2 ? j : L, ep = w2[k2], em = "y" === k2 ? "height" : "width", eh = ep + b2[ef], eb = ep - b2[eu], ey = -1 !== ["top", O].indexOf(y2), eg = null != (ed = null == A2 ? void 0 : A2[k2]) ? ed : 0, ev = ey ? eh : ep - E2[em] - C2[em] - eg + I2.altAxis, ex = ey ? ep + E2[em] + C2[em] - eg - I2.altAxis : eb, ek = p2 && ey ? (ec = ei(ev, ep, ex)) > ex ? ex : ec : ei(p2 ? ev : eh, ep, p2 ? ex : eb);
        w2[k2] = ek, P2[k2] = ek - ep;
      }
      t2.modifiersData[r2] = P2;
    }
  }, requiresIfExists: ["offset"] }, { name: "arrow", enabled: true, phase: "main", fn: function(e2) {
    var t2, n2 = e2.state, r2 = e2.name, i2 = e2.options, a2 = n2.elements.arrow, o2 = n2.modifiersData.popperOffsets, s2 = K(n2.placement), l2 = F(s2), c2 = [O, L].indexOf(s2) >= 0 ? "height" : "width";
    if (a2 && o2) {
      var d2, f2 = (d2 = i2.padding, Y("number" != typeof (d2 = "function" == typeof d2 ? d2(Object.assign({}, n2.rects, { placement: n2.placement })) : d2) ? d2 : U(d2, I))), u2 = S(a2), p2 = "y" === l2 ? "top" : O, m2 = "y" === l2 ? j : L, h2 = n2.rects.reference[c2] + n2.rects.reference[l2] - o2[l2] - n2.rects.popper[c2], b2 = o2[l2] - n2.rects.reference[l2], y2 = T(a2), g2 = y2 ? "y" === l2 ? y2.clientHeight || 0 : y2.clientWidth || 0 : 0, v2 = f2[p2], x2 = g2 - u2[c2] - f2[m2], k2 = g2 / 2 - u2[c2] / 2 + (h2 / 2 - b2 / 2), w2 = ei(v2, k2, x2);
      n2.modifiersData[r2] = ((t2 = {})[l2] = w2, t2.centerOffset = w2 - k2, t2);
    }
  }, effect: function(e2) {
    var t2 = e2.state, n2 = e2.options.element, r2 = void 0 === n2 ? "[data-popper-arrow]" : n2;
    null == r2 || ("string" != typeof r2 || (r2 = t2.elements.popper.querySelector(r2))) && z(t2.elements.popper, r2) && (t2.elements.arrow = r2);
  }, requires: ["popperOffsets"], requiresIfExists: ["preventOverflow"] }, { name: "hide", enabled: true, phase: "main", requiresIfExists: ["preventOverflow"], fn: function(e2) {
    var t2 = e2.state, n2 = e2.name, r2 = t2.rects.reference, i2 = t2.rects.popper, a2 = t2.modifiersData.preventOverflow, o2 = G(t2, { elementContext: "reference" }), s2 = G(t2, { altBoundary: true }), l2 = ea(o2, r2), c2 = ea(s2, i2, a2), d2 = eo(l2), f2 = eo(c2);
    t2.modifiersData[n2] = { referenceClippingOffsets: l2, popperEscapeOffsets: c2, isReferenceHidden: d2, hasPopperEscaped: f2 }, t2.attributes.popper = Object.assign({}, t2.attributes.popper, { "data-popper-reference-hidden": d2, "data-popper-escaped": f2 });
  } }] }).defaultModifiers) ? [] : o, c = void 0 === (l = a.defaultOptions) ? V : l, function(e2, i2, a2) {
    void 0 === a2 && (a2 = c);
    var o2, l2, d2 = { placement: "bottom", orderedModifiers: [], options: Object.assign({}, V, c), modifiersData: {}, elements: { reference: e2, popper: i2 }, attributes: {}, styles: {} }, f2 = [], p2 = false, m2 = { state: d2, setOptions: function(t2) {
      var r2, a3, o3, l3, u2, p3, h2 = "function" == typeof t2 ? t2(d2.options) : t2;
      x2(), d2.options = Object.assign({}, c, d2.options, h2), d2.scrollParents = { reference: n(e2) ? E(e2) : e2.contextElement ? E(e2.contextElement) : [], popper: E(i2) };
      var b2 = (a3 = Object.keys(r2 = [].concat(s, d2.options.modifiers).reduce(function(e3, t3) {
        var n2 = e3[t3.name];
        return e3[t3.name] = n2 ? Object.assign({}, n2, t3, { options: Object.assign({}, n2.options, t3.options), data: Object.assign({}, n2.data, t3.data) }) : t3, e3;
      }, {})).map(function(e3) {
        return r2[e3];
      }), o3 = /* @__PURE__ */ new Map(), l3 = /* @__PURE__ */ new Set(), u2 = [], a3.forEach(function(e3) {
        o3.set(e3.name, e3);
      }), a3.forEach(function(e3) {
        l3.has(e3.name) || (function e4(t3) {
          l3.add(t3.name), [].concat(t3.requires || [], t3.requiresIfExists || []).forEach(function(t4) {
            if (!l3.has(t4)) {
              var n2 = o3.get(t4);
              n2 && e4(n2);
            }
          }), u2.push(t3);
        })(e3);
      }), p3 = u2, M.reduce(function(e3, t3) {
        return e3.concat(p3.filter(function(e4) {
          return e4.phase === t3;
        }));
      }, []));
      return d2.orderedModifiers = b2.filter(function(e3) {
        return e3.enabled;
      }), d2.orderedModifiers.forEach(function(e3) {
        var t3 = e3.name, n2 = e3.options, r3 = e3.effect;
        if ("function" == typeof r3) {
          var i3 = r3({ state: d2, name: t3, instance: m2, options: void 0 === n2 ? {} : n2 });
          f2.push(i3 || function() {
          });
        }
      }), m2.update();
    }, forceUpdate: function() {
      if (!p2) {
        var e3 = d2.elements, n2 = e3.reference, i3 = e3.popper;
        if (X(n2, i3)) {
          d2.rects = { reference: (a3 = T(i3), o3 = "fixed" === d2.options.strategy, s2 = r(a3), x3 = r(a3) && (c2 = u((l3 = a3.getBoundingClientRect()).width) / a3.offsetWidth || 1, f3 = u(l3.height) / a3.offsetHeight || 1, 1 !== c2 || 1 !== f3), w2 = g(a3), E2 = h(n2, x3, o3), C2 = { scrollLeft: 0, scrollTop: 0 }, j2 = { x: 0, y: 0 }, (s2 || !s2 && !o3) && (("body" !== y(a3) || k(w2)) && (C2 = (function(e4) {
            return e4 !== t(e4) && r(e4) ? { scrollLeft: e4.scrollLeft, scrollTop: e4.scrollTop } : b(e4);
          })(a3)), r(a3) ? (j2 = h(a3, true), j2.x += a3.clientLeft, j2.y += a3.clientTop) : w2 && (j2.x = v(w2))), { x: E2.left + C2.scrollLeft - j2.x, y: E2.top + C2.scrollTop - j2.y, width: E2.width, height: E2.height }), popper: S(i3) }, d2.reset = false, d2.placement = d2.options.placement, d2.orderedModifiers.forEach(function(e4) {
            return d2.modifiersData[e4.name] = Object.assign({}, e4.data);
          });
          for (var a3, o3, s2, l3, c2, f3, x3, w2, E2, C2, j2, L2 = 0; L2 < d2.orderedModifiers.length; L2++) {
            if (true === d2.reset) {
              d2.reset = false, L2 = -1;
              continue;
            }
            var O2 = d2.orderedModifiers[L2], _2 = O2.fn, I2 = O2.options, N2 = void 0 === I2 ? {} : I2, A2 = O2.name;
            "function" == typeof _2 && (d2 = _2({ state: d2, options: N2, name: A2, instance: m2 }) || d2);
          }
        }
      }
    }, update: (o2 = function() {
      return new Promise(function(e3) {
        m2.forceUpdate(), e3(d2);
      });
    }, function() {
      return l2 || (l2 = new Promise(function(e3) {
        Promise.resolve().then(function() {
          l2 = void 0, e3(o2());
        });
      })), l2;
    }), destroy: function() {
      x2(), p2 = true;
    } };
    if (!X(e2, i2)) return m2;
    function x2() {
      f2.forEach(function(e3) {
        return e3();
      }), f2 = [];
    }
    return m2.setOptions(a2).then(function(e3) {
      !p2 && a2.onFirstUpdate && a2.onFirstUpdate(e3);
    }), m2;
  });
  e.s(["f", 0, es], 891532);
}, 369131, (e) => {
  "use strict";
  var t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), r = {}, i = 0, a = function(e2) {
    return e2 && (e2.host || a(e2.parentNode));
  }, o = function(e2, o2, s, l) {
    var c = (Array.isArray(e2) ? e2 : [e2]).map(function(e3) {
      if (o2.contains(e3)) return e3;
      var t2 = a(e3);
      return t2 && o2.contains(t2) ? t2 : (console.error("aria-hidden", e3, "in not contained inside", o2, ". Doing nothing"), null);
    }).filter(function(e3) {
      return !!e3;
    });
    r[s] || (r[s] = /* @__PURE__ */ new WeakMap());
    var d = r[s], f = [], u = /* @__PURE__ */ new Set(), p = new Set(c), m = function(e3) {
      !e3 || u.has(e3) || (u.add(e3), m(e3.parentNode));
    };
    c.forEach(m);
    var h = function(e3) {
      !e3 || p.has(e3) || Array.prototype.forEach.call(e3.children, function(e4) {
        if (u.has(e4)) h(e4);
        else {
          var r2 = e4.getAttribute(l), i2 = null !== r2 && "false" !== r2, a2 = (t.get(e4) || 0) + 1, o3 = (d.get(e4) || 0) + 1;
          t.set(e4, a2), d.set(e4, o3), f.push(e4), 1 === a2 && i2 && n.set(e4, true), 1 === o3 && e4.setAttribute(s, "true"), i2 || e4.setAttribute(l, "true");
        }
      });
    };
    return h(o2), u.clear(), i++, function() {
      f.forEach(function(e3) {
        var r2 = t.get(e3) - 1, i2 = d.get(e3) - 1;
        t.set(e3, r2), d.set(e3, i2), r2 || (n.has(e3) || e3.removeAttribute(l), n.delete(e3)), i2 || e3.removeAttribute(s);
      }), --i || (t = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap(), r = {});
    };
  };
  e.s(["f", 0, function(e2, t2, n2) {
    void 0 === n2 && (n2 = "data-aria-hidden");
    var r2 = Array.from(Array.isArray(e2) ? e2 : [e2]), i2 = t2 || ("u" < typeof document ? null : (Array.isArray(e2) ? e2[0] : e2).ownerDocument.body);
    return i2 ? (r2.push.apply(r2, Array.from(i2.querySelectorAll("[aria-live]"))), o(r2, i2, n2, "aria-hidden")) : function() {
      return null;
    };
  }]);
}, 698935, (e, t, n) => {
  "use strict";
  t.exports = (e2) => {
    if ("[object Object]" !== Object.prototype.toString.call(e2)) return false;
    let t2 = Object.getPrototypeOf(e2);
    return null === t2 || t2 === Object.prototype;
  };
}, 647843, (e, t, n) => {
  var r = e.r(995217), i = /^\s+/;
  t.exports = function(e2) {
    return e2 ? e2.slice(0, r(e2) + 1).replace(i, "") : e2;
  };
}, 995217, (e, t, n) => {
  var r = /\s/;
  t.exports = function(e2) {
    for (var t2 = e2.length; t2-- && r.test(e2.charAt(t2)); ) ;
    return t2;
  };
}, 979021, (e, t, n) => {
  var r = e.r(903275), i = e.r(702063), a = e.r(292921), o = Math.max, s = Math.min;
  t.exports = function(e2, t2, n2) {
    var l, c, d, f, u, p, m = 0, h = false, b = false, y = true;
    if ("function" != typeof e2) throw TypeError("Expected a function");
    function g(t3) {
      var n3 = l, r2 = c;
      return l = c = void 0, m = t3, f = e2.apply(r2, n3);
    }
    function v(e3) {
      var n3 = e3 - p, r2 = e3 - m;
      return void 0 === p || n3 >= t2 || n3 < 0 || b && r2 >= d;
    }
    function x() {
      var e3, n3, r2, a2 = i();
      if (v(a2)) return k(a2);
      u = setTimeout(x, (e3 = a2 - p, n3 = a2 - m, r2 = t2 - e3, b ? s(r2, d - n3) : r2));
    }
    function k(e3) {
      return (u = void 0, y && l) ? g(e3) : (l = c = void 0, f);
    }
    function S() {
      var e3, n3 = i(), r2 = v(n3);
      if (l = arguments, c = this, p = n3, r2) {
        if (void 0 === u) return m = e3 = p, u = setTimeout(x, t2), h ? g(e3) : f;
        if (b) return clearTimeout(u), u = setTimeout(x, t2), g(p);
      }
      return void 0 === u && (u = setTimeout(x, t2)), f;
    }
    return t2 = a(t2) || 0, r(n2) && (h = !!n2.leading, d = (b = "maxWait" in n2) ? o(a(n2.maxWait) || 0, t2) : d, y = "trailing" in n2 ? !!n2.trailing : y), S.cancel = function() {
      void 0 !== u && clearTimeout(u), m = 0, l = p = c = u = void 0;
    }, S.flush = function() {
      return void 0 === u ? f : k(i());
    }, S;
  };
}, 702063, (e, t, n) => {
  var r = e.r(247663);
  t.exports = function() {
    return r.Date.now();
  };
}, 131254, (e, t, n) => {
  var r = e.r(979021), i = e.r(903275);
  t.exports = function(e2, t2, n2) {
    var a = true, o = true;
    if ("function" != typeof e2) throw TypeError("Expected a function");
    return i(n2) && (a = "leading" in n2 ? !!n2.leading : a, o = "trailing" in n2 ? !!n2.trailing : o), r(e2, t2, { leading: a, maxWait: t2, trailing: o });
  };
}, 292921, (e, t, n) => {
  var r = e.r(647843), i = e.r(903275), a = e.r(849057), o = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, l = /^0o[0-7]+$/i, c = parseInt;
  t.exports = function(e2) {
    if ("number" == typeof e2) return e2;
    if (a(e2)) return 0 / 0;
    if (i(e2)) {
      var t2 = "function" == typeof e2.valueOf ? e2.valueOf() : e2;
      e2 = i(t2) ? t2 + "" : t2;
    }
    if ("string" != typeof e2) return 0 === e2 ? e2 : +e2;
    e2 = r(e2);
    var n2 = s.test(e2);
    return n2 || l.test(e2) ? c(e2.slice(2), n2 ? 2 : 8) : o.test(e2) ? 0 / 0 : +e2;
  };
}, 890490, 618067, 234948, 876533, (e) => {
  "use strict";
  var t = e.i(189280), n = e.i(391398), r = e.i(743373);
  e.i(612748), e.i(314305), e.i(600280), e.i(662727);
  var i = e.i(969641), a = e.i(721455), o = e.i(148318), s = e.i(704273), l = e.i(285042), c = e.i(935020), d = e.i(304521);
  e.i(253120);
  var f = e.i(896620), u = function(e2, t2) {
    return e2.name && t2.name ? e2.name.localeCompare(t2.name) : 0;
  };
  e.s(["f", 0, function(e2) {
    var p2 = e2.count, m2 = e2.onClick, h2 = e2.avatars, b2 = e2.size, y2 = void 0 === b2 ? "sm" : b2, g = e2.disabled, v = e2.menuListProps, x = e2.tooltipLabel, k = e2.children;
    return (0, n.jsxs)(a.k, { direction: "ltr", children: [(0, n.jsx)(f.f, { label: x, "aria-label": x, children: (0, n.jsxs)(o.f, { className: "avatar-overflow-activator", colorScheme: "gray", borderRadius: "full", as: i.f, size: y2, fontWeight: "bold", fontSize: "xxs", transitionProperty: "margin", transitionDuration: "normal", shadow: "base", px: 1.5, children: ["+", p2] }) }), (0, n.jsx)(c.f, { children: (0, n.jsxs)(s.f, (0, t.u)({ maxH: "500px", overflowX: "hidden", overflowY: "auto" }, void 0 === v ? {} : v, { children: [k, (0, t.p)([], (0, t.J)(h2), false).sort(u).map(function(e3) {
      var t2, i2 = e3.color || "white";
      return (0, n.jsx)(l.f, { pointerEvents: g ? "none" : "auto", onClick: m2 ? function() {
        return m2(e3);
      } : function() {
      }, isDisabled: g, style: { opacity: 1 }, icon: (0, n.jsx)(r.E, { size: y2, name: null != (t2 = e3.avatarName) ? t2 : e3.name || e3.displayName, src: e3.profileImageUrl, border: "solid 2px ".concat(i2), bg: i2, shadow: "base", color: (0, d.default)(i2).isDark() ? "white" : "black" }), children: e3.name }, e3.id);
    })] })) })] });
  }], 618067), e.s([], 890490);
  var p = e.i(892194), m = e.i(191788), h = (0, m.createContext)(null), b = function() {
    return (0, m.useContext)(h);
  };
  e.s(["U", 0, h, "r", 0, b], 234948);
  var y = function() {
  };
  e.s(["f", 0, function(e2) {
    var t2 = e2.isDark, r2 = e2.children, i2 = e2.force, a2 = (0, m.useContext)(p.V), o2 = b(), s2 = (null !== o2 ? "dark" === o2 : t2) ? "dark" : "light", l2 = (0, m.useMemo)(function() {
      return { colorMode: s2, toggleColorMode: y, setColorMode: y };
    }, [s2]);
    return i2 || s2 !== (null == a2 ? void 0 : a2.colorMode) ? (0, n.jsx)(p.V.Provider, { value: l2, children: r2 }) : (0, n.jsx)(n.Fragment, { children: r2 });
  }], 876533);
}, 303027, 37026, 525053, 127942, (e) => {
  "use strict";
  var t = e.i(189280), n = e.i(391398), r = e.i(775493), i = e.i(413868), a = e.i(16120), o = e.i(358003), s = e.i(216912), l = e.i(412588), c = e.i(244180), d = e.i(499419), f = e.i(470645), u = e.i(233924), p = (0, t.J)((0, u.f)({ strict: true, name: "DrawerContext", errorMessage: "useDrawerContext: `context` is undefined. Seems you forgot to wrap modal components in `<Drawer />`" }), 2), m = p[0], h = p[1], b = (0, t.J)((0, u.f)({ name: "DrawerStylesContext", errorMessage: `useDrawerStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Drawer />" ` }), 2), y = b[0], g = b[1], v = { start: { ltr: "left", rtl: "right" }, end: { ltr: "right", rtl: "left" } }, x = ["transition", "onAnimationComplete"], k = (0, o.f)(d.f, { shouldForwardProp: function(e2) {
    return !!x.includes(e2) || (0, l.f)(e2);
  } }), S = (0, s.f)(function(e2, a2) {
    var s2 = e2.className, l2 = e2.children, c2 = (0, t.z)(e2, ["className", "children"]), d2 = (0, r.G)(), u2 = d2.getDialogProps, p2 = d2.getDialogContainerProps, m2 = d2.isOpen, b2 = u2(c2, a2), y2 = p2(), v2 = (0, f.f)("chakra-modal__content", s2), x2 = g(), S2 = (0, t.u)({ display: "flex", flexDirection: "column", position: "relative", width: "100%", outline: 0 }, x2.dialog), w2 = (0, t.u)({ display: "flex", width: "100vw", height: "100vh", position: "fixed", left: 0, top: 0 }, x2.dialogContainer), E2 = h().placement;
    return (0, n.jsx)(o.f.div, (0, t.u)({}, y2, { className: "chakra-modal__content-container", __css: w2, children: (0, n.jsx)(i.f, { children: (0, n.jsx)(k, (0, t.u)({ direction: E2, in: m2, className: v2 }, b2, { __css: S2, children: l2 })) }) }));
  });
  S.displayName = "DrawerContent", e.s(["S", 0, function(e2) {
    var i2, o2 = e2.isOpen, s2 = e2.onClose, l2 = e2.placement, d2 = e2.children, f2 = (0, t.z)(e2, ["isOpen", "onClose", "placement", "children"]), u2 = (0, a.f)(), p2 = null == (i2 = u2.components) ? void 0 : i2.Drawer, h2 = (function(e3, t2) {
      var n2, r2;
      if (e3) return null != (r2 = null == (n2 = v[e3]) ? void 0 : n2[t2]) ? r2 : e3;
    })(void 0 === l2 ? "right" : l2, u2.direction), b2 = (0, c.T)("Drawer", e2);
    return (0, n.jsx)(m, { value: { placement: h2 }, children: (0, n.jsx)(y, { value: b2, children: (0, n.jsx)(r.n, (0, t.u)({ isOpen: o2, onClose: s2, styleConfig: p2 }, f2, { children: d2 })) }) });
  }, "s", 0, S], 37026), e.s([], 303027);
  var w = e.i(428683), E = e.i(897325), C = e.i(859621), T = e.i(198311), j = e.i(191788), L = (0, t.J)((0, u.f)({ name: "MenuStylesContext", errorMessage: `useMenuStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Menu />" ` }), 2), O = L[0], _ = L[1], I = { enter: { visibility: "visible", opacity: 1, scale: 1, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } } }, N = T.f.create(o.f.div), A = (0, s.f)(function(e2, r2) {
    e2.rootProps, e2.motionProps;
    var i2, a2, s2, l2, c2 = e2.children, d2 = (0, t.z)(e2, ["rootProps", "motionProps", "children"]), u2 = _();
    return (0, n.jsx)(o.f.div, { __css: { zIndex: null != (i2 = e2.zIndex) ? i2 : null == (a2 = u2.list) ? void 0 : a2.zIndex }, children: (0, n.jsx)(N, (0, t.u)({ className: (0, f.f)("chakra-menu__menu-list", e2.className), variants: I, initial: false, animate: "enter", __css: (0, t.u)({ zIndex: null != (s2 = e2.zIndex) ? s2 : null == (l2 = u2.list) ? void 0 : l2.zIndex, outline: 0 }, u2.list), padding: "0", overflowY: "hidden" }, d2, { children: (0, n.jsx)(w.f, { p: 2, h: "100%", maxH: e2.maxH ? e2.maxH : "264px", overflowY: "auto", children: c2 }) })) });
  });
  A.displayName = "MenuList";
  var P = (0, s.f)(function(e2, r2) {
    var i2 = _();
    return (0, n.jsx)(o.f.span, (0, t.u)({ ref: r2 }, e2, { __css: i2.command, className: "chakra-menu__command" }));
  }), D = (0, s.f)(function(e2, r2) {
    var i2 = e2.type, a2 = (0, t.z)(e2, ["type"]), s2 = _(), l2 = a2.as ? null != i2 ? i2 : void 0 : "button", c2 = s2.item, d2 = (0, t.u)({ textDecoration: "none", color: "inherit", userSelect: "none", display: "flex", width: "100%", alignItems: "center", textAlign: "start", flex: "0 0 auto", outline: 0, _hover: null == c2 ? void 0 : c2._focus }, s2.item);
    return (0, n.jsx)(o.f.button, (0, t.u)({ ref: r2, type: l2 }, a2, { __css: d2 }));
  }), B = (0, s.f)(function(e2, r2) {
    var i2 = (0, j.useRef)(null), a2 = e2.icon, o2 = e2.iconSpacing, s2 = e2.command, l2 = e2.commandSpacing, c2 = e2.isDisabled, d2 = e2.children, u2 = (0, t.z)(e2, ["icon", "iconSpacing", "command", "commandSpacing", "isDisabled", "children"]), p2 = (0, E._)(i2, r2), m2 = a2 || s2, h2 = 0 === u2.tabIndex, b2 = m2 ? (0, n.jsx)("span", { style: { pointerEvents: "none", flex: 1 }, children: d2 }) : d2;
    return (0, n.jsxs)(D, (0, t.u)({}, u2, { ref: p2, disabled: c2, "aria-disabled": c2, "data-focus": h2 ? "" : void 0, className: (0, f.f)("chakra-menu__menuitem", u2.className), children: [a2 && (0, n.jsx)(M, { fontSize: "0.8em", marginEnd: void 0 === o2 ? "0.75rem" : o2, children: a2 }), b2, s2 && (0, n.jsx)(P, { marginStart: void 0 === l2 ? "0.75rem" : l2, children: s2 })] }));
  }), M = function(e2) {
    var r2, i2 = e2.className, a2 = e2.children, s2 = (0, t.z)(e2, ["className", "children"]), l2 = _(), c2 = j.Children.only(a2), d2 = (0, j.isValidElement)(c2) ? (0, j.cloneElement)(c2, { focusable: "false", "aria-hidden": true, className: (0, f.f)("chakra-menu__icon", null == (r2 = c2.props) ? void 0 : r2.className) }) : null, u2 = (0, f.f)("chakra-menu__icon-wrapper", i2);
    return (0, n.jsx)(o.f.span, (0, t.u)({ className: u2 }, s2, { __css: l2.icon, children: d2 }));
  };
  e.s(["U", 0, function(e2) {
    var t2 = (0, c.T)("Menu", e2), r2 = e2.children;
    return (0, n.jsx)(O, { value: t2, children: (0, C.f)(r2) });
  }, "S", 0, B, "K", 0, A], 525053), e.s([], 127942);
}, 935829, 64111, 62927, 837373, 748293, 564375, (e) => {
  "use strict";
  var t, n = e.i(189280), r = e.i(391398), i = e.i(428683), a = e.i(969641), o = e.i(613616), s = e.i(555145), l = e.i(344233), c = e.i(382167), d = e.i(918228), f = e.i(887527), u = e.i(479668), p = e.i(148075), m = e.i(756812), h = e.i(989234), b = e.i(191788), y = e.i(116734), g = function(e2) {
    var t2 = e2.children, i2 = (0, n.z)(e2, ["children"]);
    return (0, r.jsx)(y.f, (0, n.u)({ maxW: "1300px" }, i2, { children: t2 }));
  };
  e.s(["f", 0, g], 64111);
  var v = "gamma:dismissedAnnouncement", x = "data-announcement-dismissed", k = { base: "138px", lg: "80px" }, S = { base: 3, lg: 2 };
  e.s(["J", 0, k, "u", 0, S, "h", 0, x, "i", 0, v], 62927), e.s(["f", 0, 14], 837373);
  var w = function(e2, t2) {
    return (0, r.jsxs)(r.Fragment, { children: [t2, " "] });
  }, E = { renderNode: ((t = {})[p.BLOCKS.PARAGRAPH] = w, t[p.INLINES.ENTRY_HYPERLINK] = w, t[p.INLINES.ASSET_HYPERLINK] = w, t[p.INLINES.EMBEDDED_ENTRY] = w, t[p.BLOCKS.EMBEDDED_ENTRY] = w, t[p.BLOCKS.EMBEDDED_ASSET] = w, t[p.INLINES.HYPERLINK] = function(e2, t2) {
    return (0, r.jsx)(c.f, { href: String(e2.data.uri), textDecoration: "underline", rel: "noopener noreferrer", children: t2 });
  }, t) }, C = function() {
    try {
      return window.localStorage.getItem(v);
    } catch (e2) {
      return null;
    }
  }, T = function(e2) {
    try {
      window.localStorage.setItem(v, e2);
    } catch (e3) {
    }
  }, j = function() {
    return (0, r.jsx)(i.f, { as: "span", _rtl: { transform: "scaleX(-1)" }, children: (0, r.jsx)(h.f, { icon: m.s }) });
  }, L = function(e2) {
    var t2 = e2.cta, n2 = e2.onClick, i2 = "primary" === t2.variant;
    return (0, r.jsx)(a.f, { as: c.f, href: t2.href, onClick: n2, target: t2.openInNewTab ? "_blank" : void 0, rel: t2.openInNewTab ? "noopener noreferrer" : void 0, size: "sm", flexShrink: 0, borderRadius: "full", boxShadow: "none", rightIcon: (0, r.jsx)(j, {}), bg: i2 ? "white" : "transparent", color: i2 ? "ultramarine.700" : "white", borderWidth: "1px", borderColor: i2 ? "white" : "whiteAlpha.500", _hover: { textDecoration: "none", bg: i2 ? "whiteAlpha.900" : "whiteAlpha.200" }, children: t2.text });
  };
  e.s(["f", 0, function(e2) {
    var t2, a2 = e2.announcement, c2 = e2.newLabel, p2 = e2.closeLabel, y2 = e2.regionLabel, v2 = e2.impressionKey, w2 = e2.onImpression, j2 = e2.onCtaClick, O2 = e2.onDismiss, _ = a2.dismissKey, I = a2.text, N = a2.ctas, A = (0, n.J)((0, b.useState)(false), 2), P = A[0], D = A[1], B = (0, b.useRef)(w2);
    return (B.current = w2, (0, b.useEffect)(function() {
      var e3;
      C() === _ ? D(true) : null == (e3 = B.current) || e3.call(B);
    }, [_, v2]), P) ? null : (0, r.jsx)(i.f, { as: "section", "aria-label": y2, position: "absolute", top: 14, insetInline: 0, minH: k, zIndex: "docked", py: 2, "data-announcement-bar": true, sx: ((t2 = {})["html[".concat(x, "] &")] = { display: "none" }, t2), children: (0, r.jsx)(g, { children: (0, r.jsxs)(o.f, { align: { base: "flex-start", lg: "center" }, wrap: "wrap", gap: { base: 3, lg: 4 }, px: { base: 4, lg: 6 }, py: 2.5, borderRadius: "xl", color: "white", bgImage: "linear-gradient(177deg, #192D6D 0%, #4A72C6 100%)", children: [(0, r.jsxs)(s.f, { spacing: 3, align: { base: "flex-start", lg: "center" }, flex: "1 1 0", minW: 0, order: 0, children: [(0, r.jsx)(f.f, { flexShrink: 0, fontSize: "xs", fontWeight: "semibold", letterSpacing: "wider", textTransform: "uppercase", borderWidth: "1px", borderColor: "whiteAlpha.600", borderRadius: "full", px: 3, py: 1, lineHeight: "1", children: c2 }), (0, r.jsx)(i.f, { minW: 0, fontSize: { base: "sm", lg: "md" }, lineHeight: "short", noOfLines: S, children: (0, u.documentToReactComponents)(I, E) })] }), N.length > 0 && (0, r.jsx)(d.f, { direction: { base: "column", lg: "row" }, spacing: 3, align: "stretch", order: { base: 3, lg: 1 }, flexBasis: { base: "100%", lg: "auto" }, children: N.map(function(e3, t3) {
      return (0, r.jsx)(L, { cta: e3, onClick: function() {
        return null == j2 ? void 0 : j2(e3);
      } }, "".concat(t3, "-").concat(e3.href));
    }) }), (0, r.jsx)(l.f, { "aria-label": p2, icon: (0, r.jsx)(h.f, { icon: m.p }), onClick: function() {
      T(_), null == O2 || O2(), D(true);
    }, variant: "ghost", size: "sm", flexShrink: 0, order: 2, color: "white", _hover: { bg: "whiteAlpha.200" } })] }) }) });
  }], 748293);
  var O = function(e2) {
    return JSON.stringify(e2).replace(/</g, "\\u003c");
  };
  e.s(["f", 0, function(e2) {
    var t2 = e2.dismissKey;
    return (0, r.jsx)("script", { dangerouslySetInnerHTML: { __html: "try{if(localStorage.getItem(".concat(O(v), ")===").concat(O(t2), ")document.documentElement.setAttribute(").concat(O(x), ",'')}catch(e){}") } });
  }], 564375), e.s([], 935829);
}, 726477, 397569, (e) => {
  "use strict";
  var t = e.i(189280), n = e.i(391398), r = e.i(969641), i = e.i(613616), a = e.i(202375), o = e.i(382167), s = e.i(306841), l = e.i(882255), c = e.i(50034), d = e.i(864860), f = e.i(918228), u = e.i(892194), p = e.i(756812), m = e.i(989234), h = e.i(649543), b = e.i(64111), y = e.i(837373), g = e.i(191788), v = function() {
  }, x = function(e2) {
    var t2 = e2.isDark, r2 = e2.children, i2 = (0, u.w)(), a2 = (0, g.useMemo)(function() {
      return t2 ? { colorMode: "dark", toggleColorMode: v, setColorMode: v, forced: true } : i2;
    }, [t2, i2]);
    return (0, n.jsx)(u.V.Provider, { value: a2, children: r2 });
  };
  e.s(["f", 0, x], 397569);
  var k = "blur(20px) saturate(160%)", S = { bg: "white", borderColor: "whiteAlpha.600", boxShadow: "blue-shadow" }, w = { bg: "blackAlpha.400", borderColor: "whiteAlpha.300", boxShadow: "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.2)", backdropFilter: k, sx: { WebkitBackdropFilter: k } }, E = { color: "whiteAlpha.900", _hover: { color: "sky.200" } }, C = function(e2) {
    var t2 = e2.login, i2 = (0, u.W)(void 0, "alpha");
    return (0, n.jsx)(r.f, { size: "md", fontSize: "md", variant: "ghost", colorScheme: i2, as: o.f, href: t2.href, "data-id": "desktop-nav-item-".concat(t2.id), children: t2.label });
  }, T = function(e2) {
    var i2 = e2.item, a2 = e2.rtlEnabled, d2 = (0, u.W)(void 0, "alpha"), p2 = (0, u.W)("deepocean.50", "whiteAlpha.200"), m2 = (0, u.W)(S, w), h2 = (0, u.W)(void 0, E);
    return i2.children ? (0, n.jsx)(f.f, { direction: "column", children: (0, n.jsx)(s.f, { trigger: "hover", placement: a2 ? "bottom-end" : "bottom-start", direction: a2 ? "rtl" : "ltr", gutter: 0, children: function(e3) {
      var a3, s2 = e3.isOpen;
      return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(c.f, { children: (0, n.jsx)(r.f, { size: "md", onClick: function(e4) {
        return e4.preventDefault();
      }, fontSize: "md", cursor: "pointer", variant: "ghost", colorScheme: d2, bg: s2 ? p2 : void 0, children: i2.label }) }), (0, n.jsx)(l.f, { bg: "transparent", border: "none", outline: "none", boxShadow: "none", children: (0, n.jsx)(f.f, (0, t.u)({ direction: "column", p: 6, spacing: 4, borderRadius: "xl", border: "1px solid" }, m2, { children: null == (a3 = i2.children) ? void 0 : a3.map(function(e4, i3) {
        return (0, n.jsx)(r.f, (0, t.u)({ as: o.f, variant: "link", href: e4.href, fontSize: "md", justifyContent: "flex-start" }, h2, (null == e4 ? void 0 : e4.id) && { "data-id": "desktop-nav-item-".concat(e4.id) }, { children: e4.label }), i3);
      }) })) })] });
    } }) }) : (0, n.jsx)(r.f, (0, t.u)({ as: o.f, variant: "ghost", colorScheme: d2, href: i2.href, fontSize: "md", size: "md" }, (null == i2 ? void 0 : i2.id) && { "data-id": "desktop-nav-item-".concat(i2.id) }, { children: i2.label }));
  }, j = function(e2) {
    var t2 = e2.items, r2 = e2.rtlEnabled;
    return (0, n.jsx)(f.f, { direction: "row", spacing: "2", children: t2.map(function(e3, t3) {
      return (0, n.jsx)(T, { item: e3, rtlEnabled: r2 }, t3);
    }) });
  };
  e.s(["f", 0, function(e2) {
    var t2 = e2.languageSwitcherComponent, s2 = e2.isLoggedIn, l2 = void 0 !== s2 && s2, c2 = e2.navItems, u2 = e2.rtlEnabled, g2 = void 0 !== u2 && u2, v2 = e2.homeUrl, k2 = e2.userButtons, S2 = e2.isTransparent, w2 = void 0 !== S2 && S2;
    return (0, n.jsx)(i.f, { display: { base: "none", lg: "flex" }, height: y.f, bg: w2 ? "transparent" : "whiteAlpha.800", backdropFilter: w2 ? "none" : "blur(10px)", transition: "background-color 0.2s ease-in-out", py: 0.5, alignItems: "center", position: "fixed", w: "100%", top: 0, zIndex: "sticky", sx: { "button, a": { fontWeight: "medium" }, "a:hover": { textDecoration: "none" } }, "data-desktop-header": true, children: (0, n.jsx)(b.f, { children: (0, n.jsx)(x, { isDark: w2, children: (0, n.jsxs)(i.f, { justifyContent: "space-between", alignItems: "center", gap: 8, children: [(0, n.jsx)(o.f, { href: v2, p: 2, me: -3, "data-id": "desktop-header-logo", children: (0, n.jsx)(h.f, { w: "100px", fillColorOverride: w2 ? "white" : void 0 }) }), (0, n.jsx)(j, { items: c2, rtlEnabled: g2 }), (0, n.jsx)(d.f, {}), (0, n.jsxs)(f.f, { direction: "row", spacing: "2", justifyContent: "flex-end", children: [t2, !l2 && (0, n.jsx)(C, { login: k2.login }), (0, n.jsx)(a.a, { children: l2 ? (0, n.jsx)(r.f, { ms: 3, size: "md", fontSize: "md", as: o.f, href: k2.goToApp.href, "data-id": "desktop-nav-item-".concat(k2.goToApp.id), rightIcon: (0, n.jsx)(m.f, { icon: g2 ? p.O : p.s, fixedWidth: true }), children: k2.goToApp.label }) : (0, n.jsx)(r.f, { ms: 3, size: "md", fontSize: "md", px: 8, variant: "solid", as: o.f, href: k2.signup.href, "data-id": "desktop-nav-item-".concat(k2.signup.id), children: k2.signup.label }) })] })] }) }) }) });
  }], 726477);
}, 654433, 15521, 658364, 346037, 280797, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(726477), r = e.i(189280), i = e.i(428683), a = e.i(969641), o = e.i(358003), s = e.i(402818), l = e.i(52307), c = e.i(387451), d = e.i(281107), f = e.i(613616), u = e.i(676828), p = e.i(344233), m = e.i(382167), h = e.i(864860), b = e.i(918228), y = e.i(892194), g = e.i(406112), v = e.i(756812), x = e.i(989234), k = e.i(191788), S = e.i(649543), w = e.i(64111), E = e.i(837373), C = e.i(397569), T = (0, o.f)("span", { baseStyle: { display: "block", pos: "absolute", w: "1.25rem", h: "0.125rem", rounded: "full", bg: "currentcolor", mx: "auto", insetStart: "0.125rem", transition: "all 0.12s" } }), j = function(e2) {
    var n2 = e2.active, r2 = (0, y.W)("deepocean.950", "white");
    return (0, t.jsxs)(i.f, { color: r2, className: "group", "data-active": n2 ? "" : void 0, as: "span", display: "block", w: "1.5rem", h: "1.5rem", pos: "relative", "aria-hidden": true, pointerEvents: "none", children: [(0, t.jsx)(T, { top: "0.4375rem", _groupActive: { top: "0.6875rem", transform: "rotate(45deg)" } }), (0, t.jsx)(T, { bottom: "0.4375rem", _groupActive: { bottom: "0.6875rem", transform: "rotate(-45deg)" } })] });
  }, L = function(e2) {
    var n2 = e2.isOpen, i2 = (0, r.z)(e2, ["isOpen"]);
    return (0, t.jsx)(p.f, (0, r.u)({ variant: "unstyled", display: "inline-flex", size: "xs", icon: (0, t.jsx)(j, { active: n2 }) }, i2));
  }, O = function(e2) {
    var n2 = e2.item;
    return (0, t.jsx)(a.f, (0, r.u)({ w: "100%", size: "lg", fontSize: "3xl", variant: "ghost", as: m.f, href: n2.href, justifyContent: "space-between", h: "fit-content" }, (null == n2 ? void 0 : n2.id) && { "data-id": "mobile-nav-item-".concat(n2.id) }, { children: (0, t.jsx)(u.f, { as: "h6", fontWeight: "normal", color: "deepocean.800", children: n2.label }) }));
  }, _ = function(e2) {
    var n2, o2 = e2.item, s2 = e2.rtlEnabled, l2 = (0, r.J)((0, k.useState)(false), 2), c2 = l2[0], d2 = l2[1], f2 = (0, k.useCallback)(function() {
      o2.children && d2(!c2);
    }, [c2, o2.children]);
    return (0, t.jsxs)(i.f, { children: [(0, t.jsx)(a.f, (0, r.u)({ variant: "ghost", size: "lg", w: "100%", fontSize: "3xl", fontWeight: "bold", _hover: { textDecoration: "none" }, justifyContent: "space-between", onClick: f2, h: "fit-content" }, (null == o2 ? void 0 : o2.id) && { "data-id": "mobile-nav-item-".concat(o2.id) }, o2.children ? { href: "#", as: void 0, rightIcon: (0, t.jsx)(x.f, { icon: c2 ? v.D : s2 ? v.H : v.t, fixedWidth: true, size: "xs" }) } : { href: o2.href, as: m.f }, { children: (0, t.jsx)(u.f, { as: "h6", fontWeight: "semibold", children: o2.label }) })), c2 && (0, t.jsx)(b.f, { direction: "column", spacing: 3, w: "100%", py: 4, px: 0, children: null == (n2 = o2.children) ? void 0 : n2.map(function(e3, n3) {
      return (0, t.jsx)(O, { item: e3 }, n3);
    }) })] });
  }, I = function(e2) {
    var n2 = e2.items, r2 = e2.rtlEnabled;
    return (0, t.jsx)(b.f, { direction: "column", spacing: 3, mt: 6, w: "100%", divider: (0, t.jsx)(s.f, { borderColor: "white" }), children: n2.map(function(e3, n3) {
      return (0, t.jsx)(_, { item: e3, rtlEnabled: r2 }, n3);
    }) });
  }, N = function(e2) {
    var n2 = e2.languageSwitcherComponent, r2 = e2.isLoggedIn, i2 = e2.rtlEnabled, o2 = void 0 !== i2 && i2, s2 = e2.navItems, u2 = e2.homeUrl, p2 = e2.userButtons, y2 = e2.isTransparent, k2 = (0, g.f)(), T2 = k2.isOpen, j2 = k2.onToggle, O2 = k2.onClose, _2 = void 0 !== y2 && y2 && !T2;
    return (0, t.jsx)(f.f, { display: { base: "flex", lg: "none" }, height: E.f, bg: _2 ? "transparent" : "whiteAlpha.800", backdropFilter: _2 ? "none" : "blur(10px)", transition: "background-color 0.2s ease-in-out", py: 0.5, alignItems: "center", position: "fixed", w: "100%", top: "auto", zIndex: T2 ? "var(--chakra-zIndices-modalPopover)" : "popover", "data-mobile-header": true, children: (0, t.jsx)(w.f, { children: (0, t.jsxs)(f.f, { width: "100%", justifyContent: "space-between", alignItems: "center", gap: 2, children: [(0, t.jsx)(m.f, { href: u2, "data-id": "mobile-header-logo", children: (0, t.jsx)(S.f, { w: "130px", fillColorOverride: _2 ? "white" : void 0 }) }), (0, t.jsx)(h.f, {}), (0, t.jsxs)(C.f, { isDark: _2, children: [!T2 && n2, (0, t.jsx)(L, { isOpen: T2, "aria-label": "Toggle menu", onClick: j2 })] }), (0, t.jsx)(l.S, { placement: "top", isOpen: T2, onClose: O2, size: "full", preserveScrollBarGap: true, children: (0, t.jsx)(d.f, { bg: "gradient.white-to-blue", backdropFilter: "blur(10px)", maxH: "100%", children: (0, t.jsx)(c.f, { mt: E.f, p: "4", overflowY: "auto", children: (0, t.jsxs)(b.f, { spacing: 4, minH: "100%", justifyContent: "space-between", w: "100%", children: [(0, t.jsx)(I, { items: s2, rtlEnabled: o2 }), (0, t.jsx)(h.f, {}), (0, t.jsx)(b.f, { direction: "column", spacing: 2, w: "100%", children: void 0 !== r2 && r2 ? (0, t.jsx)(a.f, { w: "100%", size: "lg", rightIcon: (0, t.jsx)(x.f, { icon: o2 ? v.O : v.s, fixedWidth: true }), as: m.f, href: p2.goToApp.href, "data-id": "mobile-nav-item-".concat(p2.goToApp.id), children: p2.goToApp.label }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(a.f, { size: "lg", variant: "solid", as: m.f, href: p2.signup.href, "data-id": "mobile-nav-item-".concat(p2.signup.id), children: p2.signup.label }), (0, t.jsx)(a.f, { size: "lg", variant: "plain", as: m.f, href: p2.login.href, "data-id": "mobile-nav-item-".concat(p2.login.id), children: p2.login.label })] }) })] }) }) }) })] }) }) });
  }, A = function(e2) {
    var t2 = (0, r.J)((0, k.useState)(false), 2), n2 = t2[0], i2 = t2[1];
    return (0, k.useEffect)(function() {
      if (e2) {
        var t3 = function() {
          return i2(window.scrollY > 8);
        };
        return t3(), window.addEventListener("scroll", t3, { passive: true }), function() {
          return window.removeEventListener("scroll", t3);
        };
      }
    }, [e2]), n2;
  };
  e.s(["f", 0, function(e2) {
    var r2 = e2.languageSwitcherComponent, i2 = e2.isLoggedIn, a2 = void 0 !== i2 && i2, o2 = e2.rtlEnabled, s2 = void 0 !== o2 && o2, l2 = e2.homeUrl, c2 = e2.navItems, d2 = e2.userButtons, f2 = e2.transparentAtTop, u2 = void 0 !== f2 && f2, p2 = A(u2), m2 = u2 && !p2;
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(N, { languageSwitcherComponent: r2, isLoggedIn: a2, navItems: c2, rtlEnabled: s2, homeUrl: l2, userButtons: d2, isTransparent: m2 }), (0, t.jsx)(n.f, { languageSwitcherComponent: r2, isLoggedIn: a2, navItems: c2.filter(function(e3) {
      return !e3.mobileOnly;
    }), rtlEnabled: s2, homeUrl: l2, userButtons: d2, isTransparent: m2 })] });
  }], 15521), e.s([], 654433);
  var P = { en: "en-us", bg: "bg-bg", cs: "cs-cz", da: "da-dk", de: "de-de", el: "el-gr", es: "es-es", et: "et-ee", fi: "fi-fi", fr: "fr-fr", he: "he-il", hu: "hu-hu", id: "id-id", it: "it-it", ja: "ja-jp", ko: "ko-kr", lt: "lt-lt", lv: "lv-lv", nl: "nl-nl", no: "no-no", pl: "pl-pl", "pt-br": "pt-br", ro: "ro-ro", ru: "ru-ru", sl: "sl-si", sv: "sv-se", th: "th-th", tl: "tl-ph", tr: "tr-tr", vi: "vi-vn", "zh-cn": "zh-cn", "zh-tw": "zh-tw" }, D = { he: "iw", uk: "ua", tl: "fil" }, B = /* @__PURE__ */ new Set(["en", "ar", "fa", "he", "kn", "sq", "ur", "uz"]);
  e.s(["f", 0, function(e2) {
    var n2, r2, a2, o2, s2 = e2.locale, l2 = e2.heading, c2 = e2.appleAltText, d2 = e2.googleAltText, f2 = (a2 = null != (n2 = P[s2]) ? n2 : "en-us", o2 = null != (r2 = D[s2]) ? r2 : s2, { appleBadge: "https://static.gamma.app/images/app-store-badges/app-store-badge-".concat(a2, ".svg"), googleBadge: "https://play.google.com/intl/en_us/badges/static/images/badges/".concat(o2, "_badge_web_generic.png") }), p2 = f2.appleBadge, h2 = f2.googleBadge, y2 = B.has(s2);
    return (0, t.jsxs)(b.f, { spacing: 5, color: "moonbeam.50", fontSize: "md", order: -1, gridColumn: { base: "span 2", lg: "auto" }, children: [(0, t.jsx)(u.f, { as: "h3", size: "md", fontWeight: "bold", color: "moonbeam.50", children: l2 }), (0, t.jsxs)(b.f, { spacing: 1, direction: { base: "row", lg: "column" }, alignItems: { base: "center", lg: "flex-start" }, children: [(0, t.jsx)(m.f, { href: "https://apps.apple.com/us/app/gamma-app/id6768404578", target: "_blank", rel: "noopener noreferrer", display: "block", width: { base: "auto", lg: "135px" }, children: (0, t.jsx)(i.f, { as: "img", src: p2, alt: c2, display: "block", height: { base: "40px", lg: "auto" }, width: { base: "auto", lg: "100%" } }) }), (0, t.jsx)(i.f, { overflow: "hidden", borderRadius: "7px", width: { base: y2 ? "135px" : "auto", lg: "135px" }, height: "40px", children: (0, t.jsx)(m.f, { href: "https://play.google.com/store/apps/details?id=app.gamma.mobile", target: "_blank", rel: "noopener noreferrer", display: "block", children: (0, t.jsx)(i.f, { as: "img", src: h2, alt: d2, display: "block", maxWidth: "none", width: { base: y2 ? "155px" : "auto", lg: y2 ? "155px" : "100%" }, height: { base: y2 ? "60px" : "52px", lg: "auto" }, marginInlineStart: y2 ? "-10px" : "0", marginTop: y2 ? "-10px" : "-6px" }) }) })] })] });
  }], 658364);
  var M = e.i(66657), z = e.i(233924), R = e.i(628996), $ = e.i(427001), K = e.i(216912), H = e.i(244180);
  let [F, W] = (0, z.f)({ name: "ListStylesContext", errorMessage: `useListStyles returned is 'undefined'. Seems you forgot to wrap the components in "<List />" ` }), q = (0, K.f)(function(e2, n2) {
    let r2 = (0, H.T)("List", e2), { children: i2, styleType: a2 = "none", stylePosition: s2, spacing: l2, ...c2 } = (0, M.f)(e2), d2 = (0, R.f)(i2);
    return (0, t.jsx)(F, { value: r2, children: (0, t.jsx)(o.f.ul, { ref: n2, listStyleType: a2, listStylePosition: s2, role: "list", __css: { ...r2.container, ...l2 ? { "& > *:not(style) ~ *:not(style)": { mt: l2 } } : {} }, ...c2, children: d2 }) });
  });
  q.displayName = "List";
  let Y = (0, K.f)((e2, n2) => {
    let { as: r2, ...i2 } = e2;
    return (0, t.jsx)(q, { ref: n2, as: "ol", styleType: "decimal", marginStart: "1em", ...i2 });
  });
  Y.displayName = "OrderedList";
  let U = (0, K.f)(function(e2, n2) {
    let { as: r2, ...i2 } = e2;
    return (0, t.jsx)(q, { ref: n2, as: "ul", styleType: "initial", marginStart: "1em", ...i2 });
  });
  U.displayName = "UnorderedList";
  let G = (0, K.f)(function(e2, n2) {
    let r2 = W();
    return (0, t.jsx)(o.f.li, { ref: n2, ...e2, __css: r2.item });
  });
  G.displayName = "ListItem";
  let V = (0, K.f)(function(e2, n2) {
    let r2 = W();
    return (0, t.jsx)($.f, { ref: n2, role: "presentation", ...e2, __css: r2.icon });
  });
  V.displayName = "ListIcon", e.s(["S", 0, q, "N", 0, V, "I", 0, G, "M", 0, Y, "$", 0, U], 346037), e.s(["f", 0, function(e2) {
    var n2 = e2.linkGroup, i2 = n2.url ? (0, t.jsx)(m.f, { href: n2.url, color: "moonbeam.50", children: n2.category }) : n2.category;
    return (0, t.jsxs)(b.f, { spacing: 5, color: "moonbeam.50", fontSize: "md", children: [(0, t.jsx)(u.f, { as: "h3", size: "md", fontWeight: "bold", color: "moonbeam.50", children: i2 }), (0, t.jsx)(U, { listStyleType: "none", margin: 0, spacing: 2, children: n2.items.map(function(e3, n3) {
      return (0, t.jsx)(G, { children: (0, t.jsx)(m.f, (0, r.u)({ href: null == e3 ? void 0 : e3.url, color: "moonbeam.50", onClick: null == e3 ? void 0 : e3.onClick, target: null == e3 ? void 0 : e3.target }, (null == e3 ? void 0 : e3.id) && { "data-id": "footer-link-".concat(e3.id) }, { children: e3.text })) }, n3);
    }) })] });
  }], 280797);
}, 306813, 462678, 57612, 330186, (e) => {
  "use strict";
  e.i(935829);
  var t = e.i(64111);
  e.i(654433), e.i(658364), e.i(280797);
  var n = e.i(391398), r = e.i(402818), i = e.i(613616), a = e.i(818315), o = e.i(641099), s = e.i(918228), l = e.i(887527), c = e.i(191788), d = e.i(189280), f = e.i(428683), u = e.i(304521), p = function(e2) {
    return e2 / 180 * Math.PI;
  }, m = function(e2, t2) {
    return e2 + Math.random() * (t2 - e2);
  }, h = [{ speed: 0.015, scale: 0.2, count: 320 }, { speed: 0.03, scale: 0.5, count: 50 }, { speed: 0.05, scale: 0.75, count: 30 }], b = { min: 15, max: 20 }, y = 0.01, g = 0.01, v = 2e3, x = 500, k = 3, S = 5, w = 2, E = "rgb(255, 255, 255)", C = { amount: 1, speed: 1e-3 }, T = (function() {
    function e2(e3, t2, n2, r2, i2) {
      void 0 === i2 && (i2 = 1), this.x = 0, this.y = 0, this.vx = 0, this.vy = 0, this.radius = 0, this.x = e3, this.y = t2, this.vx = Math.cos(r2) * n2, this.vy = Math.sin(r2) * n2, this.radius = w * i2, this.twinkleOffset = Math.random() * Math.PI * 2;
    }
    return e2.prototype.getSpeed = function() {
      return Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    }, e2.prototype.setSpeed = function(e3) {
      var t2 = this.getHeading();
      this.vx = Math.cos(t2) * e3, this.vy = Math.sin(t2) * e3;
    }, e2.prototype.getHeading = function() {
      return Math.atan2(this.vy, this.vx);
    }, e2.prototype.setHeading = function(e3) {
      var t2 = this.getSpeed();
      this.vx = Math.cos(e3) * t2, this.vy = Math.sin(e3) * t2;
    }, e2.prototype.update = function() {
      this.x += this.vx, this.y += this.vy;
    }, e2.prototype.draw = function(e3) {
      var t2 = 1;
      C.amount > 0 && (t2 = 1 - (0.5 * Math.sin(Date.now() * C.speed + this.twinkleOffset) + 0.5) * C.amount), e3.fillStyle = (0, u.default)(E).setAlpha(t2).toRgbString(), e3.beginPath(), e3.arc(this.x, this.y, this.radius, 0, 2 * Math.PI, false), e3.fill();
    }, e2;
  })(), j = (function(e2) {
    function t2(t3, n2, r2, i2) {
      var a2 = e2.call(this, t3, n2, r2, i2) || this;
      return a2.opacity = 0, a2.trailLengthDelta = 0, a2.isSpawning = true, a2.isDying = false, a2.isDead = false, a2.radius = k, a2;
    }
    return (0, d.w)(t2, e2), t2.prototype.update = function() {
      e2.prototype.update.call(this), this.isSpawning && (this.opacity += y, this.opacity >= 1 && (this.isSpawning = false)), this.isDying && (this.opacity -= y, this.opacity <= 0 && (this.isDying = false, this.isDead = true)), this.trailLengthDelta += g;
    }, t2.prototype.draw = function(e3) {
      if (!(this.opacity <= 0)) {
        var t3, n2, r2 = this.x, i2 = this.y, a2 = { x: r2 + (t3 = -(500 * this.trailLengthDelta)) * Math.cos(n2 = this.getHeading()), y: i2 + t3 * Math.sin(n2) }, o2 = (0, u.default)(E).setAlpha(this.opacity).toRgbString();
        e3.fillStyle = o2;
        var s2 = S;
        e3.beginPath(), e3.moveTo(r2 - 1, i2 + 1), e3.lineTo(r2, i2 + s2), e3.lineTo(r2 + 1, i2 + 1), e3.lineTo(r2 + s2, i2), e3.lineTo(r2 + 1, i2 - 1), e3.lineTo(r2, i2 + 1), e3.lineTo(r2, i2 - s2), e3.lineTo(r2 - 1, i2 - 1), e3.lineTo(r2 - s2, i2), e3.lineTo(r2 - 1, i2 + 1), e3.lineTo(r2 - s2, i2), e3.closePath(), e3.fill(), e3.fillStyle = o2, e3.beginPath(), e3.moveTo(r2 - 1, i2 - 1), e3.lineTo(a2.x, a2.y), e3.lineTo(r2 + 1, i2 + 1), e3.closePath(), e3.fill();
      }
    }, t2.prototype.kill = function() {
      this.isDying = true;
    }, t2;
  })(T), L = (function() {
    function e2(e3, t2, n2) {
      void 0 === n2 && (n2 = true), this.stars = [], this.shootingStars = [], this.animationFrameId = 0, this.shootingStarIntervalId = null, this.canvas = e3, this.context = t2, this.showShootingStars = n2, this.handleResize = this.handleResize.bind(this), this.update = this.update.bind(this), this.createShootingStar = this.createShootingStar.bind(this);
    }
    return e2.prototype.initialize = function() {
      this.handleResize(), window.addEventListener("resize", this.handleResize), this.animationFrameId = requestAnimationFrame(this.update), this.showShootingStars && (this.shootingStarIntervalId = window.setInterval(this.createShootingStar, v));
    }, e2.prototype.cleanup = function() {
      window.removeEventListener("resize", this.handleResize), this.shootingStarIntervalId && clearInterval(this.shootingStarIntervalId), cancelAnimationFrame(this.animationFrameId);
    }, e2.prototype.handleResize = function() {
      this.canvas.width = this.canvas.offsetWidth, this.canvas.height = this.canvas.offsetHeight, this.initStars();
    }, e2.prototype.initStars = function() {
      var e3 = this;
      this.stars = [], this.shootingStars = [];
      var t2 = this.canvas.width, n2 = this.canvas.height;
      h.forEach(function(r2) {
        for (var i2 = 0; i2 < r2.count; i2++) {
          var a2 = new T(m(0, t2), m(0, n2), r2.speed, p(145), r2.scale);
          e3.stars.push(a2);
        }
      });
    }, e2.prototype.createShootingStar = function() {
      var e3 = this.canvas.width, t2 = this.canvas.height, n2 = new j(m(e3 / 2, e3), m(0, t2 / 2), m(b.min, b.max), p(145));
      this.shootingStars.push(n2), setTimeout(function() {
        n2.kill();
      }, x);
    }, e2.prototype.update = function() {
      var e3 = this, t2 = this.canvas.width, n2 = this.canvas.height;
      this.context.clearRect(0, 0, t2, n2), this.context.fillStyle = "rgba(40, 42, 58, 0)", this.context.fillRect(0, 0, t2, n2), this.stars.forEach(function(r2) {
        r2.update(), r2.draw(e3.context), r2.x > t2 && (r2.x = 0), r2.x < 0 && (r2.x = t2), r2.y > n2 && (r2.y = 0), r2.y < 0 && (r2.y = n2);
      }), this.shootingStars.forEach(function(t3) {
        t3.update(), t3.draw(e3.context);
      }), this.shootingStars = this.shootingStars.filter(function(e4) {
        return !e4.isDead;
      }), this.animationFrameId = requestAnimationFrame(this.update);
    }, e2;
  })(), O = function(e2) {
    var t2 = e2.width, r2 = e2.height, i2 = e2.position, a2 = e2.zIndex, o2 = e2.sx, s2 = e2.showShootingStars, l2 = void 0 === s2 || s2, d2 = (0, c.useRef)(null), u2 = (0, c.useRef)(null);
    return (0, c.useEffect)(function() {
      var e3 = d2.current;
      if (e3) {
        var t3 = e3.getContext("2d");
        if (t3) {
          var n2 = new L(e3, t3, l2);
          return u2.current = n2, n2.initialize(), function() {
            u2.current && u2.current.cleanup();
          };
        }
      }
    }, []), (0, n.jsx)(f.f, { display: { base: "none", md: "block" }, as: "canvas", ref: d2, w: void 0 === t2 ? "100%" : t2, h: void 0 === r2 ? "50%" : r2, position: void 0 === i2 ? "absolute" : i2, zIndex: void 0 === a2 ? 0 : a2, top: 0, left: 0, sx: o2 });
  };
  e.s(["f", 0, O], 462678), e.s(["f", 0, function(e2) {
    var d2 = e2.children, f2 = e2.languageSwitcher, u2 = e2.bg, p2 = (/* @__PURE__ */ new Date()).getFullYear(), m2 = c.default.Children.count(d2);
    return (0, n.jsxs)(i.f, { py: { base: 12, lg: 24 }, bg: void 0 === u2 ? "gradient.deepocean-blue" : u2, position: "relative", children: [(0, n.jsx)(i.f, { display: { base: "flex", md: "block" }, height: "33%", w: "100%", position: "absolute", zIndex: 0, top: 0, opacity: 0.5, transform: "translateY(-50%)", sx: { maskImage: "linear-gradient(to top, transparent, black 50%)", mixBlendMode: "lighten" }, bgImage: "https://static.gamma.app/images/ui/footer-stars-82521177.jpg" }), (0, n.jsx)(O, { height: "50%", position: "absolute", zIndex: 0, sx: { maskImage: "linear-gradient(to top, transparent, black 50%)", mixBlendMode: "lighten", pointerEvents: "none" } }), (0, n.jsx)(t.f, { children: (0, n.jsxs)(s.f, { w: "100%", spacing: 12, children: [(0, n.jsx)(a.f, { src: "https://static.gamma.app/images/ui/footer-logo-gradient-565fc8e9.svg", alt: "Footer Logo Gradient", opacity: 0.9, blendMode: "soft-light" }), (0, n.jsx)(r.f, { borderColor: "sky.300" }), (0, n.jsx)(o.f, { columns: { base: 2, lg: m2 }, spacing: 12, w: "100%", children: d2 }), (0, n.jsxs)(s.f, { direction: { base: "column" }, alignItems: "flex-end", w: "100%", spacing: 12, children: [(0, n.jsxs)(l.f, { fontSize: "sm", color: "moonbeam.50", children: ["\xA9 ", p2, " Gamma Tech, Inc."] }), f2 && f2] })] }) })] });
  }], 57612);
  var _ = e.i(969641), I = e.i(676828), N = e.i(382167);
  e.s(["f", 0, function(e2) {
    var r2 = e2.heading, o2 = e2.ctaText, l2 = e2.ctaLink;
    return (0, n.jsxs)(i.f, { w: "100%", minH: "max(30vh, 300px)", direction: "column", bg: "url(https://static.gamma.app/images/ui/nightsky-bg-0cbb9393.jpg)", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", pt: { base: 12, lg: 16 }, gap: 12, justifyContent: "space-between", children: [(0, n.jsx)(t.f, { alignContent: "center", children: (0, n.jsxs)(s.f, { alignItems: "center", spacing: { base: 6, lg: 10 }, children: [(0, n.jsx)(I.f, { textAlign: "center", color: "white", fontSize: { base: "4xl", lg: "6xl" }, fontWeight: "medium", children: r2 }), (0, n.jsx)(_.f, { "data-id": "bottom-cta-button", variant: "plain", px: 12, size: "lg", as: N.f, href: l2, children: o2 })] }) }), (0, n.jsx)(a.f, { srcSet: "https://static.gamma.app/images/ui/imagine@1x-dbbe651c.png 1441w, https://static.gamma.app/images/ui/imagine@2x-6cf456c9.png 2881w, https://static.gamma.app/images/ui/imagine@3x-77cd08e5.png 4000w", sizes: "100vw", objectFit: "contain" })] });
  }], 330186), e.s([], 306813);
}, 209971, (e) => {
  "use strict";
  var t = e.i(189280), n = e.i(391398), r = e.i(428683), i = e.i(24790), a = e.i(52307), o = e.i(387451), s = e.i(281107), l = e.i(279920), c = e.i(285256), d = e.i(613616), f = e.i(676828), u = e.i(344233), p = e.i(887527), m = e.i(892194), h = e.i(756812), b = e.i(989234), y = e.i(191788), g = function(e2) {
    return "calc(calc(100vh - calc(100vh - 100%)) - ".concat(e2, "rem)");
  }, v = function(e2) {
    var r2 = e2.topMargin, i2 = e2.fullHeight, a2 = e2.drawerContentProps, l2 = e2.children, c2 = (0, y.useRef)(null), f2 = (0, t.J)((0, y.useState)(null), 2), u2 = f2[0], p2 = f2[1], m2 = (0, t.J)((0, y.useState)(false), 2), h2 = m2[0], b2 = m2[1];
    (0, y.useLayoutEffect)(function() {
      var e3 = c2.current;
      if (e3) {
        p2(e3.offsetHeight);
        var t2 = new ResizeObserver(function() {
          return p2(e3.offsetHeight);
        });
        t2.observe(e3);
        var n2 = requestAnimationFrame(function() {
          return b2(true);
        });
        return function() {
          t2.disconnect(), cancelAnimationFrame(n2);
        };
      }
    }, []);
    var v2 = "calc(100dvh - ".concat(r2, "rem)");
    return (0, n.jsx)(s.f, (0, t.u)({ p: 0, h: null === u2 ? "auto" : "".concat(u2, "px"), maxH: g(r2), overflow: "hidden", borderTopRadius: "xl", transition: h2 ? "height 0.25s ease-out" : "none", sx: { "@media (prefers-reduced-motion: reduce)": { transition: "none" } } }, a2, { children: (0, n.jsx)(o.f, { p: 0, background: "0 none", overflow: "hidden", flex: "none", children: (0, n.jsx)(d.f, { ref: c2, direction: "column", maxH: v2, h: i2 ? v2 : void 0, children: l2 }) }) }));
  };
  e.s(["J", 0, function(e2) {
    var r2 = e2.isOpen, i2 = e2.onClose, l2 = e2.topMargin, d2 = void 0 === l2 ? 1 : l2, f2 = e2.drawerProps, u2 = e2.drawerContentProps, p2 = e2.fitContent, m2 = e2.fullHeight, h2 = e2.children;
    return (0, n.jsxs)(a.S, (0, t.u)({ isOpen: r2, placement: "bottom", onClose: i2, blockScrollOnMount: true }, f2, { children: [(0, n.jsx)(c.f, {}), void 0 !== p2 && p2 ? (0, n.jsx)(v, { topMargin: d2, fullHeight: void 0 !== m2 && m2, drawerContentProps: u2, children: h2 }) : (0, n.jsx)(s.f, (0, t.u)({ p: 0, h: g(d2), borderTopRadius: "xl" }, u2, { children: (0, n.jsx)(o.f, { p: 0, background: "0 none", children: h2 }) }))] }));
  }, "U", 0, function(e2) {
    var t2 = e2.title, a2 = e2.subtitle, o2 = e2.onClose, s2 = e2.closeLabel, c2 = e2.onBack, y2 = e2.backLabel, g2 = (0, m.W)("gray.600", "gray.400");
    return (0, n.jsxs)(d.f, { align: "center", gap: 2, px: 4, pt: 4, pb: 2, flexShrink: 0, "data-testid": "mobile-drawer-header", children: [(0, n.jsx)(r.f, { w: 8, flexShrink: 0, children: c2 && (0, n.jsx)(u.f, { icon: (0, n.jsx)(b.f, { icon: h.o }), "aria-label": null != y2 ? y2 : "", variant: "ghost", size: "sm", onClick: c2, _rtl: { transform: "scaleX(-1)" } }) }), (0, n.jsxs)(r.f, { flex: 1, minW: 0, textAlign: "center", children: [(0, n.jsx)(l.f, { p: 0, children: (0, n.jsx)(f.f, { size: "md", noOfLines: 1, children: t2 }) }), a2 && (0, n.jsx)(p.f, { fontSize: "sm", color: g2, noOfLines: 1, children: a2 })] }), (0, n.jsx)(r.f, { w: 8, flexShrink: 0, children: (0, n.jsx)(i.f, { "aria-label": s2, onClick: o2, "data-testid": "mobile-drawer-close-button" }) })] });
  }]);
}, 880091, 78608, 451910, 649543, 661e3, 477323, (e) => {
  "use strict";
  var t = e.i(189280), n = e.i(391398), r = e.i(865799), i = e.i(428683), a = e.i(818315), o = e.i(498817), s = e.i(198311), l = e.i(191788);
  e.i(253120);
  var c = e.i(896620), d = s.f.create(i.f), f = (0, l.forwardRef)(function(e2, i2) {
    var s2 = e2.src, l2 = e2.fallbackSrc, f2 = e2.shouldShow, u2 = e2.isDark, p2 = e2.onClick, m2 = e2.tooltip, h2 = e2.label, b2 = (0, t.z)(e2, ["src", "fallbackSrc", "shouldShow", "isDark", "onClick", "tooltip", "label"]), y = (0, n.jsxs)(d, (0, t.u)({ ref: i2, position: "relative", zIndex: "tooltip", cursor: p2 ? "pointer" : void 0, pointerEvents: p2 ? void 0 : "none", onClick: p2 || void 0, initial: { opacity: 0 }, animate: { opacity: 1, transition: { delay: 0.25, duration: 0.2 } }, exit: { opacity: 0 }, transition: { duration: 0.2 } }, b2, { children: [(0, n.jsx)(a.f, { src: s2, fallbackSrc: l2, w: "300px", shadow: "lg", border: "1px solid", borderColor: void 0 !== u2 && u2 ? "gray.600" : "gray.200", borderRadius: "md" }), h2 && (0, n.jsx)(r.f, { position: "absolute", bottom: 5, right: 5, colorScheme: "gray", children: h2 })] }));
    return (0, n.jsx)(o.f, { children: (void 0 === f2 || f2) && (m2 ? (0, n.jsx)(c.f, { label: m2, children: y }) : y) });
  });
  f.displayName = "ScreenshotPreview", e.s(["f", 0, f], 880091);
  var u = e.i(244180);
  e.s(["f", 0, function(e2) {
    var r2 = e2.variant, a2 = (0, t.z)(e2, ["variant"]), o2 = (0, u.y)("SectionTitle", { variant: r2 });
    return (0, n.jsx)(i.f, (0, t.u)({ as: "p", __css: o2 }, a2));
  }], 78608);
  var p = e.i(918228), m = e.i(887527);
  e.s(["f", 0, function(e2) {
    var t2 = e2.label, r2 = e2.description;
    return (0, n.jsxs)(p.f, { spacing: "0", children: [(0, n.jsx)(m.f, { children: t2 }), (0, n.jsx)(m.f, { fontSize: "xs", color: "gray.400", children: r2 })] });
  }], 451910);
  var h = function(e2) {
    var t2 = e2.fillColor;
    return (0, n.jsxs)("svg", { id: "Layer_1", xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 1111 192", style: { fill: t2 }, children: [(0, n.jsx)("path", { d: "M47.2,14.4c-14.4,8.2-26,19.6-34.4,33.6C4.3,62.1,0,77.7,0,94.3s4.3,32.2,12.7,46.3c8.5,14.1,20,25.4,34.4,33.6,14.4,8.2,30.4,12.4,47.7,12.4h69.8v-112.5h-81v39.1h38.2v31.8h-25.6c-9.1,0-17.6-2.3-25.2-6.9-7.6-4.6-13.8-10.8-18.3-18.4-4.5-7.7-6.7-16.2-6.7-25.3s2.3-17.7,6.7-25.3c4.5-7.7,10.6-13.9,18.3-18.4,7.6-4.6,16.1-6.9,25.2-6.9h68.5V2h-69.8c-17.3,0-33.3,4.2-47.7,12.4h0Z" }), (0, n.jsx)("path", { d: "M267.6.2c-42.7,0-77.4,34.8-77.4,77.6v108.8h42v-54.6h70.8v54.6h42v-108.8c0-42.8-34.7-77.6-77.4-77.6ZM303,93h-70.8v-15.3c0-19.6,15.9-35.5,35.4-35.5s35.4,15.9,35.4,35.5v15.3Z" }), (0, n.jsx)("path", { d: "M576.4,0c-32.1,0-58.2,26.2-58.2,58.4v74.2c0,8.7-7,15.7-15.7,15.7s-15.7-7-15.7-15.7V58.5c0-32.2-26.1-58.4-58.2-58.4s-58.2,26.2-58.2,58.4v128.2h42.6V58.5c0-8.7,7-15.7,15.7-15.7s15.7,7,15.7,15.7v74.1c0,32.2,26.1,58.4,58.2,58.4s58.2-26.2,58.2-58.4V58.4c0-8.7,7-15.7,15.7-15.7s15.7,7,15.7,15.7v128.3h42.6V58.4c0-32.2-26.1-58.4-58.2-58.4h0Z" }), (0, n.jsx)("path", { d: "M1033.1.3c-42.7,0-77.4,34.8-77.4,77.6v108.8h42v-54.6h70.8v54.6h42v-108.8c0-42.8-34.7-77.6-77.4-77.6ZM1068.5,93.2h-70.8v-15.3c0-19.6,15.9-35.5,35.4-35.5s35.4,15.9,35.4,35.5v15.3Z" }), (0, n.jsx)("path", { d: "M872,0c-32.1,0-58.2,26.2-58.2,58.4v74.2c0,8.7-7,15.7-15.7,15.7s-15.7-7-15.7-15.7V58.4c0-32.2-26.1-58.4-58.2-58.4s-58.2,26.2-58.2,58.4v128.3h42.6V58.4c0-8.7,7-15.7,15.7-15.7s15.7,7,15.7,15.7v74.2c0,32.2,26.1,58.4,58.2,58.4s58.2-26.2,58.2-58.4V58.4c0-8.7,7-15.7,15.7-15.7s15.7,7,15.7,15.7v128.3h42.6V58.4c0-32.2-26.1-58.4-58.2-58.4Z" })] });
  };
  e.s(["f", 0, function(e2) {
    var t2 = e2.colorMode, r2 = e2.w, a2 = e2.fillColorOverride;
    return (0, n.jsx)(i.f, { w: void 0 === r2 ? "120px" : r2, children: (0, n.jsx)(h, { fillColor: null != a2 ? a2 : "light" === (void 0 === t2 ? "light" : t2) ? "var(--chakra-colors-deepocean-950)" : "rgba(255, 255, 255, 0.1)" }) });
  }], 649543);
  var b = function(e2) {
    var t2 = e2.colorMode;
    return (0, n.jsxs)("svg", { id: "Layer_1", xmlns: "http://www.w3.org/2000/svg", version: "1.1", viewBox: "0 0 222 332", children: [(0, n.jsx)("path", { style: { fill: "var(--chakra-colors-sky-300)" }, d: "M189.5,303.9c-5.3-4.3-12-6.6-18.5-8.5-15.8-4.4-32.2-6.1-48.5-6.2h0s0,0,0,0,0,0,0,0h0c-16.3,0-32.7,1.8-48.5,6.2-6.5,1.9-13.1,4.2-18.5,8.5-9.7,8.7,2.3,16.3,10.2,19.1,18.1,6.6,37.6,8.9,56.7,8.9h0s0,0,0,0h0c19.2,0,38.7-2.3,56.7-8.9,7.9-2.8,19.9-10.4,10.2-19.1Z" }), (0, n.jsx)("path", { style: { fill: "light" === (void 0 === t2 ? "light" : t2) ? "var(--chakra-colors-deepocean-950)" : "var(--chakra-colors-sky-300)" }, d: "M44,38.5c-16,12.9-28,29-35.6,47.8C.7,105.2-1.5,125.1,1.7,145.5c3.2,20.3,11.5,38.6,24.6,54.2,13.1,15.6,29.4,27.2,48.6,34.5,19.2,7.3,39.7,9.3,60.8,5.9l85.4-13.5-21.8-137.7-99.1,15.7,7.6,47.8,46.7-7.4,6.2,38.9-31.4,5c-11.1,1.8-22,.6-32.2-3.5-10.2-4.1-19-10.5-25.9-19-6.9-8.5-11.4-18.5-13.1-29.7-1.8-11.2-.6-22,3.3-32.3,4-10.2,10.3-19,18.8-26.1,8.5-7.1,18.4-11.5,29.5-13.3l83.8-13.3L185.4.6l-85.4,13.5c-21.1,3.3-40,11.6-56,24.4h0s0,0,0,0Z" })] });
  };
  e.s(["f", 0, function(e2) {
    var t2 = e2.w, r2 = e2.colorMode;
    return (0, n.jsx)(i.f, { w: void 0 === t2 ? "120px" : t2, children: (0, n.jsx)(b, { colorMode: void 0 === r2 ? "light" : r2 }) });
  }], 661e3), e.s([], 477323);
}, 600280, 896620, 756812, 989234, 315261, 253120, 662727, (e) => {
  "use strict";
  var t, n, r, i, a, o, s, l, c = e.i(189280), d = e.i(391398), f = e.i(743373), u = e.i(428683), p = e.i(935020), m = e.i(17615), h = e.i(306841), b = e.i(891494), y = e.i(882255), g = e.i(50034), v = e.i(358003), x = e.i(18571), k = e.i(216912), S = e.i(244180), w = e.i(16120), E = e.i(571838), C = e.i(66657), T = e.i(95201), j = e.i(173899), L = e.i(172621), O = e.i(498817), _ = e.i(198311), I = e.i(191788), N = e.i(801356), A = e.i(98398), P = e.i(418588), D = e.i(406112), B = e.i(782652), M = e.i(966033), z = e.i(897325), R = e.i(467868), $ = e.i(455902), K = e.i(981836), H = { exit: { scale: 0.85, opacity: 0, transition: { opacity: { duration: 0.15, ease: "easeInOut" }, scale: { duration: 0.2, ease: "easeInOut" } } }, enter: { scale: 1, opacity: 1, transition: { opacity: { ease: "easeOut", duration: 0.2 }, scale: { duration: 0.2, ease: [0.175, 0.885, 0.4, 1.1] } } } }, F = (0, v.f)(_.f.div), W = (0, k.f)(function(e10, t10) {
    var n2, r2, i2, a2, o2, s2, l2, f2, u2, k2, _2, W2, q2, Y2, U2, G2, V2, X2, Z2, J2, Q2, ee2, et2, en2, er2, ei2, ea2, eo2, es2, el2, ec2, ed2, ef2, eu2, ep2, em2, eh2, eb2, ey2, eg2, ev2, ex2, ek2, eS2, ew2, eE2, eC2, eT2 = (0, S.y)("Tooltip", e10), ej2 = (0, C.f)(e10), eL2 = (0, w.f)(), eO2 = ej2.children, e_2 = ej2.label, eI2 = ej2.shortcut, eN2 = ej2.shouldWrapChildren, eA2 = ej2["aria-label"], eP2 = ej2.hasArrow, eD2 = ej2.bg, eB2 = ej2.portalProps, eM2 = ej2.allowMobileTouch, ez2 = ej2.isFocusable, eR2 = (0, c.z)(ej2, ["children", "label", "shortcut", "shouldWrapChildren", "aria-label", "hasArrow", "bg", "portalProps", "allowMobileTouch", "isFocusable"]), e$2 = (0, N.r)() && !eM2, eK2 = (0, N.r)() && eM2;
    eD2 && (eT2.bg = eD2, eT2[m.f.arrowBg.var] = (0, x.f)(eL2, "colors", eD2));
    var eH2 = (void 0 === (n2 = (0, c.u)((0, c.u)({}, eR2), { direction: eL2.direction })) && (n2 = {}), i2 = void 0 === (r2 = n2.openDelay) ? 0 : r2, o2 = void 0 === (a2 = n2.closeDelay) ? 0 : a2, l2 = void 0 === (s2 = n2.closeOnClick) || s2, f2 = n2.closeOnMouseDown, k2 = void 0 === (u2 = n2.closeOnPointerDown) ? f2 : u2, _2 = n2.onOpen, W2 = n2.onClose, q2 = n2.placement, Y2 = n2.id, U2 = n2.isOpen, G2 = n2.defaultIsOpen, X2 = void 0 === (V2 = n2.arrowSize) ? 10 : V2, Z2 = n2.arrowShadowColor, J2 = n2.arrowPadding, Q2 = n2.modifiers, ee2 = n2.isDisabled, et2 = n2.gutter, en2 = n2.offset, er2 = n2.direction, ei2 = (0, c.z)(n2, ["openDelay", "closeDelay", "closeOnClick", "closeOnMouseDown", "closeOnPointerDown", "onOpen", "onClose", "placement", "id", "isOpen", "defaultIsOpen", "arrowSize", "arrowShadowColor", "arrowPadding", "modifiers", "isDisabled", "gutter", "offset", "direction"]), eo2 = (ea2 = (0, D.f)({ isOpen: U2, defaultIsOpen: G2, onOpen: _2, onClose: W2 })).isOpen, es2 = ea2.onOpen, el2 = ea2.onClose, ed2 = (ec2 = (0, R.f)({ enabled: eo2, placement: q2, arrowPadding: J2, modifiers: Q2, gutter: et2, offset: en2, direction: er2 })).referenceRef, ef2 = ec2.getPopperProps, eu2 = ec2.getArrowInnerProps, ep2 = ec2.getArrowProps, em2 = (0, M.H)(Y2, "tooltip"), eh2 = I.useRef(null), eb2 = I.useRef(void 0), ey2 = I.useRef(void 0), eg2 = I.useCallback(function() {
      ee2 || (eb2.current = window.setTimeout(es2, i2));
    }, [ee2, es2, i2]), ev2 = I.useCallback(function() {
      eb2.current && clearTimeout(eb2.current), ey2.current = window.setTimeout(el2, o2);
    }, [o2, el2]), (ex2 = I.useRef(el2)).current = el2, I.useEffect(function() {
      ee2 && (eb2.current && clearTimeout(eb2.current), eo2 && ex2.current());
    }, [ee2, eo2]), ek2 = I.useCallback(function() {
      l2 && ev2();
    }, [l2, ev2]), eS2 = I.useCallback(function() {
      eo2 && k2 && ev2();
    }, [k2, ev2]), I.useCallback(function(e11) {
      eo2 && "Escape" === e11.key && ev2();
    }, [eo2, ev2]), I.useEffect(function() {
      return function() {
        clearTimeout(eb2.current), clearTimeout(ey2.current);
      };
    }, []), (0, B.f)(function() {
      return eh2.current;
    }, "pointerleave", ev2), ew2 = I.useCallback(function(e11, t11) {
      return void 0 === e11 && (e11 = {}), void 0 === t11 && (t11 = null), (0, c.u)((0, c.u)({}, e11), { ref: (0, z.Y)(eh2, t11, ed2), onPointerEnter: (0, $.c)(e11.onPointerEnter, function(e12) {
        "touch" !== e12.pointerType && eg2();
      }), onClick: (0, $.c)(e11.onClick, ek2), onPointerDown: (0, $.c)(e11.onPointerDown, eS2), onFocus: (0, $.c)(e11.onFocus, eg2), onBlur: (0, $.c)(e11.onBlur, ev2), "aria-describedby": eo2 ? em2 : void 0 });
    }, [eg2, ev2, eS2, eo2, em2, ek2, ed2]), eE2 = I.useCallback(function(e11, t11) {
      var n3;
      return void 0 === e11 && (e11 = {}), void 0 === t11 && (t11 = null), ef2((0, c.u)((0, c.u)({}, e11), { style: (0, c.u)((0, c.u)({}, e11.style), ((n3 = {})[m.f.arrowSize.var] = X2 ? (0, K.L)(X2) : void 0, n3[m.f.arrowShadowColor.var] = Z2, n3)) }), t11);
    }, [ef2, X2, Z2]), { isOpen: eo2, show: eg2, hide: ev2, getTriggerProps: ew2, getTooltipProps: I.useCallback(function(e11, t11) {
      return void 0 === e11 && (e11 = {}), void 0 === t11 && (t11 = null), (0, c.u)((0, c.u)((0, c.u)({ ref: t11 }, ei2), e11), { id: em2, role: "tooltip", style: (0, c.u)((0, c.u)({}, e11.style), { position: "relative", transformOrigin: m.f.transformOrigin.varRef }) });
    }, [ei2, em2]), getTooltipPositionerProps: eE2, getArrowProps: ep2, getArrowInnerProps: eu2 });
    if ((0, P.W)(eH2), (0, T.Z)(eO2) || eN2) eC2 = (0, d.jsx)(v.f.span, (0, c.u)({ tabIndex: void 0 === ez2 || ez2 ? 0 : void 0, display: "inline-block" }, eH2.getTriggerProps(), { children: eO2 }));
    else {
      var eF2 = I.Children.only(eO2);
      eC2 = I.cloneElement(eF2, eH2.getTriggerProps(eF2.props, eF2.ref));
    }
    var eW2 = !!eA2, eq2 = eH2.getTooltipProps({}, t10), eY2 = eW2 ? (0, j.f)(eq2, ["role", "id"]) : eq2, eU2 = (0, L.f)(eq2, ["role", "id"]);
    return !e_2 || e$2 ? (0, d.jsx)(d.Fragment, { children: eO2 }) : eK2 ? (0, d.jsxs)(h.f, { variant: "tooltip", children: [(0, d.jsx)(g.f, { children: eC2 }), (0, d.jsx)(p.f, { appendToParentPortal: false, children: (0, d.jsx)(y.f, { children: (0, d.jsx)(b.f, { children: e_2 }) }) })] }) : (0, d.jsxs)(d.Fragment, { children: [eC2, (0, d.jsx)(O.f, { children: eH2.isOpen && (0, d.jsx)(p.f, (0, c.u)({}, eB2, { children: (0, d.jsx)(v.f.div, (0, c.u)({}, eH2.getTooltipPositionerProps(), { __css: { zIndex: eT2.zIndex, pointerEvents: "none" }, children: (0, d.jsxs)(F, (0, c.u)({ variants: H }, eY2, { initial: "exit", animate: "enter", exit: "exit", __css: eT2, children: [e_2, eI2 && (0, d.jsx)(A.s, { shortcut: eI2 }), eW2 && (0, d.jsx)(E.F, (0, c.u)({}, eU2, { children: eA2 })), eP2 && (0, d.jsx)(v.f.div, { "data-popper-arrow": true, className: "chakra-tooltip__arrow-wrapper", children: (0, d.jsx)(v.f.div, { "data-popper-arrow-inner": true, className: "chakra-tooltip__arrow", __css: { bg: eT2.bg } }) })] })) })) })) })] });
  });
  W.displayName = "GammaTooltip", e.s(["f", 0, W], 896620);
  var q = e.i(887527), Y = { prefix: "far", iconName: "circle-info", icon: [512, 512, ["info-circle"], "f05a", "M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336c-13.3 0-24 10.7-24 24s10.7 24 24 24h80c13.3 0 24-10.7 24-24s-10.7-24-24-24h-8V248c0-13.3-10.7-24-24-24H216c-13.3 0-24 10.7-24 24s10.7 24 24 24h24v64H216zm40-144a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"] };
  function U(e10, t10) {
    var n2 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var r2 = Object.getOwnPropertySymbols(e10);
      t10 && (r2 = r2.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), n2.push.apply(n2, r2);
    }
    return n2;
  }
  function G(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var n2 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? U(Object(n2), true).forEach(function(t11) {
        X(e10, t11, n2[t11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(n2)) : U(Object(n2)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(n2, t11));
      });
    }
    return e10;
  }
  function V(e10) {
    return (V = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  e.s(["o", 0, { prefix: "far", iconName: "angle-left", icon: [320, 512, [8249], "f104", "M47 239c-9.4 9.4-9.4 24.6 0 33.9L207 433c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L97.9 256 241 113c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0L47 239z"] }, "O", 0, { prefix: "far", iconName: "arrow-left", icon: [448, 512, [8592], "f060", "M7.4 273.4C2.7 268.8 0 262.6 0 256s2.7-12.8 7.4-17.4l176-168c9.6-9.2 24.8-8.8 33.9 .8s8.8 24.8-.8 33.9L83.9 232 424 232c13.3 0 24 10.7 24 24s-10.7 24-24 24L83.9 280 216.6 406.6c9.6 9.2 9.9 24.3 .8 33.9s-24.3 9.9-33.9 .8l-176-168z"] }, "s", 0, { prefix: "far", iconName: "arrow-right", icon: [448, 512, [8594], "f061", "M440.6 273.4c4.7-4.5 7.4-10.8 7.4-17.4s-2.7-12.8-7.4-17.4l-176-168c-9.6-9.2-24.8-8.8-33.9 .8s-8.8 24.8 .8 33.9L364.1 232 24 232c-13.3 0-24 10.7-24 24s10.7 24 24 24l340.1 0L231.4 406.6c-9.6 9.2-9.9 24.3-.8 33.9s24.3 9.9 33.9 .8l176-168z"] }, "D", 0, { prefix: "far", iconName: "chevron-down", icon: [512, 512, [], "f078", "M239 401c9.4 9.4 24.6 9.4 33.9 0L465 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-175 175L81 175c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9L239 401z"] }, "H", 0, { prefix: "far", iconName: "chevron-left", icon: [320, 512, [9001], "f053", "M15 239c-9.4 9.4-9.4 24.6 0 33.9L207 465c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L65.9 256 241 81c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0L15 239z"] }, "t", 0, { prefix: "far", iconName: "chevron-right", icon: [320, 512, [9002], "f054", "M305 239c9.4 9.4 9.4 24.6 0 33.9L113 465c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l175-175L79 81c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0L305 239z"] }, "_", 0, { prefix: "far", iconName: "ellipsis", icon: [448, 512, ["ellipsis-h"], "f141", "M432 256a48 48 0 1 1 -96 0 48 48 0 1 1 96 0zm-160 0a48 48 0 1 1 -96 0 48 48 0 1 1 96 0zM64 304a48 48 0 1 1 0-96 48 48 0 1 1 0 96z"] }, "I", 0, Y, "p", 0, { prefix: "far", iconName: "xmark", icon: [384, 512, [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"], "f00d", "M345 137c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-119 119L73 103c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l119 119L39 375c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l119-119L311 409c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-119-119L345 137z"] }], 756812);
  function X(e10, t10, n2) {
    return t10 in e10 ? Object.defineProperty(e10, t10, { value: n2, enumerable: true, configurable: true, writable: true }) : e10[t10] = n2, e10;
  }
  function Z(e10, t10) {
    return (function(e11) {
      if (Array.isArray(e11)) return e11;
    })(e10) || (function(e11, t11) {
      var n2, r2, i2 = null == e11 ? null : "u" > typeof Symbol && e11[Symbol.iterator] || e11["@@iterator"];
      if (null != i2) {
        var a2 = [], o2 = true, s2 = false;
        try {
          for (i2 = i2.call(e11); !(o2 = (n2 = i2.next()).done) && (a2.push(n2.value), !t11 || a2.length !== t11); o2 = true) ;
        } catch (e12) {
          s2 = true, r2 = e12;
        } finally {
          try {
            o2 || null == i2.return || i2.return();
          } finally {
            if (s2) throw r2;
          }
        }
        return a2;
      }
    })(e10, t10) || Q(e10, t10) || (function() {
      throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function J(e10) {
    return (function(e11) {
      if (Array.isArray(e11)) return ee(e11);
    })(e10) || (function(e11) {
      if ("u" > typeof Symbol && null != e11[Symbol.iterator] || null != e11["@@iterator"]) return Array.from(e11);
    })(e10) || Q(e10) || (function() {
      throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function Q(e10, t10) {
    if (e10) {
      if ("string" == typeof e10) return ee(e10, t10);
      var n2 = Object.prototype.toString.call(e10).slice(8, -1);
      if ("Object" === n2 && e10.constructor && (n2 = e10.constructor.name), "Map" === n2 || "Set" === n2) return Array.from(e10);
      if ("Arguments" === n2 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n2)) return ee(e10, t10);
    }
  }
  function ee(e10, t10) {
    (null == t10 || t10 > e10.length) && (t10 = e10.length);
    for (var n2 = 0, r2 = Array(t10); n2 < t10; n2++) r2[n2] = e10[n2];
    return r2;
  }
  var et = function() {
  }, en = {}, er = {}, ei = null, ea = { mark: et, measure: et };
  try {
    "u" > typeof window && (en = window), "u" > typeof document && (er = document), "u" > typeof MutationObserver && (ei = MutationObserver), "u" > typeof performance && (ea = performance);
  } catch (e10) {
  }
  var eo = (en.navigator || {}).userAgent, es = void 0 === eo ? "" : eo, el = en, ec = er, ed = ei, ef = ea;
  el.document;
  var eu = !!ec.documentElement && !!ec.head && "function" == typeof ec.addEventListener && "function" == typeof ec.createElement, ep = ~es.indexOf("MSIE") || ~es.indexOf("Trident/"), em = "___FONT_AWESOME___", eh = "svg-inline--fa", eb = "data-fa-i2svg", ey = "data-fa-pseudo-element", eg = "data-prefix", ev = "data-icon", ex = "fontawesome-i2svg", ek = ["HTML", "HEAD", "STYLE", "SCRIPT"], eS = (function() {
    try {
      return true;
    } catch (e10) {
      return false;
    }
  })(), ew = "classic", eE = "sharp", eC = [ew, eE];
  function eT(e10) {
    return new Proxy(e10, { get: function(e11, t10) {
      return t10 in e11 ? e11[t10] : e11[ew];
    } });
  }
  var ej = eT((X(t = {}, ew, { fa: "solid", fas: "solid", "fa-solid": "solid", far: "regular", "fa-regular": "regular", fal: "light", "fa-light": "light", fat: "thin", "fa-thin": "thin", fad: "duotone", "fa-duotone": "duotone", fab: "brands", "fa-brands": "brands", fak: "kit", fakd: "kit", "fa-kit": "kit", "fa-kit-duotone": "kit" }), X(t, eE, { fa: "solid", fass: "solid", "fa-solid": "solid", fasr: "regular", "fa-regular": "regular", fasl: "light", "fa-light": "light", fast: "thin", "fa-thin": "thin" }), t)), eL = eT((X(n = {}, ew, { solid: "fas", regular: "far", light: "fal", thin: "fat", duotone: "fad", brands: "fab", kit: "fak" }), X(n, eE, { solid: "fass", regular: "fasr", light: "fasl", thin: "fast" }), n)), eO = eT((X(r = {}, ew, { fab: "fa-brands", fad: "fa-duotone", fak: "fa-kit", fal: "fa-light", far: "fa-regular", fas: "fa-solid", fat: "fa-thin" }), X(r, eE, { fass: "fa-solid", fasr: "fa-regular", fasl: "fa-light", fast: "fa-thin" }), r)), e_ = eT((X(i = {}, ew, { "fa-brands": "fab", "fa-duotone": "fad", "fa-kit": "fak", "fa-light": "fal", "fa-regular": "far", "fa-solid": "fas", "fa-thin": "fat" }), X(i, eE, { "fa-solid": "fass", "fa-regular": "fasr", "fa-light": "fasl", "fa-thin": "fast" }), i)), eI = /fa(s|r|l|t|d|b|k|ss|sr|sl|st)?[\-\ ]/, eN = "fa-layers-text", eA = /Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp|Kit)?.*/i, eP = eT((X(a = {}, ew, { 900: "fas", 400: "far", normal: "far", 300: "fal", 100: "fat" }), X(a, eE, { 900: "fass", 400: "fasr", 300: "fasl", 100: "fast" }), a)), eD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], eB = eD.concat([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), eM = ["class", "data-prefix", "data-icon", "data-fa-transform", "data-fa-mask"], ez = "duotone-group", eR = "primary", e$ = "secondary", eK = /* @__PURE__ */ new Set();
  Object.keys(eL[ew]).map(eK.add.bind(eK)), Object.keys(eL[eE]).map(eK.add.bind(eK));
  var eH = [].concat(eC, J(eK), ["2xs", "xs", "sm", "lg", "xl", "2xl", "beat", "border", "fade", "beat-fade", "bounce", "flip-both", "flip-horizontal", "flip-vertical", "flip", "fw", "inverse", "layers-counter", "layers-text", "layers", "li", "pull-left", "pull-right", "pulse", "rotate-180", "rotate-270", "rotate-90", "rotate-by", "shake", "spin-pulse", "spin-reverse", "spin", "stack-1x", "stack-2x", "stack", "ul", ez, "swap-opacity", eR, e$]).concat(eD.map(function(e10) {
    return "".concat(e10, "x");
  })).concat(eB.map(function(e10) {
    return "w-".concat(e10);
  })), eF = el.FontAwesomeConfig || {};
  ec && "function" == typeof ec.querySelector && [["data-family-prefix", "familyPrefix"], ["data-css-prefix", "cssPrefix"], ["data-family-default", "familyDefault"], ["data-style-default", "styleDefault"], ["data-replacement-class", "replacementClass"], ["data-auto-replace-svg", "autoReplaceSvg"], ["data-auto-add-css", "autoAddCss"], ["data-auto-a11y", "autoA11y"], ["data-search-pseudo-elements", "searchPseudoElements"], ["data-observe-mutations", "observeMutations"], ["data-mutate-approach", "mutateApproach"], ["data-keep-original-source", "keepOriginalSource"], ["data-measure-performance", "measurePerformance"], ["data-show-missing-icons", "showMissingIcons"]].forEach(function(e10) {
    var t10, n2 = Z(e10, 2), r2 = n2[0], i2 = n2[1], a2 = "" === (t10 = (function(e11) {
      var t11 = ec.querySelector("script[" + e11 + "]");
      if (t11) return t11.getAttribute(e11);
    })(r2)) || "false" !== t10 && ("true" === t10 || t10);
    null != a2 && (eF[i2] = a2);
  });
  var eW = { styleDefault: "solid", familyDefault: "classic", cssPrefix: "fa", replacementClass: eh, autoReplaceSvg: true, autoAddCss: true, autoA11y: true, searchPseudoElements: false, observeMutations: true, mutateApproach: "async", keepOriginalSource: true, measurePerformance: false, showMissingIcons: true };
  eF.familyPrefix && (eF.cssPrefix = eF.familyPrefix);
  var eq = G(G({}, eW), eF);
  eq.autoReplaceSvg || (eq.observeMutations = false);
  var eY = {};
  Object.keys(eW).forEach(function(e10) {
    Object.defineProperty(eY, e10, { enumerable: true, set: function(t10) {
      eq[e10] = t10, eU.forEach(function(e11) {
        return e11(eY);
      });
    }, get: function() {
      return eq[e10];
    } });
  }), Object.defineProperty(eY, "familyPrefix", { enumerable: true, set: function(e10) {
    eq.cssPrefix = e10, eU.forEach(function(e11) {
      return e11(eY);
    });
  }, get: function() {
    return eq.cssPrefix;
  } }), el.FontAwesomeConfig = eY;
  var eU = [], eG = { size: 16, x: 0, y: 0, rotate: 0, flipX: false, flipY: false };
  function eV() {
    for (var e10 = 12, t10 = ""; e10-- > 0; ) t10 += "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"[62 * Math.random() | 0];
    return t10;
  }
  function eX(e10) {
    for (var t10 = [], n2 = (e10 || []).length >>> 0; n2--; ) t10[n2] = e10[n2];
    return t10;
  }
  function eZ(e10) {
    return e10.classList ? eX(e10.classList) : (e10.getAttribute("class") || "").split(" ").filter(function(e11) {
      return e11;
    });
  }
  function eJ(e10) {
    return "".concat(e10).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function eQ(e10) {
    return Object.keys(e10 || {}).reduce(function(t10, n2) {
      return t10 + "".concat(n2, ": ").concat(e10[n2].trim(), ";");
    }, "");
  }
  function e0(e10) {
    return e10.size !== eG.size || e10.x !== eG.x || e10.y !== eG.y || e10.rotate !== eG.rotate || e10.flipX || e10.flipY;
  }
  function e1() {
    var e10 = eY.cssPrefix, t10 = eY.replacementClass, n2 = ':root, :host {\n  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Solid";\n  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Regular";\n  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Light";\n  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Thin";\n  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";\n  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";\n  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";\n  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";\n  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";\n  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";\n}\n\nsvg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {\n  overflow: visible;\n  box-sizing: content-box;\n}\n\n.svg-inline--fa {\n  display: var(--fa-display, inline-block);\n  height: 1em;\n  overflow: visible;\n  vertical-align: -0.125em;\n}\n.svg-inline--fa.fa-2xs {\n  vertical-align: 0.1em;\n}\n.svg-inline--fa.fa-xs {\n  vertical-align: 0em;\n}\n.svg-inline--fa.fa-sm {\n  vertical-align: -0.0714285705em;\n}\n.svg-inline--fa.fa-lg {\n  vertical-align: -0.2em;\n}\n.svg-inline--fa.fa-xl {\n  vertical-align: -0.25em;\n}\n.svg-inline--fa.fa-2xl {\n  vertical-align: -0.3125em;\n}\n.svg-inline--fa.fa-pull-left {\n  margin-right: var(--fa-pull-margin, 0.3em);\n  width: auto;\n}\n.svg-inline--fa.fa-pull-right {\n  margin-left: var(--fa-pull-margin, 0.3em);\n  width: auto;\n}\n.svg-inline--fa.fa-li {\n  width: var(--fa-li-width, 2em);\n  top: 0.25em;\n}\n.svg-inline--fa.fa-fw {\n  width: var(--fa-fw-width, 1.25em);\n}\n\n.fa-layers svg.svg-inline--fa {\n  bottom: 0;\n  left: 0;\n  margin: auto;\n  position: absolute;\n  right: 0;\n  top: 0;\n}\n\n.fa-layers-counter, .fa-layers-text {\n  display: inline-block;\n  position: absolute;\n  text-align: center;\n}\n\n.fa-layers {\n  display: inline-block;\n  height: 1em;\n  position: relative;\n  text-align: center;\n  vertical-align: -0.125em;\n  width: 1em;\n}\n.fa-layers svg.svg-inline--fa {\n  -webkit-transform-origin: center center;\n          transform-origin: center center;\n}\n\n.fa-layers-text {\n  left: 50%;\n  top: 50%;\n  -webkit-transform: translate(-50%, -50%);\n          transform: translate(-50%, -50%);\n  -webkit-transform-origin: center center;\n          transform-origin: center center;\n}\n\n.fa-layers-counter {\n  background-color: var(--fa-counter-background-color, #ff253a);\n  border-radius: var(--fa-counter-border-radius, 1em);\n  box-sizing: border-box;\n  color: var(--fa-inverse, #fff);\n  line-height: var(--fa-counter-line-height, 1);\n  max-width: var(--fa-counter-max-width, 5em);\n  min-width: var(--fa-counter-min-width, 1.5em);\n  overflow: hidden;\n  padding: var(--fa-counter-padding, 0.25em 0.5em);\n  right: var(--fa-right, 0);\n  text-overflow: ellipsis;\n  top: var(--fa-top, 0);\n  -webkit-transform: scale(var(--fa-counter-scale, 0.25));\n          transform: scale(var(--fa-counter-scale, 0.25));\n  -webkit-transform-origin: top right;\n          transform-origin: top right;\n}\n\n.fa-layers-bottom-right {\n  bottom: var(--fa-bottom, 0);\n  right: var(--fa-right, 0);\n  top: auto;\n  -webkit-transform: scale(var(--fa-layers-scale, 0.25));\n          transform: scale(var(--fa-layers-scale, 0.25));\n  -webkit-transform-origin: bottom right;\n          transform-origin: bottom right;\n}\n\n.fa-layers-bottom-left {\n  bottom: var(--fa-bottom, 0);\n  left: var(--fa-left, 0);\n  right: auto;\n  top: auto;\n  -webkit-transform: scale(var(--fa-layers-scale, 0.25));\n          transform: scale(var(--fa-layers-scale, 0.25));\n  -webkit-transform-origin: bottom left;\n          transform-origin: bottom left;\n}\n\n.fa-layers-top-right {\n  top: var(--fa-top, 0);\n  right: var(--fa-right, 0);\n  -webkit-transform: scale(var(--fa-layers-scale, 0.25));\n          transform: scale(var(--fa-layers-scale, 0.25));\n  -webkit-transform-origin: top right;\n          transform-origin: top right;\n}\n\n.fa-layers-top-left {\n  left: var(--fa-left, 0);\n  right: auto;\n  top: var(--fa-top, 0);\n  -webkit-transform: scale(var(--fa-layers-scale, 0.25));\n          transform: scale(var(--fa-layers-scale, 0.25));\n  -webkit-transform-origin: top left;\n          transform-origin: top left;\n}\n\n.fa-1x {\n  font-size: 1em;\n}\n\n.fa-2x {\n  font-size: 2em;\n}\n\n.fa-3x {\n  font-size: 3em;\n}\n\n.fa-4x {\n  font-size: 4em;\n}\n\n.fa-5x {\n  font-size: 5em;\n}\n\n.fa-6x {\n  font-size: 6em;\n}\n\n.fa-7x {\n  font-size: 7em;\n}\n\n.fa-8x {\n  font-size: 8em;\n}\n\n.fa-9x {\n  font-size: 9em;\n}\n\n.fa-10x {\n  font-size: 10em;\n}\n\n.fa-2xs {\n  font-size: 0.625em;\n  line-height: 0.1em;\n  vertical-align: 0.225em;\n}\n\n.fa-xs {\n  font-size: 0.75em;\n  line-height: 0.0833333337em;\n  vertical-align: 0.125em;\n}\n\n.fa-sm {\n  font-size: 0.875em;\n  line-height: 0.0714285718em;\n  vertical-align: 0.0535714295em;\n}\n\n.fa-lg {\n  font-size: 1.25em;\n  line-height: 0.05em;\n  vertical-align: -0.075em;\n}\n\n.fa-xl {\n  font-size: 1.5em;\n  line-height: 0.0416666682em;\n  vertical-align: -0.125em;\n}\n\n.fa-2xl {\n  font-size: 2em;\n  line-height: 0.03125em;\n  vertical-align: -0.1875em;\n}\n\n.fa-fw {\n  text-align: center;\n  width: 1.25em;\n}\n\n.fa-ul {\n  list-style-type: none;\n  margin-left: var(--fa-li-margin, 2.5em);\n  padding-left: 0;\n}\n.fa-ul > li {\n  position: relative;\n}\n\n.fa-li {\n  left: calc(var(--fa-li-width, 2em) * -1);\n  position: absolute;\n  text-align: center;\n  width: var(--fa-li-width, 2em);\n  line-height: inherit;\n}\n\n.fa-border {\n  border-color: var(--fa-border-color, #eee);\n  border-radius: var(--fa-border-radius, 0.1em);\n  border-style: var(--fa-border-style, solid);\n  border-width: var(--fa-border-width, 0.08em);\n  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);\n}\n\n.fa-pull-left {\n  float: left;\n  margin-right: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-pull-right {\n  float: right;\n  margin-left: var(--fa-pull-margin, 0.3em);\n}\n\n.fa-beat {\n  -webkit-animation-name: fa-beat;\n          animation-name: fa-beat;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, ease-in-out);\n          animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-bounce {\n  -webkit-animation-name: fa-bounce;\n          animation-name: fa-bounce;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));\n}\n\n.fa-fade {\n  -webkit-animation-name: fa-fade;\n          animation-name: fa-fade;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-beat-fade {\n  -webkit-animation-name: fa-beat-fade;\n          animation-name: fa-beat-fade;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));\n}\n\n.fa-flip {\n  -webkit-animation-name: fa-flip;\n          animation-name: fa-flip;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, ease-in-out);\n          animation-timing-function: var(--fa-animation-timing, ease-in-out);\n}\n\n.fa-shake {\n  -webkit-animation-name: fa-shake;\n          animation-name: fa-shake;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, linear);\n          animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin {\n  -webkit-animation-name: fa-spin;\n          animation-name: fa-spin;\n  -webkit-animation-delay: var(--fa-animation-delay, 0s);\n          animation-delay: var(--fa-animation-delay, 0s);\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 2s);\n          animation-duration: var(--fa-animation-duration, 2s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, linear);\n          animation-timing-function: var(--fa-animation-timing, linear);\n}\n\n.fa-spin-reverse {\n  --fa-animation-direction: reverse;\n}\n\n.fa-pulse,\n.fa-spin-pulse {\n  -webkit-animation-name: fa-spin;\n          animation-name: fa-spin;\n  -webkit-animation-direction: var(--fa-animation-direction, normal);\n          animation-direction: var(--fa-animation-direction, normal);\n  -webkit-animation-duration: var(--fa-animation-duration, 1s);\n          animation-duration: var(--fa-animation-duration, 1s);\n  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n          animation-iteration-count: var(--fa-animation-iteration-count, infinite);\n  -webkit-animation-timing-function: var(--fa-animation-timing, steps(8));\n          animation-timing-function: var(--fa-animation-timing, steps(8));\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .fa-beat,\n.fa-bounce,\n.fa-fade,\n.fa-beat-fade,\n.fa-flip,\n.fa-pulse,\n.fa-shake,\n.fa-spin,\n.fa-spin-pulse {\n    -webkit-animation-delay: -1ms;\n            animation-delay: -1ms;\n    -webkit-animation-duration: 1ms;\n            animation-duration: 1ms;\n    -webkit-animation-iteration-count: 1;\n            animation-iteration-count: 1;\n    -webkit-transition-delay: 0s;\n            transition-delay: 0s;\n    -webkit-transition-duration: 0s;\n            transition-duration: 0s;\n  }\n}\n@-webkit-keyframes fa-beat {\n  0%, 90% {\n    -webkit-transform: scale(1);\n            transform: scale(1);\n  }\n  45% {\n    -webkit-transform: scale(var(--fa-beat-scale, 1.25));\n            transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@keyframes fa-beat {\n  0%, 90% {\n    -webkit-transform: scale(1);\n            transform: scale(1);\n  }\n  45% {\n    -webkit-transform: scale(var(--fa-beat-scale, 1.25));\n            transform: scale(var(--fa-beat-scale, 1.25));\n  }\n}\n@-webkit-keyframes fa-bounce {\n  0% {\n    -webkit-transform: scale(1, 1) translateY(0);\n            transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    -webkit-transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n            transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    -webkit-transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n            transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    -webkit-transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n            transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    -webkit-transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n            transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    -webkit-transform: scale(1, 1) translateY(0);\n            transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    -webkit-transform: scale(1, 1) translateY(0);\n            transform: scale(1, 1) translateY(0);\n  }\n}\n@keyframes fa-bounce {\n  0% {\n    -webkit-transform: scale(1, 1) translateY(0);\n            transform: scale(1, 1) translateY(0);\n  }\n  10% {\n    -webkit-transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n            transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);\n  }\n  30% {\n    -webkit-transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n            transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));\n  }\n  50% {\n    -webkit-transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n            transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);\n  }\n  57% {\n    -webkit-transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n            transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));\n  }\n  64% {\n    -webkit-transform: scale(1, 1) translateY(0);\n            transform: scale(1, 1) translateY(0);\n  }\n  100% {\n    -webkit-transform: scale(1, 1) translateY(0);\n            transform: scale(1, 1) translateY(0);\n  }\n}\n@-webkit-keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@keyframes fa-fade {\n  50% {\n    opacity: var(--fa-fade-opacity, 0.4);\n  }\n}\n@-webkit-keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    -webkit-transform: scale(1);\n            transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    -webkit-transform: scale(var(--fa-beat-fade-scale, 1.125));\n            transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@keyframes fa-beat-fade {\n  0%, 100% {\n    opacity: var(--fa-beat-fade-opacity, 0.4);\n    -webkit-transform: scale(1);\n            transform: scale(1);\n  }\n  50% {\n    opacity: 1;\n    -webkit-transform: scale(var(--fa-beat-fade-scale, 1.125));\n            transform: scale(var(--fa-beat-fade-scale, 1.125));\n  }\n}\n@-webkit-keyframes fa-flip {\n  50% {\n    -webkit-transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n            transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@keyframes fa-flip {\n  50% {\n    -webkit-transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n            transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));\n  }\n}\n@-webkit-keyframes fa-shake {\n  0% {\n    -webkit-transform: rotate(-15deg);\n            transform: rotate(-15deg);\n  }\n  4% {\n    -webkit-transform: rotate(15deg);\n            transform: rotate(15deg);\n  }\n  8%, 24% {\n    -webkit-transform: rotate(-18deg);\n            transform: rotate(-18deg);\n  }\n  12%, 28% {\n    -webkit-transform: rotate(18deg);\n            transform: rotate(18deg);\n  }\n  16% {\n    -webkit-transform: rotate(-22deg);\n            transform: rotate(-22deg);\n  }\n  20% {\n    -webkit-transform: rotate(22deg);\n            transform: rotate(22deg);\n  }\n  32% {\n    -webkit-transform: rotate(-12deg);\n            transform: rotate(-12deg);\n  }\n  36% {\n    -webkit-transform: rotate(12deg);\n            transform: rotate(12deg);\n  }\n  40%, 100% {\n    -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n  }\n}\n@keyframes fa-shake {\n  0% {\n    -webkit-transform: rotate(-15deg);\n            transform: rotate(-15deg);\n  }\n  4% {\n    -webkit-transform: rotate(15deg);\n            transform: rotate(15deg);\n  }\n  8%, 24% {\n    -webkit-transform: rotate(-18deg);\n            transform: rotate(-18deg);\n  }\n  12%, 28% {\n    -webkit-transform: rotate(18deg);\n            transform: rotate(18deg);\n  }\n  16% {\n    -webkit-transform: rotate(-22deg);\n            transform: rotate(-22deg);\n  }\n  20% {\n    -webkit-transform: rotate(22deg);\n            transform: rotate(22deg);\n  }\n  32% {\n    -webkit-transform: rotate(-12deg);\n            transform: rotate(-12deg);\n  }\n  36% {\n    -webkit-transform: rotate(12deg);\n            transform: rotate(12deg);\n  }\n  40%, 100% {\n    -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n  }\n}\n@-webkit-keyframes fa-spin {\n  0% {\n    -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n  }\n  100% {\n    -webkit-transform: rotate(360deg);\n            transform: rotate(360deg);\n  }\n}\n@keyframes fa-spin {\n  0% {\n    -webkit-transform: rotate(0deg);\n            transform: rotate(0deg);\n  }\n  100% {\n    -webkit-transform: rotate(360deg);\n            transform: rotate(360deg);\n  }\n}\n.fa-rotate-90 {\n  -webkit-transform: rotate(90deg);\n          transform: rotate(90deg);\n}\n\n.fa-rotate-180 {\n  -webkit-transform: rotate(180deg);\n          transform: rotate(180deg);\n}\n\n.fa-rotate-270 {\n  -webkit-transform: rotate(270deg);\n          transform: rotate(270deg);\n}\n\n.fa-flip-horizontal {\n  -webkit-transform: scale(-1, 1);\n          transform: scale(-1, 1);\n}\n\n.fa-flip-vertical {\n  -webkit-transform: scale(1, -1);\n          transform: scale(1, -1);\n}\n\n.fa-flip-both,\n.fa-flip-horizontal.fa-flip-vertical {\n  -webkit-transform: scale(-1, -1);\n          transform: scale(-1, -1);\n}\n\n.fa-rotate-by {\n  -webkit-transform: rotate(var(--fa-rotate-angle, 0));\n          transform: rotate(var(--fa-rotate-angle, 0));\n}\n\n.fa-stack {\n  display: inline-block;\n  vertical-align: middle;\n  height: 2em;\n  position: relative;\n  width: 2.5em;\n}\n\n.fa-stack-1x,\n.fa-stack-2x {\n  bottom: 0;\n  left: 0;\n  margin: auto;\n  position: absolute;\n  right: 0;\n  top: 0;\n  z-index: var(--fa-stack-z-index, auto);\n}\n\n.svg-inline--fa.fa-stack-1x {\n  height: 1em;\n  width: 1.25em;\n}\n.svg-inline--fa.fa-stack-2x {\n  height: 2em;\n  width: 2.5em;\n}\n\n.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}\n\n.sr-only,\n.fa-sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}\n\n.sr-only-focusable:not(:focus),\n.fa-sr-only-focusable:not(:focus) {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border-width: 0;\n}\n\n.svg-inline--fa .fa-primary {\n  fill: var(--fa-primary-color, currentColor);\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa .fa-secondary {\n  fill: var(--fa-secondary-color, currentColor);\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-primary {\n  opacity: var(--fa-secondary-opacity, 0.4);\n}\n\n.svg-inline--fa.fa-swap-opacity .fa-secondary {\n  opacity: var(--fa-primary-opacity, 1);\n}\n\n.svg-inline--fa mask .fa-primary,\n.svg-inline--fa mask .fa-secondary {\n  fill: black;\n}\n\n.fad.fa-inverse,\n.fa-duotone.fa-inverse {\n  color: var(--fa-inverse, #fff);\n}';
    if ("fa" !== e10 || t10 !== eh) {
      var r2 = RegExp("\\.".concat("fa", "\\-"), "g"), i2 = RegExp("\\--".concat("fa", "\\-"), "g"), a2 = RegExp("\\.".concat(eh), "g");
      n2 = n2.replace(r2, ".".concat(e10, "-")).replace(i2, "--".concat(e10, "-")).replace(a2, ".".concat(t10));
    }
    return n2;
  }
  var e2 = false;
  function e5() {
    eY.autoAddCss && !e2 && (!(function(e10) {
      if (e10 && eu) {
        var t10 = ec.createElement("style");
        t10.setAttribute("type", "text/css"), t10.innerHTML = e10;
        for (var n2 = ec.head.childNodes, r2 = null, i2 = n2.length - 1; i2 > -1; i2--) {
          var a2 = n2[i2];
          ["STYLE", "LINK"].indexOf((a2.tagName || "").toUpperCase()) > -1 && (r2 = a2);
        }
        ec.head.insertBefore(t10, r2);
      }
    })(e1()), e2 = true);
  }
  var e3 = el || {};
  e3[em] || (e3[em] = {}), e3[em].styles || (e3[em].styles = {}), e3[em].hooks || (e3[em].hooks = {}), e3[em].shims || (e3[em].shims = []);
  var e4 = e3[em], e8 = [], e6 = false;
  function e9(e10) {
    var t10, n2 = e10.tag, r2 = e10.attributes, i2 = e10.children;
    return "string" == typeof e10 ? eJ(e10) : "<".concat(n2, " ").concat(Object.keys((t10 = void 0 === r2 ? {} : r2) || {}).reduce(function(e11, n3) {
      return e11 + "".concat(n3, '="').concat(eJ(t10[n3]), '" ');
    }, "").trim(), ">").concat((void 0 === i2 ? [] : i2).map(e9).join(""), "</").concat(n2, ">");
  }
  function e7(e10, t10, n2) {
    if (e10 && e10[t10] && e10[t10][n2]) return { prefix: t10, iconName: n2, icon: e10[t10][n2] };
  }
  eu && ((e6 = (ec.documentElement.doScroll ? /^loaded|^c/ : /^loaded|^i|^c/).test(ec.readyState)) || ec.addEventListener("DOMContentLoaded", function e10() {
    ec.removeEventListener("DOMContentLoaded", e10), e6 = 1, e8.map(function(e11) {
      return e11();
    });
  }));
  var te = function(e10, t10, n2, r2) {
    var i2, a2, o2, s2 = Object.keys(e10), l2 = s2.length, c2 = void 0 !== r2 ? function(e11, n3, i3, a3) {
      return t10.call(r2, e11, n3, i3, a3);
    } : t10;
    for (void 0 === n2 ? (i2 = 1, o2 = e10[s2[0]]) : (i2 = 0, o2 = n2); i2 < l2; i2++) o2 = c2(o2, e10[a2 = s2[i2]], a2, e10);
    return o2;
  };
  function tt(e10) {
    var t10 = (function(e11) {
      for (var t11 = [], n2 = 0, r2 = e11.length; n2 < r2; ) {
        var i2 = e11.charCodeAt(n2++);
        if (i2 >= 55296 && i2 <= 56319 && n2 < r2) {
          var a2 = e11.charCodeAt(n2++);
          (64512 & a2) == 56320 ? t11.push(((1023 & i2) << 10) + (1023 & a2) + 65536) : (t11.push(i2), n2--);
        } else t11.push(i2);
      }
      return t11;
    })(e10);
    return 1 === t10.length ? t10[0].toString(16) : null;
  }
  function tn(e10) {
    return Object.keys(e10).reduce(function(t10, n2) {
      var r2 = e10[n2];
      return r2.icon ? t10[r2.iconName] = r2.icon : t10[n2] = r2, t10;
    }, {});
  }
  function tr(e10, t10) {
    var n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, r2 = n2.skipHooks, i2 = tn(t10);
    "function" != typeof e4.hooks.addPack || void 0 !== r2 && r2 ? e4.styles[e10] = G(G({}, e4.styles[e10] || {}), i2) : e4.hooks.addPack(e10, tn(t10)), "fas" === e10 && tr("fa", t10);
  }
  var ti = e4.styles, ta = e4.shims, to = (X(o = {}, ew, Object.values(eO[ew])), X(o, eE, Object.values(eO[eE])), o), ts = null, tl = {}, tc = {}, td = {}, tf = {}, tu = {}, tp = (X(s = {}, ew, Object.keys(ej[ew])), X(s, eE, Object.keys(ej[eE])), s), tm = function() {
    var e10 = function(e11) {
      return te(ti, function(t11, n3, r2) {
        return t11[r2] = te(n3, e11, {}), t11;
      }, {});
    };
    tl = e10(function(e11, t11, n3) {
      return t11[3] && (e11[t11[3]] = n3), t11[2] && t11[2].filter(function(e12) {
        return "number" == typeof e12;
      }).forEach(function(t12) {
        e11[t12.toString(16)] = n3;
      }), e11;
    }), tc = e10(function(e11, t11, n3) {
      return e11[n3] = n3, t11[2] && t11[2].filter(function(e12) {
        return "string" == typeof e12;
      }).forEach(function(t12) {
        e11[t12] = n3;
      }), e11;
    }), tu = e10(function(e11, t11, n3) {
      var r2 = t11[2];
      return e11[n3] = n3, r2.forEach(function(t12) {
        e11[t12] = n3;
      }), e11;
    });
    var t10 = "far" in ti || eY.autoFetchSvg, n2 = te(ta, function(e11, n3) {
      var r2 = n3[0], i2 = n3[1], a2 = n3[2];
      return "far" !== i2 || t10 || (i2 = "fas"), "string" == typeof r2 && (e11.names[r2] = { prefix: i2, iconName: a2 }), "number" == typeof r2 && (e11.unicodes[r2.toString(16)] = { prefix: i2, iconName: a2 }), e11;
    }, { names: {}, unicodes: {} });
    td = n2.names, tf = n2.unicodes, ts = tv(eY.styleDefault, { family: eY.familyDefault });
  };
  function th(e10, t10) {
    return (tl[e10] || {})[t10];
  }
  function tb(e10, t10) {
    return (tu[e10] || {})[t10];
  }
  function ty(e10) {
    return td[e10] || { prefix: null, iconName: null };
  }
  eU.push(function(e10) {
    ts = tv(e10.styleDefault, { family: eY.familyDefault });
  }), tm();
  var tg = function() {
    return { prefix: null, iconName: null, rest: [] };
  };
  function tv(e10) {
    var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = t10.family, r2 = void 0 === n2 ? ew : n2, i2 = ej[r2][e10], a2 = eL[r2][e10] || eL[r2][i2], o2 = e10 in e4.styles ? e10 : null;
    return a2 || o2 || null;
  }
  var tx = (X(l = {}, ew, Object.keys(eO[ew])), X(l, eE, Object.keys(eO[eE])), l);
  function tk(e10) {
    var t10, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r2 = n2.skipLookups, i2 = void 0 !== r2 && r2, a2 = (X(t10 = {}, ew, "".concat(eY.cssPrefix, "-").concat(ew)), X(t10, eE, "".concat(eY.cssPrefix, "-").concat(eE)), t10), o2 = null, s2 = ew;
    (e10.includes(a2[ew]) || e10.some(function(e11) {
      return tx[ew].includes(e11);
    })) && (s2 = ew), (e10.includes(a2[eE]) || e10.some(function(e11) {
      return tx[eE].includes(e11);
    })) && (s2 = eE);
    var l2 = e10.reduce(function(e11, t11) {
      var n3, r3, l3, c2, d2 = (n3 = eY.cssPrefix, l3 = (r3 = t11.split("-"))[0], c2 = r3.slice(1).join("-"), l3 !== n3 || "" === c2 || ~eH.indexOf(c2) ? null : c2);
      if (ti[t11] ? (o2 = t11 = to[s2].includes(t11) ? e_[s2][t11] : t11, e11.prefix = t11) : tp[s2].indexOf(t11) > -1 ? (o2 = t11, e11.prefix = tv(t11, { family: s2 })) : d2 ? e11.iconName = d2 : t11 !== eY.replacementClass && t11 !== a2[ew] && t11 !== a2[eE] && e11.rest.push(t11), !i2 && e11.prefix && e11.iconName) {
        var f2 = "fa" === o2 ? ty(e11.iconName) : {}, u2 = tb(e11.prefix, e11.iconName);
        f2.prefix && (o2 = null), e11.iconName = f2.iconName || u2 || e11.iconName, e11.prefix = f2.prefix || e11.prefix, "far" !== e11.prefix || ti.far || !ti.fas || eY.autoFetchSvg || (e11.prefix = "fas");
      }
      return e11;
    }, tg());
    return (e10.includes("fa-brands") || e10.includes("fab")) && (l2.prefix = "fab"), (e10.includes("fa-duotone") || e10.includes("fad")) && (l2.prefix = "fad"), !l2.prefix && s2 === eE && (ti.fass || eY.autoFetchSvg) && (l2.prefix = "fass", l2.iconName = tb(l2.prefix, l2.iconName) || l2.iconName), ("fa" === l2.prefix || "fa" === o2) && (l2.prefix = ts || "fas"), l2;
  }
  var tS = (function() {
    var e10;
    function t10() {
      if (!(this instanceof t10)) throw TypeError("Cannot call a class as a function");
      this.definitions = {};
    }
    return e10 = [{ key: "add", value: function() {
      for (var e11 = this, t11 = arguments.length, n2 = Array(t11), r2 = 0; r2 < t11; r2++) n2[r2] = arguments[r2];
      var i2 = n2.reduce(this._pullDefinitions, {});
      Object.keys(i2).forEach(function(t12) {
        e11.definitions[t12] = G(G({}, e11.definitions[t12] || {}), i2[t12]), tr(t12, i2[t12]);
        var n3 = eO[ew][t12];
        n3 && tr(n3, i2[t12]), tm();
      });
    } }, { key: "reset", value: function() {
      this.definitions = {};
    } }, { key: "_pullDefinitions", value: function(e11, t11) {
      var n2 = t11.prefix && t11.iconName && t11.icon ? { 0: t11 } : t11;
      return Object.keys(n2).map(function(t12) {
        var r2 = n2[t12], i2 = r2.prefix, a2 = r2.iconName, o2 = r2.icon, s2 = o2[2];
        e11[i2] || (e11[i2] = {}), s2.length > 0 && s2.forEach(function(t13) {
          "string" == typeof t13 && (e11[i2][t13] = o2);
        }), e11[i2][a2] = o2;
      }), e11;
    } }], (function(e11, t11) {
      for (var n2 = 0; n2 < t11.length; n2++) {
        var r2 = t11[n2];
        r2.enumerable = r2.enumerable || false, r2.configurable = true, "value" in r2 && (r2.writable = true), Object.defineProperty(e11, r2.key, r2);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })(), tw = [], tE = {}, tC = {}, tT = Object.keys(tC);
  function tj(e10, t10) {
    for (var n2 = arguments.length, r2 = Array(n2 > 2 ? n2 - 2 : 0), i2 = 2; i2 < n2; i2++) r2[i2 - 2] = arguments[i2];
    return (tE[e10] || []).forEach(function(e11) {
      t10 = e11.apply(null, [t10].concat(r2));
    }), t10;
  }
  function tL(e10) {
    for (var t10 = arguments.length, n2 = Array(t10 > 1 ? t10 - 1 : 0), r2 = 1; r2 < t10; r2++) n2[r2 - 1] = arguments[r2];
    (tE[e10] || []).forEach(function(e11) {
      e11.apply(null, n2);
    });
  }
  function tO() {
    var e10 = arguments[0], t10 = Array.prototype.slice.call(arguments, 1);
    return tC[e10] ? tC[e10].apply(null, t10) : void 0;
  }
  function t_(e10) {
    "fa" === e10.prefix && (e10.prefix = "fas");
    var t10 = e10.iconName, n2 = e10.prefix || ts;
    if (t10) return t10 = tb(n2, t10) || t10, e7(tI.definitions, n2, t10) || e7(e4.styles, n2, t10);
  }
  var tI = new tS(), tN = { noAuto: function() {
    eY.autoReplaceSvg = false, eY.observeMutations = false, tL("noAuto");
  }, config: eY, dom: { i2svg: function() {
    var e10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    return eu ? (tL("beforeI2svg", e10), tO("pseudoElements2svg", e10), tO("i2svg", e10)) : Promise.reject("Operation requires a DOM of some kind.");
  }, watch: function() {
    var e10, t10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, n2 = t10.autoReplaceSvgRoot;
    false === eY.autoReplaceSvg && (eY.autoReplaceSvg = true), eY.observeMutations = true, e10 = function() {
      tA({ autoReplaceSvgRoot: n2 }), tL("watch", t10);
    }, eu && (e6 ? setTimeout(e10, 0) : e8.push(e10));
  } }, parse: { icon: function(e10) {
    if (null === e10) return null;
    if ("object" === V(e10) && e10.prefix && e10.iconName) return { prefix: e10.prefix, iconName: tb(e10.prefix, e10.iconName) || e10.iconName };
    if (Array.isArray(e10) && 2 === e10.length) {
      var t10 = 0 === e10[1].indexOf("fa-") ? e10[1].slice(3) : e10[1], n2 = tv(e10[0]);
      return { prefix: n2, iconName: tb(n2, t10) || t10 };
    }
    if ("string" == typeof e10 && (e10.indexOf("".concat(eY.cssPrefix, "-")) > -1 || e10.match(eI))) {
      var r2 = tk(e10.split(" "), { skipLookups: true });
      return { prefix: r2.prefix || ts, iconName: tb(r2.prefix, r2.iconName) || r2.iconName };
    }
    if ("string" == typeof e10) {
      var i2 = ts;
      return { prefix: i2, iconName: tb(i2, e10) || e10 };
    }
  } }, library: tI, findIconDefinition: t_, toHtml: e9 }, tA = function() {
    var e10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t10 = e10.autoReplaceSvgRoot, n2 = void 0 === t10 ? ec : t10;
    (Object.keys(e4.styles).length > 0 || eY.autoFetchSvg) && eu && eY.autoReplaceSvg && tN.dom.i2svg({ node: n2 });
  };
  function tP(e10, t10) {
    return Object.defineProperty(e10, "abstract", { get: t10 }), Object.defineProperty(e10, "html", { get: function() {
      return e10.abstract.map(function(e11) {
        return e9(e11);
      });
    } }), Object.defineProperty(e10, "node", { get: function() {
      if (eu) {
        var t11 = ec.createElement("div");
        return t11.innerHTML = e10.html, t11.children;
      }
    } }), e10;
  }
  function tD(e10) {
    var t10, n2, r2, i2, a2, o2, s2 = e10.icons, l2 = s2.main, c2 = s2.mask, d2 = e10.prefix, f2 = e10.iconName, u2 = e10.transform, p2 = e10.symbol, m2 = e10.title, h2 = e10.maskId, b2 = e10.titleId, y2 = e10.extra, g2 = e10.watchable, v2 = c2.found ? c2 : l2, x2 = v2.width, k2 = v2.height, S2 = "fak" === d2, w2 = [eY.replacementClass, f2 ? "".concat(eY.cssPrefix, "-").concat(f2) : ""].filter(function(e11) {
      return -1 === y2.classes.indexOf(e11);
    }).filter(function(e11) {
      return "" !== e11 || !!e11;
    }).concat(y2.classes).join(" "), E2 = { children: [], attributes: G(G({}, y2.attributes), {}, { "data-prefix": d2, "data-icon": f2, class: w2, role: y2.attributes.role || "img", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 ".concat(x2, " ").concat(k2) }) }, C2 = S2 && !~y2.classes.indexOf("fa-fw") ? { width: "".concat(x2 / k2 * 1, "em") } : {};
    void 0 !== g2 && g2 && (E2.attributes[eb] = ""), m2 && (E2.children.push({ tag: "title", attributes: { id: E2.attributes["aria-labelledby"] || "title-".concat(b2 || eV()) }, children: [m2] }), delete E2.attributes.title);
    var T2 = G(G({}, E2), {}, { prefix: d2, iconName: f2, main: l2, mask: c2, maskId: h2, transform: u2, symbol: p2, styles: G(G({}, C2), y2.styles) }), j2 = c2.found && l2.found ? tO("generateAbstractMask", T2) || { children: [], attributes: {} } : tO("generateAbstractIcon", T2) || { children: [], attributes: {} }, L2 = j2.children, O2 = j2.attributes;
    return (T2.children = L2, T2.attributes = O2, p2) ? (t10 = T2.prefix, n2 = T2.iconName, r2 = T2.children, i2 = T2.attributes, o2 = true === (a2 = T2.symbol) ? "".concat(t10, "-").concat(eY.cssPrefix, "-").concat(n2) : a2, [{ tag: "svg", attributes: { style: "display: none;" }, children: [{ tag: "symbol", attributes: G(G({}, i2), {}, { id: o2 }), children: r2 }] }]) : (function(e11) {
      var t11 = e11.children, n3 = e11.main, r3 = e11.mask, i3 = e11.attributes, a3 = e11.styles, o3 = e11.transform;
      if (e0(o3) && n3.found && !r3.found) {
        var s3 = { x: n3.width / n3.height / 2, y: 0.5 };
        i3.style = eQ(G(G({}, a3), {}, { "transform-origin": "".concat(s3.x + o3.x / 16, "em ").concat(s3.y + o3.y / 16, "em") }));
      }
      return [{ tag: "svg", attributes: i3, children: t11 }];
    })(T2);
  }
  function tB(e10) {
    var t10, n2, r2, i2, a2, o2, s2, l2 = e10.content, c2 = e10.width, d2 = e10.height, f2 = e10.transform, u2 = e10.title, p2 = e10.extra, m2 = e10.watchable, h2 = G(G(G({}, p2.attributes), u2 ? { title: u2 } : {}), {}, { class: p2.classes.join(" ") });
    void 0 !== m2 && m2 && (h2[eb] = "");
    var b2 = G({}, p2.styles);
    e0(f2) && (n2 = (t10 = { transform: f2, startCentered: true, width: c2, height: d2 }).transform, r2 = t10.width, i2 = t10.height, o2 = void 0 !== (a2 = t10.startCentered) && a2, s2 = "", o2 && ep ? s2 += "translate(".concat(n2.x / 16 - (void 0 === r2 ? 16 : r2) / 2, "em, ").concat(n2.y / 16 - (void 0 === i2 ? 16 : i2) / 2, "em) ") : o2 ? s2 += "translate(calc(-50% + ".concat(n2.x / 16, "em), calc(-50% + ").concat(n2.y / 16, "em)) ") : s2 += "translate(".concat(n2.x / 16, "em, ").concat(n2.y / 16, "em) "), s2 += "scale(".concat(n2.size / 16 * (n2.flipX ? -1 : 1), ", ").concat(n2.size / 16 * (n2.flipY ? -1 : 1), ") "), b2.transform = s2 += "rotate(".concat(n2.rotate, "deg) "), b2["-webkit-transform"] = b2.transform);
    var y2 = eQ(b2);
    y2.length > 0 && (h2.style = y2);
    var g2 = [];
    return g2.push({ tag: "span", attributes: h2, children: [l2] }), u2 && g2.push({ tag: "span", attributes: { class: "sr-only" }, children: [u2] }), g2;
  }
  var tM = e4.styles;
  function tz(e10) {
    var t10 = e10[0], n2 = e10[1], r2 = Z(e10.slice(4), 1)[0];
    return { found: true, width: t10, height: n2, icon: Array.isArray(r2) ? { tag: "g", attributes: { class: "".concat(eY.cssPrefix, "-").concat(ez) }, children: [{ tag: "path", attributes: { class: "".concat(eY.cssPrefix, "-").concat(e$), fill: "currentColor", d: r2[0] } }, { tag: "path", attributes: { class: "".concat(eY.cssPrefix, "-").concat(eR), fill: "currentColor", d: r2[1] } }] } : { tag: "path", attributes: { fill: "currentColor", d: r2 } } };
  }
  var tR = { found: false, width: 512, height: 512 };
  function t$(e10, t10) {
    var n2 = t10;
    return "fa" === t10 && null !== eY.styleDefault && (t10 = ts), new Promise(function(r2, i2) {
      if (tO("missingIconAbstract"), "fa" === n2) {
        var a2, o2, s2 = ty(e10) || {};
        e10 = s2.iconName || e10, t10 = s2.prefix || t10;
      }
      if (e10 && t10 && tM[t10] && tM[t10][e10]) return r2(tz(tM[t10][e10]));
      a2 = e10, o2 = t10, eS || eY.showMissingIcons || !a2 || console.error('Icon with name "'.concat(a2, '" and prefix "').concat(o2, '" is missing.')), r2(G(G({}, tR), {}, { icon: eY.showMissingIcons && e10 && tO("missingIconAbstract") || {} }));
    });
  }
  var tK = function() {
  }, tH = eY.measurePerformance && ef && ef.mark && ef.measure ? ef : { mark: tK, measure: tK }, tF = 'FA "6.5.2"', tW = function(e10) {
    tH.mark("".concat(tF, " ").concat(e10, " ends")), tH.measure("".concat(tF, " ").concat(e10), "".concat(tF, " ").concat(e10, " begins"), "".concat(tF, " ").concat(e10, " ends"));
  }, tq = function(e10) {
    return tH.mark("".concat(tF, " ").concat(e10, " begins")), function() {
      return tW(e10);
    };
  }, tY = function() {
  };
  function tU(e10) {
    return "string" == typeof (e10.getAttribute ? e10.getAttribute(eb) : null);
  }
  function tG(e10) {
    return ec.createElementNS("http://www.w3.org/2000/svg", e10);
  }
  function tV(e10) {
    return ec.createElement(e10);
  }
  var tX = { replace: function(e10) {
    var t10 = e10[0];
    if (t10.parentNode) if (e10[1].forEach(function(e11) {
      t10.parentNode.insertBefore((function e12(t11) {
        var n3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r3 = n3.ceFn, i2 = void 0 === r3 ? "svg" === t11.tag ? tG : tV : r3;
        if ("string" == typeof t11) return ec.createTextNode(t11);
        var a2 = i2(t11.tag);
        return Object.keys(t11.attributes || []).forEach(function(e13) {
          a2.setAttribute(e13, t11.attributes[e13]);
        }), (t11.children || []).forEach(function(t12) {
          a2.appendChild(e12(t12, { ceFn: i2 }));
        }), a2;
      })(e11), t10);
    }), null === t10.getAttribute(eb) && eY.keepOriginalSource) {
      var n2, r2 = ec.createComment((n2 = " ".concat(t10.outerHTML, " "), n2 = "".concat(n2, "Font Awesome fontawesome.com ")));
      t10.parentNode.replaceChild(r2, t10);
    } else t10.remove();
  }, nest: function(e10) {
    var t10 = e10[0], n2 = e10[1];
    if (~eZ(t10).indexOf(eY.replacementClass)) return tX.replace(e10);
    var r2 = new RegExp("".concat(eY.cssPrefix, "-.*"));
    if (delete n2[0].attributes.id, n2[0].attributes.class) {
      var i2 = n2[0].attributes.class.split(" ").reduce(function(e11, t11) {
        return t11 === eY.replacementClass || t11.match(r2) ? e11.toSvg.push(t11) : e11.toNode.push(t11), e11;
      }, { toNode: [], toSvg: [] });
      n2[0].attributes.class = i2.toSvg.join(" "), 0 === i2.toNode.length ? t10.removeAttribute("class") : t10.setAttribute("class", i2.toNode.join(" "));
    }
    var a2 = n2.map(function(e11) {
      return e9(e11);
    }).join("\n");
    t10.setAttribute(eb, ""), t10.innerHTML = a2;
  } };
  function tZ(e10) {
    e10();
  }
  function tJ(e10, t10) {
    var n2 = "function" == typeof t10 ? t10 : tY;
    if (0 === e10.length) n2();
    else {
      var r2 = tZ;
      "async" === eY.mutateApproach && (r2 = el.requestAnimationFrame || tZ), r2(function() {
        var t11 = true === eY.autoReplaceSvg ? tX.replace : tX[eY.autoReplaceSvg] || tX.replace, r3 = tq("mutate");
        e10.map(t11), r3(), n2();
      });
    }
  }
  var tQ = false, t0 = null;
  function t1(e10) {
    if (ed && eY.observeMutations) {
      var t10 = e10.treeCallback, n2 = void 0 === t10 ? tY : t10, r2 = e10.nodeCallback, i2 = void 0 === r2 ? tY : r2, a2 = e10.pseudoElementsCallback, o2 = void 0 === a2 ? tY : a2, s2 = e10.observeMutationsRoot, l2 = void 0 === s2 ? ec : s2;
      t0 = new ed(function(e11) {
        if (!tQ) {
          var t11 = ts;
          eX(e11).forEach(function(e12) {
            if ("childList" === e12.type && e12.addedNodes.length > 0 && !tU(e12.addedNodes[0]) && (eY.searchPseudoElements && o2(e12.target), n2(e12.target)), "attributes" === e12.type && e12.target.parentNode && eY.searchPseudoElements && o2(e12.target.parentNode), "attributes" === e12.type && tU(e12.target) && ~eM.indexOf(e12.attributeName)) if ("class" === e12.attributeName && (a3 = (r3 = e12.target).getAttribute ? r3.getAttribute(eg) : null, s3 = r3.getAttribute ? r3.getAttribute(ev) : null, a3 && s3)) {
              var r3, a3, s3, l3, c2 = tk(eZ(e12.target)), d2 = c2.prefix, f2 = c2.iconName;
              e12.target.setAttribute(eg, d2 || t11), f2 && e12.target.setAttribute(ev, f2);
            } else (l3 = e12.target) && l3.classList && l3.classList.contains && l3.classList.contains(eY.replacementClass) && i2(e12.target);
          });
        }
      }), eu && t0.observe(l2, { childList: true, attributes: true, characterData: true, subtree: true });
    }
  }
  function t2(e10) {
    var t10, n2, r2, i2, a2, o2, s2, l2, c2, d2, f2, u2, p2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { styleParser: true }, m2 = (i2 = (t10 = e10).getAttribute("data-prefix"), a2 = t10.getAttribute("data-icon"), o2 = void 0 !== t10.innerText ? t10.innerText.trim() : "", ((s2 = tk(eZ(t10))).prefix || (s2.prefix = ts), i2 && a2 && (s2.prefix = i2, s2.iconName = a2), s2.iconName && s2.prefix) ? s2 : (s2.prefix && o2.length > 0 && (n2 = s2.prefix, r2 = t10.innerText, s2.iconName = (tc[n2] || {})[r2] || th(s2.prefix, tt(t10.innerText))), !s2.iconName && eY.autoFetchSvg && t10.firstChild && t10.firstChild.nodeType === Node.TEXT_NODE && (s2.iconName = t10.firstChild.data), s2)), h2 = m2.iconName, b2 = m2.prefix, y2 = m2.rest, g2 = (l2 = eX(e10.attributes).reduce(function(e11, t11) {
      return "class" !== e11.name && "style" !== e11.name && (e11[t11.name] = t11.value), e11;
    }, {}), c2 = e10.getAttribute("title"), d2 = e10.getAttribute("data-fa-title-id"), eY.autoA11y && (c2 ? l2["aria-labelledby"] = "".concat(eY.replacementClass, "-title-").concat(d2 || eV()) : (l2["aria-hidden"] = "true", l2.focusable = "false")), l2), v2 = tj("parseNodeAttributes", {}, e10), x2 = p2.styleParser ? (f2 = e10.getAttribute("style"), u2 = [], f2 && (u2 = f2.split(";").reduce(function(e11, t11) {
      var n3 = t11.split(":"), r3 = n3[0], i3 = n3.slice(1);
      return r3 && i3.length > 0 && (e11[r3] = i3.join(":").trim()), e11;
    }, {})), u2) : [];
    return G({ iconName: h2, title: e10.getAttribute("title"), titleId: e10.getAttribute("data-fa-title-id"), prefix: b2, transform: eG, mask: { iconName: null, prefix: null, rest: [] }, maskId: null, symbol: false, extra: { classes: y2, styles: x2, attributes: g2 } }, v2);
  }
  var t5 = e4.styles;
  function t3(e10) {
    var t10 = "nest" === eY.autoReplaceSvg ? t2(e10, { styleParser: false }) : t2(e10);
    return ~t10.extra.classes.indexOf(eN) ? tO("generateLayersText", e10, t10) : tO("generateSvgReplacementMutation", e10, t10);
  }
  var t4 = /* @__PURE__ */ new Set();
  function t8(e10) {
    var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    if (!eu) return Promise.resolve();
    var n2 = ec.documentElement.classList, r2 = function(e11) {
      return n2.add("".concat(ex, "-").concat(e11));
    }, i2 = function(e11) {
      return n2.remove("".concat(ex, "-").concat(e11));
    }, a2 = eY.autoFetchSvg ? t4 : eC.map(function(e11) {
      return "fa-".concat(e11);
    }).concat(Object.keys(t5));
    a2.includes("fa") || a2.push("fa");
    var o2 = [".".concat(eN, ":not([").concat(eb, "])")].concat(a2.map(function(e11) {
      return ".".concat(e11, ":not([").concat(eb, "])");
    })).join(", ");
    if (0 === o2.length) return Promise.resolve();
    var s2 = [];
    try {
      s2 = eX(e10.querySelectorAll(o2));
    } catch (e11) {
    }
    if (!(s2.length > 0)) return Promise.resolve();
    r2("pending"), i2("complete");
    var l2 = tq("onTree"), c2 = s2.reduce(function(e11, t11) {
      try {
        var n3 = t3(t11);
        n3 && e11.push(n3);
      } catch (e12) {
        eS || "MissingIcon" !== e12.name || console.error(e12);
      }
      return e11;
    }, []);
    return new Promise(function(e11, n3) {
      Promise.all(c2).then(function(n4) {
        tJ(n4, function() {
          r2("active"), r2("complete"), i2("pending"), "function" == typeof t10 && t10(), l2(), e11();
        });
      }).catch(function(e12) {
        l2(), n3(e12);
      });
    });
  }
  function t6(e10) {
    var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    t3(e10).then(function(e11) {
      e11 && tJ([e11], t10);
    });
  }
  eC.map(function(e10) {
    t4.add("fa-".concat(e10));
  }), Object.keys(ej[ew]).map(t4.add.bind(t4)), Object.keys(ej[eE]).map(t4.add.bind(t4)), t4 = J(t4);
  var t9 = function(e10) {
    var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = t10.transform, r2 = void 0 === n2 ? eG : n2, i2 = t10.symbol, a2 = void 0 !== i2 && i2, o2 = t10.mask, s2 = void 0 === o2 ? null : o2, l2 = t10.maskId, c2 = void 0 === l2 ? null : l2, d2 = t10.title, f2 = void 0 === d2 ? null : d2, u2 = t10.titleId, p2 = void 0 === u2 ? null : u2, m2 = t10.classes, h2 = void 0 === m2 ? [] : m2, b2 = t10.attributes, y2 = void 0 === b2 ? {} : b2, g2 = t10.styles, v2 = void 0 === g2 ? {} : g2;
    if (e10) {
      var x2 = e10.prefix, k2 = e10.iconName, S2 = e10.icon;
      return tP(G({ type: "icon" }, e10), function() {
        return tL("beforeDOMElementCreation", { iconDefinition: e10, params: t10 }), eY.autoA11y && (f2 ? y2["aria-labelledby"] = "".concat(eY.replacementClass, "-title-").concat(p2 || eV()) : (y2["aria-hidden"] = "true", y2.focusable = "false")), tD({ icons: { main: tz(S2), mask: s2 ? tz(s2.icon) : { found: false, width: null, height: null, icon: {} } }, prefix: x2, iconName: k2, transform: G(G({}, eG), r2), symbol: a2, title: f2, maskId: c2, titleId: p2, extra: { attributes: y2, styles: v2, classes: h2 } });
      });
    }
  }, t7 = RegExp('"', "ug");
  function ne(e10, t10) {
    var n2 = "".concat("data-fa-pseudo-element-pending").concat(t10.replace(":", "-"));
    return new Promise(function(r2, i2) {
      if (null !== e10.getAttribute(n2)) return r2();
      var a2 = eX(e10.children).filter(function(e11) {
        return e11.getAttribute(ey) === t10;
      })[0], o2 = el.getComputedStyle(e10, t10), s2 = o2.getPropertyValue("font-family").match(eA), l2 = o2.getPropertyValue("font-weight"), c2 = o2.getPropertyValue("content");
      if (a2 && !s2) return e10.removeChild(a2), r2();
      if (s2 && "none" !== c2 && "" !== c2) {
        var d2 = o2.getPropertyValue("content"), f2 = ~["Sharp"].indexOf(s2[2]) ? eE : ew, u2 = ~["Solid", "Regular", "Light", "Thin", "Duotone", "Brands", "Kit"].indexOf(s2[2]) ? eL[f2][s2[2].toLowerCase()] : eP[f2][l2], p2 = (C2 = (k2 = (v2 = w2 = d2.replace(t7, "")).length, (E2 = (S2 = v2.charCodeAt(0)) >= 55296 && S2 <= 56319 && k2 > 1 && (x2 = v2.charCodeAt(1)) >= 56320 && x2 <= 57343 ? (S2 - 55296) * 1024 + x2 - 56320 + 65536 : S2) >= 1105920 && E2 <= 1112319), { value: (T2 = 2 === w2.length && w2[0] === w2[1]) ? tt(w2[0]) : tt(w2), isSecondary: C2 || T2 }), m2 = p2.value, h2 = p2.isSecondary, b2 = s2[0].startsWith("FontAwesome"), y2 = th(u2, m2), g2 = y2;
        if (b2) {
          var v2, x2, k2, S2, w2, E2, C2, T2, j2, L2, O2 = (j2 = tf[m2], L2 = th("fas", m2), j2 || (L2 ? { prefix: "fas", iconName: L2 } : null) || { prefix: null, iconName: null });
          O2.iconName && O2.prefix && (y2 = O2.iconName, u2 = O2.prefix);
        }
        if (!y2 || h2 || a2 && a2.getAttribute(eg) === u2 && a2.getAttribute(ev) === g2) r2();
        else {
          e10.setAttribute(n2, g2), a2 && e10.removeChild(a2);
          var _2 = { iconName: null, title: null, titleId: null, prefix: null, transform: eG, symbol: false, mask: { iconName: null, prefix: null, rest: [] }, maskId: null, extra: { classes: [], styles: {}, attributes: {} } }, I2 = _2.extra;
          I2.attributes[ey] = t10, t$(y2, u2).then(function(i3) {
            var a3 = tD(G(G({}, _2), {}, { icons: { main: i3, mask: tg() }, prefix: u2, iconName: g2, extra: I2, watchable: true })), o3 = ec.createElementNS("http://www.w3.org/2000/svg", "svg");
            "::before" === t10 ? e10.insertBefore(o3, e10.firstChild) : e10.appendChild(o3), o3.outerHTML = a3.map(function(e11) {
              return e9(e11);
            }).join("\n"), e10.removeAttribute(n2), r2();
          }).catch(i2);
        }
      } else r2();
    });
  }
  function nt(e10) {
    return Promise.all([ne(e10, "::before"), ne(e10, "::after")]);
  }
  function nn(e10) {
    return e10.parentNode !== document.head && !~ek.indexOf(e10.tagName.toUpperCase()) && !e10.getAttribute(ey) && (!e10.parentNode || "svg" !== e10.parentNode.tagName);
  }
  function nr(e10) {
    if (eu) return new Promise(function(t10, n2) {
      var r2 = eX(e10.querySelectorAll("*")).filter(nn).map(nt), i2 = tq("searchPseudoElements");
      tQ = true, Promise.all(r2).then(function() {
        i2(), tQ = false, t10();
      }).catch(function() {
        i2(), tQ = false, n2();
      });
    });
  }
  var ni = false, na = function(e10) {
    return e10.toLowerCase().split(" ").reduce(function(e11, t10) {
      var n2 = t10.toLowerCase().split("-"), r2 = n2[0], i2 = n2.slice(1).join("-");
      if (r2 && "h" === i2) return e11.flipX = true, e11;
      if (r2 && "v" === i2) return e11.flipY = true, e11;
      if (isNaN(i2 = parseFloat(i2))) return e11;
      switch (r2) {
        case "grow":
          e11.size = e11.size + i2;
          break;
        case "shrink":
          e11.size = e11.size - i2;
          break;
        case "left":
          e11.x = e11.x - i2;
          break;
        case "right":
          e11.x = e11.x + i2;
          break;
        case "up":
          e11.y = e11.y - i2;
          break;
        case "down":
          e11.y = e11.y + i2;
          break;
        case "rotate":
          e11.rotate = e11.rotate + i2;
      }
      return e11;
    }, { size: 16, x: 0, y: 0, flipX: false, flipY: false, rotate: 0 });
  }, no = { x: 0, y: 0, width: "100%", height: "100%" };
  function ns(e10) {
    var t10 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
    return e10.attributes && (e10.attributes.fill || t10) && (e10.attributes.fill = "black"), e10;
  }
  tw = [{ mixout: function() {
    return { dom: { css: e1, insertCss: e5 } };
  }, hooks: function() {
    return { beforeDOMElementCreation: function() {
      e5();
    }, beforeI2svg: function() {
      e5();
    } };
  } }, { mixout: function() {
    return { icon: function(e10) {
      var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = (e10 || {}).icon ? e10 : t_(e10 || {}), r2 = t10.mask;
      return r2 && (r2 = (r2 || {}).icon ? r2 : t_(r2 || {})), t9(n2, G(G({}, t10), {}, { mask: r2 }));
    } };
  }, hooks: function() {
    return { mutationObserverCallbacks: function(e10) {
      return e10.treeCallback = t8, e10.nodeCallback = t6, e10;
    } };
  }, provides: function(e10) {
    e10.i2svg = function(e11) {
      var t10 = e11.node, n2 = void 0 === t10 ? ec : t10, r2 = e11.callback;
      return t8(n2, void 0 === r2 ? function() {
      } : r2);
    }, e10.generateSvgReplacementMutation = function(e11, t10) {
      var n2 = t10.iconName, r2 = t10.title, i2 = t10.titleId, a2 = t10.prefix, o2 = t10.transform, s2 = t10.symbol, l2 = t10.mask, c2 = t10.maskId, d2 = t10.extra;
      return new Promise(function(t11, f2) {
        Promise.all([t$(n2, a2), l2.iconName ? t$(l2.iconName, l2.prefix) : Promise.resolve({ found: false, width: 512, height: 512, icon: {} })]).then(function(l3) {
          var f3 = Z(l3, 2);
          t11([e11, tD({ icons: { main: f3[0], mask: f3[1] }, prefix: a2, iconName: n2, transform: o2, symbol: s2, maskId: c2, title: r2, titleId: i2, extra: d2, watchable: true })]);
        }).catch(f2);
      });
    }, e10.generateAbstractIcon = function(e11) {
      var t10, n2 = e11.children, r2 = e11.attributes, i2 = e11.main, a2 = e11.transform, o2 = eQ(e11.styles);
      return o2.length > 0 && (r2.style = o2), e0(a2) && (t10 = tO("generateAbstractTransformGrouping", { main: i2, transform: a2, containerWidth: i2.width, iconWidth: i2.width })), n2.push(t10 || i2.icon), { children: n2, attributes: r2 };
    };
  } }, { mixout: function() {
    return { layer: function(e10) {
      var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = t10.classes, r2 = void 0 === n2 ? [] : n2;
      return tP({ type: "layer" }, function() {
        tL("beforeDOMElementCreation", { assembler: e10, params: t10 });
        var n3 = [];
        return e10(function(e11) {
          Array.isArray(e11) ? e11.map(function(e12) {
            n3 = n3.concat(e12.abstract);
          }) : n3 = n3.concat(e11.abstract);
        }), [{ tag: "span", attributes: { class: ["".concat(eY.cssPrefix, "-layers")].concat(J(r2)).join(" ") }, children: n3 }];
      });
    } };
  } }, { mixout: function() {
    return { counter: function(e10) {
      var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = t10.title, r2 = void 0 === n2 ? null : n2, i2 = t10.classes, a2 = void 0 === i2 ? [] : i2, o2 = t10.attributes, s2 = void 0 === o2 ? {} : o2, l2 = t10.styles, c2 = void 0 === l2 ? {} : l2;
      return tP({ type: "counter", content: e10 }, function() {
        var n3, i3, o3, l3, d2, f2, u2;
        return tL("beforeDOMElementCreation", { content: e10, params: t10 }), i3 = (n3 = { content: e10.toString(), title: r2, extra: { attributes: s2, styles: c2, classes: ["".concat(eY.cssPrefix, "-layers-counter")].concat(J(a2)) } }).content, o3 = n3.title, d2 = G(G(G({}, (l3 = n3.extra).attributes), o3 ? { title: o3 } : {}), {}, { class: l3.classes.join(" ") }), (f2 = eQ(l3.styles)).length > 0 && (d2.style = f2), (u2 = []).push({ tag: "span", attributes: d2, children: [i3] }), o3 && u2.push({ tag: "span", attributes: { class: "sr-only" }, children: [o3] }), u2;
      });
    } };
  } }, { mixout: function() {
    return { text: function(e10) {
      var t10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, n2 = t10.transform, r2 = void 0 === n2 ? eG : n2, i2 = t10.title, a2 = void 0 === i2 ? null : i2, o2 = t10.classes, s2 = void 0 === o2 ? [] : o2, l2 = t10.attributes, c2 = void 0 === l2 ? {} : l2, d2 = t10.styles, f2 = void 0 === d2 ? {} : d2;
      return tP({ type: "text", content: e10 }, function() {
        return tL("beforeDOMElementCreation", { content: e10, params: t10 }), tB({ content: e10, transform: G(G({}, eG), r2), title: a2, extra: { attributes: c2, styles: f2, classes: ["".concat(eY.cssPrefix, "-layers-text")].concat(J(s2)) } });
      });
    } };
  }, provides: function(e10) {
    e10.generateLayersText = function(e11, t10) {
      var n2 = t10.title, r2 = t10.transform, i2 = t10.extra, a2 = null, o2 = null;
      if (ep) {
        var s2 = parseInt(getComputedStyle(e11).fontSize, 10), l2 = e11.getBoundingClientRect();
        a2 = l2.width / s2, o2 = l2.height / s2;
      }
      return eY.autoA11y && !n2 && (i2.attributes["aria-hidden"] = "true"), Promise.resolve([e11, tB({ content: e11.innerHTML, width: a2, height: o2, transform: r2, title: n2, extra: i2, watchable: true })]);
    };
  } }, { hooks: function() {
    return { mutationObserverCallbacks: function(e10) {
      return e10.pseudoElementsCallback = nr, e10;
    } };
  }, provides: function(e10) {
    e10.pseudoElements2svg = function(e11) {
      var t10 = e11.node, n2 = void 0 === t10 ? ec : t10;
      eY.searchPseudoElements && nr(n2);
    };
  } }, { mixout: function() {
    return { dom: { unwatch: function() {
      tQ = true, ni = true;
    } } };
  }, hooks: function() {
    return { bootstrap: function() {
      t1(tj("mutationObserverCallbacks", {}));
    }, noAuto: function() {
      t0 && t0.disconnect();
    }, watch: function(e10) {
      var t10 = e10.observeMutationsRoot;
      ni ? tQ = false : t1(tj("mutationObserverCallbacks", { observeMutationsRoot: t10 }));
    } };
  } }, { mixout: function() {
    return { parse: { transform: function(e10) {
      return na(e10);
    } } };
  }, hooks: function() {
    return { parseNodeAttributes: function(e10, t10) {
      var n2 = t10.getAttribute("data-fa-transform");
      return n2 && (e10.transform = na(n2)), e10;
    } };
  }, provides: function(e10) {
    e10.generateAbstractTransformGrouping = function(e11) {
      var t10 = e11.main, n2 = e11.transform, r2 = e11.containerWidth, i2 = e11.iconWidth, a2 = "translate(".concat(32 * n2.x, ", ").concat(32 * n2.y, ") "), o2 = "scale(".concat(n2.size / 16 * (n2.flipX ? -1 : 1), ", ").concat(n2.size / 16 * (n2.flipY ? -1 : 1), ") "), s2 = "rotate(".concat(n2.rotate, " 0 0)"), l2 = { transform: "".concat(a2, " ").concat(o2, " ").concat(s2) }, c2 = { outer: { transform: "translate(".concat(r2 / 2, " 256)") }, inner: l2, path: { transform: "translate(".concat(-(i2 / 2 * 1), " -256)") } };
      return { tag: "g", attributes: G({}, c2.outer), children: [{ tag: "g", attributes: G({}, c2.inner), children: [{ tag: t10.icon.tag, children: t10.icon.children, attributes: G(G({}, t10.icon.attributes), c2.path) }] }] };
    };
  } }, { hooks: function() {
    return { parseNodeAttributes: function(e10, t10) {
      var n2 = t10.getAttribute("data-fa-mask"), r2 = n2 ? tk(n2.split(" ").map(function(e11) {
        return e11.trim();
      })) : tg();
      return r2.prefix || (r2.prefix = ts), e10.mask = r2, e10.maskId = t10.getAttribute("data-fa-mask-id"), e10;
    } };
  }, provides: function(e10) {
    e10.generateAbstractMask = function(e11) {
      var t10, n2, r2, i2, a2, o2, s2, l2, c2 = e11.children, d2 = e11.attributes, f2 = e11.main, u2 = e11.mask, p2 = e11.maskId, m2 = e11.transform, h2 = f2.width, b2 = f2.icon, y2 = u2.width, g2 = u2.icon, v2 = (n2 = (t10 = { transform: m2, containerWidth: y2, iconWidth: h2 }).transform, r2 = t10.containerWidth, i2 = t10.iconWidth, a2 = "translate(".concat(32 * n2.x, ", ").concat(32 * n2.y, ") "), o2 = "scale(".concat(n2.size / 16 * (n2.flipX ? -1 : 1), ", ").concat(n2.size / 16 * (n2.flipY ? -1 : 1), ") "), s2 = "rotate(".concat(n2.rotate, " 0 0)"), l2 = { transform: "".concat(a2, " ").concat(o2, " ").concat(s2) }, { outer: { transform: "translate(".concat(r2 / 2, " 256)") }, inner: l2, path: { transform: "translate(".concat(-(i2 / 2 * 1), " -256)") } }), x2 = { tag: "rect", attributes: G(G({}, no), {}, { fill: "white" }) }, k2 = b2.children ? { children: b2.children.map(ns) } : {}, S2 = { tag: "g", attributes: G({}, v2.inner), children: [ns(G({ tag: b2.tag, attributes: G(G({}, b2.attributes), v2.path) }, k2))] }, w2 = { tag: "g", attributes: G({}, v2.outer), children: [S2] }, E2 = "mask-".concat(p2 || eV()), C2 = "clip-".concat(p2 || eV()), T2 = { tag: "mask", attributes: G(G({}, no), {}, { id: E2, maskUnits: "userSpaceOnUse", maskContentUnits: "userSpaceOnUse" }), children: [x2, w2] }, j2 = { tag: "defs", children: [{ tag: "clipPath", attributes: { id: C2 }, children: "g" === g2.tag ? g2.children : [g2] }, T2] };
      return c2.push(j2, { tag: "rect", attributes: G({ fill: "currentColor", "clip-path": "url(#".concat(C2, ")"), mask: "url(#".concat(E2, ")") }, no) }), { children: c2, attributes: d2 };
    };
  } }, { provides: function(e10) {
    var t10 = false;
    el.matchMedia && (t10 = el.matchMedia("(prefers-reduced-motion: reduce)").matches), e10.missingIconAbstract = function() {
      var e11 = [], n2 = { fill: "currentColor" }, r2 = { attributeType: "XML", repeatCount: "indefinite", dur: "2s" };
      e11.push({ tag: "path", attributes: G(G({}, n2), {}, { d: "M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z" }) });
      var i2 = G(G({}, r2), {}, { attributeName: "opacity" }), a2 = { tag: "circle", attributes: G(G({}, n2), {}, { cx: "256", cy: "364", r: "28" }), children: [] };
      return t10 || a2.children.push({ tag: "animate", attributes: G(G({}, r2), {}, { attributeName: "r", values: "28;14;28;28;14;28;" }) }, { tag: "animate", attributes: G(G({}, i2), {}, { values: "1;0;1;1;0;1;" }) }), e11.push(a2), e11.push({ tag: "path", attributes: G(G({}, n2), {}, { opacity: "1", d: "M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z" }), children: t10 ? [] : [{ tag: "animate", attributes: G(G({}, i2), {}, { values: "1;0;0;0;0;1;" }) }] }), t10 || e11.push({ tag: "path", attributes: G(G({}, n2), {}, { opacity: "0", d: "M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z" }), children: [{ tag: "animate", attributes: G(G({}, i2), {}, { values: "0;0;1;1;0;0;" }) }] }), { tag: "g", attributes: { class: "missing" }, children: e11 };
    };
  } }, { hooks: function() {
    return { parseNodeAttributes: function(e10, t10) {
      var n2 = t10.getAttribute("data-fa-symbol");
      return e10.symbol = null !== n2 && ("" === n2 || n2), e10;
    } };
  } }], tE = {}, Object.keys(tC).forEach(function(e10) {
    -1 === tT.indexOf(e10) && delete tC[e10];
  }), tw.forEach(function(e10) {
    var t10 = e10.mixout ? e10.mixout() : {};
    if (Object.keys(t10).forEach(function(e11) {
      "function" == typeof t10[e11] && (tN[e11] = t10[e11]), "object" === V(t10[e11]) && Object.keys(t10[e11]).forEach(function(n3) {
        tN[e11] || (tN[e11] = {}), tN[e11][n3] = t10[e11][n3];
      });
    }), e10.hooks) {
      var n2 = e10.hooks();
      Object.keys(n2).forEach(function(e11) {
        tE[e11] || (tE[e11] = []), tE[e11].push(n2[e11]);
      });
    }
    e10.provides && e10.provides(tC);
  }), tN.noAuto, tN.config, tN.library, tN.dom;
  var nl = tN.parse;
  tN.findIconDefinition, tN.toHtml;
  var nc = tN.icon;
  tN.layer, tN.text, tN.counter;
  var nd = e.i(691567);
  function nf(e10, t10) {
    var n2 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var r2 = Object.getOwnPropertySymbols(e10);
      t10 && (r2 = r2.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), n2.push.apply(n2, r2);
    }
    return n2;
  }
  function nu(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var n2 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? nf(Object(n2), true).forEach(function(t11) {
        nm(e10, t11, n2[t11]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(n2)) : nf(Object(n2)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(n2, t11));
      });
    }
    return e10;
  }
  function np(e10) {
    return (np = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  function nm(e10, t10, n2) {
    return t10 in e10 ? Object.defineProperty(e10, t10, { value: n2, enumerable: true, configurable: true, writable: true }) : e10[t10] = n2, e10;
  }
  function nh(e10) {
    return (function(e11) {
      if (Array.isArray(e11)) return nb(e11);
    })(e10) || (function(e11) {
      if ("u" > typeof Symbol && null != e11[Symbol.iterator] || null != e11["@@iterator"]) return Array.from(e11);
    })(e10) || (function(e11) {
      if (e11) {
        if ("string" == typeof e11) return nb(e11, void 0);
        var t10 = Object.prototype.toString.call(e11).slice(8, -1);
        if ("Object" === t10 && e11.constructor && (t10 = e11.constructor.name), "Map" === t10 || "Set" === t10) return Array.from(e11);
        if ("Arguments" === t10 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t10)) return nb(e11, void 0);
      }
    })(e10) || (function() {
      throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function nb(e10, t10) {
    (null == t10 || t10 > e10.length) && (t10 = e10.length);
    for (var n2 = 0, r2 = Array(t10); n2 < t10; n2++) r2[n2] = e10[n2];
    return r2;
  }
  function ny(e10) {
    var t10;
    return (t10 = e10 - 0) == t10 ? e10 : (e10 = e10.replace(/[\-_\s]+(.)?/g, function(e11, t11) {
      return t11 ? t11.toUpperCase() : "";
    })).substr(0, 1).toLowerCase() + e10.substr(1);
  }
  var ng = ["style"], nv = false;
  try {
    nv = true;
  } catch (e10) {
  }
  function nx(e10) {
    return e10 && "object" === np(e10) && e10.prefix && e10.iconName && e10.icon ? e10 : nl.icon ? nl.icon(e10) : null === e10 ? null : e10 && "object" === np(e10) && e10.prefix && e10.iconName ? e10 : Array.isArray(e10) && 2 === e10.length ? { prefix: e10[0], iconName: e10[1] } : "string" == typeof e10 ? { prefix: "fas", iconName: e10 } : void 0;
  }
  function nk(e10, t10) {
    return Array.isArray(t10) && t10.length > 0 || !Array.isArray(t10) && t10 ? nm({}, e10, t10) : {};
  }
  var nS = { border: false, className: "", mask: null, maskId: null, fixedWidth: false, inverse: false, flip: false, icon: null, listItem: false, pull: null, pulse: false, rotation: null, size: null, spin: false, spinPulse: false, spinReverse: false, beat: false, fade: false, beatFade: false, bounce: false, shake: false, symbol: false, title: "", titleId: null, transform: null, swapOpacity: false }, nw = I.default.forwardRef(function(e10, t10) {
    var n2, r2, i2, a2, o2, s2, l2, c2, d2, f2, u2, p2, m2, h2, b2, y2, g2, v2, x2, k2, S2 = nu(nu({}, nS), e10), w2 = S2.icon, E2 = S2.mask, C2 = S2.symbol, T2 = S2.className, j2 = S2.title, L2 = S2.titleId, O2 = S2.maskId, _2 = nx(w2), I2 = nk("classes", [].concat(nh((r2 = S2.beat, i2 = S2.fade, a2 = S2.beatFade, o2 = S2.bounce, s2 = S2.shake, l2 = S2.flash, c2 = S2.spin, d2 = S2.spinPulse, f2 = S2.spinReverse, u2 = S2.pulse, p2 = S2.fixedWidth, m2 = S2.inverse, h2 = S2.border, b2 = S2.listItem, y2 = S2.flip, g2 = S2.size, v2 = S2.rotation, x2 = S2.pull, Object.keys((nm(n2 = { "fa-beat": r2, "fa-fade": i2, "fa-beat-fade": a2, "fa-bounce": o2, "fa-shake": s2, "fa-flash": l2, "fa-spin": c2, "fa-spin-reverse": f2, "fa-spin-pulse": d2, "fa-pulse": u2, "fa-fw": p2, "fa-inverse": m2, "fa-border": h2, "fa-li": b2, "fa-flip": true === y2, "fa-flip-horizontal": "horizontal" === y2 || "both" === y2, "fa-flip-vertical": "vertical" === y2 || "both" === y2 }, "fa-".concat(g2), null != g2), nm(n2, "fa-rotate-".concat(v2), null != v2 && 0 !== v2), nm(n2, "fa-pull-".concat(x2), null != x2), nm(n2, "fa-swap-opacity", S2.swapOpacity), k2 = n2)).map(function(e11) {
      return k2[e11] ? e11 : null;
    }).filter(function(e11) {
      return e11;
    }))), nh((T2 || "").split(" ")))), N2 = nk("transform", "string" == typeof S2.transform ? nl.transform(S2.transform) : S2.transform), A2 = nk("mask", nx(E2)), P2 = nc(_2, nu(nu(nu(nu({}, I2), N2), A2), {}, { symbol: C2, title: j2, titleId: L2, maskId: O2 }));
    if (!P2) return !(function() {
      if (!nv && console && "function" == typeof console.error) {
        var e11;
        (e11 = console).error.apply(e11, arguments);
      }
    })("Could not find icon", _2), null;
    var D2 = P2.abstract, B2 = { ref: t10 };
    return Object.keys(S2).forEach(function(e11) {
      nS.hasOwnProperty(e11) || (B2[e11] = S2[e11]);
    }), nE(D2[0], B2);
  });
  nw.displayName = "FontAwesomeIcon", nw.propTypes = { beat: nd.default.bool, border: nd.default.bool, beatFade: nd.default.bool, bounce: nd.default.bool, className: nd.default.string, fade: nd.default.bool, flash: nd.default.bool, mask: nd.default.oneOfType([nd.default.object, nd.default.array, nd.default.string]), maskId: nd.default.string, fixedWidth: nd.default.bool, inverse: nd.default.bool, flip: nd.default.oneOf([true, false, "horizontal", "vertical", "both"]), icon: nd.default.oneOfType([nd.default.object, nd.default.array, nd.default.string]), listItem: nd.default.bool, pull: nd.default.oneOf(["right", "left"]), pulse: nd.default.bool, rotation: nd.default.oneOf([0, 90, 180, 270]), shake: nd.default.bool, size: nd.default.oneOf(["2xs", "xs", "sm", "lg", "xl", "2xl", "1x", "2x", "3x", "4x", "5x", "6x", "7x", "8x", "9x", "10x"]), spin: nd.default.bool, spinPulse: nd.default.bool, spinReverse: nd.default.bool, symbol: nd.default.oneOfType([nd.default.bool, nd.default.string]), title: nd.default.string, titleId: nd.default.string, transform: nd.default.oneOfType([nd.default.string, nd.default.object]), swapOpacity: nd.default.bool };
  var nE = (function e10(t10, n2) {
    var r2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    if ("string" == typeof n2) return n2;
    var i2 = (n2.children || []).map(function(n3) {
      return e10(t10, n3);
    }), a2 = Object.keys(n2.attributes || {}).reduce(function(e11, t11) {
      var r3 = n2.attributes[t11];
      switch (t11) {
        case "class":
          e11.attrs.className = r3, delete n2.attributes.class;
          break;
        case "style":
          e11.attrs.style = r3.split(";").map(function(e12) {
            return e12.trim();
          }).filter(function(e12) {
            return e12;
          }).reduce(function(e12, t12) {
            var n3 = t12.indexOf(":"), r4 = ny(t12.slice(0, n3)), i3 = t12.slice(n3 + 1).trim();
            return r4.startsWith("webkit") ? e12[r4.charAt(0).toUpperCase() + r4.slice(1)] = i3 : e12[r4] = i3, e12;
          }, {});
          break;
        default:
          0 === t11.indexOf("aria-") || 0 === t11.indexOf("data-") ? e11.attrs[t11.toLowerCase()] = r3 : e11.attrs[ny(t11)] = r3;
      }
      return e11;
    }, { attrs: {} }), o2 = r2.style, s2 = (function(e11, t11) {
      if (null == e11) return {};
      var n3, r3, i3 = (function(e12, t12) {
        if (null == e12) return {};
        var n4, r4, i4 = {}, a4 = Object.keys(e12);
        for (r4 = 0; r4 < a4.length; r4++) n4 = a4[r4], t12.indexOf(n4) >= 0 || (i4[n4] = e12[n4]);
        return i4;
      })(e11, t11);
      if (Object.getOwnPropertySymbols) {
        var a3 = Object.getOwnPropertySymbols(e11);
        for (r3 = 0; r3 < a3.length; r3++) n3 = a3[r3], !(t11.indexOf(n3) >= 0) && Object.prototype.propertyIsEnumerable.call(e11, n3) && (i3[n3] = e11[n3]);
      }
      return i3;
    })(r2, ng);
    return a2.attrs.style = nu(nu({}, a2.attrs.style), void 0 === o2 ? {} : o2), t10.apply(void 0, [n2.tag, nu(nu({}, a2.attrs), s2)].concat(nh(i2)));
  }).bind(null, I.default.createElement);
  e.s(["f", 0, nw], 989234), e.s(["f", 0, function(e10) {
    var t10 = e10.label, n2 = e10.tooltipProps, r2 = (0, c.z)(e10, ["label", "tooltipProps"]);
    return (0, d.jsx)(W, (0, c.u)({ placement: "top", shouldWrapChildren: true }, n2, { label: t10, allowMobileTouch: true, children: (0, d.jsx)(q.f, (0, c.u)({ as: "span", color: "gray.500", cursor: "help", fontSize: "sm" }, r2, { children: (0, d.jsx)(nw, { icon: Y }) })) }));
  }], 315261), e.s([], 253120), e.s(["f", 0, function(e10) {
    var t10 = e10.children, n2 = e10.nubbin, r2 = e10.label, i2 = e10.tooltipProps, a2 = e10.boxProps, o2 = (0, c.z)(e10, ["children", "nubbin", "label", "tooltipProps", "boxProps"]);
    return (0, d.jsx)(W, (0, c.u)({ label: r2 || o2.name }, i2, { children: (0, d.jsxs)(u.f, (0, c.u)({ position: "relative" }, a2, { children: [(0, d.jsx)(f.E, (0, c.u)({}, o2, { children: t10 })), (0, d.jsx)(u.f, { bg: o2.bg, pointerEvents: "none", pos: "absolute", left: "calc(50% - ".concat(4, "px)"), top: "-9px", w: "".concat(8, "px"), h: "".concat(8, "px"), transform: "rotate(45deg)", opacity: +!!n2, transitionProperty: "common", transitionDuration: "normal", transitionTimingFunction: "ease" })] })) }));
  }], 662727), e.s([], 600280);
}, 657308, 754640, (e) => {
  "use strict";
  e.i(890490), e.i(876533), e.i(234948), e.i(303027), e.i(127942), e.i(209971), e.i(880091), e.i(78608), e.i(98398), e.i(451910), e.i(253120), e.i(600280), e.i(477323), e.i(306813);
  var t = e.i(189280), n = e.i(391398), r = e.i(428683), i = e.i(969641), a = e.i(613616), o = e.i(721455), s = e.i(148318), l = e.i(285042), c = e.i(182895), d = e.i(704273), f = e.i(259658), u = e.i(935020), p = e.i(918228), m = e.i(887527), h = e.i(244180), b = e.i(756812), y = e.i(989234), g = e.i(191788), v = e.i(131254), x = e.i(801356), k = function(e2) {
    var t2 = e2.activeTab, r2 = e2.tabs, a2 = e2.onTabClick, l2 = e2.size, u2 = e2.dropdownMenuTitle, h2 = e2.dropdownButtonLeftIcon;
    return (0, n.jsxs)(o.k, { closeOnSelect: true, variant: "tabDropdown", children: [(0, n.jsx)(s.f, { as: i.f, alignItems: "center", variant: "ghost", size: void 0 === l2 ? "sm" : l2, rightIcon: (0, n.jsx)(y.f, { icon: b.D }), "data-testid": "tab-dropdown-menu", width: "fit-content", leftIcon: h2 || (null == t2 ? void 0 : t2.icon), children: (0, n.jsx)(m.f, { textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", children: null == t2 ? void 0 : t2.label }) }), (0, n.jsx)(d.f, { minWidth: "".concat(240, "px"), children: (0, n.jsx)(f.f, { defaultValue: null == t2 ? void 0 : t2.key, title: u2, type: "radio", onChange: function(e3) {
      var t3 = r2.find(function(t4) {
        return t4.key === e3;
      });
      t3 && (null == a2 || a2(t3));
    }, value: null == t2 ? void 0 : t2.key, children: r2.map(function(e3) {
      return (0, n.jsx)(c.f, { value: e3.key, gap: 2, children: (0, n.jsxs)(p.f, { gap: 2, direction: "row", alignItems: "center", children: [e3.icon, (0, n.jsx)(m.f, { children: e3.label })] }) }, e3.key);
    }) }) })] });
  }, S = function(e2) {
    var c2, f2, p2, m2 = e2.tabs, x2 = e2.onTabClick, S2 = e2.size, w = void 0 === S2 ? "sm" : S2, E = e2.activeTab, C = e2.variant, T = void 0 === C ? "soft-rounded" : C, j = e2.noOverflow, L = void 0 === j || j, O = e2.dropdownMenuTitle, _ = e2.dropdownButtonLeftIcon, I = e2.trailingContent, N = (0, g.useId)(), A = (0, h.T)("Tabs", { variant: T, size: w }), P = (0, g.useRef)(null), D = (0, g.useRef)(null), B = (0, g.useRef)(null), M = (0, g.useRef)({ containerWidth: 0, tabsLength: 0, tabsKeys: "", maybeTabGapPx: 0 }), z = (0, t.J)((0, g.useState)(m2.length), 2), R = z[0], $ = z[1], K = (0, g.useMemo)(function() {
      return L ? R !== m2.length : 1 === R;
    }, [L, R, m2.length]), H = "soft-rounded" === T || "solid-rounded" === T, F = 8 * !!H, W = !!I, q = (0, g.useMemo)(function() {
      return m2.map(function(e3) {
        return e3.key;
      }).join(",");
    }, [m2]), Y = (0, g.useCallback)(function() {
      var e3, t2 = D.current;
      if (t2) {
        var n2 = B.current ? B.current.offsetWidth + 16 : 0, r2 = t2.offsetWidth - n2, i2 = { containerWidth: r2, tabsLength: m2.length, tabsKeys: q, maybeTabGapPx: F }, a2 = M.current;
        if (Math.abs(r2 - a2.containerWidth) >= 1 || i2.tabsLength !== a2.tabsLength || i2.tabsKeys !== a2.tabsKeys || i2.maybeTabGapPx !== a2.maybeTabGapPx) {
          M.current = i2;
          for (var o2 = t2.querySelectorAll("button[data-tab]"), s2 = (null == (e3 = null == P ? void 0 : P.current) ? void 0 : e3.offsetWidth) || 40, l2 = 0, c3 = 0, d2 = 0; d2 < m2.length; d2++) {
            var f3 = o2[d2];
            if (!f3) break;
            var u2 = f3.offsetWidth + (d2 < m2.length - 1 ? F : 0);
            if (l2 + u2 + s2 + F > r2 && d2 > 0) break;
            l2 += u2, c3++;
          }
          $(Math.max(1, c3));
        }
      }
    }, [m2.length, q, F]), U = (f2 = (c2 = (0, t.J)((0, g.useState)(function() {
      return (0, v.default)(Y, 200, void 0);
    }), 2))[0], p2 = c2[1], (0, g.useEffect)(function() {
      var e3 = (0, v.default)(Y, 200, void 0);
      return p2(function() {
        return e3;
      }), function() {
        return e3.cancel();
      };
    }, [Y, 200, void 0]), f2);
    (0, g.useEffect)(function() {
      if (D.current) {
        var e3 = new ResizeObserver(U);
        e3.observe(D.current), B.current && e3.observe(B.current);
        var t2 = setTimeout(Y, 0);
        return function() {
          e3.disconnect(), clearTimeout(t2);
        };
      }
    }, [U, W]);
    var G = (0, g.useMemo)(function() {
      return R < m2.length;
    }, [R, m2.length]), V = (0, g.useMemo)(function() {
      return m2.slice(R);
    }, [m2, R]);
    return (0, n.jsxs)(a.f, { align: "flex-start", justifyContent: "flex-start", w: "100%", ref: D, "data-testid": "tabs-with-overflow", children: [(0, n.jsx)(r.f, { "aria-hidden": K, maxW: "calc(100% - ".concat(10, "px)"), __css: A.tablist, position: K ? "absolute" : "relative", visibility: K ? "hidden" : "visible", opacity: +!K, w: K ? 0 : I ? "auto" : "100%", textIndent: K ? "-9999px" : "0", children: (0, n.jsxs)(a.f, { align: "flex-start", flexWrap: "nowrap", w: "fit-content", children: [m2.map(function(e3, r2) {
      var a2 = e3.key === (null == E ? void 0 : E.key), o2 = r2 < R;
      return (0, n.jsx)(i.f, (0, t.u)({}, o2 ? {} : { left: 0, top: 0, right: "auto" }, { role: "tab", "aria-selected": a2, "aria-controls": e3.key, "data-tab": true, visibility: o2 ? "visible" : "hidden", position: o2 ? "relative" : "absolute", "aria-hidden": !o2, tabIndex: o2 ? 0 : -1, leftIcon: e3.icon, onClick: function() {
        return x2(e3);
      }, whiteSpace: "nowrap", __css: A.tab, alignContent: "center", minHeight: 0, height: "fit-content", display: "flex" }, H ? { me: 2 * !!o2, _last: { me: 0 } } : {}, { children: e3.label }), e3.key);
    }), G && (0, n.jsxs)(o.k, { children: [(0, n.jsx)(s.f, { "data-id": "overflow-button", ref: P, as: i.f, p: "sm" === w ? 1.5 : 2, height: "fit-content", __css: A.tab, position: K ? "absolute" : "relative", visibility: K ? "hidden" : "visible", opacity: +!K, children: (0, n.jsx)(y.f, { icon: b._, fixedWidth: true }) }), (0, n.jsx)(u.f, { children: (0, n.jsx)(d.f, { zIndex: "modalPopover", minWidth: "".concat(240, "px"), children: V.map(function(e3) {
      return (0, n.jsx)(l.f, { icon: e3.icon, onClick: function() {
        return x2(e3);
      }, children: e3.label }, e3.key);
    }) }) })] })] }) }), K && (0, n.jsx)(k, { tabs: m2, onTabClick: x2, size: w, activeTab: E, dropdownMenuTitle: O, dropdownButtonLeftIcon: _ }), I && (0, n.jsx)(r.f, { ref: B, flexShrink: 0, alignSelf: "center", ms: 4, children: I })] }, N);
  };
  e.s(["f", 0, function(e2) {
    var t2 = e2.tabs, r2 = e2.onTabClick, i2 = e2.size, o2 = void 0 === i2 ? "sm" : i2, s2 = e2.activeTabKey, l2 = e2.variant, c2 = e2.noOverflow, d2 = e2.dropdownMenuTitle, f2 = e2.dropdownButtonLeftIcon, u2 = e2.trailingContent, p2 = (0, g.useMemo)(function() {
      return t2.find(function(e3) {
        return e3.key === s2;
      });
    }, [t2, s2]);
    if (!p2) return console.error("Active tab not found", s2), null;
    if ((0, x.r)()) {
      var m2 = (0, n.jsx)(k, { tabs: t2, onTabClick: r2, size: o2, activeTab: p2, dropdownMenuTitle: d2, dropdownButtonLeftIcon: f2 });
      return u2 ? (0, n.jsxs)(a.f, { align: "center", gap: 4, children: [m2, u2] }) : m2;
    }
    return (0, n.jsx)(S, { tabs: t2, onTabClick: r2, size: o2, variant: void 0 === l2 ? "soft-rounded" : l2, activeTab: p2, noOverflow: void 0 === c2 || c2, dropdownMenuTitle: d2, dropdownButtonLeftIcon: f2, trailingContent: u2 });
  }], 754640), e.s([], 657308);
}, 828525, 180962, 96347, 542862, (e) => {
  "use strict";
  e.i(657308);
  var t, n, r = e.i(757632), i = e.i(95201);
  function a({ colorScheme: e2, components: t2 }) {
    return (n2) => {
      let a2 = Object.keys(n2.components || {});
      return Array.isArray(t2) ? a2 = t2 : (0, i.C)(t2) && (a2 = Object.keys(t2)), (0, r.Y)(n2, { components: Object.fromEntries(a2.map((t3) => [t3, { defaultProps: { colorScheme: e2 } }])) });
    };
  }
  var o = e.i(189280), s = { gradient: { light: "linear-gradient(180deg, #FFFFFF 0%, #FCF9F5 100%)", dark: "linear-gradient(180deg, #3c3838 0%, #272525 100%)", "blue-to-purple": "linear-gradient(91.78deg, #3300D9 1.24%, #9D20C9 73.37%, #DF7A6C 166.1%)", "blue-to-orange": "linear-gradient(92.91deg, #3300D9 2.18%, #9D20C9 44.94%, #DF7A6C 99.91%)", "secondary-light": "linear-gradient(120deg, var(--chakra-colors-sky-100) 0%, var(--chakra-colors-deepocean-200) 100%)", "secondary-dark": "linear-gradient(180deg, var(--chakra-colors-deepocean-950) 7.49%, var(--chakra-colors-sky-800) 57.5%, var(--chakra-colors-sky-300) 100%)", brand: { bg: "linear-gradient(96deg, var(--chakra-colors-deepocean-950) 7%,  var(--chakra-colors-deepocean-900) 21%,  var(--chakra-colors-deepocean-800) 46%,  var(--chakra-colors-sky-300) 100%)", text: "linear-gradient(96deg, var(--chakra-colors-deepocean-950) 7%, var(--chakra-colors-deepocean-800) 46%, var(--chakra-colors-deepocean-300) 100%)" }, sky: "linear-gradient(0deg, #FFFFFF 4%, #AFE7FC 48%, #A8D1FF 71%, #CDDAFA 85%, #FFFBF2 100%)", "aurora-seafoam": "radial-gradient(at 40% 20%, var(--chakra-colors-aurora-300) 0px, transparent 50%), radial-gradient(at 80% 0%, var(--chakra-colors-seafoam-300) 0px, transparent 50%), radial-gradient(at 0% 50%, var(--chakra-colors-seafoam-200) 0px, transparent 50%), radial-gradient(at 80% 50%, var(--chakra-colors-deepocean-200) 0px, transparent 50%), radial-gradient(at 0% 100%, var(--chakra-colors-aurora-300) 0px, transparent 50%), radial-gradient(at 80% 100%, var(--chakra-colors-evergreen-200) 0px, transparent 50%), radial-gradient(at 0% 0%, var(--chakra-colors-sky-300) 0px, transparent 50%)", prism: "radial-gradient(100% 300% at 4% 0%, var(--chakra-colors-bordeaux-800) 0%, var(--chakra-colors-flamingo-400) 43%, var(--chakra-colors-lake-500) 100%);" }, elevation: { 1: "#1a1b1d", 2: "#1d1f22", 3: "#212327", 4: "#2f3339", 5: "#3d444c", 6: "#515c68" }, moonbeam: { 50: "#faf9f5", 100: "#f1eee3", 200: "#e2dcc6", 300: "#cfc4a2", 400: "#bba77c", 500: "#ad9362", 600: "#a08156", 700: "#856949", 800: "#6d563f", 900: "#594735", 950: "#2f241b" }, spacedust: { 50: "#f2f1ef", 100: "#eceae8", 200: "#d8d5d0", 300: "#c0bbb1", 400: "#a59d92", 500: "#93887c", 600: "#867970", 700: "#70655e", 800: "#5d544f", 900: "#4c4542", 950: "#282422" }, spacegray: { 50: "#f7f7f7", 100: "#ededed", 200: "#dfdfdf", 300: "#d1d1d1", 400: "#adadad", 500: "#999999", 600: "#888888", 700: "#7b7b7b", 800: "#676767", 900: "#545454", 950: "#363636" }, steel: { 50: "#f7f7f7", 100: "#ededed", 200: "#dededf", 300: "#c7c7c9", 400: "#acacae", 500: "#9c9c9e", 600: "#878789", 700: "#79797c", 800: "#666667", 900: "#535355", 950: "#353536" }, titanium: { 50: "#f5f5f6", 100: "#ececed", 200: "#dfdfe0", 300: "#cacacb", 400: "#aeaeb2", 500: "#8b8b90", 600: "#66666b", 700: "#4d4d51", 800: "#38383c", 900: "#252527", 950: "#131314" }, tungsten: { 50: "#f0f0f2", 100: "#dadadb", 200: "#b9b8bb", 300: "#87878b", 400: "#515153", 500: "#363638", 600: "#2e2e30", 700: "#272729", 800: "#222223", 900: "#1d1d1e", 950: "#131314" }, snowcap: { 50: "#e8eefc", 100: "#dbe5fe", 200: "#bfd2fe", 300: "#93b6fd", 400: "#6090fa", 500: "#3b68f6", 600: "#2548eb", 700: "#1d34d8", 800: "#1e2caf", 900: "#1e2b8a", 950: "#171d54" }, glacier: { 50: "#f0f4fd", 100: "#e8eefc", 200: "#cdd9f8", 300: "#afc0f2", 400: "#8f9eea", 500: "#737ee1", 600: "#585ad3", 700: "#4949b9", 800: "#3d3e96", 900: "#383b77", 950: "#212245" }, raindrop: { 50: "#eef3ff", 100: "#dee7ff", 200: "#c7d5fe", 300: "#a5b8fc", 400: "#8192f8", 500: "#636df1", 600: "#4846e5", 700: "#3c38ca", 800: "#3230a3", 900: "#2e2f81", 950: "#1c1b4b" }, periwinkle: { 50: "#eff4fe", 100: "#e2eafd", 200: "#cddafa", 300: "#acbef5", 400: "#8a9cef", 500: "#6e7be6", 600: "#5256d9", 700: "#4345bf", 800: "#393c9a", 900: "#34377b", 950: "#1f2147" }, puddle: { 50: "#eff7ff", 100: "#daedff", 200: "#a8d5ff", 300: "#91cdff", 400: "#5eb1fc", 500: "#388ff9", 600: "#2271ee", 700: "#1a5bdb", 800: "#1c4ab1", 900: "#1c418c", 950: "#162955" }, lake: { 50: "#f1f6fd", 100: "#dfecfa", 200: "#c6ddf7", 300: "#9ec8f2", 400: "#70aaea", 500: "#4986e1", 600: "#3a6ed6", 700: "#315bc4", 800: "#2e4a9f", 900: "#2a427e", 950: "#1e2a4d" }, ultramarine: { 50: "#eff8ff", 100: "#daefff", 200: "#bee4ff", 300: "#91d3ff", 400: "#5dbafd", 500: "#379bfa", 600: "#217cef", 700: "#1862d4", 800: "#1b52b2", 900: "#1c488c", 950: "#162c55" }, deepocean: { 50: "#ebf3fe", 100: "#d0e6fe", 200: "#aad5fe", 300: "#84c1fa", 400: "#63acf7", 500: "#2c88f7", 600: "#0858f7", 700: "#0740df", 800: "#0540ad", 900: "#0b2e79", 950: "#002253" }, deepspace: { 50: "#eef6ff", 100: "#dcedff", 200: "#b2dbff", 300: "#6dbfff", 400: "#209fff", 500: "#0082ff", 600: "#0065df", 700: "#004fb4", 800: "#004495", 900: "#00387a", 950: "#000e21" }, bordeaux: { 50: "#fdf2f9", 100: "#fce7f5", 200: "#fbcfec", 300: "#f9a8db", 400: "#f373c1", 500: "#eb49a7", 600: "#da2887", 700: "#bd196c", 800: "#921653", 900: "#83184d", 950: "#50072a" }, flamingo: { 50: "#fff4fe", 100: "#fee9fb", 200: "#fdd1f8", 300: "#faadee", 400: "#f578de", 500: "#ea4bcd", 600: "#d62cad", 700: "#b50084", 800: "#920063", 900: "#6e0d46", 950: "#50072a" }, bonan: { 50: "#fffbeb", 100: "#fff3c6", 200: "#ffeba2", 300: "#ffd55e", 400: "#fec500", 500: "#f4b603", 600: "#da9c05", 700: "#b47300", 800: "#9b5500", 900: "#77390a", 950: "#441c00" }, aurora: { 50: "#f8f6ff", 100: "#f2ecff", 200: "#e1d5ff", 300: "#d0b9ff", 400: "#bd97fd", 500: "#b179fb", 600: "#9044eb", 700: "#8131dc", 800: "#6623ad", 900: "#511c87", 950: "#350764" }, seafoam: { 50: "#eefffd", 100: "#e0fdf9", 200: "#b6fff6", 300: "#7af9ef", 400: "#32e5e1", 500: "#04c8c6", 600: "#009ea4", 700: "#027e83", 800: "#086267", 900: "#0c5155", 950: "#002f34" }, evergreen: { 50: "#f2fcf1", 100: "#e2f7e1", 200: "#c4eec4", 300: "#96e096", 400: "#60c860", 500: "#3caa3c", 600: "#2c8c2c", 700: "#266d28", 800: "#1a561c", 900: "#1c481d", 950: "#082b09" }, rocketfire: { 50: "#fff6ec", 100: "#ffecd3", 200: "#ffd4a5", 300: "#ffb66d", 400: "#ff8b32", 500: "#ff6a0a", 600: "#ff5000", 700: "#cc3702", 800: "#a12c0b", 900: "#82270c", 950: "#461004" }, calamity: { 50: "#fef2f2", 100: "#fee2e2", 200: "#fecaca", 300: "#fca5a5", 400: "#f87171", 500: "#ef4444", 600: "#dc2626", 700: "#b91c1c", 800: "#991b1b", 900: "#751d1d", 950: "#450a0a" }, white: "#ffffff", black: "#000000" }, l = (0, o.u)((0, o.u)({}, s), { trueblue: s.deepocean, sky: s.deepocean, gray: s.titanium, red: s.calamity, blue: s.deepocean, green: s.evergreen, cyan: s.seafoam, teal: s.seafoam, yellow: s.bonan, pink: s.flamingo, purple: s.aurora, orange: s.rocketfire }), c = e.i(155562), d = e.i(616726), f = e.i(534334), u = (0, d.e)(c.a.keys), p = u.definePartsStyle, m = (0, u.defineMultiStyleConfig)({ baseStyle: p(function(e2) {
    return { container: { borderColor: (0, f.c)("gray.200", "whiteAlpha.300")(e2) }, root: { bg: (0, f.c)("white", "titanium.950")(e2) }, button: { borderRadius: "md", _hover: { bg: (0, f.c)("titanium.50", "elevation.4")(e2) }, _active: { bg: (0, f.c)("titanium.100", "elevation.5")(e2) }, _disabled: { bg: (0, f.c)("white", "titanium.950")(e2) } } };
  }) }), h = (0, d.e)(c.o.keys), b = h.definePartsStyle, y = (0, h.defineMultiStyleConfig)({ baseStyle: b({ container: { fontSize: "sm", borderRadius: "base" }, icon: { alignSelf: "flex-start" }, description: { lineHeight: "base" } }), variants: { subtle: (0, d.h)(function(e2) {
    var t2 = e2.colorScheme;
    switch (t2) {
      case "red":
      case "gray":
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".900"))(e2), color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".200"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".600"), "".concat(t2, ".400"))(e2) } };
      case "orange":
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".950"))(e2), color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) } };
      case "green":
      case "pink":
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".950"))(e2), color: (0, f.c)("".concat(t2, ".800"), "".concat(t2, ".300"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) } };
      default:
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".950"))(e2), color: (0, f.c)("".concat(t2, ".950"), "".concat(t2, ".300"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".800"), "".concat(t2, ".300"))(e2) } };
    }
  }), solid: (0, d.h)(function(e2) {
    var t2 = e2.colorScheme;
    switch (t2) {
      case "deepocean":
      case "blue":
        return { container: { bg: "".concat(t2, ".700"), color: "white" }, icon: { color: "white" } };
      case "red":
      case "orange":
      case "green":
      case "gray":
        return { container: { bg: "".concat(t2, ".600"), color: "white" }, icon: { color: "white" } };
      default:
        return { container: { bg: "".concat(t2, ".500"), color: "white" }, icon: { color: "white" } };
    }
  }), "left-accent": (0, d.h)(function(e2) {
    var t2 = e2.colorScheme;
    switch (t2) {
      case "red":
      case "gray":
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".900"))(e2), color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".200"))(e2), borderLeftColor: (0, f.c)("".concat(t2, ".600"), "".concat(t2, ".400"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".600"), "".concat(t2, ".400"))(e2) } };
      case "orange":
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".950"))(e2), color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2), borderLeftColor: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) } };
      case "green":
      case "pink":
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".950"))(e2), color: (0, f.c)("".concat(t2, ".800"), "".concat(t2, ".300"))(e2), borderLeftColor: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".700"), "".concat(t2, ".300"))(e2) } };
      default:
        return { container: { bg: (0, f.c)("".concat(t2, ".100"), "".concat(t2, ".950"))(e2), color: (0, f.c)("".concat(t2, ".950"), "".concat(t2, ".300"))(e2), borderLeftColor: (0, f.c)("".concat(t2, ".800"), "".concat(t2, ".300"))(e2) }, icon: { color: (0, f.c)("".concat(t2, ".800"), "".concat(t2, ".300"))(e2) } };
    }
  }) }, defaultProps: { variant: "subtle" } }), g = { baseStyle: { fontWeight: 700, borderRadius: "md", py: 0.5, px: 1.5, h: "fit-content", w: "fit-content" }, variants: { business: { bg: "gradient.brand.bg", color: "white" }, enterprise: { bg: "gradient.brand.bg", color: "white" }, team: { bg: "gradient.brand.bg", color: "white" }, ultra: { bg: "gradient.prism", color: "white" }, pro: { bg: "gradient.brand.bg", color: "white" }, plus: { bg: "deepocean.300", color: "deepocean.950" }, free: { bg: "spacedust.50", color: "titanium.950" }, subtle: (0, d.h)(function(e2) {
    var t2 = e2.colorScheme;
    switch (t2) {
      case "red":
      case "gray":
        return { bg: "".concat(t2, ".100"), color: "".concat(t2, ".600") };
      case "orange":
      case "pink":
      case "purple":
        return { bg: "".concat(t2, ".100"), color: "".concat(t2, ".700") };
      case "green":
        return { bg: "".concat(t2, ".100"), color: "".concat(t2, ".800") };
      default:
        return { bg: "".concat(t2, ".100"), color: "".concat(t2, ".900") };
    }
  }), solid: (0, d.h)(function(e2) {
    var t2 = e2.colorScheme;
    switch (t2) {
      case "pink":
      case "purple":
        return { bg: "".concat(t2, ".500"), color: "white" };
      case "red":
      case "orange":
      case "green":
      case "gray":
        return { bg: "".concat(t2, ".600"), color: "white" };
      default:
        return { bg: "".concat(t2, ".400"), color: "".concat(t2, ".950") };
    }
  }) }, defaultProps: { colorScheme: "deepocean", variant: "subtle" } }, v = e.i(867289), x = { parts: ["link", "item", "container", "separator"], sizes: { sm: { container: null == (t = v.B.components.Button.sizes) ? void 0 : t.sm }, xs: { container: null == (n = v.B.components.Button.sizes) ? void 0 : n.xs } }, baseStyle: (0, d.h)(function(e2) {
    var t2, n2;
    return { item: { color: (0, f.c)("titanium.600", "titanium.300")(e2) }, separator: { color: "titanium.300", mt: "0.2rem", mb: "0.125rem", fontSize: { base: null == (t2 = v.B.components.Button.sizes) ? void 0 : t2.xs.fontSize, sm: null == (n2 = v.B.components.Button.sizes) ? void 0 : n2.sm.fontSize } } };
  }) }, k = { yellow: { color: "yellow.950" }, teal: { color: "teal.950" }, cyan: { color: "cyan.950" }, purple: { color: "purple.950" } }, S = (0, d.h)(function(e2) {
    var t2, n2 = e2.colorScheme;
    if ("deepocean" === n2 || "blue" === n2) return { bg: "transparent", color: (0, f.c)("deepocean.950", "gray.300")(e2), _hover: { bg: (0, f.c)("deepocean.50", "elevation.4")(e2), _disabled: { bg: "transparent" } }, _active: { bg: (0, f.c)("deepocean.100", "elevation.5")(e2) }, _disabled: { opacity: 1, color: (0, f.c)("gray.400", "gray.600")(e2) } };
    if ("alpha" === n2) return { bg: "transparent", color: (0, f.c)("blackAlpha.800", "whiteAlpha.800")(e2), _hover: { bg: (0, f.c)("blackAlpha.50", "whiteAlpha.100")(e2), _disabled: { bg: "transparent" } }, _active: { bg: (0, f.c)("blackAlpha.200", "whiteAlpha.200")(e2) }, _disabled: { opacity: 1, color: (0, f.c)("blackAlpha.400", "whiteAlpha.400")(e2) } };
    var r2 = (null != (t2 = k[n2]) ? t2 : {}).color, i2 = void 0 === r2 ? "".concat(n2, ".700") : r2;
    return { bg: "transparent", color: (0, f.c)(i2, "".concat(n2, ".500"))(e2), _hover: { bg: (0, f.c)("".concat(n2, ".50"), "".concat(n2, ".100"))(e2), color: (0, f.c)(i2, "".concat(n2, ".800"))(e2), _disabled: { bg: "transparent", color: (0, f.c)("".concat(n2, ".300"), "gray.600")(e2) } }, _active: { bg: (0, f.c)("".concat(n2, ".100"), "".concat(n2, ".200"))(e2), color: (0, f.c)(i2, "".concat(n2, ".800"))(e2) }, _disabled: { opacity: 1, color: (0, f.c)("".concat(n2, ".300"), "gray.600")(e2) } };
  }), w = (0, d.h)(function(e2) {
    var t2 = e2.colorScheme, n2 = "deepocean" === t2 || "blue" === t2 ? (0, f.c)("deepocean", "sky")(e2) : t2;
    return { p: 0, h: "auto", color: (0, f.c)("".concat(n2, ".600"), "".concat(n2, ".500"))(e2), _hover: { color: (0, f.c)("".concat(n2, ".700"), "".concat(n2, ".400"))(e2), _disabled: { color: (0, f.c)("".concat(n2, ".600"), "".concat(n2, ".500"))(e2) } }, _active: { color: (0, f.c)("".concat(n2, ".800"), "".concat(n2, ".300"))(e2) }, _disabled: { color: (0, f.c)("".concat(n2, ".600"), "".concat(n2, ".500"))(e2) } };
  }), E = (0, d.r)({ baseStyle: (0, d.h)(function(e2) {
    return { color: (0, f.c)("deepocean.950", "white")(e2), fontFamily: "body", fontWeight: 600, transitionProperty: "common", transitionDuration: "normal", borderRadius: "3xl", _hover: { textDecoration: "none !important" } };
  }), variants: { unstyled: { fontFamily: "inherit", borderRadius: "inherit", color: "inherit", backgroundColor: "inherit" }, special: (0, d.h)(function(e2) {
    return { bg: (0, f.c)("gradient.brand.bg", "sky.300")(e2), color: (0, f.c)("white", "deepocean.950")(e2), borderWidth: (0, f.c)(void 0, 1)(e2), borderStyle: (0, f.c)(void 0, "solid")(e2), borderColor: (0, f.c)(void 0, "transparent")(e2), transitionProperty: "filter", _disabled: { opacity: 1, bg: "deepocean.200", color: "deepocean.50" }, _hover: { filter: (0, f.c)("brightness(1.1)", "none")(e2), bg: (0, f.c)(void 0, "sky.200")(e2), _disabled: { bg: "deepocean.200" } }, _active: { bg: (0, f.c)(void 0, "sky.100")(e2) } };
  }), plain: (0, d.h)(function(e2) {
    return { color: (0, f.c)("deepocean.950", "titanium.300")(e2), borderWidth: 1, borderStyle: "solid", borderColor: (0, f.c)("deepocean.100", "elevation.6")(e2), bg: (0, f.c)("white", "elevation.2")(e2), boxShadow: (0, f.c)("0 2px 4px var(--chakra-colors-whiteAlpha-600)", "none")(e2), _hover: { bg: (0, f.c)("deepocean.50", "elevation.4")(e2), _disabled: { bg: (0, f.c)("white", "elevation.1")(e2) } }, _active: { bg: (0, f.c)("deepocean.100", "elevation.5")(e2) }, _disabled: { opacity: 1, bg: (0, f.c)("white", "elevation.1")(e2), color: (0, f.c)("titanium.400", "titanium.500")(e2), borderColor: (0, f.c)("titanium.300", "elevation.4")(e2) } };
  }), plainSelected: (0, d.h)(function(e2) {
    var t2;
    return (0, o.u)((0, o.u)({}, null == (t2 = null == E ? void 0 : E.variants) ? void 0 : t2.plain(e2)), { bg: (0, f.c)("deepocean.100", "elevation.5")(e2), _hover: { bg: (0, f.c)("deepocean.100", "elevation.5")(e2) } });
  }), solid: (0, d.h)(function(e2) {
    return { bg: (0, f.c)("deepocean.800", "sky.300")(e2), color: (0, f.c)("white", "deepocean.950")(e2), borderWidth: 1, borderStyle: "solid", borderColor: "transparent", _hover: { bg: (0, f.c)("deepocean.900", "sky.200")(e2), _disabled: { opacity: 1, color: (0, f.c)("deepocean.50", "titanium.500")(e2), bg: (0, f.c)("deepocean.200", "elevation.3")(e2) } }, _active: { bg: (0, f.c)("deepocean.950", "sky.100")(e2) }, _disabled: { opacity: 1, color: (0, f.c)("deepocean.50", "titanium.500")(e2), bg: (0, f.c)("deepocean.200", "elevation.3")(e2) } };
  }), outline: (0, d.h)(function(e2) {
    return { bg: "transparent", borderWidth: 1, borderStyle: "solid", borderColor: (0, f.c)("deepocean.600", "elevation.6")(e2), color: (0, f.c)("deepocean.600", "titanium.300")(e2), _hover: { bg: (0, f.c)("deepocean.50", "elevation.4")(e2) }, _active: { bg: (0, f.c)("deepocean.100", "elevation.5")(e2) } };
  }), link: w, ghost: S, secondary: (0, d.h)(function(e2) {
    return { color: (0, f.c)("deepocean.950", "titanium.300")(e2), borderColor: "transparent", bg: "transparent", borderRadius: "lg", _hover: { bg: (0, f.c)("sky.100", "elevation.4")(e2) }, _active: { bg: (0, f.c)("sky.200", "elevation.5")(e2) } };
  }), secondarySelected: (0, d.h)(function(e2) {
    return { bg: (0, f.c)("sky.200", "elevation.5")(e2), color: (0, f.c)("deepocean.950", "titanium.300")(e2), borderRadius: "lg", _hover: { bg: (0, f.c)("sky.200", "elevation.5")(e2), _disabled: { bg: (0, f.c)("sky.200", "elevation.5")(e2) } } };
  }), hazardous: (0, d.h)(function(e2) {
    var t2;
    return (0, o.u)((0, o.u)({}, null == (t2 = null == E ? void 0 : E.variants) ? void 0 : t2.plain(e2)), { color: (0, f.c)("red.700", "white")(e2), bg: (0, f.c)("white", "red.600")(e2), boxShadow: (0, f.c)("0 2px 4px rgba(254, 226, 226, 0.6)", "none")(e2), borderColor: (0, f.c)("red.100", "red.600")(e2), _hover: { bg: (0, f.c)("red.50", "red.500")(e2), borderColor: (0, f.c)("red.100", "red.500")(e2), _disabled: { opacity: 1, bg: (0, f.c)("white", "red.300")(e2), borderColor: (0, f.c)("red.100", "red.300")(e2) } }, _active: { bg: (0, f.c)("red.100", "red.400")(e2), borderColor: (0, f.c)("red.100", "red.400")(e2) }, _disabled: { opacity: 1, color: (0, f.c)("red.300", "white")(e2), bg: (0, f.c)("white", "red.300")(e2), borderColor: (0, f.c)("red.100", "red.300")(e2) } });
  }), toolbar: (0, d.h)(function(e2) {
    return { w: "auto", minW: 7, m: 0, px: 1.5, py: 0, borderRadius: "base", h: 8, flexShrink: 0, fontSize: "sm", lineHeight: 1, "--fa-fw-width": "1rem", columnGap: 2, "& > .chakra-button__icon": { marginInline: 0 }, "& > span:empty": { display: "none" }, "& svg": { boxSize: 4, flexShrink: 0 }, "& .fa-layers": { boxSize: 4 }, "& svg[data-toolbar-chevron]": { boxSize: 3 }, _hover: { bg: (0, f.c)("sky.100", "elevation.4")(e2) }, _active: { bg: (0, f.c)("sky.200", "elevation.5")(e2) }, _expanded: { bg: (0, f.c)("sky.200", "elevation.5")(e2) } };
  }), activeToolbar: (0, d.h)(function(e2) {
    var t2;
    return (0, o.u)((0, o.u)({}, null == (t2 = null == E ? void 0 : E.variants) ? void 0 : t2.toolbar(e2)), { bg: (0, f.c)("sky.200", "elevation.5")(e2), _hover: { bg: (0, f.c)("sky.200", "elevation.5")(e2) } });
  }) } }), C = (0, d.e)(c._.keys), T = C.definePartsStyle, j = (0, C.defineMultiStyleConfig)({ baseStyle: T(function(e2) {
    return { container: { backgroundColor: (0, f.c)("white", "gray.800")(e2), borderRadius: "lg", color: (0, f.c)("gray.800", "white")(e2), borderWidth: "1px", borderColor: (0, f.c)("gray.200", "gray.900")(e2) } };
  }) }), L = { baseStyle: (0, d.h)(function(e2) {
    var t2;
    return (0, o.u)((0, o.u)({}, null == (t2 = null == E ? void 0 : E.variants) ? void 0 : t2.ghost(e2)), { borderRadius: "full" });
  }), variants: { "solid-alert": (0, d.h)(function(e2) {
    return { color: "white", _hover: { color: (0, f.c)("deepocean.950", "titanium.300")(e2) } };
  }) } }, O = { baseStyle: (0, d.h)(function(e2) {
    return { borderColor: (0, f.c)("titanium.100", "titanium.700")(e2) };
  }) }, _ = (0, d.e)(c.P.keys), I = _.definePartsStyle, N = (0, _.defineMultiStyleConfig)({ baseStyle: I(function(e2) {
    return { dialog: { bg: (0, f.c)("white", "titanium.950")(e2), shadow: "2xl", border: "none" }, header: { color: (0, f.c)("deepocean.950", "white")(e2) }, body: { color: (0, f.c)("titanium.900", "titanium.50")(e2) } };
  }) }), A = (0, d.e)(c.Z.keys), P = A.definePartsStyle, D = (0, A.defineMultiStyleConfig)({ baseStyle: P(function(e2) {
    return { text: { color: (0, f.c)("red.600", "red.500")(e2) } };
  }) }), B = { baseStyle: (0, d.h)(function(e2) {
    return { color: (0, f.c)("deepocean.950", "white")(e2), fontWeight: 800, fontFeatureSettings: "'ss02'", lineHeight: 1.25 };
  }), sizes: { "4xl": { fontFamily: "heading" }, "3xl": { fontFamily: "heading" }, "2xl": { fontFamily: "heading" }, xl: { fontFamily: "heading" }, lg: { fontFamily: "body" }, md: { fontFamily: "body" }, sm: { fontFamily: "body" }, xs: { fontFamily: "body" } } }, M = (0, d.e)(c.K.keys), z = M.definePartsStyle, R = M.defineMultiStyleConfig, $ = (0, d.h)(function(e2) {
    return { color: (0, f.c)("titanium.900", "titanium.50")(e2), _placeholder: { color: (0, f.c)("titanium.600", "titanium.400")(e2) }, _focus: { borderColor: (0, f.c)("deepocean.600", "sky.700")(e2) }, _disabled: { opacity: 1, borderColor: (0, f.c)("titanium.100", "titanium.800")(e2), color: (0, f.c)("titanium.400", "titanium.600")(e2), _placeholder: { color: (0, f.c)("titanium.400", "titanium.600")(e2) } } };
  }), K = (0, d.h)(function(e2) {
    return { border: "1px solid", borderColor: (0, f.c)("titanium.300", "titanium.800")(e2), bg: (0, f.c)("white", "elevation.2")(e2), _hover: { bg: (0, f.c)("white", "elevation.4")(e2), borderColor: (0, f.c)("titanium.500", "titanium.800")(e2) }, _focus: { bg: (0, f.c)("white", "elevation.4")(e2) }, _invalid: { outline: "none", boxShadow: "none", borderColor: "red.700" }, _disabled: { bg: (0, f.c)("titanium.50", "elevation.2")(e2), _hover: { bg: (0, f.c)("titanium.50", "elevation.2")(e2), borderColor: (0, f.c)("titanium.100", "titanium.800")(e2) } } };
  }), H = R({ baseStyle: z(function(e2) {
    return { field: $(e2) };
  }), sizes: { xs: z({ field: { borderRadius: "md" } }), sm: z({ field: { borderRadius: "md" } }) }, variants: { filled: z(function(e2) {
    return { field: { border: "1px solid", bg: (0, f.c)("titanium.50", "elevation.2")(e2), borderColor: (0, f.c)("titanium.300", "titanium.800")(e2), _hover: { bg: (0, f.c)("titanium.50", "elevation.2")(e2), borderColor: (0, f.c)("titanium.400", "titanium.800")(e2), _disabled: { bg: (0, f.c)("titanium.50", "elevation.2")(e2) } }, _focus: { bg: (0, f.c)("titanium.50", "elevation.2")(e2), borderColor: (0, f.c)("white", "elevation.4")(e2) }, _focusVisible: { boxShadow: "0 0 0 1px var(--chakra-colors-deepocean-500)" }, _invalid: { outline: "none", boxShadow: "none", borderColor: (0, f.c)("red.700", "red.600")(e2) } } };
  }), outline: z(function(e2) {
    return { field: K(e2) };
  }), unstyled: { field: { border: "none" } } }, defaultProps: { variant: "outline" } }), F = { baseStyle: (0, d.h)(function(e2) {
    return { color: (0, f.c)("titanium.800", "white")(e2), borderColor: (0, f.c)("titanium.300", "titanium.600")(e2), bg: (0, f.c)("titanium.50", "titanium.800")(e2) };
  }) }, W = (0, d.h)(function(e2) {
    return { fontFamily: "body", fontWeight: 600, textTransform: "none", color: (0, f.c)("titanium.900", "titanium.50")(e2), fontSize: "sm", letterSpacing: 0 };
  }), q = (0, d.e)(c.Q.keys), Y = q.definePartsStyle, U = (0, q.defineMultiStyleConfig)({ baseStyle: Y(function(e2) {
    return { groupTitle: (0, o.u)((0, o.u)({}, W(e2)), { mt: 2, mx: 2, fontSize: "sm" }), divider: { borderColor: (0, f.c)("titanium.100", "titanium.700")(e2), mx: -2 }, list: { bg: (0, f.c)("white", "titanium.950")(e2), px: 2, border: "none", borderRadius: "2xl", color: (0, f.c)("titanium.800", "titanium.200")(e2), boxShadow: "0px 8px 16px rgba(0, 0, 0, 0.15)", fontSize: "sm" }, command: { ps: 4 }, item: { fontWeight: "500", borderRadius: "md", fontSize: "sm", px: 2, py: 1.5, borderWidth: "1px", borderColor: "transparent", color: (0, f.c)("titanium.800", "titanium.200")(e2), bg: "transparent", '&[role="menuitem"]': { _hover: { textDecoration: "none" } }, _focus: { bg: (0, f.c)("titanium.50", "elevation.4")(e2) }, _focusVisible: { bg: (0, f.c)("titanium.50", "elevation.4")(e2) }, _disabled: { bg: (0, f.c)("white", "titanium.950")(e2) } } };
  }) }), G = { parts: ["dialog", "header", "body"], baseStyle: (0, (0, d.e)(c.b.keys).definePartsStyle)(function(e2) {
    return { dialog: { bg: (0, f.c)("white", "elevation.1")(e2), shadow: "2xl", borderRadius: "xl" }, header: { color: (0, f.c)("deepocean.950", "white")(e2), paddingEnd: "12" }, body: { color: (0, f.c)("titanium.900", "titanium.50")(e2) } };
  }) }, V = { parts: ["content", "popper", "body"], baseStyle: (0, (0, d.e)(c.m.keys).definePartsStyle)(function(e2) {
    return { popper: { zIndex: "popover" }, content: { borderRadius: "xl", p: 1, borderWidth: "1px", borderColor: "whiteAlpha.600", shadow: "xl", color: (0, f.c)("titanium.900", "titanium.50")(e2), bg: (0, f.c)("white", "elevation.1")(e2) } };
  }), variants: { modal: { popper: { zIndex: "modalPopover" } }, tooltip: { popper: { zIndex: "tooltip" }, content: { bg: "blackAlpha.800", shadow: "md", color: "gray.50", p: 0, borderRadius: "sm", fontSize: "xs", fontWeight: 600, border: "0 none", w: "fit-content" }, body: { px: "1.5", py: 0.5, maxW: "xs", w: "fit-content" } }, toolbar: { content: { width: "unset", px: 4, py: 1, borderRadius: "full", shadow: "lg" }, popper: { maxWidth: "unset", width: "unset" } } } }, X = (0, d.e)(c.J.keys), Z = X.definePartsStyle, J = X.defineMultiStyleConfig, Q = (0, d.h)(function(e2) {
    var t2 = "deepocean" === e2.colorScheme ? (0, f.c)("deepocean", "sky")(e2) : e2.colorScheme;
    return { bg: (0, f.c)("gray.300", "whiteAlpha.400")(e2), _checked: { bg: "".concat(t2, ".500") } };
  }), ee = (0, d.h)(function(e2) {
    return { bg: (0, f.c)("white", "titanium.50")(e2) };
  }), et = J({ baseStyle: Z(function(e2) {
    return { track: Q(e2), thumb: ee(e2) };
  }) }), en = { parts: ["th"], baseStyle: (0, d.h)(function(e2) {
    return { th: (0, o.u)({ w: 4 }, W(e2)) };
  }), variants: { simple: (0, d.h)(function(e2) {
    return { th: (0, o.u)({}, W(e2)) };
  }) }, sizes: { sm: (0, d.h)(function(e2) {
    return { th: { fontSize: W(e2).fontSize } };
  }), md: (0, d.h)(function(e2) {
    return { th: { fontSize: W(e2).fontSize } };
  }) } }, er = (0, d.e)(c.t.keys).definePartsStyle, ei = { parts: ["tab", "tablist"], variants: { "soft-rounded": er(function(e2) {
    return { tablist: { gap: 2 }, tab: { color: (0, f.c)("blue.950", "titanium.300")(e2), borderRadius: "lg", _hover: { bg: (0, f.c)("blue.50", "elevation.4")(e2) }, _selected: { color: (0, f.c)("blue.950", "titanium.300")(e2), bg: (0, f.c)("blue.100", "elevation.5")(e2), _hover: { bg: (0, f.c)("blue.100", "elevation.5")(e2) } } } };
  }), line: er(function(e2) {
    return { tablist: { borderColor: (0, f.c)("inherit", "titanium.700")(e2) }, tab: { fontWeight: "semibold", color: (0, f.c)("blue.950", "titanium.400")(e2), _selected: { color: (0, f.c)("blue.950", "blue.300")(e2), borderColor: (0, f.c)("blue.700", "currentColor")(e2) }, _active: { bg: (0, f.c)("blue.100", "elevation.4")(e2) } } };
  }) } }, ea = (0, d.r)({ variants: { unstyled: { field: { border: "none", boxShadow: "none", outline: "none", _focus: { border: "none", boxShadow: "none", outline: "none" }, _focusVisible: { border: "none", boxShadow: "none", outline: "none" }, _hover: { border: "none", boxShadow: "none", outline: "none" } } }, outline: (0, d.h)(function(e2) {
    return (0, o.u)((0, o.u)({}, $(e2)), K(e2));
  }) } }), eo = (0, r.Z)({ colors: l, zIndices: { tooltip: 5600, modal: 1800, dropdown: 1600, modalPopover: 1900 }, styles: { global: { "html, body": { fontFamily: "body", fontWeight: 500 }, "#__next": { height: "100%" }, ":not(.chakra-dont-set-collapse) > .chakra-collapse": { overflow: "initial !important" } } }, fonts: { body: "'PPMori', sans-serif", heading: "'ESBuild', sans-serif" }, fontSizes: { xxs: "11px" }, components: { Accordion: m, Alert: y, Avatar: {}, Badge: g, Breadcrumb: x, Button: E, Card: j, CloseButton: L, Divider: O, Drawer: N, FormError: D, Heading: B, IconButton: { baseStyle: { borderRadius: "full" } }, Input: H, Kbd: F, Menu: U, Modal: G, Popover: V, SectionTitle: { baseStyle: W }, Switch: et, Table: en, Tabs: ei, Text: { baseStyle: {} }, Textarea: ea, Tooltip: { baseStyle: { color: "titanium.50", bg: "titanium.800", "--popper-arrow-bg": "var(--chakra-colors-titanium-800)", borderRadius: "sm", px: 1.5, py: 0.5, fontSize: "xs", fontWeight: 600 } } }, breakpoints: { sm: "30em", md: "46em", lg: "62em", xl: "78em", "2xl": "96em", "3xl": "112em", "4xl": "128em" } }), es = (0, r.Z)(eo, a({ colorScheme: "deepocean" }), (function({ variant: e2, components: t2 }) {
    return (n2) => {
      let a2 = Object.keys(n2.components || {});
      return Array.isArray(t2) ? a2 = t2 : (0, i.C)(t2) && (a2 = Object.keys(t2)), (0, r.Y)(n2, { components: Object.fromEntries(a2.map((t3) => [t3, { defaultProps: { variant: e2 } }])) });
    };
  })({ variant: "plain", components: ["Button"] }));
  e.s(["z", 0, eo, "K", 0, es, "q", 0, { defaultOptions: { variant: "subtle", position: "bottom" } }], 180962);
  var el = { components: (0, o.u)((0, o.u)({}, eo.components), { Heading: (0, o.u)((0, o.u)({}, eo.components.Heading), { sizes: (0, o.u)((0, o.u)({}, eo.components.Heading.sizes), { xs: (0, o.u)((0, o.u)({}, eo.components.Heading.sizes.xs), { lineHeight: "1.1" }), sm: (0, o.u)((0, o.u)({}, eo.components.Heading.sizes.sm), { lineHeight: "1.1", letterSpacing: "normal" }), md: (0, o.u)((0, o.u)({}, eo.components.Heading.sizes.md), { lineHeight: "1.1" }), lg: (0, o.u)((0, o.u)({}, eo.components.Heading.sizes.lg), { lineHeight: "1.1" }), xl: (0, o.u)((0, o.u)({}, eo.components.Heading.sizes.xl), { lineHeight: "1.1" }), "2xl": (0, o.u)((0, o.u)({}, eo.components.Heading.sizes["2xl"]), { lineHeight: "1" }), "3xl": (0, o.u)((0, o.u)({}, eo.components.Heading.sizes["3xl"]), { lineHeight: "1" }), "4xl": (0, o.u)((0, o.u)({}, eo.components.Heading.sizes["4xl"]), { lineHeight: "1" }) }), baseStyle: function(e2) {
    return (0, o.u)((0, o.u)({}, eo.components.Heading.baseStyle(e2)), { textWrap: "pretty", letterSpacing: "-0.02em !important" });
  } }) }), shadows: (0, o.u)((0, o.u)({}, eo.shadows), { "blue-shadow": "0px 83.8503px 33.5401px rgba(71, 123, 245, 0.01), 0px 47.5152px 28.8818px rgba(71, 123, 245, 0.05), 0px 21.4284px 21.4284px rgba(71, 123, 245, 0.09), 0px 5.59002px 11.18px rgba(71, 123, 245, 0.1)" }), colors: (0, o.u)((0, o.u)({}, eo.colors), { "gradient.sky-purplish": "linear-gradient(180deg, #FFFFFF 4%, #AFE7FC 40%, #A8D1FF 100%)", "gradient.deepocean-blue": "linear-gradient(180deg, #122547 0%, #31347A 33%, #405199 50%, #6CAEEE 100%)", "gradient.deeperocean-blue": "linear-gradient(180deg, #030F27 0%, #01247B 43%, #66ABEE 84%, #B9D8F5 100%)", "gradient.white-to-blue": "linear-gradient(180deg,rgb(250, 249, 245, 0.92) 0%,rgb(132, 193, 250, 0.92) 100%)", "gradient.hero-blue": "linear-gradient(180deg, #1862D4 0%, #DAF4FE 35.69%, #FFFFFF 100.43%)", bordeaux: { 50: "#fdf2f9", 100: "#fce7f5", 200: "#fbcfec", 300: "#f9a8db", 400: "#f373c1", 500: "#eb49a7", 600: "#da2887", 700: "#bd196c", 800: "#921653", 900: "#83184d", 950: "#50072a" }, snowcap: { 50: "#e8eefc", 100: "#dbe5fe", 200: "#bfd2fe", 300: "#93b6fd", 400: "#6090fa", 500: "#3b68f6", 600: "#2548eb", 700: "#1d34d8", 800: "#1e2caf", 900: "#1e2b8a", 950: "#171d54" }, ultramarine: { 50: "#eff8ff", 100: "#daefff", 200: "#bee4ff", 300: "#91d3ff", 400: "#5dbafd", 500: "#379bfa", 600: "#217cef", 700: "#1862d4", 800: "#1b52b2", 900: "#1c488c", 950: "#162c55" }, blog: { body: eo.colors.gray[950] } }), textStyles: { "marketing.eyebrow": { fontSize: "xs", fontWeight: "semibold", letterSpacing: "wider", textTransform: "uppercase" } }, styles: { global: (0, o.u)((0, o.u)({}, eo.styles.global), { body: (0, o.u)((0, o.u)({}, eo.styles.global.body), { color: "titanium.900" }) }) } }, ec = (0, r.Z)((0, o.u)((0, o.u)({}, eo), el), a({ colorScheme: "deepocean" }));
  e.s(["f", 0, ec], 96347);
  var ed = e.i(391398), ef = e.i(969641), eu = e.i(382167), ep = e.i(641099), em = e.i(918228), eh = e.i(887527);
  e.s(["f", 0, function(e2) {
    var t2 = e2.onLocaleSelect, n2 = e2.selectedLocale, r2 = e2.renderAsLinks, i2 = void 0 !== r2 && r2, a2 = e2.locales, s2 = e2.getLocalizedUrlFn, l2 = e2.numCols;
    return (0, ed.jsx)(ep.f, { columns: void 0 === l2 ? { base: 2, md: 6 } : l2, spacing: 4, p: 4, pb: 8, overflowY: "auto", children: (void 0 === a2 ? [] : a2).map(function(e3) {
      var r3 = null == s2 ? void 0 : s2(e3.key);
      return (0, ed.jsx)(ef.f, (0, o.u)({ alignContent: "center", variant: "ghost", onClick: function() {
        return t2(e3.key);
      }, isActive: e3.key === n2.key }, i2 && r3 ? { href: r3, as: eu.f } : {}, { children: (0, ed.jsx)(em.f, { spacing: 0, children: (0, ed.jsx)(em.f, { direction: "row", alignItems: "center", children: (0, ed.jsx)(eh.f, { fontWeight: "600", textAlign: "center", w: "100%", fontSize: "sm", children: e3.displayName }) }) }) }), e3.key);
    }) });
  }], 542862), e.i(462678), e.s([], 828525);
}, 801356, 98398, 418588, (e) => {
  "use strict";
  var t, n = e.i(783204), r = function(e2) {
    var t2 = /* @__PURE__ */ new Map();
    return function() {
      var n2 = i.getUA();
      return t2.has(n2) || t2.set(n2, e2()), t2.get(n2);
    };
  }, i = new n.default(), a = r(function() {
    return "Opera Mobi" === i.getBrowser().name && "Android" === i.getOS().name;
  }), o = r(function() {
    return "mobile" === i.getDevice().type || a();
  }), s = null == (t = i.getOS().name) ? void 0 : t.includes("Windows");
  e.s(["r", 0, o, "t", 0, s], 801356);
  var l = e.i(391398), c = e.i(887527), d = function(e2) {
    return e2.replaceAll("Mod+", s ? "Ctrl+" : "\u2318+").replaceAll("Alt+", s ? "Alt+" : "Option+");
  };
  e.s(["s", 0, function(e2) {
    var t2 = e2.shortcut;
    return (0, l.jsx)(c.f, { display: "inline", as: "span", ms: 2, color: "gray.400", children: d(t2) });
  }, "e", 0, d], 98398);
  var f = e.i(191788), u = (function() {
    function e2() {
      this.hideFns = [];
    }
    return e2.prototype.hide = function() {
      this.hideFns.forEach(function(e3) {
        return e3();
      });
    }, e2.prototype.subscribe = function(e3) {
      var t2 = this;
      return this.hideFns.push(e3), function() {
        return t2.unsubscribe(e3);
      };
    }, e2.prototype.unsubscribe = function(e3) {
      var t2 = this.hideFns.indexOf(e3);
      t2 > -1 && this.hideFns.splice(t2, 1);
    }, e2;
  })(), p = f.default.createContext(null);
  e.s(["r", 0, function() {
    var e2 = (0, f.useMemo)(function() {
      return new u();
    }, []), t2 = (0, f.useMemo)(function() {
      return function(t3) {
        var n2 = t3.children;
        return (0, l.jsx)(p.Provider, { value: e2, children: n2 });
      };
    }, [e2]);
    return { hideTooltips: (0, f.useCallback)(function() {
      return e2.hide();
    }, [e2]), GammaTooltipHiderContext: t2 };
  }, "W", 0, function(e2) {
    var t2 = f.default.useContext(p);
    f.default.useEffect(function() {
      if (t2 && e2 && e2.hide) return t2.subscribe(function() {
        e2.isOpen && e2.hide();
      });
    }, [t2, e2]);
  }], 418588);
}]);
