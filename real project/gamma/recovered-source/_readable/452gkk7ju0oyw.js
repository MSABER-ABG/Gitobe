;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "ba838f5e-12f8-3d88-a8b5-310f8823cdae");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 836241, (t) => {
  "use strict";
  var e = t.i(191788);
  t.s(["f", 0, function(t2, i = []) {
    let n = (0, e.useRef)(t2);
    return (0, e.useEffect)(() => {
      n.current = t2;
    }), (0, e.useCallback)((...t3) => n.current?.(...t3), i);
  }]);
}, 897325, (t) => {
  "use strict";
  var e = t.i(191788);
  function i(...t2) {
    return (e2) => {
      t2.forEach((t3) => {
        !(function(t4, e3) {
          if (null != t4) {
            if ("function" == typeof t4) return t4(e3);
            try {
              t4.current = e3;
            } catch (i2) {
              throw Error(`Cannot assign value '${e3}' to ref '${t4}'`);
            }
          }
        })(t3, e2);
      });
    };
  }
  t.s(["Y", 0, i, "_", 0, function(...t2) {
    return (0, e.useMemo)(() => i(...t2), t2);
  }]);
}, 751482, (t) => {
  "use strict";
  var e = t.i(191788);
  let i = globalThis?.document ? e.useLayoutEffect : e.useEffect;
  t.s(["f", 0, i]);
}, 441224, (t) => {
  "use strict";
  var e = t.i(191788);
  t.s(["f", 0, (t2, i) => {
    let n = (0, e.useRef)(false), r = (0, e.useRef)(false);
    (0, e.useEffect)(() => {
      if (n.current && r.current) return t2();
      r.current = true;
    }, i), (0, e.useEffect)(() => (n.current = true, () => {
      n.current = false;
    }), []);
  }]);
}, 863073, 449296, (t) => {
  "use strict";
  let [e, i] = (0, t.i(233924).f)({ strict: false, name: "ButtonGroupContext" });
  t.s(["m", 0, e, "V", 0, i], 863073);
  var n = t.i(391398), r = t.i(470645), s = t.i(191788), o = t.i(358003);
  function a(t2) {
    let { children: e2, className: i2, ...a2 } = t2, l = (0, s.isValidElement)(e2) ? (0, s.cloneElement)(e2, { "aria-hidden": true, focusable: false }) : e2, u = (0, r.f)("chakra-button__icon", i2);
    return (0, n.jsx)(o.f.span, { display: "inline-flex", alignSelf: "center", flexShrink: 0, ...a2, className: u, children: l });
  }
  a.displayName = "ButtonIcon", t.s(["f", 0, a], 449296);
}, 969641, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(897325), n = t.i(66657), r = t.i(988082), s = t.i(470645), o = t.i(191788), a = t.i(863073), l = t.i(449296), u = t.i(616726), h = t.i(147349), c = t.i(358003);
  function d(t2) {
    let { label: i2, placement: n2, spacing: r2 = "0.5rem", children: a2 = (0, e.jsx)(h.f, { color: "currentColor", width: "1em", height: "1em" }), className: l2, __css: d2, ...f2 } = t2, p2 = (0, s.f)("chakra-button__spinner", l2), m2 = "start" === n2 ? "marginEnd" : "marginStart", v2 = (0, o.useMemo)(() => (0, u.h)({ display: "flex", alignItems: "center", position: i2 ? "relative" : "absolute", [m2]: i2 ? r2 : 0, fontSize: "1em", lineHeight: "normal", ...d2 }), [d2, i2, m2, r2]);
    return (0, e.jsx)(c.f.div, { className: p2, ...f2, __css: v2, children: a2 });
  }
  d.displayName = "ButtonSpinner";
  var f = t.i(216912), p = t.i(244180);
  let m = (0, f.f)((t2, l2) => {
    let u2 = (0, a.V)(), h2 = (0, p.y)("Button", { ...u2, ...t2 }), { isDisabled: f2 = u2?.isDisabled, isLoading: m2, isActive: y, children: g, leftIcon: w, rightIcon: b, loadingText: x, iconSpacing: T = "0.5rem", type: S, spinner: P, spinnerPlacement: k = "start", className: A, as: E, shouldWrapChildren: M, ...C } = (0, n.f)(t2), V = (0, o.useMemo)(() => {
      let t3 = { ...h2?._focus, zIndex: 1 };
      return { display: "inline-flex", appearance: "none", alignItems: "center", justifyContent: "center", userSelect: "none", position: "relative", whiteSpace: "nowrap", verticalAlign: "middle", outline: "none", ...h2, ...!!u2 && { _focus: t3 } };
    }, [h2, u2]), { ref: j, type: R } = (function(t3) {
      let [e2, i2] = (0, o.useState)(!t3);
      return { ref: (0, o.useCallback)((t4) => {
        t4 && i2("BUTTON" === t4.tagName);
      }, []), type: e2 ? "button" : void 0 };
    })(E), D = { rightIcon: b, leftIcon: w, iconSpacing: T, children: g, shouldWrapChildren: M };
    return (0, e.jsxs)(c.f.button, { disabled: f2 || m2, ref: (0, i._)(l2, j), as: E, type: S ?? R, "data-active": (0, r.b)(y), "data-loading": (0, r.b)(m2), __css: V, className: (0, s.f)("chakra-button", A), ...C, children: [m2 && "start" === k && (0, e.jsx)(d, { className: "chakra-button__spinner--start", label: x, placement: "start", spacing: T, children: P }), m2 ? x || (0, e.jsx)(c.f.span, { opacity: 0, children: (0, e.jsx)(v, { ...D }) }) : (0, e.jsx)(v, { ...D }), m2 && "end" === k && (0, e.jsx)(d, { className: "chakra-button__spinner--end", label: x, placement: "end", spacing: T, children: P })] });
  });
  function v(t2) {
    let { leftIcon: i2, rightIcon: n2, children: r2, iconSpacing: s2, shouldWrapChildren: o2 } = t2;
    return o2 ? (0, e.jsxs)("span", { style: { display: "contents" }, children: [i2 && (0, e.jsx)(l.f, { marginEnd: s2, children: i2 }), r2, n2 && (0, e.jsx)(l.f, { marginStart: s2, children: n2 })] }) : (0, e.jsxs)(e.Fragment, { children: [i2 && (0, e.jsx)(l.f, { marginEnd: s2, children: i2 }), r2, n2 && (0, e.jsx)(l.f, { marginStart: s2, children: n2 })] });
  }
  m.displayName = "Button", t.s(["f", 0, m], 969641);
}, 24790, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(66657), n = t.i(427001), r = t.i(216912), s = t.i(244180), o = t.i(358003);
  function a(t2) {
    return (0, e.jsx)(n.f, { focusable: "false", "aria-hidden": true, ...t2, children: (0, e.jsx)("path", { fill: "currentColor", d: "M.439,21.44a1.5,1.5,0,0,0,2.122,2.121L11.823,14.3a.25.25,0,0,1,.354,0l9.262,9.263a1.5,1.5,0,1,0,2.122-2.121L14.3,12.177a.25.25,0,0,1,0-.354l9.263-9.262A1.5,1.5,0,0,0,21.439.44L12.177,9.7a.25.25,0,0,1-.354,0L2.561.44A1.5,1.5,0,0,0,.439,2.561L9.7,11.823a.25.25,0,0,1,0,.354Z" }) });
  }
  let l = (0, r.f)(function(t2, n2) {
    let r2 = (0, s.y)("CloseButton", t2), { children: l2, isDisabled: u, __css: h, ...c } = (0, i.f)(t2);
    return (0, e.jsx)(o.f.button, { type: "button", "aria-label": "Close", ref: n2, disabled: u, __css: { outline: 0, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...r2, ...h }, ...c, children: l2 || (0, e.jsx)(a, { width: "1em", height: "1em" }) });
  });
  l.displayName = "CloseButton", t.s(["f", 0, l]);
}, 427001, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(470645), n = t.i(216912), r = t.i(244180), s = t.i(358003);
  let o = { path: (0, e.jsxs)("g", { stroke: "currentColor", strokeWidth: "1.5", children: [(0, e.jsx)("path", { strokeLinecap: "round", fill: "none", d: "M9,9a3,3,0,1,1,4,2.829,1.5,1.5,0,0,0-1,1.415V14.25" }), (0, e.jsx)("path", { fill: "currentColor", strokeLinecap: "round", d: "M12,17.25a.375.375,0,1,0,.375.375A.375.375,0,0,0,12,17.25h0" }), (0, e.jsx)("circle", { fill: "none", strokeMiterlimit: "10", cx: "12", cy: "12", r: "11.25" })] }), viewBox: "0 0 24 24" }, a = (0, n.f)((t2, n2) => {
    let { as: a2, viewBox: l, color: u = "currentColor", focusable: h = false, children: c, className: d, __css: f, ...p } = t2, m = (0, i.f)("chakra-icon", d), v = (0, r.y)("Icon", t2), y = { ref: n2, focusable: h, className: m, __css: { w: "1em", h: "1em", display: "inline-block", lineHeight: "1em", flexShrink: 0, color: u, ...f, ...v } }, g = l ?? o.viewBox;
    if (a2 && "string" != typeof a2) return (0, e.jsx)(s.f.svg, { as: a2, ...y, ...p });
    let w = c ?? o.path;
    return (0, e.jsx)(s.f.svg, { verticalAlign: "middle", viewBox: g, ...y, ...p, children: w });
  });
  a.displayName = "Icon", t.s(["f", 0, a]);
}, 931579, (t) => {
  "use strict";
  var e = t.i(391398);
  let [i, n] = (0, t.i(233924).f)({ strict: false, name: "PortalManagerContext" });
  function r(t2) {
    let { children: n2, zIndex: r2 } = t2;
    return (0, e.jsx)(i, { value: { zIndex: r2 }, children: n2 });
  }
  r.displayName = "PortalManager", t.s(["H", 0, r, "V", 0, n]);
}, 935020, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(751482), n = t.i(233924), r = t.i(191788), s = t.i(730943), o = t.i(931579);
  let [a, l] = (0, n.f)({ strict: false, name: "PortalContext" }), u = "chakra-portal", h = (t2) => (0, e.jsx)("div", { className: "chakra-portal-zIndex", style: { position: "absolute", zIndex: t2.zIndex, top: 0, left: 0, right: 0 }, children: t2.children }), c = (t2) => {
    let { appendToParentPortal: n2, children: c2 } = t2, [d2, f2] = (0, r.useState)(null), p = (0, r.useRef)(null), [, m] = (0, r.useState)({});
    (0, r.useEffect)(() => m({}), []);
    let v = l(), y = (0, o.V)();
    (0, i.f)(() => {
      if (!d2) return;
      let t3 = d2.ownerDocument, e2 = n2 ? v ?? t3.body : t3.body;
      if (!e2) return;
      p.current = t3.createElement("div"), p.current.className = u, e2.appendChild(p.current), m({});
      let i2 = p.current;
      return () => {
        e2.contains(i2) && e2.removeChild(i2);
      };
    }, [d2]);
    let g = y?.zIndex ? (0, e.jsx)(h, { zIndex: y?.zIndex, children: c2 }) : c2;
    return p.current ? (0, s.createPortal)((0, e.jsx)(a, { value: p.current, children: g }), p.current) : (0, e.jsx)("span", { ref: (t3) => {
      t3 && f2(t3);
    } });
  }, d = (t2) => {
    let { children: n2, containerRef: o2, appendToParentPortal: l2 } = t2, h2 = o2.current, c2 = h2 ?? ("u" > typeof window ? document.body : void 0), d2 = (0, r.useMemo)(() => {
      let t3 = h2?.ownerDocument.createElement("div");
      return t3 && (t3.className = u), t3;
    }, [h2]), [, f2] = (0, r.useState)({});
    return ((0, i.f)(() => f2({}), []), (0, i.f)(() => {
      if (d2 && c2) return c2.appendChild(d2), () => {
        c2.removeChild(d2);
      };
    }, [d2, c2]), c2 && d2) ? (0, s.createPortal)((0, e.jsx)(a, { value: l2 ? d2 : null, children: n2 }), d2) : null;
  };
  function f(t2) {
    let { containerRef: i2, ...n2 } = { appendToParentPortal: true, ...t2 };
    return i2 ? (0, e.jsx)(d, { containerRef: i2, ...n2 }) : (0, e.jsx)(c, { ...n2 });
  }
  f.className = u, f.selector = ".chakra-portal", f.displayName = "Portal", t.s(["f", 0, f]);
}, 147349, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(66657), n = t.i(470645), r = t.i(707065), s = t.i(216912), o = t.i(244180), a = t.i(358003);
  let l = (0, r.q)({ "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } }), u = (0, s.f)((t2, r2) => {
    let s2 = (0, o.y)("Spinner", t2), { label: u2 = "Loading...", thickness: h = "2px", speed: c = "0.45s", emptyColor: d = "transparent", className: f, ...p } = (0, i.f)(t2), m = (0, n.f)("chakra-spinner", f), v = { display: "inline-block", borderColor: "currentColor", borderStyle: "solid", borderRadius: "99999px", borderWidth: h, borderBottomColor: d, borderLeftColor: d, animation: `${l} ${c} linear infinite`, ...s2 };
    return (0, e.jsx)(a.f.div, { ref: r2, __css: v, className: m, ...p, children: u2 && (0, e.jsx)(a.f.span, { srOnly: true, children: u2 }) });
  });
  u.displayName = "Spinner", t.s(["f", 0, u]);
}, 555145, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(918228);
  let n = (0, t.i(216912).f)((t2, n2) => (0, e.jsx)(i.f, { align: "center", ...t2, direction: "row", ref: n2 }));
  n.displayName = "HStack", t.s(["f", 0, n]);
}, 673613, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(358003);
  let n = (t2) => (0, e.jsx)(i.f.div, { className: "chakra-stack__item", ...t2, __css: { display: "inline-block", flex: "0 0 auto", minWidth: 0, ...t2.__css } });
  n.displayName = "StackItem", t.s(["f", 0, n]);
}, 918228, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(628996), n = t.i(470645), r = t.i(191788), s = t.i(673613), o = t.i(724836), a = t.i(216912), l = t.i(358003);
  let u = (0, a.f)((t2, a2) => {
    let { isInline: u2, direction: h, align: c, justify: d, spacing: f = "0.5rem", wrap: p, children: m, divider: v, className: y, shouldWrapChildren: g, ...w } = t2, b = u2 ? "row" : h ?? "column", x = (0, r.useMemo)(() => (function(t3) {
      let { spacing: e2, direction: i2 } = t3, n2 = { column: { my: e2, mx: 0, borderLeftWidth: 0, borderBottomWidth: "1px" }, "column-reverse": { my: e2, mx: 0, borderLeftWidth: 0, borderBottomWidth: "1px" }, row: { mx: e2, my: 0, borderLeftWidth: "1px", borderBottomWidth: 0 }, "row-reverse": { mx: e2, my: 0, borderLeftWidth: "1px", borderBottomWidth: 0 } };
      return { "&": (0, o.b)(i2, (t4) => n2[t4]) };
    })({ spacing: f, direction: b }), [f, b]), T = !!v, S = !g && !T, P = (0, r.useMemo)(() => {
      let t3 = (0, i.f)(m);
      return S ? t3 : t3.map((i2, n2) => {
        let o2 = void 0 !== i2.key ? i2.key : n2, a3 = n2 + 1 === t3.length, l2 = (0, e.jsx)(s.f, { children: i2 }, o2), u3 = g ? l2 : i2;
        if (!T) return u3;
        let h2 = (0, r.cloneElement)(v, { __css: x });
        return (0, e.jsxs)(r.Fragment, { children: [u3, a3 ? null : h2] }, o2);
      });
    }, [v, x, T, S, g, m]), k = (0, n.f)("chakra-stack", y);
    return (0, e.jsx)(l.f.div, { ref: a2, display: "flex", alignItems: c, justifyContent: d, flexDirection: b, flexWrap: p, gap: T ? void 0 : f, className: k, ...w, children: P });
  });
  u.displayName = "Stack", t.s(["f", 0, u], 918228);
}, 530521, (t) => {
  "use strict";
  var e = t.i(16120), i = t.i(892194);
  function n(t2, e2, i2) {
    let n2 = Array.isArray(e2) ? e2 : [e2], r = Array.isArray(i2) ? i2 : [i2];
    return (i3) => {
      let s = r.filter(Boolean), o = n2.map((e3, n3) => {
        if ("breakpoints" === t2) {
          var r2 = s[n3] ?? e3;
          if (null == e3) return e3;
          let t3 = (t4) => i3.__breakpoints?.asArray?.[t4];
          return t3(e3) ?? t3(r2) ?? r2;
        }
        var o2 = `${t2}.${e3}`, a = s[n3] ?? e3;
        if (null == o2) return o2;
        let l = (t3) => i3.__cssMap?.[t3]?.value;
        return l(o2) ?? l(a) ?? a;
      });
      return Array.isArray(e2) ? o : o[0];
    };
  }
  t.s(["T", 0, n, "l", 0, function() {
    let t2 = (0, i.w)(), n2 = (0, e.f)();
    return { ...t2, theme: n2 };
  }, "s", 0, function(t2, i2, r) {
    let s = (0, e.f)();
    return n(t2, i2, r)(s);
  }]);
}, 244180, (t) => {
  "use strict";
  var e = t.i(924636), i = t.i(568908), n = t.i(73363), r = t.i(191788), s = t.i(689158), o = t.i(530521);
  function a(t2, l = {}) {
    let { styleConfig: u, ...h } = l, { theme: c, colorMode: d } = (0, o.l)(), f = t2 ? (0, i.f)(c, `components.${t2}`) : void 0, p = u || f, m = (0, n.mergeWith)({ theme: c, colorMode: d }, p?.defaultProps ?? {}, Object.fromEntries(Object.entries(h).filter(([t3, e2]) => void 0 !== e2 && "children" !== t3 && !(0, r.isValidElement)(e2))), (t3, e2) => t3 ? void 0 : e2), v = (0, r.useRef)({});
    if (p) {
      let t3 = (0, e.f)(p)(m);
      (0, s.default)(v.current, t3) || (v.current = t3);
    }
    return v.current;
  }
  t.s(["T", 0, function(t2, e2 = {}) {
    return a(t2, e2);
  }, "y", 0, function(t2, e2 = {}) {
    return a(t2, e2);
  }]);
}, 16120, (t) => {
  "use strict";
  var e = t.i(622516), i = t.i(191788);
  t.s(["f", 0, function() {
    let t2 = (0, i.useContext)(e.f);
    if (!t2) throw Error("useTheme: `theme` is undefined. Seems you forgot to wrap your app in `<ChakraProvider />` or `<ThemeProvider />`");
    return t2;
  }]);
}, 887527, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(66657), n = t.i(218154), r = t.i(470645), s = t.i(216912), o = t.i(244180), a = t.i(358003);
  let l = (0, s.f)(function(t2, s2) {
    let l2 = (0, o.y)("Text", t2), { className: u, align: h, decoration: c, casing: d, ...f } = (0, i.f)(t2), p = (0, n.f)({ textAlign: t2.align, textDecoration: t2.decoration, textTransform: t2.casing });
    return (0, e.jsx)(a.f.p, { ref: s2, className: (0, r.f)("chakra-text", t2.className), ...p, ...f, __css: l2 });
  });
  l.displayName = "Text", t.s(["f", 0, l]);
}, 616726, (t) => {
  "use strict";
  t.s(["e", 0, function(t2) {
    return { definePartsStyle: (t3) => t3, defineMultiStyleConfig: (e) => ({ parts: t2, ...e }) };
  }, "h", 0, function(t2) {
    return t2;
  }, "r", 0, function(t2) {
    return t2;
  }]);
}, 924636, (t) => {
  "use strict";
  var e = t.i(73363), i = t.i(859621), n = t.i(981836), r = t.i(95201);
  t.s(["f", 0, function(t2) {
    return (s) => {
      let o, { variant: a, size: l, theme: u } = s, h = (o = u.__breakpoints, function(t3, s2, a2, l2) {
        var u2;
        if (!o) return;
        let h2 = {}, c = (u2 = o.toArrayValue, Array.isArray(a2) ? a2 : (0, r.C)(a2) ? u2(a2) : null != a2 ? [a2] : void 0);
        if (!c) return h2;
        let d = c.length, f = 1 === d, p = !!t3.parts;
        for (let r2 = 0; r2 < d; r2++) {
          let a3 = o.details[r2], u3 = o.details[(function(t4, e2) {
            for (let i2 = e2 + 1; i2 < t4.length; i2++) if (null != t4[i2]) return i2;
            return -1;
          })(c, r2)], d2 = (0, n.S)(a3.minW, u3?._minW), m = (0, i.f)(t3[s2]?.[c[r2]], l2);
          if (m) {
            if (p) {
              t3.parts?.forEach((t4) => {
                (0, e.mergeWith)(h2, { [t4]: f ? m[t4] : { [d2]: m[t4] } });
              });
              continue;
            }
            if (!p) {
              f ? (0, e.mergeWith)(h2, m) : h2[d2] = m;
              continue;
            }
            h2[d2] = m;
          }
        }
        return h2;
      });
      return (0, e.mergeWith)({}, (0, i.f)(t2.baseStyle ?? {}, s), h(t2, "sizes", l, s), h(t2, "variants", a, s));
    };
  }]);
}, 66657, (t) => {
  "use strict";
  var e = t.i(173899);
  t.s(["f", 0, function(t2) {
    return (0, e.f)(t2, ["styleConfig", "size", "variant", "colorScheme"]);
  }]);
}, 988082, (t) => {
  "use strict";
  t.s(["p", 0, (t2) => !!t2 || void 0, "b", 0, (t2) => t2 ? "" : void 0]);
}, 981836, (t) => {
  "use strict";
  var e = t.i(95201);
  function i(t2) {
    let e2, i2;
    if (null == t2) return t2;
    let { unitless: n2 } = (e2 = parseFloat(t2.toString()), { unitless: !(i2 = t2.toString().replace(String(e2), "")), value: e2, unit: i2 });
    return n2 || "number" == typeof t2 ? `${t2}px` : t2;
  }
  let n = (t2, e2) => parseInt(t2[1], 10) > parseInt(e2[1], 10) ? 1 : -1, r = (t2) => Object.fromEntries(Object.entries(t2).sort(n));
  function s(t2) {
    let e2 = r(t2);
    return Object.assign(Object.values(e2), e2);
  }
  function o(t2) {
    return t2 ? "number" == typeof (t2 = i(t2) ?? t2) ? `${t2 + -0.02}` : t2.replace(/(\d+\.?\d*)/u, (t3) => `${parseFloat(t3) + -0.02}`) : t2;
  }
  function a(t2, e2) {
    let n2 = ["@media screen"];
    return t2 && n2.push("and", `(min-width: ${i(t2)})`), e2 && n2.push("and", `(max-width: ${i(e2)})`), n2.join(" ");
  }
  t.s(["I", 0, function(t2) {
    if (!t2) return null;
    t2.base = t2.base ?? "0px";
    let i2 = s(t2), l = Object.entries(t2).sort(n).map(([t3, e2], i3, n2) => {
      let [, r2] = n2[i3 + 1] ?? [];
      return r2 = parseFloat(r2) > 0 ? o(r2) : void 0, { _minW: o(e2), breakpoint: t3, minW: e2, maxW: r2, maxWQuery: a(null, r2), minWQuery: a(e2), minMaxQuery: a(e2, r2) };
    }), u = new Set(Object.keys(r(t2))), h = Array.from(u.values());
    return { keys: u, normalized: i2, isResponsive(t3) {
      let e2 = Object.keys(t3);
      return e2.length > 0 && e2.every((t4) => u.has(t4));
    }, asObject: r(t2), asArray: s(t2), details: l, get: (t3) => l.find((e2) => e2.breakpoint === t3), media: [null, ...i2.map((t3) => a(t3)).slice(1)], toArrayValue(t3) {
      if (!(0, e.C)(t3)) throw Error("toArrayValue: value must be an object");
      let i3 = h.map((e2) => t3[e2] ?? null);
      for (; null === (function(t4) {
        let e2 = null == t4 ? 0 : t4.length;
        return e2 ? t4[e2 - 1] : void 0;
      })(i3); ) i3.pop();
      return i3;
    }, toObjectValue(t3) {
      if (!Array.isArray(t3)) throw Error("toObjectValue: value must be an array");
      return t3.reduce((t4, e2, i3) => {
        let n2 = h[i3];
        return null != n2 && null != e2 && (t4[n2] = e2), t4;
      }, {});
    } };
  }, "L", 0, i, "S", 0, a]);
}, 628996, (t) => {
  "use strict";
  var e = t.i(191788);
  t.s(["f", 0, function(t2) {
    return e.Children.toArray(t2).filter((t3) => (0, e.isValidElement)(t3));
  }]);
}, 233924, (t) => {
  "use strict";
  var e = t.i(191788);
  t.s(["f", 0, function(t2 = {}) {
    let { name: i, strict: n = true, hookName: r = "useContext", providerName: s = "Provider", errorMessage: o, defaultValue: a } = t2, l = (0, e.createContext)(a);
    return l.displayName = i, [l.Provider, function t3() {
      let i2 = (0, e.useContext)(l);
      if (!i2 && n) {
        let e2 = Error(o ?? `${r} returned \`undefined\`. Seems you forgot to wrap component within ${s}`);
        throw e2.name = "ContextError", Error.captureStackTrace?.(e2, t3), e2;
      }
      return i2;
    }, l];
  }]);
}, 470645, (t) => {
  "use strict";
  t.s(["f", 0, (...t2) => t2.filter(Boolean).join(" ")]);
}, 568908, (t) => {
  "use strict";
  var e;
  let i, n = (e = function(t2, e2, i2, n2) {
    let r = "string" == typeof e2 ? e2.split(".") : [e2];
    for (n2 = 0; n2 < r.length && t2; n2 += 1) t2 = t2[r[n2]];
    return void 0 === t2 ? i2 : t2;
  }, i = /* @__PURE__ */ new WeakMap(), (t2, n2, r, s) => {
    if (void 0 === t2) return e(t2, n2, r);
    i.has(t2) || i.set(t2, /* @__PURE__ */ new Map());
    let o = i.get(t2);
    if (o.has(n2)) return o.get(n2);
    let a = e(t2, n2, r, s);
    return o.set(n2, a), a;
  });
  t.s(["f", 0, n]);
}, 173899, (t) => {
  "use strict";
  t.s(["f", 0, function(t2, e = []) {
    let i = Object.assign({}, t2);
    for (let t3 of e) t3 in i && delete i[t3];
    return i;
  }]);
}, 724836, (t) => {
  "use strict";
  var e = t.i(95201);
  let i = Object.freeze(["base", "sm", "md", "lg", "xl", "2xl"]);
  t.s(["T", 0, function(t2, e2 = i) {
    let n = {};
    return t2.forEach((t3, i2) => {
      let r = e2[i2];
      null != t3 && (n[r] = t3);
    }), n;
  }, "e", 0, i, "b", 0, function(t2, i2) {
    return Array.isArray(t2) ? t2.map((t3) => null === t3 ? null : i2(t3)) : (0, e.C)(t2) ? Object.keys(t2).reduce((e2, n) => (e2[n] = i2(t2[n]), e2), {}) : null != t2 ? i2(t2) : null;
  }]);
}, 646588, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(191788), n = t.i(362946), r = t.i(357126), s = t.i(476173), o = i, a = t.i(112600);
  function l(t2, e2) {
    if ("function" == typeof t2) return t2(e2);
    null != t2 && (t2.current = e2);
  }
  class u extends o.Component {
    getSnapshotBeforeUpdate(t2) {
      let e2 = this.props.childRef.current;
      if ((0, s.f)(e2) && t2.isPresent && !this.props.isPresent && false !== this.props.pop) {
        let t3 = e2.offsetParent, i2 = (0, s.f)(t3) && t3.offsetWidth || 0, n2 = (0, s.f)(t3) && t3.offsetHeight || 0, r2 = getComputedStyle(e2), o2 = this.props.sizeRef.current;
        o2.height = parseFloat(r2.height), o2.width = parseFloat(r2.width), o2.top = e2.offsetTop, o2.left = e2.offsetLeft, o2.right = i2 - o2.width - o2.left, o2.bottom = n2 - o2.height - o2.top;
      }
      return null;
    }
    componentDidUpdate() {
    }
    render() {
      return this.props.children;
    }
  }
  function h({ children: t2, isPresent: n2, anchorX: r2, anchorY: s2, root: c2, pop: d }) {
    let f = (0, o.useId)(), p = (0, o.useRef)(null), m = (0, o.useRef)({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }), { nonce: v } = (0, o.useContext)(a.f), y = (function(...t3) {
      return i.useCallback(/* @__PURE__ */ (function(...t4) {
        return (e2) => {
          let i2 = false, n3 = t4.map((t5) => {
            let n4 = l(t5, e2);
            return i2 || "function" != typeof n4 || (i2 = true), n4;
          });
          if (i2) return () => {
            for (let e3 = 0; e3 < n3.length; e3++) {
              let i3 = n3[e3];
              "function" == typeof i3 ? i3() : l(t4[e3], null);
            }
          };
        };
      })(...t3), t3);
    })(p, t2.props?.ref ?? t2?.ref);
    return (0, o.useInsertionEffect)(() => {
      let { width: t3, height: e2, top: i2, left: o2, right: a2, bottom: l2 } = m.current;
      if (n2 || false === d || !p.current || !t3 || !e2) return;
      let u2 = "left" === r2 ? `left: ${o2}` : `right: ${a2}`, h2 = "bottom" === s2 ? `bottom: ${l2}` : `top: ${i2}`;
      p.current.dataset.motionPopId = f;
      let y2 = document.createElement("style");
      v && (y2.nonce = v);
      let g = c2 ?? document.head;
      return g.appendChild(y2), y2.sheet && y2.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${t3}px !important;
            height: ${e2}px !important;
            ${u2}px !important;
            ${h2}px !important;
          }
        `), () => {
        p.current?.removeAttribute("data-motion-pop-id"), g.contains(y2) && g.removeChild(y2);
      };
    }, [n2]), (0, e.jsx)(u, { isPresent: n2, childRef: p, sizeRef: m, pop: d, children: false === d ? t2 : o.cloneElement(t2, { ref: y }) });
  }
  function c() {
    return /* @__PURE__ */ new Map();
  }
  t.s(["f", 0, ({ children: t2, initial: s2, isPresent: o2, onExitComplete: a2, custom: l2, presenceAffectsLayout: u2, mode: d, anchorX: f, anchorY: p, root: m }) => {
    let v = (0, r.f)(c), y = (0, i.useId)(), g = true, w = (0, i.useMemo)(() => (g = false, { id: y, initial: s2, isPresent: o2, custom: l2, onExitComplete: (t3) => {
      for (let e2 of (v.set(t3, true), v.values())) if (!e2) return;
      a2 && a2();
    }, register: (t3) => (v.set(t3, false), () => v.delete(t3)) }), [o2, v, a2]);
    return u2 && g && (w = { ...w }), (0, i.useMemo)(() => {
      v.forEach((t3, e2) => v.set(e2, false));
    }, [o2]), i.useEffect(() => {
      o2 || v.size || !a2 || a2();
    }, [o2]), t2 = (0, e.jsx)(h, { pop: "popLayout" === d, isPresent: o2, anchorX: f, anchorY: p, root: m, children: t2 }), (0, e.jsx)(n.f.Provider, { value: w, children: t2 });
  }], 646588);
}, 498817, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(191788), n = t.i(811535), r = t.i(357126), s = t.i(39016), o = t.i(646588), a = t.i(986398);
  let l = (t2) => t2.key || "";
  function u(t2) {
    let e2 = [];
    return i.Children.forEach(t2, (t3) => {
      (0, i.isValidElement)(t3) && e2.push(t3);
    }), e2;
  }
  t.s(["f", 0, ({ children: t2, custom: h, initial: c = true, onExitComplete: d, presenceAffectsLayout: f = true, mode: p = "sync", propagate: m = false, anchorX: v = "left", anchorY: y = "top", root: g }) => {
    let [w, b] = (0, a.X)(m), x = (0, i.useMemo)(() => u(t2), [t2]), T = m && !w ? [] : x.map(l), S = (0, i.useRef)(true), P = (0, i.useRef)(x), k = (0, r.f)(() => /* @__PURE__ */ new Map()), A = (0, i.useRef)(/* @__PURE__ */ new Set()), [E, M] = (0, i.useState)(x), [C, V] = (0, i.useState)(x);
    (0, s.f)(() => {
      S.current = false, P.current = x;
      for (let t3 = 0; t3 < C.length; t3++) {
        let e2 = l(C[t3]);
        T.includes(e2) ? (k.delete(e2), A.current.delete(e2)) : true !== k.get(e2) && k.set(e2, false);
      }
    }, [C, T.length, T.join("-")]);
    let j = [];
    if (x !== E) {
      let t3 = [...x];
      for (let e2 = 0; e2 < C.length; e2++) {
        let i2 = C[e2], n2 = l(i2);
        T.includes(n2) || (t3.splice(e2, 0, i2), j.push(i2));
      }
      return "wait" === p && j.length && (t3 = j), V(u(t3)), M(x), null;
    }
    let { forceRender: R } = (0, i.useContext)(n.f);
    return (0, e.jsx)(e.Fragment, { children: C.map((t3) => {
      let i2 = l(t3), n2 = (!m || !!w) && (x === C || T.includes(i2));
      return (0, e.jsx)(o.f, { isPresent: n2, initial: (!S.current || !!c) && void 0, custom: h, presenceAffectsLayout: f, mode: p, root: g, onExitComplete: n2 ? void 0 : () => {
        if (A.current.has(i2) || !k.has(i2)) return;
        A.current.add(i2), k.set(i2, true);
        let t4 = true;
        k.forEach((e2) => {
          e2 || (t4 = false);
        }), t4 && (R?.(), V(P.current), m && b?.(), d && d());
      }, anchorX: v, anchorY: y, children: t3 }, i2);
    }) });
  }], 498817);
}, 986398, (t) => {
  "use strict";
  var e = t.i(191788), i = t.i(362946);
  t.s(["L", 0, function() {
    var t2;
    return null === (t2 = (0, e.useContext)(i.f)) || t2.isPresent;
  }, "X", 0, function(t2 = true) {
    let n = (0, e.useContext)(i.f);
    if (null === n) return [true, null];
    let { isPresent: r, onExitComplete: s, register: o } = n, a = (0, e.useId)();
    (0, e.useEffect)(() => {
      if (t2) return o(a);
    }, [t2]);
    let l = (0, e.useCallback)(() => t2 && s && s(a), [a, s, t2]);
    return !r && s ? [false, l] : [true];
  }]);
}, 811535, (t) => {
  "use strict";
  let e = (0, t.i(191788).createContext)({});
  t.s(["f", 0, e]);
}, 664854, (t) => {
  "use strict";
  let e = (0, t.i(191788).createContext)({ strict: false });
  t.s(["f", 0, e]);
}, 112600, (t) => {
  "use strict";
  let e = (0, t.i(191788).createContext)({ transformPagePoint: (t2) => t2, isStatic: false, reducedMotion: "never" });
  t.s(["f", 0, e]);
}, 464357, 586649, 428235, 490768, 189124, 351960, (t) => {
  "use strict";
  var e = t.i(191788);
  let i = (0, e.createContext)({});
  t.s(["f", 0, i], 464357);
  var n = t.i(41438), r = t.i(320106);
  function s(t2) {
    return Array.isArray(t2) ? t2.join(" ") : t2;
  }
  t.s(["f", 0, function(t2) {
    let { initial: o2, animate: a2 } = (function(t3, e2) {
      if ((0, n.m)(t3)) {
        let { initial: e3, animate: i2 } = t3;
        return { initial: false === e3 || (0, r.f)(e3) ? e3 : void 0, animate: (0, r.f)(i2) ? i2 : void 0 };
      }
      return false !== t3.inherit ? e2 : {};
    })(t2, (0, e.useContext)(i));
    return (0, e.useMemo)(() => ({ initial: o2, animate: a2 }), [s(o2), s(a2)]);
  }], 586649);
  var o = t.i(20086), a = t.i(286970), l = t.i(430384);
  let u = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
  function h(t2, e2, i2) {
    for (let n2 in e2) (0, o.f)(e2[n2]) || (0, a.f)(n2, i2) || (t2[n2] = e2[n2]);
  }
  t.s(["f", 0, u], 428235), t.s(["t", 0, h, "H", 0, function(t2, i2) {
    let n2, r2, s2 = {}, o2 = (n2 = t2.style || {}, h(r2 = {}, n2, t2), Object.assign(r2, (function({ transformTemplate: t3 }, i3) {
      return (0, e.useMemo)(() => {
        let e2 = u();
        return (0, l.f)(e2, i3, t3), Object.assign({}, e2.vars, e2.style);
      }, [i3]);
    })(t2, i2)), r2);
    return t2.drag && false !== t2.dragListener && (s2.draggable = false, o2.userSelect = o2.WebkitUserSelect = o2.WebkitTouchCallout = "none", o2.touchAction = true === t2.drag ? "none" : `pan-${"x" === t2.drag ? "y" : "x"}`), void 0 === t2.tabIndex && (t2.onTap || t2.onTapStart || t2.whileTap) && (s2.tabIndex = 0), s2.style = o2, s2;
  }], 490768);
  var c = t.i(39001), d = t.i(364510);
  let f = () => ({ ...u(), attrs: {} });
  t.s(["f", 0, f], 189124), t.s(["f", 0, function(t2, i2, n2, r2) {
    let s2 = (0, e.useMemo)(() => {
      let e2 = f();
      return (0, c.f)(e2, i2, (0, d.f)(r2), t2.transformTemplate, t2.style), { ...e2.attrs, style: { ...e2.style } };
    }, [i2]);
    if (t2.style) {
      let e2 = {};
      h(e2, t2.style, t2), s2.style = { ...e2, ...s2.style };
    }
    return s2;
  }], 351960);
}, 362946, (t) => {
  "use strict";
  let e = (0, t.i(191788).createContext)(null);
  t.s(["f", 0, e]);
}, 888975, 837577, 768821, 103306, 564888, 126470, 998700, 564786, (t) => {
  "use strict";
  let e, i;
  var n = t.i(204100), r = t.i(45595), s = t.i(380789), o = t.i(672792), a = t.i(744268), l = t.i(264346), u = t.i(186288), h = t.i(95866), c = t.i(663078), d = t.i(714517), f = t.i(867581), p = t.i(372156), m = t.i(106069), v = t.i(459701), y = t.i(463296);
  function g(t2) {
    return (0, y.f)(t2) && "ownerSVGElement" in t2;
  }
  function w(t2, e2, i2) {
    if (null == t2) return [];
    if (t2 instanceof EventTarget) return [t2];
    if ("string" == typeof t2) {
      let n2 = document;
      e2 && (n2 = e2.current);
      let r2 = i2?.[t2] ?? n2.querySelectorAll(t2);
      return r2 ? Array.from(r2) : [];
    }
    return Array.from(t2).filter((t3) => null != t3);
  }
  t.s(["f", 0, g], 837577), t.s(["f", 0, w], 768821);
  let b = /* @__PURE__ */ new WeakMap(), x = (t2, e2, i2) => (n2, r2) => r2 && r2[0] ? r2[0][t2 + "Size"] : g(n2) && "getBBox" in n2 ? n2.getBBox()[e2] : n2[i2], T = x("inline", "width", "offsetWidth"), S = x("block", "height", "offsetHeight");
  function P({ target: t2, borderBoxSize: e2 }) {
    b.get(t2)?.forEach((i2) => {
      i2(t2, { get width() {
        return T(t2, e2);
      }, get height() {
        return S(t2, e2);
      } });
    });
  }
  function k(t2) {
    t2.forEach(P);
  }
  let A = /* @__PURE__ */ new Set();
  function E(t2, n2) {
    let r2;
    return "function" == typeof t2 ? (A.add(t2), i || (i = () => {
      let t3 = { get width() {
        return window.innerWidth;
      }, get height() {
        return window.innerHeight;
      } };
      A.forEach((e2) => e2(t3));
    }, window.addEventListener("resize", i)), () => {
      A.delete(t2), A.size || "function" != typeof i || (window.removeEventListener("resize", i), i = void 0);
    }) : (!e && "u" > typeof ResizeObserver && (e = new ResizeObserver(k)), (r2 = w(t2)).forEach((t3) => {
      let i2 = b.get(t3);
      i2 || (i2 = /* @__PURE__ */ new Set(), b.set(t3, i2)), i2.add(n2), e?.observe(t3);
    }), () => {
      r2.forEach((t3) => {
        let i2 = b.get(t3);
        i2?.delete(n2), i2?.size || e?.unobserve(t3);
      });
    });
  }
  let M = /* @__PURE__ */ new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]), C = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
  function V(t2) {
    return C.has(t2.tagName) || true === t2.isContentEditable;
  }
  t.s(["Y", 0, function(t2) {
    return M.has(t2.tagName) || true === t2.isContentEditable;
  }, "B", 0, V], 103306);
  var j = t.i(548079);
  let R = (t2) => "mouse" === t2.pointerType ? "number" != typeof t2.button || t2.button <= 0 : false !== t2.isPrimary;
  function D(t2) {
    return { point: { x: t2.pageX, y: t2.pageY } };
  }
  t.s(["f", 0, R], 564888);
  let L = (t2) => (e2) => R(e2) && t2(e2, D(e2));
  function B(t2, e2, i2, n2) {
    return (0, f.f)(t2, e2, L(i2), n2);
  }
  t.s(["X", 0, L, "j", 0, D], 126470);
  let I = ({ current: t2 }) => t2 ? t2.ownerDocument.defaultView : null;
  var O = t.i(243392), F = t.i(306584), N = t.i(955189);
  let $ = (t2, e2) => Math.abs(t2 - e2), U = /* @__PURE__ */ new Set(["auto", "scroll"]);
  class _ {
    constructor(t2, e2, { transformPagePoint: i2, contextWindow: n2 = window, dragSnapToOrigin: r2 = false, distanceThreshold: s2 = 3, element: a2 } = {}) {
      if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (t3) => {
        this.handleScroll(t3.target);
      }, this.onWindowScroll = () => {
        this.handleScroll(window);
      }, this.updatePoint = () => {
        var t3, e3;
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.lastRawMoveEventInfo && (this.lastMoveEventInfo = z(this.lastRawMoveEventInfo, this.transformPagePoint));
        let i3 = q(this.lastMoveEventInfo, this.history), n3 = null !== this.startEvent, r3 = (t3 = i3.offset, e3 = { x: 0, y: 0 }, Math.sqrt($(t3.x, e3.x) ** 2 + $(t3.y, e3.y) ** 2) >= this.distanceThreshold);
        if (!n3 && !r3) return;
        let { point: s3 } = i3, { timestamp: a3 } = o.I;
        this.history.push({ ...s3, timestamp: a3 });
        let { onStart: l3, onMove: u3 } = this.handlers;
        n3 || (l3 && l3(this.lastMoveEvent, i3), this.startEvent = this.lastMoveEvent), u3 && u3(this.lastMoveEvent, i3);
      }, this.handlePointerMove = (t3, e3) => {
        this.lastMoveEvent = t3, this.lastRawMoveEventInfo = e3, this.lastMoveEventInfo = z(e3, this.transformPagePoint), o.y.update(this.updatePoint, true);
      }, this.handlePointerUp = (t3, e3) => {
        this.end();
        let { onEnd: i3, onSessionEnd: n3, resumeAnimation: r3 } = this.handlers;
        if ((this.dragSnapToOrigin || !this.startEvent) && r3 && r3(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        let s3 = q("pointercancel" === t3.type ? this.lastMoveEventInfo : z(e3, this.transformPagePoint), this.history);
        this.startEvent && i3 && i3(t3, s3), n3 && n3(t3, s3);
      }, !R(t2)) return;
      this.dragSnapToOrigin = r2, this.handlers = e2, this.transformPagePoint = i2, this.distanceThreshold = s2, this.contextWindow = n2 || window;
      let l2 = z(D(t2), this.transformPagePoint), { point: u2 } = l2, { timestamp: h2 } = o.I;
      this.history = [{ ...u2, timestamp: h2 }];
      let { onSessionStart: c2 } = e2;
      c2 && c2(t2, q(l2, this.history)), this.removeListeners = (0, F.f)(B(this.contextWindow, "pointermove", this.handlePointerMove), B(this.contextWindow, "pointerup", this.handlePointerUp), B(this.contextWindow, "pointercancel", this.handlePointerUp)), a2 && this.startScrollTracking(a2);
    }
    startScrollTracking(t2) {
      let e2 = t2.parentElement;
      for (; e2; ) {
        let t3 = getComputedStyle(e2);
        (U.has(t3.overflowX) || U.has(t3.overflowY)) && this.scrollPositions.set(e2, { x: e2.scrollLeft, y: e2.scrollTop }), e2 = e2.parentElement;
      }
      this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }), window.addEventListener("scroll", this.onElementScroll, { capture: true }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, { capture: true }), window.removeEventListener("scroll", this.onWindowScroll);
      };
    }
    handleScroll(t2) {
      let e2 = this.scrollPositions.get(t2);
      if (!e2) return;
      let i2 = t2 === window, n2 = i2 ? { x: window.scrollX, y: window.scrollY } : { x: t2.scrollLeft, y: t2.scrollTop }, r2 = { x: n2.x - e2.x, y: n2.y - e2.y };
      (0 !== r2.x || 0 !== r2.y) && (i2 ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += r2.x, this.lastMoveEventInfo.point.y += r2.y) : this.history.length > 0 && (this.history[0].x -= r2.x, this.history[0].y -= r2.y), this.scrollPositions.set(t2, n2), o.y.update(this.updatePoint, true));
    }
    updateHandlers(t2) {
      this.handlers = t2;
    }
    end() {
      this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), (0, o.Y)(this.updatePoint);
    }
  }
  function z(t2, e2) {
    return e2 ? { point: e2(t2.point) } : t2;
  }
  function W(t2, e2) {
    return { x: t2.x - e2.x, y: t2.y - e2.y };
  }
  function q({ point: t2 }, e2) {
    return { point: t2, delta: W(t2, Y(e2)), offset: W(t2, e2[0]), velocity: (function(t3) {
      if (t3.length < 2) return { x: 0, y: 0 };
      let e3 = t3.length - 1, i2 = null, n2 = Y(t3);
      for (; e3 >= 0 && (i2 = t3[e3], !(n2.timestamp - i2.timestamp > (0, N.Z)(0.1))); ) e3--;
      if (!i2) return { x: 0, y: 0 };
      i2 === t3[0] && t3.length > 2 && n2.timestamp - i2.timestamp > 2 * (0, N.Z)(0.1) && (i2 = t3[1]);
      let r2 = (0, N.q)(n2.timestamp - i2.timestamp);
      if (0 === r2) return { x: 0, y: 0 };
      let s2 = { x: (n2.x - i2.x) / r2, y: (n2.y - i2.y) / r2 };
      return 1 / 0 === s2.x && (s2.x = 0), 1 / 0 === s2.y && (s2.y = 0), s2;
    })(e2) };
  }
  function Y(t2) {
    return t2[t2.length - 1];
  }
  var H = t.i(122551), X = t.i(769950);
  function Z(t2, e2, i2) {
    return { min: void 0 !== e2 ? t2.min + e2 : void 0, max: void 0 !== i2 ? t2.max + i2 - (t2.max - t2.min) : void 0 };
  }
  function G(t2, e2) {
    let i2 = e2.min - t2.min, n2 = e2.max - t2.max;
    return e2.max - e2.min < t2.max - t2.min && ([i2, n2] = [n2, i2]), { min: i2, max: n2 };
  }
  function K(t2, e2, i2) {
    return { min: J(t2, e2), max: J(t2, i2) };
  }
  function J(t2, e2) {
    return "number" == typeof t2 ? t2 : t2[e2] || 0;
  }
  let Q = /* @__PURE__ */ new WeakMap();
  class tt {
    constructor(t2) {
      this.openDragLock = null, this.isDragging = false, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = false, this.hasMutatedConstraints = false, this.elastic = (0, s.J)(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t2;
    }
    start(t2, { snapToCursor: e2 = false, distanceThreshold: i2 } = {}) {
      let { presenceContext: n2 } = this.visualElement;
      if (n2 && false === n2.isPresent) return;
      let r2 = (t3) => {
        e2 && this.snapToCursor(D(t3).point), this.stopAnimation();
      }, s2 = (t3, e3) => {
        let { drag: i3, dragPropagation: n3, onDragStart: r3 } = this.getProps();
        if (i3 && !n3 && (this.openDragLock && this.openDragLock(), this.openDragLock = (0, p.f)(i3), !this.openDragLock)) return;
        this.latestPointerEvent = t3, this.latestPanInfo = e3, this.isDragging = true, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = true, this.visualElement.projection.target = void 0), (0, a.f)((t4) => {
          let e4 = this.getAxisMotionValue(t4).get() || 0;
          if (m.U.test(e4)) {
            let { projection: i4 } = this.visualElement;
            if (i4 && i4.layout) {
              let n4 = i4.layout.layoutBox[t4];
              n4 && (e4 = (0, v.M)(n4) * (parseFloat(e4) / 100));
            }
          }
          this.originPoint[t4] = e4;
        }), r3 && o.y.update(() => r3(t3, e3), false, true), (0, h.f)(this.visualElement, "transform");
        let { animationState: s3 } = this.visualElement;
        s3 && s3.setActive("whileDrag", true);
      }, l2 = (t3, e3) => {
        this.latestPointerEvent = t3, this.latestPanInfo = e3;
        let { dragPropagation: i3, dragDirectionLock: n3, onDirectionLock: r3, onDrag: s3 } = this.getProps();
        if (!i3 && !this.openDragLock) return;
        let { offset: a2 } = e3;
        if (n3 && null === this.currentDirection) {
          this.currentDirection = (function(t4, e4 = 10) {
            let i4 = null;
            return Math.abs(t4.y) > e4 ? i4 = "y" : Math.abs(t4.x) > e4 && (i4 = "x"), i4;
          })(a2), null !== this.currentDirection && r3 && r3(this.currentDirection);
          return;
        }
        this.updateAxis("x", e3.point, a2), this.updateAxis("y", e3.point, a2), this.visualElement.render(), s3 && o.y.update(() => s3(t3, e3), false, true);
      }, u2 = (t3, e3) => {
        this.latestPointerEvent = t3, this.latestPanInfo = e3, this.stop(t3, e3), this.latestPointerEvent = null, this.latestPanInfo = null;
      }, c2 = () => {
        let { dragSnapToOrigin: t3 } = this.getProps();
        (t3 || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      }, { dragSnapToOrigin: d2 } = this.getProps();
      this.panSession = new _(t2, { onSessionStart: r2, onStart: s2, onMove: l2, onSessionEnd: u2, resumeAnimation: c2 }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: d2, distanceThreshold: i2, contextWindow: I(this.visualElement), element: this.visualElement.current });
    }
    stop(t2, e2) {
      let i2 = t2 || this.latestPointerEvent, n2 = e2 || this.latestPanInfo, r2 = this.isDragging;
      if (this.cancel(), !r2 || !n2 || !i2) return;
      let { velocity: s2 } = n2;
      this.startAnimation(s2);
      let { onDragEnd: a2 } = this.getProps();
      a2 && o.y.postRender(() => a2(i2, n2));
    }
    cancel() {
      this.isDragging = false;
      let { projection: t2, animationState: e2 } = this.visualElement;
      t2 && (t2.isAnimationBlocked = false), this.endPanSession();
      let { dragPropagation: i2 } = this.getProps();
      !i2 && this.openDragLock && (this.openDragLock(), this.openDragLock = null), e2 && e2.setActive("whileDrag", false);
    }
    endPanSession() {
      this.panSession && this.panSession.end(), this.panSession = void 0;
    }
    updateAxis(t2, e2, i2) {
      let { drag: n2 } = this.getProps();
      if (!i2 || !ti(t2, n2, this.currentDirection)) return;
      let r2 = this.getAxisMotionValue(t2), s2 = this.originPoint[t2] + i2[t2];
      this.constraints && this.constraints[t2] && (s2 = (function(t3, { min: e3, max: i3 }, n3) {
        return void 0 !== e3 && t3 < e3 ? t3 = n3 ? (0, d.f)(e3, t3, n3.min) : Math.max(t3, e3) : void 0 !== i3 && t3 > i3 && (t3 = n3 ? (0, d.f)(i3, t3, n3.max) : Math.min(t3, i3)), t3;
      })(s2, this.constraints[t2], this.elastic[t2])), r2.set(s2);
    }
    resolveConstraints() {
      let { dragConstraints: t2, dragElastic: e2 } = this.getProps(), i2 = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : this.visualElement.projection?.layout, n2 = this.constraints;
      t2 && (0, O.f)(t2) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t2 && i2 ? this.constraints = (function(t3, { top: e3, left: i3, bottom: n3, right: r2 }) {
        return { x: Z(t3.x, i3, r2), y: Z(t3.y, e3, n3) };
      })(i2.layoutBox, t2) : this.constraints = false, this.elastic = (function(t3 = 0.35) {
        return false === t3 ? t3 = 0 : true === t3 && (t3 = 0.35), { x: K(t3, "left", "right"), y: K(t3, "top", "bottom") };
      })(e2), n2 !== this.constraints && !(0, O.f)(t2) && i2 && this.constraints && !this.hasMutatedConstraints && (0, a.f)((t3) => {
        var e3, n3;
        let r2;
        false !== this.constraints && this.getAxisMotionValue(t3) && (this.constraints[t3] = (e3 = i2.layoutBox[t3], n3 = this.constraints[t3], r2 = {}, void 0 !== n3.min && (r2.min = n3.min - e3.min), void 0 !== n3.max && (r2.max = n3.max - e3.min), r2));
      });
    }
    resolveRefConstraints() {
      var t2;
      let { dragConstraints: e2, onMeasureDragConstraints: i2 } = this.getProps();
      if (!e2 || !(0, O.f)(e2)) return false;
      let n2 = e2.current;
      (0, j.k)(null !== n2, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
      let { projection: r2 } = this.visualElement;
      if (!r2 || !r2.layout) return false;
      let s2 = (0, l.r)(n2, r2.root, this.visualElement.getTransformPagePoint()), o2 = (t2 = r2.layout.layoutBox, { x: G(t2.x, s2.x), y: G(t2.y, s2.y) });
      if (i2) {
        let t3 = i2((0, u.I)(o2));
        this.hasMutatedConstraints = !!t3, t3 && (o2 = (0, u.X)(t3));
      }
      return o2;
    }
    startAnimation(t2) {
      let { drag: e2, dragMomentum: i2, dragElastic: n2, dragTransition: r2, dragSnapToOrigin: s2, onDragTransitionEnd: o2 } = this.getProps(), l2 = this.constraints || {};
      return Promise.all((0, a.f)((o3) => {
        if (!ti(o3, e2, this.currentDirection)) return;
        let a2 = l2 && l2[o3] || {};
        (true === s2 || s2 === o3) && (a2 = { min: 0, max: 0 });
        let u2 = { type: "inertia", velocity: i2 ? t2[o3] : 0, bounceStiffness: n2 ? 200 : 1e6, bounceDamping: n2 ? 40 : 1e7, timeConstant: 750, restDelta: 1, restSpeed: 10, ...r2, ...a2 };
        return this.startAxisValueAnimation(o3, u2);
      })).then(o2);
    }
    startAxisValueAnimation(t2, e2) {
      let i2 = this.getAxisMotionValue(t2);
      return (0, h.f)(this.visualElement, t2), i2.start((0, c.f)(t2, i2, 0, e2, this.visualElement, false));
    }
    stopAnimation() {
      (0, a.f)((t2) => this.getAxisMotionValue(t2).stop());
    }
    getAxisMotionValue(t2) {
      let e2 = `_drag${t2.toUpperCase()}`, i2 = this.visualElement.getProps();
      return i2[e2] || this.visualElement.getValue(t2, (i2.initial ? i2.initial[t2] : void 0) || 0);
    }
    snapToCursor(t2) {
      (0, a.f)((e2) => {
        let { drag: i2 } = this.getProps();
        if (!ti(e2, i2, this.currentDirection)) return;
        let { projection: n2 } = this.visualElement, r2 = this.getAxisMotionValue(e2);
        if (n2 && n2.layout) {
          let { min: i3, max: s2 } = n2.layout.layoutBox[e2], o2 = r2.get() || 0;
          r2.set(t2[e2] - (0, d.f)(i3, s2, 0.5) + o2);
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: t2, dragConstraints: e2 } = this.getProps(), { projection: i2 } = this.visualElement;
      if (!(0, O.f)(e2) || !i2 || !this.constraints) return;
      this.stopAnimation();
      let n2 = { x: 0, y: 0 };
      (0, a.f)((t3) => {
        let e3 = this.getAxisMotionValue(t3);
        if (e3 && false !== this.constraints) {
          var i3, r3;
          let s2, o2, a2, l2 = e3.get();
          n2[t3] = (i3 = { min: l2, max: l2 }, r3 = this.constraints[t3], s2 = 0.5, o2 = (0, v.M)(i3), (a2 = (0, v.M)(r3)) > o2 ? s2 = (0, H.f)(r3.min, r3.max - o2, i3.min) : o2 > a2 && (s2 = (0, H.f)(i3.min, i3.max - a2, r3.min)), (0, X.f)(0, 1, s2));
        }
      });
      let { transformTemplate: r2 } = this.visualElement.getProps();
      this.visualElement.current.style.transform = r2 ? r2({}, "") : "none", i2.root && i2.root.updateScroll(), i2.updateLayout(), this.constraints = false, this.resolveConstraints(), (0, a.f)((e3) => {
        if (!ti(e3, t2, null)) return;
        let i3 = this.getAxisMotionValue(e3), { min: r3, max: s2 } = this.constraints[e3];
        i3.set((0, d.f)(r3, s2, n2[e3]));
      }), this.visualElement.render();
    }
    addListeners() {
      let t2;
      if (!this.visualElement.current) return;
      Q.set(this.visualElement, this);
      let e2 = this.visualElement.current, i2 = B(e2, "pointerdown", (t3) => {
        let { drag: i3, dragListener: n3 = true } = this.getProps(), r3 = t3.target, s3 = r3 !== e2 && V(r3);
        i3 && n3 && !s3 && this.start(t3);
      }), n2 = () => {
        var i3, n3, r3;
        let s3, o2, { dragConstraints: a2 } = this.getProps();
        (0, O.f)(a2) && a2.current && (this.constraints = this.resolveRefConstraints(), t2 || (i3 = e2, n3 = a2.current, s3 = E(i3, te(r3 = () => this.scalePositionWithinConstraints())), o2 = E(n3, te(r3)), t2 = () => {
          s3(), o2();
        }));
      }, { projection: r2 } = this.visualElement, s2 = r2.addEventListener("measure", n2);
      r2 && !r2.layout && (r2.root && r2.root.updateScroll(), r2.updateLayout()), o.y.read(n2);
      let l2 = (0, f.f)(window, "resize", () => this.scalePositionWithinConstraints()), u2 = r2.addEventListener("didUpdate", ({ delta: t3, hasLayoutChanged: e3 }) => {
        this.isDragging && e3 && ((0, a.f)((e4) => {
          let i3 = this.getAxisMotionValue(e4);
          i3 && (this.originPoint[e4] += t3[e4].translate, i3.set(i3.get() + t3[e4].translate));
        }), this.visualElement.render());
      });
      return () => {
        l2(), i2(), s2(), u2 && u2(), t2 && t2();
      };
    }
    getProps() {
      let t2 = this.visualElement.getProps(), { drag: e2 = false, dragDirectionLock: i2 = false, dragPropagation: n2 = false, dragConstraints: r2 = false, dragElastic: s2 = 0.35, dragMomentum: o2 = true } = t2;
      return { ...t2, drag: e2, dragDirectionLock: i2, dragPropagation: n2, dragConstraints: r2, dragElastic: s2, dragMomentum: o2 };
    }
  }
  function te(t2) {
    let e2 = true;
    return () => {
      if (e2) {
        e2 = false;
        return;
      }
      t2();
    };
  }
  function ti(t2, e2, i2) {
    return (true === e2 || e2 === t2) && (null === i2 || i2 === t2);
  }
  class tn extends n.f {
    constructor(t2) {
      super(t2), this.removeGroupControls = r.f, this.removeListeners = r.f, this.controls = new tt(t2);
    }
    mount() {
      let { dragControls: t2 } = this.node.getProps();
      t2 && (this.removeGroupControls = t2.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || r.f;
    }
    update() {
      let { dragControls: t2 } = this.node.getProps(), { dragControls: e2 } = this.node.prevProps || {};
      t2 !== e2 && (this.removeGroupControls(), t2 && (this.removeGroupControls = t2.subscribe(this.controls)));
    }
    unmount() {
      this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
    }
  }
  t.s(["f", 0, tn], 888975);
  var tr = n;
  let ts = (t2) => (e2, i2) => {
    t2 && o.y.update(() => t2(e2, i2), false, true);
  };
  class to extends tr.f {
    constructor() {
      super(...arguments), this.removePointerDownListener = r.f;
    }
    onPointerDown(t2) {
      this.session = new _(t2, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: I(this.node) });
    }
    createPanHandlers() {
      let { onPanSessionStart: t2, onPanStart: e2, onPan: i2, onPanEnd: n2 } = this.node.getProps();
      return { onSessionStart: ts(t2), onStart: ts(e2), onMove: ts(i2), onEnd: (t3, e3) => {
        delete this.session, n2 && o.y.postRender(() => n2(t3, e3));
      } };
    }
    mount() {
      this.removePointerDownListener = B(this.node.current, "pointerdown", (t2) => this.onPointerDown(t2));
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  }
  t.s(["f", 0, to], 998700), t.s(["f", 0, { hasAnimatedSinceResize: true, hasEverUpdated: false }], 564786);
}, 630519, 524772, 95866, 528194, 306584, 822276, 385465, 802793, 164393, 122551, 795609, 982787, 453595, 663078, 635419, 744268, 867581, 450778, 372156, 459701, (t) => {
  "use strict";
  var e = t.i(204100), i = t.i(721934), n = t.i(120369);
  function r(t10, e2) {
    let i2 = t10?.[e2] ?? t10?.default ?? t10;
    return i2 !== t10 ? (0, n.f)(i2, t10) : i2;
  }
  t.s(["f", 0, r], 524772);
  var s = t.i(660094), o = t.i(244735);
  let a = (t10) => Array.isArray(t10);
  var l = t.i(241134), u = t.i(20086);
  function h(t10, e2) {
    let i2 = t10.getValue("willChange");
    if ((0, u.f)(i2) && i2.add) return i2.add(e2);
    if (!i2 && l.f.WillChange) {
      let i3 = new l.f.WillChange("auto");
      t10.addValue("willChange", i3), i3.add(e2);
    }
  }
  t.s(["f", 0, h], 95866);
  var c = t.i(849398);
  function d(t10) {
    return t10.props[c.f];
  }
  t.s(["f", 0, d], 528194);
  var f = t.i(955189), p = t.i(45595), m = t.i(233254);
  let v = (t10, e2) => (i2) => e2(t10(i2)), y = (...t10) => t10.reduce(v);
  t.s(["f", 0, y], 306584);
  var g = t.i(769950), w = t.i(269881), b = t.i(548079), x = t.i(576670), T = t.i(99859), S = t.i(645904), P = t.i(902551), k = t.i(908173);
  function A(t10, e2, i2) {
    return (i2 < 0 && (i2 += 1), i2 > 1 && (i2 -= 1), i2 < 1 / 6) ? t10 + (e2 - t10) * 6 * i2 : i2 < 0.5 ? e2 : i2 < 2 / 3 ? t10 + (e2 - t10) * (2 / 3 - i2) * 6 : t10;
  }
  var E = t.i(226321);
  function M(t10, e2) {
    return (i2) => i2 > 0 ? e2 : t10;
  }
  var C = t.i(714517);
  let V = (t10, e2, i2) => {
    let n2 = t10 * t10, r2 = i2 * (e2 * e2 - n2) + n2;
    return r2 < 0 ? 0 : Math.sqrt(r2);
  }, j = [P.f, E.f, k.f];
  function R(t10) {
    let e2 = j.find((e3) => e3.test(t10));
    if ((0, b.w)(!!e2, `'${t10}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e2) return false;
    let i2 = e2.parse(t10);
    return e2 === k.f && (i2 = (function({ hue: t11, saturation: e3, lightness: i3, alpha: n2 }) {
      t11 /= 360, i3 /= 100;
      let r2 = 0, s2 = 0, o2 = 0;
      if (e3 /= 100) {
        let n3 = i3 < 0.5 ? i3 * (1 + e3) : i3 + e3 - i3 * e3, a2 = 2 * i3 - n3;
        r2 = A(a2, n3, t11 + 1 / 3), s2 = A(a2, n3, t11), o2 = A(a2, n3, t11 - 1 / 3);
      } else r2 = s2 = o2 = i3;
      return { red: Math.round(255 * r2), green: Math.round(255 * s2), blue: Math.round(255 * o2), alpha: n2 };
    })(i2)), i2;
  }
  let D = (t10, e2) => {
    let i2 = R(t10), n2 = R(e2);
    if (!i2 || !n2) return M(t10, e2);
    let r2 = { ...i2 };
    return (t11) => (r2.red = V(i2.red, n2.red, t11), r2.green = V(i2.green, n2.green, t11), r2.blue = V(i2.blue, n2.blue, t11), r2.alpha = (0, C.f)(i2.alpha, n2.alpha, t11), E.f.transform(r2));
  }, L = /* @__PURE__ */ new Set(["none", "hidden"]);
  function B(t10, e2) {
    return (i2) => (0, C.f)(t10, e2, i2);
  }
  function I(t10) {
    return "number" == typeof t10 ? B : "string" == typeof t10 ? (0, x.u)(t10) ? M : T.f.test(t10) ? D : N : Array.isArray(t10) ? O : "object" == typeof t10 ? T.f.test(t10) ? D : F : M;
  }
  function O(t10, e2) {
    let i2 = [...t10], n2 = i2.length, r2 = t10.map((t11, i3) => I(t11)(t11, e2[i3]));
    return (t11) => {
      for (let e3 = 0; e3 < n2; e3++) i2[e3] = r2[e3](t11);
      return i2;
    };
  }
  function F(t10, e2) {
    let i2 = { ...t10, ...e2 }, n2 = {};
    for (let r2 in i2) void 0 !== t10[r2] && void 0 !== e2[r2] && (n2[r2] = I(t10[r2])(t10[r2], e2[r2]));
    return (t11) => {
      for (let e3 in n2) i2[e3] = n2[e3](t11);
      return i2;
    };
  }
  let N = (t10, e2) => {
    let i2 = S.u.createTransformer(e2), n2 = (0, S.L)(t10), r2 = (0, S.L)(e2);
    if (!(n2.indexes.var.length === r2.indexes.var.length && n2.indexes.color.length === r2.indexes.color.length && n2.indexes.number.length >= r2.indexes.number.length)) return (0, b.w)(true, `Complex values '${t10}' and '${e2}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), M(t10, e2);
    if (L.has(t10) && !r2.values.length || L.has(e2) && !n2.values.length) return L.has(t10) ? (i3) => i3 <= 0 ? t10 : e2 : (i3) => i3 >= 1 ? e2 : t10;
    return y(O((function(t11, e3) {
      let i3 = [], n3 = { color: 0, var: 0, number: 0 };
      for (let r3 = 0; r3 < e3.values.length; r3++) {
        let s2 = e3.types[r3], o2 = t11.indexes[s2][n3[s2]], a2 = t11.values[o2] ?? 0;
        i3[r3] = a2, n3[s2]++;
      }
      return i3;
    })(n2, r2), r2.values), i2);
  };
  function $(t10, e2, i2) {
    return "number" == typeof t10 && "number" == typeof e2 && "number" == typeof i2 ? (0, C.f)(t10, e2, i2) : I(t10)(t10, e2);
  }
  var U = t.i(672792);
  let _ = (t10) => {
    let e2 = ({ timestamp: e3 }) => t10(e3);
    return { start: (t11 = true) => U.y.update(e2, t11), stop: () => (0, U.Y)(e2), now: () => U.I.isProcessing ? U.I.timestamp : m.f.now() };
  };
  var z = t.i(96946);
  function W(t10) {
    let e2 = 0, i2 = t10.next(e2);
    for (; !i2.done && e2 < 2e4; ) e2 += 50, i2 = t10.next(e2);
    return e2 >= 2e4 ? 1 / 0 : e2;
  }
  function q(t10, e2 = 100, i2) {
    let n2 = i2({ ...t10, keyframes: [0, e2] }), r2 = Math.min(W(n2), 2e4);
    return { type: "keyframes", ease: (t11) => n2.next(r2 * t11).value / e2, duration: (0, f.q)(r2) };
  }
  t.s(["f", 0, q], 822276);
  let Y = 0.01, H = 2, X = 5e-3, Z = 0.5;
  function G(t10, e2) {
    return t10 * Math.sqrt(1 - e2 * e2);
  }
  let K = ["duration", "bounce"], J = ["stiffness", "damping", "mass"];
  function Q(t10, e2) {
    return e2.some((e3) => void 0 !== t10[e3]);
  }
  function tt(t10 = 0.3, e2 = 0.3) {
    let i2, n2, r2, s2, o2, a2, l2 = "object" != typeof t10 ? { visualDuration: t10, keyframes: [0, 1], bounce: e2 } : t10, { restSpeed: u2, restDelta: h2 } = l2, c2 = l2.keyframes[0], d2 = l2.keyframes[l2.keyframes.length - 1], p2 = { done: false, value: c2 }, { stiffness: m2, damping: v2, mass: y2, duration: w2, velocity: x2, isResolvedFromDuration: T2 } = (function(t11) {
      let e3 = { velocity: 0, stiffness: 100, damping: 10, mass: 1, isResolvedFromDuration: false, ...t11 };
      if (!Q(t11, J) && Q(t11, K)) if (e3.velocity = 0, t11.visualDuration) {
        let i3 = 2 * Math.PI / (1.2 * t11.visualDuration), n3 = i3 * i3, r3 = 2 * (0, g.f)(0.05, 1, 1 - (t11.bounce || 0)) * Math.sqrt(n3);
        e3 = { ...e3, mass: 1, stiffness: n3, damping: r3 };
      } else {
        let i3 = (function({ duration: t12 = 800, bounce: e4 = 0.3, velocity: i4 = 0, mass: n3 = 1 }) {
          let r3, s3;
          (0, b.w)(t12 <= (0, f.Z)(10), "Spring duration must be 10 seconds or less", "spring-duration-limit");
          let o3 = 1 - e4;
          o3 = (0, g.f)(0.05, 1, o3), t12 = (0, g.f)(0.01, 10, (0, f.q)(t12)), o3 < 1 ? (r3 = (e5) => {
            let n4 = e5 * o3, r4 = n4 * t12;
            return 1e-3 - (n4 - i4) / G(e5, o3) * Math.exp(-r4);
          }, s3 = (e5) => {
            let n4 = e5 * o3 * t12, s4 = Math.pow(o3, 2) * Math.pow(e5, 2) * t12, a4 = Math.exp(-n4), l3 = G(Math.pow(e5, 2), o3);
            return (n4 * i4 + i4 - s4) * a4 * (-r3(e5) + 1e-3 > 0 ? -1 : 1) / l3;
          }) : (r3 = (e5) => -1e-3 + Math.exp(-e5 * t12) * ((e5 - i4) * t12 + 1), s3 = (e5) => t12 * t12 * (i4 - e5) * Math.exp(-e5 * t12));
          let a3 = (function(t13, e5, i5) {
            let n4 = i5;
            for (let i6 = 1; i6 < 12; i6++) n4 -= t13(n4) / e5(n4);
            return n4;
          })(r3, s3, 5 / t12);
          if (t12 = (0, f.Z)(t12), isNaN(a3)) return { stiffness: 100, damping: 10, duration: t12 };
          {
            let e5 = Math.pow(a3, 2) * n3;
            return { stiffness: e5, damping: 2 * o3 * Math.sqrt(n3 * e5), duration: t12 };
          }
        })({ ...t11, velocity: 0 });
        (e3 = { ...e3, ...i3, mass: 1 }).isResolvedFromDuration = true;
      }
      return e3;
    })({ ...l2, velocity: -(0, f.q)(l2.velocity || 0) }), S2 = x2 || 0, P2 = v2 / (2 * Math.sqrt(m2 * y2)), k2 = d2 - c2, A2 = (0, f.q)(Math.sqrt(m2 / y2)), E2 = 5 > Math.abs(k2);
    if (u2 || (u2 = E2 ? Y : H), h2 || (h2 = E2 ? X : Z), P2 < 1) r2 = G(A2, P2), s2 = (S2 + P2 * A2 * k2) / r2, i2 = (t11) => d2 - Math.exp(-P2 * A2 * t11) * (s2 * Math.sin(r2 * t11) + k2 * Math.cos(r2 * t11)), o2 = P2 * A2 * s2 + k2 * r2, a2 = P2 * A2 * k2 - s2 * r2, n2 = (t11) => Math.exp(-P2 * A2 * t11) * (o2 * Math.sin(r2 * t11) + a2 * Math.cos(r2 * t11));
    else if (1 === P2) {
      i2 = (t12) => d2 - Math.exp(-A2 * t12) * (k2 + (S2 + A2 * k2) * t12);
      let t11 = S2 + A2 * k2;
      n2 = (e3) => Math.exp(-A2 * e3) * (A2 * t11 * e3 - S2);
    } else {
      let t11 = A2 * Math.sqrt(P2 * P2 - 1);
      i2 = (e4) => {
        let i3 = Math.exp(-P2 * A2 * e4), n3 = Math.min(t11 * e4, 300);
        return d2 - i3 * ((S2 + P2 * A2 * k2) * Math.sinh(n3) + t11 * k2 * Math.cosh(n3)) / t11;
      };
      let e3 = (S2 + P2 * A2 * k2) / t11, r3 = P2 * A2 * e3 - k2 * t11, s3 = P2 * A2 * k2 - e3 * t11;
      n2 = (e4) => {
        let i3 = Math.exp(-P2 * A2 * e4), n3 = Math.min(t11 * e4, 300);
        return i3 * (r3 * Math.sinh(n3) + s3 * Math.cosh(n3));
      };
    }
    let M2 = { calculatedDuration: T2 && w2 || null, velocity: (t11) => (0, f.Z)(n2(t11)), next: (t11) => {
      if (!T2 && P2 < 1) {
        let e4 = Math.exp(-P2 * A2 * t11), i3 = Math.sin(r2 * t11), n3 = Math.cos(r2 * t11), l3 = d2 - e4 * (s2 * i3 + k2 * n3);
        return p2.done = Math.abs((0, f.Z)(e4 * (o2 * i3 + a2 * n3))) <= u2 && Math.abs(d2 - l3) <= h2, p2.value = p2.done ? d2 : l3, p2;
      }
      let e3 = i2(t11);
      return T2 ? p2.done = t11 >= w2 : p2.done = Math.abs((0, f.Z)(n2(t11))) <= u2 && Math.abs(d2 - e3) <= h2, p2.value = p2.done ? d2 : e3, p2;
    }, toString: () => {
      let t11 = Math.min(W(M2), 2e4), e3 = (0, z.f)((e4) => M2.next(t11 * e4).value, t11, 30);
      return t11 + "ms " + e3;
    }, toTransition: () => {
    } };
    return M2;
  }
  tt.applyToOptions = (t10) => {
    let e2 = q(t10, 100, tt);
    return t10.ease = e2.ease, t10.duration = (0, f.Z)(e2.duration), t10.type = "keyframes", t10;
  }, t.s(["f", 0, tt], 385465);
  var te = t.i(11326);
  function ti(t10, e2, i2) {
    let n2 = Math.max(e2 - 5, 0);
    return (0, te.f)(i2 - t10(n2), e2 - n2);
  }
  function tn({ keyframes: t10, velocity: e2 = 0, power: i2 = 0.8, timeConstant: n2 = 325, bounceDamping: r2 = 10, bounceStiffness: s2 = 500, modifyTarget: o2, min: a2, max: l2, restDelta: u2 = 0.5, restSpeed: h2 }) {
    let c2, d2, f2 = t10[0], p2 = { done: false, value: f2 }, m2 = i2 * e2, v2 = f2 + m2, y2 = void 0 === o2 ? v2 : o2(v2);
    y2 !== v2 && (m2 = y2 - f2);
    let g2 = (t11) => -m2 * Math.exp(-t11 / n2), w2 = (t11) => y2 + g2(t11), b2 = (t11) => {
      let e3 = g2(t11), i3 = w2(t11);
      p2.done = Math.abs(e3) <= u2, p2.value = p2.done ? y2 : i3;
    }, x2 = (t11) => {
      let e3;
      if (e3 = p2.value, void 0 !== a2 && e3 < a2 || void 0 !== l2 && e3 > l2) {
        var i3;
        c2 = t11, d2 = tt({ keyframes: [p2.value, (i3 = p2.value, void 0 === a2 ? l2 : void 0 === l2 || Math.abs(a2 - i3) < Math.abs(l2 - i3) ? a2 : l2)], velocity: ti(w2, t11, p2.value), damping: r2, stiffness: s2, restDelta: u2, restSpeed: h2 });
      }
    };
    return x2(0), { calculatedDuration: null, next: (t11) => {
      let e3 = false;
      return (d2 || void 0 !== c2 || (e3 = true, b2(t11), x2(t11)), void 0 !== c2 && t11 >= c2) ? d2.next(t11 - c2) : (e3 || b2(t11), p2);
    } };
  }
  let tr = (t10, e2, i2) => (((1 - 3 * i2 + 3 * e2) * t10 + (3 * i2 - 6 * e2)) * t10 + 3 * e2) * t10;
  function ts(t10, e2, i2, n2) {
    return t10 === e2 && i2 === n2 ? p.f : (r2) => 0 === r2 || 1 === r2 ? r2 : tr((function(t11, e3, i3, n3, r3) {
      let s2, o2, a2 = 0;
      do
        (s2 = tr(o2 = e3 + (i3 - e3) / 2, n3, r3) - t11) > 0 ? i3 = o2 : e3 = o2;
      while (Math.abs(s2) > 1e-7 && ++a2 < 12);
      return o2;
    })(r2, 0, 1, t10, i2), e2, n2);
  }
  let to = ts(0.42, 0, 1, 1), ta = ts(0, 0, 0.58, 1), tl = ts(0.42, 0, 0.58, 1), tu = (t10) => Array.isArray(t10) && "number" != typeof t10[0];
  t.s(["f", 0, tu], 802793);
  let th = (t10) => (e2) => e2 <= 0.5 ? t10(2 * e2) / 2 : (2 - t10(2 * (1 - e2))) / 2, tc = (t10) => (e2) => 1 - t10(1 - e2), td = ts(0.33, 1.53, 0.69, 0.99), tf = tc(td), tp = th(tf), tm = (t10) => t10 >= 1 ? 1 : (t10 *= 2) < 1 ? 0.5 * tf(t10) : 0.5 * (2 - Math.pow(2, -10 * (t10 - 1))), tv = (t10) => 1 - Math.sin(Math.acos(t10)), ty = tc(tv), tg = th(tv);
  t.s(["d", 0, tv, "s", 0, tg, "o", 0, ty], 164393);
  var tw = t.i(536803);
  let tb = { linear: p.f, easeIn: to, easeInOut: tl, easeOut: ta, circIn: tv, circInOut: tg, circOut: ty, backIn: tf, backInOut: tp, backOut: td, anticipate: tm }, tx = (t10) => {
    if ((0, tw.f)(t10)) {
      (0, b.k)(4 === t10.length, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
      let [e2, i2, n2, r2] = t10;
      return ts(e2, i2, n2, r2);
    }
    return "string" == typeof t10 ? ((0, b.k)(void 0 !== tb[t10], `Invalid easing type '${t10}'`, "invalid-easing-type"), tb[t10]) : t10;
  }, tT = (t10, e2, i2) => {
    let n2 = e2 - t10;
    return 0 === n2 ? 1 : (i2 - t10) / n2;
  };
  function tS(t10, e2, { clamp: i2 = true, ease: n2, mixer: r2 } = {}) {
    let s2 = t10.length;
    if ((0, b.k)(s2 === e2.length, "Both input and output ranges must be the same length", "range-length"), 1 === s2) return () => e2[0];
    if (2 === s2 && e2[0] === e2[1]) return () => e2[1];
    let o2 = t10[0] === t10[1];
    t10[0] > t10[s2 - 1] && (t10 = [...t10].reverse(), e2 = [...e2].reverse());
    let a2 = (function(t11, e3, i3) {
      let n3 = [], r3 = i3 || l.f.mix || $, s3 = t11.length - 1;
      for (let i4 = 0; i4 < s3; i4++) {
        let s4 = r3(t11[i4], t11[i4 + 1]);
        e3 && (s4 = y(Array.isArray(e3) ? e3[i4] || p.f : e3, s4)), n3.push(s4);
      }
      return n3;
    })(e2, n2, r2), u2 = a2.length, h2 = (i3) => {
      if (o2 && i3 < t10[0]) return e2[0];
      let n3 = 0;
      if (u2 > 1) for (; n3 < t10.length - 2 && !(i3 < t10[n3 + 1]); n3++) ;
      let r3 = tT(t10[n3], t10[n3 + 1], i3);
      return a2[n3](r3);
    };
    return i2 ? (e3) => h2((0, g.f)(t10[0], t10[s2 - 1], e3)) : h2;
  }
  function tP(t10, e2) {
    let i2 = t10[t10.length - 1];
    for (let n2 = 1; n2 <= e2; n2++) {
      let r2 = tT(0, e2, n2);
      t10.push((0, C.f)(i2, 1, r2));
    }
  }
  function tk(t10) {
    let e2 = [0];
    return tP(e2, t10.length - 1), e2;
  }
  function tA({ duration: t10 = 300, keyframes: e2, times: i2, ease: n2 = "easeInOut" }) {
    var r2;
    let s2 = tu(n2) ? n2.map(tx) : tx(n2), o2 = { done: false, value: e2[0] }, a2 = tS((r2 = i2 && i2.length === e2.length ? i2 : tk(e2), r2.map((e3) => e3 * t10)), e2, { ease: Array.isArray(s2) ? s2 : e2.map(() => s2 || tl).splice(0, e2.length - 1) });
    return { calculatedDuration: t10, next: (e3) => (o2.value = a2(e3), o2.done = e3 >= t10, o2) };
  }
  t.s(["f", 0, tT], 122551), t.s(["f", 0, tS], 795609), t.s(["f", 0, tP], 982787), t.s(["f", 0, tk], 453595);
  var tE = t.i(995322);
  let tM = { decay: tn, inertia: tn, tween: tA, keyframes: tA, spring: tt };
  function tC(t10) {
    "string" == typeof t10.type && (t10.type = tM[t10.type]);
  }
  var tV = t.i(944859);
  let tj = (t10) => t10 / 100;
  class tR extends tV.f {
    constructor(t10) {
      super(), this.state = "idle", this.startTime = null, this.isStopped = false, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = { done: false, value: void 0 }, this.stop = () => {
        let { motionValue: t11 } = this.options;
        t11 && t11.updatedAt !== m.f.now() && this.tick(m.f.now()), this.isStopped = true, "idle" !== this.state && (this.teardown(), this.options.onStop?.());
      }, w.f.mainThread++, this.options = t10, this.initAnimation(), this.play(), false === t10.autoplay && this.pause();
    }
    initAnimation() {
      let { options: t10 } = this;
      tC(t10);
      let { type: e2 = tA, repeat: i2 = 0, repeatDelay: n2 = 0, repeatType: r2, velocity: s2 = 0 } = t10, { keyframes: o2 } = t10, a2 = e2 || tA;
      a2 !== tA && "number" != typeof o2[0] && (this.mixKeyframes = y(tj, $(o2[0], o2[1])), o2 = [0, 100]);
      let l2 = a2({ ...t10, keyframes: o2 });
      "mirror" === r2 && (this.mirroredGenerator = a2({ ...t10, keyframes: [...o2].reverse(), velocity: -s2 })), null === l2.calculatedDuration && (l2.calculatedDuration = W(l2));
      let { calculatedDuration: u2 } = l2;
      this.calculatedDuration = u2, this.resolvedDuration = u2 + n2, this.totalDuration = this.resolvedDuration * (i2 + 1) - n2, this.generator = l2;
    }
    updateTime(t10) {
      let e2 = Math.round(t10 - this.startTime) * this.playbackSpeed;
      null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = e2;
    }
    tick(t10, e2 = false) {
      let i2, { generator: n2, totalDuration: r2, mixKeyframes: s2, mirroredGenerator: o2, resolvedDuration: a2, calculatedDuration: l2 } = this;
      if (null === this.startTime) return n2.next(0);
      let { delay: u2 = 0, keyframes: h2, repeat: c2, repeatType: d2, repeatDelay: f2, type: p2, onUpdate: m2, finalKeyframe: v2 } = this.options;
      this.speed > 0 ? this.startTime = Math.min(this.startTime, t10) : this.speed < 0 && (this.startTime = Math.min(t10 - r2 / this.speed, this.startTime)), e2 ? this.currentTime = t10 : this.updateTime(t10);
      let y2 = this.currentTime - u2 * (this.playbackSpeed >= 0 ? 1 : -1), w2 = this.playbackSpeed >= 0 ? y2 < 0 : y2 > r2;
      this.currentTime = Math.max(y2, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = r2);
      let b2 = this.currentTime, x2 = n2;
      if (c2) {
        let t11 = Math.min(this.currentTime, r2) / a2, e3 = Math.floor(t11), i3 = t11 % 1;
        !i3 && t11 >= 1 && (i3 = 1), 1 === i3 && e3--, (e3 = Math.min(e3, c2 + 1)) % 2 && ("reverse" === d2 ? (i3 = 1 - i3, f2 && (i3 -= f2 / a2)) : "mirror" === d2 && (x2 = o2)), b2 = (0, g.f)(0, 1, i3) * a2;
      }
      w2 ? (this.delayState.value = h2[0], i2 = this.delayState) : i2 = x2.next(b2), s2 && !w2 && (i2.value = s2(i2.value));
      let { done: T2 } = i2;
      w2 || null === l2 || (T2 = this.playbackSpeed >= 0 ? this.currentTime >= r2 : this.currentTime <= 0);
      let S2 = null === this.holdTime && ("finished" === this.state || "running" === this.state && T2);
      return S2 && p2 !== tn && (i2.value = (0, tE.f)(h2, this.options, v2, this.speed)), m2 && m2(i2.value), S2 && this.finish(), i2;
    }
    then(t10, e2) {
      return this.finished.then(t10, e2);
    }
    get duration() {
      return (0, f.q)(this.calculatedDuration);
    }
    get iterationDuration() {
      let { delay: t10 = 0 } = this.options || {};
      return this.duration + (0, f.q)(t10);
    }
    get time() {
      return (0, f.q)(this.currentTime);
    }
    set time(t10) {
      t10 = (0, f.Z)(t10), this.currentTime = t10, null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed ? this.holdTime = t10 : this.driver && (this.startTime = this.driver.now() - t10 / this.playbackSpeed), this.driver ? this.driver.start(false) : (this.startTime = 0, this.state = "paused", this.holdTime = t10, this.tick(t10));
    }
    getGeneratorVelocity() {
      let t10 = this.currentTime;
      if (t10 <= 0) return this.options.velocity || 0;
      if (this.generator.velocity) return this.generator.velocity(t10);
      let e2 = this.generator.next(t10).value;
      return ti((t11) => this.generator.next(t11).value, t10, e2);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(t10) {
      let e2 = this.playbackSpeed !== t10;
      e2 && this.driver && this.updateTime(m.f.now()), this.playbackSpeed = t10, e2 && this.driver && (this.time = (0, f.q)(this.currentTime));
    }
    play() {
      if (this.isStopped) return;
      let { driver: t10 = _, startTime: e2 } = this.options;
      this.driver || (this.driver = t10((t11) => this.tick(t11))), this.options.onPlay?.();
      let i2 = this.driver.now();
      "finished" === this.state ? (this.updateFinished(), this.startTime = i2) : null !== this.holdTime ? this.startTime = i2 - this.holdTime : this.startTime || (this.startTime = e2 ?? i2), "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
    }
    pause() {
      this.state = "paused", this.updateTime(m.f.now()), this.holdTime = this.currentTime;
    }
    complete() {
      "running" !== this.state && this.play(), this.state = "finished", this.holdTime = null;
    }
    finish() {
      this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
    }
    cancel() {
      this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
    }
    teardown() {
      this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null, w.f.mainThread--;
    }
    stopDriver() {
      this.driver && (this.driver.stop(), this.driver = void 0);
    }
    sample(t10) {
      return this.startTime = 0, this.tick(t10, true);
    }
    attachTimeline(t10) {
      return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), t10.observe(this);
    }
  }
  var tD = t.i(829490), tL = t.i(534049), tB = t.i(471303);
  let tI = { anticipate: tm, backInOut: tp, circInOut: tg };
  class tO extends tB.f {
    constructor(t10) {
      "string" == typeof t10.ease && t10.ease in tI && (t10.ease = tI[t10.ease]), tC(t10), super(t10), void 0 !== t10.startTime && false !== t10.autoplay && (this.startTime = t10.startTime), this.options = t10;
    }
    updateMotionValue(t10) {
      let { motionValue: e2, onUpdate: i2, onComplete: n2, element: r2, ...s2 } = this.options;
      if (!e2) return;
      if (void 0 !== t10) return void e2.set(t10);
      let o2 = new tR({ ...s2, autoplay: false }), a2 = Math.max(10, m.f.now() - this.startTime), l2 = (0, g.f)(0, 10, a2 - 10), u2 = o2.sample(a2).value, { name: h2 } = this.options;
      r2 && h2 && (0, tL.f)(r2, h2, u2), e2.setWithVelocity(o2.sample(Math.max(0, a2 - l2)).value, u2, l2), o2.stop();
    }
  }
  var tF = t.i(443976);
  let tN = (t10, e2) => "zIndex" !== e2 && !!("number" == typeof t10 || Array.isArray(t10) || "string" == typeof t10 && (S.u.test(t10) || "0" === t10) && !t10.startsWith("url("));
  function t$(t10) {
    t10.duration = 0, t10.type = "keyframes";
  }
  var tU = tV, t_ = t.i(850439), tz = t.i(205550);
  let tW = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/, tq = /* @__PURE__ */ new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]), tY = (0, t_.f)(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
  class tH extends tU.f {
    constructor({ autoplay: t10 = true, delay: e2 = 0, type: i2 = "keyframes", repeat: n2 = 0, repeatDelay: r2 = 0, repeatType: s2 = "loop", keyframes: o2, name: a2, motionValue: l2, element: u2, ...h2 }) {
      super(), this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
      }, this.createdAt = m.f.now();
      let c2 = { autoplay: t10, delay: e2, type: i2, repeat: n2, repeatDelay: r2, repeatType: s2, name: a2, motionValue: l2, element: u2, ...h2 }, d2 = u2?.KeyframeResolver || tD.p;
      this.keyframeResolver = new d2(o2, (t11, e3, i3) => this.onKeyframesResolved(t11, e3, c2, !i3), a2, l2, u2), this.keyframeResolver?.scheduleResolve();
    }
    onKeyframesResolved(t10, e2, i2, n2) {
      let r2;
      this.keyframeResolver = void 0;
      let { name: s2, type: o2, velocity: a2, delay: u2, isHandoff: h2, onUpdate: c2 } = i2;
      this.resolvedAt = m.f.now();
      let d2 = true;
      !(function(t11, e3, i3, n3) {
        let r3 = t11[0];
        if (null === r3) return false;
        if ("display" === e3 || "visibility" === e3) return true;
        let s3 = t11[t11.length - 1], o3 = tN(r3, e3), a3 = tN(s3, e3);
        return (0, b.w)(o3 === a3, `You are trying to animate ${e3} from "${r3}" to "${s3}". "${o3 ? s3 : r3}" is not an animatable value.`, "value-not-animatable"), !!o3 && !!a3 && ((function(t12) {
          let e4 = t12[0];
          if (1 === t12.length) return true;
          for (let i4 = 0; i4 < t12.length; i4++) if (t12[i4] !== e4) return true;
        })(t11) || ("spring" === i3 || (0, tF.f)(i3)) && n3);
      })(t10, s2, o2, a2) && (d2 = false, (l.f.instantAnimations || !u2) && c2?.((0, tE.f)(t10, i2, e2)), t10[0] = t10[t10.length - 1], t$(i2), i2.repeat = 0);
      let f2 = { startTime: n2 ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0, finalKeyframe: e2, ...i2, keyframes: t10 }, v2 = d2 && !h2 && (function(t11) {
        let { motionValue: e3, name: i3, repeatDelay: n3, repeatType: r3, damping: s3, type: o3, keyframes: a3 } = t11;
        if (!(e3?.owner?.current instanceof HTMLElement)) return false;
        let { onUpdate: l2, transformTemplate: u3 } = e3.owner.getProps();
        return tY() && i3 && (tz.f.has(i3) || tq.has(i3) && (function(t12) {
          for (let e4 = 0; e4 < t12.length; e4++) if ("string" == typeof t12[e4] && tW.test(t12[e4])) return true;
          return false;
        })(a3)) && ("transform" !== i3 || !u3) && !l2 && !n3 && "mirror" !== r3 && 0 !== s3 && "inertia" !== o3;
      })(f2), y2 = f2.motionValue?.owner?.current;
      if (v2) try {
        r2 = new tO({ ...f2, element: y2 });
      } catch {
        r2 = new tR(f2);
      }
      else r2 = new tR(f2);
      r2.finished.then(() => {
        this.notifyFinished();
      }).catch(p.f), this.pendingTimeline && (this.stopTimeline = r2.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = r2;
    }
    get finished() {
      return this._animation ? this.animation.finished : this._finished;
    }
    then(t10, e2) {
      return this.finished.finally(t10).then(() => {
      });
    }
    get animation() {
      return this._animation || (this.keyframeResolver?.resume(), (0, tD.f)()), this._animation;
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(t10) {
      this.animation.time = t10;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(t10) {
      this.animation.speed = t10;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(t10) {
      return this._animation ? this.stopTimeline = this.animation.attachTimeline(t10) : this.pendingTimeline = t10, () => this.stop();
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
    }
  }
  var tX = t.i(810680);
  let tZ = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, tG = { type: "keyframes", duration: 0.8 }, tK = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, tJ = /* @__PURE__ */ new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]), tQ = (t10, e2, i2, n2 = {}, s2, o2) => (a2) => {
    let u2 = r(n2, t10) || {}, h2 = u2.delay || n2.delay || 0, { elapsed: c2 = 0 } = n2;
    c2 -= (0, f.Z)(h2);
    let d2 = { keyframes: Array.isArray(i2) ? i2 : [null, i2], ease: "easeOut", velocity: e2.getVelocity(), ...u2, delay: -c2, onUpdate: (t11) => {
      e2.set(t11), u2.onUpdate && u2.onUpdate(t11);
    }, onComplete: () => {
      a2(), u2.onComplete && u2.onComplete();
    }, name: t10, motionValue: e2, element: o2 ? void 0 : s2 };
    !(function(t11) {
      for (let e3 in t11) if (!tJ.has(e3)) return true;
      return false;
    })(u2) && Object.assign(d2, ((t11, { keyframes: e3 }) => e3.length > 2 ? tG : tX.P.has(t11) ? t11.startsWith("scale") ? { type: "spring", stiffness: 550, damping: 0 === e3[1] ? 2 * Math.sqrt(550) : 30, restSpeed: 10 } : tZ : tK)(t10, d2)), d2.duration && (d2.duration = (0, f.Z)(d2.duration)), d2.repeatDelay && (d2.repeatDelay = (0, f.Z)(d2.repeatDelay)), void 0 !== d2.from && (d2.keyframes[0] = d2.from);
    let p2 = false;
    if (false !== d2.type && (0 !== d2.duration || d2.repeatDelay) || (t$(d2), 0 === d2.delay && (p2 = true)), (l.f.instantAnimations || l.f.skipAnimations || s2?.shouldSkipAnimations) && (p2 = true, t$(d2), d2.delay = 0), d2.allowFlatten = !u2.type && !u2.ease, p2 && !o2 && void 0 !== e2.get()) {
      let t11 = (0, tE.f)(d2.keyframes, u2);
      if (void 0 !== t11) return void U.y.update(() => {
        d2.onUpdate(t11), d2.onComplete();
      });
    }
    return u2.isSync ? new tR(d2) : new tH(d2);
  };
  function t0(t10, e2, { delay: l2 = 0, transitionOverride: u2, type: c2 } = {}) {
    let { transition: f2, transitionEnd: p2, ...m2 } = e2, v2 = t10.getDefaultTransition();
    f2 = f2 ? (0, n.f)(f2, v2) : v2;
    let y2 = f2?.reduceMotion;
    u2 && (f2 = u2);
    let g2 = [], w2 = c2 && t10.animationState && t10.animationState.getState()[c2];
    for (let e3 in m2) {
      let i2 = t10.getValue(e3, t10.latestValues[e3] ?? null), n2 = m2[e3];
      if (void 0 === n2 || w2 && (function({ protectedKeys: t11, needsAnimating: e4 }, i3) {
        let n3 = t11.hasOwnProperty(i3) && true !== e4[i3];
        return e4[i3] = false, n3;
      })(w2, e3)) continue;
      let o2 = { delay: l2, ...r(f2 || {}, e3) }, a2 = i2.get();
      if (void 0 !== a2 && !i2.isAnimating() && !Array.isArray(n2) && n2 === a2 && !o2.velocity) {
        U.y.update(() => i2.set(n2));
        continue;
      }
      let u3 = false;
      if (window.MotionHandoffAnimation) {
        let i3 = d(t10);
        if (i3) {
          let t11 = window.MotionHandoffAnimation(i3, e3, U.y);
          null !== t11 && (o2.startTime = t11, u3 = true);
        }
      }
      h(t10, e3);
      let c3 = y2 ?? t10.shouldReduceMotion;
      i2.start(tQ(e3, i2, n2, c3 && s.f.has(e3) ? { type: false } : o2, t10, u3));
      let p3 = i2.animation;
      p3 && g2.push(p3);
    }
    if (p2) {
      let e3 = () => U.y.update(() => {
        p2 && (function(t11, e4) {
          let { transitionEnd: n2 = {}, transition: r2 = {}, ...s2 } = (0, i.f)(t11, e4) || {};
          for (let e5 in s2 = { ...s2, ...n2 }) {
            var l3;
            let i2 = a(l3 = s2[e5]) ? l3[l3.length - 1] || 0 : l3;
            t11.hasValue(e5) ? t11.getValue(e5).set(i2) : t11.addValue(e5, (0, o.o)(i2));
          }
        })(t10, p2);
      });
      g2.length ? Promise.all(g2).then(e3) : e3();
    }
    return g2;
  }
  function t1(t10, e2, i2, n2 = 0, r2 = 1) {
    let s2 = Array.from(t10).sort((t11, e3) => t11.sortNodePosition(e3)).indexOf(e2), o2 = t10.size, a2 = (o2 - 1) * n2;
    return "function" == typeof i2 ? i2(s2, o2) : 1 === r2 ? s2 * n2 : a2 - s2 * n2;
  }
  function t2(t10, e2, n2 = {}) {
    let r2 = (0, i.f)(t10, e2, "exit" === n2.type ? t10.presenceContext?.custom : void 0), { transition: s2 = t10.getDefaultTransition() || {} } = r2 || {};
    n2.transitionOverride && (s2 = n2.transitionOverride);
    let o2 = r2 ? () => Promise.all(t0(t10, r2, n2)) : () => Promise.resolve(), a2 = t10.variantChildren && t10.variantChildren.size ? (i2 = 0) => {
      let { delayChildren: r3 = 0, staggerChildren: o3, staggerDirection: a3 } = s2;
      return (function(t11, e3, i3 = 0, n3 = 0, r4 = 0, s3 = 1, o4) {
        let a4 = [];
        for (let l3 of t11.variantChildren) l3.notify("AnimationStart", e3), a4.push(t2(l3, e3, { ...o4, delay: i3 + ("function" == typeof n3 ? 0 : n3) + t1(t11.variantChildren, l3, n3, r4, s3) }).then(() => l3.notify("AnimationComplete", e3)));
        return Promise.all(a4);
      })(t10, e2, i2, r3, o3, a3, n2);
    } : () => Promise.resolve(), { when: l2 } = s2;
    if (!l2) return Promise.all([o2(), a2(n2.delay)]);
    {
      let [t11, e3] = "beforeChildren" === l2 ? [o2, a2] : [a2, o2];
      return t11().then(() => e3());
    }
  }
  t.s(["f", 0, tQ], 663078), t.s(["f", 0, t0], 635419);
  var t5 = t.i(320106), t9 = t.i(812648);
  let t3 = t9.z.length;
  var t6 = t.i(101480);
  function t8(t10, e2) {
    if (!Array.isArray(e2)) return false;
    let i2 = e2.length;
    if (i2 !== t10.length) return false;
    for (let n2 = 0; n2 < i2; n2++) if (e2[n2] !== t10[n2]) return false;
    return true;
  }
  let t4 = [...t9.v].reverse(), t7 = t9.v.length;
  function et(t10 = false) {
    return { isActive: t10, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
  }
  function ee() {
    return { animate: et(true), whileInView: et(), whileHover: et(), whileTap: et(), whileDrag: et(), whileFocus: et(), exit: et() };
  }
  class ei extends e.f {
    constructor(t10) {
      super(t10), t10.animationState || (t10.animationState = (function(t11) {
        let e2 = (e3) => Promise.all(e3.map(({ animation: e4, options: n3 }) => (function(t12, e5, n4 = {}) {
          let r3;
          if (t12.notify("AnimationStart", e5), Array.isArray(e5)) r3 = Promise.all(e5.map((e6) => t2(t12, e6, n4)));
          else if ("string" == typeof e5) r3 = t2(t12, e5, n4);
          else {
            let s3 = "function" == typeof e5 ? (0, i.f)(t12, e5, n4.custom) : e5;
            r3 = Promise.all(t0(t12, s3, n4));
          }
          return r3.then(() => {
            t12.notify("AnimationComplete", e5);
          });
        })(t11, e4, n3))), n2 = ee(), r2 = true, s2 = false, o2 = (e3) => (n3, r3) => {
          let s3 = (0, i.f)(t11, r3, "exit" === e3 ? t11.presenceContext?.custom : void 0);
          if (s3) {
            let { transition: t12, transitionEnd: e4, ...i2 } = s3;
            n3 = { ...n3, ...i2, ...e4 };
          }
          return n3;
        };
        function l2(l3) {
          let { props: u2 } = t11, h2 = (function t12(e3) {
            if (!e3) return;
            if (!e3.isControllingVariants) {
              let i3 = e3.parent && t12(e3.parent) || {};
              return void 0 !== e3.props.initial && (i3.initial = e3.props.initial), i3;
            }
            let i2 = {};
            for (let t13 = 0; t13 < t3; t13++) {
              let n3 = t9.z[t13], r3 = e3.props[n3];
              ((0, t5.f)(r3) || false === r3) && (i2[n3] = r3);
            }
            return i2;
          })(t11.parent) || {}, c2 = [], d2 = /* @__PURE__ */ new Set(), f2 = {}, p2 = 1 / 0;
          for (let e3 = 0; e3 < t7; e3++) {
            var m2, v2;
            let y3 = t4[e3], g2 = n2[y3], w2 = void 0 !== u2[y3] ? u2[y3] : h2[y3], b2 = (0, t5.f)(w2), x2 = y3 === l3 ? g2.isActive : null;
            false === x2 && (p2 = e3);
            let T2 = w2 === h2[y3] && w2 !== u2[y3] && b2;
            if (T2 && (r2 || s2) && t11.manuallyAnimateOnMount && (T2 = false), g2.protectedKeys = { ...f2 }, !g2.isActive && null === x2 || !w2 && !g2.prevProp || (0, t6.f)(w2) || "boolean" == typeof w2) continue;
            if ("exit" === y3 && g2.isActive && true !== x2) {
              g2.prevResolvedValues && (f2 = { ...f2, ...g2.prevResolvedValues });
              continue;
            }
            let S2 = (m2 = g2.prevProp, "string" == typeof (v2 = w2) ? v2 !== m2 : !!Array.isArray(v2) && !t8(v2, m2)), P2 = S2 || y3 === l3 && g2.isActive && !T2 && b2 || e3 > p2 && b2, k2 = false, A2 = Array.isArray(w2) ? w2 : [w2], E2 = A2.reduce(o2(y3), {});
            false === x2 && (E2 = {});
            let { prevResolvedValues: M2 = {} } = g2, C2 = { ...M2, ...E2 }, V2 = (e4) => {
              P2 = true, d2.has(e4) && (k2 = true, d2.delete(e4)), g2.needsAnimating[e4] = true;
              let i2 = t11.getValue(e4);
              i2 && (i2.liveStyle = false);
            };
            for (let t12 in C2) {
              let e4 = E2[t12], i2 = M2[t12];
              if (!f2.hasOwnProperty(t12)) (a(e4) && a(i2) ? t8(e4, i2) : e4 === i2) ? void 0 !== e4 && d2.has(t12) ? V2(t12) : g2.protectedKeys[t12] = true : null != e4 ? V2(t12) : d2.add(t12);
            }
            g2.prevProp = w2, g2.prevResolvedValues = E2, g2.isActive && (f2 = { ...f2, ...E2 }), (r2 || s2) && t11.blockInitialAnimation && (P2 = false);
            let j2 = T2 && S2, R2 = !j2 || k2;
            P2 && R2 && c2.push(...A2.map((e4) => {
              let n3 = { type: y3 };
              if ("string" == typeof e4 && (r2 || s2) && !j2 && t11.manuallyAnimateOnMount && t11.parent) {
                let { parent: r3 } = t11, s3 = (0, i.f)(r3, e4);
                if (r3.enteringChildren && s3) {
                  let { delayChildren: e5 } = s3.transition || {};
                  n3.delay = t1(r3.enteringChildren, t11, e5);
                }
              }
              return { animation: e4, options: n3 };
            }));
          }
          if (d2.size) {
            let e3 = {};
            if ("boolean" != typeof u2.initial) {
              let n3 = (0, i.f)(t11, Array.isArray(u2.initial) ? u2.initial[0] : u2.initial);
              n3 && n3.transition && (e3.transition = n3.transition);
            }
            d2.forEach((i2) => {
              let n3 = t11.getBaseTarget(i2), r3 = t11.getValue(i2);
              r3 && (r3.liveStyle = true), e3[i2] = n3 ?? null;
            }), c2.push({ animation: e3 });
          }
          let y2 = !!c2.length;
          return r2 && (false === u2.initial || u2.initial === u2.animate) && !t11.manuallyAnimateOnMount && (y2 = false), r2 = false, s2 = false, y2 ? e2(c2) : Promise.resolve();
        }
        return { animateChanges: l2, setActive: function(e3, i2) {
          if (n2[e3].isActive === i2) return Promise.resolve();
          t11.variantChildren?.forEach((t12) => t12.animationState?.setActive(e3, i2)), n2[e3].isActive = i2;
          let r3 = l2(e3);
          for (let t12 in n2) n2[t12].protectedKeys = {};
          return r3;
        }, setAnimateFunction: function(i2) {
          e2 = i2(t11);
        }, getState: () => n2, reset: () => {
          n2 = ee(), s2 = true;
        } };
      })(t10));
    }
    updateAnimationControlsSubscription() {
      let { animate: t10 } = this.node.getProps();
      (0, t6.f)(t10) && (this.unmountControls = t10.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: t10 } = this.node.getProps(), { animate: e2 } = this.node.prevProps || {};
      t10 !== e2 && this.updateAnimationControlsSubscription();
    }
    unmount() {
      this.node.animationState.reset(), this.unmountControls?.();
    }
  }
  var en = e;
  let er = 0;
  class es extends en.f {
    constructor() {
      super(...arguments), this.id = er++, this.isExitComplete = false;
    }
    update() {
      if (!this.node.presenceContext) return;
      let { isPresent: t10, onExitComplete: e2 } = this.node.presenceContext, { isPresent: n2 } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || t10 === n2) return;
      if (t10 && false === n2) {
        if (this.isExitComplete) {
          let { initial: t11, custom: e3 } = this.node.getProps();
          if ("string" == typeof t11) {
            let n3 = (0, i.f)(this.node, t11, e3);
            if (n3) {
              let { transition: t12, transitionEnd: e4, ...i2 } = n3;
              for (let t13 in i2) this.node.getValue(t13)?.jump(i2[t13]);
            }
          }
          this.node.animationState.reset(), this.node.animationState.animateChanges();
        } else this.node.animationState.setActive("exit", false);
        this.isExitComplete = false;
        return;
      }
      let r2 = this.node.animationState.setActive("exit", !t10);
      e2 && !t10 && r2.then(() => {
        this.isExitComplete = true, e2(this.id);
      });
    }
    mount() {
      let { register: t10, onExitComplete: e2 } = this.node.presenceContext || {};
      e2 && e2(this.id), t10 && (this.unmount = t10(this.id));
    }
    unmount() {
    }
  }
  t.s(["f", 0, { animation: { Feature: ei }, exit: { Feature: es } }], 630519), t.s(["f", 0, function(t10) {
    return [t10("x"), t10("y")];
  }], 744268), t.s(["f", 0, function(t10, e2, i2, n2 = { passive: true }) {
    return t10.addEventListener(e2, i2, n2), () => t10.removeEventListener(e2, i2);
  }], 867581);
  let eo = { x: false, y: false };
  t.s(["E", 0, function() {
    return eo.x || eo.y;
  }, "x", 0, eo], 450778), t.s(["f", 0, function(t10) {
    if ("x" === t10 || "y" === t10) if (eo[t10]) return null;
    else return eo[t10] = true, () => {
      eo[t10] = false;
    };
    return eo.x || eo.y ? null : (eo.x = eo.y = true, () => {
      eo.x = eo.y = false;
    });
  }], 372156);
  function ea(t10) {
    return t10.max - t10.min;
  }
  function el(t10, e2, i2, n2 = 0.5) {
    t10.origin = n2, t10.originPoint = (0, C.f)(e2.min, e2.max, t10.origin), t10.scale = ea(i2) / ea(e2), t10.translate = (0, C.f)(i2.min, i2.max, t10.origin) - t10.originPoint, (t10.scale >= 0.9999 && t10.scale <= 1.0001 || isNaN(t10.scale)) && (t10.scale = 1), (t10.translate >= -0.01 && t10.translate <= 0.01 || isNaN(t10.translate)) && (t10.translate = 0);
  }
  function eu(t10, e2, i2, n2 = 0) {
    t10.min = (n2 ? (0, C.f)(i2.min, i2.max, n2) : i2.min) + e2.min, t10.max = t10.min + ea(e2);
  }
  function eh(t10, e2, i2, n2 = 0) {
    let r2 = n2 ? (0, C.f)(i2.min, i2.max, n2) : i2.min;
    t10.min = e2.min - r2, t10.max = t10.min + ea(e2);
  }
  t.s(["P", 0, function(t10, e2, i2, n2) {
    el(t10.x, e2.x, i2.x, n2 ? n2.originX : void 0), el(t10.y, e2.y, i2.y, n2 ? n2.originY : void 0);
  }, "M", 0, ea, "Z", 0, function(t10, e2, i2, n2) {
    eu(t10.x, e2.x, i2.x, n2?.x), eu(t10.y, e2.y, i2.y, n2?.y);
  }, "q", 0, function(t10, e2, i2, n2) {
    eh(t10.x, e2.x, i2.x, n2?.x), eh(t10.y, e2.y, i2.y, n2?.y);
  }, "$", 0, function(t10, e2, i2) {
    return Math.abs(t10 - e2) <= i2;
  }], 459701);
}, 119655, 724505, 907771, 47422, 761405, 502272, 290577, 326975, (t) => {
  "use strict";
  var e = t.i(888975), i = t.i(998700), n = t.i(391398), r = t.i(564786), s = t.i(672792), o = t.i(230921), a = t.i(191788), l = t.i(986398), u = t.i(811535), h = t.i(422469);
  let c = false;
  class d extends a.Component {
    componentDidMount() {
      let { visualElement: t2, layoutGroup: e2, switchLayoutGroup: i2, layoutId: n2 } = this.props, { projection: s2 } = t2;
      s2 && (e2.group && e2.group.add(s2), i2 && i2.register && n2 && i2.register(s2), c && s2.root.didUpdate(), s2.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }), s2.setOptions({ ...s2.options, layoutDependency: this.props.layoutDependency, onExitComplete: () => this.safeToRemove() })), r.f.hasEverUpdated = true;
    }
    getSnapshotBeforeUpdate(t2) {
      let { layoutDependency: e2, visualElement: i2, drag: n2, isPresent: r2 } = this.props, { projection: o2 } = i2;
      return o2 && (o2.isPresent = r2, t2.layoutDependency !== e2 && o2.setOptions({ ...o2.options, layoutDependency: e2 }), c = true, n2 || t2.layoutDependency !== e2 || void 0 === e2 || t2.isPresent !== r2 ? o2.willUpdate() : this.safeToRemove(), t2.isPresent !== r2 && (r2 ? o2.promote() : o2.relegate() || s.y.postRender(() => {
        let t3 = o2.getStack();
        t3 && t3.members.length || this.safeToRemove();
      }))), null;
    }
    componentDidUpdate() {
      let { visualElement: t2, layoutAnchor: e2 } = this.props, { projection: i2 } = t2;
      i2 && (i2.options.layoutAnchor = e2, i2.root.didUpdate(), o.f.postRender(() => {
        !i2.currentAnimation && i2.isLead() && this.safeToRemove();
      }));
    }
    componentWillUnmount() {
      let { visualElement: t2, layoutGroup: e2, switchLayoutGroup: i2 } = this.props, { projection: n2 } = t2;
      c = true, n2 && (n2.scheduleCheckAfterUnmount(), e2 && e2.group && e2.group.remove(n2), i2 && i2.deregister && i2.deregister(n2));
    }
    safeToRemove() {
      let { safeToRemove: t2 } = this.props;
      t2 && t2();
    }
    render() {
      return null;
    }
  }
  function f(t2) {
    let [e2, i2] = (0, l.X)(), r2 = (0, a.useContext)(u.f);
    return (0, n.jsx)(d, { ...t2, layoutGroup: r2, switchLayoutGroup: (0, a.useContext)(h.f), isPresent: e2, safeToRemove: i2 });
  }
  t.s(["f", 0, f], 724505);
  var p = t.i(551538), m = t.i(769950), v = t.i(45595), y = t.i(663078), g = t.i(244735), w = t.i(20086);
  function b(t2, e2, i2) {
    let n2 = (0, w.f)(t2) ? t2 : (0, g.o)(t2);
    return n2.start((0, y.f)("", n2, e2, i2)), n2.animation;
  }
  t.s(["f", 0, b], 907771);
  var x = t.i(528194), T = t.i(524772), S = t.i(233254), P = t.i(962733), k = t.i(269881), A = t.i(152539);
  t.i(955189);
  var E = t.i(837577);
  function M(t2) {
    return (0, E.f)(t2) && "svg" === t2.tagName;
  }
  t.s(["f", 0, M], 47422);
  var C = t.i(714517), V = t.i(4065), j = t.i(106069), R = t.i(122551), D = t.i(164393);
  let L = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"], B = L.length, I = (t2) => "string" == typeof t2 ? parseFloat(t2) : t2, O = (t2) => "number" == typeof t2 || j.L.test(t2);
  function F(t2, e2) {
    return void 0 !== t2[e2] ? t2[e2] : t2.borderRadius;
  }
  let N = U(0, 0.5, D.o), $ = U(0.5, 0.95, v.f);
  function U(t2, e2, i2) {
    return (n2) => n2 < t2 ? 0 : n2 > e2 ? 1 : i2((0, R.f)(t2, e2, n2));
  }
  function _(t2, e2) {
    t2.min = e2.min, t2.max = e2.max;
  }
  function z(t2, e2) {
    _(t2.x, e2.x), _(t2.y, e2.y);
  }
  function W(t2, e2) {
    t2.translate = e2.translate, t2.scale = e2.scale, t2.originPoint = e2.originPoint, t2.origin = e2.origin;
  }
  var q = t.i(905220), Y = t.i(459701);
  function H(t2, e2, i2, n2, r2) {
    return t2 -= e2, t2 = (0, q._)(t2, 1 / i2, n2), void 0 !== r2 && (t2 = (0, q._)(t2, 1 / r2, n2)), t2;
  }
  function X(t2, e2, [i2, n2, r2], s2, o2) {
    !(function(t3, e3 = 0, i3 = 1, n3 = 0.5, r3, s3 = t3, o3 = t3) {
      if (j.U.test(e3) && (e3 = parseFloat(e3), e3 = (0, C.f)(o3.min, o3.max, e3 / 100) - o3.min), "number" != typeof e3) return;
      let a2 = (0, C.f)(s3.min, s3.max, n3);
      t3 === s3 && (a2 -= e3), t3.min = H(t3.min, e3, i3, a2, r3), t3.max = H(t3.max, e3, i3, a2, r3);
    })(t2, e2[i2], e2[n2], e2[r2], e2.scale, s2, o2);
  }
  let Z = ["x", "scaleX", "originX"], G = ["y", "scaleY", "originY"];
  function K(t2, e2, i2, n2) {
    X(t2.x, e2, Z, i2 ? i2.x : void 0, n2 ? n2.x : void 0), X(t2.y, e2, G, i2 ? i2.y : void 0, n2 ? n2.y : void 0);
  }
  var J = t.i(380789);
  function Q(t2) {
    return 0 === t2.translate && 1 === t2.scale;
  }
  function tt(t2) {
    return Q(t2.x) && Q(t2.y);
  }
  function te(t2, e2) {
    return t2.min === e2.min && t2.max === e2.max;
  }
  function ti(t2, e2) {
    return Math.round(t2.min) === Math.round(e2.min) && Math.round(t2.max) === Math.round(e2.max);
  }
  function tn(t2, e2) {
    return ti(t2.x, e2.x) && ti(t2.y, e2.y);
  }
  function tr(t2) {
    return (0, Y.M)(t2.x) / (0, Y.M)(t2.y);
  }
  function ts(t2, e2) {
    return t2.translate === e2.translate && t2.scale === e2.scale && t2.originPoint === e2.originPoint;
  }
  var to = t.i(850710);
  class ta {
    constructor() {
      this.members = [];
    }
    add(t2) {
      (0, to.I)(this.members, t2);
      for (let e2 = this.members.length - 1; e2 >= 0; e2--) {
        let i2 = this.members[e2];
        if (i2 === t2 || i2 === this.lead || i2 === this.prevLead) continue;
        let n2 = i2.instance;
        n2 && false !== n2.isConnected || i2.snapshot || ((0, to.i)(this.members, i2), i2.unmount());
      }
      t2.scheduleRender();
    }
    remove(t2) {
      if ((0, to.i)(this.members, t2), t2 === this.prevLead && (this.prevLead = void 0), t2 === this.lead) {
        let t3 = this.members[this.members.length - 1];
        t3 && this.promote(t3);
      }
    }
    relegate(t2) {
      for (let e2 = this.members.indexOf(t2) - 1; e2 >= 0; e2--) {
        let t3 = this.members[e2];
        if (false !== t3.isPresent && t3.instance?.isConnected !== false) return this.promote(t3), true;
      }
      return false;
    }
    promote(t2, e2) {
      let i2 = this.lead;
      if (t2 !== i2 && (this.prevLead = i2, this.lead = t2, t2.show(), i2)) {
        i2.updateSnapshot(), t2.scheduleRender();
        let { layoutDependency: n2 } = i2.options, { layoutDependency: r2 } = t2.options;
        (void 0 === n2 || n2 !== r2) && (t2.resumeFrom = i2, e2 && (i2.preserveOpacity = true), i2.snapshot && (t2.snapshot = i2.snapshot, t2.snapshot.latestValues = i2.animationValues || i2.latestValues), t2.root?.isUpdating && (t2.isLayoutDirty = true)), false === t2.options.crossfade && i2.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((t2) => {
        t2.options.onExitComplete?.(), t2.resumingFrom?.options.onExitComplete?.();
      });
    }
    scheduleRender() {
      this.members.forEach((t2) => t2.instance && t2.scheduleRender(false));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  }
  var tl = t.i(744268);
  let tu = (t2, e2) => t2.depth - e2.depth;
  class th {
    constructor() {
      this.children = [], this.isDirty = false;
    }
    add(t2) {
      (0, to.I)(this.children, t2), this.isDirty = true;
    }
    remove(t2) {
      (0, to.i)(this.children, t2), this.isDirty = true;
    }
    forEach(t2) {
      this.isDirty && this.children.sort(tu), this.isDirty = false, this.children.forEach(t2);
    }
  }
  var tc = t.i(628403);
  let td = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 }, tf = ["", "X", "Y", "Z"], tp = 0;
  function tm(t2, e2, i2, n2) {
    let { latestValues: r2 } = e2;
    r2[t2] && (i2[t2] = r2[t2], e2.setStaticValue(t2, 0), n2 && (n2[t2] = 0));
  }
  function tv({ attachResizeListener: t2, defaultParent: e2, measureScroll: i2, checkIsScrollRoot: n2, resetTransform: a2 }) {
    return class {
      constructor(t3 = {}, i3 = e2?.()) {
        this.id = tp++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = false, this.isAnimationBlocked = false, this.isLayoutDirty = false, this.isProjectionDirty = false, this.isSharedProjectionDirty = false, this.isTransformDirty = false, this.updateManuallyBlocked = false, this.updateBlockedByResize = false, this.isUpdating = false, this.isSVG = false, this.needsReset = false, this.shouldResetTransform = false, this.hasCheckedOptimisedAppear = false, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = false, this.layoutVersion = 0, this.updateScheduled = false, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = false, this.checkUpdateFailed = () => {
          this.isUpdating && (this.isUpdating = false, this.clearAllSnapshots());
        }, this.updateProjection = () => {
          this.projectionUpdateScheduled = false, A.f.value && (td.nodes = td.calculatedTargetDeltas = td.calculatedProjections = 0), this.nodes.forEach(tw), this.nodes.forEach(tM), this.nodes.forEach(tC), this.nodes.forEach(tb), A.f.addProjectionMetrics && A.f.addProjectionMetrics(td);
        }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = false, this.isVisible = true, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = t3, this.root = i3 ? i3.root || i3 : this, this.path = i3 ? [...i3.path, i3] : [], this.parent = i3, this.depth = i3 ? i3.depth + 1 : 0;
        for (let t4 = 0; t4 < this.path.length; t4++) this.path[t4].shouldResetTransform = true;
        this.root === this && (this.nodes = new th());
      }
      addEventListener(t3, e3) {
        return this.eventHandlers.has(t3) || this.eventHandlers.set(t3, new p.f()), this.eventHandlers.get(t3).add(e3);
      }
      notifyListeners(t3, ...e3) {
        let i3 = this.eventHandlers.get(t3);
        i3 && i3.notify(...e3);
      }
      hasListeners(t3) {
        return this.eventHandlers.has(t3);
      }
      mount(e3) {
        if (this.instance) return;
        this.isSVG = (0, E.f)(e3) && !M(e3), this.instance = e3;
        let { layoutId: i3, layout: n3, visualElement: o2 } = this.options;
        if (o2 && !o2.current && o2.mount(e3), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (n3 || i3) && (this.isLayoutDirty = true), t2) {
          let i4, n4 = 0, o3 = () => this.root.updateBlockedByResize = false;
          s.y.read(() => {
            n4 = window.innerWidth;
          }), t2(e3, () => {
            let t3 = window.innerWidth;
            if (t3 !== n4) {
              let e4, a3;
              n4 = t3, this.root.updateBlockedByResize = true, i4 && i4(), e4 = S.f.now(), a3 = ({ timestamp: t4 }) => {
                let i5 = t4 - e4;
                i5 >= 250 && ((0, s.Y)(a3), o3());
              }, s.y.setup(a3, true), i4 = () => (0, s.Y)(a3), r.f.hasAnimatedSinceResize && (r.f.hasAnimatedSinceResize = false, this.nodes.forEach(tE));
            }
          });
        }
        i3 && this.root.registerSharedNode(i3, this), false !== this.options.animate && o2 && (i3 || n3) && this.addEventListener("didUpdate", ({ delta: t3, hasLayoutChanged: e4, hasRelativeLayoutChanged: i4, layout: n4 }) => {
          if (this.isTreeAnimationBlocked()) {
            this.target = void 0, this.relativeTarget = void 0;
            return;
          }
          let r2 = this.options.transition || o2.getDefaultTransition() || tB, { onLayoutAnimationStart: s2, onLayoutAnimationComplete: a3 } = o2.getProps(), l2 = !this.targetLayout || !tn(this.targetLayout, n4), u2 = !e4 && i4;
          if (this.options.layoutRoot || this.resumeFrom || u2 || e4 && (l2 || !this.currentAnimation)) {
            this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
            let e5 = { ...(0, T.f)(r2, "layout"), onPlay: s2, onComplete: a3 };
            (o2.shouldReduceMotion || this.options.layoutRoot) && (e5.delay = 0, e5.type = false), this.startAnimation(e5), this.setAnimationOrigin(t3, u2);
          } else e4 || tE(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
          this.targetLayout = n4;
        });
      }
      unmount() {
        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
        let t3 = this.getStack();
        t3 && t3.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), (0, s.Y)(this.updateProjection);
      }
      blockUpdate() {
        this.updateManuallyBlocked = true;
      }
      unblockUpdate() {
        this.updateManuallyBlocked = false;
      }
      isUpdateBlocked() {
        return this.updateManuallyBlocked || this.updateBlockedByResize;
      }
      isTreeAnimationBlocked() {
        return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
      }
      startUpdate() {
        !this.isUpdateBlocked() && (this.isUpdating = true, this.nodes && this.nodes.forEach(tV), this.animationId++);
      }
      getTransformTemplate() {
        let { visualElement: t3 } = this.options;
        return t3 && t3.getProps().transformTemplate;
      }
      willUpdate(t3 = true) {
        if (this.root.hasTreeAnimated = true, this.root.isUpdateBlocked()) {
          this.options.onExitComplete && this.options.onExitComplete();
          return;
        }
        if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && (function t4(e4) {
          if (e4.hasCheckedOptimisedAppear = true, e4.root === e4) return;
          let { visualElement: i4 } = e4.options;
          if (!i4) return;
          let n4 = (0, x.f)(i4);
          if (window.MotionHasOptimisedAnimation(n4, "transform")) {
            let { layout: t5, layoutId: i5 } = e4.options;
            window.MotionCancelOptimisedAnimation(n4, "transform", s.y, !(t5 || i5));
          }
          let { parent: r2 } = e4;
          r2 && !r2.hasCheckedOptimisedAppear && t4(r2);
        })(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
        this.isLayoutDirty = true;
        for (let t4 = 0; t4 < this.path.length; t4++) {
          let e4 = this.path[t4];
          e4.shouldResetTransform = true, ("string" == typeof e4.latestValues.x || "string" == typeof e4.latestValues.y) && (e4.isLayoutDirty = true), e4.updateScroll("snapshot"), e4.options.layoutRoot && e4.willUpdate(false);
        }
        let { layoutId: e3, layout: i3 } = this.options;
        if (void 0 === e3 && !i3) return;
        let n3 = this.getTransformTemplate();
        this.prevTransformTemplateValue = n3 ? n3(this.latestValues, "") : void 0, this.updateSnapshot(), t3 && this.notifyListeners("willUpdate");
      }
      update() {
        if (this.updateScheduled = false, this.isUpdateBlocked()) {
          let t4 = this.updateBlockedByResize;
          this.unblockUpdate(), this.updateBlockedByResize = false, this.clearAllSnapshots(), t4 && this.nodes.forEach(tS), this.nodes.forEach(tT);
          return;
        }
        if (this.animationId <= this.animationCommitId) return void this.nodes.forEach(tP);
        this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = false, this.nodes.forEach(tk), this.nodes.forEach(tA), this.nodes.forEach(ty), this.nodes.forEach(tg)) : this.nodes.forEach(tP), this.clearAllSnapshots();
        let t3 = S.f.now();
        s.I.delta = (0, m.f)(0, 1e3 / 60, t3 - s.I.timestamp), s.I.timestamp = t3, s.I.isProcessing = true, s.q.update.process(s.I), s.q.preRender.process(s.I), s.q.render.process(s.I), s.I.isProcessing = false;
      }
      didUpdate() {
        this.updateScheduled || (this.updateScheduled = true, o.f.read(this.scheduleUpdate));
      }
      clearAllSnapshots() {
        this.nodes.forEach(tx), this.sharedNodes.forEach(tj);
      }
      scheduleUpdateProjection() {
        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = true, s.y.preRender(this.updateProjection, false, true));
      }
      scheduleCheckAfterUnmount() {
        s.y.postRender(() => {
          this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
        });
      }
      updateSnapshot() {
        !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || (0, Y.M)(this.snapshot.measuredBox.x) || (0, Y.M)(this.snapshot.measuredBox.y) || (this.snapshot = void 0));
      }
      updateLayout() {
        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
        if (this.resumeFrom && !this.resumeFrom.instance) for (let t4 = 0; t4 < this.path.length; t4++) this.path[t4].updateScroll();
        let t3 = this.layout;
        this.layout = this.measure(false), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = (0, J.J)()), this.isLayoutDirty = false, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
        let { visualElement: e3 } = this.options;
        e3 && e3.notify("LayoutMeasure", this.layout.layoutBox, t3 ? t3.layoutBox : void 0);
      }
      updateScroll(t3 = "measure") {
        let e3 = !!(this.options.layoutScroll && this.instance);
        if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t3 && (e3 = false), e3 && this.instance) {
          let e4 = n2(this.instance);
          this.scroll = { animationId: this.root.animationId, phase: t3, isRoot: e4, offset: i2(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : e4 };
        }
      }
      resetTransform() {
        if (!a2) return;
        let t3 = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, e3 = this.projectionDelta && !tt(this.projectionDelta), i3 = this.getTransformTemplate(), n3 = i3 ? i3(this.latestValues, "") : void 0, r2 = n3 !== this.prevTransformTemplateValue;
        t3 && this.instance && (e3 || (0, tc.u)(this.latestValues) || r2) && (a2(this.instance, n3), this.shouldResetTransform = false, this.scheduleRender());
      }
      measure(t3 = true) {
        var e3;
        let i3 = this.measurePageBox(), n3 = this.removeElementScroll(i3);
        return t3 && (n3 = this.removeTransform(n3)), tF((e3 = n3).x), tF(e3.y), { animationId: this.root.animationId, measuredBox: i3, layoutBox: n3, latestValues: {}, source: this.id };
      }
      measurePageBox() {
        let { visualElement: t3 } = this.options;
        if (!t3) return (0, J.J)();
        let e3 = t3.measureViewportBox();
        if (!(this.scroll?.wasRoot || this.path.some(t$))) {
          let { scroll: t4 } = this.root;
          t4 && ((0, q.i)(e3.x, t4.offset.x), (0, q.i)(e3.y, t4.offset.y));
        }
        return e3;
      }
      removeElementScroll(t3) {
        let e3 = (0, J.J)();
        if (z(e3, t3), this.scroll?.wasRoot) return e3;
        for (let i3 = 0; i3 < this.path.length; i3++) {
          let n3 = this.path[i3], { scroll: r2, options: s2 } = n3;
          n3 !== this.root && r2 && s2.layoutScroll && (r2.wasRoot && z(e3, t3), (0, q.i)(e3.x, r2.offset.x), (0, q.i)(e3.y, r2.offset.y));
        }
        return e3;
      }
      applyTransform(t3, e3 = false, i3) {
        let n3 = i3 || (0, J.J)();
        z(n3, t3);
        for (let t4 = 0; t4 < this.path.length; t4++) {
          let i4 = this.path[t4];
          !e3 && i4.options.layoutScroll && i4.scroll && i4 !== i4.root && ((0, q.i)(n3.x, -i4.scroll.offset.x), (0, q.i)(n3.y, -i4.scroll.offset.y)), (0, tc.u)(i4.latestValues) && (0, q.k)(n3, i4.latestValues, i4.layout?.layoutBox);
        }
        return (0, tc.u)(this.latestValues) && (0, q.k)(n3, this.latestValues, this.layout?.layoutBox), n3;
      }
      removeTransform(t3) {
        let e3 = (0, J.J)();
        z(e3, t3);
        for (let t4 = 0; t4 < this.path.length; t4++) {
          let i3, n3 = this.path[t4];
          (0, tc.u)(n3.latestValues) && (n3.instance && ((0, tc.N)(n3.latestValues) && n3.updateSnapshot(), z(i3 = (0, J.J)(), n3.measurePageBox())), K(e3, n3.latestValues, n3.snapshot?.layoutBox, i3));
        }
        return (0, tc.u)(this.latestValues) && K(e3, this.latestValues), e3;
      }
      setTargetDelta(t3) {
        this.targetDelta = t3, this.root.scheduleUpdateProjection(), this.isProjectionDirty = true;
      }
      setOptions(t3) {
        this.options = { ...this.options, ...t3, crossfade: void 0 === t3.crossfade || t3.crossfade };
      }
      clearMeasurements() {
        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = false;
      }
      forceRelativeParentToResolveTarget() {
        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== s.I.timestamp && this.relativeParent.resolveTargetDelta(true);
      }
      resolveTargetDelta(t3 = false) {
        let e3 = this.getLead();
        this.isProjectionDirty || (this.isProjectionDirty = e3.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = e3.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = e3.isSharedProjectionDirty);
        let i3 = !!this.resumingFrom || this !== e3;
        if (!(t3 || i3 && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
        let { layout: n3, layoutId: r2 } = this.options;
        if (!this.layout || !(n3 || r2)) return;
        this.resolvedRelativeTargetAt = s.I.timestamp;
        let o2 = this.getClosestProjectingParent();
        o2 && this.linkedParentVersion !== o2.layoutVersion && !o2.options.layoutRoot && this.removeRelativeTarget(), this.targetDelta || this.relativeTarget || (false !== this.options.layoutAnchor && o2 && o2.layout ? this.createRelativeTarget(o2, this.layout.layoutBox, o2.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = (0, J.J)(), this.targetWithTransforms = (0, J.J)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), (0, Y.Z)(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, false, this.target) : z(this.target, this.layout.layoutBox), (0, q.z)(this.target, this.targetDelta)) : z(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = false, false !== this.options.layoutAnchor && o2 && !!o2.resumingFrom == !!this.resumingFrom && !o2.options.layoutScroll && o2.target && 1 !== this.animationProgress ? this.createRelativeTarget(o2, this.target, o2.target) : this.relativeParent = this.relativeTarget = void 0), A.f.value && td.calculatedTargetDeltas++);
      }
      getClosestProjectingParent() {
        if (!(!this.parent || (0, tc.N)(this.parent.latestValues) || (0, tc.k)(this.parent.latestValues))) if (this.parent.isProjecting()) return this.parent;
        else return this.parent.getClosestProjectingParent();
      }
      isProjecting() {
        return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
      }
      createRelativeTarget(t3, e3, i3) {
        this.relativeParent = t3, this.linkedParentVersion = t3.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, J.J)(), this.relativeTargetOrigin = (0, J.J)(), (0, Y.q)(this.relativeTargetOrigin, e3, i3, this.options.layoutAnchor || void 0), z(this.relativeTarget, this.relativeTargetOrigin);
      }
      removeRelativeTarget() {
        this.relativeParent = this.relativeTarget = void 0;
      }
      calcProjection() {
        let t3 = this.getLead(), e3 = !!this.resumingFrom || this !== t3, i3 = true;
        if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (i3 = false), e3 && (this.isSharedProjectionDirty || this.isTransformDirty) && (i3 = false), this.resolvedRelativeTargetAt === s.I.timestamp && (i3 = false), i3) return;
        let { layout: n3, layoutId: r2 } = this.options;
        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(n3 || r2)) return;
        z(this.layoutCorrected, this.layout.layoutBox);
        let o2 = this.treeScale.x, a3 = this.treeScale.y;
        (0, q.w)(this.layoutCorrected, this.treeScale, this.path, e3), t3.layout && !t3.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (t3.target = t3.layout.layoutBox, t3.targetWithTransforms = (0, J.J)());
        let { target: l2 } = t3;
        if (!l2) {
          this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
          return;
        }
        this.projectionDelta && this.prevProjectionDelta ? (W(this.prevProjectionDelta.x, this.projectionDelta.x), W(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), (0, Y.P)(this.projectionDelta, this.layoutCorrected, l2, this.latestValues), this.treeScale.x === o2 && this.treeScale.y === a3 && ts(this.projectionDelta.x, this.prevProjectionDelta.x) && ts(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = true, this.scheduleRender(), this.notifyListeners("projectionUpdate", l2)), A.f.value && td.calculatedProjections++;
      }
      hide() {
        this.isVisible = false;
      }
      show() {
        this.isVisible = true;
      }
      scheduleRender(t3 = true) {
        if (this.options.visualElement?.scheduleRender(), t3) {
          let t4 = this.getStack();
          t4 && t4.scheduleRender();
        }
        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
      }
      createProjectionDeltas() {
        this.prevProjectionDelta = (0, J.$)(), this.projectionDelta = (0, J.$)(), this.projectionDeltaWithTransform = (0, J.$)();
      }
      setAnimationOrigin(t3, e3 = false) {
        let i3, n3 = this.snapshot, r2 = n3 ? n3.latestValues : {}, s2 = { ...this.latestValues }, o2 = (0, J.$)();
        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e3;
        let a3 = (0, J.J)(), l2 = (n3 ? n3.source : void 0) !== (this.layout ? this.layout.source : void 0), u2 = this.getStack(), h2 = !u2 || u2.members.length <= 1, c2 = !!(l2 && !h2 && true === this.options.crossfade && !this.path.some(tL));
        this.animationProgress = 0, this.mixTargetDelta = (e4) => {
          let n4 = e4 / 1e3;
          if (tR(o2.x, t3.x, n4), tR(o2.y, t3.y, n4), this.setTargetDelta(o2), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
            var u3, d2, f2, p2, m2, v2;
            (0, Y.q)(a3, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), f2 = this.relativeTarget, p2 = this.relativeTargetOrigin, m2 = a3, v2 = n4, tD(f2.x, p2.x, m2.x, v2), tD(f2.y, p2.y, m2.y, v2), i3 && (u3 = this.relativeTarget, d2 = i3, te(u3.x, d2.x) && te(u3.y, d2.y)) && (this.isProjectionDirty = false), i3 || (i3 = (0, J.J)()), z(i3, this.relativeTarget);
          }
          l2 && (this.animationValues = s2, (function(t4, e5, i4, n5, r3, s3) {
            r3 ? (t4.opacity = (0, C.f)(0, i4.opacity ?? 1, N(n5)), t4.opacityExit = (0, C.f)(e5.opacity ?? 1, 0, $(n5))) : s3 && (t4.opacity = (0, C.f)(e5.opacity ?? 1, i4.opacity ?? 1, n5));
            for (let r4 = 0; r4 < B; r4++) {
              let s4 = L[r4], o3 = F(e5, s4), a4 = F(i4, s4);
              (void 0 !== o3 || void 0 !== a4) && (o3 || (o3 = 0), a4 || (a4 = 0), 0 === o3 || 0 === a4 || O(o3) === O(a4) ? (t4[s4] = Math.max((0, C.f)(I(o3), I(a4), n5), 0), (j.U.test(a4) || j.U.test(o3)) && (t4[s4] += "%")) : t4[s4] = a4);
            }
            (e5.rotate || i4.rotate) && (t4.rotate = (0, C.f)(e5.rotate || 0, i4.rotate || 0, n5));
          })(s2, r2, this.latestValues, n4, c2, h2)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n4;
        }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot);
      }
      startAnimation(t3) {
        this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && ((0, s.Y)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = s.y.update(() => {
          r.f.hasAnimatedSinceResize = true, k.f.layout++, this.motionValue || (this.motionValue = (0, g.o)(0)), this.motionValue.jump(0, false), this.currentAnimation = b(this.motionValue, [0, 1e3], { ...t3, velocity: 0, isSync: true, onUpdate: (e3) => {
            this.mixTargetDelta(e3), t3.onUpdate && t3.onUpdate(e3);
          }, onStop: () => {
            k.f.layout--;
          }, onComplete: () => {
            k.f.layout--, t3.onComplete && t3.onComplete(), this.completeAnimation();
          } }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
        });
      }
      completeAnimation() {
        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
        let t3 = this.getStack();
        t3 && t3.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
      }
      finishAnimation() {
        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation();
      }
      applyTransformsToTarget() {
        let t3 = this.getLead(), { targetWithTransforms: e3, target: i3, layout: n3, latestValues: r2 } = t3;
        if (e3 && i3 && n3) {
          if (this !== t3 && this.layout && n3 && tN(this.options.animationType, this.layout.layoutBox, n3.layoutBox)) {
            i3 = this.target || (0, J.J)();
            let e4 = (0, Y.M)(this.layout.layoutBox.x);
            i3.x.min = t3.target.x.min, i3.x.max = i3.x.min + e4;
            let n4 = (0, Y.M)(this.layout.layoutBox.y);
            i3.y.min = t3.target.y.min, i3.y.max = i3.y.min + n4;
          }
          z(e3, i3), (0, q.k)(e3, r2), (0, Y.P)(this.projectionDeltaWithTransform, this.layoutCorrected, e3, r2);
        }
      }
      registerSharedNode(t3, e3) {
        this.sharedNodes.has(t3) || this.sharedNodes.set(t3, new ta()), this.sharedNodes.get(t3).add(e3);
        let i3 = e3.options.initialPromotionConfig;
        e3.promote({ transition: i3 ? i3.transition : void 0, preserveFollowOpacity: i3 && i3.shouldPreserveFollowOpacity ? i3.shouldPreserveFollowOpacity(e3) : void 0 });
      }
      isLead() {
        let t3 = this.getStack();
        return !t3 || t3.lead === this;
      }
      getLead() {
        let { layoutId: t3 } = this.options;
        return t3 && this.getStack()?.lead || this;
      }
      getPrevLead() {
        let { layoutId: t3 } = this.options;
        return t3 ? this.getStack()?.prevLead : void 0;
      }
      getStack() {
        let { layoutId: t3 } = this.options;
        if (t3) return this.root.sharedNodes.get(t3);
      }
      promote({ needsReset: t3, transition: e3, preserveFollowOpacity: i3 } = {}) {
        let n3 = this.getStack();
        n3 && n3.promote(this, i3), t3 && (this.projectionDelta = void 0, this.needsReset = true), e3 && this.setOptions({ transition: e3 });
      }
      relegate() {
        let t3 = this.getStack();
        return !!t3 && t3.relegate(this);
      }
      resetSkewAndRotation() {
        let { visualElement: t3 } = this.options;
        if (!t3) return;
        let e3 = false, { latestValues: i3 } = t3;
        if ((i3.z || i3.rotate || i3.rotateX || i3.rotateY || i3.rotateZ || i3.skewX || i3.skewY) && (e3 = true), !e3) return;
        let n3 = {};
        i3.z && tm("z", t3, n3, this.animationValues);
        for (let e4 = 0; e4 < tf.length; e4++) tm(`rotate${tf[e4]}`, t3, n3, this.animationValues), tm(`skew${tf[e4]}`, t3, n3, this.animationValues);
        for (let e4 in t3.render(), n3) t3.setStaticValue(e4, n3[e4]), this.animationValues && (this.animationValues[e4] = n3[e4]);
        t3.scheduleRender();
      }
      applyProjectionStyles(t3, e3) {
        if (!this.instance || this.isSVG) return;
        if (!this.isVisible) {
          t3.visibility = "hidden";
          return;
        }
        let i3 = this.getTransformTemplate();
        if (this.needsReset) {
          this.needsReset = false, t3.visibility = "", t3.opacity = "", t3.pointerEvents = (0, V.f)(e3?.pointerEvents) || "", t3.transform = i3 ? i3(this.latestValues, "") : "none";
          return;
        }
        let n3 = this.getLead();
        if (!this.projectionDelta || !this.layout || !n3.target) {
          this.options.layoutId && (t3.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, t3.pointerEvents = (0, V.f)(e3?.pointerEvents) || ""), this.hasProjected && !(0, tc.u)(this.latestValues) && (t3.transform = i3 ? i3({}, "") : "none", this.hasProjected = false);
          return;
        }
        t3.visibility = "";
        let r2 = n3.animationValues || n3.latestValues;
        this.applyTransformsToTarget();
        let s2 = (function(t4, e4, i4) {
          let n4 = "", r3 = t4.x.translate / e4.x, s3 = t4.y.translate / e4.y, o3 = i4?.z || 0;
          if ((r3 || s3 || o3) && (n4 = `translate3d(${r3}px, ${s3}px, ${o3}px) `), (1 !== e4.x || 1 !== e4.y) && (n4 += `scale(${1 / e4.x}, ${1 / e4.y}) `), i4) {
            let { transformPerspective: t5, rotate: e5, rotateX: r4, rotateY: s4, skewX: o4, skewY: a5 } = i4;
            t5 && (n4 = `perspective(${t5}px) ${n4}`), e5 && (n4 += `rotate(${e5}deg) `), r4 && (n4 += `rotateX(${r4}deg) `), s4 && (n4 += `rotateY(${s4}deg) `), o4 && (n4 += `skewX(${o4}deg) `), a5 && (n4 += `skewY(${a5}deg) `);
          }
          let a4 = t4.x.scale * e4.x, l2 = t4.y.scale * e4.y;
          return (1 !== a4 || 1 !== l2) && (n4 += `scale(${a4}, ${l2})`), n4 || "none";
        })(this.projectionDeltaWithTransform, this.treeScale, r2);
        i3 && (s2 = i3(r2, s2)), t3.transform = s2;
        let { x: o2, y: a3 } = this.projectionDelta;
        for (let e4 in t3.transformOrigin = `${100 * o2.origin}% ${100 * a3.origin}% 0`, n3.animationValues ? t3.opacity = n3 === this ? r2.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : r2.opacityExit : t3.opacity = n3 === this ? void 0 !== r2.opacity ? r2.opacity : "" : void 0 !== r2.opacityExit ? r2.opacityExit : 0, P.f) {
          if (void 0 === r2[e4]) continue;
          let { correct: i4, applyTo: o3, isCSSVariable: a4 } = P.f[e4], l2 = "none" === s2 ? r2[e4] : i4(r2[e4], n3);
          if (o3) {
            let e5 = o3.length;
            for (let i5 = 0; i5 < e5; i5++) t3[o3[i5]] = l2;
          } else a4 ? this.options.visualElement.renderState.vars[e4] = l2 : t3[e4] = l2;
        }
        this.options.layoutId && (t3.pointerEvents = n3 === this ? (0, V.f)(e3?.pointerEvents) || "" : "none");
      }
      clearSnapshot() {
        this.resumeFrom = this.snapshot = void 0;
      }
      resetTree() {
        this.root.nodes.forEach((t3) => t3.currentAnimation?.stop()), this.root.nodes.forEach(tT), this.root.sharedNodes.clear();
      }
    };
  }
  function ty(t2) {
    t2.updateLayout();
  }
  function tg(t2) {
    let e2 = t2.resumeFrom?.snapshot || t2.snapshot;
    if (t2.isLead() && t2.layout && e2 && t2.hasListeners("didUpdate")) {
      let { layoutBox: i2, measuredBox: n2 } = t2.layout, { animationType: r2 } = t2.options, s2 = e2.source !== t2.layout.source;
      if ("size" === r2) (0, tl.f)((t3) => {
        let n3 = s2 ? e2.measuredBox[t3] : e2.layoutBox[t3], r3 = (0, Y.M)(n3);
        n3.min = i2[t3].min, n3.max = n3.min + r3;
      });
      else if ("x" === r2 || "y" === r2) {
        let t3 = "x" === r2 ? "y" : "x";
        _(s2 ? e2.measuredBox[t3] : e2.layoutBox[t3], i2[t3]);
      } else tN(r2, e2.layoutBox, i2) && (0, tl.f)((n3) => {
        let r3 = s2 ? e2.measuredBox[n3] : e2.layoutBox[n3], o3 = (0, Y.M)(i2[n3]);
        r3.max = r3.min + o3, t2.relativeTarget && !t2.currentAnimation && (t2.isProjectionDirty = true, t2.relativeTarget[n3].max = t2.relativeTarget[n3].min + o3);
      });
      let o2 = (0, J.$)();
      (0, Y.P)(o2, i2, e2.layoutBox);
      let a2 = (0, J.$)();
      s2 ? (0, Y.P)(a2, t2.applyTransform(n2, true), e2.measuredBox) : (0, Y.P)(a2, i2, e2.layoutBox);
      let l2 = !tt(o2), u2 = false;
      if (!t2.resumeFrom) {
        let n3 = t2.getClosestProjectingParent();
        if (n3 && !n3.resumeFrom) {
          let { snapshot: r3, layout: s3 } = n3;
          if (r3 && s3) {
            let o3 = t2.options.layoutAnchor || void 0, a3 = (0, J.J)();
            (0, Y.q)(a3, e2.layoutBox, r3.layoutBox, o3);
            let l3 = (0, J.J)();
            (0, Y.q)(l3, i2, s3.layoutBox, o3), tn(a3, l3) || (u2 = true), n3.options.layoutRoot && (t2.relativeTarget = l3, t2.relativeTargetOrigin = a3, t2.relativeParent = n3);
          }
        }
      }
      t2.notifyListeners("didUpdate", { layout: i2, snapshot: e2, delta: a2, layoutDelta: o2, hasLayoutChanged: l2, hasRelativeLayoutChanged: u2 });
    } else if (t2.isLead()) {
      let { onExitComplete: e3 } = t2.options;
      e3 && e3();
    }
    t2.options.transition = void 0;
  }
  function tw(t2) {
    A.f.value && td.nodes++, t2.parent && (t2.isProjecting() || (t2.isProjectionDirty = t2.parent.isProjectionDirty), t2.isSharedProjectionDirty || (t2.isSharedProjectionDirty = !!(t2.isProjectionDirty || t2.parent.isProjectionDirty || t2.parent.isSharedProjectionDirty)), t2.isTransformDirty || (t2.isTransformDirty = t2.parent.isTransformDirty));
  }
  function tb(t2) {
    t2.isProjectionDirty = t2.isSharedProjectionDirty = t2.isTransformDirty = false;
  }
  function tx(t2) {
    t2.clearSnapshot();
  }
  function tT(t2) {
    t2.clearMeasurements();
  }
  function tS(t2) {
    t2.isLayoutDirty = true, t2.updateLayout();
  }
  function tP(t2) {
    t2.isLayoutDirty = false;
  }
  function tk(t2) {
    t2.isAnimationBlocked && t2.layout && !t2.isLayoutDirty && (t2.snapshot = t2.layout, t2.isLayoutDirty = true);
  }
  function tA(t2) {
    let { visualElement: e2 } = t2.options;
    e2 && e2.getProps().onBeforeLayoutMeasure && e2.notify("BeforeLayoutMeasure"), t2.resetTransform();
  }
  function tE(t2) {
    t2.finishAnimation(), t2.targetDelta = t2.relativeTarget = t2.target = void 0, t2.isProjectionDirty = true;
  }
  function tM(t2) {
    t2.resolveTargetDelta();
  }
  function tC(t2) {
    t2.calcProjection();
  }
  function tV(t2) {
    t2.resetSkewAndRotation();
  }
  function tj(t2) {
    t2.removeLeadSnapshot();
  }
  function tR(t2, e2, i2) {
    t2.translate = (0, C.f)(e2.translate, 0, i2), t2.scale = (0, C.f)(e2.scale, 1, i2), t2.origin = e2.origin, t2.originPoint = e2.originPoint;
  }
  function tD(t2, e2, i2, n2) {
    t2.min = (0, C.f)(e2.min, i2.min, n2), t2.max = (0, C.f)(e2.max, i2.max, n2);
  }
  function tL(t2) {
    return t2.animationValues && void 0 !== t2.animationValues.opacityExit;
  }
  let tB = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, tI = (t2) => "u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t2), tO = tI("applewebkit/") && !tI("chrome/") ? Math.round : v.f;
  function tF(t2) {
    t2.min = tO(t2.min), t2.max = tO(t2.max);
  }
  function tN(t2, e2, i2) {
    return "position" === t2 || "preserve-aspect" === t2 && !(0, Y.$)(tr(e2), tr(i2), 0.2);
  }
  function t$(t2) {
    return t2 !== t2.root && t2.scroll?.wasRoot;
  }
  var tU = t.i(867581);
  let t_ = tv({ attachResizeListener: (t2, e2) => (0, tU.f)(t2, "resize", e2), measureScroll: () => ({ x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0, y: document.documentElement.scrollTop || document.body?.scrollTop || 0 }), checkIsScrollRoot: () => true }), tz = { current: void 0 }, tW = tv({ measureScroll: (t2) => ({ x: t2.scrollLeft, y: t2.scrollTop }), defaultParent: () => {
    if (!tz.current) {
      let t2 = new t_({});
      t2.mount(window), t2.setOptions({ layoutScroll: true }), tz.current = t2;
    }
    return tz.current;
  }, resetTransform: (t2, e2) => {
    t2.style.transform = void 0 !== e2 ? e2 : "none";
  }, checkIsScrollRoot: (t2) => "fixed" === window.getComputedStyle(t2).position });
  t.s(["f", 0, tW], 761405);
  let tq = { pan: { Feature: i.f }, drag: { Feature: e.f, ProjectionNode: tW, MeasureLayout: f } };
  t.s(["f", 0, tq], 119655);
  var tY = t.i(204100), tH = t.i(450778), tX = t.i(768821);
  function tZ(t2, e2) {
    let i2 = (0, tX.f)(t2), n2 = new AbortController();
    return [i2, { passive: true, ...e2, signal: n2.signal }, () => n2.abort()];
  }
  t.s(["f", 0, tZ], 502272);
  var tG = t.i(126470);
  function tK(t2, e2, i2) {
    let { props: n2 } = t2;
    t2.animationState && n2.whileHover && t2.animationState.setActive("whileHover", "Start" === i2);
    let r2 = n2["onHover" + i2];
    r2 && s.y.postRender(() => r2(e2, (0, tG.j)(e2)));
  }
  class tJ extends tY.f {
    mount() {
      let { current: t2 } = this.node;
      t2 && (this.unmount = (function(t3, e2, i2 = {}) {
        let [n2, r2, s2] = tZ(t3, i2);
        return n2.forEach((t4) => {
          let i3, n3 = false, s3 = false, o2 = (e3) => {
            i3 && (i3(e3), i3 = void 0), t4.removeEventListener("pointerleave", l2);
          }, a2 = (t5) => {
            n3 = false, window.removeEventListener("pointerup", a2), window.removeEventListener("pointercancel", a2), s3 && (s3 = false, o2(t5));
          }, l2 = (t5) => {
            if ("touch" !== t5.pointerType) {
              if (n3) {
                s3 = true;
                return;
              }
              o2(t5);
            }
          };
          t4.addEventListener("pointerenter", (n4) => {
            if ("touch" === n4.pointerType || (0, tH.E)()) return;
            s3 = false;
            let o3 = e2(t4, n4);
            "function" == typeof o3 && (i3 = o3, t4.addEventListener("pointerleave", l2, r2));
          }, r2), t4.addEventListener("pointerdown", () => {
            n3 = true, window.addEventListener("pointerup", a2, r2), window.addEventListener("pointercancel", a2, r2);
          }, r2);
        }), s2;
      })(t2, (t3, e2) => (tK(this.node, e2, "Start"), (t4) => tK(this.node, t4, "End"))));
    }
    unmount() {
    }
  }
  t.s(["f", 0, tJ], 290577);
  var tQ = tY, t0 = t.i(306584);
  class t1 extends tQ.f {
    constructor() {
      super(...arguments), this.isActive = false;
    }
    onFocus() {
      let t2 = false;
      try {
        t2 = this.node.current.matches(":focus-visible");
      } catch (e2) {
        t2 = true;
      }
      t2 && this.node.animationState && (this.node.animationState.setActive("whileFocus", true), this.isActive = true);
    }
    onBlur() {
      this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", false), this.isActive = false);
    }
    mount() {
      this.unmount = (0, t0.f)((0, tU.f)(this.node.current, "focus", () => this.onFocus()), (0, tU.f)(this.node.current, "blur", () => this.onBlur()));
    }
    unmount() {
    }
  }
  t.s(["f", 0, t1], 326975);
}, 395555, 204100, 721934, (t) => {
  "use strict";
  var e = t.i(391398), i = t.i(191788), n = t.i(811535), r = t.i(664854), s = t.i(112600), o = t.i(464357), a = t.i(586649), l = t.i(938777), u = t.i(304606), h = t.i(918110), c = t.i(661080), d = t.i(183896), f = t.i(299991), p = t.i(981103), m = t.i(207572), v = t.i(849398), y = t.i(362946), g = t.i(422469), w = t.i(243392), b = t.i(39016);
  function x(t2, { forwardMotionProps: T2 = false, type: S } = {}, P, k) {
    P && (0, f.f)(P);
    let A = S ? "svg" === S : (0, u.f)(t2), E = A ? c.f : h.f;
    function M(u2, h2) {
      let c2, f2 = { ...(0, i.useContext)(s.f), ...u2, layoutId: (function({ layoutId: t3 }) {
        let e2 = (0, i.useContext)(n.f).id;
        return e2 && void 0 !== t3 ? e2 + "-" + t3 : t3;
      })(u2) }, { isStatic: p2 } = f2, x2 = (0, a.f)(u2), S2 = E(u2, p2);
      if (!p2 && "u" > typeof window) {
        (0, i.useContext)(r.f).strict;
        let e2 = (function(t3) {
          let { drag: e3, layout: i2 } = (0, d.f)();
          if (!e3 && !i2) return {};
          let n2 = { ...e3, ...i2 };
          return { MeasureLayout: e3?.isEnabled(t3) || i2?.isEnabled(t3) ? n2.MeasureLayout : void 0, ProjectionNode: n2.ProjectionNode };
        })(f2);
        c2 = e2.MeasureLayout, x2.visualElement = (function(t3, e3, n2, a2, l2, u3) {
          let { visualElement: h3 } = (0, i.useContext)(o.f), c3 = (0, i.useContext)(r.f), d2 = (0, i.useContext)(y.f), f3 = (0, i.useContext)(s.f), p3 = f3.reducedMotion, m2 = f3.skipAnimations, x3 = (0, i.useRef)(null), T3 = (0, i.useRef)(false);
          a2 = a2 || c3.renderer, !x3.current && a2 && (x3.current = a2(t3, { visualState: e3, parent: h3, props: n2, presenceContext: d2, blockInitialAnimation: !!d2 && false === d2.initial, reducedMotionConfig: p3, skipAnimations: m2, isSVG: u3 }), T3.current && x3.current && (x3.current.manuallyAnimateOnMount = true));
          let S3 = x3.current, P2 = (0, i.useContext)(g.f);
          S3 && !S3.projection && l2 && ("html" === S3.type || "svg" === S3.type) && (function(t4, e4, i2, n3) {
            let { layoutId: r2, layout: s2, drag: o2, dragConstraints: a3, layoutScroll: l3, layoutRoot: u4, layoutAnchor: h4, layoutCrossfade: c4 } = e4;
            t4.projection = new i2(t4.latestValues, e4["data-framer-portal-id"] ? void 0 : (function t5(e5) {
              if (e5) return false !== e5.options.allowProjection ? e5.projection : t5(e5.parent);
            })(t4.parent)), t4.projection.setOptions({ layoutId: r2, layout: s2, alwaysMeasureLayout: !!o2 || a3 && (0, w.f)(a3), visualElement: t4, animationType: "string" == typeof s2 ? s2 : "both", initialPromotionConfig: n3, crossfade: c4, layoutScroll: l3, layoutRoot: u4, layoutAnchor: h4 });
          })(x3.current, n2, l2, P2);
          let k2 = (0, i.useRef)(false);
          (0, i.useInsertionEffect)(() => {
            S3 && k2.current && S3.update(n2, d2);
          });
          let A2 = n2[v.f], E2 = (0, i.useRef)(!!A2 && "u" > typeof window && !window.MotionHandoffIsComplete?.(A2) && window.MotionHasOptimisedAnimation?.(A2));
          return (0, b.f)(() => {
            T3.current = true, S3 && (k2.current = true, window.MotionIsMounted = true, S3.updateFeatures(), S3.scheduleRenderMicrotask(), E2.current && S3.animationState && S3.animationState.animateChanges());
          }), (0, i.useEffect)(() => {
            S3 && (!E2.current && S3.animationState && S3.animationState.animateChanges(), E2.current && (queueMicrotask(() => {
              window.MotionHandoffMarkAsComplete?.(A2);
            }), E2.current = false), S3.enteringChildren = void 0);
          }), S3;
        })(t2, S2, f2, k, e2.ProjectionNode, A);
      }
      return (0, e.jsxs)(o.f.Provider, { value: x2, children: [c2 && x2.visualElement ? (0, e.jsx)(c2, { visualElement: x2.visualElement, ...f2 }) : null, (0, l.f)(t2, u2, (0, m.f)(S2, x2.visualElement, h2), S2, p2, T2, A)] });
    }
    M.displayName = `motion.${"string" == typeof t2 ? t2 : `create(${t2.displayName ?? t2.name ?? ""})`}`;
    let C = (0, i.forwardRef)(M);
    return C[p.f] = t2, C;
  }
  t.s(["f", 0, function(t2, e2) {
    if ("u" < typeof Proxy) return x;
    let i2 = /* @__PURE__ */ new Map(), n2 = (i3, n3) => x(i3, n3, t2, e2);
    return new Proxy((t3, e3) => n2(t3, e3), { get: (r2, s2) => "create" === s2 ? n2 : (i2.has(s2) || i2.set(s2, x(s2, void 0, t2, e2)), i2.get(s2)) });
  }], 395555), t.s(["f", 0, class {
    constructor(t2) {
      this.isMounted = false, this.node = t2;
    }
    update() {
    }
  }], 204100);
  var T = t.i(895768);
  t.s(["f", 0, function(t2, e2, i2) {
    let n2 = t2.getProps();
    return (0, T.f)(n2, e2, void 0 !== i2 ? i2 : n2.custom, t2);
  }], 721934);
}, 198311, (t) => {
  "use strict";
  var e = t.i(414503), i = t.i(395555), n = t.i(630519), r = t.i(119655), s = t.i(290577), o = t.i(326975), a = t.i(204100), l = t.i(476173), u = t.i(450778);
  let h = (t2, e2) => !!e2 && (t2 === e2 || h(t2, e2.parentElement));
  var c = t.i(564888), d = t.i(502272), f = t.i(103306);
  let p = /* @__PURE__ */ new WeakSet();
  function m(t2) {
    return (e2) => {
      "Enter" === e2.key && t2(e2);
    };
  }
  function v(t2, e2) {
    t2.dispatchEvent(new PointerEvent("pointer" + e2, { isPrimary: true, bubbles: true }));
  }
  function y(t2) {
    return (0, c.f)(t2) && !(0, u.E)();
  }
  let g = /* @__PURE__ */ new WeakSet();
  var w = t.i(672792), b = t.i(126470);
  function x(t2, e2, i2) {
    let { props: n2 } = t2;
    if (t2.current instanceof HTMLButtonElement && t2.current.disabled) return;
    t2.animationState && n2.whileTap && t2.animationState.setActive("whileTap", "Start" === i2);
    let r2 = n2["onTap" + ("End" === i2 ? "" : i2)];
    r2 && w.y.postRender(() => r2(e2, (0, b.j)(e2)));
  }
  class T extends a.f {
    mount() {
      let { current: t2 } = this.node;
      if (!t2) return;
      let { globalTapTarget: e2, propagate: i2 } = this.node.props;
      this.unmount = (function(t3, e3, i3 = {}) {
        let [n2, r2, s2] = (0, d.f)(t3, i3), o2 = (t4) => {
          let n3 = t4.currentTarget;
          if (!y(t4) || g.has(t4)) return;
          p.add(n3), i3.stopPropagation && g.add(t4);
          let s3 = e3(n3, t4), o3 = (t5, e4) => {
            window.removeEventListener("pointerup", a2), window.removeEventListener("pointercancel", l2), p.has(n3) && p.delete(n3), y(t5) && "function" == typeof s3 && s3(t5, { success: e4 });
          }, a2 = (t5) => {
            o3(t5, n3 === window || n3 === document || i3.useGlobalTarget || h(n3, t5.target));
          }, l2 = (t5) => {
            o3(t5, false);
          };
          window.addEventListener("pointerup", a2, r2), window.addEventListener("pointercancel", l2, r2);
        };
        return n2.forEach((t4) => {
          (i3.useGlobalTarget ? window : t4).addEventListener("pointerdown", o2, r2), (0, l.f)(t4) && (t4.addEventListener("focus", (t5) => ((t6, e4) => {
            let i4 = t6.currentTarget;
            if (!i4) return;
            let n3 = m(() => {
              if (p.has(i4)) return;
              v(i4, "down");
              let t7 = m(() => {
                v(i4, "up");
              });
              i4.addEventListener("keyup", t7, e4), i4.addEventListener("blur", () => v(i4, "cancel"), e4);
            });
            i4.addEventListener("keydown", n3, e4), i4.addEventListener("blur", () => i4.removeEventListener("keydown", n3), e4);
          })(t5, r2)), (0, f.Y)(t4) || t4.hasAttribute("tabindex") || (t4.tabIndex = 0));
        }), s2;
      })(t2, (t3, e3) => (x(this.node, e3, "Start"), (t4, { success: e4 }) => x(this.node, t4, e4 ? "End" : "Cancel")), { useGlobalTarget: e2, stopPropagation: i2?.tap === false });
    }
    unmount() {
    }
  }
  var S = a;
  let P = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), A = (t2) => {
    let e2 = P.get(t2.target);
    e2 && e2(t2);
  }, E = (t2) => {
    t2.forEach(A);
  }, M = { some: 0, all: 1 };
  class C extends S.f {
    constructor() {
      super(...arguments), this.hasEnteredView = false, this.isInView = false;
    }
    startObserver() {
      var t2;
      let e2;
      this.stopObserver?.();
      let { viewport: i2 = {} } = this.node.getProps(), { root: n2, margin: r2, amount: s2 = "some", once: o2 } = i2, a2 = { root: n2 ? n2.current : void 0, rootMargin: r2, threshold: "number" == typeof s2 ? s2 : M[s2] }, l2 = (t3) => {
        let { isIntersecting: e3 } = t3;
        if (this.isInView === e3 || (this.isInView = e3, o2 && !e3 && this.hasEnteredView)) return;
        e3 && (this.hasEnteredView = true), this.node.animationState && this.node.animationState.setActive("whileInView", e3);
        let { onViewportEnter: i3, onViewportLeave: n3 } = this.node.getProps(), r3 = e3 ? i3 : n3;
        r3 && r3(t3);
      };
      this.stopObserver = (t2 = this.node.current, e2 = (function({ root: t3, ...e3 }) {
        let i3 = t3 || document;
        k.has(i3) || k.set(i3, {});
        let n3 = k.get(i3), r3 = JSON.stringify(e3);
        return n3[r3] || (n3[r3] = new IntersectionObserver(E, { root: t3, ...e3 })), n3[r3];
      })(a2), P.set(t2, l2), e2.observe(t2), () => {
        P.delete(t2), e2.unobserve(t2);
      });
    }
    mount() {
      this.startObserver();
    }
    update() {
      if ("u" < typeof IntersectionObserver) return;
      let { props: t2, prevProps: e2 } = this.node;
      ["amount", "margin", "root"].some((function({ viewport: t3 = {} }, { viewport: e3 = {} } = {}) {
        return (i2) => t3[i2] !== e3[i2];
      })(t2, e2)) && this.startObserver();
    }
    unmount() {
      this.stopObserver?.(), this.hasEnteredView = false, this.isInView = false;
    }
  }
  let V = { inView: { Feature: C }, tap: { Feature: T }, focus: { Feature: o.f }, hover: { Feature: s.f } };
  var j = t.i(761405), R = t.i(724505);
  let D = { layout: { ProjectionNode: j.f, MeasureLayout: R.f } }, L = { ...n.f, ...V, ...r.f, ...D }, B = (0, i.f)(L, e.f);
  t.s(["f", 0, B], 198311);
}, 414503, 660094, 548079, 576670, 45595, 241134, 152539, 672792, 829490, 955189, 850710, 551538, 534049, 850439, 995322, 944859, 269881, 536803, 96946, 443976, 471303, 205550, 230921, 233254, 11326, 244735, 999971, 101480, 320106, 812648, 41438, 677866, 367631, 895768, 752611, 855752, 430384, 39001, 364510, 714517, 962733, 286970, 593670, 18128, 308392, 186288, 628403, 905220, 264346, 176537, 304606, (t) => {
  "use strict";
  let e;
  var i = t.i(810680), n = t.i(435847), r = t.i(380789), s = t.i(20086);
  let o = /* @__PURE__ */ new Set(["width", "height", "top", "left", "right", "bottom", ...i.$]);
  t.s(["f", 0, o], 660094);
  var a = t.i(609207), l = t.i(106069);
  let u = (t10) => (e2) => e2.test(t10), h = [a.H, l.L, l.U, l.b, l.$, l.a, { test: (t10) => "auto" === t10, parse: (t10) => t10 }], c = (t10) => h.find(u(t10));
  var d = t.i(350461);
  let f = () => {
  };
  d.default, t.s(["k", 0, f, "w", 0, () => {
  }], 548079);
  let p = (t10) => (e2) => "string" == typeof e2 && e2.startsWith(t10), m = p("--"), v = p("var(--"), y = (t10) => !!v(t10) && g.test(t10.split("/*")[0].trim()), g = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
  function w(t10) {
    return "string" == typeof t10 && t10.split("/*")[0].includes("var(--");
  }
  t.s(["t", 0, w, "A", 0, m, "u", 0, y], 576670);
  let b = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u, x = (t10) => 180 * t10 / Math.PI, T = (t10) => P(x(Math.atan2(t10[1], t10[0]))), S = { x: 4, y: 5, translateX: 4, translateY: 5, scaleX: 0, scaleY: 3, scale: (t10) => (Math.abs(t10[0]) + Math.abs(t10[3])) / 2, rotate: T, rotateZ: T, skewX: (t10) => x(Math.atan(t10[1])), skewY: (t10) => x(Math.atan(t10[2])), skew: (t10) => (Math.abs(t10[1]) + Math.abs(t10[2])) / 2 }, P = (t10) => ((t10 %= 360) < 0 && (t10 += 360), t10), k = (t10) => Math.sqrt(t10[0] * t10[0] + t10[1] * t10[1]), A = (t10) => Math.sqrt(t10[4] * t10[4] + t10[5] * t10[5]), E = { x: 12, y: 13, z: 14, translateX: 12, translateY: 13, translateZ: 14, scaleX: k, scaleY: A, scale: (t10) => (k(t10) + A(t10)) / 2, rotateX: (t10) => P(x(Math.atan2(t10[6], t10[5]))), rotateY: (t10) => P(x(Math.atan2(-t10[2], t10[0]))), rotateZ: T, rotate: T, skewX: (t10) => x(Math.atan(t10[4])), skewY: (t10) => x(Math.atan(t10[1])), skew: (t10) => (Math.abs(t10[1]) + Math.abs(t10[4])) / 2 };
  function M(t10) {
    return +!!t10.includes("scale");
  }
  function C(t10, e2) {
    let i2, n2;
    if (!t10 || "none" === t10) return M(e2);
    let r2 = t10.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    if (r2) i2 = E, n2 = r2;
    else {
      let e3 = t10.match(/^matrix\(([-\d.e\s,]+)\)$/u);
      i2 = S, n2 = e3;
    }
    if (!n2) return M(e2);
    let s2 = i2[e2], o2 = n2[1].split(",").map(V);
    return "function" == typeof s2 ? s2(o2) : o2[s2];
  }
  function V(t10) {
    return parseFloat(t10.trim());
  }
  let j = (t10) => t10 === a.H || t10 === l.L, R = /* @__PURE__ */ new Set(["x", "y", "z"]), D = i.$.filter((t10) => !R.has(t10)), L = { width: ({ x: t10 }, { paddingLeft: e2 = "0", paddingRight: i2 = "0", boxSizing: n2 }) => {
    let r2 = t10.max - t10.min;
    return "border-box" === n2 ? r2 : r2 - parseFloat(e2) - parseFloat(i2);
  }, height: ({ y: t10 }, { paddingTop: e2 = "0", paddingBottom: i2 = "0", boxSizing: n2 }) => {
    let r2 = t10.max - t10.min;
    return "border-box" === n2 ? r2 : r2 - parseFloat(e2) - parseFloat(i2);
  }, top: (t10, { top: e2 }) => parseFloat(e2), left: (t10, { left: e2 }) => parseFloat(e2), bottom: ({ y: t10 }, { top: e2 }) => parseFloat(e2) + (t10.max - t10.min), right: ({ x: t10 }, { left: e2 }) => parseFloat(e2) + (t10.max - t10.min), x: (t10, { transform: e2 }) => C(e2, "x"), y: (t10, { transform: e2 }) => C(e2, "y") };
  L.translateX = L.x, L.translateY = L.y;
  let B = (t10) => t10;
  t.s(["f", 0, B], 45595);
  let I = {};
  t.s(["f", 0, I], 241134);
  let O = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"], F = { value: null, addProjectionMetrics: null };
  function N(t10, e2) {
    let i2 = false, n2 = true, r2 = { delta: 0, timestamp: 0, isProcessing: false }, s2 = () => i2 = true, o2 = O.reduce((t11, i3) => (t11[i3] = /* @__PURE__ */ (function(t12, e3) {
      let i4 = /* @__PURE__ */ new Set(), n3 = /* @__PURE__ */ new Set(), r3 = false, s3 = false, o3 = /* @__PURE__ */ new WeakSet(), a3 = { delta: 0, timestamp: 0, isProcessing: false }, l3 = 0;
      function u3(e4) {
        o3.has(e4) && (h3.schedule(e4), t12()), l3++, e4(a3);
      }
      let h3 = { schedule: (t13, e4 = false, s4 = false) => {
        let a4 = s4 && r3 ? i4 : n3;
        return e4 && o3.add(t13), a4.add(t13), t13;
      }, cancel: (t13) => {
        n3.delete(t13), o3.delete(t13);
      }, process: (t13) => {
        if (a3 = t13, r3) {
          s3 = true;
          return;
        }
        r3 = true;
        let o4 = i4;
        i4 = n3, n3 = o4, i4.forEach(u3), e3 && F.value && F.value.frameloop[e3].push(l3), l3 = 0, i4.clear(), r3 = false, s3 && (s3 = false, h3.process(t13));
      } };
      return h3;
    })(s2, e2 ? i3 : void 0), t11), {}), { setup: a2, read: l2, resolveKeyframes: u2, preUpdate: h2, update: c2, preRender: d2, render: f2, postRender: p2 } = o2, m2 = () => {
      let s3 = I.useManualTiming, o3 = s3 ? r2.timestamp : performance.now();
      i2 = false, s3 || (r2.delta = n2 ? 1e3 / 60 : Math.max(Math.min(o3 - r2.timestamp, 40), 1)), r2.timestamp = o3, r2.isProcessing = true, a2.process(r2), l2.process(r2), u2.process(r2), h2.process(r2), c2.process(r2), d2.process(r2), f2.process(r2), p2.process(r2), r2.isProcessing = false, i2 && e2 && (n2 = false, t10(m2));
    };
    return { schedule: O.reduce((e3, s3) => {
      let a3 = o2[s3];
      return e3[s3] = (e4, s4 = false, o3 = false) => (!i2 && (i2 = true, n2 = true, r2.isProcessing || t10(m2)), a3.schedule(e4, s4, o3)), e3;
    }, {}), cancel: (t11) => {
      for (let e3 = 0; e3 < O.length; e3++) o2[O[e3]].cancel(t11);
    }, state: r2, steps: o2 };
  }
  t.s(["f", 0, F], 152539);
  let { schedule: $, cancel: U, state: _, steps: z } = N("u" > typeof requestAnimationFrame ? requestAnimationFrame : B, true);
  t.s(["Y", 0, U, "y", 0, $, "I", 0, _, "q", 0, z], 672792);
  let W = /* @__PURE__ */ new Set(), q = false, Y = false, H = false;
  function X() {
    if (Y) {
      let t10 = Array.from(W).filter((t11) => t11.needsMeasurement), e2 = new Set(t10.map((t11) => t11.element)), i2 = /* @__PURE__ */ new Map();
      e2.forEach((t11) => {
        let e3, n2 = (e3 = [], D.forEach((i3) => {
          let n3 = t11.getValue(i3);
          void 0 !== n3 && (e3.push([i3, n3.get()]), n3.set(+!!i3.startsWith("scale")));
        }), e3);
        n2.length && (i2.set(t11, n2), t11.render());
      }), t10.forEach((t11) => t11.measureInitialState()), e2.forEach((t11) => {
        t11.render();
        let e3 = i2.get(t11);
        e3 && e3.forEach(([e4, i3]) => {
          t11.getValue(e4)?.set(i3);
        });
      }), t10.forEach((t11) => t11.measureEndState()), t10.forEach((t11) => {
        void 0 !== t11.suspendedScrollY && window.scrollTo(0, t11.suspendedScrollY);
      });
    }
    Y = false, q = false, W.forEach((t10) => t10.complete(H)), W.clear();
  }
  function Z() {
    W.forEach((t10) => {
      t10.readKeyframes(), t10.needsMeasurement && (Y = true);
    });
  }
  class G {
    constructor(t10, e2, i2, n2, r2, s2 = false) {
      this.state = "pending", this.isAsync = false, this.needsMeasurement = false, this.unresolvedKeyframes = [...t10], this.onComplete = e2, this.name = i2, this.motionValue = n2, this.element = r2, this.isAsync = s2;
    }
    scheduleResolve() {
      this.state = "scheduled", this.isAsync ? (W.add(this), q || (q = true, $.read(Z), $.resolveKeyframes(X))) : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      let { unresolvedKeyframes: t10, name: e2, element: i2, motionValue: n2 } = this;
      if (null === t10[0]) {
        let r2 = n2?.get(), s2 = t10[t10.length - 1];
        if (void 0 !== r2) t10[0] = r2;
        else if (i2 && e2) {
          let n3 = i2.readValue(e2, s2);
          null != n3 && (t10[0] = n3);
        }
        void 0 === t10[0] && (t10[0] = s2), n2 && void 0 === r2 && n2.set(t10[0]);
      }
      for (let e3 = 1; e3 < t10.length; e3++) t10[e3] ?? (t10[e3] = t10[e3 - 1]);
    }
    setFinalKeyframe() {
    }
    measureInitialState() {
    }
    renderEndStyles() {
    }
    measureEndState() {
    }
    complete(t10 = false) {
      this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t10), W.delete(this);
    }
    cancel() {
      "scheduled" === this.state && (W.delete(this), this.state = "pending");
    }
    resume() {
      "pending" === this.state && this.scheduleResolve();
    }
  }
  t.s(["p", 0, G, "f", 0, function() {
    H = true, Z(), X(), H = false;
  }], 829490);
  var K = t.i(645904), J = t.i(367006), Q = t.i(201551);
  let tt = /* @__PURE__ */ new Set([J.f, Q.f]);
  function te(t10, e2) {
    let i2 = (0, n.f)(t10);
    return tt.has(i2) || (i2 = K.u), i2.getAnimatableNone ? i2.getAnimatableNone(e2) : void 0;
  }
  let ti = /* @__PURE__ */ new Set(["auto", "none", "0"]);
  class tn extends G {
    constructor(t10, e2, i2, n2, r2) {
      super(t10, e2, i2, n2, r2, true);
    }
    readKeyframes() {
      let { unresolvedKeyframes: t10, element: e2, name: i2 } = this;
      if (!e2 || !e2.current) return;
      super.readKeyframes();
      for (let i3 = 0; i3 < t10.length; i3++) {
        let n3 = t10[i3];
        if ("string" == typeof n3 && y(n3 = n3.trim())) {
          let r3 = (function t11(e3, i4, n4 = 1) {
            f(`Max CSS variable fallback depth detected in property "${e3}". This may indicate a circular fallback dependency.`);
            let [r4, s3] = (function(t12) {
              let e4 = b.exec(t12);
              if (!e4) return [,];
              let [, i5, n5, r5] = e4;
              return [`--${i5 ?? n5}`, r5];
            })(e3);
            if (!r4) return;
            let o2 = window.getComputedStyle(i4).getPropertyValue(r4);
            if (o2) {
              let t12 = o2.trim();
              return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t12) ? parseFloat(t12) : t12;
            }
            return y(s3) ? t11(s3, i4, n4 + 1) : s3;
          })(n3, e2.current);
          void 0 !== r3 && (t10[i3] = r3), i3 === t10.length - 1 && (this.finalKeyframe = n3);
        }
      }
      if (this.resolveNoneKeyframes(), !o.has(i2) || 2 !== t10.length) return;
      let [n2, r2] = t10, s2 = c(n2), a2 = c(r2);
      if (w(n2) !== w(r2) && L[i2]) {
        this.needsMeasurement = true;
        return;
      }
      if (s2 !== a2) if (j(s2) && j(a2)) for (let e3 = 0; e3 < t10.length; e3++) {
        let i3 = t10[e3];
        "string" == typeof i3 && (t10[e3] = parseFloat(i3));
      }
      else L[i2] && (this.needsMeasurement = true);
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: t10, name: e2 } = this, i2 = [];
      for (let e3 = 0; e3 < t10.length; e3++) (null === t10[e3] || (function(t11) {
        if ("number" == typeof t11) return 0 === t11;
        if (null === t11) return true;
        return "none" === t11 || "0" === t11 || /^0[^.\s]+$/u.test(t11);
      })(t10[e3])) && i2.push(e3);
      i2.length && (function(t11, e3, i3) {
        let n2, r2 = 0;
        for (; r2 < t11.length && !n2; ) {
          let e4 = t11[r2];
          "string" == typeof e4 && !ti.has(e4) && (0, K.L)(e4).values.length && (n2 = t11[r2]), r2++;
        }
        if (n2 && i3) for (let r3 of e3) t11[r3] = te(i3, n2);
      })(t10, i2, e2);
    }
    measureInitialState() {
      let { element: t10, unresolvedKeyframes: e2, name: i2 } = this;
      if (!t10 || !t10.current) return;
      "height" === i2 && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = L[i2](t10.measureViewportBox(), window.getComputedStyle(t10.current)), e2[0] = this.measuredOrigin;
      let n2 = e2[e2.length - 1];
      void 0 !== n2 && t10.getValue(i2, n2).jump(n2, false);
    }
    measureEndState() {
      let { element: t10, name: e2, unresolvedKeyframes: i2 } = this;
      if (!t10 || !t10.current) return;
      let n2 = t10.getValue(e2);
      n2 && n2.jump(this.measuredOrigin, false);
      let r2 = i2.length - 1, s2 = i2[r2];
      i2[r2] = L[e2](t10.measureViewportBox(), window.getComputedStyle(t10.current)), null !== s2 && void 0 === this.finalKeyframe && (this.finalKeyframe = s2), this.removedTransforms?.length && this.removedTransforms.forEach(([e3, i3]) => {
        t10.getValue(e3).set(i3);
      }), this.resolveNoneKeyframes();
    }
  }
  let tr = (t10) => 1e3 * t10, ts = (t10) => t10 / 1e3;
  function to(t10, e2) {
    -1 === t10.indexOf(e2) && t10.push(e2);
  }
  function ta(t10, e2) {
    let i2 = t10.indexOf(e2);
    i2 > -1 && t10.splice(i2, 1);
  }
  t.s(["q", 0, ts, "Z", 0, tr], 955189), t.s(["I", 0, to, "a", 0, function([...t10], e2, i2) {
    let n2 = e2 < 0 ? t10.length + e2 : e2;
    if (n2 >= 0 && n2 < t10.length) {
      let n3 = i2 < 0 ? t10.length + i2 : i2, [r2] = t10.splice(e2, 1);
      t10.splice(n3, 0, r2);
    }
    return t10;
  }, "i", 0, ta], 850710);
  class tl {
    constructor() {
      this.subscriptions = [];
    }
    add(t10) {
      return to(this.subscriptions, t10), () => ta(this.subscriptions, t10);
    }
    notify(t10, e2, i2) {
      let n2 = this.subscriptions.length;
      if (n2) if (1 === n2) this.subscriptions[0](t10, e2, i2);
      else for (let r2 = 0; r2 < n2; r2++) {
        let n3 = this.subscriptions[r2];
        n3 && n3(t10, e2, i2);
      }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  }
  function tu(t10, e2, i2) {
    e2.startsWith("--") ? t10.style.setProperty(e2, i2) : t10.style[e2] = i2;
  }
  function th(t10) {
    let e2;
    return () => (void 0 === e2 && (e2 = t10()), e2);
  }
  t.s(["f", 0, tl], 551538), t.s(["f", 0, tu], 534049), t.s(["f", 0, th], 850439);
  let tc = {};
  function td(t10, e2) {
    let i2 = th(t10);
    return () => tc[e2] ?? i2();
  }
  let tf = td(() => void 0 !== window.ScrollTimeline, "scrollTimeline"), tp = (t10) => null !== t10;
  function tm(t10, { repeat: e2, repeatType: i2 = "loop" }, n2, r2 = 1) {
    let s2 = t10.filter(tp), o2 = r2 < 0 || e2 && "loop" !== i2 && e2 % 2 == 1 ? 0 : s2.length - 1;
    return o2 && void 0 !== n2 ? n2 : s2[o2];
  }
  t.s(["f", 0, tm], 995322);
  class tv {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((t10) => {
        this.resolve = t10;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(t10, e2) {
      return this.finished.then(t10, e2);
    }
  }
  t.s(["f", 0, tv], 944859);
  let ty = { layout: 0, mainThread: 0, waapi: 0 };
  t.s(["f", 0, ty], 269881);
  let tg = (t10) => Array.isArray(t10) && "number" == typeof t10[0];
  t.s(["f", 0, tg], 536803);
  let tw = td(() => {
    try {
      document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch (t10) {
      return false;
    }
    return true;
  }, "linearEasing"), tb = (t10, e2, i2 = 10) => {
    let n2 = "", r2 = Math.max(Math.round(e2 / i2), 2);
    for (let e3 = 0; e3 < r2; e3++) n2 += Math.round(1e4 * t10(e3 / (r2 - 1))) / 1e4 + ", ";
    return `linear(${n2.substring(0, n2.length - 2)})`;
  };
  t.s(["f", 0, tb], 96946);
  let tx = ([t10, e2, i2, n2]) => `cubic-bezier(${t10}, ${e2}, ${i2}, ${n2})`, tT = { linear: "linear", ease: "ease", easeIn: "ease-in", easeOut: "ease-out", easeInOut: "ease-in-out", circIn: tx([0, 0.65, 0.55, 1]), circOut: tx([0.55, 0, 1, 0.45]), backIn: tx([0.31, 0.01, 0.66, -0.59]), backOut: tx([0.33, 1.53, 0.69, 0.99]) };
  function tS(t10) {
    return "function" == typeof t10 && "applyToOptions" in t10;
  }
  t.s(["f", 0, tS], 443976);
  class tP extends tv {
    constructor(t10) {
      if (super(), this.finishedTime = null, this.isStopped = false, this.manualStartTime = null, !t10) return;
      let { element: e2, name: i2, keyframes: n2, pseudoElement: r2, allowFlatten: s2 = false, finalKeyframe: o2, onComplete: a2 } = t10;
      this.isPseudoElement = !!r2, this.allowFlatten = s2, this.options = t10, f(t10.type);
      let l2 = (function({ type: t11, ...e3 }) {
        return tS(t11) && tw() ? t11.applyToOptions(e3) : (e3.duration ?? (e3.duration = 300), e3.ease ?? (e3.ease = "easeOut"), e3);
      })(t10);
      this.animation = (function(t11, e3, i3, { delay: n3 = 0, duration: r3 = 300, repeat: s3 = 0, repeatType: o3 = "loop", ease: a3 = "easeOut", times: l3 } = {}, u2) {
        let h2 = { [e3]: i3 };
        l3 && (h2.offset = l3);
        let c2 = (function t12(e4, i4) {
          if (e4) return "function" == typeof e4 ? tw() ? tb(e4, i4) : "ease-out" : tg(e4) ? tx(e4) : Array.isArray(e4) ? e4.map((e5) => t12(e5, i4) || tT.easeOut) : tT[e4];
        })(a3, r3);
        Array.isArray(c2) && (h2.easing = c2), F.value && ty.waapi++;
        let d2 = { delay: n3, duration: r3, easing: Array.isArray(c2) ? "linear" : c2, fill: "both", iterations: s3 + 1, direction: "reverse" === o3 ? "alternate" : "normal" };
        u2 && (d2.pseudoElement = u2);
        let f2 = t11.animate(h2, d2);
        return F.value && f2.finished.finally(() => {
          ty.waapi--;
        }), f2;
      })(e2, i2, n2, l2, r2), false === l2.autoplay && this.animation.pause(), this.animation.onfinish = () => {
        if (this.finishedTime = this.time, !r2) {
          let t11 = tm(n2, this.options, o2, this.speed);
          this.updateMotionValue && this.updateMotionValue(t11), tu(e2, i2, t11), this.animation.cancel();
        }
        a2?.(), this.notifyFinished();
      };
    }
    play() {
      this.isStopped || (this.manualStartTime = null, this.animation.play(), "finished" === this.state && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch (t10) {
      }
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = true;
      let { state: t10 } = this;
      "idle" !== t10 && "finished" !== t10 && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      let t10 = this.options?.element;
      !this.isPseudoElement && t10?.isConnected && this.animation.commitStyles?.();
    }
    get duration() {
      return ts(Number(this.animation.effect?.getComputedTiming?.().duration || 0));
    }
    get iterationDuration() {
      let { delay: t10 = 0 } = this.options || {};
      return this.duration + ts(t10);
    }
    get time() {
      return ts(Number(this.animation.currentTime) || 0);
    }
    set time(t10) {
      let e2 = null !== this.finishedTime;
      this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = tr(t10), e2 && this.animation.pause();
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(t10) {
      t10 < 0 && (this.finishedTime = null), this.animation.playbackRate = t10;
    }
    get state() {
      return null !== this.finishedTime ? "finished" : this.animation.playState;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(t10) {
      this.manualStartTime = this.animation.startTime = t10;
    }
    attachTimeline({ timeline: t10, rangeStart: e2, rangeEnd: i2, observe: n2 }) {
      return (this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, t10 && tf()) ? (this.animation.timeline = t10, e2 && (this.animation.rangeStart = e2), i2 && (this.animation.rangeEnd = i2), B) : n2(this);
    }
  }
  t.s(["f", 0, tP], 471303);
  let tk = /* @__PURE__ */ new Set(["opacity", "clipPath", "filter", "transform"]);
  t.s(["f", 0, tk], 205550);
  let { schedule: tA } = N(queueMicrotask, false);
  function tE() {
    e = void 0;
  }
  t.s(["f", 0, tA], 230921);
  let tM = { now: () => (void 0 === e && tM.set(_.isProcessing || I.useManualTiming ? _.timestamp : performance.now()), e), set: (t10) => {
    e = t10, queueMicrotask(tE);
  } };
  function tC(t10, e2) {
    return e2 ? 1e3 / e2 * t10 : 0;
  }
  t.s(["f", 0, tM], 233254), t.s(["f", 0, tC], 11326);
  let tV = { current: void 0 };
  class tj {
    constructor(t10, e2 = {}) {
      this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (t11) => {
        let e3 = tM.now();
        if (this.updatedAt !== e3 && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t11), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (let t12 of this.dependents) t12.dirty();
      }, this.hasAnimated = false, this.setCurrent(t10), this.owner = e2.owner;
    }
    setCurrent(t10) {
      this.current = t10, this.updatedAt = tM.now(), null === this.canTrackVelocity && void 0 !== t10 && (this.canTrackVelocity = !isNaN(parseFloat(this.current)));
    }
    setPrevFrameValue(t10 = this.current) {
      this.prevFrameValue = t10, this.prevUpdatedAt = this.updatedAt;
    }
    onChange(t10) {
      return this.on("change", t10);
    }
    on(t10, e2) {
      this.events[t10] || (this.events[t10] = new tl());
      let i2 = this.events[t10].add(e2);
      return "change" === t10 ? () => {
        i2(), $.read(() => {
          this.events.change.getSize() || this.stop();
        });
      } : i2;
    }
    clearListeners() {
      for (let t10 in this.events) this.events[t10].clear();
    }
    attach(t10, e2) {
      this.passiveEffect = t10, this.stopPassiveEffect = e2;
    }
    set(t10) {
      this.passiveEffect ? this.passiveEffect(t10, this.updateAndNotify) : this.updateAndNotify(t10);
    }
    setWithVelocity(t10, e2, i2) {
      this.set(e2), this.prev = void 0, this.prevFrameValue = t10, this.prevUpdatedAt = this.updatedAt - i2;
    }
    jump(t10, e2 = true) {
      this.updateAndNotify(t10), this.prev = t10, this.prevUpdatedAt = this.prevFrameValue = void 0, e2 && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
    dirty() {
      this.events.change?.notify(this.current);
    }
    addDependent(t10) {
      this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(t10);
    }
    removeDependent(t10) {
      this.dependents && this.dependents.delete(t10);
    }
    get() {
      return tV.current && tV.current.push(this), this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let t10 = tM.now();
      if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t10 - this.updatedAt > 30) return 0;
      let e2 = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
      return tC(parseFloat(this.current) - parseFloat(this.prevFrameValue), e2);
    }
    start(t10) {
      return this.stop(), new Promise((e2) => {
        this.hasAnimated = true, this.animation = t10(e2), this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
      });
    }
    stop() {
      this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
    }
  }
  function tR(t10, e2) {
    return new tj(t10, e2);
  }
  t.s(["I", 0, tV, "o", 0, tR], 244735);
  let tD = [...h, t.i(99859).f, K.u], tL = /* @__PURE__ */ new WeakMap();
  function tB(t10) {
    return null !== t10 && "object" == typeof t10 && "function" == typeof t10.start;
  }
  function tI(t10) {
    return "string" == typeof t10 || Array.isArray(t10);
  }
  t.s(["f", 0, tL], 999971), t.s(["f", 0, tB], 101480), t.s(["f", 0, tI], 320106);
  let tO = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], tF = ["initial", ...tO];
  function tN(t10) {
    return tB(t10.animate) || tF.some((e2) => tI(t10[e2]));
  }
  function t$(t10) {
    return !!(tN(t10) || t10.variants);
  }
  t.s(["v", 0, tO, "z", 0, tF], 812648), t.s(["m", 0, tN, "I", 0, t$], 41438);
  let tU = { current: null }, t_ = { current: false };
  t.s(["E", 0, t_, "d", 0, tU], 677866);
  let tz = "u" > typeof window;
  function tW() {
    if (t_.current = true, tz) if (window.matchMedia) {
      let t10 = window.matchMedia("(prefers-reduced-motion)"), e2 = () => tU.current = t10.matches;
      t10.addEventListener("change", e2), e2();
    } else tU.current = false;
  }
  function tq(t10) {
    let e2 = [{}, {}];
    return t10?.values.forEach((t11, i2) => {
      e2[0][i2] = t11.get(), e2[1][i2] = t11.getVelocity();
    }), e2;
  }
  function tY(t10, e2, i2, n2) {
    if ("function" == typeof e2) {
      let [r2, s2] = tq(n2);
      e2 = e2(void 0 !== i2 ? i2 : t10.custom, r2, s2);
    }
    if ("string" == typeof e2 && (e2 = t10.variants && t10.variants[e2]), "function" == typeof e2) {
      let [r2, s2] = tq(n2);
      e2 = e2(void 0 !== i2 ? i2 : t10.custom, r2, s2);
    }
    return e2;
  }
  t.s(["f", 0, tW], 367631), t.s(["f", 0, tY], 895768);
  let tH = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"], tX = {};
  class tZ {
    scrapeMotionValuesFromProps(t10, e2, i2) {
      return {};
    }
    constructor({ parent: t10, props: e2, presenceContext: i2, reducedMotionConfig: n2, skipAnimations: r2, blockInitialAnimation: o2, visualState: a2 }, l2 = {}) {
      this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = false, this.isControllingVariants = false, this.shouldReduceMotion = null, this.shouldSkipAnimations = false, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = G, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = false, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }, this.renderScheduledAt = 0, this.scheduleRender = () => {
        let t11 = tM.now();
        this.renderScheduledAt < t11 && (this.renderScheduledAt = t11, $.render(this.render, false, true));
      };
      let { latestValues: u2, renderState: h2 } = a2;
      this.latestValues = u2, this.baseTarget = { ...u2 }, this.initialValues = e2.initial ? { ...u2 } : {}, this.renderState = h2, this.parent = t10, this.props = e2, this.presenceContext = i2, this.depth = t10 ? t10.depth + 1 : 0, this.reducedMotionConfig = n2, this.skipAnimationsConfig = r2, this.options = l2, this.blockInitialAnimation = !!o2, this.isControllingVariants = tN(e2), this.isVariantNode = t$(e2), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t10 && t10.current);
      let { willChange: c2, ...d2 } = this.scrapeMotionValuesFromProps(e2, {}, this);
      for (let t11 in d2) {
        let e3 = d2[t11];
        void 0 !== u2[t11] && (0, s.f)(e3) && e3.set(u2[t11]);
      }
    }
    mount(t10) {
      if (this.hasBeenMounted) for (let t11 in this.initialValues) this.values.get(t11)?.jump(this.initialValues[t11]), this.latestValues[t11] = this.initialValues[t11];
      this.current = t10, tL.set(t10, this), this.projection && !this.projection.instance && this.projection.mount(t10), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t11, e2) => this.bindToMotionValue(e2, t11)), "never" === this.reducedMotionConfig ? this.shouldReduceMotion = false : "always" === this.reducedMotionConfig ? this.shouldReduceMotion = true : (t_.current || tW(), this.shouldReduceMotion = tU.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? false, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = true;
    }
    unmount() {
      for (let t10 in this.projection && this.projection.unmount(), U(this.notifyUpdate), U(this.render), this.valueSubscriptions.forEach((t11) => t11()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this), this.events) this.events[t10].clear();
      for (let t10 in this.features) {
        let e2 = this.features[t10];
        e2 && (e2.unmount(), e2.isMounted = false);
      }
      this.current = null;
    }
    addChild(t10) {
      this.children.add(t10), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(t10);
    }
    removeChild(t10) {
      this.children.delete(t10), this.enteringChildren && this.enteringChildren.delete(t10);
    }
    bindToMotionValue(t10, e2) {
      let n2;
      if (this.valueSubscriptions.has(t10) && this.valueSubscriptions.get(t10)(), e2.accelerate && tk.has(t10) && this.current instanceof HTMLElement) {
        let { factory: i2, keyframes: n3, times: r3, ease: s3, duration: o2 } = e2.accelerate, a2 = new tP({ element: this.current, name: t10, keyframes: n3, times: r3, ease: s3, duration: tr(o2) }), l2 = i2(a2);
        this.valueSubscriptions.set(t10, () => {
          l2(), a2.cancel();
        });
        return;
      }
      let r2 = i.P.has(t10);
      r2 && this.onBindTransform && this.onBindTransform();
      let s2 = e2.on("change", (e3) => {
        this.latestValues[t10] = e3, this.props.onUpdate && $.preRender(this.notifyUpdate), r2 && this.projection && (this.projection.isTransformDirty = true), this.scheduleRender();
      });
      "u" > typeof window && window.MotionCheckAppearSync && (n2 = window.MotionCheckAppearSync(this, t10, e2)), this.valueSubscriptions.set(t10, () => {
        s2(), n2 && n2(), e2.owner && e2.stop();
      });
    }
    sortNodePosition(t10) {
      return this.current && this.sortInstanceNodePosition && this.type === t10.type ? this.sortInstanceNodePosition(this.current, t10.current) : 0;
    }
    updateFeatures() {
      let t10 = "animation";
      for (t10 in tX) {
        let e2 = tX[t10];
        if (!e2) continue;
        let { isEnabled: i2, Feature: n2 } = e2;
        if (!this.features[t10] && n2 && i2(this.props) && (this.features[t10] = new n2(this)), this.features[t10]) {
          let e3 = this.features[t10];
          e3.isMounted ? e3.update() : (e3.mount(), e3.isMounted = true);
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, r.J)();
    }
    getStaticValue(t10) {
      return this.latestValues[t10];
    }
    setStaticValue(t10, e2) {
      this.latestValues[t10] = e2;
    }
    update(t10, e2) {
      (t10.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t10, this.prevPresenceContext = this.presenceContext, this.presenceContext = e2;
      for (let e3 = 0; e3 < tH.length; e3++) {
        let i2 = tH[e3];
        this.propEventSubscriptions[i2] && (this.propEventSubscriptions[i2](), delete this.propEventSubscriptions[i2]);
        let n2 = t10["on" + i2];
        n2 && (this.propEventSubscriptions[i2] = this.on(i2, n2));
      }
      this.prevMotionValues = (function(t11, e3, i2) {
        for (let n2 in e3) {
          let r2 = e3[n2], o2 = i2[n2];
          if ((0, s.f)(r2)) t11.addValue(n2, r2);
          else if ((0, s.f)(o2)) t11.addValue(n2, tR(r2, { owner: t11 }));
          else if (o2 !== r2) if (t11.hasValue(n2)) {
            let e4 = t11.getValue(n2);
            true === e4.liveStyle ? e4.jump(r2) : e4.hasAnimated || e4.set(r2);
          } else {
            let e4 = t11.getStaticValue(n2);
            t11.addValue(n2, tR(void 0 !== e4 ? e4 : r2, { owner: t11 }));
          }
        }
        for (let n2 in i2) void 0 === e3[n2] && t11.removeValue(n2);
        return e3;
      })(this, this.scrapeMotionValuesFromProps(t10, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(t10) {
      return this.props.variants ? this.props.variants[t10] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
    }
    addVariantChild(t10) {
      let e2 = this.getClosestVariantNode();
      if (e2) return e2.variantChildren && e2.variantChildren.add(t10), () => e2.variantChildren.delete(t10);
    }
    addValue(t10, e2) {
      let i2 = this.values.get(t10);
      e2 !== i2 && (i2 && this.removeValue(t10), this.bindToMotionValue(t10, e2), this.values.set(t10, e2), this.latestValues[t10] = e2.get());
    }
    removeValue(t10) {
      this.values.delete(t10);
      let e2 = this.valueSubscriptions.get(t10);
      e2 && (e2(), this.valueSubscriptions.delete(t10)), delete this.latestValues[t10], this.removeValueFromRenderState(t10, this.renderState);
    }
    hasValue(t10) {
      return this.values.has(t10);
    }
    getValue(t10, e2) {
      if (this.props.values && this.props.values[t10]) return this.props.values[t10];
      let i2 = this.values.get(t10);
      return void 0 === i2 && void 0 !== e2 && (i2 = tR(null === e2 ? void 0 : e2, { owner: this }), this.addValue(t10, i2)), i2;
    }
    readValue(t10, e2) {
      let i2 = void 0 === this.latestValues[t10] && this.current ? this.getBaseTargetFromProps(this.props, t10) ?? this.readValueFromInstance(this.current, t10, this.options) : this.latestValues[t10];
      if (null != i2) {
        let n2, r2;
        if ("string" == typeof i2 && (n2 = i2, /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n2) || (r2 = i2, /^0[^.\s]+$/u.test(r2)))) i2 = parseFloat(i2);
        else {
          let n3;
          n3 = i2, !tD.find(u(n3)) && K.u.test(e2) && (i2 = te(t10, e2));
        }
        this.setBaseTarget(t10, (0, s.f)(i2) ? i2.get() : i2);
      }
      return (0, s.f)(i2) ? i2.get() : i2;
    }
    setBaseTarget(t10, e2) {
      this.baseTarget[t10] = e2;
    }
    getBaseTarget(t10) {
      let e2, { initial: i2 } = this.props;
      if ("string" == typeof i2 || "object" == typeof i2) {
        let n3 = tY(this.props, i2, this.presenceContext?.custom);
        n3 && (e2 = n3[t10]);
      }
      if (i2 && void 0 !== e2) return e2;
      let n2 = this.getBaseTargetFromProps(this.props, t10);
      return void 0 === n2 || (0, s.f)(n2) ? void 0 !== this.initialValues[t10] && void 0 === e2 ? void 0 : this.baseTarget[t10] : n2;
    }
    on(t10, e2) {
      return this.events[t10] || (this.events[t10] = new tl()), this.events[t10].add(e2);
    }
    notify(t10, ...e2) {
      this.events[t10] && this.events[t10].notify(...e2);
    }
    scheduleRenderMicrotask() {
      tA.render(this.render);
    }
  }
  t.s(["F", 0, tZ, "k", 0, function() {
    return tX;
  }, "Y", 0, function(t10) {
    tX = t10;
  }], 752611);
  class tG extends tZ {
    constructor() {
      super(...arguments), this.KeyframeResolver = tn;
    }
    sortInstanceNodePosition(t10, e2) {
      return 2 & t10.compareDocumentPosition(e2) ? 1 : -1;
    }
    getBaseTargetFromProps(t10, e2) {
      let i2 = t10.style;
      return i2 ? i2[e2] : void 0;
    }
    removeValueFromRenderState(t10, { vars: e2, style: i2 }) {
      delete e2[t10], delete i2[t10];
    }
    handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      let { children: t10 } = this.props;
      (0, s.f)(t10) && (this.childSubscription = t10.on("change", (t11) => {
        this.current && (this.current.textContent = `${t11}`);
      }));
    }
  }
  function tK(t10) {
    return t10.replace(/([A-Z])/g, (t11) => `-${t11.toLowerCase()}`);
  }
  t.s(["f", 0, tK], 855752);
  let tJ = (t10, e2) => e2 && "number" == typeof t10 ? e2.transform(t10) : t10;
  var tQ = t.i(752203);
  let t0 = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, t1 = i.$.length;
  function t2(t10, e2, n2) {
    let { style: r2, vars: s2, transformOrigin: o2 } = t10, a2 = false, l2 = false;
    for (let t11 in e2) {
      let n3 = e2[t11];
      if (i.P.has(t11)) {
        a2 = true;
        continue;
      }
      if (m(t11)) {
        s2[t11] = n3;
        continue;
      }
      {
        let e3 = tJ(n3, tQ.f[t11]);
        t11.startsWith("origin") ? (l2 = true, o2[t11] = e3) : r2[t11] = e3;
      }
    }
    if (!e2.transform && (a2 || n2 ? r2.transform = (function(t11, e3, n3) {
      let r3 = "", s3 = true;
      for (let o3 = 0; o3 < t1; o3++) {
        let a3 = i.$[o3], l3 = t11[a3];
        if (void 0 === l3) continue;
        let u2 = true;
        if ("number" == typeof l3) u2 = l3 === +!!a3.startsWith("scale");
        else {
          let t12 = parseFloat(l3);
          u2 = a3.startsWith("scale") ? 1 === t12 : 0 === t12;
        }
        if (!u2 || n3) {
          let t12 = tJ(l3, tQ.f[a3]);
          if (!u2) {
            s3 = false;
            let e4 = t0[a3] || a3;
            r3 += `${e4}(${t12}) `;
          }
          n3 && (e3[a3] = t12);
        }
      }
      return r3 = r3.trim(), n3 ? r3 = n3(e3, s3 ? "" : r3) : s3 && (r3 = "none"), r3;
    })(e2, t10.transform, n2) : r2.transform && (r2.transform = "none")), l2) {
      let { originX: t11 = "50%", originY: e3 = "50%", originZ: i2 = 0 } = o2;
      r2.transformOrigin = `${t11} ${e3} ${i2}`;
    }
  }
  t.s(["f", 0, t2], 430384);
  let t5 = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, t9 = { offset: "strokeDashoffset", array: "strokeDasharray" }, t3 = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
  function t6(t10, { attrX: e2, attrY: i2, attrScale: n2, pathLength: r2, pathSpacing: s2 = 1, pathOffset: o2 = 0, ...a2 }, l2, u2, h2) {
    if (t2(t10, a2, u2), l2) {
      t10.style.viewBox && (t10.attrs.viewBox = t10.style.viewBox);
      return;
    }
    t10.attrs = t10.style, t10.style = {};
    let { attrs: c2, style: d2 } = t10;
    for (let t11 of (c2.transform && (d2.transform = c2.transform, delete c2.transform), (d2.transform || c2.transformOrigin) && (d2.transformOrigin = c2.transformOrigin ?? "50% 50%", delete c2.transformOrigin), d2.transform && (d2.transformBox = h2?.transformBox ?? "fill-box", delete c2.transformBox), t3)) void 0 !== c2[t11] && (d2[t11] = c2[t11], delete c2[t11]);
    void 0 !== e2 && (c2.x = e2), void 0 !== i2 && (c2.y = i2), void 0 !== n2 && (c2.scale = n2), void 0 !== r2 && (function(t11, e3, i3 = 1, n3 = 0, r3 = true) {
      t11.pathLength = 1;
      let s3 = r3 ? t5 : t9;
      t11[s3.offset] = `${-n3}`, t11[s3.array] = `${e3} ${i3}`;
    })(c2, r2, s2, o2, false);
  }
  t.s(["f", 0, t6], 39001);
  let t8 = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]), t4 = (t10) => "string" == typeof t10 && "svg" === t10.toLowerCase();
  function t7(t10, { style: e2, vars: i2 }, n2, r2) {
    let s2, o2 = t10.style;
    for (s2 in e2) o2[s2] = e2[s2];
    for (s2 in r2?.applyProjectionStyles(o2, n2), i2) o2.setProperty(s2, i2[s2]);
  }
  function et(t10, e2) {
    return e2.max === e2.min ? 0 : t10 / (e2.max - e2.min) * 100;
  }
  t.s(["f", 0, t4], 364510);
  let ee = { correct: (t10, e2) => {
    if (!e2.target) return t10;
    if ("string" == typeof t10) if (!l.L.test(t10)) return t10;
    else t10 = parseFloat(t10);
    let i2 = et(t10, e2.target.x), n2 = et(t10, e2.target.y);
    return `${i2}% ${n2}%`;
  } }, ei = (t10, e2, i2) => t10 + (e2 - t10) * i2;
  t.s(["f", 0, ei], 714517);
  let en = { borderRadius: { ...ee, applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] }, borderTopLeftRadius: ee, borderTopRightRadius: ee, borderBottomLeftRadius: ee, borderBottomRightRadius: ee, boxShadow: { correct: (t10, { treeScale: e2, projectionDelta: i2 }) => {
    let n2 = K.u.parse(t10);
    if (n2.length > 5) return t10;
    let r2 = K.u.createTransformer(t10), s2 = +("number" != typeof n2[0]), o2 = i2.x.scale * e2.x, a2 = i2.y.scale * e2.y;
    n2[0 + s2] /= o2, n2[1 + s2] /= a2;
    let l2 = ei(o2, a2, 0.5);
    return "number" == typeof n2[2 + s2] && (n2[2 + s2] /= l2), "number" == typeof n2[3 + s2] && (n2[3 + s2] /= l2), r2(n2);
  } } };
  function er(t10, { layout: e2, layoutId: n2 }) {
    return i.P.has(t10) || t10.startsWith("origin") || (e2 || void 0 !== n2) && (!!en[t10] || "opacity" === t10);
  }
  function es(t10, e2, i2) {
    let n2 = t10.style, r2 = e2?.style, o2 = {};
    if (!n2) return o2;
    for (let e3 in n2) ((0, s.f)(n2[e3]) || r2 && (0, s.f)(r2[e3]) || er(e3, t10) || i2?.getValue(e3)?.liveStyle !== void 0) && (o2[e3] = n2[e3]);
    return o2;
  }
  function eo(t10, e2, n2) {
    let r2 = es(t10, e2, n2);
    for (let n3 in t10) ((0, s.f)(t10[n3]) || (0, s.f)(e2[n3])) && (r2[-1 !== i.$.indexOf(n3) ? "attr" + n3.charAt(0).toUpperCase() + n3.substring(1) : n3] = t10[n3]);
    return r2;
  }
  t.s(["f", 0, en], 962733), t.s(["f", 0, er], 286970), t.s(["f", 0, es], 593670), t.s(["f", 0, eo], 18128);
  class ea extends tG {
    constructor() {
      super(...arguments), this.type = "svg", this.isSVGTag = false, this.measureInstanceViewportBox = r.J;
    }
    getBaseTargetFromProps(t10, e2) {
      return t10[e2];
    }
    readValueFromInstance(t10, e2) {
      if (i.P.has(e2)) {
        let t11 = (0, n.f)(e2);
        return t11 && t11.default || 0;
      }
      return e2 = t8.has(e2) ? e2 : tK(e2), t10.getAttribute(e2);
    }
    scrapeMotionValuesFromProps(t10, e2, i2) {
      return eo(t10, e2, i2);
    }
    build(t10, e2, i2) {
      t6(t10, e2, this.isSVGTag, i2.transformTemplate, i2.style);
    }
    renderInstance(t10, e2, i2, n2) {
      for (let i3 in t7(t10, e2, void 0, n2), e2.attrs) t10.setAttribute(t8.has(i3) ? i3 : tK(i3), e2.attrs[i3]);
    }
    mount(t10) {
      this.isSVGTag = t4(t10.tagName), super.mount(t10);
    }
  }
  function el({ top: t10, left: e2, right: i2, bottom: n2 }) {
    return { x: { min: e2, max: i2 }, y: { min: t10, max: n2 } };
  }
  function eu(t10, e2) {
    if (!e2) return t10;
    let i2 = e2({ x: t10.left, y: t10.top }), n2 = e2({ x: t10.right, y: t10.bottom });
    return { top: i2.y, left: i2.x, bottom: n2.y, right: n2.x };
  }
  function eh(t10) {
    return void 0 === t10 || 1 === t10;
  }
  function ec({ scale: t10, scaleX: e2, scaleY: i2 }) {
    return !eh(t10) || !eh(e2) || !eh(i2);
  }
  function ed(t10) {
    return ec(t10) || ef(t10) || t10.z || t10.rotate || t10.rotateX || t10.rotateY || t10.skewX || t10.skewY;
  }
  function ef(t10) {
    var e2, i2;
    return (e2 = t10.x) && "0%" !== e2 || (i2 = t10.y) && "0%" !== i2;
  }
  t.s(["f", 0, ea], 308392);
  function ep(t10, e2, i2) {
    return i2 + e2 * (t10 - i2);
  }
  function em(t10, e2, i2, n2, r2) {
    return void 0 !== r2 && (t10 = ep(t10, r2, n2)), ep(t10, i2, n2) + e2;
  }
  function ev(t10, e2 = 0, i2 = 1, n2, r2) {
    t10.min = em(t10.min, e2, i2, n2, r2), t10.max = em(t10.max, e2, i2, n2, r2);
  }
  function ey(t10, { x: e2, y: i2 }) {
    ev(t10.x, e2.translate, e2.scale, e2.originPoint), ev(t10.y, i2.translate, i2.scale, i2.originPoint);
  }
  function eg(t10, e2) {
    t10.min += e2, t10.max += e2;
  }
  function ew(t10, e2, i2, n2, r2 = 0.5) {
    let s2 = ei(t10.min, t10.max, r2);
    ev(t10, e2, i2, s2, n2);
  }
  function eb(t10, e2) {
    return "string" == typeof t10 ? parseFloat(t10) / 100 * (e2.max - e2.min) : t10;
  }
  function ex(t10, e2, i2) {
    let n2 = i2 ?? t10;
    ew(t10.x, eb(e2.x, n2.x), e2.scaleX, e2.scale, e2.originX), ew(t10.y, eb(e2.y, n2.y), e2.scaleY, e2.scale, e2.originY);
  }
  function eT(t10, e2) {
    return el(eu(t10.getBoundingClientRect(), e2));
  }
  t.s(["X", 0, el, "I", 0, function({ x: t10, y: e2 }) {
    return { top: e2.min, right: t10.max, bottom: e2.max, left: t10.min };
  }, "K", 0, eu], 186288), t.s(["k", 0, ef, "N", 0, ec, "u", 0, ed], 628403), t.s(["z", 0, ey, "w", 0, function(t10, e2, i2, n2 = false) {
    let r2, s2, o2 = i2.length;
    if (o2) {
      e2.x = e2.y = 1;
      for (let a2 = 0; a2 < o2; a2++) {
        s2 = (r2 = i2[a2]).projectionDelta;
        let { visualElement: o3 } = r2.options;
        (!o3 || !o3.props.style || "contents" !== o3.props.style.display) && (n2 && r2.options.layoutScroll && r2.scroll && r2 !== r2.root && (eg(t10.x, -r2.scroll.offset.x), eg(t10.y, -r2.scroll.offset.y)), s2 && (e2.x *= s2.x.scale, e2.y *= s2.y.scale, ey(t10, s2)), n2 && ed(r2.latestValues) && ex(t10, r2.latestValues, r2.layout?.layoutBox));
      }
      e2.x < 1.0000000000001 && e2.x > 0.999999999999 && (e2.x = 1), e2.y < 1.0000000000001 && e2.y > 0.999999999999 && (e2.y = 1);
    }
  }, "_", 0, ep, "k", 0, ex, "i", 0, eg], 905220), t.s(["r", 0, function(t10, e2, i2) {
    let n2 = eT(t10, i2), { scroll: r2 } = e2;
    return r2 && (eg(n2.x, r2.offset.x), eg(n2.y, r2.offset.y)), n2;
  }, "I", 0, eT], 264346);
  class eS extends tG {
    constructor() {
      super(...arguments), this.type = "html", this.renderInstance = t7;
    }
    readValueFromInstance(t10, e2) {
      if (i.P.has(e2)) return this.projection?.isProjecting ? M(e2) : ((t11, e3) => {
        let { transform: i2 = "none" } = getComputedStyle(t11);
        return C(i2, e3);
      })(t10, e2);
      {
        let i2 = window.getComputedStyle(t10), n2 = (m(e2) ? i2.getPropertyValue(e2) : i2[e2]) || 0;
        return "string" == typeof n2 ? n2.trim() : n2;
      }
    }
    measureInstanceViewportBox(t10, { transformPagePoint: e2 }) {
      return eT(t10, e2);
    }
    build(t10, e2, i2) {
      t2(t10, e2, i2.transformTemplate);
    }
    scrapeMotionValuesFromProps(t10, e2, i2) {
      return es(t10, e2, i2);
    }
  }
  t.s(["f", 0, eS], 176537);
  var eP = t.i(191788);
  let ek = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
  function eA(t10) {
    if ("string" != typeof t10 || t10.includes("-")) ;
    else if (ek.indexOf(t10) > -1 || /[A-Z]/u.test(t10)) return true;
    return false;
  }
  t.s(["f", 0, eA], 304606), t.s(["f", 0, (t10, e2) => e2.isSVG ?? eA(t10) ? new ea(e2) : new eS(e2, { allowProjection: t10 !== eP.Fragment })], 414503);
}, 938777, 715906, 4065, (t) => {
  "use strict";
  var e = t.i(20086), i = t.i(191788), n = t.i(490768), r = t.i(351960), s = t.i(839761), o = t.i(304606);
  t.s(["f", 0, function(t2, a2, l, { latestValues: u }, h, c = false, d) {
    let f = (d ?? (0, o.f)(t2) ? r.f : n.H)(a2, u, h, t2), p = (0, s.T)(a2, "string" == typeof t2, c), m = t2 !== i.Fragment ? { ...p, ...f, ref: l } : {}, { children: v } = a2, y = (0, i.useMemo)(() => (0, e.f)(v) ? v.get() : v, [v]);
    return (0, i.createElement)(t2, { ...m, children: y });
  }], 938777);
  var a = t.i(593670);
  t.s(["f", () => a.f], 715906), t.s(["f", 0, function(t2) {
    return (0, e.f)(t2) ? t2.get() : t2;
  }], 4065);
}, 839761, (t) => {
  "use strict";
  var e = t.i(20086);
  let i = /* @__PURE__ */ new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
  function n(t2) {
    return t2.startsWith("while") || t2.startsWith("drag") && "draggable" !== t2 || t2.startsWith("layout") || t2.startsWith("onTap") || t2.startsWith("onPan") || t2.startsWith("onLayout") || i.has(t2);
  }
  let r = (t2) => !n(t2);
  function s(t2) {
    "function" == typeof t2 && (r = (e2) => e2.startsWith("on") ? !n(e2) : t2(e2));
  }
  try {
    s(t.r(687897).default);
  } catch {
  }
  t.s(["T", 0, function(t2, i2, s2) {
    let o = {};
    for (let a in t2) ("values" !== a || "object" != typeof t2.values) && !(0, e.f)(t2[a]) && (r(a) || true === s2 && n(a) || !i2 && !n(a) || t2.draggable && a.startsWith("onDrag")) && (o[a] = t2[a]);
    return o;
  }, "P", 0, s], 839761);
}, 918110, 661080, 183896, 299991, 981103, 207572, 849398, 422469, 243392, (t) => {
  "use strict";
  var e = t.i(715906), i = t.i(4065), n = t.i(41438), r = t.i(101480), s = t.i(895768), o = t.i(191788), a = t.i(464357), l = t.i(362946), u = t.i(357126);
  let h = (t2) => (e2, h2) => {
    let c2 = (0, o.useContext)(a.f), d2 = (0, o.useContext)(l.f), f2 = () => (function({ scrapeMotionValuesFromProps: t3, createRenderState: e3 }, o2, a2, l2) {
      return { latestValues: (function(t4, e4, o3, a3) {
        let l3 = {}, u2 = a3(t4, {});
        for (let t5 in u2) l3[t5] = (0, i.f)(u2[t5]);
        let { initial: h3, animate: c3 } = t4, d3 = (0, n.m)(t4), f3 = (0, n.I)(t4);
        e4 && f3 && !d3 && false !== t4.inherit && (void 0 === h3 && (h3 = e4.initial), void 0 === c3 && (c3 = e4.animate));
        let p2 = !!o3 && false === o3.initial, m2 = (p2 = p2 || false === h3) ? c3 : h3;
        if (m2 && "boolean" != typeof m2 && !(0, r.f)(m2)) {
          let e5 = Array.isArray(m2) ? m2 : [m2];
          for (let i2 = 0; i2 < e5.length; i2++) {
            let n2 = (0, s.f)(t4, e5[i2]);
            if (n2) {
              let { transitionEnd: t5, transition: e6, ...i3 } = n2;
              for (let t6 in i3) {
                let e7 = i3[t6];
                if (Array.isArray(e7)) {
                  let t7 = p2 ? e7.length - 1 : 0;
                  e7 = e7[t7];
                }
                null !== e7 && (l3[t6] = e7);
              }
              for (let e7 in t5) l3[e7] = t5[e7];
            }
          }
        }
        return l3;
      })(o2, a2, l2, t3), renderState: e3() };
    })(t2, e2, c2, d2);
    return h2 ? f2() : (0, u.f)(f2);
  };
  var c = t.i(428235);
  let d = h({ scrapeMotionValuesFromProps: e.f, createRenderState: c.f });
  t.s(["f", 0, d], 918110);
  var f = t.i(18128), f = f, p = t.i(189124);
  let m = h({ scrapeMotionValuesFromProps: f.f, createRenderState: p.f });
  t.s(["f", 0, m], 661080);
  var v = t.i(752611);
  let y = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] }, g = false;
  function w() {
    return !(function() {
      if (g) return;
      let t2 = {};
      for (let e2 in y) t2[e2] = { isEnabled: (t3) => y[e2].some((e3) => !!t3[e3]) };
      (0, v.Y)(t2), g = true;
    })(), (0, v.k)();
  }
  t.s(["f", 0, w], 183896), t.s(["f", 0, function(t2) {
    let e2 = w();
    for (let i2 in t2) e2[i2] = { ...e2[i2], ...t2[i2] };
    (0, v.Y)(e2);
  }], 299991);
  let b = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
  t.s(["f", 0, b], 981103), t.s(["f", 0, function(t2, e2, i2) {
    let n2 = (0, o.useRef)(i2);
    (0, o.useInsertionEffect)(() => {
      n2.current = i2;
    });
    let r2 = (0, o.useRef)(null);
    return (0, o.useCallback)((i3) => {
      i3 && t2.onMount?.(i3);
      let s2 = n2.current;
      if ("function" == typeof s2) if (i3) {
        let t3 = s2(i3);
        "function" == typeof t3 && (r2.current = t3);
      } else r2.current ? (r2.current(), r2.current = null) : s2(i3);
      else s2 && (s2.current = i3);
      e2 && (i3 ? e2.mount(i3) : e2.unmount());
    }, [e2]);
  }], 207572);
  let x = "data-" + (0, t.i(855752).f)("framerAppearId");
  t.s(["f", 0, x], 849398);
  let T = (0, o.createContext)({});
  t.s(["f", 0, T], 422469), t.s(["f", 0, function(t2) {
    return t2 && "object" == typeof t2 && Object.prototype.hasOwnProperty.call(t2, "current");
  }], 243392);
}, 357126, (t) => {
  "use strict";
  var e = t.i(191788);
  t.s(["f", 0, function(t2) {
    let i = (0, e.useRef)(null);
    return null === i.current && (i.current = t2()), i.current;
  }]);
}, 39016, (t) => {
  "use strict";
  var e = t.i(191788);
  let i = "u" > typeof window ? e.useLayoutEffect : e.useEffect;
  t.s(["f", 0, i], 39016);
}, 120369, (t) => {
  "use strict";
  t.s(["f", 0, function(t2, e) {
    if (t2?.inherit && e) {
      let { inherit: i, ...n } = t2;
      return { ...e, ...n };
    }
    return t2;
  }]);
}, 810680, 769950, 609207, 226321, 902551, 106069, 908173, 99859, 645904, 367006, 201551, 752203, 435847, 380789, (t) => {
  "use strict";
  let e = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], i = new Set(e);
  t.s(["$", 0, e, "P", 0, i], 810680);
  let n = (t2, e2, i2) => i2 > e2 ? e2 : i2 < t2 ? t2 : i2;
  t.s(["f", 0, n], 769950);
  let r = { test: (t2) => "number" == typeof t2, parse: parseFloat, transform: (t2) => t2 }, s = { ...r, transform: (t2) => n(0, 1, t2) }, o = { ...r, default: 1 };
  t.s(["_", 0, s, "H", 0, r, "Z", 0, o], 609207);
  let a = (t2) => Math.round(1e5 * t2) / 1e5, l = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu, u = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, h = (t2, e2) => (i2) => !!("string" == typeof i2 && u.test(i2) && i2.startsWith(t2) || e2 && null != i2 && Object.prototype.hasOwnProperty.call(i2, e2)), c = (t2, e2, i2) => (n2) => {
    if ("string" != typeof n2) return n2;
    let [r2, s2, o2, a2] = n2.match(l);
    return { [t2]: parseFloat(r2), [e2]: parseFloat(s2), [i2]: parseFloat(o2), alpha: void 0 !== a2 ? parseFloat(a2) : 1 };
  }, d = { ...r, transform: (t2) => Math.round(n(0, 255, t2)) }, f = { test: h("rgb", "red"), parse: c("red", "green", "blue"), transform: ({ red: t2, green: e2, blue: i2, alpha: n2 = 1 }) => "rgba(" + d.transform(t2) + ", " + d.transform(e2) + ", " + d.transform(i2) + ", " + a(s.transform(n2)) + ")" };
  t.s(["f", 0, f], 226321);
  let p = { test: h("#"), parse: function(t2) {
    let e2 = "", i2 = "", n2 = "", r2 = "";
    return t2.length > 5 ? (e2 = t2.substring(1, 3), i2 = t2.substring(3, 5), n2 = t2.substring(5, 7), r2 = t2.substring(7, 9)) : (e2 = t2.substring(1, 2), i2 = t2.substring(2, 3), n2 = t2.substring(3, 4), r2 = t2.substring(4, 5), e2 += e2, i2 += i2, n2 += n2, r2 += r2), { red: parseInt(e2, 16), green: parseInt(i2, 16), blue: parseInt(n2, 16), alpha: r2 ? parseInt(r2, 16) / 255 : 1 };
  }, transform: f.transform };
  t.s(["f", 0, p], 902551);
  let m = (t2) => ({ test: (e2) => "string" == typeof e2 && e2.endsWith(t2) && 1 === e2.split(" ").length, parse: parseFloat, transform: (e2) => `${e2}${t2}` }), v = m("deg"), y = m("%"), g = m("px"), w = m("vh"), b = m("vw"), x = { ...y, parse: (t2) => y.parse(t2) / 100, transform: (t2) => y.transform(100 * t2) };
  t.s(["b", 0, v, "U", 0, y, "v", 0, x, "L", 0, g, "a", 0, w, "$", 0, b], 106069);
  let T = { test: h("hsl", "hue"), parse: c("hue", "saturation", "lightness"), transform: ({ hue: t2, saturation: e2, lightness: i2, alpha: n2 = 1 }) => "hsla(" + Math.round(t2) + ", " + y.transform(a(e2)) + ", " + y.transform(a(i2)) + ", " + a(s.transform(n2)) + ")" };
  t.s(["f", 0, T], 908173);
  let S = { test: (t2) => f.test(t2) || p.test(t2) || T.test(t2), parse: (t2) => f.test(t2) ? f.parse(t2) : T.test(t2) ? T.parse(t2) : p.parse(t2), transform: (t2) => "string" == typeof t2 ? t2 : t2.hasOwnProperty("red") ? f.transform(t2) : T.transform(t2), getAnimatableNone: (t2) => {
    let e2 = S.parse(t2);
    return e2.alpha = 0, S.transform(e2);
  } };
  t.s(["f", 0, S], 99859);
  let P = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, k = "number", A = "color", E = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
  function M(t2) {
    let e2 = t2.toString(), i2 = [], n2 = { color: [], number: [], var: [] }, r2 = [], s2 = 0, o2 = e2.replace(E, (t3) => (S.test(t3) ? (n2.color.push(s2), r2.push(A), i2.push(S.parse(t3))) : t3.startsWith("var(") ? (n2.var.push(s2), r2.push("var"), i2.push(t3)) : (n2.number.push(s2), r2.push(k), i2.push(parseFloat(t3))), ++s2, "${}")).split("${}");
    return { values: i2, split: o2, indexes: n2, types: r2 };
  }
  function C({ split: t2, types: e2 }) {
    let i2 = t2.length;
    return (n2) => {
      let r2 = "";
      for (let s2 = 0; s2 < i2; s2++) if (r2 += t2[s2], void 0 !== n2[s2]) {
        let t3 = e2[s2];
        t3 === k ? r2 += a(n2[s2]) : t3 === A ? r2 += S.transform(n2[s2]) : r2 += n2[s2];
      }
      return r2;
    };
  }
  let V = { test: function(t2) {
    return isNaN(t2) && "string" == typeof t2 && (t2.match(l)?.length || 0) + (t2.match(P)?.length || 0) > 0;
  }, parse: function(t2) {
    return M(t2).values;
  }, createTransformer: function(t2) {
    return C(M(t2));
  }, getAnimatableNone: function(t2) {
    let e2 = M(t2);
    return C(e2)(e2.values.map((t3, i2) => ((t4, e3) => "number" == typeof t4 ? e3?.trim().endsWith("/") ? t4 : 0 : "number" == typeof t4 ? 0 : S.test(t4) ? S.getAnimatableNone(t4) : t4)(t3, e2.split[i2])));
  } };
  t.s(["L", 0, M, "u", 0, V], 645904);
  let j = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
  function R(t2) {
    let [e2, i2] = t2.slice(0, -1).split("(");
    if ("drop-shadow" === e2) return t2;
    let [n2] = i2.match(l) || [];
    if (!n2) return t2;
    let r2 = i2.replace(n2, ""), s2 = +!!j.has(e2);
    return n2 !== i2 && (s2 *= 100), e2 + "(" + s2 + r2 + ")";
  }
  let D = /\b([a-z-]*)\(.*?\)/gu, L = { ...V, getAnimatableNone: (t2) => {
    let e2 = t2.match(D);
    return e2 ? e2.map(R).join(" ") : t2;
  } };
  t.s(["f", 0, L], 367006);
  let B = { ...V, getAnimatableNone: (t2) => {
    let e2 = V.parse(t2);
    return V.createTransformer(t2)(e2.map((t3) => "number" == typeof t3 ? 0 : "object" == typeof t3 ? { ...t3, alpha: 1 } : t3));
  } };
  t.s(["f", 0, B], 201551);
  let I = { ...r, transform: Math.round }, O = { borderWidth: g, borderTopWidth: g, borderRightWidth: g, borderBottomWidth: g, borderLeftWidth: g, borderRadius: g, borderTopLeftRadius: g, borderTopRightRadius: g, borderBottomRightRadius: g, borderBottomLeftRadius: g, width: g, maxWidth: g, height: g, maxHeight: g, top: g, right: g, bottom: g, left: g, inset: g, insetBlock: g, insetBlockStart: g, insetBlockEnd: g, insetInline: g, insetInlineStart: g, insetInlineEnd: g, padding: g, paddingTop: g, paddingRight: g, paddingBottom: g, paddingLeft: g, paddingBlock: g, paddingBlockStart: g, paddingBlockEnd: g, paddingInline: g, paddingInlineStart: g, paddingInlineEnd: g, margin: g, marginTop: g, marginRight: g, marginBottom: g, marginLeft: g, marginBlock: g, marginBlockStart: g, marginBlockEnd: g, marginInline: g, marginInlineStart: g, marginInlineEnd: g, fontSize: g, backgroundPositionX: g, backgroundPositionY: g, rotate: v, rotateX: v, rotateY: v, rotateZ: v, scale: o, scaleX: o, scaleY: o, scaleZ: o, skew: v, skewX: v, skewY: v, distance: g, translateX: g, translateY: g, translateZ: g, x: g, y: g, z: g, perspective: g, transformPerspective: g, opacity: s, originX: x, originY: x, originZ: g, zIndex: I, fillOpacity: s, strokeOpacity: s, numOctaves: I };
  t.s(["f", 0, O], 752203);
  let F = { ...O, color: S, backgroundColor: S, outlineColor: S, fill: S, stroke: S, borderColor: S, borderTopColor: S, borderRightColor: S, borderBottomColor: S, borderLeftColor: S, filter: L, WebkitFilter: L, mask: B, WebkitMask: B };
  t.s(["f", 0, (t2) => F[t2]], 435847);
  let N = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), $ = () => ({ min: 0, max: 0 });
  t.s(["J", 0, () => ({ x: $(), y: $() }), "$", 0, () => ({ x: N(), y: N() })], 380789);
}, 476173, (t) => {
  "use strict";
  var e = t.i(463296);
  t.s(["f", 0, function(t2) {
    return (0, e.f)(t2) && "offsetHeight" in t2 && !("ownerSVGElement" in t2);
  }]);
}, 20086, (t) => {
  "use strict";
  t.s(["f", 0, (t2) => !!(t2 && t2.getVelocity)]);
}, 463296, (t) => {
  "use strict";
  t.s(["f", 0, function(t2) {
    return "object" == typeof t2 && null !== t2;
  }]);
}, 689158, (t, e, i) => {
  var n = "u" > typeof Element, r = "function" == typeof Map, s = "function" == typeof Set, o = "function" == typeof ArrayBuffer && !!ArrayBuffer.isView;
  e.exports = function(t2, e2) {
    try {
      return (function t3(e3, i2) {
        if (e3 === i2) return true;
        if (e3 && i2 && "object" == typeof e3 && "object" == typeof i2) {
          var a, l, u, h;
          if (e3.constructor !== i2.constructor) return false;
          if (Array.isArray(e3)) {
            if ((a = e3.length) != i2.length) return false;
            for (l = a; 0 != l--; ) if (!t3(e3[l], i2[l])) return false;
            return true;
          }
          if (r && e3 instanceof Map && i2 instanceof Map) {
            if (e3.size !== i2.size) return false;
            for (h = e3.entries(); !(l = h.next()).done; ) if (!i2.has(l.value[0])) return false;
            for (h = e3.entries(); !(l = h.next()).done; ) if (!t3(l.value[1], i2.get(l.value[0]))) return false;
            return true;
          }
          if (s && e3 instanceof Set && i2 instanceof Set) {
            if (e3.size !== i2.size) return false;
            for (h = e3.entries(); !(l = h.next()).done; ) if (!i2.has(l.value[0])) return false;
            return true;
          }
          if (o && ArrayBuffer.isView(e3) && ArrayBuffer.isView(i2)) {
            if ((a = e3.length) != i2.length) return false;
            for (l = a; 0 != l--; ) if (e3[l] !== i2[l]) return false;
            return true;
          }
          if (e3.constructor === RegExp) return e3.source === i2.source && e3.flags === i2.flags;
          if (e3.valueOf !== Object.prototype.valueOf && "function" == typeof e3.valueOf && "function" == typeof i2.valueOf) return e3.valueOf() === i2.valueOf();
          if (e3.toString !== Object.prototype.toString && "function" == typeof e3.toString && "function" == typeof i2.toString) return e3.toString() === i2.toString();
          if ((a = (u = Object.keys(e3)).length) !== Object.keys(i2).length) return false;
          for (l = a; 0 != l--; ) if (!Object.prototype.hasOwnProperty.call(i2, u[l])) return false;
          if (n && e3 instanceof Element) return false;
          for (l = a; 0 != l--; ) if (("_owner" !== u[l] && "__v" !== u[l] && "__o" !== u[l] || !e3.$$typeof) && !t3(e3[u[l]], i2[u[l]])) return false;
          return true;
        }
        return e3 != e3 && i2 != i2;
      })(t2, e2);
    } catch (t3) {
      if ((t3.message || "").match(/stack|recursion/i)) return console.warn("react-fast-compare cannot handle circular refs"), false;
      throw t3;
    }
  };
}, 783204, (t, e, i) => {
  !(function(n) {
    "use strict";
    var r = "function", s = "undefined", o = "object", a = "string", l = "major", u = "model", h = "name", c = "type", d = "vendor", f = "version", p = "architecture", m = "console", v = "mobile", y = "tablet", g = "smarttv", w = "wearable", b = "embedded", x = "Amazon", T = "Apple", S = "ASUS", P = "BlackBerry", k = "Browser", A = "Chrome", E = "Firefox", M = "Google", C = "Huawei", V = "Microsoft", j = "Motorola", R = "Opera", D = "Samsung", L = "Sharp", B = "Sony", I = "Xiaomi", O = "Zebra", F = "Facebook", N = "Chromium OS", $ = "Mac OS", U = " Browser", _ = function(t2, e2) {
      var i2 = {};
      for (var n2 in t2) e2[n2] && e2[n2].length % 2 == 0 ? i2[n2] = e2[n2].concat(t2[n2]) : i2[n2] = t2[n2];
      return i2;
    }, z = function(t2) {
      for (var e2 = {}, i2 = 0; i2 < t2.length; i2++) e2[t2[i2].toUpperCase()] = t2[i2];
      return e2;
    }, W = function(t2, e2) {
      return typeof t2 === a && -1 !== q(e2).indexOf(q(t2));
    }, q = function(t2) {
      return t2.toLowerCase();
    }, Y = function(t2, e2) {
      if (typeof t2 === a) return t2 = t2.replace(/^\s\s*/, ""), typeof e2 === s ? t2 : t2.substring(0, 500);
    }, H = function(t2, e2) {
      for (var i2, n2, s2, a2, l2, u2, h2 = 0; h2 < e2.length && !l2; ) {
        var c2 = e2[h2], d2 = e2[h2 + 1];
        for (i2 = n2 = 0; i2 < c2.length && !l2 && c2[i2]; ) if (l2 = c2[i2++].exec(t2)) for (s2 = 0; s2 < d2.length; s2++) u2 = l2[++n2], typeof (a2 = d2[s2]) === o && a2.length > 0 ? 2 === a2.length ? typeof a2[1] == r ? this[a2[0]] = a2[1].call(this, u2) : this[a2[0]] = a2[1] : 3 === a2.length ? typeof a2[1] !== r || a2[1].exec && a2[1].test ? this[a2[0]] = u2 ? u2.replace(a2[1], a2[2]) : void 0 : this[a2[0]] = u2 ? a2[1].call(this, u2, a2[2]) : void 0 : 4 === a2.length && (this[a2[0]] = u2 ? a2[3].call(this, u2.replace(a2[1], a2[2])) : void 0) : this[a2] = u2 || void 0;
        h2 += 2;
      }
    }, X = function(t2, e2) {
      for (var i2 in e2) if (typeof e2[i2] === o && e2[i2].length > 0) {
        for (var n2 = 0; n2 < e2[i2].length; n2++) if (W(e2[i2][n2], t2)) return "?" === i2 ? void 0 : i2;
      } else if (W(e2[i2], t2)) return "?" === i2 ? void 0 : i2;
      return e2.hasOwnProperty("*") ? e2["*"] : t2;
    }, Z = { ME: "4.90", "NT 3.11": "NT3.51", "NT 4.0": "NT4.0", 2e3: "NT 5.0", XP: ["NT 5.1", "NT 5.2"], Vista: "NT 6.0", 7: "NT 6.1", 8: "NT 6.2", "8.1": "NT 6.3", 10: ["NT 6.4", "NT 10.0"], RT: "ARM" }, G = { browser: [[/\b(?:crmo|crios)\/([\w\.]+)/i], [f, [h, "Chrome"]], [/edg(?:e|ios|a)?\/([\w\.]+)/i], [f, [h, "Edge"]], [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i], [h, f], [/opios[\/ ]+([\w\.]+)/i], [f, [h, R + " Mini"]], [/\bop(?:rg)?x\/([\w\.]+)/i], [f, [h, R + " GX"]], [/\bopr\/([\w\.]+)/i], [f, [h, R]], [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i], [f, [h, "Baidu"]], [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i], [f, [h, "Maxthon"]], [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i], [h, f], [/quark(?:pc)?\/([-\w\.]+)/i], [f, [h, "Quark"]], [/\bddg\/([\w\.]+)/i], [f, [h, "DuckDuckGo"]], [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i], [f, [h, "UC" + k]], [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i], [f, [h, "WeChat"]], [/konqueror\/([\w\.]+)/i], [f, [h, "Konqueror"]], [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i], [f, [h, "IE"]], [/ya(?:search)?browser\/([\w\.]+)/i], [f, [h, "Yandex"]], [/slbrowser\/([\w\.]+)/i], [f, [h, "Smart Lenovo " + k]], [/(avast|avg)\/([\w\.]+)/i], [[h, /(.+)/, "$1 Secure " + k], f], [/\bfocus\/([\w\.]+)/i], [f, [h, E + " Focus"]], [/\bopt\/([\w\.]+)/i], [f, [h, R + " Touch"]], [/coc_coc\w+\/([\w\.]+)/i], [f, [h, "Coc Coc"]], [/dolfin\/([\w\.]+)/i], [f, [h, "Dolphin"]], [/coast\/([\w\.]+)/i], [f, [h, R + " Coast"]], [/miuibrowser\/([\w\.]+)/i], [f, [h, "MIUI" + U]], [/fxios\/([\w\.-]+)/i], [f, [h, E]], [/\bqihoobrowser\/?([\w\.]*)/i], [f, [h, "360"]], [/\b(qq)\/([\w\.]+)/i], [[h, /(.+)/, "$1Browser"], f], [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i], [[h, /(.+)/, "$1" + U], f], [/samsungbrowser\/([\w\.]+)/i], [f, [h, D + " Internet"]], [/metasr[\/ ]?([\d\.]+)/i], [f, [h, "Sogou Explorer"]], [/(sogou)mo\w+\/([\d\.]+)/i], [[h, "Sogou Mobile"], f], [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i], [h, f], [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i], [h], [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i], [f, h], [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i], [[h, F], f], [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i], [h, f], [/\bgsa\/([\w\.]+) .*safari\//i], [f, [h, "GSA"]], [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i], [f, [h, "TikTok"]], [/headlesschrome(?:\/([\w\.]+)| )/i], [f, [h, A + " Headless"]], [/ wv\).+(chrome)\/([\w\.]+)/i], [[h, A + " WebView"], f], [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i], [f, [h, "Android " + k]], [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i], [h, f], [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i], [f, [h, "Mobile Safari"]], [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i], [f, h], [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i], [h, [f, X, { "1.0": "/8", "1.2": "/1", "1.3": "/3", "2.0": "/412", "2.0.2": "/416", "2.0.3": "/417", "2.0.4": "/419", "?": "/" }]], [/(webkit|khtml)\/([\w\.]+)/i], [h, f], [/(navigator|netscape\d?)\/([-\w\.]+)/i], [[h, "Netscape"], f], [/(wolvic|librewolf)\/([\w\.]+)/i], [h, f], [/mobile vr; rv:([\w\.]+)\).+firefox/i], [f, [h, E + " Reality"]], [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i], [h, [f, /_/g, "."]], [/(cobalt)\/([\w\.]+)/i], [h, [f, /master.|lts./, ""]]], cpu: [[/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i], [[p, "amd64"]], [/(ia32(?=;))/i], [[p, q]], [/((?:i[346]|x)86)[;\)]/i], [[p, "ia32"]], [/\b(aarch64|arm(v?8e?l?|_?64))\b/i], [[p, "arm64"]], [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i], [[p, "armhf"]], [/windows (ce|mobile); ppc;/i], [[p, "arm"]], [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i], [[p, /ower/, "", q]], [/(sun4\w)[;\)]/i], [[p, "sparc"]], [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i], [[p, q]]], device: [[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i], [u, [d, D], [c, y]], [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i], [u, [d, D], [c, v]], [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i], [u, [d, T], [c, v]], [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i], [u, [d, T], [c, y]], [/(macintosh);/i], [u, [d, T]], [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i], [u, [d, L], [c, v]], [/(?:honor)([-\w ]+)[;\)]/i], [u, [d, "Honor"], [c, v]], [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i], [u, [d, C], [c, y]], [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i], [u, [d, C], [c, v]], [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i], [[u, /_/g, " "], [d, I], [c, v]], [/oid[^\)]+; (2\d{4}(283|rpbf)[cgl])( bui|\))/i, /\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i], [[u, /_/g, " "], [d, I], [c, y]], [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i], [u, [d, "OPPO"], [c, v]], [/\b(opd2\d{3}a?) bui/i], [u, [d, "OPPO"], [c, y]], [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i], [u, [d, "Vivo"], [c, v]], [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i], [u, [d, "Realme"], [c, v]], [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i], [u, [d, j], [c, v]], [/\b(mz60\d|xoom[2 ]{0,2}) build\//i], [u, [d, j], [c, y]], [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i], [u, [d, "LG"], [c, y]], [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i], [u, [d, "LG"], [c, v]], [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i], [u, [d, "Lenovo"], [c, y]], [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i], [[u, /_/g, " "], [d, "Nokia"], [c, v]], [/(pixel c)\b/i], [u, [d, M], [c, y]], [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i], [u, [d, M], [c, v]], [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i], [u, [d, B], [c, v]], [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i], [[u, "Xperia Tablet"], [d, B], [c, y]], [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i], [u, [d, "OnePlus"], [c, v]], [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i], [u, [d, x], [c, y]], [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i], [[u, /(.+)/g, "Fire Phone $1"], [d, x], [c, v]], [/(playbook);[-\w\),; ]+(rim)/i], [u, d, [c, y]], [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i], [u, [d, P], [c, v]], [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i], [u, [d, S], [c, y]], [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i], [u, [d, S], [c, v]], [/(nexus 9)/i], [u, [d, "HTC"], [c, y]], [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i], [d, [u, /_/g, " "], [c, v]], [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i], [u, [d, "TCL"], [c, y]], [/(itel) ((\w+))/i], [[d, q], u, [c, X, { tablet: ["p10001l", "w7001"], "*": "mobile" }]], [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i], [u, [d, "Acer"], [c, y]], [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i], [u, [d, "Meizu"], [c, v]], [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i], [u, [d, "Ulefone"], [c, v]], [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i], [u, [d, "Energizer"], [c, v]], [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i], [u, [d, "Cat"], [c, v]], [/((?:new )?andromax[\w- ]+)(?: bui|\))/i], [u, [d, "Smartfren"], [c, v]], [/droid.+; (a(?:015|06[35]|142p?))/i], [u, [d, "Nothing"], [c, v]], [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (imo) ((?!tab)[\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i], [d, u, [c, v]], [/(imo) (tab \w+)/i, /(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i], [d, u, [c, y]], [/(surface duo)/i], [u, [d, V], [c, y]], [/droid [\d\.]+; (fp\du?)(?: b|\))/i], [u, [d, "Fairphone"], [c, v]], [/(u304aa)/i], [u, [d, "AT&T"], [c, v]], [/\bsie-(\w*)/i], [u, [d, "Siemens"], [c, v]], [/\b(rct\w+) b/i], [u, [d, "RCA"], [c, y]], [/\b(venue[\d ]{2,7}) b/i], [u, [d, "Dell"], [c, y]], [/\b(q(?:mv|ta)\w+) b/i], [u, [d, "Verizon"], [c, y]], [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i], [u, [d, "Barnes & Noble"], [c, y]], [/\b(tm\d{3}\w+) b/i], [u, [d, "NuVision"], [c, y]], [/\b(k88) b/i], [u, [d, "ZTE"], [c, y]], [/\b(nx\d{3}j) b/i], [u, [d, "ZTE"], [c, v]], [/\b(gen\d{3}) b.+49h/i], [u, [d, "Swiss"], [c, v]], [/\b(zur\d{3}) b/i], [u, [d, "Swiss"], [c, y]], [/\b((zeki)?tb.*\b) b/i], [u, [d, "Zeki"], [c, y]], [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i], [[d, "Dragon Touch"], u, [c, y]], [/\b(ns-?\w{0,9}) b/i], [u, [d, "Insignia"], [c, y]], [/\b((nxa|next)-?\w{0,9}) b/i], [u, [d, "NextBook"], [c, y]], [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i], [[d, "Voice"], u, [c, v]], [/\b(lvtel\-)?(v1[12]) b/i], [[d, "LvTel"], u, [c, v]], [/\b(ph-1) /i], [u, [d, "Essential"], [c, v]], [/\b(v(100md|700na|7011|917g).*\b) b/i], [u, [d, "Envizen"], [c, y]], [/\b(trio[-\w\. ]+) b/i], [u, [d, "MachSpeed"], [c, y]], [/\btu_(1491) b/i], [u, [d, "Rotor"], [c, y]], [/(shield[\w ]+) b/i], [u, [d, "Nvidia"], [c, y]], [/(sprint) (\w+)/i], [d, u, [c, v]], [/(kin\.[onetw]{3})/i], [[u, /\./g, " "], [d, V], [c, v]], [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i], [u, [d, O], [c, y]], [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i], [u, [d, O], [c, v]], [/smart-tv.+(samsung)/i], [d, [c, g]], [/hbbtv.+maple;(\d+)/i], [[u, /^/, "SmartTV"], [d, D], [c, g]], [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i], [[d, "LG"], [c, g]], [/(apple) ?tv/i], [d, [u, T + " TV"], [c, g]], [/crkey/i], [[u, A + "cast"], [d, M], [c, g]], [/droid.+aft(\w+)( bui|\))/i], [u, [d, x], [c, g]], [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i], [u, [d, L], [c, g]], [/(bravia[\w ]+)( bui|\))/i], [u, [d, B], [c, g]], [/(mitv-\w{5}) bui/i], [u, [d, I], [c, g]], [/Hbbtv.*(technisat) (.*);/i], [d, u, [c, g]], [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i], [[d, Y], [u, Y], [c, g]], [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i], [[c, g]], [/(ouya)/i, /(nintendo) ([wids3utch]+)/i], [d, u, [c, m]], [/droid.+; (shield) bui/i], [u, [d, "Nvidia"], [c, m]], [/(playstation [345portablevi]+)/i], [u, [d, B], [c, m]], [/\b(xbox(?: one)?(?!; xbox))[\); ]/i], [u, [d, V], [c, m]], [/\b(sm-[lr]\d\d[05][fnuw]?s?)\b/i], [u, [d, D], [c, w]], [/((pebble))app/i], [d, u, [c, w]], [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i], [u, [d, T], [c, w]], [/droid.+; (glass) \d/i], [u, [d, M], [c, w]], [/droid.+; (wt63?0{2,3})\)/i], [u, [d, O], [c, w]], [/droid.+; (glass) \d/i], [u, [d, M], [c, w]], [/(pico) (4|neo3(?: link|pro)?)/i], [d, u, [c, w]], [/; (quest( \d| pro)?)/i], [u, [d, F], [c, w]], [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i], [d, [c, b]], [/(aeobc)\b/i], [u, [d, x], [c, b]], [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i], [u, [c, v]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i], [u, [c, y]], [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i], [[c, y]], [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i], [[c, v]], [/(android[-\w\. ]{0,9});.+buil/i], [u, [d, "Generic"]]], engine: [[/windows.+ edge\/([\w\.]+)/i], [f, [h, "EdgeHTML"]], [/(arkweb)\/([\w\.]+)/i], [h, f], [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i], [f, [h, "Blink"]], [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i], [h, f], [/rv\:([\w\.]{1,9})\b.+(gecko)/i], [f, h]], os: [[/microsoft (windows) (vista|xp)/i], [h, f], [/(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i], [h, [f, X, Z]], [/windows nt 6\.2; (arm)/i, /windows[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i], [[f, X, Z], [h, "Windows"]], [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i], [[f, /_/g, "."], [h, "iOS"]], [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i], [[h, $], [f, /_/g, "."]], [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i], [f, h], [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish|openharmony)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i], [h, f], [/\(bb(10);/i], [f, [h, P]], [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i], [f, [h, "Symbian"]], [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i], [f, [h, E + " OS"]], [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i], [f, [h, "webOS"]], [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i], [f, [h, "watchOS"]], [/crkey\/([\d\.]+)/i], [f, [h, A + "cast"]], [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i], [[h, N], f], [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i], [h, f], [/(sunos) ?([\w\.\d]*)/i], [[h, "Solaris"], f], [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i], [h, f]] }, K = function(t2, e2) {
      if (typeof t2 === o && (e2 = t2, t2 = void 0), !(this instanceof K)) return new K(t2, e2).getResult();
      var i2 = typeof n !== s && n.navigator ? n.navigator : void 0, m2 = t2 || (i2 && i2.userAgent ? i2.userAgent : ""), g2 = i2 && i2.userAgentData ? i2.userAgentData : void 0, w2 = e2 ? _(G, e2) : G, b2 = i2 && i2.userAgent == m2;
      return this.getBrowser = function() {
        var t3, e3 = {};
        return e3[h] = void 0, e3[f] = void 0, H.call(e3, m2, w2.browser), e3[l] = typeof (t3 = e3[f]) === a ? t3.replace(/[^\d\.]/g, "").split(".")[0] : void 0, b2 && i2 && i2.brave && typeof i2.brave.isBrave == r && (e3[h] = "Brave"), e3;
      }, this.getCPU = function() {
        var t3 = {};
        return t3[p] = void 0, H.call(t3, m2, w2.cpu), t3;
      }, this.getDevice = function() {
        var t3 = {};
        return t3[d] = void 0, t3[u] = void 0, t3[c] = void 0, H.call(t3, m2, w2.device), b2 && !t3[c] && g2 && g2.mobile && (t3[c] = v), b2 && "Macintosh" == t3[u] && i2 && typeof i2.standalone !== s && i2.maxTouchPoints && i2.maxTouchPoints > 2 && (t3[u] = "iPad", t3[c] = y), t3;
      }, this.getEngine = function() {
        var t3 = {};
        return t3[h] = void 0, t3[f] = void 0, H.call(t3, m2, w2.engine), t3;
      }, this.getOS = function() {
        var t3 = {};
        return t3[h] = void 0, t3[f] = void 0, H.call(t3, m2, w2.os), b2 && !t3[h] && g2 && g2.platform && "Unknown" != g2.platform && (t3[h] = g2.platform.replace(/chrome os/i, N).replace(/macos/i, $)), t3;
      }, this.getResult = function() {
        return { ua: this.getUA(), browser: this.getBrowser(), engine: this.getEngine(), os: this.getOS(), device: this.getDevice(), cpu: this.getCPU() };
      }, this.getUA = function() {
        return m2;
      }, this.setUA = function(t3) {
        return m2 = typeof t3 === a && t3.length > 500 ? Y(t3, 500) : t3, this;
      }, this.setUA(m2), this;
    };
    if (K.VERSION = "1.0.40", K.BROWSER = z([h, f, l]), K.CPU = z([p]), K.DEVICE = z([u, d, c, m, v, g, y, w, b]), K.ENGINE = K.OS = z([h, f]), typeof i !== s) e.exports && (i = e.exports = K), i.UAParser = K;
    else if (typeof define === r && define.amd) t.r, void 0 !== K && t.v(K);
    else typeof n !== s && (n.UAParser = K);
    var J = typeof n !== s && (n.jQuery || n.Zepto);
    if (J && !J.ua) {
      var Q = new K();
      J.ua = Q.getResult(), J.ua.get = function() {
        return Q.getUA();
      }, J.ua.set = function(t2) {
        Q.setUA(t2);
        var e2 = Q.getResult();
        for (var i2 in e2) J.ua[i2] = e2[i2];
      };
    }
  })("object" == typeof window ? window : t.e);
}]);
