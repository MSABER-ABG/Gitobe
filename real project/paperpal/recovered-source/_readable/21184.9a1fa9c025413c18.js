"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[21184], { 2353: (e, t, i) => {
  i.d(t, { X: () => u });
  var o = i(78773), n = i(70316), r = i(85046), a = i(89301), s = i(11445), l = i(78370);
  let c = s.z.string().uuid(), d = s.z.object({ sessionId: c }), u = (e2) => {
    let { getSessionId: t2 } = (function() {
      var e3;
      let { webApiClient: t3 } = (0, l.p)(), i3 = { browser: null != (e3 = (0, n.X5)().name) ? e3 : "unknown" };
      return { getSessionId: (e4) => t3.post("/api/v1/document/".concat(e4, "/session/start"), i3).then(d.parse).then((0, r._)("sessionId")) };
    })(), { data: i2, error: s2 } = (0, o.useQuery)({ queryKey: ["common-session-id"], queryFn: function() {
      return t2(e2);
    }, cacheTime: 0, refetchOnWindowFocus: false, refetchOnMount: false, enabled: !!e2 });
    return { error: s2 ? (0, a.F)(s2) : void 0, sessionId: i2 };
  };
}, 21184: (e, t, i) => {
  i.r(t), i.d(t, { SidebarNotification: () => w, SidebarNotificationComponent: () => v });
  var o = i(80263), n = i(74356), r = i(84566), a = i(77205), s = i(16669), l = i(14594), c = i(58973), d = i(77651), u = i(92590), p = i(26798), x = i(79781), h = i(53239), g = i(23287), f = i(65175);
  let m = (0, s.I4)("button", {}), y = (0, n.j)(m), v = () => {
    let [e2, t2] = (0, h.useState)(false), i2 = (0, g.F)(), { productName: n2 } = (0, a.Gz)(), s2 = (0, h.useMemo)(() => "success" === i2.name ? i2.documentId : "", [i2]), m2 = (0, u.G)(), { upgradeToPrimeState: v2 } = (0, p.n)({ api: f.kg.auth, on: { redirectToPrimeSucceeded: () => {
    } } }), { getNotifications: { data: w2 } } = (0, r.y)(), I = (0, h.useCallback)(() => {
      var e3;
      if ("paperpal-lifesciences-for-web" === n2) return +(null != m2 && !!m2.notificationSuggestion);
      let t3 = null != (e3 = null == w2 ? void 0 : w2.unreadNotificationsCount) ? e3 : 0;
      return (null == m2 ? void 0 : m2.notificationSuggestion) ? t3 + 1 : t3;
    }, [w2, n2, m2]);
    return (0, o.jsxs)(l.A.Root, { open: e2, onOpenChange: t2, children: [(0, o.jsx)(c.h, { tipInfo: "Notifications", children: (0, o.jsx)(l.A.Anchor, { children: (0, o.jsxs)(y, { trackingName: "sidebar-notification", "data-test-id": "sidebar-notification", "aria-label": "Notification", onClick: () => t2(!e2), className: "relative text-gray-11 w-6 h-6 flex items-center justify-center text-[14px] hover:text-gray-11 rounded !shrink-0 hover:bg-gray-5 transition-colors", children: [!!I() && (0, o.jsx)("span", { className: "absolute -top-1 -right-1 w-4 h-4 text-[10px] font-medium text-white rounded-full bg-red-9", children: I() }), (0, o.jsx)(d.I, { name: "bell", variant: "regular" })] }) }) }), (0, o.jsx)(l.A.Popup, { align: "start", sideOffset: 5, children: (0, o.jsx)("div", { className: "w-[326px] h-[400px] overflow-auto rounded-xl shadow-lg", children: (0, o.jsx)(x.z, { documentId: s2, notificationSuggestion: null == m2 ? void 0 : m2.notificationSuggestion, upgradeToPrimeState: v2, metadata: { app: n2 }, closeNotificationTray: () => t2(false) }) }) })] });
  }, w = (0, h.memo)(v);
}, 79781: (e, t, i) => {
  i.d(t, { z: () => k });
  var o = i(80263), n = i(84566), r = i(29685), a = i(2353), s = i(68579), l = i(22102), c = i(70316), d = i(16669), u = i(85753), p = i(70559), x = i(65e3), h = i(23965), g = i(77651), f = i(96850), m = i(53239), y = i(99380);
  let v = (0, d.I4)("div", { display: "flex", justifyContent: "space-between", padding: "12px", borderBottom: "1px solid ".concat(d.w4.colors.gray6), color: d.w4.colors.gray11, "& span": { color: d.w4.colors.gray12 } }), w = (0, d.I4)("div", { display: "flex", alignItems: "center", gap: 8, fontWeight: "500" }), I = (0, d.I4)("div", { display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", paddingTop: "40px", textAlign: "center" }), j = (0, d.I4)("div", { color: d.w4.colors.blue12, fontSize: 16, fontWeight: 600 }), b = (0, d.I4)("div", { color: d.w4.colors.gray11, fontSize: "15px", "& > span": { color: d.w4.colors.gray12 } }), N = (0, d.I4)("div", { paddingTop: 13, gap: 4 }), T = (0, d.I4)("div", { display: "flex", justifyContent: "center", alignItems: "center", margin: "auto" }), C = (0, d.I4)("div", { width: "100%", height: "1px", borderBottom: "1px solid ".concat(d.w4.colors.gray6) }), D = (0, d.I4)(u.$, { fontWeight: "500" }), R = (0, d.I4)("div", { cursor: "pointer", color: d.w4.colors.gray11, borderRadius: "8px", display: "flex", justifyContent: "center", padding: "8px", fontSize: "18px" }), E = (0, d.I4)("div", { display: "flex", flexDirection: "row", gap: 12 }), k = (e2) => {
    var t2, i2;
    let { documentId: d2, notificationSuggestion: u2, upgradeToPrimeState: k2, metadata: P, closeNotificationTray: S } = e2, { getNotifications: { data: _, isError: A, refetch: z, isLoading: W }, updateNotificationsAsync: O } = (0, n.y)(), M = (0, r.l)(0, "feed-notification").data, { sessionId: G } = (0, a.X)(d2), { updateRoute: F } = (0, s.G)(), L = (0, m.useCallback)((e3) => {
      var t3;
      return O({ notificationIds: e3 ? [e3] : (null == _ || null == (t3 = _.userNotificationTray) ? void 0 : t3.map((e4) => e4.notificationTrayId)) || [], sessionId: G });
    }, [null == _ ? void 0 : _.userNotificationTray, O, G]), H = (0, m.useMemo)(() => {
      var e3;
      let t3 = !!u2, i3 = !!(null == _ || null == (e3 = _.userNotificationTray) ? void 0 : e3.length);
      return !t3 && !i3;
    }, [null == _ || null == (t2 = _.userNotificationTray) ? void 0 : t2.length, u2]);
    return A ? (0, o.jsx)(p.d, { error: Error("Failed to fetch notifications"), email: "demo.user2@example.test", dismiss: z, stats: (0, c.tX)() }) : W ? (0, o.jsx)(T, { children: (0, o.jsx)(x.y, { size: 32 }) }) : (0, o.jsx)(l.o, { sectionName: "notification_tray", children: (0, o.jsxs)(y.FK, { children: [(0, o.jsx)(h.h, { height: 12 }), (0, o.jsxs)(v, { children: [(0, o.jsxs)(w, { children: [(0, o.jsx)(g.I, { name: "bell", variant: "solid", label: "Notifications" }), (0, o.jsx)("span", { children: "Notifications" })] }), (0, o.jsxs)(E, { children: [(0, o.jsx)(D, { size: "tiny", variant: "link", onClick: () => L(), disabled: H, dataId: "btn-mark-all-as-read", children: "Mark all as read" }), (0, o.jsx)(R, { "data-test-id": "cross-icon", onClick: () => S ? S() : F("language"), children: (0, o.jsx)(g.I, { height: 9, name: "x", variant: "regular" }) })] })] }), H ? (0, o.jsxs)(I, { children: [(0, o.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/notification/empty-box.svg", alt: "Empty Notification" }), (0, o.jsxs)(N, { children: [(0, o.jsx)(j, { children: "No new notifications" }), (0, o.jsx)(b, { children: "Currently, you haven\u2019t received any notifications" })] })] }) : (0, o.jsxs)(o.Fragment, { children: [(0, o.jsx)("div", { children: u2 && (0, o.jsx)(o.Fragment, { children: "tip" === u2.type ? (0, o.jsx)(u2.card, { state: u2.state, upgradeToPrimeState: k2, isPrime: null == M ? void 0 : M.isPrime, isWordPlugin: "paperpal-edit-for-word" === P.app, isGoogleAddon: "paperpal-edit-for-google-doc" === P.app }) : (0, o.jsx)(u2.card, { state: u2.state }) }) }), (0, o.jsx)("div", { children: null == _ || null == (i2 = _.userNotificationTray) ? void 0 : i2.map((e3) => (0, o.jsxs)(m.Fragment, { children: [(0, o.jsx)(f.O, { notificationData: e3, onCardClick: () => L(e3.notificationTrayId) }), (0, o.jsx)(C, {})] }, e3.notificationTrayId)) })] })] }) });
  };
}, 84566: (e, t, i) => {
  i.d(t, { y: () => s });
  var o = i(78773), n = i(79211), r = i(53239), a = i(78370);
  function s() {
    let { webApiClient: e2 } = (0, a.p)(), t2 = (0, n.e)(), i2 = (0, o.useQueryClient)(), s2 = (0, r.useCallback)(async () => e2.get("/api/v1/user/notification-tray"), [e2]), l = (0, r.useCallback)(async (t3) => {
      let { notificationIds: i3, sessionId: o2, page: n2 } = t3, r2 = "/api/v1/user/notification-tray/read-status";
      return n2 && (r2 += "?page=".concat(n2)), e2.put(r2, { notificationTrayIds: i3, readStatus: true, ...o2 && { sessionId: o2 } });
    }, [e2]);
    return { getNotifications: (0, o.useQuery)({ queryKey: ["notifications"], queryFn: s2, refetchOnMount: false, refetchOnWindowFocus: false, refetchOnReconnect: false, retry: false, enabled: true, onError: (e3) => {
      t2.pushError(e3, { type: "HttpError", context: { errorName: "GetNotifications" } });
    } }), updateNotificationsAsync: (0, o.useMutation)({ mutationKey: ["notifications"], mutationFn: l, onSuccess: (e3, t3) => {
      i2.setQueryData(["notifications"], (e4) => {
        if (!e4) return e4;
        let i3 = e4.userNotificationTray.map((e5) => t3.notificationIds.includes(e5.notificationTrayId) ? { ...e5, readStatus: true } : e5), o2 = e4.unreadNotificationsCount - t3.notificationIds.length;
        return { ...e4, userNotificationTray: i3, unreadNotificationsCount: Math.max(o2, 0) };
      });
    }, onError: (e3) => {
      t2.pushError(e3, { type: "HttpError", context: { errorName: "UpdateNotifications" } });
    } }).mutateAsync };
  }
}, 89301: (e, t, i) => {
  i.d(t, { F: () => a, L: () => s });
  var o = i(72619), n = i(92654);
  let r = ["CHAT_PDF_PAGE_LIMIT_EXCEEDED", "CHAT_PDF_PAGE_LIMIT_EXCEEDED_500", "PASSWORD_PROTECTED_DOCUMENT"];
  function a(e2, t2, i2) {
    let r2 = n.y.safeParse(e2);
    return r2.success ? { errorCode: r2.data.json.errorCode, errorReason: (function(e3, t3, i3) {
      switch (e3) {
        case "ASK_DYSON_PROCESSING_ERROR":
          return "Failed to process your request.";
        case "TRANSLATION_INVALID_TARGET_LANGUAGE":
          return o.vC;
        case "TRANSLATION_WORD_COUNT_EXCEEDED":
          return o.vY;
        case "WORD_COUNT_ERROR":
          var n2;
          if ((null == i3 ? void 0 : i3.feature) === "TRIM" || (null == i3 ? void 0 : i3.feature) === "WRITE") return "Some fields do not have the required word count" === t3 ? (null == i3 ? void 0 : i3.maximumWordCount) === "null" ? "Make sure the preceding sentence contains at least 10 words of text." : "Please ensure your text is between ".concat(null == i3 ? void 0 : i3.minimumWordCount, " - ").concat(null == i3 ? void 0 : i3.maximumWordCount, " words.") : "The text entered should have at least 10 words." === t3 ? "Make sure the preceding sentence contains at least 10 words of text." : "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
          switch (e3) {
            case "PAPERPAL_GEN_ERROR":
              return "We have just encountered a hiccup in processing your text. This might be due to the high interest we\u2019re seeing on Write or perhaps a technical error. We apologize for the inconvenience. Please try again in a while.";
            case "PAYMENT_REQUIRED":
              return "Please upgrade to continue writing with Paperpal";
            case "HTTP_INTERNAL_SERVER_ERROR":
              return "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
            case "USER_TOKEN_INVALID":
              return "Something went wrong. Please refresh the page to continue.";
            case "LLM_BAD_REQUEST":
              return (null == i3 ? void 0 : i3.reason) === "Empty file passed" ? "The attached file appears to be empty. Please try with another file." : (null == i3 ? void 0 : i3.reason) || "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
            case "LANGUAGE_DETECTOR_PROCESSING_ERROR":
              return null != (n2 = null == i3 ? void 0 : i3.errorReason) ? n2 : "Something went wrong while detecting the language. Please try again.";
            default:
              return (null == i3 ? void 0 : i3.errorReason) || "We\u2019re sorry; we\u2019re experiencing a hiccup at the moment. Please try again in some time.";
          }
        default:
          return t3;
      }
    })(r2.data.json.errorCode, r2.data.json.errorReason, r2.data.json.errorDetails), errorDetails: r2.data.json.errorDetails } : { errorCode: "TRY_AGAIN", errorReason: i2 || "We have just encountered a hiccup in processing your text. This might be due to the high interest we're seeing on ".concat(t2 || "Paperpal", " or a technical error. We apologize for the inconvenience. Please try again in a while.") };
  }
  function s(e2) {
    return !!r.includes(e2);
  }
}, 92654: (e, t, i) => {
  i.d(t, { y: () => n });
  var o = i(11445);
  let n = o.z.object({ json: o.z.object({ errorCode: o.z.string(), errorReason: o.z.string(), errorDetails: o.z.record(o.z.string()) }) });
}, 96850: (e, t, i) => {
  i.d(t, { O: () => p });
  var o = i(80263), n = i(74356), r = i(53239), a = i(21562), s = i(16669), l = i(23965), c = i(85753), d = i(84392);
  let u = (e2) => {
    let t2 = new Date(e2), i2 = /* @__PURE__ */ new Date(), o2 = Math.floor((t2.getTime() - i2.getTime()) / 864e5);
    return o2 < 1 ? "few hours" : 1 === o2 ? "1 day" : "".concat(o2, " days");
  }, p = (e2) => {
    let { notificationData: t2, onCardClick: i2, isCardPopup: n2 = false } = e2, { title: d2, description: p2, category: R, button: E, showEndAt: k, imgSrc: P, imgAltText: S, imgPosition: _ } = t2.metadata, A = (0, r.useCallback)(() => i2 && !t2.readStatus ? i2() : Promise.resolve(), [t2.readStatus, i2]);
    return (0, o.jsxs)(x, { imgPosition: _, onClick: n2 ? void 0 : A, trackingName: d2, trackingProperties: { typeofCTA: "Card", CTALabel: d2 }, "data-test-id": "notification-card-".concat(d2), isCardPopup: n2, isNotificationRead: true === t2.readStatus, children: [(P && "top" === _ || "bottom" === _) && (0, o.jsx)(D, { children: (0, o.jsx)("img", { src: P, width: "420px", alt: S || "" }) }), (0, o.jsxs)(T, { children: [(0, o.jsxs)(h, { children: [d2 && (0, o.jsx)(g, { children: d2 }), !n2 && i2 && !t2.readStatus && (0, o.jsx)(a.Bc, { delayDuration: 0, skipDelayDuration: 0, children: (0, o.jsxs)(a.sb, { children: [(0, o.jsx)(a.k$, { css: { all: "initial" }, "data-test-id": "tooltip mark as read", "aria-label": "mark-as-read", children: (0, o.jsx)(y, { children: (0, o.jsx)(v, {}) }) }), (0, o.jsxs)(a.ZI, { css: { color: s.w4.colors.blue9, background: s.w4.colors.gray1, border: "1px solid ".concat(s.w4.colors.gray6), "& > span > svg": { fill: s.w4.colors.blue9 } }, children: ["Mark as read", (0, o.jsx)(a.PR, {})] })] }) })] }), (0, o.jsx)(l.h, { height: 8 }), (0, o.jsxs)(I, { children: [(0, o.jsxs)(j, { imgPosition: _, children: [(0, o.jsxs)(b, { children: [p2 && (0, o.jsx)(C, { children: p2 }), (null == E ? void 0 : E.text) && (0, o.jsx)(N, { children: (0, o.jsx)(c.$, { ...E, trackingName: d2, dataId: "notification-btn-".concat(E.text), onClick: async (e3) => {
      e3.preventDefault(), e3.stopPropagation(), await A(), E.href && window.open(E.href, E.target || "_self");
    }, children: null == E ? void 0 : E.text }) })] }), (P && "left" === _ || "right" === _) && (0, o.jsx)("img", { src: P, style: { width: "48px", height: "48px" }, alt: S || "" })] }), (0, o.jsxs)(f, { size: "tiny", children: [R && (0, o.jsxs)(o.Fragment, { children: [(0, o.jsx)("span", { children: R }), (0, o.jsx)(m, { children: "." })] }), t2.startAt && (0, o.jsxs)("span", { children: [(function(e3) {
      let t3 = new Date(e3), i3 = (/* @__PURE__ */ new Date()).getTime() - t3.getTime(), o2 = Math.floor(i3 / 6e4), n3 = Math.floor(i3 / 36e5), r2 = Math.floor(i3 / 2592e6), a2 = Math.floor(i3 / 864e5), s2 = Math.floor(a2 / 7);
      return o2 < 60 ? "".concat(o2, " min").concat(1 !== o2 ? "s" : "") : n3 < 24 ? "".concat(n3, " hour").concat(1 !== n3 ? "s" : "") : a2 < 7 ? "".concat(a2, " day").concat(1 !== a2 ? "s" : "") : a2 < 30 ? "".concat(s2, " week").concat(1 !== s2 ? "s" : "") : "".concat(r2, " month").concat(1 !== r2 ? "s" : "");
    })(t2.startAt), " ago"] }), k && t2.endAt && (0, o.jsxs)(w, { children: ["Expires in ", u(t2.endAt)] })] })] })] })] });
  }, x = (0, n.j)((0, s.I4)("div", { display: "flex", flexDirection: "column", padding: "16px 12px 8px", gap: "8px", variants: { imgPosition: { right: {}, left: {}, top: {}, bottom: { flexDirection: "column-reverse" } }, isCardPopup: { true: { cursor: "default", "&:hover": { background: "none" } }, false: { "&:hover": { background: s.w4.colors.blue2 } } }, isNotificationRead: { true: { cursor: "default" }, false: { cursor: "pointer" } } } })), h = (0, s.I4)("div", { display: "flex", justifyContent: "space-between", gap: "8px", marginRight: "40px" }), g = (0, s.I4)("div", { fontSize: "14px", lineHeight: "18px", fontWeight: 500, "@maxHeight700": { fontSize: "12px" }, "@media (max-width: 1280px)": { fontSize: "12px" } }), f = (0, s.I4)(d.P, { display: "flex", alignItems: "center", gap: "4px", paddingRight: "20px", "@maxHeight700": { display: "none" }, "@media (max-width: 1280px)": { display: "none" } }), m = (0, s.I4)("span", { fontWeight: 700, width: "2px", height: "2px", background: s.w4.colors.gray11, borderRadius: "50%", display: "inline-block", textIndent: "-10px", overflow: "hidden" }), y = (0, s.I4)("div", { position: "relative", cursor: "pointer" }), v = (0, s.I4)("div", { width: "13px", height: "13px", background: s.w4.colors.blue9, border: "1px solid ".concat(s.w4.colors.gray1), borderRadius: "50%", boxShadow: "inset 0 0 0 2px ".concat(s.w4.colors.gray1), "&:hover": { border: "1px solid ".concat(s.w4.colors.gray6) }, variants: { active: { true: { border: "1px solid ".concat(s.w4.colors.gray6) } } } }), w = (0, s.I4)("span", { color: s.w4.colors.red10, marginLeft: "10px" }), I = (0, s.I4)("div", { display: "flex", flexDirection: "column", gap: "8px" }), j = (0, s.I4)("div", { display: "flex", gap: "15px", paddingRight: "15px", variants: { imgPosition: { right: { paddingRight: "32px" }, left: { flexDirection: "row-reverse" }, top: {}, bottom: {} } } }), b = (0, s.I4)("div", { display: "flex", flexDirection: "column", gap: "8px", flex: "1" }), N = (0, s.I4)("div", { display: "flex" }), T = (0, s.I4)("div", { display: "flex", flexDirection: "column" }), C = (0, s.I4)(d.P, { fontSize: "14px", lineHeight: "24px", color: s.w4.colors.gray11, "@maxHeight700": { fontSize: "12px", lineHeight: "20px" }, "@media (max-width: 1280px)": { fontSize: "12px", lineHeight: "20px" } }), D = (0, s.I4)("div", { "@maxHeight700": { display: "none" }, "@media (max-width: 1280px)": { display: "none" } });
}, 99380: (e, t, i) => {
  i.d(t, { B$: () => y, C$: () => C, FK: () => p, HB: () => I, Tn: () => g, Zo: () => v, av: () => x, c7: () => f, cg: () => m, oR: () => h });
  var o = i(80263), n = i(20417), r = i(16669), a = i(14866), s = i(50692), l = i(59447), c = i(84392), d = i(98414), u = i(53239);
  let p = (0, r.I4)("div", { overflowY: "auto", overflowX: "hidden", flexGrow: 1, display: "flex", flexDirection: "column" }), x = (0, r.I4)(a.Content, { outline: "none", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative", "&[data-state=active]": { flexGrow: 1 } }), h = (0, r.I4)("div", { position: "relative", display: "flex", flexDirection: "column", flexGrow: 1, overflow: "hidden" }), g = (0, r.I4)("div", { position: "absolute", inset: 0, zIndex: 100, display: "flex", flexDirection: "column", overflow: "hidden", backgroundColor: r.w4.colors.white }), f = (0, r.I4)("div", { position: "sticky", top: 0, zIndex: 1, backgroundColor: r.w4.colors.white, "&:after": { pointerEvents: "none", content: "", display: "block", width: "100%", height: (0, s.D)(16), position: "absolute", left: 0, bottom: "-".concat((0, s.D)(16)), zIndex: 1 }, variants: { isMinimal: { true: { paddingInline: (0, s.D)(6) } }, isMobileWeb: { false: { "&:after": { background: "linear-gradient(\n          0deg, rgba(255,255,255,0) 0%,\n          rgba(255,255,255,1) 80%,\n          rgba(255,255,255,1) 100%\n        )" } } } } }), m = (0, r.I4)("div", { position: "sticky", bottom: 0, marginTop: "auto", "&:before": { pointerEvents: "none", content: "", display: "block", width: "100%", height: (0, s.D)(16), position: "absolute", left: 0, top: "-".concat((0, s.D)(16)) }, variants: { isMobileWeb: { false: { "&:before": { background: "linear-gradient(\n            180deg, rgba(255,255,255,0) 0%,\n            rgba(255,255,255,1) 80%,\n            rgba(255,255,255,1) 100%\n          )" } } } } }), y = (0, r.I4)("div", { containerType: "inline-size", display: "flex", flexDirection: "column", flexGrow: 1, overflow: "hidden" }), v = (0, r.I4)(a.Root, { position: "relative", display: "flex", flexDirection: "row-reverse", overflow: "hidden", flexGrow: 1 }), w = (0, r.I4)(l.B, { paddingInline: (0, s.D)(16) });
  w.displayName = "CardStackRoot";
  let I = (0, u.memo)((e2) => {
    let { template: t2 = "default", children: i2 } = e2;
    return (0, o.jsx)(w, { direction: "column", spacing: 16, css: { ..."minimal" === t2 && { gap: (0, s.D)(0), paddingInline: (0, s.D)(10) } }, children: (0, o.jsx)(d.N, { children: i2 }) });
  }), j = (0, r.I4)("div", { display: "flex", flexDirection: "column", gap: "30px", marginTop: "16px", alignItems: "center", justifyContent: "flex-end", paddingBottom: "40px" }), b = (0, r.I4)("div", { display: "flex", flexDirection: "column", gap: "20px", maxWidth: "220px" }), N = (0, r.I4)(c.P, { fontSize: "12px", fontFamily: "IBM Plex Sans", fontWeight: 500, textAlign: "center", color: r.w4.colors.gray11 }), T = (0, r.I4)("img", { margin: "auto", width: "100px", height: "80px" }), C = (e2) => {
    let { text: t2 } = e2, { t: i2 } = (0, n.B)("edit-feed");
    return (0, o.jsx)(j, { children: (0, o.jsxs)(b, { children: [(0, o.jsx)(T, { src: "https://cdn.paperpal.com/assets/images/features/edit-empty-illustration.webp", alt: "Word count exceeded" }), (0, o.jsx)(N, { size: "tiny", children: null != t2 ? t2 : i2("bottom_grammar_suggestion_card_text", "Grammar suggestions will appear here once you have some text on the editor") })] }) });
  };
} }]);
