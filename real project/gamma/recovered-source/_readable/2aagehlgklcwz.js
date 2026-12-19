;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "36fcb2b8-2bda-cc3f-8b18-de76939e32f2");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 363278, (e) => {
  "use strict";
  let a = (0, e.i(275561).f)({ displayName: "ChevronDownIcon", d: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" });
  e.s(["f", 0, a]);
}, 112010, (e) => {
  "use strict";
  var a = e.i(391398), n = e.i(470645), t = e.i(455902), s = e.i(775493), i = e.i(24790);
  let o = (0, e.i(216912).f)((e2, o2) => {
    let { onClick: l, className: r, ...d } = e2, { onClose: m } = (0, s.G)(), c = (0, n.f)("chakra-modal__close-btn", r), _ = (0, s.e)();
    return (0, a.jsx)(i.f, { ref: o2, __css: _.closeButton, className: c, onClick: (0, t.c)(l, (e3) => {
      e3.stopPropagation(), m();
    }), ...d });
  });
  o.displayName = "ModalCloseButton", e.s(["f", 0, o]);
}, 588183, 510126, 908312, (e) => {
  "use strict";
  var a = e.i(391398), n = e.i(616726), t = e.i(470645), s = e.i(775493), i = e.i(413868), o = e.i(198311), l = e.i(191788), r = e.i(498817), d = e.i(613648);
  let m = { initial: "initial", animate: "enter", exit: "exit", variants: { initial: ({ offsetX: e2, offsetY: a2, transition: n2, transitionEnd: t2, delay: s2 }) => ({ opacity: 0, x: e2, y: a2, transition: n2?.exit ?? d.P.exit(d.t.exit, s2), transitionEnd: t2?.exit }), enter: ({ transition: e2, transitionEnd: a2, delay: n2 }) => ({ opacity: 1, x: 0, y: 0, transition: e2?.enter ?? d.P.enter(d.t.enter, n2), transitionEnd: a2?.enter }), exit: ({ offsetY: e2, offsetX: a2, transition: n2, transitionEnd: t2, reverse: s2, delay: i2 }) => {
    let o2 = { x: a2, y: e2 };
    return { opacity: 0, transition: n2?.exit ?? d.P.exit(d.t.exit, i2), ...s2 ? { ...o2, transitionEnd: t2?.exit } : { transitionEnd: { ...o2, ...t2?.exit } } };
  } } }, c = (0, l.forwardRef)(function(e2, n2) {
    let { unmountOnExit: s2, in: i2, reverse: l2 = true, className: d2, offsetX: c2 = 0, offsetY: _2 = 8, transition: h2, transitionEnd: u2, delay: p2, animatePresenceProps: w2, ...g2 } = e2, y2 = !s2 || i2 && s2, f = i2 || s2 ? "enter" : "exit", k = { offsetX: c2, offsetY: _2, reverse: l2, transition: h2, transitionEnd: u2, delay: p2 };
    return (0, a.jsx)(r.f, { ...w2, custom: k, children: y2 && (0, a.jsx)(o.f.div, { ref: n2, className: (0, t.f)("chakra-offset-slide", d2), custom: k, ...m, animate: f, ...g2 }) });
  });
  c.displayName = "SlideFade", e.s(["H", 0, c, "c", 0, m], 510126);
  let _ = { initial: "exit", animate: "enter", exit: "exit", variants: { exit: ({ reverse: e2, initialScale: a2, transition: n2, transitionEnd: t2, delay: s2 }) => ({ opacity: 0, ...e2 ? { scale: a2, transitionEnd: t2?.exit } : { transitionEnd: { scale: a2, ...t2?.exit } }, transition: n2?.exit ?? d.P.exit(d.t.exit, s2) }), enter: ({ transitionEnd: e2, transition: a2, delay: n2 }) => ({ opacity: 1, scale: 1, transition: a2?.enter ?? d.P.enter(d.t.enter, n2), transitionEnd: e2?.enter }) } }, h = (0, l.forwardRef)(function(e2, n2) {
    let { unmountOnExit: s2, in: i2, reverse: l2 = true, initialScale: d2 = 0.95, className: m2, transition: c2, transitionEnd: h2, delay: u2, animatePresenceProps: p2, ...w2 } = e2, g2 = !s2 || i2 && s2, y2 = i2 || s2 ? "enter" : "exit", f = { initialScale: d2, reverse: l2, transition: c2, transitionEnd: h2, delay: u2 };
    return (0, a.jsx)(r.f, { ...p2, custom: f, children: g2 && (0, a.jsx)(o.f.div, { ref: n2, className: (0, t.f)("chakra-offset-slide", m2), ..._, animate: y2, custom: f, ...w2 }) });
  });
  h.displayName = "ScaleFade", e.s(["h", 0, h, "F", 0, _], 908312);
  var u = e.i(358003);
  let p = { slideInBottom: { ...m, custom: { offsetY: 16, reverse: true } }, slideInRight: { ...m, custom: { offsetX: 16, reverse: true } }, slideInTop: { ...m, custom: { offsetY: -16, reverse: true } }, slideInLeft: { ...m, custom: { offsetX: -16, reverse: true } }, scale: { ..._, custom: { initialScale: 0.95, reverse: true } }, none: {} }, w = (0, u.f)(o.f.section), g = (0, l.forwardRef)((e2, n2) => {
    let { preset: t2, motionProps: s2 = p[t2 || "none"], ...i2 } = e2;
    return (0, a.jsx)(w, { ref: n2, ...s2, ...i2 });
  });
  g.displayName = "ModalTransition";
  let y = (0, e.i(216912).f)((e2, o2) => {
    let { className: l2, children: r2, containerProps: d2, motionProps: m2, ...c2 } = e2, { getDialogProps: _2, getDialogContainerProps: h2 } = (0, s.G)(), p2 = _2(c2, o2), w2 = h2(d2), y2 = (0, t.f)("chakra-modal__content", l2), f = (0, s.e)(), k = (0, n.h)({ display: "flex", flexDirection: "column", position: "relative", width: "100%", outline: 0, ...f.dialog }), b = (0, n.h)({ display: "flex", width: "100vw", height: "$100vh", position: "fixed", left: 0, top: 0, ...f.dialogContainer }), { motionPreset: N } = (0, s.G)();
    return (0, a.jsx)(i.f, { children: (0, a.jsx)(u.f.div, { ...w2, className: "chakra-modal__content-container", tabIndex: -1, __css: b, children: (0, a.jsx)(g, { preset: N, motionProps: m2, className: y2, ...p2, __css: k, children: r2 }) }) });
  });
  y.displayName = "ModalContent", e.s(["f", 0, y], 588183);
}, 957714, (e) => {
  "use strict";
  var a = e.i(391398), n = e.i(66657), t = e.i(111672), s = e.i(975248), i = e.i(988082), o = e.i(191788), l = e.i(470645), r = e.i(216912), d = e.i(358003);
  let m = (0, r.f)(function(e2, n2) {
    let { children: t2, placeholder: s2, className: i2, ...o2 } = e2;
    return (0, a.jsxs)(d.f.select, { ...o2, ref: n2, className: (0, l.f)("chakra-select", i2), children: [s2 && (0, a.jsx)("option", { value: "", children: s2 }), t2] });
  });
  m.displayName = "SelectField";
  var c = e.i(778268), _ = e.i(244180);
  let h = (0, r.f)((e2, o2) => {
    let l2 = (0, _.T)("Select", e2), { rootProps: r2, placeholder: h2, icon: u2, color: p2, height: g, h: y, minH: f, minHeight: k, iconColor: b, iconSize: N, ...v } = (0, n.f)(e2), [x, A] = (0, s.f)(v, t.o), L = (0, c.R)(A), E = { paddingEnd: "2rem", ...l2.field, _focus: { zIndex: "unset", ...l2.field?._focus } };
    return (0, a.jsxs)(d.f.div, { className: "chakra-select__wrapper", __css: { width: "100%", height: "fit-content", position: "relative", color: p2 }, ...x, ...r2, children: [(0, a.jsx)(m, { ref: o2, height: y ?? g, minH: f ?? k, placeholder: h2, ...L, __css: E, children: e2.children }), (0, a.jsx)(w, { "data-disabled": (0, i.b)(L.disabled), ...(b || p2) && { color: b || p2 }, __css: l2.icon, ...N && { fontSize: N }, children: u2 })] });
  });
  h.displayName = "Select";
  let u = (e2) => (0, a.jsx)("svg", { viewBox: "0 0 24 24", ...e2, children: (0, a.jsx)("path", { fill: "currentColor", d: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" }) }), p = (0, d.f)("div", { baseStyle: { position: "absolute", display: "inline-flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", top: "50%", transform: "translateY(-50%)" } }), w = (e2) => {
    let { children: n2 = (0, a.jsx)(u, {}), ...t2 } = e2, s2 = (0, o.cloneElement)(n2, { role: "presentation", className: "chakra-select__icon", focusable: false, "aria-hidden": true, style: { width: "1em", height: "1em", color: "currentColor" } });
    return (0, a.jsx)(p, { ...t2, className: "chakra-select__icon-wrapper", children: (0, o.isValidElement)(n2) ? s2 : null });
  };
  w.displayName = "SelectIcon", e.s(["f", 0, h], 957714);
}, 861481, (e, a, n) => {
  a.exports = { search: "Buscar", search_no_results_1: "Vaya!", search_no_results_2: "Ese emoji no se pudo encontrar", pick: "Elige un emoji\u2026", add_custom: "A\xF1adir emoji personalizado", categories: { activity: "Actividades", custom: "Personalizados", flags: "Banderas", foods: "Comida y Bebida", frequent: "Usados con frecuencia", nature: "Animales y Naturaleza", objects: "Objetos", people: "Emoticonos y Personas", places: "Viajes y Destinos", search: "Resultados de la b\xFAsqueda", symbols: "S\xEDmbolos" }, skins: { choose: "Elige el tono de piel predeterminado", 1: "Sin tono", 2: "Claro", 3: "Medio-Claro", 4: "Medio", 5: "Medio-Oscuro", 6: "Oscuro" } };
}, 454393, (e, a, n) => {
  a.exports = { search: "Rechercher", search_no_results_1: "Oh non!", search_no_results_2: "Cet emoji ne peut \xEAtre trouv\xE9", pick: "Choisissez un emoji\u2026", add_custom: "Ajouter un emoji personnalis\xE9", categories: { activity: "Activit\xE9s", custom: "Personnalis\xE9", flags: "Drapeaux", foods: "Nourriture & Boissons", frequent: "Fr\xE9quemment utilis\xE9", nature: "Animaux & Nature", objects: "Objets", people: "Smileys & Personnes", places: "Voyages & Lieux", search: "R\xE9sultats de recherche", symbols: "Symboles" }, skins: { choose: "Choisissez une couleur de peau", 1: "D\xE9faut", 2: "Clair", 3: "Moyen-clair", 4: "Moyen", 5: "Moyen-fonc\xE9", 6: "Fonc\xE9" } };
}, 518360, (e, a, n) => {
  a.exports = { search: "\u691C\u7D22", search_no_results_1: "\u6B8B\u5FF5\uFF01", search_no_results_2: "\u305D\u306E\u7D75\u6587\u5B57\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F", pick: "\u7D75\u6587\u5B57\u3092\u9078\u629E...", add_custom: "\u7D75\u6587\u5B57\u3092\u8FFD\u52A0\u3059\u308B", categories: { activity: "\u30A2\u30AF\u30C6\u30A3\u30D3\u30C6\u30A3", custom: "\u30AB\u30B9\u30BF\u30E0", flags: "\u65D7", foods: "\u30D5\u30FC\u30C9\uFF06\u30C9\u30EA\u30F3\u30AF", frequent: "\u3088\u304F\u4F7F\u3046\u7D75\u6587\u5B57", nature: "\u52D5\u7269\uFF06\u81EA\u7136", objects: "\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8", people: "\u30B9\u30DE\u30A4\u30EA\u30FC\uFF06\u4EBA", places: "\u30C8\u30E9\u30D9\u30EB\uFF06\u5834\u6240", search: "\u691C\u7D22\u7D50\u679C", symbols: "\u8A18\u53F7" }, skins: { choose: "\u30C7\u30D5\u30A9\u30EB\u30C8\u306E\u808C\u306E\u8272\u3092\u9078\u629E\u3059\u308B", 1: "\u6A19\u6E96", 2: "\u660E\u308B\u3044\u808C\u8272", 3: "\u3084\u3084\u660E\u308B\u3044\u808C\u8272", 4: "\u808C\u8272", 5: "\u3084\u3084\u6FC3\u3044\u808C\u8272", 6: "\u6FC3\u3044\u808C\u8272" } };
}, 825783, (e, a, n) => {
  a.exports = { search: "\uAC80\uC0C9", search_no_results_1: "\uC5B4\uBA38\uB098!", search_no_results_2: "\uACB0\uACFC\uB97C \uCC3E\uC744 \uC218 \uC5C6\uC5B4\uC694", pick: "\uC774\uBAA8\uC9C0 \uC120\uD0DD\uD558\uAE30", add_custom: "\uC774\uBAA8\uC9C0 \uCD94\uAC00\uD558\uAE30", categories: { activity: "\uD65C\uB3D9", custom: "\uCEE4\uC2A4\uD140", flags: "\uAE43\uBC1C", foods: "\uC74C\uC2DD \uBC0F \uC74C\uB8CC", frequent: "\uC790\uC8FC \uC0AC\uC6A9\uD558\uB294 \uD56D\uBAA9", nature: "\uB3D9\uBB3C \uBC0F \uC790\uC5F0", objects: "\uC0AC\uBB3C", people: "\uC2A4\uB9C8\uC77C\uB9AC \uBC0F \uC0AC\uB78C", places: "\uC5EC\uD589 \uBC0F \uC7A5\uC18C", search: "\uAC80\uC0C9 \uACB0\uACFC", symbols: "\uAE30\uD638" }, skins: { choose: "\uAE30\uC900 \uD53C\uBD80\uC0C9 \uC120\uD0DD\uD558\uAE30", 1: "\uD45C\uC900", 2: "\uBC1D\uC740 \uD53C\uBD80\uC0C9", 3: "\uC57D\uAC04 \uBC1D\uC740 \uD53C\uBD80\uC0C9", 4: "\uC911\uAC04 \uD53C\uBD80\uC0C9", 5: "\uC57D\uAC04 \uC5B4\uB450\uC6B4 \uD53C\uBD80\uC0C9", 6: "\uC5B4\uB450\uC6B4 \uD53C\uBD80\uC0C9" } };
}, 75119, (e, a, n) => {
  a.exports = { search: "Procurar", search_no_results_1: "Oh n\xE3o!", search_no_results_2: "Esse emoji n\xE3o foi encontrado", pick: "Escolha um emoji...", add_custom: "Adicione um emoji customizado", categories: { activity: "Atividade", custom: "Customizado", flags: "Bandeiras", foods: "Comidas & Bebidas", frequent: "Usados recentemente", nature: "Animais & Natureza", objects: "Objetos", people: "Carinhas & Pessoas", places: "Viagens & Lugares", search: "Resultados encontrados", symbols: "S\xEDmbolos" }, skins: { choose: "Escolha a cor de pele padr\xE3o", 1: "Padr\xE3o", 2: "Clara", 3: "Morena-Clara", 4: "Morena", 5: "Morena-Escura", 6: "Escura" } };
}, 821199, (e, a, n) => {
  a.exports = { search: "\u641C\u7D22", search_no_results_1: "\u54E6\u4E0D\uFF01", search_no_results_2: "\u6CA1\u6709\u627E\u5230\u76F8\u5173\u8868\u60C5", pick: "\u9009\u62E9\u4E00\u4E2A\u8868\u60C5\u2026", add_custom: "\u6DFB\u52A0\u81EA\u5B9A\u4E49\u8868\u60C5", categories: { activity: "\u6D3B\u52A8", custom: "\u81EA\u5B9A\u4E49", flags: "\u65D7\u5E1C", foods: "\u98DF\u7269\u4E0E\u996E\u54C1", frequent: "\u6700\u8FD1\u4F7F\u7528", nature: "\u52A8\u7269\u4E0E\u81EA\u7136", objects: "\u7269\u54C1", people: "\u8868\u60C5\u4E0E\u89D2\u8272", places: "\u65C5\u884C\u4E0E\u666F\u70B9", search: "\u641C\u7D22\u7ED3\u679C", symbols: "\u7B26\u53F7" }, skins: { choose: "\u9009\u62E9\u9ED8\u8BA4\u80A4\u8272", 1: "\u9ED8\u8BA4", 2: "\u767D\u8272", 3: "\u504F\u767D", 4: "\u4E2D\u7B49", 5: "\u504F\u9ED1", 6: "\u9ED1\u8272" } };
}, 457947, (e) => {
  "use strict";
  var a = e.i(677866), n = e.i(367631), t = e.i(191788);
  e.s(["f", 0, function() {
    a.E.current || (0, n.f)();
    let [e2] = (0, t.useState)(a.d.current);
    return e2;
  }]);
}, 280963, (e, a, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true });
  var t = { default: function() {
    return p;
  }, defaultHead: function() {
    return c;
  } };
  for (var s in t) Object.defineProperty(n, s, { enumerable: true, get: t[s] });
  let i = e.r(731640), o = e.r(871650), l = e.r(391398), r = o._(e.r(191788)), d = i._(e.r(394941)), m = e.r(713584);
  function c() {
    return [(0, l.jsx)("meta", { charSet: "utf-8" }, "charset"), (0, l.jsx)("meta", { name: "viewport", content: "width=device-width" }, "viewport")];
  }
  function _(e2, a2) {
    return "string" == typeof a2 || "number" == typeof a2 ? e2 : a2.type === r.default.Fragment ? e2.concat(r.default.Children.toArray(a2.props.children).reduce((e3, a3) => "string" == typeof a3 || "number" == typeof a3 ? e3 : e3.concat(a3), [])) : e2.concat(a2);
  }
  let h = ["name", "httpEquiv", "charSet", "itemProp"];
  function u(e2) {
    let a2, n2, t2, s2;
    return e2.reduce(_, []).reverse().concat(c().reverse()).filter((a2 = /* @__PURE__ */ new Set(), n2 = /* @__PURE__ */ new Set(), t2 = /* @__PURE__ */ new Set(), s2 = {}, (e3) => {
      let i2 = true, o2 = false;
      if (e3.key && "number" != typeof e3.key && e3.key.indexOf("$") > 0) {
        o2 = true;
        let n3 = e3.key.slice(e3.key.indexOf("$") + 1);
        a2.has(n3) ? i2 = false : a2.add(n3);
      }
      switch (e3.type) {
        case "title":
        case "base":
          n2.has(e3.type) ? i2 = false : n2.add(e3.type);
          break;
        case "meta":
          for (let a3 = 0, n3 = h.length; a3 < n3; a3++) {
            let n4 = h[a3];
            if (e3.props.hasOwnProperty(n4)) if ("charSet" === n4) t2.has(n4) ? i2 = false : t2.add(n4);
            else {
              let a4 = e3.props[n4], t3 = s2[n4] || /* @__PURE__ */ new Set();
              ("name" !== n4 || !o2) && t3.has(a4) ? i2 = false : (t3.add(a4), s2[n4] = t3);
            }
          }
      }
      return i2;
    })).reverse().map((e3, a3) => {
      let n3 = e3.key || a3;
      return r.default.cloneElement(e3, { key: n3 });
    });
  }
  let p = function({ children: e2 }) {
    let a2 = (0, r.useContext)(m.HeadManagerContext);
    return (0, l.jsx)(d.default, { reduceComponentsToState: u, headManager: a2, children: e2 });
  };
  ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", { value: true }), Object.assign(n.default, n), a.exports = n.default);
}, 394941, (e, a, n) => {
  "use strict";
  Object.defineProperty(n, "__esModule", { value: true }), Object.defineProperty(n, "default", { enumerable: true, get: function() {
    return l;
  } });
  let t = e.r(191788), s = "u" < typeof window, i = s ? () => {
  } : t.useLayoutEffect, o = s ? () => {
  } : t.useEffect;
  function l(e2) {
    let { headManager: a2, reduceComponentsToState: n2 } = e2;
    function l2() {
      if (a2 && a2.mountedInstances) {
        let e3 = t.Children.toArray(Array.from(a2.mountedInstances).filter(Boolean));
        a2.updateHead(n2(e3));
      }
    }
    return s && (a2?.mountedInstances?.add(e2.children), l2()), i(() => (a2?.mountedInstances?.add(e2.children), () => {
      a2?.mountedInstances?.delete(e2.children);
    })), i(() => (a2 && (a2._pendingUpdate = l2), () => {
      a2 && (a2._pendingUpdate = l2);
    })), o(() => (a2 && a2._pendingUpdate && (a2._pendingUpdate(), a2._pendingUpdate = null), () => {
      a2 && a2._pendingUpdate && (a2._pendingUpdate(), a2._pendingUpdate = null);
    })), null;
  }
}, 132421, (e) => {
  "use strict";
  e.s(["_", 0, "https://static.gamma.app/images/gamma-logo-deepocean-logomark-687b07e8.png", "T", 0, "https://static.gamma.app/images/gamma-logo-deepocean-entri-5a938ad5.png", "I", 0, "https://gamma.app/privacy", "U", 0, "https://gamma.app/terms"]);
}, 791060, 182463, 777590, 57606, (e) => {
  "use strict";
  let a, n, t, s, i;
  var o = e.i(391398), l = e.i(147349), r = e.i(887527), d = e.i(191788);
  e.s(["f", 0, ({ emojiId: e2, fontSize: a2 = "1em" }) => (0, o.jsx)(d.Suspense, { fallback: (0, o.jsx)(l.f, { size: "sm" }), children: (0, o.jsx)(r.f, { as: "span", sx: { ".emoji-mart-emoji": { fontSize: "1em", span: { cursor: "inherit", fontSize: "1em !important" }, ":hover::before": { backgroundColor: "transparent" } } }, fontSize: a2, children: (0, o.jsx)("em-emoji", { id: e2, native: true, size: "0" }) }) })], 182463);
  var m = e.i(428683), c = e.i(892194), _ = e.i(861481), h = e.i(454393), u = e.i(518360), p = e.i(825783), w = e.i(75119), g = e.i(821199), y = e.i(408122);
  let f = { "pt-br": w.default, ja: u.default, "zh-cn": g.default, es: _.default, fr: h.default, ko: p.default };
  var k = e.i(89699);
  let b = e.A(197461);
  b.then((e2) => {
    a = e2.Picker;
  });
  let N = (e2) => {
    let n2 = (0, d.useRef)(null), t2 = (0, d.useRef)(null), s2 = e2.dataTargetName ? { "data-target-name": e2.dataTargetName } : {};
    return t2.current && t2.current.update(e2), (0, d.useEffect)(() => (b.then(() => {
      t2.current = new a({ ...e2, ref: n2 }), e2.onCreate?.(t2.current);
    }), () => {
      t2.current = null;
    }), []), (0, o.jsx)(m.f, { ref: n2, ...s2 });
  }, v = ["+1", "-1", "heart_eyes", "thinking_face", "question", "open_mouth", "white_check_mark", "x", "tada"];
  e.s(["f", 0, ({ handlePick: e2, shouldFocusSearch: n2 = true, perLine: t2 = 12, dataTargetName: s2, ...i2 }) => {
    let { colorMode: l2 } = (0, c.w)();
    (0, d.useEffect)(() => {
      if (!k.m.getItem("emoji-mart.frequently")) {
        let e3 = Object.fromEntries(v.map((e4, a2) => [e4, v.length - a2]));
        k.m.setItem("emoji-mart.frequently", JSON.stringify(e3));
      }
    }, []);
    let r2 = (0, d.useMemo)(() => f[y.X.locale] || void 0, []);
    return a ? (0, o.jsx)(N, { perLine: t2, set: "native", theme: "dark" === l2 ? "dark" : "light", previewPosition: "none", skinTonePosition: "none", autoFocus: n2, onEmojiSelect: (a2) => {
      e2(a2);
    }, maxFrequentRows: 2, dataTargetName: s2, i18n: r2, ...i2 }) : (console.warn("[EmojiPicker] Emoji picker hasn't loaded yet"), null);
  }], 777590);
  let x = { "\u2B50\uFE0F": "star", "\u2615\uFE0F": "coffee", "\u2764": "heart", "\u263A": "relaxed", "\u2744": "snowflake", "\u2694": "crossed_swords", "\u{1F3CB}\u200D\u2642\uFE0F": "man-lifting-weights", "\u2764\u200D\u{1FA79}": "mending_heart", "\u2764\uFE0F\uFE0F": "heart", "\u{1F5E8}": "left_speech_bubble", "\u{1F3CC}": "golfer", "\uFE0F\u{1F004}\uFE0F": "mahjong", "\u26A1\uFE0F": "lightning", "1\u20E3": "one", "2\u20E3": "two", "3\u20E3": "three", "4\u20E3": "four", "5\u20E3": "five", "6\u20E3": "six", "7\u20E3": "seven", "8\u20E3": "eight", "9\u20E3": "nine", "0\u20E3": "zero", "\u25FD\uFE0F": "white_medium_small_square", "\u2614\uFE0F": "umbrella_with_rain_drops", "\u26C4\uFE0F": "snowman_without_snow", "\u26BD\uFE0F": "soccer", "\u26F5\uFE0F": "boat", "\u26F2\uFE0F": "fountain", "\u26FA\uFE0F": "tent", "\u231A\uFE0F": "watch", "\u231B\uFE0F": "hourglass", "\u2692": "hammer_and_pick", "\u2648\uFE0E": "aries", "\u2648\uFE0F": "aries", "\u2649\uFE0F": "taurus", "\u2649\uFE0E": "taurus", "\u264A\uFE0F": "gemini", "\u264A\uFE0E": "gemini", "\u264B\uFE0F": "cancer", "\u264B\uFE0E": "cancer", "\u264C\uFE0F": "leo", "\u264C\uFE0E": "leo", "\u264D\uFE0F": "virgo", "\u264D\uFE0E": "virgo", "\u264E\uFE0F": "libra", "\u264E\uFE0E": "libra", "\u264F\uFE0F": "scorpius", "\u264F\uFE0E": "scorpius", "\u2650\uFE0F": "sagittarius", "\u2650\uFE0E": "sagittarius", "\u2651\uFE0F": "capricorn", "\u2651\uFE0E": "capricorn", "\u2652\uFE0F": "aquarius", "\u2652\uFE0E": "aquarius", "\u2653\uFE0F": "pisces", "\u2653\uFE0E": "pisces", "\u2B55\uFE0F": "o", "\u2757\uFE0F": "exclamation", "\u267F\uFE0F": "wheelchair", "\u26AA\uFE0F": "white_circle", "\u25FE\uFE0F": "black_medium_small_square", "\u2B1B\uFE0F": "black_large_square", "\u2B1C\uFE0F": "white_large_square", "\u{1F441}\u200D\u{1F5E8}": "eye-in-speech-bubble", "\u{1F004}\uFE0F": "mahjong", "\u{1F9D1}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FB}": "people_holding_hands", "\u{1F9D1}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FC}": "people_holding_hands", "\u{1F9D1}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FD}": "people_holding_hands", "\u{1F9D1}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FE}": "people_holding_hands", "\u{1F9D1}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}": "people_holding_hands", "\u{1F9D1}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FB}": "people_holding_hands", "\u{1F9D1}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FC}": "people_holding_hands", "\u{1F9D1}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FD}": "people_holding_hands", "\u{1F9D1}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FE}": "people_holding_hands", "\u{1F9D1}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}": "people_holding_hands", "\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FB}": "people_holding_hands", "\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FC}": "people_holding_hands", "\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FD}": "people_holding_hands", "\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FE}": "people_holding_hands", "\u{1F9D1}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}": "people_holding_hands", "\u{1F9D1}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FB}": "people_holding_hands", "\u{1F9D1}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FC}": "people_holding_hands", "\u{1F9D1}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FD}": "people_holding_hands", "\u{1F9D1}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FE}": "people_holding_hands", "\u{1F9D1}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}": "people_holding_hands", "\u{1F9D1}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FB}": "people_holding_hands", "\u{1F9D1}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FC}": "people_holding_hands", "\u{1F9D1}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FD}": "people_holding_hands", "\u{1F9D1}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FE}": "people_holding_hands", "\u{1F9D1}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F9D1}\u{1F3FF}": "people_holding_hands", "\u{1F46D}\u{1F3FB}": "two_women_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FC}": "two_women_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FD}": "two_women_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FE}": "two_women_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FF}": "two_women_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FB}": "two_women_holding_hands", "\u{1F46D}\u{1F3FC}": "two_women_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FD}": "two_women_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FE}": "two_women_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FF}": "two_women_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FB}": "two_women_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FC}": "two_women_holding_hands", "\u{1F46D}\u{1F3FD}": "two_women_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FE}": "two_women_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FF}": "two_women_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FB}": "two_women_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FC}": "two_women_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FD}": "two_women_holding_hands", "\u{1F46D}\u{1F3FE}": "two_women_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FF}": "two_women_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FB}": "two_women_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FC}": "two_women_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FD}": "two_women_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F469}\u{1F3FE}": "two_women_holding_hands", "\u{1F46D}\u{1F3FF}": "two_women_holding_hands", "\u{1F46B}\u{1F3FB}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "man_and_woman_holding_hands", "\u{1F46B}\u{1F3FC}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "man_and_woman_holding_hands", "\u{1F46B}\u{1F3FD}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "man_and_woman_holding_hands", "\u{1F46B}\u{1F3FE}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "man_and_woman_holding_hands", "\u{1F469}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "man_and_woman_holding_hands", "\u{1F46B}\u{1F3FF}": "man_and_woman_holding_hands", "\u{1F46C}\u{1F3FB}": "two_men_holding_hands", "\u{1F468}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "two_men_holding_hands", "\u{1F468}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "two_men_holding_hands", "\u{1F468}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "two_men_holding_hands", "\u{1F468}\u{1F3FB}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "two_men_holding_hands", "\u{1F468}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "two_men_holding_hands", "\u{1F46C}\u{1F3FC}": "two_men_holding_hands", "\u{1F468}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "two_men_holding_hands", "\u{1F468}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "two_men_holding_hands", "\u{1F468}\u{1F3FC}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "two_men_holding_hands", "\u{1F468}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "two_men_holding_hands", "\u{1F468}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "two_men_holding_hands", "\u{1F46C}\u{1F3FD}": "two_men_holding_hands", "\u{1F468}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "two_men_holding_hands", "\u{1F468}\u{1F3FD}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "two_men_holding_hands", "\u{1F468}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "two_men_holding_hands", "\u{1F468}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "two_men_holding_hands", "\u{1F468}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "two_men_holding_hands", "\u{1F46C}\u{1F3FE}": "two_men_holding_hands", "\u{1F468}\u{1F3FE}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FF}": "two_men_holding_hands", "\u{1F468}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FB}": "two_men_holding_hands", "\u{1F468}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FC}": "two_men_holding_hands", "\u{1F468}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FD}": "two_men_holding_hands", "\u{1F468}\u{1F3FF}\u200D\u{1F91D}\u200D\u{1F468}\u{1F3FE}": "two_men_holding_hands", "\u{1F46C}\u{1F3FF}": "two_men_holding_hands", "\u2639": "white_frowning_face", "\u2620": "skull_and_crossbones", "\u2763": "heavy_heart_exclamation_mark_ornament", "\u{1F573}": "hole", "\u{1F5EF}": "right_anger_bubble", "\u{1F590}": "raised_hand_with_fingers_splayed", "\u270C": "v", "\u261D": "point_up", "\u270D": "writing_hand", "\u{1F441}": "eye", "\u{1F575}": "sleuth_or_spy", "\u{1F574}": "man_in_business_suit_levitating", "\u26F7": "skier", "\u26F3\uFE0F": "golf", "\u26F9": "person_with_ball", "\u{1F3CB}": "weight_lifter", "\u26BE\uFE0F": "baseball", "\u{1F5E3}": "speaking_head_in_silhouette", "\u2618": "shamrock", "\u{1F43F}": "chipmunk", "\u{1F54A}": "dove_of_peace", "\u{1F577}": "spider", "\u{1F578}": "spider_web", "\u{1F3F5}": "rosette", "\u{1F336}": "hot_pepper", "\u{1F37D}": "knife_fork_plate", "\u{1F5FA}": "world_map", "\u{1F3D4}": "snow_capped_mountain", "\u26F0": "mountain", "\u{1F3D5}": "camping", "\u{1F3D6}": "beach_with_umbrella", "\u{1F3DC}": "desert", "\u{1F3DD}": "desert_island", "\u{1F3DE}": "national_park", "\u{1F3DF}": "stadium", "\u{1F3DB}": "classical_building", "\u{1F3D7}": "building_construction", "\u{1F3D8}": "house_buildings", "\u{1F3DA}": "derelict_house_building", "\u26E9": "shinto_shrine", "\u{1F3D9}": "cityscape", "\u2668\uFE0F": "hotsprings", "\u{1F3CE}": "racing_car", "\u{1F3CD}": "racing_motorcycle", "\u{1F6E3}": "motorway", "\u{1F6E4}": "railway_track", "\u{1F6E2}": "oil_drum", "\u{1F6F3}": "passenger_ship", "\u26F4": "ferry", "\u{1F6E5}": "motor_boat", "\u2708": "airplane", "\u{1F6E9}": "small_airplane", "\u{1F6F0}": "satellite", "\u{1F6CE}": "bellhop_bell", "\u23F1": "stopwatch", "\u23F2": "timer_clock", "\u{1F570}": "mantelpiece_clock", "\u{1F321}": "thermometer", "\u2600": "sunny", "\u2601": "cloud", "\u26C8": "thunder_cloud_and_rain", "\u{1F324}": "mostly_sunny", "\u{1F325}": "barely_sunny", "\u{1F326}": "partly_sunny_rain", "\u{1F327}": "rain_cloud", "\u{1F328}": "snow_cloud", "\u{1F329}": "lightning", "\u{1F32A}": "tornado", "\u{1F32B}": "fog", "\u{1F32C}": "wind_blowing_face", "\u2602": "umbrella", "\u26F1": "umbrella_on_ground", "\u2744\uFE0F": "snowflake", "\u2603": "snowman", "\u2604": "comet", "\u{1F397}": "reminder_ribbon", "\u{1F39F}": "admission_tickets", "\u{1F396}": "medal", "\u26F8": "ice_skate", "\u{1F579}": "joystick", "\u2660\uFE0F": "spades", "\u2665\uFE0F": "hearts", "\u2666\uFE0F": "diamonds", "\u2663\uFE0F": "clubs", "\u265F": "chess_pawn", "\u{1F5BC}": "frame_with_picture", "\u{1F576}": "dark_sunglasses", "\u{1F6CD}": "shopping_bags", "\u26D1": "helmet_with_white_cross", "\u{1F399}": "studio_microphone", "\u{1F39A}": "level_slider", "\u{1F39B}": "control_knobs", "\u260E": "phone", "\u{1F5A5}": "desktop_computer", "\u{1F5A8}": "printer", "\u2328": "keyboard", "\u{1F5B1}": "three_button_mouse", "\u{1F5B2}": "trackball", "\u{1F39E}": "film_frames", "\u{1F4FD}": "film_projector", "\u{1F56F}": "candle", "\u{1F5DE}": "rolled_up_newspaper", "\u{1F3F7}": "label", "\u2709": "email", "\u{1F5F3}": "ballot_box_with_ballot", "\u270F": "pencil2", "\u2712": "black_nib", "\u{1F58B}": "lower_left_fountain_pen", "\u{1F58A}": "lower_left_ballpoint_pen", "\u{1F58C}": "lower_left_paintbrush", "\u{1F58D}": "lower_left_crayon", "\u{1F5C2}": "card_index_dividers", "\u{1F5D2}": "spiral_note_pad", "\u{1F5D3}": "spiral_calendar_pad", "\u{1F587}": "linked_paperclips", "\u2702": "scissors", "\u{1F5C3}": "card_file_box", "\u{1F5C4}": "file_cabinet", "\u{1F5D1}": "wastebasket", "\u{1F5DD}": "old_key", "\u26CF": "pick", "\u2692\uFE0F": "hammer_and_pick", "\u{1F6E0}": "hammer_and_wrench", "\u{1F5E1}": "dagger_knife", "\u2694\uFE0F": "crossed_swords", "\u{1F6E1}": "shield", "\u2699": "gear", "\u{1F5DC}": "compression", "\u2696": "scales", "\u26D3": "chains", "\u2697": "alembic", "\u{1F6CF}": "bed", "\u{1F6CB}": "couch_and_lamp", "\u26B0": "coffin", "\u26B1": "funeral_urn", "\u26A0": "warning", "\u2622": "radioactive_sign", "\u2623": "biohazard_sign", "\u2B06": "arrow_up", "\u2197": "arrow_upper_right", "\u27A1": "arrow_right", "\u2198": "arrow_lower_right", "\u2B07": "arrow_down", "\u2199": "arrow_lower_left", "\u2B05": "arrow_left", "\u2196": "arrow_upper_left", "\u2195": "arrow_up_down", "\u2194": "left_right_arrow", "\u21A9": "leftwards_arrow_with_hook", "\u21AA": "arrow_right_hook", "\u2934": "arrow_heading_up", "\u2935": "arrow_heading_down", "\u269B": "atom_symbol", "\u{1F549}": "om_symbol", "\u2721": "star_of_david", "\u2638": "wheel_of_dharma", "\u262F": "yin_yang", "\u271D": "latin_cross", "\u2626": "orthodox_cross", "\u262A": "star_and_crescent", "\u262E": "peace_symbol", "\u25B6": "arrow_forward", "\u23ED": "black_right_pointing_double_triangle_with_vertical_bar", "\u23EF": "black_right_pointing_triangle_with_double_vertical_bar", "\u25C0": "arrow_backward", "\u23EE": "black_left_pointing_double_triangle_with_vertical_bar", "\u23F8": "double_vertical_bar", "\u23F9": "black_square_for_stop", "\u23FA": "black_circle_for_record", "\u23CF": "eject", "\u2640": "female_sign", "\u2642": "male_sign", "\u26A7": "transgender_symbol", "\u2716": "heavy_multiplication_x", "\u267E": "infinity", "\u203C": "bangbang", "\u2049": "interrobang", "\u3030": "wavy_dash", "\u2695": "medical_symbol", "\u267B": "recycle", "\u269C": "fleur_de_lis", "\u2611": "ballot_box_with_check", "\u2714": "heavy_check_mark", "\u303D": "part_alternation_mark", "\u2733": "eight_spoked_asterisk", "\u2734": "eight_pointed_black_star", "\u2747": "sparkle", "\u{1F170}": "a", "\u{1F171}": "b", \u2139: "information_source", "\u24C2": "m", "\u{1F17E}": "o2", "\u{1F17F}": "parking", "\u{1F202}": "sa", "\u{1F237}": "u6708", "\u3297": "congratulations", "\u3299": "secret", "\u25FC": "black_medium_square", "\u25FB": "white_medium_square", "\u25AA": "black_small_square", "\u25AB": "white_small_square", "\u{1F3F3}": "waving_white_flag", "\u2665": "hearts", "\u2660": "spades", "\u2663": "clubs", "\u2666": "diamonds", "\u{1FAF1}\u{1F3FB}\u200D\u{1FAF2}\u{1F3FC}": "handshake", "\u{1FAF1}\u{1F3FB}\u200D\u{1FAF2}\u{1F3FD}": "handshake", "\u{1FAF1}\u{1F3FB}\u200D\u{1FAF2}\u{1F3FE}": "handshake", "\u{1FAF1}\u{1F3FB}\u200D\u{1FAF2}\u{1F3FF}": "handshake", "\u{1FAF1}\u{1F3FC}\u200D\u{1FAF2}\u{1F3FB}": "handshake", "\u{1FAF1}\u{1F3FC}\u200D\u{1FAF2}\u{1F3FD}": "handshake", "\u{1FAF1}\u{1F3FC}\u200D\u{1FAF2}\u{1F3FE}": "handshake", "\u{1FAF1}\u{1F3FC}\u200D\u{1FAF2}\u{1F3FF}": "handshake", "\u{1FAF1}\u{1F3FD}\u200D\u{1FAF2}\u{1F3FB}": "handshake", "\u{1FAF1}\u{1F3FD}\u200D\u{1FAF2}\u{1F3FC}": "handshake", "\u{1FAF1}\u{1F3FD}\u200D\u{1FAF2}\u{1F3FE}": "handshake", "\u{1FAF1}\u{1F3FD}\u200D\u{1FAF2}\u{1F3FF}": "handshake", "\u{1FAF1}\u{1F3FE}\u200D\u{1FAF2}\u{1F3FB}": "handshake", "\u{1FAF1}\u{1F3FE}\u200D\u{1FAF2}\u{1F3FC}": "handshake", "\u{1FAF1}\u{1F3FE}\u200D\u{1FAF2}\u{1F3FD}": "handshake", "\u{1FAF1}\u{1F3FE}\u200D\u{1FAF2}\u{1F3FF}": "handshake", "\u{1FAF1}\u{1F3FF}\u200D\u{1FAF2}\u{1F3FB}": "handshake", "\u{1FAF1}\u{1F3FF}\u200D\u{1FAF2}\u{1F3FC}": "handshake", "\u{1FAF1}\u{1F3FF}\u200D\u{1FAF2}\u{1F3FD}": "handshake", "\u{1FAF1}\u{1F3FF}\u200D\u{1FAF2}\u{1F3FE}": "handshake", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "man-heart-man", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "man-heart-man", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "man-heart-man", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "man-heart-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "man-heart-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "man-heart-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "man-heart-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "man-heart-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "man-heart-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "man-heart-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "man-heart-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "man-heart-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "man-heart-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "man-heart-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "man-heart-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "man-heart-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "man-heart-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "man-heart-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "man-heart-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "man-heart-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "woman-heart-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "woman-heart-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "woman-heart-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "woman-heart-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FC}": "woman-heart-woman", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FD}": "woman-heart-woman", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FE}": "woman-heart-woman", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FF}": "woman-heart-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "woman-heart-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "woman-heart-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "woman-heart-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "woman-heart-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FB}": "woman-heart-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FD}": "woman-heart-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FE}": "woman-heart-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FF}": "woman-heart-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "woman-heart-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "woman-heart-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "woman-heart-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "woman-heart-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FB}": "woman-heart-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FC}": "woman-heart-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FE}": "woman-heart-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FF}": "woman-heart-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "woman-heart-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "woman-heart-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "woman-heart-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FF}": "woman-heart-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FB}": "woman-heart-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FC}": "woman-heart-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FD}": "woman-heart-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FF}": "woman-heart-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FB}": "woman-heart-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FC}": "woman-heart-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FD}": "woman-heart-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F468}\u{1F3FE}": "woman-heart-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FB}": "woman-heart-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FC}": "woman-heart-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FD}": "woman-heart-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F469}\u{1F3FE}": "woman-heart-woman", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FC}": "couple_with_heart", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FD}": "couple_with_heart", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FE}": "couple_with_heart", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FF}": "couple_with_heart", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FB}": "couple_with_heart", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FD}": "couple_with_heart", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FE}": "couple_with_heart", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FF}": "couple_with_heart", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FB}": "couple_with_heart", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FC}": "couple_with_heart", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FE}": "couple_with_heart", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FF}": "couple_with_heart", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FB}": "couple_with_heart", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FC}": "couple_with_heart", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FD}": "couple_with_heart", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FF}": "couple_with_heart", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FB}": "couple_with_heart", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FC}": "couple_with_heart", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FD}": "couple_with_heart", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F9D1}\u{1F3FE}": "couple_with_heart", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "man-kiss-man", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "man-kiss-man", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "man-kiss-man", "\u{1F468}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "man-kiss-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "man-kiss-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "man-kiss-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "man-kiss-man", "\u{1F468}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "man-kiss-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "man-kiss-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "man-kiss-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "man-kiss-man", "\u{1F468}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "man-kiss-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "man-kiss-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "man-kiss-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "man-kiss-man", "\u{1F468}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "man-kiss-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "man-kiss-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "man-kiss-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "man-kiss-man", "\u{1F468}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "man-kiss-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "woman-kiss-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "woman-kiss-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "woman-kiss-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "woman-kiss-man", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FC}": "woman-kiss-woman", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FD}": "woman-kiss-woman", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FE}": "woman-kiss-woman", "\u{1F469}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FF}": "woman-kiss-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "woman-kiss-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "woman-kiss-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "woman-kiss-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "woman-kiss-man", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FB}": "woman-kiss-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FD}": "woman-kiss-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FE}": "woman-kiss-woman", "\u{1F469}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FF}": "woman-kiss-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "woman-kiss-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "woman-kiss-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "woman-kiss-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "woman-kiss-man", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FB}": "woman-kiss-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FC}": "woman-kiss-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FE}": "woman-kiss-woman", "\u{1F469}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FF}": "woman-kiss-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "woman-kiss-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "woman-kiss-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "woman-kiss-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FF}": "woman-kiss-man", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FB}": "woman-kiss-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FC}": "woman-kiss-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FD}": "woman-kiss-woman", "\u{1F469}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FF}": "woman-kiss-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FB}": "woman-kiss-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FC}": "woman-kiss-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FD}": "woman-kiss-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F468}\u{1F3FE}": "woman-kiss-man", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FB}": "woman-kiss-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FC}": "woman-kiss-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FD}": "woman-kiss-woman", "\u{1F469}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F469}\u{1F3FE}": "woman-kiss-woman", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FC}": "couplekiss", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FD}": "couplekiss", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FE}": "couplekiss", "\u{1F9D1}\u{1F3FB}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FF}": "couplekiss", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FB}": "couplekiss", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FD}": "couplekiss", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FE}": "couplekiss", "\u{1F9D1}\u{1F3FC}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FF}": "couplekiss", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FB}": "couplekiss", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FC}": "couplekiss", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FE}": "couplekiss", "\u{1F9D1}\u{1F3FD}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FF}": "couplekiss", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FB}": "couplekiss", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FC}": "couplekiss", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FD}": "couplekiss", "\u{1F9D1}\u{1F3FE}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FF}": "couplekiss", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FB}": "couplekiss", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FC}": "couplekiss", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FD}": "couplekiss", "\u{1F9D1}\u{1F3FF}\u200D\u2764\uFE0F\u200D\u{1F48B}\u200D\u{1F9D1}\u{1F3FE}": "couplekiss", "\u{1F477}\u200D\u2640": "female-construction-worker", "\u{1F645}\u200D\u2640": "woman-gesturing-no", "\u{1F575}\uFE0F\u200D\u2640": "female-detective", "\u274C": "x", "\u{1F9B8}\u200D\u2642": "male_superhero", "\u{1F6B4}\u200D\u2640": "woman-biking", "\u{1F6B5}\u200D\u2640": "woman-mountain-biking", "\u{1F3F3}\u200D\u{1F308}": "rainbow-flag", "\u{1F3C4}\u{1F3FF}\u200D\u2642": "man-surfing", "\u{1F9DF}\u200D\u2642": "male_zombie", "\u{1F64B}\u200D\u2642": "man-raising-hand", "\u{1F3C3}\u200D\u2640": "woman-running", "\u{1F3CB}\u{1F3FB}\u200D\u2640": "woman-lifting-weights", "\u{1F3CB}\u200D\u2640\uFE0F": "woman-lifting-weights", "\u{1F9D6}\u200D\u2640": "woman_in_steamy_room", "\u2668": "hotsprings", "\u2764\u200D\u{1F525}": "heart_on_fire", "\u{1F575}\u200D\u2640\uFE0F": "female-detective", "\u{1F926}\u{1F3FB}\u200D\u2640": "woman-facepalming", "\u{1F575}\u200D\u2642\uFE0F": "male-detective", "\u2935\uFE0F": "arrow_heading_down" };
  b.then((e2) => {
    s = e2.init, e2.SearchIndex;
  });
  let { initEmojiMartDataLazy: A, emojisReadyPromise: L } = { initEmojiMartDataLazy: async () => {
    let a2 = (await e.A(221591)).default;
    await b, await s({ data: a2 }), n = z(a2.emojis), t = a2.emojis, i(true);
  }, emojisReadyPromise: new Promise((e2) => i = e2) }, E = () => ({ nativeToEmojiDataMap: n, emojis: t }), z = (e2) => {
    let a2 = Object.entries(x).reduce((a3, [n2, t2]) => {
      let s2 = e2[t2];
      return a3[n2] = j(s2, { skinIndex: 0 }), a3;
    }, {});
    return { ...Object.entries(e2).reduce((e3, [a3, n2]) => (a3 && n2 && n2.skins.forEach((a4, t2) => {
      e3[a4.native] = j(n2, { skinIndex: t2 });
    }), e3), {}), ...a2 };
  }, j = (e2, { skinIndex: a2 }) => {
    let n2 = e2.skins[a2] || (a2 = 0, e2.skins[a2]), t2 = { id: e2.id, name: e2.name, native: n2.native, unified: n2.unified, keywords: e2.keywords, shortcodes: n2.shortcodes || e2.shortcodes };
    return e2.skins.length > 1 && (t2.skin = a2 + 1), n2.src && (t2.src = n2.src), e2.aliases && e2.aliases.length && (t2.aliases = e2.aliases), e2.emoticons && e2.emoticons.length && (t2.emoticons = e2.emoticons), t2;
  };
  e.s(["B", 0, L, "J", 0, (e2) => {
    let { emojis: a2 } = E();
    return a2?.[e2];
  }, "R", 0, (e2) => {
    let { nativeToEmojiDataMap: a2 } = E(), n2 = a2?.[e2]?.id;
    return n2 || console.error("[emoji.getIdFromNative] Cannot find ID from native:", e2), n2;
  }, "F", 0, (e2) => e2?.skins?.[0].native, "d", 0, A, "e", 0, () => {
    let { emojis: e2, nativeToEmojiDataMap: a2 } = E();
    return !!a2 && !!e2;
  }], 57606), e.s([], 791060);
}, 500711, (e) => {
  "use strict";
  e.i(500190), e.s([]);
}, 661619, (e) => {
  "use strict";
  var a = e.i(148908), n = e.i(308254), t = e.i(200456);
  e.s(["L", 0, (e2) => "rtl" === e2 ? ["right", "left"] : ["left", "right"], "O", 0, () => (0, a.default)(Object.values(t.f), (e2) => e2.displayNameLocalized()).sort((e2, a2) => e2.key === n.DEFAULT_GAMMA_LOCALE ? -1 : +(a2.key === n.DEFAULT_GAMMA_LOCALE))]);
}, 482920, (e) => {
  "use strict";
  var a = e.i(203828), n = e.i(191788), t = e.i(308254), s = e.i(151304), i = e.i(418755), o = e.i(35585), l = e.i(514945), r = e.i(616358), d = e.i(405054), m = e.i(816350), c = e.i(792565), _ = e.i(907839);
  let h = () => {
    var e2, a2;
    let n2, s2, l2 = (0, i.R)();
    return e2 = (0, o.W)(l2.getState()), a2 = (0, r.i)(), n2 = (0, d.s)(), s2 = (0, d.q)(), e2 || a2 || (s2 ? n2 : t.DEFAULT_GAMMA_LOCALE);
  };
  e.s(["Z", 0, h, "m", 0, function() {
    let e2 = (0, i.t)(), d2 = (0, m.d)(), { query: u } = (0, a.useRouter)(), { locale: p } = u, w = t.SUPPORTED_LOCALE_KEYS.includes(p) && p;
    !(function() {
      let e3 = (0, i.t)(), a2 = (0, i.g)(l.$), [t2, s2] = (0, c.j)(_.f.isPseudoLocaleActive, false);
      (0, n.useEffect)(() => {
        t2 && e3((0, l.v)({ isActive: t2 }));
      }, [e3]), (0, n.useEffect)(() => {
        s2(a2);
      }, [s2, a2]);
    })();
    let g = (0, i.g)(l.w), y = (0, i.g)(l.$), f = (0, i.g)(o.W), k = (0, n.useCallback)((a2) => {
      console.debug("%c[useLinguiInit] loadLocale", "background: rgb(13, 195, 0); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;", `locale: ${a2}`), (0, s.t)(a2), e2((0, l.L)({ locale: a2 }));
    }, [e2]);
    (0, n.useEffect)(() => {
      y ? (0, s.t)(t.PSEUDO_LOCALE_KEY) : w ? k(w) : g ? k(g) : f ? k(f) : k(h());
    }, [y, w, g, f, k]), (0, n.useEffect)(() => {
      d2 && (0, r.t)(d2);
    }, [d2]);
  }], 482920);
}, 816350, (e) => {
  "use strict";
  var a = e.i(418755), n = e.i(514945);
  e.s(["C", 0, () => (0, n.I)((0, a.R)().getState()), "d", 0, () => (0, a.g)(n.I)]);
}, 130833, (e) => {
  "use strict";
  var a = e.i(191788), n = e.i(418755), t = e.i(514945);
  e.s(["f", 0, (e2) => {
    let s = (0, n.t)();
    (0, a.useEffect)(() => {
      s((0, t.G)({ locale: e2 || null }));
    }, [e2]), (0, a.useEffect)(() => () => {
      s((0, t.G)({ locale: null }));
    }, []);
  }]);
}, 151304, (e) => {
  "use strict";
  let a;
  var n = e.i(408122), t = e.i(308254);
  let s = async (a2) => (await e.f({ "translations/ar/messages": { id: () => 416460, module: () => e.A(416460) }, "translations/bg/messages": { id: () => 58174, module: () => e.A(58174) }, "translations/bs/messages": { id: () => 424528, module: () => e.A(424528) }, "translations/cs/messages": { id: () => 944062, module: () => e.A(944062) }, "translations/da/messages": { id: () => 279306, module: () => e.A(279306) }, "translations/de/messages": { id: () => 454270, module: () => e.A(454270) }, "translations/el/messages": { id: () => 864718, module: () => e.A(864718) }, "translations/en/messages": { id: () => 324875, module: () => e.A(324875) }, "translations/es/messages": { id: () => 912442, module: () => e.A(912442) }, "translations/et/messages": { id: () => 185959, module: () => e.A(185959) }, "translations/fa/messages": { id: () => 410619, module: () => e.A(410619) }, "translations/fi/messages": { id: () => 729531, module: () => e.A(729531) }, "translations/fr/messages": { id: () => 46432, module: () => e.A(46432) }, "translations/he/messages": { id: () => 162152, module: () => e.A(162152) }, "translations/hi/messages": { id: () => 924362, module: () => e.A(924362) }, "translations/hr/messages": { id: () => 937768, module: () => e.A(937768) }, "translations/hu/messages": { id: () => 330943, module: () => e.A(330943) }, "translations/id/messages": { id: () => 927274, module: () => e.A(927274) }, "translations/it/messages": { id: () => 664449, module: () => e.A(664449) }, "translations/ja/messages": { id: () => 435118, module: () => e.A(435118) }, "translations/kn/messages": { id: () => 14887, module: () => e.A(14887) }, "translations/ko/messages": { id: () => 87793, module: () => e.A(87793) }, "translations/lt/messages": { id: () => 173939, module: () => e.A(173939) }, "translations/lv/messages": { id: () => 761857, module: () => e.A(761857) }, "translations/nl/messages": { id: () => 620081, module: () => e.A(620081) }, "translations/no/messages": { id: () => 577375, module: () => e.A(577375) }, "translations/pl/messages": { id: () => 281301, module: () => e.A(281301) }, "translations/pseudo-LOCALE/messages": { id: () => 588828, module: () => e.A(588828) }, "translations/pt-br/messages": { id: () => 598089, module: () => e.A(598089) }, "translations/ro/messages": { id: () => 294300, module: () => e.A(294300) }, "translations/ru/messages": { id: () => 868879, module: () => e.A(868879) }, "translations/sl/messages": { id: () => 423147, module: () => e.A(423147) }, "translations/sq/messages": { id: () => 756644, module: () => e.A(756644) }, "translations/sr/messages": { id: () => 859189, module: () => e.A(859189) }, "translations/sv/messages": { id: () => 463759, module: () => e.A(463759) }, "translations/th/messages": { id: () => 702577, module: () => e.A(702577) }, "translations/tl/messages": { id: () => 823857, module: () => e.A(823857) }, "translations/tr/messages": { id: () => 396496, module: () => e.A(396496) }, "translations/uk/messages": { id: () => 644107, module: () => e.A(644107) }, "translations/ur/messages": { id: () => 275081, module: () => e.A(275081) }, "translations/uz/messages": { id: () => 156629, module: () => e.A(156629) }, "translations/vi/messages": { id: () => 954045, module: () => e.A(954045) }, "translations/zh-cn/messages": { id: () => 655707, module: () => e.A(655707) }, "translations/zh-tw/messages": { id: () => 865838, module: () => e.A(865838) } }).import(`translations/${a2}/messages`)).messages, i = (a = null, async (e2) => {
    let i2 = e2;
    e2 || (console.warn("[i18n] Unexpected empty locale"), i2 = t.DEFAULT_GAMMA_LOCALE), a = i2;
    try {
      let e3 = await s(i2);
      i2 === a && (n.X.load(i2, e3), n.X.activate(i2));
    } catch (e3) {
      console.error("[i18n] Error loading locale messages:", e3.message);
    }
  });
  e.s(["t", 0, i, "H", 0, s]);
}, 200456, (e) => {
  "use strict";
  var a = e.i(408122), n = e.i(308254);
  let t = "2022-11-20", s = "2023-11-20", i = "2024-11-20", o = { [n.DEFAULT_GAMMA_LOCALE]: { key: n.DEFAULT_GAMMA_LOCALE, displayName: "English", displayNameLocalized: () => a.X._({ id: "lYGfRP" }), contextName: "English", launchDate: t }, ar: { key: "ar", displayName: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", displayNameLocalized: () => a.X._({ id: "8HV3WN" }), contextName: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", launchDate: i, rtl: true }, bg: { key: "bg", displayName: "\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438", displayNameLocalized: () => a.X._({ id: "KhEBDR" }), contextName: "\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438", launchDate: i }, bs: { key: "bs", displayName: "Bosanski", displayNameLocalized: () => a.X._({ id: "oI7LTM" }), contextName: "Bosanski", launchDate: i }, cs: { key: "cs", displayName: "\u010Ce\u0161tina", displayNameLocalized: () => a.X._({ id: "w9VTXG" }), contextName: "\u010Ce\u0161tina", launchDate: i }, da: { key: "da", displayName: "Dansk", displayNameLocalized: () => a.X._({ id: "Fo2vDn" }), contextName: "Dansk", launchDate: i }, de: { key: "de", displayName: "Deutsch", displayNameLocalized: () => a.X._({ id: "DDcvSo" }), contextName: "Deutsch", launchDate: s }, es: { key: "es", displayName: "Espa\xF1ol", displayNameLocalized: () => a.X._({ id: "65A04M" }), contextName: "espa\xF1ol", launchDate: t }, el: { key: "el", displayName: "\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC", displayNameLocalized: () => a.X._({ id: "CZXzs4" }), contextName: "\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC", launchDate: i }, et: { key: "et", displayName: "Eesti", displayNameLocalized: () => a.X._({ id: "l2pzUk" }), contextName: "Eesti", launchDate: i }, fa: { key: "fa", displayName: "\u0641\u0627\u0631\u0633\u06CC", displayNameLocalized: () => a.X._({ id: "gKNP7S" }), contextName: "\u0641\u0627\u0631\u0633\u06CC", launchDate: i, rtl: true }, fi: { key: "fi", displayName: "Suomi", displayNameLocalized: () => a.X._({ id: "USZ2N6" }), contextName: "Suomi", launchDate: i }, fr: { key: "fr", displayName: "Fran\xE7ais", displayNameLocalized: () => a.X._({ id: "nLC6tu" }), contextName: "fran\xE7ais", launchDate: t }, he: { key: "he", displayName: "\u05E2\u05D1\u05E8\u05D9\u05EA", displayNameLocalized: () => a.X._({ id: "3oTCgM" }), contextName: "\u05E2\u05D1\u05E8\u05D9\u05EA", launchDate: i, rtl: true }, hi: { key: "hi", displayName: "\u0939\u093F\u0928\u094D\u0926\u0940", displayNameLocalized: () => a.X._({ id: "tGjibo" }), contextName: "\u0939\u093F\u0928\u094D\u0926\u0940", launchDate: i }, hr: { key: "hr", displayName: "Hrvatski", displayNameLocalized: () => a.X._({ id: "0aMWde" }), contextName: "Hrvatski", launchDate: i }, hu: { key: "hu", displayName: "Magyar", displayNameLocalized: () => a.X._({ id: "mkWad2" }), contextName: "Magyar", launchDate: i }, id: { key: "id", displayName: "Bahasa Indonesia", displayNameLocalized: () => a.X._({ id: "BQukYF" }), contextName: "Bahasa Indonesia", launchDate: s }, it: { key: "it", displayName: "Italiano", displayNameLocalized: () => a.X._({ id: "Lj7sBL" }), contextName: "Italiano", launchDate: i }, ja: { key: "ja", displayName: "\u65E5\u672C\u8A9E", displayNameLocalized: () => a.X._({ id: "dFtidv" }), contextName: "\u65E5\u672C\u8A9E", launchDate: t }, kn: { key: "kn", displayName: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1", displayNameLocalized: () => a.X._({ id: "ffJEXe" }), contextName: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1", launchDate: i }, ko: { key: "ko", displayName: "\uD55C\uAD6D\uC5B4", displayNameLocalized: () => a.X._({ id: "h6S9Yz" }), contextName: "\uD55C\uAD6D\uC5B4", launchDate: t }, lt: { key: "lt", displayName: "Lietuvi\u0173", displayNameLocalized: () => a.X._({ id: "Ot2qtY" }), contextName: "Lietuvi\u0173", launchDate: i }, lv: { key: "lv", displayName: "Latvie\u0161u", displayNameLocalized: () => a.X._({ id: "_0YsGP" }), contextName: "Latvie\u0161u", launchDate: i }, no: { key: "no", displayName: "Norsk", displayNameLocalized: () => a.X._({ id: "1IipHp" }), contextName: "Norsk", launchDate: i }, nl: { key: "nl", displayName: "Nederlands", displayNameLocalized: () => a.X._({ id: "KIjvtr" }), contextName: "Nederlands", launchDate: i }, pl: { key: "pl", displayName: "Polski", displayNameLocalized: () => a.X._({ id: "trnWaw" }), contextName: "Polski", launchDate: i }, "pt-br": { key: "pt-br", displayName: "Portugu\xEAs (Brasil)", displayNameLocalized: () => a.X._({ id: "R7-D0_" }), contextName: "portugu\xEAs", launchDate: t }, ro: { key: "ro", displayName: "Rom\xE2n\u0103", displayNameLocalized: () => a.X._({ id: "uJc01W" }), contextName: "Rom\xE2n\u0103", launchDate: i }, ru: { key: "ru", displayName: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", displayNameLocalized: () => a.X._({ id: "nji0_X" }), contextName: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", launchDate: s }, sl: { key: "sl", displayName: "Sloven\u0161\u010Dina", displayNameLocalized: () => a.X._({ id: "LSdcWW" }), contextName: "Sloven\u0161\u010Dina", launchDate: i }, sq: { key: "sq", displayName: "Shqip", displayNameLocalized: () => a.X._({ id: "pVxf7b" }), contextName: "Shqip", launchDate: i }, sr: { key: "sr", displayName: "\u0421\u0440\u043F\u0441\u043A\u0438", displayNameLocalized: () => a.X._({ id: "9aBtdW" }), contextName: "\u0421\u0440\u043F\u0441\u043A\u0438", launchDate: i }, sv: { key: "sv", displayName: "Svenska", displayNameLocalized: () => a.X._({ id: "UaISq3" }), contextName: "Svenska", launchDate: i }, th: { key: "th", displayName: "\u0E44\u0E17\u0E22", displayNameLocalized: () => a.X._({ id: "SUr44j" }), contextName: "\u0E44\u0E17\u0E22", launchDate: s }, tl: { key: "tl", displayName: "Tagalog", displayNameLocalized: () => a.X._({ id: "ISVD3-" }), contextName: "Tagalog", launchDate: i }, tr: { key: "tr", displayName: "T\xFCrk\xE7e", displayNameLocalized: () => a.X._({ id: "Kz91g_" }), contextName: "T\xFCrk\xE7e", launchDate: s }, uk: { key: "uk", displayName: "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430", displayNameLocalized: () => a.X._({ id: "V9-2pH" }), contextName: "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430", launchDate: i }, ur: { key: "ur", displayName: "\u0627\u0631\u062F\u0648", displayNameLocalized: () => a.X._({ id: "tmwuH9" }), contextName: "\u0627\u0631\u062F\u0648", launchDate: i, rtl: true }, uz: { key: "uz", displayName: "O\u2018zbek", displayNameLocalized: () => a.X._({ id: "b1dG47" }), contextName: "O\u2018zbek", launchDate: i }, vi: { key: "vi", displayName: "Ti\u1EBFng Vi\u1EC7t", displayNameLocalized: () => a.X._({ id: "fROFIL" }), contextName: "Ti\u1EBFng Vi\u1EC7t", launchDate: i }, "zh-cn": { key: "zh-cn", displayName: "\u7B80\u4F53\u4E2D\u6587", displayNameLocalized: () => a.X._({ id: "6imsQS" }), contextName: "\u7B80\u4F53\u4E2D\u6587", launchDate: t }, "zh-tw": { key: "zh-tw", displayName: "\u7E41\u9AD4\u4E2D\u6587", displayNameLocalized: () => a.X._({ id: "DM4gBB" }), contextName: "\u7E41\u9AD4\u4E2D\u6587", launchDate: t } };
  e.s(["f", 0, o]);
}, 616358, (e) => {
  "use strict";
  var a = e.i(982725), n = e.i(907839), t = e.i(405054);
  e.s(["i", 0, () => {
    let e2 = a.f.get(n.f.gammaLocale);
    if ((0, t.l)(e2)) return e2;
  }, "t", 0, (e2) => {
    a.f.set(n.f.gammaLocale, e2, { expires: 365 });
  }]);
}, 312434, 151345, (e) => {
  "use strict";
  let a = ["GLOBAL_SEARCH", "ZOOMABLE_OVERLAY", "SLIDE_VIEW", "comment-feed", "page-setup", "video", "chat", "buddy-chat", "card-notes", "DESIGN_PARTNER_PANEL", "NAVIGATION_CONTROLS", "PRESENT_BLOCK", "pages", "TABLE_OF_CONTENTS", "FILMSTRIP", "DOC_BLUR", "SITE_PREVIEW_PANE", "PRESENTER_VIEW"], n = new class {
    listeners = { keydown: [], keyup: [] };
    handleKeydown = (e2) => this.handleEvent("keydown", e2);
    handleKeyup = (e2) => this.handleEvent("keyup", e2);
    handleEvent(e2, a2) {
      if (a2.defaultPrevented && a2.target instanceof HTMLElement && a2.target.classList.contains("ProseMirror")) return false;
      for (let n2 of this.listeners[e2]) if (true === n2.fn(a2)) return console.debug("[KeyboardHandler].handleEvent - handled by:", n2), true;
      return false;
    }
    initialize() {
      window.addEventListener("keydown", this.handleKeydown), window.addEventListener("keyup", this.handleKeyup);
    }
    reset() {
      window.removeEventListener("keydown", this.handleKeydown), window.removeEventListener("keyup", this.handleKeyup), this.listeners.keydown = [], this.listeners.keyup = [];
    }
    on(e2, n2, t) {
      let s = { scope: n2, fn: t };
      return this.listeners[e2] = this.listeners[e2] || [], this.listeners[e2].push(s), this.listeners[e2].sort((e3, n3) => a.indexOf(e3.scope) - a.indexOf(n3.scope)), () => {
        let a2 = this.listeners[e2].indexOf(s);
        a2 > -1 && this.listeners[e2].splice(a2, 1);
      };
    }
  }();
  e.s(["f", 0, n], 151345), e.s([], 312434);
}, 854861, 989458, (e) => {
  "use strict";
  e.i(755453), e.i(308822);
  var a = e.i(524617), n = e.i(338538), t = e.i(977581), s = e.i(75524);
  let i = "24em", o = { top: { grid: { gridTemplateColumns: "1fr", gridTemplateRows: "var(--top-accent-height-md) auto", gridTemplateAreas: '"accent" "body"' }, items: { accent: { type: "accent" }, body: { type: "body" } }, numColumns: 1, allowResizing: true, allowFit: true }, mobileLeft: { grid: { gridTemplateColumns: "1fr", gridTemplateRows: ["40vh auto"], gridTemplateAreas: '"accent" "body"' }, items: { accent: { type: "accent" }, body: { type: "body" } }, numColumns: 1, allowResizing: false, allowFit: true }, mobileRight: { grid: { gridTemplateColumns: "1fr", gridTemplateRows: ["auto 40vh"], gridTemplateAreas: '"body" "accent"' }, items: { accent: { type: "accent" }, body: { type: "body" } }, numColumns: 1, allowResizing: false, allowFit: true }, behind: { grid: { gridTemplateColumns: "1fr", gridTemplateRows: `minmax(var(--behind-accent-height, ${i}), auto)` }, items: { accent: { type: "accent", style: { gridArea: "1 / 1" } }, body: { type: "body", style: { gridArea: "1 / 1", zIndex: 1 } } }, numColumns: 1, stickyAccent: true, allowResizing: false, allowFit: false }, blank: { grid: { gridTemplateColumns: "1fr", gridTemplateRows: "1fr", gridTemplateAreas: '"body"' }, items: { body: { type: "body" } }, numColumns: 1, allowResizing: false, allowFit: false }, left: { grid: { gridTemplateColumns: `37.5% ${62.5}%`, gridTemplateRows: `minmax(${i}, auto)`, gridTemplateAreas: '"accent body"' }, items: { accent: { type: "accent" }, body: { type: "body" } }, numColumns: 2, stickyAccent: true, allowResizing: true, allowFit: true }, right: { grid: { gridTemplateColumns: `${62.5}% 37.5%`, gridTemplateRows: `minmax(${i}, auto)`, gridTemplateAreas: '"body accent"' }, items: { accent: { type: "accent" }, body: { type: "body" } }, numColumns: 2, stickyAccent: true, allowResizing: true, allowFit: true } };
  e.s(["d", 0, o, "D", 0, 0.625], 989458);
  let l = (e2) => ["left", "right"].includes(e2), r = (e2) => e2.some((e3) => l(e3.attrs.layout)), d = (e2) => o[e2 ?? "blank"] || o.blank, m = (e2) => {
    let a2 = {}, n2 = e2.pos, t2 = e2.nodeAfter;
    return t2 ? t2.descendants((e3, t3) => {
      if (!(0, s.e)(e3)) return false;
      a2[e3.attrs.itemId] = { node: e3, pos: n2 + 1 + t3 };
    }) : console.error(`[getCardLayoutItems] could not find card node at pos ${n2}`), a2;
  }, c = (e2, a2) => m(e2.doc.resolve(a2)), _ = (e2, a2, n2, t2) => {
    let s2 = n2.nodes.cardLayoutItem.createAndFill({ itemId: "body", ...t2 });
    e2.insert(a2 + 1, s2);
  }, h = (e2, a2, t2, s2) => {
    let i2 = t2.nodes.cardAccentLayoutItem.createAndFill({ itemId: "accent", background: { type: n.v.NONE }, ...s2 });
    e2.insert(a2 + 1, i2);
  }, u = (e2, a2, n2, t2) => {
    e2.replaceRangeWith(a2, a2 + n2.nodeSize, t2.nodes.cardAccentLayoutItem.createAndFill({ ...n2.attrs }));
  }, p = (e2) => "cardAccentLayoutItem" === e2.type.name && "accent" === e2.attrs.itemId;
  e.s(["m", 0, r, "Q", 0, (e2, n2, t2, i2) => {
    let o2, l2, r2 = e2.doc.nodeAt(n2), d2 = c(e2, n2);
    if ("responsive" === (0, s.l)(r2) && (o2 = /* @__PURE__ */ new Set(), l2 = false, r2.forEach((e3) => {
      (0, s.e)(e3) && (o2.has(e3.attrs.itemId) && (l2 = true), o2.add(e3.attrs.itemId));
    }), !l2)) {
      if (0 === Object.keys(d2).length) {
        ((e3, n3, t3) => {
          let s2 = e3.doc.resolve(n3.pos + 1), i3 = n3.node.lastChild, o3 = i3?.type.name === "cardNotes" ? s2.end() - i3.nodeSize : s2.end();
          if (o3 <= s2.pos) return _(e3, n3.pos, t3), true;
          let l3 = s2.blockRange(e3.doc.resolve(o3)), r3 = l3 && (0, a.H)(l3, t3.nodes.cardLayoutItem);
          return !!l3 && !!r3 && 1 === r3.length && (e3.wrap(l3, r3).setMeta("annotationEvent", { type: "wrap-nodes", start: l3.start, end: l3.end, level: 1 }), true);
        })(e2, { node: r2, pos: n2 }, t2) && i2.items.accent && h(e2, n2, t2);
        return;
      }
      i2.items.body && !d2.body && _(e2, n2, t2), i2.items.accent && !d2.accent ? h(e2, n2, t2) : d2.accent && "cardLayoutItem" === d2.accent.node.type.name && u(e2, d2.accent.pos, d2.accent.node, t2);
    }
  }, "H", 0, (e2) => {
    let a2 = (0, t.K)(e2, p)[0];
    if (a2) return a2.node.attrs.background;
  }, "D", 0, d, "Y", 0, (e2) => {
    let a2 = d(e2), n2 = {};
    return Object.entries(a2.items).forEach(([e3, a3]) => {
      let t2 = a3?.style ?? { gridArea: e3 };
      n2[`> [data-layout-item-id="${e3}"]`] = t2;
    }), n2;
  }, "n", 0, c, "C", 0, m, "z", 0, ({ layout: e2, parentCards: a2, isMobileDevice: n2 }) => n2 && "left" === e2 ? "mobileLeft" : n2 && "right" === e2 ? "mobileRight" : l(e2) && r(a2) ? "blank" : e2, "R", 0, p, "E", 0, (e2) => "cardLayoutItem" === e2.type.name && "body" === e2.attrs.itemId, "y", 0, l, "i", 0, u], 854861);
}, 397394, (e) => {
  "use strict";
  var a = e.i(759237), n = e.i(195885);
  let t = { card: { label: "Card CSS", color: "var(--chakra-colors-pink-500)", fill: "rgba(213, 63, 140, 0.08)" }, theme: { label: "Theme CSS", color: "var(--chakra-colors-blue-500)", fill: "rgba(49, 130, 206, 0.08)" }, page: { label: "Page CSS", color: "var(--chakra-colors-purple-500)", fill: "rgba(128, 90, 213, 0.08)" } }, s = /* @__PURE__ */ new Map();
  e.s(["f", 0, t, "D", 0, (e2, i) => {
    if (!e2) return "";
    let o = `${i}|${e2}`, l = s.get(o);
    if (void 0 !== l) return l;
    let r = ((e3, s2) => {
      let i2 = t[s2];
      try {
        let t2 = a.f.parse(e3);
        t2.walkAtRules((e4) => {
          ("keyframes" === e4.name || "property" === e4.name) && e4.remove();
        });
        let s3 = (e4) => e4.nodes?.some((e5) => "decl" === e5.type) ?? false, o2 = /* @__PURE__ */ new Set();
        return t2.walkRules((e4) => {
          s3(e4) && o2.add(e4);
        }), t2.walkAtRules((e4) => {
          s3(e4) && ((e5) => {
            for (let a2 = e5.parent; a2; a2 = a2.parent) if ("rule" === a2.type) return true;
            return false;
          })(e4) && o2.add(e4);
        }), t2.walkDecls((e4) => {
          e4.remove();
        }), o2.forEach((e4) => {
          e4.prepend({ prop: "outline", value: `2px solid ${i2.color}`, important: true }, { prop: "outline-offset", value: "-2px", important: true }, { prop: "box-shadow", value: `inset 0 0 0 9999px ${i2.fill}`, important: true });
        }), (0, n.C)(t2.toString());
      } catch {
        return "";
      }
    })(e2, i);
    return s.size > 500 && s.clear(), s.set(o, r), r;
  }]);
}, 763896, (e) => {
  "use strict";
  var a = e.i(191788), n = e.i(100726);
  let t = (0, a.createContext)(null), s = t.Provider;
  e.s(["H", 0, s, "u", 0, () => {
    let e2 = (0, a.useRef)(null);
    return (0, n.f)(() => {
      let a2 = document.createElement("div");
      return a2.className = "gamma-tooltip-portal", document.body.appendChild(a2), e2.current = a2, () => {
        document.body.contains(a2) && document.body.removeChild(a2), e2.current = null;
      };
    }, []), e2;
  }, "q", 0, () => (0, a.useContext)(t)]);
}]);
