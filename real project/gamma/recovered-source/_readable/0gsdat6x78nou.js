;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "750e47b8-aa7d-2b92-69cb-c8bc82f5550c");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 168578, (e) => {
  "use strict";
  let i = (0, e.i(275561).f)({ d: "M23.384,21.619,16.855,15.09a9.284,9.284,0,1,0-1.768,1.768l6.529,6.529a1.266,1.266,0,0,0,1.768,0A1.251,1.251,0,0,0,23.384,21.619ZM2.75,9.5a6.75,6.75,0,1,1,6.75,6.75A6.758,6.758,0,0,1,2.75,9.5Z", displayName: "SearchIcon" });
  e.s(["f", 0, i]);
}, 826480, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(470645), r = e.i(721455), t = e.i(358003);
  let n = (e2) => {
    let { className: n2, ...l } = e2, a = (0, r.f)();
    return (0, i.jsx)(t.f.hr, { "aria-orientation": "horizontal", className: (0, s.f)("chakra-menu__divider", n2), ...l, __css: a.divider });
  };
  n.displayName = "MenuDivider", e.s(["f", 0, n]);
}, 470020, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(191788), r = e.i(760853), t = e.i(953540);
  function n(e2) {
    let n2 = s.Children.only(e2.children), { getAnchorProps: l } = (0, r.p)();
    return (0, i.jsx)(i.Fragment, { children: (0, s.cloneElement)(n2, l(n2.props, (0, t.f)(n2))) });
  }
  n.displayName = "PopoverAnchor", e.s(["f", 0, n]);
}, 977790, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(470645), r = e.i(760853), t = e.i(358003);
  let n = (e2, i2) => i2 ? `${e2}.${i2}, ${i2}` : void 0;
  function l(e2) {
    let { bg: l2, bgColor: a, backgroundColor: o, shadow: d, boxShadow: c, shadowColor: u, ...f } = e2, { getArrowProps: p, getArrowInnerProps: h } = (0, r.p)(), x = (0, r.u)();
    return (0, i.jsx)(t.f.div, { ...p(), className: "chakra-popover__arrow-positioner", children: (0, i.jsx)(t.f.div, { className: (0, s.f)("chakra-popover__arrow", e2.className), ...h(f), __css: { "--popper-arrow-shadow-color": n("colors", u), "--popper-arrow-bg": n("colors", l2 ?? a ?? o), "--popper-arrow-shadow": n("shadows", d ?? c), ...x.arrow } }) });
  }
  l.displayName = "PopoverArrow", e.s(["f", 0, l]);
}, 903314, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(358003);
  let r = (e2) => (0, i.jsx)(s.f.div, { className: "chakra-stack__divider", ...e2, __css: { ...e2.__css, borderWidth: 0, alignSelf: "stretch", borderColor: "inherit", width: "auto", height: "auto" } });
  r.displayName = "StackDivider", e.s(["f", 0, r]);
}, 991154, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(470645), r = e.i(216912), t = e.i(358003);
  let n = (0, r.f)((e2, r2) => {
    let { overflow: n2, overflowX: l, className: a, ...o } = e2;
    return (0, i.jsx)(t.f.div, { ref: r2, className: (0, s.f)("chakra-table__container", a), ...o, __css: { display: "block", whiteSpace: "nowrap", WebkitOverflowScrolling: "touch", overflowX: n2 ?? l ?? "auto", overflowY: "hidden", maxWidth: "100%" } });
  });
  e.s(["f", 0, n]);
}, 280318, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(66657), r = e.i(233924), t = e.i(470645), n = e.i(216912), l = e.i(244180), a = e.i(358003);
  let [o, d] = (0, r.f)({ name: "TableStylesContext", errorMessage: `useTableStyles returned is 'undefined'. Seems you forgot to wrap the components in "<Table />" ` }), c = (0, n.f)((e2, r2) => {
    let n2 = (0, l.T)("Table", e2), { className: d2, layout: c2, ...u } = (0, s.f)(e2);
    return (0, i.jsx)(o, { value: n2, children: (0, i.jsx)(a.f.table, { ref: r2, __css: { tableLayout: c2, ...n2.table }, className: (0, t.f)("chakra-table", d2), ...u }) });
  });
  c.displayName = "Table", e.s(["s", 0, c, "Y", 0, d]);
}, 4751, 400506, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(280318), r = e.i(216912), t = e.i(358003);
  let n = (0, r.f)((e2, r2) => {
    let n2 = (0, s.Y)();
    return (0, i.jsx)(t.f.tbody, { ...e2, ref: r2, __css: n2.tbody });
  });
  e.s(["f", 0, n], 4751);
  let l = (0, r.f)(({ isNumeric: e2, ...r2 }, n2) => {
    let l2 = (0, s.Y)();
    return (0, i.jsx)(t.f.td, { ...r2, ref: n2, __css: l2.td, "data-is-numeric": e2 });
  });
  e.s(["f", 0, l], 400506);
}, 616315, 715056, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(280318), r = e.i(216912), t = e.i(358003);
  let n = (0, r.f)(({ isNumeric: e2, ...r2 }, n2) => {
    let l2 = (0, s.Y)();
    return (0, i.jsx)(t.f.th, { ...r2, ref: n2, __css: l2.th, "data-is-numeric": e2 });
  });
  e.s(["f", 0, n], 616315);
  let l = (0, r.f)((e2, r2) => {
    let n2 = (0, s.Y)();
    return (0, i.jsx)(t.f.thead, { ...e2, ref: r2, __css: n2.thead });
  });
  e.s(["f", 0, l], 715056);
}, 576750, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(280318), r = e.i(216912), t = e.i(358003);
  let n = (0, r.f)((e2, r2) => {
    let n2 = (0, s.Y)();
    return (0, i.jsx)(t.f.tr, { ...e2, ref: r2, __css: n2.tr });
  });
  e.s(["f", 0, n]);
}, 892939, (e) => {
  "use strict";
  let i;
  var s = e.i(391398), r = e.i(191788), t = e.i(406112), n = e.i(403379), l = e.i(441224), a = e.i(216912), o = e.i(306841), d = e.i(358003), c = e.i(897325), u = e.i(613616), f = e.i(428683), p = e.i(402818), h = e.i(965837), x = e.i(865639), m = e.i(774314), j = e.i(147349), g = e.i(244180), v = e.i(550530), b = e.i(470020), A = e.i(882255), y = e.i(349904), C = e.i(156518);
  let [_, O] = ((i = r.createContext(void 0)).displayName = "AutoCompleteContext", [i.Provider, function e2() {
    var s2;
    let t2 = r.useContext(i);
    if (!t2) {
      let i2 = Error("useAutoCompleteContext: `context` is undefined. Seems you forgot to wrap all autoomplete components within `<AutoComplete />`");
      throw i2.name = "ContextError", null == (s2 = Error.captureStackTrace) || s2.call(Error, i2, e2), i2;
    }
    return t2;
  }, i]);
  function w(e2) {
    return null != e2 && e2.length ? e2[e2.length - 1] : void 0;
  }
  function S(e2, i2, s2 = 1, r2 = true) {
    if (0 === i2) return -1;
    let t2 = e2 + s2;
    return -1 === e2 && (t2 = s2 > 0 ? 0 : i2 - 1), t2 = r2 ? (t2 % i2 + i2) % i2 : Math.max(0, Math.min(t2, i2 - 1));
  }
  function k(e2) {
    return Array.isArray(e2);
  }
  function E(e2) {
    return null !== e2 && "object" == typeof e2 && !k(e2);
  }
  function I(e2) {
    return k(e2) ? k(e2) && 0 === e2.length : E(e2) ? E(e2) && 0 === Object.keys(e2).length : null == e2 || "" === e2;
  }
  function P(e2) {
    return typeof e2 > "u";
  }
  function R(e2) {
    return "u" > typeof e2;
  }
  function N(e2, i2) {
    let s2 = { ...e2 };
    return i2.forEach((e3) => {
      delete s2[e3];
    }), s2;
  }
  function M(e2, ...i2) {
    return "function" == typeof e2 ? e2(...i2) : e2;
  }
  var T = function(e2, i2) {
    for (var s2, t2 = r.Children.toArray(e2), n2 = 0; n2 < t2.length; n2++) {
      var l2 = t2[n2];
      if (i2(l2)) return l2;
      if (null != (s2 = l2.props) && s2.children) {
        var a2 = T(l2.props.children, i2);
        if (a2) return a2;
      }
    }
  }, D = function(e2, i2) {
    for (var s2 = 0, r2 = i2.length, t2 = e2.length; s2 < r2; s2++, t2++) e2[t2] = i2[s2];
    return e2;
  }, L = function(e2, i2) {
    for (var s2, t2 = r.Children.toArray(e2), n2 = [], l2 = 0; l2 < t2.length; l2++) {
      var a2 = t2[l2];
      i2(a2) && (n2 = D(D([], n2), [a2])), null != (s2 = a2.props) && s2.children && (n2 = D(D([], n2), L(a2.props.children, i2)));
    }
    return n2;
  };
  function U(e2, i2, s2 = 2) {
    function r2(e3, i3) {
      let s3 = Array((e3 = " ".repeat(i3 - 1) + e3.toLowerCase() + " ".repeat(i3 - 1)).length - i3 + 1);
      for (let r3 = 0; r3 < s3.length; r3++) s3[r3] = e3.slice(r3, r3 + i3);
      return s3;
    }
    if (!(null != e2 && e2.length) || !(null != i2 && i2.length)) return 0;
    let t2 = e2.length < i2.length ? e2 : i2, n2 = e2.length < i2.length ? i2 : e2, l2 = r2(t2, s2), a2 = r2(n2, s2), o2 = new Set(l2), d2 = a2.length, c2 = 0;
    for (let e3 of a2) o2.delete(e3) && c2++;
    return c2 / d2;
  }
  let z = (e2) => {
    var i2;
    return null == (i2 = "string" == typeof e2 || "number" == typeof e2 ? e2 : e2[Object.keys(e2)[0]]) ? void 0 : i2.toString();
  }, F = (e2, i2, s2) => (null == i2 ? void 0 : i2.toLowerCase().indexOf(null == e2 ? void 0 : e2.toLowerCase())) >= 0 || (null == s2 ? void 0 : s2.toLowerCase().indexOf(null == e2 ? void 0 : e2.toLowerCase())) >= 0 || U(e2, i2) >= 0.5 || U(e2, s2) >= 0.5, G = (0, a.f)((e2, i2) => {
    let a2 = (function(e3) {
      var i3;
      let { prefocusFirstItem: s2 = true, closeOnBlur: a3 = true, creatable: o2, emphasize: d2, emptyState: c3 = true, defaultEmptyStateProps: u3 = {}, freeSolo: f3, isReadOnly: p3, listAllValuesOnFocus: h3, maxSuggestions: x3, multiple: m3, closeOnSelect: j3 = !m3, defaultValue: g2, defaultValues: v2 = g2 ? [g2] : [], onReady: b2, defaultIsOpen: A2, disableFilter: y2, isLoading: C2 = false, placement: _2 = "bottom", restoreOnBlurIfEmpty: O2 = !f3, shouldRenderSuggestions: k2 = () => true, submitKeys: D2 = [], suggestWhenEmpty: U2, value: G2, values: W2 = G2 ? "string" == typeof G2 ? [G2] : [...G2] : void 0 } = e3;
      f3 = f3 || !!m3 || e3.freeSolo;
      let { isOpen: X2, onClose: H2, onOpen: B2 } = (0, t.f)({ defaultIsOpen: A2 }), K2 = (0, r.useMemo)(() => M(e3.children, { isOpen: X2, onClose: H2, onOpen: B2 }), [e3.children, X2]), q2 = (0, r.useMemo)(() => L(K2, (e4) => {
        var i4;
        return (null == (i4 = null == e4 ? void 0 : e4.type) ? void 0 : i4.displayName) === "AutoCompleteItem";
      }).map((e4) => {
        var i4;
        let s3, r2 = (i4 = e4.props, s3 = {}, ["value", "label", "fixed", "disabled"].forEach((e5) => {
          e5 in i4 && (s3[e5] = i4[e5]);
        }), s3), { getValue: t2 = z } = e4.props, n2 = t2(r2.value);
        return { ...R(r2.label) ? r2 : { ...r2, label: n2 }, value: n2, originalValue: r2.value };
      }), [K2]), Y2 = (0, r.useRef)(null), V2 = (0, r.useRef)(null), Q2 = (0, r.useRef)(null), Z2 = (0, r.useRef)(null), [$2, J2] = (0, r.useState)(false), ee2 = "";
      m3 ? ee2 = "" : P(v2) ? P(W2) || (ee2 = W2[0]) : ee2 = v2[0];
      let [ei2, es] = (0, r.useState)(ee2 ?? ""), er = (0, r.useMemo)(() => y2 ? q2 : q2.filter((i4) => i4.fixed || M(e3.filter || F, ei2, i4.value, i4.label) || $2).filter((e4, i4) => !x3 || e4.fixed || i4 < x3), [ei2, q2, $2, x3, y2]), et = o2 ? [{ value: ei2, noFilter: true, creatable: true }] : [], en = (0, r.useMemo)(() => [...er, ...et], [er, et]), [el, ea] = (0, n.f)({ defaultValue: v2.map((e4) => null == e4 ? void 0 : e4.toString()), value: W2, onChange: (i4) => {
        let s3 = en.find((e4) => e4.value === i4[0]);
        if (!s3) return;
        let r2 = i4.map((e4) => en.find((i5) => i5.value === e4));
        M(e3.onChange, m3 ? i4 : i4[0], m3 ? r2 : s3);
      } });
      (0, r.useEffect)(() => {
        0 === en.length && !c3 && X2 && H2();
      }, [en.length, c3, X2]);
      let [eo, ed] = (0, r.useState)(s2 ? null == (i3 = q2[0]) ? void 0 : i3.value : null), ec = e3.maxSelections || el.length + 1, eu = en.findIndex((e4) => e4.value === eo), ef = (function(e4, i4, s3 = true) {
        let r2 = S(e4, i4.length, 1, s3);
        return i4[r2];
      })(eu, en, !!e3.rollNavigation), ep = (function(e4, i4, s3 = true) {
        let r2 = (function(e5, i5, s4 = true) {
          return S(e5, i5, -1, s4);
        })(e4, i4.length, s3);
        return i4[r2];
      })(eu, en, !!e3.rollNavigation), eh = null == en ? void 0 : en[0], ex = w(en), em = !en.some((e4) => e4.value === eo);
      (0, r.useEffect)(() => {
        var e4;
        em && ed(s2 ? null == (e4 = q2[0]) ? void 0 : e4.value : null);
      }, [em]), (0, l.f)(() => {
        s2 && ed(null == eh ? void 0 : eh.value);
      }, [ei2, null == eh ? void 0 : eh.value]), (0, r.useEffect)(() => {
        var e4;
        !X2 && s2 && ed(null == (e4 = q2[0]) ? void 0 : e4.value);
      }, [X2]), (0, r.useEffect)(() => {
        X2 && h3 && J2(true);
      }, [X2, h3, J2]), (0, r.useEffect)(() => {
        let i4 = q2.find((e4) => e4.value === eo);
        M(e3.onOptionFocus, { item: i4, focusMethod: Z2.current, isNewInput: null == i4 ? void 0 : i4.creatable });
      }, [eo, e3.onOptionFocus]);
      let ej = (i4) => {
        var s3, r2;
        let t2 = en.find((e4) => e4.value === i4), n2 = (null == t2 ? void 0 : t2.label) || (null == t2 ? void 0 : t2.value);
        es(() => m3 ? "" : n2 ?? ""), !el.includes(i4) && el.length < ec && ea((e4) => m3 ? [...e4, i4] : [i4]), m3 && (null == (s3 = Y2.current) || s3.focus()), e3.focusInputOnSelect && (null == (r2 = Y2.current) || r2.focus()), M(e3.onSelectOption, { item: t2, selectMethod: Z2.current, isNewInput: null == t2 ? void 0 : t2.creatable }), null != t2 && t2.creatable && M(e3.onCreateOption, { item: N(t2, ["noFilter"]), selectMethod: Z2.current }), j3 && H2();
      }, eg = (i4, s3) => {
        var r2;
        ea((s4) => {
          let r3 = q2.find((e4) => e4.value === i4);
          return r3 || true !== o2 || (r3 = { label: i4, value: i4 }), r3 ? (M(e3.onTagRemoved, i4, r3, s4), s4.filter((e4) => e4 !== i4)) : s4;
        });
        let t2 = q2.find((e4) => e4.value === i4);
        ei2 === ((null == t2 ? void 0 : t2.label) || (null == t2 ? void 0 : t2.value)) && es(""), s3 && (null == (r2 = Y2.current) || r2.focus());
      }, ev = m3 ? el.map((e4) => {
        var i4;
        return { label: (null == (i4 = q2.find((i5) => i5.value === (null == e4 ? void 0 : e4.toString()))) ? void 0 : i4.label) || e4, onRemove: () => eg(e4) };
      }) : [];
      return (0, r.useEffect)(() => {
        M(b2, { tags: ev });
      }, [el]), { autoCompleteProps: e3, children: K2, filteredList: en, filteredResults: er, focusedValue: eo, defaultEmptyStateProps: u3, getEmptyStateProps: (e4) => {
        if (en.every((e5) => e5.noFilter) && c3 && !o2) return "boolean" == typeof c3 ? e4 : M(c3, { query: ei2 });
      }, getGroupProps: (e4) => {
        let i4, s3, r2, t2, n2 = (i4 = e4.children, R(T(i4, (e5) => {
          var i5, s4;
          let r3 = M((null == (i5 = e5.props) ? void 0 : i5.getValue) || z, (null == (s4 = e5.props) ? void 0 : s4.value) || {});
          return en.some((e6) => e6.value === r3);
        })));
        return { divider: { hasFirstChild: (s3 = e4.children, T(s3, (e5) => {
          var i5;
          return (null == (i5 = null == e5 ? void 0 : e5.type) ? void 0 : i5.displayName) === "AutoCompleteItem" && e5.props.value === (null == eh ? void 0 : eh.value);
        })), hasLastChild: (r2 = e4.children, t2 = w(en.filter((e5) => P(null == e5 ? void 0 : e5.noFilter))), T(r2, (e5) => {
          var i5;
          return (null == (i5 = null == e5 ? void 0 : e5.type) ? void 0 : i5.displayName) === "AutoCompleteItem" && e5.props.value === (null == t2 ? void 0 : t2.value);
        })) }, group: { display: n2 ? "initial" : "none" } };
      }, getInputProps: (i4, s3) => {
        let { onBlur: r2, onChange: t2, onFocus: n2, onKeyDown: l2, variant: o3, ...d3 } = i4;
        return { wrapper: { ref: V2, onClick: () => {
          var e4;
          null == (e4 = null == Y2 ? void 0 : Y2.current) || e4.focus();
        }, ...((e4, i5) => {
          let s4 = {}, r3 = {}, { field: t3 } = e4;
          return t3 && Object.keys(t3).forEach((e5) => {
            if (false === e5.startsWith("--input")) s4[e5] = t3[e5];
            else {
              let i6 = t3[e5], s5 = e5.replace("--input-", "").replace(/-([a-z])/g, function(e6) {
                return e6[1].toUpperCase();
              });
              -1 !== i6.indexOf(".") && (i6 = i6.substring(i6.indexOf(".") + 1)), r3[s5] = i6;
            }
          }), { ...i5 && { ...s4, ...r3, _focusWithin: e4.field._focus, pos: "relative", minH: 9, py: 1.5, spacing: 3 }, cursor: "text", h: "fit-content" };
        })(s3, m3), ...d3 }, input: { isReadOnly: p3, onFocus: (i5) => {
          M(n2, i5), e3.openOnFocus && !p3 && B2(), e3.selectOnFocus && i5.target.select(), h3 && J2(true);
        }, onBlur: (e4) => {
          var i5, s4;
          M(r2, e4);
          let t3 = e4.relatedTarget === (null == Q2 ? void 0 : Q2.current) || (null == (i5 = Q2.current) ? void 0 : i5.contains(e4.relatedTarget)), n3 = null == (s4 = V2.current) ? void 0 : s4.contains(e4.relatedTarget);
          if (!t3 && !n3 && (a3 && H2(), !el.includes(e4.target.value) && O2)) {
            let e5 = w(el), i6 = q2.find((i7) => i7.value === e5);
            es((null == i6 ? void 0 : i6.label) || (null == i6 ? void 0 : i6.value) || "");
          }
        }, onChange: (e4) => {
          let i5 = e4.target.value;
          M(t2, e4), es(i5);
          let s4 = I(i5);
          M(k2, i5) && (!s4 || U2) ? B2() : H2(), J2(false);
        }, onKeyDown: (e4) => {
          var i5;
          M(l2, e4), Z2.current = "keyboard";
          let { key: s4 } = e4, r3 = en[eu];
          if (["Enter", ...D2].includes(s4)) {
            r3 && !(null != r3 && r3.disabled) && X2 ? ej(null == r3 ? void 0 : r3.value) : null == (i5 = Y2.current) || i5.focus(), e4.preventDefault();
            return;
          }
          if ("ArrowDown" === s4) {
            X2 ? ed(null == ef ? void 0 : ef.value) : B2(), e4.preventDefault();
            return;
          }
          if ("ArrowUp" === s4) {
            X2 ? ed(null == ep ? void 0 : ep.value) : B2(), e4.preventDefault();
            return;
          }
          if ("Tab" === s4) return void (X2 && r3 && !(null != r3 && r3.disabled) ? ej(null == r3 ? void 0 : r3.value) : H2());
          if ("Home" === s4) {
            ed(null == eh ? void 0 : eh.value), e4.preventDefault();
            return;
          }
          if ("End" === s4) {
            ed(null == ex ? void 0 : ex.value), e4.preventDefault();
            return;
          }
          "Escape" === s4 && (H2(), e4.preventDefault());
        }, value: ei2, variant: m3 ? "unstyled" : o3, ...d3 } };
      }, getItemProps: (e4, i4) => {
        var s3;
        let { _fixed: r2, _focus: t2, children: n2, disabled: l2, label: a4, value: o3, fixed: c4, getValue: u4 = z, onClick: f4, onMouseOver: p4, sx: h4, ...x4 } = e4, m4 = i4 ? o3 : null == (s3 = u4(o3)) ? void 0 : s3.toString(), j4 = m4 === eo, g3 = en.findIndex((e5) => e5.value === m4) >= 0, v3 = n2 || a4 || m4;
        return { item: { ..."string" != typeof v3 || !d2 ? { children: v3 } : { dangerouslySetInnerHTML: { __html: "string" != typeof v3 || I(ei2) ? v3 : v3.toString().replace(RegExp(ei2.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "gi"), (e5) => `<mark>${e5}</mark>`) } }, "aria-selected": el.includes(m4), "aria-disabled": l2, _disabled: { opacity: 0.4, cursor: "not-allowed", userSelect: "none" }, onClick: (e5) => {
          var i5;
          M(f4, e5), l2 ? null == (i5 = Y2.current) || i5.focus() : ej(m4);
        }, onMouseOver: (e5) => {
          M(p4, e5), ed(m4), Z2.current = "mouse";
        }, sx: { ...h4, mark: { color: "inherit", bg: "transparent", ...E(d2) ? d2 : { fontWeight: d2 ? "extrabold" : "inherit" } } }, ...j4 && (t2 || { bg: "whiteAlpha.100", _light: { bg: "gray.200" } }), ...c4 && r2, ...x4 }, root: { isValidSuggestion: g3, value: m4 } };
      }, inputRef: Y2, interactionRef: Z2, isLoading: C2, isOpen: X2, itemList: q2, listRef: Q2, onClose: H2, onOpen: B2, placement: _2, query: ei2, removeItem: eg, resetItems: (e4) => {
        var i4;
        ea([]), e4 && (null == (i4 = Y2.current) || i4.focus());
      }, setQuery: es, tags: ev, value: G2, values: el };
    })(e2), { children: c2, isOpen: u2, onClose: f2, onOpen: p2, placement: h2, resetItems: x2, removeItem: m2 } = a2;
    (0, r.useImperativeHandle)(i2, () => ({ resetItems: x2, removeItem: m2 }));
    let { matchWidth: j2 = true } = a2.autoCompleteProps;
    return (0, s.jsx)(_, { value: a2, children: (0, s.jsx)(o.f, { isLazy: true, isOpen: u2, autoFocus: false, placement: h2, closeOnBlur: true, matchWidth: j2, children: (0, s.jsx)(d.f.div, { w: "full", ref: i2, children: c2 }) }) });
  });
  G.displayName = "AutoComplete";
  let W = (0, a.f)((e2, i2) => {
    let { focusedValue: t2, getItemProps: n2, interactionRef: l2 } = O(), a2 = (0, r.useRef)(), o2 = (0, c._)(i2, a2), d2 = n2(e2), { isValidSuggestion: f2, value: p2 } = d2.root, h2 = t2 === p2;
    (0, r.useEffect)(() => {
      var e3;
      h2 && "keyboard" === l2.current && (null == (e3 = null == a2 ? void 0 : a2.current) || e3.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }, [h2, l2]), (0, r.useEffect)(() => {
      "string" != typeof p2 && console.warn("wow"), "string" != typeof p2 && P(e2.getValue) && console.error("You must define the `getValue` prop, when an Item's value is not a string");
    }, []);
    let { children: x2, dangerouslySetInnerHTML: m2, ...j2 } = d2.item, g2 = N(j2, ["groupId"]);
    return f2 ? (0, s.jsx)(u.f, { ref: o2, ...X, ...g2, children: x2 || (0, s.jsx)("span", { dangerouslySetInnerHTML: m2 }) }) : null;
  });
  W.displayName = "AutoCompleteItem";
  let X = { mx: "2", px: "2", py: "2", rounded: "md", cursor: "pointer" }, H = (0, a.f)((e2, i2) => {
    let { children: r2, showDivider: t2, ...n2 } = e2, l2 = N(n2, ["groupSibling"]), { getGroupProps: a2 } = O(), { group: o2 } = a2(e2), d2 = q(e2);
    return (0, s.jsxs)(f.f, { ref: i2, ...o2, ...l2, children: [(0, s.jsx)(p.f, { ...d2.top }), r2, (0, s.jsx)(p.f, { ...d2.bottom })] });
  }), B = (0, a.f)((e2, i2) => (0, s.jsx)(u.f, { ...K, ...e2, ref: i2 }));
  H.displayName = "AutoCompleteGroup", B.displayName = "AutoCompleteGroupTitle";
  let K = { ml: 5, my: 1, fontSize: "xs", letterSpacing: "wider", fontWeight: "extrabold", textTransform: "uppercase" }, q = (e2) => {
    let { getGroupProps: i2 } = O(), s2 = e2.groupSibling, { divider: { hasFirstChild: r2, hasLastChild: t2 } } = i2(e2), n2 = { my: 2, borderColor: e2.dividerColor };
    return { top: { ...n2, mb: 4, display: !e2.showDivider || r2 ? "none" : "" }, bottom: { ...n2, display: !e2.showDivider || t2 || s2 ? "none" : "" } };
  }, Y = (0, a.f)((e2, i2) => {
    let { isLoading: r2 } = O(), { loadingIcon: t2, ...n2 } = e2;
    return (0, s.jsxs)(h.H, { children: [(0, s.jsx)(x.f, { ...n2, ref: i2 }), r2 && (0, s.jsx)(m.w, { children: t2 || (0, s.jsx)(j.f, {}) })] });
  }), V = (0, a.f)((e2, i2) => {
    let { autoCompleteProps: t2, inputRef: n2, getInputProps: l2, tags: a2, setQuery: o2, value: d2, itemList: u2 } = O(), { children: f2, isInvalid: p2, hidePlaceholder: h2, ...x2 } = e2, { value: m2 } = x2;
    (0, r.useEffect)(() => {
      if (void 0 !== d2 && ("string" == typeof d2 || d2 instanceof String)) {
        let e3 = u2.find((e4) => e4.value === d2);
        o2(void 0 === e3 ? d2 : e3.label);
      }
    }, [d2]), (0, r.useEffect)(() => {
      void 0 !== m2 && ("string" == typeof m2 || m2 instanceof String) && o2(m2);
    }, [m2]);
    let { wrapper: j2, input: A2 } = l2(x2, (0, g.T)("Input", e2)), { ref: y2, ...C2 } = j2, _2 = (0, c._)(i2, n2), w2 = M(f2, { tags: a2 });
    h2 && (A2 = { ...A2, placeholder: Array.isArray(w2) && w2.length ? void 0 : A2.placeholder });
    let S2 = (0, s.jsx)(Y, { isInvalid: p2, ...A2, ref: _2 }), k2 = (0, s.jsxs)(v.b, { "aria-invalid": p2, ...C2, ref: y2, children: [w2, (0, s.jsx)(v.Z, { as: Y, ...A2, ref: _2 })] });
    return (0, s.jsx)(b.f, { children: t2.multiple ? k2 : S2 });
  });
  V.displayName = "Input", V.id = "Input";
  let Q = (e2) => {
    let { getEmptyStateProps: i2, defaultEmptyStateProps: r2 } = O(), t2 = i2((0, s.jsx)(u.f, { ...Z, ...r2, children: "No options found!" }));
    return (0, s.jsx)(f.f, { ...e2, children: t2 });
  }, Z = { fontSize: "sm", align: "center", justify: "center", fontWeight: "bold", fontStyle: "italic" }, $ = ["AutoCompleteGroup", "AutoCompleteItem", "AutoCompleteCreatable"], J = (0, a.f)((e2, i2) => {
    let t2, n2, { children: l2, loadingState: a2, ...o2 } = e2, { listRef: d2, isLoading: u2 } = O(), f2 = (0, c._)(i2, d2), [p2, h2] = (t2 = r.default.Children.map(l2, (e3, i3) => {
      var s2;
      if ((null == (s2 = null == e3 ? void 0 : e3.type) ? void 0 : s2.displayName) === "AutoCompleteGroup") {
        let s3 = r.default.Children.toArray(l2)[i3 + 1];
        return r.default.cloneElement(e3, { groupSibling: !!s3 && "AutoCompleteGroup" === s3.type.displayName });
      }
      return e3;
    }), n2 = r.default.Children.toArray(t2).filter((e3) => {
      var i3;
      return !$.includes(null == (i3 = null == e3 ? void 0 : e3.type) ? void 0 : i3.displayName);
    }), [r.default.Children.toArray(t2).filter((e3) => {
      var i3;
      return $.includes(null == (i3 = null == e3 ? void 0 : e3.type) ? void 0 : i3.displayName);
    }), n2]);
    return (0, s.jsxs)(A.f, { ref: f2, w: "inherit", ...ee, ...o2, children: [u2 && (0, s.jsx)(y.V, { children: a2 || (0, s.jsx)(j.f, { size: "md" }) }), !u2 && (0, s.jsxs)(s.Fragment, { children: [p2, (0, s.jsx)(Q, {}), h2] })] });
  });
  J.displayName = "AutoCompleteList";
  let ee = { py: "4", opacity: "0", bg: "#232934", rounded: "md", maxH: "350px", border: "none", shadow: "base", zIndex: "popover", overflowY: "auto", _light: { bg: "#ffffff" }, _focus: { boxShadow: "none" } }, ei = ((0, r.memo)((e2) => {
    let { label: i2, onRemove: r2, disabled: t2, ...n2 } = e2;
    return (0, s.jsx)(v.Z, { children: (0, s.jsxs)(C.E, { borderRadius: "md", fontWeight: "normal", ...t2 && ei, ...n2, children: [(0, s.jsx)(C.w, { children: i2 }), (0, s.jsx)(C.G, { onClick: () => !t2 && M(r2), cursor: "pointer", ...t2 && ei })] }) });
  }), { cursor: "text", userSelect: "none", opacity: 0.4, _focus: { boxShadow: "none" } });
  e.s(["E", 0, G, "F", 0, V, "J", 0, W, "V", 0, J, "j", 0, O]);
}, 736980, (e) => {
  "use strict";
  e.s(["f", 0, function(e2) {
    return (i) => {
      let s = (e2 ? Math[e2] : Math.trunc)(i);
      return 0 === s ? 0 : s;
    };
  }]);
}, 834492, (e) => {
  "use strict";
  var i = e.i(498170), s = e.i(635113);
  e.s(["f", 0, function(e2, r, t) {
    let n = (0, s.f)(e2, t?.in);
    return isNaN(r) ? (0, i.f)(t?.in || e2, 0 / 0) : (r && n.setDate(n.getDate() + r), n);
  }]);
}, 653162, (e) => {
  "use strict";
  var i = e.i(498170), s = e.i(635113);
  e.s(["f", 0, function(e2, r, t) {
    let n = (0, s.f)(e2, t?.in);
    if (isNaN(r)) return (0, i.f)(t?.in || e2, 0 / 0);
    if (!r) return n;
    let l = n.getDate(), a = (0, i.f)(t?.in || e2, n.getTime());
    return (a.setMonth(n.getMonth() + r + 1, 0), l >= a.getDate()) ? a : (n.setFullYear(a.getFullYear(), a.getMonth(), l), n);
  }]);
}, 963214, 551746, (e) => {
  "use strict";
  var i = e.i(736980), s = e.i(402848), r = e.i(635113);
  function t(e2, i2) {
    return (0, r.f)(e2) - (0, r.f)(i2);
  }
  e.s(["f", 0, t], 551746), e.s(["f", 0, function(e2, r2, n) {
    let l = t(e2, r2) / s.z;
    return (0, i.f)(n?.roundingMethod)(l);
  }], 963214);
}, 523986, (e) => {
  "use strict";
  var i = e.i(402848), s = e.i(498170), r = e.i(635113);
  let t = /[T ]/, n = /[Z ]/i, l = /([Z+-].*)$/, a = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/, o = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/, d = /^([+-])(\d{2})(?::?(\d{2}))?$/;
  function c(e2) {
    return e2 ? parseInt(e2) : 1;
  }
  function u(e2) {
    return e2 && parseFloat(e2.replace(",", ".")) || 0;
  }
  let f = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function p(e2) {
    return e2 % 400 == 0 || e2 % 4 == 0 && e2 % 100 != 0;
  }
  e.s(["f", 0, function(e2, h) {
    let x, m, j = () => (0, s.f)(h?.in, 0 / 0), g = h?.additionalDigits ?? 2, v = (function(e3) {
      let i2, s2 = {}, r2 = e3.split(t);
      if (r2.length > 2) return s2;
      if (/:/.test(r2[0]) ? i2 = r2[0] : (s2.date = r2[0], i2 = r2[1], n.test(s2.date) && (s2.date = e3.split(n)[0], i2 = e3.substr(s2.date.length, e3.length))), i2) {
        let e4 = l.exec(i2);
        e4 ? (s2.time = i2.replace(e4[1], ""), s2.timezone = e4[1]) : s2.time = i2;
      }
      return s2;
    })(e2);
    if (v.date) {
      let e3 = (function(e4, i2) {
        let s2 = RegExp("^(?:(\\d{4}|[+-]\\d{" + (4 + i2) + "})|(\\d{2}|[+-]\\d{" + (2 + i2) + "})$)"), r2 = e4.match(s2);
        if (!r2) return { year: 0 / 0, restDateString: "" };
        let t2 = r2[1] ? parseInt(r2[1]) : null, n2 = r2[2] ? parseInt(r2[2]) : null;
        return { year: null === n2 ? t2 : 100 * n2, restDateString: e4.slice((r2[1] || r2[2]).length) };
      })(v.date, g);
      x = (function(e4, i2) {
        var s2, r2, t2, n2, l2, o2, d2, u2, h2, x2;
        if (null === i2) return new Date(0 / 0);
        let m2 = e4.match(a);
        if (!m2) return new Date(0 / 0);
        let j2 = !!m2[4], g2 = c(m2[1]), v2 = c(m2[2]) - 1, b2 = c(m2[3]), A2 = c(m2[4]), y = c(m2[5]) - 1;
        if (j2) {
          let e5, a2;
          return (s2 = A2, r2 = y, s2 >= 1 && s2 <= 53 && r2 >= 0 && r2 <= 6) ? (t2 = i2, n2 = A2, l2 = y, (e5 = /* @__PURE__ */ new Date(0)).setUTCFullYear(t2, 0, 4), a2 = e5.getUTCDay() || 7, e5.setUTCDate(e5.getUTCDate() + ((n2 - 1) * 7 + l2 + 1 - a2)), e5) : new Date(0 / 0);
        }
        {
          let e5 = /* @__PURE__ */ new Date(0);
          return (o2 = i2, d2 = v2, u2 = b2, d2 >= 0 && d2 <= 11 && u2 >= 1 && u2 <= (f[d2] || (p(o2) ? 29 : 28)) && (h2 = i2, (x2 = g2) >= 1 && x2 <= (p(h2) ? 366 : 365))) ? (e5.setUTCFullYear(i2, v2, Math.max(g2, b2)), e5) : new Date(0 / 0);
        }
      })(e3.restDateString, e3.year);
    }
    if (!x || isNaN(+x)) return j();
    let b = +x, A = 0;
    if (v.time && isNaN(A = (function(e3) {
      var s2, r2, t2;
      let n2 = e3.match(o);
      if (!n2) return 0 / 0;
      let l2 = u(n2[1]), a2 = u(n2[2]), d2 = u(n2[3]);
      return (s2 = l2, r2 = a2, t2 = d2, 24 === s2 ? 0 === r2 && 0 === t2 : t2 >= 0 && t2 < 60 && r2 >= 0 && r2 < 60 && s2 >= 0 && s2 < 25) ? l2 * i.r + a2 * i.z + 1e3 * d2 : 0 / 0;
    })(v.time))) return j();
    if (v.timezone) {
      if (isNaN(m = (function(e3) {
        var s2;
        if ("Z" === e3) return 0;
        let r2 = e3.match(d);
        if (!r2) return 0;
        let t2 = "+" === r2[1] ? -1 : 1, n2 = parseInt(r2[2]), l2 = r2[3] && parseInt(r2[3]) || 0;
        return (s2 = l2) >= 0 && s2 <= 59 ? t2 * (n2 * i.r + l2 * i.z) : 0 / 0;
      })(v.timezone))) return j();
    } else {
      let e3 = new Date(b + A), i2 = (0, r.f)(0, h?.in);
      return i2.setFullYear(e3.getUTCFullYear(), e3.getUTCMonth(), e3.getUTCDate()), i2.setHours(e3.getUTCHours(), e3.getUTCMinutes(), e3.getUTCSeconds(), e3.getUTCMilliseconds()), i2;
    }
    return (0, r.f)(b + A + m, h?.in);
  }]);
}, 490091, (e, i, s) => {
  "use strict";
  var r = /^[-!#$%&'*+\/0-9=?A-Z^_a-z{|}~](\.?[-!#$%&'*+\/0-9=?A-Z^_a-z`{|}~])*@[a-zA-Z0-9](-*\.?[a-zA-Z0-9])*\.[a-zA-Z](-?[a-zA-Z0-9])+$/;
  s.validate = function(e2) {
    if (!e2 || e2.length > 254 || !r.test(e2)) return false;
    var i2 = e2.split("@");
    return !(i2[0].length > 64 || i2[1].split(".").some(function(e3) {
      return e3.length > 63;
    }));
  };
}, 188166, (e, i, s) => {
  var r = e.r(596351), t = e.r(234464), n = e.r(291475), l = e.r(782346);
  i.exports = function(e2) {
    return function(i2) {
      var s2 = t(i2 = l(i2)) ? n(i2) : void 0, a = s2 ? s2[0] : i2.charAt(0), o = s2 ? r(s2, 1).join("") : i2.slice(1);
      return a[e2]() + o;
    };
  };
}, 788411, (e, i, s) => {
  var r = e.r(782346), t = e.r(670915);
  i.exports = function(e2) {
    return t(r(e2).toLowerCase());
  };
}, 670915, (e, i, s) => {
  i.exports = e.r(188166)("toUpperCase");
}, 94596, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(168578), r = e.i(344233), t = e.i(865639), n = e.i(965837), l = e.i(774314), a = e.i(892194), o = e.i(524473), d = e.i(541075), c = e.i(408122);
  e.s(["f", 0, ({ searchQuery: e2, onChange: u, placeholder: f, ariaLabel: p }) => {
    let h = { searchInputBorderColor: (0, a.W)("gray.200", "whiteAlpha.200"), searchInputBackgroundColor: (0, a.W)("whiteAlpha.900", "blackAlpha.900"), searchInputTextColor: (0, a.W)("gray.800", "gray.50"), searchInputCloseColorScheme: (0, a.W)("blackAlpha", "gray"), searchInputIconColor: (0, a.W)("gray.400", "gray.500") };
    return (0, i.jsxs)(n.H, { size: "md", children: [(0, i.jsx)(l.K, { pointerEvents: "none", color: h.searchInputIconColor, children: (0, i.jsx)(s.f, {}) }), (0, i.jsx)(t.f, { placeholder: f, "aria-label": p, value: e2, onChange: u, backgroundColor: h.searchInputBackgroundColor, color: h.searchInputTextColor }), e2 && (0, i.jsx)(l.w, { p: 4, children: (0, i.jsx)(r.f, { variant: "ghost", colorScheme: h.searchInputCloseColorScheme, size: "xs", "aria-label": c.X._({ id: "V8yTm6" }), icon: (0, i.jsx)(d.f, { icon: o.gP }), onClick: () => u({ target: { value: "" } }) }) })] });
  }]);
}, 217128, (e) => {
  "use strict";
  var i = e.i(191788);
  e.s(["f", 0, (e2, s, r = true) => {
    let [t, n] = (0, i.useState)(false);
    return (0, i.useLayoutEffect)(() => {
      if (!r) return void n(false);
      let i2 = e2.current;
      if (!i2) return;
      let s2 = () => {
        n(i2.scrollWidth > i2.clientWidth);
      };
      if (s2(), "u" < typeof ResizeObserver) return;
      let t2 = new ResizeObserver(s2);
      return t2.observe(i2), () => t2.disconnect();
    }, [r, e2, s]), t;
  }]);
}, 957481, (e) => {
  "use strict";
  var i = e.i(533879);
  let s = "u" < typeof ErrorEvent ? Error : ErrorEvent, r = (e2) => (e2?.graphQLErrors || []).flatMap((e3) => {
    let i2 = [];
    "string" == typeof e3.extensions?.code ? i2.push(e3.extensions.code) : "code" in e3 && "string" == typeof e3.code && i2.push(e3.code);
    let s2 = e3.extensions?.originalError;
    return "object" == typeof s2 && null !== s2 && "code" in s2 && "string" == typeof s2.code && i2.push(s2.code), i2;
  }), t = ["insufficient_credits", "reauthentication_required"];
  e.s(["f", 0, class extends s {
  }, "N", 0, class extends s {
  }, "P", 0, r, "S", 0, function(e2) {
    if (!(e2 instanceof i.o)) return null;
    for (let i2 of r(e2)) if ((function(e3) {
      return t.some((i3) => i3 === e3);
    })(i2)) return i2;
    return null;
  }, "R", 0, (e2) => e2 instanceof i.o && (r(e2).includes("UNAUTHENTICATED") || 401 === ((e3) => {
    if (e3 && "statusCode" in e3) return e3.statusCode;
  })(e2.networkError))]);
}, 337337, 946840, (e) => {
  "use strict";
  var i = e.i(191788), s = e.i(367792);
  e.i(727961);
  var r = e.i(976154), t = e.i(948408);
  e.i(144786);
  var n = e.i(275316), l = e.i(849187), a = e.i(816350), o = e.i(267617), d = e.i(842368), c = e.i(963214), u = e.i(523986), f = e.i(905377);
  function p(e2) {
    return e2?.lastUpdateAttempt?.status === r.i0.Pending;
  }
  class h extends Error {
    code;
    constructor(e2, i2) {
      super(i2), this.name = "SubscriptionUpdatePollingError", this.code = e2;
    }
  }
  async function x(e2, i2) {
    let s2, t2 = i2?.initialIntervalMs ?? 1e3, n2 = i2?.maxDurationMs ?? 12e4, l2 = Date.now(), a2 = t2;
    for (; Date.now() - l2 < n2; ) {
      if (i2?.signal?.aborted) return;
      let { data: t3 } = await e2();
      if (s2 = t3?.subscription, !s2?.lastUpdateAttempt) throw new h("missing_subscription_update_attempt", "Subscription or update attempt was null after mutation");
      if (s2?.lastUpdateAttempt?.status !== r.i0.Started) return s2;
      if (i2?.signal?.aborted) return;
      await new Promise((e3) => setTimeout(e3, a2)), a2 = Math.min(1.5 * a2, 1e4);
    }
    throw new h("polling_timeout", "Subscription update polling timed out while still in STARTED state");
  }
  e.s(["i", 0, { headers: { "x-pending-subscription-upgrades": "true" } }, "Z", 0, h, "y", 0, function(e2) {
    let i2, { workspace: s2, subscription: r2, target: t2, eventProperties: n2, resolved: l2 } = e2, a2 = (0, f.w)(r2);
    return { ...(0, f.f)(s2, r2), ...t2.productKey && t2.productPrice ? { new_plan: (0, d.h)(t2.productKey, t2.productPrice.frequencyUnit) } : {}, ...null != t2.seatCount ? { previous_num_seats: a2, new_num_seats: t2.seatCount, seats_delta: t2.seatCount - a2 } : {}, ...l2 ? !(i2 = l2?.lastUpdateAttempt) ? {} : { attempt_id: i2.id, attempt_status: i2.status, attempt_expiration_time: i2.expirationTime } : {}, ...n2 };
  }, "M", 0, function(e2) {
    return e2.targetSeatCount - e2.previousSeatCount;
  }, "e", 0, function(e2) {
    return e2.targetProductPrice.id !== e2.previousProductPrice.id ? "upgrade" : "seat_change";
  }, "R", 0, function(e2) {
    let i2 = e2?.lastUpdateAttempt?.status;
    return !!i2 && (i2 === r.i0.Failed || i2 === r.i0.Errored || i2 === r.i0.Superseded);
  }, "O", 0, p, "E", 0, function(e2) {
    return e2?.lastUpdateAttempt?.status === r.i0.Successful;
  }, "c", 0, x, "u", 0, function(e2) {
    let i2 = e2?.createdTime, s2 = e2?.resolvedTime;
    return !!i2 && !!s2 && (0, c.f)((0, u.f)(s2), (0, u.f)(i2)) >= 2;
  }], 946840), e.i(734710);
  var m = e.i(430378), j = e.i(78387);
  e.i(615835);
  var g = e.i(25747), v = e.i(256266), b = e.i(820555), A = e.i(940709), y = e.i(408122), C = e.i(788411), _ = e.i(103104);
  let O = (e2, i2, s2 = false) => {
    let r2 = (0, C.default)(i2);
    return { [e2]: { next: y.X._({ id: "hXzOVo" }), back: y.X._({ id: "iH8pgl" }), nevermind: y.X._({ id: "CKyk7Q" }), goToAccount: y.X._({ id: "C9yTHG", values: { GAMMA_PROPER_NOUN: _.Wk } }), getHelp: y.X._({ id: "pWsyuL" }), declineOffer: y.X._({ id: "aIFikE" }), confirmAndCancel: y.X._({ id: "G9nPRC" }), pauseSubscription: y.X._({ id: "2RgEmU" }), cancelSubscription: y.X._({ id: "dEgA5A" }), discountSubscription: y.X._({ id: "qG4Wa_" }), claimOffer: y.X._({ id: "_Gl_RK" }), discountOff: y.X._({ id: "Bdtwnw" }), discountFor: y.X._({ id: "sQv06Y" }), discountForever: y.X._({ id: "FsOOWf" }), discountOneTime: y.X._({ id: "HpXCa4" }), day: y.X._({ id: "5YWExy" }), month: y.X._({ id: "obrMay" }), year: y.X._({ id: "_Tw548" }), error: y.X._({ id: "wTrpxV" }), genericErrorDescription: y.X._({ id: "PUjJ3A" }), cancelNow: y.X._({ id: "EiakwV" }), applyingDiscount: y.X._({ id: "8kSYjw" }), applyingCancel: y.X._({ id: "VpuvNv" }), applyingResume: y.X._({ id: "eIoGiX" }), applyingPause: y.X._({ id: "UD7gOq" }), discountApplied: y.X._({ id: "jdYyiz" }), discountAppliedMessage: y.X._({ id: "DhHX6G" }), pauseApplied: y.X._({ id: "eeITvj" }), pauseAppliedMessage: y.X._({ id: "nm0VaE" }), pauseAppliedResumeMessage: y.X._({ id: "qOe0SS" }), pauseScheduledMessage: y.X._({ id: "mqRc6d" }), until: y.X._({ id: "C51N-0" }), cancelApplied: y.X._({ id: "Wcg6zu" }), cancelAppliedMessage: y.X._({ id: "8vN97Y" }), cancelAppliedDateMessage: y.X._({ id: "BS_SGu" }), howLongToPausePrompt: y.X._({ id: "HLyJ9n" }), whatCouldWeHaveDone: y.X._({ id: "fcbm8H" }), weReadEveryAnswer: y.X._({ id: "nkuKRd" }), applyingCustomerAction: y.X._({ id: "PXwF-s" }), loading: y.X._({ id: "Z3FXyt" }), pauseWallCardPunch: y.X._({ id: "iL2TQ6" }), pauseWallCta: y.X._({ id: "TvXj47" }), pauseWallCardHeading: y.X._({ id: "kHm8Fg" }), scheduledToReactivate: y.X._({ id: "aH7vi8" }), resumeApplied: y.X._({ id: "diOgYK" }), resumeAppliedMessage: y.X._({ id: "YqFvUY" }), resumeNextChargeMessage: y.X._({ id: "YJHkcd" }), resumeNextChargeMessageWithoutAmount: y.X._({ id: "RrvVAn" }), resumeAccountDataInfo: y.X._({ id: "dJCJXA" }), subscriptionPauseNotice: y.X._({ id: "fpxliT" }), failedPaymentNotice: s2 ? y.X._({ id: "PZd_2i" }) : y.X._({ id: "Vxg5vO" }), chargedMultipleTimeNotice: s2 ? y.X._({ id: "vQlCTQ" }) : y.X._({ id: "lAlv46" }), failedPaymentCardPunch: s2 ? y.X._({ id: "xEmYA9" }) : y.X._({ id: "KEZrHg", values: { GAMMA_PROPER_NOUN: _.Wk, productName: r2 } }), resumeHey: y.X._({ id: "hdOctW" }), invoicePaidTitle: y.X._({ id: "aJGfDL" }), logout: y.X._({ id: "W-3RJN" }), note: y.X._({ id: "ycCSuD" }), discount: y.X._({ id: "HmpVeZ" }), discountNoticeHeadline: y.X._({ id: "5P1dmt" }), discountNoticePrepend: y.X._({ id: "yjadEY" }), discountOverride: y.X._({ id: "JfBDWL" }), discountValidUntil: y.X._({ id: "uXxNua" }), updateBilling: y.X._({ id: "tQilrI" }), extendTrialCTA: y.X._({ id: "aaued9" }), extendTrialPunch: y.X._({ id: "tvkJWl" }), extendTrialOfferTitle: y.X._({ id: "SyzXYh" }), trialExtended: y.X._({ id: "fezME2" }), trialExtendedMessage: y.X._({ id: "QE4mUs" }), applyingTrialExtension: y.X._({ id: "vI2q9R" }), switchPlanCTA: y.X._({ id: "P2mx2L" }), changePlanHighlights: y.X._({ id: "qbgW-C" }), changePlanOfferPunch: y.X._({ id: "MRkiFP" }), planChanged: y.X._({ id: "ByFtyh" }), planChangedMessage: y.X._({ id: "Pf5z1G" }), applyingPlanChange: y.X._({ id: "9vKKLI" }), surveyStepTag: y.X._({ id: "cSUBI1" }), freeFormStepTag: y.X._({ id: "cSUBI1" }), finalConfirmation: y.X._({ id: "1_oP_N" }), offerDiscountTag: y.X._({ id: "LTgtxG" }), offerChangePlanTag: y.X._({ id: "ENMJv2" }), offerExtendTrialTag: y.X._({ id: "MWKntz" }), offerRedirectTag: y.X._({ id: "cvpAvL" }), offerContactTag: y.X._({ id: "cvpAvL" }), offerPauseTag: y.X._({ id: "-T6DGl" }), completeTag: y.X._({ id: "K5c1e7" }), errorTag: y.X._({ id: "EuvbIW" }), offerAccepted: y.X._({ id: "ZU0opP" }) } };
  }, w = "Churnkey cancel flow aborted";
  class S extends Error {
    constructor() {
      super("Churnkey SDK is not loaded. This may be caused by an ad blocker or network issue."), this.name = "ChurnkeySDKUnavailableError";
    }
  }
  class k extends Error {
    constructor(e2) {
      super(e2 ?? "Churnkey cancel flow error"), this.name = "ChurnkeyCancelFlowError";
    }
  }
  let E = (e2) => e2.workspace?.billingCustomerId || e2.managedByUser?.billingCustomerId, I = ({ authHash: e2, subscription: i2, localeKey: r2, productKey: t2 }) => ({ subscriptionId: i2.billingSubscriptionId, customerId: E(i2), authHash: e2, customerAttributes: { language: r2 }, i18n: { lang: r2, messages: O(r2, t2) }, appId: s.S.CHURNKEY_APP_ID, mode: s.S.CHURNKEY_MODE, provider: "stripe" }), P = (e2) => ({ workspaceId: e2.workspace?.id, subscriptionId: e2.billingSubscriptionId, customerId: E(e2) }), R = async ({ authHash: e2, subscription: i2, localeKey: s2, productKey: r2, launchIntercomUI: t2, forceCheck: n2 = false, onPaymentResolved: l2, onPaymentFlowError: a2 }) => {
    let o2 = window.churnkey;
    if (!o2?.check) return false;
    let d2 = false, c2 = i2?.status, u2 = p(i2) && "unpaid" !== c2 && "unpaid_partial" !== c2 && "past_due" !== c2, f2 = I({ authHash: e2, subscription: i2, localeKey: s2, productKey: r2 });
    return await o2.check("failed-payment", { ...f2, i18n: { ...f2.i18n, messages: O(s2, r2, u2) }, softWall: true, forceCheck: n2, gracePeriodDays: 3, ignoreInvoicesWithoutAttempt: false, handleSupportRequest() {
      t2(), m.f.track(j.o.CHURNKEY_HANDLE_SUPPORT_CLICK, { ...P(i2), source: "failed-payment-wall" });
    }, onFailedPaymentWallActivated() {
      m.f.track(j.o.CHURNKEY_FAILED_PAYMENT_WALL_SHOWN, { ...P(i2) });
    }, onUpdatePaymentInformation() {
      d2 = true, m.f.track(j.o.CHURNKEY_PAYMENT_METHOD_UPDATED, { ...P(i2), source: "failed-payment-wall" }), l2?.();
    }, onFailedPaymentWallClose() {
      d2 = true, m.f.track(j.o.CHURNKEY_FAILED_PAYMENT_WALL_CLOSED, { ...P(i2) });
    }, onError(e3, s3) {
      console.warn('Churnkey check("failed-payment", ...) error', e3, s3), m.f.track(j.o.CHURNKEY_ERROR, { ...P(i2), source: "failed-payment-wall", error: "string" == typeof e3 ? e3 : e3.message, type: s3 }), "FAILED_PAYMENT_WALL_INITIALIZATION_ERROR" !== s3 && "FAILED_PAYMENT_WALL_UPDATE_CARD_ERROR" !== s3 || d2 || a2?.();
    } }), true;
  }, N = async ({ authHash: e2, subscription: i2, localeKey: s2, productKey: r2, launchIntercomUI: t2, forceCheck: n2 = false }) => {
    window.churnkey?.check?.("pause", { ...I({ authHash: e2, subscription: i2, localeKey: s2, productKey: r2 }), softWall: true, forceCheck: n2, handleSupportRequest() {
      t2(), m.f.track(j.o.CHURNKEY_HANDLE_SUPPORT_CLICK, { ...P(i2), source: "pause-wall" });
    }, onPauseWallActivated() {
      m.f.track(j.o.CHURNKEY_PAUSE_WALL_SHOWN, { ...P(i2) });
    }, onResume() {
      m.f.track(j.o.CHURNKEY_RESUME_SUBSCRIPTION_COMPLETE, { ...P(i2), source: "pause-wall" });
    }, onCancel() {
      m.f.track(j.o.CHURNKEY_CANCEL_SUBSCRIPTION_COMPLETE, { ...P(i2), source: "pause-wall" });
    }, onPauseWallClose() {
      m.f.track(j.o.CHURNKEY_PAUSE_WALL_CLOSED, { ...P(i2) });
    }, onError(e3, s3) {
      console.warn('Churnkey check("pause", ...) error', e3, s3), m.f.track(j.o.CHURNKEY_ERROR, { ...P(i2), source: "pause-wall", error: e3.message, type: s3 });
    } });
  }, M = async ({ authHash: e2, subscription: i2, localeKey: s2, productKey: r2, customerAttributes: t2 = {}, launchIntercomUI: n2 }) => {
    let l2 = I({ authHash: e2, subscription: i2, localeKey: s2, productKey: r2 });
    if ("function" != typeof window.churnkey?.init) throw new S();
    return new Promise((e3, s3) => {
      window.churnkey?.init("restart", { ...l2, customerAttributes: { ...l2.customerAttributes, frequency: i2?.products?.[0]?.productPrice?.frequencyUnit, productKey: r2, ...t2 }, record: false, handleSupportRequest() {
        n2(), m.f.track(j.o.CHURNKEY_HANDLE_SUPPORT_CLICK, { ...P(i2), source: "cancel-flow" });
      }, onCancel(e4, s4, r3) {
        m.f.track(j.o.CHURNKEY_CANCEL_SUBSCRIPTION_COMPLETE, { ...P(i2), source: "cancel-flow", surveyResponse: s4, freeformFeedback: r3 }), console.debug("[launchChurnkeyCancelFlow.onCancel]", { surveyResponse: s4, freeformFeedback: r3 });
      }, onGoToAccount(i3) {
        console.debug("[launchChurnkeyCancelFlow.onGoToAccount]", { sessionResults: i3 }), e3({ sessionResults: i3 });
      }, onClose(i3) {
        (console.debug("[launchChurnkeyCancelFlow.onClose]", { sessionResults: i3 }), !i3 || i3.aborted) ? s3(w) : e3({ sessionResults: i3 });
      }, onError(e4, r3) {
        console.warn("[launchChurnkeyCancelFlow.onError]", { message: e4, type: r3 }), m.f.track(j.o.CHURNKEY_ERROR, { ...P(i2), source: "cancel-flow", error: e4, type: r3 }), window.churnkey?.hide?.(), s3(new k(e4));
      } });
    });
  };
  e.s(["O", 0, w, "P", 0, k, "D", 0, S, "b", 0, () => {
    let e2 = !(0, v._)() && !(0, A.F)();
    return (0, i.useEffect)(() => {
      e2 && ((e3) => {
        if (window.churnkey?.created) return;
        window.churnkey = { created: true };
        let i2 = document.createElement("script");
        i2.src = `https://static.gamma.app/js/vendor/churnkey-v1.js?appId=${encodeURIComponent(e3)}`, i2.integrity = "sha384-StJwx9V8D7iUFemMMjQf4wGfzrEnLUjV0LSX3yjfUCL6LqRyI8oLwpCnpk29pnYS", i2.crossOrigin = "anonymous", i2.async = true, i2.onerror = () => {
          i2.remove(), delete window.churnkey;
        };
        let s2 = document.getElementsByTagName("script")[0];
        s2?.parentNode ? s2.parentNode.insertBefore(i2, s2) : document.head.appendChild(i2);
      })(s.S.CHURNKEY_APP_ID);
    }, [e2]), null;
  }, "L", 0, (e2, s2) => {
    let c2 = (0, l.S)("churnkeyCancelFlowEnabled"), u2 = (0, a.d)(), f2 = (0, d.v)(s2), p2 = (0, o.q)();
    return { launchCancelFlow: (0, i.useCallback)(() => {
      if (!e2 || !f2 || !c2) return;
      let i2 = E(e2);
      return (0, t.J)("churnkey", { billingCustomerId: i2 }).then((s3) => {
        let t2, l2;
        if (!s3 || !e2.billingSubscriptionId || !i2) throw console.debug("[Churnkey] handleCancel - Missing hmac or subscription data", { hmac: s3, subscription: e2 }), Error("Missing hmac or subscription data for cancel flow");
        let a2 = (t2 = e2.products?.[0], l2 = t2?.productPrice, t2?.key === "plus" && l2?.frequencyUnit === r.nJ.Month && (l2?.price ?? 0) > 0 && (e2.discountPercent ?? 0) === 0 && n.h.get("pauseOfferOnCancelFlowEnabled"));
        return M({ authHash: s3, subscription: e2, localeKey: u2, productKey: f2, customerAttributes: { "pause-offer-on-cancel-flow": a2 ? "enabled" : "disabled" }, launchIntercomUI: p2 });
      });
    }, [c2, u2, f2, e2, p2]), cancelFlowEnabled: c2 };
  }, "A", 0, ({ subscription: e2, workspace: n2, autoLaunch: c2 = true, forceCheck: u2 = false, onPaymentResolved: f2 }) => {
    let { user: p2 } = (0, g.G)(), h2 = (0, l.S)("churnkeyFailedPaymentWallEnabled"), x2 = (0, a.d)(), m2 = (0, d.v)(n2) ?? (0, d.O)(e2), j2 = (0, o.q)(), v2 = h2 && e2?.billingProvider === r.mQ.Stripe && p2?.id === e2?.managedByUser?.id && e2?.collectionMethod !== r.w$.SendInvoice && !(0, b.Q)(), A2 = (0, i.useCallback)(async (i2) => {
      if (!e2 || !m2 || !v2 || !c2 && !window.churnkey?.check) return false;
      let r2 = E(e2), n3 = await (0, t.J)("churnkey", { billingCustomerId: r2 });
      return n3 && e2.billingSubscriptionId && r2 ? (console.debug("[Churnkey] launchFailedPayment - launching churnkey with:", { hmac: n3, appId: s.S.CHURNKEY_APP_ID, subscriptionId: e2.billingSubscriptionId, customerId: E(e2) }), R({ authHash: n3, subscription: e2, localeKey: x2, productKey: m2, launchIntercomUI: j2, forceCheck: u2, onPaymentResolved: f2, onPaymentFlowError: i2 })) : (console.error("[Churnkey] launchFailedPayment Missing hmac or subscription data", { hmac: n3, subscription: e2 }), false);
    }, [e2, m2, v2, c2, x2, j2, u2, f2]);
    return (0, i.useEffect)(() => {
      c2 && A2().catch(() => {
      });
    }, [A2, c2]), { launchFailedPaymentFlow: A2, failedPaymentFlowEnabled: v2 };
  }, "t", 0, ({ subscription: e2, workspace: s2, autoLaunch: n2 = false, forceCheck: c2 = false }) => {
    let { user: u2 } = (0, g.G)(), f2 = (0, l.S)("churnkeyPauseWallEnabled"), p2 = (0, a.d)(), h2 = (0, d.v)(s2), x2 = (0, o.q)(), m2 = f2 && e2?.billingProvider === r.mQ.Stripe && u2?.id === e2?.managedByUser?.id && e2?.collectionMethod !== r.w$.SendInvoice && !(0, b.Q)(), j2 = (0, i.useCallback)(async () => {
      if (!e2 || !h2 || !m2) return;
      let i2 = E(e2);
      return (0, t.J)("churnkey", { billingCustomerId: i2 }).then((s3) => {
        s3 && e2.billingSubscriptionId && i2 ? N({ authHash: s3, subscription: e2, localeKey: p2, productKey: h2, launchIntercomUI: x2, forceCheck: c2 }) : console.error("[Churnkey] launchPauseWall - Missing hmac or subscription data", { hmac: s3, subscription: e2 });
      });
    }, [e2, h2, m2, p2, x2, c2]);
    return (0, i.useEffect)(() => {
      n2 && j2();
    }, [j2, n2]), { launchPauseWall: j2, pauseWallEnabled: m2 };
  }], 337337);
}, 965580, (e) => {
  "use strict";
  e.i(185340);
  var i = e.i(727961);
  function s(e2) {
    return { rechargeEnabled: e2?.enabled, rechargeThreshold: e2?.enabled ? e2?.creditsThreshold : void 0, rechargeAmount: e2?.enabled ? e2?.creditsToAdd : void 0, latestPurchaseTime: e2?.latestPurchaseTime, latestPurchaseStatus: e2?.latestPurchaseStatus };
  }
  e.s(["f", 0, (e2, r) => {
    let { data: t, loading: n, error: l, refetch: a } = (0, i.nR)({ variables: { workspaceId: e2 ?? "" }, skip: !e2, onCompleted: (e3) => {
      r?.onCompleted?.(s(e3?.creditsAutoPurchase));
    } });
    return { ...s(t?.creditsAutoPurchase), loading: n, error: l, refetch: a };
  }]);
}, 749e3, (e) => {
  "use strict";
  e.i(615835);
  var i = e.i(994633);
  e.s(["f", 0, (e2, s) => {
    let r = s?.archived ? void 0 : s;
    return (0, i.r)(e2, r);
  }]);
}, 971681, (e) => {
  "use strict";
  e.s(["c", 0, "support@gamma.app", "D", 0, { CREATE_NEW_GAMMA: "https://help.gamma.app/en/articles/7838093-how-to-create-a-new-presentation-document-or-webpage-with-gamma-ai", ADD_BLOCKS: "https://help.gamma.app/en/articles/7898153-how-to-add-blocks-and-content", CHANGE_THEME: "https://help.gamma.app/en/articles/10262646-how-to-change-the-theme-in-gamma", EDIT_WITH_AI: "https://help.gamma.app/en/articles/8033284-how-to-edit-content-using-ai", PRESENT_MODE: "https://help.gamma.app/en/articles/8032935-how-to-present-your-gamma", EXPORT: "https://help.gamma.app/en/articles/8022861-how-to-export-gammas", AI_CREDITS: "https://help.gamma.app/en/articles/7834324-about-how-ai-credits-work", EARN_CREDITS_WITH_REFERRALS: "https://help.gamma.app/en/articles/7834324-about-how-ai-credits-work", UPGRADE_TO_PAID: "https://help.gamma.app/en/articles/8077107-about-upgrading-your-workspace-to-gamma-s-paid-plans", CANCELLATION: "https://help.gamma.app/en/articles/8568920-how-to-manage-or-cancel-your-gamma-subscription", CREATE_SITE: "https://help.gamma.app/en/articles/8429268-how-to-create-a-site", PUBLISH_SITE: "https://help.gamma.app/en/collections/12178914-websites-publishing", SSO_END_USER_GUIDE: "https://help.gamma.app/en/articles/12608550-how-do-i-log-in-with-single-sign-on-sso", CREDITS: "https://help.gamma.app/en/articles/7834324-how-do-credits-work-in-gamma", INFOGRAPHICS: "https://help.gamma.app/en/articles/13920805-how-do-i-add-infographics-in-gamma", ANIMATIONS: "https://help.gamma.app/en/articles/13920980-how-do-i-add-animations-in-gamma", CHARTS_AND_DIAGRAMS: "https://help.gamma.app/en/articles/11029098-how-can-i-generate-charts-and-diagrams-in-gamma", STYLE_REFERENCES: "https://help.gamma.app/en/articles/13928575-what-are-image-style-references-and-how-do-i-use-them", MULTI_PAGE_GAMMAS: "https://help.gamma.app/en/articles/13929260-what-are-multi-page-gammas-and-how-do-i-use-them", WORKSPACE_TEMPLATES: "https://help.gamma.app/en/articles/12590858-how-do-i-use-workspace-templates", REMIX: "https://help.gamma.app/en/articles/12601672-what-is-remix-and-how-do-i-use-it", INTEGRATIONS: "https://help.gamma.app/en/articles/13943863-integrations-and-connectors-with-gamma", IMAGINE: "https://help.gamma.app/en/articles/13928852-what-is-imagine-and-how-do-i-design-with-it", AGENT_SECURITY: "https://help.gamma.app/en/articles/<id>-agent-security", TAXES_FAQ: "https://help.gamma.app/en/articles/19097384-why-is-there-tax-on-my-gamma-invoice" }]);
}, 267617, (e) => {
  "use strict";
  var i = e.i(191788), s = e.i(418755), r = e.i(576897), t = e.i(413479), n = e.i(700183);
  e.s(["q", 0, ({ initializeViaQuery: e2 } = { initializeViaQuery: false }) => {
    let l = (0, s.t)(), a = (0, i.useCallback)(async () => {
      await t.B;
      let e3 = window.Intercom;
      e3 && (e3("show"), l((0, n.$)({ isOpen: true })));
    }, [l]);
    return (0, i.useEffect)(() => {
      e2 && "true" === (0, r.X)()["get-support"] && a();
    }, [e2, a]), a;
  }, "Z", 0, ({ enabled: e2 = true } = {}) => {
    let r2 = (0, s.t)();
    (0, i.useEffect)(() => {
      if (!e2) return;
      let i2 = false;
      return t.B.then(() => {
        if (i2) return;
        let e3 = window.Intercom;
        e3 && (e3("update", { hide_default_launcher: false }), r2((0, n.$)({ isOpen: true })));
      }), () => {
        i2 = true;
        let e3 = window.Intercom;
        e3 && e3("update", { hide_default_launcher: true }), r2((0, n.$)({ isOpen: false }));
      };
    }, [r2, e2]);
  }]);
}, 534904, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(865799), r = e.i(428683), t = e.i(575084), n = e.i(541075);
  e.i(615835);
  var l = e.i(25747), a = e.i(842368), o = e.i(493735);
  let d = ({ product: e2 = "pro", lightGradient: l2 = false, ...a2 }) => (0, i.jsxs)(s.f, { fontSize: "xxs", bottom: 0, insetEnd: 0, variant: e2, height: "fit-content", alignSelf: "center", ...l2 && "ultra" !== e2 && { bg: "linear-gradient(120deg, var(--chakra-colors-blue-200), white)", color: "blue.950" }, ...a2, children: ["ultra" === e2 ? (0, i.jsx)(r.f, { me: 0.5, as: "span", children: (0, i.jsx)(n.f, { icon: t.XZ, size: "sm" }) }) : void 0, " ", o.H[e2].name] });
  e.s(["D", 0, d, "L", 0, ({ canUseFeature: e2, productFeature: s2, lightGradient: r2, ...t2 }) => {
    let { user: n2, isUserLoading: o2 } = (0, l.G)(), c = (0, a.A)(s2);
    return !n2 || o2 || e2 || null === c ? null : (0, i.jsx)(d, { product: c, lightGradient: r2, ...t2 });
  }]);
}, 876247, 127158, 464492, 682567, 264714, 778396, 932069, 640806, 960844, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(40317), r = e.i(531768), t = e.i(654656), n = e.i(887527), l = e.i(382167), a = e.i(358280), o = e.i(337337), d = e.i(103104), c = e.i(601583);
  e.i(195305);
  var u = e.i(25747);
  e.i(832019);
  var f = e.i(736386), p = e.i(266221);
  e.s(["f", 0, ({ updateYourBillingInformationReason: e2, blockedAction: h2 = "subscription_update" }) => {
    let x2 = (0, p.U)(), { subscription: m2 } = (0, f.l)(), { currentWorkspace: j2 } = (0, u.G)(), { launchPauseWall: g2 } = (0, o.t)({ subscription: m2, workspace: j2, forceCheck: true });
    if (!x2.blockSubscriptionUpdatesReason) return null;
    let v2 = "payment" === h2 ? x2.blockPaymentReason : x2.blockSubscriptionUpdatesReason;
    if (!v2) return null;
    if ("sales_assisted" === v2) return (0, i.jsxs)(s.f, { status: "info", children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(t.f, { alignItems: "start", children: (0, i.jsx)(n.f, { children: (0, i.jsx)(a.O, { id: "GxQiti", values: { GAMMA_PROPER_NOUN: d.Wk } }) }) })] });
    if ("invoicing" === v2) return (0, i.jsxs)(s.f, { status: "info", children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(t.f, { alignItems: "start", children: (0, i.jsx)(n.f, { children: (0, i.jsx)(a.O, { id: "fzIE4k", values: { GAMMA_SUCCESS_EMAIL_ADDRESS: d.sr }, components: { 0: (0, i.jsx)(l.f, { href: `mailto:${d.sr}`, textDecoration: "underline" }) } }) }) })] });
    if ("payment_processing" === v2) return (0, i.jsxs)(s.f, { status: "warning", children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(t.f, { alignItems: "start", children: (0, i.jsx)(n.f, { children: (0, i.jsx)(a.O, { id: "zGVKCE" }) }) })] });
    if ("subscription_paused" === v2) return (0, i.jsxs)(s.f, { status: "info", children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(t.f, { alignItems: "start", children: (0, i.jsx)(n.f, { children: (0, i.jsx)(a.O, { id: "AQwvWn", components: { 0: (0, i.jsx)(l.f, { onClick: () => {
      g2();
    }, textDecoration: "underline" }) } }) }) })] });
    if ("subscription_pause_pending" === v2) {
      let e3 = m2?.nextBillingTime ? (0, c.C)(m2.nextBillingTime, "PPP") : "";
      return (0, i.jsxs)(s.f, { status: "info", children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(t.f, { alignItems: "start", children: (0, i.jsx)(n.f, { children: e3 ? (0, i.jsx)(a.O, { id: "hjKs4G", values: { formattedPauseDate: e3 } }) : (0, i.jsx)(a.O, { id: "yE5kpg" }) }) })] });
    }
    if (x2.isExternallyBilled) return null;
    let { billingAdminDisplayName: b2, isCurrentUserBillingAdmin: A2, updateYourBillingInfoHref: y2, updateYourBillingInfoOnClick: C2 } = x2, _2 = (0, i.jsx)(a.O, { id: "wg3zrp", components: { 0: (0, i.jsx)(l.f, { href: y2, onClick: C2, isExternal: true, textDecoration: "underline" }) } }), O2 = (0, i.jsx)(a.O, { id: "nK_p5s", values: { billingAdminDisplayName: b2 } });
    return (0, i.jsxs)(s.f, { status: "error", children: [(0, i.jsx)(r.f, {}), (0, i.jsxs)(t.f, { alignItems: "start", children: [(0, i.jsxs)(n.f, { children: [(0, i.jsx)(a.O, { id: "TuwbmO" }), " ", A2 ? _2 : O2] }), e2] })] });
  }], 876247);
  var h = e.i(533879);
  e.i(185340);
  var x = e.i(957481), m = e.i(946840), j = e.i(251092), g = e.i(493735);
  let v = ({ lastUpdateAttempt: e2, updateType: s2 }) => {
    let { isCurrentUserBillingAdmin: r2, billingAdminDisplayName: t2, updateYourBillingInfoHref: n2, updateYourBillingInfoOnClick: o2 } = (0, j.f)(), d2 = { href: n2, onClick: o2, isExternal: true, textDecoration: "underline" }, u2 = (0, g.d)(e2.targetProductPrice?.product?.key), f2 = e2.expirationTime ? (0, c.C)(e2.expirationTime, "PPP") : null, p2 = e2.targetSeatCount;
    if ((0, m.O)({ lastUpdateAttempt: e2 })) switch (s2) {
      case "upgrade":
        if (r2) return (0, i.jsx)(a.O, { id: "KWPrTr", values: { planName: u2, expirationDate: f2 }, components: { 0: (0, i.jsx)(l.f, { ...d2 }) } });
        return (0, i.jsx)(a.O, { id: "CcbzkZ", values: { planName: u2, expirationDate: f2, billingAdminDisplayName: t2 } });
      case "seat_change":
        if (r2) return (0, i.jsx)(a.O, { id: "x3FNn2", values: { newSeats: p2, expirationDate: f2 }, components: { 0: (0, i.jsx)(l.f, { ...d2 }) } });
        return (0, i.jsx)(a.O, { id: "ZOeEGL", values: { newSeats: p2, expirationDate: f2, billingAdminDisplayName: t2 } });
      case "seat_change_and_invite":
        if (r2) return (0, i.jsx)(a.O, { id: "tzZNJs", values: { newSeats: p2, expirationDate: f2 }, components: { 0: (0, i.jsx)(l.f, { ...d2 }) } });
        return (0, i.jsx)(a.O, { id: "gtLKE9", values: { newSeats: p2, expirationDate: f2, billingAdminDisplayName: t2 } });
    }
    if ((0, m.R)({ lastUpdateAttempt: e2 })) switch (s2) {
      case "upgrade":
        if (r2) return (0, i.jsx)(a.O, { id: "Hyua_G", values: { planName: u2 }, components: { 0: (0, i.jsx)(l.f, { ...d2 }) } });
        return (0, i.jsx)(a.O, { id: "ybUOip", values: { planName: u2, billingAdminDisplayName: t2 } });
      case "seat_change":
        if (r2) return (0, i.jsx)(a.O, { id: "KLAdXo", values: { newSeats: p2 }, components: { 0: (0, i.jsx)(l.f, { ...d2 }) } });
        return (0, i.jsx)(a.O, { id: "w8HrA6", values: { newSeats: p2, billingAdminDisplayName: t2 } });
      case "seat_change_and_invite":
        if (r2) return (0, i.jsx)(a.O, { id: "mBQp15", values: { newSeats: p2 }, components: { 0: (0, i.jsx)(l.f, { ...d2 }) } });
        return (0, i.jsx)(a.O, { id: "XFqAun", values: { newSeats: p2, billingAdminDisplayName: t2 } });
    }
    return null;
  };
  function b({ error: e2 } = {}) {
    if (e2 instanceof m.Z) return e2.code;
    if (e2 instanceof h.o) {
      let i2 = (0, x.P)(e2), s2 = i2?.[0];
      if (s2) switch (s2) {
        case "pending_subscription_update":
        case "invalid_subscription_id":
        case "stale_client":
        case "insufficient_seats":
        case "subscription_update_failed":
        case "mandate_maximum_exceeded":
        case "FORBIDDEN":
          return s2;
      }
    }
    return "unknown";
  }
  function A({ errorCode: e2 }) {
    switch (e2) {
      case "pending_subscription_update":
        return (0, i.jsx)(a.O, { id: "pJPVbB" });
      case "invalid_subscription_id":
        return (0, i.jsx)(a.O, { id: "nrnGEI" });
      case "stale_client":
        return (0, i.jsx)(a.O, { id: "zgvhbR" });
      case "insufficient_seats":
        return (0, i.jsx)(a.O, { id: "KdwTuk" });
      case "FORBIDDEN":
        return (0, i.jsx)(a.O, { id: "eezpmJ" });
      case "missing_subscription_update_attempt":
        return (0, i.jsx)(a.O, { id: "q8cVMC" });
      case "polling_timeout":
        return (0, i.jsx)(a.O, { id: "9ZT7Gr" });
      case "mandate_maximum_exceeded":
        return (0, i.jsx)(a.O, { id: "otry-b" });
      case "subscription_update_failed":
      case "unknown":
        return (0, i.jsx)(a.O, { id: "OafsbT" });
    }
  }
  function y({ status: e2, children: l2 }) {
    return (0, i.jsxs)(s.f, { status: e2, children: [(0, i.jsx)(r.f, {}), (0, i.jsx)(t.f, { alignItems: "start", children: (0, i.jsx)(n.f, { children: l2 }) })] });
  }
  function C({ lastUpdateAttempt: e2, updateType: s2 }) {
    return (0, i.jsx)(y, { status: "warning", children: (0, i.jsx)(v, { lastUpdateAttempt: e2, updateType: s2 }) });
  }
  function _({ lastUpdateAttempt: e2, updateType: s2 }) {
    return (0, i.jsxs)(y, { status: "warning", children: [(0, i.jsx)(v, { lastUpdateAttempt: e2, updateType: s2 }), " ", (0, i.jsx)(a.O, { id: "DcXIij" })] });
  }
  function O({ lastUpdateAttempt: e2, updateType: s2 }) {
    return (0, i.jsx)(y, { status: "error", children: (0, i.jsx)(v, { lastUpdateAttempt: e2, updateType: s2 }) });
  }
  function w({ errorCode: e2 }) {
    return (0, i.jsx)(y, { status: "error", children: (0, i.jsx)(A, { errorCode: e2 }) });
  }
  e.s(["f", 0, v], 127158), e.s(["e", 0, ({ lastUpdateAttempt: e2, errorCode: s2, updateType: r2, didUserJustTriggerUpdate: t2 }) => {
    let n2 = (0, m.O)({ lastUpdateAttempt: e2 }), l2 = (0, m.R)({ lastUpdateAttempt: e2 }), a2 = !!s2;
    return t2 && a2 && s2 ? (0, i.jsx)(w, { errorCode: s2 }) : e2 ? t2 && n2 ? (0, i.jsx)(C, { lastUpdateAttempt: e2, updateType: r2 }) : !t2 && n2 ? (0, i.jsx)(_, { lastUpdateAttempt: e2, updateType: (0, m.e)(e2) }) : t2 && l2 ? (0, i.jsx)(O, { lastUpdateAttempt: e2, updateType: r2 }) : null : null;
  }, "j", 0, A, "O", 0, b], 464492);
  var S = e.i(275885), k = e.i(191788), E = e.i(727961);
  e.i(734710);
  var I = e.i(78387), P = e.i(468738);
  e.s(["f", 0, function() {
    let [e2] = (0, E.hd)(), { refetchSubscription: i2 } = (0, f.l)(), s2 = (0, P.T)(), [r2, t2] = (0, k.useState)(false);
    return { attemptSeatUpdate: (0, k.useCallback)(async (r3) => {
      let { workspace: n2, subscription: l2, newSeatCount: a2, signal: o2, eventProperties: d2 } = r3;
      t2(true);
      try {
        let r4 = (e3) => (0, m.y)({ workspace: n2, subscription: l2, target: { seatCount: a2 }, eventProperties: d2, resolved: e3 });
        if (s2?.track(I.o.SEATS_UPDATE_STARTED, r4()), await e2({ variables: { workspaceId: n2.id, newSeatCount: a2 }, context: m.i, refetchQueries: [], update: (e3) => {
          e3.evict({ fieldName: "previewSubscriptionUpdate" }), e3.gc();
        } }), o2.aborted) return { kind: "aborted" };
        if (!i2) throw Error("Cannot refetch subscription");
        let t3 = await (0, m.c)(i2, { signal: o2 });
        if (o2.aborted || !t3) return { kind: "aborted" };
        let c2 = r4(t3);
        if ((0, m.E)(t3)) return s2?.track(I.o.SEATS_UPDATE_COMPLETE, c2), { kind: "success", resolvedSubscription: t3 };
        if ((0, m.O)(t3)) return s2?.track(I.o.SEATS_UPDATE_PAYMENT_PENDING, c2), { kind: "pending", resolvedSubscription: t3 };
        if ((0, m.R)(t3)) return s2?.track(I.o.SEATS_UPDATE_PAYMENT_FAILED, c2), { kind: "failed", resolvedSubscription: t3 };
        throw Error(`Unexpected attempt status: ${t3.lastUpdateAttempt?.status}`);
      } catch (i3) {
        if (o2.aborted) return { kind: "aborted" };
        let e3 = b({ error: i3 });
        return S.y(i3, { level: "error" }), s2?.track(I.o.SEATS_UPDATE_ERROR, { ...(0, m.y)({ workspace: n2, subscription: l2, target: { seatCount: a2 }, eventProperties: d2 }), error_message: i3?.message }), { kind: "error", errorCode: e3, error: i3 };
      } finally {
        t2(false);
      }
    }, [e2, i2, s2]), loading: r2 };
  }], 682567);
  var R = e.i(743373), N = e.i(53158), M = e.i(613616), T = e.i(555145), D = e.i(156518), L = e.i(524473), U = e.i(541075);
  e.i(828525);
  var z = e.i(896620), F = e.i(490091), G = e.i(575084);
  let W = L.Aq;
  G.jG;
  let X = L.VX;
  e.s(["O", 0, W, "X", 0, X], 264714);
  let H = ({ name: e2, icon: s2, testId: r2, handleRemoveClick: t2, saveRoomForPermissionChooser: l2 }) => (0, i.jsx)(M.f, { width: l2 ? "calc(100% - 100px)" : "", className: "searchbartag", "data-testid": r2, children: (0, i.jsxs)(D.E, { size: "md", minW: 105, children: [(0, i.jsx)(z.f, { label: e2, "aria-label": e2, children: (0, i.jsxs)(T.f, { flex: 1, children: [(0, i.jsx)(N.f, { size: 6, children: (0, i.jsx)(U.f, { icon: s2 }) }), (0, i.jsx)(n.f, { wordBreak: "break-all", display: "block", height: "100%", width: "100%", noOfLines: 1, maxW: l2 ? 170 : 300, lineHeight: "1.5", children: e2 })] }) }), (0, i.jsx)(D.G, { onClick: t2 })] }) });
  e.s(["b", 0, ({ selectedCollaborator: e2, handleRemoveClick: s2, saveRoomForPermissionChooser: r2 = false, blockingReason: t2 }) => {
    let l2 = e2 && (0, F.validate)(e2?.email || ""), o2 = !l2 || !!t2, d2 = r2 ? 170 : 300;
    return (0, i.jsx)(M.f, { width: r2 ? "calc(100% - 100px)" : "", className: "searchbartag", "data-testid": `searchbartag-collaborator-${e2.email}`, children: (0, i.jsxs)(D.E, { size: "md", minW: 110, ...o2 ? { colorScheme: "red" } : {}, children: ["id" in e2 ? (0, i.jsx)(z.f, { label: e2.email, "aria-label": e2.email, children: (0, i.jsxs)(T.f, { children: [(0, i.jsx)(R.E, { size: "2xs", m: 0, name: e2.displayName, src: e2.profileImageUrl }), (0, i.jsx)(n.f, { textTransform: "capitalize", wordBreak: "break-word", noOfLines: 1, maxW: d2, lineHeight: "1.5", children: e2.displayName })] }) }) : (0, i.jsx)(z.f, { label: l2 ? t2 || e2.email : (0, i.jsx)(a.O, { id: "XILg0L" }), "aria-label": e2.email, children: (0, i.jsxs)(T.f, { flex: 1, children: [(0, i.jsx)(N.f, { size: 6, children: (0, i.jsx)(U.f, { icon: o2 ? L._I : L.m_ }) }), (0, i.jsx)(n.f, { wordBreak: "break-all", display: "block", height: "100%", width: "100%", noOfLines: 1, maxW: d2, lineHeight: "1.5", children: e2.email })] }) }), (0, i.jsx)(D.G, { onClick: s2 })] }) }, "id" in e2 ? e2.id : e2.email);
  }, "X", 0, ({ selectedGroup: e2, handleRemoveClick: s2, saveRoomForPermissionChooser: r2 = false }) => (0, i.jsx)(H, { name: e2.name, icon: X, testId: `searchbartag-group-${e2.id}`, handleRemoveClick: s2, saveRoomForPermissionChooser: r2 }, e2.id)], 778396);
  let B = /["“”][^"“”]*["“”]/g, K = /^["“”](.*)["“”]$/, q = /[,;|\s]/, Y = /<([^<>]*)>/g;
  e.s(["f", 0, (e2) => e2.replace(B, (e3) => q.test(e3) ? " " : e3).split(/[,;|\n\r]+/).flatMap((e3) => {
    let i2 = [...e3.matchAll(Y)];
    return i2.length > 0 ? i2.map(([, e4]) => e4) : e3.split(/\s+/);
  }).map((e3) => e3.trim().replace(/^mailto:/i, "").replace(K, "$1")).filter((e3) => e3.length > 0)], 932069);
  var V = e.i(794229), Q = e.i(408500), Z = e.i(75151), $ = e.i(713225), J = e.i(18296), ee = e.i(96095), ei = e.i(976154), es = e.i(936150), er = e.i(842368), et = e.i(905377);
  e.s(["f", 0, ({ subscription: e2, newSeatCount: s2 }) => {
    let r2 = e2?.products?.[0]?.productPrice, l2 = e2?.products?.[0]?.key, o2 = (l2 && g.H[l2]?.name) ?? d.Wk, c2 = s2 - (0, et.w)(e2), { data: u2, loading: f2 } = (0, E.hE)({ variables: { subscriptionId: e2?.id || "", newProductPriceId: r2?.id || "", newSeatCount: s2 }, fetchPolicy: "cache-first" }), p2 = f2 && c2 > 0;
    (0, E.hE)({ variables: { subscriptionId: e2?.id || "", newProductPriceId: r2?.id || "", newSeatCount: s2 + 1 } });
    let h2 = r2?.price ?? 0, x2 = r2?.frequencyUnit, m2 = u2?.previewSubscriptionUpdate?.total, j2 = u2?.previewSubscriptionUpdate?.startingBalance ?? 0, v2 = u2?.previewSubscriptionUpdate?.endingBalance ?? 0, b2 = h2 * c2, A2 = v2 - j2, y2 = c2 <= 0 ? 0 : u2?.previewSubscriptionUpdate?.amountDue ?? 0, C2 = m2 ? b2 - m2 : 0, _2 = r2?.currency, O2 = (0, k.useCallback)((e3) => (0, es.f)(e3 / (0, er.c)(_2), { notation: "standard", currency: _2 }), [_2]), w2 = O2(0 === A2 ? 0 : -A2), S2 = O2(h2), I2 = O2(y2), P2 = O2(-C2), R2 = O2(b2), [N2, M2] = (0, k.useState)(false), [D2, L2] = (0, k.useState)(false);
    return (0, k.useEffect)(() => {
      p2 || (M2(C2 > 0), L2(A2 > 0));
    }, [A2, p2, C2]), (0, i.jsx)(t.f, { w: "100%", children: c2 <= 0 ? (0, i.jsx)(T.f, { justifyContent: "space-between", bg: "blue.50", w: "100%", rounded: "lg", p: 2, px: 4, children: (0, i.jsxs)(T.f, { justifyContent: "start", fontSize: "sm", spacing: 1, children: [(0, i.jsx)(n.f, { children: "Due today:" }), (0, i.jsx)("strong", { children: I2 })] }) }) : (0, i.jsx)(V.f, { allowToggle: true, bg: "blue.50", w: "100%", rounded: "lg", children: (0, i.jsxs)($.f, { border: "none", children: [(0, i.jsx)(Q.f, { children: (0, i.jsxs)(T.f, { justifyContent: "space-between", w: "100%", children: [(0, i.jsxs)(T.f, { justifyContent: "start", fontSize: "sm", spacing: 1, children: [(0, i.jsx)(n.f, { children: "Due today:" }), p2 ? (0, i.jsx)(ee.f, { h: 5, w: 16 }) : (0, i.jsx)("strong", { children: I2 })] }), (0, i.jsx)(Z.f, { color: "gray.600" })] }) }), (0, i.jsxs)(J.f, { children: [(0, i.jsxs)(T.f, { justifyContent: "space-between", w: "100%", children: [(0, i.jsxs)(T.f, { spacing: 1, children: [(0, i.jsxs)(n.f, { color: "blue.950", fontWeight: "700", fontSize: "sm", children: [o2, " ", (0, i.jsx)(a.O, { id: "K1YuwE", values: { additionalSeats: c2 } })] }), (0, i.jsxs)(n.f, { children: ["(x", c2, ")"] })] }), (0, i.jsx)(n.f, { fontWeight: "600", fontSize: "sm", children: R2 })] }), (0, i.jsx)(n.f, { color: "gray.600", fontSize: "sm", children: x2 === ei.nJ.Month ? (0, i.jsx)(a.O, { id: "OBe5Ly", values: { formattedCostPerSeat: S2 } }) : (0, i.jsx)(a.O, { id: "Y3vAvr", values: { formattedCostPerSeat: S2 } }) }), N2 && (0, i.jsxs)(T.f, { justifyContent: "space-between", w: "100%", children: [(0, i.jsx)(n.f, { fontSize: "sm", children: "Proration" }), p2 ? (0, i.jsx)(ee.f, { height: 5, p: 0.5, w: 16 }) : (0, i.jsx)(n.f, { color: "green.600", fontSize: "sm", children: P2 })] }), D2 && (0, i.jsxs)(T.f, { justifyContent: "space-between", w: "100%", children: [(0, i.jsx)(n.f, { fontSize: "sm", children: "Balance applied" }), p2 ? (0, i.jsx)(ee.f, { height: 5, p: 0.5, w: 16 }) : (0, i.jsx)(n.f, { fontSize: "sm", color: "green.600", children: w2 })] })] })] }) }) });
  }], 640806);
  var en = e.i(969641), el = e.i(721455), ea = e.i(148318), eo = e.i(182895), ed = e.i(704273), ec = e.i(259658), eu = e.i(935020), ef = e.i(918228), ep = e.i(408122);
  let eh = [ei.sk.Member, ei.sk.Admin], ex = [{ name: "flip", options: { padding: 8, rootBoundary: "viewport" } }, { name: "preventOverflow", options: { rootBoundary: "viewport" } }], em = { [ei.sk.Member]: { title: (0, i.jsx)(a.O, { id: "OQIfAF" }), description: (0, i.jsx)(a.O, { id: "p-3irh", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: d.H0 } }) }, [ei.sk.Admin]: { title: (0, i.jsx)(a.O, { id: "PXwFSw" }), description: (0, i.jsx)(a.O, { id: "VTtd6D" }) } };
  e.s(["f", 0, ({ role: e2, onChange: s2, isDisabled: r2 = false }) => (0, i.jsxs)(el.k, { closeOnSelect: true, isLazy: true, strategy: "fixed", placement: "bottom-end", modifiers: ex, children: [(0, i.jsx)(ea.f, { "data-testid": "invite-role-menu", as: en.f, size: "sm", variant: "ghost", isDisabled: r2, rightIcon: (0, i.jsx)(U.f, { icon: L.dH }), children: em[e2].title }), (0, i.jsx)(eu.f, { children: (0, i.jsx)(ed.f, { textAlign: "start", zIndex: "modalPopover", maxW: "sm", children: (0, i.jsx)(ec.f, { value: e2, title: ep.X._({ id: "_JDF0h" }), type: "radio", onChange: (e3) => s2(e3), children: eh.map((e3) => (0, i.jsx)(eo.f, { value: e3, alignItems: "start", pt: 3, "data-testid": `invite-role-option-${e3}`, children: (0, i.jsxs)(ef.f, { spacing: 0, children: [(0, i.jsx)(n.f, { mt: -1, children: em[e3].title }), (0, i.jsx)(n.f, { fontSize: "sm", color: "gray.500", children: em[e3].description })] }) }, e3)) }) }) })] })], 960844);
}, 253624, 501013, 656806, 370556, 824479, 851734, (e) => {
  "use strict";
  e.s(["E", () => em, "I", () => ex], 253624), e.s(["f", () => ed], 824479);
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), t = e.i(335799), n = e.i(402818), l = e.i(613616), a = e.i(555145), o = e.i(818315), d = e.i(676828), c = e.i(775493), u = e.i(704077), f = e.i(112010), p = e.i(588183), h = e.i(75495), x = e.i(575329), m = e.i(751827), j = e.i(96095), g = e.i(918228), v = e.i(887527), b = e.i(620020), A = e.i(864860), y = e.i(358280), C = e.i(275885), _ = e.i(653162), O = e.i(191788);
  let w = ({ root: e2, particles: i2, decay: s2, lifetime: r2, updateParticle: t2, onFinish: n2 }) => {
    let l2 = 0, a2 = () => {
      i2.forEach((e3) => t2(e3, l2 / r2, s2)), (l2 += 1) < r2 ? window.requestAnimationFrame(a2) : (i2.forEach((i3) => {
        if (i3.element.parentNode === e2) return e2.removeChild(i3.element);
      }), n2());
    };
    window.requestAnimationFrame(a2);
  }, { PI: S } = Math, k = (e2, i2) => {
    let s2 = Math.ceil(e2);
    return Math.floor(Math.random() * (Math.floor(i2) - s2)) + s2;
  }, E = (e2, i2, s2, r2) => {
    let t2 = S / 180 * i2, { random: n2 } = Math;
    return { x: 0, y: 0, z: 0, height: 0, wobble: 10 * n2(), velocity: 0.5 * s2 + n2() * s2, angle2D: -(S / 180 * e2) + (0.5 * t2 - n2() * t2), angle3D: -(S / 4) + n2() * (S / 2), tiltAngle: n2() * S, differentiator: r2 };
  }, I = ["#A45BF1", "#25C6F6", "#72F753", "#F76C88", "#F5F770"], P = [-0.6, -0.3, 0, 0.3, 0.6], R = (e2, i2, s2) => {
    let { x: r2, y: t2, tiltAngle: n2, wobble: l2, angle2D: a2, angle3D: o2, velocity: d2, differentiator: c2 } = e2.physics;
    e2.physics.x += Math.cos(a2) * d2, e2.physics.y += Math.sin(a2) * d2, e2.physics.z += Math.sin(o2) * d2, e2.physics.wobble += 0.05, e2.physics.velocity *= s2, e2.physics.y += 3.5, e2.physics.tiltAngle += 0.15;
    let u2 = r2 + (P[c2] * i2 * l2 * l2 + 20 * (c2 % 2 ? Math.sin(l2 / 4) : Math.cos(l2 / 4))), f2 = t2 + 5 * Math.sin(l2);
    e2.element.style.transform = `translate3d(${u2}px, ${f2}px, 0) rotate3d(1, 1, 1, ${c2 % 2 ? n2 : -1 * n2}rad)`, e2.element.style.scale = `${1 - 0.2 * i2}`, i2 > 0.5 && (e2.element.style.opacity = `${2 - 2 * i2}`);
  }, N = ["\u{1F913}", "\u{1F60A}", "\u{1F973}"], M = [-0.6, -0.3, 0, 0.3, 0.6], T = (e2, i2, s2) => {
    let { x: r2, y: t2, tiltAngle: n2, angle2D: l2, velocity: a2, differentiator: o2, wobble: d2 } = e2.physics;
    e2.physics.x += Math.cos(l2) * a2, e2.physics.y += Math.sin(l2) * a2, e2.physics.wobble += 0, e2.physics.velocity *= s2, e2.physics.y += 5, e2.physics.tiltAngle += 0.05;
    let c2 = r2 + (M[o2] * i2 * d2 * d2 + 20 * Math.sin(d2 / 4));
    e2.element.style.transform = `translate3d(${c2}px, ${t2}px, 0) rotate3d(0, 0, 1, ${o2 % 2 ? n2 : -1 * n2}rad)`, i2 > 0.5 && (e2.element.style.opacity = `${2 - 2 * i2}`);
  };
  var D = `<svg width="100%" viewBox="0 0 976 3040" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M489.693 1269.49C489.773 1378.79 410.493 1466.8 389.107 1571.11C384.147 1595.33 382.893 1620.12 386.187 1644.64C389.44 1668.83 399.28 1691.16 409.04 1713.29C419.253 1736.44 429.28 1760.11 429.453 1785.83C429.64 1812.27 416.307 1836.8 408.933 1861.59C396 1905.15 409.613 1948.88 425.213 1989.73C442.04 2033.83 461.387 2077.87 456.6 2126.17C453.92 2153.15 444.147 2179.13 434.2 2204.13C424.173 2229.35 413.72 2254.28 405.507 2280.17C389.213 2331.51 379.493 2385.83 378.267 2439.72C377.693 2464.89 380.333 2490.25 388.667 2514.11C397.053 2538.09 412.6 2558.75 424.733 2580.84C449.907 2626.64 458.453 2681 451.053 2732.52C443.853 2782.56 414.227 2825.99 408.893 2876.35C404.44 2918.39 416.733 2961.63 440.08 2996.53C450.373 3011.91 463.267 3025.44 477.867 3036.75C480.773 3039 484.88 3034.95 481.947 3032.68C446.147 3004.96 423.24 2964.2 415.907 2919.71C412.107 2896.61 413.627 2872.95 419.427 2850.35C426.053 2824.51 438.067 2800.36 446.667 2775.17C462.44 2729 463.147 2678.51 450.92 2631.45C444.733 2607.64 434.453 2585.4 421.893 2564.32C407.933 2540.91 394.307 2518.68 388.32 2491.71C382.493 2465.45 383.413 2438 385.56 2411.37C387.853 2382.85 392.467 2354.56 398.827 2326.67C405 2299.61 413.253 2273.05 423.107 2247.12C432.533 2222.27 443.533 2198.05 451.867 2172.8C459.707 2149.04 464.387 2124.29 463 2099.23C461.773 2077.19 455.64 2055.65 448.467 2034.89C433.587 1991.8 411.307 1949.77 409.413 1903.37C408.36 1877.76 417.12 1854.67 425.587 1830.97C433.68 1808.33 437.44 1786.41 432.787 1762.6C428.307 1739.63 417.333 1718.23 408.12 1696.91C397.267 1671.77 390.413 1646.41 390.013 1618.89C388.387 1509.52 469.707 1420.85 490.813 1316.72C493.973 1301.19 495.467 1285.33 495.453 1269.49C495.453 1265.77 489.693 1265.77 489.693 1269.49" stroke="#7A7E82" stroke-width="4"/>
<path d="M555.653 1298.41H423.52C415.173 1298.41 408.413 1305.17 408.413 1313.52C408.413 1321.85 415.173 1328.63 423.52 1328.63H555.653C564 1328.63 570.76 1321.85 570.76 1313.52C570.76 1305.17 564 1298.41 555.653 1298.41Z" fill="currentColor"/>
<path d="M555.653 1298.41H423.52C415.173 1298.41 408.413 1305.17 408.413 1313.52C408.413 1321.85 415.173 1328.63 423.52 1328.63H555.653C564 1328.63 570.76 1321.85 570.76 1313.52C570.76 1305.17 564 1298.41 555.653 1298.41Z" fill="black" fill-opacity="0.1"/>
<path d="M975.133 528.947C975.133 820.667 756.973 1255.43 487.853 1255.43C218.733 1255.43 0.559814 820.667 0.559814 528.947C0.559814 237.227 218.733 0.733359 487.853 0.733359C756.973 0.733359 975.133 237.227 975.133 528.947Z" fill="currentColor"/>
<path d="M549.04 1298.41C531.293 1285.91 519.893 1269.95 512.587 1254.2C504.387 1255.01 496.147 1255.43 487.853 1255.43C481.04 1255.43 474.28 1255.15 467.546 1254.6C460.226 1270.21 448.867 1286.01 431.253 1298.41H549.04Z" fill="currentColor"/>
<path d="M211.413 569.213C193.787 569.213 175.947 564.4 160.92 555.24C128.133 535.293 108.133 498.56 101.147 460.827C97.0133 438.533 96.9468 415.827 99.1068 393.214C120.627 308.28 168.453 234.48 233.467 183.733C246.947 173.213 261.16 163.693 276.027 155.267C280.347 152.813 284.72 150.467 289.147 148.2C291.707 147.373 294.347 146.92 297.12 146.92C301.347 146.92 305.907 147.974 311.067 150.414C332.773 160.64 334.36 192.213 323.693 213.72C313.04 235.226 294.187 251.8 283.413 273.253C262 315.88 276.48 366.707 287.347 413.147C298.213 459.6 302.427 515.373 267.8 548.187C252.707 562.48 232.227 569.213 211.413 569.213" fill="white" fill-opacity="0.2"/>
<path d="M785.133 110.4C863.72 204.187 911.613 328.747 911.613 465.414C911.613 757.147 693.44 1191.89 424.32 1191.89C350.973 1191.89 281.413 1159.6 219.013 1106.71C296.067 1196.16 388.48 1255.43 487.853 1255.43C756.973 1255.43 975.133 820.667 975.133 528.947C975.133 358.547 900.693 206.987 785.133 110.4Z" fill="black" fill-opacity="0.1"/>
</svg>`;
  let L = ["#A45BF1", "#25C6F6", "#72F753", "#F76C88", "#F5F770"], U = [-0.6, -0.3, 0, 0.3, 0.6], z = (e2, i2, s2) => {
    let { x: r2, y: t2, tiltAngle: n2, angle2D: l2, velocity: a2, differentiator: o2, wobble: d2 } = e2.physics;
    e2.physics.x += 0.5 * Math.cos(l2) * a2, e2.physics.y += 0.5 * Math.sin(l2) * a2, e2.physics.wobble += 0, e2.physics.velocity *= s2, e2.physics.tiltAngle += 0.1;
    let c2 = r2 + (U[o2] * i2 * d2 * d2 + 20 * Math.sin(d2));
    e2.element.style.transform = `translate3d(${c2}px, ${t2}px, 0) rotate3d(0, 0, 1, ${o2 % 2 ? Math.sin(n2 / 4) / 3 : Math.cos(n2 / 4) / 3}rad)`, e2.element.style.scale = `${1 - 0.2 * i2}`, i2 > 0.5 && (e2.element.style.opacity = `${2 - 2 * i2}`);
  }, F = (e2, i2, s2) => {
    let [r2, t2] = (0, O.useState)(false), n2 = () => {
      t2(false);
    };
    return { reward: (0, O.useCallback)(() => {
      let r3, l2 = ((r3 = document.getElementById(e2)) || console.error(`Element with an ID of ${e2} could not be found. Please provide a valid ID.`), r3);
      if (l2) switch (t2(true), i2) {
        case "confetti":
          ((e3, i3, s3) => {
            let { elementCount: r4 = 50, elementSize: t3 = 8, colors: n3 = I, angle: l3 = 90, spread: a2 = 45, decay: o2 = 0.94, lifetime: d2 = 200, startVelocity: c2 = 35, zIndex: u2 = 0, position: f2 = "fixed", onAnimationComplete: p2 } = s3 || {}, h2 = Array.from({ length: r4 }).map((i4, s4) => {
              let r5 = document.createElement("span");
              return r5.style["background-color"] = n3[s4 % n3.length], r5.style.width = `${t3}px`, r5.style.height = `${t3}px`, r5.style.position = f2, r5.style.zIndex = `${u2}`, e3.appendChild(r5), { element: r5, differentiator: k(0, P.length) };
            }).map(({ element: e4, differentiator: i4 }) => ({ element: e4, physics: E(l3, a2, c2, i4) }));
            w({ root: e3, particles: h2, decay: o2, lifetime: d2, updateParticle: R, onFinish: () => {
              "function" == typeof p2 && p2(), i3();
            } });
          })(l2, n2, s2);
          break;
        case "emoji":
          ((e3, i3, s3) => {
            let { elementCount: r4 = 20, elementSize: t3 = 25, emoji: n3 = N, angle: l3 = 90, spread: a2 = 45, decay: o2 = 0.94, lifetime: d2 = 200, startVelocity: c2 = 35, zIndex: u2 = 0, position: f2 = "fixed", onAnimationComplete: p2 } = s3 || {}, h2 = Array.from({ length: r4 }).map((i4, s4) => {
              let r5 = document.createElement("span");
              return r5.innerHTML = n3[s4 % n3.length], r5.style.fontSize = `${t3 + k(0, 4)}px`, r5.style.position = f2, r5.style.zIndex = `${u2}`, e3.appendChild(r5), { element: r5, differentiator: k(0, M.length) };
            }).map(({ element: e4, differentiator: i4 }) => ({ element: e4, physics: E(l3, a2, c2, i4) }));
            w({ root: e3, particles: h2, decay: o2, lifetime: d2, updateParticle: T, onFinish: () => {
              "function" == typeof p2 && p2(), i3();
            } });
          })(l2, n2, s2);
          break;
        case "balloons":
          ((e3, i3, s3) => {
            let { angle: r4 = 90, decay: t3 = 0.999, spread: n3 = 50, startVelocity: l3 = 3, elementCount: a2 = 10, elementSize: o2 = 20, lifetime: d2 = 600, zIndex: c2 = 0, position: u2 = "fixed", colors: f2 = L, onAnimationComplete: p2 } = s3 || {}, h2 = Array.from({ length: a2 }).map((i4, s4) => {
              let r5 = document.createElement("span");
              return r5.innerHTML = D, r5.style.width = `${o2}px`, r5.style.position = u2, r5.style.color = f2[s4 % f2.length], r5.style.zIndex = `${c2}`, r5.addEventListener("click", (i5) => {
                r5.parentNode === e3 && e3.removeChild(r5);
              }, { once: true }), e3.appendChild(r5), { element: r5, differentiator: k(0, U.length) };
            }).map(({ element: e4, differentiator: i4 }) => ({ element: e4, physics: E(r4, n3, l3, i4) }));
            w({ root: e3, particles: h2, decay: t3, lifetime: d2, updateParticle: z, onFinish: () => {
              "function" == typeof p2 && p2(), i3();
            } });
          })(l2, n2, s2);
          break;
        default:
          console.error(`${i2} is not a valid react-rewards type.`);
      }
    }, [s2, e2, i2]), isAnimating: r2 };
  };
  e.s(["f", 0, F], 501013);
  var G = e.i(727961), W = e.i(976154);
  e.i(144786);
  var X = e.i(849187), H = e.i(103104), B = e.i(936150), K = e.i(601583), q = e.i(266221);
  let Y = ({ subscription: e2, children: s2, fallback: r2 = null, blockedBehavior: t2, surface: n2, isOpen: l2 = true }) => {
    let a2 = (0, q.H)(e2), o2 = (0, O.useRef)(false), d2 = l2 && true === a2 && "unexpected" === t2;
    return ((0, O.useEffect)(() => {
      if (!d2) {
        o2.current = false;
        return;
      }
      o2.current || (o2.current = true, C.T("WebPurchaseGate blocked an unexpected purchase flow", { level: "warning", tags: { surface: n2, billingProvider: e2?.billingProvider }, extra: { workspaceId: e2?.workspaceId, subscriptionId: e2?.id } }));
    }, [d2, n2, e2?.billingProvider, e2?.workspaceId, e2?.id]), void 0 === a2) ? null : (0, i.jsx)(i.Fragment, { children: a2 ? r2 : s2 });
  };
  e.s(["f", 0, Y], 656806), e.i(832019);
  var V = e.i(736386), Q = e.i(547059), Z = e.i(842368);
  let $ = ({ previewData: e2, newProductPrice: i2, seatCount: s2 }) => {
    let r2 = e2?.currency ? (0, Z.c)(e2.currency) : 100, t2 = e2 && i2 && i2.currency ? s2 * (i2.price || 0) / (0, Z.c)(i2.currency) : null, n2 = t2 && e2?.total ? Math.min(t2, t2 - e2?.total / r2) : 0, l2 = "number" == typeof e2?.startingBalance && "number" == typeof e2?.endingBalance ? (Math.abs(e2?.startingBalance) - Math.abs(e2?.endingBalance)) / r2 : 0, a2 = e2 && e2.currency ? (0, B.f)((e2.amountDue || 0) / r2, { currency: e2.currency }) : null, o2 = t2 && i2 && i2.currency ? (0, B.f)(t2, { currency: i2.currency }) : null, d2 = e2 && i2 && i2.currency ? (0, B.f)((i2.price || 0) / (0, Z.c)(i2.currency), { currency: i2.currency }) : null, c2 = e2 && e2.currency && n2 > 0 ? (0, B.f)(n2, { currency: e2.currency }) : null, u2 = e2 && e2.currency && l2 > 0 ? (0, B.f)(l2, { currency: e2.currency }) : null;
    return { accountBalance: l2, accountBalanceFormatted: u2, newPerSeatPrice: d2, proratedUpgradePrice: a2, prorationAmount: n2, prorationCredit: c2, totalPrice: o2 };
  };
  e.s(["f", 0, $], 370556);
  var J = e.i(946840), ee = e.i(418755);
  e.i(734710);
  var ei = e.i(78387), es = e.i(468738), er = e.i(25747);
  e.i(188970);
  var et = e.i(905377), en = e.i(869557), el = e.i(876247), ea = e.i(464492), eo = e.i(601628);
  function ed() {
    let [e2] = (0, G.Qo)(), { refetchSubscription: i2 } = (0, V.l)(), { canReactivate: s2, handleReactivate: r2 } = (0, eo.f)(), t2 = (0, es.T)();
    return (0, O.useCallback)(async (n2) => {
      let { subscription: l2, target: a2, signal: o2, workspace: d2, eventProperties: c2 } = n2;
      try {
        if (!l2?.id || !a2.productKey || !a2.productPrice?.id) throw Error("Missing required inputs for pending plan upgrade");
        let n3 = { productKey: a2.productKey, productPrice: a2.productPrice, seatCount: a2.seatCount };
        if (await e2({ variables: { id: l2.id, productPriceId: a2.productPrice.id, ...null != a2.seatCount ? { newSeatCount: a2.seatCount } : {} }, context: J.i }), o2.aborted) return { kind: "aborted" };
        if (!i2) throw Error("Cannot refetch subscription");
        let u2 = await (0, J.c)(i2, { signal: o2 });
        if (o2.aborted || !u2) return { kind: "aborted" };
        let f2 = (0, J.y)({ workspace: d2, subscription: l2, target: n3, eventProperties: c2, resolved: u2 });
        if ((0, J.E)(u2)) return t2?.track(ei.o.UPGRADE_COMPLETE, f2), s2 && r2(), { kind: "success", resolvedSubscription: u2 };
        if ((0, J.O)(u2)) return t2?.track(ei.o.UPGRADE_PAYMENT_PENDING, f2), { kind: "pending", resolvedSubscription: u2 };
        if ((0, J.R)(u2)) return t2?.track(ei.o.UPGRADE_PAYMENT_FAILED, f2), { kind: "failed", resolvedSubscription: u2 };
        throw Error(`Unexpected attempt status: ${u2.lastUpdateAttempt?.status}`);
      } catch (i3) {
        if (o2.aborted) return { kind: "aborted" };
        let e3 = (0, ea.O)({ error: i3 });
        return C.y(i3, { level: "error" }), t2?.track(ei.o.UPGRADE_ERROR, { ...d2?.id ? { workspaceId: d2.id } : {}, ...l2?.id ? { subscriptionId: l2.id } : {}, error_message: i3?.message }), { kind: "error", errorCode: e3, error: i3 };
      }
    }, [e2, i2, t2, s2, r2]);
  }
  var ec = e.i(493735), eu = e.i(652474);
  e.i(185340);
  class ef extends Error {
  }
  let ep = ({ workspaceId: e2 }) => {
    let [i2] = (0, G.th)(), [s2, r2] = (0, O.useState)(null), [t2, n2] = (0, O.useState)(true);
    return (0, O.useEffect)(() => {
      r2(null), n2(true), i2({ variables: { workspaceId: e2 } }).then((e3) => {
        let i3, s3;
        if (e3.error) throw Error("GraphQL error: " + JSON.stringify(e3.error));
        let t3 = e3.data?.products;
        if (!t3 || !t3.length) throw C.y("[getProducts] No products returned", { extra: { data: e3.data } }), new ef("[getProducts] No products returned");
        r2((s3 = { pro: i3 = { monthly: void 0, yearly: void 0 }, plus: i3, ultra: i3, team: i3, business: i3, enterprise: i3 }, t3?.forEach((e4) => {
          if (!eu.PAID_PRODUCT_KEYS.includes(e4.key)) return;
          let i4 = e4.prices?.find((e5) => e5.frequencyUnit === W.nJ.Month), r3 = e4.prices?.find((e5) => e5.frequencyUnit === W.nJ.Year);
          s3[e4.key] = { monthly: i4, yearly: r3 };
        }), s3));
      }).catch((e3) => {
        e3 instanceof ef || console.error("[getProducts] err", e3);
      }).finally(() => {
        n2(false);
      });
    }, [e2, i2]), { productPrices: s2, isLoading: t2 };
  };
  e.s(["f", 0, ep], 851734);
  var eh = e.i(25869);
  let ex = () => {
    let e2 = (0, ee.t)(), s2 = (0, ee.g)(Q.z), { status: r2, productKey: t2, productPrice: n2, productFrequency: l2, oldPlan: a2, oldFrequency: o2, numSeats: d2, upgradeErrorCode: c2 } = s2, { refetch: u2 } = (0, er.G)(), { subscription: f2, refetchSubscription: p2, product: h2 } = (0, V.l)(), [x2] = (0, G.Qo)(), { canReactivate: m2, handleReactivate: j2 } = (0, eo.f)(), { data: g2, refetch: v2 } = (0, G.hE)({ variables: { subscriptionId: f2?.id || "", newProductPriceId: n2?.id || "", ...d2 ? { newSeatCount: d2 } : {} }, skip: !f2?.id || !n2?.id || !s2.isOpen }), A2 = (0, b.f)(), w2 = (0, es.T)(), S2 = (0, en.f)(), { productPrices: k2 } = ep({ workspaceId: S2?.id }), E2 = (0, X.S)("pendingSubscriptionUpgrades"), I2 = ed(), { blockSubscriptionUpdates: P2, blockPayments: R2 } = (0, q.U)(), N2 = g2?.previewSubscriptionUpdate?.amountDue ?? 0, M2 = P2 || R2 && N2 > 0, T2 = (0, O.useRef)(null), D2 = (0, O.useCallback)(() => {
      T2.current?.abort(), e2((0, Q.Q)()), h2 && "verifying" !== s2.status && "complete" !== s2.status && w2?.track(ei.o.UPGRADE_ABANDONED, { ...(0, et.f)(S2, f2), abandonment_step: "modal_view", new_plan: (0, Z.h)(h2, l2) });
    }, [w2, e2, s2.status, h2, S2, f2, l2]), L2 = (0, O.useCallback)(async () => new Promise((e3, s3) => {
      if (!p2) return void s3();
      let r3 = 0, n3 = setInterval(() => {
        r3++, p2().then(({ data: a3 }) => {
          let o3 = a3?.subscription?.products?.[0];
          o3?.key !== t2 || l2 && l2 !== o3?.productPrice?.frequencyUnit ? r3 > 25 && (clearInterval(n3), A2({ title: (0, i.jsx)(y.O, { id: "7O1OBC" }), status: "error", duration: null }), s3()) : (clearInterval(n3), e3());
        });
      }, 500);
    }), [l2, t2, p2, A2]), U2 = (0, O.useCallback)((e3) => {
      h2 && w2?.track(ei.o.UPGRADE_ERROR, { ...(0, et.f)(S2, f2), error_message: e3?.message, new_plan: (0, Z.h)(h2, l2) });
    }, [w2, h2, S2, f2, l2]), z2 = (0, O.useCallback)(async () => {
      let s3 = f2?.id, r3 = n2?.id;
      if (s3 && r3) {
        if (M2) throw Error("Cannot upgrade subscription because payment is blocked");
        if (e2((0, Q.s)(null)), e2((0, Q.n)("in-progress")), h2 && w2?.track(ei.o.UPGRADE_STARTED, { ...(0, et.f)(S2, f2), new_plan: (0, Z.h)(h2, l2) }), E2) {
          T2.current = new AbortController();
          let i2 = await I2({ subscription: f2, target: { productKey: t2, productPrice: n2, seatCount: d2 ?? void 0 }, signal: T2.current.signal, workspace: S2, eventProperties: { modal_source: "subscription_upgrade_modal" } });
          if ("aborted" === i2.kind) return;
          "error" === i2.kind && e2((0, Q.s)(i2.errorCode)), u2?.(), e2((0, Q.n)("complete"));
          return;
        }
        try {
          var a3;
          await x2({ variables: { id: s3, productPriceId: r3, ...d2 ? { newSeatCount: d2 } : {} }, awaitRefetchQueries: true }), e2((0, Q.n)("verifying")), await L2(), m2 && j2(), h2 && w2?.track(ei.o.UPGRADE_COMPLETE, { ...(0, et.f)(S2, f2), previous_plan: (0, Z.h)(h2, o2), new_plan: (0, Z.h)(h2, l2), renewal_date: (a3 = /* @__PURE__ */ new Date(), (0, _.f)(a3, 12, void 0)).toISOString() }), u2?.();
        } catch (e3) {
          console.error(e3), A2({ title: (0, i.jsx)(ea.j, { errorCode: (0, ea.O)({ error: e3 }) }), status: "error", duration: null }), U2(e3);
        }
      }
    }, [e2, d2, x2, E2, I2, L2, M2, h2, U2, w2, A2, S2, f2, l2, m2, j2, o2, t2, n2, u2]), F2 = f2?.products?.[0]?.key, H2 = (0, O.useCallback)(({ newPlan: i2, newFrequency: s3, newNumSeats: r3, source: t3 }) => {
      let n3 = i2 ? s3 === W.nJ.Month ? k2?.[i2]?.monthly : k2?.[i2]?.yearly : void 0;
      if (!n3 || !h2) return void C.T("SubscriptionUpgradeModal not shown because no product price or plan was found", { level: "error", extra: { hasProductPrices: !!k2, newPlan: i2, newFrequency: s3 } });
      let l3 = (0, et.k)(f2);
      e2((0, Q.e)({ productKey: i2 ?? void 0, productPrice: n3, productFrequency: s3, oldPlan: F2, oldFrequency: l3, numSeats: r3 })), e2((0, Q.q)(null)), f2?.id && n3?.id && v2({ subscriptionId: f2.id, newProductPriceId: n3.id }).then((i3) => {
        e2((0, Q.q)(i3.data?.previewSubscriptionUpdate || null));
      }).catch((e3) => {
        console.error("\u274C Failed to preview subscription change:", e3);
      }), w2?.track(ei.o.UPGRADE_MODAL_VIEW, { ...(0, et.f)(S2, f2), new_plan: (0, Z.h)(i2, s3), new_num_seats: r3, modal_source: t3 });
    }, [k2, h2, S2, f2, e2, F2, v2, w2]), K2 = (0, eh.z)({ fromProduct: a2, toProduct: t2 }), Y2 = !!t2 && !!(k2?.[t2]?.monthly?.price && k2?.[t2]?.yearly?.price), $2 = 0, J2 = "";
    if (t2 && l2 === W.nJ.Year && Y2) {
      let e3 = k2?.[t2]?.monthly?.price, i2 = n2?.price;
      i2 && e3 && ($2 = Math.round(100 * (1 - i2 / (12 * e3))), J2 = (0, B.f)(+((12 * e3 - i2) / (0, Z.c)(n2.currency)).toFixed(2), { notation: "standard", currency: n2.currency }));
    }
    return { showSubscriptionUpgradeModal: H2, subscriptionUpgradeStatus: r2, newProduct: t2, newProductFrequency: l2, newProductPrice: n2, oldProduct: a2, oldProductFrequency: o2, numSeats: d2, isPlanUpgrade: K2, showPaymentBlockedAlert: M2, pendingUpdatesEnabled: E2, upgradeErrorCode: c2, previewData: g2?.previewSubscriptionUpdate, onClose: D2, onConfirmClick: z2, savingsPercentage: $2, savingsAmount: J2, newPlanHasMonthlyAndAnnual: Y2 };
  }, em = () => {
    let { subscription: e2 } = (0, V.l)(), { isOpen: s2 } = (0, ee.g)(Q.z);
    return (0, i.jsx)(Y, { surface: "SubscriptionUpgradeModal", blockedBehavior: "unexpected", isOpen: s2, subscription: e2, children: (0, i.jsx)(ej, {}) });
  }, ej = () => {
    let e2 = (0, ee.g)(Q.z), s2 = ex(), { subscriptionUpgradeStatus: l2, newProduct: o2, newProductPrice: d2, newProductFrequency: b2, oldProduct: C2, oldProductFrequency: _2, numSeats: w2, isPlanUpgrade: S2, showPaymentBlockedAlert: k2, pendingUpdatesEnabled: E2, upgradeErrorCode: I2, previewData: P2, savingsPercentage: R2, savingsAmount: N2, newPlanHasMonthlyAndAnnual: M2, onClose: T2, onConfirmClick: D2 } = s2 || {}, { subscription: L2, refetchSubscription: U2 } = (0, V.l)(), { refetch: z2 } = (0, er.G)(), F2 = L2?.workspaceId, [, { refetch: X2 }] = (0, G.Xh)({ variables: { workspaceId: F2 } }), H2 = w2 || L2?.products?.[0]?.units || 1, B2 = _2 === W.nJ.Month && b2 === W.nJ.Year, q2 = C2 === o2, { accountBalance: Y2, accountBalanceFormatted: ei2, newPerSeatPrice: es2, proratedUpgradePrice: et2, prorationAmount: en2, prorationCredit: eo2, totalPrice: ed2 } = $({ previewData: P2, newProductPrice: d2, seatCount: H2 }), eu2 = L2?.nextBillingTime, ef2 = L2?.products?.[0]?.productPrice?.frequencyUnit, ep2 = (0, O.useMemo)(() => ef2 === b2 ? eu2 : "month" === b2 ? (0, Z.R)(/* @__PURE__ */ new Date()).toISOString() : (0, Z.D)(/* @__PURE__ */ new Date()).toISOString(), [ef2, eu2, b2]), eh2 = o2 && ec.H[o2].name, em2 = o2 && ec.H[o2].gammaName, ej2 = b2 === W.nJ.Month ? "month" : "year", ev = C2 && ec.H[C2].name, eb = (0, O.useCallback)(() => {
      U2?.(), z2?.(), X2?.(), T2?.();
    }, [T2, U2, z2, X2]);
    if (!e2.isOpen || !s2 || !o2 || !L2) return null;
    let eA = E2 ? "complete" === l2 && (0, J.E)(L2) : "verifying" === l2;
    return (0, i.jsxs)(c.n, { isOpen: e2.isOpen, onClose: eb, trapFocus: false, size: eA ? "2xl" : "xl", children: [(0, i.jsx)(m.f, {}), eA ? (0, i.jsx)(eg, { onClose: eb, newProduct: o2, newProductFrequency: b2, isPlanUpgrade: S2 }) : (0, i.jsxs)(p.f, { children: [(0, i.jsx)(x.f, { children: S2 ? "month" === b2 ? (0, i.jsx)(y.O, { id: "FG3A1r", values: { newProductTypePronoun: eh2 } }) : (0, i.jsx)(y.O, { id: "ub8_Y-", values: { newProductTypePronoun: eh2 } }) : "month" === b2 ? (0, i.jsx)(y.O, { id: "hQCypN", values: { newProductTypePronoun: eh2 } }) : (0, i.jsx)(y.O, { id: "oeeGBI", values: { newProductTypePronoun: eh2 } }) }), (0, i.jsx)(f.f, {}), (0, i.jsx)(u.f, { children: (0, i.jsxs)(g.f, { spacing: 4, children: [B2 && M2 && (0, i.jsx)(v.f, { mb: 2, children: (0, i.jsx)(y.O, { id: "iHAmbK", values: { savingsPercentage: R2, savingsAmount: N2 }, components: { 0: (0, i.jsx)(v.f, { fontWeight: "bold", color: "green.600", as: "span" }), 1: (0, i.jsx)(v.f, { as: "span" }) } }) }), (0, i.jsxs)(g.f, { bg: "blue.50", p: 4, borderRadius: "lg", children: [(0, i.jsxs)(g.f, { spacing: 0, children: [(0, i.jsxs)(a.f, { w: "100%", justify: "space-between", spacing: 1, children: [(0, i.jsx)(v.f, { as: "span", fontWeight: "bold", children: em2 }), (0, i.jsx)(v.f, { color: "gray.700", children: H2 && H2 > 1 && `(x${H2})` }), (0, i.jsx)(A.f, {}), es2 ? (0, i.jsx)(v.f, { children: ed2 }) : (0, i.jsx)(j.f, { h: 5, w: 15 })] }), H2 && H2 > 1 && (0, i.jsx)(v.f, { fontSize: "sm", color: "gray.600", children: es2 ? "year" === ej2 ? (0, i.jsx)(y.O, { id: "AWNF80", values: { newPerSeatPrice: es2 } }) : (0, i.jsx)(y.O, { id: "eCItNz", values: { newPerSeatPrice: es2 } }) : (0, i.jsx)(j.f, { h: 4, w: 30 }) })] }), P2 ? (0, i.jsxs)(g.f, { spacing: 2, children: [en2 > 0 && (0, i.jsxs)(a.f, { justify: "space-between", children: [(0, i.jsx)(v.f, { fontWeight: "medium", children: (0, i.jsx)(y.O, { id: "axBiAh" }) }), (0, i.jsxs)(v.f, { color: "green.600", children: ["-", eo2] })] }), Y2 > 0 && (0, i.jsxs)(a.f, { justify: "space-between", children: [(0, i.jsx)(v.f, { fontWeight: "medium", children: (0, i.jsx)(y.O, { id: "hzBYbK" }) }), (0, i.jsxs)(v.f, { color: "green.600", children: ["-", ei2] })] })] }) : (0, i.jsxs)(g.f, { bg: "gray.100", p: 4, spacing: 3, children: [(0, i.jsxs)(a.f, { justify: "space-between", children: [(0, i.jsx)(j.f, { h: 5, w: 95 }), (0, i.jsx)(j.f, { h: 5, w: 65 })] }), (0, i.jsxs)(a.f, { justify: "space-between", children: [(0, i.jsx)(j.f, { h: 5, w: 100 }), (0, i.jsx)(j.f, { h: 5, w: 65 })] })] }), (0, i.jsx)(n.f, { borderColor: "gray.300", my: 2 }), (0, i.jsxs)(a.f, { justify: "space-between", fontSize: "lg", children: [(0, i.jsx)(v.f, { fontWeight: "bold", children: (0, i.jsx)(y.O, { id: "tV8kNA" }) }), et2 ? (0, i.jsx)(v.f, { fontWeight: "bold", children: et2 }) : (0, i.jsx)(j.f, { h: 6, w: 20 })] }), (0, i.jsx)(v.f, { fontSize: "xs", color: "gray.700", children: (0, i.jsx)(y.O, { id: "C0VHmp" }) })] }), (0, i.jsx)(g.f, { spacing: 0, children: (0, i.jsxs)(v.f, { fontSize: "sm", color: "gray.700", children: [(0, i.jsx)(y.O, { id: "PQmzn8" }), " ", ep2 && (0, K.C)(ep2, "PPP")] }) }), k2 && (0, i.jsx)(el.f, { updateYourBillingInformationReason: (0, i.jsx)(y.O, { id: "7_vhDM" }) }), (0, i.jsx)(ea.e, { lastUpdateAttempt: L2.lastUpdateAttempt ?? null, errorCode: I2, updateType: "upgrade", didUserJustTriggerUpdate: E2 && "complete" === l2 })] }) }), (0, i.jsx)(h.f, { children: (0, i.jsxs)(t.f, { orientation: "vertical", w: "100%", children: [(0, i.jsx)(r.f, { variant: "solid", onClick: D2, isLoading: "in-progress" === l2, isDisabled: !P2 || k2 || (0, J.O)(L2), children: S2 ? (0, i.jsx)(y.O, { id: "DDbn3x" }) : (0, i.jsx)(y.O, { id: "SfQNTb" }) }), (0, i.jsx)(r.f, { fontSize: "md", variant: "ghost", colorScheme: "gray", onClick: T2, isDisabled: (0, J.O)(L2), children: q2 ? "month" === _2 ? (0, i.jsx)(y.O, { id: "UmMhxe" }) : (0, i.jsx)(y.O, { id: "R8YV_O" }) : (0, i.jsx)(y.O, { id: "2gej4p", values: { oldProductTypePronoun: ev } }) })] }) })] })] });
  }, eg = ({ onClose: e2, newProduct: t2, newProductFrequency: n2, isPlanUpgrade: c2 }) => {
    let u2 = t2 && ec.H[t2].gammaName, { reward: h2 } = F("bear", "balloons", { startVelocity: 3, spread: 80 }), { reward: x2 } = F("bear", "confetti"), m2 = (0, O.useRef)(false);
    return (0, i.jsxs)(p.f, { sx: { borderRadius: "16px", overflow: "hidden" }, children: [(0, i.jsx)(f.f, {}), (0, i.jsxs)(a.f, { align: "end", children: [(0, i.jsxs)(l.f, { h: "100%", justifyContent: "flex-end", m: 0, p: 0, onMouseEnter: () => {
      c2 && !m2.current && (h2(), x2(), m2.current = true);
    }, position: "relative", children: [(0, i.jsx)(o.f, { src: "https://static.gamma.app/images/bear-with-balloons-50042070.webp", maxW: { base: "120px", md: "163px" }, w: { base: "120px", md: "163px" } }), (0, i.jsx)(s.f, { position: "absolute", top: "30%", right: "25%", id: "bear" })] }), (0, i.jsxs)(g.f, { m: { base: 2, sm: 6 }, spacing: 4, children: [(0, i.jsx)(v.f, { fontWeight: "bold", children: (0, i.jsx)(y.O, { id: "eaTa58" }) }), (0, i.jsx)(d.f, { size: { base: "md", sm: "lg" }, children: (0, i.jsx)(y.O, { id: "JzTNkl" }) }), (0, i.jsx)(v.f, { children: c2 && ("month" === n2 ? (0, i.jsx)(y.O, { id: "6PnCqf", values: { newProductPronoun: u2 } }) : (0, i.jsx)(y.O, { id: "qcsMsa", values: { newProductPronoun: u2 } })) }), "business" === t2 && (0, i.jsx)(v.f, { children: (0, i.jsx)(y.O, { id: "cGGuAB" }) }), (0, i.jsx)(A.f, {}), (0, i.jsx)(r.f, { variant: "solid", w: "fit-content", fontSize: "sm", px: 6, onClick: e2, children: (0, i.jsx)(y.O, { id: "C9yTHG", values: { GAMMA_PROPER_NOUN: H.Wk } }) })] })] })] });
  };
}, 266221, 640378, 251092, (e) => {
  "use strict";
  e.i(185340);
  var i = e.i(976154), s = e.i(905377);
  e.i(832019);
  var r = e.i(736386), t = e.i(391398), n = e.i(191788), l = e.i(337337), a = e.i(65594);
  e.i(144786);
  var o = e.i(849187);
  e.i(615835);
  var d = e.i(25747), c = e.i(358146), u = e.i(25869);
  let f = (e2) => {
    let i2 = (0, n.useRef)(false);
    return (0, n.useCallback)(async () => {
      if (e2 && !i2.current) {
        i2.current = true;
        try {
          for (let i3 = 0; i3 < 10; i3++) {
            let { data: i4 } = await e2(), s2 = i4?.subscription?.status;
            if ("past_due" !== s2 && "unpaid" !== s2 && "unpaid_partial" !== s2) return;
            await new Promise((e3) => setTimeout(e3, 1e3));
          }
        } finally {
          i2.current = false;
        }
      }
    }, [e2]);
  };
  e.s(["f", 0, f], 640378);
  let p = () => {
    let { user: e2, currentWorkspace: s2 } = (0, d.G)(), { subscription: p2, refetchSubscription: h2 } = (0, r.l)(), x2 = (0, o.S)("enableSubscriptionRefetchOnPaymentResolved"), m2 = f(h2), { launchFailedPaymentFlow: j, failedPaymentFlowEnabled: g } = (0, l.A)({ subscription: p2, workspace: s2, autoLaunch: false, forceCheck: true, onPaymentResolved: x2 ? m2 : void 0 }), v = p2?.managedByUser?.id === e2?.id, b = p2?.managedByUser?.displayName, A = p2?.managedByUser?.email, y = (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("b", { children: b }), " (", A, ")"] }), C = s2?.id, _ = p2?.billingProvider === i.mQ.Stripe && v ? (0, u.W)(C) : void 0, O = (0, n.useCallback)(async ({ onLaunchFailure: e3 } = {}) => {
      let i2 = window.location.href, s3 = false, r2 = () => {
        !s3 && _ && window.location.href === i2 && (s3 = true, c.f.assign(_));
      }, t2 = await j(r2).catch((e4) => ((0, a.Q)(e4 instanceof Error ? e4 : Error(String(e4)), { context: "update_billing_info", workspaceId: C }), false));
      return t2 || s3 || (e3 ?? r2)(), t2;
    }, [j, _, C]), w = g && !!_;
    return { isCurrentUserBillingAdmin: v, billingAdminDisplayName: y, launchBillingInfoUpdate: w ? O : void 0, updateYourBillingInfoOnClick: w ? () => O() : void 0, updateYourBillingInfoHref: w ? void 0 : _ };
  };
  e.s(["f", 0, p], 251092);
  let h = (e2) => {
    if (void 0 !== e2) return null !== e2 && e2.billingProvider !== i.mQ.Stripe;
  }, x = (e2) => {
    if (void 0 !== e2) return !!e2?.products?.some((e3) => e3?.purchaseMethod === i.Jz.SalesAssisted);
  }, m = (e2) => {
    if (void 0 !== e2) return e2?.collectionMethod === i.w$.SendInvoice;
  };
  e.s(["H", 0, h, "A", 0, m, "S", 0, x, "U", 0, () => {
    let e2, { subscription: t2, product: n2 } = (0, r.l)(), l2 = p(), a2 = x(t2), o2 = m(t2), d2 = h(t2);
    if (!t2 || !n2) return { blockPaymentReason: null, blockSubscriptionUpdatesReason: null, blockPayments: false, blockSubscriptionUpdates: false, isSalesAssisted: a2, isInvoiced: o2, isExternallyBilled: d2, isPaymentOverdue: false };
    let { status: c2, expirationTime: u2, collectionMethod: f2 } = t2, j = (0, s.p)(t2), g = (0, s.I)(t2), v = c2 === i.w.ActiveProcessingPayment || c2 === i.w.PastDueProcessing, b = !!u2 && new Date(u2).getTime() < Date.now(), A = ("unpaid" === c2 || "unpaid_partial" === c2 || "past_due" === c2 || b) && !j && !g;
    e2 = j ? "subscription_paused" : g ? "subscription_pause_pending" : "send_invoice" === f2 ? a2 ? "sales_assisted" : "invoicing" : A ? "payment_overdue" : v ? "payment_processing" : null;
    let y = !a2 || j || g ? e2 : "sales_assisted";
    if (!y) return { blockPaymentReason: null, blockSubscriptionUpdatesReason: null, blockPayments: false, blockSubscriptionUpdates: false, isSalesAssisted: a2, isInvoiced: o2, isExternallyBilled: d2, isPaymentOverdue: false };
    let C = null !== e2;
    return { blockPaymentReason: e2, blockSubscriptionUpdatesReason: y, blockPayments: C, blockSubscriptionUpdates: C || !!a2, isSalesAssisted: a2, isInvoiced: o2, isExternallyBilled: d2, isPaymentOverdue: A, ...l2 };
  }], 266221);
}, 601628, (e) => {
  "use strict";
  e.s(["f", () => p]);
  var i = e.i(391398), s = e.i(620020), r = e.i(358280);
  e.i(185340);
  var t = e.i(727961), n = e.i(601583);
  e.i(832019);
  var l = e.i(736386), a = e.i(842368);
  e.i(734710);
  var o = e.i(78387), d = e.i(468738);
  e.i(615835);
  var c = e.i(994633), u = e.i(25747);
  e.i(188970);
  var f = e.i(905377);
  let p = () => {
    let e2 = (0, d.T)(), { user: p2 } = (0, u.G)(), h = (0, c.X)(), { subscription: x } = (0, l.l)(), m = (0, s.f)(), j = (0, a.g)(x), g = h && x && p2 && x.managedByUser?.id === p2.id, v = (0, f.V)(x), b = !!(g && x?.id && v), A = (0, f.Y)(x), y = x ? (0, n.C)(x.expirationTime, "PPP") : "", [C, { loading: _ }] = (0, t.Zf)({ onCompleted: (e3) => {
      let s2 = e3?.reactivateSubscription?.nextBillingTime, t2 = s2 && (0, n.C)(s2, "PPP");
      m({ title: (0, i.jsx)(r.O, { id: "8Uu3fr" }), description: (0, i.jsx)(r.O, { id: "2qB77R", values: { friendlyPlanName: j, formattedRenewalDate: t2 } }), status: "success", position: "top" });
    }, onError: () => {
      m({ title: "Failed to reactivate subscription", status: "error", position: "top" });
    } });
    return { canReactivate: b, handleReactivate: () => {
      g && x?.id && !_ && (C({ variables: { id: x.id } }), e2?.track(o.o.REACTIVATE_SUBSCRIPTION_CLICK));
    }, isReactivating: _, reactivateSubscriptionExplanation: g ? (0, i.jsx)(r.O, { id: "iXoNgI", values: { formattedExpirationTime: y, friendlyPlanName: j } }) : (0, i.jsx)(r.O, { id: "swQIot", values: { managerNameAndEmail: A, formattedExpirationTime: y, friendlyPlanName: j }, components: { 0: (0, i.jsx)("b", {}) } }) };
  };
}, 168732, (e) => {
  "use strict";
  e.i(144786);
  var i = e.i(849187), s = e.i(820555);
  e.s(["f", 0, () => (0, i.S)("isMobileBillingPolicyCompliant") && (0, s.Q)()]);
}, 933278, (e) => {
  "use strict";
  var i = e.i(620020), s = e.i(408122), r = e.i(191788);
  e.i(185340);
  var t = e.i(976154), n = e.i(727961), l = e.i(957481), a = e.i(749e3), o = e.i(103104);
  e.i(734710);
  var d = e.i(78387), c = e.i(468738), u = e.i(792565), f = e.i(89699), p = e.i(880407), h = e.i(718899);
  let x = (e2) => null == e2.status, m = (e2) => {
    let t2 = (0, i.f)();
    return { onSent: (0, r.useCallback)((i2) => {
      let r2 = h.b[i2].title();
      t2({ title: s.X._({ id: "1RVBJe" }), description: "folder" === e2 ? s.X._({ id: "s8gbNO", values: { level: r2 } }) : s.X._({ id: "35tjPf", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS, level: r2 } }), status: "success", duration: 5e3, isClosable: true, position: "top" });
    }, [e2, t2]), onError: (0, r.useCallback)((e3) => {
      (0, l.R)(e3) ? window.location.assign(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`) : t2({ title: s.X._({ id: "re1FZs" }), description: s.X._({ id: "fuwKpE" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
    }, [t2]) };
  }, j = (e2) => ({ pendingRequest: e2 && x(e2) ? e2 : null, deniedRequest: e2?.status === t.Z1.Denied ? e2 : null }), g = ({ resourceId: e2, userId: i2 }) => `gamma:accessRequested:${i2 ?? "anonymous"}:${e2}`, v = (e2) => {
    f.m.removeItem(g(e2));
  }, b = { doc: t.K9.Doc, folder: t.K9.Folder };
  e.s(["f", 0, v, "c", 0, ({ docId: e2, userId: i2 }) => v({ resourceId: e2, userId: i2 }), "S", 0, (e2) => p.D.filter((i2) => (0, p.E)(i2, e2) > 0), "_", 0, x, "X", 0, j, "B", 0, m, "T", 0, (e2) => {
    let i2 = (0, a.f)("manage", e2), s2 = (0, a.f)("edit", e2), r2 = (0, a.f)("comment", e2), n2 = (0, a.f)("view", e2);
    return i2 ? t.LF.Manage : s2 ? t.LF.Edit : r2 ? t.LF.Comment : n2 ? t.LF.View : h._.NoAccess;
  }, "z", 0, ({ file: e2, source: i2 }) => {
    let s2 = (0, c.T)(), { onSent: t2, onError: l2 } = m("file"), a2 = e2?.id, o2 = e2?.accessRequest ?? null, { pendingRequest: u2, deniedRequest: f2 } = j(o2), [p2, { loading: h2 }] = (0, n.uL)();
    return { myRequest: o2, pendingRequest: u2, deniedRequest: f2, requestAccess: (0, r.useCallback)(async (e3) => {
      if (!a2) return false;
      try {
        return await p2({ variables: { fileId: a2, permission: e3 }, context: { handlesUnauthenticated: true }, refetchQueries: ["GetFile", "GetCurrentPage"], awaitRefetchQueries: true }), s2?.track(d.o.FILE_ACCESS_REQUESTED, { fileId: a2, permission: e3, source: i2 }), t2(e3), true;
      } catch (e4) {
        return l2(e4), false;
      }
    }, [s2, a2, l2, t2, p2, i2]), isRequesting: h2 };
  }, "E", 0, ({ resourceType: e2, resourceId: i2, userId: s2, source: t2 }) => {
    let l2 = (0, c.T)(), { onSent: a2, onError: o2 } = m("folder" === e2 ? "folder" : "file"), [f2, p2] = (0, u.j)(g({ resourceId: i2, userId: s2 }), null), [h2, { loading: x2 }] = (0, n.tb)();
    return { requestedPermission: f2, requestAccess: (0, r.useCallback)(async (s3) => {
      try {
        return await h2({ variables: { resourceType: b[e2], resourceId: i2, permission: s3 }, context: { handlesUnauthenticated: true } }), "folder" === e2 ? l2?.track(d.o.FOLDER_ACCESS_REQUESTED, { folderId: i2, permission: s3, source: t2 }) : l2?.track(d.o.FILE_ACCESS_REQUESTED, { docId: i2, permission: s3, source: t2 }), p2(s3), a2(s3), true;
      } catch (e3) {
        return o2(e3), false;
      }
    }, [l2, o2, a2, h2, i2, e2, p2, t2]), isRequesting: x2 };
  }]);
}, 718899, (e) => {
  "use strict";
  var i, s = e.i(391398), r = e.i(918228), t = e.i(969641), n = e.i(721455), l = e.i(148318), a = e.i(826480), o = e.i(285042), d = e.i(182895), c = e.i(704273), u = e.i(259658), f = e.i(935020), p = e.i(887527), h = e.i(524473), x = e.i(541075);
  e.i(828525);
  var m = e.i(896620), j = e.i(358280), g = e.i(408122);
  e.i(185340);
  var v = e.i(976154), b = ((i = {}).NoAccess = "no_access", i);
  let A = { [v.LF.Manage]: { title: () => g.X._({ id: "DZfDCl" }), description: () => g.X._({ id: "r59J7Q" }), longDescription: (e2) => e2 ? g.X._({ id: "CoURkK", values: { orgName: e2 } }) : g.X._({ id: "MZxW5I" }) }, [v.LF.Edit]: { title: () => g.X._({ id: "ePK91l" }), description: () => g.X._({ id: "kuZsYI" }), longDescription: (e2) => e2 ? g.X._({ id: "-9AXnp", values: { orgName: e2 } }) : g.X._({ id: "NY9Lty" }) }, [v.LF.Comment]: { title: () => g.X._({ id: "NBdIgR" }), description: () => g.X._({ id: "IwFh5-" }), longDescription: (e2) => e2 ? g.X._({ id: "0wXxLJ", values: { orgName: e2 } }) : g.X._({ id: "3F9J6L" }) }, [v.LF.View]: { title: () => g.X._({ id: "jpctdh" }), description: () => g.X._({ id: "yzFEXd" }), longDescription: (e2) => e2 ? g.X._({ id: "7jJ4tD", values: { orgName: e2 } }) : g.X._({ id: "Cxivg8" }) }, no_access: { title: () => g.X._({ id: "oPoLg-" }), description: () => g.X._({ id: "Vcif8_" }), longDescription: () => g.X._({ id: "Vcif8_" }) } }, y = { [v.LF.Manage]: { ...A[v.LF.Manage], description: () => g.X._({ id: "p19tNI" }) }, [v.LF.Edit]: { ...A[v.LF.Edit], description: () => g.X._({ id: "eTANCc" }) }, [v.LF.Comment]: { ...A[v.LF.Comment], description: () => g.X._({ id: "MzZCOJ" }) }, [v.LF.View]: { ...A[v.LF.View], description: () => g.X._({ id: "MzZCOJ" }) }, no_access: { ...A.no_access, description: () => g.X._({ id: "J-w31x" }) } }, C = { ...A, [v.LF.Manage]: { title: A[v.LF.Manage].title, description: () => g.X._({ id: "v8_Wq_" }), longDescription: (e2) => e2 ? g.X._({ id: "yARGLV", values: { orgName: e2 } }) : g.X._({ id: "ApHwos" }) }, [v.LF.Edit]: { title: A[v.LF.Edit].title, description: () => g.X._({ id: "KvDd23" }), longDescription: (e2) => e2 ? g.X._({ id: "_VX2dS", values: { orgName: e2 } }) : g.X._({ id: "ZvtCPN" }) } }, _ = [{ name: "flip", options: { padding: 8, rootBoundary: "viewport" } }, { name: "preventOverflow", options: { rootBoundary: "viewport" } }];
  e.s(["b", 0, A, "G", 0, C, "z", 0, y, "_", () => b, "y", 0, ({ isDisabled: e2, options: i2, disabledOptions: v2 = [], warningOptions: b2 = [], footerMessage: y2, selected: C2, variant: O = "ghost", buttonProps: w, menuListProps: S, onClick: k = () => {
  }, onRemove: E, removeDisabledReason: I, descriptions: P = A }) => (0, s.jsxs)(n.k, { closeOnSelect: true, isLazy: true, strategy: "fixed", modifiers: _, children: [(0, s.jsx)(l.f, { "data-testid": `permission-menu-value-${C2}`, as: t.f, display: "flex", size: "sm", isDisabled: e2, variant: O, rightIcon: (0, s.jsx)(x.f, { icon: h.dH }), ...w, children: P[C2 || "no_access"].title() }), (0, s.jsx)(f.f, { children: (0, s.jsxs)(c.f, { textAlign: "start", zIndex: "modalPopover", ...S, children: [(0, s.jsxs)(u.f, { defaultValue: C2, value: C2, title: g.X._({ id: "9cDpsw" }), type: "radio", onChange: (e3) => {
    k(e3);
  }, children: [i2.map((e3) => {
    let i3 = v2.find((i4) => i4.permission === e3 && false !== i4.disableIf), t2 = b2.find((i4) => i4.permission === e3), n2 = i3?.reason || t2?.reason || "", l2 = !!(i3 || t2);
    return (0, s.jsx)(d.f, { isDisabled: !!i3, value: e3, alignItems: "start", pt: 3, children: (0, s.jsx)(m.f, { label: n2, "aria-label": n2, isDisabled: !l2, allowMobileTouch: !!i3, placement: "top", children: (0, s.jsxs)(r.f, { spacing: 0, children: [(0, s.jsxs)(p.f, { mt: -1, children: [P[e3].title(), i3?.showLockIcon && (0, s.jsx)(p.f, { as: "span", ms: 1, children: (0, s.jsx)(x.f, { icon: h.yG, size: "xs" }) })] }), (0, s.jsx)(p.f, { fontSize: "sm", color: "gray.500", children: P[e3].description() })] }) }, e3) }, e3);
  }), (E || I) && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(a.f, {}), (0, s.jsx)(m.f, { label: I, "aria-label": I, isDisabled: !I, placement: "top", children: (0, s.jsx)(o.f, { color: "red.500", isDisabled: !!I, isFocusable: !!I, onClick: I ? void 0 : E, icon: (0, s.jsx)(x.f, { icon: h.LT, fixedWidth: true }), children: (0, s.jsx)(j.O, { id: "t_YqKh" }) }) })] })] }), y2 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(a.f, {}), y2] })] }) })] })]);
}, 880407, (e) => {
  "use strict";
  var i = e.i(408122);
  e.i(185340);
  var s = e.i(976154), r = e.i(718899);
  let t = { [s.LF.Manage]: 4, [s.LF.Edit]: 3, [s.LF.Comment]: 2, [s.LF.View]: 1, [r._.NoAccess]: 0 }, n = Object.keys(t).sort((e2, i2) => t[i2] - t[e2]), l = n.filter((e2) => e2 !== r._.NoAccess);
  function a(e2, i2) {
    return ((e2 && t[e2]) ?? 0) - ((i2 && t[i2]) ?? 0);
  }
  let o = (e2, i2) => {
    let s2 = t[e2] ?? 0, r2 = [];
    for (let [e3, n2] of Object.entries(t)) n2 > s2 && r2.push({ permission: e3, reason: i2, showLockIcon: true });
    return r2;
  }, d = (e2, i2) => {
    let s2 = t[e2] ?? 0, r2 = [];
    for (let [e3, n2] of Object.entries(t)) n2 < s2 && r2.push({ permission: e3, reason: i2 });
    return r2;
  }, c = (e2, i2, { inclusive: s2 = false } = {}) => {
    let r2 = t[e2] ?? 0, n2 = [];
    for (let [e3, l2] of Object.entries(t)) (l2 < r2 || s2 && l2 === r2) && n2.push({ permission: e3, reason: i2, showLockIcon: true });
    return n2;
  };
  e.s(["I", 0, t, "D", 0, l, "Y", 0, n, "E", 0, a, "F", 0, o, "Z", 0, c, "q", 0, (e2) => {
    var s2, t2;
    let n2, l2;
    return "workspace" === e2.via ? (s2 = e2.permission, n2 = r.b[s2].title(), d(s2, i.X._({ id: "IWxipM", values: { permission: n2 } }))) : (t2 = e2.permission, l2 = r.b[t2].title(), d(t2, i.X._({ id: "hLJTM4", values: { permission: l2 } })));
  }, "O", 0, (e2, s2, { inclusive: t2 = false } = {}) => {
    let n2 = r.b[e2].title();
    return c(e2, s2 ? i.X._({ id: "oUmt4G", values: { folderName: s2, permission: n2 } }) : i.X._({ id: "O3Ormm" }), { inclusive: t2 });
  }, "a", 0, (e2, s2) => e2 ? i.X._({ id: "8LflHF", values: { personName: s2, folderName: e2 } }) : i.X._({ id: "CRDPhB", values: { personName: s2 } }), "c", 0, (e2) => l.filter((i2) => a(i2, e2) > 0), "M", 0, (e2, s2, t2, { inclusive: n2 = false } = {}) => {
    let l2 = r.b[e2].title();
    return c(e2, s2 ? i.X._({ id: "0FuBDd", values: { personName: t2, permission: l2, folderName: s2 } }) : i.X._({ id: "4TF1SQ", values: { personName: t2 } }), { inclusive: n2 });
  }, "H", 0, (e2) => o(e2, i.X._({ id: "emPNQ3" })), "t", 0, (e2) => d(e2, i.X._({ id: "YAxCnV" })), "g", 0, (e2) => o(e2, i.X._({ id: "3X1pSB" })), "G", 0, (e2) => d(e2, i.X._({ id: "sLoa3J" }))]);
}, 269419, (e) => {
  "use strict";
  var i = e.i(408122);
  e.s(["B", 0, (e2) => {
    if (e2) return e2.deleted ? "" : e2.displayName;
  }, "C", 0, (e2) => e2 ? e2.deleted ? i.X._({ id: "lIjwYo" }) : e2.displayName || "" : ""]);
}, 103122, 44875, 827546, 903657, 813254, 138922, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(743373), r = e.i(865799), t = e.i(428683), n = e.i(969641), l = e.i(335799), a = e.i(402818), o = e.i(996651), d = e.i(843946), c = e.i(555145), u = e.i(865639), f = e.i(965837), p = e.i(774314), h = e.i(775493), x = e.i(704077), m = e.i(112010), j = e.i(588183), g = e.i(75495), v = e.i(575329), b = e.i(751827), A = e.i(864860), y = e.i(918228), C = e.i(7820), _ = e.i(620020), O = e.i(524473), w = e.i(541075), S = e.i(358280), k = e.i(408122), E = e.i(191788), I = e.i(162690);
  e.i(185340);
  var P = e.i(976154), R = e.i(727961);
  e.i(734710);
  var N = e.i(78387), M = e.i(468738);
  e.i(615835);
  var T = e.i(994633), D = e.i(25747), L = e.i(203726), U = e.i(312623), z = e.i(214538), F = e.i(889180);
  e.s(["f", 0, ({ workspaceId: e2, isOpen: G2, onClose: W, onCreated: X }) => {
    let H = (0, E.useRef)(null), [B, K] = (0, E.useState)(""), [q, Y] = (0, E.useState)([]), [V, Q] = (0, E.useState)(false), [Z, $] = (0, E.useState)(false), { user: J, refetch: ee } = (0, D.G)(), ei = (0, T.X)(), es = (0, _.f)(), er = (0, M.T)(), [et, { loading: en }] = (0, R.Ei)({ refetchQueries: ["GetWorkspace"], awaitRefetchQueries: true, update: (i2, { data: s2 }) => {
      s2?.createGroup && (0, L.x)(i2, e2, s2.createGroup);
    } }), el = B.trim(), ea = "" !== el && el.length <= z.b && !en && !Z, eo = !!J && !V, ed = q.length + +!!eo, ec = [...eo && J ? [J.id] : [], ...q.map((e3) => e3.id)], eu = () => {
      ea && ($(true), et({ variables: { input: { workspaceId: e2, name: el, memberIds: q.map((e3) => e3.id), source: V ? P.Ou.Admin : P.Ou.User } } }).then(async ({ data: i2 }) => {
        (eo && await ee?.().catch((e3) => console.error("[CreateGroupModal] refetchUser failed", e3)), es({ title: k.X._({ id: "Q5D7Qt" }), status: "success", duration: 3e3, isClosable: true, position: "top" }), i2?.createGroup) ? (er?.track(N.o.GROUPS_GROUP_CREATED, { workspace_id: e2, group_id: i2.createGroup.id, member_count: ed }), X(i2.createGroup)) : W();
      }).catch((e3) => {
        console.error("[CreateGroupModal] createGroup failed", e3);
        let i2 = e3.message;
        es({ title: k.X._({ id: "8EgNUi", values: { errorMessage: i2 } }), status: "error", isClosable: true, position: "top" });
      }).finally(() => $(false)));
    };
    return (0, i.jsxs)(h.n, { isOpen: G2, onClose: W, initialFocusRef: H, size: "lg", children: [(0, i.jsx)(b.f, {}), (0, i.jsxs)(j.f, { h: "40rem", children: [(0, i.jsx)(v.f, { children: (0, i.jsx)(S.O, { id: "Yrs8IY" }) }), (0, i.jsx)(m.f, { isDisabled: en }), (0, i.jsx)(x.f, { display: "flex", flexDirection: "column", overflow: "hidden", children: (0, i.jsxs)(y.f, { spacing: 6, minH: 0, children: [(0, i.jsxs)(o.K, { children: [(0, i.jsx)(d.f, { children: (0, i.jsx)(S.O, { id: "wLOHi0" }) }), (0, i.jsxs)(f.H, { children: [(0, i.jsx)(u.f, { ref: H, name: "groupName", maxLength: z.b, isDisabled: en, paddingEnd: 20, placeholder: k.X._({ id: "-H3wLQ" }), value: B, onChange: (e3) => K(e3.target.value), onKeyDown: (e3) => {
      "Enter" === e3.key && eu();
    } }), (0, i.jsx)(p.w, { w: "auto", pe: 3, pointerEvents: "none", children: (0, i.jsx)(I.f, { length: B.length, maxLength: z.b }) })] })] }), ei && (0, i.jsx)(o.K, { children: (0, i.jsxs)(c.f, { spacing: 4, align: "flex-start", children: [(0, i.jsxs)(y.f, { spacing: 0, flex: 1, children: [(0, i.jsx)(d.f, { htmlFor: "create-group-admin-managed", mb: 0, children: (0, i.jsxs)(c.f, { spacing: 2, children: [(0, i.jsx)(w.f, { icon: O.HC }), (0, i.jsx)(S.O, { id: "9-gqza" })] }) }), (0, i.jsx)(o.v, { mt: 0, children: V ? (0, i.jsx)(S.O, { id: "EMnE94" }) : (0, i.jsx)(S.O, { id: "0ul4O6" }) })] }), (0, i.jsx)(t.f, { pt: 1, children: (0, i.jsx)(C.f, { id: "create-group-admin-managed", isChecked: V, isDisabled: en, onChange: (e3) => {
      var i2;
      Q(i2 = e3.target.checked), !i2 && J && Y((e4) => e4.filter((e5) => e5.id !== J.id));
    } }) })] }) }), (0, i.jsxs)(o.K, { display: "flex", flexDirection: "column", minH: 0, children: [(0, i.jsx)(d.f, { children: (0, i.jsx)(S.O, { id: "WScYBa", values: { memberCount: ed } }) }), (0, i.jsxs)(y.f, { spacing: 2, minH: 0, children: [(0, i.jsx)(U.f, { workspaceId: e2, excludedUserIds: ec, onAdd: (e3) => (Y((i2) => [...i2, e3]), Promise.resolve()), isBusy: en }), (0, i.jsxs)(y.f, { spacing: 0, divider: (0, i.jsx)(a.f, {}), overflowY: "auto", minH: 0, children: [eo && J && (0, i.jsxs)(c.f, { spacing: 3, py: 2, children: [(0, i.jsx)(s.E, { size: "sm", name: J.displayName, src: J.profileImageUrl }), (0, i.jsxs)(F.H, { fontSize: "sm", children: [J.displayName || J.email, " ", (0, i.jsx)(S.O, { id: "e1mEwk" })] }), (0, i.jsx)(A.f, {}), (0, i.jsx)(r.f, { colorScheme: "gray", variant: "subtle", flexShrink: 0, children: (0, i.jsx)(S.O, { id: "9LlI3r" }) })] }), q.map((e3) => (0, i.jsxs)(c.f, { spacing: 3, py: 2, children: [(0, i.jsx)(s.E, { size: "sm", name: e3.displayName, src: e3.profileImageUrl }), (0, i.jsx)(F.H, { fontSize: "sm", children: e3.displayName || e3.email }), (0, i.jsx)(A.f, {}), (0, i.jsx)(n.f, { size: "sm", variant: "ghost", colorScheme: "gray", isDisabled: en, onClick: () => {
      var i2;
      return i2 = e3.id, void Y((e4) => e4.filter((e5) => e5.id !== i2));
    }, flexShrink: 0, children: (0, i.jsx)(S.O, { id: "DeyZEF" }) })] }, e3.id))] })] })] })] }) }), (0, i.jsx)(g.f, { borderTop: "1px solid", borderColor: "chakra-border-color", children: (0, i.jsxs)(l.f, { children: [(0, i.jsx)(n.f, { variant: "ghost", colorScheme: "gray", onClick: W, isDisabled: en, children: (0, i.jsx)(S.O, { id: "82GHi1" }) }), (0, i.jsx)(n.f, { variant: "solid", onClick: eu, isLoading: en, isDisabled: !ea, children: (0, i.jsx)(S.O, { id: "Yrs8IY" }) })] }) })] })] });
  }], 103122);
  let G = (0, e.i(216912).f)((e2, s2) => (0, i.jsx)(j.f, { ref: s2, role: "alertdialog", ...e2 }));
  e.s(["m", 0, function(e2) {
    let { leastDestructiveRef: s2, ...r2 } = e2;
    return (0, i.jsx)(h.n, { ...r2, initialFocusRef: s2 });
  }, "B", 0, G], 44875), e.s(["f", () => x.f], 827546), e.s(["f", () => g.f], 903657), e.s(["f", () => v.f], 813254), e.s(["f", () => b.f], 138922);
}, 521249, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), t = e.i(613616), n = e.i(555145), l = e.i(382167), a = e.i(96095), o = e.i(864860), d = e.i(918228), c = e.i(903314), u = e.i(887527), f = e.i(524473), p = e.i(541075), h = e.i(358280), x = e.i(408122), m = e.i(41158), j = e.i(191788);
  e.i(185340);
  var g = e.i(727961), v = e.i(718899), b = e.i(576897), A = e.i(889180);
  let y = ({ icon: e2, name: r2, href: t2, onNavigate: a2, permission: d2 }) => (0, i.jsxs)(n.f, { spacing: 3, py: 3, children: [(0, i.jsx)(s.f, { color: "gray.600", flexShrink: 0, children: (0, i.jsx)(p.f, { icon: e2, fixedWidth: true }) }), t2 ? (0, i.jsx)(l.f, { as: m.default, href: t2, onClick: a2, minW: 0, fontSize: "sm", children: (0, i.jsx)(A.H, { children: r2 }) }) : (0, i.jsx)(A.H, { fontSize: "sm", children: r2 }), (0, i.jsx)(o.f, {}), (0, i.jsx)(u.f, { fontSize: "sm", color: "gray.600", flexShrink: 0, children: v.b[d2].title() })] });
  e.s(["f", 0, ({ groupId: e2, onNavigate: s2 }) => {
    let [n2, l2] = (0, j.useState)(false), o2 = (0, j.useRef)(null), { data: p2, loading: m2, error: v2 } = (0, g.Vc)({ variables: { groupId: e2 } }), { data: A2, loading: C, error: _, fetchMore: O } = (0, g.cq)({ variables: { groupId: e2, first: 20 } }), w = v2 ?? _;
    (0, j.useEffect)(() => {
      w && console.error(w);
    }, [w]);
    let S = p2?.groupFolders ?? [], k = A2?.groupFiles.nodes ?? [], E = A2?.groupFiles.pageInfo, I = m2 && !p2 || C && !A2;
    return (0, i.jsxs)(d.f, { spacing: 4, minH: 0, children: [(0, i.jsx)(u.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(h.O, { id: "Af9zB1" }) }), I ? (0, i.jsxs)(d.f, { spacing: 2, children: [(0, i.jsx)(a.f, { h: 12 }), (0, i.jsx)(a.f, { h: 12 }), (0, i.jsx)(a.f, { h: 12 })] }) : w ? (0, i.jsx)(u.f, { fontSize: "sm", color: "red.500", children: (0, i.jsx)(h.O, { id: "PwR9zj" }) }) : 0 === S.length && 0 === k.length ? (0, i.jsx)(u.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(h.O, { id: "jZMTqK" }) }) : (0, i.jsxs)(d.f, { ref: o2, spacing: 0, divider: (0, i.jsx)(c.f, {}), overflowY: "auto", minH: 0, pe: 2, tabIndex: 0, children: [S.map((e3) => (0, i.jsx)(y, { icon: f.Aq, name: e3.name, href: (0, b.$)({ id: e3.id, name: e3.name }), onNavigate: s2, permission: e3.permission }, e3.id)), k.map((e3) => (0, i.jsx)(y, { icon: f.Ng, name: e3.title || x.X._({ id: "wja8aL" }), href: e3.mainPageId ? (0, b.E)({ docId: e3.mainPageId, docTitle: e3.title ?? "" }) : void 0, onNavigate: s2, permission: e3.permission }, e3.id)), E?.hasNextPage && E.endCursor && (0, i.jsx)(t.f, { justify: "center", py: 2, children: (0, i.jsx)(r.f, { isLoading: n2, size: "sm", onClick: () => {
      o2.current?.focus({ preventScroll: true }), l2(true), O({ variables: { after: E.endCursor } }).finally(() => l2(false));
    }, children: (0, i.jsx)(h.O, { id: "94nhdt" }) }) })] })] });
  }]);
}, 312623, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(168578), r = e.i(743373), t = e.i(428683), n = e.i(555145), l = e.i(965837), a = e.i(774314), o = e.i(935020), d = e.i(918228), c = e.i(887527), u = e.i(892194), f = e.i(892939);
  e.i(828525);
  var p = e.i(896620), h = e.i(358280), x = e.i(408122), m = e.i(191788);
  e.i(185340);
  var j = e.i(727961);
  e.s(["f", 0, ({ workspaceId: e2, excludedUserIds: g, onAdd: v, disabledReason: b, isBusy: A = false }) => {
    let y = (0, m.useRef)(void 0), C = (0, m.useRef)(null), [_, O] = (0, m.useState)(""), w = (0, u.W)("blue.50", "whiteAlpha.100"), S = (0, u.W)("gray.300", "gray.600"), { data: k, previousData: E, loading: I } = (0, j.nS)({ variables: { query: _, workspaceId: e2 }, skip: !_ || !!b }), P = I ? E : k, R = (0, m.useMemo)(() => {
      let e3 = new Set(g);
      return (P?.search ?? []).filter((i2) => "User" === i2.__typename && !i2.workspaceGuest && !e3.has(i2.id));
    }, [P, g]);
    return (0, i.jsx)(p.f, { placement: "top", label: b, isDisabled: !b, children: (0, i.jsx)(l.H, { w: "100%", children: (0, i.jsxs)(f.E, { ref: y, multiple: true, rollNavigation: true, openOnFocus: true, suggestWhenEmpty: false, filter: () => true, emptyState: (0, i.jsx)(t.f, { px: 3, py: 2, children: (0, i.jsx)(c.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(h.O, { id: "ehVZKJ" }) }) }), onSelectOption: ({ item: e3 }) => {
      var i2;
      let s2;
      return i2 = e3.value, s2 = R.find((e4) => e4.id === i2), void (O(""), y.current?.resetItems(true), s2 && !A && v(s2).finally(() => C.current?.focus()));
    }, children: [(0, i.jsx)(a.K, { pointerEvents: "none", color: S, children: (0, i.jsx)(s.f, {}) }), (0, i.jsx)(f.F, { ref: C, disabled: !!b, w: "100%", paddingInlineStart: 5, wrapStyles: { px: 2 }, placeholder: x.X._({ id: "43xwtS" }), value: _, onChange: (e3) => O(e3.target.value), "data-testid": "group-member-search-input" }), (0, i.jsx)(o.f, { children: (0, i.jsx)(f.V, { w: "100%", mt: 0, rootProps: { zIndex: "modalPopover" }, display: _.length > 0 ? "flex" : "none", children: R.map((e3) => (0, i.jsx)(f.J, { value: { id: e3.id }, getValue: (e4) => e4.id, fixed: true, align: "center", _focus: { bg: w }, "data-testid": `group-member-search-item-${e3.id}`, children: (0, i.jsxs)(n.f, { spacing: 3, children: [(0, i.jsx)(r.E, { size: "sm", name: e3.displayName ?? void 0, src: e3.profileImageUrl ?? void 0 }), (0, i.jsxs)(d.f, { spacing: 0, textAlign: "start", children: [(0, i.jsx)(c.f, { children: e3.displayName }), (0, i.jsx)(c.f, { fontSize: "xs", color: "gray.500", children: e3.email })] })] }) }, e3.id)) }) })] }) }) });
  }]);
}, 373676, 884467, 326384, 854097, 921220, 438787, 922989, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(865799), r = e.i(428683), t = e.i(969641), n = e.i(53158), l = e.i(613616), a = e.i(555145), o = e.i(96095), d = e.i(918228), c = e.i(280318), u = e.i(991154), f = e.i(4751), p = e.i(400506), h = e.i(887527), x = e.i(616315), m = e.i(715056), j = e.i(576750), g = e.i(892194), v = e.i(406112), b = e.i(654656), A = e.i(524473), y = e.i(575084), C = e.i(541075), _ = e.i(358280), O = e.i(408122), w = e.i(203828), S = e.i(191788);
  e.i(185340);
  var k = e.i(727961), E = e.i(976154), I = e.i(482239), P = e.i(159859), R = e.i(103104);
  e.i(734710);
  var N = e.i(78387), M = e.i(468738), T = e.i(103122), D = e.i(44875), L = e.i(827546), U = e.i(903657), z = e.i(813254), F = e.i(138922), G = e.i(743373), W = e.i(402818), X = e.i(996651), H = e.i(843946), B = e.i(344233), K = e.i(865639), q = e.i(965837), Y = e.i(774314), V = e.i(721455), Q = e.i(148318), Z = e.i(826480), $ = e.i(285042), J = e.i(704273), ee = e.i(775493), ei = e.i(704077), es = e.i(112010), er = e.i(588183), et = e.i(75495), en = e.i(575329), el = e.i(751827), ea = e.i(864860), eo = e.i(7820), ed = e.i(865786), ec = e.i(878726), eu = e.i(260241), ef = e.i(480801), ep = e.i(595995), eh = e.i(620020);
  e.i(828525);
  var ex = e.i(896620), em = e.i(162690), ej = e.i(217128);
  e.i(615835);
  var eg = e.i(994633), ev = e.i(25747), eb = e.i(818888), eA = e.i(521249), ey = e.i(76810), eC = e.i(40317), e_ = e.i(880407), eO = e.i(718899), ew = e.i(933278), eS = e.i(576897), ek = e.i(264714);
  e.i(21676);
  let eE = (e6) => e6 === E.LF.Manage || e6 === E.LF.Edit || e6 === E.LF.Comment || e6 === E.LF.View, eI = (e6) => (e6.permissions ?? []).filter((e7) => e7.inherited && eE(e7.permission)), eP = (e6) => ({ permission: e6.permission, folder: e6.folder ?? null }), eR = (e6, i2) => (0, e_.E)(e6, i2) >= 0 ? e6 : i2;
  function eN(e6) {
    let i2 = e6.workspace?.id, s2 = eI(e6).find((e7) => "workspace" === e7.subjectType && e7.subjectId === i2), r2 = s2 ? eP(s2) : null, t2 = e6.workspaceAccess ?? null, n2 = eR(t2, r2?.permission ?? null);
    return { directAccess: t2, folderGrant: r2, effective: n2, boundByFolder: !!(r2 && (0, e_.E)(r2.permission, t2) >= 0) };
  }
  function eM(e6, i2) {
    let s2 = new Set((e6.collaborators ?? []).map((e7) => e7.user.id));
    return eI(e6).filter((e7) => "user" === e7.subjectType && e7.subjectId !== i2 && !s2.has(e7.subjectId));
  }
  let eT = (e6) => {
    switch (e6.kind) {
      case "collaborator":
        return e6.collaborator.user.displayName ?? "";
      case "folderOnly":
        return e6.user?.displayName ?? "";
      case "invitation":
        return e6.invitation.email;
    }
  }, eD = (e6) => "invitation" === e6.kind ? e6.invitation.permission : e6.effectivePermission, eL = (e6) => {
    switch (e6.kind) {
      case "collaborator":
        return e6.collaborator.user.id;
      case "folderOnly":
        return e6.subjectId;
      case "invitation":
        return null;
    }
  };
  e.s(["$", 0, function(e6) {
    let i2 = /* @__PURE__ */ new Map();
    for (let s2 of e6.permissions ?? []) {
      if ("group" !== s2.subjectType || !eE(s2.permission)) continue;
      let e7 = i2.get(s2.subjectId) ?? { kind: "group", groupId: s2.subjectId, group: null, directPermission: null, folderGrant: null, effectivePermission: s2.permission, boundByFolder: false };
      e7.group = e7.group ?? s2.group ?? null, s2.inherited ? e7.folderGrant = eP(s2) : e7.directPermission = s2.permission, i2.set(s2.subjectId, e7);
    }
    return [...i2.values()].map((e7) => ({ ...e7, effectivePermission: eR(e7.directPermission, e7.folderGrant?.permission ?? null) ?? e7.effectivePermission, boundByFolder: !!(e7.folderGrant && (0, e_.E)(e7.folderGrant.permission, e7.directPermission) >= 0) })).sort((e7, i3) => (0, e_.E)(i3.effectivePermission, e7.effectivePermission) || (e7.group?.name ?? "").localeCompare(i3.group?.name ?? "", void 0, { sensitivity: "base", numeric: true }));
  }, "I", 0, function(e6, { viewerId: i2 = null } = {}) {
    let s2 = eN(e6).effective, r2 = new Map(eI(e6).filter((e7) => "user" === e7.subjectType).map((e7) => [e7.subjectId, e7])), t2 = e6.accessLinks?.[0], n2 = t2?.type === "password" ? null : t2?.permission ?? null, l2 = (e7, i3) => {
      let r3 = [];
      return !i3 && s2 && r3.push({ via: "workspace", permission: s2 }), n2 && r3.push({ via: "link", permission: n2 }), r3.filter((i4) => (0, e_.E)(i4.permission, e7) > 0).sort((e9, i4) => (0, e_.E)(i4.permission, e9.permission))[0] ?? null;
    }, a2 = (e6.collaborators ?? []).map((e7) => {
      let i3 = r2.get(e7.user.id);
      i3 && r2.delete(e7.user.id);
      let s3 = i3 ? eP(i3) : null, t3 = eR(e7.permission, s3?.permission ?? null) ?? e7.permission;
      return { kind: "collaborator", collaborator: e7, folderGrant: s3, effectivePermission: t3, boundByFolder: !!(s3 && (0, e_.E)(s3.permission, e7.permission) >= 0), existingAccess: l2(t3, !!e7.guest) };
    });
    for (let [e7, i3] of r2) {
      let s3 = eP(i3);
      a2.push({ kind: "folderOnly", subjectId: e7, user: i3.user ?? null, folderGrant: s3, effectivePermission: s3.permission, existingAccess: l2(s3.permission, false) });
    }
    for (let i3 of e6.invitations ?? []) a2.push({ kind: "invitation", invitation: i3 });
    return a2.sort((e7, s3) => {
      let r3 = null !== i2 && eL(e7) === i2;
      if (r3 !== (null !== i2 && eL(s3) === i2)) return r3 ? -1 : 1;
      let t3 = "invitation" === e7.kind;
      if (t3 !== ("invitation" === s3.kind)) return t3 ? 1 : -1;
      let n3 = (0, e_.E)(eD(s3), eD(e7));
      return 0 !== n3 ? n3 : eT(e7).localeCompare(eT(s3), void 0, { sensitivity: "base", numeric: true });
    });
  }, "U", 0, eN, "H", 0, function(e6, i2) {
    let { userId: s2, isGuest: r2 } = i2, t2 = [], n2 = eI(e6).find((e7) => "user" === e7.subjectType && e7.subjectId === s2);
    if (n2 && t2.push({ permission: n2.permission, via: "folder", folderName: n2.folder?.name ?? null }), !r2) {
      let i3 = eN(e6).effective;
      i3 && t2.push({ permission: i3, via: "workspace", folderName: null });
    }
    return t2.sort((e7, i3) => (0, e_.E)(i3.permission, e7.permission) || ["folder", "workspace"].indexOf(e7.via) - ["folder", "workspace"].indexOf(i3.via))[0] ?? null;
  }, "c", 0, function(e6, i2) {
    let s2 = !!e6.collaborators?.find((e7) => e7.user.id === i2)?.guest, r2 = eI(e6).find((e7) => "user" === e7.subjectType && e7.subjectId === i2), t2 = r2 ? eP(r2) : null, n2 = s2 ? null : eN(e6).effective;
    return t2 || n2 ? t2 && (0, e_.E)(t2.permission, n2) >= 0 ? { permission: t2.permission, via: "folder", folderName: t2.folder?.name ?? null } : { permission: n2, via: "workspace", folderName: null } : null;
  }, "h", 0, function(e6, i2) {
    let { userId: s2, requested: r2, isGuest: t2 } = i2;
    if (!s2) return null;
    let n2 = [], l2 = eI(e6).find((e7) => "user" === e7.subjectType && e7.subjectId === s2);
    if (l2 && n2.push({ permission: l2.permission, via: "folder", folderName: l2.folder?.name ?? null }), !t2) {
      let i3 = eN(e6).effective;
      i3 && n2.push({ permission: i3, via: "workspace", folderName: null });
    }
    return n2.filter((e7) => (0, e_.E)(e7.permission, r2) >= 0).sort((e7, i3) => (0, e_.E)(i3.permission, e7.permission) || ["folder", "workspace"].indexOf(e7.via) - ["folder", "workspace"].indexOf(i3.via))[0] ?? null;
  }, "M", 0, eM, "k", 0, function({ permission: e6, guest: i2, managerCount: s2, workspaceManagerCount: r2, workspaceHasFullAccess: t2 }) {
    return e6 !== E.LF.Manage || t2 ? null : s2 < 2 ? "onlyManager" : !i2 && r2 < 2 ? "onlyWorkspaceManager" : null;
  }, "J", 0, eL], 884467);
  let eU = { PRIVATE: "private", LINK_VIEW: "link-view", LINK_COMMENT: "link-comment", LINK_EDIT: "link-edit", PASSWORD_VIEW: "password-view", PASSWORD_COMMENT: "password-comment", PASSWORD_EDIT: "password-edit", INDIVIDUAL: "individual", ORG_VIEW: "org-view", ORG_COMMENT: "org-comment", ORG_EDIT: "org-edit", ORG_MANAGE: "org-manage", PUBLIC: "public" };
  eU.ORG_VIEW, eU.ORG_COMMENT, eU.ORG_EDIT, eU.ORG_MANAGE;
  let ez = (e6, i2) => {
    if (!e6) return null;
    if (e6.visibility) return ((e7, i3) => {
      switch (i3) {
        case E.dv.Public: {
          let i4 = e7.accessLinks?.find((e9) => "token" === e9.type && e9.permission);
          if (i4?.permission === "comment") return eU.LINK_COMMENT;
          if (i4?.permission === "edit") return eU.LINK_EDIT;
          return eU.LINK_VIEW;
        }
        case E.dv.PasswordProtected: {
          let i4 = e7.accessLinks?.find((e9) => "password" === e9.type && e9.permission);
          if (i4?.permission === "comment") return eU.PASSWORD_COMMENT;
          if (i4?.permission === "edit") return eU.PASSWORD_EDIT;
          return eU.PASSWORD_VIEW;
        }
        case E.dv.Workspace: {
          let i4 = eN(e7).effective;
          if ("manage" === i4) return eU.ORG_MANAGE;
          if ("edit" === i4) return eU.ORG_EDIT;
          if ("comment" === i4) return eU.ORG_COMMENT;
          return eU.ORG_VIEW;
        }
        case E.dv.SpecificPeople:
          return eU.INDIVIDUAL;
        case E.dv.Private:
        default:
          return eU.PRIVATE;
      }
    })(e6, e6.visibility);
    let { accessLinks: s2, collaborators: r2, createdBy: t2 } = e6, n2 = eN(e6).effective;
    if ("manage" === n2) return eU.ORG_MANAGE;
    if ("edit" === n2) return eU.ORG_EDIT;
    if ("comment" === n2) return eU.ORG_COMMENT;
    if ("view" === n2) return eU.ORG_VIEW;
    let l2 = s2 && s2.find((e7) => "token" === e7.type && "" === e7.token);
    if (l2) {
      if ("view" === l2.permission) return eU.LINK_VIEW;
      if ("comment" === l2.permission) return eU.LINK_COMMENT;
      if ("edit" === l2.permission) return eU.LINK_EDIT;
    }
    let a2 = s2 && s2.find((e7) => "password" === e7.type && "" === e7.token);
    if (a2) {
      if ("view" === a2.permission) return eU.PASSWORD_VIEW;
      if ("comment" === a2.permission) return eU.PASSWORD_COMMENT;
      if ("edit" === a2.permission) return eU.PASSWORD_EDIT;
    }
    return r2 && r2?.length > 1 || eM(e6, i2?.id).length > 0 ? eU.INDIVIDUAL : i2 && !n2 && t2?.id === i2.id ? eU.PRIVATE : eU.INDIVIDUAL;
  };
  e.s(["r", 0, eU, "z", 0, ez, "W", 0, () => ({ [eU.PRIVATE]: { title: () => O.X._({ id: "IZiYjM", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), subtitle: () => O.X._({ id: "nHujJB", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.yG }, [eU.LINK_VIEW]: { title: () => O.X._({ id: "Pb5t_X", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.dl }, [eU.LINK_COMMENT]: { title: () => O.X._({ id: "FUtIA5", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.dl }, [eU.LINK_EDIT]: { title: () => O.X._({ id: "tNOSZi", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.dl }, [eU.PASSWORD_VIEW]: { title: () => O.X._({ id: "s1I4TC", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.wK }, [eU.PASSWORD_COMMENT]: { title: () => O.X._({ id: "ZVsBuN", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.wK }, [eU.PASSWORD_EDIT]: { title: () => O.X._({ id: "IAzUDH", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.wK }, [eU.INDIVIDUAL]: { title: () => O.X._({ id: "PirjRb", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.R6 }, [eU.ORG_VIEW]: { title: (e6) => e6 ? O.X._({ id: "S-losC", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS, org: e6 } }) : O.X._({ id: "Vk2WI0", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.a, secondaryIcon: A.E2 }, [eU.ORG_COMMENT]: { title: (e6) => e6 ? O.X._({ id: "acq2w5", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS, org: e6 } }) : O.X._({ id: "2ASSnu", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.a, secondaryIcon: A.fL }, [eU.ORG_EDIT]: { title: (e6) => e6 ? O.X._({ id: "FFdz7p", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS, org: e6 } }) : O.X._({ id: "Ks6kIh", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.a, secondaryIcon: A.j1 }, [eU.ORG_MANAGE]: { title: (e6) => e6 ? O.X._({ id: "3yNlmN", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS, org: e6 } }) : O.X._({ id: "4f22gH", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.a }, [eU.PUBLIC]: { title: () => O.X._({ id: "NMHF69", values: { GAMMA_ARTIFACT_PROPER_NOUN: R.rS } }), primaryIcon: A.DC } }), "O", 0, (e6, i2) => e6.toLowerCase().includes(i2.trim().toLowerCase())], 326384);
  let eF = (e6, i2) => e6 === E.xF.Html && i2 !== E.LF.Comment ? [{ permission: E.LF.Comment, reason: O.X._({ id: "o-qgB2" }) }] : [], eG = (e6) => e6 === E.xF.Html ? eO.z : eO.b, eW = (e6) => e6?.accessLinks?.[0];
  e.s(["I", 0, (e6) => !!eW(e6)?.permission, "R", 0, (e6) => eW(e6)?.type === "password", "J", 0, (e6) => !!e6?.workspaceAccess, "l", 0, eW, "a", 0, eG, "m", 0, (e6) => {
    switch (e6) {
      case E.dv.Private:
        return { icon: A.yG, label: O.X._({ id: "lCiqDM" }) };
      case E.dv.SpecificPeople:
        return { icon: A.R6, label: O.X._({ id: "f5QZoz" }) };
      default:
        return null;
    }
  }, "E", 0, (e6, s2) => {
    if (e6.folder) {
      let { id: i2, name: r2 } = e6.folder;
      return i2 === s2 ? [] : [{ id: i2, label: r2, href: (0, eS.$)({ id: i2, name: r2 }), icon: ek.O }];
    }
    return e6.hasFolder ? [{ id: "private-folder", label: (0, i.jsx)(_.O, { id: "lCiqDM" }), icon: A.yG }] : [];
  }, "j", 0, (e6) => {
    switch (e6) {
      case E.dv.Private:
        return { id: "private", label: (0, i.jsx)(_.O, { id: "zwBp5t" }), icon: A.yG };
      case E.dv.SpecificPeople:
        return { id: "shared", label: (0, i.jsx)(_.O, { id: "0Gd0NU" }), icon: A.R6 };
      case E.dv.Workspace:
        return { id: "workspace", label: (0, i.jsx)(_.O, { id: "wtxjAY" }), icon: A.a };
      default:
        return null;
    }
  }, "N", 0, eF, "p", 0, (e6, s2, { badgeWorkspace: r2 = false } = {}) => {
    if (!e6.visibility && (!e6.accessLinks || !e6.collaborators)) return null;
    switch (((e7, i2) => {
      if (e7.visibility) return e7.visibility;
      switch (ez(e7, i2)) {
        case eU.PRIVATE:
          return E.dv.Private;
        case eU.INDIVIDUAL:
          return E.dv.SpecificPeople;
        case eU.ORG_VIEW:
        case eU.ORG_COMMENT:
        case eU.ORG_EDIT:
        case eU.ORG_MANAGE:
          return E.dv.Workspace;
        case eU.PASSWORD_VIEW:
        case eU.PASSWORD_COMMENT:
        case eU.PASSWORD_EDIT:
          return E.dv.PasswordProtected;
        case eU.LINK_VIEW:
        case eU.LINK_COMMENT:
        case eU.LINK_EDIT:
        case eU.PUBLIC:
          return E.dv.Public;
        default:
          return null;
      }
    })(e6, s2)) {
      case E.dv.Private:
        if (!e6.visibility && e6.hasFolder) return null;
        return { id: "private", label: (0, i.jsx)(_.O, { id: "zwBp5t" }), icon: A.yG };
      case E.dv.SpecificPeople: {
        let r3 = (e6.collaborators || []).filter((e7) => e7.user.id !== s2.id).length;
        if (!e6.visibility && !e6.createdBy && 0 === r3) return null;
        let t2 = (0, i.jsx)(_.O, { id: "f5QZoz" });
        return { id: "collaborators", label: e6.visibility && e6.hasFolder ? t2 : (0, i.jsx)(_.O, { id: "KWw24J", values: { numCollaborators: r3 } }), icon: A.R6, tooltip: t2 };
      }
      case E.dv.Workspace:
        if (!r2) return null;
        return { id: "workspace", label: e6.workspacePermission ? ((e7) => {
          switch (e7) {
            case E.LF.View:
              return (0, i.jsx)(_.O, { id: "KvUE8n" });
            case E.LF.Comment:
              return (0, i.jsx)(_.O, { id: "wnBH_J" });
            case E.LF.Edit:
              return (0, i.jsx)(_.O, { id: "gufq3p" });
            case E.LF.Manage:
              return (0, i.jsx)(_.O, { id: "gS-rDr" });
          }
        })(e6.workspacePermission) : (0, i.jsx)(_.O, { id: "wtxjAY" }), icon: A.a };
      case E.dv.PasswordProtected:
        return { id: "password", label: (0, i.jsx)(_.O, { id: "5VOH9a" }), icon: A.wK };
      case E.dv.Public: {
        let e7 = (0, i.jsx)(_.O, { id: "SHLYpF" });
        return { id: "public", label: (0, i.jsx)(_.O, { id: "7d1a0d" }), icon: A.DC, tooltip: e7, a11yLabel: e7 };
      }
      default:
        return null;
    }
  }, "O", 0, (e6, i2) => e6 && i2 && !e6.workspaceAccess && e6.createdBy?.id === i2.id, "K", 0, (e6, i2) => e6?.workspace?.id !== i2?.id], 854097);
  let eX = { borderColor: "transparent", boxShadow: "none" }, eH = (e6, { skip: i2 = false } = {}) => {
    let { data: s2, loading: r2, fetchMore: t2, networkStatus: n2 } = (0, k.dX)({ variables: { fileId: e6, first: 50 }, skip: i2 || !e6, notifyOnNetworkStatusChange: true }), l2 = (s2?.accessRequests.nodes ?? []).filter(ew._), a2 = s2?.accessRequests.pageInfo, o2 = a2?.hasNextPage ? a2.endCursor : void 0, d2 = !!o2;
    return { pendingRequests: l2, loading: r2, hasMore: d2, isLoadingMore: n2 === ey.L.fetchMore, loadMore: (0, S.useCallback)(async () => {
      o2 && e6 && await t2({ variables: { fileId: e6, first: 50, after: o2 } });
    }, [o2, t2, e6]) };
  }, eB = (e6, i2, s2, r2) => {
    let t2, n2 = (t2 = (0, e_.c)(i2)).length > 0 ? t2 : e_.D, l2 = eF(r2), a2 = ((e7, i3, s3 = []) => i3.includes(e7) ? s3.includes(e7) ? i3.slice(i3.indexOf(e7) + 1).find((e9) => !s3.includes(e9)) ?? e7 : e7 : i3[i3.length - 1])(e6.permission, n2, l2.map((e7) => e7.permission)), [o2, d2] = (0, S.useState)(a2);
    (0, S.useEffect)(() => {
      d2(a2);
    }, [e6.id, a2]);
    let { review: c2, loading: u2, isReviewed: f2, isApproving: p2, isDenying: h2 } = ((e7, i3) => {
      let s3 = (0, eh.f)(), r3 = (0, M.T)(), t3 = e7.resourceType === E.b6.Folder, [n3, { loading: l3 }] = (0, k.WT)({ refetchQueries: t3 ? ["GetFolder", "GetFolderAccessRequests"] : ["GetFile", "GetCurrentPage", "GetFileAccessRequests"] }), [a3, o3] = (0, S.useState)(false), [d3, c3] = (0, S.useState)(null), u3 = e7.user.displayName;
      return { review: async (l4, a4) => {
        let d4 = l4 === E.Z1.Approved, f3 = d4 ? a4 : void 0, p3 = eO.b[i3 && (0, e_.E)(i3, a4) > 0 ? i3 : a4].title();
        c3(l4);
        try {
          await n3({ variables: { id: e7.id, decision: l4, permission: f3 } }), o3(true);
          let i4 = { decision: l4, requestedPermission: e7.permission, grantedPermission: f3 ?? null };
          t3 ? r3?.track(N.o.FOLDER_ACCESS_REQUEST_REVIEWED, { folderId: e7.resourceId, ...i4 }) : r3?.track(N.o.FILE_ACCESS_REQUEST_REVIEWED, { fileId: e7.resourceId, ...i4 }), s3({ title: d4 ? O.X._({ id: "se3gJx", values: { requesterName: u3, grantedLevel: p3 } }) : O.X._({ id: "eiRsi5", values: { requesterName: u3 } }), status: "success", duration: 5e3, isClosable: true, position: "top" });
        } catch {
          s3({ title: O.X._({ id: "HWaXAI" }), description: O.X._({ id: "fuwKpE" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
        }
      }, loading: l3, isReviewed: a3, isApproving: l3 && d3 === E.Z1.Approved, isDenying: l3 && d3 === E.Z1.Denied };
    })(e6, i2);
    return { options: n2, descriptions: e6.resourceType === E.b6.Folder ? eO.G : eG(r2), disabledOptions: l2, permission: o2, setPermission: d2, approve: () => c2(E.Z1.Approved, o2), deny: () => c2(E.Z1.Denied, o2), isApproving: p2, isDenying: h2, isBusy: s2 || u2 || f2, requestedLevel: eO.b[e6.permission].title() };
  }, eK = ({ request: e6, currentPermission: s2, isDisabled: r2, contentType: n2 }) => {
    let { options: l2, descriptions: o2, disabledOptions: c2, permission: u2, setPermission: f2, approve: p2, deny: x2, isApproving: m2, isDenying: j2, isBusy: v2 } = eB(e6, s2, r2, n2), b2 = (0, g.W)("gray.600", "gray.400"), A2 = (0, g.W)("sky.200", "whiteAlpha.200"), y2 = e6.user.displayName, C2 = null != s2, w2 = C2 ? eO.b[s2].title() : void 0;
    return (0, i.jsx)(eC.f, { status: "info", borderRadius: "md", alignItems: "center", px: 3, py: 2, "data-testid": `access-request-${e6.user.email}`, children: (0, i.jsxs)(a.f, { spacing: 2, flex: 1, align: "center", children: [(0, i.jsx)(G.E, { name: e6.user.displayName, src: e6.user.profileImageUrl, size: "sm" }), (0, i.jsxs)(d.f, { spacing: 0.5, ms: 1, me: "auto", flexShrink: 0, children: [(0, i.jsx)(h.f, { fontSize: "md", lineHeight: "short", whiteSpace: "nowrap", children: C2 ? (0, i.jsx)(_.O, { id: "HED_gM", values: { requesterName: y2 }, components: { 0: (0, i.jsx)(h.f, { as: "span", fontWeight: "medium" }) } }) : (0, i.jsx)(_.O, { id: "ghlq7X", values: { requesterName: y2 }, components: { 0: (0, i.jsx)(h.f, { as: "span", fontWeight: "medium" }) } }) }), (w2 || e6.user.email) && (0, i.jsxs)(h.f, { fontSize: "xs", color: b2, whiteSpace: "nowrap", children: [w2 && O.X._({ id: "AmFSuR", values: { currentLevel: w2 } }), w2 && e6.user.email && " \xB7 ", e6.user.email] })] }), (0, i.jsx)(eO.y, { variant: "plain", buttonProps: { ...eX, flexShrink: 0, _hover: { bg: A2 }, _active: { bg: A2 } }, isDisabled: v2, options: l2, disabledOptions: c2, descriptions: o2, selected: u2, onClick: (e7) => f2(e7) }), (0, i.jsxs)(a.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(t.f, { size: "sm", variant: "ghost", isDisabled: v2, isLoading: j2, onClick: x2, "data-testid": "deny-access-request", children: (0, i.jsx)(_.O, { id: "cFCKYZ" }) }), (0, i.jsx)(t.f, { size: "sm", variant: "solid", isDisabled: v2, isLoading: m2, onClick: p2, "data-testid": "approve-access-request", children: (0, i.jsx)(_.O, { id: "Z7ZXbT" }) })] })] }) });
  }, eq = ({ requests: { pendingRequests: e6, hasMore: s2, isLoadingMore: r2, loadMore: n2 }, permissionByUserId: l2, baselinePermission: a2, isDisabled: o2 = false, testId: c2, contentType: u2 }) => 0 === e6.length ? null : (0, i.jsxs)(d.f, { spacing: 2, "data-testid": c2, children: [e6.map((e7) => {
    var s3;
    let r3;
    return (0, i.jsx)(eK, { request: e7, currentPermission: (s3 = e7.user.id, r3 = l2.get(s3), a2 ? r3 && (0, e_.E)(r3, a2) > 0 ? r3 : a2 : r3), isDisabled: o2, contentType: u2 }, e7.id);
  }), s2 && (0, i.jsx)(t.f, { size: "sm", variant: "ghost", alignSelf: "center", isLoading: r2, isDisabled: o2, onClick: n2, "data-testid": "load-more-access-requests", children: (0, i.jsx)(_.O, { id: "pPO7HZ" }) }), (0, i.jsx)(W.f, {})] });
  e.s(["M", 0, 50, "k", 0, eq, "a", 0, ({ file: e6, isDisabled: s2 = false }) => {
    let r2 = eH(e6.id), t2 = new Map(e6.collaborators.map((e7) => [e7.user.id, e7.permission]));
    return (0, i.jsx)(eq, { requests: r2, permissionByUserId: t2, isDisabled: s2, testId: "file-access-requests", contentType: e6.contentType });
  }, "J", 0, ({ count: e6, hasMore: i2 }) => i2 ? `${e6}+` : String(e6), "h", 0, eB, "F", 0, eH], 921220);
  var eY = e.i(203726), eV = e.i(889180);
  let eQ = ({ groupId: e6, workspaceId: s2 }) => {
    let { requests: r2, hasMore: n2, isLoadingMore: l2, loadMore: o2 } = ((e7) => {
      let { data: i2, fetchMore: s3, networkStatus: r3 } = (0, k.Dk)({ variables: { groupId: e7, first: 50 }, notifyOnNetworkStatusChange: true }), t2 = i2?.groupAccessRequests.nodes ?? [], n3 = i2?.groupAccessRequests.pageInfo, l3 = n3?.hasNextPage ? n3.endCursor : void 0, a2 = r3 === ey.L.fetchMore, o3 = (0, S.useCallback)(async () => {
        l3 && await s3({ variables: { groupId: e7, first: 50, after: l3 } });
      }, [l3, s3, e7]);
      return { requests: t2, hasMore: !!l3, isLoadingMore: a2, loadMore: o3 };
    })(e6), c2 = (0, eh.f)(), u2 = (0, M.T)(), [f2, p2] = (0, S.useState)(null), [x2] = (0, k.T7)(), m2 = (i2, r3) => {
      let t2 = i2.user.id, n3 = i2.user.displayName || i2.user.email;
      p2({ userId: t2, decision: r3 }), x2({ variables: { input: { groupId: e6, userId: t2, decision: r3 } }, refetchQueries: ["GetGroupAccessRequests"], awaitRefetchQueries: true, update: (e7, i3) => {
        i3.data && (0, eY.b)(e7, i3.data.reviewGroupAccessRequest);
      } }).then(() => {
        u2?.track(N.o.GROUPS_ACCESS_REQUEST_REVIEWED, { workspace_id: s2, group_id: e6, decision: r3 }), c2({ title: r3 === E.Z1.Approved ? O.X._({ id: "kDuIAo", values: { name: n3 } }) : O.X._({ id: "oya0kY", values: { name: n3 } }), status: "success", isClosable: true, position: "top" });
      }).catch((e7) => {
        console.error("[GroupAccessRequests] review failed", e7), c2({ title: O.X._({ id: "AEFpcR" }), description: O.X._({ id: "qWULu_" }), status: "error", isClosable: true, position: "top" });
      }).finally(() => p2(null));
    };
    return 0 === r2.length ? null : (0, i.jsxs)(d.f, { spacing: 1, flexShrink: 0, "data-testid": "group-access-requests", children: [(0, i.jsx)(h.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(_.O, { id: "vRuZ3p" }) }), (0, i.jsxs)(d.f, { spacing: 0, maxH: "44", overflowY: "auto", pe: 2, children: [r2.map((e7) => {
      let s3 = e7.user.displayName || e7.user.email, r3 = e7.user.displayName && e7.user.email, n3 = f2?.userId === e7.user.id ? f2.decision : null, l3 = (e9) => null !== f2 && n3 !== e9;
      return (0, i.jsxs)(a.f, { spacing: 3, py: 2, children: [(0, i.jsx)(G.E, { size: "sm", name: s3, src: e7.user.profileImageUrl }), (0, i.jsxs)(d.f, { spacing: 0, minW: 0, children: [(0, i.jsx)(eV.H, { fontSize: "sm", children: s3 }), r3 && (0, i.jsx)(eV.H, { fontSize: "xs", color: "gray.500", children: r3 })] }), (0, i.jsx)(ea.f, {}), (0, i.jsxs)(a.f, { spacing: 1, flexShrink: 0, children: [(0, i.jsx)(t.f, { size: "sm", variant: "ghost", isDisabled: l3(E.Z1.Denied), isLoading: n3 === E.Z1.Denied, onClick: () => m2(e7, E.Z1.Denied), children: (0, i.jsx)(_.O, { id: "JQvObx" }) }), (0, i.jsx)(t.f, { size: "sm", variant: "solid", isDisabled: l3(E.Z1.Approved), isLoading: n3 === E.Z1.Approved, onClick: () => m2(e7, E.Z1.Approved), children: (0, i.jsx)(_.O, { id: "OItg6G" }) })] })] }, e7.id);
    }), n2 && (0, i.jsx)(t.f, { size: "sm", variant: "ghost", alignSelf: "center", isLoading: l2, isDisabled: null !== f2, onClick: o2, children: (0, i.jsx)(_.O, { id: "Xrm12F" }) })] })] });
  };
  var eZ = e.i(312623), e$ = e.i(214538);
  let eJ = ({ source: e6, ...r2 }) => (0, i.jsx)(s.f, { colorScheme: "gray", variant: "subtle", ...r2, children: (0, i.jsxs)(a.f, { spacing: 1, children: [e6 === E.Ou.Admin && (0, i.jsx)(C.f, { icon: A.HC }), (0, i.jsx)("span", { children: (0, e$.K)()[e6] })] }) });
  var e0 = e.i(24790), e1 = e.i(534904);
  let e3 = ({ onUpsell: e6, onDismiss: s2, ...n2 }) => (0, i.jsx)(eC.f, { status: "info", borderRadius: "md", py: 3, ...n2, children: (0, i.jsxs)(a.f, { spacing: 3, w: "100%", children: [(0, i.jsx)(r.f, { flexShrink: 0, children: (0, i.jsx)(C.f, { icon: A.yG }) }), (0, i.jsx)(h.f, { fontSize: "sm", flex: 1, children: (0, i.jsx)(_.O, { id: "nBaFrT", values: { GAMMA_ENTERPRISE_PROPER_NOUN: R.Lg } }) }), (0, i.jsx)(t.f, { size: "sm", variant: "solid", onClick: e6, flexShrink: 0, children: (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(_.O, { id: "5V6qCN" }), (0, i.jsx)(e1.D, { product: "enterprise" })] }) }), s2 && (0, i.jsx)(e0.f, { size: "sm", onClick: s2, "aria-label": O.X._({ id: "NgK0h3" }) })] }) }), e5 = ({ name: e6 }) => {
    let s2 = (0, S.useRef)(null), r2 = (0, ej.f)(s2, e6);
    return (0, i.jsx)(ex.f, { label: e6, isDisabled: !r2, placement: "top", children: (0, i.jsx)(Q.f, { as: t.f, variant: "ghost", fontSize: "inherit", fontWeight: "inherit", minW: 0, px: 2, rightIcon: (0, i.jsx)(C.f, { icon: A.dH }), "data-testid": "group-name-menu", children: (0, i.jsx)(h.f, { ref: s2, as: "span", display: "block", isTruncated: true, minW: 0, children: e6 }) }) });
  }, e8 = ({ member: e6, isSelf: s2, isLastManager: t2, disabledReason: n2, isBusy: l2, isLoading: a2, onSetRole: o2, onRemove: d2 }) => {
    let c2 = e6.role === E.rH.Manager, u2 = O.X._({ id: "KmwwuD" }), f2 = c2 && t2;
    return (0, i.jsxs)(V.k, { closeOnSelect: true, children: [(0, i.jsx)(ex.f, { placement: "left", label: n2, isDisabled: !n2, children: (0, i.jsx)(r.f, { children: (0, i.jsx)(Q.f, { as: B.f, variant: "ghost", size: "sm", isDisabled: !!n2 || l2, isLoading: a2, "aria-label": O.X._({ id: "t9lW6G" }), icon: (0, i.jsx)(C.f, { icon: A.vm }) }) }) }), (0, i.jsxs)(J.f, { children: [(0, i.jsx)(ex.f, { placement: "right", label: u2, isDisabled: !f2, children: (0, i.jsx)(r.f, { children: (0, i.jsx)($.f, { isDisabled: f2, onClick: () => o2(c2 ? E.rH.Member : E.rH.Manager), children: c2 ? (0, i.jsx)(_.O, { id: "e6elgI" }) : (0, i.jsx)(_.O, { id: "gRNDpj" }) }) }) }), (0, i.jsx)(Z.f, {}), (0, i.jsx)(ex.f, { placement: "right", label: u2, isDisabled: !f2, children: (0, i.jsx)(r.f, { children: (0, i.jsx)($.f, { color: "red.500", isDisabled: f2, onClick: d2, children: s2 ? (0, i.jsx)(_.O, { id: "L1Atp0" }) : (0, i.jsx)(_.O, { id: "UjTgZ2" }) }) }) })] })] });
  }, e2 = ({ group: e6, workspaceId: l2, isOpen: c2, onClose: u2, onBack: f2, motionPreset: p2, source: x2 = "settings" }) => {
    let { overlayProps: m2, contentProps: j2 } = (0, eb.H)(), v2 = (0, g.W)("gray.100", "whiteAlpha.200"), b2 = (0, g.W)("gray.600", "gray.300"), y2 = (0, eh.f)(), w2 = (0, M.T)(), { user: I2, refetch: P2 } = (0, ev.G)(), R2 = (0, eg.d)(), { canEditGroups: T2, openGroupsUpsell: Q2 } = (0, e$.s)();
    (0, M.U)((i2) => {
      c2 && i2.track(N.o.GROUPS_GROUP_VIEW, { workspace_id: l2, group_id: e6.id, source: x2 });
    }, [c2, l2, e6.id, x2]);
    let [ej2, ey2] = (0, S.useState)(null), eC2 = null !== ej2, [e_2] = (0, k.x0)(), [eO2] = (0, k.Wx)(), [ew2, { loading: eS2 }] = (0, k.wX)(), [ek2, { loading: eE2 }] = (0, k.P2)(), [eI2, { loading: eP2 }] = (0, k.Y2)(), eR2 = R2.can("admin", { __typename: "Organization", id: l2 }), [eN2, eM2] = (0, S.useState)(0), [eT2, eD2] = (0, S.useState)(false), [eL2, eU2] = (0, S.useState)(null), ez2 = (0, S.useRef)(null), eF2 = () => eU2(null), [eG2, eW2] = (0, S.useState)(false), eX2 = (0, S.useRef)(null), eH2 = (0, S.useRef)(null), eB2 = (0, S.useRef)(null), { data: eK2, loading: eq2, error: e02 } = (0, k.Kr)({ variables: { id: e6.id } });
    (0, S.useEffect)(() => {
      e02 && console.error(e02);
    }, [e02]);
    let e12 = eK2?.group.name ?? e6.name, [e22, e42] = (0, S.useState)(e12);
    (0, S.useEffect)(() => {
      e42(e12);
    }, [e12]);
    let e7 = (0, S.useMemo)(() => {
      let e10 = eK2?.group.members ?? [];
      return [...e10.filter((e11) => e11.role === E.rH.Manager), ...e10.filter((e11) => e11.role !== E.rH.Manager)];
    }, [eK2]), e62 = eK2?.group.members ? eK2.group.members.find((e10) => e10.userId === I2?.id)?.role ?? null : void 0, e9 = I2?.groupMemberships?.find((i2) => i2.groupId === e6.id)?.role ?? null, ie = void 0 !== e62 && e62 !== e9, ii = (void 0 === e62 ? e9 : e62) !== null, is = ii ? 2 : 1;
    (0, S.useEffect)(() => {
      if (!eG2 || eN2 !== is) return;
      let e10 = requestAnimationFrame(() => {
        eX2.current?.focus(), eX2.current?.select(), eW2(false);
      });
      return () => cancelAnimationFrame(e10);
    }, [eG2, eN2, is]);
    let ir = (0, S.useRef)(void 0);
    (0, S.useEffect)(() => {
      ie && ir.current !== eK2 && (ir.current = eK2, P2?.());
    }, [ie, eK2, P2]);
    let it = eK2?.group.source ?? e6.source, il = it === E.Ou.Admin, ia = e7.filter((e10) => e10.role === E.rH.Manager).length, io = R2.can("manage", (0, e$.k)({ id: e6.id, workspaceId: l2, source: it })) && !ie && T2, id = e7.some((e10) => e10.userId === I2?.id), ic = eK2?.group.members != null && null == eK2.group.pendingAccessRequestCount && !id && it !== E.Ou.Scim && T2, iu = eK2?.group.accessRequest, ip = null != iu && null == iu.status, ih = T2 ? it === E.Ou.Scim ? (0, e$.p)() : void 0 : (0, e$.O)(), ix = io ? void 0 : ih ?? (0, e$.t)(it), im = ih ?? (eR2 ? void 0 : (0, e$.u)()) ?? (il && void 0 !== eK2 && 0 === ia ? O.X._({ id: "rNpUOv" }) : void 0), ij = void 0 !== eK2 && it === E.Ou.User && 0 === ia, ig = async () => {
      if (null !== eL2) try {
        await ew2({ variables: { input: { groupId: e6.id, source: eL2 ? E.Ou.Admin : E.Ou.User } } }), eF2();
      } catch (i2) {
        console.error("[GroupDetailModal] group policy change failed", i2);
        let e10 = i2.message;
        iv(O.X._({ id: "cF-kcL", values: { errorMessage: e10 } }));
      }
    }, iv = (e10) => y2({ title: e10, status: "error", isClosable: true, position: "top" }), ib = e22.trim(), iA = io && !eS2 && ib.length > 0 && ib.length <= e$.b && ib !== e12, iy = () => {
      iA && ew2({ variables: { input: { groupId: e6.id, name: ib } }, update: (e10, i2) => {
        i2.data && (0, eY.I)(e10, l2, i2.data.updateGroup);
      } }).then(() => {
        w2?.track(N.o.GROUPS_GROUP_RENAMED, { workspace_id: l2, group_id: e6.id });
      }).catch((e10) => {
        console.error("[GroupDetailModal] group rename failed", e10);
        let i2 = e10.message;
        iv(O.X._({ id: "1UUHuD", values: { errorMessage: i2 } }));
      });
    }, iC = (e10, i2) => !io || eC2 ? Promise.resolve() : (ey2(e10), i2().catch((e11) => {
      console.error("[GroupDetailModal] group member update failed", e11);
      let i3 = e11.message;
      iv(O.X._({ id: "5TEuZy", values: { errorMessage: i3 } }));
    }).finally(() => ey2(null))), i_ = (i2, s2) => e_2({ variables: { input: { groupId: e6.id, members: [{ userId: i2, role: s2 }] } }, refetchQueries: ["GetGroupAccessRequests"], update: (e10, i3) => {
      i3.data && (0, eY.b)(e10, i3.data.addGroupMembers);
    } });
    return (0, i.jsxs)(ee.n, { isOpen: c2, onClose: u2, size: "2xl", scrollBehavior: "inside", motionPreset: p2, initialFocusRef: eB2, children: [(0, i.jsx)(el.f, { ...m2 }), (0, i.jsxs)(er.f, { ref: eB2, h: "40rem", ...j2, children: [(0, i.jsx)(en.f, { children: (0, i.jsxs)(a.f, { spacing: 3, children: [f2 && (0, i.jsx)(B.f, { "aria-label": O.X._({ id: "iH8pgl" }), icon: (0, i.jsx)(C.f, { icon: A.eI }), size: "sm", variant: "ghost", onClick: f2, "data-testid": "group-detail-back" }), (0, i.jsx)(n.f, { size: 10, bg: v2, color: b2, flexShrink: 0, children: (0, i.jsx)(C.f, { icon: A.VX }) }), io ? (0, i.jsxs)(V.k, { children: [(0, i.jsx)(e5, { name: e12 }), (0, i.jsxs)(J.f, { children: [(0, i.jsx)($.f, { onClick: () => {
      eM2(is), eW2(true);
    }, children: (0, i.jsx)(_.O, { id: "S49MCH" }) }), (0, i.jsx)(Z.f, {}), (0, i.jsx)($.f, { color: "red.500", onClick: () => eD2(true), children: (0, i.jsx)(_.O, { id: "Uq1Asd" }) })] })] }) : (0, i.jsx)(eV.H, { children: e12 }), !T2 && (0, i.jsx)(s.f, { colorScheme: "gray", variant: "outline", flexShrink: 0, children: (0, i.jsxs)(a.f, { spacing: 1, children: [(0, i.jsx)(C.f, { icon: A.yG }), (0, i.jsx)(_.O, { id: "Z1unlY" })] }) }), (0, i.jsx)(eJ, { source: it, flexShrink: 0 })] }) }), (0, i.jsx)(es.f, {}), (0, i.jsx)(ei.f, { display: "flex", flexDirection: "column", overflow: "hidden", children: (0, i.jsxs)(d.f, { spacing: 4, minH: 0, children: [!T2 && (0, i.jsx)(e3, { onUpsell: Q2, flexShrink: 0 }), (0, i.jsxs)(ep.i, { variant: "line", display: "flex", flexDirection: "column", minH: 0, index: eN2, onChange: eM2, children: [(0, i.jsxs)(ec.f, { children: [(0, i.jsx)(ed.f, { children: (0, i.jsx)(_.O, { id: "jtX4SF" }) }), ii && (0, i.jsx)(ed.f, { children: (0, i.jsx)(_.O, { id: "hunj_H" }) }), (0, i.jsx)(ed.f, { children: (0, i.jsx)(_.O, { id: "IfKJl4" }) })] }), (0, i.jsxs)(ef.f, { display: "flex", flexDirection: "column", minH: 0, children: [(0, i.jsx)(eu.f, { px: 0, display: "flex", flexDirection: "column", minH: 0, children: (0, i.jsxs)(d.f, { spacing: 4, minH: 0, children: [il && (0, i.jsxs)(a.f, { spacing: 2, fontSize: "sm", color: "gray.500", children: [(0, i.jsx)(C.f, { icon: A.HC }), (0, i.jsx)(h.f, { children: (0, e$.t)(E.Ou.Admin) })] }), ij && io && (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(_.O, { id: "Dw9cd0" }) }), (0, i.jsx)(eZ.f, { workspaceId: l2, excludedUserIds: e7.map((e10) => e10.userId), onAdd: (i2) => {
      let s2;
      return iC(s2 = i2.id, async () => {
        await i_(s2, E.rH.Member), w2?.track(N.o.GROUPS_MEMBER_ADDED, { workspace_id: l2, group_id: e6.id, number_of_members_added: 1, role: E.rH.Member });
      });
    }, disabledReason: ix, isBusy: eC2 }), io && (0, i.jsx)(eQ, { groupId: e6.id, workspaceId: l2 }), eq2 ? (0, i.jsxs)(d.f, { spacing: 2, children: [(0, i.jsx)(o.f, { h: 12 }), (0, i.jsx)(o.f, { h: 12 }), (0, i.jsx)(o.f, { h: 12 })] }) : e02 ? (0, i.jsx)(h.f, { fontSize: "sm", color: "red.500", children: (0, i.jsx)(_.O, { id: "BLInTW" }) }) : 0 === e7.length ? (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(_.O, { id: "EVbI6D" }) }) : (0, i.jsx)(d.f, { spacing: 0, divider: (0, i.jsx)(W.f, {}), overflowY: "auto", minH: 0, pe: 2, children: e7.map((r2) => {
      let t2 = r2.user?.displayName || r2.user?.email, n2 = r2.user?.displayName && r2.user?.email, o2 = r2.userId === I2?.id;
      return (0, i.jsxs)(a.f, { spacing: 3, py: 3, children: [(0, i.jsx)(G.E, { size: "sm", name: t2, src: r2.user?.profileImageUrl }), (0, i.jsxs)(d.f, { spacing: 0, minW: 0, children: [(0, i.jsxs)(eV.H, { fontSize: "sm", children: [t2, o2 && (0, i.jsxs)(i.Fragment, { children: [" ", (0, i.jsx)(_.O, { id: "e1mEwk" })] })] }), n2 && (0, i.jsx)(eV.H, { fontSize: "xs", color: "gray.500", children: n2 })] }), r2.role === E.rH.Manager && (0, i.jsx)(s.f, { colorScheme: "gray", variant: "subtle", flexShrink: 0, children: (0, i.jsx)(_.O, { id: "9LlI3r" }) }), (0, i.jsx)(ea.f, {}), (0, i.jsx)(e8, { member: r2, isSelf: o2, isLastManager: !il && ia <= 1, disabledReason: ix, isBusy: eC2, isLoading: ej2 === r2.userId, onSetRole: (i2) => {
        let s2;
        return s2 = r2.userId, iC(s2, async () => {
          await i_(s2, i2), w2?.track(N.o.GROUPS_MEMBER_ROLE_CHANGED, { workspace_id: l2, group_id: e6.id, role: i2 });
        });
      }, onRemove: () => {
        let i2;
        return iC(i2 = r2.userId, async () => {
          await eO2({ variables: { input: { groupId: e6.id, memberIds: [i2] } }, update: (e10, i3) => {
            i3.data && (0, eY.b)(e10, i3.data.removeGroupMembers);
          } }), w2?.track(N.o.GROUPS_MEMBER_REMOVED, { workspace_id: l2, group_id: e6.id, number_of_members_removed: 1 });
        });
      } })] }, r2.id);
    }) })] }) }), ii && (0, i.jsx)(eu.f, { px: 0, display: "flex", flexDirection: "column", minH: 0, children: (0, i.jsx)(eA.f, { groupId: e6.id, onNavigate: u2 }) }), (0, i.jsx)(eu.f, { px: 0, children: (0, i.jsxs)(d.f, { spacing: 6, children: [(0, i.jsxs)(X.K, { children: [(0, i.jsx)(H.f, { children: (0, i.jsx)(_.O, { id: "wLOHi0" }) }), (0, i.jsx)(ex.f, { placement: "top-start", label: ix, isDisabled: !ix, children: (0, i.jsxs)(q.H, { children: [(0, i.jsx)(K.f, { ref: eX2, value: e22, maxLength: e$.b, isDisabled: !!ix || eS2, paddingEnd: 20, onChange: (e10) => e42(e10.target.value), onKeyDown: (e10) => {
      "Enter" === e10.key && (e10.preventDefault(), iy());
    } }), (0, i.jsx)(Y.w, { w: "auto", pe: 3, pointerEvents: "none", children: (0, i.jsx)(em.f, { length: e22.length, maxLength: e$.b }) })] }) })] }), (0, i.jsx)(W.f, {}), (0, i.jsx)(X.K, { children: (0, i.jsxs)(a.f, { spacing: 4, align: "flex-start", children: [(0, i.jsxs)(d.f, { spacing: 0, flex: 1, children: [(0, i.jsx)(H.f, { htmlFor: "group-admin-managed", mb: 0, children: (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(C.f, { icon: A.HC }), (0, i.jsx)(_.O, { id: "9-gqza" })] }) }), (0, i.jsx)(X.v, { mt: 0, children: il ? (0, i.jsx)(_.O, { id: "2aQiQa" }) : (0, e$.t)(it) })] }), (0, i.jsx)(ex.f, { placement: "top-end", allowMobileTouch: true, label: im, isDisabled: !im, children: (0, i.jsx)(r.f, { pt: 1, children: (0, i.jsx)(eo.f, { id: "group-admin-managed", isChecked: il, isDisabled: !!im || void 0 === eK2 || eS2, onChange: (e10) => eU2(e10.target.checked) }) }) })] }) })] }) })] })] })] }) }), (0, i.jsx)(et.f, { borderTop: "1px solid", borderColor: "chakra-border-color", children: (0, i.jsxs)(a.f, { w: "100%", children: [eK2 && (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(_.O, { id: "pkIIls", values: { 0: e7.length } }) }), (0, i.jsx)(ea.f, {}), eN2 !== is && ic && (0, i.jsx)(t.f, { variant: "solid", isDisabled: ip, isLoading: eP2, onClick: () => {
      eI2({ variables: { groupId: e6.id } }).then(() => {
        w2?.track(N.o.GROUPS_ACCESS_REQUESTED, { workspace_id: l2, group_id: e6.id });
        let i2 = it === E.Ou.User && e7.some((e10) => e10.role === E.rH.Manager);
        y2({ title: O.X._({ id: "2GDuHc" }), description: i2 ? O.X._({ id: "YRXNE_" }) : O.X._({ id: "-Wo0xd" }), status: "success", isClosable: true, position: "top" });
      }).catch((e10) => {
        console.error("[GroupDetailModal] group access request failed", e10), iv(O.X._({ id: "BEmBEM" }));
      });
    }, "data-testid": "request-to-join-group", children: ip ? (0, i.jsx)(_.O, { id: "2GDuHc" }) : (0, i.jsx)(_.O, { id: "Esm-Kd" }) }), eN2 === is && (0, i.jsx)(ex.f, { placement: "top", label: ix, isDisabled: !ix, shouldWrapChildren: true, allowMobileTouch: true, children: (0, i.jsx)(t.f, { variant: "solid", isDisabled: !iA, isLoading: eS2, onClick: iy, children: (0, i.jsx)(_.O, { id: "PsrkrF" }) }) })] }) }), (0, i.jsx)(D.m, { isOpen: eT2, leastDestructiveRef: eH2, onClose: () => eD2(false), isCentered: true, children: (0, i.jsx)(F.f, { children: (0, i.jsxs)(D.B, { children: [(0, i.jsx)(z.f, { children: (0, i.jsx)(_.O, { id: "4DlK3s", values: { groupName: e12 } }) }), (0, i.jsx)(L.f, { children: (0, i.jsx)(_.O, { id: "X7Y55n" }) }), (0, i.jsx)(U.f, { children: (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(t.f, { ref: eH2, variant: "ghost", onClick: () => eD2(false), isDisabled: eE2, children: (0, i.jsx)(_.O, { id: "82GHi1" }) }), (0, i.jsx)(t.f, { variant: "hazardous", onClick: () => {
      io && !eE2 && ek2({ variables: { id: e6.id }, refetchQueries: ["GetWorkspace"], update: (i2) => (0, eY.S)(i2, e6.id) }).then(() => {
        w2?.track(N.o.GROUPS_GROUP_DELETED, { workspace_id: l2, group_id: e6.id, member_count: e7.length }), y2({ title: O.X._({ id: "l5dd2X", values: { groupName: e12 } }), status: "success", isClosable: true, position: "top" }), u2();
      }).catch((e10) => {
        console.error("[GroupDetailModal] group delete failed", e10);
        let i2 = e10.message;
        iv(O.X._({ id: "qDjDQ3", values: { errorMessage: i2 } }));
      }).finally(() => eD2(false));
    }, isLoading: eE2, children: (0, i.jsx)(_.O, { id: "Uq1Asd" }) })] }) })] }) }) }), (0, i.jsx)(D.m, { isOpen: null !== eL2, leastDestructiveRef: ez2, onClose: eF2, isCentered: true, children: (0, i.jsx)(F.f, { children: (0, i.jsxs)(D.B, { children: [(0, i.jsx)(z.f, { children: eL2 ? (0, i.jsx)(_.O, { id: "tF4nf-", values: { groupName: e12 } }) : (0, i.jsx)(_.O, { id: "s6SSXb", values: { groupName: e12 } }) }), (0, i.jsx)(L.f, { children: eL2 ? (0, i.jsx)(_.O, { id: "ZgoW3b", values: { managerCount: ia } }) : (0, i.jsx)(_.O, { id: "tt-1t3", values: { managerCount: ia } }) }), (0, i.jsx)(U.f, { children: (0, i.jsxs)(a.f, { spacing: 2, children: [(0, i.jsx)(t.f, { ref: ez2, variant: "ghost", onClick: eF2, isDisabled: eS2, children: (0, i.jsx)(_.O, { id: "82GHi1" }) }), (0, i.jsx)(t.f, { variant: "solid", onClick: ig, isLoading: eS2, children: eL2 ? (0, i.jsx)(_.O, { id: "6m3brr" }) : (0, i.jsx)(_.O, { id: "2MHLDF" }) })] }) })] }) }) })] })] });
  };
  e.s(["f", 0, e2], 438787);
  let e4 = ({ onUpsell: e6 }) => {
    let s2 = (0, g.W)("gray.50", "elevation.4"), n2 = (0, g.W)("gray.400", "gray.500"), l2 = (0, g.W)("gray.600", "gray.300");
    return (0, i.jsx)(r.f, { bg: s2, borderRadius: "md", w: "100%", py: 12, px: 6, children: (0, i.jsxs)(b.f, { spacing: 5, maxW: "lg", mx: "auto", textAlign: "center", children: [(0, i.jsx)(h.f, { fontSize: "2xl", color: n2, children: (0, i.jsx)(C.f, { icon: A.yG }) }), (0, i.jsx)(h.f, { fontSize: "sm", color: l2, children: (0, i.jsx)(_.O, { id: "5qVTF4", values: { GAMMA_ENTERPRISE_PROPER_NOUN: R.Lg }, components: { 0: (0, i.jsx)(h.f, { as: "span", fontWeight: "semibold" }) } }) }), (0, i.jsx)(t.f, { variant: "solid", onClick: e6, children: (0, i.jsx)(_.O, { id: "iuI1SC" }) })] }) });
  };
  e.s(["f", 0, ({ workspaceId: e6, isCreateGroupModalOpen: r2 = false, onCreateGroupModalClose: b2 }) => {
    (0, M.U)((i2) => {
      i2.track(N.o.GROUPS_LIST_VIEW, { workspace_id: e6 });
    }, [e6]);
    let [R2, D2] = (0, S.useState)(E.p1.Asc), [L2, U2] = (0, S.useState)(""), z2 = (0, g.W)("gray.100", "whiteAlpha.200"), F2 = (0, g.W)("gray.600", "gray.300"), G2 = (0, g.W)("blackAlpha.50", "whiteAlpha.100"), { canEditGroups: W2, openGroupsUpsell: X2 } = (0, e$.s)(), [H2, B2] = (0, S.useState)(null), [K2, q2] = (0, S.useState)(false), [Y2, V2] = (0, S.useState)(false), [Q2, Z2] = (0, S.useState)(false), { isOpen: $2, onOpen: J2, onClose: ee2 } = (0, v.f)(), { data: ei2, previousData: es2, loading: er2, error: et2, fetchMore: en2 } = (0, k.Zd)({ variables: { workspaceId: e6, sortBy: { field: E.u5.Name, direction: R2 }, query: L2 || void 0, first: e$.x } }), el2 = ei2 ?? es2, ea2 = er2 && !el2;
    (0, S.useEffect)(() => {
      et2 && console.error(et2);
    }, [et2]);
    let eo2 = (0, S.useMemo)(() => (el2?.groups.edges ?? []).map((e7) => e7.node), [el2]), ed2 = el2?.groups.pageInfo, ec2 = !er2 && ed2?.hasNextPage && ed2?.endCursor, eu2 = !ea2 && !et2 && 0 === eo2.length, ef2 = "" !== L2, ep2 = eo2.length > 0 || ef2, eh2 = !W2 && !Q2 && ep2, ex2 = (e7) => {
      B2(e7), q2(false), J2();
    }, { isReady: em2 } = (0, w.useRouter)(), ej2 = (0, I.f)(k.Lq);
    return (0, S.useEffect)(() => {
      if (!em2) return;
      let e7 = new URLSearchParams(window.location.search).get("groupId");
      e7 && ((0, P.p)({ queryKeys: ["groupId"] }), ej2({ id: e7 }).then((e9) => ex2(e9.data.group)).catch((e9) => console.error("[GroupsList] linked group load failed", e9)));
    }, [em2]), (0, i.jsxs)(d.f, { spacing: "6", children: [(0, i.jsx)(h.f, { fontSize: "sm", children: (0, i.jsx)(_.O, { id: "5yfrnR" }) }), et2 && (0, i.jsx)(h.f, { fontSize: "sm", color: "red.500", children: (0, i.jsx)(_.O, { id: "0wv3Vi" }) }), eh2 && (0, i.jsx)(e3, { onUpsell: X2, onDismiss: () => Z2(true) }), ep2 && !et2 && (0, i.jsx)(eV.n, { onSearch: U2, placeholder: O.X._({ id: "dlL0vM" }) }), eu2 && ef2 && (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(_.O, { id: "OEWUun" }) }), eu2 && !ef2 && !W2 && (0, i.jsx)(e4, { onUpsell: X2 }), eu2 && !ef2 && W2 && (0, i.jsx)(h.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(_.O, { id: "MT5p7T" }) }), !eu2 && !et2 && (0, i.jsx)(u.f, { children: (0, i.jsxs)(c.s, { variant: "simple", colorScheme: "blackAlpha", size: "sm", whiteSpace: "normal", width: "100%", sx: { tableLayout: "fixed" }, children: [(0, i.jsx)(m.f, { children: (0, i.jsxs)(j.f, { children: [(0, i.jsx)(x.f, { width: "55%", children: (0, i.jsx)(t.f, { ms: -3, size: "sm", variant: "ghost", "aria-label": O.X._({ id: "d6E9lS" }), onClick: () => D2((e7) => e7 === E.p1.Asc ? E.p1.Desc : E.p1.Asc), rightIcon: (0, i.jsx)(C.f, { icon: R2 === E.p1.Asc ? y.wn : y.a_ }), children: (0, i.jsx)(_.O, { id: "Nt5mi8" }) }) }), (0, i.jsx)(x.f, { width: "20%", children: (0, i.jsx)(_.O, { id: "jtX4SF" }) }), (0, i.jsx)(x.f, { width: "25%", children: (0, i.jsx)(_.O, { id: "21qt2Y" }) })] }) }), (0, i.jsxs)(f.f, { children: [ea2 && (0, i.jsx)(j.f, { p: 0, children: (0, i.jsx)(p.f, { colSpan: 3, p: 0, children: (0, i.jsxs)(d.f, { spacing: 2, children: [(0, i.jsx)(o.f, { h: 12 }), (0, i.jsx)(o.f, { h: 12 }), (0, i.jsx)(o.f, { h: 12 })] }) }) }), !ea2 && eo2.map((e7) => (0, i.jsxs)(j.f, { cursor: "pointer", _hover: { bg: G2 }, onClick: () => ex2(e7), children: [(0, i.jsx)(p.f, { children: (0, i.jsxs)(a.f, { children: [(0, i.jsx)(n.f, { size: 8, bg: z2, color: F2, flexShrink: 0, children: (0, i.jsx)(C.f, { icon: A.VX }) }), (0, i.jsx)(eV.H, { fontWeight: "medium", children: e7.name }), (e7.pendingAccessRequestCount ?? 0) > 0 && (0, i.jsx)(s.f, { colorScheme: "orange", variant: "subtle", flexShrink: 0, "data-testid": "group-pending-requests", children: (0, i.jsx)(_.O, { id: "Cwe7mf", values: { 0: e7.pendingAccessRequestCount ?? 0 } }) })] }) }), (0, i.jsx)(p.f, { children: (0, i.jsx)(h.f, { fontSize: "sm", color: F2, children: (0, i.jsx)(_.O, { id: "pkIIls", values: { 0: e7.memberCount ?? 0 } }) }) }), (0, i.jsx)(p.f, { children: (0, i.jsx)(eJ, { source: e7.source }) })] }, e7.id))] })] }) }), ec2 && (0, i.jsx)(l.f, { justify: "center", children: (0, i.jsx)(t.f, { isLoading: Y2, size: "sm", onClick: () => {
      V2(true), en2({ variables: { after: ed2?.endCursor } }).finally(() => {
        V2(false);
      });
    }, children: (0, i.jsx)(_.O, { id: "94nhdt" }) }) }), r2 && b2 && (0, i.jsx)(T.f, { workspaceId: e6, isOpen: r2, onClose: b2, onCreated: (e7) => {
      B2(e7), q2(true), J2(), b2?.();
    } }), $2 && H2 && (0, i.jsx)(e2, { group: H2, workspaceId: e6, isOpen: $2, onClose: ee2, motionPreset: K2 ? "none" : void 0 })] });
  }], 373676), e.s(["H", 0, 50, "T", 0, (e6) => e6.trim().charAt(0).toUpperCase(), "U", 0, (e6) => ({ invitations: e6.invitations.slice(0, 10), remainder: Math.max(0, e6.invitationCount - 10) }), "v", 0, (e6) => e6.invitations[0]?.invitedBy], 922989);
}, 647137, 577869, 140258, 354867, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(40317), r = e.i(743373), t = e.i(865799), n = e.i(428683), l = e.i(969641), a = e.i(613616), o = e.i(555145), d = e.i(344233), c = e.i(721455), u = e.i(148318), f = e.i(285042), p = e.i(704273), h = e.i(935020), x = e.i(96095), m = e.i(918228), j = e.i(280318), g = e.i(991154), v = e.i(4751), b = e.i(400506), A = e.i(887527), y = e.i(616315), C = e.i(715056), _ = e.i(576750), O = e.i(620020), w = e.i(524473), S = e.i(575084), k = e.i(541075);
  e.i(828525);
  var E = e.i(896620), I = e.i(358280), P = e.i(408122), R = e.i(191788);
  e.i(185340);
  var N = e.i(976154), M = e.i(727961), T = e.i(103104), D = e.i(508806), L = e.i(84723), U = e.i(147349), z = e.i(892194), F = e.i(52307), G = e.i(387451), W = e.i(281107), X = e.i(279920), H = e.i(285256), B = e.i(306841), K = e.i(977790), q = e.i(891494), Y = e.i(882255), V = e.i(50034), Q = e.i(156518);
  let Z = (e2) => ({ count: e2.length, files: e2.slice(0, 10), remainder: Math.max(0, e2.length - 10) }), $ = (e2) => ({ created: Z(e2.filter((e3) => e3.createdByUser)), shared: Z(e2.filter((e3) => !e3.createdByUser)) }), J = (e2) => Z(e2);
  e.s(["p", 0, 50, "L", 0, 50, "a", 0, J, "S", 0, $], 577869);
  var ee = e.i(256266), ei = e.i(889180);
  let es = ({ file: e2 }) => {
    let s2 = (0, z.W)("gray.500", "gray.400");
    return (0, i.jsxs)(o.f, { spacing: "2.5", children: [(0, i.jsx)(n.f, { as: "span", color: s2, fontSize: "10px", children: (0, i.jsx)(k.f, { icon: e2.isPrivate ? w.yG : w.Ng }) }), (0, i.jsx)(ei.H, { fontSize: "sm", color: e2.isPrivate ? s2 : void 0, children: null === e2.name ? (0, i.jsx)(I.O, { id: "nr3yp4" }) : e2.name })] });
  }, er = ({ group: e2, isFloored: s2 = false }) => {
    let r2 = (0, z.W)("gray.500", "gray.400"), t2 = s2 ? `${e2.remainder}+` : `${e2.remainder}`;
    return (0, i.jsxs)(m.f, { spacing: "2", children: [e2.files.map((e3) => (0, i.jsx)(es, { file: e3 }, e3.id)), e2.remainder > 0 && (0, i.jsx)(A.f, { fontSize: "xs", color: r2, children: (0, i.jsx)(I.O, { id: "WTdWb6", values: { 0: e2.remainder, remainderLabel: t2, GAMMA_ARTIFACT_PROPER_NOUN: T.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: T.H0 } }) })] });
  }, et = ({ children: e2 }) => {
    let s2 = (0, z.W)("gray.500", "gray.400");
    return (0, i.jsx)(A.f, { fontSize: "xs", color: s2, children: e2 });
  }, en = ({ fileAccess: { files: e2, hasMoreFiles: s2 } }) => {
    let r2 = s2 ? "50+" : `${e2.length}`;
    return (0, i.jsx)(I.O, { id: "N65O2Y", values: { 0: e2.length, countLabel: r2, GAMMA_ARTIFACT_PROPER_NOUN: T.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: T.H0 } });
  }, el = ({ fileAccess: e2, onPopoverOpenChange: s2, isSurfaceHovered: r2 = false, isSelf: t2 = false }) => {
    let { files: n2, hasMoreFiles: l2 } = e2, { created: a2, shared: o2 } = $(n2), d2 = (0, ee.B)(), [c2, u2] = (0, R.useState)(false), [f2, p2] = (0, R.useState)(false), x2 = (0, z.W)("gray.50", "whiteAlpha.100"), j2 = (0, z.W)("gray.100", "whiteAlpha.200"), g2 = (0, i.jsx)(en, { fileAccess: e2 }), v2 = l2 ? (0, i.jsx)(er, { group: J(n2), isFloored: true }) : (0, i.jsxs)(m.f, { spacing: "3", children: [a2.count > 0 && (0, i.jsxs)(m.f, { spacing: "2", children: [(0, i.jsx)(et, { children: t2 ? (0, i.jsx)(I.O, { id: "T8pO3_" }) : (0, i.jsx)(I.O, { id: "59EUob" }) }), (0, i.jsx)(er, { group: a2 })] }), o2.count > 0 && (0, i.jsxs)(m.f, { spacing: "2", children: [(0, i.jsx)(et, { children: t2 ? (0, i.jsx)(I.O, { id: "-dvFEo" }) : (0, i.jsx)(I.O, { id: "qlFiI4" }) }), (0, i.jsx)(er, { group: o2 })] })] }), b2 = (0, i.jsx)(Q.E, { as: "button", size: "sm", variant: "subtle", colorScheme: "gray", borderRadius: "md", cursor: "pointer", verticalAlign: "middle", bg: x2, _hover: { bg: j2 }, onClick: d2 ? () => u2(true) : void 0, children: g2 });
    return d2 ? (0, i.jsxs)(i.Fragment, { children: [b2, (0, i.jsxs)(F.S, { placement: "bottom", isOpen: c2, onClose: () => u2(false), children: [(0, i.jsx)(H.f, {}), (0, i.jsxs)(W.f, { borderTopRadius: "2xl", maxH: "70dvh", children: [(0, i.jsx)(X.f, { children: g2 }), (0, i.jsx)(G.f, { pb: "6", children: v2 })] })] })] }) : (0, i.jsxs)(B.f, { variant: "modal", trigger: "hover", placement: "bottom-start", isLazy: true, openDelay: 120, closeDelay: 120, isOpen: f2 || r2, onOpen: () => {
      p2(true), s2?.(true);
    }, onClose: () => {
      p2(false), s2?.(false);
    }, children: [(0, i.jsx)(V.f, { children: b2 }), (0, i.jsx)(h.f, { children: (0, i.jsxs)(Y.f, { w: "320px", onMouseEnter: () => p2(true), children: [(0, i.jsx)(K.f, {}), (0, i.jsx)(q.f, { py: "3", children: v2 })] }) })] });
  };
  e.s(["m", 0, el, "B", 0, en], 140258);
  let ea = (0, R.forwardRef)(({ children: e2 }, s2) => (0, i.jsx)(n.f, { ref: s2, tabIndex: -1, minW: "10rem", "aria-live": "polite", "aria-label": P.X._({ id: "yLtkFM" }), children: e2 }));
  ea.displayName = "AccessCellBox";
  let eo = ({ workspaceId: e2, userId: s2, isRowRevealed: r2 }) => {
    let t2 = (0, z.W)("gray.500", "gray.400"), [n2, a2] = (0, R.useState)(false), [d2, c2] = (0, R.useState)(false), u2 = r2 || n2 || d2, [f2, p2] = (0, R.useState)(false), h2 = (0, R.useRef)(null), [x2, { data: m2, loading: j2, error: g2 }] = (0, M.lb)({ fetchPolicy: "cache-first" });
    (0, R.useEffect)(() => {
      u2 && x2({ variables: { workspaceId: e2, userId: s2 } });
    }, [u2, x2, e2, s2]), (0, R.useEffect)(() => {
      if (!j2) return void p2(false);
      let e3 = setTimeout(() => p2(true), 300);
      return () => clearTimeout(e3);
    }, [j2]);
    let v2 = m2?.workspaceUserResourceAccess, b2 = (0, i.jsx)(l.f, { size: "xs", variant: "link", colorScheme: "gray", fontWeight: "normal", color: t2, onFocus: (e3) => e3.stopPropagation(), onClick: () => {
      h2.current?.focus(), c2(true);
    }, children: (0, i.jsx)(I.O, { id: "CQzTAM" }) });
    return u2 || v2 ? g2 ? (0, i.jsx)(ea, { ref: h2, children: (0, i.jsx)(l.f, { size: "xs", variant: "link", colorScheme: "gray", fontWeight: "normal", color: t2, onClick: () => {
      h2.current?.focus(), x2({ variables: { workspaceId: e2, userId: s2 }, fetchPolicy: "network-only" });
    }, children: (0, i.jsx)(I.O, { id: "kkkdR0" }) }) }) : j2 || !v2 ? (0, i.jsx)(ea, { ref: h2, children: f2 || d2 ? (0, i.jsxs)(o.f, { spacing: "2", color: t2, children: [(0, i.jsx)(U.f, { size: "xs" }), (0, i.jsx)(A.f, { fontSize: "sm", children: (0, i.jsx)(I.O, { id: "1iyM8r" }) })] }) : b2 }) : 0 === v2.files.length ? (0, i.jsx)(ea, { ref: h2, children: (0, i.jsx)(A.f, { fontSize: "sm", color: t2, children: (0, i.jsx)(I.O, { id: "lsWk31" }) }) }) : (0, i.jsx)(ea, { ref: h2, children: (0, i.jsx)(el, { fileAccess: v2, onPopoverOpenChange: a2, isSurfaceHovered: r2 }) }) : (0, i.jsx)(ea, { ref: h2, children: b2 });
  }, ed = () => {
    let e2 = (0, D.A)();
    return (0, i.jsx)(ei.I, { href: D.s.SETTINGS_SHARING, heading: (0, i.jsx)(I.O, { id: "4y8XEU" }), body: (0, i.jsx)(I.O, { id: "eW950r", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: e2 } }), linkLabel: (0, i.jsx)(I.O, { id: "H7WI1m" }) });
  };
  var ec = e.i(335799), eu = e.i(775493), ef = e.i(704077), ep = e.i(112010), eh = e.i(588183), ex = e.i(75495), em = e.i(575329), ej = e.i(751827), eg = e.i(957481);
  e.i(615835);
  var ev = e.i(25747), eb = e.i(511860);
  let eA = (e2, { readField: i2 }, s2) => {
    let r2 = e2?.edges ?? [], t2 = r2.filter((e3) => !s2(i2("node", e3)));
    if (!e2 || t2.length === r2.length) return e2;
    let n2 = r2[r2.length - 1] !== t2.at(-1) ? { ...e2.pageInfo, endCursor: t2.length ? i2("cursor", t2[t2.length - 1]) ?? null : null } : e2.pageInfo;
    return { ...e2, edges: t2, pageInfo: n2 };
  }, ey = (e2, i2, s2) => {
    let r2 = new Set(s2);
    e2.modify({ fields: { workspaceGuests: (e3, s3) => s3.storeFieldName.includes(`"workspaceId":"${i2}"`) ? eA(e3, s3, (e4) => {
      let i3 = s3.readField("id", s3.readField("user", e4));
      return !!i3 && r2.has(i3);
    }) : e3 } });
  };
  e.s(["u", 0, ey, "l", 0, (e2, i2, s2, { role: r2 } = {}) => {
    e2.modify({ fields: { workspaceMembers: (e3, t2) => t2.storeFieldName.includes(`"id":"${i2}"`) && (!r2 || t2.storeFieldName.includes(`"role":"${r2}"`)) ? eA(e3, t2, (e4) => t2.readField("id", e4) === s2) : e3 } });
  }], 354867);
  let eC = ({ isOpen: e2, onClose: t2, workspaceId: a2, guest: d2 }) => {
    let { user: c2 } = (0, ev.G)(), [u2, f2] = (0, R.useState)(false), { revokeGuestAccess: p2, loading: h2 } = (({ onDone: e3, onReauthenticationRequired: i2 }) => {
      let s2 = (0, O.f)(), [r2, { loading: t3 }] = (0, M.RN)({ update: (e4, i3, { variables: s3 }) => {
        s3 && ey(e4, s3.workspaceId, s3.userIds);
      }, onCompleted: () => {
        s2({ description: P.X._({ id: "LIQBaq" }), status: "success", position: "top", duration: 5e3 }), e3();
      }, onError: (e4) => {
        (0, eg.P)(e4).includes("reauthentication_required") ? i2() : s2({ description: P.X._({ id: "FWVPNf" }), status: "error", position: "top", duration: 5e3 });
      } });
      return { revokeGuestAccess: r2, loading: t3 };
    })({ onDone: t2, onReauthenticationRequired: () => f2(true) });
    if (!e2 || !d2) return null;
    let x2 = d2.user.displayName || d2.user.email;
    return (0, i.jsxs)(eu.n, { returnFocusOnClose: false, onClose: t2, isOpen: true, isCentered: true, size: "lg", children: [(0, i.jsx)(ej.f, {}), (0, i.jsxs)(eh.f, { children: [(0, i.jsx)(em.f, { children: (0, i.jsxs)(o.f, { spacing: 3, children: [(0, i.jsx)(r.E, { name: x2, src: d2.user.profileImageUrl, size: "sm" }), (0, i.jsx)(n.f, { children: (0, i.jsx)(I.O, { id: "eSWGYG", values: { nameOrEmail: x2 } }) })] }) }), (0, i.jsx)(ep.f, {}), (0, i.jsx)(ef.f, { children: (0, i.jsx)(s.f, { status: "warning", children: (0, i.jsx)(A.f, { fontSize: "sm", children: (0, i.jsx)(I.O, { id: "SLWAYM", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: T.H0 } }) }) }) }), (0, i.jsx)(ex.f, { children: (0, i.jsxs)(ec.f, { variant: "ghost", children: [(0, i.jsx)(l.f, { onClick: t2, colorScheme: "gray", children: (0, i.jsx)(I.O, { id: "82GHi1" }) }), (0, i.jsx)(l.f, { variant: "hazardous", isLoading: h2, onClick: () => {
      p2({ variables: { workspaceId: a2, userIds: [d2.user.id] } }).catch(() => {
      });
    }, children: (0, i.jsx)(I.O, { id: "yod4le" }) })] }) })] }), (0, i.jsx)(eb.f, { isOpen: u2, onClose: () => f2(false), userEmail: c2?.email || "", workspaceId: a2 })] });
  };
  e.s(["$", 0, 50, "k", 0, ({ workspaceId: e2, canManageWorkspace: U2, onInviteGuest: z2 }) => {
    let F2 = (0, O.f)(), [G2, W2] = (0, R.useState)(N.p1.Asc), [X2, H2] = (0, R.useState)(null), [B2, K2] = (0, R.useState)(null), q2 = (0, L.C)(K2, 100), [Y2, V2] = (0, R.useState)(null), Q2 = (0, D.A)(), [Z2, $2] = (0, R.useState)(false), { data: J2, loading: ee2, error: es2, fetchMore: er2 } = (0, M.Mq)({ variables: { workspaceId: e2, sortBy: { field: N.GN.DisplayName, direction: G2 }, first: 50 }, onError: () => {
      F2({ description: P.X._({ id: "NeIbES" }), status: "error", position: "top", duration: 5e3 });
    } }), et2 = (0, R.useMemo)(() => (J2?.workspaceGuests.edges ?? []).map((e3) => e3.node), [J2]), en2 = J2?.workspaceGuests.pageInfo, el2 = !ee2 && en2?.hasNextPage, { data: ea2 } = (0, M.wT)({ variables: { id: e2 } }), ec2 = ea2?.workspace?.workspaceSettings, eu2 = !!ec2 && ec2.workspaceGuestInvites !== N._2.AdminsOnly, ef2 = (0, R.useMemo)(() => new Map((ea2?.workspace?.invitations ?? []).map((e3) => [e3.email.toLowerCase(), e3.id])), [ea2]), [ep2] = (0, M.Vd)(), eh2 = !ee2 && !es2 && 0 === et2.length && !en2?.hasNextPage;
    return (0, i.jsxs)(m.f, { spacing: "6", children: [(0, i.jsx)(A.f, { children: (0, i.jsx)(I.O, { id: "gFASzZ", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: T.H0 } }) }), eu2 && (0, i.jsx)(ed, {}), eh2 && (0, i.jsx)(s.f, { status: "info", colorScheme: "gray", children: (0, i.jsx)(A.f, { fontSize: "sm", children: (0, i.jsx)(I.O, { id: "Q36x37", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: T.H0 } }) }) }), !eh2 && (0, i.jsx)(g.f, { children: (0, i.jsxs)(j.s, { variant: "simple", colorScheme: "blackAlpha", size: "sm", whiteSpace: "normal", width: "100%", sx: { tableLayout: "fixed" }, children: [(0, i.jsx)(C.f, { children: (0, i.jsxs)(_.f, { children: [(0, i.jsx)(y.f, { width: "45%", children: (0, i.jsx)(l.f, { ms: -3, size: "sm", variant: "ghost", "aria-label": P.X._({ id: "d6E9lS" }), onClick: () => {
      W2((e3) => e3 === N.p1.Asc ? N.p1.Desc : N.p1.Asc);
    }, rightIcon: (0, i.jsx)(k.f, { icon: ee2 ? S.t0 : G2 === N.p1.Asc ? S.wn : S.a_ }), children: (0, i.jsx)(I.O, { id: "Nt5mi8" }) }) }), (0, i.jsx)(y.f, { width: "45%", children: (0, i.jsx)(I.O, { id: "hunj_H" }) }), (0, i.jsx)(y.f, { width: "10%" })] }) }), (0, i.jsxs)(v.f, { children: [ee2 && (0, i.jsx)(_.f, { p: 0, children: (0, i.jsx)(b.f, { colSpan: 3, p: 0, children: (0, i.jsxs)(m.f, { spacing: 2, children: [(0, i.jsx)(x.f, { h: 12 }), (0, i.jsx)(x.f, { h: 12 }), (0, i.jsx)(x.f, { h: 12 })] }) }) }), !ee2 && et2.map((s2) => {
      let l2 = s2.user.email?.toLowerCase(), a2 = l2 ? ef2.get(l2) : void 0, x2 = !!a2;
      return (0, i.jsxs)(_.f, { onMouseEnter: () => q2(s2.id), onMouseLeave: () => {
        q2.cancel(), K2((e3) => e3 === s2.id ? null : e3);
      }, onFocus: () => K2(s2.id), children: [(0, i.jsx)(b.f, { children: (0, i.jsxs)(o.f, { children: [(0, i.jsx)(r.E, { size: "sm", name: s2.user.displayName || s2.user.email, src: s2.user.profileImageUrl }), (0, i.jsxs)(m.f, { spacing: "1", minW: 0, children: [(0, i.jsxs)(o.f, { spacing: "2", children: [(0, i.jsx)(ei.H, { children: s2.user.displayName || s2.user.email }), x2 && (0, i.jsx)(E.f, { placement: "top", label: (0, i.jsx)(I.O, { id: "vdubR_" }), children: (0, i.jsx)(t.f, { colorScheme: "gray", variant: "subtle", flexShrink: 0, children: (0, i.jsx)(I.O, { id: "-AP-GW" }) }) })] }), (0, i.jsx)(ei.H, { fontSize: "xs", children: s2.user.email })] })] }) }), (0, i.jsx)(b.f, { children: (0, i.jsx)(eo, { workspaceId: e2, userId: s2.user.id, isRowRevealed: B2 === s2.id && Y2 !== s2.id }) }), (0, i.jsx)(b.f, { children: (0, i.jsx)(o.f, { spacing: "2", justify: "flex-end", children: (0, i.jsxs)(c.k, { isLazy: true, onOpen: () => V2(s2.id), onClose: () => V2((e3) => e3 === s2.id ? null : e3), children: [(0, i.jsx)(u.f, { as: d.f, variant: "ghost", size: "sm", "aria-label": P.X._({ id: "ceg93k" }), icon: (0, i.jsx)(k.f, { icon: w.vm }) }), (0, i.jsx)(h.f, { children: (0, i.jsxs)(p.f, { children: [(0, i.jsx)(E.f, { placement: "left", label: (0, i.jsx)(I.O, { id: "EHoU5-", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: Q2 } }), isDisabled: U2, children: (0, i.jsx)(n.f, { children: (0, i.jsx)(f.f, { icon: (0, i.jsx)(k.f, { icon: w.b, fixedWidth: true }), isDisabled: !U2 || !s2.user.email, onClick: () => {
        a2 ? ep2({ variables: { workspaceId: e2, ids: [a2] } }).then(() => {
          F2({ title: P.X._({ id: "AilXbM" }), status: "success", duration: 3e3, isClosable: true, position: "top" });
        }).catch((e3) => {
          console.error(e3);
          let i2 = e3.message;
          F2({ title: P.X._({ id: "XcU-qU", values: { errorMessage: i2 } }), status: "error", isClosable: true, position: "top" });
        }) : s2.user.email && z2(s2.user.email);
      }, children: x2 ? (0, i.jsx)(I.O, { id: "vxKGnI" }) : (0, i.jsx)(I.O, { id: "sQZ9Xi" }) }) }) }), (0, i.jsx)(E.f, { placement: "left", label: (0, i.jsx)(I.O, { id: "ccE6Gw", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: Q2 } }), isDisabled: U2, children: (0, i.jsx)(n.f, { children: (0, i.jsx)(f.f, { icon: (0, i.jsx)(k.f, { icon: w.e, fixedWidth: true }), color: "red.500", isDisabled: !U2, onClick: () => {
        H2(s2);
      }, children: (0, i.jsx)(I.O, { id: "yod4le" }) }) }) })] }) })] }) }) })] }, s2.id);
    })] })] }) }), el2 && (0, i.jsx)(a.f, { justify: "center", children: (0, i.jsx)(l.f, { isLoading: Z2, size: "sm", onClick: () => {
      $2(true), er2({ variables: { after: en2?.endCursor } }).finally(() => {
        $2(false);
      });
    }, children: (0, i.jsx)(I.O, { id: "94nhdt" }) }) }), (0, i.jsx)(eC, { isOpen: null !== X2, workspaceId: e2, guest: X2, onClose: () => H2(null) })] });
  }], 647137);
}, 354641, 527814, 282729, 511860, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(40317), r = e.i(404529), t = e.i(531768), n = e.i(131669), l = e.i(428683), a = e.i(676828), o = e.i(555145), d = e.i(775493), c = e.i(704077), u = e.i(112010), f = e.i(588183), p = e.i(75495), h = e.i(575329), x = e.i(751827), m = e.i(865786), j = e.i(878726), g = e.i(260241), v = e.i(480801), b = e.i(595995), A = e.i(887527), y = e.i(620020), C = e.i(524473), _ = e.i(541075), O = e.i(358280), w = e.i(191788);
  e.i(185340);
  var S = e.i(727961);
  e.i(832019);
  var k = e.i(736386), E = e.i(266221);
  e.i(615835);
  var I = e.i(25747), P = e.i(905377), R = e.i(576897), N = e.i(533879), M = e.i(969641), T = e.i(613616), D = e.i(965837), L = e.i(774314), U = e.i(918228), z = e.i(654656), F = e.i(892939);
  e.i(828525);
  var G = e.i(896620), W = e.i(408122), X = e.i(490091), H = e.i(437994), B = e.i(976154), K = e.i(957481);
  e.i(144786);
  var q = e.i(849187), Y = e.i(103104), V = e.i(876247), Q = e.i(464492), Z = e.i(682567), $ = e.i(946840);
  e.i(734710);
  var J = e.i(78387), ee = e.i(468738), ei = e.i(778396), es = e.i(932069), er = e.i(640806), et = e.i(960844), en = e.i(180939);
  e.i(615808);
  var el = e.i(869557);
  e.s([], 527814);
  let ea = (e2) => {
    let { subscription: i2 } = (0, k.l)(), s2 = (0, el.f)(), r2 = (0, en.f)("no_seat_limit", s2), t2 = (0, P.h)(s2), n2 = (0, P.w)(i2), l2 = n2 - t2, a2 = r2 ? 0 : Math.max(0, e2 - l2);
    return { availableSeats: l2, seatsToAddForInvites: a2, newSeatCount: n2 + a2, hasNoSeatLimit: r2 };
  }, eo = ({ selectedEmails: e2, inputValue: s2, setInputValue: r2, onRemoveClick: t2, addToSelectedItems: n2, showSeatOverflow: a2 = true, validEmailCount: o2, getEmailBlockingReason: d2, role: c2, onRoleChange: u2, isRoleDisabled: f2 = false }) => {
    let p2 = (0, w.useRef)(void 0), h2 = (0, w.useRef)(null), { subscription: x2 } = (0, k.l)(), { isSalesAssisted: m2 } = (0, E.U)(), { availableSeats: j2, seatsToAddForInvites: g2, newSeatCount: v2, hasNoSeatLimit: b2 } = ea(o2), y2 = !b2 && null != x2 && (a2 && g2 > 0 || 0 === j2);
    return (0, i.jsxs)(z.f, { alignItems: "start", w: "100%", children: [(0, i.jsx)(A.f, { fontWeight: "700", children: "Email" }), (0, i.jsx)(l.f, { w: "100%", fontSize: "sm", children: (0, i.jsx)(T.f, { direction: "row", w: "100%", alignItems: "flex-start", children: (0, i.jsxs)(D.H, { w: "100%", justifyContent: "center", flex: 1, sx: { ".chakra-wrap": { pe: 28 } }, children: [(0, i.jsx)(F.E, { ref: p2, values: e2, maxSelections: 100, maxSuggestions: 20, creatable: true, multiple: true, freeSolo: true, suggestWhenEmpty: false, openOnFocus: true, filter: (i2, s3) => !e2.find((e3) => e3.email === s3), onSelectOption: ({ item: e3 }) => {
      n2([{ email: e3.value }]), r2("");
    }, onTagRemoved: (e3) => {
      t2(e3);
    }, children: (0, i.jsx)(F.F, { ref: h2, "data-testid": "autocomplete-collaborators-input", cursor: void 0, w: "100%", justifyContent: "start", maxH: "30vh", overflowY: "auto", fontSize: "sm", placeholder: W.X._({ id: "v80G81" }), transition: "width 1s ease-in-out", value: s2, onKeyDown: (i2) => {
      let { key: r3 } = i2;
      if ("Enter" === r3 && 0 === s2.length) return void i2.preventDefault();
      if ("Backspace" === r3 && 0 === s2.length && e2.length > 0) {
        let i3 = e2.slice(-1).pop();
        i3 && p2.current?.removeItem(i3.email);
      }
    }, onPaste: (e3) => {
      e3.preventDefault(), e3.stopPropagation();
      let i2 = e3.clipboardData.getData("Text");
      n2([...(0, es.f)(i2).map((e4) => ({ email: e4 }))]), r2("");
    }, onChange: ({ target: e3 }) => {
      let { value: i2 } = e3;
      r2(i2);
    }, children: e2.map((e3) => (0, i.jsx)(ei.b, { selectedCollaborator: e3, handleRemoveClick: () => {
      t2(e3.email);
    }, blockingReason: d2(e3.email) }, e3.email)) }) }), (0, i.jsx)(L.w, { w: "auto", h: "auto", top: 0.5, insetEnd: 0.5, children: (0, i.jsx)(et.f, { role: c2, onChange: u2, isDisabled: f2 }) })] }) }) }), y2 && m2 && (0, i.jsxs)(z.f, { w: "100%", spacing: 2, alignItems: "start", children: [(0, i.jsx)(A.f, { fontSize: "sm", fontWeight: "bold", children: (0, i.jsx)(O.O, { id: "cvG91k", values: { availableSeats: j2 } }) }), (0, i.jsx)(A.f, { fontSize: "sm", children: g2 > 0 ? (0, i.jsx)(O.O, { id: "GhNimY", values: { GAMMA_PROPER_NOUN: Y.Wk } }) : (0, i.jsx)(O.O, { id: "1uwqNZ", values: { GAMMA_PROPER_NOUN: Y.Wk } }) })] }), y2 && false === m2 && (0, i.jsxs)(z.f, { w: "100%", spacing: 2, alignItems: "start", children: [(0, i.jsxs)(z.f, { alignItems: "start", children: [(0, i.jsx)(A.f, { fontSize: "sm", fontWeight: "bold", children: (0, i.jsx)(O.O, { id: "cvG91k", values: { availableSeats: j2 } }) }), (0, i.jsx)(A.f, { fontSize: "sm", children: 0 === g2 ? (0, i.jsx)(O.O, { id: "W8YvjO" }) : (0, i.jsx)(O.O, { id: "Gc_ONR", values: { seatsToAddForInvites: g2 } }) })] }), (0, i.jsx)(er.f, { subscription: x2, newSeatCount: v2 })] })] });
  }, ed = ({ workspace: e2, onInviteComplete: s2, initialInvites: r2, modalSource: t2 = "invite_members_modal" }) => {
    let n2 = (0, y.f)(), l2 = (0, ee.T)(), a2 = (0, q.S)("pendingSubscriptionUpgrades"), o2 = (0, w.useRef)(null), [d2, c2] = (0, w.useState)(null), [u2, f2] = (0, w.useState)(false), { attemptSeatUpdate: p2, loading: h2 } = (0, Z.f)(), [x2, { loading: m2 }] = (0, S.WI)(), [j2] = (0, S.px)({ fetchPolicy: "network-only" }), [g2, { loading: v2 }] = (0, S.JD)(), { subscription: b2 } = (0, k.l)(), [A2, C2] = (0, w.useState)(r2 ?? []), [_2, I2] = (0, w.useState)(""), [R2, M2] = (0, w.useState)(B.sk.Member), [T2, D2] = (0, w.useState)(false), L2 = (0, w.useMemo)(() => {
      let i2 = (0, P.C)(e2), s3 = (0, P.W)(e2);
      return (e3) => (0, P.O)(e3, i2, s3);
    }, [e2]), U2 = (0, w.useMemo)(() => A2.concat({ email: _2.trim() }).filter((e3) => (0, X.validate)(e3.email || "") && !L2(e3.email)), [_2, A2, L2]), z2 = U2.length, { newSeatCount: F2, seatsToAddForInvites: G2 } = ea(z2), { blockSubscriptionUpdates: W2, blockPayments: Y2 } = (0, E.U)(), V2 = G2 > 0, $2 = (Y2 || W2) && V2;
    (0, w.useEffect)(() => () => o2.current?.abort(), []);
    let ei2 = (0, w.useCallback)((e3) => {
      C2(A2.filter((i2) => i2.email !== e3));
    }, [A2]), es2 = (0, w.useCallback)((e3) => {
      C2((0, H.default)([...A2, ...e3], "email"));
    }, [A2]), er2 = (0, w.useCallback)(() => {
      C2(r2 ?? []), I2(""), M2(B.sk.Member);
    }, [r2]), et2 = (0, w.useCallback)(() => {
      o2.current?.abort(), c2(null), f2(false);
    }, []), en2 = (0, w.useCallback)(() => {
      er2(), et2();
    }, [er2, et2]), el2 = (0, w.useCallback)((e3) => {
      if (e3 instanceof N.o && (0, K.P)(e3).includes("reauthentication_required")) return void D2(true);
      let s3 = ((e4) => {
        if (!(e4 instanceof N.o)) return null;
        let i2 = e4.graphQLErrors.find((e5) => e5.extensions?.code === "forbidden_invite_domain");
        if (!i2) return null;
        let s4 = i2.extensions?.forbiddenEmails;
        return Array.isArray(s4) ? s4.join(", ") : "";
      })(e3);
      if (s3) return void n2({ title: (0, i.jsx)(O.O, { id: "v0M1x3" }), description: (0, i.jsx)(O.O, { id: "Nb19Z3", values: { forbiddenEmails: s3 } }), status: "error", duration: 9e3, isClosable: true });
      let r3 = (0, Q.O)({ error: e3 });
      n2({ title: (0, i.jsx)(O.O, { id: "v0M1x3" }), ..."unknown" !== r3 ? { description: (0, i.jsx)(Q.j, { errorCode: r3 }) } : {}, status: "error", duration: 5e3, isClosable: true });
    }, [n2]), eo2 = (0, w.useCallback)(async () => {
      if (0 === U2.length) return;
      if ($2) throw Error("Cannot invite members because payment is blocked");
      let r3 = U2.length, d3 = U2.map((e3) => ({ email: e3.email, role: R2 }));
      if (R2 === B.sk.Admin) {
        let { data: i2, error: s3 } = await j2({ variables: { workspaceId: e2.id } });
        if (s3) return void el2(s3);
        if (!i2?.workspaceTrustedDevice) return void D2(true);
      }
      try {
        if (b2 && G2 > 0) if (a2) {
          c2(null), f2(false), o2.current?.abort(), o2.current = new AbortController();
          let s3 = await p2({ workspace: e2, subscription: b2, newSeatCount: F2, signal: o2.current.signal, eventProperties: { modal_source: t2 } });
          if ("aborted" === s3.kind) return;
          if (f2(true), "error" === s3.kind) return void c2(s3.errorCode);
          if ("success" !== s3.kind) return;
          try {
            await x2({ variables: { workspaceId: e2.id, invitees: d3 }, refetchQueries: ["GetWorkspace", "GetWorkspaceSubscription"] });
          } catch (e3) {
            el2(e3);
            return;
          }
          n2({ title: (0, i.jsx)(O.O, { id: "GkCsor", values: { seatsToAddForInvites: G2, inviteCount: r3 } }), status: "success", position: "top", isClosable: true, duration: 9e3 });
        } else await g2({ variables: { workspaceId: e2.id, newSeatCount: F2, invitees: d3 }, refetchQueries: ["GetWorkspace", "GetWorkspaceSubscription"], update: (e3) => {
          e3.evict({ fieldName: "previewSubscriptionUpdate" }), e3.gc();
        } }), n2({ title: (0, i.jsx)(O.O, { id: "GkCsor", values: { seatsToAddForInvites: G2, inviteCount: r3 } }), status: "success", position: "top", isClosable: true, duration: 9e3 });
        else await x2({ variables: { workspaceId: e2.id, invitees: d3 }, refetchQueries: ["GetWorkspace", "GetWorkspaceSubscription"] }), n2({ title: (0, i.jsx)(O.O, { id: "-nf3YO", values: { inviteCount: r3 } }), status: "success", position: "top", isClosable: true, duration: 9e3 });
        l2?.track(J.o.WORKSPACE_USER_INVITED, { workspace_id: e2.id, source: "workspace-settings-page", number_of_invites_sent: r3, permissions: R2, seats_added: G2 }), en2(), s2?.();
      } catch (e3) {
        el2(e3);
      }
    }, [U2, G2, l2, e2, b2, en2, s2, g2, F2, n2, x2, $2, a2, p2, t2, el2, R2]);
    return { addToSelectedItems: es2, currentValidItems: U2, handleInvite: eo2, getEmailBlockingReason: (0, w.useCallback)((e3) => L2(e3) ? (0, i.jsx)(O.O, { id: "GQBlwJ" }) : null, [L2]), inputValue: _2, loading: m2 || v2 || h2, onRemoveClick: ei2, resetPanelState: en2, selectedEmails: A2, setInputValue: I2, validEmailCount: z2, showPaymentBlockedAlert: $2, seatUpdateErrorCode: d2, seatUpdateComplete: u2, role: R2, setRole: M2, reauthenticationOpen: T2, closeReauthentication: () => D2(false) };
  }, ec = ({ onConfirm: e2, onCancel: s2, validMemberCount: r2, loading: t2, showPaymentBlockedAlert: n2, seatUpdateErrorCode: l2 = null, seatUpdateComplete: a2 = false, role: d2 = B.sk.Member }) => {
    let { subscription: c2 } = (0, k.l)(), u2 = (0, q.S)("pendingSubscriptionUpgrades");
    return (0, i.jsxs)(U.f, { direction: "column", w: "100%", children: [null != c2 && (0, i.jsx)(Q.e, { lastUpdateAttempt: c2.lastUpdateAttempt ?? null, errorCode: l2, updateType: "seat_change_and_invite", didUserJustTriggerUpdate: u2 && a2 }), n2 && (0, i.jsx)(V.f, { updateYourBillingInformationReason: (0, i.jsx)(O.O, { id: "I-sSZK" }) }), d2 === B.sk.Admin && (0, i.jsx)(G.f, { label: W.X._({ id: "vKGefL" }), placement: "top", children: (0, i.jsxs)(o.f, { spacing: 2, color: "orange.500", fontSize: "sm", w: "fit-content", "data-testid": "admin-invite-warning", children: [(0, i.jsx)(_.f, { icon: C.AF }), (0, i.jsx)(A.f, { children: (0, i.jsx)(O.O, { id: "BRNUsM" }) })] }) }), (0, i.jsx)(M.f, { size: "sm", variant: "solid", onClick: e2, isLoading: t2, isDisabled: 0 === r2 || n2 || (0, $.O)(c2), children: d2 === B.sk.Admin ? (0, i.jsx)(O.O, { id: "49T7xd", values: { validMemberCount: r2 } }) : (0, i.jsx)(O.O, { id: "ES7anR", values: { validMemberCount: r2 } }) }), (0, i.jsx)(M.f, { variant: "ghost", size: "sm", onClick: s2, children: (0, i.jsx)(O.O, { id: "_ZNLUO" }) })] });
  };
  e.s(["Q", 0, ec, "t", 0, eo, "r", 0, ed], 282729);
  var eu = e.i(865639);
  let ef = ({ inviteUrl: e2 }) => {
    let { blockSubscriptionUpdates: s2 } = (0, E.U)();
    return (0, i.jsxs)(z.f, { spacing: 1, align: "stretch", children: [(0, i.jsx)(A.f, { fontSize: "sm", children: (0, i.jsx)(O.O, { id: "dk9gmV" }) }), e2 && (0, i.jsx)(eu.f, { value: s2 ? void 0 : e2, isReadOnly: true, pointerEvents: "none", userSelect: "none", size: "md", color: "gray.600", fontSize: "sm" })] });
  }, ep = ({ inviteUrl: e2, onCopyLink: s2, onCancel: r2 }) => {
    let { blockSubscriptionUpdates: t2 } = (0, E.U)();
    return (0, i.jsxs)(U.f, { direction: "column", w: "100%", children: [t2 && (0, i.jsx)(V.f, { updateYourBillingInformationReason: (0, i.jsx)(O.O, { id: "p7mzJ_" }) }), (0, i.jsx)(M.f, { variant: "solid", onClick: () => {
      if (t2) throw Error("Cannot copy link because payment is blocked");
      s2(), r2();
    }, isDisabled: t2 || !e2, children: (0, i.jsx)(O.O, { id: "2Xw7id" }) }), (0, i.jsx)(M.f, { variant: "ghost", size: "sm", onClick: r2, children: (0, i.jsx)(O.O, { id: "_ZNLUO" }) })] });
  }, eh = ({ isOpen: e2, onClose: s2 }) => (0, i.jsxs)(d.n, { isOpen: e2, onClose: s2, size: "md", isCentered: true, children: [(0, i.jsx)(x.f, {}), (0, i.jsxs)(f.f, { children: [(0, i.jsx)(h.f, { children: (0, i.jsx)(O.O, { id: "ijjtUw" }) }), (0, i.jsx)(u.f, {}), (0, i.jsx)(c.f, { children: (0, i.jsx)(O.O, { id: "JSIOPG" }) }), (0, i.jsx)(p.f, { children: (0, i.jsx)(M.f, { variant: "solid", onClick: s2, children: (0, i.jsx)(O.O, { id: "76gPWk" }) }) })] })] });
  var ex = e.i(335799), em = e.i(427001), ej = e.i(382167), eg = e.i(575084), ev = e.i(367792);
  let eb = ({ isOpen: e2, onClose: s2, userEmail: r2, workspaceId: t2 }) => {
    let [n2, a2] = (0, w.useState)("initial"), [m2, j2] = (0, w.useState)(false), [g2, v2] = (0, w.useState)({}), b2 = (0, w.useCallback)(async () => {
      j2(true);
      try {
        let e3 = await fetch(`${ev.S.API_HOST}/reauthenticate`, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify({ context: { sensitive_action: "update_member_role", workspaceId: t2 } }) }), i2 = await e3.json();
        if ("ALLOW" === i2.outcome) return void s2();
        "CHALLENGE" === i2.outcome && (a2("sent"), v2({ provider: i2.nextChallenge?.emailProvider ?? void 0, link: i2.nextChallenge?.emailLink ?? void 0 })), i2.outcome;
      } catch {
      } finally {
        j2(false);
      }
    }, [t2, s2]), y2 = (0, w.useCallback)(() => {
      a2("initial"), v2({}), s2();
    }, [s2]);
    return e2 ? (0, i.jsxs)(d.n, { returnFocusOnClose: false, onClose: y2, isOpen: true, isCentered: true, size: "lg", children: [(0, i.jsx)(x.f, {}), (0, i.jsxs)(f.f, { rounded: "3xl", children: [(0, i.jsx)(h.f, { children: (0, i.jsx)(O.O, { id: "rhDYf3" }) }), (0, i.jsx)(u.f, {}), (0, i.jsx)(c.f, { children: (0, i.jsx)(z.f, { spacing: 3, align: "start", children: "initial" === n2 ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(o.f, { align: "start", spacing: 3, children: [(0, i.jsx)(em.f, { as: _.f, icon: eg.m_, boxSize: 5, color: "blue.500", mt: 1 }), (0, i.jsx)(A.f, { children: (0, i.jsx)(O.O, { id: "KKl0Kz", values: { userEmail: r2 }, components: { 0: (0, i.jsx)("strong", {}) } }) })] }), (0, i.jsx)(A.f, { color: "gray.500", fontSize: "sm", children: (0, i.jsx)(O.O, { id: "dbDDYS" }) })] }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(o.f, { align: "start", spacing: 3, children: [(0, i.jsx)(em.f, { as: _.f, icon: eg.J9, boxSize: 5, color: "blue.500", mt: 1 }), (0, i.jsx)(A.f, { children: (0, i.jsx)(O.O, { id: "BgBB3k", components: { 0: (0, i.jsx)("strong", {}) } }) })] }), (0, i.jsx)(l.f, { pt: 4, children: g2.provider && g2.link && (0, i.jsx)(eA, { provider: g2.provider, link: g2.link }) })] }) }) }), (0, i.jsx)(p.f, { children: (0, i.jsxs)(ex.f, { children: [(0, i.jsx)(M.f, { onClick: y2, variant: "initial" === n2 ? "ghost" : "solid", colorScheme: "gray", children: (0, i.jsx)(O.O, { id: "lZKtpj" }) }), "initial" === n2 && (0, i.jsx)(M.f, { onClick: b2, isLoading: m2, variant: "solid", children: (0, i.jsx)(O.O, { id: "KDiIfG" }) })] }) })] })] }) : null;
  }, eA = ({ provider: e2, link: s2 }) => (0, i.jsx)(ej.f, { href: s2, isExternal: true, color: "blue.500", fontWeight: "semibold", children: (0, i.jsx)(O.O, { id: "C2Dy5n", values: { provider: e2 } }) });
  e.s(["f", 0, eb], 511860);
  let ey = ({ isOpen: e2, onClose: E2, workspace: N2, canManageWorkspace: M2, initialInvites: T2 }) => {
    let [D2, L2] = (0, w.useState)(0), { data: U2 } = (0, S.Oy)({ variables: { id: N2?.id ?? "" }, skip: !M2 || !N2?.id }), z2 = U2?.workspaceInviteCode, { product: F2 } = (0, k.l)(), { user: G2 } = (0, I.G)(), W2 = (0, y.f)(), X2 = null !== F2, H2 = N2?.name, B2 = (0, P.C)(N2), { addToSelectedItems: K2, handleInvite: q2, getEmailBlockingReason: Y2, inputValue: V2, loading: Q2, setInputValue: Z2, onRemoveClick: $2, resetPanelState: J2, selectedEmails: ee2, validEmailCount: ei2, showPaymentBlockedAlert: es2, seatUpdateErrorCode: er2, seatUpdateComplete: et2, role: en2, setRole: el2, reauthenticationOpen: ea2, closeReauthentication: eu2 } = ed({ workspace: N2, initialInvites: T2, onInviteComplete: () => {
      eh2(), E2();
    } }), eh2 = (0, w.useCallback)(() => {
      J2(), L2(0);
    }, [J2]), ex2 = N2 && z2 ? (0, R.w)(N2.id, z2) : void 0, em2 = (0, w.useCallback)(() => {
      ex2 && M2 && (navigator.clipboard.writeText(ex2), W2({ title: (0, i.jsx)(O.O, { id: "f2ugcz" }), status: "success", duration: 5e3, isClosable: true, position: "top" }));
    }, [ex2, M2, W2]), ej2 = (0, w.useCallback)(() => {
      eh2(), E2();
    }, [E2, eh2]);
    return (0, w.useEffect)(() => {
      e2 || eh2();
    }, [e2, eh2]), (0, i.jsxs)(d.n, { isOpen: e2, onClose: E2, size: "xl", isCentered: true, trapFocus: false, returnFocusOnClose: false, children: [(0, i.jsx)(x.f, {}), (0, i.jsxs)(f.f, { rounded: "3xl", children: [(0, i.jsx)(h.f, { children: (0, i.jsx)(a.f, { size: "md", mt: 2, mb: 0, children: (0, i.jsx)(O.O, { id: "Ts_jrC", values: { workspaceName: H2 } }) }) }), (0, i.jsx)(u.f, { top: 3 }), (0, i.jsxs)(c.f, { children: [B2 && (0, i.jsxs)(s.f, { status: "info", mb: 4, borderRadius: "lg", children: [(0, i.jsx)(t.f, { alignSelf: "center" }), (0, i.jsxs)(l.f, { children: [(0, i.jsx)(n.f, { fontSize: "sm", children: (0, i.jsx)(O.O, { id: "ZAFWhz" }) }), (0, i.jsx)(r.f, { fontSize: "sm", children: (0, i.jsx)(O.O, { id: "OE9ukl" }) })] })] }), !X2 && (0, i.jsxs)(b.i, { variant: "soft-rounded", index: D2, onChange: L2, size: "sm", children: [(0, i.jsxs)(j.f, { children: [(0, i.jsx)(m.f, { flex: 1, children: (0, i.jsxs)(o.f, { spacing: 2, children: [(0, i.jsx)(_.f, { icon: C._, size: "sm" }), (0, i.jsx)(A.f, { children: (0, i.jsx)(O.O, { id: "c0oaI8" }) })] }) }), (0, i.jsx)(m.f, { flex: 1, children: (0, i.jsxs)(o.f, { spacing: 2, children: [(0, i.jsx)(_.f, { icon: C.t7, size: "sm" }), (0, i.jsx)(A.f, { children: (0, i.jsx)(O.O, { id: "Dg5KBB" }) })] }) })] }), (0, i.jsxs)(v.f, { children: [(0, i.jsx)(g.f, { px: 0, children: (0, i.jsx)(eo, { selectedEmails: ee2, inputValue: V2, setInputValue: Z2, onRemoveClick: $2, addToSelectedItems: K2, validEmailCount: ei2, getEmailBlockingReason: Y2, role: en2, onRoleChange: el2, isRoleDisabled: Q2 }) }), (0, i.jsx)(g.f, { px: 0, children: (0, i.jsx)(ef, { inviteUrl: ex2 }) })] })] }), X2 && (0, i.jsx)(eo, { selectedEmails: ee2, inputValue: V2, setInputValue: Z2, onRemoveClick: $2, addToSelectedItems: K2, validEmailCount: ei2, getEmailBlockingReason: Y2, role: en2, onRoleChange: el2, isRoleDisabled: Q2 })] }), (0, i.jsxs)(p.f, { pt: 2, children: [0 === D2 && (0, i.jsx)(ec, { onConfirm: q2, onCancel: ej2, validMemberCount: ei2, role: en2, loading: Q2, showPaymentBlockedAlert: es2, seatUpdateErrorCode: er2, seatUpdateComplete: et2 }), 1 === D2 && (0, i.jsx)(ep, { inviteUrl: ex2, onCopyLink: em2, onCancel: ej2 })] })] }), (0, i.jsx)(eb, { isOpen: ea2, onClose: eu2, userEmail: G2?.email || "", workspaceId: N2.id })] });
  };
  e.s(["f", 0, (e2) => {
    let { subscription: s2 } = (0, k.l)();
    return e2.canManageWorkspace && void 0 !== s2 ? (0, E.H)(s2) ? (0, i.jsx)(eh, { isOpen: e2.isOpen, onClose: e2.onClose }) : (0, i.jsx)(ey, { ...e2 }) : null;
  }], 354641);
}, 763007, 282051, (e) => {
  "use strict";
  e.s(["f", () => k], 763007);
  var i = e.i(391398), s = e.i(29215), r = e.i(428683), t = e.i(969641), n = e.i(613616), l = e.i(382167);
  e.i(828525);
  var a = e.i(896620), o = e.i(358280), d = e.i(337337);
  e.i(144786);
  var c = e.i(849187), u = e.i(103104), f = e.i(601583), p = e.i(25869);
  e.i(832019);
  var h = e.i(736386), x = e.i(601628);
  e.i(615835);
  var m = e.i(994633), j = e.i(25747);
  e.i(188970);
  var g = e.i(905377), v = e.i(615808), b = e.i(44875), A = e.i(827546), y = e.i(903657), C = e.i(813254), _ = e.i(138922), O = e.i(555145), w = e.i(191788);
  let S = ({ reason: e2, isCanceling: s2, onDismiss: r2, onConfirm: n2 }) => {
    let l2 = (0, w.useRef)(null);
    return (0, i.jsx)(b.m, { isOpen: null !== e2, leastDestructiveRef: l2, onClose: r2, isCentered: true, children: (0, i.jsx)(_.f, { children: (0, i.jsxs)(b.B, { children: [(0, i.jsx)(C.f, { children: "churnkey-error" === e2 ? (0, i.jsx)(o.O, { id: "yyqmca" }) : (0, i.jsx)(o.O, { id: "Q49VlD" }) }), (0, i.jsx)(A.f, { children: "churnkey-error" === e2 ? (0, i.jsx)(o.O, { id: "1Wc13Q" }) : (0, i.jsx)(o.O, { id: "FoYlDO" }) }), (0, i.jsx)(y.f, { children: (0, i.jsxs)(O.f, { spacing: 2, children: [(0, i.jsx)(t.f, { ref: l2, variant: "ghost", onClick: r2, isDisabled: s2, children: (0, i.jsx)(o.O, { id: "EQSP_b" }) }), (0, i.jsx)(t.f, { variant: "solid", colorScheme: "red", onClick: n2, isLoading: s2, children: (0, i.jsx)(o.O, { id: "i5PJ8l" }) })] }) })] }) }) });
  }, k = ({ interceptCancel: e2 }) => {
    let { currentWorkspace: b2, user: A2 } = (0, j.G)(), y2 = (0, m.X)(), { subscription: C2, refetchSubscription: _2 } = (0, h.l)(), O2 = y2 && C2 && A2 && C2.managedByUser?.id === A2.id, w2 = O2 ? (0, p.W)(b2?.id) : void 0, k2 = (0, c.S)("reactivateSubscription"), E2 = (0, g.V)(C2), I2 = (0, g.B)(C2), P2 = (0, g.p)(C2), R2 = (0, g.Y)(C2), N = C2 ? (0, f.C)(C2.expirationTime, "PPP") : "", { isCanceling: M, handleCancel: T, cancelConfirmationReason: D, confirmCancel: L, dismissCancelConfirmation: U, cancelFlowEnabled: z } = (0, v.f)(C2, b2, _2), { canReactivate: F, handleReactivate: G, isReactivating: W, reactivateSubscriptionExplanation: X } = (0, x.f)(), { launchPauseWall: H, pauseWallEnabled: B } = (0, d.t)({ subscription: C2, workspace: b2, forceCheck: true });
    return (0, i.jsxs)(n.f, { alignItems: "center", direction: "column", w: "100%", gap: "4", children: [(0, i.jsxs)(r.f, { w: "100%", display: "flex", flexDirection: "column", gap: "4", children: [(0, i.jsx)(a.f, { placement: "top", shouldWrapChildren: true, label: void 0 === w2 ? (0, i.jsx)(o.O, { id: "DBqND_", values: { managerNameAndEmail: R2, GAMMA_PROPER_NOUN: u.Wk } }) : I2 ? (0, i.jsx)(o.O, { id: "MS8Kwz", values: { formattedExpirationTime: N } }) : (0, i.jsx)(o.O, { id: "8XtYNH" }), children: (0, i.jsx)(t.f, { target: "_blank", href: w2, as: l.f, size: "md", w: "100%", textShadow: "none", rightIcon: (0, i.jsx)(s.f, { ms: -1 }), isDisabled: void 0 === w2, _hover: { textDecoration: "none" }, children: I2 ? (0, i.jsx)(o.O, { id: "lyJjwh" }) : (0, i.jsx)(o.O, { id: "WaH7wU" }) }) }), P2 && B && (0, i.jsx)(t.f, { size: "md", w: "100%", textShadow: "none", onClick: () => void H(), children: (0, i.jsx)(o.O, { id: "iYImZD" }) }), z && !E2 && (0, i.jsx)(a.f, { placement: "top", shouldWrapChildren: true, label: O2 ? (0, i.jsx)(o.O, { id: "utpJrh" }) : (0, i.jsx)(o.O, { id: "8EZG5A", values: { managerNameAndEmail: R2 } }), children: (0, i.jsx)(t.f, { colorScheme: "gray", variant: "link", size: "sm", w: "100%", mt: "2", onClick: O2 ? () => {
      let i2 = () => void T();
      e2?.(i2) || i2();
    } : void 0, isLoading: M, isDisabled: !O2 || M, children: (0, i.jsx)(o.O, { id: "mkIn2n" }) }) }), E2 && k2 && (0, i.jsx)(a.f, { placement: "top", shouldWrapChildren: true, label: X, children: (0, i.jsx)(t.f, { variant: "link", size: "sm", w: "100%", mt: "2", onClick: G, isDisabled: !F || W, isLoading: W, children: (0, i.jsx)(o.O, { id: "PvTZPn" }) }) })] }), (0, i.jsx)(S, { reason: D, isCanceling: M, onDismiss: U, onConfirm: () => void L() })] });
  };
  var E = e.i(887527);
  e.i(734710);
  var I = e.i(78387);
  let P = { src: e.i(280411).default, width: 362, height: 126, blurWidth: 0, blurHeight: 0 };
  var R = e.i(889180);
  e.s(["f", 0, () => {
    let { openUpsellModal: e2 } = (0, h.l)();
    return (0, i.jsxs)(n.f, { direction: { base: "column", lg: "row" }, alignItems: { base: "flex-start", lg: "center" }, justifyContent: { base: "flex-start", lg: "space-between" }, bg: `var(--chakra-colors-gradient-brand-bg), url(${P.src})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundBlendMode: "overlay", w: "100%", py: "8", px: "6", gap: { base: "6", lg: "2" }, rounded: "md", children: [(0, i.jsxs)(n.f, { direction: "column", w: { base: "100%", lg: "75%" }, children: [(0, i.jsx)(R.P, { color: "white", children: (0, i.jsx)(o.O, { id: "-ytrE8" }) }), (0, i.jsx)(E.f, { mt: "4", fontSize: "sm", color: "white", children: (0, i.jsx)(o.O, { id: "2FgEAs", values: { GAMMA_PROPER_NOUN: u.Wk } }) })] }), (0, i.jsx)(n.f, { direction: "column", alignItems: "center", justifyContent: "center", w: { base: "100%", lg: "25%" }, gap: "2", children: (0, i.jsx)(t.f, { w: "100%", cursor: "pointer", onClick: () => {
      e2({ onOpenCallback: () => {
      }, onCloseCallback: () => {
      }, segmentEvent: I.o.GAMMA_PRO_UPSELL_CALLOUT_WORKSPACE_SETTINGS, upsellLocation: "workspaceSettings", targetFeature: null });
    }, children: (0, i.jsx)(o.O, { id: "WbNxKP" }) }) })] });
  }], 282051);
}, 204815, 395067, 214538, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(541075), r = e.i(191788), t = e.i(969641), n = e.i(555145), l = e.i(721455), a = e.i(148318), o = e.i(182895), d = e.i(704273), c = e.i(259658), u = e.i(550530), f = e.i(244180), p = e.i(524473);
  e.i(828525);
  var h = e.i(754640);
  e.i(144786);
  var x = e.i(849187), m = e.i(188407);
  let j = ({ option: e2, isSelected: s2, setSelectedOption: r2, size: n2 = "sm" }) => {
    let { tab: l2 } = (0, f.T)("Tabs", { variant: "soft-rounded", size: n2 }), a2 = { ...l2, display: "inline-flex" };
    return (0, i.jsx)(u.Z, { children: (0, i.jsx)(t.f, { __css: a2, "aria-selected": s2, leftIcon: e2.icon, "aria-label": e2.ariaLabel, onClick: () => r2(e2), "data-testid": "tab-dropdown-tab-button", isDisabled: e2.isDisabled, children: e2.label }) }, e2.key);
  }, g = ({ selectedOption: e2, setSelectedOption: r2, options: f2, dropdownButtonLeftIcon: h2, dropdownMenuTitle: x2, breakpoints: g2, size: v2 = "sm", isDisabled: b2 }) => {
    let A2 = m.b.useGammaBreakpointValue(g2 || { base: true, xl: false });
    return (0, i.jsx)(u.b, { zIndex: "4", width: ["100%", "auto"], mt: [4, 0], children: A2 ? (0, i.jsxs)(l.k, { closeOnSelect: true, variant: "tabDropdown", children: [(0, i.jsx)(a.f, { as: t.f, variant: "ghost", size: v2, rightIcon: (0, i.jsx)(s.f, { icon: p.dH }), fontWeight: "600", ...h2 && { leftIcon: h2 }, "data-testid": "tab-dropdown-menu", isDisabled: b2, children: e2.label }), (0, i.jsx)(d.f, { minWidth: "240px", children: (0, i.jsx)(c.f, { defaultValue: e2.key, title: x2, type: "radio", onChange: (e3) => {
      let i2 = f2.find((i3) => i3.key === e3);
      i2 && r2(i2);
    }, value: e2.key, children: f2.map((e3) => (0, i.jsx)(o.f, { value: e3.key, isDisabled: e3.isDisabled, children: (0, i.jsxs)(n.f, { alignItems: "center", children: [e3.icon, e3.label] }) }, e3.key)) }) })] }) : f2.map((s2) => {
      let t2 = s2.key === e2.key;
      return (0, i.jsx)(j, { option: s2, isSelected: t2, setSelectedOption: r2, size: v2 }, s2.key);
    }) });
  }, v = (e2) => (0, x.S)("tabsWithOverflow") ? (0, i.jsx)(h.f, { onTabClick: e2.setSelectedOption, tabs: e2.options.map((e3) => ({ key: e3.key, label: e3.label, icon: e3.icon })), activeTabKey: e2.selectedOption.key, noOverflow: true, dropdownMenuTitle: e2.dropdownMenuTitle, dropdownButtonLeftIcon: e2.dropdownButtonLeftIcon }) : (0, i.jsx)(g, { ...e2 });
  e.s(["f", 0, v], 395067);
  var b = e.i(275316);
  e.s(["f", 0, ({ tabs: e2, activeTabKey: t2, setActiveTabKey: n2, onClick: l2 }) => {
    let a2 = r.default.useMemo(() => Object.keys(e2).filter((i2) => {
      let s2 = e2[i2];
      return !s2.enabledFeatureFlag || b.h.get(s2.enabledFeatureFlag);
    }).map((r2) => {
      let t3 = e2[r2];
      return { key: r2, label: t3.displayName, icon: (0, i.jsx)(s.f, { icon: t3.icon, fixedWidth: true }) };
    }), [e2]), o2 = r.default.useMemo(() => a2.find((e3) => e3.key === t2), [a2, t2]), d2 = a2[0], c2 = !o2, u2 = d2?.key;
    r.default.useEffect(() => {
      c2 && u2 && n2(u2);
    }, [c2, u2, n2]);
    let f2 = o2 ?? d2;
    return t2 && f2 ? (0, i.jsx)(v, { options: a2, selectedOption: f2, setSelectedOption: (e3) => {
      l2(e3.key), n2(e3.key);
    }, dropdownButtonLeftIcon: f2.icon, size: "sm" }) : null;
  }], 204815);
  var A = e.i(408122);
  e.i(185340);
  var y = e.i(976154), C = e.i(103104);
  e.i(832019);
  var _ = e.i(736386), O = e.i(180939);
  e.i(734710);
  var w = e.i(78387);
  let S = () => A.X._({ id: "ulVyuI" });
  e.s(["x", 0, 50, "b", 0, 250, "t", 0, (e2) => e2 === y.Ou.Scim ? S() : e2 === y.Ou.Admin ? A.X._({ id: "9vvYol" }) : A.X._({ id: "OU2NJ8" }), "u", 0, () => A.X._({ id: "g0AKUB" }), "K", 0, () => ({ [y.Ou.User]: A.X._({ id: "FTQdaG" }), [y.Ou.Admin]: A.X._({ id: "9-gqza" }), [y.Ou.Scim]: A.X._({ id: "8VHxS7" }) }), "O", 0, () => A.X._({ id: "A9Bt7I", values: { GAMMA_ENTERPRISE_PROPER_NOUN: C.Lg } }), "p", 0, S, "k", 0, (e2) => ({ __typename: "Group", id: e2.id, workspaceId: e2.workspaceId, source: e2.source }), "s", 0, () => {
    let e2 = (0, O.m)("groups"), { openUpsellModal: i2 } = (0, _.l)();
    return { canEditGroups: e2, openGroupsUpsell: () => i2({ targetFeature: "groups", targetProduct: "enterprise", segmentEvent: w.o.GAMMA_PRO_UPSELL_WORKSPACE_SETTINGS, eventProperties: { setting: "groups" }, upsellLocation: "workspaceSettings" }) };
  }], 214538);
}, 83563, (e) => {
  "use strict";
  e.s(["f", () => iA], 83563);
  var i = e.i(391398), s = e.i(428683), r = e.i(969641), t = e.i(613616), n = e.i(555145), l = e.i(406112), a = e.i(620020), o = e.i(524473), d = e.i(541075);
  e.i(828525);
  var c = e.i(896620), u = e.i(358280), f = e.i(408122), p = e.i(203828), h = e.i(191788);
  e.i(185340);
  var x = e.i(727961);
  e.i(144786);
  var m = e.i(849187), j = e.i(601583), g = e.i(534904);
  e.i(188970);
  var v = e.i(508806), b = e.i(204815), A = e.i(905377), y = e.i(214538), C = e.i(373676), _ = e.i(865786), O = e.i(878726), w = e.i(260241), S = e.i(480801), k = e.i(595995), E = e.i(976154), I = e.i(922989), P = e.i(647137), R = e.i(40317), N = e.i(743373), M = e.i(865799), T = e.i(96095), D = e.i(918228), L = e.i(280318), U = e.i(991154), z = e.i(4751), F = e.i(400506), G = e.i(887527), W = e.i(616315), X = e.i(715056), H = e.i(576750), B = e.i(892194), K = e.i(957481), q = e.i(103104);
  e.i(615835);
  var Y = e.i(25747), V = e.i(52307), Q = e.i(387451), Z = e.i(281107), $ = e.i(279920), J = e.i(285256), ee = e.i(306841), ei = e.i(977790), es = e.i(891494), er = e.i(882255), et = e.i(50034), en = e.i(269419), el = e.i(256266), ea = e.i(889180);
  let eo = ({ invitation: e10 }) => e10.isPrivate ? (0, i.jsx)(u.O, { id: "nr3yp4" }) : (0, i.jsx)(i.Fragment, { children: e10.title }), ed = ({ invitation: e10 }) => {
    let r2 = (0, B.W)("gray.500", "gray.400"), t2 = (0, en.C)(e10.invitedBy);
    return (0, i.jsxs)(n.f, { spacing: "2.5", align: "flex-start", children: [(0, i.jsx)(s.f, { as: "span", color: r2, fontSize: "10px", mt: "1", children: (0, i.jsx)(d.f, { icon: e10.isPrivate ? o.yG : o.Ng }) }), (0, i.jsxs)(D.f, { spacing: "0.5", minW: 0, children: [(0, i.jsx)(ea.H, { fontSize: "sm", color: e10.isPrivate ? r2 : void 0, children: (0, i.jsx)(eo, { invitation: e10 }) }), (0, i.jsx)(ea.H, { fontSize: "xs", color: r2, children: (0, i.jsx)(u.O, { id: "0sQwNT", values: { inviterName: t2 } }) })] })] });
  }, ec = ({ invitee: e10 }) => {
    let s2 = (0, B.W)("gray.500", "gray.400"), { invitations: r2, remainder: t2 } = (0, I.U)(e10);
    return (0, i.jsxs)(D.f, { spacing: "3", children: [r2.map((e11) => (0, i.jsx)(ed, { invitation: e11 }, e11.id)), t2 > 0 && (0, i.jsx)(G.f, { fontSize: "xs", color: s2, children: (0, i.jsx)(u.O, { id: "qKnUEr", values: { remainder: t2, GAMMA_ARTIFACT_PROPER_NOUN: q.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) })] });
  }, eu = ({ label: e10, children: r2 }) => {
    let t2 = (0, el.B)(), [n2, l2] = (0, h.useState)(false), a2 = (0, B.W)("blue.600", "blue.300"), o2 = (0, i.jsx)(s.f, { as: "button", type: "button", color: a2, textDecoration: "underline", textDecorationStyle: "dotted", textUnderlineOffset: "3px", textAlign: "start", maxW: "100%", isTruncated: true, onClick: t2 ? () => l2(true) : void 0, children: e10 });
    return t2 ? (0, i.jsxs)(i.Fragment, { children: [o2, (0, i.jsxs)(V.S, { placement: "bottom", isOpen: n2, onClose: () => l2(false), children: [(0, i.jsx)(J.f, {}), (0, i.jsxs)(Z.f, { borderTopRadius: "2xl", maxH: "70dvh", children: [(0, i.jsx)($.f, { children: e10 }), (0, i.jsx)(Q.f, { pb: "6", children: r2 })] })] })] }) : (0, i.jsxs)(ee.f, { trigger: "hover", placement: "bottom-start", isLazy: true, openDelay: 120, children: [(0, i.jsx)(et.f, { children: o2 }), (0, i.jsxs)(er.f, { w: "320px", children: [(0, i.jsx)(ei.f, {}), (0, i.jsx)(es.f, { py: "3", maxH: "320px", overflowY: "auto", children: r2 })] })] });
  }, ef = ({ invitee: e10 }) => {
    let [s2] = e10.invitations;
    return 1 === e10.invitationCount && s2 ? (0, i.jsx)(ea.H, { children: (0, i.jsx)(eo, { invitation: s2 }) }) : (0, i.jsx)(eu, { label: (0, i.jsx)(u.O, { id: "YuVTyX", values: { 0: e10.invitationCount, GAMMA_ARTIFACT_PROPER_NOUN: q.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }), children: (0, i.jsx)(ec, { invitee: e10 }) });
  }, ep = ({ invitee: e10 }) => {
    let s2 = (0, en.C)((0, I.v)(e10)), r2 = Math.max(0, e10.inviterCount - 1);
    return 0 === r2 ? (0, i.jsx)(ea.H, { children: s2 }) : (0, i.jsx)(eu, { label: `${s2} +${r2}`, children: (0, i.jsx)(ec, { invitee: e10 }) });
  };
  var eh = e.i(511860), ex = e.i(335799), em = e.i(775493), ej = e.i(704077), eg = e.i(112010), ev = e.i(588183), eb = e.i(75495), eA = e.i(575329), ey = e.i(751827);
  let eC = ({ isOpen: e10, onClose: t2, invitee: l2, isLoading: a2, onConfirm: o2 }) => {
    let d2 = (0, B.W)("gray.400", "whiteAlpha.400");
    if (!e10 || !l2) return null;
    let { email: c2, invitationCount: p2 } = l2, [h2] = l2.invitations, x2 = h2?.isPrivate ? f.X._({ id: "nr3yp4" }) : h2?.title ?? "";
    return (0, i.jsxs)(em.n, { returnFocusOnClose: false, onClose: t2, isOpen: true, isCentered: true, size: "lg", children: [(0, i.jsx)(ey.f, {}), (0, i.jsxs)(ev.f, { children: [(0, i.jsx)(eA.f, { children: (0, i.jsxs)(n.f, { spacing: 3, children: [(0, i.jsx)(N.E, { size: "sm", bg: d2, name: c2, getInitials: I.T }), (0, i.jsx)(s.f, { children: (0, i.jsx)(u.O, { id: "G1pwpK", values: { invitationCount: p2 } }) })] }) }), (0, i.jsx)(eg.f, {}), (0, i.jsx)(ej.f, { children: (0, i.jsx)(R.f, { status: "warning", children: (0, i.jsxs)(G.f, { fontSize: "sm", children: [1 === p2 ? (0, i.jsx)(u.O, { id: "nN6uO6", values: { email: c2, invitationTitle: x2 } }) : (0, i.jsx)(u.O, { id: "U5oLZz", values: { invitationCount: p2, email: c2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }), " ", (0, i.jsx)(u.O, { id: "WmWWF5" })] }) }) }), (0, i.jsx)(eb.f, { children: (0, i.jsxs)(ex.f, { variant: "ghost", children: [(0, i.jsx)(r.f, { onClick: t2, colorScheme: "gray", children: (0, i.jsx)(u.O, { id: "82GHi1" }) }), (0, i.jsx)(r.f, { variant: "hazardous", isLoading: a2, onClick: o2, children: (0, i.jsx)(u.O, { id: "-hXzLc", values: { invitationCount: p2 } }) })] }) })] })] });
  }, e_ = ({ workspaceId: e10, canManageWorkspace: s2 }) => {
    let l2 = (0, a.f)(), { user: o2 } = (0, Y.G)(), d2 = (0, v.A)(), p2 = (0, B.W)("gray.400", "whiteAlpha.400"), [m2, j2] = (0, h.useState)(false), [g2, b2] = (0, h.useState)(false), [A2, y2] = (0, h.useState)(null), [C2, _2] = (0, h.useState)(null), O2 = () => {
      l2({ description: f.X._({ id: "8OvSau" }), status: "error", position: "top", duration: 5e3 });
    }, { data: w2, loading: S2, error: k2, fetchMore: E2 } = (0, x.cf)({ variables: { workspaceId: e10, first: I.H }, onError: O2 }), P2 = w2?.pendingGuestInvitees.invitees ?? [], V2 = w2?.pendingGuestInvitees.pageInfo, Q2 = !S2 && V2?.hasNextPage && V2?.endCursor, { data: Z2 } = (0, x.wT)({ variables: { id: e10 } }), $2 = (0, h.useMemo)(() => new Set((Z2?.workspace?.invitations ?? []).map((e11) => e11.email.toLowerCase())), [Z2]), [J2] = (0, x.uR)(), ee2 = !S2 && !k2 && 0 === P2.length;
    return (0, i.jsxs)(D.f, { spacing: "6", children: [(0, i.jsx)(G.f, { children: (0, i.jsx)(u.O, { id: "nd9BS9", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) }), ee2 && (0, i.jsx)(R.f, { status: "info", colorScheme: "gray", children: (0, i.jsx)(G.f, { fontSize: "sm", children: (0, i.jsx)(u.O, { id: "48FnUw", values: { GAMMA_ARTIFACT_PROPER_NOUN: q.rS } }) }) }), !ee2 && (0, i.jsx)(U.f, { children: (0, i.jsxs)(L.s, { variant: "simple", colorScheme: "blackAlpha", size: "sm", whiteSpace: "normal", width: "100%", sx: { tableLayout: "fixed" }, children: [(0, i.jsx)(X.f, { children: (0, i.jsxs)(H.f, { children: [(0, i.jsx)(W.f, { py: 3, width: "40%", children: (0, i.jsx)(u.O, { id: "TJ-zsO" }) }), (0, i.jsx)(W.f, { py: 3, width: "26%", children: (0, i.jsx)(u.O, { id: "5-miPg" }) }), (0, i.jsx)(W.f, { py: 3, width: "22%", children: (0, i.jsx)(u.O, { id: "YpsKS1" }) }), (0, i.jsx)(W.f, { py: 3, width: "12%" })] }) }), (0, i.jsxs)(z.f, { children: [S2 && (0, i.jsx)(H.f, { p: 0, children: (0, i.jsx)(F.f, { colSpan: 4, p: 0, children: (0, i.jsxs)(D.f, { spacing: 2, children: [(0, i.jsx)(T.f, { h: 12 }), (0, i.jsx)(T.f, { h: 12 }), (0, i.jsx)(T.f, { h: 12 })] }) }) }), !S2 && P2.map((e11) => (0, i.jsxs)(H.f, { children: [(0, i.jsx)(F.f, { children: (0, i.jsxs)(n.f, { children: [(0, i.jsx)(N.E, { size: "sm", bg: p2, name: e11.email, getInitials: I.T }), (0, i.jsxs)(n.f, { spacing: "2", minW: 0, children: [(0, i.jsx)(ea.H, { children: e11.email }), $2.has(e11.email.toLowerCase()) && (0, i.jsx)(c.f, { placement: "top", label: (0, i.jsx)(u.O, { id: "xAC1eo" }), children: (0, i.jsx)(M.f, { colorScheme: "gray", variant: "subtle", flexShrink: 0, children: (0, i.jsx)(u.O, { id: "dHc0NT" }) }) })] })] }) }), (0, i.jsx)(F.f, { children: (0, i.jsx)(ef, { invitee: e11 }) }), (0, i.jsx)(F.f, { children: (0, i.jsx)(ep, { invitee: e11 }) }), (0, i.jsx)(F.f, { children: (0, i.jsx)(t.f, { justify: "flex-end", children: (0, i.jsx)(c.f, { placement: "left", label: (0, i.jsx)(u.O, { id: "mHbNOS", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: d2 } }), isDisabled: s2, children: (0, i.jsx)(r.f, { size: "xs", variant: "hazardous", isDisabled: !s2, isLoading: A2 === e11.email, onClick: () => _2(e11), children: (0, i.jsx)(u.O, { id: "oO2NyR" }) }) }) }) })] }, e11.email))] })] }) }), Q2 && (0, i.jsx)(t.f, { justify: "center", children: (0, i.jsx)(r.f, { isLoading: m2, size: "sm", onClick: () => {
      j2(true), E2({ variables: { after: V2?.endCursor } }).catch(O2).finally(() => {
        j2(false);
      });
    }, children: (0, i.jsx)(u.O, { id: "94nhdt" }) }) }), (0, i.jsx)(eC, { isOpen: null !== C2, onClose: () => _2(null), invitee: C2, isLoading: A2 === C2?.email, onConfirm: () => {
      var i2;
      C2 && (y2(i2 = C2.email), J2({ variables: { workspaceId: e10, email: i2 }, update: (s3) => {
        s3.modify({ fields: { pendingGuestInvitees: (s4, { readField: r2, storeFieldName: t2 }) => {
          if (!t2.includes(e10)) return s4;
          let n2 = s4.invitees.filter((e11) => r2("email", e11) !== i2);
          return n2.length === s4.invitees.length ? s4 : { ...s4, invitees: n2, totalInviteeCount: Math.max(0, s4.totalInviteeCount - 1) };
        } } });
      }, onCompleted: (e11) => {
        _2(null), l2({ description: f.X._({ id: "ydOz65", values: { 0: e11.revokeFileInvitations, email: i2 } }), status: "success", position: "top", duration: 5e3 });
      }, onError: (e11) => {
        (0, K.P)(e11).includes("reauthentication_required") ? b2(true) : l2({ description: f.X._({ id: "7hz4EA" }), status: "error", position: "top", duration: 5e3 });
      } }).catch(() => {
      }).finally(() => {
        y2(null);
      }));
    } }), (0, i.jsx)(eh.f, { isOpen: g2, onClose: () => b2(false), userEmail: o2?.email || "", workspaceId: e10 })] });
  }, eO = ({ workspaceId: e10, canManageWorkspace: s2, onInviteGuest: r2 }) => {
    let [t2, n2] = (0, h.useState)(0), { data: l2 } = (0, x.Mq)({ variables: { workspaceId: e10, sortBy: { field: E.GN.DisplayName, direction: E.p1.Asc }, first: P.$ } }), a2 = l2?.workspaceGuests.pageInfo.hasNextPage ? void 0 : l2?.workspaceGuests.edges.length, { data: o2 } = (0, x.cf)({ variables: { workspaceId: e10, first: I.H } }), d2 = o2?.pendingGuestInvitees.totalInviteeCount;
    return (0, i.jsxs)(k.i, { variant: "line", size: "sm", index: t2, onChange: n2, isLazy: true, children: [(0, i.jsxs)(O.f, { children: [(0, i.jsx)(_.f, { children: void 0 !== a2 ? (0, i.jsx)(u.O, { id: "OMpZB4", values: { guestCount: a2 } }) : (0, i.jsx)(u.O, { id: "J-jFHX" }) }), (0, i.jsx)(_.f, { children: void 0 !== d2 ? (0, i.jsx)(u.O, { id: "UW1bhr", values: { pendingCount: d2 } }) : (0, i.jsx)(u.O, { id: "uOH5d8" }) })] }), (0, i.jsxs)(S.f, { children: [(0, i.jsx)(w.f, { px: 0, children: (0, i.jsx)(P.k, { workspaceId: e10, canManageWorkspace: s2, onInviteGuest: r2 }) }), (0, i.jsx)(w.f, { px: 0, children: (0, i.jsx)(e_, { workspaceId: e10, canManageWorkspace: s2 }) })] })] });
  };
  var ew = e.i(354641), eS = e.i(344233), ek = e.i(721455), eE = e.i(148318), eI = e.i(826480), eP = e.i(285042), eR = e.i(182895), eN = e.i(704273), eM = e.i(259658), eT = e.i(935020), eD = e.i(147349), eL = e.i(809701), eU = e.i(575084), ez = e.i(455784), eF = e.i(159859), eG = e.i(453216), eW = e.i(531768), eX = e.i(819197), eH = e.i(402818), eB = e.i(346037), eK = e.i(292750), eq = e.i(189225), eY = e.i(654656), eV = e.i(736386), eQ = e.i(140258), eZ = e.i(864860), e$ = e.i(156518), eJ = e.i(718899), e0 = e.i(577869);
  let e1 = ({ fileAccess: { folders: e10, hasMoreFolders: s2 } }) => {
    let r2 = s2 ? `${e0.L}+` : `${e10.length}`;
    return (0, i.jsx)(u.O, { id: "Kfmxw5", values: { 0: e10.length, countLabel: r2 } });
  }, e3 = ({ folder: e10 }) => {
    let r2 = (0, B.W)("gray.500", "gray.400");
    return (0, i.jsxs)(n.f, { spacing: "2.5", children: [(0, i.jsx)(s.f, { as: "span", color: r2, fontSize: "10px", children: (0, i.jsx)(d.f, { icon: o.Aq }) }), (0, i.jsx)(ea.H, { fontSize: "sm", children: e10.name }), (0, i.jsx)(eZ.f, {}), (0, i.jsx)(G.f, { fontSize: "xs", color: r2, flexShrink: 0, children: eJ.G[e10.permission].title() })] });
  }, e5 = ({ children: e10 }) => {
    let s2 = (0, B.W)("gray.500", "gray.400");
    return (0, i.jsx)(G.f, { fontSize: "xs", color: s2, children: e10 });
  }, e8 = ({ fileAccess: e10 }) => {
    let s2 = (0, B.W)("gray.500", "gray.400"), { folders: r2, hasMoreFolders: t2 } = e10, n2 = r2.filter((e11) => null !== e11.name), l2 = r2.length - n2.length, a2 = n2.slice(0, 10), o2 = n2.length - a2.length, d2 = t2 ? `${o2}+` : `${o2}`, c2 = t2 ? `${l2}+` : `${l2}`;
    return (0, i.jsxs)(D.f, { spacing: "2", children: [(0, i.jsx)(e5, { children: (0, i.jsx)(u.O, { id: "RP5M-f" }) }), a2.map((e11) => (0, i.jsx)(e3, { folder: e11 }, e11.id)), o2 > 0 && (0, i.jsx)(G.f, { fontSize: "xs", color: s2, children: (0, i.jsx)(u.O, { id: "LfsAME", values: { remainder: o2, remainderLabel: d2 } }) }), l2 > 0 && (0, i.jsx)(G.f, { fontSize: "xs", color: s2, children: (0, i.jsx)(u.O, { id: "DXZu-g", values: { privateCount: l2, privateLabel: c2 } }) })] });
  }, e2 = ({ fileAccess: e10, onPopoverOpenChange: s2, isSurfaceHovered: r2 = false }) => {
    let t2 = (0, el.B)(), [n2, l2] = (0, h.useState)(false), [a2, o2] = (0, h.useState)(false), d2 = (0, B.W)("gray.50", "whiteAlpha.100"), c2 = (0, B.W)("gray.100", "whiteAlpha.200"), u2 = (0, i.jsx)(e1, { fileAccess: e10 }), f2 = (0, i.jsx)(e$.E, { as: "button", size: "sm", variant: "subtle", colorScheme: "gray", borderRadius: "md", cursor: "pointer", verticalAlign: "middle", bg: d2, _hover: { bg: c2 }, onClick: t2 ? () => l2(true) : void 0, children: u2 });
    return t2 ? (0, i.jsxs)(i.Fragment, { children: [f2, (0, i.jsxs)(V.S, { placement: "bottom", isOpen: n2, onClose: () => l2(false), children: [(0, i.jsx)(J.f, {}), (0, i.jsxs)(Z.f, { borderTopRadius: "2xl", maxH: "70dvh", children: [(0, i.jsx)($.f, { children: u2 }), (0, i.jsx)(Q.f, { pb: "6", children: (0, i.jsx)(e8, { fileAccess: e10 }) })] })] })] }) : (0, i.jsxs)(ee.f, { variant: "modal", trigger: "hover", placement: "bottom-start", isLazy: true, openDelay: 120, closeDelay: 120, isOpen: a2 || r2, onOpen: () => {
      o2(true), s2?.(true);
    }, onClose: () => {
      o2(false), s2?.(false);
    }, children: [(0, i.jsx)(et.f, { children: f2 }), (0, i.jsx)(eT.f, { children: (0, i.jsxs)(er.f, { w: "320px", onMouseEnter: () => o2(true), children: [(0, i.jsx)(ei.f, {}), (0, i.jsx)(es.f, { py: "3", children: (0, i.jsx)(e8, { fileAccess: e10 }) })] }) })] });
  }, e4 = ({ isOpen: e10, onClose: s2, onConfirmClick: t2, onCancelClick: n2, userToConfirm: l2, workspace: a2, action: o2, removeFromFiles: d2 = true, onRemoveFromFilesChange: c2, forceSignOutCredentials: f2, forceSignOutCredentialsLookupFailed: p2 = false, forceSignOutSelection: h2, onForceSignOutSelectionChange: x2, isConfirmDisabled: m2 = false }) => {
    if (!e10) return null;
    let { title: j2, description: g2, confirmButtonLabel: b2 } = ((e11, s3, r2) => {
      let t3 = (0, v.a)();
      if ("remove" === e11) {
        let e12 = s3.displayName || "";
        return { title: (0, i.jsx)(u.O, { id: "8T61Q9", values: { displayName: e12 } }) };
      }
      if ("leave" === e11) {
        let e12 = r2.name;
        return { title: (0, i.jsx)(u.O, { id: "GNsPJh" }), description: (0, i.jsx)(u.O, { id: "5nFR07", values: { workspaceName: e12 } }), confirmButtonLabel: (0, i.jsx)(u.O, { id: "Jj7pXw" }) };
      }
      if ("forceSignOut" !== e11) return { title: (0, i.jsx)(u.O, { id: "fD8cHs", values: { WORKSPACE_ADMIN_DISPLAY_NAME: t3 } }), description: (0, i.jsx)(u.O, { id: "NTVDeA", values: { WORKSPACE_ADMIN_DISPLAY_NAME: t3 } }), confirmButtonLabel: (0, i.jsx)(u.O, { id: "qLfQ1I" }) };
      {
        let e12 = s3.displayName || "";
        return { title: (0, i.jsx)(u.O, { id: "a1UDRS", values: { displayName: e12 } }), description: (0, i.jsx)(u.O, { id: "iCwIZB" }), confirmButtonLabel: (0, i.jsx)(u.O, { id: "5GrpiF" }) };
      }
    })(o2, l2, a2);
    return (0, i.jsxs)(em.n, { returnFocusOnClose: false, onClose: s2, isOpen: true, isCentered: true, size: "lg", children: [(0, i.jsx)(ey.f, {}), (0, i.jsxs)(ev.f, { children: [(0, i.jsx)(eA.f, { children: j2 }), (0, i.jsx)(eg.f, {}), (0, i.jsx)(ej.f, { children: (0, i.jsxs)(eY.f, { spacing: 3, align: "stretch", children: [g2 && (0, i.jsx)(G.f, { children: g2 }), "leave" === o2 && (0, i.jsx)(it, { user: l2, workspaceId: a2.id }), "remove" === o2 && (0, i.jsx)(ir, { user: l2, workspaceId: a2.id, removeFromFiles: d2, onRemoveFromFilesChange: c2 }), "forceSignOut" === o2 && f2 && h2 && (0, i.jsx)(e7, { credentials: f2, selection: h2, onSelectionChange: x2 }), "forceSignOut" === o2 && p2 && (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(u.O, { id: "eDSO1j" }) })] }) }), (0, i.jsx)(eb.f, { children: (0, i.jsxs)(ex.f, { variant: "ghost", children: [(0, i.jsx)(r.f, { onClick: n2, colorScheme: "gray", children: (0, i.jsx)(u.O, { id: "82GHi1" }) }), "remove" === o2 ? (0, i.jsx)(r.f, { variant: d2 ? "hazardous" : "solid", onClick: t2, children: d2 ? (0, i.jsx)(u.O, { id: "LITpV_" }) : (0, i.jsx)(u.O, { id: "PEkpOC" }) }) : (0, i.jsx)(r.f, { variant: "hazardous", onClick: t2, isDisabled: m2, children: b2 })] }) })] })] });
  }, e7 = ({ credentials: { activeApiKeyCount: e10, hasConnectedApps: s2 }, selection: r2, onSelectionChange: t2 }) => (0, i.jsxs)(D.f, { spacing: 3, children: [e10 > 0 && (0, i.jsx)(eX.f, { isChecked: r2.revokeApiKeys, onChange: (e11) => t2?.({ ...r2, revokeApiKeys: e11.target.checked }), alignItems: "flex-start", children: (0, i.jsxs)(D.f, { spacing: 0, children: [(0, i.jsx)(G.f, { fontWeight: "medium", children: (0, i.jsx)(u.O, { id: "D4MSos" }) }), (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(u.O, { id: "jdJ7oy", values: { activeApiKeyCount: e10 } }) })] }) }), s2 && (0, i.jsx)(eX.f, { isChecked: r2.disconnectConnectedApps, onChange: (e11) => t2?.({ ...r2, disconnectConnectedApps: e11.target.checked }), alignItems: "flex-start", children: (0, i.jsxs)(D.f, { spacing: 0, children: [(0, i.jsx)(G.f, { fontWeight: "medium", children: (0, i.jsx)(u.O, { id: "8oc2W5" }) }), (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(u.O, { id: "nSEcj3", values: { GAMMA_PROPER_NOUN: q.Wk } }) })] }) })] }), e6 = "removeAllAccess", e9 = "keepAsGuest", ie = ({ value: e10, isSelected: r2, label: t2, description: n2, note: l2 }) => (0, i.jsx)(s.f, { borderWidth: "1px", borderRadius: "md", borderColor: r2 ? "deepocean.500" : "gray.200", p: 3, children: (0, i.jsx)(eK.f, { value: e10, alignItems: "flex-start", children: (0, i.jsxs)(D.f, { spacing: 1, children: [(0, i.jsx)(G.f, { fontWeight: "medium", children: t2 }), r2 && (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: n2 }), r2 && l2] }) }) }), ii = ({ displayName: e10, removeFromFiles: s2, onRemoveFromFilesChange: r2, count: t2, folderCount: n2 }) => (0, i.jsx)(eq.x, { value: s2 ? e6 : e9, onChange: (e11) => r2?.(e11 === e6), children: (0, i.jsxs)(D.f, { spacing: 2, children: [(0, i.jsx)(ie, { value: e6, isSelected: s2, label: (0, i.jsx)(u.O, { id: "LITpV_" }), description: t2 ? (0, i.jsx)(u.O, { id: "uXSz7T", values: { displayName: e10, count: t2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) : (0, i.jsx)(u.O, { id: "6q1FUr", values: { displayName: e10, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }), note: n2 ? (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(u.O, { id: "eaueBW", values: { folderCount: n2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) }) : null }), (0, i.jsx)(ie, { value: e9, isSelected: !s2, label: (0, i.jsx)(u.O, { id: "PEkpOC" }), description: t2 ? (0, i.jsx)(u.O, { id: "2gUJ1n", values: { displayName: e10, count: t2 } }) : (0, i.jsx)(u.O, { id: "xshPrk", values: { displayName: e10, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }), note: n2 ? (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(u.O, { id: "JEqBwY", values: { folderCount: n2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) }) : null })] }) }), is = ({ showSeatBillingCopy: e10 }) => (0, i.jsxs)(eB.$, { spacing: 1, fontSize: "sm", color: "gray.600", ps: 4, children: [(0, i.jsx)(eB.I, { children: (0, i.jsx)(u.O, { id: "pjXu7L", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) }), (0, i.jsx)(eB.I, { children: (0, i.jsx)(u.O, { id: "lfaLqN", values: { GAMMA_ARTIFACT_PROPER_NOUN: q.rS } }) }), e10 && (0, i.jsx)(eB.I, { children: (0, i.jsx)(u.O, { id: "9wMu8f" }) })] }), ir = ({ user: e10, workspaceId: s2, removeFromFiles: r2, onRemoveFromFilesChange: t2 }) => {
    let l2 = e10.displayName || "", { product: a2 } = (0, eV.l)(), { data: o2 } = (0, x.Gg)({ variables: { workspaceId: s2, userId: e10.id }, fetchPolicy: "cache-and-network" }), d2 = o2?.workspaceUserResourceAccess, c2 = d2 && d2.files.length > 0, u2 = c2 ? (0, i.jsx)(eQ.m, { fileAccess: d2 }) : null, f2 = c2 ? (0, i.jsx)(eQ.B, { fileAccess: d2 }) : null, p2 = d2 && d2.folders.length > 0, h2 = p2 ? (0, i.jsx)(e2, { fileAccess: d2 }) : null, m2 = p2 ? (0, i.jsx)(e1, { fileAccess: d2 }) : null;
    return (0, i.jsxs)(D.f, { spacing: 3, children: [(0, i.jsxs)(n.f, { align: "center", children: [(0, i.jsx)(N.E, { src: e10?.profileImageUrl, size: "sm", name: l2 }), (0, i.jsxs)(D.f, { spacing: 0, ms: 2, flex: "1", children: [(0, i.jsx)(G.f, { fontSize: "sm", wordBreak: "break-word", children: l2 }), e10.email && (0, i.jsx)(G.f, { fontSize: "xs", color: "gray.600", wordBreak: "break-word", children: e10.email })] }), u2, h2] }), (0, i.jsx)(ii, { displayName: l2, removeFromFiles: r2, onRemoveFromFilesChange: t2, count: f2, folderCount: m2 }), (0, i.jsx)(eH.f, {}), (0, i.jsx)(is, { showSeatBillingCopy: null !== a2 })] });
  }, it = ({ user: e10, workspaceId: s2 }) => {
    let { data: r2 } = (0, x.Gg)({ variables: { workspaceId: s2, userId: e10.id }, fetchPolicy: "cache-and-network" }), t2 = r2?.workspaceUserResourceAccess, n2 = t2 && t2.files.length > 0 ? (0, i.jsx)(eQ.m, { fileAccess: t2, isSelf: true }) : null, l2 = t2 && t2.folders.length > 0 ? (0, i.jsx)(e2, { fileAccess: t2 }) : null;
    return (0, i.jsxs)(D.f, { spacing: 3, children: [(0, i.jsxs)(R.f, { status: "warning", children: [(0, i.jsx)(eW.f, {}), (0, i.jsx)(G.f, { children: n2 ? (0, i.jsx)(u.O, { id: "a45VJX", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0, chip: n2 } }) : (0, i.jsx)(u.O, { id: "zPBylN", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) })] }), l2 && (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.600", children: (0, i.jsx)(u.O, { id: "qhPoFW", values: { folderChip: l2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) })] });
  }, il = ({ selected: e10, options: t2, onSelect: n2, isMenuDisabled: l2, disabledOptions: a2 = [] }) => {
    let c2 = e10 === E.sk.Admin ? (0, i.jsx)(u.O, { id: "OX4OOQ" }) : (0, i.jsx)(u.O, { id: "5TZsKm" });
    return (0, i.jsxs)(ek.k, { closeOnSelect: true, children: [(0, i.jsx)(eE.f, { as: r.f, isDisabled: l2, variant: "outline", size: "xs", rightIcon: (0, i.jsx)(d.f, { icon: o.dH }), children: c2 }), (0, i.jsx)(eN.f, { maxW: "320px", zIndex: "dropdown", children: (0, i.jsx)(eM.f, { defaultValue: e10, value: e10, type: "radio", onChange: (e11) => {
      Array.isArray(e11) || n2(e11);
    }, children: t2.map((e11) => {
      let r2 = a2.find((i2) => i2.disabledOption === e11);
      return (0, i.jsx)(eR.f, { value: e11, isDisabled: !!r2, pt: 3, children: (0, i.jsx)(eL.f, { "aria-label": r2?.reason, label: r2?.reason, isDisabled: !r2, placement: "right", shouldWrapChildren: true, children: (0, i.jsxs)(s.f, { lineHeight: "base", children: [(0, i.jsx)(G.f, { children: v.z[e11].title }), (0, i.jsx)(G.f, { fontSize: "xs", color: "gray.500", children: v.z[e11].description })] }) }) }, e11);
    }) }) })] });
  };
  var ia = e.i(676828), io = e.i(818315);
  let id = { src: e.i(744857).default, width: 600, height: 742, blurWidth: 6, blurHeight: 8, blurDataURL: "data:image/webp;base64,UklGRk4BAABXRUJQVlA4TEEBAAAvBcABEM1VICICHgiADQIAAIAUL9xjkuBwkHDgApgARwAAAAcAAAAAAADEAwAHAAAAAQIAUIg493cEAADwQABMGAAAAM5/jXKYiOB+AgIE3CEAAAAAAAAAAAAAAAAAAAAAAJxDwAUA8At3ZU55IAA5CAAAAOd/j7FBA4AHAADwAAICAgIAAAAAAAAAAAAAAAAQAABIDYsKgCFofP88EBAcBAAAgPM/AkABgAGCkDAAGBOAIQCzAJAAGDBgAAAPARgAgAAAIgAwAAAKgCFRHVafz7EZSeeSnwLAL6eqR74Nf7+p1z42EkM1qHNlLJbmCDvN69bupUYxB8t8TRlw8UOX/eOo2o5tuoeg6XXSl4XEvSdkBK28roNhRa0bqf3cOZE58ABTCuOSTv0D/nkTQj9mrxoH/fSht0u4fMF5YHf7fK4A" }, ic = ({ onInviteMembers: e10, headline: n2 }) => (0, i.jsxs)(t.f, { direction: { base: "column", md: "row" }, align: "center", justify: "center", gap: { base: 6, md: 10 }, py: 8, children: [(0, i.jsx)(s.f, { flexShrink: 0, children: (0, i.jsx)(io.f, { src: id.src, w: "155px", alt: "Bear holding a balloon illustration", objectFit: "contain" }) }), (0, i.jsxs)(t.f, { direction: "column", gap: 4, align: { base: "center", md: "start" }, textAlign: { base: "center", md: "start" }, maxW: "350px", children: [(0, i.jsxs)(t.f, { direction: "column", gap: 2, children: [(0, i.jsx)(ia.f, { size: "md", children: n2 }), (0, i.jsx)(G.f, { fontSize: "lg", lineHeight: "tall", fontWeight: "medium", color: "blue.950", children: (0, i.jsx)(u.O, { id: "hoqyZO", values: { GAMMA_PROPER_NOUN: q.Wk } }) })] }), (0, i.jsx)(r.f, { leftIcon: (0, i.jsx)(d.f, { icon: eU.$E }), variant: "special", size: "md", onClick: e10, children: (0, i.jsx)(u.O, { id: "7atO7I" }) })] })] });
  var iu = e.i(354867);
  let ip = (e10, i2) => (i2 || []).find((i3) => i3.workspace?.id === e10), ih = ({ count: e10, children: s2 }) => (0, i.jsxs)(t.f, { justify: "space-between", align: "center", gap: 6, children: [(0, i.jsx)(G.f, { as: "span", children: s2 }), null != e10 && (0, i.jsx)(G.f, { as: "span", color: "gray.600", children: e10 })] }), ix = ({ readOnly: e10 = false, workspace: m2, dateFormatterFn: j2, canManageWorkspace: g2, workspaceAdminCount: b2, onInviteModalOpen: y2 }) => {
    let [C2, _2] = (0, h.useState)(E.SL.DisplayName), [O2, w2] = (0, h.useState)(E.p1.Asc), [S2, k2] = (0, h.useState)(false), [I2, P2] = (0, h.useState)(""), [R2, N2] = (0, h.useState)("all"), [M2, B2] = (0, h.useState)("all"), V2 = !!I2 || "all" !== R2 || "all" !== M2, Q2 = { id: m2?.id, first: 50, sortBy: { field: C2, direction: O2 }, query: I2 || void 0, role: "all" === R2 ? void 0 : R2, affiliation: "all" === M2 ? void 0 : M2 }, { data: Z2, previousData: $2, loading: J2, fetchMore: ee2 } = (0, x.e3)({ variables: Q2, skip: !m2?.id, fetchPolicy: "network-only", nextFetchPolicy: "network-only" }), { data: ei2 } = (0, x.sD)({ variables: { workspaceId: m2?.id, includeExpired: false }, skip: !m2?.id }), [es2, { loading: er2 }] = (0, x.aZ)(), [et2, { loading: en2 }] = (0, x.AY)(), [el2, { loading: eo2 }] = (0, x.C9)(), [ed2, { loading: ec2 }] = (0, x.Pi)(), [eu2, ef2] = (0, h.useState)(null), ep2 = Z2 ?? (J2 ? $2 : void 0), ex2 = J2 && !!ep2, em2 = ep2?.workspaceMembers?.pageInfo, ej2 = !J2 && em2?.hasNextPage, eg2 = ep2?.workspaceMembers.edges.map((e11) => e11.node), { user: ev2, refetch: eb2 } = (0, Y.G)(), eA2 = m2.id, ey2 = m2.workspaceSettings?.ssoJoinMode === E.d4.DirectoryGroup, eC2 = (0, a.f)(), [e_2, eO2] = (0, h.useState)(null), [ew2, eL2] = (0, h.useState)(null), [eW2, eX2] = (0, h.useState)(new eG.f()), { isOpen: eH2, onOpen: eB2, onClose: eK2 } = (0, l.f)(), [eq2, eY2] = (0, h.useState)(false), [eV2, eQ2] = (0, h.useState)(true), eZ2 = !eV2, [e$2, eJ2] = (0, h.useState)({ revokeApiKeys: false, disconnectConnectedApps: false }), e02 = (0, h.useRef)(e$2);
    e02.current = e$2;
    let { data: e12, error: e32 } = (0, x.vI)({ variables: { workspaceId: eA2, userId: e_2?.id ?? "" }, skip: "forceSignOut" !== ew2 || !e_2, fetchPolicy: "network-only", onCompleted: ({ workspaceMemberApiCredentials: e11 }) => {
      eJ2({ revokeApiKeys: e11.activeApiKeyCount > 0, disconnectConnectedApps: e11.hasConnectedApps });
    }, onError: () => {
      eJ2({ revokeApiKeys: false, disconnectConnectedApps: false });
    } }), e52 = "forceSignOut" === ew2 ? e12?.workspaceMemberApiCredentials : void 0, e82 = "forceSignOut" === ew2 && !!e32, e22 = (0, p.useRouter)();
    (0, eF.R)("email_confirmed"), (0, h.useEffect)(() => {
      "true" === e22.query.email_confirmed && eC2({ description: (0, i.jsx)(u.O, { id: "OU1vBZ" }), status: "success", position: "top", duration: 5e3, isClosable: true });
    }, [e22.query.email_confirmed, eC2]);
    let e72 = (0, h.useMemo)(() => b2 ?? (eg2?.reduce((e11, i2) => {
      let s2 = ip(eA2, i2.workspaceMemberships);
      return s2 && s2.role === E.sk.Admin && e11++, e11;
    }, 0) || 0), [eg2, eA2, b2]), e62 = (0, h.useCallback)((e11) => ei2?.subscription?.managedByUser?.id === e11, [ei2?.subscription?.managedByUser?.id]), e92 = (0, A.W)(m2), ie2 = (0, h.useCallback)(async () => (eB2(), eW2.promise), [eW2, eB2]), ii2 = (0, h.useCallback)(() => {
      eO2(null), eL2(null), eQ2(true);
    }, []), is2 = (0, h.useCallback)((e11, s2) => {
      ef2(e11.id), es2({ variables: { workspaceId: m2.id, userId: e11.id, role: s2 }, refetchQueries: ["GetWorkspace"], update: (i2) => {
        "all" !== R2 && s2 !== R2 && (0, iu.l)(i2, m2.id, e11.id, { role: R2 });
      } }).then(() => {
        eb2?.();
        let r2 = e11.displayName, t2 = e11.email;
        eC2({ description: s2 === E.sk.Admin ? (0, i.jsx)(u.O, { id: "Kz3aTe", values: { displayName: r2, email: t2 } }) : (0, i.jsx)(u.O, { id: "t4zwio", values: { displayName: r2, email: t2 } }), status: "success", position: "top", duration: 5e3, isClosable: true });
      }).catch((s3) => {
        if ((0, K.P)(s3).includes("reauthentication_required")) return void eY2(true);
        let r2 = e11.displayName, t2 = e11.email;
        eC2({ description: (0, i.jsx)(u.O, { id: "hRjlWC", values: { displayName: r2, email: t2 } }), status: "error", position: "top", duration: 5e3, isClosable: true });
      }).finally(() => {
        ef2(null);
      });
    }, [eb2, R2, eC2, es2, m2.id]), ir2 = (0, h.useCallback)((e11) => async (i2) => {
      if (e11 && g2 && !(i2 === E.sk.Member && e62(e11.id))) if (ev2?.id === e11.id && i2 === E.sk.Member) {
        if (e72 <= 1) return;
        eO2(e11), eL2("giveUpAdminAccess"), ie2().then(() => {
          is2(e11, i2);
        }).catch(() => {
          console.debug("[handleMemberRoleChange] User cancelled action");
        }).finally(() => ii2());
      } else is2(e11, i2);
    }, [e72, g2, is2, ie2, ii2, ev2?.id, e62]), it2 = (0, h.useCallback)((e11) => () => {
      if (e11.id === ev2?.id || e62(e11.id)) return;
      let s2 = (0, A.P)(e11.displayName, e11.email);
      eO2(e11), eL2("remove"), ie2().then((r2) => {
        ef2(e11.id), et2({ variables: { workspaceId: eA2, userId: e11.id, keepAsGuest: r2 }, refetchQueries: ["GetWorkspace"], update: (i2) => (0, iu.l)(i2, eA2, e11.id) }).then(() => {
          eb2?.(), eC2({ description: r2 ? (0, i.jsx)(u.O, { id: "hMp-kl", values: { emailWithName: s2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) : (0, i.jsx)(u.O, { id: "UW0m0r", values: { emailWithName: s2 } }), status: "success", position: "top", duration: 5e3, isClosable: true });
        }).catch((e13) => {
          (0, K.P)(e13).includes("reauthentication_required") ? eY2(true) : eC2({ description: (0, i.jsx)(u.O, { id: "OYqPAD", values: { emailWithName: s2 } }), status: "error", position: "top", duration: 5e3, isClosable: true });
        });
      }).finally(() => {
        ef2(null), ii2();
      });
    }, [et2, ie2, eA2, ev2?.id, eb2, ii2, eC2, e62]), ia2 = (0, h.useCallback)((e11) => () => {
      e11.id === ev2?.id && (eO2(e11), eL2("leave"), ie2().then(() => {
        ef2(e11.id), el2({ variables: { workspaceId: eA2 }, refetchQueries: ["GetWorkspace"], update: (i2) => (0, iu.l)(i2, eA2, e11.id) }).then(() => {
          eb2?.(), eC2({ description: (0, i.jsx)(u.O, { id: "RiZ1Ef" }), status: "success", position: "top", duration: 5e3, isClosable: true });
        }).catch(() => {
          eC2({ description: (0, i.jsx)(u.O, { id: "X4cQtY" }), status: "error", position: "top", duration: 5e3, isClosable: true });
        });
      }).finally(() => {
        ef2(null), ii2();
      }));
    }, [el2, ie2, eA2, ev2?.id, eb2, ii2, eC2]), io2 = (0, h.useCallback)((s2) => () => {
      if (!g2 || e10) return;
      let r2 = s2.displayName, t2 = s2.email;
      eO2(s2), eL2("forceSignOut"), ie2().then(() => {
        let { revokeApiKeys: e11, disconnectConnectedApps: l2 } = e02.current;
        return ef2(s2.id), ed2({ variables: { workspaceId: eA2, userId: s2.id, revokeApiKeys: e11, disconnectConnectedApps: l2 } }).then((e13) => {
          let s3 = e13.data?.workspaceAdminForceSignOut.revokedApiKeyCount ?? 0, l3 = e13.data?.workspaceAdminForceSignOut.disconnectedAppCount ?? 0;
          eC2({ description: (0, i.jsxs)(n.f, { spacing: 1, flexWrap: "wrap", children: [(0, i.jsx)(G.f, { children: (0, i.jsx)(u.O, { id: "tatt5q", values: { displayName: r2, email: t2 } }) }), s3 > 0 && (0, i.jsxs)(G.f, { children: ["\xB7", " ", (0, i.jsx)(u.O, { id: "RwFgE3", values: { revokedApiKeyCount: s3 } })] }), l3 > 0 && (0, i.jsxs)(G.f, { children: ["\xB7", " ", (0, i.jsx)(u.O, { id: "37KizP" })] })] }), status: "success", position: "top", duration: 5e3, isClosable: true });
        }).catch((e13) => {
          let s3 = (0, K.P)(e13);
          s3.includes("reauthentication_required") ? eY2(true) : s3.includes("force_sign_out_partial_failure") ? eC2({ description: (0, i.jsx)(u.O, { id: "BpnTl0", values: { displayName: r2, email: t2 } }), status: "warning", position: "top", duration: 8e3, isClosable: true }) : eC2({ description: (0, i.jsx)(u.O, { id: "5EB1n8", values: { displayName: r2, email: t2 } }), status: "error", position: "top", duration: 5e3, isClosable: true });
        });
      }).finally(() => {
        ef2(null), ii2();
      });
    }, [g2, e10, ie2, ed2, eA2, ii2, eC2]);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(D.f, { spacing: 4, children: [(0, i.jsxs)(D.f, { direction: { base: "column", md: "row" }, spacing: 3, flexWrap: "wrap", children: [(0, i.jsx)(s.f, { w: { base: "full", md: "sm" }, maxW: "full", flexShrink: 0, children: (0, i.jsx)(ea.n, { onSearch: P2, placeholder: f.X._({ id: "epHGZV" }) }) }), (0, i.jsxs)(n.f, { spacing: 3, children: [(0, i.jsxs)(ek.k, { isLazy: true, placement: "bottom-end", children: [(0, i.jsx)(eE.f, { as: r.f, size: "sm", variant: "ghost", fontWeight: "medium", flexShrink: 0, rightIcon: (0, i.jsx)(d.f, { icon: o.dH, fontSize: "10px" }), children: R2 === E.sk.Admin ? (0, i.jsx)(u.O, { id: "OX4OOQ" }) : R2 === E.sk.Member ? (0, i.jsx)(u.O, { id: "5TZsKm" }) : (0, i.jsx)(u.O, { id: "Iz03gu" }) }), (0, i.jsx)(eT.f, { children: (0, i.jsx)(eN.f, { minW: "48", fontSize: "sm", zIndex: "overlay", children: (0, i.jsxs)(eM.f, { type: "radio", value: R2, onChange: (e11) => N2(e11), children: [(0, i.jsx)(eR.f, { value: "all", children: (0, i.jsx)(ih, { count: m2.memberCount, children: (0, i.jsx)(u.O, { id: "faD8Yx" }) }) }), (0, i.jsx)(eR.f, { value: E.sk.Admin, children: (0, i.jsx)(ih, { count: m2.adminCount, children: (0, i.jsx)(u.O, { id: "OX4OOQ" }) }) }), (0, i.jsx)(eR.f, { value: E.sk.Member, children: (0, i.jsx)(ih, { count: null != m2.memberCount && null != m2.adminCount ? m2.memberCount - m2.adminCount : void 0, children: (0, i.jsx)(u.O, { id: "5TZsKm" }) }) })] }) }) })] }), e92 && (0, i.jsxs)(ek.k, { isLazy: true, placement: "bottom-end", children: [(0, i.jsx)(eE.f, { as: r.f, size: "sm", variant: "ghost", fontWeight: "medium", flexShrink: 0, rightIcon: (0, i.jsx)(d.f, { icon: o.dH, fontSize: "10px" }), children: M2 === E.Gh.Internal ? (0, i.jsx)(u.O, { id: "UO42jt" }) : M2 === E.Gh.External ? (0, i.jsx)(u.O, { id: "yQPcyL" }) : (0, i.jsx)(u.O, { id: "Lpdsta" }) }), (0, i.jsx)(eT.f, { children: (0, i.jsx)(eN.f, { minW: "48", fontSize: "sm", zIndex: "overlay", children: (0, i.jsxs)(eM.f, { type: "radio", value: M2, onChange: (e11) => B2(e11), children: [(0, i.jsx)(eR.f, { value: "all", children: (0, i.jsx)(u.O, { id: "faD8Yx" }) }), (0, i.jsx)(eR.f, { value: E.Gh.Internal, children: (0, i.jsx)(u.O, { id: "UO42jt" }) }), (0, i.jsx)(eR.f, { value: E.Gh.External, children: (0, i.jsx)(u.O, { id: "yQPcyL" }) })] }) }) })] })] })] }), (0, i.jsx)(U.f, { children: (0, i.jsxs)(L.s, { variant: "simple", colorScheme: "blackAlpha", size: "sm", whiteSpace: "normal", width: "100%", sx: { tableLayout: "fixed", "th, td:not([colspan])": { px: { base: 2, md: 4 } } }, children: [(0, i.jsx)(X.f, { children: (0, i.jsxs)(H.f, { children: [(0, i.jsx)(W.f, { width: { base: "53%", md: "50%" }, children: (0, i.jsx)(r.f, { ms: -3, size: "sm", variant: "ghost", "aria-label": f.X._({ id: "mvb7FB" }), onClick: () => {
      _2(E.SL.DisplayName), w2((e11) => e11 === E.p1.Asc ? E.p1.Desc : E.p1.Asc);
    }, rightIcon: (0, i.jsx)(d.f, { icon: C2 === E.SL.DisplayName ? "asc" === O2 ? eU.wn : eU.a_ : eU.t0 }), children: (0, i.jsx)(u.O, { id: "Nt5mi8" }) }) }), (0, i.jsx)(W.f, { width: { base: "30%", md: "22%" }, children: (0, i.jsx)(u.O, { id: "Iz03gu" }) }), (0, i.jsx)(W.f, { width: "28%", display: { base: "none", md: "table-cell" }, children: (0, i.jsx)(r.f, { ms: -3, size: "sm", variant: "ghost", "aria-label": f.X._({ id: "jy2FOO" }), onClick: () => {
      _2(E.SL.CreatedTime), w2((e11) => e11 === E.p1.Asc ? E.p1.Desc : E.p1.Asc);
    }, rightIcon: (0, i.jsx)(d.f, { icon: C2 === E.SL.CreatedTime ? "asc" === O2 ? eU.wn : eU.a_ : eU.t0 }), children: (0, i.jsx)(u.O, { id: "J0m67F" }) }) }), (0, i.jsx)(W.f, {})] }) }), (0, i.jsxs)(z.f, { opacity: ex2 ? 0.6 : 1, transition: "opacity 0.15s ease", children: [J2 && !ep2 && (0, i.jsx)(H.f, { p: 0, children: (0, i.jsx)(F.f, { colSpan: 4, p: 0, children: (0, i.jsxs)(D.f, { spacing: 2, children: [(0, i.jsx)(T.f, { h: 12 }), (0, i.jsx)(T.f, { h: 12 }), (0, i.jsx)(T.f, { h: 12 })] }) }) }), eg2 && eg2.map((r2) => {
      let t2 = ip(m2.id, r2.workspaceMemberships), l2 = j2(t2?.createdTime), a2 = t2?.role, p2 = a2 === E.sk.Admin, h2 = e62(r2.id), x2 = a2 ? v.z[a2].title : "", b3 = eu2 === r2.id, y3 = r2.id === ev2?.id, C3 = (0, ez.extractEmailDomain)(r2.email), _3 = (0, A.e)(e92, C3), O3 = ey2 && !!C3 && !!e92?.has(C3), w3 = m2.gammaDataProcessingRole === E.VE.Processor, S3 = O3 ? (0, i.jsx)(u.O, { id: "lbNCYE" }) : y3 ? w3 ? (0, i.jsx)(u.O, { id: "o45wYG" }) : p2 && e72 <= 1 ? (0, i.jsx)(u.O, { id: "w9C6Rv" }) : h2 ? (0, i.jsx)(u.O, { id: "3MCnYJ" }) : void 0 : h2 ? (0, i.jsx)(u.O, { id: "2IpVeL" }) : void 0;
      return (0, i.jsxs)(H.f, { children: [(0, i.jsx)(F.f, { children: (0, i.jsx)(im, { user: r2, isSelf: y3, isExternalMember: _3, memberDomain: C3 }) }), (0, i.jsx)(F.f, { w: 32, children: b3 ? (0, i.jsx)(s.f, { textAlign: "center", children: (0, i.jsx)(eD.f, { size: "xs" }) }) : !e10 && g2 && a2 ? (0, i.jsx)(il, { selected: a2, isMenuDisabled: er2 || en2 || eo2 || ec2, options: [E.sk.Admin, E.sk.Member], onSelect: ir2(r2), disabledOptions: O3 ? [E.sk.Admin, E.sk.Member].map((e11) => ({ disabledOption: e11, reason: f.X._({ id: "0olOmE" }) })) : p2 && e72 <= 1 || h2 ? [{ disabledOption: E.sk.Member, reason: p2 && e72 <= 1 ? f.X._({ id: "EUrQJ5" }) : f.X._({ id: "d8owWh" }) }] : [] }) : x2 }), (0, i.jsx)(F.f, { whiteSpace: "nowrap", display: { base: "none", md: "table-cell" }, children: l2 }), (0, i.jsx)(F.f, { children: (0, i.jsx)(n.f, { spacing: "2", justify: "flex-end", children: !e10 && (g2 || y3) && (0, i.jsxs)(ek.k, { isLazy: true, children: [(0, i.jsx)(eE.f, { as: eS.f, variant: "ghost", size: "sm", isDisabled: er2 || ec2 || en2 || eo2, "aria-label": f.X._({ id: "ClYvUW" }), icon: (0, i.jsx)(d.f, { icon: o.vm }) }), (0, i.jsx)(eT.f, { children: (0, i.jsxs)(eN.f, { children: [g2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eP.f, { icon: (0, i.jsx)(d.f, { icon: o.fk, fixedWidth: true }), onClick: io2(r2), children: (0, i.jsx)(u.O, { id: "qu4i-5" }) }), (0, i.jsx)(eI.f, {})] }), (0, i.jsx)(c.f, { placement: "right", label: S3, isDisabled: !S3, children: (0, i.jsx)(s.f, { children: (0, i.jsx)(eP.f, { icon: (0, i.jsx)(d.f, { icon: o.wz, fixedWidth: true }), color: "red.500", isDisabled: !!S3, onClick: S3 ? void 0 : y3 ? ia2(r2) : it2(r2), children: y3 ? (0, i.jsx)(u.O, { id: "wwHbS6" }) : (0, i.jsx)(u.O, { id: "z1zzVc" }) }) }) }), !y3 && g2 && w3 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(eI.f, {}), (0, i.jsx)(G.f, { px: 3, py: 2, fontSize: "xs", color: "gray.500", lineHeight: "base", maxW: "320px", children: (0, i.jsx)(u.O, { id: "KVz5Fy", values: { GAMMA_PROPER_NOUN: q.Wk, GAMMA_SUPPORT_EMAIL_ADDRESS: q.yW }, components: { 0: (0, i.jsx)("strong", {}) } }) })] })] }) })] }) }) })] }, r2.id);
    })] })] }) }), V2 && !J2 && eg2?.length === 0 && !em2?.hasNextPage && (0, i.jsx)(G.f, { fontSize: "sm", color: "gray.500", children: (0, i.jsx)(u.O, { id: "huwFR0" }) })] }), ej2 && (0, i.jsx)(t.f, { w: "100%", justify: "center", align: "center", mt: 3, children: (0, i.jsx)(r.f, { isLoading: S2, size: "sm", onClick: () => {
      k2(true), ee2({ variables: { after: em2?.endCursor } }).finally(() => {
        k2(false);
      });
    }, children: (0, i.jsx)(u.O, { id: "94nhdt" }) }) }), !e10 && g2 && !V2 && void 0 !== eg2 && eg2.length <= 1 && (0, i.jsx)(ic, { onInviteMembers: y2, headline: (0, i.jsx)(u.O, { id: "WxAoAo" }) }), e_2 && ew2 && (0, i.jsx)(e4, { isOpen: eH2, onClose: () => {
      eK2(), eW2.reject(), eX2(new eG.f());
    }, onCancelClick: () => {
      eK2(), eW2.reject(), eX2(new eG.f());
    }, onConfirmClick: async () => {
      eK2(), eW2.resolve(eZ2), eX2(new eG.f());
    }, userToConfirm: e_2, action: ew2, workspace: m2, removeFromFiles: eV2, onRemoveFromFilesChange: eQ2, forceSignOutCredentials: e52, forceSignOutCredentialsLookupFailed: e82, forceSignOutSelection: e$2, onForceSignOutSelectionChange: eJ2, isConfirmDisabled: "forceSignOut" === ew2 && !e52 && !e82 }), (0, i.jsx)(eh.f, { isOpen: eq2, onClose: () => eY2(false), userEmail: ev2?.email || "", workspaceId: m2.id })] });
  }, im = ({ user: e10, isSelf: s2, isExternalMember: r2, memberDomain: t2 }) => {
    let { displayName: l2, profileImageUrl: a2, email: o2 } = e10;
    return (0, i.jsxs)(n.f, { children: [(0, i.jsx)(N.E, { size: "sm", name: l2, src: a2 }), (0, i.jsxs)(D.f, { spacing: 0, minW: 0, children: [(0, i.jsxs)(n.f, { spacing: 2, children: [(0, i.jsxs)(ea.H, { children: [l2, s2 ? (0, i.jsxs)(i.Fragment, { children: [" ", (0, i.jsx)(u.O, { id: "e1mEwk" })] }) : ""] }), r2 && (0, i.jsx)(eL.f, { placement: "top", label: f.X._({ id: "rP5ACs", values: { memberDomain: t2 } }), children: (0, i.jsx)(M.f, { colorScheme: "gray", variant: "subtle", flexShrink: 0, children: (0, i.jsx)(u.O, { id: "yQPcyL" }) }) })] }), (0, i.jsx)(n.f, { mt: 1, children: (0, i.jsx)(ea.H, { fontSize: "xs", children: o2 }) })] })] });
  };
  var ij = e.i(148908);
  e.i(832019);
  let ig = ({ isOpen: e10, email: s2, role: t2, isLoading: n2, onClose: l2, onConfirm: a2 }) => {
    let o2 = t2 === E.sk.Admin;
    return (0, i.jsxs)(em.n, { returnFocusOnClose: false, onClose: l2, isOpen: e10, isCentered: true, size: "lg", children: [(0, i.jsx)(ey.f, {}), (0, i.jsxs)(ev.f, { children: [(0, i.jsx)(eA.f, { children: o2 ? (0, i.jsx)(u.O, { id: "W_zC3q", values: { email: s2 } }) : (0, i.jsx)(u.O, { id: "5bkOvM", values: { email: s2 } }) }), (0, i.jsx)(eg.f, {}), (0, i.jsx)(ej.f, { children: (0, i.jsxs)(eY.f, { spacing: 3, align: "stretch", children: [(0, i.jsx)(G.f, { children: o2 ? (0, i.jsx)(u.O, { id: "Yp5jXX" }) : (0, i.jsx)(u.O, { id: "NVdGYw", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: q.H0 } }) }), (0, i.jsx)(G.f, { children: (0, i.jsx)(u.O, { id: "3gfCqb" }) })] }) }), (0, i.jsx)(eb.f, { children: (0, i.jsxs)(ex.f, { variant: "ghost", children: [(0, i.jsx)(r.f, { onClick: l2, colorScheme: "gray", isDisabled: n2, children: (0, i.jsx)(u.O, { id: "_ZNLUO" }) }), (0, i.jsx)(r.f, { variant: "solid", onClick: a2, isLoading: n2, children: o2 ? (0, i.jsx)(u.O, { id: "32sFE9" }) : (0, i.jsx)(u.O, { id: "YV3VZS" }) })] }) })] })] });
  }, iv = ({ workspaceId: e10, invitations: t2, dateFormatterFn: l2, canManageWorkspace: p2, isEmailManagedByDirectorySync: m2, onInviteModalOpen: j2 }) => {
    let [g2, b2] = (0, h.useState)("email"), [A2, y2] = (0, h.useState)("asc"), [C2] = (0, x.FN)(), [_2] = (0, x.Vd)(), O2 = (0, a.f)(), { user: w2 } = (0, Y.G)(), [S2, { loading: k2 }] = (0, x.WI)(), [I2] = (0, x.px)({ fetchPolicy: "network-only" }), [P2, R2] = (0, h.useState)(null), [N2, M2] = (0, h.useState)(false), [T2, D2] = (0, h.useState)(false), G2 = (0, h.useCallback)((e11) => p2 && !m2(e11), [p2, m2]), B2 = (0, h.useCallback)(async () => {
      if (!P2 || T2) return;
      D2(true);
      let { invitation: i2, role: s2 } = P2, r2 = i2.email;
      if (s2 === E.sk.Admin) {
        let { data: i3, error: s3 } = await I2({ variables: { workspaceId: e10 } });
        if (s3) {
          let e11 = s3.message;
          O2({ title: f.X._({ id: "U-F94g", values: { errorMessage: e11 } }), status: "error", duration: 5e3, isClosable: true }), R2(null), D2(false);
          return;
        }
        if (!i3?.workspaceTrustedDevice) {
          R2(null), M2(true), D2(false);
          return;
        }
      }
      try {
        await S2({ variables: { workspaceId: e10, invitees: [{ email: i2.email, role: s2 }] }, refetchQueries: ["GetWorkspace"], awaitRefetchQueries: true }), O2({ title: s2 === E.sk.Admin ? f.X._({ id: "5n3MGo", values: { email: r2 } }) : f.X._({ id: "7w_5Jf", values: { email: r2 } }), description: f.X._({ id: "k5Xt1O" }), status: "success", duration: 5e3, isClosable: true });
      } catch (i3) {
        let e11 = i3.message;
        (0, K.P)(i3).includes("reauthentication_required") ? M2(true) : O2({ title: f.X._({ id: "U-F94g", values: { errorMessage: e11 } }), status: "error", duration: 5e3, isClosable: true });
      } finally {
        R2(null), D2(false);
      }
    }, [I2, S2, T2, P2, O2, e10]), { subscription: q2 } = (0, eV.l)(), V2 = (0, v.A)(), Q2 = (0, h.useCallback)((e11) => {
      C2({ variables: { id: e11 } }).then(() => {
        O2({ title: f.X._({ id: "DGxAzK" }), status: "success", duration: 3e3, isClosable: true, position: "top" });
      }).catch((e12) => {
        console.error(e12);
        let i2 = e12.message;
        O2({ title: f.X._({ id: "b2AumL", values: { errorMessage: i2 } }), status: "error", isClosable: true, position: "top" });
      });
    }, [C2, O2]), Z2 = (0, h.useCallback)((i2) => {
      _2({ variables: { workspaceId: e10, ids: [i2] } }).then(() => {
        O2({ title: f.X._({ id: "AilXbM" }), status: "success", duration: 3e3, isClosable: true, position: "top" });
      }).catch((e11) => {
        console.error(e11);
        let i3 = e11.message;
        O2({ title: f.X._({ id: "XcU-qU", values: { errorMessage: i3 } }), status: "error", isClosable: true, position: "top" });
      });
    }, [_2, O2, e10]), $2 = "asc" === A2 ? (0, ij.default)(t2, g2) : (0, ij.default)(t2, g2).reverse();
    return 0 === $2.length && p2 ? (0, i.jsx)(ic, { onInviteMembers: j2, headline: null != q2 ? (0, i.jsx)(u.O, { id: "lhnfpf" }) : (0, i.jsx)(u.O, { id: "WxAoAo" }) }) : (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(U.f, { children: (0, i.jsxs)(L.s, { variant: "simple", colorScheme: "blackAlpha", size: "sm", whiteSpace: "normal", width: "100%", sx: { tableLayout: "fixed" }, children: [(0, i.jsx)(X.f, { children: (0, i.jsxs)(H.f, { children: [(0, i.jsx)(W.f, { width: "40%", children: (0, i.jsx)(r.f, { ms: -3, size: "sm", color: "gray.500", variant: "ghost", colorScheme: "blackAlpha", "aria-label": f.X._({ id: "0zRWTY" }), onClick: () => {
      b2("email"), y2((e11) => "asc" === e11 ? "desc" : "asc");
    }, rightIcon: (0, i.jsx)(s.f, { color: "email" === g2 ? "gray.600" : "gray.300", children: (0, i.jsx)(d.f, { icon: "email" === g2 ? "asc" === A2 ? eU.wn : eU.a_ : eU.t0 }) }), children: (0, i.jsx)(u.O, { id: "v5i-R0" }) }) }), (0, i.jsx)(W.f, { width: "14%", children: (0, i.jsx)(u.O, { id: "xzdstv" }) }), (0, i.jsx)(W.f, { width: "26%", children: (0, i.jsx)(r.f, { ms: -3, size: "sm", color: "gray.500", variant: "ghost", colorScheme: "blackAlpha", "aria-label": f.X._({ id: "u3Sfqn" }), onClick: () => {
      b2("createdTime"), y2((e11) => "asc" === e11 ? "desc" : "asc");
    }, rightIcon: (0, i.jsx)(s.f, { color: "email" === g2 ? "gray.600" : "gray.300", children: (0, i.jsx)(d.f, { icon: "createdTime" === g2 ? "asc" === A2 ? eU.wn : eU.a_ : eU.t0 }) }), children: (0, i.jsx)(u.O, { id: "yMya4-" }) }) }), (0, i.jsx)(W.f, { width: "20%" })] }) }), (0, i.jsx)(z.f, { children: $2 && $2?.length > 0 && $2.map((e11) => (0, i.jsxs)(H.f, { children: [(0, i.jsx)(F.f, { children: (0, i.jsx)(ea.H, { children: e11.email }) }), (0, i.jsx)(F.f, { children: e11.role === E.sk.Admin ? (0, i.jsx)(u.O, { id: "PXwFSw" }) : (0, i.jsx)(u.O, { id: "OQIfAF" }) }), (0, i.jsx)(F.f, { children: l2(e11.createdTime) }), (0, i.jsx)(F.f, { children: (0, i.jsxs)(n.f, { spacing: 1, justify: "flex-end", children: [(0, i.jsx)(c.f, { placement: "top", label: (0, i.jsx)(u.O, { id: "VBoWQ3", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: V2 } }), shouldWrapChildren: true, isDisabled: p2, children: (0, i.jsx)(r.f, { variant: "plain", size: "sm", isDisabled: !p2, onClick: () => {
      Z2(e11.id);
    }, children: (0, i.jsx)(u.O, { id: "tWTux0" }) }) }), (0, i.jsxs)(ek.k, { isLazy: true, children: [(0, i.jsx)(eE.f, { as: eS.f, variant: "ghost", size: "sm", "aria-label": f.X._({ id: "IqgF2M" }), icon: (0, i.jsx)(d.f, { icon: o.vm }) }), (0, i.jsx)(eT.f, { children: (0, i.jsxs)(eN.f, { children: [(0, i.jsx)(c.f, { placement: "left", label: m2(e11.email) ? (0, i.jsx)(u.O, { id: "ScVzi5" }) : (0, i.jsx)(u.O, { id: "kQ_d1g", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: V2 } }), isDisabled: G2(e11.email), children: (0, i.jsx)(s.f, { children: e11.role === E.sk.Admin ? (0, i.jsx)(eP.f, { icon: (0, i.jsx)(d.f, { icon: o.R6, fixedWidth: true }), isDisabled: !G2(e11.email), onClick: () => {
      R2({ invitation: e11, role: E.sk.Member });
    }, children: (0, i.jsx)(u.O, { id: "WWcwq_" }) }) : (0, i.jsx)(eP.f, { icon: (0, i.jsx)(d.f, { icon: o.HC, fixedWidth: true }), isDisabled: !G2(e11.email), onClick: () => {
      R2({ invitation: e11, role: E.sk.Admin });
    }, children: (0, i.jsx)(u.O, { id: "W3NH1e" }) }) }) }), (0, i.jsx)(eI.f, {}), (0, i.jsx)(c.f, { placement: "left", label: (0, i.jsx)(u.O, { id: "F3_L1w", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: V2 } }), isDisabled: p2, children: (0, i.jsx)(s.f, { children: (0, i.jsx)(eP.f, { icon: (0, i.jsx)(d.f, { icon: o.e, fixedWidth: true }), color: "red.500", isDisabled: !p2, onClick: () => {
      Q2(e11.id);
    }, children: (0, i.jsx)(u.O, { id: "fD9mbA" }) }) }) })] }) })] })] }) })] }, e11.id)) })] }) }), P2 && (0, i.jsx)(ig, { isOpen: true, email: P2.invitation.email, role: P2.role, isLoading: k2 || T2, onClose: () => R2(null), onConfirm: B2 }), (0, i.jsx)(eh.f, { isOpen: N2, onClose: () => M2(false), userEmail: w2?.email || "", workspaceId: e10 })] });
  }, ib = (e10) => (0, j.C)(e10, "PP"), iA = ({ workspace: e10, canManageWorkspace: j2, readOnlyMembers: _2 = false }) => {
    let { isOpen: O2, onOpen: w2, onClose: S2 } = (0, l.f)(), { isOpen: k2, onOpen: E2, onClose: I2 } = (0, l.f)(), P2 = (0, v.A)(), R2 = (0, v.a)(), N2 = (0, a.f)(), [M2] = (0, x.Vd)(), T2 = (0, h.useMemo)(() => {
      let i2 = (0, A.C)(e10), s2 = (0, A.W)(e10);
      return (e11) => (0, A.O)(e11, i2, s2);
    }, [e10]), [D2, L2] = (0, h.useState)(void 0), U2 = (0, h.useCallback)((e11) => {
      L2([{ email: e11 }]), w2();
    }, [w2]), z2 = (0, h.useCallback)(() => {
      L2(void 0), S2();
    }, [S2]), F2 = e10.memberCount, G2 = e10.invitations && e10.invitations.length, W2 = (0, m.S)("groups"), { canEditGroups: X2, openGroupsUpsell: H2 } = (0, y.s)(), B2 = e10.groupCount, K2 = (0, h.useCallback)(() => {
      M2({ variables: { workspaceId: e10.id, ids: (e10.invitations ?? []).map((e11) => e11.id) } }).then(() => {
        N2({ title: f.X._({ id: "rdtkrE" }), status: "success", duration: 3e3, isClosable: true, position: "top" });
      }).catch((e11) => {
        console.error(e11);
        let i2 = e11.message;
        N2({ title: f.X._({ id: "B8csTu", values: { errorMessage: i2 } }), status: "error", isClosable: true, position: "top" });
      });
    }, [M2, N2, e10.id, e10.invitations]), q2 = { "active-members": { displayName: (0, i.jsx)(i.Fragment, { children: e10?.memberCount ? (0, i.jsx)(u.O, { id: "3VNFs1", values: { memberCount: F2 } }) : (0, i.jsx)(u.O, { id: "4hds_Q" }) }), icon: o._, component: (0, i.jsx)(ix, { workspace: e10, dateFormatterFn: ib, canManageWorkspace: j2, workspaceAdminCount: e10.adminCount, onInviteModalOpen: w2, readOnly: _2 }) }, ...!_2 && { invitations: { displayName: (0, i.jsx)(u.O, { id: "QQgzEM", values: { invitationCount: G2 } }), icon: o.t7, component: (0, i.jsx)(iv, { workspaceId: e10.id, onInviteModalOpen: w2, invitations: e10.invitations, dateFormatterFn: ib, canManageWorkspace: j2, isEmailManagedByDirectorySync: T2 }) } }, ...j2 && { guests: { displayName: (0, i.jsx)(u.O, { id: "J-jFHX" }), icon: o.L, component: (0, i.jsx)(eO, { workspaceId: e10.id, canManageWorkspace: j2, onInviteGuest: U2 }) } }, ...W2 && { groups: { displayName: null == B2 ? (0, i.jsx)(u.O, { id: "whI4I1" }) : (0, i.jsx)(u.O, { id: "cvUHVH", values: { groupCount: B2 } }), icon: o.VX, component: (0, i.jsx)(C.f, { workspaceId: e10.id, isCreateGroupModalOpen: k2, onCreateGroupModalClose: I2 }) } } }, [Y2, V2] = (0, h.useState)(Object.keys(q2)[0]), Q2 = (0, p.useRouter)().query.tab;
    return (0, h.useEffect)(() => {
      "string" == typeof Q2 && Q2 in q2 && V2(Q2);
    }, [Q2, j2, W2]), (0, i.jsxs)(s.f, { w: "100%", children: [(0, i.jsxs)(t.f, { justify: "space-between", align: "center", mb: 4, flexWrap: "wrap", gap: 2, children: [(0, i.jsx)(s.f, { flex: "1", children: e10 && (0, i.jsx)(b.f, { tabs: q2, activeTabKey: Y2, setActiveTabKey: V2, onClick: () => {
    } }) }), W2 && "groups" === Y2 ? (0, i.jsx)(r.f, { leftIcon: (0, i.jsx)(d.f, { icon: o.$E }), variant: "solid", size: "xs", onClick: X2 ? E2 : H2, children: (0, i.jsxs)(n.f, { spacing: 2, children: [(0, i.jsx)(u.O, { id: "Yrs8IY" }), (0, i.jsx)(g.L, { productFeature: "groups", canUseFeature: X2 })] }) }) : _2 ? null : (0, i.jsxs)(n.f, { spacing: 1, children: ["invitations" === Y2 && j2 && !!G2 && (0, i.jsx)(r.f, { variant: "outline", size: "xs", onClick: K2, children: (0, i.jsx)(u.O, { id: "9hmFIe" }) }), (0, i.jsx)(c.f, { placement: "top-start", label: (0, i.jsx)(u.O, { id: "7jdmY1", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: P2, WORKSPACE_ADMIN_DISPLAY_NAME: R2 } }), isDisabled: j2, children: (0, i.jsx)(s.f, { children: (0, i.jsx)(r.f, { leftIcon: (0, i.jsx)(d.f, { icon: o.b }), variant: "solid", size: "xs", onClick: w2, isDisabled: !j2, children: (0, i.jsx)(u.O, { id: "kmyDYI" }) }) }) })] })] }), q2[Y2]?.component, O2 && (0, i.jsx)(ew.f, { isOpen: O2, onClose: z2, workspace: e10, canManageWorkspace: j2, initialInvites: D2 })] });
  };
}, 203726, (e) => {
  "use strict";
  let i = (e2) => e2 && "object" == typeof e2 && "edges" in e2 ? e2 : void 0, s = (e2, s2, r2) => {
    e2.modify({ fields: { groups: (e3, t) => {
      let n = i(e3), l = ((e4) => {
        let i2 = e4.indexOf("{"), s3 = e4.lastIndexOf("}");
        if (-1 !== i2 && !(s3 < i2)) try {
          return JSON.parse(e4.slice(i2, s3 + 1));
        } catch {
          return;
        }
      })(t.storeFieldName);
      if (!n?.edges || l?.workspaceId !== s2 || l?.query && !r2.name.toLowerCase().includes(l.query.toLowerCase())) return e3;
      let a = t.toReference({ __typename: "Group", id: r2.id });
      if (!a) return e3;
      let o = n.edges.map((e4) => ({ id: t.readField("id", t.readField("node", e4)), name: t.readField("name", t.readField("node", e4)) }));
      if (o.some((e4) => e4.id === r2.id)) return e3;
      let d = l.sortBy?.direction === "desc", c = o.findIndex(({ name: e4 }) => {
        if (void 0 === e4) return false;
        let i2 = r2.name.localeCompare(e4);
        return d ? i2 > 0 : i2 < 0;
      });
      if (-1 === c && n.pageInfo?.hasNextPage) return e3;
      let u = -1 === c ? n.edges.length : c;
      return { ...n, edges: [...n.edges.slice(0, u), { __typename: "GroupEdge", node: a }, ...n.edges.slice(u)] };
    } } });
  }, r = (e2, s2) => {
    e2.modify({ fields: { groups: (e3, r2) => {
      let t = i(e3);
      if (!t?.edges) return e3;
      let n = t.edges.findIndex((e4) => r2.readField("id", r2.readField("node", e4)) === s2);
      return -1 === n ? e3 : n === t.edges.length - 1 && t.pageInfo?.hasNextPage ? r2.DELETE : { ...t, edges: t.edges.filter((e4, i2) => i2 !== n) };
    } } });
  };
  e.s(["x", 0, s, "I", 0, (e2, i2, t) => {
    r(e2, t.id), s(e2, i2, t);
  }, "S", 0, r, "b", 0, (e2, i2) => {
    let s2 = e2.identify({ __typename: "GrantGroup", id: i2.id });
    s2 && null != i2.memberCount && e2.modify({ id: s2, fields: { memberCount: () => i2.memberCount } });
  }]);
}, 889180, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(865799), r = e.i(428683), t = e.i(969641), n = e.i(613616), l = e.i(555145), a = e.i(676828), o = e.i(382167), d = e.i(721455), c = e.i(148318), u = e.i(182895), f = e.i(704273), p = e.i(259658), h = e.i(918228), x = e.i(903314), m = e.i(887527), j = e.i(892194), g = e.i(524473), v = e.i(541075);
  e.i(828525);
  var b = e.i(896620), A = e.i(315261), y = e.i(358280), C = e.i(41158), _ = e.i(191788), O = e.i(94596), w = e.i(217128), S = e.i(84723);
  let k = ({ children: e2 }) => (0, i.jsx)(a.f, { size: "sm", children: e2 }), E = ({ children: e2 }) => {
    let s2 = (0, j.W)("gray.50", "elevation.4");
    return (0, i.jsx)(r.f, { bg: s2, borderRadius: "md", children: (0, i.jsx)(h.f, { spacing: 0, divider: (0, i.jsx)(x.f, { borderColor: "inherit" }), children: e2 }) });
  };
  e.s(["i", 0, E, "y", 0, ({ icon: e2, label: s2, info: t2, description: a2, children: o2 }) => {
    let d2 = (0, j.W)("gray.700", "gray.200"), c2 = (0, j.W)("gray.600", "gray.400");
    return (0, i.jsxs)(n.f, { align: a2 ? "start" : "center", px: 4, py: 3, gap: 3, w: "full", children: [(0, i.jsxs)(l.f, { flex: "1", spacing: 3, color: d2, minW: 0, align: a2 ? "start" : "center", children: [(0, i.jsx)(r.f, { flexShrink: 0, fontSize: "sm", children: e2 }), (0, i.jsxs)(h.f, { spacing: 1, minW: 0, children: [(0, i.jsxs)(l.f, { spacing: 3, minW: 0, children: [(0, i.jsx)(m.f, { fontSize: "sm", color: d2, noOfLines: 1, children: s2 }), t2 && (0, i.jsx)(A.f, { label: t2, flexShrink: 0 })] }), a2 && (0, i.jsx)(m.f, { fontSize: "sm", color: c2, children: a2 })] })] }), (0, i.jsx)(r.f, { flexShrink: 0, children: o2 })] });
  }, "a", 0, ({ selected: e2, options: s2, onChange: r2, isDisabled: n2, disabledTooltip: a2, fullWidthOnMobile: o2 }) => {
    let x2 = s2.find((i2) => i2.value === e2);
    return (0, i.jsx)(b.f, { label: a2, isDisabled: !n2 || !a2, placement: "top", shouldWrapChildren: true, children: (0, i.jsxs)(d.k, { closeOnSelect: true, isLazy: true, children: [(0, i.jsx)(c.f, { as: t.f, size: "sm", variant: "plain", isDisabled: n2, rightIcon: (0, i.jsx)(v.f, { icon: g.dH }), w: o2 ? { base: "full", sm: "auto" } : void 0, justifyContent: o2 ? { base: "space-between", sm: "center" } : void 0, children: x2?.label }), (0, i.jsx)(f.f, { textAlign: "start", zIndex: "overlay", minW: "14rem", children: (0, i.jsx)(p.f, { value: e2, type: "radio", onChange: (e3) => {
      n2 || r2(e3);
    }, children: s2.map((e3) => e3.description ? (0, i.jsx)(u.f, { value: e3.value, isDisabled: n2, alignItems: "center", children: (0, i.jsxs)(h.f, { spacing: 0, w: "full", children: [(0, i.jsxs)(l.f, { spacing: 2, w: "full", justify: "space-between", children: [(0, i.jsx)(m.f, { children: e3.label }), e3.badge] }), (0, i.jsx)(m.f, { fontSize: "sm", color: "gray.500", children: e3.description })] }) }, e3.value) : (0, i.jsx)(u.f, { value: e3.value, isDisabled: n2, children: (0, i.jsxs)(l.f, { spacing: 2, w: "full", justify: "space-between", children: [(0, i.jsx)(m.f, { as: "span", children: e3.label }), e3.badge] }) }, e3.value)) }) })] }) });
  }, "B", 0, ({ children: e2 }) => (0, i.jsx)(h.f, { display: "flex", gap: "8", w: "100%", children: e2 }), "P", 0, ({ children: e2, ...s2 }) => (0, i.jsx)(a.f, { size: "md", ...s2, children: e2 }), "I", 0, ({ heading: e2, body: s2, linkLabel: r2, href: t2 }) => {
    let n2 = (0, j.W)("gray.700", "gray.200"), l2 = (0, j.W)("blue.500", "blue.300");
    return (0, i.jsx)(E, { children: (0, i.jsxs)(h.f, { direction: { base: "column", sm: "row" }, align: { base: "flex-start", sm: "center" }, spacing: 3, ps: 4, pe: { base: 4, sm: 6 }, py: 3, w: "full", children: [(0, i.jsxs)(h.f, { spacing: 0, flex: "1", minW: 0, color: n2, children: [(0, i.jsx)(m.f, { fontSize: "sm", fontWeight: "semibold", children: e2 }), s2 && (0, i.jsx)(m.f, { fontSize: "sm", children: s2 })] }), (0, i.jsx)(o.f, { as: C.default, href: t2, color: l2, fontSize: "sm", fontWeight: "semibold", flexShrink: 0, children: r2 })] }) });
  }, "C", 0, ({ title: e2, description: s2, children: r2, ...t2 }) => (0, i.jsxs)(n.f, { direction: { base: "column", lg: "row" }, w: "100%", gap: { base: 10, lg: 12 }, ...t2, children: [(0, i.jsx)(n.f, { direction: "column", justifyContent: "flex-start", flex: "1", minW: 0, children: (0, i.jsxs)(h.f, { spacing: 2, w: "100%", children: [(0, i.jsx)(k, { children: e2 }), (0, i.jsx)(m.f, { fontSize: "sm", children: s2 })] }) }), (0, i.jsx)(n.f, { flex: "1.5", fontSize: "sm", minW: 0, children: r2 })] }), "h", 0, ({ enabled: e2, enabledLabel: r2 = (0, i.jsx)(y.O, { id: "RxzN1M" }), disabledLabel: t2 = (0, i.jsx)(y.O, { id: "E_QGRL" }) }) => (0, i.jsx)(s.f, { colorScheme: e2 ? "green" : "gray", borderRadius: "full", textTransform: "none", fontWeight: "regular", px: 2, children: e2 ? r2 : t2 }), "S", 0, k, "n", 0, ({ onSearch: e2, placeholder: s2 }) => {
    let [r2, t2] = (0, _.useState)(""), n2 = (0, S.C)(e2, 250);
    return (0, i.jsx)(O.f, { searchQuery: r2, placeholder: s2, ariaLabel: s2, onChange: (e3) => {
      t2(e3.target.value), n2(e3.target.value.trim());
    } });
  }, "H", 0, ({ children: e2, ...s2 }) => {
    let r2 = (0, _.useRef)(null), { i18n: t2 } = (0, y.z)(), [n2, l2] = (0, _.useState)("");
    (0, _.useLayoutEffect)(() => {
      l2(r2.current?.textContent ?? "");
    }, [e2, t2.locale]);
    let a2 = (0, w.f)(r2, n2);
    return (0, i.jsx)(b.f, { label: e2, isDisabled: !a2, placement: "top", children: (0, i.jsx)(m.f, { ref: r2, isTruncated: true, minW: 0, ...s2, children: e2 }) });
  }]);
}, 508806, (e) => {
  "use strict";
  var i = e.i(391398), s = e.i(358280), r = e.i(408122);
  e.i(185340);
  var t = e.i(976154);
  let n = { [t.sk.Admin]: { title: (0, i.jsx)(s.O, { id: "U3pytU" }), description: (0, i.jsx)(s.O, { id: "U4MLdj" }) }, [t.sk.Member]: { title: (0, i.jsx)(s.O, { id: "OvoEq7" }), description: (0, i.jsx)(s.O, { id: "nslZjr" }) } };
  e.s(["s", 0, { SETTINGS_OVERVIEW: "/settings", SETTINGS_MEMBERS: "/settings/members", SETTINGS_SHARING: "/settings/sharing", SETTINGS_DESIGN: "/settings/design", SETTINGS_API_KEYS: "/settings/api-keys", SETTINGS_BILLING: "/settings/billing", SETTINGS_MY_CONNECTORS: "/settings/my-connectors" }, "D", 0, 1, "a", 0, () => r.X._({ id: "cyLJM2" }), "A", 0, () => r.X._({ id: "6h5uMS" }), "z", 0, n]);
}, 615808, (e) => {
  "use strict";
  var i = e.i(620020), s = e.i(408122), r = e.i(191788);
  e.i(185340);
  var t = e.i(727961), n = e.i(337337), l = e.i(965580);
  e.i(144786);
  var a = e.i(849187);
  e.i(734710);
  var o = e.i(78387), d = e.i(430378);
  let c = "direct-cancel";
  e.s(["f", 0, (e2, u, f) => {
    let [p, h] = (0, r.useState)(false), [x, m] = (0, r.useState)(null), j = (0, i.f)(), g = (0, a.S)("bypassChurnkeyCancellation"), { launchCancelFlow: v, cancelFlowEnabled: b } = (0, n.L)(e2, u), { refetch: A } = (0, l.f)(e2?.workspaceId), [y] = (0, t.Ot)(), C = (0, r.useCallback)((e3) => {
      j({ title: s.X._({ id: "sD0iVM" }), description: e3, status: "error", position: "top", duration: 1e4, isClosable: true });
    }, [j]), _ = s.X._({ id: "vhIoAA" }), O = (0, r.useCallback)(async () => {
      if (e2?.id && f) {
        d.f.track(o.o.CANCEL_SUBSCRIPTION_CLICK, { source: c }), h(true);
        try {
          await y({ variables: { id: e2.id } });
        } catch (i2) {
          console.warn("Failed to cancel subscription", i2), d.f.track(o.o.CANCEL_SUBSCRIPTION_ERROR, { source: c, subscriptionId: e2.id, error: i2 instanceof Error ? i2.message : void 0 }), C(_), h(false);
          return;
        }
        d.f.track(o.o.CANCEL_SUBSCRIPTION_COMPLETE, { source: c, subscriptionId: e2.id });
        try {
          await Promise.all([f(), A()]);
        } catch (e3) {
          console.warn("Failed to refresh subscription after cancellation", e3);
        }
        h(false);
      }
    }, [y, _, A, f, C, e2?.id]), w = (0, r.useCallback)(async () => {
      if (v && f) {
        d.f.track(o.o.CANCEL_SUBSCRIPTION_CLICK, { source: "cancel-flow" }), h(true);
        try {
          let e3 = await v();
          e3?.sessionResults?.canceled === true && await Promise.all([f(), A()]);
        } catch (e3) {
          if (e3 === n.O) return void h(false);
          if (e3 instanceof n.P) {
            h(false), m("churnkey-error");
            return;
          }
          console.warn("Failed to cancel subscription", e3), C(e3 instanceof n.D ? s.X._({ id: "pDmMqU" }) : _);
        }
        h(false);
      }
    }, [_, v, A, f, C]), S = (0, r.useCallback)(async () => g ? void m("bypass") : w(), [g, w]);
    return { isCanceling: p, handleCancel: S, cancelConfirmationReason: x, confirmCancel: (0, r.useCallback)(async () => (m(null), O()), [O]), dismissCancelConfirmation: (0, r.useCallback)(() => {
      m(null);
    }, []), cancelFlowEnabled: g || b };
  }]);
}, 869557, (e) => {
  "use strict";
  e.i(185340);
  var i = e.i(727961);
  e.i(615835);
  var s = e.i(25747);
  e.s(["f", 0, (e2) => {
    let { currentWorkspace: r } = (0, s.G)(), { data: t } = (0, i.wT)({ variables: { id: e2 ?? r?.id ?? "" }, skip: !e2 && !r?.id });
    return e2 ? t?.workspace : { ...r, ...t?.workspace };
  }]);
}, 188970, 416296, 919872, 551147, 464610, 887428, 817800, 650097, 99243, 18530, (e) => {
  "use strict";
  e.s([], 188970), e.s(["f", () => P], 416296), e.s(["f", () => B], 551147), e.s(["f", () => eu], 887428), e.s(["_", () => ex, "x", () => eh], 817800), e.i(354641), e.i(83563);
  var i, s = e.i(889180);
  e.i(204815), e.i(763007), e.i(282051);
  var r = e.i(391398), t = e.i(865799), n = e.i(969641), l = e.i(613616), a = e.i(676828), o = e.i(918228), d = e.i(887527), c = e.i(358280), u = e.i(191788);
  e.i(185340);
  var f = e.i(976154), p = e.i(849187), h = e.i(253624), x = e.i(493735), m = e.i(851734), j = e.i(25869), g = e.i(736386), v = e.i(266221), b = e.i(168732), A = e.i(842368);
  e.i(734710);
  var y = e.i(468738), C = e.i(78387), _ = e.i(994633), O = e.i(869557), w = e.i(905377);
  let S = { src: e.i(634164).default, width: 600, height: 325, blurWidth: 8, blurHeight: 4, blurDataURL: "data:image/webp;base64,UklGRr4AAABXRUJQVlA4TLEAAAAvB8AAAM1VICICHgioEQAAAIAFABoAD1wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYDwAAeCAgJwAAAADnfwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAD9/kYeCKANAAAAwPm3A+1OKQDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEPnuF2cYfYgZcAcHvM9eu9+7W67Mc6IyKhFj4hhs2tLQNg0A" }, k = { free: { bg: "gray.50", borderColor: "gray.200", color: "gray.700" }, plus: { bg: "trueblue.50", borderColor: "trueblue.200", color: "trueblue.600" }, pro: { bg: `url(${S.src})`, backgroundSize: "100% 100%", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundBlendMode: "overlay", color: "white" }, ultra: { bg: "gradient.prism", color: "white" }, team: { bg: `url(${S.src})`, backgroundSize: "100% 100%", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundBlendMode: "overlay", color: "white" }, business: { bg: `url(${S.src})`, backgroundSize: "100% 100%", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundBlendMode: "overlay", color: "white" }, enterprise: { bg: `url(${S.src})`, backgroundSize: "100% 100%", backgroundPosition: "center", backgroundRepeat: "no-repeat", backgroundBlendMode: "overlay", color: "white" } }, E = { plus: "solid", pro: "plain", ultra: "plain", team: "plain", business: "plain", enterprise: "plain" }, I = ({ plan: e2 }) => {
    let i2 = (0, y.T)(), s2 = (0, h.I)(), t2 = s2?.showSubscriptionUpgradeModal, { subscription: l2 } = (0, g.l)(), a2 = (0, O.f)(), o2 = a2?.id, { productPrices: d2 } = (0, m.f)({ workspaceId: o2 }), p2 = (0, u.useMemo)(() => (0, A.f)(e2, d2), [e2, d2]), x2 = (0, u.useCallback)(() => {
      e2 && i2?.track(C.o.UPGRADE_WORKPLACE_SETTINGS, { ...(0, w.f)(a2, l2), source: "workspace_settings" });
    }, [i2, e2, l2, a2]), j2 = (0, u.useCallback)(() => {
      e2 && (t2?.({ newPlan: e2, newFrequency: f.nJ.Year, source: "workspace_settings" }), x2());
    }, [e2, t2, x2]);
    return p2 <= 0 || !t2 ? null : (0, r.jsx)(n.f, { variant: E[e2], size: "sm", onClick: j2, boxShadow: "none", children: (0, r.jsx)(c.O, { id: "WGgyT-", values: { currentPlanSavingsPercentage: p2 } }) });
  }, P = ({ plan: e2 = "plus", planFrequency: i2, openUpsellModal: s2 }) => {
    let u2 = k[e2], h2 = "free" === e2 ? null : e2, A2 = (0, _.X)(), y2 = (0, O.f)(), S2 = y2?.id, { productPrices: E2 } = (0, m.f)({ workspaceId: S2 }), { subscription: P2, openCancelDowngradeModal: R2 } = (0, g.l)(), { isSalesAssisted: N2, isExternallyBilled: M2 } = (0, v.U)(), T2 = (0, b.f)(), D2 = (0, w.S)(P2), L2 = e2 ? x.H[e2].name : "", U2 = D2 ? x.H[D2.targetProductKey].name : "", z2 = (0, p.S)("highlightPlusToFree"), F2 = (0, p.S)("businessProductCheckout"), G2 = (0, j.N)(e2, { highlightPlusToFreeEnabled: z2, businessProductCheckoutEnabled: F2 }), W2 = G2 ? x.H[G2].name : "", X2 = null !== h2 && !T2 && A2 && false === N2 && false === M2 && i2 === f.nJ.Month && !!E2?.[h2]?.yearly?.price;
    return (0, r.jsxs)(o.f, { w: "100%", justifyContent: "center", spacing: 2, children: [(0, r.jsxs)(l.f, { w: "100%", direction: "column", alignItems: "center", justifyContent: "center", rounded: "md", boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.05)", borderWidth: "1px", borderRadius: "xl", gap: 4, p: 4, pb: 6, ...u2, children: [D2 && (0, r.jsx)(t.f, { alignSelf: "flex-start", mb: -3, bg: "whiteAlpha.300", color: u2.color, textTransform: "uppercase", fontSize: "xx-small", letterSpacing: "wider", px: 2, py: 1, borderRadius: "full", children: D2.targetProductKey === e2 ? (0, r.jsx)(c.O, { id: "dj-lGd" }) : (0, r.jsx)(c.O, { id: "O60xLC", values: { downgradeTargetPlanName: U2 } }) }), (0, r.jsxs)(o.f, { spacing: 0, alignItems: "center", children: [(0, r.jsx)(a.f, { color: u2.color, size: "3xl", fontWeight: "700", children: L2 }), null === h2 ? (0, r.jsx)(d.f, { fontSize: "sm", color: u2.color, w: "fit-content", children: (0, r.jsx)(c.O, { id: "ViYCyx" }) }) : (0, r.jsx)(d.f, { fontSize: "xl", fontWeight: "bold", color: u2.color, w: "fit-content", children: i2 === f.nJ.Month ? (0, r.jsx)(c.O, { id: "oYst6O" }) : (0, r.jsx)(c.O, { id: "QfxK6f" }) })] }), D2 && i2 && A2 && false === M2 ? (0, r.jsx)(n.f, { size: "sm", onClick: () => R2({ source: "plan_card_keep" }), bg: "white", color: "gray.900", _hover: { bg: "whiteAlpha.900" }, boxShadow: "none", children: i2 === f.nJ.Year ? (0, r.jsx)(c.O, { id: "1e59JO", values: { planName: L2 } }) : (0, r.jsx)(c.O, { id: "0aoBHj", values: { planName: L2 } }) }) : null !== h2 && X2 && (0, r.jsx)(I, { plan: h2 })] }), null !== h2 && !D2 && G2 && !T2 && false === M2 && (0, r.jsx)(l.f, { w: "100%", children: (0, r.jsx)(n.f, { size: "md", width: "100%", onClick: () => {
      s2({ segmentEvent: C.o.GAMMA_PRO_UPSELL_WORKSPACE_SETTINGS, eventProperties: { newPlan: G2, newFrequency: i2 === f.nJ.Month ? "monthly" : "yearly" }, upsellLocation: "workspaceSettings", targetFeature: null });
    }, textShadow: "none", children: (0, r.jsx)(c.O, { id: "ojW6X1", values: { upgradePlanName: W2 } }) }) })] });
  };
  var R = e.i(620020), N = e.i(408122), M = e.i(727961), T = e.i(718899);
  e.i(615835), e.s(["f", 0, ({ workspaceId: e2, selected: i2, fieldName: s2, options: t2 }) => {
    let n2 = (0, _.X)(), [l2] = (0, M.NK)(), a2 = (0, R.f)();
    return (0, r.jsx)(T.y, { selected: i2, options: t2, variant: "plain", isDisabled: !n2, onClick: (i3) => {
      let r2 = i3 === T._.NoAccess ? null : i3, t3 = { id: e2, [s2]: r2 };
      l2({ variables: { input: t3 }, optimisticResponse: { updateWorkspace: { id: t3.id, [s2]: r2 } } }).catch(() => {
        a2({ title: N.X._({ id: "3dH5Y2" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
      });
    } });
  }], 919872);
  var D = e.i(428683), L = e.i(996651), U = e.i(579650), z = e.i(865639), F = e.i(510126);
  e.i(828525);
  var G = e.i(896620), W = e.i(606004), X = e.i(25747), H = e.i(508806);
  let B = ({ workspace: e2, canManageWorkspace: i2 }) => {
    let s2 = (0, R.f)(), [t2, a2] = (0, u.useState)(e2?.name || ""), [d2, f2] = (0, u.useState)(false), { isInOfflineMode: p2 } = (0, W.f)(), [h2, { loading: x2, called: m2, error: j2, reset: g2 }] = (0, M.NK)(), { refetch: v2 } = (0, X.G)(), b2 = (0, u.useCallback)(() => {
      f2(false), a2(e2?.name || "");
    }, [e2?.name]), A2 = (0, u.useCallback)(() => {
      h2({ variables: { input: { name: t2, id: e2?.id } }, fetchPolicy: "no-cache" }).then(() => {
        s2({ status: "success", title: "Success!", description: (0, r.jsx)(c.O, { id: "FnDeeR" }), position: "top", duration: 5e3, isClosable: true }), f2(false), g2(), v2 && v2();
      }).catch((i3) => {
        console.error(`[WorkspaceNameField] Error updating workspace "${e2?.id}"`, i3.message);
      });
    }, [h2, t2, e2?.id, s2, g2, v2]), y2 = "" === t2.trim() || t2.trim().length < H.D || t2.length > 50 || !!j2?.message;
    (0, u.useEffect)(() => {
      t2 !== e2.name && f2(true);
    }, [t2, e2.name]);
    let C2 = (0, H.A)();
    return e2 ? (0, r.jsxs)(L.K, { isInvalid: y2, children: [(0, r.jsxs)(o.f, { w: "100%", direction: ["column", "row"], children: [(0, r.jsx)(G.f, { placement: "top-start", label: (0, r.jsx)(c.O, { id: "x2W7sr", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: C2 } }), isDisabled: p2 || i2, children: (0, r.jsx)(D.f, { w: "100%", children: (0, r.jsx)(z.f, { w: "100%", placeholder: N.X._({ id: "CozWO1" }), value: t2, isDisabled: p2 || !i2, onChange: (e4) => a2(e4.target.value.slice(0, 50)) }) }) }), i2 && d2 && (0, r.jsx)(F.H, { in: d2, unmountOnExit: true, children: (0, r.jsxs)(l.f, { gap: 1, children: [(0, r.jsx)(n.f, { variant: "solid", isLoading: x2, isDisabled: !i2 || y2 || m2, onClick: A2, children: (0, r.jsx)(c.O, { id: "puzY8k" }) }), (0, r.jsx)(n.f, { onClick: b2, variant: "ghost", colorScheme: "gray", children: (0, r.jsx)(c.O, { id: "fg6fDh" }) })] }) })] }), (0, r.jsx)(U.f, { children: j2?.message ? j2?.message : (0, r.jsx)(c.O, { id: "soNtuq", values: { WORKSPACE_NAME_MIN_LENGTH: H.D } }) })] }) : null;
  };
  var K = e.i(743373), q = e.i(53158), Y = e.i(555145), V = e.i(818315), Q = e.i(721455), Z = e.i(148318), $ = e.i(826480), J = e.i(285042), ee = e.i(704273), ei = e.i(864860), es = e.i(147349), er = e.i(524473), et = e.i(575084), en = e.i(541075);
  e.i(261991);
  var el = e.i(305524), ea = el;
  let eo = { width: "0.1px", height: "0.1px", opacity: 0, overflow: "hidden", position: "absolute", zIndex: -1 }, ed = ({ uppy: e2, multiple: i2 = false, accept: s2 = ea.imageTypes.join(",") }) => {
    let t2 = (0, u.useRef)(null), n2 = (0, u.useMemo)(() => (0, r.jsx)("input", { ref: t2, className: "gamma-uppy-FileInput-input", style: eo, type: "file", name: "gamma-file-input", multiple: i2, accept: s2, onChange: (i3) => {
      let s3 = i3.target;
      s3 && s3.files && (Array.from(s3.files).forEach((i4) => {
        try {
          e2.addFile({ source: "file input", name: i4.name, type: i4.type, data: i4 });
        } catch (e4) {
          e4.isRestriction ? console.warn("[useFileInput] Restriction error:", e4) : console.error(e4);
        }
      }), s3.value = null);
    } }), []), l2 = (0, u.useCallback)(() => {
      t2.current?.click();
    }, []);
    return (0, u.useEffect)(() => {
      let i3 = t2.current;
      i3 && (e2.on("file-removed", () => {
        i3.value = null;
      }), e2.on("complete", () => {
        i3.value = null;
      }), e2.on("transloadit:complete", () => {
        i3.value = null;
      }));
    }, []), { inputElement: n2, onClick: l2 };
  };
  e.s(["f", 0, ed], 464610);
  var ec = e.i(160396);
  let eu = ({ workspace: e2, canManageWorkspace: i2 }) => {
    let [s2, t2] = (0, M.NK)(), { loading: a2, error: f2 } = t2, { isInOfflineMode: p2 } = (0, W.f)(), h2 = (0, R.f)(), { refetch: x2 } = (0, X.G)(), [m2, j2] = (0, u.useState)(e2?.logoUrl || null), [g2, v2] = (0, u.useState)(null), [b2, A2] = (0, u.useState)("idle"), y2 = g2 || m2, C2 = (0, u.useMemo)(() => el.UppyUploader.createUppyInstance(e2.id, { onUploadStart: (e4) => {
      v2(""), A2("uploading"), (0, ec.N)(e4.file.type || "") || j2(e4.tempUrl || null);
    }, onOriginalFileUpload: (e4) => {
      console.debug("[WorkspaceLogoField] onOriginalFileUpload", e4), j2(e4.src || null), v2((i3) => i3 || e4.src || null);
    }, onUploadComplete: (e4) => {
      console.debug("[WorkspaceLogoField] onUploadComplete", e4), j2((i3) => i3 || e4.src || null), v2(e4.src || null), A2("idle"), C2.cancelAll();
    }, onUploadFailed: () => {
      A2("error"), C2.cancelAll();
    } }, "workspaceLogo"), [e2.id]), { onClick: _2, inputElement: O2 } = ed({ uppy: C2 }), w2 = (0, u.useCallback)(() => {
      C2.cancelAll(), A2("idle"), j2(e2.logoUrl || null), v2("");
    }, [C2, e2.logoUrl]), S2 = (0, u.useMemo)(() => m2 !== e2.logoUrl && m2, [e2.logoUrl, m2]), k2 = (0, u.useCallback)(() => {
      S2 && m2 && s2({ variables: { input: { id: e2.id, logoUrl: m2 } } }).then(() => {
        h2({ title: (0, r.jsx)(c.O, { id: "ikx8fU" }), position: "top", status: "success", isClosable: true, duration: 3e3 }), setTimeout(() => {
          x2 && x2();
        }, 0);
      }).catch((i3) => {
        console.error(`[WorkspaceLogoField.onSaveClick] Error updating workspace info "${e2.id}"`, i3.message);
      });
    }, [S2, s2, e2, m2, h2, x2]), E2 = (0, u.useCallback)(() => {
      j2(""), v2(""), s2({ variables: { input: { id: e2.id, logoUrl: "" } } }).then(() => {
        h2({ title: (0, r.jsx)(c.O, { id: "9-eEz5" }), position: "top", status: "success", isClosable: true, duration: 3e3 });
      }).catch((i3) => {
        console.error(`[WorkspaceLogoField.onRemoveClick] Error removing workspace logo "${e2.id}"`, i3.message);
      });
    }, [s2, e2, h2]), I2 = !!f2?.message || "error" === b2, P2 = (0, H.A)();
    return (0, u.useEffect)(() => {
      e2 && j2(e2.logoUrl || null);
    }, [e2, e2.name]), (0, r.jsxs)(l.f, { display: "flex", flexDirection: "row", justifyContent: "flex-start", w: "100%", gap: 4, children: [O2, g2 && (0, r.jsx)(D.f, { w: 0, h: 0, children: (0, r.jsx)(V.f, { src: g2 }) }), (0, r.jsx)(l.f, { display: "flex", flexDirection: "row", alignItems: "start", children: (0, r.jsx)(o.f, { children: (0, r.jsxs)(Q.k, { placement: "bottom-start", offset: [100, 0], children: [(0, r.jsx)(G.f, { label: i2 ? (0, r.jsx)(c.O, { id: "zcCqPz" }) : (0, r.jsx)(c.O, { id: "32HRx0", values: { WORKSPACE_ADMIN_DISPLAY_NAME_PLURAL: P2 } }), isDisabled: p2, placement: "top", children: (0, r.jsx)(D.f, { children: (0, r.jsx)(Z.f, { position: "relative", disabled: p2 || !i2 || "uploading" === b2, userSelect: "none", cursor: "pointer", _disabled: { cursor: "not-allowed" }, role: "group", _hover: { opacity: 0.9 }, children: (0, r.jsxs)(K.E, { src: y2 || void 0, name: e2.name, size: "2xl", _groupHover: { shadow: "lg" }, ignoreFallback: true, ...y2 ? { bg: "transparent" } : {}, children: ["uploading" === b2 && (0, r.jsx)(q.f, { position: "absolute", size: "full", justifyContent: "center", alignItems: "center", bg: "gray.300", opacity: 0.5, children: (0, r.jsx)(es.f, { size: "xl", thickness: "2px" }) }), (0, r.jsx)(q.f, { position: "absolute", bottom: 0, right: 0, borderRadius: "full", color: "gray.700", textAlign: "center", bg: "gray.200", size: 9, _groupHover: { shadow: "lg", transform: "scale(1.02)" }, children: (0, r.jsx)(en.f, { icon: m2 ? er.dm : er.Vq, width: 16, height: 16, size: "xs" }) })] }) }) }) }), (0, r.jsxs)(ee.f, { fontSize: "sm", children: [(0, r.jsx)(J.f, { onClick: () => {
      "uploading" !== b2 && _2();
    }, children: (0, r.jsxs)(Y.f, { children: [(0, r.jsx)(en.f, { icon: et.Iw }), (0, r.jsx)(d.f, { children: (0, r.jsx)(c.O, { id: "37FMoQ" }) })] }) }), m2 && (0, r.jsx)($.f, {}), m2 && (0, r.jsx)(J.f, { onClick: E2, children: (0, r.jsxs)(Y.f, { color: "var(--chakra-colors-red-500)", children: [(0, r.jsx)(en.f, { icon: er.LT, color: "var(--chakra-colors-red-500)" }), (0, r.jsx)(d.f, { children: (0, r.jsx)(c.O, { id: "HYHmMi" }) })] }) })] })] }) }) }), (0, r.jsx)(ei.f, {}), (0, r.jsx)(l.f, { children: (0, r.jsx)(l.f, { justifyContent: "space-between", alignItems: "center", children: (0, r.jsx)(l.f, { direction: "row", justifyContent: "space-between", gap: 2, children: (0, r.jsxs)(F.H, { in: !!S2, unmountOnExit: true, children: [(0, r.jsx)(n.f, { variant: S2 ? "solid" : "plain", onClick: k2, isDisabled: I2 || "uploading" === b2, isLoading: a2, children: (0, r.jsx)(c.O, { id: "puzY8k" }) }), (0, r.jsx)(n.f, { variant: "ghost", colorScheme: "gray", onClick: w2, children: (0, r.jsx)(c.O, { id: "fg6fDh" }) })] }) }) }) })] });
  };
  e.i(965837), e.i(774314), e.i(847092);
  var ef = e.i(40317), ep = e.i(404529);
  let eh = ({ workspace: e2 }) => {
    let { currentWorkspace: i2 } = (0, X.G)(), s2 = (0, _.r)("training_control", i2), r2 = !e2?.products || 0 === e2.products.length;
    return !!e2 && !s2 && !r2;
  }, ex = () => (0, r.jsx)(s.C, { title: (0, r.jsx)(c.O, { id: "4GGzDT" }), description: (0, r.jsx)(r.Fragment, {}), children: (0, r.jsx)(ef.f, { status: "info", colorScheme: "gray", children: (0, r.jsx)(ep.f, { children: (0, r.jsx)(c.O, { id: "Ng8fkV" }) }) }) });
  var em = e.i(775274), ej = e.i(96095), eg = e.i(406112), ev = e.i(103104), eb = e.i(531768), eA = e.i(131669), ey = e.i(970346), eC = e.i(775493), e_ = e.i(704077), eO = e.i(112010), ew = e.i(588183), eS = e.i(575329), ek = e.i(751827), eE = e.i(654656), eI = e.i(344233), eP = e.i(809701), eR = e.i(836241), eN = e.i(315965);
  function eM(e2) {
    return parseFloat(e2.toString().replace(/[^\w.-]+/g, ""));
  }
  function eT(e2, i2) {
    return Math.max((0, eN.f)(i2), (0, eN.f)(e2));
  }
  function eD(e2, i2, s2) {
    let r2 = eM(e2);
    if (Number.isNaN(r2)) return;
    let t2 = eT(r2, i2);
    return (0, eN.d)(r2, s2 ?? t2);
  }
  var eL = e.i(441224), eU = e.i(751482), ez = e.i(782652), eF = e.i(897325), eG = e.i(455902), eW = e.i(988082);
  function eX(e2, i2, s2, r2) {
    (0, u.useEffect)(() => {
      if (!e2.current || !r2) return;
      let t2 = e2.current.ownerDocument.defaultView ?? window, n2 = Array.isArray(i2) ? i2 : [i2], l2 = new t2.MutationObserver((e4) => {
        for (let i3 of e4) "attributes" === i3.type && i3.attributeName && n2.includes(i3.attributeName) && s2(i3);
      });
      return l2.observe(e2.current, { attributes: true, attributeFilter: n2 }), () => l2.disconnect();
    });
  }
  let eH = /^[Ee0-9+\-.]$/;
  function eB(e2) {
    return eH.test(e2);
  }
  function eK(e2 = {}) {
    let { focusInputOnChange: i2 = true, clampValueOnBlur: s2 = true, keepWithinRange: r2 = true, min: t2 = Number.MIN_SAFE_INTEGER, max: n2 = Number.MAX_SAFE_INTEGER, step: l2 = 1, isReadOnly: a2, isDisabled: o2, isRequired: d2, isInvalid: c2, pattern: f2 = "[0-9]*(.[0-9]+)?", inputMode: p2 = "decimal", allowMouseWheel: h2, id: x2, onChange: m2, precision: j2, name: g2, "aria-describedby": v2, "aria-label": b2, "aria-labelledby": A2, onFocus: y2, onBlur: C2, onInvalid: _2, getAriaValueText: O2, isValidCharacter: w2, format: S2, parse: k2, ...E2 } = e2, I2 = (0, eR.f)(y2), P2 = (0, eR.f)(C2), R2 = (0, eR.f)(_2), N2 = (0, eR.f)(w2 ?? eB), M2 = (0, eR.f)(O2), T2 = (function(e4 = {}) {
      let { onChange: i3, precision: s3, defaultValue: r3, value: t3, step: n3 = 1, min: l3 = Number.MIN_SAFE_INTEGER, max: a3 = Number.MAX_SAFE_INTEGER, keepWithinRange: o3 = true } = e4, d3 = (0, eR.f)(i3), [c3, f3] = (0, u.useState)(() => null == r3 ? "" : eD(r3, n3, s3) ?? ""), p3 = void 0 !== t3, h3 = p3 ? t3 : c3, x3 = eT(eM(h3), n3), m3 = s3 ?? x3, j3 = (0, u.useCallback)((e6) => {
        e6 !== h3 && (p3 || f3(e6.toString()), d3?.(e6.toString(), eM(e6)));
      }, [d3, p3, h3]), g3 = (0, u.useCallback)((e6) => {
        let i4 = e6;
        return o3 && (i4 = (0, eN.a)(i4, l3, a3)), (0, eN.d)(i4, m3);
      }, [m3, o3, a3, l3]), v3 = (0, u.useCallback)((e6 = n3) => {
        j3(g3("" === h3 ? eM(e6) : eM(h3) + e6));
      }, [g3, n3, j3, h3]), b3 = (0, u.useCallback)((e6 = n3) => {
        j3(g3("" === h3 ? eM(-e6) : eM(h3) - e6));
      }, [g3, n3, j3, h3]), A3 = (0, u.useCallback)(() => {
        j3(null == r3 ? "" : eD(r3, n3, s3) ?? l3);
      }, [r3, s3, n3, j3, l3]), y3 = (0, u.useCallback)((e6) => {
        j3(eD(e6, n3, m3) ?? l3);
      }, [m3, n3, j3, l3]), C3 = eM(h3), _3 = C3 > a3 || C3 < l3;
      return { isOutOfRange: _3, isAtMax: C3 === a3, isAtMin: C3 === l3, precision: m3, value: h3, valueAsNumber: C3, update: j3, reset: A3, increment: v3, decrement: b3, clamp: g3, cast: y3, setValue: f3 };
    })(e2), { update: D2, increment: L2, decrement: U2 } = T2, [z2, F2] = (0, u.useState)(false), G2 = !(a2 || o2), W2 = (0, u.useRef)(null), X2 = (0, u.useRef)(null), H2 = (0, u.useRef)(null), B2 = (0, u.useRef)(null), K2 = (0, u.useCallback)((e4) => e4.split("").filter(N2).join(""), [N2]), q2 = (0, u.useCallback)((e4) => k2?.(e4) ?? e4, [k2]), Y2 = (0, u.useCallback)((e4) => (S2?.(e4) ?? e4).toString(), [S2]);
    (0, eL.f)(() => {
      T2.valueAsNumber > n2 ? R2?.("rangeOverflow", Y2(T2.value), T2.valueAsNumber) : T2.valueAsNumber < t2 && R2?.("rangeOverflow", Y2(T2.value), T2.valueAsNumber);
    }, [T2.valueAsNumber, T2.value, Y2, R2]), (0, eU.f)(() => {
      if (W2.current && W2.current.value != T2.value) {
        let e4 = q2(W2.current.value);
        T2.setValue(K2(e4));
      }
    }, [q2, K2]);
    let V2 = (0, u.useCallback)((e4 = l2) => {
      G2 && L2(e4);
    }, [L2, G2, l2]), Q2 = (0, u.useCallback)((e4 = l2) => {
      G2 && U2(e4);
    }, [U2, G2, l2]), Z2 = (function(e4, i3) {
      var s3;
      let r3, [t3, n3] = (0, u.useState)(false), [l3, a3] = (0, u.useState)(null), [o3, d3] = (0, u.useState)(true), c3 = (0, u.useRef)(null);
      s3 = t3 ? 50 : null, r3 = (0, eR.f)(() => {
        "increment" === l3 && e4(), "decrement" === l3 && i3();
      }), (0, u.useEffect)(() => {
        let e6 = null;
        return null !== s3 && (e6 = window.setInterval(() => r3(), s3)), () => {
          e6 && window.clearInterval(e6);
        };
      }, [s3, r3]);
      let f3 = (0, u.useCallback)(() => {
        o3 && e4(), c3.current = setTimeout(() => {
          d3(false), n3(true), a3("increment");
        }, 300);
      }, [e4, o3]), p3 = (0, u.useCallback)(() => {
        o3 && i3(), c3.current = setTimeout(() => {
          d3(false), n3(true), a3("decrement");
        }, 300);
      }, [i3, o3]), h3 = (0, u.useCallback)(() => {
        d3(true), n3(false), clearTimeout(c3.current);
      }, []);
      return (0, u.useEffect)(() => () => clearTimeout(c3.current), []), { up: f3, down: p3, stop: h3, isSpinning: t3 };
    })(V2, Q2);
    eX(H2, "disabled", Z2.stop, Z2.isSpinning), eX(B2, "disabled", Z2.stop, Z2.isSpinning);
    let $2 = (0, u.useCallback)((e4) => {
      e4.nativeEvent.isComposing || (D2(K2(q2(e4.currentTarget.value))), X2.current = { start: e4.currentTarget.selectionStart, end: e4.currentTarget.selectionEnd });
    }, [D2, K2, q2]), J2 = (0, u.useCallback)((e4) => {
      I2?.(e4), X2.current && (e4.currentTarget.selectionStart = X2.current.start ?? e4.currentTarget.value?.length, e4.currentTarget.selectionEnd = X2.current.end ?? e4.currentTarget.selectionStart);
    }, [I2]), ee2 = (0, u.useCallback)((e4) => {
      if (e4.nativeEvent.isComposing) return;
      !(function(e6, i4) {
        if (null == e6.key) return true;
        let s4 = e6.ctrlKey || e6.altKey || e6.metaKey;
        return 1 !== e6.key.length || !!s4 || i4(e6.key);
      })(e4, N2) && e4.preventDefault();
      let i3 = ei2(e4) * l2, s3 = { ArrowUp: () => V2(i3), ArrowDown: () => Q2(i3), Home: () => D2(t2), End: () => D2(n2) }[e4.key];
      s3 && (e4.preventDefault(), s3(e4));
    }, [N2, l2, V2, Q2, D2, t2, n2]), ei2 = (e4) => {
      let i3 = 1;
      return (e4.metaKey || e4.ctrlKey) && (i3 = 0.1), e4.shiftKey && (i3 = 10), i3;
    }, es2 = (0, u.useMemo)(() => {
      let e4 = M2?.(T2.value);
      return null != e4 ? e4 : T2.value.toString() || void 0;
    }, [T2.value, M2]), er2 = (0, u.useCallback)(() => {
      let e4 = T2.value;
      "" === T2.value || (/^[eE]/.test(T2.value.toString()) ? T2.setValue("") : (T2.valueAsNumber < t2 && (e4 = t2), T2.valueAsNumber > n2 && (e4 = n2), T2.cast(e4)));
    }, [T2, n2, t2]), et2 = (0, u.useCallback)(() => {
      F2(false), s2 && er2();
    }, [s2, F2, er2]), en2 = (0, u.useCallback)(() => {
      i2 && requestAnimationFrame(() => {
        W2.current?.focus();
      });
    }, [i2]), el2 = (0, u.useCallback)((e4) => {
      e4.preventDefault(), Z2.up(), en2();
    }, [en2, Z2]), ea2 = (0, u.useCallback)((e4) => {
      e4.preventDefault(), Z2.down(), en2();
    }, [en2, Z2]);
    (0, ez.f)(() => W2.current, "wheel", (e4) => {
      let i3 = (W2.current?.ownerDocument ?? document).activeElement === W2.current;
      if (!h2 || !i3) return;
      e4.preventDefault();
      let s3 = ei2(e4) * l2, r3 = Math.sign(e4.deltaY);
      -1 === r3 ? V2(s3) : 1 === r3 && Q2(s3);
    }, { passive: false });
    let eo2 = (0, u.useCallback)((e4 = {}, i3 = null) => {
      let s3 = o2 || r2 && T2.isAtMax;
      return { ...e4, ref: (0, eF.Y)(i3, H2), role: "button", tabIndex: -1, onPointerDown: (0, eG.c)(e4.onPointerDown, (e6) => {
        0 !== e6.button || s3 || el2(e6);
      }), onPointerLeave: (0, eG.c)(e4.onPointerLeave, Z2.stop), onPointerUp: (0, eG.c)(e4.onPointerUp, Z2.stop), disabled: s3, "aria-disabled": (0, eW.p)(s3) };
    }, [T2.isAtMax, r2, el2, Z2.stop, o2]), ed2 = (0, u.useCallback)((e4 = {}, i3 = null) => {
      let s3 = o2 || r2 && T2.isAtMin;
      return { ...e4, ref: (0, eF.Y)(i3, B2), role: "button", tabIndex: -1, onPointerDown: (0, eG.c)(e4.onPointerDown, (e6) => {
        0 !== e6.button || s3 || ea2(e6);
      }), onPointerLeave: (0, eG.c)(e4.onPointerLeave, Z2.stop), onPointerUp: (0, eG.c)(e4.onPointerUp, Z2.stop), disabled: s3, "aria-disabled": (0, eW.p)(s3) };
    }, [T2.isAtMin, r2, ea2, Z2.stop, o2]), ec2 = (0, u.useCallback)((e4 = {}, i3 = null) => ({ name: g2, inputMode: p2, type: "text", pattern: f2, "aria-labelledby": A2, "aria-label": b2, "aria-describedby": v2, id: x2, disabled: o2, role: "spinbutton", ...e4, readOnly: e4.readOnly ?? a2, "aria-readonly": e4.readOnly ?? a2, "aria-required": e4.required ?? d2, required: e4.required ?? d2, ref: (0, eF.Y)(W2, i3), value: Y2(T2.value), "aria-valuemin": t2, "aria-valuemax": n2, "aria-valuenow": Number.isNaN(T2.valueAsNumber) ? void 0 : T2.valueAsNumber, "aria-invalid": (0, eW.p)(c2 ?? T2.isOutOfRange), "aria-valuetext": es2, autoComplete: "off", autoCorrect: "off", onChange: (0, eG.c)(e4.onChange, $2), onKeyDown: (0, eG.c)(e4.onKeyDown, ee2), onFocus: (0, eG.c)(e4.onFocus, J2, () => F2(true)), onBlur: (0, eG.c)(e4.onBlur, P2, et2) }), [g2, p2, f2, A2, b2, Y2, v2, x2, o2, d2, a2, c2, T2.value, T2.valueAsNumber, T2.isOutOfRange, t2, n2, es2, $2, ee2, J2, P2, et2]);
    return { value: Y2(T2.value), valueAsNumber: T2.valueAsNumber, isFocused: z2, isDisabled: o2, isReadOnly: a2, getIncrementButtonProps: eo2, getDecrementButtonProps: ed2, getInputProps: ec2, htmlProps: E2 };
  }
  e.s(["f", 0, eK], 650097);
  let eq = ({ value: e2, setValue: i2, min: s2 = 1, max: t2, step: n2 = 1, decrementTooltip: l2, incrementTooltip: a2, isDecrementTooltipDisabled: o2 = true, isIncrementTooltipDisabled: d2 = true, isDisabled: c2 = false, isInputReadOnly: u2 = false, inputMaxW: f2, containerW: p2 }) => {
    let { getInputProps: h2, getIncrementButtonProps: x2, getDecrementButtonProps: m2 } = eK({ step: n2, min: s2, max: t2, value: e2, onChange: (e4) => {
      let r2 = Number(e4);
      isNaN(r2) || r2 < s2 || "number" == typeof t2 && r2 > t2 || i2(r2);
    }, isDisabled: c2 });
    return (0, r.jsxs)(Y.f, { w: p2, children: [(0, r.jsx)(eP.f, { label: l2, isDisabled: o2, hasArrow: true, placement: "top", children: (0, r.jsx)(eI.f, { ...m2(), isDisabled: c2, "aria-label": N.X._({ id: "JvTdAL" }), icon: (0, r.jsx)(en.f, { icon: er.qw }), rounded: "md", variant: "plain" }) }), (0, r.jsx)(z.f, { ...h2(), maxW: f2, px: 0, textAlign: "center", isReadOnly: u2 }), (0, r.jsx)(eP.f, { label: a2, isDisabled: d2, hasArrow: true, placement: "top", children: (0, r.jsx)(eI.f, { ...x2(), "aria-label": N.X._({ id: "kdkZBD" }), icon: (0, r.jsx)(en.f, { icon: er.$E }), rounded: "md", variant: "plain" }) })] });
  };
  e.i(144786);
  var eY = e.i(876247), eV = e.i(464492), eQ = ((i = {}).UPSELL_MODAL_BUSINESS = "upsell-modal-business", i.MANAGE_SEATS = "manage-seats", i);
  let eZ = (e2) => `/contact-sales?form_source=${e2}`;
  e.s(["f", () => eQ, "j", 0, eZ], 99243);
  var e$ = e.i(682567), eJ = e.i(946840), e0 = e.i(640806), e1 = e.i(282729), e3 = e.i(511860);
  let e5 = ({ isOpen: e2, onClose: i2 }) => {
    let { subscription: s2 } = (0, g.l)(), t2 = (0, p.S)("pendingSubscriptionUpgrades"), l2 = (0, u.useRef)(null), [a2, o2] = (0, u.useState)(null), [f2, h2] = (0, u.useState)(false), { attemptSeatUpdate: x2, loading: m2 } = (0, e$.f)();
    (0, u.useEffect)(() => () => l2.current?.abort(), []);
    let [j2, b2] = (0, u.useState)();
    (0, u.useEffect)(() => {
      void 0 === j2 && b2(s2);
    }, [s2, j2]);
    let y2 = (0, O.f)(), { user: C2 } = (0, X.G)(), _2 = (0, w.w)(s2), S2 = (0, w.C)(y2), k2 = y2?.invitations?.length ?? 0, E2 = y2?.memberCount ?? 0, [I2, P2] = (0, u.useState)(0), [N2, T2] = (0, u.useState)(0), { blockSubscriptionUpdates: L2, blockPayments: U2 } = (0, v.U)(), [z2, F2] = (0, u.useState)(false), [G2, W2] = (0, u.useState)(0), H2 = (0, R.f)();
    (0, u.useEffect)(() => {
      e2 && 0 === I2 && (P2(_2), T2(_2));
    }, [I2, _2, e2]);
    let [B2, { loading: K2 }] = (0, M.hd)({ refetchQueries: ["GetWorkspace", "GetWorkspaceSubscription"], ...t2 ? {} : { optimisticResponse: (e4) => ({ updateSubscriptionSeats: { __typename: "WorkspaceSubscription", id: s2.id, products: (s2?.products ?? []).map((i3) => ({ __typename: "SubscriptionProduct", id: i3.id, key: i3.key, units: e4.newSeatCount })), lastUpdateAttempt: s2?.lastUpdateAttempt ?? void 0 } }) } }), { data: q2, previousData: Y2, loading: V2 } = (0, M.hE)({ variables: { subscriptionId: s2?.id || "", newProductPriceId: s2?.products?.[0]?.productPrice?.id || "", newSeatCount: N2 }, fetchPolicy: "cache-first" }), Q2 = (0, A.v)(y2), Z2 = (0, w.n)(Q2), $2 = (0, w.l)(y2), J2 = (0, w.N)(y2, s2), ee2 = (V2 ? Y2 : q2)?.previewSubscriptionUpdate === null || N2 > J2, ei2 = N2 - I2, es2 = Math.abs(ei2), er2 = q2?.previewSubscriptionUpdate?.amountDue ?? 0, et2 = L2 || U2 && er2 > 0, en2 = 0 === ei2 || V2 || et2 || N2 < $2 || N2 > J2 || (0, eJ.O)(s2), { addToSelectedItems: el2, handleInvite: ea2, getEmailBlockingReason: eo2, inputValue: ed2, loading: ec2, setInputValue: eu2, onRemoveClick: eh2, selectedEmails: ex2, validEmailCount: em2, showPaymentBlockedAlert: ej2, seatUpdateErrorCode: eg2, seatUpdateComplete: ev2, resetPanelState: eI2, role: eP2, setRole: eR2, reauthenticationOpen: eN2, closeReauthentication: eM2 } = (0, e1.r)({ workspace: y2, modalSource: "manage_seats_modal", onInviteComplete: i2 }), eT2 = (0, u.useCallback)(() => {
      l2.current?.abort(), o2(null), h2(false), eI2(), i2();
    }, [i2, eI2]), eD2 = async () => {
      if (y2?.id && s2) try {
        if (en2) throw Error("Cannot update seats because it is disabled");
        if (t2) {
          o2(null), h2(false), l2.current?.abort(), l2.current = new AbortController();
          let e4 = await x2({ workspace: y2, subscription: s2, newSeatCount: N2, signal: l2.current.signal, eventProperties: { modal_source: "manage_seats_modal" } });
          if ("aborted" === e4.kind) return;
          if (h2(true), "error" === e4.kind) return void o2(e4.errorCode);
          "success" === e4.kind && (W2(ei2), ei2 > 0 ? F2(true) : eT2());
          return;
        }
        await B2({ variables: { workspaceId: y2.id, newSeatCount: N2 }, refetchQueries: ["GetWorkspace", "GetWorkspaceSubscription"], update: (e4) => {
          e4.evict({ fieldName: "previewSubscriptionUpdate" }), e4.gc();
        }, onCompleted: () => {
          W2(ei2), F2(true), ei2 <= 0 && eT2();
        } });
      } catch (i3) {
        console.error("Failed to update seats:", i3);
        let e4 = (0, eV.O)({ error: i3 });
        H2({ title: ei2 > 0 ? (0, r.jsx)(c.O, { id: "jCzaWM" }) : (0, r.jsx)(c.O, { id: "heWm9L" }), ..."unknown" !== e4 ? { description: (0, r.jsx)(eV.j, { errorCode: e4 }) } : {}, status: "error", duration: 5e3, isClosable: true });
      }
    };
    return (0, r.jsxs)(eC.n, { isOpen: e2, onClose: eT2, size: "lg", isCentered: true, trapFocus: false, children: [(0, r.jsx)(ek.f, {}), (0, r.jsxs)(ew.f, { rounded: "3xl", children: [(0, r.jsx)(eS.f, { pb: 0, mb: 0, children: z2 ? (0, r.jsx)(c.O, { id: "fha1Wo" }) : (0, r.jsx)(c.O, { id: "_FZbpz" }) }), (0, r.jsx)(eO.f, { top: 3 }), (0, r.jsx)(e_.f, { px: 6, pb: 6, pt: 4, children: z2 ? (0, r.jsxs)(eE.f, { spacing: 4, align: "stretch", children: [(0, r.jsxs)(ef.f, { status: "success", borderRadius: "lg", children: [(0, r.jsx)(eb.f, {}), (0, r.jsx)(c.O, { id: "oSSaHj", values: { purchasedSeatsCount: G2 } })] }), S2 && (0, r.jsxs)(ef.f, { status: "info", borderRadius: "lg", children: [(0, r.jsx)(eb.f, { alignSelf: "center" }), (0, r.jsxs)(D.f, { children: [(0, r.jsx)(eA.f, { fontSize: "sm", children: (0, r.jsx)(c.O, { id: "ZAFWhz" }) }), (0, r.jsx)(ep.f, { fontSize: "sm", children: (0, r.jsx)(c.O, { id: "OE9ukl" }) })] })] }), (0, r.jsx)(e1.t, { selectedEmails: ex2, inputValue: ed2, setInputValue: eu2, onRemoveClick: eh2, addToSelectedItems: el2, validEmailCount: em2, getEmailBlockingReason: eo2, role: eP2, onRoleChange: eR2, isRoleDisabled: ec2 }), (0, r.jsx)(e1.Q, { onConfirm: ea2, onCancel: eT2, validMemberCount: em2, role: eP2, loading: ec2, showPaymentBlockedAlert: ej2, seatUpdateErrorCode: eg2, seatUpdateComplete: ev2 })] }) : (0, r.jsxs)(eE.f, { spacing: 4, align: "stretch", children: [(0, r.jsxs)(eE.f, { alignItems: "start", spacing: 2, children: [(0, r.jsx)(d.f, { fontSize: "sm", fontWeight: "bold", color: "gray.900", children: (0, r.jsx)(c.O, { id: "W1Gmsb" }) }), (0, r.jsx)(eq, { value: N2, setValue: T2, step: 1, inputMaxW: 16, decrementTooltip: N2 === Z2 ? (0, r.jsx)(c.O, { id: "1SIn6Z" }) : (0, r.jsx)(c.O, { id: "7NqLJ9" }), isDecrementTooltipDisabled: N2 > E2 + k2 })] }), (0, r.jsx)(ey.f, { in: ei2 > 0 && !ee2, animateOpacity: true, children: (0, r.jsx)(e0.f, { subscription: j2, newSeatCount: N2 }) }), (0, r.jsx)(ey.f, { in: ei2 < 0 || ee2, animateOpacity: true, children: (0, r.jsxs)(ef.f, { status: "info", borderRadius: "lg", children: [(0, r.jsx)(eb.f, {}), ee2 ? (0, r.jsxs)(eE.f, { alignItems: "start", gap: 1, children: [(0, r.jsx)(d.f, { children: (0, r.jsx)(c.O, { id: "1x2rpq", values: { maxTotalSeats: J2 } }) }), (0, r.jsx)(d.f, { children: (0, r.jsx)(c.O, { id: "isES8-" }) })] }) : N2 < Z2 ? (0, r.jsx)(c.O, { id: "57Rq64", values: { minProductSeats: Z2 } }) : N2 < $2 ? (0, r.jsx)(c.O, { id: "7NqLJ9" }) : -1 === ei2 ? (0, r.jsx)(c.O, { id: "60ZO_a", values: { currentInputValue: N2 } }) : (0, r.jsx)(c.O, { id: "KS3FGK", values: { absoluteSeatCountChange: es2, currentInputValue: N2 } })] }) }), et2 && (0, r.jsx)(eY.f, { updateYourBillingInformationReason: (0, r.jsx)(c.O, { id: "Ji_eWH" }) }), (0, r.jsx)(eV.e, { lastUpdateAttempt: s2?.lastUpdateAttempt ?? null, errorCode: a2, updateType: "seat_change", didUserJustTriggerUpdate: t2 && f2 }), ee2 ? (0, r.jsx)(n.f, { variant: "solid", size: "sm", as: "a", href: eZ(eQ.MANAGE_SEATS), children: "Contact Sales" }) : (0, r.jsx)(n.f, { variant: "solid", size: "sm", onClick: eD2, isDisabled: en2, isLoading: K2 || m2, loadingText: ei2 > 1 ? (0, r.jsx)(c.O, { id: "rxD6uy" }) : 1 === ei2 ? (0, r.jsx)(c.O, { id: "_LoAw7" }) : -1 === ei2 ? (0, r.jsx)(c.O, { id: "dyJLUw" }) : (0, r.jsx)(c.O, { id: "_3c9Qw" }), children: ei2 > 1 ? (0, r.jsx)(c.O, { id: "KKc3nd", values: { seatCountChange: ei2 } }) : 1 === ei2 ? (0, r.jsx)(c.O, { id: "_SbUav" }) : 0 === ei2 ? (0, r.jsx)(c.O, { id: "hB01Ly" }) : -1 === ei2 ? (0, r.jsx)(c.O, { id: "C0w95s" }) : (0, r.jsx)(c.O, { id: "7DgREP", values: { absoluteSeatCountChange: es2 } }) })] }) })] }), (0, r.jsx)(e3.f, { isOpen: eN2, onClose: eM2, userEmail: C2?.email || "", workspaceId: y2?.id ?? "" })] });
  };
  e.s(["f", 0, () => {
    let e2 = (0, O.f)(), { subscription: i2 } = (0, g.l)(), { isSalesAssisted: s2 } = (0, v.U)(), { isOpen: t2, onOpen: a2, onClose: o2 } = (0, eg.f)(), u2 = void 0 === i2 || e2?.memberCount === void 0 || e2?.invitations === void 0, f2 = (0, w.h)(e2), p2 = (0, w.w)(i2), h2 = p2 > 0 ? f2 / p2 : 0, x2 = "blue.600";
    return h2 > 0.75 && h2 < 0.9 ? x2 = "orange.500" : h2 >= 0.9 && (x2 = "red.500"), (0, r.jsxs)(D.f, { bg: "gray.100", borderRadius: "lg", p: 4, w: "100%", children: [(0, r.jsxs)(l.f, { justify: "space-between", align: "center", mb: 2, children: [(0, r.jsxs)(l.f, { align: "center", gap: 2, children: [(0, r.jsx)(d.f, { fontSize: "sm", fontWeight: "semibold", color: "gray.900", children: (0, r.jsx)(c.O, { id: "gPBV6E" }) }), !u2 && (0, r.jsxs)(d.f, { fontSize: "sm", fontWeight: "medium", color: "gray.900", children: [f2, "/", p2] })] }), false === s2 && (0, r.jsx)(l.f, { align: "center", gap: 1, children: (0, r.jsx)(n.f, { size: "xs", onClick: () => {
      a2();
    }, children: (0, r.jsx)(c.O, { id: "Su1Rkh" }) }) })] }), u2 ? (0, r.jsx)(ej.f, { minH: 2, w: "100%" }) : (0, r.jsx)(em.f, { value: p2 > 0 ? f2 / p2 * 100 : 0, bg: "spacedust.300", borderRadius: "full", size: "sm", sx: { "& > div[data-progress-track]": { bg: "spacedust.300" }, '& > [role="progressbar"]': { bg: x2 } } }), s2 && (0, r.jsx)(d.f, { fontSize: "xs", color: "gray.600", mt: 2, children: (0, r.jsx)(c.O, { id: "1uwqNZ", values: { GAMMA_PROPER_NOUN: ev.Wk } }) }), t2 && (0, r.jsx)(e5, { isOpen: t2, onClose: o2 })] });
  }], 18530), e.i(527814);
}, 905377, (e) => {
  "use strict";
  var i = e.i(455784);
  e.i(185340);
  var s = e.i(976154), r = e.i(493735), t = e.i(842368);
  let n = (e2) => e2?.createdTime || "", l = (e2) => {
    let i2 = n(e2);
    return i2 ? Math.floor((Date.now() - new Date(i2).getTime()) / 864e5) : null;
  }, a = (e2) => e2?.products?.[0]?.productPrice?.frequencyUnit, o = (e2) => e2?.products?.[0]?.units ?? 0, d = (e2) => (e2?.memberCount ?? 0) + (e2?.invitations?.length ?? 0), c = (e2) => e2 ? r.H[e2].minSeats ?? r.L : r.L;
  e.s(["P", 0, (e2, i2) => `${e2 ?? ""} ${i2 ? `(${i2})` : ""}`, "B", 0, (e2) => !!e2?.expirationTime && /* @__PURE__ */ new Date() > new Date(e2?.expirationTime), "e", 0, (e2, i2) => !!e2 && !!i2 && !e2.has(i2), "I", 0, (e2) => !!e2 && "send_invoice" !== e2.collectionMethod && !!e2.pausedUntilTime && /* @__PURE__ */ new Date() < new Date(e2.pausedUntilTime), "p", 0, (e2) => {
    if (!e2 || "send_invoice" === e2.collectionMethod || !e2.pausedUntilTime || !e2.nextBillingTime) return false;
    let i2 = /* @__PURE__ */ new Date();
    return new Date(e2.nextBillingTime) <= i2 && i2 < new Date(e2.pausedUntilTime);
  }, "W", 0, (e2) => {
    let i2 = e2?.ssoOrganization;
    return i2?.ssoActivatedTime ? new Set(i2.emailDomains.map((e3) => e3.emailDomain)) : null;
  }, "Y", 0, (e2) => {
    if (!e2?.managedByUser) return "";
    let { displayName: i2, email: s2 } = e2.managedByUser;
    return `${i2} (${s2})`;
  }, "N", 0, (e2, i2, s2) => {
    let n2 = s2 ?? (0, t.v)(e2), l2 = (n2 && r.H[n2].maxSeats) ?? r.P, a2 = o(i2);
    return Math.min(l2, Math.max(r.z, 2 * a2));
  }, "l", 0, (e2, i2) => Math.max(c(i2 ?? (0, t.v)(e2)), d(e2)), "n", 0, c, "w", 0, o, "h", 0, d, "A", 0, (e2) => e2?.nextBillingTime || "", "S", 0, (e2) => {
    let i2 = e2?.scheduledUpdate;
    if (!i2 || i2.updateType !== s.$p.Downgrade) return null;
    let t2 = i2.productPrice?.product, n2 = i2.productPrice?.frequencyUnit;
    return t2 && n2 && r.$.includes(t2.key) ? { id: i2.id, targetProductKey: t2.key, targetInterval: n2, effectiveDate: new Date(i2.scheduledUpdateTime) } : null;
  }, "T", 0, n, "k", 0, a, "f", 0, (e2, i2) => {
    if (!e2) return {};
    let s2 = (0, t.v)(e2), r2 = a(i2);
    return { workspaceId: e2?.id, currentProduct: s2 ?? "free", current_plan: s2 ? (0, t.h)(s2, r2) : null, subscription_tenure_days: i2 ? l(i2) : null, numWorkspaceMembers: e2?.memberCount };
  }, "U", 0, l, "V", 0, (e2) => !!e2?.cancellationRequestedTime, "O", 0, (e2, s2, r2) => {
    if (!s2 || !e2 || !r2) return false;
    let t2 = (0, i.extractEmailDomain)(e2);
    return !!(t2 && r2.has(t2));
  }, "C", 0, (e2) => {
    let i2 = e2?.workspaceSettings?.ssoJoinMode;
    return i2 === s.d4.DirectoryGroup || !!e2?.ssoOrganization?.directorySyncActivatedTime && i2 === s.d4.AlwaysAdd;
  }]);
}, 818888, (e) => {
  "use strict";
  var i = e.i(191788);
  let s = (e2) => e2.stopPropagation(), r = { onWheel: s, onTouchMove: s }, t = (0, i.createContext)(false);
  e.s(["G", 0, t, "s", 0, r, "H", 0, () => (0, i.useContext)(t) ? { overlayProps: { bg: "transparent" }, contentProps: r } : { overlayProps: {}, contentProps: {} }]);
}, 455784, (e, i, s) => {
  "use strict";
  Object.defineProperty(s, "__esModule", { value: true }), s.sanitize = s.isValidEmailDomain = s.extractEmailDomain = s.PHONE_REGEX = s.VALID_EMAIL_REGEX = s.URL_REGEX = s.HTML_REGEX = void 0, s.HTML_REGEX = /<[^>]*(>|$)/gi;
  let r = "com|net|org|edu|gov|mil|aero|asia|biz|cat|coop|info|int|jobs|mobi|museum|name|post|pro|tel|travel|xxx|app|blog|buzz|click|cloud|club|dev|digital|fun|google|icu|link|live|loan|online|page|shop|site|space|store|tech|top|website|win|work|world|xyz|ac|ad|ae|af|ag|ai|al|am|an|ao|aq|ar|as|at|au|aw|ax|az|ba|bb|bd|be|bf|bg|bh|bi|bj|bm|bn|bo|br|bs|bt|bv|bw|by|bz|ca|cc|cd|cf|cg|ch|ci|ck|cl|cm|cn|co|cr|cs|cu|cv|cx|cy|cz|dd|de|dj|dk|dm|do|dz|ec|ee|eg|eh|er|es|et|eu|fi|fj|fk|fm|fo|fr|ga|gb|gd|ge|gf|gg|gh|gi|gl|gm|gn|gp|gq|gr|gs|gt|gu|gw|gy|hk|hm|hn|hr|ht|hu|id|ie|il|im|in|io|iq|ir|is|it|je|jm|jo|jp|ke|kg|kh|ki|km|kn|kp|kr|kw|ky|kz|la|lb|lc|li|lk|lr|ls|lt|lu|lv|ly|ma|mc|md|me|mg|mh|mk|ml|mm|mn|mo|mp|mq|mr|ms|mt|mu|mv|mw|mx|my|mz|na|nc|ne|nf|ng|ni|nl|no|np|nr|nu|nz|om|pa|pe|pf|pg|ph|pk|pl|pm|pn|pr|ps|pt|pw|py|qa|re|ro|rs|ru|rw|sa|sb|sc|sd|se|sg|sh|si|sj|sk|sl|sm|sn|so|sr|ss|st|su|sv|sx|sy|sz|tc|td|tf|tg|th|tj|tk|tl|tm|tn|to|tp|tr|tt|tv|tw|tz|ua|ug|uk|us|uy|uz|va|vc|ve|vg|vi|vn|vu|wf|ws|ye|yt|yu|za|zm|zw";
  s.URL_REGEX = RegExp(`\\b((?:https?:(?:\\/{1,3}|[a-z0-9%])|[a-z0-9.-]+[.](?:${r})\\/)(?:[^\\s()<>{}[\\]]+|\\([^\\s()]*?\\([^\\s()]+\\)[^\\s()]*?\\)|\\([^\\s]+?\\))+(?:\\([^\\s()]*?\\([^\\s()]+\\)[^\\s()]*?\\)|\\([^\\s]+?\\)|[^\\s\`!()[\\]{};:\\'".,<>?\xAB\xBB""''])|(?:(?<!@)[a-z0-9]+(?:[.-][a-z0-9]+)*[.](?:${r})\\b\\/?(?!@)))`, "gi"), s.VALID_EMAIL_REGEX = /(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/, s.PHONE_REGEX = /(?<!\d)(?:\+\d{1,3}[\s.-]?(?:\(?\d{1,4}\)?[\s.-]?){2,5}\d{1,4}|\(\d{3,5}\)[\s.-]?\d{3}[\s.-]?\d{2,4}(?:[\s.-]?\d{2,4})?)(?!\d)/g;
  let t = /(?<![.\d$€£¥])(?<!\d[,.])\b(\d{1,5}[\s.-]\d{1,5}(?:[\s.-]\d{1,5})+)\b(?![,.]?\d)/g, n = /^(\d{1,2}[.-]\d{1,2}[.-]\d{2,4}|\d{4}[.-]\d{1,2}[.-]\d{1,2})([- ](\d{1,2}[.-]\d{1,2}[.-]\d{2,4}|\d{4}[.-]\d{1,2}[.-]\d{1,2}))?$/;
  s.extractEmailDomain = (e2) => {
    var i2;
    return (null == (i2 = null == e2 ? void 0 : e2.trim().split("@", 2)[1]) ? void 0 : i2.toLowerCase()) || void 0;
  }, s.isValidEmailDomain = (e2) => !!e2 && /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(e2), s.sanitize = (e2) => {
    let i2 = [s.HTML_REGEX, s.URL_REGEX, s.VALID_EMAIL_REGEX, s.PHONE_REGEX];
    if (!e2) return e2;
    let r2 = e2;
    for (let e3 of i2) r2 = r2.replace(e3, "");
    return r2.replace(t, (e3) => n.test(e3) ? e3 : e3.replace(/\D/g, "").length >= 10 ? "" : e3);
  };
}]);
