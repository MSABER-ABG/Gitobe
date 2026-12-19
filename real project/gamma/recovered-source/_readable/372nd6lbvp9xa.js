;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9f634e0e-395c-9a46-13b3-7180407f059c");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 984543, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(191788), i = e.i(144272), n = e.i(836241), o = e.i(403379), a = e.i(95201);
  function s(e2) {
    return e2 && (0, a.C)(e2) && (0, a.C)(e2.target);
  }
  function l(e2) {
    let { colorScheme: a2, size: l2, variant: c, children: d, isDisabled: h } = e2, { value: u, onChange: f } = (function(e3 = {}) {
      let { defaultValue: t2, value: i2, onChange: a3, isDisabled: l3, isNative: c2 } = e3, d2 = (0, n.f)(a3), [h2, u2] = (0, o.f)({ value: i2, defaultValue: t2 || [], onChange: d2 }), f2 = (0, r.useCallback)((e4) => {
        if (!h2) return;
        let t3 = s(e4) ? e4.target.checked : !h2.includes(e4), r2 = s(e4) ? e4.target.value : e4;
        u2(t3 ? [...h2, r2] : h2.filter((e5) => String(e5) !== String(r2)));
      }, [u2, h2]), p2 = (0, r.useCallback)((e4 = {}) => {
        let t3 = c2 ? "checked" : "isChecked";
        return { ...e4, [t3]: h2.some((t4) => String(e4.value) === String(t4)), onChange: f2 };
      }, [f2, c2, h2]);
      return { value: h2, isDisabled: l3, onChange: f2, setValue: u2, getCheckboxProps: p2 };
    })(e2), p = (0, r.useMemo)(() => ({ size: l2, onChange: f, colorScheme: a2, value: u, variant: c, isDisabled: h }), [l2, f, a2, u, c, h]);
    return (0, t.jsx)(i._, { value: p, children: d });
  }
  l.displayName = "CheckboxGroup", e.s(["f", 0, l], 984543);
}, 180493, 598522, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(428683), i = e.i(969641), n = e.i(819197), o = e.i(984543), a = e.i(24790), s = e.i(613616), l = e.i(555145), c = e.i(818315), d = e.i(865639), h = e.i(382167), u = e.i(775493), f = e.i(704077), p = e.i(588183), m = e.i(75495), g = e.i(575329), y = e.i(751827), x = e.i(918228), b = e.i(887527), w = e.i(963912), v = e.i(620020), S = e.i(654656), k = e.i(550530), A = e.i(524473), M = e.i(575084), C = e.i(541075), j = e.i(745725), P = e.i(191788), $ = e.i(367792);
  e.i(185340);
  var T = e.i(727961), F = e.i(698849);
  e.i(144786);
  var E = e.i(275316), R = e.i(82050);
  e.i(21676);
  var L = e.i(976154), U = e.i(312086);
  e.i(261991);
  var z = e.i(305524), W = e.i(418755), I = e.i(551880), D = e.i(195305), O = e.i(150536), H = e.i(892194), B = e.i(730943);
  let q = "#8b5cf6", N = "#a855f7", _ = "#ec4899", X = "#7c3aed", G = "#38bdf8", Y = "#818cf8", J = "#facc15", V = "#f43f5e", K = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#a855f7"], Z = { dark: q, mid: N, light: _, leg: X }, Q = { dark: "#0d9488", mid: "#14b8a6", light: "#34d399", leg: "#0f766e" }, ee = ({ uid: e10 }) => (0, t.jsxs)("svg", { width: "42", height: "30", viewBox: "0 0 42 30", "aria-hidden": "true", children: [(0, t.jsxs)("defs", { children: [(0, t.jsxs)("linearGradient", { id: `agentAntBody-${e10}`, x1: "0", y1: "0", x2: "1", y2: "1", children: [(0, t.jsx)("stop", { offset: "0%", stopColor: q }), (0, t.jsx)("stop", { offset: "55%", stopColor: N }), (0, t.jsx)("stop", { offset: "100%", stopColor: _ })] }), (0, t.jsxs)("linearGradient", { id: `agentAntSlide-${e10}`, x1: "0", y1: "0", x2: "1", y2: "1", children: [(0, t.jsx)("stop", { offset: "0%", stopColor: G }), (0, t.jsx)("stop", { offset: "100%", stopColor: Y })] })] }), (0, t.jsx)("ellipse", { cx: "17", cy: "27.5", rx: "12", ry: "1.6", fill: "currentColor", opacity: "0.14" }), [0, 1, 2].map((e11) => (0, t.jsxs)("g", { children: [(0, t.jsx)("line", { x1: 12 + 6 * e11, y1: 21, x2: 9 + 6 * e11, y2: 27.5, stroke: X, strokeWidth: "1.6", strokeLinecap: "round", style: { transformOrigin: `${12 + 6 * e11}px 21px`, animation: `agentAntLeg 0.28s ${0.09 * e11}s ease-in-out infinite alternate` } }), (0, t.jsx)("line", { x1: 14 + 6 * e11, y1: 21, x2: 17 + 6 * e11, y2: 27.5, stroke: X, strokeWidth: "1.6", strokeLinecap: "round", style: { transformOrigin: `${14 + 6 * e11}px 21px`, animation: `agentAntLeg 0.28s ${0.09 * e11 + 0.14}s ease-in-out infinite alternate-reverse` } })] }, e11)), (0, t.jsxs)("g", { style: { animation: "agentAntBob 0.56s ease-in-out infinite" }, children: [(0, t.jsxs)("g", { style: { animation: "agentAntSlideTilt 1.1s ease-in-out infinite alternate", transformOrigin: "17px 10px" }, children: [(0, t.jsx)("rect", { x: "10", y: "2", width: "14", height: "9.5", rx: "1.6", fill: `url(#agentAntSlide-${e10})` }), (0, t.jsx)("rect", { x: "12", y: "4", width: "7", height: "1.6", rx: "0.8", fill: "white", opacity: "0.9" }), (0, t.jsx)("rect", { x: "12", y: "7", width: "10", height: "1.2", rx: "0.6", fill: "white", opacity: "0.55" }), (0, t.jsx)("path", { d: "M27 2.5 l0.9 2 2 0.9 -2 0.9 -0.9 2 -0.9 -2 -2 -0.9 2 -0.9 z", fill: J, style: { animation: "agentAntSparkle 1.4s ease-in-out infinite", transformOrigin: "27px 5.4px" } })] }), (0, t.jsx)("ellipse", { cx: "10", cy: "19", rx: "6.5", ry: "5", fill: `url(#agentAntBody-${e10})` }), (0, t.jsx)("ellipse", { cx: "10", cy: "17.4", rx: "4", ry: "2", fill: "white", opacity: "0.22" }), (0, t.jsx)("ellipse", { cx: "19.5", cy: "19", rx: "4.2", ry: "3.4", fill: `url(#agentAntBody-${e10})` }), (0, t.jsx)("circle", { cx: "28", cy: "18", r: "4", fill: `url(#agentAntBody-${e10})` }), (0, t.jsx)("circle", { cx: "29.6", cy: "17", r: "1.15", fill: "white" }), (0, t.jsx)("circle", { cx: "29.9", cy: "17.1", r: "0.55", fill: "#1e1b4b" }), (0, t.jsx)("path", { d: "M29 20 q1.3 1 2.6 0.1", stroke: "white", strokeWidth: "0.9", fill: "none", strokeLinecap: "round" }), (0, t.jsx)("path", { d: "M30 15 Q33.5 10.5 36.5 9.5", stroke: X, strokeWidth: "1.3", fill: "none", strokeLinecap: "round" }), (0, t.jsx)("path", { d: "M29 14.5 Q30.5 9.5 33 7.5", stroke: X, strokeWidth: "1.3", fill: "none", strokeLinecap: "round" }), (0, t.jsx)("circle", { cx: "36.5", cy: "9.5", r: "1.2", fill: _ }), (0, t.jsx)("circle", { cx: "33", cy: "7.5", r: "1.2", fill: _ })] })] }), et = 2 * Math.PI, er = (e10, t2) => Math.atan2(t2.y - e10.y, t2.x - e10.x), ei = (e10, t2) => Math.hypot(e10.x - t2.x, e10.y - t2.y), en = (e10, t2) => {
    let r2 = (t2 - e10) % et;
    return r2 > Math.PI && (r2 -= et), r2 <= -Math.PI && (r2 += et), r2;
  }, eo = (e10, t2, r2) => {
    let i2 = Math.random();
    if (i2 < 0.22) {
      let r3 = Math.floor(4 * Math.random()), i3 = 0.1 + 0.8 * Math.random();
      return 0 === r3 ? { x: e10 * i3, y: 26 } : 1 === r3 ? { x: e10 * i3, y: t2 - 26 } : 2 === r3 ? { x: 26, y: t2 * i3 } : { x: e10 - 26, y: t2 * i3 };
    }
    return i2 < 0.32 ? { x: r2.x, y: r2.y } : { x: 26 + Math.random() * (e10 - 52), y: 26 + Math.random() * (t2 - 52) };
  }, ea = (e10, t2, r2, i2, n2) => {
    let o2 = 1 - e10;
    return o2 * o2 * o2 * t2 + 3 * o2 * o2 * e10 * r2 + 3 * o2 * e10 * e10 * i2 + e10 * e10 * e10 * n2;
  }, es = (e10, t2, r2, i2, n2) => {
    let o2 = 1 - e10;
    return 3 * o2 * o2 * (r2 - t2) + 6 * o2 * e10 * (i2 - r2) + 3 * e10 * e10 * (n2 - i2);
  }, el = (e10, t2) => ({ x: ea(t2, e10.p0.x, e10.p1.x, e10.p2.x, e10.p3.x), y: ea(t2, e10.p0.y, e10.p1.y, e10.p2.y, e10.p3.y) }), ec = (e10, t2) => Math.atan2(es(t2, e10.p0.y, e10.p1.y, e10.p2.y, e10.p3.y), es(t2, e10.p0.x, e10.p1.x, e10.p2.x, e10.p3.x)), ed = (e10, t2) => {
    e10.beginPath(), e10.moveTo(0, t2), e10.bezierCurveTo(-(1.4 * t2), 0.1 * t2, -(0.9 * t2), -t2, 0, -(0.35 * t2)), e10.bezierCurveTo(0.9 * t2, -t2, 1.4 * t2, 0.1 * t2, 0, t2), e10.closePath();
  }, eh = (e10, t2) => {
    let r2, i2, { gait: n2, now: o2, scale: a2, carrying: s2, alarmed: l2, shadowColor: c2, palette: d2 = Z, lashes: h2 = false, loving: u2 = false } = t2;
    e10.save(), e10.scale(a2, a2), e10.save(), e10.rotate(-0), e10.fillStyle = c2, e10.beginPath(), e10.ellipse(0, 9.5, 13, 2, 0, 0, et), e10.fill(), e10.restore(), e10.strokeStyle = d2.leg, e10.lineWidth = 1.7, e10.lineCap = "round";
    for (let t3 = -1; t3 <= 1; t3 += 2) for (let r3 = 0; r3 < 3; r3++) {
      let i3 = -5 + 5.5 * r3, o3 = 9 * n2 + 2.1 * r3 + (t3 > 0 ? 0 : Math.PI), a3 = 5 * Math.sin(o3), s3 = 2 * Math.max(0, Math.cos(o3));
      e10.beginPath(), e10.moveTo(i3, 2 * t3), e10.quadraticCurveTo(i3 + 0.4 * a3, 7.5 * t3, i3 + a3, (10.5 - s3) * t3), e10.stroke();
    }
    let f2 = 0.9 * Math.sin(18 * n2);
    e10.translate(0, 0.5 * f2), s2 && (e10.save(), e10.translate(0, -14), e10.rotate(0.09 * Math.sin(o2 / 350)), (r2 = e10.createLinearGradient(-8, -5, 8, 5)).addColorStop(0, G), r2.addColorStop(1, Y), e10.fillStyle = r2, e10.beginPath(), e10.roundRect(-8, -5.5, 16, 11, 1.8), e10.fill(), e10.fillStyle = "rgba(255,255,255,0.9)", e10.beginPath(), e10.roundRect(-5.6, -3.4, 8, 1.8, 0.9), e10.fill(), e10.fillStyle = "rgba(255,255,255,0.55)", e10.beginPath(), e10.roundRect(-5.6, 0, 11, 1.4, 0.7), e10.fill(), i2 = 0.55 + 0.45 * Math.sin(o2 / 220 + n2), e10.save(), e10.translate(9.5, -6), e10.scale(0.6 + 0.5 * i2, 0.6 + 0.5 * i2), e10.globalAlpha = 0.35 + 0.65 * i2, e10.fillStyle = J, e10.beginPath(), e10.moveTo(0, -3), e10.quadraticCurveTo(0.7, -0.7, 3, 0), e10.quadraticCurveTo(0.7, 0.7, 0, 3), e10.quadraticCurveTo(-0.7, 0.7, -3, 0), e10.quadraticCurveTo(-0.7, -0.7, 0, -3), e10.fill(), e10.restore(), e10.restore());
    let p2 = e10.createLinearGradient(-16, -6, 16, 6);
    if (p2.addColorStop(0, d2.dark), p2.addColorStop(0.55, d2.mid), p2.addColorStop(1, d2.light), e10.fillStyle = p2, e10.beginPath(), e10.ellipse(-9, 0, 7, 5, 0, 0, et), e10.fill(), e10.fillStyle = "rgba(255,255,255,0.22)", e10.beginPath(), e10.ellipse(-9, -1.6, 4.2, 2, 0, 0, et), e10.fill(), e10.fillStyle = p2, e10.beginPath(), e10.ellipse(0, 0, 4.4, 3.5, 0, 0, et), e10.fill(), e10.beginPath(), e10.arc(8, -0.5, 4, 0, et), e10.fill(), e10.fillStyle = "white", e10.beginPath(), e10.arc(9.4, -1.4, l2 ? 1.55 : 1.15, 0, et), e10.fill(), u2 ? (e10.save(), e10.translate(9.5, -1.4), e10.fillStyle = V, ed(e10, 1), e10.fill(), e10.restore()) : (e10.fillStyle = "#1e1b4b", e10.beginPath(), e10.arc(9.7, -1.3, l2 ? 0.75 : 0.55, 0, et), e10.fill()), h2) for (let t3 of (e10.strokeStyle = "#134e4a", e10.lineWidth = 0.7, [-1.1, -0.6, -0.1])) e10.beginPath(), e10.moveTo(9.4 + 1.3 * Math.cos(t3), -1.4 + 1.3 * Math.sin(t3)), e10.lineTo(9.4 + 2.3 * Math.cos(t3), -1.4 + 2.3 * Math.sin(t3)), e10.stroke();
    u2 && (e10.fillStyle = "rgba(244, 63, 94, 0.45)", e10.beginPath(), e10.ellipse(7.2, 1, 1.3, 0.7, 0, 0, et), e10.fill()), e10.strokeStyle = "white", e10.lineWidth = 0.9, e10.beginPath(), l2 ? (e10.moveTo(8.6, 1.6), e10.lineTo(10.6, 1.6)) : (e10.moveTo(8.4, 1.2), e10.quadraticCurveTo(9.7, 2.2, 11, 1.3)), e10.stroke();
    let m2 = Math.sin(o2 / (l2 ? 60 : 180)) * (l2 ? 0.5 : 0.25);
    for (let [t3, r3, i3, n3] of (e10.strokeStyle = d2.leg, e10.lineWidth = 1.3, [[10, -3, 16.5, -9.5], [9, -3.5, 13, -11.5]])) e10.beginPath(), e10.moveTo(t3, r3), e10.quadraticCurveTo((t3 + i3) / 2 + 2 * m2, r3 - 5 + 3 * m2, i3 + 3 * m2, n3 + 2 * m2), e10.stroke(), e10.fillStyle = d2.light, e10.beginPath(), e10.arc(i3 + 3 * m2, n3 + 2 * m2, 1.2, 0, et), e10.fill();
    e10.restore();
  }, eu = 0, ef = ({ homeRef: e10, shadowColor: r2, footprintColor: i2 }) => {
    let n2 = (0, P.useRef)(null);
    return (0, P.useEffect)(() => {
      let t2 = n2.current;
      if (!t2) return;
      let o2 = t2.getContext("2d");
      if (!o2) return;
      let a2 = Math.min(window.devicePixelRatio || 1, 2), s2 = () => {
        t2.width = window.innerWidth * a2, t2.height = window.innerHeight * a2, t2.style.width = `${window.innerWidth}px`, t2.style.height = `${window.innerHeight}px`;
      };
      s2(), window.addEventListener("resize", s2);
      let l2 = () => {
        let t3 = e10.current?.getBoundingClientRect();
        return t3 && 0 !== t3.width ? { x: t3.left + t3.width / 2, y: t3.top + t3.height / 2 } : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      }, c2 = l2(), d2 = performance.now(), h2 = { pos: { ...c2 }, heading: 0, speed: 60, gait: 0, mode: "wander", modeUntil: 0, target: eo(window.innerWidth, window.innerHeight, c2), distSinceStep: 0, flip: 1, nextTwirlAt: d2 + 9e3 + 8e3 * Math.random(), nextHomeAt: d2 + 14e3 + 6e3 * Math.random(), nextCongaAt: d2 + 16e3 + 1e4 * Math.random(), congaUntil: 0, twirlFrom: 0 }, u2 = [], f2 = [], p2 = 0, m2 = [], g2 = { phase: "solo", startAt: d2 + 1e4 + 4e3 * Math.random(), phaseUntil: 0, meet: { x: 0, y: 0 }, nest: { x: 0, y: 0 }, nestProgress: 0, danceFrom: 0, nextHeartAt: 0, nextBabyAt: 0, mateTarget: { x: 0, y: 0 } }, y2 = { pos: { x: -100, y: -100 }, heading: 0, gait: 0, target: { x: 0, y: 0 }, born: 0 }, x2 = [], b2 = [], w2 = [], v2 = { active: false, from: 0, nextAt: d2 + 22e3 + 1e4 * Math.random(), road: { p0: { x: 0, y: 0 }, p1: { x: 0, y: 0 }, p2: { x: 0, y: 0 }, p3: { x: 0, y: 0 } } }, S2 = (e11, t3, r3, i3) => {
        let n3 = en(e11.heading, er(e11.pos, t3)), o3 = 1.8 * 2.6 * i3;
        e11.heading += Math.min(Math.max(n3, -o3), o3);
        let a3 = Math.min(r3 * i3, ei(e11.pos, t3));
        return e11.pos.x += Math.cos(e11.heading) * a3, e11.pos.y += Math.sin(e11.heading) * a3, e11.gait += 0.02 * a3, 10 > ei(e11.pos, t3);
      }, k2 = (e11, t3) => {
        b2.push({ x: e11, y: t3, born: performance.now(), drift: 2 * Math.random() - 1 });
      }, A2 = { x: -1e4, y: -1e4 }, M2 = (e11) => {
        A2.x = e11.clientX, A2.y = e11.clientY;
      };
      window.addEventListener("mousemove", M2);
      let C2 = 0, j2 = d2, P2 = (e11) => {
        let t3 = Math.min((e11 - j2) / 1e3, 0.05);
        j2 = e11;
        let n3 = window.innerWidth, s3 = window.innerHeight;
        if (!v2.active && e11 > v2.nextAt && ("solo" === g2.phase || "family" === g2.phase) && "flee" !== h2.mode) {
          v2.active = true, v2.from = e11, m2.length = 0;
          let t4 = h2.pos.x < n3 / 2, r3 = t4 ? 0.82 * n3 : 0.18 * n3, i3 = s3 * (0.25 + 0.5 * Math.random());
          v2.road = { p0: { ...h2.pos }, p1: { x: h2.pos.x + (t4 ? 0.25 * n3 : -(0.25 * n3)), y: h2.pos.y - 0.3 * s3 }, p2: { x: r3 + (t4 ? -(0.25 * n3) : 0.25 * n3), y: i3 + 0.3 * s3 }, p3: { x: r3, y: i3 } }, "solo" === g2.phase && (g2.startAt = Math.max(g2.startAt, e11 + 6200 + 2e3));
        }
        if (v2.active) {
          let r3 = e11 - v2.from;
          if (r3 > 6200) v2.active = false, v2.nextAt = e11 + 26e3 + 14e3 * Math.random(), h2.mode = "wander", h2.target = eo(n3, s3, l2());
          else {
            h2.mode = "wander", h2.speed = 0;
            let e12 = Math.min(Math.max((r3 - 480) / 4760, 0), 1), i3 = e12 * e12 * (3 - 2 * e12), n4 = el(v2.road, i3), o3 = Math.min(10 * t3, 1);
            h2.pos.x += (n4.x - h2.pos.x) * o3, h2.pos.y += (n4.y - h2.pos.y) * o3, e12 > 0 && e12 < 1 && (h2.heading += en(h2.heading, ec(v2.road, i3)) * Math.min(12 * t3, 1), h2.gait += 10 * t3);
          }
        }
        let c3 = v2.active || "solo" !== g2.phase && "family" !== g2.phase;
        if (v2.active) ;
        else if ("solo" === g2.phase && e11 > g2.startAt) {
          g2.phase = "entrance", m2.length = 0;
          let e12 = Math.floor(4 * Math.random()), t4 = 0.25 + 0.5 * Math.random();
          y2.pos = 0 === e12 ? { x: n3 * t4, y: -30 } : 1 === e12 ? { x: n3 * t4, y: s3 + 30 } : 2 === e12 ? { x: -30, y: s3 * t4 } : { x: n3 + 30, y: s3 * t4 }, g2.meet = { x: n3 * (0.32 + 0.36 * Math.random()), y: s3 * (0.32 + 0.36 * Math.random()) }, y2.heading = er(y2.pos, g2.meet);
        } else if ("entrance" === g2.phase) h2.mode = "wander", h2.speed = 60, h2.target = g2.meet, S2(y2, g2.meet, 63, t3), 64 > ei(h2.pos, y2.pos) && (g2.phase = "gaze", g2.phaseUntil = e11 + 2100, g2.nextHeartAt = e11 + 700, h2.speed = 0);
        else if ("gaze" === g2.phase) {
          let r3;
          h2.speed = 0, r3 = Math.min(5 * t3, 1), h2.heading += en(h2.heading, er(h2.pos, y2.pos)) * r3, y2.heading += en(y2.heading, er(y2.pos, h2.pos)) * r3, e11 > g2.nextHeartAt && (g2.nextHeartAt = e11 + 450, k2((h2.pos.x + y2.pos.x) / 2, (h2.pos.y + y2.pos.y) / 2 - 18)), e11 > g2.phaseUntil && (g2.phase = "dance", g2.danceFrom = e11, g2.phaseUntil = e11 + 4400);
        } else if ("dance" === g2.phase) {
          h2.speed = 0;
          let r3 = (h2.pos.x + y2.pos.x) / 2, i3 = (h2.pos.y + y2.pos.y) / 2, o3 = (e11 - g2.danceFrom) / 1300 * et;
          h2.pos.x += (r3 + 34 * Math.cos(o3) - h2.pos.x) * Math.min(6 * t3, 1), h2.pos.y += (i3 + 34 * Math.sin(o3) - h2.pos.y) * Math.min(6 * t3, 1), y2.pos.x += (r3 + 34 * Math.cos(o3 + Math.PI) - y2.pos.x) * Math.min(6 * t3, 1), y2.pos.y += (i3 + 34 * Math.sin(o3 + Math.PI) - y2.pos.y) * Math.min(6 * t3, 1), h2.heading = o3 + Math.PI / 2, y2.heading = o3 - Math.PI / 2, h2.gait += 3 * t3, y2.gait += 3 * t3, e11 > g2.nextHeartAt && (g2.nextHeartAt = e11 + 500, k2(r3, i3 - 26)), e11 > g2.phaseUntil && (g2.phase = "toNest", g2.nest = { x: n3 * (0.6 + 0.25 * Math.random()), y: s3 * (0.62 + 0.2 * Math.random()) });
        } else if ("toNest" === g2.phase) h2.mode = "wander", h2.speed = 60, h2.target = { x: g2.nest.x - 20, y: g2.nest.y }, S2(y2, { x: g2.nest.x + 26, y: g2.nest.y }, 60, t3), 14 > ei(h2.pos, h2.target) && 14 > ei(y2.pos, { x: g2.nest.x + 26, y: g2.nest.y }) && (g2.phase = "dig", g2.phaseUntil = e11 + 3200, h2.speed = 0);
        else if ("dig" === g2.phase) {
          h2.speed = 0, g2.nestProgress = Math.min(1, 1 - (g2.phaseUntil - e11) / 3200);
          let r3 = Math.min(5 * t3, 1);
          h2.heading += en(h2.heading, er(h2.pos, g2.nest)) * r3, y2.heading += en(y2.heading, er(y2.pos, g2.nest)) * r3, h2.gait += 7 * t3, y2.gait += 7 * t3, Math.random() < 14 * t3 && w2.push({ x: g2.nest.x + (20 * Math.random() - 10), y: g2.nest.y - 4, vx: 90 * Math.random() - 45, vy: -70 - 70 * Math.random(), born: e11 }), e11 > g2.phaseUntil && (g2.phase = "family", g2.nestProgress = 1, g2.nextBabyAt = e11 + 900, g2.mateTarget = { ...y2.pos }, h2.mode = "wander", h2.target = eo(n3, s3, l2()), h2.nextTwirlAt = e11 + 4e3, h2.nextCongaAt = 1 / 0);
        } else if ("family" === g2.phase) {
          if (S2(y2, g2.mateTarget, 33, t3)) {
            let e12 = Math.random() * et, t4 = 26 + 60 * Math.random();
            g2.mateTarget = { x: Math.min(Math.max(g2.nest.x + Math.cos(e12) * t4, 26), n3 - 26), y: Math.min(Math.max(g2.nest.y + Math.sin(e12) * t4, 26), s3 - 26) };
          }
          for (let r3 of (x2.length < 4 && e11 > g2.nextBabyAt && (g2.nextBabyAt = e11 + 1100 + 700 * Math.random(), x2.push({ pos: { x: g2.nest.x, y: g2.nest.y + 4 }, heading: Math.random() * et, gait: 10 * Math.random(), target: { x: g2.nest.x, y: g2.nest.y }, born: e11 }), k2(g2.nest.x, g2.nest.y - 34)), x2)) if (S2(r3, r3.target, 48, t3)) {
            let e12 = Math.random() * et, t4 = 20 + 75 * Math.random();
            r3.target = { x: Math.min(Math.max(g2.nest.x + Math.cos(e12) * t4, 26), n3 - 26), y: Math.min(Math.max(g2.nest.y + Math.sin(e12) * t4, 26), s3 - 26) };
          }
          e11 > g2.nextHeartAt && (g2.nextHeartAt = e11 + 3600 + 2600 * Math.random(), k2(g2.nest.x, g2.nest.y - 34));
        }
        let d3 = ei(h2.pos, A2);
        if (!c3 && "flee" !== h2.mode && d3 < 90) {
          h2.mode = "flee", h2.modeUntil = e11 + 900;
          let t4 = er(A2, h2.pos);
          h2.target = { x: Math.min(Math.max(h2.pos.x + 260 * Math.cos(t4), 26), n3 - 26), y: Math.min(Math.max(h2.pos.y + 260 * Math.sin(t4), 26), s3 - 26) };
        }
        if (c3) ;
        else if ("flee" === h2.mode) h2.speed = 190, e11 > h2.modeUntil && d3 > 135 && (h2.mode = "wander", h2.target = eo(n3, s3, l2()));
        else if ("pause" === h2.mode) h2.speed = 0, e11 > h2.modeUntil && (h2.mode = "wander", h2.target = eo(n3, s3, l2()));
        else if ("twirl" === h2.mode) {
          h2.speed = 0;
          let t4 = 1 - Math.max(0, h2.modeUntil - e11) / 700;
          h2.heading = h2.twirlFrom + t4 * et, e11 > h2.modeUntil && (h2.mode = "wander", h2.heading = h2.twirlFrom);
        } else h2.speed = 60, e11 > h2.nextTwirlAt ? (h2.mode = "twirl", h2.modeUntil = e11 + 700, h2.twirlFrom = h2.heading, h2.nextTwirlAt = e11 + 12e3 + 1e4 * Math.random()) : e11 > h2.nextHomeAt ? (h2.target = l2(), h2.nextHomeAt = e11 + 16e3 + 8e3 * Math.random()) : 14 > ei(h2.pos, h2.target) && (0.35 > Math.random() ? (h2.mode = "pause", h2.modeUntil = e11 + 700 + 900 * Math.random()) : h2.target = eo(n3, s3, l2()));
        if (!c3 && e11 > h2.nextCongaAt) {
          m2.length = 0;
          let t4 = 2 + Math.floor(2 * Math.random());
          for (let e12 = 0; e12 < t4; e12++) m2.push({ lag: (e12 + 1) * 16, scale: 0.62 - 0.07 * e12 });
          h2.congaUntil = e11 + 9e3, h2.nextCongaAt = e11 + 26e3 + 14e3 * Math.random();
        }
        if (m2.length > 0 && e11 > h2.congaUntil && (m2.length = 0), h2.speed > 0 && "dance" !== g2.phase) {
          let r3 = er(h2.pos, h2.target) + 0.28 * Math.sin(e11 / 900), i3 = en(h2.heading, r3), o3 = 2.6 * ("flee" === h2.mode ? 2.4 : 1) * t3;
          h2.heading += Math.min(Math.max(i3, -o3), o3);
          let a3 = h2.speed * t3;
          h2.pos.x += Math.cos(h2.heading) * a3, h2.pos.y += Math.sin(h2.heading) * a3, h2.pos.x = Math.min(Math.max(h2.pos.x, 10), n3 - 10), h2.pos.y = Math.min(Math.max(h2.pos.y, 10), s3 - 10), h2.gait += 0.02 * a3, h2.distSinceStep += a3, h2.distSinceStep > 11 && (h2.distSinceStep = 0, u2.push({ x: h2.pos.x, y: h2.pos.y, born: e11 }), u2.length > 400 && u2.shift());
        }
        if (e11 - p2 > 40 && (p2 = e11, f2.push({ ...h2.pos }), f2.length > 260 && f2.shift()), o2.setTransform(a2, 0, 0, a2, 0, 0), o2.clearRect(0, 0, n3, s3), v2.active) {
          let t4 = e11 - v2.from, r3 = Math.min(t4 / 800, (6200 - t4) / 800, 1);
          ((e12, t5, r4, i3) => {
            let n4 = [];
            for (let e13 = 0; e13 <= 40; e13++) {
              let r5 = e13 / 40, i4 = el(t5, r5), o4 = ec(t5, r5);
              n4.push({ x: i4.x, y: i4.y, nx: -Math.sin(o4), ny: Math.cos(o4) });
            }
            e12.save(), e12.globalAlpha = 0.85 * r4;
            let o3 = 52 / K.length;
            for (let t6 = 0; t6 < K.length; t6++) {
              let r5 = -26 + t6 * o3, i4 = r5 + o3;
              e12.fillStyle = K[t6], e12.beginPath();
              for (let t7 = 0; t7 <= 40; t7++) {
                let i5 = n4[t7], o4 = i5.x + i5.nx * r5, a3 = i5.y + i5.ny * r5;
                0 === t7 ? e12.moveTo(o4, a3) : e12.lineTo(o4, a3);
              }
              for (let t7 = 40; t7 >= 0; t7--) {
                let r6 = n4[t7];
                e12.lineTo(r6.x + r6.nx * i4, r6.y + r6.ny * i4);
              }
              e12.closePath(), e12.fill();
            }
            for (let t6 of (e12.globalAlpha = r4, e12.strokeStyle = "rgba(255,255,255,0.9)", e12.lineWidth = 1.6, e12.setLineDash([8, 10]), [-27, 27])) {
              e12.beginPath();
              for (let r5 = 0; r5 <= 40; r5++) {
                let i4 = n4[r5], o4 = i4.x + i4.nx * t6, a3 = i4.y + i4.ny * t6;
                0 === r5 ? e12.moveTo(o4, a3) : e12.lineTo(o4, a3);
              }
              e12.stroke();
            }
            e12.setLineDash([]), e12.fillStyle = "white";
            for (let t6 = 0; t6 < 40; t6 += 4) {
              let o4 = n4[t6], a3 = (37 * t6 % 2 == 0 ? 1 : -1) * 40;
              e12.globalAlpha = r4 * (0.4 + 0.6 * Math.abs(Math.sin(i3 / 220 + t6)));
              let s4 = o4.x + o4.nx * a3, l3 = o4.y + o4.ny * a3;
              e12.beginPath(), e12.moveTo(s4, l3 - 3), e12.lineTo(s4 + 2.4, l3), e12.lineTo(s4, l3 + 3), e12.lineTo(s4 - 2.4, l3), e12.closePath(), e12.fill();
            }
            e12.restore();
          })(o2, v2.road, Math.max(r3, 0), e11);
        }
        g2.nestProgress > 0 && (o2.save(), o2.translate(g2.nest.x, g2.nest.y), ((e12, t4, r3) => {
          let i3 = 0.5 + 0.5 * t4;
          e12.save(), e12.scale(i3, i3), e12.globalAlpha = Math.min(1, 1.6 * t4);
          let n4 = e12.createLinearGradient(0, -24, 0, 0);
          for (let [t5, r4, i4] of (n4.addColorStop(0, "#c4b5fd"), n4.addColorStop(1, N), e12.fillStyle = n4, e12.beginPath(), e12.moveTo(-28, 0), e12.quadraticCurveTo(-16, -20, 0, -22), e12.quadraticCurveTo(16, -20, 28, 0), e12.closePath(), e12.fill(), e12.fillStyle = "#4c1d95", e12.beginPath(), e12.ellipse(0, 0, 7.5, 9, 0, Math.PI, et), e12.fill(), e12.fillStyle = "rgba(255,255,255,0.4)", [[-16, -6, 1.6], [12, -10, 1.3], [19, -4, 1.8]])) e12.beginPath(), e12.arc(t5, r4, i4, 0, et), e12.fill();
          if (t4 >= 1) {
            e12.strokeStyle = "#4c1d95", e12.lineWidth = 1.4, e12.beginPath(), e12.moveTo(14, -16), e12.lineTo(19, -34), e12.stroke(), e12.save(), e12.translate(19, -38);
            let t5 = 1 + 0.12 * Math.sin(r3 / 300);
            e12.scale(t5, t5), e12.fillStyle = V, ed(e12, 4.5), e12.fill(), e12.restore();
          }
          e12.restore();
        })(o2, g2.nestProgress, e11), o2.restore()), o2.fillStyle = i2;
        for (let t4 = u2.length - 1; t4 >= 0; t4--) {
          let r3 = u2[t4], i3 = (e11 - r3.born) / 4200;
          if (i3 >= 1) {
            u2.splice(t4, 1);
            continue;
          }
          o2.globalAlpha = 0.5 * (1 - i3), o2.beginPath(), o2.arc(r3.x, r3.y, 1.6, 0, et), o2.fill();
        }
        o2.globalAlpha = 1, o2.fillStyle = "rgba(124, 58, 237, 0.6)";
        for (let r3 = w2.length - 1; r3 >= 0; r3--) {
          let i3 = w2[r3], n4 = (e11 - i3.born) / 900;
          if (n4 >= 1) {
            w2.splice(r3, 1);
            continue;
          }
          i3.x += i3.vx * t3, i3.y += i3.vy * t3, i3.vy += 320 * t3, o2.globalAlpha = 1 - n4, o2.beginPath(), o2.arc(i3.x, i3.y, 1.8, 0, et), o2.fill();
        }
        for (let t4 of (o2.globalAlpha = 1, m2)) {
          let i3 = f2.length - 1 - t4.lag;
          if (i3 < 1) continue;
          let n4 = f2[i3], a3 = er(f2[i3 - 1], n4);
          o2.save(), o2.translate(n4.x, n4.y), o2.rotate(a3), 0 > Math.cos(a3) && o2.scale(1, -1), eh(o2, { gait: h2.gait + t4.lag, now: e11, scale: t4.scale, carrying: false, alarmed: false, shadowColor: r2 }), o2.restore();
        }
        let M3 = "gaze" === g2.phase || "dance" === g2.phase || "dig" === g2.phase;
        x2.forEach((t4, i3) => {
          let n4 = Math.min(1, (e11 - t4.born) / 500);
          o2.save(), o2.translate(t4.pos.x, t4.pos.y), o2.rotate(t4.heading), 0 > Math.cos(t4.heading) && o2.scale(1, -1), eh(o2, { gait: t4.gait, now: e11, scale: 0.42 * n4 * (n4 < 1 ? 1.25 - 0.25 * n4 : 1), carrying: false, alarmed: false, shadowColor: r2, palette: i3 % 2 == 0 ? Z : Q }), o2.restore();
        }), "solo" !== g2.phase && (o2.save(), o2.translate(y2.pos.x, y2.pos.y), o2.rotate(y2.heading), 0 > Math.cos(y2.heading) && o2.scale(1, -1), eh(o2, { gait: y2.gait, now: e11, scale: 0.94, carrying: false, alarmed: false, shadowColor: r2, palette: Q, lashes: true, loving: M3 }), o2.restore());
        let $2 = 0 > Math.cos(h2.heading) ? -1 : 1;
        if (h2.flip += ($2 - h2.flip) * Math.min(10 * t3, 1), o2.save(), o2.translate(h2.pos.x, h2.pos.y), o2.rotate(h2.heading), o2.scale(1, 0.05 > Math.abs(h2.flip) ? 0.05 : h2.flip), v2.active) {
          for (let [e12, t5] of (o2.strokeStyle = "rgba(255,255,255,0.75)", o2.lineWidth = 1.4, o2.lineCap = "round", [[-22, -6], [-26, 0], [-22, 6]])) o2.beginPath(), o2.moveTo(e12, t5), o2.lineTo(e12 - 8 - 6 * Math.random(), t5), o2.stroke();
          let t4 = 0.6 * Math.sin(e11 / 60);
          for (let r3 of (o2.save(), o2.translate(0, t4), [-10, 10])) o2.fillStyle = "#1e1b4b", o2.beginPath(), o2.arc(r3, 7, 4.6, 0, et), o2.fill(), o2.fillStyle = "#94a3b8", o2.save(), o2.translate(r3, 7), o2.rotate(e11 / 60), o2.fillRect(-2.4, -0.9, 4.8, 1.8), o2.restore();
          o2.fillStyle = "#ef4444", o2.beginPath(), o2.roundRect(-15, -2, 32, 9, 4), o2.fill(), o2.fillStyle = "#fca5a5", o2.beginPath(), o2.roundRect(11, -1, 7, 5, 2.5), o2.fill(), o2.fillStyle = "#b91c1c", o2.beginPath(), o2.roundRect(-19, -7, 6, 4, 1.5), o2.fill(), o2.fillRect(-16.5, -4, 2, 4), o2.fillStyle = "white", o2.beginPath(), o2.arc(2, 2.5, 3.4, 0, et), o2.fill(), o2.fillStyle = "#ef4444", o2.font = "bold 5px sans-serif", o2.textAlign = "center", o2.textBaseline = "middle", o2.fillText("1", 2, 2.8), o2.restore(), o2.translate(0, -11), eh(o2, { gait: h2.gait, now: e11, scale: 0.85, carrying: false, alarmed: false, shadowColor: "rgba(0,0,0,0)" });
        } else eh(o2, { gait: h2.gait, now: e11, scale: 1, carrying: true, alarmed: "flee" === h2.mode, shadowColor: r2, loving: M3 });
        o2.restore();
        for (let t4 = b2.length - 1; t4 >= 0; t4--) {
          let r3 = b2[t4], i3 = (e11 - r3.born) / 1600;
          if (i3 >= 1) {
            b2.splice(t4, 1);
            continue;
          }
          o2.save(), o2.translate(r3.x + 6 * Math.sin(6 * i3 + 4 * r3.drift), r3.y - 42 * i3);
          let n4 = 4 + 3 * i3;
          o2.globalAlpha = 1 - i3, o2.fillStyle = V, ed(o2, n4), o2.fill(), o2.restore();
        }
        o2.globalAlpha = 1, "flee" !== h2.mode || c3 || (o2.save(), o2.translate(h2.pos.x, h2.pos.y - 26), o2.font = "bold 15px sans-serif", o2.textAlign = "center", o2.fillStyle = _, o2.fillText("!", 0, 0), o2.restore()), C2 = requestAnimationFrame(P2);
      };
      return C2 = requestAnimationFrame(P2), () => {
        cancelAnimationFrame(C2), window.removeEventListener("resize", s2), window.removeEventListener("mousemove", M2);
      };
    }, [e10, r2, i2]), (0, B.createPortal)((0, t.jsx)("canvas", { ref: n2, "aria-hidden": "true", style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1800 } }), document.body);
  }, ep = ({ label: e10 }) => {
    let i2 = (0, P.useId)(), n2 = (0, H.W)("gray.700", "gray.200"), o2 = (0, H.W)("gray.300", "gray.600"), a2 = (0, H.W)("gray.500", "gray.400"), s2 = (0, H.W)("rgba(30, 27, 75, 0.14)", "rgba(0, 0, 0, 0.3)"), c2 = (0, H.W)("rgba(124, 58, 237, 0.55)", "rgba(196, 181, 253, 0.5)"), d2 = (0, P.useRef)(null), h2 = (() => {
      let [e11, t2] = (0, P.useState)(false);
      return (0, P.useEffect)(() => {
        let e12 = window.matchMedia("(prefers-reduced-motion: reduce)");
        t2(e12.matches);
        let r2 = (e13) => t2(e13.matches);
        return e12.addEventListener("change", r2), () => e12.removeEventListener("change", r2);
      }, []), e11;
    })(), [u2, f2] = (0, P.useState)(false), [p2, m2] = (0, P.useState)(false), g2 = ((e11) => {
      let [t2, r2] = (0, P.useState)(false);
      return (0, P.useEffect)(() => {
        if (e11 && !(eu > 0)) return eu++, r2(true), () => {
          eu--;
        };
      }, [e11]), t2;
    })(u2 && !h2);
    return (0, t.jsxs)(l.f, { justify: "flex-start", align: "center", w: "100%", minW: 0, spacing: 2, children: [(0, t.jsxs)(r.f, { ref: d2, position: "relative", w: "140px", flexShrink: 0, h: "30px", overflow: "hidden", color: n2, sx: { "@keyframes agentAntCrawl": { "0%": { transform: "translateX(0) scaleX(1)" }, "49%": { transform: "translateX(98px) scaleX(1)" }, "50%": { transform: "translateX(98px) scaleX(-1)" }, "99%": { transform: "translateX(0) scaleX(-1)" }, "100%": { transform: "translateX(0) scaleX(1)" } }, "@keyframes agentAntLeg": { from: { transform: "rotate(-14deg)" }, to: { transform: "rotate(14deg)" } }, "@keyframes agentAntBob": { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-1.2px)" } }, "@keyframes agentAntSlideTilt": { from: { transform: "rotate(-3deg)" }, to: { transform: "rotate(3deg)" } }, "@keyframes agentAntSparkle": { "0%, 100%": { opacity: 0.2, transform: "scale(0.6)" }, "50%": { opacity: 1, transform: "scale(1.1)" } } }, children: [(0, t.jsx)(r.f, { position: "absolute", insetInlineStart: 0, insetInlineEnd: 0, bottom: "2px", borderBottom: "2px dotted", borderColor: o2 }), !g2 && (0, t.jsx)(r.f, { position: "absolute", bottom: 0, animation: h2 ? void 0 : "agentAntCrawl 4s linear infinite", cursor: "pointer", role: "button", "aria-label": "Set the ant free", title: "Set me free!", onClick: () => f2(true), onMouseEnter: () => m2(true), onMouseLeave: () => m2(false), style: { animationPlayState: p2 ? "paused" : "running" }, children: (0, t.jsx)(ee, { uid: i2 }) })] }), g2 && (0, t.jsx)(ef, { homeRef: d2, shadowColor: s2, footprintColor: c2 }), (0, t.jsxs)(b.f, { fontSize: "sm", color: a2, isTruncated: true, minW: 0, flex: 1, children: [e10, "\u2026"] })] });
  };
  var em = e.i(450509), eg = e.i(160396);
  async function ey(e10) {
    let t2 = e10?.scale ?? 0.85;
    return await new Promise((e11) => requestAnimationFrame(() => requestAnimationFrame(() => e11()))), eS(t2);
  }
  let ex = "data-bug-report-offscreen", eb = ["position", "top", "left", "right", "bottom", "width", "height", "box-sizing", "margin-top", "margin-right", "margin-bottom", "margin-left"], ew = `[data-bug-report-ignore], [${ex}], [role="tooltip"]`;
  function ev(e10) {
    return !!e10 && "none" !== e10 && "auto" !== e10;
  }
  async function eS(e10) {
    let t2 = document.documentElement, r2 = (function() {
      let e11 = [];
      for (let t3 of Array.from(document.querySelectorAll(".card-wrapper, .react-renderer.block"))) {
        let r3 = t3.getBoundingClientRect();
        (r3.bottom < 0 || r3.top > window.innerHeight || r3.right < 0 || r3.left > window.innerWidth) && (t3.setAttribute(ex, ""), e11.push(t3));
      }
      return () => {
        for (let t3 of e11) t3.removeAttribute(ex);
      };
    })(), { restore: i2, pendingImages: n2 } = await ej(t2), o2 = (function(e11) {
      let t3 = [];
      for (let r3 of Array.from(e11.querySelectorAll("*"))) {
        if ("sticky" !== getComputedStyle(r3).position) continue;
        let e12 = r3.style.getPropertyValue("position"), i3 = r3.style.getPropertyPriority("position");
        r3.style.setProperty("position", "relative", "important"), t3.push(() => {
          e12 ? r3.style.setProperty("position", e12, i3) : r3.style.removeProperty("position");
        });
      }
      return () => {
        for (let e12 = t3.length - 1; e12 >= 0; e12--) t3[e12]();
      };
    })(t2), a2 = (function(e11) {
      let t3 = [];
      for (let r4 of Array.from(e11.querySelectorAll("*"))) {
        let e12 = getComputedStyle(r4);
        if ("fixed" !== e12.position || r4.closest(ew)) continue;
        let i3 = (function(e13, t4) {
          if (!ev(t4.transform)) return e13.getBoundingClientRect();
          let r5 = e13.style.getPropertyValue("transform"), i4 = e13.style.getPropertyPriority("transform");
          e13.style.setProperty("transform", "none", "important");
          let n4 = e13.getBoundingClientRect();
          return r5 ? e13.style.setProperty("transform", r5, i4) : e13.style.removeProperty("transform"), n4;
        })(r4, e12);
        if (0 === i3.width || 0 === i3.height) continue;
        let n3 = i3.top, o3 = i3.left, a3 = (function(e13) {
          for (let t4 = e13.parentElement; t4; t4 = t4.parentElement) if ((function(e14) {
            let t5 = e14.contain, r5 = e14.willChange;
            return !!e14.position && "static" !== e14.position || ev(e14.transform) || ev(e14.filter) || ev(e14.backdropFilter) || ev(e14.perspective) || r5.includes("transform") || r5.includes("filter") || r5.includes("perspective") || t5.includes("layout") || t5.includes("paint") || t5.includes("strict") || t5.includes("content") || "auto" === e14.getPropertyValue("content-visibility");
          })(getComputedStyle(t4))) return t4;
          return null;
        })(r4);
        if (a3) {
          let e13 = a3.getBoundingClientRect(), t4 = getComputedStyle(a3);
          if ((function(e14) {
            let t5 = e14.transform;
            if (!ev(t5)) return false;
            let r5 = t5.match(/^matrix(3d)?\(([^)]*)\)$/);
            if (!r5) return true;
            let i4 = r5[2].split(",").map((e15) => parseFloat(e15)), [n4, o4, a4, s3] = r5[1] ? [i4[0], i4[1], i4[4], i4[5]] : i4;
            return 1 !== n4 || 0 !== o4 || 0 !== a4 || 1 !== s3;
          })(t4)) continue;
          n3 -= e13.top - a3.scrollTop + (parseFloat(t4.borderTopWidth) || 0), o3 -= e13.left - a3.scrollLeft + (parseFloat(t4.borderLeftWidth) || 0);
        } else n3 += window.scrollY, o3 += window.scrollX;
        t3.push({ el: r4, top: n3, left: o3, rect: i3 });
      }
      let r3 = [];
      for (let { el: e12, top: i3, left: n3, rect: o3 } of t3) {
        let t4 = eb.map((t5) => ({ prop: t5, value: e12.style.getPropertyValue(t5), priority: e12.style.getPropertyPriority(t5) }));
        r3.push(() => {
          for (let { prop: r4, value: i4, priority: n4 } of t4) i4 ? e12.style.setProperty(r4, i4, n4) : e12.style.removeProperty(r4);
        }), e12.style.setProperty("position", "absolute", "important"), e12.style.setProperty("top", `${i3}px`, "important"), e12.style.setProperty("left", `${n3}px`, "important"), e12.style.setProperty("right", "auto", "important"), e12.style.setProperty("bottom", "auto", "important"), e12.style.setProperty("box-sizing", "border-box", "important"), e12.style.setProperty("width", `${o3.width}px`, "important"), e12.style.setProperty("height", `${o3.height}px`, "important"), e12.style.setProperty("margin-top", "0", "important"), e12.style.setProperty("margin-right", "0", "important"), e12.style.setProperty("margin-bottom", "0", "important"), e12.style.setProperty("margin-left", "0", "important");
      }
      return () => {
        for (let e12 = r3.length - 1; e12 >= 0; e12--) r3[e12]();
      };
    })(t2), s2 = (function() {
      let e11 = [];
      for (let t3 of Array.from(document.querySelectorAll('style, link[rel~="stylesheet"]'))) {
        let r3, i3 = t3.sheet, n3 = t3 instanceof HTMLLinkElement;
        if (!i3 || !n3 && t3.textContent?.trim()) continue;
        try {
          r3 = i3.cssRules;
        } catch {
          continue;
        }
        if (!r3.length) continue;
        let o3 = Array.from(r3, (e12) => e12.cssText).join("\n");
        n3 && i3.href && (o3 = (function(e12, t4) {
          return e12.replace(/url\("([^"]+)"\)/g, (e13, r4) => {
            if (/^(data:|blob:|#)/.test(r4)) return e13;
            try {
              return `url("${new URL(r4, t4).href}")`;
            } catch {
              return e13;
            }
          });
        })(o3, i3.href));
        let a3 = document.createElement("style");
        a3.textContent = o3, t3.after(a3), e11.push(a3);
      }
      return () => {
        for (let t3 of e11) t3.remove();
      };
    })();
    try {
      let r3 = await (0, em.snapdom)(t2, { embedFonts: true, fast: true, cache: "full", scale: e10, dpr: 1, exclude: ["[data-bug-report-ignore]", `[${ex}]`, '[role="tooltip"]', "iframe"], filter: (e11) => {
        if (!(e11 instanceof HTMLElement) || e11 instanceof HTMLStyleElement || e11 instanceof HTMLLinkElement && e11.relList.contains("stylesheet") || e11.checkVisibility({ checkVisibilityCSS: true })) return true;
        let t3 = getComputedStyle(e11);
        if ("contents" === t3.display && "hidden" !== t3.visibility) return true;
        if ("none" === t3.display) {
          let t4 = e11.parentElement;
          return null === t4 || "none" !== getComputedStyle(t4).display;
        }
        return "absolute" === t3.position || "fixed" === t3.position;
      } });
      return { dataUrl: (await r3.toCanvas()).toDataURL("image/jpeg", 0.9), width: Math.round(window.innerWidth * e10), height: Math.round(window.innerHeight * e10), pendingImages: n2 };
    } finally {
      s2(), a2(), o2(), i2(), r2();
    }
  }
  let ek = /* @__PURE__ */ new Map();
  function eA(e10) {
    return !!e10 && !e10.startsWith("data:") && !e10.startsWith("blob:");
  }
  async function eM(e10) {
    let t2 = false;
    try {
      t2 = new URL(e10, location.href).origin !== location.origin;
    } catch {
    }
    let r2 = t2 ? "omit" : "include", i2 = !!(0, eg.X)(e10);
    try {
      let n3 = await fetch(e10, { mode: "cors", credentials: r2, cache: i2 && t2 ? "reload" : "force-cache" });
      if (!n3.ok) throw Error(`fetch failed: ${n3.status}`);
      return eP(await n3.blob());
    } catch (e11) {
      if (i2) throw e11;
    }
    let n2 = $.S.IMAGE_WORKER_HOST && e10.startsWith($.S.IMAGE_WORKER_HOST) ? e10 : (0, eg.j)(e10, { width: 1920, height: 1920, quality: 80, resizing_type: "fit" });
    try {
      let t3 = await fetch(n2, { mode: "cors", credentials: n2 === e10 ? r2 : "omit" });
      if (!t3.ok) throw Error(`fetch failed: ${t3.status}`);
      return eP(await t3.blob());
    } catch (i3) {
      if (n2 === e10) throw i3;
      let t3 = await fetch(e10, { mode: "cors", credentials: r2 });
      if (!t3.ok) throw Error(`fetch failed: ${t3.status}`);
      return eP(await t3.blob());
    }
  }
  let eC = [["background-image"], ["mask-image", "-webkit-mask-image"]];
  async function ej(e10) {
    let t2, r2 = /* @__PURE__ */ new Map(), { urls: i2, imgs: n2, cssEls: o2 } = (function(e11) {
      let t3 = /* @__PURE__ */ new Set(), r3 = Array.from(e11.querySelectorAll("img")).filter((e12) => !e12.closest(`[${ex}]`) && !e12.closest("[data-bug-report-ignore]"));
      for (let e12 of r3) {
        let r4 = e12.currentSrc || e12.src;
        eA(r4) && t3.add(r4);
      }
      let i3 = [];
      for (let r4 of Array.from(e11.querySelectorAll("*"))) {
        if ("IFRAME" === r4.tagName || r4.closest(`[${ex}]`) || r4.closest("[data-bug-report-ignore]")) continue;
        let e12 = getComputedStyle(r4);
        for (let n3 of eC) for (let o3 of n3) {
          let n4 = e12.getPropertyValue(o3);
          if (!n4 || "none" === n4 || !n4.includes("url(")) continue;
          let a3 = false;
          for (let e13 of n4.matchAll(/url\((['"]?)(.*?)\1\)/g)) {
            let r5 = e13[2];
            eA(r5) && (t3.add(r5), a3 = true);
          }
          if (a3) {
            i3.push({ el: r4, prop: o3, value: n4 });
            break;
          }
        }
      }
      return { urls: t3, imgs: r3, cssEls: i3 };
    })(e10), a2 = Array.from(i2).filter((e11) => {
      let t3 = ek.get(e11);
      return t3 && r2.set(e11, t3), !t3;
    });
    if (a2.length > 0) {
      let e11 = false, i3 = Promise.allSettled(a2.map(async (e12) => {
        try {
          let t3 = await eM(e12);
          r2.set(e12, t3), ek.set(e12, t3);
        } catch (t3) {
          throw console.warn("[agent-feedback] failed to inline image", e12, t3), t3;
        }
      })).then(() => {
        e11 = true;
      });
      await Promise.race([i3, new Promise((e12) => setTimeout(e12, 3e3))]), e11 || (t2 = i3);
    }
    let s2 = [];
    for (let e11 of n2) {
      let t3 = e11.currentSrc || e11.src, i3 = r2.get(t3);
      if (!i3) continue;
      let n3 = e11.getAttribute("src"), o3 = e11.getAttribute("srcset"), a3 = e11.getAttribute("sizes");
      e11.removeAttribute("srcset"), e11.removeAttribute("sizes"), e11.src = i3, s2.push(() => {
        null !== o3 && e11.setAttribute("srcset", o3), null !== a3 && e11.setAttribute("sizes", a3), null !== n3 ? e11.setAttribute("src", n3) : e11.removeAttribute("src");
      });
    }
    for (let { el: e11, prop: t3, value: i3 } of o2) {
      let n3 = i3.replace(/url\((['"]?)(.*?)\1\)/g, (e12, t4, i4) => {
        let n4 = r2.get(i4);
        return n4 ? `url("${n4}")` : e12;
      });
      if (n3 === i3) continue;
      let o3 = e11.style.getPropertyValue(t3), a3 = e11.style.getPropertyPriority(t3);
      e11.style.setProperty(t3, n3), s2.push(() => {
        o3 ? e11.style.setProperty(t3, o3, a3) : e11.style.removeProperty(t3);
      });
    }
    return { restore: () => {
      for (let e11 = s2.length - 1; e11 >= 0; e11--) s2[e11]();
    }, pendingImages: t2 };
  }
  function eP(e10) {
    return new Promise((t2, r2) => {
      let i2 = new FileReader();
      i2.onload = () => t2(i2.result), i2.onerror = () => r2(i2.error), i2.readAsDataURL(e10);
    });
  }
  var e$ = e.i(676019), eT = e.i(936140);
  let eF = async (e10, { title: t2, notes: r2 }) => {
    try {
      let { reportId: i2 } = await (0, eT.i)({ bundle: e10.bundle, docId: e10.docId, notes: [t2, r2].filter(Boolean).join("\n\n").slice(0, 4e3), expected: "" });
      return { reportId: i2 };
    } catch (e11) {
      return { error: e11 instanceof eT.D ? `${e11.reason}${e11.status ? ` (${e11.status})` : ""}` : "unknown" };
    }
  };
  var eE = e.i(344233), eR = e.i(809701);
  let { PI: eL } = Math, eU = eL + 1e-4, ez = 0.5, eW = [1, 1];
  function eI(e10, t2, r2, i2 = (e11) => e11) {
    return e10 * i2(0.5 - t2 * (0.5 - r2));
  }
  let { min: eD } = Math;
  function eO(e10, t2, r2) {
    let i2 = eD(1, t2 / r2);
    return eD(1, e10 + (eD(1, 1 - i2) - e10) * (0.275 * i2));
  }
  function eH(e10, t2) {
    return [e10[0] + t2[0], e10[1] + t2[1]];
  }
  function eB(e10, t2, r2) {
    return e10[0] = t2[0] + r2[0], e10[1] = t2[1] + r2[1], e10;
  }
  function eq(e10, t2) {
    return [e10[0] - t2[0], e10[1] - t2[1]];
  }
  function eN(e10, t2, r2) {
    return e10[0] = t2[0] - r2[0], e10[1] = t2[1] - r2[1], e10;
  }
  function e_(e10, t2) {
    return [e10[0] * t2, e10[1] * t2];
  }
  function eX(e10, t2, r2) {
    return e10[0] = t2[0] * r2, e10[1] = t2[1] * r2, e10;
  }
  function eG(e10) {
    return [e10[1], -e10[0]];
  }
  function eY(e10, t2) {
    let r2 = t2[0];
    return e10[0] = t2[1], e10[1] = -r2, e10;
  }
  function eJ(e10, t2) {
    return e10[0] * t2[0] + e10[1] * t2[1];
  }
  function eV(e10, t2) {
    let r2 = e10[0] - t2[0], i2 = e10[1] - t2[1];
    return r2 * r2 + i2 * i2;
  }
  function eK(e10) {
    var t2;
    return t2 = Math.hypot(e10[0], e10[1]), [e10[0] / t2, e10[1] / t2];
  }
  function eZ(e10, t2, r2) {
    let i2 = Math.sin(r2), n2 = Math.cos(r2), o2 = e10[0] - t2[0], a2 = e10[1] - t2[1];
    return [o2 * n2 - a2 * i2 + t2[0], o2 * i2 + a2 * n2 + t2[1]];
  }
  function eQ(e10, t2, r2, i2) {
    let n2 = Math.sin(i2), o2 = Math.cos(i2), a2 = t2[0] - r2[0], s2 = t2[1] - r2[1];
    return e10[0] = a2 * o2 - s2 * n2 + r2[0], e10[1] = a2 * n2 + s2 * o2 + r2[1], e10;
  }
  function e0(e10, t2, r2) {
    return eH(e10, e_(eq(t2, e10), r2));
  }
  let e1 = [0, 0], e2 = [0, 0], e5 = [0, 0];
  function e4(e10, t2, r2) {
    return false === e10 || void 0 === e10 ? 0 : true === e10 ? Math.max(t2, r2) : e10;
  }
  let e3 = [0, 0];
  function e6(e10) {
    return null != e10 && e10 >= 0;
  }
  let e9 = [{ id: "red", label: "Red", value: "#ff3b3b" }, { id: "amber", label: "Amber", value: "#ffb547" }, { id: "blue", label: "Blue", value: "#63acf7" }], e8 = (0, P.forwardRef)(function({ screenshotDataUrl: e10, width: i2, height: n2, maxH: o2 = "60vh", onRemove: s2 }, c2) {
    let d2 = (0, P.useRef)(null), h2 = (0, P.useRef)(null), [u2, f2] = (0, P.useState)([]), [p2, m2] = (0, P.useState)(null), [g2, y2] = (0, P.useState)(e9[0].value), x2 = (0, P.useMemo)(() => Math.max(6, Math.round(8e-3 * Math.min(i2, n2))), [i2, n2]), b2 = (0, P.useCallback)((e11) => {
      let t2 = d2.current;
      if (!t2) return null;
      let r2 = t2.getBoundingClientRect();
      return r2.width <= 0 || r2.height <= 0 ? null : [(e11.clientX - r2.left) / r2.width * i2, (e11.clientY - r2.top) / r2.height * n2, "number" == typeof e11.pressure && e11.pressure > 0 ? Math.max(0.1, e11.pressure) : 0.5];
    }, [i2, n2]), w2 = (0, P.useCallback)((e11) => {
      if (h2.current !== e11.pointerId) return;
      let t2 = b2(e11);
      t2 && (e11.preventDefault(), m2((e12) => {
        if (!e12) return e12;
        let r2 = e12.points[e12.points.length - 1];
        return r2 && 1 > Math.hypot(r2[0] - t2[0], r2[1] - t2[1]) ? e12 : { ...e12, points: [...e12.points, t2] };
      }));
    }, [b2]), v2 = (0, P.useCallback)((e11) => {
      h2.current === e11.pointerId && (h2.current = null, window.removeEventListener("pointermove", w2), window.removeEventListener("pointerup", v2), window.removeEventListener("pointercancel", v2), m2((e12) => (!e12 || e12.points.length < 2 || f2((t2) => [...t2, e12]), null)));
    }, [w2]), S2 = (0, P.useCallback)((e11) => {
      if (0 !== e11.button && "mouse" === e11.pointerType) return;
      let t2 = b2(e11);
      t2 && (e11.preventDefault(), h2.current = e11.pointerId, m2({ id: (0, j.t)(10), color: g2, size: x2, points: [t2] }), window.addEventListener("pointermove", w2), window.addEventListener("pointerup", v2), window.addEventListener("pointercancel", v2));
    }, [g2, w2, v2, x2, b2]);
    (0, P.useEffect)(() => () => {
      window.removeEventListener("pointermove", w2), window.removeEventListener("pointerup", v2), window.removeEventListener("pointercancel", v2);
    }, [w2, v2]);
    let k2 = (0, P.useCallback)(() => {
      f2((e11) => e11.slice(0, -1));
    }, []), M2 = (0, P.useCallback)(() => {
      f2([]);
    }, []), $2 = (0, P.useMemo)(() => p2 ? [...u2, p2] : u2, [u2, p2]);
    (0, P.useImperativeHandle)(c2, () => ({ isEmpty: () => 0 === u2.length, flattenToPng: () => te({ screenshotDataUrl: e10, width: i2, height: n2, strokes: u2 }) }), [u2, e10, i2, n2]);
    let T2 = u2.length > 0;
    return (0, t.jsxs)(r.f, { children: [(0, t.jsxs)(l.f, { mb: 2, spacing: 2, justify: "space-between", children: [(0, t.jsx)(l.f, { spacing: 1, children: e9.map((e11) => {
      let i3 = e11.value === g2;
      return (0, t.jsx)(eR.f, { label: e11.label, children: (0, t.jsx)(r.f, { as: "button", type: "button", onClick: () => y2(e11.value), "aria-label": `${e11.label} pen`, "aria-pressed": i3, w: "28px", h: "28px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "full", bg: i3 ? "gray.200" : "transparent", transition: "background 80ms ease", _hover: { bg: i3 ? "gray.200" : "gray.100" }, children: (0, t.jsx)(r.f, { w: "16px", h: "16px", borderRadius: "full", bg: e11.value, borderWidth: 1, borderStyle: "solid", borderColor: "blackAlpha.300" }) }) }, e11.id);
    }) }), (0, t.jsxs)(l.f, { spacing: 1, children: [(0, t.jsx)(eR.f, { label: "Undo last stroke", children: (0, t.jsx)(eE.f, { "aria-label": "Undo last stroke", icon: (0, t.jsx)(C.f, { icon: A.Xe }), variant: "ghost", size: "sm", onClick: k2, isDisabled: !T2 }) }), (0, t.jsx)(eR.f, { label: "Clear all", children: (0, t.jsx)(eE.f, { "aria-label": "Clear all markup", icon: (0, t.jsx)(C.f, { icon: A.ff }), variant: "ghost", size: "sm", onClick: M2, isDisabled: !T2 }) })] })] }), (0, t.jsxs)(r.f, { ref: d2, position: "relative", w: "100%", maxH: o2, overflow: "hidden", borderRadius: "lg", borderWidth: "1px", borderColor: "gray.200", bg: "gray.50", role: "group", sx: { aspectRatio: `${i2} / ${n2}`, touchAction: "none", cursor: "crosshair", userSelect: "none" }, onPointerDown: S2, children: [(0, t.jsx)("img", { src: e10, alt: "Screenshot of the current page", draggable: false, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "fill", pointerEvents: "none", userSelect: "none" } }), (0, t.jsx)("svg", { viewBox: `0 0 ${i2} ${n2}`, preserveAspectRatio: "none", style: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }, children: $2.map((e11) => (0, t.jsx)("path", { d: e7(e11), fill: e11.color, stroke: "#ffffff", strokeWidth: Math.max(1, 0.12 * e11.size), strokeOpacity: 0.9, strokeLinejoin: "round", opacity: 0.95 }, e11.id)) }), s2 && (0, t.jsx)(eR.f, { label: "Remove screenshot", children: (0, t.jsx)(a.f, { "aria-label": "Remove screenshot", position: "absolute", top: 2, insetEnd: 2, size: "sm", bg: "whiteAlpha.800", _hover: { bg: "white" }, boxShadow: "sm", opacity: 0, _groupHover: { opacity: 1 }, transition: "opacity 120ms ease", onPointerDown: (e11) => e11.stopPropagation(), onClick: s2 }) })] })] });
  });
  function e7(e10) {
    let t2 = (function(e11, t3 = {}) {
      return (function(e12, t4 = {}) {
        var r3, i3;
        let { size: n3 = 16, smoothing: o3 = 0.5, thinning: a3 = 0.5, simulatePressure: s2 = true, easing: l2 = (e13) => e13, start: c2 = {}, end: d2 = {}, last: h2 = false } = t4, { cap: u2 = true, easing: f2 = (e13) => e13 * (2 - e13) } = c2, { cap: p2 = true, easing: m2 = (e13) => --e13 * e13 * e13 + 1 } = d2;
        if (0 === e12.length || n3 <= 0) return [];
        let g2 = e12[e12.length - 1].runningLength, y2 = e4(c2.taper, n3, g2), x2 = e4(d2.taper, n3, g2), b2 = (n3 * o3) ** 2, w2 = [], v2 = [], S2 = e12.slice(0, 10).reduce((e13, t5) => {
          let r4 = t5.pressure;
          return s2 && (r4 = eO(e13, t5.distance, n3)), (e13 + r4) / 2;
        }, e12[0].pressure), k2 = eI(n3, a3, e12[e12.length - 1].pressure, l2), A2, M2 = e12[0].vector, C2 = e12[0].point, j2 = C2, P2 = C2, $2 = j2, T2 = false;
        for (let t5 = 0; t5 < e12.length; t5++) {
          let { pressure: r4 } = e12[t5], { point: i4, vector: o4, distance: c3, runningLength: d3 } = e12[t5], h3 = t5 === e12.length - 1;
          if (!h3 && g2 - d3 < 3) continue;
          a3 ? (s2 && (r4 = eO(S2, c3, n3)), k2 = eI(n3, a3, r4, l2)) : k2 = n3 / 2, void 0 === A2 && (A2 = k2), k2 = Math.max(0.01, k2 * Math.min(d3 < y2 ? f2(d3 / y2) : 1, g2 - d3 < x2 ? m2((g2 - d3) / x2) : 1));
          let u3 = (h3 ? e12[t5] : e12[t5 + 1]).vector, p3 = h3 ? 1 : eJ(o4, u3), F3 = 0 > eJ(o4, M2) && !T2, E3 = null !== p3 && p3 < 0;
          if (F3 || E3) {
            eY(e1, M2), eX(e1, e1, k2);
            for (let e13 = 0; e13 <= 1; e13 += 0.07692307692307693) eN(e2, i4, e1), eQ(e2, e2, i4, eU * e13), P2 = [e2[0], e2[1]], w2.push(P2), eB(e5, i4, e1), eQ(e5, e5, i4, -(eU * e13)), $2 = [e5[0], e5[1]], v2.push($2);
            C2 = P2, j2 = $2, E3 && (T2 = true);
            continue;
          }
          if (T2 = false, h3) {
            eY(e1, o4), eX(e1, e1, k2), w2.push(eq(i4, e1)), v2.push(eH(i4, e1));
            continue;
          }
          (function(e13, t6, r5, i5) {
            let n4 = r5[0] - t6[0], o5 = r5[1] - t6[1];
            e13[0] = t6[0] + n4 * i5, e13[1] = t6[1] + o5 * i5;
          })(e1, u3, o4, p3), eY(e1, e1), eX(e1, e1, k2), eN(e2, i4, e1), P2 = [e2[0], e2[1]], (t5 <= 1 || eV(C2, P2) > b2) && (w2.push(P2), C2 = P2), eB(e5, i4, e1), $2 = [e5[0], e5[1]], (t5 <= 1 || eV(j2, $2) > b2) && (v2.push($2), j2 = $2), S2 = r4, M2 = o4;
        }
        let F2 = [e12[0].point[0], e12[0].point[1]], E2 = e12.length > 1 ? [e12[e12.length - 1].point[0], e12[e12.length - 1].point[1]] : eH(e12[0].point, [1, 1]), R2 = [], L2 = [];
        if (1 === e12.length) {
          if (!(y2 || x2) || h2) return (function(e13, t5) {
            var r4;
            let i4 = (r4 = eK(eG(eq(e13, eH(e13, [1, 1])))), eH(e13, e_(r4, -t5))), n4 = [], o4 = 1 / 13;
            for (let t6 = o4; t6 <= 1; t6 += o4) n4.push(eZ(i4, e13, 2 * eU * t6));
            return n4;
          })(F2, A2 || k2);
        } else {
          let t5, n4, o4;
          y2 || x2 && 1 === e12.length || (u2 ? R2.push(...(function(e13, t6) {
            let r4 = [], i4 = 1 / 13;
            for (let n5 = i4; n5 <= 1; n5 += i4) r4.push(eZ(t6, e13, eU * n5));
            return r4;
          })(F2, v2[0])) : R2.push(...(n4 = e_(t5 = eq(w2[0], v2[0]), 0.5), o4 = e_(t5, 0.51), [eq(F2, n4), eq(F2, o4), eH(F2, o4), eH(F2, n4)])));
          let a4 = eG([-(r3 = e12[e12.length - 1].vector)[0], -r3[1]]);
          x2 || y2 && 1 === e12.length ? L2.push(E2) : p2 ? L2.push(...(function(e13, t6, r4) {
            let i4 = [], n5 = eH(e13, e_(t6, r4)), o5 = 1 / 29;
            for (let t7 = o5; t7 < 1; t7 += o5) i4.push(eZ(n5, e13, 3 * eU * t7));
            return i4;
          })(E2, a4, k2)) : L2.push(eH(E2, e_(a4, i3 = k2)), eH(E2, e_(a4, 0.99 * i3)), eq(E2, e_(a4, 0.99 * i3)), eq(E2, e_(a4, i3)));
        }
        return w2.concat(L2, v2.reverse(), R2);
      })((function(e12, t4 = {}) {
        let { streamline: r3 = 0.5, size: i3 = 16, last: n3 = false } = t4;
        if (0 === e12.length) return [];
        let o3 = 0.15 + (1 - r3) * 0.85, a3 = Array.isArray(e12[0]) ? e12 : e12.map(({ x: e13, y: t5, pressure: r4 = ez }) => [e13, t5, r4]);
        if (2 === a3.length) {
          let e13 = a3[1];
          a3 = a3.slice(0, -1);
          for (let t5 = 1; t5 < 5; t5++) a3.push(e0(a3[0], e13, t5 / 4));
        }
        1 === a3.length && (a3 = [...a3, [...eH(a3[0], eW), ...a3[0].slice(2)]]);
        let s2 = [{ point: [a3[0][0], a3[0][1]], pressure: e6(a3[0][2]) ? a3[0][2] : 0.25, vector: [...eW], distance: 0, runningLength: 0 }], l2 = false, c2 = 0, d2 = s2[0], h2 = a3.length - 1;
        for (let e13 = 1; e13 < a3.length; e13++) {
          var u2, f2;
          let t5 = n3 && e13 === h2 ? [a3[e13][0], a3[e13][1]] : e0(d2.point, a3[e13], o3);
          if (u2 = d2.point, u2[0] === t5[0] && u2[1] === t5[1]) continue;
          let r4 = (f2 = d2.point, Math.hypot(t5[1] - f2[1], t5[0] - f2[0]));
          if (c2 += r4, e13 < h2 && !l2) {
            if (c2 < i3) continue;
            l2 = true;
          }
          eN(e3, d2.point, t5), d2 = { point: t5, pressure: e6(a3[e13][2]) ? a3[e13][2] : ez, vector: eK(e3), distance: r4, runningLength: c2 }, s2.push(d2);
        }
        return s2[0].vector = s2[1]?.vector || [0, 0], s2;
      })(e11, t3), t3);
    })(e10.points, { size: e10.size, thinning: 0.45, smoothing: 0.55, streamline: 0.5, last: true });
    if (t2.length < 4) return "";
    let r2 = (e11, t3) => (e11 + t3) / 2, i2 = t2[0], n2 = t2[1], o2 = t2[2], a2 = `M${i2[0].toFixed(2)},${i2[1].toFixed(2)} Q${n2[0].toFixed(2)},${n2[1].toFixed(2)} ${r2(n2[0], o2[0]).toFixed(2)},${r2(n2[1], o2[1]).toFixed(2)} T`;
    for (let e11 = 2, o3 = t2.length - 1; e11 < o3; e11++) i2 = t2[e11], n2 = t2[e11 + 1], a2 += `${r2(i2[0], n2[0]).toFixed(2)},${r2(i2[1], n2[1]).toFixed(2)} `;
    return `${a2}Z`;
  }
  async function te(e10) {
    var t2;
    let r2 = await (t2 = e10.screenshotDataUrl, new Promise((e11, r3) => {
      let i3 = new Image();
      i3.onload = () => e11(i3), i3.onerror = () => r3(Error("Failed to load screenshot for flatten.")), i3.src = t2;
    })), i2 = document.createElement("canvas");
    i2.width = e10.width, i2.height = e10.height;
    let n2 = i2.getContext("2d");
    if (!n2) throw Error("Could not get 2D canvas context for flatten.");
    for (let t3 of (n2.drawImage(r2, 0, 0, e10.width, e10.height), e10.strokes)) {
      let e11 = e7(t3);
      if (!e11) continue;
      let r3 = new Path2D(e11);
      n2.save(), n2.fillStyle = t3.color, n2.globalAlpha = 0.95, n2.fill(r3), n2.lineWidth = Math.max(1, 0.12 * t3.size), n2.strokeStyle = "rgba(255, 255, 255, 0.9)", n2.lineJoin = "round", n2.stroke(r3), n2.restore();
    }
    return i2.toDataURL("image/png");
  }
  var tt = e.i(990820), tr = e.i(849187);
  let ti = () => (0, tr.S)("brandUi");
  e.s(["f", 0, ti], 598522);
  let tn = ["Bug", "Feedback", "Praise"], to = ["Agent", "Import", "Expressiveness/Editor", "Templates/Remix", "Skills"], ta = [...to, "Brand"], ts = "u" > typeof document ? P.useLayoutEffect : P.useEffect, tl = "38vh", tc = (0, P.memo)(function({ isOpen: e10, onClose: H2, source: B2, sessionId: q2, docId: N2, editor: _2, initialTitle: X2, notesPrompt: G2, extraFiles: Y2 }) {
    let J2 = (0, v.f)(), V2 = (0, W.Q)(), [K2] = (0, T.Vv)(), Z2 = (0, P.useRef)(null), Q2 = ti() ? ta : to, ee2 = (0, P.useMemo)(() => {
      if (e10) return q2 ?? new URLSearchParams(window.location.search).get("session") ?? (0, R.o)(V2.getState())?.createdByHarnessSessionId ?? void 0;
    }, [e10, q2, V2]), et2 = (0, P.useMemo)(() => {
      if (e10) return N2 ?? (0, R.$)(V2.getState()) ?? void 0;
    }, [e10, N2, V2]), [er2, ei2] = (0, P.useState)("");
    (0, P.useEffect)(() => {
      e10 && X2 && ei2(X2);
    }, [e10, X2]);
    let [en2, eo2] = (0, P.useState)([]), [ea2, es2] = (0, P.useState)([]), [el2, ec2] = (0, P.useState)(""), [ed2, eh2] = (0, P.useState)(false), [eu2, ef2] = (0, P.useState)(false), [em2, eg2] = (0, P.useState)([]), [ex2, eb2] = (0, P.useState)(null), [ew2, ev2] = (0, P.useState)(null), [eS2, ek2] = (0, P.useState)(null), [eA2, eM2] = (0, P.useState)(true), eC2 = (0, P.useRef)(null), [ej2, eP2] = (0, P.useState)(false), [eT2, eE2] = (0, P.useState)(16 / 9), eR2 = (0, P.useRef)(false);
    ts(() => {
      e10 && (eP2(true), window.innerHeight > 0 && eE2(window.innerWidth / window.innerHeight));
    }, [e10]);
    let [eL2, eU2] = (0, P.useState)(false), ez2 = (0, P.useRef)(0);
    (0, P.useEffect)(() => {
      if (!e10) {
        eb2(null), ev2(null), ek2(null), eM2(true), eC2.current = null, ei2(""), eo2([]), es2([]), ec2(""), eh2(false), eg2((e11) => (e11.forEach((e12) => URL.revokeObjectURL(e12.previewUrl)), []));
        return;
      }
      let t2 = false;
      return eR2.current = false, ek2(((e11, t3 = (0, e$.G)()) => {
        if (!t3 || !e11) return null;
        let r2 = (0, e$.L)(t3);
        return r2 ? { bundle: r2, docId: e11 } : null;
      })(et2, _2)), eC2.current = null, eP2(true), new Promise((e11) => setTimeout(e11, 300)).then(() => t2 || eR2.current ? null : ey()).then((e11) => {
        null === e11 || !(t2 || eR2.current) && (eb2(e11), e11?.pendingImages && e11.pendingImages.then(async () => {
          if (t2 || eR2.current || Z2.current?.isEmpty() === false) return;
          let e12 = await ey().catch(() => null);
          t2 || eR2.current || !e12 || Z2.current?.isEmpty() !== false && eb2((t3) => t3 ? e12 : t3);
        }));
      }).catch((e11) => {
        t2 || eR2.current || ev2(e11 instanceof Error ? e11.message : "Unknown error");
      }).finally(() => {
        t2 || eR2.current || eP2(false);
      }), () => {
        t2 = true;
      };
    }, [e10, et2, _2]);
    let eW2 = (0, P.useCallback)(() => {
      eR2.current = true, eP2(false), eb2(null), ev2(null);
    }, []), eI2 = (0, P.useCallback)((e11) => {
      let t2 = (0, R.A)(V2.getState()), r2 = t2?.id ?? (0, D.x)();
      r2 && Array.from(e11).forEach((e12) => {
        let t3 = /\.pptx$/i.test(e12.name);
        if (!e12.type.startsWith("image/") && !t3) return;
        let i2 = (0, j.t)(10), n2 = URL.createObjectURL(e12);
        eg2((r3) => [...r3, { id: i2, previewUrl: n2, isUploading: true, isPpt: t3, name: e12.name }]), (0, z.uploadFile)(e12, r2, { onUploadComplete: (e13) => {
          eg2((t4) => t4.map((t5) => t5.id === i2 ? { ...t5, uploadedUrl: e13.src, isUploading: false } : t5));
        }, onUploadFailed: () => {
          URL.revokeObjectURL(n2), eg2((e13) => e13.filter((e14) => e14.id !== i2)), J2({ title: "Attachment upload failed", status: "error", position: "top", duration: 3e3, isClosable: true });
        } }, "node", "all", t3 ? $.S.TRANSLOADIT_FILE_TEMPLATE_ID : void 0);
      });
    }, [V2, J2]), eD2 = (0, P.useCallback)((e11) => {
      eg2((t2) => {
        let r2 = t2.find((t3) => t3.id === e11);
        return r2?.previewUrl && URL.revokeObjectURL(r2.previewUrl), t2.filter((t3) => t3.id !== e11);
      });
    }, []), { inputElement: eO2, onClick: eH2 } = (0, U.f)({ handleFilesCallback: eI2, multiple: true, accept: "image/*,.pptx" });
    (0, P.useEffect)(() => {
      if (!e10 || eu2) return;
      let t2 = (e11) => {
        let t3 = e11.clipboardData?.items;
        if (!t3) return;
        let r2 = [];
        for (let e12 of t3) if (e12.type.startsWith("image/")) {
          let t4 = e12.getAsFile();
          t4 && r2.push(t4);
        }
        0 !== r2.length && (e11.preventDefault(), eI2(r2));
      };
      return document.addEventListener("paste", t2), () => document.removeEventListener("paste", t2);
    }, [e10, eu2, eI2]);
    let eB2 = (0, P.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), ez2.current++, e11.dataTransfer.types.includes("Files") && eU2(true);
    }, []), eq2 = (0, P.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), ez2.current--, 0 === ez2.current && eU2(false);
    }, []), eN2 = (0, P.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation();
    }, []), e_2 = (0, P.useCallback)((e11) => {
      e11.preventDefault(), e11.stopPropagation(), eU2(false), ez2.current = 0, e11.dataTransfer.files.length > 0 && eI2(e11.dataTransfer.files);
    }, [eI2]), eX2 = em2.some((e11) => e11.isUploading), eG2 = (0, P.useCallback)((e11) => {
      let t2 = (0, R.A)(V2.getState()), r2 = t2?.id ?? (0, D.x)();
      if (!r2) return Promise.resolve(null);
      let i2 = (function(e12, t3) {
        let [r3, i3] = e12.split(","), n2 = r3.match(/data:(.*?);/)?.[1] ?? "image/png", o2 = "image/jpeg" === n2 ? "jpg" : n2.split("/")[1] ?? "png", a2 = atob(i3), s2 = new Uint8Array(a2.length);
        for (let e13 = 0; e13 < a2.length; e13++) s2[e13] = a2.charCodeAt(e13);
        return new File([s2], `${t3}.${o2}`, { type: n2 });
      })(e11, "screenshot");
      return new Promise((e12) => {
        (0, z.uploadFile)(i2, r2, { onUploadComplete: (t3) => e12(t3.src), onUploadFailed: () => e12(null) }, "node");
      });
    }, [V2]), eY2 = (0, P.useCallback)(() => {
      let e11, t2 = (0, R.A)(V2.getState()), r2 = t2?.id ?? (0, D.x)();
      if (!r2) return Promise.resolve(null);
      try {
        let t3 = { docJson: th()?.getJSON(), featureFlags: E.h.all(), theme: (0, I.UK)(V2.getState()) ?? void 0 };
        e11 = new File([JSON.stringify(t3, null, 2)], "feedback-debug-context.json", { type: "application/json" });
      } catch {
        return Promise.resolve(null);
      }
      return new Promise((t3) => {
        (0, z.uploadFile)(e11, r2, { onUploadComplete: (e12) => t3(e12.src), onUploadFailed: () => t3(null) }, "node", "json", $.S.TRANSLOADIT_FILE_TEMPLATE_ID);
      });
    }, [V2]), eJ2 = (0, P.useCallback)(async () => {
      if (er2.trim() || el2.trim()) {
        ef2(true);
        try {
          let e11 = eY2(), t2 = eC2.current, r2 = eS2 && eA2 ? t2?.reportId ? Promise.resolve(t2) : eF(eS2, { title: er2.trim(), notes: el2 }).then((e12) => (e12.reportId && (eC2.current = e12), e12)) : Promise.resolve(null), i2 = null;
          if (ex2) {
            let e12 = ex2.dataUrl;
            if (Z2.current && !Z2.current.isEmpty()) try {
              e12 = await Z2.current.flattenToPng();
            } catch {
            }
            i2 = await eG2(e12);
          }
          let n2 = await e11, o2 = await r2, a2 = em2.filter((e12) => !e12.isPpt).map((e12) => e12.uploadedUrl).filter(Boolean), s2 = [...i2 ? [i2] : [], ...a2], l2 = [...em2.filter((e12) => e12.isPpt && e12.uploadedUrl).map((e12) => ({ name: e12.name, url: e12.uploadedUrl })), ...Y2 ?? []], c2 = await fetch(`${$.S.API_HOST}/ai/agent-feedback`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: er2.trim(), types: en2, appliesTo: ea2, notes: el2, docUrl: ed2 && et2 ? `${window.location.origin}/docs/${et2}` : void 0, permissionsGranted: ed2, source: B2, sessionId: ee2, sessionUrl: ee2 ? `${window.location.origin}/agents?session=${encodeURIComponent(ee2)}` : void 0, datadogTracesUrl: ee2 ? (0, tt.Y)(ee2, { frozenWindow: true }) : void 0, docId: et2, pageUrl: window.location.href, userAgent: navigator.userAgent, viewport: `${window.innerWidth}x${window.innerHeight}`, importedFiles: ee2 ? (0, O.w)(ee2) : void 0, attachedFiles: l2.length > 0 ? l2 : void 0, screenshotUrls: s2.length > 0 ? s2 : void 0, debugContextUrl: n2 ?? void 0, editorReplayReportId: o2?.reportId, editorReplayError: o2?.error }) });
          if (!c2.ok) throw Error(`Server error: ${c2.status}`);
          J2({ title: "Feedback sent to Slack", status: "success", position: "top", duration: 3e3, isClosable: true }), ei2(""), eo2([]), es2([]), ec2(""), eh2(false), em2.forEach((e12) => URL.revokeObjectURL(e12.previewUrl)), eg2([]), eb2(null), H2();
        } catch (t2) {
          let e11 = Y2?.length ? ` Your attached file is uploaded and safe: ${Y2[0].url}` : "";
          J2({ title: "Failed to send feedback", description: (t2 instanceof Error ? t2.message : "Unknown error") + e11, status: "error", position: "top", duration: 5e3, isClosable: true });
        } finally {
          ef2(false);
        }
      }
    }, [er2, el2, en2, ea2, ed2, B2, ee2, et2, ex2, eS2, eA2, em2, Y2, eG2, eY2, H2, J2]);
    return (0, t.jsx)(t.Fragment, { children: (0, t.jsxs)(u.n, { isOpen: e10, onClose: H2, size: "2xl", scrollBehavior: "inside", returnFocusOnClose: false, children: [(0, t.jsx)(y.f, { "data-bug-report-ignore": true }), (0, t.jsxs)(p.f, { "data-bug-report-ignore": true, children: [(0, t.jsxs)(g.f, { pb: 1, children: [(0, t.jsx)(C.f, { icon: M.iZ }), " [EMPLOYEE ONLY] Feedback and bugs"] }), (0, t.jsx)(f.f, { pt: 0, children: (0, t.jsxs)(x.f, { spacing: 4, children: [(0, t.jsx)(b.f, { fontSize: "sm", color: "gray.500", children: "A real human (or a very determined AI) will read this and try to fix it \u2014 thank you! The more detail you include, the faster the fix lands." }), ee2 && (0, t.jsxs)(h.f, { href: (0, tt.Y)(ee2), isExternal: true, fontSize: "sm", color: "orange.600", fontWeight: "medium", children: [(0, t.jsx)(C.f, { icon: M.Zn }), " View this session's Datadog traces"] }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", mb: 2, children: "What are you submitting?" }), (0, t.jsx)(o.f, { value: en2, onChange: (e11) => eo2(e11.map(String)), children: (0, t.jsx)(l.f, { spacing: 5, children: tn.map((e11) => (0, t.jsx)(n.f, { value: e11, size: "sm", children: e11 }, e11)) }) })] }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", mb: 2, children: "Feedback applies to" }), (0, t.jsx)(o.f, { value: ea2, onChange: (e11) => es2(e11.map(String)), children: (0, t.jsx)(l.f, { spacing: 5, flexWrap: "wrap", children: Q2.map((e11) => (0, t.jsx)(n.f, { value: e11, size: "sm", children: e11 }, e11)) }) })] }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", mb: 2, children: "Title" }), (0, t.jsx)(d.f, { placeholder: "One-line summary", size: "sm", value: er2, onChange: (e11) => ei2(e11.target.value), maxLength: 200, autoFocus: true })] }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", mb: 2, children: G2?.label ?? "What happened?" }), (0, t.jsx)(w.f, { placeholder: G2?.placeholder ?? "1. What were you doing? (e.g. editing slide 3, importing a PPTX)\n2. What did you expect to happen?\n3. What actually happened instead?\n4. Any extra context \u2014 steps to reproduce, frequency, etc.", size: "sm", rows: 5, value: el2, onChange: (e11) => ec2(e11.target.value) })] }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", mb: 2, children: "Annotate the screenshot (circles & arrows are chef\u2019s kiss)" }), (0, t.jsx)(td, { isCapturing: ej2, screenshot: ex2, screenshotError: ew2, aspectRatio: eT2, annotatorRef: Z2, onRemove: () => eb2(null), onSkipCapture: eW2 })] }), eS2 && (0, t.jsxs)(S.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", children: "Editor replay" }), (0, t.jsx)(l.f, { spacing: 2, p: 2, borderWidth: "1px", borderColor: "green.200", borderRadius: "md", bg: "green.50", children: (0, t.jsx)(n.f, { size: "sm", isChecked: eA2, onChange: (e11) => eM2(e11.target.checked), children: (0, t.jsxs)(b.f, { fontSize: "xs", color: "green.800", children: ["Attach up to ", F.Y / 6e4, " minutes of recent editor activity. Text is redacted. Engineers can fetch the replay from the Slack report."] }) }) })] }), eO2, (0, t.jsxs)(r.f, { children: [(0, t.jsxs)(s.f, { align: "center", justify: "space-between", mb: 2, children: [(0, t.jsx)(b.f, { fontSize: "sm", fontWeight: "semibold", children: "Attachments" }), (0, t.jsx)(i.f, { size: "xs", variant: "ghost", leftIcon: (0, t.jsx)(C.f, { icon: A.lA }), onClick: eH2, children: "Add files" })] }), Y2?.map((e11) => (0, t.jsxs)(l.f, { spacing: 2, mb: 2, p: 2, borderWidth: "1px", borderColor: "green.200", borderRadius: "md", bg: "green.50", children: [(0, t.jsx)(b.f, { fontSize: "xs", color: "green.800", fontWeight: "semibold", children: "Attached" }), (0, t.jsx)(b.f, { fontSize: "xs", color: "green.800", noOfLines: 1, children: e11.name }), (0, t.jsx)(h.f, { fontSize: "xs", color: "green.800", textDecoration: "underline", href: e11.url, isExternal: true, children: "open" })] }, e11.url)), (0, t.jsx)(r.f, { onDragEnter: eB2, onDragLeave: eq2, onDragOver: eN2, onDrop: e_2, children: em2.length > 0 ? (0, t.jsxs)(k.b, { spacing: 2, p: 2, borderWidth: "2px", borderStyle: "dashed", borderColor: eL2 ? "blue.400" : "transparent", borderRadius: "lg", bg: eL2 ? "blue.50" : "transparent", transition: "all 0.15s ease", children: [em2.map((e11) => (0, t.jsxs)(k.Z, { position: "relative", children: [e11.isPpt ? (0, t.jsxs)(S.f, { spacing: 1, align: "center", justify: "center", boxSize: "60px", borderWidth: "1px", borderColor: "gray.200", borderRadius: "md", bg: "gray.50", px: 1, opacity: e11.isUploading ? 0.5 : 1, children: [(0, t.jsx)(C.f, { icon: A.lA }), (0, t.jsx)(b.f, { fontSize: "9px", color: "gray.500", isTruncated: true, maxW: "52px", children: e11.name })] }) : (0, t.jsx)(c.f, { src: e11.previewUrl, alt: "Attachment", boxSize: "60px", objectFit: "cover", borderRadius: "md", opacity: e11.isUploading ? 0.5 : 1 }), (0, t.jsx)(a.f, { size: "sm", position: "absolute", top: "-1", insetEnd: "-1", bg: "gray.700", color: "white", borderRadius: "full", onClick: () => eD2(e11.id) })] }, e11.id)), eX2 && (0, t.jsx)(k.Z, { alignItems: "center", h: "60px", children: (0, t.jsx)(ep, { label: "Attaching" }) })] }) : (0, t.jsx)(s.f, { align: "center", justify: "center", h: "64px", borderWidth: "2px", borderStyle: "dashed", borderColor: eL2 ? "blue.400" : "gray.200", borderRadius: "lg", bg: eL2 ? "blue.50" : "gray.50", transition: "all 0.15s ease", cursor: "pointer", onClick: eH2, _hover: { borderColor: "blue.400" }, children: (0, t.jsx)(b.f, { fontSize: "xs", color: eL2 ? "blue.500" : "gray.500", children: eL2 ? "Drop files here" : "Drag & drop images \u2014 or PPTX files if you have import feedback" }) }) })] }), et2 && (0, t.jsx)(n.f, { size: "sm", isChecked: ed2, onChange: (e11) => {
      let t2 = e11.target.checked;
      if (eh2(t2), !t2) return;
      let r2 = (0, R.o)(V2.getState());
      r2 && K2({ variables: { id: r2.id, access: L.LF.View } }).catch(() => {
        eh2(false), J2({ title: "Couldn't enable link sharing for this doc", status: "error", position: "top", duration: 3e3, isClosable: true });
      });
    }, children: "Share this doc (anyone with the link can view) and include the link in the Slack post" })] }) }), (0, t.jsxs)(m.f, { children: [(0, t.jsx)(i.f, { size: "sm", variant: "ghost", onClick: H2, me: 2, children: "Cancel" }), (0, t.jsx)(i.f, { size: "sm", colorScheme: "blue", onClick: eJ2, isLoading: eu2, isDisabled: !er2.trim() && !el2.trim() || eX2 || ej2, children: "Send to Slack" })] })] })] }) });
  }), td = ({ isCapturing: e10, screenshot: n2, screenshotError: o2, aspectRatio: a2, annotatorRef: s2, onRemove: l2, onSkipCapture: c2 }) => e10 ? (0, t.jsxs)(r.f, { children: [(0, t.jsx)(r.f, { h: "36px", "aria-hidden": true }), (0, t.jsxs)(S.f, { spacing: 3, align: "center", justify: "center", w: "100%", maxH: tl, px: 6, borderWidth: "1px", borderColor: "gray.200", borderRadius: "lg", bg: "gray.50", sx: { aspectRatio: `${a2}` }, children: [(0, t.jsx)(ep, { label: "Capturing screenshot" }), (0, t.jsx)(i.f, { size: "xs", variant: "ghost", onClick: c2, children: "Skip screenshot" })] })] }) : o2 || !n2 ? (0, t.jsxs)(S.f, { spacing: 2, align: "center", justify: "center", h: "120px", borderWidth: "1px", borderStyle: "dashed", borderColor: "gray.200", borderRadius: "lg", bg: "gray.50", px: 4, textAlign: "center", children: [(0, t.jsx)(b.f, { fontSize: "sm", color: "gray.500", children: o2 ? `Couldn't capture a screenshot: ${o2}` : "No screenshot automatically attached." }), (0, t.jsx)(b.f, { fontSize: "sm", color: "gray.500", children: "You can still submit an attachment below or describe it as best you can." })] }) : (0, t.jsx)(e8, { ref: s2, screenshotDataUrl: n2.dataUrl, width: n2.width, height: n2.height, maxH: tl, onRemove: l2 }), th = () => window.gammaEditorCore;
  e.s(["AgentFeedbackModal", 0, tc, "ScreenshotPanel", 0, td], 180493);
}, 698849, 213548, 264981, 676019, 936140, (e) => {
  "use strict";
  var t = e.i(175863), r = e.i(524617);
  let i = (e2) => ({ kind: e2 instanceof t.C ? "node" : "text", from: e2.from, to: e2.to });
  class n {
    rows = [];
    head = 0;
    get length() {
      return this.rows.length - this.head;
    }
    at(e2) {
      return this.rows[this.head + e2];
    }
    push(e2) {
      this.rows.push(e2);
    }
    shift() {
      let e2 = this.rows[this.head];
      return this.rows[this.head++] = void 0, this.head >= 1024 && 2 * this.head >= this.rows.length && (this.rows = this.rows.slice(this.head), this.head = 0), e2;
    }
    values() {
      return this.rows.slice(this.head);
    }
  }
  class o {
    live;
    windowMs;
    maxCount;
    path;
    marks;
    transactions;
    geometry;
    anchor;
    selection;
    cutoff;
    gap;
    constructor(e2, t2, r2, o2 = 18e4, a2 = 8e3) {
      if (this.live = r2, this.windowMs = o2, this.maxCount = a2, this.path = new n(), this.marks = new n(), this.transactions = new n(), this.geometry = new n(), this.cutoff = 0, this.gap = false, !Number.isFinite(o2) || o2 <= 0 || !Number.isInteger(a2) || a2 < 1) throw Error("Invalid rolling recorder limits");
      this.anchor = e2.type.schema.nodeFromJSON(e2.toJSON()), this.selection = i(t2);
    }
    addPath(e2) {
      this.path.push(e2), this.trim(e2.t);
    }
    addMark(e2) {
      this.marks.push(e2), this.trim(e2.t);
    }
    addGeometry(e2) {
      this.geometry.push(e2), this.trim(e2.t);
    }
    addTransactions(e2, r2) {
      try {
        for (let n2 of e2) {
          let e3 = n2.selection instanceof t.C ? n2.selection.node.type.name : null;
          this.transactions.push({ t: r2, docChanged: n2.docChanged, steps: n2.steps.map((e4) => e4.toJSON()), stepCount: n2.steps.length, stepKinds: n2.steps.slice(0, 6).map((e4) => e4.constructor.name), selection: `${n2.selection.constructor.name}${e3 ? `:${e3}` : ""}`, selectionAfter: i(n2.selection), meta: Object.keys(n2.meta).slice(0, 8) });
        }
        this.trim(r2);
      } catch {
        this.resetAfterGap(r2);
      }
    }
    resetAfterGap(e2) {
      let t2 = this.live();
      this.anchor = t2.doc.type.schema.nodeFromJSON(t2.doc.toJSON()), this.selection = i(t2.selection), this.path = new n(), this.marks = new n(), this.transactions = new n(), this.cutoff = e2, this.gap = true;
    }
    trim(e2) {
      let t2 = Math.max(this.cutoff, e2 - this.windowMs);
      for (let e3 of [this.path, this.marks, this.transactions, this.geometry]) e3.length > this.maxCount && (t2 = Math.max(t2, e3.at(e3.length - this.maxCount - 1).t + 1e-3));
      try {
        for (; this.transactions.at(0) && this.transactions.at(0).t < t2; ) {
          let e3 = this.transactions.shift();
          for (let t3 of e3.steps) {
            let e4 = r.Z.fromJSON(this.anchor.type.schema, t3).apply(this.anchor);
            if (e4.failed || !e4.doc) throw Error(e4.failed ?? "Missing step result");
            this.anchor = e4.doc;
          }
          this.selection = e3.selectionAfter;
        }
      } catch {
        this.resetAfterGap(e2), t2 = e2;
      }
      for (let e3 of (this.cutoff = t2, [this.path, this.marks])) for (; e3.at(0) && e3.at(0).t < t2; ) e3.shift();
      for (; this.geometry.length > 1 && this.geometry.at(1).t <= t2; ) this.geometry.shift();
    }
    capture(e2) {
      this.trim(e2);
      let t2 = (e3) => ({ ...e3, t: Math.max(0, e3.t - this.cutoff) });
      return { startDoc: this.anchor.toJSON(), startSelection: { ...this.selection }, path: this.path.values().map(t2), marks: this.marks.values().map(t2), transactions: this.transactions.values().map(t2), geometry: this.geometry.values().map(t2), ...this.gap ? { gap: true } : {} };
    }
  }
  e.s(["Y", 0, 18e4, "G", 0, o], 698849);
  var a = e.i(191788), s = e.i(275316);
  let l = (e2) => {
    let t2 = {};
    for (let [r2, i2] of Object.entries(e2)) for (let e3 of i2) t2[e3] = r2;
    return t2;
  }, c = l({ i: "ijl", t: "ftr", z: "cksvxyz", q: "abdeghnopqu", m: "mw" }), d = l({ I: "I", J: "JL", T: "FTZ", X: "ABEKPSVXY", D: "CDHNRU", Q: "GOQ", M: "MW" }), h = /[\u1100-\u115F\u2E80-\u303E\u3041-\u33FF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/, u = /\p{L}/u, f = /\p{Lu}/u, p = /\p{Nd}/u, m = (e2) => {
    let t2 = e2.charCodeAt(0);
    return t2 < 128 ? t2 >= 48 && t2 <= 57 ? "0" : t2 >= 97 && t2 <= 122 ? c[e2] : t2 >= 65 && t2 <= 90 ? d[e2] : e2 : p.test(e2) ? "0" : u.test(e2) ? h.test(e2) ? "\u53E3" : f.test(e2) ? "D" : "q" : e2;
  }, g = (e2) => {
    let t2 = "";
    for (let r2 = 0; r2 < e2.length; r2++) {
      let i2 = e2.charCodeAt(r2);
      if (i2 >= 55296 && i2 <= 56319 && r2 + 1 < e2.length) {
        let i3 = e2.charCodeAt(r2 + 1);
        if (i3 >= 56320 && i3 <= 57343) {
          t2 += "\u{1F7E6}", r2++;
          continue;
        }
      }
      t2 += m(e2[r2]);
    }
    return t2;
  }, y = /* @__PURE__ */ new Set(["id", "docId", "mentionedById", "noteId", "savedMediaId", "loadImageId", "itemId", "interactionId", "workspaceId", "hiddenContributorIds", "key", "type", "source", "variant", "variantKey", "role", "layout", "layoutMode", "cardSize", "layoutTemplateColumns", "layoutTemplateRows", "horizontalAlign", "verticalAlign", "verticalSizing", "verticalRowSize", "gridDirection", "orientation", "spacing", "padding", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "minHeight", "cellStyle", "cellDecor", "cellSize", "fillStyle", "imageAspect", "imageShape", "imagePosition", "shapeSize", "marker", "markerNumbering", "borderRadius", "border", "sizing", "fitType", "fit", "position", "repeat", "effect", "displayStyle", "clickBehavior", "tableStyle", "borders", "width", "height", "thickness", "dimensions", "cardDimensions", "clipType", "clipPath", "clipAspectRatio", "aspectRatio", "size", "mode", "preset", "language", "templateKey", "chartType", "textSize", "dataLabelFormat", "format", "icon", "diagramTextColorType", "unit", "direction", "align", "mimeType", "uploadStatus", "loadImageStatus", "embedFetchStatus", "generateStatus", "aiGenerateStatus", "status", "fontSize", "fontId", "fontFamily", "lineHeight", "font", "headingFont", "bodyFont", "transform", "headingTransform", "color", "textColor", "backgroundColor", "hex", "token", "colorScheme", "headingColor", "bodyColor", "dividerColor", "shapeColors", "fallbackColor", "iconColor", "roundness", "buttonRoundness", "cardShadow", "cardBorder", "cardPadding", "cardFrame", "accentCut", "shapeFill", "shapeShadow", "shapeBorder", "shapeColorScheme", "density", "dividerThickness", "cardTransparency", "divider", "inset", "pageNumberFormat", "defaultStyleId", "imageStyle"]), x = /^(?:#[0-9a-f]{3,8}|var\(--[\w-]+\)|(?:rgba?|hsla?)\([\d\s.,%/]+\)|(?:-?\d*\.?\d+(?:pt|px|em|rem|%|fr|vw|vh|deg|ms|s)\s*)+)$/i, b = /* @__PURE__ */ new Set(["src", "thumbnail", "profileImageUrl", "dataURL", "dataUrl"]), w = /* @__PURE__ */ new Set(["logoUrl", "tempUrl"]), v = "https://cdn.gamma.app/_app_static/icons/v0/image.svg", S = "#cfcfcf", k = ["#d8bcbc", "#dccab3", "#cbd3b5", "#b8d2ca", "#bccbdc", "#c7c1dc", "#d8bfd0", "#c6cbd2"], A = (e2) => {
    let t2 = 2166136261;
    for (let r2 = 0; r2 < e2.length; r2++) t2 = Math.imul(t2 ^ e2.charCodeAt(r2), 16777619);
    return (t2 >>> 0) % k.length;
  }, M = (e2) => {
    let t2 = e2?.meta;
    if (!W(t2)) return null;
    let { width: r2, height: i2 } = t2;
    return "number" == typeof r2 && "number" == typeof i2 && r2 > 0 && i2 > 0 ? `${Math.round(r2)}x${Math.round(i2)}` : null;
  }, C = (e2, t2, r2) => {
    if (e2.startsWith(v)) return e2;
    let i2 = M(t2), n2 = r2.tints.get(e2) ?? A(e2), o2 = `t${n2}${i2 ? `.${i2}` : ""}`;
    return `${v}#${o2}`;
  }, j = `img[src^="${v}"]`, P = (e2, t2) => {
    let r2 = "string" == typeof e2 ? e2 : "", i2 = r2.indexOf(j), n2 = (-1 === i2 ? r2 : r2.slice(0, i2)).trimEnd();
    return `${n2}${n2 ? "\n" : ""}${((e3) => {
      let t3 = [`img[src^="${v}"] { object-fit: none !important; object-position: -9999px -9999px !important; background: ${S} !important; }`, `[style*="${v}"] { background-image: none !important; background-color: ${S} !important; }`];
      for (let r3 of (k.forEach((e4, r4) => {
        t3.push(`img[src$="#t${r4}"], img[src*="#t${r4}."] { background: ${e4} !important; }`);
      }), [...new Set(e3)].sort())) {
        let [e4, i3] = r3.split("x");
        t3.push(`img[src$=".${r3}"] { aspect-ratio: ${e4} / ${i3} !important; }`);
      }
      return t3.join("\n");
    })(t2)}`;
  }, $ = (e2, t2) => {
    if (Array.isArray(e2)) {
      for (let r2 of e2) $(r2, t2);
      return;
    }
    if (W(e2)) {
      if ("string" == typeof e2.src) {
        let r2 = M(e2);
        r2 && t2.add(r2);
      }
      for (let r2 of Object.values(e2)) $(r2, t2);
    }
  }, T = /\b(width|height|viewBox)\s*=\s*(["'])([\d.\s-]+(?:px|pt|%)?)\2/g, F = { aspects: /* @__PURE__ */ new Set(), identifiers: /* @__PURE__ */ new Map(), tints: /* @__PURE__ */ new Map() }, E = (e2, t2) => t2.identifiers.get(e2) ?? g(e2), R = (e2, t2, r2) => {
    if ("string" == typeof e2) {
      if ("class" === t2) for (let t3 of e2.split(/\s+/)) t3 && r2.add(t3);
      return;
    }
    if (Array.isArray(e2)) {
      for (let i2 of e2) R(i2, t2, r2);
      return;
    }
    if (W(e2)) {
      if ("chartData" === t2 && W(e2.data)) {
        let { columns: t3, rows: i2 } = e2.data;
        if (Array.isArray(t3)) for (let e3 of t3) W(e3) && "string" == typeof e3.key && r2.add(e3.key);
        if (Array.isArray(i2)) {
          for (let e3 of i2) if (W(e3)) for (let t4 of Object.keys(e3)) r2.add(t4);
        }
      }
      for (let [t3, i2] of Object.entries(e2)) R(i2, t3, r2);
    }
  }, L = /^https?:\/\/(?:cdn(?:-staging)?\.gamma\.app|fonts\.googleapis\.com|fonts\.gstatic\.com)\//i, U = /* @__PURE__ */ new Set(["font-family", "font", "src"]), z = (e2, t2 = F) => {
    let r2 = "", i2 = "", n2 = false, o2 = "", a2 = 0, s2 = () => {
      r2 += i2.replace(/\.([A-Za-z_][\w-]*)/g, (e3, r3) => `.${E(r3, t2)}`), i2 = "";
    }, l2 = (e3) => {
      n2 ? r2 += e3 : i2 += e3;
    }, c2 = (e3) => {
      n2 || s2(), r2 += e3;
    }, d2 = () => {
      n2 = false, o2 = "";
    }, h2 = (e3) => L.test(e3) && ("src" === o2 || /@import\s*$/i.test(i2));
    for (; a2 < e2.length; ) {
      let t3 = e2[a2];
      if ("/" === t3 && "*" === e2[a2 + 1]) {
        let t4 = e2.indexOf("*/", a2 + 2), i3 = -1 === t4 ? e2.length : t4;
        s2(), r2 += `/*${g(e2.slice(a2 + 2, i3))}${-1 === t4 ? "" : "*/"}`, a2 = -1 === t4 ? e2.length : t4 + 2;
        continue;
      }
      if ('"' === t3 || "'" === t3) {
        let r3 = a2 + 1, s3 = "";
        for (; r3 < e2.length && e2[r3] !== t3; ) {
          if ("\\" === e2[r3] && r3 + 1 < e2.length) {
            s3 += e2[r3] + e2[r3 + 1], r3 += 2;
            continue;
          }
          s3 += e2[r3], r3++;
        }
        let l3 = /@import\s*$/i.test(i2), d3 = (l3 ? L.test(s3) : !n2 || U.has(o2)) ? s3 : l3 ? v : g(s3);
        c2(`${t3}${d3}${r3 < e2.length ? t3 : ""}`), a2 = r3 + 1;
        continue;
      }
      if ("url(" === e2.slice(a2, a2 + 4).toLowerCase()) {
        let t4 = '"' === e2[a2 + 4] || "'" === e2[a2 + 4] ? e2[a2 + 4] : null, r3 = t4 ? e2.indexOf(t4, a2 + 5) : -1, i3 = e2.indexOf(")", -1 === r3 ? a2 + 4 : r3), n3 = -1 === i3 ? e2.length : i3, o3 = e2.slice(a2 + 4, n3).trim(), s3 = o3.replace(/^['"]|['"]$/g, "");
        c2(`url(${h2(s3) ? o3 : v}${-1 === i3 ? "" : ")"}`), a2 = -1 === i3 ? e2.length : i3 + 1;
        continue;
      }
      if (":" === t3 && !n2) {
        let t4 = e2.slice(a2 + 1), l3 = t4.search(/[{;}]/);
        if (-1 === l3 || "{" !== t4[l3]) {
          o2 = (i2.split(/[{;}]/).pop() ?? "").trim().toLowerCase(), s2(), r2 += ":", n2 = true, a2++;
          continue;
        }
      }
      if ("{" === t3) {
        l2("{"), s2(), d2(), a2++;
        continue;
      }
      if (";" === t3 || "}" === t3) {
        l2(t3), "}" === t3 && s2(), d2(), a2++;
        continue;
      }
      l2(t3), a2++;
    }
    return s2(), r2;
  }, W = (e2) => "object" == typeof e2 && null !== e2 && !Array.isArray(e2), I = (e2, t2, r2 = F) => Array.isArray(e2) ? e2.map((e3) => I(e3, t2, r2)) : W(e2) ? "chartData" === t2 ? O(e2, r2) : D(e2, r2) : ((e3, t3, r3) => {
    if ("string" != typeof e3) return e3;
    if (w.has(t3)) return null;
    if (b.has(t3)) return v;
    if ("svg" === t3) {
      let t4 = /<svg\b[^>]*>/i.exec(e3)?.[0] ?? "", r4 = "";
      for (let e4 of t4.matchAll(T)) r4 += ` ${e4[1]}="${e4[3].trim()}"`;
      return `<svg xmlns="http://www.w3.org/2000/svg"${r4}><rect width="100%" height="100%" fill="#c8c8c8"/></svg>`;
    }
    if ("css" === t3) return P(z(e3, r3), r3.aspects);
    if ("customCss" === t3) return z(e3, r3);
    if ("style" === t3) {
      let t4;
      return (t4 = z(`*{${e3}}`, r3)).startsWith("*{") && t4.endsWith("}") ? t4.slice(2, -1) : g(e3);
    }
    if ("class" === t3) return e3.replace(/\S+/g, (e4) => E(e4, r3));
    return y.has(t3) || x.test(e3) ? e3 : g(e3);
  })(e2, t2, r2), D = (e2, t2) => {
    let r2 = {};
    for (let [i2, n2] of Object.entries(e2)) r2[i2] = "src" === i2 && "string" == typeof n2 ? C(n2, e2, t2) : I(n2, i2, t2);
    return r2;
  }, O = (e2, t2) => {
    let r2 = D(e2, t2), i2 = e2.data;
    if (!W(i2)) return r2;
    let n2 = D(i2, t2);
    return Array.isArray(i2.columns) && (n2.columns = i2.columns.map((e3) => {
      let r3 = I(e3, "columns", t2);
      return W(e3) && W(r3) && "string" == typeof e3.key && (r3.key = E(e3.key, t2)), r3;
    })), Array.isArray(i2.rows) && (n2.rows = i2.rows.map((e3) => {
      if (!W(e3)) return I(e3, "rows", t2);
      let r3 = {};
      for (let [i3, n3] of Object.entries(e3)) r3[E(i3, t2)] = I(n3, i3, t2);
      return r3;
    })), r2.data = n2, r2;
  }, H = (e2, t2) => {
    if (!W(e2)) return I(e2, "marks", t2);
    let r2 = {};
    for (let [i2, n2] of Object.entries(e2)) r2[i2] = "type" === i2 ? n2 : "attrs" === i2 && W(n2) ? D(n2, t2) : I(n2, i2, t2);
    return r2;
  }, B = (e2, t2 = F) => {
    if (!W(e2)) return I(e2, "content", t2);
    let r2 = {};
    for (let [i2, n2] of Object.entries(e2)) switch (i2) {
      case "type":
        r2[i2] = n2;
        break;
      case "text":
        r2[i2] = "string" == typeof n2 ? g(n2) : n2;
        break;
      case "attrs":
        r2[i2] = W(n2) ? D(n2, t2) : I(n2, i2, t2);
        break;
      case "content":
        r2[i2] = Array.isArray(n2) ? n2.map((e3) => B(e3, t2)) : I(n2, i2, t2);
        break;
      case "marks":
        r2[i2] = Array.isArray(n2) ? n2.map((e3) => H(e3, t2)) : I(n2, i2, t2);
        break;
      default:
        r2[i2] = I(n2, i2, t2);
    }
    return r2;
  }, q = (e2, t2) => {
    if (!W(e2)) return I(e2, "slice", t2);
    let r2 = { ...e2 };
    return Array.isArray(e2.content) && (r2.content = e2.content.map((e3) => B(e3, t2))), r2;
  }, N = (e2) => {
    let t2 = { ...e2 };
    return "string" != typeof e2.key || 1 != [...e2.key].length || e2.mods?.some((e3) => "meta" === e3 || "ctrl" === e3) || (t2.key = g(e2.key)), "string" == typeof e2.text && (t2.text = g(e2.text)), t2;
  }, _ = /* @__PURE__ */ new Set(["mode", "SCHEMA_VERSION"]), X = (e2, t2) => {
    let r2 = B(e2, t2), i2 = ((e3) => {
      if (!W(e3) || !Array.isArray(e3.content)) return null;
      let t3 = e3.content.find((e4) => W(e4) && "document" === e4.type);
      return W(t3) ? t3 : null;
    })(r2);
    if (!i2) return r2;
    let n2 = W(i2.attrs) ? i2.attrs : {};
    return "string" != typeof n2.css && (i2.attrs = { ...n2, css: P(null, t2.aspects) }), r2;
  };
  var G = e.i(367792);
  let Y = (e2, t2) => ({ kind: "gamma-pointer-session", version: 1, input: e2, observation: t2 }), J = (e2) => `pointer-recording-${e2}.json`;
  e.s(["y", 0, J, "M", 0, Y], 213548);
  var V = e.i(82050), K = e.i(418755), Z = e.i(551880);
  let Q = (e2 = document) => {
    let t2 = e2.querySelector(".gml-card") ?? e2.querySelector("[data-card-id]");
    for (; t2; ) {
      let e3 = getComputedStyle(t2);
      if (/(auto|scroll|overlay)/.test(e3.overflowY) && t2.scrollHeight > t2.clientHeight + 4) return t2;
      t2 = t2.parentElement;
    }
    return document.scrollingElement ?? document.documentElement;
  }, ee = (e2) => {
    if (!e2) return null;
    if (e2 === document.scrollingElement || e2 === document.documentElement) return ":root";
    if (e2.id) return `#${e2.id}`;
    let t2 = [...e2.classList].filter((e3) => !e3.startsWith("css-")).slice(0, 3).map((e3) => `.${e3}`).join("");
    return t2 ? `${e2.tagName.toLowerCase()}${t2}` : e2.tagName.toLowerCase();
  }, et = () => {
    try {
      let e2 = (0, K.R)().getState(), t2 = (0, Z.UK)(e2);
      if (!t2?.id) return null;
      let r2 = (e3) => "string" == typeof e3 ? e3 : null, i2 = (e3) => "number" == typeof e3 ? e3 : null;
      return { id: String(t2.id), ...(0, V.J)(e2) ? { source: "file" } : {}, name: r2(t2.name) ?? void 0, workspaceId: r2(t2.workspaceId), headingFont: r2(t2.headingFont), headingFontWeight: i2(t2.headingFontWeight), bodyFont: r2(t2.bodyFont), bodyFontWeight: i2(t2.bodyFontWeight), accentColor: r2(t2.accentColor), logoUrl: r2(t2.logoUrl), config: t2.config ?? null };
    } catch {
      return null;
    }
  }, er = (e2) => {
    let t2 = [];
    return e2.shiftKey && t2.push("shift"), e2.altKey && t2.push("alt"), e2.metaKey && t2.push("meta"), e2.ctrlKey && t2.push("ctrl"), t2.length ? t2 : void 0;
  };
  e.s(["n", 0, Q, "b", 0, er, "$", 0, et, "X", 0, ee], 264981);
  class ei {
    editor;
    options;
    buffer;
    base;
    startedAt;
    frame;
    geometryFrame;
    cleanup;
    scroller;
    pointer;
    constructor(e2, t2 = {}) {
      this.editor = e2, this.options = t2, this.buffer = null, this.base = null, this.startedAt = 0, this.frame = null, this.geometryFrame = null, this.cleanup = [], this.scroller = null, this.pointer = null;
    }
    get recording() {
      return null !== this.buffer;
    }
    time() {
      return performance.now() - this.startedAt;
    }
    arm() {
      if (this.buffer || this.editor.isDestroyed) return;
      this.startedAt = performance.now(), this.buffer = new o(this.editor.state.doc, this.editor.state.selection, () => this.editor.state, this.options.windowMs, this.options.maxCount), this.scroller = Q(this.editor.view.dom);
      let e2 = (/* @__PURE__ */ new Date()).toISOString(), t2 = et();
      this.base = { formatVersion: 2, capabilities: { startDocument: true, startSelection: true, recordedTheme: !!t2, stepLog: true, lightObservation: true }, id: `session-${e2.replace(/[:.]/g, "-")}`, recordedAt: e2, url: window.location.href, docPath: `${window.location.pathname}${window.location.search}`, viewport: { width: window.innerWidth, height: window.innerHeight }, cardId: this.editor.view.dom.querySelector("[data-card-id]")?.getAttribute("data-card-id") ?? null, scrollerSelector: ee(this.scroller), startDoc: null, startSelection: null, theme: t2 };
      let r2 = (e3, t3) => {
        window.addEventListener(e3, t3, { capture: true, passive: true }), this.cleanup.push(() => window.removeEventListener(e3, t3, true));
      }, i2 = (e3) => {
        this.pointer = { x: e3.clientX, y: e3.clientY, buttons: e3.buttons }, null === this.frame && (this.frame = requestAnimationFrame(() => {
          this.frame = null, this.sample();
        }));
      };
      r2("pointermove", i2), r2("pointerdown", (e3) => {
        i2(e3), this.mark({ kind: "down", x: e3.clientX, y: e3.clientY });
      }), r2("pointerup", (e3) => {
        i2(e3), this.mark({ kind: "up", x: e3.clientX, y: e3.clientY });
      }), r2("click", (e3) => this.mark({ kind: "click", x: e3.clientX, y: e3.clientY })), r2("dblclick", (e3) => this.mark({ kind: "dblclick", x: e3.clientX, y: e3.clientY }));
      let n2 = (e3) => e3.target instanceof Node && this.editor.view.dom.contains(e3.target);
      r2("keydown", (e3) => {
        n2(e3) && this.mark({ kind: "key", key: e3.key, mods: er(e3) });
      }), r2("paste", (e3) => {
        n2(e3) && this.mark({ kind: "paste", text: e3.clipboardData?.getData("text/plain")?.slice(0, 4e3) });
      }), r2("scroll", () => {
        this.mark({ kind: "scroll" }), this.sample();
      });
      let a2 = -1 / 0;
      for (let e3 of ["dragstart", "dragover", "drop", "dragend"]) r2(e3, (t3) => {
        if ("dragover" === e3) {
          if (this.time() - a2 < 100) return;
          a2 = this.time();
        }
        this.mark({ kind: e3, x: t3.clientX, y: t3.clientY });
      });
      let s2 = ({ transaction: e3, appendedTransactions: t3 }) => {
        this.buffer?.addTransactions([e3, ...t3], this.time());
      };
      this.editor.on("transaction", s2), this.cleanup.push(() => this.editor.off("transaction", s2));
      let l2 = () => this.disarm();
      if (this.editor.on("destroy", l2), this.cleanup.push(() => this.editor.off("destroy", l2)), false !== this.options.captureGeometry) {
        this.readGeometry(), r2("resize", () => this.geometryChanged());
        let e3 = new MutationObserver(() => this.geometryChanged()), t3 = this.editor.view.dom;
        for (; t3; ) e3.observe(t3, { attributes: true, attributeFilter: ["style"] }), t3 = t3.parentElement;
        for (let t4 of this.editor.view.dom.querySelectorAll(".gml-card__canvas")) {
          let r3 = t4.parentElement;
          for (; r3 && r3 !== this.editor.view.dom; ) e3.observe(r3, { attributes: true, attributeFilter: ["style"] }), r3 = r3.parentElement;
        }
        if (this.cleanup.push(() => e3.disconnect()), "u" > typeof ResizeObserver) {
          let e4 = new ResizeObserver(() => this.geometryChanged());
          e4.observe(this.editor.view.dom), this.cleanup.push(() => e4.disconnect());
        }
      }
    }
    geometryChanged() {
      this.buffer && false !== this.options.captureGeometry && null === this.geometryFrame && (this.geometryFrame = requestAnimationFrame(() => {
        this.geometryFrame = null, this.readGeometry();
      }));
    }
    readGeometry() {
      let e2 = (e3) => {
        let { x: t3, y: r3, width: i2, height: n2 } = e3.getBoundingClientRect();
        return [t3, r3, i2, n2].map(Math.round);
      }, t2 = [...this.editor.view.dom.querySelectorAll(".gml-card__canvas")][0], r2 = { t: this.time(), filmstripOpen: !!document.querySelector('[data-testid="close-filmstrip-button"]')?.getBoundingClientRect().width, zoom: t2 && Number(getComputedStyle(t2).getPropertyValue("--gml-canvas-zoom")) || 1, cardCanvas: t2 ? { index: 0, box: e2(t2) } : null, cellBoxes: [...this.editor.view.dom.querySelectorAll(".gml-grid-cell")].slice(0, 256).map(e2) };
      this.buffer?.addGeometry(r2);
    }
    mark(e2) {
      this.buffer?.addMark({ t: this.time(), ...e2 });
    }
    sample() {
      if (!this.buffer || !this.pointer) return;
      let { x: e2, y: t2, buttons: r2 } = this.pointer, i2 = false !== this.options.captureGeometry ? document.elementFromPoint?.(e2, t2) : null;
      this.buffer.addPath({ t: this.time(), x: e2, y: t2, buttons: r2, scrollTop: this.scroller?.scrollTop ?? window.scrollY, scrollLeft: this.scroller?.scrollLeft ?? window.scrollX, ...i2 ? { elementUnderPointer: `${i2.tagName.toLowerCase()}.${[...i2.classList].filter((e3) => !e3.startsWith("css-")).slice(0, 3).join(".")}` } : {} });
    }
    capture() {
      if (!this.buffer || !this.base) return null;
      let e2 = { ...this.base, ...this.buffer.capture(this.time()) };
      return Y(e2, { complete: true, relaySequence: 0, inputId: e2.id, recordedAt: e2.recordedAt, commit: G.S.GIT_SHA ?? null, source: "hand", frames: [], endDoc: this.editor.state.doc.toJSON(), transactions: [], console: [], manifest: { origin: window.location.origin, userAgent: navigator.userAgent, apiHost: G.S.API_HOST ?? null, viewport: { width: window.innerWidth, height: window.innerHeight }, devicePixelRatio: window.devicePixelRatio } });
    }
    disarm() {
      for (let e2 of this.cleanup.splice(0)) e2();
      null !== this.frame && cancelAnimationFrame(this.frame), null !== this.geometryFrame && cancelAnimationFrame(this.geometryFrame), this.frame = this.geometryFrame = null, this.buffer = null, this.base = null, this.pointer = null, this.scroller = null;
    }
  }
  let en = /* @__PURE__ */ new WeakMap(), eo = [];
  e.s(["L", 0, (e2) => {
    var t2, r2;
    let i2, n2, o2, a2 = en.get(e2)?.capture();
    return a2 ? (o2 = ((e3) => {
      let t3 = /* @__PURE__ */ new Set(), r3 = /* @__PURE__ */ new Set();
      for (let [i3, n3] of [[e3.input.startDoc, "startDoc"], [e3.observation?.endDoc, "endDoc"], [e3.input.transactions ?? [], "transactions"], [e3.input.theme, "theme"]]) $(i3, t3), R(i3, n3, r3);
      return { aspects: t3, identifiers: ((e4) => {
        let t4 = /* @__PURE__ */ new Map(), r4 = /* @__PURE__ */ new Set();
        for (let i3 of [...new Set(e4)].sort()) {
          let e5 = g(i3), n3 = e5;
          for (let t5 = 2; r4.has(n3); t5++) n3 = `${e5}-${t5}`;
          r4.add(n3), t4.set(i3, n3);
        }
        return t4;
      })(r3), tints: ((e4) => {
        let t4 = /* @__PURE__ */ new Map(), r4 = (e5, t5) => {
          if (Array.isArray(e5)) {
            for (let i4 of e5) r4(i4, t5);
            return;
          }
          if (W(e5)) for (let i4 of ("string" != typeof e5.src || e5.src.startsWith(v) || t5.push(e5.src), Object.values(e5))) r4(i4, t5);
        }, i3 = (e5) => {
          let r5 = /* @__PURE__ */ new Set();
          for (let i4 of e5) {
            let e6 = t4.get(i4);
            void 0 !== e6 && r5.add(e6);
          }
          for (let i4 of e5) {
            if (t4.has(i4)) continue;
            let e6 = A(i4);
            for (let t5 = 0; t5 < k.length && r5.has(e6); t5++) e6 = (e6 + 1) % k.length;
            t4.set(i4, e6), r5.add(e6);
          }
        }, n3 = (e5) => {
          if (Array.isArray(e5)) {
            for (let t5 of e5) n3(t5);
            return;
          }
          if (W(e5)) {
            if ("card" === e5.type) {
              let t5 = [];
              r4(e5, t5), i3(t5);
              return;
            }
            if (Array.isArray(e5.content)) n3(e5.content);
            else {
              let t5 = [];
              for (let n4 of (r4(e5, t5), t5)) i3([n4]);
            }
          }
        };
        for (let t5 of e4) n3(t5);
        return t4;
      })([e3.input.startDoc, e3.observation?.endDoc]) };
    })(a2), { ...a2, input: (t2 = a2.input, { ...t2, url: "", docPath: ((e3) => {
      let [t3] = e3.split("#"), r3 = t3.indexOf("?"), i3 = -1 === r3 ? t3 : t3.slice(0, r3), n3 = -1 === r3 ? "" : t3.slice(r3 + 1), o3 = i3.replace(/^(\/docs\/)([^/?#]+)/, (e4, t4, r4) => {
        let i4 = r4.slice(r4.lastIndexOf("-") + 1);
        return `${t4}${i4}`;
      }), a3 = n3.split("&").filter(Boolean).map((e4) => {
        let t4 = e4.split("=")[0];
        return _.has(t4) ? e4 : `${t4}=`;
      });
      return a3.length ? `${o3}?${a3.join("&")}` : o3;
    })(t2.docPath), startDoc: null == t2.startDoc ? t2.startDoc : X(t2.startDoc, o2), theme: ((e3, t3) => {
      if (!e3) return e3;
      let r3 = I(e3, "theme", t3);
      "string" == typeof e3.name && (r3.name = g(e3.name)), r3.logoUrl = null;
      let i3 = e3.fonts;
      return Array.isArray(i3) && (r3.fonts = i3.map((e4) => {
        if (!W(e4)) return I(e4, "fonts", t3);
        let r4 = D(e4, t3);
        return "string" == typeof e4.name && (r4.name = e4.name), "string" == typeof e4.url && (r4.url = L.test(e4.url) ? e4.url : g(e4.url)), r4;
      })), r3;
    })(t2.theme, o2), path: (r2 = t2.path, 0 === o2.identifiers.size ? r2 : r2.map((e3) => {
      if ("string" != typeof e3.elementUnderPointer) return e3;
      let [t3, ...r3] = e3.elementUnderPointer.split(".");
      return r3.some((e4) => o2.identifiers.has(e4)) ? { ...e3, elementUnderPointer: [t3, ...r3.map((e4) => o2.identifiers.get(e4) ?? e4)].join(".") } : e3;
    })), marks: t2.marks.map(N), ...t2.transactions ? { transactions: t2.transactions.map((e3) => ({ ...e3, steps: Array.isArray(e3.steps) ? e3.steps.map((e4) => ((e5, t3 = F) => {
      if (!W(e5)) return I(e5, "steps", t3);
      let r3 = {};
      for (let [i3, n3] of Object.entries(e5)) switch (i3) {
        case "stepType":
        case "attr":
          r3[i3] = n3;
          break;
        case "slice":
          r3[i3] = q(n3, t3);
          break;
        case "mark":
          r3[i3] = H(n3, t3);
          break;
        case "value":
          r3[i3] = I(n3, "string" == typeof e5.attr ? e5.attr : i3, t3);
          break;
        default:
          r3[i3] = I(n3, i3, t3);
      }
      return r3;
    })(e4, o2)) : e3.steps })) } : {} }), observation: (i2 = a2.observation, n2 = o2, { ...i2, frames: [], endDoc: null == i2.endDoc ? i2.endDoc : X(i2.endDoc, n2), console: (i2.console ?? []).map((e3) => ({ ...e3, text: "" })) }) }) : null;
  }, "G", 0, () => eo[eo.length - 1], "o", 0, (e2, { forceArm: t2 = false } = {}) => {
    (0, a.useEffect)(() => {
      if (!e2) return;
      let r2 = new ei(e2);
      en.set(e2, r2), eo.push(e2);
      let i2 = false, n2 = () => {
        i2 || (t2 || s.h.get("editorReplay") ? r2.arm() : r2.disarm());
      }, o2 = s.h.subscribe("editorReplay", n2);
      return n2(), s.h.initializePromise.then(n2), () => {
        i2 = true, o2(), r2.disarm(), en.delete(e2);
        let t3 = eo.lastIndexOf(e2);
        -1 !== t3 && eo.splice(t3, 1);
      };
    }, [e2, t2]);
  }], 676019);
  class ea extends Error {
    reason;
    status;
    code;
    constructor(e2, t2, r2) {
      super(`editor replay upload failed: ${e2}${t2 ? ` (${t2})` : ""}`), this.reason = e2, this.status = t2, this.code = r2, this.name = "EditorReplayUploadError";
    }
  }
  let es = async (e2) => {
    let t2 = new TextEncoder().encode(JSON.stringify(e2)), r2 = new ReadableStream({ start(e3) {
      e3.enqueue(t2), e3.close();
    } }).pipeThrough(new CompressionStream("gzip")).getReader(), i2 = [], n2 = 0;
    for (; ; ) {
      let { done: e3, value: t3 } = await r2.read();
      if (e3) break;
      i2.push(t3), n2 += t3.byteLength;
    }
    let o2 = new Uint8Array(n2), a2 = 0;
    for (let e3 of i2) o2.set(e3, a2), a2 += e3.byteLength;
    return o2;
  }, el = async ({ bundle: e2, docId: t2, notes: r2, expected: i2 }) => {
    let n2, o2, a2 = await es(e2), s2 = new FormData();
    s2.set("bundle", new File([a2], `${J(e2.input.id)}.gz`, { type: "application/gzip" })), s2.set("metadata", JSON.stringify({ docId: t2, notes: r2, expected: i2, buildSha: G.S.GIT_SHA || null, viewport: e2.input.viewport }));
    let l2 = new AbortController(), c2 = window.setTimeout(() => l2.abort(), 6e4);
    try {
      n2 = await fetch(`${G.S.API_HOST}/editor-replay/reports`, { method: "POST", body: s2, credentials: "include", signal: l2.signal });
    } catch {
      throw new ea("network");
    } finally {
      window.clearTimeout(c2);
    }
    if (!n2.ok) {
      let e3;
      try {
        let t3 = await n2.json();
        "string" == typeof t3?.code && (e3 = t3.code);
      } catch {
      }
      throw new ea(((e4) => {
        switch (e4) {
          case 404:
            return "unavailable";
          case 413:
            return "too_large";
          case 429:
            return "rate_limited";
          default:
            return "server";
        }
      })(n2.status), n2.status, e3);
    }
    try {
      o2 = (await n2.json())?.reportId;
    } catch {
      throw new ea("server", n2.status);
    }
    if ("string" != typeof o2 || !o2) throw new ea("server", n2.status);
    return { reportId: o2 };
  };
  e.s(["D", 0, ea, "i", 0, el], 936140);
}]);
