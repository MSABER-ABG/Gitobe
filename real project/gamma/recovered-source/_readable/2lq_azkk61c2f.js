;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f1c60474-caae-a160-bc7d-d989d89e8913");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 372019, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(879913), n = e.i(191788), a = e.i(44880), l = e.i(236427), s = e.i(496662), o = e.i(889150), d = e.i(667239);
  let c = { revealCursor: 0, caughtUp: true }, f = { words: [], visibleLength: 0 };
  var u = e.i(13929);
  let h = (e2) => ({ ...a.A, "& a[data-pending-link]": { color: "gray.500", textDecoration: "underline", cursor: "default", pointerEvents: "none" }, [`& ${l.F}`]: { animation: (0, s.S)(e2) } }), m = h(false), p = h(true), g = (0, n.memo)(function({ content: e2, renderAriLink: h2, streaming: g2 = false }) {
    let x = (0, n.useMemo)(() => g2 ? (0, o.f)(e2) : e2, [e2, g2]), b = (0, u.T)(x), v = (0, i.f)(), j = ((e3, { shouldFadeIn: t2 }) => {
      let [r2, i2] = (0, n.useState)(t2 ? "streaming" : "inactive");
      (0, n.useEffect)(() => {
        "streaming" !== r2 || t2 || i2("draining"), "streaming" !== r2 && t2 && i2("streaming");
      }, [r2, t2]);
      let { revealCursor: a2, caughtUp: o2 } = ((e4, { active: t3, holdLast: r3 }) => {
        let i3 = (0, n.useMemo)(() => t3 ? (0, l.l)(e4) : f, [e4, t3]), a3 = ((e5, t4, r4) => {
          if (!r4) return t4;
          if (e5.length < 2) return 0;
          let i4 = e5[e5.length - 2];
          return i4.offset + i4.length;
        })(i3.words, i3.visibleLength, r3), [s2, o3] = (0, n.useState)({ revealCursor: 0, caughtUp: false }), u2 = (0, n.useRef)(null);
        null === u2.current && (u2.current = /* @__PURE__ */ ((e5, t4 = () => performance.now()) => {
          let r4 = 0, i4 = 0, n2 = null, a4 = [], l2 = 0, s3 = { revealCursor: 0, caughtUp: false }, o4 = () => {
            let t5 = { revealCursor: ((e6, t6) => {
              let r5 = 0;
              for (let i5 of e6) {
                let e7 = i5.offset + i5.length;
                if (e7 > t6) break;
                r5 = e7;
              }
              return r5;
            })(a4, r4), caughtUp: r4 >= l2 };
            (t5.revealCursor !== s3.revealCursor || t5.caughtUp !== s3.caughtUp) && (s3 = t5, e5(t5));
          }, c2 = () => {
            null === n2 && (n2 = requestAnimationFrame(f2));
          }, f2 = () => {
            n2 = null;
            let e6 = (0, d.p)(i4, t4());
            i4 = e6.lastStepAt, r4 = (0, d.n)(r4, l2, e6.steps), o4(), r4 < l2 && c2();
          };
          return { setTarget: (e6, s4) => {
            a4 = e6, (r4 = Math.min(r4, l2 = s4)) < l2 && null === n2 && (r4 = (0, d.n)(r4, l2, 1), i4 = t4(), r4 < l2 && c2()), o4();
          }, stop: () => {
            null !== n2 && (cancelAnimationFrame(n2), n2 = null);
          }, tick: f2 };
        })(o3));
        let h3 = u2.current;
        return (0, n.useLayoutEffect)(() => {
          t3 ? h3.setTarget(i3.words, a3) : h3.stop();
        }, [h3, i3, a3, t3]), (0, n.useEffect)(() => () => h3.stop(), [h3]), t3 ? s2 : c;
      })(e3, { active: "inactive" !== r2, holdLast: "streaming" === r2 });
      return (0, n.useEffect)(() => {
        if ("draining" !== r2 || !o2) return;
        let e4 = setTimeout(() => i2("inactive"), s.e);
        return () => clearTimeout(e4);
      }, [r2, o2]), (0, n.useMemo)(() => "inactive" === r2 ? e3 : (0, l._)(e3, a2), [e3, a2, r2]);
    })((0, n.useMemo)(() => (0, a.T)(x, { renderAriLink: h2, fileLinkTitles: b, pendingLinks: true }), [x, h2, b]), { shouldFadeIn: g2 && !v });
    return (0, t.jsx)(r.f, { maxWidth: "100%", sx: v ? p : m, children: j });
  });
  e.s(["f", 0, g], 372019);
}, 236427, 496662, (e) => {
  "use strict";
  var t = e.i(191788);
  let r = "data-word-fade", i = `[${r}]`, n = /^\s+$/, a = (e2) => e2.type === t.Fragment || "a" === e2.type, l = (e2) => {
    if (0 === e2.length) return [];
    let t2 = [];
    for (let r2 of e2.split(/(\s+)/)) "" !== r2 && t2.push({ text: r2, isWord: !n.test(r2) });
    return t2;
  }, s = (e2, t2, r2) => {
    for (let i2 of l(e2)) i2.isWord && r2.push({ offset: t2.offset, length: i2.text.length }), t2.offset += i2.text.length;
  }, o = (e2, r2, i2) => {
    if (null == e2 || "boolean" == typeof e2) return;
    if ("number" == typeof e2) return void s(String(e2), r2, i2);
    if ("string" == typeof e2) return void s(e2, r2, i2);
    if (Array.isArray(e2)) {
      for (let t2 of e2) o(t2, r2, i2);
      return;
    }
    if (!(0, t.isValidElement)(e2)) return;
    if (a(e2)) {
      i2.push({ offset: r2.offset, length: 1 }), r2.offset += 1;
      return;
    }
    let n2 = e2.props.children;
    if (null != n2) {
      if (Array.isArray(n2)) {
        for (let e3 of n2) o(e3, r2, i2);
        return;
      }
      o(n2, r2, i2);
    }
  }, d = (e2, i2) => (0, t.createElement)("span", { key: `w${i2}`, [r]: "", "data-word-offset": i2 }, e2), c = (e2) => null == e2 || "boolean" == typeof e2 || "string" == typeof e2 && 0 === e2.length || !!Array.isArray(e2) && e2.every(c), f = (e2, t2, r2) => {
    let i2 = [];
    for (let n2 of l(e2)) {
      let e3 = t2.offset;
      t2.offset += n2.text.length, e3 >= r2 || i2.push(n2.isWord ? d(n2.text, e3) : n2.text);
    }
    return 0 === i2.length ? null : 1 === i2.length ? i2[0] : i2;
  }, u = (e2, i2, n2) => {
    if (null == e2 || "boolean" == typeof e2) return e2;
    if ("number" == typeof e2) return f(String(e2), i2, n2);
    if ("string" == typeof e2) return f(e2, i2, n2);
    if (Array.isArray(e2)) {
      let t2 = e2.map((e3) => u(e3, i2, n2)).filter((e3) => !c(e3));
      return 0 === t2.length ? null : t2;
    }
    if (!(0, t.isValidElement)(e2)) return e2;
    if (a(e2)) {
      let a2 = i2.offset;
      return (i2.offset += 1, a2 >= n2) ? null : (0, t.createElement)("span", { key: `u${a2}`, [r]: "", "data-word-offset": a2 }, e2);
    }
    let l2 = e2.props.children;
    if (null == l2) return e2;
    let s2 = Array.isArray(l2) ? l2.map((e3) => u(e3, i2, n2)).filter((e3) => !c(e3)) : u(l2, i2, n2);
    return c(s2) ? null : (0, t.cloneElement)(e2, void 0, Array.isArray(s2) && 1 === s2.length ? s2[0] : s2);
  };
  e.s(["F", 0, i, "l", 0, (e2) => {
    let t2 = [], r2 = { offset: 0 };
    return o(e2, r2, t2), { words: t2, visibleLength: r2.offset };
  }, "_", 0, (e2, t2) => u(e2, { offset: 0 }, t2)], 236427);
  var h = e.i(707065), m = e.i(735355);
  let p = h.q`
  from { opacity: 0; }
  to   { opacity: 1; }
`;
  e.s(["e", 0, 500, "S", 0, (e2) => e2 ? void 0 : `${p} ${m.e}s ease-out both`], 496662);
}, 889150, (e) => {
  "use strict";
  let t = [{ token: "***", closer: "***" }, { token: "~~", closer: "~~" }, { token: "**", closer: "**" }, { token: "__", closer: "__" }, { token: "`", closer: "`" }, { token: "*", closer: "*" }, { token: "_", closer: "_" }], r = (e2) => void 0 !== e2 && /^[\p{L}\p{N}_]$/u.test(e2), i = (e2, t2) => {
    let r2 = 0;
    for (let i2 = t2 - 1; i2 >= 0 && "\\" === e2[i2]; i2--) r2++;
    return r2 % 2 == 1;
  }, n = (e2, t2, i2) => r(e2[t2 - 1]) && r(e2[t2 + i2]), a = (e2, r2, a2) => {
    for (let l2 of t) if ((!a2 || "`" === l2.token) && e2.startsWith(l2.token, r2)) {
      if (i(e2, r2) || ("_" === l2.token || "__" === l2.token) && n(e2, r2, l2.token.length)) return null;
      return l2;
    }
    return null;
  }, l = (e2, t2, r2) => {
    let i2 = t2 + r2.token.length;
    return !(i2 >= e2.length || "`" !== r2.token && /\s/.test(e2[i2] ?? ""));
  }, s = [{ name: "trailing-link", apply: (e2) => {
    let t2 = e2.lastIndexOf("[");
    if (-1 === t2 || t2 > 0 && "!" === e2[t2 - 1]) return e2;
    let r2 = e2.slice(t2 + 1), i2 = r2.indexOf("](");
    if (-1 === i2) {
      let i3 = r2.indexOf("]");
      if (-1 === i3) return `${e2}]()`;
      let n2 = t2 + 1 + i3;
      return `${e2.slice(0, n2 + 1)}()${e2.slice(n2 + 1)}`;
    }
    return r2.slice(i2 + 2).includes(")") ? e2 : `${e2.slice(0, t2 + 1 + i2)}]()`;
  } }, { name: "open-delimiters", apply: (e2) => {
    let t2 = [], r2 = false, i2 = 0, n2 = "";
    for (; i2 < e2.length; ) {
      let s3 = a(e2, i2, r2);
      if (!s3) {
        n2 += e2[i2], i2 += 1;
        continue;
      }
      let o2 = t2.findLastIndex((e3) => e3.closer === s3.closer);
      if (-1 !== o2) {
        t2.length = o2, "`" === s3.token && (r2 = false), n2 += s3.token, i2 += s3.token.length;
        continue;
      }
      if (l(e2, i2, s3)) {
        t2.push({ closer: s3.closer, start: n2.length }), "`" === s3.token && (r2 = true), n2 += s3.token, i2 += s3.token.length;
        continue;
      }
      if (i2 + s3.token.length >= e2.length) {
        i2 += s3.token.length;
        continue;
      }
      n2 += s3.token, i2 += s3.token.length;
    }
    let s2 = "";
    for (let e3 = t2.length - 1; e3 >= 0; e3--) {
      let r3 = t2[e3];
      r3.start + r3.closer.length < n2.length && (s2 += r3.closer);
    }
    return 0 === s2.length ? n2 : n2 + s2;
  } }];
  class o {
    rules;
    static default = new o(s);
    constructor(e2) {
      this.rules = e2;
    }
    repair(e2) {
      return this.rules.reduce((e3, t2) => t2.apply(e3), e2);
    }
  }
  e.s(["f", 0, (e2) => o.default.repair(e2)]);
}, 355386, 265341, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(555145), n = e.i(864860), a = e.i(892194), l = e.i(654656);
  e.i(723844);
  var s = e.i(20117), o = e.i(928260);
  e.i(709366);
  var d = e.i(843213), c = e.i(230565), f = e.i(592411), u = e.i(197597), h = e.i(940828), m = e.i(358280), p = e.i(191788), g = e.i(188407), x = e.i(669288), b = e.i(183082), v = e.i(887527), j = e.i(408122), y = e.i(862462), w = e.i(24951);
  let k = ({ children: e2 }) => {
    let l2 = (0, a.W)((0, w.u)("wash"), "elevation.4"), s2 = (0, a.W)((0, w.u)("ink"), "gray.300"), o2 = (0, a.W)((0, w.u)("canvas3"), "whiteAlpha.300");
    return (0, t.jsxs)(i.f, { w: "100%", px: y.C, py: y.d, children: [(0, t.jsx)(n.f, {}), (0, t.jsx)(r.f, { maxW: "85%", fontSize: "sm", borderRadius: "xl", px: y.H, py: y._, bg: l2, color: s2, border: "1px solid", borderColor: o2, whiteSpace: "pre-wrap", children: e2 })] });
  };
  var S = e.i(110923);
  let O = ({ row: e2 }) => (0, t.jsxs)(l.f, { align: "stretch", spacing: 0, children: [(0, t.jsx)(v.f, { fontWeight: "semibold", lineHeight: "tall", children: e2.label }), "answered" === e2.state && "media" === e2.kind && e2.values.length > 0 ? (0, t.jsx)(S.f, { refs: e2.values }) : (0, t.jsx)(v.f, { lineHeight: "tall", fontStyle: "deferred" === e2.state ? "italic" : void 0, children: "deferred" === e2.state ? j.X._({ id: "iAo89m" }) : 0 === e2.values.length ? "media" === e2.kind ? (0, t.jsx)(m.O, { id: "3hhpzv" }) : (0, t.jsx)(m.O, { id: "EdQY6l" }) : "template" === e2.kind ? (0, t.jsx)(m.O, { id: "u-GtLO" }) : e2.display })] }), C = ({ rows: e2 }) => (0, t.jsx)(k, { children: (0, t.jsx)(l.f, { align: "stretch", spacing: 1.5, children: e2.map((e3) => (0, t.jsx)(O, { row: e3 }, e3.id)) }) });
  var I = e.i(344233), A = e.i(306841), z = e.i(891494), E = e.i(882255), W = e.i(50034), N = e.i(935020), _ = e.i(847092), F = e.i(575084), R = e.i(541075);
  e.i(828525);
  var P = e.i(896620), T = e.i(498402);
  let L = ({ raw: e2, children: i2 }) => {
    let n2 = (0, T.L)(), { hasCopied: a2, onCopy: l2 } = (0, _.f)(e2);
    return n2 ? (0, t.jsxs)(r.f, { role: "group", position: "relative", children: [i2, (0, t.jsxs)(A.f, { trigger: "hover", placement: "left-start", openDelay: 100, isLazy: true, children: [(0, t.jsx)(P.f, { label: a2 ? "Copied" : "Copy", placement: "top", children: (0, t.jsx)(r.f, { position: "absolute", top: 0, insetEnd: 0, opacity: 0, pointerEvents: "none", _groupHover: { opacity: 1, pointerEvents: "auto" }, _focusWithin: { opacity: 1, pointerEvents: "auto" }, children: (0, t.jsx)(W.f, { children: (0, t.jsx)(I.f, { "aria-label": "Copy raw message", icon: (0, t.jsx)(R.f, { icon: a2 ? F.Le : F.dL, fontSize: "11px" }), size: "xs", variant: "ghost", color: "orange.600", minW: 5, h: 5, onClick: l2 }) }) }) }), (0, t.jsx)(N.f, { children: (0, t.jsx)(E.f, { w: "420px", maxW: "90vw", children: (0, t.jsx)(z.f, { as: "pre", fontFamily: "mono", fontSize: "xs", whiteSpace: "pre-wrap", wordBreak: "break-word", maxH: "360px", overflowY: "auto", children: e2 }) }) })] })] }) : (0, t.jsx)(t.Fragment, { children: i2 });
  };
  e.s(["f", 0, L], 265341);
  var q = e.i(589869);
  let $ = ({ decline: e2 }) => {
    (0, m.z)();
    let r2 = e2.name;
    return e2.pick.startsWith("request:") ? (0, t.jsx)(m.O, { id: "kwQigh" }) : j.X._({ id: "20aNK5", values: { name: r2 } });
  }, D = ({ generate: e2 }) => {
    (0, m.z)();
    let r2 = e2.name;
    return e2.pick.startsWith("request:") ? (0, t.jsx)(m.O, { id: "fURMH2" }) : j.X._({ id: "jJjcK8", values: { name: r2 } });
  }, M = ({ pick: e2 }) => ((0, m.z)(), j.X._({ id: "-pEXK7", values: { 0: e2.name } })), X = (e2) => "proposal" === e2.kind ? e2.name : j.X._({ id: "SXoukS" }), V = ({ picks: e2 }) => {
    (0, m.z)();
    let [t2, r2, ...i2] = e2, n2 = X(t2), a2 = X(r2);
    return 0 === i2.length ? j.X._({ id: "chCV15", values: { firstName: n2, secondName: a2 } }) : j.X._({ id: "0SxP80", values: { 0: i2.length, firstName: n2, secondName: a2 } });
  }, J = ({ saves: e2 }) => {
    (0, m.z)();
    let [r2, ...i2] = e2, n2 = r2.name;
    return 0 === i2.length && r2.pick.startsWith("request:") ? (0, t.jsx)(m.O, { id: "eTHP4t" }) : 0 === i2.length ? j.X._({ id: "A7uAwg", values: { name: n2 } }) : (0, t.jsx)(m.O, { id: "Hqratn", values: { 0: e2.length } });
  };
  var H = e.i(818315), Y = e.i(524473), U = e.i(467123), B = e.i(40658), G = e.i(229478);
  let K = { ...G.g.FILE, icon: Y.t$ }, Q = ({ ariRef: e2, size: i2 }) => {
    let { state: n2, retry: a2 } = (0, B.f)(e2), { cardBorder: l2 } = (0, G.Q)(), [s2, o2] = (0, p.useState)(null), d2 = "ready" === n2.status ? n2.media.url : null, c2 = !!d2 && s2 === d2, f2 = (0, U.f)(c2 ? { status: "error" } : n2), u2 = "error" === n2.status || "pending" === n2.status || c2;
    return (0, t.jsx)(r.f, { role: "group", flexShrink: 0, children: d2 && !c2 ? (0, t.jsx)(r.f, { boxSize: G.d[i2].tile, children: (0, t.jsx)(H.f, { src: d2, alt: f2, boxSize: "full", objectFit: "cover", borderRadius: G.d[i2].radius, border: "1px solid", borderColor: l2, boxShadow: "sm", onError: () => o2(d2) }) }) : (0, t.jsx)(G.G, { typeStyle: K, title: f2, titleTooltip: f2, metaLabel: u2 ? j.X._({ id: "KDw4GX" }) : j.X._({ id: "T7_pXZ" }), status: "ready", size: i2, onClick: u2 ? () => {
      o2(null), a2();
    } : void 0, clickLabel: j.X._({ id: "KDw4GX" }) }) });
  };
  var Z = e.i(13929), ee = e.i(750207);
  let et = ({ skills: e2 = [], results: n2 = [] }) => {
    let a2 = [.../* @__PURE__ */ new Set([...e2.map(({ skillId: e3 }) => e3), ...n2.map(({ skillId: e3 }) => e3)])];
    return a2.length ? (0, t.jsx)(l.f, { align: "flex-end", spacing: 1, children: a2.map((a3) => {
      let l2 = n2.find((e3) => e3.skillId === a3), s2 = l2?.status === "loaded" ? l2.name : e2.find((e3) => e3.skillId === a3)?.name;
      return (0, t.jsxs)(r.f, { children: [(0, t.jsxs)(i.f, { justify: "flex-end", children: [(0, t.jsx)(ee.f, { skills: [{ skillId: a3, name: s2 }] }), l2?.status === "loaded" && (0, t.jsx)(v.f, { fontSize: "xs", color: "green.600", children: (0, t.jsx)(m.O, { id: "0Vd5lP" }) }), l2?.status === "failed" && (0, t.jsx)(v.f, { fontSize: "xs", color: "red.500", children: (0, t.jsx)(m.O, { id: "rsLYHN" }) })] }), l2?.status === "failed" && (0, t.jsx)(v.f, { fontSize: "xs", color: "red.500", role: "status", children: l2.error })] }, a3);
    }) }) : null;
  };
  var er = e.i(201313);
  let ei = ({ text: e2, renderAriLink: r2 }) => r2 ? (0, t.jsx)(t.Fragment, { children: (0, h.f)(e2).map((e3, i2) => (0, t.jsx)(p.Fragment, { children: "text" === e3.kind ? e3.text : r2({ ref: e3.ref, label: e3.label, scheme: (0, u.f)(e3.ref) ?? "file" }) }, i2)) }) : (0, t.jsx)(t.Fragment, { children: e2 }), en = ({ text: e2 }) => {
    let n2 = (0, a.W)((0, w.u)("muted"), "gray.400"), l2 = (0, a.W)((0, w.u)("canvas2"), "elevation.2");
    return (0, t.jsx)(i.f, { w: "100%", px: y.C, py: 1, justify: "center", children: (0, t.jsx)(r.f, { fontSize: "xs", borderRadius: "md", p: 2, bg: l2, color: n2, maxW: "85%", whiteSpace: "pre-wrap", children: e2 }) });
  }, ea = () => (0, g.Z)({ base: "sm", md: "md" }) ?? "md", el = ({ files: e2, fileUrl: r2 }) => {
    let i2 = ea();
    return (0, t.jsx)(G.n, { align: "end", children: e2.map((e3, n2) => {
      let a2 = r2 && (0, x.o)(void 0, e3.name) ? r2(e3.path) : void 0;
      return (0, t.jsx)(G.F, { name: e3.name, previewUrl: a2, size: i2 }, n2);
    }) });
  }, es = ({ ari: e2, size: r2, onOpenRef: i2 }) => {
    let n2 = (0, Z.b)(e2), a2 = (0, f.f)(e2);
    return (0, s.f)(a2) ? (0, t.jsx)(Q, { ariRef: e2, size: r2 }) : (0, t.jsx)(er.m, { title: n2.title, thumbnailUrl: n2.thumbnailUrl, size: r2, isTemplate: null !== a2 && (0, o.f)(a2), onClick: i2 ? () => i2(e2) : void 0 });
  }, eo = ({ attachments: e2, fileUrl: r2, onOpenRef: i2 }) => {
    let n2 = ea();
    return (0, t.jsx)(G.n, { align: "end", children: e2.map((e3, a2) => {
      if ("ref" === e3.kind) return (0, t.jsx)(es, { ari: e3.ari, size: n2, onOpenRef: i2 }, a2);
      let l2 = e3.path.split("/").pop() ?? e3.path, s2 = r2 && (0, x.o)(void 0, l2) ? r2(e3.path) : void 0;
      return (0, t.jsx)(G.F, { name: l2, previewUrl: s2, size: n2 }, a2);
    }) });
  }, ed = (0, p.memo)(function({ message: e2, files: s2, attachmentMessage: o2, fileUrl: f2, onOpenRef: u2, renderAriLink: h2, leadingAttachments: p2, selectedSkills: g2, skillResults: x2 }) {
    var v2;
    let j2, S2 = (0, a.W)((0, w.u)("wash"), "elevation.4"), O2 = (0, a.W)((0, w.u)("ink"), "gray.300"), I2 = (0, a.W)((0, w.u)("canvas3"), "whiteAlpha.300"), A2 = (0, T.L)(), z2 = (v2 = e2.content, (j2 = (0, c.f)(v2).trim().match(d.f)) ? j2[2] : null), E2 = !!s2 && s2.length > 0, W2 = o2?.details.attachments, N2 = !!W2 && W2.length > 0, _2 = null === z2 ? null : (0, q.s)((0, c.f)(e2.content)), F2 = _2?.kind === "template-pick" ? _2.pick : null;
    if (null !== z2 && !E2 && !N2 && !g2?.length && !x2?.length && !p2) return (0, t.jsxs)(t.Fragment, { children: [A2 && (0, t.jsx)(en, { text: z2 }), (_2?.kind === "generate" || _2?.kind === "generate-variations") && (0, t.jsx)(k, { children: "generate-variations" === _2.kind ? (0, t.jsx)(m.O, { id: "CLIuao" }) : (0, t.jsx)(m.O, { id: "ziAjHi" }) }), _2?.kind === "generate-remaining" && (0, t.jsx)(k, { children: (0, t.jsx)(m.O, { id: "CdGl8E" }) }), _2?.kind === "import-brand" && (0, t.jsx)(k, { children: (0, t.jsx)(m.O, { id: "4Asbbi" }) }), F2?.kind === "proposal" && (0, t.jsx)(k, { children: (0, t.jsx)(M, { pick: F2 }) }), F2?.kind === "own" && (0, t.jsx)(k, { children: (0, t.jsx)(r.f, { as: "span", whiteSpace: "pre-wrap", children: F2.request }) }), F2?.kind === "several" && (0, t.jsx)(k, { children: (0, t.jsx)(V, { picks: F2.picks }) }), _2?.kind === "template-save" && (0, t.jsx)(k, { children: (0, t.jsx)(J, { saves: _2.saves }) }), _2?.kind === "template-decline" && (0, t.jsx)(k, { children: (0, t.jsx)($, { decline: _2.decline }) }), _2?.kind === "template-generate" && (0, t.jsx)(k, { children: (0, t.jsx)(D, { generate: _2.generate }) }), _2?.kind === "form-answers" && ((0, b.g)(_2.rows) ? (0, t.jsx)(k, { children: (0, t.jsx)(m.O, { id: "ejCu-J" }) }) : (0, t.jsx)(C, { rows: _2.rows }))] });
    let R2 = null !== z2 ? "" : (0, c.f)(e2.content).trim();
    return (0, t.jsxs)(t.Fragment, { children: [A2 && null !== z2 && (0, t.jsx)(en, { text: z2 }), (0, t.jsxs)(i.f, { w: "100%", px: y.C, py: y.d, children: [(0, t.jsx)(n.f, {}), (0, t.jsxs)(l.f, { align: "flex-end", spacing: 2, maxW: "85%", children: [p2, (0, t.jsx)(et, { skills: g2, results: x2 }), N2 && (0, t.jsx)(eo, { attachments: W2, fileUrl: f2, onOpenRef: u2 }), E2 && (0, t.jsx)(el, { files: s2, fileUrl: f2 }), R2 && (0, t.jsx)(r.f, { fontSize: "sm", borderRadius: "xl", px: y.H, py: y._, bg: S2, color: O2, border: "1px solid", borderColor: I2, maxW: "100%", whiteSpace: "pre-wrap", children: (0, t.jsx)(ei, { text: R2, renderAriLink: h2 }) })] })] })] });
  });
  e.s(["z", 0, ({ message: e2 }) => (0, T.L)() ? (0, t.jsx)(L, { raw: JSON.stringify(e2, null, 2), children: (0, t.jsx)(en, { text: (0, c.f)(e2.content) }) }) : null, "q", 0, ({ attachmentMessage: e2 }) => (0, T.L)() ? (0, t.jsx)(L, { raw: JSON.stringify(e2, null, 2), children: (0, t.jsx)(en, { text: (0, c.f)(e2.content) }) }) : null, "W", 0, ed, "s", 0, ea], 355386);
}, 361653, 963556, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(969641), n = e.i(887527), a = e.i(654656), l = e.i(524473), s = e.i(541075);
  e.s(["f", 0, ({ onClick: e2, title: o2, subtitle: d2 }) => (0, t.jsxs)(i.f, { variant: "unstyled", onClick: e2, display: "flex", w: "100%", h: "auto", minW: 0, px: 2.5, py: 2, gap: 3, alignItems: "center", justifyContent: "space-between", fontWeight: "normal", lineHeight: "inherit", whiteSpace: "normal", textAlign: "start", bg: "white", borderRadius: "md", borderWidth: "1px", borderColor: "gray.200", boxShadow: "sm", transition: "border-color 120ms ease", _hover: { borderColor: "gray.300" }, _focusVisible: { boxShadow: "outline" }, children: [(0, t.jsxs)(a.f, { align: "start", spacing: 0, minW: 0, children: [(0, t.jsx)(n.f, { fontWeight: "semibold", fontSize: "sm", color: "gray.800", children: o2 }), (0, t.jsx)(n.f, { fontSize: "xs", color: "gray.500", children: d2 })] }), (0, t.jsx)(r.f, { color: "gray.500", flexShrink: 0, fontSize: "sm", children: (0, t.jsx)(s.f, { icon: l.z1 }) })] })], 361653);
  var o = e.i(44875), d = e.i(827546), c = e.i(903657), f = e.i(813254), u = e.i(138922), h = e.i(358280), m = e.i(191788);
  e.s(["f", 0, ({ dialog: e2 }) => {
    let r2 = (0, m.useRef)(null);
    if (!e2) return null;
    let { driftedCardNumbers: l2, driftedCardCount: s2, driftedRemovalCount: p, themeDrifted: g, orderDrifted: x, replacesAnnotatedContent: b } = e2, v = l2.join(", "), j = l2.length === s2, y = s2 > 0 && p === s2, w = y && !b;
    return (0, t.jsx)(o.m, { isOpen: true, leastDestructiveRef: r2, onClose: e2.cancel, isCentered: true, children: (0, t.jsx)(u.f, { children: (0, t.jsxs)(o.B, { children: [(0, t.jsx)(f.f, { fontSize: "lg", fontWeight: "bold", children: 0 !== s2 || x || g ? w ? (0, t.jsx)(h.O, { id: "dTiw6z" }) : (0, t.jsx)(h.O, { id: "kKwsGY" }) : (0, t.jsx)(h.O, { id: "9X56GC" }) }), (0, t.jsx)(d.f, { children: (0, t.jsxs)(a.f, { align: "stretch", spacing: 2, children: [s2 > 0 && (0, t.jsx)(n.f, { children: y ? j && "" !== v ? (0, t.jsx)(h.O, { id: "n8r-7F", values: { driftedCardCount: s2, numbers: v } }) : (0, t.jsx)(h.O, { id: "YvtboY", values: { driftedCardCount: s2 } }) : j && "" !== v ? (0, t.jsx)(h.O, { id: "tyHqYL", values: { driftedCardCount: s2, numbers: v } }) : (0, t.jsx)(h.O, { id: "m-uPR7", values: { driftedCardCount: s2 } }) }), b && (0, t.jsx)(n.f, { children: (0, t.jsx)(h.O, { id: "BQTxh5" }) }), x && (0, t.jsx)(n.f, { children: (0, t.jsx)(h.O, { id: "kIN4oj" }) }), g && (0, t.jsx)(n.f, { children: (0, t.jsx)(h.O, { id: "44Hq-V" }) })] }) }), (0, t.jsxs)(c.f, { gap: 2, children: [(0, t.jsx)(i.f, { ref: r2, variant: "ghost", onClick: e2.cancel, children: (0, t.jsx)(h.O, { id: "l6KL57" }) }), (0, t.jsx)(i.f, { colorScheme: "red", onClick: e2.confirm, children: w ? (0, t.jsx)(h.O, { id: "kZ0OxO" }) : (0, t.jsx)(h.O, { id: "x7kKqF" }) })] })] }) }) });
  }], 963556);
}, 289554, 196366, 304047, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(969641), n = e.i(335799), a = e.i(116734), l = e.i(402818), s = e.i(613616), o = e.i(676828), d = e.i(555145), c = e.i(344233), f = e.i(588183), u = e.i(641099), h = e.i(887527), m = e.i(879913), p = e.i(654656), g = e.i(707065), x = e.i(524473), b = e.i(541075);
  e.i(828525);
  var v = e.i(876533), j = e.i(896620), y = e.i(358280), w = e.i(408122), k = e.i(191788), S = e.i(547107), O = e.i(188407), C = e.i(256266), I = e.i(820555);
  let A = ({ scrollTop: e2, clientHeight: t2, scrollHeight: r2 }) => e2 + t2 >= r2 - 2, z = (e2) => {
    let t2 = e2.scrollTop + 0.3 * e2.clientHeight, r2 = 0;
    return e2.sectionTops.forEach((e3, i2) => {
      e3 <= t2 && (r2 = i2);
    }), r2;
  }, E = (e2) => {
    let t2 = e2.sectionTops.length - 1;
    return t2 <= 0 ? 0 : A(e2) ? t2 : z(e2);
  };
  var W = e.i(252143), N = e.i(889101), _ = e.i(52307), F = e.i(387451), R = e.i(96953), P = e.i(281107), T = e.i(279920), L = e.i(285256), q = e.i(406112), $ = e.i(575084);
  let D = ({ card: e2, showSlideNumber: r2 = true }) => {
    let i2 = "string" == typeof e2.summary ? e2.summary : "", n2 = e2.number, a2 = (0, N.L)(e2);
    return i2 ? (0, t.jsx)(t.Fragment, { children: i2 }) : "add" === a2 ? (0, t.jsx)(y.O, { id: "lG5d0M" }) : "remove" === a2 ? (0, t.jsx)(y.O, { id: "u5Fd_h" }) : r2 && void 0 !== n2 ? (0, t.jsx)(y.O, { id: "z9XRwh", values: { slideNumber: n2 } }) : (0, t.jsx)(y.O, { id: "r0sPAk" });
  }, M = ({ mobile: e2 = false, number: i2, active: n2, kept: a2, onClick: l2, children: o2 }) => (0, t.jsxs)(s.f, { as: "button", type: "button", onClick: l2, "aria-current": n2 ? "step" : void 0, w: "100%", h: e2 ? "auto" : 12, minH: 12, align: "stretch", textAlign: "start", borderRadius: "lg", overflow: "hidden", boxShadow: n2 ? "0 0 0 2px var(--chakra-colors-blue-500)" : "0 0 0 1px var(--chakra-colors-gray-200)", bg: "white", transitionProperty: "common", transitionDuration: "normal", _hover: n2 ? void 0 : { ".compare-rail-title": { bg: "gray.50" } }, _focusVisible: { outline: "none", boxShadow: "outline" }, children: [(0, t.jsx)(s.f, { w: 12, flexShrink: 0, align: "center", justify: "center", bg: n2 ? "blue.100" : "gray.100", color: n2 ? "blue.800" : "gray.700", fontSize: "sm", fontWeight: "medium", transitionProperty: "common", transitionDuration: "normal", children: i2 }), (0, t.jsxs)(d.f, { className: "compare-rail-title", py: e2 ? 2 : void 0, flex: 1, minW: 0, px: 4, spacing: 2, bg: n2 ? "blue.50" : "white", transitionProperty: "common", transitionDuration: "normal", children: [(0, t.jsx)(h.f, { flex: 1, noOfLines: e2 ? 3 : 1, fontSize: "sm", color: "gray.800", overflowWrap: e2 ? "anywhere" : void 0, children: o2 }), a2 && (0, t.jsx)(j.f, { label: w.X._({ id: "DJGWeh" }), placement: "top", children: (0, t.jsx)(r.f, { color: "blue.600", fontSize: "sm", flexShrink: 0, children: (0, t.jsx)(b.f, { icon: $.BV }) }) })] })] }), X = ({ cards: e2, activeIndex: r2, versionOf: i2, onSelect: n2, mobile: a2 = false }) => (0, t.jsx)(p.f, { align: "stretch", spacing: 3, children: e2.map((e3, l2) => (0, t.jsx)(M, { mobile: a2, number: l2 + 1, active: l2 === r2, kept: "modified" === i2(e3), onClick: () => n2(l2), children: (0, t.jsx)(D, { card: e3 }) }, e3.cardId ?? l2)) }), V = ({ fullScreen: e2 = false, onSelect: r2, ...i2 }) => {
    let n2 = (0, q.f)();
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(c.f, { variant: "ghost", "aria-label": w.X._({ id: "XS3ZTR" }), "aria-haspopup": "dialog", icon: (0, t.jsx)(b.f, { icon: x.t7 }), onClick: n2.onOpen }), (0, t.jsxs)(_.S, { isOpen: n2.isOpen, onClose: n2.onClose, placement: "start", size: e2 ? "full" : "xs", children: [(0, t.jsx)(L.f, {}), (0, t.jsxs)(P.f, { children: [(0, t.jsx)(T.f, { children: (0, t.jsx)(y.O, { id: "x5XDOb" }) }), (0, t.jsx)(R.f, { size: "lg", "aria-label": w.X._({ id: "3PzhG5" }) }), (0, t.jsx)(F.f, { overflowY: "auto", pt: 1, pb: 6, children: (0, t.jsx)(X, { ...i2, mobile: true, onSelect: (e3) => {
      r2(e3), n2.onClose();
    } }) })] })] })] });
  };
  e.s(["t", 0, M, "g", 0, X, "O", 0, V, "z", 0, D], 196366);
  var J = e.i(96095), H = e.i(158417), Y = e.i(865491), U = e.i(72611), B = e.i(271047), G = e.i(672887), K = e.i(116364);
  let Q = ({ template: e2, decorateClone: i2, revealOverflow: n2 = false }) => {
    let a2 = (0, k.useRef)(null), l2 = (0, k.useMemo)(() => e2.theme ? (0, G.f)(e2.theme, false) : void 0, [e2.theme]);
    return (0, k.useEffect)(() => {
      let t2, r2, l3 = a2.current;
      if (!l3) return;
      let s2 = (t2 = e2.node.cloneNode(true), r2 = e2.node.querySelectorAll("canvas"), t2.querySelectorAll("canvas").forEach((e3, t3) => {
        let i3 = r2[t3];
        i3 && e3.getContext("2d")?.drawImage(i3, 0, 0);
      }), t2);
      i2?.(s2), n2 && (s2.style.overflow = "visible", s2.querySelectorAll(`[${K.$}]`).forEach((e3) => {
        e3.style.overflow = "visible";
      })), s2.style.transformOrigin = "top left";
      let o2 = () => {
        l3.offsetWidth > 0 && e2.frameWidth > 0 && (s2.style.transform = `scale(${l3.offsetWidth / e2.frameWidth})`);
      };
      o2(), l3.replaceChildren(s2);
      let d2 = "u" > typeof ResizeObserver ? new ResizeObserver(o2) : null;
      return d2?.observe(l3), () => {
        d2?.disconnect(), l3.replaceChildren();
      };
    }, [e2, i2, n2]), (0, t.jsxs)(t.Fragment, { children: [e2.scopedCss && (0, t.jsx)("style", { children: e2.scopedCss }), e2.theme && (0, t.jsx)(B.U, { theme: e2.theme }), (0, t.jsx)(r.f, { ref: a2, "data-gml-thumb": e2.cssScope, position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", sx: l2 })] });
  }, Z = ({ as: e2 }) => (0, t.jsx)(r.f, { position: "absolute", inset: 0, p: 3, display: "flex", alignItems: "center", justifyContent: "center", children: (0, t.jsxs)(p.f, { w: "full", h: "full", spacing: 1, align: "center", justify: "center", borderWidth: "1px", borderStyle: "dashed", borderColor: "gray.300", borderRadius: "md", bg: "gray.50", color: "gray.500", children: [(0, t.jsx)(b.f, { icon: "removed" === e2 ? x.Gr : x.Im }), (0, t.jsx)(h.f, { fontSize: "xs", children: "removed" === e2 ? (0, t.jsx)(y.O, { id: "1F11ed" }) : (0, t.jsx)(y.O, { id: "EPLkzg" }) })] }) }), ee = ({ state: e2, badge: i2, decorateClone: n2, fitCard: a2 = false, absentAs: l2, cardFrame: s2 }) => {
    let o2 = (0, U.f)(s2) ?? Y.f["16x9"];
    return (0, t.jsx)(r.f, { position: "relative", w: "100%", sx: { aspectRatio: a2 && e2.template && e2.template.contentHeight > 0 ? `${e2.template.frameWidth} / ${e2.template.contentHeight}` : `${o2.widthPx} / ${o2.heightPx}` }, bg: "white", borderRadius: "md", overflow: "hidden", pointerEvents: "none", children: "ready" === e2.status && e2.template ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(Q, { template: e2.template, decorateClone: n2, revealOverflow: a2 }), void 0 !== i2 && (0, t.jsx)(h.f, { position: "absolute", bottom: 1, insetEnd: 2, fontSize: "xs", color: "gray.400", fontWeight: "semibold", children: i2 })] }) : "absent" === e2.status && l2 ? (0, t.jsx)(Z, { as: l2 }) : "failed" === e2.status || "absent" === e2.status ? (0, t.jsx)(r.f, { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", bg: "gray.100", children: (0, t.jsx)(h.f, { fontSize: "xs", color: "gray.500", children: (0, t.jsx)(y.O, { id: "25Lznx" }) }) }) : (0, t.jsx)(J.f, { position: "absolute", inset: 0, speed: 1.2 }) });
  };
  e.s(["f", 0, ee], 304047);
  var et = e.i(575329), er = e.i(744720), ei = e.i(520098);
  let en = { leftIconOverride: x.GZ, rightIconOverride: x.z1 }, ea = { variant: "ghost", w: 20, h: 14, sx: { "@media (min-height: 48em)": { h: 16 } } }, el = ({ cards: e2, title: i2, onClose: n2, actions: a2, closeLabel: l2, versionOf: o2, renderEdit: f2 }) => {
    let u2 = e2.length, { hostRef: p2, selected: g2, handleScroll: v2, scrollToIndex: j2 } = (0, ei.f)(u2), k2 = (0, er.f)({ direction: "backward", ...en }), S2 = (0, er.f)({ direction: "forward", ...en }), O2 = (0, m.f)() ? "auto" : "smooth";
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(d.f, { px: 2, py: 2, spacing: 1, bg: "white", flexShrink: 0, borderBottomWidth: "1px", children: [u2 > 1 && (0, t.jsx)(V, { fullScreen: true, cards: e2, activeIndex: g2, versionOf: o2, onSelect: j2 }), (0, t.jsx)(et.f, { flex: 1, px: 2, py: 0, fontSize: "md", children: i2 }), (0, t.jsx)(c.f, { variant: "ghost", "aria-label": l2, icon: (0, t.jsx)(b.f, { icon: x.gP, size: "lg" }), onClick: n2 })] }), (0, t.jsx)(s.f, { role: "group", "aria-label": w.X._({ id: "zb0za_" }), ref: p2, onScroll: v2, flex: 1, minH: 0, overflowX: "auto", overflowY: "hidden", sx: { scrollSnapType: "x mandatory", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" }, overscrollBehaviorX: "contain" }, children: e2.map((e3, i3) => (0, t.jsx)(r.f, { flex: "0 0 100%", minW: 0, overflowY: "auto", overflowX: "hidden", inert: i3 !== g2, p: 4, sx: { scrollSnapAlign: "start", scrollSnapStop: "always" }, children: f2(e3, i3) }, e3.cardId ?? i3)) }), u2 > 1 && (0, t.jsxs)(d.f, { justify: "center", flexShrink: 0, spacing: 0, px: 2, pb: a2 ? 0.5 : "calc(var(--chakra-space-3) + env(safe-area-inset-bottom, 0px))", sx: a2 ? { "@media (min-height: 48em)": { pb: 5 } } : void 0, children: [(0, t.jsx)(c.f, { ...ea, icon: (0, t.jsx)(b.f, { icon: k2, size: "lg" }), "aria-label": w.X._({ id: "OLWcqc" }), isDisabled: 0 === g2, onClick: () => j2(g2 - 1, O2) }), (0, t.jsx)(h.f, { "aria-live": "polite", textAlign: "center", w: "8rem", fontSize: "sm", fontWeight: "medium", color: "gray.600", sx: { fontVariantNumeric: "tabular-nums" }, children: (0, t.jsx)(y.O, { id: "xsBMqp", values: { position: g2 + 1, count: u2 } }) }), (0, t.jsx)(c.f, { ...ea, icon: (0, t.jsx)(b.f, { icon: S2, size: "lg" }), "aria-label": w.X._({ id: "MLTnd3" }), isDisabled: g2 === u2 - 1, onClick: () => j2(g2 + 1, O2) })] }), a2 && (0, t.jsx)(r.f, { flexShrink: 0, bg: "white", borderTopWidth: "1px", px: 4, pt: 3, pb: "calc(var(--chakra-space-3) + env(safe-area-inset-bottom, 0px))", children: a2 })] });
  }, es = (e2) => e2.replace(/\s+/g, " ").trim(), eo = (e2) => {
    let t2 = [], r2 = (i2) => {
      if ("IMG" === i2.tagName) return void t2.push({ el: i2, kind: "image", key: " img" });
      if ("HR" === i2.tagName) {
        let r3 = i2.parentElement, n3 = r3 && r3 !== e2 && 1 === r3.childNodes.length ? ef(r3) : "";
        t2.push({ el: i2, kind: "rule", key: ` hr${ef(i2)}${n3}` });
        return;
      }
      let n2 = es(i2.textContent ?? "");
      if ("" === n2 && i2.classList.contains("gml-box-frame") && !i2.querySelector("img, hr")) return void t2.push({ el: i2, kind: "box", key: ` box ${eu(i2)}` });
      if ("" !== n2) {
        let e3 = Array.from(i2.children).filter((e4) => "" !== es(e4.textContent ?? "")), r3 = Array.from(i2.childNodes).some((e4) => e4.nodeType === Node.TEXT_NODE && "" !== (e4.textContent ?? "").trim());
        if (0 === e3.length || r3) return void t2.push({ el: i2, kind: "text", key: n2 });
      }
      for (let e3 of Array.from(i2.children)) r2(e3);
    };
    return r2(e2), t2;
  }, ed = /^(id|data-node-id|data-[a-z-]*testid|data-grid-scope|data-gml-clipped-overflow|contenteditable|draggable|aria-.*)$/, ec = /* @__PURE__ */ new Set(["first-block", "last-block", "first-block-in-card"]), ef = (e2) => {
    let t2 = e2.hasAttribute(H.rE), r2 = Array.from(e2.attributes).filter((e3) => !ed.test(e3.name)).filter((e3) => !(t2 && "src" === e3.name)).map((e3) => {
      var t3, r3;
      return `${e3.name}=${t3 = e3.name, r3 = e3.value, ("href" === t3 || "xlink:href" === t3) && r3.startsWith("#") ? "#" : "class" === t3 ? Array.from(new Set(r3.split(/\s+/))).filter((e4) => "" !== e4 && !ec.has(e4)).sort().join(" ") : r3.replace(/--grid-[A-Za-z0-9_-]+-(?=(?:item-\d|gap))/g, "--grid-").replace(/url\((["']?)#[^"')]*\1\)/g, "url(#)")}`;
    }).sort();
    return `<${e2.tagName.toLowerCase()} ${r2.join(" ")}>`;
  }, eu = (e2) => {
    if (e2.nodeType === Node.TEXT_NODE) return es(e2.textContent ?? "");
    if (e2.nodeType !== Node.ELEMENT_NODE) return "";
    let t2 = Array.from(e2.childNodes).map(eu).join("");
    return `${ef(e2)}${t2}</>`;
  }, eh = (e2, t2) => {
    let r2 = Array.from({ length: e2.length + 1 }, () => Array(t2.length + 1).fill(0));
    for (let i3 = e2.length - 1; i3 >= 0; i3--) for (let n3 = t2.length - 1; n3 >= 0; n3--) r2[i3][n3] = e2[i3] === t2[n3] ? r2[i3 + 1][n3 + 1] + 1 : Math.max(r2[i3 + 1][n3], r2[i3][n3 + 1]);
    let i2 = [], n2 = 0, a2 = 0;
    for (; n2 < e2.length && a2 < t2.length; ) e2[n2] === t2[a2] ? (i2.push([n2, a2]), n2++, a2++) : r2[n2 + 1][a2] >= r2[n2][a2 + 1] ? n2++ : a2++;
    return i2;
  }, em = (e2, t2) => {
    let r2 = e2;
    for (let e3 = 0; e3 < t2 && r2; e3++) r2 = r2.parentElement;
    return r2;
  }, ep = (e2, t2) => {
    let r2 = e2.split(" "), i2 = t2.split(" ");
    if (r2.length > 400 || i2.length > 400) return null;
    let n2 = eh(r2, i2), a2 = 0, l2 = 1;
    for (let e3 = 1; e3 <= n2.length; e3++) {
      let t3 = n2[e3 - 1], r3 = n2[e3];
      if (r3 && t3 && r3[0] === t3[0] + 1 && r3[1] === t3[1] + 1) {
        l2++;
        continue;
      }
      l2 >= 3 && (a2 += l2), l2 = 1;
    }
    let s2 = Math.max(r2.length, i2.length);
    if (!(n2.length / s2 >= 0.6) && a2 / s2 < 0.2) return null;
    let o2 = new Set(n2.map(([e3]) => e3)), d2 = new Set(n2.map(([, e3]) => e3));
    return { before: r2.map((e3, t3) => t3).filter((e3) => !o2.has(e3)), after: i2.map((e3, t3) => t3).filter((e3) => !d2.has(e3)) };
  }, eg = (e2) => {
    let t2 = [], r2 = [], i2 = -1, n2 = false, a2 = e2.ownerDocument.createTreeWalker(e2, NodeFilter.SHOW_TEXT);
    for (let l2 = a2.nextNode(); l2; l2 = a2.nextNode()) {
      let a3 = "";
      for (let t3 = l2.parentElement; t3 && t3 !== e2; t3 = t3.parentElement) a3 += ef(t3);
      for (let e3 of l2.textContent ?? "") {
        if (/\s/.test(e3)) {
          n2 = false;
          continue;
        }
        n2 ? r2[i2] !== a3 && (t2[i2] += `|${a3}`, r2[i2] = a3) : (n2 = true, t2[++i2] = a3, r2[i2] = a3);
      }
    }
    return t2;
  }, ex = (e2, t2) => {
    let r2 = eg(e2), i2 = eg(t2);
    if (r2.length !== i2.length) return null;
    let n2 = r2.map((e3, t3) => e3 !== i2[t3] ? t3 : -1).filter((e3) => e3 >= 0);
    return n2.length > 0 ? n2 : null;
  }, eb = (e2, t2) => (e2.compareDocumentPosition(t2) & Node.DOCUMENT_POSITION_FOLLOWING) != 0, ev = (e2, t2) => {
    let r2 = t2.map(() => []), i2 = t2.map(() => []);
    return e2.querySelectorAll(".gml-spacer").forEach((e3) => {
      let n2 = e3.parentElement;
      if (!n2) return;
      let a2 = [e3.dataset.mode, e3.dataset.axis, e3.style.getPropertyValue("--spacer-size")].join(":"), l2 = t2.findIndex((t3) => n2.contains(t3) && eb(e3, t3));
      if (-1 !== l2) return void r2[l2].push(a2);
      for (let r3 = t2.length - 1; r3 >= 0; r3--) if (n2.contains(t2[r3]) && eb(t2[r3], e3)) return void i2[r3].push(a2);
    }), t2.map((e3, t3) => `${r2[t3].join(",")}|${i2[t3].join(",")}`);
  }, ej = "gml-change-wash-styles", ey = String.raw, ew = (e2, t2, r2, i2) => {
    e2.dataset.gmlWash = t2, e2.style.setProperty("--gml-wash-color", r2), i2 > 0 && e2.style.setProperty("--gml-wash-delay", `${120 * Math.min(i2, 8)}ms`), ((e3) => {
      if (e3.getElementById(ej)) return;
      let t3 = e3.createElement("style");
      t3.id = ej, t3.textContent = ey`
    [data-gml-wash='outline'],
    [data-gml-wash='rim'] {
      outline: 7px solid var(--gml-wash-color);
      outline-offset: 2px;
    }
    [data-gml-wash][data-gml-wash-inset] {
      outline-offset: -7px;
    }
    [data-gml-wash='text'] {
      background-image: linear-gradient(
        var(--gml-wash-color),
        var(--gml-wash-color)
      );
      background-repeat: no-repeat;
      background-position: 0 0;
      box-shadow: 0 0 0 var(--gml-wash-spread) var(--gml-wash-color);
      border-radius: var(--gml-wash-radius);
      animation: gml-wash-sweep 350ms ease-out var(--gml-wash-delay, 0ms)
        backwards;
    }
    [data-gml-wash='outline'] {
      animation: gml-wash-bloom 350ms ease-out var(--gml-wash-delay, 0ms)
        backwards;
    }
    /* This sheet is unlayered, so a radius here would beat the pill's own. */
    [data-gml-wash='outline']:not(.gml-label) {
      border-radius: var(--gml-wash-radius);
    }
    [data-gml-wash='rim'] {
      animation:
        gml-wash-bloom 350ms ease-out var(--gml-wash-delay, 0ms) backwards,
        gml-wash-shimmer 1600ms ease-in-out
          calc(350ms + var(--gml-wash-delay, 0ms)) infinite;
    }
    @keyframes gml-wash-sweep {
      from {
        background-size: 0% 100%;
        box-shadow: 0 0 0 var(--gml-wash-spread) transparent;
      }
    }
    @keyframes gml-wash-bloom {
      from {
        outline-color: transparent;
      }
    }
    @keyframes gml-wash-shimmer {
      0%,
      100% {
        outline-color: var(--gml-wash-color);
      }
      50% {
        outline-color: color-mix(in srgb, var(--gml-wash-color) 55%, white);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      [data-gml-wash] {
        animation: none;
      }
    }
  `, e3.head.appendChild(t3);
    })(e2.ownerDocument);
  }, ek = (e2, t2, r2, i2) => {
    ew(e2, t2, r2, i2.order), e2.style.setProperty("--gml-wash-spread", i2.spread), e2.style.setProperty("--gml-wash-radius", i2.radius);
  }, eS = (e2, t2, r2, i2, n2) => {
    if (0 === t2.size) return;
    let a2 = e2.ownerDocument.createTreeWalker(e2, NodeFilter.SHOW_TEXT), l2 = [];
    for (let e3 = a2.nextNode(); e3; e3 = a2.nextNode()) l2.push(e3);
    let s2 = -1, o2 = false;
    for (let a3 of l2) {
      let l3 = a3.textContent ?? "", d2 = [], c2 = -1;
      for (let e3 = 0; e3 < l3.length; e3++) {
        let r3 = /\s/.test(l3[e3]);
        r3 ? o2 = false : !o2 && (o2 = true, s2++);
        let i3 = r3 ? t2.has(s2) && t2.has(s2 + 1) : t2.has(s2);
        i3 && -1 === c2 && (c2 = e3), i3 || -1 === c2 || (d2.push([c2, e3]), c2 = -1);
      }
      for (let [t3, s3] of (-1 !== c2 && d2.push([c2, l3.length]), d2.reverse())) {
        let l4 = a3.splitText(t3);
        l4.splitText(s3 - t3);
        let o3 = e2.ownerDocument.createElement("span");
        ek(o3, r2, i2, { spread: "2px", radius: "2px", order: n2 }), l4.parentNode?.replaceChild(o3, l4), o3.appendChild(l4);
      }
    }
  };
  function eO(e2, t2, r2) {
    if (0 === t2.length) return;
    eA(e2);
    let i2 = eo(e2), n2 = [...t2].sort((e3, t3) => e3.index - t3.index), a2 = 0;
    for (let e3 of n2) {
      let t3 = i2[e3.index];
      if (!t3) continue;
      if (e3.up) {
        let i3 = em(t3.el, e3.up);
        i3 && (ew(i3, "rim", r2.rim, a2), a2++);
        continue;
      }
      let n3 = t3.el;
      if ("image" === t3.kind || "box" === t3.kind) ew(n3, "rim", r2.rim, a2);
      else {
        let t4 = e3.restyle ? "outline" : "text";
        e3.changedWords ? eS(n3, new Set(e3.changedWords), t4, r2.text, a2) : ek("outline" === t4 ? n3.closest(".gml-label") ?? n3 : n3, t4, r2.text, { spread: "4px", radius: "3px", order: a2 });
      }
      a2++;
    }
  }
  let eC = /* @__PURE__ */ new Set(["hidden", "clip", "auto", "scroll"]), eI = (e2, t2, r2) => e2.left - t2.left <= r2 || e2.top - t2.top <= r2 || t2.right - e2.right <= r2 || t2.bottom - e2.bottom <= r2, eA = (e2) => {
    let t2 = e2.ownerDocument.defaultView;
    if (!t2?.requestAnimationFrame) return;
    let r2 = 0, i2 = () => {
      if (!e2.isConnected) {
        ++r2 < 10 && t2.requestAnimationFrame(i2);
        return;
      }
      let n2 = e2.getBoundingClientRect();
      if (0 === n2.width || 0 === n2.height) return;
      let a2 = Math.max(1.5, 9 * (e2.offsetWidth ? n2.width / e2.offsetWidth : 1));
      e2.querySelectorAll("[data-gml-wash='outline'], [data-gml-wash='rim']").forEach((r3) => {
        let i3 = r3.getBoundingClientRect();
        (eI(i3, ((e3, t3, r4) => {
          for (let i4 = e3.parentElement; i4 && i4 !== t3; i4 = i4.parentElement) {
            let { overflow: e4, overflowX: t4, overflowY: n3 } = r4.getComputedStyle(i4);
            if ([e4, t4, n3].some((e5) => eC.has(e5))) return i4.getBoundingClientRect();
          }
          return null;
        })(r3, e2, t2) ?? n2, a2) || eI(i3, n2, a2)) && (r3.dataset.gmlWashInset = "");
      });
    };
    t2.requestAnimationFrame(i2);
  };
  var ez = e.i(389528), eE = e.i(24951);
  let eW = { text: "rgba(244, 63, 94, 0.45)", rim: "rgba(244, 63, 94, 0.55)" }, eN = { text: "rgba(34, 197, 94, 0.45)", rim: "rgba(34, 197, 94, 0.55)" }, e_ = (0, g.q)({ from: { transform: "translateY(16px)", opacity: 0 }, to: { transform: "translateY(0)", opacity: 1 } }), eF = ({ mobile: e2 = false, label: i2, selected: n2, clickable: a2, onPick: l2, children: s2 }) => (0, t.jsxs)(r.f, { as: l2 ? "button" : "div", ...l2 ? { type: "button", disabled: !a2, "aria-pressed": n2 } : {}, onClick: a2 ? l2 : void 0, display: "flex", flexDirection: "column", justifyContent: "flex-start", position: "relative", bg: "white", borderRadius: "xl", borderWidth: "2px", borderStyle: "solid", borderColor: n2 ? "blue.500" : "gray.200", boxShadow: "sm", overflow: "hidden", textAlign: "start", cursor: a2 ? "pointer" : void 0, transitionProperty: "common", transitionDuration: "normal", _hover: a2 && !n2 ? { borderColor: "gray.300" } : void 0, _focusVisible: { boxShadow: "outline" }, children: [(0, t.jsxs)(d.f, { px: 4, h: e2 ? "auto" : 9, minH: 9, spacing: 3, justify: "space-between", bg: n2 ? "blue.50" : "gray.50", borderBottomWidth: "1px", borderColor: n2 ? "blue.100" : "gray.100", children: [(0, t.jsx)(h.f, { fontSize: "sm", fontWeight: "semibold", color: n2 ? "blue.600" : "gray.700", children: i2 }), n2 && (0, t.jsx)(h.f, { fontSize: "xs", color: "blue.600", children: (0, t.jsx)(y.O, { id: "bqF3hT" }) })] }), (0, t.jsx)(r.f, { p: e2 ? 2 : 3, children: s2 })] }), eR = ({ editNumber: e2, slideNumber: r2, title: i2, kind: n2 = "edit", selectedVersion: a2, clickable: l2, onPick: s2, original: d2, modified: c2, sectionRef: f2, mobile: m2 = false }) => (0, t.jsxs)(p.f, { ref: f2, align: "stretch", spacing: m2 ? 2 : 3, sx: { scrollMarginTop: "2rem" }, children: [(0, t.jsxs)(p.f, { align: "stretch", spacing: 0, px: 4 * !m2, children: [m2 ? (0, t.jsx)(o.f, { as: "h3", size: "md", mb: 1, children: void 0 !== r2 ? (0, t.jsx)(y.O, { id: "ncwaVF", values: { slideNumber: r2 } }) : (0, t.jsx)(y.O, { id: "jNSyqC", values: { editNumber: e2 } }) }) : (0, t.jsx)(h.f, { fontSize: "sm", fontWeight: "medium", color: "gray.700", children: void 0 !== r2 ? (0, t.jsx)(y.O, { id: "0AUF7N", values: { editNumber: e2, slideNumber: r2 } }) : (0, t.jsx)(y.O, { id: "osINom", values: { editNumber: e2 } }) }), (0, t.jsx)(h.f, { fontSize: "sm", color: "gray.800", overflowWrap: m2 ? "anywhere" : void 0, children: i2 })] }), (0, t.jsxs)(u.f, { columns: m2 ? { base: 1, md: 2 } : 2, spacing: m2 ? 2 : 8, alignSelf: m2 ? "center" : void 0, w: m2 ? "full" : void 0, maxW: m2 ? { base: "clamp(16rem, 38dvh, 32rem)", md: "full" } : void 0, children: [(0, t.jsx)(eF, { mobile: m2, label: (0, t.jsx)(y.O, { id: "6zzCst" }), selected: "original" === a2, clickable: l2, onPick: s2 ? () => s2("original") : void 0, children: d2 }), (0, t.jsx)(eF, { mobile: m2, label: "add" === n2 ? (0, t.jsx)(y.O, { id: "mDZtAd" }) : "remove" === n2 ? (0, t.jsx)(y.O, { id: "ppOV7y" }) : (0, t.jsx)(y.O, { id: "fvOl0r" }), selected: "modified" === a2, clickable: l2, onPick: s2 ? () => s2("modified") : void 0, children: c2 })] })] }), eP = ({ card: e2, editNumber: r2, theme: i2, fileUrl: n2, cardFrame: a2, active: l2, selectedVersion: s2, onPick: o2, sectionRef: d2, mobile: c2 }) => {
    let f2 = (0, ez.u)(n2, e2.before, i2?.before, l2, { absentWhenEmpty: true, cardFrame: a2 }), u2 = (0, ez.u)(n2, e2.after, i2?.after, l2, { cardFrame: a2 }), h2 = (0, k.useMemo)(() => f2.template && u2.template ? (function(e3, t2) {
      let r3 = eo(e3), i3 = eo(t2), n3 = [], a3 = [], l3 = 0, s3 = 0, o3 = eh(r3.map((e4) => e4.key), i3.map((e4) => e4.key));
      for (let [e4, t3] of [...o3, [r3.length, i3.length]]) {
        let o4 = [];
        for (; l3 < e4; l3++) o4.push(l3);
        let d4 = [];
        for (; s3 < t3; s3++) d4.push(s3);
        let c4 = o4.filter((e5) => "text" === r3[e5].kind), f4 = d4.filter((e5) => "text" === i3[e5].kind), u4 = /* @__PURE__ */ new Map(), h4 = /* @__PURE__ */ new Map();
        for (let e5 = 0; e5 < Math.min(c4.length, f4.length); e5++) {
          let t4 = c4[e5], n4 = f4[e5], a4 = ep(r3[t4].key, i3[n4].key);
          a4 && (u4.set(t4, a4.before), h4.set(n4, a4.after));
        }
        for (let e5 of o4) {
          let t4 = u4.get(e5);
          n3.push({ index: e5, ...t4 ? { changedWords: t4 } : {} });
        }
        for (let e5 of d4) {
          let t4 = h4.get(e5);
          a3.push({ index: e5, ...t4 ? { changedWords: t4 } : {} });
        }
        if (e4 < r3.length && eu(r3[e4].el) !== eu(i3[t3].el)) {
          let l4 = r3[e4], s4 = i3[t3], o5 = "text" === l4.kind && "text" === s4.kind && ef(l4.el) === ef(s4.el) ? ex(l4.el, s4.el) : null;
          n3.push({ index: e4, ...o5 ? { changedWords: o5 } : {}, restyle: true }), a3.push({ index: t3, ...o5 ? { changedWords: o5 } : {}, restyle: true });
        }
        l3 = e4 + 1, s3 = t3 + 1;
      }
      let d3 = /* @__PURE__ */ new Set(), c3 = /* @__PURE__ */ new Set();
      for (let [l4, s4] of o3) {
        let o4 = r3[l4].el.parentElement, f4 = i3[s4].el.parentElement, u4 = 1, h4 = null;
        for (; o4 && f4 && o4 !== e3 && f4 !== t2; ) ef(o4) !== ef(f4) && (h4 = u4), o4 = o4.parentElement, f4 = f4.parentElement, u4++;
        if (null === h4) continue;
        let m4 = em(r3[l4].el, h4), p3 = em(i3[s4].el, h4);
        m4 && !d3.has(m4) && (d3.add(m4), n3.push({ index: l4, up: h4 })), p3 && !c3.has(p3) && (c3.add(p3), a3.push({ index: s4, up: h4 }));
      }
      let f3 = new Set(n3.map((e4) => e4.index)), u3 = new Set(a3.map((e4) => e4.index)), h3 = ev(e3, o3.map(([e4]) => r3[e4].el)), m3 = ev(t2, o3.map(([, e4]) => i3[e4].el));
      return o3.forEach(([e4, t3], r4) => {
        f3.has(e4) || u3.has(t3) || h3[r4] !== m3[r4] && (n3.push({ index: e4, restyle: true }), a3.push({ index: t3, restyle: true }));
      }), { before: n3, after: a3 };
    })(f2.template.node, u2.template.node) : null, [f2.template, u2.template]), m2 = (0, k.useMemo)(() => h2 && h2.before.length > 0 ? (e3) => eO(e3, h2.before, eW) : void 0, [h2]), p2 = (0, k.useMemo)(() => h2 && h2.after.length > 0 ? (e3) => eO(e3, h2.after, eN) : void 0, [h2]), g2 = (0, N.L)(e2), x2 = void 0 !== o2 && "string" == typeof e2.cardId && null !== g2;
    return (0, t.jsx)(eR, { sectionRef: d2, mobile: c2, editNumber: r2, slideNumber: e2.number, title: (0, t.jsx)(D, { card: e2, showSlideNumber: !c2 }), kind: g2 ?? "edit", selectedVersion: s2, clickable: x2, onPick: o2, original: (0, t.jsx)(ee, { fitCard: true, state: f2, cardFrame: a2, badge: e2.number, absentAs: "no-card", decorateClone: m2 }), modified: (0, t.jsx)(ee, { fitCard: true, state: u2, cardFrame: a2, badge: e2.number, absentAs: "remove" === g2 ? "removed" : void 0, decorateClone: p2 }) });
  }, eT = (0, t.jsx)(y.O, { id: "YLoEru" }), eL = { flex: 1, minH: "44px", h: "auto", px: 3, py: 2, whiteSpace: "normal", overflowWrap: "anywhere" }, eq = ({ appliedCount: e2, selectionUnknown: r2 = false, hasChoices: a2 = true, onCancel: l2, onApply: s2, mobile: o2 = false }) => (0, t.jsxs)(n.f, { size: o2 ? "md" : "sm", w: o2 ? "full" : void 0, children: [(0, t.jsx)(i.f, { ...o2 && eL, onClick: l2, children: (0, t.jsx)(y.O, { id: "kYkBZd" }) }), (0, t.jsx)(i.f, { ...o2 && eL, variant: "solid", onClick: s2, isDisabled: !a2, children: r2 ? (0, t.jsx)(y.O, { id: "RCTnMk" }) : (0, t.jsx)(y.O, { id: "LfIFVJ", values: { appliedCount: e2 } }) })] }), e$ = () => w.X._({ id: "TwzYhv" }), eD = ({ menu: e2, onClose: r2, ...i2 }) => (0, t.jsxs)(d.f, { px: 6, h: 16, flexShrink: 0, bg: "white", borderBottomWidth: "1px", borderColor: "gray.200", justify: "space-between", children: [(0, t.jsxs)(d.f, { spacing: 2, children: [e2, (0, t.jsx)(o.f, { size: "md", children: eT })] }), (0, t.jsxs)(d.f, { spacing: 3, children: [(0, t.jsx)(eq, { ...i2 }), (0, t.jsx)(j.f, { label: w.X._({ id: "ODHiXc" }), placement: "bottom", children: (0, t.jsx)(c.f, { variant: "ghost", size: "sm", "aria-label": e$(), icon: (0, t.jsx)(b.f, { icon: x.gP, size: "lg" }), onClick: r2 }) })] })] }), eM = ({ cards: e2, activeIndex: r2, versionOf: i2, onSelect: n2, onCollapse: a2 }) => (0, t.jsxs)(p.f, { w: "xs", flexShrink: 0, align: "stretch", spacing: 4, px: 6, pt: 4, pb: 6, bg: "white", borderEndWidth: "1px", borderColor: "gray.200", overflowY: "auto", children: [(0, t.jsxs)(p.f, { align: "stretch", spacing: 0, children: [(0, t.jsxs)(d.f, { justify: "space-between", h: 8, children: [(0, t.jsxs)(d.f, { spacing: 2, color: "deepocean.950", children: [(0, t.jsx)(b.f, { icon: x.zz }), (0, t.jsx)(o.f, { size: "sm", children: (0, t.jsx)(y.O, { id: "x5XDOb" }) })] }), (0, t.jsx)(j.f, { label: w.X._({ id: "hfd2Gu" }), placement: "top", children: (0, t.jsx)(c.f, { variant: "ghost", size: "sm", "aria-label": w.X._({ id: "OicyZs" }), icon: (0, t.jsx)(b.f, { icon: x.ZM, fontSize: "13px", fixedWidth: true }), borderRadius: "full", color: (0, eE.u)("muted"), onClick: a2 }) })] }), (0, t.jsx)(h.f, { fontSize: "xs", color: "gray.600", children: (0, t.jsx)(y.O, { id: "TrFID9", values: { 0: e2.length } }) })] }), (0, t.jsx)(X, { cards: e2, activeIndex: r2, versionOf: i2, onSelect: n2 })] }), eX = ({ onOpen: e2 }) => {
    let r2 = w.X._({ id: "o8Ls21" });
    return (0, t.jsx)(j.f, { label: r2, placement: "end", children: (0, t.jsx)(c.f, { position: "absolute", insetStart: 3, top: "calc(50% - var(--chakra-sizes-7))", zIndex: 1, h: 14, w: 8, minW: 8, borderRadius: "xl", "aria-label": r2, icon: (0, t.jsx)(b.f, { icon: x.zz }), onClick: e2 }) });
  }, eV = ({ children: e2, mobile: r2 }) => {
    let i2 = (0, m.f)(), n2 = "calc(100% - var(--chakra-space-6))";
    return (0, t.jsx)(v.f, { isDark: false, children: (0, t.jsx)(f.f, { mt: 6 * !r2, h: r2 ? "100dvh" : n2, minH: r2 ? 0 : n2, overflow: "hidden", bg: "gray.50", animation: i2 ? void 0 : `${e_} 240ms cubic-bezier(0.2, 0, 0, 1) both`, children: (0, t.jsx)(s.f, { direction: "column", h: "100%", children: e2 }) }) });
  }, eJ = ({ rail: e2, paneRef: i2, children: n2 }) => {
    let [c2, f2] = (0, k.useState)(true);
    return (0, t.jsxs)(s.f, { flex: 1, minH: 0, position: "relative", children: [e2 && (c2 ? (0, t.jsx)(eM, { ...e2, onCollapse: () => f2(false) }) : (0, t.jsx)(eX, { onOpen: () => f2(true) })), (0, t.jsx)(r.f, { ref: i2, flex: 1, minW: 0, overflowY: "auto", ps: e2 && !c2 ? 20 : 12, pe: 12, pt: 4, pb: 10, children: (0, t.jsx)(a.f, { maxW: "container.xl", px: 0, children: (0, t.jsxs)(p.f, { align: "stretch", spacing: 2, children: [(0, t.jsxs)(d.f, { h: 8, px: 4, spacing: 2, color: "deepocean.950", children: [(0, t.jsx)(b.f, { icon: x.E2 }), (0, t.jsx)(o.f, { size: "sm", children: (0, t.jsx)(y.O, { id: "pkAzd_" }) })] }), (0, t.jsx)(p.f, { align: "stretch", spacing: 8, divider: (0, t.jsx)(l.f, { borderColor: "gray.400" }), children: n2 })] }) }) })] });
  }, eH = (0, t.jsx)(y.O, { id: "MDsv3c" }), eY = () => w.X._({ id: "AdJSz_" }), eU = ({ cards: e2, versionOf: r2, onClose: i2, actions: n2, readOnly: a2, renderEdit: l2 }) => {
    let s2 = (0, k.useMemo)(() => e2.map(() => ({ current: null })), [e2]), [o2, d2] = (0, k.useState)(null), { activeIndex: c2, jumpTo: f2 } = ((e3, t2) => {
      let [r3, i3] = (0, k.useState)(0), n3 = (0, k.useRef)(null), a3 = (0, k.useRef)(false), l3 = (0, k.useCallback)(() => {
        if (!e3) return null;
        let r4 = e3.getBoundingClientRect().top;
        return { scrollTop: e3.scrollTop, clientHeight: e3.clientHeight, scrollHeight: e3.scrollHeight, sectionTops: t2.map((t3) => t3.current ? t3.current.getBoundingClientRect().top - r4 + e3.scrollTop : 1 / 0) };
      }, [e3, t2]), s3 = (0, k.useCallback)(() => {
        a3.current = true;
      }, []), o3 = (0, k.useCallback)(() => {
        let e4 = l3();
        e4 && null === n3.current && i3(E(e4));
      }, [l3]), d3 = (0, k.useCallback)(() => {
        a3.current = false;
        let e4 = l3(), t3 = n3.current;
        n3.current = null, e4 && i3(null === t3 ? E(e4) : z(e4) === t3 || A(e4) && t3 >= z(e4) ? t3 : E(e4));
      }, [l3]);
      return (0, S.f)({ element: e3, onStart: s3, onUpdate: o3, onEnd: d3, updateThrottle: 50 }), { activeIndex: r3, jumpTo: (e4) => {
        let r4 = t2[e4]?.current;
        r4 && (n3.current = e4, i3(e4), r4.scrollIntoView({ behavior: "smooth", block: "start" }), setTimeout(() => {
          a3.current || n3.current !== e4 || (n3.current = null);
        }, 200));
      } };
    })(o2, s2), u2 = (0, O.Z)({ base: true, lg: false }), h2 = { cards: e2, activeIndex: c2, versionOf: r2, onSelect: f2 }, m2 = u2 ? (0, t.jsx)(V, { ...h2 }) : void 0;
    return (0, t.jsxs)(t.Fragment, { children: [a2 ? (0, t.jsx)(W.y, { menu: m2, title: eH, closeLabel: eY(), onClose: i2 }) : (0, t.jsx)(eD, { menu: m2, ...n2, onClose: i2 }), (0, t.jsx)(eJ, { paneRef: d2, rail: u2 ? void 0 : h2, children: e2.map((e3, t2) => l2(e3, t2, s2[t2])) })] });
  };
  e.s(["l", 0, eR, "F", 0, eD, "P", 0, eF, "f", 0, (e2) => {
    let { isOpen: r2, onClose: i2, cards: n2, theme: a2, fileUrl: l2, cardFrame: s2, readOnly: o2 } = e2, { versionOf: d2, pick: c2, actions: f2 } = (({ isOpen: e3, onClose: t2, cards: r3, cardVersions: i3, selectionUnknown: n3 = false, onCommitSelection: a3, onPickOriginal: l3, onRestoredAll: s3, readOnly: o3 = false }) => {
      let [d3, c3] = (0, k.useState)({});
      (0, k.useEffect)(() => {
        e3 && c3(i3);
      }, [e3, i3, n3]);
      let f3 = (e4, t3 = d3) => o3 ? void 0 : e4.cardId && Object.hasOwn(t3, e4.cardId) ? t3[e4.cardId] ?? void 0 : n3 ? void 0 : "modified", u3 = r3.filter((e4) => e4.cardId), h3 = u3.some((e4) => void 0 === f3(e4)), m2 = u3.length > 0 && u3.every((e4) => "original" === f3(e4)), p2 = { onCancel: t2, selectionUnknown: n3 || h3, hasChoices: !n3 && !h3 || u3.some((e4) => void 0 !== f3(e4) && f3(e4) !== f3(e4, i3)), appliedCount: r3.filter((e4) => "modified" === f3(e4)).length, onApply: () => {
        if (!o3 && a3) {
          if (m2) return void (!o3 && l3 && l3().then((e4) => {
            "cancelled" !== e4 && ("applied" === e4 && s3?.(), t2());
          }));
          a3(d3).then((e4) => {
            "cancelled" !== e4 && t2();
          });
        }
      } };
      return { versionOf: f3, pick: (e4, t3) => {
        c3((r4) => ({ ...r4, [e4]: t3 }));
      }, actions: p2 };
    })(e2), u2 = (0, C.r)() || (0, I.Q)(), h2 = { cards: n2, versionOf: d2, onClose: i2, renderEdit: (e3, i3, n3) => {
      let { cardId: f3 } = e3;
      return (0, t.jsx)(eP, { card: e3, editNumber: i3 + 1, mobile: u2, theme: a2, fileUrl: l2, cardFrame: s2, active: r2, selectedVersion: d2(e3), sectionRef: n3, onPick: !o2 && f3 ? (e4) => c2(f3, e4) : void 0 }, f3 ?? i3);
    } };
    return (0, t.jsx)(W.$, { isOpen: r2, onClose: i2, children: (0, t.jsx)(eV, { mobile: u2, children: u2 ? (0, t.jsx)(el, { ...h2, title: o2 ? eH : eT, closeLabel: o2 ? eY() : e$(), actions: !o2 && (0, t.jsx)(eq, { ...f2, mobile: true }) }) : (0, t.jsx)(eU, { ...h2, actions: f2, readOnly: o2 }) }) });
  }], 289554);
}, 396507, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(969641), n = e.i(613616), a = e.i(555145), l = e.i(344233), s = e.i(887527), o = e.i(879913), d = e.i(571838), c = e.i(654656), f = e.i(707065), u = e.i(524473), h = e.i(541075), m = e.i(358280), p = e.i(408122), g = e.i(191788), x = e.i(647031), b = e.i(361653), v = e.i(963556), j = e.i(289554), y = e.i(889101);
  let w = (e2) => {
    let t2 = [], r2 = /* @__PURE__ */ new Map();
    for (let i3 of e2) for (let e3 of Array.isArray(i3.gml) ? i3.gml : []) {
      let i4 = void 0 === e3.cardId ? void 0 : r2.get(e3.cardId);
      if (void 0 === i4) {
        void 0 !== e3.cardId && r2.set(e3.cardId, t2.length), t2.push({ entry: { ...e3 }, added: void 0 === e3.before, removed: void 0 === e3.after, firstAnchor: e3.placement, lastAnchor: e3.placement });
        continue;
      }
      let n3 = t2[i4];
      n3.entry = { ...e3, before: n3.entry.before ?? e3.before, after: e3.after ?? n3.entry.after, summary: e3.summary ?? n3.entry.summary }, n3.removed = void 0 === e3.after, n3.firstAnchor = n3.firstAnchor ?? e3.placement, n3.lastAnchor = e3.placement ?? n3.lastAnchor;
    }
    let i2 = t2.filter((e3) => !(e3.added && e3.removed)).map((e3) => {
      let t3 = e3.entry;
      e3.added && delete t3.before, e3.removed && delete t3.after;
      let r3 = e3.added ? e3.lastAnchor : e3.firstAnchor;
      return delete t3.placement, (e3.added || e3.removed) && void 0 !== r3 && (t3.placement = r3), t3;
    }), n2 = i2.filter((e3) => "edit" === (0, y.L)(e3)), a2 = n2.filter((e3) => void 0 !== e3.number), l2 = new Set(a2.map((e3) => e3.number)).size < a2.length, s2 = e2.some((e3) => true === e3.cardOrderChanged);
    if (s2 || l2 || t2.some((e3) => e3.added || e3.removed)) for (let e3 of n2) delete e3.number;
    if (e2.filter((e3) => e3.gml?.length).length > 1) for (let e3 of i2) "edit" !== (0, y.L)(e3) && delete e3.number;
    let o2 = e2.filter((e3) => void 0 !== e3.theme), d2 = e2.flatMap((e3) => "string" == typeof e3.operationId ? [e3.operationId] : []), c2 = e2.findLast((e3) => true === e3.cardOrderChanged || Array.isArray(e3.gml) && e3.gml.some((e4) => !e4.before || !e4.after))?.operationId;
    return { operationId: d2[0], operationIds: d2, ...c2 ? { positionRevision: c2 } : {}, pageId: e2.find((e3) => void 0 !== e3.pageId)?.pageId, gml: i2, ...e2.some((e3) => true === e3.requiresAgentRestore) ? { requiresAgentRestore: true } : {}, ...e2.some((e3) => e3.collaboratorRestore) ? { collaboratorRestore: true } : {}, ...e2.some((e3) => true === e3.localOnly) ? { localOnly: true } : {}, ...s2 ? { cardOrderChanged: true, ...e2.filter((e3) => true === e3.cardOrderChanged).every((e3) => Array.isArray(e3.movedCardIds)) ? { movedCardIds: [...new Set(e2.flatMap((e3) => e3.movedCardIds ?? []))] } : {}, page: { before: e2.find((e3) => e3.page?.before)?.page?.before, after: e2.findLast((e3) => e3.page?.after)?.page?.after } } : {}, theme: 0 === o2.length ? void 0 : { before: o2[0].theme?.before, after: o2[o2.length - 1].theme?.after } };
  };
  var k = e.i(304047), S = e.i(921679), O = e.i(949125), C = e.i(763498), I = e.i(430378), A = e.i(78387), z = e.i(256266), E = e.i(820555);
  function W(e2) {
    let { startedAt: t2, ...r2 } = e2;
    I.f?.track(A.o.AGENT_EDIT_VERSION_PICKED, { ...r2, surface: (0, z.r)() || (0, E.Q)() ? "mobile" : "desktop", durationMs: Date.now() - t2 });
  }
  let N = () => ({ cardVersions: {}, themeVersion: "modified" }), _ = (e2) => "original" === e2 || "modified" === e2, F = "gamma.editVersionSelections.v2", R = () => {
    try {
      let e2 = window.sessionStorage.getItem(F);
      if (!e2 || e2.length > 131072) return [];
      let t2 = JSON.parse(e2);
      return Array.isArray(t2) ? t2.slice(-20) : [];
    } catch {
      return [];
    }
  }, P = (e2, t2, r2, i2) => {
    if (e2 && t2) try {
      let [n2, a2, l2, s2, o2, d2, c2] = JSON.parse(e2), [f2, u2, h2, m2, p2, g2, x2] = JSON.parse(t2);
      if (n2 !== f2 || !Array.isArray(a2) || !Array.isArray(u2) || u2.length <= a2.length || !a2.every((e3, t3) => e3 === u2[t3])) return;
      let b2 = new Set((h2 ?? []).filter((e3) => (l2 ?? []).some((t3) => JSON.stringify(t3) === JSON.stringify(e3))).map((e3) => e3[0])), v2 = JSON.stringify(o2) !== JSON.stringify(p2), j2 = c2 && x2 ? c2 !== x2 : v2, y2 = /* @__PURE__ */ new Set([...d2 ?? [], ...g2 ?? []]), w2 = v2 && i2 && !Array.isArray(g2), k2 = !j2 && Array.isArray(g2) ? r2.position : void 0, S2 = Object.fromEntries(Object.entries(r2.cardVersions).filter(([e3, t3]) => (b2.has(e3) || !!k2 && null === t3) && !w2 && !(j2 && y2.has(e3))));
      for (let e3 of k2?.picks ?? []) b2.has(e3.cardId) || (S2[e3.cardId] = null);
      return { cardVersions: S2, themeVersion: JSON.stringify(s2) === JSON.stringify(m2) ? r2.themeVersion : "modified", ...r2.requested ? { requested: true, requestedTheme: r2.requestedTheme, requestedCardIds: r2.requestedCardIds } : {}, ...k2 ? { position: k2 } : {} };
    } catch {
      return;
    }
  }, T = (e2) => {
    if (!e2 || "object" != typeof e2) return N();
    let { cardVersions: t2, themeVersion: r2, position: i2, requested: n2, requestedTheme: a2, requestedCardIds: l2 } = e2;
    if (!_(r2) || !t2 || "object" != typeof t2 || Array.isArray(t2) || !Object.values(t2).every((e3) => null === e3 || _(e3))) return N();
    let s2 = i2 && Array.isArray(i2.order) && i2.order.every((e3) => "string" == typeof e3) && new Set(i2.order).size === i2.order.length && Array.isArray(i2.picks) && i2.picks.every((e3) => e3 && "string" == typeof e3.cardId && _(e3.version));
    return i2 && !s2 ? N() : { cardVersions: t2, themeVersion: r2, ...s2 ? { position: i2 } : {}, ...true === n2 ? { requested: true } : {}, ..."boolean" == typeof a2 ? { requestedTheme: a2 } : {}, ...Array.isArray(l2) && l2.every((e3) => "string" == typeof e3 && e3.length > 0) ? { requestedCardIds: [...new Set(l2)] } : {} };
  }, L = (e2, t2) => {
    let r2 = R(), i2 = e2 ? JSON.stringify(JSON.parse(e2).slice(0, 6)) : null, n2 = r2.find((t3) => t3?.key === e2) ?? r2.find((e3) => e3?.key === i2);
    if (!n2) for (let i3 of [...r2].reverse()) {
      let r3 = P(i3?.key, e2, T(i3?.value), t2);
      if (r3) return r3;
    }
    return T(n2?.value);
  }, q = (e2) => {
    let t2 = e2.pageId && e2.operationId ? JSON.stringify([e2.pageId, e2.operationIds?.length ? e2.operationIds : [e2.operationId], e2.gml?.map(({ cardId: e3, before: t3, after: r3 }) => [e3, t3, r3]), e2.theme, e2.page, e2.movedCardIds, e2.positionRevision ?? (e2.cardOrderChanged ? e2.operationIds?.at(-1) ?? e2.operationId : null)]) : null, r2 = true === e2.cardOrderChanged, [i2, n2] = (0, g.useState)(() => ({ key: t2, value: L(t2, r2) })), a2 = (0, g.useRef)(i2);
    if (i2.key !== t2) {
      let e3 = { key: t2, value: P(i2.key, t2, i2.value, r2) ?? L(t2, r2) };
      a2.current = e3, n2(e3);
    }
    let l2 = (0, g.useCallback)((e3) => {
      let i3 = e3(a2.current.key === t2 ? a2.current.value : L(t2, r2));
      try {
        t2 && ((e4, t3) => {
          let r3 = JSON.stringify([{ key: e4, value: t3 }]);
          if (r3.length > 131072) return;
          for (let e5 = window.sessionStorage.length - 1; e5 >= 0; e5--) {
            let t4 = window.sessionStorage.key(e5);
            t4?.startsWith("gamma.editVersionSelection.v1:") && window.sessionStorage.removeItem(t4);
          }
          let i4 = [...R().filter((t4) => t4?.key !== e4), { key: e4, value: t3 }].slice(-20), n3 = JSON.stringify(i4);
          for (; n3.length > 131072 && i4.length > 1; ) i4.shift(), n3 = JSON.stringify(i4);
          try {
            window.sessionStorage.setItem(F, n3);
          } catch {
            window.sessionStorage.removeItem(F), window.sessionStorage.setItem(F, r3);
          }
        })(t2, i3);
      } catch {
      }
      a2.current.key === t2 && (a2.current = { key: t2, value: i3 }, n2(a2.current));
    }, [t2, r2]);
    return [a2.current.value, l2];
  };
  var $ = e.i(594387), D = e.i(348562);
  let M = ({ details: e2, onSendMessage: r2, fileUrl: n2, superseded: a2 }) => {
    let l2 = (0, $.L)(), o2 = (0, D.w)(), [d2, f2] = q(e2), [u2, h2] = (0, g.useState)(false), [p2, x2] = (0, g.useState)(null), [b2, y2] = (0, g.useState)(false), [w2, k2] = (0, g.useState)(null), I2 = (0, g.useRef)(false), A2 = Array.isArray(e2.gml) ? e2.gml : [], z2 = (Array.isArray(e2.operationIds) ? e2.operationIds : [e2.operationId]).filter((e3) => "string" == typeof e3 && e3.length > 0), E2 = !a2 && !!r2 && z2.length > 0, N2 = async (t2) => {
      if (!E2 || I2.current || !r2) return;
      let i2 = l2?.store.getState().selectedId ?? null, n3 = false;
      I2.current = true, h2(true), x2(null);
      try {
        let e3 = await r2(`Restore my gamma to the original version. Use edit_restore for operations ${z2.slice().reverse().join(", then ")}, in that order. Stop if any restore is refused and preserve later changes.`);
        if (false === e3) throw Error("Restore request was not accepted");
        n3 = true, f2((e4) => ({ ...e4, requested: true }));
      } catch {
        x2("send");
      } finally {
        W({ harnessSessionId: i2, outcome: n3 ? "agent" : "cancelled", blocker: n3 ? e2.collaboratorRestore ? void 0 : "instruction-change" : "restore-request-failed", scope: "operation", cardCount: A2.length, drifted: false, startedAt: t2 }), I2.current = false, h2(false);
      }
    }, _2 = () => {
      let t2 = e2.pageId ? o2?.get(e2.pageId)?.editor : void 0;
      return t2 && !t2.isDestroyed ? C.f.getState(t2.state)?.map.toJSON() : void 0;
    }, F2 = () => {
      if (!E2 || I2.current) return;
      x2(null);
      let t2 = Date.now();
      if (e2.collaboratorRestore) {
        let e3 = _2();
        if (!e3 || Object.keys(e3).length > 0) return void k2({ startedAt: t2, annotations: (0, S.default)(e3) });
      }
      N2(t2);
    }, R2 = (e3, t2) => {
      k2(null), W({ harnessSessionId: l2?.store.getState().selectedId ?? null, outcome: "cancelled", blocker: t2, scope: "operation", cardCount: A2.length, drifted: false, startedAt: e3 });
    };
    return (0, t.jsxs)(c.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(s.f, { children: e2.collaboratorRestore ? (0, t.jsx)(m.O, { id: "N8aifn" }) : (0, t.jsx)(m.O, { id: "DL2G0-" }) }), !a2 && (0, t.jsx)(s.f, { fontSize: "sm", children: e2.collaboratorRestore ? (0, t.jsx)(m.O, { id: "jLVlMD" }) : (0, t.jsx)(m.O, { id: "_QGKcv" }) }), d2.requested ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(s.f, { role: "status", children: (0, t.jsx)(m.O, { id: "wwfYgR" }) }), !a2 && (0, t.jsx)(i.f, { variant: "plain", isLoading: u2, isDisabled: !E2, onClick: F2, children: (0, t.jsx)(m.O, { id: "_2a4Ks" }) })] }) : a2 ? null : (0, t.jsx)(i.f, { variant: "plain", isLoading: u2, isDisabled: !E2, onClick: F2, children: (0, t.jsx)(m.O, { id: "HxF6Fk" }) }), !a2 && !E2 && (0, t.jsx)(s.f, { fontSize: "sm", children: (0, t.jsx)(m.O, { id: "akwY-w" }) }), !a2 && "send" === p2 && (0, t.jsx)(s.f, { role: "alert", children: (0, t.jsx)(m.O, { id: "XspTMG" }) }), !a2 && "annotations" === p2 && (0, t.jsx)(s.f, { role: "alert", children: (0, t.jsx)(m.O, { id: "FLMR_K" }) }), (0, t.jsx)(v.f, { dialog: w2 && E2 ? { driftedCardNumbers: [], driftedCardCount: 0, driftedRemovalCount: 0, themeDrifted: false, replacesAnnotatedContent: true, confirm: () => {
      if (!(0, O.default)(w2.annotations, _2())) {
        R2(w2.startedAt, "annotations-changed"), x2("annotations");
        return;
      }
      k2(null), N2(w2.startedAt);
    }, cancel: () => R2(w2.startedAt) } : null }), A2.length > 0 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(i.f, { variant: "plain", onClick: () => y2(true), children: (0, t.jsx)(m.O, { id: "11tbvo" }) }), (0, t.jsx)(j.f, { readOnly: true, isOpen: b2, onClose: () => y2(false), cards: A2, cardVersions: {}, selectionUnknown: true, theme: e2.theme, fileUrl: n2 })] })] });
  };
  var X = e.i(389528), V = e.i(620020);
  e.i(723844);
  var J = e.i(758781);
  e.i(709366);
  var H = e.i(592411), Y = e.i(418755), U = e.i(551880);
  e.i(795399);
  var B = e.i(811118);
  e.i(197071);
  var G = e.i(144320), K = e.i(308822), Q = e.i(164149), Z = e.i(646165), ee = e.i(966792), et = e.i(75524), er = e.i(353865);
  let ei = (e2) => e2.replace(/ id="[^"]*"/g, "").replace(/\s+/g, " ").trim(), en = (e2) => {
    let t2 = null;
    return e2.descendants((e3, r2) => null === t2 && (!(0, er.U)(e3) || (t2 = r2, false))), t2;
  }, ea = (e2, t2) => !(0, er.U)(e2.resolve(t2).parent), el = (e2) => {
    let t2 = (0, B.f)(e2);
    return 1 === t2.length ? t2[0] : null;
  }, es = (e2, t2) => {
    let r2 = el(t2);
    if (!r2) throw Error("anchor snapshot is not a single card section");
    let i2 = K.$.fromJSON(e2.schema, r2);
    return ei((0, Q._)(e2, i2, { disableBookmarks: true }));
  }, eo = (e2, t2) => ei((0, Q._)(e2, t2, { disableBookmarks: true })), ed = (e2) => ({ config: e2?.config ?? {}, accentColor: e2?.accentColor, headingFont: e2?.headingFont, headingFontWeight: e2?.headingFontWeight, bodyFont: e2?.bodyFont, bodyFontWeight: e2?.bodyFontWeight }), ec = (e2, t2) => (0, O.default)(ed(e2), ed(t2)), ef = /* @__PURE__ */ new WeakMap(), eu = (e2, t2) => `${e2}
${t2}`, eh = (e2, t2, r2, i2) => {
    if (r2.childCount === i2.childCount) {
      let n3 = [];
      r2.forEach((e3, r3) => n3.push(t2 + r3));
      for (let t3 = r2.childCount - 1; t3 >= 0; t3--) {
        let a3 = r2.child(t3), l3 = i2.child(t3);
        a3.eq(l3) || (!a3.isText && a3.sameMarkup(l3) ? eh(e2, n3[t3] + 1, a3, l3) : e2.replaceWith(n3[t3], n3[t3] + a3.nodeSize, l3));
      }
      return;
    }
    let n2 = r2.content.findDiffStart(i2.content);
    if (null == n2) return;
    let a2 = r2.content.findDiffEnd(i2.content), l2 = a2?.a ?? r2.content.size, s2 = a2?.b ?? i2.content.size, o2 = n2 - Math.min(l2, s2);
    o2 > 0 && (l2 += o2, s2 += o2), e2.replace(t2 + n2, t2 + l2, i2.slice(n2, s2));
  }, em = (e2, t2, r2, i2) => {
    for (let [n3, a2] of (eh(e2, t2 + 1, r2, i2), Object.entries(i2.attrs))) (0, O.default)(e2.doc.nodeAt(t2)?.attrs[n3], a2) || e2.setNodeAttribute(t2, n3, a2);
    let n2 = e2.doc.nodeAt(t2);
    n2?.eq(i2) || e2.replaceWith(t2, t2 + (n2?.nodeSize ?? 0), i2);
  }, ep = (e2, t2, r2) => (0, Z.f)({ ...e2, attrs: { ...e2.attrs, id: t2.attrs.id, fontScale: t2.attrs.fontScale, layoutFitScale: t2.attrs.layoutFitScale, ...r2 } }, t2.attrs), eg = (e2) => {
    let t2 = e2.state.doc.firstChild;
    if (1 !== e2.state.doc.childCount || t2?.type.name !== "document") return null;
    let r2 = [];
    for (let e3 of t2.children) {
      if ("card" !== e3.type.name || "string" != typeof e3.attrs.id || !e3.attrs.id) return null;
      r2.push(e3.attrs.id);
    }
    return new Set(r2).size === r2.length ? r2 : null;
  }, ex = (e2) => {
    let t2 = (0, B.f)(e2.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")).map((e3) => {
      if ("card" !== e3.type || "string" != typeof e3.attrs?.id || !e3.attrs.id) throw Error("page snapshot has an unidentified card");
      return e3.attrs.id;
    });
    if (0 === t2.length || new Set(t2).size !== t2.length) throw Error("page snapshot has an invalid card order");
    return t2;
  }, eb = (e2) => "after" === e2.kind ? `after:${e2.cardId}` : "deckStart";
  async function ev(e2) {
    let t2, r2, { details: i2, version: n2, entry: a2, fileUrl: l2, cardPicks: s2 } = e2, { editor: o2, fileTheme: d2 } = a2, c2 = new Map((s2 ?? []).map((e3) => [e3.cardId, e3.version])), f2 = (e3) => ({ kind: "fallback", reason: e3 });
    if (!!n2 == !!s2) return f2("apply-failed");
    if ("string" != typeof i2.pageId || !i2.operationId) return f2("no-page-id");
    if (o2.isDestroyed) return f2("no-editor");
    if (!o2.isEditable && (i2.cardOrderChanged || !(0, ee.i)(o2.state))) return i2.cardOrderChanged && e2.knownCardOrder && !(0, O.default)(eg(o2), e2.knownCardOrder) ? f2("card-order-unavailable") : f2("not-editable");
    let u2 = o2.state, h2 = u2.doc, m2 = d2?.readLiveTheme(), p2 = (0, S.default)(C.f.getState(o2.state)?.map.toJSON()), g2 = () => (0, O.default)(C.f.getState(o2.state)?.map.toJSON(), p2), x2 = null, b2 = false, v2 = !n2 && (0, y.O)(i2, [...c2.keys()]);
    if (true === i2.cardOrderChanged && !v2) {
      let r3 = (0, X.F)(i2.page?.before), a3 = (0, X.F)(i2.page?.after), s3 = eg(o2);
      if (!s3) return f2("card-order-unavailable");
      if (b2 = !!e2.knownCardOrder && !(0, O.default)(s3, e2.knownCardOrder), !r3 || !a3) return f2(b2 ? "card-order-unavailable" : "snapshot-unavailable");
      try {
        let [u3, p3] = await Promise.all([(0, X.q)(l2, r3), (0, X.q)(l2, a3)]), v3 = ex(u3), j3 = ex(p3), y2 = (e3) => e3.length === s3.length && e3.every((e4) => s3.includes(e4)), w3 = new Set(s3);
        if (n2) for (let e3 of i2.gml ?? []) {
          let t3 = (0, X.F)(e3.before), r4 = (0, X.F)(e3.after);
          "string" == typeof e3.cardId && !!t3 != !!r4 && (("original" === n2 ? t3 : r4) ? w3.add(e3.cardId) : w3.delete(e3.cardId));
        }
        let k3 = "original" === n2 ? v3 : j3, S2 = !!n2 && w3.size === k3.length && k3.every((e3) => w3.has(e3));
        if (!y2(v3) || !y2(j3)) {
          let e3 = async () => {
            try {
              if (b2 || "original" !== n2 || !(0, O.default)(s3, j3)) return f2("card-order-unavailable");
              for (let e5 of (0, B.f)(p3.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, ""))) {
                let t3 = (0, et.w)(o2, e5.attrs?.id), r4 = K.$.fromJSON(o2.schema, e5);
                if (!t3 || eo(o2, t3.node) !== eo(o2, r4)) return f2("card-order-unavailable");
              }
              let e4 = (0, X.F)(i2.theme?.after);
              if (e4) {
                let t3 = JSON.parse(await (0, X.q)(l2, e4));
                if (!m2 || !ec(m2, t3)) return f2("theme-unavailable");
              }
              return { kind: "agent-restore", canSend: () => !o2.isDestroyed && o2.isEditable && o2.state.doc === h2 && g2() && ec(d2?.readLiveTheme(), m2) };
            } catch {
              return f2("snapshot-unavailable");
            }
          };
          if (!S2) return e3();
          "original" === n2 && (t2 = e3);
        }
        if (b2 = e2.knownCardOrder ? !(0, O.default)(s3, e2.knownCardOrder) : !(0, O.default)(s3, v3) && !(0, O.default)(s3, j3), n2) x2 = "original" === n2 ? v3 : j3;
        else {
          if (!Array.isArray(i2.movedCardIds)) return f2("card-order-unavailable");
          let t3 = i2.movedCardIds, r4 = new Map((e2.knownCardPicks ?? []).map((e3) => [e3.cardId, e3.version]));
          for (let [e3, t4] of c2) r4.set(e3, t4);
          let n3 = [...r4].filter(([e3]) => t3.includes(e3)).map(([e3, t4]) => ({ id: e3, index: ("original" === t4 ? v3 : j3).indexOf(e3) })).sort((e3, t4) => e3.index - t4.index);
          if (n3.some((e3) => e3.index < 0) || new Set(n3.map((e3) => e3.index)).size !== n3.length) return f2("conflicting-positions");
          let a4 = new Set(n3.map((e3) => e3.id));
          for (let e3 of (x2 = s3.filter((e4) => !a4.has(e4)), n3)) x2.splice(e3.index, 0, e3.id);
        }
      } catch {
        return f2(b2 ? "card-order-unavailable" : "snapshot-unavailable");
      }
    }
    let j2 = (i2.gml ?? []).filter((e3) => !s2 || "string" == typeof e3.cardId && c2.has(e3.cardId));
    if (0 === j2.length) return f2("card-missing");
    let w2 = [];
    for (let e3 of j2) {
      let t3 = (0, X.F)(e3.before), r3 = (0, X.F)(e3.after);
      if ("string" != typeof e3.cardId) return f2("card-missing");
      let i3 = c2.get(e3.cardId) ?? n2;
      if (!i3) return f2("card-missing");
      if (t3 && r3) {
        w2.push({ op: "replace", cardId: e3.cardId, number: e3.number, chosen: "original" === i3 ? t3 : r3, anchor: "original" === i3 ? r3 : t3 });
        continue;
      }
      let a3 = t3 ?? r3;
      if (!a3) return f2("one-sided-entry");
      let l3 = null !== r3;
      w2.push({ op: "presence", cardId: e3.cardId, number: e3.number, snapshot: a3, placement: (0, y.s)(e3.placement), shouldExist: "modified" === i3 ? l3 : !l3 });
    }
    let k2 = s2 ? null : (0, X.F)(i2.theme?.before), I2 = s2 ? null : (0, X.F)(i2.theme?.after);
    if (!!k2 != !!I2) return f2("theme-unavailable");
    let A2 = null, z2 = false;
    if (k2 && I2) {
      let e3, t3;
      try {
        let [r3, i3] = await Promise.all([(0, X.q)(l2, k2), (0, X.q)(l2, I2)]);
        e3 = JSON.parse(r3), t3 = JSON.parse(i3);
      } catch {
        return f2("fetch-failed");
      }
      if (!ec(e3, t3)) {
        if (!d2?.synced) return f2("theme-unavailable");
        A2 = "original" === n2 ? e3 : t3;
        let r3 = "original" === n2 ? t3 : e3, i3 = d2.readLiveTheme();
        z2 = !i3 || !ec(i3, r3) && !ec(i3, A2);
      }
    }
    let E2 = new Set(w2.flatMap((e3) => "replace" === e3.op ? [e3.chosen, e3.anchor] : [e3.snapshot]));
    try {
      let e3 = [...E2], t3 = await Promise.all(e3.map((e4) => (0, X.q)(l2, e4)));
      r2 = new Map(e3.map((e4, r3) => [e4, t3[r3]]));
    } catch {
      return f2("fetch-failed");
    }
    let W2 = (e3) => r2.get(e3) ?? "", N2 = /* @__PURE__ */ new Map();
    for (let e3 of i2.gml ?? []) {
      let t3 = (0, y.s)(e3.placement);
      if (!t3 || "string" != typeof e3.cardId) continue;
      let r3 = eb(t3);
      N2.set(r3, [...N2.get(r3) ?? [], { cardId: e3.cardId, number: e3.number }]);
    }
    let _2 = [], F2 = [], R2 = [];
    for (let e3 of w2) {
      let r3, i3, n3, a3 = (0, et.w)(o2, e3.cardId);
      if ("presence" === e3.op) {
        let r4;
        if (!!a3 === e3.shouldExist) continue;
        let i4 = W2(e3.snapshot);
        if (!a3) {
          let r5;
          if (!e3.placement) return t2?.() ?? f2("one-sided-entry");
          try {
            r5 = el(i4);
          } catch {
            return f2("parse-failed");
          }
          if (!r5) return f2("parse-failed");
          let n4 = eb(e3.placement);
          F2.push({ cardId: e3.cardId, number: e3.number, content: r5, placement: e3.placement, priorSiblingIds: (N2.get(n4) ?? []).filter((t3) => t3.cardId !== e3.cardId && (t3.number ?? 1 / 0) < (e3.number ?? 1 / 0)).sort((e4, t3) => (t3.number ?? 0) - (e4.number ?? 0)).map((e4) => e4.cardId) });
          continue;
        }
        try {
          r4 = eo(o2, a3.node) !== es(o2, i4);
        } catch {
          return f2("parse-failed");
        }
        R2.push({ cardId: e3.cardId, number: e3.number, drifted: r4 });
        continue;
      }
      if (!a3) return f2("card-missing");
      try {
        r3 = el(W2(e3.chosen));
        let t3 = eo(o2, a3.node), l3 = es(o2, W2(e3.anchor)), s3 = es(o2, W2(e3.chosen));
        i3 = t3 === l3 ? e3.anchor : t3 === s3 ? e3.chosen : void 0, n3 = null !== x2 && s3 === l3;
      } catch {
        return f2("parse-failed");
      }
      if (!r3) return f2("parse-failed");
      _2.push({ cardId: e3.cardId, number: e3.number, content: n3 ? null : r3, drifted: !n3 && !i3, chosenPath: e3.chosen, livePath: i3 });
    }
    for (let e3 of F2) {
      let r3 = N2.get(eb(e3.placement)) ?? [], i3 = r3.map((e4) => e4.number);
      if (r3.length > 1 && (i3.some((e4) => void 0 === e4) || new Set(i3).size !== i3.length)) return t2?.() ?? f2("ambiguous-order");
    }
    let P2 = new Set(F2.map((e3) => e3.cardId));
    for (let e3 of F2) if ("after" === e3.placement.kind && !P2.has(e3.placement.cardId) && !(0, et.w)(o2, e3.placement.cardId)) return t2?.() ?? f2("anchor-missing");
    F2.sort((e3, t3) => (e3.number ?? 1 / 0) - (t3.number ?? 1 / 0));
    let T2 = new Map(F2.map((e3) => [e3.cardId, e3])), L2 = [], q2 = /* @__PURE__ */ new Set(), $2 = /* @__PURE__ */ new Set(), D2 = (e3) => {
      if (q2.has(e3.cardId)) return true;
      if ($2.has(e3.cardId)) return false;
      $2.add(e3.cardId);
      let t3 = "after" === e3.placement.kind ? T2.get(e3.placement.cardId) : void 0;
      return (!t3 || !!D2(t3)) && ($2.delete(e3.cardId), q2.add(e3.cardId), L2.push(e3), true);
    };
    for (let e3 of F2) if (!D2(e3)) return t2?.() ?? f2("ambiguous-order");
    F2.length = 0, F2.push(...L2);
    let M2 = () => {
      if (o2.isDestroyed || !o2.isEditable && (i2.cardOrderChanged || !(0, ee.i)(o2.state)) || o2.state.doc !== h2 || !g2() || A2 && !ec(d2?.readLiveTheme(), m2)) return false;
      if (A2 && d2) try {
        if (!d2.updateTheme(A2)) return false;
      } catch {
        return false;
      }
      try {
        return o2.chain().setMeta("cardNotesHandled", true).command(({ tr: e3, state: t3, dispatch: r3, commands: i3 }) => {
          let n3 = () => (e3.setMeta("preventDispatch", true), false), a3 = [], l3 = ef.get(o2);
          for (let t4 of (l3 || (l3 = /* @__PURE__ */ new Map(), ef.set(o2, l3)), _2)) {
            if (!t4.content) continue;
            let r4 = (0, et.P)(e3.doc, t4.cardId);
            if (!r4) return n3();
            let i4 = { fontScale: r4.node.attrs.fontScale, layoutFitScale: r4.node.attrs.layoutFitScale };
            t4.livePath && l3.set(eu(t4.cardId, t4.livePath), i4);
            let s4 = ep(t4.content, r4.node, l3.get(eu(t4.cardId, t4.chosenPath))), d4 = K.$.fromJSON(o2.schema, s4);
            r4.node.eq(d4) || (a3.push(t4.cardId), em(e3, r4.pos, r4.node, d4));
          }
          for (let t4 of F2) {
            let r4;
            if ((0, et.P)(e3.doc, t4.cardId)) continue;
            let a4 = t4.priorSiblingIds.find((t5) => (0, et.P)(e3.doc, t5)) ?? ("after" === t4.placement.kind ? t4.placement.cardId : void 0);
            if (void 0 !== a4) {
              let t5 = (0, et.P)(e3.doc, a4);
              if (!t5 || !ea(e3.doc, t5.pos)) return n3();
              r4 = t5.pos + t5.node.nodeSize;
            } else {
              let t5 = en(e3.doc);
              if (null === t5) return n3();
              r4 = t5;
            }
            if (!i3.insertContentAt(r4, { ...t4.content, attrs: { ...t4.content.attrs, id: t4.cardId } })) return n3();
          }
          for (let t4 of R2) {
            let r4 = (0, et.P)(e3.doc, t4.cardId);
            r4 && e3.delete(r4.pos, r4.pos + r4.node.nodeSize);
          }
          let s3 = eg(o2), d3 = e3.mapping.slice(), c3 = !!x2 && !(0, O.default)(x2, s3);
          if (x2 && c3) {
            let i4 = e3.doc.firstChild;
            if (!i4 || i4.childCount !== x2.length) return n3();
            let l4 = x2.map((e4) => i4.children.findIndex((t4) => t4.attrs.id === e4));
            if (l4.some((e4) => e4 < 0) || !(0, G.x)(1, l4)(t3, r3)) return n3();
            0 === a3.length && e3.setMeta("rearrangeCards", true);
          }
          if (s3 && (c3 || a3.length > 0 || F2.length > 0 || R2.length > 0)) {
            let t4 = (x2 ?? s3).flatMap((t5, r5) => {
              if (s3[r5] === t5 && !F2.length && !R2.length) return [];
              let i4 = (0, et.P)(e3.before, t5), n4 = (0, et.P)(e3.doc, t5);
              return i4 && n4 ? [{ id: t5, oldPos: i4.pos, newPos: n4.pos }] : [];
            }), r4 = { type: "rearrange-cards", rearrangedCardPositions: t4, insertPos: t4[0]?.newPos ?? 1, contentMapping: d3 };
            e3.setMeta("annotationEvent", r4);
          }
          return true;
        }).run();
      } catch {
        return false;
      }
    }, V2 = [..._2, ...R2].filter((e3) => e3.drifted), J2 = C.f.getState(o2.state), H2 = !!J2 && (R2.some((e3) => {
      let t3 = (0, et.P)(h2, e3.cardId);
      return !!t3 && J2.getAnnotationsBetween(o2.state, t3.pos, t3.pos + t3.node.nodeSize).length > 0;
    }) || _2.some((e3) => {
      if (!e3.content) return false;
      let t3 = (0, et.P)(h2, e3.cardId);
      if (!t3) return false;
      let r3 = K.$.fromJSON(o2.schema, ep(e3.content, t3.node, e3.livePath === e3.chosenPath ? void 0 : ef.get(o2)?.get(eu(e3.cardId, e3.chosenPath)))), i3 = u2.tr;
      return em(i3, t3.pos, t3.node, r3), J2.getAnnotationsBetween(o2.state, t3.pos, t3.pos + t3.node.nodeSize).some(({ pos: e4 }) => i3.mapping.mapResult(e4).deleted);
    }));
    return V2.length > 0 || z2 || b2 || H2 ? { kind: "drift", driftedCardNumbers: V2.map((e3) => e3.number).filter((e3) => void 0 !== e3), driftedCardCount: V2.length, driftedRemovalCount: R2.filter((e3) => e3.drifted).length, themeDrifted: z2, orderDrifted: b2, replacesAnnotatedContent: H2, apply: M2 } : { kind: "ready", apply: M2 };
  }
  var ej = e.i(214445);
  let ey = () => new Promise((e2) => {
    requestAnimationFrame(() => requestAnimationFrame(() => e2()));
  });
  var ew = e.i(841250), ek = e.i(229478);
  let eS = ({ numbers: e2 }) => {
    let r2 = new Intl.ListFormat((0, ew.f)(), { style: "long", type: "conjunction" }).format(e2.map(String));
    return (0, t.jsx)(m.O, { id: "OUj1t7", values: { 0: e2.length, list: r2 } });
  }, eO = ek.d.md, eC = (e2) => `translateY(-${10 * e2}px) scale(${1 - 0.04 * e2})`, eI = (0, f.q)({ "0%": { opacity: 1, transform: "rotate(0deg) translate(0, 0)" }, "100%": { opacity: 0, transform: "rotate(-4deg) translate(-15%, -3%)" } }), eA = (0, f.q)({ "0%": { opacity: 0, transform: "rotate(-4deg) translate(-15%, -3%)" }, "100%": { opacity: 1, transform: "rotate(0deg) translate(0, 0)" } }), ez = (0, f.q)({ "0%": { opacity: 0, transform: eC(1) }, "100%": { opacity: 1, transform: "translateY(0) scale(1)" } }), eE = (0, f.q)({ "0%": { opacity: 1, transform: "translateY(0) scale(1)" }, "100%": { opacity: 0, transform: eC(1) } }), eW = (e2) => e2 ? { leaving: { animation: eI, origin: "bottom right", ease: "ease-in" }, arriving: { animation: ez, origin: "top center", ease: "ease-out" }, leavingOnTop: true } : { leaving: { animation: eE, origin: "top center", ease: "ease-in" }, arriving: { animation: eA, origin: "bottom right", ease: "ease-out" }, leavingOnTop: false }, eN = ({ state: e2, absentAs: i2, ...n2 }) => {
    let { cardBorder: a2 } = (0, ek.Q)();
    return (0, t.jsx)(r.f, { position: "relative", sx: { aspectRatio: "16 / 9" }, ...n2, children: (0, t.jsx)(r.f, { position: "absolute", inset: 0, borderWidth: "1px", borderColor: a2, borderRadius: "md", overflow: "hidden", bg: "white", children: (0, t.jsx)(k.f, { state: e2, absentAs: i2 }) }) });
  }, e_ = ({ kind: e2 }) => "add" === e2 ? (0, t.jsx)(m.O, { id: "RH11p9" }) : "remove" === e2 ? (0, t.jsx)(m.O, { id: "ftOKuH" }) : (0, t.jsx)(m.O, { id: "tJuE58" }), eF = (e2, t2) => {
    let r2 = (0, y.s)(e2.placement);
    return r2?.kind === "after" ? `immediately after card ${r2.cardId}` : r2?.kind === "deckStart" ? "as the first slide of the deck" : "remove" === t2 ? "where it sat before the edit removed it" : "where that edit put it";
  }, eR = (e2, t2) => {
    let r2 = void 0 !== e2.number ? `slide ${e2.number}` : `card ${e2.cardId}`, i2 = (0, y.L)(e2);
    return "add" === i2 ? "original" === t2 ? `${r2} \u2192 remove it again, as it was before the edit added it` : `${r2} \u2192 re-add the slide that edit added, ${eF(e2, i2)} (snapshot ${e2.after})` : "remove" === i2 ? "original" === t2 ? `${r2} \u2192 put it back ${eF(e2, i2)}, as it was before the edit removed it (snapshot ${e2.before})` : `${r2} \u2192 remove it from the deck again` : "original" === t2 ? `${r2} \u2192 the version from before the edit (snapshot ${e2.before})` : `${r2} \u2192 the edited version (snapshot ${e2.after})`;
  }, eP = ({ state: e2, title: r2, meta: i2 }) => {
    let { titleColor: n2, mutedColor: l2 } = (0, ek.Q)();
    return (0, t.jsxs)(a.f, { spacing: 2.5, h: eO.tile, p: eO.pad, align: "stretch", children: [(0, t.jsx)(eN, { state: e2, h: "full", flexShrink: 0 }), (0, t.jsxs)(c.f, { align: "start", justify: "center", spacing: 0, minW: 0, flex: 1, children: [(0, t.jsx)(s.f, { fontSize: eO.nameFontSize, fontWeight: "semibold", color: n2, noOfLines: 1, children: r2 }), (0, t.jsx)(s.f, { fontSize: eO.metaFontSize, color: l2, noOfLines: 1, children: i2 })] })] });
  }, eT = ({ label: e2, selected: a2, state: l2, absentAs: o2, onSelect: d2 }) => {
    let { cardBg: c2, cardBorder: f2, titleColor: u2 } = (0, ek.Q)();
    return (0, t.jsxs)(i.f, { variant: "unstyled", onClick: d2, display: "block", flex: 1, h: "auto", minW: 0, p: 0, fontWeight: "normal", lineHeight: "inherit", whiteSpace: "normal", textAlign: "start", bg: c2, border: "1px solid", borderColor: a2 ? "blue.500" : f2, borderRadius: "md", boxShadow: a2 ? "0 0 0 1px var(--chakra-colors-blue-500)" : "sm", overflow: "hidden", transition: "border-color 120ms ease", _hover: a2 ? void 0 : { borderColor: "gray.300" }, _focusVisible: { boxShadow: "outline" }, children: [(0, t.jsxs)(n.f, { px: eO.pad, py: 1.5, align: "center", justify: "space-between", bg: a2 ? "blue.50" : "gray.50", borderBottom: "1px solid", borderColor: a2 ? "blue.100" : f2, children: [(0, t.jsx)(s.f, { fontSize: eO.nameFontSize, fontWeight: "semibold", color: a2 ? "blue.600" : u2, children: e2 }), a2 && (0, t.jsx)(s.f, { fontSize: eO.metaFontSize, color: "blue.600", children: (0, t.jsx)(m.O, { id: "B977NN" }) })] }), (0, t.jsx)(r.f, { p: 3, children: (0, t.jsx)(eN, { state: l2, absentAs: o2, w: "full" }) })] });
  }, eL = ({ step: e2, total: r2, slideNumber: i2, caption: n2 }) => {
    let { titleColor: a2, mutedColor: l2 } = (0, ek.Q)(), o2 = e2 + 1;
    return (0, t.jsxs)(c.f, { align: "start", justify: "center", spacing: 0, minW: 0, children: [(0, t.jsx)(s.f, { fontSize: eO.nameFontSize, fontWeight: "semibold", color: a2, children: void 0 !== i2 ? (0, t.jsx)(m.O, { id: "rsxCun", values: { position: o2, total: r2, slideNumber: i2 } }) : (0, t.jsx)(m.O, { id: "AtNnln", values: { position: o2, total: r2 } }) }), n2 && (0, t.jsx)(s.f, { fontSize: eO.metaFontSize, color: l2, noOfLines: 1, title: "string" == typeof n2 ? n2 : void 0, children: n2 })] });
  }, eq = ({ kind: e2, before: r2, after: i2, selected: n2, onPick: l2 }) => (0, t.jsxs)(a.f, { spacing: 2, align: "stretch", children: [(0, t.jsx)(eT, { label: (0, t.jsx)(m.O, { id: "eFALOp" }), selected: "original" === n2, state: r2, absentAs: "no-card", onSelect: () => l2("original") }), (0, t.jsx)(eT, { label: (0, t.jsx)(e_, { kind: e2 }), selected: "modified" === n2, state: i2, absentAs: "remove" === e2 ? "removed" : void 0, onSelect: () => l2("modified") })] }), e$ = () => {
  }, eD = ({ step: e2, total: r2, onStep: i2 }) => {
    let { mutedColor: n2 } = (0, ek.Q)();
    return (0, t.jsxs)(a.f, { spacing: 0, flexShrink: 0, children: [(0, t.jsx)(l.f, { "aria-label": p.X._({ id: "QEKLI9" }), icon: (0, t.jsx)(h.f, { icon: u.GZ }), size: "sm", variant: "ghost", color: n2, isDisabled: 0 === e2, onClick: () => i2(e2 - 1) }), (0, t.jsx)(l.f, { "aria-label": p.X._({ id: "SdudH-" }), icon: (0, t.jsx)(h.f, { icon: u.z1 }), size: "sm", variant: "ghost", color: n2, isDisabled: e2 === r2 - 1, onClick: () => i2(e2 + 1) })] });
  }, eM = ({ version: e2, state: i2, count: n2, modifiedCount: a2, meta: l2, changeSummary: o2 }) => {
    let { cardBg: d2, cardBorder: c2, titleColor: f2 } = (0, ek.Q)();
    return (0, t.jsxs)(r.f, { w: "100%", bg: d2, border: "1px solid", borderColor: c2, borderRadius: "md", boxShadow: "sm", overflow: "hidden", children: [(0, t.jsx)(r.f, { px: eO.pad, py: 1.5, bg: "gray.50", borderBottom: "1px solid", borderColor: c2, children: (0, t.jsx)(s.f, { fontSize: eO.nameFontSize, fontWeight: "semibold", color: f2, children: "modified" === e2 ? (0, t.jsx)(m.O, { id: "2yxZBN" }) : "original" === e2 ? (0, t.jsx)(m.O, { id: "Og9QA2" }) : (0, t.jsx)(m.O, { id: "rkd7Da" }) }) }), (0, t.jsx)(eP, { state: i2, title: "modified" === e2 ? o2 : "original" === e2 || void 0 === a2 ? (0, t.jsx)(m.O, { id: "_ycI7v", values: { count: n2 } }) : (0, t.jsx)(m.O, { id: "NrCvEW", values: { modifiedCount: a2, count: n2 } }), meta: l2 })] });
  }, eX = ({ details: e2, fileUrl: n2, onSendMessage: l2, getPanes: f2, superseded: w2 = false }) => {
    let k2 = (0, g.useMemo)(() => (0, y.A)(e2), [e2]), [{ cardVersions: S2, themeVersion: C2, position: I2, requested: A2 }, z2] = q(k2), [E2, N2] = (0, g.useState)(false), [_2, F2] = (0, g.useState)(false), [R2, P2] = (0, g.useState)(0), [T2, L2] = (0, g.useState)(null), [M2, B2] = (0, g.useState)(null), G2 = (({ details: e10, fileUrl: t2, onSendMessage: r2, getPanes: i2, position: n3, onPositionApplied: a2 }) => {
      let l3 = (0, V.f)(), s2 = (0, $.L)(), o2 = (0, g.useRef)(false), d2 = JSON.stringify([e10.pageId, e10.operationId, e10.operationIds, e10.page]), c2 = (0, g.useRef)(null), f3 = (0, D.w)(), u2 = (0, ej.k)(), [h2, m2] = (0, g.useState)(false), [x2, b2] = (0, g.useState)(null), v2 = (0, g.useCallback)(async (h3, g2) => {
        let x3;
        if (true === e10.requiresAgentRestore || o2.current) return "cancelled";
        let v3 = Date.now(), j2 = s2?.store.getState().selectedId ?? null, w3 = false, k3 = async () => {
          let s3 = () => (l3({ status: "error", title: p.X._({ id: "Id6glb" }), description: p.X._({ id: "t_1AEt" }), isClosable: true }), "cancelled"), v4 = async (e11) => {
            try {
              if (await e11(g2) === false) throw Error("Version pick message was not accepted");
              return true;
            } catch {
              return x3 = "send-failed", s3(), false;
            }
          }, j3 = "cardPicks" in h3 && h3.cardPicks.length > 0 && Array.isArray(e10.movedCardIds) && h3.cardPicks.every(({ cardId: t3 }) => !e10.movedCardIds.includes(t3) && e10.gml?.some((e11) => e11.cardId === t3 && e11.before && e11.after)), k4 = async (t3, i3 = false) => {
            if (x3 = t3, true === e10.localOnly) return s3();
            let a3 = c2.current?.operationId === d2 ? c2.current.order : n3?.order, o3 = "string" == typeof e10.pageId ? f3?.get(e10.pageId)?.editor : void 0, u3 = a3 && o3 && !(0, O.default)(eg(o3), a3), m3 = i3 && !u3 && "version" in h3 && "original" === h3.version && !!e10.operationId && !!e10.pageId;
            return true !== e10.cardOrderChanged || m3 || i3 && !u3 && j3 ? r2 ? await v4(r2) ? ("version" in h3 && (c2.current = null), "sent") : "cancelled" : (x3 = "no-send-path", s3()) : (l3({ status: "error", title: p.X._({ id: "wFvi-G" }), description: p.X._({ id: "RLaJPI" }), isClosable: true }), "cancelled");
          }, S4 = "string" == typeof e10.pageId ? e10.pageId : null;
          o2.current = true, m2(true);
          try {
            if (!S4) return await k4("no-page-id", true);
            if (!f3) return await k4("no-registry", true);
            if (!t2) return await k4("no-file-url", true);
            let o3 = f3.get(S4);
            if (!o3) {
              let e11 = ((e12, t3) => {
                for (let r3 of e12 ?? []) for (let e13 of r3.tabs) {
                  let r4 = (0, H.f)(e13.ref);
                  if (null !== r4 && (0, J.f)(r4) && (r4.pageId ?? r4.fileId) === t3) return e13;
                }
                return null;
              })(i2?.(), S4);
              if (!e11 || !u2) return await k4("no-open-tab", true);
              if (u2.openTab(e11), !(o3 = await f3.waitFor(S4, 15e3))) return await k4("editor-timeout", true);
            }
            let m3 = c2.current?.operationId === d2 ? c2.current?.picks ?? [] : n3?.picks ?? [], g3 = eg(o3.editor), j4 = () => {
              if (true !== e10.cardOrderChanged || "cardPicks" in h3 && (0, y.O)(e10, h3.cardPicks.map((e11) => e11.cardId))) return;
              let t3 = "version" in h3 ? (e10.movedCardIds ?? []).map((e11) => ({ cardId: e11, version: h3.version })) : [...new Map([...m3, ...h3.cardPicks].map((e11) => [e11.cardId, e11])).values()], r3 = eg(o3.editor);
              if (c2.current = { operationId: d2, order: r3, picks: t3 }, r3) {
                let i3 = "cardPicks" in h3 && g3 ? (e10.movedCardIds ?? []).filter((e11) => !t3.some((t4) => t4.cardId === e11) && r3.indexOf(e11) !== g3.indexOf(e11)) : [];
                a2?.({ order: r3, picks: t3 }, i3);
              }
            }, O2 = await ev({ details: e10, entry: o3, fileUrl: t2, ...h3, knownCardPicks: m3, knownCardOrder: c2.current?.operationId === d2 ? c2.current?.order ?? void 0 : n3?.order });
            if ("agent-restore" === O2.kind) {
              if (x3 = r2 ? "card-order-unavailable" : "no-send-path", !O2.canSend() || !r2) return s3();
              if (!await v4(r2)) return "cancelled";
              return c2.current = null, "sent";
            }
            if ("fallback" === O2.kind) {
              if (x3 = O2.reason, "not-editable" === O2.reason && e10.cardOrderChanged) {
                let e11 = (0, Y.R)().getState(), t3 = (0, U.DZ)(e11), r3 = (0, U.x_)(e11);
                if ((0, U.vN)(e11) && (t3 || r3)) return l3({ status: "info", title: p.X._({ id: "vsK8Qo" }), description: t3 ? r3 ? p.X._({ id: "0PJQOK" }) : p.X._({ id: "O58U_i" }) : p.X._({ id: "2dicKE" }), isClosable: true }), "cancelled";
              }
              if ("conflicting-positions" === O2.reason) return l3({ status: "error", title: p.X._({ id: "8KAuYh" }), description: p.X._({ id: "jZe6YY" }), isClosable: true }), "cancelled";
              return await k4(O2.reason, "no-editor" === O2.reason || "not-editable" === O2.reason || "snapshot-unavailable" === O2.reason || "fetch-failed" === O2.reason && "version" in h3 && "original" === h3.version);
            }
            let C3 = async () => O2.apply() ? (j4(), "applied") : (x3 = "apply-failed", e10.cardOrderChanged ? s3() : k4("apply-failed"));
            if ("ready" === O2.kind) return await ey(), await C3();
            return w3 = O2.driftedCardCount > 0 || O2.themeDrifted || !!O2.orderDrifted, await new Promise((e11) => {
              b2({ driftedCardNumbers: O2.driftedCardNumbers, driftedCardCount: O2.driftedCardCount, driftedRemovalCount: O2.driftedRemovalCount, themeDrifted: O2.themeDrifted, orderDrifted: O2.orderDrifted, replacesAnnotatedContent: O2.replacesAnnotatedContent, confirm: () => {
                b2(null), ey().then(() => {
                  O2.apply() ? (j4(), e11("applied")) : (x3 = "apply-failed", s3(), e11("cancelled"));
                });
              }, cancel: () => {
                b2(null), e11("cancelled");
              } });
            });
          } catch {
            return x3 = "threw", s3();
          } finally {
            o2.current = false, m2(false);
          }
        }, S3 = "cancelled";
        try {
          return S3 = await k3();
        } finally {
          W({ harnessSessionId: j2, outcome: "sent" === S3 ? "agent" : S3, blocker: x3, scope: "cardPicks" in h3 ? "cards" : "operation", cardCount: "cardPicks" in h3 ? h3.cardPicks.length : e10.gml?.length ?? 0, drifted: w3, startedAt: v3 });
        }
      }, [e10, f3, u2, t2, r2, i2, l3, n3, a2, d2, s2]);
      return { pick: (0, g.useCallback)((e11, t3) => v2({ version: e11 }, t3), [v2]), pickCards: (0, g.useCallback)((e11, t3) => v2({ cardPicks: e11 }, t3), [v2]), working: h2, dialog: x2 };
    })({ details: k2, fileUrl: n2, onSendMessage: l2, getPanes: f2, position: I2, onPositionApplied: (0, g.useCallback)((e10, t2 = []) => z2((r2) => ({ ...r2, position: e10, cardVersions: { ...r2.cardVersions, ...Object.fromEntries(t2.map((e11) => [e11, null])) } })), [z2]) }), K2 = (0, y.G)(k2.gml), Q2 = Math.min(R2, Math.max(K2.length - 1, 0)), Z2 = w2 && !A2 ? K2[0] : K2[Q2], [ee2, et2] = (function() {
      let e10 = (0, g.useRef)(null), [t2, r2] = (0, g.useState)(false);
      return (0, g.useEffect)(() => {
        if (t2) return;
        let i2 = e10.current;
        if (!i2 || "u" < typeof IntersectionObserver) return void r2(true);
        let n3 = false, a2 = new IntersectionObserver((e11) => {
          e11.some((e12) => e12.isIntersecting) && (a2.disconnect(), new Promise((e12) => {
            "function" == typeof requestIdleCallback ? requestIdleCallback(() => e12(), { timeout: 1e3 }) : setTimeout(e12, 50);
          }).then(() => {
            n3 || r2(true);
          }));
        });
        return a2.observe(i2), () => {
          n3 = true, a2.disconnect();
        };
      }, [t2]), [e10, t2];
    })(), er2 = (0, D.w)(), { cardBg: ei2, cardBorder: en2 } = (0, ek.Q)(), ea2 = (0, o.f)(), el2 = (0, X.u)(n2, Z2?.before, k2.theme?.before, et2, { absentWhenEmpty: true }), es2 = (0, X.u)(n2, Z2?.after, k2.theme?.after, et2), eo2 = K2[Q2 + 1], ed2 = "loading" !== el2.status && "loading" !== es2.status;
    (0, X._)(n2, eo2?.before, k2.theme?.before, et2 && ed2), (0, X._)(n2, eo2?.after, k2.theme?.after, et2 && ed2), M2 && K2.length < 2 && B2(null);
    let ec2 = k2.operationId, ef2 = (0, y.L)(Z2);
    if (void 0 === Z2 || null === ef2 || "string" != typeof ec2) return null;
    let eu2 = (e10) => e10?.cardId && Object.hasOwn(S2, e10.cardId) ? S2[e10.cardId] ?? void 0 : A2 ? void 0 : "modified", eh2 = eu2(Z2), em2 = (e10) => z2((t2) => ({ ...t2, requested: false, requestedTheme: false, requestedCardIds: void 0, themeVersion: e10, cardVersions: Object.fromEntries((k2.gml ?? []).flatMap((t3) => t3.cardId ? [[t3.cardId, e10]] : [])) })), ep2 = (k2.operationIds ?? []).filter((e10) => "string" == typeof e10), ex2 = (ep2.length > 0 ? ep2 : [ec2]).slice().reverse(), eb2 = ex2.length > 1, eI2 = eb2 ? `Restore my gamma to the version from before this turn's edits: undo edit operations ${ex2.join(", then ")}, in that order.` : `Restore my gamma to the original version from before edit operation ${ec2}.`, eA2 = K2.map((e10) => eR(e10, "modified")).join("; "), ez2 = (e10) => "original" === e10 ? eI2 : eb2 ? `Re-apply this turn's edits: ${eA2}. Leave the other slides as they are.` : `Re-apply edit operation ${ec2}: ${eA2}. Leave the other slides as they are.`, eE2 = (k2.gml ?? []).flatMap(({ cardId: e10, before: t2, after: r2 }) => e10 && (t2 || r2) ? [e10] : []), eN2 = (e10, t2) => ("sent" === e10 && (F2(false), z2((e11) => ({ cardVersions: t2 ? Object.fromEntries(Object.entries(e11.cardVersions).filter(([e12]) => !t2.includes(e12))) : {}, themeVersion: t2 ? e11.themeVersion : "modified", ...t2 && e11.position ? { position: e11.position } : {}, requested: true, requestedCardIds: t2 ? [.../* @__PURE__ */ new Set([...e11.requested ? e11.requestedCardIds ?? eE2 : [], ...t2])] : eE2, requestedTheme: t2 ? !!e11.requested && (e11.requestedTheme ?? !!k2.theme) : !!k2.theme }))), "applied" === e10), e_2 = ("string" == typeof k2.pageId ? er2?.get(k2.pageId)?.editor : void 0)?.state?.doc.firstChild?.attrs?.settings, eF2 = (e10) => {
      let t2 = "string" == typeof k2.pageId ? er2?.get(k2.pageId)?.editor : void 0;
      t2 && (0, x.I)({ cardId: e10, editor: t2 });
    }, eP2 = (e10) => {
      let t2 = (k2.gml ?? []).flatMap((t3) => {
        let r3 = t3.cardId, i3 = r3 ? e10[r3] : void 0;
        return r3 && i3 && i3 !== eu2(t3) ? [{ cardId: r3, version: i3, entry: t3 }] : [];
      });
      if (0 === t2.length) return Promise.resolve("applied");
      let r2 = t2.map(({ entry: e11, version: t3 }) => eR(e11, t3)), i2 = eb2 ? `Apply these versions from this turn's edits: ${r2.join("; ")}. Leave the other slides as they are.` : `Apply these versions from edit operation ${ec2}: ${r2.join("; ")}. Leave the other slides as they are.`;
      return G2.pickCards(t2.map(({ cardId: e11, version: t3 }) => ({ cardId: e11, version: t3 })), i2).then((e11) => (eN2(e11, t2.map(({ cardId: e12 }) => e12)) && z2((e12) => {
        let r3 = { ...e12.cardVersions, ...Object.fromEntries(t2.map(({ cardId: e13, version: t3 }) => [e13, t3])) }, i3 = (e12.requestedCardIds ?? eE2).filter((e13) => eE2.includes(e13)), n3 = !(e12.requestedTheme ?? !!k2.theme) && i3.length > 0 && i3.every((e13) => r3[e13]);
        return { ...e12, cardVersions: r3, requested: e12.requested && !n3, requestedCardIds: n3 ? void 0 : e12.requestedCardIds, requestedTheme: !n3 && e12.requestedTheme };
      }), e11));
    }, eT2 = K2.length > 1, eX2 = Math.min(K2.length - 1 - Q2, 2), eV2 = 10 * Math.min(K2.length - 1, 2), eJ = "string" == typeof Z2.summary ? Z2.summary : "", eH = Z2.number, eY = eJ || ("add" === ef2 ? (0, t.jsx)(m.O, { id: "aCLJh1" }) : "remove" === ef2 ? (0, t.jsx)(m.O, { id: "o2gXyH" }) : null), eU = (e10) => {
      G2.working || G2.pick(e10, ez2(e10)).then((t2) => {
        eN2(t2) && em2(e10);
      });
    }, eB = eW(T2 ?? true).arriving, eG = ea2 || null === T2 ? void 0 : `${eB.animation} 260ms ${eB.ease} both`, eK = M2 ? eW(M2.forward) : void 0, eQ = k2.gml ?? [], eZ = eQ.map((e10) => e10.number).filter((e10) => void 0 !== e10).sort((e10, t2) => e10 - t2), e0 = (1 === eQ.length || eQ.every((e10) => "edit" === (0, y.L)(e10))) && eZ.length === eQ.length ? (0, t.jsx)(eS, { numbers: eZ }) : (0, t.jsx)(m.O, { id: "OnmK_m", values: { 0: eQ.length } }), e1 = ((e10) => {
      let t2 = 0, r2 = 0, i2 = 0;
      for (let n4 of e10) {
        let e11 = (0, y.L)(n4);
        "add" === e11 ? r2 += 1 : "remove" === e11 ? i2 += 1 : "edit" === e11 && (t2 += 1);
      }
      let n3 = [t2 > 0 ? p.X._({ id: "wN2w9r", values: { changed: t2 } }) : null, r2 > 0 ? p.X._({ id: "j61NcG", values: { added: r2 } }) : null, i2 > 0 ? p.X._({ id: "sboqRM", values: { removed: i2 } }) : null].filter((e11) => null !== e11);
      return new Intl.ListFormat((0, ew.f)(), { style: "long", type: "conjunction" }).format(n3);
    })(eQ), e22 = eQ.filter((e10) => void 0 !== e10.cardId), e5 = e22.filter((e10) => "modified" === eu2(e10)).length, e8 = e22.some((e10) => void 0 === eu2(e10)), e4 = e8 ? "mixed" : e5 === e22.length ? "modified" : 0 === e5 ? "original" : "mixed", e3 = Q2 + 1, e6 = K2.length, e9 = !A2 && "original" === e4 && "original" === C2, e7 = !A2 && "modified" === e4 && "modified" === C2, te = A2 ? (0, t.jsxs)(c.f, { align: "stretch", spacing: 2, role: "status", children: [(0, t.jsx)(s.f, { children: (0, t.jsx)(m.O, { id: "R4yBW7" }) }), (0, t.jsx)(s.f, { children: (0, t.jsx)(m.O, { id: "rSgrPb" }) }), !_2 && (0, t.jsx)(i.f, { size: "sm", variant: "ghost", onClick: () => F2(true), children: (0, t.jsx)(m.O, { id: "rc_R0D" }) })] }) : null;
    if (A2 && !_2) return (0, t.jsx)(r.f, { ref: ee2, children: te });
    if (w2 && !A2) {
      let e10 = "original" === eh2 ? el2 : es2, r2 = "original" === eh2 ? es2 : el2;
      return (0, t.jsxs)(c.f, { align: "stretch", spacing: 2, ref: ee2, children: [(0, t.jsx)(eM, { version: e4, state: "absent" === e10.status ? r2 : e10, count: eQ.length, modifiedCount: e8 ? void 0 : e5, meta: e0, changeSummary: e1 }), (0, t.jsx)(b.f, { onClick: () => N2(true), title: (0, t.jsx)(m.O, { id: "JhfbVe" }), subtitle: (0, t.jsx)(m.O, { id: "v_ZdHJ" }) }), (0, t.jsx)(j.f, { readOnly: true, isOpen: E2, onClose: () => N2(false), cards: eQ, theme: k2.theme, fileUrl: n2, cardFrame: e_2, cardVersions: S2 })] });
    }
    let tt = (0, t.jsx)(eq, { kind: ef2, before: el2, after: es2, selected: eh2, onPick: (e10) => {
      let t2 = Z2.cardId;
      if (t2 && e10 === eh2) return void eF2(t2);
      if (!eT2 || !t2) return void (e10 === eh2 || G2.working ? Promise.resolve("cancelled") : G2.pick(e10, ez2(e10)).then((t3) => (eN2(t3) && em2(e10), t3))).then((e11) => {
        "applied" === e11 && t2 && eF2(t2);
      });
      e10 === eh2 || G2.working || eP2({ ...S2, [t2]: e10 }).then((e11) => {
        "applied" === e11 && eF2(t2);
      });
    } });
    return (0, t.jsxs)(c.f, { align: "stretch", spacing: 2, ref: ee2, children: [te, eT2 ? (0, t.jsx)(r.f, { pt: `${eV2}px`, children: (0, t.jsxs)(r.f, { position: "relative", children: [Array.from({ length: 2 }, (e10, i2) => {
      let n3 = 2 - i2, a2 = Math.min(n3, eX2);
      return (0, t.jsx)(r.f, { position: "absolute", inset: 0, bg: ei2, borderWidth: "1px", borderColor: en2, borderRadius: "md", boxShadow: "sm", opacity: +(0 !== a2), transformOrigin: "top center", transform: eC(a2), transition: ea2 ? void 0 : "transform 260ms ease-out, opacity 260ms ease-out" }, n3);
    }), (0, t.jsx)(r.f, { position: "absolute", insetBlockStart: eO.pad, insetInlineEnd: eO.pad, zIndex: 4, children: (0, t.jsx)(eD, { step: Q2, total: K2.length, onStep: (e10) => {
      let t2 = e10 > Q2;
      L2(t2), ea2 || B2({ step: Q2, total: K2.length, slideNumber: eH, caption: eY, kind: ef2, selected: eh2, before: el2, after: es2, forward: t2 }), P2(e10);
      let r2 = K2[e10]?.cardId;
      r2 && eF2(r2);
    } }) }), (0, t.jsx)(d.F, { "aria-live": "polite", children: (0, t.jsx)(m.O, { id: "fAIEKj", values: { position: e3, total: e6 } }) }), (0, t.jsx)(r.f, { position: "relative", zIndex: eK?.leavingOnTop === false ? 1 : 2, bg: ei2, borderWidth: "1px", borderColor: en2, borderRadius: "md", boxShadow: "sm", p: eO.pad, transformOrigin: eB.origin, animation: eG, children: (0, t.jsxs)(c.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(r.f, { pe: 16, children: (0, t.jsx)(eL, { step: Q2, total: K2.length, slideNumber: eH, caption: eY }) }), tt] }) }, Q2), M2 && eK && (0, t.jsx)(r.f, { position: "absolute", inset: 0, zIndex: 3 * !!eK.leavingOnTop, inert: true, pointerEvents: "none", "aria-hidden": true, bg: ei2, borderWidth: "1px", borderColor: en2, borderRadius: "md", boxShadow: "sm", p: eO.pad, transformOrigin: eK.leaving.origin, animation: `${eK.leaving.animation} 260ms ${eK.leaving.ease} both`, onAnimationEnd: (e10) => {
      e10.target === e10.currentTarget && B2((e11) => e11?.step === M2.step ? null : e11);
    }, children: (0, t.jsxs)(c.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(r.f, { pe: 16, children: (0, t.jsx)(eL, { step: M2.step, total: M2.total, slideNumber: M2.slideNumber, caption: M2.caption }) }), (0, t.jsx)(eq, { kind: M2.kind, before: M2.before, after: M2.after, selected: M2.selected, onPick: e$ })] }) }, `leaving-${M2.step}`)] }) }) : tt, [el2, es2].some((e10) => "failed" === e10.status) && (0, t.jsxs)(a.f, { spacing: 2, fontSize: "xs", color: "gray.500", px: eO.pad, children: [(0, t.jsx)(s.f, { children: (0, t.jsx)(m.O, { id: "wtRvtO" }) }), (0, t.jsx)(i.f, { size: "xs", variant: "link", onClick: () => [el2, es2].forEach((e10) => {
      "failed" === e10.status && e10.retry();
    }), children: (0, t.jsx)(m.O, { id: "jjUR4l" }) })] }), (eT2 || A2) && (0, t.jsxs)(a.f, { spacing: 4, px: eO.pad, children: [!e9 && (0, t.jsx)(i.f, { variant: "link", size: "sm", colorScheme: "blue", fontWeight: "semibold", leftIcon: (0, t.jsx)(h.f, { icon: u.Xe }), isDisabled: G2.working, onClick: () => eU("original"), children: (0, t.jsx)(m.O, { id: "sNe97-" }) }), !e7 && (0, t.jsx)(i.f, { variant: "link", size: "sm", colorScheme: "blue", fontWeight: "semibold", leftIcon: (0, t.jsx)(h.f, { icon: u.sY }), isDisabled: G2.working, onClick: () => eU("modified"), children: (0, t.jsx)(m.O, { id: "hm9EYz" }) })] }), (0, t.jsx)(b.f, { onClick: () => N2(true), title: (0, t.jsx)(m.O, { id: "m1aY3Z" }), subtitle: (0, t.jsx)(m.O, { id: "JZFd8P", values: { changeSummary: e1 } }) }), (0, t.jsx)(j.f, { isOpen: E2, onClose: () => N2(false), cards: eQ, theme: k2.theme, fileUrl: n2, cardFrame: e_2, cardVersions: S2, selectionUnknown: A2, onCommitSelection: eP2, onPickOriginal: async () => {
      let e10 = await G2.pick("original", eI2);
      return eN2(e10), e10;
    }, onRestoredAll: () => em2("original") }), (0, t.jsx)(v.f, { dialog: G2.dialog })] });
  }, eV = (e2) => {
    let r2 = (0, y.A)(e2.details);
    return true === r2.requiresAgentRestore ? (0, t.jsx)(M, { ...e2, details: r2 }) : (0, t.jsx)(eX, { ...e2 });
  };
  e.s(["R", 0, eV, "Q", 0, { renderer: eV, label: (e2) => e2 ? p.X._({ id: "jovQOS", values: { num: e2 } }) : p.X._({ id: "6WdDG7" }), merge: (e2) => {
    let t2 = /* @__PURE__ */ new Map();
    for (let r2 of e2) {
      let e3 = (0, y.A)(r2), i2 = t2.get(e3.pageId ?? "");
      if (void 0 === i2) {
        t2.set(e3.pageId ?? "", [e3]);
        continue;
      }
      i2.push(e3);
    }
    return Array.from(t2.values(), w);
  } }], 396507);
}, 611489, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(344233), i = e.i(524473), n = e.i(575084), a = e.i(541075);
  e.i(828525);
  var l = e.i(896620), s = e.i(267153), o = e.i(498402);
  e.s(["f", 0, ({ size: e2 = "xs" }) => {
    let d = (0, s.f)(), c = (0, o.L)();
    return d ? (0, t.jsx)(l.f, { placement: "top", label: c ? "[EMPLOYEE ONLY] Debug mode on" : "[EMPLOYEE ONLY] Debug mode off", children: (0, t.jsx)(r.f, { "aria-label": c ? "Turn off debug mode" : "Turn on debug mode", icon: (0, t.jsx)(a.f, { icon: c ? n.Vc : i.TS, fixedWidth: true }), size: e2, variant: "ghost", color: c ? "yellow.500" : "orange.600", onClick: () => o.o.update((e3) => !e3) }) }) : null;
  }]);
}]);
