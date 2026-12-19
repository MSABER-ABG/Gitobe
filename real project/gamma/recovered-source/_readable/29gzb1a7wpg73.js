;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a7935332-dd35-ecfb-52ea-1574a889b079");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 843835, (a) => {
  "use strict";
  let t = { src: a.i(471954).default, width: 256, height: 256, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR42gEIAff+AAAAAAACAAcGFANGQzALv79JHpixDgcMEgAAAAAAAAAAABACIiE8B4yLaRjT56tEsPyzVmTFMxMvP04TVWUZBh0hAEMGfoGfItj81E2O7JY+YKVUHYCYeBvE25oc4fpGCnl+AFMGhYm9Lcr/nDxgpV0tkLp1Eu35qRfq/qwZ5/9VB4OHAGAGhIm7KdD/k0Fdpa1fUbetIabGvlB4zeBLrf9tCIGHAGcGfIHLKdH823Nt7KdlO6aoYj+n54hX7OxVn/x1Fml/AB4CISF4CIeLxiHG5+ddl/31jGP+4Hdl54c7TYogCxcgAAAAAAAGAAYGPARDQ6oaqL+4WGK+QyQeQgYDAwYAAAAA7IdnkcEhtF4AAAAASUVORK5CYII=" };
  a.s(["f", 0, t]);
}, 161092, (a) => {
  "use strict";
  var t = a.i(391398), n = a.i(860686), e = a.i(96095), i = a.i(892194);
  a.s(["f", 0, ({ size: a2 }) => {
    let o = (0, i.W)("gray.100", "gray.700"), r = (0, i.W)("gray.300", "gray.600");
    return (0, t.jsx)(n.f, { gap: 4, flex: 1, templateColumns: { base: "repeat(2, minmax(0, 1fr))" }, children: Array(a2).fill(true).map((a3, n2) => (0, t.jsx)(e.f, { h: "9em", borderRadius: "base", startColor: o, endColor: r }, n2)) });
  }]);
}, 698719, (a) => {
  "use strict";
  var t = a.i(391398), n = a.i(156518), e = a.i(892194), i = a.i(358280), o = a.i(191788);
  let r = { dark: { label: (0, t.jsx)(i.O, { id: "-b0Wxk" }) }, light: { label: (0, t.jsx)(i.O, { id: "kAFlqg" }) }, professional: { label: (0, t.jsx)(i.O, { id: "wk3x7P" }) }, colorful: { label: (0, t.jsx)(i.O, { id: "iqiUCj" }) } }, s = (0, o.memo)(({ filterKey: a2, isActive: i2, onClick: o2 }) => {
    let s2 = (0, e.W)("gray.200", "elevation.5"), l = (0, e.W)("gray.700", "gray.200"), d = (0, e.W)("gray.300", "elevation.6"), m = (0, e.W)("blue.200", "blue.300"), { label: c } = r[a2];
    return (0, t.jsx)(n.E, { size: "md", letterSpacing: "normal", cursor: "pointer", onClick: o2, _hover: { bg: i2 ? m : d }, colorScheme: i2 ? "blue" : void 0, color: i2 ? void 0 : l, bg: i2 ? void 0 : s2, children: c });
  });
  s.displayName = "ThemeFilterTag", a.s(["R", 0, r, "Z", 0, s]);
}, 177408, (a) => {
  "use strict";
  var t = a.i(191788), n = a.i(82050), e = a.i(418755);
  a.i(195305);
  var i = a.i(25747);
  a.s(["f", 0, () => {
    let { currentWorkspace: a2 } = (0, i.G)(), o = a2?.id, r = (0, e.g)(n.o), s = r?.sourceTheme;
    return { crossWorkspaceSourceTheme: (0, t.useMemo)(() => s?.id && s.workspaceId && s.workspaceId !== o ? s : null, [s, o]) };
  }]);
}, 299312, (a) => {
  "use strict";
  var t = a.i(892194);
  a.s(["f", 0, () => {
    let a2 = (0, t.W)("blue.950", "gray.300"), n = (0, t.W)("blue.100", "elevation.5");
    return { toggleButtonColor: a2, selectedButtonBg: n, selectedButtonHoverBg: (0, t.W)("blue.100", "elevation.5"), unselectedButtonHoverBg: (0, t.W)("blue.50", "elevation.4") };
  }]);
}, 300975, (a) => {
  "use strict";
  var t = a.i(391398), n = a.i(613616), e = a.i(335884);
  let i = new String(".site-animations-bootstrap .editor-navbar-animations-enabled .ProseMirror .navbar-view-content{opacity:1;transform:none}.site-animations-bootstrap .editor-navbar-animations-enabled .ProseMirror .navbar-view-backdrop{box-shadow:var(--md-shadow), var(--card-border-shadow)}.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-atom,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load:not(.animatable-on-load-annotatable),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-annotatable [data-node-view-content],.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-atom,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-accent:not(.animatable-on-load-annotatable),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-annotatable [data-node-view-content],.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-atom,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child:not(.animatable-on-load-annotatable),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-annotatable [data-node-view-content],.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-as-block:not(.block-calloutBox),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-as-block.block-calloutBox .calloutBox{opacity:1;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:none}.site-animations-bootstrap .editor-animations-enabled .ProseMirror .is-present-mode .animatable-on-load.animatable-on-load-accent,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .is-full-width .animatable-on-load.animatable-on-load-accent{opacity:1;transform:scale(1)}.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.block-image,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell [data-spotlight-parent]>*{opacity:1;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:none}@media not print{.editor-navbar-animations-enabled .ProseMirror .navbar-view-content{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:opacity,transform;transition-duration:1s;transition-timing-function:var(--animation-easing-function)}.editor-navbar-animations-enabled .ProseMirror .navbar-view-content.animate-has-animated{opacity:1;transform:none}.editor-navbar-animations-enabled .ProseMirror .navbar-view-backdrop{transition-property:box-shadow;transition-duration:1s;transition-timing-function:var(--animation-easing-function)}.editor-navbar-animations-enabled .ProseMirror .navbar-view-backdrop.animate-has-animated{box-shadow:var(--md-shadow), var(--card-border-shadow)}.editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-annotatable [data-node-view-content]{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load.animate-has-animated.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load.animate-has-animated:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load.animate-has-animated.animatable-on-load-annotatable [data-node-view-content]{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-accent:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-annotatable [data-node-view-content]{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animate-has-animated.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animate-has-animated:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animate-has-animated.animatable-on-load-annotatable [data-node-view-content]{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-content-child:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-annotatable [data-node-view-content]{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animate-has-animated.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animate-has-animated:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animate-has-animated.animatable-on-load-annotatable [data-node-view-content]{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-as-block:not(.block-calloutBox),.editor-animations-enabled .ProseMirror .animatable-on-load-as-block.block-calloutBox .calloutBox{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load-as-block.animate-has-animated:not(.block-calloutBox),.editor-animations-enabled .ProseMirror .animatable-on-load-as-block.animate-has-animated.block-calloutBox .calloutBox{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .is-present-mode .animatable-on-load.animatable-on-load-accent{opacity:0;transform:scale(.9)}.editor-animations-enabled .ProseMirror .is-present-mode .animatable-on-load.animatable-on-load-accent.animate-has-animated{opacity:1;transform:scale(1)}.editor-animations-enabled .ProseMirror .is-full-width .animatable-on-load.animatable-on-load-accent{opacity:0;transform:scale(.9)}.editor-animations-enabled .ProseMirror .is-full-width .animatable-on-load.animatable-on-load-accent.animate-has-animated{opacity:1;transform:scale(1)}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.block-image{opacity:0;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:translateY(var(--animation-yOffset))}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.block-image.animate-has-animated{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .node-gallery .animatable-on-load-content-child.block-image{transition-delay:calc(var(--animation-transition-delay) * var(--animate-index))}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell [data-spotlight-parent]>*{opacity:0;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:translateY(var(--animation-yOffset));transition-delay:calc(var(--animation-transition-delay) * var(--animate-index))}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell.animate-has-animated [data-spotlight-parent]>*{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell.animate-has-animated [data-spotlight-parent].smart-layout-cell-not-emphasized>*{opacity:.5}}");
  i.__hash = "6f1d5fedab70a503";
  let o = i.toString(), r = () => (0, t.jsx)("style", { id: "editor-animations-styles", dangerouslySetInnerHTML: { __html: o } });
  var s = a.i(583170), l = a.i(256266);
  a.i(905506);
  var d = a.i(45652);
  a.s(["f", 0, ({ children: a2, isPublishedPage: i2, forceHeight: o2 }) => {
    let m = (0, d.Q)(), c = (0, e.T)(), b = (0, l.r)() && (c || m);
    return (0, t.jsxs)(n.f, { alignSelf: "stretch", position: "relative", height: "string" == typeof o2 ? o2 : i2 || b ? "100%" : "var(--100vh)", overflowY: b ? "hidden" : void 0, direction: "column", flex: b ? 1 : void 0, children: [(0, t.jsx)(s.f, {}), (0, t.jsx)(r, {}), a2] });
  }], 300975);
}, 768050, 757222, (a) => {
  "use strict";
  var t = a.i(755453), n = a.i(470645), e = a.i(175863), i = a.i(615505), o = a.i(418755), r = a.i(551880), s = a.i(615393), l = a.i(353865), d = a.i(256266), m = a.i(6419), c = a.i(13948), b = a.i(581633), u = a.i(755147), f = a.i(625878);
  let p = () => ({ absPositions: [], relPositions: [] });
  class h {
    enabled = true;
    presentModePositions = p();
    editModePositions = p();
    getPositions(a2) {
      return a2 ? this.presentModePositions : this.editModePositions;
    }
    apply(a2, t2) {
      let n2 = a2.getMeta(b.f);
      if (n2) switch (n2.type) {
        case "addAnimationPositions":
          this.addAnimationPositions(n2.pos, t2, n2.isPresentMode);
          break;
        case "resetAnimationPositions":
          this.resetAnimationPositions(n2.isPresentMode);
          break;
        case "enableAnimations":
          this.enabled = n2.enabled;
          break;
        default:
          console.warn("AnimationsState: unknown action type", n2);
      }
      return this;
    }
    addAnimationPositions(a2, t2, n2) {
      let e2 = this.getPositions(n2), i2 = Math.max(...e2.absPositions);
      a2.forEach((a3) => {
        if (a3 <= i2) return;
        e2.absPositions.push(a3);
        let n3 = (0, f.x)(t2, a3);
        n3 && e2.relPositions.push(n3);
      });
    }
    resetAnimationPositions(a2) {
      a2 ? this.presentModePositions = p() : this.editModePositions = p();
    }
    getAnimationPositionsAbs(a2, t2) {
      let n2 = u.d.getState(a2), e2 = this.getPositions(t2);
      return n2 ? e2.relPositions.map((t3) => (0, f.H)(a2, t3)).filter(Boolean) : e2.absPositions;
    }
  }
  var g = a.i(795478), y = a.i(131339), v = a.i(854861), A = a.i(576826), P = a.i(15272), M = a.i(45954), S = a.i(906857), x = a.i(265304);
  let C = "animate-has-animated", w = "animatable-on-load", L = "animatable-on-load-as-block", T = "animatable-on-load-content-parent", k = "animatable-on-load-content-child", F = (a2) => {
    switch (a2.type.name) {
      case "card":
        return true === (0, y.j)(a2);
      case "cardAccentLayoutItem":
        return (0, v.R)(a2);
      case "calloutBox":
      case "gallery":
      case "smartLayout":
      case "divider":
        return true;
      case "smartDiagram":
        return !(0, d.G)();
      default:
        return (0, S.O)(a2);
    }
  }, E = (a2, t2) => (0, M.n)(a2) || (0, P.l)(t2), G = () => new e.x({ key: b.f, state: { init: () => new h(), apply: (a2, t2, n2, e2) => t2.apply(a2, e2) }, props: { decorations(a2) {
    let t2, e2, d2, b2 = [], u2 = this.getState(a2);
    if (false === u2.enabled) return i.q.create(a2.doc, b2);
    let f2 = (d2 = (e2 = (t2 = u2.getAnimationPositionsAbs(a2, (0, r.C9)((0, o.R)().getState()) === s.f.SLIDE_VIEW).reduce((a3, t3) => Math.max(a3, t3), 0)) <= a2.doc.content.size ? a2.doc.nodeAt(t2) : null) && t2 > 0 ? e2.nodeSize : 0, t2 + d2), p2 = (0, A.T)(a2.doc);
    return a2.doc.descendants((t3, e3, o2, r2) => {
      let s2 = a2.doc.resolve(e3), d3 = F(t3) || E(t3, s2);
      if (e3 < f2 && d3 && b2.push(i.G.node(e3, e3 + t3.nodeSize, { class: C })), (0, M.E)(t3) || (0, P.R)(t3)) b2.push(i.G.node(e3, e3 + t3.nodeSize, { class: T }));
      else if ("buttonGroup" === t3.type.name || (0, g.f)(t3) || (0, x.b)(t3)) b2.push(i.G.node(e3, e3 + t3.nodeSize, { class: L }));
      else if (E(t3, s2)) b2.push(i.G.node(e3, e3 + t3.nodeSize, { class: k, style: `--animate-index: ${r2 + 1}` }));
      else if (F(t3)) {
        let a3 = !!o2 && (0, m.A)(t3, o2, p2, (0, m.u)(s2)) && !c.E.has(t3.type.name), r3 = t3.isAtom;
        b2.push(i.G.node(e3, e3 + t3.nodeSize, { class: (0, n.f)(w, a3 && "animatable-on-load-annotatable", r3 && "animatable-on-load-atom") })), (0, v.R)(t3) && b2.push(i.G.node(e3, e3 + t3.nodeSize, { class: "animatable-on-load-accent" }));
      }
      return !((0, l.U)(t3) && s2.depth > 1 || (0, M.n)(t3) || "buttonGroup" === t3.type.name || (0, g.f)(t3) || (0, x.b)(t3));
    }), i.q.create(a2.doc, b2);
  } } });
  a.s(["L", 0, L, "t", 0, w, "S", 0, k, "W", 0, T, "J", 0, G, "C", 0, C, "X", 0, (a2, n2) => {
    let e2 = a2.view.state.doc.resolve(n2);
    if (!e2) return;
    let i2 = a2.state.doc.nodeAt(n2);
    if (i2 && F(i2) && !E(i2, e2)) {
      let a3 = i2.isLeaf || i2.isAtom ? 0 : -1;
      return { pos: e2.pos + a3, start: e2.pos, depth: e2.depth, node: i2 };
    }
    return (0, t.findParentNodeClosestToPos)(e2, F);
  }], 757222);
  let I = t.Extension.create({ name: "animations", addOptions: () => ({}), addCommands: () => ({ addAnimationPositions: (a2, t2) => ({ state: n2, dispatch: e2 }) => (e2 && n2.tr.setMeta(b.f, { type: "addAnimationPositions", isPresentMode: t2, pos: a2 }), true), enableAnimations: (a2) => ({ state: t2, dispatch: n2 }) => (n2 && t2.tr.setMeta(b.f, { type: "enableAnimations", enabled: a2 }), true), resetAnimationPositions: (a2) => ({ state: t2, dispatch: n2 }) => (n2 && t2.tr.setMeta(b.f, { type: "resetAnimationPositions", isPresentMode: a2 }), true) }), addProseMirrorPlugins: () => [G()] });
  a.s(["f", 0, I], 768050);
}, 624994, (a) => {
  "use strict";
  a.i(755453), a.i(529232), a.i(655650), a.s([]);
}, 480850, 707720, (a) => {
  "use strict";
  var t = a.i(391398), n = a.i(620020), e = a.i(358280), i = a.i(755453), o = a.i(157888), r = a.i(473226), s = a.i(131254), l = a.i(191788), d = a.i(783197), m = a.i(418755), c = a.i(49202), b = a.i(929362);
  let u = { portrait: { max: 1, min: 0.4 }, landscape: { max: 1, min: 0.5 } }, f = (a2) => {
    let { max: t2, min: n2 } = u[a2 || "landscape"] || u.landscape;
    return { max: t2, min: n2 };
  };
  var p = a.i(85547), h = a.i(967233), g = a.i(551880), y = a.i(256266), v = a.i(367369);
  let A = (0, o.default)(() => parseFloat(getComputedStyle(document.documentElement).fontSize)), P = ({ docSettingsFontSize: a2, defaultContentWidth: t2, zoomLevel: n2 = 1, viewportScaleFactor: e2, theme: i2 }) => {
    let o2 = (0, y.r)(), { cardWidthEms: r2, baseFontSize: s2 } = (0, v.t)({ fontSize: a2, contentWidth: t2, theme: i2, isMobileDevice: o2 });
    return e2 * s2 * A() * n2 * r2;
  };
  var M = a.i(75524), S = a.i(353865), x = a.i(576826), C = a.i(372764), w = a.i(615393), L = a.i(977581), T = a.i(988849), k = a.i(236), F = a.i(555999), E = a.i(275885), G = a.i(979021), I = a.i(781376), z = a.i(853361), j = a.i(218945), B = a.i(975952);
  function O(a2, t2) {
    let n2 = a2 && getComputedStyle(a2).getPropertyValue(t2);
    return n2 ? parseInt(n2.match(/\d+/)?.[0], 10) : 0;
  }
  let R = () => f((0, m.g)(g.ou));
  a.s(["f", 0, ({ editor: a2, editorWrapperDiv: t2, aspectRatioValue: n2 }) => {
    let e2 = (0, m.t)(), { max: i2, min: o2 } = R(), r2 = (0, l.useCallback)((a3) => {
      a3 < i2 && a3 > o2 ? e2((0, g.xu)({ zoomLevel: a3 })) : a3 >= i2 ? e2((0, g.xu)({ zoomLevel: i2 })) : a3 <= o2 && e2((0, g.xu)({ zoomLevel: o2 }));
    }, [e2, i2, o2]), s2 = (0, m.g)((0, z.X)("left")), d2 = (0, m.g)((0, z.X)("right")), c2 = (0, j.h)(), b2 = (0, m.g)(g.Gv), u2 = a2 && (0, L.Q)(a2, 0), f2 = ((a3 = 1) => {
      let { fontSize: t3, defaultContentWidth: n3 } = (0, m.g)(g.xR);
      return P({ zoomLevel: a3, docSettingsFontSize: t3, defaultContentWidth: n3, viewportScaleFactor: (0, h.f)(), theme: (0, m.g)(g.UK) });
    })(), p2 = (0, x.T)(a2?.state.doc), y2 = (0, l.useCallback)(() => {
      try {
        let a3, e3, i3, o3, s3, l2;
        if (!t2 || p2) return;
        document.body.classList.add(B.H);
        let d3 = (a3 = u2?.querySelector(".card-wrapper"), e3 = O(a3, "padding-top"), i3 = O(a3, "padding-bottom"), o3 = a3?.clientWidth, s3 = O(a3, "padding-left"), l2 = O(a3, "padding-right"), { editorHeight: t2.clientHeight, cardWrapperTopPaddingNum: e3, cardWrapperBottomPaddingNum: i3, cardWrapperWidth: o3, cardWrapperLeftPaddingNum: s3, cardWrapperRightPaddingNum: l2 });
        if (0 === d3.cardWrapperWidth) return;
        let m2 = ((a4) => {
          let { cardWrapperWidth: t3, cardWrapperLeftPaddingNum: n3, cardWrapperRightPaddingNum: e4 } = a4;
          return t3 - n3 - e4;
        })(d3), c3 = n2 && m2 / n2, b3 = (function(a4) {
          let { editorHeight: t3, cardWrapperTopPaddingNum: n3, cardWrapperBottomPaddingNum: e4 } = a4;
          return t3 - n3 - e4;
        })(d3), h2 = c3 && c3 - b3;
        if (n2 && h2 && h2 > -10) {
          let a4 = b3 * n2, t3 = Math.round(a4 / f2 * 100);
          r2(t3 / 100);
        } else {
          let a4 = Math.round(m2 / f2 * 100);
          r2(a4 / 100);
        }
        requestAnimationFrame(() => {
          document.body.classList.remove(B.H);
        });
      } catch (a3) {
        E.y(a3), console.error(a3);
      }
    }, [p2, t2, n2, u2, f2, r2]);
    (0, l.useEffect)(() => {
      b2 && y2();
    }, [b2, y2]), (0, l.useLayoutEffect)(() => {
      if (!b2) return;
      if (null !== c2) {
        let a4 = requestAnimationFrame(y2);
        return () => cancelAnimationFrame(a4);
      }
      let a3 = (0, G.default)(y2, I.X);
      return a3(), () => a3.cancel();
    }, [b2, y2, s2, d2, c2]), (0, l.useEffect)(() => (b2 && !p2 ? window.addEventListener("resize", y2) : window.removeEventListener("resize", y2), () => {
      window.removeEventListener("resize", y2);
    }), [y2, b2, p2]);
  }, "j", 0, R], 707720);
  let W = "disable-card-size-animations", D = ["scaleContentToFit", "cardDimensions", "customCardSize"], q = (a2) => (0, b.f)(a2).aspectRatio, H = ({ docSettings: a2 }) => a2.scaleContentToFit && a2.cardDimensions && "fluid" !== a2.cardDimensions, Y = async ({ id: a2, editor: t2, cardFontScale: n2, isTopLayout: e2, docSettingsFromTransaction: i2, viewportScaleFactor: o2, store: r2 }) => {
    if (!t2) return;
    let s2 = (0, M.w)(t2, a2);
    if (!s2) return;
    let l2 = (0, L.Q)(t2, s2.pos);
    if (!l2 || l2.hasAttribute("data-card-virtualized-placeholder")) return;
    let d2 = V({ cardElt: l2, cardFontScale: n2, isTopLayout: e2, docSettingsFromTransaction: i2, viewportScaleFactor: o2, store: r2 });
    d2 !== n2 && t2.chain().updateAttributesAtPos(s2.pos, { fontScale: d2 }).setMeta("scaleContentToFit", true).setMeta("addToHistory", false).run();
  }, U = (0, s.default)(Y, 250, { leading: true }), V = ({ cardElt: a2, cardFontScale: t2, isTopLayout: n2, docSettingsFromTransaction: e2, viewportScaleFactor: i2, store: o2 }) => {
    let s2, l2 = o2.getState(), d2 = (0, g.ja)(l2), m2 = (0, g.UK)(l2), c2 = (0, g.C9)(l2) === w.f.SLIDE_VIEW, b2 = 1, u2 = a2?.querySelector("[data-card-id]"), f2 = a2?.querySelector("[data-card-body]");
    if (!u2 || !f2) return t2 || b2;
    let h2 = K({ docSettingsFromTransaction: e2, zoomLevel: d2, viewportScaleFactor: i2, theme: m2 });
    if (c2) {
      let a3 = q(e2), t3 = u2.clientWidth;
      a3 && t3 && (s2 = t3 / a3);
    }
    if (s2 || (s2 = h2), !s2) return t2 || b2;
    let y2 = (0, k.f)(a2), v2 = Q(a2, n2), A2 = 1.01 * s2;
    if (v2 >= s2 / 1.01 && v2 <= A2) return y2(), t2;
    for (document.body.classList.add(W), b2 += 0.05; b2 > p.h && (b2 = (0, r.default)(b2 - 0.05, 2), u2.style.setProperty("--card-font-scale", b2.toString()), !(Q(a2, n2) <= A2)); ) ;
    return y2(), document.body.classList.remove(W), requestAnimationFrame(() => {
      u2.style.removeProperty("--card-font-scale");
    }), b2;
  }, K = (0, o.default)(function({ docSettingsFromTransaction: a2, zoomLevel: t2, viewportScaleFactor: n2, theme: e2 }) {
    let i2 = q(a2);
    if (i2) return P({ zoomLevel: t2, docSettingsFontSize: a2?.fontSize, defaultContentWidth: a2?.defaultContentWidth, viewportScaleFactor: n2, theme: e2 }) / i2;
  });
  function Q(a2, t2) {
    let n2 = a2.querySelector('[data-layout-item-id="body"]'), e2 = n2?.querySelector("[data-node-view-content]"), i2 = a2.querySelector('[data-layout-item-id="accent"]');
    if (t2 && i2) {
      let a3 = i2.clientHeight, t3 = e2?.clientHeight;
      return t3 ? t3 + a3 : 0;
    }
    return e2?.clientHeight || 0;
  }
  a.s(["t", 0, ({ editor: a2 }) => {
    let o2 = (0, m.Q)(), r2 = (0, d.r)(), s2 = (0, h.f)(), b2 = (0, x.T)(a2?.state.doc), u2 = (({ canvasCards: a3 }) => {
      let i2 = (0, m.g)(g.Gv) ?? false, o3 = (0, m.g)(g.ja), r3 = (0, m.g)(g.xR), s3 = (0, m.g)(g.CM), d2 = (0, n.f)(), { min: c2 } = R(), [b3, u3] = (0, l.useState)(null), [f3, p2] = (0, l.useState)(null);
      return (0, l.useEffect)(() => {
        !a3 && o3 <= c2 && H({ docSettings: { scaleContentToFit: r3.scaleContentToFit, cardDimensions: r3.cardDimensions } }) && (f3 && d2.close(f3), u3(d2({ title: (0, t.jsx)(e.O, { id: "IxUcyZ" }), description: (0, t.jsx)(e.O, { id: "v9rGLj" }), status: "info", position: "top", duration: 3e3, isClosable: true })));
      }, [a3, o3, r3.scaleContentToFit, r3.cardDimensions, c2, d2, f3]), (0, l.useEffect)(() => {
        if (!a3 && b3 && o3 > c2 && H({ docSettings: { scaleContentToFit: r3.scaleContentToFit, cardDimensions: r3.cardDimensions } })) {
          d2.close(b3);
          let a4 = d2({ title: (0, t.jsx)(e.O, { id: "oWpmCA" }), description: "slide" === s3 ? (0, t.jsx)(e.O, { id: "1L8WnT" }) : (0, t.jsx)(e.O, { id: "6R61rL" }), status: "success", position: "top", duration: 3e3, isClosable: true });
          u3(null), p2(a4);
        }
      }, [a3, s3, b3, r3.scaleContentToFit, r3.cardDimensions, c2, d2, o3]), (({ zoomToFit: a4, zoomLevel: t2, minZoomLevel: n2 }) => !a4 || t2 <= n2)({ zoomToFit: i2, zoomLevel: o3, minZoomLevel: c2 });
    })({ canvasCards: b2 }), f2 = (0, l.useCallback)(({ transaction: t2 }) => {
      let n2, e2, r3;
      if (!t2.docChanged || t2.getMeta("scaleContentToFit") || u2 || t2.getMeta("rearrangeCards") || (0, x.T)(t2.doc)) return;
      let l2 = (0, C.S)(t2.doc)?.attrs.settings;
      if (!l2 || !H({ docSettings: l2 })) return;
      let d2 = t2.steps.some((a3) => "attr" in a3 && "settings" === a3.attr), m2 = d2 && (n2 = (0, C.S)(t2.before)?.attrs.settings, D.some((a3) => n2?.[a3] !== l2[a3])), c2 = (e2 = t2.before.firstChild?.attrs.generateInfo?.contentFitRequestId, "string" == typeof (r3 = t2.doc.firstChild?.attrs.generateInfo?.contentFitRequestId) && r3.length > 0 && r3 !== e2 || t2.steps.some((a3) => "attr" in a3 && "generateStatus" === a3.attr && "value" in a3 && "done" === a3.value));
      if ((0, F.N)(t2) && !m2 && !c2) return;
      if (d2 || (0, F.o)(t2) || c2) {
        let n3 = (0, i.findChildrenInRange)(t2.doc, { from: 0, to: t2.doc.lastChild.nodeSize }, S.U);
        requestAnimationFrame(() => {
          a2?.isDestroyed || n3.forEach(({ node: t3 }) => {
            Y({ id: t3.attrs.id, editor: a2, cardFontScale: t3.attrs.fontScale, isTopLayout: "top" === t3.attrs.layout, docSettingsFromTransaction: l2, viewportScaleFactor: s2, store: o2 });
          });
        });
        return;
      }
      let b3 = (0, T.f)(t2, S.U);
      b3.length && b3.forEach(({ node: t3 }) => {
        U({ id: t3.attrs.id, editor: a2, cardFontScale: t3.attrs.fontScale, isTopLayout: "top" === t3.attrs.layout, docSettingsFromTransaction: l2, viewportScaleFactor: s2, store: o2 });
      });
    }, [a2, o2, s2, u2]);
    return (0, l.useEffect)(() => {
      if (a2) return a2.on("update", f2), () => {
        a2.off("update", f2);
      };
    }, [a2, f2]), (0, l.useEffect)(() => {
      if (a2 && !r2 && !b2) return c.T.on(c.X.CARD_VIRTUALIZED_MOUNT, ({ cardId: t2, scaleImmediately: n2 }) => {
        let e2 = (0, M.w)(a2, t2);
        if (!e2) return;
        let i2 = o2.getState(), r3 = (0, g.xR)(i2);
        if (!r3 || u2 || !H({ docSettings: r3 })) return;
        let l2 = () => {
          Y({ id: t2, editor: a2, cardFontScale: e2.node.attrs.fontScale, isTopLayout: "top" === e2.node.attrs.layout, docSettingsFromTransaction: r3, viewportScaleFactor: s2, store: o2 });
        };
        n2 ? l2() : requestAnimationFrame(l2);
      });
    }, [a2, r2, b2, u2, o2, s2]), null;
  }, "m", 0, ({ editor: a2, store: t2, viewportScaleFactor: n2 }) => {
    if ((0, x.T)(a2.state.doc)) return;
    let e2 = t2.getState(), o2 = (0, g.xR)(e2);
    if (!o2) return;
    let r2 = (0, g.Gv)(e2) ?? false, s2 = (0, g.ja)(e2), { min: l2 } = f((0, g.ou)(e2));
    !(({ zoomToFit: a3, zoomLevel: t3, minZoomLevel: n3 }) => !a3 || t3 <= n3)({ zoomToFit: r2, zoomLevel: s2, minZoomLevel: l2 }) && H({ docSettings: o2 }) && requestAnimationFrame(() => {
      let e3 = (0, i.findChildrenInRange)(a2.state.doc, { from: 0, to: a2.state.doc.content.size }, S.U).filter(({ node: a3 }) => !a3.attrs.fontScale);
      e3.length > 0 && e3.forEach(({ node: e4 }) => {
        Y({ id: e4.attrs.id, editor: a2, cardFontScale: e4.attrs.fontScale, isTopLayout: "top" === e4.attrs.layout, docSettingsFromTransaction: o2, viewportScaleFactor: n2, store: t2 });
      });
    });
  }], 480850);
}]);
