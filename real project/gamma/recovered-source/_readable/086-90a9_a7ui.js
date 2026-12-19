;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "6020c2f8-dc16-2f4f-4877-d587f6f739cd");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 138826, (e) => {
  "use strict";
  var i = e.i(197490);
  e.s(["f", () => i.a]);
}, 439600, (e) => {
  "use strict";
  var i = e.i(692221);
  e.s(["f", () => i.vt]);
}, 81117, (e) => {
  "use strict";
  var i = e.i(692221);
  e.s(["f", () => i.yt]);
}, 645756, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(976587);
  e.s(["f", 0, function(e2) {
    let n = i.default.useRef(void 0);
    return (i2) => {
      let o = e2(i2);
      return (0, t.f)(n.current, o) ? n.current : n.current = o;
    };
  }]);
}, 980435, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(553215), n = e.i(233736), o = e.i(534034), r = e.i(471565), l = e.i(900496), a = e.i(215710), s = e.i(727427), d = e.i(128639), c = e.i(495245), u = e.i(907104), f = e.i(529355), p = e.i(717078), h = e.i(358280), m = e.i(103104), g = e.i(670962), v = e.i(129165), x = e.i(152933), b = e.i(963185), y = e.i(727642), w = e.i(339125), S = e.i(915505);
  let j = { liveUntitled: { id: "PINj2K", values: { GAMMA_ARTIFACT_PROPER_NOUN: m.rS } }, doneUntitled: { id: "pjAxT8", values: { GAMMA_ARTIFACT_PROPER_NOUN: m.rS } }, liveTitled: { id: "SdF2Qp" }, doneTitled: { id: "Ho2hDl" } }, k = { liveUntitled: t.S, doneUntitled: j.doneUntitled, liveTitled: t.F, doneTitled: j.doneTitled };
  var R = e.i(524473), T = e.i(408122);
  let _ = { pending: { id: "tBjK11" }, live: { id: "c761hk" }, done: { id: "3NNR-z" } }, A = { pending: { id: "depRRu" }, live: { id: "Sb-qy4" }, done: { id: "mpwAdv" } }, C = () => T.X._({ id: "ok6OSN" });
  var O = e.i(229198);
  let P = { liveUntitled: { id: "E9bKSA" }, doneUntitled: { id: "d-F6q9" }, liveTitled: { id: "8Tro6j" }, doneTitled: { id: "2oge4z" } }, I = { liveUntitled: { id: "gGx5tM" }, doneUntitled: { id: "MRZxAn" }, liveTitled: { id: "cn67J4" }, doneTitled: { id: "GyGs-_" } };
  var F = e.i(431640);
  let M = { creating: { live: { id: "FkGu9w" }, done: { id: "85iy-M" } }, editing: { live: { id: "aexwOD" }, done: { id: "8QUBac" } } }, U = { creating: () => T.X._({ id: "yhK4s1" }), editing: () => T.X._({ id: "nNiq5J" }) }, z = { webResearch: d.f, workspaceGammaResearch: c.f, connectorResearch: s.f, uploadedFileReview: ({ part: e2, shellProps: t2 }) => {
    let { _: n2 } = (0, h.z)(), o2 = e2.sources[0]?.source.name ?? "", r2 = o2 ? _ : A, l2 = (0, y.f)(e2, (0, x.o)(e2, C, { icon: (0, w.f)(R.vB)(e2), label: e2.processingPending ? n2({ ...r2.pending, values: { title: o2 } }) : (0, x.H)(e2.isCompleted, r2, { title: o2 }), expandable: true, sources: e2.sources.map((i2) => ({ ...i2, reviewed: e2.isCompleted && !e2.isError && !e2.processingPending, current: !e2.isCompleted })) }));
    return (0, i.jsx)(b.I, { displayProps: l2, shellProps: t2 });
  }, showForm: p.f, selectTemplate: f.f, prepareTemplate: a.f, restyleTemplate: u.f, designLook: r.f, createGamma: o.f, updateGamma: ({ part: e2, shellProps: t2 }) => {
    (0, h.z)();
    let n2 = (0, S.f)(e2.ref) ?? e2.title, o2 = (0, g.B)(!e2.isCompleted && !e2.isError && "editing" === e2.stage), r2 = (0, y.f)(e2, (0, x.o)(e2, x.A, { icon: (0, w.f)(v.k)(e2), label: o2 ?? (0, x.w)(e2.isCompleted, n2, e2.isCompleted || "checking" !== e2.stage ? j : k) }));
    return (0, i.jsx)(b.I, { displayProps: r2, shellProps: t2 });
  }, checkGamma: t.U, checkHtmlPage: n.f, writeHtmlPage: ({ part: e2, shellProps: t2 }) => {
    (0, h.z)();
    let n2 = (0, y.f)(e2, (0, x.o)(e2, U[e2.stage], { icon: (0, w.f)(R.R0)(e2), label: (0, x.H)(e2.isCompleted, M[e2.stage], { title: (0, F.f)(e2.path) }) }));
    return (0, i.jsx)(b.I, { displayProps: n2, shellProps: t2 });
  }, write: ({ part: e2, shellProps: t2 }) => {
    var n2;
    let o2;
    (0, h.z)();
    let r2 = (0, y.f)(e2, (0, x.o)(e2, "editing" === e2.stage ? x.A : x.P, { icon: (0, w.f)(v.k)(e2), label: (0, x.w)(e2.isCompleted, (n2 = e2.label, null !== (o2 = (0, O.G)(n2)) ? o2 : "" !== n2 ? `\u201C${n2}\u201D` : void 0), "editing" === e2.stage ? I : P) }));
    return (0, i.jsx)(b.I, { displayProps: r2, shellProps: t2 });
  }, navigation: l.f };
  e.s(["f", 0, ({ part: e2, panes: t2, ...n2 }) => {
    let o2 = z[e2.activityType];
    return (0, i.jsx)(o2, { part: e2, panes: t2, shellProps: n2 });
  }], 980435);
}, 553215, 200685, 963185, 727642, 339125, 915505, 431640, 233736, 534034, 471565, 900496, 215710, 727427, 128639, 495245, 907104, 529355, 717078, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(524473), n = e.i(408122), o = e.i(358280), r = e.i(103104), l = e.i(152933), a = e.i(428683), s = e.i(879913), d = e.i(191788), c = e.i(862462), u = e.i(24951), f = e.i(752190), p = e.i(142981), h = e.i(158619), m = e.i(555145), g = e.i(530521), v = e.i(541075), x = e.i(163007), b = e.i(498402), y = e.i(589123);
  let w = ({ open: e2 }) => {
    let n2 = (0, s.f)();
    return (0, i.jsx)(a.f, { fontSize: "12px", transition: (0, f.a)(n2), transform: e2 ? "rotate(180deg)" : "rotate(0deg)", "data-testid": "activity-chevron", children: (0, i.jsx)(v.f, { icon: t.dH }) });
  }, S = ({ displayProps: e2, toggleState: t2, connectsToPrevious: n2 = false }) => {
    let { icon: o2, label: r2, live: l2, errored: a2, toggleable: s2, status: d2, startedAt: c2, endedAt: f2 } = e2, h2 = (0, b.L)(), v2 = (0, g.s)("colors", p.E);
    return (0, i.jsx)(m.f, { as: s2 ? "button" : void 0, type: s2 ? "button" : void 0, onClick: s2 ? t2.toggle : void 0, "aria-expanded": s2 ? t2.open : void 0, "data-group": true, "data-testid": "activity-header", "data-live": l2 ? "true" : "false", w: "calc(100% + 12px)", mx: "-6px", px: "6px", h: `${p.j}px`, textAlign: "start", borderRadius: `${p.o}px`, position: "relative", cursor: s2 ? "pointer" : "default", _focusVisible: s2 ? { outline: "none", boxShadow: `0 0 0 2px ${v2}` } : void 0, children: (0, i.jsx)(y.f, { flex: "1", icon: o2, status: d2, containLiveMark: s2 || n2, label: l2 ? `${r2}...` : r2, labelKey: r2, endElement: (h2 || s2) && (0, i.jsxs)(m.f, { spacing: 1.5, children: [h2 && (0, i.jsx)(x.f, { startedAt: c2, endedAt: f2, tooltip: "Wall-clock for this step: from when the model started generating the tool call that opened it to when the completing result returned. The start is generation start (thinking included), not tool-execution start." }), s2 && (0, i.jsx)(w, { open: t2.open })] }), _groupHover: !s2 || l2 || a2 ? void 0 : { color: (0, u.u)("ink") } }) });
  }, j = ({ live: e2, keepOpen: i2, toggleable: t2, defaultOpen: n2 = false }) => {
    let [o2, r2] = (0, d.useState)(null), [l2, a2] = (0, d.useState)(() => e2 || i2 || n2), s2 = (0, d.useRef)(e2);
    (0, d.useEffect)(() => {
      if (e2) {
        a2(true), s2.current = true;
        return;
      }
      if (i2) {
        a2(true), s2.current = false;
        return;
      }
      s2.current && (s2.current = false, a2(false));
    }, [e2, i2]);
    let c2 = t2 && (o2 ?? l2), u2 = (0, d.useCallback)(() => r2(!c2), [c2]);
    return { open: c2, toggle: u2, pinOpen: (0, d.useCallback)(() => r2(true), []) };
  };
  e.s(["f", 0, j], 200685);
  let k = ({ connectsToNext: e2, connectsToNarration: i2, open: t2 }) => e2 || i2 || t2 ? { content: "''", position: "absolute", w: "1px", top: p.s, bottom: e2 ? p.J : i2 ? p.$ : 0, insetStart: p.U, bg: (0, u.u)("border2"), borderRadius: "none", overflow: "visible" } : {}, R = (0, d.createContext)(({ displayProps: e2, shellProps: t2 }) => {
    let { connectsToNext: n2 = false, connectsToNarration: o2 = false, connectsToPrevious: r2 = false, onOpenFile: l2, defaultOpen: d2 = false } = t2, { live: u2, keepOpen: p2, toggleable: m2 } = e2, g2 = j({ live: u2, keepOpen: p2, toggleable: m2, defaultOpen: d2 }), v2 = (0, s.f)(), x2 = u2 ? (0, f.F)(v2) : void 0;
    return (0, i.jsx)(a.f, { "data-testid": "activity-row", "data-fade-in": x2 ? "true" : "false", px: c.C, my: 1, animation: x2, children: (0, i.jsxs)(a.f, { className: "chakra-dont-set-collapse", position: "relative", overflow: "visible", _before: k({ connectsToNext: n2, connectsToNarration: o2, open: g2.open }), children: [(0, i.jsx)(S, { displayProps: e2, toggleState: g2, connectsToPrevious: r2 }), (0, i.jsx)(h.f, { displayProps: e2, toggleState: g2, prefersReducedMotion: v2, onOpenFile: l2 })] }) });
  }), T = (e2) => {
    let t2 = (0, d.useContext)(R);
    return (0, i.jsx)(t2, { ...e2 });
  };
  e.s(["Y", 0, ({ displayProps: e2 }) => e2.label, "f", 0, R, "I", 0, T, "d", 0, k], 963185), e.i(574930);
  var _ = e.i(139286), _ = _;
  let A = (e2, i2) => {
    let { icon: o2, label: r2, detail: l2, media: a2 } = e2.isAborted ? { ...i2, icon: t.OV, label: n.X._({ id: "vv7kpg" }), detail: void 0, media: void 0 } : i2, s2 = void 0 !== l2 || void 0 !== a2, d2 = (i2.expandable ?? false) || s2, c2 = i2.sources ?? [], u2 = !e2.isCompleted && !e2.isError, f2 = e2.isError, p2 = !e2.isError && !!e2.isCompleted && ("webResearch" === e2.activityType || "workspaceGammaResearch" === e2.activityType || "selectTemplate" === e2.activityType ? 0 === e2.sources.length : "connectorResearch" === e2.activityType && (0, _.J)(e2.connector) && 0 === e2.sources.length), h2 = d2 && u2 && 0 === c2.length, m2 = d2 && (h2 || c2.length > 0 || s2), g2 = p2 && void 0 !== l2;
    return { icon: o2, expandable: d2, label: r2, sources: c2, ...void 0 === l2 ? {} : { detail: l2 }, ...void 0 === a2 ? {} : { media: a2 }, live: u2, errored: f2, keepOpen: p2, loading: h2, toggleable: m2, emptySearch: g2, status: u2 ? "live" : f2 ? "error" : g2 ? "empty" : "done", startedAt: e2.startedAt, endedAt: e2.endedAt };
  };
  e.s(["f", 0, A], 727642);
  let C = (e2) => (i2) => i2.isError ? t.AF : e2;
  e.s(["f", 0, C], 339125);
  var O = e.i(13929);
  let P = (e2) => {
    let { title: i2, source: t2 } = (0, O.b)(e2 ?? "");
    return "resolved" === t2 ? i2 : void 0;
  };
  e.s(["f", 0, P], 915505);
  let I = () => n.X._({ id: "uh2XFx" }), F = { id: "_wcykC", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, M = { id: "51rUXa" }, U = { liveUntitled: F, doneUntitled: { id: "Dxl22c", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, liveTitled: M, doneTitled: { id: "qr9ec3" } };
  e.s(["F", 0, M, "S", 0, F, "U", 0, ({ part: e2, shellProps: n2 }) => {
    (0, o.z)();
    let r2 = P(e2.ref) ?? e2.title, a2 = A(e2, (0, l.o)(e2, I, { icon: C(t.G9)(e2), label: (0, l.w)(e2.isCompleted, r2, U) }));
    return (0, i.jsx)(T, { displayProps: a2, shellProps: n2 });
  }], 553215);
  var z = e.i(818315), N = e.i(887527), L = e.i(534316), X = e.i(870094), E = e.i(229478);
  let W = ({ src: e2, title: t2 }) => {
    let { cardBorder: o2 } = (0, E.Q)(), r2 = (0, s.f)(), [l2, c2] = (0, d.useState)("loading"), p2 = "loaded" === l2, h2 = (0, d.useId)(), { isZoomed: m2, enterZoom: g2, exitZoom: v2 } = (0, L.q)(p2 ? h2 : null), x2 = n.X._({ id: "BPw_-U", values: { title: t2 } });
    return "failed" === l2 ? (0, i.jsx)(N.f, { fontSize: "12.5px", color: (0, u.u)("muted"), px: "8px", pt: "6px", pb: "4px", "data-testid": "html-page-screenshot-failed", children: n.X._({ id: "Zyvai_" }) }) : (0, i.jsxs)(a.f, { px: "8px", pt: "6px", pb: "4px", children: [(0, i.jsx)(a.f, { as: "button", type: "button", "aria-label": n.X._({ id: "aZZI7B", values: { title: t2 } }), onClick: p2 ? g2 : void 0, cursor: p2 ? "zoom-in" : "default", display: "block", position: "relative", w: E.d.md.gammaCardW, maxW: "100%", sx: { aspectRatio: "16 / 9" }, overflow: "hidden", borderRadius: "md", border: "1px solid", borderColor: o2, boxShadow: "sm", bg: (0, u.u)("canvas2"), animation: p2 ? void 0 : (0, f.s)(r2), "data-testid": "html-page-screenshot", children: (0, i.jsx)(z.f, { src: e2, alt: x2, display: "block", w: "100%", h: "auto", minH: "100%", objectFit: "cover", objectPosition: "top", opacity: +!!p2, transition: "opacity 0.2s", onLoad: () => c2("loaded"), onError: () => c2("failed") }) }), p2 && (0, i.jsx)(X.f, { isZoomed: m2, exitZoom: v2, src: e2, alt: x2 })] });
  };
  var G = e.i(841250);
  e.i(323641);
  var $ = e.i(744424);
  let D = (e2) => (0, $.f)(e2) ?? e2;
  e.s(["f", 0, D], 431640);
  let B = { liveUntitled: { id: "uZqE-4" }, doneUntitled: { id: "IgQfbO" }, liveTitled: { id: "51rUXa" }, doneTitled: { id: "qr9ec3" } }, H = () => n.X._({ id: "UfiGDH" }), q = { "clipped-text": { id: "MnsFGo" }, "overlapping-text": { id: "hhpzhS" }, "hidden-text": { id: "xpaXzc" }, "missing-font": { id: "f6dfU0" }, "broken-image": { id: "_u48YQ" }, "relative-url": { id: "_u48YQ" }, "blocked-request": { id: "b2ONK9" }, "script-error": { id: "M8-30q" }, "horizontal-scroll": { id: "bakbWY" }, "sheet-overflow": { id: "uhm4YG" }, "print-overflow": { id: "uhm4YG" }, "blank-page": { id: "UI72EO" }, "empty-first-screen": { id: "OUMT76" } };
  e.s(["f", 0, ({ part: e2, shellProps: r2 }) => {
    (0, o.z)();
    let a2 = (({ blockingCount: e3, blockingKinds: i2 = [], isCompleted: t2, isError: o2 }) => {
      if (!t2 || o2 || void 0 === e3) return;
      if (0 === e3) return n.X._({ id: "VGZaUh" });
      let r3 = ((e4) => {
        let i3 = [...new Set(e4.flatMap((e5) => {
          let i4 = q[e5];
          return void 0 === i4 ? [] : [n.X._(i4)];
        }))].slice(0, 2);
        if (0 !== i3.length) return new Intl.ListFormat((0, G.f)(), { style: "long", type: "conjunction" }).format(i3);
      })(i2);
      return void 0 === r3 ? n.X._({ id: "C9Xt8Q", values: { blockingCount: e3 } }) : n.X._({ id: "0Tl9rQ", values: { blockingCount: e3, problems: r3 } });
    })(e2), s2 = void 0 === e2.path ? void 0 : D(e2.path), { fileUrl: d2 } = r2, c2 = void 0 === e2.screenshot || void 0 === s2 || void 0 === d2 ? void 0 : (0, i.jsx)(W, { src: d2(e2.screenshot), title: s2 }, e2.screenshot), u2 = A(e2, (0, l.o)(e2, H, { icon: C(t.b9)(e2), label: (0, l.w)(e2.isCompleted, s2, B), ...void 0 === a2 ? {} : { detail: a2 }, ...void 0 === c2 ? {} : { media: c2 } }));
    return (0, i.jsx)(T, { displayProps: u2, shellProps: r2 });
  }], 233736), e.i(723844);
  var Q = e.i(758781);
  e.i(709366);
  var K = e.i(592411);
  let Z = (e2) => {
    if (void 0 === e2) return;
    let i2 = e2.tabs.find((i3) => i3.id === e2.activeTabId);
    return void 0 !== i2 && (0, Q.f)((0, K.f)(i2.ref)) ? i2.ref : e2.tabs.find((e3) => (0, Q.f)((0, K.f)(e3.ref)))?.ref;
  };
  var Y = e.i(129165);
  let V = { liveUntitled: { id: "R94bRc", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, doneUntitled: { id: "755mf1", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, liveTitled: { id: "8REodL" }, doneTitled: { id: "Db01Ie" } };
  e.s(["f", 0, ({ part: e2, panes: t2, shellProps: n2 }) => {
    (0, o.z)();
    let r2 = P(e2.ref ?? ((e3, i2) => {
      if ("createGamma" === e3.activityType && !e3.isCompleted) {
        var t3 = e3.pane;
        if (void 0 === i2 || 0 === i2.length) return;
        let n3 = "number" == typeof t3 ? Z(i2[t3 - 1]) : void 0;
        if (void 0 !== n3) return n3;
        for (let e4 of i2) {
          let i3 = Z(e4);
          if (void 0 !== i3) return i3;
        }
        return;
      }
    })(e2, t2)) ?? e2.title, a2 = A(e2, (0, l.o)(e2, l.P, { icon: C(Y.k)(e2), label: (0, l.w)(e2.isCompleted, r2, V) }));
    return (0, i.jsx)(T, { displayProps: a2, shellProps: n2 });
  }], 534034);
  let J = { live: { id: "qMvrwQ" }, done: { id: "Y4NrPq" } }, ee = () => n.X._({ id: "09SYbK" });
  e.s(["f", 0, ({ part: e2, shellProps: t2 }) => {
    (0, o.z)();
    let n2 = A(e2, (0, l.o)(e2, ee, { icon: C(Y.k)(e2), label: (0, l.H)(e2.isCompleted, J) }));
    return (0, i.jsx)(T, { displayProps: n2, shellProps: t2 });
  }], 471565);
  var ei = e.i(294608), et = e.i(117340), en = e.i(787077), eo = e.i(707931), er = e.i(229198);
  let el = { live: { id: "Aox9bk" }, done: { id: "maFjGF" } }, ea = { live: { id: "CKQ-7J" }, done: { id: "vlao1O" } }, es = { live: { id: "YqI1wX" }, done: { id: "wIwpGD" } }, ed = { id: "pPwX7O" }, ec = { live: { id: "iItlCm" }, done: { id: "MkzgFd" } }, eu = { live: { id: "T8Pegu" }, done: { id: "rX9mwN" } }, ef = { liveUntitled: { id: "cJEygx", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, doneUntitled: { id: "vD-uAf", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, liveTitled: { id: "6kP-jy" }, doneTitled: { id: "O3ZKlC" } }, ep = { liveUntitled: { id: "hD4nE-" }, doneUntitled: { id: "9WEaGH" }, liveTitled: ef.liveTitled, doneTitled: ef.doneTitled }, eh = { liveUntitled: { id: "cB_dep" }, doneUntitled: { id: "ObG8Y0" }, liveTitled: ef.liveTitled, doneTitled: ef.doneTitled }, em = { liveUntitled: ef.liveUntitled, doneUntitled: ef.doneUntitled, liveTitled: { id: "4ipXRV" }, doneTitled: { id: "rK7GgA" } }, eg = { liveUntitled: { id: "MdSN4l", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, doneUntitled: { id: "pnpF2F", values: { GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }, liveTitled: { id: "indX5W" }, doneTitled: { id: "ghuMWN" } }, ev = { liveUntitled: { id: "cHzJ30" }, doneUntitled: { id: "7cx8T9" }, liveTitled: eg.liveTitled, doneTitled: eg.doneTitled }, ex = { liveUntitled: { id: "DZqkoG" }, doneUntitled: { id: "houafd" }, liveTitled: eg.liveTitled, doneTitled: eg.doneTitled }, eb = { liveUntitled: eg.liveUntitled, doneUntitled: eg.doneUntitled, liveTitled: { id: "qYD29z" }, doneTitled: { id: "VhsZje" } };
  e.s(["f", 0, ({ part: e2, shellProps: r2 }) => {
    (0, o.z)();
    let a2 = ((e3) => {
      if ("gamma" === e3.target.kind) return e3.ref;
      if ("file" !== e3.target.kind) return;
      let i2 = e3.target.path;
      return void 0 !== e3.ref || void 0 === i2 ? e3.ref : (0, ei.f)({ scheme: "file", path: (0, en.f)(i2) });
    })(e2), s2 = (0, K.f)(a2 ?? ""), d2 = P(a2) ?? (s2?.scheme === "file" ? (0, $.f)(s2.path) ?? void 0 : void 0), c2 = A(e2, (0, l.o)(e2, () => "close" === e2.action ? n.X._({ id: "alMYCq" }) : (0, l.V)(), { icon: C("close" === e2.action ? t.Dm : t.jG)(e2), label: ((e3, i2) => {
      let t2, n2, o2;
      if (("open" === e3.action || "close" === e3.action) && "file" === (t2 = e3.target).kind && (0, et.f)(t2.label)) return (0, l.H)(e3.isCompleted, "open" === e3.action ? el : ea);
      if ("file" === (n2 = e3.target).kind && void 0 !== n2.path && (0, eo.f)(n2.path)) return (0, l.H)(e3.isCompleted, "close" === e3.action ? ec : e3.reopened ? { live: ed, done: ed } : es);
      if ("close" === e3.action && "tab" === e3.target.kind && "" === e3.target.label) return (0, l.H)(e3.isCompleted, eu);
      let r3 = "file" === (o2 = e3.target).kind ? (0, er.i)(o2.path ?? o2.label) : null;
      if (null !== r3) return (0, l.w)(e3.isCompleted, r3, "open" === e3.action ? em : eb);
      let a3 = i2 ?? ((e4) => {
        if ("" !== e4.label && !e4.label.startsWith("gamma:")) return e4.label;
      })(e3.target);
      return (0, l.w)(e3.isCompleted, a3, ((e4, i3) => {
        if ("open" === e4) switch (i3) {
          case "gamma":
            return ef;
          case "file":
            return ep;
          case "tab":
            return eh;
        }
        switch (i3) {
          case "gamma":
            return eg;
          case "file":
            return ev;
          case "tab":
            return ex;
        }
      })(e3.action, e3.target.kind));
    })(e2, d2) }));
    return (0, i.jsx)(T, { displayProps: c2, shellProps: r2 });
  }], 900496);
  var ey = e.i(399778);
  let ew = { liveUntitled: { id: "gP1o8d" }, doneUntitled: { id: "OxTZvT" }, liveTitled: { id: "a83LGG" }, doneTitled: { id: "fc_lfk" } }, eS = () => n.X._({ id: "CEGwxX" });
  e.s(["f", 0, ({ part: e2, shellProps: t2 }) => {
    (0, o.z)();
    let n2 = (0, ey.f)(e2.ref)?.title, r2 = void 0 === n2 || "" === n2, a2 = A(e2, (0, l.o)(e2, eS, { icon: C(Y.k)(e2), label: (0, l.w)(e2.isCompleted, n2, ew), expandable: !r2, sources: r2 ? [] : e2.sources }));
    return (0, i.jsx)(T, { displayProps: a2, shellProps: t2 });
  }], 215710);
  var _ = _, ej = e.i(985960), ek = e.i(733534), eR = e.i(904702), eT = e.i(65053);
  let e_ = (e2, i2) => {
    let t2 = e2.filter((e3) => {
      let i3 = (0, eT.o)(e3);
      return "reviewing" === i3 || "reviewed" === i3 || "noAccess" === i3;
    });
    if (0 !== t2.length) {
      if (1 === t2.length) {
        let { title: e3 } = (0, eT.R)(t2[0].source);
        return n.X._({ id: "ZDSwUD", values: { title: e3 } });
      }
      return i2.reviewing(t2.length);
    }
  }, eA = (e2, i2, t2) => (0, eR.f)(e2) ? t2.reviewed(i2) : t2.reviewedFor(i2, e2), eC = (e2, i2) => (n2) => n2.isError ? t.AF : n2.isCompleted && 0 === e2(n2) ? t.TF : i2, eO = (e2) => {
    if (!e2.isError && e2.isCompleted && 0 === e2.sources.length) return n.X._({ id: "6wQVFI" });
  }, eP = { live: { id: "XWSTgS" }, done: { id: "rNGAwV" }, liveQuery: { id: "fSszYD" }, doneQuery: { id: "U5Jp5H" } }, eI = { live: { id: "DD1Qrw" }, done: { id: "MgHW2_" } }, eF = { live: eI.live, done: { id: "FAdXHC" } }, eM = (e2, i2, t2) => (0, l.D)(e2, t2, eP, { connector: i2 });
  e.s(["f", 0, ({ part: e2, shellProps: r2 }) => {
    let a2, s2, d2, c2, u2, f2;
    (0, o.z)();
    let p2 = (0, _.J)(e2.connector), h2 = (0, ek.R)(), m2 = void 0 === e2.customServerId ? void 0 : h2.get(e2.customServerId), g2 = void 0 === m2 ? e2 : { ...e2, connector: m2 }, v2 = !e2.discovery && (p2 || e2.isError), x2 = ((e3, i2) => {
      if (e3.isError || i2) return eO(e3);
    })(g2, p2), b2 = void 0 === e2.connectorToolPrefix ? void 0 : (0, ej.t)(e2.connectorToolPrefix), y2 = p2 ? eC((e3) => e3.sources.length, t.h4)(e2) : C(t.h4)(e2), w2 = A(e2, (0, l.o)(e2, e2.discovery ? () => {
      let i2 = new Intl.ListFormat((0, G.f)(), { style: "long", type: "conjunction" }).format(e2.failedConnectors ?? []);
      return i2 ? n.X._({ id: "2f68HK", values: { connectors: i2 } }) : n.X._({ id: "uKhv1Q" });
    } : l.C, { icon: void 0 !== b2 && y2 === t.h4 ? { logoSrc: b2 } : y2, label: p2 ? (a2 = g2.connector, s2 = g2.query, d2 = g2.sources.length, c2 = { reviewing: (e3) => n.X._({ id: "ERNtdx", values: { count: e3, connector: a2 } }), reviewed: (e3) => n.X._({ id: "Xnfx-g", values: { count: e3, connector: a2 } }), reviewedFor: (e3, i2) => n.X._({ id: "182dTg", values: { count: e3, connector: a2, query: i2 } }) }, g2.isError ? eM(true, a2, s2) : g2.isCompleted || "search" !== g2.stage ? g2.isCompleted || "review" !== g2.stage ? d2 > 0 ? eA((0, eR.f)(s2) ? void 0 : s2, d2, c2) : eM(true, a2, s2) : e_(g2.sources, c2) ?? eM(false, a2, s2) : eM(false, a2, s2)) : (u2 = g2.connector, f2 = g2.query, g2.isError ? eM(true, u2, f2) : g2.isCompleted || "search" !== g2.stage ? g2.isCompleted || "review" !== g2.stage ? "review" === g2.stage ? (0, eR.f)(f2) ? (0, l.H)(true, eI, { connector: u2 }) : (0, l.H)(true, eF, { connector: u2, query: f2 }) : eM(true, u2, f2) : (0, l.H)(false, eI, { connector: u2 }) : eM(false, u2, f2)), ...v2 ? { expandable: true } : {}, ...p2 ? { sources: e2.sources } : {}, ...void 0 === x2 ? {} : { detail: x2 } }));
    return (0, i.jsx)(T, { displayProps: w2, shellProps: r2 });
  }], 727427);
  let eU = { reviewing: (e2) => n.X._({ id: "XKmNhO", values: { count: e2 } }), reviewed: (e2) => n.X._({ id: "DnlGTq", values: { count: e2 } }), reviewedFor: (e2, i2) => n.X._({ id: "4GJmCL", values: { count: e2, query: i2 } }) }, ez = { live: { id: "AyoeWR" }, done: { id: "iOkPjn" }, liveQuery: { id: "Tsfri-" }, doneQuery: { id: "RrWdGu" } }, eN = (e2, i2) => (0, l.D)(e2, i2, ez);
  e.s(["f", 0, ({ part: e2, shellProps: n2 }) => {
    let r2, a2;
    (0, o.z)();
    let s2 = eO(e2), d2 = A(e2, (0, l.o)(e2, l.C, { icon: eC((e3) => e3.sources.length, t.h4)(e2), label: (r2 = e2.query, a2 = e2.sources.length, e2.isError ? eN(true, r2) : e2.isCompleted || "search" !== e2.stage ? e2.isCompleted || "review" !== e2.stage ? a2 > 0 ? eA(r2, a2, eU) : eN(true, r2) : e_(e2.sources, eU) ?? eN(false, r2) : eN(false, r2)), expandable: true, sources: e2.sources, ...void 0 === s2 ? {} : { detail: s2 } }));
    return (0, i.jsx)(T, { displayProps: d2, shellProps: n2 });
  }], 128639);
  let eL = { reviewing: (e2) => n.X._({ id: "ggKK3I", values: { count: e2, GAMMA_ARTIFACT_PROPER_NOUN: r.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }), reviewed: (e2) => n.X._({ id: "Z1iJK-", values: { count: e2, GAMMA_ARTIFACT_PROPER_NOUN: r.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }), reviewedFor: (e2, i2) => n.X._({ id: "G7FYmZ", values: { count: e2, GAMMA_ARTIFACT_PROPER_NOUN: r.rS, query: i2, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }) }, eX = { live: { id: "2VE7HR", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, done: { id: "2VE7HR", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, liveQuery: { id: "eMz4HH", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, doneQuery: { id: "eMz4HH", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } } }, eE = { live: { id: "EzqsFz", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, done: { id: "EzqsFz", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, liveQuery: { id: "lIIrwn", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, doneQuery: { id: "lIIrwn", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } } }, eW = { id: "HH69X2", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: r.H0 } }, eG = (e2) => (0, l.D)(false, e2, eX), e$ = (e2) => e2.filter((e3) => void 0 !== (0, eT.l)(e3.source) || void 0 !== (0, eT.E)(e3.source));
  e.s(["f", 0, ({ part: e2, shellProps: r2 }) => {
    let a2, s2;
    (0, o.z)();
    let d2 = e$(e2.sources), c2 = eO(e2), u2 = A(e2, (0, l.o)(e2, l.C, { icon: eC((e3) => e3.sources.length, t.h4)(e2), label: (a2 = e2.query, s2 = e2.sources.length, e2.isError ? (0, l.D)(true, a2, eE) : e2.isCompleted || "search" !== e2.stage ? e2.isCompleted || "review" !== e2.stage ? s2 > 0 ? eA(a2, s2, eL) : n.X._(eW) : e_(e$(e2.sources), eL) ?? eG(a2) : eG(a2)), expandable: true, sources: d2, ...void 0 === c2 ? {} : { detail: c2 } }));
    return (0, i.jsx)(T, { displayProps: u2, shellProps: r2 });
  }], 495245);
  let eD = { live: { id: "wNKXsR" }, done: { id: "VjtnzL" } }, eB = () => n.X._({ id: "SuhK7P" });
  e.s(["f", 0, ({ part: e2, shellProps: t2 }) => {
    (0, o.z)();
    let n2 = A(e2, (0, l.o)(e2, eB, { icon: C(Y.k)(e2), label: (0, l.H)(e2.isCompleted, eD) }));
    return (0, i.jsx)(T, { displayProps: n2, shellProps: t2 });
  }], 907104), e.s(["f", 0, ({ part: e2, shellProps: r2 }) => {
    (0, o.z)();
    let a2 = eO(e2), s2 = A(e2, (0, l.o)(e2, l.C, { icon: eC((e3) => e3.sources.length, t.h4)(e2), label: e2.isCompleted ? n.X._({ id: "ssIiww", values: { 0: e2.sources.length } }) : n.X._({ id: "L5_SOu" }), expandable: true, sources: e2.sources, ...void 0 === a2 ? {} : { detail: a2 } }));
    return (0, i.jsx)(T, { displayProps: s2, shellProps: r2 });
  }], 529355);
  let eH = { live: { id: "jbwuKH" }, done: { id: "3zeqGI" } };
  e.s(["f", 0, ({ part: e2, shellProps: r2 }) => {
    (0, o.z)();
    let a2 = A(e2, (0, l.o)(e2, () => "mini" === e2.form.surface ? n.X._({ id: "25w2g6" }) : (0, l.V)(), { icon: C(t.jG)(e2), label: ((e3) => {
      if ("tab" === e3.form.surface) return (0, l.H)(e3.isCompleted, eH);
      let i2 = e3.form.questionCount;
      return e3.isCompleted ? n.X._({ id: "pXgq2u", values: { count: i2 } }) : n.X._({ id: "_mA7jQ", values: { count: i2 } });
    })(e2) }));
    return (0, i.jsx)(T, { displayProps: a2, shellProps: r2 });
  }], 717078);
}, 670962, (e) => {
  "use strict";
  var i = e.i(358280), t = e.i(191788), n = e.i(308254), o = e.i(103104), r = e.i(220029);
  let l = [{ id: "working-on-your-gamma", rarity: r.s.Common, text: { id: "q-Kknd", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } } }, { id: "still-working", rarity: r.s.Common, text: { id: "66_bKi" } }, { id: "putting-it-together", rarity: r.s.Common, text: { id: "SoekFJ" } }, { id: "making-it-look-right", rarity: r.s.Common, text: { id: "MBVHXQ" } }], a = [{ id: "en-good-even-better", rarity: r.s.Common, text: "Making something good even better" }, { id: "en-every-detail", rarity: r.s.Common, text: "Giving every detail some attention" }, { id: "en-making-you-look-good", rarity: r.s.Uncommon, text: "Making you look good" }, { id: "en-front-row-worthy", rarity: r.s.Uncommon, text: "Front row worthy, in progress" }, { id: "en-coming-together", rarity: r.s.Uncommon, text: "Coming together nicely" }, { id: "en-colors-get-along", rarity: r.s.Rare, text: "Convincing the colors to get along" }, { id: "en-faster-than-by-hand", rarity: r.s.Rare, text: "Still faster than doing it by hand" }, { id: "en-arguing-with-a-bullet", rarity: r.s.Rare, text: "Arguing with a bullet point and winning" }, { id: "en-quack-quack", rarity: r.s.Legendary, text: "Quack quack, still working" }], s = (e2) => e2 === n.DEFAULT_GAMMA_LOCALE ? [...l, ...a] : l, d = { [r.s.Common]: 0.6, [r.s.Uncommon]: 0.35, [r.s.Rare]: 0.048, [r.s.Legendary]: 2e-3 }, c = (e2, i2, n2, o2 = false) => {
    let [l2, a2] = (0, t.useState)(null);
    return (0, t.useEffect)(() => {
      let t2;
      if (!e2) return;
      let l3 = 0, s2 = setInterval(() => {
        if (l3 += 1, o2 && l3 % 2 == 0) return void a2(null);
        let e3 = ((e4, i3, t3 = Math.random) => {
          let n3 = e4.filter((e5) => e5.id !== i3), o3 = (0, r.u)(n3, d, t3());
          if (void 0 === o3) return;
          let l4 = n3.filter((e5) => e5.rarity === o3);
          return l4[Math.floor(t3() * l4.length)];
        })(i2, t2);
        void 0 !== e3 && (t2 = e3.id, a2(e3));
      }, n2);
      return () => {
        clearInterval(s2), a2(null);
      };
    }, [e2, i2, n2, o2]), e2 ? l2 : null;
  }, u = (e2, i2) => "string" == typeof e2.text ? e2.text : i2._(e2.text);
  e.s(["A", 0, d, "K", 0, 3e4, "s", 0, a, "F", 0, l, "m", 0, s, "t", 0, u, "e", 0, c, "B", 0, (e2) => {
    let { i18n: n2 } = (0, i.z)(), o2 = c(e2, (0, t.useMemo)(() => s(n2.locale), [n2.locale]), 3e4, true);
    return null === o2 ? null : u(o2, n2);
  }]);
}, 158619, 399778, 163007, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), n = e.i(970346), o = e.i(887527), r = e.i(191788), l = e.i(89005), a = e.i(24951), s = e.i(650555), d = e.i(654656), c = e.i(870213), u = e.i(589566), f = e.i(65053), p = e.i(555145), h = e.i(809701), m = e.i(530521), g = e.i(524473), v = e.i(541075);
  e.i(795399);
  var x = e.i(919575), b = e.i(358280), y = e.i(443657), w = e.i(70841), S = e.i(781660), j = e.i(13929), k = e.i(217128), R = e.i(142981), T = e.i(214445), _ = e.i(470617), A = e.i(440975), C = e.i(359713), O = e.i(115346);
  let P = (e2) => {
    let i2 = (0, T.s)(), t2 = void 0 !== e2 && (0, C.f)(e2) ? e2 : null, n2 = void 0 === e2 || null !== t2 ? [] : [e2], o2 = (0, O.e)(n2), [r2] = (0, _.f)(t2 ? i2?.files ?? null : null, i2?.client ?? null, t2 ? [t2] : []);
    if (void 0 === e2) return;
    if (null !== t2) return { title: r2?.name ?? "", thumbnailUrl: void 0 };
    let l2 = o2?.find((i3) => (0, A.S)(i3, e2)), a2 = l2?.name;
    return { title: "string" == typeof a2 && "" !== a2 ? a2 : (0, A.D)(e2), thumbnailUrl: l2?.thumbnail ?? void 0 };
  };
  e.s(["f", 0, P], 399778);
  let I = ({ source: e2, live: n2, onSourceClick: l2, onOpenFile: s2 }) => {
    let c2 = F(e2.source), { title: u2, domain: x2, thumbnailUrl: j2, meta: T2, format: _2, openTarget: A2, noAccess: C2, reviewing: O2, tooltipAlwaysOpen: P2, destinationIcon: I2, actionLabel: M2 } = (0, S.f)(e2, { live: n2, media: c2 }), { layout: U, leadingIcon: z } = (0, f.G)(e2.source), N = (0, f.g)(e2.source), L = (0, m.s)("colors", R.E), X = (0, r.useRef)(null), E = (0, k.f)(X, u2, !P2), W = "none" !== A2.kind, G = void 0 === x2 ? u2 : (0, i.jsxs)(d.f, { align: "start", spacing: 0, children: [(0, i.jsx)(o.f, { children: u2 }), (0, i.jsx)(o.f, { fontWeight: "normal", children: x2 })] }), $ = { linkProps: { ...W ? { href: N, isExternal: true, target: "_blank", rel: "noopener noreferrer" } : { as: "div" }, mx: R.x, border: "1px solid", display: "flex", alignItems: "center", overflow: "hidden", cursor: W ? "pointer" : "default", "data-reviewing": O2 ? "true" : "false", "data-layout": U, onClick: W ? (e3) => {
      void 0 !== s2 && "ref" === A2.kind && (e3.preventDefault(), s2(A2.ref, A2.hint)), l2?.();
    } : void 0, sx: W ? { "&:focus-visible": { outline: "none", boxShadow: `0 0 0 2px ${L}` }, "&:focus-visible .activity-destination": { opacity: 1 }, "&:hover": { background: R.L, textDecoration: "none" }, "&:hover .activity-destination": { opacity: 1 } } : { "&:hover": { textDecoration: "none" } } }, reviewing: O2, title: u2, renderTitle: ({ fontSize: e3, color: n3, flex: r2 }) => (0, i.jsx)(h.f, { label: G, isDisabled: !P2 && !E, openDelay: 500, children: (0, i.jsx)(t.f, { ref: X, minW: 0, flex: r2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", children: (0, i.jsx)(o.f, { as: "span", fontSize: e3, fontWeight: "semibold", color: n3, children: u2 }) }) }), trailing: (0, i.jsxs)(i.Fragment, { children: [C2 && (0, i.jsxs)(p.f, { spacing: "4px", ms: "auto", flexShrink: 0, whiteSpace: "nowrap", fontSize: "11.5px", fontWeight: "semibold", color: R.q.errorIcon, children: [(0, i.jsx)(v.f, { icon: g.AF, fontSize: "12px" }), (0, i.jsx)(o.f, { fontSize: "11.5px", children: (0, i.jsx)(b.O, { id: "oPoLg-" }) })] }), W && (0, i.jsx)(h.f, { label: M2, openDelay: 500, children: (0, i.jsx)(t.f, { className: "activity-destination", boxSize: `${R.p}px`, flex: "none", ms: "auto", display: "flex", alignItems: "center", justifyContent: "center", color: (0, a.u)("faint"), opacity: 0, transition: "opacity 0.15s", children: (0, i.jsx)(v.f, { icon: I2, fontSize: `${R.p}px` }) }) })] }) };
    return "thumbnail" === z ? (0, i.jsx)(y.f, { shell: $, thumbnailUrl: j2, meta: T2, format: _2 }) : (0, i.jsx)(w.f, { shell: $, leadingIcon: z, iconUrl: (0, f.t)(e2.source) });
  }, F = (e2) => {
    let i2 = "gamma" === e2.type ? (0, f.l)(e2) : void 0, t2 = (0, j.b)(i2 ?? "", "gamma" === e2.type ? e2.title : void 0), n2 = P("template" === e2.type ? e2.ari : void 0);
    if ("gamma" === e2.type) {
      let { thumbnailUrl: i3, format: n3 } = t2;
      return { title: e2.title ?? t2.title, ...void 0 === i3 ? {} : { thumbnailUrl: i3 }, ...void 0 !== n3 && (0, x.f)(n3) ? { format: n3 } : {} };
    }
    if (void 0 !== n2) {
      let { title: e3, thumbnailUrl: i3 } = n2;
      return { title: e3, ...void 0 === i3 ? {} : { thumbnailUrl: i3 } };
    }
  }, M = ({ sources: e2, live: t2, onSourceClick: n2, onOpenFile: o2 }) => {
    let l2 = e2.some((e3) => "card" === (0, f.G)(e3.source).layout) ? "card" : "compact", a2 = (0, R.v)(l2), s2 = e2.length > a2, p2 = (0, r.useRef)(null), { isAtTop: h2, hasOverflow: m2, onScroll: g2 } = (0, c.f)(p2);
    return (0, i.jsx)(d.f, { ref: p2, align: "stretch", spacing: `${R.M}px`, maxH: s2 ? `${(0, R.N)(l2)}px` : void 0, overflowY: s2 ? "auto" : void 0, py: "2px", onScroll: s2 ? g2 : void 0, sx: s2 ? (0, u.f)({ isAtTop: h2, hasOverflow: m2 }) : void 0, "data-testid": "activity-sources", children: e2.map((e3) => (0, i.jsx)(I, { source: e3, live: t2, onSourceClick: n2, onOpenFile: o2 }, (0, f.Q)(e3.source))) });
  };
  e.s(["f", 0, ({ displayProps: e2, toggleState: d2, prefersReducedMotion: c2, onOpenFile: u2 }) => {
    let { sources: f2, live: p2, loading: h2, detail: m2, media: g2, toggleable: v2 } = e2, x2 = (0, r.useRef)(null), b2 = (0, r.useRef)(null);
    if ((0, l.f)({ innerRef: b2, outerRef: x2, open: d2.open, reduceMotion: c2 }), !v2) return null;
    let y2 = void 0 === m2 ? null : (0, i.jsx)(o.f, { fontSize: "12.5px", color: (0, a.u)("muted"), px: "8px", pt: "6px", pb: "4px", "data-testid": "activity-detail", children: m2 });
    return (0, i.jsx)(n.f, { in: d2.open, animateOpacity: true, unmountOnExit: true, children: (0, i.jsx)(t.f, { ref: x2, "data-testid": "activity-content", overflow: "hidden", children: (0, i.jsx)(t.f, { ref: b2, ps: "16px", pt: "2px", pb: "4px", children: f2.length > 0 ? (0, i.jsxs)(i.Fragment, { children: [y2, g2, (0, i.jsx)(M, { sources: f2, live: p2, onSourceClick: d2.pinOpen, onOpenFile: u2 })] }) : h2 ? (0, i.jsx)(s.f, {}) : (0, i.jsxs)(i.Fragment, { children: [y2, g2] }) }) }) });
  }], 158619), e.s(["f", 0, ({ startedAt: e2, endedAt: t2, tooltip: n2 }) => {
    if (void 0 === e2 || void 0 === t2) return null;
    let r2 = t2 - e2;
    if (!Number.isFinite(r2) || r2 < 0) return null;
    let l2 = (0, i.jsxs)(o.f, { as: "span", flexShrink: 0, color: "orange.500", fontFamily: "mono", fontSize: "10px", "data-testid": "activity-timing", children: ["(", ((e3) => {
      let i2 = e3 / 1e3;
      if (i2 < 60) return `${i2.toFixed(1)}s`;
      let t3 = Math.round(i2), n3 = Math.floor(t3 / 60), o2 = t3 % 60;
      return 0 === o2 ? `${n3}m` : `${n3}m ${o2}s`;
    })(r2), ")"] });
    return void 0 === n2 ? l2 : (0, i.jsx)(h.f, { label: n2, placement: "top", openDelay: 300, children: l2 });
  }], 163007);
}, 443657, 70841, 781660, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(555145), n = e.i(382167), o = e.i(887527), r = e.i(654656), l = e.i(524473), a = e.i(541075), s = e.i(358280), d = e.i(979928), c = e.i(229478), u = e.i(201313), f = e.i(142981);
  let p = c.d.md;
  e.s(["f", 0, ({ shell: { linkProps: e2, reviewing: h2, title: m2, renderTitle: g2, trailing: v2 }, thumbnailUrl: x2, meta: b, format: y }) => {
    let { cardBg: w, cardBorder: S, titleColor: j, mutedColor: k } = (0, c.Q)();
    return (0, i.jsx)(n.f, { ...e2, h: p.tile, flexShrink: 0, ps: 0, pe: p.pad, borderRadius: "md", boxShadow: "sm", borderColor: S, bg: h2 ? f.L : w, children: (0, i.jsxs)(t.f, { className: "activity-source", w: "100%", h: "100%", minW: "0", spacing: p.pad, align: "center", position: "relative", transition: "background 0.15s", children: [(0, i.jsx)(u.V, { title: m2, thumbnailUrl: x2 }), (0, i.jsxs)(r.f, { align: "stretch", spacing: 0, minW: 0, flex: 1, children: [g2({ fontSize: p.nameFontSize, color: j }), "template" === b && (0, i.jsxs)(t.f, { spacing: 1, minW: 0, color: k, fontSize: p.metaFontSize, children: [(0, i.jsx)(a.f, { icon: l.j4, fixedWidth: true }), (0, i.jsx)(o.f, { fontSize: p.metaFontSize, noOfLines: 1, minW: 0, children: (0, i.jsx)(s.O, { id: "_K2CvV" }) })] }), "format" === b && void 0 !== y && (0, i.jsx)(o.f, { fontSize: p.metaFontSize, color: k, noOfLines: 1, minW: 0, children: d.m[y].name() })] }), v2] }) });
  }], 443657);
  var h = e.i(428683), m = e.i(818315), g = e.i(24951);
  let v = ({ leadingIcon: e2, iconUrl: t2 }) => "favicon" === e2 ? (0, i.jsx)(m.f, { src: t2 ?? "", boxSize: `${f.P}px`, borderRadius: "6px", flexShrink: 0, alt: "", fallback: (0, i.jsx)(h.f, { boxSize: `${f.P}px`, borderRadius: "6px", bg: (0, g.u)("border"), flexShrink: 0 }) }) : (0, i.jsx)(h.f, { boxSize: `${f.P}px`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: (0, g.u)("faint"), children: (0, i.jsx)(a.f, { icon: l.vB, fontSize: `${f.P}px` }) });
  e.s(["f", 0, ({ shell: { linkProps: e2, reviewing: o2, renderTitle: r2, trailing: l2 }, leadingIcon: a2, iconUrl: s2 }) => (0, i.jsx)(n.f, { ...e2, minH: `${f.j}px`, ps: "10px", pe: "10px", borderRadius: `${f.o}px`, borderColor: (0, g.u)("border"), bg: o2 ? f.L : f.q.surface, children: (0, i.jsxs)(t.f, { className: "activity-source", w: "100%", h: "100%", minW: "0", spacing: "9px", align: "center", position: "relative", transition: "background 0.15s", children: [(0, i.jsx)(v, { leadingIcon: a2, iconUrl: s2 }), r2({ fontSize: "13px", color: (0, g.u)("ink"), flex: 1 }), l2] }) })], 70841);
  var x = e.i(65053);
  e.s(["f", 0, (e2, { live: i2, media: t2 }) => {
    let n2 = e2.source, o2 = (0, x.o)(e2), r2 = (0, x.G)(n2), { title: l2, domain: a2 } = void 0 === t2 ? (0, x.R)(n2) : { title: t2.title, domain: void 0 }, s2 = "ref" === r2.openTarget ? ((e3) => {
      switch (e3.type) {
        case "gamma":
          return (0, x.l)(e3);
        case "file":
          return (0, x.v)(e3);
        default:
          return;
      }
    })(n2) : void 0, d2 = t2?.title ?? (0, x.f)(n2), c2 = "none" === r2.openTarget ? { kind: "none" } : void 0 === s2 ? { kind: "external" } : { kind: "ref", ref: s2, ...void 0 === d2 ? {} : { hint: d2 } };
    return { title: l2, ...void 0 === a2 ? {} : { domain: a2 }, ...t2?.thumbnailUrl === void 0 ? {} : { thumbnailUrl: t2.thumbnailUrl }, ...t2?.format === void 0 ? {} : { format: t2.format }, meta: r2.meta, openTarget: c2, noAccess: "noAccess" === o2, reviewing: i2 && ("reviewing" === o2 || "reviewed" === o2), tooltipAlwaysOpen: r2.tooltipAlwaysOpen, destinationIcon: r2.destinationIcon, actionLabel: r2.actionLabel() };
  }], 781660);
}, 65053, 612500, (e) => {
  "use strict";
  let i;
  e.i(723844);
  var t = e.i(294608), n = e.i(227350);
  e.i(323641);
  var o = e.i(787077), r = e.i(985960), l = e.i(242349), a = e.i(576897), s = e.i(67348), d = e.i(855677), c = e.i(644445), u = e.i(617984), f = e.i(29586), p = e.i(439600), h = e.i(259644);
  let m = "opened", g = (e2) => e2 ? (0, p.f)(h.F, { [m]: e2 }) : h.F;
  e.s(["P", 0, m, "_", 0, (e2) => e2[m] ?? null, "v", 0, g], 612500);
  let v = (e2) => void 0 !== e2.ari ? e2.ari : void 0 !== e2.gammaId ? (0, t.f)((0, n.f)({ fileId: e2.gammaId, pageId: e2.gammaId })) : void 0, x = (e2) => void 0 !== e2.url ? e2.url : void 0 !== e2.gammaId ? (0, a.K)({ docId: e2.gammaId }) : void 0, b = (e2) => g((0, t.f)({ scheme: "file", path: (0, o.f)(e2.path) })), y = (e2) => {
    switch (e2.type) {
      case "web":
        return e2.url;
      case "gamma": {
        let i2 = x(e2), t2 = v(e2);
        return i2 ?? t2 ?? i2 ?? "";
      }
      case "file":
        return b(e2);
      case "notionPage":
        return e2.url ?? `https://app.notion.com/p/${e2.pageId}`;
      case "slackChannel":
      case "slackThread":
        return "slackChannel" === e2.type ? `https://slack.com/archives/${e2.channelId}` : `https://slack.com/archives/${e2.channelId}/p${e2.messageTs.replace(/\./g, "")}`;
      case "template":
        return e2.ari;
    }
  }, w = (e2) => {
    switch (e2.type) {
      case "web":
      case "gamma":
      case "notionPage":
        return e2.title;
      case "file":
        return "" === e2.name ? void 0 : e2.name;
      case "slackChannel":
      case "slackThread":
        if (void 0 === e2.name) return "slackThread" === e2.type ? "Thread" : e2.channelId;
        let i2 = e2.name.startsWith("#") ? e2.name : `#${e2.name}`;
        return "slackThread" === e2.type ? `${i2} thread` : i2;
      case "template":
        return;
    }
  }, S = (e2) => (i ??= { web: f.f, gamma: c.f, file: d.f, notionPage: s.f, slackChannel: s.f, slackThread: s.f, template: u.f })[e2];
  e.s(["v", 0, b, "l", 0, v, "E", 0, x, "G", 0, (e2) => S(e2.type), "g", 0, y, "t", 0, (e2) => {
    switch (e2.type) {
      case "web":
        return (0, l.e)(e2.url);
      case "notionPage":
        return (0, r.t)((0, r.R)(r.X.NOTION));
      case "slackChannel":
      case "slackThread":
        return (0, r.t)((0, r.R)(r.X.SLACK));
      case "gamma":
      case "file":
      case "template":
        return;
    }
  }, "Q", 0, (e2) => {
    switch (e2.type) {
      case "web":
        return e2.url;
      case "gamma": {
        let i2 = v(e2), t2 = x(e2);
        return i2 ?? t2 ?? "";
      }
      case "file":
        return (0, o.f)(e2.path);
      case "notionPage":
        return e2.pageId;
      case "slackChannel":
        return e2.channelId;
      case "slackThread":
        return `${e2.channelId}:${e2.messageTs}`;
      case "template":
        return e2.ari;
    }
  }, "o", 0, (e2) => true === e2.accessError ? "noAccess" : e2.current ? "reviewing" : e2.reviewed ? "reviewed" : "found", "f", 0, w, "R", 0, (e2) => {
    let i2 = ((e3) => {
      try {
        return new URL(e3).host;
      } catch {
        return e3;
      }
    })(y(e2)), t2 = w(e2) ?? i2;
    return S(e2.type).tooltipAlwaysOpen && t2 !== i2 ? { title: t2, domain: i2 } : { title: t2 };
  }], 65053);
}, 152933, 904702, 752190, 142981, 89005, 650555, 787077, 67348, 855677, 644445, 617984, 29586, (e) => {
  "use strict";
  var i = e.i(408122);
  let t = (e2) => void 0 === e2 || "" === e2;
  e.s(["f", 0, t], 904702);
  let n = (e2, t2) => {
    let n2 = "values" in e2 && null !== e2.values && "object" == typeof e2.values ? e2.values : void 0;
    if (void 0 === n2 && void 0 === t2) return i.X._(e2);
    let o2 = { ...e2, values: { ...n2, ...t2 } };
    return i.X._(o2);
  };
  e.s(["P", 0, () => i.X._({ id: "dX88Jy" }), "A", 0, () => i.X._({ id: "0-CrEP" }), "H", 0, (e2, i2, t2) => n(e2 ? i2.done : i2.live, t2), "V", 0, () => i.X._({ id: "yPrdkX" }), "D", 0, (e2, i2, o2, r2) => t(i2) ? n(e2 ? o2.done : o2.live, r2) : n(e2 ? o2.doneQuery : o2.liveQuery, { ...r2, query: i2 }), "C", 0, () => i.X._({ id: "qLg-O-" }), "w", 0, (e2, i2, t2, o2) => void 0 === i2 || "" === i2 ? n(e2 ? t2.doneUntitled : t2.liveUntitled, o2) : n(e2 ? t2.doneTitled : t2.liveTitled, { ...o2, title: i2 }), "o", 0, (e2, i2, t2) => e2.isError ? { icon: t2.icon, label: i2(), ...void 0 === t2.expandable ? {} : { expandable: t2.expandable }, ...void 0 === t2.sources ? {} : { sources: t2.sources } } : t2], 152933);
  var o = e.i(707065), r = e.i(735355);
  let l = o.q`
  from { opacity: 0; transform: translateY(${r.Z}px); }
  to   { opacity: 1; transform: translateY(0); }
`, a = o.q`
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
`, s = (e2) => e2 ? void 0 : `${a} 1.4s ease-in-out infinite`, d = (e2) => e2 ? void 0 : `${a} 1.4s ease-in-out infinite 0.2s`;
  e.s(["a", 0, (e2) => e2 ? void 0 : "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)", "F", 0, (e2) => e2 ? void 0 : `${l} ${r.e}s ease-out`, "s", 0, s, "u", 0, d], 752190);
  var c = e.i(24951);
  let u = (0, c.u)("washfaint"), f = (e2) => "card" === e2 ? 3 : 5, p = (e2) => {
    let i2 = f(e2);
    return i2 * ("card" === e2 ? 64 : 38) + (i2 - 1) * 6;
  };
  p("compact"), e.s(["L", 0, u, "j", 0, 38, "o", 0, 10, "J", 0, "-10px", "$", 0, "-16px", "U", 0, "6px", "s", 0, 8, "E", 0, "deepspace.600", "p", 0, 12, "P", 0, 16, "M", 0, 6, "x", 0, "2px", "q", 0, { errorIcon: "red.500", surface: "white" }, "N", 0, p, "v", 0, f], 142981);
  var h = e.i(191788);
  e.s(["f", 0, ({ innerRef: e2, outerRef: i2, open: t2, reduceMotion: n2 }) => {
    (0, h.useLayoutEffect)(() => {
      if (!t2) return;
      let o2 = e2.current, r2 = i2.current;
      if (!o2 || !r2) return;
      let l2 = -1, a2 = (e3) => {
        let i3 = Math.round(e3);
        if (i3 === l2) return;
        let t3 = l2 >= 0 && !n2;
        l2 = i3, r2.style.transition = t3 ? "height 200ms ease-out" : "none", r2.style.height = `${i3}px`;
      };
      if (a2(o2.offsetHeight), "u" < typeof ResizeObserver) return;
      let s2 = new ResizeObserver((e3) => {
        let i3 = e3[0];
        if (i3) {
          let e4;
          a2((e4 = i3.borderBoxSize?.[0], e4?.blockSize ?? i3.contentRect.height));
        }
      });
      return s2.observe(o2), () => s2.disconnect();
    }, [e2, i2, t2, n2]);
  }], 89005);
  var m = e.i(391398), g = e.i(428683), v = e.i(879913), x = e.i(654656);
  e.s(["f", 0, () => {
    let e2 = (0, v.f)(), i2 = s(e2), t2 = d(e2);
    return (0, m.jsxs)(x.f, { align: "stretch", spacing: "10px", px: "8px", pt: "8px", pb: "10px", children: [(0, m.jsx)(g.f, { h: "9px", w: "62%", borderRadius: "5px", bg: (0, c.u)("canvas2"), animation: i2 }), (0, m.jsx)(g.f, { h: "9px", w: "44%", borderRadius: "5px", bg: (0, c.u)("canvas2"), animation: t2 })] });
  }], 650555);
  var b = e.i(658580);
  e.s(["f", () => b.Y], 787077);
  var y = e.i(524473);
  let w = { layout: "compact", leadingIcon: "favicon", meta: "none", openTarget: "external", tooltipAlwaysOpen: true, destinationIcon: y.MR, actionLabel: () => i.X._({ id: "rzsnWp" }) };
  e.s(["f", 0, w], 67348);
  let S = { layout: "compact", leadingIcon: "file", meta: "none", openTarget: "ref", tooltipAlwaysOpen: false, destinationIcon: y.t6, actionLabel: () => i.X._({ id: "fd-Ee3" }) };
  e.s(["f", 0, S], 855677);
  var j = e.i(103104);
  let k = { layout: "card", leadingIcon: "thumbnail", meta: "format", openTarget: "ref", tooltipAlwaysOpen: false, destinationIcon: y.Rc, actionLabel: () => i.X._({ id: "ZKEQH0", values: { GAMMA_ARTIFACT_PROPER_NOUN: j.rS } }) };
  e.s(["f", 0, k], 644445);
  let R = { layout: "card", leadingIcon: "thumbnail", meta: "template", openTarget: "none", tooltipAlwaysOpen: false, destinationIcon: y.Rc, actionLabel: () => "" };
  e.s(["f", 0, R], 617984);
  let T = { layout: "compact", leadingIcon: "favicon", meta: "none", openTarget: "external", tooltipAlwaysOpen: true, destinationIcon: y.MR, actionLabel: () => i.X._({ id: "rzsnWp" }) };
  e.s(["f", 0, T], 29586);
}, 220029, (e) => {
  "use strict";
  var i, t = e.i(391398), n = e.i(358280), o = e.i(103104), r = e.i(644315), l = ((i = {}).Common = "common", i.Uncommon = "uncommon", i.Rare = "rare", i.Legendary = "legendary", i);
  let a = ["common", "uncommon", "rare", "legendary"], s = (0, t.jsx)(n.O, { id: "5K2OZg" }), d = { id: "make-for-you", title: s }, c = { common: [d, { id: "make-today", title: (0, t.jsx)(n.O, { id: "onUELQ" }) }, { id: "making-today", title: (0, t.jsx)(n.O, { id: "awXObT" }) }, { id: "want-to-create", title: (0, t.jsx)(n.O, { id: "jQ3pr7" }) }, { id: "make-together", title: (0, t.jsx)(n.O, { id: "8izEJN" }) }, { id: "make-something-great", title: (0, t.jsx)(n.O, { id: "UZ8WWP" }) }, { id: "start-something-new", title: (0, t.jsx)(n.O, { id: "iHKON5" }) }, { id: "bring-ideas-to-life", title: (0, t.jsx)(n.O, { id: "N0cFfs" }) }, { id: "where-should-we-start", title: (0, t.jsx)(n.O, { id: "e8p_gg" }) }, { id: "half-an-idea", title: (0, t.jsx)(n.O, { id: "nGDdX4" }) }, { id: "no-wrong-way-to-start", title: (0, t.jsx)(n.O, { id: "n_281s" }) }, { id: "what-are-we-designing", title: (0, t.jsx)(n.O, { id: "Y99D61" }) }, { id: "what-needs-making", title: (0, t.jsx)(n.O, { id: "sU8Jfj" }) }, { id: "where-should-we-begin", title: (0, t.jsx)(n.O, { id: "Z_7zpD" }) }, { id: "big-ideas-welcome", title: (0, t.jsx)(n.O, { id: "fU4Ddl" }) }, { id: "ready-to-work", title: (0, t.jsx)(n.O, { id: "3Q0sdU" }) }, { id: "time-to-create", title: (0, t.jsx)(n.O, { id: "hpiIUR" }) }, { id: "lets-make-it-happen", title: (0, t.jsx)(n.O, { id: "MWg4Fw" }) }, { id: "nice-to-see-you", title: ({ name: e2 }) => (0, t.jsx)(n.O, { id: "jZlT23", values: { name: e2 } }) }, { id: "best-ideas-start-here", title: (0, t.jsx)(n.O, { id: "uQqlP9" }) }, { id: "good-things-ahead", title: (0, t.jsx)(n.O, { id: "mZKRi0" }) }, { id: "bring-what-you-have", title: (0, t.jsx)(n.O, { id: "I3GNp7" }) }, { id: "ready-when-you-are", title: (0, t.jsx)(n.O, { id: "dBlxhz" }) }, { id: "no-magic-words", title: (0, t.jsx)(n.O, { id: "vrTNB6" }) }, { id: "it-all-starts-here", title: (0, t.jsx)(n.O, { id: "absqm_" }) }, { id: "made-to-be-seen", title: (0, t.jsx)(n.O, { id: "rhKBLG" }) }, { id: "keep-good-ideas-coming", title: (0, t.jsx)(n.O, { id: "LR6uoK" }) }, { id: "shared-morning", title: ({ name: e2 }) => (0, t.jsx)(n.O, { id: "VLYDqW", values: { name: e2 } }), shouldShow: (0, r.S)(4, 7) }, { id: "good-morning", title: (0, t.jsx)(n.O, { id: "_vPDR-" }), shouldShow: (0, r.S)(5, 11) }, { id: "good-afternoon", title: ({ name: e2 }) => (0, t.jsx)(n.O, { id: "su2sZD", values: { name: e2 } }), shouldShow: (0, r.S)(12, 18) }, { id: "good-evening", title: ({ name: e2 }) => (0, t.jsx)(n.O, { id: "o3183s", values: { name: e2 } }), shouldShow: (0, r.S)(18, 24) }], uncommon: [{ id: "story-needs-telling", title: (0, t.jsx)(n.O, { id: "6UiqRL" }) }, { id: "great-ideas-looked-strange", title: (0, t.jsx)(n.O, { id: "Nh3kno" }) }, { id: "glad-youre-here", title: (0, t.jsx)(n.O, { id: "2DQdkm" }) }, { id: "notes-but-gorgeous", title: (0, t.jsx)(n.O, { id: "HEfsNF" }) }, { id: "shared-always", title: (0, t.jsx)(n.O, { id: "eovpZX" }) }, { id: "shared-afternoon", title: (0, t.jsx)(n.O, { id: "TSfZA1" }), shouldShow: (0, r.S)(12, 18) }, { id: "shared-weekend", title: (0, t.jsx)(n.O, { id: "AbNIom", values: { GAMMA_PROPER_NOUN: o.Wk } }), shouldShow: r.N }], rare: [], legendary: [] }, u = { common: [{ id: "en-all-you", title: "Tell them it was all you (it was)" }, { id: "en-this-is-where-it-begins", title: "This is where it begins" }, { id: "en-soon-to-be-your-best-work", title: "Soon to be your best work" }, { id: "en-start-with-a-sentence", title: "Start with a sentence" }, { id: "en-tools-for-imagination", title: "Tools for your imagination" }, { id: "en-ideas-run-wild", title: "Let your ideas run wild" }, { id: "en-whats-the-big-idea", title: "What\u2019s the big idea?" }, { id: "en-whats-brewing", title: ({ name: e2 }) => `What\u2019s brewing, ${e2}?` }, { id: "en-howdy", title: ({ name: e2 }) => `Howdy, ${e2}` }, { id: "en-will-come-together", title: "This will come together" }, { id: "en-something-good-about-to-exist", title: "Something good is about to exist" }, { id: "en-trust-messy-draft", title: "Trust the messy draft" }, { id: "en-ideal-conditions", title: "Ideal conditions for making things" }, { id: "en-set-your-idea-loose", title: "Set your idea loose" }, { id: "en-lets-work", title: "Let\u2019s work" }, { id: "en-move-fast-make-things", title: "Move fast and make things" }, { id: "en-think-inside-the-box", title: "Think inside the box" }, { id: "en-always-happy-to-see-you", title: "Always happy to see you" }, { id: "en-whats-the-plan", title: ({ name: e2 }) => `What\u2019s the plan, ${e2}?` }, { id: "en-universe-deserves-this", title: "The universe needs your ideas" }, { id: "en-ready-for-action", title: "Ready for action" }, { id: "en-walls-of-text-welcome", title: "Walls of text welcome" }, { id: "en-morning", title: ({ name: e2 }) => `${e2}! Coffee kicked in yet?`, shouldShow: (0, r.S)(5, 12) }, { id: "en-rise-and-slide", title: "Rise and slide", shouldShow: (0, r.S)(8, 11) }, { id: "en-another-masterpiece", title: "Another day, another masterpiece", shouldShow: (0, r.S)(8, 11) }, { id: "en-great-work-incoming", title: "Great work incoming", shouldShow: (0, r.S)(8, 11) }, { id: "en-done-by-lunch", title: "Done by lunch", shouldShow: (0, r.S)(9, 12) }, { id: "en-afternoon", title: ({ name: e2 }) => `Oh hey, ${e2}! Time to slide`, shouldShow: (0, r.S)(12, 18) }, { id: "en-afternoon-is-young", title: "The afternoon is young", shouldShow: (0, r.S)(13, 15) }, { id: "en-golden-hour", title: "The golden hour for ideas", shouldShow: (0, r.S)(16, 18) }, { id: "en-evening", title: ({ name: e2 }) => `${e2} after dark`, shouldShow: (0, r.S)(18, 24) }, { id: "en-night", title: ({ name: e2 }) => `${e2} at night`, shouldShow: (0, r.S)(22, 24) }, { id: "en-moon-on-your-side", title: "The moon\u2019s on your side (us too)", shouldShow: (0, r.S)(21, 24) }, { id: "en-happy-friday", title: ({ name: e2 }) => `Happy Friday, ${e2}!`, shouldShow: (0, r.b)(r.o.Friday) }, { id: "en-no-deadlines-in-sight", title: "No deadlines in sight", shouldShow: (0, r.b)(r.o.Saturday) }, { id: "en-make-monday-count", title: "Make Monday count", shouldShow: (0, r.b)(r.o.Sunday) }, { id: "en-weekend-ideas", title: "Weekend ideas welcome", shouldShow: r.N }], uncommon: [{ id: "en-blink-of-ai", title: "Create in the blink of AI" }, { id: "en-beautiful-by-default", title: "Beautiful by default" }, { id: "en-presentation-is-everything", title: "Presentation is everything" }, { id: "en-always", title: ({ name: e2 }) => `Someone stop ${e2}! (jk never stop)` }, { id: "en-now-were-talking", title: "Now we\u2019re talking" }, { id: "en-whats-the-vibe", title: "What\u2019s the vibe today?" }, { id: "en-boredinary", title: "Break out of the boredinary" }, { id: "en-chaos-in-clarity-out", title: "Chaos in, clarity out" }, { id: "en-bet-on-weird-idea", title: "Bet on the weird idea" }, { id: "en-all-hands-on-deck", title: "All hands on deck" }, { id: "en-whats-on-deck", title: "What\u2019s on deck?" }, { id: "en-steps-up-to-plate", title: ({ name: e2 }) => `${e2} steps up to the plate` }, { id: "en-take-the-wheel", title: "Take the wheel" }, { id: "en-good-day-your-idea", title: "Good day to be your idea" }, { id: "en-love-at-first-slide", title: "Love at first slide" }, { id: "en-remember-brilliant", title: "Remember you are brilliant" }, { id: "en-room-for-whatever", title: "Room for whatever you\u2019re thinking" }, { id: "en-right-place", title: "You\u2019ve come to the right place" }, { id: "en-rough-material-welcome", title: "Rough material welcome" }, { id: "en-here-for-it", title: "Here for it" }, { id: "en-taste-is-all-you-need", title: "Your taste is all you need" }, { id: "en-go-viral-in-the-meeting", title: "Go viral in the meeting" }, { id: "en-no-assembly-required", title: "No assembly required" }, { id: "en-any-raw-material", title: "Any raw material will do" }, { id: "en-out-of-your-mind", title: "Out of your mind, into the world" }, { id: "en-no-time-like-the-presentation", title: "No time like the presentation" }, { id: "en-measure-once", title: "Measure once, generate twice" }, { id: "en-see-for-yourself", title: "See for yourself" }, { id: "en-words-in-wow-out", title: "Words in. Wow out." }, { id: "en-less-formatting-more-fireworks", title: "Less formatting, more fireworks" }, { id: "en-2am-ideas", title: "2am ideas are the best ideas", shouldShow: (0, r.S)(0, 5) }, { id: "en-3am-logic", title: "3am logic is valid here", shouldShow: (0, r.S)(2, 5) }, { id: "en-last-one-of-the-week", title: "Last one of the week?", shouldShow: (0, r.b)(r.o.Friday) }, { id: "en-weekend", title: ({ name: e2 }) => `${e2} on a weekend? Respect`, shouldShow: r.N }], rare: [{ id: "en-wild-idea-appears", title: "A wild idea appears" }, { id: "en-text-in-color-out", title: "Text in, color out" }, { id: "en-saved-the-fun-parts", title: "We saved the fun parts for you" }, { id: "en-dont-be-boring", title: "Don\u2019t be boring (you couldn\u2019t if you tried)" }, { id: "en-front-row-worthy", title: "Front row worthy" }, { id: "en-dreamer-doer", title: "Dreamer. Doer." }, { id: "en-taste", title: "Bring your taste, and a sentence" }, { id: "en-imagine", title: "Imagine" }, { id: "en-ship-it", title: "Ship it" }, { id: "en-permission-to-go-wild", title: "You have permission to go wild" }, { id: "en-bad-day-blank-slide", title: "Bad day to be a blank slide" }, { id: "en-go-bananas", title: "Go bananas \u{1F34C}" }, { id: "en-create", title: "Let\u2019s create" }, { id: "en-glow-up", title: "The glow up your ideas deserve" }, { id: "en-make-it-gorgeous", title: "Got an idea? Let\u2019s make it gorgeous" }, { id: "en-fully-autonomous", title: "Fully autonomous (after the idea part)" }, { id: "en-easy-button", title: "This is the easy button" }, { id: "en-already-know-how", title: "You already know how to use this" }, { id: "en-the-good-tool", title: "Your company got you the good tool" }, { id: "en-more-magic", title: "Now with 15% more magic" }, { id: "en-main-character-energy", title: "Main character energy" }, { id: "en-idea-haver", title: "You are a world-class idea haver. Begin" }, { id: "en-blank-page-had-a-good-run", title: "The blank page had a good run" }, { id: "en-blank-page-never-stood-a-chance", title: "Blank page never stood a chance" }, { id: "en-shower-thoughts-welcome", title: "Shower thoughts welcome" }, { id: "en-the-tide", title: "The tide is in your favor" }, { id: "en-may-the-fonts-be-with-you", title: "May the fonts be with you" }, { id: "en-cinderella", title: "Cinderella cut it close too", shouldShow: (0, r.S)(23, 24) }, { id: "en-gremlin-hours", title: "The gremlin hours", shouldShow: (0, r.S)(0, 5) }, { id: "en-big-morning-energy", title: "Big morning energy", shouldShow: (0, r.S)(7, 10) }, { id: "en-early-bird", title: "Early bird gets the deck", shouldShow: (0, r.S)(5, 8) }, { id: "en-beat-lunch-to-it", title: "Beat lunch to it", shouldShow: (0, r.S)(11, 12) }, { id: "en-greatness-now-lunch-soon", title: "Greatness now, lunch soon", shouldShow: (0, r.S)(11, 12) }, { id: "en-monday-different", title: "This Monday\u2019s a good one (you\u2019ll see)", shouldShow: (0, r.b)(r.o.Monday) }, { id: "en-wednesday-best", title: ({ name: e2 }) => `Wednesday ${e2} is the best ${e2}`, shouldShow: (0, r.b)(r.o.Wednesday) }], legendary: [{ id: "en-perfect-presentation", title: "The perfect presentation doesn\u2019t exi\u2014" }, { id: "en-big-idea-say-less", title: "Big idea? Say less" }, { id: "en-quack-quack", title: "Quack quack", shouldShow: (0, r.S)(0, 1) }, { id: "en-67", title: "67", shouldShow: (0, r.S)(0, 1) }] };
  e.s(["T", 0, d, "x", 0, s, "p", 0, a, "s", () => l, "i", 0, u, "v", 0, c, "u", 0, (e2, i2, t2) => {
    let n2 = a.filter((i3) => e2.some((e3) => e3.rarity === i3)), o2 = n2.reduce((e3, t3) => e3 + i2[t3], 0);
    if (o2 <= 0) return;
    let r2 = t2 * o2;
    for (let e3 of n2) if ((r2 -= i2[e3]) < 0) return e3;
    return n2[n2.length - 1];
  }]);
}, 470617, (e) => {
  "use strict";
  e.i(723844);
  var i = e.i(138826), t = e.i(191788);
  let n = "gamma-agent/session/templates", o = (e2) => {
    try {
      let i2 = JSON.parse(e2);
      if ("object" != typeof i2 || null === i2 || Array.isArray(i2)) return null;
      let t2 = Reflect.get(i2, "name");
      return "string" == typeof t2 && t2.trim() ? t2.trim() : null;
    } catch {
      return null;
    }
  }, r = async (e2, i2) => {
    let t2 = `${n}/${i2}`;
    try {
      let r2 = o(await e2.readText(`${t2}/seed.json`));
      return r2 ? { name: r2, path: t2, ref: `file:${n}/${i2}/` } : null;
    } catch {
      return null;
    }
  }, l = async (e2, t2) => (await Promise.all(t2.map(async (t3) => {
    let l2 = ((e3) => {
      e3 = (0, i.f)(e3).base;
      let t4 = `file:${n}/`;
      if (!e3.startsWith(t4) || !e3.endsWith("/")) return null;
      let o2 = e3.slice(t4.length, -1);
      return o2 && "." !== o2 && ".." !== o2 && !o2.includes("/") ? o2 : null;
    })(t3);
    if (l2) {
      let i2 = await r(e2, l2);
      return i2 ? { ...i2, ref: t3 } : null;
    }
    let a = (0, i.f)(t3).base, s = /^file:(gamma-agent\/session\/generations\/([^/]+)\/template)\/$/.exec(a);
    if (!s || "." === s[2] || ".." === s[2]) return null;
    let d = s[1];
    try {
      return { name: o(await e2.readText(`${d}/seed.json`)) ?? s[2], path: d, ref: t3 };
    } catch {
      return { name: s[2], path: d, ref: t3 };
    }
  }))).filter((e3) => null !== e3);
  e.s(["f", 0, (e2, i2, o2) => {
    let r2 = o2.join("\n");
    return ((e3, i3, o3) => {
      let [r3, l2] = (0, t.useState)([]);
      return (0, t.useEffect)(() => {
        let t2 = false, r4 = 0;
        if (l2([]), !e3) return () => {
          t2 = true;
        };
        let a = () => {
          let i4 = ++r4;
          o3(e3).then((e4) => {
            t2 || i4 !== r4 || l2(e4);
          });
        };
        a();
        let s = i3?.store, d = s?.getState().workspace.version, c = s?.subscribe(() => {
          let e4 = s.getState().workspace;
          if (e4.version === d) return;
          d = e4.version;
          let i4 = e4.lastChange?.paths;
          (!i4 || i4.some((e5) => e5 === n || e5.startsWith(`${n}/`))) && a();
        });
        return () => {
          t2 = true, c?.();
        };
      }, [i3, e3, o3]), r3;
    })(e2, i2, (0, t.useCallback)((e3) => l(e3, r2 ? r2.split("\n") : []), [r2]));
  }]);
}, 713043, (e) => {
  "use strict";
  e.i(723844);
  var i = e.i(294608), t = e.i(439600), n = e.i(392182);
  let o = "gamma-agent/session/imagine", r = (e2) => {
    let i2 = e2.replace(/\/+$/, "");
    if (!i2.startsWith(o + "/")) return false;
    let t2 = i2.slice(o.length + 1);
    return t2.length > 0 && !t2.includes("/");
  };
  e.s(["a", 0, (e2, o2) => {
    let r2 = (0, i.f)({ scheme: "file", path: `${e2.replace(/\/+$/, "")}/` });
    return { ref: o2 ? (0, t.f)(r2, { path: o2 }) : r2, label: (0, n.F)(e2) };
  }, "Q", 0, (e2) => {
    let i2 = (0, n.a)(e2);
    if (!r(i2)) return null;
    let t2 = (0, n.F)(e2);
    return (0, n.i)(t2) ? { folder: i2, name: t2 } : null;
  }, "Z", 0, r]);
}, 259644, (e) => {
  "use strict";
  e.i(723844);
  var i = e.i(294608), t = e.i(758781), n = e.i(81117);
  e.i(709366);
  var o = e.i(592411), r = e.i(392182), l = e.i(713043), a = e.i(229198);
  let s = "gamma-agent/session/research", d = (e2) => e2 === s || e2.startsWith(`${s}/`), c = (0, i.f)({ scheme: "file", path: s }), u = (e2) => {
    let i2 = (0, o.f)(e2);
    return i2?.scheme === "file" ? i2.path : null;
  }, f = (0, i.f)({ scheme: "builtin", name: "sources" });
  e.s(["r", 0, "Sources", "F", 0, f, "s", 0, (e2) => {
    let i2 = (0, o.f)(e2);
    return (0, t.f)(i2) ? i2.pageId ?? null : null;
  }, "D", 0, (e2) => {
    let i2 = u(e2);
    return !i2 || i2.endsWith("/") || d(i2) || (0, l.Z)(i2) ? null : i2;
  }, "t", 0, u, "J", 0, (e2, t2) => {
    let n2 = (0, l.Q)(e2);
    return n2 ? (0, l.a)(n2.folder, n2.name) : { ref: (0, i.f)({ scheme: "file", path: e2 }), label: t2 ?? (0, r.F)(e2) };
  }, "i", 0, (e2) => {
    let i2 = (0, o.f)(e2);
    return i2?.scheme === "form" ? i2.formId : null;
  }, "b", 0, (e2) => (0, i.f)({ scheme: "form", formId: e2 }), "I", 0, d, "N", 0, (e2) => ({ ref: e2 ? (0, n.f)(c, { run: e2 }) : c, label: "Research" }), "w", 0, (e2, i2) => {
    let t2 = (0, o.f)(e2);
    if (!t2 || "file" === t2.scheme && d(t2.path)) return null;
    if ("file" === t2.scheme) {
      let e3 = (0, l.Q)(t2.path);
      if (e3) return (0, l.a)(e3.folder, e3.name);
      if ((0, l.Z)(t2.path)) return (0, l.a)(t2.path);
    }
    return { ref: e2, label: (0, a.b)(e2).title };
  }]);
}, 229198, 48230, 54146, 707931, 744424, 333254, 381009, (e) => {
  "use strict";
  e.i(723844);
  var i = e.i(663592), t = e.i(692221);
  e.s(["f", () => t.R], 48230);
  var t = t, n = t;
  e.s(["f", () => n.I], 54146);
  var n = t, o = e.i(20117), r = e.i(928260);
  e.i(709366);
  var l = e.i(592411);
  e.i(323641);
  var a = e.i(848481);
  e.s(["f", () => a.n], 707931);
  var a = a, s = e.i(658580);
  e.s(["f", () => s.r], 744424);
  var s = s, d = e.i(408122), c = e.i(882600);
  let u = /* @__PURE__ */ new Set(["7z", "ai", "avif", "bmp", "csv", "doc", "docx", "eps", "fig", "gif", "heic", "heif", "htm", "html", "ico", "indd", "jpeg", "jpg", "json", "key", "markdown", "md", "mov", "mp3", "mp4", "numbers", "odp", "ods", "odt", "otf", "pages", "pdf", "png", "ppt", "pptx", "psd", "rar", "rtf", "sketch", "svg", "tif", "tiff", "ttf", "txt", "wav", "webm", "webp", "woff", "woff2", "xd", "xls", "xlsx", "xml", "zip"]), f = (e2) => {
    let i2 = /\.([^./]+)$/.exec(e2)?.[1]?.toLowerCase();
    return i2 ? u.has(i2) ? i2 : "other" : "none";
  };
  var p = e.i(47284);
  let h = /(^|\/)brand\/setup\.json$/i, m = (e2) => h.test(e2), g = (e2, i2 = c.BRAND_IMPORT_FILES) => {
    let t2 = e2.toLowerCase();
    return i2.formats.find(({ extensions: e3 }) => e3.some((e4) => t2.endsWith(e4)));
  }, v = (e2, i2) => {
    let t2;
    return g(e2.name, i2) ?? ((t2 = e2.name, /\.[^./]+$/.test(t2)) ? void 0 : i2.formats.find(({ mimeType: i3 }) => i3 === e2.type));
  }, x = [...new Set(c.BRAND_IMPORT_FILES.formats.flatMap(({ extensions: e2, mimeType: i2 }) => [...e2, i2]))].join(","), b = (e2) => {
    let i2 = (0, p.S)(e2);
    if (!i2) return null;
    try {
      return new URL(i2).hostname.includes(".") ? i2 : null;
    } catch {
      return null;
    }
  }, y = { website: "", files: [], notes: "" }, w = (e2) => "object" == typeof e2 && null !== e2 && !Array.isArray(e2), S = (e2) => {
    if (null === e2) return null;
    try {
      let i2 = JSON.parse(e2);
      return w(i2) ? i2 : null;
    } catch {
      return null;
    }
  }, j = (e2) => ({ website: "string" == typeof e2.website ? e2.website : "", files: ((e3) => {
    if (!Array.isArray(e3)) return [];
    let i2 = /* @__PURE__ */ new Set();
    return e3.flatMap((e4) => {
      let t2 = "string" == typeof e4 ? { path: e4 } : w(e4) && "string" == typeof e4.path ? { ...e4, path: e4.path, size: "number" == typeof e4.size ? e4.size : void 0 } : null;
      return !t2 || "" === t2.path.trim() || i2.has(t2.path) ? [] : (i2.add(t2.path), [t2]);
    });
  })(e2.files), notes: "string" == typeof e2.notes ? e2.notes : "" }), k = (e2) => {
    let i2 = S(e2);
    return i2 ? j(i2) : null;
  };
  e.s(["w", 0, x, "f", 0, 1500, "h", 0, y, "W", 0, (e2) => ({ websiteGiven: "" !== e2.website.trim(), fileCount: e2.files.length }), "Y", 0, (e2, i2 = c.BRAND_IMPORT_FILES) => {
    let t2 = /* @__PURE__ */ new Set(), n2 = /* @__PURE__ */ new Set();
    for (let o2 of e2) {
      let e3 = v(o2, i2);
      e3 ? t2.add(e3.name) : n2.add(f(o2.name));
    }
    return { formats: [...t2].sort(), unsupportedExtensions: [...n2].sort() };
  }, "e", 0, (e2, i2, t2 = c.BRAND_IMPORT_FILES) => {
    let n2 = [], o2 = [];
    for (let i3 of e2) v(i3, t2) ? n2.push(i3) : o2.push(i3.name);
    if (n2.length > 0 && i2.count + n2.length > t2.maxFiles) return { accepted: [], refusal: { kind: "count" } };
    let r2 = n2.reduce((e3, i3) => e3 + i3.size, i2.bytes);
    return n2.length > 0 && r2 > t2.maxBytes ? { accepted: [], refusal: { kind: "size" } } : { accepted: n2, refusal: o2.length > 0 ? { kind: "type", names: o2 } : null };
  }, "z", 0, (e2, i2 = c.BRAND_IMPORT_FILES) => void 0 !== g(e2, i2) || !/\.[^./]+$/.test(e2), "n", 0, m, "N", 0, (e2) => "" !== e2.trim() && null === b(e2), "m", 0, b, "F", 0, k, "x", 0, (e2) => k(e2) ?? y, "M", 0, (e2, i2) => {
    let t2 = S(e2) ?? {}, n2 = { ...t2, ...j(t2), ...i2 };
    return `${JSON.stringify(n2, null, 2)}
`;
  }, "O", 0, (e2) => {
    let i2 = g(e2.name)?.mimeType;
    return i2 && e2.type !== i2 ? new File([e2], e2.name, { type: i2, lastModified: e2.lastModified }) : e2;
  }], 333254);
  let R = /(^|\/)(brand\/[^/]+)\/templates\.json$/i;
  function T(e2) {
    return R.test(e2);
  }
  e.s(["x", 0, T, "M", 0, function(e2) {
    return R.exec(e2)?.[2];
  }], 381009);
  let _ = [[".outline.xml", { id: "GdgCoi" }], ["brief.xml", { id: "GdgCoi" }], ["brief.md", { id: "16exrD" }]], A = { id: "kNqMMd" }, C = { id: "ZeNilK" }, O = { id: "nubvtb" }, P = { id: "lIWxM1" }, I = (e2) => {
    let i2 = [[a.n, C], [m, O], [T, P]].find(([i3]) => i3(e2));
    return i2 ? d.X._(i2[1]) : F(e2.slice(e2.lastIndexOf("/") + 1));
  }, F = (e2) => {
    let i2 = e2.toLowerCase();
    for (let [e3, t2] of _) if (e3.startsWith(".") ? i2.endsWith(e3) : i2 === e3) return d.X._(t2);
    return null;
  };
  e.s(["b", 0, (e2, a2) => {
    let c2, u2 = (0, l.f)(e2), f2 = { title: a2 || e2, path: null, source: a2 ? "hint" : "derived" };
    if (!u2) return f2;
    if ((0, t.R)(u2)) return { ...f2, title: a2 || d.X._({ id: "OZJeTZ" }) };
    if ("gamma" === u2.scheme) return (0, n.I)(u2) ? { title: a2 || u2.iconId, path: null, source: a2 ? "hint" : "derived" } : (0, o.f)(u2) ? { title: a2 || u2.savedMediaId, path: null, source: a2 ? "hint" : "derived" } : (0, r.f)(u2) ? { title: a2 || u2.templateId, path: null, source: a2 ? "hint" : "derived" } : (0, i.f)(u2) ? { title: a2 || d.X._(A), path: null, source: a2 ? "hint" : "derived" } : { title: a2 || u2.pageId || u2.fileId, path: null, source: a2 ? "hint" : "derived" };
    if ("form" === u2.scheme) return { title: a2 || "Form", path: null, source: a2 ? "hint" : "derived" };
    if ("builtin" === u2.scheme) return { title: a2 || u2.name.charAt(0).toUpperCase() + u2.name.slice(1), path: null, source: a2 ? "hint" : "derived" };
    let p2 = u2.path, h2 = (c2 = p2.replace(/\/+$/, "")).split("/").pop() ?? c2;
    return a2 && a2 !== h2 ? { title: a2, path: p2, source: "hint" } : { title: (0, s.r)(p2) ?? I(p2) ?? (h2.replace(/\.[^.]+$/, "") || h2), path: p2, source: "derived" };
  }, "G", 0, F, "i", 0, I], 229198);
}, 13929, 148554, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(124896), n = e.i(645756), o = e.i(577593), r = e.i(229198);
  e.i(709366);
  var l = e.i(592411);
  e.i(323641);
  var a = e.i(658580), a = a, s = e.i(875748), d = e.i(849187), c = e.i(594387);
  let u = (0, s.f)(() => ({ gammaRefs: {} })), f = (e2) => {
    let i2 = (0, l.f)(e2);
    return i2?.scheme === "file" ? (0, a.n)(i2.path) : null;
  }, p = (e2) => {
    let i2 = (0, d.S)("harnessHtmlGeneration"), o2 = (0, c.e)((e3) => e3.htmlPageGammaRefs), r2 = i2 ? o2 : null, l2 = e2.map(f), a2 = (0, t.f)(r2?.store ?? u, (0, n.f)((e3) => l2.map((i3) => i3 ? e3.gammaRefs[i3] ?? void 0 : void 0)));
    for (let e3 of l2) e3 && r2?.resolve(e3);
    return a2;
  };
  e.s(["f", 0, p], 148554);
  let h = /\]\(((?:file|gamma|form):[^)\s]+)\)/g;
  e.s(["T", 0, (e2) => {
    let r2 = (0, i.useMemo)(() => {
      let i2 = /* @__PURE__ */ new Set();
      for (let t2 of e2.matchAll(h)) i2.add(t2[1]);
      return [...i2];
    }, [e2]), l2 = p(r2), a2 = r2.map((e3, i2) => l2[i2] ?? e3);
    for (let e3 of a2) o.e.getState().resolve(e3);
    return (0, t.f)(o.e, (0, n.f)((e3) => {
      let i2 = {};
      return r2.forEach((t2, n2) => {
        let r3 = e3.entries[(0, o.G)(a2[n2])];
        r3?.title && (i2[t2] = r3.title);
      }), i2;
    }));
  }, "b", 0, (e2, i2) => {
    let [n2] = p([e2]), l2 = n2 ?? e2, a2 = (0, t.f)(o.e, (e3) => e3.entries[(0, o.G)(l2)]);
    o.e.getState().resolve(l2);
    let s2 = (0, r.b)(e2, i2);
    return a2?.title ? n2 ? { ...s2, title: a2.title, source: "resolved" } : { ...s2, title: a2.title, source: "resolved", thumbnailUrl: a2.thumbnailUrl, format: a2.format, contentType: a2.contentType } : s2;
  }], 13929);
}, 589123, 182684, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), n = e.i(555145), o = e.i(818315), r = e.i(887527), l = e.i(809701), a = e.i(879913), s = e.i(524473), d = e.i(541075), c = e.i(198311), u = e.i(191788), f = e.i(527799), p = e.i(129165), h = e.i(735355), m = e.i(657389);
  let g = (0, u.createContext)(null), v = (e2) => {
    let i2 = (0, u.useContext)(g), t2 = (0, u.useId)(), n2 = (0, u.useRef)(e2?.label);
    n2.current = e2?.label;
    let o2 = e2?.labelKey, r2 = e2?.grow ?? false, l2 = void 0 !== o2;
    (0, u.useEffect)(() => {
      i2 && void 0 !== o2 && i2(t2, { label: n2.current, labelKey: o2, grow: r2 });
    }, [i2, t2, o2, r2]), (0, u.useEffect)(() => {
      if (i2 && l2) return () => i2(t2, null);
    }, [i2, t2, l2]);
  };
  e.s(["x", 0, ({ onChange: e2, children: t2 }) => {
    let n2 = (0, u.useRef)(e2);
    n2.current = e2;
    let o2 = (0, u.useMemo)(() => {
      let e3 = /* @__PURE__ */ new Map(), i2 = null;
      return (t3, o3) => {
        o3 ? e3.set(t3, o3) : e3.delete(t3);
        let r2 = [...e3.values()].at(-1) ?? null;
        r2 !== i2 && (i2 = r2, n2.current(r2));
      };
    }, []);
    return (0, u.useEffect)(() => () => n2.current(null), []), (0, i.jsx)(g.Provider, { value: o2, children: t2 });
  }, "p", 0, v], 182684);
  var x = e.i(217128), b = e.i(24951);
  let y = "13px", w = 12 * m.o, S = `${5}px`, j = ({ icon: e2, status: n2, contained: r2, reduceMotion: l2 }) => {
    let a2 = "live" === n2, c2 = e2 === p.k && a2, u2 = r2 ? 18 : w;
    return (0, i.jsx)(t.f, { w: `${c2 ? r2 ? 15 : u2 : 12}px`, h: "12px", flex: "none", display: "grid", transition: l2 ? void 0 : "width 0.2s ease", children: (0, i.jsx)(h.A, { itemKey: e2 === p.k ? `${p.k}-${a2 ? "live" : "settled"}` : (0, p.Q)(e2) ? e2.logoSrc : e2.iconName, reduceMotion: l2, children: (0, i.jsx)(t.f, { "data-part": "icon", w: `${c2 ? u2 : 12}px`, h: "12px", ms: c2 && r2 ? `${-3}px` : void 0, position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: ((e3) => {
      switch (e3) {
        case "live":
          return p.X.live;
        case "error":
          return p.X.warning;
        case "empty":
          return p.X.empty;
        case "done":
          return;
      }
    })(n2), children: c2 ? (0, i.jsx)(m.s, { variant: "window", size: 12, aspect: r2 ? 1.5 : m.o }) : (0, p.Q)(e2) ? (0, i.jsx)(o.f, { src: e2.logoSrc, alt: "", boxSize: "12px", objectFit: "contain" }) : (0, i.jsx)(d.f, { icon: e2 === p.k ? s.BV : e2, fontSize: "12px" }) }) }) });
  }, k = ({ label: e2, labelKey: n2, live: o2, grow: a2, overflowTooltip: s2, reduceMotion: d2 }) => {
    let c2 = (0, u.useRef)(null), p2 = (0, x.f)(c2, n2);
    return (0, i.jsx)(l.f, { label: e2, isDisabled: !s2 || !p2, openDelay: 500, children: (0, i.jsx)(t.f, { minW: 0, display: "grid", flex: a2 ? "0 1 auto" : "1 1 0", children: (0, i.jsx)(h.A, { "data-part": "label", itemKey: n2, reduceMotion: d2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", ref: c2, children: o2 ? (0, i.jsx)(f.f, { as: "span", showLoadingIcon: false, fontSize: y, children: e2 }) : (0, i.jsx)(r.f, { as: "span", fontWeight: "medium", fontSize: y, children: e2 }) }) }) });
  }, R = c.f.create(n.f);
  e.s(["f", 0, ({ label: e2, labelKey: n2, icon: o2 = p.k, status: r2 = "live", grow: l2 = false, containLiveMark: s2 = false, animateOnMount: d2 = false, overflowTooltip: c2 = true, endElement: u2, ...f2 }) => {
    let g2 = (0, a.f)(), x2 = "live" === r2, w2 = o2 === p.k && x2, T = n2 ?? ("string" == typeof e2 ? e2 : "label");
    return v(x2 ? { label: e2, labelKey: T, grow: l2 } : null), (0, i.jsxs)(R, { spacing: l2 || w2 && !s2 ? 1.5 : w2 ? S : 2, align: "center", minW: 0, fontSize: y, color: ((e3) => {
      switch (e3) {
        case "live":
          return;
        case "error":
          return p.X.warning;
        case "done":
        case "empty":
          return (0, b.u)("warm");
      }
    })(r2), sx: { transition: g2 ? "color 0.15s" : "color 0.15s, gap 0.2s ease" }, ...d2 ? (0, h.m)(g2) : {}, ...f2, children: [l2 ? (0, i.jsx)(m.s, { variant: "grow", size: 12 }) : (0, i.jsx)(j, { icon: o2, status: r2, contained: s2, reduceMotion: g2 }), (0, i.jsx)(k, { label: e2, labelKey: T, live: x2, grow: l2, overflowTooltip: c2, reduceMotion: g2 }), u2 && (0, i.jsx)(t.f, { flexShrink: 0, ms: "auto", display: "flex", alignItems: "center", children: u2 })] });
  }], 589123);
}, 229478, 870094, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865799), n = e.i(428683), o = e.i(613616), r = e.i(555145), l = e.i(818315), a = e.i(96095), s = e.i(147349), d = e.i(887527), c = e.i(654656), u = e.i(892194), f = e.i(524473), p = e.i(575084), h = e.i(541075);
  e.i(828525);
  var m = e.i(896620), g = e.i(408122), v = e.i(191788);
  e.i(297036);
  var x = e.i(534316), b = e.i(669288), y = e.i(753128);
  let w = ({ isZoomed: e2, exitZoom: t2, src: n2, alt: r2 }) => (0, i.jsx)(y.f, { isZoomed: e2, exitZoom: t2, editor: null, trapFocus: true, children: (0, i.jsx)(o.f, { justify: "center", align: "center", h: "100%", w: "100%", children: (0, i.jsx)(l.f, { className: "image", src: n2, alt: r2, maxW: "90vw", maxH: "90vh", objectFit: "contain", borderRadius: "md" }) }) });
  e.s(["f", 0, w], 870094);
  var S = e.i(24951);
  let j = { sm: { tile: "48px", fileCardW: "10rem", gammaCardW: "14rem", radius: "12px", iconRadius: "4px", pad: 2.5, iconSquare: "26px", glyph: "xs", nameFontSize: "xs", metaFontSize: "xxs" }, md: { tile: "64px", fileCardW: "13rem", gammaCardW: "17rem", radius: "16px", iconRadius: "8px", pad: 2.5, iconSquare: "42px", glyph: "lg", nameFontSize: "sm", metaFontSize: "xs" }, lg: { tile: "4.5rem", fileCardW: "13rem", gammaCardW: "18rem", radius: "19px", iconRadius: "9px", pad: 3, iconSquare: "46px", glyph: "xl", nameFontSize: "sm", metaFontSize: "xs" } }, k = { sm: { backer: 7, circle: 4, glyph: "10px" }, md: { backer: 7, circle: 4, glyph: "10px" }, lg: { backer: 8, circle: 5, glyph: "12px" } }, R = ({ ariaLabel: e2, onRemove: t2, isDisabled: r2, size: l2 = "md" }) => {
    let a2 = k[l2];
    return (0, i.jsx)(m.f, { label: g.X._({ id: "t_YqKh" }), placement: "top", children: (0, i.jsx)(n.f, { as: "button", type: "button", "aria-label": e2 ?? g.X._({ id: "t_YqKh" }), disabled: r2, position: "absolute", top: 0, insetEnd: 0, boxSize: a2.backer, display: "flex", alignItems: "center", justifyContent: "center", transitionProperty: "common", transitionDuration: "normal", cursor: r2 ? "not-allowed" : "pointer", sx: { ":hover:not(:disabled) > div": { bg: "blackAlpha.800" }, ":disabled > div": { opacity: 0.4 }, "@media (hover: hover) and (pointer: fine)": { opacity: 0, "[role=group]:hover &": { opacity: 1 }, "&:focus-visible": { opacity: 1 } } }, onClick: (e3) => {
      e3.stopPropagation(), t2();
    }, children: (0, i.jsx)(o.f, { align: "center", justify: "center", boxSize: a2.circle, borderRadius: "full", bg: "blackAlpha.700", color: "white", fontSize: a2.glyph, children: (0, i.jsx)(h.f, { icon: f.gP }) }) }) });
  }, T = { PDF: { icon: p.ND, light: { iconBg: "red.100", iconColor: "red.600" }, dark: { iconBg: "red.900", iconColor: "red.300" } }, DOCX: { icon: p.uy, light: { iconBg: "blue.100", iconColor: "blue.600" }, dark: { iconBg: "blue.900", iconColor: "blue.300" } }, PPTX: { icon: p.nQ, light: { iconBg: "yellow.100", iconColor: "yellow.600" }, dark: { iconBg: "yellow.900", iconColor: "yellow.300" } }, CSV: { icon: p.b7, light: { iconBg: "green.100", iconColor: "green.600" }, dark: { iconBg: "green.900", iconColor: "green.300" } }, XLSX: { icon: p.ID, light: { iconBg: "green.100", iconColor: "green.600" }, dark: { iconBg: "green.900", iconColor: "green.300" } }, MD: { icon: p.rq, light: { iconBg: "gray.100", iconColor: "gray.600" }, dark: { iconBg: "whiteAlpha.200", iconColor: "gray.300" } }, FILE: { icon: p.vB, light: { iconBg: "gray.100", iconColor: "gray.600" }, dark: { iconBg: "whiteAlpha.200", iconColor: "gray.300" } } }, _ = () => ({ cardBg: (0, u.W)("white", "gray.700"), cardBorder: (0, u.W)((0, S.u)("canvas3"), "gray.600"), titleColor: (0, u.W)("gray.800", "gray.100"), mutedColor: (0, u.W)("gray.500", "gray.400") }), A = () => {
    let e2 = (0, u.W)("gray.200", "gray.600"), t2 = (0, u.W)("gray.400", "gray.500");
    return (0, i.jsxs)(c.f, { align: "start", spacing: 2, w: "full", children: [(0, i.jsx)(a.f, { "data-testid": "attachment-upload-skeleton", h: "8px", w: "75%", borderRadius: "sm", startColor: e2, endColor: t2 }), (0, i.jsx)(a.f, { h: "8px", w: "50%", borderRadius: "sm", startColor: e2, endColor: t2 })] });
  }, C = ({ typeStyle: e2, title: t2, titleTooltip: l2, breakTitle: a2 = false, metaLabel: s2, sizeBytes: f2, status: p2, size: v2, onClick: x2, clickLabel: y2 }) => {
    let w2 = (0, u.W)("light", "dark"), { cardBg: S2, cardBorder: k2, titleColor: R2, mutedColor: T2 } = _(), C2 = (0, u.W)("red.300", "red.500"), O = (0, u.W)("red.100", "red.900"), P = (0, u.W)("red.600", "red.300"), I = (0, u.W)("red.500", "red.300"), F = j[v2], M = "error" === p2, { iconBg: U, iconColor: z } = M ? { iconBg: O, iconColor: P } : e2[w2], N = (0, i.jsx)(d.f, { fontSize: F.nameFontSize, fontWeight: "semibold", color: R2, noOfLines: 1, wordBreak: a2 ? "break-all" : void 0, children: t2 });
    return (0, i.jsxs)(r.f, { as: x2 ? "button" : void 0, type: x2 ? "button" : void 0, "aria-label": x2 ? y2 : void 0, onClick: x2, cursor: x2 ? "pointer" : void 0, textAlign: "start", spacing: 2.5, h: F.tile, w: F.fileCardW, p: F.pad, bg: S2, border: "1px solid", borderColor: M ? C2 : k2, borderRadius: F.radius, boxShadow: "sm", children: [(0, i.jsx)(o.f, { boxSize: F.iconSquare, align: "center", justify: "center", bg: U, color: z, borderRadius: F.iconRadius, flexShrink: 0, fontSize: F.glyph, children: (0, i.jsx)(h.f, { icon: e2.icon }) }), "uploading" === p2 ? (0, i.jsx)(n.f, { flex: 1, minW: 0, children: (0, i.jsx)(A, {}) }) : (0, i.jsxs)(c.f, { align: "stretch", spacing: 0, minW: 0, flex: 1, children: [l2 ? (0, i.jsx)(m.f, { label: l2, placement: "top", openDelay: 500, children: N }) : N, M ? (0, i.jsx)(d.f, { fontSize: F.metaFontSize, color: I, noOfLines: 1, children: g.X._({ id: "b3Thhd" }) }) : (0, i.jsx)(d.f, { fontSize: F.metaFontSize, color: T2, noOfLines: 1, children: void 0 !== f2 ? `${s2} \xB7 ${(0, b.L)(f2, 0)}` : s2 })] })] });
  };
  e.s(["d", 0, j, "F", 0, ({ name: e2, mimeType: r2, sizeBytes: a2, previewUrl: d2, status: c2 = "ready", size: u2 = "md", badge: f2, onRemove: p2, removeAriaLabel: y2, isDisabled: S2 = false }) => {
    let k2, { cardBorder: A2 } = _(), O = j[u2], P = (0, b.o)(r2, e2), I = "uploading" === c2, F = P && !!d2 && "error" !== c2, M = F && !I, U = (0, v.useId)(), { isZoomed: z, enterZoom: N, exitZoom: L } = (0, x.q)(M ? U : null), X = f2?.label;
    if (F) k2 = (0, i.jsxs)(n.f, { as: M ? "button" : void 0, type: M ? "button" : void 0, "aria-label": M ? X ? g.X._({ id: "ce30Jq", values: { name: e2, badgeLabel: X } }) : g.X._({ id: "9_euHO", values: { name: e2 } }) : void 0, onClick: M ? N : void 0, cursor: M ? "pointer" : void 0, display: "block", position: "relative", boxSize: O.tile, borderRadius: O.radius, boxShadow: "sm", children: [(0, i.jsx)(l.f, { src: d2, alt: e2, boxSize: "full", objectFit: "cover", borderRadius: O.radius, border: "1px solid", borderColor: A2 }), I && (0, i.jsx)(o.f, { position: "absolute", inset: 0, align: "center", justify: "center", bg: "blackAlpha.500", borderRadius: O.radius, children: (0, i.jsx)(s.f, { size: "md", color: "white" }) }), f2 && !I && (0, i.jsx)(m.f, { label: f2.label, placement: "bottom", children: (0, i.jsx)(t.f, { position: "absolute", bottom: 1, insetStart: 1, boxSize: 5, display: "inline-flex", alignItems: "center", justifyContent: "center", bg: "blackAlpha.700", color: "white", borderRadius: "full", fontSize: "10px", cursor: "help", children: (0, i.jsx)(h.f, { icon: f2.icon }) }) })] });
    else {
      let t2 = (0, b.i)(r2, e2);
      k2 = (0, i.jsx)(C, { typeStyle: T[t2] ?? T.FILE, title: e2, titleTooltip: e2, metaLabel: ((e3, i2) => {
        if ("FILE" !== e3) return e3;
        let t3 = i2.includes(".") ? i2.split(".").pop() : void 0;
        return t3 && /^[a-z0-9]{1,5}$/i.test(t3) ? t3.toUpperCase() : g.X._({ id: "J2eKUI" });
      })(t2, e2), sizeBytes: a2, status: c2, size: u2 });
    }
    return (0, i.jsxs)(n.f, { position: "relative", role: "group", flexShrink: 0, children: [k2, p2 && (0, i.jsx)(R, { ariaLabel: y2, onRemove: p2, isDisabled: S2, size: u2 }), M && d2 && (0, i.jsx)(w, { isZoomed: z, exitZoom: L, src: d2, alt: e2 })] });
  }, "n", 0, ({ align: e2 = "start", scroll: t2 = false, onMouseDownOnEmptySpace: n2, ref: o2, children: l2 }) => (0, i.jsx)(r.f, { ref: o2, spacing: 2, flexWrap: t2 ? "nowrap" : "wrap", justify: "end" === e2 ? "flex-end" : "flex-start", w: t2 || "end" === e2 ? "100%" : void 0, overflowX: t2 ? "auto" : void 0, sx: t2 ? { scrollbarWidth: "none", scrollBehavior: "smooth", "@media (prefers-reduced-motion: reduce)": { scrollBehavior: "auto" }, "::-webkit-scrollbar": { display: "none" } } : void 0, onMouseDown: n2 ? (e3) => {
    e3.target === e3.currentTarget && (e3.preventDefault(), n2());
  } : void 0, children: l2 }), "G", 0, C, "g", 0, T, "e", 0, R, "Q", 0, _], 229478);
}, 201313, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(865799), n = e.i(428683), o = e.i(613616), r = e.i(555145), l = e.i(887527), a = e.i(892194), s = e.i(654656), d = e.i(541075);
  e.i(828525);
  var c = e.i(896620), u = e.i(408122), f = e.i(818185), p = e.i(248385), h = e.i(929362), m = e.i(979928), g = e.i(229478), v = e.i(678306);
  let x = 16 / 9, b = ({ title: e2, isTemplate: n2 = false, thumbnailUrl: r2 }) => {
    let { cardBorder: l2 } = (0, g.Q)();
    return (0, i.jsxs)(o.f, { position: "relative", h: "full", sx: { aspectRatio: "16 / 9" }, flexShrink: 0, borderEnd: "1px solid", borderEndColor: l2, align: "center", overflow: "hidden", children: [(0, i.jsx)(f.$, { src: r2 ?? v.f, alt: r2 ? e2 : "", tileAspectRatio: x }, r2), n2 && (0, i.jsx)(t.f, { position: "absolute", bottom: 1.5, insetStart: 1.5, fontSize: "xxs", colorScheme: "purple", borderRadius: "sm", children: u.X._({ id: "_K2CvV" }) })] });
  };
  e.s(["m", 0, ({ title: e2, format: t2, cardDimensions: o2, isTemplate: f2 = false, classicConvertFile: v2, thumbnailUrl: x2, size: y = "md", onClick: w, ariaLabel: S, onRemove: j, removeAriaLabel: k, isDisabled: R = false }) => {
    let { cardBg: T, cardBorder: _, titleColor: A, mutedColor: C } = (0, g.Q)(), O = (0, a.W)("purple.600", "purple.300"), P = g.d[y], I = [t2 && m.m[t2].name(), o2 && (0, h.V)(o2).label()].filter(Boolean).join(" \xB7 ");
    return (0, i.jsxs)(n.f, { position: "relative", role: "group", flexShrink: 0, children: [(0, i.jsxs)(r.f, { as: w ? "button" : void 0, type: w ? "button" : void 0, "aria-label": w ? S : void 0, disabled: w ? R : void 0, onClick: w && !R ? w : void 0, cursor: w && !R ? "pointer" : void 0, textAlign: "start", spacing: 0, h: P.tile, w: P.gammaCardW, bg: T, border: "1px solid", borderColor: _, borderRadius: P.radius, boxShadow: "sm", overflow: "hidden", children: [(0, i.jsx)(b, { title: e2, thumbnailUrl: x2 }), (0, i.jsxs)(s.f, { align: "stretch", spacing: 0, minW: 0, flex: 1, px: P.pad, children: [(0, i.jsx)(c.f, { label: e2, placement: "top", openDelay: 500, children: (0, i.jsx)(l.f, { fontSize: P.nameFontSize, fontWeight: "semibold", color: A, noOfLines: 1, children: e2 }) }), f2 ? (0, i.jsxs)(r.f, { spacing: 1, minW: 0, color: O, children: [t2 && !v2 && (0, i.jsx)(l.f, { as: "span", fontSize: P.metaFontSize, lineHeight: 1, flexShrink: 0, children: (0, i.jsx)(d.f, { icon: m.m[t2].icon, fixedWidth: true }) }), (0, i.jsx)(l.f, { fontSize: P.metaFontSize, fontWeight: "medium", noOfLines: 1, minW: 0, title: u.X._({ id: "_K2CvV" }), children: u.X._({ id: "_K2CvV" }) }), v2 && (0, i.jsx)(p.t, { flexShrink: 0, px: 1, fontSize: P.metaFontSize, convertSurface: "agent_composer_attachment", convertFile: v2 })] }) : (I || v2) && (0, i.jsxs)(r.f, { spacing: 1, minW: 0, children: [I && (0, i.jsx)(l.f, { fontSize: P.metaFontSize, color: C, noOfLines: 1, minW: 0, children: I }), v2 && (0, i.jsx)(p.t, { labelFor: "file", flexShrink: 0, px: 1, fontSize: P.metaFontSize, convertSurface: "agent_composer_attachment", convertFile: v2 })] })] })] }), j && (0, i.jsx)(g.e, { ariaLabel: k, onRemove: j, isDisabled: R, size: y })] });
  }, "V", 0, b]);
}, 129165, (e) => {
  "use strict";
  e.s(["k", 0, "gammaAiMark", "X", 0, { live: "blue.400", warning: "yellow.700", empty: "#8B97AF" }, "Q", 0, (e2) => "object" == typeof e2 && "logoSrc" in e2]);
}, 678306, (e) => {
  "use strict";
  let i = e.i(372966).f.src;
  e.s(["f", 0, i]);
}, 882600, (e, i, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), t.BRAND_IMPORT_FILES = void 0, t.BRAND_IMPORT_FILES = { formats: [{ name: "pdf", extensions: [".pdf"], mimeType: "application/pdf", label: "PDF", kind: "guide" }, { name: "pptx", extensions: [".pptx"], mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation", label: "PPTX", kind: "deck" }, { name: "docx", extensions: [".docx"], mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", label: "DOCX", kind: "document" }, { name: "txt", extensions: [".txt"], mimeType: "text/plain", label: "TXT", kind: "document" }, { name: "md", extensions: [".md", ".markdown"], mimeType: "text/markdown", label: "Markdown", kind: "document" }, { name: "png", extensions: [".png"], mimeType: "image/png", label: "PNG", kind: "image" }, { name: "jpg", extensions: [".jpg", ".jpeg"], mimeType: "image/jpeg", label: "JPG", kind: "image" }, { name: "webp", extensions: [".webp"], mimeType: "image/webp", label: "WebP", kind: "image" }, { name: "svg", extensions: [".svg"], mimeType: "image/svg+xml", label: "SVG", kind: "image" }, { name: "ttf", extensions: [".ttf"], mimeType: "font/ttf", label: "TTF", kind: "font" }, { name: "otf", extensions: [".otf"], mimeType: "font/otf", label: "OTF", kind: "font" }], maxFiles: 10, maxBytes: 104857600 };
}]);
