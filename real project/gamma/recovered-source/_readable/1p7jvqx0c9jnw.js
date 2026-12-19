;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a2207d41-95c0-a638-1bf6-f81f9198cf36");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 963356, (e) => {
  "use strict";
  var i = e.i(391398), r = e.i(428683), l = e.i(892194);
  e.i(828525);
  var n = e.i(234948), s = e.i(191788);
  let a = (0, s.createContext)(null), t = ["off", "light", "dark"], o = ({ mode: e2, onCycle: l2 }) => {
    let { color: n2, label: s2 } = ((e3) => {
      switch (e3) {
        case "dark":
          return { color: "#9333ea", label: "\u{1F319} Dark Mode Override" };
        case "light":
          return { color: "#f97316", label: "\u2600\uFE0F Light Mode Override" };
        case "off":
          return { color: "#6b7280", label: "Default: No Override Applied" };
      }
    })(e2);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(r.f, { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, border: `6px solid ${n2}`, borderRadius: "0" }), (0, i.jsx)(r.f, { as: "button", position: "fixed", top: "6px", insetStart: "50%", transform: "translateX(-50%)", bg: n2, color: "white", fontSize: "xs", fontWeight: "bold", px: 3, py: 1, borderBottomRadius: "md", zIndex: 1e4, textTransform: "uppercase", letterSpacing: "wide", cursor: "pointer", onClick: l2, _hover: { opacity: 0.9 }, title: "Click to cycle modes", children: s2 })] });
  };
  e.s(["s", 0, ({ children: e2 }) => {
    let [r2, c] = (0, s.useState)(false), [d, h] = (0, s.useState)("off"), { colorMode: u, setColorMode: f } = (0, l.w)(), x = (0, s.useRef)(null), g = "off" === d ? null : d, m = (0, s.useCallback)((e3) => {
      c(e3), e3 || h("off");
    }, []), j = (0, s.useCallback)(() => {
      let e3;
      h((e3 = t.indexOf(d), t[(e3 + 1) % t.length]));
    }, [d]);
    return (0, s.useEffect)(() => {
      x.current = u;
    }, []), (0, s.useEffect)(() => {
      null !== g ? f(g) : null !== x.current && f(x.current);
    }, [g, f]), (0, i.jsx)(a.Provider, { value: { showOverlay: r2, setShowOverlay: m, debugColorMode: d, setDebugColorMode: h }, children: (0, i.jsxs)(n.U.Provider, { value: g, children: [e2, r2 && (0, i.jsx)(o, { mode: d, onCycle: j })] }) });
  }, "e", 0, () => (0, s.useContext)(a)]);
}, 675316, (e) => {
  "use strict";
  var i = e.i(391398), r = e.i(363278), l = e.i(700900), n = e.i(865799), s = e.i(969641), a = e.i(335799), t = e.i(970346), o = e.i(402818), c = e.i(613616), d = e.i(996651), h = e.i(843946), u = e.i(555145), f = e.i(344233), x = e.i(865639), g = e.i(965837), m = e.i(774314), j = e.i(882255), p = e.i(903314), v = e.i(7820), C = e.i(887527), b = e.i(406112), S = e.i(620020), w = e.i(654656), y = e.i(524473), k = e.i(575084), E = e.i(541075), O = e.i(408122), T = e.i(168489), z = e.i(191788), N = e.i(367792), I = e.i(918331), D = e.i(963356), _ = e.i(584710), P = e.i(514945), M = e.i(418755), R = e.i(437940), A = e.i(576826), V = e.i(68694), F = e.i(551880), L = e.i(655650);
  e.i(615835);
  var G = e.i(25747), H = e.i(792565), U = e.i(275316), W = e.i(731378), $ = e.i(604408);
  e.i(828525);
  var B = e.i(896620), X = e.i(792042);
  let K = () => {
    if (!N.S.DEPLOYMENT_TIMESTAMP) return null;
    let e2 = new Date(N.S.DEPLOYMENT_TIMESTAMP), r2 = (0, X.f)(e2, "yyyy-MM-dd HH:mm:ss");
    return (0, i.jsx)(B.f, { placement: "top", label: (0, i.jsx)(C.f, { fontSize: "xxs", children: r2 }), children: (0, i.jsxs)(n.f, { colorScheme: "purple", children: ["Deployed at: ", N.S.DEPLOYMENT_TIMESTAMP] }) });
  };
  var q = e.i(428683), Y = e.i(775493), Q = e.i(704077), Z = e.i(588183), J = e.i(75495), ee = e.i(575329), ei = e.i(751827);
  let er = ({ isOpen: e2, onClose: r2, flagKey: l2, currentValue: n2, defaultValue: t2, flagValue: o2, overrideValue: c2, type: u2 }) => {
    let f2 = "number" === u2, g2 = void 0 !== o2 ? o2 : t2, [m2, j2] = (0, z.useState)(String(n2));
    return (0, z.useEffect)(() => {
      e2 && j2(String(n2));
    }, [e2, n2]), (0, i.jsxs)(Y.n, { isOpen: e2, onClose: r2, size: "md", children: [(0, i.jsx)(ei.f, {}), (0, i.jsxs)(Z.f, { dir: "ltr", children: [(0, i.jsxs)(ee.f, { children: ["Override Flag: ", l2] }), (0, i.jsxs)(Q.f, { children: [(0, i.jsxs)(d.K, { children: [(0, i.jsx)(h.f, { children: "Value" }), (0, i.jsx)(x.f, { type: f2 ? "number" : "text", value: m2, onChange: (e3) => j2(e3.target.value), placeholder: f2 ? "Enter number value" : "Enter flag value" })] }), void 0 !== c2 && (0, i.jsx)(a.f, { mt: 4, size: "sm", children: (0, i.jsx)(s.f, { variant: "ghost", onClick: () => {
      U.h.removeOverride(l2), j2(String(g2));
    }, children: "Clear Override" }) })] }), (0, i.jsx)(J.f, { children: (0, i.jsxs)(a.f, { children: [(0, i.jsx)(s.f, { variant: "ghost", onClick: r2, children: "Cancel" }), (0, i.jsx)(s.f, { onClick: () => {
      let e3;
      if (f2) {
        let i2 = Number(m2);
        if (isNaN(i2)) return;
        e3 = i2;
      } else e3 = m2;
      (f2 ? Number(e3) === Number(g2) : String(e3) === String(g2)) ? U.h.removeOverride(l2) : U.h.overrideFlag(l2, e3), r2();
    }, children: "Save" })] }) })] })] });
  }, el = (0, z.memo)(({ flagKey: e2, source: r2, currentValue: l2, overrideValue: n2, type: s2, defaultValue: a2, value: t2 }) => {
    let { isOpen: o2, onOpen: d2, onClose: h2 } = (0, b.f)(), x2 = "boolean" === s2, g2 = "string" === s2, m2 = "number" === s2;
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(c.f, { justify: "space-between", align: "center", minW: 0, gap: 2, children: [(0, i.jsxs)(q.f, { minW: 0, flex: 1, children: [(0, i.jsx)(C.f, { fontSize: "xs", fontFamily: "mono", isTruncated: true, children: e2 }), void 0 !== n2 && (0, i.jsxs)(u.f, { spacing: 1, align: "center", children: [(0, i.jsx)(C.f, { fontSize: "xs", color: "red.500", children: "overridden" }), (0, i.jsx)(f.f, { "aria-label": "Clear override", icon: (0, i.jsx)(E.f, { icon: y.CX }), size: "xs", variant: "ghost", onClick: () => {
      U.h.removeOverride(e2);
    } })] })] }), (0, i.jsxs)(c.f, { direction: "column", align: "flex-end", flexShrink: 0, children: [(0, i.jsx)(C.f, { fontSize: 10, fontStyle: "italic", children: r2 }), x2 && (0, i.jsx)(v.f, { id: `${e2}-switch`, isChecked: !!l2, onChange: (i2) => {
      let r3 = i2.target.checked;
      r3 === (void 0 !== t2 ? !!t2 : !!a2) ? U.h.removeOverride(e2) : U.h.overrideFlag(e2, r3);
    } }), (g2 || m2) && (0, i.jsx)(f.f, { "aria-label": `Override ${s2} flag`, icon: (0, i.jsx)(E.f, { icon: y.j1 }), size: "sm", variant: "ghost", onClick: d2 }), !x2 && !g2 && !m2 && (0, i.jsx)(C.f, { fontSize: "xs", color: "gray.500", children: String(l2) })] })] }), (g2 || m2) && (0, i.jsx)(er, { isOpen: o2, onClose: h2, flagKey: e2, currentValue: l2, defaultValue: a2, flagValue: t2, overrideValue: n2, type: s2 })] });
  });
  el.displayName = "FeatureFlagListItem";
  var en = e.i(382167);
  let es = "production" !== N.S.APPLICATION_ENVIRONMENT || N.S.DEBUG_ENABLED, ea = () => {
    if (!es) return null;
    let e2 = N.S.NEXT_PUBLIC_VERCEL_GIT_COMMIT_MESSAGE ? (0, i.jsxs)(C.f, { children: ["Commit message for this build: ", (0, i.jsx)("br", {}), N.S.NEXT_PUBLIC_VERCEL_GIT_COMMIT_MESSAGE] }) : null;
    return (0, i.jsx)(B.f, { placement: "top", label: e2, children: (0, i.jsx)(en.f, { href: N.S.NEXT_PUBLIC_VERCEL_URL, target: "_blank", children: (0, i.jsxs)(n.f, { colorScheme: "orange", children: ["SHA: ", N.S.GIT_SHA] }) }) });
  };
  var et = e.i(676828), eo = e.i(112010), ec = e.i(872563), ed = e.i(724376), eh = e.i(203906), eu = e.i(729032), ef = e.i(819197), ex = e.i(957714), eg = e.i(834492);
  e.i(727961);
  var em = e.i(976154), ej = e.i(862046);
  let ep = [em.T7.Eligible, em.T7.Seen, em.T7.Engaged, em.T7.Dismissed, em.T7.QualifiedForReward, em.T7.ClaimedReward, em.T7.GrantedReward, em.T7.GrantedRewardSeen, em.T7.DeclinedOffer, em.T7.Ineligible, em.T7.Expired], ev = [...ep, ...Object.values(em.T7).filter((e2) => !ep.includes(e2))], eC = ({ notificationKey: e2 }) => {
    let r2, l2 = ej.D.useValue()[e2], n2 = l2?.reward, s2 = (i2) => {
      l2 && (0, ej.X)(e2, { ...l2, ...i2 });
    }, a2 = (e3) => {
      n2 && s2({ reward: { ...n2, ...e3 } });
    };
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(C.f, { fontSize: "xs", color: "gray.500", children: "Notification" }), (0, i.jsxs)(ex.f, { size: "xs", w: "auto", "aria-label": "Notification status override", value: l2?.status ?? "", onChange: (i2) => {
      let r3 = i2.target.value;
      (0, ej.X)(e2, "" === r3 ? void 0 : { status: r3, reward: l2?.reward });
    }, children: [(0, i.jsx)("option", { value: "", children: "Server value" }), ev.map((e3) => (0, i.jsx)("option", { value: e3, children: e3 }, e3))] }), l2 && (0, i.jsx)(ef.f, { size: "sm", isChecked: !!n2, onChange: (e3) => s2({ reward: e3.target.checked ? { __typename: "Reward", type: em.uX.Credits, amount: 100, expirationTime: (0, eg.f)(/* @__PURE__ */ new Date(), 7).toISOString() } : void 0 }), children: (0, i.jsx)(C.f, { fontSize: "xs", children: "Reward" }) }), n2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(x.f, { size: "xs", w: "20", type: "number", "aria-label": "Reward amount", value: n2.amount, onChange: (e3) => a2({ amount: Number(e3.target.value) }) }), (0, i.jsx)(x.f, { size: "xs", w: "20", "aria-label": "Reward type", value: n2.type, onChange: (e3) => a2({ type: e3.target.value }) }), (0, i.jsx)(x.f, { size: "xs", w: "auto", type: "datetime-local", "aria-label": "Reward expiration", value: (r2 = n2.expirationTime) ? (0, X.f)(new Date(r2), "yyyy-MM-dd'T'HH:mm") : "", onChange: (e3) => a2({ expirationTime: e3.target.value ? new Date(e3.target.value).toISOString() : null }) })] })] });
  }, eb = (0, ec.K)({ key: "guide-devtools-pinned", defaultValue: [], parse: (e2) => Array.isArray(e2) && e2.every((e3) => "string" == typeof e3) ? e2 : void 0 }), eS = ({ isOpen: e2, onClose: r2 }) => {
    let l2 = (0, M.g)(eu.d), a2 = (0, M.g)(eu.a), t2 = (e3) => Object.keys(a2).filter((i2) => (0, eh._)(e3, i2)), o2 = (e3) => t2(e3).some((e4) => a2[e4]?.archivedAt || a2[e4]?.interactedAt), c2 = new Set(Object.values(_.j).flatMap((e3) => (0, _.S)(e3))), d2 = eb.useValue().filter((e3) => c2.has(e3)), h2 = (e3) => (0, i.jsxs)(w.f, { align: "stretch", spacing: 2, children: [(0, i.jsxs)(u.f, { children: [(0, i.jsx)(C.f, { fontSize: "sm", fontWeight: "medium", fontFamily: "mono", children: e3 }), o2(e3) && (0, i.jsx)(n.f, { colorScheme: "orange", fontSize: "2xs", children: "Dismissed" }), l2 === e3 && (0, i.jsx)(n.f, { colorScheme: "green", fontSize: "2xs", children: "Forced" }), (0, i.jsx)(f.f, { "aria-label": d2.includes(e3) ? "Unpin" : "Pin", icon: (0, i.jsx)(E.f, { icon: d2.includes(e3) ? k._t : y._t }), size: "xs", variant: "ghost", ml: "auto", color: d2.includes(e3) ? "blue.500" : "gray.400", _hover: { color: d2.includes(e3) ? "blue.600" : "gray.500" }, onClick: () => eb.update((i2) => i2.includes(e3) ? i2.filter((i3) => i3 !== e3) : [...i2, e3]) })] }), (0, i.jsxs)(u.f, { spacing: 2, flexWrap: "wrap", children: [(0, i.jsx)(s.f, { size: "xs", variant: l2 === e3 ? "solid" : "outline", colorScheme: l2 === e3 ? "green" : "gray", onClick: () => {
      l2 === e3 ? (0, ed.s)(void 0) : (0, ed.s)(e3);
    }, children: l2 === e3 ? "Stop forcing" : "Force show" }), o2(e3) && (0, i.jsx)(s.f, { size: "xs", variant: "outline", onClick: () => ((e4) => {
      for (let i2 of t2(e4)) (0, ed.m)(i2, { archivedAt: void 0, interactedAt: void 0 });
    })(e3), children: "Clear dismissal" }), (0, i.jsx)(eC, { notificationKey: e3 })] })] }, e3);
    return (0, i.jsxs)(Y.n, { isOpen: e2, onClose: r2, size: "xl", children: [(0, i.jsx)(ei.f, {}), (0, i.jsxs)(Z.f, { dir: "ltr", children: [(0, i.jsx)(ee.f, { children: "Guide Devtools" }), (0, i.jsx)(eo.f, {}), (0, i.jsx)(Q.f, { children: (0, i.jsxs)(w.f, { align: "stretch", spacing: 4, children: [d2.length > 0 && (0, i.jsxs)(w.f, { align: "stretch", spacing: 3, children: [(0, i.jsx)(et.f, { size: "xs", children: "Pinned" }), (0, i.jsx)(w.f, { align: "stretch", spacing: 3, divider: (0, i.jsx)(p.f, {}), children: d2.map(h2) })] }), Object.values(_.j).map((e3) => (0, i.jsxs)(w.f, { align: "stretch", spacing: 3, children: [(0, i.jsx)(et.f, { size: "xs", textTransform: "capitalize", children: e3.replace(/_/g, " ").replace(/_/g, " ") }), (0, i.jsx)(w.f, { align: "stretch", spacing: 3, divider: (0, i.jsx)(p.f, {}), children: (0, _.S)(e3).filter((e4) => !d2.includes(e4)).map(h2) })] }, e3))] }) }), (0, i.jsx)(J.f, { children: (0, i.jsxs)(u.f, { spacing: 2, children: [(0, i.jsx)(s.f, { size: "sm", variant: "outline", colorScheme: "red", onClick: () => {
      (0, ed.i)();
    }, children: "Clear all dismissals" }), (0, i.jsx)(s.f, { size: "sm", onClick: r2, children: "Done" })] }) })] })] });
  };
  var ew = e.i(498402);
  let ey = () => {
    let e2 = ew.w.useValue();
    return e2 && "production" !== N.S.APPLICATION_ENVIRONMENT ? (0, i.jsxs)(u.f, { spacing: 1, children: [(0, i.jsx)(B.f, { placement: "top", label: `New and resumed /agents sessions boot CubeSandbox template ${e2.template} on the ${e2.slot} slot. Expires in ~${Math.max(0, Math.ceil((e2.expiresAt - Date.now()) / 36e5))}h; the template itself can go stale sooner.`, children: (0, i.jsxs)(n.f, { colorScheme: "orange", children: ["Sandbox: ", e2.template, " (", e2.slot, ")"] }) }), (0, i.jsx)(s.f, { size: "xs", variant: "link", colorScheme: "orange", onClick: () => ew.w.set(null), children: "Clear" })] }) : null;
  }, ek = () => {
    let e2 = window.gammaEditorProvider?.document.getMap("SCHEMA_VERSION").get("REQUIRED_VERSION");
    return (0, i.jsxs)(u.f, { spacing: 1, flexWrap: "wrap", children: [(0, i.jsxs)(n.f, { colorScheme: "blue", children: ["Editor schema: ", L.f] }), null != e2 && (0, i.jsxs)(n.f, { colorScheme: "purple", children: ["Document schema: ", e2] })] });
  };
  var eE = e.i(103279);
  let eO = [{ label: "Auto", value: void 0 }, { label: "Show", value: "show" }, { label: "Hide", value: "hide" }], eT = ({ isOpen: e2, onClose: r2 }) => {
    let l2 = eE.C.useValue();
    return (0, i.jsxs)(Y.n, { isOpen: e2, onClose: r2, size: "md", children: [(0, i.jsx)(ei.f, {}), (0, i.jsxs)(Z.f, { dir: "ltr", children: [(0, i.jsx)(ee.f, { children: "Session banners" }), (0, i.jsx)(eo.f, {}), (0, i.jsx)(Q.f, { children: (0, i.jsxs)(w.f, { align: "stretch", spacing: 3, children: [(0, i.jsx)(C.f, { fontSize: "xs", color: "gray.600", children: "Force the banners above the agent session composer on or off. Forced-on banners without real data show sample copy. The rules between banners still apply." }), eE.$.map(({ key: e3, label: r3 }) => (0, i.jsxs)(u.f, { justify: "space-between", children: [(0, i.jsx)(C.f, { fontSize: "sm", children: r3 }), (0, i.jsx)(a.f, { size: "xs", isAttached: true, variant: "outline", children: eO.map(({ label: r4, value: n2 }) => (0, i.jsx)(s.f, { variant: l2[e3] === n2 ? "solid" : "outline", onClick: () => (0, eE.U)(e3, n2), children: r4 }, r4)) })] }, e3))] }) }), (0, i.jsx)(J.f, { children: (0, i.jsxs)(u.f, { spacing: 2, children: [(0, i.jsx)(s.f, { size: "sm", variant: "outline", onClick: () => eE.C.set({}), children: "Reset all" }), (0, i.jsx)(s.f, { size: "sm", onClick: r2, children: "Done" })] }) })] })] });
  };
  var ez = e.i(847092);
  let eN = ({ label: e2, value: r2, colorScheme: l2 }) => {
    let { onCopy: s2, hasCopied: a2 } = (0, ez.f)(r2, 500);
    return (0, i.jsx)(B.f, { placement: "top", label: (0, i.jsx)(C.f, { fontSize: "xxs", children: "Click to copy" }), children: (0, i.jsxs)(n.f, { colorScheme: l2, cursor: "pointer", onClick: s2, position: "relative", children: [(0, i.jsx)(q.f, { as: "span", visibility: a2 ? "hidden" : "visible", children: e2 }), a2 && (0, i.jsx)(q.f, { as: "span", position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", children: "Copied!" })] }) });
  }, eI = () => {
    let { user: e2 } = (0, G.G)(), r2 = e2?.id ?? "";
    return r2 ? (0, i.jsx)(eN, { label: `User: ${r2}`, value: r2, colorScheme: "blue" }) : null;
  }, eD = () => {
    let { currentWorkspace: e2 } = (0, G.G)(), r2 = e2?.id ?? "";
    return r2 ? (0, i.jsx)(eN, { label: `Workspace: ${r2}`, value: r2, colorScheme: "green" }) : null;
  }, e_ = (0, T.default)(() => e.A(552814).then((e2) => e2.MotionTestDecksMenu), { loadableGenerated: { modules: [827150] }, ssr: false }), eP = { scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }, eM = ({ id: e2, label: r2, emoji: l2, isChecked: n2, onChange: s2, isPinned: a2, onTogglePin: t2 }) => (0, i.jsxs)(d.K, { display: "flex", alignItems: "center", gap: 1, children: [(0, i.jsx)(f.f, { "aria-label": a2 ? "Unpin" : "Pin", icon: (0, i.jsx)(E.f, { icon: a2 ? k._t : y._t }), size: "xs", variant: "ghost", onClick: t2, color: a2 ? "blue.500" : "gray.400", _hover: { color: a2 ? "blue.600" : "gray.500" }, minW: "auto" }), (0, i.jsxs)(h.f, { htmlFor: e2, fontSize: "xs", flex: 1, m: 0, cursor: "pointer", children: [(0, i.jsx)("span", { "aria-label": r2, role: "img", children: l2 }), " ", r2] }), (0, i.jsx)(v.f, { id: e2, size: "sm", isChecked: n2, onChange: (e3) => s2(e3.target.checked) })] }), eR = (0, z.memo)(({ initialFocusRef: e2, isOpen: d2, as: h2 = j.f, width: v2 = "min(30vw, 400px)", maxH: k2 = "90vh", h: T2 = "max(90vh, 600px)" }) => {
    let B2 = (0, M.t)(), { user: X2, setSettings: q2 } = (0, G.G)(), Y2 = (() => {
      let [e3, i2] = (0, z.useState)(U.h.explain());
      return (0, z.useEffect)(() => (U.h.hasInitialized || U.h.initializePromise.then(() => {
        i2(U.h.explain());
      }), U.h.onChange(() => {
        i2(U.h.explain());
      })), []), e3;
    })(), Q2 = U.h.all(), [Z2, J2] = (0, H.j)("showCreditsBadge", false), [ee2, ei2] = (0, z.useState)(""), [er2, en2] = (0, z.useState)(false), [es2, et2] = (0, H.j)("pinnedDebugToggles", ["qaLocalization", "canvasCards", "debugBreakpoints", "prosemirrorDevTools", "gmlInspector", "debugCardView", "gridItemDebugOverlay", "customCssHighlight", "debugColorMode"]), [eo2] = (0, H.j)(_.I, void 0), ec2 = (0, b.f)(), ed2 = (0, b.f)(), [eh2, eu2] = (0, z.useState)(false);
    if (eh2) throw Error("[FeatureFlagPanel]: Render Error");
    let ef2 = (0, S.f)(), ex2 = Y2.some($.c), eg2 = async () => {
      let e3 = (0, $.O)(window.location.href, Y2);
      try {
        await navigator.clipboard.writeText(e3), ef2({ title: "Feature flag link copied", description: e3, status: "success", duration: 4e3, isClosable: true });
      } catch {
        ef2({ title: "Could not copy feature flag link", description: e3, status: "error", duration: 6e3, isClosable: true });
      }
    }, em2 = (0, M.g)(P.$), [ej2, ep2] = (0, z.useState)(false);
    (0, z.useEffect)(() => {
      d2 && ep2((0, A.T)(window.gammaEditorCore?.state.doc));
    }, [d2]);
    let ev2 = (0, M.g)(W.Z), eC2 = (0, M.g)(W.v), eb2 = (0, M.g)(W.W), ew2 = (0, M.g)(W.q), eE2 = (0, M.g)(W._), eO2 = (0, M.g)(W.O), ez2 = (0, M.g)(W.c), eN2 = (0, M.g)(W.n), eR2 = (0, M.g)(W.N), eA = (0, M.g)(W.H), eV = (0, M.g)(F.UK), eF = (0, D.e)(), eL = (e3) => {
      et2(es2.includes(e3) ? es2.filter((i2) => i2 !== e3) : [...es2, e3]);
    }, eG = [{ id: "creditsBadge", label: O.X._({ id: "lSNbUl" }), emoji: "\u2728", isChecked: Z2, onChange: J2 }, { id: "qaLocalization", label: "QA localization", emoji: "\u{1F30E}", isChecked: em2, onChange: (e3) => B2((0, P.v)({ isActive: e3 })) }, { id: "canvasCards", label: "Canvas cards", emoji: "\u{1F5BC}\uFE0F", isChecked: ej2, onChange: (e3) => {
      let i2 = window.gammaEditorCore;
      i2 && (0, V.f)(i2, "canvasCards", e3) && (e3 && (0, R.D)(i2), ep2(e3));
    } }, { id: "debugBreakpoints", label: "Debug breakpoints", emoji: "\u{1F5A5}\uFE0F", isChecked: ev2, onChange: (e3) => B2((0, W.R)({ showBreakpoint: e3 })) }, { id: "prosemirrorDevTools", label: "Prosemirror dev tools", emoji: "\u{1F99C}", isChecked: eC2, onChange: (e3) => B2((0, W.$)({ showProsemirrorDevTools: e3 })) }, { id: "gmlInspector", label: "GML inspector", emoji: "\u{1F9FE}", isChecked: eb2, onChange: (e3) => B2((0, W.u)({ showGmlInspector: e3 })) }, { id: "debugCardView", label: "Debug card view", emoji: "\u{1F0CF}", isChecked: ew2, onChange: (e3) => B2((0, W.X)({ showDebugCardView: e3 })) }, { id: "gridItemDebugOverlay", label: "Grid item debug overlay", emoji: "\u{1F532}", isChecked: eE2, onChange: (e3) => B2((0, W.o)({ showGridItemDebugOverlay: e3 })) }, { id: "gridInteractionDebugOverlay", label: "Grid interaction map", emoji: "\u{1F5FA}\uFE0F", isChecked: eO2, onChange: (e3) => B2((0, W.L)({ showGridInteractionDebugOverlay: e3 })) }, { id: "customCssHighlight", label: "Highlight custom CSS", emoji: "\u{1F58D}\uFE0F", isChecked: ez2, onChange: (e3) => B2((0, W.K)({ showCustomCssHighlight: e3 })) }, { id: "spacerDebugOverlay", label: "Spacer debug overlay", emoji: "\u{1F4D0}", isChecked: eN2, onChange: (e3) => B2((0, W.S)({ showSpacerDebugOverlay: e3 })) }, { id: "dropZoneDebugOverlay", label: "Drop zone debug overlay", emoji: "\u{1F3AF}", isChecked: eR2, onChange: (e3) => B2((0, W.F)({ showDropZoneDebugOverlay: e3 })) }, { id: "layoutScores", label: "Layout difference scores", emoji: "\u{1F522}", isChecked: eA, onChange: (e3) => B2((0, W.M)({ showLayoutScores: e3 })) }, ...eF ? [{ id: "debugColorMode", label: "Debug color mode", emoji: "\u{1F3A8}", isChecked: eF.showOverlay, onChange: (e3) => eF.setShowOverlay(e3) }] : []], eH = eG.filter((e3) => es2.includes(e3.id)), eU = eG.filter((e3) => !es2.includes(e3.id)), eW = Y2.filter((e3) => "" === ee2 || e3.key.toLowerCase().includes(ee2.trim().toLowerCase()));
    return (0, i.jsxs)(h2, { p: 3, width: v2, maxH: k2, h: T2, flexDirection: "column", overflowY: "auto", sx: eP, children: [(0, i.jsxs)(w.f, { align: "start", p: 2, spacing: 2, children: [d2 && (0, i.jsxs)(u.f, { flexWrap: "wrap", justify: "space-between", w: "100%", children: [(0, i.jsx)(eI, {}), (0, i.jsx)(eD, {}), (0, i.jsx)(ea, {}), (0, i.jsx)(K, {}), (0, i.jsx)(ek, {}), (0, i.jsx)(ey, {})] }), (0, i.jsx)(o.f, {}), eH.map((e3) => (0, i.jsx)(eM, { ...e3, isPinned: true, onTogglePin: () => eL(e3.id) }, e3.id)), eU.length > 0 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsxs)(c.f, { align: "center", cursor: "pointer", onClick: () => en2(!er2), w: "100%", py: 1, _hover: { bg: "gray.50" }, borderRadius: "md", children: [(0, i.jsx)(C.f, { fontSize: "xs", flex: 1, color: "gray.600", fontWeight: "medium", children: "Debug toggles" }), er2 ? (0, i.jsx)(l.f, { color: "gray.500" }) : (0, i.jsx)(r.f, { color: "gray.500" })] }), (0, i.jsx)(t.f, { in: er2, style: { width: "100%" }, children: (0, i.jsx)(w.f, { align: "start", w: "100%", spacing: 2, pt: 1, children: eU.map((e3) => (0, i.jsx)(eM, { ...e3, isPinned: false, onTogglePin: () => eL(e3.id) }, e3.id)) }) })] }), "production" !== N.S.APPLICATION_ENVIRONMENT && (0, i.jsx)(e_, {}), (0, i.jsxs)(c.f, { justify: "flex-end", w: "100%", gap: 2, flexWrap: "wrap", children: [(0, i.jsx)(s.f, { size: "xs", variant: "outline", onClick: () => {
      (0, I.t)(window.gammaEditorCore, { theme: eV });
    }, children: "Copy doc XML" }), (0, i.jsx)(s.f, { size: "xs", variant: "outline", onClick: () => {
      q2?.({ remove: ["locale", "localeToastSeen"] });
    }, children: "Clear locale" }), "production" !== N.S.APPLICATION_ENVIRONMENT && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(s.f, { size: "xs", variant: "outline", onClick: () => {
      let e3 = Number(window.gammaEditorProvider?.document.getMap("SCHEMA_VERSION").get("REQUIRED_VERSION") ?? 0), i2 = Math.max(L.f, e3), r2 = new URL(window.location.href);
      r2.searchParams.set("SCHEMA_VERSION", String(i2)), window.location.href = r2.toString();
    }, children: "Add SCHEMA_VERSION" }), (0, i.jsx)(s.f, { size: "xs", variant: "outline", isDisabled: !ex2, onClick: eg2, children: "Copy flag link" })] }), (0, i.jsxs)(s.f, { size: "xs", variant: "outline", onClick: ec2.onOpen, children: ["Guides", eo2 && (0, i.jsx)(n.f, { colorScheme: "green", fontSize: "2xs", ms: 1, children: eo2 })] }), "production" !== N.S.APPLICATION_ENVIRONMENT && (0, i.jsx)(s.f, { size: "xs", variant: "outline", onClick: ed2.onOpen, children: "Session banners" }), X2?.id && (0, i.jsx)(s.f, { size: "xs", variant: "outline", as: "a", href: `https://app.datadoghq.com/apm/traces?query=%40user.id%3A${X2.id}`, target: "_blank", rel: "noopener noreferrer", children: "Datadog" })] }), (0, i.jsx)(o.f, {}), (0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "medium", color: "gray.600", children: "Feature Flags" }), (0, i.jsxs)(g.H, { size: "sm", children: [(0, i.jsx)(x.f, { ref: e2, pe: "1.5rem", type: "text", placeholder: "Filter", value: ee2, onChange: (e3) => ei2(e3.target.value) }), (0, i.jsx)(m.w, { width: "2rem", children: (0, i.jsx)(f.f, { variant: "ghost", size: "xs", onClick: () => ei2(""), icon: (0, i.jsx)(E.f, { icon: y.CX }), "aria-label": "clear" }) })] })] }), (0, i.jsxs)(w.f, { flex: 1, align: "stretch", minH: "200px", maxH: "100%", overflowY: "auto", justify: "space-between", spacing: 2, children: [(0, i.jsx)(w.f, { py: 1, px: 2, align: "stretch", spacing: 1, divider: (0, i.jsx)(p.f, {}), children: eW.filter((e3) => "boolean" === e3.type || "string" === e3.type || "number" === e3.type).toSorted((e3, i2) => null != e3.overrideValue && null == i2.overrideValue ? -1 : +(null == e3.overrideValue && null != i2.overrideValue)).map((e3) => (0, i.jsx)(el, { currentValue: Q2[e3.key], source: e3.source, flagKey: e3.key, overrideValue: e3.overrideValue, type: e3.type, defaultValue: e3.defaultValue, value: e3.value }, e3.key)) }), (0, i.jsxs)(w.f, { align: "start", spacing: 1, children: [(0, i.jsx)(C.f, { fontSize: "xs", fontWeight: "medium", color: "gray.600", children: "Debugging" }), (0, i.jsx)(u.f, { children: (0, i.jsxs)(a.f, { variant: "ghost", size: "xs", flexWrap: "wrap", children: [(0, i.jsx)(s.f, { onClick: () => {
      throw Error("[FeatureFlagPanel] SyncError");
    }, children: "Throw global err" }), (0, i.jsx)(s.f, { onClick: () => eu2(true), children: "Throw render err" }), (0, i.jsx)(s.f, { onClick: () => {
      new Promise((e3) => setTimeout(e3, 100)).then(() => {
        throw Error("[FeatureFlagPanel] UnhandledPromiseException");
      });
    }, children: "Throw promise err" })] }) })] })] }), (0, i.jsx)(eT, { isOpen: ed2.isOpen, onClose: ed2.onClose }), (0, i.jsx)(eS, { isOpen: ec2.isOpen, onClose: ec2.onClose })] });
  });
  eR.displayName = "FeatureFlagPanel", e.s(["f", 0, eR], 675316);
}, 604408, (e) => {
  "use strict";
  let i = ({ defaultValue: e2, value: i2, overrideValue: r2 }) => void 0 !== r2 && "" !== r2 && "object" != typeof r2 && r2 !== (i2 ?? e2), r = (e2, i2) => {
    switch (e2) {
      case "boolean":
        if ("true" === i2 || "1" === i2) return true;
        if ("false" === i2 || "0" === i2) return false;
        return;
      case "number":
        if ("" === i2 || Number.isNaN(Number(i2))) return;
        return Number(i2);
      case "string":
        return "" === i2 ? void 0 : i2;
      default:
        return;
    }
  };
  e.s(["O", 0, (e2, r2) => {
    let l = new URL(e2);
    for (let e3 of [...l.searchParams.keys()]) e3.startsWith("ff_") && l.searchParams.delete(e3);
    for (let e3 of r2) i(e3) && l.searchParams.set(`ff_${e3.key}`, String(e3.overrideValue));
    return l.toString();
  }, "c", 0, i, "w", 0, ({ search: e2, environment: i2, defaults: l }) => {
    if ("production" === i2) return {};
    let n = {};
    for (let [i3, s] of new URLSearchParams(e2)) {
      if (!i3.startsWith("ff_")) continue;
      let e3 = i3.slice(3);
      if (!Object.hasOwn(l, e3)) {
        console.warn(`[FeatureFlagProvider] ignoring ${i3}: unknown feature flag "${e3}"`);
        continue;
      }
      let a = typeof l[e3], t = r(a, s);
      if (void 0 === t) {
        console.warn(`[FeatureFlagProvider] ignoring ${i3}: "${s}" is not a valid ${a} value`);
        continue;
      }
      n[e3] = t;
    }
    return n;
  }]);
}]);
