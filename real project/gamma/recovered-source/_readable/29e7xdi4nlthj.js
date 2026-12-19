;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a63fcffa-2360-21e4-ea9d-241aeefbd500");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 857162, 662752, 280484, 77606, (e) => {
  "use strict";
  var t = e.i(363420), n = e.i(75524), r = e.i(353865), i = e.i(576826);
  e.i(158417);
  var l = e.i(806246), o = e.i(161742), a = e.i(362296), s = e.i(40834), d = e.i(981106), p = e.i(394808), u = e.i(747411), c = e.i(608133), c = c;
  function f(e2) {
    return e2.attrs?.options?.gridDirection || "horizontal";
  }
  function h(e2, t2) {
    return e2.type?.name === "spacer" ? e2.attrs.span ?? 1 : "horizontal" === t2 ? e2.attrs.options?.horizontalColumnSpan : e2.attrs.options?.verticalRowSpan;
  }
  e.s(["Q", 0, 20, "h", 0, 60, "t", 0, 60, "l", 0, 6, "g", 0, 60, "m", 0, 5, "n", 0, 10, "r", 0, 1, "F", 0, "grid", "e", 0, 25, "i", 0, (e2) => "horizontal" === e2 ? 5 : 10, "o", 0, (e2) => "horizontal" === e2 ? 10 : 5], 662752), e.s(["m", 0, f, "o", 0, function(e2) {
    return e2.attrs?.id || "unknown";
  }, "f", 0, function(e2) {
    return { direction: e2.attrs?.options?.gridDirection || "horizontal", id: e2.attrs?.id || "unknown" };
  }], 280484);
  let m = (e2, t2) => {
    let n2 = [];
    return e2.forEach((e3, r2, i2) => {
      n2.push(t2?.get(i2) ?? h(e3, "horizontal") ?? 20);
    }), g(e2, n2, n2.some(a.f) ? l.f : o.f, t2);
  }, g = (e2, t2, n2, r2) => {
    let i2 = [];
    return e2.forEach((e3, t3, n3) => {
      i2.push(e3.type?.name === "spacer" && ("fill" === e3.attrs.mode || null == e3.attrs.span) && r2?.get(n3) === void 0);
    }), i2.some(Boolean) ? (0, p.f)(t2, i2, n2) : t2;
  }, y = (e2, t2) => {
    let n2 = [];
    return e2.forEach((e3, r2, i2) => {
      n2.push(t2?.get(i2) ?? h(e3, "vertical") ?? 20);
    }), n2;
  }, v = (e2, t2) => (0, s.f)(y(e2, t2)), S = (e2) => {
    let t2 = "horizontal" === f(e2) ? m(e2) : g(e2, y(e2), o.f), n2 = (0, c.O)(t2, (0, s.f)(t2)), r2 = /* @__PURE__ */ new Map();
    return t2.forEach((e3, t3) => r2.set(t3, n2.get(t3) ?? e3)), r2;
  }, C = (e2) => {
    if ("horizontal" !== f(e2)) return v(e2);
    return (0, s.f)(m(e2, void 0));
  };
  e.s(["v", 0, (e2) => {
    let t2 = f(e2);
    if (!Array.from({ length: e2.childCount }, (t3, n3) => e2.child(n3)).some((e3) => e3.type?.name === "gridItem" && void 0 !== h(e3, t2))) return /* @__PURE__ */ new Map();
    let n2 = S(e2), r2 = /* @__PURE__ */ new Map();
    for (let i2 of C(e2)) {
      let s2 = i2.indices.filter((t3) => e2.child(t3).type?.name === "gridItem");
      if (0 === s2.length) continue;
      let p2 = i2.indices.reduce((t3, r3) => e2.child(r3).type?.name === "spacer" ? t3 + (n2.get(r3) ?? d.f) : t3, 0), c2 = "horizontal" === t2 && (0, a.f)(p2) ? l.f : Number.isInteger(p2) ? 1 : o.f, f2 = Math.max(s2.length * d.f * c2, u.f * c2 - Math.round(p2 * c2)), h2 = Math.floor(f2 / s2.length), m2 = f2 - h2 * s2.length;
      for (let e3 of s2) r2.set(e3, (h2 + +(m2 > 0)) / c2), m2 > 0 && m2--;
    }
    return r2;
  }, "m", 0, (e2) => {
    let t2 = m(e2);
    return (0, c.O)(t2, (0, s.f)(t2));
  }, "I", 0, (e2, t2) => {
    let n2, r2 = /* @__PURE__ */ new Map(), i2 = v(e2), l2 = i2.map((n3) => {
      let r3 = 0;
      return n3.indices.forEach((n4) => {
        let i3 = e2.child(n4), l3 = t2?.get(n4) ?? i3.attrs.options?.verticalColumnSpan;
        void 0 !== l3 && l3 > r3 && (r3 = l3);
      }), r3;
    }), a2 = l2.some((e3) => !Number.isInteger(e3)) ? o.f : 1, s2 = 60 * a2, d2 = l2.map((e3) => Math.round(e3 * a2)), p2 = 10 * a2, u2 = d2.map((e3) => 0 === e3 ? p2 : e3), c2 = u2.reduce((e3, t3) => e3 + t3, 0);
    if (c2 === s2) n2 = u2;
    else if (c2 > s2) {
      let e3 = s2 / c2, t3 = s2 - (n2 = u2.map((t4) => Math.floor(t4 * e3))).reduce((e4, t4) => e4 + t4, 0);
      if (t3 > 0) {
        let e4 = u2.map((e5, t4) => ({ width: e5, index: t4 })).sort((e5, t4) => t4.width - e5.width);
        for (let r3 = 0; r3 < t3; r3++) n2[e4[r3].index]++;
      }
    } else {
      let e3 = d2.filter((e4) => 0 === e4).length, t3 = s2 - d2.reduce((e4, t4) => e4 + t4, 0);
      if (e3 > 0) {
        let r3 = Math.floor(t3 / e3), i3 = s2 - (n2 = d2.map((e4) => 0 === e4 ? r3 : e4)).reduce((e4, t4) => e4 + t4, 0), l3 = 0;
        for (let e4 = 0; e4 < n2.length && l3 < i3; e4++) 0 === d2[e4] && (n2[e4]++, l3++);
      } else {
        let e4 = Math.floor(t3 / i2.length), r3 = s2 - (n2 = u2.map((t4) => t4 + e4)).reduce((e5, t4) => e5 + t4, 0);
        for (let e5 = 0; e5 < r3; e5++) n2[e5]++;
      }
    }
    return i2.forEach((e3, t3) => {
      let i3 = n2[t3] / a2;
      e3.indices.forEach((e4) => {
        r2.set(e4, i3);
      });
    }), r2;
  }, "u", 0, (e2) => {
    let t2 = y(e2);
    return (0, c.O)(t2, (0, s.f)(t2));
  }, "S", 0, h, "O", 0, C, "z", 0, S, "w", 0, v], 77606);
  let x = (e2, t2) => {
    let l2 = e2.nodeAt(t2);
    if (!l2 || "grid" !== l2.type.name || !(0, i.T)(e2)) return false;
    let o2 = e2.resolve(t2), a2 = o2.parent;
    return !!(0, r.U)(a2) && !(o2.depth < 1) && "document" === o2.node(o2.depth - 1).type.name && "grid" === (0, n.l)(a2);
  }, w = (e2, t2, n2) => {
    let r2 = e2.nodeAt(t2);
    if (!r2 || "gridItem" !== r2.type.name) return false;
    let i2 = e2.resolve(t2), l2 = i2.parent;
    return "grid" === l2.type.name && (!n2 || 1 === l2.childCount) && x(e2, i2.before(i2.depth));
  }, z = (e2, t2) => {
    let n2 = e2.nodeAt(t2);
    if (!n2 || "gridItem" !== n2.type.name) return false;
    let r2 = e2.resolve(t2), i2 = r2.parent;
    if ("grid" !== i2.type.name || 1 !== i2.childCount || x(e2, r2.before(r2.depth))) return false;
    let l2 = r2.depth - 1;
    if (l2 <= 0) return false;
    let o2 = r2.node(l2);
    if ("gridItem" !== o2.type.name || 1 !== o2.childCount || o2.firstChild !== i2) return false;
    let a2 = r2.before(l2);
    return w(e2, a2, false) || z(e2, a2);
  };
  e.s(["f", 0, (e2, n2) => {
    let r2 = n2;
    for (; ; ) {
      if (x(e2, r2)) return true;
      let n3 = e2.nodeAt(r2);
      if (!n3 || "grid" !== n3.type.name) return false;
      let i2 = e2.resolve(r2), l2 = i2.parent, o2 = i2.depth - 1;
      if ("gridItem" !== l2.type.name || 1 !== l2.childCount || l2.firstChild !== n3 || o2 < 0) return false;
      let a2 = i2.node(o2);
      if ("grid" !== a2.type.name || !(0, t.x)(a2.attrs.options ?? {}, l2.attrs.options ?? {})[0]) return false;
      let s2 = i2.index(o2), d2 = C(a2);
      if (!(a2.attrs.options?.gridDirection === "vertical" ? d2.some((e3) => e3.indices[0] === s2) : d2[0]?.indices.includes(s2) ?? false)) return false;
      r2 = i2.before(o2);
    }
  }, "Z", 0, x, "h", 0, (e2, t2) => w(e2, t2, false), "w", 0, (e2, t2) => w(e2, t2, true), "i", 0, z], 857162);
}, 363420, 806246, 161742, 362296, 40834, 981106, 394808, (e) => {
  "use strict";
  let t = (e2) => {
    if (null == e2 || "" === e2) return [true, true, true, true];
    let t2 = "number" == typeof e2 ? [String(e2)] : "string" == typeof e2 ? e2.trim().split(/\s+/) : [];
    if (t2.length < 1 || t2.length > 4) return [false, false, false, false];
    let n2 = t2.map((e3) => 0 === parseFloat(e3));
    switch (n2.length) {
      case 1:
        return [n2[0], n2[0], n2[0], n2[0]];
      case 2:
        return [n2[0], n2[1], n2[0], n2[1]];
      case 3:
        return [n2[0], n2[1], n2[2], n2[1]];
      default:
        return n2;
    }
  }, n = ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"], r = (e2, r2) => {
    let i2 = t(e2.padding);
    return n.forEach((n2, r3) => {
      null != e2[n2] && (i2[r3] = t(e2[n2])[0]);
    }), null != r2.padding && (i2 = t(r2.padding)), n.forEach((e3, n2) => {
      null != r2[e3] && (i2[n2] = t(r2[e3])[0]);
    }), i2;
  };
  e.s(["x", 0, r, "c", 0, (e2, t2) => r(e2, t2).every(Boolean)], 363420);
  var i = e.i(608133);
  e.s(["f", () => i.r], 806246), e.s(["f", () => i.i], 161742), e.s(["f", () => i.v], 362296), e.s(["f", () => i.g], 40834), e.s(["f", () => i.s], 981106), e.s(["f", () => i.b], 394808);
}, 176636, 675530, 319791, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(271851), n = e.i(755453), r = e.i(745725), i = e.i(308822), l = e.i(175863), o = e.i(857162), a = e.i(40834), s = e.i(394808), d = e.i(608133);
  e.s(["f", () => d.w], 675530);
  var d = d, p = d;
  let u = e.i(662752).t, c = (e2) => Math.abs(e2 - u) < p.l, f = (e2) => "spacer" === e2.type.name || "gridItem" === e2.type.name && e2.attrs.options?.spacerCell === true;
  function h(e2) {
    return "spacer" === e2.type.name ? e2.attrs.span ?? void 0 : e2.attrs.options?.horizontalColumnSpan;
  }
  function m(e2) {
    let t2 = [], n2 = [], r2 = [];
    e2.forEach((e3) => {
      let i3 = f(e3), l2 = h(e3);
      r2.push(i3), n2.push("spacer" === e3.type.name && ("fill" === e3.attrs.mode || null == l2)), t2.push(l2 ?? ("spacer" === e3.type.name ? 1 : g));
    });
    let i2 = (0, s.f)(t2, n2);
    return (0, a.f)(i2).map((e3) => {
      let t3 = Math.max(0, u - e3.indices.reduce((e4, t4) => e4 + i2[t4], 0)), l2 = 0, o2 = e3.indices.map((o3, a2) => {
        let s2 = a2 === e3.indices.length - 1 ? i2[o3] + t3 : i2[o3], d2 = { index: o3, span: s2, start: l2, isSpacer: r2[o3], isFill: n2[o3] };
        return l2 += s2, d2;
      });
      return { cells: o2, hasSpacers: o2.some((e4) => e4.isSpacer) };
    });
  }
  let g = 20;
  function y(e2, t2) {
    for (let n2 = 0; n2 < e2.length; n2++) {
      let r2 = e2[n2].cells.findIndex((e3) => e3.index === t2);
      if (-1 !== r2) return { rowIdx: n2, cellIdx: r2 };
    }
    return null;
  }
  let v = (e2) => e2.isSpacer ? { kind: "spacer", span: e2.span, fill: e2.isFill } : { kind: "cell", index: e2.index, span: e2.span };
  function S(e2) {
    let t2 = [];
    for (let n2 of e2) {
      if (0 === n2.length) continue;
      let e3 = [];
      for (let t3 of n2) {
        let n3 = e3[e3.length - 1];
        "spacer" === t3.kind && n3?.kind === "spacer" ? (n3.span = (0, d.w)(n3.span + t3.span), n3.fill = n3.fill || t3.fill) : e3.push({ ...t3 });
      }
      let r2 = [];
      for (let t3 of e3) {
        if ("spacer" === t3.kind && t3.span <= 1) {
          let e4 = r2[r2.length - 1];
          e4 && (e4.span = (0, d.w)(e4.span + t3.span));
          continue;
        }
        r2.push(t3);
      }
      if (0 === r2.length || r2.every((e4) => "spacer" === e4.kind)) continue;
      let i2 = r2.reduce((e4, t3) => e4 + t3.span, 0);
      if (c(i2)) t2.push(r2);
      else {
        let e4 = u - i2, n3 = [...r2].reverse().find((e5) => "spacer" === e5.kind) ?? r2[r2.length - 1];
        if (n3.span + e4 >= 1) n3.span = (0, d.w)(n3.span + e4), t2.push(r2);
        else {
          let e5 = r2.filter((e6) => "cell" === e6.kind), n4 = (function(e6) {
            let t3 = Math.floor(u / e6), n5 = Array.from({ length: e6 }, () => t3);
            for (let r3 = 0; r3 < u - t3 * e6; r3++) n5[r3]++;
            return n5;
          })(e5.length);
          t2.push(e5.map((e6, t3) => ({ ...e6, span: n4[t3] })));
        }
      }
    }
    return t2;
  }
  function C(e2, t2) {
    let n2 = e2.doc.resolve(t2);
    for (let e3 = n2.depth; e3 > 0; e3--) {
      let t3 = n2.node(e3);
      if ("grid" === t3.type.name && !(e3 > 1 && "gridItem" === n2.node(e3 - 1).type.name)) return { pos: n2.before(e3), node: t3 };
    }
    return null;
  }
  function x(e2, t2) {
    let n2 = e2.pos + 1;
    for (let r2 = 0; r2 < t2; r2++) n2 += e2.node.child(r2).nodeSize;
    return n2;
  }
  e.s(["K", 0, function(e2, t2, n2) {
    let r2 = [];
    for (let i2 of t2) for (let t3 of i2) if ("cell" === t3.kind) {
      let n3 = e2.child(t3.index), i3 = { ...n3.attrs.options ?? {}, horizontalColumnSpan: t3.span };
      delete i3.spacerCell, r2.push(n3.type.create({ ...n3.attrs, options: i3 }, n3.content, n3.marks));
    } else r2.push(t3.fill ? n2.nodes.spacer.create({ span: null, mode: "fill", size: null }) : n2.nodes.spacer.create({ span: t3.span, mode: "fixed", size: null }));
    return r2;
  }, "v", 0, m, "o", 0, y, "y", 0, f, "j", 0, function(e2, t2, n2) {
    let r2 = y(e2, t2);
    if (!r2) return S(e2.map((e3) => e3.cells.map(v)));
    let i2 = e2[r2.rowIdx], l2 = i2.cells[r2.cellIdx], o2 = (function(e3, t3, n3) {
      let r3 = [...e3].sort((e4, t4) => e4.start - t4.start), i3 = 0, l3 = u;
      for (let e4 of r3) e4.start + e4.span <= n3 && (i3 = Math.max(i3, e4.start + e4.span)), e4.start >= n3 && (l3 = Math.min(l3, e4.start));
      let o3 = Math.max(6, Math.min(t3.span, l3 - i3)), a2 = Math.max(i3, Math.min(n3, l3 - o3)), s2 = [...r3, { index: t3.index, start: a2, span: o3 }].sort((e4, t4) => e4.start - t4.start), d2 = [], p2 = 0;
      for (let e4 of s2) e4.start > p2 && d2.push({ kind: "spacer", span: e4.start - p2 }), d2.push({ kind: "cell", index: e4.index, span: e4.span }), p2 = e4.start + e4.span;
      return p2 < u && d2.push({ kind: "spacer", span: u - p2 }), d2;
    })(i2.cells.filter((e3) => !e3.isSpacer && e3.index !== t2).map((e3) => ({ index: e3.index, start: e3.start, span: e3.span })), { index: t2, span: l2.span }, n2);
    return S(e2.map((e3, t3) => t3 === r2.rowIdx ? o2 : e3.cells.map(v)));
  }, "M", 0, function(e2, t2) {
    if (e2.childCount !== t2.childCount) return null;
    let n2 = m(e2), r2 = (e3) => h(t2.child(e3)) ?? g, i2 = false, l2 = n2.map((t3) => {
      let n3 = t3.cells.map((e3) => e3.isSpacer ? { kind: "spacer", span: r2(e3.index), fill: e3.isFill } : { kind: "cell", index: e3.index, span: r2(e3.index) });
      if (!t3.hasSpacers || t3.cells.some((e3) => e3.isFill)) return n3;
      let l3 = n3.reduce((e3, t4) => e3 + t4.span, 0), o2 = n3.some((e3) => "spacer" === e3.kind && e3.span <= 1);
      if (c(l3)) return o2 && (i2 = true), n3;
      let a2 = t3.cells.findIndex((t4) => {
        let n4;
        return r2(t4.index) !== (n4 = t4.index, h(e2.child(n4)) ?? g);
      }), s2 = n3.map((e3, t4) => "spacer" === e3.kind ? t4 : -1).filter((e3) => -1 !== e3);
      if (0 === s2.length) return n3;
      let p2 = s2.find((e3) => e3 > a2) ?? [...s2].reverse().find((e3) => e3 < a2) ?? s2[s2.length - 1];
      return n3[p2].span = (0, d.w)(n3[p2].span + u - l3), i2 = true, n3;
    });
    return i2 ? S(l2) : null;
  }], 319791);
  let w = () => (0, r.t)(10), z = ["padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"], k = (e2) => {
    let t2 = false;
    return e2.forEach((e3) => {
      e3.isTextblock && (t2 = true);
    }), t2;
  }, b = /* @__PURE__ */ new Set(["link", "footnoteLabel"]);
  function M(e2) {
    return e2.isTextblock && 0 === e2.content.size;
  }
  let I = /* @__PURE__ */ new Set(["horizontalColumnSpan", "horizontalRowSpan", "verticalRowSpan", "verticalColumnSpan"]), R = { gridDirection: /* @__PURE__ */ new Set(["horizontal", "vertical"]), gridStyle: /* @__PURE__ */ new Set(["flexible"]), spacing: /* @__PURE__ */ new Set(["none"]) }, E = (e2) => 0 === e2 || "0" === e2 || "0pt" === e2;
  function T(e2, t2) {
    if (e2.attrs.class || e2.attrs.style) return false;
    for (let [t3, n2] of Object.entries(e2.attrs.options ?? {})) if (!(null == n2 || ("padding" === t3 || "paddingTop" === t3 || "paddingRight" === t3 || "paddingBottom" === t3 || "paddingLeft" === t3) && E(n2)) && !R[t3]?.has(n2)) return false;
    return !t2.attrs.backgroundColor && !t2.attrs.class && !t2.attrs.style && Object.entries(t2.attrs.options ?? {}).every(([e3, t3]) => !!(null == t3 || I.has(e3)) || ("cellStyle" === e3 ? "none" === t3 : ("padding" === e3 || "paddingTop" === e3 || "paddingRight" === e3 || "paddingBottom" === e3 || "paddingLeft" === e3) && E(t3)));
  }
  let A = { unwrapped: false }, F = (e2, t2) => {
    let n2 = e2.cellStyle, r2 = e2.border, i2 = e2.fillStyle ?? "solid";
    return null != n2 && "none" !== n2 || null != r2 && "none" !== r2.style || "none" !== i2 && null != t2;
  };
  function N(e2, t2, n2) {
    return "horizontal" === t2 ? { ...e2, horizontalColumnSpan: n2 } : { ...e2, verticalRowSpan: n2 };
  }
  function O(e2, t2, n2) {
    let r2 = N(e2, t2, n2);
    return "vertical" === t2 && delete r2.verticalRowSize, r2;
  }
  e.s(["i", 0, function(e2, n2, r2, i2) {
    let l2 = { ...e2 };
    if ("vertical" !== n2) return l2;
    let o2 = (0, t.f)(e2.verticalRowSize);
    if (o2?.kind === "fill" || o2?.kind === "auto") return l2;
    if (void 0 === o2) return delete l2.verticalRowSize, l2;
    let a2 = (function(e3, n3) {
      for (let r3 of Array.from({ length: e3.childCount }, (e4, t2) => t2).filter((t2) => t2 !== n3 && !f(e3.child(t2))).sort((e4, t2) => Math.abs(e4 - n3) - Math.abs(t2 - n3) || t2 - e4)) {
        let n4 = e3.child(r3).attrs.options?.verticalRowSize, i3 = (0, t.f)(n4);
        if (void 0 === i3) return;
        if ("fill" === i3.kind) return n4;
      }
      return "fill";
    })(r2, i2);
    return void 0 === a2 ? delete l2.verticalRowSize : l2.verticalRowSize = a2, l2;
  }, "R", 0, function(e2, t2, n2) {
    if (0 === n2.size) return;
    let r2 = t2.node.attrs.options?.gridDirection || "horizontal";
    n2.forEach((n3, i2) => {
      let l2 = x(t2, i2), o2 = e2.mapping.map(l2), a2 = e2.doc.nodeAt(o2);
      if (a2) {
        let t3 = O(a2.attrs.options, r2, n3);
        e2.setNodeMarkup(o2, void 0, { ...a2.attrs, options: t3 });
      }
    });
  }, "L", 0, function(e2, t2, n2) {
    n2.forEach((n3, r2) => {
      let i2 = e2.mapping.map(x(t2, r2)), l2 = e2.doc.nodeAt(i2);
      l2?.type.name === "spacer" && (0 === n3 ? e2.delete(i2, i2 + l2.nodeSize) : ("fixed" !== l2.attrs.mode && e2.setNodeAttribute(i2, "mode", "fixed"), e2.setNodeAttribute(i2, "span", n3)));
    });
  }, "O", 0, function(e2, t2 = {}, n2 = {}) {
    return e2.nodes.gridItem.create({ ...n2, id: w(), options: t2 }, e2.nodes.paragraph.create());
  }, "C", 0, function(e2, t2, n2, r2 = {}) {
    let i2 = { backgroundColor: t2.attrs.backgroundColor, class: t2.attrs.class, style: t2.attrs.style }, l2 = t2.firstChild?.type.name === "gridItemLabel" ? t2.firstChild : null, o2 = [];
    l2?.forEach((e3) => {
      e3.isTextblock ? o2.push(e3.type.create(e3.attrs)) : "image" === e3.type.name && o2.push(e3.type.create({ source: e3.attrs.source, showPlaceholder: true }));
    });
    let a2 = l2 && o2.length > 0 ? l2.type.create(l2.attrs, o2) : null, s2 = [];
    t2.forEach((e3) => {
      e3.isTextblock && s2.push(e3.type.create(e3.attrs));
    }), 0 === s2.length && s2.push(e2.nodes.paragraph.create());
    let d2 = (function(e3, t3, n3) {
      if (k(e3)) return n3;
      let r3 = { ...n3 };
      for (let e4 of z) delete r3[e4];
      if (!t3) return r3;
      let i3 = [];
      t3.forEach((e4) => {
        "gridItem" === e4.type.name && i3.push(e4);
      });
      let l3 = i3.indexOf(e3);
      if (-1 === l3) return r3;
      let o3 = null, a3 = 1 / 0;
      if (i3.forEach((t4, n4) => {
        if (t4 === e3 || !k(t4)) return;
        let r4 = Math.abs(n4 - l3);
        r4 < a3 && (a3 = r4, o3 = t4);
      }), !o3) return r3;
      let s3 = o3.attrs.options ?? {};
      for (let e4 of z) void 0 !== s3[e4] && (r3[e4] = s3[e4]);
      return r3;
    })(t2, n2, { ...r2 });
    return delete d2.backgroundOverlay, e2.nodes.gridItem.create({ ...i2, id: w(), options: d2 }, a2 ? [a2, ...s2] : s2);
  }, "t", 0, (e2) => {
    let { from: t2 } = e2.selection, r2 = e2.doc.resolve(t2);
    if (e2.selection instanceof l.C) {
      let n2 = e2.selection.node;
      if ("grid" === n2.type.name) return { pos: t2, node: n2 };
    }
    let i2 = (0, n.findParentNodeClosestToPos)(r2, (e3) => "grid" === e3.type.name);
    return i2 ? { pos: i2.pos, node: i2.node } : null;
  }, "K", 0, C, "E", 0, w, "j", 0, x, "X", 0, function(e2, t2) {
    return "horizontal" === t2 ? e2.horizontalRowSpan : e2.verticalColumnSpan;
  }, "p", 0, function(e2, t2) {
    return "horizontal" === t2 ? e2.horizontalColumnSpan ?? 12 : e2.verticalRowSpan ?? 12;
  }, "q", 0, function(e2, t2) {
    let r2 = e2.doc.resolve(t2), i2 = (0, n.findParentNodeClosestToPos)(r2, (e3) => "grid" === e3.type.name);
    if (!i2) return null;
    let l2 = r2.index(i2.depth);
    return { gridParent: i2, cellIndex: l2 };
  }, "U", 0, function(e2) {
    let t2 = [], n2 = false;
    return e2.forEach((e3) => {
      !n2 && e3.isTextblock && (n2 = true, t2 = e3.firstChild?.marks ?? []);
    }), t2.filter((e3) => !b.has(e3.type.name));
  }, "l", 0, function(e2, t2) {
    return "horizontal" === t2 ? void 0 !== e2.horizontalColumnSpan : void 0 !== e2.verticalRowSpan;
  }, "o", 0, function(e2) {
    if (0 === e2.childCount) return false;
    let t2 = true;
    return e2.forEach((e3) => {
      M(e3) || (t2 = false);
    }), t2;
  }, "F", 0, M, "k", 0, function(e2, t2, n2) {
    if (n2 && e2.selection instanceof l.C && e2.selection.node === n2) return true;
    let r2 = C(e2, t2);
    return !!r2 && e2.selection instanceof l.C && e2.selection.node === r2.node;
  }, "_", 0, function(e2, n2, r2) {
    let i2, l2 = e2.attrs.options, o2 = l2?.minHeight;
    if (l2?.gridDirection !== "vertical" || "number" != typeof o2 || !Number.isFinite(o2)) return;
    let a2 = e2.childCount;
    if (a2 < 2 || n2 < 0 || n2 >= a2) return;
    let s2 = Array.from({ length: a2 }, (n3, r3) => (0, t.f)(e2.child(r3).attrs.options?.verticalRowSize)), d2 = (e3) => {
      let t2 = s2[e3];
      return t2?.kind === "pt" ? t2.pt : 0;
    }, p2 = (e3) => Math.max(0, o2 - (a2 - 1) * r2 - s2.reduce((t2, n3, r3) => r3 === e3 ? t2 : t2 + d2(r3), 0)), u2 = s2[n2], c2 = s2.every((e3) => e3?.kind === "pt");
    if (c2 && n2 === a2 - 1) i2 = p2(n2);
    else if (u2?.kind === "pt") i2 = u2.pt;
    else {
      if (s2.some((e3, t2) => t2 !== n2 && e3?.kind !== "pt")) return;
      i2 = p2(n2);
    }
    let f2 = Math.max(s2.reduce((e3, t2, r3) => r3 === n2 ? e3 : e3 + (c2 && r3 === a2 - 1 ? p2(r3) : d2(r3)), 0) + (a2 - 2) * r2, o2 - i2 - r2);
    if (!(f2 <= 0)) return Math.round(100 * f2) / 100;
  }, "$", 0, function(e2, t2) {
    let n2 = e2.attrs.options ?? {}, r2 = { ...n2, ...t2.options ?? {} }, i2 = "backgroundColor" in t2 ? t2.backgroundColor : e2.attrs.backgroundColor, l2 = F(n2, e2.attrs.backgroundColor), o2 = F(r2, i2);
    return !l2 && o2 && E(r2.padding) ? { ...t2.options ?? {}, padding: void 0 } : t2.options;
  }, "S", 0, function(e2) {
    let t2 = [];
    e2.forEach((e3) => t2.push(e3));
    let n2 = +(t2[0]?.type.name === "gridItemLabel"), r2 = n2;
    for (; t2[r2]?.type.name === "spacer"; ) r2++;
    let l2 = t2.length;
    for (; t2[l2 - 1]?.type.name === "spacer"; ) l2--;
    let o2 = false, a2 = t2.map((e3, t3) => {
      let i2 = "spacer" === e3.type.name && (t3 >= n2 && t3 < r2 || t3 >= l2), a3 = "fill" === e3.attrs.mode && null == e3.attrs.size && null == e3.attrs.span;
      return !i2 || a3 ? e3 : (o2 = true, e3.type.create({ ...e3.attrs, mode: "fill", size: null, span: null }));
    });
    return o2 ? i.y.fromArray(a2) : e2.content;
  }, "N", 0, function(e2, t2) {
    let n2 = { ...e2 };
    return "vertical" === t2 && delete n2.verticalRowSize, n2;
  }, "m", 0, function(e2, t2, n2) {
    return "horizontal" === t2 ? { ...e2, horizontalRowSpan: n2 } : { ...e2, verticalColumnSpan: n2 };
  }, "s", 0, N, "W", 0, O, "Y", 0, function(e2, t2) {
    let r2 = e2.doc.nodeAt(t2);
    if (!r2 || "grid" !== r2.type.name || 1 !== r2.childCount) return A;
    let i2 = e2.doc.resolve(t2);
    if ((0, n.findParentNodeClosestToPos)(i2, (e3) => "gridItem" === e3.type.name)) {
      let r3 = e2.doc.nodeAt(t2);
      if (!r3 || "grid" !== r3.type.name || 1 !== r3.childCount) return A;
      let i3 = e2.doc.resolve(t2);
      if (!(0, n.findParentNodeClosestToPos)(i3, (e3) => "gridItem" === e3.type.name)) return A;
      let l3 = r3.firstChild;
      return l3 && T(r3, l3) ? (e2.replaceWith(t2, t2 + r3.nodeSize, l3.content), { unwrapped: true, cellFrom: t2 + 1, contentFrom: t2 + 2, contentTo: t2 + 2 + l3.content.size, newFrom: t2 }) : A;
    }
    if ((0, o.Z)(e2.doc, t2)) return A;
    let l2 = r2.firstChild;
    if (l2 && 1 === l2.childCount) {
      let n2 = l2.firstChild;
      if (n2 && "grid" === n2.type.name && T(r2, l2)) return e2.replaceWith(t2, t2 + r2.nodeSize, n2), { unwrapped: true, cellFrom: t2 + 1, contentFrom: t2 + 2, contentTo: t2 + 2 + n2.nodeSize, newFrom: t2 };
    }
    return A;
  }], 176636);
}, 747411, (e) => {
  "use strict";
  var t = e.i(608133);
  e.s(["f", () => t.u]);
}, 271851, (e) => {
  "use strict";
  var t = e.i(608133);
  e.s(["f", () => t.y]);
}]);
