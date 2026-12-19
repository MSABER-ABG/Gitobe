;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "8ad10a4a-737d-b749-0659-a78a08e9665d");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 169802, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(470645), s = e.i(96095), r = e.i(641295), a = e.i(358003);
  let n = (e2) => {
    let { noOfLines: n2 = 3, spacing: l = "0.5rem", skeletonHeight: o = "0.5rem", className: d, startColor: c, endColor: u, isLoaded: m, fadeDuration: f, speed: p, variant: h, size: g, colorScheme: x, children: _, ...b } = e2, v = (0, r.f)("number" == typeof n2 ? [n2] : n2) || 3, j = Array(v).fill(1).map((e3, t2) => t2 + 1), y = (0, i.f)("chakra-skeleton__group", d);
    return (0, t.jsx)(a.f.div, { className: y, ...b, children: j.map((e3, i2) => {
      if (m && i2 > 0) return null;
      let r2 = m ? null : { mb: e3 === j.length ? "0" : l, width: v > 1 && e3 === j.length ? "80%" : "100%", height: o };
      return (0, t.jsx)(s.f, { startColor: c, endColor: u, isLoaded: m, fadeDuration: f, speed: p, variant: h, size: g, colorScheme: x, ...r2, children: 0 === i2 ? _ : void 0 }, j.length.toString() + e3);
    }) });
  };
  n.displayName = "SkeletonText", e.s(["f", 0, n]);
}, 683275, (e) => {
  "use strict";
  var t = e.i(114178);
  e.s(["f", () => t._]);
}, 403642, (e) => {
  "use strict";
  var t = e.i(114178);
  e.s(["f", () => t.x]);
}, 923274, (e) => {
  e.q("/_next/static/immutable/media/Thumbnail-drive.16sp3g_jy0a28.svg");
}, 968176, (e) => {
  e.q("/_next/static/immutable/media/Thumbnail-site.2dk_rpme6owqr.svg");
}, 468888, (e) => {
  e.q("/_next/static/immutable/media/Thumbnail-upload.2ibg6brujzxf-.svg");
}, 683332, (e) => {
  e.q("/_next/static/immutable/media/golden-gate-bridge-claymation.2ov6n_ko0vgp_.png");
}, 113123, (e) => {
  e.q("/_next/static/immutable/media/golden-gate-bridge-illustration.0unxqezxb1y88.png");
}, 941537, (e) => {
  e.q("/_next/static/immutable/media/golden-gate-bridge-photography.3z0h2i7psg52-.png");
}, 471954, (e) => {
  e.q("/_next/static/immutable/media/gamma-logomark.40ah3lhx2f0xc.png");
}, 299166, (e) => {
  "use strict";
  var t = e.i(391398);
  e.s(["f", 0, () => (0, t.jsxs)("svg", { width: "100%", height: "100%", fill: "none", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 40 40", children: [(0, t.jsx)("g", { clipPath: "url(#a)", fill: "currentColor", children: (0, t.jsx)("path", { d: "M12.277 4.575a14.16 14.16 0 0 0-4.297 5.769c-.93 2.281-1.195 4.683-.809 7.145a13.256 13.256 0 0 0 2.97 6.542 14.11 14.11 0 0 0 5.866 4.165c2.317.88 4.791 1.122 7.338.712l10.308-1.63-2.631-16.62-11.962 1.895.918 5.77 5.636-.894.749 4.695-3.79.604a7.214 7.214 0 0 1-3.887-.423 7.673 7.673 0 0 1-3.126-2.293 7.383 7.383 0 0 1-1.581-3.585 7.492 7.492 0 0 1 .398-3.898 7.744 7.744 0 0 1 2.27-3.15c1.025-.858 2.22-1.389 3.56-1.606l10.115-1.605L29.344 0 19.036 1.63c-2.547.398-4.828 1.4-6.759 2.945ZM29.85 36.608c-.639-.519-1.448-.796-2.232-1.026-1.907-.53-3.887-.736-5.866-.748-1.98 0-3.96.217-5.866.748-.785.23-1.593.507-2.233 1.026-1.183 1.05.277 1.968 1.231 2.306 2.185.808 4.55 1.074 6.868 1.086 2.317 0 4.683-.278 6.868-1.086.953-.338 2.414-1.256 1.23-2.306Z" }) }), (0, t.jsx)("defs", { children: (0, t.jsx)("clipPath", { id: "a", children: (0, t.jsx)("path", { fill: "#fff", d: "M0 0h40v40H0z" }) }) })] })]);
}, 981842, (e) => {
  "use strict";
  e.s(["f", 0, "gamma.cameFromOnboardingAgentStep"]);
}, 337798, 867373, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(701997);
  e.i(144786);
  var s = e.i(275316);
  e.i(734710);
  var r = e.i(430378), a = e.i(78387);
  let n = () => s.h.all().agentPlanMode;
  e.s(["n", 0, (e2) => {
    let t2 = parseInt((0, i.f)(`${e2}:exposure-order-v1`), 16) >>> 31 == 0 ? "ab_first" : "aa_first";
    for (let e3 of "ab_first" === t2 ? ["agentPlanMode", "dummyExposureCheck"] : ["dummyExposureCheck", "agentPlanMode"]) s.h.get(e3);
    r.f?.track(a.o.EXPERIMENT_EXPOSURE_ORDER, { exposure_order: t2 });
  }, "T", 0, () => {
    let [e2, i2] = (0, t.useState)(n);
    return (0, t.useEffect)(() => (i2(n()), s.h.hasInitialized || s.h.initializePromise.then(() => i2(n())), s.h.subscribe("agentPlanMode", (e3) => i2(e3))), []), e2;
  }], 337798);
  var l = e.i(212757), o = e.i(107749);
  let d = (e2) => ({ prompt: e2.prompt, ...e2.selectedSkills?.length ? { selectedSkills: e2.selectedSkills } : {}, attachments: e2.attachments, task: e2.task, imageMode: e2.imageMode }), c = (e2) => "" !== (0, l.H)(d(e2)) || !!e2.selectedSkills?.length;
  e.s(["M", 0, (e2) => !(0, o.O)(e2.selectedSkills ?? []) && c(e2), "W", 0, c, "K", 0, (e2) => null !== e2.submission, "i", 0, d, "S", 0, (e2, t2) => e2.route ?? t2], 867373);
}, 195697, (e) => {
  "use strict";
  e.i(709366);
  var t = e.i(683275);
  e.s(["f", 0, (e2) => {
    let i = e2.indexOf("[");
    for (let s2 of (0, t.f)(e2)) {
      if (-1 === i || i < s2.start) break;
      i < s2.end && (i = e2.indexOf("[", s2.end));
    }
    if (-1 === i) return null;
    let s = e2.indexOf("]", i + 1);
    return -1 === s || s === i + 1 ? null : { from: i, to: s + 1 };
  }]);
}, 560787, 27268, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), s = e.i(996651), r = e.i(579650), a = e.i(843946), n = e.i(191788);
  e.i(905506);
  var l = e.i(84723), o = e.i(267158);
  let d = n.default.lazy(() => e.A(866756).then((e2) => ({ default: e2.default })));
  e.s(["f", 0, d], 27268), e.s(["f", 0, ({ label: c, initialValue: u = "", updateValue: m, helperText: f, language: p, ...h }) => {
    let [g, x] = (0, n.useState)(u), [_, b] = (0, n.useState)(null), v = (0, n.useRef)(m);
    v.current = m;
    let j = (0, n.useRef)(u), y = (0, n.useCallback)((e2) => {
      j.current = e2, v.current(e2);
    }, []), S = (0, l.C)(y, 100), [w, E] = (0, n.useState)();
    (0, n.useEffect)(() => {
      "css" === p ? e.A(720036).then((e2) => {
        E(e2.css());
      }) : "html" === p && e.A(162883).then((e2) => {
        E(e2.html());
      });
    }, [p]);
    let k = (0, n.useRef)(u);
    (0, o.f)(() => {
      g !== k.current && (k.current = g, b(null), S(g));
    }, [g, S], [g]), (0, n.useEffect)(() => () => {
      k.current !== j.current && y(k.current);
    }, [y]);
    let C = [w].filter(Boolean);
    return (0, t.jsxs)(s.K, { isInvalid: !!_, children: [(0, t.jsx)(a.f, { children: c }), _ && (0, t.jsx)(r.f, { children: _ }), f && (0, t.jsx)(s.v, { children: f }), (0, t.jsx)(i.f, { border: "1px solid", borderColor: "gray.200", fontSize: "md", position: "relative", children: (0, t.jsx)(n.Suspense, { fallback: (0, t.jsx)("span", {}), children: (0, t.jsx)(d, { value: g, extensions: C, onChange: x, ...h }) }) })] });
  }], 560787);
}, 741902, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(408122), s = e.i(191788), r = e.i(849187), a = e.i(103104), n = e.i(716597), l = e.i(25747), o = e.i(256266), d = e.i(969641), c = e.i(335799), u = e.i(996651), m = e.i(843946), f = e.i(7820), p = e.i(775493), h = e.i(704077), g = e.i(112010), x = e.i(588183), _ = e.i(75495), b = e.i(575329), v = e.i(751827), j = e.i(918228), y = e.i(887527), S = e.i(892194), w = e.i(358280), E = e.i(148908), k = e.i(109238), C = e.i(526436);
  let I = ({ fileTitle: e2, sourceHasSite: i2, destinations: r2, currentWorkspaceId: n2, onConfirm: l2, onClose: o2 }) => {
    let I2 = r2.find((e3) => e3.id === n2), R2 = (0, E.default)(r2.filter((e3) => e3.id !== n2), (e3) => e3.name.toLowerCase()), T = null == I2, [A, M] = (0, s.useState)(T), [O, D] = (0, s.useState)(1 === R2.length ? R2[0].id : ""), q = A ? R2.find((e3) => e3.id === O) : I2, P = (0, S.W)("gray.600", "gray.400");
    return (0, t.jsxs)(p.n, { isOpen: true, onClose: o2, size: "md", children: [(0, t.jsx)(v.f, {}), (0, t.jsxs)(x.f, { children: [(0, t.jsx)(b.f, { children: (0, t.jsx)(w.O, { id: "hOtqzB", values: { GAMMA_ARTIFACT_PROPER_NOUN: a.rS } }) }), (0, t.jsx)(g.f, {}), (0, t.jsx)(h.f, { children: (0, t.jsxs)(j.f, { spacing: 5, children: [(0, t.jsx)(y.f, { fontSize: "sm", color: P, children: e2 ? (0, t.jsx)(w.O, { id: "uDlgLI", values: { fileTitle: e2 } }) : (0, t.jsx)(w.O, { id: "DYePQk", values: { GAMMA_ARTIFACT_PROPER_NOUN: a.rS } }) }), (0, t.jsxs)(u.K, { display: "flex", alignItems: "center", justifyContent: "space-between", isDisabled: T, children: [(0, t.jsx)(m.f, { htmlFor: "duplicate-to-another-workspace", mb: 0, children: (0, t.jsx)(w.O, { id: "20TMD5" }) }), (0, t.jsx)(f.f, { id: "duplicate-to-another-workspace", isChecked: A, onChange: (e3) => M(e3.target.checked), "data-testid": "duplicate-destination-switch" })] }), A && (0, t.jsx)(C.f, { destinations: R2, value: O, onChange: D }), A && q && (0, t.jsx)(k.f, { workspaceId: q.id, workspaceName: q.name, sourceHasSite: i2 }, q.id)] }) }), (0, t.jsx)(_.f, { children: (0, t.jsxs)(c.f, { children: [(0, t.jsx)(d.f, { variant: "ghost", onClick: o2, children: (0, t.jsx)(w.O, { id: "dEgA5A" }) }), (0, t.jsx)(d.f, { variant: "solid", isDisabled: !q, onClick: () => q && l2(q), children: (0, t.jsx)(y.f, { as: "span", noOfLines: 1, maxW: "16rem", children: A ? (0, t.jsx)(w.O, { id: "_66mSQ" }) : (0, t.jsx)(w.O, { id: "euc6Ns" }) }) })] }) })] })] });
  };
  var R = e.i(33739);
  e.s(["f", 0, () => {
    let e2 = (0, r.S)("duplicateDestinationPicker") && !(0, o.r)(), d2 = (0, n.j)(), { user: c2, currentWorkspace: u2 } = (0, l.G)(), [m2, f2] = (0, s.useState)(null), p2 = (0, s.useCallback)(() => (0, R.f)({ memberships: c2?.workspaceMemberships ?? [], currentWorkspaceId: u2?.id }), [c2?.workspaceMemberships, u2?.id]), h2 = (0, s.useCallback)((t2) => {
      if (e2 && !(p2().destinations.length > 0)) return i.X._({ id: "Jtx504", values: { GAMMA_ARTIFACT_PROPER_NOUN: a.rS } });
    }, [e2, p2]), g2 = (0, s.useCallback)((e3, t2) => d2({ ...e3, navigateToCopy: false, targetWorkspaceId: t2.id, targetWorkspaceName: t2.name }), [d2]), x2 = (0, s.useCallback)((t2, i2) => {
      if (!e2) return d2(i2);
      let s2 = p2();
      if (0 !== s2.destinations.length) return 1 === s2.destinations.length ? g2(i2, s2.destinations[0]) : (f2({ file: t2, args: i2, destinations: s2 }), "picker");
    }, [e2, d2, p2, g2]), _2 = m2 ? (0, t.jsx)(I, { fileTitle: m2.args.fileTitle, sourceHasSite: null != m2.file.site, currentWorkspaceId: u2?.id, destinations: m2.destinations.destinations, onClose: () => f2(null), onConfirm: (e3) => {
      f2(null), g2(m2.args, e3);
    } }) : null;
    return { duplicate: x2, getDisabledMessage: h2, opensPicker: e2 && p2().destinations.length > 1, modal: _2 };
  }], 741902);
}, 812529, 59314, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(144786);
  var i = e.i(275316), s = e.i(724376), r = e.i(729032), a = e.i(418755);
  e.i(734710);
  var n = e.i(78387), l = e.i(468738);
  let o = (e2, { lifecycle: i2, historyKey: r2 = e2 } = {}) => {
    let a2 = (0, l.T)(), o2 = i2?.onShown, d = i2?.onDismiss, c = i2?.onAction, u = (0, t.useCallback)((t2) => {
      a2?.track(n.o.GUIDE_VIEWED, { guide_key: e2, ...t2 }), (0, s.m)(r2, { seenAt: /* @__PURE__ */ new Date() }), o2?.(t2);
    }, [a2, e2, r2, o2]);
    return { onShown: u, onDismiss: (0, t.useCallback)((t2) => {
      a2?.track(n.o.GUIDE_DISMISSED, { guide_key: e2, ...t2 }), (0, s.m)(r2, { archivedAt: /* @__PURE__ */ new Date() }), d?.(t2);
    }, [a2, e2, r2, d]), onAction: (0, t.useCallback)((t2) => {
      a2?.track(n.o.GUIDE_ACTION_CLICKED, { guide_key: e2, ...t2 }), (0, s.m)(r2, { interactedAt: /* @__PURE__ */ new Date() }), c?.(t2);
    }, [a2, e2, r2, c]) };
  };
  e.s(["f", 0, o], 59314), e.s(["f", 0, ({ guideKey: e2, location: n2, isLoading: l2, isEligible: d, trackShownWhen: c = true, experimentFlag: u, delayMs: m, cooldownMs: f, historyKey: p, metadata: h, lifecycle: g }) => {
    let { onShown: x, onDismiss: _, onAction: b } = o(e2, { lifecycle: g, historyKey: p }), [v, j] = (0, t.useState)(void 0 === m), y = (0, t.useRef)(m);
    (0, t.useEffect)(() => {
      let e3 = y.current;
      if (void 0 === e3) return;
      let t2 = setTimeout(() => j(true), e3);
      return () => clearTimeout(t2);
    }, []);
    let S = l2 || !v, { hasInitialized: w } = (0, i.Y)(), E = !S && d && (void 0 === u || w);
    (0, t.useEffect)(() => {
      (0, s.r)(n2, e2, { isLoading: S, isEligible: E, experimentFlag: u, cooldownMs: f, historyKey: p });
    }, [n2, e2, S, E, u, f, p]), (0, t.useEffect)(() => () => (0, s.d)(n2, e2), [n2, e2]);
    let k = (0, a.g)((0, r.q)(n2, e2)), C = (0, a.g)(r.d), I = k && (C === e2 || E), R = (0, t.useRef)(false);
    return (0, t.useEffect)(() => {
      I && c && !R.current && (R.current = true, x({ location: n2, ...h }));
    }, [I, c, x, n2, h]), { isVisible: I, onDismiss: (0, t.useCallback)(() => {
      _({ location: n2, ...h });
    }, [_, n2, h]), onAction: (0, t.useCallback)((e3) => {
      b({ location: n2, ...e3 });
    }, [b, n2]) };
  }], 812529);
}, 196885, (e) => {
  "use strict";
  var t = e.i(367792);
  let i = "https://apps.apple.com/us/app/gamma-app/id6768404578", s = "https://play.google.com/store/apps/details?id=app.gamma.mobile";
  e.s(["O", 0, i, "g", 0, s, "I", 0, { ios: i, android: s }, "s", 0, (e2) => {
    let i2 = new URL("/mobile-app", t.S.FRONTEND_URL);
    return Object.entries(e2 ?? {}).forEach(([e3, t2]) => i2.searchParams.set(e3, t2)), i2.toString();
  }]);
}, 370768, (e) => {
  "use strict";
  var t = e.i(196885), i = e.i(256266), s = e.i(820555);
  e.s(["o", 0, () => (0, s.Q)() || (0, i.C)() ? null : (0, i.S)(), "U", 0, (e2, i2) => {
    let s2 = new URL("ios" === e2 ? t.O : t.g), r = { utm_source: "gamma_web", utm_medium: "mobile_web_to_app", utm_campaign: i2 };
    return Object.entries(r).forEach(([e3, t2]) => s2.searchParams.set(e3, t2)), "android" === e2 && s2.searchParams.set("referrer", new URLSearchParams(r).toString()), s2.toString();
  }]);
}, 342929, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(275316), s = e.i(584710), r = e.i(736386), a = e.i(430378), n = e.i(78387), l = e.i(25747), o = e.i(911562), d = e.i(45652), c = e.i(370768), u = e.i(367792), m = e.i(89699);
  let f = ["sheet-home", "sheet-gamma", "header", "onboarding", "onboarding-dark", "login-sheet"], p = "gammaMobileWebToAppPreview", h = (e2) => f.some((t2) => t2 === e2), g = { onboardingStep: "20261201_mobile_web_to_app_onboarding_step", homeSheet: s.M.mobile_web_to_app_home_sheet, homeHeader: "20261201_mobile_web_to_app_home_header", gammaSheet: s.M.mobile_web_to_app_gamma_sheet, loginSheet: "20261201_mobile_web_to_app_login_sheet" }, x = { viewed: n.o.GUIDE_VIEWED, clicked: n.o.GUIDE_ACTION_CLICKED, dismissed: n.o.GUIDE_DISMISSED }, _ = { status: "pending" }, b = { status: "unavailable" };
  e.s(["d", 0, () => {
    let e2, { user: i2, isUserLoading: s2 } = (0, l.G)(), { product: f2, isProductLoading: _2 } = (0, r.l)(), b2 = (0, d.Q)(), v = (0, t.useMemo)(() => b2 ? (() => {
      if ("production" === u.S.APPLICATION_ENVIRONMENT) return null;
      let e3 = new URLSearchParams(window.location.search).get("m2a");
      if ("off" === e3) return m.k.removeItem(p), null;
      if (h(e3)) return m.k.setItem(p, e3), e3;
      let t2 = m.k.getItem(p);
      return h(t2) ? t2 : null;
    })() : null, [b2]), j = (0, t.useMemo)(() => b2 ? (0, c.o)() : null, [b2]), y = j ?? "ios", S = null !== j, w = !s2 && !!i2 && !_2 && null === f2, E = !!(i2 && (0, o.f)(i2) && (e2 = i2.createdTime, Date.now() - new Date(e2).getTime() >= 864e5)), k = (0, t.useCallback)((e3, t2, i3) => {
      a.f.track(x[e3], { guide_key: g[t2], surface: t2, os: y, ...i3 });
    }, [y]), C = (0, t.useCallback)((e3, t2, i3) => {
      a.f.track(n.o.MOBILE_WEB_TO_APP_WOULD_SHOW, { surface: e3, flag: t2, arm: i3, os: y });
    }, [y]);
    return { os: y, preview: v, canPrompt: S && w, isReturningUser: S && w && E, track: k, trackWouldShow: C };
  }, "I", 0, (e2, s2, r2, a2, { giveUpAfterMs: n2 } = {}) => {
    let { currentWorkspace: o2 } = (0, l.G)(), d2 = (0, i.Z)(o2?.id), c2 = (0, t.useSyncExternalStore)((e3) => i.h.onChange(e3), () => i.h.isUnavailable, () => false), [u2, m2] = (0, t.useState)(_), f2 = "pending" === u2.status;
    return (0, t.useEffect)(() => {
      if (!f2 || !r2) return;
      if (c2) return void m2(b);
      if (!d2 || !o2?.id) return;
      let t2 = i.h.get(e2);
      a2(s2, e2, String(t2)), m2({ status: "ready", arm: t2 });
    }, [f2, r2, c2, d2, o2?.id, e2, s2, a2]), (0, t.useEffect)(() => {
      if (void 0 === n2 || !f2 || !r2) return;
      let e3 = setTimeout(() => m2(b), n2);
      return () => clearTimeout(e3);
    }, [n2, f2, r2]), u2;
  }], 342929);
}, 926970, (e) => {
  "use strict";
  var t, i = e.i(391398), s = e.i(775493), r = e.i(704077), a = e.i(588183), n = e.i(751827), l = e.i(918228), o = e.i(191788), d = e.i(180078), c = e.i(418755), u = e.i(166740), m = e.i(188407), f = e.i(428683), p = e.i(402818), h = e.i(112010), g = e.i(28561), x = e.i(413829);
  e.i(185340);
  var _ = e.i(976154), b = e.i(727961), v = e.i(370848);
  e.i(312434);
  var j = e.i(151345);
  e.i(734710);
  var y = e.i(78387);
  e.i(615835);
  var S = e.i(25747), w = e.i(256266);
  e.i(905506);
  var E = e.i(84723), k = e.i(267158), C = e.i(792565), I = e.i(907839), R = e.i(555145), T = e.i(427001), A = e.i(264333), M = e.i(887527), O = e.i(892194), D = e.i(575084), q = e.i(541075), P = e.i(358280), L = e.i(103104), N = e.i(576897), U = e.i(364372);
  let z = ({ query: e2, isActive: t2, focusedItemEl: s2, onMouseMove: r2 }) => {
    let a2 = (0, O.W)("gray.50", "elevation.2"), n2 = (0, O.W)("gray.200", "whiteAlpha.200");
    return (0, i.jsx)(A.c, { mx: 4, children: (0, i.jsxs)(R.f, { ref: t2 ? s2 : null, px: 3, py: 3, bg: t2 ? a2 : "transparent", borderWidth: "1px", borderColor: t2 ? n2 : "transparent", borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", cursor: "pointer", onMouseMove: r2, onClick: () => {
      (0, U.f)(y.o.SEARCH_CREATE_GAMMA, { query: e2 });
    }, children: [(0, i.jsx)(f.f, { p: 2, children: (0, i.jsx)(T.f, { as: q.f, icon: D.zz, color: "blue.600" }) }), (0, i.jsx)(f.f, { p: 2, flex: "1", minW: 0, children: (0, i.jsx)(A.X, { href: (0, N.L)({ query: e2 }), children: (0, i.jsxs)(M.f, { fontWeight: "medium", isTruncated: true, children: [(0, i.jsx)(P.O, { id: "vdzXJn", values: { GAMMA_ARTIFACT_PROPER_NOUN: L.rS } }), (0, i.jsxs)(M.f, { as: "span", fontWeight: "semibold", color: "trueblue.500", children: ['"', e2, '"'] })] }) }) })] }) });
  };
  var H = e.i(865786), G = e.i(878726), F = e.i(260241), W = e.i(480801), B = e.i(595995), K = e.i(788411), V = e.i(290065);
  let X = (e2) => ({ id: e2.mainPageId, title: e2.title ?? "", archived: e2.archived ?? false, previewUrl: e2.previewUrl ?? "", createdTime: e2.createdTime, updatedTime: e2.updatedTime, editedTime: e2.editedTime, createdBy: e2.createdBy ? { id: e2.createdBy.id, displayName: e2.createdBy.displayName ?? "", profileImageUrl: e2.createdBy.profileImageUrl } : null, editors: e2.editors?.map((e3) => ({ user: { id: e3.user.id, displayName: e3.user.displayName ?? "", profileImageUrl: e3.user.profileImageUrl ?? "" } })), file: { id: e2.id, isTemplate: e2.isTemplate ?? false, canvasCards: e2.canvasCards, contentType: e2.contentType }, text: "", __typename: "PseudoDocResult" }), $ = (e2) => "SavedMedia" === e2.__typename || "Folder" === e2.__typename && (0, V.f)(e2.resourceTypes, _.SN.Media), Q = (e2) => "SavedMedia" !== e2.__typename && ("Folder" !== e2.__typename || (0, V.f)(e2.resourceTypes, _.SN.File));
  var Y = ((t = {}).All = "all", t.Media = "media", t.Gammas = "gammas", t);
  let Z = ({ enabled: e2, mediaEnabled: t2, view: s2, onViewChange: r2, onFocus: a2, gammaCount: n2, gammaCountCapped: o2, mediaCount: d2, mediaCountCapped: c2, children: u2 }) => {
    let { _: m2 } = (0, P.z)();
    if (!e2) return u2;
    let p2 = [{ view: Y.All, label: (0, i.jsx)(P.O, { id: "KACyPp" }), count: null, capped: false }, { view: Y.Gammas, label: (0, K.default)(L.H0), count: n2, capped: o2 }, ...t2 ? [{ view: Y.Media, label: (0, i.jsx)(P.O, { id: "Tm36Ph" }), count: d2, capped: c2 }] : []];
    return (0, i.jsxs)(B.i, { as: l.f, display: "flex", spacing: 0, minH: 0, variant: "soft-rounded", size: "sm", index: p2.findIndex((e3) => e3.view === s2), onChange: (e3) => r2(p2[e3].view), children: [(0, i.jsx)(f.f, { px: 4, pb: 3, overflowX: "auto", flexShrink: 0, children: (0, i.jsx)(G.f, { "aria-label": m2({ id: "li2SBi" }), children: p2.map((e3) => (0, i.jsx)(H.f, { onFocus: (e4) => {
      a2(), e4.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, children: (0, i.jsxs)(R.f, { spacing: 1, align: "baseline", children: [(0, i.jsx)(M.f, { children: e3.label }), null !== e3.count && (0, i.jsxs)(M.f, { fontSize: "xs", children: [e3.count, e3.capped && "+"] })] }) }, e3.view)) }) }), (0, i.jsx)(W.f, { as: l.f, spacing: 0, minH: 0, children: p2.map((e3) => (0, i.jsx)(F.f, { as: l.f, spacing: 0, minH: 0, p: 0, children: s2 === e3.view && u2 }, e3.view)) })] });
  };
  var J = e.i(168578), ee = e.i(865639), et = e.i(965837), ei = e.i(774314), es = e.i(147349), er = e.i(408122);
  let ea = ({ inputRef: e2, onChange: t2, onFocus: s2, query: r2, isLoading: a2, isFocused: n2 }) => ((0, o.useEffect)(() => {
    e2.current && n2 && (e2.current.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }), e2.current.focus());
  }, [e2, n2]), (0, i.jsxs)(et.H, { size: "lg", variant: "unstyled", sx: { input: { paddingInlineStart: 12 } }, children: [(0, i.jsx)(ei.K, { p: 4, pointerEvents: "none", color: "gray.300", children: (0, i.jsx)(J.f, {}) }), (0, i.jsx)(ee.f, { placeholder: er.X._({ id: "NiZZRh" }), p: 3, border: "none", outline: "none", shadow: "none", value: r2, onChange: t2, onFocus: s2, _placeholder: { opacity: 1, color: "gray.300" }, ref: e2 }), (0, i.jsx)(ei.w, { p: 4, pointerEvents: "none", color: "gray.500", opacity: +!!a2, transitionProperty: "common", transitionDuration: "normal", marginInlineEnd: 8 * !!(0, w.r)(), children: (0, i.jsx)(es.f, { size: "sm" }) })] }));
  var en = e.i(746706), el = e.i(970346), eo = e.i(344233), ed = e.i(222625), ec = e.i(864860);
  e.i(828525);
  var eu = e.i(98398);
  let em = ({ onClose: e2, showTip: t2 }) => (0, i.jsxs)(el.f, { in: t2, children: [(0, i.jsx)(p.f, {}), (0, i.jsxs)(R.f, { p: 4, px: 6, children: [(0, i.jsxs)(M.f, { fontSize: "sm", color: "gray.600", children: [(0, i.jsxs)("span", { role: "img", "aria-label": "Wave", children: ["\u{1F44B}", " "] }), (0, i.jsx)(P.O, { id: "3SXj0j", values: { 0: (0, eu.e)("Mod+K") }, components: { 0: (0, i.jsx)(ed.f, {}) } })] }), (0, i.jsx)(ec.f, {}), (0, i.jsx)(eo.f, { "aria-label": er.X._({ id: "yz7wBu" }), icon: (0, i.jsx)(en.f, { boxSize: 2.5 }), isRound: true, size: "xs", variant: "ghost", onClick: e2 })] })] });
  var ef = e.i(969641), ep = e.i(349904), eh = e.i(641099), eg = e.i(524473), ex = e.i(78608), e_ = e.i(962835), eb = e.i(688293), ev = e.i(340168);
  let ej = ({ result: e2, resourceType: t2, isActive: s2, focusedItemEl: r2, onMouseMove: a2, onMouseEnter: n2, onClick: o2 }) => {
    let d2 = (0, O.W)("gray.50", "elevation.2"), c2 = (0, O.W)("gray.200", "whiteAlpha.200"), u2 = (0, O.W)("gray.700", "whiteAlpha.800"), { id: m2, name: p2 } = e2, h2 = t2 === _.SN.Media;
    return (0, i.jsx)(A.c, { children: (0, i.jsxs)(R.f, { ref: s2 ? r2 : null, className: "search-result", wordBreak: "break-word", onMouseMove: a2, onMouseEnter: n2, p: 3, align: "flex-start", alignItems: "center", borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", role: "group", bg: s2 ? d2 : "transparent", cursor: "pointer", color: u2, borderWidth: "1px", borderColor: s2 ? c2 : "transparent", spacing: { base: 0, sm: 4 }, onClick: o2, "data-testid": `search-result-folder-${m2}`, children: [(0, i.jsx)(f.f, { p: 2, children: (0, i.jsx)(q.f, { icon: eg.Aq }) }), (0, i.jsx)(l.f, { spacing: 2, flex: "1", children: (0, i.jsxs)(A.X, { href: h2 ? `${e_.f}?folderId=${m2}` : (0, N.$)({ id: m2, name: p2 }), children: [(0, i.jsx)(M.f, { children: p2 }), (0, i.jsx)(M.f, { fontSize: "sm", color: "gray.400", children: h2 ? (0, i.jsx)(P.O, { id: "VXGYf-" }) : (0, i.jsx)(P.O, { id: "kNqMMd" }) })] }) })] }) });
  };
  var ey = e.i(818315), eS = e.i(160396);
  let ew = ({ result: e2, isActive: t2, focusedItemEl: s2, onMouseMove: r2, onClick: a2 }) => {
    let n2 = (0, O.W)("blue.50", "elevation.2"), o2 = (0, O.W)("blue.200", "blue.600"), d2 = (0, O.W)("gray.700", "whiteAlpha.800"), c2 = e2.attrs, u2 = e2.type === _.nR.Video ? c2.meta?.poster : c2.src, m2 = c2.name || c2.aiParams?.prompt || c2.query || (e2.type === _.nR.Video ? er.X._({ id: "vSJd18" }) : er.X._({ id: "hG89Ed" }));
    return (0, i.jsx)(A.c, { children: (0, i.jsxs)(l.f, { ref: t2 ? s2 : null, className: "search-result", onMouseMove: r2, onClick: a2, p: 2, h: "full", borderRadius: "md", bg: t2 ? n2 : "transparent", color: d2, borderWidth: "1px", borderColor: t2 ? o2 : "transparent", spacing: 2, cursor: "pointer", "data-testid": `search-result-media-${e2.id}`, children: [(0, i.jsx)(ey.f, { src: u2 ? (0, eS.b)(u2, { width: 200 }) : void 0, alt: "", w: "full", h: 28, bg: "gray.100", flexShrink: 0, objectFit: "cover", borderRadius: "md", fallback: (0, i.jsx)(ep.V, { w: "full", h: 28, bg: "gray.100", color: "gray.600", children: (0, i.jsx)(q.f, { icon: e2.type === _.nR.Video ? eg.OK : eg.t$ }) }) }), (0, i.jsx)(l.f, { spacing: 1, flex: "1", minW: 0, children: (0, i.jsx)(A.X, { href: `${e_.f}/${e2.id}`, children: (0, i.jsx)(M.f, { fontSize: "sm", noOfLines: 2, children: m2 }) }) })] }) });
  }, eE = ({ results: e2, focusedIndex: t2, focusedItemEl: s2, onMouseMove: r2, view: a2, showMediaPreview: n2, mediaColumns: d2, mediaCount: u2, showSections: m2, showRecentGammas: f2, isSearchLoading: h2, hasSearchError: g2, isMediaLoading: x2, hasMediaError: b2 }) => {
    let v2 = (0, c.g)(eb.q), j2 = (0, E.C)((0, o.useCallback)((t3, i2) => {
      (0, U.f)(y.o.SEARCH_RESULT_HOVERED, { result_type: t3.__typename, result_id: t3.id, result_index: i2, result_count: e2.length });
    }, [e2.length]), 600), S2 = (0, o.useCallback)((t3, i2) => {
      (0, U.f)(y.o.SEARCH_RESULT_SELECTED, { result_type: t3.__typename, result_id: t3.id, result_index: i2, result_count: e2.length });
    }, [e2.length]), w2 = (e3) => $(e3) && (a2 === Y.Media || !Q(e3)), k2 = e2.filter(w2).length, C2 = 0 === k2 && (x2 || b2 || 0 === u2), I2 = (n2 || a2 === Y.Media) && (k2 > 0 || 0 === u2 || x2 || b2), T2 = e2.map((e3, a3) => "DocResult" === e3.__typename || "PseudoDocResult" === e3.__typename ? (0, i.jsx)(ev.f, { result: e3, isActive: t2 === a3, focusedItemEl: s2, onMouseMove: () => {
      r2(a3);
    }, onMouseEnter: () => {
      j2(e3, a3);
    }, onClick: () => {
      S2(e3, a3), v2?.();
    } }, e3.id) : "Folder" === e3.__typename ? (0, i.jsx)(ej, { result: e3, resourceType: w2(e3) ? _.SN.Media : _.SN.File, isActive: t2 === a3, focusedItemEl: s2, onMouseMove: () => {
      r2(a3), j2(e3, a3);
    }, onClick: () => {
      S2(e3, a3), v2?.();
    } }, e3.id) : "SavedMedia" === e3.__typename ? (0, i.jsx)(ew, { result: e3, isActive: t2 === a3, focusedItemEl: s2, onMouseMove: () => {
      r2(a3), j2(e3, a3);
    }, onClick: () => S2(e3, a3) }, e3.id) : null), A2 = T2.filter((t3, i2) => !w2(e2[i2])), O2 = T2.filter((t3, i2) => "Folder" === e2[i2].__typename && w2(e2[i2])), D2 = T2.filter((t3, i2) => "SavedMedia" === e2[i2].__typename);
    return (0, i.jsxs)(l.f, { spacing: 4, px: 4, pb: 4, "data-testid": "search-results-wrapper", children: [!m2 && (0, i.jsx)(l.f, { spacing: 1, children: T2 }), m2 && (A2.length > 0 || a2 === Y.Gammas) && (0, i.jsxs)(l.f, { spacing: 1, children: [(0, i.jsx)(ex.f, { as: "h2", px: 2, children: f2 ? (0, i.jsx)(P.O, { id: "IT_Td9", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: L.H0 } }) : (0, K.default)(L.H0) }), A2, 0 === A2.length && (0, i.jsx)(ep.V, { p: 4, children: h2 ? (0, i.jsx)(es.f, { size: "sm" }) : (0, i.jsx)(M.f, { fontSize: "sm", children: g2 ? (0, i.jsx)(P.O, { id: "_2QSq9" }) : (0, i.jsx)(P.O, { id: "925LgC", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: L.H0 } }) }) })] }), I2 && (0, i.jsxs)(l.f, { spacing: 2, children: [A2.length > 0 && (0, i.jsx)(p.f, {}), (0, i.jsxs)(R.f, { justify: "space-between", px: 2, children: [(0, i.jsx)(ex.f, { as: "h2", children: (0, i.jsx)(P.O, { id: "xYilR2" }) }), a2 === Y.Media && (0, i.jsx)(ef.f, { as: "a", href: e_.f, target: "_blank", rel: "noopener noreferrer", variant: "ghost", size: 2 === d2 ? "md" : "sm", rightIcon: (0, i.jsx)(q.f, { icon: eg.MR }), children: (0, i.jsx)(P.O, { id: "RnPzBw" }) })] }), O2.length > 0 && (0, i.jsx)(l.f, { spacing: 1, children: O2 }), (D2.length > 0 || C2 || n2 && x2 && O2.length < d2) && (0, i.jsxs)(eh.f, { columns: d2, spacing: 2, minH: n2 ? 48 : void 0, children: [D2, C2 && (0, i.jsx)(ep.V, { gridColumn: "1 / -1", px: 2, children: x2 ? (0, i.jsx)(es.f, { size: "sm" }) : (0, i.jsx)(M.f, { fontSize: "sm", children: b2 ? (0, i.jsx)(P.O, { id: "UHhphI" }) : (0, i.jsx)(P.O, { id: "zwuoRM" }) }) })] })] })] });
  }, ek = [_.B8.Doc, _.B8.Folder], eC = (0, g.default)("mod+K"), eI = () => {
    let { user: e2, currentWorkspace: t2 } = (0, S.G)(), s2 = (0, c.t)(), r2 = (0, c.g)(eb.L), a2 = (0, c.g)(eb.O), n2 = (0, c.g)(eb.q), d2 = !n2, u2 = (0, v.f)(t2?.id, e2?.id, a2 && d2 && !!r2.trim()), g2 = u2 ? _.Nq.Workspace : _.Nq.User, R2 = d2 && u2, [T2, A2] = (0, o.useState)(Y.All), M2 = (0, m.Z)({ base: 2, sm: 3 }) ?? 3, [O2, D2] = (0, o.useState)(true), [q2, P2] = (0, o.useState)(null), [L2, N2] = (0, C.j)(I.f.hasDismissedSearchTip, false), H2 = (0, o.useRef)(null), G2 = (0, o.useRef)(null), F2 = (0, o.useRef)(null), W2 = (0, o.useRef)(false), B2 = (0, o.useRef)(false), [K2, V2] = (0, o.useState)(false), { recentItems: J2 } = (({ isOpen: e3 }) => {
      let { currentWorkspace: t3 } = (0, S.G)(), i2 = t3?.id, { data: s3 } = (0, b.AB)({ variables: { first: 50, workspaceId: i2, archived: false, sortBy: { field: _.TR.LastViewed, direction: _.p1.Desc } }, fetchPolicy: "cache-first", skip: !e3 });
      return { recentItems: (s3?.files.edges.map((e4) => e4.node) || []).filter((e4) => e4.mainPageId).slice(0, 50).map(X) };
    })({ isOpen: a2 }), [ee2, { data: et2, loading: ei2, error: es2, variables: er2 }] = (0, b.YH)(), en2 = !!r2.trim() && (ei2 || er2?.query !== r2 || er2?.workspaceId !== t2?.id), [el2, { data: eo2, loading: ed2, error: ec2, variables: eu2 }] = (0, b.IF)(), ef2 = d2 && !!r2.trim() && (ed2 || eu2?.query !== r2 || eu2?.scope !== g2 || eu2?.workspaceId !== t2?.id), { results: ep2, gammaResults: eh2, mediaResults: eg2 } = (0, o.useMemo)(() => {
      let e3 = [...!d2 || eu2?.query !== r2 || eu2?.scope !== g2 || eu2?.workspaceId !== t2?.id || ed2 || ec2 ? [] : (eo2?.searchSavedMedia ?? []).slice(0, 10), ...(et2?.search ?? []).filter((e4) => void 0 !== e4 && ("DocResult" === e4.__typename || "Folder" === e4.__typename && (Q(e4) || R2 && !en2 && !es2)))], i2 = 0, s3 = e3.filter((e4) => !!Q(e4) && ("Folder" !== e4.__typename || i2++ < 20)), a3 = [...!R2 || en2 || es2 ? [] : e3.filter((e4) => "Folder" === e4.__typename && $(e4)).slice(0, 20), ...e3.filter((e4) => "SavedMedia" === e4.__typename)];
      return { results: e3, gammaResults: s3, mediaResults: a3 };
    }, [et2?.search, R2, en2, es2, d2, eo2, ed2, ec2, eu2, g2, r2, t2?.id]), ex2 = T2 === Y.All && r2.trim().length >= 3, e_2 = !n2 && !!r2.trim(), ev2 = d2 && T2 === Y.All && !!r2.trim(), ej2 = (0, o.useCallback)((e3) => {
      A2(e3), P2(null), D2(false), F2.current && (F2.current.scrollTop = 0);
    }, []);
    (0, o.useEffect)(() => {
      A2(Y.All), P2(null), D2(true);
    }, [t2?.id, a2, d2, ej2]);
    let ey2 = (0, E.C)((0, o.useCallback)(({ workspaceId: e3, query: t3 }) => {
      (0, U.f)(y.o.SEARCH_QUERY_TYPED, { query: t3 }), ee2({ variables: { workspaceId: e3, query: t3, types: ek, includeMediaFolders: R2 } }), d2 && el2({ variables: { workspaceId: e3, query: t3, scope: g2 } });
    }, [ee2, el2, d2, g2, R2]), 600);
    (0, o.useEffect)(() => {
      let e3 = t2?.id;
      if (r2.trim() && e3) return ey2({ workspaceId: e3, query: r2 }), () => ey2.cancel();
    }, [t2?.id, ey2, r2]);
    let eS2 = (0, o.useMemo)(() => {
      let e3 = eh2.length > 0 ? eh2 : J2 || [];
      return T2 === Y.Media ? eg2 : T2 === Y.Gammas ? e3 : r2 && "" !== r2.trim() ? ev2 ? [...e3.slice(0, 3), ...eg2.filter((e4) => !Q(e4)).slice(0, M2)] : e3 : J2 || [];
    }, [r2, eh2, eg2, J2, T2, M2, ev2]), ew2 = eS2.filter((e3) => "SavedMedia" === e3.__typename).length, eI2 = eS2.findIndex((e3) => "SavedMedia" === e3.__typename), eR2 = eh2.filter((e3) => "DocResult" === e3.__typename).length, eT2 = eh2.filter((e3) => "Folder" === e3.__typename).length, eA = eg2.filter((e3) => "Folder" === e3.__typename).length, eM = eh2.length, eO = eg2.filter((e3) => "SavedMedia" === e3.__typename).length, eD = eg2.length, eq = (0, o.useMemo)(() => {
      let e3 = eS2.map((e4) => e4.id);
      return ex2 && e3.push("createGamma"), e3;
    }, [ex2, eS2]), eP = eq.map((e3) => "createGamma" === e3 ? "createGamma" : "searchResult"), eL = null === q2 ? -1 : eq.indexOf(q2), eN = (0, o.useCallback)((e3) => {
      P2(eq[e3] ?? null);
    }, [eq]), eU = (0, E.C)((0, o.useCallback)((e3) => {
      if (ep2.length > 0) {
        let t3 = "up" === e3 ? y.o.SEARCH_RESULT_ARROW_UP : y.o.SEARCH_RESULT_ARROW_DOWN;
        (0, U.f)(t3, { query: r2, result_count: ep2.length });
      }
    }, [ep2.length, r2]), 600), ez = (0, o.useCallback)((e3) => {
      W2.current || (W2.current = true, (0, U.f)(y.o.SEARCH_RESULT_SCROLLED, { result_count: eP.length })), e3.target instanceof HTMLDivElement && e3.target.scrollTop + e3.target.clientHeight >= e3.target.scrollHeight - 100 && !B2.current && (B2.current = true, (0, U.f)(y.o.SEARCH_RESULT_SCROLLED_BOTTOM, { result_count: eP.length }));
    }, [eP.length]), eH = (0, o.useCallback)((e3 = { target: "_self" }) => {
      let { target: t3 } = e3 || {}, i2 = H2.current?.querySelector("[href]")?.href;
      i2 ? window.open(i2, t3) : console.error("[SearchModal] No href found");
    }, [H2]), eG = (0, o.useRef)({ focusedIndex: eL, displayResults: eS2, goToItem: eH, searchInputFocused: O2, visibleItemTypes: eP, allowNativeTab: e_2 });
    eG.current = { focusedIndex: eL, displayResults: eS2, goToItem: eH, searchInputFocused: O2, visibleItemTypes: eP, allowNativeTab: e_2 }, (0, o.useEffect)(() => {
      if (a2) return j.f.on("keydown", "GLOBAL_SEARCH", (e3) => {
        let { key: t3 } = e3;
        if (eC(e3)) return true;
        let i2 = eG.current;
        if (i2.allowNativeTab && ["Shift", "Control", "Alt", "Meta"].includes(t3)) return true;
        if (i2.allowNativeTab && "Tab" === t3) return eN(-1), D2(false), true;
        let s3 = e3.target instanceof HTMLElement ? e3.target.closest("button, a") : null;
        if (s3 && ("Enter" === t3 || " " === t3) || s3?.getAttribute("role") === "tab" && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(t3)) return true;
        let a3 = i2.visibleItemTypes.indexOf("searchResult"), n3 = a3 + eI2;
        switch (t3) {
          case "Escape":
            return e3.preventDefault(), e3.stopPropagation(), true;
          case "Tab":
            return e3.preventDefault(), i2.searchInputFocused ? eN((0, x.default)(i2.focusedIndex - 1, 0, i2.visibleItemTypes.length - 1)) : eN(-1), D2(!i2.searchInputFocused), true;
          case "Enter":
            if (e3.preventDefault(), i2.searchInputFocused || i2.focusedIndex < 0) ey2.flush();
            else if (i2.visibleItemTypes.length > 0) {
              if ("searchResult" === i2.visibleItemTypes[i2.focusedIndex]) {
                let t4 = i2.focusedIndex - a3, s4 = i2.displayResults[t4];
                (0, U.f)(y.o.SEARCH_RESULT_SELECTED, { query: r2, result_type: s4?.__typename, result_id: s4?.id, result_index: t4, result_count: i2.displayResults.length, target: e3.metaKey || e3.ctrlKey ? "_blank" : "_self" });
              } else "createGamma" === i2.visibleItemTypes[i2.focusedIndex] && (0, U.f)(y.o.SEARCH_CREATE_GAMMA, { query: r2 });
              i2.goToItem({ target: e3.metaKey || e3.ctrlKey ? "_blank" : "_self" });
            }
            return true;
          case "ArrowUp":
            if (e3.preventDefault(), s3?.blur(), i2.focusedIndex < 0) D2(false), eN(i2.visibleItemTypes.length - 1);
            else if (ew2 > 0 && i2.focusedIndex >= n3 && i2.focusedIndex < n3 + ew2) {
              let e4 = i2.focusedIndex - M2, t4 = e4 < n3 ? n3 - 1 : e4;
              D2(t4 < 0), eN(t4);
            } else 0 == i2.focusedIndex ? (D2(true), eN(-1)) : (D2(false), eN((0, x.default)(i2.focusedIndex - 1, -1, i2.visibleItemTypes.length - 1)));
            return V2(true), eU("up"), true;
          case "ArrowDown":
            if (e3.preventDefault(), s3?.blur(), i2.focusedIndex < 0) D2(false), eN(0);
            else if (ew2 > 0 && i2.focusedIndex >= n3 && i2.focusedIndex < n3 + ew2) {
              let e4 = i2.focusedIndex + M2, t4 = n3 + ew2, s4 = Math.floor((i2.focusedIndex - n3) / M2) === Math.floor((ew2 - 1) / M2) ? t4 : Math.min(e4, t4 - 1), r3 = s4 >= i2.visibleItemTypes.length;
              D2(r3), eN(r3 ? -1 : s4);
            } else i2.focusedIndex >= i2.visibleItemTypes.length - 1 ? (D2(true), eN(-1)) : (D2(false), eN((0, x.default)(i2.focusedIndex + 1, -1, i2.visibleItemTypes.length - 1)));
            return V2(true), eU("down"), true;
          case "ArrowLeft":
          case "ArrowRight": {
            if (i2.searchInputFocused) return false;
            let r3 = i2.focusedIndex - n3;
            if (r3 < 0 || r3 >= ew2) return false;
            return e3.preventDefault(), s3?.blur(), eN((0, x.default)(r3 + ("ArrowRight" === t3 ? 1 : -1), 0, ew2 - 1) + n3), D2(false), V2(true), true;
          }
          default:
            return D2(true), eN(-1), false;
        }
      });
    }, [eL, ey2, a2, O2, eU, r2, ex2, M2, ew2, eI2, eN]), (0, k.f)(() => {
      et2?.search && (0, U.f)(y.o.SEARCH_RESULT_LOADED, { query: r2, result_count: ep2.length });
    }, [et2?.search, r2, ep2.length], [et2?.search]);
    let eF = (0, o.useCallback)((e3) => {
      let { value: t3 } = e3.target;
      s2((0, eb.Q)(t3)), P2(null), D2(true), t3.trim() || A2(Y.All), t3 || ey2.cancel();
    }, [s2, ey2]), eW = (0, o.useCallback)((e3) => {
      V2(false), P2(e3);
    }, []), eB = (0, E.m)(eW, 50);
    if ((0, o.useEffect)(() => {
      H2.current && K2 && "createGamma" !== q2 && H2?.current?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    }, [q2, eL, K2]), !e2) return null;
    let eK = eP.indexOf("searchResult"), eV = eL - eK;
    return (0, i.jsxs)(l.f, { spacing: 2, minH: 0, children: [(0, i.jsx)(ea, { inputRef: G2, onChange: eF, onFocus: () => D2(true), query: r2, isLoading: ei2 || ef2, isFocused: O2 }), (0, i.jsx)(Z, { enabled: e_2, mediaEnabled: d2, view: T2, onViewChange: ej2, onFocus: () => D2(false), gammaCount: en2 || es2 ? null : eM, gammaCountCapped: eR2 >= 20 || eT2 >= 20, mediaCount: ef2 || ec2 || R2 && (en2 || es2) ? null : eD, mediaCountCapped: eO >= 10 || eA >= 20, children: (0, i.jsxs)(l.f, { h: ["lg", "xl"], minH: 0, spacing: 0, children: [(0, i.jsx)(f.f, { ref: F2, flex: 1, minH: 0, overflow: "auto", onScroll: ez, children: (eS2.length > 0 || ev2 || T2 !== Y.All) && (0, i.jsx)(eE, { focusedItemEl: H2, results: eS2, focusedIndex: eV, onMouseMove: (e3) => eB(eq[e3 + eK]), view: T2, showMediaPreview: ev2, mediaColumns: M2, mediaCount: eD, showSections: e_2, showRecentGammas: 0 === eM, isSearchLoading: en2, hasSearchError: !!es2, isMediaLoading: ef2 || R2 && en2, hasMediaError: !!ec2 || R2 && !!es2 }) }), ex2 && (0, i.jsxs)(l.f, { flexShrink: 0, spacing: 0, children: [(0, i.jsx)(p.f, {}), (0, i.jsx)(f.f, { py: 2, children: (0, i.jsx)(z, { query: r2, isActive: "createGamma" === eP[eL], focusedItemEl: H2, onMouseMove: () => eB("createGamma") }) })] })] }) }), !(0, w.r)() && (0, i.jsx)(em, { onClose: () => {
      N2(true);
    }, showTip: !L2 }), (0, w.r)() && (0, i.jsx)(h.f, {})] });
  }, eR = (0, g.default)("mod+K"), eT = (0, d.f)(({ isEnabledFn: e2 }) => {
    let t2 = (0, c.g)(eb.O);
    (({ isEnabledFn: e3 = () => true, isOpen: t3 = false }) => {
      let { user: i2 } = (0, S.G)(), { openGlobalSearch: s2, closeGlobalSearch: r2 } = (0, u.f)();
      (0, o.useEffect)(() => {
        if (!(0, w.r)() && i2) return j.f.on("keydown", "GLOBAL_SEARCH", (i3) => !!eR(i3) && !!e3() && (i3.preventDefault(), t3 ? r2() : s2({ source: "keyboard_shortcut" }), true));
      }, [r2, e3, t3, s2, i2]);
    })({ isEnabledFn: e2, isOpen: t2 });
    let { closeGlobalSearch: d2 } = (0, u.f)(), f2 = (0, m.Z)({ base: "sm", sm: "md", md: "lg", lg: "2xl" }), p2 = (0, o.useCallback)(() => {
      d2();
    }, [d2]);
    return (0, i.jsxs)(s.n, { isOpen: t2, onClose: p2, size: f2, onOverlayClick: p2, returnFocusOnClose: false, children: [(0, i.jsx)(n.f, {}), (0, i.jsx)(a.f, { mt: 16, mb: 8, maxH: "calc(100dvh - var(--chakra-space-24))", children: (0, i.jsx)(r.f, { as: l.f, spacing: 0, minH: 0, p: 0, children: (0, i.jsx)(eI, {}) }) })] });
  });
  e.s(["f", 0, eT], 926970);
}, 388419, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(865799);
  e.s(["f", 0, ({ label: e2, placement: s = "inline", ...r }) => (0, t.jsx)(i.f, { variant: "solid", colorScheme: "orange", borderRadius: "full", boxSize: 4, minW: 4, w: "auto", px: 1, py: 0, fontSize: "xxs", lineHeight: 4, textAlign: "center", whiteSpace: "nowrap", pointerEvents: "none", "data-testid": "share-button-pending-requests", ..."corner" === s && { position: "absolute", top: -1, insetEnd: -1 }, ...r, children: e2 })]);
}, 641664, (e) => {
  e.q("/_next/static/immutable/media/no-navbar.08j8guqxshrei.png");
}, 731694, (e) => {
  e.q("/_next/static/immutable/media/top-navbar.0i40qc9ilkb5j.png");
}, 350040, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(422276), s = e.i(262099), r = e.i(29704);
  e.s(["f", 0, ({ ...e2 }) => {
    let { reduxData: a, ...n } = e2, l = (0, s.f)(a, { isFrozen: true });
    return (0, t.jsx)(i.g, { store: l, children: (0, t.jsx)(r.f, { ...n, readOnly: true, isFrozen: true, animationsEnabled: false }) });
  }]);
}, 72030, (e) => {
  "use strict";
  var t = e.i(105725), i = e.i(979928);
  e.s(["f", 0, () => {
    let e2 = (0, t.$)();
    return { getStyleTemplateKeys: (t2) => e2 && "deck" === t2.formatType ? i.T : t2.styleTemplates, getStyleTemplateLabel: (t2) => {
      let s = i.$[t2];
      return e2 && s.gamma5Label ? s.gamma5Label() : s.label();
    } };
  }]);
}, 969828, (e) => {
  e.q("/_next/static/immutable/media/11-50.2te_fmfm-en9t.webp");
}, 230333, (e) => {
  e.q("/_next/static/immutable/media/2-10.0ozcdj64rw8nd.webp");
}, 10087, (e) => {
  e.q("/_next/static/immutable/media/5001plus.0j_h8zdla7c2x.webp");
}, 531873, (e) => {
  e.q("/_next/static/immutable/media/501-5000.28dp5l29zla-3.webp");
}, 483002, (e) => {
  e.q("/_next/static/immutable/media/51-500.13t23e39issec.webp");
}, 624042, (e) => {
  e.q("/_next/static/immutable/media/bootcamp.0pucib_o3-hny.webp");
}, 647068, (e) => {
  e.q("/_next/static/immutable/media/course-masterclass.2nksitflr0yos.webp");
}, 617401, (e) => {
  e.q("/_next/static/immutable/media/educator.1_j2vdrufs390.webp");
}, 946616, (e) => {
  e.q("/_next/static/immutable/media/elementary-secondary.25ry1xnr28fxn.webp");
}, 844390, (e) => {
  e.q("/_next/static/immutable/media/for-education.05i6yu5uah3z4.webp");
}, 47365, (e) => {
  e.q("/_next/static/immutable/media/for-personal-use.34_iujz7i7vpf.webp");
}, 985801, (e) => {
  e.q("/_next/static/immutable/media/for-work.2818kj-i9j-4_.webp");
}, 458712, (e) => {
  e.q("/_next/static/immutable/media/graduate.1k89hrg36-r2m.webp");
}, 370418, (e) => {
  e.q("/_next/static/immutable/media/high-school.1i1tw-c_69hmp.webp");
}, 416538, (e) => {
  e.q("/_next/static/immutable/media/just-me.3o4ud-_pmdujl.webp");
}, 824897, (e) => {
  e.q("/_next/static/immutable/media/opt-in.00ncut86qg7wi.webp");
}, 17313, (e) => {
  e.q("/_next/static/immutable/media/student.3th32ird-a052.webp");
}, 104020, (e) => {
  e.q("/_next/static/immutable/media/university-postsecondary.3jncv5ma_odv4.webp");
}, 410101, (e) => {
  e.q("/_next/static/immutable/media/university.3f7qzkip4-ydn.webp");
}, 664e3, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(89699);
  e.s(["f", 0, function(e2, s) {
    let [r, a] = (0, t.useState)(() => {
      try {
        let t2 = i.k.getItem(e2);
        if (null === t2) return s;
        return JSON.parse(t2);
      } catch (e3) {
        return console.error("[useSessionStorage.getItem] Error getting sessionStorage item", e3), s;
      }
    });
    return [r, (0, t.useCallback)((t2) => {
      try {
        i.k.setItem(e2, JSON.stringify(t2)), a(t2);
      } catch (e3) {
        console.error("[useSessionStorage.setItem] Error setting sessionStorage item", e3);
      }
    }, [e2])];
  }]);
}, 141501, (e) => {
  "use strict";
  var t = e.i(429623);
  e.s(["f", () => t.s]);
}]);
