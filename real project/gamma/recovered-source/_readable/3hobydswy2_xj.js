;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "bfb3b467-ca21-162a-46be-afde31344d68");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 549022, 723989, 344510, 145806, 918437, 133896, 870248, 796345, 436657, 157048, 953551, 855633, 138220, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(969641), n = e.i(402818), i = e.i(613616), l = e.i(555145), o = e.i(892194), a = e.i(654656), s = e.i(524473), c = e.i(541075);
  e.i(795399);
  var d = e.i(583833);
  e.s(["f", () => d.dt], 723989);
  var d = d, u = e.i(358280), f = e.i(191788);
  e.i(734710);
  var x = e.i(78387), m = e.i(468738), p = e.i(158417), g = e.i(886273), h = e.i(418755), C = e.i(551880), k = e.i(428683), b = e.i(864860), y = e.i(887527);
  e.i(828525);
  var j = e.i(896620), v = e.i(408122), S = e.i(304521), _ = e.i(374713), w = e.i(959111), O = e.i(382167), A = e.i(620020), F = e.i(565720), E = e.i(429623);
  e.s(["f", () => E.R], 344510);
  var E = E, X = e.i(662072), R = e.i(549158), I = e.i(802818);
  let L = "theme", D = "local", P = (e2) => null !== e2 && "object" == typeof e2 && !Array.isArray(e2), T = (e2, t2) => {
    if (e2 === t2) return true;
    if (Array.isArray(e2) && Array.isArray(t2)) return e2.length === t2.length && e2.every((e3, r2) => T(e3, t2[r2]));
    if (P(e2) && P(t2)) {
      let r2 = Object.keys(e2), n2 = Object.keys(t2);
      return r2.length === n2.length && r2.every((r3) => r3 in t2 && T(e2[r3], t2[r3]));
    }
    return false;
  }, M = (e2) => {
    if (Array.isArray(e2)) {
      let t2 = new I.Array();
      return t2.push(e2.filter((e3) => void 0 !== e3).map((e3) => M(e3))), t2;
    }
    if (P(e2)) {
      let t2 = new I.Map();
      for (let [r2, n2] of Object.entries(e2)) void 0 !== n2 && t2.set(r2, M(n2));
      return t2;
    }
    return e2;
  }, z = (e2, t2, r2) => {
    var n2;
    if (void 0 === r2) {
      e2.has(t2) && e2.delete(t2);
      return;
    }
    e2.has(t2) && T((n2 = e2.get(t2)) instanceof I.Map || n2 instanceof I.Array ? n2.toJSON() : n2, r2) || e2.set(t2, M(r2));
  }, K = (e2, t2, r2) => {
    if (void 0 === r2) {
      e2.has(t2) && e2.delete(t2);
      return;
    }
    let n2 = e2.get(t2);
    n2 instanceof I.Map || (n2 = new I.Map(), e2.set(t2, n2));
    let i2 = n2;
    for (let [e3, t3] of Object.entries(r2)) z(i2, e3, t3);
    for (let e3 of Array.from(i2.keys())) e3 in r2 || i2.delete(e3);
  };
  e.s(["L", 0, D, "q", 0, "seed", "A", 0, L, "i", 0, z, "V", 0, K], 145806);
  var U = e.i(17911), H = e.i(367792), N = e.i(82050);
  let W = (0, f.createContext)({ ydoc: null, provider: null, synced: false }), B = "staging" === H.S.APPLICATION_ENVIRONMENT && H.S.API_HOST.endsWith("api-custom-backend.staging.gamma.app"), V = (e2) => ({ DOC_ID: e2, SHARE_TOKEN: H.S.SHARE_TOKEN, ...B ? { API_HOST: H.S.API_HOST } : {} }), q = { ydoc: null, provider: null };
  e.s(["C", 0, W, "x", 0, (e2 = true) => {
    let t2 = (0, h.g)(N.o), r2 = t2?.id ?? null, n2 = (0, R.z)(), [i2, l2] = (0, f.useState)(q), [o2, a2] = (0, f.useState)(false);
    return (0, f.useEffect)(() => {
      if (!e2 || !n2 || !r2) {
        l2(q), a2(false);
        return;
      }
      let t3 = new I.Doc(), i3 = new U.a({ name: r2, document: t3, forceSyncInterval: 15e3, token: V(r2).SHARE_TOKEN || "null", websocketProvider: new U.g({ url: H.S.MULTIPLAYER_WS_URL, parameters: V(r2) }), preserveConnection: false, onSynced() {
        a2(true);
      }, onDisconnect() {
        a2(false);
      } });
      return l2({ ydoc: t3, provider: i3 }), a2(false), () => {
        i3.destroy(), t3.destroy();
      };
    }, [e2, r2, n2]), (0, f.useMemo)(() => ({ ydoc: i2.ydoc, provider: i2.provider, synced: o2 }), [i2, o2]);
  }, "A", 0, () => (0, f.useContext)(W)], 918437);
  var $ = e.i(401789);
  let J = (e2, t2, r2) => {
    let n2 = e2.getMap(L), { config: i2, accentColor: l2, logoUrl: o2, headingFont: a2, headingFontWeight: s2, bodyFont: c2, bodyFontWeight: d2 } = t2, u2 = (0, $.f)({ config: i2, accentColor: l2, logoUrl: o2 });
    e2.transact(() => {
      K(n2, "config", u2), z(n2, "headingFont", a2), z(n2, "headingFontWeight", s2), z(n2, "bodyFont", c2), z(n2, "bodyFontWeight", d2);
    }, r2);
  };
  e.s(["f", 0, J], 133896);
  let G = () => {
    let { ydoc: e2, synced: t2 } = (0, f.useContext)(W);
    return { updateTheme: (0, f.useCallback)((r2) => {
      e2 && t2 && r2 && J(e2, r2, D);
    }, [e2, t2]), synced: t2, ydoc: e2 };
  };
  e.s(["f", 0, G], 870248);
  var Z = e.i(841711), Q = e.i(448906);
  let Y = "#000000", ee = (e2) => {
    if (!e2) return null;
    let t2 = (0, S.default)(e2);
    return t2.isValid() && 0 !== t2.getAlpha() ? t2 : null;
  }, et = ({ currentColor: e2, seedColor: n2 = null, setColor: o2, onCommit: s2 = o2, onSave: c2 }) => {
    let [d2, x2] = (0, f.useState)("HEX"), m2 = (() => {
      let e3 = (0, h.g)(C.UK), r2 = (0, R.z)(), { updateTheme: n3, synced: i2, ydoc: o3 } = G(), a2 = (0, A.f)(), s3 = (0, F.f)(e3.config), c3 = (0, E.R)(e3).length >= X.H, d3 = (0, h.Q)(), u2 = (0, f.useCallback)((e4) => {
        let t2 = (0, C.UK)(d3.getState()), r3 = (0, F.f)(t2.config);
        if ("key" in e4) {
          if (!r3) return;
          n3({ ...t2, config: { ...t2.config, canvasPalette: { ...t2.config.canvasPalette, colors: r3.filter((t3) => t3?.key !== e4.key) } } });
          return;
        }
        let i3 = (0, E.R)(t2), l2 = i3.findLastIndex((t3) => (0, Q.f)(t3).toLowerCase() === e4.hex.toLowerCase());
        -1 !== l2 && n3({ ...t2, config: { ...t2.config, secondaryColors: i3.filter((e5, t3) => t3 !== l2) } });
      }, [d3, n3]);
      return { save: (0, f.useCallback)((r3) => {
        let i3 = { type: "solid", color: r3 }, o4 = new Set(s3?.map((e4) => e4?.key)), c4 = (s3?.length ?? 0) + 1;
        for (; o4.has(`custom-${c4}`); ) c4 += 1;
        let d4 = `custom-${c4}`, f2 = s3 ? { ...e3.config, canvasPalette: { ...e3.config.canvasPalette, colors: [s3[0], ...s3.slice(1), { key: d4, name: r3.toUpperCase(), color: i3 }] } } : { ...e3.config, secondaryColors: [...(0, E.R)(e3), i3] };
        n3({ ...e3, config: f2 });
        let x3 = s3 ? { key: d4 } : { hex: r3 }, m3 = v.X._({ id: "_niVqt" }), p3 = v.X._({ id: "9uI_rE" }), g3 = a2({ title: (0, t.jsxs)(l.f, { children: [(0, t.jsx)(y.f, { noOfLines: 1, children: m3 }), (0, t.jsx)(O.f, { textDecoration: "underline", onClick: () => {
          u2(x3), a2.close(g3);
        }, children: p3 })] }), status: "info", duration: 3e3, position: "top" });
      }, [s3, e3, n3, a2, u2]), isFull: c3, canSave: r2 && !!o3 && i2 };
    })(), p2 = (0, f.useMemo)(() => ee(e2), [e2]), g2 = p2?.toHexString().toUpperCase() ?? null, I2 = ee(n2)?.toHexString().toUpperCase() ?? null, L2 = g2 ?? I2, D2 = L2 ?? Y, P2 = p2?.getAlpha() ?? 1, T2 = p2 ?? I2, M2 = (0, f.useCallback)((e3) => {
      let t2 = (0, S.default)(e3).setAlpha(P2);
      return T2 && S.default.equals(t2, T2) ? null : P2 < 1 ? t2.toRgbString() : e3;
    }, [P2, T2]), z2 = (0, f.useCallback)((e3) => {
      let t2 = M2(e3);
      null !== t2 && s2(t2);
    }, [s2, M2]), K2 = (0, f.useCallback)((e3) => {
      let t2 = M2(e3);
      null !== t2 && o2(t2);
    }, [o2, M2]), U2 = v.X._({ id: "S05wWG" });
    return (0, t.jsxs)(k.f, { onMouseDown: (e3) => e3.stopPropagation(), onKeyDown: (e3) => {
      "Escape" !== e3.key && e3.stopPropagation();
    }, w: "100%", minW: 0, sx: { contain: "inline-size" }, "data-testid": "color-picker-custom-section", children: [(0, t.jsxs)(l.f, { px: 2, mb: 2, fontSize: "sm", alignItems: "center", children: [(0, t.jsx)(y.f, { noOfLines: 1, minW: 0, title: U2, children: U2 }), (0, t.jsx)(b.f, {}), m2.canSave && g2 && (0, t.jsx)(j.f, { placement: "top", label: m2.isFull ? (0, t.jsx)(u.O, { id: "qCxbv8" }) : (0, t.jsx)(u.O, { id: "ej66XD" }), children: (0, t.jsx)(r.f, { variant: "link", fontSize: "sm", isDisabled: m2.isFull, onClick: () => {
      m2.save(g2), 1 === P2 && c2?.();
    }, "data-testid": "color-picker-save-to-theme", children: (0, t.jsx)(u.O, { id: "7nCYYR" }) }) })] }), (0, t.jsxs)(a.f, { px: 2, pb: 2, align: "stretch", children: [(0, t.jsx)(_.a, { color: D2, onChange: K2, onEyeDropperChange: K2, swatchColor: { type: "solid", color: D2 } }), (0, t.jsxs)(i.f, { w: "100%", wrap: "wrap", gap: 2, align: "center", children: [(0, t.jsx)(w.f, { mode: d2, setMode: x2 }), "HEX" === d2 && (0, t.jsx)(_.y, { color: L2 ?? "", updateColor: z2, placeholder: Y, revertOnInvalid: true, commitOnChange: false }), "HSL" === d2 && (0, t.jsx)(_.h, { color: D2, updateColor: z2, commitOnChange: false }), "RGB" === d2 && (0, t.jsx)(_.g, { color: D2, updateColor: z2, commitOnChange: false })] })] })] });
  };
  var er = e.i(932786), en = e.i(641099), ei = e.i(606004), el = e.i(227909);
  e.i(871968);
  var eo = e.i(747820);
  let ea = ({ color: e2, setColor: n2 = () => {
  }, isActive: i2 = false, name: l2, size: o2 = 7, tooltipIsDisabled: a2 = false }) => {
    let s2 = (0, eo.f)(e2) ? "white" : "black";
    return (0, t.jsx)(j.f, { label: l2 || e2.toUpperCase(), placement: "top", isDisabled: a2, children: (0, t.jsx)(r.f, { display: "inline-block", alignSelf: "center", boxSize: o2, borderRadius: "md", border: "1px solid", borderColor: "blackAlpha.300", color: s2, bgColor: e2 ?? "#FFFFFF", onClick: () => n2(e2), variant: "unstyled", minW: 0, fontSize: "xs", "data-testid": `color-swatch-${e2.toLowerCase()}`, transitionProperty: "border", transitionDuration: "normal", children: i2 && (0, t.jsx)(el.f, {}) }) });
  }, es = ({ label: e2, colors: n2, setColor: i2, currentColor: o2, isDefault: a2, handleAddColorButtonClick: s2, wrapColors: c2 = false }) => {
    let { isInOfflineMode: d2 } = (0, ei.f)(), f2 = o2?.toLowerCase() ?? null, x2 = n2.map(({ hex: e3, name: r2 }, n3) => (0, t.jsx)(ea, { name: r2, color: e3, setColor: i2, isActive: a2 ? null === o2 : f2 === e3.toLowerCase() }, n3));
    return (0, t.jsx)(er.f, { children: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(l.f, { px: "2", fontSize: "sm", w: "100%", justifyContent: "space-between", alignItems: "center", mb: "2", mt: +!!s2, children: [(0, t.jsx)(y.f, { children: e2 }), (0, t.jsx)(b.f, {}), s2 && (0, t.jsx)(r.f, { variant: "link", fontSize: "sm", onClick: s2, isDisabled: d2, children: (0, t.jsx)(u.O, { id: "ePK91l" }) })] }), c2 ? (0, t.jsx)(en.f, { gap: 1.5, columns: 8, justifyItems: "center", p: 2, pt: 0, children: x2 }) : (0, t.jsx)(en.f, { gap: 1.5, columns: 6, p: 2, pt: 0, children: x2 })] }) });
  }, ec = () => [{ key: "black", hex: "#000000", name: v.X._({ id: "THokF3" }) }, { key: "dark-gray", hex: "#4D4D4D", name: v.X._({ id: "uUMrFZ" }) }, { key: "gray", hex: "#808080", name: v.X._({ id: "qS5__Q" }) }, { key: "light-gray", hex: "#CCCCCC", name: v.X._({ id: "xa_b9m" }) }, { key: "white-smoke", hex: "#F2F2F2", name: v.X._({ id: "rGj3KB" }) }, { key: "white", hex: "#FFFFFF", name: v.X._({ id: "5Ex-AP" }) }, { key: "light-sun", hex: "#FCEC99", name: v.X._({ id: "nOXj3q" }) }, { key: "peach", hex: "#FFD1A7", name: v.X._({ id: "68-2yw" }) }, { key: "salmon", hex: "#FAA1A1", name: v.X._({ id: "TrGQaZ" }) }, { key: "lavender", hex: "#D8AFF8", name: v.X._({ id: "gc4DdH" }) }, { key: "baby-blue", hex: "#AFCBF8", name: v.X._({ id: "-bmpN5" }) }, { key: "pale-green", hex: "#AEE4BD", name: v.X._({ id: "hUOhvE" }) }, { key: "gold", hex: "#F9D933", name: v.X._({ id: "FYlHHU" }) }, { key: "orange", hex: "#FFA44F", name: v.X._({ id: "4OE5Sf" }) }, { key: "red", hex: "#F44444", name: v.X._({ id: "wRTiSD" }) }, { key: "purple", hex: "#B05EF1", name: v.X._({ id: "mF9LxA" }) }, { key: "blue", hex: "#5E98F1", name: v.X._({ id: "Zn5crm" }) }, { key: "green", hex: "#5CC97B", name: v.X._({ id: "VmkjGB" }) }, { key: "dark-goldenrod", hex: "#957D00", name: v.X._({ id: "vWWr-k" }) }, { key: "brown", hex: "#995515", name: v.X._({ id: "JLxwQS" }) }, { key: "maroon", hex: "#910D0D", name: v.X._({ id: "cg4yu3" }) }, { key: "dark-purple", hex: "#5E208E", name: v.X._({ id: "oqSDkM" }) }, { key: "midnight-blue", hex: "#204C8E", name: v.X._({ id: "QCyMdk" }) }, { key: "forest-green", hex: "#1F7135", name: v.X._({ id: "HVCLqF" }) }], ed = ({ setColor: e2, currentColor: r2, wrapColors: n2 }) => (0, t.jsx)(es, { label: v.X._({ id: "Zp2USm" }), colors: ec(), setColor: e2, currentColor: r2, wrapColors: n2 });
  var eu = E;
  e.s(["f", () => eu.S], 796345);
  var eu = E, ef = E;
  e.s(["f", () => ef.w], 436657);
  var ef = E, ex = e.i(80192), em = e.i(283591);
  e.i(195305);
  var ep = e.i(25747);
  let eg = () => {
    let { currentWorkspace: e2 } = (0, ep.G)(), t2 = (0, h.g)(C.UK), r2 = (0, h.g)(N.o), n2 = (0, em.j)();
    return (0, f.useMemo)(() => {
      if (!n2) return "disabled";
      let i2 = !t2.workspaceId, l2 = !i2 && t2.workspaceId === e2?.id, o2 = r2?.sourceTheme?.id, a2 = !!o2 && o2 === t2.id;
      return l2 ? "edit" : i2 || a2 ? "fork" : "disabled";
    }, [n2, t2.workspaceId, t2.id, e2?.id, r2?.sourceTheme?.id]);
  };
  e.s(["f", 0, eg], 157048), e.i(619444);
  var eh = e.i(691149);
  let eC = ({ setColor: e2, currentColor: n2, showAddColorButton: i2 = true, includeGradients: o2 = false, onSelectGradient: a2, currentThemeColor: s2, currentToken: c2, setToken: d2, tokenContext: f2, wrapColors: x2 = false, customSwatch: m2 }) => {
    let p2 = (0, h.g)(C.UK), k2 = eg(), { isInOfflineMode: j2 } = (0, ei.f)(), S2 = (0, F.f)(p2.config), _2 = p2.config.canvasPalette?.gradients, w2 = S2 ? (0, g.f)(p2) : null, O2 = S2 ? [] : (0, Z.E)(p2, !o2), A2 = S2 ? S2.map((e3, t2) => {
      let r2 = (0, Q.f)((0, eu.S)(e3));
      return { hex: "text" === f2 ? String(w2?.[`--palette-${t2 + 1}-readable`] ?? r2) : r2, name: e3?.name, token: `palette-${t2 + 1}` };
    }) : O2.filter((e3) => "solid" === e3.type).map((e3) => ({ hex: (0, Q.f)(e3), name: void 0, token: void 0 })), E2 = o2 ? S2 ? (Array.isArray(_2) ? _2 : []).flatMap((e3) => {
      let t2 = (0, ef.w)(e3);
      return t2 ? [{ gradient: t2, name: e3?.name }] : [];
    }) : O2.filter((e3) => "linear-gradient" === e3.type).map((e3) => ({ gradient: e3, name: void 0 })) : [], X2 = n2?.toLowerCase() ?? null, R2 = [...A2.map(({ hex: r2, name: n3, token: i3 }, l2) => (0, t.jsx)(ea, { color: r2, name: n3, setColor: () => i3 && d2 ? d2(i3) : e2(r2), isActive: i3 && d2 && c2 ? c2 === i3 : X2 === r2?.toLowerCase() }, l2)), ...E2.map(({ gradient: e3, name: r2 }, n3) => (0, t.jsx)(ek, { backgroundImage: (0, eh.f)(e3), label: r2, isActive: s2?.type === "linear-gradient" && JSON.stringify(s2) === JSON.stringify(e3), onClick: () => a2?.(e3) }, `gradient-${n3}`)), ...m2 ? [(0, t.jsx)(eb, { isActive: m2.isActive, onClick: m2.onSelect }, "custom")] : []], I2 = i2 && "disabled" !== k2 ? () => {
      (0, ex.w)({ theme: p2, themeEditAction: k2, source: "color_picker" });
    } : void 0;
    return (0, t.jsxs)(er.f, { children: [(0, t.jsxs)(l.f, { px: "2", fontSize: "sm", w: "100%", justifyContent: "space-between", alignItems: "center", mb: "2", mt: +!!I2, children: [(0, t.jsx)(y.f, { children: v.X._({ id: "J1XRO3" }) }), (0, t.jsx)(b.f, {}), I2 && (0, t.jsx)(r.f, { variant: "link", fontSize: "sm", onClick: I2, isDisabled: j2, children: (0, t.jsx)(u.O, { id: "ePK91l" }) })] }), x2 ? (0, t.jsx)(en.f, { gap: 1.5, columns: 8, justifyItems: "center", p: 2, pt: 0, children: R2 }) : (0, t.jsx)(en.f, { gap: 1.5, columns: 6, p: 2, pt: 0, children: R2 })] });
  }, ek = ({ backgroundImage: e2, label: n2, isActive: i2, onClick: l2, ...o2 }) => {
    let a2 = (0, t.jsx)(r.f, { display: "inline-block", alignSelf: "center", boxSize: 7, borderRadius: "md", border: "1px solid", borderColor: "blackAlpha.300", color: "white", backgroundImage: e2, onClick: l2, variant: "unstyled", minW: 0, fontSize: "xs", sx: { textShadow: "0 1px 2px rgba(0,0,0,0.5)" }, ...o2, children: i2 && (0, t.jsx)(el.f, {}) });
    return n2 ? (0, t.jsx)(j.f, { label: n2, placement: "top", children: a2 }) : a2;
  }, eb = ({ isActive: e2, onClick: r2 }) => (0, t.jsx)(ek, { backgroundImage: "conic-gradient(from 90deg, #f44444, #f9d933, #5cc97b, #5e98f1, #b05ef1, #f44444)", label: (0, t.jsx)(u.O, { id: "8Tg_JR" }), isActive: e2, onClick: r2, "aria-pressed": e2, "data-testid": "color-swatch-custom" });
  var eu = E;
  let ey = (0, f.createContext)(false), ej = () => {
    let e2 = (0, h.g)(C.VA), t2 = (0, f.useContext)(ey);
    return e2 && !t2;
  }, ev = (e2) => {
    let t2 = (0, F.f)(e2.config);
    if (!t2) return (0, Z.E)(e2, true).map((e3) => (0, Q.f)(e3).toLowerCase());
    let r2 = (0, g.f)(e2);
    return t2.flatMap((e3, t3) => {
      let n2 = (0, Q.f)((0, eu.S)(e3)), i2 = r2[`--palette-${t3 + 1}-readable`];
      return [n2, ...i2 ? [String(i2)] : []].map((e4) => e4.toLowerCase());
    });
  }, eS = (e2, t2) => {
    if (!e2) return false;
    let r2 = (0, S.default)(e2);
    if (!r2.isValid() || 0 === r2.getAlpha()) return false;
    if (1 > r2.getAlpha()) return true;
    let n2 = r2.toHexString().toLowerCase();
    return !t2.includes(n2) && !ec().some(({ hex: e3 }) => e3.toLowerCase() === n2);
  }, e_ = (e2) => {
    let t2 = (0, h.g)(C.UK), [r2, n2] = (0, f.useState)(() => eS(e2, ev(t2))), i2 = (0, f.useMemo)(() => ({ isActive: r2, onSelect: () => n2(true) }), [r2]);
    return { isCustomMode: r2, customSwatch: i2, exitCustomMode: (0, f.useCallback)(() => n2(false), []), resetCustomMode: (0, f.useCallback)(() => n2(eS(e2, ev(t2))), [e2, t2]) };
  };
  e.s(["I", 0, ey, "M", 0, e_, "s", 0, ej], 953551);
  let ew = { text: p.R8, fill: p.zP, line: p.Cw }, eO = (e2, t2, r2) => {
    let n2 = (0, g.f)(r2), i2 = (e3) => {
      let t3 = /^var\((--[\w-]+)(?:,\s*(.+))?\)$/.exec(e3.trim());
      if (!t3) return e3;
      let r3 = n2[t3[1]];
      return "string" == typeof r3 && r3 ? i2(r3) : t3[2] ? i2(t3[2]) : null;
    };
    return i2(ew[t2](e2));
  }, eA = ({ currentColor: e2, customMode: { isCustomMode: r2, customSwatch: i2, exitCustomMode: l2 }, setColor: o2, onCommit: s2 = o2, disableCustomColorPicker: c2 = false, wrapColors: d2, themeSectionProps: u2 }) => {
    let x2 = ej() && !c2, m2 = x2 && r2, p2 = (0, h.g)(C.UK), g2 = u2?.currentToken, k2 = u2?.tokenContext, b2 = (0, f.useMemo)(() => m2 && g2 && k2 ? eO(g2, k2, p2) : null, [m2, g2, k2, p2]), y2 = (e3) => {
      l2(), s2(e3);
    };
    return (0, t.jsxs)(a.f, { divider: (0, t.jsx)(n.f, {}), align: "stretch", children: [(0, t.jsx)(eC, { ...u2, setColor: y2, currentColor: m2 ? null : e2, currentToken: m2 ? null : g2, wrapColors: d2, customSwatch: x2 ? i2 : void 0 }), m2 ? (0, t.jsx)(et, { currentColor: e2, seedColor: b2, setColor: o2, onCommit: s2, onSave: l2 }) : (0, t.jsx)(ed, { setColor: y2, currentColor: g2 ? null : e2, wrapColors: d2 })] });
  };
  e.s(["u", 0, eA, "K", 0, eO], 855633);
  var eF = e.i(349904), eE = e.i(182895), eX = e.i(259658);
  let eR = ({ context: e2, currentColor: r2, setColor: n2 }) => {
    let i2 = (0, o.W)("#ffffff", "#131314"), a2 = (0, h.g)(C.UK), s2 = (0, g.f)(a2), c2 = "text" === e2 ? s2["--accent-color-readable"] : s2["--accent-color"], d2 = [{ token: "accent", label: (0, t.jsx)(u.O, { id: "Eax_et" }), color: String(c2 ?? "transparent") }, ..."text" === e2 ? [{ token: "muted", label: (0, t.jsx)(u.O, { id: "-IJm1Z" }), color: String(s2["--body-color-muted"] ?? "transparent") }] : "fill" === e2 ? [{ token: "heading", label: (0, t.jsx)(u.O, { id: "zgPjoD" }), color: String(s2["--heading-color"] ?? "transparent") }, { token: "surface", label: (0, t.jsx)(u.O, { id: "qiN9NB" }), color: String(s2["--surface-color"] ?? "transparent") }] : [{ token: "neutral-border", label: (0, t.jsx)(u.O, { id: "3Z11CY" }), color: String(s2["--neutral-border-color"] ?? "transparent") }]];
    return (0, t.jsx)(k.f, { width: "100%", children: (0, t.jsx)(eX.f, { title: v.X._({ id: "I8iXPi" }), type: "radio", value: r2 ?? "", onChange: (e3) => {
      "string" == typeof e3 && n2(e3);
    }, children: d2.map(({ token: e3, label: n3, color: o2 }) => {
      let a3 = (0, S.default)(o2), s3 = S.default.mix(i2, a3.clone().setAlpha(1), 100 * a3.getAlpha()).toHexString();
      return (0, t.jsx)(eE.f, { value: e3, width: "100%", icon: null, children: (0, t.jsxs)(l.f, { spacing: 3, children: [(0, t.jsx)(eF.V, { boxSize: 5, borderRadius: "md", border: "1px solid", borderColor: "blackAlpha.300", bgColor: o2, color: (0, eo.f)(s3) ? "white" : "black", fontSize: "xs", children: r2 === e3 && (0, t.jsx)(el.f, {}) }), (0, t.jsx)(y.f, { children: n3 })] }) }, e3);
    }) }) });
  };
  e.s(["f", 0, ({ currentColor: e2, customModeColor: p2 = e2, onColorChange: g2, unsetColor: h2 = () => g2(null), source: C2, showAddColorButton: k2 = true, includeGradients: b2, onSelectGradient: y2, currentThemeColor: j2, currentToken: v2 = null, setToken: S2, tokenContext: _2, resetLabel: w2, showNoFillOption: O2 = false, disableCustomColorPicker: A2 = false, onColorSelect: F2 }) => {
    let E2 = (0, o.W)("gray.50", "elevation.1"), X2 = (0, m.T)(), R2 = e_(p2), { exitCustomMode: I2 } = R2, L2 = ej() && !A2 && R2.isCustomMode ? null : v2, D2 = (0, f.useCallback)((e3) => {
      X2?.track(x.o.COLOR_PICKER_SET_COLOR, { color: e3, source: C2 }), g2(e3), F2?.();
    }, [g2, F2, X2, C2]), P2 = (0, f.useCallback)((e3) => {
      I2(), y2?.(e3);
    }, [I2, y2]), T2 = (0, f.useCallback)((e3) => {
      X2?.track(x.o.COLOR_PICKER_SET_COLOR, { color: e3, source: C2 }), I2(), S2?.(e3), F2?.();
    }, [X2, I2, S2, F2, C2]), M2 = (0, f.useCallback)(() => {
      X2?.track(x.o.COLOR_PICKER_RESET, { source: C2 }), I2(), h2(), F2?.();
    }, [I2, h2, F2, X2, C2]);
    return (0, m.U)((e3) => {
      e3.track(x.o.COLOR_PICKER_OPENED, { source: C2 });
    }, [C2]), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(a.f, { divider: (0, t.jsx)(n.f, {}), p: 0, align: "stretch", children: [O2 && (0, t.jsx)(l.f, { px: 2, children: (0, t.jsx)(r.f, { variant: e2 === d.dt ? "secondarySelected" : "secondary", size: "sm", leftIcon: (0, t.jsx)(c.f, { icon: s._j }), role: "menuitemradio", "aria-checked": e2 === d.dt, onClick: () => {
      I2(), D2(d.dt);
    }, children: (0, t.jsx)(u.O, { id: "gUVJL6" }) }) }), S2 && _2 && (0, t.jsx)(eR, { context: _2, currentColor: L2, setColor: T2 }), (0, t.jsx)(eA, { currentColor: e2, customMode: R2, setColor: g2, onCommit: D2, disableCustomColorPicker: A2, themeSectionProps: { showAddColorButton: k2, includeGradients: b2, onSelectGradient: y2 ? P2 : void 0, currentThemeColor: j2, currentToken: v2, setToken: S2 ? T2 : void 0, tokenContext: _2 } })] }), (0, t.jsx)(i.f, { px: 5, py: 3, bg: E2, alignItems: "center", justifyContent: "center", mx: -2, mb: -2, mt: 2, children: (0, t.jsx)(r.f, { onClick: M2, variant: "link", size: "sm", colorScheme: "gray", leftIcon: (0, t.jsx)(c.f, { icon: s.ir }), children: w2 ?? (0, t.jsx)(u.O, { id: "L-rMC9" }) }) })] });
  }], 549022);
  let eI = ["horizontalAlign", "verticalAlign", "cellStyle", "cellDecor", "marker", "innerLabel", "color", "isEmphasized", "icon", "backgroundOverlay", "fillStyle", "fillOpacity", "borderRadius", "border", "textColor", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"];
  e.s(["y", 0, ["none", "solid", "outline", "subtle"], "s", 0, (e2) => "solid" === e2 || "speechBubble" === e2, "$", 0, (e2) => {
    let t2 = { ...e2 };
    for (let e3 of eI) delete t2[e3];
    return t2;
  }, "_", 0, (e2) => {
    if (!e2) return {};
    let t2 = {};
    for (let r2 of eI) {
      let n2 = e2[r2];
      void 0 !== n2 && Object.assign(t2, { [r2]: n2 });
    }
    return t2;
  }], 138220);
}]);
