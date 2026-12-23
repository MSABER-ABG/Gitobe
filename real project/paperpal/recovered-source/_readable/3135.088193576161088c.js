"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[3135], { 14866: (e, t, n) => {
  n.r(t), n.d(t, { Content: () => M, List: () => k, Root: () => x, Tabs: () => g, TabsContent: () => y, TabsList: () => C, TabsTrigger: () => R, Trigger: () => A, createTabsScope: () => h });
  var r = n(315), a = n(53239), o = n(91968), i = n(75397), s = n(27446), l = n(67885), u = n(97771), c = n(72449), d = n(99773), f = n(22413);
  let p = "Tabs", [m, h] = (0, i.A)(p, [s.RG]), b = (0, s.RG)(), [E, v] = m(p), g = (0, a.forwardRef)((e2, t2) => {
    let { __scopeTabs: n2, value: o2, onValueChange: i2, defaultValue: s2, orientation: l2 = "horizontal", dir: p2, activationMode: m2 = "automatic", ...h2 } = e2, b2 = (0, c.jH)(p2), [v2, g2] = (0, d.i)({ prop: o2, onChange: i2, defaultProp: s2 });
    return (0, a.createElement)(E, { scope: n2, baseId: (0, f.B)(), value: v2, onValueChange: g2, orientation: l2, dir: b2, activationMode: m2 }, (0, a.createElement)(u.sG.div, (0, r.A)({ dir: b2, "data-orientation": l2 }, h2, { ref: t2 })));
  }), C = (0, a.forwardRef)((e2, t2) => {
    let { __scopeTabs: n2, loop: o2 = true, ...i2 } = e2, l2 = v("TabsList", n2), c2 = b(n2);
    return (0, a.createElement)(s.bL, (0, r.A)({ asChild: true }, c2, { orientation: l2.orientation, dir: l2.dir, loop: o2 }), (0, a.createElement)(u.sG.div, (0, r.A)({ role: "tablist", "aria-orientation": l2.orientation }, i2, { ref: t2 })));
  }), R = (0, a.forwardRef)((e2, t2) => {
    let { __scopeTabs: n2, value: i2, disabled: l2 = false, ...c2 } = e2, d2 = v("TabsTrigger", n2), f2 = b(n2), p2 = w(d2.baseId, i2), m2 = T(d2.baseId, i2), h2 = i2 === d2.value;
    return (0, a.createElement)(s.q7, (0, r.A)({ asChild: true }, f2, { focusable: !l2, active: h2 }), (0, a.createElement)(u.sG.button, (0, r.A)({ type: "button", role: "tab", "aria-selected": h2, "aria-controls": m2, "data-state": h2 ? "active" : "inactive", "data-disabled": l2 ? "" : void 0, disabled: l2, id: p2 }, c2, { ref: t2, onMouseDown: (0, o.m)(e2.onMouseDown, (e3) => {
      l2 || 0 !== e3.button || false !== e3.ctrlKey ? e3.preventDefault() : d2.onValueChange(i2);
    }), onKeyDown: (0, o.m)(e2.onKeyDown, (e3) => {
      [" ", "Enter"].includes(e3.key) && d2.onValueChange(i2);
    }), onFocus: (0, o.m)(e2.onFocus, () => {
      let e3 = "manual" !== d2.activationMode;
      h2 || l2 || !e3 || d2.onValueChange(i2);
    }) })));
  }), y = (0, a.forwardRef)((e2, t2) => {
    let { __scopeTabs: n2, value: o2, forceMount: i2, children: s2, ...c2 } = e2, d2 = v("TabsContent", n2), f2 = w(d2.baseId, o2), p2 = T(d2.baseId, o2), m2 = o2 === d2.value, h2 = (0, a.useRef)(m2);
    return (0, a.useEffect)(() => {
      let e3 = requestAnimationFrame(() => h2.current = false);
      return () => cancelAnimationFrame(e3);
    }, []), (0, a.createElement)(l.C, { present: i2 || m2 }, ({ present: n3 }) => (0, a.createElement)(u.sG.div, (0, r.A)({ "data-state": m2 ? "active" : "inactive", "data-orientation": d2.orientation, role: "tabpanel", "aria-labelledby": f2, hidden: !n3, id: p2, tabIndex: 0 }, c2, { ref: t2, style: { ...e2.style, animationDuration: h2.current ? "0s" : void 0 } }), n3 && s2));
  });
  function w(e2, t2) {
    return `${e2}-trigger-${t2}`;
  }
  function T(e2, t2) {
    return `${e2}-content-${t2}`;
  }
  let x = g, k = C, A = R, M = y;
}, 98414: (e, t, n) => {
  n.d(t, { N: () => b });
  var r = n(53239), a = n(33561);
  function o() {
    let e2 = (0, r.useRef)(false);
    return (0, a.E)(() => (e2.current = true, () => {
      e2.current = false;
    }), []), e2;
  }
  var i = n(75342), s = n(44438), l = n(59564);
  class u extends r.Component {
    getSnapshotBeforeUpdate(e2) {
      let t2 = this.props.childRef.current;
      if (t2 && e2.isPresent && !this.props.isPresent) {
        let e3 = this.props.sizeRef.current;
        e3.height = t2.offsetHeight || 0, e3.width = t2.offsetWidth || 0, e3.top = t2.offsetTop, e3.left = t2.offsetLeft;
      }
      return null;
    }
    componentDidUpdate() {
    }
    render() {
      return this.props.children;
    }
  }
  function c({ children: e2, isPresent: t2 }) {
    let n2 = (0, r.useId)(), a2 = (0, r.useRef)(null), o2 = (0, r.useRef)({ width: 0, height: 0, top: 0, left: 0 });
    return (0, r.useInsertionEffect)(() => {
      let { width: e3, height: r2, top: i2, left: s2 } = o2.current;
      if (t2 || !a2.current || !e3 || !r2) return;
      a2.current.dataset.motionPopId = n2;
      let l2 = document.createElement("style");
      return document.head.appendChild(l2), l2.sheet && l2.sheet.insertRule(`
          [data-motion-pop-id="${n2}"] {
            position: absolute !important;
            width: ${e3}px !important;
            height: ${r2}px !important;
            top: ${i2}px !important;
            left: ${s2}px !important;
          }
        `), () => {
        document.head.removeChild(l2);
      };
    }, [t2]), r.createElement(u, { isPresent: t2, childRef: a2, sizeRef: o2 }, r.cloneElement(e2, { ref: a2 }));
  }
  let d = ({ children: e2, initial: t2, isPresent: n2, onExitComplete: a2, custom: o2, presenceAffectsLayout: i2, mode: u2 }) => {
    let d2 = (0, l.M)(f), p2 = (0, r.useId)(), m2 = (0, r.useMemo)(() => ({ id: p2, initial: t2, isPresent: n2, custom: o2, onExitComplete: (e3) => {
      for (let t3 of (d2.set(e3, true), d2.values())) if (!t3) return;
      a2 && a2();
    }, register: (e3) => (d2.set(e3, false), () => d2.delete(e3)) }), i2 ? void 0 : [n2]);
    return (0, r.useMemo)(() => {
      d2.forEach((e3, t3) => d2.set(t3, false));
    }, [n2]), r.useEffect(() => {
      n2 || d2.size || !a2 || a2();
    }, [n2]), "popLayout" === u2 && (e2 = r.createElement(c, { isPresent: n2 }, e2)), r.createElement(s.t.Provider, { value: m2 }, e2);
  };
  function f() {
    return /* @__PURE__ */ new Map();
  }
  var p = n(41364), m = n(57923);
  let h = (e2) => e2.key || "", b = ({ children: e2, custom: t2, initial: n2 = true, onExitComplete: s2, exitBeforeEnter: l2, presenceAffectsLayout: u2 = true, mode: c2 = "sync" }) => {
    var f2;
    (0, m.V)(!l2, "Replace exitBeforeEnter with mode='wait'");
    let b2 = (0, r.useContext)(p.L).forceRender || (function() {
      let e3 = o(), [t3, n3] = (0, r.useState)(0), a2 = (0, r.useCallback)(() => {
        e3.current && n3(t3 + 1);
      }, [t3]);
      return [(0, r.useCallback)(() => i.Gt.postRender(a2), [a2]), t3];
    })()[0], E = o(), v = (function(e3) {
      let t3 = [];
      return r.Children.forEach(e3, (e4) => {
        (0, r.isValidElement)(e4) && t3.push(e4);
      }), t3;
    })(e2), g = v, C = (0, r.useRef)(/* @__PURE__ */ new Map()).current, R = (0, r.useRef)(g), y = (0, r.useRef)(/* @__PURE__ */ new Map()).current, w = (0, r.useRef)(true);
    if ((0, a.E)(() => {
      w.current = false, v.forEach((e3) => {
        let t3 = h(e3);
        y.set(t3, e3);
      }), R.current = g;
    }), f2 = () => {
      w.current = true, y.clear(), C.clear();
    }, (0, r.useEffect)(() => () => f2(), []), w.current) return r.createElement(r.Fragment, null, g.map((e3) => r.createElement(d, { key: h(e3), isPresent: true, initial: !!n2 && void 0, presenceAffectsLayout: u2, mode: c2 }, e3)));
    g = [...g];
    let T = R.current.map(h), x = v.map(h), k = T.length;
    for (let e3 = 0; e3 < k; e3++) {
      let t3 = T[e3];
      -1 !== x.indexOf(t3) || C.has(t3) || C.set(t3, void 0);
    }
    return "wait" === c2 && C.size && (g = []), C.forEach((e3, n3) => {
      if (-1 !== x.indexOf(n3)) return;
      let a2 = y.get(n3);
      if (!a2) return;
      let o2 = T.indexOf(n3), i2 = e3;
      i2 || (i2 = r.createElement(d, { key: h(a2), isPresent: false, onExitComplete: () => {
        y.delete(n3), C.delete(n3);
        let e4 = R.current.findIndex((e5) => e5.key === n3);
        if (R.current.splice(e4, 1), !C.size) {
          if (R.current = v, false === E.current) return;
          b2(), s2 && s2();
        }
      }, custom: t2, presenceAffectsLayout: u2, mode: c2 }, a2), C.set(n3, i2)), g.splice(o2, 0, i2);
    }), g = g.map((e3) => {
      let t3 = e3.key;
      return C.has(t3) ? e3 : r.createElement(d, { key: h(e3), isPresent: true, presenceAffectsLayout: u2, mode: c2 }, e3);
    }), r.createElement(r.Fragment, null, C.size ? g : g.map((e3) => (0, r.cloneElement)(e3)));
  };
} }]);
