"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[30964], { 3021: (e, i, t) => {
  t.d(i, { K: () => c });
  var n = t(80263), o = t(90425), a = t(16669), l = t(50692), s = t(85753), r = t(77651), d = t(21562);
  let c = (e2) => {
    let { onClick: i2, loading: t2, name: l2, disabled: s2, selected: c2, variant: x, label: u, isMinimalScreen: m, disableGa4Tracking: g, supportMobileTap: p } = e2;
    return (0, n.jsxs)(d.sb, { supportMobileTap: p, children: [(0, n.jsx)(d.k$, { asChild: true, children: (0, n.jsx)(h, { disabled: s2, onClick: i2, loading: t2, color: "tertiary", size: "small", isMinimalScreen: m, dataId: l2, disableGa4Tracking: g, children: (0, n.jsx)(o.P.div, { animate: { scale: c2 ? 1.2 : 1, color: s2 ? a.w4.colors.gray7.value : c2 ? a.w4.colors.blue11.value : a.w4.colors.gray11.value, opacity: s2 ? "20%" : "100%", width: 20, height: 20 }, children: (0, n.jsx)(r.I, { label: u, name: l2, variant: x, width: 20, height: 20 }) }) }) }), u && (0, n.jsx)(d.KL, { children: (0, n.jsxs)(d.ZI, { size: "big", children: [(0, n.jsx)(d.PR, {}), (0, n.jsx)("span", { children: u })] }) })] });
  }, h = (0, a.I4)(s.$, { paddingTop: "10px !important", paddingBottom: "10px !important", paddingLeft: "10px !important", paddingRight: "10px !important", borderRadius: (0, l.D)(6), border: "1px solid ".concat(a.w4.colors.gray1), "&:hover": { border: "1px solid ".concat(a.w4.colors.gray7), background: a.w4.colors.gray2 }, "@smallHeight": { paddingTop: "4px !important", paddingBottom: "4px !important" }, variants: { isMinimalScreen: { true: { paddingTop: "4px !important", paddingBottom: "4px !important", paddingLeft: "4px !important", paddingRight: "4px !important" } } } });
}, 30964: (e, i, t) => {
  t.d(i, { G: () => V });
  var n = t(80263), o = t(78773), a = t(98414), l = t(53239), s = t(21562), r = t(20417), d = t(90425), c = t(16669), h = t(75751), x = t(74340), u = t(84392), m = t(50692);
  let g = (0, c.I4)("div", { display: "flex", alignItems: "center", gap: (0, m.D)(4), minHeight: 45 }), p = (0, c.I4)(d.P.div, { display: "flex", alignItems: "center", flex: 1, justifyContent: "center", gap: (0, m.D)(4) }), k = (0, c.I4)(d.P.div, { display: "flex", gap: (0, m.D)(4), "@smallHeight": { paddingBlock: (0, m.D)(4) }, variants: { isChatPdf: { true: { backgroundColor: c.w4.colors.blue2 } }, selected: { true: { backgroundColor: c.w4.colors.gray2, borderRadius: (0, m.D)(6) } }, isMinimalScreen: { true: { paddingLeft: (0, m.D)(8), paddingRight: (0, m.D)(0) } } } });
  var b = (function(e2) {
    return e2.Intro = "intro", e2.Comment = "comment", e2.Success = "success", e2.Error = "error", e2;
  })({}), j = t(10753), f = t(77651), w = t(44867), v = t(23965), y = t(86666);
  let C = (0, c.I4)("div", { display: "flex", alignItems: "center", gap: (0, m.D)(12), paddingBlock: (0, m.D)(12), borderBottom: "1px solid ".concat(c.w4.colors.gray4), variants: { isLast: { true: { borderBottom: "none" } } } }), D = (0, c.I4)("label", { cursor: "pointer", flex: 1 }), S = (0, c.I4)("div", { display: "flex", alignItems: "center", gap: (0, m.D)(8) }), T = (0, c.I4)("button", { all: "unset", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: (0, m.D)(4), borderRadius: (0, m.D)(4), variants: { isLast: { true: { borderBottom: "none" } } }, "&:hover": { backgroundColor: c.w4.colors.gray3 } }), I = (e2) => {
    let { options: i2, handleBack: t2, selectedOptions: o2, onToggle: a2 } = e2;
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)(S, { children: [(0, n.jsx)(T, { onClick: t2, children: (0, n.jsx)(f.I, { name: "arrowLeft", variant: "regular" }) }), (0, n.jsx)(u.OH, { css: { fontSize: (0, m.D)(14) }, children: "Tell us what didn't work" })] }), (0, n.jsx)(v.h, { height: 8 }), i2.map((e3, t3) => (0, n.jsxs)(C, { isLast: t3 === i2.length - 1, children: [(0, n.jsx)(y.S, { size: "small", variant: "yellow", checked: o2.includes(e3), onCheckedChange: () => a2(e3) }), (0, n.jsx)(D, { onClick: () => a2(e3), children: (0, n.jsx)(u.P, { size: "small", children: e3 }) })] }, t3))] });
  }, M = "Something else?", P = (e2) => {
    let { like: i2, dislike: t2, commentText: o2, likeOrDislike: a2, setCommentText: s2, comment: d2, title: c2 = "Take a moment to let us know what you think!", likeText: x2, dislikeText: g2, dislikeOptions: p2, resetLikeDislike: k2 } = e2, { t: b2 } = (0, r.B)("design-system"), [y2, C2] = (0, l.useState)([]), D2 = "dislike" === a2 && p2 && p2.length > 0, S2 = D2 ? [...p2, M] : [], T2 = "none" === a2 ? b2("share_feedback_placeholder", "Share your insights here") : "like" === a2 ? "Love it" === x2 ? "Tell us why you love it" : "Tell us why you like it" : "Not good" === g2 ? D2 ? "Please elaborate" : "Tell us why you dislike it" : "What can we do to improve?";
    return (0, n.jsxs)(j.Z.Container, { color: "white", selected: true, children: [!D2 && (0, n.jsxs)(n.Fragment, { children: [(0, n.jsxs)(j.Z.Header, { color: "yellow", children: [(0, n.jsx)(j.Z.HeaderIcon, { icon: (0, n.jsx)(f.I, { name: "star", variant: "solid" }) }), (0, n.jsx)(j.Z.Title, { children: (0, n.jsx)(u.OH, { children: b2("share_feedback", "Share your feedback") }) })] }), (0, n.jsx)(j.Z.Body, { children: c2 }), (0, n.jsx)(v.h, { height: 12 }), (0, n.jsx)(j.Z.Actions, { color: "yellow", orientation: "vertical", actions: [{ content: [(0, n.jsx)(f.I, { name: "thumbsUp", variant: "solid" }), x2], onClick: () => {
      i2();
    }, state: "like" === a2 ? "selected" : "idle" }, { content: [(0, n.jsx)(f.I, { name: "thumbsDown", variant: "solid" }), g2], onClick: () => {
      t2();
    }, state: "dislike" === a2 ? "selected" : "idle" }] }), (0, n.jsx)(j.Z.ActionsSeparator, { orientation: "horizontal" })] }), (0, n.jsxs)(h.az, { css: { paddingBlockStart: (0, m.D)(12), paddingInline: (0, m.D)(12) }, children: [D2 && (0, n.jsx)(I, { options: S2, selectedOptions: y2, onToggle: (e3) => {
      C2((i3) => i3.includes(e3) ? i3.filter((i4) => i4 !== e3) : [...i3, e3]);
    }, handleBack: () => {
      C2([]), s2(""), null == k2 || k2();
    } }), !D2 && (0, n.jsx)(v.h, { height: 8 }), (0, n.jsx)(h.az, { css: { paddingLeft: D2 ? (0, m.D)(24) : 0 }, children: (0, n.jsx)(w.pd, { name: "feedback-text", type: "text", onChange: (e3) => {
      if (s2(e3.target.value), !e3.target.value) return void C2((e4) => e4.filter((e5) => e5 !== M));
      D2 && C2((e4) => e4.includes(M) ? e4 : [...e4, M]);
    }, placeholder: T2 }) })] }), (0, n.jsx)(j.Z.Actions, { color: "yellow", orientation: "horizontal", actions: [{ state: D2 && !y2.length || "none" === a2 ? "disabled" : "idle", content: [(0, n.jsx)(f.I, { name: "paperPlane", variant: "solid" }), b2("send", "Send")], onClick: () => {
      D2 ? d2(o2, y2.filter((e3) => e3 !== M)) : d2(o2);
    } }] })] });
  };
  var L = t(3021), B = t(85753), z = t(65e3);
  let O = (e2) => {
    let { reset: i2 } = e2;
    return (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(h.az, { as: "span", css: { color: c.w4.colors.red11.value }, children: (0, n.jsx)(f.I, { name: "exclamationCircle", variant: "regular" }) }), (0, n.jsx)(u.P, { css: { color: c.w4.colors.red11.value }, children: "Whoops, something went wrong," }), (0, n.jsx)(B.$, { onClick: i2, variant: "link", children: "Try again." })] });
  }, Z = () => (0, n.jsxs)(H, { color: "white", selected: true, children: [(0, n.jsxs)(j.Z.Header, { color: "yellow", children: [(0, n.jsx)(j.Z.HeaderIcon, { icon: (0, n.jsx)(z.y, { size: 12 }) }), (0, n.jsx)(j.Z.Title, { children: (0, n.jsx)(u.OH, { children: "Sending feedback" }) })] }), (0, n.jsx)(v.h, { height: 12 })] }), E = () => (0, n.jsxs)(H, { color: "white", selected: true, children: [(0, n.jsxs)(j.Z.Header, { color: "green", children: [(0, n.jsx)(j.Z.HeaderIcon, { icon: (0, n.jsx)(f.I, { name: "check", variant: "solid", label: "Check" }) }), (0, n.jsx)(j.Z.Title, { children: (0, n.jsx)(u.OH, { children: "Feedback sent" }) })] }), (0, n.jsx)(v.h, { height: 12 })] }), R = (e2) => {
    let { children: i2, delay: t2 } = e2;
    return (0, n.jsx)(p, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0, transition: { delay: t2 } }, children: i2 });
  }, H = (0, c.I4)(j.Z.Container, { border: "none", boxShadow: "none !important" }), F = (e2) => {
    let { commentText: i2, setCommentText: t2, likeOrDislike: o2, comment: m2, like: g2, screen: p2, dislike: j2, loading: f2, status: w2, closeDialog: v2, dialogStatus: y2, setDialogStatus: C2, hideText: D2, isChatPdf: S2, buttonContainerStyle: T2, isMobileWeb: I2 = false, toggleBottomDrawer: M2, isExtension: B2 = false, disableGa4Tracking: z2 = false, feedbackTitle: O2, dislikeOptions: R2, resetLikeDislike: H2 } = e2, { t: F2 } = (0, r.B)("design-system");
    return (0, l.useEffect)(() => {
      M2 && (p2 === b.Comment || p2 === b.Error || p2 === b.Success ? M2(0.95) : M2(0.5));
    }, [p2, M2]), (0, n.jsxs)(n.Fragment, { children: ["intro" === p2 && (0, n.jsxs)(a.N, { mode: "sync", children: [D2 ? null : (0, n.jsx)(d.P.div, { style: { overflow: "hidden", whiteSpace: "nowrap" }, exit: { width: 0, opacity: 0 }, transition: { type: "linear" }, animate: { width: "auto", opacity: 1 }, children: (0, n.jsx)(u.P, { size: "small", children: F2("help_us_improve_label", "Help us improve") }) }, "rate-result"), (0, n.jsx)(k, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, isChatPdf: S2, css: { ...T2, backgroundColor: (null == T2 ? void 0 : T2.backgroundColor) || c.w4.colors.white }, children: (0, n.jsxs)(s.Bc, { children: [(0, n.jsx)(d.P.div, { children: (0, n.jsx)(L.K, { selected: "like" === o2, onClick: g2, label: "Like", disabled: f2 || "idle" !== w2, name: "thumbsUp", variant: "like" === o2 ? "solid" : "regular", "aria-label": "Positive feedback", disableGa4Tracking: z2 }) }, "like-button"), (0, n.jsx)(d.P.div, { children: (0, n.jsx)(L.K, { selected: "dislike" === o2, onClick: j2, disabled: f2 || "idle" !== w2, label: "Dislike", name: "thumbsDown", variant: "dislike" === o2 ? "solid" : "regular", "aria-label": "Negative feedback", disableGa4Tracking: z2 }) }, "dislike-button")] }) }, "buttons")] }), (p2 === b.Comment || p2 === b.Error || p2 === b.Success) && (0, n.jsx)(x.y, { onClose: () => {
      v2();
    }, style: I2 ? "bottomSheetOverlay" : "popover", shadowDOMCompatMode: B2, children: (0, n.jsx)(h.az, { css: { maxWidth: "360px" }, children: "sending" === y2 ? (0, n.jsx)(Z, {}) : "sent" === y2 ? (0, n.jsx)(E, {}) : (0, n.jsx)(P, { like: g2, dislike: j2, likeOrDislike: o2, setCommentText: t2, commentText: i2, comment: (e3, i3) => {
      C2("sending"), m2({ comment: e3, like: "like" === o2, checklist: i3 });
    }, title: O2 || F2("share_feedback_title", "Take a moment to let us know what you think!"), likeText: F2("like", "Love it"), dislikeText: F2("dislike", "Not good"), dislikeOptions: R2, resetLikeDislike: H2 }) }) })] });
  };
  var _ = t(42775), G = t(14594), N = t(65858);
  let W = (e2) => {
    let { commentText: i2, setCommentText: t2, likeOrDislike: o2, comment: r2, like: d2, screen: c2, dislike: h2, loading: x2, status: u2, dialogStatus: g2, setDialogStatus: p2, isChatPdf: b2, isMinimalScreen: j2, isExtension: f2 = false, disableGa4Tracking: w2 = false, isComingOnModal: v2 = false, isMobileWeb: y2 = false } = e2, C2 = (0, l.useRef)(null), [D2, S2] = (0, l.useState)(false), [T2, I2] = (0, l.useState)(null);
    (0, l.useLayoutEffect)(() => {
      if (!f2) return;
      let e3 = (0, _.M)();
      e3 && I2(e3);
    }, [f2]);
    let M2 = (0, n.jsx)(a.N, { mode: "sync", children: (0, n.jsx)(k, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, isChatPdf: b2, isMinimalScreen: j2, selected: "like" === o2 || "dislike" === o2, children: (0, n.jsxs)(s.Bc, { children: [(0, n.jsx)(L.K, { selected: "like" === o2, onClick: () => {
      d2(), S2(true);
    }, label: "Like", disabled: x2 || "idle" !== u2, name: "thumbsUp", variant: "like" === o2 ? "duotone" : "regular", isMinimalScreen: j2, "aria-label": "Positive feedback", disableGa4Tracking: w2, supportMobileTap: !y2 }), (0, n.jsx)(L.K, { selected: "dislike" === o2, onClick: () => {
      h2(), S2(true);
    }, disabled: x2 || "idle" !== u2, label: "Dislike", name: "thumbsDown", variant: "dislike" === o2 ? "duotone" : "regular", isMinimalScreen: j2, "aria-label": "Negative feedback", disableGa4Tracking: w2, supportMobileTap: !y2 })] }) }, "buttons") }), P2 = "sending" === g2 ? (0, n.jsx)(Z, {}) : "sent" === g2 ? (0, n.jsx)(E, {}) : (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(N.f, { name: "feedback-text", onChange: (e3) => {
      t2(e3.target.value);
    }, placeholder: "like" === o2 ? "Tell us what you liked" : "Tell us what didn't work", css: y2 ? { fontSize: (0, m.D)(16) } : void 0 }), (0, n.jsx)(B.$, { css: y2 ? { marginTop: (0, m.D)(8), width: "100%", minHeight: (0, m.D)(44) } : { marginTop: (0, m.D)(16) }, onClick: () => {
      p2("sending"), r2({ comment: i2, like: "like" === o2 });
    }, disableGa4Tracking: true, children: "Send Feedback" })] });
    return "comment" !== c2 && "intro" !== c2 && "error" !== c2 && "success" !== c2 ? null : y2 ? (0, n.jsxs)("div", { children: [M2, (0, n.jsx)(a.N, { children: D2 && (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(K, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 }, onClick: () => S2(false) }, "mobile-backdrop"), (0, n.jsxs)($, { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", damping: 25, stiffness: 300 }, children: [(0, n.jsx)(U, {}), P2] }, "mobile-bottom-sheet")] }) })] }) : (0, n.jsx)(G.A.Root, { open: D2, onOpenChange: () => {
      S2((e3) => !e3);
    }, ...f2 && { modal: false }, children: (0, n.jsxs)("div", { style: { position: "relative" }, children: [(0, n.jsx)(G.A.Anchor, { ref: C2, children: M2 }), (0, n.jsx)(J, { hideArrow: true, align: "end", container: T2 || void 0, isCustomContainer: !!T2, isComingOnModal: v2, children: (0, n.jsx)(A, { isMinimalScreen: j2, id: "feedback-container", children: P2 }) })] }) });
  }, A = (0, c.I4)("div", { display: "flex", flexDirection: "column", paddingInline: (0, m.D)(8), paddingBlock: (0, m.D)(16), borderRadius: (0, m.D)(6), background: c.w4.colors.gray2, border: "none", maxWidth: "100%", minWidth: "350px", variants: { isMinimalScreen: { true: { minWidth: "250px", paddingInline: (0, m.D)(4), paddingBlock: (0, m.D)(8) } } } }), K = (0, c.I4)(d.P.div, { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0, 0, 0, 0.4)", zIndex: 999 }), $ = (0, c.I4)(d.P.div, { position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1e3, background: c.w4.colors.white, borderTopLeftRadius: (0, m.D)(16), borderTopRightRadius: (0, m.D)(16), padding: "".concat((0, m.D)(8), " ").concat((0, m.D)(16), " ").concat((0, m.D)(24)), display: "flex", flexDirection: "column", gap: (0, m.D)(12), boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.1)" }), U = (0, c.I4)("div", { width: (0, m.D)(36), height: (0, m.D)(4), borderRadius: (0, m.D)(2), background: c.w4.colors.gray6, alignSelf: "center", marginBottom: (0, m.D)(4) }), J = (0, c.I4)(G.A.Popup, { border: "none !important", boxShadow: "none !important", variants: { isCustomContainer: { true: { zIndex: 2147483647 } }, isComingOnModal: { true: { zIndex: 1e9 } } } }), V = (e2) => {
    let [i2, t2] = (0, l.useState)(""), [r2, d2] = (0, l.useState)("none"), [c2, h2] = (0, l.useState)("idle"), { mutate: x2 } = (0, o.useMutation)({ mutationFn: e2.onLike, onMutate: () => {
      d2("like");
    } }), { mutate: u2 } = (0, o.useMutation)({ mutationFn: e2.onDislike, onMutate: () => {
      d2("dislike");
    } }), { mutate: m2, status: p2, reset: k2, isLoading: j2 } = (0, o.useMutation)({ mutationFn: e2.onComment }), f2 = p2 === b.Error ? b.Error : p2 === b.Success ? b.Success : "none" === r2 ? e2.showComment ? b.Comment : b.Intro : b.Comment, [w2, v2] = (0, l.useState)(b.Intro);
    return (0, l.useEffect)(() => {
      v2(f2), "success" === f2 && (h2("sent"), setTimeout(() => {
        h2("done");
      }, 1500));
    }, [f2]), (0, n.jsx)(s.Bc, { delayDuration: 500, skipDelayDuration: 0, children: (0, n.jsx)(g, { children: (0, n.jsxs)(a.N, { mode: "wait", children: [w2 === b.Error && (0, n.jsx)(R, { children: (0, n.jsx)(O, { reset: k2 }) }, "feedback-received-error"), (w2 === b.Comment || w2 === b.Intro || w2 === b.Success) && "done" !== c2 && (0, n.jsx)(R, { delay: 1, children: e2.showFeedbackModal ? (0, n.jsx)(F, { screen: f2, like: x2, dislike: u2, comment: m2, isChatPdf: e2.isChatPdf, commentText: i2, setCommentText: t2, status: p2, likeOrDislike: r2, loading: j2, closeDialog: () => {
      e2.onClose && e2.onClose(), d2("none");
    }, dialogStatus: c2, setDialogStatus: (e3) => {
      h2(e3);
    }, hideText: e2.hideText, buttonContainerStyle: e2.buttonContainerStyle, isMobileWeb: e2.isMobileWeb, toggleBottomDrawer: e2.toggleBottomDrawer, isExtension: e2.isExtension, disableGa4Tracking: null == e2 ? void 0 : e2.disableGa4Tracking, feedbackTitle: null == e2 ? void 0 : e2.feedbackTitle, dislikeOptions: null == e2 ? void 0 : e2.dislikeOptions, resetLikeDislike: () => d2("none") }) : (0, n.jsx)(W, { screen: f2, like: x2, dislike: u2, comment: m2, isChatPdf: e2.isChatPdf, commentText: i2, setCommentText: t2, status: p2, likeOrDislike: r2, loading: j2, dialogStatus: c2, setDialogStatus: (e3) => {
      h2(e3);
    }, isMinimalScreen: e2.isMinimalScreen, isExtension: e2.isExtension, disableGa4Tracking: null == e2 ? void 0 : e2.disableGa4Tracking, isComingOnModal: null == e2 ? void 0 : e2.isComingOnModal, isMobileWeb: e2.isMobileWeb }) }, "comment")] }) }) });
  };
}, 47002: (e, i, t) => {
  t.d(i, { J: () => o });
  var n = t(80263);
  t(53239);
  let o = (e2) => (0, n.jsx)("svg", { viewBox: "0 0 14 10", xmlns: "http://www.w3.org/2000/svg", fill: "currentColor", ...e2, children: (0, n.jsx)("path", { d: "M13.125 1.25C13.125 1.49609 13.0156 1.71484 12.8516 1.87891L5.85156 8.87891C5.6875 9.04297 5.46875 9.125 5.25 9.125C5.00391 9.125 4.78516 9.04297 4.62109 8.87891L1.12109 5.37891C0.957031 5.21484 0.875 4.99609 0.875 4.75C0.875 4.25781 1.25781 3.875 1.75 3.875C1.96875 3.875 2.1875 3.98438 2.35156 4.14844L5.25 7.01953L11.6211 0.648438C11.7852 0.484375 12.0039 0.375 12.25 0.375C12.7148 0.375 13.125 0.757812 13.125 1.25Z" }) });
}, 86666: (e, i, t) => {
  t.d(i, { S: () => x });
  var n = t(80263), o = t(544), a = t(53239), l = t(74356), s = t(16669), r = t(47002);
  let d = (0, s.I4)(o.bL, { all: "initial", color: s.w4.colors.gray1, borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, "&[data-state=unchecked]": { backgroundColor: s.w4.colors.gray1, border: "1px solid ".concat(s.w4.colors.gray8), "&:active": { backgroundColor: s.w4.colors.gray3 } }, "&[data-state=checked]": { backgroundColor: s.w4.colors.blue9, "&:active": { backgroundColor: s.w4.colors.blue10 }, "&[data-disabled]": { opacity: 0.5, pointerEvents: "none" } }, "&:focus-visible": { outline: "".concat(s.w4.colors.yellow8, " solid 2px"), outlineOffset: "2px" }, variants: { error: { false: {}, true: { "&[data-state=unchecked]": { backgroundColor: s.w4.colors.red1, borderColor: s.w4.colors.red8 } } }, variant: { default: {}, yellow: { "&[data-state=checked]": { backgroundColor: s.w4.colors.yellow8, "&:active": { backgroundColor: s.w4.colors.yellow9 } } } }, size: { default: { "&[data-state=unchecked]": { width: "22px", height: "22px" }, "&[data-state=checked]": { width: "24px", height: "24px" } }, small: { "&[data-state=unchecked]": { width: "16px", height: "16px" }, "&[data-state=checked]": { width: "18px", height: "18px" } } } }, defaultVariants: { error: "false", variant: "default", size: "default" } }), c = (0, s.I4)(o.C1, { width: "14px" }), h = (0, l.j)(d), x = (0, a.forwardRef)((e2, i2) => (0, n.jsx)(h, { ref: i2, trackingProperties: { typeofCTA: "checkbox" }, ...e2, children: (0, n.jsx)(c, { children: (0, n.jsx)(r.J, {}) }) }));
} }]);
