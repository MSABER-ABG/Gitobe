;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "4a8df8bf-b2e2-fb8d-3525-fbed5b2c1215");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 755453, 150215, 270225, (e) => {
  "use strict";
  var t = e.i(350461), n = Object.defineProperty, r = e.i(524617), i = e.i(308822), o = e.i(175863);
  let s = (e10, t10) => !e10.selection.empty && (t10 && t10(e10.tr.deleteSelection().scrollIntoView()), true);
  function a(e10, t10) {
    let { $cursor: n2 } = e10.selection;
    return n2 && (t10 ? t10.endOfTextblock("backward", e10) : !(n2.parentOffset > 0)) ? n2 : null;
  }
  let l = (e10, t10, n2) => {
    let s2 = a(e10, n2);
    if (!s2) return false;
    let l2 = f(s2);
    if (!l2) {
      let n3 = s2.blockRange(), i2 = n3 && (0, r.j)(n3);
      return null != i2 && (t10 && t10(e10.tr.lift(n3, i2).scrollIntoView()), true);
    }
    let d2 = l2.nodeBefore;
    if (O(e10, l2, t10, -1)) return true;
    if (0 == s2.parent.content.size && (p(d2, "end") || o.C.isSelectable(d2))) for (let n3 = s2.depth; ; n3--) {
      let a2 = (0, r.e)(e10.doc, s2.before(n3), s2.after(n3), i.k.empty);
      if (a2 && a2.slice.size < a2.to - a2.from) {
        if (t10) {
          let n4 = e10.tr.step(a2);
          n4.setSelection(p(d2, "end") ? o.e.findFrom(n4.doc.resolve(n4.mapping.map(l2.pos, -1)), -1) : o.C.create(n4.doc, l2.pos - d2.nodeSize)), t10(n4.scrollIntoView());
        }
        return true;
      }
      if (1 == n3 || s2.node(n3 - 1).childCount > 1) break;
    }
    return !!d2.isAtom && l2.depth == s2.depth - 1 && (t10 && t10(e10.tr.delete(l2.pos - d2.nodeSize, l2.pos).scrollIntoView()), true);
  }, d = (e10, t10, n2) => {
    let r2 = a(e10, n2);
    if (!r2) return false;
    let i2 = f(r2);
    return !!i2 && u(e10, i2, t10);
  }, c = (e10, t10, n2) => {
    let r2 = m(e10, n2);
    if (!r2) return false;
    let i2 = v(r2);
    return !!i2 && u(e10, i2, t10);
  };
  function u(e10, t10, n2) {
    let s2 = t10.nodeBefore, a2 = t10.pos - 1;
    for (; !s2.isTextblock; a2--) {
      if (s2.type.spec.isolating) return false;
      let e11 = s2.lastChild;
      if (!e11) return false;
      s2 = e11;
    }
    let l2 = t10.nodeAfter, d2 = t10.pos + 1;
    for (; !l2.isTextblock; d2++) {
      if (l2.type.spec.isolating) return false;
      let e11 = l2.firstChild;
      if (!e11) return false;
      l2 = e11;
    }
    let c2 = (0, r.e)(e10.doc, a2, d2, i.k.empty);
    if (!c2 || c2.from != a2 || c2 instanceof r.z && c2.slice.size >= d2 - a2) return false;
    if (n2) {
      let t11 = e10.tr.step(c2);
      t11.setSelection(o.k.create(t11.doc, a2)), n2(t11.scrollIntoView());
    }
    return true;
  }
  function p(e10, t10, n2 = false) {
    for (let r2 = e10; r2; r2 = "start" == t10 ? r2.firstChild : r2.lastChild) {
      if (r2.isTextblock) return true;
      if (n2 && 1 != r2.childCount) break;
    }
    return false;
  }
  let h = (e10, t10, n2) => {
    let { $head: r2, empty: i2 } = e10.selection, s2 = r2;
    if (!i2) return false;
    if (r2.parent.isTextblock) {
      if (n2 ? !n2.endOfTextblock("backward", e10) : r2.parentOffset > 0) return false;
      s2 = f(r2);
    }
    let a2 = s2 && s2.nodeBefore;
    return !!a2 && !!o.C.isSelectable(a2) && (t10 && t10(e10.tr.setSelection(o.C.create(e10.doc, s2.pos - a2.nodeSize)).scrollIntoView()), true);
  };
  function f(e10) {
    if (!e10.parent.type.spec.isolating) for (let t10 = e10.depth - 1; t10 >= 0; t10--) {
      if (e10.index(t10) > 0) return e10.doc.resolve(e10.before(t10 + 1));
      if (e10.node(t10).type.spec.isolating) break;
    }
    return null;
  }
  function m(e10, t10) {
    let { $cursor: n2 } = e10.selection;
    return n2 && (t10 ? t10.endOfTextblock("forward", e10) : !(n2.parentOffset < n2.parent.content.size)) ? n2 : null;
  }
  let g = (e10, t10, n2) => {
    let s2 = m(e10, n2);
    if (!s2) return false;
    let a2 = v(s2);
    if (!a2) return false;
    let l2 = a2.nodeAfter;
    if (O(e10, a2, t10, 1)) return true;
    if (0 == s2.parent.content.size && (p(l2, "start") || o.C.isSelectable(l2))) {
      let n3 = (0, r.e)(e10.doc, s2.before(), s2.after(), i.k.empty);
      if (n3 && n3.slice.size < n3.to - n3.from) {
        if (t10) {
          let r2 = e10.tr.step(n3);
          r2.setSelection(p(l2, "start") ? o.e.findFrom(r2.doc.resolve(r2.mapping.map(a2.pos)), 1) : o.C.create(r2.doc, r2.mapping.map(a2.pos))), t10(r2.scrollIntoView());
        }
        return true;
      }
    }
    return !!l2.isAtom && a2.depth == s2.depth - 1 && (t10 && t10(e10.tr.delete(a2.pos, a2.pos + l2.nodeSize).scrollIntoView()), true);
  }, y = (e10, t10, n2) => {
    let { $head: r2, empty: i2 } = e10.selection, s2 = r2;
    if (!i2) return false;
    if (r2.parent.isTextblock) {
      if (n2 ? !n2.endOfTextblock("forward", e10) : r2.parentOffset < r2.parent.content.size) return false;
      s2 = v(r2);
    }
    let a2 = s2 && s2.nodeAfter;
    return !!a2 && !!o.C.isSelectable(a2) && (t10 && t10(e10.tr.setSelection(o.C.create(e10.doc, s2.pos)).scrollIntoView()), true);
  };
  function v(e10) {
    if (!e10.parent.type.spec.isolating) for (let t10 = e10.depth - 1; t10 >= 0; t10--) {
      let n2 = e10.node(t10);
      if (e10.index(t10) + 1 < n2.childCount) return e10.doc.resolve(e10.after(t10 + 1));
      if (n2.type.spec.isolating) break;
    }
    return null;
  }
  let b = (e10, t10) => {
    let n2 = e10.selection, i2 = n2 instanceof o.C, s2;
    if (i2) {
      if (n2.node.isTextblock || !(0, r.n)(e10.doc, n2.from)) return false;
      s2 = n2.from;
    } else if (null == (s2 = (0, r.y)(e10.doc, n2.from, -1))) return false;
    if (t10) {
      let n3 = e10.tr.join(s2);
      i2 && n3.setSelection(o.C.create(n3.doc, s2 - e10.doc.resolve(s2).nodeBefore.nodeSize)), t10(n3.scrollIntoView());
    }
    return true;
  }, w = (e10, t10) => {
    let n2 = e10.selection, i2;
    if (n2 instanceof o.C) {
      if (n2.node.isTextblock || !(0, r.n)(e10.doc, n2.to)) return false;
      i2 = n2.to;
    } else if (null == (i2 = (0, r.y)(e10.doc, n2.to, 1))) return false;
    return t10 && t10(e10.tr.join(i2).scrollIntoView()), true;
  }, k = (e10, t10) => {
    let { $from: n2, $to: i2 } = e10.selection, o2 = n2.blockRange(i2), s2 = o2 && (0, r.j)(o2);
    return null != s2 && (t10 && t10(e10.tr.lift(o2, s2).scrollIntoView()), true);
  }, x = (e10, t10) => {
    let { $head: n2, $anchor: r2 } = e10.selection;
    return !!n2.parent.type.spec.code && !!n2.sameParent(r2) && (t10 && t10(e10.tr.insertText("\n").scrollIntoView()), true);
  };
  function M(e10) {
    for (let t10 = 0; t10 < e10.edgeCount; t10++) {
      let { type: n2 } = e10.edge(t10);
      if (n2.isTextblock && !n2.hasRequiredAttrs()) return n2;
    }
    return null;
  }
  let S = (e10, t10) => {
    let { $head: n2, $anchor: r2 } = e10.selection;
    if (!n2.parent.type.spec.code || !n2.sameParent(r2)) return false;
    let i2 = n2.node(-1), s2 = n2.indexAfter(-1), a2 = M(i2.contentMatchAt(s2));
    if (!a2 || !i2.canReplaceWith(s2, s2, a2)) return false;
    if (t10) {
      let r3 = n2.after(), i3 = e10.tr.replaceWith(r3, r3, a2.createAndFill());
      i3.setSelection(o.e.near(i3.doc.resolve(r3), 1)), t10(i3.scrollIntoView());
    }
    return true;
  }, E = (e10, t10) => {
    let n2 = e10.selection, { $from: r2, $to: i2 } = n2;
    if (n2 instanceof o.i || r2.parent.inlineContent || i2.parent.inlineContent) return false;
    let s2 = M(i2.parent.contentMatchAt(i2.indexAfter()));
    if (!s2 || !s2.isTextblock) return false;
    if (t10) {
      let n3 = (!r2.parentOffset && i2.index() < i2.parent.childCount ? r2 : i2).pos, a2 = e10.tr.insert(n3, s2.createAndFill());
      a2.setSelection(o.k.create(a2.doc, n3 + 1)), t10(a2.scrollIntoView());
    }
    return true;
  }, C = (e10, t10) => {
    let { $cursor: n2 } = e10.selection;
    if (!n2 || n2.parent.content.size) return false;
    if (n2.depth > 1 && n2.after() != n2.end(-1)) {
      let i3 = n2.before();
      if ((0, r.J)(e10.doc, i3)) return t10 && t10(e10.tr.split(i3).scrollIntoView()), true;
    }
    let i2 = n2.blockRange(), o2 = i2 && (0, r.j)(i2);
    return null != o2 && (t10 && t10(e10.tr.lift(i2, o2).scrollIntoView()), true);
  }, T = (e10, t10) => {
    let { $from: n2, to: r2 } = e10.selection, i2, s2 = n2.sharedDepth(r2);
    return 0 != s2 && (i2 = n2.before(s2), t10 && t10(e10.tr.setSelection(o.C.create(e10.doc, i2))), true);
  };
  function O(e10, t10, n2, s2) {
    let a2, l2, d2, c2 = t10.nodeBefore, u2 = t10.nodeAfter, h2, f2, m2 = c2.type.spec.isolating || u2.type.spec.isolating;
    if (!m2 && (a2 = t10.nodeBefore, l2 = t10.nodeAfter, d2 = t10.index(), a2 && l2 && a2.type.compatibleContent(l2.type) && (!a2.content.size && t10.parent.canReplace(d2 - 1, d2) ? (n2 && n2(e10.tr.delete(t10.pos - a2.nodeSize, t10.pos).scrollIntoView()), true) : !!t10.parent.canReplace(d2, d2 + 1) && !!(l2.isTextblock || (0, r.n)(e10.doc, t10.pos)) && (n2 && n2(e10.tr.join(t10.pos).scrollIntoView()), true)))) return true;
    let g2 = !m2 && t10.parent.canReplace(t10.index(), t10.index() + 1);
    if (g2 && (h2 = (f2 = c2.contentMatchAt(c2.childCount)).findWrapping(u2.type)) && f2.matchType(h2[0] || u2.type).validEnd) {
      if (n2) {
        let o2 = t10.pos + u2.nodeSize, s3 = i.y.empty;
        for (let e11 = h2.length - 1; e11 >= 0; e11--) s3 = i.y.from(h2[e11].create(null, s3));
        s3 = i.y.from(c2.copy(s3));
        let a3 = e10.tr.step(new r.w(t10.pos - 1, o2, t10.pos, o2, new i.k(s3, 1, 0), h2.length, true)), l3 = a3.doc.resolve(o2 + 2 * h2.length);
        l3.nodeAfter && l3.nodeAfter.type == c2.type && (0, r.n)(a3.doc, l3.pos) && a3.join(l3.pos), n2(a3.scrollIntoView());
      }
      return true;
    }
    let y2 = u2.type.spec.isolating || s2 > 0 && m2 ? null : o.e.findFrom(t10, 1), v2 = y2 && y2.$from.blockRange(y2.$to), b2 = v2 && (0, r.j)(v2);
    if (null != b2 && b2 >= t10.depth) return n2 && n2(e10.tr.lift(v2, b2).scrollIntoView()), true;
    if (g2 && p(u2, "start", true) && p(c2, "end")) {
      let o2 = c2, s3 = [];
      for (; s3.push(o2), !o2.isTextblock; ) o2 = o2.lastChild;
      let a3 = u2, l3 = 1;
      for (; !a3.isTextblock; a3 = a3.firstChild) l3++;
      if (o2.canReplace(o2.childCount, o2.childCount, a3.content)) {
        if (n2) {
          let o3 = i.y.empty;
          for (let e11 = s3.length - 1; e11 >= 0; e11--) o3 = i.y.from(s3[e11].copy(o3));
          n2(e10.tr.step(new r.w(t10.pos - s3.length, t10.pos + u2.nodeSize, t10.pos + l3, t10.pos + u2.nodeSize - l3, new i.k(o3, s3.length, 0), 0, true)).scrollIntoView());
        }
        return true;
      }
    }
    return false;
  }
  function R(e10) {
    return function(t10, n2) {
      let r2 = t10.selection, i2 = e10 < 0 ? r2.$from : r2.$to, s2 = i2.depth;
      for (; i2.node(s2).isInline; ) {
        if (!s2) return false;
        s2--;
      }
      return !!i2.node(s2).isTextblock && (n2 && n2(t10.tr.setSelection(o.k.create(t10.doc, e10 < 0 ? i2.start(s2) : i2.end(s2)))), true);
    };
  }
  let A = R(-1), P = R(1);
  function I(e10, t10 = null) {
    return function(n2, i2) {
      let { $from: o2, $to: s2 } = n2.selection, a2 = o2.blockRange(s2), l2 = a2 && (0, r.H)(a2, e10, t10);
      return !!l2 && (i2 && i2(n2.tr.wrap(a2, l2).scrollIntoView()), true);
    };
  }
  function z(e10, t10 = null) {
    return function(n2, r2) {
      let i2 = false;
      for (let r3 = 0; r3 < n2.selection.ranges.length && !i2; r3++) {
        let { $from: { pos: o2 }, $to: { pos: s2 } } = n2.selection.ranges[r3];
        n2.doc.nodesBetween(o2, s2, (r4, o3) => {
          if (i2) return false;
          if (!(!r4.isTextblock || r4.hasMarkup(e10, t10))) if (r4.type == e10) i2 = true;
          else {
            let t11 = n2.doc.resolve(o3), r5 = t11.index();
            i2 = t11.parent.canReplaceWith(r5, r5 + 1, e10);
          }
        });
      }
      if (!i2) return false;
      if (r2) {
        let i3 = n2.tr;
        for (let r3 = 0; r3 < n2.selection.ranges.length; r3++) {
          let { $from: { pos: o2 }, $to: { pos: s2 } } = n2.selection.ranges[r3];
          i3.setBlockType(o2, s2, e10, t10);
        }
        r2(i3.scrollIntoView());
      }
      return true;
    };
  }
  function $(...e10) {
    return function(t10, n2, r2) {
      for (let i2 = 0; i2 < e10.length; i2++) if (e10[i2](t10, n2, r2)) return true;
      return false;
    };
  }
  let D = $(s, l, h), N = $(s, g, y), j = { Enter: $(x, E, C, (e10, t10) => {
    if (e10.selection instanceof o.C && e10.selection.node.isBlock) {
      let { $from: n3 } = e10.selection;
      return !!n3.parentOffset && !!(0, r.J)(e10.doc, n3.pos) && (t10 && t10(e10.tr.split(n3.pos).scrollIntoView()), true);
    }
    if (!e10.selection.$from.depth) return false;
    let n2 = e10.tr;
    !e10.selection.empty && (e10.selection instanceof o.k || e10.selection instanceof o.i) && n2.deleteSelection();
    let { $from: i2 } = n2.selection, s2 = n2.steps.length, a2 = [], l2, d2, c2 = false, u2 = false;
    for (let e11 = i2.depth; ; e11--) {
      if (i2.node(e11).isBlock) {
        let t11;
        c2 = i2.end(e11) == i2.pos + (i2.depth - e11), u2 = i2.start(e11) == i2.pos - (i2.depth - e11), d2 = M(i2.node(e11 - 1).contentMatchAt(i2.indexAfter(e11 - 1)));
        a2.unshift(t11 || (c2 && d2 ? { type: d2 } : null)), l2 = e11;
        break;
      }
      if (1 == e11) return false;
      a2.unshift(null);
    }
    let p2 = i2.pos, h2 = (0, r.J)(n2.doc, p2, a2.length, a2);
    if (h2 || (a2[0] = d2 ? { type: d2 } : null, h2 = (0, r.J)(n2.doc, p2, a2.length, a2)), !h2) return false;
    if (n2.split(p2, a2.length, a2), !c2 && u2 && i2.node(l2).type != d2) {
      let e11 = n2.mapping.slice(s2), t11 = e11.map(i2.before(l2)), r2 = n2.doc.resolve(t11);
      d2 && i2.node(l2 - 1).canReplaceWith(r2.index(), r2.index() + 1, d2) && n2.setNodeMarkup(e11.map(i2.before(l2)), d2);
    }
    return t10 && t10(n2.scrollIntoView()), true;
  }), "Mod-Enter": S, Backspace: D, "Mod-Backspace": D, "Shift-Backspace": D, Delete: N, "Mod-Delete": N, "Mod-a": (e10, t10) => (t10 && t10(e10.tr.setSelection(new o.i(e10.doc))), true) }, B = { "Ctrl-h": j.Backspace, "Alt-Backspace": j["Mod-Backspace"], "Ctrl-d": j.Delete, "Ctrl-Alt-Backspace": j["Mod-Delete"], "Alt-Delete": j["Mod-Delete"], "Alt-d": j["Mod-Delete"], "Ctrl-a": A, "Ctrl-e": P };
  for (let e10 in j) B[e10] = j[e10];
  function V(e10, t10) {
    return e10 instanceof i.Q ? t10 == e10 : e10.indexOf(t10) > -1;
  }
  "u" > typeof navigator ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : "u" > typeof os && os.platform && os.platform(), e.s(["J", 0, $, "a", 0, E, "b", 0, s, "A", 0, S, "I", 0, l, "W", 0, w, "$", 0, g, "_", 0, d, "U", 0, c, "v", 0, b, "M", 0, k, "N", 0, C, "V", 0, x, "n", 0, h, "O", 0, y, "X", 0, T, "m", 0, P, "x", 0, A, "s", 0, z, "K", 0, I], 150215);
  var L = e.i(615505), H = e.i(638193);
  let W = "u" > typeof navigator && /Mac|iP(hone|[oa]d)/.test(navigator.platform), K = "u" > typeof navigator && /Win/.test(navigator.platform);
  function F(e10, t10, n2 = true) {
    return t10.altKey && (e10 = "Alt-" + e10), t10.ctrlKey && (e10 = "Ctrl-" + e10), t10.metaKey && (e10 = "Meta-" + e10), n2 && t10.shiftKey && (e10 = "Shift-" + e10), e10;
  }
  function U(e10) {
    return new o.x({ props: { handleKeyDown: q(e10) } });
  }
  function q(e10) {
    let t10 = (function(e11) {
      let t11 = /* @__PURE__ */ Object.create(null);
      for (let n2 in e11) t11[(function(e12) {
        let t12, n3, r2, i2, o2 = e12.split(/-(?!$)/), s2 = o2[o2.length - 1];
        "Space" == s2 && (s2 = " ");
        for (let e13 = 0; e13 < o2.length - 1; e13++) {
          let s3 = o2[e13];
          if (/^(cmd|meta|m)$/i.test(s3)) i2 = true;
          else if (/^a(lt)?$/i.test(s3)) t12 = true;
          else if (/^(c|ctrl|control)$/i.test(s3)) n3 = true;
          else if (/^s(hift)?$/i.test(s3)) r2 = true;
          else if (/^mod$/i.test(s3)) W ? i2 = true : n3 = true;
          else throw Error("Unrecognized modifier name: " + s3);
        }
        return t12 && (s2 = "Alt-" + s2), n3 && (s2 = "Ctrl-" + s2), i2 && (s2 = "Meta-" + s2), r2 && (s2 = "Shift-" + s2), s2;
      })(n2)] = e11[n2];
      return t11;
    })(e10);
    return function(e11, n2) {
      let r2 = (0, H.R)(n2), i2, o2 = t10[F(r2, n2)];
      if (o2 && o2(e11.state, e11.dispatch, e11)) return true;
      if (1 == r2.length && " " != r2) {
        if (n2.shiftKey) {
          let i3 = t10[F(r2, n2, false)];
          if (i3 && i3(e11.state, e11.dispatch, e11)) return true;
        }
        if ((n2.altKey || n2.metaKey || n2.ctrlKey) && !(K && n2.ctrlKey && n2.altKey) && (i2 = H.j[n2.keyCode]) && i2 != r2) {
          let r3 = t10[F(i2, n2)];
          if (r3 && r3(e11.state, e11.dispatch, e11)) return true;
        }
      }
      return false;
    };
  }
  function J(e10) {
    let { state: t10, transaction: n2 } = e10, { selection: r2 } = n2, { doc: i2 } = n2, { storedMarks: o2 } = n2;
    return { ...t10, apply: t10.apply.bind(t10), applyTransaction: t10.applyTransaction.bind(t10), plugins: t10.plugins, schema: t10.schema, reconfigure: t10.reconfigure.bind(t10), toJSON: t10.toJSON.bind(t10), get storedMarks() {
      return o2;
    }, get selection() {
      return r2;
    }, get doc() {
      return i2;
    }, get tr() {
      return r2 = n2.selection, i2 = n2.doc, o2 = n2.storedMarks, n2;
    } };
  }
  e.s(["v", 0, q, "w", 0, U], 270225);
  var _ = class e10 {
    constructor(e11) {
      this.editor = e11.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e11.state;
    }
    get hasCustomState() {
      return !!this.customState;
    }
    get state() {
      return this.customState || this.editor.state;
    }
    get commands() {
      let { rawCommands: e11, editor: t10, state: n2 } = this, { view: r2 } = t10, { tr: i2 } = n2, o2 = this.buildProps(i2);
      return Object.fromEntries(Object.entries(e11).map(([e12, t11]) => [e12, (...e13) => {
        let n3 = t11(...e13)(o2);
        return i2.getMeta("preventDispatch") || this.hasCustomState || r2.dispatch(i2), n3;
      }]));
    }
    get chain() {
      return () => this.createChain();
    }
    get can() {
      return () => this.createCan();
    }
    createChain(e11, t10 = true) {
      let { rawCommands: n2, editor: r2, state: i2 } = this, { view: o2 } = r2, s2 = [], a2 = !!e11, l2 = e11 || i2.tr, d2 = () => (a2 || !t10 || l2.getMeta("preventDispatch") || this.hasCustomState || o2.dispatch(l2), s2.every((e12) => true === e12)), c2 = { ...Object.fromEntries(Object.entries(n2).map(([e12, n3]) => [e12, (...e13) => {
        let r3 = this.buildProps(l2, t10), i3 = n3(...e13)(r3);
        return s2.push(i3), c2;
      }])), run: d2 };
      return c2;
    }
    static createFakeChain() {
      let e11 = new Proxy({}, { get: (t10, n2) => {
        if ("then" !== n2) return "run" === n2 ? () => false : () => e11;
      } });
      return e11;
    }
    createCan(e11) {
      let { rawCommands: t10, state: n2 } = this, r2 = e11 || n2.tr, i2 = this.buildProps(r2, false);
      return { ...Object.fromEntries(Object.entries(t10).map(([e12, t11]) => [e12, (...e13) => t11(...e13)({ ...i2, dispatch: void 0 })])), chain: () => this.createChain(r2, false) };
    }
    static createFallbackCan() {
      let t10 = e10.createFakeChain();
      return new Proxy({ chain: () => t10 }, { get: (e11, t11) => {
        if ("then" !== t11) return "chain" === t11 ? e11.chain : () => false;
      } });
    }
    buildProps(e11, t10 = true) {
      let { rawCommands: n2, editor: r2, state: i2 } = this, { view: o2 } = r2, s2 = { tr: e11, editor: r2, view: o2, state: J({ state: i2, transaction: e11 }), dispatch: t10 ? () => void 0 : void 0, chain: () => this.createChain(e11, t10), can: () => this.createCan(e11), get commands() {
        return Object.fromEntries(Object.entries(n2).map(([e12, t11]) => [e12, (...e13) => t11(...e13)(s2)]));
      } };
      return s2;
    }
  };
  let X = () => ({ editor: e10, view: t10 }) => (requestAnimationFrame(() => {
    if (!e10.isDestroyed) {
      var n2;
      t10.dom.blur(), null == (n2 = window) || null == (n2 = n2.getSelection()) || n2.removeAllRanges();
    }
  }), true), Y = (e10 = true) => ({ commands: t10 }) => t10.setContent("", { emitUpdate: e10 }), G = () => ({ state: e10, tr: t10, dispatch: n2 }) => {
    let { selection: i2 } = t10, { ranges: o2 } = i2;
    return !n2 || (o2.forEach(({ $from: n3, $to: i3 }) => {
      e10.doc.nodesBetween(n3.pos, i3.pos, (e11, n4) => {
        if (e11.type.isText) return;
        let { doc: i4, mapping: o3 } = t10, s2 = i4.resolve(o3.map(n4)), a2 = i4.resolve(o3.map(n4 + e11.nodeSize)), l2 = s2.blockRange(a2);
        if (!l2) return;
        let d2 = (0, r.j)(l2);
        if (e11.type.isTextblock) {
          let { defaultType: e12 } = s2.parent.contentMatchAt(s2.index());
          t10.setNodeMarkup(l2.start, e12);
        }
        (d2 || 0 === d2) && t10.lift(l2, d2);
      });
    }), true);
  }, Q = (e10) => (t10) => e10(t10), Z = () => ({ state: e10, dispatch: t10 }) => E(e10, t10), ee = (e10, t10) => ({ editor: n2, tr: r2 }) => {
    let { state: i2 } = n2, s2 = i2.doc.slice(e10.from, e10.to);
    r2.deleteRange(e10.from, e10.to);
    let a2 = r2.mapping.map(t10);
    return r2.insert(a2, s2.content), r2.setSelection(new o.k(r2.doc.resolve(Math.max(a2 - 1, 0)))), true;
  }, et = () => ({ tr: e10, dispatch: t10 }) => {
    let { selection: n2 } = e10, r2 = n2.$anchor.node();
    if (r2.content.size > 0) return false;
    let i2 = e10.selection.$anchor;
    for (let n3 = i2.depth; n3 > 0; n3 -= 1) if (i2.node(n3).type === r2.type) {
      if (t10) {
        let t11 = i2.before(n3), r3 = i2.after(n3);
        e10.delete(t11, r3).scrollIntoView();
      }
      return true;
    }
    return false;
  };
  function en(e10, t10) {
    if ("string" == typeof e10) {
      if (!t10.nodes[e10]) throw Error(`There is no node type named '${e10}'. Maybe you forgot to add the extension?`);
      return t10.nodes[e10];
    }
    return e10;
  }
  let er = (e10) => ({ tr: t10, state: n2, dispatch: r2 }) => {
    let i2 = en(e10, n2.schema), o2 = t10.selection.$anchor;
    for (let e11 = o2.depth; e11 > 0; e11 -= 1) if (o2.node(e11).type === i2) {
      if (r2) {
        let n3 = o2.before(e11), r3 = o2.after(e11);
        t10.delete(n3, r3).scrollIntoView();
      }
      return true;
    }
    return false;
  }, ei = (e10) => ({ tr: t10, dispatch: n2 }) => {
    let { from: r2, to: i2 } = e10;
    return n2 && t10.delete(r2, i2), true;
  }, eo = (e10, t10, n2) => {
    var r2;
    return !e10.parent.isInline || "left" === n2 && e10.pos > e10.start() || "right" === n2 && e10.pos < e10.end() ? e10.pos : (r2 = t10.nodes[e10.parent.type.name].spec).content && /^text(\*|\+)/.test(r2.content) ? "left" === n2 ? e10.start() - 1 : e10.end() + 1 : e10.pos;
  }, es = () => ({ state: e10, dispatch: t10 }) => {
    if (e10.selection.empty) return false;
    if (t10) {
      let n2 = e10.tr, { ranges: r2 } = e10.selection, i2 = n2.steps.length;
      r2.forEach((t11) => {
        let r3, o2 = n2.mapping.slice(i2), s2 = n2.doc.resolve(o2.map(t11.$from.pos)), a2 = n2.doc.resolve(o2.map(t11.$to.pos)), { from: l2, to: d2 } = { from: eo(s2, r3 = e10.schema, "left"), to: eo(a2, r3, "right") };
        n2.deleteRange(l2, d2);
      }), n2.selection.empty || n2.setSelection(o.k.near(n2.doc.resolve(n2.selection.from))), n2.scrollIntoView(), t10(n2);
    }
    return true;
  }, ea = () => ({ commands: e10 }) => e10.keyboardShortcut("Enter"), el = () => ({ state: e10, dispatch: t10 }) => S(e10, t10);
  function ed(e10) {
    return "[object RegExp]" === Object.prototype.toString.call(e10);
  }
  function ec(e10, t10, n2 = { strict: true }) {
    let r2 = Object.keys(t10);
    return !r2.length || r2.every((r3) => n2.strict ? t10[r3] === e10[r3] : ed(t10[r3]) ? t10[r3].test(e10[r3]) : t10[r3] === e10[r3]);
  }
  function eu(e10, t10, n2 = {}) {
    return e10.find((e11) => e11.type === t10 && ec(Object.fromEntries(Object.keys(n2).map((t11) => [t11, e11.attrs[t11]])), n2));
  }
  function ep(e10, t10, n2 = {}) {
    return !!eu(e10, t10, n2);
  }
  function eh(e10, t10, n2) {
    if (!e10 || !t10) return;
    let r2 = e10.parent.childAfter(e10.parentOffset);
    if (r2.node && r2.node.marks.some((e11) => e11.type === t10) || (r2 = e10.parent.childBefore(e10.parentOffset)), !r2.node || !r2.node.marks.some((e11) => e11.type === t10)) return;
    if (!n2) {
      let e11 = r2.node.marks.find((e12) => e12.type === t10);
      e11 && (n2 = e11.attrs);
    }
    if (!eu([...r2.node.marks], t10, n2)) return;
    let i2 = r2.index, o2 = e10.start() + r2.offset, s2 = i2 + 1, a2 = o2 + r2.node.nodeSize;
    for (; i2 > 0 && ep([...e10.parent.child(i2 - 1).marks], t10, n2); ) i2 -= 1, o2 -= e10.parent.child(i2).nodeSize;
    for (; s2 < e10.parent.childCount && ep([...e10.parent.child(s2).marks], t10, n2); ) a2 += e10.parent.child(s2).nodeSize, s2 += 1;
    return { from: o2, to: a2 };
  }
  function ef(e10, t10) {
    if ("string" == typeof e10) {
      if (!t10.marks[e10]) throw Error(`There is no mark type named '${e10}'. Maybe you forgot to add the extension?`);
      return t10.marks[e10];
    }
    return e10;
  }
  let em = (e10, t10) => ({ tr: n2, state: r2, dispatch: i2 }) => {
    let s2 = ef(e10, r2.schema), { doc: a2, selection: l2 } = n2, { $from: d2, from: c2, to: u2 } = l2;
    if (i2) {
      let e11 = eh(d2, s2, t10);
      if (e11 && e11.from <= c2 && e11.to >= u2) {
        let t11 = o.k.create(a2, e11.from, e11.to);
        n2.setSelection(t11);
      }
    }
    return true;
  }, eg = (e10) => (t10) => {
    let n2 = "function" == typeof e10 ? e10(t10) : e10;
    for (let e11 = 0; e11 < n2.length; e11 += 1) if (n2[e11](t10)) return true;
    return false;
  };
  function ey(e10) {
    return e10 instanceof o.k;
  }
  function ev(e10 = 0, t10 = 0, n2 = 0) {
    return Math.min(Math.max(e10, t10), n2);
  }
  function eb(e10, t10 = null) {
    if (!t10) return null;
    let n2 = o.e.atStart(e10), r2 = o.e.atEnd(e10);
    if ("start" === t10 || true === t10) return n2;
    if ("end" === t10) return r2;
    let i2 = n2.from, s2 = r2.to;
    return "all" === t10 ? o.k.create(e10, ev(0, i2, s2), ev(e10.content.size, i2, s2)) : o.k.create(e10, ev(t10, i2, s2), ev(t10, i2, s2));
  }
  function ew() {
    return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
  }
  function ek() {
    return ["iPad Simulator", "iPhone Simulator", "iPod Simulator", "iPad", "iPhone", "iPod"].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
  }
  let ex = (e10 = null, t10 = {}) => ({ editor: n2, view: r2, tr: i2, dispatch: o2 }) => {
    t10 = { scrollIntoView: true, ...t10 };
    let s2 = () => {
      (ek() || ew()) && r2.dom.focus(), "u" > typeof navigator && /^((?!chrome|android).)*safari/i.test(navigator.userAgent) && !ek() && !ew() && r2.dom.focus({ preventScroll: true }), requestAnimationFrame(() => {
        !n2.isDestroyed && (r2.focus(), (null == t10 ? void 0 : t10.scrollIntoView) && n2.commands.scrollIntoView());
      });
    };
    try {
      if (r2.hasFocus() && null === e10 || false === e10) return true;
    } catch {
      return false;
    }
    if (o2 && null === e10 && !ey(n2.state.selection)) return s2(), true;
    let a2 = eb(i2.doc, e10) || n2.state.selection, l2 = n2.state.selection.eq(a2);
    return o2 && (l2 || i2.setSelection(a2), l2 && i2.storedMarks && i2.setStoredMarks(i2.storedMarks), s2()), true;
  }, eM = (e10, t10) => (n2) => e10.every((e11, r2) => t10(e11, { ...n2, index: r2 })), eS = (e10, t10) => ({ tr: n2, commands: r2 }) => r2.insertContentAt({ from: n2.selection.from, to: n2.selection.to }, e10, t10), eE = (e10) => {
    let t10 = e10.childNodes;
    for (let n2 = t10.length - 1; n2 >= 0; n2 -= 1) {
      let r2 = t10[n2];
      3 === r2.nodeType && r2.nodeValue && /^(\n\s\s|\n)$/.test(r2.nodeValue) ? e10.removeChild(r2) : 1 === r2.nodeType && eE(r2);
    }
    return e10;
  };
  function eC(e10) {
    if ("u" < typeof window) throw Error("[tiptap error]: there is no window object available, so this function cannot be used");
    let t10 = `<body>${e10}</body>`;
    return eE(new window.DOMParser().parseFromString(t10, "text/html").body);
  }
  function eT(e10) {
    return "function" == typeof (null == e10 ? void 0 : e10.nodesBetween);
  }
  function eO(e10, t10, n2) {
    if (eT(e10)) return e10;
    let r2 = "object" == typeof e10 && null !== e10;
    n2 = { slice: true, parseOptions: {}, ...n2 };
    let o2 = "string" == typeof e10;
    if (r2) try {
      if (Array.isArray(e10) && e10.length > 0) return i.y.fromArray(e10.map((e11) => t10.nodeFromJSON(e11)));
      let r3 = t10.nodeFromJSON(e10);
      return n2.errorOnInvalidContent && r3.check(), r3;
    } catch (r3) {
      if (n2.errorOnInvalidContent) throw Error("[tiptap error]: Invalid JSON content", { cause: r3 });
      return console.warn("[tiptap warn]: Invalid content.", "Passed value:", e10, "Error:", r3), eO("", t10, n2);
    }
    if (o2) {
      if (n2.errorOnInvalidContent) {
        let r4 = false, o3 = "", s2 = new i.B({ topNode: t10.spec.topNode, marks: t10.spec.marks, nodes: t10.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: { content: "inline*", group: "block", parseDOM: [{ tag: "*", getAttrs: (e11) => (r4 = true, o3 = "string" == typeof e11 ? e11 : e11.outerHTML, null) }] } }) });
        if (n2.slice ? i.p.fromSchema(s2).parseSlice(eC(e10), n2.parseOptions) : i.p.fromSchema(s2).parse(eC(e10), n2.parseOptions), n2.errorOnInvalidContent && r4) throw Error("[tiptap error]: Invalid HTML content", { cause: Error(`Invalid element found: ${o3}`) });
      }
      let r3 = i.p.fromSchema(t10);
      return n2.slice ? r3.parseSlice(eC(e10), n2.parseOptions).content : r3.parse(eC(e10), n2.parseOptions);
    }
    return eO("", t10, n2);
  }
  function eR(e10) {
    return !("type" in e10);
  }
  function eA(e10, t10, n2) {
    let i2 = e10.steps.length - 1;
    if (i2 < t10) return;
    let s2 = e10.steps[i2];
    if (!(s2 instanceof r.z || s2 instanceof r.w)) return;
    let a2 = e10.mapping.maps[i2], l2 = 0;
    a2.forEach((e11, t11, n3, r2) => {
      0 === l2 && (l2 = r2);
    }), e10.setSelection(o.e.near(e10.doc.resolve(l2), n2));
  }
  let eP = (e10, t10, n2) => ({ tr: r2, dispatch: o2, editor: s2 }) => {
    if (o2) {
      let o3, l2;
      n2 = { parseOptions: s2.options.parseOptions, updateSelection: true, applyInputRules: false, applyPasteRules: false, ...n2 };
      let d2 = (e11) => {
        s2.emit("contentError", { editor: s2, error: e11, disableCollaboration: () => {
          "collaboration" in s2.storage && "object" == typeof s2.storage.collaboration && s2.storage.collaboration && (s2.storage.collaboration.isDisabled = true);
        } });
      }, c2 = { preserveWhitespace: "full", ...n2.parseOptions };
      if (!n2.errorOnInvalidContent && !s2.options.enableContentCheck && s2.options.emitContentError) try {
        eO(t10, s2.schema, { parseOptions: c2, errorOnInvalidContent: true });
      } catch (e11) {
        d2(e11);
      }
      try {
        var a2;
        o3 = eO(t10, s2.schema, { parseOptions: c2, errorOnInvalidContent: null != (a2 = n2.errorOnInvalidContent) ? a2 : s2.options.enableContentCheck });
      } catch (e11) {
        return d2(e11), false;
      }
      let { from: u2, to: p2 } = "number" == typeof e10 ? { from: e10, to: e10 } : { from: e10.from, to: e10.to }, h2 = true, f2 = true, m2 = eR(o3) ? o3.content : [o3];
      if (m2.forEach((e11) => {
        e11.check(), h2 = !!h2 && e11.isText && 0 === e11.marks.length, f2 = !!f2 && e11.isBlock;
      }), u2 === p2 && f2) {
        let { parent: e11 } = r2.doc.resolve(u2);
        !e11.isTextblock || e11.type.spec.code || e11.childCount || (u2 -= 1, p2 += 1);
      }
      if (h2) l2 = Array.isArray(t10) ? t10.map((e11) => e11.text || "").join("") : eT(t10) ? m2.map((e11) => {
        var t11;
        return null != (t11 = e11.text) ? t11 : "";
      }).join("") : "object" == typeof t10 && t10 && t10.text ? t10.text : t10, r2.insertText(l2, u2, p2);
      else {
        l2 = i.y.from(m2);
        let e11 = r2.doc.resolve(u2), t11 = e11.node(), n3 = 0 === e11.parentOffset, o4 = t11.isText || t11.isTextblock, s3 = t11.content.size > 0;
        n3 && o4 && s3 && f2 && (u2 = Math.max(0, u2 - 1)), r2.replaceWith(u2, p2, m2);
      }
      n2.updateSelection && eA(r2, r2.steps.length - 1, -1), n2.applyInputRules && r2.setMeta("applyInputRules", { from: u2, text: l2 }), n2.applyPasteRules && r2.setMeta("applyPasteRules", { from: u2, text: l2 });
    }
    return true;
  };
  function eI(e10) {
    for (let t10 = 0; t10 < e10.edgeCount; t10 += 1) {
      let { type: n2 } = e10.edge(t10);
      if (n2.isTextblock && !n2.hasRequiredAttrs()) return n2;
    }
    return null;
  }
  let ez = (e10 = {}) => ({ tr: t10, dispatch: n2, editor: r2 }) => {
    let i2, o2, { pos: s2, attrs: a2, content: l2, updateSelection: d2 = true } = e10, c2 = eI((i2 = "number" == typeof s2 ? t10.doc.resolve(s2) : s2 || t10.selection.$from).parent.contentMatchAt(i2.index()));
    if (!c2) return false;
    let u2 = Object.keys(c2.spec.attrs || {}), p2 = a2 ? Object.fromEntries(Object.entries(a2).filter(([e11]) => u2.includes(e11))) : {};
    if (l2) {
      let e11 = eO(l2, r2.schema);
      o2 = c2.createAndFill(p2, e11);
    } else o2 = c2.createAndFill(p2);
    return !!o2 && (n2 && (t10.insert(i2.pos, o2), d2 && eA(t10, t10.steps.length - 1, -1)), true);
  }, e$ = () => ({ state: e10, dispatch: t10 }) => b(e10, t10), eD = () => ({ state: e10, dispatch: t10 }) => w(e10, t10), eN = () => ({ state: e10, dispatch: t10 }) => l(e10, t10), ej = () => ({ state: e10, dispatch: t10 }) => g(e10, t10), eB = () => ({ state: e10, dispatch: t10, tr: n2 }) => {
    try {
      let i2 = (0, r.y)(e10.doc, e10.selection.$from.pos, -1);
      if (null == i2) return false;
      return n2.join(i2, 2), t10 && t10(n2), true;
    } catch {
      return false;
    }
  }, eV = () => ({ state: e10, dispatch: t10, tr: n2 }) => {
    try {
      let i2 = (0, r.y)(e10.doc, e10.selection.$from.pos, 1);
      if (null == i2) return false;
      return n2.join(i2, 2), t10 && t10(n2), true;
    } catch {
      return false;
    }
  }, eL = () => ({ state: e10, dispatch: t10 }) => d(e10, t10), eH = () => ({ state: e10, dispatch: t10 }) => c(e10, t10);
  function eW() {
    return "u" > typeof navigator && /Mac/.test(navigator.platform);
  }
  let eK = (e10) => ({ editor: t10, view: n2, tr: r2, dispatch: i2 }) => {
    let o2 = (function(e11) {
      let t11, n3, r3, i3, o3 = e11.split(/-(?!$)/), s3 = o3[o3.length - 1];
      "Space" === s3 && (s3 = " ");
      for (let e12 = 0; e12 < o3.length - 1; e12 += 1) {
        let s4 = o3[e12];
        if (/^(cmd|meta|m)$/i.test(s4)) i3 = true;
        else if (/^a(lt)?$/i.test(s4)) t11 = true;
        else if (/^(c|ctrl|control)$/i.test(s4)) n3 = true;
        else if (/^s(hift)?$/i.test(s4)) r3 = true;
        else if (/^mod$/i.test(s4)) ek() || eW() ? i3 = true : n3 = true;
        else throw Error(`Unrecognized modifier name: ${s4}`);
      }
      return t11 && (s3 = `Alt-${s3}`), n3 && (s3 = `Ctrl-${s3}`), i3 && (s3 = `Meta-${s3}`), r3 && (s3 = `Shift-${s3}`), s3;
    })(e10).split(/-(?!$)/), s2 = o2.find((e11) => !["Alt", "Ctrl", "Meta", "Shift"].includes(e11)), a2 = new KeyboardEvent("keydown", { key: "Space" === s2 ? " " : s2, altKey: o2.includes("Alt"), ctrlKey: o2.includes("Ctrl"), metaKey: o2.includes("Meta"), shiftKey: o2.includes("Shift"), bubbles: true, cancelable: true }), l2 = t10.captureTransaction(() => {
      n2.someProp("handleKeyDown", (e11) => e11(n2, a2));
    });
    return null == l2 || l2.steps.forEach((e11) => {
      let t11 = e11.map(r2.mapping);
      t11 && i2 && r2.maybeStep(t11);
    }), true;
  };
  function eF(e10, t10, n2 = {}) {
    let { from: r2, to: i2, empty: o2 } = e10.selection, s2 = t10 ? en(t10, e10.schema) : null, a2 = [];
    e10.doc.nodesBetween(r2, i2, (e11, t11) => {
      if (e11.isText) return;
      let n3 = Math.max(r2, t11), o3 = Math.min(i2, t11 + e11.nodeSize);
      a2.push({ node: e11, from: n3, to: o3 });
    });
    let l2 = i2 - r2, d2 = a2.filter((e11) => !s2 || s2.name === e11.node.type.name).filter((e11) => ec(e11.node.attrs, n2, { strict: false }));
    return o2 ? !!d2.length : d2.reduce((e11, t11) => e11 + t11.to - t11.from, 0) >= l2;
  }
  let eU = (e10, t10 = {}) => ({ state: n2, dispatch: r2 }) => !!eF(n2, en(e10, n2.schema), t10) && k(n2, r2), eq = () => ({ state: e10, dispatch: t10 }) => C(e10, t10), eJ = (e10) => ({ state: t10, dispatch: n2 }) => {
    var o2;
    return (o2 = en(e10, t10.schema), function(e11, t11) {
      let { $from: n3, $to: s2 } = e11.selection, a2 = n3.blockRange(s2, (e12) => e12.childCount > 0 && V(o2, e12.firstChild.type));
      return !!a2 && (!t11 || (V(o2, n3.node(a2.depth - 1).type) ? (function(e12, t12, n4) {
        let o3 = e12.tr, s3 = n4.end, a3 = n4.$to.end(n4.depth), l2 = n4.parent.child(n4.endIndex - 1).type;
        s3 < a3 && (o3.step(new r.w(s3 - 1, a3, s3, a3, new i.k(i.y.from(l2.create(null, n4.parent.copy())), 1, 0), 1, true)), n4 = new i.z(o3.doc.resolve(n4.$from.pos), o3.doc.resolve(a3), n4.depth));
        let d2 = (0, r.j)(n4);
        if (null == d2) return false;
        o3.lift(n4, d2);
        let c2 = o3.doc.resolve(o3.mapping.map(s3, -1) - 1);
        return (0, r.n)(o3.doc, c2.pos) && c2.nodeBefore.type == c2.nodeAfter.type && o3.join(c2.pos), t12(o3.scrollIntoView()), true;
      })(e11, t11, a2) : (function(e12, t12, n4) {
        let o3 = e12.tr, s3 = n4.parent;
        for (let e13 = n4.end, t13 = n4.endIndex - 1, r2 = n4.startIndex; t13 > r2; t13--) e13 -= s3.child(t13).nodeSize, o3.delete(e13 - 1, e13 + 1);
        let a3 = o3.doc.resolve(n4.start), l2 = a3.nodeAfter;
        if (o3.mapping.map(n4.end) != n4.start + a3.nodeAfter.nodeSize) return false;
        let d2 = 0 == n4.startIndex, c2 = n4.endIndex == s3.childCount, u2 = a3.node(-1), p2 = a3.index(-1);
        if (!u2.canReplace(p2 + +!d2, p2 + 1, l2.content.append(c2 ? i.y.empty : i.y.from(s3)))) return false;
        let h2 = a3.pos, f2 = h2 + l2.nodeSize;
        return o3.step(new r.w(h2 - !!d2, f2 + +!!c2, h2 + 1, f2 - 1, new i.k((d2 ? i.y.empty : i.y.from(s3.copy(i.y.empty))).append(c2 ? i.y.empty : i.y.from(s3.copy(i.y.empty))), +!d2, +!c2), +!d2)), t12(o3.scrollIntoView()), true;
      })(e11, t11, a2)));
    })(t10, n2);
  }, e_ = () => ({ state: e10, dispatch: t10 }) => x(e10, t10);
  function eX(e10, t10) {
    return t10.nodes[e10] ? "node" : t10.marks[e10] ? "mark" : null;
  }
  function eY(e10, t10) {
    let n2 = "string" == typeof t10 ? [t10] : t10;
    return Object.keys(e10).reduce((t11, r2) => (n2.includes(r2) || (t11[r2] = e10[r2]), t11), {});
  }
  let eG = (e10, t10) => ({ tr: n2, state: r2, dispatch: i2 }) => {
    let o2 = null, s2 = null, a2 = eX("string" == typeof e10 ? e10 : e10.name, r2.schema);
    if (!a2) return false;
    "node" === a2 && (o2 = en(e10, r2.schema)), "mark" === a2 && (s2 = ef(e10, r2.schema));
    let l2 = false;
    return n2.selection.ranges.forEach((e11) => {
      r2.doc.nodesBetween(e11.$from.pos, e11.$to.pos, (e12, r3) => {
        o2 && o2 === e12.type && (l2 = true, i2 && n2.setNodeMarkup(r3, void 0, eY(e12.attrs, t10))), s2 && e12.marks.length && e12.marks.forEach((o3) => {
          s2 === o3.type && (l2 = true, i2 && n2.addMark(r3, r3 + e12.nodeSize, s2.create(eY(o3.attrs, t10))));
        });
      });
    }), l2;
  }, eQ = () => ({ tr: e10, dispatch: t10 }) => (t10 && e10.scrollIntoView(), true), eZ = () => ({ tr: e10, dispatch: t10 }) => {
    if (t10) {
      let t11 = new o.i(e10.doc);
      e10.setSelection(t11);
    }
    return true;
  }, e0 = () => ({ state: e10, dispatch: t10 }) => h(e10, t10), e1 = () => ({ state: e10, dispatch: t10 }) => y(e10, t10), e2 = () => ({ state: e10, dispatch: t10 }) => T(e10, t10), e3 = () => ({ state: e10, dispatch: t10 }) => P(e10, t10), e5 = () => ({ state: e10, dispatch: t10 }) => A(e10, t10);
  function e9(e10, t10, n2 = {}, r2 = {}) {
    return eO(e10, t10, { slice: false, parseOptions: n2, errorOnInvalidContent: r2.errorOnInvalidContent });
  }
  let e4 = (e10, { errorOnInvalidContent: t10, emitUpdate: n2 = true, parseOptions: r2 = {} } = {}) => ({ editor: i2, tr: o2, dispatch: s2, commands: a2 }) => {
    let { doc: l2 } = o2;
    if ("full" !== r2.preserveWhitespace) {
      let a3 = e9(e10, i2.schema, r2, { errorOnInvalidContent: null != t10 ? t10 : i2.options.enableContentCheck });
      if (s2) {
        let e11 = eR(a3) ? a3.content : [a3];
        o2.replaceWith(0, l2.content.size, e11).setMeta("preventUpdate", !n2);
      }
      return true;
    }
    return s2 && o2.setMeta("preventUpdate", !n2), a2.insertContentAt({ from: 0, to: l2.content.size }, e10, { parseOptions: r2, errorOnInvalidContent: null != t10 ? t10 : i2.options.enableContentCheck });
  };
  function e8(e10, t10) {
    let n2 = ef(t10, e10.schema), { from: r2, to: i2, empty: o2 } = e10.selection, s2 = [];
    o2 ? (e10.storedMarks && s2.push(...e10.storedMarks), s2.push(...e10.selection.$head.marks())) : e10.doc.nodesBetween(r2, i2, (e11) => {
      s2.push(...e11.marks);
    });
    let a2 = s2.find((e11) => e11.type.name === n2.name);
    return a2 ? { ...a2.attrs } : {};
  }
  function e6(e10, t10) {
    let n2 = new r.h(e10);
    return t10.forEach((e11) => {
      e11.steps.forEach((e12) => {
        n2.step(e12);
      });
    }), n2;
  }
  function e7(e10, t10) {
    for (let n2 = e10.depth; n2 > 0; n2 -= 1) {
      let r2 = e10.node(n2);
      if (t10(r2)) return { pos: n2 > 0 ? e10.before(n2) : 0, start: e10.start(n2), depth: n2, node: r2 };
    }
  }
  function te(e10) {
    return (t10) => e7(t10.$from, e10);
  }
  function tt(e10, t10, n2) {
    return void 0 === e10.config[t10] && e10.parent ? tt(e10.parent, t10, n2) : "function" == typeof e10.config[t10] ? e10.config[t10].bind({ ...n2, parent: e10.parent ? tt(e10.parent, t10, n2) : null }) : e10.config[t10];
  }
  function tn(e10) {
    return e10.map((e11) => {
      let t10 = tt(e11, "addExtensions", { name: e11.name, options: e11.options, storage: e11.storage });
      return t10 ? [e11, ...tn(t10())] : e11;
    }).flat(10);
  }
  function tr(e10, t10) {
    let n2 = i.h.fromSchema(t10).serializeFragment(e10), r2 = document.implementation.createHTMLDocument().createElement("div");
    return r2.appendChild(n2), r2.innerHTML;
  }
  function ti(e10) {
    return "function" == typeof e10;
  }
  function to(e10, t10, ...n2) {
    return ti(e10) ? t10 ? e10.bind(t10)(...n2) : e10(...n2) : e10;
  }
  function ts(e10) {
    return { baseExtensions: e10.filter((e11) => "extension" === e11.type), nodeExtensions: e10.filter((e11) => "node" === e11.type), markExtensions: e10.filter((e11) => "mark" === e11.type) };
  }
  function ta(e10) {
    let t10 = [], { nodeExtensions: n2, markExtensions: r2 } = ts(e10), i2 = [...n2, ...r2], o2 = { default: null, validate: void 0, rendered: true, renderHTML: null, parseHTML: null, keepOnSplit: true, isRequired: false }, s2 = n2.filter((e11) => "text" !== e11.name).map((e11) => e11.name), a2 = r2.map((e11) => e11.name), l2 = [...s2, ...a2];
    return e10.forEach((e11) => {
      let n3 = tt(e11, "addGlobalAttributes", { name: e11.name, options: e11.options, storage: e11.storage, extensions: i2 });
      n3 && n3().forEach((e12) => {
        (Array.isArray(e12.types) ? e12.types : "*" === e12.types ? l2 : "nodes" === e12.types ? s2 : "marks" === e12.types ? a2 : []).forEach((n4) => {
          Object.entries(e12.attributes).forEach(([e13, r3]) => {
            t10.push({ type: n4, name: e13, attribute: { ...o2, ...r3 } });
          });
        });
      });
    }), i2.forEach((e11) => {
      let n3 = tt(e11, "addAttributes", { name: e11.name, options: e11.options, storage: e11.storage });
      n3 && Object.entries(n3()).forEach(([n4, r3]) => {
        let i3 = { ...o2, ...r3 };
        "function" == typeof (null == i3 ? void 0 : i3.default) && (i3.default = i3.default()), (null == i3 ? void 0 : i3.isRequired) && (null == i3 ? void 0 : i3.default) === void 0 && delete i3.default, t10.push({ type: e11.name, name: n4, attribute: i3 });
      });
    }), t10;
  }
  function tl(e10) {
    let t10 = [], n2 = (function(e11) {
      let t11 = [], n3 = "", r3 = false, i2 = false, o2 = 0, s2 = e11.length;
      for (let a2 = 0; a2 < s2; a2 += 1) {
        let s3 = e11[a2];
        if ("'" === s3 && !i2) {
          r3 = !r3, n3 += s3;
          continue;
        }
        if ('"' === s3 && !r3) {
          i2 = !i2, n3 += s3;
          continue;
        }
        if (!r3 && !i2) {
          if ("(" === s3) {
            o2 += 1, n3 += s3;
            continue;
          }
          if (")" === s3 && o2 > 0) {
            o2 -= 1, n3 += s3;
            continue;
          }
          if (";" === s3 && 0 === o2) {
            t11.push(n3), n3 = "";
            continue;
          }
        }
        n3 += s3;
      }
      return n3 && t11.push(n3), t11;
    })(e10 || ""), r2 = n2.length;
    for (let e11 = 0; e11 < r2; e11 += 1) {
      let r3 = n2[e11], i2 = r3.indexOf(":");
      if (-1 === i2) continue;
      let o2 = r3.slice(0, i2).trim(), s2 = r3.slice(i2 + 1).trim();
      o2 && s2 && t10.push([o2, s2]);
    }
    return t10;
  }
  function td(...e10) {
    return e10.filter((e11) => !!e11).reduce((e11, t10) => {
      let n2 = { ...e11 };
      return Object.entries(t10).forEach(([e12, t11]) => {
        if ("__proto__" === e12) return void Object.defineProperty(n2, e12, { configurable: true, enumerable: true, value: t11, writable: true });
        if (!n2[e12]) {
          n2[e12] = t11;
          return;
        }
        if ("class" === e12) {
          let r2 = t11 ? String(t11).split(" ") : [], i2 = n2[e12] ? n2[e12].split(" ") : [], o2 = r2.filter((e13) => !i2.includes(e13));
          n2[e12] = [...i2, ...o2].join(" ");
        } else if ("style" === e12) {
          let r2 = new Map([...tl(n2[e12]), ...tl(t11)]);
          n2[e12] = Array.from(r2.entries()).map(([e13, t12]) => `${e13}: ${t12}`).join("; ");
        } else n2[e12] = t11;
      }), n2;
    }, {});
  }
  function tc(e10, t10) {
    return t10.filter((t11) => t11.type === e10.type.name).filter((e11) => e11.attribute.rendered).map((t11) => t11.attribute.renderHTML ? t11.attribute.renderHTML(e10.attrs) || {} : { [t11.name]: e10.attrs[t11.name] }).reduce((e11, t11) => td(e11, t11), {});
  }
  function tu(e10, t10) {
    return "style" in e10 ? e10 : { ...e10, getAttrs: (n2) => {
      let r2 = e10.getAttrs ? e10.getAttrs(n2) : e10.attrs;
      if (false === r2) return false;
      let i2 = t10.reduce((e11, t11) => {
        var r3;
        let i3 = t11.attribute.parseHTML ? t11.attribute.parseHTML(n2) : "string" != typeof (r3 = n2.getAttribute(t11.name)) ? r3 : r3.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(r3) : "true" === r3 || "false" !== r3 && r3;
        return null == i3 ? e11 : { ...e11, [t11.name]: i3 };
      }, {});
      return { ...r2, ...i2 };
    } };
  }
  function tp(e10) {
    return Object.fromEntries(Object.entries(e10).filter(([e11, t10]) => !("attrs" === e11 && (function(e12 = {}) {
      return 0 === Object.keys(e12).length && e12.constructor === Object;
    })(t10)) && null != t10));
  }
  function th(e10) {
    var t10, n2;
    let r2 = {};
    return !(null == e10 || null == (t10 = e10.attribute) ? void 0 : t10.isRequired) && "default" in ((null == e10 ? void 0 : e10.attribute) || {}) && (r2.default = e10.attribute.default), (null == e10 || null == (n2 = e10.attribute) ? void 0 : n2.validate) !== void 0 && (r2.validate = e10.attribute.validate), [e10.name, r2];
  }
  function tf(e10, t10) {
    var n2;
    let r2 = ta(e10), { nodeExtensions: o2, markExtensions: s2 } = ts(e10), a2 = null == (n2 = o2.find((e11) => tt(e11, "topNode"))) ? void 0 : n2.name, l2 = Object.fromEntries(o2.map((n3) => {
      let i2 = r2.filter((e11) => e11.type === n3.name), o3 = { name: n3.name, options: n3.options, storage: n3.storage, editor: t10 }, s3 = tp({ ...e10.reduce((e11, t11) => {
        let r3 = tt(t11, "extendNodeSchema", o3);
        return { ...e11, ...r3 ? r3(n3) : {} };
      }, {}), content: to(tt(n3, "content", o3)), marks: to(tt(n3, "marks", o3)), group: to(tt(n3, "group", o3)), inline: to(tt(n3, "inline", o3)), atom: to(tt(n3, "atom", o3)), selectable: to(tt(n3, "selectable", o3)), draggable: to(tt(n3, "draggable", o3)), code: to(tt(n3, "code", o3)), whitespace: to(tt(n3, "whitespace", o3)), linebreakReplacement: to(tt(n3, "linebreakReplacement", o3)), defining: to(tt(n3, "defining", o3)), isolating: to(tt(n3, "isolating", o3)), attrs: Object.fromEntries(i2.map(th)) }), a3 = to(tt(n3, "parseHTML", o3));
      a3 && (s3.parseDOM = a3.map((e11) => tu(e11, i2)));
      let l3 = tt(n3, "renderHTML", o3);
      l3 && (s3.toDOM = (e11) => l3({ node: e11, HTMLAttributes: tc(e11, i2) }));
      let d3 = tt(n3, "renderText", o3);
      return d3 && (s3.toText = d3), [n3.name, s3];
    })), d2 = Object.fromEntries(s2.map((n3) => {
      let i2 = r2.filter((e11) => e11.type === n3.name), o3 = { name: n3.name, options: n3.options, storage: n3.storage, editor: t10 }, s3 = tp({ ...e10.reduce((e11, t11) => {
        let r3 = tt(t11, "extendMarkSchema", o3);
        return { ...e11, ...r3 ? r3(n3) : {} };
      }, {}), inclusive: to(tt(n3, "inclusive", o3)), excludes: to(tt(n3, "excludes", o3)), group: to(tt(n3, "group", o3)), spanning: to(tt(n3, "spanning", o3)), code: to(tt(n3, "code", o3)), attrs: Object.fromEntries(i2.map(th)) }), a3 = to(tt(n3, "parseHTML", o3));
      a3 && (s3.parseDOM = a3.map((e11) => tu(e11, i2)));
      let l3 = tt(n3, "renderHTML", o3);
      return l3 && (s3.toDOM = (e11) => l3({ mark: e11, HTMLAttributes: tc(e11, i2) })), [n3.name, s3];
    }));
    return new i.B({ topNode: a2, nodes: l2, marks: d2 });
  }
  function tm(e10) {
    return e10.sort((e11, t10) => {
      let n2 = tt(e11, "priority") || 100, r2 = tt(t10, "priority") || 100;
      return n2 > r2 ? -1 : +(n2 < r2);
    });
  }
  function tg(e10) {
    var t10;
    let n2 = tm(tn(e10)), r2 = Array.from(new Set((t10 = n2.map((e11) => e11.name)).filter((e11, n3) => t10.indexOf(e11) !== n3)));
    return r2.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${r2.map((e11) => `'${e11}'`).join(", ")}]. This can lead to issues.`), n2;
  }
  function ty(e10, t10) {
    return tf(tg(e10), t10);
  }
  function tv(e10, t10, n2) {
    let { from: r2, to: i2 } = t10, { blockSeparator: o2 = "\n\n", textSerializers: s2 = {} } = n2 || {}, a2 = "";
    return e10.nodesBetween(r2, i2, (e11, n3, l2, d2) => {
      e11.isBlock && n3 > r2 && (a2 += o2);
      let c2 = null == s2 ? void 0 : s2[e11.type.name];
      if (c2) return l2 && (a2 += c2({ node: e11, pos: n3, parent: l2, index: d2, range: t10 })), false;
      if (e11.isText) {
        var u2;
        a2 += null == e11 || null == (u2 = e11.text) ? void 0 : u2.slice(Math.max(r2, n3) - n3, i2 - n3);
      }
    }), a2;
  }
  function tb(e10, t10) {
    return tv(e10, { from: 0, to: e10.content.size }, t10);
  }
  function tw(e10) {
    return Object.fromEntries(Object.entries(e10.nodes).filter(([, e11]) => e11.spec.toText).map(([e11, t10]) => [e11, t10.spec.toText]));
  }
  function tk(e10, t10) {
    let n2 = eX("string" == typeof t10 ? t10 : t10.name, e10.schema);
    return "node" === n2 ? (function(e11, t11) {
      let n3 = en(t11, e11.schema), { from: r2, to: i2 } = e11.selection, o2 = [];
      e11.doc.nodesBetween(r2, i2, (e12) => {
        o2.push(e12);
      });
      let s2 = o2.reverse().find((e12) => e12.type.name === n3.name);
      return s2 ? { ...s2.attrs } : {};
    })(e10, t10) : "mark" === n2 ? e8(e10, t10) : {};
  }
  function tx(e10) {
    let t10, { mapping: n2, steps: r2 } = e10, i2 = [];
    return n2.maps.forEach((e11, t11) => {
      let o2 = [];
      if (e11.ranges.length) e11.forEach((e12, t12) => {
        o2.push({ from: e12, to: t12 });
      });
      else {
        let { from: e12, to: n3 } = r2[t11];
        if (void 0 === e12 || void 0 === n3) return;
        o2.push({ from: e12, to: n3 });
      }
      o2.forEach(({ from: e12, to: r3 }) => {
        let o3 = n2.slice(t11).map(e12, -1), s2 = n2.slice(t11).map(r3), a2 = n2.invert().map(o3, -1), l2 = n2.invert().map(s2);
        i2.push({ oldRange: { from: a2, to: l2 }, newRange: { from: o3, to: s2 } });
      });
    }), 1 === (t10 = (function(e11, t11 = JSON.stringify) {
      let n3 = {};
      return e11.filter((e12) => {
        let r3 = t11(e12);
        return !Object.prototype.hasOwnProperty.call(n3, r3) && (n3[r3] = true);
      });
    })(i2)).length ? t10 : t10.filter((e11, n3) => !t10.filter((e12, t11) => t11 !== n3).some((t11) => e11.oldRange.from >= t11.oldRange.from && e11.oldRange.to <= t11.oldRange.to && e11.newRange.from >= t11.newRange.from && e11.newRange.to <= t11.newRange.to));
  }
  function tM(e10, t10, n2) {
    let r2 = [];
    return e10 === t10 ? n2.resolve(e10).marks().forEach((t11) => {
      let i2 = eh(n2.resolve(e10), t11.type);
      i2 && r2.push({ mark: t11, ...i2 });
    }) : n2.nodesBetween(e10, t10, (e11, t11) => {
      e11 && (null == e11 ? void 0 : e11.nodeSize) !== void 0 && r2.push(...e11.marks.map((n3) => ({ from: t11, to: t11 + e11.nodeSize, mark: n3 })));
    }), r2;
  }
  function tS(e10, t10) {
    return t10.nodes[e10] || t10.marks[e10] || null;
  }
  function tE(e10, t10, n2) {
    return Object.fromEntries(Object.entries(n2).filter(([n3]) => {
      let r2 = e10.find((e11) => e11.type === t10 && e11.name === n3);
      return !!r2 && r2.attribute.keepOnSplit;
    }));
  }
  function tC(e10, t10, n2 = {}) {
    let { empty: r2, ranges: i2 } = e10.selection, o2 = t10 ? ef(t10, e10.schema) : null;
    if (r2) return !!(e10.storedMarks || e10.selection.$from.marks()).filter((e11) => !o2 || o2.name === e11.type.name).find((e11) => ec(e11.attrs, n2, { strict: false }));
    let s2 = 0, a2 = [];
    if (i2.forEach(({ $from: t11, $to: n3 }) => {
      let r3 = t11.pos, i3 = n3.pos;
      e10.doc.nodesBetween(r3, i3, (e11, t12) => {
        if (o2 && e11.inlineContent && !e11.type.allowsMarkType(o2)) return false;
        if (!e11.isText && !e11.marks.length) return;
        let n4 = Math.max(r3, t12), l3 = Math.min(i3, t12 + e11.nodeSize);
        s2 += l3 - n4, a2.push(...e11.marks.map((e12) => ({ mark: e12, from: n4, to: l3 })));
      });
    }), 0 === s2) return false;
    let l2 = a2.filter((e11) => !o2 || o2.name === e11.mark.type.name).filter((e11) => ec(e11.mark.attrs, n2, { strict: false })).reduce((e11, t11) => e11 + t11.to - t11.from, 0), d2 = a2.filter((e11) => !o2 || e11.mark.type !== o2 && e11.mark.type.excludes(o2)).reduce((e11, t11) => e11 + t11.to - t11.from, 0);
    return (l2 > 0 ? l2 + d2 : l2) >= s2;
  }
  function tT(e10, t10, n2 = {}) {
    if (!t10) return eF(e10, null, n2) || tC(e10, null, n2);
    let r2 = eX(t10, e10.schema);
    return "node" === r2 ? eF(e10, t10, n2) : "mark" === r2 && tC(e10, t10, n2);
  }
  function tO(e10, t10) {
    return Array.isArray(t10) ? t10.some((t11) => ("string" == typeof t11 ? t11 : t11.name) === e10.name) : t10;
  }
  function tR(e10, t10) {
    let { nodeExtensions: n2 } = ts(t10), r2 = n2.find((t11) => t11.name === e10);
    if (!r2) return false;
    let i2 = to(tt(r2, "group", { name: r2.name, options: r2.options, storage: r2.storage }));
    return "string" == typeof i2 && i2.split(" ").includes("list");
  }
  function tA(e10, { checkChildren: t10 = true, ignoreWhitespace: n2 = false } = {}) {
    if (n2) {
      if ("hardBreak" === e10.type.name) return true;
      if (e10.isText) {
        var r2;
        return !/\S/.test(null != (r2 = e10.text) ? r2 : "");
      }
    }
    if (e10.isText) return !e10.text;
    if (e10.isAtom || e10.isLeaf) return false;
    if (0 === e10.content.childCount) return true;
    if (t10) {
      let r3 = true;
      return e10.content.forEach((e11) => {
        false !== r3 && (tA(e11, { ignoreWhitespace: n2, checkChildren: t10 }) || (r3 = false));
      }), r3;
    }
    return false;
  }
  var tP = class e10 {
    constructor(e11) {
      this.position = e11;
    }
    static fromJSON(t10) {
      return new e10(t10.position);
    }
    toJSON() {
      return { position: this.position };
    }
  };
  function tI(e10, t10) {
    let n2 = t10.mapping.mapResult(e10.position);
    return { position: new tP(n2.pos), mapResult: n2 };
  }
  function tz(e10) {
    return new tP(e10);
  }
  let t$ = (e10, t10 = {}) => ({ tr: n2, state: r2, dispatch: i2 }) => {
    let { selection: o2 } = n2, { empty: s2, ranges: a2 } = o2, l2 = ef(e10, r2.schema);
    if (i2) if (s2) {
      let e11 = e8(r2, l2);
      n2.addStoredMark(l2.create({ ...e11, ...t10 }));
    } else a2.forEach((e11) => {
      let i3 = e11.$from.pos, o3 = e11.$to.pos;
      r2.doc.nodesBetween(i3, o3, (e12, r3) => {
        let s3 = Math.max(r3, i3), a3 = Math.min(r3 + e12.nodeSize, o3);
        e12.marks.find((e13) => e13.type === l2) ? e12.marks.forEach((e13) => {
          l2 === e13.type && n2.addMark(s3, a3, l2.create({ ...e13.attrs, ...t10 }));
        }) : n2.addMark(s3, a3, l2.create(t10));
      });
    });
    return (function(e11, t11, n3) {
      let { selection: r3 } = t11, i3 = null;
      if (ey(r3) && (i3 = r3.$cursor), i3) {
        var o3;
        let t12 = null != (o3 = e11.storedMarks) ? o3 : i3.marks();
        return i3.parent.type.allowsMarkType(n3) && (!!n3.isInSet(t12) || !t12.some((e12) => e12.type.excludes(n3)));
      }
      let { ranges: s3 } = r3;
      return s3.some(({ $from: t12, $to: r4 }) => {
        let i4 = 0 === t12.depth && e11.doc.inlineContent && e11.doc.type.allowsMarkType(n3);
        return e11.doc.nodesBetween(t12.pos, r4.pos, (e12, t13, r5) => {
          if (i4) return false;
          if (e12.isInline) {
            let t14 = !r5 || r5.type.allowsMarkType(n3), o4 = !!n3.isInSet(e12.marks) || !e12.marks.some((e13) => e13.type.excludes(n3));
            i4 = t14 && o4;
          }
          return !i4;
        }), i4;
      });
    })(r2, n2, l2);
  }, tD = (e10, t10) => ({ tr: n2 }) => (n2.setMeta(e10, t10), true), tN = (e10, t10 = {}) => ({ state: n2, dispatch: r2, chain: i2 }) => {
    let o2, s2 = en(e10, n2.schema);
    return (n2.selection.$anchor.sameParent(n2.selection.$head) && (o2 = n2.selection.$anchor.parent.attrs), s2.isTextblock) ? i2().command(({ commands: e11 }) => !!z(s2, { ...o2, ...t10 })(n2) || e11.clearNodes()).command(({ state: e11 }) => z(s2, { ...o2, ...t10 })(e11, r2)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), false);
  }, tj = (e10) => ({ tr: t10, dispatch: n2 }) => {
    if (n2) {
      let { doc: n3 } = t10, r2 = ev(e10, 0, n3.content.size), i2 = o.C.create(n3, r2);
      t10.setSelection(i2);
    }
    return true;
  }, tB = (e10, t10) => ({ tr: n2, state: r2, dispatch: i2 }) => {
    let o2, s2, { selection: a2 } = r2;
    return "number" == typeof t10 ? (o2 = t10, s2 = t10) : t10 && "from" in t10 && "to" in t10 ? (o2 = t10.from, s2 = t10.to) : (o2 = a2.from, s2 = a2.to), i2 && n2.doc.nodesBetween(o2, s2, (t11, r3) => {
      t11.isText || n2.setNodeMarkup(r3, void 0, { ...t11.attrs, dir: e10 });
    }), true;
  }, tV = (e10) => ({ tr: t10, dispatch: n2 }) => {
    if (n2) {
      let { doc: n3 } = t10, { from: r2, to: i2 } = "number" == typeof e10 ? { from: e10, to: e10 } : e10, s2 = o.k.atStart(n3).from, a2 = o.k.atEnd(n3).to, l2 = ev(r2, s2, a2), d2 = ev(i2, s2, a2), c2 = o.k.create(n3, l2, d2);
      t10.setSelection(c2);
    }
    return true;
  }, tL = (e10) => ({ state: t10, dispatch: n2 }) => {
    var o2;
    return (o2 = en(e10, t10.schema), function(e11, t11) {
      let { $from: n3, $to: s2 } = e11.selection, a2 = n3.blockRange(s2, (e12) => e12.childCount > 0 && V(o2, e12.firstChild.type));
      if (!a2) return false;
      let l2 = a2.startIndex;
      if (0 == l2) return false;
      let d2 = a2.parent, c2 = d2.child(l2 - 1);
      if (!V(o2, c2.type)) return false;
      if (t11) {
        let n4 = c2.lastChild && c2.lastChild.type == d2.type, o3 = i.y.from(n4 ? c2.lastChild.lastChild.type.create() : null), s3 = new i.k(i.y.from(c2.type.create(null, i.y.from(d2.type.create(null, o3)))), n4 ? 3 : 1, 0), l3 = a2.start, u2 = a2.end;
        t11(e11.tr.step(new r.w(l3 - (n4 ? 3 : 1), u2, l3, u2, s3, 1, true)).scrollIntoView());
      }
      return true;
    })(t10, n2);
  };
  function tH(e10, t10) {
    let n2 = e10.storedMarks || e10.selection.$to.parentOffset && e10.selection.$from.marks();
    if (n2) {
      let r2 = n2.filter((e11) => null == t10 ? void 0 : t10.includes(e11.type.name));
      e10.tr.ensureMarks(r2);
    }
  }
  let tW = ({ keepMarks: e10 = true } = {}) => ({ tr: t10, state: n2, dispatch: i2, editor: s2 }) => {
    let { selection: a2, doc: l2 } = t10, { $from: d2, $to: c2 } = a2, u2 = tE(s2.extensionManager.attributes, d2.node().type.name, d2.node().attrs);
    if (a2 instanceof o.C && a2.node.isBlock) return !!d2.parentOffset && !!(0, r.J)(l2, d2.pos) && (i2 && (e10 && tH(n2, s2.extensionManager.splittableMarks), t10.split(d2.pos).scrollIntoView()), true);
    if (!d2.parent.isBlock) return false;
    let p2 = c2.parentOffset === c2.parent.content.size, h2 = 0 === d2.depth ? void 0 : eI(d2.node(-1).contentMatchAt(d2.indexAfter(-1))), f2 = p2 && h2 ? [{ type: h2, attrs: u2 }] : void 0, m2 = (0, r.J)(t10.doc, t10.mapping.map(d2.pos), 1, f2);
    if (!f2 && !m2 && (0, r.J)(t10.doc, t10.mapping.map(d2.pos), 1, h2 ? [{ type: h2 }] : void 0) && (m2 = true, f2 = h2 ? [{ type: h2, attrs: u2 }] : void 0), i2) {
      if (m2 && (a2 instanceof o.k && t10.deleteSelection(), t10.split(t10.mapping.map(d2.pos), 1, f2), h2 && !p2 && !d2.parentOffset && d2.parent.type !== h2)) {
        let e11 = t10.mapping.map(d2.before()), n3 = t10.doc.resolve(e11);
        d2.node(-1).canReplaceWith(n3.index(), n3.index() + 1, h2) && t10.setNodeMarkup(t10.mapping.map(d2.before()), h2);
      }
      e10 && tH(n2, s2.extensionManager.splittableMarks), t10.scrollIntoView();
    }
    return m2;
  }, tK = (e10, t10 = {}) => ({ tr: n2, state: s2, dispatch: a2, editor: l2 }) => {
    let d2 = en(e10, s2.schema), { $from: c2, $to: u2 } = s2.selection, p2 = s2.selection.node;
    if (p2 && p2.isBlock || c2.depth < 2 || !c2.sameParent(u2)) return false;
    let h2 = c2.node(-1);
    if (h2.type !== d2) return false;
    let f2 = l2.extensionManager.attributes;
    if (0 === c2.parent.content.size && c2.node(-1).childCount === c2.indexAfter(-1)) {
      if (2 === c2.depth || c2.node(-3).type !== d2 || c2.index(-2) !== c2.node(-2).childCount - 1) return false;
      if (a2) {
        var m2;
        let e11 = i.y.empty, r2 = c2.index(-1) ? 1 : c2.index(-2) ? 2 : 3;
        for (let t11 = c2.depth - r2; t11 >= c2.depth - 3; t11 -= 1) e11 = i.y.from(c2.node(t11).copy(e11));
        let s3 = c2.indexAfter(-1) < c2.node(-2).childCount ? 1 : c2.indexAfter(-2) < c2.node(-3).childCount ? 2 : 3, a3 = { ...tE(f2, c2.node().type.name, c2.node().attrs), ...t10 }, l3 = (null == (m2 = d2.contentMatch.defaultType) ? void 0 : m2.createAndFill(a3)) || void 0;
        e11 = e11.append(i.y.from(d2.createAndFill(null, l3) || void 0));
        let u3 = c2.before(c2.depth - (r2 - 1));
        n2.replace(u3, c2.after(-s3), new i.k(e11, 4 - r2, 0));
        let p3 = -1;
        n2.doc.nodesBetween(u3, n2.doc.content.size, (e12, t11) => {
          if (p3 > -1) return false;
          e12.isTextblock && 0 === e12.content.size && (p3 = t11 + 1);
        }), p3 > -1 && n2.setSelection(o.k.near(n2.doc.resolve(p3))), n2.scrollIntoView();
      }
      return true;
    }
    let g2 = u2.pos === c2.end() ? h2.contentMatchAt(0).defaultType : null, y2 = { ...tE(f2, h2.type.name, h2.attrs), ...t10 }, v2 = { ...tE(f2, c2.node().type.name, c2.node().attrs), ...t10 };
    n2.delete(c2.pos, u2.pos);
    let b2 = g2 ? [{ type: d2, attrs: y2 }, { type: g2, attrs: v2 }] : [{ type: d2, attrs: y2 }];
    if (!(0, r.J)(n2.doc, c2.pos, 2)) return false;
    if (a2) {
      let { selection: e11, storedMarks: t11 } = s2, { splittableMarks: r2 } = l2.extensionManager, i2 = t11 || e11.$to.parentOffset && e11.$from.marks();
      if (n2.split(c2.pos, 2, b2).scrollIntoView(), !i2 || !a2) return true;
      let o2 = i2.filter((e12) => r2.includes(e12.type.name));
      n2.ensureMarks(o2);
    }
    return true;
  };
  function tF(e10) {
    return e10 && "1" !== e10 ? e10 : null;
  }
  let tU = (e10, t10) => {
    var n2, i2;
    let o2 = te((e11) => e11.type === t10)(e10.selection);
    if (!o2) return true;
    let s2 = e10.doc.resolve(Math.max(0, o2.pos - 1)).before(o2.depth);
    if (void 0 === s2) return true;
    let a2 = e10.doc.nodeAt(s2);
    return !(o2.node.type === (null == a2 ? void 0 : a2.type) && (0, r.n)(e10.doc, o2.pos)) || (n2 = o2.node.attrs.type, i2 = null == a2 ? void 0 : a2.attrs.type, tF(n2) !== tF(i2) || (e10.join(o2.pos), true));
  }, tq = (e10, t10) => {
    var n2, i2;
    let o2 = te((e11) => e11.type === t10)(e10.selection);
    if (!o2) return true;
    let s2 = e10.doc.resolve(o2.start).after(o2.depth);
    if (void 0 === s2) return true;
    let a2 = e10.doc.nodeAt(s2);
    return !(o2.node.type === (null == a2 ? void 0 : a2.type) && (0, r.n)(e10.doc, s2)) || (n2 = o2.node.attrs.type, i2 = null == a2 ? void 0 : a2.attrs.type, tF(n2) !== tF(i2) || (e10.join(s2), true));
  }, tJ = (e10, t10, n2, r2 = {}) => ({ editor: i2, tr: s2, state: a2, dispatch: l2, chain: d2, commands: c2, can: u2 }) => {
    let { extensions: p2, splittableMarks: h2 } = i2.extensionManager, f2 = en(e10, a2.schema), m2 = en(t10, a2.schema), { selection: g2, storedMarks: y2 } = a2, { $from: v2, $to: b2 } = g2, w2 = v2.blockRange(b2), k2 = y2 || g2.$to.parentOffset && g2.$from.marks();
    if (!w2) return false;
    let x2 = te((e11) => tR(e11.type.name, p2))(g2), M2 = 0 === g2.from && g2.to === a2.doc.content.size, S2 = a2.doc.content.content, E2 = 1 === S2.length ? S2[0] : null, C2 = M2 && E2 && tR(E2.type.name, p2) ? { node: E2, pos: 0, depth: 0 } : null, T2 = null != x2 ? x2 : C2, O2 = !!x2 && w2.depth >= 1 && w2.depth - x2.depth <= 1, R2 = !!C2;
    if ((O2 || R2) && T2) {
      if (T2.node.type === f2) return M2 && R2 ? d2().command(({ tr: e11, dispatch: t11 }) => {
        let n3 = (function(e12) {
          let t12 = e12.doc, n4 = t12.firstChild;
          if (!n4) return null;
          let r3 = t12.resolve(1), i3 = t12.resolve(n4.nodeSize - 1);
          return o.k.between(r3, i3);
        })(e11);
        return !!n3 && (e11.setSelection(n3), t11 && t11(e11), true);
      }).liftListItem(m2).run() : c2.liftListItem(m2);
      if (tR(T2.node.type.name, p2) && f2.validContent(T2.node.content)) return d2().command(() => (s2.setNodeMarkup(T2.pos, f2), true)).command(() => tU(s2, f2)).command(() => tq(s2, f2)).run();
    }
    return n2 && k2 && l2 ? d2().command(() => {
      let e11 = u2().wrapInList(f2, r2), t11 = k2.filter((e12) => h2.includes(e12.type.name));
      return s2.ensureMarks(t11), !!e11 || c2.clearNodes();
    }).wrapInList(f2, r2).command(() => tU(s2, f2)).command(() => tq(s2, f2)).run() : d2().command(() => !!u2().wrapInList(f2, r2) || c2.clearNodes()).wrapInList(f2, r2).command(() => tU(s2, f2)).command(() => tq(s2, f2)).run();
  }, t_ = (e10, t10 = {}, n2 = {}) => ({ state: r2, commands: i2 }) => {
    let { extendEmptyMarkRange: o2 = false } = n2, s2 = ef(e10, r2.schema);
    return tC(r2, s2, t10) ? i2.unsetMark(s2, { extendEmptyMarkRange: o2 }) : i2.setMark(s2, t10);
  }, tX = (e10, t10, n2 = {}) => ({ state: r2, commands: i2 }) => {
    let o2, s2 = en(e10, r2.schema), a2 = en(t10, r2.schema), l2 = eF(r2, s2, n2);
    return (r2.selection.$anchor.sameParent(r2.selection.$head) && (o2 = r2.selection.$anchor.parent.attrs), l2) ? i2.setNode(a2, o2) : i2.setNode(s2, { ...o2, ...n2 });
  }, tY = (e10, t10 = {}) => ({ state: n2, commands: r2 }) => {
    let i2 = en(e10, n2.schema);
    return eF(n2, i2, t10) ? r2.lift(i2) : r2.wrapIn(i2, t10);
  }, tG = () => ({ state: e10, dispatch: t10 }) => {
    let n2 = e10.plugins;
    for (let r2 = 0; r2 < n2.length; r2 += 1) {
      let i2, o2 = n2[r2];
      if (o2.spec.isInputRules && (i2 = o2.getState(e10))) {
        if (t10) {
          let t11 = e10.tr, n3 = i2.transform;
          for (let e11 = n3.steps.length - 1; e11 >= 0; e11 -= 1) t11.step(n3.steps[e11].invert(n3.docs[e11]));
          if (i2.text) {
            let n4 = t11.doc.resolve(i2.from).marks();
            t11.replaceWith(i2.from, i2.to, e10.schema.text(i2.text, n4));
          } else t11.delete(i2.from, i2.to);
        }
        return true;
      }
    }
    return false;
  }, tQ = (e10 = {}) => ({ tr: t10, dispatch: n2, editor: r2 }) => {
    let { ignoreClearable: i2 = false } = e10, { selection: o2 } = t10, { empty: s2, ranges: a2 } = o2;
    if (s2) return true;
    let { nonClearableMarks: l2 } = r2.extensionManager;
    if (n2) {
      let e11 = Object.values(r2.schema.marks).filter((e12) => i2 || !l2.includes(e12.name));
      a2.forEach((n3) => {
        for (let r3 of e11) t10.removeMark(n3.$from.pos, n3.$to.pos, r3);
      });
    }
    return true;
  }, tZ = (e10, t10 = {}) => ({ tr: n2, state: r2, dispatch: i2 }) => {
    let { extendEmptyMarkRange: o2 = false } = t10, { selection: s2 } = n2, a2 = ef(e10, r2.schema), { $from: l2, empty: d2, ranges: c2 } = s2;
    if (!i2) return true;
    if (d2 && o2) {
      var u2;
      let { from: e11, to: t11 } = s2, r3 = eh(l2, a2, null == (u2 = l2.marks().find((e12) => e12.type === a2)) ? void 0 : u2.attrs);
      r3 && (e11 = r3.from, t11 = r3.to), n2.removeMark(e11, t11, a2);
    } else c2.forEach((e11) => {
      n2.removeMark(e11.$from.pos, e11.$to.pos, a2);
    });
    return n2.removeStoredMark(a2), true;
  }, t0 = (e10) => ({ tr: t10, state: n2, dispatch: r2 }) => {
    let i2, o2, { selection: s2 } = n2;
    return "number" == typeof e10 ? (i2 = e10, o2 = e10) : e10 && "from" in e10 && "to" in e10 ? (i2 = e10.from, o2 = e10.to) : (i2 = s2.from, o2 = s2.to), r2 && t10.doc.nodesBetween(i2, o2, (e11, n3) => {
      if (e11.isText) return;
      let r3 = { ...e11.attrs };
      delete r3.dir, t10.setNodeMarkup(n3, void 0, r3);
    }), true;
  }, t1 = (e10, t10 = {}) => ({ tr: n2, state: r2, dispatch: i2 }) => {
    let o2 = null, s2 = null, a2 = eX("string" == typeof e10 ? e10 : e10.name, r2.schema);
    if (!a2) return false;
    "node" === a2 && (o2 = en(e10, r2.schema)), "mark" === a2 && (s2 = ef(e10, r2.schema));
    let l2 = false;
    return n2.selection.ranges.forEach((e11) => {
      let a3, d2, c2, u2, p2 = e11.$from.pos, h2 = e11.$to.pos;
      n2.selection.empty ? r2.doc.nodesBetween(p2, h2, (e12, t11) => {
        o2 && o2 === e12.type && (l2 = true, c2 = Math.max(t11, p2), u2 = Math.min(t11 + e12.nodeSize, h2), a3 = t11, d2 = e12);
      }) : r2.doc.nodesBetween(p2, h2, (e12, r3) => {
        r3 < p2 && o2 && o2 === e12.type && (l2 = true, c2 = Math.max(r3, p2), u2 = Math.min(r3 + e12.nodeSize, h2), a3 = r3, d2 = e12), r3 >= p2 && r3 <= h2 && (o2 && o2 === e12.type && (l2 = true, i2 && n2.setNodeMarkup(r3, void 0, { ...e12.attrs, ...t10 })), s2 && e12.marks.length && e12.marks.forEach((o3) => {
          if (s2 === o3.type && (l2 = true, i2)) {
            let i3 = Math.max(r3, p2), a4 = Math.min(r3 + e12.nodeSize, h2);
            n2.addMark(i3, a4, s2.create({ ...o3.attrs, ...t10 }));
          }
        }));
      }), d2 && (void 0 !== a3 && i2 && n2.setNodeMarkup(a3, void 0, { ...d2.attrs, ...t10 }), s2 && d2.marks.length && d2.marks.forEach((e12) => {
        s2 === e12.type && i2 && n2.addMark(c2, u2, s2.create({ ...e12.attrs, ...t10 }));
      }));
    }), l2;
  }, t2 = new o.p("__tiptap_decorations__"), t3 = (e10) => ({ tr: t10, dispatch: n2 }) => (n2 && t10.setMeta(t2, { type: "force", name: e10 }), true), t5 = (e10, t10 = {}) => ({ state: n2, dispatch: r2 }) => I(en(e10, n2.schema), t10)(n2, r2), t9 = (e10, t10 = {}) => ({ state: n2, dispatch: o2 }) => (/* @__PURE__ */ (function(e11, t11 = null) {
    return function(n3, o3) {
      let { $from: s2, $to: a2 } = n3.selection, l2 = s2.blockRange(a2);
      if (!l2) return false;
      let d2 = o3 ? n3.tr : null;
      return !!(function(e12, t12, n4, o4 = null) {
        let s3 = false, a3 = t12, l3 = t12.$from.doc;
        if (t12.depth >= 2 && t12.$from.node(t12.depth - 1).type.compatibleContent(n4) && 0 == t12.startIndex) {
          if (0 == t12.$from.index(t12.depth - 1)) return false;
          let e13 = l3.resolve(t12.start - 2);
          a3 = new i.z(e13, e13, t12.depth), t12.endIndex < t12.parent.childCount && (t12 = new i.z(t12.$from, l3.resolve(t12.$to.end(t12.depth)), t12.depth)), s3 = true;
        }
        let d3 = (0, r.H)(a3, n4, o4, t12);
        return !!d3 && (e12 && (function(e13, t13, n5, o5, s4) {
          let a4 = i.y.empty;
          for (let e14 = n5.length - 1; e14 >= 0; e14--) a4 = i.y.from(n5[e14].type.create(n5[e14].attrs, a4));
          e13.step(new r.w(t13.start - 2 * !!o5, t13.end, t13.start, t13.end, new i.k(a4, 0, 0), n5.length, true));
          let l4 = 0;
          for (let e14 = 0; e14 < n5.length; e14++) n5[e14].type == s4 && (l4 = e14 + 1);
          let d4 = n5.length - l4, c2 = t13.start + n5.length - 2 * !!o5, u2 = t13.parent;
          for (let n6 = t13.startIndex, i2 = t13.endIndex, o6 = true; n6 < i2; n6++, o6 = false) !o6 && d4 && (0, r.J)(e13.doc, c2, d4) && (e13.split(c2, d4), c2 += 2 * d4), c2 += u2.child(n6).nodeSize;
        })(e12, t12, d3, s3, n4), true);
      })(d2, l2, e11, t11) && (o3 && o3(d2.scrollIntoView()), true);
    };
  })(en(e10, n2.schema), t10))(n2, o2);
  var t4 = ((e10) => {
    let t10 = {};
    for (var r2 in e10) n(t10, r2, { get: e10[r2], enumerable: true });
    return n(t10, Symbol.toStringTag, { value: "Module" }), t10;
  })({ blur: () => X, clearContent: () => Y, clearNodes: () => G, command: () => Q, createParagraphNear: () => Z, cut: () => ee, deleteCurrentNode: () => et, deleteNode: () => er, deleteRange: () => ei, deleteSelection: () => es, enter: () => ea, exitCode: () => el, extendMarkRange: () => em, first: () => eg, focus: () => ex, forEach: () => eM, insertContent: () => eS, insertContentAt: () => eP, insertDefaultBlock: () => ez, joinBackward: () => eN, joinDown: () => eD, joinForward: () => ej, joinItemBackward: () => eB, joinItemForward: () => eV, joinTextblockBackward: () => eL, joinTextblockForward: () => eH, joinUp: () => e$, keyboardShortcut: () => eK, lift: () => eU, liftEmptyBlock: () => eq, liftListItem: () => eJ, newlineInCode: () => e_, resetAttributes: () => eG, scrollIntoView: () => eQ, selectAll: () => eZ, selectNodeBackward: () => e0, selectNodeForward: () => e1, selectParentNode: () => e2, selectTextblockEnd: () => e3, selectTextblockStart: () => e5, setContent: () => e4, setMark: () => t$, setMeta: () => tD, setNode: () => tN, setNodeSelection: () => tj, setTextDirection: () => tB, setTextSelection: () => tV, sinkListItem: () => tL, splitBlock: () => tW, splitListItem: () => tK, toggleList: () => tJ, toggleMark: () => t_, toggleNode: () => tX, toggleWrap: () => tY, undoInputRule: () => tG, unsetAllMarks: () => tQ, unsetMark: () => tZ, unsetTextDirection: () => t0, updateAttributes: () => t1, updateDecorations: () => t3, wrapIn: () => t5, wrapInList: () => t9 });
  let t8 = /* @__PURE__ */ new WeakMap();
  var t6 = class {
    constructor() {
      this.callbacks = {};
    }
    on(e10, t10) {
      return this.callbacks[e10] || (this.callbacks[e10] = []), this.callbacks[e10].push(t10), this;
    }
    emit(e10, ...t10) {
      let n2 = this.callbacks[e10];
      return n2 && n2.forEach((e11) => e11.apply(this, t10)), this;
    }
    off(e10, t10) {
      let n2 = this.callbacks[e10];
      return n2 && (t10 ? this.callbacks[e10] = n2.filter((e11) => e11 !== t10) : delete this.callbacks[e10]), this;
    }
    once(e10, t10) {
      let n2 = (...r2) => {
        this.off(e10, n2), t10.apply(this, r2);
      };
      return this.on(e10, n2);
    }
    removeAllListeners() {
      this.callbacks = {};
    }
  };
  let t7 = void 0 !== t.default && false;
  function ne(e10, t10) {
    let n2 = [], r2 = /* @__PURE__ */ new Set();
    for (let i2 of e10) "widget" === i2.kind && "widget" === i2.kind && r2.add(i2.key), n2.push(i2.toPMDecoration(t10));
    return { decorations: n2, widgetKeys: r2 };
  }
  function nt({ position: e10, from: t10, to: n2, docSize: r2 }) {
    return !(e10 < t10) && (e10 < n2 || e10 === n2 && n2 === r2);
  }
  function nn(e10) {
    return "attr" === e10.jsonID;
  }
  function nr(e10, t10, n2, r2) {
    return e10.map(t10, n2, { onRemove: (e11) => {
      let t11 = null == e11 ? void 0 : e11.key;
      "string" == typeof t11 && r2.delete(t11);
    } });
  }
  function ni(e10, t10) {
    let n2 = Object.values(t10).flatMap((e11) => e11.find());
    return L.q.create(e10, n2);
  }
  function no(e10) {
    let t10 = /* @__PURE__ */ new Set();
    for (let n2 of Object.values(e10)) for (let e11 of n2) t10.add(e11);
    return t10;
  }
  let ns = /* @__PURE__ */ new Set();
  var na = class {
    constructor(e10) {
      this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e11 }) => {
        let t10 = t2.getState(e11);
        t10 && this.warnDuplicateWidgetKeys(t10);
      }, this.editor = e10.editor, this.entries = this.resolveEntries(e10.entries), this.entries.forEach(({ name: e11, spec: t10 }) => (function(e12, t11) {
        var n2;
        switch (null != (n2 = t11.update) ? n2 : "document") {
          case "document":
            if (t11.createInRange) throw Error(`[tiptap error]: Extension "${e12}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`);
            return;
          case "changedRanges":
            if (!t11.createInRange) throw Error(`[tiptap error]: Extension "${e12}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`);
            return;
          case "manual":
            if (t11.createInRange) throw Error(`[tiptap error]: Extension "${e12}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`);
            if (t11.shouldUpdate) throw Error(`[tiptap error]: Extension "${e12}" cannot combine the "manual" decoration update strategy with shouldUpdate().`);
            return;
          default:
            throw Error(`[tiptap error]: Extension "${e12}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`);
        }
      })(e11, t10)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
    }
    destroy() {
      this.editor.off("beforeTransaction", this.handleBeforeTransaction);
    }
    liveWidgetKeys() {
      var e10, t10;
      return null != (e10 = null == (t10 = t2.getState(this.editor.state)) ? void 0 : t10.widgetKeys) ? e10 : ns;
    }
    get mountedView() {
      return this.editor.isDestroyed ? null : this.editor.view;
    }
    resolveEntries(e10) {
      let t10 = [];
      for (let { name: n2, addDecorations: r2 } of e10) {
        let e11 = r2();
        e11 && t10.push({ name: n2, spec: e11 });
      }
      return t10;
    }
    createPlugin() {
      let { editor: e10, entries: t10 } = this;
      return new o.x({ key: t2, state: { init: (e11, n2) => {
        let r2 = {}, i2 = {};
        for (let { name: e12, spec: o3 } of t10) {
          let { set: t11, widgetKeys: s2 } = this.buildFullSet(e12, o3, n2);
          r2[e12] = t11, i2[e12] = s2;
        }
        let o2 = { decorationSetsByExtension: r2, widgetKeysByExtension: i2, mergedDecorationSet: this.buildMergedSet(n2.doc, r2), widgetKeys: no(i2) };
        return this.warnDuplicateWidgetKeys(o2), o2;
      }, apply: (n2, r2, i2, o2) => {
        let s2 = n2.getMeta(t2), a2 = (null == s2 ? void 0 : s2.type) === "force" && !s2.name, l2 = (null == s2 ? void 0 : s2.type) === "force" ? s2.name : void 0, d2 = {}, c2 = {}, u2 = /* @__PURE__ */ new Set();
        return (!(function(e11, t11) {
          var n3, r3;
          t8.set(e11, (null != (n3 = t8.get(e11)) ? n3 : 0) + 1);
          try {
            return t11();
          } finally {
            let t12 = (null != (r3 = t8.get(e11)) ? r3 : 1) - 1;
            t12 > 0 ? t8.set(e11, t12) : t8.delete(e11);
          }
        })(e10, () => {
          for (let { name: p2, spec: h2 } of t10) {
            var s3;
            let t11 = a2 || l2 === p2;
            if (s3 = { editor: e10, tr: n2, oldState: i2, newState: o2 }, t11 || "manual" !== h2.update && (h2.shouldUpdate ? h2.shouldUpdate(s3) : s3.tr.docChanged)) if ("changedRanges" === h2.update && n2.docChanged && !t11) {
              let e11 = this.applyChangedRangesRecompute(p2, h2, r2, n2, o2);
              d2[p2] = e11.set, c2[p2] = e11.widgetKeys, u2.add(p2);
            } else {
              let { set: e11, widgetKeys: t12 } = this.buildFullSet(p2, h2, o2);
              d2[p2] = e11, c2[p2] = t12, u2.add(p2);
            }
            else {
              let e11 = (function(e12, t12, n3) {
                var r3, i3;
                let o3 = null != (r3 = t12.decorationSetsByExtension[e12]) ? r3 : L.q.empty, s4 = new Set(null != (i3 = t12.widgetKeysByExtension[e12]) ? i3 : []);
                return { set: nr(o3, n3.mapping, n3.doc, s4), widgetKeys: s4 };
              })(p2, r2, n2);
              d2[p2] = e11.set, c2[p2] = e11.widgetKeys;
            }
          }
        }), 0 !== u2.size || n2.docChanged) ? { decorationSetsByExtension: d2, widgetKeysByExtension: c2, mergedDecorationSet: this.mergeAfterApply({ entries: t10, previous: r2, tr: n2, decorationSetsByExtension: d2, recomputedNames: u2 }), widgetKeys: no(c2) } : r2;
      } }, props: { decorations(e11) {
        var t11, n2;
        return null != (t11 = null == (n2 = t2.getState(e11)) ? void 0 : n2.mergedDecorationSet) ? t11 : L.q.empty;
      } } });
    }
    applyChangedRangesRecompute(e10, t10, n2, r2, i2) {
      let o2 = (function(e11, t11) {
        if (e11.steps.some((e12) => {
          let t12;
          return t12 = false, e12.getMap().forEach(() => {
            t12 = true;
          }), !(t12 || nn(e12)) && ("number" != typeof e12.from || "number" != typeof e12.to);
        })) return { type: "full" };
        let n3 = tx(e11).map(({ newRange: e12 }) => e12);
        e11.steps.forEach((t12, r4) => {
          if (!nn(t12)) return;
          let i4 = e11.mapping.slice(r4);
          n3.push({ from: i4.map(t12.pos, -1), to: i4.map(t12.pos + 1) });
        });
        let r3 = [];
        for (let e12 of n3) {
          let n4 = (function(e13, t12) {
            let n5 = null, r4 = 0, i4 = 0;
            for (let o3 = 0; o3 < e13.childCount && !(i4 > t12.to); o3 += 1) {
              let s2 = i4 + e13.child(o3).nodeSize;
              s2 >= t12.from && (null === n5 && (n5 = i4), r4 = s2), i4 = s2;
            }
            return null === n5 ? null : { from: n5, to: r4 };
          })(t11, e12);
          n4 && r3.push(n4);
        }
        r3.sort((e12, t12) => e12.from - t12.from);
        let i3 = [];
        for (let e12 of r3) {
          let t12 = i3[i3.length - 1];
          t12 && e12.from <= t12.to ? t12.to = Math.max(t12.to, e12.to) : i3.push({ ...e12 });
        }
        return { type: "ranges", ranges: i3 };
      })(r2, i2.doc);
      return "full" === o2.type ? this.buildFullSet(e10, t10, i2) : this.rebuildRanges(e10, t10, n2, r2, i2, o2.ranges);
    }
    rebuildRanges(e10, t10, n2, r2, i2, o2) {
      var s2, a2;
      let l2 = null != (s2 = n2.decorationSetsByExtension[e10]) ? s2 : L.q.empty, d2 = new Set(null != (a2 = n2.widgetKeysByExtension[e10]) ? a2 : []), c2 = nr(l2, r2.mapping, r2.doc, d2), u2 = i2.doc.content.size;
      for (let { from: n3, to: r3 } of o2) {
        let o3 = c2.find(n3, r3).filter((e11) => nt({ position: e11.from, from: n3, to: r3, docSize: u2 }));
        for (let e11 of o3) {
          let t11 = (function(e12) {
            var t12;
            let n4 = null == (t12 = e12.spec) ? void 0 : t12.key;
            return "string" == typeof n4 ? n4 : void 0;
          })(e11);
          t11 && d2.delete(t11);
        }
        c2 = c2.remove(o3);
        let { decorations: s3, widgetKeys: a3 } = ne((function({ decorations: e11, from: t11, to: n4, docSize: r4, extensionName: i3, warnedExtensions: o4 }) {
          return e11.filter((e12) => !!nt({ position: e12.anchor, from: t11, to: n4, docSize: r4 }) || e12.anchor !== n4 && (o4.has(i3) || (o4.add(i3), console.warn(`[tiptap warn]: Extension "${i3}" returned a decoration outside the requested range [${t11}, ${n4}). It was ignored.`)), false));
        })({ decorations: this.runCreate(e10, "createInRange", () => t10.createInRange({ editor: this.editor, state: i2, view: this.mountedView, from: n3, to: r3 })), from: n3, to: r3, docSize: u2, extensionName: e10, warnedExtensions: this.warnedOutOfRangeExtensions }), e10);
        for (let e11 of (c2 = c2.add(i2.doc, s3), a3)) d2.add(e11);
      }
      return { set: c2, widgetKeys: d2 };
    }
    buildFullSet(e10, t10, n2) {
      let r2 = this.runCreate(e10, "create", () => t10.create({ editor: this.editor, state: n2, view: this.mountedView }));
      return (function(e11, t11, n3) {
        let { decorations: r3, widgetKeys: i2 } = ne(t11, n3);
        return { set: L.q.create(e11, r3), widgetKeys: i2 };
      })(n2.doc, r2, e10);
    }
    runCreate(e10, t10, n2) {
      try {
        return n2();
      } catch (n3) {
        return console.error(`[tiptap error]: Extension "${e10}" threw in \`addDecorations().${t10}()\`. Its decorations were dropped for this update.`, n3), [];
      }
    }
    warnDuplicateWidgetKeys(e10) {
    }
    buildMergedSet(e10, t10) {
      let n2 = Object.keys(t10);
      return 1 === n2.length ? t10[n2[0]] : ni(e10, t10);
    }
    mergeAfterApply({ entries: e10, previous: t10, tr: n2, decorationSetsByExtension: r2, recomputedNames: i2 }) {
      return 1 === e10.length ? r2[e10[0].name] : 0 === i2.size ? t10.mergedDecorationSet.map(n2.mapping, n2.doc) : ni(n2.doc, r2);
    }
  };
  function nl(e10) {
    return "Object" === Object.prototype.toString.call(e10).slice(8, -1) && e10.constructor === Object && Object.getPrototypeOf(e10) === Object.prototype;
  }
  function nd(e10) {
    let t10 = 0;
    for (let n2 of e10) t10 = "	" === n2 ? t10 + 4 - t10 % 4 : t10 + 1;
    return t10;
  }
  function nc(e10, t10, n2 = {}) {
    let { state: r2 } = t10, { doc: i2, tr: o2 } = r2;
    i2.descendants((t11, r3) => {
      let i3 = o2.mapping.map(r3), s2 = o2.mapping.map(r3) + t11.nodeSize, a2 = null;
      if (t11.marks.forEach((t12) => {
        if (t12 !== e10) return false;
        a2 = t12;
      }), !a2) return;
      let l2 = false;
      if (Object.keys(n2).forEach((e11) => {
        n2[e11] !== a2.attrs[e11] && (l2 = true);
      }), l2) {
        let t12 = e10.type.create({ ...e10.attrs, ...n2 });
        o2.removeMark(i3, s2, e10.type), o2.addMark(i3, s2, t12);
      }
    }), o2.docChanged && t10.view.dispatch(o2);
  }
  var nu = class {
    constructor(e10, t10, n2) {
      this.component = e10, this.editor = t10.editor, this.options = { ...n2 }, this.mark = t10.mark, this.HTMLAttributes = t10.HTMLAttributes;
    }
    get dom() {
      return this.editor.view.dom;
    }
    get contentDOM() {
      return null;
    }
    updateAttributes(e10, t10) {
      nc(t10 || this.mark, this.editor, e10);
    }
    ignoreMutation(e10) {
      return !this.dom || !this.contentDOM || ("function" == typeof this.options.ignoreMutation ? this.options.ignoreMutation({ mutation: e10 }) : !("selection" === e10.type || this.contentDOM.contains(e10.target) && "childList" === e10.type && (ek() || ew()) && this.editor.isFocused && [...Array.from(e10.addedNodes), ...Array.from(e10.removedNodes)].every((e11) => e11.isContentEditable)) && (this.contentDOM === e10.target && "attributes" === e10.type || !this.contentDOM.contains(e10.target)));
    }
  }, np = class {
    constructor(e10) {
      var t10;
      this.find = e10.find, this.handler = e10.handler, this.undoable = null == (t10 = e10.undoable) || t10;
    }
  };
  function nh(e10) {
    var t10;
    let { editor: n2, from: r2, to: i2, text: o2, rules: s2, plugin: a2 } = e10, { view: l2 } = n2;
    if (l2.composing) return false;
    let d2 = l2.state.doc.resolve(r2);
    if (d2.parent.type.spec.code || (null == (t10 = d2.nodeBefore || d2.nodeAfter) ? void 0 : t10.marks.find((e11) => e11.type.spec.code))) return false;
    let c2 = false, u2 = ((e11, t11 = 500) => {
      let n3 = "", r3 = e11.parentOffset;
      return e11.parent.nodesBetween(Math.max(0, r3 - t11), r3, (e12, t12, i3, o3) => {
        var s3, a3;
        let l3 = (null == (s3 = (a3 = e12.type.spec).toText) ? void 0 : s3.call(a3, { node: e12, pos: t12, parent: i3, index: o3 })) || e12.textContent || "%leaf%";
        n3 += e12.isAtom && !e12.isText ? l3 : l3.slice(0, Math.max(0, r3 - t12));
      }), n3;
    })(d2) + o2;
    return s2.forEach((e11) => {
      if (c2) return;
      let t11 = ((e12, t12) => {
        if (ed(t12)) return t12.exec(e12);
        let n3 = t12(e12);
        if (!n3) return null;
        let r3 = [n3.text];
        return r3.index = n3.index, r3.input = e12, r3.data = n3.data, n3.replaceWith && (n3.text.includes(n3.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r3.push(n3.replaceWith)), r3;
      })(u2, e11.find);
      if (!t11) return;
      let s3 = t11[0].length - o2.length;
      if (s3 > 0) {
        let e12 = d2.parentOffset - s3;
        if (e12 < 0 || d2.parent.textBetween(e12, d2.parentOffset) !== t11[0].slice(0, s3)) return;
      }
      let p2 = l2.state.tr, h2 = J({ state: l2.state, transaction: p2 }), f2 = { from: r2 - (t11[0].length - o2.length), to: i2 }, { commands: m2, chain: g2, can: y2 } = new _({ editor: n2, state: h2 });
      null !== e11.handler({ state: h2, range: f2, match: t11, commands: m2, chain: g2, can: y2 }) && p2.steps.length && (e11.undoable && p2.setMeta(a2, { transform: p2, from: r2, to: i2, text: o2 }), l2.dispatch(p2), c2 = true);
    }), c2;
  }
  var nf = class {
    constructor(e10 = {}) {
      this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = { ...this.config, ...e10 }, this.name = this.config.name;
    }
    get options() {
      return { ...to(tt(this, "addOptions", { name: this.name })) };
    }
    get storage() {
      return { ...to(tt(this, "addStorage", { name: this.name, options: this.options })) };
    }
    configure(e10 = {}) {
      let t10 = this.extend({ ...this.config, addOptions: () => (function e11(t11, n2) {
        let r2 = { ...t11 };
        return nl(t11) && nl(n2) && Object.keys(n2).forEach((i2) => {
          nl(n2[i2]) && nl(t11[i2]) ? r2[i2] = e11(t11[i2], n2[i2]) : r2[i2] = n2[i2];
        }), r2;
      })(this.options, e10) });
      return t10.name = this.name, t10.parent = this.parent, this.child = null, t10;
    }
    extend(e10 = {}) {
      let t10 = new this.constructor({ ...this.config, ...e10 });
      return t10.parent = this, this.child = t10, t10.name = "name" in e10 ? e10.name : t10.parent.name, t10;
    }
  }, nm = class e10 extends nf {
    constructor(...e11) {
      super(...e11), this.type = "mark";
    }
    static create(t10 = {}) {
      return new e10("function" == typeof t10 ? t10() : t10);
    }
    static handleExit({ editor: e11, mark: t10 }) {
      let { tr: n2 } = e11.state, r2 = e11.state.selection.$from;
      if (r2.pos === r2.end()) {
        let i2 = r2.marks();
        if (!i2.find((e12) => (null == e12 ? void 0 : e12.type.name) === t10.name)) return false;
        let o2 = i2.find((e12) => (null == e12 ? void 0 : e12.type.name) === t10.name);
        return o2 && n2.removeStoredMark(o2), n2.insertText(" ", r2.pos), e11.view.dispatch(n2), true;
      }
      return false;
    }
    configure(e11) {
      return super.configure(e11);
    }
    extend(e11) {
      let t10 = "function" == typeof e11 ? e11() : e11;
      return super.extend(t10);
    }
  }, ng = class {
    constructor(e10) {
      this.find = e10.find, this.handler = e10.handler;
    }
  };
  let ny = null;
  var nv = class {
    constructor(e10, t10) {
      this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = t10, this.baseExtensions = e10, this.extensions = tg(e10), this.schema = tf(this.extensions, t10), this.setupExtensions();
    }
    get commands() {
      return this.extensions.reduce((e10, t10) => {
        let n2 = tt(t10, "addCommands", { name: t10.name, options: t10.options, storage: this.editor.extensionStorage[t10.name], editor: this.editor, type: tS(t10.name, this.schema) });
        return n2 ? { ...e10, ...n2() } : e10;
      }, {});
    }
    get plugins() {
      let { editor: e10 } = this, t10 = tm([...this.extensions].reverse()).flatMap((t11) => {
        let n3 = { name: t11.name, options: t11.options, storage: this.editor.extensionStorage[t11.name], editor: e10, type: tS(t11.name, this.schema) }, r2 = [], s2 = tt(t11, "addKeyboardShortcuts", n3), a2 = {};
        if ("mark" === t11.type && tt(t11, "exitable", n3) && (a2.ArrowRight = () => nm.handleExit({ editor: e10, mark: t11 })), s2) {
          let t12 = Object.fromEntries(Object.entries(s2()).map(([t13, n4]) => [t13, () => n4({ editor: e10 })]));
          a2 = { ...a2, ...t12 };
        }
        let l2 = U(a2);
        r2.push(l2);
        let d2 = tt(t11, "addInputRules", n3);
        if (tO(t11, e10.options.enableInputRules) && d2) {
          let t12 = d2();
          if (t12 && t12.length) {
            let n4 = (function(e11) {
              let { editor: t13, rules: n5 } = e11, r3 = new o.x({ state: { init: () => null, apply(e12, o2, s4) {
                let a3 = e12.getMeta(r3);
                if (a3) return a3;
                let l3 = e12.getMeta("applyInputRules");
                return l3 && setTimeout(() => {
                  let { text: e13 } = l3;
                  "string" == typeof e13 || (e13 = tr(i.y.from(e13), s4.schema));
                  let { from: o3 } = l3, a4 = o3 + e13.length;
                  nh({ editor: t13, from: o3, to: a4, text: e13, rules: n5, plugin: r3 });
                }), e12.selectionSet || e12.docChanged ? null : o2;
              } }, props: { handleTextInput: (e12, i2, o2, s4) => nh({ editor: t13, from: i2, to: o2, text: s4, rules: n5, plugin: r3 }), handleDOMEvents: { compositionend: (e12) => (setTimeout(() => {
                let { $cursor: i2 } = e12.state.selection;
                i2 && nh({ editor: t13, from: i2.pos, to: i2.pos, text: "", rules: n5, plugin: r3 });
              }), false) }, handleKeyDown(e12, i2) {
                if ("Enter" !== i2.key) return false;
                let { $cursor: o2 } = e12.state.selection;
                return !!o2 && nh({ editor: t13, from: o2.pos, to: o2.pos, text: "\n", rules: n5, plugin: r3 });
              } }, isInputRules: true });
              return r3;
            })({ editor: e10, rules: t12 }), s3 = Array.isArray(n4) ? n4 : [n4];
            r2.push(...s3);
          }
        }
        let c2 = tt(t11, "addPasteRules", n3);
        if (tO(t11, e10.options.enablePasteRules) && c2) {
          let t12 = c2();
          if (t12 && t12.length) {
            let n4 = (function(e11) {
              let t13, { editor: n5, rules: r3 } = e11, s3 = null, a3 = false, l3 = false, d3 = "u" > typeof ClipboardEvent ? new ClipboardEvent("paste") : null;
              try {
                t13 = "u" > typeof DragEvent ? new DragEvent("drop") : null;
              } catch {
                t13 = null;
              }
              let c3 = ({ state: e12, from: r4, to: i2, rule: o2, pasteEvt: s4 }) => {
                let a4 = e12.tr;
                if ((function(e13) {
                  let { editor: t14, state: n6, from: r5, to: i3, rule: o3, pasteEvent: s5, dropEvent: a5 } = e13, { commands: l4, chain: d4, can: c4 } = new _({ editor: t14, state: n6 }), u3 = [];
                  return n6.doc.nodesBetween(r5, i3, (e14, t15) => {
                    var p2, h2, f2, m2;
                    if ((null == (p2 = e14.type) || null == (p2 = p2.spec) ? void 0 : p2.code) || !(e14.isText || e14.isTextblock || e14.isInline)) return;
                    let g2 = null != (h2 = null != (f2 = null == (m2 = e14.content) ? void 0 : m2.size) ? f2 : e14.nodeSize) ? h2 : 0, y2 = Math.max(r5, t15), v2 = Math.min(i3, t15 + g2);
                    y2 >= v2 || ((e15, t16, n7) => {
                      if (ed(t16)) return [...e15.matchAll(t16)];
                      let r6 = t16(e15, n7);
                      return r6 ? r6.map((t17) => {
                        let n8 = [t17.text];
                        return n8.index = t17.index, n8.input = e15, n8.data = t17.data, t17.replaceWith && (t17.text.includes(t17.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), n8.push(t17.replaceWith)), n8;
                      }) : [];
                    })(e14.isText ? e14.text || "" : e14.textBetween(y2 - t15, v2 - t15, void 0, "\uFFFC"), o3.find, s5).forEach((e15) => {
                      if (void 0 === e15.index) return;
                      let t16 = y2 + e15.index + 1, r6 = t16 + e15[0].length, i4 = { from: n6.tr.mapping.map(t16), to: n6.tr.mapping.map(r6) }, p3 = o3.handler({ state: n6, range: i4, match: e15, commands: l4, chain: d4, can: c4, pasteEvent: s5, dropEvent: a5 });
                      u3.push(p3);
                    });
                  }), u3.every((e14) => null !== e14);
                })({ editor: n5, state: J({ state: e12, transaction: a4 }), from: Math.max(r4 - 1, 0), to: i2.b - 1, rule: o2, pasteEvent: s4, dropEvent: t13 }) && a4.steps.length) {
                  try {
                    t13 = "u" > typeof DragEvent ? new DragEvent("drop") : null;
                  } catch {
                    t13 = null;
                  }
                  return d3 = "u" > typeof ClipboardEvent ? new ClipboardEvent("paste") : null, a4;
                }
              };
              return r3.map((e12) => new o.x({ view(e13) {
                let t14 = (t15) => {
                  var r5;
                  (s3 = (null == (r5 = e13.dom.parentElement) ? void 0 : r5.contains(t15.target)) ? e13.dom.parentElement : null) && (ny = n5);
                }, r4 = () => {
                  ny && (ny = null);
                };
                return window.addEventListener("dragstart", t14), window.addEventListener("dragend", r4), { destroy() {
                  window.removeEventListener("dragstart", t14), window.removeEventListener("dragend", r4);
                } };
              }, props: { handleDOMEvents: { drop: (e13, n6) => {
                if (l3 = s3 === e13.dom.parentElement, t13 = n6, !l3) {
                  let e14 = ny;
                  (null == e14 ? void 0 : e14.isEditable) && setTimeout(() => {
                    let t14 = e14.state.selection;
                    t14 && e14.commands.deleteRange({ from: t14.from, to: t14.to });
                  }, 10);
                }
                return false;
              }, paste: (e13, t14) => {
                var n6;
                let r4 = null == (n6 = t14.clipboardData) ? void 0 : n6.getData("text/html");
                return d3 = t14, a3 = !!(null == r4 ? void 0 : r4.includes("data-pm-slice")), false;
              } } }, appendTransaction: (t14, n6, r4) => {
                let o2 = t14[0], s4 = "paste" === o2.getMeta("uiEvent") && !a3, u3 = "drop" === o2.getMeta("uiEvent") && !l3, p2 = o2.getMeta("applyPasteRules"), h2 = !!p2;
                if (!s4 && !u3 && !h2) return;
                if (h2) {
                  var f2, m2;
                  let t15, { text: n7 } = p2;
                  "string" == typeof n7 || (n7 = tr(i.y.from(n7), r4.schema));
                  let { from: o3 } = p2, s5 = o3 + n7.length;
                  return c3({ rule: e12, state: r4, from: o3, to: { b: s5 }, pasteEvt: (f2 = n7, null == (m2 = (t15 = new ClipboardEvent("paste", { clipboardData: new DataTransfer() })).clipboardData) || m2.setData("text/html", f2), t15) });
                }
                let g2 = n6.doc.content.findDiffStart(r4.doc.content), y2 = n6.doc.content.findDiffEnd(r4.doc.content);
                if ("number" == typeof g2 && y2 && g2 !== y2.b) return c3({ rule: e12, state: r4, from: g2, to: y2, pasteEvt: d3 });
              } }));
            })({ editor: e10, rules: t12 });
            r2.push(...n4);
          }
        }
        let u2 = tt(t11, "addProseMirrorPlugins", n3);
        if (u2) {
          let e11 = u2();
          r2.push(...e11);
        }
        return r2;
      }), n2 = this.createDecorationPlugin();
      return n2 && t10.push(n2), t10;
    }
    createDecorationPlugin() {
      var e10;
      let { editor: t10 } = this;
      null == (e10 = this.decorationManager) || e10.destroy();
      let n2 = [];
      return this.extensions.forEach((e11) => {
        let r2 = tt(e11, "addDecorations", { name: e11.name, options: e11.options, storage: this.editor.extensionStorage[e11.name], editor: t10, type: tS(e11.name, this.schema) });
        r2 && n2.push({ name: e11.name, addDecorations: r2 });
      }), this.decorationManager = new na({ editor: t10, entries: n2 }), this.decorationManager.plugin;
    }
    get attributes() {
      return ta(this.extensions);
    }
    get nodeViews() {
      let { editor: e10 } = this, { nodeExtensions: t10 } = ts(this.extensions);
      return Object.fromEntries(t10.filter((e11) => !!tt(e11, "addNodeView")).map((t11) => {
        let n2 = this.attributes.filter((e11) => e11.type === t11.name), r2 = tt(t11, "addNodeView", { name: t11.name, options: t11.options, storage: this.editor.extensionStorage[t11.name], editor: e10, type: en(t11.name, this.schema) });
        if (!r2) return [];
        let i2 = r2();
        return i2 ? [t11.name, (r3, o2, s2, a2, l2) => {
          let d2 = tc(r3, n2);
          return i2({ node: r3, view: o2, getPos: s2, decorations: a2, innerDecorations: l2, editor: e10, extension: t11, HTMLAttributes: d2 });
        }] : [];
      }));
    }
    dispatchTransaction(e10) {
      let { editor: t10 } = this;
      return tm([...this.extensions].reverse()).reduceRight((e11, n2) => {
        let r2 = { name: n2.name, options: n2.options, storage: this.editor.extensionStorage[n2.name], editor: t10, type: tS(n2.name, this.schema) }, i2 = tt(n2, "dispatchTransaction", r2);
        return i2 ? (t11) => {
          i2.call(r2, { transaction: t11, next: e11 });
        } : e11;
      }, e10);
    }
    transformPastedHTML(e10) {
      let { editor: t10 } = this;
      return tm([...this.extensions]).reduce((e11, n2) => {
        let r2 = { name: n2.name, options: n2.options, storage: this.editor.extensionStorage[n2.name], editor: t10, type: tS(n2.name, this.schema) }, i2 = tt(n2, "transformPastedHTML", r2);
        return i2 ? (t11, n3) => {
          let o2 = e11(t11, n3);
          return i2.call(r2, o2);
        } : e11;
      }, e10 || ((e11) => e11));
    }
    get markViews() {
      let { editor: e10 } = this, { markExtensions: t10 } = ts(this.extensions);
      return Object.fromEntries(t10.filter((e11) => !!tt(e11, "addMarkView")).map((t11) => {
        let n2 = this.attributes.filter((e11) => e11.type === t11.name), r2 = tt(t11, "addMarkView", { name: t11.name, options: t11.options, storage: this.editor.extensionStorage[t11.name], editor: e10, type: ef(t11.name, this.schema) });
        return r2 ? [t11.name, (i2, o2, s2) => {
          let a2 = tc(i2, n2);
          return r2()({ mark: i2, view: o2, inline: s2, editor: e10, extension: t11, HTMLAttributes: a2, updateAttributes: (t12) => {
            nc(i2, e10, t12);
          } });
        }] : [];
      }));
    }
    destroy() {
      var e10;
      null == (e10 = this.decorationManager) || e10.destroy(), this.extensions.forEach((e11) => {
        let t10 = e11;
        for (; t10.parent; ) {
          let e12 = t10.parent;
          e12.child === t10 && (e12.child = null), t10 = e12;
        }
      }), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null;
    }
    setupExtensions() {
      let e10 = this.extensions;
      this.editor.extensionStorage = Object.fromEntries(e10.map((e11) => [e11.name, e11.storage])), e10.forEach((e11) => {
        let t10 = { name: e11.name, options: e11.options, storage: this.editor.extensionStorage[e11.name], editor: this.editor, type: tS(e11.name, this.schema) };
        if ("mark" === e11.type) {
          var n2, r2;
          (null == (n2 = to(tt(e11, "keepOnSplit", t10))) || n2) && this.splittableMarks.push(e11.name), null == (r2 = to(tt(e11, "clearable", t10))) || r2 || this.nonClearableMarks.push(e11.name);
        }
        let i2 = tt(e11, "onBeforeCreate", t10), o2 = tt(e11, "onCreate", t10), s2 = tt(e11, "onUpdate", t10), a2 = tt(e11, "onSelectionUpdate", t10), l2 = tt(e11, "onTransaction", t10), d2 = tt(e11, "onFocus", t10), c2 = tt(e11, "onBlur", t10), u2 = tt(e11, "onDestroy", t10);
        i2 && this.editor.on("beforeCreate", i2), o2 && this.editor.on("create", o2), s2 && this.editor.on("update", s2), a2 && this.editor.on("selectionUpdate", a2), l2 && this.editor.on("transaction", l2), d2 && this.editor.on("focus", d2), c2 && this.editor.on("blur", c2), u2 && this.editor.on("destroy", u2);
      });
    }
  };
  nv.resolve = tg, nv.sort = tm, nv.flatten = tn;
  var nb = class e10 extends nf {
    constructor(...e11) {
      super(...e11), this.type = "extension";
    }
    static create(t10 = {}) {
      return new e10("function" == typeof t10 ? t10() : t10);
    }
    configure(e11) {
      return super.configure(e11);
    }
    extend(e11) {
      let t10 = "function" == typeof e11 ? e11() : e11;
      return super.extend(t10);
    }
  };
  let nw = nb.create({ name: "clipboardTextSerializer", addOptions: () => ({ blockSeparator: void 0 }), addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("clipboardTextSerializer"), props: { clipboardTextSerializer: () => {
      let { editor: e10 } = this, { state: t10, schema: n2 } = e10, { doc: r2, selection: i2 } = t10, o2 = tw(n2), { blockSeparator: s2 } = this.options, a2 = { ...void 0 !== s2 ? { blockSeparator: s2 } : {}, textSerializers: o2 };
      return [...i2.ranges].sort((e11, t11) => e11.$from.pos - t11.$from.pos).map(({ $from: e11, $to: t11 }) => tv(r2, { from: e11.pos, to: t11.pos }, a2)).join(null != s2 ? s2 : "\n\n");
    } } })];
  } }), nk = nb.create({ name: "commands", addCommands: () => ({ ...t4 }) }), nx = nb.create({ name: "delete", onUpdate({ transaction: e10, appendedTransactions: t10 }) {
    var n2, i2;
    let o2 = () => {
      var n3, i3, o3;
      if (null != (n3 = null == (i3 = this.editor.options.coreExtensionOptions) || null == (i3 = i3.delete) || null == (o3 = i3.filterTransaction) ? void 0 : o3.call(i3, e10)) ? n3 : e10.getMeta("y-sync$")) return;
      let s2 = e6(e10.before, [e10, ...t10]);
      tx(s2).forEach((t11) => {
        s2.mapping.mapResult(t11.oldRange.from).deletedAfter && s2.mapping.mapResult(t11.oldRange.to).deletedBefore && s2.before.nodesBetween(t11.oldRange.from, t11.oldRange.to, (n4, r2) => {
          let i4 = r2 + n4.nodeSize - 2, o4 = t11.oldRange.from <= r2 && i4 <= t11.oldRange.to;
          this.editor.emit("delete", { type: "node", node: n4, from: r2, to: i4, newFrom: s2.mapping.map(r2), newTo: s2.mapping.map(i4), deletedRange: t11.oldRange, newRange: t11.newRange, partial: !o4, editor: this.editor, transaction: e10, combinedTransform: s2 });
        });
      });
      let a2 = s2.mapping;
      s2.steps.forEach((t11, n4) => {
        if (t11 instanceof r.u) {
          var i4, o4;
          let r2 = a2.slice(n4).map(t11.from, -1), l2 = a2.slice(n4).map(t11.to), d2 = a2.invert().map(r2, -1), c2 = a2.invert().map(l2), u2 = r2 > 0 && (null == (i4 = s2.doc.nodeAt(r2 - 1)) ? void 0 : i4.marks.some((e11) => e11.eq(t11.mark))), p2 = null == (o4 = s2.doc.nodeAt(l2)) ? void 0 : o4.marks.some((e11) => e11.eq(t11.mark));
          this.editor.emit("delete", { type: "mark", mark: t11.mark, from: t11.from, to: t11.to, deletedRange: { from: d2, to: c2 }, newRange: { from: r2, to: l2 }, partial: !!(p2 || u2), editor: this.editor, transaction: e10, combinedTransform: s2 });
        }
      });
    };
    null == (n2 = null == (i2 = this.editor.options.coreExtensionOptions) || null == (i2 = i2.delete) ? void 0 : i2.async) || n2 ? setTimeout(o2, 0) : o2();
  } }), nM = nb.create({ name: "drop", addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("tiptapDrop"), props: { handleDrop: (e10, t10, n2, r2) => {
      this.editor.emit("drop", { editor: this.editor, event: t10, slice: n2, moved: r2 });
    } } })];
  } }), nS = nb.create({ name: "editable", addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("editable"), props: { editable: () => this.editor.options.editable } })];
  } }), nE = new o.p("focusEvents"), nC = nb.create({ name: "focusEvents", addProseMirrorPlugins() {
    let { editor: e10 } = this;
    return [new o.x({ key: nE, props: { handleDOMEvents: { focus: (t10, n2) => {
      e10.isFocused = true;
      let r2 = e10.state.tr.setMeta("focus", { event: n2 }).setMeta("addToHistory", false);
      return t10.dispatch(r2), false;
    }, blur: (t10, n2) => {
      e10.isFocused = false;
      let r2 = e10.state.tr.setMeta("blur", { event: n2 }).setMeta("addToHistory", false);
      return t10.dispatch(r2), false;
    } } } })];
  } }), nT = nb.create({ name: "keymap", addKeyboardShortcuts() {
    let e10 = () => this.editor.commands.first(({ commands: e11 }) => [() => e11.undoInputRule(), () => e11.command(({ tr: t11 }) => {
      let { selection: n3, doc: r3 } = t11, { empty: i3, $anchor: s2 } = n3, { pos: a2, parent: l2 } = s2, d2 = s2.parent.isTextblock && a2 > 0 ? t11.doc.resolve(a2 - 1) : s2, c2 = d2.parent.type.spec.isolating, u2 = s2.pos - s2.parentOffset, p2 = c2 && 1 === d2.parent.childCount ? u2 === s2.pos : o.e.atStart(r3).from === a2;
      return !!i3 && !!l2.type.isTextblock && !l2.textContent.length && !!p2 && (!p2 || "paragraph" !== s2.parent.type.name) && e11.clearNodes();
    }), () => e11.deleteSelection(), () => e11.joinBackward(), () => e11.selectNodeBackward()]), t10 = () => this.editor.commands.first(({ commands: e11 }) => [() => e11.deleteSelection(), () => e11.deleteCurrentNode(), () => e11.joinForward(), () => e11.selectNodeForward()]), n2 = { Enter: () => this.editor.commands.first(({ commands: e11 }) => [() => e11.newlineInCode(), () => e11.createParagraphNear(), () => e11.liftEmptyBlock(), () => e11.splitBlock()]), "Mod-Enter": () => this.editor.commands.exitCode(), Backspace: e10, "Mod-Backspace": e10, "Shift-Backspace": e10, Delete: t10, "Mod-Delete": t10, "Mod-a": () => this.editor.commands.selectAll() }, r2 = { ...n2 }, i2 = { ...n2, "Ctrl-h": e10, "Alt-Backspace": e10, "Ctrl-d": t10, "Ctrl-Alt-Backspace": t10, "Alt-Delete": t10, "Alt-d": t10, "Ctrl-a": () => this.editor.commands.selectTextblockStart(), "Ctrl-e": () => this.editor.commands.selectTextblockEnd() };
    return ek() || eW() ? i2 : r2;
  }, addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("clearDocument"), appendTransaction: (e10, t10, n2) => {
      if (e10.some((e11) => e11.getMeta("composition"))) return;
      let r2 = e10.some((e11) => e11.docChanged) && !t10.doc.eq(n2.doc), i2 = e10.some((e11) => e11.getMeta("preventClearDocument"));
      if (!r2 || i2) return;
      let { empty: s2, from: a2, to: l2 } = t10.selection, d2 = o.e.atStart(t10.doc).from, c2 = o.e.atEnd(t10.doc).to;
      if (s2 || a2 !== d2 || l2 !== c2 || !tA(n2.doc)) return;
      let u2 = n2.tr, p2 = J({ state: n2, transaction: u2 }), { commands: h2 } = new _({ editor: this.editor, state: p2 });
      if (h2.clearNodes(), u2.steps.length) return u2;
    } })];
  } }), nO = nb.create({ name: "paste", addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("tiptapPaste"), props: { handlePaste: (e10, t10, n2) => {
      this.editor.emit("paste", { editor: this.editor, event: t10, slice: n2 });
    } } })];
  } }), nR = nb.create({ name: "tabindex", addOptions: () => ({ value: void 0 }), addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("tabindex"), props: { attributes: () => {
      var e10;
      return this.editor.isEditable || void 0 !== this.options.value ? { tabindex: null != (e10 = this.options.value) ? e10 : "0" } : {};
    } } })];
  } }), nA = nb.create({ name: "textDirection", addOptions: () => ({ direction: void 0 }), addGlobalAttributes() {
    if (!this.options.direction) return [];
    let { nodeExtensions: e10 } = ts(this.extensions);
    return [{ types: e10.filter((e11) => "text" !== e11.name).map((e11) => e11.name), attributes: { dir: { default: this.options.direction, parseHTML: (e11) => {
      let t10 = e11.getAttribute("dir");
      return t10 && ("ltr" === t10 || "rtl" === t10 || "auto" === t10) ? t10 : this.options.direction;
    }, renderHTML: (e11) => e11.dir ? { dir: e11.dir } : {} } } }];
  }, addProseMirrorPlugins() {
    return [new o.x({ key: new o.p("textDirection"), props: { attributes: () => {
      let e10 = this.options.direction;
      return e10 ? { dir: e10 } : {};
    } } })];
  } }), nP = false;
  var nI = class e10 {
    get name() {
      return this.node.type.name;
    }
    constructor(e11, t10, n2 = false, r2 = null) {
      this.currentNode = null, this.actualDepth = null, this.isBlock = n2, this.resolvedPos = e11, this.editor = t10, this.currentNode = r2;
    }
    get node() {
      return this.currentNode || this.resolvedPos.node();
    }
    get element() {
      return this.editor.view.domAtPos(this.pos).node;
    }
    get depth() {
      var e11;
      return null != (e11 = this.actualDepth) ? e11 : this.resolvedPos.depth;
    }
    get pos() {
      return this.resolvedPos.pos;
    }
    get content() {
      return this.node.content;
    }
    set content(e11) {
      let t10 = this.from, n2 = this.to;
      if (this.isBlock) {
        if (0 === this.content.size) return void console.error(`You can\u2019t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        t10 = this.from + 1, n2 = this.to - 1;
      }
      this.editor.commands.insertContentAt({ from: t10, to: n2 }, e11);
    }
    get attributes() {
      return this.node.attrs;
    }
    get textContent() {
      return this.node.textContent;
    }
    get size() {
      return this.node.nodeSize;
    }
    get from() {
      return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
    }
    get range() {
      return { from: this.from, to: this.to };
    }
    get to() {
      return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + +!this.node.isText;
    }
    get parent() {
      if (0 === this.depth) return null;
      let t10 = this.resolvedPos.start(this.resolvedPos.depth - 1);
      return new e10(this.resolvedPos.doc.resolve(t10), this.editor);
    }
    get before() {
      let t10 = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
      return t10.depth !== this.depth && (t10 = this.resolvedPos.doc.resolve(this.from - 3)), new e10(t10, this.editor);
    }
    get after() {
      let t10 = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
      return t10.depth !== this.depth && (t10 = this.resolvedPos.doc.resolve(this.to + 3)), new e10(t10, this.editor);
    }
    get children() {
      let t10 = [];
      return this.node.content.forEach((n2, r2) => {
        let i2 = n2.isBlock && !n2.isTextblock, o2 = n2.isAtom && !n2.isText, s2 = n2.isInline, a2 = this.pos + r2 + +!o2;
        if (a2 < 0 || a2 > this.resolvedPos.doc.nodeSize - 2) return;
        let l2 = this.resolvedPos.doc.resolve(a2);
        if (!i2 && !s2 && l2.depth <= this.depth) return;
        let d2 = new e10(l2, this.editor, i2, i2 || s2 ? n2 : null);
        i2 && (d2.actualDepth = this.depth + 1), t10.push(d2);
      }), t10;
    }
    get firstChild() {
      return this.children[0] || null;
    }
    get lastChild() {
      let e11 = this.children;
      return e11[e11.length - 1] || null;
    }
    closest(e11, t10 = {}) {
      let n2 = null, r2 = this.parent;
      for (; r2 && !n2; ) {
        if (r2.node.type.name === e11) if (Object.keys(t10).length > 0) {
          let e12 = r2.node.attrs, n3 = Object.keys(t10);
          for (let r3 = 0; r3 < n3.length; r3 += 1) {
            let i2 = n3[r3];
            if (e12[i2] !== t10[i2]) break;
          }
        } else n2 = r2;
        r2 = r2.parent;
      }
      return n2;
    }
    querySelector(e11, t10 = {}) {
      return this.querySelectorAll(e11, t10, true)[0] || null;
    }
    querySelectorAll(e11, t10 = {}, n2 = false) {
      let r2 = [];
      if (!this.children || 0 === this.children.length) return r2;
      let i2 = Object.keys(t10);
      return this.children.forEach((o2) => {
        n2 && r2.length > 0 || (o2.node.type.name === e11 && i2.every((e12) => t10[e12] === o2.node.attrs[e12]) && r2.push(o2), n2 && r2.length > 0 || (r2 = r2.concat(o2.querySelectorAll(e11, t10, n2))));
      }), r2;
    }
    setAttribute(e11) {
      let { tr: t10 } = this.editor.state;
      t10.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e11 }), this.editor.view.dispatch(t10);
    }
  };
  let nz = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`;
  var n$ = class extends t6 {
    constructor(e10 = {}) {
      super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = false, this.destroyed = false, this.isInitialized = false, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = false, this.options = { element: "u" > typeof document ? document.createElement("div") : null, content: "", injectCSS: true, injectNonce: void 0, extensions: [], autofocus: false, editable: true, textDirection: void 0, editorProps: {}, parseOptions: {}, coreExtensionOptions: {}, enableInputRules: true, enablePasteRules: true, enableCoreExtensions: true, enableContentCheck: false, emitContentError: false, onBeforeCreate: () => null, onCreate: () => null, onMount: () => null, onUnmount: () => null, onUpdate: () => null, onSelectionUpdate: () => null, onTransaction: () => null, onFocus: () => null, onBlur: () => null, onDestroy: () => null, onContentError: ({ error: e11 }) => {
        throw e11;
      }, onPaste: () => null, onDrop: () => null, onDelete: () => null, enableExtensionDispatchTransaction: true }, this.isCapturingTransaction = false, this.capturedTransaction = null, this.utils = { getUpdatedPosition: tI, createMappablePosition: tz }, this.setOptions(e10), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: e11, slice: t11, moved: n2 }) => this.options.onDrop(e11, t11, n2)), this.on("paste", ({ event: e11, slice: t11 }) => this.options.onPaste(e11, t11)), this.on("delete", this.options.onDelete);
      let t10 = this.createDoc();
      if (!this.editorState) {
        let e11 = eb(t10, this.options.autofocus);
        this.editorState = o.j.create({ doc: t10, schema: this.schema, selection: e11 || void 0 });
      }
      !(function(e11) {
        let t11;
        if (!nP) {
          nP = true;
          try {
            t11 = r.z.fromJSON(e11, { from: 0, to: 0 }).slice.content;
          } catch {
            return;
          }
          t11 instanceof i.y || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
        }
      })(this.schema), this.options.element && this.mount(this.options.element);
    }
    mount(e10) {
      if ("u" < typeof document) throw Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
      this.createView(e10), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
        this.isDestroyed || (false !== this.options.autofocus && null !== this.options.autofocus && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = true);
      }, 0);
    }
    unmount() {
      if (this.editorView) {
        this.editorState = this.editorView.state;
        let e10 = this.editorView.dom;
        (null == e10 ? void 0 : e10.editor) && delete e10.editor, this.editorView.destroy();
      }
      if (this.editorView = null, this.isInitialized = false, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
        "function" == typeof this.css.remove ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
      } catch (e10) {
        console.warn("Failed to remove CSS element:", e10);
      }
      this.css = null, this.emit("unmount", { editor: this });
    }
    get storage() {
      return this.extensionStorage;
    }
    get commands() {
      return this.commandManager.commands;
    }
    chain() {
      return this.commandManager ? this.commandManager.chain() : _.createFakeChain();
    }
    can() {
      return this.commandManager ? this.commandManager.can() : _.createFallbackCan();
    }
    injectCSS() {
      this.options.injectCSS && "u" > typeof document && (this.css = (function(e10, t10) {
        let n2 = document.querySelector("style[data-tiptap-style]");
        if (null !== n2) return n2;
        let r2 = document.createElement("style");
        return t10 && r2.setAttribute("nonce", t10), r2.setAttribute("data-tiptap-style", ""), r2.innerHTML = e10, document.getElementsByTagName("head")[0].appendChild(r2), r2;
      })(nz, this.options.injectNonce));
    }
    setOptions(e10 = {}) {
      this.options = { ...this.options, ...e10 }, this.editorView && this.state && !this.isDestroyed && (this.options.editorProps && this.view.setProps(this.options.editorProps), this.view.updateState(this.state));
    }
    setEditable(e10, t10 = true) {
      this.setOptions({ editable: e10 }), t10 && this.emit("update", { editor: this, transaction: this.state.tr, appendedTransactions: [] });
    }
    get isEditable() {
      return this.options.editable && this.view && this.view.editable;
    }
    get view() {
      return this.editorView ? this.editorView : new Proxy({ state: this.editorState, updateState: (e10) => {
        this.editorState = e10;
      }, dispatch: (e10) => {
        this.dispatchTransaction(e10);
      }, composing: false, dragging: null, editable: true, isDestroyed: false }, { get: (e10, t10) => {
        if (this.editorView) return this.editorView[t10];
        if ("state" === t10) return this.editorState;
        if (t10 in e10) return Reflect.get(e10, t10);
        throw Error(`[tiptap error]: The editor view is not available. Cannot access view['${t10}']. The editor may not be mounted yet.`);
      } });
    }
    get state() {
      return t7 && !this.hasWarnedStaleDecorationRead && t8.has(this), this.editorView && (this.editorState = this.view.state), this.editorState;
    }
    registerPlugin(e10, t10) {
      let n2 = ti(t10) ? t10(e10, [...this.state.plugins]) : [...this.state.plugins, e10], r2 = this.state.reconfigure({ plugins: n2 });
      return this.view.updateState(r2), r2;
    }
    unregisterPlugin(e10) {
      if (this.isDestroyed) return;
      let t10 = this.state.plugins, n2 = t10;
      if ([].concat(e10).forEach((e11) => {
        let t11 = "string" == typeof e11 ? `${e11}$` : e11.key;
        n2 = n2.filter((e12) => !e12.key.startsWith(t11));
      }), t10.length === n2.length) return;
      let r2 = this.state.reconfigure({ plugins: n2 });
      return this.view.updateState(r2), r2;
    }
    createExtensionManager() {
      var e10, t10;
      let n2 = [...this.options.enableCoreExtensions ? [nS, nw.configure({ blockSeparator: null == (e10 = this.options.coreExtensionOptions) || null == (e10 = e10.clipboardTextSerializer) ? void 0 : e10.blockSeparator }), nk, nC, nT, nR.configure({ value: null == (t10 = this.options.coreExtensionOptions) || null == (t10 = t10.tabindex) ? void 0 : t10.value }), nM, nO, nx, nA.configure({ direction: this.options.textDirection })].filter((e11) => "object" != typeof this.options.enableCoreExtensions || false !== this.options.enableCoreExtensions[e11.name]) : [], ...this.options.extensions].filter((e11) => ["extension", "node", "mark"].includes(null == e11 ? void 0 : e11.type));
      this.extensionManager = new nv(n2, this);
    }
    createCommandManager() {
      this.commandManager = new _({ editor: this });
    }
    createSchema() {
      this.schema = this.extensionManager.schema;
    }
    createDoc() {
      let e10;
      try {
        e10 = e9(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
      } catch (t10) {
        if (!(t10 instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(t10.message)) throw t10;
        let e11 = e9(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: false });
        return this.editorState = o.j.create({ doc: e11, schema: this.schema, selection: eb(e11, this.options.autofocus) || void 0 }), this.emit("contentError", { editor: this, error: t10, disableCollaboration: () => {
          "collaboration" in this.storage && "object" == typeof this.storage.collaboration && this.storage.collaboration && (this.storage.collaboration.isDisabled = true), this.options.extensions = this.options.extensions.filter((e12) => "collaboration" !== e12.name), this.createExtensionManager();
        } }), this.editorState.doc;
      }
      return e10;
    }
    createView(e10) {
      let { editorProps: t10, enableExtensionDispatchTransaction: n2 } = this.options, r2 = t10.dispatchTransaction || this.dispatchTransaction.bind(this), i2 = n2 ? this.extensionManager.dispatchTransaction(r2) : r2, o2 = t10.transformPastedHTML, s2 = this.extensionManager.transformPastedHTML(o2);
      this.editorView = new L.j(e10, { ...t10, attributes: { role: "textbox", ...null == t10 ? void 0 : t10.attributes }, dispatchTransaction: i2, transformPastedHTML: s2, state: this.editorState, markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews });
      let a2 = this.state.reconfigure({ plugins: this.extensionManager.plugins });
      this.view.updateState(a2), this.prependClass(), this.injectCSS(), this.view.dom.editor = this;
    }
    createNodeViews() {
      this.view.isDestroyed || this.view.setProps({ markViews: this.extensionManager.markViews, nodeViews: this.extensionManager.nodeViews });
    }
    prependClass() {
      this.view.dom.className = `${this.className} ${this.view.dom.className}`;
    }
    captureTransaction(e10) {
      this.isCapturingTransaction = true, e10(), this.isCapturingTransaction = false;
      let t10 = this.capturedTransaction;
      return this.capturedTransaction = null, t10;
    }
    dispatchTransaction(e10) {
      if (this.view.isDestroyed) return;
      if (this.isCapturingTransaction) {
        if (!this.capturedTransaction) {
          this.capturedTransaction = e10;
          return;
        }
        e10.steps.forEach((e11) => {
          var t11;
          return null == (t11 = this.capturedTransaction) ? void 0 : t11.step(e11);
        });
        return;
      }
      let { state: t10, transactions: n2 } = this.state.applyTransaction(e10), r2 = !this.state.selection.eq(t10.selection), i2 = n2.includes(e10), o2 = this.state;
      if (this.emit("beforeTransaction", { editor: this, transaction: e10, nextState: t10 }), !i2) return;
      this.view.updateState(t10), this.emit("transaction", { editor: this, transaction: e10, appendedTransactions: n2.slice(1) }), r2 && this.emit("selectionUpdate", { editor: this, transaction: e10 });
      let s2 = n2.findLast((e11) => e11.getMeta("focus") || e11.getMeta("blur")), a2 = null == s2 ? void 0 : s2.getMeta("focus"), l2 = null == s2 ? void 0 : s2.getMeta("blur");
      a2 && this.emit("focus", { editor: this, event: a2.event, transaction: s2 }), l2 && this.emit("blur", { editor: this, event: l2.event, transaction: s2 }), e10.getMeta("preventUpdate") || !n2.some((e11) => e11.docChanged) || o2.doc.eq(t10.doc) || this.emit("update", { editor: this, transaction: e10, appendedTransactions: n2.slice(1) });
    }
    getAttributes(e10) {
      return tk(this.state, e10);
    }
    isActive(e10, t10) {
      let n2 = "string" == typeof e10 ? e10 : null, r2 = "string" == typeof e10 ? t10 : e10;
      return tT(this.state, n2, r2);
    }
    getJSON() {
      return this.state.doc.toJSON();
    }
    getHTML() {
      return tr(this.state.doc.content, this.schema);
    }
    getText(e10) {
      let { blockSeparator: t10 = "\n\n", textSerializers: n2 = {} } = e10 || {};
      return tb(this.state.doc, { blockSeparator: t10, textSerializers: { ...tw(this.schema), ...n2 } });
    }
    get isEmpty() {
      return tA(this.state.doc);
    }
    destroy() {
      this.destroyed || (this.destroyed = true, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {});
    }
    get isDestroyed() {
      var e10, t10;
      return null == (e10 = null == (t10 = this.editorView) ? void 0 : t10.isDestroyed) || e10;
    }
    $node(e10, t10) {
      var n2;
      return (null == (n2 = this.$doc) ? void 0 : n2.querySelector(e10, t10)) || null;
    }
    $nodes(e10, t10) {
      var n2;
      return (null == (n2 = this.$doc) ? void 0 : n2.querySelectorAll(e10, t10)) || null;
    }
    $pos(e10) {
      let t10 = this.state.doc.resolve(e10), n2 = e10 > 0 && t10.nodeAfter && !t10.nodeAfter.isText && t10.nodeAfter.isAtom ? t10.nodeAfter : null;
      return new nI(t10, this, false, n2);
    }
    get $doc() {
      return this.$pos(0);
    }
  }, nD = class {
    static Inline(e10, t10, n2 = {}, r2) {
      return new nN(e10, t10, n2, r2);
    }
    static Node(e10, t10, n2 = {}, r2) {
      return new nj(e10, t10, n2, r2);
    }
    static Widget(e10, t10, n2) {
      let { key: r2, ...i2 } = n2;
      return new nB(e10, t10, r2, i2);
    }
  }, nN = class extends nD {
    constructor(e10, t10, n2 = {}, r2) {
      super(), this.kind = "inline", this.from = e10, this.to = t10, this.attrs = n2, this.spec = r2;
    }
    get anchor() {
      return this.from;
    }
    toPMDecoration(e10) {
      let t10 = e10 ? { ...this.spec, extensionName: e10 } : this.spec;
      return L.G.inline(this.from, this.to, this.attrs, t10);
    }
  }, nj = class extends nD {
    constructor(e10, t10, n2 = {}, r2) {
      super(), this.kind = "node", this.from = e10, this.to = t10, this.attrs = n2, this.spec = r2;
    }
    get anchor() {
      return this.from;
    }
    toPMDecoration(e10) {
      let t10 = e10 ? { ...this.spec, extensionName: e10 } : this.spec;
      return L.G.node(this.from, this.to, this.attrs, t10);
    }
  }, nB = class extends nD {
    constructor(e10, t10, n2, r2) {
      super(), this.kind = "widget", this.pos = e10, this.render = t10, this.key = n2, this.spec = r2;
    }
    get anchor() {
      return this.pos;
    }
    toPMDecoration(e10) {
      let t10 = e10 ? { ...this.spec, key: this.key, extensionName: e10 } : { ...this.spec, key: this.key };
      return L.G.widget(this.pos, this.render, t10);
    }
  }, nV = class {
    constructor(e10) {
      var t10, n2, r2, i2, o2, s2;
      this.directions = ["bottom-left", "bottom-right", "top-left", "top-right"], this.minSize = { height: 8, width: 8 }, this.preserveAspectRatio = false, this.classNames = { container: "", wrapper: "", handle: "", resizing: "" }, this.initialWidth = 0, this.initialHeight = 0, this.aspectRatio = 1, this.isResizing = false, this.activeHandle = null, this.startX = 0, this.startY = 0, this.startWidth = 0, this.startHeight = 0, this.isShiftKeyPressed = false, this.lastEditableState = void 0, this.handleMap = /* @__PURE__ */ new Map(), this.handleMouseMove = (e11) => {
        if (!this.isResizing || !this.activeHandle) return;
        let t11 = e11.clientX - this.startX, n3 = e11.clientY - this.startY;
        this.handleResize(t11, n3);
      }, this.handleTouchMove = (e11) => {
        if (!this.isResizing || !this.activeHandle) return;
        let t11 = e11.touches[0];
        if (!t11) return;
        let n3 = t11.clientX - this.startX, r3 = t11.clientY - this.startY;
        this.handleResize(n3, r3);
      }, this.handleMouseUp = () => {
        if (!this.isResizing) return;
        let e11 = this.element.offsetWidth, t11 = this.element.offsetHeight;
        this.onCommit(e11, t11), this.isResizing = false, this.activeHandle = null, this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp);
      }, this.handleKeyDown = (e11) => {
        "Shift" === e11.key && (this.isShiftKeyPressed = true);
      }, this.handleKeyUp = (e11) => {
        "Shift" === e11.key && (this.isShiftKeyPressed = false);
      }, this.node = e10.node, this.editor = e10.editor, this.element = e10.element, this.element.draggable = false, this.contentElement = e10.contentElement, this.getPos = e10.getPos, this.onResize = e10.onResize, this.onCommit = e10.onCommit, this.onUpdate = e10.onUpdate, (null == (t10 = e10.options) ? void 0 : t10.min) && (this.minSize = { ...this.minSize, ...e10.options.min }), (null == (n2 = e10.options) ? void 0 : n2.max) && (this.maxSize = e10.options.max), (null == e10 || null == (r2 = e10.options) ? void 0 : r2.directions) && (this.directions = e10.options.directions), (null == (i2 = e10.options) ? void 0 : i2.preserveAspectRatio) && (this.preserveAspectRatio = e10.options.preserveAspectRatio), (null == (o2 = e10.options) ? void 0 : o2.className) && (this.classNames = { container: e10.options.className.container || "", wrapper: e10.options.className.wrapper || "", handle: e10.options.className.handle || "", resizing: e10.options.className.resizing || "" }), (null == (s2 = e10.options) ? void 0 : s2.createCustomHandle) && (this.createCustomHandle = e10.options.createCustomHandle), this.wrapper = this.createWrapper(), this.container = this.createContainer(), this.applyInitialSize(), this.attachHandles(), this.editor.on("update", this.handleEditorUpdate.bind(this));
    }
    get dom() {
      return this.container;
    }
    get contentDOM() {
      var e10;
      return null != (e10 = this.contentElement) ? e10 : null;
    }
    handleEditorUpdate() {
      let e10 = this.editor.isEditable;
      e10 !== this.lastEditableState && (this.lastEditableState = e10, e10 ? e10 && 0 === this.handleMap.size && this.attachHandles() : this.removeHandles());
    }
    update(e10, t10, n2) {
      return e10.type === this.node.type && (this.node = e10, !this.onUpdate || this.onUpdate(e10, t10, n2));
    }
    destroy() {
      this.isResizing && (this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp), this.isResizing = false, this.activeHandle = null), this.editor.off("update", this.handleEditorUpdate.bind(this)), this.container.remove();
    }
    createContainer() {
      let e10 = document.createElement("div");
      return e10.dataset.resizeContainer = "", e10.dataset.node = this.node.type.name, e10.style.display = this.node.type.isInline ? "inline-flex" : "flex", this.classNames.container && (e10.className = this.classNames.container), e10.appendChild(this.wrapper), e10;
    }
    createWrapper() {
      let e10 = document.createElement("div");
      return e10.style.position = "relative", e10.style.display = "block", e10.dataset.resizeWrapper = "", this.classNames.wrapper && (e10.className = this.classNames.wrapper), e10.appendChild(this.element), e10;
    }
    createHandle(e10) {
      let t10 = document.createElement("div");
      return t10.dataset.resizeHandle = e10, t10.style.position = "absolute", this.classNames.handle && (t10.className = this.classNames.handle), t10;
    }
    positionHandle(e10, t10) {
      let n2 = t10.includes("top"), r2 = t10.includes("bottom"), i2 = t10.includes("left"), o2 = t10.includes("right");
      n2 && (e10.style.top = "0"), r2 && (e10.style.bottom = "0"), i2 && (e10.style.left = "0"), o2 && (e10.style.right = "0"), ("top" === t10 || "bottom" === t10) && (e10.style.left = "0", e10.style.right = "0"), ("left" === t10 || "right" === t10) && (e10.style.top = "0", e10.style.bottom = "0");
    }
    attachHandles() {
      this.directions.forEach((e10) => {
        let t10;
        (t10 = this.createCustomHandle ? this.createCustomHandle(e10) : this.createHandle(e10)) instanceof HTMLElement || (console.warn(`[ResizableNodeView] createCustomHandle("${e10}") did not return an HTMLElement. Falling back to default handle.`), t10 = this.createHandle(e10)), this.createCustomHandle || this.positionHandle(t10, e10), t10.addEventListener("mousedown", (t11) => this.handleResizeStart(t11, e10)), t10.addEventListener("touchstart", (t11) => this.handleResizeStart(t11, e10)), this.handleMap.set(e10, t10), this.wrapper.appendChild(t10);
      });
    }
    removeHandles() {
      this.handleMap.forEach((e10) => e10.remove()), this.handleMap.clear();
    }
    applyInitialSize() {
      let e10 = this.node.attrs.width, t10 = this.node.attrs.height;
      e10 ? (this.element.style.width = `${e10}px`, this.initialWidth = e10) : this.initialWidth = this.element.offsetWidth, t10 ? (this.element.style.height = `${t10}px`, this.initialHeight = t10) : this.initialHeight = this.element.offsetHeight, this.initialWidth > 0 && this.initialHeight > 0 && (this.aspectRatio = this.initialWidth / this.initialHeight);
    }
    handleResizeStart(e10, t10) {
      e10.preventDefault(), e10.stopPropagation(), this.isResizing = true, this.activeHandle = t10, "touches" in e10 ? (this.startX = e10.touches[0].clientX, this.startY = e10.touches[0].clientY) : (this.startX = e10.clientX, this.startY = e10.clientY), this.startWidth = this.element.offsetWidth, this.startHeight = this.element.offsetHeight, this.startWidth > 0 && this.startHeight > 0 && (this.aspectRatio = this.startWidth / this.startHeight), this.getPos(), this.container.dataset.resizeState = "true", this.classNames.resizing && this.container.classList.add(this.classNames.resizing), document.addEventListener("mousemove", this.handleMouseMove), document.addEventListener("touchmove", this.handleTouchMove), document.addEventListener("mouseup", this.handleMouseUp), document.addEventListener("keydown", this.handleKeyDown), document.addEventListener("keyup", this.handleKeyUp);
    }
    handleResize(e10, t10) {
      if (!this.activeHandle) return;
      let n2 = this.preserveAspectRatio || this.isShiftKeyPressed, { width: r2, height: i2 } = this.calculateNewDimensions(this.activeHandle, e10, t10), o2 = this.applyConstraints(r2, i2, n2);
      this.element.style.width = `${o2.width}px`, this.element.style.height = `${o2.height}px`, this.onResize && this.onResize(o2.width, o2.height);
    }
    calculateNewDimensions(e10, t10, n2) {
      let r2 = this.startWidth, i2 = this.startHeight, o2 = e10.includes("right"), s2 = e10.includes("left"), a2 = e10.includes("bottom"), l2 = e10.includes("top");
      return (o2 ? r2 = this.startWidth + t10 : s2 && (r2 = this.startWidth - t10), a2 ? i2 = this.startHeight + n2 : l2 && (i2 = this.startHeight - n2), ("right" === e10 || "left" === e10) && (r2 = this.startWidth + (o2 ? t10 : -t10)), ("top" === e10 || "bottom" === e10) && (i2 = this.startHeight + (a2 ? n2 : -n2)), this.preserveAspectRatio || this.isShiftKeyPressed) ? this.applyAspectRatio(r2, i2, e10) : { width: r2, height: i2 };
    }
    applyConstraints(e10, t10, n2) {
      var r2, i2, o2, s2;
      if (!n2) {
        let n3 = Math.max(this.minSize.width, e10), r3 = Math.max(this.minSize.height, t10);
        return (null == (o2 = this.maxSize) ? void 0 : o2.width) && (n3 = Math.min(this.maxSize.width, n3)), (null == (s2 = this.maxSize) ? void 0 : s2.height) && (r3 = Math.min(this.maxSize.height, r3)), { width: n3, height: r3 };
      }
      let a2 = e10, l2 = t10;
      return a2 < this.minSize.width && (l2 = (a2 = this.minSize.width) / this.aspectRatio), l2 < this.minSize.height && (a2 = (l2 = this.minSize.height) * this.aspectRatio), (null == (r2 = this.maxSize) ? void 0 : r2.width) && a2 > this.maxSize.width && (l2 = (a2 = this.maxSize.width) / this.aspectRatio), (null == (i2 = this.maxSize) ? void 0 : i2.height) && l2 > this.maxSize.height && (a2 = (l2 = this.maxSize.height) * this.aspectRatio), { width: a2, height: l2 };
    }
    applyAspectRatio(e10, t10, n2) {
      return "left" === n2 || "right" === n2 ? { width: e10, height: e10 / this.aspectRatio } : "top" === n2 || "bottom" === n2 ? { width: t10 * this.aspectRatio, height: t10 } : { width: e10, height: e10 / this.aspectRatio };
    }
  }, nL = class e10 extends nf {
    constructor(...e11) {
      super(...e11), this.type = "node";
    }
    static create(t10 = {}) {
      return new e10("function" == typeof t10 ? t10() : t10);
    }
    configure(e11) {
      return super.configure(e11);
    }
    extend(e11) {
      let t10 = "function" == typeof e11 ? e11() : e11;
      return super.extend(t10);
    }
  }, nH = class {
    constructor(e10, t10, n2) {
      this.isDragging = false, this.component = e10, this.editor = t10.editor, this.options = { stopEvent: null, ignoreMutation: null, ...n2 }, this.extension = t10.extension, this.node = t10.node, this.decorations = t10.decorations, this.innerDecorations = t10.innerDecorations, this.view = t10.view, this.HTMLAttributes = t10.HTMLAttributes, this.getPos = () => {
        try {
          return t10.getPos();
        } catch {
          return;
        }
      }, this.mount();
    }
    mount() {
    }
    get dom() {
      return this.editor.view.dom;
    }
    get contentDOM() {
      return null;
    }
    onDragStart(e10) {
      var t10, n2, r2, i2, s2, a2, l2;
      let { view: d2 } = this.editor, c2 = e10.target, u2 = 3 === c2.nodeType ? null == (t10 = c2.parentElement) ? void 0 : t10.closest("[data-drag-handle]") : c2.closest("[data-drag-handle]");
      if (!this.dom || (null == (n2 = this.contentDOM) ? void 0 : n2.contains(c2)) || !u2) return;
      let p2 = 0, h2 = 0;
      if (this.dom !== u2) {
        let t11 = this.dom.getBoundingClientRect(), n3 = u2.getBoundingClientRect(), o2 = null != (r2 = e10.offsetX) ? r2 : null == (i2 = e10.nativeEvent) ? void 0 : i2.offsetX, l3 = null != (s2 = e10.offsetY) ? s2 : null == (a2 = e10.nativeEvent) ? void 0 : a2.offsetY;
        p2 = n3.x - t11.x + o2, h2 = n3.y - t11.y + l3;
      }
      let f2 = this.dom.cloneNode(true);
      try {
        let e11 = this.dom.getBoundingClientRect();
        f2.style.width = `${Math.round(e11.width)}px`, f2.style.height = `${Math.round(e11.height)}px`, f2.style.boxSizing = "border-box", f2.style.pointerEvents = "none";
      } catch {
      }
      let m2 = null;
      try {
        (m2 = document.createElement("div")).style.position = "absolute", m2.style.top = "-9999px", m2.style.left = "-9999px", m2.style.pointerEvents = "none", m2.appendChild(f2), document.body.appendChild(m2), null == (l2 = e10.dataTransfer) || l2.setDragImage(f2, p2, h2);
      } finally {
        m2 && setTimeout(() => {
          try {
            null == m2 || m2.remove();
          } catch {
          }
        }, 0);
      }
      let g2 = this.getPos();
      if ("number" != typeof g2) return;
      let y2 = o.C.create(d2.state.doc, g2), v2 = d2.state.tr.setSelection(y2);
      d2.dispatch(v2);
    }
    stopEvent(e10) {
      var t10;
      if (!this.dom) return false;
      if ("function" == typeof this.options.stopEvent) return this.options.stopEvent({ event: e10 });
      let n2 = e10.target;
      if (!(this.dom.contains(n2) && !(null == (t10 = this.contentDOM) ? void 0 : t10.contains(n2)))) return false;
      let r2 = e10.type.startsWith("drag"), i2 = "dragover" === e10.type || "dragenter" === e10.type, s2 = "drop" === e10.type;
      if ((["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(n2.tagName) || n2.isContentEditable) && !s2 && !r2) return true;
      let { isEditable: a2 } = this.editor, { isDragging: l2 } = this, d2 = !!this.node.type.spec.draggable, c2 = o.C.isSelectable(this.node), u2 = "copy" === e10.type, p2 = "paste" === e10.type, h2 = "cut" === e10.type, f2 = "mousedown" === e10.type;
      if (!d2 && c2 && r2 && e10.target === this.dom && e10.preventDefault(), d2 && r2 && !l2 && e10.target === this.dom) return e10.preventDefault(), false;
      if (d2 && a2 && !l2 && f2) {
        let e11 = n2.closest("[data-drag-handle]");
        e11 && (this.dom === e11 || this.dom.contains(e11)) && (this.isDragging = true, document.addEventListener("dragend", () => {
          this.isDragging = false;
        }, { once: true }), document.addEventListener("drop", () => {
          this.isDragging = false;
        }, { once: true }), document.addEventListener("mouseup", () => {
          this.isDragging = false;
        }, { once: true }));
      }
      return !l2 && !i2 && !s2 && !u2 && !p2 && !h2 && (!f2 || !c2) && true;
    }
    ignoreMutation(e10) {
      return !this.dom || !this.contentDOM || ("function" == typeof this.options.ignoreMutation ? this.options.ignoreMutation({ mutation: e10 }) : !!this.node.isLeaf || !!this.node.isAtom || !("selection" === e10.type || this.contentDOM.contains(e10.target) && "childList" === e10.type && (ek() || ew()) && this.editor.isFocused && [...Array.from(e10.addedNodes), ...Array.from(e10.removedNodes)].every((e11) => e11.isContentEditable)) && (this.contentDOM === e10.target && "attributes" === e10.type || !this.contentDOM.contains(e10.target)));
    }
    updateAttributes(e10) {
      this.editor.commands.command(({ tr: t10 }) => {
        let n2 = this.getPos();
        return "number" == typeof n2 && (t10.setNodeMarkup(n2, void 0, { ...this.node.attrs, ...e10 }), true);
      });
    }
    deleteNode() {
      let e10 = this.getPos();
      if ("number" != typeof e10) return;
      let t10 = e10 + this.node.nodeSize;
      this.editor.commands.deleteRange({ from: e10, to: t10 });
    }
  };
  e.s(["Editor", 0, n$, "Extension", 0, nb, "InputRule", 0, np, "Mark", 0, nm, "MarkView", 0, nu, "Node", 0, nL, "NodeView", 0, nH, "PasteRule", 0, ng, "ResizableNodeView", 0, nV, "callOrReturn", 0, to, "canInsertNode", 0, function(e10, t10) {
    let { selection: n2 } = e10, { $from: r2 } = n2;
    if (n2 instanceof o.C) {
      let e11 = r2.index();
      return r2.parent.canReplaceWith(e11, e11 + 1, t10);
    }
    let i2 = r2.depth;
    for (; i2 >= 0; ) {
      let e11 = r2.index(i2);
      if (r2.node(i2).contentMatchAt(e11).matchType(t10)) return true;
      i2 -= 1;
    }
    return false;
  }, "combineTransactionSteps", 0, e6, "commands", 0, t4, "createNodeFromContent", 0, eO, "createWidgetDecoration", 0, function(e10) {
    let { editor: t10, pos: n2, key: r2, props: i2, cacheKey: o2, context: s2, create: a2, materialize: l2, side: d2, relaxedSide: c2, marks: u2, stopEvent: p2, ignoreSelection: h2, destroy: f2 } = e10, m2 = (function(e11, t11) {
      let n3 = e11[t11];
      if (!n3) {
        n3 = { renderers: /* @__PURE__ */ new Map(), props: /* @__PURE__ */ new Map(), pendingProps: /* @__PURE__ */ new Map(), flushScheduled: false }, e11[t11] = n3;
        let r3 = n3;
        e11.on("destroy", () => {
          r3.pendingProps.clear(), r3.renderers.forEach((e12) => e12.destroy()), r3.renderers.clear(), r3.props.clear();
        });
      }
      return n3;
    })(t10, o2);
    if (m2.renderers.has(r2)) {
      var g2;
      let e11 = null != (g2 = m2.pendingProps.get(r2)) ? g2 : m2.props.get(r2);
      (!e11 || !(function(e12, t11) {
        if (e12 === t11) return true;
        if (!e12 || !t11) return false;
        let n3 = Object.keys(e12), r3 = Object.keys(t11);
        return n3.length === r3.length && n3.every((n4) => Object.prototype.hasOwnProperty.call(t11, n4) && Object.is(e12[n4], t11[n4]));
      })(e11, i2)) && (m2.pendingProps.set(r2, i2), m2.flushScheduled || (m2.flushScheduled = true, queueMicrotask(() => (function(e12) {
        for (let [t11, n3] of (e12.flushScheduled = false, e12.pendingProps)) {
          let r3 = e12.renderers.get(t11);
          r3 && (r3.updateProps(n3), e12.props.set(t11, { ...n3 }));
        }
        e12.pendingProps.clear();
      })(m2))));
    }
    return nD.Widget(n2, (e11, t11) => {
      let n3 = { ...i2, ...s2(t11) }, o3 = m2.renderers.get(r2);
      return o3 ? o3.updateProps(n3) : (o3 = a2(n3), m2.renderers.set(r2, o3), m2.props.set(r2, { ...i2 })), l2(o3);
    }, { key: r2, side: d2, relaxedSide: c2, marks: u2, stopEvent: p2, ignoreSelection: h2, destroy: (e11) => {
      var n3, i3, o3;
      if (!(null != (n3 = null == (i3 = t10.extensionManager) || null == (i3 = i3.decorationManager) ? void 0 : i3.liveWidgetKeys()) ? n3 : ns).has(r2)) try {
        null == (o3 = m2.renderers.get(r2)) || o3.destroy(), m2.renderers.delete(r2), m2.props.delete(r2), m2.pendingProps.delete(r2);
      } finally {
        null == f2 || f2(e11);
      }
    } });
  }, "escapeForRegEx", 0, function(e10) {
    return e10.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
  }, "findChildren", 0, function(e10, t10) {
    let n2 = [];
    return e10.descendants((e11, r2) => {
      t10(e11) && n2.push({ node: e11, pos: r2 });
    }), n2;
  }, "findChildrenInRange", 0, function(e10, t10, n2) {
    let r2 = [];
    return e10.nodesBetween(t10.from, t10.to, (e11, t11) => {
      n2(e11) && r2.push({ node: e11, pos: t11 });
    }), r2;
  }, "findParentNode", 0, te, "findParentNodeClosestToPos", 0, e7, "generateHTML", 0, function(e10, t10) {
    let n2 = ty(t10);
    return tr(i.$.fromJSON(n2, e10).content, n2);
  }, "generateText", 0, function(e10, t10, n2) {
    let { blockSeparator: r2 = "\n\n", textSerializers: o2 = {} } = n2 || {}, s2 = ty(t10);
    return tb(i.$.fromJSON(s2, e10), { blockSeparator: r2, textSerializers: { ...tw(s2), ...o2 } });
  }, "getAttributes", 0, tk, "getAttributesFromExtensions", 0, ta, "getChangedRanges", 0, tx, "getExtensionField", 0, tt, "getMarkRange", 0, eh, "getMarkType", 0, ef, "getMarksBetween", 0, tM, "getNodeAtPosition", 0, (e10, t10, n2, r2 = 20) => {
    let i2 = e10.doc.resolve(n2), o2 = r2, s2 = null;
    for (; o2 > 0 && null === s2; ) {
      let e11 = i2.node(o2);
      (null == e11 ? void 0 : e11.type.name) === t10 ? s2 = e11 : o2 -= 1;
    }
    return [s2, o2];
  }, "getNodeType", 0, en, "getPreviousBlockSibling", 0, (e10) => {
    let t10 = e10.depth - 1;
    if (t10 < 0) return null;
    let n2 = e10.index(t10);
    return 0 === n2 ? null : e10.node(t10).child(n2 - 1);
  }, "getRenderedAttributes", 0, tc, "getSchema", 0, ty, "getSchemaTypeNameByName", 0, eX, "getStyleProperty", 0, function(e10, t10) {
    let n2 = e10.getAttribute("style");
    if (!n2) return null;
    let r2 = n2.split(";").map((e11) => e11.trim()).filter(Boolean), i2 = t10.toLowerCase();
    for (let e11 = r2.length - 1; e11 >= 0; e11 -= 1) {
      let t11 = r2[e11], n3 = t11.indexOf(":");
      if (-1 !== n3 && t11.slice(0, n3).trim().toLowerCase() === i2) return t11.slice(n3 + 1).trim();
    }
    return null;
  }, "getText", 0, tb, "isActive", 0, tT, "isAtEndOfNode", 0, (e10, t10) => {
    let { $from: n2, $to: r2, $anchor: i2 } = e10.selection;
    if (t10) {
      let n3 = te((e11) => e11.type.name === t10)(e10.selection);
      if (!n3) return false;
      let r3 = e10.doc.resolve(n3.pos + 1);
      return i2.pos + 1 === r3.end();
    }
    return !(r2.parentOffset < r2.parent.nodeSize - 2) && n2.pos === r2.pos;
  }, "isAtStartOfNode", 0, (e10) => {
    let { $from: t10, $to: n2 } = e10.selection;
    return !(t10.parentOffset > 0) && t10.pos === n2.pos;
  }, "isMacOS", 0, eW, "isNodeActive", 0, eF, "isNodeEmpty", 0, tA, "isNodeSelection", 0, function(e10) {
    return e10 instanceof o.C;
  }, "isTextSelection", 0, ey, "markInputRule", 0, function(e10) {
    return new np({ find: e10.find, handler: ({ state: t10, range: n2, match: r2 }) => {
      let i2 = to(e10.getAttributes, void 0, r2);
      if (false === i2 || null === i2) return null;
      let { tr: o2 } = t10, s2 = r2[r2.length - 1], a2 = r2[0];
      if (s2) {
        let r3 = a2.search(/\S/), l2 = n2.from + a2.indexOf(s2), d2 = l2 + s2.length;
        if (tM(n2.from, n2.to, t10.doc).filter((t11) => t11.mark.type.excluded.find((n3) => n3 === e10.type && n3 !== t11.mark.type)).filter((e11) => e11.to > l2).length) return null;
        d2 < n2.to && o2.delete(d2, n2.to), l2 > n2.from && o2.delete(n2.from + r3, l2);
        let c2 = n2.from + r3 + s2.length;
        o2.addMark(n2.from + r3, c2, e10.type.create(i2 || {})), o2.removeStoredMark(e10.type);
      }
    }, undoable: e10.undoable });
  }, "markPasteRule", 0, function(e10) {
    return new ng({ find: e10.find, handler: ({ state: t10, range: n2, match: r2, pasteEvent: i2 }) => {
      let o2 = to(e10.getAttributes, void 0, r2, i2);
      if (false === o2 || null === o2) return null;
      let { tr: s2 } = t10, a2 = r2[r2.length - 1], l2 = r2[0], d2 = n2.to;
      if (a2) {
        let i3 = l2.search(/\S/), c2 = n2.from + l2.indexOf(a2), u2 = c2 + a2.length;
        if (tM(n2.from, n2.to, t10.doc).filter((t11) => t11.mark.type.excluded.find((n3) => n3 === e10.type && n3 !== t11.mark.type)).filter((e11) => e11.to > c2).length) return null;
        u2 < n2.to && s2.delete(u2, n2.to), c2 > n2.from && s2.delete(n2.from + i3, c2), d2 = n2.from + i3 + a2.length, s2.addMark(n2.from + i3, d2, e10.type.create(o2 || {})), void 0 !== r2.index && void 0 !== r2.input && r2.index + r2[0].length >= r2.input.length || s2.removeStoredMark(e10.type);
      }
    } });
  }, "mergeAttributes", 0, td, "nodeInputRule", 0, function(e10) {
    return new np({ find: e10.find, handler: ({ state: t10, range: n2, match: r2 }) => {
      let i2 = to(e10.getAttributes, void 0, r2) || {}, { tr: o2 } = t10, s2 = n2.from, a2 = n2.to, l2 = e10.type.create(i2);
      if (r2[1]) {
        let e11 = s2 + r2[0].lastIndexOf(r2[1]);
        e11 > a2 ? e11 = a2 : a2 = e11 + r2[1].length;
        let t11 = r2[0][r2[0].length - 1];
        o2.insertText(t11, s2 + r2[0].length - 1), o2.replaceWith(e11, a2, l2);
      } else if (r2[0]) {
        let t11 = e10.type.isInline ? s2 : s2 - 1;
        o2.insert(t11, e10.type.create(i2)).delete(o2.mapping.map(s2), o2.mapping.map(a2));
      }
      o2.scrollIntoView();
    }, undoable: e10.undoable });
  }, "parseIndentedBlocks", 0, function(e10, t10, n2) {
    let r2 = e10.split("\n"), i2 = [], o2 = "", s2 = 0, a2 = t10.baseIndentSize || 2;
    for (; s2 < r2.length; ) {
      let e11, c2 = r2[s2], u2 = c2.match(t10.itemPattern);
      if (!u2) if (i2.length > 0) break;
      else {
        if ("" !== c2.trim()) return;
        s2 += 1, o2 = `${o2}${c2}
`;
        continue;
      }
      let p2 = t10.extractItemData(u2), { indentLevel: h2, mainContent: f2 } = p2;
      o2 = `${o2}${c2}
`;
      let m2 = [f2];
      for (s2 += 1; s2 < r2.length; ) {
        var l2, d2;
        let e12 = r2[s2];
        if ("" === e12.trim()) {
          let t11 = r2.slice(s2 + 1).findIndex((e13) => "" !== e13.trim());
          if (-1 === t11) break;
          if (((null == (d2 = r2[s2 + 1 + t11].match(/^(\s*)/)) || null == (d2 = d2[1]) ? void 0 : d2.length) || 0) > h2) {
            m2.push(e12), o2 = `${o2}${e12}
`, s2 += 1;
            continue;
          }
          break;
        }
        if (((null == (l2 = e12.match(/^(\s*)/)) || null == (l2 = l2[1]) ? void 0 : l2.length) || 0) > h2) m2.push(e12), o2 = `${o2}${e12}
`, s2 += 1;
        else break;
      }
      let g2 = m2.slice(1);
      if (g2.length > 0) {
        let r3 = g2.map((e12) => e12.slice(h2 + a2)).join("\n");
        r3.trim() && (e11 = t10.customNestedParser ? t10.customNestedParser(r3) : n2.blockTokens(r3));
      }
      let y2 = t10.createToken(p2, e11);
      i2.push(y2);
    }
    if (0 !== i2.length) return { items: i2, raw: o2 };
  }, "posToDOMRect", 0, function(e10, t10, n2) {
    let r2 = e10.state.doc.content.size, i2 = ev(t10, 0, r2), o2 = ev(n2, 0, r2), s2 = e10.coordsAtPos(i2), a2 = e10.coordsAtPos(o2, -1), l2 = Math.min(s2.top, a2.top), d2 = Math.max(s2.bottom, a2.bottom), c2 = Math.min(s2.left, a2.left), u2 = Math.max(s2.right, a2.right), p2 = { top: l2, bottom: d2, left: c2, right: u2, width: u2 - c2, height: d2 - l2, x: c2, y: l2 };
    return { ...p2, toJSON: () => p2 };
  }, "renderNestedMarkdownContent", 0, function(e10, t10, n2, r2, i2) {
    if (!e10 || !Array.isArray(e10.content)) return "";
    let o2 = "function" == typeof n2 ? n2(r2) : n2, [s2, ...a2] = e10.content, l2 = `${o2}${t10.renderChildren([s2])}`;
    return a2 && a2.length > 0 && a2.forEach((e11, n3) => {
      var r3, s3;
      let a3 = null != (r3 = null == (s3 = t10.renderChild) ? void 0 : s3.call(t10, e11, n3 + 1)) ? r3 : t10.renderChildren([e11]);
      if (null != a3) {
        let n4 = (e12) => {
          if (!(null == i2 ? void 0 : i2.alignNestedToPrefix)) return t10.indent(e12);
          let n5 = t10.indent(""), r5 = nd(o2);
          return (nd(n5) >= r5 ? n5 : " ".repeat(r5)) + e12;
        }, r4 = a3.split("\n").map((e12) => e12 ? n4(e12) : n4("")).join("\n");
        l2 += "paragraph" === e11.type ? `

${r4}` : `
${r4}`;
      }
    }), l2;
  }, "textInputRule", 0, function(e10) {
    return new np({ find: e10.find, handler: ({ state: t10, range: n2, match: r2 }) => {
      let i2 = e10.replace, o2 = n2.from, s2 = n2.to;
      if (r2[1]) {
        let e11 = r2[0].lastIndexOf(r2[1]);
        i2 += r2[0].slice(e11 + r2[1].length);
        let t11 = (o2 += e11) - s2;
        t11 > 0 && (i2 = r2[0].slice(e11 - t11, e11) + i2, o2 = s2);
      }
      t10.tr.insertText(i2, o2, s2);
    }, undoable: e10.undoable });
  }, "textblockTypeInputRule", 0, function(e10) {
    return new np({ find: e10.find, handler: ({ state: t10, range: n2, match: r2 }) => {
      let i2 = t10.doc.resolve(n2.from), o2 = to(e10.getAttributes, void 0, r2) || {};
      if (!i2.node(-1).canReplaceWith(i2.index(-1), i2.indexAfter(-1), e10.type)) return null;
      t10.tr.delete(n2.from, n2.to).setBlockType(n2.from, n2.from, e10.type, o2);
    }, undoable: e10.undoable });
  }, "wrappingInputRule", 0, function(e10) {
    return new np({ find: e10.find, handler: ({ state: t10, range: n2, match: i2, chain: o2 }) => {
      let s2 = to(e10.getAttributes, void 0, i2) || {}, a2 = t10.tr.delete(n2.from, n2.to), l2 = a2.doc.resolve(n2.from).blockRange(), d2 = l2 && (0, r.H)(l2, e10.type, s2);
      if (!d2) return null;
      if (a2.wrap(l2, d2), e10.keepMarks && e10.editor) {
        let { selection: n3, storedMarks: r2 } = t10, { splittableMarks: i3 } = e10.editor.extensionManager, o3 = r2 || n3.$to.parentOffset && n3.$from.marks();
        if (o3) {
          let e11 = o3.filter((e12) => i3.includes(e12.type.name));
          a2.ensureMarks(e11);
        }
      }
      if (e10.keepAttributes) {
        let t11 = "bulletList" === e10.type.name || "orderedList" === e10.type.name ? "listItem" : "taskList";
        o2().updateAttributes(t11, s2).run();
      }
      let c2 = a2.doc.resolve(n2.from - 1).nodeBefore;
      c2 && c2.type === e10.type && (0, r.n)(a2.doc, n2.from - 1) && (!e10.joinPredicate || e10.joinPredicate(i2, c2)) && a2.join(n2.from - 1);
    }, undoable: e10.undoable });
  }], 755453);
}]);
