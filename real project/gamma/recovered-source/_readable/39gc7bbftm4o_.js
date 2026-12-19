;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9745f5bb-6523-7880-98fd-f7709d04d9a8");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 671191, (e, t, i) => {
  let a = "/create";
  (window.__NEXT_P = window.__NEXT_P || []).push([a, () => e.r(811207)]), t.hot && t.hot.dispose(function() {
    window.__NEXT_P.push([a]);
  });
}, 166929, (e) => {
  "use strict";
  var t = e.i(736980), i = e.i(124323), a = e.i(402848);
  e.s(["f", 0, function(e2, r, s) {
    let [l, o] = (0, i.f)(s?.in, e2, r), n = (l - o) / a.r;
    return (0, t.f)(s?.roundingMethod)(n);
  }]);
}, 300786, (e) => {
  e.q("/_next/static/immutable/media/create-from-template.1thzcitimi5mq.svg");
}, 306392, (e) => {
  e.q("/_next/static/immutable/media/generate-big-button-rebrand.00abvzusc-376.svg");
}, 88511, (e) => {
  e.q("/_next/static/immutable/media/import-big-button-rebrand.1kzpopwk2zupf.svg");
}, 838398, (e) => {
  e.q("/_next/static/immutable/media/paste-in-big-butotn-rebrand.3rc4odfrkp7qr.svg");
}, 274363, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), a = e.i(985390), r = e.i(350807);
  let s = ({ children: e2, withFooter: s2, isViewOnly: l }) => (0, t.jsxs)(i.f, { direction: "column", width: "100%", height: "100%", minHeight: "var(--100vh)", bgColor: "gray.50", color: "gray.700", sx: { "@media print": { backgroundColor: "transparent !important" } }, children: [!(0, r.v)() && (0, t.jsx)(a.d, { isViewOnly: l }), (0, t.jsx)(i.f, { zIndex: "1", id: "main", flex: "1", justifyContent: "center", alignItems: "center", direction: "column", position: "relative", children: e2 }), s2 && (0, t.jsxs)(i.f, { fontSize: "12px", color: "gray.400", pb: 8, id: "footer", justifyContent: "center", children: ["\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Gamma Tech, Inc."] })] });
  e.s(["f", 0, function(e2, i2 = { withFooter: false, isViewOnly: false }) {
    let { withFooter: a2, isViewOnly: r2 } = i2, l = (i3) => (0, t.jsx)(s, { withFooter: a2, isViewOnly: r2, children: (0, t.jsx)(e2, { ...i3 }) });
    return "getInitialProps" in e2 && (l.getInitialProps = e2.getInitialProps), l;
  }]);
}, 121763, (e) => {
  "use strict";
  e.i(274363), e.i(930408), e.s([]);
}, 930408, 375383, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), a = e.i(877763);
  e.i(828525);
  var r = e.i(62927), s = function(e2) {
    if (!e2) return false;
    var t2 = e2.split("-")[0].toLowerCase();
    return !!["en", "es", "fr", "it", "de", "pt", "nl", "sv", "no", "da", "fi", "pl", "cs", "sk", "hu", "ro", "hr", "sl", "et", "lv", "lt", "ca", "gl", "eu", "is", "fo", "lb", "sq", "mt", "qu", "gn", "ay", "sw", "ha", "yo", "ig", "rw", "mg", "so", "ny", "id", "ms", "tl", "vi", "eo", "io", "tr", "az", "uz", "af", "cy"].includes(t2) || !["ru", "uk", "be", "bg", "mk", "sr", "kk", "ky", "tg", "mn", "ar", "fa", "ur", "ps", "sd", "zh", "ja", "ko", "hi", "bn", "pa", "gu", "or", "ta", "te", "kn", "ml", "si", "th", "lo", "km", "my", "he", "yi", "am", "ti", "ka", "hy", "el", "iu"].includes(t2);
  }, l = e.i(837373), o = e.i(748293), n = e.i(564375), c = e.i(96347), d = e.i(408122), p = e.i(203828), u = e.i(502247), m = e.i(816350);
  let h = ["/marketing/[locale]", "/marketing/[locale]/formats-first", "/marketing/[locale]/pricing", "/marketing/[locale]/pricing/teams"];
  var g = e.i(458454), b = { home: { path: "/", localizedUrl: true, site: "client" }, pricing: { path: "/pricing", localizedUrl: true, site: "client" }, login: { path: "/signin", localizedUrl: false, site: "client" }, signup: { path: "/signup", localizedUrl: false, site: "client" }, terms: { path: "/terms", localizedUrl: false, site: "client" }, privacy: { path: "/privacy", localizedUrl: false, site: "client" }, cookieNotice: { path: "/cookie-notice", localizedUrl: false, site: "client" }, templates: { path: "/templates", localizedUrl: false, site: "client" }, inspiration: { path: "/inspiration", localizedUrl: false, site: "client" }, acceptableUsePolicy: { path: "/acceptable-use-policy", localizedUrl: false, site: "client" }, legal: { path: "/legal", localizedUrl: false, site: "client" }, dpa: { path: "/dpa", localizedUrl: false, site: "client" }, subprocessors: { path: "/subprocessors", localizedUrl: false, site: "client" }, thirdPartyTerms: { path: "/third-party-terms", localizedUrl: false, site: "client" }, insights: { path: "/insights", localizedUrl: true, site: "marketing" }, integrations: { path: "/integrations", localizedUrl: true, site: "marketing" }, explore: { path: "/explore", localizedUrl: true, site: "marketing" }, productsPresentations: { path: "/products/presentations", localizedUrl: true, site: "marketing" }, productsWebsites: { path: "/products/websites", localizedUrl: true, site: "marketing" }, productsSocialMedia: { path: "/products/social-media", localizedUrl: true, site: "marketing" }, productsDocuments: { path: "/products/documents", localizedUrl: true, site: "marketing" }, productsAPI: { path: "/products/api", localizedUrl: true, site: "marketing" }, solutionsConsultants: { path: "/solutions/consultants", localizedUrl: true, site: "marketing" }, solutionsMarketing: { path: "/solutions/marketing", localizedUrl: true, site: "marketing" }, solutionsSales: { path: "/solutions/sales", localizedUrl: true, site: "marketing" }, solutionsEducators: { path: "/solutions/educators", localizedUrl: true, site: "marketing" }, about: { path: "/about", localizedUrl: true, site: "marketing" }, accessibility: { path: "/accessibility", localizedUrl: true, site: "marketing" }, promptGuide: { path: "/prompts", localizedUrl: true, site: "marketing" }, gammaLab: { path: "https://lab.gamma.app/", localizedUrl: false, site: "external" }, team: { path: "https://team.gamma.app", localizedUrl: false, site: "external" }, help: { path: "https://help.gamma.app", localizedUrl: false, site: "external" }, changeLog: { path: "https://ideas.gamma.app/changelog", localizedUrl: false, site: "external" }, careers: { path: "https://careers.gamma.app", localizedUrl: false, site: "external" }, community: { path: "/community", localizedUrl: true, site: "marketing" }, developerDocs: { path: "https://developers.gamma.app/", localizedUrl: false, site: "external" }, brand: { path: "https://brand.gamma.app", localizedUrl: false, site: "external" }, security: { path: "https://trust.gamma.app", localizedUrl: false, site: "external" }, productsGraphics: { path: "/products/graphics", localizedUrl: true, site: "marketing" } }, x = function(e2, t2) {
    return !(!e2.localizedUrl || e2.path.startsWith("http")) && "en" !== t2 && ("marketing" === e2.site ? g.m.includes(t2) : "client" === e2.site && g.N.includes(t2)) ? "/" === e2.path ? "/".concat(t2) : "/".concat(t2).concat(e2.path) : e2.path;
  };
  function f(e2) {
    function t2(t3) {
      var i3 = b[t3];
      if (!i3) return console.warn('Link key "'.concat(t3, '" not found')), "";
      var a2 = "client" === i3.site, r2 = "marketing" === i3.site;
      return a2 || r2 ? x(i3, e2) : i3.path;
    }
    void 0 === e2 && (e2 = g.l);
    var i2 = Object.keys(b).reduce(function(e3, i3) {
      return e3[i3] = t2(i3), e3;
    }, {});
    return { getLink: t2, links: i2 };
  }
  e.s(["f", 0, f], 375383);
  var k = e.i(15521), _ = e.i(358280), v = e.i(325059);
  e.i(615835);
  var w = e.i(25747), j = e.i(892194), y = e.i(191788), O = e.i(451370), U = e.i(514945), z = e.i(418755);
  let S = () => {
    let e2 = (0, z.t)(), { setSettings: i2, user: a2 } = (0, w.G)(), r2 = (0, m.d)(), s2 = (0, j.W)("blue", "alpha"), l2 = (0, y.useCallback)(async (t2) => {
      e2((0, U.G)({ locale: t2 })), a2 && await i2?.({ set: { locale: t2 } });
    }, [e2, a2, i2]);
    return (0, t.jsx)(O.f, { onLocaleSelect: l2, selectedLocaleKey: r2, buttonProps: { variant: "ghost", colorScheme: s2, size: "md" }, activatorDataId: "navbar-language-switcher", renderAsLinks: true });
  }, I = ({ transparentAtTop: e2 = false }) => {
    let i2 = (0, m.d)();
    console.debug("%c[MarketingHeaderWrapper]", "background:rgb(13, 195, 0); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;", "locale", i2);
    let { user: a2, isUserLoading: r2 } = (0, w.G)(), s2 = (0, v.i)(), { links: l2 } = f(i2);
    return (0, t.jsx)(k.f, { isLoggedIn: a2 && !r2, languageSwitcherComponent: (0, t.jsx)(S, {}), rtlEnabled: s2, homeUrl: l2.home, navItems: [{ label: (0, t.jsx)(_.O, { id: "i0qMbr" }), href: l2.home, id: "home", mobileOnly: true }, { label: (0, t.jsx)(_.O, { id: "N0qXpE" }), children: [{ label: (0, t.jsx)(_.O, { id: "zBaps5" }), href: l2.productsPresentations, id: "productsPresentations" }, { label: (0, t.jsx)(_.O, { id: "1J9wMe" }), href: l2.productsWebsites, id: "productsWebsites" }, { label: (0, t.jsx)(_.O, { id: "--rVAm" }), href: l2.productsSocialMedia, id: "productsSocialMedia" }, { label: (0, t.jsx)(_.O, { id: "E_muDO" }), href: l2.productsDocuments, id: "productsDocuments" }, { label: (0, t.jsx)(_.O, { id: "OZtEcz" }), href: l2.productsAPI, id: "productsAPI" }, { label: (0, t.jsx)(_.O, { id: "-odov4" }), href: l2.productsGraphics, id: "productsGraphics" }, { label: (0, t.jsx)(_.O, { id: "nbfdhU" }), href: l2.integrations, id: "integrations" }] }, { label: (0, t.jsx)(_.O, { id: "jNVqJp" }), children: [{ label: (0, t.jsx)(_.O, { id: "0p8quE" }), href: l2.solutionsConsultants, id: "solutionsConsultants" }, { label: (0, t.jsx)(_.O, { id: "vo2a-a" }), href: l2.solutionsMarketing, id: "solutionsMarketing" }, { label: (0, t.jsx)(_.O, { id: "mUv9U4" }), href: l2.solutionsSales, id: "solutionsSales" }, { label: (0, t.jsx)(_.O, { id: "kbnjZK" }), href: l2.solutionsEducators, id: "solutionsEducators" }] }, { label: (0, t.jsx)(_.O, { id: "ZQ6D6C" }), href: l2.about, id: "about" }, { label: (0, t.jsx)(_.O, { id: "aHCEmh" }), href: l2.pricing, id: "pricing" }], userButtons: { login: { label: (0, t.jsx)(_.O, { id: "z0t9bb" }), href: l2.login, id: "login" }, signup: { label: (0, t.jsx)(_.O, { id: "XO628f" }), href: l2.signup, id: "signup" }, goToApp: { label: (0, t.jsx)(_.O, { id: "UveK6V" }), href: "/", id: "goToApp" } }, transparentAtTop: e2 });
  };
  var E = e.i(658364), P = e.i(280797), C = e.i(57612), T = e.i(308254);
  let D = () => {
    let e2 = (0, m.d)();
    return (0, t.jsx)(E.f, { locale: e2, heading: (0, t.jsx)(_.O, { id: "_YAcmV" }), appleAltText: d.X._({ id: "3c-rtT" }), googleAltText: d.X._({ id: "4-X0DJ" }) });
  }, A = () => {
    let e2 = (() => {
      let e3, i2, a2 = (0, m.d)(), { pricingUrl: r2 } = { homeUrl: (i2 = "en" === (e3 = (0, m.d)()) || !e3 || !T.SUPPORTED_LOCALE_KEYS.includes(e3)) ? "/" : `/${e3}`, pricingUrl: i2 ? "/pricing" : `/${e3}/pricing` }, { links: s2 } = f(a2);
      return [{ category: (0, t.jsx)(_.O, { id: "K47k8R" }), items: [{ text: (0, t.jsx)(_.O, { id: "aHCEmh" }), url: r2, id: "pricing" }, { text: (0, t.jsx)(_.O, { id: "K2fjhl" }), url: s2.inspiration, id: "inspiration" }, { text: (0, t.jsx)(_.O, { id: "aqxYLv" }), url: s2.gammaLab, id: "gamma-lab" }, { text: (0, t.jsx)(_.O, { id: "doC3Ih" }), url: s2.promptGuide, id: "prompt-guide" }, { text: (0, t.jsx)(_.O, { id: "3hJypY" }), url: s2.insights, id: "insights" }, { text: (0, t.jsx)(_.O, { id: "iTylMl" }), url: s2.templates, id: "templates" }, { text: (0, t.jsx)(_.O, { id: "Xn9GbO" }), url: s2.explore, id: "explore" }, { text: (0, t.jsx)(_.O, { id: "nbfdhU" }), url: s2.integrations, id: "integrations" }, { text: (0, t.jsx)(_.O, { id: "AnNF5e" }), url: s2.accessibility, id: "accessibility" }] }, { category: (0, t.jsx)(_.O, { id: "7i8j3G" }), items: [{ text: (0, t.jsx)(_.O, { id: "ZQ6D6C" }), url: s2.about, id: "about" }, { text: (0, t.jsx)(_.O, { id: "V-D_YP" }), url: s2.careers, id: "careers" }, { text: (0, t.jsx)(_.O, { id: "KM6m8p" }), url: s2.team, id: "team" }, { text: (0, t.jsx)(_.O, { id: "c3XJ18" }), url: s2.help, id: "help" }, { text: (0, t.jsx)(_.O, { id: "chL5IG" }), url: s2.community, id: "community" }, { text: (0, t.jsx)(_.O, { id: "kMP4_X" }), url: s2.developerDocs, id: "developer-docs" }, { text: (0, t.jsx)(_.O, { id: "peaanf" }), url: s2.brand, id: "brand" }, { text: (0, t.jsx)(_.O, { id: "X7qT5V" }), url: s2.security, target: "_blank", id: "security" }, { text: (0, t.jsx)(_.O, { id: "Bhgd0l" }), url: "mailto:support@gamma.app", id: "contact-us" }] }, { category: (0, t.jsx)(_.O, { id: "kIKb9e" }), items: [{ text: (0, t.jsx)(_.O, { id: "CTWsuc" }), url: "https://www.instagram.com/meetgamma/", target: "_blank" }, { text: (0, t.jsx)(_.O, { id: "gggTBm" }), url: "https://www.linkedin.com/company/gamma-app/", target: "_blank" }, { text: (0, t.jsx)(_.O, { id: "zyUxcw" }), url: "https://www.tiktok.com/@gamma.app", target: "_blank" }, { text: (0, t.jsx)(_.O, { id: "0gv-T2" }), url: "https://x.com/gammaapp", target: "_blank" }, { text: (0, t.jsx)(_.O, { id: "9Q6UKX" }), url: "https://www.youtube.com/@meetgamma", target: "_blank" }] }, { category: (0, t.jsx)(_.O, { id: "vifyyw" }), url: s2.legal, items: [{ text: "Acceptable Use Policy", url: s2.acceptableUsePolicy }, { text: "Cookie Notice", url: s2.cookieNotice }, { text: (0, t.jsx)(_.O, { id: "7WMgxm" }), onClick: () => {
        window.OneTrust?.ToggleInfoDisplay();
      } }, { text: "Data Processing Addendum", url: s2.dpa }, { text: "Privacy Policy", url: s2.privacy }, { text: "Subprocessors", url: s2.subprocessors }, { text: "Terms of Service", url: s2.terms }, { text: "Third Party Terms", url: s2.thirdPartyTerms }] }];
    })();
    return (0, t.jsxs)(C.f, { children: [e2.map((e3, i2) => (0, t.jsx)(P.f, { linkGroup: e3 }, i2)), (0, t.jsx)(D, {})] });
  }, M = { base: 52, lg: 36 }, q = `html:not([${r.h}]) [data-announcement-bar] ~`, G = { pt: l.f, sx: { [`${q} #main &`]: { pt: M } } }, L = ({ children: e2, announcement: a2, transparentHeader: r2 = false }) => {
    let c2 = (0, m.d)(), { pathname: g2 } = (0, p.useRouter)(), b2 = !s(c2), x2 = null !== a2 && h.includes(g2);
    return (0, t.jsxs)(i.f, { direction: "column", width: "100%", height: "100%", minHeight: "var(--100vh)", overflowX: "hidden", sx: { ...b2 ? { "h1,h2,h3,h4,h5,h6": { letterSpacing: "normal" } } : {} }, children: [(0, t.jsx)(I, { transparentAtTop: r2 }), x2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(n.f, { dismissKey: a2.dismissKey }), (0, t.jsx)(o.f, { announcement: a2, newLabel: d.X._({ id: "isRobC" }), closeLabel: d.X._({ id: "yz7wBu" }), regionLabel: d.X._({ id: "QDQTbK" }), onImpression: () => (0, u.o)(a2.dismissKey), onCtaClick: (e3) => (0, u.P)(a2.dismissKey, e3), onDismiss: () => (0, u.$)(a2.dismissKey) })] }), (0, t.jsx)(i.f, { zIndex: "1", id: "main", flex: "1", justifyContent: "flex-start", alignItems: "center", direction: "column", position: "relative", minH: "50vh", marginTop: r2 ? 0 : l.f, sx: x2 && !r2 ? { [`${q} &`]: { marginTop: M } } : void 0, children: e2 }), (0, t.jsx)(A, {})] });
  };
  e.s(["V", 0, G, "O", 0, function(e2, i2 = {}) {
    let r2 = (r3) => (0, t.jsx)(a.J, { theme: c.f, children: (0, t.jsx)(L, { announcement: r3.announcement ?? null, transparentHeader: i2.transparentHeader, children: (0, t.jsx)(e2, { ...r3 }) }) });
    return "getInitialProps" in e2 && (r2.getInitialProps = e2.getInitialProps), r2;
  }], 930408);
}, 981842, (e) => {
  "use strict";
  e.s(["f", 0, "gamma.cameFromOnboardingAgentStep"]);
}, 337798, 867373, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(701997);
  e.i(144786);
  var a = e.i(275316);
  e.i(734710);
  var r = e.i(430378), s = e.i(78387);
  let l = () => a.h.all().agentPlanMode;
  e.s(["n", 0, (e2) => {
    let t2 = parseInt((0, i.f)(`${e2}:exposure-order-v1`), 16) >>> 31 == 0 ? "ab_first" : "aa_first";
    for (let e3 of "ab_first" === t2 ? ["agentPlanMode", "dummyExposureCheck"] : ["dummyExposureCheck", "agentPlanMode"]) a.h.get(e3);
    r.f?.track(s.o.EXPERIMENT_EXPOSURE_ORDER, { exposure_order: t2 });
  }, "T", 0, () => {
    let [e2, i2] = (0, t.useState)(l);
    return (0, t.useEffect)(() => (i2(l()), a.h.hasInitialized || a.h.initializePromise.then(() => i2(l())), a.h.subscribe("agentPlanMode", (e3) => i2(e3))), []), e2;
  }], 337798);
  var o = e.i(212757), n = e.i(107749);
  let c = (e2) => ({ prompt: e2.prompt, ...e2.selectedSkills?.length ? { selectedSkills: e2.selectedSkills } : {}, attachments: e2.attachments, task: e2.task, imageMode: e2.imageMode }), d = (e2) => "" !== (0, o.H)(c(e2)) || !!e2.selectedSkills?.length;
  e.s(["M", 0, (e2) => !(0, n.O)(e2.selectedSkills ?? []) && d(e2), "W", 0, d, "K", 0, (e2) => null !== e2.submission, "i", 0, c, "S", 0, (e2, t2) => e2.route ?? t2], 867373);
}, 96889, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = (0, t.createContext)(null);
  e.s(["S", 0, i, "T", 0, ["createWithAI", "createGenerate", "legacyGuidedMode", "createPaste", "createImport", "createStudio", "promptEditor", "home", "remixPromptEditor", "createFromTemplate", "createImportPpt"], "w", 0, () => {
    let e2 = (0, t.useContext)(i);
    if (!e2) throw Error("useAiGeneratorNavigationContext must be used within an AiGeneratorNavigationContext provider (RouterNavigation or ComponentNavigation).");
    return e2;
  }, "o", 0, () => (0, t.useContext)(i)]);
}, 600584, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(203828), a = e.i(191788), r = e.i(618867);
  e.i(185340);
  var s = e.i(976154);
  e.i(500711);
  var l = e.i(500190), o = e.i(418755), n = e.i(143397), c = e.i(256266), d = e.i(576897), p = e.i(96889);
  e.s(["f", 0, function(e2) {
    return (0, a.memo)((u) => {
      let m = (0, n.f)(), { push: h, query: g } = (0, i.useRouter)(), b = "sites-dashboard" === g.ref, x = g.defaultFormat, f = "string" == typeof g.folderId ? g.folderId : void 0, k = (0, o.g)(r.K), _ = (0, a.useCallback)((e3, t2) => {
        let { generateId: i2 = "", ref: a2, channelId: r2 } = t2 || {}, s2 = new URLSearchParams({ ...a2 && { ref: a2 }, ...r2 && { channelId: r2 }, ...f && { folderId: f }, ...x && { defaultFormat: x } }).toString(), l2 = s2 ? `?${s2}` : "";
        switch (e3) {
          case "createWithAI":
            h(`/create${l2}`);
            break;
          case "createImport":
            h(`/create/import${l2}`);
            break;
          case "createImportPpt":
            h(`/create/import-ppt/${i2}${l2}`);
            break;
          case "createPaste":
            h(`/create/paste${l2}`);
            break;
          case "createStudio":
            h(`/create/studio/${i2}${l2}`);
            break;
          case "createGenerate":
            h(`/create/generate/${i2}${l2}`);
            break;
          case "legacyGuidedMode":
            h(`/generate${l2}`);
            break;
          case "promptEditor":
            h(`/generate/${i2}${l2}`);
            break;
          case "home":
            h("/");
            break;
          case "remixPromptEditor":
            h(`/remix/${i2}${l2}`);
            break;
          case "createFromTemplate":
            h(`/create/from-template${l2}`);
            break;
          default:
            throw Error("invalid screen");
        }
      }, [h, x, f]), v = (0, a.useMemo)(() => ({ goToScreen: _, onDocGenerationLoaded: (e3) => {
        let t2 = (0, d.U)({ id: e3, generationType: k || s.ee.Generate });
        (0, l.K)({ pathname: t2, emitChange: false });
      }, navEnabled: true, webpageOnly: b, isInModal: false, themeSelectionMode: (0, c.r)() ? "fullPage" : "condensed", defaultFormat: x }), [_, b, x, k]);
      return "loggedOut" === m ? null : (0, t.jsx)(p.S.Provider, { value: v, children: (0, t.jsx)(e2, { ...u }) });
    });
  }]);
}, 670196, (e) => {
  e.q("/_next/static/immutable/media/popup_cat.08rcnrv1j-py2.png");
}, 510932, (e) => {
  e.q("/_next/static/immutable/media/remix_popup_cat.2f4ub19pl18as.webp");
}, 944445, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = (0, e.i(124896).$)(() => ({ count: 0 }));
  e.s(["$", 0, () => {
    (0, t.useEffect)(() => (i.setState((e2) => ({ count: e2.count + 1 })), () => {
      i.setState((e2) => ({ count: e2.count - 1 }));
    }), []);
  }, "q", 0, () => i((e2) => e2.count > 0)]);
}, 566345, (e) => {
  "use strict";
  e.s(["f", 0, "gamma5OptIn"]);
}, 596128, 175425, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(746706), a = e.i(428683), r = e.i(969641), s = e.i(613616), l = e.i(344233), o = e.i(818315), n = e.i(918228), c = e.i(887527), d = e.i(892194), p = e.i(408122);
  let u = e.i(198311).f.create(o.f), m = { bg: "orange.400", color: "white", _hover: { bg: "orange.500", _disabled: { opacity: 1, bg: "orange.200", color: "orange.50" } }, _active: { bg: "orange.600" }, _disabled: { opacity: 1, bg: "orange.200", color: "orange.50" } }, h = ({ ctaVariant: e2, isWarning: i2, onClick: a2, children: s2 }) => "link" === e2 ? (0, t.jsx)(r.f, { variant: "link", size: "sm", onClick: a2, alignSelf: "flex-start", minH: { base: 10, md: "auto" }, children: s2 }) : (0, t.jsx)(r.f, { variant: "solid", size: "sm", onClick: a2, alignSelf: "flex-start", ...i2 ? m : {}, children: s2 });
  e.s(["f", 0, ({ title: e2, body: r2, ctaText: o2, onAction: m2, ctaVariant: g2 = "button", onDismiss: b2, variant: x2 = "default", showPeepers: f = false, customImage: k, progress: _ }) => {
    let v = "warning" === x2, w = "button" === g2, j = (0, d.W)(v ? "yellow.100" : void 0, v ? "yellow.900" : void 0), y = (0, d.W)(v ? void 0 : "linear(to-b, #f1ecfe, #fbfaff)", v ? void 0 : "linear(to-b, #2d2545, #1e1a2e)"), O = (0, d.W)("blackAlpha.200", "whiteAlpha.200"), U = (0, d.W)("blackAlpha.400", "whiteAlpha.400"), z = (0, d.W)("blue.950", "blue.50"), S = (0, d.W)("gray.900", "gray.200"), I = (0, d.W)("gray.300", "whiteAlpha.200"), E = (e3) => {
      e3.stopPropagation(), m2();
    }, P = (0, t.jsx)(l.f, { "aria-label": p.X._({ id: "yz7wBu" }), icon: (0, t.jsx)(i.f, { boxSize: 2 }), size: "xs", variant: "ghost", colorScheme: "alpha", isRound: true, onClick: (e3) => {
      e3.stopPropagation(), b2();
    } }), { aboveCard: C, ...T } = k ?? { aboveCard: false };
    return (0, t.jsxs)(a.f, { position: "relative", children: [(k || f) && (0, t.jsx)(u, { src: "https://static.gamma.app/images/mr-peepers-681d3fc7.webp", animate: { top: ["0px", "-32px"] }, transition: { delay: 0.5, duration: 0.7, ease: "easeOut" }, alt: "Mr. Peepers", zIndex: C ? 3 : 1, w: 14, insetEnd: 3, position: "absolute", ...T }), (0, t.jsxs)(a.f, { onClick: w ? E : void 0, cursor: w ? "pointer" : void 0, bg: j, bgGradient: y, borderWidth: "1px", borderStyle: "solid", borderColor: O, borderRadius: "md", overflow: "hidden", p: 6, pt: e2 ? 6 : 9, position: "relative", zIndex: 2, transition: "border-color 0.2s, box-shadow 0.2s", _hover: w ? { borderColor: U, boxShadow: "0px 16px 5px 0px rgba(0,0,0,0), 0px 10px 4px 0px rgba(0,0,0,0.01), 0px 6px 4px 0px rgba(0,0,0,0.05), 0px 3px 3px 0px rgba(0,0,0,0.09), 0px 1px 1px 0px rgba(0,0,0,0.1)" } : void 0, children: [!e2 && (0, t.jsx)(a.f, { position: "absolute", top: 2, insetEnd: 2, children: P }), (0, t.jsxs)(n.f, { spacing: 1.5, children: [e2 && (0, t.jsxs)(s.f, { gap: 1.5, align: "center", children: [(0, t.jsx)(c.f, { flex: 1, fontSize: "lg", fontWeight: 600, lineHeight: "25px", color: z, children: e2 }), P] }), (0, t.jsxs)(n.f, { spacing: 3, children: [(0, t.jsx)(c.f, { fontSize: "sm", fontWeight: 500, lineHeight: "21px", color: S, children: r2 }), null != _ && (0, t.jsx)(a.f, { w: "full", h: 2, bg: I, borderRadius: "base", overflow: "hidden", children: (0, t.jsx)(a.f, { h: "full", w: `${100 * Math.min(Math.max(_, 0), 1)}%`, bg: v ? "orange.400" : "blue.400", borderRadius: "base" }) }), (0, t.jsx)(h, { ctaVariant: g2, isWarning: v, onClick: E, children: o2 })] })] })] })] });
  }], 596128);
  var g = e.i(191788);
  e.i(185340);
  var b = e.i(727961), x = e.i(195305);
  e.s(["f", 0, function() {
    let e2 = (0, x.x)(), { data: t2, loading: i2, error: a2, refetch: r2 } = (0, b.Ka)({ variables: { workspaceId: e2 }, skip: !e2, fetchPolicy: "cache-and-network" }), [s2] = (0, b.fA)();
    return { sessions: t2?.designSessions ?? [], loading: i2, error: a2 ?? null, refetch: r2, archiveSession: (0, g.useCallback)(async (e3) => {
      try {
        await s2({ variables: { id: e3 }, refetchQueries: ["GetUserSavedMedia", "GetWorkspaceSavedMedia", "GetWorkspaceMediaLibrary"], update: (t3) => {
          t3.modify({ fields: { designSessions: (t4 = [], { readField: i3 }) => t4.filter((t5) => i3("id", t5) !== e3) } });
        } });
      } catch (e4) {
        console.error("[useDesignSessions] Failed to archive session:", e4);
      }
    }, [s2]) };
  }], 175425);
}, 812529, 59314, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(144786);
  var i = e.i(275316), a = e.i(724376), r = e.i(729032), s = e.i(418755);
  e.i(734710);
  var l = e.i(78387), o = e.i(468738);
  let n = (e2, { lifecycle: i2, historyKey: r2 = e2 } = {}) => {
    let s2 = (0, o.T)(), n2 = i2?.onShown, c = i2?.onDismiss, d = i2?.onAction, p = (0, t.useCallback)((t2) => {
      s2?.track(l.o.GUIDE_VIEWED, { guide_key: e2, ...t2 }), (0, a.m)(r2, { seenAt: /* @__PURE__ */ new Date() }), n2?.(t2);
    }, [s2, e2, r2, n2]);
    return { onShown: p, onDismiss: (0, t.useCallback)((t2) => {
      s2?.track(l.o.GUIDE_DISMISSED, { guide_key: e2, ...t2 }), (0, a.m)(r2, { archivedAt: /* @__PURE__ */ new Date() }), c?.(t2);
    }, [s2, e2, r2, c]), onAction: (0, t.useCallback)((t2) => {
      s2?.track(l.o.GUIDE_ACTION_CLICKED, { guide_key: e2, ...t2 }), (0, a.m)(r2, { interactedAt: /* @__PURE__ */ new Date() }), d?.(t2);
    }, [s2, e2, r2, d]) };
  };
  e.s(["f", 0, n], 59314), e.s(["f", 0, ({ guideKey: e2, location: l2, isLoading: o2, isEligible: c, trackShownWhen: d = true, experimentFlag: p, delayMs: u, cooldownMs: m, historyKey: h, metadata: g, lifecycle: b }) => {
    let { onShown: x, onDismiss: f, onAction: k } = n(e2, { lifecycle: b, historyKey: h }), [_, v] = (0, t.useState)(void 0 === u), w = (0, t.useRef)(u);
    (0, t.useEffect)(() => {
      let e3 = w.current;
      if (void 0 === e3) return;
      let t2 = setTimeout(() => v(true), e3);
      return () => clearTimeout(t2);
    }, []);
    let j = o2 || !_, { hasInitialized: y } = (0, i.Y)(), O = !j && c && (void 0 === p || y);
    (0, t.useEffect)(() => {
      (0, a.r)(l2, e2, { isLoading: j, isEligible: O, experimentFlag: p, cooldownMs: m, historyKey: h });
    }, [l2, e2, j, O, p, m, h]), (0, t.useEffect)(() => () => (0, a.d)(l2, e2), [l2, e2]);
    let U = (0, s.g)((0, r.q)(l2, e2)), z = (0, s.g)(r.d), S = U && (z === e2 || O), I = (0, t.useRef)(false);
    return (0, t.useEffect)(() => {
      S && d && !I.current && (I.current = true, x({ location: l2, ...g }));
    }, [S, d, x, l2, g]), { isVisible: S, onDismiss: (0, t.useCallback)(() => {
      f({ location: l2, ...g });
    }, [f, l2, g]), onAction: (0, t.useCallback)((e3) => {
      k({ location: l2, ...e3 });
    }, [k, l2]) };
  }], 812529);
}, 196885, (e) => {
  "use strict";
  var t = e.i(367792);
  let i = "https://apps.apple.com/us/app/gamma-app/id6768404578", a = "https://play.google.com/store/apps/details?id=app.gamma.mobile";
  e.s(["O", 0, i, "g", 0, a, "I", 0, { ios: i, android: a }, "s", 0, (e2) => {
    let i2 = new URL("/mobile-app", t.S.FRONTEND_URL);
    return Object.entries(e2 ?? {}).forEach(([e3, t2]) => i2.searchParams.set(e3, t2)), i2.toString();
  }]);
}, 370768, (e) => {
  "use strict";
  var t = e.i(196885), i = e.i(256266), a = e.i(820555);
  e.s(["o", 0, () => (0, a.Q)() || (0, i.C)() ? null : (0, i.S)(), "U", 0, (e2, i2) => {
    let a2 = new URL("ios" === e2 ? t.O : t.g), r = { utm_source: "gamma_web", utm_medium: "mobile_web_to_app", utm_campaign: i2 };
    return Object.entries(r).forEach(([e3, t2]) => a2.searchParams.set(e3, t2)), "android" === e2 && a2.searchParams.set("referrer", new URLSearchParams(r).toString()), a2.toString();
  }]);
}, 342929, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(275316), a = e.i(584710), r = e.i(736386), s = e.i(430378), l = e.i(78387), o = e.i(25747), n = e.i(911562), c = e.i(45652), d = e.i(370768), p = e.i(367792), u = e.i(89699);
  let m = ["sheet-home", "sheet-gamma", "header", "onboarding", "onboarding-dark", "login-sheet"], h = "gammaMobileWebToAppPreview", g = (e2) => m.some((t2) => t2 === e2), b = { onboardingStep: "20261201_mobile_web_to_app_onboarding_step", homeSheet: a.M.mobile_web_to_app_home_sheet, homeHeader: "20261201_mobile_web_to_app_home_header", gammaSheet: a.M.mobile_web_to_app_gamma_sheet, loginSheet: "20261201_mobile_web_to_app_login_sheet" }, x = { viewed: l.o.GUIDE_VIEWED, clicked: l.o.GUIDE_ACTION_CLICKED, dismissed: l.o.GUIDE_DISMISSED }, f = { status: "pending" }, k = { status: "unavailable" };
  e.s(["d", 0, () => {
    let e2, { user: i2, isUserLoading: a2 } = (0, o.G)(), { product: m2, isProductLoading: f2 } = (0, r.l)(), k2 = (0, c.Q)(), _ = (0, t.useMemo)(() => k2 ? (() => {
      if ("production" === p.S.APPLICATION_ENVIRONMENT) return null;
      let e3 = new URLSearchParams(window.location.search).get("m2a");
      if ("off" === e3) return u.k.removeItem(h), null;
      if (g(e3)) return u.k.setItem(h, e3), e3;
      let t2 = u.k.getItem(h);
      return g(t2) ? t2 : null;
    })() : null, [k2]), v = (0, t.useMemo)(() => k2 ? (0, d.o)() : null, [k2]), w = v ?? "ios", j = null !== v, y = !a2 && !!i2 && !f2 && null === m2, O = !!(i2 && (0, n.f)(i2) && (e2 = i2.createdTime, Date.now() - new Date(e2).getTime() >= 864e5)), U = (0, t.useCallback)((e3, t2, i3) => {
      s.f.track(x[e3], { guide_key: b[t2], surface: t2, os: w, ...i3 });
    }, [w]), z = (0, t.useCallback)((e3, t2, i3) => {
      s.f.track(l.o.MOBILE_WEB_TO_APP_WOULD_SHOW, { surface: e3, flag: t2, arm: i3, os: w });
    }, [w]);
    return { os: w, preview: _, canPrompt: j && y, isReturningUser: j && y && O, track: U, trackWouldShow: z };
  }, "I", 0, (e2, a2, r2, s2, { giveUpAfterMs: l2 } = {}) => {
    let { currentWorkspace: n2 } = (0, o.G)(), c2 = (0, i.Z)(n2?.id), d2 = (0, t.useSyncExternalStore)((e3) => i.h.onChange(e3), () => i.h.isUnavailable, () => false), [p2, u2] = (0, t.useState)(f), m2 = "pending" === p2.status;
    return (0, t.useEffect)(() => {
      if (!m2 || !r2) return;
      if (d2) return void u2(k);
      if (!c2 || !n2?.id) return;
      let t2 = i.h.get(e2);
      s2(a2, e2, String(t2)), u2({ status: "ready", arm: t2 });
    }, [m2, r2, d2, c2, n2?.id, e2, a2, s2]), (0, t.useEffect)(() => {
      if (void 0 === l2 || !m2 || !r2) return;
      let e3 = setTimeout(() => u2(k), l2);
      return () => clearTimeout(e3);
    }, [l2, m2, r2]), p2;
  }], 342929);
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
}, 143397, (e) => {
  "use strict";
  var t = e.i(926990), i = e.i(191788);
  e.i(615835);
  var a = e.i(25747);
  e.s(["f", 0, () => {
    let { push: e2 } = (0, t.useRouter)(), { userStatus: r } = (0, a.G)();
    return (0, i.useEffect)(() => {
      "loggedOut" === r && e2(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`);
    }, [r, e2]), r;
  }]);
}, 811207, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(408122), a = e.i(958678);
  e.i(121763);
  var r = e.i(274363), s = e.i(439048), l = e.i(600584), o = e.i(379601);
  let n = (0, r.f)((0, l.f)(() => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(a.default, { children: (0, t.jsxs)("title", { children: [i.X._({ id: "1zuBj5" }), " | Gamma"] }) }), (0, t.jsx)(s.f, {}), (0, t.jsx)(o.f, {})] })));
  e.s(["default", 0, n]);
}]);
