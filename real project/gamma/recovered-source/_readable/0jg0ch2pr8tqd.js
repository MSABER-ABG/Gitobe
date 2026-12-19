;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "efe36777-20ae-121f-89c3-b29672b04542");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 169802, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(470645), i = e.i(96095), n = e.i(641295), o = e.i(358003);
  let r = (e2) => {
    let { noOfLines: r2 = 3, spacing: s = "0.5rem", skeletonHeight: l = "0.5rem", className: d, startColor: c, endColor: m, isLoaded: u, fadeDuration: f, speed: p, variant: h, size: b, colorScheme: g, children: v, ...x } = e2, y = (0, n.f)("number" == typeof r2 ? [r2] : r2) || 3, _ = Array(y).fill(1).map((e3, t2) => t2 + 1), S = (0, a.f)("chakra-skeleton__group", d);
    return (0, t.jsx)(o.f.div, { className: S, ...x, children: _.map((e3, a2) => {
      if (u && a2 > 0) return null;
      let n2 = u ? null : { mb: e3 === _.length ? "0" : s, width: y > 1 && e3 === _.length ? "80%" : "100%", height: l };
      return (0, t.jsx)(i.f, { startColor: c, endColor: m, isLoaded: u, fadeDuration: f, speed: p, variant: h, size: b, colorScheme: g, ...n2, children: 0 === a2 ? v : void 0 }, _.length.toString() + e3);
    }) });
  };
  r.displayName = "SkeletonText", e.s(["f", 0, r]);
}, 683275, (e) => {
  "use strict";
  var t = e.i(114178);
  e.s(["f", () => t._]);
}, 403642, (e) => {
  "use strict";
  var t = e.i(114178);
  e.s(["f", () => t.x]);
}, 299166, (e) => {
  "use strict";
  var t = e.i(391398);
  e.s(["f", 0, () => (0, t.jsxs)("svg", { width: "100%", height: "100%", fill: "none", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 40 40", children: [(0, t.jsx)("g", { clipPath: "url(#a)", fill: "currentColor", children: (0, t.jsx)("path", { d: "M12.277 4.575a14.16 14.16 0 0 0-4.297 5.769c-.93 2.281-1.195 4.683-.809 7.145a13.256 13.256 0 0 0 2.97 6.542 14.11 14.11 0 0 0 5.866 4.165c2.317.88 4.791 1.122 7.338.712l10.308-1.63-2.631-16.62-11.962 1.895.918 5.77 5.636-.894.749 4.695-3.79.604a7.214 7.214 0 0 1-3.887-.423 7.673 7.673 0 0 1-3.126-2.293 7.383 7.383 0 0 1-1.581-3.585 7.492 7.492 0 0 1 .398-3.898 7.744 7.744 0 0 1 2.27-3.15c1.025-.858 2.22-1.389 3.56-1.606l10.115-1.605L29.344 0 19.036 1.63c-2.547.398-4.828 1.4-6.759 2.945ZM29.85 36.608c-.639-.519-1.448-.796-2.232-1.026-1.907-.53-3.887-.736-5.866-.748-1.98 0-3.96.217-5.866.748-.785.23-1.593.507-2.233 1.026-1.183 1.05.277 1.968 1.231 2.306 2.185.808 4.55 1.074 6.868 1.086 2.317 0 4.683-.278 6.868-1.086.953-.338 2.414-1.256 1.23-2.306Z" }) }), (0, t.jsx)("defs", { children: (0, t.jsx)("clipPath", { id: "a", children: (0, t.jsx)("path", { fill: "#fff", d: "M0 0h40v40H0z" }) }) })] })]);
}, 981842, (e) => {
  "use strict";
  e.s(["f", 0, "gamma.cameFromOnboardingAgentStep"]);
}, 337798, 867373, (e) => {
  "use strict";
  var t = e.i(191788), a = e.i(701997);
  e.i(144786);
  var i = e.i(275316);
  e.i(734710);
  var n = e.i(430378), o = e.i(78387);
  let r = () => i.h.all().agentPlanMode;
  e.s(["n", 0, (e2) => {
    let t2 = parseInt((0, a.f)(`${e2}:exposure-order-v1`), 16) >>> 31 == 0 ? "ab_first" : "aa_first";
    for (let e3 of "ab_first" === t2 ? ["agentPlanMode", "dummyExposureCheck"] : ["dummyExposureCheck", "agentPlanMode"]) i.h.get(e3);
    n.f?.track(o.o.EXPERIMENT_EXPOSURE_ORDER, { exposure_order: t2 });
  }, "T", 0, () => {
    let [e2, a2] = (0, t.useState)(r);
    return (0, t.useEffect)(() => (a2(r()), i.h.hasInitialized || i.h.initializePromise.then(() => a2(r())), i.h.subscribe("agentPlanMode", (e3) => a2(e3))), []), e2;
  }], 337798);
  var s = e.i(212757), l = e.i(107749);
  let d = (e2) => ({ prompt: e2.prompt, ...e2.selectedSkills?.length ? { selectedSkills: e2.selectedSkills } : {}, attachments: e2.attachments, task: e2.task, imageMode: e2.imageMode }), c = (e2) => "" !== (0, s.H)(d(e2)) || !!e2.selectedSkills?.length;
  e.s(["M", 0, (e2) => !(0, l.O)(e2.selectedSkills ?? []) && c(e2), "W", 0, c, "K", 0, (e2) => null !== e2.submission, "i", 0, d, "S", 0, (e2, t2) => e2.route ?? t2], 867373);
}, 195697, (e) => {
  "use strict";
  e.i(709366);
  var t = e.i(683275);
  e.s(["f", 0, (e2) => {
    let a = e2.indexOf("[");
    for (let i2 of (0, t.f)(e2)) {
      if (-1 === a || a < i2.start) break;
      a < i2.end && (a = e2.indexOf("[", i2.end));
    }
    if (-1 === a) return null;
    let i = e2.indexOf("]", a + 1);
    return -1 === i || i === a + 1 ? null : { from: a, to: i + 1 };
  }]);
}, 560787, 27268, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(428683), i = e.i(996651), n = e.i(579650), o = e.i(843946), r = e.i(191788);
  e.i(905506);
  var s = e.i(84723), l = e.i(267158);
  let d = r.default.lazy(() => e.A(866756).then((e2) => ({ default: e2.default })));
  e.s(["f", 0, d], 27268), e.s(["f", 0, ({ label: c, initialValue: m = "", updateValue: u, helperText: f, language: p, ...h }) => {
    let [b, g] = (0, r.useState)(m), [v, x] = (0, r.useState)(null), y = (0, r.useRef)(u);
    y.current = u;
    let _ = (0, r.useRef)(m), S = (0, r.useCallback)((e2) => {
      _.current = e2, y.current(e2);
    }, []), M = (0, s.C)(S, 100), [j, C] = (0, r.useState)();
    (0, r.useEffect)(() => {
      "css" === p ? e.A(720036).then((e2) => {
        C(e2.css());
      }) : "html" === p && e.A(162883).then((e2) => {
        C(e2.html());
      });
    }, [p]);
    let w = (0, r.useRef)(m);
    (0, l.f)(() => {
      b !== w.current && (w.current = b, x(null), M(b));
    }, [b, M], [b]), (0, r.useEffect)(() => () => {
      w.current !== _.current && S(w.current);
    }, [S]);
    let P = [j].filter(Boolean);
    return (0, t.jsxs)(i.K, { isInvalid: !!v, children: [(0, t.jsx)(o.f, { children: c }), v && (0, t.jsx)(n.f, { children: v }), f && (0, t.jsx)(i.v, { children: f }), (0, t.jsx)(a.f, { border: "1px solid", borderColor: "gray.200", fontSize: "md", position: "relative", children: (0, t.jsx)(r.Suspense, { fallback: (0, t.jsx)("span", {}), children: (0, t.jsx)(d, { value: b, extensions: P, onChange: g, ...h }) }) })] });
  }], 560787);
}, 741902, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(408122), i = e.i(191788), n = e.i(849187), o = e.i(103104), r = e.i(716597), s = e.i(25747), l = e.i(256266), d = e.i(969641), c = e.i(335799), m = e.i(996651), u = e.i(843946), f = e.i(7820), p = e.i(775493), h = e.i(704077), b = e.i(112010), g = e.i(588183), v = e.i(75495), x = e.i(575329), y = e.i(751827), _ = e.i(918228), S = e.i(887527), M = e.i(892194), j = e.i(358280), C = e.i(148908), w = e.i(109238), P = e.i(526436);
  let E = ({ fileTitle: e2, sourceHasSite: a2, destinations: n2, currentWorkspaceId: r2, onConfirm: s2, onClose: l2 }) => {
    let E2 = n2.find((e3) => e3.id === r2), A2 = (0, C.default)(n2.filter((e3) => e3.id !== r2), (e3) => e3.name.toLowerCase()), k = null == E2, [T, I] = (0, i.useState)(k), [R, O] = (0, i.useState)(1 === A2.length ? A2[0].id : ""), L = T ? A2.find((e3) => e3.id === R) : E2, D = (0, M.W)("gray.600", "gray.400");
    return (0, t.jsxs)(p.n, { isOpen: true, onClose: l2, size: "md", children: [(0, t.jsx)(y.f, {}), (0, t.jsxs)(g.f, { children: [(0, t.jsx)(x.f, { children: (0, t.jsx)(j.O, { id: "hOtqzB", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } }) }), (0, t.jsx)(b.f, {}), (0, t.jsx)(h.f, { children: (0, t.jsxs)(_.f, { spacing: 5, children: [(0, t.jsx)(S.f, { fontSize: "sm", color: D, children: e2 ? (0, t.jsx)(j.O, { id: "uDlgLI", values: { fileTitle: e2 } }) : (0, t.jsx)(j.O, { id: "DYePQk", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } }) }), (0, t.jsxs)(m.K, { display: "flex", alignItems: "center", justifyContent: "space-between", isDisabled: k, children: [(0, t.jsx)(u.f, { htmlFor: "duplicate-to-another-workspace", mb: 0, children: (0, t.jsx)(j.O, { id: "20TMD5" }) }), (0, t.jsx)(f.f, { id: "duplicate-to-another-workspace", isChecked: T, onChange: (e3) => I(e3.target.checked), "data-testid": "duplicate-destination-switch" })] }), T && (0, t.jsx)(P.f, { destinations: A2, value: R, onChange: O }), T && L && (0, t.jsx)(w.f, { workspaceId: L.id, workspaceName: L.name, sourceHasSite: a2 }, L.id)] }) }), (0, t.jsx)(v.f, { children: (0, t.jsxs)(c.f, { children: [(0, t.jsx)(d.f, { variant: "ghost", onClick: l2, children: (0, t.jsx)(j.O, { id: "dEgA5A" }) }), (0, t.jsx)(d.f, { variant: "solid", isDisabled: !L, onClick: () => L && s2(L), children: (0, t.jsx)(S.f, { as: "span", noOfLines: 1, maxW: "16rem", children: T ? (0, t.jsx)(j.O, { id: "_66mSQ" }) : (0, t.jsx)(j.O, { id: "euc6Ns" }) }) })] }) })] })] });
  };
  var A = e.i(33739);
  e.s(["f", 0, () => {
    let e2 = (0, n.S)("duplicateDestinationPicker") && !(0, l.r)(), d2 = (0, r.j)(), { user: c2, currentWorkspace: m2 } = (0, s.G)(), [u2, f2] = (0, i.useState)(null), p2 = (0, i.useCallback)(() => (0, A.f)({ memberships: c2?.workspaceMemberships ?? [], currentWorkspaceId: m2?.id }), [c2?.workspaceMemberships, m2?.id]), h2 = (0, i.useCallback)((t2) => {
      if (e2 && !(p2().destinations.length > 0)) return a.X._({ id: "Jtx504", values: { GAMMA_ARTIFACT_PROPER_NOUN: o.rS } });
    }, [e2, p2]), b2 = (0, i.useCallback)((e3, t2) => d2({ ...e3, navigateToCopy: false, targetWorkspaceId: t2.id, targetWorkspaceName: t2.name }), [d2]), g2 = (0, i.useCallback)((t2, a2) => {
      if (!e2) return d2(a2);
      let i2 = p2();
      if (0 !== i2.destinations.length) return 1 === i2.destinations.length ? b2(a2, i2.destinations[0]) : (f2({ file: t2, args: a2, destinations: i2 }), "picker");
    }, [e2, d2, p2, b2]), v2 = u2 ? (0, t.jsx)(E, { fileTitle: u2.args.fileTitle, sourceHasSite: null != u2.file.site, currentWorkspaceId: m2?.id, destinations: u2.destinations.destinations, onClose: () => f2(null), onConfirm: (e3) => {
      f2(null), b2(u2.args, e3);
    } }) : null;
    return { duplicate: g2, getDisabledMessage: h2, opensPicker: e2 && p2().destinations.length > 1, modal: v2 };
  }], 741902);
}, 812529, 59314, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(144786);
  var a = e.i(275316), i = e.i(724376), n = e.i(729032), o = e.i(418755);
  e.i(734710);
  var r = e.i(78387), s = e.i(468738);
  let l = (e2, { lifecycle: a2, historyKey: n2 = e2 } = {}) => {
    let o2 = (0, s.T)(), l2 = a2?.onShown, d = a2?.onDismiss, c = a2?.onAction, m = (0, t.useCallback)((t2) => {
      o2?.track(r.o.GUIDE_VIEWED, { guide_key: e2, ...t2 }), (0, i.m)(n2, { seenAt: /* @__PURE__ */ new Date() }), l2?.(t2);
    }, [o2, e2, n2, l2]);
    return { onShown: m, onDismiss: (0, t.useCallback)((t2) => {
      o2?.track(r.o.GUIDE_DISMISSED, { guide_key: e2, ...t2 }), (0, i.m)(n2, { archivedAt: /* @__PURE__ */ new Date() }), d?.(t2);
    }, [o2, e2, n2, d]), onAction: (0, t.useCallback)((t2) => {
      o2?.track(r.o.GUIDE_ACTION_CLICKED, { guide_key: e2, ...t2 }), (0, i.m)(n2, { interactedAt: /* @__PURE__ */ new Date() }), c?.(t2);
    }, [o2, e2, n2, c]) };
  };
  e.s(["f", 0, l], 59314), e.s(["f", 0, ({ guideKey: e2, location: r2, isLoading: s2, isEligible: d, trackShownWhen: c = true, experimentFlag: m, delayMs: u, cooldownMs: f, historyKey: p, metadata: h, lifecycle: b }) => {
    let { onShown: g, onDismiss: v, onAction: x } = l(e2, { lifecycle: b, historyKey: p }), [y, _] = (0, t.useState)(void 0 === u), S = (0, t.useRef)(u);
    (0, t.useEffect)(() => {
      let e3 = S.current;
      if (void 0 === e3) return;
      let t2 = setTimeout(() => _(true), e3);
      return () => clearTimeout(t2);
    }, []);
    let M = s2 || !y, { hasInitialized: j } = (0, a.Y)(), C = !M && d && (void 0 === m || j);
    (0, t.useEffect)(() => {
      (0, i.r)(r2, e2, { isLoading: M, isEligible: C, experimentFlag: m, cooldownMs: f, historyKey: p });
    }, [r2, e2, M, C, m, f, p]), (0, t.useEffect)(() => () => (0, i.d)(r2, e2), [r2, e2]);
    let w = (0, o.g)((0, n.q)(r2, e2)), P = (0, o.g)(n.d), E = w && (P === e2 || C), A = (0, t.useRef)(false);
    return (0, t.useEffect)(() => {
      E && c && !A.current && (A.current = true, g({ location: r2, ...h }));
    }, [E, c, g, r2, h]), { isVisible: E, onDismiss: (0, t.useCallback)(() => {
      v({ location: r2, ...h });
    }, [v, r2, h]), onAction: (0, t.useCallback)((e3) => {
      x({ location: r2, ...e3 });
    }, [x, r2]) };
  }], 812529);
}, 196885, (e) => {
  "use strict";
  var t = e.i(367792);
  let a = "https://apps.apple.com/us/app/gamma-app/id6768404578", i = "https://play.google.com/store/apps/details?id=app.gamma.mobile";
  e.s(["O", 0, a, "g", 0, i, "I", 0, { ios: a, android: i }, "s", 0, (e2) => {
    let a2 = new URL("/mobile-app", t.S.FRONTEND_URL);
    return Object.entries(e2 ?? {}).forEach(([e3, t2]) => a2.searchParams.set(e3, t2)), a2.toString();
  }]);
}, 370768, (e) => {
  "use strict";
  var t = e.i(196885), a = e.i(256266), i = e.i(820555);
  e.s(["o", 0, () => (0, i.Q)() || (0, a.C)() ? null : (0, a.S)(), "U", 0, (e2, a2) => {
    let i2 = new URL("ios" === e2 ? t.O : t.g), n = { utm_source: "gamma_web", utm_medium: "mobile_web_to_app", utm_campaign: a2 };
    return Object.entries(n).forEach(([e3, t2]) => i2.searchParams.set(e3, t2)), "android" === e2 && i2.searchParams.set("referrer", new URLSearchParams(n).toString()), i2.toString();
  }]);
}, 342929, (e) => {
  "use strict";
  var t = e.i(191788), a = e.i(275316), i = e.i(584710), n = e.i(736386), o = e.i(430378), r = e.i(78387), s = e.i(25747), l = e.i(911562), d = e.i(45652), c = e.i(370768), m = e.i(367792), u = e.i(89699);
  let f = ["sheet-home", "sheet-gamma", "header", "onboarding", "onboarding-dark", "login-sheet"], p = "gammaMobileWebToAppPreview", h = (e2) => f.some((t2) => t2 === e2), b = { onboardingStep: "20261201_mobile_web_to_app_onboarding_step", homeSheet: i.M.mobile_web_to_app_home_sheet, homeHeader: "20261201_mobile_web_to_app_home_header", gammaSheet: i.M.mobile_web_to_app_gamma_sheet, loginSheet: "20261201_mobile_web_to_app_login_sheet" }, g = { viewed: r.o.GUIDE_VIEWED, clicked: r.o.GUIDE_ACTION_CLICKED, dismissed: r.o.GUIDE_DISMISSED }, v = { status: "pending" }, x = { status: "unavailable" };
  e.s(["d", 0, () => {
    let e2, { user: a2, isUserLoading: i2 } = (0, s.G)(), { product: f2, isProductLoading: v2 } = (0, n.l)(), x2 = (0, d.Q)(), y = (0, t.useMemo)(() => x2 ? (() => {
      if ("production" === m.S.APPLICATION_ENVIRONMENT) return null;
      let e3 = new URLSearchParams(window.location.search).get("m2a");
      if ("off" === e3) return u.k.removeItem(p), null;
      if (h(e3)) return u.k.setItem(p, e3), e3;
      let t2 = u.k.getItem(p);
      return h(t2) ? t2 : null;
    })() : null, [x2]), _ = (0, t.useMemo)(() => x2 ? (0, c.o)() : null, [x2]), S = _ ?? "ios", M = null !== _, j = !i2 && !!a2 && !v2 && null === f2, C = !!(a2 && (0, l.f)(a2) && (e2 = a2.createdTime, Date.now() - new Date(e2).getTime() >= 864e5)), w = (0, t.useCallback)((e3, t2, a3) => {
      o.f.track(g[e3], { guide_key: b[t2], surface: t2, os: S, ...a3 });
    }, [S]), P = (0, t.useCallback)((e3, t2, a3) => {
      o.f.track(r.o.MOBILE_WEB_TO_APP_WOULD_SHOW, { surface: e3, flag: t2, arm: a3, os: S });
    }, [S]);
    return { os: S, preview: y, canPrompt: M && j, isReturningUser: M && j && C, track: w, trackWouldShow: P };
  }, "I", 0, (e2, i2, n2, o2, { giveUpAfterMs: r2 } = {}) => {
    let { currentWorkspace: l2 } = (0, s.G)(), d2 = (0, a.Z)(l2?.id), c2 = (0, t.useSyncExternalStore)((e3) => a.h.onChange(e3), () => a.h.isUnavailable, () => false), [m2, u2] = (0, t.useState)(v), f2 = "pending" === m2.status;
    return (0, t.useEffect)(() => {
      if (!f2 || !n2) return;
      if (c2) return void u2(x);
      if (!d2 || !l2?.id) return;
      let t2 = a.h.get(e2);
      o2(i2, e2, String(t2)), u2({ status: "ready", arm: t2 });
    }, [f2, n2, c2, d2, l2?.id, e2, i2, o2]), (0, t.useEffect)(() => {
      if (void 0 === r2 || !f2 || !n2) return;
      let e3 = setTimeout(() => u2(x), r2);
      return () => clearTimeout(e3);
    }, [r2, f2, n2]), m2;
  }], 342929);
}, 926970, (e) => {
  "use strict";
  var t, a = e.i(391398), i = e.i(775493), n = e.i(704077), o = e.i(588183), r = e.i(751827), s = e.i(918228), l = e.i(191788), d = e.i(180078), c = e.i(418755), m = e.i(166740), u = e.i(188407), f = e.i(428683), p = e.i(402818), h = e.i(112010), b = e.i(28561), g = e.i(413829);
  e.i(185340);
  var v = e.i(976154), x = e.i(727961), y = e.i(370848);
  e.i(312434);
  var _ = e.i(151345);
  e.i(734710);
  var S = e.i(78387);
  e.i(615835);
  var M = e.i(25747), j = e.i(256266);
  e.i(905506);
  var C = e.i(84723), w = e.i(267158), P = e.i(792565), E = e.i(907839), A = e.i(555145), k = e.i(427001), T = e.i(264333), I = e.i(887527), R = e.i(892194), O = e.i(575084), L = e.i(541075), D = e.i(358280), F = e.i(103104), z = e.i(576897), U = e.i(364372);
  let H = ({ query: e2, isActive: t2, focusedItemEl: i2, onMouseMove: n2 }) => {
    let o2 = (0, R.W)("gray.50", "elevation.2"), r2 = (0, R.W)("gray.200", "whiteAlpha.200");
    return (0, a.jsx)(T.c, { mx: 4, children: (0, a.jsxs)(A.f, { ref: t2 ? i2 : null, px: 3, py: 3, bg: t2 ? o2 : "transparent", borderWidth: "1px", borderColor: t2 ? r2 : "transparent", borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", cursor: "pointer", onMouseMove: n2, onClick: () => {
      (0, U.f)(S.o.SEARCH_CREATE_GAMMA, { query: e2 });
    }, children: [(0, a.jsx)(f.f, { p: 2, children: (0, a.jsx)(k.f, { as: L.f, icon: O.zz, color: "blue.600" }) }), (0, a.jsx)(f.f, { p: 2, flex: "1", minW: 0, children: (0, a.jsx)(T.X, { href: (0, z.L)({ query: e2 }), children: (0, a.jsxs)(I.f, { fontWeight: "medium", isTruncated: true, children: [(0, a.jsx)(D.O, { id: "vdzXJn", values: { GAMMA_ARTIFACT_PROPER_NOUN: F.rS } }), (0, a.jsxs)(I.f, { as: "span", fontWeight: "semibold", color: "trueblue.500", children: ['"', e2, '"'] })] }) }) })] }) });
  };
  var N = e.i(865786), G = e.i(878726), W = e.i(260241), q = e.i(480801), B = e.i(595995), K = e.i(788411), V = e.i(290065);
  let X = (e2) => ({ id: e2.mainPageId, title: e2.title ?? "", archived: e2.archived ?? false, previewUrl: e2.previewUrl ?? "", createdTime: e2.createdTime, updatedTime: e2.updatedTime, editedTime: e2.editedTime, createdBy: e2.createdBy ? { id: e2.createdBy.id, displayName: e2.createdBy.displayName ?? "", profileImageUrl: e2.createdBy.profileImageUrl } : null, editors: e2.editors?.map((e3) => ({ user: { id: e3.user.id, displayName: e3.user.displayName ?? "", profileImageUrl: e3.user.profileImageUrl ?? "" } })), file: { id: e2.id, isTemplate: e2.isTemplate ?? false, canvasCards: e2.canvasCards, contentType: e2.contentType }, text: "", __typename: "PseudoDocResult" }), Y = (e2) => "SavedMedia" === e2.__typename || "Folder" === e2.__typename && (0, V.f)(e2.resourceTypes, v.SN.Media), $ = (e2) => "SavedMedia" !== e2.__typename && ("Folder" !== e2.__typename || (0, V.f)(e2.resourceTypes, v.SN.File));
  var Q = ((t = {}).All = "all", t.Media = "media", t.Gammas = "gammas", t);
  let Z = ({ enabled: e2, mediaEnabled: t2, view: i2, onViewChange: n2, onFocus: o2, gammaCount: r2, gammaCountCapped: l2, mediaCount: d2, mediaCountCapped: c2, children: m2 }) => {
    let { _: u2 } = (0, D.z)();
    if (!e2) return m2;
    let p2 = [{ view: Q.All, label: (0, a.jsx)(D.O, { id: "KACyPp" }), count: null, capped: false }, { view: Q.Gammas, label: (0, K.default)(F.H0), count: r2, capped: l2 }, ...t2 ? [{ view: Q.Media, label: (0, a.jsx)(D.O, { id: "Tm36Ph" }), count: d2, capped: c2 }] : []];
    return (0, a.jsxs)(B.i, { as: s.f, display: "flex", spacing: 0, minH: 0, variant: "soft-rounded", size: "sm", index: p2.findIndex((e3) => e3.view === i2), onChange: (e3) => n2(p2[e3].view), children: [(0, a.jsx)(f.f, { px: 4, pb: 3, overflowX: "auto", flexShrink: 0, children: (0, a.jsx)(G.f, { "aria-label": u2({ id: "li2SBi" }), children: p2.map((e3) => (0, a.jsx)(N.f, { onFocus: (e4) => {
      o2(), e4.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, children: (0, a.jsxs)(A.f, { spacing: 1, align: "baseline", children: [(0, a.jsx)(I.f, { children: e3.label }), null !== e3.count && (0, a.jsxs)(I.f, { fontSize: "xs", children: [e3.count, e3.capped && "+"] })] }) }, e3.view)) }) }), (0, a.jsx)(q.f, { as: s.f, spacing: 0, minH: 0, children: p2.map((e3) => (0, a.jsx)(W.f, { as: s.f, spacing: 0, minH: 0, p: 0, children: i2 === e3.view && m2 }, e3.view)) })] });
  };
  var J = e.i(168578), ee = e.i(865639), et = e.i(965837), ea = e.i(774314), ei = e.i(147349), en = e.i(408122);
  let eo = ({ inputRef: e2, onChange: t2, onFocus: i2, query: n2, isLoading: o2, isFocused: r2 }) => ((0, l.useEffect)(() => {
    e2.current && r2 && (e2.current.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" }), e2.current.focus());
  }, [e2, r2]), (0, a.jsxs)(et.H, { size: "lg", variant: "unstyled", sx: { input: { paddingInlineStart: 12 } }, children: [(0, a.jsx)(ea.K, { p: 4, pointerEvents: "none", color: "gray.300", children: (0, a.jsx)(J.f, {}) }), (0, a.jsx)(ee.f, { placeholder: en.X._({ id: "NiZZRh" }), p: 3, border: "none", outline: "none", shadow: "none", value: n2, onChange: t2, onFocus: i2, _placeholder: { opacity: 1, color: "gray.300" }, ref: e2 }), (0, a.jsx)(ea.w, { p: 4, pointerEvents: "none", color: "gray.500", opacity: +!!o2, transitionProperty: "common", transitionDuration: "normal", marginInlineEnd: 8 * !!(0, j.r)(), children: (0, a.jsx)(ei.f, { size: "sm" }) })] }));
  var er = e.i(746706), es = e.i(970346), el = e.i(344233), ed = e.i(222625), ec = e.i(864860);
  e.i(828525);
  var em = e.i(98398);
  let eu = ({ onClose: e2, showTip: t2 }) => (0, a.jsxs)(es.f, { in: t2, children: [(0, a.jsx)(p.f, {}), (0, a.jsxs)(A.f, { p: 4, px: 6, children: [(0, a.jsxs)(I.f, { fontSize: "sm", color: "gray.600", children: [(0, a.jsxs)("span", { role: "img", "aria-label": "Wave", children: ["\u{1F44B}", " "] }), (0, a.jsx)(D.O, { id: "3SXj0j", values: { 0: (0, em.e)("Mod+K") }, components: { 0: (0, a.jsx)(ed.f, {}) } })] }), (0, a.jsx)(ec.f, {}), (0, a.jsx)(el.f, { "aria-label": en.X._({ id: "yz7wBu" }), icon: (0, a.jsx)(er.f, { boxSize: 2.5 }), isRound: true, size: "xs", variant: "ghost", onClick: e2 })] })] });
  var ef = e.i(969641), ep = e.i(349904), eh = e.i(641099), eb = e.i(524473), eg = e.i(78608), ev = e.i(962835), ex = e.i(688293), ey = e.i(340168);
  let e_ = ({ result: e2, resourceType: t2, isActive: i2, focusedItemEl: n2, onMouseMove: o2, onMouseEnter: r2, onClick: l2 }) => {
    let d2 = (0, R.W)("gray.50", "elevation.2"), c2 = (0, R.W)("gray.200", "whiteAlpha.200"), m2 = (0, R.W)("gray.700", "whiteAlpha.800"), { id: u2, name: p2 } = e2, h2 = t2 === v.SN.Media;
    return (0, a.jsx)(T.c, { children: (0, a.jsxs)(A.f, { ref: i2 ? n2 : null, className: "search-result", wordBreak: "break-word", onMouseMove: o2, onMouseEnter: r2, p: 3, align: "flex-start", alignItems: "center", borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", role: "group", bg: i2 ? d2 : "transparent", cursor: "pointer", color: m2, borderWidth: "1px", borderColor: i2 ? c2 : "transparent", spacing: { base: 0, sm: 4 }, onClick: l2, "data-testid": `search-result-folder-${u2}`, children: [(0, a.jsx)(f.f, { p: 2, children: (0, a.jsx)(L.f, { icon: eb.Aq }) }), (0, a.jsx)(s.f, { spacing: 2, flex: "1", children: (0, a.jsxs)(T.X, { href: h2 ? `${ev.f}?folderId=${u2}` : (0, z.$)({ id: u2, name: p2 }), children: [(0, a.jsx)(I.f, { children: p2 }), (0, a.jsx)(I.f, { fontSize: "sm", color: "gray.400", children: h2 ? (0, a.jsx)(D.O, { id: "VXGYf-" }) : (0, a.jsx)(D.O, { id: "kNqMMd" }) })] }) })] }) });
  };
  var eS = e.i(818315), eM = e.i(160396);
  let ej = ({ result: e2, isActive: t2, focusedItemEl: i2, onMouseMove: n2, onClick: o2 }) => {
    let r2 = (0, R.W)("blue.50", "elevation.2"), l2 = (0, R.W)("blue.200", "blue.600"), d2 = (0, R.W)("gray.700", "whiteAlpha.800"), c2 = e2.attrs, m2 = e2.type === v.nR.Video ? c2.meta?.poster : c2.src, u2 = c2.name || c2.aiParams?.prompt || c2.query || (e2.type === v.nR.Video ? en.X._({ id: "vSJd18" }) : en.X._({ id: "hG89Ed" }));
    return (0, a.jsx)(T.c, { children: (0, a.jsxs)(s.f, { ref: t2 ? i2 : null, className: "search-result", onMouseMove: n2, onClick: o2, p: 2, h: "full", borderRadius: "md", bg: t2 ? r2 : "transparent", color: d2, borderWidth: "1px", borderColor: t2 ? l2 : "transparent", spacing: 2, cursor: "pointer", "data-testid": `search-result-media-${e2.id}`, children: [(0, a.jsx)(eS.f, { src: m2 ? (0, eM.b)(m2, { width: 200 }) : void 0, alt: "", w: "full", h: 28, bg: "gray.100", flexShrink: 0, objectFit: "cover", borderRadius: "md", fallback: (0, a.jsx)(ep.V, { w: "full", h: 28, bg: "gray.100", color: "gray.600", children: (0, a.jsx)(L.f, { icon: e2.type === v.nR.Video ? eb.OK : eb.t$ }) }) }), (0, a.jsx)(s.f, { spacing: 1, flex: "1", minW: 0, children: (0, a.jsx)(T.X, { href: `${ev.f}/${e2.id}`, children: (0, a.jsx)(I.f, { fontSize: "sm", noOfLines: 2, children: u2 }) }) })] }) });
  }, eC = ({ results: e2, focusedIndex: t2, focusedItemEl: i2, onMouseMove: n2, view: o2, showMediaPreview: r2, mediaColumns: d2, mediaCount: m2, showSections: u2, showRecentGammas: f2, isSearchLoading: h2, hasSearchError: b2, isMediaLoading: g2, hasMediaError: x2 }) => {
    let y2 = (0, c.g)(ex.q), _2 = (0, C.C)((0, l.useCallback)((t3, a2) => {
      (0, U.f)(S.o.SEARCH_RESULT_HOVERED, { result_type: t3.__typename, result_id: t3.id, result_index: a2, result_count: e2.length });
    }, [e2.length]), 600), M2 = (0, l.useCallback)((t3, a2) => {
      (0, U.f)(S.o.SEARCH_RESULT_SELECTED, { result_type: t3.__typename, result_id: t3.id, result_index: a2, result_count: e2.length });
    }, [e2.length]), j2 = (e3) => Y(e3) && (o2 === Q.Media || !$(e3)), w2 = e2.filter(j2).length, P2 = 0 === w2 && (g2 || x2 || 0 === m2), E2 = (r2 || o2 === Q.Media) && (w2 > 0 || 0 === m2 || g2 || x2), k2 = e2.map((e3, o3) => "DocResult" === e3.__typename || "PseudoDocResult" === e3.__typename ? (0, a.jsx)(ey.f, { result: e3, isActive: t2 === o3, focusedItemEl: i2, onMouseMove: () => {
      n2(o3);
    }, onMouseEnter: () => {
      _2(e3, o3);
    }, onClick: () => {
      M2(e3, o3), y2?.();
    } }, e3.id) : "Folder" === e3.__typename ? (0, a.jsx)(e_, { result: e3, resourceType: j2(e3) ? v.SN.Media : v.SN.File, isActive: t2 === o3, focusedItemEl: i2, onMouseMove: () => {
      n2(o3), _2(e3, o3);
    }, onClick: () => {
      M2(e3, o3), y2?.();
    } }, e3.id) : "SavedMedia" === e3.__typename ? (0, a.jsx)(ej, { result: e3, isActive: t2 === o3, focusedItemEl: i2, onMouseMove: () => {
      n2(o3), _2(e3, o3);
    }, onClick: () => M2(e3, o3) }, e3.id) : null), T2 = k2.filter((t3, a2) => !j2(e2[a2])), R2 = k2.filter((t3, a2) => "Folder" === e2[a2].__typename && j2(e2[a2])), O2 = k2.filter((t3, a2) => "SavedMedia" === e2[a2].__typename);
    return (0, a.jsxs)(s.f, { spacing: 4, px: 4, pb: 4, "data-testid": "search-results-wrapper", children: [!u2 && (0, a.jsx)(s.f, { spacing: 1, children: k2 }), u2 && (T2.length > 0 || o2 === Q.Gammas) && (0, a.jsxs)(s.f, { spacing: 1, children: [(0, a.jsx)(eg.f, { as: "h2", px: 2, children: f2 ? (0, a.jsx)(D.O, { id: "IT_Td9", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: F.H0 } }) : (0, K.default)(F.H0) }), T2, 0 === T2.length && (0, a.jsx)(ep.V, { p: 4, children: h2 ? (0, a.jsx)(ei.f, { size: "sm" }) : (0, a.jsx)(I.f, { fontSize: "sm", children: b2 ? (0, a.jsx)(D.O, { id: "_2QSq9" }) : (0, a.jsx)(D.O, { id: "925LgC", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: F.H0 } }) }) })] }), E2 && (0, a.jsxs)(s.f, { spacing: 2, children: [T2.length > 0 && (0, a.jsx)(p.f, {}), (0, a.jsxs)(A.f, { justify: "space-between", px: 2, children: [(0, a.jsx)(eg.f, { as: "h2", children: (0, a.jsx)(D.O, { id: "xYilR2" }) }), o2 === Q.Media && (0, a.jsx)(ef.f, { as: "a", href: ev.f, target: "_blank", rel: "noopener noreferrer", variant: "ghost", size: 2 === d2 ? "md" : "sm", rightIcon: (0, a.jsx)(L.f, { icon: eb.MR }), children: (0, a.jsx)(D.O, { id: "RnPzBw" }) })] }), R2.length > 0 && (0, a.jsx)(s.f, { spacing: 1, children: R2 }), (O2.length > 0 || P2 || r2 && g2 && R2.length < d2) && (0, a.jsxs)(eh.f, { columns: d2, spacing: 2, minH: r2 ? 48 : void 0, children: [O2, P2 && (0, a.jsx)(ep.V, { gridColumn: "1 / -1", px: 2, children: g2 ? (0, a.jsx)(ei.f, { size: "sm" }) : (0, a.jsx)(I.f, { fontSize: "sm", children: x2 ? (0, a.jsx)(D.O, { id: "UHhphI" }) : (0, a.jsx)(D.O, { id: "zwuoRM" }) }) })] })] })] });
  }, ew = [v.B8.Doc, v.B8.Folder], eP = (0, b.default)("mod+K"), eE = () => {
    let { user: e2, currentWorkspace: t2 } = (0, M.G)(), i2 = (0, c.t)(), n2 = (0, c.g)(ex.L), o2 = (0, c.g)(ex.O), r2 = (0, c.g)(ex.q), d2 = !r2, m2 = (0, y.f)(t2?.id, e2?.id, o2 && d2 && !!n2.trim()), b2 = m2 ? v.Nq.Workspace : v.Nq.User, A2 = d2 && m2, [k2, T2] = (0, l.useState)(Q.All), I2 = (0, u.Z)({ base: 2, sm: 3 }) ?? 3, [R2, O2] = (0, l.useState)(true), [L2, D2] = (0, l.useState)(null), [F2, z2] = (0, P.j)(E.f.hasDismissedSearchTip, false), N2 = (0, l.useRef)(null), G2 = (0, l.useRef)(null), W2 = (0, l.useRef)(null), q2 = (0, l.useRef)(false), B2 = (0, l.useRef)(false), [K2, V2] = (0, l.useState)(false), { recentItems: J2 } = (({ isOpen: e3 }) => {
      let { currentWorkspace: t3 } = (0, M.G)(), a2 = t3?.id, { data: i3 } = (0, x.AB)({ variables: { first: 50, workspaceId: a2, archived: false, sortBy: { field: v.TR.LastViewed, direction: v.p1.Desc } }, fetchPolicy: "cache-first", skip: !e3 });
      return { recentItems: (i3?.files.edges.map((e4) => e4.node) || []).filter((e4) => e4.mainPageId).slice(0, 50).map(X) };
    })({ isOpen: o2 }), [ee2, { data: et2, loading: ea2, error: ei2, variables: en2 }] = (0, x.YH)(), er2 = !!n2.trim() && (ea2 || en2?.query !== n2 || en2?.workspaceId !== t2?.id), [es2, { data: el2, loading: ed2, error: ec2, variables: em2 }] = (0, x.IF)(), ef2 = d2 && !!n2.trim() && (ed2 || em2?.query !== n2 || em2?.scope !== b2 || em2?.workspaceId !== t2?.id), { results: ep2, gammaResults: eh2, mediaResults: eb2 } = (0, l.useMemo)(() => {
      let e3 = [...!d2 || em2?.query !== n2 || em2?.scope !== b2 || em2?.workspaceId !== t2?.id || ed2 || ec2 ? [] : (el2?.searchSavedMedia ?? []).slice(0, 10), ...(et2?.search ?? []).filter((e4) => void 0 !== e4 && ("DocResult" === e4.__typename || "Folder" === e4.__typename && ($(e4) || A2 && !er2 && !ei2)))], a2 = 0, i3 = e3.filter((e4) => !!$(e4) && ("Folder" !== e4.__typename || a2++ < 20)), o3 = [...!A2 || er2 || ei2 ? [] : e3.filter((e4) => "Folder" === e4.__typename && Y(e4)).slice(0, 20), ...e3.filter((e4) => "SavedMedia" === e4.__typename)];
      return { results: e3, gammaResults: i3, mediaResults: o3 };
    }, [et2?.search, A2, er2, ei2, d2, el2, ed2, ec2, em2, b2, n2, t2?.id]), eg2 = k2 === Q.All && n2.trim().length >= 3, ev2 = !r2 && !!n2.trim(), ey2 = d2 && k2 === Q.All && !!n2.trim(), e_2 = (0, l.useCallback)((e3) => {
      T2(e3), D2(null), O2(false), W2.current && (W2.current.scrollTop = 0);
    }, []);
    (0, l.useEffect)(() => {
      T2(Q.All), D2(null), O2(true);
    }, [t2?.id, o2, d2, e_2]);
    let eS2 = (0, C.C)((0, l.useCallback)(({ workspaceId: e3, query: t3 }) => {
      (0, U.f)(S.o.SEARCH_QUERY_TYPED, { query: t3 }), ee2({ variables: { workspaceId: e3, query: t3, types: ew, includeMediaFolders: A2 } }), d2 && es2({ variables: { workspaceId: e3, query: t3, scope: b2 } });
    }, [ee2, es2, d2, b2, A2]), 600);
    (0, l.useEffect)(() => {
      let e3 = t2?.id;
      if (n2.trim() && e3) return eS2({ workspaceId: e3, query: n2 }), () => eS2.cancel();
    }, [t2?.id, eS2, n2]);
    let eM2 = (0, l.useMemo)(() => {
      let e3 = eh2.length > 0 ? eh2 : J2 || [];
      return k2 === Q.Media ? eb2 : k2 === Q.Gammas ? e3 : n2 && "" !== n2.trim() ? ey2 ? [...e3.slice(0, 3), ...eb2.filter((e4) => !$(e4)).slice(0, I2)] : e3 : J2 || [];
    }, [n2, eh2, eb2, J2, k2, I2, ey2]), ej2 = eM2.filter((e3) => "SavedMedia" === e3.__typename).length, eE2 = eM2.findIndex((e3) => "SavedMedia" === e3.__typename), eA2 = eh2.filter((e3) => "DocResult" === e3.__typename).length, ek2 = eh2.filter((e3) => "Folder" === e3.__typename).length, eT = eb2.filter((e3) => "Folder" === e3.__typename).length, eI = eh2.length, eR = eb2.filter((e3) => "SavedMedia" === e3.__typename).length, eO = eb2.length, eL = (0, l.useMemo)(() => {
      let e3 = eM2.map((e4) => e4.id);
      return eg2 && e3.push("createGamma"), e3;
    }, [eg2, eM2]), eD = eL.map((e3) => "createGamma" === e3 ? "createGamma" : "searchResult"), eF = null === L2 ? -1 : eL.indexOf(L2), ez = (0, l.useCallback)((e3) => {
      D2(eL[e3] ?? null);
    }, [eL]), eU = (0, C.C)((0, l.useCallback)((e3) => {
      if (ep2.length > 0) {
        let t3 = "up" === e3 ? S.o.SEARCH_RESULT_ARROW_UP : S.o.SEARCH_RESULT_ARROW_DOWN;
        (0, U.f)(t3, { query: n2, result_count: ep2.length });
      }
    }, [ep2.length, n2]), 600), eH = (0, l.useCallback)((e3) => {
      q2.current || (q2.current = true, (0, U.f)(S.o.SEARCH_RESULT_SCROLLED, { result_count: eD.length })), e3.target instanceof HTMLDivElement && e3.target.scrollTop + e3.target.clientHeight >= e3.target.scrollHeight - 100 && !B2.current && (B2.current = true, (0, U.f)(S.o.SEARCH_RESULT_SCROLLED_BOTTOM, { result_count: eD.length }));
    }, [eD.length]), eN = (0, l.useCallback)((e3 = { target: "_self" }) => {
      let { target: t3 } = e3 || {}, a2 = N2.current?.querySelector("[href]")?.href;
      a2 ? window.open(a2, t3) : console.error("[SearchModal] No href found");
    }, [N2]), eG = (0, l.useRef)({ focusedIndex: eF, displayResults: eM2, goToItem: eN, searchInputFocused: R2, visibleItemTypes: eD, allowNativeTab: ev2 });
    eG.current = { focusedIndex: eF, displayResults: eM2, goToItem: eN, searchInputFocused: R2, visibleItemTypes: eD, allowNativeTab: ev2 }, (0, l.useEffect)(() => {
      if (o2) return _.f.on("keydown", "GLOBAL_SEARCH", (e3) => {
        let { key: t3 } = e3;
        if (eP(e3)) return true;
        let a2 = eG.current;
        if (a2.allowNativeTab && ["Shift", "Control", "Alt", "Meta"].includes(t3)) return true;
        if (a2.allowNativeTab && "Tab" === t3) return ez(-1), O2(false), true;
        let i3 = e3.target instanceof HTMLElement ? e3.target.closest("button, a") : null;
        if (i3 && ("Enter" === t3 || " " === t3) || i3?.getAttribute("role") === "tab" && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(t3)) return true;
        let o3 = a2.visibleItemTypes.indexOf("searchResult"), r3 = o3 + eE2;
        switch (t3) {
          case "Escape":
            return e3.preventDefault(), e3.stopPropagation(), true;
          case "Tab":
            return e3.preventDefault(), a2.searchInputFocused ? ez((0, g.default)(a2.focusedIndex - 1, 0, a2.visibleItemTypes.length - 1)) : ez(-1), O2(!a2.searchInputFocused), true;
          case "Enter":
            if (e3.preventDefault(), a2.searchInputFocused || a2.focusedIndex < 0) eS2.flush();
            else if (a2.visibleItemTypes.length > 0) {
              if ("searchResult" === a2.visibleItemTypes[a2.focusedIndex]) {
                let t4 = a2.focusedIndex - o3, i4 = a2.displayResults[t4];
                (0, U.f)(S.o.SEARCH_RESULT_SELECTED, { query: n2, result_type: i4?.__typename, result_id: i4?.id, result_index: t4, result_count: a2.displayResults.length, target: e3.metaKey || e3.ctrlKey ? "_blank" : "_self" });
              } else "createGamma" === a2.visibleItemTypes[a2.focusedIndex] && (0, U.f)(S.o.SEARCH_CREATE_GAMMA, { query: n2 });
              a2.goToItem({ target: e3.metaKey || e3.ctrlKey ? "_blank" : "_self" });
            }
            return true;
          case "ArrowUp":
            if (e3.preventDefault(), i3?.blur(), a2.focusedIndex < 0) O2(false), ez(a2.visibleItemTypes.length - 1);
            else if (ej2 > 0 && a2.focusedIndex >= r3 && a2.focusedIndex < r3 + ej2) {
              let e4 = a2.focusedIndex - I2, t4 = e4 < r3 ? r3 - 1 : e4;
              O2(t4 < 0), ez(t4);
            } else 0 == a2.focusedIndex ? (O2(true), ez(-1)) : (O2(false), ez((0, g.default)(a2.focusedIndex - 1, -1, a2.visibleItemTypes.length - 1)));
            return V2(true), eU("up"), true;
          case "ArrowDown":
            if (e3.preventDefault(), i3?.blur(), a2.focusedIndex < 0) O2(false), ez(0);
            else if (ej2 > 0 && a2.focusedIndex >= r3 && a2.focusedIndex < r3 + ej2) {
              let e4 = a2.focusedIndex + I2, t4 = r3 + ej2, i4 = Math.floor((a2.focusedIndex - r3) / I2) === Math.floor((ej2 - 1) / I2) ? t4 : Math.min(e4, t4 - 1), n3 = i4 >= a2.visibleItemTypes.length;
              O2(n3), ez(n3 ? -1 : i4);
            } else a2.focusedIndex >= a2.visibleItemTypes.length - 1 ? (O2(true), ez(-1)) : (O2(false), ez((0, g.default)(a2.focusedIndex + 1, -1, a2.visibleItemTypes.length - 1)));
            return V2(true), eU("down"), true;
          case "ArrowLeft":
          case "ArrowRight": {
            if (a2.searchInputFocused) return false;
            let n3 = a2.focusedIndex - r3;
            if (n3 < 0 || n3 >= ej2) return false;
            return e3.preventDefault(), i3?.blur(), ez((0, g.default)(n3 + ("ArrowRight" === t3 ? 1 : -1), 0, ej2 - 1) + r3), O2(false), V2(true), true;
          }
          default:
            return O2(true), ez(-1), false;
        }
      });
    }, [eF, eS2, o2, R2, eU, n2, eg2, I2, ej2, eE2, ez]), (0, w.f)(() => {
      et2?.search && (0, U.f)(S.o.SEARCH_RESULT_LOADED, { query: n2, result_count: ep2.length });
    }, [et2?.search, n2, ep2.length], [et2?.search]);
    let eW = (0, l.useCallback)((e3) => {
      let { value: t3 } = e3.target;
      i2((0, ex.Q)(t3)), D2(null), O2(true), t3.trim() || T2(Q.All), t3 || eS2.cancel();
    }, [i2, eS2]), eq = (0, l.useCallback)((e3) => {
      V2(false), D2(e3);
    }, []), eB = (0, C.m)(eq, 50);
    if ((0, l.useEffect)(() => {
      N2.current && K2 && "createGamma" !== L2 && N2?.current?.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    }, [L2, eF, K2]), !e2) return null;
    let eK = eD.indexOf("searchResult"), eV = eF - eK;
    return (0, a.jsxs)(s.f, { spacing: 2, minH: 0, children: [(0, a.jsx)(eo, { inputRef: G2, onChange: eW, onFocus: () => O2(true), query: n2, isLoading: ea2 || ef2, isFocused: R2 }), (0, a.jsx)(Z, { enabled: ev2, mediaEnabled: d2, view: k2, onViewChange: e_2, onFocus: () => O2(false), gammaCount: er2 || ei2 ? null : eI, gammaCountCapped: eA2 >= 20 || ek2 >= 20, mediaCount: ef2 || ec2 || A2 && (er2 || ei2) ? null : eO, mediaCountCapped: eR >= 10 || eT >= 20, children: (0, a.jsxs)(s.f, { h: ["lg", "xl"], minH: 0, spacing: 0, children: [(0, a.jsx)(f.f, { ref: W2, flex: 1, minH: 0, overflow: "auto", onScroll: eH, children: (eM2.length > 0 || ey2 || k2 !== Q.All) && (0, a.jsx)(eC, { focusedItemEl: N2, results: eM2, focusedIndex: eV, onMouseMove: (e3) => eB(eL[e3 + eK]), view: k2, showMediaPreview: ey2, mediaColumns: I2, mediaCount: eO, showSections: ev2, showRecentGammas: 0 === eI, isSearchLoading: er2, hasSearchError: !!ei2, isMediaLoading: ef2 || A2 && er2, hasMediaError: !!ec2 || A2 && !!ei2 }) }), eg2 && (0, a.jsxs)(s.f, { flexShrink: 0, spacing: 0, children: [(0, a.jsx)(p.f, {}), (0, a.jsx)(f.f, { py: 2, children: (0, a.jsx)(H, { query: n2, isActive: "createGamma" === eD[eF], focusedItemEl: N2, onMouseMove: () => eB("createGamma") }) })] })] }) }), !(0, j.r)() && (0, a.jsx)(eu, { onClose: () => {
      z2(true);
    }, showTip: !F2 }), (0, j.r)() && (0, a.jsx)(h.f, {})] });
  }, eA = (0, b.default)("mod+K"), ek = (0, d.f)(({ isEnabledFn: e2 }) => {
    let t2 = (0, c.g)(ex.O);
    (({ isEnabledFn: e3 = () => true, isOpen: t3 = false }) => {
      let { user: a2 } = (0, M.G)(), { openGlobalSearch: i2, closeGlobalSearch: n2 } = (0, m.f)();
      (0, l.useEffect)(() => {
        if (!(0, j.r)() && a2) return _.f.on("keydown", "GLOBAL_SEARCH", (a3) => !!eA(a3) && !!e3() && (a3.preventDefault(), t3 ? n2() : i2({ source: "keyboard_shortcut" }), true));
      }, [n2, e3, t3, i2, a2]);
    })({ isEnabledFn: e2, isOpen: t2 });
    let { closeGlobalSearch: d2 } = (0, m.f)(), f2 = (0, u.Z)({ base: "sm", sm: "md", md: "lg", lg: "2xl" }), p2 = (0, l.useCallback)(() => {
      d2();
    }, [d2]);
    return (0, a.jsxs)(i.n, { isOpen: t2, onClose: p2, size: f2, onOverlayClick: p2, returnFocusOnClose: false, children: [(0, a.jsx)(r.f, {}), (0, a.jsx)(o.f, { mt: 16, mb: 8, maxH: "calc(100dvh - var(--chakra-space-24))", children: (0, a.jsx)(n.f, { as: s.f, spacing: 0, minH: 0, p: 0, children: (0, a.jsx)(eE, {}) }) })] });
  });
  e.s(["f", 0, ek], 926970);
}, 388419, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(865799);
  e.s(["f", 0, ({ label: e2, placement: i = "inline", ...n }) => (0, t.jsx)(a.f, { variant: "solid", colorScheme: "orange", borderRadius: "full", boxSize: 4, minW: 4, w: "auto", px: 1, py: 0, fontSize: "xxs", lineHeight: 4, textAlign: "center", whiteSpace: "nowrap", pointerEvents: "none", "data-testid": "share-button-pending-requests", ..."corner" === i && { position: "absolute", top: -1, insetEnd: -1 }, ...n, children: e2 })]);
}, 300975, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(613616), i = e.i(335884);
  let n = new String(".site-animations-bootstrap .editor-navbar-animations-enabled .ProseMirror .navbar-view-content{opacity:1;transform:none}.site-animations-bootstrap .editor-navbar-animations-enabled .ProseMirror .navbar-view-backdrop{box-shadow:var(--md-shadow), var(--card-border-shadow)}.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-atom,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load:not(.animatable-on-load-annotatable),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-annotatable [data-node-view-content],.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-atom,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-accent:not(.animatable-on-load-annotatable),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-annotatable [data-node-view-content],.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-atom,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child:not(.animatable-on-load-annotatable),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-annotatable [data-node-view-content],.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-as-block:not(.block-calloutBox),.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-as-block.block-calloutBox .calloutBox{opacity:1;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:none}.site-animations-bootstrap .editor-animations-enabled .ProseMirror .is-present-mode .animatable-on-load.animatable-on-load-accent,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .is-full-width .animatable-on-load.animatable-on-load-accent{opacity:1;transform:scale(1)}.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.block-image,.site-animations-bootstrap .editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell [data-spotlight-parent]>*{opacity:1;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:none}@media not print{.editor-navbar-animations-enabled .ProseMirror .navbar-view-content{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:opacity,transform;transition-duration:1s;transition-timing-function:var(--animation-easing-function)}.editor-navbar-animations-enabled .ProseMirror .navbar-view-content.animate-has-animated{opacity:1;transform:none}.editor-navbar-animations-enabled .ProseMirror .navbar-view-backdrop{transition-property:box-shadow;transition-duration:1s;transition-timing-function:var(--animation-easing-function)}.editor-navbar-animations-enabled .ProseMirror .navbar-view-backdrop.animate-has-animated{box-shadow:var(--md-shadow), var(--card-border-shadow)}.editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load.animatable-on-load-annotatable [data-node-view-content]{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load.animate-has-animated.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load.animate-has-animated:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load.animate-has-animated.animatable-on-load-annotatable [data-node-view-content]{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-accent:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animatable-on-load-annotatable [data-node-view-content]{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animate-has-animated.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animate-has-animated:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-accent.animate-has-animated.animatable-on-load-annotatable [data-node-view-content]{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-content-child:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animatable-on-load-annotatable [data-node-view-content]{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animate-has-animated.animatable-on-load-atom,.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animate-has-animated:not(.animatable-on-load-annotatable),.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.animate-has-animated.animatable-on-load-annotatable [data-node-view-content]{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-as-block:not(.block-calloutBox),.editor-animations-enabled .ProseMirror .animatable-on-load-as-block.block-calloutBox .calloutBox{opacity:0;transform:translateY(var(--animation-yOffset));transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function)}.editor-animations-enabled .ProseMirror .animatable-on-load-as-block.animate-has-animated:not(.block-calloutBox),.editor-animations-enabled .ProseMirror .animatable-on-load-as-block.animate-has-animated.block-calloutBox .calloutBox{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .is-present-mode .animatable-on-load.animatable-on-load-accent{opacity:0;transform:scale(.9)}.editor-animations-enabled .ProseMirror .is-present-mode .animatable-on-load.animatable-on-load-accent.animate-has-animated{opacity:1;transform:scale(1)}.editor-animations-enabled .ProseMirror .is-full-width .animatable-on-load.animatable-on-load-accent{opacity:0;transform:scale(.9)}.editor-animations-enabled .ProseMirror .is-full-width .animatable-on-load.animatable-on-load-accent.animate-has-animated{opacity:1;transform:scale(1)}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.block-image{opacity:0;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:translateY(var(--animation-yOffset))}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.block-image.animate-has-animated{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .node-gallery .animatable-on-load-content-child.block-image{transition-delay:calc(var(--animation-transition-delay) * var(--animate-index))}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell [data-spotlight-parent]>*{opacity:0;transition-property:var(--animation-transition-property);transition-duration:var(--animation-transition-duration);transition-timing-function:var(--animation-easing-function);transform:translateY(var(--animation-yOffset));transition-delay:calc(var(--animation-transition-delay) * var(--animate-index))}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell.animate-has-animated [data-spotlight-parent]>*{opacity:1;transform:none}.editor-animations-enabled .ProseMirror .animatable-on-load-content-child.node-smartLayoutCell.animate-has-animated [data-spotlight-parent].smart-layout-cell-not-emphasized>*{opacity:.5}}");
  n.__hash = "6f1d5fedab70a503";
  let o = n.toString(), r = () => (0, t.jsx)("style", { id: "editor-animations-styles", dangerouslySetInnerHTML: { __html: o } });
  var s = e.i(583170), l = e.i(256266);
  e.i(905506);
  var d = e.i(45652);
  e.s(["f", 0, ({ children: e2, isPublishedPage: n2, forceHeight: o2 }) => {
    let c = (0, d.Q)(), m = (0, i.T)(), u = (0, l.r)() && (m || c);
    return (0, t.jsxs)(a.f, { alignSelf: "stretch", position: "relative", height: "string" == typeof o2 ? o2 : n2 || u ? "100%" : "var(--100vh)", overflowY: u ? "hidden" : void 0, direction: "column", flex: u ? 1 : void 0, children: [(0, t.jsx)(s.f, {}), (0, t.jsx)(r, {}), e2] });
  }], 300975);
}, 350040, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(422276), i = e.i(262099), n = e.i(29704);
  e.s(["f", 0, ({ ...e2 }) => {
    let { reduxData: o, ...r } = e2, s = (0, i.f)(o, { isFrozen: true });
    return (0, t.jsx)(a.g, { store: s, children: (0, t.jsx)(n.f, { ...r, readOnly: true, isFrozen: true, animationsEnabled: false }) });
  }]);
}, 768050, 757222, (e) => {
  "use strict";
  var t = e.i(755453), a = e.i(470645), i = e.i(175863), n = e.i(615505), o = e.i(418755), r = e.i(551880), s = e.i(615393), l = e.i(353865), d = e.i(256266), c = e.i(6419), m = e.i(13948), u = e.i(581633), f = e.i(755147), p = e.i(625878);
  let h = () => ({ absPositions: [], relPositions: [] });
  class b {
    enabled = true;
    presentModePositions = h();
    editModePositions = h();
    getPositions(e2) {
      return e2 ? this.presentModePositions : this.editModePositions;
    }
    apply(e2, t2) {
      let a2 = e2.getMeta(u.f);
      if (a2) switch (a2.type) {
        case "addAnimationPositions":
          this.addAnimationPositions(a2.pos, t2, a2.isPresentMode);
          break;
        case "resetAnimationPositions":
          this.resetAnimationPositions(a2.isPresentMode);
          break;
        case "enableAnimations":
          this.enabled = a2.enabled;
          break;
        default:
          console.warn("AnimationsState: unknown action type", a2);
      }
      return this;
    }
    addAnimationPositions(e2, t2, a2) {
      let i2 = this.getPositions(a2), n2 = Math.max(...i2.absPositions);
      e2.forEach((e3) => {
        if (e3 <= n2) return;
        i2.absPositions.push(e3);
        let a3 = (0, p.x)(t2, e3);
        a3 && i2.relPositions.push(a3);
      });
    }
    resetAnimationPositions(e2) {
      e2 ? this.presentModePositions = h() : this.editModePositions = h();
    }
    getAnimationPositionsAbs(e2, t2) {
      let a2 = f.d.getState(e2), i2 = this.getPositions(t2);
      return a2 ? i2.relPositions.map((t3) => (0, p.H)(e2, t3)).filter(Boolean) : i2.absPositions;
    }
  }
  var g = e.i(795478), v = e.i(131339), x = e.i(854861), y = e.i(576826), _ = e.i(15272), S = e.i(45954), M = e.i(906857), j = e.i(265304);
  let C = "animate-has-animated", w = "animatable-on-load", P = "animatable-on-load-as-block", E = "animatable-on-load-content-parent", A = "animatable-on-load-content-child", k = (e2) => {
    switch (e2.type.name) {
      case "card":
        return true === (0, v.j)(e2);
      case "cardAccentLayoutItem":
        return (0, x.R)(e2);
      case "calloutBox":
      case "gallery":
      case "smartLayout":
      case "divider":
        return true;
      case "smartDiagram":
        return !(0, d.G)();
      default:
        return (0, M.O)(e2);
    }
  }, T = (e2, t2) => (0, S.n)(e2) || (0, _.l)(t2), I = () => new i.x({ key: u.f, state: { init: () => new b(), apply: (e2, t2, a2, i2) => t2.apply(e2, i2) }, props: { decorations(e2) {
    let t2, i2, d2, u2 = [], f2 = this.getState(e2);
    if (false === f2.enabled) return n.q.create(e2.doc, u2);
    let p2 = (d2 = (i2 = (t2 = f2.getAnimationPositionsAbs(e2, (0, r.C9)((0, o.R)().getState()) === s.f.SLIDE_VIEW).reduce((e3, t3) => Math.max(e3, t3), 0)) <= e2.doc.content.size ? e2.doc.nodeAt(t2) : null) && t2 > 0 ? i2.nodeSize : 0, t2 + d2), h2 = (0, y.T)(e2.doc);
    return e2.doc.descendants((t3, i3, o2, r2) => {
      let s2 = e2.doc.resolve(i3), d3 = k(t3) || T(t3, s2);
      if (i3 < p2 && d3 && u2.push(n.G.node(i3, i3 + t3.nodeSize, { class: C })), (0, S.E)(t3) || (0, _.R)(t3)) u2.push(n.G.node(i3, i3 + t3.nodeSize, { class: E }));
      else if ("buttonGroup" === t3.type.name || (0, g.f)(t3) || (0, j.b)(t3)) u2.push(n.G.node(i3, i3 + t3.nodeSize, { class: P }));
      else if (T(t3, s2)) u2.push(n.G.node(i3, i3 + t3.nodeSize, { class: A, style: `--animate-index: ${r2 + 1}` }));
      else if (k(t3)) {
        let e3 = !!o2 && (0, c.A)(t3, o2, h2, (0, c.u)(s2)) && !m.E.has(t3.type.name), r3 = t3.isAtom;
        u2.push(n.G.node(i3, i3 + t3.nodeSize, { class: (0, a.f)(w, e3 && "animatable-on-load-annotatable", r3 && "animatable-on-load-atom") })), (0, x.R)(t3) && u2.push(n.G.node(i3, i3 + t3.nodeSize, { class: "animatable-on-load-accent" }));
      }
      return !((0, l.U)(t3) && s2.depth > 1 || (0, S.n)(t3) || "buttonGroup" === t3.type.name || (0, g.f)(t3) || (0, j.b)(t3));
    }), n.q.create(e2.doc, u2);
  } } });
  e.s(["L", 0, P, "t", 0, w, "S", 0, A, "W", 0, E, "J", 0, I, "C", 0, C, "X", 0, (e2, a2) => {
    let i2 = e2.view.state.doc.resolve(a2);
    if (!i2) return;
    let n2 = e2.state.doc.nodeAt(a2);
    if (n2 && k(n2) && !T(n2, i2)) {
      let e3 = n2.isLeaf || n2.isAtom ? 0 : -1;
      return { pos: i2.pos + e3, start: i2.pos, depth: i2.depth, node: n2 };
    }
    return (0, t.findParentNodeClosestToPos)(i2, k);
  }], 757222);
  let R = t.Extension.create({ name: "animations", addOptions: () => ({}), addCommands: () => ({ addAnimationPositions: (e2, t2) => ({ state: a2, dispatch: i2 }) => (i2 && a2.tr.setMeta(u.f, { type: "addAnimationPositions", isPresentMode: t2, pos: e2 }), true), enableAnimations: (e2) => ({ state: t2, dispatch: a2 }) => (a2 && t2.tr.setMeta(u.f, { type: "enableAnimations", enabled: e2 }), true), resetAnimationPositions: (e2) => ({ state: t2, dispatch: a2 }) => (a2 && t2.tr.setMeta(u.f, { type: "resetAnimationPositions", isPresentMode: e2 }), true) }), addProseMirrorPlugins: () => [I()] });
  e.s(["f", 0, R], 768050);
}, 72030, (e) => {
  "use strict";
  var t = e.i(105725), a = e.i(979928);
  e.s(["f", 0, () => {
    let e2 = (0, t.$)();
    return { getStyleTemplateKeys: (t2) => e2 && "deck" === t2.formatType ? a.T : t2.styleTemplates, getStyleTemplateLabel: (t2) => {
      let i = a.$[t2];
      return e2 && i.gamma5Label ? i.gamma5Label() : i.label();
    } };
  }]);
}, 624994, (e) => {
  "use strict";
  e.i(755453), e.i(529232), e.i(655650), e.s([]);
}, 480850, 707720, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(620020), i = e.i(358280), n = e.i(755453), o = e.i(157888), r = e.i(473226), s = e.i(131254), l = e.i(191788), d = e.i(783197), c = e.i(418755), m = e.i(49202), u = e.i(929362);
  let f = { portrait: { max: 1, min: 0.4 }, landscape: { max: 1, min: 0.5 } }, p = (e2) => {
    let { max: t2, min: a2 } = f[e2 || "landscape"] || f.landscape;
    return { max: t2, min: a2 };
  };
  var h = e.i(85547), b = e.i(967233), g = e.i(551880), v = e.i(256266), x = e.i(367369);
  let y = (0, o.default)(() => parseFloat(getComputedStyle(document.documentElement).fontSize)), _ = ({ docSettingsFontSize: e2, defaultContentWidth: t2, zoomLevel: a2 = 1, viewportScaleFactor: i2, theme: n2 }) => {
    let o2 = (0, v.r)(), { cardWidthEms: r2, baseFontSize: s2 } = (0, x.t)({ fontSize: e2, contentWidth: t2, theme: n2, isMobileDevice: o2 });
    return i2 * s2 * y() * a2 * r2;
  };
  var S = e.i(75524), M = e.i(353865), j = e.i(576826), C = e.i(372764), w = e.i(615393), P = e.i(977581), E = e.i(988849), A = e.i(236), k = e.i(555999), T = e.i(275885), I = e.i(979021), R = e.i(781376), O = e.i(853361), L = e.i(218945), D = e.i(975952);
  function F(e2, t2) {
    let a2 = e2 && getComputedStyle(e2).getPropertyValue(t2);
    return a2 ? parseInt(a2.match(/\d+/)?.[0], 10) : 0;
  }
  let z = () => p((0, c.g)(g.ou));
  e.s(["f", 0, ({ editor: e2, editorWrapperDiv: t2, aspectRatioValue: a2 }) => {
    let i2 = (0, c.t)(), { max: n2, min: o2 } = z(), r2 = (0, l.useCallback)((e3) => {
      e3 < n2 && e3 > o2 ? i2((0, g.xu)({ zoomLevel: e3 })) : e3 >= n2 ? i2((0, g.xu)({ zoomLevel: n2 })) : e3 <= o2 && i2((0, g.xu)({ zoomLevel: o2 }));
    }, [i2, n2, o2]), s2 = (0, c.g)((0, O.X)("left")), d2 = (0, c.g)((0, O.X)("right")), m2 = (0, L.h)(), u2 = (0, c.g)(g.Gv), f2 = e2 && (0, P.Q)(e2, 0), p2 = ((e3 = 1) => {
      let { fontSize: t3, defaultContentWidth: a3 } = (0, c.g)(g.xR);
      return _({ zoomLevel: e3, docSettingsFontSize: t3, defaultContentWidth: a3, viewportScaleFactor: (0, b.f)(), theme: (0, c.g)(g.UK) });
    })(), h2 = (0, j.T)(e2?.state.doc), v2 = (0, l.useCallback)(() => {
      try {
        let e3, i3, n3, o3, s3, l2;
        if (!t2 || h2) return;
        document.body.classList.add(D.H);
        let d3 = (e3 = f2?.querySelector(".card-wrapper"), i3 = F(e3, "padding-top"), n3 = F(e3, "padding-bottom"), o3 = e3?.clientWidth, s3 = F(e3, "padding-left"), l2 = F(e3, "padding-right"), { editorHeight: t2.clientHeight, cardWrapperTopPaddingNum: i3, cardWrapperBottomPaddingNum: n3, cardWrapperWidth: o3, cardWrapperLeftPaddingNum: s3, cardWrapperRightPaddingNum: l2 });
        if (0 === d3.cardWrapperWidth) return;
        let c2 = ((e4) => {
          let { cardWrapperWidth: t3, cardWrapperLeftPaddingNum: a3, cardWrapperRightPaddingNum: i4 } = e4;
          return t3 - a3 - i4;
        })(d3), m3 = a2 && c2 / a2, u3 = (function(e4) {
          let { editorHeight: t3, cardWrapperTopPaddingNum: a3, cardWrapperBottomPaddingNum: i4 } = e4;
          return t3 - a3 - i4;
        })(d3), b2 = m3 && m3 - u3;
        if (a2 && b2 && b2 > -10) {
          let e4 = u3 * a2, t3 = Math.round(e4 / p2 * 100);
          r2(t3 / 100);
        } else {
          let e4 = Math.round(c2 / p2 * 100);
          r2(e4 / 100);
        }
        requestAnimationFrame(() => {
          document.body.classList.remove(D.H);
        });
      } catch (e3) {
        T.y(e3), console.error(e3);
      }
    }, [h2, t2, a2, f2, p2, r2]);
    (0, l.useEffect)(() => {
      u2 && v2();
    }, [u2, v2]), (0, l.useLayoutEffect)(() => {
      if (!u2) return;
      if (null !== m2) {
        let e4 = requestAnimationFrame(v2);
        return () => cancelAnimationFrame(e4);
      }
      let e3 = (0, I.default)(v2, R.X);
      return e3(), () => e3.cancel();
    }, [u2, v2, s2, d2, m2]), (0, l.useEffect)(() => (u2 && !h2 ? window.addEventListener("resize", v2) : window.removeEventListener("resize", v2), () => {
      window.removeEventListener("resize", v2);
    }), [v2, u2, h2]);
  }, "j", 0, z], 707720);
  let U = "disable-card-size-animations", H = ["scaleContentToFit", "cardDimensions", "customCardSize"], N = (e2) => (0, u.f)(e2).aspectRatio, G = ({ docSettings: e2 }) => e2.scaleContentToFit && e2.cardDimensions && "fluid" !== e2.cardDimensions, W = async ({ id: e2, editor: t2, cardFontScale: a2, isTopLayout: i2, docSettingsFromTransaction: n2, viewportScaleFactor: o2, store: r2 }) => {
    if (!t2) return;
    let s2 = (0, S.w)(t2, e2);
    if (!s2) return;
    let l2 = (0, P.Q)(t2, s2.pos);
    if (!l2 || l2.hasAttribute("data-card-virtualized-placeholder")) return;
    let d2 = B({ cardElt: l2, cardFontScale: a2, isTopLayout: i2, docSettingsFromTransaction: n2, viewportScaleFactor: o2, store: r2 });
    d2 !== a2 && t2.chain().updateAttributesAtPos(s2.pos, { fontScale: d2 }).setMeta("scaleContentToFit", true).setMeta("addToHistory", false).run();
  }, q = (0, s.default)(W, 250, { leading: true }), B = ({ cardElt: e2, cardFontScale: t2, isTopLayout: a2, docSettingsFromTransaction: i2, viewportScaleFactor: n2, store: o2 }) => {
    let s2, l2 = o2.getState(), d2 = (0, g.ja)(l2), c2 = (0, g.UK)(l2), m2 = (0, g.C9)(l2) === w.f.SLIDE_VIEW, u2 = 1, f2 = e2?.querySelector("[data-card-id]"), p2 = e2?.querySelector("[data-card-body]");
    if (!f2 || !p2) return t2 || u2;
    let b2 = K({ docSettingsFromTransaction: i2, zoomLevel: d2, viewportScaleFactor: n2, theme: c2 });
    if (m2) {
      let e3 = N(i2), t3 = f2.clientWidth;
      e3 && t3 && (s2 = t3 / e3);
    }
    if (s2 || (s2 = b2), !s2) return t2 || u2;
    let v2 = (0, A.f)(e2), x2 = V(e2, a2), y2 = 1.01 * s2;
    if (x2 >= s2 / 1.01 && x2 <= y2) return v2(), t2;
    for (document.body.classList.add(U), u2 += 0.05; u2 > h.h && (u2 = (0, r.default)(u2 - 0.05, 2), f2.style.setProperty("--card-font-scale", u2.toString()), !(V(e2, a2) <= y2)); ) ;
    return v2(), document.body.classList.remove(U), requestAnimationFrame(() => {
      f2.style.removeProperty("--card-font-scale");
    }), u2;
  }, K = (0, o.default)(function({ docSettingsFromTransaction: e2, zoomLevel: t2, viewportScaleFactor: a2, theme: i2 }) {
    let n2 = N(e2);
    if (n2) return _({ zoomLevel: t2, docSettingsFontSize: e2?.fontSize, defaultContentWidth: e2?.defaultContentWidth, viewportScaleFactor: a2, theme: i2 }) / n2;
  });
  function V(e2, t2) {
    let a2 = e2.querySelector('[data-layout-item-id="body"]'), i2 = a2?.querySelector("[data-node-view-content]"), n2 = e2.querySelector('[data-layout-item-id="accent"]');
    if (t2 && n2) {
      let e3 = n2.clientHeight, t3 = i2?.clientHeight;
      return t3 ? t3 + e3 : 0;
    }
    return i2?.clientHeight || 0;
  }
  e.s(["t", 0, ({ editor: e2 }) => {
    let o2 = (0, c.Q)(), r2 = (0, d.r)(), s2 = (0, b.f)(), u2 = (0, j.T)(e2?.state.doc), f2 = (({ canvasCards: e3 }) => {
      let n2 = (0, c.g)(g.Gv) ?? false, o3 = (0, c.g)(g.ja), r3 = (0, c.g)(g.xR), s3 = (0, c.g)(g.CM), d2 = (0, a.f)(), { min: m2 } = z(), [u3, f3] = (0, l.useState)(null), [p3, h2] = (0, l.useState)(null);
      return (0, l.useEffect)(() => {
        !e3 && o3 <= m2 && G({ docSettings: { scaleContentToFit: r3.scaleContentToFit, cardDimensions: r3.cardDimensions } }) && (p3 && d2.close(p3), f3(d2({ title: (0, t.jsx)(i.O, { id: "IxUcyZ" }), description: (0, t.jsx)(i.O, { id: "v9rGLj" }), status: "info", position: "top", duration: 3e3, isClosable: true })));
      }, [e3, o3, r3.scaleContentToFit, r3.cardDimensions, m2, d2, p3]), (0, l.useEffect)(() => {
        if (!e3 && u3 && o3 > m2 && G({ docSettings: { scaleContentToFit: r3.scaleContentToFit, cardDimensions: r3.cardDimensions } })) {
          d2.close(u3);
          let e4 = d2({ title: (0, t.jsx)(i.O, { id: "oWpmCA" }), description: "slide" === s3 ? (0, t.jsx)(i.O, { id: "1L8WnT" }) : (0, t.jsx)(i.O, { id: "6R61rL" }), status: "success", position: "top", duration: 3e3, isClosable: true });
          f3(null), h2(e4);
        }
      }, [e3, s3, u3, r3.scaleContentToFit, r3.cardDimensions, m2, d2, o3]), (({ zoomToFit: e4, zoomLevel: t2, minZoomLevel: a2 }) => !e4 || t2 <= a2)({ zoomToFit: n2, zoomLevel: o3, minZoomLevel: m2 });
    })({ canvasCards: u2 }), p2 = (0, l.useCallback)(({ transaction: t2 }) => {
      let a2, i2, r3;
      if (!t2.docChanged || t2.getMeta("scaleContentToFit") || f2 || t2.getMeta("rearrangeCards") || (0, j.T)(t2.doc)) return;
      let l2 = (0, C.S)(t2.doc)?.attrs.settings;
      if (!l2 || !G({ docSettings: l2 })) return;
      let d2 = t2.steps.some((e3) => "attr" in e3 && "settings" === e3.attr), c2 = d2 && (a2 = (0, C.S)(t2.before)?.attrs.settings, H.some((e3) => a2?.[e3] !== l2[e3])), m2 = (i2 = t2.before.firstChild?.attrs.generateInfo?.contentFitRequestId, "string" == typeof (r3 = t2.doc.firstChild?.attrs.generateInfo?.contentFitRequestId) && r3.length > 0 && r3 !== i2 || t2.steps.some((e3) => "attr" in e3 && "generateStatus" === e3.attr && "value" in e3 && "done" === e3.value));
      if ((0, k.N)(t2) && !c2 && !m2) return;
      if (d2 || (0, k.o)(t2) || m2) {
        let a3 = (0, n.findChildrenInRange)(t2.doc, { from: 0, to: t2.doc.lastChild.nodeSize }, M.U);
        requestAnimationFrame(() => {
          e2?.isDestroyed || a3.forEach(({ node: t3 }) => {
            W({ id: t3.attrs.id, editor: e2, cardFontScale: t3.attrs.fontScale, isTopLayout: "top" === t3.attrs.layout, docSettingsFromTransaction: l2, viewportScaleFactor: s2, store: o2 });
          });
        });
        return;
      }
      let u3 = (0, E.f)(t2, M.U);
      u3.length && u3.forEach(({ node: t3 }) => {
        q({ id: t3.attrs.id, editor: e2, cardFontScale: t3.attrs.fontScale, isTopLayout: "top" === t3.attrs.layout, docSettingsFromTransaction: l2, viewportScaleFactor: s2, store: o2 });
      });
    }, [e2, o2, s2, f2]);
    return (0, l.useEffect)(() => {
      if (e2) return e2.on("update", p2), () => {
        e2.off("update", p2);
      };
    }, [e2, p2]), (0, l.useEffect)(() => {
      if (e2 && !r2 && !u2) return m.T.on(m.X.CARD_VIRTUALIZED_MOUNT, ({ cardId: t2, scaleImmediately: a2 }) => {
        let i2 = (0, S.w)(e2, t2);
        if (!i2) return;
        let n2 = o2.getState(), r3 = (0, g.xR)(n2);
        if (!r3 || f2 || !G({ docSettings: r3 })) return;
        let l2 = () => {
          W({ id: t2, editor: e2, cardFontScale: i2.node.attrs.fontScale, isTopLayout: "top" === i2.node.attrs.layout, docSettingsFromTransaction: r3, viewportScaleFactor: s2, store: o2 });
        };
        a2 ? l2() : requestAnimationFrame(l2);
      });
    }, [e2, r2, u2, f2, o2, s2]), null;
  }, "m", 0, ({ editor: e2, store: t2, viewportScaleFactor: a2 }) => {
    if ((0, j.T)(e2.state.doc)) return;
    let i2 = t2.getState(), o2 = (0, g.xR)(i2);
    if (!o2) return;
    let r2 = (0, g.Gv)(i2) ?? false, s2 = (0, g.ja)(i2), { min: l2 } = p((0, g.ou)(i2));
    !(({ zoomToFit: e3, zoomLevel: t3, minZoomLevel: a3 }) => !e3 || t3 <= a3)({ zoomToFit: r2, zoomLevel: s2, minZoomLevel: l2 }) && G({ docSettings: o2 }) && requestAnimationFrame(() => {
      let i3 = (0, n.findChildrenInRange)(e2.state.doc, { from: 0, to: e2.state.doc.content.size }, M.U).filter(({ node: e3 }) => !e3.attrs.fontScale);
      i3.length > 0 && i3.forEach(({ node: i4 }) => {
        W({ id: i4.attrs.id, editor: e2, cardFontScale: i4.attrs.fontScale, isTopLayout: "top" === i4.attrs.layout, docSettingsFromTransaction: o2, viewportScaleFactor: a2, store: t2 });
      });
    });
  }], 480850);
}, 664e3, (e) => {
  "use strict";
  var t = e.i(191788), a = e.i(89699);
  e.s(["f", 0, function(e2, i) {
    let [n, o] = (0, t.useState)(() => {
      try {
        let t2 = a.k.getItem(e2);
        if (null === t2) return i;
        return JSON.parse(t2);
      } catch (e3) {
        return console.error("[useSessionStorage.getItem] Error getting sessionStorage item", e3), i;
      }
    });
    return [n, (0, t.useCallback)((t2) => {
      try {
        a.k.setItem(e2, JSON.stringify(t2)), o(t2);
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
