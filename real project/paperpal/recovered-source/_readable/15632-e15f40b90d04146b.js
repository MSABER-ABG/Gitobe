(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[15632], { 10413: (e, t, r) => {
  "use strict";
  r.d(t, { l$: () => ep, Ay: () => eu });
  var n, s = r(53239);
  let i = { data: "" }, l = (e2) => {
    if ("object" == typeof window) {
      let t2 = (e2 ? e2.querySelector("#_goober") : window._goober) || Object.assign(document.createElement("style"), { innerHTML: " ", id: "_goober" });
      return t2.nonce = window.__nonce__, t2.parentNode || (e2 || document.head).appendChild(t2), t2.firstChild;
    }
    return e2 || i;
  }, a = /(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g, o = /\/\*[^]*?\*\/|  +/g, c = /\n+/g, p = (e2, t2) => {
    let r2 = "", n2 = "", s2 = "";
    for (let i2 in e2) {
      let l2 = e2[i2];
      "@" == i2[0] ? "i" == i2[1] ? r2 = i2 + " " + l2 + ";" : n2 += "f" == i2[1] ? p(l2, i2) : i2 + "{" + p(l2, "k" == i2[1] ? "" : t2) + "}" : "object" == typeof l2 ? n2 += p(l2, t2 ? t2.replace(/([^,])+/g, (e3) => i2.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g, (t3) => /&/.test(t3) ? t3.replace(/&/g, e3) : e3 ? e3 + " " + t3 : t3)) : i2) : null != l2 && (i2 = /^--/.test(i2) ? i2 : i2.replace(/[A-Z]/g, "-$&").toLowerCase(), s2 += p.p ? p.p(i2, l2) : i2 + ":" + l2 + ";");
    }
    return r2 + (t2 && s2 ? t2 + "{" + s2 + "}" : s2) + n2;
  }, u = {}, h = (e2) => {
    if ("object" == typeof e2) {
      let t2 = "";
      for (let r2 in e2) t2 += r2 + h(e2[r2]);
      return t2;
    }
    return e2;
  }, d = (e2, t2, r2, n2, s2) => {
    let i2 = h(e2), l2 = u[i2] || (u[i2] = ((e3) => {
      let t3 = 0, r3 = 11;
      for (; t3 < e3.length; ) r3 = 101 * r3 + e3.charCodeAt(t3++) >>> 0;
      return "go" + r3;
    })(i2));
    if (!u[l2]) {
      let t3 = i2 !== e2 ? e2 : ((e3) => {
        let t4, r3, n3 = [{}];
        for (; t4 = a.exec(e3.replace(o, "")); ) t4[4] ? n3.shift() : t4[3] ? (r3 = t4[3].replace(c, " ").trim(), n3.unshift(n3[0][r3] = n3[0][r3] || {})) : n3[0][t4[1]] = t4[2].replace(c, " ").trim();
        return n3[0];
      })(e2);
      u[l2] = p(s2 ? { ["@keyframes " + l2]: t3 } : t3, r2 ? "" : "." + l2);
    }
    let d2 = r2 && u.g ? u.g : null;
    return r2 && (u.g = u[l2]), ((e3, t3, r3, n3) => {
      n3 ? t3.data = t3.data.replace(n3, e3) : -1 === t3.data.indexOf(e3) && (t3.data = r3 ? e3 + t3.data : t3.data + e3);
    })(u[l2], t2, n2, d2), l2;
  }, f = (e2, t2, r2) => e2.reduce((e3, n2, s2) => {
    let i2 = t2[s2];
    if (i2 && i2.call) {
      let e4 = i2(r2), t3 = e4 && e4.props && e4.props.className || /^go/.test(e4) && e4;
      i2 = t3 ? "." + t3 : e4 && "object" == typeof e4 ? e4.props ? "" : p(e4, "") : false === e4 ? "" : e4;
    }
    return e3 + n2 + (null == i2 ? "" : i2);
  }, "");
  function g(e2) {
    let t2 = this || {}, r2 = e2.call ? e2(t2.p) : e2;
    return d(r2.unshift ? r2.raw ? f(r2, [].slice.call(arguments, 1), t2.p) : r2.reduce((e3, r3) => Object.assign(e3, r3 && r3.call ? r3(t2.p) : r3), {}) : r2, l(t2.target), t2.g, t2.o, t2.k);
  }
  g.bind({ g: 1 });
  let m, k, x, b = g.bind({ k: 1 });
  function y(e2, t2) {
    let r2 = this || {};
    return function() {
      let n2 = arguments;
      function s2(i2, l2) {
        let a2 = Object.assign({}, i2), o2 = a2.className || s2.className;
        r2.p = Object.assign({ theme: k && k() }, a2), r2.o = / *go\d+/.test(o2), a2.className = g.apply(r2, n2) + (o2 ? " " + o2 : ""), t2 && (a2.ref = l2);
        let c2 = e2;
        return e2[0] && (c2 = a2.as || e2, delete a2.as), x && c2[0] && x(a2), m(c2, a2);
      }
      return t2 ? t2(s2) : s2;
    };
  }
  var w = (e2) => "function" == typeof e2, v = (e2, t2) => w(e2) ? e2(t2) : e2, $ = /* @__PURE__ */ (() => {
    let e2 = 0;
    return () => (++e2).toString();
  })(), R = /* @__PURE__ */ (() => {
    let e2;
    return () => {
      if (void 0 === e2 && "u" > typeof window) {
        let t2 = matchMedia("(prefers-reduced-motion: reduce)");
        e2 = !t2 || t2.matches;
      }
      return e2;
    };
  })(), A = "default", S = (e2, t2) => {
    let { toastLimit: r2 } = e2.settings;
    switch (t2.type) {
      case 0:
        return { ...e2, toasts: [t2.toast, ...e2.toasts].slice(0, r2) };
      case 1:
        return { ...e2, toasts: e2.toasts.map((e3) => e3.id === t2.toast.id ? { ...e3, ...t2.toast } : e3) };
      case 2:
        let { toast: n2 } = t2;
        return S(e2, { type: +!!e2.toasts.find((e3) => e3.id === n2.id), toast: n2 });
      case 3:
        let { toastId: s2 } = t2;
        return { ...e2, toasts: e2.toasts.map((e3) => e3.id === s2 || void 0 === s2 ? { ...e3, dismissed: true, visible: false } : e3) };
      case 4:
        return void 0 === t2.toastId ? { ...e2, toasts: [] } : { ...e2, toasts: e2.toasts.filter((e3) => e3.id !== t2.toastId) };
      case 5:
        return { ...e2, pausedAt: t2.time };
      case 6:
        let i2 = t2.time - (e2.pausedAt || 0);
        return { ...e2, pausedAt: void 0, toasts: e2.toasts.map((e3) => ({ ...e3, pauseDuration: e3.pauseDuration + i2 })) };
    }
  }, E = [], z = { toasts: [], pausedAt: void 0, settings: { toastLimit: 20 } }, T = {}, C = (e2, t2 = A) => {
    T[t2] = S(T[t2] || z, e2), E.forEach(([e3, r2]) => {
      e3 === t2 && r2(T[t2]);
    });
  }, I = (e2) => Object.keys(T).forEach((t2) => C(e2, t2)), _ = (e2) => Object.keys(T).find((t2) => T[t2].toasts.some((t3) => t3.id === e2)), D = (e2 = A) => (t2) => {
    C(t2, e2);
  }, P = { blank: 4e3, error: 4e3, success: 2e3, loading: 1 / 0, custom: 4e3 }, j = (e2 = {}, t2 = A) => {
    let [r2, n2] = (0, s.useState)(T[t2] || z), i2 = (0, s.useRef)(T[t2]);
    (0, s.useEffect)(() => (i2.current !== T[t2] && n2(T[t2]), E.push([t2, n2]), () => {
      let e3 = E.findIndex(([e4]) => e4 === t2);
      e3 > -1 && E.splice(e3, 1);
    }), [t2]);
    let l2 = r2.toasts.map((t3) => {
      var r3, n3, s2;
      return { ...e2, ...e2[t3.type], ...t3, removeDelay: t3.removeDelay || (null == (r3 = e2[t3.type]) ? void 0 : r3.removeDelay) || (null == e2 ? void 0 : e2.removeDelay), duration: t3.duration || (null == (n3 = e2[t3.type]) ? void 0 : n3.duration) || (null == e2 ? void 0 : e2.duration) || P[t3.type], style: { ...e2.style, ...null == (s2 = e2[t3.type]) ? void 0 : s2.style, ...t3.style } };
    });
    return { ...r2, toasts: l2 };
  }, L = (e2, t2 = "blank", r2) => ({ createdAt: Date.now(), visible: true, dismissed: false, type: t2, ariaProps: { role: "status", "aria-live": "polite" }, message: e2, pauseDuration: 0, ...r2, id: (null == r2 ? void 0 : r2.id) || $() }), N = (e2) => (t2, r2) => {
    let n2 = L(t2, e2, r2);
    return D(n2.toasterId || _(n2.id))({ type: 2, toast: n2 }), n2.id;
  }, O = (e2, t2) => N("blank")(e2, t2);
  O.error = N("error"), O.success = N("success"), O.loading = N("loading"), O.custom = N("custom"), O.dismiss = (e2, t2) => {
    let r2 = { type: 3, toastId: e2 };
    t2 ? D(t2)(r2) : I(r2);
  }, O.dismissAll = (e2) => O.dismiss(void 0, e2), O.remove = (e2, t2) => {
    let r2 = { type: 4, toastId: e2 };
    t2 ? D(t2)(r2) : I(r2);
  }, O.removeAll = (e2) => O.remove(void 0, e2), O.promise = (e2, t2, r2) => {
    let n2 = O.loading(t2.loading, { ...r2, ...null == r2 ? void 0 : r2.loading });
    return "function" == typeof e2 && (e2 = e2()), e2.then((e3) => {
      let s2 = t2.success ? v(t2.success, e3) : void 0;
      return s2 ? O.success(s2, { id: n2, ...r2, ...null == r2 ? void 0 : r2.success }) : O.dismiss(n2), e3;
    }).catch((e3) => {
      let s2 = t2.error ? v(t2.error, e3) : void 0;
      s2 ? O.error(s2, { id: n2, ...r2, ...null == r2 ? void 0 : r2.error }) : O.dismiss(n2);
    }), e2;
  };
  var B = 1e3, q = (e2, t2 = "default") => {
    let { toasts: r2, pausedAt: n2 } = j(e2, t2), i2 = (0, s.useRef)(/* @__PURE__ */ new Map()).current, l2 = (0, s.useCallback)((e3, t3 = B) => {
      if (i2.has(e3)) return;
      let r3 = setTimeout(() => {
        i2.delete(e3), a2({ type: 4, toastId: e3 });
      }, t3);
      i2.set(e3, r3);
    }, []);
    (0, s.useEffect)(() => {
      if (n2) return;
      let e3 = Date.now(), s2 = r2.map((r3) => {
        if (r3.duration === 1 / 0) return;
        let n3 = (r3.duration || 0) + r3.pauseDuration - (e3 - r3.createdAt);
        if (n3 < 0) {
          r3.visible && O.dismiss(r3.id);
          return;
        }
        return setTimeout(() => O.dismiss(r3.id, t2), n3);
      });
      return () => {
        s2.forEach((e4) => e4 && clearTimeout(e4));
      };
    }, [r2, n2, t2]);
    let a2 = (0, s.useCallback)(D(t2), [t2]), o2 = (0, s.useCallback)(() => {
      a2({ type: 5, time: Date.now() });
    }, [a2]), c2 = (0, s.useCallback)((e3, t3) => {
      a2({ type: 1, toast: { id: e3, height: t3 } });
    }, [a2]), p2 = (0, s.useCallback)(() => {
      n2 && a2({ type: 6, time: Date.now() });
    }, [n2, a2]), u2 = (0, s.useCallback)((e3, t3) => {
      let { reverseOrder: n3 = false, gutter: s2 = 8, defaultPosition: i3 } = t3 || {}, l3 = r2.filter((t4) => (t4.position || i3) === (e3.position || i3) && t4.height), a3 = l3.findIndex((t4) => t4.id === e3.id), o3 = l3.filter((e4, t4) => t4 < a3 && e4.visible).length;
      return l3.filter((e4) => e4.visible).slice(...n3 ? [o3 + 1] : [0, o3]).reduce((e4, t4) => e4 + (t4.height || 0) + s2, 0);
    }, [r2]);
    return (0, s.useEffect)(() => {
      r2.forEach((e3) => {
        if (e3.dismissed) l2(e3.id, e3.removeDelay);
        else {
          let t3 = i2.get(e3.id);
          t3 && (clearTimeout(t3), i2.delete(e3.id));
        }
      });
    }, [r2, l2]), { toasts: r2, handlers: { updateHeight: c2, startPause: o2, endPause: p2, calculateOffset: u2 } };
  }, Z = b`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`, M = b`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`, F = b`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`, H = y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(e2) => e2.primary || "#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Z} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${M} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${(e2) => e2.secondary || "#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${F} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`, G = b`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`, Q = y("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${(e2) => e2.secondary || "#e0e0e0"};
  border-right-color: ${(e2) => e2.primary || "#616161"};
  animation: ${G} 1s linear infinite;
`, U = b`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`, K = b`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`, V = y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(e2) => e2.primary || "#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${U} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${K} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${(e2) => e2.secondary || "#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`, W = y("div")`
  position: absolute;
`, Y = y("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`, X = b`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`, J = y("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${X} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`, ee = ({ toast: e2 }) => {
    let { icon: t2, type: r2, iconTheme: n2 } = e2;
    return void 0 !== t2 ? "string" == typeof t2 ? s.createElement(J, null, t2) : t2 : "blank" === r2 ? null : s.createElement(Y, null, s.createElement(Q, { ...n2 }), "loading" !== r2 && s.createElement(W, null, "error" === r2 ? s.createElement(H, { ...n2 }) : s.createElement(V, { ...n2 })));
  }, et = (e2) => `
0% {transform: translate3d(0,${-200 * e2}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`, er = (e2) => `
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150 * e2}%,-1px) scale(.6); opacity:0;}
`, en = y("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`, es = y("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`, ei = (e2, t2) => {
    let r2 = e2.includes("top") ? 1 : -1, [n2, s2] = R() ? ["0%{opacity:0;} 100%{opacity:1;}", "0%{opacity:1;} 100%{opacity:0;}"] : [et(r2), er(r2)];
    return { animation: t2 ? `${b(n2)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards` : `${b(s2)} 0.4s forwards cubic-bezier(.06,.71,.55,1)` };
  }, el = s.memo(({ toast: e2, position: t2, style: r2, children: n2 }) => {
    let i2 = e2.height ? ei(e2.position || t2 || "top-center", e2.visible) : { opacity: 0 }, l2 = s.createElement(ee, { toast: e2 }), a2 = s.createElement(es, { ...e2.ariaProps }, v(e2.message, e2));
    return s.createElement(en, { className: e2.className, style: { ...i2, ...r2, ...e2.style } }, "function" == typeof n2 ? n2({ icon: l2, message: a2 }) : s.createElement(s.Fragment, null, l2, a2));
  });
  n = s.createElement, p.p = void 0, m = n, k = void 0, x = void 0;
  var ea = ({ id: e2, className: t2, style: r2, onHeightUpdate: n2, children: i2 }) => {
    let l2 = s.useCallback((t3) => {
      if (t3) {
        let r3 = () => {
          n2(e2, t3.getBoundingClientRect().height);
        };
        r3(), new MutationObserver(r3).observe(t3, { subtree: true, childList: true, characterData: true });
      }
    }, [e2, n2]);
    return s.createElement("div", { ref: l2, className: t2, style: r2 }, i2);
  }, eo = (e2, t2) => {
    let r2 = e2.includes("top"), n2 = e2.includes("center") ? { justifyContent: "center" } : e2.includes("right") ? { justifyContent: "flex-end" } : {};
    return { left: 0, right: 0, display: "flex", position: "absolute", transition: R() ? void 0 : "all 230ms cubic-bezier(.21,1.02,.73,1)", transform: `translateY(${t2 * (r2 ? 1 : -1)}px)`, ...r2 ? { top: 0 } : { bottom: 0 }, ...n2 };
  }, ec = g`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`, ep = ({ reverseOrder: e2, position: t2 = "top-center", toastOptions: r2, gutter: n2, children: i2, toasterId: l2, containerStyle: a2, containerClassName: o2 }) => {
    let { toasts: c2, handlers: p2 } = q(r2, l2);
    return s.createElement("div", { "data-rht-toaster": l2 || "", style: { position: "fixed", zIndex: 9999, top: 16, left: 16, right: 16, bottom: 16, pointerEvents: "none", ...a2 }, className: o2, onMouseEnter: p2.startPause, onMouseLeave: p2.endPause }, c2.map((r3) => {
      let l3 = r3.position || t2, a3 = eo(l3, p2.calculateOffset(r3, { reverseOrder: e2, gutter: n2, defaultPosition: t2 }));
      return s.createElement(ea, { id: r3.id, key: r3.id, onHeightUpdate: p2.updateHeight, className: r3.visible ? ec : "", style: a3 }, "custom" === r3.type ? v(r3.message, r3) : i2 ? i2(r3) : s.createElement(el, { toast: r3, position: l3 }));
    }));
  }, eu = O;
}, 11230: (e, t) => {
  var r;
  !(function() {
    "use strict";
    var n = {}.hasOwnProperty;
    function s() {
      for (var e2 = "", t2 = 0; t2 < arguments.length; t2++) {
        var r2 = arguments[t2];
        r2 && (e2 = i(e2, (function(e3) {
          if ("string" == typeof e3 || "number" == typeof e3) return e3;
          if ("object" != typeof e3) return "";
          if (Array.isArray(e3)) return s.apply(null, e3);
          if (e3.toString !== Object.prototype.toString && !e3.toString.toString().includes("[native code]")) return e3.toString();
          var t3 = "";
          for (var r3 in e3) n.call(e3, r3) && e3[r3] && (t3 = i(t3, r3));
          return t3;
        })(r2)));
      }
      return e2;
    }
    function i(e2, t2) {
      return t2 ? e2 ? e2 + " " + t2 : e2 + t2 : e2;
    }
    e.exports ? (s.default = s, e.exports = s) : void 0 === (r = (function() {
      return s;
    }).apply(t, [])) || (e.exports = r);
  })();
}, 46208: (e, t, r) => {
  "use strict";
  function n() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  r.d(t, { A4: () => eo, Dz: () => eh, xI: () => ef });
  var s = n(), i = { exec: () => null };
  function l(e2, t2 = "") {
    let r2 = "string" == typeof e2 ? e2 : e2.source, n2 = { replace: (e3, t3) => {
      let s2 = "string" == typeof t3 ? t3 : t3.source;
      return s2 = s2.replace(a.caret, "$1"), r2 = r2.replace(e3, s2), n2;
    }, getRegex: () => new RegExp(r2, t2) };
    return n2;
  }
  var a = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceTabs: /^\t+/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] /, listReplaceTask: /^\[[ xX]\] +/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (e2) => RegExp(`^( {0,3}${e2})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}#`), htmlBeginRegex: (e2) => RegExp(`^ {0,${Math.min(3, e2 - 1)}}<(?:[a-z].*>|!--)`, "i") }, o = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, c = /(?:[*+-]|\d{1,9}[.)])/, p = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, u = l(p).replace(/bull/g, c).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), h = l(p).replace(/bull/g, c).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), d = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, f = /(?!\s*\])(?:\\.|[^\[\]\\])+/, g = l(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", f).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), m = l(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, c).getRegex(), k = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", x = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, b = l("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", x).replace("tag", k).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), y = l(d).replace("hr", o).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", k).getRegex(), w = { blockquote: l(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", y).getRegex(), code: /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, def: g, fences: /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, heading: /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, hr: o, html: b, lheading: u, list: m, newline: /^(?:[ \t]*(?:\n|$))+/, paragraph: y, table: i, text: /^[^\n]+/ }, v = l("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", o).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", k).getRegex(), $ = { ...w, lheading: h, table: v, paragraph: l(d).replace("hr", o).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", v).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", k).getRegex() }, R = { ...w, html: l(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", x).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: i, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: l(d).replace("hr", o).replace("heading", " *#{1,6} *[^\n]").replace("lheading", u).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() }, A = /^( {2,}|\\)\n(?!\s*$)/, S = /[\p{P}\p{S}]/u, E = /[\s\p{P}\p{S}]/u, z = /[^\s\p{P}\p{S}]/u, T = l(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, E).getRegex(), C = /(?!~)[\p{P}\p{S}]/u, I = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, _ = l(I, "u").replace(/punct/g, S).getRegex(), D = l(I, "u").replace(/punct/g, C).getRegex(), P = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", j = l(P, "gu").replace(/notPunctSpace/g, z).replace(/punctSpace/g, E).replace(/punct/g, S).getRegex(), L = l(P, "gu").replace(/notPunctSpace/g, /(?:[^\s\p{P}\p{S}]|~)/u).replace(/punctSpace/g, /(?!~)[\s\p{P}\p{S}]/u).replace(/punct/g, C).getRegex(), N = l("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, z).replace(/punctSpace/g, E).replace(/punct/g, S).getRegex(), O = l(/\\(punct)/, "gu").replace(/punct/g, S).getRegex(), B = l(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), q = l(x).replace("(?:-->|$)", "-->").getRegex(), Z = l("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", q).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), M = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, F = l(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", M).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), H = l(/^!?\[(label)\]\[(ref)\]/).replace("label", M).replace("ref", f).getRegex(), G = l(/^!?\[(ref)\](?:\[\])?/).replace("ref", f).getRegex(), Q = l("reflink|nolink(?!\\()", "g").replace("reflink", H).replace("nolink", G).getRegex(), U = { _backpedal: i, anyPunctuation: O, autolink: B, blockSkip: /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, br: A, code: /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, del: i, emStrongLDelim: _, emStrongRDelimAst: j, emStrongRDelimUnd: N, escape: /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, link: F, nolink: G, punctuation: T, reflink: H, reflinkSearch: Q, tag: Z, text: /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, url: i }, K = { ...U, link: l(/^!?\[(label)\]\((.*?)\)/).replace("label", M).getRegex(), reflink: l(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", M).getRegex() }, V = { ...U, emStrongRDelimAst: L, emStrongLDelim: D, url: l(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/, text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/ }, W = { ...V, br: l(A).replace("{2,}", "*").getRegex(), text: l(V.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, Y = { normal: w, gfm: $, pedantic: R }, X = { normal: U, gfm: V, breaks: W, pedantic: K }, J = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, ee = (e2) => J[e2];
  function et(e2, t2) {
    if (t2) {
      if (a.escapeTest.test(e2)) return e2.replace(a.escapeReplace, ee);
    } else if (a.escapeTestNoEncode.test(e2)) return e2.replace(a.escapeReplaceNoEncode, ee);
    return e2;
  }
  function er(e2) {
    try {
      e2 = encodeURI(e2).replace(a.percentDecode, "%");
    } catch {
      return null;
    }
    return e2;
  }
  function en(e2, t2) {
    let r2 = e2.replace(a.findPipe, (e3, t3, r3) => {
      let n3 = false, s2 = t3;
      for (; --s2 >= 0 && "\\" === r3[s2]; ) n3 = !n3;
      return n3 ? "|" : " |";
    }).split(a.splitPipe), n2 = 0;
    if (r2[0].trim() || r2.shift(), r2.length > 0 && !r2.at(-1)?.trim() && r2.pop(), t2) if (r2.length > t2) r2.splice(t2);
    else for (; r2.length < t2; ) r2.push("");
    for (; n2 < r2.length; n2++) r2[n2] = r2[n2].trim().replace(a.slashPipe, "|");
    return r2;
  }
  function es(e2, t2, r2) {
    let n2 = e2.length;
    if (0 === n2) return "";
    let s2 = 0;
    for (; s2 < n2; ) {
      let i2 = e2.charAt(n2 - s2 - 1);
      if (i2 !== t2 || r2) if (i2 !== t2 && r2) s2++;
      else break;
      else s2++;
    }
    return e2.slice(0, n2 - s2);
  }
  function ei(e2, t2, r2, n2, s2) {
    let i2 = t2.href, l2 = t2.title || null, a2 = e2[1].replace(s2.other.outputLinkReplace, "$1");
    n2.state.inLink = true;
    let o2 = { type: "!" === e2[0].charAt(0) ? "image" : "link", raw: r2, href: i2, title: l2, text: a2, tokens: n2.inlineTokens(a2) };
    return n2.state.inLink = false, o2;
  }
  var el = class {
    options;
    rules;
    lexer;
    constructor(e2) {
      this.options = e2 || s;
    }
    space(e2) {
      let t2 = this.rules.block.newline.exec(e2);
      if (t2 && t2[0].length > 0) return { type: "space", raw: t2[0] };
    }
    code(e2) {
      let t2 = this.rules.block.code.exec(e2);
      if (t2) {
        let e3 = t2[0].replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: t2[0], codeBlockStyle: "indented", text: this.options.pedantic ? e3 : es(e3, "\n") };
      }
    }
    fences(e2) {
      let t2 = this.rules.block.fences.exec(e2);
      if (t2) {
        let e3 = t2[0], r2 = (function(e4, t3, r3) {
          let n2 = e4.match(r3.other.indentCodeCompensation);
          if (null === n2) return t3;
          let s2 = n2[1];
          return t3.split("\n").map((e5) => {
            let t4 = e5.match(r3.other.beginningSpace);
            if (null === t4) return e5;
            let [n3] = t4;
            return n3.length >= s2.length ? e5.slice(s2.length) : e5;
          }).join("\n");
        })(e3, t2[3] || "", this.rules);
        return { type: "code", raw: e3, lang: t2[2] ? t2[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t2[2], text: r2 };
      }
    }
    heading(e2) {
      let t2 = this.rules.block.heading.exec(e2);
      if (t2) {
        let e3 = t2[2].trim();
        if (this.rules.other.endingHash.test(e3)) {
          let t3 = es(e3, "#");
          this.options.pedantic ? e3 = t3.trim() : (!t3 || this.rules.other.endingSpaceChar.test(t3)) && (e3 = t3.trim());
        }
        return { type: "heading", raw: t2[0], depth: t2[1].length, text: e3, tokens: this.lexer.inline(e3) };
      }
    }
    hr(e2) {
      let t2 = this.rules.block.hr.exec(e2);
      if (t2) return { type: "hr", raw: es(t2[0], "\n") };
    }
    blockquote(e2) {
      let t2 = this.rules.block.blockquote.exec(e2);
      if (t2) {
        let e3 = es(t2[0], "\n").split("\n"), r2 = "", n2 = "", s2 = [];
        for (; e3.length > 0; ) {
          let t3, i2 = false, l2 = [];
          for (t3 = 0; t3 < e3.length; t3++) if (this.rules.other.blockquoteStart.test(e3[t3])) l2.push(e3[t3]), i2 = true;
          else if (i2) break;
          else l2.push(e3[t3]);
          e3 = e3.slice(t3);
          let a2 = l2.join("\n"), o2 = a2.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
          r2 = r2 ? `${r2}
${a2}` : a2, n2 = n2 ? `${n2}
${o2}` : o2;
          let c2 = this.lexer.state.top;
          if (this.lexer.state.top = true, this.lexer.blockTokens(o2, s2, true), this.lexer.state.top = c2, 0 === e3.length) break;
          let p2 = s2.at(-1);
          if (p2?.type === "code") break;
          if (p2?.type === "blockquote") {
            let t4 = p2.raw + "\n" + e3.join("\n"), i3 = this.blockquote(t4);
            s2[s2.length - 1] = i3, r2 = r2.substring(0, r2.length - p2.raw.length) + i3.raw, n2 = n2.substring(0, n2.length - p2.text.length) + i3.text;
            break;
          }
          if (p2?.type === "list") {
            let t4 = p2.raw + "\n" + e3.join("\n"), i3 = this.list(t4);
            s2[s2.length - 1] = i3, r2 = r2.substring(0, r2.length - p2.raw.length) + i3.raw, n2 = n2.substring(0, n2.length - p2.raw.length) + i3.raw, e3 = t4.substring(s2.at(-1).raw.length).split("\n");
            continue;
          }
        }
        return { type: "blockquote", raw: r2, tokens: s2, text: n2 };
      }
    }
    list(e2) {
      let t2 = this.rules.block.list.exec(e2);
      if (t2) {
        let r2 = t2[1].trim(), n2 = r2.length > 1, s2 = { type: "list", raw: "", ordered: n2, start: n2 ? +r2.slice(0, -1) : "", loose: false, items: [] };
        r2 = n2 ? `\\d{1,9}\\${r2.slice(-1)}` : `\\${r2}`, this.options.pedantic && (r2 = n2 ? r2 : "[*+-]");
        let i2 = this.rules.other.listItemRegex(r2), l2 = false;
        for (; e2; ) {
          let r3, n3 = false, a3 = "", o2 = "";
          if (!(t2 = i2.exec(e2)) || this.rules.block.hr.test(e2)) break;
          a3 = t2[0], e2 = e2.substring(a3.length);
          let c2 = t2[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (e3) => " ".repeat(3 * e3.length)), p2 = e2.split("\n", 1)[0], u2 = !c2.trim(), h2 = 0;
          if (this.options.pedantic ? (h2 = 2, o2 = c2.trimStart()) : u2 ? h2 = t2[1].length + 1 : (h2 = (h2 = t2[2].search(this.rules.other.nonSpaceChar)) > 4 ? 1 : h2, o2 = c2.slice(h2), h2 += t2[1].length), u2 && this.rules.other.blankLine.test(p2) && (a3 += p2 + "\n", e2 = e2.substring(p2.length + 1), n3 = true), !n3) {
            let t3 = this.rules.other.nextBulletRegex(h2), r4 = this.rules.other.hrRegex(h2), n4 = this.rules.other.fencesBeginRegex(h2), s3 = this.rules.other.headingBeginRegex(h2), i3 = this.rules.other.htmlBeginRegex(h2);
            for (; e2; ) {
              let l3, d3 = e2.split("\n", 1)[0];
              if (p2 = d3, l3 = this.options.pedantic ? p2 = p2.replace(this.rules.other.listReplaceNesting, "  ") : p2.replace(this.rules.other.tabCharGlobal, "    "), n4.test(p2) || s3.test(p2) || i3.test(p2) || t3.test(p2) || r4.test(p2)) break;
              if (l3.search(this.rules.other.nonSpaceChar) >= h2 || !p2.trim()) o2 += "\n" + l3.slice(h2);
              else {
                if (u2 || c2.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || n4.test(c2) || s3.test(c2) || r4.test(c2)) break;
                o2 += "\n" + p2;
              }
              u2 || p2.trim() || (u2 = true), a3 += d3 + "\n", e2 = e2.substring(d3.length + 1), c2 = l3.slice(h2);
            }
          }
          !s2.loose && (l2 ? s2.loose = true : this.rules.other.doubleBlankLine.test(a3) && (l2 = true));
          let d2 = null;
          this.options.gfm && (d2 = this.rules.other.listIsTask.exec(o2)) && (r3 = "[ ] " !== d2[0], o2 = o2.replace(this.rules.other.listReplaceTask, "")), s2.items.push({ type: "list_item", raw: a3, task: !!d2, checked: r3, loose: false, text: o2, tokens: [] }), s2.raw += a3;
        }
        let a2 = s2.items.at(-1);
        if (!a2) return;
        a2.raw = a2.raw.trimEnd(), a2.text = a2.text.trimEnd(), s2.raw = s2.raw.trimEnd();
        for (let e3 = 0; e3 < s2.items.length; e3++) if (this.lexer.state.top = false, s2.items[e3].tokens = this.lexer.blockTokens(s2.items[e3].text, []), !s2.loose) {
          let t3 = s2.items[e3].tokens.filter((e4) => "space" === e4.type);
          s2.loose = t3.length > 0 && t3.some((e4) => this.rules.other.anyLine.test(e4.raw));
        }
        if (s2.loose) for (let e3 = 0; e3 < s2.items.length; e3++) s2.items[e3].loose = true;
        return s2;
      }
    }
    html(e2) {
      let t2 = this.rules.block.html.exec(e2);
      if (t2) return { type: "html", block: true, raw: t2[0], pre: "pre" === t2[1] || "script" === t2[1] || "style" === t2[1], text: t2[0] };
    }
    def(e2) {
      let t2 = this.rules.block.def.exec(e2);
      if (t2) {
        let e3 = t2[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r2 = t2[2] ? t2[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", n2 = t2[3] ? t2[3].substring(1, t2[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t2[3];
        return { type: "def", tag: e3, raw: t2[0], href: r2, title: n2 };
      }
    }
    table(e2) {
      let t2 = this.rules.block.table.exec(e2);
      if (!t2 || !this.rules.other.tableDelimiter.test(t2[2])) return;
      let r2 = en(t2[1]), n2 = t2[2].replace(this.rules.other.tableAlignChars, "").split("|"), s2 = t2[3]?.trim() ? t2[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], i2 = { type: "table", raw: t2[0], header: [], align: [], rows: [] };
      if (r2.length === n2.length) {
        for (let e3 of n2) this.rules.other.tableAlignRight.test(e3) ? i2.align.push("right") : this.rules.other.tableAlignCenter.test(e3) ? i2.align.push("center") : this.rules.other.tableAlignLeft.test(e3) ? i2.align.push("left") : i2.align.push(null);
        for (let e3 = 0; e3 < r2.length; e3++) i2.header.push({ text: r2[e3], tokens: this.lexer.inline(r2[e3]), header: true, align: i2.align[e3] });
        for (let e3 of s2) i2.rows.push(en(e3, i2.header.length).map((e4, t3) => ({ text: e4, tokens: this.lexer.inline(e4), header: false, align: i2.align[t3] })));
        return i2;
      }
    }
    lheading(e2) {
      let t2 = this.rules.block.lheading.exec(e2);
      if (t2) return { type: "heading", raw: t2[0], depth: "=" === t2[2].charAt(0) ? 1 : 2, text: t2[1], tokens: this.lexer.inline(t2[1]) };
    }
    paragraph(e2) {
      let t2 = this.rules.block.paragraph.exec(e2);
      if (t2) {
        let e3 = "\n" === t2[1].charAt(t2[1].length - 1) ? t2[1].slice(0, -1) : t2[1];
        return { type: "paragraph", raw: t2[0], text: e3, tokens: this.lexer.inline(e3) };
      }
    }
    text(e2) {
      let t2 = this.rules.block.text.exec(e2);
      if (t2) return { type: "text", raw: t2[0], text: t2[0], tokens: this.lexer.inline(t2[0]) };
    }
    escape(e2) {
      let t2 = this.rules.inline.escape.exec(e2);
      if (t2) return { type: "escape", raw: t2[0], text: t2[1] };
    }
    tag(e2) {
      let t2 = this.rules.inline.tag.exec(e2);
      if (t2) return !this.lexer.state.inLink && this.rules.other.startATag.test(t2[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t2[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t2[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t2[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t2[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t2[0] };
    }
    link(e2) {
      let t2 = this.rules.inline.link.exec(e2);
      if (t2) {
        let e3 = t2[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e3)) {
          if (!this.rules.other.endAngleBracket.test(e3)) return;
          let t3 = es(e3.slice(0, -1), "\\");
          if ((e3.length - t3.length) % 2 == 0) return;
        } else {
          let e4 = (function(e5, t3) {
            if (-1 === e5.indexOf(")")) return -1;
            let r3 = 0;
            for (let n3 = 0; n3 < e5.length; n3++) if ("\\" === e5[n3]) n3++;
            else if ("(" === e5[n3]) r3++;
            else if (e5[n3] === t3[1] && --r3 < 0) return n3;
            return r3 > 0 ? -2 : -1;
          })(t2[2], "()");
          if (-2 === e4) return;
          if (e4 > -1) {
            let r3 = (0 === t2[0].indexOf("!") ? 5 : 4) + t2[1].length + e4;
            t2[2] = t2[2].substring(0, e4), t2[0] = t2[0].substring(0, r3).trim(), t2[3] = "";
          }
        }
        let r2 = t2[2], n2 = "";
        if (this.options.pedantic) {
          let e4 = this.rules.other.pedanticHrefTitle.exec(r2);
          e4 && (r2 = e4[1], n2 = e4[3]);
        } else n2 = t2[3] ? t2[3].slice(1, -1) : "";
        return r2 = r2.trim(), this.rules.other.startAngleBracket.test(r2) && (r2 = this.options.pedantic && !this.rules.other.endAngleBracket.test(e3) ? r2.slice(1) : r2.slice(1, -1)), ei(t2, { href: r2 ? r2.replace(this.rules.inline.anyPunctuation, "$1") : r2, title: n2 ? n2.replace(this.rules.inline.anyPunctuation, "$1") : n2 }, t2[0], this.lexer, this.rules);
      }
    }
    reflink(e2, t2) {
      let r2;
      if ((r2 = this.rules.inline.reflink.exec(e2)) || (r2 = this.rules.inline.nolink.exec(e2))) {
        let e3 = t2[(r2[2] || r2[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
        if (!e3) {
          let e4 = r2[0].charAt(0);
          return { type: "text", raw: e4, text: e4 };
        }
        return ei(r2, e3, r2[0], this.lexer, this.rules);
      }
    }
    emStrong(e2, t2, r2 = "") {
      let n2 = this.rules.inline.emStrongLDelim.exec(e2);
      if (!(!n2 || n2[3] && r2.match(this.rules.other.unicodeAlphaNumeric)) && (!(n2[1] || n2[2]) || !r2 || this.rules.inline.punctuation.exec(r2))) {
        let r3 = [...n2[0]].length - 1, s2, i2, l2 = r3, a2 = 0, o2 = "*" === n2[0][0] ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (o2.lastIndex = 0, t2 = t2.slice(-1 * e2.length + r3); null != (n2 = o2.exec(t2)); ) {
          if (!(s2 = n2[1] || n2[2] || n2[3] || n2[4] || n2[5] || n2[6])) continue;
          if (i2 = [...s2].length, n2[3] || n2[4]) {
            l2 += i2;
            continue;
          }
          if ((n2[5] || n2[6]) && r3 % 3 && !((r3 + i2) % 3)) {
            a2 += i2;
            continue;
          }
          if ((l2 -= i2) > 0) continue;
          i2 = Math.min(i2, i2 + l2 + a2);
          let t3 = [...n2[0]][0].length, o3 = e2.slice(0, r3 + n2.index + t3 + i2);
          if (Math.min(r3, i2) % 2) {
            let e3 = o3.slice(1, -1);
            return { type: "em", raw: o3, text: e3, tokens: this.lexer.inlineTokens(e3) };
          }
          let c2 = o3.slice(2, -2);
          return { type: "strong", raw: o3, text: c2, tokens: this.lexer.inlineTokens(c2) };
        }
      }
    }
    codespan(e2) {
      let t2 = this.rules.inline.code.exec(e2);
      if (t2) {
        let e3 = t2[2].replace(this.rules.other.newLineCharGlobal, " "), r2 = this.rules.other.nonSpaceChar.test(e3), n2 = this.rules.other.startingSpaceChar.test(e3) && this.rules.other.endingSpaceChar.test(e3);
        return r2 && n2 && (e3 = e3.substring(1, e3.length - 1)), { type: "codespan", raw: t2[0], text: e3 };
      }
    }
    br(e2) {
      let t2 = this.rules.inline.br.exec(e2);
      if (t2) return { type: "br", raw: t2[0] };
    }
    del(e2) {
      let t2 = this.rules.inline.del.exec(e2);
      if (t2) return { type: "del", raw: t2[0], text: t2[2], tokens: this.lexer.inlineTokens(t2[2]) };
    }
    autolink(e2) {
      let t2 = this.rules.inline.autolink.exec(e2);
      if (t2) {
        let e3, r2;
        return r2 = "@" === t2[2] ? "mailto:" + (e3 = t2[1]) : e3 = t2[1], { type: "link", raw: t2[0], text: e3, href: r2, tokens: [{ type: "text", raw: e3, text: e3 }] };
      }
    }
    url(e2) {
      let t2;
      if (t2 = this.rules.inline.url.exec(e2)) {
        let e3, r2;
        if ("@" === t2[2]) r2 = "mailto:" + (e3 = t2[0]);
        else {
          let n2;
          do
            n2 = t2[0], t2[0] = this.rules.inline._backpedal.exec(t2[0])?.[0] ?? "";
          while (n2 !== t2[0]);
          e3 = t2[0], r2 = "www." === t2[1] ? "http://" + t2[0] : t2[0];
        }
        return { type: "link", raw: t2[0], text: e3, href: r2, tokens: [{ type: "text", raw: e3, text: e3 }] };
      }
    }
    inlineText(e2) {
      let t2 = this.rules.inline.text.exec(e2);
      if (t2) {
        let e3 = this.lexer.state.inRawBlock;
        return { type: "text", raw: t2[0], text: t2[0], escaped: e3 };
      }
    }
  }, ea = class e2 {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(e3) {
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e3 || s, this.options.tokenizer = this.options.tokenizer || new el(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, top: true };
      let t2 = { other: a, block: Y.normal, inline: X.normal };
      this.options.pedantic ? (t2.block = Y.pedantic, t2.inline = X.pedantic) : this.options.gfm && (t2.block = Y.gfm, this.options.breaks ? t2.inline = X.breaks : t2.inline = X.gfm), this.tokenizer.rules = t2;
    }
    static get rules() {
      return { block: Y, inline: X };
    }
    static lex(t2, r2) {
      return new e2(r2).lex(t2);
    }
    static lexInline(t2, r2) {
      return new e2(r2).inlineTokens(t2);
    }
    lex(e3) {
      e3 = e3.replace(a.carriageReturn, "\n"), this.blockTokens(e3, this.tokens);
      for (let e4 = 0; e4 < this.inlineQueue.length; e4++) {
        let t2 = this.inlineQueue[e4];
        this.inlineTokens(t2.src, t2.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e3, t2 = [], r2 = false) {
      for (this.options.pedantic && (e3 = e3.replace(a.tabCharGlobal, "    ").replace(a.spaceLine, "")); e3; ) {
        let n2;
        if (this.options.extensions?.block?.some((r3) => !!(n2 = r3.call({ lexer: this }, e3, t2)) && (e3 = e3.substring(n2.raw.length), t2.push(n2), true))) continue;
        if (n2 = this.tokenizer.space(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          1 === n2.raw.length && void 0 !== r3 ? r3.raw += "\n" : t2.push(n2);
          continue;
        }
        if (n2 = this.tokenizer.code(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          r3?.type === "paragraph" || r3?.type === "text" ? (r3.raw += "\n" + n2.raw, r3.text += "\n" + n2.text, this.inlineQueue.at(-1).src = r3.text) : t2.push(n2);
          continue;
        }
        if ((n2 = this.tokenizer.fences(e3)) || (n2 = this.tokenizer.heading(e3)) || (n2 = this.tokenizer.hr(e3)) || (n2 = this.tokenizer.blockquote(e3)) || (n2 = this.tokenizer.list(e3)) || (n2 = this.tokenizer.html(e3))) {
          e3 = e3.substring(n2.raw.length), t2.push(n2);
          continue;
        }
        if (n2 = this.tokenizer.def(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          r3?.type === "paragraph" || r3?.type === "text" ? (r3.raw += "\n" + n2.raw, r3.text += "\n" + n2.raw, this.inlineQueue.at(-1).src = r3.text) : this.tokens.links[n2.tag] || (this.tokens.links[n2.tag] = { href: n2.href, title: n2.title });
          continue;
        }
        if ((n2 = this.tokenizer.table(e3)) || (n2 = this.tokenizer.lheading(e3))) {
          e3 = e3.substring(n2.raw.length), t2.push(n2);
          continue;
        }
        let s2 = e3;
        if (this.options.extensions?.startBlock) {
          let t3, r3 = 1 / 0, n3 = e3.slice(1);
          this.options.extensions.startBlock.forEach((e4) => {
            "number" == typeof (t3 = e4.call({ lexer: this }, n3)) && t3 >= 0 && (r3 = Math.min(r3, t3));
          }), r3 < 1 / 0 && r3 >= 0 && (s2 = e3.substring(0, r3 + 1));
        }
        if (this.state.top && (n2 = this.tokenizer.paragraph(s2))) {
          let i2 = t2.at(-1);
          r2 && i2?.type === "paragraph" ? (i2.raw += "\n" + n2.raw, i2.text += "\n" + n2.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = i2.text) : t2.push(n2), r2 = s2.length !== e3.length, e3 = e3.substring(n2.raw.length);
          continue;
        }
        if (n2 = this.tokenizer.text(e3)) {
          e3 = e3.substring(n2.raw.length);
          let r3 = t2.at(-1);
          r3?.type === "text" ? (r3.raw += "\n" + n2.raw, r3.text += "\n" + n2.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = r3.text) : t2.push(n2);
          continue;
        }
        if (e3) {
          let t3 = "Infinite loop on byte: " + e3.charCodeAt(0);
          if (this.options.silent) {
            console.error(t3);
            break;
          }
          throw Error(t3);
        }
      }
      return this.state.top = true, t2;
    }
    inline(e3, t2 = []) {
      return this.inlineQueue.push({ src: e3, tokens: t2 }), t2;
    }
    inlineTokens(e3, t2 = []) {
      let r2 = e3, n2 = null;
      if (this.tokens.links) {
        let e4 = Object.keys(this.tokens.links);
        if (e4.length > 0) for (; null != (n2 = this.tokenizer.rules.inline.reflinkSearch.exec(r2)); ) e4.includes(n2[0].slice(n2[0].lastIndexOf("[") + 1, -1)) && (r2 = r2.slice(0, n2.index) + "[" + "a".repeat(n2[0].length - 2) + "]" + r2.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; null != (n2 = this.tokenizer.rules.inline.anyPunctuation.exec(r2)); ) r2 = r2.slice(0, n2.index) + "++" + r2.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      for (; null != (n2 = this.tokenizer.rules.inline.blockSkip.exec(r2)); ) r2 = r2.slice(0, n2.index) + "[" + "a".repeat(n2[0].length - 2) + "]" + r2.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      let s2 = false, i2 = "";
      for (; e3; ) {
        let n3;
        if (s2 || (i2 = ""), s2 = false, this.options.extensions?.inline?.some((r3) => !!(n3 = r3.call({ lexer: this }, e3, t2)) && (e3 = e3.substring(n3.raw.length), t2.push(n3), true))) continue;
        if ((n3 = this.tokenizer.escape(e3)) || (n3 = this.tokenizer.tag(e3)) || (n3 = this.tokenizer.link(e3))) {
          e3 = e3.substring(n3.raw.length), t2.push(n3);
          continue;
        }
        if (n3 = this.tokenizer.reflink(e3, this.tokens.links)) {
          e3 = e3.substring(n3.raw.length);
          let r3 = t2.at(-1);
          "text" === n3.type && r3?.type === "text" ? (r3.raw += n3.raw, r3.text += n3.text) : t2.push(n3);
          continue;
        }
        if ((n3 = this.tokenizer.emStrong(e3, r2, i2)) || (n3 = this.tokenizer.codespan(e3)) || (n3 = this.tokenizer.br(e3)) || (n3 = this.tokenizer.del(e3)) || (n3 = this.tokenizer.autolink(e3)) || !this.state.inLink && (n3 = this.tokenizer.url(e3))) {
          e3 = e3.substring(n3.raw.length), t2.push(n3);
          continue;
        }
        let l2 = e3;
        if (this.options.extensions?.startInline) {
          let t3, r3 = 1 / 0, n4 = e3.slice(1);
          this.options.extensions.startInline.forEach((e4) => {
            "number" == typeof (t3 = e4.call({ lexer: this }, n4)) && t3 >= 0 && (r3 = Math.min(r3, t3));
          }), r3 < 1 / 0 && r3 >= 0 && (l2 = e3.substring(0, r3 + 1));
        }
        if (n3 = this.tokenizer.inlineText(l2)) {
          e3 = e3.substring(n3.raw.length), "_" !== n3.raw.slice(-1) && (i2 = n3.raw.slice(-1)), s2 = true;
          let r3 = t2.at(-1);
          r3?.type === "text" ? (r3.raw += n3.raw, r3.text += n3.text) : t2.push(n3);
          continue;
        }
        if (e3) {
          let t3 = "Infinite loop on byte: " + e3.charCodeAt(0);
          if (this.options.silent) {
            console.error(t3);
            break;
          }
          throw Error(t3);
        }
      }
      return t2;
    }
  }, eo = class {
    options;
    parser;
    constructor(e2) {
      this.options = e2 || s;
    }
    space(e2) {
      return "";
    }
    code({ text: e2, lang: t2, escaped: r2 }) {
      let n2 = (t2 || "").match(a.notSpaceStart)?.[0], s2 = e2.replace(a.endingNewline, "") + "\n";
      return n2 ? '<pre><code class="language-' + et(n2) + '">' + (r2 ? s2 : et(s2, true)) + "</code></pre>\n" : "<pre><code>" + (r2 ? s2 : et(s2, true)) + "</code></pre>\n";
    }
    blockquote({ tokens: e2 }) {
      let t2 = this.parser.parse(e2);
      return `<blockquote>
${t2}</blockquote>
`;
    }
    html({ text: e2 }) {
      return e2;
    }
    heading({ tokens: e2, depth: t2 }) {
      return `<h${t2}>${this.parser.parseInline(e2)}</h${t2}>
`;
    }
    hr(e2) {
      return "<hr>\n";
    }
    list(e2) {
      let t2 = e2.ordered, r2 = e2.start, n2 = "";
      for (let t3 = 0; t3 < e2.items.length; t3++) {
        let r3 = e2.items[t3];
        n2 += this.listitem(r3);
      }
      let s2 = t2 ? "ol" : "ul";
      return "<" + s2 + (t2 && 1 !== r2 ? ' start="' + r2 + '"' : "") + ">\n" + n2 + "</" + s2 + ">\n";
    }
    listitem(e2) {
      let t2 = "";
      if (e2.task) {
        let r2 = this.checkbox({ checked: !!e2.checked });
        e2.loose ? e2.tokens[0]?.type === "paragraph" ? (e2.tokens[0].text = r2 + " " + e2.tokens[0].text, e2.tokens[0].tokens && e2.tokens[0].tokens.length > 0 && "text" === e2.tokens[0].tokens[0].type && (e2.tokens[0].tokens[0].text = r2 + " " + et(e2.tokens[0].tokens[0].text), e2.tokens[0].tokens[0].escaped = true)) : e2.tokens.unshift({ type: "text", raw: r2 + " ", text: r2 + " ", escaped: true }) : t2 += r2 + " ";
      }
      return t2 += this.parser.parse(e2.tokens, !!e2.loose), `<li>${t2}</li>
`;
    }
    checkbox({ checked: e2 }) {
      return "<input " + (e2 ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
    }
    paragraph({ tokens: e2 }) {
      return `<p>${this.parser.parseInline(e2)}</p>
`;
    }
    table(e2) {
      let t2 = "", r2 = "";
      for (let t3 = 0; t3 < e2.header.length; t3++) r2 += this.tablecell(e2.header[t3]);
      t2 += this.tablerow({ text: r2 });
      let n2 = "";
      for (let t3 = 0; t3 < e2.rows.length; t3++) {
        let s2 = e2.rows[t3];
        r2 = "";
        for (let e3 = 0; e3 < s2.length; e3++) r2 += this.tablecell(s2[e3]);
        n2 += this.tablerow({ text: r2 });
      }
      return n2 && (n2 = `<tbody>${n2}</tbody>`), "<table>\n<thead>\n" + t2 + "</thead>\n" + n2 + "</table>\n";
    }
    tablerow({ text: e2 }) {
      return `<tr>
${e2}</tr>
`;
    }
    tablecell(e2) {
      let t2 = this.parser.parseInline(e2.tokens), r2 = e2.header ? "th" : "td";
      return (e2.align ? `<${r2} align="${e2.align}">` : `<${r2}>`) + t2 + `</${r2}>
`;
    }
    strong({ tokens: e2 }) {
      return `<strong>${this.parser.parseInline(e2)}</strong>`;
    }
    em({ tokens: e2 }) {
      return `<em>${this.parser.parseInline(e2)}</em>`;
    }
    codespan({ text: e2 }) {
      return `<code>${et(e2, true)}</code>`;
    }
    br(e2) {
      return "<br>";
    }
    del({ tokens: e2 }) {
      return `<del>${this.parser.parseInline(e2)}</del>`;
    }
    link({ href: e2, title: t2, tokens: r2 }) {
      let n2 = this.parser.parseInline(r2), s2 = er(e2);
      if (null === s2) return n2;
      let i2 = '<a href="' + (e2 = s2) + '"';
      return t2 && (i2 += ' title="' + et(t2) + '"'), i2 += ">" + n2 + "</a>";
    }
    image({ href: e2, title: t2, text: r2, tokens: n2 }) {
      n2 && (r2 = this.parser.parseInline(n2, this.parser.textRenderer));
      let s2 = er(e2);
      if (null === s2) return et(r2);
      e2 = s2;
      let i2 = `<img src="${e2}" alt="${r2}"`;
      return t2 && (i2 += ` title="${et(t2)}"`), i2 += ">";
    }
    text(e2) {
      return "tokens" in e2 && e2.tokens ? this.parser.parseInline(e2.tokens) : "escaped" in e2 && e2.escaped ? e2.text : et(e2.text);
    }
  }, ec = class {
    strong({ text: e2 }) {
      return e2;
    }
    em({ text: e2 }) {
      return e2;
    }
    codespan({ text: e2 }) {
      return e2;
    }
    del({ text: e2 }) {
      return e2;
    }
    html({ text: e2 }) {
      return e2;
    }
    text({ text: e2 }) {
      return e2;
    }
    link({ text: e2 }) {
      return "" + e2;
    }
    image({ text: e2 }) {
      return "" + e2;
    }
    br() {
      return "";
    }
  }, ep = class e2 {
    options;
    renderer;
    textRenderer;
    constructor(e3) {
      this.options = e3 || s, this.options.renderer = this.options.renderer || new eo(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new ec();
    }
    static parse(t2, r2) {
      return new e2(r2).parse(t2);
    }
    static parseInline(t2, r2) {
      return new e2(r2).parseInline(t2);
    }
    parse(e3, t2 = true) {
      let r2 = "";
      for (let n2 = 0; n2 < e3.length; n2++) {
        let s2 = e3[n2];
        if (this.options.extensions?.renderers?.[s2.type]) {
          let e4 = this.options.extensions.renderers[s2.type].call({ parser: this }, s2);
          if (false !== e4 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(s2.type)) {
            r2 += e4 || "";
            continue;
          }
        }
        switch (s2.type) {
          case "space":
            r2 += this.renderer.space(s2);
            continue;
          case "hr":
            r2 += this.renderer.hr(s2);
            continue;
          case "heading":
            r2 += this.renderer.heading(s2);
            continue;
          case "code":
            r2 += this.renderer.code(s2);
            continue;
          case "table":
            r2 += this.renderer.table(s2);
            continue;
          case "blockquote":
            r2 += this.renderer.blockquote(s2);
            continue;
          case "list":
            r2 += this.renderer.list(s2);
            continue;
          case "html":
            r2 += this.renderer.html(s2);
            continue;
          case "paragraph":
            r2 += this.renderer.paragraph(s2);
            continue;
          case "text": {
            let i2 = s2, l2 = this.renderer.text(i2);
            for (; n2 + 1 < e3.length && "text" === e3[n2 + 1].type; ) i2 = e3[++n2], l2 += "\n" + this.renderer.text(i2);
            t2 ? r2 += this.renderer.paragraph({ type: "paragraph", raw: l2, text: l2, tokens: [{ type: "text", raw: l2, text: l2, escaped: true }] }) : r2 += l2;
            continue;
          }
          default: {
            let e4 = 'Token with "' + s2.type + '" type was not found.';
            if (this.options.silent) return console.error(e4), "";
            throw Error(e4);
          }
        }
      }
      return r2;
    }
    parseInline(e3, t2 = this.renderer) {
      let r2 = "";
      for (let n2 = 0; n2 < e3.length; n2++) {
        let s2 = e3[n2];
        if (this.options.extensions?.renderers?.[s2.type]) {
          let e4 = this.options.extensions.renderers[s2.type].call({ parser: this }, s2);
          if (false !== e4 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s2.type)) {
            r2 += e4 || "";
            continue;
          }
        }
        switch (s2.type) {
          case "escape":
          case "text":
            r2 += t2.text(s2);
            break;
          case "html":
            r2 += t2.html(s2);
            break;
          case "link":
            r2 += t2.link(s2);
            break;
          case "image":
            r2 += t2.image(s2);
            break;
          case "strong":
            r2 += t2.strong(s2);
            break;
          case "em":
            r2 += t2.em(s2);
            break;
          case "codespan":
            r2 += t2.codespan(s2);
            break;
          case "br":
            r2 += t2.br(s2);
            break;
          case "del":
            r2 += t2.del(s2);
            break;
          default: {
            let e4 = 'Token with "' + s2.type + '" type was not found.';
            if (this.options.silent) return console.error(e4), "";
            throw Error(e4);
          }
        }
      }
      return r2;
    }
  }, eu = class {
    options;
    block;
    constructor(e2) {
      this.options = e2 || s;
    }
    static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
    preprocess(e2) {
      return e2;
    }
    postprocess(e2) {
      return e2;
    }
    processAllTokens(e2) {
      return e2;
    }
    provideLexer() {
      return this.block ? ea.lex : ea.lexInline;
    }
    provideParser() {
      return this.block ? ep.parse : ep.parseInline;
    }
  }, eh = class {
    defaults = n();
    options = this.setOptions;
    parse = this.parseMarkdown(true);
    parseInline = this.parseMarkdown(false);
    Parser = ep;
    Renderer = eo;
    TextRenderer = ec;
    Lexer = ea;
    Tokenizer = el;
    Hooks = eu;
    constructor(...e2) {
      this.use(...e2);
    }
    walkTokens(e2, t2) {
      let r2 = [];
      for (let n2 of e2) switch (r2 = r2.concat(t2.call(this, n2)), n2.type) {
        case "table":
          for (let e3 of n2.header) r2 = r2.concat(this.walkTokens(e3.tokens, t2));
          for (let e3 of n2.rows) for (let n3 of e3) r2 = r2.concat(this.walkTokens(n3.tokens, t2));
          break;
        case "list":
          r2 = r2.concat(this.walkTokens(n2.items, t2));
          break;
        default: {
          let e3 = n2;
          this.defaults.extensions?.childTokens?.[e3.type] ? this.defaults.extensions.childTokens[e3.type].forEach((n3) => {
            let s2 = e3[n3].flat(1 / 0);
            r2 = r2.concat(this.walkTokens(s2, t2));
          }) : e3.tokens && (r2 = r2.concat(this.walkTokens(e3.tokens, t2)));
        }
      }
      return r2;
    }
    use(...e2) {
      let t2 = this.defaults.extensions || { renderers: {}, childTokens: {} };
      return e2.forEach((e3) => {
        let r2 = { ...e3 };
        if (r2.async = this.defaults.async || r2.async || false, e3.extensions && (e3.extensions.forEach((e4) => {
          if (!e4.name) throw Error("extension name required");
          if ("renderer" in e4) {
            let r3 = t2.renderers[e4.name];
            r3 ? t2.renderers[e4.name] = function(...t3) {
              let n2 = e4.renderer.apply(this, t3);
              return false === n2 && (n2 = r3.apply(this, t3)), n2;
            } : t2.renderers[e4.name] = e4.renderer;
          }
          if ("tokenizer" in e4) {
            if (!e4.level || "block" !== e4.level && "inline" !== e4.level) throw Error("extension level must be 'block' or 'inline'");
            let r3 = t2[e4.level];
            r3 ? r3.unshift(e4.tokenizer) : t2[e4.level] = [e4.tokenizer], e4.start && ("block" === e4.level ? t2.startBlock ? t2.startBlock.push(e4.start) : t2.startBlock = [e4.start] : "inline" === e4.level && (t2.startInline ? t2.startInline.push(e4.start) : t2.startInline = [e4.start]));
          }
          "childTokens" in e4 && e4.childTokens && (t2.childTokens[e4.name] = e4.childTokens);
        }), r2.extensions = t2), e3.renderer) {
          let t3 = this.defaults.renderer || new eo(this.defaults);
          for (let r3 in e3.renderer) {
            if (!(r3 in t3)) throw Error(`renderer '${r3}' does not exist`);
            if (["options", "parser"].includes(r3)) continue;
            let n2 = e3.renderer[r3], s2 = t3[r3];
            t3[r3] = (...e4) => {
              let r4 = n2.apply(t3, e4);
              return false === r4 && (r4 = s2.apply(t3, e4)), r4 || "";
            };
          }
          r2.renderer = t3;
        }
        if (e3.tokenizer) {
          let t3 = this.defaults.tokenizer || new el(this.defaults);
          for (let r3 in e3.tokenizer) {
            if (!(r3 in t3)) throw Error(`tokenizer '${r3}' does not exist`);
            if (["options", "rules", "lexer"].includes(r3)) continue;
            let n2 = e3.tokenizer[r3], s2 = t3[r3];
            t3[r3] = (...e4) => {
              let r4 = n2.apply(t3, e4);
              return false === r4 && (r4 = s2.apply(t3, e4)), r4;
            };
          }
          r2.tokenizer = t3;
        }
        if (e3.hooks) {
          let t3 = this.defaults.hooks || new eu();
          for (let r3 in e3.hooks) {
            if (!(r3 in t3)) throw Error(`hook '${r3}' does not exist`);
            if (["options", "block"].includes(r3)) continue;
            let n2 = e3.hooks[r3], s2 = t3[r3];
            eu.passThroughHooks.has(r3) ? t3[r3] = (e4) => {
              if (this.defaults.async) return Promise.resolve(n2.call(t3, e4)).then((e5) => s2.call(t3, e5));
              let r4 = n2.call(t3, e4);
              return s2.call(t3, r4);
            } : t3[r3] = (...e4) => {
              let r4 = n2.apply(t3, e4);
              return false === r4 && (r4 = s2.apply(t3, e4)), r4;
            };
          }
          r2.hooks = t3;
        }
        if (e3.walkTokens) {
          let t3 = this.defaults.walkTokens, n2 = e3.walkTokens;
          r2.walkTokens = function(e4) {
            let r3 = [];
            return r3.push(n2.call(this, e4)), t3 && (r3 = r3.concat(t3.call(this, e4))), r3;
          };
        }
        this.defaults = { ...this.defaults, ...r2 };
      }), this;
    }
    setOptions(e2) {
      return this.defaults = { ...this.defaults, ...e2 }, this;
    }
    lexer(e2, t2) {
      return ea.lex(e2, t2 ?? this.defaults);
    }
    parser(e2, t2) {
      return ep.parse(e2, t2 ?? this.defaults);
    }
    parseMarkdown(e2) {
      return (t2, r2) => {
        let n2 = { ...r2 }, s2 = { ...this.defaults, ...n2 }, i2 = this.onError(!!s2.silent, !!s2.async);
        if (true === this.defaults.async && false === n2.async) return i2(Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (null == t2) return i2(Error("marked(): input parameter is undefined or null"));
        if ("string" != typeof t2) return i2(Error("marked(): input parameter is of type " + Object.prototype.toString.call(t2) + ", string expected"));
        s2.hooks && (s2.hooks.options = s2, s2.hooks.block = e2);
        let l2 = s2.hooks ? s2.hooks.provideLexer() : e2 ? ea.lex : ea.lexInline, a2 = s2.hooks ? s2.hooks.provideParser() : e2 ? ep.parse : ep.parseInline;
        if (s2.async) return Promise.resolve(s2.hooks ? s2.hooks.preprocess(t2) : t2).then((e3) => l2(e3, s2)).then((e3) => s2.hooks ? s2.hooks.processAllTokens(e3) : e3).then((e3) => s2.walkTokens ? Promise.all(this.walkTokens(e3, s2.walkTokens)).then(() => e3) : e3).then((e3) => a2(e3, s2)).then((e3) => s2.hooks ? s2.hooks.postprocess(e3) : e3).catch(i2);
        try {
          s2.hooks && (t2 = s2.hooks.preprocess(t2));
          let e3 = l2(t2, s2);
          s2.hooks && (e3 = s2.hooks.processAllTokens(e3)), s2.walkTokens && this.walkTokens(e3, s2.walkTokens);
          let r3 = a2(e3, s2);
          return s2.hooks && (r3 = s2.hooks.postprocess(r3)), r3;
        } catch (e3) {
          return i2(e3);
        }
      };
    }
    onError(e2, t2) {
      return (r2) => {
        if (r2.message += "\nPlease report this to https://github.com/markedjs/marked.", e2) {
          let e3 = "<p>An error occurred:</p><pre>" + et(r2.message + "", true) + "</pre>";
          return t2 ? Promise.resolve(e3) : e3;
        }
        if (t2) return Promise.reject(r2);
        throw r2;
      };
    }
  }, ed = new eh();
  function ef(e2, t2) {
    return ed.parse(e2, t2);
  }
  ef.options = ef.setOptions = function(e2) {
    return ed.setOptions(e2), ef.defaults = ed.defaults, s = ef.defaults, ef;
  }, ef.getDefaults = n, ef.defaults = s, ef.use = function(...e2) {
    return ed.use(...e2), ef.defaults = ed.defaults, s = ef.defaults, ef;
  }, ef.walkTokens = function(e2, t2) {
    return ed.walkTokens(e2, t2);
  }, ef.parseInline = ed.parseInline, ef.Parser = ep, ef.parser = ep.parse, ef.Renderer = eo, ef.TextRenderer = ec, ef.Lexer = ea, ef.lexer = ea.lex, ef.Tokenizer = el, ef.Hooks = eu, ef.parse = ef, ef.options, ef.setOptions, ef.use, ef.walkTokens, ef.parseInline, ep.parse, ea.lex;
}, 79175: () => {
}, 86995: (e, t, r) => {
  "use strict";
  r.d(t, { G$: () => K, Hs: () => w, UC: () => er, VY: () => es, ZL: () => ee, bL: () => X, bm: () => ei, hE: () => en, hJ: () => et, l9: () => J });
  var n = r(53239), s = r(41375), i = r(5079), l = r(99363), a = r(45034), o = r(69722), c = r(56830), p = r(75728), u = r(6902), h = r(12372), d = r(28073), f = r(10692), g = r(13745), m = r(48993), k = r(98469), x = r(80263), b = "Dialog", [y, w] = (0, l.A)(b), [v, $] = y(b), R = (e2) => {
    let { __scopeDialog: t2, children: r2, open: s2, defaultOpen: i2, onOpenChange: l2, modal: c2 = true } = e2, p2 = n.useRef(null), u2 = n.useRef(null), [h2, d2] = (0, o.i)({ prop: s2, defaultProp: i2 ?? false, onChange: l2, caller: b });
    return (0, x.jsx)(v, { scope: t2, triggerRef: p2, contentRef: u2, contentId: (0, a.B)(), titleId: (0, a.B)(), descriptionId: (0, a.B)(), open: h2, onOpenChange: d2, onOpenToggle: n.useCallback(() => d2((e3) => !e3), [d2]), modal: c2, children: r2 });
  };
  R.displayName = b;
  var A = "DialogTrigger", S = n.forwardRef((e2, t2) => {
    let { __scopeDialog: r2, ...n2 } = e2, l2 = $(A, r2), a2 = (0, i.s)(t2, l2.triggerRef);
    return (0, x.jsx)(d.sG.button, { type: "button", "aria-haspopup": "dialog", "aria-expanded": l2.open, "aria-controls": l2.contentId, "data-state": Q(l2.open), ...n2, ref: a2, onClick: (0, s.mK)(e2.onClick, l2.onOpenToggle) });
  });
  S.displayName = A;
  var E = "DialogPortal", [z, T] = y(E, { forceMount: void 0 }), C = (e2) => {
    let { __scopeDialog: t2, forceMount: r2, children: s2, container: i2 } = e2, l2 = $(E, t2);
    return (0, x.jsx)(z, { scope: t2, forceMount: r2, children: n.Children.map(s2, (e3) => (0, x.jsx)(h.C, { present: r2 || l2.open, children: (0, x.jsx)(u.Z, { asChild: true, container: i2, children: e3 }) })) });
  };
  C.displayName = E;
  var I = "DialogOverlay", _ = n.forwardRef((e2, t2) => {
    let r2 = T(I, e2.__scopeDialog), { forceMount: n2 = r2.forceMount, ...s2 } = e2, i2 = $(I, e2.__scopeDialog);
    return i2.modal ? (0, x.jsx)(h.C, { present: n2 || i2.open, children: (0, x.jsx)(P, { ...s2, ref: t2 }) }) : null;
  });
  _.displayName = I;
  var D = (0, k.TL)("DialogOverlay.RemoveScroll"), P = n.forwardRef((e2, t2) => {
    let { __scopeDialog: r2, ...n2 } = e2, s2 = $(I, r2);
    return (0, x.jsx)(g.A, { as: D, allowPinchZoom: true, shards: [s2.contentRef], children: (0, x.jsx)(d.sG.div, { "data-state": Q(s2.open), ...n2, ref: t2, style: { pointerEvents: "auto", ...n2.style } }) });
  }), j = "DialogContent", L = n.forwardRef((e2, t2) => {
    let r2 = T(j, e2.__scopeDialog), { forceMount: n2 = r2.forceMount, ...s2 } = e2, i2 = $(j, e2.__scopeDialog);
    return (0, x.jsx)(h.C, { present: n2 || i2.open, children: i2.modal ? (0, x.jsx)(N, { ...s2, ref: t2 }) : (0, x.jsx)(O, { ...s2, ref: t2 }) });
  });
  L.displayName = j;
  var N = n.forwardRef((e2, t2) => {
    let r2 = $(j, e2.__scopeDialog), l2 = n.useRef(null), a2 = (0, i.s)(t2, r2.contentRef, l2);
    return n.useEffect(() => {
      let e3 = l2.current;
      if (e3) return (0, m.Eq)(e3);
    }, []), (0, x.jsx)(B, { ...e2, ref: a2, trapFocus: r2.open, disableOutsidePointerEvents: true, onCloseAutoFocus: (0, s.mK)(e2.onCloseAutoFocus, (e3) => {
      e3.preventDefault(), r2.triggerRef.current?.focus();
    }), onPointerDownOutside: (0, s.mK)(e2.onPointerDownOutside, (e3) => {
      let t3 = e3.detail.originalEvent, r3 = 0 === t3.button && true === t3.ctrlKey;
      (2 === t3.button || r3) && e3.preventDefault();
    }), onFocusOutside: (0, s.mK)(e2.onFocusOutside, (e3) => e3.preventDefault()) });
  }), O = n.forwardRef((e2, t2) => {
    let r2 = $(j, e2.__scopeDialog), s2 = n.useRef(false), i2 = n.useRef(false);
    return (0, x.jsx)(B, { ...e2, ref: t2, trapFocus: false, disableOutsidePointerEvents: false, onCloseAutoFocus: (t3) => {
      e2.onCloseAutoFocus?.(t3), t3.defaultPrevented || (s2.current || r2.triggerRef.current?.focus(), t3.preventDefault()), s2.current = false, i2.current = false;
    }, onInteractOutside: (t3) => {
      e2.onInteractOutside?.(t3), t3.defaultPrevented || (s2.current = true, "pointerdown" === t3.detail.originalEvent.type && (i2.current = true));
      let n2 = t3.target;
      r2.triggerRef.current?.contains(n2) && t3.preventDefault(), "focusin" === t3.detail.originalEvent.type && i2.current && t3.preventDefault();
    } });
  }), B = n.forwardRef((e2, t2) => {
    let { __scopeDialog: r2, trapFocus: s2, onOpenAutoFocus: l2, onCloseAutoFocus: a2, ...o2 } = e2, u2 = $(j, r2), h2 = n.useRef(null), d2 = (0, i.s)(t2, h2);
    return (0, f.Oh)(), (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(p.n, { asChild: true, loop: true, trapped: s2, onMountAutoFocus: l2, onUnmountAutoFocus: a2, children: (0, x.jsx)(c.qW, { role: "dialog", id: u2.contentId, "aria-describedby": u2.descriptionId, "aria-labelledby": u2.titleId, "data-state": Q(u2.open), ...o2, ref: d2, onDismiss: () => u2.onOpenChange(false) }) }), (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(W, { titleId: u2.titleId }), (0, x.jsx)(Y, { contentRef: h2, descriptionId: u2.descriptionId })] })] });
  }), q = "DialogTitle", Z = n.forwardRef((e2, t2) => {
    let { __scopeDialog: r2, ...n2 } = e2, s2 = $(q, r2);
    return (0, x.jsx)(d.sG.h2, { id: s2.titleId, ...n2, ref: t2 });
  });
  Z.displayName = q;
  var M = "DialogDescription", F = n.forwardRef((e2, t2) => {
    let { __scopeDialog: r2, ...n2 } = e2, s2 = $(M, r2);
    return (0, x.jsx)(d.sG.p, { id: s2.descriptionId, ...n2, ref: t2 });
  });
  F.displayName = M;
  var H = "DialogClose", G = n.forwardRef((e2, t2) => {
    let { __scopeDialog: r2, ...n2 } = e2, i2 = $(H, r2);
    return (0, x.jsx)(d.sG.button, { type: "button", ...n2, ref: t2, onClick: (0, s.mK)(e2.onClick, () => i2.onOpenChange(false)) });
  });
  function Q(e2) {
    return e2 ? "open" : "closed";
  }
  G.displayName = H;
  var U = "DialogTitleWarning", [K, V] = (0, l.q)(U, { contentName: j, titleName: q, docsSlug: "dialog" }), W = ({ titleId: e2 }) => {
    let t2 = V(U), r2 = `\`${t2.contentName}\` requires a \`${t2.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t2.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t2.docsSlug}`;
    return n.useEffect(() => {
      e2 && (document.getElementById(e2) || console.error(r2));
    }, [r2, e2]), null;
  }, Y = ({ contentRef: e2, descriptionId: t2 }) => {
    let r2 = V("DialogDescriptionWarning"), s2 = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${r2.contentName}}.`;
    return n.useEffect(() => {
      let r3 = e2.current?.getAttribute("aria-describedby");
      t2 && r3 && (document.getElementById(t2) || console.warn(s2));
    }, [s2, e2, t2]), null;
  }, X = R, J = S, ee = C, et = _, er = L, en = Z, es = F, ei = G;
}, 88895: (e, t, r) => {
  "use strict";
  r.d(t, { $v: () => A, UC: () => _, VY: () => j, ZD: () => D, ZL: () => C, bL: () => T, hE: () => P, hJ: () => I, r7: () => $ });
  var n = r(53239), s = r(99363), i = r(5079), l = r(86995), a = r(41375), o = r(98469), c = r(80263), p = "AlertDialog", [u, h] = (0, s.A)(p, [l.Hs]), d = (0, l.Hs)(), f = (e2) => {
    let { __scopeAlertDialog: t2, ...r2 } = e2, n2 = d(t2);
    return (0, c.jsx)(l.bL, { ...n2, ...r2, modal: true });
  };
  f.displayName = p, n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, ...n2 } = e2, s2 = d(r2);
    return (0, c.jsx)(l.l9, { ...s2, ...n2, ref: t2 });
  }).displayName = "AlertDialogTrigger";
  var g = (e2) => {
    let { __scopeAlertDialog: t2, ...r2 } = e2, n2 = d(t2);
    return (0, c.jsx)(l.ZL, { ...n2, ...r2 });
  };
  g.displayName = "AlertDialogPortal";
  var m = n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, ...n2 } = e2, s2 = d(r2);
    return (0, c.jsx)(l.hJ, { ...s2, ...n2, ref: t2 });
  });
  m.displayName = "AlertDialogOverlay";
  var k = "AlertDialogContent", [x, b] = u(k), y = (0, o.Dc)("AlertDialogContent"), w = n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, children: s2, ...o2 } = e2, p2 = d(r2), u2 = n.useRef(null), h2 = (0, i.s)(t2, u2), f2 = n.useRef(null);
    return (0, c.jsx)(l.G$, { contentName: k, titleName: v, docsSlug: "alert-dialog", children: (0, c.jsx)(x, { scope: r2, cancelRef: f2, children: (0, c.jsxs)(l.UC, { role: "alertdialog", ...p2, ...o2, ref: h2, onOpenAutoFocus: (0, a.mK)(o2.onOpenAutoFocus, (e3) => {
      e3.preventDefault(), f2.current?.focus({ preventScroll: true });
    }), onPointerDownOutside: (e3) => e3.preventDefault(), onInteractOutside: (e3) => e3.preventDefault(), children: [(0, c.jsx)(y, { children: s2 }), (0, c.jsx)(z, { contentRef: u2 })] }) }) });
  });
  w.displayName = k;
  var v = "AlertDialogTitle", $ = n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, ...n2 } = e2, s2 = d(r2);
    return (0, c.jsx)(l.hE, { ...s2, ...n2, ref: t2 });
  });
  $.displayName = v;
  var R = "AlertDialogDescription", A = n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, ...n2 } = e2, s2 = d(r2);
    return (0, c.jsx)(l.VY, { ...s2, ...n2, ref: t2 });
  });
  A.displayName = R, n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, ...n2 } = e2, s2 = d(r2);
    return (0, c.jsx)(l.bm, { ...s2, ...n2, ref: t2 });
  }).displayName = "AlertDialogAction";
  var S = "AlertDialogCancel", E = n.forwardRef((e2, t2) => {
    let { __scopeAlertDialog: r2, ...n2 } = e2, { cancelRef: s2 } = b(S, r2), a2 = d(r2), o2 = (0, i.s)(t2, s2);
    return (0, c.jsx)(l.bm, { ...a2, ...n2, ref: o2 });
  });
  E.displayName = S;
  var z = ({ contentRef: e2 }) => {
    let t2 = `\`${k}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${k}\` by passing a \`${R}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${k}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
    return n.useEffect(() => {
      document.getElementById(e2.current?.getAttribute("aria-describedby")) || console.warn(t2);
    }, [t2, e2]), null;
  }, T = f, C = g, I = m, _ = w, D = E, P = $, j = A;
}, 98414: (e, t, r) => {
  "use strict";
  r.d(t, { N: () => m });
  var n = r(53239), s = r(33561);
  function i() {
    let e2 = (0, n.useRef)(false);
    return (0, s.E)(() => (e2.current = true, () => {
      e2.current = false;
    }), []), e2;
  }
  var l = r(75342), a = r(44438), o = r(59564);
  class c extends n.Component {
    getSnapshotBeforeUpdate(e2) {
      let t2 = this.props.childRef.current;
      if (t2 && e2.isPresent && !this.props.isPresent) {
        let e3 = this.props.sizeRef.current;
        e3.height = t2.offsetHeight || 0, e3.width = t2.offsetWidth || 0, e3.top = t2.offsetTop, e3.left = t2.offsetLeft;
      }
      return null;
    }
    componentDidUpdate() {
    }
    render() {
      return this.props.children;
    }
  }
  function p({ children: e2, isPresent: t2 }) {
    let r2 = (0, n.useId)(), s2 = (0, n.useRef)(null), i2 = (0, n.useRef)({ width: 0, height: 0, top: 0, left: 0 });
    return (0, n.useInsertionEffect)(() => {
      let { width: e3, height: n2, top: l2, left: a2 } = i2.current;
      if (t2 || !s2.current || !e3 || !n2) return;
      s2.current.dataset.motionPopId = r2;
      let o2 = document.createElement("style");
      return document.head.appendChild(o2), o2.sheet && o2.sheet.insertRule(`
          [data-motion-pop-id="${r2}"] {
            position: absolute !important;
            width: ${e3}px !important;
            height: ${n2}px !important;
            top: ${l2}px !important;
            left: ${a2}px !important;
          }
        `), () => {
        document.head.removeChild(o2);
      };
    }, [t2]), n.createElement(c, { isPresent: t2, childRef: s2, sizeRef: i2 }, n.cloneElement(e2, { ref: s2 }));
  }
  let u = ({ children: e2, initial: t2, isPresent: r2, onExitComplete: s2, custom: i2, presenceAffectsLayout: l2, mode: c2 }) => {
    let u2 = (0, o.M)(h), d2 = (0, n.useId)(), f2 = (0, n.useMemo)(() => ({ id: d2, initial: t2, isPresent: r2, custom: i2, onExitComplete: (e3) => {
      for (let t3 of (u2.set(e3, true), u2.values())) if (!t3) return;
      s2 && s2();
    }, register: (e3) => (u2.set(e3, false), () => u2.delete(e3)) }), l2 ? void 0 : [r2]);
    return (0, n.useMemo)(() => {
      u2.forEach((e3, t3) => u2.set(t3, false));
    }, [r2]), n.useEffect(() => {
      r2 || u2.size || !s2 || s2();
    }, [r2]), "popLayout" === c2 && (e2 = n.createElement(p, { isPresent: r2 }, e2)), n.createElement(a.t.Provider, { value: f2 }, e2);
  };
  function h() {
    return /* @__PURE__ */ new Map();
  }
  var d = r(41364), f = r(57923);
  let g = (e2) => e2.key || "", m = ({ children: e2, custom: t2, initial: r2 = true, onExitComplete: a2, exitBeforeEnter: o2, presenceAffectsLayout: c2 = true, mode: p2 = "sync" }) => {
    var h2;
    (0, f.V)(!o2, "Replace exitBeforeEnter with mode='wait'");
    let m2 = (0, n.useContext)(d.L).forceRender || (function() {
      let e3 = i(), [t3, r3] = (0, n.useState)(0), s2 = (0, n.useCallback)(() => {
        e3.current && r3(t3 + 1);
      }, [t3]);
      return [(0, n.useCallback)(() => l.Gt.postRender(s2), [s2]), t3];
    })()[0], k = i(), x = (function(e3) {
      let t3 = [];
      return n.Children.forEach(e3, (e4) => {
        (0, n.isValidElement)(e4) && t3.push(e4);
      }), t3;
    })(e2), b = x, y = (0, n.useRef)(/* @__PURE__ */ new Map()).current, w = (0, n.useRef)(b), v = (0, n.useRef)(/* @__PURE__ */ new Map()).current, $ = (0, n.useRef)(true);
    if ((0, s.E)(() => {
      $.current = false, x.forEach((e3) => {
        let t3 = g(e3);
        v.set(t3, e3);
      }), w.current = b;
    }), h2 = () => {
      $.current = true, v.clear(), y.clear();
    }, (0, n.useEffect)(() => () => h2(), []), $.current) return n.createElement(n.Fragment, null, b.map((e3) => n.createElement(u, { key: g(e3), isPresent: true, initial: !!r2 && void 0, presenceAffectsLayout: c2, mode: p2 }, e3)));
    b = [...b];
    let R = w.current.map(g), A = x.map(g), S = R.length;
    for (let e3 = 0; e3 < S; e3++) {
      let t3 = R[e3];
      -1 !== A.indexOf(t3) || y.has(t3) || y.set(t3, void 0);
    }
    return "wait" === p2 && y.size && (b = []), y.forEach((e3, r3) => {
      if (-1 !== A.indexOf(r3)) return;
      let s2 = v.get(r3);
      if (!s2) return;
      let i2 = R.indexOf(r3), l2 = e3;
      l2 || (l2 = n.createElement(u, { key: g(s2), isPresent: false, onExitComplete: () => {
        v.delete(r3), y.delete(r3);
        let e4 = w.current.findIndex((e5) => e5.key === r3);
        if (w.current.splice(e4, 1), !y.size) {
          if (w.current = x, false === k.current) return;
          m2(), a2 && a2();
        }
      }, custom: t2, presenceAffectsLayout: c2, mode: p2 }, s2), y.set(r3, l2)), b.splice(i2, 0, l2);
    }), b = b.map((e3) => {
      let t3 = e3.key;
      return y.has(t3) ? e3 : n.createElement(u, { key: g(e3), isPresent: true, presenceAffectsLayout: c2, mode: p2 }, e3);
    }), n.createElement(n.Fragment, null, y.size ? b : b.map((e3) => (0, n.cloneElement)(e3)));
  };
} }]);
