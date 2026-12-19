;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "6923baad-03bb-6e7a-0549-d3cd93b64808");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 461264, (e) => {
  "use strict";
  let t;
  var i, r, n, a, o = e.i(189280), s = e.i(391398), l = e.i(117896), c = e.i(191788), u = e.i(545333), d = e.i(760814), h = e.i(737281), p = e.i(436725), f = e.i(465403), g = e.i(353418), m = e.i(479293), x = e.i(352162), C = e.i(357006), v = e.i(671185), b = e.i(55037), y = e.i(674534), j = e.i(776833), S = e.i(993953), w = e.i(64592), P = "Collapsible", [V, T] = (0, m.f)(P), [A, O] = V(P), k = c.forwardRef((e10, t10) => {
    let { __scopeCollapsible: i10, open: r10, defaultOpen: n10, disabled: a10, onOpenChange: o10, ...l10 } = e10, [u2, d2] = (0, b.f)({ prop: r10, defaultProp: n10 ?? false, onChange: o10, caller: P });
    return (0, s.jsx)(A, { scope: i10, disabled: a10, contentId: (0, w.f)(), open: u2, onOpenToggle: c.useCallback(() => d2((e11) => !e11), [d2]), children: (0, s.jsx)(y.V.div, { "data-state": I(u2), "data-disabled": a10 ? "" : void 0, ...l10, ref: t10 }) });
  });
  k.displayName = P;
  var L = "CollapsibleTrigger", M = c.forwardRef((e10, t10) => {
    let { __scopeCollapsible: i10, ...r10 } = e10, n10 = O(L, i10);
    return (0, s.jsx)(y.V.button, { type: "button", "aria-controls": n10.contentId, "aria-expanded": n10.open || false, "data-state": I(n10.open), "data-disabled": n10.disabled ? "" : void 0, disabled: n10.disabled, ...r10, ref: t10, onClick: (0, v.f)(e10.onClick, n10.onOpenToggle) });
  });
  M.displayName = L;
  var D = "CollapsibleContent", R = c.forwardRef((e10, t10) => {
    let { forceMount: i10, ...r10 } = e10, n10 = O(D, e10.__scopeCollapsible);
    return (0, s.jsx)(S.f, { present: i10 || n10.open, children: ({ present: e11 }) => (0, s.jsx)(B, { ...r10, ref: t10, present: e11 }) });
  });
  R.displayName = D;
  var B = c.forwardRef((e10, t10) => {
    let { __scopeCollapsible: i10, present: r10, children: n10, ...a10 } = e10, o10 = O(D, i10), [l10, u2] = c.useState(r10), d2 = c.useRef(null), h2 = (0, C.j)(t10, d2), p2 = c.useRef(0), f2 = p2.current, g2 = c.useRef(0), m2 = g2.current, x2 = o10.open || l10, v2 = c.useRef(x2), b2 = c.useRef(void 0);
    return c.useEffect(() => {
      let e11 = requestAnimationFrame(() => v2.current = false);
      return () => cancelAnimationFrame(e11);
    }, []), (0, j.f)(() => {
      let e11 = d2.current;
      if (e11) {
        b2.current = b2.current || { transitionDuration: e11.style.transitionDuration, animationName: e11.style.animationName }, e11.style.transitionDuration = "0s", e11.style.animationName = "none";
        let t11 = e11.getBoundingClientRect();
        p2.current = t11.height, g2.current = t11.width, v2.current || (e11.style.transitionDuration = b2.current.transitionDuration, e11.style.animationName = b2.current.animationName), u2(r10);
      }
    }, [o10.open, r10]), (0, s.jsx)(y.V.div, { "data-state": I(o10.open), "data-disabled": o10.disabled ? "" : void 0, id: o10.contentId, hidden: !x2, ...a10, ref: h2, style: { "--radix-collapsible-content-height": f2 ? `${f2}px` : void 0, "--radix-collapsible-content-width": m2 ? `${m2}px` : void 0, ...e10.style }, children: x2 && n10 });
  });
  function I(e10) {
    return e10 ? "open" : "closed";
  }
  var $ = e.i(724537), E = "Accordion", H = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [F, z, _] = (0, x.f)(E), [G, U] = (0, m.f)(E, [_, T]), W = T(), Z = c.default.forwardRef((e10, t10) => {
    let { type: i10, ...r10 } = e10;
    return (0, s.jsx)(F.Provider, { scope: e10.__scopeAccordion, children: "multiple" === i10 ? (0, s.jsx)(J, { ...r10, ref: t10 }) : (0, s.jsx)(X, { ...r10, ref: t10 }) });
  });
  Z.displayName = E;
  var [N, K] = G(E), [Y, q] = G(E, { collapsible: false }), X = c.default.forwardRef((e10, t10) => {
    let { value: i10, defaultValue: r10, onValueChange: n10 = () => {
    }, collapsible: a10 = false, ...o10 } = e10, [l10, u2] = (0, b.f)({ prop: i10, defaultProp: r10 ?? "", onChange: n10, caller: E });
    return (0, s.jsx)(N, { scope: e10.__scopeAccordion, value: c.default.useMemo(() => l10 ? [l10] : [], [l10]), onItemOpen: u2, onItemClose: c.default.useCallback(() => a10 && u2(""), [a10, u2]), children: (0, s.jsx)(Y, { scope: e10.__scopeAccordion, collapsible: a10, children: (0, s.jsx)(et, { ...o10, ref: t10 }) }) });
  }), J = c.default.forwardRef((e10, t10) => {
    let { value: i10, defaultValue: r10, onValueChange: n10 = () => {
    }, ...a10 } = e10, [o10, l10] = (0, b.f)({ prop: i10, defaultProp: r10 ?? [], onChange: n10, caller: E }), u2 = c.default.useCallback((e11) => l10((t11 = []) => [...t11, e11]), [l10]), d2 = c.default.useCallback((e11) => l10((t11 = []) => t11.filter((t12) => t12 !== e11)), [l10]);
    return (0, s.jsx)(N, { scope: e10.__scopeAccordion, value: o10, onItemOpen: u2, onItemClose: d2, children: (0, s.jsx)(Y, { scope: e10.__scopeAccordion, collapsible: true, children: (0, s.jsx)(et, { ...a10, ref: t10 }) }) });
  }), [Q, ee] = G(E), et = c.default.forwardRef((e10, t10) => {
    let { __scopeAccordion: i10, disabled: r10, dir: n10, orientation: a10 = "vertical", ...o10 } = e10, l10 = c.default.useRef(null), u2 = (0, C.j)(l10, t10), d2 = z(i10), h2 = "ltr" === (0, $.f)(n10), p2 = (0, v.f)(e10.onKeyDown, (e11) => {
      if (!H.includes(e11.key)) return;
      let t11 = e11.target, i11 = d2().filter((e12) => !e12.ref.current?.disabled), r11 = i11.findIndex((e12) => e12.ref.current === t11), n11 = i11.length;
      if (-1 === r11) return;
      e11.preventDefault();
      let o11 = r11, s10 = n11 - 1, l11 = () => {
        (o11 = r11 + 1) > s10 && (o11 = 0);
      }, c10 = () => {
        (o11 = r11 - 1) < 0 && (o11 = s10);
      };
      switch (e11.key) {
        case "Home":
          o11 = 0;
          break;
        case "End":
          o11 = s10;
          break;
        case "ArrowRight":
          "horizontal" === a10 && (h2 ? l11() : c10());
          break;
        case "ArrowDown":
          "vertical" === a10 && l11();
          break;
        case "ArrowLeft":
          "horizontal" === a10 && (h2 ? c10() : l11());
          break;
        case "ArrowUp":
          "vertical" === a10 && c10();
      }
      let u3 = o11 % n11;
      i11[u3].ref.current?.focus();
    });
    return (0, s.jsx)(Q, { scope: i10, disabled: r10, direction: n10, orientation: a10, children: (0, s.jsx)(F.Slot, { scope: i10, children: (0, s.jsx)(y.V.div, { ...o10, "data-orientation": a10, ref: u2, onKeyDown: r10 ? void 0 : p2 }) }) });
  }), ei = "AccordionItem", [er, en] = G(ei), ea = c.default.forwardRef((e10, t10) => {
    let { __scopeAccordion: i10, value: r10, ...n10 } = e10, a10 = ee(ei, i10), o10 = K(ei, i10), l10 = W(i10), c10 = (0, w.f)(), u2 = r10 && o10.value.includes(r10) || false, d2 = a10.disabled || e10.disabled;
    return (0, s.jsx)(er, { scope: i10, open: u2, disabled: d2, triggerId: c10, children: (0, s.jsx)(k, { "data-orientation": a10.orientation, "data-state": eh(u2), ...l10, ...n10, ref: t10, disabled: d2, open: u2, onOpenChange: (e11) => {
      e11 ? o10.onItemOpen(r10) : o10.onItemClose(r10);
    } }) });
  });
  ea.displayName = ei;
  var eo = "AccordionHeader", es = c.default.forwardRef((e10, t10) => {
    let { __scopeAccordion: i10, ...r10 } = e10, n10 = ee(E, i10), a10 = en(eo, i10);
    return (0, s.jsx)(y.V.h3, { "data-orientation": n10.orientation, "data-state": eh(a10.open), "data-disabled": a10.disabled ? "" : void 0, ...r10, ref: t10 });
  });
  es.displayName = eo;
  var el = "AccordionTrigger", ec = c.default.forwardRef((e10, t10) => {
    let { __scopeAccordion: i10, ...r10 } = e10, n10 = ee(E, i10), a10 = en(el, i10), o10 = q(el, i10), l10 = W(i10);
    return (0, s.jsx)(F.ItemSlot, { scope: i10, children: (0, s.jsx)(M, { "aria-disabled": a10.open && !o10.collapsible || void 0, "data-orientation": n10.orientation, id: a10.triggerId, ...l10, ...r10, ref: t10 }) });
  });
  ec.displayName = el;
  var eu = "AccordionContent", ed = c.default.forwardRef((e10, t10) => {
    let { __scopeAccordion: i10, ...r10 } = e10, n10 = ee(E, i10), a10 = en(eu, i10), o10 = W(i10);
    return (0, s.jsx)(R, { role: "region", "aria-labelledby": a10.triggerId, "data-orientation": n10.orientation, ...o10, ...r10, ref: t10, style: { "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)", ...e10.style } });
  });
  function eh(e10) {
    return e10 ? "open" : "closed";
  }
  ed.displayName = eu, e.s(["Content", 0, ed, "Header", 0, es, "Item", 0, ea, "Root", 0, Z, "Trigger", 0, ec], 999120);
  var ep = e.i(999120), ep = ep, ef = ep, eg = ep, em = ep, ex = ep, eC = e.i(221498), ev = "Toggle", eb = c.forwardRef((e10, t10) => {
    let { pressed: i10, defaultPressed: r10, onPressedChange: n10, ...a10 } = e10, [o10, l10] = (0, b.f)({ prop: i10, onChange: n10, defaultProp: r10 ?? false, caller: ev });
    return (0, s.jsx)(y.V.button, { type: "button", "aria-pressed": o10, "data-state": o10 ? "on" : "off", "data-disabled": e10.disabled ? "" : void 0, ...a10, ref: t10, onClick: (0, v.f)(e10.onClick, () => {
      e10.disabled || l10(!o10);
    }) });
  });
  eb.displayName = ev;
  var ey = "ToggleGroup", [ej, eS] = (0, m.f)(ey, [eC.B]), ew = (0, eC.B)(), eP = c.default.forwardRef((e10, t10) => {
    let { type: i10, ...r10 } = e10;
    if ("single" === i10) return (0, s.jsx)(eA, { ...r10, ref: t10 });
    if ("multiple" === i10) return (0, s.jsx)(eO, { ...r10, ref: t10 });
    throw Error(`Missing prop \`type\` expected on \`${ey}\``);
  });
  eP.displayName = ey;
  var [eV, eT] = ej(ey), eA = c.default.forwardRef((e10, t10) => {
    let { value: i10, defaultValue: r10, onValueChange: n10 = () => {
    }, ...a10 } = e10, [o10, l10] = (0, b.f)({ prop: i10, defaultProp: r10 ?? "", onChange: n10, caller: ey });
    return (0, s.jsx)(eV, { scope: e10.__scopeToggleGroup, type: "single", value: c.default.useMemo(() => o10 ? [o10] : [], [o10]), onItemActivate: l10, onItemDeactivate: c.default.useCallback(() => l10(""), [l10]), children: (0, s.jsx)(eM, { ...a10, ref: t10 }) });
  }), eO = c.default.forwardRef((e10, t10) => {
    let { value: i10, defaultValue: r10, onValueChange: n10 = () => {
    }, ...a10 } = e10, [o10, l10] = (0, b.f)({ prop: i10, defaultProp: r10 ?? [], onChange: n10, caller: ey }), u2 = c.default.useCallback((e11) => l10((t11 = []) => [...t11, e11]), [l10]), d2 = c.default.useCallback((e11) => l10((t11 = []) => t11.filter((t12) => t12 !== e11)), [l10]);
    return (0, s.jsx)(eV, { scope: e10.__scopeToggleGroup, type: "multiple", value: o10, onItemActivate: u2, onItemDeactivate: d2, children: (0, s.jsx)(eM, { ...a10, ref: t10 }) });
  });
  eP.displayName = ey;
  var [ek, eL] = ej(ey), eM = c.default.forwardRef((e10, t10) => {
    let { __scopeToggleGroup: i10, disabled: r10 = false, rovingFocus: n10 = true, orientation: a10, dir: o10, loop: l10 = true, ...c10 } = e10, u2 = ew(i10), d2 = (0, $.f)(o10), h2 = { role: "group", dir: d2, ...c10 };
    return (0, s.jsx)(ek, { scope: i10, rovingFocus: n10, disabled: r10, children: n10 ? (0, s.jsx)(eC.F, { asChild: true, ...u2, orientation: a10, dir: d2, loop: l10, children: (0, s.jsx)(y.V.div, { ...h2, ref: t10 }) }) : (0, s.jsx)(y.V.div, { ...h2, ref: t10 }) });
  }), eD = "ToggleGroupItem", eR = c.default.forwardRef((e10, t10) => {
    let i10 = eT(eD, e10.__scopeToggleGroup), r10 = eL(eD, e10.__scopeToggleGroup), n10 = ew(e10.__scopeToggleGroup), a10 = i10.value.includes(e10.value), o10 = r10.disabled || e10.disabled, l10 = { ...e10, pressed: a10, disabled: o10 }, u2 = c.default.useRef(null);
    return r10.rovingFocus ? (0, s.jsx)(eC.M, { asChild: true, ...n10, focusable: !o10, active: a10, ref: u2, children: (0, s.jsx)(eB, { ...l10, ref: t10 }) }) : (0, s.jsx)(eB, { ...l10, ref: t10 });
  });
  eR.displayName = eD;
  var eB = c.default.forwardRef((e10, t10) => {
    let { __scopeToggleGroup: i10, value: r10, ...n10 } = e10, a10 = eT(eD, i10), o10 = { role: "radio", "aria-checked": e10.pressed, "aria-pressed": void 0 }, l10 = "single" === a10.type ? o10 : void 0;
    return (0, s.jsx)(eb, { ...l10, ...n10, ref: t10, onPressedChange: (e11) => {
      e11 ? a10.onItemActivate(r10) : a10.onItemDeactivate(r10);
    } });
  });
  e.s(["Item", 0, eR, "Root", 0, eP], 792935);
  var eI = e.i(792935), eI = eI, e$ = eI, eE = e.i(786321), eH = e.i(631688), eF = e.i(206590), ez = e.i(641468), e_ = e.i(474864), eG = e.i(593427), eU = "Radio", [eW, eZ] = (0, m.f)(eU), [eN, eK] = eW(eU), eY = c.forwardRef((e10, t10) => {
    let { __scopeRadio: i10, name: r10, checked: n10 = false, required: a10, disabled: o10, value: l10 = "on", onCheck: u2, form: d2, ...h2 } = e10, [p2, f2] = c.useState(null), g2 = (0, C.j)(t10, (e11) => f2(e11)), m2 = c.useRef(false), x2 = !p2 || d2 || !!p2.closest("form");
    return (0, s.jsxs)(eN, { scope: i10, checked: n10, disabled: o10, children: [(0, s.jsx)(y.V.button, { type: "button", role: "radio", "aria-checked": n10, "data-state": eQ(n10), "data-disabled": o10 ? "" : void 0, disabled: o10, value: l10, ...h2, ref: g2, onClick: (0, v.f)(e10.onClick, (e11) => {
      n10 || u2?.(), x2 && (m2.current = e11.isPropagationStopped(), m2.current || e11.stopPropagation());
    }) }), x2 && (0, s.jsx)(eJ, { control: p2, bubbles: !m2.current, name: r10, value: l10, checked: n10, required: a10, disabled: o10, form: d2, style: { transform: "translateX(-100%)" } })] });
  });
  eY.displayName = eU;
  var eq = "RadioIndicator", eX = c.forwardRef((e10, t10) => {
    let { __scopeRadio: i10, forceMount: r10, ...n10 } = e10, a10 = eK(eq, i10);
    return (0, s.jsx)(S.f, { present: r10 || a10.checked, children: (0, s.jsx)(y.V.span, { "data-state": eQ(a10.checked), "data-disabled": a10.disabled ? "" : void 0, ...n10, ref: t10 }) });
  });
  eX.displayName = eq;
  var eJ = c.forwardRef(({ __scopeRadio: e10, control: t10, checked: i10, bubbles: r10 = true, ...n10 }, a10) => {
    let o10 = c.useRef(null), l10 = (0, C.j)(o10, a10), u2 = (0, eG.f)(i10), d2 = (0, e_.f)(t10);
    return c.useEffect(() => {
      let e11 = o10.current;
      if (!e11) return;
      let t11 = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set;
      if (u2 !== i10 && t11) {
        let n11 = new Event("click", { bubbles: r10 });
        t11.call(e11, i10), e11.dispatchEvent(n11);
      }
    }, [u2, i10, r10]), (0, s.jsx)(y.V.input, { type: "radio", "aria-hidden": true, defaultChecked: i10, ...n10, tabIndex: -1, ref: l10, style: { ...n10.style, ...d2, position: "absolute", pointerEvents: "none", opacity: 0, margin: 0 } });
  });
  function eQ(e10) {
    return e10 ? "checked" : "unchecked";
  }
  eJ.displayName = "RadioBubbleInput";
  var e0 = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], e1 = "RadioGroup", [e2, e3] = (0, m.f)(e1, [eC.B, eZ]), e5 = (0, eC.B)(), e4 = eZ(), [e8, e9] = e2(e1), e6 = c.forwardRef((e10, t10) => {
    let { __scopeRadioGroup: i10, name: r10, defaultValue: n10, value: a10, required: o10 = false, disabled: l10 = false, orientation: c10, dir: u2, loop: d2 = true, onValueChange: h2, ...p2 } = e10, f2 = e5(i10), g2 = (0, $.f)(u2), [m2, x2] = (0, b.f)({ prop: a10, defaultProp: n10 ?? null, onChange: h2, caller: e1 });
    return (0, s.jsx)(e8, { scope: i10, name: r10, required: o10, disabled: l10, value: m2, onValueChange: x2, children: (0, s.jsx)(eC.F, { asChild: true, ...f2, orientation: c10, dir: g2, loop: d2, children: (0, s.jsx)(y.V.div, { role: "radiogroup", "aria-required": o10, "aria-orientation": c10, "data-disabled": l10 ? "" : void 0, dir: g2, ...p2, ref: t10 }) }) });
  });
  e6.displayName = e1;
  var e7 = "RadioGroupItem", te = c.forwardRef((e10, t10) => {
    let { __scopeRadioGroup: i10, disabled: r10, ...n10 } = e10, a10 = e9(e7, i10), o10 = a10.disabled || r10, l10 = e5(i10), u2 = e4(i10), d2 = c.useRef(null), h2 = (0, C.j)(t10, d2), p2 = a10.value === n10.value, f2 = c.useRef(false);
    return c.useEffect(() => {
      let e11 = (e12) => {
        e0.includes(e12.key) && (f2.current = true);
      }, t11 = () => f2.current = false;
      return document.addEventListener("keydown", e11), document.addEventListener("keyup", t11), () => {
        document.removeEventListener("keydown", e11), document.removeEventListener("keyup", t11);
      };
    }, []), (0, s.jsx)(eC.M, { asChild: true, ...l10, focusable: !o10, active: p2, children: (0, s.jsx)(eY, { disabled: o10, required: a10.required, checked: p2, ...u2, ...n10, name: a10.name, ref: h2, onCheck: () => a10.onValueChange(n10.value), onKeyDown: (0, v.f)((e11) => {
      "Enter" === e11.key && e11.preventDefault();
    }), onFocus: (0, v.f)(n10.onFocus, () => {
      f2.current && d2.current?.click();
    }) }) });
  });
  te.displayName = e7, c.forwardRef((e10, t10) => {
    let { __scopeRadioGroup: i10, ...r10 } = e10, n10 = e4(i10);
    return (0, s.jsx)(eX, { ...n10, ...r10, ref: t10 });
  }).displayName = "RadioGroupIndicator", e.s(["Item", 0, te, "Root", 0, e6], 496025);
  var tt = e.i(496025), tt = tt, ti = tt, tr = e.i(164721), tn = e.i(405648), ta = e.i(851638), to = e.i(403248), ts = e.i(426616), tl = e.i(481125);
  let tc = (0, c.createContext)({ transformPagePoint: (e10) => e10, isStatic: false, reducedMotion: "never" }), tu = /* @__PURE__ */ new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
  function td(e10) {
    return e10.startsWith("while") || e10.startsWith("drag") && "draggable" !== e10 || e10.startsWith("layout") || e10.startsWith("onTap") || e10.startsWith("onPan") || e10.startsWith("onLayout") || tu.has(e10);
  }
  let th = (e10) => !td(e10);
  function tp(e10) {
    "function" == typeof e10 && (th = (t10) => t10.startsWith("on") ? !td(t10) : e10(t10));
  }
  try {
    tp(e.r(687897).default);
  } catch {
  }
  function tf(e10) {
    let t10 = (0, c.useRef)(null);
    return null === t10.current && (t10.current = e10()), t10.current;
  }
  function tg({ children: e10, isValidProp: t10, ...i10 }) {
    t10 && tp(t10), (i10 = { ...(0, c.useContext)(tc), ...i10 }).isStatic = tf(() => i10.isStatic);
    let r10 = (0, c.useMemo)(() => i10, [JSON.stringify(i10.transition), i10.transformPagePoint, i10.reducedMotion]);
    return (0, s.jsx)(tc.Provider, { value: r10, children: e10 });
  }
  var tm = e.i(555810), tx = e.i(54389), tC = e.i(119744);
  function tv({ top: e10, left: t10, right: i10, bottom: r10 }) {
    return { x: { min: t10, max: i10 }, y: { min: e10, max: r10 } };
  }
  var tb = e.i(566651);
  function ty(e10) {
    return void 0 === e10 || 1 === e10;
  }
  function tj({ scale: e10, scaleX: t10, scaleY: i10 }) {
    return !ty(e10) || !ty(t10) || !ty(i10);
  }
  function tS(e10) {
    return tj(e10) || tw(e10) || e10.z || e10.rotate || e10.rotateX || e10.rotateY || e10.skewX || e10.skewY;
  }
  function tw(e10) {
    var t10, i10;
    return (t10 = e10.x) && "0%" !== t10 || (i10 = e10.y) && "0%" !== i10;
  }
  function tP(e10, t10, i10, r10, n10) {
    return void 0 !== n10 && (e10 = r10 + n10 * (e10 - r10)), r10 + i10 * (e10 - r10) + t10;
  }
  function tV(e10, t10 = 0, i10 = 1, r10, n10) {
    e10.min = tP(e10.min, t10, i10, r10, n10), e10.max = tP(e10.max, t10, i10, r10, n10);
  }
  function tT(e10, { x: t10, y: i10 }) {
    tV(e10.x, t10.translate, t10.scale, t10.originPoint), tV(e10.y, i10.translate, i10.scale, i10.originPoint);
  }
  function tA(e10, t10) {
    e10.min = e10.min + t10, e10.max = e10.max + t10;
  }
  function tO(e10, t10, i10, r10, n10 = 0.5) {
    let a10 = (0, tb.f)(e10.min, e10.max, n10);
    tV(e10, t10, i10, a10, r10);
  }
  function tk(e10, t10) {
    tO(e10.x, t10.x, t10.scaleX, t10.scale, t10.originX), tO(e10.y, t10.y, t10.scaleY, t10.scale, t10.originY);
  }
  function tL(e10, t10) {
    return tv((function(e11, t11) {
      if (!t11) return e11;
      let i10 = t11({ x: e11.left, y: e11.top }), r10 = t11({ x: e11.right, y: e11.bottom });
      return { top: i10.y, left: i10.x, bottom: r10.y, right: r10.x };
    })(e10.getBoundingClientRect(), t10));
  }
  var tM = e.i(53556), tD = e.i(665907), tR = e.i(846164), tB = e.i(286791), tI = e.i(262448), t$ = e.i(83026), tE = e.i(951650), tH = e.i(803595), tF = e.i(245004), tz = e.i(533592), t_ = e.i(789114), tG = e.i(519879), tU = e.i(178892);
  let tW = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] }, tZ = {};
  for (let e10 in tW) tZ[e10] = { isEnabled: (t10) => tW[e10].some((e11) => !!t10[e11]) };
  let tN = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), tK = () => ({ x: tN(), y: tN() }), tY = () => ({ min: 0, max: 0 }), tq = () => ({ x: tY(), y: tY() }), tX = { current: null }, tJ = { current: false }, tQ = /* @__PURE__ */ new WeakMap();
  function t0(e10) {
    return null !== e10 && "object" == typeof e10 && "function" == typeof e10.start;
  }
  function t1(e10) {
    return "string" == typeof e10 || Array.isArray(e10);
  }
  let t2 = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], t3 = ["initial", ...t2];
  function t5(e10) {
    return t0(e10.animate) || t3.some((t10) => t1(e10[t10]));
  }
  function t4(e10) {
    return !!(t5(e10) || e10.variants);
  }
  function t8(e10) {
    let t10 = [{}, {}];
    return e10?.values.forEach((e11, i10) => {
      t10[0][i10] = e11.get(), t10[1][i10] = e11.getVelocity();
    }), t10;
  }
  function t9(e10, t10, i10, r10) {
    if ("function" == typeof t10) {
      let [n10, a10] = t8(r10);
      t10 = t10(void 0 !== i10 ? i10 : e10.custom, n10, a10);
    }
    if ("string" == typeof t10 && (t10 = e10.variants && e10.variants[t10]), "function" == typeof t10) {
      let [n10, a10] = t8(r10);
      t10 = t10(void 0 !== i10 ? i10 : e10.custom, n10, a10);
    }
    return t10;
  }
  let t6 = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
  class t7 {
    scrapeMotionValuesFromProps(e10, t10, i10) {
      return {};
    }
    constructor({ parent: e10, props: t10, presenceContext: i10, reducedMotionConfig: r10, blockInitialAnimation: n10, visualState: a10 }, o10 = {}) {
      this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = false, this.isControllingVariants = false, this.shouldReduceMotion = null, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = tR.p, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
        this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }, this.renderScheduledAt = 0, this.scheduleRender = () => {
        let e11 = tB.f.now();
        this.renderScheduledAt < e11 && (this.renderScheduledAt = e11, tI.y.render(this.render, false, true));
      };
      let { latestValues: s10, renderState: l10 } = a10;
      this.latestValues = s10, this.baseTarget = { ...s10 }, this.initialValues = t10.initial ? { ...s10 } : {}, this.renderState = l10, this.parent = e10, this.props = t10, this.presenceContext = i10, this.depth = e10 ? e10.depth + 1 : 0, this.reducedMotionConfig = r10, this.options = o10, this.blockInitialAnimation = !!n10, this.isControllingVariants = t5(t10), this.isVariantNode = t4(t10), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e10 && e10.current);
      let { willChange: c10, ...u2 } = this.scrapeMotionValuesFromProps(t10, {}, this);
      for (let e11 in u2) {
        let t11 = u2[e11];
        void 0 !== s10[e11] && (0, tD.f)(t11) && t11.set(s10[e11]);
      }
    }
    mount(e10) {
      this.current = e10, tQ.set(e10, this), this.projection && !this.projection.instance && this.projection.mount(e10), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e11, t10) => this.bindToMotionValue(t10, e11)), tJ.current || (function() {
        if (tJ.current = true, window.matchMedia) {
          let e11 = window.matchMedia("(prefers-reduced-motion)"), t10 = () => tX.current = e11.matches;
          e11.addEventListener("change", t10), t10();
        } else tX.current = false;
      })(), this.shouldReduceMotion = "never" !== this.reducedMotionConfig && ("always" === this.reducedMotionConfig || tX.current), this.parent?.addChild(this), this.update(this.props, this.presenceContext);
    }
    unmount() {
      for (let e10 in this.projection && this.projection.unmount(), (0, tI.Y)(this.notifyUpdate), (0, tI.Y)(this.render), this.valueSubscriptions.forEach((e11) => e11()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this), this.events) this.events[e10].clear();
      for (let e10 in this.features) {
        let t10 = this.features[e10];
        t10 && (t10.unmount(), t10.isMounted = false);
      }
      this.current = null;
    }
    addChild(e10) {
      this.children.add(e10), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(e10);
    }
    removeChild(e10) {
      this.children.delete(e10), this.enteringChildren && this.enteringChildren.delete(e10);
    }
    bindToMotionValue(e10, t10) {
      let i10;
      this.valueSubscriptions.has(e10) && this.valueSubscriptions.get(e10)();
      let r10 = tm.P.has(e10);
      r10 && this.onBindTransform && this.onBindTransform();
      let n10 = t10.on("change", (t11) => {
        this.latestValues[e10] = t11, this.props.onUpdate && tI.y.preRender(this.notifyUpdate), r10 && this.projection && (this.projection.isTransformDirty = true), this.scheduleRender();
      });
      window.MotionCheckAppearSync && (i10 = window.MotionCheckAppearSync(this, e10, t10)), this.valueSubscriptions.set(e10, () => {
        n10(), i10 && i10(), t10.owner && t10.stop();
      });
    }
    sortNodePosition(e10) {
      return this.current && this.sortInstanceNodePosition && this.type === e10.type ? this.sortInstanceNodePosition(this.current, e10.current) : 0;
    }
    updateFeatures() {
      let e10 = "animation";
      for (e10 in tZ) {
        let t10 = tZ[e10];
        if (!t10) continue;
        let { isEnabled: i10, Feature: r10 } = t10;
        if (!this.features[e10] && r10 && i10(this.props) && (this.features[e10] = new r10(this)), this.features[e10]) {
          let t11 = this.features[e10];
          t11.isMounted ? t11.update() : (t11.mount(), t11.isMounted = true);
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current ? this.measureInstanceViewportBox(this.current, this.props) : tq();
    }
    getStaticValue(e10) {
      return this.latestValues[e10];
    }
    setStaticValue(e10, t10) {
      this.latestValues[e10] = t10;
    }
    update(e10, t10) {
      (e10.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e10, this.prevPresenceContext = this.presenceContext, this.presenceContext = t10;
      for (let t11 = 0; t11 < t6.length; t11++) {
        let i10 = t6[t11];
        this.propEventSubscriptions[i10] && (this.propEventSubscriptions[i10](), delete this.propEventSubscriptions[i10]);
        let r10 = e10["on" + i10];
        r10 && (this.propEventSubscriptions[i10] = this.on(i10, r10));
      }
      this.prevMotionValues = (function(e11, t11, i10) {
        for (let r10 in t11) {
          let n10 = t11[r10], a10 = i10[r10];
          if ((0, tD.f)(n10)) e11.addValue(r10, n10);
          else if ((0, tD.f)(a10)) e11.addValue(r10, (0, t$.o)(n10, { owner: e11 }));
          else if (a10 !== n10) if (e11.hasValue(r10)) {
            let t12 = e11.getValue(r10);
            true === t12.liveStyle ? t12.jump(n10) : t12.hasAnimated || t12.set(n10);
          } else {
            let t12 = e11.getStaticValue(r10);
            e11.addValue(r10, (0, t$.o)(void 0 !== t12 ? t12 : n10, { owner: e11 }));
          }
        }
        for (let r10 in i10) void 0 === t11[r10] && e11.removeValue(r10);
        return t11;
      })(this, this.scrapeMotionValuesFromProps(e10, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(e10) {
      return this.props.variants ? this.props.variants[e10] : void 0;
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
    addVariantChild(e10) {
      let t10 = this.getClosestVariantNode();
      if (t10) return t10.variantChildren && t10.variantChildren.add(e10), () => t10.variantChildren.delete(e10);
    }
    addValue(e10, t10) {
      let i10 = this.values.get(e10);
      t10 !== i10 && (i10 && this.removeValue(e10), this.bindToMotionValue(e10, t10), this.values.set(e10, t10), this.latestValues[e10] = t10.get());
    }
    removeValue(e10) {
      this.values.delete(e10);
      let t10 = this.valueSubscriptions.get(e10);
      t10 && (t10(), this.valueSubscriptions.delete(e10)), delete this.latestValues[e10], this.removeValueFromRenderState(e10, this.renderState);
    }
    hasValue(e10) {
      return this.values.has(e10);
    }
    getValue(e10, t10) {
      if (this.props.values && this.props.values[e10]) return this.props.values[e10];
      let i10 = this.values.get(e10);
      return void 0 === i10 && void 0 !== t10 && (i10 = (0, t$.o)(null === t10 ? void 0 : t10, { owner: this }), this.addValue(e10, i10)), i10;
    }
    readValue(e10, t10) {
      let i10 = void 0 === this.latestValues[e10] && this.current ? this.getBaseTargetFromProps(this.props, e10) ?? this.readValueFromInstance(this.current, e10, this.options) : this.latestValues[e10];
      return null != i10 && ("string" == typeof i10 && ((0, t_.f)(i10) || (0, tG.f)(i10)) ? i10 = parseFloat(i10) : !(0, tE.f)(i10) && tH.u.test(t10) && (i10 = (0, tF.f)(e10, t10)), this.setBaseTarget(e10, (0, tD.f)(i10) ? i10.get() : i10)), (0, tD.f)(i10) ? i10.get() : i10;
    }
    setBaseTarget(e10, t10) {
      this.baseTarget[e10] = t10;
    }
    getBaseTarget(e10) {
      let t10, { initial: i10 } = this.props;
      if ("string" == typeof i10 || "object" == typeof i10) {
        let r11 = t9(this.props, i10, this.presenceContext?.custom);
        r11 && (t10 = r11[e10]);
      }
      if (i10 && void 0 !== t10) return t10;
      let r10 = this.getBaseTargetFromProps(this.props, e10);
      return void 0 === r10 || (0, tD.f)(r10) ? void 0 !== this.initialValues[e10] && void 0 === t10 ? void 0 : this.baseTarget[e10] : r10;
    }
    on(e10, t10) {
      return this.events[e10] || (this.events[e10] = new tU.f()), this.events[e10].add(t10);
    }
    notify(e10, ...t10) {
      this.events[e10] && this.events[e10].notify(...t10);
    }
    scheduleRenderMicrotask() {
      tz.f.render(this.render);
    }
  }
  class ie extends t7 {
    constructor() {
      super(...arguments), this.KeyframeResolver = tM.f;
    }
    sortInstanceNodePosition(e10, t10) {
      return 2 & e10.compareDocumentPosition(t10) ? 1 : -1;
    }
    getBaseTargetFromProps(e10, t10) {
      return e10.style ? e10.style[t10] : void 0;
    }
    removeValueFromRenderState(e10, { vars: t10, style: i10 }) {
      delete t10[e10], delete i10[e10];
    }
    handleChildMotionValue() {
      this.childSubscription && (this.childSubscription(), delete this.childSubscription);
      let { children: e10 } = this.props;
      (0, tD.f)(e10) && (this.childSubscription = e10.on("change", (e11) => {
        this.current && (this.current.textContent = `${e11}`);
      }));
    }
  }
  var it = e.i(230717), ii = e.i(553882);
  let ir = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, ia = tm.$.length;
  function io(e10, t10, i10) {
    let { style: r10, vars: n10, transformOrigin: a10 } = e10, o10 = false, s10 = false;
    for (let e11 in t10) {
      let i11 = t10[e11];
      if (tm.P.has(e11)) {
        o10 = true;
        continue;
      }
      if ((0, tC.A)(e11)) {
        n10[e11] = i11;
        continue;
      }
      {
        let t11 = (0, it.f)(i11, ii.f[e11]);
        e11.startsWith("origin") ? (s10 = true, a10[e11] = t11) : r10[e11] = t11;
      }
    }
    if (!t10.transform && (o10 || i10 ? r10.transform = (function(e11, t11, i11) {
      let r11 = "", n11 = true;
      for (let a11 = 0; a11 < ia; a11++) {
        let o11 = tm.$[a11], s11 = e11[o11];
        if (void 0 === s11) continue;
        let l10 = true;
        if (!(l10 = "number" == typeof s11 ? s11 === +!!o11.startsWith("scale") : 0 === parseFloat(s11)) || i11) {
          let e12 = (0, it.f)(s11, ii.f[o11]);
          if (!l10) {
            n11 = false;
            let t12 = ir[o11] || o11;
            r11 += `${t12}(${e12}) `;
          }
          i11 && (t11[o11] = e12);
        }
      }
      return r11 = r11.trim(), i11 ? r11 = i11(t11, n11 ? "" : r11) : n11 && (r11 = "none"), r11;
    })(t10, e10.transform, i10) : r10.transform && (r10.transform = "none")), s10) {
      let { originX: e11 = "50%", originY: t11 = "50%", originZ: i11 = 0 } = a10;
      r10.transformOrigin = `${e11} ${t11} ${i11}`;
    }
  }
  function is(e10, { style: t10, vars: i10 }, r10, n10) {
    let a10, o10 = e10.style;
    for (a10 in t10) o10[a10] = t10[a10];
    for (a10 in n10?.applyProjectionStyles(o10, r10), i10) o10.setProperty(a10, i10[a10]);
  }
  let il = {};
  function ic(e10, { layout: t10, layoutId: i10 }) {
    return tm.P.has(e10) || e10.startsWith("origin") || (t10 || void 0 !== i10) && (!!il[e10] || "opacity" === e10);
  }
  function iu(e10, t10, i10) {
    let { style: r10 } = e10, n10 = {};
    for (let a10 in r10) ((0, tD.f)(r10[a10]) || t10.style && (0, tD.f)(t10.style[a10]) || ic(a10, e10) || i10?.getValue(a10)?.liveStyle !== void 0) && (n10[a10] = r10[a10]);
    return n10;
  }
  class id extends ie {
    constructor() {
      super(...arguments), this.type = "html", this.renderInstance = is;
    }
    readValueFromInstance(e10, t10) {
      if (tm.P.has(t10)) return this.projection?.isProjecting ? (0, tx.P)(t10) : (0, tx.o)(e10, t10);
      {
        let i10 = window.getComputedStyle(e10), r10 = ((0, tC.A)(t10) ? i10.getPropertyValue(t10) : i10[t10]) || 0;
        return "string" == typeof r10 ? r10.trim() : r10;
      }
    }
    measureInstanceViewportBox(e10, { transformPagePoint: t10 }) {
      return tL(e10, t10);
    }
    build(e10, t10, i10) {
      io(e10, t10, i10.transformTemplate);
    }
    scrapeMotionValuesFromProps(e10, t10, i10) {
      return iu(e10, t10, i10);
    }
  }
  var ih = e.i(424291);
  let ip = (e10) => e10.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase();
  var ig = e.i(921006);
  let im = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, ix = { offset: "strokeDashoffset", array: "strokeDasharray" };
  function iC(e10, { attrX: t10, attrY: i10, attrScale: r10, pathLength: n10, pathSpacing: a10 = 1, pathOffset: o10 = 0, ...s10 }, l10, c10, u2) {
    if (io(e10, s10, c10), l10) {
      e10.style.viewBox && (e10.attrs.viewBox = e10.style.viewBox);
      return;
    }
    e10.attrs = e10.style, e10.style = {};
    let { attrs: d2, style: h2 } = e10;
    d2.transform && (h2.transform = d2.transform, delete d2.transform), (h2.transform || d2.transformOrigin) && (h2.transformOrigin = d2.transformOrigin ?? "50% 50%", delete d2.transformOrigin), h2.transform && (h2.transformBox = u2?.transformBox ?? "fill-box", delete d2.transformBox), void 0 !== t10 && (d2.x = t10), void 0 !== i10 && (d2.y = i10), void 0 !== r10 && (d2.scale = r10), void 0 !== n10 && (function(e11, t11, i11 = 1, r11 = 0, n11 = true) {
      e11.pathLength = 1;
      let a11 = n11 ? im : ix;
      e11[a11.offset] = ig.L.transform(-r11);
      let o11 = ig.L.transform(t11), s11 = ig.L.transform(i11);
      e11[a11.array] = `${o11} ${s11}`;
    })(d2, n10, a10, o10, false);
  }
  let iv = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]), ib = (e10) => "string" == typeof e10 && "svg" === e10.toLowerCase();
  function iy(e10, t10, i10) {
    let r10 = iu(e10, t10, i10);
    for (let i11 in e10) ((0, tD.f)(e10[i11]) || (0, tD.f)(t10[i11])) && (r10[-1 !== tm.$.indexOf(i11) ? "attr" + i11.charAt(0).toUpperCase() + i11.substring(1) : i11] = e10[i11]);
    return r10;
  }
  class ij extends ie {
    constructor() {
      super(...arguments), this.type = "svg", this.isSVGTag = false, this.measureInstanceViewportBox = tq;
    }
    getBaseTargetFromProps(e10, t10) {
      return e10[t10];
    }
    readValueFromInstance(e10, t10) {
      if (tm.P.has(t10)) {
        let e11 = (0, ih.f)(t10);
        return e11 && e11.default || 0;
      }
      return t10 = iv.has(t10) ? t10 : ip(t10), e10.getAttribute(t10);
    }
    scrapeMotionValuesFromProps(e10, t10, i10) {
      return iy(e10, t10, i10);
    }
    build(e10, t10, i10) {
      iC(e10, t10, this.isSVGTag, i10.transformTemplate, i10.style);
    }
    renderInstance(e10, t10, i10, r10) {
      for (let i11 in is(e10, t10, void 0, r10), t10.attrs) e10.setAttribute(iv.has(i11) ? i11 : ip(i11), t10.attrs[i11]);
    }
    mount(e10) {
      this.isSVGTag = ib(e10.tagName), super.mount(e10);
    }
  }
  let iS = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
  function iw(e10) {
    if ("string" != typeof e10 || e10.includes("-")) ;
    else if (iS.indexOf(e10) > -1 || /[A-Z]/u.test(e10)) return true;
    return false;
  }
  let iP = (0, c.createContext)({}), iV = (0, c.createContext)({ strict: false }), iT = (0, c.createContext)({});
  function iA(e10) {
    return Array.isArray(e10) ? e10.join(" ") : e10;
  }
  let iO = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
  function ik(e10, t10, i10) {
    for (let r10 in t10) (0, tD.f)(t10[r10]) || ic(r10, i10) || (e10[r10] = t10[r10]);
  }
  let iL = () => ({ ...iO(), attrs: {} }), iM = (0, c.createContext)(null);
  function iD(e10) {
    return (0, tD.f)(e10) ? e10.get() : e10;
  }
  let iR = (e10) => (t10, i10) => {
    let r10 = (0, c.useContext)(iT), n10 = (0, c.useContext)(iM), a10 = () => (function({ scrapeMotionValuesFromProps: e11, createRenderState: t11 }, i11, r11, n11) {
      return { latestValues: (function(e12, t12, i12, r12) {
        let n12 = {}, a11 = r12(e12, {});
        for (let e13 in a11) n12[e13] = iD(a11[e13]);
        let { initial: o10, animate: s10 } = e12, l10 = t5(e12), c10 = t4(e12);
        t12 && c10 && !l10 && false !== e12.inherit && (void 0 === o10 && (o10 = t12.initial), void 0 === s10 && (s10 = t12.animate));
        let u2 = !!i12 && false === i12.initial, d2 = (u2 = u2 || false === o10) ? s10 : o10;
        if (d2 && "boolean" != typeof d2 && !t0(d2)) {
          let t13 = Array.isArray(d2) ? d2 : [d2];
          for (let i13 = 0; i13 < t13.length; i13++) {
            let r13 = t9(e12, t13[i13]);
            if (r13) {
              let { transitionEnd: e13, transition: t14, ...i14 } = r13;
              for (let e14 in i14) {
                let t15 = i14[e14];
                if (Array.isArray(t15)) {
                  let e15 = u2 ? t15.length - 1 : 0;
                  t15 = t15[e15];
                }
                null !== t15 && (n12[e14] = t15);
              }
              for (let t15 in e13) n12[t15] = e13[t15];
            }
          }
        }
        return n12;
      })(i11, r11, n11, e11), renderState: t11() };
    })(e10, t10, r10, n10);
    return i10 ? a10() : tf(a10);
  }, iB = iR({ scrapeMotionValuesFromProps: iu, createRenderState: iO }), iI = iR({ scrapeMotionValuesFromProps: iy, createRenderState: iL }), i$ = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
  function iE(e10) {
    return e10 && "object" == typeof e10 && Object.prototype.hasOwnProperty.call(e10, "current");
  }
  let iH = "data-" + ip("framerAppearId"), iF = (0, c.createContext)({}), iz = c.useLayoutEffect;
  function i_(e10, { forwardMotionProps: t10 = false } = {}, i10, r10) {
    i10 && (function(e11) {
      for (let t11 in e11) tZ[t11] = { ...tZ[t11], ...e11[t11] };
    })(i10);
    let n10 = iw(e10) ? iI : iB;
    function a10(i11, a11) {
      var o11;
      let l10, u2 = { ...(0, c.useContext)(tc), ...i11, layoutId: (function({ layoutId: e11 }) {
        let t11 = (0, c.useContext)(iP).id;
        return t11 && void 0 !== e11 ? t11 + "-" + e11 : e11;
      })(i11) }, { isStatic: d2 } = u2, h2 = (function(e11) {
        let { initial: t11, animate: i12 } = (function(e12, t12) {
          if (t5(e12)) {
            let { initial: t13, animate: i13 } = e12;
            return { initial: false === t13 || t1(t13) ? t13 : void 0, animate: t1(i13) ? i13 : void 0 };
          }
          return false !== e12.inherit ? t12 : {};
        })(e11, (0, c.useContext)(iT));
        return (0, c.useMemo)(() => ({ initial: t11, animate: i12 }), [iA(t11), iA(i12)]);
      })(i11), p2 = n10(i11, d2);
      if (!d2) {
        (0, c.useContext)(iV).strict;
        let t11 = (function(e11) {
          let { drag: t12, layout: i12 } = tZ;
          if (!t12 && !i12) return {};
          let r11 = { ...t12, ...i12 };
          return { MeasureLayout: t12?.isEnabled(e11) || i12?.isEnabled(e11) ? r11.MeasureLayout : void 0, ProjectionNode: r11.ProjectionNode };
        })(u2);
        l10 = t11.MeasureLayout, h2.visualElement = (function(e11, t12, i12, r11, n11) {
          let { visualElement: a12 } = (0, c.useContext)(iT), o12 = (0, c.useContext)(iV), s10 = (0, c.useContext)(iM), l11 = (0, c.useContext)(tc).reducedMotion, u3 = (0, c.useRef)(null);
          r11 = r11 || o12.renderer, !u3.current && r11 && (u3.current = r11(e11, { visualState: t12, parent: a12, props: i12, presenceContext: s10, blockInitialAnimation: !!s10 && false === s10.initial, reducedMotionConfig: l11 }));
          let d3 = u3.current, h3 = (0, c.useContext)(iF);
          d3 && !d3.projection && n11 && ("html" === d3.type || "svg" === d3.type) && (function(e12, t13, i13, r12) {
            let { layoutId: n12, layout: a13, drag: o13, dragConstraints: s11, layoutScroll: l12, layoutRoot: c10, layoutCrossfade: u4 } = t13;
            e12.projection = new i13(e12.latestValues, t13["data-framer-portal-id"] ? void 0 : (function e13(t14) {
              if (t14) return false !== t14.options.allowProjection ? t14.projection : e13(t14.parent);
            })(e12.parent)), e12.projection.setOptions({ layoutId: n12, layout: a13, alwaysMeasureLayout: !!o13 || s11 && iE(s11), visualElement: e12, animationType: "string" == typeof a13 ? a13 : "both", initialPromotionConfig: r12, crossfade: u4, layoutScroll: l12, layoutRoot: c10 });
          })(u3.current, i12, n11, h3);
          let p3 = (0, c.useRef)(false);
          (0, c.useInsertionEffect)(() => {
            d3 && p3.current && d3.update(i12, s10);
          });
          let f2 = i12[iH], g2 = (0, c.useRef)(!!f2 && !window.MotionHandoffIsComplete?.(f2) && window.MotionHasOptimisedAnimation?.(f2));
          return iz(() => {
            d3 && (p3.current = true, window.MotionIsMounted = true, d3.updateFeatures(), d3.scheduleRenderMicrotask(), g2.current && d3.animationState && d3.animationState.animateChanges());
          }), (0, c.useEffect)(() => {
            d3 && (!g2.current && d3.animationState && d3.animationState.animateChanges(), g2.current && (queueMicrotask(() => {
              window.MotionHandoffMarkAsComplete?.(f2);
            }), g2.current = false), d3.enteringChildren = void 0);
          }), d3;
        })(e10, p2, u2, r10, t11.ProjectionNode);
      }
      return (0, s.jsxs)(iT.Provider, { value: h2, children: [l10 && h2.visualElement ? (0, s.jsx)(l10, { visualElement: h2.visualElement, ...u2 }) : null, (function(e11, t11, i12, { latestValues: r11 }, n11, a12 = false) {
        let o12 = (iw(e11) ? function(e12, t12, i13, r12) {
          let n12 = (0, c.useMemo)(() => {
            let i14 = iL();
            return iC(i14, t12, ib(r12), e12.transformTemplate, e12.style), { ...i14.attrs, style: { ...i14.style } };
          }, [t12]);
          if (e12.style) {
            let t13 = {};
            ik(t13, e12.style, e12), n12.style = { ...t13, ...n12.style };
          }
          return n12;
        } : function(e12, t12) {
          let i13, r12, n12 = {}, a13 = (i13 = e12.style || {}, ik(r12 = {}, i13, e12), Object.assign(r12, (function({ transformTemplate: e13 }, t13) {
            return (0, c.useMemo)(() => {
              let i14 = iO();
              return io(i14, t13, e13), Object.assign({}, i14.vars, i14.style);
            }, [t13]);
          })(e12, t12)), r12);
          return e12.drag && false !== e12.dragListener && (n12.draggable = false, a13.userSelect = a13.WebkitUserSelect = a13.WebkitTouchCallout = "none", a13.touchAction = true === e12.drag ? "none" : `pan-${"x" === e12.drag ? "y" : "x"}`), void 0 === e12.tabIndex && (e12.onTap || e12.onTapStart || e12.whileTap) && (n12.tabIndex = 0), n12.style = a13, n12;
        })(t11, r11, n11, e11), s10 = (function(e12, t12, i13) {
          let r12 = {};
          for (let n12 in e12) ("values" !== n12 || "object" != typeof e12.values) && (th(n12) || true === i13 && td(n12) || !t12 && !td(n12) || e12.draggable && n12.startsWith("onDrag")) && (r12[n12] = e12[n12]);
          return r12;
        })(t11, "string" == typeof e11, a12), l11 = e11 !== c.Fragment ? { ...s10, ...o12, ref: i12 } : {}, { children: u3 } = t11, d3 = (0, c.useMemo)(() => (0, tD.f)(u3) ? u3.get() : u3, [u3]);
        return (0, c.createElement)(e11, { ...l11, children: d3 });
      })(e10, i11, (o11 = h2.visualElement, (0, c.useCallback)((e11) => {
        e11 && p2.onMount && p2.onMount(e11), o11 && (e11 ? o11.mount(e11) : o11.unmount()), a11 && ("function" == typeof a11 ? a11(e11) : iE(a11) && (a11.current = e11));
      }, [o11])), p2, d2, t10)] });
    }
    a10.displayName = `motion.${"string" == typeof e10 ? e10 : `create(${e10.displayName ?? e10.name ?? ""})`}`;
    let o10 = (0, c.forwardRef)(a10);
    return o10[i$] = e10, o10;
  }
  function iG(e10, t10, i10) {
    let r10 = e10.getProps();
    return t9(r10, t10, void 0 !== i10 ? i10 : r10.custom, e10);
  }
  var iU = e.i(64699), iW = e.i(451233);
  let iZ = (e10) => Array.isArray(e10);
  var iN = e.i(450180);
  function iK(e10, t10) {
    let i10 = e10.getValue("willChange");
    if ((0, tD.f)(i10) && i10.add) return i10.add(t10);
    if (!i10 && iN.f.WillChange) {
      let i11 = new iN.f.WillChange("auto");
      e10.addValue("willChange", i11), i11.add(t10);
    }
  }
  var iY = e.i(448095), iq = e.i(464669), iX = e.i(203838), iJ = e.i(727524);
  let iQ = (e10) => null !== e10, i0 = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, i1 = { type: "keyframes", duration: 0.8 }, i2 = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, i3 = (e10, t10, i10, r10 = {}, n10, a10) => (o10) => {
    let s10 = (0, iU.f)(r10, e10) || {}, l10 = s10.delay || r10.delay || 0, { elapsed: c10 = 0 } = r10;
    c10 -= (0, iJ.Z)(l10);
    let u2 = { keyframes: Array.isArray(i10) ? i10 : [null, i10], ease: "easeOut", velocity: t10.getVelocity(), ...s10, delay: -c10, onUpdate: (e11) => {
      t10.set(e11), s10.onUpdate && s10.onUpdate(e11);
    }, onComplete: () => {
      o10(), s10.onComplete && s10.onComplete();
    }, name: e10, motionValue: t10, element: a10 ? void 0 : n10 };
    !(function({ when: e11, delay: t11, delayChildren: i11, staggerChildren: r11, staggerDirection: n11, repeat: a11, repeatType: o11, repeatDelay: s11, from: l11, elapsed: c11, ...u3 }) {
      return !!Object.keys(u3).length;
    })(s10) && Object.assign(u2, ((e11, { keyframes: t11 }) => t11.length > 2 ? i1 : tm.P.has(e11) ? e11.startsWith("scale") ? { type: "spring", stiffness: 550, damping: 0 === t11[1] ? 2 * Math.sqrt(550) : 30, restSpeed: 10 } : i0 : i2)(e10, u2)), u2.duration && (u2.duration = (0, iJ.Z)(u2.duration)), u2.repeatDelay && (u2.repeatDelay = (0, iJ.Z)(u2.repeatDelay)), void 0 !== u2.from && (u2.keyframes[0] = u2.from);
    let d2 = false;
    if (false !== u2.type && (0 !== u2.duration || u2.repeatDelay) || ((0, iY.f)(u2), 0 === u2.delay && (d2 = true)), (iN.f.instantAnimations || iN.f.skipAnimations) && (d2 = true, (0, iY.f)(u2), u2.delay = 0), u2.allowFlatten = !s10.type && !s10.ease, d2 && !a10 && void 0 !== t10.get()) {
      let e11 = (function(e12, { repeat: t11, repeatType: i11 = "loop" }) {
        let r11 = e12.filter(iQ), n11 = t11 && "loop" !== i11 && t11 % 2 == 1 ? 0 : r11.length - 1;
        return r11[n11];
      })(u2.keyframes, s10);
      if (void 0 !== e11) return void tI.y.update(() => {
        u2.onUpdate(e11), u2.onComplete();
      });
    }
    return s10.isSync ? new iq.f(u2) : new iX.f(u2);
  };
  function i5(e10, t10, { delay: i10 = 0, transitionOverride: r10, type: n10 } = {}) {
    let { transition: a10 = e10.getDefaultTransition(), transitionEnd: o10, ...s10 } = t10;
    r10 && (a10 = r10);
    let l10 = [], c10 = n10 && e10.animationState && e10.animationState.getState()[n10];
    for (let t11 in s10) {
      let r11 = e10.getValue(t11, e10.latestValues[t11] ?? null), n11 = s10[t11];
      if (void 0 === n11 || c10 && (function({ protectedKeys: e11, needsAnimating: t12 }, i11) {
        let r12 = e11.hasOwnProperty(i11) && true !== t12[i11];
        return t12[i11] = false, r12;
      })(c10, t11)) continue;
      let o11 = { delay: i10, ...(0, iU.f)(a10 || {}, t11) }, u2 = r11.get();
      if (void 0 !== u2 && !r11.isAnimating && !Array.isArray(n11) && n11 === u2 && !o11.velocity) continue;
      let d2 = false;
      if (window.MotionHandoffAnimation) {
        let i11 = e10.props[iH];
        if (i11) {
          let e11 = window.MotionHandoffAnimation(i11, t11, tI.y);
          null !== e11 && (o11.startTime = e11, d2 = true);
        }
      }
      iK(e10, t11), r11.start(i3(t11, r11, n11, e10.shouldReduceMotion && iW.f.has(t11) ? { type: false } : o11, e10, d2));
      let h2 = r11.animation;
      h2 && l10.push(h2);
    }
    return o10 && Promise.all(l10).then(() => {
      tI.y.update(() => {
        o10 && (function(e11, t11) {
          let { transitionEnd: i11 = {}, transition: r11 = {}, ...n11 } = iG(e11, t11) || {};
          for (let t12 in n11 = { ...n11, ...i11 }) {
            var a11;
            let i12 = iZ(a11 = n11[t12]) ? a11[a11.length - 1] || 0 : a11;
            e11.hasValue(t12) ? e11.getValue(t12).set(i12) : e11.addValue(t12, (0, t$.o)(i12));
          }
        })(e10, o10);
      });
    }), l10;
  }
  function i4(e10, t10, i10, r10 = 0, n10 = 1) {
    let a10 = Array.from(e10).sort((e11, t11) => e11.sortNodePosition(t11)).indexOf(t10), o10 = e10.size, s10 = (o10 - 1) * r10;
    return "function" == typeof i10 ? i10(a10, o10) : 1 === n10 ? a10 * r10 : s10 - a10 * r10;
  }
  function i8(e10, t10, i10 = {}) {
    let r10 = iG(e10, t10, "exit" === i10.type ? e10.presenceContext?.custom : void 0), { transition: n10 = e10.getDefaultTransition() || {} } = r10 || {};
    i10.transitionOverride && (n10 = i10.transitionOverride);
    let a10 = r10 ? () => Promise.all(i5(e10, r10, i10)) : () => Promise.resolve(), o10 = e10.variantChildren && e10.variantChildren.size ? (r11 = 0) => {
      let { delayChildren: a11 = 0, staggerChildren: o11, staggerDirection: s11 } = n10;
      return (function(e11, t11, i11 = 0, r12 = 0, n11 = 0, a12 = 1, o12) {
        let s12 = [];
        for (let l10 of e11.variantChildren) l10.notify("AnimationStart", t11), s12.push(i8(l10, t11, { ...o12, delay: i11 + ("function" == typeof r12 ? 0 : r12) + i4(e11.variantChildren, l10, r12, n11, a12) }).then(() => l10.notify("AnimationComplete", t11)));
        return Promise.all(s12);
      })(e10, t10, r11, a11, o11, s11, i10);
    } : () => Promise.resolve(), { when: s10 } = n10;
    if (!s10) return Promise.all([a10(), o10(i10.delay)]);
    {
      let [e11, t11] = "beforeChildren" === s10 ? [a10, o10] : [o10, a10];
      return e11().then(() => t11());
    }
  }
  function i9(e10, t10) {
    if (!Array.isArray(t10)) return false;
    let i10 = t10.length;
    if (i10 !== e10.length) return false;
    for (let r10 = 0; r10 < i10; r10++) if (t10[r10] !== e10[r10]) return false;
    return true;
  }
  let i6 = t3.length, i7 = [...t2].reverse(), re = t2.length;
  function rt(e10 = false) {
    return { isActive: e10, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
  }
  function ri() {
    return { animate: rt(true), whileInView: rt(), whileHover: rt(), whileTap: rt(), whileDrag: rt(), whileFocus: rt(), exit: rt() };
  }
  class rr {
    constructor(e10) {
      this.isMounted = false, this.node = e10;
    }
    update() {
    }
  }
  let rn = 0;
  var ra = e.i(344063), ro = e.i(820932), rs = e.i(388905);
  function rl(e10, t10, i10, r10 = { passive: true }) {
    return e10.addEventListener(t10, i10, r10), () => e10.removeEventListener(t10, i10);
  }
  var rc = e.i(789784);
  function ru(e10) {
    return { point: { x: e10.pageX, y: e10.pageY } };
  }
  function rd(e10, t10, i10, r10) {
    return rl(e10, t10, (e11) => (0, rc.f)(e11) && i10(e11, ru(e11)), r10);
  }
  function rh(e10) {
    return e10.max - e10.min;
  }
  function rp(e10, t10, i10, r10 = 0.5) {
    e10.origin = r10, e10.originPoint = (0, tb.f)(t10.min, t10.max, e10.origin), e10.scale = rh(i10) / rh(t10), e10.translate = (0, tb.f)(i10.min, i10.max, e10.origin) - e10.originPoint, (e10.scale >= 0.9999 && e10.scale <= 1.0001 || isNaN(e10.scale)) && (e10.scale = 1), (e10.translate >= -0.01 && e10.translate <= 0.01 || isNaN(e10.translate)) && (e10.translate = 0);
  }
  function rf(e10, t10, i10, r10) {
    rp(e10.x, t10.x, i10.x, r10 ? r10.originX : void 0), rp(e10.y, t10.y, i10.y, r10 ? r10.originY : void 0);
  }
  function rg(e10, t10, i10) {
    e10.min = i10.min + t10.min, e10.max = e10.min + rh(t10);
  }
  function rm(e10, t10, i10) {
    e10.min = t10.min - i10.min, e10.max = e10.min + rh(t10);
  }
  function rx(e10, t10, i10) {
    rm(e10.x, t10.x, i10.x), rm(e10.y, t10.y, i10.y);
  }
  function rC(e10) {
    return [e10("x"), e10("y")];
  }
  let rv = ({ current: e10 }) => e10 ? e10.ownerDocument.defaultView : null;
  var rb = e.i(804681);
  let ry = (e10, t10) => Math.abs(e10 - t10);
  class rj {
    constructor(e10, t10, { transformPagePoint: i10, contextWindow: r10 = window, dragSnapToOrigin: n10 = false, distanceThreshold: a10 = 3 } = {}) {
      if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
        var e11, t11;
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        let i11 = rP(this.lastMoveEventInfo, this.history), r11 = null !== this.startEvent, n11 = (e11 = i11.offset, t11 = { x: 0, y: 0 }, Math.sqrt(ry(e11.x, t11.x) ** 2 + ry(e11.y, t11.y) ** 2) >= this.distanceThreshold);
        if (!r11 && !n11) return;
        let { point: a11 } = i11, { timestamp: o11 } = tI.I;
        this.history.push({ ...a11, timestamp: o11 });
        let { onStart: s11, onMove: l11 } = this.handlers;
        r11 || (s11 && s11(this.lastMoveEvent, i11), this.startEvent = this.lastMoveEvent), l11 && l11(this.lastMoveEvent, i11);
      }, this.handlePointerMove = (e11, t11) => {
        this.lastMoveEvent = e11, this.lastMoveEventInfo = rS(t11, this.transformPagePoint), tI.y.update(this.updatePoint, true);
      }, this.handlePointerUp = (e11, t11) => {
        this.end();
        let { onEnd: i11, onSessionEnd: r11, resumeAnimation: n11 } = this.handlers;
        if (this.dragSnapToOrigin && n11 && n11(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        let a11 = rP("pointercancel" === e11.type ? this.lastMoveEventInfo : rS(t11, this.transformPagePoint), this.history);
        this.startEvent && i11 && i11(e11, a11), r11 && r11(e11, a11);
      }, !(0, rc.f)(e10)) return;
      this.dragSnapToOrigin = n10, this.handlers = t10, this.transformPagePoint = i10, this.distanceThreshold = a10, this.contextWindow = r10 || window;
      let o10 = rS(ru(e10), this.transformPagePoint), { point: s10 } = o10, { timestamp: l10 } = tI.I;
      this.history = [{ ...s10, timestamp: l10 }];
      let { onSessionStart: c10 } = t10;
      c10 && c10(e10, rP(o10, this.history)), this.removeListeners = (0, rb.f)(rd(this.contextWindow, "pointermove", this.handlePointerMove), rd(this.contextWindow, "pointerup", this.handlePointerUp), rd(this.contextWindow, "pointercancel", this.handlePointerUp));
    }
    updateHandlers(e10) {
      this.handlers = e10;
    }
    end() {
      this.removeListeners && this.removeListeners(), (0, tI.Y)(this.updatePoint);
    }
  }
  function rS(e10, t10) {
    return t10 ? { point: t10(e10.point) } : e10;
  }
  function rw(e10, t10) {
    return { x: e10.x - t10.x, y: e10.y - t10.y };
  }
  function rP({ point: e10 }, t10) {
    return { point: e10, delta: rw(e10, rV(t10)), offset: rw(e10, t10[0]), velocity: (function(e11) {
      if (e11.length < 2) return { x: 0, y: 0 };
      let t11 = e11.length - 1, i10 = null, r10 = rV(e11);
      for (; t11 >= 0 && (i10 = e11[t11], !(r10.timestamp - i10.timestamp > (0, iJ.Z)(0.1))); ) t11--;
      if (!i10) return { x: 0, y: 0 };
      let n10 = (0, iJ.q)(r10.timestamp - i10.timestamp);
      if (0 === n10) return { x: 0, y: 0 };
      let a10 = { x: (r10.x - i10.x) / n10, y: (r10.y - i10.y) / n10 };
      return 1 / 0 === a10.x && (a10.x = 0), 1 / 0 === a10.y && (a10.y = 0), a10;
    })(t10) };
  }
  function rV(e10) {
    return e10[e10.length - 1];
  }
  var rT = e.i(661064), rA = e.i(371955);
  function rO(e10, t10, i10) {
    return { min: void 0 !== t10 ? e10.min + t10 : void 0, max: void 0 !== i10 ? e10.max + i10 - (e10.max - e10.min) : void 0 };
  }
  function rk(e10, t10) {
    let i10 = t10.min - e10.min, r10 = t10.max - e10.max;
    return t10.max - t10.min < e10.max - e10.min && ([i10, r10] = [r10, i10]), { min: i10, max: r10 };
  }
  function rL(e10, t10, i10) {
    return { min: rM(e10, t10), max: rM(e10, i10) };
  }
  function rM(e10, t10) {
    return "number" == typeof e10 ? e10 : e10[t10] || 0;
  }
  let rD = /* @__PURE__ */ new WeakMap();
  class rR {
    constructor(e10) {
      this.openDragLock = null, this.isDragging = false, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = false, this.hasMutatedConstraints = false, this.elastic = tq(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e10;
    }
    start(e10, { snapToCursor: t10 = false, distanceThreshold: i10 } = {}) {
      let { presenceContext: r10 } = this.visualElement;
      if (r10 && false === r10.isPresent) return;
      let n10 = (e11) => {
        let { dragSnapToOrigin: i11 } = this.getProps();
        i11 ? this.pauseAnimation() : this.stopAnimation(), t10 && this.snapToCursor(ru(e11).point);
      }, a10 = (e11, t11) => {
        let { drag: i11, dragPropagation: r11, onDragStart: n11 } = this.getProps();
        if (i11 && !r11 && (this.openDragLock && this.openDragLock(), this.openDragLock = (0, ro.f)(i11), !this.openDragLock)) return;
        this.latestPointerEvent = e11, this.latestPanInfo = t11, this.isDragging = true, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = true, this.visualElement.projection.target = void 0), rC((e12) => {
          let t12 = this.getAxisMotionValue(e12).get() || 0;
          if (ig.U.test(t12)) {
            let { projection: i12 } = this.visualElement;
            if (i12 && i12.layout) {
              let r12 = i12.layout.layoutBox[e12];
              r12 && (t12 = rh(r12) * (parseFloat(t12) / 100));
            }
          }
          this.originPoint[e12] = t12;
        }), n11 && tI.y.postRender(() => n11(e11, t11)), iK(this.visualElement, "transform");
        let { animationState: a11 } = this.visualElement;
        a11 && a11.setActive("whileDrag", true);
      }, o10 = (e11, t11) => {
        this.latestPointerEvent = e11, this.latestPanInfo = t11;
        let { dragPropagation: i11, dragDirectionLock: r11, onDirectionLock: n11, onDrag: a11 } = this.getProps();
        if (!i11 && !this.openDragLock) return;
        let { offset: o11 } = t11;
        if (r11 && null === this.currentDirection) {
          this.currentDirection = (function(e12, t12 = 10) {
            let i12 = null;
            return Math.abs(e12.y) > t12 ? i12 = "y" : Math.abs(e12.x) > t12 && (i12 = "x"), i12;
          })(o11), null !== this.currentDirection && n11 && n11(this.currentDirection);
          return;
        }
        this.updateAxis("x", t11.point, o11), this.updateAxis("y", t11.point, o11), this.visualElement.render(), a11 && a11(e11, t11);
      }, s10 = (e11, t11) => {
        this.latestPointerEvent = e11, this.latestPanInfo = t11, this.stop(e11, t11), this.latestPointerEvent = null, this.latestPanInfo = null;
      }, l10 = () => rC((e11) => "paused" === this.getAnimationState(e11) && this.getAxisMotionValue(e11).animation?.play()), { dragSnapToOrigin: c10 } = this.getProps();
      this.panSession = new rj(e10, { onSessionStart: n10, onStart: a10, onMove: o10, onSessionEnd: s10, resumeAnimation: l10 }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: c10, distanceThreshold: i10, contextWindow: rv(this.visualElement) });
    }
    stop(e10, t10) {
      let i10 = e10 || this.latestPointerEvent, r10 = t10 || this.latestPanInfo, n10 = this.isDragging;
      if (this.cancel(), !n10 || !r10 || !i10) return;
      let { velocity: a10 } = r10;
      this.startAnimation(a10);
      let { onDragEnd: o10 } = this.getProps();
      o10 && tI.y.postRender(() => o10(i10, r10));
    }
    cancel() {
      this.isDragging = false;
      let { projection: e10, animationState: t10 } = this.visualElement;
      e10 && (e10.isAnimationBlocked = false), this.panSession && this.panSession.end(), this.panSession = void 0;
      let { dragPropagation: i10 } = this.getProps();
      !i10 && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t10 && t10.setActive("whileDrag", false);
    }
    updateAxis(e10, t10, i10) {
      let { drag: r10 } = this.getProps();
      if (!i10 || !rB(e10, r10, this.currentDirection)) return;
      let n10 = this.getAxisMotionValue(e10), a10 = this.originPoint[e10] + i10[e10];
      this.constraints && this.constraints[e10] && (a10 = (function(e11, { min: t11, max: i11 }, r11) {
        return void 0 !== t11 && e11 < t11 ? e11 = r11 ? (0, tb.f)(t11, e11, r11.min) : Math.max(e11, t11) : void 0 !== i11 && e11 > i11 && (e11 = r11 ? (0, tb.f)(i11, e11, r11.max) : Math.min(e11, i11)), e11;
      })(a10, this.constraints[e10], this.elastic[e10])), n10.set(a10);
    }
    resolveConstraints() {
      let { dragConstraints: e10, dragElastic: t10 } = this.getProps(), i10 = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : this.visualElement.projection?.layout, r10 = this.constraints;
      e10 && iE(e10) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e10 && i10 ? this.constraints = (function(e11, { top: t11, left: i11, bottom: r11, right: n10 }) {
        return { x: rO(e11.x, i11, n10), y: rO(e11.y, t11, r11) };
      })(i10.layoutBox, e10) : this.constraints = false, this.elastic = (function(e11 = 0.35) {
        return false === e11 ? e11 = 0 : true === e11 && (e11 = 0.35), { x: rL(e11, "left", "right"), y: rL(e11, "top", "bottom") };
      })(t10), r10 !== this.constraints && i10 && this.constraints && !this.hasMutatedConstraints && rC((e11) => {
        var t11, r11;
        let n10;
        false !== this.constraints && this.getAxisMotionValue(e11) && (this.constraints[e11] = (t11 = i10.layoutBox[e11], r11 = this.constraints[e11], n10 = {}, void 0 !== r11.min && (n10.min = r11.min - t11.min), void 0 !== r11.max && (n10.max = r11.max - t11.min), n10));
      });
    }
    resolveRefConstraints() {
      var e10;
      let { dragConstraints: t10, onMeasureDragConstraints: i10 } = this.getProps();
      if (!t10 || !iE(t10)) return false;
      let r10 = t10.current;
      (0, rs.k)(null !== r10, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
      let { projection: n10 } = this.visualElement;
      if (!n10 || !n10.layout) return false;
      let a10 = (function(e11, t11, i11) {
        let r11 = tL(e11, i11), { scroll: n11 } = t11;
        return n11 && (tA(r11.x, n11.offset.x), tA(r11.y, n11.offset.y)), r11;
      })(r10, n10.root, this.visualElement.getTransformPagePoint()), o10 = (e10 = n10.layout.layoutBox, { x: rk(e10.x, a10.x), y: rk(e10.y, a10.y) });
      if (i10) {
        let e11 = i10((function({ x: e12, y: t11 }) {
          return { top: t11.min, right: e12.max, bottom: t11.max, left: e12.min };
        })(o10));
        this.hasMutatedConstraints = !!e11, e11 && (o10 = tv(e11));
      }
      return o10;
    }
    startAnimation(e10) {
      let { drag: t10, dragMomentum: i10, dragElastic: r10, dragTransition: n10, dragSnapToOrigin: a10, onDragTransitionEnd: o10 } = this.getProps(), s10 = this.constraints || {};
      return Promise.all(rC((o11) => {
        if (!rB(o11, t10, this.currentDirection)) return;
        let l10 = s10 && s10[o11] || {};
        a10 && (l10 = { min: 0, max: 0 });
        let c10 = { type: "inertia", velocity: i10 ? e10[o11] : 0, bounceStiffness: r10 ? 200 : 1e6, bounceDamping: r10 ? 40 : 1e7, timeConstant: 750, restDelta: 1, restSpeed: 10, ...n10, ...l10 };
        return this.startAxisValueAnimation(o11, c10);
      })).then(o10);
    }
    startAxisValueAnimation(e10, t10) {
      let i10 = this.getAxisMotionValue(e10);
      return iK(this.visualElement, e10), i10.start(i3(e10, i10, 0, t10, this.visualElement, false));
    }
    stopAnimation() {
      rC((e10) => this.getAxisMotionValue(e10).stop());
    }
    pauseAnimation() {
      rC((e10) => this.getAxisMotionValue(e10).animation?.pause());
    }
    getAnimationState(e10) {
      return this.getAxisMotionValue(e10).animation?.state;
    }
    getAxisMotionValue(e10) {
      let t10 = `_drag${e10.toUpperCase()}`, i10 = this.visualElement.getProps();
      return i10[t10] || this.visualElement.getValue(e10, (i10.initial ? i10.initial[e10] : void 0) || 0);
    }
    snapToCursor(e10) {
      rC((t10) => {
        let { drag: i10 } = this.getProps();
        if (!rB(t10, i10, this.currentDirection)) return;
        let { projection: r10 } = this.visualElement, n10 = this.getAxisMotionValue(t10);
        if (r10 && r10.layout) {
          let { min: i11, max: a10 } = r10.layout.layoutBox[t10];
          n10.set(e10[t10] - (0, tb.f)(i11, a10, 0.5));
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: e10, dragConstraints: t10 } = this.getProps(), { projection: i10 } = this.visualElement;
      if (!iE(t10) || !i10 || !this.constraints) return;
      this.stopAnimation();
      let r10 = { x: 0, y: 0 };
      rC((e11) => {
        let t11 = this.getAxisMotionValue(e11);
        if (t11 && false !== this.constraints) {
          var i11, n11;
          let a10, o10, s10, l10 = t11.get();
          r10[e11] = (i11 = { min: l10, max: l10 }, n11 = this.constraints[e11], a10 = 0.5, o10 = rh(i11), (s10 = rh(n11)) > o10 ? a10 = (0, rT.f)(n11.min, n11.max - o10, i11.min) : o10 > s10 && (a10 = (0, rT.f)(i11.min, i11.max - s10, n11.min)), (0, rA.f)(0, 1, a10));
        }
      });
      let { transformTemplate: n10 } = this.visualElement.getProps();
      this.visualElement.current.style.transform = n10 ? n10({}, "") : "none", i10.root && i10.root.updateScroll(), i10.updateLayout(), this.resolveConstraints(), rC((t11) => {
        if (!rB(t11, e10, null)) return;
        let i11 = this.getAxisMotionValue(t11), { min: n11, max: a10 } = this.constraints[t11];
        i11.set((0, tb.f)(n11, a10, r10[t11]));
      });
    }
    addListeners() {
      if (!this.visualElement.current) return;
      rD.set(this.visualElement, this);
      let e10 = rd(this.visualElement.current, "pointerdown", (e11) => {
        let { drag: t11, dragListener: i11 = true } = this.getProps();
        t11 && i11 && this.start(e11);
      }), t10 = () => {
        let { dragConstraints: e11 } = this.getProps();
        iE(e11) && e11.current && (this.constraints = this.resolveRefConstraints());
      }, { projection: i10 } = this.visualElement, r10 = i10.addEventListener("measure", t10);
      i10 && !i10.layout && (i10.root && i10.root.updateScroll(), i10.updateLayout()), tI.y.read(t10);
      let n10 = rl(window, "resize", () => this.scalePositionWithinConstraints()), a10 = i10.addEventListener("didUpdate", ({ delta: e11, hasLayoutChanged: t11 }) => {
        this.isDragging && t11 && (rC((t12) => {
          let i11 = this.getAxisMotionValue(t12);
          i11 && (this.originPoint[t12] += e11[t12].translate, i11.set(i11.get() + e11[t12].translate));
        }), this.visualElement.render());
      });
      return () => {
        n10(), e10(), r10(), a10 && a10();
      };
    }
    getProps() {
      let e10 = this.visualElement.getProps(), { drag: t10 = false, dragDirectionLock: i10 = false, dragPropagation: r10 = false, dragConstraints: n10 = false, dragElastic: a10 = 0.35, dragMomentum: o10 = true } = e10;
      return { ...e10, drag: t10, dragDirectionLock: i10, dragPropagation: r10, dragConstraints: n10, dragElastic: a10, dragMomentum: o10 };
    }
  }
  function rB(e10, t10, i10) {
    return (true === t10 || t10 === e10) && (null === i10 || i10 === e10);
  }
  let rI = (e10) => (t10, i10) => {
    e10 && tI.y.postRender(() => e10(t10, i10));
  };
  var r$ = c;
  function rE(e10 = true) {
    let t10 = (0, c.useContext)(iM);
    if (null === t10) return [true, null];
    let { isPresent: i10, onExitComplete: r10, register: n10 } = t10, a10 = (0, c.useId)();
    (0, c.useEffect)(() => {
      if (e10) return n10(a10);
    }, [e10]);
    let o10 = (0, c.useCallback)(() => e10 && r10 && r10(a10), [a10, r10, e10]);
    return !i10 && r10 ? [false, o10] : [true];
  }
  let rH = { hasAnimatedSinceResize: true, hasEverUpdated: false };
  function rF(e10, t10) {
    return t10.max === t10.min ? 0 : e10 / (t10.max - t10.min) * 100;
  }
  let rz = { correct: (e10, t10) => {
    if (!t10.target) return e10;
    if ("string" == typeof e10) if (!ig.L.test(e10)) return e10;
    else e10 = parseFloat(e10);
    let i10 = rF(e10, t10.target.x), r10 = rF(e10, t10.target.y);
    return `${i10}% ${r10}%`;
  } }, r_ = false;
  class rG extends r$.Component {
    componentDidMount() {
      let { visualElement: e10, layoutGroup: t10, switchLayoutGroup: i10, layoutId: r10 } = this.props, { projection: n10 } = e10;
      for (let e11 in rW) il[e11] = rW[e11], (0, tC.A)(e11) && (il[e11].isCSSVariable = true);
      n10 && (t10.group && t10.group.add(n10), i10 && i10.register && r10 && i10.register(n10), r_ && n10.root.didUpdate(), n10.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }), n10.setOptions({ ...n10.options, onExitComplete: () => this.safeToRemove() })), rH.hasEverUpdated = true;
    }
    getSnapshotBeforeUpdate(e10) {
      let { layoutDependency: t10, visualElement: i10, drag: r10, isPresent: n10 } = this.props, { projection: a10 } = i10;
      return a10 && (a10.isPresent = n10, r_ = true, r10 || e10.layoutDependency !== t10 || void 0 === t10 || e10.isPresent !== n10 ? a10.willUpdate() : this.safeToRemove(), e10.isPresent !== n10 && (n10 ? a10.promote() : a10.relegate() || tI.y.postRender(() => {
        let e11 = a10.getStack();
        e11 && e11.members.length || this.safeToRemove();
      }))), null;
    }
    componentDidUpdate() {
      let { projection: e10 } = this.props.visualElement;
      e10 && (e10.root.didUpdate(), tz.f.postRender(() => {
        !e10.currentAnimation && e10.isLead() && this.safeToRemove();
      }));
    }
    componentWillUnmount() {
      let { visualElement: e10, layoutGroup: t10, switchLayoutGroup: i10 } = this.props, { projection: r10 } = e10;
      r_ = true, r10 && (r10.scheduleCheckAfterUnmount(), t10 && t10.group && t10.group.remove(r10), i10 && i10.deregister && i10.deregister(r10));
    }
    safeToRemove() {
      let { safeToRemove: e10 } = this.props;
      e10 && e10();
    }
    render() {
      return null;
    }
  }
  function rU(e10) {
    let [t10, i10] = rE(), r10 = (0, r$.useContext)(iP);
    return (0, s.jsx)(rG, { ...e10, layoutGroup: r10, switchLayoutGroup: (0, r$.useContext)(iF), isPresent: t10, safeToRemove: i10 });
  }
  let rW = { borderRadius: { ...rz, applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] }, borderTopLeftRadius: rz, borderTopRightRadius: rz, borderBottomLeftRadius: rz, borderBottomRightRadius: rz, boxShadow: { correct: (e10, { treeScale: t10, projectionDelta: i10 }) => {
    let r10 = tH.u.parse(e10);
    if (r10.length > 5) return e10;
    let n10 = tH.u.createTransformer(e10), a10 = +("number" != typeof r10[0]), o10 = i10.x.scale * t10.x, s10 = i10.y.scale * t10.y;
    r10[0 + a10] /= o10, r10[1 + a10] /= s10;
    let l10 = (0, tb.f)(o10, s10, 0.5);
    return "number" == typeof r10[2 + a10] && (r10[2 + a10] /= l10), "number" == typeof r10[3 + a10] && (r10[3 + a10] /= l10), n10(r10);
  } } };
  var rZ = e.i(542827), rN = e.i(720972), rK = e.i(570856), rY = e.i(632486), rq = e.i(193709);
  let rX = (e10, t10) => e10.depth - t10.depth;
  class rJ {
    constructor() {
      this.children = [], this.isDirty = false;
    }
    add(e10) {
      (0, rq.I)(this.children, e10), this.isDirty = true;
    }
    remove(e10) {
      (0, rq.i)(this.children, e10), this.isDirty = true;
    }
    forEach(e10) {
      this.isDirty && this.children.sort(rX), this.isDirty = false, this.children.forEach(e10);
    }
  }
  var rQ = e.i(855023);
  let r0 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], r1 = r0.length, r2 = (e10) => "string" == typeof e10 ? parseFloat(e10) : e10, r3 = (e10) => "number" == typeof e10 || ig.L.test(e10);
  function r5(e10, t10) {
    return void 0 !== e10[t10] ? e10[t10] : e10.borderRadius;
  }
  let r4 = r9(0, 0.5, rQ.o), r8 = r9(0.5, 0.95, ra.f);
  function r9(e10, t10, i10) {
    return (r10) => r10 < e10 ? 0 : r10 > t10 ? 1 : i10((0, rT.f)(e10, t10, r10));
  }
  function r6(e10, t10) {
    e10.min = t10.min, e10.max = t10.max;
  }
  function r7(e10, t10) {
    r6(e10.x, t10.x), r6(e10.y, t10.y);
  }
  function ne(e10, t10) {
    e10.translate = t10.translate, e10.scale = t10.scale, e10.originPoint = t10.originPoint, e10.origin = t10.origin;
  }
  function nt(e10, t10, i10, r10, n10) {
    return e10 -= t10, e10 = r10 + 1 / i10 * (e10 - r10), void 0 !== n10 && (e10 = r10 + 1 / n10 * (e10 - r10)), e10;
  }
  function ni(e10, t10, [i10, r10, n10], a10, o10) {
    !(function(e11, t11 = 0, i11 = 1, r11 = 0.5, n11, a11 = e11, o11 = e11) {
      if (ig.U.test(t11) && (t11 = parseFloat(t11), t11 = (0, tb.f)(o11.min, o11.max, t11 / 100) - o11.min), "number" != typeof t11) return;
      let s10 = (0, tb.f)(a11.min, a11.max, r11);
      e11 === a11 && (s10 -= t11), e11.min = nt(e11.min, t11, i11, s10, n11), e11.max = nt(e11.max, t11, i11, s10, n11);
    })(e10, t10[i10], t10[r10], t10[n10], t10.scale, a10, o10);
  }
  let nr = ["x", "scaleX", "originX"], nn = ["y", "scaleY", "originY"];
  function na(e10, t10, i10, r10) {
    ni(e10.x, t10, nr, i10 ? i10.x : void 0, r10 ? r10.x : void 0), ni(e10.y, t10, nn, i10 ? i10.y : void 0, r10 ? r10.y : void 0);
  }
  function no(e10) {
    return 0 === e10.translate && 1 === e10.scale;
  }
  function ns(e10) {
    return no(e10.x) && no(e10.y);
  }
  function nl(e10, t10) {
    return e10.min === t10.min && e10.max === t10.max;
  }
  function nc(e10, t10) {
    return Math.round(e10.min) === Math.round(t10.min) && Math.round(e10.max) === Math.round(t10.max);
  }
  function nu(e10, t10) {
    return nc(e10.x, t10.x) && nc(e10.y, t10.y);
  }
  function nd(e10) {
    return rh(e10.x) / rh(e10.y);
  }
  function nh(e10, t10) {
    return e10.translate === t10.translate && e10.scale === t10.scale && e10.originPoint === t10.originPoint;
  }
  class np {
    constructor() {
      this.members = [];
    }
    add(e10) {
      (0, rq.I)(this.members, e10), e10.scheduleRender();
    }
    remove(e10) {
      if ((0, rq.i)(this.members, e10), e10 === this.prevLead && (this.prevLead = void 0), e10 === this.lead) {
        let e11 = this.members[this.members.length - 1];
        e11 && this.promote(e11);
      }
    }
    relegate(e10) {
      let t10, i10 = this.members.findIndex((t11) => e10 === t11);
      if (0 === i10) return false;
      for (let e11 = i10; e11 >= 0; e11--) {
        let i11 = this.members[e11];
        if (false !== i11.isPresent) {
          t10 = i11;
          break;
        }
      }
      return !!t10 && (this.promote(t10), true);
    }
    promote(e10, t10) {
      let i10 = this.lead;
      if (e10 !== i10 && (this.prevLead = i10, this.lead = e10, e10.show(), i10)) {
        i10.instance && i10.scheduleRender(), e10.scheduleRender(), e10.resumeFrom = i10, t10 && (e10.resumeFrom.preserveOpacity = true), i10.snapshot && (e10.snapshot = i10.snapshot, e10.snapshot.latestValues = i10.animationValues || i10.latestValues), e10.root && e10.root.isUpdating && (e10.isLayoutDirty = true);
        let { crossfade: r10 } = e10.options;
        false === r10 && i10.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((e10) => {
        let { options: t10, resumingFrom: i10 } = e10;
        t10.onExitComplete && t10.onExitComplete(), i10 && i10.options.onExitComplete && i10.options.onExitComplete();
      });
    }
    scheduleRender() {
      this.members.forEach((e10) => {
        e10.instance && e10.scheduleRender(false);
      });
    }
    removeLeadSnapshot() {
      this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
    }
  }
  let nf = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 }, ng = ["", "X", "Y", "Z"], nm = 0;
  function nx(e10, t10, i10, r10) {
    let { latestValues: n10 } = t10;
    n10[e10] && (i10[e10] = n10[e10], t10.setStaticValue(e10, 0), r10 && (r10[e10] = 0));
  }
  function nC({ attachResizeListener: e10, defaultParent: t10, measureScroll: i10, checkIsScrollRoot: r10, resetTransform: n10 }) {
    return class {
      constructor(e11 = {}, i11 = t10?.()) {
        this.id = nm++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = false, this.isAnimationBlocked = false, this.isLayoutDirty = false, this.isProjectionDirty = false, this.isSharedProjectionDirty = false, this.isTransformDirty = false, this.updateManuallyBlocked = false, this.updateBlockedByResize = false, this.isUpdating = false, this.isSVG = false, this.needsReset = false, this.shouldResetTransform = false, this.hasCheckedOptimisedAppear = false, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = false, this.updateScheduled = false, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = false, this.checkUpdateFailed = () => {
          this.isUpdating && (this.isUpdating = false, this.clearAllSnapshots());
        }, this.updateProjection = () => {
          this.projectionUpdateScheduled = false, rZ.f.value && (nf.nodes = nf.calculatedTargetDeltas = nf.calculatedProjections = 0), this.nodes.forEach(ny), this.nodes.forEach(nA), this.nodes.forEach(nO), this.nodes.forEach(nj), rZ.f.addProjectionMetrics && rZ.f.addProjectionMetrics(nf);
        }, this.resolvedRelativeTargetAt = 0, this.hasProjected = false, this.isVisible = true, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = e11, this.root = i11 ? i11.root || i11 : this, this.path = i11 ? [...i11.path, i11] : [], this.parent = i11, this.depth = i11 ? i11.depth + 1 : 0;
        for (let e12 = 0; e12 < this.path.length; e12++) this.path[e12].shouldResetTransform = true;
        this.root === this && (this.nodes = new rJ());
      }
      addEventListener(e11, t11) {
        return this.eventHandlers.has(e11) || this.eventHandlers.set(e11, new tU.f()), this.eventHandlers.get(e11).add(t11);
      }
      notifyListeners(e11, ...t11) {
        let i11 = this.eventHandlers.get(e11);
        i11 && i11.notify(...t11);
      }
      hasListeners(e11) {
        return this.eventHandlers.has(e11);
      }
      mount(t11) {
        if (this.instance) return;
        this.isSVG = (0, rN.f)(t11) && !(0, rK.f)(t11), this.instance = t11;
        let { layoutId: i11, layout: r11, visualElement: n11 } = this.options;
        if (n11 && !n11.current && n11.mount(t11), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (r11 || i11) && (this.isLayoutDirty = true), e10) {
          let i12, r12 = 0, n12 = () => this.root.updateBlockedByResize = false;
          tI.y.read(() => {
            r12 = window.innerWidth;
          }), e10(t11, () => {
            let e11 = window.innerWidth;
            if (e11 !== r12) {
              let t12, a10;
              r12 = e11, this.root.updateBlockedByResize = true, i12 && i12(), t12 = tB.f.now(), a10 = ({ timestamp: e12 }) => {
                let i13 = e12 - t12;
                i13 >= 250 && ((0, tI.Y)(a10), n12());
              }, tI.y.setup(a10, true), i12 = () => (0, tI.Y)(a10), rH.hasAnimatedSinceResize && (rH.hasAnimatedSinceResize = false, this.nodes.forEach(nT));
            }
          });
        }
        i11 && this.root.registerSharedNode(i11, this), false !== this.options.animate && n11 && (i11 || r11) && this.addEventListener("didUpdate", ({ delta: e11, hasLayoutChanged: t12, hasRelativeLayoutChanged: i12, layout: r12 }) => {
          if (this.isTreeAnimationBlocked()) {
            this.target = void 0, this.relativeTarget = void 0;
            return;
          }
          let a10 = this.options.transition || n11.getDefaultTransition() || nB, { onLayoutAnimationStart: o10, onLayoutAnimationComplete: s10 } = n11.getProps(), l10 = !this.targetLayout || !nu(this.targetLayout, r12), c10 = !t12 && i12;
          if (this.options.layoutRoot || this.resumeFrom || c10 || t12 && (l10 || !this.currentAnimation)) {
            this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
            let t13 = { ...(0, iU.f)(a10, "layout"), onPlay: o10, onComplete: s10 };
            (n11.shouldReduceMotion || this.options.layoutRoot) && (t13.delay = 0, t13.type = false), this.startAnimation(t13), this.setAnimationOrigin(e11, c10);
          } else t12 || nT(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
          this.targetLayout = r12;
        });
      }
      unmount() {
        this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
        let e11 = this.getStack();
        e11 && e11.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), (0, tI.Y)(this.updateProjection);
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
        !this.isUpdateBlocked() && (this.isUpdating = true, this.nodes && this.nodes.forEach(nk), this.animationId++);
      }
      getTransformTemplate() {
        let { visualElement: e11 } = this.options;
        return e11 && e11.getProps().transformTemplate;
      }
      willUpdate(e11 = true) {
        if (this.root.hasTreeAnimated = true, this.root.isUpdateBlocked()) {
          this.options.onExitComplete && this.options.onExitComplete();
          return;
        }
        if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && (function e12(t12) {
          if (t12.hasCheckedOptimisedAppear = true, t12.root === t12) return;
          let { visualElement: i12 } = t12.options;
          if (!i12) return;
          let r12 = i12.props[iH];
          if (window.MotionHasOptimisedAnimation(r12, "transform")) {
            let { layout: e13, layoutId: i13 } = t12.options;
            window.MotionCancelOptimisedAnimation(r12, "transform", tI.y, !(e13 || i13));
          }
          let { parent: n11 } = t12;
          n11 && !n11.hasCheckedOptimisedAppear && e12(n11);
        })(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
        this.isLayoutDirty = true;
        for (let e12 = 0; e12 < this.path.length; e12++) {
          let t12 = this.path[e12];
          t12.shouldResetTransform = true, t12.updateScroll("snapshot"), t12.options.layoutRoot && t12.willUpdate(false);
        }
        let { layoutId: t11, layout: i11 } = this.options;
        if (void 0 === t11 && !i11) return;
        let r11 = this.getTransformTemplate();
        this.prevTransformTemplateValue = r11 ? r11(this.latestValues, "") : void 0, this.updateSnapshot(), e11 && this.notifyListeners("willUpdate");
      }
      update() {
        if (this.updateScheduled = false, this.isUpdateBlocked()) {
          this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(nw);
          return;
        }
        if (this.animationId <= this.animationCommitId) return void this.nodes.forEach(nP);
        this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = false, this.nodes.forEach(nV), this.nodes.forEach(nv), this.nodes.forEach(nb)) : this.nodes.forEach(nP), this.clearAllSnapshots();
        let e11 = tB.f.now();
        tI.I.delta = (0, rA.f)(0, 1e3 / 60, e11 - tI.I.timestamp), tI.I.timestamp = e11, tI.I.isProcessing = true, tI.q.update.process(tI.I), tI.q.preRender.process(tI.I), tI.q.render.process(tI.I), tI.I.isProcessing = false;
      }
      didUpdate() {
        this.updateScheduled || (this.updateScheduled = true, tz.f.read(this.scheduleUpdate));
      }
      clearAllSnapshots() {
        this.nodes.forEach(nS), this.sharedNodes.forEach(nL);
      }
      scheduleUpdateProjection() {
        this.projectionUpdateScheduled || (this.projectionUpdateScheduled = true, tI.y.preRender(this.updateProjection, false, true));
      }
      scheduleCheckAfterUnmount() {
        tI.y.postRender(() => {
          this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
        });
      }
      updateSnapshot() {
        !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || rh(this.snapshot.measuredBox.x) || rh(this.snapshot.measuredBox.y) || (this.snapshot = void 0));
      }
      updateLayout() {
        if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
        if (this.resumeFrom && !this.resumeFrom.instance) for (let e12 = 0; e12 < this.path.length; e12++) this.path[e12].updateScroll();
        let e11 = this.layout;
        this.layout = this.measure(false), this.layoutCorrected = tq(), this.isLayoutDirty = false, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
        let { visualElement: t11 } = this.options;
        t11 && t11.notify("LayoutMeasure", this.layout.layoutBox, e11 ? e11.layoutBox : void 0);
      }
      updateScroll(e11 = "measure") {
        let t11 = !!(this.options.layoutScroll && this.instance);
        if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e11 && (t11 = false), t11 && this.instance) {
          let t12 = r10(this.instance);
          this.scroll = { animationId: this.root.animationId, phase: e11, isRoot: t12, offset: i10(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : t12 };
        }
      }
      resetTransform() {
        if (!n10) return;
        let e11 = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, t11 = this.projectionDelta && !ns(this.projectionDelta), i11 = this.getTransformTemplate(), r11 = i11 ? i11(this.latestValues, "") : void 0, a10 = r11 !== this.prevTransformTemplateValue;
        e11 && this.instance && (t11 || tS(this.latestValues) || a10) && (n10(this.instance, r11), this.shouldResetTransform = false, this.scheduleRender());
      }
      measure(e11 = true) {
        var t11;
        let i11 = this.measurePageBox(), r11 = this.removeElementScroll(i11);
        return e11 && (r11 = this.removeTransform(r11)), nE((t11 = r11).x), nE(t11.y), { animationId: this.root.animationId, measuredBox: i11, layoutBox: r11, latestValues: {}, source: this.id };
      }
      measurePageBox() {
        let { visualElement: e11 } = this.options;
        if (!e11) return tq();
        let t11 = e11.measureViewportBox();
        if (!(this.scroll?.wasRoot || this.path.some(nF))) {
          let { scroll: e12 } = this.root;
          e12 && (tA(t11.x, e12.offset.x), tA(t11.y, e12.offset.y));
        }
        return t11;
      }
      removeElementScroll(e11) {
        let t11 = tq();
        if (r7(t11, e11), this.scroll?.wasRoot) return t11;
        for (let i11 = 0; i11 < this.path.length; i11++) {
          let r11 = this.path[i11], { scroll: n11, options: a10 } = r11;
          r11 !== this.root && n11 && a10.layoutScroll && (n11.wasRoot && r7(t11, e11), tA(t11.x, n11.offset.x), tA(t11.y, n11.offset.y));
        }
        return t11;
      }
      applyTransform(e11, t11 = false) {
        let i11 = tq();
        r7(i11, e11);
        for (let e12 = 0; e12 < this.path.length; e12++) {
          let r11 = this.path[e12];
          !t11 && r11.options.layoutScroll && r11.scroll && r11 !== r11.root && tk(i11, { x: -r11.scroll.offset.x, y: -r11.scroll.offset.y }), tS(r11.latestValues) && tk(i11, r11.latestValues);
        }
        return tS(this.latestValues) && tk(i11, this.latestValues), i11;
      }
      removeTransform(e11) {
        let t11 = tq();
        r7(t11, e11);
        for (let e12 = 0; e12 < this.path.length; e12++) {
          let i11 = this.path[e12];
          if (!i11.instance || !tS(i11.latestValues)) continue;
          tj(i11.latestValues) && i11.updateSnapshot();
          let r11 = tq();
          r7(r11, i11.measurePageBox()), na(t11, i11.latestValues, i11.snapshot ? i11.snapshot.layoutBox : void 0, r11);
        }
        return tS(this.latestValues) && na(t11, this.latestValues), t11;
      }
      setTargetDelta(e11) {
        this.targetDelta = e11, this.root.scheduleUpdateProjection(), this.isProjectionDirty = true;
      }
      setOptions(e11) {
        this.options = { ...this.options, ...e11, crossfade: void 0 === e11.crossfade || e11.crossfade };
      }
      clearMeasurements() {
        this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = false;
      }
      forceRelativeParentToResolveTarget() {
        this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== tI.I.timestamp && this.relativeParent.resolveTargetDelta(true);
      }
      resolveTargetDelta(e11 = false) {
        let t11 = this.getLead();
        this.isProjectionDirty || (this.isProjectionDirty = t11.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = t11.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = t11.isSharedProjectionDirty);
        let i11 = !!this.resumingFrom || this !== t11;
        if (!(e11 || i11 && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
        let { layout: r11, layoutId: n11 } = this.options;
        if (this.layout && (r11 || n11)) {
          if (this.resolvedRelativeTargetAt = tI.I.timestamp, !this.targetDelta && !this.relativeTarget) {
            let e12 = this.getClosestProjectingParent();
            e12 && e12.layout && 1 !== this.animationProgress ? (this.relativeParent = e12, this.forceRelativeParentToResolveTarget(), this.relativeTarget = tq(), this.relativeTargetOrigin = tq(), rx(this.relativeTargetOrigin, this.layout.layoutBox, e12.layout.layoutBox), r7(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
          }
          if (this.relativeTarget || this.targetDelta) {
            if (this.target || (this.target = tq(), this.targetWithTransforms = tq()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
              var a10, o10, s10;
              this.forceRelativeParentToResolveTarget(), a10 = this.target, o10 = this.relativeTarget, s10 = this.relativeParent.target, rg(a10.x, o10.x, s10.x), rg(a10.y, o10.y, s10.y);
            } else this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : r7(this.target, this.layout.layoutBox), tT(this.target, this.targetDelta)) : r7(this.target, this.layout.layoutBox);
            if (this.attemptToResolveRelativeTarget) {
              this.attemptToResolveRelativeTarget = false;
              let e12 = this.getClosestProjectingParent();
              e12 && !!e12.resumingFrom == !!this.resumingFrom && !e12.options.layoutScroll && e12.target && 1 !== this.animationProgress ? (this.relativeParent = e12, this.forceRelativeParentToResolveTarget(), this.relativeTarget = tq(), this.relativeTargetOrigin = tq(), rx(this.relativeTargetOrigin, this.target, e12.target), r7(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
            }
            rZ.f.value && nf.calculatedTargetDeltas++;
          }
        }
      }
      getClosestProjectingParent() {
        if (!(!this.parent || tj(this.parent.latestValues) || tw(this.parent.latestValues))) if (this.parent.isProjecting()) return this.parent;
        else return this.parent.getClosestProjectingParent();
      }
      isProjecting() {
        return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
      }
      calcProjection() {
        let e11 = this.getLead(), t11 = !!this.resumingFrom || this !== e11, i11 = true;
        if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (i11 = false), t11 && (this.isSharedProjectionDirty || this.isTransformDirty) && (i11 = false), this.resolvedRelativeTargetAt === tI.I.timestamp && (i11 = false), i11) return;
        let { layout: r11, layoutId: n11 } = this.options;
        if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r11 || n11)) return;
        r7(this.layoutCorrected, this.layout.layoutBox);
        let a10 = this.treeScale.x, o10 = this.treeScale.y;
        !(function(e12, t12, i12, r12 = false) {
          let n12, a11, o11 = i12.length;
          if (o11) {
            t12.x = t12.y = 1;
            for (let s11 = 0; s11 < o11; s11++) {
              a11 = (n12 = i12[s11]).projectionDelta;
              let { visualElement: o12 } = n12.options;
              (!o12 || !o12.props.style || "contents" !== o12.props.style.display) && (r12 && n12.options.layoutScroll && n12.scroll && n12 !== n12.root && tk(e12, { x: -n12.scroll.offset.x, y: -n12.scroll.offset.y }), a11 && (t12.x *= a11.x.scale, t12.y *= a11.y.scale, tT(e12, a11)), r12 && tS(n12.latestValues) && tk(e12, n12.latestValues));
            }
            t12.x < 1.0000000000001 && t12.x > 0.999999999999 && (t12.x = 1), t12.y < 1.0000000000001 && t12.y > 0.999999999999 && (t12.y = 1);
          }
        })(this.layoutCorrected, this.treeScale, this.path, t11), e11.layout && !e11.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (e11.target = e11.layout.layoutBox, e11.targetWithTransforms = tq());
        let { target: s10 } = e11;
        if (!s10) {
          this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
          return;
        }
        this.projectionDelta && this.prevProjectionDelta ? (ne(this.prevProjectionDelta.x, this.projectionDelta.x), ne(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), rf(this.projectionDelta, this.layoutCorrected, s10, this.latestValues), this.treeScale.x === a10 && this.treeScale.y === o10 && nh(this.projectionDelta.x, this.prevProjectionDelta.x) && nh(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = true, this.scheduleRender(), this.notifyListeners("projectionUpdate", s10)), rZ.f.value && nf.calculatedProjections++;
      }
      hide() {
        this.isVisible = false;
      }
      show() {
        this.isVisible = true;
      }
      scheduleRender(e11 = true) {
        if (this.options.visualElement?.scheduleRender(), e11) {
          let e12 = this.getStack();
          e12 && e12.scheduleRender();
        }
        this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
      }
      createProjectionDeltas() {
        this.prevProjectionDelta = tK(), this.projectionDelta = tK(), this.projectionDeltaWithTransform = tK();
      }
      setAnimationOrigin(e11, t11 = false) {
        let i11, r11 = this.snapshot, n11 = r11 ? r11.latestValues : {}, a10 = { ...this.latestValues }, o10 = tK();
        this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t11;
        let s10 = tq(), l10 = (r11 ? r11.source : void 0) !== (this.layout ? this.layout.source : void 0), c10 = this.getStack(), u2 = !c10 || c10.members.length <= 1, d2 = !!(l10 && !u2 && true === this.options.crossfade && !this.path.some(nR));
        this.animationProgress = 0, this.mixTargetDelta = (t12) => {
          let r12 = t12 / 1e3;
          if (nM(o10.x, e11.x, r12), nM(o10.y, e11.y, r12), this.setTargetDelta(o10), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
            var c11, h2, p2, f2, g2, m2;
            rx(s10, this.layout.layoutBox, this.relativeParent.layout.layoutBox), p2 = this.relativeTarget, f2 = this.relativeTargetOrigin, g2 = s10, m2 = r12, nD(p2.x, f2.x, g2.x, m2), nD(p2.y, f2.y, g2.y, m2), i11 && (c11 = this.relativeTarget, h2 = i11, nl(c11.x, h2.x) && nl(c11.y, h2.y)) && (this.isProjectionDirty = false), i11 || (i11 = tq()), r7(i11, this.relativeTarget);
          }
          l10 && (this.animationValues = a10, (function(e12, t13, i12, r13, n12, a11) {
            n12 ? (e12.opacity = (0, tb.f)(0, i12.opacity ?? 1, r4(r13)), e12.opacityExit = (0, tb.f)(t13.opacity ?? 1, 0, r8(r13))) : a11 && (e12.opacity = (0, tb.f)(t13.opacity ?? 1, i12.opacity ?? 1, r13));
            for (let n13 = 0; n13 < r1; n13++) {
              let a12 = `border${r0[n13]}Radius`, o11 = r5(t13, a12), s11 = r5(i12, a12);
              (void 0 !== o11 || void 0 !== s11) && (o11 || (o11 = 0), s11 || (s11 = 0), 0 === o11 || 0 === s11 || r3(o11) === r3(s11) ? (e12[a12] = Math.max((0, tb.f)(r2(o11), r2(s11), r13), 0), (ig.U.test(s11) || ig.U.test(o11)) && (e12[a12] += "%")) : e12[a12] = s11);
            }
            (t13.rotate || i12.rotate) && (e12.rotate = (0, tb.f)(t13.rotate || 0, i12.rotate || 0, r13));
          })(a10, n11, this.latestValues, r12, d2, u2)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = r12;
        }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot);
      }
      startAnimation(e11) {
        this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && ((0, tI.Y)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = tI.y.update(() => {
          var t11, i11, r11;
          let n11;
          rH.hasAnimatedSinceResize = true, rY.f.layout++, this.motionValue || (this.motionValue = (0, t$.o)(0)), this.currentAnimation = (t11 = this.motionValue, i11 = [0, 1e3], r11 = { ...e11, velocity: 0, isSync: true, onUpdate: (t12) => {
            this.mixTargetDelta(t12), e11.onUpdate && e11.onUpdate(t12);
          }, onStop: () => {
            rY.f.layout--;
          }, onComplete: () => {
            rY.f.layout--, e11.onComplete && e11.onComplete(), this.completeAnimation();
          } }, (n11 = (0, tD.f)(t11) ? t11 : (0, t$.o)(t11)).start(i3("", n11, i11, r11)), n11.animation), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
        });
      }
      completeAnimation() {
        this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
        let e11 = this.getStack();
        e11 && e11.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
      }
      finishAnimation() {
        this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation();
      }
      applyTransformsToTarget() {
        let e11 = this.getLead(), { targetWithTransforms: t11, target: i11, layout: r11, latestValues: n11 } = e11;
        if (t11 && i11 && r11) {
          if (this !== e11 && this.layout && r11 && nH(this.options.animationType, this.layout.layoutBox, r11.layoutBox)) {
            i11 = this.target || tq();
            let t12 = rh(this.layout.layoutBox.x);
            i11.x.min = e11.target.x.min, i11.x.max = i11.x.min + t12;
            let r12 = rh(this.layout.layoutBox.y);
            i11.y.min = e11.target.y.min, i11.y.max = i11.y.min + r12;
          }
          r7(t11, i11), tk(t11, n11), rf(this.projectionDeltaWithTransform, this.layoutCorrected, t11, n11);
        }
      }
      registerSharedNode(e11, t11) {
        this.sharedNodes.has(e11) || this.sharedNodes.set(e11, new np()), this.sharedNodes.get(e11).add(t11);
        let i11 = t11.options.initialPromotionConfig;
        t11.promote({ transition: i11 ? i11.transition : void 0, preserveFollowOpacity: i11 && i11.shouldPreserveFollowOpacity ? i11.shouldPreserveFollowOpacity(t11) : void 0 });
      }
      isLead() {
        let e11 = this.getStack();
        return !e11 || e11.lead === this;
      }
      getLead() {
        let { layoutId: e11 } = this.options;
        return e11 && this.getStack()?.lead || this;
      }
      getPrevLead() {
        let { layoutId: e11 } = this.options;
        return e11 ? this.getStack()?.prevLead : void 0;
      }
      getStack() {
        let { layoutId: e11 } = this.options;
        if (e11) return this.root.sharedNodes.get(e11);
      }
      promote({ needsReset: e11, transition: t11, preserveFollowOpacity: i11 } = {}) {
        let r11 = this.getStack();
        r11 && r11.promote(this, i11), e11 && (this.projectionDelta = void 0, this.needsReset = true), t11 && this.setOptions({ transition: t11 });
      }
      relegate() {
        let e11 = this.getStack();
        return !!e11 && e11.relegate(this);
      }
      resetSkewAndRotation() {
        let { visualElement: e11 } = this.options;
        if (!e11) return;
        let t11 = false, { latestValues: i11 } = e11;
        if ((i11.z || i11.rotate || i11.rotateX || i11.rotateY || i11.rotateZ || i11.skewX || i11.skewY) && (t11 = true), !t11) return;
        let r11 = {};
        i11.z && nx("z", e11, r11, this.animationValues);
        for (let t12 = 0; t12 < ng.length; t12++) nx(`rotate${ng[t12]}`, e11, r11, this.animationValues), nx(`skew${ng[t12]}`, e11, r11, this.animationValues);
        for (let t12 in e11.render(), r11) e11.setStaticValue(t12, r11[t12]), this.animationValues && (this.animationValues[t12] = r11[t12]);
        e11.scheduleRender();
      }
      applyProjectionStyles(e11, t11) {
        if (!this.instance || this.isSVG) return;
        if (!this.isVisible) {
          e11.visibility = "hidden";
          return;
        }
        let i11 = this.getTransformTemplate();
        if (this.needsReset) {
          this.needsReset = false, e11.visibility = "", e11.opacity = "", e11.pointerEvents = iD(t11?.pointerEvents) || "", e11.transform = i11 ? i11(this.latestValues, "") : "none";
          return;
        }
        let r11 = this.getLead();
        if (!this.projectionDelta || !this.layout || !r11.target) {
          this.options.layoutId && (e11.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, e11.pointerEvents = iD(t11?.pointerEvents) || ""), this.hasProjected && !tS(this.latestValues) && (e11.transform = i11 ? i11({}, "") : "none", this.hasProjected = false);
          return;
        }
        e11.visibility = "";
        let n11 = r11.animationValues || r11.latestValues;
        this.applyTransformsToTarget();
        let a10 = (function(e12, t12, i12) {
          let r12 = "", n12 = e12.x.translate / t12.x, a11 = e12.y.translate / t12.y, o11 = i12?.z || 0;
          if ((n12 || a11 || o11) && (r12 = `translate3d(${n12}px, ${a11}px, ${o11}px) `), (1 !== t12.x || 1 !== t12.y) && (r12 += `scale(${1 / t12.x}, ${1 / t12.y}) `), i12) {
            let { transformPerspective: e13, rotate: t13, rotateX: n13, rotateY: a12, skewX: o12, skewY: s12 } = i12;
            e13 && (r12 = `perspective(${e13}px) ${r12}`), t13 && (r12 += `rotate(${t13}deg) `), n13 && (r12 += `rotateX(${n13}deg) `), a12 && (r12 += `rotateY(${a12}deg) `), o12 && (r12 += `skewX(${o12}deg) `), s12 && (r12 += `skewY(${s12}deg) `);
          }
          let s11 = e12.x.scale * t12.x, l10 = e12.y.scale * t12.y;
          return (1 !== s11 || 1 !== l10) && (r12 += `scale(${s11}, ${l10})`), r12 || "none";
        })(this.projectionDeltaWithTransform, this.treeScale, n11);
        i11 && (a10 = i11(n11, a10)), e11.transform = a10;
        let { x: o10, y: s10 } = this.projectionDelta;
        for (let t12 in e11.transformOrigin = `${100 * o10.origin}% ${100 * s10.origin}% 0`, r11.animationValues ? e11.opacity = r11 === this ? n11.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : n11.opacityExit : e11.opacity = r11 === this ? void 0 !== n11.opacity ? n11.opacity : "" : void 0 !== n11.opacityExit ? n11.opacityExit : 0, il) {
          if (void 0 === n11[t12]) continue;
          let { correct: i12, applyTo: o11, isCSSVariable: s11 } = il[t12], l10 = "none" === a10 ? n11[t12] : i12(n11[t12], r11);
          if (o11) {
            let t13 = o11.length;
            for (let i13 = 0; i13 < t13; i13++) e11[o11[i13]] = l10;
          } else s11 ? this.options.visualElement.renderState.vars[t12] = l10 : e11[t12] = l10;
        }
        this.options.layoutId && (e11.pointerEvents = r11 === this ? iD(t11?.pointerEvents) || "" : "none");
      }
      clearSnapshot() {
        this.resumeFrom = this.snapshot = void 0;
      }
      resetTree() {
        this.root.nodes.forEach((e11) => e11.currentAnimation?.stop()), this.root.nodes.forEach(nw), this.root.sharedNodes.clear();
      }
    };
  }
  function nv(e10) {
    e10.updateLayout();
  }
  function nb(e10) {
    let t10 = e10.resumeFrom?.snapshot || e10.snapshot;
    if (e10.isLead() && e10.layout && t10 && e10.hasListeners("didUpdate")) {
      let { layoutBox: i10, measuredBox: r10 } = e10.layout, { animationType: n10 } = e10.options, a10 = t10.source !== e10.layout.source;
      "size" === n10 ? rC((e11) => {
        let r11 = a10 ? t10.measuredBox[e11] : t10.layoutBox[e11], n11 = rh(r11);
        r11.min = i10[e11].min, r11.max = r11.min + n11;
      }) : nH(n10, t10.layoutBox, i10) && rC((r11) => {
        let n11 = a10 ? t10.measuredBox[r11] : t10.layoutBox[r11], o11 = rh(i10[r11]);
        n11.max = n11.min + o11, e10.relativeTarget && !e10.currentAnimation && (e10.isProjectionDirty = true, e10.relativeTarget[r11].max = e10.relativeTarget[r11].min + o11);
      });
      let o10 = tK();
      rf(o10, i10, t10.layoutBox);
      let s10 = tK();
      a10 ? rf(s10, e10.applyTransform(r10, true), t10.measuredBox) : rf(s10, i10, t10.layoutBox);
      let l10 = !ns(o10), c10 = false;
      if (!e10.resumeFrom) {
        let r11 = e10.getClosestProjectingParent();
        if (r11 && !r11.resumeFrom) {
          let { snapshot: n11, layout: a11 } = r11;
          if (n11 && a11) {
            let o11 = tq();
            rx(o11, t10.layoutBox, n11.layoutBox);
            let s11 = tq();
            rx(s11, i10, a11.layoutBox), nu(o11, s11) || (c10 = true), r11.options.layoutRoot && (e10.relativeTarget = s11, e10.relativeTargetOrigin = o11, e10.relativeParent = r11);
          }
        }
      }
      e10.notifyListeners("didUpdate", { layout: i10, snapshot: t10, delta: s10, layoutDelta: o10, hasLayoutChanged: l10, hasRelativeLayoutChanged: c10 });
    } else if (e10.isLead()) {
      let { onExitComplete: t11 } = e10.options;
      t11 && t11();
    }
    e10.options.transition = void 0;
  }
  function ny(e10) {
    rZ.f.value && nf.nodes++, e10.parent && (e10.isProjecting() || (e10.isProjectionDirty = e10.parent.isProjectionDirty), e10.isSharedProjectionDirty || (e10.isSharedProjectionDirty = !!(e10.isProjectionDirty || e10.parent.isProjectionDirty || e10.parent.isSharedProjectionDirty)), e10.isTransformDirty || (e10.isTransformDirty = e10.parent.isTransformDirty));
  }
  function nj(e10) {
    e10.isProjectionDirty = e10.isSharedProjectionDirty = e10.isTransformDirty = false;
  }
  function nS(e10) {
    e10.clearSnapshot();
  }
  function nw(e10) {
    e10.clearMeasurements();
  }
  function nP(e10) {
    e10.isLayoutDirty = false;
  }
  function nV(e10) {
    let { visualElement: t10 } = e10.options;
    t10 && t10.getProps().onBeforeLayoutMeasure && t10.notify("BeforeLayoutMeasure"), e10.resetTransform();
  }
  function nT(e10) {
    e10.finishAnimation(), e10.targetDelta = e10.relativeTarget = e10.target = void 0, e10.isProjectionDirty = true;
  }
  function nA(e10) {
    e10.resolveTargetDelta();
  }
  function nO(e10) {
    e10.calcProjection();
  }
  function nk(e10) {
    e10.resetSkewAndRotation();
  }
  function nL(e10) {
    e10.removeLeadSnapshot();
  }
  function nM(e10, t10, i10) {
    e10.translate = (0, tb.f)(t10.translate, 0, i10), e10.scale = (0, tb.f)(t10.scale, 1, i10), e10.origin = t10.origin, e10.originPoint = t10.originPoint;
  }
  function nD(e10, t10, i10, r10) {
    e10.min = (0, tb.f)(t10.min, i10.min, r10), e10.max = (0, tb.f)(t10.max, i10.max, r10);
  }
  function nR(e10) {
    return e10.animationValues && void 0 !== e10.animationValues.opacityExit;
  }
  let nB = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, nI = (e10) => "u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e10), n$ = nI("applewebkit/") && !nI("chrome/") ? Math.round : ra.f;
  function nE(e10) {
    e10.min = n$(e10.min), e10.max = n$(e10.max);
  }
  function nH(e10, t10, i10) {
    return "position" === e10 || "preserve-aspect" === e10 && !(0.2 >= Math.abs(nd(t10) - nd(i10)));
  }
  function nF(e10) {
    return e10 !== e10.root && e10.scroll?.wasRoot;
  }
  let nz = nC({ attachResizeListener: (e10, t10) => rl(e10, "resize", t10), measureScroll: () => ({ x: document.documentElement.scrollLeft || document.body.scrollLeft, y: document.documentElement.scrollTop || document.body.scrollTop }), checkIsScrollRoot: () => true }), n_ = { current: void 0 }, nG = nC({ measureScroll: (e10) => ({ x: e10.scrollLeft, y: e10.scrollTop }), defaultParent: () => {
    if (!n_.current) {
      let e10 = new nz({});
      e10.mount(window), e10.setOptions({ layoutScroll: true }), n_.current = e10;
    }
    return n_.current;
  }, resetTransform: (e10, t10) => {
    e10.style.transform = void 0 !== t10 ? t10 : "none";
  }, checkIsScrollRoot: (e10) => "fixed" === window.getComputedStyle(e10).position });
  var nU = e.i(45808);
  function nW(e10, t10, i10) {
    let { props: r10 } = e10;
    e10.animationState && r10.whileHover && e10.animationState.setActive("whileHover", "Start" === i10);
    let n10 = r10["onHover" + i10];
    n10 && tI.y.postRender(() => n10(t10, ru(t10)));
  }
  var nZ = e.i(946965);
  function nN(e10, t10, i10) {
    let { props: r10 } = e10;
    if (e10.current instanceof HTMLButtonElement && e10.current.disabled) return;
    e10.animationState && r10.whileTap && e10.animationState.setActive("whileTap", "Start" === i10);
    let n10 = r10["onTap" + ("End" === i10 ? "" : i10)];
    n10 && tI.y.postRender(() => n10(t10, ru(t10)));
  }
  let nK = /* @__PURE__ */ new WeakMap(), nY = /* @__PURE__ */ new WeakMap(), nq = (e10) => {
    let t10 = nK.get(e10.target);
    t10 && t10(e10);
  }, nX = (e10) => {
    e10.forEach(nq);
  }, nJ = { some: 0, all: 1 }, nQ = (function(e10, t10) {
    if ("u" < typeof Proxy) return i_;
    let i10 = /* @__PURE__ */ new Map(), r10 = (i11, r11) => i_(i11, r11, e10, t10);
    return new Proxy((e11, t11) => r10(e11, t11), { get: (n10, a10) => "create" === a10 ? r10 : (i10.has(a10) || i10.set(a10, i_(a10, void 0, e10, t10)), i10.get(a10)) });
  })({ animation: { Feature: class extends rr {
    constructor(e10) {
      super(e10), e10.animationState || (e10.animationState = (function(e11) {
        let t10 = (t11) => Promise.all(t11.map(({ animation: t12, options: i11 }) => (function(e12, t13, i12 = {}) {
          let r11;
          if (e12.notify("AnimationStart", t13), Array.isArray(t13)) r11 = Promise.all(t13.map((t14) => i8(e12, t14, i12)));
          else if ("string" == typeof t13) r11 = i8(e12, t13, i12);
          else {
            let n11 = "function" == typeof t13 ? iG(e12, t13, i12.custom) : t13;
            r11 = Promise.all(i5(e12, n11, i12));
          }
          return r11.then(() => {
            e12.notify("AnimationComplete", t13);
          });
        })(e11, t12, i11))), i10 = ri(), r10 = true, n10 = (t11) => (i11, r11) => {
          let n11 = iG(e11, r11, "exit" === t11 ? e11.presenceContext?.custom : void 0);
          if (n11) {
            let { transition: e12, transitionEnd: t12, ...r12 } = n11;
            i11 = { ...i11, ...r12, ...t12 };
          }
          return i11;
        };
        function a10(a11) {
          let { props: o10 } = e11, s10 = (function e12(t11) {
            if (!t11) return;
            if (!t11.isControllingVariants) {
              let i12 = t11.parent && e12(t11.parent) || {};
              return void 0 !== t11.props.initial && (i12.initial = t11.props.initial), i12;
            }
            let i11 = {};
            for (let e13 = 0; e13 < i6; e13++) {
              let r11 = t3[e13], n11 = t11.props[r11];
              (t1(n11) || false === n11) && (i11[r11] = n11);
            }
            return i11;
          })(e11.parent) || {}, l10 = [], c10 = /* @__PURE__ */ new Set(), u2 = {}, d2 = 1 / 0;
          for (let t11 = 0; t11 < re; t11++) {
            var h2, p2;
            let f3 = i7[t11], g2 = i10[f3], m2 = void 0 !== o10[f3] ? o10[f3] : s10[f3], x2 = t1(m2), C2 = f3 === a11 ? g2.isActive : null;
            false === C2 && (d2 = t11);
            let v2 = m2 === s10[f3] && m2 !== o10[f3] && x2;
            if (v2 && r10 && e11.manuallyAnimateOnMount && (v2 = false), g2.protectedKeys = { ...u2 }, !g2.isActive && null === C2 || !m2 && !g2.prevProp || t0(m2) || "boolean" == typeof m2) continue;
            let b2 = (h2 = g2.prevProp, "string" == typeof (p2 = m2) ? p2 !== h2 : !!Array.isArray(p2) && !i9(p2, h2)), y2 = b2 || f3 === a11 && g2.isActive && !v2 && x2 || t11 > d2 && x2, j2 = false, S2 = Array.isArray(m2) ? m2 : [m2], w2 = S2.reduce(n10(f3), {});
            false === C2 && (w2 = {});
            let { prevResolvedValues: P2 = {} } = g2, V2 = { ...P2, ...w2 }, T2 = (t12) => {
              y2 = true, c10.has(t12) && (j2 = true, c10.delete(t12)), g2.needsAnimating[t12] = true;
              let i11 = e11.getValue(t12);
              i11 && (i11.liveStyle = false);
            };
            for (let e12 in V2) {
              let t12 = w2[e12], i11 = P2[e12];
              if (!u2.hasOwnProperty(e12)) (iZ(t12) && iZ(i11) ? i9(t12, i11) : t12 === i11) ? void 0 !== t12 && c10.has(e12) ? T2(e12) : g2.protectedKeys[e12] = true : null != t12 ? T2(e12) : c10.add(e12);
            }
            g2.prevProp = m2, g2.prevResolvedValues = w2, g2.isActive && (u2 = { ...u2, ...w2 }), r10 && e11.blockInitialAnimation && (y2 = false);
            let A2 = v2 && b2, O2 = !A2 || j2;
            y2 && O2 && l10.push(...S2.map((t12) => {
              let i11 = { type: f3 };
              if ("string" == typeof t12 && r10 && !A2 && e11.manuallyAnimateOnMount && e11.parent) {
                let { parent: r11 } = e11, n11 = iG(r11, t12);
                if (r11.enteringChildren && n11) {
                  let { delayChildren: t13 } = n11.transition || {};
                  i11.delay = i4(r11.enteringChildren, e11, t13);
                }
              }
              return { animation: t12, options: i11 };
            }));
          }
          if (c10.size) {
            let t11 = {};
            if ("boolean" != typeof o10.initial) {
              let i11 = iG(e11, Array.isArray(o10.initial) ? o10.initial[0] : o10.initial);
              i11 && i11.transition && (t11.transition = i11.transition);
            }
            c10.forEach((i11) => {
              let r11 = e11.getBaseTarget(i11), n11 = e11.getValue(i11);
              n11 && (n11.liveStyle = true), t11[i11] = r11 ?? null;
            }), l10.push({ animation: t11 });
          }
          let f2 = !!l10.length;
          return r10 && (false === o10.initial || o10.initial === o10.animate) && !e11.manuallyAnimateOnMount && (f2 = false), r10 = false, f2 ? t10(l10) : Promise.resolve();
        }
        return { animateChanges: a10, setActive: function(t11, r11) {
          if (i10[t11].isActive === r11) return Promise.resolve();
          e11.variantChildren?.forEach((e12) => e12.animationState?.setActive(t11, r11)), i10[t11].isActive = r11;
          let n11 = a10(t11);
          for (let e12 in i10) i10[e12].protectedKeys = {};
          return n11;
        }, setAnimateFunction: function(i11) {
          t10 = i11(e11);
        }, getState: () => i10, reset: () => {
          i10 = ri();
        } };
      })(e10));
    }
    updateAnimationControlsSubscription() {
      let { animate: e10 } = this.node.getProps();
      t0(e10) && (this.unmountControls = e10.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: e10 } = this.node.getProps(), { animate: t10 } = this.node.prevProps || {};
      e10 !== t10 && this.updateAnimationControlsSubscription();
    }
    unmount() {
      this.node.animationState.reset(), this.unmountControls?.();
    }
  } }, exit: { Feature: class extends rr {
    constructor() {
      super(...arguments), this.id = rn++;
    }
    update() {
      if (!this.node.presenceContext) return;
      let { isPresent: e10, onExitComplete: t10 } = this.node.presenceContext, { isPresent: i10 } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || e10 === i10) return;
      let r10 = this.node.animationState.setActive("exit", !e10);
      t10 && !e10 && r10.then(() => {
        t10(this.id);
      });
    }
    mount() {
      let { register: e10, onExitComplete: t10 } = this.node.presenceContext || {};
      t10 && t10(this.id), e10 && (this.unmount = e10(this.id));
    }
    unmount() {
    }
  } }, inView: { Feature: class extends rr {
    constructor() {
      super(...arguments), this.hasEnteredView = false, this.isInView = false;
    }
    startObserver() {
      var e10;
      let t10;
      this.unmount();
      let { viewport: i10 = {} } = this.node.getProps(), { root: r10, margin: n10, amount: a10 = "some", once: o10 } = i10, s10 = { root: r10 ? r10.current : void 0, rootMargin: n10, threshold: "number" == typeof a10 ? a10 : nJ[a10] }, l10 = (e11) => {
        let { isIntersecting: t11 } = e11;
        if (this.isInView === t11 || (this.isInView = t11, o10 && !t11 && this.hasEnteredView)) return;
        t11 && (this.hasEnteredView = true), this.node.animationState && this.node.animationState.setActive("whileInView", t11);
        let { onViewportEnter: i11, onViewportLeave: r11 } = this.node.getProps(), n11 = t11 ? i11 : r11;
        n11 && n11(e11);
      };
      return e10 = this.node.current, t10 = (function({ root: e11, ...t11 }) {
        let i11 = e11 || document;
        nY.has(i11) || nY.set(i11, {});
        let r11 = nY.get(i11), n11 = JSON.stringify(t11);
        return r11[n11] || (r11[n11] = new IntersectionObserver(nX, { root: e11, ...t11 })), r11[n11];
      })(s10), nK.set(e10, l10), t10.observe(e10), () => {
        nK.delete(e10), t10.unobserve(e10);
      };
    }
    mount() {
      this.startObserver();
    }
    update() {
      if ("u" < typeof IntersectionObserver) return;
      let { props: e10, prevProps: t10 } = this.node;
      ["amount", "margin", "root"].some((function({ viewport: e11 = {} }, { viewport: t11 = {} } = {}) {
        return (i10) => e11[i10] !== t11[i10];
      })(e10, t10)) && this.startObserver();
    }
    unmount() {
    }
  } }, tap: { Feature: class extends rr {
    mount() {
      let { current: e10 } = this.node;
      e10 && (this.unmount = (0, nZ.f)(e10, (e11, t10) => (nN(this.node, t10, "Start"), (e12, { success: t11 }) => nN(this.node, e12, t11 ? "End" : "Cancel")), { useGlobalTarget: this.node.props.globalTapTarget }));
    }
    unmount() {
    }
  } }, focus: { Feature: class extends rr {
    constructor() {
      super(...arguments), this.isActive = false;
    }
    onFocus() {
      let e10 = false;
      try {
        e10 = this.node.current.matches(":focus-visible");
      } catch (t10) {
        e10 = true;
      }
      e10 && this.node.animationState && (this.node.animationState.setActive("whileFocus", true), this.isActive = true);
    }
    onBlur() {
      this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", false), this.isActive = false);
    }
    mount() {
      this.unmount = (0, rb.f)(rl(this.node.current, "focus", () => this.onFocus()), rl(this.node.current, "blur", () => this.onBlur()));
    }
    unmount() {
    }
  } }, hover: { Feature: class extends rr {
    mount() {
      let { current: e10 } = this.node;
      e10 && (this.unmount = (0, nU.f)(e10, (e11, t10) => (nW(this.node, t10, "Start"), (e12) => nW(this.node, e12, "End"))));
    }
    unmount() {
    }
  } }, pan: { Feature: class extends rr {
    constructor() {
      super(...arguments), this.removePointerDownListener = ra.f;
    }
    onPointerDown(e10) {
      this.session = new rj(e10, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: rv(this.node) });
    }
    createPanHandlers() {
      let { onPanSessionStart: e10, onPanStart: t10, onPan: i10, onPanEnd: r10 } = this.node.getProps();
      return { onSessionStart: rI(e10), onStart: rI(t10), onMove: i10, onEnd: (e11, t11) => {
        delete this.session, r10 && tI.y.postRender(() => r10(e11, t11));
      } };
    }
    mount() {
      this.removePointerDownListener = rd(this.node.current, "pointerdown", (e10) => this.onPointerDown(e10));
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  } }, drag: { Feature: class extends rr {
    constructor(e10) {
      super(e10), this.removeGroupControls = ra.f, this.removeListeners = ra.f, this.controls = new rR(e10);
    }
    mount() {
      let { dragControls: e10 } = this.node.getProps();
      e10 && (this.removeGroupControls = e10.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ra.f;
    }
    unmount() {
      this.removeGroupControls(), this.removeListeners();
    }
  }, ProjectionNode: nG, MeasureLayout: rU }, layout: { ProjectionNode: nG, MeasureLayout: rU } }, (e10, t10) => iw(e10) ? new ij(t10) : new id(t10, { allowProjection: e10 !== c.Fragment }));
  var n0 = e.i(251723), n1 = c;
  function n2(e10, t10) {
    if ("function" == typeof e10) return e10(t10);
    null != e10 && (e10.current = t10);
  }
  class n3 extends n1.Component {
    getSnapshotBeforeUpdate(e10) {
      let t10 = this.props.childRef.current;
      if (t10 && e10.isPresent && !this.props.isPresent) {
        let e11 = t10.offsetParent, i10 = (0, n0.f)(e11) && e11.offsetWidth || 0, r10 = this.props.sizeRef.current;
        r10.height = t10.offsetHeight || 0, r10.width = t10.offsetWidth || 0, r10.top = t10.offsetTop, r10.left = t10.offsetLeft, r10.right = i10 - r10.width - r10.left;
      }
      return null;
    }
    componentDidUpdate() {
    }
    render() {
      return this.props.children;
    }
  }
  function n5({ children: e10, isPresent: t10, anchorX: i10, root: r10 }) {
    let n10 = (0, n1.useId)(), a10 = (0, n1.useRef)(null), o10 = (0, n1.useRef)({ width: 0, height: 0, top: 0, left: 0, right: 0 }), { nonce: l10 } = (0, n1.useContext)(tc), u2 = (function(...e11) {
      return c.useCallback(/* @__PURE__ */ (function(...e12) {
        return (t11) => {
          let i11 = false, r11 = e12.map((e13) => {
            let r12 = n2(e13, t11);
            return i11 || "function" != typeof r12 || (i11 = true), r12;
          });
          if (i11) return () => {
            for (let t12 = 0; t12 < r11.length; t12++) {
              let i12 = r11[t12];
              "function" == typeof i12 ? i12() : n2(e12[t12], null);
            }
          };
        };
      })(...e11), e11);
    })(a10, e10?.ref);
    return (0, n1.useInsertionEffect)(() => {
      let { width: e11, height: s10, top: c10, left: u3, right: d2 } = o10.current;
      if (t10 || !a10.current || !e11 || !s10) return;
      let h2 = "left" === i10 ? `left: ${u3}` : `right: ${d2}`;
      a10.current.dataset.motionPopId = n10;
      let p2 = document.createElement("style");
      l10 && (p2.nonce = l10);
      let f2 = r10 ?? document.head;
      return f2.appendChild(p2), p2.sheet && p2.sheet.insertRule(`
          [data-motion-pop-id="${n10}"] {
            position: absolute !important;
            width: ${e11}px !important;
            height: ${s10}px !important;
            ${h2}px !important;
            top: ${c10}px !important;
          }
        `), () => {
        f2.contains(p2) && f2.removeChild(p2);
      };
    }, [t10]), (0, s.jsx)(n3, { isPresent: t10, childRef: a10, sizeRef: o10, children: n1.cloneElement(e10, { ref: u2 }) });
  }
  let n4 = ({ children: e10, initial: t10, isPresent: i10, onExitComplete: r10, custom: n10, presenceAffectsLayout: a10, mode: o10, anchorX: l10, root: u2 }) => {
    let d2 = tf(n8), h2 = (0, c.useId)(), p2 = true, f2 = (0, c.useMemo)(() => (p2 = false, { id: h2, initial: t10, isPresent: i10, custom: n10, onExitComplete: (e11) => {
      for (let t11 of (d2.set(e11, true), d2.values())) if (!t11) return;
      r10 && r10();
    }, register: (e11) => (d2.set(e11, false), () => d2.delete(e11)) }), [i10, d2, r10]);
    return a10 && p2 && (f2 = { ...f2 }), (0, c.useMemo)(() => {
      d2.forEach((e11, t11) => d2.set(t11, false));
    }, [i10]), c.useEffect(() => {
      i10 || d2.size || !r10 || r10();
    }, [i10]), "popLayout" === o10 && (e10 = (0, s.jsx)(n5, { isPresent: i10, anchorX: l10, root: u2, children: e10 })), (0, s.jsx)(iM.Provider, { value: f2, children: e10 });
  };
  function n8() {
    return /* @__PURE__ */ new Map();
  }
  let n9 = (e10) => e10.key || "";
  function n6(e10) {
    let t10 = [];
    return c.Children.forEach(e10, (e11) => {
      (0, c.isValidElement)(e11) && t10.push(e11);
    }), t10;
  }
  let n7 = ({ children: e10, custom: t10, initial: i10 = true, onExitComplete: r10, presenceAffectsLayout: n10 = true, mode: a10 = "sync", propagate: o10 = false, anchorX: l10 = "left", root: u2 }) => {
    let [d2, h2] = rE(o10), p2 = (0, c.useMemo)(() => n6(e10), [e10]), f2 = o10 && !d2 ? [] : p2.map(n9), g2 = (0, c.useRef)(true), m2 = (0, c.useRef)(p2), x2 = tf(() => /* @__PURE__ */ new Map()), [C2, v2] = (0, c.useState)(p2), [b2, y2] = (0, c.useState)(p2);
    iz(() => {
      g2.current = false, m2.current = p2;
      for (let e11 = 0; e11 < b2.length; e11++) {
        let t11 = n9(b2[e11]);
        f2.includes(t11) ? x2.delete(t11) : true !== x2.get(t11) && x2.set(t11, false);
      }
    }, [b2, f2.length, f2.join("-")]);
    let j2 = [];
    if (p2 !== C2) {
      let e11 = [...p2];
      for (let t11 = 0; t11 < b2.length; t11++) {
        let i11 = b2[t11], r11 = n9(i11);
        f2.includes(r11) || (e11.splice(t11, 0, i11), j2.push(i11));
      }
      return "wait" === a10 && j2.length && (e11 = j2), y2(n6(e11)), v2(p2), null;
    }
    let { forceRender: S2 } = (0, c.useContext)(iP);
    return (0, s.jsx)(s.Fragment, { children: b2.map((e11) => {
      let c10 = n9(e11), C3 = (!o10 || !!d2) && (p2 === b2 || f2.includes(c10));
      return (0, s.jsx)(n4, { isPresent: C3, initial: (!g2.current || !!i10) && void 0, custom: t10, presenceAffectsLayout: n10, mode: a10, root: u2, onExitComplete: C3 ? void 0 : () => {
        if (!x2.has(c10)) return;
        x2.set(c10, true);
        let e12 = true;
        x2.forEach((t11) => {
          t11 || (e12 = false);
        }), e12 && (S2?.(), y2(m2.current), o10 && h2?.(), r10 && r10());
      }, anchorX: l10, children: e11 }, c10);
    }) });
  }, ae = { fontInputUnit: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontXxs")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontInlineError: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontXxs")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontToolbarButton: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontXxs")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontGridButtonLabel: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontXxs")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontTextScalePreview: `${(0, u.themeVar)("fontWeightSemibold")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontSectionTitle: `${(0, u.themeVar)("fontWeightSemibold")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontSectionBody: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontMd")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontControlLabel: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontAccordionTitle: `${(0, u.themeVar)("fontWeightSemibold")} ${(0, u.themeVar)("fontMd")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontAnnotationButton: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontMd")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontPaletteLabel: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontHighlightSelected: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontMd")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontDataTableAccessory: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontNumberControlValue: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontTabButtonLabel: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontSelectedPropertyLabel: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontMd")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontSwitchLabel: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontDataTableCell: `${(0, u.themeVar)("fontWeightMedium")} ${(0, u.themeVar)("fontMd")} ${(0, u.themeVar)("fontFamilyDefault")}`, fontDataTableHeaderCell: `${(0, u.themeVar)("fontWeightSemibold")} ${(0, u.themeVar)("fontSm")} ${(0, u.themeVar)("fontFamilyDefault")}` }, at = { graphTypeButtonIcon: (0, u.themeVar)("iconPrimary"), editorPopoverBackground: (0, u.themeVar)("grey100") }, ai = { graphTypeButtonIcon: (0, u.themeVar)("iconPrimary"), editorPopoverBackground: (0, u.themeVar)("grey85") }, ar = Object.assign(Object.assign({}, u.graphyLightTheme), { values: Object.assign(Object.assign(Object.assign({}, u.graphyLightTheme.values), ae), at) }), an = Object.assign(Object.assign({}, u.graphyDarkTheme), { values: Object.assign(Object.assign(Object.assign({}, u.graphyDarkTheme.values), ae), ai) }), aa = (0, u.createThemeVarNameHelper)("graphy-editor"), ao = (e10) => `var(${aa(e10)})`, as = (0, c.createContext)(null), al = (0, u.createNonNullableContextHook)(as, "EditorThemeProvider"), ac = d.z.div`
  ${({ $theme: e10 }) => (0, u.themeToVariables)(e10.values, aa)}
  display: contents;
`, au = ({ children: e10, theme: t10 }) => {
    let i10 = (0, c.useMemo)(() => ({ theme: t10 }), [t10]);
    return (0, s.jsx)(u.ThemeProvider, { theme: t10, children: (0, s.jsx)(as.Provider, { value: i10, children: (0, s.jsx)(ac, { $theme: t10, children: e10 }) }) });
  };
  var ad, ah = { exports: {} }, ap = {}, af = (n || (n = 1, ad || (ad = 1, (function(e10) {
    function t10(e11, t11) {
      var i11 = e11.length;
      for (e11.push(t11); 0 < i11; ) {
        var r11 = i11 - 1 >>> 1, a11 = e11[r11];
        if (!(0 < n10(a11, t11))) break;
        e11[r11] = t11, e11[i11] = a11, i11 = r11;
      }
    }
    function i10(e11) {
      return 0 === e11.length ? null : e11[0];
    }
    function r10(e11) {
      if (0 === e11.length) return null;
      var t11 = e11[0], i11 = e11.pop();
      if (i11 !== t11) {
        e11[0] = i11;
        for (var r11 = 0, a11 = e11.length, o11 = a11 >>> 1; r11 < o11; ) {
          var s11 = 2 * (r11 + 1) - 1, l11 = e11[s11], c11 = s11 + 1, u3 = e11[c11];
          if (0 > n10(l11, i11)) c11 < a11 && 0 > n10(u3, l11) ? (e11[r11] = u3, e11[c11] = i11, r11 = c11) : (e11[r11] = l11, e11[s11] = i11, r11 = s11);
          else {
            if (!(c11 < a11 && 0 > n10(u3, i11))) break;
            e11[r11] = u3, e11[c11] = i11, r11 = c11;
          }
        }
      }
      return t11;
    }
    function n10(e11, t11) {
      var i11 = e11.sortIndex - t11.sortIndex;
      return 0 !== i11 ? i11 : e11.id - t11.id;
    }
    if (e10.unstable_now = void 0, "object" == typeof performance && "function" == typeof performance.now) {
      var a10 = performance;
      e10.unstable_now = function() {
        return a10.now();
      };
    } else {
      var o10 = Date, s10 = o10.now();
      e10.unstable_now = function() {
        return o10.now() - s10;
      };
    }
    var l10 = [], c10 = [], u2 = 1, d2 = null, h2 = 3, p2 = false, f2 = false, g2 = false, m2 = false, x2 = "function" == typeof setTimeout ? setTimeout : null, C2 = "function" == typeof clearTimeout ? clearTimeout : null, v2 = "u" > typeof setImmediate ? setImmediate : null;
    function b2(e11) {
      for (var n11 = i10(c10); null !== n11; ) {
        if (null === n11.callback) r10(c10);
        else {
          if (!(n11.startTime <= e11)) break;
          r10(c10), n11.sortIndex = n11.expirationTime, t10(l10, n11);
        }
        n11 = i10(c10);
      }
    }
    function y2(e11) {
      if (g2 = false, b2(e11), !f2) if (null !== i10(l10)) f2 = true, S2 || (S2 = true, j2());
      else {
        var t11 = i10(c10);
        null !== t11 && L2(y2, t11.startTime - e11);
      }
    }
    var j2, S2 = false, w2 = -1, P2 = 5, V2 = -1;
    function T2() {
      return !(!m2 && e10.unstable_now() - V2 < P2);
    }
    function A2() {
      if (m2 = false, S2) {
        var t11 = e10.unstable_now();
        V2 = t11;
        var n11 = true;
        try {
          e: {
            f2 = false, g2 && (g2 = false, C2(w2), w2 = -1), p2 = true;
            var a11 = h2;
            try {
              t: {
                for (b2(t11), d2 = i10(l10); null !== d2 && !(d2.expirationTime > t11 && T2()); ) {
                  var o11 = d2.callback;
                  if ("function" == typeof o11) {
                    d2.callback = null, h2 = d2.priorityLevel;
                    var s11 = o11(d2.expirationTime <= t11);
                    if (t11 = e10.unstable_now(), "function" == typeof s11) {
                      d2.callback = s11, b2(t11), n11 = true;
                      break t;
                    }
                    d2 === i10(l10) && r10(l10), b2(t11);
                  } else r10(l10);
                  d2 = i10(l10);
                }
                if (null !== d2) n11 = true;
                else {
                  var u3 = i10(c10);
                  null !== u3 && L2(y2, u3.startTime - t11), n11 = false;
                }
              }
              break e;
            } finally {
              d2 = null, h2 = a11, p2 = false;
            }
          }
        } finally {
          n11 ? j2() : S2 = false;
        }
      }
    }
    if ("function" == typeof v2) j2 = function() {
      v2(A2);
    };
    else if ("u" > typeof MessageChannel) {
      var O2 = new MessageChannel(), k2 = O2.port2;
      O2.port1.onmessage = A2, j2 = function() {
        k2.postMessage(null);
      };
    } else j2 = function() {
      x2(A2, 0);
    };
    function L2(t11, i11) {
      w2 = x2(function() {
        t11(e10.unstable_now());
      }, i11);
    }
    e10.unstable_IdlePriority = 5, e10.unstable_ImmediatePriority = 1, e10.unstable_LowPriority = 4, e10.unstable_NormalPriority = 3, e10.unstable_Profiling = null, e10.unstable_UserBlockingPriority = 2, e10.unstable_cancelCallback = function(e11) {
      e11.callback = null;
    }, e10.unstable_forceFrameRate = function(e11) {
      0 > e11 || 125 < e11 ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < e11 ? Math.floor(1e3 / e11) : 5;
    }, e10.unstable_getCurrentPriorityLevel = function() {
      return h2;
    }, e10.unstable_next = function(e11) {
      switch (h2) {
        case 1:
        case 2:
        case 3:
          var t11 = 3;
          break;
        default:
          t11 = h2;
      }
      var i11 = h2;
      h2 = t11;
      try {
        return e11();
      } finally {
        h2 = i11;
      }
    }, e10.unstable_requestPaint = function() {
      m2 = true;
    }, e10.unstable_runWithPriority = function(e11, t11) {
      switch (e11) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e11 = 3;
      }
      var i11 = h2;
      h2 = e11;
      try {
        return t11();
      } finally {
        h2 = i11;
      }
    }, e10.unstable_scheduleCallback = function(r11, n11, a11) {
      var o11 = e10.unstable_now();
      switch (a11 = "object" == typeof a11 && null !== a11 && "number" == typeof (a11 = a11.delay) && 0 < a11 ? o11 + a11 : o11, r11) {
        case 1:
          var s11 = -1;
          break;
        case 2:
          s11 = 250;
          break;
        case 5:
          s11 = 1073741823;
          break;
        case 4:
          s11 = 1e4;
          break;
        default:
          s11 = 5e3;
      }
      return r11 = { id: u2++, callback: n11, priorityLevel: r11, startTime: a11, expirationTime: s11 = a11 + s11, sortIndex: -1 }, a11 > o11 ? (r11.sortIndex = a11, t10(c10, r11), null === i10(l10) && r11 === i10(c10) && (g2 ? (C2(w2), w2 = -1) : g2 = true, L2(y2, a11 - o11))) : (r11.sortIndex = s11, t10(l10, r11), f2 || p2 || (f2 = true, S2 || (S2 = true, j2()))), r11;
    }, e10.unstable_shouldYield = T2, e10.unstable_wrapCallback = function(e11) {
      var t11 = h2;
      return function() {
        var i11 = h2;
        h2 = t11;
        try {
          return e11.apply(this, arguments);
        } finally {
          h2 = i11;
        }
      };
    };
  })(ap)), ah.exports = ap), ah.exports);
  let ag = /* @__PURE__ */ Symbol(), am = /* @__PURE__ */ Symbol(), ax = /ServerSideRendering/.test(window.navigator && window.navigator.userAgent) ? c.useEffect : c.useLayoutEffect, aC = af.unstable_runWithPriority ? (e10) => {
    try {
      af.unstable_runWithPriority(af.unstable_NormalPriority, e10);
    } catch (t10) {
      if ("Not implemented." !== t10.message) throw t10;
      e10();
    }
  } : (e10) => e10(), av = (e10) => e10;
  function ab(e10, t10) {
    let { v: { current: i10 }, n: { current: r10 }, l: n10 } = (0, c.useContext)(e10)[ag], a10 = t10(i10), [o10, s10] = (0, c.useReducer)((e11, n11) => {
      if (!n11) return [i10, a10];
      if ("p" in n11) throw n11.p;
      if (n11.n === r10) return Object.is(e11[1], a10) ? e11 : [i10, a10];
      try {
        if ("v" in n11) {
          if (Object.is(e11[0], n11.v)) return e11;
          let i11 = t10(n11.v);
          return Object.is(e11[1], i11) ? e11 : [n11.v, i11];
        }
      } catch (e12) {
      }
      return [...e11];
    }, [i10, a10]);
    return Object.is(o10[1], a10) || s10(), ax(() => (n10.add(s10), () => {
      n10.delete(s10);
    }), [n10]), o10[1];
  }
  let ay = (e10) => e10 ? Object.values(e10).map((e11) => null == e11 ? void 0 : e11.color).filter((e11) => !!e11) : [], aj = (e10, t10, i10) => {
    if ("graphy" === e10 || "pastel" === e10) return (0, u.getPresetPalette)({ theme: e10, vizType: "bar", colorScheme: i10 }, 10);
    if ("mono" === e10 || "neon" === e10 || "customPalette" === e10) {
      let r10 = "mono" === e10 ? null != t10 ? t10 : "blue" : "neon" === e10 ? null != t10 ? t10 : "cyan" : "customPalette" === e10 && null != t10 ? t10 : "";
      return (0, u.getPresetPalette)({ theme: e10, palette: r10, vizType: "bar", colorScheme: i10 }, 10);
    }
    return (0, u.getPresetPalette)({ theme: "graphy", vizType: "bar", colorScheme: i10 }, 10);
  }, aS = (e10, t10) => "graphy" === t10 && Object.keys(u.GRAPHY_VIZ_COLORS).includes(e10) || "mono" === t10 && Object.keys(u.GRAPHY_VIZ_COLORS).includes(e10) ? u.GRAPHY_VIZ_COLORS[e10] : "pastel" === t10 && Object.keys(u.PASTEL_VIZ_COLORS).includes(e10) ? u.PASTEL_VIZ_COLORS[e10] : null, aw = ({ theme: e10, palette: t10, borderType: i10, colorScheme: r10, seriesConfig: n10, borderColor: a10 }) => {
    if ("solid" === i10) {
      if (a10 && !a10.startsWith("#")) {
        let t11 = aS(a10, e10);
        if (t11) return t11.toUpperCase();
      }
      if (("brandKit" === e10 || "custom" === e10 || "customPalette" === e10) && n10) {
        let e11 = ay(n10)[0];
        if (e11) return e11.toUpperCase();
      }
      let i11 = aj(e10, t10, r10), o10 = 0;
      "mono" === e10 && "light" === r10 && (o10 = Math.max(0, i11.length - 2));
      let s10 = i11[o10];
      if (s10) return s10.toUpperCase();
    }
    if ("gradient" === i10) {
      if (("brandKit" === e10 || "custom" === e10 || "customPalette" === e10) && n10) {
        let e11 = ay(n10)[0];
        if (e11) return e11.toUpperCase();
      }
      let i11 = aj(e10, t10, r10), a11 = 0;
      "mono" === e10 && "light" === r10 && (a11 = Math.max(0, i11.length - 2));
      let o10 = i11[a11];
      if (o10) return o10.toUpperCase();
    }
    if ("preset" === i10) {
      let e11 = u.GRAPHY_GRADIENT_BORDER_STYLES;
      return a10 && e11.includes(a10) ? a10 : e11[0];
    }
    return "custom" === i10 && a10 ? a10 : u.GRAPHY_VIZ_COLORS.purple;
  }, aP = (e10, t10) => !e10 || e10 <= u.ChartBorderStrokeWidth.none ? "none" : "none" === t10 ? "solid" : null != t10 ? t10 : "none", aV = (e10, t10, i10) => {
    var r10;
    switch (e10) {
      case "graphy":
        return [{ value: "graphy", label: "Graphy" }];
      case "mono":
        return u.MONO_PALETTES.map((e11) => ({ value: e11, label: e11 }));
      case "pastel":
        return [{ value: "pastel", label: "Pastel" }];
      case "neon":
        return u.NEON_PALETTES.map((e11) => ({ value: e11, label: e11 }));
      case "customPalette":
        return null != (r10 = null == i10 ? void 0 : i10.map((e11) => ({ value: e11.id, label: e11.name }))) ? r10 : [];
      default:
        return [];
    }
  }, aT = (e10, t10) => {
    var i10, r10;
    if (!(0, u.isSingleMeasureBarChart)(t10)) return false;
    let n10 = null != (i10 = e10.seriesConfig) ? i10 : {}, a10 = Object.keys(n10), o10 = 1 === a10.length && !!(null == (r10 = n10.series1) ? void 0 : r10.color), s10 = 0 === a10.length || Object.values(n10).every((e11) => !(null == e11 ? void 0 : e11.color));
    return o10 || s10;
  }, aA = (e10, t10) => e10.map(({ formattedLabel: e11, symbol: i10 }, r10) => Object.assign({ text: e11, symbol: i10, seriesConfigKey: `series${r10 + 1}` }, t10 ? { initialColor: t10 } : {})), aO = (e10) => e10.map(({ formattedLabel: e11, symbol: t10 }, i10) => ({ text: e11, symbol: t10, seriesConfigKey: `series${i10 + 1}` })), ak = (e10, t10) => e10.reduce((e11, { formattedLabel: i10, seriesKey: r10, symbol: n10 }, a10) => {
    var o10;
    if ([...u.BAR_VIZ_TYPES, ...u.COLUMN_VIZ_TYPES, "line", "areaStacked", "combo"].includes(t10.type)) {
      let a11 = t10.yAxisProperties.findIndex((e12) => e12.key === (0, u.decodeValue)(r10));
      if (-1 !== a11) return e11.push({ text: (null == (o10 = t10.yAxisProperties[a11]) ? void 0 : o10.label) || i10, symbol: n10, seriesConfigKey: `series${a11 + 1}` }), e11;
    }
    return e11.push({ text: i10, symbol: n10, seriesConfigKey: `series${a10 + 1}` }), e11;
  }, []), aL = (e10, t10, i10) => {
    let r10 = e10[t10], n10 = (null != i10 ? i10 : []).map((e11) => null === e11 ? null : "object" == typeof e11 && "value" in e11 ? e11 : { value: e11, label: aM(String(e11)) }).filter(Boolean), a10 = n10.find((e11) => e11.value === r10);
    return { value: r10, options: n10, selectedOption: a10 };
  }, aM = (e10) => e10.replace(/_/g, " ").replace(/^.+$/, (e11) => `${e11.slice(0, 1).toUpperCase()}${e11.slice(1)}`), aD = ({ options: e10, value: t10, onChange: i10 }) => {
    (0, c.useEffect)(() => {
      let [r10] = e10;
      if (t10 || !r10) return;
      let n10 = setTimeout(() => i10(r10.value), 0);
      return () => clearTimeout(n10);
    }, [t10, e10, i10]);
  }, aR = d.z.div`
  width: ${(0, u.space)(4.25)};
  height: ${(0, u.space)(2.5)};
  display: flex;
  align-items: center;
  flex-shrink: 0;
`, aB = d.z.input`
  font-size: 1em;
  appearance: none;
  width: ${(0, u.space)(4.25)};
  height: ${(0, u.space)(1.75)};
  background-color: ${(0, u.themeVar)("grey50")};
  border-radius: ${u.radii.md};
  position: relative;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;
  outline: none;
  border: none;

  &::before {
    content: '';
    position: absolute;
    width: ${(0, u.space)(2.5)};
    height: ${(0, u.space)(2.5)};
    border-radius: 50%;
    top: ${(0, u.space)(-0.375)};
    left: 0;
    transition:
      transform 0.2s ease-in-out,
      background-color 0.2s ease-in-out;
    ${u.darkModeOnly} {
      background-color: ${(0, u.themeVar)("grey0")};
    }
    ${u.lightModeOnly} {
      background-color: ${(0, u.themeVar)("grey95")};
    }
    box-shadow: ${u.elevation.xs};
  }

  &:checked {
    background-color: rgba(66, 205, 105, 0.5);

    &::before {
      background-color: rgba(66, 205, 105, 1);
    }
  }

  &:checked::before {
    transform: translateX(${(0, u.space)(1.75)});
  }
`, aI = { Select: ({ id: e10, options: t10, value: i10, onChange: r10, onBlur: n10, placeholder: a10, isDisabled: o10, isRequired: l10, hasError: d2, isLoading: h2, width: p2, placement: f2, isWithinPortal: g2, "aria-label": m2, "aria-labelledby": x2, renderOption: C2, renderSelectedOption: v2, ref: b2 }) => {
    let y2 = (0, c.useMemo)(() => {
      let e11 = t10.find((e12) => e12.value === i10);
      if (e11) return e11;
      let r11 = String(null != i10 ? i10 : "");
      return { label: r11, value: r11 };
    }, [t10, i10]), j2 = C2 ? (e11) => (0, s.jsx)(u.MenuItem, Object.assign({}, e11.menuItemProps, { children: C2(e11.option) })) : void 0, S2 = (0, c.useCallback)((e11) => null == r10 ? void 0 : r10(e11.value), [r10]);
    return (0, s.jsx)(u.Select, { id: e10, options: t10, value: y2, onChange: S2, onBlur: n10, placeholder: a10, isDisabled: o10, isRequired: l10, hasError: d2, isLoading: h2, width: p2, contextMenuProps: { placement: f2, isWithinPortal: g2 }, "aria-label": m2, "aria-labelledby": x2, renderItem: j2, renderValue: v2, ref: b2 });
  }, Switch: ({ isChecked: e10, onCheckedChange: t10, isInvalid: i10, isDisabled: r10, ariaLabelledBy: n10, ref: a10 }) => (0, s.jsx)(aR, { children: (0, s.jsx)(aB, { type: "checkbox", role: "switch", checked: e10, disabled: r10, "aria-labelledby": n10, "aria-invalid": i10, value: e10 ? "on" : "off", onChange: (e11) => {
    t10 && t10(e11.target.checked);
  }, onKeyDown: (i11) => {
    "Enter" === i11.key && (i11.preventDefault(), t10 && t10(!e10));
  }, ref: a10 }) }) }, a$ = (0, c.createContext)(aI), aE = ({ components: e10, children: t10 }) => {
    let i10 = (0, c.useMemo)(() => Object.assign(Object.assign({}, aI), e10), [e10]);
    return (0, s.jsx)(a$.Provider, { value: i10, children: t10 });
  }, aH = () => (0, c.useContext)(a$), aF = ((t = (0, c.createContext)({ [ag]: { v: { current: null }, n: { current: -1 }, l: /* @__PURE__ */ new Set(), u: (e10) => e10() } }))[am] = t.Provider, i = t.Provider, t.Provider = ({ value: e10, children: t10 }) => {
    let r10 = (0, c.useRef)(e10), n10 = (0, c.useRef)(0), [a10, o10] = (0, c.useState)(null);
    a10 && (a10(e10), o10(null));
    let s10 = (0, c.useRef)();
    if (!s10.current) {
      let e11 = /* @__PURE__ */ new Set();
      s10.current = { [ag]: { v: r10, n: n10, l: e11, u: (t11, i10) => {
        n10.current += 1;
        let r11 = { n: n10.current };
        (null == i10 ? void 0 : i10.suspense) && (r11.n *= -1, r11.p = new Promise((e12) => {
          o10(() => (t12) => {
            r11.v = t12, delete r11.p, e12(t12);
          });
        })), e11.forEach((e12) => e12(r11)), t11();
      } } };
    }
    return ax(() => {
      r10.current = e10, n10.current += 1, aC(() => {
        s10.current[ag].l.forEach((t11) => {
          t11({ n: n10.current, v: e10 });
        });
      });
    }, [e10]), (0, c.createElement)(i, { value: s10.current }, t10);
  }, delete t.Consumer, t), az = (e10) => ab(aF, (t10) => {
    if (!t10) throw Error("Wrap the editor components with a EditorProvider");
    return e10(t10);
  }), a_ = [{ value: u.graphyLightTheme, label: (e10) => e10("editor.graphyDefaults.themeOptions.light"), renderIcon: () => (0, s.jsx)(u.SunIcon, {}) }, { value: u.graphyDarkTheme, label: (e10) => e10("editor.graphyDefaults.themeOptions.dark"), renderIcon: () => (0, s.jsx)(u.MoonIcon, {}) }], aG = d.z.div`
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(1)};
`, aU = (0, c.createContext)(null), aW = () => {
    let e10 = (0, c.useContext)(aU);
    if (!e10) throw Error("useExpandedSection must be used within a PanelAccordionContext");
    return e10;
  }, aZ = d.z.div`
  ${u.resetFontSize}
  user-select: none;
  padding: ${(0, u.space)(0.6)} 0;
`, aN = d.z.div`
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0 0;
  padding: ${(0, u.space)(1)} ${(0, u.space)(0.5)};

  &[data-state='open'] {
    z-index: 2;
  }

  & + & {
    border-top: 1px solid ${(0, u.themeVar)("grey70")};
  }
`, aK = d.z.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${(0, u.space)(1)};
  min-height: ${(0, u.space)(4.5)};
`, aY = d.z.button`
  display: flex;
  flex-direction: row;
  width: 100%;
  align-items: center;
  gap: ${(0, u.space)(1)};
`, aq = d.z.div`
  font: ${ao("fontSectionTitle")};
  flex-grow: 1;
  color: ${(0, u.themeVar)("textPrimary")};
  text-align: start;
`, aX = d.z.div`
  flex-grow: 1;
  flex-shrink: 0;
  pointer-events: none;
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: end;
  align-items: center;
  min-height: ${(0, u.space)(3)};

  & > * {
    pointer-events: all;
  }

  &:empty {
    display: none;
  }
`, aJ = d.z.div`
  display: flex;
  width: ${(0, u.space)(4)};
  height: ${(0, u.space)(4)};
  border-radius: ${u.radii.md};
  justify-content: center;
  align-items: center;

  ${u.darkModeOnly} {
    background-color: ${({ $isOpen: e10 }) => (0, u.themeVar)(e10 ? "grey75" : "grey85")};
  }

  ${u.lightModeOnly} {
    background-color: ${({ $isOpen: e10 }) => (0, u.themeVar)(e10 ? "grey75" : "grey100")};
  }
  transition: background-color 200ms ease-in-out;
`, aQ = d.z.div`
  flex-shrink: 0;
  pointer-events: none;
  width: ${(0, u.space)(2)};
  height: ${(0, u.space)(2)};
  color: ${(0, u.themeVar)("textDisabled")};
  transform: rotate(${({ $isOpen: e10 }) => 90 * !!e10}deg);
  transition: transform 200ms ease-in-out;
`, a0 = (0, d.z)(nQ.div)`
  font: ${ao("fontSectionBody")};
  color: ${(0, u.themeVar)("textPrimary")};
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(1)};
`, a1 = d.z.div`
  &[data-state='open'] {
    margin-top: ${(0, u.space)(1.2)};
  }

  overflow-y: auto;
  ${({ $isAnimating: e10 }) => e10 && d.m`
      ${a0} {
        /* We want to only clip the content while it's animating. */
        pointer-events: none;
        overflow: hidden;
      }
    `}
`;
  d.z.div`
  height: ${(0, u.space)(1)};
`;
  let a2 = { initial: { height: 0, opacity: 0, filter: "blur(3px)" }, animate: { height: "auto", opacity: 1, filter: "blur(0px)" }, exit: { height: 0, opacity: 0, filter: "blur(3px)" }, transition: { type: "spring", stiffness: 1500, damping: 115, mass: 2.5 } }, a3 = { Root: ({ children: e10, defaultExpanded: t10 }) => {
    let [i10, r10] = (0, c.useState)(null != t10 ? t10 : ""), n10 = (0, c.useMemo)(() => ({ expandedSection: i10, expandSection: r10, collapseAllSections: () => r10("") }), [i10]);
    return (0, s.jsx)(tg, { reducedMotion: "user", children: (0, s.jsx)(aU.Provider, { value: n10, children: (0, s.jsx)(aZ, { as: ep.Root, type: "single", value: i10, onValueChange: r10, collapsible: true, orientation: "vertical", defaultValue: t10, children: e10 }) }) });
  }, Section: ({ children: e10, title: t10, layout: i10 = "fixed", preview: r10, paywallContent: n10 }) => {
    let a10 = (0, l.W)(), { expandedSection: o10 } = aW(), d2 = o10 === t10, [h2, p2] = (0, c.useState)(false);
    switch (i10) {
      case "fixed":
        return (0, s.jsxs)(aN, { children: [(0, s.jsxs)(aK, { children: [(0, s.jsx)(aq, { children: t10 }), (0, s.jsx)(aX, { children: r10 })] }), (0, s.jsx)(a0, { children: e10 }), n10] });
      case "collapsible":
        return (0, s.jsxs)(aN, { as: ef.Item, value: t10, children: [(0, s.jsx)(eg.Header, { asChild: true, children: (0, s.jsx)(aK, { children: (0, s.jsxs)(aY, { as: em.Trigger, "aria-label": a10("editor.accessibility.toggleSection", { title: t10 }), children: [(0, s.jsx)(aq, { children: t10 }), (0, s.jsx)(aX, { children: r10 }), (0, s.jsx)(aJ, { $isOpen: d2, children: (0, s.jsx)(aQ, { $isOpen: d2, children: (0, s.jsx)(u.CaretRightIcon, {}) }) })] }) }) }), (0, s.jsx)(a1, { as: ex.Content, $isAnimating: h2, forceMount: true, children: (0, s.jsx)(n7, { initial: false, children: d2 && (0, s.jsx)(a0, Object.assign({}, a2, { onAnimationStart: () => p2(true), onAnimationComplete: () => p2(false), children: e10 })) }) }), n10] });
      case "inline":
        return (0, s.jsxs)(aN, { children: [(0, s.jsxs)(aK, { children: [(0, s.jsx)(aq, { children: t10 }), (0, s.jsx)(aX, { children: null != r10 ? r10 : e10 })] }), r10 && (0, s.jsx)(a0, { children: e10 }), n10] });
    }
  }, Controls: aG }, a5 = ({ title: e10, isDisabled: t10, isChecked: i10, onToggle: r10, children: n10, paywallContent: a10, sectionProps: o10 }) => {
    let { expandedSection: l10, expandSection: u2, collapseAllSections: d2 } = aW(), { Switch: h2 } = aH(), p2 = (0, c.useRef)(i10);
    return (0, c.useEffect)(() => {
      p2.current !== i10 && (i10 ? u2(e10) : l10 === e10 && d2()), l10 !== e10 || i10 || r10(!p2.current), p2.current = i10;
    }, [d2, l10, e10, i10, u2, r10]), (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: e10, preview: (0, s.jsx)(h2, { isChecked: i10, onCheckedChange: r10, isDisabled: t10 }), paywallContent: a10 }, o10, { children: n10 }));
  };
  (0, u.spaceToPx)(5), (0, u.spaceToPx)(2);
  let a4 = (0, c.createContext)(null), a8 = (0, u.createNonNullableContextHook)(a4, "ChartDimensionsProvider"), a9 = d.z.div`
  ${u.resetFontSize}
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: ${(0, u.space)(1)};
`, a6 = d.z.label`
  font: ${ao("fontControlLabel")};
  color: ${(0, u.themeVar)("textSecondary")};
  cursor: pointer;
  width: 100%;
`, a7 = d.z.div`
  ${u.resetFontSize}
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(1)};
`, oe = d.z.div`
  ${u.resetFontSize}
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  ${a6} {
    min-height: ${(0, u.space)(3.4)};
    line-height: ${(0, u.space)(3.4)};
  }
`, ot = d.z.div`
  ${u.resetFontSize}
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(1)};
`;
  d.z.div`
  font: ${ao("fontSectionTitle")};
`;
  let oi = { Grid: a9, List: a7, Label: a6, Row: oe, Stack: ot }, or = d.z.div`
  position: relative;
`, on = d.z.div`
  font: ${ao("fontInputUnit")};
  color: ${(0, u.themeVar)("textDisabled")};
`, oa = d.z.span`
  font: ${ao("fontInlineError")};
  position: absolute;
  left: 50%;
  bottom: ${(0, u.space)(-0.25)};
  transform: translateX(-50%) translateY(100%);
  color: ${(0, u.themeVar)("alert")};
`, oo = () => {
    let e10 = (0, l.W)(), { chartWidth: t10, chartHeight: i10, setChartSize: r10 } = a8(), [n10, a10] = (0, c.useState)(t10), [o10, d2] = (0, c.useState)(i10);
    (0, c.useEffect)(() => {
      a10(Math.round(t10));
    }, [t10]), (0, c.useEffect)(() => {
      d2(Math.round(i10));
    }, [i10]);
    let h2 = n10 > 1500 ? e10("editor.sizePanel.validation.maxSizeError", { max: 1500 }) : n10 < 400 ? e10("editor.sizePanel.validation.minSizeError", { min: 400 }) : null, p2 = o10 > 960 ? e10("editor.sizePanel.validation.maxSizeError", { max: 960 }) : o10 < 400 ? e10("editor.sizePanel.validation.minSizeError", { min: 400 }) : null;
    return (0, s.jsxs)(oi.Grid, { children: [(0, s.jsxs)(or, { children: [(0, s.jsx)(u.Input, { type: "number", value: n10, onChange: (e11) => {
      a10(os(e11.target.value, u.DEFAULT_CHART_SIZE.width));
    }, onBlur: () => {
      let e11 = Math.min(1500, Math.max(400, n10));
      r10(e11, i10), a10(e11);
    }, variant: "grey80", iconAfter: (0, s.jsx)(on, { children: e10("editor.sizePanel.inputs.unitLabel") }), hasError: !!h2 }), h2 && (0, s.jsx)(oa, { children: h2 })] }), (0, s.jsxs)(or, { children: [(0, s.jsx)(u.Input, { type: "number", value: o10, onChange: (e11) => {
      d2(os(e11.target.value, u.DEFAULT_CHART_SIZE.height));
    }, onBlur: () => {
      let e11 = Math.min(960, Math.max(400, o10));
      r10(t10, e11), d2(e11);
    }, variant: "grey80", iconAfter: (0, s.jsx)(on, { children: e10("editor.sizePanel.inputs.unitLabel") }), hasError: !!p2 }), p2 && (0, s.jsx)(oa, { children: p2 })] })] });
  }, os = (e10, t10) => {
    let i10 = Number.parseInt(e10);
    return Number.isNaN(i10) ? t10 : i10;
  }, ol = (e10) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "fixed", title: t10("editor.sizePanel.customSizeSection.title") }, e10, { children: (0, s.jsx)(oo, {}) }));
  }, oc = d.z.div`
  ${u.resetFontSize}
`, ou = d.z.span`
  font: ${(0, u.themeVar)("fontMenuItemLabel")};
`, od = d.z.span`
  font: ${(0, u.themeVar)("fontMenuItemLabelSecondary")};
  margin-left: ${(0, u.space)(1)};
  color: ${(0, u.themeVar)("textSecondary")};
`, oh = ({ Icon: e10, label: t10, width: i10, height: r10, aspectRatio: n10, onClick: a10 }) => (0, s.jsxs)(u.Row, { isInteractive: true, hasSpacing: false, gap: "md", onClick: () => null == a10 ? void 0 : a10(i10, r10), children: [(0, s.jsx)(u.RowIcon, { icon: (0, s.jsx)(e10, { variant: "secondary" }) }), (0, s.jsx)(u.RowLabel, { label: (0, s.jsxs)(oc, { children: [(0, s.jsx)(ou, { children: t10 }), (0, s.jsx)(od, { children: n10 })] }) })] }), op = d.z.div`
  margin: 0 -4px -8px -4px;
`, of = () => {
    let e10 = (0, l.W)(), { setChartSize: t10 } = a8();
    return (0, s.jsxs)(op, { children: [(0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.googleSlides"), width: 960, height: 540, aspectRatio: "16:9", Icon: u.GoogleSlidesIcon }), (0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.webEmail"), width: 900, height: 600, aspectRatio: "3:2", Icon: u.LandscapeIcon }), (0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.linkedIn"), width: 900, height: 471, aspectRatio: "1.91:1", Icon: u.LinkedInIcon }), (0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.instagram"), width: 540, height: 540, aspectRatio: "1:1", Icon: u.InstagramIcon }), (0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.tiktok"), width: 540, height: 960, aspectRatio: "9:16", Icon: u.TiktokIcon }), (0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.twitter"), width: 800, height: 450, aspectRatio: "16:9", Icon: u.XIcon }), (0, s.jsx)(oh, { onClick: t10, label: e10("editor.sizePanel.presets.mobile"), width: 540, height: 960, aspectRatio: "9:16", Icon: u.PortraitIcon })] });
  }, og = (e10) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "fixed", title: t10("editor.sizePanel.presetsSection.title") }, e10, { children: (0, s.jsx)(of, {}) }));
  }, om = () => {
    var e10;
    let { defaultLegendPosition: t10 } = (0, u.useChartInfo)();
    return "right" !== (null != (e10 = (0, u.useGraphState)((e11) => e11.computedConfig.legendPosition)) ? e10 : t10);
  }, ox = { default: d.m`
    --tab-buttons-border: solid 1px ${(0, u.themeVar)("grey60")};
    --tab-buttons-background-color: transparent;
    --tab-buttons-indicator-border-size: 1px;
  `, alternate: d.m`
    --tab-buttons-background-color: ${(0, u.themeVar)("grey80")};
    --tab-buttons-indicator-border-size: 1px;
  `, simple: d.m`
    --tab-buttons-border: solid 0px ${(0, u.themeVar)("grey60")};
    --tab-buttons-background-color: transparent;
    --tab-buttons-indicator-border-size: 1px;
    --tab-buttons-display: grid;
    --tab-buttons-grid-template-columns: repeat(8, minmax(0, 1fr));
  ` }, oC = (0, d.z)(eI.Root)`
  ${u.resetFontSize}
  --tab-buttons-border-radius: ${u.radii.md};
  --tab-buttons-display: ${({ $shouldFillContainer: e10 }) => e10 ? "flex" : "inline-flex"};
  ${({ $variant: e10 }) => ox[e10]};
  user-select: none;
  display: var(--tab-buttons-display);
  background-color: var(--tab-buttons-background-color);
  border-radius: var(--tab-buttons-border-radius);
  border: var(--tab-buttons-border);
  align-items: center;
  width: 100%;

  ${({ $isDisabled: e10 }) => e10 && d.m`
      pointer-events: none;
      opacity: 0.5;
    `};
`, ov = (0, d.z)(e$.Item)`
  border-radius: var(--tab-buttons-border-radius);
  flex-grow: 1;
  flex-shrink: 0;
  flex-basis: 0;
  position: relative;
  transition: color ${u.transitions.subtle};
  min-height: 3.4em;
  &[data-state='off'] {
    color: ${(0, u.themeVar)("textDisabled")};
    &:hover {
      color: ${(0, u.themeVar)("textPrimary")};
    }
  }
  &[data-state='on'] {
    color: ${(0, u.themeVar)("textPrimary")};
  }
`, ob = d.z.div`
  padding: 0.8em 0.6em;
  align-items: center;
  justify-content: center;
  display: flex;
  flex-direction: ${({ $layout: e10 }) => "inline" === e10 ? "row" : "column"};
  gap: 0.6em;
  z-index: 2;
  position: relative;
`, oy = d.z.div`
  font: ${ao("fontTabButtonLabel")};
  justify-content: center;
  display: flex;
`, oj = d.z.div`
  height: 100%;
  width: 100%;
  padding: var(--tab-buttons-indicator-border-size);
  border-radius: inherit;
  background: ${(0, u.themeVar)("greyGradient80")};
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  &:before {
    display: block;
    content: '';
    width: 100%;
    height: 100%;
    border-radius: inherit;

    ${u.darkModeOnly} {
      background: ${(0, u.themeVar)("grey70")};
    }

    ${u.lightModeOnly} {
      background: ${(0, u.themeVar)("grey100")};
    }
  }
`, oS = d.z.button`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  padding: 0 0.6em;
  color: ${(0, u.themeVar)("textSecondary")};
  transition: color ${u.transitions.subtle};
  &:hover {
    color: ${(0, u.themeVar)("textPrimary")};
  }
  &:first-child {
    padding-right: 0;
  }
  &:last-child {
    padding-left: 0;
  }
`, ow = d.z.div`
  flex: 1 1 auto;
  display: var(--tab-buttons-display);
  grid-template-columns: var(--tab-buttons-grid-template-columns);
`, oP = d.z.div`
  position: absolute;
  top: -0.5em;
  right: 0.5em;
`, oV = (e10) => {
    var t10, { variant: i10 = "default", buttons: r10, value: n10, onChange: a10, itemLayout: l10 = "inline", shouldFillContainer: d2 = true, isDisabled: h2 = false } = e10, p2 = (0, o.z)(e10, ["variant", "buttons", "value", "onChange", "itemLayout", "shouldFillContainer", "isDisabled"]);
    let f2 = r10.reduce((e11, t11) => (Array.isArray(t11) ? e11.push(t11) : (e11[0] = e11[0] || [], e11[0].push(t11)), e11), []), m2 = f2.findIndex((e11) => e11.some((e12) => e12.value === n10)), [x2, C2] = (0, c.useState)(-1 !== m2 ? m2 : 0), v2 = f2.length > 1;
    return (0, s.jsx)(g.f.Provider, { children: (0, s.jsxs)(oC, Object.assign({}, p2, { type: "single", value: n10, onValueChange: (e11) => {
      "" === e11 || h2 || a10(e11);
    }, $shouldFillContainer: d2, $variant: i10, $isDisabled: h2, children: [v2 ? (0, s.jsx)(oS, { onClick: () => C2(0 === x2 ? f2.length - 1 : x2 - 1), children: (0, s.jsx)(u.CaretLeftIcon, {}) }) : null, (0, s.jsx)(ow, { children: null == (t10 = f2[x2]) ? void 0 : t10.map((e11) => {
      var t11, i11;
      let r11 = void 0 !== n10 && e11.value === n10, a11 = null != (t11 = e11.label) ? t11 : e11.tooltip;
      return (0, s.jsx)(u.Tooltip, { label: e11.tooltip, side: "bottom", isDisabled: !e11.tooltip, children: (0, s.jsxs)(ov, { value: e11.value, "aria-label": "string" == typeof a11 ? a11 : void 0, children: [r11 ? (0, s.jsx)(oj, {}) : null, (0, s.jsxs)(ob, { $layout: l10, children: [null == (i11 = e11.renderIcon) ? void 0 : i11.call(e11), e11.label && (0, s.jsx)(oy, { children: e11.label }), e11.renderBadge ? (0, s.jsx)(oP, { children: e11.renderBadge() }) : null] })] }) }, e11.value);
    }) }), v2 ? (0, s.jsx)(oS, { onClick: () => C2((x2 + 1) % f2.length), children: (0, s.jsx)(u.CaretRightIcon, {}) }) : null] })) });
  }, oT = (e10) => {
    let t10 = Number.parseFloat(e10);
    return Number.isFinite(t10) ? t10 : null;
  }, oA = (e10) => null === e10 ? "" : String(e10), oO = ({ value: e10, onChange: t10 }) => {
    let [i10, r10] = (0, c.useState)(() => oA(e10));
    (0, c.useEffect)(() => {
      r10((t11) => oT(t11) === e10 ? t11 : oA(e10));
    }, [e10]);
    let n10 = oT(i10), a10 = (0, c.useCallback)(() => {
      null !== n10 && n10 !== e10 && t10(n10);
    }, [t10, n10, e10]), o10 = (0, u.useDebouncedCallback)(a10, 300), l10 = (0, c.useCallback)((e11) => {
      r10(e11), o10();
    }, [o10]), d2 = (0, c.useCallback)((e11) => {
      "Enter" === e11.key ? a10() : null === n10 || "ArrowUp" !== e11.key && "ArrowDown" !== e11.key || (e11.preventDefault(), l10(String(n10 + ("ArrowUp" === e11.key ? 1 : -1))));
    }, [a10, n10, l10]);
    return (0, s.jsx)(u.Input, { autoFocus: true, type: "text", inputMode: "decimal", variant: "grey80", value: i10, onChange: (e11) => l10(e11.target.value), onBlur: a10, onKeyDown: d2, hasError: null === n10 });
  }, ok = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.customYAxisEndAt), r10 = "number" == typeof i10 ? "custom" : "auto", { yDomain: n10 } = (0, u.useChartInfo)(), a10 = [{ label: e10("editor.axesPanel.endAt.auto"), value: "auto" }, { label: e10("editor.axesPanel.endAt.custom"), value: "custom" }], o10 = (0, c.useCallback)((e11) => {
      if ("custom" === e11) {
        let e12 = "number" == typeof n10[1] ? n10[1] : 0, i11 = Math.pow(10, Math.floor(Math.log10(e12 || 1)));
        e12 = Math.ceil(e12 / i11) * i11, t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { customYAxisEndAt: e12 }) }));
      } else t10((e12) => ({ visualisationConfig: Object.assign(Object.assign({}, e12.visualisationConfig), { customYAxisEndAt: null }) }));
    }, [t10, n10]), d2 = (0, c.useCallback)((e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { customYAxisEndAt: e11 }) }));
    }, [t10]);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.axesPanel.controls.endAt") }), (0, s.jsx)(oV, { variant: "alternate", buttons: a10, value: r10, onChange: o10 })] }), "custom" === r10 && (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.axesPanel.controls.value") }), (0, s.jsx)(oO, { value: i10, onChange: d2 })] })] });
  }, oL = d.z.div`
  display: inline-flex;
  align-items: center;
  gap: ${(0, u.space)(1.5)};
  width: 100%;
  height: 100%;
  min-height: ${(0, u.space)(4)};

  ${({ $shouldFitContainer: e10 }) => e10 && d.m`
      width: 100%;
      justify-content: space-between;
    `};
`, oM = d.z.div`
  user-select: none;
  flex-grow: 1;
  gap: ${(0, u.space)(1)};
  cursor: pointer;
`, oD = d.z.label`
  flex-grow: 1;
  display: flex;
  flex-direction: row;
  gap: ${(0, u.space)(1)};
  align-items: center;
  color: ${({ $hasError: e10 }) => (0, u.themeVar)(e10 ? "alert" : "textPrimary")};
  opacity: ${({ $isDisabled: e10 }) => e10 ? 0.5 : 1};
  cursor: pointer;
`, oR = d.z.span`
  font: ${ao("fontSwitchLabel")};
  color: ${(0, u.themeVar)("textSecondary")};
  height: ${(0, u.space)(3.4)};
  line-height: ${(0, u.space)(3.4)};
`, oB = ({ label: e10, labelContentAfter: t10, icon: i10, shouldFitContainer: r10 = false, hasError: n10, isDisabled: a10, onChange: o10, value: l10 }) => {
    let { Switch: u2 } = aH(), d2 = (0, c.useId)();
    return (0, s.jsxs)(oL, { $shouldFitContainer: r10, children: [e10 && (0, s.jsxs)(oM, { children: [(0, s.jsxs)(oD, { id: d2, $hasError: n10, $isDisabled: a10, onClick: () => {
      if (!a10) return null == o10 ? void 0 : o10(!l10);
    }, children: [i10, (0, s.jsx)(oR, { children: e10 })] }), t10] }), (0, s.jsx)(u2, { ariaLabelledBy: d2, isChecked: l10, onCheckedChange: o10, isDisabled: a10, isInvalid: n10 })] });
  }, oI = (e10) => {
    let t10 = (0, l.W)(), { axis: i10 = "y" } = e10, r10 = "x" === i10 ? "xAxisLabelsMode" : "yAxisLabelsMode", n10 = (0, u.useGraphState)((e11) => e11.computedConfig[r10]), a10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => {
      a10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { [r10]: e11 }) }));
    }, value: n10, buttons: [{ label: t10("editor.axesPanel.labelMode.auto"), value: "auto" }, { label: t10("editor.axesPanel.labelMode.edges"), value: "edges" }] });
  }, o$ = (e10) => {
    let t10 = "main" === e10.axis ? "hideMainAxis" : "hideCrossAxis", i10 = (0, u.useGraphState)((e11) => e11.computedConfig[t10]), r10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { value: !i10, label: e10.label, onChange: (e11) => {
      r10((i11) => ({ visualisationConfig: Object.assign(Object.assign({}, i11.visualisationConfig), { [t10]: !e11 }) }));
    } }) });
  }, oE = ({ trueLabel: e10 = "Left", falseLabel: t10 = "Right", reverseOptions: i10 }) => {
    let r10 = (0, u.useGraphState)((e11) => e11.computedConfig.reverseCrossAxisPosition), n10 = (0, u.useUpdateGraphConfig)(), a10 = [{ label: e10, value: "true" }, { label: t10, value: "false" }];
    return i10 && (a10 = a10.reverse()), (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => {
      n10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { reverseCrossAxisPosition: "true" === e11 }) }));
    }, value: r10 ? "true" : "false", buttons: a10 });
  }, oH = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.comboPlotAxisCount), i10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { comboPlotAxisCount: e11 }) }));
    }, value: t10, buttons: [{ label: e10("editor.axesPanel.axisCount.single"), value: "single" }, { label: e10("editor.axesPanel.axisCount.double"), value: "double" }] });
  }, oF = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), r10 = u.BAR_VIZ_TYPES.includes(i10), n10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), a10 = om(), o10 = n10 && a10;
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), n10 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }), o10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, { trueLabel: t10(r10 ? "editor.axesPanel.position.top" : "editor.axesPanel.position.left"), falseLabel: t10(r10 ? "editor.axesPanel.position.bottom" : "editor.axesPanel.position.right") })] }) : null] }), (0, s.jsx)(ok, {})] });
  } }, oz = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.shouldStartFromZero), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.customYAxisStartFrom), n10 = "number" == typeof r10, a10 = [{ label: e10("editor.axesPanel.startFrom.auto"), value: "auto" }, { label: e10("editor.axesPanel.startFrom.zero"), value: "zero" }, { label: e10("editor.axesPanel.startFrom.custom"), value: "custom" }], o10 = (0, c.useCallback)((e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { customYAxisStartFrom: "custom" === e11 ? 0 : null, shouldStartFromZero: "zero" === e11 }) }));
    }, [t10]), d2 = (0, c.useCallback)((e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { customYAxisStartFrom: e11 }) }));
    }, [t10]);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.axesPanel.controls.startFrom") }), (0, s.jsx)(oV, { variant: "alternate", buttons: a10, value: n10 ? "custom" : i10 ? "zero" : "auto", onChange: o10 })] }), n10 && (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.axesPanel.controls.value") }), (0, s.jsx)(oO, { value: r10, onChange: d2 })] })] });
  }, o_ = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), r10 = om() && i10;
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }), r10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, {})] }) : null, (0, s.jsx)(oz, {}), (0, s.jsx)(ok, {})] });
  } }, oG = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), r10 = (0, u.useGraphState)((e11) => "single" === e11.computedConfig.comboPlotAxisCount);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.numberOfAxes") }), (0, s.jsx)(oH, {})] }), (0, s.jsx)(o$, { axis: "cross", label: e10 }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }), i10 ? (0, s.jsxs)(oi.Row, r10 ? { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, { trueLabel: t10("editor.axesPanel.position.right"), falseLabel: t10("editor.axesPanel.position.left"), reverseOptions: true })] } : { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.reverse") }), (0, s.jsx)(oE, { trueLabel: t10("editor.axesPanel.yesNo.yes"), falseLabel: t10("editor.axesPanel.yesNo.no"), reverseOptions: true })] }) : null] });
  } }, oU = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }), i10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, {})] }) : null] });
  } }, oW = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), i10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, { reverseOptions: true, trueLabel: t10("editor.axesPanel.position.right"), falseLabel: t10("editor.axesPanel.position.left") })] }) : null] });
  } }, oZ = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.useLogScale), i10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { useLogScale: "logarithmic" === e11 }) }));
    }, value: t10 ? "logarithmic" : "auto", buttons: [{ label: e10("editor.axesPanel.scale.auto"), value: "auto" }, { label: e10("editor.axesPanel.scale.log"), value: "logarithmic" }] });
  }, oN = () => {
    let e10 = (0, l.W)();
    return (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.axesPanel.controls.scale") }), (0, s.jsx)(oZ, {})] });
  }, oK = { MainAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideMainAxis);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "main", label: e10 }), i10 && (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, { axis: "x" })] })] });
  }, CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.useLogScale), n10 = om() && i10;
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), i10 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, { axis: "y" })] }), n10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, {})] }) : null] }), (0, s.jsx)(oN, {}), r10 ? null : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(oz, {}), (0, s.jsx)(ok, {})] })] });
  } }, oY = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), r10 = om();
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), i10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }) : null, i10 && r10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, { trueLabel: t10("editor.axesPanel.position.left"), falseLabel: t10("editor.axesPanel.position.right") })] }) : null] });
  } }, oq = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), r10 = om() && i10;
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }), r10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, {})] }) : null, (0, s.jsx)(oz, {}), (0, s.jsx)(ok, {})] });
  } }, oX = { MainAxisControls: ({ title: e10 }) => (0, s.jsx)(o$, { axis: "main", label: e10 }), CrossAxisControls: ({ title: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => !e11.computedConfig.hideCrossAxis), r10 = om() && i10;
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(o$, { axis: "cross", label: e10 }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.labels") }), (0, s.jsx)(oI, {})] }), r10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.axesPanel.controls.position") }), (0, s.jsx)(oE, {})] }) : null] });
  } };
  function oJ(e10) {
    switch (e10) {
      case "bar":
      case "barStacked":
      case "barStackedFill":
      case "column":
      case "columnStacked":
      case "columnStackedFill":
        return oF;
      case "line":
      case "areaStacked":
        return oK;
      case "combo":
        return oG;
      case "funnel":
        return oU;
      case "heatmap":
        return oW;
      case "scatter":
        return oq;
      case "bubble":
        return o_;
      case "waterfall":
        return oX;
      case "mekko":
        return oY;
      default:
        return null;
    }
  }
  let oQ = () => {
    let e10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), t10 = u.BAR_VIZ_TYPES.includes(e10), i10 = oJ(e10);
    return null === i10 ? null : (0, s.jsx)(a3.Section, { layout: "collapsible", title: t10 ? "Horizontal axis" : "Vertical axis", children: (0, s.jsx)(oi.List, { children: (0, s.jsx)(i10.CrossAxisControls, { title: "Visible" }) }) });
  }, o0 = d.z.div`
  ${u.resetFontSize}
  display: flex;
  align-items: center;
  gap: ${(0, u.space)(2)};
  width: 100%;
  margin-bottom: ${(0, u.space)(0.25)};
`, o1 = d.z.input`
  width: ${(0, u.space)(8)};
  height: ${(0, u.space)(4)};
  padding: ${(0, u.space)(1)} ${(0, u.space)(2)};
  text-align: center;

  border: 1px solid ${(0, u.themeVar)("grey70")};
  border-radius: ${u.radii.md};
  background-color: ${(0, u.themeVar)("grey90")};

  outline: none;

  &:focus {
    outline: none;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Remove number input spinner buttons */
  appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    appearance: none;
    margin: 0;
  }
`, o2 = d.z.div`
  /* CSS variables for customization */
  ${u.darkModeOnly} {
    --track-color: ${(0, u.themeVar)("grey80")};
    --fill-color: ${(0, u.themeVar)("grey60")};
    --thumb-color: ${(0, u.themeVar)("grey0")};
  }
  ${u.lightModeOnly} {
    --track-color: ${(0, u.themeVar)("grey80")};
    --fill-color: ${(0, u.themeVar)("white")};
    --thumb-color: ${(0, u.themeVar)("grey60")};
  }
  --track-height: ${(0, u.space)(4)};
  --thumb-width: ${(0, u.space)(1.25)};
  --thumb-height: ${(0, u.space)(4)};
  --border-radius: ${u.radii.md};

  position: relative;
  flex: 1;
  height: var(--track-height);
`, o3 = d.z.progress`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--track-height);
  -webkit-appearance: none;
  appearance: none;
  border: none;
  border-radius: var(--border-radius);
  overflow: hidden;
  pointer-events: none;
  box-shadow: ${u.elevation.xs};

  /* WebKit/Blink */
  &::-webkit-progress-bar {
    background: var(--track-color);
  }

  &::-webkit-progress-value {
    background: var(--fill-color);
  }

  /* Firefox */
  &::-moz-progress-bar {
    background: var(--fill-color);
  }

  /* Fallback for Firefox background */
  background: var(--track-color);
`, o5 = d.z.input`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--track-height);
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  cursor: pointer;
  margin: 0;

  &:active {
    cursor: grabbing;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* WebKit - transparent track, visible thumb */
  &::-webkit-slider-runnable-track {
    -webkit-appearance: none;
    background: transparent;
    height: var(--track-height);
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: var(--thumb-width);
    height: var(--thumb-height);
    background: var(--thumb-color);
    border-radius: var(--border-radius);
    cursor: grab;
    border: none;
    box-shadow: ${u.elevation.xs};
  }

  &:active::-webkit-slider-thumb {
    cursor: grabbing;
    box-shadow: ${u.elevation.xs};
  }

  /* Firefox - transparent track, visible thumb */
  &::-moz-range-track {
    background: transparent;
    height: var(--track-height);
    border: none;
  }

  &::-moz-range-thumb {
    width: var(--thumb-width);
    height: var(--thumb-height);
    background: var(--thumb-color);
    border-radius: var(--border-radius);
    cursor: grab;
    border: none;
    box-shadow: ${u.elevation.xs};
  }

  &:active::-moz-range-thumb {
    cursor: grabbing;
  }
`;
  d.z.span`
  min-width: ${(0, u.space)(2)};
  text-align: right;
`;
  let o4 = (e10) => {
    var { value: t10, onChange: i10, id: r10, min: n10 = 0, max: a10 = 100, step: l10 = 1, showNumberInput: d2 = true } = e10, h2 = (0, o.z)(e10, ["value", "onChange", "id", "min", "max", "step", "showNumberInput"]);
    let [p2, f2] = (0, c.useState)(t10), g2 = (0, u.useDebouncedCallback)(i10, 200), m2 = (e11) => {
      let t11 = Number(e11.target.value);
      f2(t11), g2(t11);
    }, x2 = null != r10 ? r10 : Date.now(), C2 = p2 - n10, v2 = a10 - n10;
    return (0, s.jsxs)(o0, { children: [d2 ? (0, s.jsx)(o1, Object.assign({ id: `${x2}-number`, name: `${x2}-number`, type: "number", min: n10, max: a10, step: l10, value: p2, onChange: m2 }, h2)) : null, (0, s.jsxs)(o2, { children: [(0, s.jsx)(o3, { value: C2, max: v2 }), (0, s.jsx)(o5, Object.assign({ id: `${x2}-range`, name: `${x2}-range`, type: "range", min: n10, max: a10, step: l10, value: p2, onChange: m2 }, h2))] })] });
  }, o8 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.barWidth), r10 = "number" == typeof i10, n10 = (e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { barWidth: e11 }) }));
    };
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.barWidth.label") }), (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => n10("custom" === e11 ? 0.8 : null), value: r10 ? "custom" : "auto", buttons: [{ label: e10("editor.graphPanel.numberFormat.options.auto"), value: "auto" }, { label: e10("editor.graphPanel.numberFormat.options.custom"), value: "custom" }] })] }), r10 ? (0, s.jsx)(oi.Row, { children: (0, s.jsx)(o4, { value: i10, min: 0.05, max: 1, step: 0.05, showNumberInput: false, onChange: (e11) => n10(e11) }) }) : null] });
  }, o9 = d.z.button`
  ${u.resetFontSize}
  height: ${(0, u.space)(8.5)};
  background: ${(0, u.themeVar)("grey80")};
  border-radius: ${u.radii.md};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: ${(0, u.themeVar)("textSecondary")};
  width: 100%;

  &:hover {
    color: ${(0, u.themeVar)("textPrimary")};
  }
`, o6 = d.z.div`
  display: flex;
`, o7 = d.z.div`
  font: ${ao("fontAnnotationButton")};
`, se = ({ onClick: e10, icon: t10, label: i10 }) => (0, s.jsxs)(o9, { onClick: e10, children: [(0, s.jsx)(o6, { children: t10 }), (0, s.jsx)(o7, { children: i10 })] }), st = () => {
    let e10 = (0, l.W)(), { annotationsAddonRef: t10 } = (0, u.useAddonManager)();
    return (0, s.jsx)(se, { onClick: () => {
      var e11;
      let i10 = Math.random() * Math.PI * 2;
      null == (e11 = t10.current) || e11.addArrow(0.5, 0.5, i10);
    }, icon: (0, s.jsx)(u.ArrowDuoToneIcon, { size: "xl" }), label: e10("editor.annotatePanel.callOutSection.arrow") });
  }, si = [...u.BAR_VIZ_TYPES, ...u.COLUMN_VIZ_TYPES, "line", "areaStacked", "combo", "funnel", "waterfall"], sr = () => {
    let e10 = (0, l.W)(), { annotationsAddonRef: t10 } = (0, u.useAddonManager)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type);
    if (si.includes(i10)) return (0, s.jsx)(se, { onClick: () => {
      var e11;
      return null == (e11 = t10.current) ? void 0 : e11.addDifferenceArrow();
    }, icon: (0, s.jsx)(u.DifferenceArrowsDuoToneIcon, { size: "xl" }), label: e10("editor.annotatePanel.callOutSection.differenceArrows") });
  }, sn = () => {
    let e10 = (0, l.W)(), { annotationsAddonRef: t10 } = (0, u.useAddonManager)();
    return (0, s.jsx)(se, { onClick: () => {
      var e11;
      null == (e11 = t10.current) || e11.addShape();
    }, icon: (0, s.jsx)(u.SquareDuoToneIcon, { size: "xl" }), label: e10("editor.annotatePanel.callOutSection.box") });
  }, sa = () => {
    let e10 = (0, l.W)(), { annotationsAddonRef: t10 } = (0, u.useAddonManager)();
    return (0, s.jsx)(se, { onClick: () => {
      var i10;
      return null == (i10 = t10.current) ? void 0 : i10.addText(0.5, 0.5, e10("editor.annotatePanel.callOutSection.text"));
    }, icon: (0, s.jsx)(u.TextDuoToneIcon, { size: "xl" }), label: e10("editor.annotatePanel.callOutSection.text") });
  }, so = (e10) => {
    var { hiddenButtons: t10 = [] } = e10, i10 = (0, o.z)(e10, ["hiddenButtons"]);
    let r10 = (0, l.W)();
    return (0, s.jsx)(a3.Section, Object.assign({ title: r10("editor.annotatePanel.callOutSection.title") }, i10, { children: (0, s.jsxs)(oi.Grid, { children: [!t10.includes("text") && (0, s.jsx)(sa, {}), !t10.includes("arrow") && (0, s.jsx)(st, {}), !t10.includes("shape") && (0, s.jsx)(sn, {}), !t10.includes("differenceArrows") && (0, s.jsx)(sr, {})] }) }));
  }, ss = d.z.div`
  width: 16px;
  height: 16px;
  border-radius: 5px;
  opacity: 0.33;
`, sl = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.appearance.highlightStyle) ? t11 : u.DefaultHighlightStyle;
    }), i10 = (0, u.useGraphState)((e11) => e11.vizPalette), r10 = (0, u.useUpdateGraphConfig)(), n10 = (0, u.useTheme)();
    return (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => {
      r10((t11) => ({ customAppearanceConfig: Object.assign(Object.assign({}, t11.customAppearanceConfig), { highlightStyle: e11 }) }));
    }, value: t10, buttons: [{ label: e10("editor.highlighting.highlightStyle.tint"), value: "fade-color", renderIcon: () => (0, s.jsx)(ss, { style: { backgroundColor: i10[0] } }) }, { label: e10("editor.highlighting.highlightStyle.grey"), value: "grey", renderIcon: () => (0, s.jsx)(ss, { style: { backgroundColor: n10.values.grey0 } }) }] });
  }, sc = d.z.span`
  color: ${(0, u.themeVar)("textSecondary")};
`;
  function su() {
    let e10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), t10 = (0, u.useGraphState)((e11) => e11.computedProperties.filter((e12) => (0, u.isNumericDataType)(e12.dataType.type)));
    return "combo" === e10 && t10.length >= 2;
  }
  let sd = (e10) => (0, s.jsxs)("svg", Object.assign({ width: "74", height: "40", viewBox: "0 0 74 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M73 25.804C47.4651 36.2189 48.4867 22.9785 36.3277 23C25.6797 23.0189 15.6512 45.0315 1 33.8154", stroke: "url(#paint0_linear_14621_19248)", strokeWidth: "1.76492", strokeLinejoin: "round" }), (0, s.jsx)("path", { d: "M37 26C38.6569 26 40 24.6569 40 23C40 21.3431 38.6569 20 37 20C35.3431 20 34 21.3431 34 23C34 24.6569 35.3431 26 37 26Z", fill: "#7D8398", stroke: "#E8E7ED", strokeWidth: "2" }), (0, s.jsx)("rect", { x: "26", y: "4", width: "22.8551", height: "14", rx: "3.52941", fill: "#E8E7ED" }), (0, s.jsx)("path", { d: "M31.3423 14.7811C31.0046 14.7788 30.6748 14.7202 30.3531 14.6054C30.0314 14.4882 29.7419 14.2986 29.4846 14.0367C29.2272 13.7724 29.0227 13.422 28.8711 12.9854C28.7194 12.5465 28.6447 12.0031 28.647 11.3551C28.647 10.7508 28.7114 10.212 28.84 9.73863C28.9687 9.26528 29.1537 8.86546 29.395 8.53918C29.6362 8.21059 29.9269 7.96013 30.267 7.7878C30.6093 7.61546 30.9919 7.5293 31.4147 7.5293C31.8582 7.5293 32.2511 7.61661 32.5935 7.79125C32.9382 7.96588 33.2162 8.20485 33.4276 8.50816C33.639 8.80917 33.77 9.14924 33.8205 9.52838H32.5625C32.4981 9.25724 32.366 9.04125 32.1661 8.8804C31.9685 8.71726 31.718 8.63568 31.4147 8.63568C30.9253 8.63568 30.5484 8.84823 30.2842 9.27332C30.0223 9.69841 29.8901 10.2821 29.8878 11.0242H29.9361C30.0487 10.822 30.1946 10.6486 30.3738 10.5038C30.553 10.359 30.7553 10.2476 30.9804 10.1695C31.2079 10.089 31.448 10.0488 31.7008 10.0488C32.1144 10.0488 32.4855 10.1476 32.8141 10.3452C33.145 10.5429 33.4069 10.8151 33.5999 11.1621C33.7929 11.5068 33.8883 11.902 33.886 12.3478C33.8883 12.8119 33.7826 13.229 33.5689 13.5989C33.3552 13.9666 33.0576 14.2561 32.6762 14.4675C32.2948 14.6789 31.8501 14.7834 31.3423 14.7811ZM31.3354 13.7471C31.5859 13.7471 31.8099 13.6862 32.0075 13.5645C32.2052 13.4427 32.3614 13.2784 32.4763 13.0716C32.5912 12.8648 32.6475 12.6327 32.6452 12.3753C32.6475 12.1226 32.5923 11.894 32.4797 11.6895C32.3695 11.4849 32.2166 11.323 32.0213 11.2035C31.826 11.084 31.6031 11.0242 31.3527 11.0242C31.1666 11.0242 30.9931 11.0599 30.8322 11.1311C30.6714 11.2023 30.5312 11.3011 30.4117 11.4275C30.2922 11.5516 30.198 11.6963 30.1291 11.8618C30.0625 12.0249 30.028 12.1996 30.0257 12.3857C30.028 12.6315 30.0854 12.8579 30.198 13.0647C30.3106 13.2715 30.4657 13.4369 30.6633 13.561C30.8609 13.6851 31.085 13.7471 31.3354 13.7471Z", fill: "#7D8398" }), (0, s.jsx)("path", { d: "M35.051 14.6846V13.7609L37.5016 11.3586C37.7359 11.1219 37.9313 10.9117 38.0875 10.7278C38.2438 10.544 38.3609 10.3659 38.4391 10.1936C38.5172 10.0213 38.5563 9.83743 38.5563 9.64212C38.5563 9.41923 38.5057 9.22852 38.4046 9.06997C38.3035 8.90912 38.1645 8.78504 37.9876 8.69773C37.8106 8.61041 37.6096 8.56675 37.3844 8.56675C37.1523 8.56675 36.949 8.615 36.7743 8.71151C36.5997 8.80572 36.4641 8.94014 36.3676 9.11478C36.2734 9.28941 36.2263 9.49736 36.2263 9.73863H35.0096C35.0096 9.29056 35.1119 8.90108 35.3164 8.5702C35.5209 8.23932 35.8024 7.98311 36.1608 7.80159C36.5216 7.62006 36.9352 7.5293 37.4016 7.5293C37.875 7.5293 38.2909 7.61776 38.6493 7.79469C39.0078 7.97162 39.2858 8.21404 39.4834 8.52194C39.6833 8.82985 39.7833 9.18141 39.7833 9.57663C39.7833 9.84088 39.7327 10.1005 39.6316 10.3556C39.5305 10.6106 39.3524 10.8933 39.0974 11.2035C38.8446 11.5137 38.4896 11.8894 38.0324 12.3305L36.8157 13.5679V13.6162H39.8901V14.6846H35.051Z", fill: "#7D8398" }), (0, s.jsx)("path", { d: "M43.6643 14.7811C43.3265 14.7788 42.9967 14.7202 42.6751 14.6054C42.3534 14.4882 42.0638 14.2986 41.8065 14.0367C41.5491 13.7724 41.3446 13.422 41.193 12.9854C41.0413 12.5465 40.9666 12.0031 40.9689 11.3551C40.9689 10.7508 41.0333 10.212 41.162 9.73863C41.2906 9.26528 41.4756 8.86546 41.7169 8.53918C41.9581 8.21059 42.2488 7.96013 42.5889 7.7878C42.9313 7.61546 43.3138 7.5293 43.7366 7.5293C44.1801 7.5293 44.573 7.61661 44.9154 7.79125C45.2601 7.96588 45.5381 8.20485 45.7495 8.50816C45.9609 8.80917 46.0919 9.14924 46.1424 9.52838H44.8844C44.82 9.25724 44.6879 9.04125 44.488 8.8804C44.2904 8.71726 44.0399 8.63568 43.7366 8.63568C43.2472 8.63568 42.8704 8.84823 42.6061 9.27332C42.3442 9.69841 42.2121 10.2821 42.2098 11.0242H42.258C42.3706 10.822 42.5165 10.6486 42.6957 10.5038C42.875 10.359 43.0772 10.2476 43.3024 10.1695C43.5298 10.089 43.77 10.0488 44.0227 10.0488C44.4363 10.0488 44.8074 10.1476 45.136 10.3452C45.4669 10.5429 45.7288 10.8151 45.9218 11.1621C46.1149 11.5068 46.2102 11.902 46.2079 12.3478C46.2102 12.8119 46.1045 13.229 45.8908 13.5989C45.6771 13.9666 45.3796 14.2561 44.9981 14.4675C44.6167 14.6789 44.1721 14.7834 43.6643 14.7811ZM43.6574 13.7471C43.9078 13.7471 44.1319 13.6862 44.3295 13.5645C44.5271 13.4427 44.6833 13.2784 44.7982 13.0716C44.9131 12.8648 44.9694 12.6327 44.9671 12.3753C44.9694 12.1226 44.9143 11.894 44.8017 11.6895C44.6914 11.4849 44.5386 11.323 44.3433 11.2035C44.1479 11.084 43.9251 11.0242 43.6746 11.0242C43.4885 11.0242 43.315 11.0599 43.1541 11.1311C42.9933 11.2023 42.8531 11.3011 42.7337 11.4275C42.6142 11.5516 42.52 11.6963 42.451 11.8618C42.3844 12.0249 42.3499 12.1996 42.3476 12.3857C42.3499 12.6315 42.4074 12.8579 42.52 13.0647C42.6325 13.2715 42.7877 13.4369 42.9853 13.561C43.1829 13.6851 43.4069 13.7471 43.6574 13.7471Z", fill: "#7D8398" }), (0, s.jsx)("defs", { children: (0, s.jsxs)("linearGradient", { id: "paint0_linear_14621_19248", x1: "73", y1: "30", x2: "1", y2: "30", gradientUnits: "userSpaceOnUse", children: [(0, s.jsx)("stop", { stopColor: "#72798F", stopOpacity: "0" }), (0, s.jsx)("stop", { offset: "0.535", stopColor: "#72798F" }), (0, s.jsx)("stop", { offset: "0.975", stopColor: "#72798F", stopOpacity: "0" })] }) })] })), sh = (e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsxs)("g", { clipPath: "url(#clip0_14621_19240)", children: [(0, s.jsx)("path", { d: "M-0.029541 22C2.52169 18.105 5.01594 13.9454 9.2659 10.4542C15.0299 5.71925 28.8371 3.8459 42.7922 18.2999C52.8228 28.6892 62.54 29.1002 72 24.5303", stroke: "url(#paint0_linear_14621_19240)", strokeWidth: "1.76492", strokeLinejoin: "round" }), (0, s.jsx)("path", { d: "M75.1948 11.7335C69.3027 5.24489 55.1887 2.67772 40.9235 22.4851C26.6584 42.2925 11.6798 35.6848 -1.5 21", stroke: "url(#paint1_linear_14621_19240)", strokeWidth: "1.76492", strokeLinejoin: "round" })] }), (0, s.jsxs)("defs", { children: [(0, s.jsxs)("linearGradient", { id: "paint0_linear_14621_19240", x1: "-0.029541", y1: "17.1542", x2: "72", y2: "17.1542", gradientUnits: "userSpaceOnUse", children: [(0, s.jsx)("stop", { stopColor: "#BDBACD", stopOpacity: "0" }), (0, s.jsx)("stop", { offset: "0.515", stopColor: "#BDBACD" }), (0, s.jsx)("stop", { offset: "1", stopColor: "#BDBACD", stopOpacity: "0" })] }), (0, s.jsxs)("linearGradient", { id: "paint1_linear_14621_19240", x1: "-2", y1: "14", x2: "79", y2: "14", gradientUnits: "userSpaceOnUse", children: [(0, s.jsx)("stop", { stopColor: "#72798F", stopOpacity: "0" }), (0, s.jsx)("stop", { offset: "0.515", stopColor: "#72798F" }), (0, s.jsx)("stop", { offset: "0.98", stopColor: "#72798F", stopOpacity: "0" })] }), (0, s.jsx)("clipPath", { id: "clip0_14621_19240", children: (0, s.jsx)("rect", { width: "72", height: "40", rx: "4.4", fill: "white" }) })] })] }));
  (r = a || (a = {})).BAR_VERTICAL_GROUPED = "bar-vertical-grouped", r.BAR_VERTICAL_STACKED = "bar-vertical-stacked", r.BAR_HORIZONTAL_GROUPED = "bar-horizontal-grouped", r.BAR_HORIZONTAL_STACKED = "bar-horizontal-stacked", r.LINE = "line", r.COMBO = "combo", r.COMBO_LINE = "combo-line", r.SCATTER = "scatter";
  let sp = { [a.BAR_VERTICAL_GROUPED]: { "data-point": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("rect", { x: "17", y: "25", width: "4", height: "11", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "22", y: "29", width: "4", height: "7", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "31", y: "16", width: "4", height: "20", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "36", y: "19", width: "4", height: "17", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "45", y: "24", width: "4", height: "12", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "50", y: "14", width: "4", height: "22", rx: "1", fill: "#72798F" })] })), {}), series: (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("rect", { x: "17", y: "25", width: "4", height: "11", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "22", y: "29", width: "4", height: "7", rx: "1", fill: "#72798F" }), (0, s.jsx)("rect", { x: "31", y: "16", width: "4", height: "20", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "36", y: "19", width: "4", height: "17", rx: "1", fill: "#72798F" }), (0, s.jsx)("rect", { x: "45", y: "24", width: "4", height: "12", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "50", y: "14", width: "4", height: "22", rx: "1", fill: "#72798F" })] })), {}), "x-value": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("rect", { x: "17", y: "25", width: "4", height: "11", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "22", y: "29", width: "4", height: "7", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "31", y: "16", width: "4", height: "20", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "36", y: "19", width: "4", height: "17", rx: "1", fill: "#BDBACD" }), (0, s.jsx)("rect", { x: "45", y: "24", width: "4", height: "12", rx: "1", fill: "#72798F" }), (0, s.jsx)("rect", { x: "50", y: "14", width: "4", height: "22", rx: "1", fill: "#72798F" })] })), {}) }, [a.BAR_VERTICAL_STACKED]: { "data-point": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" })] })), {}), series: (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" })] })), {}), "x-value": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" })] })), {}) }, [a.BAR_HORIZONTAL_GROUPED]: { "data-point": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "55", height: "36", viewBox: "0 0 55 36", fill: "none" }, e10, { children: [(0, s.jsx)("rect", { width: "4", height: "43", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 47 28)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "36", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 40 23)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "26", rx: "1", transform: "matrix(2.43918e-08 -1 -1 -5.82994e-09 30 13)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "47", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 51 8)", fill: "#72798F" })] })), {}), series: (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "55", height: "36", viewBox: "0 0 55 36", fill: "none" }, e10, { children: [(0, s.jsx)("rect", { width: "4", height: "43", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 47 28)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "36", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 40 23)", fill: "#72798F" }), (0, s.jsx)("rect", { width: "4", height: "26", rx: "1", transform: "matrix(2.43918e-08 -1 -1 -5.82994e-09 30 13)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "47", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 51 8)", fill: "#72798F" })] })), {}), "x-value": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "55", height: "36", viewBox: "0 0 55 36", fill: "none" }, e10, { children: [(0, s.jsx)("rect", { width: "4", height: "43", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 47 28)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "36", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 40 23)", fill: "#BDBACD" }), (0, s.jsx)("rect", { width: "4", height: "26", rx: "1", transform: "matrix(2.43918e-08 -1 -1 -5.82994e-09 30 13)", fill: "#72798F" }), (0, s.jsx)("rect", { width: "4", height: "47", rx: "1", transform: "matrix(2.54759e-08 -1 -1 -5.58186e-09 51 8)", fill: "#72798F" })] })), {}) }, [a.BAR_HORIZONTAL_STACKED]: { "data-point": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "43", height: "30", viewBox: "0 0 43 30", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M13 30L13 22L2.2 22C0.984973 22 1.27029e-07 22.985 1.05027e-07 24.2L3.98379e-08 27.8C1.7836e-08 29.015 0.984974 30 2.2 30L13 30Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M24.8 30C26.015 30 27 29.015 27 27.8L27 24.2C27 22.985 26.015 22 24.8 22L14 22L14 30L24.8 30Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M18 19L18 11L2.2 11C0.984972 11 1.02243e-07 11.985 8.45342e-08 13.2L3.20647e-08 16.8C1.43558e-08 18.015 0.984974 19 2.2 19L18 19Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M34.8 19C36.015 19 37 18.015 37 16.8L37 13.2C37 11.985 36.015 11 34.8 11L19 11L19 19L34.8 19Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M21 8L21 0L2.2 -2.24188e-07C0.984974 -2.38677e-07 8.36534e-08 0.984973 6.91643e-08 2.2L2.62347e-08 5.8C1.17457e-08 7.01503 0.984974 8 2.2 8L21 8Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M40.8 8C42.015 8 43 7.01503 43 5.8L43 2.2C43 0.984973 42.015 -7.3752e-09 40.8 -1.6473e-08L22 -1.57242e-07L22 8L40.8 8Z", fill: "#BDBACD" })] })), {}), series: (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "43", height: "30", viewBox: "0 0 43 30", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M13 30L13 22L2.2 22C0.984973 22 1.27029e-07 22.985 1.05027e-07 24.2L3.98379e-08 27.8C1.7836e-08 29.015 0.984974 30 2.2 30L13 30Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M24.8 30C26.015 30 27 29.015 27 27.8L27 24.2C27 22.985 26.015 22 24.8 22L14 22L14 30L24.8 30Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M18 19L18 11L2.2 11C0.984972 11 1.02243e-07 11.985 8.45342e-08 13.2L3.20647e-08 16.8C1.43558e-08 18.015 0.984974 19 2.2 19L18 19Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M34.8 19C36.015 19 37 18.015 37 16.8L37 13.2C37 11.985 36.015 11 34.8 11L19 11L19 19L34.8 19Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M21 8L21 0L2.2 -2.24188e-07C0.984974 -2.38677e-07 8.36534e-08 0.984973 6.91643e-08 2.2L2.62347e-08 5.8C1.17457e-08 7.01503 0.984974 8 2.2 8L21 8Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M40.8 8C42.015 8 43 7.01503 43 5.8L43 2.2C43 0.984973 42.015 -7.3752e-09 40.8 -1.6473e-08L22 -1.57242e-07L22 8L40.8 8Z", fill: "#BDBACD" })] })), {}), "x-value": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "43", height: "30", viewBox: "0 0 43 30", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M13 30L13 22L2.2 22C0.984973 22 1.27029e-07 22.985 1.05027e-07 24.2L3.98379e-08 27.8C1.7836e-08 29.015 0.984974 30 2.2 30L13 30Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M24.8 30C26.015 30 27 29.015 27 27.8L27 24.2C27 22.985 26.015 22 24.8 22L14 22L14 30L24.8 30Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M18 19L18 11L2.2 11C0.984972 11 1.02243e-07 11.985 8.45342e-08 13.2L3.20647e-08 16.8C1.43558e-08 18.015 0.984974 19 2.2 19L18 19Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M34.8 19C36.015 19 37 18.015 37 16.8L37 13.2C37 11.985 36.015 11 34.8 11L19 11L19 19L34.8 19Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M21 8L21 0L2.2 -2.24188e-07C0.984974 -2.38677e-07 8.36534e-08 0.984973 6.91643e-08 2.2L2.62347e-08 5.8C1.17457e-08 7.01503 0.984974 8 2.2 8L21 8Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M40.8 8C42.015 8 43 7.01503 43 5.8L43 2.2C43 0.984973 42.015 -7.3752e-09 40.8 -1.6473e-08L22 -1.57242e-07L22 8L40.8 8Z", fill: "#72798F" })] })), {}) }, [a.LINE]: { "data-point": (0, s.jsx)(sd, {}), series: (0, s.jsx)(sh, {}) }, [a.COMBO]: { "data-point": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M17 15L28.0833 10.7647H37.5833L48.6667 6H55", stroke: "#72798F", strokeWidth: "1.84566", strokeLinecap: "round" }), (0, s.jsx)("path", { d: "M18.495 17.9899C19.8729 17.9899 20.9899 16.8729 20.9899 15.495C20.9899 14.117 19.8729 13 18.495 13C17.117 13 16 14.117 16 15.495C16 16.8729 17.117 17.9899 18.495 17.9899Z", fill: "#7D8398", stroke: "#E8E7ED", strokeWidth: "1.66331" }), (0, s.jsx)("rect", { x: "12", y: "2", width: "14", height: "8.57577", rx: "2.16196", fill: "#E8E7ED" }), (0, s.jsx)("path", { d: "M15.2726 8.60426C15.0657 8.60285 14.8638 8.56696 14.6667 8.49658C14.4696 8.4248 14.2923 8.30868 14.1347 8.14822C13.977 7.98635 13.8517 7.77171 13.7588 7.50428C13.666 7.23544 13.6202 6.90256 13.6216 6.50564C13.6216 6.13546 13.661 5.80539 13.7398 5.51544C13.8187 5.22549 13.932 4.98058 14.0798 4.78072C14.2276 4.57944 14.4056 4.42602 14.6139 4.32046C14.8236 4.21489 15.058 4.16211 15.317 4.16211C15.5886 4.16211 15.8293 4.2156 16.039 4.32257C16.2502 4.42954 16.4205 4.57592 16.55 4.76172C16.6795 4.9461 16.7597 5.15441 16.7907 5.38666H16.02C15.9806 5.22057 15.8997 5.08826 15.7772 4.98973C15.6562 4.8898 15.5028 4.83983 15.317 4.83983C15.0172 4.83983 14.7863 4.97003 14.6245 5.23042C14.464 5.49081 14.3831 5.84832 14.3817 6.30295H14.4112C14.4802 6.17909 14.5696 6.07282 14.6794 5.98415C14.7892 5.89548 14.913 5.82721 15.051 5.77936C15.1903 5.73009 15.3374 5.70546 15.4922 5.70546C15.7456 5.70546 15.9729 5.76598 16.1742 5.88703C16.3768 6.00808 16.5373 6.17487 16.6555 6.38741C16.7738 6.59853 16.8322 6.84063 16.8308 7.11369C16.8322 7.39801 16.7674 7.65347 16.6365 7.88009C16.5056 8.10529 16.3234 8.28264 16.0897 8.41213C15.8561 8.54162 15.5837 8.60566 15.2726 8.60426ZM15.2684 7.97087C15.4218 7.97087 15.5591 7.93357 15.6801 7.85897C15.8012 7.78437 15.8969 7.68374 15.9673 7.55706C16.0376 7.43038 16.0721 7.28822 16.0707 7.13058C16.0721 6.97575 16.0383 6.8357 15.9694 6.71043C15.9018 6.58516 15.8082 6.48593 15.6886 6.41274C15.5689 6.33955 15.4324 6.30295 15.279 6.30295C15.165 6.30295 15.0587 6.32477 14.9602 6.3684C14.8616 6.41204 14.7758 6.47256 14.7026 6.54997C14.6294 6.62598 14.5717 6.71466 14.5295 6.816C14.4886 6.91593 14.4675 7.0229 14.4661 7.13691C14.4675 7.28752 14.5027 7.42616 14.5717 7.55284C14.6407 7.67951 14.7357 7.78086 14.8567 7.85686C14.9778 7.93287 15.115 7.97087 15.2684 7.97087Z", fill: "#7D8398" }), (0, s.jsx)("path", { d: "M17.5444 8.54514V7.97932L19.0455 6.50775C19.1891 6.36277 19.3087 6.23399 19.4044 6.12138C19.5001 6.00878 19.5719 5.8997 19.6198 5.79413C19.6676 5.68857 19.6916 5.57597 19.6916 5.45633C19.6916 5.3198 19.6606 5.20297 19.5987 5.10585C19.5367 5.00733 19.4516 4.93132 19.3432 4.87784C19.2348 4.82435 19.1117 4.79761 18.9737 4.79761C18.8316 4.79761 18.707 4.82716 18.6 4.88628C18.4931 4.94399 18.41 5.02633 18.3509 5.1333C18.2932 5.24027 18.2643 5.36765 18.2643 5.51544H17.519C17.519 5.24098 17.5817 5.0024 17.707 4.79972C17.8322 4.59703 18.0046 4.4401 18.2242 4.3289C18.4452 4.21771 18.6986 4.16211 18.9843 4.16211C19.2742 4.16211 19.529 4.2163 19.7486 4.32468C19.9681 4.43306 20.1385 4.58155 20.2595 4.77016C20.382 4.95877 20.4432 5.17412 20.4432 5.41621C20.4432 5.57808 20.4122 5.73713 20.3503 5.89336C20.2884 6.0496 20.1793 6.22273 20.023 6.41274C19.8682 6.60276 19.6507 6.83289 19.3706 7.10313L18.6254 7.86108V7.89064H20.5086V8.54514H17.5444Z", fill: "#7D8398" }), (0, s.jsx)("path", { d: "M22.8205 8.60426C22.6136 8.60285 22.4116 8.56696 22.2146 8.49658C22.0175 8.4248 21.8401 8.30868 21.6825 8.14822C21.5249 7.98635 21.3996 7.77171 21.3067 7.50428C21.2138 7.23544 21.1681 6.90256 21.1695 6.50564C21.1695 6.13546 21.2089 5.80539 21.2877 5.51544C21.3665 5.22549 21.4798 4.98058 21.6276 4.78072C21.7754 4.57944 21.9535 4.42602 22.1618 4.32046C22.3715 4.21489 22.6058 4.16211 22.8648 4.16211C23.1365 4.16211 23.3772 4.2156 23.5869 4.32257C23.798 4.42954 23.9683 4.57592 24.0978 4.76172C24.2273 4.9461 24.3075 5.15441 24.3385 5.38666H23.5679C23.5285 5.22057 23.4475 5.08826 23.3251 4.98973C23.204 4.8898 23.0506 4.83983 22.8648 4.83983C22.565 4.83983 22.3342 4.97003 22.1723 5.23042C22.0119 5.49081 21.9309 5.84832 21.9295 6.30295H21.9591C22.0281 6.17909 22.1174 6.07282 22.2272 5.98415C22.337 5.89548 22.4609 5.82721 22.5988 5.77936C22.7381 5.73009 22.8852 5.70546 23.0401 5.70546C23.2934 5.70546 23.5207 5.76598 23.722 5.88703C23.9247 6.00808 24.0852 6.17487 24.2034 6.38741C24.3216 6.59853 24.38 6.84063 24.3786 7.11369C24.38 7.39801 24.3153 7.65347 24.1844 7.88009C24.0535 8.10529 23.8712 8.28264 23.6376 8.41213C23.4039 8.54162 23.1316 8.60566 22.8205 8.60426ZM22.8163 7.97087C22.9697 7.97087 23.1069 7.93357 23.228 7.85897C23.349 7.78437 23.4447 7.68374 23.5151 7.55706C23.5855 7.43038 23.62 7.28822 23.6186 7.13058C23.62 6.97575 23.5862 6.8357 23.5172 6.71043C23.4497 6.58516 23.3561 6.48593 23.2364 6.41274C23.1168 6.33955 22.9802 6.30295 22.8268 6.30295C22.7128 6.30295 22.6065 6.32477 22.508 6.3684C22.4095 6.41204 22.3236 6.47256 22.2504 6.54997C22.1773 6.62598 22.1195 6.71466 22.0773 6.816C22.0365 6.91593 22.0154 7.0229 22.014 7.13691C22.0154 7.28752 22.0506 7.42616 22.1195 7.55284C22.1885 7.67951 22.2835 7.78086 22.4046 7.85686C22.5256 7.93287 22.6628 7.97087 22.8163 7.97087Z", fill: "#7D8398" })] })), {}), series: (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M15 10L27.25 5.76471H37.75L50 1H57", stroke: "#72798F", strokeWidth: "1.84566", strokeLinecap: "round" })] })), {}), "x-value": (0, s.jsx)((e10) => (0, s.jsxs)("svg", Object.assign({ width: "72", height: "40", viewBox: "0 0 72 40", fill: "none" }, e10, { children: [(0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 31H23V33.8C23 35.015 22.015 36 20.8 36H17.2C15.985 36 15 35.015 15 33.8V31Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M15 27.2C15 25.985 15.985 25 17.2 25H20.8C22.015 25 23 25.985 23 27.2V30H15V27.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 28H34V33.8C34 35.015 33.015 36 31.8 36H28.2C26.985 36 26 35.015 26 33.8V28Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M26 21.2C26 19.985 26.985 19 28.2 19H31.8C33.015 19 34 19.985 34 21.2V27H26V21.2Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M37 25H45V33.8C45 35.015 44.015 36 42.8 36H39.2C37.985 36 37 35.015 37 33.8V25Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M37 15.2C37 13.985 37.985 13 39.2 13H42.8C44.015 13 45 13.985 45 15.2V24H37V15.2Z", fill: "#72798F" }), (0, s.jsx)("path", { d: "M48 23H56V33.8C56 35.015 55.015 36 53.8 36H50.2C48.985 36 48 35.015 48 33.8V23Z", fill: "#BDBACD" }), (0, s.jsx)("path", { d: "M48 11.2C48 9.98497 48.985 9 50.2 9H53.8C55.015 9 56 9.98497 56 11.2V22H48V11.2Z", fill: "#BDBACD" })] })), {}) }, [a.COMBO_LINE]: { "data-point": (0, s.jsx)(sd, {}), series: (0, s.jsx)(sh, {}) }, [a.SCATTER]: { "data-point": (0, s.jsx)(() => {
    let e10 = (0, u.useTheme)();
    return (0, s.jsxs)("svg", { width: "74", height: "40", viewBox: "0 0 74 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, s.jsx)("path", { d: "M37 26C38.6569 26 40 24.6569 40 23C40 21.3431 38.6569 20 37 20C35.3431 20 34 21.3431 34 23C34 24.6569 35.3431 26 37 26Z", fill: e10.values.grey50, stroke: e10.values.grey0, strokeWidth: "2" }), (0, s.jsx)("path", { d: "M26 28C27.1046 28 28 27.1046 28 26C28 24.8954 27.1046 24 26 24C24.8954 24 24 24.8954 24 26C24 27.1046 24.8954 28 26 28Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M48 28C49.1046 28 50 27.1046 50 26C50 24.8954 49.1046 24 48 24C46.8954 24 46 24.8954 46 26C46 27.1046 46.8954 28 48 28Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M56 21C57.1046 21 58 20.1046 58 19C58 17.8954 57.1046 17 56 17C54.8954 17 54 17.8954 54 19C54 20.1046 54.8954 21 56 21Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M37 34C38.1046 34 39 33.1046 39 32C39 30.8954 38.1046 30 37 30C35.8954 30 35 30.8954 35 32C35 33.1046 35.8954 34 37 34Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M56 33C57.1046 33 58 32.1046 58 31C58 29.8954 57.1046 29 56 29C54.8954 29 54 29.8954 54 31C54 32.1046 54.8954 33 56 33Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M20 21C21.1046 21 22 20.1046 22 19C22 17.8954 21.1046 17 20 17C18.8954 17 18 17.8954 18 19C18 20.1046 18.8954 21 20 21Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M19 33C20.1046 33 21 32.1046 21 31C21 29.8954 20.1046 29 19 29C17.8954 29 17 29.8954 17 31C17 32.1046 17.8954 33 19 33Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M45.3257 4H29.5294C27.5802 4 26 5.58017 26 7.52941V14.4706C26 16.4198 27.5802 18 29.5294 18H45.3257C47.2749 18 48.8551 16.4198 48.8551 14.4706V7.52941C48.8551 5.58017 47.2749 4 45.3257 4Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M31.3423 14.7811C31.0046 14.7788 30.6748 14.7202 30.3531 14.6054C30.0314 14.4882 29.7419 14.2986 29.4846 14.0367C29.2272 13.7724 29.0227 13.422 28.8711 12.9854C28.7194 12.5465 28.6447 12.0031 28.647 11.3551C28.647 10.7508 28.7114 10.212 28.84 9.73863C28.9687 9.26528 29.1537 8.86546 29.395 8.53918C29.6362 8.21059 29.9269 7.96013 30.267 7.7878C30.6093 7.61546 30.9919 7.5293 31.4147 7.5293C31.8582 7.5293 32.2511 7.61661 32.5935 7.79125C32.9382 7.96588 33.2162 8.20485 33.4276 8.50816C33.639 8.80917 33.77 9.14924 33.8205 9.52838H32.5625C32.4981 9.25724 32.366 9.04125 32.1661 8.8804C31.9685 8.71726 31.718 8.63568 31.4147 8.63568C30.9253 8.63568 30.5484 8.84823 30.2842 9.27332C30.0223 9.69841 29.8901 10.2821 29.8878 11.0242H29.9361C30.0487 10.822 30.1946 10.6486 30.3738 10.5038C30.553 10.359 30.7553 10.2476 30.9804 10.1695C31.2079 10.089 31.448 10.0488 31.7008 10.0488C32.1144 10.0488 32.4855 10.1476 32.8141 10.3452C33.145 10.5429 33.4069 10.8151 33.5999 11.1621C33.7929 11.5068 33.8883 11.902 33.886 12.3478C33.8883 12.8119 33.7826 13.229 33.5689 13.5989C33.3552 13.9666 33.0576 14.2561 32.6762 14.4675C32.2948 14.6789 31.8501 14.7834 31.3423 14.7811ZM31.3354 13.7471C31.5859 13.7471 31.8099 13.6862 32.0075 13.5645C32.2052 13.4427 32.3614 13.2784 32.4763 13.0716C32.5912 12.8648 32.6475 12.6327 32.6452 12.3753C32.6475 12.1226 32.5923 11.894 32.4797 11.6895C32.3695 11.4849 32.2166 11.323 32.0213 11.2035C31.826 11.084 31.6031 11.0242 31.3527 11.0242C31.1666 11.0242 30.9931 11.0599 30.8322 11.1311C30.6714 11.2023 30.5312 11.3011 30.4117 11.4275C30.2922 11.5516 30.198 11.6963 30.1291 11.8618C30.0625 12.0249 30.028 12.1996 30.0257 12.3857C30.028 12.6315 30.0854 12.8579 30.198 13.0647C30.3106 13.2715 30.4657 13.4369 30.6633 13.561C30.8609 13.6851 31.085 13.7471 31.3354 13.7471Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M35.0509 14.6846V13.7609L37.5015 11.3586C37.7358 11.1219 37.9312 10.9117 38.0874 10.7278C38.2437 10.544 38.3608 10.3659 38.439 10.1936C38.5171 10.0213 38.5562 9.83743 38.5562 9.64212C38.5562 9.41923 38.5056 9.22852 38.4045 9.06997C38.3034 8.90912 38.1644 8.78504 37.9875 8.69773C37.8105 8.61041 37.6095 8.56675 37.3843 8.56675C37.1522 8.56675 36.9489 8.615 36.7742 8.71151C36.5996 8.80572 36.464 8.94014 36.3675 9.11478C36.2733 9.28941 36.2262 9.49736 36.2262 9.73863H35.0095C35.0095 9.29056 35.1118 8.90108 35.3163 8.5702C35.5208 8.23932 35.8023 7.98311 36.1607 7.80159C36.5215 7.62006 36.9351 7.5293 37.4015 7.5293C37.8749 7.5293 38.2908 7.61776 38.6492 7.79469C39.0077 7.97162 39.2857 8.21404 39.4833 8.52194C39.6832 8.82985 39.7832 9.18141 39.7832 9.57663C39.7832 9.84088 39.7326 10.1005 39.6315 10.3556C39.5304 10.6106 39.3523 10.8933 39.0973 11.2035C38.8445 11.5137 38.4895 11.8894 38.0323 12.3305L36.8156 13.5679V13.6162H39.89V14.6846H35.0509Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M43.6642 14.7811C43.3264 14.7788 42.9966 14.7202 42.675 14.6054C42.3533 14.4882 42.0637 14.2986 41.8064 14.0367C41.549 13.7724 41.3445 13.422 41.1929 12.9854C41.0412 12.5465 40.9665 12.0031 40.9688 11.3551C40.9688 10.7508 41.0332 10.212 41.1619 9.73863C41.2905 9.26528 41.4755 8.86546 41.7168 8.53918C41.958 8.21059 42.2487 7.96013 42.5888 7.7878C42.9312 7.61546 43.3137 7.5293 43.7365 7.5293C44.18 7.5293 44.5729 7.61661 44.9153 7.79125C45.26 7.96588 45.538 8.20485 45.7494 8.50816C45.9608 8.80917 46.0918 9.14924 46.1423 9.52838H44.8843C44.8199 9.25724 44.6878 9.04125 44.4879 8.8804C44.2903 8.71726 44.0398 8.63568 43.7365 8.63568C43.2471 8.63568 42.8703 8.84823 42.606 9.27332C42.3441 9.69841 42.212 10.2821 42.2097 11.0242H42.2579C42.3705 10.822 42.5164 10.6486 42.6956 10.5038C42.8749 10.359 43.0771 10.2476 43.3023 10.1695C43.5297 10.089 43.7699 10.0488 44.0226 10.0488C44.4362 10.0488 44.8073 10.1476 45.1359 10.3452C45.4668 10.5429 45.7287 10.8151 45.9217 11.1621C46.1148 11.5068 46.2101 11.902 46.2078 12.3478C46.2101 12.8119 46.1044 13.229 45.8907 13.5989C45.677 13.9666 45.3795 14.2561 44.998 14.4675C44.6166 14.6789 44.172 14.7834 43.6642 14.7811ZM43.6573 13.7471C43.9077 13.7471 44.1318 13.6862 44.3294 13.5645C44.527 13.4427 44.6832 13.2784 44.7981 13.0716C44.913 12.8648 44.9693 12.6327 44.967 12.3753C44.9693 12.1226 44.9142 11.894 44.8016 11.6895C44.6913 11.4849 44.5385 11.323 44.3432 11.2035C44.1478 11.084 43.925 11.0242 43.6745 11.0242C43.4884 11.0242 43.3149 11.0599 43.154 11.1311C42.9932 11.2023 42.853 11.3011 42.7336 11.4275C42.6141 11.5516 42.5199 11.6963 42.4509 11.8618C42.3843 12.0249 42.3498 12.1996 42.3475 12.3857C42.3498 12.6315 42.4073 12.8579 42.5199 13.0647C42.6324 13.2715 42.7876 13.4369 42.9852 13.561C43.1828 13.6851 43.4068 13.7471 43.6573 13.7471Z", fill: e10.values.grey0 })] });
  }, {}), series: (0, s.jsx)(() => {
    let e10 = (0, u.useTheme)();
    return (0, s.jsxs)("svg", { width: "74", height: "40", viewBox: "0 0 74 40", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [(0, s.jsx)("path", { d: "M28 29C29.1046 29 30 28.1046 30 27C30 25.8954 29.1046 25 28 25C26.8954 25 26 25.8954 26 27C26 28.1046 26.8954 29 28 29Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M48 28C49.1046 28 50 27.1046 50 26C50 24.8954 49.1046 24 48 24C46.8954 24 46 24.8954 46 26C46 27.1046 46.8954 28 48 28Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M58 14C59.1046 14 60 13.1046 60 12C60 10.8954 59.1046 10 58 10C56.8954 10 56 10.8954 56 12C56 13.1046 56.8954 14 58 14Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M38 32C39.1046 32 40 31.1046 40 30C40 28.8954 39.1046 28 38 28C36.8954 28 36 28.8954 36 30C36 31.1046 36.8954 32 38 32Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M38 22C39.1046 22 40 21.1046 40 20C40 18.8954 39.1046 18 38 18C36.8954 18 36 18.8954 36 20C36 21.1046 36.8954 22 38 22Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M28 19C29.1046 19 30 18.1046 30 17C30 15.8954 29.1046 15 28 15C26.8954 15 26 15.8954 26 17C26 18.1046 26.8954 19 28 19Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M48 18C49.1046 18 50 17.1046 50 16C50 14.8954 49.1046 14 48 14C46.8954 14 46 14.8954 46 16C46 17.1046 46.8954 18 48 18Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M58 26C59.1046 26 60 25.1046 60 24C60 22.8954 59.1046 22 58 22C56.8954 22 56 22.8954 56 24C56 25.1046 56.8954 26 58 26Z", fill: e10.values.grey50 }), (0, s.jsx)("path", { d: "M18 23C19.1046 23 20 22.1046 20 21C20 19.8954 19.1046 19 18 19C16.8954 19 16 19.8954 16 21C16 22.1046 16.8954 23 18 23Z", fill: e10.values.grey0 }), (0, s.jsx)("path", { d: "M18 35C19.1046 35 20 34.1046 20 33C20 31.8954 19.1046 31 18 31C16.8954 31 16 31.8954 16 33C16 34.1046 16.8954 35 18 35Z", fill: e10.values.grey50 })] });
  }, {}) } }, sf = ({ options: e10, closePanel: t10 }) => {
    let i10 = (0, l.W)(), { highlightEditorRef: r10, isInHighlightMode: n10 } = (0, u.useAddonManager)(), [o10, d2] = (0, c.useState)(null), h2 = sp[(() => {
      let e11 = (0, u.useGraphState)((e12) => e12.computedConfig.type), t11 = (0, u.useGraphState)((e12) => e12.computedConfig.comboPlotType);
      if (su()) switch (t11) {
        case "grouped-bars":
        case "stacked-bars":
          return a.COMBO;
        case "lines":
          return a.COMBO_LINE;
      }
      switch (e11) {
        case "scatter":
          return a.SCATTER;
        case "line":
          return a.LINE;
        case "bar":
          return a.BAR_HORIZONTAL_GROUPED;
        case "barStacked":
          return a.BAR_HORIZONTAL_STACKED;
        case "columnStacked":
          return a.BAR_VERTICAL_STACKED;
        default:
          return a.BAR_VERTICAL_GROUPED;
      }
    })()];
    if ((0, c.useEffect)(() => {
      n10 || d2(null);
    }, [n10]), !e10.length) return (0, s.jsx)(sc, { children: i10("editor.highlighting.emptyState") });
    let p2 = e10.map((e11) => {
      let t11 = h2[e11.annotation.highlight];
      return { value: e11.annotation.highlight, label: i10(`graph.annotations.highlights.labels.${e11.id}`), renderIcon: () => t11 };
    });
    return (0, s.jsx)(oV, { buttons: p2, value: null != o10 ? o10 : void 0, itemLayout: "stacked", onChange: (e11) => {
      var i11;
      d2(e11), null == (i11 = r10.current) || i11.enterHighlightMode(e11), t10();
    }, variant: "alternate" });
  }, sg = d.z.span`
  width: 1.6em;
  height: 1.6em;
  display: inline-block;
  border-radius: 50%;
  background: ${({ $color: e10 }) => e10};
`, sm = d.z.div`
  width: 1.3em;
  height: 1.6em;
  margin: 0 0.15em;
  display: inline-flex;
  flex-direction: column;
  gap: ${(0, u.space)(0.25)};
  border-radius: ${u.radii.xs};
`, sx = d.z.span`
  flex: 1;
  background: ${({ $color: e10 }) => e10};

  &:first-child {
    border-top-left-radius: inherit;
    border-top-right-radius: inherit;
  }

  &:last-child {
    border-bottom-left-radius: inherit;
    border-bottom-right-radius: inherit;
  }
`, sC = ({ annotation: e10, yAxisProperties: t10, vizPalette: i10 }) => {
    let r10 = (0, c.useMemo)(() => {
      if ("x-value" !== e10.config.highlight) return [i10[t10.findIndex((t11) => t11.key === e10.propertyKey)] || u.GRAPHY_VIZ_COLORS.blue];
      let r11 = t10.map((e11, t11) => t11).slice(0, 3);
      return i10.filter((e11, t11) => r11.includes(t11)).reverse();
    }, [t10, i10, e10]);
    return 1 === r10.length && r10[0] ? (0, s.jsx)(sg, { $color: r10[0] }) : (0, s.jsx)(sm, { children: r10.map((e11, t11) => (0, s.jsx)(sx, { $color: e11 }, t11)) });
  }, sv = ({ value: e10, dataType: t10, intl: i10, numberFormat: r10 }) => (0, u.formatTooltipValue)({ intl: i10, value: e10, formattingType: t10.type, currency: t10.type === u.DataType.Currency ? t10.iso : void 0, numberFormat: r10 }), sb = d.z.ul`
  ${u.resetFontSize}
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(0.5)};
  padding-top: ${(0, u.space)(1.5)};
`, sy = d.z.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${(0, u.space)(0.5)};
  padding: ${(0, u.space)(0.25)} 0;
`, sj = d.z.div`
  display: flex;
  align-items: center;
  gap: ${(0, u.space)(0.5)};
  padding: 0 ${(0, u.space)()};
  overflow: hidden;
`, sS = d.z.span`
  font: ${ao("fontHighlightSelected")};
  ${u.truncate}
`, sw = d.z.button`
  width: 2.4em;
  height: 2.4em;
  border-radius: ${u.radii.md};
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(0, u.themeVar)("grey70")};
  color: ${(0, u.themeVar)("textSecondary")};
  transition: background-color ${u.transitions.subtle};

  &:hover {
    background: ${(0, u.themeVar)("grey80")};
  }
`, sP = () => {
    let e10 = (0, l.W)(), t10 = (0, f.f)(), { highlightEditorRef: i10 } = (0, u.useAddonManager)(), r10 = (0, u.useUpdateGraphConfig)(), n10 = (0, u.useGraphState)((e11) => e11.vizPalette), a10 = (0, u.useGraphState)((e11) => e11.computedProperties), o10 = (0, u.useGraphState)((e11) => e11.computedConfig), d2 = (0, u.useGraphState)((e11) => e11.chartData), h2 = (0, u.useGraphState)((e11) => e11.numberFormat), p2 = (0, u.useGraphState)((e11) => e11.annotations.filter((e12) => "highlight" === e12.config.type)), g2 = (0, c.useMemo)(() => {
      var e11;
      let t11 = null == (e11 = i10.current) ? void 0 : e11.getRenderedHighlightedDataPoints(p2.map((e12) => (0, u.generateDataPointId)(e12)));
      return (null == t11 ? void 0 : t11.map((e12) => p2.find((t12) => (0, u.generateDataPointId)(t12) === e12.id)).filter((e12) => !!e12)) || [];
    }, [p2, i10]);
    return g2.length ? (0, s.jsx)(sb, { children: g2.map((i11) => (0, s.jsxs)(sy, { children: [(0, s.jsxs)(sj, { children: [(0, u.isComputedXYChartConfig)(o10) && (0, s.jsx)(sC, { annotation: i11, vizPalette: n10, yAxisProperties: o10.yAxisProperties }), (0, s.jsx)(sS, { children: (({ intl: e11, annotation: t11, computedProperties: i12, chartData: r11, numberFormat: n11 }) => {
      var a11, o11;
      switch (t11.config.highlight) {
        case "series":
          return null == (a11 = i12.find(({ key: e12 }) => e12 === t11.propertyKey)) ? void 0 : a11.label;
        case "data-point": {
          let a12 = null == (o11 = r11[t11.rowIndex]) ? void 0 : o11[t11.propertyKey], s10 = i12.find(({ key: e12 }) => e12 === t11.propertyKey);
          return a12 && s10 ? sv({ value: a12, dataType: s10.dataType, intl: e11, numberFormat: n11 }) : null;
        }
        case "x-value": {
          let a12 = r11[t11.rowIndex], o12 = i12[0];
          if (!a12 || !o12) return null;
          let s10 = Object.values(a12).shift();
          return s10 && sv({ value: s10, dataType: o12.dataType, intl: e11, numberFormat: n11 });
        }
      }
    })({ intl: t10, annotation: i11, computedProperties: a10, chartData: d2, numberFormat: h2 }) })] }), (0, s.jsx)(sw, { "aria-label": e10("editor.highlighting.deleteAriaLabel"), onClick: () => {
      var e11;
      return e11 = i11.id, void r10((t11) => ({ annotations: t11.annotations.filter((t12) => t12.id !== e11) }));
    }, children: (0, s.jsx)(u.MinusIcon, {}) })] }, i11.id)) }) : null;
  }, sV = ["heatmap", "table"], sT = (e10) => {
    var { closePanel: t10 } = e10, i10 = (0, o.z)(e10, ["closePanel"]);
    let r10 = (0, l.W)(), n10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), { highlightEditorRef: a10 } = (0, u.useAddonManager)(), [d2, h2] = (0, c.useState)(() => {
      var e11;
      return (null == (e11 = a10.current) ? void 0 : e11.getHighlightOptions()) || [];
    }), [p2, f2] = (0, c.useState)(false), g2 = 1 === d2.length;
    return sV.includes(n10) ? null : (0, s.jsxs)(a3.Section, Object.assign({ layout: "collapsible", title: r10("editor.annotatePanel.highlightSection.title") }, i10, { children: [(0, s.jsxs)(oi.List, { children: [(0, s.jsx)(se, { onClick: () => {
      var e11, i11, r11, n11;
      if (p2) f2(false), null == (e11 = a10.current) || e11.exitHighlightMode();
      else {
        f2(true);
        let e12 = (null == (i11 = a10.current) ? void 0 : i11.getHighlightOptions()) || [];
        if (h2(e12), 1 === e12.length) {
          let i12 = null == (r11 = e12[0]) ? void 0 : r11.annotation.highlight;
          i12 && (null == (n11 = a10.current) || n11.enterHighlightMode(i12), null == t10 || t10());
        }
      }
    }, icon: (0, s.jsx)(u.HighlightDuoToneIcon, { size: "xl" }), label: r10("editor.annotatePanel.highlightSection.button") }), !g2 && p2 && (0, s.jsx)(sf, { options: d2, closePanel: () => null == t10 ? void 0 : t10() }), (0, s.jsx)(sP, {})] }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: r10("editor.annotatePanel.highlightSection.colorLabel") }), (0, s.jsx)(sl, {})] })] }));
  }, sA = d.z.div`
  ${u.resetFontSize}
  width: 100%;
  display: grid;
  grid-template-columns: ${({ $elementsPerRow: e10 }) => `repeat(${e10}, 1fr)`};
  gap: ${(0, u.space)(0.5)};
  align-items: center;
  justify-content: center;
`, sO = d.z.div`
  display: flex;
  align-items: center;
  justify-content: center;
`, sk = d.z.button`
  border-radius: ${u.radii.md};
  border: 1px solid;
  display: flex;
  gap: ${(0, u.space)(0.5)};
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${(0, u.space)(0.6)} 0;
  min-height: ${(0, u.space)(6)};
  transition:
    border-color 0.1s ease-in-out,
    background-color 0.1s ease-in-out;
  border-color: ${(0, u.themeVar)("grey85")};

  ${u.darkModeOnly} {
    background-color: ${(0, u.themeVar)("grey80")};
  }

  ${u.lightModeOnly} {
    background-color: ${(0, u.themeVar)("white")};
  }

  &:hover {
    border-color: ${(0, u.themeVar)("grey50")};
  }
  &:active {
    ${u.darkModeOnly} {
      background-color: ${(0, u.themeVar)("grey75")};
    }
    ${u.lightModeOnly} {
      background-color: ${(0, u.themeVar)("grey95")};
    }
  }
`, sL = d.z.button`
  border-radius: ${u.radii.md};
  border: 1px solid;
  display: flex;
  gap: ${(0, u.space)(0.5)};
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${(0, u.space)(0.6)} 0;
  min-height: ${(0, u.space)(6)};
  transition:
    border-color 0.1s ease-in-out,
    background-color 0.1s ease-in-out;

  ${u.darkModeOnly} {
    border-color: ${(0, u.themeVar)("grey80")};
    background-color: ${(0, u.themeVar)("grey85")};
  }

  ${u.lightModeOnly} {
    border-color: ${(0, u.themeVar)("grey80")};
    background-color: ${(0, u.themeVar)("white")};
  }

  &[aria-checked='true'],
  &[data-state='checked'] {
    ${u.darkModeOnly} {
      background-color: ${(0, u.themeVar)("grey80")};
      border-color: ${(0, u.themeVar)("grey50")};
    }

    ${u.lightModeOnly} {
      border-color: ${(0, u.themeVar)("grey50")};
    }
  }

  &:active {
    ${u.darkModeOnly} {
      background-color: ${(0, u.themeVar)("grey75")};
      border-color: ${(0, u.themeVar)("grey50")};
    }
    ${u.lightModeOnly} {
      background-color: ${(0, u.themeVar)("grey95")};
      border-color: ${(0, u.themeVar)("grey50")};
    }
  }
`, sM = d.z.div`
  font: ${ao("fontGridButtonLabel")};
  line-height: ${(0, u.space)(1.4)};
  flex-direction: column;
  align-items: center;
  justify-content: center;
  display: flex;
  text-wrap: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  max-width: 100%;
  text-transform: capitalize;
  opacity: 0.5;
  transition: opacity 0.1s ease-in-out;

  ${sL}:hover &,
  ${sL}[aria-checked='true'] &,
  ${sL}[data-state='checked'] &,
  ${sL}:active & {
    opacity: 1;
  }
`, sD = (e10) => {
    var { buttons: t10, elementsPerRow: i10 = 3, role: r10 } = e10, n10 = (0, o.z)(e10, ["buttons", "elementsPerRow", "role"]);
    return (0, s.jsx)(sA, Object.assign({ $elementsPerRow: i10, role: r10 }, n10, { children: t10.map((e11, t11) => {
      let { label: i11, renderIcon: r11 } = e11, n11 = (0, o.z)(e11, ["label", "renderIcon"]);
      return (0, c.createElement)(sk, Object.assign({ type: "button" }, n11, { key: `${t11}-${i11}` }), r11 && (0, s.jsx)(sO, { children: r11() }), i11 && (0, s.jsx)(sM, { children: i11 }));
    }) }));
  }, sR = [...u.BAR_VIZ_TYPES, ...u.COLUMN_VIZ_TYPES, "line", "areaStacked", "combo", "funnel", "waterfall"], sB = (e10, t10) => !(null == t10 ? void 0 : t10.includes(e10)), sI = ({ callOutProps: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), { annotationsAddonRef: r10 } = (0, u.useAddonManager)(), n10 = (e11) => {
      switch (e11) {
        case "text":
          return { onClick: () => {
            var e12;
            return null == (e12 = r10.current) ? void 0 : e12.addText(0.5, 0.5, t10("editor.annotationsPanel.freeformSection.text"));
          }, renderIcon: () => (0, s.jsx)(u.TextDuoToneIcon, { size: "lg" }), label: t10("editor.annotationsPanel.freeformSection.text") };
        case "arrow":
          return { onClick: () => {
            var e12;
            let t11 = Math.random() * Math.PI * 2;
            null == (e12 = r10.current) || e12.addArrow(0.5, 0.5, t11);
          }, renderIcon: () => (0, s.jsx)(u.ArrowDuoToneIcon, { size: "lg" }), label: t10("editor.annotationsPanel.freeformSection.arrow") };
        case "shape":
          return { onClick: () => {
            var e12;
            return null == (e12 = r10.current) ? void 0 : e12.addShape();
          }, renderIcon: () => (0, s.jsx)(u.SquareDuoToneIcon, { size: "lg" }), label: t10("editor.annotationsPanel.freeformSection.box") };
        case "differenceArrows":
          return { onClick: () => {
            var e12;
            return null == (e12 = r10.current) ? void 0 : e12.addDifferenceArrow();
          }, renderIcon: () => (0, s.jsx)(u.DifferenceArrowsDuoToneIcon, { size: "lg" }), label: t10("editor.annotationsPanel.freeformSection.difference") };
      }
    }, a10 = ["text", "arrow", "shape"];
    sR.includes(i10) && a10.push("differenceArrows");
    let o10 = [];
    for (let t11 of a10) sB(t11, null == e10 ? void 0 : e10.hiddenButtons) && o10.push(n10(t11));
    return (0, s.jsx)(a3.Section, { layout: "fixed", title: t10("editor.annotationsPanel.freeformSection.title"), children: (0, s.jsx)(sD, { elementsPerRow: 2, buttons: o10 }) });
  }, s$ = () => {
    var e10;
    let t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.appearance), n10 = (0, u.useGraphState)((e11) => e11.sourceLabel), a10 = (0, u.useGraphState)((e11) => e11.sourceUrl), o10 = (e11, t11) => {
      i10((i11) => ({ customAppearanceConfig: Object.assign(Object.assign({}, i11.customAppearanceConfig), { [e11]: t11 }) }));
    }, c10 = !(null == (e10 = r10.shouldHideSourceSection) || e10);
    return (0, s.jsxs)(a3.Section, { layout: "collapsible", title: t10("editor.annotationsPanel.captionAndSourceSection.title"), children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { label: t10("editor.annotationsPanel.captionAndSourceSection.caption"), value: !r10.shouldHideCaption, onChange: (e11) => o10("shouldHideCaption", !e11) }) }), (0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { label: t10("editor.annotationsPanel.captionAndSourceSection.source"), value: c10, onChange: (e11) => o10("shouldHideSourceSection", !e11) }) }), c10 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { htmlFor: "sourceUrl", children: t10("editor.annotationsPanel.captionAndSourceSection.url") }), (0, s.jsx)(u.Input, { id: "sourceUrl", defaultValue: null != a10 ? a10 : "", type: "url", onInput: (e11) => {
      let t11 = e11.currentTarget.value;
      i10({ sourceUrl: t11.trim() && !t11.includes("://") ? `https://${t11}` : t11 });
    } })] }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { htmlFor: "sourceLabel", children: t10("editor.annotationsPanel.captionAndSourceSection.name") }), (0, s.jsx)(u.Input, { id: "sourceLabel", defaultValue: null != n10 ? n10 : "", onInput: (e11) => {
      i10({ sourceLabel: e11.currentTarget.value });
    } })] })] })] });
  }, sE = [{ id: "column", defaultGraph: u.DEFAULT_COLUMN_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "column" === e10.type }, { id: "columnStacked", defaultGraph: u.DEFAULT_COLUMN_CHART_STACKED, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "columnStacked" === e10.type }, { id: "columnStackedFill", defaultGraph: u.DEFAULT_COLUMN_CHART_100_STACKED, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "columnStackedFill" === e10.type }, { id: "bar", defaultGraph: u.DEFAULT_BAR_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "bar" === e10.type }, { id: "barStacked", defaultGraph: u.DEFAULT_BAR_CHART_STACKED, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "barStacked" === e10.type }, { id: "barStackedFill", defaultGraph: u.DEFAULT_BAR_CHART_100_STACKED, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "barStackedFill" === e10.type }, { id: "line", defaultGraph: u.DEFAULT_LINE_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "line" === e10.type }, { id: "areaStacked", defaultGraph: u.DEFAULT_AREA_STACKED_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "areaStacked" === e10.type }, { id: "pie", defaultGraph: u.DEFAULT_PIE_CHART, isSelected: (e10) => "pie" === e10.type }, { id: "donut", defaultGraph: u.DEFAULT_DONUT_CHART, isSelected: (e10) => "donut" === e10.type }, { id: "scatter", defaultGraph: u.DEFAULT_SCATTER_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "scatter" === e10.type }, { id: "bubble", defaultGraph: u.DEFAULT_BUBBLE_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "bubble" === e10.type }, { id: "funnel", defaultGraph: u.DEFAULT_FUNNEL_CHART, supportedPowerUps: ["average", "trendline", "goal", "custom"], isSelected: (e10) => "funnel" === e10.type }, { id: "combo", defaultGraph: u.DEFAULT_COMBO_CHART_GROUPED_BARS, supportedPowerUps: ["average", "trendline", "goal", "custom"], comboPlotType: "grouped-bars", isSelected: (e10) => "combo" === e10.type }, { id: "heatmap", defaultGraph: u.DEFAULT_HEATMAP, isSelected: (e10) => "heatmap" === e10.type }, { id: "waterfall", defaultGraph: u.DEFAULT_WATERFALL_CHART, supportedPowerUps: ["goal", "custom"], isSelected: (e10) => "waterfall" === e10.type }, { id: "mekko", defaultGraph: u.DEFAULT_MEKKO_CHART, isSelected: (e10) => "mekko" === e10.type }, { id: "table", defaultGraph: u.DEFAULT_TABLE, isSelected: (e10) => "table" === e10.type }], sH = [{ label: "Goal", value: "goal" }], sF = () => {
    var e10, t10;
    let i10 = (0, u.useGraphState)((e11) => e11.computedConfig), r10 = null != (t10 = null == (e10 = sE.find((e11) => e11.isSelected(i10))) ? void 0 : e10.supportedPowerUps) ? t10 : [];
    return sH.filter((e11) => r10.includes(e11.value));
  }, sz = (e10) => {
    var { type: t10, label: i10, "aria-label": r10 = i10 } = e10, n10 = (0, o.z)(e10, ["type", "label", "aria-label"]);
    let a10 = (0, u.useUpdateGraphConfig)(), l10 = "goal" === t10 ? "customGoalLineLabel" : "customLineLabel", d2 = (0, u.useGraphState)((e11) => e11.computedConfig[l10]), [h2, p2] = (0, c.useState)(null === d2 ? "" : d2);
    return (0, s.jsx)(u.Input, Object.assign({ type: "text", value: h2, onChange: (e11) => {
      let t11 = e11.target.value;
      p2(t11), a10((e12) => ({ visualisationConfig: Object.assign(Object.assign({}, e12.visualisationConfig), { [l10]: "" === t11.trim() ? null : t11 }) }));
    }, "aria-label": r10 }, n10));
  }, s_ = () => {
    var e10;
    let t10 = (0, u.useGraphState)((e11) => e11.computedProperties.filter((e12) => (0, u.isNumericDataType)(e12.dataType.type))), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.comboPlotAxisCount), r10 = su();
    return (null == (e10 = t10.at(r10 && "single" !== i10 ? -1 : 0)) ? void 0 : e10.dataType.type) === u.DataType.Percentage;
  }, sG = (e10) => {
    var { type: t10, label: i10, "aria-label": r10 = i10 } = e10, n10 = (0, o.z)(e10, ["type", "label", "aria-label"]);
    let a10 = (0, l.W)(), d2 = (0, u.useUpdateGraphConfig)(), h2 = "goal" === t10 ? "yGoalValue" : "customLineValue", p2 = (0, u.useGraphState)((e11) => e11.computedConfig[h2]), f2 = s_(), [g2, m2] = (0, c.useState)(sU(p2, f2));
    return (0, c.useEffect)(() => m2(sU(p2, f2)), [f2, p2]), (0, s.jsx)(u.Input, Object.assign({ type: "number", placeholder: a10(f2 ? "editor.powerUpPanel.valueInput.percentagePlaceholder" : "editor.powerUpPanel.valueInput.numberPlaceholder"), value: g2, onChange: (e11) => {
      let t11 = e11.target.value;
      if (m2(t11), "" === t11.trim()) return d2((e12) => ({ visualisationConfig: Object.assign(Object.assign({}, e12.visualisationConfig), { [h2]: null }) }));
      let i11 = Number.parseFloat(t11);
      Number.isNaN(i11) || i11 > Number.MAX_SAFE_INTEGER || i11 < Number.MIN_SAFE_INTEGER || (f2 && (i11 /= 100), d2((e12) => ({ visualisationConfig: Object.assign(Object.assign({}, e12.visualisationConfig), { [h2]: i11 }) })));
    }, "aria-label": r10, iconAfter: f2 ? a10("editor.powerUpPanel.valueInput.percentageSymbol") : void 0 }, n10));
  }, sU = (e10, t10) => null === e10 ? "" : t10 ? `${sW(100 * e10)}` : `${e10}`, sW = (e10) => {
    let t10 = Number.parseFloat(e10.toFixed(4));
    return Number.isNaN(t10) ? e10 : t10;
  }, sZ = (e10) => {
    var { id: t10, "aria-label": i10 } = e10, r10 = (0, o.z)(e10, ["id", "aria-label"]);
    let n10 = (0, u.useUpdateGraphConfig)(), a10 = (0, u.useGraphState)((e11) => e11.computedConfig.xGoalValue), l10 = (0, u.useGraphState)((e11) => e11.computedConfig.locale), [d2, p2] = (0, c.useState)(sN(a10)), f2 = (0, c.useMemo)(() => (0, h.f)((e11) => {
      n10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { xGoalValue: e11 }) }));
    }, 200), [n10]);
    return (0, s.jsx)(u.Input, Object.assign({ value: d2, onChange: (e11) => {
      let t11 = e11.target.value;
      p2(t11), f2(sK(t11, l10) ? t11 : null);
    }, "aria-label": i10 }, r10));
  }, sN = (e10) => "string" == typeof e10 || "number" == typeof e10 ? String(e10) : null === e10 ? "" : e10, sK = (e10, t10) => {
    if ("" === e10.trim()) return false;
    let i10 = (0, u.getDateFormatMatch)(e10, t10);
    if (!(null == i10 ? void 0 : i10.dateFormat)) return false;
    try {
      let r10 = (0, u.stringToUTCDate)(e10, i10.dateFormat, t10).getUTCFullYear();
      return r10 >= 1950 && r10 <= 2200;
    } catch (e11) {
      return false;
    }
  }, sY = "@graphy@(null-value)", sq = ({ id: e10 }) => {
    let { Select: t10 } = aH(), i10 = (0, l.W)(), r10 = (0, u.useUpdateGraphConfig)(), n10 = (0, u.useGraphState)((e11) => e11.computedConfig.xGoalValue), { xValues: a10 } = (0, u.useChartInfo)(), o10 = (0, c.useMemo)(() => a10.filter((e11) => "string" == typeof e11 || "number" == typeof e11).map((e11) => ({ label: (0, u.formatTextValue)({ value: (0, u.decodeValue)(e11) }), value: String(e11) })), [a10]);
    return (0, s.jsx)(t10, { id: e10, width: "fit-content", options: [...o10, ...n10 ? [{ label: i10("editor.powerUpPanel.goalSection.anyXAxisValue"), value: sY }] : []], value: n10 ? String(n10) : void 0, onChange: (e11) => {
      r10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { xGoalValue: e11 === sY ? null : e11 }) }));
    }, placeholder: i10("editor.powerUpPanel.goalSection.selectValuePlaceholder"), "aria-label": i10("editor.powerUpPanel.goalSection.xAxisReferenceAriaLabel"), placement: "bottom", isWithinPortal: true });
  }, sX = ({ id: e10, isTimeSeriesData: t10 }) => {
    let i10 = (0, l.W)();
    return t10 ? (0, s.jsx)(sZ, { "aria-label": i10("editor.powerUpPanel.goalSection.xAxisReferenceAriaLabel"), id: e10 }) : (0, s.jsx)(sq, { id: e10 });
  }, sJ = () => {
    let e10 = (0, l.W)(), t10 = sF(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.computedConfig.customPowerUp) ? t11 : "none";
    }), n10 = (0, u.useGraphState)((e11) => e11.computedConfig), a10 = (0, u.useIsXGoalSupported)();
    return 0 === t10.length ? null : (0, s.jsx)(a5, { title: e10("editor.annotationsPanel.goalSection.title"), isChecked: "goal" === r10, onToggle: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { customPowerUp: e11 ? "goal" : null }) }));
    }, children: (0, s.jsx)(oi.List, { children: "goal" === r10 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Grid, { children: [(0, s.jsx)(oi.Label, { htmlFor: "goal-label", children: e10("editor.annotationsPanel.goalSection.labelControl") }), (0, s.jsx)(sz, { id: "goal-label", type: "goal", label: e10("editor.annotationsPanel.goalSection.labelControl"), placeholder: e10("editor.annotationsPanel.goalSection.labelPlaceholder"), "aria-label": e10("editor.annotationsPanel.goalSection.labelAriaLabel") })] }), (0, s.jsxs)(oi.Grid, { children: [(0, s.jsx)(oi.Label, { htmlFor: "goal-value", children: e10("editor.annotationsPanel.goalSection.valueControl") }), (0, s.jsx)(sG, { id: "goal-value", type: "goal", label: e10("editor.annotationsPanel.goalSection.valueControl"), "aria-label": e10("editor.annotationsPanel.goalSection.valueAriaLabel") })] }), a10 && (0, s.jsxs)(oi.Grid, { children: [(0, s.jsxs)(oi.Label, { htmlFor: "x-goal-value", children: [e10(n10.isTimeseriesData ? "editor.annotationsPanel.goalSection.byDate" : "editor.annotationsPanel.goalSection.xAxisValue"), " ", e10("editor.annotationsPanel.goalSection.optional")] }), (0, s.jsx)(sX, { isTimeSeriesData: n10.isTimeseriesData })] })] }) }) });
  }, sQ = ["heatmap", "table"], s0 = ({ closePanel: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), { highlightEditorRef: r10 } = (0, u.useAddonManager)(), [n10, a10] = (0, c.useState)(() => {
      var e11;
      return (null == (e11 = r10.current) ? void 0 : e11.getHighlightOptions()) || [];
    }), [o10, d2] = (0, c.useState)(false), h2 = 1 === n10.length;
    return sQ.includes(i10) ? null : (0, s.jsxs)(a3.Section, { layout: "collapsible", title: t10("editor.annotationsPanel.highlightSection.title"), preview: (0, s.jsx)(u.HighlightIcon, { size: "md" }), children: [(0, s.jsxs)(oi.List, { children: [(0, s.jsx)(se, { onClick: () => {
      var t11, i11, n11, s10;
      if (o10) d2(false), null == (t11 = r10.current) || t11.exitHighlightMode();
      else {
        d2(true);
        let t12 = (null == (i11 = r10.current) ? void 0 : i11.getHighlightOptions()) || [];
        if (a10(t12), 1 === t12.length) {
          let i12 = null == (n11 = t12[0]) ? void 0 : n11.annotation.highlight;
          i12 && (null == (s10 = r10.current) || s10.enterHighlightMode(i12), null == e10 || e10());
        }
      }
    }, icon: (0, s.jsx)(u.HighlightDuoToneIcon, { size: "xl" }), label: t10("editor.annotationsPanel.highlightSection.button") }), !h2 && o10 && (0, s.jsx)(sf, { options: n10, closePanel: () => null == e10 ? void 0 : e10() }), (0, s.jsx)(sP, {})] }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.annotationsPanel.highlightSection.fadeColorLabel") }), (0, s.jsx)(sl, {})] })] });
  }, s1 = () => (0, s.jsxs)("svg", { width: "18", height: "15", viewBox: "0 0 18 15", fill: "none", children: [(0, s.jsx)("path", { d: "M0 15V0H1.822V6.67969H9.84467V0H11.6667V15H9.84467V8.29102H1.822V15H0Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M17.5 5V15H15.9093V6.51367H15.8477L13.3333 8.07617V6.63086L15.9555 5H17.5Z", fill: "currentColor" })] }), s2 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.appearance.shouldHideTitle), r10 = (0, u.useGraphState)((e11) => e11.appearance.shouldHideSubtitle), n10 = (e11, i11) => {
      t10((t11) => ({ customAppearanceConfig: Object.assign(Object.assign({}, t11.customAppearanceConfig), { [e11]: i11 }) }));
    };
    return (0, s.jsxs)(a3.Section, { layout: "collapsible", title: e10("editor.annotationsPanel.titleAndSubtitleSection.title"), preview: (0, s.jsx)(s1, {}), children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { label: e10("editor.annotationsPanel.titleAndSubtitleSection.toggleTitle"), value: !i10, onChange: (e11) => n10("shouldHideTitle", !e11) }) }), (0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { label: e10("editor.annotationsPanel.titleAndSubtitleSection.subtitle"), value: !r10, onChange: (e11) => n10("shouldHideSubtitle", !e11) }) })] });
  }, s3 = [{ label: "Trend", value: "trendline", renderIcon: () => (0, s.jsx)(u.TrendIcon, {}) }, { label: "Average", value: "average", renderIcon: () => (0, s.jsx)(u.AverageLineIcon, {}) }], s5 = () => {
    var e10, t10;
    let i10 = (0, u.useGraphState)((e11) => e11.computedConfig), r10 = null != (t10 = null == (e10 = sE.find((e11) => e11.isSelected(i10))) ? void 0 : e10.supportedPowerUps) ? t10 : [];
    return s3.filter((e11) => r10.includes(e11.value));
  }, s4 = () => {
    let { Select: e10 } = aH(), t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.averageLineSeriesKey), { legendItems: n10 } = (0, u.useChartInfo)(), a10 = (0, c.useMemo)(() => n10.filter((e11) => !!e11.seriesKey).map(({ seriesKey: e11, formattedLabel: t11 }) => ({ label: t11, value: e11 })), [n10]), o10 = (0, c.useCallback)((e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { averageLineSeriesKey: e11 }) }));
    }, [i10]);
    return aD({ options: a10, value: r10, onChange: o10 }), (0, s.jsxs)(oi.Grid, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.annotationsPanel.averageLineSeries.label") }), (0, s.jsx)(e10, { options: a10, value: r10, onChange: o10, placeholder: t10("editor.annotationsPanel.averageLineSeries.placeholder"), "aria-label": t10("editor.annotationsPanel.averageLineSeries.ariaLabel"), width: "fill", placement: "bottom", isWithinPortal: true })] });
  }, s8 = () => {
    let { Select: e10 } = aH(), t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.trendLineType), n10 = [{ label: t10("editor.annotationsPanel.trendType.options.linear"), value: "linear" }, { label: t10("editor.annotationsPanel.trendType.options.exponential"), value: "exponential" }, { value: "quadratic", label: t10("editor.annotationsPanel.trendType.options.quadratic") }, { label: t10("editor.annotationsPanel.trendType.options.polynomial"), value: "polynomial" }, { label: t10("editor.annotationsPanel.trendType.options.logarithmic"), value: "logarithmic" }, { label: t10("editor.annotationsPanel.trendType.options.power"), value: "power" }, { label: t10("editor.annotationsPanel.trendType.options.loess"), value: "loess" }];
    return (0, s.jsxs)(oi.Grid, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.annotationsPanel.trendType.label") }), (0, s.jsx)(e10, { options: n10, value: r10, onChange: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { trendLineType: e11 }) }));
    }, placeholder: t10("editor.annotationsPanel.trendType.placeholder"), width: "fill", placement: "bottom", isWithinPortal: true })] });
  }, s9 = (e10) => (0, s.jsx)(u.TrendDuoToneIcon, { size: e10 }), s6 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.computedConfig.presetPowerUp) ? t11 : "none";
    });
    if (0 === s5().length) return null;
    let r10 = (e11) => (i11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { presetPowerUp: i11 ? e11 : null }) }));
    };
    return (0, s.jsxs)(a3.Section, { title: e10("editor.annotationsPanel.trendsAndAveragesSection.title"), layout: "collapsible", preview: s9("lg"), children: [(0, s.jsxs)(oi.List, { children: [(0, s.jsx)(oB, { icon: s9("lg"), label: e10("editor.annotationsPanel.trendsAndAveragesSection.trend"), onChange: r10("trendline"), value: "trendline" === i10 }), "trendline" === i10 && (0, s.jsx)(s8, {})] }), (0, s.jsxs)(oi.List, { children: [(0, s.jsx)(oB, { icon: (0, s.jsx)(u.AverageDuoToneIcon, { size: "lg" }), label: e10("editor.annotationsPanel.trendsAndAveragesSection.average"), onChange: r10("average"), value: "average" === i10 }), "average" === i10 && (0, s.jsx)(s4, {})] })] });
  }, s7 = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), r10 = u.BAR_VIZ_TYPES.includes(i10), n10 = oJ(i10);
    return (null == n10 ? void 0 : n10.CrossAxisControls) ? (0, s.jsx)(a3.Section, Object.assign({ layout: "fixed", title: t10(r10 ? "editor.axesPanel.crossAxisSection.xAxis" : "editor.axesPanel.crossAxisSection.yAxis") }, e10, { children: (0, s.jsx)(n10.CrossAxisControls, { title: t10("editor.axesPanel.controls.visible") }) })) : null;
  }, le = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), r10 = u.BAR_VIZ_TYPES.includes(i10), n10 = oJ(i10);
    return (null == n10 ? void 0 : n10.MainAxisControls) ? (0, s.jsx)(a3.Section, Object.assign({ layout: "fixed", title: t10(r10 ? "editor.axesPanel.mainAxisSection.yAxis" : "editor.axesPanel.mainAxisSection.xAxis") }, e10, { children: (0, s.jsx)(n10.MainAxisControls, { title: t10("editor.axesPanel.controls.visible") }) })) : null;
  }, lt = d.z.div`
  width: 16px;
  height: 16px;
  border-radius: 5px;
  position: relative;
  overflow: hidden;
  transition: background-color 200ms ease-in-out;
`, li = (0, d.z)(lt)`
  &:before {
    display: block;
    content: '';
    background: conic-gradient(in hsl longer hue, red 0 100%);
    position: absolute;
    inset: -1px;
    filter: blur(1px);
  }
`, lr = (0, d.z)(lt)`
  background-color: ${(0, u.themeVar)("grey100")};
  ${(0, u.checkeredBackground)(1.4, (0, u.themeVar)("textPrimary"), 0.1)};
`, ln = { sm: { size: 16 }, md: { size: 20 } }, la = ({ theme: e10, backgroundColor: t10, variant: i10 = "sm" }) => {
    let { size: r10 } = ln[i10], n10 = { width: `${r10}px`, height: `${r10}px`, boxShadow: u.elevation.xs };
    return "transparent" === t10 ? (0, s.jsx)(lr, { style: n10 }) : (0, s.jsx)(u.ThemeProvider, { theme: e10, children: "transparent" === t10 ? (0, s.jsx)(lr, { style: n10 }) : (0, s.jsx)(lt, { style: Object.assign(Object.assign({}, n10), { backgroundColor: t10 }) }) });
  }, lo = { solid: { graphBackground: (0, u.themeVar)("grey100"), legendBackground: (0, u.themeVar)("defaultBackground"), shouldTintBackground: false }, grey: { graphBackground: (0, u.themeVar)("grey85"), legendBackground: "transparent", shouldTintBackground: false }, tint: { graphBackground: (0, u.themeVar)("grey100"), shouldTintBackground: true, legendBackground: "transparent" }, custom: { graphBackground: (e10) => "dark" === e10 ? "#000000" : "#FFFFFF", shouldTintBackground: false, legendBackground: "transparent" }, transparent: { graphBackground: "transparent", shouldTintBackground: false, legendBackground: "transparent" } }, ls = () => {
    let e10, t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.theme), n10 = (0, u.useGraphState)((e11) => e11.vizPalette[0]), a10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.appearance.shouldTintBackground) && t11;
    }), o10 = [{ label: t10("dark" === r10.colorScheme ? "editor.colorPanel.backgroundSection.black" : "editor.colorPanel.backgroundSection.white"), value: "solid", renderIcon: () => (0, s.jsx)(la, { theme: r10, backgroundColor: (0, u.themeVar)("grey100") }) }, { label: t10("editor.colorPanel.backgroundSection.grey"), value: "grey", renderIcon: () => (0, s.jsx)(la, { theme: r10, backgroundColor: (0, u.themeVar)("grey85") }) }, { label: t10("editor.colorPanel.backgroundSection.tint"), value: "tint", renderIcon: () => (0, s.jsx)(la, { theme: r10, backgroundColor: (0, u.getGraphBackgroundColor)({ colorScheme: r10.colorScheme, graphBackground: (0, u.themeVar)("grey100"), shouldTintBackground: true, vizColor: n10 }) }) }, { label: t10("editor.colorPanel.backgroundSection.custom"), value: "custom", renderIcon: () => (0, s.jsx)(li, {}) }, { label: t10("editor.colorPanel.backgroundSection.none"), value: "transparent", renderIcon: () => (0, s.jsx)(la, { theme: r10, backgroundColor: "transparent" }) }], c10 = (e10 = r10.values.graphBackground, "transparent" === e10 ? "transparent" : a10 ? "tint" : e10 === (0, u.themeVar)("grey100") ? "solid" : e10 === (0, u.themeVar)("grey85") ? "grey" : "custom");
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(oV, { itemLayout: "stacked", variant: "alternate", buttons: o10, value: c10, onChange: (e11) => {
      let t11 = lo[e11], n11 = "function" == typeof t11.graphBackground ? t11.graphBackground(r10.colorScheme) : t11.graphBackground;
      i10((e12) => ({ themeOverrides: Object.assign(Object.assign({}, e12.themeOverrides), { graphBackground: n11, legendBackground: t11.legendBackground }), customAppearanceConfig: Object.assign(Object.assign({}, e12.customAppearanceConfig), { shouldTintBackground: t11.shouldTintBackground }) }));
    } }), "custom" === c10 ? (0, s.jsx)(u.ColorInput, { value: r10.values.graphBackground.startsWith("#") ? r10.values.graphBackground : "#000000", onChange: (e11) => i10((t11) => ({ themeOverrides: Object.assign(Object.assign({}, t11.themeOverrides), { graphBackground: e11 }) })) }) : null] });
  }, ll = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.theme), r10 = (0, u.useGraphState)((e11) => e11.vizPalette[0]), n10 = (0, u.useGraphState)((e11) => e11.appearance.shouldTintBackground);
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.colorPanel.backgroundSection.title"), preview: (0, s.jsx)(la, { variant: "md", theme: i10, backgroundColor: (0, u.getGraphBackgroundColor)({ colorScheme: i10.colorScheme, graphBackground: i10.values.graphBackground, shouldTintBackground: n10, vizColor: r10 }) }) }, e10, { children: (0, s.jsx)(a3.Controls, { children: (0, s.jsx)(ls, {}) }) }));
  }, lc = ({ label: e10, appearance: t10, onChange: i10 }) => {
    let r10 = (0, u.getCustomBorderStyle)(t10);
    return (0, s.jsx)(u.ColorInput, { variant: "alternative", label: e10, value: r10, onChange: (e11) => {
      i10(e11);
    } });
  }, lu = d.z.svg`
  display: block;
  & rect {
    transition: rx 200ms ease-in-out;
  }
`, ld = d.z.div`
  box-shadow: ${u.elevation.xs};
`, lh = d.z.div`
  width: 100%;
  height: 100%;
  transition: background-color 200ms ease-in-out;
`, lp = { sm: { size: 16, strokeSizes: [1] }, md: { size: 20, strokeSizes: [1.5, 2, 2.5, 3] } }, lf = ({ colorScheme: e10 = "light", type: t10, variant: i10 = "sm", hasRoundedCorners: r10 = true, color: n10, stroke: a10 }) => {
    var o10;
    let { size: l10, strokeSizes: c10 } = lp[i10], d2 = 5 * !!r10, h2 = c10[0];
    void 0 !== a10 && (h2 = a10 > 0 ? null != (o10 = c10[Math.min(Math.floor(Math.max(0, Math.min(64, a10)) / 64 * c10.length), c10.length - 1)]) ? o10 : c10[0] : 0);
    let p2 = `${t10}-${e10}-${h2}-${l10}-${n10}-mask`, f2 = (0, u.getChartBorderStyles)({ colorScheme: e10, theme: "custom", palette: null, borderColor: n10, borderType: t10 });
    return "grey" === t10 && (f2 = Object.assign(Object.assign({}, f2), { backgroundColor: "dark" === e10 ? u.graphyDarkTheme.values.grey70 : u.graphyLightTheme.values.grey70 })), (0, s.jsx)(ld, { style: { borderRadius: `${d2}px` }, children: (0, s.jsxs)(lu, { viewBox: `0 0 ${l10} ${l10}`, width: l10, height: l10, children: [(0, s.jsx)("defs", { children: (0, s.jsx)("mask", { id: p2, children: (0, s.jsx)("rect", { x: h2 / 2, y: h2 / 2, width: l10 - h2, height: l10 - h2, strokeWidth: h2, stroke: "white", rx: d2, fill: "none" }) }) }), (0, s.jsx)("foreignObject", { x: "0", y: "0", width: l10, height: l10, mask: `url(#${p2})`, children: (0, s.jsx)(lh, { style: Object.assign({}, f2) }) })] }) });
  }, lg = ({ theme: e10, seriesConfig: t10, palette: i10, colorScheme: r10 }) => {
    let n10 = [];
    return ("customPalette" === e10 || "brandKit" === e10 || "custom" === e10) && t10 && (n10 = Object.values(t10).map((e11) => null == e11 ? void 0 : e11.color).filter((e11) => !!e11)), 0 === n10.length && (n10 = aj(e10, i10, r10)), n10;
  }, lm = ({ seriesConfig: e10, theme: t10, palette: i10, borderType: r10, colorScheme: n10, value: a10, onChange: o10, hasRoundedCorners: c10 }) => {
    var d2;
    let h2 = (0, l.W)(), p2 = a10;
    p2 && !p2.startsWith("#") && (p2 = null != (d2 = aS(p2, t10)) ? d2 : a10);
    let f2 = [];
    switch (r10) {
      case "custom":
        return null;
      case "solid": {
        let r11 = (({ theme: e11, palette: t11, colorScheme: i11, seriesConfig: r12, hasRoundedCorners: n11 }) => [...new Set(lg({ theme: e11, palette: t11, colorScheme: i11, seriesConfig: r12 }))].map((e12) => ({ tooltip: e12.toUpperCase(), value: e12.toUpperCase(), renderIcon: () => (0, s.jsx)(lf, { colorScheme: i11, color: e12, type: "solid", hasRoundedCorners: n11 }) })))({ theme: t10, palette: i10, colorScheme: n10, seriesConfig: e10, hasRoundedCorners: c10 });
        f2.push(...r11);
        break;
      }
      case "gradient": {
        let r11 = (({ theme: e11, palette: t11, colorScheme: i11, seriesConfig: r12, hasRoundedCorners: n11 }) => lg({ theme: e11, palette: t11, colorScheme: i11, seriesConfig: r12 }).map((e12) => ({ tooltip: e12.toUpperCase(), value: e12.toUpperCase(), renderIcon: () => (0, s.jsx)(lf, { colorScheme: i11, color: e12, type: "gradient", hasRoundedCorners: n11 }) })))({ theme: t10, palette: i10, colorScheme: n10, seriesConfig: e10, hasRoundedCorners: c10 });
        f2.push(...r11);
        break;
      }
      case "preset": {
        let e11 = (({ colorScheme: e12, hasRoundedCorners: t11, t: i11 }) => {
          let r11 = { lilac: i11("editor.colorPanel.presetGradients.lilac"), neon_pink: i11("editor.colorPanel.presetGradients.neonPink"), blackberry: i11("editor.colorPanel.presetGradients.blackberry"), sun: i11("editor.colorPanel.presetGradients.sun"), iceland: i11("editor.colorPanel.presetGradients.iceland"), sunset: i11("editor.colorPanel.presetGradients.sunset"), ultraviolet: i11("editor.colorPanel.presetGradients.ultraviolet"), purple: i11("editor.colorPanel.presetGradients.purple"), ice_cream: i11("editor.colorPanel.presetGradients.iceCream"), mint: i11("editor.colorPanel.presetGradients.mint"), cool: i11("editor.colorPanel.presetGradients.cool"), fresh: i11("editor.colorPanel.presetGradients.fresh") };
          return u.GRAPHY_GRADIENT_BORDER_STYLES.map((i12) => ({ tooltip: r11[i12], value: i12, renderIcon: () => (0, s.jsx)(lf, { colorScheme: e12, color: i12, type: "preset", hasRoundedCorners: t11 }) }));
        })({ colorScheme: n10, hasRoundedCorners: c10, t: h2 });
        f2.push(...e11);
      }
    }
    return (0, s.jsx)(oV, { variant: "simple", buttons: f2, value: null != p2 ? p2 : void 0, onChange: o10 });
  }, lx = ({ appearance: e10, onChange: t10, isDisabled: i10 }) => {
    var r10;
    return (0, s.jsx)(o4, { id: "borderStroke", value: null != (r10 = e10.borderStroke) ? r10 : u.ChartBorderStrokeWidth.stroke, onChange: t10, min: 1, max: 64, step: 1, disabled: i10 });
  }, lC = d.z.div`
  width: 16px;
  height: 16px;
  border-radius: ${({ hasRoundedCorners: e10 = true }) => e10 ? "5px" : "0px"};
  position: relative;
  overflow: hidden;
  border: solid 1px ${(0, u.themeVar)("grey70")};

  &:before {
    display: block;
    content: '';
    background: conic-gradient(in hsl longer hue, red 0 100%);
    position: absolute;
    inset: -1px;
    filter: blur(1px);
  }
`, lv = ({ appearance: e10, onChange: t10, isDisabled: i10 }) => {
    let r10 = (0, l.W)(), { selectedOption: n10 } = aL(e10, "borderType", u.CHART_BORDER_TYPES.filter((e11) => "none" !== e11)), a10 = (0, u.useGraphState)((e11) => e11.vizPalette), o10 = (0, u.useGraphState)((e11) => e11.theme), c10 = "mono" === e10.theme ? Math.floor(a10.length / 2) : 0, d2 = [{ label: r10("editor.colorPanel.borderType.solid"), value: "solid", renderIcon: () => (0, s.jsx)(lf, { colorScheme: o10.colorScheme, type: "solid", color: a10[c10], hasRoundedCorners: e10.hasRoundedCorners }) }, { label: r10("editor.colorPanel.borderType.gradient"), value: "gradient", renderIcon: () => (0, s.jsx)(lf, { colorScheme: o10.colorScheme, type: "gradient", color: a10[c10], hasRoundedCorners: e10.hasRoundedCorners }) }, { label: r10("editor.colorPanel.borderType.grey"), value: "grey", renderIcon: () => (0, s.jsx)(lf, { colorScheme: o10.colorScheme, type: "grey", hasRoundedCorners: e10.hasRoundedCorners }) }, { label: r10("editor.colorPanel.borderType.preset"), value: "preset", renderIcon: () => (0, s.jsx)(lf, { colorScheme: o10.colorScheme, type: "preset", color: "ice_cream", hasRoundedCorners: e10.hasRoundedCorners }) }, { label: r10("editor.colorPanel.borderType.custom"), value: "custom", renderIcon: () => (0, s.jsx)(lC, { hasRoundedCorners: e10.hasRoundedCorners }) }, { label: r10("editor.colorPanel.borderType.none"), value: "none", renderIcon: () => (0, s.jsx)(lf, { type: "none", hasRoundedCorners: e10.hasRoundedCorners }) }], h2 = 0 === e10.borderStroke ? "none" : null == n10 ? void 0 : n10.value;
    return (0, s.jsx)(oV, { itemLayout: "stacked", variant: "alternate", buttons: d2, value: h2, onChange: t10, isDisabled: i10 });
  }, lb = [{ value: "rounded", label: (0, s.jsx)((e10) => (0, s.jsx)("svg", Object.assign({ role: "img", viewBox: "0 0 14 12", stroke: "currentColor", fill: "none" }, e10, { children: (0, s.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M11.75 11.417L11.75 4.75033C11.75 2.54119 9.95914 0.750325 7.75 0.750325L0.749999 0.750326", strokeWidth: "2", strokeLinecap: "round", stroke: "currentColor", fill: "none" }) })), { width: (0, u.space)(1.6), height: (0, u.space)(1.6) }) }, { value: "sharp", label: (0, s.jsx)((e10) => (0, s.jsx)("svg", Object.assign({ role: "img", viewBox: "0 0 14 12", stroke: "currentColor", fill: "none" }, e10, { children: (0, s.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M11.75 11.417L11.75 0.750325L0.749999 0.750326", strokeWidth: "2", strokeLinecap: "round", stroke: "currentColor", fill: "none" }) })), { width: (0, u.space)(1.6), height: (0, u.space)(1.6) }) }], ly = ({ appearance: e10, onAppearanceChange: t10 }) => {
    let i10 = false === e10.hasRoundedCorners ? "sharp" : "rounded";
    return (0, s.jsx)(oV, { buttons: lb, value: i10, onChange: (e11) => {
      t10((t11) => Object.assign(Object.assign({}, t11), { hasRoundedCorners: "rounded" === e11 }));
    }, variant: "alternate" });
  }, lj = (e10) => {
    let t10 = (0, l.W)(), { setAppearance: i10, selectedTheme: r10, selectedPalette: n10, selectedBorderStroke: a10, selectedBorderType: o10, selectedBorderColor: c10, handleBorderColorChange: d2, handleBorderStrokeChange: h2, handleBorderTypeChange: p2 } = az((e11) => ({ setAppearance: e11.setAppearance, selectedTheme: e11.selectedTheme, selectedPalette: e11.selectedPalette, selectedBorderStroke: e11.selectedBorderStroke, selectedBorderType: e11.selectedBorderType, selectedBorderColor: e11.selectedBorderColor, handleBorderColorChange: e11.handleBorderColorChange, handleBorderStrokeChange: e11.handleBorderStrokeChange, handleBorderTypeChange: e11.handleBorderTypeChange })), f2 = (0, u.useGraphState)((e11) => e11.appearance), g2 = (0, u.useGraphState)((e11) => e11.theme), m2 = "custom" === o10 || "solid" === o10 || "gradient" === o10 || "preset" === o10, x2 = "solid" === o10 || "gradient" === o10 || "preset" === o10, C2 = "none" !== o10, v2 = "none" !== o10;
    return (0, s.jsx)(a3.Section, Object.assign({ preview: (0, s.jsx)(lf, { variant: "md", colorScheme: g2.colorScheme, color: c10, type: o10, stroke: a10, hasRoundedCorners: f2.hasRoundedCorners }), layout: "collapsible", title: t10("editor.colorPanel.borderSection.title") }, e10, { children: (0, s.jsxs)(a3.Controls, { children: [(0, s.jsx)(lv, { appearance: f2, onChange: p2 }), m2 && (0, s.jsxs)(oi.Stack, { children: ["custom" === o10 && (0, s.jsx)(oi.Label, { children: t10("editor.colorPanel.borderSection.borderColor") }), x2 && (0, s.jsx)(lm, { hasRoundedCorners: f2.hasRoundedCorners, seriesConfig: f2.seriesConfig, theme: r10, palette: n10, borderType: o10, colorScheme: g2.colorScheme, value: null != c10 ? c10 : null, onChange: d2 }), "custom" === o10 && (0, s.jsx)(lc, { appearance: f2, onChange: d2 })] }), C2 && (0, s.jsxs)(oi.Stack, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.colorPanel.borderSection.thickness") }), (0, s.jsx)(lx, { appearance: f2, onChange: h2 })] }), v2 && (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.colorPanel.borderSection.cornerRadius") }), (0, s.jsx)(ly, { appearance: f2, onAppearanceChange: i10 })] })] }) }));
  }, lS = d.z.span`
  display: flex;
  align-items: center;
  gap: ${(0, u.space)(1)};
`, lw = d.z.div`
  ${u.resetFontSize}
  width: 100%;
  display: flex;
  gap: ${(0, u.space)(0.5)};
  align-items: center;
`, lP = d.z.div`
  display: flex;
  align-items: center;
  padding: ${(0, u.space)(0.5)} ${(0, u.space)(0.75)};
  ${u.darkModeOnly} {
    background-color: ${(0, u.themeVar)("grey80")};
  }

  ${u.lightModeOnly} {
    background-color: ${(0, u.themeVar)("grey85")};
  }
  border-radius: ${u.radii.md};
  height: ${(0, u.space)(3.2)};
  gap: ${(0, u.space)(0.24)};
  flex: 0;
`, lV = d.z.div`
  font: ${(0, u.themeVar)("fontColorSelectLabel")};
  align-items: center;
  padding: 0 ${(0, u.space)(0.75)};
  flex: 1;
  text-wrap: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
`, lT = d.z.div`
  ${u.resetFontSize}
  user-select: none;
  z-index: ${u.zIndices.popover};
  ${u.darkModeOnly} {
    background-color: ${(0, u.themeVar)("grey85")};
  }

  ${u.lightModeOnly} {
    background-color: ${(0, u.themeVar)("grey100")};
  }
  border-radius: ${u.radii.lg};
  max-width: var(--radix-popover-content-available-width);
  color: ${(0, u.themeVar)("textPrimary")};
`, lA = d.z.div`
  position: relative;
  background-color: ${(0, u.themeVar)("overlayBackground")};
  border-radius: ${u.radii.lg};
  box-shadow: ${u.elevation.md};
  border: 1px solid transparent;
  overflow: hidden;
    padding: ${(0, u.space)(1)};

  &::before {
    pointer-events: none;
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    ${(0, u.gradientBorder)((0, u.themeVar)("overlayBorderGradient"), 1, "lg")}
`;
  d.z.div`
  ${u.resetFontSize}
  ${({ $hasError: e10, $variant: t10, $isFocused: i10 }) => (0, u.inputAppearance)({ variant: t10, hasError: e10, isFocused: i10 })}
    user-select: none;
  display: flex;
  align-items: center;
  gap: ${(0, u.space)(1)};
  padding: ${(0, u.space)(0.6)} ${(0, u.space)(1)};
  color: ${(0, u.themeVar)("textPrimary")};

  ${({ $isDisabled: e10 }) => e10 && d.m`
      pointer-events: none;
      opacity: 0.5;
    `}
`;
  let lO = d.z.div`
  ${u.resetFontSize}
  ${({ $hasError: e10, $variant: t10, $isFocused: i10 }) => (0, u.inputAppearance)({ variant: t10, hasError: e10, isFocused: i10 })}
    display: flex;
  padding: ${(0, u.space)(0.6)} ${(0, u.space)(1)};
`, lk = d.z.input`
  ${({ $isDisabled: e10 }) => (0, u.rawInput)({ isDisabled: e10 })}
  ${({ $hasError: e10, $variant: t10, $isFocused: i10 }) => (0, u.inputText)({ variant: t10, hasError: e10, isFocused: i10 })}
    color: ${(0, u.themeVar)("textPrimary")};

  ${({ $isDisabled: e10 }) => e10 && d.m`
      pointer-events: none;
      opacity: 0.5;
    `}
`;
  d.z.div`
  width: 1.4em;
  height: 1.4em;
  border-radius: 50%;
  border: 1px solid ${(0, u.themeVar)("grey70")};
`, d.z.span`
  font: ${(0, u.themeVar)("fontInput")};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
`;
  let lL = d.z.div`
  ${u.resetFontSize}
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(1)};
  width: 18em;
`, lM = (0, d.z)(tr.f)`
  width: 100%;
  aspect-ratio: 1;
  border-radius: ${u.radii.md};
  border: 1px solid ${(0, u.themeVar)("grey90")};
`, lD = (0, d.z)(tn.f)`
  position: relative;
  width: 100%;
`, lR = (0, d.z)(ta.p)`
  display: flex;
  width: 100%;
  height: 1.5em;
  border-radius: ${u.radii.sm};
  border: 1px solid ${(0, u.themeVar)("grey90")};
`, lB = (0, d.z)(to.V)`
  border: 2px solid ${(0, u.themeVar)("white")};
  box-shadow: ${u.elevation.sm};
  width: 2em;
  height: 2em;
  top: 50%;
  border-radius: 50%;
`;
  d.z.div`
  ${u.resetFontSize}
  user-select: none;
  z-index: ${u.zIndices.popover};
  background: ${(0, u.themeVar)("grey100")};
  border-radius: ${u.radii.md};
  box-shadow: ${u.elevation.md};
  border: 1px solid ${(0, u.themeVar)("grey90")};
  max-width: var(--radix-popover-content-available-width);
  color: ${(0, u.themeVar)("textPrimary")};
`, d.z.div`
  display: flex;
  flex-direction: column;
  gap: ${(0, u.space)(1)};
  padding: ${(0, u.space)(1.5)};
`, d.z.div`
  font: ${(0, u.themeVar)("fontMenuTitle")};
  color: ${(0, u.themeVar)("textPrimary")};
`;
  let lI = ({ initialValue: e10, onChange: t10, onEnterPress: i10 }) => {
    let [r10, n10] = (0, c.useState)((0, ts.h)(null != e10 ? e10 : "#af9af7").toFormat("hsb")), [a10, o10] = (0, c.useState)((0, ts.h)(null != e10 ? e10 : "#af9af7").toString("hex"));
    return (0, s.jsx)(tl.f, { value: r10, onChange: (e11) => {
      n10(e11), o10(e11.toString("hex")), t10(e11.toString("hex"));
    }, children: (0, s.jsxs)(lL, { children: [(0, s.jsx)(lM, { colorSpace: "hsb", xChannel: "saturation", yChannel: "brightness", children: (0, s.jsx)(lB, {}) }), (0, s.jsx)(lD, { colorSpace: "hsb", channel: "hue", children: (0, s.jsx)(lR, { children: (0, s.jsx)(lB, {}) }) }), (0, s.jsx)(lO, { children: (0, s.jsx)(lk, { placeholder: "#000000", value: a10, onChange: (e11) => {
      o10(e11.target.value);
      try {
        let i11 = e11.target.value.trim();
        i11.startsWith("#") || (i11 = `#${i11}`);
        let r11 = (0, ts.h)(i11);
        n10(r11), t10(r11.toString("hex"));
      } catch (e12) {
      }
    }, onKeyDown: (e11) => {
      "Enter" === e11.key && (e11.preventDefault(), e11.stopPropagation(), i10());
    }, onKeyDownCapture: (e11) => {
      "Backspace" === e11.key && e11.stopPropagation();
    }, autoFocus: true }) })] }) });
  }, l$ = ({ label: e10, value: t10, onChange: i10, options: r10 = [], children: n10 }) => r10.length > 0 ? (0, s.jsx)(lE, { label: e10, value: t10, onChange: i10, options: r10, children: n10 }) : (0, s.jsx)(lH, { label: e10, value: t10, onChange: i10, children: n10 }), lE = ({ label: e10, value: t10, onChange: i10, options: r10, children: n10 }) => {
    let { Select: a10 } = aH(), o10 = (0, c.useMemo)(() => r10.map((e11) => ({ label: e11, value: e11 })), [r10]), l10 = (0, c.useCallback)((e11) => (0, s.jsxs)(lS, { children: [(0, s.jsx)(u.ColorPaletteIcon, { palette: [e11.value], maxColors: 1, size: "sm" }), e11.label] }), []), d2 = (0, c.useCallback)((e11) => (0, s.jsx)(u.ColorPaletteIcon, { palette: [e11.value], maxColors: 1, size: "sm" }), []);
    return (0, s.jsxs)(lw, { children: [(0, s.jsx)(a10, { options: o10, value: t10, onChange: i10, renderOption: l10, renderSelectedOption: d2, placement: "left-start", isWithinPortal: true, width: "fit-content" }), (0, s.jsx)(lV, { children: e10 }), n10] });
  }, lH = ({ label: e10, value: t10, onChange: i10, children: r10 }) => {
    let n10 = (0, u.useSafePortalContext)(), [a10, o10] = (0, c.useState)(false);
    return (0, s.jsxs)(eE.f.Root, { open: a10, onOpenChange: () => {
      o10((e11) => !e11);
    }, children: [(0, s.jsxs)(lw, { children: [(0, s.jsx)(eH.f.Trigger, { children: (0, s.jsxs)(lP, { children: [(0, s.jsx)(u.ColorPaletteIcon, { palette: [null != t10 ? t10 : "transparent"], maxColors: 1, size: "sm" }), (0, s.jsx)(u.CaretDownIcon, { size: "xs" })] }) }), (0, s.jsx)(lV, { children: e10 }), r10] }), (0, s.jsx)(eF.f.Portal, { container: null == n10 ? void 0 : n10.container, children: (0, s.jsx)(u.PortalThemeProvider, { children: (0, s.jsx)(lT, { as: ez.f.Content, align: "start", side: "left", sideOffset: (0, u.spaceToPx)(1), children: (0, s.jsx)(lA, { children: (0, s.jsx)(lI, { initialValue: t10, onChange: i10, onEnterPress: () => {
      o10(false);
    } }) }) }) }) })] });
  }, lF = ({ appearance: e10, onAppearanceChange: t10, seriesConfigKey: i10, patternType: r10 }) => {
    let { Select: n10 } = aH(), { options: a10, selectedOption: o10, handleChange: c10, iconByValue: d2 } = (({ appearance: e11, onAppearanceChange: t11, seriesConfigKey: i11, patternType: r11 }) => {
      var n11, a11, o11;
      let c11 = (0, l.W)(), d3 = (0, u.useTheme)(), h2 = null === r11 ? [] : (o11 = d3.values.textPrimary, "mixed" === r11 ? [{ label: c11("editor.customThemeEditor.patterns.solid"), value: "solid", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "bar", fill: o11 }) }, { label: c11("editor.customThemeEditor.patterns.pattern"), value: "pattern", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "bar", fill: o11, pattern: "hatched" }) }] : "line" === r11 ? [{ label: c11("editor.customThemeEditor.patterns.solid"), value: "solid", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "line", fill: o11 }) }, { label: c11("editor.customThemeEditor.patterns.dotted"), value: "dotted", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "line", fill: o11, pattern: "dotted" }) }, { label: c11("editor.customThemeEditor.patterns.dashed"), value: "dashed", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "line", fill: o11, pattern: "hatched" }) }] : "bar" === r11 ? [{ label: c11("editor.customThemeEditor.patterns.solid"), value: "solid", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "bar", fill: o11 }) }, { label: c11("editor.customThemeEditor.patterns.hatched"), value: "hatched", icon: (0, s.jsx)(u.LegendSymbol, { symbol: "bar", fill: o11, pattern: "hatched" }) }] : []), { lineType: p2 = "solid", fillType: f2 = "solid" } = null != (a11 = null == (n11 = e11.seriesConfig) ? void 0 : n11[i11]) ? a11 : {}, g2 = h2.find((e12) => {
        if ("mixed" === r11) {
          let t12 = "dashed" === p2 || "hatched" === f2;
          return "pattern" === e12.value && t12 || "solid" === e12.value && !t12;
        }
        return e12.value === ("line" === r11 ? p2 : f2);
      }), m2 = h2.map(({ label: e12, value: t12 }) => ({ label: e12, value: t12 })), x2 = m2.find((e12) => e12.value === (null == g2 ? void 0 : g2.value));
      return { options: m2, selectedOption: x2, handleChange: (e12) => {
        t11("mixed" !== r11 ? (t12) => {
          var n12;
          return Object.assign(Object.assign({}, t12), { seriesConfig: Object.assign(Object.assign({}, t12.seriesConfig), { [i11]: Object.assign(Object.assign({}, null == (n12 = t12.seriesConfig) ? void 0 : n12[i11]), { ["line" === r11 ? "lineType" : "fillType"]: e12 }) }) });
        } : (t12) => {
          var r12;
          return Object.assign(Object.assign({}, t12), { seriesConfig: Object.assign(Object.assign({}, t12.seriesConfig), { [i11]: Object.assign(Object.assign({}, null == (r12 = t12.seriesConfig) ? void 0 : r12[i11]), { lineType: "solid" === e12 ? "solid" : "dotted" === e12 ? "dotted" : "dashed", fillType: "solid" === e12 ? "solid" : "hatched" }) }) });
        });
      }, iconByValue: new Map(h2.map(({ value: e12, icon: t12 }) => [e12, t12])) };
    })({ appearance: e10, onAppearanceChange: t10, seriesConfigKey: i10, patternType: r10 });
    return 0 === a10.length ? null : (0, s.jsx)(n10, { options: a10, value: null == o10 ? void 0 : o10.value, onChange: c10, renderOption: (e11) => (0, s.jsxs)(lS, { children: [d2.get(e11.value), e11.label] }), renderSelectedOption: (e11) => {
      var t11;
      return null != (t11 = d2.get(e11.value)) ? t11 : null;
    }, placement: "left-start", isWithinPortal: true, width: "fit-content" });
  }, lz = () => {
    let e10 = az((e11) => e11.setAppearance), t10 = (0, u.useGraphState)((e11) => e11.appearance), i10 = az((e11) => e11.customColorInputs), r10 = (0, u.useGraphState)((e11) => e11.computedConfig), n10 = (0, u.useGraphState)((e11) => e11.customPalettes), a10 = lG(t10, (0, u.useGraphState)((e11) => e11.theme.colorScheme), "waterfall" === r10.type, n10), o10 = (0, u.isSingleMeasureBarChart)(r10) || "funnel" === r10.type;
    return (0, s.jsx)(oi.List, { children: i10.map(({ text: n11, seriesConfigKey: l10, symbol: c10, color: u2 }) => {
      var d2, h2, p2;
      let f2 = null != (p2 = null == (h2 = null == (d2 = t10.seriesConfig) ? void 0 : d2[l10]) ? void 0 : h2.color) ? p2 : u2;
      return (0, s.jsx)(l$, { value: f2, label: n11, onChange: (t11) => {
        e10((e11) => {
          let n12 = Object.assign({}, e11.seriesConfig);
          if (aT(e11, r10)) for (let e12 of i10) e12.color && (n12[e12.seriesConfigKey] = Object.assign(Object.assign({}, n12[e12.seriesConfigKey]), { color: e12.color }));
          return n12[l10] = Object.assign(Object.assign({}, n12[l10]), { color: t11 }), Object.assign(Object.assign({}, e11), { seriesConfig: n12 });
        });
      }, options: a10, children: !o10 && (0, s.jsx)(lF, { appearance: t10, onAppearanceChange: e10, seriesConfigKey: l10, patternType: l_(c10) }) }, l10);
    }) });
  }, l_ = (e10) => void 0 === e10 ? "mixed" : "bar" === e10 ? "bar" : "line" === e10 ? "line" : null, lG = (e10, t10, i10, r10) => {
    let n10 = i10 ? "waterfall" : "bar";
    if ("custom" !== e10.theme && "brandKit" !== e10.theme) return "mono" === e10.theme ? [...new Set((0, u.getPresetPalette)(Object.assign(Object.assign({}, e10), { vizType: n10, colorScheme: t10 }), 7))] : "customPalette" === e10.theme ? [...new Set((0, u.getPresetPalette)(Object.assign(Object.assign({}, e10), { vizType: n10, colorScheme: t10, customPalettes: r10 })))] : [...new Set((0, u.getPresetPalette)(Object.assign(Object.assign({}, e10), { vizType: n10, colorScheme: t10 })))];
  }, lU = ({ buttons: e10, value: t10, onChange: i10, name: r10, elementsPerRow: n10 = 3 }) => (0, s.jsx)(tt.Root, { value: t10, onValueChange: i10, name: r10, "aria-label": r10, asChild: true, children: (0, s.jsx)(sA, { $elementsPerRow: n10, children: e10.map((e11) => (0, s.jsx)(ti.Item, { value: e11.value, asChild: true, children: (0, s.jsxs)(sL, { "aria-label": e11.label, children: [e11.renderIcon && (0, s.jsx)(sO, { children: e11.renderIcon() }), e11.label && (0, s.jsx)(sM, { children: e11.label })] }) }, e11.value)) }) }), lW = ({ items: e10, selected: t10, onChange: i10 }) => {
    let r10 = (0, l.W)(), n10 = e10.map((e11) => ({ value: e11.value, label: e11.label, renderIcon: () => {
      var t11;
      return (0, s.jsx)(u.ColorPaletteIcon, { variant: null != (t11 = e11.variant) ? t11 : "default", palette: e11.colors });
    } }));
    return (0, s.jsx)(lU, { name: r10("editor.colorPanel.paletteSection.colorPalettes"), buttons: n10, value: t10, onChange: i10 });
  }, lZ = () => {
    let e10, t10 = (0, l.W)(), i10 = az((e11) => e11.selectedTheme), r10 = az((e11) => e11.selectedPalette), n10 = az((e11) => e11.handleThemeChange), a10 = (0, u.useGraphState)((e11) => e11.theme.colorScheme), o10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), c10 = (0, u.useGraphState)((e11) => e11.customPalettes);
    if ("custom" === i10 || "brandKit" === i10) return null;
    let d2 = lN(t10, o10, a10, "waterfall" === o10, c10);
    return e10 = "mono" === i10 && r10 ? `mono-${r10}` : "neon" === i10 && r10 ? `neon-${r10}` : "customPalette" === i10 && r10 ? r10 : i10, (0, s.jsx)(lW, { items: d2, selected: e10, onChange: (e11) => {
      let t11 = d2.find((t12) => t12.value === e11);
      t11 && n10({ theme: t11.theme, palette: t11.palette });
    } });
  }, lN = (e10, t10, i10, r10, n10) => {
    if (n10 && n10.length > 0) return n10.map((e11) => ({ value: e11.id, label: e11.name, colors: e11.colors.slice(0, 4).map((e12) => e12.hex), variant: "default", theme: "customPalette", palette: e11.id }));
    let a10 = [{ value: "graphy", label: e10("editor.colorPanel.paletteThemes.colorful"), variant: "default" }, { value: "pastel", label: e10("editor.colorPanel.paletteThemes.pastel"), variant: "default" }].map(({ value: e11, label: r11, variant: n11 }) => ({ value: e11, label: r11, colors: (0, u.getPresetPalette)("graphy" === e11 || "pastel" === e11 ? { theme: e11, vizType: t10, colorScheme: i10 } : { theme: "neon", vizType: t10, colorScheme: i10, palette: "cyan" }, 4), variant: n11, theme: e11 })), o10 = { value: "neon-blue", label: e10("editor.colorPanel.paletteThemes.neon"), colors: (0, u.getPresetPalette)({ theme: "neon", vizType: t10, colorScheme: i10, palette: "blue" }, 4), variant: "neon", theme: "neon", palette: "blue" };
    return r10 ? [...a10, o10] : [...a10, o10, ...u.MONO_PALETTES.map((e11) => ({ value: `mono-${e11}`, label: `${e11}`, colors: (0, u.getPresetPalette)({ theme: "mono", vizType: t10, colorScheme: i10, palette: e11 }, 4), variant: "default", theme: "mono", palette: e11 }))];
  }, lK = ({ areBrandKitsSupported: e10 }) => {
    var t10;
    let i10 = (0, l.W)(), r10 = az((e11) => e11.selectedTheme), n10 = az((e11) => e11.handleThemeChange), a10 = (0, u.useGraphState)((e11) => "waterfall" === e11.computedConfig.type), o10 = null != (t10 = (0, u.useGraphState)((e11) => e11.customPalettes)) ? t10 : [], c10 = ((e11) => {
      switch (e11) {
        case "graphy":
        case "mono":
        case "neon":
        case "pastel":
        case "customPalette":
          return "preset";
        case "brandKit":
          return "brandKit";
        default:
          return "freestyle";
      }
    })(r10), d2 = [{ value: "preset", label: i10("editor.colorPanel.paletteMode.preset") }];
    return e10 && d2.push({ value: "brandKit", label: i10("editor.colorPanel.paletteMode.brand") }), d2.push({ value: "freestyle", label: i10("editor.colorPanel.paletteMode.freestyle") }), (0, s.jsx)(oV, { buttons: d2, value: c10, onChange: (e11) => {
      if ("preset" === e11) if (o10.length > 0) {
        let e12 = o10[0];
        n10({ theme: "customPalette", palette: null == e12 ? void 0 : e12.id });
      } else n10(a10 ? { theme: "graphy" } : { theme: "mono" });
      else n10("brandKit" === e11 ? { theme: "brandKit" } : { theme: "custom" });
    }, itemLayout: "stacked", variant: "alternate" });
  }, lY = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.vizPalette), r10 = (0, u.useGraphState)((e11) => e11.appearance.theme);
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.colorPanel.paletteSection.title"), preview: (0, s.jsx)(u.ColorPaletteIcon, { palette: i10, variant: "neon" === r10 ? "neon" : "default", size: "lg", maxColors: 3 }) }, e10, { children: (0, s.jsxs)(a3.Controls, { children: [(0, s.jsxs)(oi.Stack, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.colorPanel.paletteSection.colorScheme") }), (0, s.jsx)(lK, {})] }), (0, s.jsx)(lZ, {}), (0, s.jsxs)(oi.Stack, { children: [(0, s.jsx)(oi.Label, { children: t10("editor.colorPanel.paletteSection.colors") }), (0, s.jsx)(lz, {})] })] }) }));
  }, lq = ({ value: e10, options: t10 = a_, onChange: i10 }) => {
    let { Select: r10 } = aH(), n10 = (0, l.W)(), a10 = (e11) => {
      let r11 = t10.find((t11) => t11.value.id === e11);
      r11 && i10(r11.value);
    }, o10 = (0, c.useMemo)(() => t10.map((e11) => ({ label: "function" == typeof e11.label ? e11.label(n10) : e11.label, value: e11.value.id, renderIcon: e11.renderIcon })), [t10, n10]);
    return t10.length < 3 ? (0, s.jsx)(oV, { variant: "alternate", buttons: o10, value: e10, onChange: a10 }) : (0, s.jsx)(r10, { width: "fill", options: o10, value: e10, onChange: a10 });
  }, lX = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.theme.id), r10 = az((e11) => e11.themeOptions), n10 = az((e11) => e11.handleGraphThemeChange);
    return 0 === r10.length ? null : (0, s.jsx)(a3.Section, Object.assign({ layout: "inline", title: t10("editor.colorPanel.themeSection.title") }, e10, { children: (0, s.jsx)(lq, { value: i10, options: r10, onChange: n10 }) }));
  }, lJ = (e10) => {
    var t10;
    let i10 = (0, l.W)(), r10 = (0, u.useGraphState)((e11) => e11.appearance), n10 = (0, u.useGraphState)((e11) => e11.sourceLabel), a10 = (0, u.useGraphState)((e11) => e11.sourceUrl), o10 = (0, u.useUpdateGraphConfig)(), c10 = !(null == (t10 = r10.shouldHideSourceSection) || t10);
    return (0, s.jsx)(a5, { onToggle: (e11) => {
      var t11;
      return t11 = !e11, void o10((e12) => ({ customAppearanceConfig: Object.assign(Object.assign({}, e12.customAppearanceConfig), { shouldHideSourceSection: t11 }) }));
    }, isChecked: c10, title: i10("editor.elementsPanel.sourceSection.title"), sectionProps: e10, children: c10 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: i10("editor.elementsPanel.sourceSection.url") }), (0, s.jsx)(u.Input, { defaultValue: null != a10 ? a10 : "", type: "url", onInput: (e11) => {
      let t11 = e11.currentTarget.value;
      o10({ sourceUrl: t11.trim() && !t11.includes("://") ? `https://${t11}` : t11 });
    } })] }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: i10("editor.elementsPanel.sourceSection.name") }), (0, s.jsx)(u.Input, { defaultValue: null != n10 ? n10 : "", onInput: (e11) => o10({ sourceLabel: e11.currentTarget.value }) })] })] }) });
  }, lQ = d.z.div`
  font: ${ao("fontTextScalePreview")};
`, l0 = ({ value: e10 }) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(lQ, { children: t10("editor.elementsPanel.textSizeSection.scaleFormat", { value: e10 }) });
  }, l1 = ({ value: e10, onChange: t10 }) => {
    let i10 = (0, l.W)(), r10 = u.CHART_TEXT_SCALES.map((e11) => ({ label: i10("editor.elementsPanel.textSizeSection.scaleFormat", { value: e11 }), value: e11 }));
    return (0, s.jsx)(oV, { buttons: (0, p.f)(r10, 5), onChange: t10, variant: "alternate", value: e10 });
  }, l2 = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.appearance.textScale) ? t11 : "1";
    }), r10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.elementsPanel.textSizeSection.title"), preview: (0, s.jsx)(l0, { value: i10 }) }, e10, { children: (0, s.jsx)(l1, { onChange: (e11) => {
      r10((t11) => ({ customAppearanceConfig: Object.assign(Object.assign({}, t11.customAppearanceConfig), { textScale: e11 }) }));
    }, value: i10 }) }));
  }, l3 = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.appearance), n10 = (e11) => (t11) => {
      i10((i11) => ({ customAppearanceConfig: Object.assign(Object.assign({}, i11.customAppearanceConfig), { [e11]: t11 }) }));
    };
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.elementsPanel.headerSection.title") }, e10, { children: (0, s.jsxs)(oi.List, { children: [(0, s.jsx)(oB, { label: t10("editor.elementsPanel.headerSection.toggleTitle"), onChange: n10("shouldHideTitle"), value: r10.shouldHideTitle }), (0, s.jsx)(oB, { label: t10("editor.elementsPanel.headerSection.subtitle"), onChange: n10("shouldHideSubtitle"), value: r10.shouldHideSubtitle })] }) })), (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.elementsPanel.footerSection.title") }, e10, { children: (0, s.jsx)(oi.List, { children: (0, s.jsx)(oB, { label: t10("editor.elementsPanel.footerSection.caption"), onChange: n10("shouldHideCaption"), value: r10.shouldHideCaption }) }) }))] });
  }, l5 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.headlineMetricComparisonValue), i10 = [{ label: e10("editor.graphPanel.headlineNumberSection.comparison.first"), value: "head" }, { label: e10("editor.graphPanel.headlineNumberSection.comparison.previous"), value: "tail" }], r10 = (0, u.useUpdateGraphConfig)(), n10 = (0, c.useCallback)((e11) => {
      r10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { headlineMetricComparisonValue: e11 }) }));
    }, [r10]);
    return (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { as: "label", children: e10("editor.graphPanel.headlineNumberSection.compareWithLabel") }), (0, s.jsx)(oV, { variant: "alternate", buttons: i10, value: null != t10 ? t10 : "head", onChange: n10 })] });
  }, l4 = "medium", l8 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.headlineMetricSize), r10 = [{ label: e10("editor.graphPanel.headlineNumberSize.sizes.small"), value: "small" }, { label: e10("editor.graphPanel.headlineNumberSize.sizes.medium"), value: "medium" }, { label: e10("editor.graphPanel.headlineNumberSize.sizes.large"), value: "large" }], n10 = [{ label: e10("editor.graphPanel.numberFormat.options.auto"), value: "auto" }, { label: e10("editor.graphPanel.numberFormat.options.custom"), value: "custom" }], a10 = "auto" === i10 ? "auto" : "custom", o10 = (0, c.useCallback)((e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { headlineMetricSize: e11 }) }));
    }, [t10]), d2 = (0, c.useCallback)((e11) => {
      o10("auto" === e11 ? "auto" : l4);
    }, [o10]), h2 = r10.some((e11) => e11.value === i10) ? i10 : l4;
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.headlineNumberSize.sizeLabel") }), (0, s.jsx)(oV, { variant: "alternate", buttons: n10, value: a10, onChange: d2 })] }), "custom" === a10 && (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.headlineNumberSize.valueLabel") }), (0, s.jsx)(oV, { variant: "alternate", buttons: r10, value: h2, onChange: o10 })] })] });
  }, l9 = () => {
    var e10, t10;
    let i10 = null != (t10 = null == (e10 = (0, u.useGraphState)((e11) => e11.computedProperties.filter((e12) => (0, u.isNumericDataType)(e12.dataType.type)))[0]) ? void 0 : e10.dataType.type) ? t10 : u.DataType.Decimal, r10 = (0, u.useGraphState)((e11) => e11.computedConfig.type);
    return (0, c.useCallback)((e11) => (0, u.supportsHeadlineMetrics)({ vizType: r10, stat: e11, type: i10 }), [i10, r10]);
  }, l6 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), i10 = l9(), r10 = [{ label: e10("editor.graphPanel.headlineNumberSection.metrics.total"), value: "total" }, { label: e10("editor.graphPanel.headlineNumberSection.metrics.average"), value: "average" }, { label: e10("editor.graphPanel.headlineNumberSection.metrics.current"), value: "current" }, { label: e10("funnel" === t10 ? "editor.graphPanel.headlineNumberSection.metrics.conversion" : "editor.graphPanel.headlineNumberSection.metrics.left"), value: "conversion" }].filter(({ value: e11 }) => i10(e11)), n10 = (0, u.useGraphState)((e11) => e11.computedConfig.headlineMetric), a10 = (0, u.useUpdateGraphConfig)(), o10 = (0, c.useCallback)((e11) => {
      a10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { headlineMetric: e11 }) }));
    }, [a10]);
    if (r10.length <= 1) return null;
    let d2 = null !== n10 && i10(n10) ? n10 : r10[0].value;
    return (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.headlineNumberSection.metricLabel") }), (0, s.jsx)(oV, { variant: "alternate", buttons: r10, value: d2, onChange: o10 })] });
  }, l7 = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.computedConfig.pieTotalPosition) ? t11 : null;
    }), r10 = [{ label: e10("editor.graphPanel.headlineNumberSection.pieTotalPosition.left"), value: "left" }, { label: e10("editor.graphPanel.headlineNumberSection.pieTotalPosition.center"), value: "center" }], n10 = (0, c.useCallback)((e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { pieTotalPosition: e11 }) }));
    }, [t10]);
    return i10 ? (0, s.jsx)(oV, { variant: "alternate", buttons: r10, value: i10, onChange: n10 }) : null;
  }, ce = (e10) => {
    switch (e10) {
      case "funnel":
        return "conversion";
      case "pie":
      case "donut":
        return null;
      default:
        return "total";
    }
  }, ct = [...u.BAR_VIZ_TYPES, ...u.COLUMN_VIZ_TYPES, "line", "areaStacked", ...u.PIE_VIZ_TYPES, "combo", "funnel", "heatmap", "scatter", "bubble"], ci = [...u.BAR_VIZ_TYPES, ...u.COLUMN_VIZ_TYPES, "line", "areaStacked", "combo"], cr = (e10) => {
    let t10 = (0, l.W)(), i10 = l9(), r10 = (0, u.useGraphState)((e11) => null !== e11.computedConfig.headlineMetric && i10(e11.computedConfig.headlineMetric)), n10 = (0, u.useUpdateGraphConfig)(), a10 = (0, u.useGraphState)((e11) => e11.computedConfig.type);
    return ct.includes(a10) ? u.PIE_VIZ_TYPES.includes(a10) ? (0, s.jsx)(ca, Object.assign({}, e10)) : (0, s.jsxs)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.graphPanel.headlineNumberSection.title") }, e10, { children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { label: t10("editor.graphPanel.headlineNumberSection.toggle"), value: r10, onChange: (e11) => {
      n10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { headlineMetric: e11 ? ce(a10) : null, pieTotalPosition: e11 ? "left" : null }) }));
    } }) }), r10 && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(l6, {}), (0, s.jsx)(cn, {}), (0, s.jsx)(l8, {})] })] })) : null;
  }, cn = () => {
    let e10 = (0, u.useGraphState)((e11) => e11.computedConfig.headlineMetric), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), i10 = l9();
    return "current" === e10 && i10(e10) && ci.includes(t10) ? (0, s.jsx)(l5, {}) : null;
  }, ca = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.pieTotalPosition), r10 = (0, u.useUpdateGraphConfig)(), n10 = (0, u.useGraphState)((e11) => e11.computedConfig.type);
    return (0, s.jsxs)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.graphPanel.headlineNumberSection.title") }, e10, { children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { label: t10("editor.graphPanel.headlineNumberSection.toggle"), value: !!i10, onChange: (e11) => {
      r10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { headlineMetric: e11 ? ce(n10) : null, pieTotalPosition: e11 ? "left" : null }) }));
    } }) }), !!i10 && (0, s.jsx)(a3.Controls, { children: (0, s.jsx)(l7, {}) })] }));
  }, co = [...u.BAR_VIZ_TYPES, ...u.COLUMN_VIZ_TYPES, "line", "areaStacked", ...u.PIE_VIZ_TYPES, "combo", "scatter", "mekko", "bubble"], cs = (e10) => {
    var t10;
    let i10 = (0, l.W)(), { availableLegendPositions: r10, defaultLegendPosition: n10 } = (0, u.useChartInfo)(), a10 = null != (t10 = (0, u.useGraphState)((e11) => e11.computedConfig.legendPosition)) ? t10 : n10, o10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), d2 = r10.map((e11) => ({ label: ((e12) => {
      switch (e12) {
        case "none":
          return i10("editor.graphPanel.legendSection.none");
        case "right":
          return i10("editor.graphPanel.legendSection.right");
        case "top":
          return i10("editor.graphPanel.legendSection.top");
        default:
          return e12;
      }
    })(e11), value: e11 })), h2 = d2.some((e11) => e11.value === a10) ? a10 : n10, p2 = (0, u.useUpdateGraphConfig)(), f2 = (0, c.useCallback)((e11) => {
      p2((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { legendPosition: e11 }) }));
    }, [p2]);
    return d2.length < 2 || !co.includes(o10) ? null : (0, s.jsx)(a3.Section, Object.assign({ layout: "inline", title: i10("editor.graphPanel.legendSection.title") }, e10, { children: (0, s.jsx)(oV, { variant: "alternate", buttons: d2, value: h2, onChange: f2 }) }));
  }, cl = () => {
    let e10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), t10 = u.BAR_VIZ_TYPES.includes(e10), i10 = oJ(e10);
    return null === i10 ? null : (0, s.jsx)(a3.Section, { layout: "collapsible", title: t10 ? "Vertical axis" : "Horizontal axis", children: (0, s.jsx)(oi.List, { children: (0, s.jsx)(i10.MainAxisControls, { title: "Visible" }) }) });
  }, cc = d.z.div`
  --number-control-border-radius: ${u.radii.md};
  --number-control-flex-display: ${({ $shouldFillContainer: e10 }) => e10 ? "flex" : "inline-flex"};
  --number-control-indicator-border-size: 1px;

  ${u.darkModeOnly} {
    --number-value-background-color: ${(0, u.themeVar)("grey70")};
    --number-control-background-color: ${(0, u.themeVar)("black")};
  }

  ${u.lightModeOnly} {
    --number-value-background-color: ${(0, u.themeVar)("grey90")};
    --number-control-background-color: ${(0, u.themeVar)("grey80")};
  }

  ${u.resetFontSize};
  user-select: none;
  display: var(--number-control-flex-display);
  background-color: var(--number-control-background-color);
  border-radius: var(--number-control-border-radius);
  border: var(--number-control-border);
  align-items: stretch;
  width: 100%;
  ${({ $isDisabled: e10 }) => e10 && d.m`
      pointer-events: none;
      opacity: 0.5;
    `};
`, cu = d.z.button`
  flex: 1 1 33%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.6em;
  color: ${(0, u.themeVar)("textSecondary")};
  transition: color ${u.transitions.subtle};

  &:hover {
    color: ${(0, u.themeVar)("textPrimary")};
  }
  &:first-child {
    padding-right: 0;
  }
  &:last-child {
    padding-left: 0;
  }
`, cd = d.z.div`
  flex: 1 1 33%;
  text-align: center;
  line-height: 3.4em;

  border: 1px solid ${(0, u.themeVar)("grey70")};
  border-radius: ${u.radii.md};
  background-color: var(--number-value-background-color);

  outline: none;

  &:focus {
    outline: none;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Remove number input spinner buttons */
  appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    appearance: none;
    margin: 0;
  }
`, ch = d.z.span`
  font: ${ao("fontNumberControlValue")};
`, cp = (e10) => {
    var { value: t10, onChange: i10, min: r10 = -1 / 0, max: n10 = 1 / 0, shouldFillContainer: a10 = true, isDisabled: l10 = false } = e10, c10 = (0, o.z)(e10, ["value", "onChange", "min", "max", "shouldFillContainer", "isDisabled"]);
    return (0, s.jsxs)(cc, Object.assign({ $shouldFillContainer: a10, $isDisabled: l10 }, c10, { children: [(0, s.jsx)(cu, { onClick: () => {
      null == i10 || i10(Math.max(t10 - 1, r10));
    }, children: (0, s.jsx)(u.MinusIcon, {}) }), (0, s.jsx)(cd, { children: (0, s.jsx)(ch, { children: t10 }) }), (0, s.jsx)(cu, { onClick: () => {
      null == i10 || i10(Math.min(t10 + 1, n10));
    }, children: (0, s.jsx)(u.PlusIcon, {}) })] }));
  }, cf = () => {
    let e10 = (0, l.W)(), t10 = (0, c.useId)(), i10 = (0, u.useGraphState)((e11) => e11.numberFormat), r10 = (0, u.useUpdateGraphConfig)(), n10 = "auto" !== i10.abbreviation && "none" !== i10.abbreviation, a10 = [{ label: e10("common.abbreviations.thousands"), value: "k" }, { label: e10("common.abbreviations.millions"), value: "m" }, { label: e10("common.abbreviations.billions"), value: "b" }], o10 = [{ label: e10("editor.graphPanel.numberFormat.options.auto"), value: "auto" }, { label: e10("editor.graphPanel.numberFormat.options.custom"), value: "fixed" }], d2 = [{ label: e10("editor.graphPanel.numberFormat.options.auto"), value: "auto" }, { label: e10("editor.graphPanel.numberFormat.options.none"), value: "none" }, { label: e10("editor.graphPanel.numberFormat.options.custom"), value: "custom" }];
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { as: "label", children: e10("editor.graphPanel.numberFormat.abbreviationLabel") }), (0, s.jsx)(oV, { variant: "alternate", buttons: d2, value: "auto" === i10.abbreviation || "none" === i10.abbreviation ? i10.abbreviation : "custom", onChange: (e11) => {
      r10((t11) => ({ numberFormat: Object.assign(Object.assign({}, t11.numberFormat), { abbreviation: "custom" === e11 ? "k" : e11 }) }));
    } })] }), n10 && (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { as: "label", children: e10("editor.graphPanel.numberFormat.valueLabel") }), " ", (0, s.jsx)(oV, { variant: "alternate", buttons: a10, value: i10.abbreviation, onChange: (e11) => {
      r10((t11) => ({ numberFormat: Object.assign(Object.assign({}, t11.numberFormat), { abbreviation: e11 }) }));
    } })] }), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { as: "label", htmlFor: t10, children: e10("editor.graphPanel.numberFormat.decimalPlacesLabel") }), (0, s.jsx)(oV, { buttons: o10, onChange: (e11) => {
      r10((t11) => ({ numberFormat: Object.assign(Object.assign({}, t11.numberFormat), { decimalPlaces: "auto" === e11 ? "auto" : 2 }) }));
    }, variant: "alternate", value: "auto" === i10.decimalPlaces ? "auto" : "fixed" })] }), "number" == typeof i10.decimalPlaces ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: "\xA0" }), (0, s.jsx)(cp, { value: i10.decimalPlaces, min: 0, max: 5, onChange: (e11) => {
      r10((t11) => ({ numberFormat: Object.assign(Object.assign({}, t11.numberFormat), { decimalPlaces: e11 }) }));
    } })] }) : null] });
  }, cg = (e10) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.graphPanel.numberFormatSection.title") }, e10, { children: (0, s.jsx)(cf, {}) }));
  }, cm = ({ label: e10, configKey: t10, onValue: i10, offValue: r10, exclusiveWith: n10 }) => {
    let a10 = (0, u.useGraphState)((e11) => e11.computedConfig[t10] === i10), o10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { value: a10, label: e10, onChange: (e11) => {
      o10((a11) => ({ visualisationConfig: Object.assign(Object.assign(Object.assign({}, a11.visualisationConfig), { [t10]: e11 ? i10 : r10 }), n10 && e11 ? { [n10]: false } : {}) }));
    } }) });
  }, cx = () => {
    let e10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: e10("editor.graphPanel.graphOptions.sortBars"), configKey: "sortBars", onValue: true, offValue: false });
  }, cC = () => {
    let e10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: e10("editor.graphPanel.graphOptions.gridLines"), configKey: "hasGridLines", onValue: true, offValue: false });
  }, cv = () => {
    let e10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: e10("editor.graphPanel.graphOptions.showPoints"), configKey: "showPoints", onValue: true, offValue: false });
  }, cb = () => {
    let e10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: e10("editor.graphPanel.graphOptions.smoothLines"), configKey: "curveType", onValue: "catmull-rom", offValue: "linear" });
  }, cy = () => {
    let e10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: e10("editor.graphPanel.graphOptions.stackTotals"), configKey: "showStackTotals", onValue: true, offValue: false });
  }, cj = ({ exclusiveWith: e10 } = {}) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: t10("editor.graphPanel.graphOptions.dataLabels"), configKey: "showDataLabels", exclusiveWith: e10, onValue: true, offValue: false });
  }, cS = () => {
    let e10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: e10("editor.graphPanel.graphOptions.showPercentages"), configKey: "showPercentageLabels", onValue: true, offValue: false });
  }, cw = ({ exclusiveWith: e10 } = {}) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(cm, { label: t10("editor.graphPanel.graphOptions.categoryLabels"), configKey: "showCategoryLabels", exclusiveWith: e10, onValue: true, offValue: false });
  }, cP = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.hasGridLines), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.gridLineStyle);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cC, {}), i10 ? (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.gridLineStyle.label") }), (0, s.jsx)(oV, { variant: "alternate", value: r10, onChange: (e11) => t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { gridLineStyle: e11 }) })), buttons: [{ label: e10("editor.graphPanel.gridLineStyle.options.solid"), value: "solid" }, { label: e10("editor.graphPanel.gridLineStyle.options.dashed"), value: "dashed" }] })] }) : null] });
  }, cV = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.pointSize), r10 = null !== i10, n10 = [{ label: e10("editor.graphPanel.pointSize.options.auto"), value: "auto" }, { label: e10("editor.graphPanel.pointSize.options.custom"), value: "custom" }], a10 = (0, c.useCallback)((e11) => t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { pointSize: e11 }) })), [t10]), o10 = (0, c.useCallback)((e11) => t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { pointSize: "auto" === e11 ? null : 8 }) })), [t10]);
    return (0, s.jsxs)(oi.List, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.pointSize.label") }), (0, s.jsx)(oV, { variant: "alternate", buttons: n10, value: r10 ? "custom" : "auto", onChange: o10 })] }), r10 && (0, s.jsx)(o4, { id: "borderStroke", value: i10, defaultValue: 8, onChange: a10, min: 1, max: 10, step: 0.01 })] });
  }, cT = () => {
    let e10, { Select: t10 } = aH(), i10 = (0, l.W)(), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.treatEmptyValues), n10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), a10 = (0, u.useUpdateGraphConfig)(), o10 = (e10 = [{ label: i10("editor.graphPanel.treatEmptyValues.leaveGap.label"), description: i10("editor.graphPanel.treatEmptyValues.leaveGap.description"), value: "empty" }, { label: i10("editor.graphPanel.treatEmptyValues.fillZero.label"), description: i10("editor.graphPanel.treatEmptyValues.fillZero.description"), value: "zero" }], ["barStacked", "columnStacked", "areaStacked", "barStackedFill", "columnStackedFill"].includes(n10) || e10.push({ label: i10("editor.graphPanel.treatEmptyValues.connectGaps.label"), description: i10("editor.graphPanel.treatEmptyValues.connectGaps.description"), value: "fill" }), e10);
    return (0, s.jsx)(t10, { isWithinPortal: true, options: o10, value: r10, onChange: (e11) => {
      a10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { treatEmptyValues: e11 }) }));
    } });
  }, cA = () => {
    let e10 = (0, l.W)(), t10 = (function(e11) {
      switch (e11) {
        case "bar":
        case "barStacked":
        case "barStackedFill":
        case "column":
        case "columnStacked":
        case "columnStackedFill":
          return cO;
        case "line":
        case "areaStacked":
          return ck;
        case "combo":
          return cL;
        case "pie":
        case "donut":
          return cM;
        case "funnel":
          return cD;
        case "heatmap":
          return cR;
        case "scatter":
          return cI;
        case "bubble":
          return cB;
        case "waterfall":
          return c$;
        case "mekko":
          return cE;
        default:
          return null;
      }
    })((0, u.useGraphState)((e11) => e11.computedConfig.type));
    return t10 ? (0, s.jsx)(a3.Section, { layout: "collapsible", title: e10("editor.fineTunePanel.detailSection.title"), children: (0, s.jsx)(t10, {}) }) : null;
  }, cO = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.hideCrossAxis), n10 = ["barStacked", "columnStacked"].includes(i10);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cx, {}), n10 && (0, s.jsx)(cy, {}), (0, s.jsx)(cj, {}), t10 && !e10 ? (0, s.jsx)(cS, {}) : null, !r10 && (0, s.jsx)(cP, {})] });
  }, ck = () => {
    let e10 = (0, l.W)();
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), (0, s.jsx)(cP, {}), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.fineTunePanel.detailSection.missingValues") }), (0, s.jsx)(cT, {})] })] });
  }, cL = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), (0, s.jsx)(cP, {})] }), cM = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 && (0, s.jsx)(cS, {}), (0, s.jsx)(cw, {})] });
  }, cD = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.hideCrossAxis);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 && (0, s.jsx)(cS, {}), !i10 && (0, s.jsx)(cP, {})] });
  }, cR = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 && (0, s.jsx)(cS, {}), (0, s.jsx)(cP, {})] });
  }, cB = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, { exclusiveWith: "showCategoryLabels" }), (0, s.jsx)(cw, { exclusiveWith: "showDataLabels" }), (0, s.jsx)(cP, {})] }), cI = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, { exclusiveWith: "showCategoryLabels" }), (0, s.jsx)(cw, { exclusiveWith: "showDataLabels" }), (0, s.jsx)(cP, {}), (0, s.jsx)(cV, {})] }), c$ = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), (0, s.jsx)(cP, {})] }), cE = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 ? (0, s.jsx)(cS, {}) : null, (0, s.jsx)(cP, {})] });
  }, cH = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useUpdateGraphConfig)(), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.lineThickness), r10 = "number" == typeof i10, n10 = (e11) => {
      t10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { lineThickness: e11 }) }));
    };
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.lineThickness.label") }), (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => n10("custom" === e11 ? 2 : null), value: r10 ? "custom" : "auto", buttons: [{ label: e10("editor.graphPanel.numberFormat.options.auto"), value: "auto" }, { label: e10("editor.graphPanel.numberFormat.options.custom"), value: "custom" }] })] }), r10 ? (0, s.jsx)(oi.Row, { children: (0, s.jsx)(o4, { value: i10, min: 1, max: 10, step: 0.1, onChange: (e11) => {
      n10(e11);
    } }) }) : null] });
  }, cF = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.curveType), i10 = (0, u.useUpdateGraphConfig)();
    return (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.fineTunePanel.lineStyleSection.lineCurve") }), (0, s.jsx)(oV, { variant: "alternate", onChange: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { curveType: e11 }) }));
    }, value: t10, buttons: [{ label: e10("editor.fineTunePanel.lineStyleSection.sharp"), value: "linear" }, { label: e10("editor.fineTunePanel.lineStyleSection.smooth"), value: "catmull-rom" }] })] });
  }, cz = () => {
    let e10 = (0, l.W)();
    return ["areaStacked", "combo", "line"].includes((0, u.useGraphState)((e11) => e11.computedConfig.type)) ? (0, s.jsxs)(a3.Section, { layout: "collapsible", title: e10("editor.fineTunePanel.lineStyleSection.title"), children: [(0, s.jsx)(cv, {}), (0, s.jsx)(cF, {}), (0, s.jsx)(cH, {})] }) : null;
  }, c_ = d.z.div`
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
`, cG = d.z.svg`
  flex-shrink: 0;
  height: 1.8em;
  color: ${ao("graphTypeButtonIcon")};
`, cU = ({ type: e10, className: t10 }) => {
    let i10 = { column: (0, s.jsx)(cW, {}), columnStacked: (0, s.jsx)(cZ, {}), columnStackedFill: (0, s.jsx)(cN, {}), bar: (0, s.jsx)(cK, {}), barStacked: (0, s.jsx)(cY, {}), barStackedFill: (0, s.jsx)(cq, {}), line: (0, s.jsx)(cX, {}), areaStacked: (0, s.jsx)(cJ, {}), combo: (0, s.jsx)(c5, {}), pie: (0, s.jsx)(cQ, {}), donut: (0, s.jsx)(c0, {}), funnel: (0, s.jsx)(c3, {}), heatmap: (0, s.jsx)(c4, {}), table: (0, s.jsx)(c6, {}), scatter: (0, s.jsx)(c1, {}), bubble: (0, s.jsx)(c2, {}), mekko: (0, s.jsx)(c9, {}), waterfall: (0, s.jsx)(c8, {}) };
    return (0, s.jsx)(c_, { className: t10, children: i10[e10] });
  }, cW = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Column graph", viewBox: "0 0 20 18", fill: "none", children: [(0, s.jsx)("rect", { y: "9.3335", width: "4", height: "8.66667", rx: "0.666667", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "10.6667", y: "12.6665", width: "4", height: "5.33333", rx: "0.666667", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "5.33325", y: "5.3335", width: "4", height: "12.6667", rx: "0.666667", fill: "currentColor" }), (0, s.jsx)("rect", { x: "16", width: "4", height: "18", rx: "0.666667", fill: "currentColor" })] }), cZ = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Stacked column graph", viewBox: "0 0 20 18", fill: "none", children: [(0, s.jsx)("path", { d: "M0 14.2183H5.17036V16.8034C5.17036 17.1604 4.881 17.4497 4.52406 17.4497H0.646295C0.289357 17.4497 0 17.1604 0 16.8034V14.2183Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M0 7.75567C0 7.39873 0.289356 7.10938 0.646294 7.10938H4.52406C4.881 7.10938 5.17036 7.39873 5.17036 7.75567V13.5723H0V7.75567Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M7.10913 8.40186H12.2795V16.8037C12.2795 17.1606 11.9901 17.45 11.6332 17.45H7.75543C7.39849 17.45 7.10913 17.1606 7.10913 16.8037V8.40186Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M7.10913 7.75537H12.2795V4.5239C12.2795 4.16696 11.9901 3.8776 11.6332 3.8776H7.75543C7.39849 3.8776 7.10913 4.16696 7.10913 4.5239V7.75537Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M14.2185 10.9868H19.3889V16.8035C19.3889 17.1604 19.0995 17.4498 18.7426 17.4498H14.8648C14.5079 17.4498 14.2185 17.1604 14.2185 16.8035V10.9868Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M14.2185 10.3408H19.3889V0.646404C19.3889 0.289466 19.0995 0.000108719 18.7426 0.000108719H14.8648C14.5079 0.000108719 14.2185 0.289465 14.2185 0.646403V10.3408Z", fill: "currentColor", fillOpacity: "0.5" })] }), cN = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "100% stacked column graph", viewBox: "0 0 21 19", fill: "none", children: [(0, s.jsx)("path", { d: "M0 14.3501H5.46665V17.7668C5.46665 18.1441 5.16071 18.4501 4.78332 18.4501H0.683331C0.305937 18.4501 0 18.1441 0 17.7668V14.3501Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M0 0.683332C0 0.305938 0.305938 0 0.683332 0H4.78332C5.16072 0 5.46665 0.305938 5.46665 0.683332V13.6666H0V0.683332Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M7.5166 5.4668H12.9833V17.7668C12.9833 18.1442 12.6773 18.4501 12.2999 18.4501H8.19993C7.82254 18.4501 7.5166 18.1442 7.5166 17.7668V5.4668Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M7.5166 4.7832H12.9833V0.683213C12.9833 0.30582 12.6773 -0.000117779 12.2999 -0.000117779H8.19993C7.82254 -0.000117779 7.5166 0.30582 7.5166 0.683214V4.7832Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M15.0332 10.9331H20.4999V17.7664C20.4999 18.1438 20.1939 18.4498 19.8165 18.4498H15.7165C15.3391 18.4498 15.0332 18.1438 15.0332 17.7664V10.9331Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M15.0332 10.25H20.4999V0.683358C20.4999 0.305964 20.1939 2.67029e-05 19.8165 2.67029e-05H15.7165C15.3391 2.67029e-05 15.0332 0.305964 15.0332 0.683358V10.25Z", fill: "currentColor", fillOpacity: "0.5" })] }), cK = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Bar graph", viewBox: "0 0 21 20", fill: "none", children: [(0, s.jsx)("rect", { x: "9.80908", y: "8.90528e-07", width: "3.81992", height: "9.80918", rx: "0.636654", transform: "rotate(90 9.80908 8.90528e-07)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "6.03638", y: "10.1865", width: "3.81992", height: "6.03642", rx: "0.636654", transform: "rotate(90 6.03638 10.1865)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "14.3364", y: "5.09326", width: "3.81992", height: "14.3365", rx: "0.636654", transform: "rotate(90 14.3364 5.09326)", fill: "currentColor" }), (0, s.jsx)("rect", { x: "20.3728", y: "15.2798", width: "3.81992", height: "20.3729", rx: "0.636654", transform: "rotate(90 20.3728 15.2798)", fill: "currentColor" })] }), cY = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Stacked bar graph", viewBox: "0 0 22 20", fill: "none", children: [(0, s.jsx)("path", { d: "M21.3529 19.4118C21.7103 19.4118 22 19.1221 22 18.7647L22 14.8824C22 14.525 21.7103 14.2353 21.3529 14.2353L14.8824 14.2353L14.8824 19.4118L21.3529 19.4118Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M14.2354 19.4118L14.2354 14.2353L0.647117 14.2353C0.289756 14.2353 5.78554e-05 14.525 5.7871e-05 14.8824L5.80407e-05 18.7647C5.80563e-05 19.1221 0.289757 19.4118 0.647117 19.4118L14.2354 19.4118Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M12.1384 12.2941L12.1384 7.11762L16.4162 7.11762C16.7736 7.11762 17.0633 7.40732 17.0633 7.76468L17.0633 11.647C17.0633 12.0044 16.7736 12.2941 16.4162 12.2941L12.1384 12.2941Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M11.4915 12.2941L11.4915 7.11762L0.64723 7.11762C0.289869 7.11762 0.000170389 7.40732 0.000170405 7.76468L0.000170574 11.647C0.00017059 12.0044 0.289868 12.2941 0.647229 12.2941L11.4915 12.2941Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M8.85498 5.17641L8.85498 -5.57899e-05L18.5609 -5.62142e-05C18.9182 -5.62298e-05 19.2079 0.289642 19.2079 0.647003L19.2079 4.52935C19.2079 4.88672 18.9182 5.17641 18.5609 5.17641L8.85498 5.17641Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M8.20801 5.17641L8.20801 -5.62668e-05L0.647005 -5.59363e-05C0.289645 -5.59207e-05 -5.27709e-05 0.289642 -5.27552e-05 0.647003L-5.25855e-05 4.52936C-5.25699e-05 4.88672 0.289646 5.17641 0.647006 5.17641L8.20801 5.17641Z", fill: "currentColor" })] }), cq = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "100% stacked bar graph", viewBox: "0 0 22 20", fill: "none", children: [(0, s.jsx)("path", { d: "M21.3529 19.4118C21.7103 19.4118 22 19.1221 22 18.7647L22 14.8824C22 14.525 21.7103 14.2353 21.3529 14.2353L14.8824 14.2353L14.8824 19.4118L21.3529 19.4118Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M14.2354 19.4118L14.2354 14.2353L0.647117 14.2353C0.289756 14.2353 5.78554e-05 14.525 5.7871e-05 14.8824L5.80407e-05 18.7647C5.80563e-05 19.1221 0.289757 19.4118 0.647117 19.4118L14.2354 19.4118Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M12.2942 12.2941L12.2942 7.11762L21.353 7.11762C21.7104 7.11762 22.0001 7.40732 22.0001 7.76468L22.0001 11.647C22.0001 12.0044 21.7104 12.2941 21.353 12.2941L12.2942 12.2941Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M11.647 12.2941L11.647 7.11762L0.646972 7.11762C0.289611 7.11762 -8.61495e-05 7.40732 -8.61338e-05 7.76468L-8.59641e-05 11.647C-8.59485e-05 12.0044 0.289612 12.2941 0.646973 12.2941L11.647 12.2941Z", fill: "currentColor" }), (0, s.jsx)("path", { d: "M9.05884 5.17641L9.05884 -5.57899e-05L21.353 -5.63273e-05C21.7103 -5.6343e-05 22 0.289642 22 0.647003L22 4.52935C22 4.88672 21.7103 5.17641 21.353 5.17641L9.05884 5.17641Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M8.41187 5.17641L8.41187 -5.62668e-05L0.64716 -5.59274e-05C0.289798 -5.59118e-05 0.000100771 0.289642 0.000100786 0.647003L0.000100956 4.52936C0.000100972 4.88672 0.2898 5.17641 0.64716 5.17641L8.41187 5.17641Z", fill: "currentColor" })] }), cX = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Line graph", viewBox: "0 0 22 18", fill: "none", children: [(0, s.jsx)("path", { d: "M0.993408 11.4367L8.69169 5.7251L14.6517 7.21509L20.3633 2.74512", stroke: "currentColor", strokeOpacity: "0.5", strokeWidth: "0.993327", strokeLinecap: "round", strokeLinejoin: "round" }), (0, s.jsx)("circle", { cx: "0.993327", cy: "11.4367", r: "0.993327", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("circle", { cx: "8.44328", cy: "5.97331", r: "0.993327", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("circle", { cx: "14.4032", cy: "6.96647", r: "0.993327", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("circle", { cx: "20.3632", cy: "2.99333", r: "0.993327", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("path", { d: "M1.48999 5.97314L8.44328 10.9398L14.4032 9.44979L20.3632 10.9398", stroke: "currentColor", strokeOpacity: "0.8", strokeWidth: "0.993327", strokeLinecap: "round", strokeLinejoin: "round" }), (0, s.jsx)("circle", { cx: "0.993327", cy: "5.47673", r: "0.993327", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("circle", { cx: "8.44328", cy: "10.9401", r: "0.993327", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("circle", { cx: "14.4032", cy: "9.44987", r: "0.993327", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("circle", { cx: "20.3632", cy: "10.9401", r: "0.993327", fill: "currentColor", fillOpacity: "0.8" })] }), cJ = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Stacked area graph", viewBox: "0 0 20 18", fill: "none", children: [(0, s.jsx)("path", { d: "M12.6751 14.3253L6.86567 8.60889L0 15.5503V18.0002H19.513V9.83384L12.6751 14.3253Z", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("path", { d: "M7.00466 6.26087L0 13.3043V9L7.00466 1.17391L12.7585 3.52174L19.513 0V7.82609L12.7585 12.3261L7.00466 6.26087Z", fill: "currentColor" })] }), cQ = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Pie graph", viewBox: "0 0 20 20", fill: "none", children: [(0, s.jsx)("rect", { width: "20.0001", height: "20.0001", rx: "10", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M9.99878 0V19.999L9.99976 20C15.5226 20 19.9998 15.5229 19.9998 10C19.9997 4.47716 15.5226 2.62855e-05 9.99976 0H9.99878Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M20 10.0005C19.9998 15.5231 15.5226 20.0003 10 20.0005L9.99902 19.9995V10.0005H19.999H20Z", fill: "currentColor", fillOpacity: "0.6" })] }), c0 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Donut graph", viewBox: "0 0 20 20", fill: "none", children: [(0, s.jsxs)("g", { clipPath: "url(#graph-type-donut-svg-clip)", children: [(0, s.jsx)("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M9.58789 0C14.8832 0 19.1757 4.29263 19.1758 9.58789C19.1758 14.8832 14.8832 19.1758 9.58789 19.1758C4.29263 19.1757 0 14.8832 0 9.58789C7.0846e-05 4.29268 4.29268 7.08414e-05 9.58789 0ZM9.72212 4.69344C6.94486 4.69344 4.69344 6.94486 4.69344 9.72212C4.69344 12.4994 6.94486 14.7508 9.72212 14.7508C12.4994 14.7508 14.7508 12.4994 14.7508 9.72212C14.7508 6.94486 12.4994 4.69344 9.72212 4.69344Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M9.58716 0C14.8824 7.08414e-05 19.1756 4.29268 19.1757 9.58789C19.1757 14.8832 14.8831 19.1757 9.58781 19.1758L9.58716 19.1751V14.7469C9.63199 14.7481 9.67692 14.7508 9.72204 14.7508C12.4993 14.7508 14.7507 12.4994 14.7507 9.72212C14.7507 6.94486 12.4993 4.69344 9.72204 4.69344C9.67693 4.69344 9.63199 4.69553 9.58716 4.69671V0Z", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M19.1757 9.58785C19.1755 14.883 14.883 19.1757 9.58781 19.1757L9.58716 19.1751V14.7468C9.63199 14.748 9.67692 14.7508 9.72204 14.7508C12.4993 14.7508 14.7507 12.4993 14.7507 9.72208C14.7507 9.6774 14.7486 9.6329 14.7475 9.5885H19.175V9.53809C19.1751 9.55457 19.1757 9.57135 19.1757 9.58785Z", fill: "currentColor", fillOpacity: "0.6" })] }), (0, s.jsx)("defs", { children: (0, s.jsx)("clipPath", { id: "graph-type-donut-svg-clip", children: (0, s.jsx)("rect", { width: "19.1758", height: "19.1758" }) }) })] }), c1 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Scatter plot", viewBox: "0 0 20 17", fill: "none", children: [(0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 3.10889 14.1304)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 3.10889 14.1304)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 4.80444 7.91309)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 8.19556 12.4346)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 11.0217 7.91309)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 12.1521 2.82617)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 16.1086 6.78271)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26086", height: "2.26086", rx: "1.13043", transform: "matrix(-1 0 0 1 18.3694 0.56543)", fill: "currentColor", fillOpacity: "0.8" })] }), c2 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Bubble plot", viewBox: "0 0 20 17", fill: "none", children: [(0, s.jsx)("rect", { width: "2.26087", height: "2.26087", rx: "1.13043", transform: "matrix(-1 0 0 1 3.10864 14.1304)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "2.26087", height: "2.26087", rx: "1.13043", transform: "matrix(-1 0 0 1 3.10864 14.1304)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "3.3913", height: "3.3913", rx: "1.69565", transform: "matrix(-1 0 0 1 5.93482 6.78271)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "1.69565", height: "1.69565", rx: "0.847826", transform: "matrix(-1 0 0 1 7.63037 12.4346)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "3.95652", height: "3.95652", rx: "1.97826", transform: "matrix(-1 0 0 1 12.7173 7.91309)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "4.52174", height: "4.52174", rx: "2.26087", transform: "matrix(-1 0 0 1 12.1521 0.56543)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "3.95652", height: "3.95652", rx: "1.97826", transform: "matrix(-1 0 0 1 17.8044 6.78271)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "3.3913", height: "3.3913", rx: "1.69565", transform: "matrix(-1 0 0 1 18.9348 0.56543)", fill: "currentColor", fillOpacity: "0.8" })] }), c3 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Funnel", viewBox: "0 0 23 19", fill: "none", children: [(0, s.jsx)("path", { d: "M9.02212 4.51113L4.88691 0H0.751709V18.7964H21.4277L22.5555 18.0445V10.9019L21.4277 9.02227H17.6685L13.1573 4.51113H9.02212Z", fill: "currentColor", fillOpacity: "0.4" }), (0, s.jsx)("rect", { width: "6.01484", height: "9.77412", rx: "0.751855", transform: "matrix(-1 0 0 1 22.5557 9.02246)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "6.01484", height: "14.2853", rx: "0.751855", transform: "matrix(-1 0 0 1 14.2852 4.51123)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "6.01484", height: "18.7964", rx: "0.751855", transform: "matrix(-1 0 0 1 6.01489 0)", fill: "currentColor", fillOpacity: "0.5" })] }), c5 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Combo graph", viewBox: "0 0 23 20", fill: "none", children: [(0, s.jsx)("rect", { x: "0.697021", y: "10.3506", width: "5.57576", height: "9.06061", rx: "0.69697", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "8.36353", y: "6.16846", width: "5.57576", height: "13.2424", rx: "0.69697", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "16.0303", y: "1.98682", width: "5.57576", height: "17.4242", rx: "0.69697", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("path", { d: "M1.04665 14.6955L9.0618 10.5137L14.6376 12.9531L21.2588 9.11973", stroke: "currentColor", strokeOpacity: "0.8", strokeWidth: "1.53333", strokeLinecap: "round", strokeLinejoin: "round" })] }), c4 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Heatmap", viewBox: "0 0 28 21", fill: "none", children: [(0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 5.47363 0)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 12.5115 0)", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 19.5491 0)", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 26.5867 0)", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 5.47363 5.47412)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 12.5115 5.47412)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 19.5491 5.47412)", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 26.5867 5.47412)", opacity: "0.5", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 5.47363 10.9473)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 12.5115 10.9473)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 19.5491 10.9473)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 26.5867 10.9473)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 5.47363 16.4214)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 12.5115 16.4214)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 19.5491 16.4214)", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.47375", height: "3.90982", rx: "1.56393", transform: "matrix(-1 0 0 1 26.5867 16.4214)", opacity: "0.5", fill: "currentColor" })] }), c8 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Waterfall", viewBox: "0 0 20 18", fill: "none", children: [(0, s.jsx)("rect", { y: "10.667", width: "4", height: "7.33333", rx: "0.666667", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "4", height: "5.33333", rx: "0.666667", transform: "matrix(1 0 0 -1 10.6667 5.3335)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "4", height: "7.33333", rx: "0.666667", transform: "matrix(1 0 0 -1 5.33325 12.667)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "4", height: "18", rx: "0.666667", transform: "matrix(1 0 0 -1 16 18.0005)", fill: "currentColor", fillOpacity: "0.8" })] }), c9 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Mekko", viewBox: "0 0 21 19", fill: "none", children: [(0, s.jsx)("rect", { y: "14.52", width: "5.53139", height: "4.14855", rx: "0.691424", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.53139", height: "12.4456", rx: "0.691424", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "7.60547", y: "6.91406", width: "5.53139", height: "11.7542", rx: "0.691424", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.53139", height: "4.83997", rx: "0.691424", transform: "matrix(1 0 0 -1 7.60547 4.83984)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { x: "15.4417", y: "11.0625", width: "5.53139", height: "7.60567", rx: "0.691424", fill: "currentColor" }), (0, s.jsx)("rect", { width: "5.53139", height: "8.98852", rx: "0.691424", transform: "matrix(1 0 0 -1 15.2114 8.98828)", fill: "currentColor", fillOpacity: "0.5" })] }), c6 = () => (0, s.jsxs)(cG, { role: "img", "aria-label": "Table", viewBox: "0 0 28 21", fill: "none", children: [(0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 5.48547 0)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 12.5383 0)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 19.5911 0)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 26.6437 0)", fill: "currentColor", fillOpacity: "0.8" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 5.48547 5.48535)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 12.5383 5.48535)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 19.5911 5.48535)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 26.6437 5.48535)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 5.48547 10.9707)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 12.5383 10.9707)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 19.5911 10.9707)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 26.6437 10.9707)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 5.48547 16.4565)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 12.5383 16.4565)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 19.5911 16.4565)", fill: "currentColor", fillOpacity: "0.5" }), (0, s.jsx)("rect", { width: "5.48547", height: "3.91819", rx: "1.56728", transform: "matrix(-1 0 0 1 26.6437 16.4565)", fill: "currentColor", fillOpacity: "0.5" })] }), c7 = d.z.div`
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: ${(0, u.space)(2.5)};
  height: ${(0, u.space)(2.5)};
`, ue = ({ hiddenTypes: e10 }) => {
    let t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.type);
    return (0, s.jsx)(lU, { name: "graph-type-picker", value: r10, onChange: (e11) => {
      let t11 = sE.find((t12) => t12.id === e11);
      if (t11 && i10((e12) => ({ visualisationConfig: Object.assign(Object.assign({}, e12.visualisationConfig), { vizType: t11.defaultGraph.config.type, type: t11.defaultGraph.config.type, comboPlotType: t11.comboPlotType }) })), "waterfall" === e11) {
        let e12 = Object.fromEntries(u.WATERFALL_SERIES_CONFIG_KEYS.map((e13) => [e13, {}]));
        i10((t12) => {
          let i11 = "mono" === t12.customAppearanceConfig.theme;
          return Object.assign({ visualisationConfig: Object.assign(Object.assign({}, t12.visualisationConfig), { type: "waterfall" }) }, i11 && { customAppearanceConfig: Object.assign(Object.assign({}, t12.customAppearanceConfig), { theme: "graphy", palette: "graphy", borderStroke: u.ChartBorderStrokeWidth.stroke, borderStyleName: null, seriesConfig: e12 }) });
        });
      }
    }, buttons: sE.filter((t11) => !(null == e10 ? void 0 : e10.includes(t11.id))).map((e11) => ({ value: e11.id, renderIcon: () => (0, s.jsx)(c7, { children: (0, s.jsx)(cU, { type: e11.id }) }), label: t10(`editor.graphTypes.${e11.id}`) })) });
  }, ut = (e10) => {
    var { hiddenTypes: t10 } = e10, i10 = (0, o.z)(e10, ["hiddenTypes"]);
    let r10 = (0, l.W)(), n10 = (0, u.useGraphState)((e11) => e11.computedConfig.type);
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: r10("editor.graphPanel.graphTypeSection.title"), preview: (0, s.jsx)(c7, { children: (0, s.jsx)(cU, { type: n10 }) }) }, i10, { children: (0, s.jsx)(ue, { hiddenTypes: t10 }) }));
  }, ui = () => {
    let { Select: e10 } = aH(), t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.averageLineSeriesKey), { legendItems: n10 } = (0, u.useChartInfo)(), a10 = (0, c.useMemo)(() => n10.filter((e11) => null !== e11.seriesKey).map(({ seriesKey: e11, formattedLabel: t11 }) => ({ label: t11, value: e11 })), [n10]), o10 = (0, c.useCallback)((e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { averageLineSeriesKey: e11 }) }));
    }, [i10]);
    return aD({ options: a10, value: r10, onChange: o10 }), (0, s.jsx)(u.InputWithLabel, { label: t10("editor.powerUpPanel.averageSection.seriesLabel"), input: (0, s.jsx)(e10, { options: a10, value: r10, onChange: o10, placeholder: t10("editor.powerUpPanel.averageSection.seriesPlaceholder"), "aria-label": t10("editor.powerUpPanel.averageSection.seriesAriaLabel"), width: "fill", placement: "bottom", isWithinPortal: true }) });
  }, ur = (0, s.jsx)(u.AverageDuoToneIcon, { size: "xl" }), un = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.computedConfig.presetPowerUp) ? t11 : "none";
    }), n10 = s5(), { legendItems: a10 } = (0, u.useChartInfo)();
    return 0 === n10.length || 0 === a10.length ? null : (0, s.jsxs)(a3.Section, Object.assign({ title: t10("editor.powerUpPanel.averageSection.title") }, e10, { children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { icon: ur, label: t10("editor.powerUpPanel.averageSection.toggle"), onChange: (e11) => {
      i10((t11) => {
        var i11;
        return { visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { presetPowerUp: e11 ? "average" : null, averageLineSeriesKey: e11 ? null == (i11 = a10[0]) ? void 0 : i11.seriesKey : null }) };
      });
    }, value: "average" === r10 }) }), "average" === r10 && (0, s.jsx)(ui, {})] }));
  }, ua = (e10) => {
    var { label: t10 } = e10, i10 = (0, o.z)(e10, ["label"]);
    return (0, s.jsx)(u.InputWithLabel, { label: t10, input: (0, s.jsx)(sz, Object.assign({ label: t10 }, i10)) });
  }, uo = ({ type: e10, label: t10, "aria-label": i10 = t10 }) => (0, s.jsx)(u.InputWithLabel, { label: t10, input: (0, s.jsx)(sG, { "aria-label": i10, type: e10, label: t10 }) }), us = () => {
    let e10 = (0, l.W)();
    return (() => {
      let e11 = (0, u.useUpdateGraphConfig)(), t10 = (0, u.useGraphState)((e12) => e12.computedConfig.customPowerUp), i10 = (0, u.useGraphState)((e12) => e12.computedConfig.type), r10 = (0, u.usePrevious)(t10), n10 = "custom" === t10 ? "customLineValue" : "yGoalValue", a10 = (0, u.useGraphState)((e12) => e12.computedConfig[n10]), { yDomain: o10, secondaryYDomain: s10 } = (0, u.useChartInfo)(), l10 = s_();
      (0, c.useEffect)(() => {
        if (("goal" === t10 || "custom" === t10) && r10 !== t10 && (null === a10 || 0 === a10)) {
          let t11 = ((e12, t12) => {
            try {
              let i11 = 1.1 * Number(e12[1]);
              return t12 ? Math.round(100 * i11) / 100 : Math.round(i11);
            } catch (e13) {
              return null;
            }
          })("combo" === i10 ? s10 : o10, l10);
          e11((e12) => ({ visualisationConfig: Object.assign(Object.assign({}, e12.visualisationConfig), { [n10]: t11 }) }));
        }
      }, [t10, r10, o10, a10, n10, l10, i10, s10, e11]);
    })(), (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(ua, { type: "goal", label: e10("editor.powerUpPanel.goalSection.labelControl"), placeholder: e10("editor.powerUpPanel.goalSection.labelPlaceholder"), "aria-label": e10("editor.powerUpPanel.goalSection.labelAriaLabel") }), (0, s.jsx)(uo, { type: "goal", label: e10("editor.powerUpPanel.goalSection.valueControl") })] });
  }, ul = (0, s.jsx)(u.GoalDuoToneIcon, { size: "xl" }), uc = (e10) => {
    let t10 = (0, l.W)(), i10 = sF(), r10 = (0, u.useUpdateGraphConfig)(), n10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.computedConfig.customPowerUp) ? t11 : "none";
    });
    return 0 === i10.length ? null : (0, s.jsxs)(a3.Section, Object.assign({ title: t10("editor.powerUpPanel.goalSection.title") }, e10, { children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { icon: ul, label: t10("editor.powerUpPanel.goalSection.toggle"), onChange: (e11) => {
      r10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { customPowerUp: e11 ? "goal" : null }) }));
    }, value: "goal" === n10 || "custom" === n10 }) }), ("goal" === n10 || "custom" === n10) && (0, s.jsx)(us, {})] }));
  }, uu = () => {
    let { Select: e10 } = aH(), t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.trendLineType), n10 = [{ label: t10("editor.powerUpPanel.trendType.options.linear"), value: "linear" }, { label: t10("editor.powerUpPanel.trendType.options.exponential"), value: "exponential" }, { value: "quadratic", label: t10("editor.powerUpPanel.trendType.options.quadratic") }, { label: t10("editor.powerUpPanel.trendType.options.polynomial"), value: "polynomial" }, { label: t10("editor.powerUpPanel.trendType.options.logarithmic"), value: "logarithmic" }, { label: t10("editor.powerUpPanel.trendType.options.power"), value: "power" }, { label: t10("editor.powerUpPanel.trendType.options.loess"), value: "loess" }];
    return (0, s.jsx)(u.InputWithLabel, { label: t10("editor.powerUpPanel.trendType.label"), input: (0, s.jsx)(e10, { options: n10, value: r10, onChange: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { trendLineType: e11 }) }));
    }, placeholder: t10("editor.powerUpPanel.trendType.placeholder"), width: "fill", placement: "bottom", isWithinPortal: true }) });
  }, ud = (0, s.jsx)(u.TrendDuoToneIcon, { size: "xl" }), uh = (e10) => {
    let t10 = (0, l.W)(), i10 = (0, u.useUpdateGraphConfig)(), r10 = (0, u.useGraphState)((e11) => {
      var t11;
      return null != (t11 = e11.computedConfig.presetPowerUp) ? t11 : "none";
    });
    return 0 === s5().length ? null : (0, s.jsxs)(a3.Section, Object.assign({ title: t10("editor.powerUpPanel.trendSection.title") }, e10, { children: [(0, s.jsx)(oi.Row, { children: (0, s.jsx)(oB, { icon: ud, label: t10("editor.powerUpPanel.trendSection.toggle"), onChange: (e11) => {
      i10((t11) => ({ visualisationConfig: Object.assign(Object.assign({}, t11.visualisationConfig), { presetPowerUp: e11 ? "trendline" : null }) }));
    }, value: "trendline" === r10 }) }), "trendline" === r10 && (0, s.jsx)(uu, {})] }));
  }, up = () => {
    let e10 = (0, l.W)(), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.comboPlotType), i10 = (0, u.useGraphState)((e11) => "combo" === e11.computedConfig.type ? e11.computedConfig.yAxisProperties : []), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.propertyMapping), n10 = (0, u.useUpdateGraphConfig)(), a10 = [{ label: e10("editor.graphPanel.comboChartAppearance.groupedBars"), value: "grouped-bars" }, { label: e10("editor.graphPanel.comboChartAppearance.stackedBars"), value: "stacked-bars" }, { label: e10("editor.graphPanel.comboChartAppearance.linesOnly"), value: "lines" }];
    return (0, s.jsxs)(oi.Stack, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.graphPanel.comboChartAppearance.title") }), (0, s.jsx)(oV, { variant: "alternate", buttons: a10, value: t10, onChange: (e11) => {
      let t11 = (null == r10 ? void 0 : r10.crossAxisColumns) ? [...r10.crossAxisColumns] : i10.map((e12) => ({ key: e12.key }));
      n10((i11) => {
        var r11;
        let n11 = i11.visualisationConfig.comboPlotType, a11 = t11.map((i12, r12) => "lines" === e11 ? Object.assign(Object.assign({}, i12), { shape: "line" }) : "lines" !== n11 ? i12 : Object.assign(Object.assign({}, i12), { shape: r12 === t11.length - 1 ? "line" : "bar" }));
        return { visualisationConfig: Object.assign(Object.assign({}, i11.visualisationConfig), { comboPlotType: e11, propertyMapping: Object.assign(Object.assign({}, null != (r11 = i11.visualisationConfig.propertyMapping) ? r11 : {}), { crossAxisColumns: a11 }) }) };
      });
    } })] });
  }, uf = () => {
    let e10 = (function(e11) {
      switch (e11) {
        case "bar":
        case "barStacked":
        case "barStackedFill":
        case "column":
        case "columnStacked":
        case "columnStackedFill":
          return ug;
        case "line":
        case "areaStacked":
          return um;
        case "combo":
          return ux;
        case "pie":
        case "donut":
          return uC;
        case "funnel":
          return uv;
        case "heatmap":
          return ub;
        case "scatter":
          return uj;
        case "bubble":
          return uy;
        case "waterfall":
          return uS;
        case "mekko":
          return uw;
        default:
          return null;
      }
    })((0, u.useGraphState)((e11) => e11.computedConfig.type));
    return e10 ? (0, s.jsx)(e10, {}) : null;
  }, ug = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.type), r10 = (0, u.useGraphState)((e11) => e11.computedConfig.hideCrossAxis), n10 = ["barStacked", "columnStacked"].includes(i10);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cx, {}), n10 && (0, s.jsx)(cy, {}), (0, s.jsx)(cj, {}), t10 && !e10 ? (0, s.jsx)(cS, {}) : null, !r10 && (0, s.jsx)(cP, {}), (0, s.jsx)(o8, {})] });
  }, um = () => {
    let e10 = (0, l.W)();
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cv, {}), (0, s.jsx)(cb, {}), (0, s.jsx)(cj, {}), (0, s.jsx)(cP, {}), (0, s.jsx)(cH, {}), (0, s.jsxs)(oi.Row, { children: [(0, s.jsx)(oi.Label, { children: e10("editor.fineTunePanel.detailSection.missingValues") }), (0, s.jsx)(cT, {})] })] });
  }, ux = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(up, {}), (0, s.jsx)(cv, {}), (0, s.jsx)(cb, {}), (0, s.jsx)(cj, {}), (0, s.jsx)(cP, {})] }), uC = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 && (0, s.jsx)(cS, {}), (0, s.jsx)(cw, {})] });
  }, uv = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels), i10 = (0, u.useGraphState)((e11) => e11.computedConfig.hideCrossAxis);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 && (0, s.jsx)(cS, {}), !i10 && (0, s.jsx)(cP, {})] });
  }, ub = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 && (0, s.jsx)(cS, {}), (0, s.jsx)(cP, {})] });
  }, uy = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, { exclusiveWith: "showCategoryLabels" }), (0, s.jsx)(cw, { exclusiveWith: "showDataLabels" }), (0, s.jsx)(cP, {})] }), uj = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, { exclusiveWith: "showCategoryLabels" }), (0, s.jsx)(cw, { exclusiveWith: "showDataLabels" }), (0, s.jsx)(cP, {}), (0, s.jsx)(cV, {})] }), uS = () => (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), (0, s.jsx)(cP, {})] }), uw = () => {
    let e10 = (0, u.useGraphState)((e11) => "dataContainsPercentages" in e11.computedConfig && e11.computedConfig.dataContainsPercentages), t10 = (0, u.useGraphState)((e11) => e11.computedConfig.showDataLabels);
    return (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cj, {}), t10 && !e10 ? (0, s.jsx)(cS, {}) : null, (0, s.jsx)(cP, {})] });
  }, uP = (e10) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(a3.Section, Object.assign({ layout: "collapsible", title: t10("editor.graphPanel.graphOptionsSection.title") }, e10, { children: (0, s.jsx)(uf, {}) }));
  };
  e.s(["$", 0, lX, "A", 0, (e10) => {
    var { closePanel: t10 = () => {
    }, children: i10, callOutProps: r10 } = e10, n10 = (0, o.z)(e10, ["closePanel", "children", "callOutProps"]);
    return (0, s.jsx)(a3.Root, Object.assign({}, n10, { children: null != i10 ? i10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(so, Object.assign({}, r10)), (0, s.jsx)(sT, { closePanel: t10 })] }) }));
  }, "B", 0, la, "C", 0, up, "D", 0, ({ children: e10 }) => {
    let t10 = (0, l.W)();
    return (0, s.jsx)(a3.Root, { defaultExpanded: t10("editor.designPanel.defaultExpanded"), children: null != e10 ? e10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(lX, {}), (0, s.jsx)(lY, {}), (0, s.jsx)(ll, {}), (0, s.jsx)(lj, {})] }) });
  }, "E", 0, a3, "F", 0, ({ children: e10 }) => (0, s.jsx)(a3.Root, { children: null != e10 ? e10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(cz, {}), (0, s.jsx)(cA, {}), (0, s.jsx)(cr, {}), (0, s.jsx)(cl, {}), (0, s.jsx)(oQ, {}), (0, s.jsx)(cs, {}), (0, s.jsx)(cg, {})] }) }), "G", 0, ue, "H", 0, sl, "I", 0, ut, "J", 0, cr, "K", 0, sT, "L", 0, cs, "M", 0, le, "N", 0, cl, "O", 0, cg, "P", 0, lZ, "Q", 0, lK, "R", 0, lY, "S", 0, oB, "T", 0, (e10) => {
    var { children: t10 } = e10, i10 = (0, o.z)(e10, ["children"]);
    return (0, s.jsx)(a3.Root, Object.assign({}, i10, { children: null != t10 ? t10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(uc, {}), (0, s.jsx)(uh, {}), (0, s.jsx)(un, {})] }) }));
  }, "U", 0, lz, "V", 0, lF, "W", 0, (e10) => {
    var { children: t10 } = e10, i10 = (0, o.z)(e10, ["children"]);
    return (0, s.jsx)(a3.Root, Object.assign({}, i10, { children: null != t10 ? t10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(og, {}), (0, s.jsx)(ol, {})] }) }));
  }, "X", 0, og, "Y", 0, lJ, "Z", 0, l2, "_", 0, l3, "a", 0, oi, "a0", 0, s2, "a1", 0, a5, "a2", 0, uh, "a3", 0, s6, "a4", 0, a_, "a5", 0, an, "a6", 0, ar, "a7", 0, aa, "a8", 0, () => al().theme, "a9", 0, az, "aa", 0, () => ab(aF, av), "b", 0, (e10) => {
    var { closePanel: t10 = () => {
    }, children: i10, callOutProps: r10 } = e10, n10 = (0, o.z)(e10, ["closePanel", "children", "callOutProps"]);
    return (0, s.jsx)(a3.Root, Object.assign({}, n10, { children: null != i10 ? i10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(sI, { callOutProps: r10 }), (0, s.jsx)(sJ, {}), (0, s.jsx)(s6, {}), (0, s.jsx)(s0, { closePanel: t10 }), (0, s.jsx)(s2, {}), (0, s.jsx)(s$, {})] }) }));
  }, "c", 0, un, "d", 0, (e10) => {
    var { children: t10 } = e10, i10 = (0, o.z)(e10, ["children"]);
    return (0, s.jsx)(a3.Root, Object.assign({}, i10, { children: null != t10 ? t10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(le, {}), (0, s.jsx)(s7, {})] }) }));
  }, "e", 0, ao, "f", 0, so, "g", 0, sI, "h", 0, s$, "i", 0, ls, "j", 0, ll, "k", 0, lj, "l", 0, (e10) => {
    var { children: t10 } = e10, i10 = (0, o.z)(e10, ["children"]);
    return (0, s.jsx)(a3.Root, Object.assign({ defaultExpanded: "Palette" }, i10, { children: null != t10 ? t10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(lX, {}), (0, s.jsx)(lY, {}), (0, s.jsx)(ll, {}), (0, s.jsx)(lj, {})] }) }));
  }, "m", 0, l$, "n", 0, s7, "o", 0, oQ, "p", 0, oJ, "q", 0, ol, "r", 0, ({ children: e10, customColorInputs: t10 = [], themeOptions: i10 = [], onThemeChange: r10, components: n10, theme: a10 }) => {
    var o10, l10, d2, h2, p2, f2, m2, x2, C2, v2, b2, y2, j2, S2, w2, P2;
    let V2, T2, A2, O2, k2, L2, { legendItems: M2 } = (0, u.useChartInfo)(), D2 = (0, u.useGraphState)((e11) => e11.theme), R2 = Object.assign(Object.assign(Object.assign(Object.assign({}, ar), D2), a10), { values: Object.assign(Object.assign(Object.assign({}, ar.values), D2.values), null == a10 ? void 0 : a10.values) }), B2 = (0, u.useGraphState)((e11) => e11.appearance), I2 = (0, c.useRef)(u.GRAPHY_VIZ_COLORS.purple);
    "custom" === B2.borderType && (I2.current = null != (o10 = B2.borderColor) ? o10 : u.GRAPHY_VIZ_COLORS.purple);
    let $2 = (0, u.useGraphState)((e11) => "waterfall" === e11.computedConfig.type), E2 = (0, u.useGraphState)((e11) => e11.customPalettes), H2 = (0, u.useGraphState)((e11) => e11.computedConfig), F2 = (0, u.useGraphState)((e11) => e11.enableLegacySingleBarColorMode), z2 = t10.length > 0 ? t10 : (h2 = "dark", "heatmap" === H2.type ? [{ text: "Color", seriesConfigKey: "series1", symbol: "tile" }] : "waterfall" === H2.type ? (O2 = u.WATERFALL_SERIES_CONFIG_KEYS.map((e11) => ({ text: (0, u.getLabelForWaterfallSeriesConfigKey)(e11), seriesConfigKey: e11, symbol: "bar" })), k2 = (0, u.getVizPalette)(Object.assign(Object.assign({}, B2), { colorScheme: h2, vizType: "waterfall", customPalettes: E2 }), u.WATERFALL_SERIES_CONFIG_KEYS.length), O2.map((e11, t11) => Object.assign(Object.assign({}, e11), { color: k2[t11 % k2.length] }))) : (L2 = (0, u.isSingleMeasureBarChart)(H2), b2 = (p2 = M2, f2 = H2, m2 = B2, x2 = L2, V2 = null != (C2 = m2.seriesConfig) ? C2 : {}, x2 && aT(m2, f2) ? aA(p2, null == (v2 = V2.series1) ? void 0 : v2.color) : x2 ? aO(p2) : ak(p2, f2)), y2 = B2, j2 = h2, S2 = E2, w2 = L2, P2 = F2, T2 = b2.length || 1, A2 = (0, u.getVizPalette)(Object.assign(Object.assign({}, y2), { colorScheme: j2, vizType: "bar", customPalettes: S2 }), T2, w2, P2), b2.map((e11, t11) => Object.assign(Object.assign({}, e11), { color: A2[t11 % A2.length] })))), { value: _2 } = aL(B2, "theme", [...u.THEME_NAMES]), { value: G2, options: U2 } = aL(B2, "palette", aV(_2, $2, E2)), W2 = null != (l10 = B2.borderStroke) ? l10 : 0, Z2 = null != (d2 = B2.borderType) ? d2 : "none", N2 = B2.borderColor, K2 = R2.colorScheme, Y2 = (0, u.useUpdateGraphConfig)(), q2 = (0, c.useCallback)((e11) => {
      Y2((t11) => Object.assign(Object.assign({}, t11), { customAppearanceConfig: e11(t11.customAppearanceConfig) }));
    }, [Y2]), X2 = (0, c.useCallback)((e11, t11, i11) => {
      var r11;
      if (!z2.length) return {};
      let n11 = $2 ? "waterfall" : "bar", a11 = "graphy" === e11 || "pastel" === e11 ? { theme: e11, vizType: n11, colorScheme: i11 } : "mono" === e11 && t11 ? { theme: "mono", vizType: n11, colorScheme: i11, palette: t11 } : "neon" === e11 && t11 ? { theme: "neon", vizType: n11, colorScheme: i11, palette: t11 } : "customPalette" === e11 && t11 ? { theme: "customPalette", palette: t11, vizType: n11, colorScheme: i11, customPalettes: E2 } : null;
      if (!a11) return null != (r11 = B2.seriesConfig) ? r11 : {};
      let o11 = (0, u.getPresetPalette)(a11, z2.length);
      return z2.reduce((e12, { seriesConfigKey: t12 }, i12) => (e12[t12] = { color: o11[i12 % o11.length] }, e12), {});
    }, [z2, $2, B2.seriesConfig, E2]), J2 = (0, c.useCallback)((e11) => {
      Y2((t11) => {
        let i11 = aw({ colorScheme: e11.colorScheme, theme: _2, palette: G2, borderType: t11.customAppearanceConfig.borderType, borderColor: t11.customAppearanceConfig.borderColor, seriesConfig: t11.customAppearanceConfig.seriesConfig });
        return Object.assign(Object.assign({}, t11), { customAppearanceConfig: Object.assign(Object.assign({}, t11.customAppearanceConfig), { borderColor: i11, seriesConfig: X2(_2, G2, e11.colorScheme) }) });
      }), null == r10 || r10(e11);
    }, [Y2, _2, G2, X2, r10]), Q2 = (0, c.useCallback)(({ theme: e11, palette: t11 }) => {
      q2((i11) => {
        let r11 = i11;
        e11 && (r11 = ((e12, t12, i12, r12, n12) => {
          var a11;
          let o11 = aP(e12.borderStroke, e12.borderType);
          if ("customPalette" === t12) {
            let s11 = null == (a11 = aV(t12, i12, n12)[0]) ? void 0 : a11.value, l12 = aw({ colorScheme: r12, theme: t12, palette: null != s11 ? s11 : null, borderType: o11, seriesConfig: e12.seriesConfig, borderColor: e12.borderColor });
            return Object.assign(Object.assign({}, e12), { theme: "customPalette", palette: s11, borderType: o11, borderColor: l12 });
          }
          if ("custom" === t12 || "brandKit" === t12) {
            let i13 = aw({ colorScheme: r12, theme: t12, palette: null, borderType: o11, seriesConfig: e12.seriesConfig, borderColor: e12.borderColor });
            return Object.assign(Object.assign({}, e12), { theme: t12, palette: null, borderType: o11, borderColor: i13 });
          }
          let s10 = aV(t12)[0], l11 = s10 ? s10.value : null, c10 = aw({ colorScheme: r12, theme: t12, palette: l11, borderType: o11, seriesConfig: e12.seriesConfig, borderColor: e12.borderColor });
          return Object.assign(Object.assign({}, e12), { theme: t12, palette: l11, borderType: o11, borderColor: c10 });
        })(i11, e11, $2, K2, E2)), t11 && (r11 = Object.assign(Object.assign({}, r11), { palette: t11 }));
        let n11 = aw({ colorScheme: K2, theme: r11.theme, palette: r11.palette, borderType: r11.borderType, seriesConfig: r11.seriesConfig, borderColor: r11.borderColor });
        return Object.assign(Object.assign({}, r11), { seriesConfig: X2(r11.theme, r11.palette, K2), borderColor: n11 });
      });
    }, [q2, K2, X2, $2, E2]), ee2 = (0, c.useCallback)((e11) => {
      q2((t11) => Object.assign(Object.assign({}, t11), { borderStroke: e11 }));
    }, [q2]), et2 = (0, c.useCallback)((e11) => {
      q2((t11) => {
        var i11;
        let r11 = "none" === e11 ? 0 : Math.max(1, null != (i11 = t11.borderStroke) ? i11 : 0), n11 = aP(r11, e11), a11 = "custom" === n11 ? I2.current : t11.borderColor, o11 = aw({ colorScheme: K2, theme: _2, palette: G2, borderType: n11, seriesConfig: t11.seriesConfig, borderColor: a11 });
        return "custom" === n11 && (I2.current = null != a11 ? a11 : u.GRAPHY_VIZ_COLORS.purple), Object.assign(Object.assign({}, t11), { borderType: n11, borderColor: o11, borderStroke: r11 });
      });
    }, [q2, K2, _2, G2]), ei2 = (0, c.useCallback)((e11) => {
      q2((t11) => ("custom" === t11.borderType && e11.startsWith("#") && (I2.current = e11), Object.assign(Object.assign({}, t11), { borderColor: e11, borderStyle: void 0, borderStyleName: void 0, customBorderStyle: void 0 })));
    }, [q2]), er2 = (0, c.useMemo)(() => ({ setAppearance: q2, selectedTheme: _2, paletteOptions: U2, selectedPalette: G2, selectedBorderStroke: W2, selectedBorderType: Z2, selectedBorderColor: N2, handleGraphThemeChange: J2, handleBorderColorChange: ei2, handleThemeChange: Q2, handleBorderStrokeChange: ee2, handleBorderTypeChange: et2, customColorInputs: z2, themeOptions: i10 }), [q2, _2, U2, G2, W2, Z2, N2, J2, ei2, Q2, ee2, et2, z2, i10]);
    return (0, s.jsx)(aF.Provider, { value: er2, children: (0, s.jsx)(aE, { components: n10, children: (0, s.jsx)(au, { theme: R2, children: (0, s.jsx)(g.f.Provider, { children: e10 }) }) }) });
  }, "s", 0, au, "t", 0, (e10) => {
    var { children: t10 } = e10, i10 = (0, o.z)(e10, ["children"]);
    return (0, s.jsx)(a3.Root, Object.assign({}, i10, { children: null != t10 ? t10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(l3, {}), (0, s.jsx)(lJ, {}), (0, s.jsx)(l2, {})] }) }));
  }, "u", 0, aH, "v", 0, uc, "w", 0, sJ, "x", 0, uP, "y", 0, (e10) => {
    var { children: t10 } = e10, i10 = (0, o.z)(e10, ["children"]);
    return (0, s.jsx)(a3.Root, Object.assign({ defaultExpanded: "Graph type" }, i10, { children: null != t10 ? t10 : (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(ut, {}), (0, s.jsx)(uP, {}), (0, s.jsx)(cs, {}), (0, s.jsx)(cr, {}), (0, s.jsx)(cg, {})] }) }));
  }, "z", 0, cU], 461264);
}, 268876, (e) => {
  "use strict";
  var t, i, r, n, a, o, s, l, c, u, d, h, p, f, g, m, x, C = e.i(75907);
  function v(e2) {
    if (void 0 === e2) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e2;
  }
  var b = e.i(649893), y = Number.isNaN || function(e2) {
    return "number" == typeof e2 && e2 != e2;
  };
  function j(e2, t2) {
    if (e2.length !== t2.length) return false;
    for (var i2, r2, n2 = 0; n2 < e2.length; n2++) if (!((i2 = e2[n2]) === (r2 = t2[n2]) || y(i2) && y(r2)) && 1) return false;
    return true;
  }
  let S = function(e2, t2) {
    void 0 === t2 && (t2 = j);
    var i2, r2, n2 = [], a2 = false;
    return function() {
      for (var o2 = [], s2 = 0; s2 < arguments.length; s2++) o2[s2] = arguments[s2];
      return a2 && i2 === this && t2(o2, n2) || (r2 = e2.apply(this, o2), a2 = true, i2 = this, n2 = o2), r2;
    };
  };
  var w = e.i(191788);
  e.i(460997);
  var P = "object" == typeof performance && "function" == typeof performance.now ? function() {
    return performance.now();
  } : function() {
    return Date.now();
  };
  function V(e2) {
    cancelAnimationFrame(e2.id);
  }
  function T(e2, t2) {
    var i2 = P(), r2 = { id: requestAnimationFrame(function n2() {
      P() - i2 >= t2 ? e2.call(null) : r2.id = requestAnimationFrame(n2);
    }) };
    return r2;
  }
  var A = -1;
  function O(e2) {
    if (void 0 === e2 && (e2 = false), -1 === A || e2) {
      var t2 = document.createElement("div"), i2 = t2.style;
      i2.width = "50px", i2.height = "50px", i2.overflow = "scroll", document.body.appendChild(t2), A = t2.offsetWidth - t2.clientWidth, document.body.removeChild(t2);
    }
    return A;
  }
  var k = null;
  function L(e2) {
    if (void 0 === e2 && (e2 = false), null === k || e2) {
      var t2 = document.createElement("div"), i2 = t2.style;
      i2.width = "50px", i2.height = "50px", i2.overflow = "scroll", i2.direction = "rtl";
      var r2 = document.createElement("div"), n2 = r2.style;
      n2.width = "100px", n2.height = "100px", t2.appendChild(r2), document.body.appendChild(t2), t2.scrollLeft > 0 ? k = "positive-descending" : (t2.scrollLeft = 1, k = 0 === t2.scrollLeft ? "negative" : "positive-ascending"), document.body.removeChild(t2);
    }
    return k;
  }
  var M = function(e2) {
    var t2 = e2.columnIndex;
    return e2.data, e2.rowIndex + ":" + t2;
  }, D = function(e2, t2) {
    e2.children, e2.direction, e2.height, e2.innerTagName, e2.outerTagName, e2.overscanColumnsCount, e2.overscanCount, e2.overscanRowsCount, e2.width, t2.instance;
  }, R = function(e2, t2) {
    return e2;
  };
  function B(e2) {
    var t2, i2 = e2.getItemOffset, r2 = e2.getEstimatedTotalSize, n2 = e2.getItemSize, a2 = e2.getOffsetForIndexAndAlignment, o2 = e2.getStartIndexForOffset, s2 = e2.getStopIndexForStartIndex, l2 = e2.initInstanceProps, c2 = e2.shouldResetStyleCacheOnItemSizeChange, u2 = e2.validateProps;
    return (t2 = (function(e3) {
      function t3(t4) {
        var r3;
        return (r3 = e3.call(this, t4) || this)._instanceProps = l2(r3.props, v(r3)), r3._outerRef = void 0, r3._resetIsScrollingTimeoutId = null, r3.state = { instance: v(r3), isScrolling: false, scrollDirection: "forward", scrollOffset: "number" == typeof r3.props.initialScrollOffset ? r3.props.initialScrollOffset : 0, scrollUpdateWasRequested: false }, r3._callOnItemsRendered = void 0, r3._callOnItemsRendered = S(function(e4, t5, i3, n3) {
          return r3.props.onItemsRendered({ overscanStartIndex: e4, overscanStopIndex: t5, visibleStartIndex: i3, visibleStopIndex: n3 });
        }), r3._callOnScroll = void 0, r3._callOnScroll = S(function(e4, t5, i3) {
          return r3.props.onScroll({ scrollDirection: e4, scrollOffset: t5, scrollUpdateWasRequested: i3 });
        }), r3._getItemStyle = void 0, r3._getItemStyle = function(e4) {
          var t5, a3 = r3.props, o3 = a3.direction, s3 = a3.itemSize, l3 = a3.layout, u3 = r3._getItemStyleCache(c2 && s3, c2 && l3, c2 && o3);
          if (u3.hasOwnProperty(e4)) t5 = u3[e4];
          else {
            var d3 = i2(r3.props, e4, r3._instanceProps), h2 = n2(r3.props, e4, r3._instanceProps), p2 = "horizontal" === o3 || "horizontal" === l3, f2 = "rtl" === o3, g2 = p2 ? d3 : 0;
            u3[e4] = t5 = { position: "absolute", left: f2 ? void 0 : g2, right: f2 ? g2 : void 0, top: p2 ? 0 : d3, height: p2 ? "100%" : h2, width: p2 ? h2 : "100%" };
          }
          return t5;
        }, r3._getItemStyleCache = void 0, r3._getItemStyleCache = S(function(e4, t5, i3) {
          return {};
        }), r3._onScrollHorizontal = function(e4) {
          var t5 = e4.currentTarget, i3 = t5.clientWidth, n3 = t5.scrollLeft, a3 = t5.scrollWidth;
          r3.setState(function(e5) {
            if (e5.scrollOffset === n3) return null;
            var t6 = r3.props.direction, o3 = n3;
            if ("rtl" === t6) switch (L()) {
              case "negative":
                o3 = -n3;
                break;
              case "positive-descending":
                o3 = a3 - i3 - n3;
            }
            return o3 = Math.max(0, Math.min(o3, a3 - i3)), { isScrolling: true, scrollDirection: e5.scrollOffset < o3 ? "forward" : "backward", scrollOffset: o3, scrollUpdateWasRequested: false };
          }, r3._resetIsScrollingDebounced);
        }, r3._onScrollVertical = function(e4) {
          var t5 = e4.currentTarget, i3 = t5.clientHeight, n3 = t5.scrollHeight, a3 = t5.scrollTop;
          r3.setState(function(e5) {
            if (e5.scrollOffset === a3) return null;
            var t6 = Math.max(0, Math.min(a3, n3 - i3));
            return { isScrolling: true, scrollDirection: e5.scrollOffset < t6 ? "forward" : "backward", scrollOffset: t6, scrollUpdateWasRequested: false };
          }, r3._resetIsScrollingDebounced);
        }, r3._outerRefSetter = function(e4) {
          var t5 = r3.props.outerRef;
          r3._outerRef = e4, "function" == typeof t5 ? t5(e4) : null != t5 && "object" == typeof t5 && t5.hasOwnProperty("current") && (t5.current = e4);
        }, r3._resetIsScrollingDebounced = function() {
          null !== r3._resetIsScrollingTimeoutId && V(r3._resetIsScrollingTimeoutId), r3._resetIsScrollingTimeoutId = T(r3._resetIsScrolling, 150);
        }, r3._resetIsScrolling = function() {
          r3._resetIsScrollingTimeoutId = null, r3.setState({ isScrolling: false }, function() {
            r3._getItemStyleCache(-1, null);
          });
        }, r3;
      }
      (0, b.f)(t3, e3), t3.getDerivedStateFromProps = function(e4, t4) {
        return I(e4, t4), u2(e4), null;
      };
      var d2 = t3.prototype;
      return d2.scrollTo = function(e4) {
        e4 = Math.max(0, e4), this.setState(function(t4) {
          return t4.scrollOffset === e4 ? null : { scrollDirection: t4.scrollOffset < e4 ? "forward" : "backward", scrollOffset: e4, scrollUpdateWasRequested: true };
        }, this._resetIsScrollingDebounced);
      }, d2.scrollToItem = function(e4, t4) {
        void 0 === t4 && (t4 = "auto");
        var i3 = this.props, r3 = i3.itemCount, n3 = i3.layout, o3 = this.state.scrollOffset;
        e4 = Math.max(0, Math.min(e4, r3 - 1));
        var s3 = 0;
        if (this._outerRef) {
          var l3 = this._outerRef;
          s3 = "vertical" === n3 ? l3.scrollWidth > l3.clientWidth ? O() : 0 : l3.scrollHeight > l3.clientHeight ? O() : 0;
        }
        this.scrollTo(a2(this.props, e4, t4, o3, this._instanceProps, s3));
      }, d2.componentDidMount = function() {
        var e4 = this.props, t4 = e4.direction, i3 = e4.initialScrollOffset, r3 = e4.layout;
        if ("number" == typeof i3 && null != this._outerRef) {
          var n3 = this._outerRef;
          "horizontal" === t4 || "horizontal" === r3 ? n3.scrollLeft = i3 : n3.scrollTop = i3;
        }
        this._callPropsCallbacks();
      }, d2.componentDidUpdate = function() {
        var e4 = this.props, t4 = e4.direction, i3 = e4.layout, r3 = this.state, n3 = r3.scrollOffset;
        if (r3.scrollUpdateWasRequested && null != this._outerRef) {
          var a3 = this._outerRef;
          if ("horizontal" === t4 || "horizontal" === i3) if ("rtl" === t4) switch (L()) {
            case "negative":
              a3.scrollLeft = -n3;
              break;
            case "positive-ascending":
              a3.scrollLeft = n3;
              break;
            default:
              var o3 = a3.clientWidth, s3 = a3.scrollWidth;
              a3.scrollLeft = s3 - o3 - n3;
          }
          else a3.scrollLeft = n3;
          else a3.scrollTop = n3;
        }
        this._callPropsCallbacks();
      }, d2.componentWillUnmount = function() {
        null !== this._resetIsScrollingTimeoutId && V(this._resetIsScrollingTimeoutId);
      }, d2.render = function() {
        var e4 = this.props, t4 = e4.children, i3 = e4.className, n3 = e4.direction, a3 = e4.height, o3 = e4.innerRef, s3 = e4.innerElementType, l3 = e4.innerTagName, c3 = e4.itemCount, u3 = e4.itemData, d3 = e4.itemKey, h2 = void 0 === d3 ? R : d3, p2 = e4.layout, f2 = e4.outerElementType, g2 = e4.outerTagName, m2 = e4.style, x2 = e4.useIsScrolling, v2 = e4.width, b2 = this.state.isScrolling, y2 = "horizontal" === n3 || "horizontal" === p2, j2 = y2 ? this._onScrollHorizontal : this._onScrollVertical, S2 = this._getRangeToRender(), P2 = S2[0], V2 = S2[1], T2 = [];
        if (c3 > 0) for (var A2 = P2; A2 <= V2; A2++) T2.push((0, w.createElement)(t4, { data: u3, key: h2(A2, u3), index: A2, isScrolling: x2 ? b2 : void 0, style: this._getItemStyle(A2) }));
        var O2 = r2(this.props, this._instanceProps);
        return (0, w.createElement)(f2 || g2 || "div", { className: i3, onScroll: j2, ref: this._outerRefSetter, style: (0, C.f)({ position: "relative", height: a3, width: v2, overflow: "auto", WebkitOverflowScrolling: "touch", willChange: "transform", direction: n3 }, m2) }, (0, w.createElement)(s3 || l3 || "div", { children: T2, ref: o3, style: { height: y2 ? "100%" : O2, pointerEvents: b2 ? "none" : void 0, width: y2 ? O2 : "100%" } }));
      }, d2._callPropsCallbacks = function() {
        if ("function" == typeof this.props.onItemsRendered && this.props.itemCount > 0) {
          var e4 = this._getRangeToRender(), t4 = e4[0], i3 = e4[1], r3 = e4[2], n3 = e4[3];
          this._callOnItemsRendered(t4, i3, r3, n3);
        }
        if ("function" == typeof this.props.onScroll) {
          var a3 = this.state, o3 = a3.scrollDirection, s3 = a3.scrollOffset, l3 = a3.scrollUpdateWasRequested;
          this._callOnScroll(o3, s3, l3);
        }
      }, d2._getRangeToRender = function() {
        var e4 = this.props, t4 = e4.itemCount, i3 = e4.overscanCount, r3 = this.state, n3 = r3.isScrolling, a3 = r3.scrollDirection, l3 = r3.scrollOffset;
        if (0 === t4) return [0, 0, 0, 0];
        var c3 = o2(this.props, l3, this._instanceProps), u3 = s2(this.props, c3, l3, this._instanceProps);
        return [Math.max(0, c3 - (n3 && "backward" !== a3 ? 1 : Math.max(1, i3))), Math.max(0, Math.min(t4 - 1, u3 + (n3 && "forward" !== a3 ? 1 : Math.max(1, i3)))), c3, u3];
      }, t3;
    })(w.PureComponent)).defaultProps = { direction: "ltr", itemData: void 0, layout: "vertical", overscanCount: 2, useIsScrolling: false }, t2;
  }
  var I = function(e2, t2) {
    e2.children, e2.direction, e2.height, e2.layout, e2.innerTagName, e2.outerTagName, e2.width, t2.instance;
  }, $ = function(e2, t2, i2) {
    var r2 = e2.itemSize, n2 = i2.itemMetadataMap, a2 = i2.lastMeasuredIndex;
    if (t2 > a2) {
      var o2 = 0;
      if (a2 >= 0) {
        var s2 = n2[a2];
        o2 = s2.offset + s2.size;
      }
      for (var l2 = a2 + 1; l2 <= t2; l2++) {
        var c2 = r2(l2);
        n2[l2] = { offset: o2, size: c2 }, o2 += c2;
      }
      i2.lastMeasuredIndex = t2;
    }
    return n2[t2];
  }, E = function(e2, t2, i2) {
    var r2 = t2.itemMetadataMap, n2 = t2.lastMeasuredIndex;
    return (n2 > 0 ? r2[n2].offset : 0) >= i2 ? H(e2, t2, n2, 0, i2) : F(e2, t2, Math.max(0, n2), i2);
  }, H = function(e2, t2, i2, r2, n2) {
    for (; r2 <= i2; ) {
      var a2 = r2 + Math.floor((i2 - r2) / 2), o2 = $(e2, a2, t2).offset;
      if (o2 === n2) return a2;
      o2 < n2 ? r2 = a2 + 1 : o2 > n2 && (i2 = a2 - 1);
    }
    return r2 > 0 ? r2 - 1 : 0;
  }, F = function(e2, t2, i2, r2) {
    for (var n2 = e2.itemCount, a2 = 1; i2 < n2 && $(e2, i2, t2).offset < r2; ) i2 += a2, a2 *= 2;
    return H(e2, t2, Math.min(i2, n2 - 1), Math.floor(i2 / 2), r2);
  }, z = function(e2, t2) {
    var i2 = e2.itemCount, r2 = t2.itemMetadataMap, n2 = t2.estimatedItemSize, a2 = t2.lastMeasuredIndex, o2 = 0;
    if (a2 >= i2 && (a2 = i2 - 1), a2 >= 0) {
      var s2 = r2[a2];
      o2 = s2.offset + s2.size;
    }
    return o2 + (i2 - a2 - 1) * n2;
  }, _ = B({ getItemOffset: function(e2, t2, i2) {
    return $(e2, t2, i2).offset;
  }, getItemSize: function(e2, t2, i2) {
    return i2.itemMetadataMap[t2].size;
  }, getEstimatedTotalSize: z, getOffsetForIndexAndAlignment: function(e2, t2, i2, r2, n2, a2) {
    var o2 = e2.direction, s2 = e2.height, l2 = e2.layout, c2 = e2.width, u2 = "horizontal" === o2 || "horizontal" === l2 ? c2 : s2, d2 = $(e2, t2, n2), h2 = Math.max(0, Math.min(z(e2, n2) - u2, d2.offset)), p2 = Math.max(0, d2.offset - u2 + d2.size + a2);
    switch ("smart" === i2 && (i2 = r2 >= p2 - u2 && r2 <= h2 + u2 ? "auto" : "center"), i2) {
      case "start":
        return h2;
      case "end":
        return p2;
      case "center":
        return Math.round(p2 + (h2 - p2) / 2);
      default:
        if (r2 >= p2 && r2 <= h2) return r2;
        if (r2 < p2) return p2;
        return h2;
    }
  }, getStartIndexForOffset: function(e2, t2, i2) {
    return E(e2, i2, t2);
  }, getStopIndexForStartIndex: function(e2, t2, i2, r2) {
    for (var n2 = e2.direction, a2 = e2.height, o2 = e2.itemCount, s2 = e2.layout, l2 = e2.width, c2 = $(e2, t2, r2), u2 = i2 + ("horizontal" === n2 || "horizontal" === s2 ? l2 : a2), d2 = c2.offset + c2.size, h2 = t2; h2 < o2 - 1 && d2 < u2; ) d2 += $(e2, ++h2, r2).size;
    return h2;
  }, initInstanceProps: function(e2, t2) {
    var i2 = { itemMetadataMap: {}, estimatedItemSize: e2.estimatedItemSize || 50, lastMeasuredIndex: -1 };
    return t2.resetAfterIndex = function(e3, r2) {
      void 0 === r2 && (r2 = true), i2.lastMeasuredIndex = Math.min(i2.lastMeasuredIndex, e3 - 1), t2._getItemStyleCache(-1), r2 && t2.forceUpdate();
    }, i2;
  }, shouldResetStyleCacheOnItemSizeChange: false, validateProps: function(e2) {
    e2.itemSize;
  } }), G = (r = (t = { getColumnOffset: function(e2, t2) {
    return t2 * e2.columnWidth;
  }, getColumnWidth: function(e2, t2) {
    return e2.columnWidth;
  }, getRowOffset: function(e2, t2) {
    return t2 * e2.rowHeight;
  }, getRowHeight: function(e2, t2) {
    return e2.rowHeight;
  }, getEstimatedTotalHeight: function(e2) {
    var t2 = e2.rowCount;
    return e2.rowHeight * t2;
  }, getEstimatedTotalWidth: function(e2) {
    var t2 = e2.columnCount;
    return e2.columnWidth * t2;
  }, getOffsetForColumnAndAlignment: function(e2, t2, i2, r2, n2, a2) {
    var o2 = e2.columnCount, s2 = e2.columnWidth, l2 = e2.width, c2 = Math.max(0, o2 * s2 - l2), u2 = Math.min(c2, t2 * s2), d2 = Math.max(0, t2 * s2 - l2 + a2 + s2);
    switch ("smart" === i2 && (i2 = r2 >= d2 - l2 && r2 <= u2 + l2 ? "auto" : "center"), i2) {
      case "start":
        return u2;
      case "end":
        return d2;
      case "center":
        var h2 = Math.round(d2 + (u2 - d2) / 2);
        if (h2 < Math.ceil(l2 / 2)) return 0;
        if (h2 > c2 + Math.floor(l2 / 2)) return c2;
        return h2;
      default:
        if (r2 >= d2 && r2 <= u2) return r2;
        if (d2 > u2) return d2;
        if (r2 < d2) return d2;
        else return u2;
    }
  }, getOffsetForRowAndAlignment: function(e2, t2, i2, r2, n2, a2) {
    var o2 = e2.rowHeight, s2 = e2.height, l2 = Math.max(0, e2.rowCount * o2 - s2), c2 = Math.min(l2, t2 * o2), u2 = Math.max(0, t2 * o2 - s2 + a2 + o2);
    switch ("smart" === i2 && (i2 = r2 >= u2 - s2 && r2 <= c2 + s2 ? "auto" : "center"), i2) {
      case "start":
        return c2;
      case "end":
        return u2;
      case "center":
        var d2 = Math.round(u2 + (c2 - u2) / 2);
        if (d2 < Math.ceil(s2 / 2)) return 0;
        if (d2 > l2 + Math.floor(s2 / 2)) return l2;
        return d2;
      default:
        if (r2 >= u2 && r2 <= c2) return r2;
        if (u2 > c2) return u2;
        if (r2 < u2) return u2;
        else return c2;
    }
  }, getColumnStartIndexForOffset: function(e2, t2) {
    var i2 = e2.columnWidth;
    return Math.max(0, Math.min(e2.columnCount - 1, Math.floor(t2 / i2)));
  }, getColumnStopIndexForStartIndex: function(e2, t2, i2) {
    var r2 = e2.columnWidth, n2 = e2.columnCount, a2 = Math.ceil((e2.width + i2 - t2 * r2) / r2);
    return Math.max(0, Math.min(n2 - 1, t2 + a2 - 1));
  }, getRowStartIndexForOffset: function(e2, t2) {
    var i2 = e2.rowHeight;
    return Math.max(0, Math.min(e2.rowCount - 1, Math.floor(t2 / i2)));
  }, getRowStopIndexForStartIndex: function(e2, t2, i2) {
    var r2 = e2.rowHeight, n2 = e2.rowCount, a2 = Math.ceil((e2.height + i2 - t2 * r2) / r2);
    return Math.max(0, Math.min(n2 - 1, t2 + a2 - 1));
  }, initInstanceProps: function(e2) {
  }, shouldResetStyleCacheOnItemSizeChange: true, validateProps: function(e2) {
    e2.columnWidth, e2.rowHeight;
  } }).getColumnOffset, n = t.getColumnStartIndexForOffset, a = t.getColumnStopIndexForStartIndex, o = t.getColumnWidth, s = t.getEstimatedTotalHeight, l = t.getEstimatedTotalWidth, c = t.getOffsetForColumnAndAlignment, u = t.getOffsetForRowAndAlignment, d = t.getRowHeight, h = t.getRowOffset, p = t.getRowStartIndexForOffset, f = t.getRowStopIndexForStartIndex, g = t.initInstanceProps, m = t.shouldResetStyleCacheOnItemSizeChange, x = t.validateProps, (i = (function(e2) {
    function t2(t3) {
      var i3;
      return (i3 = e2.call(this, t3) || this)._instanceProps = g(i3.props, v(i3)), i3._resetIsScrollingTimeoutId = null, i3._outerRef = void 0, i3.state = { instance: v(i3), isScrolling: false, horizontalScrollDirection: "forward", scrollLeft: "number" == typeof i3.props.initialScrollLeft ? i3.props.initialScrollLeft : 0, scrollTop: "number" == typeof i3.props.initialScrollTop ? i3.props.initialScrollTop : 0, scrollUpdateWasRequested: false, verticalScrollDirection: "forward" }, i3._callOnItemsRendered = void 0, i3._callOnItemsRendered = S(function(e3, t4, r2, n2, a2, o2, s2, l2) {
        return i3.props.onItemsRendered({ overscanColumnStartIndex: e3, overscanColumnStopIndex: t4, overscanRowStartIndex: r2, overscanRowStopIndex: n2, visibleColumnStartIndex: a2, visibleColumnStopIndex: o2, visibleRowStartIndex: s2, visibleRowStopIndex: l2 });
      }), i3._callOnScroll = void 0, i3._callOnScroll = S(function(e3, t4, r2, n2, a2) {
        return i3.props.onScroll({ horizontalScrollDirection: r2, scrollLeft: e3, scrollTop: t4, verticalScrollDirection: n2, scrollUpdateWasRequested: a2 });
      }), i3._getItemStyle = void 0, i3._getItemStyle = function(e3, t4) {
        var n2, a2 = i3.props, s2 = a2.columnWidth, l2 = a2.direction, c2 = a2.rowHeight, u2 = i3._getItemStyleCache(m && s2, m && l2, m && c2), p2 = e3 + ":" + t4;
        if (u2.hasOwnProperty(p2)) n2 = u2[p2];
        else {
          var f2 = r(i3.props, t4, i3._instanceProps), g2 = "rtl" === l2;
          u2[p2] = n2 = { position: "absolute", left: g2 ? void 0 : f2, right: g2 ? f2 : void 0, top: h(i3.props, e3, i3._instanceProps), height: d(i3.props, e3, i3._instanceProps), width: o(i3.props, t4, i3._instanceProps) };
        }
        return n2;
      }, i3._getItemStyleCache = void 0, i3._getItemStyleCache = S(function(e3, t4, i4) {
        return {};
      }), i3._onScroll = function(e3) {
        var t4 = e3.currentTarget, r2 = t4.clientHeight, n2 = t4.clientWidth, a2 = t4.scrollLeft, o2 = t4.scrollTop, s2 = t4.scrollHeight, l2 = t4.scrollWidth;
        i3.setState(function(e4) {
          if (e4.scrollLeft === a2 && e4.scrollTop === o2) return null;
          var t5 = i3.props.direction, c2 = a2;
          if ("rtl" === t5) switch (L()) {
            case "negative":
              c2 = -a2;
              break;
            case "positive-descending":
              c2 = l2 - n2 - a2;
          }
          c2 = Math.max(0, Math.min(c2, l2 - n2));
          var u2 = Math.max(0, Math.min(o2, s2 - r2));
          return { isScrolling: true, horizontalScrollDirection: e4.scrollLeft < a2 ? "forward" : "backward", scrollLeft: c2, scrollTop: u2, verticalScrollDirection: e4.scrollTop < o2 ? "forward" : "backward", scrollUpdateWasRequested: false };
        }, i3._resetIsScrollingDebounced);
      }, i3._outerRefSetter = function(e3) {
        var t4 = i3.props.outerRef;
        i3._outerRef = e3, "function" == typeof t4 ? t4(e3) : null != t4 && "object" == typeof t4 && t4.hasOwnProperty("current") && (t4.current = e3);
      }, i3._resetIsScrollingDebounced = function() {
        null !== i3._resetIsScrollingTimeoutId && V(i3._resetIsScrollingTimeoutId), i3._resetIsScrollingTimeoutId = T(i3._resetIsScrolling, 150);
      }, i3._resetIsScrolling = function() {
        i3._resetIsScrollingTimeoutId = null, i3.setState({ isScrolling: false }, function() {
          i3._getItemStyleCache(-1);
        });
      }, i3;
    }
    (0, b.f)(t2, e2), t2.getDerivedStateFromProps = function(e3, t3) {
      return D(e3, t3), x(e3), null;
    };
    var i2 = t2.prototype;
    return i2.scrollTo = function(e3) {
      var t3 = e3.scrollLeft, i3 = e3.scrollTop;
      void 0 !== t3 && (t3 = Math.max(0, t3)), void 0 !== i3 && (i3 = Math.max(0, i3)), this.setState(function(e4) {
        return (void 0 === t3 && (t3 = e4.scrollLeft), void 0 === i3 && (i3 = e4.scrollTop), e4.scrollLeft === t3 && e4.scrollTop === i3) ? null : { horizontalScrollDirection: e4.scrollLeft < t3 ? "forward" : "backward", scrollLeft: t3, scrollTop: i3, scrollUpdateWasRequested: true, verticalScrollDirection: e4.scrollTop < i3 ? "forward" : "backward" };
      }, this._resetIsScrollingDebounced);
    }, i2.scrollToItem = function(e3) {
      var t3 = e3.align, i3 = void 0 === t3 ? "auto" : t3, r2 = e3.columnIndex, n2 = e3.rowIndex, a2 = this.props, o2 = a2.columnCount, d2 = a2.height, h2 = a2.rowCount, p2 = a2.width, f2 = this.state, g2 = f2.scrollLeft, m2 = f2.scrollTop, x2 = O();
      void 0 !== r2 && (r2 = Math.max(0, Math.min(r2, o2 - 1))), void 0 !== n2 && (n2 = Math.max(0, Math.min(n2, h2 - 1)));
      var C2 = s(this.props, this._instanceProps), v2 = l(this.props, this._instanceProps) > p2 ? x2 : 0, b2 = C2 > d2 ? x2 : 0;
      this.scrollTo({ scrollLeft: void 0 !== r2 ? c(this.props, r2, i3, g2, this._instanceProps, b2) : g2, scrollTop: void 0 !== n2 ? u(this.props, n2, i3, m2, this._instanceProps, v2) : m2 });
    }, i2.componentDidMount = function() {
      var e3 = this.props, t3 = e3.initialScrollLeft, i3 = e3.initialScrollTop;
      if (null != this._outerRef) {
        var r2 = this._outerRef;
        "number" == typeof t3 && (r2.scrollLeft = t3), "number" == typeof i3 && (r2.scrollTop = i3);
      }
      this._callPropsCallbacks();
    }, i2.componentDidUpdate = function() {
      var e3 = this.props.direction, t3 = this.state, i3 = t3.scrollLeft, r2 = t3.scrollTop;
      if (t3.scrollUpdateWasRequested && null != this._outerRef) {
        var n2 = this._outerRef;
        if ("rtl" === e3) switch (L()) {
          case "negative":
            n2.scrollLeft = -i3;
            break;
          case "positive-ascending":
            n2.scrollLeft = i3;
            break;
          default:
            var a2 = n2.clientWidth, o2 = n2.scrollWidth;
            n2.scrollLeft = o2 - a2 - i3;
        }
        else n2.scrollLeft = Math.max(0, i3);
        n2.scrollTop = Math.max(0, r2);
      }
      this._callPropsCallbacks();
    }, i2.componentWillUnmount = function() {
      null !== this._resetIsScrollingTimeoutId && V(this._resetIsScrollingTimeoutId);
    }, i2.render = function() {
      var e3 = this.props, t3 = e3.children, i3 = e3.className, r2 = e3.columnCount, n2 = e3.direction, a2 = e3.height, o2 = e3.innerRef, c2 = e3.innerElementType, u2 = e3.innerTagName, d2 = e3.itemData, h2 = e3.itemKey, p2 = void 0 === h2 ? M : h2, f2 = e3.outerElementType, g2 = e3.outerTagName, m2 = e3.rowCount, x2 = e3.style, v2 = e3.useIsScrolling, b2 = e3.width, y2 = this.state.isScrolling, j2 = this._getHorizontalRangeToRender(), S2 = j2[0], P2 = j2[1], V2 = this._getVerticalRangeToRender(), T2 = V2[0], A2 = V2[1], O2 = [];
      if (r2 > 0 && m2) for (var k2 = T2; k2 <= A2; k2++) for (var L2 = S2; L2 <= P2; L2++) O2.push((0, w.createElement)(t3, { columnIndex: L2, data: d2, isScrolling: v2 ? y2 : void 0, key: p2({ columnIndex: L2, data: d2, rowIndex: k2 }), rowIndex: k2, style: this._getItemStyle(k2, L2) }));
      var D2 = s(this.props, this._instanceProps), R2 = l(this.props, this._instanceProps);
      return (0, w.createElement)(f2 || g2 || "div", { className: i3, onScroll: this._onScroll, ref: this._outerRefSetter, style: (0, C.f)({ position: "relative", height: a2, width: b2, overflow: "auto", WebkitOverflowScrolling: "touch", willChange: "transform", direction: n2 }, x2) }, (0, w.createElement)(c2 || u2 || "div", { children: O2, ref: o2, style: { height: D2, pointerEvents: y2 ? "none" : void 0, width: R2 } }));
    }, i2._callPropsCallbacks = function() {
      var e3 = this.props, t3 = e3.columnCount, i3 = e3.onItemsRendered, r2 = e3.onScroll, n2 = e3.rowCount;
      if ("function" == typeof i3 && t3 > 0 && n2 > 0) {
        var a2 = this._getHorizontalRangeToRender(), o2 = a2[0], s2 = a2[1], l2 = a2[2], c2 = a2[3], u2 = this._getVerticalRangeToRender(), d2 = u2[0], h2 = u2[1], p2 = u2[2], f2 = u2[3];
        this._callOnItemsRendered(o2, s2, d2, h2, l2, c2, p2, f2);
      }
      if ("function" == typeof r2) {
        var g2 = this.state, m2 = g2.horizontalScrollDirection, x2 = g2.scrollLeft, C2 = g2.scrollTop, v2 = g2.scrollUpdateWasRequested, b2 = g2.verticalScrollDirection;
        this._callOnScroll(x2, C2, m2, b2, v2);
      }
    }, i2._getHorizontalRangeToRender = function() {
      var e3 = this.props, t3 = e3.columnCount, i3 = e3.overscanColumnCount, r2 = e3.overscanColumnsCount, o2 = e3.overscanCount, s2 = e3.rowCount, l2 = this.state, c2 = l2.horizontalScrollDirection, u2 = l2.isScrolling, d2 = l2.scrollLeft, h2 = i3 || r2 || o2 || 1;
      if (0 === t3 || 0 === s2) return [0, 0, 0, 0];
      var p2 = n(this.props, d2, this._instanceProps), f2 = a(this.props, p2, d2, this._instanceProps);
      return [Math.max(0, p2 - (u2 && "backward" !== c2 ? 1 : Math.max(1, h2))), Math.max(0, Math.min(t3 - 1, f2 + (u2 && "forward" !== c2 ? 1 : Math.max(1, h2)))), p2, f2];
    }, i2._getVerticalRangeToRender = function() {
      var e3 = this.props, t3 = e3.columnCount, i3 = e3.overscanCount, r2 = e3.overscanRowCount, n2 = e3.overscanRowsCount, a2 = e3.rowCount, o2 = this.state, s2 = o2.isScrolling, l2 = o2.verticalScrollDirection, c2 = o2.scrollTop, u2 = r2 || n2 || i3 || 1;
      if (0 === t3 || 0 === a2) return [0, 0, 0, 0];
      var d2 = p(this.props, c2, this._instanceProps), h2 = f(this.props, d2, c2, this._instanceProps);
      return [Math.max(0, d2 - (s2 && "backward" !== l2 ? 1 : Math.max(1, u2))), Math.max(0, Math.min(a2 - 1, h2 + (s2 && "forward" !== l2 ? 1 : Math.max(1, u2)))), d2, h2];
    }, t2;
  })(w.PureComponent)).defaultProps = { direction: "ltr", itemData: void 0, useIsScrolling: false }, i), U = B({ getItemOffset: function(e2, t2) {
    return t2 * e2.itemSize;
  }, getItemSize: function(e2, t2) {
    return e2.itemSize;
  }, getEstimatedTotalSize: function(e2) {
    var t2 = e2.itemCount;
    return e2.itemSize * t2;
  }, getOffsetForIndexAndAlignment: function(e2, t2, i2, r2, n2, a2) {
    var o2 = e2.direction, s2 = e2.height, l2 = e2.itemCount, c2 = e2.itemSize, u2 = e2.layout, d2 = e2.width, h2 = "horizontal" === o2 || "horizontal" === u2 ? d2 : s2, p2 = Math.max(0, l2 * c2 - h2), f2 = Math.min(p2, t2 * c2), g2 = Math.max(0, t2 * c2 - h2 + c2 + a2);
    switch ("smart" === i2 && (i2 = r2 >= g2 - h2 && r2 <= f2 + h2 ? "auto" : "center"), i2) {
      case "start":
        return f2;
      case "end":
        return g2;
      case "center":
        var m2 = Math.round(g2 + (f2 - g2) / 2);
        if (m2 < Math.ceil(h2 / 2)) return 0;
        if (m2 > p2 + Math.floor(h2 / 2)) return p2;
        return m2;
      default:
        if (r2 >= g2 && r2 <= f2) return r2;
        if (r2 < g2) return g2;
        return f2;
    }
  }, getStartIndexForOffset: function(e2, t2) {
    return Math.max(0, Math.min(e2.itemCount - 1, Math.floor(t2 / e2.itemSize)));
  }, getStopIndexForStartIndex: function(e2, t2, i2) {
    var r2 = e2.direction, n2 = e2.height, a2 = e2.itemCount, o2 = e2.itemSize, s2 = e2.layout, l2 = e2.width, c2 = Math.ceil((("horizontal" === r2 || "horizontal" === s2 ? l2 : n2) + i2 - t2 * o2) / o2);
    return Math.max(0, Math.min(a2 - 1, t2 + c2 - 1));
  }, initInstanceProps: function(e2) {
  }, shouldResetStyleCacheOnItemSizeChange: true, validateProps: function(e2) {
    e2.itemSize;
  } });
  e.s(["c", 0, G, "K", 0, U, "g", 0, _], 268876);
}]);
