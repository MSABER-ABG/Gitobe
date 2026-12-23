"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[83447], { 788: (e, t, n) => {
  n.d(t, { i: () => l });
  var r = n(77054);
  class l {
    constructor(e2) {
      this.state = e2, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
    }
    subscribe = (e2) => (this.listeners.add(e2), () => {
      this.listeners.delete(e2);
    });
    getSnapshot = () => this.state;
    setState(e2) {
      if (this.state === e2) return;
      this.state = e2, this.updateTick += 1;
      let t2 = this.updateTick;
      for (let n2 of this.listeners) {
        if (t2 !== this.updateTick) return;
        n2(e2);
      }
    }
    update(e2) {
      for (let t2 in e2) if (!Object.is(this.state[t2], e2[t2])) return void this.setState({ ...this.state, ...e2 });
    }
    set(e2, t2) {
      Object.is(this.state[e2], t2) || this.setState({ ...this.state, [e2]: t2 });
    }
    notifyAll() {
      let e2 = { ...this.state };
      this.setState(e2);
    }
    use(e2, t2, n2, l2) {
      return (0, r.P)(this, e2, t2, n2, l2);
    }
  }
}, 1382: (e, t, n) => {
  n.d(t, { G: () => u, T: () => r });
  let r = (function(e2) {
    return e2.startingStyle = "data-starting-style", e2.endingStyle = "data-ending-style", e2;
  })({}), l = { [r.startingStyle]: "" }, i = { [r.endingStyle]: "" }, u = { transitionStatus: (e2) => "starting" === e2 ? l : "ending" === e2 ? i : null };
}, 2781: (e, t, n) => {
  n.d(t, { K2: () => r, Kd: () => l, uD: () => i, z_: () => u });
  let r = { style: { transition: "none" } }, l = "data-base-ui-click-trigger", i = { fallbackAxisSide: "none" }, u = { clipPath: "inset(50%)", position: "fixed", top: 0, left: 0 };
}, 3252: (e, t, n) => {
  n.d(t, { R1: () => u, cq: () => o });
  var r = n(53239);
  n(80263);
  let l = r.createContext(null), i = r.createContext(null), u = () => r.useContext(l)?.id || null, o = (e2) => {
    let t2 = r.useContext(i);
    return e2 ?? t2;
  };
}, 4377: (e, t, n) => {
  n.d(t, { PT: () => p, VN: () => h, lZ: () => u, v6: () => i });
  var r = n(7712);
  let l = {};
  function i(e2, t2, n2, r2, l2) {
    if (!n2 && !r2 && !l2 && !e2) return o(t2);
    let i2 = o(e2);
    return t2 && (i2 = a(i2, t2)), n2 && (i2 = a(i2, n2)), r2 && (i2 = a(i2, r2)), l2 && (i2 = a(i2, l2)), i2;
  }
  function u(e2) {
    if (0 === e2.length) return l;
    if (1 === e2.length) return o(e2[0]);
    let t2 = o(e2[0]);
    for (let n2 = 1; n2 < e2.length; n2 += 1) t2 = a(t2, e2[n2]);
    return t2;
  }
  function o(e2) {
    return c(e2) ? { ...d(e2, l) } : (function(e3) {
      let t2 = { ...e3 };
      for (let e4 in t2) {
        let n2 = t2[e4];
        s(e4, n2) && (t2[e4] = f(n2));
      }
      return t2;
    })(e2);
  }
  function a(e2, t2) {
    return c(t2) ? d(t2, e2) : (function(e3, t3) {
      if (!t3) return e3;
      for (let n2 in t3) {
        let l2 = t3[n2];
        switch (n2) {
          case "style":
            e3[n2] = (0, r.r)(e3.style, l2);
            break;
          case "className":
            e3[n2] = h(e3.className, l2);
            break;
          default:
            s(n2, l2) ? e3[n2] = (function(e4, t4) {
              return t4 ? e4 ? (...n3) => {
                let r2 = n3[0];
                if (v(r2)) {
                  p(r2);
                  let l4 = t4(...n3);
                  return r2.baseUIHandlerPrevented || e4?.(...n3), l4;
                }
                let l3 = t4(...n3);
                return e4?.(...n3), l3;
              } : f(t4) : e4;
            })(e3[n2], l2) : e3[n2] = l2;
        }
      }
      return e3;
    })(e2, t2);
  }
  function s(e2, t2) {
    let n2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), l2 = e2.charCodeAt(2);
    return 111 === n2 && 110 === r2 && l2 >= 65 && l2 <= 90 && ("function" == typeof t2 || void 0 === t2);
  }
  function c(e2) {
    return "function" == typeof e2;
  }
  function d(e2, t2) {
    return c(e2) ? e2(t2) : e2 ?? l;
  }
  function f(e2) {
    return e2 ? (...t2) => {
      let n2 = t2[0];
      return v(n2) && p(n2), e2(...t2);
    } : e2;
  }
  function p(e2) {
    return e2.preventBaseUIHandler = () => {
      e2.baseUIHandlerPrevented = true;
    }, e2;
  }
  function h(e2, t2) {
    return t2 ? e2 ? t2 + " " + e2 : t2 : e2;
  }
  function v(e2) {
    return null != e2 && "object" == typeof e2 && "nativeEvent" in e2;
  }
}, 6024: (e, t, n) => {
  var r = n(53239), l = n(19840), i = "function" == typeof Object.is ? Object.is : function(e2, t2) {
    return e2 === t2 && (0 !== e2 || 1 / e2 == 1 / t2) || e2 != e2 && t2 != t2;
  }, u = l.useSyncExternalStore, o = r.useRef, a = r.useEffect, s = r.useMemo, c = r.useDebugValue;
  t.useSyncExternalStoreWithSelector = function(e2, t2, n2, r2, l2) {
    var d = o(null);
    if (null === d.current) {
      var f = { hasValue: false, value: null };
      d.current = f;
    } else f = d.current;
    var p = u(e2, (d = s(function() {
      function e3(e4) {
        if (!a2) {
          if (a2 = true, u2 = e4, e4 = r2(e4), void 0 !== l2 && f.hasValue) {
            var t3 = f.value;
            if (l2(t3, e4)) return o2 = t3;
          }
          return o2 = e4;
        }
        if (t3 = o2, i(u2, e4)) return t3;
        var n3 = r2(e4);
        return void 0 !== l2 && l2(t3, n3) ? (u2 = e4, t3) : (u2 = e4, o2 = n3);
      }
      var u2, o2, a2 = false, s2 = void 0 === n2 ? null : n2;
      return [function() {
        return e3(t2());
      }, null === s2 ? void 0 : function() {
        return e3(s2());
      }];
    }, [t2, n2, r2, l2]))[0], d[1]);
    return a(function() {
      f.hasValue = true, f.value = p;
    }, [p]), c(p), p;
  };
}, 7712: (e, t, n) => {
  n.d(t, { r: () => r });
  function r(e2, t2) {
    return e2 && !t2 ? e2 : !e2 && t2 ? t2 : e2 || t2 ? { ...e2, ...t2 } : void 0;
  }
}, 9069: (e, t, n) => {
  n.d(t, { M: () => i, d: () => l });
  var r = n(57577);
  function l(e2, t2, n2, l2) {
    let i2 = false, u = false, o = l2 ?? r.t0;
    return { reason: e2, event: t2 ?? new Event("base-ui"), cancel() {
      i2 = true;
    }, allowPropagation() {
      u = true;
    }, get isCanceled() {
      return i2;
    }, get isPropagationAllowed() {
      return u;
    }, trigger: n2, ...o };
  }
  function i(e2, t2, n2) {
    let l2 = n2 ?? r.t0;
    return { reason: e2, event: t2 ?? new Event("base-ui"), ...l2 };
  }
}, 13459: (e, t, n) => {
  n.d(t, { Q: () => l, a: () => i });
  let r = { clipPath: "inset(50%)", overflow: "hidden", whiteSpace: "nowrap", border: 0, padding: 0, width: 1, height: 1, margin: -1 }, l = { ...r, position: "fixed", top: 0, left: 0 }, i = { ...r, position: "absolute" };
}, 13544: (e, t, n) => {
  n.d(t, { BT: () => l, Ed: () => r, Jd: () => a, RJ: () => u, eR: () => i, il: () => o });
  let r = "data-base-ui-focusable", l = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", i = "ArrowLeft", u = "ArrowRight", o = "ArrowUp", a = "ArrowDown";
}, 14997: (e, t, n) => {
  n.d(t, { o: () => w });
  var r = n(53239), l = n(77054), i = n(89755), u = n(65833), o = n(52353), a = n(46679), s = n(95232), c = n(31029), d = n(54782), f = n(75769), p = n(41581), h = n(44752), v = n(93472), g = n(55365), m = n(29472), y = n(9069), b = n(92819), x = n(32888), E = n(82043), R = n(80263);
  let w = r.forwardRef(function(e2, t2) {
    var n2;
    let { render: w2, className: S, disabled: k = false, id: I, style: M, ...P } = e2, { state: T, disabled: C, setTouched: A, setFocused: O, validationMode: q, validation: j } = (0, f.V$)(), { labelId: D } = (0, h.H)(), V = (0, v.d)(), K = !!(0, m.O)(true), N = (0, s.Ee)(), { filteredItems: F } = (0, s.Dc)(), H = (0, s.dc)(), W = (0, x.j)(), $ = (0, l.P)(N, d.T.required), B = (0, l.P)(N, d.T.disabled), L = (0, l.P)(N, d.T.readOnly), U = (0, l.P)(N, d.T.name), z = (0, l.P)(N, d.T.form), _ = (0, l.P)(N, d.T.selectionMode), X = (0, l.P)(N, d.T.autoHighlight), Y = (0, l.P)(N, d.T.inputProps), G = (0, l.P)(N, d.T.triggerProps), J = (0, l.P)(N, d.T.open), Z = (0, l.P)(N, d.T.mounted), Q = (0, l.P)(N, d.T.selectedValue), ee = (0, l.P)(N, d.T.popupSide), et = (0, l.P)(N, d.T.positionerElement), en = (0, l.P)(N, d.T.id), er = (0, l.P)(N, d.T.inline), el = (0, l.P)(N, d.T.modal), ei = !!X, eu = C || B || k, eo = 0 === F.length, ea = K || er, es = (0, o.e)(I ?? (ea ? void 0 : en)), ec = (n2 = void 0, D ?? n2), ed = K ? p.HH : T, [ef, ep] = r.useState(null), eh = r.useRef(false), ev = r.useRef(null), eg = r.useRef(false), em = "none" === _ && !K, ey = (0, i.K)((e3) => {
      let t3 = K || N.state.inline;
      t3 && !N.state.hasInputValue && N.state.setInputValue("", (0, y.d)(b.dv)), N.update({ inputElement: e3, inputInsidePopup: t3, inputOwnsFormValue: em });
    }), eb = K || !j ? P : j.getValidationProps(P), ex = { ...ed, open: J, disabled: eu, readOnly: L, popupSide: Z && et ? ee : null, listEmpty: eo }, eE = (0, a.o)("input", e2, { state: ex, ref: [t2, N.state.inputRef, ey], props: [Y, G, { type: "text", value: e2.value ?? ef ?? H, "aria-readonly": L || void 0, "aria-required": $ || void 0, "aria-labelledby": ec, disabled: eu, readOnly: L, required: "none" === _ ? $ : void 0, form: z, ...em && U && { name: U }, id: es, onFocus() {
      if (O(true), !er || !eg.current) return;
      eg.current = false;
      let e3 = ev.current;
      null != e3 && Object.hasOwn(N.state.valuesRef.current, e3) && N.state.setIndices({ activeIndex: e3 });
    }, onBlur() {
      A(true), O(false);
      let e3 = N.state.activeIndex;
      if (er && null !== e3 && "always" !== X && (ev.current = e3, eg.current = true, N.state.setIndices({ activeIndex: null })), "onBlur" === q) {
        let e4 = "none" === _ ? H : Q;
        j.commit(e4);
      }
    }, onCompositionStart(e3) {
      u.m0 || (eh.current = true, ep(e3.currentTarget.value));
    }, onCompositionEnd(e3) {
      eh.current = false;
      let t3 = e3.currentTarget.value;
      ep(null), N.state.setInputValue(t3, (0, y.d)(b.pf, e3.nativeEvent));
    }, onChange(e3) {
      let t3 = e3.nativeEvent.inputType, n3 = eh.current || !(!t3 || "insertReplacementText" === t3);
      if (eh.current) {
        let t4 = e3.currentTarget.value;
        ep(t4), "" !== t4 || N.state.openOnInputClick || N.state.inputInsidePopup || N.state.setOpen(false, (0, y.d)(b.qs, e3.nativeEvent));
        let r3 = t4.trim();
        !L && !eu && r3 && n3 && (N.state.setOpen(true, (0, y.d)(b.pf, e3.nativeEvent)), ei || N.state.setIndices({ activeIndex: null, selectedIndex: null, type: N.state.keyboardActiveRef.current ? "keyboard" : "pointer" })), J && null !== N.state.activeIndex && !(ei && "" !== r3) && N.state.setIndices({ activeIndex: null, selectedIndex: null, type: N.state.keyboardActiveRef.current ? "keyboard" : "pointer" });
        return;
      }
      N.state.setInputValue(e3.currentTarget.value, (0, y.d)(b.pf, e3.nativeEvent));
      let r2 = "" === e3.currentTarget.value, l2 = (0, y.d)(b.qs, e3.nativeEvent);
      r2 && !N.state.inputInsidePopup && ("single" === _ && N.state.setSelectedValue(null, l2), N.state.openOnInputClick || N.state.setOpen(false, l2));
      let i2 = e3.currentTarget.value.trim();
      !L && !eu && i2 && n3 && (N.state.setOpen(true, (0, y.d)(b.pf, e3.nativeEvent)), ei || N.state.setIndices({ activeIndex: null, selectedIndex: null, type: N.state.keyboardActiveRef.current ? "keyboard" : "pointer" })), J && null !== N.state.activeIndex && !ei && N.state.setIndices({ activeIndex: null, selectedIndex: null, type: N.state.keyboardActiveRef.current ? "keyboard" : "pointer" });
    }, onKeyDown(e3) {
      if (eu || L || e3.ctrlKey || e3.shiftKey || e3.altKey || e3.metaKey) return;
      N.state.keyboardActiveRef.current = true;
      let t3 = e3.currentTarget, n3 = t3.scrollWidth - t3.clientWidth, r2 = "rtl" === W;
      if ("Home" === e3.key) {
        (0, g.jo)(e3);
        let n4 = u.gm && r2 ? t3.value.length : 0;
        t3.setSelectionRange(n4, n4), t3.scrollLeft = 0;
        return;
      }
      if ("End" === e3.key) {
        (0, g.jo)(e3);
        let l3 = u.gm && r2 ? 0 : t3.value.length;
        t3.setSelectionRange(l3, l3), t3.scrollLeft = r2 ? -n3 : n3;
        return;
      }
      if (!Z && "Escape" === e3.key) {
        let t4 = "multiple" === _ && Array.isArray(Q) ? 0 === Q.length : null === Q, n4 = (0, y.d)(b.jv, e3.nativeEvent);
        N.state.setInputValue("", n4), N.state.setSelectedValue("multiple" === _ ? [] : null, n4), t4 || N.state.inline || n4.isPropagationAllowed || e3.stopPropagation();
        return;
      }
      if (V && "Backspace" === e3.key && "" === t3.value && void 0 === V.highlightedChipIndex && Array.isArray(Q) && Q.length > 0) {
        let t4 = V.chipsRef.current.length, n4 = t4 > 0 ? t4 - 1 : Q.length - 1, r3 = Q.filter((e4, t5) => t5 !== n4);
        N.state.setIndices({ activeIndex: null, selectedIndex: null, type: N.state.keyboardActiveRef.current ? "keyboard" : "pointer" }), N.state.setSelectedValue(r3, (0, y.d)(b.dv, e3.nativeEvent));
        return;
      }
      let l2 = V?.highlightedChipIndex !== void 0, i2 = (function(e4) {
        let t4;
        if (!V) return;
        let { highlightedChipIndex: n4 } = V, r3 = V.chipsRef.current.length, l3 = "rtl" === W, i3 = l3 ? "ArrowRight" : "ArrowLeft";
        if (void 0 !== n4) {
          if (e4.key === i3) e4.preventDefault(), t4 = n4 > 0 ? n4 - 1 : void 0;
          else if (e4.key === (l3 ? "ArrowLeft" : "ArrowRight")) e4.preventDefault(), t4 = n4 < r3 - 1 ? n4 + 1 : void 0;
          else if ("Backspace" === e4.key || "Delete" === e4.key) {
            e4.preventDefault();
            let r4 = n4 >= Q.length - 1 ? Q.length - 2 : n4;
            t4 = r4 >= 0 ? r4 : void 0, N.state.setIndices({ activeIndex: null, selectedIndex: null, type: "keyboard" });
          }
          return t4;
        }
        return e4.key === i3 && (e4.currentTarget.selectionStart ?? 0) === 0 && Q.length > 0 ? (e4.preventDefault(), t4 = r3 > 0 ? r3 - 1 : void 0) : "Backspace" === e4.key && "" === e4.currentTarget.value && Q.length > 0 && (N.state.setIndices({ activeIndex: null, selectedIndex: null, type: "keyboard" }), e4.preventDefault()), t4;
      })(e3);
      if (V?.setHighlightedChipIndex(i2), void 0 !== i2 ? V?.chipsRef.current[i2]?.focus() : l2 && N.state.inputRef.current?.focus(), 229 !== e3.which && "Enter" === e3.key && J) {
        let t4 = N.state.activeIndex, n4 = e3.nativeEvent;
        if (null === t4) {
          if (er) return;
          N.state.setOpen(false, (0, y.d)(b.dv, n4));
          return;
        }
        (0, g.jo)(e3);
        let r3 = N.state.listRef.current[t4];
        r3 && (N.state.selectionEventRef.current = n4, r3.click(), N.state.selectionEventRef.current = null);
      }
    }, onPointerMove() {
      N.state.keyboardActiveRef.current = false;
    }, onPointerDown() {
      N.state.keyboardActiveRef.current = false;
    } }, eb], stateAttributesMapping: c.d }), eR = K ? (0, R.jsx)(f.eZ.Provider, { value: f.er, children: eE }) : eE;
    return (0, R.jsxs)(r.Fragment, { children: [J && (!ea || el) && (0, R.jsx)(E.p, { ref: N.state.startDismissRef }), eR] });
  });
}, 16089: (e, t, n) => {
  n.d(t, { e: () => m });
  var r = n(53239), l = n(37034), i = n(77054), u = n(46679), o = n(93472), a = n(95232), s = n(53344), c = n(24656), d = n(55365), f = n(54782), p = n(9069), h = n(92819), v = n(32888), g = n(80263);
  let m = r.forwardRef(function(e2, t2) {
    let { render: n2, className: m2, style: y, ...b } = e2, x = (0, a.Ee)(), { setHighlightedChipIndex: E, chipsRef: R } = (0, o.d)(), w = (0, v.j)(), S = (0, i.P)(x, f.T.disabled), k = (0, i.P)(x, f.T.readOnly), I = (0, i.P)(x, f.T.selectedValue), { ref: M, index: P } = (0, s.q)(), T = (0, u.o)("div", e2, { ref: [t2, M], state: { disabled: S }, props: [{ tabIndex: -1, "aria-disabled": S || void 0, "aria-readonly": k || void 0, onKeyDown(e3) {
      if (S || k) return;
      let t3 = (function(e4) {
        let t4 = P, n3 = "rtl" === w;
        if (e4.key === (n3 ? "ArrowRight" : "ArrowLeft")) e4.preventDefault(), t4 = P > 0 ? P - 1 : void 0;
        else if (e4.key === (n3 ? "ArrowLeft" : "ArrowRight")) e4.preventDefault(), t4 = P < R.current.length - 1 ? P + 1 : void 0;
        else if ("Backspace" === e4.key || "Delete" === e4.key) {
          let n4 = P >= I.length - 1 ? I.length - 2 : P;
          t4 = n4 >= 0 ? n4 : void 0, (0, d.jo)(e4), x.state.setIndices({ activeIndex: null, selectedIndex: null, type: "keyboard" }), x.state.setSelectedValue(I.filter((e5, t5) => t5 !== P), (0, p.d)(h.dv, e4.nativeEvent));
        } else "Enter" === e4.key || " " === e4.key ? ((0, d.jo)(e4), t4 = void 0) : "ArrowDown" === e4.key || "ArrowUp" === e4.key ? ((0, d.jo)(e4), x.state.setOpen(true, (0, p.d)(h.Dq, e4.nativeEvent)), t4 = void 0) : 1 !== e4.key.length || e4.ctrlKey || e4.metaKey || e4.altKey || (t4 = void 0);
        return t4;
      })(e3);
      l.flushSync(() => {
        E(t3);
      }), void 0 === t3 ? x.state.inputRef.current?.focus() : R.current[t3]?.focus();
    } }, b] }), C = r.useMemo(() => ({ index: P }), [P]);
    return (0, g.jsx)(c.L.Provider, { value: C, children: T });
  });
}, 17608: (e, t, n) => {
  n.d(t, { Q: () => c });
  var r = n(53239), l = n(62554), i = n(96454), u = n(32752), o = n(46679), a = n(1382), s = n(80263);
  let c = r.forwardRef(function(e2, t2) {
    let n2 = e2.keepMounted ?? false, { selected: r2 } = (0, l.b)();
    return n2 || r2 ? (0, s.jsx)(d, { ...e2, ref: t2 }) : null;
  }), d = r.memo(r.forwardRef((e2, t2) => {
    let { render: n2, className: s2, style: c2, keepMounted: d2, ...f } = e2, { selected: p } = (0, l.b)(), h = r.useRef(null), { transitionStatus: v, setMounted: g } = (0, i.$)(p), m = (0, o.o)("span", e2, { ref: [t2, h], state: { selected: p, transitionStatus: v }, props: [{ "aria-hidden": true, children: "\u2714\uFE0F" }, f], stateAttributesMapping: a.G });
    return (0, u.v)({ open: p, ref: h, onComplete() {
      p || g(false);
    } }), m;
  }));
}, 21614: (e, t, n) => {
  n.d(t, { j: () => i });
  var r = n(53239);
  let l = {};
  function i(e2, t2) {
    let n2 = r.useRef(l);
    return n2.current === l && (n2.current = e2(t2)), n2;
  }
}, 22465: (e, t, n) => {
  n.d(t, { p: () => s });
  var r = n(53239), l = n(77054), i = n(95232), u = n(78996), o = n(54782), a = n(80263);
  function s(e2) {
    let { children: t2, placeholder: n2 } = e2, s2 = (0, i.Ee)(), c = (0, l.P)(s2, o.T.itemToStringLabel), d = (0, l.P)(s2, o.T.selectedValue), f = (0, l.P)(s2, o.T.items), p = "multiple" === (0, l.P)(s2, o.T.selectionMode), h = (0, l.P)(s2, o.T.hasSelectedValue), v = (0, l.P)(s2, o.T.hasNullItemLabel, !h && null != n2 && null == t2), g = null;
    return g = "function" == typeof t2 ? t2(d) : null != t2 ? t2 : h || null == n2 || v ? p && Array.isArray(d) ? (0, u.u)(d, f, c) : (0, u.Md)(d, f, c) : n2, (0, a.jsx)(r.Fragment, { children: g });
  }
}, 24656: (e, t, n) => {
  n.d(t, { L: () => i, U: () => u });
  var r = n(38878), l = n(53239);
  let i = l.createContext(void 0);
  function u() {
    let e2 = l.useContext(i);
    if (!e2) throw Error((0, r.A)(17));
    return e2;
  }
}, 24679: (e, t, n) => {
  n.d(t, { M: () => l });
  var r = n(38878);
  let l = (e2, t2, n2, l2, i, u, ...o) => {
    let a;
    if (o.length > 0) throw Error((0, r.A)(1));
    if (e2 && t2 && n2 && l2 && i && u) a = (r2, o2, a2, s) => {
      let c = e2(r2, o2, a2, s), d = t2(r2, o2, a2, s), f = n2(r2, o2, a2, s);
      return u(c, d, f, l2(r2, o2, a2, s), i(r2, o2, a2, s), o2, a2, s);
    };
    else if (e2 && t2 && n2 && l2 && i) a = (r2, u2, o2, a2) => {
      let s = e2(r2, u2, o2, a2), c = t2(r2, u2, o2, a2);
      return i(s, c, n2(r2, u2, o2, a2), l2(r2, u2, o2, a2), u2, o2, a2);
    };
    else if (e2 && t2 && n2 && l2) a = (r2, i2, u2, o2) => {
      let a2 = e2(r2, i2, u2, o2);
      return l2(a2, t2(r2, i2, u2, o2), n2(r2, i2, u2, o2), i2, u2, o2);
    };
    else if (e2 && t2 && n2) a = (r2, l3, i2, u2) => n2(e2(r2, l3, i2, u2), t2(r2, l3, i2, u2), l3, i2, u2);
    else if (e2 && t2) a = (n3, r2, l3, i2) => t2(e2(n3, r2, l3, i2), r2, l3, i2);
    else if (e2) a = e2;
    else throw Error("Missing arguments");
    return a;
  };
}, 25479: (e, t, n) => {
  n.d(t, { R: () => r });
  function r(e2) {
    return e2?.ownerDocument || document;
  }
}, 28088: (e, t, n) => {
  n.d(t, { K: () => o, N: () => a });
  var r = n(21614), l = n(94951);
  globalThis.requestAnimationFrame;
  class i {
    callbacks = [];
    callbacksCount = 0;
    nextId = 1;
    startId = 1;
    isScheduled = false;
    tick = (e2) => {
      this.isScheduled = false;
      let t2 = this.callbacks, n2 = this.callbacksCount;
      if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n2 > 0) for (let n3 = 0; n3 < t2.length; n3 += 1) t2[n3]?.(e2);
    };
    request(e2) {
      let t2 = this.nextId;
      return this.nextId += 1, this.callbacks.push(e2), this.callbacksCount += 1, this.isScheduled || (requestAnimationFrame(this.tick), this.isScheduled = true), t2;
    }
    cancel(e2) {
      let t2 = e2 - this.startId;
      t2 < 0 || t2 >= this.callbacks.length || (this.callbacks[t2] = null, this.callbacksCount -= 1);
    }
  }
  let u = new i();
  class o {
    static create() {
      return new o();
    }
    static request(e2) {
      return u.request(e2);
    }
    static cancel(e2) {
      return u.cancel(e2);
    }
    currentId = null;
    request(e2) {
      this.cancel(), this.currentId = u.request(() => {
        this.currentId = null, e2();
      });
    }
    cancel = () => {
      null !== this.currentId && (u.cancel(this.currentId), this.currentId = null);
    };
    disposeEffect = () => this.cancel;
  }
  function a() {
    let e2 = (0, r.j)(o.create).current;
    return (0, l.y)(e2.disposeEffect), e2;
  }
}, 29472: (e, t, n) => {
  n.d(t, { O: () => u, Z: () => i });
  var r = n(38878), l = n(53239);
  let i = l.createContext(void 0);
  function u(e2) {
    let t2 = l.useContext(i);
    if (void 0 === t2 && !e2) throw Error((0, r.A)(21));
    return t2;
  }
}, 31029: (e, t, n) => {
  n.d(t, { d: () => i });
  var r = n(41116), l = n(41581);
  let i = { ...r.jL, ...l.dc, popupSide: (e2) => e2 ? { "data-popup-side": e2 } : null, listEmpty: (e2) => e2 ? { "data-list-empty": "" } : null };
}, 31130: (e, t, n) => {
  n.d(t, { B: () => o });
  var r = n(53239), l = n(41615);
  let i = 0, u = l.X.useId;
  function o(e2, t2) {
    if (void 0 !== u) {
      let n2 = u();
      return e2 ?? (t2 ? `${t2}-${n2}` : n2);
    }
    return (function(e3, t3 = "mui") {
      let [n2, l2] = r.useState(e3), u2 = e3 || n2;
      return r.useEffect(() => {
        null == n2 && (i += 1, l2(`${t3}-${i}`));
      }, [n2, t3]), u2;
    })(e2, t2);
  }
}, 32752: (e, t, n) => {
  n.d(t, { v: () => s });
  var r = n(53239), l = n(89755), i = n(37034), u = n(28088), o = n(79052), a = n(1382);
  function s(e2) {
    let { enabled: t2 = true, open: n2, ref: s2, onComplete: c } = e2, d = (0, l.K)(c), f = (function(e3, t3 = false, n3 = true) {
      let r2 = (0, u.N)();
      return (0, l.K)((l2, u2 = null) => {
        r2.cancel();
        let s3 = (0, o.q)(e3);
        if (null == s3) return;
        let c2 = () => {
          i.flushSync(l2);
        };
        if ("function" != typeof s3.getAnimations || globalThis.BASE_UI_ANIMATIONS_DISABLED) return void l2();
        function d2() {
          Promise.all(s3.getAnimations().map((e4) => e4.finished)).then(() => {
            u2?.aborted || c2();
          }).catch(() => {
            if (n3) {
              u2?.aborted || c2();
              return;
            }
            let e4 = s3.getAnimations();
            !u2?.aborted && e4.length > 0 && e4.some((e5) => e5.pending || "finished" !== e5.playState) && d2();
          });
        }
        if (t3) {
          let e4 = a.T.startingStyle;
          if (!s3.hasAttribute(e4)) return void r2.request(d2);
          let t4 = new MutationObserver(() => {
            s3.hasAttribute(e4) || (t4.disconnect(), d2());
          });
          return t4.observe(s3, { attributes: true, attributeFilter: [e4] }), void u2?.addEventListener("abort", () => t4.disconnect(), { once: true });
        }
        r2.request(d2);
      });
    })(s2, n2, false);
    r.useEffect(() => {
      if (!t2) return;
      let e3 = new AbortController();
      return f(d, e3.signal), () => {
        e3.abort();
      };
    }, [t2, n2, d, f]);
  }
}, 32888: (e, t, n) => {
  n.d(t, { j: () => i });
  var r = n(53239);
  let l = r.createContext(void 0);
  function i() {
    let e2 = r.useContext(l);
    return e2?.direction ?? "ltr";
  }
}, 36061: (e, t, n) => {
  n.d(t, { o: () => L });
  var r = n(53239), l = n(77054), i = n(66875), u = n(89755), o = n(85361), a = n(95232), s = n(29472), c = n(54411), d = n(25479), f = n(57229), p = n(66961), h = n(72206), v = n(3252), g = n(53551), m = n(53563), y = n(32888);
  let b = (e2) => ({ name: "arrow", options: e2, async fn(t2) {
    let { x: n2, y: r2, placement: l2, rects: i2, platform: u2, elements: o2, middlewareData: a2 } = t2, { element: s2, padding: d2 = 0, offsetParent: f2 = "real" } = (0, c._3)(e2, t2) || {};
    if (null == s2) return {};
    let p2 = (0, c.nI)(d2), h2 = { x: n2, y: r2 }, v2 = (0, c.Dz)(l2), g2 = (0, c.sq)(v2), m2 = await u2.getDimensions(s2), y2 = "y" === v2, b2 = y2 ? "clientHeight" : "clientWidth", x2 = i2.reference[g2] + i2.reference[v2] - h2[v2] - i2.floating[g2], E2 = h2[v2] - i2.reference[v2], R2 = "real" === f2 ? await u2.getOffsetParent?.(s2) : o2.floating, w2 = o2.floating[b2] || i2.floating[g2];
    w2 && await u2.isElement?.(R2) || (w2 = o2.floating[b2] || i2.floating[g2]);
    let S2 = w2 / 2 - m2[g2] / 2 - 1, k2 = Math.min(p2[y2 ? "top" : "left"], S2), I2 = Math.min(p2[y2 ? "bottom" : "right"], S2), M2 = w2 - m2[g2] - I2, P2 = w2 / 2 - m2[g2] / 2 + (x2 / 2 - E2 / 2), T2 = (0, c.qE)(k2, P2, M2), C2 = !a2.arrow && null != (0, c.Sg)(l2) && P2 !== T2 && i2.reference[g2] / 2 - (P2 < k2 ? k2 : I2) - m2[g2] / 2 < 0, A2 = C2 ? P2 < k2 ? P2 - k2 : P2 - M2 : 0;
    return { [v2]: h2[v2] + A2, data: { [v2]: T2, centerOffset: P2 - T2 - A2, ...C2 && { alignmentOffset: A2 } }, reset: C2 };
  } }), x = (e2, t2) => ({ ...b(e2), options: [e2, t2] }), E = { name: "hide", async fn(e2) {
    let { width: t2, height: n2, x: r2, y: l2 } = e2.rects.reference, i2 = await (0, h.jD)().fn(e2);
    return { data: { referenceHidden: i2.data?.referenceHidden || 0 === t2 && 0 === n2 && 0 === r2 && 0 === l2 } };
  } }, R = { sideX: "left", sideY: "top" };
  function w(e2, t2, n2) {
    let r2 = "inline-start" === e2 || "inline-end" === e2;
    return { top: "top", right: r2 ? n2 ? "inline-start" : "inline-end" : "right", bottom: "bottom", left: r2 ? n2 ? "inline-end" : "inline-start" : "left" }[t2];
  }
  function S(e2, t2, n2) {
    let { rects: r2, placement: l2 } = e2;
    return { side: w(t2, (0, c.C0)(l2), n2), align: (0, c.Sg)(l2) || "center", anchor: { width: r2.reference.width, height: r2.reference.height }, positioner: { width: r2.floating.width, height: r2.floating.height } };
  }
  function k(e2) {
    return null != e2 && "current" in e2;
  }
  var I = n(69652), M = n(2781), P = n(54782), T = n(80263);
  let C = r.forwardRef(function(e2, t2) {
    let n2, { cutout: r2, ...l2 } = e2;
    if (r2) {
      let e3 = r2.getBoundingClientRect();
      n2 = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e3.left}px ${e3.top}px,${e3.left}px ${e3.bottom}px,${e3.right}px ${e3.bottom}px,${e3.right}px ${e3.top}px,${e3.left}px ${e3.top}px)`;
    }
    return (0, T.jsx)("div", { ref: t2, role: "presentation", "data-base-ui-inert": "", ...l2, style: { position: "fixed", inset: 0, userSelect: "none", WebkitUserSelect: "none", clipPath: n2 } });
  });
  var A = n(41116), O = n(46679), q = n(82541), j = n(82845), D = n(65833), V = n(36066), K = n(28088), N = n(57577);
  let F = {}, H = {}, W = "";
  class $ {
    lockCount = 0;
    restore = null;
    timeoutLock = V.E.create();
    timeoutUnlock = V.E.create();
    acquire(e2) {
      return this.lockCount += 1, 1 === this.lockCount && null === this.restore && this.timeoutLock.start(0, () => this.lock(e2)), this.release;
    }
    release = () => {
      this.lockCount -= 1, 0 === this.lockCount && this.restore && this.timeoutUnlock.start(0, this.unlock);
    };
    unlock = () => {
      0 === this.lockCount && this.restore && (this.restore?.(), this.restore = null);
    };
    lock(e2) {
      if (0 === this.lockCount || null !== this.restore) return;
      let t2 = (0, d.R)(e2).documentElement, n2 = (0, f.zk)(t2).getComputedStyle(t2).overflowY;
      if ("hidden" === n2 || "clip" === n2) {
        this.restore = N.tE;
        return;
      }
      let r2 = D.un || !(function(e3) {
        if ("undefined" == typeof document) return false;
        let t3 = (0, d.R)(e3);
        return (0, f.zk)(t3).innerWidth - t3.documentElement.clientWidth > 0;
      })(e2);
      this.restore = r2 ? (function(e3) {
        let t3 = (0, d.R)(e3), n3 = t3.documentElement, r3 = t3.body, l2 = (0, f.ZU)(n3) ? n3 : r3, i2 = { overflowY: l2.style.overflowY, overflowX: l2.style.overflowX };
        return Object.assign(l2.style, { overflowY: "hidden", overflowX: "hidden" }), () => {
          Object.assign(l2.style, i2);
        };
      })(e2) : (function(e3) {
        let t3 = (0, d.R)(e3), n3 = t3.documentElement, r3 = t3.body, l2 = (0, f.zk)(n3), i2 = 0, u2 = 0, o2 = false, a2 = K.K.create();
        if (D.Tc && (l2.visualViewport?.scale ?? 1) !== 1) return () => {
        };
        function s2() {
          let t4 = l2.getComputedStyle(n3), a3 = l2.getComputedStyle(r3), s3 = (t4.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
          i2 = n3.scrollTop, u2 = n3.scrollLeft, F = { scrollbarGutter: n3.style.scrollbarGutter, overflowY: n3.style.overflowY, overflowX: n3.style.overflowX }, W = n3.style.scrollBehavior, H = { position: r3.style.position, height: r3.style.height, width: r3.style.width, boxSizing: r3.style.boxSizing, overflowY: r3.style.overflowY, overflowX: r3.style.overflowX, scrollBehavior: r3.style.scrollBehavior };
          let c3 = n3.scrollHeight > n3.clientHeight, p3 = n3.scrollWidth > n3.clientWidth, h2 = "scroll" === t4.overflowY || "scroll" === a3.overflowY, v2 = "scroll" === t4.overflowX || "scroll" === a3.overflowX, g2 = Math.max(0, l2.innerWidth - r3.clientWidth), m2 = Math.max(0, l2.innerHeight - r3.clientHeight), y2 = parseFloat(a3.marginTop) + parseFloat(a3.marginBottom), b2 = parseFloat(a3.marginLeft) + parseFloat(a3.marginRight), x2 = (0, f.ZU)(n3) ? n3 : r3;
          if (o2 = (function(e4) {
            if (!("undefined" != typeof CSS && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || "undefined" == typeof document) return false;
            let t5 = (0, d.R)(e4), n4 = t5.documentElement, r4 = t5.body, l3 = (0, f.ZU)(n4) ? n4 : r4, i3 = l3.style.overflowY, u3 = n4.style.scrollbarGutter;
            n4.style.scrollbarGutter = "stable", l3.style.overflowY = "scroll";
            let o3 = l3.offsetWidth;
            l3.style.overflowY = "hidden";
            let a4 = l3.offsetWidth;
            return l3.style.overflowY = i3, n4.style.scrollbarGutter = u3, o3 === a4;
          })(e3)) {
            n3.style.scrollbarGutter = s3, x2.style.overflowY = "hidden", x2.style.overflowX = "hidden";
            return;
          }
          Object.assign(n3.style, { scrollbarGutter: s3, overflowY: "hidden", overflowX: "hidden" }), (c3 || h2) && (n3.style.overflowY = "scroll"), (p3 || v2) && (n3.style.overflowX = "scroll"), Object.assign(r3.style, { position: "relative", height: y2 || m2 ? `calc(100dvh - ${y2 + m2}px)` : "100dvh", width: b2 || g2 ? `calc(100vw - ${b2 + g2}px)` : "100vw", boxSizing: "border-box", overflow: "hidden", scrollBehavior: "unset" }), r3.scrollTop = i2, r3.scrollLeft = u2, n3.setAttribute("data-base-ui-scroll-locked", ""), n3.style.scrollBehavior = "unset";
        }
        function c2() {
          Object.assign(n3.style, F), Object.assign(r3.style, H), o2 || (n3.scrollTop = i2, n3.scrollLeft = u2, n3.removeAttribute("data-base-ui-scroll-locked"), n3.style.scrollBehavior = W);
        }
        s2();
        let p2 = (0, j.q)(l2, "resize", function() {
          c2(), a2.request(s2);
        });
        return () => {
          a2.cancel(), c2(), "function" == typeof l2.removeEventListener && p2();
        };
      })(e2);
    }
  }
  let B = new $(), L = r.forwardRef(function(e2, t2) {
    var n2;
    let { render: b2, className: j2, anchor: D2, positionMethod: V2 = "absolute", side: K2 = "bottom", align: N2 = "center", sideOffset: F2 = 0, alignOffset: H2 = 0, collisionBoundary: W2 = "clipping-ancestors", collisionPadding: $2 = 5, arrowPadding: L2 = 5, sticky: U = false, disableAnchorTracking: z = false, collisionAvoidance: _ = M.uD, style: X, ...Y } = e2, G = (0, a.Ee)(), { filteredItems: J } = (0, a.Dc)(), Z = (0, a.ui)(), Q = (0, I.s)(), ee = (0, l.P)(G, P.T.modal), et = (0, l.P)(G, P.T.open), en = (0, l.P)(G, P.T.mounted), er = (0, l.P)(G, P.T.openMethod), el = (0, l.P)(G, P.T.positionerElement), ei = (0, l.P)(G, P.T.triggerElement), eu = (0, l.P)(G, P.T.inputElement), eo = (0, l.P)(G, P.T.inputGroupElement), ea = (0, l.P)(G, P.T.inputInsidePopup), es = (0, l.P)(G, P.T.transitionStatus), ec = 0 === J.length, ed = (function(e3) {
      let { anchor: t3, positionMethod: n3 = "absolute", side: l2 = "bottom", sideOffset: o2 = 0, align: a2 = "center", alignOffset: s2 = 0, collisionBoundary: b3, collisionPadding: I2 = 5, sticky: M2 = false, arrowPadding: P2 = 5, disableAnchorTracking: T2 = false, inline: C2, keepMounted: A2 = false, floatingRootContext: O2, mounted: q2, collisionAvoidance: j3, shiftCrossAxis: D3 = false, nodeId: V3, adaptiveOrigin: K3, lazyFlip: N3 = false, externalTree: F3 } = e3, [H3, W3] = r.useState(null);
      q2 || null === H3 || W3(null);
      let $3 = j3.side || "flip", B2 = j3.align || "flip", L3 = j3.fallbackAxisSide || "end", U2 = "function" == typeof t3 ? t3 : void 0, z2 = (0, u.K)(U2), _2 = U2 ? z2 : t3, X2 = (0, p.u)(t3), Y2 = (0, p.u)(q2), G2 = "rtl" === (0, y.j)(), J2 = H3 || { top: "top", right: "right", bottom: "bottom", left: "left", "inline-end": G2 ? "left" : "right", "inline-start": G2 ? "right" : "left" }[l2], Z2 = "center" === a2 ? J2 : `${J2}-${a2}`, Q2 = I2, ee2 = +("bottom" === l2), et2 = +("top" === l2), en2 = +("right" === l2), er2 = +("left" === l2);
      "number" == typeof Q2 ? Q2 = { top: Q2 + ee2, right: Q2 + er2, bottom: Q2 + et2, left: Q2 + en2 } : Q2 && (Q2 = { top: (Q2.top || 0) + ee2, right: (Q2.right || 0) + er2, bottom: (Q2.bottom || 0) + et2, left: (Q2.left || 0) + en2 });
      let el2 = { boundary: "clipping-ancestors" === b3 ? "clippingAncestors" : b3, padding: Q2 }, ei2 = r.useRef(null), eu2 = (0, p.u)(o2), eo2 = (0, p.u)(s2), ea2 = "function" != typeof o2 ? o2 : 0, es2 = "function" != typeof s2 ? s2 : 0, ec2 = [];
      C2 && ec2.push(C2), ec2.push((0, h.cY)((e4) => {
        let t4 = S(e4, l2, G2), n4 = "function" == typeof eu2.current ? eu2.current(t4) : eu2.current, r2 = "function" == typeof eo2.current ? eo2.current(t4) : eo2.current;
        return { mainAxis: n4, crossAxis: r2, alignmentAxis: r2 };
      }, [ea2, es2, G2, l2]));
      let ed2 = "none" === B2 && "shift" !== $3, ef2 = !ed2 && (M2 || D3 || "shift" === $3), ep2 = "none" === $3 ? null : (0, h.UU)({ ...el2, padding: { top: Q2.top + 1, right: Q2.right + 1, bottom: Q2.bottom + 1, left: Q2.left + 1 }, mainAxis: !D3 && "flip" === $3, crossAxis: "flip" === B2 && "alignment", fallbackAxisSideDirection: L3 }), eh2 = ed2 ? null : (0, h.BN)((e4) => {
        let t4 = (0, d.R)(e4.elements.floating).documentElement;
        return { ...el2, rootBoundary: D3 ? { x: 0, y: 0, width: t4.clientWidth, height: t4.clientHeight } : void 0, mainAxis: "none" !== B2, crossAxis: ef2, limiter: M2 || D3 ? void 0 : (0, h.ER)((e5) => {
          if (!ei2.current) return {};
          let { width: t5, height: n4 } = ei2.current.getBoundingClientRect(), r2 = (0, c.TV)((0, c.C0)(e5.placement)), l3 = "y" === r2 ? Q2.left + Q2.right : Q2.top + Q2.bottom;
          return { offset: ("y" === r2 ? t5 : n4) / 2 + l3 / 2 };
        }) };
      }, [el2, M2, D3, Q2, B2]);
      "shift" === $3 || "shift" === B2 || "center" === a2 ? ec2.push(eh2, ep2) : ec2.push(ep2, eh2), ec2.push((0, h.Ej)({ ...el2, apply({ elements: { floating: e4 }, availableWidth: t4, availableHeight: n4, rects: r2 }) {
        if (!Y2.current) return;
        let l3 = e4.style;
        l3.setProperty("--available-width", `${t4}px`), l3.setProperty("--available-height", `${n4}px`);
        let i2 = (0, f.zk)(e4).devicePixelRatio || 1, { x: u2, y: o3, width: a3, height: s3 } = r2.reference, c2 = (Math.round((u2 + a3) * i2) - Math.round(u2 * i2)) / i2, d2 = (Math.round((o3 + s3) * i2) - Math.round(o3 * i2)) / i2;
        l3.setProperty("--anchor-width", `${c2}px`), l3.setProperty("--anchor-height", `${d2}px`);
      } }), x((e4) => ({ element: ei2.current || (0, d.R)(e4.elements.floating).createElement("div"), padding: P2, offsetParent: "floating" }), [P2]), { name: "transformOrigin", fn(e4) {
        let { elements: t4, middlewareData: n4, placement: r2, rects: i2, y: u2 } = e4, a3 = (0, c.C0)(r2), s3 = (0, c.TV)(a3), d2 = ei2.current, f2 = n4.arrow?.x || 0, p2 = n4.arrow?.y || 0, h2 = d2?.clientWidth || 0, v2 = d2?.clientHeight || 0, g2 = f2 + h2 / 2, m2 = p2 + v2 / 2, y2 = Math.abs(n4.shift?.y || 0), b4 = i2.reference.height / 2, x2 = "function" == typeof o2 ? o2(S(e4, l2, G2)) : o2, E2 = y2 > x2, R2 = { top: `${g2}px calc(100% + ${x2}px)`, bottom: `${g2}px ${-x2}px`, left: `calc(100% + ${x2}px) ${m2}px`, right: `${-x2}px ${m2}px` }[a3], w2 = `${g2}px ${i2.reference.y + b4 - u2}px`;
        return t4.floating.style.setProperty("--transform-origin", ef2 && "y" === s3 && E2 ? w2 : R2), {};
      } }, E, K3), (0, i.g)(() => {
        !q2 && O2 && O2.update({ referenceElement: null, floatingElement: null, domReferenceElement: null, positionReference: null });
      }, [q2, O2]);
      let ev = r.useMemo(() => ({ elementResize: !T2 && "undefined" != typeof ResizeObserver, layoutShift: !T2 && "undefined" != typeof IntersectionObserver }), [T2]), { refs: eg, elements: em, x: ey, y: eb, middlewareData: ex, update: eE, placement: eR, context: ew, isPositioned: eS, floatingStyles: ek } = (function(e4 = {}) {
        let { nodeId: t4, externalTree: n4 } = e4, l3 = (0, g.P)(e4), u2 = e4.rootContext || l3, o3 = u2.useState("referenceElement"), a3 = u2.useState("floatingElement"), s3 = u2.useState("domReferenceElement"), c2 = u2.useState("open"), d2 = u2.useState("floatingId"), [p2, m2] = r.useState(null), [y2, b4] = r.useState(void 0), [x2, E2] = r.useState(void 0), R2 = r.useRef(null), w2 = (0, v.cq)(n4), S2 = r.useMemo(() => ({ reference: o3, floating: a3, domReference: s3 }), [o3, a3, s3]), k2 = (0, h.we)({ ...e4, elements: { ...S2, ...p2 && { reference: p2 } } }), I3 = (0, f.vq)(y2) ? y2 : null, M3 = void 0 === x2 ? u2.state.floatingElement : x2;
        u2.useSyncedValue("referenceElement", y2 ?? null), u2.useSyncedValue("domReferenceElement", void 0 === y2 ? s3 : I3), u2.useSyncedValue("floatingElement", M3);
        let P3 = r.useCallback((e5) => {
          let t5 = (0, f.vq)(e5) ? { getBoundingClientRect: () => e5.getBoundingClientRect(), getClientRects: () => e5.getClientRects(), contextElement: e5 } : e5;
          m2(t5), k2.refs.setReference(t5);
        }, [k2.refs]), T3 = r.useCallback((e5) => {
          ((0, f.vq)(e5) || null === e5) && (R2.current = e5, b4(e5)), ((0, f.vq)(k2.refs.reference.current) || null === k2.refs.reference.current || null !== e5 && !(0, f.vq)(e5)) && k2.refs.setReference(e5);
        }, [k2.refs, b4]), C3 = r.useCallback((e5) => {
          E2(e5), k2.refs.setFloating(e5);
        }, [k2.refs]), A3 = r.useMemo(() => ({ ...k2.refs, setReference: T3, setFloating: C3, setPositionReference: P3, domReference: R2 }), [k2.refs, T3, C3, P3]), O3 = r.useMemo(() => ({ ...k2.elements, domReference: s3 }), [k2.elements, s3]), q3 = r.useMemo(() => ({ ...k2, dataRef: u2.context.dataRef, open: c2, onOpenChange: u2.setOpen, events: u2.context.events, floatingId: d2, refs: A3, elements: O3, nodeId: t4, rootStore: u2 }), [k2, A3, O3, t4, u2, c2, d2]);
        return (0, i.g)(() => {
          s3 && (R2.current = s3);
        }, [s3]), (0, i.g)(() => {
          u2.context.dataRef.current.floatingContext = q3;
          let e5 = w2?.nodesRef.current.find((e6) => e6.id === t4);
          e5 && (e5.context = q3);
        }), r.useMemo(() => ({ ...k2, context: q3, refs: A3, elements: O3, rootStore: u2 }), [k2, A3, O3, q3, u2]);
      })({ rootContext: O2, open: A2 ? q2 : void 0, placement: Z2, middleware: ec2, strategy: n3, whileElementsMounted: A2 ? void 0 : (...e4) => (0, m.ll)(...e4, ev), nodeId: V3, externalTree: F3 }), { sideX: eI, sideY: eM } = ex.adaptiveOrigin || R, eP = eS ? n3 : "fixed", eT = r.useMemo(() => {
        let e4 = K3 ? { position: eP, [eI]: ey, [eM]: eb } : { position: eP, ...ek };
        return eS || (e4.opacity = 0), e4;
      }, [K3, eP, eI, ey, eM, eb, ek, eS]), eC = r.useRef(null);
      (0, i.g)(() => {
        if (!q2) return;
        let e4 = X2.current, t4 = "function" == typeof e4 ? e4() : e4, n4 = (k(t4) ? t4.current : t4) || null;
        n4 !== eC.current && (eg.setPositionReference(n4), eC.current = n4);
      }, [q2, eg, _2, X2]), r.useEffect(() => {
        if (!q2) return;
        let e4 = X2.current;
        "function" != typeof e4 && k(e4) && e4.current !== eC.current && (eg.setPositionReference(e4.current), eC.current = e4.current);
      }, [q2, eg, _2, X2]), r.useEffect(() => {
        if (A2 && q2 && em.domReference && em.floating) return (0, m.ll)(em.domReference, em.floating, eE, ev);
      }, [A2, q2, em, eE, ev]);
      let eA = (0, c.C0)(eR), eO = w(l2, eA, G2), eq = (0, c.Sg)(eR) || "center", ej = !!ex.hide?.referenceHidden;
      (0, i.g)(() => {
        N3 && q2 && eS && W3(eA);
      }, [N3, q2, eS, eA]);
      let eD = r.useMemo(() => ({ position: "absolute", top: ex.arrow?.y, left: ex.arrow?.x }), [ex.arrow]), eV = ex.arrow?.centerOffset !== 0;
      return r.useMemo(() => ({ positionerStyles: eT, arrowStyles: eD, arrowRef: ei2, arrowUncentered: eV, side: eO, align: eq, physicalSide: eA, anchorHidden: ej, refs: eg, context: ew, isPositioned: eS, update: eE }), [eT, eD, ei2, eV, eO, eq, eA, ej, eg, ew, eS, eE]);
    })({ anchor: D2 ?? (ea ? ei : eo ?? eu), floatingRootContext: Z, positionMethod: V2, mounted: en, side: K2, sideOffset: F2, align: N2, alignOffset: H2, arrowPadding: L2, collisionBoundary: W2, collisionPadding: $2, sticky: U, disableAnchorTracking: z, keepMounted: Q, collisionAvoidance: _, lazyFlip: true });
    !(function(e3, t3, n3, l2) {
      let [u2, o2] = r.useState(false);
      (0, i.g)(() => {
        if (!e3 || !t3 || null == n3) return void o2(false);
        let r2 = (0, d.R)(n3).documentElement.clientWidth, l3 = n3.offsetWidth;
        o2(r2 > 0 && l3 > 0 && l3 >= r2 - 20);
      }, [e3, t3, n3]), (function(e4 = true, t4 = null) {
        (0, i.g)(() => {
          if (e4) return B.acquire(t4);
        }, [e4, t4]);
      })(e3 && (!t3 || u2), l2);
    })(et && ee, "touch" === er, el, ei);
    let ef = { open: et, side: ed.side, align: ed.align, anchorHidden: ed.anchorHidden, empty: ec };
    (0, i.g)(() => {
      G.set("popupSide", ed.side);
    }, [G, ed.side]);
    let ep = (0, u.K)((e3) => {
      G.set("positionerElement", e3);
    }), eh = (function(e3, t3, { styles: n3, transitionStatus: r2, props: l2, refs: i2, hidden: u2, inert: o2 = false }) {
      let a2 = { ...n3 };
      return o2 && (a2.pointerEvents = "none"), (0, O.o)("div", e3, { state: t3, ref: i2, props: [{ role: "presentation", hidden: u2, style: a2 }, (0, q.d)(r2), l2], stateAttributesMapping: A.GW });
    })(e2, ef, { styles: ed.positionerStyles, transitionStatus: es, props: Y, refs: [t2, ep], hidden: !en, inert: !et });
    return (0, T.jsxs)(s.Z.Provider, { value: ed, children: [en && ee && (0, T.jsx)(C, { inert: (n2 = !et, (0, o._)(19) ? n2 : n2 ? "true" : void 0), cutout: eo ?? eu ?? ei }), eh] });
  });
}, 36066: (e, t, n) => {
  n.d(t, { E: () => i, Z: () => u });
  var r = n(21614), l = n(94951);
  class i {
    static create() {
      return new i();
    }
    currentId = 0;
    start(e2, t2) {
      this.clear(), this.currentId = setTimeout(() => {
        this.currentId = 0, t2();
      }, e2);
    }
    isStarted() {
      return 0 !== this.currentId;
    }
    clear = () => {
      0 !== this.currentId && (clearTimeout(this.currentId), this.currentId = 0);
    };
    disposeEffect = () => this.clear;
  }
  function u() {
    let e2 = (0, r.j)(i.create).current;
    return (0, l.y)(e2.disposeEffect), e2;
  }
}, 38878: (e, t, n) => {
  var r;
  n.d(t, { A: () => l });
  let l = (r = "https://base-ui.com/production-error", function(e2, ...t2) {
    let n2 = new URL(r);
    return n2.searchParams.set("code", e2.toString()), t2.forEach((e3) => n2.searchParams.append("args[]", e3)), `Base UI error #${e2}; visit ${n2} for the full message.`;
  });
}, 39703: (e, t, n) => {
  n.d(t, { D: () => l, M: () => i });
  var r = n(53239);
  let l = r.createContext({ register: () => {
  }, unregister: () => {
  }, subscribeMapChange: () => () => {
  }, elementsRef: { current: [] }, nextIndexRef: { current: 0 } });
  function i() {
    return r.useContext(l);
  }
}, 39862: (e, t, n) => {
  n.d(t, { XF: () => w, vB: () => E });
  var r = n(53239), l = n(37034), i = n(57229), u = n(82845), o = n(67341), a = n(31130), s = n(66875), c = n(89755), d = n(57577), f = n(54264), p = n(71444), h = n(9069), v = n(92819), g = n(46013), m = n(46679), y = n(2781), b = n(80263);
  let x = r.createContext(null), E = () => r.useContext(x), R = (0, g.F)("portal"), w = r.forwardRef(function(e2, t2) {
    let { render: n2, className: g2, style: w2, children: S, container: k, renderGuards: I, ...M } = e2, { portalNode: P, portalSubtree: T } = (function(e3 = {}) {
      let { ref: t3, container: n3, componentProps: u2 = d.t0, elementProps: o2 } = e3, f2 = (0, a.B)(), p2 = E(), h2 = p2?.portalNode, [v2, g3] = r.useState(null), [y2, b2] = r.useState(null), x2 = (0, c.K)((e4) => {
        null !== e4 && b2(e4);
      }), w3 = r.useRef(null);
      (0, s.g)(() => {
        if (null === n3) {
          w3.current && (w3.current = null, b2(null), g3(null));
          return;
        }
        if (null == f2) return;
        let e4 = (n3 && ((0, i.Ll)(n3) ? n3 : n3.current)) ?? h2 ?? document.body;
        if (null == e4) {
          w3.current && (w3.current = null, b2(null), g3(null));
          return;
        }
        w3.current !== e4 && (w3.current = e4, b2(null), g3(e4));
      }, [n3, h2, f2]);
      let S2 = (0, m.o)("div", u2, { ref: [t3, x2], props: [{ id: f2, [R]: "" }, o2] });
      return { portalNode: y2, portalSubtree: v2 && S2 ? l.createPortal(S2, v2) : null };
    })({ container: k, ref: t2, componentProps: e2, elementProps: M }), C = r.useRef(null), A = r.useRef(null), O = r.useRef(null), q = r.useRef(null), [j, D] = r.useState(null), V = r.useRef(false), K = j?.modal, N = j?.open, F = "boolean" == typeof I ? I : !!j && !j.modal && j.open && !!P;
    r.useEffect(() => {
      if (P && !K) return (0, o.g)((0, u.q)(P, "focusin", e3, true), (0, u.q)(P, "focusout", e3, true));
      function e3(e4) {
        P && e4.relatedTarget && (0, p.Qp)(e4) && ("focusin" === e4.type ? V.current && ((0, p.yV)(P), V.current = false) : ((0, p.N)(P), V.current = true));
      }
    }, [P, K]), r.useEffect(() => {
      P && false === N && ((0, p.yV)(P), V.current = false);
    }, [N, P]);
    let H = r.useMemo(() => ({ beforeOutsideRef: C, afterOutsideRef: A, beforeInsideRef: O, afterInsideRef: q, portalNode: P, setFocusManagerState: D }), [P]);
    return (0, b.jsxs)(r.Fragment, { children: [T, (0, b.jsxs)(x.Provider, { value: H, children: [F && P && (0, b.jsx)(f.U, { "data-type": "outside", ref: C, onFocus: (e3) => {
      if ((0, p.Qp)(e3, P)) O.current?.focus();
      else {
        let e4 = j ? j.domReference : null, t3 = (0, p.XJ)(e4);
        t3?.focus();
      }
    } }), F && P && (0, b.jsx)("span", { "aria-owns": P.id, style: y.z_ }), P && l.createPortal(S, P), F && P && (0, b.jsx)(f.U, { "data-type": "outside", ref: A, onFocus: (e3) => {
      if ((0, p.Qp)(e3, P)) q.current?.focus();
      else {
        let t3 = j ? j.domReference : null, n3 = (0, p.vF)(t3);
        n3?.focus(), j?.closeOnFocusOut && j?.onOpenChange(false, (0, h.d)(v.Xn, e3.nativeEvent));
      }
    } })] })] });
  });
}, 41116: (e, t, n) => {
  n.d(t, { GW: () => d, jL: () => c });
  var r = n(1382);
  let l = (function(e2) {
    return e2.open = "data-open", e2.closed = "data-closed", e2[e2.startingStyle = r.T.startingStyle] = "startingStyle", e2[e2.endingStyle = r.T.endingStyle] = "endingStyle", e2.anchorHidden = "data-anchor-hidden", e2.side = "data-side", e2.align = "data-align", e2;
  })({}), i = (function(e2) {
    return e2.popupOpen = "data-popup-open", e2.pressed = "data-pressed", e2;
  })({});
  i.popupOpen;
  let u = { [i.popupOpen]: "", [i.pressed]: "" }, o = { [l.open]: "" }, a = { [l.closed]: "" }, s = { [l.anchorHidden]: "" }, c = { open: (e2) => e2 ? u : null }, d = { open: (e2) => e2 ? o : a, anchorHidden: (e2) => e2 ? s : null };
}, 41581: (e, t, n) => {
  n.d(t, { mk: () => u, HH: () => i, ZV: () => l, dc: () => o });
  let r = (function(e2) {
    return e2.disabled = "data-disabled", e2.valid = "data-valid", e2.invalid = "data-invalid", e2.touched = "data-touched", e2.dirty = "data-dirty", e2.filled = "data-filled", e2.focused = "data-focused", e2;
  })({}), l = { badInput: false, customError: false, patternMismatch: false, rangeOverflow: false, rangeUnderflow: false, stepMismatch: false, tooLong: false, tooShort: false, typeMismatch: false, valid: null, valueMissing: false }, i = { valid: null, touched: false, dirty: false, filled: false, focused: false }, u = { disabled: false, ...i }, o = { valid: (e2) => null === e2 ? null : e2 ? { [r.valid]: "" } : { [r.invalid]: "" } };
}, 41615: (e, t, n) => {
  n.d(t, { X: () => i });
  var r, l = n(53239);
  let i = { ...r || (r = n.t(l, 2)) };
}, 43041: (e, t, n) => {
  n.d(t, { p: () => i });
  var r = n(57577);
  let l = 0;
  function i(e2, t2 = {}) {
    let { preventScroll: n2 = false, sync: u = false, shouldFocus: o } = t2;
    function a() {
      (!o || o()) && e2?.focus({ preventScroll: n2 });
    }
    if (cancelAnimationFrame(l), u) return a(), r.tE;
    let s = requestAnimationFrame(a);
    return l = s, () => {
      l === s && (cancelAnimationFrame(s), l = 0);
    };
  }
}, 44752: (e, t, n) => {
  n.d(t, { H: () => u });
  var r = n(53239), l = n(57577);
  let i = r.createContext({ controlId: void 0, registerControlId: l.tE, labelId: void 0, setLabelId: l.tE, messageIds: [], setMessageIds: l.tE, getDescriptionProps: (e2) => e2 });
  function u() {
    return r.useContext(i);
  }
}, 46013: (e, t, n) => {
  n.d(t, { F: () => r });
  function r(e2) {
    return `data-base-ui-${e2}`;
  }
}, 46679: (e, t, n) => {
  n.d(t, { o: () => d });
  var r = n(38878), l = n(53239), i = n(68905), u = n(85361);
  function o(e2) {
    if (!l.isValidElement(e2)) return null;
    let t2 = e2.props;
    return ((0, u._)(19) ? t2?.ref : e2.ref) ?? null;
  }
  var a = n(7712), s = n(57577), c = n(4377);
  function d(e2, t2, n2 = {}) {
    let u2 = t2.render, p = (function(e3, t3 = {}) {
      var n3;
      let { className: r2, style: l2, render: u3 } = e3, { state: d2 = s.t0, ref: f2, props: p2, stateAttributesMapping: h, enabled: v = true } = t3, g = v ? "function" == typeof r2 ? r2(d2) : r2 : void 0, m = v ? "function" == typeof l2 ? l2(d2) : l2 : void 0, y = v ? (function(e4, t4) {
        let n4 = {};
        for (let r3 in e4) {
          let l3 = e4[r3];
          if (t4?.hasOwnProperty(r3)) {
            let e5 = t4[r3](l3);
            null != e5 && Object.assign(n4, e5);
            continue;
          }
          true === l3 ? n4[`data-${r3.toLowerCase()}`] = "" : l3 && (n4[`data-${r3.toLowerCase()}`] = l3.toString());
        }
        return n4;
      })(d2, h) : s.t0, b = v && p2 ? Array.isArray(n3 = p2) ? (0, c.lZ)(n3) : (0, c.v6)(void 0, n3) : void 0, x = v ? (0, a.r)(y, b) ?? {} : s.t0;
      return ("undefined" != typeof document && (v ? Array.isArray(f2) ? x.ref = (0, i.U)([x.ref, o(u3), ...f2]) : x.ref = (0, i.a)(x.ref, o(u3), f2) : (0, i.a)(null, null)), v) ? (void 0 !== g && (x.className = (0, c.VN)(x.className, g)), void 0 !== m && (x.style = (0, a.r)(x.style, m)), x) : s.t0;
    })(t2, n2);
    return false === n2.enabled ? null : (function(e3, t3, n3, i2) {
      if (t3) {
        if ("function" == typeof t3) return t3(n3, i2);
        let e4 = (0, c.v6)(n3, t3.props);
        e4.ref = n3.ref;
        let r2 = t3;
        return r2?.$$typeof === f && (r2 = l.Children.toArray(t3)[0]), l.cloneElement(r2, e4);
      }
      if (e3 && "string" == typeof e3) {
        var u3, o2;
        return u3 = e3, o2 = n3, "button" === u3 ? (0, l.createElement)("button", { type: "button", ...o2, key: o2.key }) : "img" === u3 ? (0, l.createElement)("img", { alt: "", ...o2, key: o2.key }) : l.createElement(u3, o2);
      }
      throw Error((0, r.A)(8));
    })(e2, u2, p, n2.state ?? s.t0);
  }
  let f = /* @__PURE__ */ Symbol.for("react.lazy");
}, 48080: (e, t, n) => {
  function r(e2, t2) {
    let n2 = [], r2 = e2.find((e3) => e3.id === t2)?.parentId;
    for (; r2; ) {
      let t3 = e2.find((e3) => e3.id === r2);
      r2 = t3?.parentId, t3 && (n2 = n2.concat(t3));
    }
    return n2;
  }
  n.d(t, { $4: () => r, CM: () => function e2(t2, n2, r2 = true) {
    return t2.filter((e3) => e3.parentId === n2).flatMap((n3) => [...!r2 || n3.context?.open ? [n3] : [], ...e2(t2, n3.id, r2)]);
  } });
}, 52353: (e, t, n) => {
  n.d(t, { e: () => l });
  var r = n(31130);
  function l(e2) {
    return (0, r.B)(e2, "base-ui");
  }
}, 53344: (e, t, n) => {
  n.d(t, { G: () => u, q: () => o });
  var r = n(53239), l = n(66875), i = n(39703);
  let u = (function(e2) {
    return e2[e2.None = 0] = "None", e2[e2.GuessFromOrder = 1] = "GuessFromOrder", e2;
  })({});
  function o(e2 = {}) {
    let { label: t2, metadata: n2, textRef: a, indexGuessBehavior: s, index: c } = e2, { register: d, unregister: f, subscribeMapChange: p, elementsRef: h, labelsRef: v, nextIndexRef: g } = (0, i.M)(), m = r.useRef(-1), [y, b] = r.useState(c ?? (s === u.GuessFromOrder ? () => {
      if (-1 === m.current) {
        let e3 = g.current;
        g.current += 1, m.current = e3;
      }
      return m.current;
    } : -1)), x = r.useRef(null), E = r.useCallback((e3) => {
      if (x.current = e3, -1 !== y && null !== e3 && (h.current[y] = e3, v)) {
        let n3 = void 0 !== t2;
        v.current[y] = n3 ? t2 : a?.current?.textContent ?? e3.textContent;
      }
    }, [y, h, v, t2, a]);
    return (0, l.g)(() => {
      if (null != c) return;
      let e3 = x.current;
      if (e3) return d(e3, n2), () => {
        f(e3);
      };
    }, [c, d, f, n2]), (0, l.g)(() => {
      if (null == c) return p((e3) => {
        let t3 = x.current ? e3.get(x.current)?.index : null;
        null != t3 && b(t3);
      });
    }, [c, p, b]), r.useMemo(() => ({ ref: E, index: y }), [y, E]);
  }
}, 53551: (e, t, n) => {
  n.d(t, { P: () => b });
  var r = n(57229), l = n(31130), i = n(66875), u = n(21614);
  class o {
    constructor() {
      this.elementsSet = /* @__PURE__ */ new Set(), this.idMap = /* @__PURE__ */ new Map();
    }
    add(e2, t2) {
      let n2 = this.idMap.get(e2);
      n2 !== t2 && (void 0 !== n2 && this.elementsSet.delete(n2), this.elementsSet.add(t2), this.idMap.set(e2, t2));
    }
    delete(e2) {
      let t2 = this.idMap.get(e2);
      t2 && (this.elementsSet.delete(t2), this.idMap.delete(e2));
    }
    hasElement(e2) {
      return this.elementsSet.has(e2);
    }
    hasMatchingElement(e2) {
      for (let t2 of this.elementsSet) if (e2(t2)) return true;
      return false;
    }
    getById(e2) {
      return this.idMap.get(e2);
    }
    entries() {
      return this.idMap.entries();
    }
    elements() {
      return this.elementsSet.values();
    }
    get size() {
      return this.idMap.size;
    }
  }
  var a = n(3252), s = n(24679), c = n(53239), d = n(788), f = n(77054), p = n(89755), h = n(57577);
  class v extends d.i {
    constructor(e2, t2 = {}, n2) {
      super(e2), this.context = t2, this.selectors = n2;
    }
    useSyncedValue(e2, t2) {
      c.useDebugValue(e2);
      let n2 = this;
      (0, i.g)(() => {
        n2.state[e2] !== t2 && n2.set(e2, t2);
      }, [n2, e2, t2]);
    }
    useSyncedValueWithCleanup(e2, t2) {
      let n2 = this;
      (0, i.g)(() => (n2.state[e2] !== t2 && n2.set(e2, t2), () => {
        n2.set(e2, void 0);
      }), [n2, e2, t2]);
    }
    useSyncedValues(e2) {
      let t2 = this, n2 = Object.values(e2);
      (0, i.g)(() => {
        t2.update(e2);
      }, [t2, ...n2]);
    }
    useControlledProp(e2, t2) {
      c.useDebugValue(e2);
      let n2 = this, r2 = void 0 !== t2;
      (0, i.g)(() => {
        r2 && !Object.is(n2.state[e2], t2) && n2.setState({ ...n2.state, [e2]: t2 });
      }, [n2, e2, t2, r2]);
    }
    select(e2, t2, n2, r2) {
      return (0, this.selectors[e2])(this.state, t2, n2, r2);
    }
    useState(e2, t2, n2, r2) {
      return c.useDebugValue(e2), (0, f.P)(this, this.selectors[e2], t2, n2, r2);
    }
    useContextCallback(e2, t2) {
      c.useDebugValue(e2);
      let n2 = (0, p.K)(t2 ?? h.tE);
      this.context[e2] = n2;
    }
    useStateSetter(e2) {
      let t2 = c.useRef(void 0);
      return void 0 === t2.current && (t2.current = (t3) => {
        this.set(e2, t3);
      }), t2.current;
    }
    observe(e2, t2) {
      let n2, r2 = (n2 = "function" == typeof e2 ? e2 : this.selectors[e2])(this.state);
      return t2(r2, r2, this), this.subscribe((e3) => {
        let l2 = n2(e3);
        if (!Object.is(r2, l2)) {
          let e4 = r2;
          r2 = l2, t2(l2, e4, this);
        }
      });
    }
  }
  var g = n(55365);
  let m = { open: (0, s.M)((e2) => e2.open), transitionStatus: (0, s.M)((e2) => e2.transitionStatus), domReferenceElement: (0, s.M)((e2) => e2.domReferenceElement), referenceElement: (0, s.M)((e2) => e2.positionReference ?? e2.referenceElement), floatingElement: (0, s.M)((e2) => e2.floatingElement), floatingId: (0, s.M)((e2) => e2.floatingId) };
  class y extends v {
    constructor(e2) {
      let { syncOnly: t2, nested: n2, onOpenChange: r2, triggerElements: l2, ...i2 } = e2;
      super({ ...i2, positionReference: i2.referenceElement, domReferenceElement: i2.referenceElement }, { onOpenChange: r2, dataRef: { current: {} }, events: /* @__PURE__ */ (function() {
        let e3 = /* @__PURE__ */ new Map();
        return { emit(t3, n3) {
          e3.get(t3)?.forEach((e4) => e4(n3));
        }, on(t3, n3) {
          e3.has(t3) || e3.set(t3, /* @__PURE__ */ new Set()), e3.get(t3).add(n3);
        }, off(t3, n3) {
          e3.get(t3)?.delete(n3);
        } };
      })(), nested: n2, triggerElements: l2 }, m), this.syncOnly = t2;
    }
    syncOpenEvent = (e2, t2) => {
      (!e2 || !this.state.open || null != t2 && (0, g.Ev)(t2)) && (this.context.dataRef.current.openEvent = e2 ? t2 : void 0);
    };
    dispatchOpenChange = (e2, t2) => {
      this.syncOpenEvent(e2, t2.event);
      let n2 = { open: e2, reason: t2.reason, nativeEvent: t2.event, nested: this.context.nested, triggerElement: t2.trigger };
      this.context.events.emit("openchange", n2);
    };
    setOpen = (e2, t2) => {
      if (this.syncOnly) return void this.context.onOpenChange?.(e2, t2);
      this.dispatchOpenChange(e2, t2), this.context.onOpenChange?.(e2, t2);
    };
  }
  function b(e2) {
    let { open: t2 = false, onOpenChange: n2, elements: s2 = {} } = e2, c2 = (0, l.B)(), d2 = null != (0, a.R1)(), f2 = (0, u.j)(() => new y({ open: t2, transitionStatus: void 0, onOpenChange: n2, referenceElement: s2.reference ?? null, floatingElement: s2.floating ?? null, triggerElements: new o(), floatingId: c2, syncOnly: false, nested: d2 })).current;
    return (0, i.g)(() => {
      let e3 = { open: t2, floatingId: c2 };
      void 0 !== s2.reference && (e3.referenceElement = s2.reference, e3.domReferenceElement = (0, r.vq)(s2.reference) ? s2.reference : null), void 0 !== s2.floating && (e3.floatingElement = s2.floating), f2.update(e3);
    }, [t2, c2, s2.reference, s2.floating, f2]), f2.context.onOpenChange = n2, f2.context.nested = d2, f2;
  }
}, 54264: (e, t, n) => {
  n.d(t, { U: () => a });
  var r = n(53239), l = n(66875), i = n(65833), u = n(13459), o = n(80263);
  let a = r.forwardRef(function(e2, t2) {
    let [n2, a2] = r.useState();
    return (0, l.g)(() => {
      i.nr && a2("button");
    }, []), (0, o.jsx)("span", { ...e2, ref: t2, style: u.Q, "aria-hidden": !n2 || void 0, ...{ tabIndex: 0, role: n2 }, "data-base-ui-focus-guard": "" });
  });
}, 54782: (e, t, n) => {
  n.d(t, { T: () => u });
  var r = n(24679), l = n(79959), i = n(78996);
  let u = { id: (0, r.M)((e2) => e2.id), labelId: (0, r.M)((e2) => e2.labelId), items: (0, r.M)((e2) => e2.items), selectedValue: (0, r.M)((e2) => e2.selectedValue), hasSelectionChips: (0, r.M)((e2) => {
    let t2 = e2.selectedValue;
    return Array.isArray(t2) && t2.length > 0;
  }), hasSelectedValue: (0, r.M)((e2) => {
    let { selectedValue: t2, selectionMode: n2 } = e2;
    return null != t2 && (!("multiple" === n2 && Array.isArray(t2)) || t2.length > 0);
  }), hasNullItemLabel: (0, r.M)((e2, t2) => !!t2 && (0, i.Dp)(e2.items)), open: (0, r.M)((e2) => e2.open), mounted: (0, r.M)((e2) => e2.mounted), forceMounted: (0, r.M)((e2) => e2.forceMounted), inline: (0, r.M)((e2) => e2.inline), activeIndex: (0, r.M)((e2) => e2.activeIndex), selectedIndex: (0, r.M)((e2) => e2.selectedIndex), isActive: (0, r.M)((e2, t2) => e2.activeIndex === t2), isSelected: (0, r.M)((e2, t2) => {
    let n2 = e2.isItemEqualToValue, r2 = e2.selectedValue;
    return Array.isArray(r2) ? r2.some((e3) => (0, l.tl)(t2, e3, n2)) : (0, l.tl)(t2, r2, n2);
  }), transitionStatus: (0, r.M)((e2) => e2.transitionStatus), popupProps: (0, r.M)((e2) => e2.popupProps), inputProps: (0, r.M)((e2) => e2.inputProps), triggerProps: (0, r.M)((e2) => e2.triggerProps), itemProps: (0, r.M)((e2) => e2.itemProps), positionerElement: (0, r.M)((e2) => e2.positionerElement), listElement: (0, r.M)((e2) => e2.listElement), triggerElement: (0, r.M)((e2) => e2.triggerElement), inputElement: (0, r.M)((e2) => e2.inputElement), inputGroupElement: (0, r.M)((e2) => e2.inputGroupElement), popupSide: (0, r.M)((e2) => e2.popupSide), openMethod: (0, r.M)((e2) => e2.openMethod), inputInsidePopup: (0, r.M)((e2) => e2.inputInsidePopup), inputOwnsFormValue: (0, r.M)((e2) => e2.inputOwnsFormValue), selectionMode: (0, r.M)((e2) => e2.selectionMode), name: (0, r.M)((e2) => e2.name), form: (0, r.M)((e2) => e2.form), disabled: (0, r.M)((e2) => e2.disabled), readOnly: (0, r.M)((e2) => e2.readOnly), required: (0, r.M)((e2) => e2.required), grid: (0, r.M)((e2) => e2.grid), virtualized: (0, r.M)((e2) => e2.virtualized), itemToStringLabel: (0, r.M)((e2) => e2.itemToStringLabel), isItemEqualToValue: (0, r.M)((e2) => e2.isItemEqualToValue), modal: (0, r.M)((e2) => e2.modal), autoHighlight: (0, r.M)((e2) => e2.autoHighlight), submitOnItemClick: (0, r.M)((e2) => e2.submitOnItemClick) };
}, 54797: (e, t, n) => {
  n.d(t, { $u: () => o, F2: () => i, H5: () => a, WZ: () => s, nd: () => c, tZ: () => u });
  var r = n(57229), l = n(13544);
  function i(e2, t2) {
    return null != t2 && ("composedPath" in e2 ? e2.composedPath().includes(t2) : null != e2.target && t2.contains(e2.target));
  }
  function u(e2) {
    return e2.matches("html,body");
  }
  function o(e2) {
    return (0, r.sb)(e2) && e2.matches(l.BT);
  }
  function a(e2) {
    return e2?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${l.BT}`) != null;
  }
  function s(e2) {
    return !!e2 && "combobox" === e2.getAttribute("role") && o(e2);
  }
  function c(e2) {
    return e2 ? e2.hasAttribute(l.Ed) ? e2 : e2.querySelector(`[${l.Ed}]`) || e2 : null;
  }
}, 55365: (e, t, n) => {
  n.d(t, { Ev: () => s, Go: () => a, O_: () => i, Pg: () => o, YF: () => u, jo: () => l });
  var r = n(65833);
  function l(e2) {
    e2.preventDefault(), e2.stopPropagation();
  }
  function i(e2) {
    return "nativeEvent" in e2;
  }
  function u(e2) {
    return "" === e2.pointerType && !!e2.isTrusted || (r.m0 && e2.pointerType ? "click" === e2.type && 1 === e2.buttons : 0 === e2.detail && !e2.pointerType);
  }
  function o(e2) {
    return !r.KT && (!r.m0 && 0 === e2.width && 0 === e2.height || r.m0 && 1 === e2.width && 1 === e2.height && 0 === e2.pressure && 0 === e2.detail && "mouse" === e2.pointerType || e2.width < 1 && e2.height < 1 && 0 === e2.pressure && 0 === e2.detail && "touch" === e2.pointerType);
  }
  function a(e2, t2) {
    let n2 = ["mouse", "pen"];
    return t2 || n2.push("", void 0), n2.includes(e2);
  }
  function s(e2) {
    let t2 = e2.type;
    return "click" === t2 || "mousedown" === t2 || "keydown" === t2 || "keyup" === t2;
  }
}, 57138: (e, t, n) => {
  n.d(t, { a: () => h });
  var r = n(53239), l = n(77054), i = n(46679), u = n(95232), o = n(24656), a = n(99528), s = n(55365), c = n(54782), d = n(9069), f = n(92819), p = n(79959);
  let h = r.forwardRef(function(e2, t2) {
    let { render: n2, className: r2, disabled: h2 = false, nativeButton: v = true, style: g, ...m } = e2, y = (0, u.Ee)(), { index: b } = (0, o.U)(), x = (0, l.P)(y, c.T.disabled), E = (0, l.P)(y, c.T.readOnly), R = (0, l.P)(y, c.T.selectedValue), w = (0, l.P)(y, c.T.isItemEqualToValue), S = x || h2, { buttonRef: k, getButtonProps: I } = (0, a.s)({ native: v, disabled: S || E, focusableWhenDisabled: true });
    function M(e3) {
      let t3 = (0, d.d)(f.ux, e3.nativeEvent);
      return !(function(e4) {
        let t4 = y.state.activeIndex;
        if (null == t4) return;
        let n3 = (0, p.Vz)(y.state.valuesRef.current, e4, w);
        -1 !== n3 && t4 === n3 && y.state.setIndices({ activeIndex: null, type: y.state.keyboardActiveRef.current ? "keyboard" : "pointer" });
      })(R[b]), y.state.setSelectedValue(R.filter((e4, t4) => t4 !== b), t3), y.state.inputRef.current?.focus(), t3;
    }
    return (0, i.o)("button", e2, { ref: [t2, k], state: { disabled: S }, props: [{ tabIndex: -1, onMouseDown(e3) {
      e3.preventDefault();
    }, onClick(e3) {
      S || E || M(e3).isPropagationAllowed || e3.stopPropagation();
    }, onKeyDown(e3) {
      S || E || ("Enter" === e3.key || " " === e3.key) && (M(e3).isPropagationAllowed || (0, s.jo)(e3));
    } }, m, I] });
  });
}, 57577: (e, t, n) => {
  function r() {
  }
  n.d(t, { Ml: () => l, t0: () => i, tE: () => r });
  let l = Object.freeze([]), i = Object.freeze({});
}, 58855: (e, t, n) => {
  n.d(t, { e: () => v });
  var r = n(53239), l = n(77054), i = n(89755), u = n(46679), o = n(95232), a = n(29472), s = n(54782), c = n(80263);
  let d = r.createContext(null);
  function f(e2) {
    let { children: t2 } = e2, { filteredItems: n2 } = (0, o.Dc)(), l2 = r.useContext(d), i2 = l2 ? l2.items : n2;
    return i2 ? (0, c.jsx)(r.Fragment, { children: i2.map(t2) }) : null;
  }
  var p = n(97292), h = n(55365);
  let v = r.forwardRef(function(e2, t2) {
    var n2;
    let { render: d2, className: v2, style: g, children: m, ...y } = e2, b = (0, o.Ee)(), x = (0, o.ui)(), E = !!(0, a.O)(true), { filteredItems: R, hasItems: w } = (0, o.Dc)(), S = (0, l.P)(b, s.T.selectionMode), k = (0, l.P)(b, s.T.grid), I = (0, l.P)(b, s.T.popupProps), M = (0, l.P)(b, s.T.virtualized), P = 0 === R.length, T = (0, i.K)((e3) => {
      b.set("positionerElement", e3);
    }), C = (0, i.K)((e3) => {
      b.set("listElement", e3);
    }), A = r.useMemo(() => "function" == typeof m ? n2 || (n2 = (0, c.jsx)(f, { children: m })) : m, [m]), O = x.useState("floatingId"), q = (0, u.o)("div", e2, { state: { empty: P }, ref: [t2, C, E ? null : T], props: [I, { children: A, tabIndex: -1, id: O, role: k ? "grid" : "listbox", "aria-multiselectable": "multiple" === S ? "true" : void 0, onKeyDown(e3) {
      if (!b.state.disabled && !b.state.readOnly && "Enter" === e3.key) {
        let t3 = b.state.activeIndex;
        if (null == t3) return;
        (0, h.jo)(e3);
        let n3 = e3.nativeEvent, r2 = b.state.listRef.current[t3];
        r2 && (b.state.selectionEventRef.current = n3, r2.click(), b.state.selectionEventRef.current = null);
      }
    }, onKeyDownCapture() {
      b.state.keyboardActiveRef.current = true;
    }, onPointerMoveCapture() {
      b.state.keyboardActiveRef.current = false;
    } }, y] });
    return M ? q : (0, c.jsx)(p.u, { elementsRef: b.state.listRef, labelsRef: w ? void 0 : b.state.labelsRef, children: q });
  });
}, 60083: (e, t, n) => {
  n.d(t, { i: () => el });
  var r = n(53239);
  function l({ controlled: e2, default: t2, name: n2, state: l2 = "value" }) {
    let { current: i2 } = r.useRef(void 0 !== e2), [u2, o2] = r.useState(t2), a2 = r.useCallback((e3) => {
      i2 || o2(e3);
    }, []);
    return [i2 ? e2 : u2, a2];
  }
  var i = n(66875), u = n(89755), o = n(68905), a = n(66961), s = n(13459), c = n(21614), d = n(788), f = n(77054), p = n(57577), h = n(53551), v = n(28088), g = n(36066), m = n(82984), y = n(54797), b = n(55365), x = n(9069), E = n(92819), R = n(82845), w = n(67341), S = n(25479), k = n(57229), I = n(3252), M = n(46013), P = n(48080);
  let T = { intentional: "onClick", sloppy: "onPointerDown" };
  function C() {
    return false;
  }
  var A = n(94002), O = n(13544), q = n(43041);
  function j(e2, t2, n2) {
    switch (e2) {
      case "vertical":
        return t2;
      case "horizontal":
        return n2;
      default:
        return t2 || n2;
    }
  }
  function D(e2, t2) {
    return j(t2, e2 === O.il || e2 === O.Jd, e2 === O.eR || e2 === O.RJ);
  }
  function V(e2, t2, n2) {
    return j(t2, e2 === O.Jd, n2 ? e2 === O.eR : e2 === O.RJ) || "Enter" === e2 || " " === e2 || "" === e2;
  }
  var K = n(95232), N = n(54782), F = n(32752), H = n(75769);
  let W = r.createContext({ formRef: { current: { fields: /* @__PURE__ */ new Map() } }, errors: {}, clearErrors: p.tE, validationMode: "onSubmit", submitAttemptedRef: { current: false } });
  var $ = n(52353), B = n(44752), L = n(78996);
  let U = /* @__PURE__ */ new Map(), z = function(e2 = {}) {
    let t2 = { usage: "search", sensitivity: "base", ignorePunctuation: true, ...e2 }, n2 = `${(function e3(t3) {
      return Array.isArray(t3) ? t3.map((t4) => e3(t4)).join(",") : null == t3 ? "" : String(t3);
    })(e2.locale)}|${JSON.stringify(t2)}`, r2 = U.get(n2);
    if (r2) return r2;
    let l2 = new Intl.Collator(e2.locale, t2), i2 = { contains(e3, t3, n3) {
      if (!t3) return true;
      let r3 = (0, L.yg)(e3, n3);
      for (let e4 = 0; e4 <= r3.length - t3.length; e4 += 1) if (0 === l2.compare(r3.slice(e4, e4 + t3.length), t3)) return true;
      return false;
    }, startsWith(e3, t3, n3) {
      if (!t3) return true;
      let r3 = (0, L.yg)(e3, n3);
      return 0 === l2.compare(r3.slice(0, t3.length), t3);
    }, endsWith(e3, t3, n3) {
      if (!t3) return true;
      let r3 = (0, L.yg)(e3, n3), i3 = t3.length;
      return r3.length >= i3 && 0 === l2.compare(r3.slice(r3.length - i3), t3);
    } };
    return U.set(n2, i2), i2;
  };
  var _ = n(96454), X = n(65833);
  function Y(e2, t2) {
    let n2 = r.useRef(e2), l2 = (0, u.K)(t2);
    (0, i.g)(() => {
      n2.current !== e2 && l2(n2.current);
    }, [e2, l2]), (0, i.g)(() => {
      n2.current = e2;
    }, [e2]);
  }
  let G = { tabIndex: -1, [O.Ed]: "" };
  var J = n(4377), Z = n(79959);
  let Q = /* @__PURE__ */ Symbol("none"), ee = { value: Q, index: -1 };
  var et = n(32888), en = n(80263);
  function er(e2) {
    let t2, n2, U2, { id: er2, onOpenChangeComplete: el2, defaultSelectedValue: ei = null, selectedValue: eu, onSelectedValueChange: eo, defaultInputValue: ea, inputValue: es, open: ec, defaultOpen: ed = false, selectionMode: ef = "none", onItemHighlighted: ep, name: eh, form: ev, disabled: eg = false, readOnly: em = false, required: ey = false, inputRef: eb, grid: ex = false, items: eE, filteredItems: eR, filter: ew, openOnInputClick: eS = true, autoHighlight: ek = false, keepHighlight: eI = false, highlightItemOnHover: eM = true, loopFocus: eP = true, itemToStringLabel: eT, itemToStringValue: eC, isItemEqualToValue: eA = Z.jd, virtualized: eO = false, inline: eq = false, fillInputOnItemPress: ej = true, modal: eD = false, limit: eV = -1, autoComplete: eK = "list", formAutoComplete: eN, locale: eF, submitOnItemClick: eH = false } = e2, { clearErrors: eW } = r.useContext(W), { setDirty: e$, validityData: eB, shouldValidateOnChange: eL, setFilled: eU, name: ez, disabled: e_, setTouched: eX, setFocused: eY, validationMode: eG, validation: eJ } = (0, H.V$)(), eZ = (0, et.j)(), eQ = (function(e10 = {}) {
      let { id: t10, implicit: n3 = false, controlRef: l2 } = e10, { controlId: o2, registerControlId: a2 } = (0, B.H)(), s2 = (0, $.e)(t10), d2 = n3 ? o2 : void 0, f2 = (0, c.j)(() => /* @__PURE__ */ Symbol("labelable-control")), h2 = r.useRef(false), v2 = r.useRef(null != t10), g2 = (0, u.K)(() => {
        h2.current && a2 !== p.tE && (h2.current = false, a2(f2.current, void 0));
      });
      return (0, i.g)(() => {
        let e11;
        if (a2 !== p.tE) {
          if (n3) {
            let n4 = l2?.current;
            e11 = (0, k.vq)(n4) && null != n4.closest("label") ? t10 ?? null : d2 ?? s2;
          } else if (null != t10) v2.current = true, e11 = t10;
          else {
            if (!v2.current) return void g2();
            e11 = s2;
          }
          if (void 0 === e11) return void g2();
          h2.current = true, a2(f2.current, e11);
        }
      }, [t10, l2, d2, a2, n3, s2, f2, g2]), r.useEffect(() => g2, [g2]), o2 ?? s2;
    })({ id: er2 }), e0 = z({ locale: eF }), [e1, e5] = r.useState(false), [e22, e3] = r.useState(null), e9 = r.useRef([]), e7 = r.useRef([]), e8 = r.useRef(null), e6 = r.useRef(null), e4 = r.useRef(null), te = r.useRef(null), tt = r.useRef(null), tn = r.useRef(true), tr = r.useRef(false), tl = r.useRef(null), ti = r.useRef(null), tu = r.useRef(null), to = r.useRef(ee), ta = r.useRef(null), ts = r.useRef([]), tc = r.useRef([]), td = e_ || eg, tf = ez ?? eh, tp = "multiple" === ef, th = "single" === ef, tv = void 0 !== es || void 0 !== ea, tg = void 0 !== eE, tm = void 0 !== eR;
    t2 = "always" === ek ? "always" : !!ek && "input-change";
    let [ty, tb] = l({ controlled: eu, default: tp ? ei ?? p.Ml : ei, name: "Combobox", state: "selectedValue" }), tx = r.useMemo(() => null === ew ? () => true : void 0 !== ew ? ew : th && !e1 ? (e10, t10) => {
      if (null == e10) return false;
      if (!t10) return true;
      let n3 = (0, L.yg)(e10, eT), r2 = null != ty ? (0, L.yg)(ty, eT) : "";
      return !!(r2 && e0.contains(r2, t10)) && r2.length === t10.length || e0.contains(n3, t10);
    } : (e10, t10) => {
      if (null == e10) return false;
      let n3 = (0, L.yg)(e10, eT);
      return e0.contains(n3, t10);
    }, [ew, th, ty, e1, e0, eT]), tE = (0, c.j)(() => tv ? ea ?? "" : th ? (0, L.yg)(ty, eT) : "").current, [tR, tw] = l({ controlled: es, default: tE, name: "Combobox", state: "inputValue" }), [tS, tk] = l({ controlled: ec, default: ed, name: "Combobox", state: "open" }), tI = (0, L.Li)(eE), tM = e22 ?? ("" === tR ? "" : String(tR).trim()), tP = th ? (0, L.yg)(ty, eT) : "", tT = th && !e1 && "" !== tM && "" !== tP && tP.length === tM.length && e0.contains(tP, tM), tC = tT ? "" : tM, tA = tg && tm && tT, tO = r.useMemo(() => eE ? tI ? eE.flatMap((e10) => e10.items) : eE : p.Ml, [eE, tI]), tq = r.useMemo(() => {
      if (eR && !tA) return eR;
      if (!eE) return p.Ml;
      if (tI) {
        let e11 = [], t10 = 0;
        for (let n3 of eE) {
          if (eV > -1 && t10 >= eV) break;
          let r2 = "" === tC ? n3.items : n3.items.filter((e12) => tx(e12, tC, eT));
          if (0 === r2.length) continue;
          let l2 = eV > -1 ? eV - t10 : 1 / 0, i2 = r2.slice(0, l2);
          if (i2.length > 0) {
            let r3 = { ...n3, items: i2 };
            e11.push(r3), t10 += i2.length;
          }
        }
        return e11;
      }
      if ("" === tC) return eV > -1 ? tO.slice(0, eV) : tO;
      let e10 = [];
      for (let t10 of tO) {
        if (eV > -1 && e10.length >= eV) break;
        tx(t10, tC, eT) && e10.push(t10);
      }
      return e10;
    }, [eR, tA, eE, tI, tC, eV, tx, eT, tO]), tj = r.useMemo(() => tI ? tq.flatMap((e10) => e10.items) : tq, [tq, tI]), tD = (0, c.j)(() => new d.i({ id: eQ, labelId: void 0, selectedValue: ty, open: tS, filter: tx, query: tM, items: eE, selectionMode: ef, listRef: e9, labelsRef: e7, popupRef: e8, emptyRef: tt, inputRef: e6, startDismissRef: e4, endDismissRef: te, keyboardActiveRef: tn, chipsContainerRef: tl, clearRef: ti, valuesRef: ts, allValuesRef: tc, selectionEventRef: tu, name: tf, form: ev, disabled: td, readOnly: em, required: ey, grid: ex, isGrouped: tI, virtualized: eO, openOnInputClick: eS, itemToStringLabel: eT, isItemEqualToValue: eA, modal: eD, autoHighlight: t2, submitOnItemClick: eH, hasInputValue: tv, mounted: false, forceMounted: false, transitionStatus: "idle", inline: eq, activeIndex: null, selectedIndex: null, popupProps: {}, inputProps: {}, triggerProps: {}, itemProps: p.t0, positionerElement: null, listElement: null, triggerElement: null, inputElement: null, inputGroupElement: null, popupSide: null, openMethod: null, inputInsidePopup: true, inputOwnsFormValue: "none" === ef, onOpenChangeComplete: el2 || p.tE, setOpen: p.tE, setInputValue: p.tE, setSelectedValue: p.tE, setIndices: p.tE, onItemHighlighted: p.tE, handleSelection: p.tE, forceMount: p.tE, requestSubmit: p.tE })).current, tV = "none" === ef ? tR : ty, tK = r.useMemo(() => "none" === ef ? tV : Array.isArray(ty) ? ty.map((e10) => (0, L.T)(e10, eC)) : (0, L.T)(ty, eC), [tV, eC, ef, ty]), tN = (0, u.K)(ep), tF = (0, u.K)(el2), tH = (0, f.P)(tD, N.T.activeIndex), tW = (0, f.P)(tD, N.T.selectedIndex), t$ = (0, f.P)(tD, N.T.positionerElement), tB = (0, f.P)(tD, N.T.listElement), tL = (0, f.P)(tD, N.T.triggerElement), tU = (0, f.P)(tD, N.T.inputElement), tz = (0, f.P)(tD, N.T.inputGroupElement), t_ = (0, f.P)(tD, N.T.inline), tX = (0, f.P)(tD, N.T.inputInsidePopup), tY = (0, f.P)(tD, N.T.inputOwnsFormValue), tG = (0, a.u)(tL), { mounted: tJ, setMounted: tZ, transitionStatus: tQ } = (0, _.$)(tS), { openMethod: t0, triggerProps: t1 } = (function(e10) {
      let [t10, n3] = r.useState(null), l2 = (function(e11, t11) {
        let { onClick: n4, onPointerDown: l3 } = (function(e12) {
          let t12 = r.useRef(""), n5 = r.useCallback((n6) => {
            n6.defaultPrevented || (t12.current = n6.pointerType, e12(n6, n6.pointerType));
          }, [e12]);
          return { onClick: r.useCallback((n6) => {
            if (0 === n6.detail) return void e12(n6, "keyboard");
            "pointerType" in n6 ? e12(n6, n6.pointerType) : e12(n6, t12.current), t12.current = "";
          }, [e12]), onPointerDown: n5 };
        })((0, u.K)((n5, r2) => {
          ("function" == typeof e11 ? e11() : e11) || t11(r2 || (X.un ? "touch" : ""));
        }));
        return r.useMemo(() => ({ onClick: n4, onPointerDown: l3 }), [n4, l3]);
      })(e10, n3);
      return Y(e10, (t11) => {
        t11 && !e10 && n3(null);
      }), r.useMemo(() => ({ openMethod: t10, triggerProps: l2 }), [t10, l2]);
    })(tS);
    !(function(e10, t10, n3, l2, u2 = true) {
      let { registerFieldControl: o2 } = (0, H.V$)(), a2 = r.useRef(null);
      a2.current || (a2.current = /* @__PURE__ */ Symbol()), (0, i.g)(() => {
        let r2 = a2.current;
        if (r2 && u2) return o2(r2, { controlRef: e10, getValue: l2, id: t10, value: n3 }), () => {
          o2(r2, void 0);
        };
      }, [e10, u2, l2, t10, o2, n3]);
    })(tX ? tG : e6, eQ, tV, (0, u.K)(() => tK));
    let t5 = (0, u.K)(() => {
      eE ? e7.current = tj.map((e10) => (0, L.yg)(e10, eT)) : tD.set("forceMounted", true);
    }), t22 = r.useRef(ty);
    (0, i.g)(() => {
      ty !== t22.current && t5();
    }, [t5, ty]);
    let t3 = (0, u.K)((e10) => {
      tD.update(e10);
      let t10 = e10.type || "none";
      if (void 0 !== e10.activeIndex) if (null === e10.activeIndex) to.current !== ee && (to.current = ee, tN(void 0, (0, x.M)(t10, void 0, { index: -1 })));
      else {
        let n3 = ts.current[e10.activeIndex];
        to.current = { value: n3, index: e10.activeIndex }, tN(n3, (0, x.M)(t10, void 0, { index: e10.activeIndex }));
      }
    }), t9 = (0, u.K)((n3, r2) => {
      if (tr.current = r2.reason === E.qs, e2.onInputValueChange?.(n3, r2), !r2.isCanceled) {
        if (r2.reason === E.pf) {
          let e10 = r2.event, l2 = e10.inputType;
          if ("compositionend" === e10.type || null != l2 && "" !== l2 && "insertReplacementText" !== l2) {
            let e11 = "" !== n3.trim();
            e11 && e5(true), ta.current = { hasQuery: e11 }, e11 && t2 && null == tD.state.activeIndex && tD.set("activeIndex", 0);
          }
        }
        tw(n3);
      }
    }), t7 = (0, u.K)((t10, n3) => {
      if (tS !== t10 && ("escape-key" === n3.reason && tg && 0 === tj.length && !tD.state.emptyRef.current && n3.allowPropagation(), e2.onOpenChange?.(t10, n3), !n3.isCanceled && (t10 && tp && tX && !t_ && null !== e22 && (e5(false), e3(null), "" !== tR && t9("", (0, x.d)(E.qs, n3.event))), !t10 && e1 && (th ? (t_ || e3(tM), "" === tM && e5(false)) : tp && (t_ || e3(tM), tX && t3({ activeIndex: null }), (!tX || t_) && t9("", (0, x.d)(E.qs, n3.event)))), tk(t10), !t10 && tX && (n3.reason === E.Xn || n3.reason === E.Np)) && (eX(true), eY(false), "onBlur" === eG))) {
        let e10 = "none" === ef ? tR : ty;
        eJ.commit(e10);
      }
    }), t8 = (0, u.K)((e10, t10) => {
      eo?.(e10, t10), !t10.isCanceled && (tb(e10), ("none" === ef && e8.current && ej || th && !tD.state.inputInsidePopup) && t9((0, L.yg)(e10, eT), (0, x.d)(t10.reason, t10.event)), th && null != e10 && t10.reason !== E.pf && e1 && !t_ && e3(tM));
    }), t6 = (0, u.K)((e10, t10) => {
      let n3 = t10;
      if (void 0 === n3) {
        if (null === tH) return;
        n3 = ts.current[tH];
      }
      let r2 = (0, m.EW)(e10), l2 = tu.current ?? e10;
      tu.current = null;
      let i2 = (0, x.d)(E.Bo, l2), u2 = r2?.closest("a")?.getAttribute("href");
      if (u2) {
        u2.startsWith("#") && t7(false, i2);
        return;
      }
      if (tp) {
        let e11 = Array.isArray(ty) ? ty : [];
        if (t8((0, Z.kJ)(e11, n3, tD.state.isItemEqualToValue) ? (0, Z.Ai)(e11, n3, tD.state.isItemEqualToValue) : [...e11, n3], i2), !(e6.current && "" !== e6.current.value.trim())) return;
        tD.state.inputInsidePopup ? t9("", (0, x.d)(E.qs, i2.event)) : t7(false, i2);
      } else t8(n3, i2), t7(false, i2);
    }), t4 = (0, u.K)(() => {
      if (!tD.state.submitOnItemClick) return;
      let e10 = eJ.inputRef.current?.form ?? tD.state.inputElement?.form;
      e10 && "function" == typeof e10.requestSubmit && e10.requestSubmit();
    }), ne = (0, u.K)(() => {
      if (tZ(false), tF?.(false), e5(false), e3(null), "none" === ef ? t3({ activeIndex: null, selectedIndex: null }) : t3({ activeIndex: null }), tp && e6.current && "" !== e6.current.value && !tr.current && t9("", (0, x.d)(E.qs)), th) if (tD.state.inputInsidePopup) e6.current && "" !== e6.current.value && t9("", (0, x.d)(E.qs));
      else {
        let e10 = (0, L.yg)(ty, eT);
        if (e6.current && e6.current.value !== e10) {
          let t10 = "" === e10 ? E.qs : E.dv;
          t9(e10, (0, x.d)(t10));
        }
      }
    }), nt = r.useMemo(() => t_ && t$ ? { current: t$.closest('[role="dialog"]') } : e8, [t_, t$]);
    (0, F.v)({ enabled: !e2.actionsRef, open: tS, ref: nt, onComplete() {
      tS || ne();
    } }), r.useImperativeHandle(e2.actionsRef, () => ({ unmount: ne }), [ne]), (0, i.g)(function() {
      if (tS || "none" === ef) return;
      let e10 = eE ? tO : tc.current;
      if (tp) {
        let t10 = Array.isArray(ty) ? ty : [], n3 = t10[t10.length - 1], r2 = (0, Z.Vz)(e10, n3, eA);
        t3({ selectedIndex: -1 === r2 ? null : r2 });
      } else {
        let t10 = (0, Z.Vz)(e10, ty, eA);
        t3({ selectedIndex: -1 === t10 ? null : t10 });
      }
    }, [tS, ty, eE, ef, tO, tp, eA, t3]), (0, i.g)(() => {
      eE && (ts.current = tj, e9.current.length = tj.length);
    }, [eE, tj]), (0, i.g)(() => {
      let e10 = ta.current;
      if (e10 && (e10.hasQuery ? t2 && tD.set("activeIndex", 0) : "always" === t2 && tD.set("activeIndex", 0), ta.current = null), !tS && !t_) return;
      let n3 = tg || tm ? tj : ts.current, r2 = tD.state.activeIndex;
      if (null == r2) return "always" === t2 && n3.length > 0 ? void tD.set("activeIndex", 0) : void (to.current !== ee && (to.current = ee, tD.state.onItemHighlighted(void 0, (0, x.M)(E.dv, void 0, { index: -1 }))));
      if (r2 >= n3.length) {
        to.current !== ee && (to.current = ee, tD.state.onItemHighlighted(void 0, (0, x.M)(E.dv, void 0, { index: -1 }))), tD.set("activeIndex", null);
        return;
      }
      let l2 = n3[r2], i2 = to.current.value, u2 = i2 !== Q && (0, Z.tl)(l2, i2, tD.state.isItemEqualToValue);
      to.current.index === r2 && u2 || (to.current = { value: l2, index: r2 }, tD.state.onItemHighlighted(l2, (0, x.M)(E.dv, void 0, { index: r2 })));
    }, [tH, t2, tm, tg, tj, t_, tS, tD]), (0, i.g)(() => {
      if ("none" === ef) return void eU("" !== String(tR));
      eU(tp ? Array.isArray(ty) && ty.length > 0 : null != ty);
    }, [eU, ef, tR, ty, tp]), r.useEffect(() => {
      tg && t2 && 0 === tj.length && t3({ activeIndex: null });
    }, [tg, t2, tj.length, t3]), Y(tM, () => {
      tS && "" !== tM && tM !== String(tE) && e5(true);
    }), Y(ty, () => {
      if ("none" !== ef && (eW(tf), e$(ty !== eB.initialValue), eL() ? eJ.commit(ty) : eJ.commit(ty, true), th && !tv && !tX)) {
        let e10 = (0, L.yg)(ty, eT);
        tR !== e10 && t9(e10, (0, x.d)(E.dv));
      }
    }), Y(tR, () => {
      "none" === ef && (eW(tf), e$(tR !== eB.initialValue), eL() ? eJ.commit(tR) : eJ.commit(tR, true));
    }), Y(eE, () => {
      if (!th || tv || tX || e1) return;
      let e10 = (0, L.yg)(ty, eT);
      tR !== e10 && t9(e10, (0, x.d)(E.dv));
    });
    let nn = (0, h.P)({ open: !!t_ || tS, onOpenChange: t7, elements: { reference: tX ? tL : tU, floating: t$ } });
    t_ || (n2 = ex ? "grid" : "listbox", U2 = tS ? "true" : "false");
    let nr = r.useMemo(() => {
      let e10 = tU?.tagName === "INPUT", t10 = null == tU || e10, r2 = t10 || tS, l2 = t10 ? { autoComplete: "off", spellCheck: "false", autoCorrect: "off", autoCapitalize: "none" } : {};
      return r2 && (l2.role = "combobox", l2["aria-expanded"] = U2, l2["aria-haspopup"] = n2, l2["aria-controls"] = tS ? tB?.id : void 0, l2["aria-autocomplete"] = eK), { reference: l2, floating: { role: "presentation" } };
    }, [tU, tS, U2, n2, tB?.id, eK]), nl = (function(e10, t10 = {}) {
      let { enabled: n3 = true, event: l2 = "click", toggle: i2 = true, ignoreMouse: u2 = false, stickIfOpen: o2 = true, touchOpenDelay: a2 = 0, reason: s2 = E.Ui } = t10, c2 = "rootStore" in e10 ? e10.rootStore : e10, d2 = c2.context.dataRef, f2 = r.useRef(void 0), h2 = (0, v.N)(), R2 = (0, g.Z)(), w2 = r.useMemo(() => {
        function e11(e12, t12, n4, r2) {
          let l3 = (0, x.d)(s2, t12, n4);
          e12 && "touch" === r2 && a2 > 0 ? R2.start(a2, () => {
            c2.setOpen(true, l3);
          }) : c2.setOpen(e12, l3);
        }
        function t11(e12, t12, n4) {
          let r2 = d2.current.openEvent, l3 = c2.select("domReferenceElement") !== t12;
          return !!e12 && !!l3 || !e12 || !i2 || !!r2 && !!o2 && !n4(r2.type);
        }
        return { onPointerDown(e12) {
          f2.current = e12.pointerType;
        }, onMouseDown(n4) {
          let r2 = f2.current, i3 = n4.nativeEvent, o3 = c2.select("open");
          if (0 !== n4.button || "click" === l2 || (0, b.Go)(r2, true) && u2) return;
          let a3 = t11(o3, n4.currentTarget, (e12) => "click" === e12 || "mousedown" === e12), s3 = (0, m.EW)(i3);
          if ((0, y.$u)(s3)) return void e11(a3, i3, s3, r2);
          let d3 = n4.currentTarget;
          h2.request(() => {
            e11(a3, i3, d3, r2);
          });
        }, onClick(n4) {
          if ("mousedown-only" === l2) return;
          let r2 = f2.current;
          if ("mousedown" === l2 && r2) {
            f2.current = void 0;
            return;
          }
          (0, b.Go)(r2, true) && u2 || e11(t11(c2.select("open"), n4.currentTarget, (e12) => "click" === e12 || "mousedown" === e12 || "keydown" === e12 || "keyup" === e12), n4.nativeEvent, n4.currentTarget, r2);
        }, onKeyDown() {
          f2.current = void 0;
        } };
      }, [d2, l2, u2, s2, c2, o2, i2, h2, R2, a2]);
      return r.useMemo(() => n3 ? { reference: w2 } : p.t0, [n3, w2]);
    })(nn, { enabled: !em && !td && eS, event: "mousedown-only", toggle: false, touchOpenDelay: 100 * !tX, reason: E._J }), ni = (function(e10, t10 = {}) {
      let { enabled: n3 = true, escapeKey: l2 = true, outsidePress: i2 = true, outsidePressEvent: o2 = "sloppy", referencePress: a2 = C, referencePressEvent: s2 = "sloppy", bubbles: c2, externalTree: d2 } = t10, f2 = "rootStore" in e10 ? e10.rootStore : e10, p2 = f2.useState("open"), h2 = f2.useState("floatingElement"), { dataRef: v2 } = f2.context, A2 = (0, I.cq)(d2), O2 = (0, u.K)("function" == typeof i2 ? i2 : () => false), q2 = "function" == typeof i2 ? O2 : i2, j2 = false !== q2, D2 = (0, u.K)(() => o2), { escapeKey: V2, outsidePress: K2 } = { escapeKey: "boolean" == typeof c2 ? c2 : c2?.escapeKey ?? false, outsidePress: "boolean" == typeof c2 ? c2 : c2?.outsidePress ?? true }, N2 = r.useRef(false), F2 = r.useRef(false), H2 = r.useRef(false), W2 = r.useRef(false), $2 = r.useRef(""), B2 = r.useRef(null), L2 = (0, g.Z)(), U3 = (0, g.Z)(), z2 = (0, u.K)(() => {
        U3.clear(), v2.current.insideReactTree = false;
      }), _2 = (0, u.K)((e11) => {
        let t11 = v2.current.floatingContext?.nodeId;
        return (A2 ? (0, P.CM)(A2.nodesRef.current, t11) : []).some((t12) => t12.context?.open && !t12.context.dataRef.current[e11]);
      }), X2 = (0, u.K)((e11) => (0, y.F2)(e11, f2.select("floatingElement")) || (0, y.F2)(e11, f2.select("domReferenceElement"))), Y2 = (0, u.K)((e11) => {
        a2() && f2.setOpen(false, (0, x.d)(E.Ui, e11.nativeEvent));
      }), G2 = (0, u.K)((e11) => {
        if (!p2 || !n3 || !l2 || "Escape" !== e11.key || W2.current || !V2 && _2("__escapeKeyBubbles")) return;
        let t11 = (0, b.O_)(e11) ? e11.nativeEvent : e11, r2 = (0, x.d)(E.jv, t11);
        f2.setOpen(false, r2), r2.isCanceled || e11.preventDefault(), V2 || r2.isPropagationAllowed || e11.stopPropagation();
      }), J2 = (0, u.K)(() => {
        v2.current.insideReactTree = true, U3.start(0, z2);
      }), Z2 = (0, u.K)((e11) => {
        if (!p2 || !n3 || 0 !== e11.button) return;
        let t11 = (0, m.EW)(e11.nativeEvent);
        (0, m.gR)(f2.select("floatingElement"), t11) && (N2.current || (N2.current = true, F2.current = false));
      }), Q2 = (0, u.K)((e11) => {
        p2 && n3 && (e11.defaultPrevented || e11.nativeEvent.defaultPrevented) && N2.current && (F2.current = true);
      });
      r.useEffect(() => {
        if (!p2 || !n3) return;
        v2.current.__escapeKeyBubbles = V2, v2.current.__outsidePressBubbles = K2;
        let e11 = new g.E(), t11 = new g.E();
        function r2() {
          H2.current = true, t11.start(0, () => {
            H2.current = false;
          });
        }
        function i3() {
          N2.current = false, F2.current = false;
        }
        function u2() {
          let e12 = $2.current, t12 = D2(), n4 = "function" == typeof t12 ? t12() : t12;
          return "string" == typeof n4 ? n4 : n4["pen" !== e12 && e12 ? e12 : "mouse"];
        }
        function o3(e12) {
          let t12 = v2.current.floatingContext?.nodeId, n4 = A2 && (0, P.CM)(A2.nodesRef.current, t12).some((t13) => (0, y.F2)(e12, t13.context?.elements.floating));
          return X2(e12) || n4;
        }
        function a3(e12) {
          if ((function(e13) {
            let t12 = u2();
            return "intentional" === t12 && "click" !== e13.type || "sloppy" === t12 && "click" === e13.type;
          })(e12)) {
            "click" === e12.type || X2(e12) || (t11.clear(), H2.current = false), z2();
            return;
          }
          if (v2.current.insideReactTree) return void z2();
          let n4 = (0, m.EW)(e12), r3 = `[${(0, M.F)("inert")}]`, l3 = (0, k.vq)(n4) ? n4.getRootNode() : null, i4 = Array.from(((0, k.Ng)(l3) ? l3 : (0, S.R)(f2.select("floatingElement"))).querySelectorAll(r3)), a4 = f2.context.triggerElements;
          if (n4 && (a4.hasElement(n4) || a4.hasMatchingElement((e13) => (0, m.gR)(e13, n4)))) return;
          let s4 = (0, k.vq)(n4) ? n4 : null;
          for (; s4 && !(0, k.eu)(s4); ) {
            let e13 = (0, k.$4)(s4);
            if ((0, k.eu)(e13) || !(0, k.vq)(e13)) break;
            s4 = e13;
          }
          if (i4.length && (0, k.vq)(n4) && !(0, y.tZ)(n4) && !(0, m.gR)(n4, f2.select("floatingElement")) && i4.every((e13) => !(0, m.gR)(s4, e13))) return;
          if ((0, k.sb)(n4) && !("touches" in e12)) {
            let t12 = (0, k.eu)(n4), r4 = (0, k.L9)(n4), l4 = /auto|scroll/, i5 = t12 || l4.test(r4.overflowX), u3 = t12 || l4.test(r4.overflowY), o4 = i5 && n4.clientWidth > 0 && n4.scrollWidth > n4.clientWidth, a5 = u3 && n4.clientHeight > 0 && n4.scrollHeight > n4.clientHeight, s5 = "rtl" === r4.direction, c4 = a5 && (s5 ? e12.offsetX <= n4.offsetWidth - n4.clientWidth : e12.offsetX > n4.clientWidth), d4 = o4 && e12.offsetY > n4.clientHeight;
            if (c4 || d4) return;
          }
          if (!o3(e12)) {
            if ("intentional" === u2() && H2.current) {
              t11.clear(), H2.current = false;
              return;
            }
            ("function" != typeof q2 || q2(e12)) && (_2("__outsidePressBubbles") || (f2.setOpen(false, (0, x.d)(E.Np, e12)), z2()));
          }
        }
        function s3(e12) {
          if ("sloppy" !== u2() || !f2.select("open") || !n3 || X2(e12)) return;
          let t12 = e12.touches[0];
          t12 && (B2.current = { startTime: Date.now(), startX: t12.clientX, startY: t12.clientY, dismissOnTouchEnd: false, dismissOnMouseDown: true }, L2.start(1e3, () => {
            B2.current && (B2.current.dismissOnTouchEnd = false, B2.current.dismissOnMouseDown = false);
          }));
        }
        function c3(e12, t12) {
          let n4 = (0, m.EW)(e12);
          if (!n4) return;
          let r3 = (0, R.q)(n4, e12.type, () => {
            t12(e12), r3();
          });
        }
        function d3(e12) {
          L2.clear(), "pointerdown" === e12.type && ($2.current = e12.pointerType), ("mousedown" !== e12.type || !B2.current || B2.current.dismissOnMouseDown) && c3(e12, (e13) => {
            if ("pointerdown" === e13.type) "sloppy" !== u2() || "touch" === e13.pointerType || !f2.select("open") || !n3 || X2(e13) || a3(e13);
            else a3(e13);
          });
        }
        function b2(e12) {
          if (!N2.current) return;
          let n4 = F2.current;
          if (i3(), "intentional" === u2()) {
            if ("pointercancel" === e12.type) {
              n4 && r2();
              return;
            }
            if (!o3(e12)) {
              if (n4) return void r2();
              ("function" != typeof q2 || q2(e12)) && (t11.clear(), H2.current = true, z2());
            }
          }
        }
        function I2(e12) {
          if ("sloppy" !== u2() || !B2.current || X2(e12)) return;
          let t12 = e12.touches[0];
          if (!t12) return;
          let n4 = Math.abs(t12.clientX - B2.current.startX), r3 = Math.abs(t12.clientY - B2.current.startY), l3 = Math.sqrt(n4 * n4 + r3 * r3);
          l3 > 5 && (B2.current.dismissOnTouchEnd = true), l3 > 10 && (a3(e12), L2.clear(), B2.current = null);
        }
        function T2(e12) {
          "sloppy" !== u2() || !B2.current || X2(e12) || (B2.current.dismissOnTouchEnd && a3(e12), L2.clear(), B2.current = null);
        }
        let C2 = (0, S.R)(h2), O3 = (0, w.g)(l2 && (0, w.g)((0, R.q)(C2, "keydown", G2), (0, R.q)(C2, "compositionstart", function() {
          e11.clear(), W2.current = true;
        }), (0, R.q)(C2, "compositionend", function() {
          e11.start(5 * !!(0, k.Tc)(), () => {
            W2.current = false;
          });
        })), j2 && (0, w.g)((0, R.q)(C2, "click", d3, true), (0, R.q)(C2, "pointerdown", d3, true), (0, R.q)(C2, "pointerup", b2, true), (0, R.q)(C2, "pointercancel", b2, true), (0, R.q)(C2, "mousedown", d3, true), (0, R.q)(C2, "mouseup", b2, true), (0, R.q)(C2, "touchstart", function(e12) {
          $2.current = "touch", c3(e12, s3);
        }, true), (0, R.q)(C2, "touchmove", function(e12) {
          c3(e12, I2);
        }, true), (0, R.q)(C2, "touchend", function(e12) {
          c3(e12, T2);
        }, true)));
        return () => {
          O3(), e11.clear(), t11.clear(), i3(), H2.current = false;
        };
      }, [v2, h2, l2, j2, q2, p2, n3, V2, K2, G2, z2, D2, _2, X2, A2, f2, L2]), r.useEffect(z2, [q2, z2]);
      let ee2 = r.useMemo(() => ({ onKeyDown: G2, [T[s2]]: Y2, ..."intentional" !== s2 && { onClick: Y2 } }), [G2, Y2, s2]), et2 = r.useMemo(() => ({ onKeyDown: G2, onPointerDown: Q2, onMouseDown: Q2, onClickCapture: J2, onMouseDownCapture(e11) {
        J2(), Z2(e11);
      }, onPointerDownCapture(e11) {
        J2(), Z2(e11);
      }, onMouseUpCapture: J2, onTouchEndCapture: J2, onTouchMoveCapture: J2 }), [G2, J2, Z2, Q2]);
      return r.useMemo(() => n3 ? { reference: ee2, floating: et2, trigger: ee2 } : {}, [n3, ee2, et2]);
    })(nn, { enabled: !em && !td && !t_, outsidePressEvent: { mouse: "sloppy", touch: "intentional" }, bubbles: !!t_ || void 0, outsidePress(e10) {
      let t10 = (0, m.EW)(e10);
      return !(0, m.gR)(tL, t10) && !(0, m.gR)(ti.current, t10) && !(0, m.gR)(tl.current, t10) && !(0, m.gR)(tz, t10);
    } }), nu = (function(e10, t10) {
      let { listRef: n3, activeIndex: l2, onNavigate: o2 = () => {
      }, enabled: s2 = true, selectedIndex: c2 = null, allowEscape: d2 = false, loopFocus: f2 = false, nested: p2 = false, rtl: h2 = false, virtual: g2 = false, focusItemOnOpen: R2 = "auto", focusItemOnHover: w2 = true, openOnArrowKeyDown: M2 = true, disabledIndices: P2, orientation: T2 = "vertical", parentOrientation: C2, cols: K2 = 1, id: N2, resetOnPointerLeave: F2 = true, externalTree: H2 } = t10, W2 = "rootStore" in e10 ? e10.rootStore : e10, $2 = W2.useState("open"), B2 = W2.useState("floatingElement"), L2 = W2.useState("domReferenceElement"), U3 = W2.context.dataRef, z2 = (0, y.nd)(B2), _2 = (0, y.WZ)(L2), X2 = (0, a.u)(z2), Y2 = (0, I.R1)(), G2 = (0, I.cq)(H2), J2 = r.useRef(R2), Z2 = r.useRef(c2 ?? -1), Q2 = r.useRef(null), ee2 = r.useRef(true), et2 = (0, u.K)((e11) => {
        o2(-1 === Z2.current ? null : Z2.current, e11);
      }), en2 = r.useRef(et2), er3 = r.useRef(!!B2), el3 = r.useRef($2), ei2 = r.useRef(false), eu2 = r.useRef(false), eo2 = r.useRef(null), ea2 = (0, a.u)(P2), es2 = (0, a.u)($2), ec2 = (0, a.u)(c2), ed2 = (0, a.u)(F2), ef2 = (0, v.N)(), ep2 = (0, v.N)(), eh2 = (0, u.K)(() => {
        function e11(e12) {
          g2 ? G2?.events.emit("virtualfocus", e12) : eo2.current = (0, q.p)(e12, { sync: ei2.current, preventScroll: true });
        }
        let t11 = n3.current[Z2.current], r2 = eu2.current;
        t11 && e11(t11), (ei2.current ? (e12) => e12() : (e12) => ef2.request(e12))(() => {
          let l3 = n3.current[Z2.current] || t11;
          l3 && (t11 || e11(l3), ex2 && (r2 || !ee2.current) && l3.scrollIntoView?.({ block: "nearest", inline: "nearest" }));
        });
      });
      (0, i.g)(() => {
        U3.current.orientation = T2;
      }, [U3, T2]), (0, i.g)(() => {
        s2 && ($2 && B2 ? (Z2.current = c2 ?? -1, J2.current && null != c2 && (eu2.current = true, et2())) : er3.current && (Z2.current = -1, en2.current()));
      }, [s2, $2, B2, c2, et2]), (0, i.g)(() => {
        if (s2) {
          if (!$2) {
            ei2.current = false;
            return;
          }
          if (B2) if (null == l2) {
            if (ei2.current = false, null != ec2.current) return;
            if (er3.current && (Z2.current = -1, eh2()), (!el3.current || !er3.current) && J2.current && (null != Q2.current || true === J2.current && null == Q2.current)) {
              let e11 = 0, t11 = () => {
                null == n3.current[0] ? (e11 < 2 && (e11 ? (e12) => ep2.request(e12) : queueMicrotask)(t11), e11 += 1) : (Z2.current = null == Q2.current || V(Q2.current, T2, h2) || p2 ? (0, A.Zb)(n3) : (0, A.vB)(n3), Q2.current = null, et2());
              };
              t11();
            }
          } else (0, A.du)(n3.current, l2) || (Z2.current = l2, eh2(), eu2.current = false);
        }
      }, [s2, $2, B2, l2, ec2, p2, n3, T2, h2, et2, eh2, ep2]), (0, i.g)(() => {
        if (!s2 || B2 || !G2 || g2 || !er3.current) return;
        let e11 = G2.nodesRef.current, t11 = e11.find((e12) => e12.id === Y2)?.context?.elements.floating, n4 = (0, m.RS)((0, S.R)(B2)), r2 = e11.some((e12) => e12.context && (0, m.gR)(e12.context.elements.floating, n4));
        t11 && !r2 && ee2.current && t11.focus({ preventScroll: true });
      }, [s2, B2, G2, Y2, g2]), (0, i.g)(() => {
        en2.current = et2, el3.current = $2, er3.current = !!B2;
      }), (0, i.g)(() => {
        $2 || (Q2.current = null, J2.current = R2);
      }, [$2, R2]);
      let ev2 = null != l2, eg2 = (0, u.K)((e11) => {
        if (!es2.current) return;
        let t11 = n3.current.indexOf(e11.currentTarget);
        -1 !== t11 && (Z2.current !== t11 || l2 !== t11) && (Z2.current = t11, et2(e11));
      }), em2 = (0, u.K)(() => C2 ?? G2?.nodesRef.current.find((e11) => e11.id === Y2)?.context?.dataRef?.current.orientation), ey2 = (0, u.K)(() => (0, A.Zb)(n3, ea2.current)), eb2 = (0, u.K)((e11) => {
        if (ee2.current = false, ei2.current = true, 229 === e11.which || !es2.current && e11.currentTarget === X2.current) return;
        if (p2 && (function(e12, t12, n4, r3) {
          let l4 = n4 ? e12 === O.RJ : e12 === O.eR, i2 = e12 === O.il;
          return "both" === t12 || "horizontal" === t12 && r3 && r3 > 1 ? "Escape" === e12 : j(t12, l4, i2);
        })(e11.key, T2, h2, K2)) {
          D(e11.key, em2()) || (0, b.jo)(e11), W2.setOpen(false, (0, x.d)(E.Dq, e11.nativeEvent)), (0, k.sb)(L2) && (g2 ? G2?.events.emit("virtualfocus", L2) : L2.focus());
          return;
        }
        let t11 = Z2.current, r2 = (0, A.Zb)(n3, P2), l3 = (0, A.vB)(n3, P2);
        if (_2 || ("Home" === e11.key && ((0, b.jo)(e11), Z2.current = r2, et2(e11)), "End" === e11.key && ((0, b.jo)(e11), Z2.current = l3, et2(e11))), K2 > 1) {
          let t12 = Array.from({ length: n3.current.length }, () => ({ width: 1, height: 1 })), i2 = (0, A.zf)(t12, K2, false), u2 = i2.findIndex((e12) => null != e12 && !(0, A.FP)(n3.current, e12, P2)), o3 = i2.reduce((e12, t13, r3) => null == t13 || (0, A.FP)(n3.current, t13, P2) ? e12 : r3, -1), a2 = i2[(0, A.Kg)(i2.map((e12) => null != e12 ? n3.current[e12] : null), { event: e11, orientation: T2, loopFocus: f2, rtl: h2, cols: K2, disabledIndices: (0, A.Y3)([...("function" != typeof P2 ? P2 : null) || n3.current.map((e12, t13) => (0, A.FP)(n3.current, t13, P2) ? t13 : void 0), void 0], i2), minIndex: u2, maxIndex: o3, prevIndex: (0, A.fl)(Z2.current > l3 ? r2 : Z2.current, t12, i2, K2, e11.key === O.Jd ? "bl" : e11.key === (h2 ? O.eR : O.RJ) ? "tr" : "tl"), stopEvent: true })];
          if (null != a2 && (Z2.current = a2, et2(e11)), "both" === T2) return;
        }
        if (D(e11.key, T2)) {
          if ((0, b.jo)(e11), $2 && !g2 && (0, m.RS)(e11.currentTarget.ownerDocument) === e11.currentTarget) {
            Z2.current = V(e11.key, T2, h2) ? r2 : l3, et2(e11);
            return;
          }
          V(e11.key, T2, h2) ? f2 ? t11 >= l3 ? d2 && t11 !== n3.current.length ? Z2.current = -1 : (ei2.current = false, Z2.current = r2) : Z2.current = (0, A.BF)(n3.current, { startingIndex: t11, disabledIndices: P2 }) : Z2.current = Math.min(l3, (0, A.BF)(n3.current, { startingIndex: t11, disabledIndices: P2 })) : f2 ? t11 <= r2 ? d2 && -1 !== t11 ? Z2.current = n3.current.length : (ei2.current = false, Z2.current = l3) : Z2.current = (0, A.BF)(n3.current, { startingIndex: t11, decrement: true, disabledIndices: P2 }) : Z2.current = Math.max(r2, (0, A.BF)(n3.current, { startingIndex: t11, decrement: true, disabledIndices: P2 })), (0, A.du)(n3.current, Z2.current) && (Z2.current = -1), et2(e11);
        }
      }), ex2 = r.useMemo(() => ({ onFocus(e11) {
        ei2.current = true, eg2(e11);
      }, onClick: ({ currentTarget: e11 }) => e11.focus({ preventScroll: true }), onMouseMove(e11) {
        ei2.current = true, eu2.current = false, w2 && eg2(e11);
      }, onPointerLeave(e11) {
        if (!es2.current || !ee2.current || "touch" === e11.pointerType) return;
        ei2.current = true;
        let t11 = e11.relatedTarget;
        if (!(!w2 || n3.current.includes(t11)) && ed2.current && (eo2.current?.(), eo2.current = null, Z2.current = -1, et2(e11), !g2)) {
          let e12 = X2.current, t12 = (0, m.RS)((0, S.R)(e12));
          e12 && (0, m.gR)(e12, t12) && e12.focus({ preventScroll: true });
        }
      } }), [eg2, es2, X2, w2, n3, et2, ed2, g2]), eE2 = r.useMemo(() => g2 && $2 && ev2 && { "aria-activedescendant": `${N2}-${l2}` }, [g2, $2, ev2, N2, l2]), eR2 = r.useMemo(() => ({ "aria-orientation": "both" === T2 ? void 0 : T2, ...!_2 ? eE2 : {}, onKeyDown(e11) {
        if ("Tab" === e11.key && e11.shiftKey && $2 && !g2) {
          let t11 = (0, m.EW)(e11.nativeEvent);
          if (t11 && !(0, m.gR)(X2.current, t11)) return;
          (0, b.jo)(e11), W2.setOpen(false, (0, x.d)(E.Xn, e11.nativeEvent)), (0, k.sb)(L2) && L2.focus();
          return;
        }
        eb2(e11);
      }, onPointerMove() {
        ee2.current = true;
      } }), [eE2, eb2, X2, T2, _2, W2, $2, g2, L2]), ew2 = r.useMemo(() => {
        function e11(e12) {
          W2.setOpen(true, (0, x.d)(E.Dq, e12.nativeEvent, e12.currentTarget));
        }
        function t11(e12) {
          "auto" === R2 && (0, b.YF)(e12.nativeEvent) && (J2.current = !g2);
        }
        function n4(e12) {
          J2.current = R2, "auto" === R2 && (0, b.Pg)(e12.nativeEvent) && (J2.current = true);
        }
        return { onKeyDown(t12) {
          var n5, r2;
          let l3 = W2.select("open");
          ee2.current = false;
          let i2 = t12.key.startsWith("Arrow"), u2 = (n5 = t12.key, r2 = em2(), j(r2, h2 ? n5 === O.eR : n5 === O.RJ, n5 === O.Jd)), o3 = D(t12.key, T2), a2 = (p2 ? u2 : o3) || "Enter" === t12.key || "" === t12.key.trim();
          if (g2 && l3) return eb2(t12);
          if (l3 || M2 || !i2) {
            if (a2) {
              let e12 = D(t12.key, em2());
              Q2.current = p2 && e12 ? null : t12.key;
            }
            if (p2) {
              u2 && ((0, b.jo)(t12), l3 ? (Z2.current = ey2(), et2(t12)) : e11(t12));
              return;
            }
            o3 && (null != ec2.current && (Z2.current = ec2.current), (0, b.jo)(t12), !l3 && M2 ? e11(t12) : eb2(t12), l3 && et2(t12));
          }
        }, onFocus(e12) {
          W2.select("open") && !g2 && (Z2.current = -1, et2(e12));
        }, onPointerDown: n4, onPointerEnter: n4, onMouseDown: t11, onClick: t11 };
      }, [eb2, R2, ey2, p2, et2, W2, M2, T2, em2, h2, ec2, g2]), eS2 = r.useMemo(() => ({ ...eE2, ...ew2 }), [eE2, ew2]);
      return r.useMemo(() => s2 ? { reference: eS2, floating: eR2, item: ex2, trigger: ew2 } : {}, [s2, eS2, eR2, ew2, ex2]);
    })(nn, { enabled: !em && !td, id: eQ, listRef: e9, activeIndex: tH, selectedIndex: tW, virtual: true, loopFocus: eP, allowEscape: eP && !t2, focusItemOnOpen: !e1 && ("none" !== ef || !!t2) && "auto", focusItemOnHover: eM, resetOnPointerLeave: !eI, cols: ex ? 2 : 1, orientation: ex ? "horizontal" : void 0, rtl: "rtl" === eZ, disabledIndices: p.Ml, onNavigate(e10, t10) {
      (t10 || tS) && "ending" !== tQ && (t10 ? t3({ activeIndex: e10, type: tn.current ? "keyboard" : "pointer" }) : t3({ activeIndex: e10 }));
    } }), no = r.useMemo(() => (0, J.v6)(nu.reference, ni.reference, nl.reference, nr.reference), [nu.reference, ni.reference, nl.reference, nr.reference]), na = r.useMemo(() => (0, J.v6)(G, nu.floating, ni.floating, nr.floating), [nu.floating, ni.floating, nr.floating]), ns = r.useMemo(() => {
      let e10 = nu.item;
      return e10 ? { ...e10, onFocus: void 0 } : p.t0;
    }, [nu.item]), nc = r.useRef(true);
    nc.current && (nc.current = false, tD.update({ inline: eq, popupProps: na, inputProps: no, triggerProps: t1, itemProps: ns, setOpen: t7, setInputValue: t9, setSelectedValue: t8, setIndices: t3, onItemHighlighted: tN, handleSelection: t6, forceMount: t5, requestSubmit: t4 })), (0, i.g)(() => {
      tD.update({ id: eQ, selectedValue: ty, open: tS, mounted: tJ, transitionStatus: tQ, items: eE, inline: eq, popupProps: na, inputProps: no, triggerProps: t1, openMethod: t0, itemProps: ns, selectionMode: ef, name: tf, form: ev, disabled: td, readOnly: em, required: ey, grid: ex, isGrouped: tI, virtualized: eO, onOpenChangeComplete: tF, openOnInputClick: eS, itemToStringLabel: eT, modal: eD, autoHighlight: t2, isItemEqualToValue: eA, submitOnItemClick: eH, hasInputValue: tv, requestSubmit: t4, inputOwnsFormValue: "none" === ef && (eq || !tD.state.inputInsidePopup) });
    }, [tD, eQ, ty, tS, tJ, tQ, eE, na, no, ns, t0, t1, ef, tf, td, em, ey, eJ, ex, tI, eO, tF, eS, eT, eD, eA, eH, tv, eq, t4, t2, ev]);
    let nd = (0, o.a)(eb, eJ.inputRef), nf = r.useMemo(() => ({ query: tM, hasItems: tg, filteredItems: tq, flatFilteredItems: tj }), [tM, tg, tq, tj]), np = r.useMemo(() => Array.isArray(tV) ? "" : (0, L.T)(tV, eC), [tV, eC]), nh = tp && Array.isArray(ty) && ty.length > 0, nv = tp || "none" === ef && tY ? void 0 : tf, ng = r.useMemo(() => tp && Array.isArray(ty) && tf ? ty.map((e10) => {
      let t10 = (0, L.T)(e10, eC);
      return (0, en.jsx)("input", { type: "hidden", form: ev, name: tf, value: t10 }, t10);
    }) : null, [tp, ty, ev, tf, eC]), nm = (0, en.jsxs)(r.Fragment, { children: [e2.children, (0, en.jsx)("input", { ...eJ.getInputValidationProps({ onFocus() {
      if (tX) return void tL?.focus();
      (e6.current || tL)?.focus();
    }, onChange(e10) {
      if (e10.nativeEvent.defaultPrevented || td || em) return void e10.preventBaseUIHandler?.();
      let t10 = e10.currentTarget.value, n3 = (0, x.d)(E.dv, e10.nativeEvent);
      function r2() {
        if (tp) return;
        if ("none" === ef) {
          e$(t10 !== eB.initialValue), t9(t10, n3), eL() && eJ.commit(t10);
          return;
        }
        let e11 = ts.current.find((e12) => (0, L.T)(e12, eC).toLowerCase() === t10.toLowerCase() || (0, L.yg)(e12, eT).toLowerCase() === t10.toLowerCase());
        null != e11 && (e$(e11 !== eB.initialValue), t8?.(e11, n3), eL() && eJ.commit(e11));
      }
      eE ? r2() : (t5(), queueMicrotask(r2));
    } }), id: eQ && null == nv ? `${eQ}-hidden-input` : void 0, form: ev, name: nv, autoComplete: eN, disabled: td, required: ey && !nh, readOnly: em, value: np, ref: nd, style: nv ? s.a : s.Q, tabIndex: -1, "aria-hidden": true, suppressHydrationWarning: true }), ng] });
    return (0, en.jsx)(K.vx.Provider, { value: tD, children: (0, en.jsx)(K.Hw.Provider, { value: nn, children: (0, en.jsx)(K.kN.Provider, { value: nf, children: (0, en.jsx)(K.KR.Provider, { value: tR, children: nm }) }) }) });
  }
  function el(e2) {
    let { multiple: t2 = false, defaultValue: n2, value: r2, onValueChange: l2, autoComplete: i2, ...u2 } = e2;
    return (0, en.jsx)(er, { ...u2, selectionMode: t2 ? "multiple" : "single", selectedValue: r2, defaultSelectedValue: n2, onSelectedValueChange: l2, formAutoComplete: i2 });
  }
}, 62554: (e, t, n) => {
  n.d(t, { b: () => u, s: () => i });
  var r = n(38878), l = n(53239);
  let i = l.createContext(void 0);
  function u() {
    let e2 = l.useContext(i);
    if (!e2) throw Error((0, r.A)(19));
    return e2;
  }
}, 64719: (e, t, n) => {
  n.d(t, { I: () => en });
  var r = n(53239), l = n(77054), i = n(57229), u = n(82845), o = n(67341), a = n(68905), s = n(66961), c = n(89755), d = n(66875), f = n(36066), p = n(65833), h = n(28088), v = n(25479), g = n(54264), m = n(82984), y = n(54797), b = n(55365), x = n(71444), E = n(48080), R = n(94002), w = n(9069), S = n(92819), k = n(46013), I = n(43041);
  let M = { inert: /* @__PURE__ */ new WeakMap(), "aria-hidden": /* @__PURE__ */ new WeakMap() }, P = "data-base-ui-inert", T = { inert: /* @__PURE__ */ new WeakSet(), "aria-hidden": /* @__PURE__ */ new WeakSet() }, C = /* @__PURE__ */ new WeakMap(), A = 0, O = (e2, t2) => t2.map((t3) => {
    if (e2.contains(t3)) return t3;
    let n2 = (function e3(t4) {
      return t4 ? (0, i.Ng)(t4) ? t4.host : e3(t4.parentNode) : null;
    })(t3);
    return e2.contains(n2) ? n2 : null;
  }).filter((e3) => null != e3), q = (e2) => {
    let t2 = /* @__PURE__ */ new Set();
    return e2.forEach((e3) => {
      let n2 = e3;
      for (; n2 && !t2.has(n2); ) t2.add(n2), n2 = n2.parentNode;
    }), t2;
  }, j = (e2, t2, n2) => {
    let r2 = [], l2 = (e3) => {
      !e3 || n2.has(e3) || Array.from(e3.children).forEach((e4) => {
        "script" !== (0, i.mq)(e4) && (t2.has(e4) ? l2(e4) : r2.push(e4));
      });
    };
    return l2(e2), r2;
  };
  function D(e2, t2 = {}) {
    let { ariaHidden: n2 = false, inert: r2 = false, mark: l2 = true, markerIgnoreElements: i2 = [] } = t2, u2 = (0, v.R)(e2[0]).body;
    return (function(e3, t3, n3, r3, { mark: l3 = true, markerIgnoreElements: i3 = [] }) {
      let u3 = r3 ? "inert" : n3 ? "aria-hidden" : null, o2 = null, a2 = null, s2 = O(t3, e3), c2 = new Set(l3 ? O(t3, i3) : []), d2 = l3 ? j(t3, q(s2), new Set(s2)).filter((e4) => !c2.has(e4)) : [], f2 = [], p2 = [];
      if (u3) {
        let e4 = M[u3], n4 = T[u3];
        a2 = n4, o2 = e4;
        let r4 = O(t3, Array.from(t3.querySelectorAll("[aria-live]"))), l4 = s2.concat(r4);
        j(t3, q(l4), new Set(l4)).forEach((t4) => {
          let r5 = t4.getAttribute(u3), l5 = null !== r5 && "false" !== r5, i4 = (e4.get(t4) || 0) + 1;
          e4.set(t4, i4), f2.push(t4), 1 === i4 && l5 && n4.add(t4), l5 || t4.setAttribute(u3, "inert" === u3 ? "" : "true");
        });
      }
      return l3 && d2.forEach((e4) => {
        let t4 = (C.get(e4) || 0) + 1;
        C.set(e4, t4), p2.push(e4), 1 === t4 && e4.setAttribute(P, "");
      }), A += 1, () => {
        o2 && f2.forEach((e4) => {
          let t4 = (o2.get(e4) || 0) - 1;
          o2.set(e4, t4), t4 || (!a2?.has(e4) && u3 && e4.removeAttribute(u3), a2?.delete(e4));
        }), l3 && p2.forEach((e4) => {
          let t4 = (C.get(e4) || 0) - 1;
          C.set(e4, t4), t4 || e4.removeAttribute(P);
        }), (A -= 1) || (M.inert = /* @__PURE__ */ new WeakMap(), M["aria-hidden"] = /* @__PURE__ */ new WeakMap(), T.inert = /* @__PURE__ */ new WeakSet(), T["aria-hidden"] = /* @__PURE__ */ new WeakSet(), C = /* @__PURE__ */ new WeakMap());
      };
    })(e2, u2, n2, r2, { mark: l2, markerIgnoreElements: i2 });
  }
  var V = n(39862), K = n(3252), N = n(2781), F = n(79052), H = n(80263);
  let W = [];
  function $() {
    W = W.filter((e2) => e2.deref()?.isConnected);
  }
  function B() {
    return $(), W[W.length - 1]?.deref();
  }
  function L(e2, t2) {
    if (e2.hasAttribute("tabindex") && !e2.hasAttribute("data-tabindex") || !t2.current.includes("floating") && !e2.getAttribute("role")?.includes("dialog")) return;
    let n2 = (0, x.nq)(e2).filter((e3) => {
      let t3 = e3.getAttribute("data-tabindex") || "";
      return (0, x.AO)(e3) || e3.hasAttribute("data-tabindex") && !t3.startsWith("-");
    }), r2 = e2.getAttribute("tabindex");
    t2.current.includes("floating") || 0 === n2.length ? "0" !== r2 && e2.setAttribute("tabindex", "0") : ("-1" !== r2 || e2.hasAttribute("data-tabindex") && "-1" !== e2.getAttribute("data-tabindex")) && (e2.setAttribute("tabindex", "-1"), e2.setAttribute("data-tabindex", "-1"));
  }
  function U(e2) {
    let { context: t2, children: n2, disabled: l2 = false, initialFocus: M2 = true, returnFocus: P2 = true, restoreFocus: T2 = false, modal: C2 = true, closeOnFocusOut: A2 = true, openInteractionType: O2 = "", nextFocusableElement: q2, previousFocusableElement: j2, beforeContentFocusGuardRef: U2, externalTree: z2, getInsideElements: _2 } = e2, X2 = "rootStore" in t2 ? t2.rootStore : t2, Y2 = X2.useState("open"), G2 = X2.useState("domReferenceElement"), J2 = X2.useState("floatingElement"), { events: Z2, dataRef: Q2 } = X2.context, ee2 = (0, c.K)(() => Q2.current.floatingContext?.nodeId), et2 = (0, y.WZ)(G2) && false === M2, en2 = r.useRef(["content"]), er = (0, s.u)(M2), el = (0, s.u)(P2), ei = (0, s.u)(O2), eu = (0, K.cq)(z2), eo = (0, V.vB)(), ea = r.useRef(false), es = r.useRef(false), ec = r.useRef(false), ed = r.useRef(null), ef = r.useRef(""), ep = r.useRef(""), eh = r.useRef(null), ev = r.useRef(null), eg = (0, a.a)(eh, U2, eo?.beforeInsideRef), em = (0, a.a)(ev, eo?.afterInsideRef), ey = (0, f.Z)(), eb = (0, f.Z)(), ex = (0, h.N)(), eE = null != eo, eR = (0, y.nd)(J2), ew = (0, c.K)((e3 = eR) => e3 ? (0, x.Kr)(e3) : []), eS = (0, c.K)(() => _2?.().filter((e3) => null != e3) ?? []);
    r.useEffect(() => {
      if (l2 || !C2) return;
      let e3 = (0, v.R)(eR);
      return (0, u.q)(e3, "keydown", function(e4) {
        "Tab" === e4.key && (0, m.gR)(eR, (0, m.RS)((0, v.R)(eR))) && 0 === ew().length && !et2 && (0, b.jo)(e4);
      });
    }, [l2, eR, C2, et2, ew]), r.useEffect(() => {
      if (l2 || !Y2) return;
      let e3 = (0, v.R)(eR);
      function t3() {
        ec.current = false;
      }
      return (0, o.g)((0, u.q)(e3, "pointerdown", function(e4) {
        let t4 = (0, m.EW)(e4), n3 = eS();
        ec.current = !((0, m.gR)(J2, t4) || (0, m.gR)(G2, t4) || (0, m.gR)(eo?.portalNode, t4) || n3.some((e5) => e5 === t4 || (0, m.gR)(e5, t4))), ep.current = e4.pointerType || "keyboard", t4?.closest(`[${N.Kd}]`) && (es.current = true);
      }, true), (0, u.q)(e3, "pointerup", t3, true), (0, u.q)(e3, "pointercancel", t3, true), (0, u.q)(e3, "keydown", function() {
        ep.current = "keyboard";
      }, true));
    }, [l2, J2, G2, eR, Y2, eo, eS]), r.useEffect(() => {
      if (l2 || !A2) return;
      let e3 = (0, v.R)(eR);
      function t3(t4) {
        let n4 = t4.relatedTarget, r2 = t4.currentTarget, l3 = (0, m.EW)(t4);
        queueMicrotask(() => {
          let u2 = ee2(), o2 = X2.context.triggerElements, a2 = eS(), s2 = n4?.hasAttribute((0, k.F)("focus-guard")) && [eh.current, ev.current, eo?.beforeInsideRef.current, eo?.afterInsideRef.current, eo?.beforeOutsideRef.current, eo?.afterOutsideRef.current, (0, F.q)(j2), (0, F.q)(q2)].includes(n4), c2 = !((0, m.gR)(G2, n4) || (0, m.gR)(J2, n4) || (0, m.gR)(n4, J2) || (0, m.gR)(eo?.portalNode, n4) || a2.some((e4) => e4 === n4 || (0, m.gR)(e4, n4)) || null != n4 && o2.hasElement(n4) || o2.hasMatchingElement((e4) => (0, m.gR)(e4, n4)) || s2 || eu && ((0, E.CM)(eu.nodesRef.current, u2).find((e4) => (0, m.gR)(e4.context?.elements.floating, n4) || (0, m.gR)(e4.context?.elements.domReference, n4)) || (0, E.$4)(eu.nodesRef.current, u2).find((e4) => [e4.context?.elements.floating, (0, y.nd)(e4.context?.elements.floating)].includes(n4) || e4.context?.elements.domReference === n4)));
          if (r2 === G2 && eR && L(eR, en2), T2 && r2 !== G2 && !(0, R.J9)(l3) && (0, m.RS)(e3) === e3.body) {
            if ((0, i.sb)(eR) && (eR.focus(), "popup" === T2)) return void ex.request(() => {
              eR.focus();
            });
            let e4 = ew(), t5 = ed.current, n5 = (t5 && e4.includes(t5) ? t5 : null) || e4[e4.length - 1] || eR;
            (0, i.sb)(n5) && n5.focus();
          }
          if (Q2.current.insideReactTree) {
            Q2.current.insideReactTree = false;
            return;
          }
          (et2 || !C2) && n4 && c2 && !es.current && (et2 || n4 !== B()) && (ea.current = true, X2.setOpen(false, (0, w.d)(S.Xn, t4)));
        });
      }
      let n3 = (0, i.sb)(G2) ? G2 : null;
      if (J2 || n3) return (0, o.g)(n3 && (0, u.q)(n3, "focusout", t3), n3 && (0, u.q)(n3, "pointerdown", function() {
        es.current = true, eb.start(0, () => {
          es.current = false;
        });
      }), J2 && (0, u.q)(J2, "focusin", function(e4) {
        let t4 = (0, m.EW)(e4);
        (0, x.AO)(t4) && (ed.current = t4);
      }), J2 && (0, u.q)(J2, "focusout", t3), J2 && eo && (0, u.q)(J2, "focusout", function() {
        ec.current || (Q2.current.insideReactTree = true, ey.start(0, () => {
          Q2.current.insideReactTree = false;
        }));
      }, true));
    }, [l2, G2, J2, eR, C2, eu, eo, X2, A2, T2, ew, et2, ee2, en2, Q2, ey, eb, ex, q2, j2, eS]), r.useEffect(() => {
      if (l2 || !J2 || !Y2) return;
      let e3 = Array.from(eo?.portalNode?.querySelectorAll(`[${(0, k.F)("portal")}]`) || []), t3 = eu ? (0, E.$4)(eu.nodesRef.current, ee2()) : [], n3 = t3.find((e4) => (0, y.WZ)(e4.context?.elements.domReference || null))?.context?.elements.domReference, r2 = D([J2, ...e3, eh.current, ev.current, eo?.beforeOutsideRef.current, eo?.afterOutsideRef.current, ...eS(), n3, (0, F.q)(j2), (0, F.q)(q2), et2 ? G2 : null].filter((e4) => null != e4), { ariaHidden: C2 || et2, mark: false }), i2 = D([J2, ...e3].filter((e4) => null != e4));
      return () => {
        i2(), r2();
      };
    }, [Y2, l2, G2, J2, C2, eo, et2, eu, ee2, q2, j2, eS]), (0, d.g)(() => {
      if (!Y2 || l2 || !(0, i.sb)(eR)) return;
      let e3 = (0, v.R)(eR), t3 = (0, m.RS)(e3);
      queueMicrotask(() => {
        let n3, r2 = er.current, l3 = "function" == typeof r2 ? r2(ei.current || "") : r2;
        if (void 0 === l3 || false === l3 || (0, m.gR)(eR, t3)) return;
        let i2 = null, u2 = () => (null == i2 && (i2 = ew(eR)), i2[0] || eR);
        n3 = (n3 = true === l3 || null === l3 ? u2() : (0, F.q)(l3)) || u2();
        let o2 = (0, m.gR)(eR, (0, m.RS)(e3));
        (0, I.p)(n3, { preventScroll: n3 === eR, shouldFocus() {
          if (o2) return true;
          let t4 = (0, m.RS)(e3);
          return !(t4 !== n3 && (0, m.gR)(eR, t4));
        } });
      });
    }, [l2, Y2, eR, ew, er, ei]), (0, d.g)(() => {
      var e3;
      if (l2 || !eR) return;
      let t3 = (0, v.R)(eR);
      function n3(e4) {
        if (e4.open || (ef.current = (function(e5, t4) {
          let n4 = (0, i.zk)((0, m.EW)(e5));
          return e5 instanceof n4.KeyboardEvent ? "keyboard" : e5 instanceof n4.FocusEvent ? t4 || "keyboard" : "pointerType" in e5 ? e5.pointerType || "keyboard" : "touches" in e5 ? "touch" : e5 instanceof n4.MouseEvent ? t4 || (0 === e5.detail ? "keyboard" : "mouse") : "";
        })(e4.nativeEvent, ep.current)), e4.reason === S.N7 && "mouseleave" === e4.nativeEvent.type && (ea.current = true), e4.reason === S.Np) if (e4.nested) ea.current = false;
        else if ((0, b.YF)(e4.nativeEvent) || (0, b.Pg)(e4.nativeEvent)) ea.current = false;
        else {
          let e5 = false;
          (0, v.R)(eR).createElement("div").focus({ get preventScroll() {
            return e5 = true, false;
          } }), e5 ? ea.current = false : ea.current = true;
        }
      }
      return e3 = (0, m.RS)(t3), $(), e3 && "body" !== (0, i.mq)(e3) && (W.push(new WeakRef(e3)), W.length > 20 && (W = W.slice(-20))), Z2.on("openchange", n3), () => {
        Z2.off("openchange", n3);
        let e4 = (0, m.RS)(t3), r2 = eS(), l3 = (0, m.gR)(J2, e4) || r2.some((t4) => t4 === e4 || (0, m.gR)(t4, e4)) || eu && (0, E.CM)(eu.nodesRef.current, ee2(), false).some((t4) => (0, m.gR)(t4.context?.elements.floating, e4)), u2 = el.current, o2 = (function() {
          let e5 = el.current, t4 = "function" == typeof e5 ? e5(ef.current) : e5;
          if (void 0 === t4 || false === t4) return null;
          if (null === t4 && (t4 = true), "boolean" == typeof t4) return G2?.isConnected ? G2 : B() || null;
          let n4 = G2?.isConnected ? G2 : B();
          return (0, F.q)(t4) || n4 || null;
        })();
        queueMicrotask(() => {
          let n4 = o2 ? (0, x.AO)(o2) ? o2 : (0, x.Kr)(o2)[0] || o2 : null;
          u2 && !ea.current && (0, i.sb)(n4) && ("boolean" != typeof u2 || n4 === e4 || e4 === t3.body || l3) && n4.focus({ preventScroll: true }), ea.current = false;
        });
      };
    }, [l2, J2, eR, el, Z2, eu, G2, ee2, eS]), (0, d.g)(() => {
      if (!p.Tc || Y2 || !J2) return;
      let e3 = (0, m.RS)((0, v.R)(J2));
      (0, i.sb)(e3) && (0, y.$u)(e3) && (0, m.gR)(J2, e3) && e3.blur();
    }, [Y2, J2]), (0, d.g)(() => {
      if (!l2 && eo) return eo.setFocusManagerState({ modal: C2, closeOnFocusOut: A2, open: Y2, onOpenChange: X2.setOpen, domReference: G2 }), () => {
        eo.setFocusManagerState(null);
      };
    }, [l2, eo, C2, Y2, X2, A2, G2]), (0, d.g)(() => {
      if (!l2 && eR) return L(eR, en2), () => {
        queueMicrotask($);
      };
    }, [l2, eR, en2]);
    let ek = !l2 && (!C2 || !et2) && (eE || C2);
    return (0, H.jsxs)(r.Fragment, { children: [ek && (0, H.jsx)(g.U, { "data-type": "inside", ref: eg, onFocus: (e3) => {
      if (C2) {
        let e4 = ew();
        (0, I.p)(e4[e4.length - 1]);
      } else if (eo?.portalNode) if (ea.current = false, (0, x.Qp)(e3, eo.portalNode)) {
        let e4 = (0, x.vF)(G2);
        e4?.focus();
      } else (0, F.q)(j2 ?? eo.beforeOutsideRef)?.focus();
    } }), n2, ek && (0, H.jsx)(g.U, { "data-type": "inside", ref: em, onFocus: (e3) => {
      if (C2) (0, I.p)(ew()[0]);
      else if (eo?.portalNode) if (A2 && (ea.current = true), (0, x.Qp)(e3, eo.portalNode)) {
        let e4 = (0, x.XJ)(G2);
        e4?.focus();
      } else (0, F.q)(q2 ?? eo.afterOutsideRef)?.focus();
    } })] });
  }
  var z = n(46679), _ = n(95232), X = n(54782), Y = n(41116), G = n(29472), J = n(32752), Z = n(1382), Q = n(82541), ee = n(82043);
  let et = { ...Y.GW, ...Z.G }, en = r.forwardRef(function(e2, t2) {
    let { render: n2, className: i2, style: u2, initialFocus: o2, finalFocus: a2, ...s2 } = e2, c2 = (0, _.Ee)(), d2 = (0, G.O)(), f2 = (0, _.ui)(), { filteredItems: p2 } = (0, _.Dc)(), h2 = (0, l.P)(c2, X.T.mounted), v2 = (0, l.P)(c2, X.T.open), g2 = (0, l.P)(c2, X.T.openMethod), y2 = (0, l.P)(c2, X.T.transitionStatus), b2 = (0, l.P)(c2, X.T.inputInsidePopup), x2 = (0, l.P)(c2, X.T.inputElement), E2 = (0, l.P)(c2, X.T.modal), R2 = 0 === p2.length;
    (0, J.v)({ open: v2, ref: c2.state.popupRef, onComplete() {
      v2 && c2.state.onOpenChangeComplete(true);
    } });
    let w2 = { open: v2, side: d2.side, align: d2.align, anchorHidden: d2.anchorHidden, transitionStatus: y2, empty: R2 }, S2 = (0, z.o)("div", e2, { state: w2, ref: [t2, c2.state.popupRef], props: [{ role: b2 ? "dialog" : "presentation", tabIndex: -1, onFocus(e3) {
      let t3 = (0, m.EW)(e3.nativeEvent);
      "touch" !== g2 && ((0, m.gR)(c2.state.listElement, t3) || t3 === e3.currentTarget) && c2.state.inputRef.current?.focus();
    } }, (0, Q.d)(y2), s2], stateAttributesMapping: et }), k2 = !!b2 && ((e3) => "touch" === e3 ? c2.state.popupRef.current : x2), I2 = !b2 || E2;
    return (0, H.jsx)(U, { context: f2, disabled: !h2, modal: I2, openInteractionType: g2, initialFocus: void 0 === o2 ? k2 : o2, returnFocus: null != a2 ? a2 : !!b2 && void 0, getInsideElements: () => [c2.state.startDismissRef.current, c2.state.endDismissRef.current], children: (0, H.jsxs)(r.Fragment, { children: [S2, I2 && (0, H.jsx)(ee.p, { ref: c2.state.endDismissRef })] }) });
  });
}, 65026: (e, t, n) => {
  n.d(t, { v: () => p });
  var r = n(53239), l = n(89755), i = n(77054), u = n(46679), o = n(75769), a = n(95232), s = n(54782), c = n(31029), d = n(70230), f = n(82984);
  let p = r.forwardRef(function(e2, t2) {
    let { render: n2, className: r2, style: p2, ...h } = e2, { state: v } = (0, o.V$)(), g = (0, a.Ee)(), { filteredItems: m } = (0, a.Dc)(), y = (0, i.P)(g, s.T.open), b = (0, i.P)(g, s.T.mounted), x = (0, i.P)(g, s.T.popupSide), E = (0, i.P)(g, s.T.positionerElement), R = (0, i.P)(g, s.T.disabled), w = (0, i.P)(g, s.T.readOnly), S = (0, i.P)(g, s.T.hasSelectedValue), k = (0, i.P)(g, s.T.selectionMode), I = 0 === m.length, M = { ...v, open: y, disabled: R, readOnly: w, popupSide: b && E ? x : null, listEmpty: I, placeholder: "none" !== k && !S }, P = (0, l.K)((e3) => {
      g.set("inputGroupElement", e3);
    });
    return (0, u.o)("div", e2, { ref: [t2, P], props: [{ role: "group", onMouseDown(e3) {
      (0, d.E)(e3, g, R, w, (e4) => (0, f.gR)(g.state.chipsContainerRef.current, e4));
    } }, h], state: M, stateAttributesMapping: c.d });
  });
}, 65586: (e, t, n) => {
  e.exports = n(6024);
}, 65697: (e, t, n) => {
  n.d(t, { x: () => g });
  var r = n(53239), l = n(37034), i = n(77054), u = n(66875), o = n(95232), a = n(53344), s = n(46679), c = n(62554), d = n(54782), f = n(99528);
  let p = r.createContext(false);
  var h = n(79959), v = n(80263);
  let g = r.memo(r.forwardRef(function(e2, t2) {
    let { render: n2, className: g2, style: m, value: y = null, index: b, disabled: x = false, nativeButton: E = false, ...R } = e2, w = r.useRef(false), S = r.useRef(null), k = (0, a.q)({ index: b, textRef: S, indexGuessBehavior: a.G.GuessFromOrder }), I = (0, o.Ee)(), M = r.useContext(p), { flatFilteredItems: P, hasItems: T } = (0, o.Dc)(), C = (0, i.P)(I, d.T.open), A = (0, i.P)(I, d.T.selectionMode), O = (0, i.P)(I, d.T.readOnly), q = (0, i.P)(I, d.T.virtualized), j = (0, i.P)(I, d.T.isItemEqualToValue), D = "none" !== A, V = b ?? (q ? (0, h.Vz)(P, y, j) : k.index), K = -1 !== k.index, N = (0, i.P)(I, d.T.id), F = (0, i.P)(I, d.T.isActive, V), H = (0, i.P)(I, d.T.isSelected, y), W = (0, i.P)(I, d.T.itemProps), $ = r.useRef(null), B = null != N && K ? `${N}-${V}` : void 0, L = H && D;
    (0, u.g)(() => {
      if (!(K && (q || null != b))) return;
      let e3 = I.state.listRef.current;
      return e3[V] = $.current, () => {
        delete e3[V];
      };
    }, [K, q, V, b, I]), (0, u.g)(() => {
      if (!K || T) return;
      let e3 = I.state.valuesRef.current;
      return e3[V] = y, "none" !== A && I.state.allValuesRef.current.push(y), () => {
        delete e3[V];
      };
    }, [K, T, V, y, I, A]), (0, u.g)(() => {
      if (!C) {
        w.current = false;
        return;
      }
      if (!K || T) return;
      let e3 = I.state.selectedValue, t3 = Array.isArray(e3) ? e3[e3.length - 1] : e3;
      (0, h.tl)(y, t3, j) && I.set("selectedIndex", V);
    }, [K, T, C, I, V, y, j]);
    let { getButtonProps: U, buttonRef: z } = (0, f.s)({ disabled: x, focusableWhenDisabled: true, native: E, composite: true });
    function _(e3) {
      function t3() {
        I.state.handleSelection(e3, y);
      }
      I.state.submitOnItemClick ? (l.flushSync(t3), I.state.requestSubmit()) : t3();
    }
    let X = (0, s.o)("div", e2, { ref: [z, t2, k.ref, $], state: { disabled: x, selected: L, highlighted: F }, props: [W, { id: B, role: M ? "gridcell" : "option", "aria-selected": D ? L : void 0, tabIndex: void 0, onPointerDownCapture(e3) {
      w.current = true, e3.preventDefault();
    }, onMouseDown(e3) {
      e3.preventDefault();
    }, onClick(e3) {
      x || O || _(e3.nativeEvent);
    }, onMouseUp(e3) {
      let t3 = w.current;
      w.current = false, x || O || 0 !== e3.button || t3 || !F || _(e3.nativeEvent);
    } }, R, U] }), Y = r.useMemo(() => ({ selected: L, textRef: S }), [L, S]);
    return (0, v.jsx)(c.s.Provider, { value: Y, children: X });
  }));
}, 65833: (e, t, n) => {
  n.d(t, { KT: () => f, Tc: () => o, gm: () => s, m0: () => d, nr: () => c, un: () => a });
  let r = "undefined" != typeof navigator, l = (function() {
    if (!r) return { platform: "", maxTouchPoints: -1 };
    let e2 = navigator.userAgentData;
    return e2?.platform ? { platform: e2.platform, maxTouchPoints: navigator.maxTouchPoints } : { platform: navigator.platform ?? "", maxTouchPoints: navigator.maxTouchPoints ?? -1 };
  })(), i = (function() {
    if (!r) return "";
    let e2 = navigator.userAgentData;
    return e2?.platform ? e2.platform : navigator.platform ?? "";
  })(), u = (function() {
    if (!r) return "";
    let e2 = navigator.userAgentData;
    return e2 && Array.isArray(e2.brands) ? e2.brands.map(({ brand: e3, version: t2 }) => `${e3}/${t2}`).join(" ") : navigator.userAgent;
  })(), o = "undefined" != typeof CSS && !!CSS.supports && CSS.supports("-webkit-backdrop-filter:none"), a = "MacIntel" === l.platform && l.maxTouchPoints > 1 || /iP(hone|ad|od)|iOS/.test(l.platform), s = r && /firefox/i.test(u), c = r && /apple/i.test(navigator.vendor);
  r && /Edg/i.test(u);
  let d = r && /android/i.test(i) || /android/i.test(u);
  r && i.toLowerCase().startsWith("mac") && navigator.maxTouchPoints;
  let f = u.includes("jsdom/");
}, 66875: (e, t, n) => {
  n.d(t, { g: () => l });
  var r = n(53239);
  let l = "undefined" != typeof document ? r.useLayoutEffect : () => {
  };
}, 66961: (e, t, n) => {
  n.d(t, { u: () => i });
  var r = n(66875), l = n(21614);
  function i(e2) {
    let t2 = (0, l.j)(u, e2).current;
    return t2.next = e2, (0, r.g)(t2.effect), t2;
  }
  function u(e2) {
    let t2 = { current: e2, next: e2, effect: () => {
      t2.current = t2.next;
    } };
    return t2;
  }
}, 67341: (e, t, n) => {
  n.d(t, { g: () => r });
  function r(...e2) {
    return () => {
      for (let t2 = 0; t2 < e2.length; t2 += 1) {
        let n2 = e2[t2];
        n2 && n2();
      }
    };
  }
}, 68905: (e, t, n) => {
  n.d(t, { U: () => i, a: () => l });
  var r = n(21614);
  function l(e2, t2, n2, l2) {
    var i2, a, s, c, d;
    let f = (0, r.j)(u).current;
    return i2 = f, a = e2, s = t2, c = n2, d = l2, (i2.refs[0] !== a || i2.refs[1] !== s || i2.refs[2] !== c || i2.refs[3] !== d) && o(f, [e2, t2, n2, l2]), f.callback;
  }
  function i(e2) {
    var t2, n2;
    let l2 = (0, r.j)(u).current;
    return t2 = l2, n2 = e2, (t2.refs.length !== n2.length || t2.refs.some((e3, t3) => e3 !== n2[t3])) && o(l2, e2), l2.callback;
  }
  function u() {
    return { callback: null, cleanup: null, refs: [] };
  }
  function o(e2, t2) {
    if (e2.refs = t2, t2.every((e3) => null == e3)) {
      e2.callback = null;
      return;
    }
    e2.callback = (n2) => {
      if (e2.cleanup && (e2.cleanup(), e2.cleanup = null), null != n2) {
        let r2 = Array(t2.length).fill(null);
        for (let e3 = 0; e3 < t2.length; e3 += 1) {
          let l2 = t2[e3];
          if (null != l2) switch (typeof l2) {
            case "function": {
              let t3 = l2(n2);
              "function" == typeof t3 && (r2[e3] = t3);
              break;
            }
            case "object":
              l2.current = n2;
          }
        }
        e2.cleanup = () => {
          for (let e3 = 0; e3 < t2.length; e3 += 1) {
            let n3 = t2[e3];
            if (null != n3) switch (typeof n3) {
              case "function": {
                let t3 = r2[e3];
                "function" == typeof t3 ? t3() : n3(null);
                break;
              }
              case "object":
                n3.current = null;
            }
          }
        };
      }
    };
  }
}, 69652: (e, t, n) => {
  n.d(t, { P: () => i, s: () => u });
  var r = n(38878), l = n(53239);
  let i = l.createContext(void 0);
  function u() {
    let e2 = l.useContext(i);
    if (void 0 === e2) throw Error((0, r.A)(20));
    return e2;
  }
}, 70230: (e, t, n) => {
  n.d(t, { E: () => a });
  var r = n(57229), l = n(9069), i = n(92819), u = n(82984), o = n(54797);
  function a(e2, t2, n2, a2, s) {
    if (e2.baseUIHandlerPrevented || a2) return;
    let c = (0, u.EW)(e2.nativeEvent), d = (0, r.vq)(c) ? c : null;
    d !== e2.currentTarget && (s?.(d) || (0, o.H5)(d)) || (e2.preventDefault(), !n2 && (t2.state.inputRef.current?.focus(), t2.state.openOnInputClick && t2.state.setOpen(true, (0, l.d)(i._J, e2.nativeEvent))));
  }
}, 71444: (e, t, n) => {
  n.d(t, { AO: () => p, Kr: () => v, N: () => x, Qp: () => b, XJ: () => y, nq: () => h, vF: () => m, yV: () => E });
  var r = n(57229), l = n(25479), i = n(82984), u = n(94002);
  function o(e2) {
    for (let t2 of Array.from(e2.children)) if ("summary" === (0, r.mq)(t2)) return t2;
    return null;
  }
  function a(e2) {
    let t2 = e2 ? (0, r.mq)(e2) : "";
    return null != e2 && e2.matches('a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]') && ("summary" !== t2 || null != e2.parentElement && "details" === (0, r.mq)(e2.parentElement) && o(e2.parentElement) === e2) && ("details" !== t2 || null == o(e2)) && ("input" !== t2 || "hidden" !== e2.type);
  }
  function s(e2) {
    if (!a(e2) || !e2.isConnected || e2.matches(":disabled")) return false;
    for (let t2 = e2; t2; t2 = (function(e3) {
      let t3 = e3.assignedSlot;
      if (t3) return t3;
      if (e3.parentElement) return e3.parentElement;
      let n2 = e3.getRootNode();
      return (0, r.Ng)(n2) ? n2.host : null;
    })(t2)) {
      let n2 = t2 !== e2, l2 = "slot" === (0, r.mq)(t2);
      if (t2.hasAttribute("inert") || n2 && "details" === (0, r.mq)(t2) && !t2.open && !(function(e3, t3) {
        let n3 = o(t3);
        return !!n3 && (e3 === n3 || (0, i.gR)(n3, e3));
      })(e2, t2) || t2.hasAttribute("hidden") || !l2 && !(function(e3, t3) {
        let n3 = (0, r.L9)(e3);
        return t3 ? "none" !== n3.display : (0, u.J9)(e3, n3);
      })(t2, n2)) return false;
    }
    return true;
  }
  function c(e2) {
    let t2 = e2.tabIndex;
    if (t2 < 0) {
      let t3 = (0, r.mq)(e2);
      if ("details" === t3 || "audio" === t3 || "video" === t3 || (0, r.sb)(e2) && e2.isContentEditable) return 0;
    }
    return t2;
  }
  function d(e2) {
    return "input" !== (0, r.mq)(e2) ? null : "radio" === e2.type && "" !== e2.name ? e2 : null;
  }
  function f(e2) {
    if ((0, r.sb)(e2) && "slot" === (0, r.mq)(e2)) {
      let t2 = e2.assignedElements({ flatten: true });
      if (t2.length > 0) return t2;
    }
    return (0, r.sb)(e2) && e2.shadowRoot ? Array.from(e2.shadowRoot.children) : Array.from(e2.children);
  }
  function p(e2) {
    return s(e2) && c(e2) >= 0;
  }
  function h(e2) {
    let t2 = [];
    return !(function e3(t3, n2) {
      f(t3).forEach((t4) => {
        a(t4) && n2.push(t4), e3(t4, n2);
      });
    })(e2, t2), t2.filter(s);
  }
  function v(e2) {
    let t2 = h(e2);
    return t2.filter((e3) => c(e3) >= 0 && (function(e4, t3) {
      let n2 = d(e4);
      if (!n2) return true;
      let r2 = t3.find((e5) => {
        let t4 = d(e5);
        return t4?.name === n2.name && t4.form === n2.form && t4.checked;
      });
      return r2 ? r2 === n2 : t3.find((e5) => {
        let t4 = d(e5);
        return t4?.name === n2.name && t4.form === n2.form;
      }) === n2;
    })(e3, t2));
  }
  function g(e2, t2) {
    let n2 = v(e2), r2 = n2.length;
    if (0 === r2) return;
    let u2 = (0, i.RS)((0, l.R)(e2)), o2 = n2.indexOf(u2);
    return n2[-1 === o2 ? 1 === t2 ? 0 : r2 - 1 : o2 + t2];
  }
  function m(e2) {
    return g((0, l.R)(e2).body, 1) || e2;
  }
  function y(e2) {
    return g((0, l.R)(e2).body, -1) || e2;
  }
  function b(e2, t2) {
    let n2 = t2 || e2.currentTarget, r2 = e2.relatedTarget;
    return !r2 || !(0, i.gR)(n2, r2);
  }
  function x(e2) {
    v(e2).forEach((e3) => {
      e3.dataset.tabindex = e3.getAttribute("tabindex") || "", e3.setAttribute("tabindex", "-1");
    });
  }
  function E(e2) {
    let t2 = [];
    !(function e3(t3, n2, l2) {
      f(t3).forEach((t4) => {
        (0, r.sb)(t4) && t4.matches(n2) && l2.push(t4), e3(t4, n2, l2);
      });
    })(e2, "[data-tabindex]", t2), t2.forEach((e3) => {
      let t3 = e3.dataset.tabindex;
      delete e3.dataset.tabindex, t3 ? e3.setAttribute("tabindex", t3) : e3.removeAttribute("tabindex");
    });
  }
}, 75769: (e, t, n) => {
  n.d(t, { V$: () => s, eZ: () => a, er: () => o });
  var r = n(38878), l = n(53239), i = n(57577), u = n(41581);
  let o = { invalid: void 0, name: void 0, validityData: { state: u.ZV, errors: [], error: "", value: "", initialValue: null }, setValidityData: i.tE, disabled: void 0, touched: u.HH.touched, setTouched: i.tE, dirty: u.HH.dirty, setDirty: i.tE, filled: u.HH.filled, setFilled: i.tE, focused: u.HH.focused, setFocused: i.tE, validate: () => null, validationMode: "onSubmit", validationDebounceTime: 0, shouldValidateOnChange: () => false, state: u.mk, markedDirtyRef: { current: false }, registerFieldControl: i.tE, validation: { getValidationProps: (e2 = i.t0) => e2, getInputValidationProps: (e2 = i.t0) => e2, inputRef: { current: null }, commit: async () => {
  } } }, a = l.createContext(o);
  function s(e2 = true) {
    let t2 = l.useContext(a);
    if (t2.setValidityData === i.tE && !e2) throw Error((0, r.A)(28));
    return t2;
  }
}, 77054: (e, t, n) => {
  let r;
  n.d(t, { P: () => s });
  var l = n(53239), i = n(19840), u = n(65586), o = n(85361);
  let a = (0, o._)(19) ? function(e2, t2, n2, u2, o2) {
    let a2;
    if (!r) {
      let r2 = l.useCallback(() => t2(e2.getSnapshot(), n2, u2, o2), [e2, t2, n2, u2, o2]);
      return (0, i.useSyncExternalStore)(e2.subscribe, r2, r2);
    }
    let s2 = r.syncIndex;
    return r.syncIndex += 1, r.didInitialize ? (a2 = r.syncHooks[s2]).store === e2 && a2.selector === t2 && Object.is(a2.a1, n2) && Object.is(a2.a2, u2) && Object.is(a2.a3, o2) || (a2.store !== e2 && (r.didChangeStore = true), a2.store = e2, a2.selector = t2, a2.a1 = n2, a2.a2 = u2, a2.a3 = o2, a2.didChange = true) : (a2 = { store: e2, selector: t2, a1: n2, a2: u2, a3: o2, value: t2(e2.getSnapshot(), n2, u2, o2), didChange: false }, r.syncHooks.push(a2)), a2.value;
  } : function(e2, t2, n2, r2, l2) {
    return (0, u.useSyncExternalStoreWithSelector)(e2.subscribe, e2.getSnapshot, e2.getSnapshot, (e3) => t2(e3, n2, r2, l2));
  };
  function s(e2, t2, n2, r2, l2) {
    return a(e2, t2, n2, r2, l2);
  }
  [].push({ before(e2) {
    e2.syncIndex = 0, e2.didInitialize || (e2.syncTick = 1, e2.syncHooks = [], e2.didChangeStore = true, e2.getSnapshot = () => {
      let t2 = false;
      for (let n2 = 0; n2 < e2.syncHooks.length; n2 += 1) {
        let r2 = e2.syncHooks[n2], l2 = r2.selector(r2.store.state, r2.a1, r2.a2, r2.a3);
        (r2.didChange || !Object.is(r2.value, l2)) && (t2 = true, r2.value = l2, r2.didChange = false);
      }
      return t2 && (e2.syncTick += 1), e2.syncTick;
    });
  }, after(e2) {
    e2.syncHooks.length > 0 && (e2.didChangeStore && (e2.didChangeStore = false, e2.subscribe = (t2) => {
      let n2 = /* @__PURE__ */ new Set();
      for (let t3 of e2.syncHooks) n2.add(t3.store);
      let r2 = [];
      for (let e3 of n2) r2.push(e3.subscribe(t2));
      return () => {
        for (let e3 of r2) e3();
      };
    }), (0, i.useSyncExternalStore)(e2.subscribe, e2.getSnapshot, e2.getSnapshot));
  } });
}, 78996: (e, t, n) => {
  n.d(t, { Dp: () => o, Li: () => u, u: () => d, Md: () => c, yg: () => a, T: () => s });
  var r = n(53239);
  function l(e2) {
    if (null == e2) return "";
    if ("string" == typeof e2) return e2;
    try {
      return JSON.stringify(e2);
    } catch {
      return String(e2);
    }
  }
  var i = n(80263);
  function u(e2) {
    return null != e2 && e2.length > 0 && "object" == typeof e2[0] && null != e2[0] && "items" in e2[0];
  }
  function o(e2) {
    if (!Array.isArray(e2)) return null != e2 && "null" in e2;
    if (u(e2)) {
      for (let t2 of e2) for (let e3 of t2.items) if (e3 && null == e3.value && null != e3.label) return true;
      return false;
    }
    for (let t2 of e2) if (t2 && null == t2.value && null != t2.label) return true;
    return false;
  }
  function a(e2, t2) {
    if (t2 && null != e2) return t2(e2) ?? "";
    if (e2 && "object" == typeof e2) {
      if ("label" in e2 && null != e2.label) return String(e2.label);
      if ("value" in e2) return String(e2.value);
    }
    return l(e2);
  }
  function s(e2, t2) {
    return t2 && null != e2 ? t2(e2) ?? "" : e2 && "object" == typeof e2 && "value" in e2 && "label" in e2 ? l(e2.value) : l(e2);
  }
  function c(e2, t2, n2) {
    if (n2 && null != e2) return n2(e2);
    if (e2 && "object" == typeof e2 && "label" in e2 && null != e2.label) return e2.label;
    if (t2 && !Array.isArray(t2)) return t2[e2] ?? a(e2, n2);
    if (Array.isArray(t2)) {
      let r2 = u(t2) ? t2.flatMap((e3) => e3.items) : t2;
      if (null == e2 || "object" != typeof e2) {
        let t3 = r2.find((t4) => t4.value === e2);
        return t3 && null != t3.label ? t3.label : a(e2, n2);
      }
      if ("value" in e2) {
        let t3 = r2.find((t4) => t4 && t4.value === e2.value);
        if (t3 && null != t3.label) return t3.label;
      }
    }
    return a(e2, n2);
  }
  function d(e2, t2, n2) {
    return e2.reduce((e3, l2, u2) => (u2 > 0 && e3.push(", "), e3.push((0, i.jsx)(r.Fragment, { children: c(l2, t2, n2) }, u2)), e3), []);
  }
}, 79052: (e, t, n) => {
  n.d(t, { q: () => r });
  function r(e2) {
    return null == e2 ? e2 : "current" in e2 ? e2.current : e2;
  }
}, 79959: (e, t, n) => {
  n.d(t, { Ai: () => o, Vz: () => u, jd: () => r, kJ: () => i, tl: () => l });
  let r = (e2, t2) => Object.is(e2, t2);
  function l(e2, t2, n2) {
    return null == e2 || null == t2 ? Object.is(e2, t2) : n2(e2, t2);
  }
  function i(e2, t2, n2) {
    return !!e2 && 0 !== e2.length && e2.some((e3) => void 0 !== e3 && l(t2, e3, n2));
  }
  function u(e2, t2, n2) {
    return e2 && 0 !== e2.length ? e2.findIndex((e3) => void 0 !== e3 && l(e3, t2, n2)) : -1;
  }
  function o(e2, t2, n2) {
    return e2.filter((e3) => !l(t2, e3, n2));
  }
}, 82043: (e, t, n) => {
  n.d(t, { p: () => d });
  var r = n(53239), l = n(68905), i = n(13459), u = n(99528), o = n(9069), a = n(92819), s = n(95232), c = n(80263);
  let d = r.forwardRef(function(e2, t2) {
    let n2 = (0, s.Ee)(), { buttonRef: r2, getButtonProps: d2 } = (0, u.s)({ native: false }), f = (0, l.a)(t2, r2), p = d2({ onClick: function(e3) {
      n2.state.setOpen(false, (0, o.d)(a.SR, e3.nativeEvent, e3.currentTarget));
    } });
    return (0, c.jsx)("span", { ref: f, ...p, "aria-label": "Dismiss", tabIndex: void 0, style: i.a });
  });
}, 82541: (e, t, n) => {
  n.d(t, { d: () => i });
  var r = n(57577), l = n(2781);
  function i(e2) {
    return "starting" === e2 ? l.K2 : r.t0;
  }
}, 82845: (e, t, n) => {
  n.d(t, { q: () => r });
  function r(e2, t2, n2, r2) {
    return e2.addEventListener(t2, n2, r2), () => {
      e2.removeEventListener(t2, n2, r2);
    };
  }
}, 82984: (e, t, n) => {
  n.d(t, { EW: () => u, RS: () => l, gR: () => i });
  var r = n(57229);
  function l(e2) {
    let t2 = e2.activeElement;
    for (; t2?.shadowRoot?.activeElement != null; ) t2 = t2.shadowRoot.activeElement;
    return t2;
  }
  function i(e2, t2) {
    if (!e2 || !t2) return false;
    let n2 = t2.getRootNode?.();
    if (e2.contains(t2)) return true;
    if (n2 && (0, r.Ng)(n2)) {
      let n3 = t2;
      for (; n3; ) {
        if (e2 === n3) return true;
        n3 = n3.parentNode || n3.host;
      }
    }
    return false;
  }
  function u(e2) {
    return "composedPath" in e2 ? e2.composedPath()[0] : e2.target;
  }
}, 85361: (e, t, n) => {
  n.d(t, { _: () => l });
  let r = parseInt(n(53239).version, 10);
  function l(e2) {
    return r >= e2;
  }
}, 87529: (e, t, n) => {
  n.d(t, { H: () => p });
  var r = n(53239), l = n(77054), i = n(57577), u = n(46679), o = n(93472), a = n(97292), s = n(95232), c = n(54782), d = n(70230), f = n(80263);
  let p = r.forwardRef(function(e2, t2) {
    let { render: n2, className: p2, style: h, ...v } = e2, g = (0, s.Ee)(), m = (0, l.P)(g, c.T.open), y = (0, l.P)(g, c.T.hasSelectionChips), [b, x] = r.useState(void 0);
    m && void 0 !== b && x(void 0);
    let E = r.useRef([]), R = (0, u.o)("div", e2, { ref: [t2, g.state.chipsContainerRef], props: [y ? { role: "toolbar" } : i.t0, { onMouseDown(e3) {
      (0, d.E)(e3, g, g.state.disabled, g.state.readOnly);
    } }, v] }), w = r.useMemo(() => ({ highlightedChipIndex: b, setHighlightedChipIndex: x, chipsRef: E }), [b, x, E]);
    return (0, f.jsx)(o.Y.Provider, { value: w, children: (0, f.jsx)(a.u, { elementsRef: E, children: R }) });
  });
}, 88634: (e, t, n) => {
  n.d(t, { $: () => a });
  var r = n(53239), l = n(46679), i = n(95232), u = n(65833), o = n(36066);
  let a = r.forwardRef(function(e2, t2) {
    let { render: n2, className: a2, style: s, children: c, ...d } = e2, { filteredItems: f } = (0, i.Dc)(), p = (0, i.Ee)(), h = (function() {
      let e3 = (0, o.Z)(), t3 = r.useRef(null);
      return r.useEffect(() => {
        if (u.un) return;
        let n3 = t3.current;
        if (null == n3) return;
        let r2 = (function(e4) {
          let t4 = e4.ownerDocument.createTreeWalker(e4, NodeFilter.SHOW_TEXT), n4 = null;
          for (; t4.nextNode(); ) {
            let e5 = t4.currentNode;
            "" !== e5.nodeValue && (n4 = e5);
          }
          return n4;
        })(n3);
        if (null == r2) return;
        let l2 = r2.nodeValue ?? "", i2 = `${l2}\u2060`;
        return r2.nodeValue = i2, e3.start(200, () => {
          r2.nodeValue === i2 && (r2.nodeValue = l2);
        }), () => {
          e3.clear(), r2.nodeValue === i2 && (r2.nodeValue = l2);
        };
      }, [t3, e3]), t3;
    })(), v = 0 === f.length ? c : null;
    return (0, l.o)("div", e2, { ref: [t2, p.state.emptyRef, h], props: [{ children: v, role: "status", "aria-live": "polite", "aria-atomic": true }, d] });
  });
}, 89755: (e, t, n) => {
  n.d(t, { K: () => o });
  var r = n(41615), l = n(21614);
  let i = r.X.useInsertionEffect, u = i && i !== r.X.useLayoutEffect ? i : (e2) => e2();
  function o(e2) {
    let t2 = (0, l.j)(a).current;
    return t2.next = e2, u(t2.effect), t2.trampoline;
  }
  function a() {
    let e2 = { next: void 0, callback: s, trampoline: (...t2) => e2.callback?.(...t2), effect: () => {
      e2.callback = e2.next;
    } };
    return e2;
  }
  function s() {
  }
}, 90589: (e, t, n) => {
  n.d(t, { K: () => c });
  var r = n(53239), l = n(77054), i = n(39862), u = n(95232), o = n(69652), a = n(54782), s = n(80263);
  let c = r.forwardRef(function(e2, t2) {
    let { keepMounted: n2 = false, ...r2 } = e2, c2 = (0, u.Ee)(), d = (0, l.P)(c2, a.T.mounted), f = (0, l.P)(c2, a.T.forceMounted);
    return d || n2 || f ? (0, s.jsx)(o.P.Provider, { value: n2, children: (0, s.jsx)(i.XF, { ref: t2, ...r2 }) }) : null;
  });
}, 92819: (e, t, n) => {
  n.d(t, { Bo: () => o, Dq: () => v, N7: () => i, Np: () => u, SR: () => a, Ui: () => l, Xn: () => p, _J: () => f, dv: () => r, jv: () => h, pf: () => c, qs: () => d, ux: () => s });
  let r = "none", l = "trigger-press", i = "trigger-hover", u = "outside-press", o = "item-press", a = "close-press", s = "chip-remove-press", c = "input-change", d = "input-clear", f = "input-press", p = "focus-out", h = "escape-key", v = "list-navigation";
}, 93472: (e, t, n) => {
  n.d(t, { Y: () => l, d: () => i });
  var r = n(53239);
  let l = r.createContext(void 0);
  function i() {
    return r.useContext(l);
  }
}, 94002: (e, t, n) => {
  n.d(t, { BF: () => d, FP: () => g, J9: () => m, Kg: () => f, Y3: () => v, Zb: () => s, du: () => a, fl: () => h, vB: () => c, zf: () => p });
  var r = n(54411), l = n(57229), i = n(55365), u = n(13544);
  function o(e2, t2, n2) {
    return Math.floor(e2 / t2) !== n2;
  }
  function a(e2, t2) {
    return t2 < 0 || t2 >= e2.length;
  }
  function s(e2, t2) {
    return d(e2.current, { disabledIndices: t2 });
  }
  function c(e2, t2) {
    return d(e2.current, { decrement: true, startingIndex: e2.current.length, disabledIndices: t2 });
  }
  function d(e2, { startingIndex: t2 = -1, decrement: n2 = false, disabledIndices: r2, amount: l2 = 1 } = {}) {
    let i2 = t2;
    do
      i2 += n2 ? -l2 : l2;
    while (i2 >= 0 && i2 <= e2.length - 1 && g(e2, i2, r2));
    return i2;
  }
  function f(e2, { event: t2, orientation: n2, loopFocus: l2, onLoop: s2, rtl: c2, cols: f2, disabledIndices: p2, minIndex: h2, maxIndex: v2, prevIndex: m2, stopEvent: y = false }) {
    let b, x = m2;
    if (t2.key === u.il ? b = "up" : t2.key === u.Jd && (b = "down"), b) {
      let n3 = [], u2 = [], o2 = false, c3 = 0;
      {
        let t3 = null, r2 = -1;
        e2.forEach((e3, l3) => {
          if (null == e3) return;
          c3 += 1;
          let i2 = e3.closest('[role="row"]');
          i2 && (o2 = true), (i2 !== t3 || -1 === r2) && (t3 = i2, n3[r2 += 1] = []), n3[r2].push(l3), u2[l3] = r2;
        });
      }
      let E = false, R = 0;
      if (o2) for (let e3 of n3) {
        let t3 = e3.length;
        t3 > R && (R = t3), t3 !== f2 && (E = true);
      }
      let w = E && c3 < e2.length, S = R || f2;
      y && (0, i.jo)(t2);
      let k = ((r2) => {
        if (!E || -1 === m2) return;
        let i2 = u2[m2];
        if (null == i2) return;
        let o3 = n3[i2].indexOf(m2), a2 = "up" === r2 ? -1 : 1;
        for (let r3 = i2 + a2, c4 = 0; c4 < n3.length; c4 += 1, r3 += a2) {
          if (r3 < 0 || r3 >= n3.length) {
            if (!l2 || w) return;
            if (r3 = r3 < 0 ? n3.length - 1 : 0, s2) {
              let e3 = Math.min(o3, n3[r3].length - 1);
              r3 = u2[s2(t2, m2, n3[r3][e3] ?? n3[r3][0])] ?? r3;
            }
          }
          let i3 = n3[r3];
          for (let t3 = Math.min(o3, i3.length - 1); t3 >= 0; t3 -= 1) {
            let n4 = i3[t3];
            if (!g(e2, n4, p2)) return n4;
          }
        }
      })(b) ?? ((t3) => {
        if (!w || -1 === m2) return;
        let n4 = m2 % S, i2 = "up" === t3 ? -S : S, u3 = v2 - v2 % S, o3 = (0, r.RI)(v2 / S) + 1;
        for (let t4 = m2 - n4 + i2, r2 = 0; r2 < o3; r2 += 1, t4 += i2) {
          if (t4 < 0 || t4 > v2) {
            if (!l2) return;
            t4 = t4 < 0 ? u3 : 0;
          }
          let r3 = Math.min(t4 + S - 1, v2);
          for (let l3 = Math.min(t4 + n4, r3); l3 >= t4; l3 -= 1) if (!g(e2, l3, p2)) return l3;
        }
      })(b);
      if (void 0 !== k) x = k;
      else if (-1 === m2) x = "up" === b ? v2 : h2;
      else if (x = d(e2, { startingIndex: m2, amount: S, decrement: "up" === b, disabledIndices: p2 }), l2) {
        if ("up" === b && (m2 - S < h2 || x < 0)) {
          let e3 = m2 % S, n4 = v2 % S, r2 = v2 - (n4 - e3);
          x = n4 === e3 ? v2 : n4 > e3 ? r2 : r2 - S, s2 && (x = s2(t2, m2, x));
        }
        "down" === b && m2 + S > v2 && (x = d(e2, { startingIndex: m2 % S - S, amount: S, disabledIndices: p2 }), s2 && (x = s2(t2, m2, x)));
      }
      a(e2, x) && (x = m2);
    }
    if ("both" === n2) {
      let n3 = (0, r.RI)(m2 / f2);
      t2.key === (c2 ? u.eR : u.RJ) && (y && (0, i.jo)(t2), m2 % f2 != f2 - 1 ? (x = d(e2, { startingIndex: m2, disabledIndices: p2 }), l2 && o(x, f2, n3) && (x = d(e2, { startingIndex: m2 - m2 % f2 - 1, disabledIndices: p2 }), s2 && (x = s2(t2, m2, x)))) : l2 && (x = d(e2, { startingIndex: m2 - m2 % f2 - 1, disabledIndices: p2 }), s2 && (x = s2(t2, m2, x))), o(x, f2, n3) && (x = m2)), t2.key === (c2 ? u.RJ : u.eR) && (y && (0, i.jo)(t2), m2 % f2 != 0 ? (x = d(e2, { startingIndex: m2, decrement: true, disabledIndices: p2 }), l2 && o(x, f2, n3) && (x = d(e2, { startingIndex: m2 + (f2 - m2 % f2), decrement: true, disabledIndices: p2 }), s2 && (x = s2(t2, m2, x)))) : l2 && (x = d(e2, { startingIndex: m2 + (f2 - m2 % f2), decrement: true, disabledIndices: p2 }), s2 && (x = s2(t2, m2, x))), o(x, f2, n3) && (x = m2));
      let h3 = (0, r.RI)(v2 / f2) === n3;
      a(e2, x) && (l2 && h3 ? (x = t2.key === (c2 ? u.RJ : u.eR) ? v2 : d(e2, { startingIndex: m2 - m2 % f2 - 1, disabledIndices: p2 }), s2 && (x = s2(t2, m2, x))) : x = m2);
    }
    return x;
  }
  function p(e2, t2, n2) {
    let r2 = [], l2 = 0;
    return e2.forEach(({ width: e3, height: i2 }, u2) => {
      let o2 = false;
      for (n2 && (l2 = 0); !o2; ) {
        let n3 = [];
        for (let r3 = 0; r3 < e3; r3 += 1) for (let e4 = 0; e4 < i2; e4 += 1) n3.push(l2 + r3 + e4 * t2);
        l2 % t2 + e3 <= t2 && n3.every((e4) => null == r2[e4]) ? (n3.forEach((e4) => {
          r2[e4] = u2;
        }), o2 = true) : l2 += 1;
      }
    }), [...r2];
  }
  function h(e2, t2, n2, r2, l2) {
    if (-1 === e2) return -1;
    let i2 = n2.indexOf(e2), u2 = t2[e2];
    switch (l2) {
      case "tl":
        return i2;
      case "tr":
        if (!u2) return i2;
        return i2 + u2.width - 1;
      case "bl":
        if (!u2) return i2;
        return i2 + (u2.height - 1) * r2;
      case "br":
        return n2.lastIndexOf(e2);
      default:
        return -1;
    }
  }
  function v(e2, t2) {
    return t2.flatMap((t3, n2) => e2.includes(t3) ? [n2] : []);
  }
  function g(e2, t2, n2) {
    if ("function" == typeof n2 ? n2(t2) : n2?.includes(t2) ?? false) return true;
    let r2 = e2[t2];
    return !!r2 && (!m(r2) || !n2 && (r2.hasAttribute("disabled") || "true" === r2.getAttribute("aria-disabled")));
  }
  function m(e2, t2 = e2 ? (0, l.L9)(e2) : null) {
    var n2;
    return !!e2 && !!e2.isConnected && !!t2 && "hidden" !== (n2 = t2).visibility && "collapse" !== n2.visibility && ("function" == typeof e2.checkVisibility ? e2.checkVisibility() : "none" !== t2.display && "contents" !== t2.display);
  }
}, 94951: (e, t, n) => {
  n.d(t, { y: () => i });
  var r = n(53239);
  let l = [];
  function i(e2) {
    r.useEffect(e2, l);
  }
}, 95232: (e, t, n) => {
  n.d(t, { Dc: () => d, Ee: () => s, Hw: () => u, KR: () => a, dc: () => f, kN: () => o, ui: () => c, vx: () => i });
  var r = n(38878), l = n(53239);
  let i = l.createContext(void 0), u = l.createContext(void 0), o = l.createContext(void 0), a = l.createContext("");
  function s() {
    let e2 = l.useContext(i);
    if (!e2) throw Error((0, r.A)(22));
    return e2;
  }
  function c() {
    let e2 = l.useContext(u);
    if (!e2) throw Error((0, r.A)(23));
    return e2;
  }
  function d() {
    let e2 = l.useContext(o);
    if (!e2) throw Error((0, r.A)(24));
    return e2;
  }
  function f() {
    return l.useContext(a);
  }
}, 96454: (e, t, n) => {
  n.d(t, { $: () => u });
  var r = n(53239), l = n(66875), i = n(28088);
  function u(e2, t2 = false, n2 = false) {
    let [o, a] = r.useState(e2 && t2 ? "idle" : void 0), [s, c] = r.useState(e2);
    return e2 && !s && (c(true), a("starting")), e2 || !s || "ending" === o || n2 || a("ending"), e2 || s || "ending" !== o || a(void 0), (0, l.g)(() => {
      if (!e2 && s && "ending" !== o && n2) {
        let e3 = i.K.request(() => {
          a("ending");
        });
        return () => {
          i.K.cancel(e3);
        };
      }
    }, [e2, s, o, n2]), (0, l.g)(() => {
      if (!e2 || t2) return;
      let n3 = i.K.request(() => {
        a(void 0);
      });
      return () => {
        i.K.cancel(n3);
      };
    }, [t2, e2]), (0, l.g)(() => {
      if (!e2 || !t2) return;
      e2 && s && "idle" !== o && a("starting");
      let n3 = i.K.request(() => {
        a("idle");
      });
      return () => {
        i.K.cancel(n3);
      };
    }, [t2, e2, s, o]), { mounted: s, setMounted: c, transitionStatus: o };
  }
}, 97292: (e, t, n) => {
  n.d(t, { u: () => s });
  var r = n(53239), l = n(21614), i = n(89755), u = n(66875), o = n(39703), a = n(80263);
  function s(e2) {
    let { children: t2, elementsRef: n2, labelsRef: s2, onMapChange: p } = e2, h = (0, i.K)(p), v = r.useRef(0), g = (0, l.j)(d).current, m = (0, l.j)(c).current, [y, b] = r.useState(0), x = r.useRef(y), E = (0, i.K)((e3, t3) => {
      m.set(e3, t3 ?? null), x.current += 1, b(x.current);
    }), R = (0, i.K)((e3) => {
      m.delete(e3), x.current += 1, b(x.current);
    }), w = r.useMemo(() => {
      let e3 = /* @__PURE__ */ new Map();
      return Array.from(m.keys()).filter((e4) => e4.isConnected).sort(f).forEach((t3, n3) => {
        let r2 = m.get(t3) ?? {};
        e3.set(t3, { ...r2, index: n3 });
      }), e3;
    }, [m, y]);
    (0, u.g)(() => {
      if ("function" != typeof MutationObserver || 0 === w.size) return;
      let e3 = new MutationObserver((e4) => {
        let t3 = /* @__PURE__ */ new Set(), n3 = (e5) => t3.has(e5) ? t3.delete(e5) : t3.add(e5);
        e4.forEach((e5) => {
          e5.removedNodes.forEach(n3), e5.addedNodes.forEach(n3);
        }), 0 === t3.size && (x.current += 1, b(x.current));
      });
      return w.forEach((t3, n3) => {
        n3.parentElement && e3.observe(n3.parentElement, { childList: true });
      }), () => {
        e3.disconnect();
      };
    }, [w]), (0, u.g)(() => {
      x.current === y && (n2.current.length !== w.size && (n2.current.length = w.size), s2 && s2.current.length !== w.size && (s2.current.length = w.size), v.current = w.size), h(w);
    }, [h, w, n2, s2, y]), (0, u.g)(() => () => {
      n2.current = [];
    }, [n2]), (0, u.g)(() => () => {
      s2 && (s2.current = []);
    }, [s2]);
    let S = (0, i.K)((e3) => (g.add(e3), () => {
      g.delete(e3);
    }));
    (0, u.g)(() => {
      g.forEach((e3) => e3(w));
    }, [g, w]);
    let k = r.useMemo(() => ({ register: E, unregister: R, subscribeMapChange: S, elementsRef: n2, labelsRef: s2, nextIndexRef: v }), [E, R, S, n2, s2, v]);
    return (0, a.jsx)(o.D.Provider, { value: k, children: t2 });
  }
  function c() {
    return /* @__PURE__ */ new Map();
  }
  function d() {
    return /* @__PURE__ */ new Set();
  }
  function f(e2, t2) {
    let n2 = e2.compareDocumentPosition(t2);
    return n2 & Node.DOCUMENT_POSITION_FOLLOWING || n2 & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n2 & Node.DOCUMENT_POSITION_PRECEDING || n2 & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
  }
}, 99528: (e, t, n) => {
  n.d(t, { s: () => c });
  var r = n(53239), l = n(57229), i = n(89755), u = n(66875), o = n(4377), a = n(38878);
  let s = r.createContext(void 0);
  function c(e2 = {}) {
    let { disabled: t2 = false, focusableWhenDisabled: n2, tabIndex: l2 = 0, native: f = true, composite: p } = e2, h = r.useRef(null), v = (function(e3 = false) {
      let t3 = r.useContext(s);
      if (void 0 === t3 && !e3) throw Error((0, a.A)(16));
      return t3;
    })(true), g = p ?? void 0 !== v, { props: m } = (function(e3) {
      let { focusableWhenDisabled: t3, disabled: n3, composite: l3 = false, tabIndex: i2 = 0, isNativeButton: u2 } = e3, o2 = l3 && false !== t3, a2 = l3 && false === t3;
      return { props: r.useMemo(() => {
        let e4 = { onKeyDown(e5) {
          n3 && t3 && "Tab" !== e5.key && e5.preventDefault();
        } };
        return l3 || (e4.tabIndex = i2, !u2 && n3 && (e4.tabIndex = t3 ? i2 : -1)), (u2 && (t3 || o2) || !u2 && n3) && (e4["aria-disabled"] = n3), u2 && (!t3 || a2) && (e4.disabled = n3), e4;
      }, [l3, n3, t3, o2, a2, u2, i2]) };
    })({ focusableWhenDisabled: n2, disabled: t2, composite: g, tabIndex: l2, isNativeButton: f }), y = r.useCallback(() => {
      let e3 = h.current;
      d(e3) && g && t2 && void 0 === m.disabled && e3.disabled && (e3.disabled = false);
    }, [t2, m.disabled, g]);
    return (0, u.g)(y, [y]), { getButtonProps: r.useCallback((e3 = {}) => {
      let { onClick: n3, onMouseDown: r2, onKeyUp: l3, onKeyDown: i2, onPointerDown: u2, ...a2 } = e3;
      return (0, o.v6)({ onClick(e4) {
        if (t2) return void e4.preventDefault();
        n3?.(e4);
      }, onMouseDown(e4) {
        t2 || r2?.(e4);
      }, onKeyDown(e4) {
        var r3;
        if (t2 || ((0, o.PT)(e4), i2?.(e4), e4.baseUIHandlerPrevented)) return;
        let l4 = e4.target === e4.currentTarget, u3 = e4.currentTarget, a3 = d(u3), s2 = !f && (r3 = u3, !!(r3?.tagName === "A" && r3?.href)), c2 = l4 && (f ? a3 : !s2), p2 = "Enter" === e4.key, h2 = " " === e4.key, v2 = u3.getAttribute("role"), m2 = v2?.startsWith("menuitem") || "option" === v2 || "gridcell" === v2;
        if (l4 && g && h2) {
          if (e4.defaultPrevented && m2) return;
          e4.preventDefault(), s2 || f && a3 ? (u3.click(), e4.preventBaseUIHandler()) : c2 && (n3?.(e4), e4.preventBaseUIHandler());
          return;
        }
        c2 && (!f && (h2 || p2) && e4.preventDefault(), !f && p2 && n3?.(e4));
      }, onKeyUp(e4) {
        if (!t2) {
          if ((0, o.PT)(e4), l3?.(e4), e4.target === e4.currentTarget && f && g && d(e4.currentTarget) && " " === e4.key) return void e4.preventDefault();
          !e4.baseUIHandlerPrevented && (e4.target !== e4.currentTarget || f || g || " " !== e4.key || n3?.(e4));
        }
      }, onPointerDown(e4) {
        if (t2) return void e4.preventDefault();
        u2?.(e4);
      } }, f ? { type: "button" } : { role: "button" }, m, a2);
    }, [t2, m, g, f]), buttonRef: (0, i.K)((e3) => {
      h.current = e3, y();
    }) };
  }
  function d(e2) {
    return (0, l.sb)(e2) && "BUTTON" === e2.tagName;
  }
} }]);
