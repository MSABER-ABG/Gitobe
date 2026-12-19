;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "71dafb86-0cae-9031-a056-a12ac4f76615");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 579140, (e, i, t) => {
  let s = "/docs/[docId]";
  (window.__NEXT_P = window.__NEXT_P || []).push([s, () => e.r(108323)]), i.hot && i.hot.dispose(function() {
    window.__NEXT_P.push([s]);
  });
}, 274363, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(613616), s = e.i(985390), r = e.i(350807);
  let n = ({ children: e2, withFooter: n2, isViewOnly: a }) => (0, i.jsxs)(t.f, { direction: "column", width: "100%", height: "100%", minHeight: "var(--100vh)", bgColor: "gray.50", color: "gray.700", sx: { "@media print": { backgroundColor: "transparent !important" } }, children: [!(0, r.v)() && (0, i.jsx)(s.d, { isViewOnly: a }), (0, i.jsx)(t.f, { zIndex: "1", id: "main", flex: "1", justifyContent: "center", alignItems: "center", direction: "column", position: "relative", children: e2 }), n2 && (0, i.jsxs)(t.f, { fontSize: "12px", color: "gray.400", pb: 8, id: "footer", justifyContent: "center", children: ["\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Gamma Tech, Inc."] })] });
  e.s(["f", 0, function(e2, t2 = { withFooter: false, isViewOnly: false }) {
    let { withFooter: s2, isViewOnly: r2 } = t2, a = (t3) => (0, i.jsx)(n, { withFooter: s2, isViewOnly: r2, children: (0, i.jsx)(e2, { ...t3 }) });
    return "getInitialProps" in e2 && (a.getInitialProps = e2.getInitialProps), a;
  }]);
}, 121763, (e) => {
  "use strict";
  e.i(274363), e.i(930408), e.s([]);
}, 930408, 375383, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(613616), s = e.i(877763);
  e.i(828525);
  var r = e.i(62927), n = function(e2) {
    if (!e2) return false;
    var i2 = e2.split("-")[0].toLowerCase();
    return !!["en", "es", "fr", "it", "de", "pt", "nl", "sv", "no", "da", "fi", "pl", "cs", "sk", "hu", "ro", "hr", "sl", "et", "lv", "lt", "ca", "gl", "eu", "is", "fo", "lb", "sq", "mt", "qu", "gn", "ay", "sw", "ha", "yo", "ig", "rw", "mg", "so", "ny", "id", "ms", "tl", "vi", "eo", "io", "tr", "az", "uz", "af", "cy"].includes(i2) || !["ru", "uk", "be", "bg", "mk", "sr", "kk", "ky", "tg", "mn", "ar", "fa", "ur", "ps", "sd", "zh", "ja", "ko", "hi", "bn", "pa", "gu", "or", "ta", "te", "kn", "ml", "si", "th", "lo", "km", "my", "he", "yi", "am", "ti", "ka", "hy", "el", "iu"].includes(i2);
  }, a = e.i(837373), l = e.i(748293), o = e.i(564375), d = e.i(96347), c = e.i(408122), u = e.i(203828), p = e.i(502247), h = e.i(816350);
  let m = ["/marketing/[locale]", "/marketing/[locale]/formats-first", "/marketing/[locale]/pricing", "/marketing/[locale]/pricing/teams"];
  var f = e.i(458454), x = { home: { path: "/", localizedUrl: true, site: "client" }, pricing: { path: "/pricing", localizedUrl: true, site: "client" }, login: { path: "/signin", localizedUrl: false, site: "client" }, signup: { path: "/signup", localizedUrl: false, site: "client" }, terms: { path: "/terms", localizedUrl: false, site: "client" }, privacy: { path: "/privacy", localizedUrl: false, site: "client" }, cookieNotice: { path: "/cookie-notice", localizedUrl: false, site: "client" }, templates: { path: "/templates", localizedUrl: false, site: "client" }, inspiration: { path: "/inspiration", localizedUrl: false, site: "client" }, acceptableUsePolicy: { path: "/acceptable-use-policy", localizedUrl: false, site: "client" }, legal: { path: "/legal", localizedUrl: false, site: "client" }, dpa: { path: "/dpa", localizedUrl: false, site: "client" }, subprocessors: { path: "/subprocessors", localizedUrl: false, site: "client" }, thirdPartyTerms: { path: "/third-party-terms", localizedUrl: false, site: "client" }, insights: { path: "/insights", localizedUrl: true, site: "marketing" }, integrations: { path: "/integrations", localizedUrl: true, site: "marketing" }, explore: { path: "/explore", localizedUrl: true, site: "marketing" }, productsPresentations: { path: "/products/presentations", localizedUrl: true, site: "marketing" }, productsWebsites: { path: "/products/websites", localizedUrl: true, site: "marketing" }, productsSocialMedia: { path: "/products/social-media", localizedUrl: true, site: "marketing" }, productsDocuments: { path: "/products/documents", localizedUrl: true, site: "marketing" }, productsAPI: { path: "/products/api", localizedUrl: true, site: "marketing" }, solutionsConsultants: { path: "/solutions/consultants", localizedUrl: true, site: "marketing" }, solutionsMarketing: { path: "/solutions/marketing", localizedUrl: true, site: "marketing" }, solutionsSales: { path: "/solutions/sales", localizedUrl: true, site: "marketing" }, solutionsEducators: { path: "/solutions/educators", localizedUrl: true, site: "marketing" }, about: { path: "/about", localizedUrl: true, site: "marketing" }, accessibility: { path: "/accessibility", localizedUrl: true, site: "marketing" }, promptGuide: { path: "/prompts", localizedUrl: true, site: "marketing" }, gammaLab: { path: "https://lab.gamma.app/", localizedUrl: false, site: "external" }, team: { path: "https://team.gamma.app", localizedUrl: false, site: "external" }, help: { path: "https://help.gamma.app", localizedUrl: false, site: "external" }, changeLog: { path: "https://ideas.gamma.app/changelog", localizedUrl: false, site: "external" }, careers: { path: "https://careers.gamma.app", localizedUrl: false, site: "external" }, community: { path: "/community", localizedUrl: true, site: "marketing" }, developerDocs: { path: "https://developers.gamma.app/", localizedUrl: false, site: "external" }, brand: { path: "https://brand.gamma.app", localizedUrl: false, site: "external" }, security: { path: "https://trust.gamma.app", localizedUrl: false, site: "external" }, productsGraphics: { path: "/products/graphics", localizedUrl: true, site: "marketing" } }, g = function(e2, i2) {
    return !(!e2.localizedUrl || e2.path.startsWith("http")) && "en" !== i2 && ("marketing" === e2.site ? f.m.includes(i2) : "client" === e2.site && f.N.includes(i2)) ? "/" === e2.path ? "/".concat(i2) : "/".concat(i2).concat(e2.path) : e2.path;
  };
  function j(e2) {
    function i2(i3) {
      var t3 = x[i3];
      if (!t3) return console.warn('Link key "'.concat(i3, '" not found')), "";
      var s2 = "client" === t3.site, r2 = "marketing" === t3.site;
      return s2 || r2 ? g(t3, e2) : t3.path;
    }
    void 0 === e2 && (e2 = f.l);
    var t2 = Object.keys(x).reduce(function(e3, t3) {
      return e3[t3] = i2(t3), e3;
    }, {});
    return { getLink: i2, links: t2 };
  }
  e.s(["f", 0, j], 375383);
  var v = e.i(15521), b = e.i(358280), y = e.i(325059);
  e.i(615835);
  var O = e.i(25747), k = e.i(892194), w = e.i(191788), _ = e.i(451370), T = e.i(514945), A = e.i(418755);
  let C = () => {
    let e2 = (0, A.t)(), { setSettings: t2, user: s2 } = (0, O.G)(), r2 = (0, h.d)(), n2 = (0, k.W)("blue", "alpha"), a2 = (0, w.useCallback)(async (i2) => {
      e2((0, T.G)({ locale: i2 })), s2 && await t2?.({ set: { locale: i2 } });
    }, [e2, s2, t2]);
    return (0, i.jsx)(_.f, { onLocaleSelect: a2, selectedLocaleKey: r2, buttonProps: { variant: "ghost", colorScheme: n2, size: "md" }, activatorDataId: "navbar-language-switcher", renderAsLinks: true });
  }, I = ({ transparentAtTop: e2 = false }) => {
    let t2 = (0, h.d)();
    console.debug("%c[MarketingHeaderWrapper]", "background:rgb(13, 195, 0); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;", "locale", t2);
    let { user: s2, isUserLoading: r2 } = (0, O.G)(), n2 = (0, y.i)(), { links: a2 } = j(t2);
    return (0, i.jsx)(v.f, { isLoggedIn: s2 && !r2, languageSwitcherComponent: (0, i.jsx)(C, {}), rtlEnabled: n2, homeUrl: a2.home, navItems: [{ label: (0, i.jsx)(b.O, { id: "i0qMbr" }), href: a2.home, id: "home", mobileOnly: true }, { label: (0, i.jsx)(b.O, { id: "N0qXpE" }), children: [{ label: (0, i.jsx)(b.O, { id: "zBaps5" }), href: a2.productsPresentations, id: "productsPresentations" }, { label: (0, i.jsx)(b.O, { id: "1J9wMe" }), href: a2.productsWebsites, id: "productsWebsites" }, { label: (0, i.jsx)(b.O, { id: "--rVAm" }), href: a2.productsSocialMedia, id: "productsSocialMedia" }, { label: (0, i.jsx)(b.O, { id: "E_muDO" }), href: a2.productsDocuments, id: "productsDocuments" }, { label: (0, i.jsx)(b.O, { id: "OZtEcz" }), href: a2.productsAPI, id: "productsAPI" }, { label: (0, i.jsx)(b.O, { id: "-odov4" }), href: a2.productsGraphics, id: "productsGraphics" }, { label: (0, i.jsx)(b.O, { id: "nbfdhU" }), href: a2.integrations, id: "integrations" }] }, { label: (0, i.jsx)(b.O, { id: "jNVqJp" }), children: [{ label: (0, i.jsx)(b.O, { id: "0p8quE" }), href: a2.solutionsConsultants, id: "solutionsConsultants" }, { label: (0, i.jsx)(b.O, { id: "vo2a-a" }), href: a2.solutionsMarketing, id: "solutionsMarketing" }, { label: (0, i.jsx)(b.O, { id: "mUv9U4" }), href: a2.solutionsSales, id: "solutionsSales" }, { label: (0, i.jsx)(b.O, { id: "kbnjZK" }), href: a2.solutionsEducators, id: "solutionsEducators" }] }, { label: (0, i.jsx)(b.O, { id: "ZQ6D6C" }), href: a2.about, id: "about" }, { label: (0, i.jsx)(b.O, { id: "aHCEmh" }), href: a2.pricing, id: "pricing" }], userButtons: { login: { label: (0, i.jsx)(b.O, { id: "z0t9bb" }), href: a2.login, id: "login" }, signup: { label: (0, i.jsx)(b.O, { id: "XO628f" }), href: a2.signup, id: "signup" }, goToApp: { label: (0, i.jsx)(b.O, { id: "UveK6V" }), href: "/", id: "goToApp" } }, transparentAtTop: e2 });
  };
  var P = e.i(658364), R = e.i(280797), U = e.i(57612), E = e.i(308254);
  let F = () => {
    let e2 = (0, h.d)();
    return (0, i.jsx)(P.f, { locale: e2, heading: (0, i.jsx)(b.O, { id: "_YAcmV" }), appleAltText: c.X._({ id: "3c-rtT" }), googleAltText: c.X._({ id: "4-X0DJ" }) });
  }, M = () => {
    let e2 = (() => {
      let e3, t2, s2 = (0, h.d)(), { pricingUrl: r2 } = { homeUrl: (t2 = "en" === (e3 = (0, h.d)()) || !e3 || !E.SUPPORTED_LOCALE_KEYS.includes(e3)) ? "/" : `/${e3}`, pricingUrl: t2 ? "/pricing" : `/${e3}/pricing` }, { links: n2 } = j(s2);
      return [{ category: (0, i.jsx)(b.O, { id: "K47k8R" }), items: [{ text: (0, i.jsx)(b.O, { id: "aHCEmh" }), url: r2, id: "pricing" }, { text: (0, i.jsx)(b.O, { id: "K2fjhl" }), url: n2.inspiration, id: "inspiration" }, { text: (0, i.jsx)(b.O, { id: "aqxYLv" }), url: n2.gammaLab, id: "gamma-lab" }, { text: (0, i.jsx)(b.O, { id: "doC3Ih" }), url: n2.promptGuide, id: "prompt-guide" }, { text: (0, i.jsx)(b.O, { id: "3hJypY" }), url: n2.insights, id: "insights" }, { text: (0, i.jsx)(b.O, { id: "iTylMl" }), url: n2.templates, id: "templates" }, { text: (0, i.jsx)(b.O, { id: "Xn9GbO" }), url: n2.explore, id: "explore" }, { text: (0, i.jsx)(b.O, { id: "nbfdhU" }), url: n2.integrations, id: "integrations" }, { text: (0, i.jsx)(b.O, { id: "AnNF5e" }), url: n2.accessibility, id: "accessibility" }] }, { category: (0, i.jsx)(b.O, { id: "7i8j3G" }), items: [{ text: (0, i.jsx)(b.O, { id: "ZQ6D6C" }), url: n2.about, id: "about" }, { text: (0, i.jsx)(b.O, { id: "V-D_YP" }), url: n2.careers, id: "careers" }, { text: (0, i.jsx)(b.O, { id: "KM6m8p" }), url: n2.team, id: "team" }, { text: (0, i.jsx)(b.O, { id: "c3XJ18" }), url: n2.help, id: "help" }, { text: (0, i.jsx)(b.O, { id: "chL5IG" }), url: n2.community, id: "community" }, { text: (0, i.jsx)(b.O, { id: "kMP4_X" }), url: n2.developerDocs, id: "developer-docs" }, { text: (0, i.jsx)(b.O, { id: "peaanf" }), url: n2.brand, id: "brand" }, { text: (0, i.jsx)(b.O, { id: "X7qT5V" }), url: n2.security, target: "_blank", id: "security" }, { text: (0, i.jsx)(b.O, { id: "Bhgd0l" }), url: "mailto:support@gamma.app", id: "contact-us" }] }, { category: (0, i.jsx)(b.O, { id: "kIKb9e" }), items: [{ text: (0, i.jsx)(b.O, { id: "CTWsuc" }), url: "https://www.instagram.com/meetgamma/", target: "_blank" }, { text: (0, i.jsx)(b.O, { id: "gggTBm" }), url: "https://www.linkedin.com/company/gamma-app/", target: "_blank" }, { text: (0, i.jsx)(b.O, { id: "zyUxcw" }), url: "https://www.tiktok.com/@gamma.app", target: "_blank" }, { text: (0, i.jsx)(b.O, { id: "0gv-T2" }), url: "https://x.com/gammaapp", target: "_blank" }, { text: (0, i.jsx)(b.O, { id: "9Q6UKX" }), url: "https://www.youtube.com/@meetgamma", target: "_blank" }] }, { category: (0, i.jsx)(b.O, { id: "vifyyw" }), url: n2.legal, items: [{ text: "Acceptable Use Policy", url: n2.acceptableUsePolicy }, { text: "Cookie Notice", url: n2.cookieNotice }, { text: (0, i.jsx)(b.O, { id: "7WMgxm" }), onClick: () => {
        window.OneTrust?.ToggleInfoDisplay();
      } }, { text: "Data Processing Addendum", url: n2.dpa }, { text: "Privacy Policy", url: n2.privacy }, { text: "Subprocessors", url: n2.subprocessors }, { text: "Terms of Service", url: n2.terms }, { text: "Third Party Terms", url: n2.thirdPartyTerms }] }];
    })();
    return (0, i.jsxs)(U.f, { children: [e2.map((e3, t2) => (0, i.jsx)(R.f, { linkGroup: e3 }, t2)), (0, i.jsx)(F, {})] });
  }, S = { base: 52, lg: 36 }, z = `html:not([${r.h}]) [data-announcement-bar] ~`, N = { pt: a.f, sx: { [`${z} #main &`]: { pt: S } } }, L = ({ children: e2, announcement: s2, transparentHeader: r2 = false }) => {
    let d2 = (0, h.d)(), { pathname: f2 } = (0, u.useRouter)(), x2 = !n(d2), g2 = null !== s2 && m.includes(f2);
    return (0, i.jsxs)(t.f, { direction: "column", width: "100%", height: "100%", minHeight: "var(--100vh)", overflowX: "hidden", sx: { ...x2 ? { "h1,h2,h3,h4,h5,h6": { letterSpacing: "normal" } } : {} }, children: [(0, i.jsx)(I, { transparentAtTop: r2 }), g2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(o.f, { dismissKey: s2.dismissKey }), (0, i.jsx)(l.f, { announcement: s2, newLabel: c.X._({ id: "isRobC" }), closeLabel: c.X._({ id: "yz7wBu" }), regionLabel: c.X._({ id: "QDQTbK" }), onImpression: () => (0, p.o)(s2.dismissKey), onCtaClick: (e3) => (0, p.P)(s2.dismissKey, e3), onDismiss: () => (0, p.$)(s2.dismissKey) })] }), (0, i.jsx)(t.f, { zIndex: "1", id: "main", flex: "1", justifyContent: "flex-start", alignItems: "center", direction: "column", position: "relative", minH: "50vh", marginTop: r2 ? 0 : a.f, sx: g2 && !r2 ? { [`${z} &`]: { marginTop: S } } : void 0, children: e2 }), (0, i.jsx)(M, {})] });
  };
  e.s(["V", 0, N, "O", 0, function(e2, t2 = {}) {
    let r2 = (r3) => (0, i.jsx)(s.J, { theme: d.f, children: (0, i.jsx)(L, { announcement: r3.announcement ?? null, transparentHeader: t2.transparentHeader, children: (0, i.jsx)(e2, { ...r3 }) }) });
    return "getInitialProps" in e2 && (r2.getInitialProps = e2.getInitialProps), r2;
  }], 930408);
}, 620498, (e) => {
  "use strict";
  e.s(["f", 0, (e2) => e2.isHtmlFile || e2.agentCreated || e2.canvasCards]);
}, 117952, (e) => {
  "use strict";
  let i = /<meta\b[^>]*>/gi, t = /\bname\s*=\s*["']?viewport["'\s/>]/i, s = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i, r = /<body[\s>]/i, n = /<!--[\s\S]*?(?:-->|$)/g, a = (e2, i2) => {
    let t2 = RegExp(`(?:^|[,;\\s])${i2}\\s*=\\s*(\\d+(?:\\.\\d+)?)`, "i").exec(e2), s2 = t2 ? Number(t2[1]) : 0 / 0;
    return s2 > 0 ? Math.round(s2) : null;
  };
  e.s(["f", 0, function(e2) {
    let l = e2.replace(n, ""), o = l.search(r);
    for (let [e3] of (-1 === o ? l : l.slice(0, o)).matchAll(i)) {
      if (!t.test(e3)) continue;
      let i2 = s.exec(e3), r2 = i2?.[1] ?? i2?.[2] ?? "", n2 = a(r2, "width"), l2 = a(r2, "height");
      return n2 && l2 ? { width: n2, height: l2 } : null;
    }
    return null;
  }]);
}, 487888, (e) => {
  "use strict";
  var i = e.i(191788);
  let t = (0, i.createContext)(null);
  e.s(["W", 0, t, "r", 0, () => (0, i.useContext)(t)?.actionsSlot ?? null, "H", 0, (e2) => {
    let s = (0, i.useContext)(t)?.registerBackInterceptor, r = (0, i.useRef)(e2);
    r.current = e2;
    let n = null !== e2;
    (0, i.useEffect)(() => {
      if (s && n) return s(() => r.current?.()), () => s(null);
    }, [s, n]);
  }, "j", 0, () => (0, i.useContext)(t)?.hideContents ?? false]);
}, 945316, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(98926), s = e.i(382167), r = e.i(887527), n = e.i(620020), a = e.i(358280), l = e.i(191788);
  e.i(185340);
  var o = e.i(727961), d = e.i(604486), c = e.i(151612), u = e.i(103104);
  e.i(615835);
  var p = e.i(25747);
  e.s(["f", 0, () => {
    let { user: e2 } = (0, p.G)(), h = (0, n.f)(), m = (0, t.f)(), f = (0, l.useCallback)(() => {
      m.refetchQueries({ include: ["GetFiles", "GetFolderFiles"] });
    }, [m]), [x] = (0, o._2)(), [g, { loading: j }] = (0, o.AL)(), [v] = (0, o.JA)(), [b] = (0, o.Qe)(), [y] = (0, o.Lj)(), [O] = (0, o.km)(), [k] = (0, o.MR)(), [w] = (0, o.Jr)(), _ = (0, l.useCallback)((i2, t2) => () => {
      if (!e2 || !t2) return;
      let s2 = { input: { fileId: t2.id, userId: e2.id, favorited: i2 } }, r2 = (0, c.f)(t2, s2.input.favorited);
      return null !== i2 ? k({ variables: { id: t2.id }, update: (e3, { data: i3 }) => {
        e3.writeFragment({ id: `File:${t2.id}`, fragment: o.vC, data: { fileUser: i3?.favoriteFile } });
      }, optimisticResponse: r2 ? { favoriteFile: r2 } : void 0 }) : w({ variables: { id: t2.id }, update: (e3, { data: i3 }) => {
        e3.writeFragment({ id: `File:${t2.id}`, fragment: o.vC, data: { fileUser: i3?.unfavoriteFile } }), (0, d.o)(e3, [t2.id], { matches: d.I.favorited });
      }, optimisticResponse: r2 ? { unfavoriteFile: r2 } : void 0 });
    }, [k, w, e2]), T = (0, l.useCallback)((e3, t2) => {
      let s2 = { id: e3 };
      b({ variables: s2, optimisticResponse: { unarchiveFile: { ...s2, archived: false, __typename: "File" } }, update: (i2) => {
        (0, d.o)(i2, [e3], { matches: d.I.trashed }), t2 && (0, d.T)(i2, t2.positions);
      } }).then(() => {
        h({ title: (0, i.jsx)(a.O, { id: "nRyNMz" }), status: "success", duration: 1e4, position: "top" });
      });
    }, [b, h]), A = (0, l.useCallback)((e3) => {
      let t2 = { id: e3 }, n2 = (0, d._)(m.cache, [e3]);
      x({ variables: t2, optimisticResponse: { archiveFile: { ...t2, archived: true, __typename: "File" } }, update: (i2) => {
        (0, d.o)(i2, [e3], { matches: d.I.active });
      } }).then(() => {
        h({ title: (0, i.jsxs)(r.f, { children: [(0, i.jsx)(a.O, { id: "i3Wq9L", values: { GAMMA_ARTIFACT_PROPER_NOUN: u.rS } }), " ", (0, i.jsx)(s.f, { textDecoration: "underline", onClick: () => T(e3, { positions: n2 }), children: (0, i.jsx)(a.O, { id: "9uI_rE" }) })] }), status: "success", duration: 3e3, position: "top", isClosable: true });
      });
    }, [x, m, T, h]), C = (0, l.useCallback)(async (e3, t2) => {
      try {
        await O({ variables: { ids: e3 }, update: (i2) => {
          (0, d.o)(i2, e3, { matches: d.I.trashed }), t2 && (0, d.T)(i2, t2.positions);
        } });
      } catch {
        return f(), h({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true }), false;
      }
      return h({ title: (0, i.jsx)(a.O, { id: "0UwVH1", values: { 0: e3.length, GAMMA_ARTIFACT_PROPER_NOUN: u.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: u.H0 } }), status: "success", duration: 3e3, position: "top" }), true;
    }, [O, f, h]), I = (0, l.useCallback)(async (e3) => {
      let t2 = (0, d._)(m.cache, e3);
      try {
        await y({ variables: { ids: e3 }, update: (i2) => {
          (0, d.o)(i2, e3, { matches: d.I.active });
        } });
      } catch {
        return f(), h({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true }), false;
      }
      let n2 = h({ title: (0, i.jsxs)(r.f, { children: [(0, i.jsx)(a.O, { id: "D8GtuK", values: { 0: e3.length, GAMMA_ARTIFACT_PROPER_NOUN: u.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: u.H0 } }), " ", (0, i.jsx)(s.f, { textDecoration: "underline", onClick: () => {
        h.close(n2), C(e3, { positions: t2 });
      }, children: (0, i.jsx)(a.O, { id: "9uI_rE" }) })] }), status: "success", duration: 5e3, position: "top", isClosable: true });
      return true;
    }, [y, m, f, C, h]);
    return { favoriteFile: _, restoreFile: T, restoreFiles: C, trashFile: A, trashFiles: I, permanentlyDeleteFile: (0, l.useCallback)((e3) => g({ variables: { id: e3 }, update: (i2) => {
      i2.evict({ id: i2.identify({ __typename: "File", id: e3 }) }), i2.gc();
    }, optimisticResponse: { deleteFile: e3 } }).then(() => {
      h({ title: (0, i.jsx)(a.O, { id: "sOg7tZ", values: { GAMMA_ARTIFACT_PROPER_NOUN: u.rS } }), position: "top", status: "success", duration: 3e3 });
    }).catch(() => {
      h({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true });
    }), [g, h]), permanentlyDeleteFiles: (0, l.useCallback)(async (e3) => {
      try {
        await v({ variables: { ids: e3 }, update: (i2) => {
          e3.forEach((e4) => {
            i2.evict({ id: i2.identify({ __typename: "File", id: e4 }) });
          }), i2.gc();
        } });
      } catch {
        return f(), h({ title: (0, i.jsx)(a.O, { id: "SlfejT" }), description: (0, i.jsx)(a.O, { id: "fWsBTs" }), status: "error", duration: 3e3, position: "top", isClosable: true }), false;
      }
      return h({ title: (0, i.jsx)(a.O, { id: "ybMqT0", values: { 0: e3.length, GAMMA_ARTIFACT_PROPER_NOUN: u.rS, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: u.H0 } }), status: "success", duration: 3e3, position: "top" }), true;
    }, [v, f, h]), isPermanentlyDeletingFile: j };
  }]);
}, 134264, (e) => {
  "use strict";
  var i = e.i(191788);
  e.i(185340);
  var t = e.i(727961), s = e.i(510777);
  e.s(["f", 0, (e2, r) => {
    let { data: n, loading: a } = (0, t.BA)({ variables: { id: e2, password: r }, skip: !e2 });
    return { file: (0, i.useMemo)(() => {
      let e3 = n?.currentPage?.file;
      if (e3) return (0, s.F)(e3);
    }, [n?.currentPage?.file]), doc: (0, i.useMemo)(() => {
      let e3 = n?.currentPage?.page;
      if (e3) return { id: e3.id, title: e3.title ?? "", archived: e3.archived ?? false, offline: false, createdTime: new Date(e3.createdTime), updatedTime: new Date(e3.updatedTime ?? e3.createdTime), editedTime: e3.editedTime ? new Date(e3.editedTime) : void 0, publishedTime: e3.publishedTime ? new Date(e3.publishedTime) : void 0, titleEdited: e3.titleEdited ?? false, previewUrl: e3.previewUrl ?? void 0, pageOrder: 0, currentSnapshotId: e3.currentSnapshotId ?? void 0, publishedSnapshotId: e3.publishedSnapshotId ?? void 0 };
    }, [n?.currentPage?.page]), loading: a };
  }]);
}, 374293, (e) => {
  "use strict";
  var i = e.i(982725), t = e.i(191788), s = e.i(367792);
  e.i(727961);
  var r = e.i(976154);
  e.i(144786);
  var n = e.i(849187), a = e.i(418755);
  e.i(195305);
  var l = e.i(994633), o = e.i(35585), d = e.i(820135), c = e.i(576897);
  e.s(["f", 0, (e2) => {
    let u = (0, t.useMemo)(() => !!i.f.get(d.Q), []), p = (0, a.g)(o.v), h = (0, l.d)(), m = (0, n.S)("docEditorForcePublicStatic"), f = window !== window.top;
    return (0, t.useMemo)(() => {
      if (p || f) return false;
      if ((0, c.v)()) return true;
      if (!e2) return u;
      let i2 = e2.accessLinks?.find((e3) => e3.token === s.S.SHARE_TOKEN)?.permission;
      return i2 && [r.LF.Edit, r.LF.Comment].includes(i2) || h.can(r.LF.Comment, e2) || h.can(r.LF.Edit, e2) || h.can(r.LF.Manage, e2);
    }, [h, e2, u, f, p]) && !m;
  }]);
}, 945666, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(958678), s = e.i(367792), r = e.i(609614);
  e.s(["f", 0, ({ title: e2, description: n = r.F, imageUrl: a, canonicalUrl: l, noindex: o = false, nofollow: d = false }) => {
    let c = e2 || "Gamma", u = a || s.S.OG_IMAGE_URL_REBRAND, p = n.slice(0, r.U), h = s.S.APPLICATION_ENVIRONMENT, m = "production" === h || "dev" === h ? [o ? "noindex" : "index", d ? "nofollow" : "follow"].join(", ") : "noindex, nofollow";
    return (0, i.jsxs)(t.default, { children: [(0, i.jsx)("title", { children: c }), (0, i.jsx)("meta", { name: "robots", content: m }), (0, i.jsx)("meta", { content: p, name: "description" }, "description"), (0, i.jsx)("meta", { content: c, property: "og:title" }, "og:title"), (0, i.jsx)("meta", { content: p, property: "og:description" }, "og:description"), (0, i.jsx)("meta", { content: u, property: "og:image" }, "og:image"), (0, i.jsx)("meta", { content: c, property: "twitter:title" }, "twitter:title"), (0, i.jsx)("meta", { content: p, property: "twitter:description" }, "twitter:description"), (0, i.jsx)("meta", { content: u, property: "twitter:image" }, "twitter:image"), (0, i.jsx)("meta", { property: "og:type", content: "website" }, "og:type"), (0, i.jsx)("meta", { content: "summary_large_image", name: "twitter:card" }, "twitter:card"), l && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)("link", { rel: "canonical", href: l }, "canonical"), (0, i.jsx)("meta", { property: "og:url", content: l }, "og:url")] })] });
  }]);
}, 108323, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(191788);
  e.i(121763);
  var s = e.i(274363), r = e.i(168489), n = e.i(498682), a = e.i(256266), l = e.i(820555);
  let o = (0, r.default)(() => e.A(135330).then((e2) => e2.DesktopDocumentHost), { loadableGenerated: { modules: [447229] }, ssr: false }), d = (0, r.default)(() => e.A(246886).then((e2) => e2.MobileDocumentHost), { loadableGenerated: { modules: [224871] }, ssr: false }), c = ({ anchor: s2, mcpArrival: r2, renderHtmlFile: c2, loadDocRendering: u2 }) => {
    (0, t.useEffect)(() => {
      (0, n.M)({ type: "doc_surface", surface: "harness", docId: s2.docId });
    }, [s2.docId]);
    let p2 = (0, a.r)() || (0, l.Q)(), h2 = ((i2, s3) => {
      let [r3, n2] = (0, t.useState)(null);
      return (0, t.useEffect)(() => {
        let t2 = false;
        return Promise.all([i2(), s3 ? e.A(234637) : e.A(395837)]).then(([e2]) => {
          t2 || n2(e2);
        }).catch(() => {
        }), () => {
          t2 = true;
        };
      }, [s3, i2]), r3;
    })(u2, p2);
    return h2 ? p2 ? (0, i.jsx)(d, { anchor: s2, renderHtmlFile: c2, renderMinimalEmbeddedDoc: h2.renderMinimalEmbeddedDoc, scaleLegacyCardsToFit: h2.scaleLegacyCardsToFit }) : (0, i.jsx)(o, { anchor: s2, mcpArrival: r2, renderHtmlFile: c2, renderEmbeddedDoc: h2.renderEmbeddedDoc, renderPagesNav: h2.renderPagesNav, scaleLegacyCardsToFit: h2.scaleLegacyCardsToFit }) : null;
  };
  var u = e.i(982725), p = e.i(203828);
  e.i(185340);
  var h = e.i(727961), m = e.i(976154), f = e.i(126406), x = e.i(418755), g = e.i(994633), j = e.i(25747), v = e.i(35585), b = e.i(820135), y = e.i(186939);
  e.i(905506);
  var O = e.i(45652), k = e.i(620498), w = e.i(683989), _ = e.i(653741), T = e.i(5e4), A = e.i(82050), C = e.i(945666), I = e.i(261234), P = e.i(341010);
  e.i(500711);
  var R = e.i(500190);
  e.i(734710);
  var U = e.i(78387), E = e.i(468738), F = e.i(576897);
  e.i(989619);
  var M = e.i(180939), S = e.i(402589), z = e.i(300975);
  e.i(936221);
  var N = e.i(62902), L = e.i(619897), D = e.i(67640), H = e.i(465836);
  e.i(615835);
  var G = e.i(129199);
  let W = () => e.A(961684).then((e2) => e2.hostedDocRendering);
  var V = e.i(349904), X = e.i(147349), B = e.i(887527), K = e.i(358280), Q = e.i(72634), q = e.i(275316), Y = e.i(849187), $ = e.i(430978), J = e.i(134264), Z = e.i(374293);
  e.i(195305);
  var ee = e.i(267222), ei = e.i(894313);
  let et = ({ surface: e2, mcpArrival: s2, loadDocRendering: r2 }) => {
    es();
    let { getPassword: n2 } = (0, T.f)(), a2 = (0, t.useMemo)(() => (0, ee.f)(n2), [n2]), l2 = "documentHost" === e2.kind ? e2.anchor : void 0, o2 = (0, q.Z)(l2?.workspaceId), d2 = (0, Y.S)("htmlFiles"), u2 = (0, t.useRef)(null);
    return (l2 && o2 && d2 && (u2.current ??= l2), u2.current) ? (0, i.jsx)(c, { anchor: u2.current, mcpArrival: s2, renderHtmlFile: a2, loadDocRendering: r2 }) : l2 && !o2 ? (0, i.jsx)(V.V, { h: "100vh", children: (0, i.jsx)(X.f, { size: "lg" }) }) : (0, i.jsx)(er, {});
  }, es = () => {
    let e2 = (0, p.useRouter)().query.docId, i2 = e2 && ((0, F.D)(e2) ?? e2), { getPassword: t2 } = (0, T.f)(), { file: s2 } = (0, J.f)(i2, t2(i2 ?? null));
    (0, Q.R)(s2?.contentType === m.xF.Html ? s2 : void 0);
  }, er = () => {
    let e2 = (0, Y.S)("htmlFiles"), { hasInitialized: s2 } = (0, q.Y)(), { userStatus: r2 } = (0, j.G)(), n2 = (0, p.useRouter)(), a2 = n2.query.docId, l2 = a2 && ((0, F.D)(a2) ?? a2), { getPassword: o2 } = (0, T.f)(), d2 = o2(l2 ?? null), { file: c2, doc: u2, loading: h2 } = (0, J.f)(l2, d2), f2 = (0, Z.f)(c2), x2 = (0, g.d)(), v2 = c2?.contentType === m.xF.Html;
    return ((0, $.f)(v2 ? u2 : void 0, v2 ? c2 : void 0, !!c2 && x2.can("manage", c2)), (0, t.useEffect)(() => {
      "loggedOut" === r2 && n2.replace(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`);
    }, [n2, r2]), "loggedIn" === r2 && s2 && n2.isReady) ? !l2 || h2 ? (0, i.jsx)(V.V, { h: "100vh", children: (0, i.jsx)(X.f, { size: "lg" }) }) : c2 && u2 && v2 ? e2 ? x2.cannot("edit", c2) && (u2.archived || !u2.currentSnapshotId) ? (0, i.jsx)(ei.j, { h: "100vh" }) : f2 ? (0, i.jsx)(ei.M, { file: c2, doc: u2 }, l2) : (0, i.jsx)(ei.z, { password: d2, file: c2, doc: u2 }, l2) : (0, i.jsx)(V.V, { h: "100vh", children: (0, i.jsx)(B.f, { children: (0, i.jsx)(K.O, { id: "lVTlkj" }) }) }) : (0, i.jsx)(ei.j, { h: "100vh" }) : null;
  }, en = () => {
    let e2 = (0, O.Q)(), s2 = (0, w.C)(), r2 = (() => {
      let e3 = (0, O.Q)(), { asPath: i2, isReady: s3 } = (0, p.useRouter)(), r3 = (0, t.useMemo)(() => {
        if (!e3) return null;
        let t2 = !!u.f.get(b.Q);
        if (!s3 && t2) return null;
        let r4 = (() => {
          try {
            return window.self !== window.top;
          } catch {
            return true;
          }
        })(), n3 = new URL(window.location.origin + i2).searchParams;
        return { docId: (0, f.h)(i2), sessionHint: n3.get("agent"), looksUp: t2, canHost: !r4 && (!(0, l.Q)() || (0, l.E)(l.o)) };
      }, [e3, s3, i2]), { data: n2, error: a3, loading: o3 } = (0, h.BA)({ variables: { id: r3?.docId ?? "" }, skip: !r3?.docId || !r3.looksUp }), d3 = (0, g.d)(), c2 = n2?.currentPage?.file, w2 = c2?.createdByHarnessSessionId || null, _2 = n2?.currentPage?.page?.canvasCards === true, T2 = c2?.workspace?.id ?? "", A2 = (0, x.g)((0, t.useMemo)(() => (0, v.i)(T2), [T2])), C2 = (0, x.g)(v.m), I2 = (0, x.g)(v.C), { user: P2 } = (0, j.G)(), R2 = P2?.workspaceMemberships?.find((e4) => e4.workspace?.id === T2), U2 = (0, t.useRef)(null), E2 = U2.current ? null : (({ entry: e4, page: i3, viewer: t2 }) => {
        if (!e4) return { surface: { kind: "loading" } };
        if (!e4.docId || !e4.looksUp) return { surface: { kind: "editor" } };
        let s4 = e4.docId;
        if (i3.error) return { surface: { kind: "editor" } };
        if (!i3.hasData) return { surface: i3.loading ? { kind: "loading" } : { kind: "editor" } };
        let { file: r4, agentCreated: n3, canvasCards: a4, workspaceId: l2 } = i3;
        if (!r4) return { surface: { kind: "editor" } };
        if ("aurora" === (0, f.J)(r4.contentType)) return { surface: { kind: "editor" }, latch: true };
        let o4 = r4.contentType === m.xF.Html, d4 = o4 ? { kind: "htmlFile" } : { kind: "editor" };
        return e4.canHost && !r4.archived && !r4.disabled && l2 && ((0, k.f)({ agentCreated: n3, canvasCards: a4, isHtmlFile: o4 }) || e4.sessionHint) ? "loading" === t2.status ? { surface: { kind: "loading" } } : t2.isWorkspaceMember && t2.canEdit ? l2 !== t2.currentWorkspaceId ? t2.docMembershipActive ? { surface: { kind: "loading" }, switchToWorkspaceId: l2 } : { surface: d4, latch: true } : { surface: { kind: "documentHost", anchor: { docId: s4, fileId: r4.id, docTitle: r4.title || "Untitled", agentCreated: n3, canvasCards: a4, workspaceId: l2, isHtmlFile: o4 } }, latch: true } : { surface: d4, latch: true } : { surface: d4, latch: true };
      })({ entry: r3, page: { hasData: !!n2, loading: o3, error: !!a3, file: c2, agentCreated: null !== w2, canvasCards: _2, workspaceId: T2 }, viewer: { status: I2, isWorkspaceMember: A2, canEdit: !!c2 && !d3.cannot("edit", c2), currentWorkspaceId: C2, docMembershipActive: !!(R2 && (0, j.k)(R2)) } }), F2 = (0, y.f)(), M2 = E2?.switchToWorkspaceId;
      return ((0, t.useEffect)(() => {
        M2 && F2(M2);
      }, [M2, F2]), E2) ? (E2.latch && (U2.current = E2.surface), E2.surface) : U2.current;
    })(), { getPassword: a2 } = (0, T.f)(), o2 = (0, t.useMemo)(() => (0, ee.f)(a2), [a2]), d2 = (0, x.g)(A.Q), N2 = ((e3) => {
      let [i2] = (0, t.useState)(() => {
        let { source: e4, client: i3 } = (0, F.X)();
        return e4 !== P.r ? null : { client: i3?.slice(0, 100) ?? null, docId: (0, F.n)(window.location.href) };
      }), [s3, r3] = (0, t.useState)(false), n2 = !!i2?.docId && i2.docId === e3, a3 = (0, E.T)(), l2 = (0, t.useRef)(false);
      return (0, t.useEffect)(() => {
        n2 && r3(true);
      }, [n2]), (0, t.useEffect)(() => {
        s3 && i2 && a3 && !l2.current && (l2.current = true, a3.track(U.o.EDITOR_OPENED_FROM_MCP, i2), setTimeout(() => {
          let e4 = (0, F.X)();
          (void 0 !== e4.source || void 0 !== e4.client) && (0, R.K)({ query: { ...e4, source: void 0, client: void 0 }, emitChange: false });
        }));
      }, [a3, i2, s3]), i2;
    })(d2?.id);
    !(function(e3) {
      let i2 = (0, E.T)(), { user: s3 } = (0, j.G)();
      (0, t.useEffect)(() => {
        if (!s3?.id || !e3 || !i2 || (0, F.n)(window.location.href) !== e3) return;
        let t2 = (0, F.X)();
        if ("export_failure_email" === t2.source) {
          try {
            Promise.resolve(i2.track(U.o.EXPORT_RECOVERY_EMAIL_CLICKED, { docId: e3, userId: s3.id })).catch(() => void 0);
          } catch {
          }
          (0, R.K)({ query: { ...t2, source: void 0 }, emitChange: false });
        }
      }, [i2, e3, s3?.id]);
    })(d2?.id);
    let L2 = (0, x.g)(A.o), G2 = (0, M.r)(L2?.workspace), V2 = (0, I.W)((0, _.M)(L2, d2), G2), X2 = "editor" === r2.kind;
    return ((0, t.useEffect)(() => {
      if (!X2) return;
      let e3 = (0, F.n)(window.location.href);
      e3 && (0, n.M)({ type: "doc_surface", surface: "editor", docId: e3 });
    }, [X2]), (({ file: e3, enabled: i2 }) => {
      let s3 = (0, D.N)(), { userStatus: r3 } = (0, j.G)(), { canOpenSharePanel: a3 } = (0, H.f)(e3), l2 = i2 && s3 && !!e3 && "loggedIn" === r3, o3 = e3?.id;
      (0, t.useEffect)(() => {
        l2 && o3 && (0, n.M)({ type: "share_panel_availability", fileId: o3, canOpen: a3 });
      }, [l2, o3, a3]);
    })({ file: L2, enabled: X2 }), e2 && s2) ? "loading" === r2.kind ? (0, i.jsxs)(z.f, { children: [(0, i.jsx)(C.f, { title: V2, noindex: true, nofollow: true }), (0, i.jsx)(S.f, { testId: "doc-surface-loading" })] }) : "htmlFile" === r2.kind || "documentHost" === r2.kind && r2.anchor.isHtmlFile ? (0, i.jsx)(et, { surface: r2, mcpArrival: N2, loadDocRendering: W }) : "documentHost" === r2.kind ? (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(C.f, { title: V2, noindex: true, nofollow: true }), (0, i.jsx)(c, { anchor: r2.anchor, mcpArrival: N2, renderHtmlFile: o2, loadDocRendering: W })] }) : (0, i.jsxs)(z.f, { children: [(0, i.jsx)(C.f, { title: V2, noindex: true, nofollow: true }), (0, i.jsx)(ea, {})] }) : null;
  }, ea = () => {
    let e2 = (0, G.f)();
    return (0, a.r)() ? (0, i.jsx)(L.f, { docEditorType: e2 }) : (0, i.jsx)(N.f, { docEditorType: e2 });
  }, el = (0, s.f)(en);
  e.s(["EditorPage", 0, en, "default", 0, el], 108323);
}, 129199, (e) => {
  "use strict";
  var i = e.i(191788), t = e.i(374293), s = e.i(82050), r = e.i(418755), n = e.i(995938), a = e.i(802237);
  e.s(["f", 0, (e2) => {
    let l = (0, r.g)(s.o), o = (0, r.t)(), d = (0, r.g)(a.Y), c = (0, t.f)(l), u = e2 || (c ? n.z.COLLABORATIVE : n.z.PUBLIC_NON_COLLABORATIVE);
    return (0, i.useEffect)(() => {
      d !== u && o((0, a.O)({ docEditorType: u }));
    }, [o, d, u]), d || u;
  }]);
}, 894313, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(40317), s = e.i(404529), r = e.i(349904), n = e.i(613616), a = e.i(555145), l = e.i(147349), o = e.i(887527), d = e.i(892194), c = e.i(358280), u = e.i(408122), p = e.i(191788), h = e.i(730943);
  e.i(361280);
  var m = e.i(117952), f = e.i(662102), x = e.i(837253), g = e.i(487888), j = e.i(849187), v = e.i(430978), b = e.i(727961);
  let y = (e2, i2) => {
    var t2;
    let s2, { data: r2, error: n2 } = (0, b.nc)({ variables: { snapshotId: e2, password: i2 }, skip: !e2 });
    return { id: r2?.snapshot?.id, loaded: !!r2?.snapshot, failed: !e2 || !!n2, html: (t2 = r2?.snapshot?.content, "string" == typeof (s2 = t2?.page?.html) ? s2 : "") };
  };
  var O = e.i(17911), k = e.i(802818), w = e.i(367792), _ = e.i(609589), T = e.i(45139), A = e.i(103104), C = e.i(671111), I = e.i(994633), P = e.i(721455), R = e.i(148318), U = e.i(826480), E = e.i(932786), F = e.i(285042), M = e.i(704273), S = e.i(935020), z = e.i(524473), N = e.i(541075), L = e.i(9072), D = e.i(577754), H = e.i(945316), G = e.i(256111), W = e.i(544159), V = e.i(9563), X = e.i(25162), B = e.i(733226), K = e.i(664183), Q = e.i(135761), q = e.i(749e3), Y = e.i(653741), $ = e.i(791935), J = e.i(369457), Z = e.i(25747);
  let ee = ({ doc: e2, file: t2, onOpenHistory: s2 }) => {
    let r2 = (0, q.f)("manage", t2), n2 = (0, q.f)("edit", t2), { favoriteFile: a2 } = (0, H.f)(), { user: l2 } = (0, Z.G)(), o2 = !!l2?.workspaceMemberships?.some((e3) => (0, Z.k)(e3));
    return (0, i.jsx)(M.f, { zIndex: "popover", maxH: "100vh", minW: "280px", maxW: "360px", overflow: "auto", children: (0, i.jsxs)(E.f, { children: [(0, i.jsx)(B.f, { doc: e2, file: t2 }), (0, i.jsx)(U.f, {}), (0, i.jsx)(X.f, { file: t2, onFavoritedChange: async (e3) => {
      await a2(e3, t2)();
    } }), (0, i.jsx)($.f, { file: t2 }), o2 && !t2.archived && (0, i.jsx)(V.f, { file: t2, isViewer: !n2 }), s2 && (0, i.jsx)(F.f, { icon: (0, i.jsx)(N.f, { fixedWidth: true, icon: z.FB }), onClick: s2, children: (0, i.jsx)(c.O, { id: "6Z5x06" }) }), r2 && (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(U.f, {}), (0, i.jsx)(W.f, { doc: e2, file: t2 })] })] }) });
  }, ei = ({ file: e2, doc: t2, onOpenHistory: s2 }) => (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(J.f, { file: e2, currentPageId: t2.id, showButton: true }), (0, i.jsxs)(P.k, { placement: "bottom-end", children: [(0, i.jsx)(R.f, { as: D.n, "aria-label": u.X._({ id: "3Siwmw" }), icon: (0, i.jsx)(N.f, { icon: z.RN }) }), (0, i.jsx)(S.f, { children: (0, i.jsx)(ee, { doc: t2, file: e2, onOpenHistory: s2 }) })] })] }), et = ({ file: e2, doc: t2, onOpenHistory: s2, pageControls: r2 }) => {
    let l2 = (0, q.f)("edit", e2), o2 = (0, Y.y)(e2), d2 = (0, Y.q)(e2);
    return (0, i.jsxs)(n.f, { h: `${G.f}px`, minH: `${G.f}px`, bg: "white", borderBottom: "1px solid", borderColor: "blackAlpha.100", alignItems: "center", py: 1.5, px: 2, pe: 4, gap: 2, children: [(0, i.jsxs)(a.f, { flex: 1, minW: 0, spacing: [1, 2], px: [2, 3], children: [(0, i.jsx)(Q.f, {}), (0, i.jsx)(K.f, { file: e2, currentPageId: t2.id, showLongTitle: !l2, showTitleStack: false, onRename: (i2) => {
      let t3 = i2.trim();
      t3 === d2 || !t3 && (0, Y.f)(e2) || o2(i2);
    } })] }), (0, i.jsxs)(a.f, { spacing: 1, children: [r2, (0, i.jsx)(ei, { file: e2, doc: t2, onOpenHistory: s2 }), (0, i.jsx)(L.f, { showRing: true })] })] });
  };
  var es = e.i(428683), er = e.i(969641), en = e.i(52307), ea = e.i(387451), el = e.i(96953), eo = e.i(281107), ed = e.i(321872), ec = e.i(279920), eu = e.i(285256), ep = e.i(595995), eh = e.i(620020), em = e.i(393451), ef = e.i(601583);
  let ex = ({ docId: e2, isOpen: t2, onClose: s2, onRestore: a2 }) => {
    let d2 = (0, j.S)("harnessHtmlHostedFrame"), h2 = (0, eh.f)(), [m2, x2] = (0, p.useState)(), [g2, v2] = (0, p.useState)(false), [O2, k2] = (0, p.useState)(false), { data: w2, loading: _2, fetchMore: T2 } = (0, b.zX)({ variables: { docId: e2, first: 25 }, skip: !t2, fetchPolicy: "network-only", nextFetchPolicy: "network-only" }), A2 = w2?.snapshots.edges.map((e3) => e3.node) ?? [], C2 = (0, em._)(A2), I2 = w2?.snapshots.pageInfo, P2 = C2.today[0]?.id ?? C2.thisWeek[0]?.id ?? C2.earlier[0]?.id, R2 = m2 ?? P2, U2 = A2.find((e3) => e3.id === R2), E2 = y(R2, void 0), F2 = E2.loaded && E2.id === R2, M2 = E2.failed || E2.loaded && E2.id !== R2, S2 = () => {
      x2(void 0), s2();
    }, z2 = async () => {
      if (!U2 || !F2) return;
      v2(true);
      let e3 = await a2(E2.html);
      if (v2(false), !e3) return void h2({ title: u.X._({ id: "YsvyQu" }), description: u.X._({ id: "u62wQ4" }), status: "error", duration: 5e3, isClosable: true });
      S2();
      let i2 = (0, ef.C)(U2.createdTime, "PPp");
      h2({ title: u.X._({ id: "EsRLSy" }), description: u.X._({ id: "A8t-7q", values: { time: i2 } }), status: "success", duration: 5e3, isClosable: true });
    };
    return (0, i.jsxs)(en.S, { placement: "bottom", isOpen: t2, onClose: S2, children: [(0, i.jsx)(eu.f, {}), (0, i.jsxs)(eo.f, { borderTopRadius: "xl", h: "calc(var(--100vh) - 24px)", children: [(0, i.jsx)(el.f, {}), (0, i.jsx)(ec.f, { borderBottomWidth: "1px", children: (0, i.jsx)(c.O, { id: "tEQUBk" }) }), (0, i.jsx)(ea.f, { p: 0, children: (0, i.jsxs)(n.f, { h: "100%", children: [(0, i.jsx)(es.f, { p: 2, w: "17rem", overflowY: "auto", bg: "gray.50", children: (0, i.jsx)(ep.i, { variant: "soft-rounded", orientation: "vertical", size: "md", children: _2 && !w2 ? (0, i.jsx)(em.h, {}) : (0, i.jsx)(em.Q, { groupedSnapshots: C2, earlierGroupTitle: u.X._({ id: "8c_W0h" }), hideWithoutEditors: false, onClick: x2, showFetchMore: !!(I2?.hasNextPage && I2.endCursor), onFetchMoreClick: () => {
      I2?.hasNextPage && I2.endCursor && (k2(true), T2({ variables: { after: I2.endCursor } }).finally(() => {
        k2(false);
      }));
    }, isFetchingMore: O2 }) }) }), (0, i.jsx)(es.f, { flex: 1, minW: 0, children: F2 ? (0, i.jsx)(f.f, { html: E2.html, hosted: d2, dataSources: "sample", title: u.X._({ id: "VHiSe1" }) }) : (0, i.jsx)(r.V, { h: "100%", children: M2 && !_2 ? (0, i.jsx)(o.f, { children: (0, i.jsx)(c.O, { id: "-VfVs2" }) }) : (0, i.jsx)(l.f, { size: "lg" }) }) })] }) }), (0, i.jsxs)(ed.f, { borderTopWidth: "1px", gap: 4, children: [(0, i.jsx)(er.f, { variant: "ghost", onClick: S2, children: (0, i.jsx)(c.O, { id: "dEgA5A" }) }), (0, i.jsx)(er.f, { colorScheme: "blue", isDisabled: !U2 || R2 === P2 || !F2, isLoading: g2, onClick: z2, children: (0, i.jsx)(c.O, { id: "e530Ls" }) })] })] })] });
  }, eg = ({ file: e2, doc: t2, onOpenHistory: s2 }) => {
    let r2 = (0, g.r)();
    (0, v.f)(t2, e2, (0, I.r)("manage", e2));
    let n2 = (0, i.jsx)(ei, { file: e2, doc: t2, onOpenHistory: s2 });
    return r2 ? (0, h.createPortal)(n2, r2) : (0, i.jsx)(C.C, { children: (0, i.jsx)(a.f, { spacing: 2, children: n2 }) });
  }, ej = ({ file: e2, html: a2, loaded: h2, failed: g2, doc: v2, onOpenHistory: b2, inPane: y2, ownsDocumentActions: O2 }) => {
    let k2 = (0, j.S)("harnessHtmlHostedFrame"), w2 = (0, d.W)("gray.50", "elevation.1"), _2 = (0, p.useMemo)(() => (0, m.f)(a2), [a2]), T2 = y2 ? "var(--agent-pane-height, 100%)" : "100vh";
    return g2 && !h2 ? (0, i.jsx)(r.V, { h: T2, children: (0, i.jsx)(o.f, { children: (0, i.jsx)(c.O, { id: "QtyG0Z", values: { GAMMA_ARTIFACT_PROPER_NOUN: A.rS } }) }) }) : h2 ? (0, i.jsx)(n.f, { direction: "column", h: T2, w: "100%", children: (0, i.jsx)(f.f, { html: a2, title: u.X._({ id: "xx_9_u" }), hosted: k2, dataSources: { kind: "html-file", docId: v2.id }, renderToolbar: (r2) => (0, i.jsxs)(i.Fragment, { children: [y2 ? (0, i.jsxs)(i.Fragment, { children: [O2 && (0, i.jsx)(eg, { file: e2, doc: v2, onOpenHistory: b2 }), r2 && (0, i.jsx)(n.f, { justify: "flex-end", px: 3, py: 1, children: r2 })] }) : (0, i.jsx)(et, { file: e2, doc: v2, onOpenHistory: b2, pageControls: r2 }), g2 && (0, i.jsx)(t.f, { status: "warning", children: (0, i.jsx)(s.f, { children: (0, i.jsx)(c.O, { id: "Koif-G", values: { GAMMA_ARTIFACT_PROPER_NOUN: A.rS } }) }) })] }), wrapFrame: (e3) => (0, i.jsx)(n.f, { flex: 1, minH: 0, minW: 0, bg: _2 ? w2 : void 0, children: (0, i.jsx)(x.f, { size: _2, overlay: null, children: e3 }) }) }) }) : (0, i.jsx)(r.V, { h: T2, children: (0, i.jsx)(l.f, { size: "lg" }) });
  };
  e.s(["j", 0, ({ h: e2 }) => (0, i.jsx)(r.V, { h: e2, children: (0, i.jsx)(o.f, { children: (0, i.jsx)(c.O, { id: "fuOhV7", values: { GAMMA_ARTIFACT_PROPER_NOUN: A.rS } }) }) }), "M", 0, ({ file: e2, doc: t2, inPane: s2, ownsDocumentActions: r2 }) => {
    let { loaded: n2, refused: a2, html: l2, restore: o2 } = ((e3) => {
      let [i2, t3] = (0, p.useState)(false), [s3, r3] = (0, p.useState)(false), [n3, a3] = (0, p.useState)(""), l3 = (0, p.useRef)(void 0);
      return (0, p.useEffect)(() => {
        if (!e3) return;
        t3(false), r3(false);
        let i3 = new k.Doc(), s4 = { ...(0, T.f)(e3, false), CLIENT_TYPE: "html", SCHEMA_VERSION: String(1) }, n4 = new O.a({ url: w.S.MULTIPLAYER_WS_URL, name: e3, document: i3, token: s4.SHARE_TOKEN || "null", parameters: s4, preserveConnection: false, onAuthenticationFailed: () => r3(true), onSynced: ({ state: e4 }) => {
          e4 && t3(true);
        } }), o3 = i3.getMap("page");
        l3.current = o3;
        let d3 = () => {
          let e4;
          return a3("string" == typeof (e4 = o3.get("html")) ? e4 : "");
        };
        return o3.observe(d3), d3(), () => {
          l3.current = void 0, o3.unobserve(d3), n4.destroy(), n4.configuration.websocketProvider.destroy(), i3.destroy();
        };
      }, [e3]), { loaded: i2, refused: s3, html: n3, restore: (0, p.useCallback)(async (i3) => !!e3 && (await (0, _.W)(e3).catch(() => void 0), !!l3.current && (l3.current.set("html", i3), true)), [e3]) };
    })(t2.id), d2 = (0, I.r)("edit", e2), [c2, u2] = (0, p.useState)(false);
    return (0, i.jsxs)(i.Fragment, { children: [(0, i.jsx)(ej, { file: e2, html: l2, loaded: n2, failed: a2, doc: t2, inPane: s2, ownsDocumentActions: r2, onOpenHistory: d2 && !a2 ? () => u2(true) : void 0 }), d2 && (0, i.jsx)(ex, { docId: t2.id, isOpen: c2, onClose: () => u2(false), onRestore: o2 })] });
  }, "z", 0, ({ password: e2, file: t2, doc: s2, inPane: r2, ownsDocumentActions: n2 }) => {
    let { loaded: a2, failed: l2, html: o2 } = y(s2.currentSnapshotId, e2);
    return (0, i.jsx)(ej, { file: t2, html: o2, loaded: a2, failed: l2, doc: s2, inPane: r2, ownsDocumentActions: n2 });
  }], 894313);
}, 267222, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), s = e.i(349904), r = e.i(147349), n = e.i(918228), a = e.i(887527), l = e.i(358280), o = e.i(168489), d = e.i(103104);
  let c = (0, o.default)(() => e.A(823727).then((e2) => e2.HtmlFilePane), { loadableGenerated: { modules: [176732] }, ssr: false, loading: ({ error: e2, retry: o2 }) => e2 ? (0, i.jsx)(s.V, { h: "100%", p: 6, children: (0, i.jsxs)(n.f, { spacing: 3, textAlign: "center", children: [(0, i.jsx)(a.f, { fontWeight: "medium", children: (0, i.jsx)(l.O, { id: "jTTNYN", values: { GAMMA_ARTIFACT_PROPER_NOUN: d.rS } }) }), (0, i.jsx)(t.f, { type: "button", size: "sm", variant: "outline", onClick: o2, children: (0, i.jsx)(l.O, { id: "NN719x" }) })] }) }) : (0, i.jsx)(s.V, { h: "100%", children: (0, i.jsx)(r.f, { size: "lg" }) }) });
  e.s(["f", 0, (e2) => function({ docId: t2, ownsDocumentActions: s2 }) {
    return (0, i.jsx)(c, { docId: t2, password: e2(t2), ownsDocumentActions: s2 }, t2);
  }]);
}]);
