"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[14349], { 10676: (e, t, r) => {
  r.d(t, { T: () => p });
  var l = r(80263), n = r(40744), i = r(77651), a = r(23965), o = r(16669), s = r(84392), d = r(50692), c = r(83931), h = r.n(c), g = r(53239), x = r(97718);
  let u = [{ threshold: 0, label: "Uploading document" }, { threshold: 25, label: "Processing content" }, { threshold: 50, label: "Analyzing text" }, { threshold: 75, label: "Rendering document" }], p = (e2) => {
    var t2, r2;
    let { progress: o2, timeRemaining: s2 } = e2, { trackCommonEvent: d2 } = (0, n._)(), c2 = (0, g.useRef)(false);
    (0, g.useEffect)(() => {
      c2.current || (c2.current = true, d2({ type: "view-to-track-paperpal", elementName: "ms-word-add-in-banner" }, { sectionName: "upload-doc-loader-ms-word-add-in-nudge" }));
    }, []);
    let p2 = u.findIndex((e3, t3) => {
      var r3, l2;
      let n2 = null != (l2 = null == (r3 = u[t3 + 1]) ? void 0 : r3.threshold) ? l2 : 100;
      return o2 >= e3.threshold && o2 < n2;
    }), B = p2 >= 0 ? null == (t2 = u[p2]) ? void 0 : t2.label : null == (r2 = u[u.length - 1]) ? void 0 : r2.label, E = (e3) => {
      var t3, r3;
      return o2 >= (null != (r3 = null == (t3 = u[e3 + 1]) ? void 0 : t3.threshold) ? r3 : 100) ? (0, l.jsx)(F, { children: (0, l.jsx)(i.I, { name: "circleCheck", variant: "regular", width: 20 }) }) : p2 === e3 ? (0, l.jsx)(k, {}) : (0, l.jsx)(S, {});
    };
    return (0, l.jsx)("div", { className: "flex flex-col py-6 px-6 relative min-w-[320px] max-w-[500px]", children: (0, l.jsxs)("div", { className: "flex flex-col", children: [(0, l.jsx)(f, { children: x.vB }), (0, l.jsx)(a.h, { height: 4 }), (0, l.jsx)(m, { children: x.h_ }), (0, l.jsx)(a.h, { height: 16 }), (0, l.jsxs)(w, { children: [(0, l.jsx)(i.I, { name: "clock", variant: "regular", width: 16 }), (0, l.jsxs)("span", { children: ["About ", ((e3) => {
      let t3 = Math.floor(e3 / 60);
      return "".concat(t3, ":").concat((e3 % 60).toString().padStart(2, "0"));
    })(s2), " remaining"] })] }), (0, l.jsxs)(b, { children: [(0, l.jsxs)(j, { children: [(0, l.jsxs)("span", { children: [o2, "% complete"] }), (0, l.jsx)("span", { style: { fontWeight: 400 }, children: B })] }), (0, l.jsx)(D, { children: (0, l.jsx)(v, { style: { width: "".concat(o2, "%") } }) })] }), (0, l.jsx)(a.h, { height: 16 }), (0, l.jsx)(I, { children: u.map((e3, t3) => {
      var r3, n2;
      let i2 = null != (n2 = null == (r3 = u[t3 + 1]) ? void 0 : r3.threshold) ? n2 : 100;
      return (0, l.jsxs)(y, { completed: o2 >= i2, children: [E(t3), (0, l.jsx)("span", { children: e3.label })] }, e3.label);
    }) }), (0, l.jsx)(a.h, { height: 16 }), (0, l.jsx)(H, { children: x.ed }), (0, l.jsx)(a.h, { height: 16 }), (0, l.jsxs)(C, { children: [(0, l.jsx)(W, { children: "Want to skip formatting hassles?" }), " ", (0, l.jsxs)(z, { children: [(0, l.jsx)(h(), { src: "/wordnew.png", alt: "MS Word", width: 16, height: 16 }), (0, l.jsxs)(N, { href: x.r9, target: "_blank", rel: "noopener noreferrer", "aria-label": "Download for Word", "data-test-id": "upload-doc-loader-download-word-btn", trackingProperties: { CTALabel: "MS Word add-in banner", sectionName: "upload-doc-loader-ms-word-add-in-nudge", intent: "install-ms-word-add-in" }, children: [(0, l.jsx)(R, { children: "Download for Word" }), (0, l.jsx)(i.I, { name: "ArrowUpRightFromSquare", variant: "regular", width: 14 })] })] })] })] }) });
  }, f = (0, o.I4)(s.P, { fontSize: (0, d.D)(16), fontWeight: 500, color: o.w4.colors.gray12, lineHeight: (0, d.D)(24) }), m = (0, o.I4)(s.P, { fontSize: (0, d.D)(14), color: o.w4.colors.gray12, fontWeight: 400, lineHeight: (0, d.D)(24) }), w = (0, o.I4)("div", { display: "flex", alignItems: "center", gap: (0, d.D)(6), fontSize: (0, d.D)(14), color: o.w4.colors.gray11, fontWeight: 400, lineHeight: (0, d.D)(20) }), b = (0, o.I4)("div", { marginTop: (0, d.D)(16) }), j = (0, o.I4)("div", { display: "flex", justifyContent: "space-between", fontSize: (0, d.D)(14), fontWeight: 500, color: o.w4.colors.gray12, marginBottom: (0, d.D)(8), lineHeight: (0, d.D)(24) }), D = (0, o.I4)("div", { width: "100%", height: (0, d.D)(8), backgroundColor: o.w4.colors.gray4, borderRadius: "3px", overflow: "hidden" }), v = (0, o.I4)("div", { height: "100%", backgroundColor: o.w4.colors.blue9, borderRadius: "3px", transition: "width 0.3s ease" }), I = (0, o.I4)("div", { display: "flex", flexDirection: "column", gap: (0, d.D)(12), alignItems: "flex-start" }), y = (0, o.I4)("div", { display: "flex", alignItems: "center", gap: (0, d.D)(12), fontSize: (0, d.D)(14), fontWeight: 400, lineHeight: (0, d.D)(24), color: o.w4.colors.gray11, width: "100%", variants: { completed: { true: { color: "#364153" } } } }), k = (0, o.I4)("div", { width: (0, d.D)(20), height: (0, d.D)(20), flexShrink: 0, background: "conic-gradient(from 270deg, #0062FF, #FFFFFF)", borderRadius: "50%", mask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), black 0)", WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), black 0)", animation: "spin 1s linear infinite", "@keyframes spin": { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } } }), S = (0, o.I4)("div", { width: (0, d.D)(20), height: (0, d.D)(20), flexShrink: 0, borderRadius: "50%", border: "2px solid ".concat(o.w4.colors.gray7), backgroundColor: "transparent" }), C = (0, o.I4)("div", { backgroundColor: o.w4.colors.blue4, borderRadius: (0, d.D)(10), padding: (0, d.D)(12), boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "left", "@sm": { height: "auto", minHeight: (0, d.D)(72), padding: "".concat((0, d.D)(12), " ").concat((0, d.D)(10)) } }), W = (0, o.I4)("div", { display: "flex", alignItems: "center", fontSize: (0, d.D)(12), fontWeight: 500, lineHeight: (0, d.D)(20), color: o.w4.colors.blue12, marginBottom: (0, d.D)(4) }), z = (0, o.I4)("div", { display: "inline-flex", alignItems: "center", gap: (0, d.D)(8), fontSize: (0, d.D)(14), fontWeight: 400, lineHeight: (0, d.D)(24), color: o.w4.colors.gray12, "& img": { flexShrink: 0 }, "@sm": { display: "flex", alignItems: "flex-start", width: "100%", "& img": { marginTop: (0, d.D)(4) } } }), N = (0, o.I4)(s.A, { display: "inline-flex", alignItems: "center", gap: (0, d.D)(4), textDecoration: "none", color: o.w4.colors.blue9, "&:hover": { color: o.w4.colors.blue10 } }), R = (0, o.I4)("span", { textDecoration: "underline", textUnderlineOffset: (0, d.D)(2) }), H = (0, o.I4)("p", { fontSize: (0, d.D)(14), lineHeight: (0, d.D)(24), color: o.w4.colors.gray11, fontWeight: 400, textAlign: "left" }), F = (0, o.I4)("div", { width: (0, d.D)(20), height: (0, d.D)(20), flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#00C950" });
}, 23935: (e, t, r) => {
  r.d(t, { C: () => g });
  var l = r(80263), n = r(77651), i = r(58973), a = r(16669), o = r(85753), s = r(50692), d = r(84392), c = r(53239), h = r(97718);
  let g = (e2) => {
    let { onReset: t2 } = e2, [r2, a2] = (0, c.useState)(5);
    return (0, c.useEffect)(() => {
      let e3 = setInterval(() => {
        a2((e4) => 0 === e4 ? (t2(), 0) : e4 - 1);
      }, 1e3);
      return () => {
        clearInterval(e3);
      };
    }, [t2]), (0, l.jsxs)("div", { className: "text-center py-6 px-6 flex flex-col gap-3 relative items-center min-w-[320px] w-[500px]", children: [(0, l.jsx)("div", { className: "flex justify-center items-center w-[20px] text-[22px] bg-green-4 text-green-9 rounded-full", children: (0, l.jsx)(n.I, { name: "check", variant: "regular", height: 10, width: 14 }) }), (0, l.jsx)(p, { children: h.wL }), (0, l.jsx)("p", { className: "text-gray-11 font-medium text-[14px]/[24px]", children: h.Ok }), (0, l.jsx)("div", { className: "pt-3", children: (0, l.jsx)(u, { id: "start-editing", ariaLabel: "Start editing", onClick: t2, css: { paddingInline: "40px" }, children: h.v3 }) }), (0, l.jsxs)("p", { className: "text-gray-11 text-[12px]/[18px] font-medium mt-1", children: [h.mw, r2] }), (0, l.jsx)(i.h, { tipInfo: "Cancel", children: (0, l.jsx)(x, { color: "secondary", onClick: t2, id: "close", ariaLabel: "close-upload-dialog", children: (0, l.jsx)(n.I, { name: "circleXmark", variant: "regular" }) }) })] });
  }, x = (0, a.I4)(o.$, { border: 0, fontSize: (0, s.D)(20), background: "transparent", color: a.w4.colors.gray11, paddingInline: 0, paddingBlock: 0, borderRadius: "50%", width: "auto", position: "absolute", right: 14, top: 8 }), u = (0, a.I4)(o.$, { paddingInline: (0, s.D)(16), paddingBlock: (0, s.D)(8), borderRadius: (0, s.D)(6), fontSize: (0, s.D)(14), fontWeight: 500, lineHeight: (0, s.D)(24) }), p = (0, a.I4)(d.P, { fontSize: (0, s.D)(26), fontWeight: 600, color: a.w4.colors.gray12 });
}, 42875: (e, t, r) => {
  r.d(t, { p: () => n });
  var l = r(53239);
  let n = (e2, t2) => {
    let [r2, n2] = (0, l.useState)(0), [i, a] = (0, l.useState)(120), o = (0, l.useRef)(null), s = (0, l.useRef)(null), d = (0, l.useRef)(false), c = (0, l.useCallback)(() => {
      o.current && (clearInterval(o.current), o.current = null), s.current && (clearInterval(s.current), s.current = null);
    }, []);
    return (0, l.useEffect)(() => {
      e2 && !d.current && (d.current = true, n2(0), a(120), o.current = setInterval(() => {
        n2((e3) => {
          let t3 = e3 + 5;
          return t3 >= 95 ? 95 : t3;
        });
      }, 500), s.current = setInterval(() => {
        a((e3) => e3 > 0 ? e3 - 1 : 0);
      }, 1e3));
    }, [e2]), (0, l.useEffect)(() => {
      t2 && c();
    }, [t2, c]), { progress: r2, timeRemaining: i, setProgress: n2, setTimeRemaining: a, hasStartedProgressRef: d, cleanupProgressTimers: c, progressIntervalRef: o, timerIntervalRef: s };
  };
}, 72090: (e, t, r) => {
  r.d(t, { x: () => u });
  var l = r(80263), n = r(52523), i = r(78407), a = r(77651), o = r(58973), s = r(16669), d = r(85753), c = r(50692), h = r(84392), g = r(53239), x = r(97718);
  let u = (e2) => {
    let { onTryAgain: t2, setUploadState: r2, onReset: s2, errorReason: d2, isTimedOut: c2 } = e2, { showToast: h2 } = (0, i._)(), u2 = (0, g.useCallback)(() => {
      t2(), r2(n.BS.IDLE);
    }, [t2, r2]), w = (0, g.useCallback)(() => {
      h2({ title: "You can manually copy and paste your document to the editor", color: "success" }), s2();
    }, [s2, h2]);
    return (0, l.jsxs)("div", { className: "text-center py-6 px-6 flex flex-col gap-3 relative items-center min-w-[320px] max-w-[500px]", children: [(0, l.jsx)("div", { className: "flex justify-center items-center w-[28px] h-[28px] text-[24px] bg-yellow-4 text-yellow-9 rounded-full", children: (0, l.jsx)(a.I, { name: "circleExclamation", variant: "regular", height: 16, width: 16 }) }), (0, l.jsx)(m, { children: "We could not open the file" }), (0, l.jsx)("p", { className: "text-gray-11 font-medium text-[14px]", children: c2 ? x.YU : d2 }), (0, l.jsx)("div", { className: "pt-3", children: (0, l.jsx)(f, { id: "try-again", ariaLabel: "try-again", onClick: c2 ? w : u2, children: c2 ? x.oh : x.QC }) }), (0, l.jsx)(o.h, { tipInfo: "Cancel", children: (0, l.jsx)(p, { color: "secondary", onClick: s2, id: "close", ariaLabel: "close-upload-dialog", children: (0, l.jsx)(a.I, { name: "circleXmark", variant: "regular" }) }) })] });
  }, p = (0, s.I4)(d.$, { border: 0, fontSize: (0, c.D)(20), background: "transparent", color: s.w4.colors.gray11, paddingInline: 0, paddingBlock: 0, borderRadius: "50%", width: "auto", position: "absolute", right: 14, top: 8 }), f = (0, s.I4)(d.$, { paddingInline: (0, c.D)(16), paddingBlock: (0, c.D)(8), borderRadius: (0, c.D)(6), fontSize: (0, c.D)(14), fontWeight: 500, lineHeight: (0, c.D)(24) }), m = (0, s.I4)(h.P, { fontSize: (0, c.D)(26), fontWeight: 600, color: s.w4.colors.gray12 });
} }]);
