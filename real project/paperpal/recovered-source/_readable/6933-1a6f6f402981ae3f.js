"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[6933], { 2575: (e, t, n) => {
  n.d(t, { nB: () => _, Ts: () => ei, Fj: () => ew, o5: () => ek, AU: () => eN, C6: () => el, Ji: () => q });
  var l = n(80263), a = n(3578), r = n(68549), i = n(60064), o = n(53239), s = n(37034), c = n(16669), d = n(79717), u = n(14594), p = n(58973), x = n(29037), h = n(55238), m = n(99770);
  let b = (e2, t2) => (n2) => {
    let { className: a2 = t2 } = n2;
    return (0, l.jsx)(e2, { className: a2 });
  }, f = (e2, t2, n2, a2) => (r2) => {
    let { className: i2 } = r2;
    return i2 ? (0, l.jsx)(e2, { className: i2 }) : (0, l.jsx)("span", { style: { display: "inline-flex", width: 24, height: 24, flexShrink: 0, alignItems: "center", justifyContent: "center" }, children: (0, l.jsx)(e2, { className: "".concat(a2, " shrink-0"), width: t2, height: n2, style: { width: t2, height: n2, flexShrink: 0 } }) });
  }, g = f(x.nv, 22, 24, "!w-[22px] !h-[24px] fill-current"), v = f(x.Vq, 18, 18, "!w-[18px] !h-[18px]"), j = f(x._B, 20, 20, "!w-[20px] !h-[20px]"), y = f(x.LY, 20, 20, "!w-[20px] !h-[20px]"), w = f(x.db, 4, 14, "!w-[4px] !h-[14px]"), k = f(x.hf, 14, 20, "!w-[14px] !h-[20px]"), C = f(x.WO, 14, 20, "!w-[14px] !h-[20px]"), N = f(x.O2, 20, 20, "!w-[20px] !h-[20px]"), E = b(x.Vj, "w-3 h-3"), A = b(x.b4, "w-[15px] h-[15px] text-[#F68212]"), I = b(x.vg, "w-[13px] h-[13px]"), M = b(x._v, "w-[13px] h-[13px]"), O = b(x.ZE, "w-[12px] h-[12px]"), T = b(x.RG, "w-[14px] h-[14px]"), R = b(x.ET, "w-[14px] h-[14px]"), S = b(x.Tg, "w-[14px] h-[14px]"), P = (e2) => {
    let { className: t2, filled: n2 = false } = e2;
    if (t2) {
      let e3 = n2 ? x.hf : x.WO;
      return (0, l.jsx)(e3, { className: t2 });
    }
    return n2 ? (0, l.jsx)(k, {}) : (0, l.jsx)(C, {});
  }, L = { Q1: "text-green-9 ", Q2: "text-green-8 ", Q3: "text-yellow-8 ", Q4: "text-gray-10 " }, z = "shrink-0 p-[4px] rounded-[6px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed bg-transparent border-none outline-none cursor-pointer hover:bg-gray-2", D = "text-blue-10", F = "text-gray-10", B = "flex w-full items-center gap-6 py-2 text-left text-[14px]/[20px] text-gray-11 hover:bg-blue-3 disabled:cursor-not-allowed disabled:opacity-40", U = "w-[208px] max-w-[calc(100vw-16px)] max-h-[var(--radix-popover-content-available-height,calc(100vh-16px))] overflow-y-auto rounded-[8px] bg-white p-3 shadow-lg", V = (e2) => e2.toLowerCase().replace(/\s+/g, "-");
  function Q(e2) {
    let { className: t2 = "w-4 h-4" } = e2;
    return (0, l.jsx)("span", { "data-test-id": "spinner", role: "status", "aria-label": "Loading", className: "inline-block shrink-0 animate-spin rounded-full border-2 border-gray-7 border-t-blue-9 ".concat(t2) });
  }
  function q() {
    let [e2, t2] = (0, o.useState)(false);
    return { active: e2, handlers: { onMouseEnter: () => t2(true), onMouseLeave: () => t2(false), onFocus: (e3) => {
      e3.currentTarget.matches(":focus-visible") && t2(true);
    }, onBlur: () => t2(false) } };
  }
  function _(e2) {
    let { children: t2, active: n2 } = e2;
    return (0, l.jsx)("span", { "data-test-id": "hover-label", style: { display: "grid", gridTemplateColumns: n2 ? "1fr" : "0fr", opacity: +!!n2, transition: "grid-template-columns 300ms ease-out, opacity 300ms ease-out" }, children: (0, l.jsx)("span", { style: { minWidth: 0, overflow: "hidden" }, children: (0, l.jsx)("span", { className: "block whitespace-nowrap pl-2 text-[13px]/[18px] font-semibold", children: t2 }) }) });
  }
  function W(e2) {
    let { tip: t2, children: n2 } = e2;
    return t2 && t2.trim() ? (0, l.jsx)(p.h, { tipInfo: t2, children: n2 }) : (0, l.jsx)(l.Fragment, { children: n2 });
  }
  function H(e2) {
    let { label: t2, hoverLabel: n2, tooltip: a2, onClick: r2, muted: i2 = false, disabled: o2 = false, testId: s2, children: c2 } = e2, { active: d2, handlers: u2 } = q();
    return (0, l.jsx)(W, { tip: null != a2 ? a2 : n2 ? void 0 : t2, children: (0, l.jsxs)(m.V, { ...u2, style: { padding: 4 }, type: "button", "aria-label": t2, disabled: o2, "data-test-id": null != s2 ? s2 : "".concat(V(t2), "-button"), onClick: (e3) => {
      e3.stopPropagation(), null == r2 || r2();
    }, className: "group/act inline-flex items-center ".concat(z, " ").concat(i2 ? F : D), children: [c2, n2 && (0, l.jsx)(_, { active: d2, children: n2 })] }) });
  }
  let J = null;
  function K(e2) {
    let { label: t2, hoverLabel: n2, tooltip: a2, disabled: r2, muted: i2, onOpenChange: s2, onOpen: c2, content: d2, children: p2, className: x2, disableOutsideDismiss: h2, testId: b2 } = e2, [f2, g2] = (0, o.useState)(false), { active: v2, handlers: j2 } = q(), y2 = (0, o.useRef)(null), w2 = (0, o.useRef)({ getBoundingClientRect: () => {
      var e3, t3;
      return null != (t3 = null == (e3 = y2.current) ? void 0 : e3.getBoundingClientRect()) ? t3 : new DOMRect();
    } }), k2 = (0, o.useRef)(/* @__PURE__ */ Symbol("anchored-menu")), C2 = (0, o.useRef)(() => {
    }), N2 = (0, o.useCallback)((e3) => {
      e3 ? (J && J.id !== k2.current && J.close(), J = { id: k2.current, close: () => C2.current() }, null == c2 || c2()) : (null == J ? void 0 : J.id) === k2.current && (J = null), g2(e3), null == s2 || s2(e3);
    }, [s2, c2]), E2 = (0, o.useCallback)(() => N2(false), [N2]);
    return (0, o.useEffect)(() => {
      if (!f2) return;
      let e3 = y2.current;
      if (!e3 || "undefined" == typeof IntersectionObserver) return;
      let t3 = new IntersectionObserver((e4) => {
        let [t4] = e4;
        (null == t4 ? void 0 : t4.isIntersecting) || E2();
      }, { threshold: 0 });
      return t3.observe(e3), () => t3.disconnect();
    }, [f2, E2]), C2.current = E2, (0, o.useEffect)(() => () => {
      (null == J ? void 0 : J.id) === k2.current && (J = null);
    }, []), (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(W, { tip: null != a2 ? a2 : n2 ? void 0 : t2, children: (0, l.jsxs)(m.V, { ref: y2, "data-test-id": null != b2 ? b2 : "".concat(V(t2), "-button"), ...j2, style: x2 ? void 0 : { padding: 4 }, type: "button", "aria-label": t2, "aria-haspopup": "dialog", "aria-expanded": f2, disabled: r2, onClick: (e3) => {
      e3.stopPropagation(), N2(!f2);
    }, className: null != x2 ? x2 : "group/act inline-flex items-center ".concat(z, " ").concat(i2 ? F : D), children: [p2, n2 && (0, l.jsx)(_, { active: v2, children: n2 })] }) }), (0, l.jsxs)(u.A.Root, { open: f2, modal: false, onOpenChange: (e3) => !e3 && N2(false), children: [(0, l.jsx)(u.A.VirtualAnchor, { virtualRef: w2 }), f2 && (0, l.jsx)(u.A.Popup, { side: "bottom", align: "end", sideOffset: 4, collisionPadding: 8, "data-popover": true, onInteractOutside: (e3) => {
      var t3, n3, l2;
      if (h2) return void e3.preventDefault();
      let a3 = null == (n3 = e3.detail) || null == (t3 = n3.originalEvent) ? void 0 : t3.target, r3 = null != a3 ? a3 : e3.target;
      if (r3 && (null == (l2 = y2.current) ? void 0 : l2.contains(r3))) return void e3.preventDefault();
      E2();
    }, onOpenAutoFocus: (e3) => e3.preventDefault(), onCloseAutoFocus: (e3) => e3.preventDefault(), style: { padding: 0, zIndex: 2147483e3 }, children: (0, l.jsx)("div", { className: "twp", onClick: (e3) => e3.stopPropagation(), onPointerDownCapture: (e3) => e3.stopPropagation(), onMouseDownCapture: (e3) => e3.stopPropagation(), children: d2(E2) }) })] })] });
  }
  function G(e2) {
    var t2, n2, a2, r2, i2;
    let { config: o2, withHoverLabel: s2 = false } = e2;
    if (!o2) return null;
    let c2 = (0, l.jsxs)("span", { className: "relative inline-flex", children: ["folder" === o2.variant ? (0, l.jsx)(N, {}) : (0, l.jsx)(P, { filled: o2.isBookmarked }), !!o2.badgeCount && (0, l.jsx)("span", { className: "absolute -top-[6px] -right-[7px] min-w-[16px] h-[16px] px-[3px] rounded-full bg-blue-11 text-white text-[9px] font-semibold leading-[16px] tabular-nums text-center", children: o2.badgeCount > 99 ? "99+" : o2.badgeCount })] }), d2 = o2.isBookmarked ? null != (t2 = o2.savedTooltip) ? t2 : "Added to Library" : null != (n2 = o2.unsavedTooltip) ? n2 : "Add to Library", u2 = s2 ? o2.isBookmarked ? null != (a2 = o2.savedLabel) ? a2 : "Saved" : null != (r2 = o2.unsavedLabel) ? r2 : "Save" : void 0;
    return o2.renderMenu ? (0, l.jsx)(K, { label: "Add to Library", hoverLabel: u2, tooltip: d2, testId: "bookmark-button", disabled: o2.disabled, onOpenChange: o2.onMenuOpenChange, onOpen: o2.isBookmarked ? void 0 : o2.onOpen, content: o2.renderMenu, children: c2 }) : (0, l.jsx)(H, { label: "Add to Library", hoverLabel: u2, tooltip: null != (i2 = o2.tooltip) ? i2 : d2, testId: "bookmark-button", disabled: o2.disabled, onClick: o2.onClick, children: c2 });
  }
  function $(e2) {
    var t2, n2, a2, r2, i2, c2, d2, u2;
    let { option: p2, onSelect: x2 } = e2, h2 = !!(null == (t2 = p2.subOptions) ? void 0 : t2.length), b2 = (0, o.useRef)(null), f2 = (0, o.useRef)(null), g2 = (0, o.useRef)(null), [v2, j2] = (0, o.useState)(false), [y2, w2] = (0, o.useState)(null), { mode: k2, measure: C2 } = (function(e3, t3) {
      let [n3, l2] = (0, o.useState)(() => window.matchMedia("(hover: hover)").matches ? "right" : "inline"), a3 = (0, o.useCallback)(() => {
        let t4 = e3.current;
        if (!t4) return;
        if (!window.matchMedia("(hover: hover)").matches) return void l2("inline");
        let n4 = t4.getBoundingClientRect();
        window.innerWidth - n4.right >= 192 ? l2("right") : n4.left >= 192 ? l2("left") : l2("inline");
      }, [e3]);
      return (0, o.useEffect)(() => {
        if (!t3) return;
        let e4 = 0, n4 = () => {
          cancelAnimationFrame(e4), e4 = requestAnimationFrame(() => {
            e4 = requestAnimationFrame(a3);
          });
        };
        return n4(), window.addEventListener("resize", n4), () => {
          cancelAnimationFrame(e4), window.removeEventListener("resize", n4);
        };
      }, [t3, a3]), { mode: n3, measure: a3 };
    })(b2, h2), N2 = () => {
      g2.current && (clearTimeout(g2.current), g2.current = null);
    }, A2 = !!(null == (n2 = p2.subOptions) ? void 0 : n2.some((e3) => e3.loading)), I2 = () => {
      N2(), A2 || (g2.current = setTimeout(() => j2(false), 150));
    };
    (0, o.useEffect)(() => () => {
      g2.current && clearTimeout(g2.current);
    }, []), (0, o.useLayoutEffect)(() => {
      if (!v2 || "inline" === k2) return void w2(null);
      let e3 = b2.current, t3 = f2.current;
      if (!e3 || !t3) return;
      let n3 = e3.getBoundingClientRect(), l2 = t3.offsetWidth || 180, a3 = t3.offsetHeight, r3 = "right" === k2 ? n3.right + 4 : n3.left - 4 - l2, i3 = window.innerHeight - 8 - a3;
      w2({ left: r3, top: Math.max(8, Math.min(n3.top, i3)) });
    }, [v2, k2]);
    let M2 = (e3) => {
      var t3;
      return (0, l.jsx)(W, { tip: null != (t3 = e3.tooltip) ? t3 : e3.label, children: (0, l.jsxs)(m.V, { type: "button", "data-test-id": "menu-sub-option-".concat(e3.id), disabled: e3.disabled || e3.loading, onClick: (t4) => {
        t4.stopPropagation(), x2(e3);
      }, className: B, children: [e3.loading ? (0, l.jsx)(Q, { className: "w-4 h-4" }) : e3.icon ? (0, l.jsx)(e3.icon, { className: "w-4 h-4 shrink-0 text-gray-11" }) : null, (0, l.jsx)("span", { className: "truncate", children: e3.label })] }) }, e3.id);
    };
    if (h2) {
      let e3 = "inline" === k2;
      return (0, l.jsxs)("div", { ref: b2, "data-test-id": "menu-row-".concat(p2.id), className: "relative", onMouseEnter: () => {
        e3 || (N2(), C2(), j2(true));
      }, onMouseLeave: () => {
        e3 || I2();
      }, children: [(0, l.jsx)(W, { tip: null != (i2 = p2.tooltip) ? i2 : p2.label, children: (0, l.jsxs)(m.V, { type: "button", disabled: p2.disabled, "data-test-id": "menu-row-trigger-".concat(p2.id), "aria-expanded": v2, onClick: (e4) => {
        e4.stopPropagation(), C2(), j2((e5) => !e5);
      }, className: B, children: [p2.icon ? (0, l.jsx)(p2.icon, { className: "w-4 h-4 shrink-0 text-gray-11" }) : null, (0, l.jsx)("span", { className: "flex-1 truncate", children: p2.label }), (0, l.jsx)(E, { className: "w-3 h-3 shrink-0 text-gray-10 transition-transform ".concat(e3 ? v2 ? "-rotate-90" : "rotate-90" : "") })] }) }), e3 && v2 && (0, l.jsx)("div", { className: "pl-6", children: null == (a2 = p2.subOptions) ? void 0 : a2.map((e4) => M2(e4)) }), !e3 && v2 && "undefined" != typeof document && (0, s.createPortal)((0, l.jsx)("div", { className: "twp", onClick: (e4) => e4.stopPropagation(), children: (0, l.jsx)("div", { ref: f2, onMouseEnter: N2, onMouseLeave: I2, style: { position: "fixed", left: null != (c2 = null == y2 ? void 0 : y2.left) ? c2 : 0, top: null != (d2 = null == y2 ? void 0 : y2.top) ? d2 : 0, visibility: y2 ? "visible" : "hidden", zIndex: 2147483001 }, className: "w-[180px] max-h-[calc(100vh-16px)] overflow-y-auto rounded-[8px] bg-white p-3 shadow-lg", children: null == (r2 = p2.subOptions) ? void 0 : r2.map((e4) => M2(e4)) }) }), document.body)] });
    }
    return (0, l.jsx)(W, { tip: null != (u2 = p2.tooltip) ? u2 : p2.label, children: (0, l.jsxs)(m.V, { type: "button", "data-test-id": "menu-row-".concat(p2.id), disabled: p2.disabled || p2.loading, onClick: (e3) => {
      e3.stopPropagation(), x2(p2);
    }, className: B, children: [p2.loading ? (0, l.jsx)(Q, { className: "w-4 h-4" }) : p2.icon ? (0, l.jsx)(p2.icon, { className: "w-4 h-4 shrink-0 text-gray-11" }) : null, (0, l.jsx)("span", { className: "truncate", children: p2.label })] }) });
  }
  function Z(e2) {
    let { options: t2, disabled: n2, onOpenChange: a2, hoverLabel: r2 } = e2;
    return 0 === t2.length ? null : (0, l.jsx)(K, { label: "More actions", hoverLabel: r2, testId: "more-actions-button", muted: true, disabled: n2, onOpenChange: a2, content: (e3) => (0, l.jsx)("div", { className: U, children: t2.map((t3) => (0, l.jsx)($, { option: t3, onSelect: (t4) => {
      var n3, l2;
      if (!t4.keepOpenUntilDone) {
        e3(), null == (l2 = t4.onClick) || l2.call(t4);
        return;
      }
      Promise.resolve(null == (n3 = t4.onClick) ? void 0 : n3.call(t4)).finally(e3);
    } }, t3.id)) }), children: (0, l.jsx)(w, {}) });
  }
  function Y(e2) {
    let { url: t2, className: n2 = "mb-2", showOpenIcon: r2 = true, onOpen: i2, tone: o2 = "muted" } = e2, s2 = (0, a.BF)(t2);
    return (0, l.jsxs)("a", { "data-test-id": "external-url-link", href: t2, target: "_blank", rel: "noopener noreferrer", onClick: (e3) => {
      e3.stopPropagation(), null == i2 || i2();
    }, className: "flex items-center gap-1 text-[12px]/[16px] ".concat("link" === o2 ? "text-blue-10" : "text-gray-11", " italic hover:underline w-fit max-w-full min-w-0 ").concat(n2), children: [s2 ? (0, l.jsx)("img", { src: (0, a.Xr)(s2), alt: "favicon", className: "w-4 h-4 rounded-sm flex-shrink-0", onError: (e3) => {
      e3.currentTarget.style.display = "none";
    } }) : (0, l.jsx)(x.zL, { className: "w-[13px] h-[13px] shrink-0" }), (0, l.jsx)("span", { className: "truncate", children: t2.replace(/^https?:\/\//, "") }), r2 && (0, l.jsx)(x.xc, { className: "w-[12px] h-[12px] shrink-0 text-blue-11" })] });
  }
  function X(e2) {
    let { text: t2, onReadMore: n2 } = e2, a2 = t2.length > 220, [r2, i2] = (0, o.useState)(false), s2 = a2 && !r2 ? (function(e3, t3) {
      if (e3.length <= 220) return e3;
      if (/\s/.test(e3.charAt(220))) return e3.slice(0, t3).trimEnd();
      let n3 = e3.slice(0, t3), l2 = n3.search(/\s\S*$/);
      return (l2 > 0 ? n3.slice(0, l2) : n3).trimEnd();
    })(t2, 220) : t2;
    return (0, l.jsxs)("div", { "data-test-id": "abstract-block", className: "text-[14px]/[18px] text-gray-12 font-normal mt-2 mb-2", children: [(0, l.jsx)("span", { className: "text-gray-11 font-semibold mr-1", children: "ABSTRACT" }), r2 ? (0, l.jsx)("div", { className: "max-h-[200px] overflow-y-scroll pr-1", children: s2 }) : (0, l.jsxs)("span", { children: [s2, a2 && "\u2026", a2 && (0, l.jsx)(m.V, { type: "button", "data-test-id": "read-more-button", onClick: (e3) => {
      e3.stopPropagation(), i2(true), null == n2 || n2();
    }, className: "text-blue-9 underline font-normal text-[14px]/[18px] ml-1 !bg-transparent border-none cursor-pointer outline-none p-0", children: "read more" })] }), r2 && a2 && (0, l.jsx)(m.V, { type: "button", "data-test-id": "read-less-button", onClick: (e3) => {
      e3.stopPropagation(), i2(false);
    }, className: "text-blue-9 underline font-normal text-[14px]/[18px] ml-1 !bg-transparent border-none cursor-pointer outline-none p-0", children: "read less" })] });
  }
  function ee() {
    return (0, l.jsxs)("span", { "data-test-id": "retracted-badge", className: "inline-flex items-center gap-1.5 text-[12px]/[16px] font-medium text-gray-1 bg-red-8 rounded-[6px] px-2 py-1", children: [(0, l.jsx)(x.HZ, { className: "w-[14px] h-[14px]" }), "Retracted Article"] });
  }
  let et = (0, l.jsxs)("div", { className: "flex flex-col gap-[8px] text-left", children: [(0, l.jsx)("span", { className: "text-[12px] font-semibold leading-[16px] text-blue-12", children: "Paperpal confirms that this reference:" }), (0, l.jsx)("ul", { className: "m-0 flex flex-col gap-[6px] p-0", style: { listStyle: "none" }, children: ["is published", "has accurate details", "has a credible source", "is not retracted"].map((e2) => (0, l.jsxs)("li", { className: "flex items-center gap-[8px] text-[12px] leading-[16px] text-gray-11", children: [(0, l.jsx)("span", { "aria-hidden": true, className: "flex shrink-0 text-green-9", children: (0, l.jsx)(x.iQ, { className: "w-[14px] h-[14px]" }) }), e2] }, e2)) })] }), en = { maxWidth: "280px", padding: "12px", borderRadius: "8px", border: "1px solid ".concat(c.w4.colors.gray6), backgroundColor: "".concat(c.w4.colors.white), color: "".concat(c.w4.colors.blue12), fontSize: "12px", lineHeight: "16px", boxShadow: "0px 8px 32px 0px rgba(5, 30, 87, 0.12)" };
  function el(e2) {
    let { tooltip: t2 = et } = e2;
    return (0, l.jsx)("div", { "data-test-id": "verified-badge", className: "ml-auto shrink-0", children: (0, l.jsx)(p.h, { tipInfo: t2, css: en, hideArrow: true, children: (0, l.jsxs)(m.V, { type: "button", "data-test-id": "verified-badge-button", onClick: (e3) => e3.stopPropagation(), className: "flex items-center gap-2 text-[12px]/[16px] font-semibold text-green-10 rounded-[12px] px-3 py-1 bg-green-2 transition-colors", style: { border: "1px solid #0BAF3F" }, children: [(0, l.jsx)(x.iQ, { className: "w-[16px] h-[16px]" }), "Verified"] }) }) });
  }
  function ea(e2) {
    let { journal: t2, isPredatoryJournal: n2 } = e2;
    return t2 ? (0, l.jsxs)("div", { "data-test-id": "journal-row", className: "flex items-center gap-2 text-[12px]/[16px] text-gray-11 font-medium italic", children: [(0, l.jsx)("span", { className: "text-gray-11 not-italic shrink-0", children: (0, l.jsx)(x.LN, { className: "w-[14px] h-[14px] shrink-0" }) }), (0, r.U)(t2), n2 && (0, l.jsx)(p.h, { tipInfo: "This may be a predatory journal", children: (0, l.jsx)("span", { className: "text-gray-11 not-italic ml-0.5 cursor-help", children: (0, l.jsx)(x.ai, { className: "w-[14px] h-[14px]" }) }) })] }) : null;
  }
  function er(e2) {
    let { paper: t2, className: n2 = "" } = e2;
    if (t2.hideStats) return null;
    let a2 = [], r2 = (0, i.Uk)(t2), s2 = (0, i.Qz)(r2), c2 = Number((0, i.$A)(t2));
    if (c2 > 0 && a2.push((0, l.jsxs)("span", { className: "text-gray-10", children: [(0, l.jsx)("span", { className: "text-purple-9", children: c2.toLocaleString("en-US") }), " ", "Citations"] }, "citations")), r2) {
      var d2;
      a2.push((0, l.jsx)(W, { tip: s2, children: (0, l.jsxs)("span", { className: "text-gray-10", children: [(0, l.jsx)("span", { className: null != (d2 = L[r2]) ? d2 : "text-gray-10", children: r2 }), " ", "Quartile"] }) }, "quartile"));
    }
    return ((0, i.jj)(t2) && a2.push((0, l.jsxs)("span", { className: "inline-flex items-center gap-1 text-gray-10", children: [x.Iy, "Open Access"] }, "oa")), 0 === a2.length) ? null : (0, l.jsx)("div", { "data-test-id": "stats-row", className: "flex items-center flex-wrap gap-1 text-[12px]/[16px] font-semibold ".concat(n2), children: a2.map((e3, t3) => (0, l.jsxs)(o.Fragment, { children: [t3 > 0 && (0, l.jsx)("span", { className: "text-gray-10", children: "\u2022" }), e3] }, t3)) });
  }
  function ei(e2) {
    let { authors: t2, truncate: n2 = true } = e2, a2 = n2 && t2.length > 2 ? (0, l.jsxs)(l.Fragment, { children: [t2[0], " ", (0, l.jsx)("em", { className: "italic", children: "et al." })] }) : t2.join(", ");
    return (0, l.jsx)(p.h, { tipInfo: t2.join(", "), css: { maxWidth: "300px" }, children: (0, l.jsx)("span", { className: "cursor-default font-medium", children: a2 }) });
  }
  function eo(e2) {
    let { paper: t2, truncateAuthors: n2 = true } = e2, a2 = [], r2 = (0, i.yp)(t2);
    r2 && a2.push((0, l.jsx)("span", { children: r2 }, "year")), t2.docType && a2.push((0, l.jsx)("span", { children: t2.docType }, "type"));
    let s2 = (0, i.Gm)(t2);
    return (s2.length > 0 && a2.push((0, l.jsx)(ei, { authors: s2, truncate: n2 }, "authors")), 0 === a2.length) ? null : (0, l.jsx)("div", { "data-test-id": "meta-row", className: "flex flex-wrap items-center gap-2 text-[12px]/[16px] text-gray-12 font-normal", children: a2.map((e3, t3) => (0, l.jsxs)(o.Fragment, { children: [t3 > 0 && (0, l.jsx)("span", { className: "text-gray-12", children: "\u2022" }), e3] }, t3)) });
  }
  let es = { green: "bg-green-3 text-green-11", gray: "bg-gray-3 text-gray-11", orange: "bg-orange-3 text-orange-11", yellow: "bg-yellow-3 text-yellow-11", purple: "bg-purple-3 text-purple-11", red: "bg-red-3 text-red-11", blue: "bg-blue-3 text-blue-11" };
  function ec(e2) {
    let { color: t2, icon: n2, tooltip: a2, children: r2 } = e2;
    return (0, l.jsx)(W, { tip: a2, children: (0, l.jsxs)("span", { "data-test-id": "full-badge", className: "inline-flex items-center gap-1.5 text-[11px]/[14px] font-semibold uppercase tracking-wide rounded-[6px] px-2 py-1 ".concat(es[t2]), children: [n2, r2] }) });
  }
  function ed(e2) {
    let { paper: t2 } = e2, n2 = (0, i.fr)(t2), a2 = (0, i.Uk)(t2), r2 = (0, i.jj)(t2), o2 = Number((0, i.$A)(t2));
    return (0, l.jsxs)("div", { "data-test-id": "full-badge-row", className: "flex flex-wrap items-center gap-2", children: [n2 && (0, l.jsx)(ec, { color: n2.color, icon: (0, l.jsx)(I, {}), tooltip: n2.tooltip, children: n2.label }), t2.isUploadedByUser && (0, l.jsx)(ec, { color: "green", icon: (0, l.jsx)(I, {}), tooltip: "Uploaded By User", children: "User added PDF" }), t2.isRetracted && (0, l.jsx)(ec, { color: "red", icon: (0, l.jsx)(O, {}), tooltip: "This paper is considered unreliable for citation", children: "Retracted" }), t2.docType && (0, l.jsx)(ec, { color: "gray", tooltip: "Document type", children: t2.docType }), r2 && (0, l.jsx)(ec, { color: "orange", icon: (0, l.jsx)(A, { className: "w-[12px] h-[12px]" }), children: "Open Access" }), o2 > 0 && (0, l.jsx)(ec, { color: "yellow", icon: (0, l.jsx)(g, { className: "w-[12px] h-[12px] fill-current" }), tooltip: "Citations", children: o2.toLocaleString("en-US") }), a2 && (0, l.jsx)(ec, { color: "purple", tooltip: "SCImago Journal Rank", children: a2 })] });
  }
  function eu(e2) {
    let { authors: t2 } = e2;
    return t2 ? (0, l.jsxs)("div", { "data-test-id": "full-authors-row", className: "flex items-start gap-2 text-[13px]/[18px] text-gray-12 font-medium", children: [(0, l.jsx)(I, { className: "w-[13px] h-[13px] mt-1 shrink-0 text-gray-10" }), (0, l.jsx)("span", { children: t2 })] }) : null;
  }
  function ep(e2) {
    let { date: t2, journal: n2 } = e2;
    return t2 || n2 ? (0, l.jsxs)("div", { "data-test-id": "full-date-journal-row", className: "flex flex-wrap items-center gap-2 text-[13px]/[18px] text-gray-11 font-medium", children: [t2 && (0, l.jsxs)("span", { className: "inline-flex items-center gap-1.5", children: [(0, l.jsx)(M, { className: "w-[13px] h-[13px] text-gray-10" }), t2] }), t2 && n2 && (0, l.jsx)("span", { className: "text-gray-10", children: "\u2022" }), n2 && (0, l.jsx)("span", { children: n2 })] }) : null;
  }
  function ex(e2) {
    let { icon: t2, label: n2, onClick: a2, disabled: r2, tooltip: i2, testId: o2 } = e2, { active: s2, handlers: c2 } = q();
    return (0, l.jsx)(W, { tip: null != i2 ? i2 : void 0, children: (0, l.jsxs)(m.V, { type: "button", "aria-label": n2, disabled: r2, "data-test-id": null != o2 ? o2 : "".concat(V(null != n2 ? n2 : "action"), "-button"), onClick: (e3) => {
      e3.stopPropagation(), null == a2 || a2();
    }, className: "group/act shrink-0 inline-flex items-center p-[4px] rounded-[6px] transition-colors text-[14px]/[18px] font-semibold text-blue-10 hover:text-blue-11 hover:bg-gray-2 disabled:opacity-40 disabled:cursor-not-allowed bg-transparent border-none cursor-pointer whitespace-nowrap", style: { padding: 4 }, ...c2, children: [t2, n2 && (0, l.jsx)(_, { active: s2, children: n2 })] }) });
  }
  function eh(e2) {
    var t2, n2, a2, r2, i2, s2, c2, d2, u2, p2, x2, h2, m2, b2, f2, w2, k2, C2, E2, A2, I2, M2, O2, T2, R2, S2, L2;
    let { paper: z2, actions: D2 } = e2, F2 = (null == (t2 = D2.chat) ? void 0 : t2.mode) === "upload" ? "Upload" : "Chat", B2 = null != (R2 = null == (n2 = D2.chat) ? void 0 : n2.icon) ? R2 : (null == (a2 = D2.chat) ? void 0 : a2.mode) === "upload" ? (0, l.jsx)(y, {}) : (0, l.jsx)(j, {}), U2 = !!D2.cite, V2 = !!D2.chat, Q2 = !!D2.edit, q2 = (null != (S2 = null == (r2 = D2.moreMenuOptions) ? void 0 : r2.length) ? S2 : 0) > 0, { setContainerRef: _2, citeRef: W2, bookmarkRef: H2, chatRef: J2, editRef: K2, showCite: $2, showChat: Y2, showEdit: X2 } = (function(e3) {
      let { hasCite: t3, hasChat: n3, hasEdit: l2, hasMoreOptions: a3, recomputeKey: r3 } = e3, i3 = (0, o.useRef)(null), s3 = (0, o.useRef)(null), c3 = (0, o.useRef)(null), d3 = (0, o.useRef)(null), u3 = (0, o.useRef)(null), p3 = (0, o.useRef)(null), [x3, h3] = (0, o.useState)({ showCite: t3, showChat: n3, showEdit: l2 }), m3 = (0, o.useCallback)(() => {
        var e4, r4, o2, p4, x4, m4, b3, f3;
        let g2 = i3.current;
        if (!g2) return;
        let v2 = g2.clientWidth - 88, j2 = null != (x4 = null == (e4 = c3.current) ? void 0 : e4.getBoundingClientRect().width) ? x4 : 0, y2 = null != (m4 = null == (r4 = s3.current) ? void 0 : r4.getBoundingClientRect().width) ? m4 : 0, w3 = null != (b3 = null == (o2 = d3.current) ? void 0 : o2.getBoundingClientRect().width) ? b3 : 0, k3 = null != (f3 = null == (p4 = u3.current) ? void 0 : p4.getBoundingClientRect().width) ? f3 : 0, C3 = (e5) => {
          let a4 = j2, r5 = false, i4 = false, o3 = false, s4 = (t4) => {
            let n4 = a4 + 24 * (a4 > 0) + t4;
            return n4 <= e5 && (a4 = n4, true);
          };
          return t3 && (r5 = s4(y2)), n3 && (i4 = s4(w3)), l2 && (o3 = s4(k3)), { showCite: r5, showChat: i4, showEdit: o3 };
        }, N2 = C3(v2 - 56 * !!a3);
        a3 || (!t3 || N2.showCite) && (!n3 || N2.showChat) && (!l2 || N2.showEdit) || (N2 = C3(v2 - 56)), h3((e5) => e5.showCite === N2.showCite && e5.showChat === N2.showChat && e5.showEdit === N2.showEdit ? e5 : N2);
      }, [t3, n3, l2, a3]);
      return (0, o.useEffect)(() => {
        m3();
      }, [m3, r3]), { setContainerRef: (0, o.useCallback)((e4) => {
        var t4;
        if (null == (t4 = p3.current) || t4.disconnect(), p3.current = null, i3.current = e4, e4 && (m3(), "undefined" != typeof ResizeObserver)) {
          let t5 = new ResizeObserver(m3);
          t5.observe(e4), p3.current = t5;
        }
      }, [m3]), citeRef: s3, bookmarkRef: c3, chatRef: d3, editRef: u3, ...x3 };
    })({ hasCite: U2, hasChat: V2, hasEdit: Q2, hasMoreOptions: q2, recomputeKey: "".concat(U2, "|").concat(V2, "|").concat(Q2, "|").concat(q2, "|").concat(F2, "|").concat(!!D2.hideBookmark) }), ee2 = [...U2 && !$2 ? [{ id: "paper-".concat(z2.itemId, "-cite-menu"), label: "Cite", icon: g, disabled: D2.disableAll || (null == (i2 = D2.cite) ? void 0 : i2.disabled), tooltip: null == (s2 = D2.cite) ? void 0 : s2.tooltip, onClick: null == (c2 = D2.cite) ? void 0 : c2.onClick }] : [], ...V2 && !Y2 ? [{ id: "paper-".concat(z2.itemId, "-chat-menu"), label: F2, icon: (null == (d2 = D2.chat) ? void 0 : d2.mode) === "upload" ? y : j, disabled: D2.disableAll || (null == (u2 = D2.chat) ? void 0 : u2.disabled), tooltip: null == (p2 = D2.chat) ? void 0 : p2.tooltip, onClick: null == (x2 = D2.chat) ? void 0 : x2.onClick }] : [], ...Q2 && !X2 ? [{ id: "paper-".concat(z2.itemId, "-edit-menu"), label: "Edit", icon: v, disabled: D2.disableAll || (null == (h2 = D2.edit) ? void 0 : h2.disabled), tooltip: null == (m2 = D2.edit) ? void 0 : m2.tooltip, onClick: null == (b2 = D2.edit) ? void 0 : b2.onClick }] : [], ...null != (L2 = D2.moreMenuOptions) ? L2 : []];
    return (0, l.jsxs)("div", { "data-test-id": "full-actions-row", className: "flex items-center justify-between gap-2 mt-auto pt-3 border-t border-gray-6 flex-wrap", children: [(0, l.jsxs)("div", { ref: _2, className: "relative flex flex-1 items-center gap-6 min-w-0", children: [(0, l.jsxs)("div", { "aria-hidden": "true", className: "absolute left-0 top-0 flex items-center gap-6 pointer-events-none", style: { visibility: "hidden", zIndex: -1 }, children: [U2 && (0, l.jsx)("div", { ref: W2, className: "flex items-center p-[4px] whitespace-nowrap", children: (0, l.jsx)(g, {}) }), !D2.hideBookmark && (0, l.jsx)("div", { ref: H2, className: "flex items-center p-[4px] whitespace-nowrap", children: (null == (f2 = D2.bookmark) ? void 0 : f2.variant) === "folder" ? (0, l.jsx)(N, {}) : (0, l.jsx)(P, {}) }), V2 && (0, l.jsx)("div", { ref: J2, className: "flex items-center p-[4px] whitespace-nowrap", children: B2 }), Q2 && (0, l.jsx)("div", { ref: K2, className: "flex items-center p-[4px] whitespace-nowrap", children: (0, l.jsx)(v, {}) })] }), U2 && $2 && (0, l.jsx)(ex, { icon: (0, l.jsx)(g, {}), label: "Cite", onClick: null == (w2 = D2.cite) ? void 0 : w2.onClick, disabled: D2.disableAll || (null == (k2 = D2.cite) ? void 0 : k2.disabled), tooltip: null == (C2 = D2.cite) ? void 0 : C2.tooltip }), !D2.hideBookmark && (0, l.jsx)(G, { config: D2.bookmark, withHoverLabel: true }), V2 && Y2 && (0, l.jsx)(ex, { icon: B2, label: F2, onClick: null == (E2 = D2.chat) ? void 0 : E2.onClick, disabled: D2.disableAll || (null == (A2 = D2.chat) ? void 0 : A2.disabled), tooltip: null == (I2 = D2.chat) ? void 0 : I2.tooltip }), Q2 && X2 && (0, l.jsx)(ex, { icon: (0, l.jsx)(v, {}), label: "Edit", onClick: null == (M2 = D2.edit) ? void 0 : M2.onClick, disabled: D2.disableAll || (null == (O2 = D2.edit) ? void 0 : O2.disabled), tooltip: null == (T2 = D2.edit) ? void 0 : T2.tooltip })] }), (0, l.jsx)(Z, { options: ee2, disabled: D2.disableAll, onOpenChange: D2.onMoreMenuOpenChange }), z2.isVerified && (0, l.jsx)(el, {})] });
  }
  function em(e2) {
    let { visible: t2, onClick: n2 } = e2;
    return t2 ? (0, l.jsx)(m.V, { type: "button", "data-test-id": "scroll-floating-arrow", onClick: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), n2();
    }, className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center w-7 h-7 rounded-full bg-gray-12 text-white shadow-md", children: (0, l.jsx)(T, {}) }) : null;
  }
  function eb(e2) {
    let { action: t2 } = e2;
    if (t2.loading) return (0, l.jsx)("span", { "data-test-id": "action-glyph", className: "inline-flex h-[24px] w-[24px] items-center justify-center", children: (0, l.jsx)(Q, { className: "w-[18px] h-[18px]" }) });
    if (t2.iconNode) return (0, l.jsx)(l.Fragment, { children: t2.iconNode });
    let n2 = t2.icon, a2 = t2.isPrime ? "Prime" : t2.isPro ? "Pro" : null;
    return (0, l.jsxs)("span", { "data-test-id": "action-glyph", className: "relative inline-flex", children: [(0, l.jsx)(n2, {}), a2 && (0, l.jsx)("span", { className: "absolute -top-0.5 -right-1 rounded-full bg-amber-400 px-1 text-[8px] font-bold leading-[12px] text-white", children: a2 })] });
  }
  function ef(e2) {
    var t2, n2;
    let { paper: a2, actions: r2, includeEdit: i2, disableMoreMenu: s2 } = e2, c2 = (null == (t2 = r2.chat) ? void 0 : t2.mode) === "upload" ? y : j, d2 = (null == (n2 = r2.chat) ? void 0 : n2.mode) === "upload" ? "Upload" : "Chat", u2 = (0, o.useMemo)(() => {
      var e3, t3, n3, l2;
      return { id: "paper-".concat(a2.itemId, "-cite"), label: "Cite", icon: g, disabled: r2.disableAll || (null == (e3 = r2.cite) ? void 0 : e3.disabled), tooltip: null == (t3 = r2.cite) ? void 0 : t3.tooltip, onClick: null != (l2 = null == (n3 = r2.cite) ? void 0 : n3.onClick) ? l2 : () => {
      } };
    }, [a2.itemId, r2]), p2 = (0, o.useMemo)(() => {
      var e3, t3, n3, l2, o2;
      let s3 = [];
      return r2.chat && s3.push({ id: "paper-".concat(a2.itemId, "-chat"), label: d2, icon: c2, disabled: r2.disableAll || r2.chat.disabled, tooltip: r2.chat.tooltip, isPrime: r2.chat.isPrime, isPro: r2.chat.isPro, iconNode: r2.chat.icon, onClick: r2.chat.onClick }), i2 && s3.push({ id: "paper-".concat(a2.itemId, "-edit"), label: "Edit", icon: v, disabled: r2.disableAll || (null == (e3 = r2.edit) ? void 0 : e3.disabled), tooltip: null == (t3 = r2.edit) ? void 0 : t3.tooltip, onClick: null != (l2 = null == (n3 = r2.edit) ? void 0 : n3.onClick) ? l2 : () => {
      } }), (null != (o2 = r2.moreMenuOptions) ? o2 : []).forEach((e4) => {
        var t4;
        s3.push({ id: e4.id, label: e4.label, icon: null != (t4 = e4.icon) ? t4 : w, disabled: e4.disabled, loading: e4.loading, tooltip: e4.tooltip, muted: true, onClick: e4.onClick, subOptions: e4.subOptions });
      }), s3;
    }, [a2.itemId, r2, c2, d2, i2]), x2 = 1 + +!r2.hideBookmark, { measureRef: h2, visible: m2, showMore: b2 } = (function(e3, t3) {
      let n3 = (0, o.useRef)(null), [l2, a3] = (0, o.useState)({ visible: 0, showMore: false }), r3 = (0, o.useCallback)(() => {
        let l3 = n3.current;
        if (!l3) return;
        let r4 = l3.clientWidth - 88, i3 = (e4) => e4 > 0 ? 32 * e4 + (e4 - 1) * 32 : 0, o2 = Math.min(e3, Math.max(0, 4 - t3)), s3 = o2 === e3, c3 = { visible: 0, showMore: true };
        if (s3 && i3(e3 + t3) <= r4) c3 = { visible: e3, showMore: false };
        else for (let n4 = s3 ? e3 - 1 : o2; n4 >= 0; n4--) if (i3(n4 + t3 + 1) <= r4) {
          c3 = { visible: n4, showMore: true };
          break;
        }
        a3((e4) => e4.visible === c3.visible && e4.showMore === c3.showMore ? e4 : c3);
      }, [e3, t3]);
      return (0, o.useLayoutEffect)(() => {
        let e4 = n3.current;
        if (!e4 || (r3(), "undefined" == typeof ResizeObserver)) return;
        let t4 = new ResizeObserver(r3);
        return t4.observe(e4), () => t4.disconnect();
      }, [r3]), { measureRef: n3, ...l2 };
    })(p2.length, x2), f2 = p2.slice(0, m2), k2 = p2.slice(m2).map((e3) => ({ id: "".concat(e3.id, "-menu"), label: e3.label, icon: e3.icon, disabled: e3.disabled, loading: e3.loading, tooltip: e3.tooltip, onClick: e3.onClick, subOptions: e3.subOptions })), C2 = (e3) => {
      var t3;
      return (null == (t3 = e3.subOptions) ? void 0 : t3.length) ? (0, l.jsx)(K, { label: e3.label, hoverLabel: e3.label, tooltip: e3.tooltip, disabled: e3.disabled, muted: e3.muted, content: (t4) => {
        var n3;
        return (0, l.jsx)("div", { className: U, children: null == (n3 = e3.subOptions) ? void 0 : n3.map((e4) => (0, l.jsx)($, { option: e4, onSelect: (e5) => {
          var n4;
          t4(), null == (n4 = e5.onClick) || n4.call(e5);
        } }, e4.id)) });
      }, children: (0, l.jsx)(eb, { action: e3 }) }, e3.id) : (0, l.jsx)(H, { label: e3.label, hoverLabel: e3.label, tooltip: e3.tooltip, onClick: e3.onClick, disabled: e3.disabled || e3.loading, muted: e3.muted, children: (0, l.jsx)(eb, { action: e3 }) }, e3.id);
    };
    return (0, l.jsxs)("div", { "data-test-id": "inline-actions-row", className: "flex items-center justify-between gap-2 mt-2 min-w-0", children: [(0, l.jsxs)("div", { ref: h2, className: "flex flex-1 items-center gap-8 min-w-0", children: [C2(u2), !r2.hideBookmark && (0, l.jsx)(G, { config: r2.bookmark, withHoverLabel: true }), f2.map(C2), b2 && (0, l.jsx)(Z, { options: k2, disabled: s2, onOpenChange: r2.onMoreMenuOpenChange })] }), a2.isVerified && (0, l.jsx)(el, {})] });
  }
  function eg(e2) {
    let { paper: t2, actions: n2 } = e2;
    return (0, l.jsx)(ef, { paper: t2, actions: n2, includeEdit: true });
  }
  function ev(e2) {
    let { paper: t2, actions: n2 } = e2;
    return (0, l.jsx)(ef, { paper: t2, actions: n2, includeEdit: false, disableMoreMenu: n2.disableAll });
  }
  function ej(e2) {
    var t2;
    let { paper: n2, actions: a2 } = e2;
    return (0, l.jsxs)("div", { "data-test-id": "card-actions-row", className: "flex flex-wrap items-center gap-2 mt-2", children: [(0, l.jsxs)("div", { className: "flex flex-1 items-center gap-8 min-w-0", children: [!a2.hideQuote && (a2.citeConfig ? (0, l.jsx)(H, { label: "Cite this source", hoverLabel: "Cite", tooltip: a2.citeConfig.tooltip, onClick: a2.citeConfig.onClick, disabled: a2.disableAll || a2.citeConfig.disabled, testId: a2.citeConfig.testId, children: (0, l.jsx)(g, {}) }) : (0, l.jsx)(H, { label: "Quote", hoverLabel: "Quote", onClick: a2.onQuote, children: (0, l.jsx)(g, {}) })), (0, l.jsxs)("div", { className: "flex items-center gap-8 shrink-0", children: [!a2.hideBookmark && (0, l.jsx)(G, { config: a2.bookmark, withHoverLabel: true }), !a2.hideMore && ((null == (t2 = a2.moreMenuOptions) ? void 0 : t2.length) ? (0, l.jsx)(Z, { options: a2.moreMenuOptions, disabled: a2.disableAll, onOpenChange: a2.onMoreMenuOpenChange, hoverLabel: a2.moreHoverLabel }) : (0, l.jsx)(H, { label: "More", onClick: a2.onMore, muted: true, children: (0, l.jsx)(w, {}) }))] })] }), n2.isVerified && (0, l.jsx)(el, {})] });
  }
  function ey(e2) {
    let { paper: t2, actions: n2 } = e2;
    return (0, l.jsxs)("div", { "data-test-id": "editor-actions", className: "flex items-center gap-1 mt-0.5", children: [(0, l.jsx)(H, { label: "Quote", onClick: n2.onQuote, children: (0, l.jsx)(g, {}) }), (0, l.jsx)(H, { label: "More", onClick: n2.onMore, muted: true, children: (0, l.jsx)(w, {}) }), t2.isVerified && (0, l.jsx)(el, {})] });
  }
  function ew(e2) {
    var t2;
    let { paper: n2, titleClassName: a2 = "", afterTitle: r2, showUrlOpenIcon: o2 = true, onUrlOpen: s2, urlTone: c2 } = e2, d2 = (0, i.l2)(n2);
    return (0, l.jsxs)(l.Fragment, { children: [d2 && (0, l.jsx)(Y, { url: d2, showOpenIcon: o2, onOpen: s2, tone: c2 }), (0, l.jsx)("p", { className: "text-[14px]/[18px] font-semibold text-gray-12 ".concat(a2), children: n2.title }), r2, n2.isRetracted && (0, l.jsx)(ee, {}), (0, l.jsx)(eo, { paper: n2 }), (0, l.jsx)(ea, { journal: null != (t2 = n2.journalName) ? t2 : "", isPredatoryJournal: n2.isPredatoryJournal }), (0, l.jsx)(er, { paper: n2 })] });
  }
  function ek(e2) {
    var t2, n2, a2, r2, s2, c2, u2, x2, b2;
    let { paper: f2, variant: g2 = "library", actions: v2 = {}, showCheckbox: j2 = true, onSelect: y2, onReadMore: w2, checked: k2, inProgress: C2 = false, compactAbstract: N2 = false, relevance: E2, metadataNotice: A2 } = e2, [I2, M2] = (0, o.useState)(false), { setRef: O2, showIndicator: T2, onScroll: P2, scrollToBottom: L2 } = (function() {
      let e3 = (0, o.useRef)(null), t3 = (0, o.useRef)(null), [n3, l2] = (0, o.useState)(false), a3 = (0, o.useCallback)(() => {
        let t4 = e3.current;
        t4 && l2(t4.scrollHeight - t4.scrollTop - t4.clientHeight > 4);
      }, []);
      return { setRef: (0, o.useCallback)((n4) => {
        var l3;
        if (null == (l3 = t3.current) || l3.disconnect(), t3.current = null, e3.current = n4, n4 && (a3(), "undefined" != typeof ResizeObserver)) {
          let e4 = new ResizeObserver(a3);
          e4.observe(n4), t3.current = e4;
        }
      }, [a3]), showIndicator: n3, onScroll: a3, scrollToBottom: (0, o.useCallback)(() => {
        var t4;
        null == (t4 = e3.current) || t4.scrollTo({ top: e3.current.scrollHeight, behavior: "smooth" });
      }, []) };
    })(), z2 = (0, i.l2)(f2), D2 = null != (n2 = f2.journalName) ? n2 : "", F2 = (0, i.fr)(f2), B2 = !!f2.hasAttachment || (null != (a2 = null == (t2 = f2.libraryAttachments) ? void 0 : t2.length) ? a2 : 0) > 0, U2 = "research" === g2 ? null != (r2 = v2.onCardClick) ? r2 : v2.onTitleClick : null != (s2 = v2.onTitleClick) ? s2 : v2.onCardClick, V2 = U2 ? "group/card cursor-pointer" : "", q2 = U2 ? "transition-colors group-hover/card:text-blue-9 group-hover/card:underline" : "";
    return "library" === g2 || "libraryInline" === g2 ? (0, l.jsxs)("div", { "data-test-id": "research-paper-card", className: "relative flex flex-col gap-2 py-2 bg-white last:border-b-0 twp ".concat(V2, " ").concat("library" === g2 ? "mx-4" : "mx-0"), style: { borderBottom: "1px solid #E4EAF7" }, onClick: () => null == U2 ? void 0 : U2(), children: [z2 && (0, l.jsx)("div", { children: (0, l.jsx)(Y, { url: z2 }) }), (0, l.jsxs)("div", { className: "flex items-start gap-2", children: [j2 && (0, l.jsx)("input", { type: "checkbox", "data-test-id": "paper-select-checkbox", checked: null != k2 ? k2 : I2, onClick: (e3) => e3.stopPropagation(), onChange: (e3) => {
      void 0 === k2 && M2(e3.target.checked), null == y2 || y2(f2.id, e3.target.checked);
    }, className: "mt-[3px] h-3.5 w-3.5 shrink-0 cursor-pointer accent-gray-7", disabled: C2 }), (0, l.jsxs)("p", { className: "text-sm/[18px] font-semibold text-gray-12", children: [C2 && (0, l.jsx)(Q, { className: "w-3.5 h-3.5 mr-2 align-middle" }), (0, l.jsx)("span", { className: q2, children: f2.title }), (B2 && !!v2.onAttachmentClick || f2.sourceBadge) && (0, l.jsxs)("span", { className: "ml-2 inline-flex items-center gap-2 align-middle", children: [(null == (c2 = f2.libraryAttachments) ? void 0 : c2.length) ? (0, l.jsx)(m.V, { type: "button", "aria-label": "View attachments", "data-test-id": "view-attachments-button", onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == (t3 = v2.onAttachmentClick) || t3.call(v2);
    }, className: "inline-flex items-center justify-center w-4 h-4 bg-transparent border-none p-0 cursor-pointer", children: (0, l.jsx)(d.W, { attachments: f2.libraryAttachments }) }) : B2 && (0, l.jsx)(p.h, { tipInfo: "View attachments", children: (0, l.jsx)(m.V, { type: "button", "aria-label": "View attachments", "data-test-id": "view-attachments-button", onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == (t3 = v2.onAttachmentClick) || t3.call(v2);
    }, className: "inline-flex bg-transparent border-none p-0 cursor-pointer text-gray-11 transition-colors cursor-pointer", children: (0, l.jsx)(R, {}) }) }), F2 && (0, l.jsx)(p.h, { tipInfo: null != (u2 = F2.tooltip) ? u2 : F2.label, children: (0, l.jsx)("span", { className: "inline-flex text-blue-11 cursor-default", children: (0, l.jsx)(S, {}) }) })] })] })] }), N2 && f2.abstractText && (0, l.jsx)(X, { text: f2.abstractText, onReadMore: () => null == w2 ? void 0 : w2(f2.id) }), f2.isRetracted && (0, l.jsx)("div", { children: (0, l.jsx)(ee, {}) }), A2 ? (0, l.jsx)("div", { className: "text-xs text-gray-10", children: A2 }) : (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)("div", { children: (0, l.jsx)(eo, { paper: f2 }) }), (0, l.jsx)("div", { children: (0, l.jsx)(ea, { journal: D2, isPredatoryJournal: f2.isPredatoryJournal }) }), (0, l.jsx)(er, { paper: f2 })] }), (0, l.jsx)("div", { children: (0, l.jsx)(eg, { paper: f2, actions: v2 }) })] }) : "card" === g2 ? (0, l.jsxs)("div", { "data-test-id": "research-paper-card", className: "flex flex-col gap-2 p-4 bg-white rounded-[12px] border border-gray-7 twp ".concat(V2), style: { boxShadow: "16px 8px 32px 16px #00000005,  4px 4px 16px 0px #00000014" }, onClick: () => null == U2 ? void 0 : U2(), children: [(0, l.jsx)(ew, { paper: f2, titleClassName: q2, afterTitle: (0, l.jsxs)(l.Fragment, { children: [f2.abstractText && (0, l.jsx)(X, { text: f2.abstractText, onReadMore: () => null == w2 ? void 0 : w2(f2.id) }), E2 && (0, l.jsx)(h.f, { relevance: E2 })] }) }), (0, l.jsx)(ej, { paper: f2, actions: v2 })] }) : "research" === g2 ? (0, l.jsxs)("div", { "data-test-id": "research-paper-card", className: "flex flex-col gap-2 py-3 bg-white last:border-b-0 twp ".concat(V2), style: { borderBottom: "1px solid #E4EAF7" }, onClick: () => null == U2 ? void 0 : U2(), children: [z2 && (0, l.jsx)(Y, { url: z2 }), (0, l.jsx)("p", { className: "text-[14px]/[18px] font-semibold text-gray-12 ".concat(q2), children: f2.title }), N2 && f2.abstractText && (0, l.jsx)(X, { text: f2.abstractText, onReadMore: () => null == w2 ? void 0 : w2(f2.id) }), f2.isRetracted && (0, l.jsx)(ee, {}), (0, l.jsx)(eo, { paper: f2 }), (0, l.jsx)(ea, { journal: D2, isPredatoryJournal: f2.isPredatoryJournal }), (0, l.jsx)(er, { paper: f2 }), (0, l.jsx)(ev, { paper: f2, actions: v2 })] }) : "full" === g2 || "fullModal" === g2 ? (0, l.jsxs)("div", { "data-test-id": "research-paper-card", className: "relative flex flex-col h-full py-4 bg-white rounded-[10px] twp", children: [(0, l.jsxs)("div", { ref: O2, onScroll: P2, className: "flex flex-col gap-3 mb-3 overflow-y-auto max-h-[70vh] pr-1", children: [(0, l.jsx)(ed, { paper: f2 }), z2 && (0, l.jsx)(Y, { url: z2, className: "mb-1" }), (0, l.jsxs)("p", { className: "text-[16px]/[22px] font-bold text-gray-12", children: [f2.title, " ", f2.newTag && (0, l.jsx)("span", { className: "inline-flex items-center rounded-[6px] bg-green-9 text-white text-[11px] font-semibold px-1.5 py-0.5 align-middle", children: "New" })] }), (0, l.jsx)(eu, { authors: (0, i.E8)(f2) }), (0, l.jsx)(ep, { date: (0, i.po)(f2), journal: D2 }), v2.copyDOI && f2.doi && (0, l.jsx)(p.h, { tipInfo: null != (x2 = v2.copyDOI.tooltip) ? x2 : "Copy DOI", children: (0, l.jsx)(m.V, { type: "button", "data-test-id": "copy-doi", onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == (t3 = v2.copyDOI) || t3.onClick();
    }, className: "w-fit text-left text-[13px]/[16px] font-medium text-blue-9 underline hover:text-blue-10 bg-transparent border-none cursor-pointer p-0", children: "Copy DOI" }) }), f2.abstractText && (0, l.jsxs)("div", { className: "text-[14px]/[20px] text-gray-11 font-normal overflow-y-scroll ".concat("fullModal" === g2 ? "" : "max-h-[180px]"), children: [(0, l.jsx)("p", { className: "text-gray-12 font-semibold text-[13px]/[16px] uppercase tracking-wide mb-1", children: "Abstract" }), f2.abstractText] }), v2.readMore && (0, l.jsx)(m.V, { type: "button", "data-test-id": "read-more", disabled: v2.disableAll || v2.readMore.disabled, onClick: (e3) => {
      var t3;
      e3.stopPropagation(), null == (t3 = v2.readMore) || t3.onClick();
    }, className: "w-fit text-[14px]/[18px] font-semibold text-blue-9 hover:text-blue-10 disabled:opacity-40 disabled:cursor-not-allowed bg-blue-3 hover:bg-blue-4 rounded-[8px] px-4 py-2 border-none cursor-pointer", children: v2.readMore.disabled ? null != (b2 = v2.readMore.loadingLabel) ? b2 : "Redirecting..." : "Read More" })] }), (0, l.jsx)(em, { visible: T2, onClick: L2 }), (0, l.jsx)(eh, { paper: f2, actions: v2 })] }) : (0, l.jsxs)("div", { "data-test-id": "research-paper-card", className: "flex flex-col gap-1.5 px-3 py-2.5 bg-white rounded-lg border border-gray-200 twp ".concat(V2), onClick: () => null == U2 ? void 0 : U2(), children: [(0, l.jsx)("h3", { className: "text-[13px] font-semibold text-gray-900 leading-snug ".concat(q2), children: f2.title }), (0, l.jsx)(eo, { paper: f2 }), (0, l.jsx)(ey, { paper: f2, actions: v2 })] });
  }
  function eC(e2) {
    return e2 instanceof Set ? e2 : e2 ? new Set(e2) : void 0;
  }
  function eN(e2) {
    let { papers: t2 = [], variant: n2 = "library", showCheckbox: a2 = true, getActions: r2, onSelect: i2, onReadMore: o2, selectedIds: s2, inProgressIds: c2, compactAbstract: d2 = false } = e2, u2 = eC(s2), p2 = eC(c2);
    return (0, l.jsx)("div", { "data-test-id": "research-paper-list", className: "library" === n2 || "research" === n2 ? "rounded-lg border border-gray-200 bg-white overflow-hidden" : "flex flex-col gap-4", children: t2.map((e3) => {
      var t3;
      return (0, l.jsx)(ek, { paper: e3, variant: n2, showCheckbox: a2, actions: null == r2 ? void 0 : r2(e3), onSelect: i2, onReadMore: o2, checked: null == u2 ? void 0 : u2.has(e3.id), inProgress: null != (t3 = null == p2 ? void 0 : p2.has(e3.id)) && t3, compactAbstract: d2 }, e3.id);
    }) });
  }
}, 3865: (e, t, n) => {
  n.d(t, { u: () => r });
  var l = n(78773), a = n(78370);
  let r = () => {
    let { webApiClient: e2 } = (0, a.p)(), t2 = (t3) => e2.post("/api/v1/citation/tracking", t3);
    return { postTrackCitation: (0, l.useMutation)({ mutationKey: ["track-citation"], mutationFn: (e3) => t2(e3) }).mutateAsync };
  };
}, 6601: (e, t, n) => {
  n.d(t, { G3: () => x, cJ: () => u });
  var l = n(78773), a = n(79211), r = n(53239), i = n(11445), o = n(78370);
  let s = i.z.object({ id: i.z.number(), key: i.z.string(), name: i.z.string(), type: i.z.string().optional(), displayName: i.z.string().optional(), displayKey: i.z.string().optional() }), c = i.z.object({ number: i.z.number(), totalElements: i.z.number(), totalPages: i.z.number(), content: i.z.array(s) }), d = i.z.object({ providerId: i.z.string(), providerTitle: i.z.string(), query: i.z.string(), suggestions: i.z.array(s) }), u = { id: 7994, key: "apa", name: "APA 7th edition" }, p = [u, { id: 8767, key: "ieee", name: "IEEE" }, { id: 7919, key: "american-medical-association", name: "AMA 11th edition" }, { id: 8235, key: "chicago-author-date", name: "Chicago author-date 17th edition" }, { id: 9313, key: "modern-language-association", name: "MLA 9th edition" }], x = function(e2) {
    var t2;
    let n2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], i2 = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2], { publicWebApiClient: s2, webApiClient: u2 } = (0, o.p)(), x2 = n2 ? s2 : u2, h = (0, a.e)(), m = (0, r.useCallback)((e3) => x2.get("/api/provider/citation/query?queryTerm=".concat(e3, "&limit=20")).then(d.parse), [x2]), b = (0, r.useCallback)((e3) => x2.get("/api/v1/citation/styles?page=".concat(e3, "&size=100&sort=id")).then(c.parse), [x2]), f = (0, l.useQuery)({ queryKey: ["citation-style", e2], queryFn: () => m(e2), refetchOnWindowFocus: false, retry: false, refetchOnMount: false, enabled: i2 && e2.length > 2, staleTime: 6e4, keepPreviousData: true, onError: (e3) => {
      h.pushError(e3, { type: "HttpError", context: { errorName: "useCitationStyleData" } });
    } }), { hasNextPage: g, fetchNextPage: v, isFetchingNextPage: j, data: y } = (0, l.useInfiniteQuery)({ queryKey: ["citation-style-on-scroll"], queryFn: (e3) => {
      let { pageParam: t3 = 0 } = e3;
      return b(t3);
    }, getNextPageParam: (e3) => e3.number + 1 < e3.totalPages ? e3.number + 1 : void 0, refetchOnMount: false, retry: false, refetchOnWindowFocus: false, enabled: i2, onError: (e3) => {
      h.pushError(e3, { type: "HttpError", context: { errorName: "useCitationStyleInfiniteScroll" } });
    } }), w = [...p, ...(null == y ? void 0 : y.pages.flatMap((e3) => e3.content)) || []];
    return { citationStyleData: e2.length > 2 && (null == f || null == (t2 = f.data) ? void 0 : t2.suggestions) || w, status: f.status, error: f.error, isLoading: f.isFetching || j, isFetchingNextCitationStyle: j, hasNextSetOfStyle: g, fetchNextCitationStyle: v };
  };
}, 13645: (e, t, n) => {
  n.d(t, { DI: () => o, Ft: () => d, nA: () => u, uo: () => c });
  var l = n(13037);
  let a = new Set(l.$s.split(",")), r = new Set(l.zr.split(",").map((e2) => e2.replace(/^\./, ""))), i = Object.fromEntries(l.Zo.map((e2) => [e2.extension, e2.mimeType]));
  function o(e2) {
    return !!e2 && r.has(e2.toLowerCase());
  }
  function s(e2) {
    return !!e2 && a.has(e2);
  }
  function c(e2, t2) {
    var n2;
    return s(e2) ? e2 : null != (n2 = i[(null != t2 ? t2 : e2).toLowerCase().replace(/^\./, "")]) ? n2 : e2;
  }
  function d(e2, t2) {
    let n2 = t2.toLowerCase().replace(/^\./, "");
    return n2 ? e2.toLowerCase().endsWith(".".concat(n2)) ? e2 : "".concat(e2, ".").concat(n2) : e2;
  }
  function u(e2, t2) {
    let n2 = [];
    return (null != e2 ? e2 : []).forEach((e3) => {
      var l2;
      let { uploadId: a2 } = e3, r2 = null != (l2 = t2.parentItemId) ? l2 : e3.parentItemId;
      if ("string" != typeof a2 || "number" != typeof r2 || !(o(e3.fileType) || s(e3.contentType))) return;
      let i2 = e3.fileType || "", u2 = e3.contentType || e3.fileType || "application/octet-stream", p = e3.title || e3.filename || t2.fallbackName;
      n2.push({ uploadId: a2, name: i2 ? d(p, i2) : p, type: c(u2, i2), parentItemId: r2 });
    }), n2;
  }
}, 19366: (e, t, n) => {
  n.d(t, { l: () => l });
  function l(e2) {
    switch (e2) {
      case "MANUAL_ADDED":
      case "USER_ADDED":
        return { sourceField: "Manual", sourceTooltip: "Manually added citation" };
      case "USER_EDITED":
        return { sourceField: "Edited", sourceTooltip: "Edited citation" };
      case "USER_IMPORTED":
        return { sourceField: "Imported", sourceTooltip: "Citation imported from another source" };
      case "DOCUMENT_IMPORT":
        return { sourceField: "Document Import", sourceTooltip: "Citation converted from uploaded document" };
      default:
        return { sourceField: "", sourceTooltip: "" };
    }
  }
}, 29037: (e, t, n) => {
  n.d(t, { C0: () => q, ET: () => v, HZ: () => I, Iy: () => _, LN: () => N, LT: () => U, LY: () => x, O2: () => y, RG: () => C, Tg: () => j, Ut: () => g, Vj: () => w, Vq: () => u, W6: () => z, WO: () => m, ZE: () => R, _B: () => p, _v: () => P, ai: () => M, b4: () => L, bp: () => D, db: () => h, fE: () => T, hf: () => b, iQ: () => O, jP: () => F, lT: () => f, nv: () => d, pn: () => B, rI: () => k, vg: () => S, xc: () => A, y8: () => Q, yw: () => V, zL: () => E });
  var l = n(80263), a = n(26250), r = n(98594), i = n(64682), o = n(25758), s = n(38926);
  let c = (e2) => (t2) => {
    let { className: n2 } = t2;
    return (0, l.jsx)(s.gc, { icon: e2, className: n2 });
  }, d = c(i.oE6), u = c(i.zLW), p = c(i._$C), x = c(i.JmV), h = c(i.nx5), m = c(i.G06), b = c(o.G06), f = c(i.PKn), g = c(r.sjs), v = c(i.GZW), j = c(i.VFr), y = c(i.E5r), w = c(i.XkK), k = c(i.Jt$), C = c(i.B0C), N = c(i.O4P), E = c(i.Bwz), A = c(i.Ju_), I = c(i.bFI), M = c(i.mEO), O = c(i.QRE), T = c(o.QRE), R = c(i.lEd), S = c(i.X46), P = c(i.okg), L = c(o.pNp), z = c(r.Uj9), D = c(r.Jyw), F = c(r.e68), B = c(r.Nfw), U = c(o.Dnq), V = c(r.QLR), Q = c(a.Uj9), q = c(i.$UM), _ = (0, l.jsx)("img", { src: "https://cdn.paperpal.com/assets/images/icons/open_access_logo.webp", height: 16, width: 8, alt: "open access", className: "shrink-0", "data-test-id": "open-access-icon" });
}, 40219: (e, t, n) => {
  n.d(t, { Y: () => o });
  var l = n(78773), a = n(20812), r = n(53239), i = n(78370);
  let o = () => {
    let { webApiClient: e2 } = (0, i.p)(), t2 = async (t3) => {
      let { key: n3, id: l2, name: r2, documentId: i2 } = t3, o2 = await e2.post("/api/v2/citation/document/".concat(i2, "/style"), { key: n3, id: l2, name: r2 });
      return a.m1.parse(o2);
    }, n2 = (0, l.useMutation)({ mutationKey: ["apply-citation-style"], mutationFn: t2, onError: (e3) => {
      console.error("Error in apply citation style", e3);
    } });
    return { applySelectedCitationStyle: (0, r.useCallback)(async (e3, t3, l2, a2) => await n2.mutateAsync({ name: e3, key: t3, id: l2, documentId: a2 }), [n2]), isLoading: n2.isLoading, data: n2.data };
  };
}, 55238: (e, t, n) => {
  n.d(t, { f: () => i });
  var l = n(80263), a = n(53239);
  let r = { high: { block: "bg-gray-2", text: "text-blue-10" }, medium: { block: "bg-[#fffae8]", text: "text-[#6f5325]" }, low: { block: "bg-gray-3", text: "text-gray-11" } };
  function i(e2) {
    var t2;
    let { relevance: n2 } = e2, [i2, o] = (0, a.useState)(false), s = r[n2.level], c = null != (t2 = n2.snippets) ? t2 : [], d = (0, l.jsx)("span", { className: "text-[14px]/[18px] font-semibold ".concat(s.text), children: n2.label });
    return (0, l.jsxs)("div", { className: "flex flex-col gap-[8px] rounded-[6px] px-[10px] py-[8px] ".concat(s.block), children: [n2.label && (c.length > 0 ? (0, l.jsxs)("button", { type: "button", "aria-expanded": i2, onClick: (e3) => {
      e3.stopPropagation(), o((e4) => !e4);
    }, className: "flex flex-wrap items-baseline gap-x-[6px] self-start border-none bg-transparent p-0 text-left cursor-pointer", children: [d, (0, l.jsx)("span", { className: "text-[12px]/[18px] font-medium underline underline-offset-2 ".concat(s.text), children: i2 ? "hide source text" : "see source text" })] }) : d), (i2 || !n2.label) && c.length > 0 && (0, l.jsx)("ul", { className: "m-0 list-disc pl-[18px] text-[12px]/[16px] text-gray-11", children: c.map((e3, t3) => (0, l.jsx)("li", { children: e3 }, "".concat(t3, "-").concat(e3))) }), n2.reasoning && (0, l.jsx)("p", { className: "m-0 border-0 border-l-[3px] border-solid border-gray-11 pl-[5px] text-[14px]/[18px] font-medium italic text-gray-11", children: n2.reasoning })] });
  }
}, 58282: (e, t, n) => {
  n.d(t, { T: () => r });
  var l = n(53239), a = n(83467);
  let r = (e2) => {
    let [t2, n2] = (0, l.useState)(e2 || ""), [r2, i] = (0, l.useState)(false), [o, s] = (0, l.useState)(null), c = (0, a.d)(t2, 500), d = (0, l.useCallback)((e3) => {
      n2(e3), i(true), o && s(null);
    }, [o]);
    return { searchTerm: t2, setSearchTerm: n2, debouncedTerm: c, selectedCitationStyle: o, setSelectedCitationStyle: s, handleChange: d, hasUserTyped: r2 };
  };
}, 60064: (e, t, n) => {
  n.d(t, { $A: () => p, E8: () => c, Gm: () => s, Qz: () => u, Uk: () => d, fr: () => b, jj: () => x, l2: () => h, po: () => o, yp: () => i });
  var l = n(49651), a = n(19366);
  let r = (e2) => e2.publicationDate || e2.date, i = (e2) => (0, l.Hu)(r(e2)), o = (e2) => {
    let t2 = r(e2);
    return t2 ? (0, l.eN)(t2) : void 0;
  }, s = (e2) => {
    var t2, n2;
    return null != (n2 = null == (t2 = e2.authors) ? void 0 : t2.map((e3) => e3.full_name).filter(Boolean)) ? n2 : [];
  }, c = (e2) => s(e2).join(", "), d = (e2) => {
    var t2, n2;
    return null != (n2 = e2.quartileOverride) ? n2 : null == (t2 = e2.sjr_best_quartile) ? void 0 : t2.value;
  }, u = (e2) => {
    switch (e2) {
      case "Q1":
        return "Top 25%";
      case "Q2":
        return "Top 25\u201350%";
      case "Q3":
        return "Top 50\u201375%";
      case "Q4":
        return "Bottom 25%";
      default:
        return "";
    }
  }, p = (e2) => {
    var t2;
    return null != (t2 = e2.citationsCountDyson) ? t2 : 0;
  }, x = (e2) => "true" === String(e2.isOpenAccess).toLowerCase(), h = (e2) => {
    var t2, n2;
    if (e2.externalUrl) return e2.externalUrl;
    let l2 = null == (n2 = e2.links) || null == (t2 = n2.find((e3) => e3.is_best)) ? void 0 : t2.src;
    return l2 && /^https?:\/\//i.test(l2) ? l2 : void 0;
  }, m = { "Document Import": "yellow", Imported: "blue" }, b = (e2) => {
    var t2;
    let { sourceField: n2, sourceTooltip: l2 } = (0, a.l)(e2.sourceOrigin || e2.source);
    if (n2) return { label: n2, tooltip: l2, color: null != (t2 = m[n2]) ? t2 : "green" };
  };
}, 60522: (e, t, n) => {
  n.d(t, { B: () => o, t: () => i });
  var l = n(78773), a = n(20812), r = n(78370);
  function i() {
    let { webApiClient: e2 } = (0, r.p)();
    return { getDocumentCitationStyle: (t2) => e2.get("/api/v1/citation/document/".concat(t2, "/style")).then(a.m1.parse) };
  }
  let o = function(e2) {
    let t2 = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1], { getDocumentCitationStyle: n2 } = i(), { data: a2, isInitialLoading: r2 } = (0, l.useQuery)({ queryKey: ["document-citation-style", e2], queryFn: function() {
      return n2(e2);
    }, cacheTime: 0, refetchOnWindowFocus: false, refetchOnMount: false, enabled: !!e2 && t2 });
    return { documentCitationStyle: a2, isLoadingDocumentCitationStyle: r2 };
  };
}, 66138: (e, t, n) => {
  n.d(t, { v: () => s });
  var l = n(78773), a = n(84908), r = n(53239), i = n(78759), o = n(85377);
  function s(e2) {
    let t2 = (0, o.C)(), n2 = (0, l.useQueryClient)(), s2 = (0, l.useMutation)({ mutationFn: async (n3) => t2.PATCH("".concat(a.m4).concat(e2, "/items/move-remove"), { itemIds: n3.itemIds, addToCollectionIds: n3.addToCollectionIds, removeToCollectionIds: n3.removeToCollectionIds }), onSuccess: () => {
      n2.invalidateQueries({ queryKey: [i.l] });
    } }), c = (0, r.useCallback)(async (e3) => s2.mutateAsync(e3), [s2]);
    return (0, r.useMemo)(() => ({ moveRemoveCollectionsFromItem: c, isMovingOrRemovingCollectionItem: s2.isLoading }), [c, s2.isLoading]);
  }
}, 66685: (e, t, n) => {
  n.d(t, { F2: () => k, GI: () => N, UK: () => m, co: () => h, jN: () => b, vi: () => g, zA: () => w });
  var l = n(53239), a = n(11445), r = n(95847);
  let i = a.z.object({ uploadId: a.z.string().optional(), citationId: a.z.number().int().optional(), name: a.z.string(), type: a.z.string(), resourceType: a.z.enum(["UPLOAD", "LIBRARY", "RESEARCH"]), parentItemId: a.z.number().int().nullish() }), o = a.z.object({ files: a.z.array(i).min(1), expiresAt: a.z.number().finite() }), s = a.z.string().min(1).max(128).regex(/^[\w-]+$/), c = (0, r.s)("__paperpalPendingChatHandoff", "paperpal:chat-handoff"), d = null, u = 0, p = () => {
    null !== d && (clearTimeout(d), d = null);
  }, x = (e2) => Date.now() >= e2.expiresAt, h = () => {
    u += 1, p(), c.clear();
  }, m = (e2) => {
    p();
    let t2 = ++u;
    c.request({ files: e2, expiresAt: Date.now() + 12e4 }), d = setTimeout(() => {
      t2 === u && h();
    }, 12e4);
  }, b = () => {
    var e2;
    let t2 = null != (e2 = c.useValue()) ? e2 : null, n2 = null !== t2 && x(t2);
    return (0, l.useEffect)(() => {
      n2 && h();
    }, [n2]), n2 ? null : t2;
  }, f = "paperpal:chat-handoff:", g = "chatHandoff", v = () => {
    try {
      return window.localStorage;
    } catch (e2) {
      return null;
    }
  }, j = (e2) => {
    if (!e2) return null;
    try {
      let t2 = o.safeParse(JSON.parse(e2));
      return t2.success ? t2.data : null;
    } catch (e3) {
      return null;
    }
  }, y = (e2) => {
    try {
      for (let t2 = e2.length - 1; t2 >= 0; t2--) {
        let n2 = e2.key(t2);
        if (!(null == n2 ? void 0 : n2.startsWith(f))) continue;
        let l2 = j(e2.getItem(n2));
        (!l2 || Date.now() >= l2.expiresAt) && e2.removeItem(n2);
      }
    } catch (e3) {
    }
  }, w = (e2) => {
    let t2 = v();
    if (!t2) return null;
    y(t2);
    let n2 = "undefined" != typeof crypto && "randomUUID" in crypto ? crypto.randomUUID() : "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2));
    try {
      return t2.setItem(f + n2, JSON.stringify({ files: e2, expiresAt: Date.now() + 12e4 })), n2;
    } catch (e3) {
      return null;
    }
  }, k = (e2) => {
    try {
      var t2;
      null == (t2 = v()) || t2.removeItem(f + e2);
    } catch (e3) {
    }
  }, C = () => {
    let e2 = new URL(window.location.href), t2 = e2.searchParams.get(g);
    if (!t2) return;
    e2.searchParams.delete(g), window.history.replaceState(window.history.state, "", e2.toString());
    let n2 = s.safeParse(t2);
    if (!n2.success) return;
    let l2 = v();
    if (!l2) return;
    let a2 = f + n2.data, r2 = l2.getItem(a2);
    l2.removeItem(a2);
    let i2 = j(r2);
    !(!i2 || Date.now() >= i2.expiresAt) && (c.getValue() || m(i2.files));
  }, N = () => {
    (0, l.useEffect)(() => {
      C();
    }, []);
  };
}, 85377: (e, t, n) => {
  n.d(t, { C: () => r });
  var l = n(78773), a = n(78370);
  function r() {
    let { webApiClient: e2 } = (0, a.p)();
    return { GET: function(t2, n2, a2) {
      var r2;
      return (0, l.useQuery)({ queryKey: null != (r2 = null == a2 ? void 0 : a2.queryKey) ? r2 : [t2], queryFn: async () => {
        let l2 = await e2.get(t2);
        return n2.parse(l2);
      }, retry: false, refetchOnWindowFocus: false, ...a2 });
    }, POST: async (t2, n2, l2) => {
      let a2 = await e2.post(t2, n2);
      return l2.parse(a2);
    }, PUT: async (t2, n2, l2) => {
      let a2 = await e2.put(t2, n2);
      return l2.parse(a2);
    }, PATCH: async (t2, n2, l2) => {
      let a2 = await e2.patch(t2, n2);
      return l2 ? l2.parse(a2) : a2;
    }, DELETE: async (t2, n2) => {
      let l2 = await e2.delete(t2);
      return n2 ? n2.parse(l2) : l2;
    }, GET_DUMMY: function(e3, t2, n2) {
      var a2;
      return (0, l.useQuery)({ queryKey: null != (a2 = null == n2 ? void 0 : n2.queryKey) ? a2 : [e3], queryFn: async () => {
        let n3 = await fetch(e3), l2 = await n3.json();
        return t2.parse(l2);
      }, retry: false, refetchOnWindowFocus: false, ...n2 });
    } };
  }
}, 99770: (e, t, n) => {
  n.d(t, { V: () => o });
  var l = n(80263), a = n(74356), r = n(53239);
  let i = (0, a.j)((0, r.forwardRef)((e2, t2) => (0, l.jsx)("button", { ref: t2, ...e2 }))), o = (0, r.forwardRef)((e2, t2) => (0, l.jsx)(i, { ref: t2, ...e2 }));
  o.displayName = "TrackedButton";
} }]);
