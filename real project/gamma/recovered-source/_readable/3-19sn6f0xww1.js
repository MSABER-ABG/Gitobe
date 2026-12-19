;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "bd1dba0f-7d45-1c43-f2ec-c27d13645818");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 817434, (e) => {
  "use strict";
  var t = e.i(834492), i = e.i(653162), n = e.i(498170), r = e.i(635113);
  e.s(["f", 0, function(e2, a, s) {
    let { years: o = 0, months: l = 0, weeks: d = 0, days: u = 0, hours: c = 0, minutes: x = 0, seconds: m = 0 } = a, p = (0, r.f)(e2, s?.in), f = l || o ? (0, i.f)(p, l + 12 * o) : p, b = u || d ? (0, t.f)(f, u + 7 * d) : f;
    return (0, n.f)(s?.in || e2, +b + 1e3 * (m + 60 * (x + 60 * c)));
  }]);
}, 166929, (e) => {
  "use strict";
  var t = e.i(736980), i = e.i(124323), n = e.i(402848);
  e.s(["f", 0, function(e2, r, a) {
    let [s, o] = (0, i.f)(a?.in, e2, r), l = (s - o) / n.r;
    return (0, t.f)(a?.roundingMethod)(l);
  }]);
}, 985390, (e) => {
  "use strict";
  e.s(["d", () => ej, "a", () => ev, "M", () => eg, "b", () => eh], 985390);
  var t = e.i(391398), i = e.i(40317), n = e.i(404529), r = e.i(131669), a = e.i(969641), s = e.i(24790), o = e.i(613616), l = e.i(935020), d = e.i(918228), u = e.i(550530), c = e.i(524473), x = e.i(541075), m = e.i(191788), p = e.i(325059), f = e.i(418755), b = e.i(551880), O = e.i(256266), h = e.i(650292);
  e.i(905506);
  var j = e.i(45652), v = e.i(792565), g = e.i(940709), k = e.i(89699), P = e.i(358280), S = e.i(120398), N = e.i(103104), _ = e.i(382167), R = e.i(817434), D = e.i(523986), A = e.i(203828);
  e.i(185340);
  var w = e.i(976154), E = e.i(965580);
  e.i(144786);
  var C = e.i(849187), y = e.i(601583);
  e.i(734710);
  var U = e.i(78387), M = e.i(468738);
  e.i(615835);
  var T = e.i(25747), W = e.i(994633), G = e.i(869557), I = e.i(905377);
  e.i(832019);
  var B = e.i(736386), L = e.i(571371), F = e.i(836202), $ = e.i(266221), K = e.i(522495), H = e.i(493735), X = e.i(25869), z = e.i(166929), q = e.i(402848), Z = e.i(127158), Q = e.i(251092), J = e.i(946840);
  let Y = Math.trunc(24 * q.N);
  var V = e.i(156518), ee = e.i(887527), et = e.i(345444), et = et, ei = e.i(820454), en = e.i(326244);
  let er = "linear-gradient(90deg, var(--chakra-colors-blue-950) 0%, #1f44b5 60%, #4f7fe0 100%)", ea = et.iso.date(), es = et.iso.datetime({ offset: true }), eo = (e2) => "string" == typeof e2 && e2.trim() ? e2 : void 0, el = ({ onShown: e2 }) => ((0, m.useEffect)(() => {
    e2();
  }, []), null);
  var ed = e.i(820555), eu = e.i(907839), ec = e.i(727961);
  let ex = ({ notice: e2, now: i2 = /* @__PURE__ */ new Date() }) => {
    let { role: n2, otherWorkspaceName: r2 } = e2, a2 = new Date(e2.scheduledTime), s2 = (0, y.C)(a2, "PPP"), o2 = a2 > i2, l2 = n2 === w.uK.Source, d2 = l2 ? o2 ? (0, t.jsx)(P.O, { id: "gRI6LP", values: { otherWorkspaceName: r2, date: s2 } }) : (0, t.jsx)(P.O, { id: "O3jRf5", values: { otherWorkspaceName: r2 } }) : o2 ? (0, t.jsx)(P.O, { id: "uSLskD", values: { otherWorkspaceName: r2, date: s2 } }) : (0, t.jsx)(P.O, { id: "Fp_QQd", values: { otherWorkspaceName: r2 } }), u2 = l2 ? o2 ? (0, t.jsx)(P.O, { id: "uu_qmv" }) : (0, t.jsx)(P.O, { id: "4WBMGr" }) : o2 ? (0, t.jsx)(P.O, { id: "twhGMF" }) : (0, t.jsx)(P.O, { id: "a_kegT" });
    return (0, t.jsx)(ev, { colorScheme: "blue", variant: "subtle", header: d2, text: u2 });
  };
  var em = e.i(944445), ep = e.i(971681);
  let ef = [{ Component: () => {
    let e2 = (0, C.S)("outageButterbar");
    if (!e2.enabled) return null;
    let { header: i2, text: n2, buttonLink: r2, buttonText: a2, key: s2, pathnameRegexp: o2 } = e2;
    return (0, t.jsx)(eg, { definition: { key: s2, header: i2, text: n2, buttonText: a2, buttonLink: r2, conditions: () => !o2 || null !== window.location.pathname.match(new RegExp(o2)) } });
  }, key: "outage-butterbar" }, { Component: () => {
    let e2 = (0, A.useRouter)(), i2 = (0, C.S)("gamma5Outage"), n2 = (0, em.q)();
    if (!i2 || "off" === i2.level || !n2) return null;
    let { key: r2, header: a2, text: s2, buttonText: o2, buttonLink: l2 } = i2;
    return (0, t.jsx)(eg, { definition: { key: r2, header: a2, text: s2, buttonText: o2, buttonOnClick: l2 ? () => {
      l2 && (l2.startsWith("/") ? e2.push(l2) : window.location.assign(l2));
    } : void 0 } });
  }, key: "gamma5-outage-butterbar" }, { Component: S.f, key: "ai-service-status-butterbar" }, { Component: () => {
    let e2 = (0, C.S)("hidePaymentOverdueButterbar"), i2 = (0, $.U)(), { subscription: n2, product: r2 } = (0, B.l)(), a2 = (0, W.X)(), s2 = i2.isPaymentOverdue;
    if (e2 || i2.isExternallyBilled || !n2 || !r2 || !s2) return null;
    let { isCurrentUserBillingAdmin: o2, billingAdminDisplayName: l2, updateYourBillingInfoOnClick: d2, updateYourBillingInfoHref: u2 } = i2, c2 = H.H[r2].name, x2 = (0, H.b)(r2), { expirationTime: m2, id: p2, collectionMethod: f2 } = n2, b2 = (0, y.D)(m2), O2 = (0, X.W)(n2.workspace?.id);
    if ("send_invoice" === f2) return (0, t.jsx)(eg, { definition: { key: `payment-overdue-invoicing-${p2}`, header: (0, t.jsx)(P.O, { id: "GMHtj6", values: { GAMMA_PROPER_NOUN: N.Wk, productName: c2 } }), text: (0, t.jsxs)(t.Fragment, { children: [x2, " ", (0, t.jsx)(P.O, { id: "SCJNUk", values: { expirationFormatted: b2, GAMMA_SUCCESS_EMAIL_ADDRESS: N.sr }, components: { 0: (0, t.jsx)(_.f, { href: `mailto:${N.sr}`, textDecoration: "underline" }) } })] }), ttlInSeconds: 86400 } });
    if (i2.isSalesAssisted) return (0, t.jsx)(eg, { definition: { key: `payment-overdue-sales-assisted-${p2}`, header: (0, t.jsx)(P.O, { id: "Lac1Vj", values: { GAMMA_PROPER_NOUN: N.Wk, productName: c2 } }), text: (0, t.jsxs)(t.Fragment, { children: [x2, " ", (0, t.jsx)(P.O, { id: "3M7RDx", values: { GAMMA_PROPER_NOUN: N.Wk, GAMMA_SUCCESS_EMAIL_ADDRESS: N.sr, expirationFormatted: b2 }, components: { 0: (0, t.jsx)(_.f, { href: `mailto:${N.sr}`, textDecoration: "underline" }) } })] }), ttlInSeconds: 86400 } });
    let h2 = n2.managedByUser, j2 = O2 && (o2 || !h2 && a2) ? (0, t.jsx)(P.O, { id: "velw1T", values: { expirationFormatted: b2, GAMMA_PROPER_NOUN: N.Wk, productName: c2 }, components: { 0: (0, t.jsx)(_.f, { href: o2 ? u2 : O2, onClick: o2 ? d2 : void 0, isExternal: true, textDecoration: "underline" }) } }) : h2 ? (0, t.jsx)(P.O, { id: "WibENx", values: { billingAdminDisplayName: l2, expirationFormatted: b2, GAMMA_PROPER_NOUN: N.Wk, productName: c2 }, components: { 0: (0, t.jsx)("b", {}) } }) : (0, t.jsx)(P.O, { id: "YxDlT7", values: { expirationFormatted: b2, GAMMA_PROPER_NOUN: N.Wk, productName: c2 }, components: { 0: (0, t.jsx)("b", {}) } });
    return (0, t.jsx)(eg, { definition: { key: `payment-overdue-${p2}`, header: (0, t.jsx)(P.O, { id: "Lac1Vj", values: { GAMMA_PROPER_NOUN: N.Wk, productName: c2 } }), text: (0, t.jsxs)(t.Fragment, { children: [x2, " ", j2] }), buttonText: o2 ? (0, t.jsx)(P.O, { id: "WLvqZR" }) : void 0, buttonLink: u2, buttonOnClick: d2, ttlInSeconds: 86400 } });
  }, key: "payment-overdue-butterbar" }, { Component: () => {
    let { subscription: e2, openUpsellModal: i2 } = (0, B.l)();
    if (!e2) return null;
    let { status: n2, expirationTime: r2, id: a2 } = e2;
    if (!(/* @__PURE__ */ new Date() > (0, D.f)(r2) && /* @__PURE__ */ new Date() < (0, R.f)((0, D.f)(r2), { days: 10 }))) return null;
    let s2 = !(0, $.H)(e2) && ("unpaid" === n2 || "past_due" === n2), o2 = () => i2({ segmentEvent: U.o.GAMMA_PRO_UPSELL_SUBSCRIPTION_EXPIRED_BUTTERBAR, upsellLocation: "subscriptionExpiredButterbar", targetFeature: null }), l2 = (0, t.jsx)(_.f, { onClick: o2, isExternal: true, textDecoration: "underline", children: (0, t.jsx)(P.O, { id: "mj68q_" }) });
    return (0, t.jsx)(eg, { definition: { key: `subscription-expired-${a2}`, header: (0, t.jsx)(P.O, { id: "0hHZEf", values: { GAMMA_PROPER_NOUN: N.Wk } }), text: (0, t.jsxs)(t.Fragment, { children: [s2 ? (0, t.jsx)(P.O, { id: "QdgXJv" }) : "", " ", l2] }), buttonText: (0, t.jsx)(P.O, { id: "kwkhPe" }), buttonOnClick: o2 } });
  }, key: "subscription-expired-butterbar" }, { Component: () => {
    var e2, i2, n2, r2;
    let a2 = (0, A.useRouter)(), s2 = (0, W.X)(), { subscription: o2 } = (0, B.l)(), { isCurrentUserBillingAdmin: l2, updateYourBillingInfoHref: d2, updateYourBillingInfoOnClick: u2 } = (0, Q.f)(), c2 = a2.pathname;
    if ("/" !== c2 && !c2.startsWith("/settings") && !c2.startsWith("/brand") && !c2.startsWith("/skills") || !s2 || !o2?.lastUpdateAttempt) return null;
    let x2 = o2.lastUpdateAttempt, m2 = (function(e3) {
      var t2;
      if ((0, J.O)({ lastUpdateAttempt: e3 }) && e3.expirationTime && /* @__PURE__ */ new Date() < (0, D.f)(e3.expirationTime)) return "pending";
      if ((0, J.u)(e3) && (t2 = e3.resolvedTime) && 24 > (0, z.f)(/* @__PURE__ */ new Date(), (0, D.f)(t2))) {
        if ((0, J.R)({ lastUpdateAttempt: e3 })) return "failed";
        if ((0, J.E)({ lastUpdateAttempt: e3 })) return "success";
      }
      return null;
    })(x2);
    if (!m2) return null;
    let p2 = (0, J.e)(x2), f2 = (0, H.d)(x2.targetProductPrice?.product?.key), b2 = (0, J.M)(x2);
    if ("success" === m2) return "upgrade" === p2 ? (0, t.jsx)(eg, { definition: { key: `subscription-update-attempt-${x2.id}-${m2}`, header: (0, t.jsx)(P.O, { id: "TdK8K0", values: { planName: f2 } }), text: (0, t.jsx)(P.O, { id: "TjAz0q" }), colorScheme: "green", variant: "subtle", ttlInSeconds: Y } }) : b2 <= 0 ? null : (0, t.jsx)(eg, { definition: { key: `subscription-update-attempt-${x2.id}-${m2}`, header: (0, t.jsx)(P.O, { id: "0_g755", values: { addedSeats: b2 } }), text: (0, t.jsx)(P.O, { id: "oZnXvP", values: { addedSeats: b2 } }), buttonText: (0, t.jsx)(P.O, { id: "7atO7I" }), buttonLink: "/settings/members", colorScheme: "green", variant: "subtle", ttlInSeconds: Y } });
    return (0, t.jsx)(eg, { definition: { key: `subscription-update-attempt-${x2.id}-${m2}`, header: (e2 = m2, i2 = p2, n2 = f2, r2 = b2, "pending" === e2 ? "upgrade" === i2 ? (0, t.jsx)(P.O, { id: "b-Z_C5", values: { planName: n2 } }) : (0, t.jsx)(P.O, { id: "vmNi2q", values: { addedSeats: r2 } }) : "upgrade" === i2 ? (0, t.jsx)(P.O, { id: "nuIYLG", values: { planName: n2 } }) : (0, t.jsx)(P.O, { id: "SilaUI", values: { addedSeats: r2 } })), text: (0, t.jsx)(Z.f, { lastUpdateAttempt: x2, updateType: p2 }), buttonText: l2 ? (0, t.jsx)(P.O, { id: "WLvqZR" }) : void 0, buttonLink: l2 ? d2 : void 0, buttonOnClick: l2 ? u2 : void 0, ttlInSeconds: Y } });
  }, key: "subscription-update-attempt-butterbar" }, { Component: () => {
    let { user: e2 } = (0, T.G)(), { subscription: i2 } = (0, B.l)(), { latestPurchaseTime: n2, latestPurchaseStatus: r2 } = (0, E.f)(i2?.workspaceId);
    if ("failed" !== r2) return null;
    let a2 = (0, y.C)(n2, "PPp"), s2 = (0, X.W)(i2?.workspace?.id), o2 = i2?.managedByUser?.id === e2?.id, { email: l2, displayName: d2 } = i2?.managedByUser || {}, u2 = s2 && (o2 || !i2?.managedByUser) ? (0, t.jsx)(P.O, { id: "xcMblF", values: { lastCreditsPurchaseFormatted: a2 }, components: { 0: (0, t.jsx)("strong", {}) } }) : (0, t.jsx)(P.O, { id: "JTxmr1", values: { lastCreditsPurchaseFormatted: a2, managedByUserDisplayName: d2, managedByUserEmail: l2 }, components: { 0: (0, t.jsx)("strong", {}), 1: (0, t.jsx)("strong", {}) } });
    return (0, t.jsx)(eg, { definition: { key: `credits-auto-recharge-failed-${i2?.workspaceId}`, header: (0, t.jsx)(P.O, { id: "MBzc5N" }), text: u2, buttonText: o2 ? (0, t.jsx)(P.O, { id: "WLvqZR" }) : void 0, buttonLink: s2, ttlInSeconds: 86400 } });
  }, key: "credits-auto-recharge-failed-butterbar" }, { Component: () => {
    let { user: e2 } = (0, T.G)(), { subscription: i2, product: n2 } = (0, B.l)(), r2 = (0, C.S)("reactivateSubscription"), a2 = (0, W.X)(), s2 = (0, K.f)();
    if (!i2 || !n2 || !s2) return null;
    let { expirationTime: o2, id: l2, cancellationRequestedTime: d2 } = i2;
    if (r2 || (0, $.H)(i2)) return (0, t.jsx)(eg, { definition: { key: `subscription-ending-soon-${l2}-${d2}`, ttlInSeconds: 86400, colorScheme: "orange", variant: "subtle", icon: s2.icon, header: s2.header, text: s2.text, buttonText: s2.button?.label, buttonOnClick: s2.button?.onClick, buttonProps: s2.button ? { borderRadius: "full", isDisabled: s2.button.isDisabled } : void 0 } });
    let u2 = (0, H.b)(n2), c2 = H.H[n2].name, x2 = (0, y.D)(o2), m2 = i2?.managedByUser?.id === e2?.id, p2 = (0, X.W)(i2?.workspace?.id), f2 = i2.managedByUser?.displayName, b2 = i2.managedByUser?.email, O2 = i2.managedByUser, h2 = m2 || !O2 && a2, j2 = h2 ? (0, t.jsx)(P.O, { id: "qP91-f", values: { expirationFormatted: x2, GAMMA_PROPER_NOUN: N.Wk, productName: c2 }, components: { 0: (0, t.jsx)(_.f, { href: p2, isExternal: true, textDecoration: "underline" }) } }) : O2 ? (0, t.jsx)(P.O, { id: "i1a-s4", values: { billingAdminName: f2, billingAdminEmail: b2, expirationFormatted: x2, GAMMA_PROPER_NOUN: N.Wk, productName: c2 }, components: { 0: (0, t.jsx)("b", {}), 1: (0, t.jsx)("b", {}) } }) : (0, t.jsx)(P.O, { id: "oN4rqZ", values: { expirationFormatted: x2, GAMMA_PROPER_NOUN: N.Wk, productName: c2 }, components: { 0: (0, t.jsx)("b", {}) } });
    return (0, t.jsx)(eg, { definition: { key: `subscription-ending-soon-${l2}`, ttlInSeconds: 86400, header: (0, t.jsx)(P.O, { id: "66dedh", values: { GAMMA_PROPER_NOUN: N.Wk, productName: c2 } }), text: (0, t.jsxs)(t.Fragment, { children: [u2, " ", j2] }), buttonText: h2 ? (0, t.jsx)(P.O, { id: "3jHA5d" }) : void 0, buttonLink: h2 ? p2 : void 0 } });
  }, key: "upcoming-cancellation-butterbar" }, { Component: () => {
    let e2 = eh(), i2 = (0, C.S)("workspaceAnnouncementButterbar");
    if (!i2.enabled || i2.dashboardOnly && "inline" !== e2) return null;
    let { key: n2, header: r2, text: a2, buttonText: s2, buttonLink: o2, colorScheme: l2, backgroundColor: d2, textColor: u2, dismissForDays: c2, expiresAt: x2 } = i2;
    if (x2) {
      let e3 = new Date(x2);
      if (isNaN(e3.getTime()) || /* @__PURE__ */ new Date() > e3) return null;
    }
    return (0, t.jsx)(eg, { definition: { key: n2, header: r2, text: a2, buttonText: s2, buttonLink: o2, colorScheme: l2, backgroundColor: d2, textColor: u2, ttlInSeconds: c2 ? 86400 * c2 : void 0 } });
  }, key: "workspace-announcement-butterbar" }, { Component: () => {
    let e2 = (0, A.useRouter)(), { subscription: i2, product: n2, openCancelDowngradeModal: r2 } = (0, B.l)(), a2 = (0, G.f)(), s2 = (0, M.T)(), o2 = (0, W.X)(), [l2, d2] = (0, v.j)("downgradeBannerDismissed", {});
    if ("/" !== e2.pathname && !e2.pathname.startsWith("/brand") && !e2.pathname.startsWith("/skills") || !i2 || !n2) return null;
    let u2 = (0, I.S)(i2);
    if (!u2) return null;
    let c2 = `${i2.id}.${u2.id}`, x2 = Date.now();
    if ((l2[c2] ?? 0) > x2) return null;
    let m2 = i2.products?.[0]?.productPrice?.frequencyUnit;
    if (!m2) return null;
    let p2 = H.H[n2].name, f2 = H.H[u2.targetProductKey].name, b2 = (0, y.C)(u2.effectiveDate, "PPP"), O2 = m2 === w.nJ.Year ? (0, t.jsx)(P.O, { id: "QfxK6f" }) : (0, t.jsx)(P.O, { id: "oYst6O" }), h2 = n2 === u2.targetProductKey, j2 = (0, $.H)(i2), g2 = o2 && !j2;
    return (0, t.jsx)(ev, { colorScheme: "yellow", variant: "subtle", header: h2 ? (0, t.jsx)(P.O, { id: "Zg6QeO", values: { formattedDate: b2 } }) : (0, t.jsx)(P.O, { id: "ZhX9sE", values: { targetPlanName: f2, formattedDate: b2 } }), text: (0, t.jsxs)(t.Fragment, { children: [h2 ? (0, t.jsx)(P.O, { id: "E6Xqa0", values: { currentPlanName: p2 } }) : (0, t.jsx)(P.O, { id: "wb-pVj", values: { currentPlanName: p2 } }), o2 && j2 && (0, t.jsxs)(t.Fragment, { children: [" ", (0, t.jsx)(F.f, { billingProvider: i2.billingProvider, planName: p2, interval: O2 })] })] }), buttonText: g2 ? (0, t.jsx)(P.O, { id: "78r4xP", values: { currentPlanName: p2, interval: O2 } }) : void 0, buttonOnClick: g2 ? () => r2({ source: "home_banner" }) : void 0, buttonProps: g2 ? L.D : void 0, onClose: () => {
      let e3 = {};
      for (let [t2, i3] of Object.entries(l2)) i3 > x2 && (e3[t2] = i3);
      e3[c2] = x2 + 6048e5, d2(e3), s2?.track(U.o.DOWNGRADE_BANNER_DISMISSED, { ...(0, I.f)(a2, i2) });
    } });
  }, key: "scheduled-downgrade-butterbar" }, { Component: () => {
    let e2 = eh(), i2 = (0, C.S)("consolidationNoticeButterbar") && "inline" === e2, { currentWorkspace: n2 } = (0, T.G)(), r2 = n2?.id, { data: a2 } = (0, ec.Xo)({ variables: { id: r2 ?? "" }, skip: !i2 || !r2, fetchPolicy: "cache-and-network" }), s2 = a2?.workspace?.consolidationNotice;
    return i2 && s2 ? (0, t.jsx)(ex, { notice: s2 }) : null;
  }, key: "consolidation-notice-butterbar" }, { key: "tablet-browser-warning", header: (0, t.jsx)(P.O, { id: "JAtlMu", values: { GAMMA_PROPER_NOUN: N.Wk } }), text: (0, t.jsx)(P.O, { id: "9JlCFS", values: { GAMMA_PROPER_NOUN: N.Wk } }), conditions: () => (0, O.x)() && !(0, ed.Q)(), dismissKey: eu.f.lastDismissedPreferredBrowserMessage }, { key: "desktop-browser-warning", header: (0, t.jsx)(P.O, { id: "3S0-Wy", values: { GAMMA_PROPER_NOUN: N.Wk } }), text: (0, t.jsx)(P.O, { id: "Tf7VpJ" }), conditions: () => eb() && (0, O.b)() && !(0, ed.Q)(), dismissKey: eu.f.lastDismissedPreferredBrowserMessage }, { Component: () => {
    let { user: e2 } = (0, T.G)(), { ssoSettings: i2 } = e2 || {}, n2 = i2?.ssoContactEmail || "", r2 = i2?.workspaceName, a2 = i2?.workspaceCaptureDate ? (0, y.C)(i2.workspaceCaptureDate, "PPP") : "", s2 = i2?.domainCaptureDate, o2 = i2?.workspaceCaptureDate;
    if (s2 && o2 && s2 <= o2) return null;
    let l2 = { key: "sso-workspace-capture-warning", colorScheme: "blue", variant: "subtle", header: r2 ? (0, t.jsx)(P.O, { id: "N-ds7K", values: { workspaceName: r2 } }) : (0, t.jsx)(P.O, { id: "Xl-Bg9" }), text: n2 ? (0, t.jsx)(P.O, { id: "GUL7ul", values: { GAMMA_PROPER_NOUN: N.Wk, captureDate: a2, contactEmail: n2 }, components: { 0: (0, t.jsx)(_.f, { color: "blue.500", textDecoration: "underline", href: `mailto:${n2}` }), 1: (0, t.jsx)(_.f, { href: ep.D.SSO_END_USER_GUIDE, target: "_blank", rel: "noopener noreferrer", color: "blue.500", textDecoration: "underline" }) } }) : (0, t.jsx)(P.O, { id: "WTRY5K", values: { GAMMA_PROPER_NOUN: N.Wk, captureDate: a2 }, components: { 0: (0, t.jsx)(_.f, { href: ep.D.SSO_END_USER_GUIDE, target: "_blank", rel: "noopener noreferrer", color: "blue.500", textDecoration: "underline" }) } }), conditions: () => e2?.ssoSettings?.workspaceCaptureDate != null && e2?.authProvider !== "SSO", dismissKey: eu.f.lastDismissedSSOWorkspaceCaptureWarning };
    return (0, t.jsx)(eg, { definition: l2 });
  }, key: "sso-workspace-capture-warning", dismissKey: eu.f.lastDismissedSSOWorkspaceCaptureWarning }, { Component: () => {
    let { user: e2 } = (0, T.G)(), { ssoSettings: i2 } = e2 || {}, n2 = i2?.ssoContactEmail || "", r2 = i2?.domainCaptureDate ? (0, y.C)(i2.domainCaptureDate, "PPP") : "", a2 = i2?.domainCaptureDate, s2 = i2?.workspaceCaptureDate;
    if (a2 && s2 && s2 < a2) return null;
    let o2 = { key: "sso-domain-capture-warning", colorScheme: "blue", variant: "subtle", header: (0, t.jsx)(P.O, { id: "oX36Q2" }), text: n2 ? (0, t.jsx)(P.O, { id: "XrR3rJ", values: { GAMMA_PROPER_NOUN: N.Wk, captureDate: r2, contactEmail: n2 }, components: { 0: (0, t.jsx)(_.f, { color: "blue.500", textDecoration: "underline", href: `mailto:${n2}` }), 1: (0, t.jsx)(_.f, { href: ep.D.SSO_END_USER_GUIDE, target: "_blank", rel: "noopener noreferrer", color: "blue.500", textDecoration: "underline" }) } }) : (0, t.jsx)(P.O, { id: "AxXR_d", values: { GAMMA_PROPER_NOUN: N.Wk, captureDate: r2 }, components: { 0: (0, t.jsx)(_.f, { href: ep.D.SSO_END_USER_GUIDE, target: "_blank", rel: "noopener noreferrer", color: "blue.500", textDecoration: "underline" }) } }), conditions: () => e2?.ssoSettings?.domainCaptureDate != null && e2?.authProvider !== "SSO", dismissKey: eu.f.lastDismissedSSODomainCaptureWarning };
    return (0, t.jsx)(eg, { definition: o2 });
  }, key: "sso-domain-capture-warning", dismissKey: eu.f.lastDismissedSSODomainCaptureWarning }, { Component: () => {
    let e2 = (0, en.f)(), i2 = (0, C.S)("productDiscountBanner"), { i18n: n2 } = (0, P.z)(), { subscription: r2, openUpsellModal: a2 } = (0, B.l)(), { currentWorkspace: s2 } = (0, T.G)(), o2 = (0, M.T)(), l2 = eh(), d2 = (0, p.i)(), { setText: u2, fits: c2 } = ((e3, t2, i3) => {
      let [n3, r3] = (0, m.useState)(null), [a3, s3] = (0, m.useState)(false);
      return (0, m.useLayoutEffect)(() => {
        let t3 = n3?.closest('[role="alert"]');
        if (!n3 || !t3) return;
        let i4 = () => {
          let i5 = t3.getBoundingClientRect(), r5 = n3.getBoundingClientRect(), a4 = 7 * parseFloat(getComputedStyle(document.documentElement).fontSize) + 3 * i5.height * ei.f.width / ei.f.height;
          s3((e3 ? r5.left - i5.left : i5.right - r5.right) >= a4 + 16);
        };
        if (i4(), "u" < typeof ResizeObserver) return;
        let r4 = new ResizeObserver(i4);
        return r4.observe(t3), () => r4.disconnect();
      }, [n3, e3, t2, i3]), { setText: r3, fits: a3 };
    })(d2, i2, n2.locale), x2 = ((e3) => {
      let [, t2] = (0, m.useState)(0), i3 = es.safeParse(e3), n3 = i3.success ? Date.parse(i3.data) : 0 / 0, r3 = Date.now() >= n3;
      return (0, m.useEffect)(() => {
        let e4;
        if (!Number.isFinite(n3) || r3) return;
        let i4 = () => {
          clearTimeout(e4);
          let r4 = n3 - Date.now();
          r4 <= 0 ? t2((e5) => e5 + 1) : e4 = setTimeout(i4, Math.min(r4, 6e4));
        };
        return i4(), document.addEventListener("visibilitychange", i4), window.addEventListener("focus", i4), () => {
          clearTimeout(e4), document.removeEventListener("visibilitychange", i4), window.removeEventListener("focus", i4);
        };
      }, [n3, r3]), r3;
    })(e2 && "inline" === l2 ? i2.hideAt : void 0);
    if (!e2 || "inline" !== l2 || x2) return null;
    let { discountPercent: f2, couponId: b2 } = e2, { displayEndDate: O2 } = i2, h2 = ea.safeParse(O2), j2 = h2.success ? n2.date(new Date(h2.data), { month: "long", day: "numeric", timeZone: "UTC" }) : null, v2 = eo(i2.badgeText), g2 = eo(i2.bodyText), k2 = { discountPercent: f2, couponId: b2 }, S2 = (e3) => o2?.track(e3, { ...(0, I.f)(s2, r2), ...k2 });
    return (0, t.jsx)(eg, { definition: { key: `product-discount-${b2}`, backgroundColor: c2 ? `url(${ei.f.src}) ${d2 ? "left" : "right"} 7rem top 30% / auto 300% no-repeat, ${er}` : er, textColor: "white", icon: (0, t.jsx)(V.E, { variant: "outline", borderRadius: "full", color: "white", bg: "whiteAlpha.200", boxShadow: "inset 0 0 0 1px var(--chakra-colors-whiteAlpha-500)", textTransform: "uppercase", letterSpacing: "wide", children: v2 ?? (0, t.jsx)(P.O, { id: "wTzlQn" }) }), header: (0, t.jsxs)(ee.f, { as: "span", fontWeight: "medium", children: [(0, t.jsx)(el, { onShown: () => S2(U.o.PRODUCT_DISCOUNT_BUTTERBAR_SHOWN) }), (0, t.jsx)(P.O, { id: "4kIlyk", values: { discountPercent: f2 } })] }), text: (0, t.jsx)(ee.f, { as: "span", color: "whiteAlpha.800", ref: u2, children: g2 ?? (j2 ? (0, t.jsx)(P.O, { id: "KZupwN", values: { PLUS_PROPER_NOUN: N.cb, PRO_PROPER_NOUN: N.l, ULTRA_PROPER_NOUN: N.I0, endDate: j2 } }) : (0, t.jsx)(P.O, { id: "HkmszX", values: { PLUS_PROPER_NOUN: N.cb, PRO_PROPER_NOUN: N.l, ULTRA_PROPER_NOUN: N.I0 } })) }), buttonText: (0, t.jsx)(P.O, { id: "CwbBhP", values: { discountPercent: f2 } }), buttonProps: { bg: "white", color: "gray.900", borderRadius: "full", _hover: { bg: "whiteAlpha.900" } }, closeButtonProps: { bg: "blackAlpha.600", color: "white", borderRadius: "full", _hover: { bg: "blackAlpha.700" } }, buttonOnClick: () => a2({ segmentEvent: U.o.GAMMA_PRO_UPSELL_PRODUCT_DISCOUNT_BUTTERBAR, upsellLocation: "productDiscountButterbar", targetFeature: null, eventProperties: k2 }), onClose: () => S2(U.o.PRODUCT_DISCOUNT_BUTTERBAR_DISMISSED) } });
  }, key: "product-discount-butterbar" }], eb = () => (0, O.N)() || !(0, O.o)() && !(0, O.G)() && !(0, O.L)(), eO = (0, m.createContext)("static"), eh = () => (0, m.useContext)(eO), ej = ({ isViewOnly: e2, inline: i2 = false }) => {
    let n2 = (0, j.Q)(), r2 = (0, f.g)(b.tK);
    if (e2 || !n2 || (0, O._)() || h.K || (0, g.F)() || r2) return null;
    let a2 = (0, t.jsx)(eO.Provider, { value: i2 ? "inline" : "floating", children: (0, t.jsx)(o.f, { "data-testid": "butterbar", direction: "column", sx: { "> *:not(:first-child)": { display: "none" } }, ...i2 ? { width: "100%", flexShrink: 0 } : { top: 2, pos: "absolute", zIndex: "toast" }, children: ef.map((e3) => "Component" in e3 ? (0, t.jsx)(e3.Component, {}, e3.key) : (0, t.jsx)(eg, { definition: e3 }, e3.key)) }) });
    return i2 ? a2 : (0, t.jsx)(l.f, { children: a2 });
  }, ev = ({ colorScheme: e2 = "orange", variant: l2 = "solid", backgroundColor: m2, textColor: f2, header: b2, text: O2, buttonText: h2, buttonLink: j2, buttonOnClick: v2, buttonProps: g2, closeButtonProps: k2, icon: P2, layout: S2, onClose: N2 }) => {
    let _2 = (0, p.i)(), R2 = eh(), D2 = S2 ?? R2, A2 = "inline" === D2, w2 = h2 && (j2 || v2), E2 = v2 || (j2 ? () => window.open(j2, "_blank") : void 0), C2 = j2 && !v2 ? (0, t.jsx)(x.f, { size: "sm", icon: c.MR, fixedWidth: true }) : void 0, y2 = A2 ? { width: "100%", borderRadius: 0, flexDirection: "row", alignItems: "center" } : { boxShadow: "lg", width: { base: "calc(100% - 1rem)", lg: "min(60vw, 1000px)" }, flexDirection: { base: "column", lg: "row" }, alignItems: { base: "flex-start", lg: "center" }, ..."floating" === D2 ? { position: "fixed", insetStart: "50%", transform: `translateX(${_2 ? "50%" : "-50%"})` } : {} }, U2 = A2 ? (0, t.jsxs)(u.b, { spacingX: 2, spacingY: 0, flex: 1, align: "center", children: [(0, t.jsx)(u.Z, { children: (0, t.jsx)(r.f, { children: b2 }) }), (0, t.jsx)(u.Z, { flex: "1 1 auto", minW: 0, children: (0, t.jsx)(n.f, { lineHeight: "base", fontSize: "xs", children: O2 }) })] }) : (0, t.jsxs)(d.f, { spacing: 0, flex: 1, pe: { base: 12, lg: 0 }, children: [(0, t.jsx)(r.f, { children: b2 }), (0, t.jsx)(n.f, { lineHeight: "base", fontSize: "xs", children: O2 })] });
    return (0, t.jsxs)(i.f, { gap: 2, colorScheme: e2, variant: l2, ...m2 && { bg: m2 }, ...f2 && { color: f2 }, ...y2, children: [P2 && (0, t.jsx)(o.f, { flexShrink: 0, children: P2 }), U2, w2 && (0, t.jsx)(a.f, { ...g2, flexShrink: 0, variant: "plain", size: "xs", rightIcon: C2, onClick: E2, children: h2 }), N2 && (0, t.jsx)(o.f, { ...A2 ? { alignSelf: "center" } : { alignSelf: "flex-start", position: { base: "absolute", lg: "static" }, insetEnd: 4, top: 4 }, children: (0, t.jsx)(s.f, { size: "sm", onClick: N2, colorScheme: "subtle" === l2 ? e2 : "whiteAlpha", ...f2 && { color: f2 }, ...k2 }) })] });
  }, eg = ({ definition: e2 }) => {
    let { key: i2, dismissKey: n2 = `butterbar-dismiss-${i2}`, conditions: r2, ttlInSeconds: a2, header: s2, text: o2, buttonText: l2, buttonLink: d2, buttonOnClick: u2, buttonProps: c2, closeButtonProps: x2, colorScheme: p2, variant: f2, backgroundColor: b2, textColor: O2, icon: h2, onClose: j2 } = e2, [g2, P2] = (0, v.j)(n2, false);
    return ((0, m.useEffect)(() => {
      !(a2 && g2) || (/* @__PURE__ */ new Date()).getTime() - new Date(g2).getTime() > 1e3 * a2 && k.m.removeItem(n2);
    }, [n2, g2, a2]), r2 && !r2() || g2) ? null : (0, t.jsx)(ev, { colorScheme: p2, variant: f2, backgroundColor: b2, textColor: O2, header: s2, text: o2, buttonText: l2, buttonLink: d2, buttonOnClick: u2, buttonProps: c2, closeButtonProps: x2, icon: h2, onClose: () => {
      P2(String(/* @__PURE__ */ new Date())), j2?.();
    } });
  };
}, 120398, (e) => {
  "use strict";
  e.s(["f", () => s]);
  var t = e.i(391398), i = e.i(358280), n = e.i(985390);
  e.i(144786);
  var r = e.i(849187), a = e.i(576897);
  let s = () => "NORMAL" === (0, r.S)("openAiStatus") ? null : (0, t.jsx)(n.M, { definition: { key: "ai-service-status", header: (0, t.jsx)(i.O, { id: "1Agl06" }), text: (0, t.jsx)(i.O, { id: "cCl6WD" }), ttlInSeconds: 86400, conditions: () => (0, a.g)(window.location.pathname) } });
}, 944445, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = (0, e.i(124896).$)(() => ({ count: 0 }));
  e.s(["$", 0, () => {
    (0, t.useEffect)(() => (i.setState((e2) => ({ count: e2.count + 1 })), () => {
      i.setState((e2) => ({ count: e2.count - 1 }));
    }), []);
  }, "q", 0, () => i((e2) => e2.count > 0)]);
}, 836202, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(358280);
  e.i(185340);
  var n = e.i(976154), r = e.i(103104);
  e.s(["f", 0, ({ billingProvider: e2, planName: a, interval: s }) => e2 === n.mQ.AppStore ? (0, t.jsx)(i.O, { id: "_fbIag", values: { planName: a, interval: s, GAMMA_PROPER_NOUN: r.Wk } }) : (0, t.jsx)(i.O, { id: "v7dChy", values: { planName: a, interval: s, GAMMA_PROPER_NOUN: r.Wk } })]);
}, 522495, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(887527), n = e.i(524473), r = e.i(541075), a = e.i(358280), s = e.i(817434), o = e.i(523986);
  e.i(185340);
  var l = e.i(976154);
  e.i(144786);
  var d = e.i(849187), u = e.i(103104), c = e.i(601583), x = e.i(493735);
  e.i(832019);
  var m = e.i(736386), p = e.i(266221), f = e.i(601628);
  e.s(["f", 0, () => {
    let { subscription: e2, product: b } = (0, m.l)(), { handleReactivate: O, canReactivate: h, isReactivating: j, reactivateSubscriptionExplanation: v } = (0, f.f)(), g = (0, d.S)("reactivateSubscription");
    if (!e2 || !b) return null;
    let { status: k, expirationTime: P, cancellationRequestedTime: S } = e2;
    if (!(k !== l.w.Canceled && S && /* @__PURE__ */ new Date() < (0, o.f)(P))) return null;
    let N = /* @__PURE__ */ new Date() > (0, s.f)((0, o.f)(P), { days: -7 }), _ = x.H[b].name, R = (0, c.D)(P), D = !!(0, p.H)(e2), A = h && g && !D;
    return { isEndingSoon: N, icon: (0, t.jsx)(r.f, { icon: n.nA, color: "var(--chakra-colors-red-500)" }), header: (0, t.jsx)(i.f, { as: "span", color: "red.600", children: (0, t.jsx)(a.O, { id: "RD7VsB", values: { productName: _, expirationFormatted: R } }) }), text: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(a.O, { id: "5HghID", values: { productName: _ } }), D && (0, t.jsxs)(t.Fragment, { children: [" ", (0, t.jsx)(a.O, { id: "KGf1_L", values: { GAMMA_PROPER_NOUN: u.Wk } })] }), !A && !D && (0, t.jsxs)(t.Fragment, { children: [" ", v] })] }), button: A ? { label: j ? (0, t.jsx)(a.O, { id: "DpJOvy" }) : (0, t.jsx)(a.O, { id: "6wWAbz", values: { productName: _ } }), onClick: O, isDisabled: j } : void 0 };
  }]);
}]);
