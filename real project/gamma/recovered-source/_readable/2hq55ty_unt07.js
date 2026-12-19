;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "2e0aab39-39d3-0645-6ebb-ca14299d3a49");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 257140, (e, t, a) => {
  t.exports = function(e2) {
    return null == e2;
  };
}, 913369, (e) => {
  "use strict";
  e.s(["f", 0, "setSelectionOrigin"]);
}, 131339, (e) => {
  "use strict";
  var t = e.i(755453), a = e.i(257140), i = e.i(175863), r = e.i(418755), n = e.i(551880), l = e.i(615393), d = e.i(353865), o = e.i(85547);
  let s = t.Extension.create({ name: "cardCollapse", addKeyboardShortcuts: () => ({ Escape: ({ editor: e2 }) => {
    let a2 = (0, r.R)();
    if ((0, n.C9)(a2.getState()) === l.f.SLIDE_VIEW) return false;
    let { selection: i2 } = e2.state;
    if (!i2.empty) return false;
    let s2 = (0, t.findParentNode)(d.U)(i2);
    return !(!s2 || !(s2.depth > o.g) || c(s2.node)) && (f(s2.node.attrs.id, true), true);
  } }), addProseMirrorPlugins: () => [new i.x({ key: new i.p("cardCollapse"), appendTransaction: (e2, a2, r2) => {
    if (r2.selection.eq(a2.selection) || !r2.selection.empty) return;
    let n2 = (0, t.findParentNode)(d.U)(r2.selection);
    if (!n2) return;
    let { node: l2, pos: o2 } = n2;
    if (c(l2)) try {
      let { tr: e3 } = r2, t2 = i.C.create(e3.doc, o2);
      if (!t2) return;
      return e3.setSelection(t2);
    } catch (e3) {
      console.error("Error moving selection out of collapsed card", { node: l2, pos: o2 }, e3);
    }
  } })] }), c = (e2) => {
    let t2 = "string" == typeof e2 ? e2 : e2?.attrs?.id;
    if (!t2) return;
    let a2 = (0, r.R)().getState();
    return (0, n.C0)(t2)(a2);
  }, f = (e2, t2) => {
    if ((0, a.default)(e2)) return void console.error("[setCardCollapsed] Input is unexpectedly not string | string[]: ", e2);
    let i2 = Array.isArray(e2) ? e2 : [e2], l2 = (0, r.R)();
    (1 !== i2.length || (0, n.C0)(i2[0])(l2.getState()) !== t2) && l2.dispatch((0, n.t3)({ cardIds: i2, isCollapsed: t2 }));
  };
  e.s(["C", 0, s, "t", 0, (e2) => {
    let t2 = [];
    e2.state.doc.descendants((e3) => {
      if (!(0, d.U)(e3)) return;
      let { id: a2 } = e3.attrs;
      t2.push(a2);
    }), f(t2, false);
  }, "d", 0, (e2) => {
    let t2 = (0, r.R)();
    void 0 === t2.getState().TipTap.memoState.expandedCards[e2] && t2.dispatch((0, n.t3)({ cardIds: [e2], isCollapsed: false }));
  }, "j", 0, c, "X", 0, f, "c", 0, (e2, t2) => {
    let a2 = [], i2 = [];
    e2.descendants((e3, t3, r2) => {
      if (!(0, d.U)(e3)) return;
      let { id: n2 } = e3.attrs;
      r2 && "document" === r2.type.name ? a2.push(n2) : i2.push(n2);
    }), t2((0, n.t3)({ cardIds: a2, isCollapsed: false })), t2((0, n.t3)({ cardIds: i2, isCollapsed: true }));
  }]);
}, 398358, 49391, 503108, 331880, (e) => {
  "use strict";
  var t = e.i(175863), a = e.i(576826), i = e.i(338538), r = e.i(494949), n = e.i(607400);
  let l = (e2) => {
    let t2 = null;
    return e2.forEach((e3, a2) => {
      !t2 && "image" === e3.type.name && e3.attrs.background && (t2 = { node: e3, offset: a2 });
    }), t2;
  }, d = /* @__PURE__ */ new Set(["cardImageItem", "cardCodeItem", "cardLayoutItem", "cardAccentLayoutItem"]), o = (e2) => null !== e2.firstChild && !d.has(e2.firstChild.type.name), s = (e2) => !!(e2.attrs.src || e2.attrs.tempUrl) && !e2.attrs.showPlaceholder, c = { src: null, showPlaceholder: true, background: true };
  e.s(["F", 0, c, "b", 0, o, "h", 0, (e2) => !(0, r.E)(e2), "P", 0, (e2, t2, a2) => {
    let i2 = e2.doc.nodeAt(t2);
    if (!i2 || "card" !== i2.type.name || !o(i2)) return null;
    let r2 = () => i2.type.schema.nodes.image.create(a2 ? { ...a2, background: true } : c), n2 = l(i2);
    if (n2) {
      let i3 = t2 + 1 + n2.offset;
      return a2 && !s(n2.node) && e2.replaceWith(i3, i3 + n2.node.nodeSize, r2()), i3;
    }
    return e2.insert(t2 + 1, r2()), t2 + 1;
  }, "Y", 0, l, "l", 0, s, "c", 0, (e2) => e2.selection instanceof t.C && "image" === e2.selection.node.type.name && true === e2.selection.node.attrs.background && "card" === e2.selection.$from.parent.type.name, "T", 0, (e2, t2) => {
    let a2 = e2.doc.nodeAt(t2);
    if (!a2 || "card" !== a2.type.name) return false;
    let i2 = l(a2);
    if (!i2) return false;
    let r2 = t2 + 1 + i2.offset, d2 = r2 + i2.node.nodeSize, o2 = a2.childCount - (a2.lastChild?.type.name === "cardNotes");
    if (s(i2.node)) e2.replaceWith(r2, d2, a2.type.schema.nodes.image.create(c));
    else if (1 === o2) {
      let t3 = a2.type.schema.nodeFromJSON((0, n.Y)(e2.doc));
      e2.replaceWith(r2, d2, t3.content);
    } else e2.delete(r2, d2);
    return true;
  }], 49391);
  var f = e.i(75524), h = e.i(854861);
  let p = (e2, t2, a2, r2, n2) => {
    let l2 = t2.doc.nodeAt(a2);
    if (l2?.type.name !== "card") return false;
    let d2 = l2.attrs, o2 = (0, h.D)(r2);
    if ((0, h.Q)(t2, a2, e2.schema, o2), r2 === d2.layout) return true;
    t2.setNodeAttribute(a2, "layout", r2);
    let { accent: s2 } = (0, h.n)(t2, a2);
    if (n2 && s2 && s2.node.attrs.background.type === i.v.NONE) {
      let e3 = n2();
      e3 && (t2.setNodeAttribute(s2.pos, "background", e3), s2 = (0, h.n)(t2, a2).accent);
    }
    if ("behind" === r2 && s2) {
      let e3 = s2.node.attrs.background;
      e3 && !e3.mask && t2.setNodeAttribute(s2.pos, "background", { ...e3, mask: { effect: "none" } });
    }
    let { layoutTemplateColumns: c2 } = l2.attrs, f2 = d2.layout;
    return c2 && ("left" === f2 && "right" === r2 || "right" === f2 && "left" === r2) && t2.setNodeAttribute(a2, "layoutTemplateColumns", c2.split(" ").reverse().join(" ")), true;
  };
  e.s(["h", 0, (e2, t2, a2) => {
    let i2 = e2.doc.nodeAt(t2);
    if (!i2 || "card" !== i2.type.name || "grid" !== (0, f.l)(i2)) return false;
    let r2 = e2.doc.nodeAt(a2);
    if (!r2 || "image" !== r2.type.name || a2 <= t2 || a2 >= t2 + i2.nodeSize) return false;
    let n2 = r2.type.create({ ...r2.attrs, background: true, fill: null, resize: null, horizontalAlign: null });
    1 === e2.doc.resolve(a2).parent.childCount ? e2.replaceWith(a2, a2 + r2.nodeSize, e2.doc.type.schema.nodes.paragraph.create()) : e2.delete(a2, a2 + r2.nodeSize);
    let d2 = e2.doc.nodeAt(t2);
    if (!d2) return false;
    let o2 = l(d2);
    if (o2) {
      let a3 = t2 + 1 + o2.offset;
      e2.replaceWith(a3, a3 + o2.node.nodeSize, n2);
    } else e2.insert(t2 + 1, n2);
    return true;
  }, "O", 0, p], 503108);
  var u = e.i(647031);
  let m = (e2) => "cardNotes" === e2.type.name;
  e.s(["Z", 0, (e2, t2) => {
    let i2 = e2.state.doc.nodeAt(t2);
    if (!i2 || i2.lastChild?.type.name === "cardNotes") return;
    let r2 = t2 + i2.nodeSize - 1, n2 = { type: "cardNotes", content: [{ type: "paragraph" }] };
    i2.firstChild && (0, f.e)(i2.firstChild) || (0, a.T)(e2.state.doc) ? e2.chain().insertContentAt({ from: r2, to: r2 }, n2, { updateSelection: false }).noUndo().run() : e2.chain().command(({ tr: a2 }) => {
      p(e2, a2, t2, "blank");
      let i3 = a2.mapping.map(r2);
      return a2.insert(i3, e2.schema.nodeFromJSON(n2)), true;
    }).noUndo().run();
  }, "g", 0, (e2) => {
    let t2 = null;
    return e2.nodeAfter.descendants((a2, i2) => !m(a2) || (t2 = { node: a2, pos: i2 + e2.pos + 1 }, false)), t2;
  }, "U", 0, (e2) => null !== e2.lastChild && m(e2.lastChild), "b", 0, (e2) => !e2.isDestroyed && "cardNotes" == e2.schema.topNodeType.name, "u", 0, (e2) => "cardNotes" === e2.doc.type.name, "j", 0, m, "x", 0, (e2) => {
    if (0 === e2.childCount) return true;
    let t2 = false;
    return e2.content.nodesBetween(0, e2.content.size, (e3) => !e3.isAtom || !!e3.isText || (t2 = true, false)), 0 === e2.textContent.trim().length && !t2;
  }, "c", 0, (e2, a2) => {
    let i2 = (0, u.o)(e2.doc, a2);
    if (!i2 || !i2.pos) return false;
    let r2 = e2.doc.resolve(i2.pos).pos, n2 = r2 + i2.node.nodeSize, { selection: l2 } = e2, d2 = l2 instanceof t.k ? l2.to < n2 : l2.to <= n2;
    return l2.from >= r2 && d2;
  }], 398358);
  var g = e.i(583833);
  e.s(["f", () => g.ut], 331880);
}, 647031, (e) => {
  "use strict";
  var t = e.i(755453), a = e.i(175863), i = e.i(615505), r = e.i(101904), n = e.i(418755);
  e.i(254884);
  var l = e.i(753801), d = e.i(913369), o = e.i(49202), s = e.i(551880), c = e.i(977581), f = e.i(379457), h = e.i(131339), p = e.i(85547), u = e.i(75524), m = e.i(353865), g = e.i(615393), y = e.i(576826);
  let C = /* @__PURE__ */ new WeakMap(), X = (e2, t2) => {
    if (Number.isInteger(t2) && !(t2 < 0) && !(t2 > e2.content.size)) try {
      let a2 = (e3, t3) => (0, m.U)(e3) && t3 === p.g, i2 = e2.resolve(t2), r2 = e2.nodeAt(t2);
      if (r2 && a2(r2, i2.depth + 1)) return { node: r2, pos: t2 };
      return (0, c.$)(i2, a2);
    } catch (e3) {
      console.error("[findTopCardNodeParent] error", e3);
      return;
    }
  }, _ = ({ pos: e2, editor: t2 }) => {
    let a2 = (0, c.i)(t2.state.doc.resolve(e2), m.U).map((e3) => e3.node.attrs.id);
    (0, h.X)(a2, false);
  }, W = (e2, t2) => {
    if (!(e2.view instanceof i.j) || !(0, y.T)(e2.state.doc)) return false;
    let { doc: r2, selection: n2 } = e2.state, l2 = (0, u.P)(r2, t2);
    return !!l2 && (n2 instanceof a.C && n2.from === l2.pos || (e2.view.dispatch(e2.state.tr.setSelection(a.C.create(r2, l2.pos)).setMeta(d.f, "editor")), true));
  }, b = async ({ cardId: e2, pos: t2, editor: r2, cardEl: n2, isNested: o2 = false, origin: s2 = "editor", placeCaret: c2 = true, isCurrent: f2 }) => {
    n2 ? ((0, h.X)(e2, false), _({ pos: t2, editor: r2 }), await (0, l.b)("editor").scrollElementIntoView({ element: n2, delay: o2 ? p.A : 0, isCurrent: f2 }), f2 && !f2() || r2.view instanceof i.j && c2 && r2.commands.command(({ tr: e3 }) => (e3.setSelection(a.e.near(r2.state.doc.resolve(t2))).setMeta(d.f, s2), true))) : console.error("[scrollToCard] no cardEl specified");
  }, S = ({ cardId: e2, editor: t2, attempt: a2 = 0, selectCard: i2 = false, generation: d2 }) => {
    if (0 === a2 && e2 && (0, r.Q)({ name: "goToCard", cardId: e2, selectCard: i2 })) return;
    if (0 === a2) d2 = (C.get(t2) ?? 0) + 1, C.set(t2, d2);
    else if (d2 !== C.get(t2)) return;
    if (!e2 || t2.isDestroyed) return;
    let c2 = (0, n.R)();
    if ((0, s.C9)(c2.getState()) === g.f.SLIDE_VIEW) return void t2.commands.spotlightCardById(e2);
    let f2 = i2 && W(t2, e2), h2 = (0, u.w)(t2, e2), m2 = h2 ? X(t2.state.doc, h2.pos)?.node.attrs.id : void 0, y2 = t2.view.dom ?? document, _2 = y2.querySelector(`[data-card-id="${e2}"]`);
    if (!_2) {
      if (0 === a2 && m2) {
        let e3 = y2.querySelector(`[data-card-virtualized-placeholder="${m2}"]`);
        e3 && (0, l.b)("editor").scrollElementIntoView({ element: e3, behavior: "auto", sync: true });
      }
      if (a2 < 8) {
        let r2 = () => requestAnimationFrame(() => S({ cardId: e2, editor: t2, attempt: a2 + 1, selectCard: i2, generation: d2 }));
        if (!m2) return void r2();
        let n2 = false, l2 = () => {
          n2 || (n2 = true, s2(), window.clearTimeout(c3), r2());
        }, s2 = o.T.on(o.X.CARD_VIRTUALIZED_MOUNT, ({ cardId: e3 }) => {
          e3 === m2 && l2();
        }), c3 = window.setTimeout(l2, 250);
        o.T.emit(o.X.FORCE_RENDER_CARD, { cardId: m2 });
      }
      return;
    }
    let { pos: w } = (0, u.w)(t2, e2) || {};
    if (!w) return;
    let T = t2.state.doc.resolve(w).depth > p.g;
    b({ cardId: e2, pos: w, editor: t2, cardEl: _2, isNested: T, placeCaret: !f2, isCurrent: () => !t2.isDestroyed && C.get(t2) === d2 });
  };
  e.s(["F", 0, 250, "m", 0, (e2, t2, a2) => {
    let i2, r2, n2 = t2.target;
    if (n2.closest(`.${p.B}`) && !n2.closest("[data-outside-card-body]") || a2 && (i2 = a2, !e2.state.schema.nodes.card.validContent(i2.content))) return null;
    let l2 = n2.closest(`.${p.N}`);
    if (!l2) return { pos: e2.state.doc.content.size - 1 };
    let d2 = l2.querySelector(`.${p.B}`), o2 = d2?.getBoundingClientRect();
    if (!o2) return null;
    let { doc: s2 } = e2.state;
    try {
      let t3 = e2.posAtDOM(l2, 0);
      if (-1 === t3) return null;
      let a3 = (0, c.i)(s2.resolve(t3), m.U);
      if (0 === a3.length) return null;
      r2 = a3[a3.length - 1];
    } catch (e3) {
      return console.error("(caught) [checkBetweenCardsDropTarget] error finding parent node:", e3), null;
    }
    let { node: h2, pos: u2 } = r2;
    if (!u2 || !h2) return null;
    let [g2] = (0, f.s)(d2), y2 = g2 + o2.top, C2 = g2 + o2.bottom, X2 = g2 + t2.clientY;
    return X2 < y2 ? { pos: u2 } : X2 > C2 ? { pos: u2 + h2.nodeSize } : null;
  }, "p", 0, (e2, t2, a2) => {
    let i2 = X(e2, t2);
    if (!i2) return null;
    let r2 = e2.resolve(i2.pos), n2 = r2.index() + ("down" === a2 ? 1 : -1), l2 = r2.parent.maybeChild(n2);
    return l2 && (0, m.U)(l2) ? { node: l2, pos: r2.posAtIndex(n2) } : null;
  }, "Q", 0, (e2, t2) => {
    let a2 = (0, c.K)(e2, (e3) => "cardLayoutItem" === e3.type.name);
    return a2.length > 0 ? { node: a2[0].node, pos: t2 + a2[0].pos + 1 } : { node: e2, pos: t2 };
  }, "i", 0, (e2, a2, i2) => {
    let r2 = (e3) => {
      let t2 = (0, m.U)(e3), a3 = "boolean" != typeof i2 || (0, h.j)(e3) === i2;
      return t2 && a3;
    }, n2 = e2.state.doc.nodeAt(a2), l2 = e2.state.doc.resolve(a2);
    return n2 && r2(n2) ? { node: n2, pos: a2, start: l2.start, depth: l2.depth } : (0, t.findParentNodeClosestToPos)(e2.state.doc.resolve(a2), r2);
  }, "o", 0, X, "I", 0, S, "s", 0, _, "t", 0, (e2, t2) => {
    let a2 = e2.view.dom ?? document, i2 = a2.querySelector(`[data-card-id="${t2}"]`) ?? a2.querySelector(`[data-card-virtualized-placeholder="${t2}"]`);
    i2 && (0, l.b)("editor").scrollElementIntoView({ element: i2 });
  }, "W", 0, W]);
}, 494949, (e) => {
  "use strict";
  var t = e.i(308822), a = e.i(854861), i = e.i(75524), r = e.i(977581);
  let n = { gridStyle: "flexible", spacing: "divider" }, l = /* @__PURE__ */ new Set(["cardImageItem", "cardCodeItem", "cardFreeformItem"]), d = (e2) => !!e2.type.spec.group?.split(" ").includes("positionedBox"), o = (e2) => "image" === e2.type.name && !!e2.attrs.background, s = (e2) => "cardNotes" === e2.type.name || o(e2) || d(e2), c = (e2) => l.has(((e3) => {
    for (let t2 = 0; t2 < e3.childCount; t2++) {
      let a2 = e3.child(t2);
      if (!s(a2)) return a2;
    }
    return null;
  })(e2)?.type.name ?? ""), f = (e2) => {
    let t2 = false;
    return e2.forEach((e3) => {
      "grid" === e3.type.name && (t2 = true);
    }), t2;
  }, h = (e2, t2) => {
    if (!e2.nodes.gridItem.validContent(t2)) return null;
    let a2 = e2.nodes.gridItem.create({ options: {} }, t2);
    return e2.nodes.grid.create({ options: n }, a2);
  };
  e.s(["c", 0, "rootGridNormalize", "V", 0, n, "F", 0, (e2, i2) => {
    let r2 = [], n2 = [], l2 = false, d2 = -1, o2 = -1, c2 = true, f2 = false, p = -1;
    if (e2.forEach((e3) => {
      if (p += 1, s(e3)) return void n2.push(e3);
      if ("cardLayoutItem" === e3.type.name || "cardAccentLayoutItem" === e3.type.name) {
        if (!(0, a.E)(e3)) {
          l2 = true;
          return;
        }
        0 === r2.length && e3.content.size > 0 && n2.push("grid"), e3.forEach((e4) => r2.push(e4)), f2 = true, -1 === d2 && (d2 = p), o2 = p + 1;
        return;
      }
      0 === r2.length && n2.push("grid"), r2.push(e3), -1 === d2 ? d2 = p : o2 !== p && (c2 = false), o2 = p + 1;
    }), l2) return { skip: "accent" };
    if (0 === r2.length) return { skip: "no-flow-content" };
    if (r2.every((e3) => "freeformBlock" === e3.type.name)) return { skip: "freeform-only" };
    if (r2.some((e3) => "card" === e3.type.name)) return { skip: "nested-card" };
    let u = h(i2, t.y.from(r2));
    if (!u) return { skip: "invalid-cell-content" };
    let m = t.y.from(n2.map((e3) => "grid" === e3 ? u : e3));
    return e2.type.validContent(m) ? { content: m, wrapRange: c2 && !f2 ? { startIndex: d2, endIndex: o2 } : void 0 } : { skip: "invalid-cell-content" };
  }, "n", 0, (e2) => {
    let a2 = e2.nodes.paragraph.createAndFill();
    return a2 ? h(e2, t.y.from(a2)) : null;
  }, "P", 0, f, "G", 0, o, "l", 0, (e2) => {
    if ("card" !== e2.type.name || 1 !== e2.childCount) return false;
    let t2 = e2.firstChild;
    if (t2.isTextblock) return (0, r.z)(t2);
    if ("grid" !== t2.type.name || 1 !== t2.childCount) return false;
    let a2 = t2.firstChild, i2 = a2?.firstChild;
    return a2?.type.name === "gridItem" && 1 === a2.childCount && i2?.type.name === "heading" && 1 === i2.attrs.level && (0, r.z)(i2);
  }, "E", 0, c, "j", 0, d, "U", 0, (e2, t2) => "document" === e2.resolve(t2).parent.type.name, "h", 0, (e2, t2) => {
    if (c(e2)) return null;
    if ("grid" !== (0, i.l)(e2)) return "flat-card";
    let a2 = (0, i.P)(t2, e2.attrs.id);
    return a2 ? "grid" === (0, i.l)(a2.node) || f(a2.node) ? null : "became-card-grid" : null;
  }, "H", 0, (e2, t2) => {
    let a2 = 0;
    for (let i2 = 0; i2 < t2; i2++) a2 += e2.child(i2).nodeSize;
    return a2;
  }]);
}, 607400, 368740, (e) => {
  "use strict";
  var t = e.i(408122), a = e.i(275316), i = e.i(418755), r = e.i(551880);
  let n = ["basic", "imageCards", "cardLayouts", "images", "collections", "charts", "pyramid", "data", "embeds", "progressiveDisclosure", "calls-to-action", "misc"], l = { default: n, modal: n, placeholder: ["cardPlaceholder"] }, d = (e2) => l[e2].map((e3) => [{ id: "basic", name: () => t.X._({ id: "0wJVK-" }), templateIds: ["blankCard", "titleWith2ColumnImageLeft", "titleWith2ColumnImageRight", "titleWith2ColumnContent", "titleWith2ColumnContentAndHeadings", "titleWith3ColumnContent", "titleWith3ColumnContentAndHeadings", "titleWith4ColumnContent", "titleWithBullets", "titleWithBulletsAndImage"] }, { id: "cardLayouts", name: () => t.X._({ id: "yU0QVO" }), templateIds: ["accentLeft", "accentRight", "accentTop", "accentRightFit", "accentLeftFit"] }, { id: "images", name: () => t.X._({ id: "an5hVd" }), templateIds: ["titleWith2ImageColumns", "titleWith3ImageColumns", "titleWith4ImageColumns", "titleWith3ImagesWithText", "imageGallery", "titleWithTeamPhotos"] }, { id: "collections", name: () => t.X._({ id: "MISW12" }), templateIds: ["titleWithTextBoxes", "titleWithTimeline", "titleWithLargeBulletList", "titleWithIconsWithText", "titleWithSmallIconsAndText", "titleWithArrows"] }, { id: "data", name: () => t.X._({ id: "-60MiA" }), templateIds: ["titleWithColumnChart", "titleWithBarChart", "titleWithLineChart", "titleWithPieChart", "titleWithDonutChart", "titleWithStats", "barStatsWithText", "titleWithCircleStats", "titleWith3RowTable"] }, { id: "embeds", name: () => t.X._({ id: "aTofd0" }), templateIds: ["titleWithYouTubeEmbed", "titleWithWebpageEmbed"] }, { id: "progressiveDisclosure", name: () => t.X._({ id: "rd7L5e" }), templateIds: ["titleWith3NestedCards", "titleWith3Toggles"] }, { id: "pyramid", name: () => t.X._({ id: "96Rp0u" }), templateIds: ["funnelWithText", "steppedPyramidWithText", "pyramidWithTitleAndTextOutside", "leftSteppedPyramidWithTitleAndTextOutside"] }, { id: "calls-to-action", name: () => t.X._({ id: "gm-qKB" }), templateIds: ["titleWithContentAndButton"] }, { id: "misc", name: () => t.X._({ id: "RDie0n" }), templateIds: ["titleCard", "titleWithGif", "titleWithDiagram"] }, { id: "cardPlaceholder", name: () => t.X._({ id: "hx1ePY" }), templateIds: ["titleWith2ColumnImageLeft", "titleWith2ColumnContent", "accentRight", "titleWith3ImageColumns"] }, { id: "imageCards", name: () => t.X._({ id: "RcBhxZ" }), templateIds: ["blankImageCard"], description: () => t.X._({ id: "Aowx3f" }) }].find((t2) => t2.id === e3)).filter((e3) => !!e3);
  e.s(["f", 0, d], 368740);
  var o = e.i(576281), s = e.i(576826);
  let c = () => {
    let e2 = () => t.X._({ id: "6MDj8K" });
    return { blankCard: { id: "blankCard", createdBy: null, name: () => t.X._({ id: "KSfwB6" }), description: () => t.X._({ id: "wnQIwa" }), jsonContent: o.f.card([o.f.heading()]), keywords: ["blank"] }, titleWithBullets: { id: "titleWithBullets", name: () => t.X._({ id: "jzSy62" }), createdBy: null, description: () => t.X._({ id: "pw8P6j" }), jsonContent: o.f.card([o.f.heading(), o.f.bullet(), o.f.bullet(), o.f.bullet(), o.f.bullet()]), keywords: ["heading", "bullets"] }, titleWithBulletsAndImage: { id: "titleWithBulletsAndImage", name: () => t.X._({ id: "ciw_iY" }), createdBy: null, description: () => t.X._({ id: "InZf4q" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.bullet(), o.f.bullet(), o.f.bullet(), o.f.bullet()], [o.f.mediaPlaceholder()]])]), keywords: ["heading", "bullets"] }, titleWith2ColumnContent: { id: "titleWith2ColumnContent", createdBy: null, name: () => t.X._({ id: "uVQ8y8" }), description: () => t.X._({ id: "Tt5U2e" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.paragraph(e2())], [o.f.paragraph(e2())]])]), keywords: ["title", "2 column", "split", "paragraph"] }, titleWith2ColumnContentAndHeadings: { id: "titleWith2ColumnContentAndHeadings", createdBy: null, name: () => t.X._({ id: "_ESRO3" }), description: () => t.X._({ id: "-sxkZt" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.h3(), o.f.paragraph(e2())], [o.f.h3(), o.f.paragraph(e2())]])]), keywords: ["title", "2 column", "split", "paragraph"] }, titleWith3ColumnContent: { id: "titleWith3ColumnContent", createdBy: null, name: () => t.X._({ id: "YmAqYT" }), description: () => t.X._({ id: "9KorCf" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.paragraph(e2())], [o.f.paragraph(e2())], [o.f.paragraph(e2())]])]), keywords: ["heading", "3 column", "paragraph"] }, titleWith3ColumnContentAndHeadings: { id: "titleWith3ColumnContentAndHeadings", createdBy: null, name: () => t.X._({ id: "3tQQ39" }), description: () => t.X._({ id: "XHOsdO" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.h4(), o.f.paragraph(e2())], [o.f.h4(), o.f.paragraph(e2())], [o.f.h4(), o.f.paragraph(e2())]])]), keywords: ["heading", "3 column", "paragraph"] }, titleWith4ColumnContent: { id: "titleWith4ColumnContent", createdBy: null, name: () => t.X._({ id: "-a_yD6" }), description: () => t.X._({ id: "swnYA3" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.paragraph(e2())], [o.f.paragraph(e2())], [o.f.paragraph(e2())], [o.f.paragraph(e2())]])]), keywords: ["heading", "4 column", "paragraph"] }, titleWith2ColumnImageLeft: { id: "titleWith2ColumnImageLeft", createdBy: null, name: () => t.X._({ id: "6edF_U" }), description: () => t.X._({ id: "dkFOpU" }), jsonContent: o.f.card([o.f.columns([[o.f.mediaPlaceholder()], [o.f.heading(), o.f.paragraph(e2())]], { cellAttrs: { verticalAlign: "center" } })]), keywords: ["title", "2 column", "image", "left"] }, titleWith2ColumnImageRight: { id: "titleWith2ColumnImageRight", createdBy: null, name: () => t.X._({ id: "afp0nb" }), description: () => t.X._({ id: "fpWasJ" }), jsonContent: o.f.card([o.f.columns([[o.f.heading(), o.f.paragraph(e2())], [o.f.mediaPlaceholder()]], { cellAttrs: { verticalAlign: "center" } })]), keywords: ["title", "2 column", "image", "right"] }, blankImageCard: { id: "blankImageCard", createdBy: null, name: () => t.X._({ id: "y1A5CS" }), description: () => t.X._({ id: "z5Dejt" }), jsonContent: o.f.card(null, void 0, void 0, { image: {} }), keywords: ["image", "blank"] }, titleWith2ImageColumns: { id: "titleWith2ImageColumns", createdBy: null, name: () => t.X._({ id: "oVMU3f" }), description: () => t.X._({ id: "qViipR" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.mediaPlaceholder(), o.f.h3(), o.f.paragraph(e2())], [o.f.mediaPlaceholder(), o.f.h3(), o.f.paragraph(e2())]])]), keywords: ["heading", "2 column", "image"] }, titleWith3ImageColumns: { id: "titleWith3ImageColumns", createdBy: null, name: () => t.X._({ id: "ZjjVJt" }), description: () => t.X._({ id: "IXnzuY" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())], [o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())], [o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())]])]), keywords: ["heading", "3 column", "paragraph", "image"] }, titleWith4ImageColumns: { id: "titleWith4ImageColumns", createdBy: null, name: () => t.X._({ id: "Re1S-b" }), description: () => t.X._({ id: "ZDTrF-" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())], [o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())], [o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())], [o.f.mediaPlaceholder(), o.f.h4(), o.f.paragraph(e2())]])]), keywords: ["heading", "4 column", "image"] }, titleWith3ImagesWithText: { id: "titleWith3ImagesWithText", createdBy: null, name: () => t.X._({ id: "cDxTeG" }), description: () => t.X._({ id: "yuJzE4" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("imagesText", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { cellSize: 10, shapeSize: "full", horizontalAlign: "left", imageShape: "square" } })]), keywords: ["heading", "image", "layout"] }, imageGallery: { id: "imageGallery", createdBy: null, name: () => t.X._({ id: "Oho0T7" }), description: () => t.X._({ id: "RyMKs6" }), jsonContent: o.f.card([o.f.heading(), o.f.gallery([o.f.mediaPlaceholder({ source: "image.custom" }), o.f.mediaPlaceholder({ source: "image.custom" }), o.f.mediaPlaceholder({ source: "image.custom" })])]), keywords: ["heading", "gallery", "image"] }, titleWithTeamPhotos: { id: "titleWithTeamPhotos", createdBy: null, name: () => t.X._({ id: "-kQMBP" }), description: () => t.X._({ id: "tmXupL" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("imagesText", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "6YtxFj" })), o.f.paragraph(t.X._({ id: "GDvlUT" })), o.f.paragraph(t.X._({ id: "Nu4oKW" }), { fontSize: "sm" })]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "6YtxFj" })), o.f.paragraph(t.X._({ id: "GDvlUT" })), o.f.paragraph(t.X._({ id: "Nu4oKW" }), { fontSize: "sm" })]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "6YtxFj" })), o.f.paragraph(t.X._({ id: "GDvlUT" })), o.f.paragraph(t.X._({ id: "Nu4oKW" }), { fontSize: "sm" })])], { options: { cellSize: 10, shapeSize: "full", horizontalAlign: "center", imageShape: "circle" } })]), keywords: ["heading", "image", "team"] }, accentRight: { id: "accentRight", createdBy: null, name: () => t.X._({ id: "Czo70-" }), description: () => t.X._({ id: "g6I6Zj" }), jsonContent: o.f.card([o.f.heading(), o.f.paragraph(e2())], { layout: "right" }), keywords: ["accent"] }, accentRightFit: { id: "accentRightFit", createdBy: null, name: () => t.X._({ id: "1BvkHE" }), description: () => t.X._({ id: "vwImoa" }), jsonContent: o.f.card([o.f.heading(), o.f.paragraph(e2())], { layout: "right" }, { fitType: "fit" }), keywords: ["accent"] }, accentLeft: { id: "accentLeft", createdBy: null, name: () => t.X._({ id: "5HMSY5" }), description: () => t.X._({ id: "in2KkU" }), jsonContent: o.f.card([o.f.heading(), o.f.paragraph(e2())], { layout: "left" }), keywords: ["accent"] }, accentLeftFit: { id: "accentLeftFit", createdBy: null, name: () => t.X._({ id: "bGTdlK" }), description: () => t.X._({ id: "1UbvST" }), jsonContent: o.f.card([o.f.heading(), o.f.paragraph(e2())], { layout: "left" }, { fitType: "fit" }), keywords: ["accent"] }, accentTop: { id: "accentTop", createdBy: null, name: () => t.X._({ id: "BUdX7X" }), description: () => t.X._({ id: "efjy3Q" }), jsonContent: o.f.card([o.f.heading(), o.f.paragraph(e2())], { layout: "top" }), keywords: ["accent"] }, titleWith3NestedCards: { id: "titleWith3NestedCards", createdBy: null, name: () => "slide" === (0, r.CM)((0, i.R)().getState()) ? t.X._({ id: "o42kNS" }) : t.X._({ id: "cztJTP" }), description: () => "slide" === (0, r.CM)((0, i.R)().getState()) ? t.X._({ id: "1T6VEl" }) : t.X._({ id: "pkRqqB" }), jsonContent: o.f.card([o.f.heading(), o.f.card([o.f.heading(), o.f.paragraph()]), o.f.card([o.f.heading(), o.f.paragraph()]), o.f.card([o.f.heading(), o.f.paragraph()])]), keywords: ["heading", "nested", "card"] }, titleWith3Toggles: { id: "titleWith3Toggles", createdBy: null, name: () => t.X._({ id: "Sf3ASu" }), description: () => t.X._({ id: "qSjjBi" }), jsonContent: o.f.card([o.f.heading(), o.f.toggle([o.f.paragraph(e2())]), o.f.toggle([o.f.paragraph(e2())]), o.f.toggle([o.f.paragraph(e2())])]), keywords: ["heading", "toggle"] }, titleWithTimeline: { id: "titleWithTimeline", createdBy: null, name: () => t.X._({ id: "cklVjM" }), description: () => t.X._({ id: "itM1S8" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("timeline", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { orientation: "vertical", twoSided: false } })]), keywords: ["heading", "timeline"] }, titleWithLargeBulletList: { id: "titleWithLargeBulletList", createdBy: null, name: () => t.X._({ id: "F5uDGO" }), description: () => t.X._({ id: "L8xlB0" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("bigBullets", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { cellSize: 20 } })]), keywords: ["heading", "bullet", "list"] }, titleWithIconsWithText: { id: "titleWithIconsWithText", createdBy: null, name: () => t.X._({ id: "joUkNe" }), description: () => t.X._({ id: "WfOA08" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("iconsText", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { cellSize: 10, shapeSize: "md", horizontalAlign: "center" } })]), keywords: ["heading", "icons"] }, titleWithSmallIconsAndText: { id: "titleWithSmallIconsAndText", createdBy: null, name: () => t.X._({ id: "AhHG-7" }), description: () => t.X._({ id: "Zx8cjg" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("iconsText", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { cellSize: 10, shapeSize: "sm", horizontalAlign: "left" } })]), keywords: ["heading", "icons"] }, titleWithTextBoxes: { id: "titleWithTextBoxes", createdBy: null, name: () => t.X._({ id: "b7qbjN" }), description: () => t.X._({ id: "IWWxDI" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("solidBoxes", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { cellSize: 15 } })]), keywords: ["heading", "boxes"] }, titleWithArrows: { id: "titleWithArrows", createdBy: null, name: () => t.X._({ id: "YUGjgn" }), description: () => t.X._({ id: "n6pB5L" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("arrows", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())]), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())])], { options: { cellSize: 10 } })]), keywords: ["arrows", "process", "sequence", "flow"] }, titleWithColumnChart: { id: "titleWithColumnChart", createdBy: null, name: () => t.X._({ id: "kaIve5" }), description: () => t.X._({ id: "pmIH2v" }), jsonContent: o.f.card([o.f.heading(), o.f.graphyColumnChart()]), keywords: ["heading", "chart", "column chart"] }, titleWithBarChart: { id: "titleWithBarChart", createdBy: null, name: () => t.X._({ id: "JXpNuP" }), description: () => t.X._({ id: "2k-0Pe" }), jsonContent: o.f.card([o.f.heading(), o.f.graphyBarChart()]), keywords: ["heading", "chart", "bar chart"] }, titleWithLineChart: { id: "titleWithLineChart", createdBy: null, name: () => t.X._({ id: "Kt_Lzz" }), description: () => t.X._({ id: "ynjskR" }), jsonContent: o.f.card([o.f.heading(), o.f.graphyLineChart()]), keywords: ["heading", "chart", "line chart"] }, titleWithPieChart: { id: "titleWithPieChart", createdBy: null, name: () => t.X._({ id: "5-y-OQ" }), description: () => t.X._({ id: "1EQjwX" }), jsonContent: o.f.card([o.f.heading(), o.f.graphyPieChart()]), keywords: ["heading", "chart", "pie chart"] }, titleWithDonutChart: { id: "titleWithDonutChart", createdBy: null, name: () => t.X._({ id: "DNipMm" }), description: () => t.X._({ id: "gGtwlE" }), jsonContent: o.f.card([o.f.heading(), o.f.graphyDonutChart()]), keywords: ["heading", "chart", "donut chart"] }, titleWithStats: { id: "titleWithStats", createdBy: null, name: () => t.X._({ id: "w0arAq" }), description: () => t.X._({ id: "sZgUww" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("stats", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "nH8BJ4" })), o.f.paragraph(e2())], { label: "25%" }), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "nH8BJ4" })), o.f.paragraph(e2())], { label: "3/4" }), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "nH8BJ4" })), o.f.paragraph(e2())], { label: "50" })], { options: { cellSize: 15, shapeSize: "lg" } })]), keywords: ["heading", "stats"] }, barStatsWithText: { id: "barStatsWithText", createdBy: null, name: () => t.X._({ id: "LYRXtx" }), description: () => t.X._({ id: "340yWf" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("barStats", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "nH8BJ4" })), o.f.paragraph(e2())], { label: "25%" }), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "nH8BJ4" })), o.f.paragraph(e2())], { label: "3/4" })], { options: { cellSize: 20 } })]), keywords: ["heading", "stats"] }, titleWithCircleStats: { id: "titleWithCircleStats", createdBy: null, name: () => t.X._({ id: "mvpFPS" }), description: () => t.X._({ id: "yotOwf" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("circleStats", [o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())], { label: "25%" }), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())], { label: "1/3" }), o.f.smartLayoutCell([o.f.h3(t.X._({ id: "HX5SVx" })), o.f.paragraph(e2())], { label: "75" })], { options: { cellSize: 10, horizontalAlign: "center" } })]), keywords: ["arrows", "process", "sequence", "flow"] }, titleWith3RowTable: { id: "titleWith3RowTable", createdBy: null, name: () => t.X._({ id: "aDo58o" }), description: () => t.X._({ id: "Lb_Uv9" }), jsonContent: o.f.card([o.f.heading(), o.f.table([o.f.tableRow([o.f.tableCell([o.f.paragraph()]), o.f.tableCell([o.f.paragraph()]), o.f.tableCell([o.f.paragraph()])]), o.f.tableRow([o.f.tableCell([o.f.paragraph()]), o.f.tableCell([o.f.paragraph()]), o.f.tableCell([o.f.paragraph()])]), o.f.tableRow([o.f.tableCell([o.f.paragraph()]), o.f.tableCell([o.f.paragraph()]), o.f.tableCell([o.f.paragraph()])])])]), keywords: ["heading", "table"] }, funnelWithText: { id: "funnelWithText", createdBy: null, name: () => t.X._({ id: "ETqzyH" }), description: () => t.X._({ id: "Wcsju7" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.smartLayout("funnel", [o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()])], { options: { numbered: true, outsideText: false } })], [o.f.h2(), o.f.paragraph(e2())]], { cellAttrs: { verticalAlign: "center" } })]), keywords: ["heading", "funnel"] }, steppedPyramidWithText: { id: "steppedPyramidWithText", createdBy: null, name: () => t.X._({ id: "6xmZsQ" }), description: () => t.X._({ id: "kY1t-u" }), jsonContent: o.f.card([o.f.heading(), o.f.columns([[o.f.smartLayout("staircase", [o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()])], { options: { outsideText: false, horizontalAlign: "center" } })], [o.f.h2(), o.f.paragraph(e2())]], { cellAttrs: { verticalAlign: "center" } })]), keywords: ["heading", "pyramid", "stepped", "staircase"] }, leftSteppedPyramidWithTitleAndTextOutside: { id: "leftSteppedPyramidWithTitleAndTextOutside", createdBy: null, name: () => t.X._({ id: "6j13ZR" }), description: () => t.X._({ id: "qdqr64" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("staircase", [o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()])], { options: { outsideText: false, horizontalAlign: "left" } })]), keywords: ["heading", "pyramid", "stepped", "staircase"] }, pyramidWithTitleAndTextOutside: { id: "pyramidWithTitleAndTextOutside", createdBy: null, name: () => t.X._({ id: "l1mM-L" }), description: () => t.X._({ id: "q59clC" }), jsonContent: o.f.card([o.f.heading(), o.f.smartLayout("pyramid", [o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()]), o.f.smartLayoutCell([o.f.h3()])], { options: { numbered: true, outsideText: true } })]), keywords: ["heading", "pyramid"] }, titleWithContentAndButton: { id: "titleWithContentAndButton", name: () => t.X._({ id: "FJJPAA" }), createdBy: null, description: () => t.X._({ id: "1S_ET6" }), jsonContent: o.f.card([o.f.heading(), o.f.paragraph(e2()), o.f.buttons([o.f.button(t.X._({ id: "uWe4QF" }), { variant: "solid" }), o.f.button(t.X._({ id: "zwWKhA" }), { variant: "outline" })])]), keywords: ["button", "heading", "paragraph"] }, titleWithYouTubeEmbed: { id: "titleWithYouTubeEmbed", createdBy: null, name: () => t.X._({ id: "D1Tqqj" }), description: () => t.X._({ id: "7xgR6F" }), jsonContent: o.f.card([o.f.heading(), o.f.mediaPlaceholder({ source: "video.youtube" })]), keywords: ["heading", "embed", "video"] }, titleWithWebpageEmbed: { id: "titleWithWebpageEmbed", createdBy: null, name: () => t.X._({ id: "8FOKyw" }), description: () => t.X._({ id: "xO83RU" }), jsonContent: o.f.card([o.f.heading(), o.f.mediaPlaceholder({ source: "embed.custom" })]), keywords: ["heading", "embed", "webpage"] }, titleCard: { id: "titleCard", createdBy: null, name: () => t.X._({ id: "MHrjPM" }), description: () => t.X._({ id: "PnfdzE" }), jsonContent: o.f.card([o.f.title(), o.f.h2()]), keywords: ["title"] }, titleWithGif: { id: "titleWithGif", createdBy: null, name: () => t.X._({ id: "wRkP2d" }), description: () => t.X._({ id: "90_Dl1" }), jsonContent: o.f.card([o.f.heading(), o.f.mediaPlaceholder({ source: "image.giphy" })]), keywords: ["heading", "embed", "webpage"] }, titleWithDiagram: { id: "titleWithDiagram", createdBy: null, name: () => t.X._({ id: "i-ShMB" }), description: () => t.X._({ id: "1yKB40" }), jsonContent: o.f.card([o.f.heading(), o.f.diagram()]), keywords: ["heading", "diagram"] } };
  }, f = () => Object.values(c());
  e.s(["n", 0, (e2, t2, i2) => {
    try {
      if (t2.featureFlag && !a.h.get(t2.featureFlag) || i2?.(t2)) return true;
      return false;
    } catch {
      return true;
    }
  }, "Y", 0, (e2) => (0, s.T)(e2) ? o.f.cardGrid() : o.f.card([o.f.heading()]), "C", 0, f, "G", 0, () => f().reduce((e2, t2) => (e2[t2.id] = t2.jsonContent, e2), {}), "x", 0, c, "_", 0, (e2 = "default") => d(e2).map(({ name: e3, templateIds: t2, description: a2 }) => {
    let i2 = t2.map((e4) => c()[e4]);
    return { subcategory: e3(), items: i2, description: a2?.() };
  })], 607400);
}]);
