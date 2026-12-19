;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "3096f818-a747-1d66-856d-80055c2f0b12");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 587162, (t, e, a) => {
  let s = "/generate/[id]";
  (window.__NEXT_P = window.__NEXT_P || []).push([s, () => t.r(383556)]), e.hot && e.hot.dispose(function() {
    window.__NEXT_P.push([s]);
  });
}, 493189, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3ebknbbk8_e5e.js"].map((e2) => t.l(e2))).then(() => e(793532)));
}, 826807, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1pjpmo5ykbu_s.js"].map((e2) => t.l(e2))).then(() => e(478466)));
}, 555521, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3jv15yyl782v_.js"].map((e2) => t.l(e2))).then(() => e(418788)));
}, 274264, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1ad1ingy0ft3d.js"].map((e2) => t.l(e2))).then(() => e(450509)));
}, 166929, (t) => {
  "use strict";
  var e = t.i(736980), a = t.i(124323), s = t.i(402848);
  t.s(["f", 0, function(t2, i, l) {
    let [m, n] = (0, a.f)(l?.in, t2, i), c = (m - n) / s.r;
    return (0, e.f)(l?.roundingMethod)(c);
  }]);
}, 859766, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3i8dhqf8mmj5b.js"].map((e2) => t.l(e2))).then(() => e(841037)));
}, 513918, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/31-2cx7-atw1e.js"].map((e2) => t.l(e2))).then(() => e(992649)));
}, 580392, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0wlcbkqpbdgv9.js"].map((e2) => t.l(e2))).then(() => e(146583)));
}, 274363, (t) => {
  "use strict";
  var e = t.i(391398), a = t.i(613616), s = t.i(985390), i = t.i(350807);
  let l = ({ children: t2, withFooter: l2, isViewOnly: m }) => (0, e.jsxs)(a.f, { direction: "column", width: "100%", height: "100%", minHeight: "var(--100vh)", bgColor: "gray.50", color: "gray.700", sx: { "@media print": { backgroundColor: "transparent !important" } }, children: [!(0, i.v)() && (0, e.jsx)(s.d, { isViewOnly: m }), (0, e.jsx)(a.f, { zIndex: "1", id: "main", flex: "1", justifyContent: "center", alignItems: "center", direction: "column", position: "relative", children: t2 }), l2 && (0, e.jsxs)(a.f, { fontSize: "12px", color: "gray.400", pb: 8, id: "footer", justifyContent: "center", children: ["\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Gamma Tech, Inc."] })] });
  t.s(["f", 0, function(t2, a2 = { withFooter: false, isViewOnly: false }) {
    let { withFooter: s2, isViewOnly: i2 } = a2, m = (a3) => (0, e.jsx)(l, { withFooter: s2, isViewOnly: i2, children: (0, e.jsx)(t2, { ...a3 }) });
    return "getInitialProps" in t2 && (m.getInitialProps = t2.getInitialProps), m;
  }]);
}, 600584, (t) => {
  "use strict";
  var e = t.i(391398), a = t.i(203828), s = t.i(191788), i = t.i(618867);
  t.i(185340);
  var l = t.i(976154);
  t.i(500711);
  var m = t.i(500190), n = t.i(418755), c = t.i(143397), r = t.i(256266), u = t.i(576897), o = t.i(96889);
  t.s(["f", 0, function(t2) {
    return (0, s.memo)((h) => {
      let b = (0, c.f)(), { push: p, query: v } = (0, a.useRouter)(), j = "sites-dashboard" === v.ref, k = v.defaultFormat, d = "string" == typeof v.folderId ? v.folderId : void 0, P = (0, n.g)(i.K), f = (0, s.useCallback)((t3, e2) => {
        let { generateId: a2 = "", ref: s2, channelId: i2 } = e2 || {}, l2 = new URLSearchParams({ ...s2 && { ref: s2 }, ...i2 && { channelId: i2 }, ...d && { folderId: d }, ...k && { defaultFormat: k } }).toString(), m2 = l2 ? `?${l2}` : "";
        switch (t3) {
          case "createWithAI":
            p(`/create${m2}`);
            break;
          case "createImport":
            p(`/create/import${m2}`);
            break;
          case "createImportPpt":
            p(`/create/import-ppt/${a2}${m2}`);
            break;
          case "createPaste":
            p(`/create/paste${m2}`);
            break;
          case "createStudio":
            p(`/create/studio/${a2}${m2}`);
            break;
          case "createGenerate":
            p(`/create/generate/${a2}${m2}`);
            break;
          case "legacyGuidedMode":
            p(`/generate${m2}`);
            break;
          case "promptEditor":
            p(`/generate/${a2}${m2}`);
            break;
          case "home":
            p("/");
            break;
          case "remixPromptEditor":
            p(`/remix/${a2}${m2}`);
            break;
          case "createFromTemplate":
            p(`/create/from-template${m2}`);
            break;
          default:
            throw Error("invalid screen");
        }
      }, [p, k, d]), g = (0, s.useMemo)(() => ({ goToScreen: f, onDocGenerationLoaded: (t3) => {
        let e2 = (0, u.U)({ id: t3, generationType: P || l.ee.Generate });
        (0, m.K)({ pathname: e2, emitChange: false });
      }, navEnabled: true, webpageOnly: j, isInModal: false, themeSelectionMode: (0, r.r)() ? "fullPage" : "condensed", defaultFormat: k }), [f, j, k, P]);
      return "loggedOut" === b ? null : (0, e.jsx)(o.S.Provider, { value: g, children: (0, e.jsx)(t2, { ...h }) });
    });
  }]);
}, 944445, (t) => {
  "use strict";
  var e = t.i(191788);
  let a = (0, t.i(124896).$)(() => ({ count: 0 }));
  t.s(["$", 0, () => {
    (0, e.useEffect)(() => (a.setState((t2) => ({ count: t2.count + 1 })), () => {
      a.setState((t2) => ({ count: t2.count - 1 }));
    }), []);
  }, "q", 0, () => a((t2) => t2.count > 0)]);
}, 824334, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1b49_cjlcnfk_.js"].map((e2) => t.l(e2))).then(() => e(532235)));
}, 910158, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/402ucffh78v2f.js"].map((e2) => t.l(e2))).then(() => e(818026)));
}, 864576, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1biu-rgru9bhl.js"].map((e2) => t.l(e2))).then(() => e(921723)));
}, 346744, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3fisg11az7_-x.js"].map((e2) => t.l(e2))).then(() => e(540216)));
}, 636635, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1tath7lu8zg_-.js"].map((e2) => t.l(e2))).then(() => e(918065)));
}, 311501, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/41ooqfv2l52n_.js"].map((e2) => t.l(e2))).then(() => e(375853)));
}, 701625, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/10-rv1j_8muqz.js"].map((e2) => t.l(e2))).then(() => e(934590)));
}, 128536, (t) => {
  t.v((t2) => Promise.resolve().then(() => t2(881258)));
}, 199666, (t) => {
  t.v((t2) => Promise.resolve().then(() => t2(974472)));
}, 524965, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0mbq0jdoy2680.js"].map((e2) => t.l(e2))).then(() => e(548193)));
}, 965852, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3lf35fiarvdx0.js"].map((e2) => t.l(e2))).then(() => e(937054)));
}, 665026, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/2an8du-4c3_lg.js"].map((e2) => t.l(e2))).then(() => e(122230)));
}, 118910, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0lqf_f-c-e_hd.js"].map((e2) => t.l(e2))).then(() => e(353841)));
}, 207253, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3hqulhrc95drk.js"].map((e2) => t.l(e2))).then(() => e(842047)));
}, 77357, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/21u9y04s22xxt.js"].map((e2) => t.l(e2))).then(() => e(693485)));
}, 657249, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/32o6c9n2y66c5.js"].map((e2) => t.l(e2))).then(() => e(49470)));
}, 139319, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0lovs-572dcvc.js"].map((e2) => t.l(e2))).then(() => e(779054)));
}, 163507, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1ogeqp8qgu0g0.js"].map((e2) => t.l(e2))).then(() => e(460175)));
}, 656713, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/43qywykvfvlit.js"].map((e2) => t.l(e2))).then(() => e(59390)));
}, 657030, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3irsctl9jql1h.js"].map((e2) => t.l(e2))).then(() => e(959102)));
}, 774798, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3pk9u2ibpy0z8.js"].map((e2) => t.l(e2))).then(() => e(501382)));
}, 52780, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3-6v6uy8hl4a3.js"].map((e2) => t.l(e2))).then(() => e(443735)));
}, 892550, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/40b-zlp1mhx-g.js"].map((e2) => t.l(e2))).then(() => e(752692)));
}, 843304, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/2sq9fe4sxco_f.js"].map((e2) => t.l(e2))).then(() => e(387892)));
}, 924873, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0zb4-bbi172hm.js"].map((e2) => t.l(e2))).then(() => e(573175)));
}, 995367, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/022hkfij8sy_r.js"].map((e2) => t.l(e2))).then(() => e(958127)));
}, 94306, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1r-r89_rczl95.js"].map((e2) => t.l(e2))).then(() => e(737303)));
}, 357803, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0s-c-l8qi7dnx.js"].map((e2) => t.l(e2))).then(() => e(409141)));
}, 172489, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3nhj2mico7-cp.js"].map((e2) => t.l(e2))).then(() => e(518286)));
}, 810069, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3n9h7sujapoou.js"].map((e2) => t.l(e2))).then(() => e(184770)));
}, 385049, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/34cqv_kir5re5.js"].map((e2) => t.l(e2))).then(() => e(88712)));
}, 405902, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1uujf9-gqgs4s.js"].map((e2) => t.l(e2))).then(() => e(445883)));
}, 315583, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3l1mjq8w5cjfu.js"].map((e2) => t.l(e2))).then(() => e(286444)));
}, 858521, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/02rzgedw7gp8m.js"].map((e2) => t.l(e2))).then(() => e(430729)));
}, 93371, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1kaatlvxt67u-.js"].map((e2) => t.l(e2))).then(() => e(465264)));
}, 675031, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3_ysg2y4bag5-.js"].map((e2) => t.l(e2))).then(() => e(928827)));
}, 679317, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/00wk085tudo12.js"].map((e2) => t.l(e2))).then(() => e(961121)));
}, 781709, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3w_sm6cqmg7-m.js"].map((e2) => t.l(e2))).then(() => e(875709)));
}, 875403, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0yjm6klldytbb.js"].map((e2) => t.l(e2))).then(() => e(381498)));
}, 780525, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/05zvm786-y4-a.js"].map((e2) => t.l(e2))).then(() => e(61699)));
}, 735477, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3mrwh23q3y4wu.js"].map((e2) => t.l(e2))).then(() => e(923186)));
}, 627488, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1dqe_mngtluzo.js"].map((e2) => t.l(e2))).then(() => e(752993)));
}, 512788, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/2kj94uy-svfvg.js"].map((e2) => t.l(e2))).then(() => e(600073)));
}, 111991, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/2s1623_w14l5d.js"].map((e2) => t.l(e2))).then(() => e(42479)));
}, 327939, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/1nx8iktr7vrer.js"].map((e2) => t.l(e2))).then(() => e(300427)));
}, 927751, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0pqwpt4rqp8yt.js"].map((e2) => t.l(e2))).then(() => e(424368)));
}, 350344, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3bgll53i76xj1.js"].map((e2) => t.l(e2))).then(() => e(192229)));
}, 880015, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/23cj-uercbp55.js"].map((e2) => t.l(e2))).then(() => e(792172)));
}, 234394, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/2gmvj081gblo6.js"].map((e2) => t.l(e2))).then(() => e(105492)));
}, 582435, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/3pg7e12dhcwb8.js", "static/immutable/chunks/1lrqr2cynf7px.js", "static/immutable/chunks/0ys0hfzo1f51n.css", "static/immutable/chunks/0n4tuxhtoq2ck.css"].map((e2) => t.l(e2))).then(() => e(499262)));
}, 53538, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0r008tsowl_bv.js"].map((e2) => t.l(e2))).then(() => e(580154)));
}, 307639, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0r2fqetam1l7i.js"].map((e2) => t.l(e2))).then(() => e(286118)));
}, 535723, (t) => {
  t.v((e) => Promise.all(["static/immutable/chunks/0fsvbl-fbn2hv.js", "static/immutable/chunks/15u-p8ikgtfaz.js", "static/immutable/chunks/0760-k-9pibb9.css"].map((e2) => t.l(e2))).then(() => e(172953)));
}, 143397, (t) => {
  "use strict";
  var e = t.i(926990), a = t.i(191788);
  t.i(615835);
  var s = t.i(25747);
  t.s(["f", 0, () => {
    let { push: t2 } = (0, e.useRouter)(), { userStatus: i } = (0, s.G)();
    return (0, a.useEffect)(() => {
      "loggedOut" === i && t2(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`);
    }, [i, t2]), i;
  }]);
}, 383556, (t) => {
  "use strict";
  var e = t.i(391398), a = t.i(408122), s = t.i(958678), i = t.i(203828), l = t.i(274363), m = t.i(124598), n = t.i(828511), c = t.i(600584), r = t.i(45652);
  let u = (0, l.f)((0, c.f)(() => {
    let t2 = (0, i.useRouter)();
    return (0, r.Q)() && t2.isReady ? (0, e.jsxs)(e.Fragment, { children: [(0, e.jsx)(s.default, { children: (0, e.jsxs)("title", { children: [a.X._({ id: "ziAjHi" }), " | Gamma"] }) }), (0, e.jsx)(n.f, { id: t2.query.id, children: (0, e.jsx)(m.f, {}) })] }) : null;
  }));
  t.s(["default", 0, u]);
}]);
