;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "db9a8855-087c-0e17-f021-42e5cd1f0750");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 127663, 246393, 897555, (e) => {
  "use strict";
  let t = "$frame", r = "$content";
  function o(e10, t2, r2 = {}) {
    return { target: e10, effect: "fade", ...t2, params: { ...r2 } };
  }
  function n(e10, t2, r2) {
    let { from: o2 = {}, to: n2 = {} } = r2;
    return { target: e10, effect: "move", ...t2, params: { fromX: o2.x, fromY: o2.y, toX: n2.x, toY: n2.y } };
  }
  function l(e10) {
    return e10.reduce((e11, t2) => Math.max(e11, t2.start + t2.duration), 0);
  }
  let a = (e10) => Math.round(1e3 * e10) / 1e3, i = { linear: (e10) => e10, "out-cubic": (e10) => 1 - Math.pow(1 - e10, 3), "out-expo": (e10) => e10 >= 1 ? 1 : 1 - Math.pow(2, -10 * e10), "in-out-cubic": (e10) => e10 < 0.5 ? 4 * e10 * e10 * e10 : 1 - Math.pow(-2 * e10 + 2, 3) / 2 }, s = (e10, t2, r2) => e10 + (t2 - e10) * r2, u = 0.15, d = 1, c = 0.6, f = 0.3, m = 20, p = 0.4, h = 0.12, g = 0.5, y = 1.2, b = 0.6;
  function v(e10) {
    return Math.min(8, Math.max(2.5, e10.reduce((e11, t2) => e11 + t2.words, 0) / 3 + 1));
  }
  let S = { opacity: 1, tx: 0, ty: 0 }, w = /* @__PURE__ */ new WeakMap();
  var $ = e.i(958964), A = e.i(158417);
  function x(e10, t2) {
    return "static" !== (e10.position || "static") || /flex|grid/.test(t2);
  }
  function k(e10, t2) {
    let r2, o2, n2, l2, a2, i2, s2, u2, d2, c2, f2 = e10.position || "static", m2 = e10.zIndex || "auto", p2 = e10.willChange || "";
    return x(e10, t2) && "auto" !== m2 || "fixed" === f2 || "sticky" === f2 || "isolate" === e10.isolation || 1 > Number(e10.opacity || "1") || !(!(r2 = e10.transform) || "none" === r2) || !(!(o2 = e10.translate) || "none" === o2) || !(!(n2 = e10.scale) || "none" === n2) || !(!(l2 = e10.rotate) || "none" === l2) || !(!(a2 = e10.filter) || "none" === a2) || !(!(i2 = e10.backdropFilter) || "none" === i2) || !(!(s2 = e10.perspective) || "none" === s2) || !(!(u2 = e10.clipPath) || "none" === u2) || !(!(d2 = e10.maskImage) || "none" === d2) || !(!(c2 = e10.webkitMaskImage) || "none" === c2) || "normal" !== (e10.mixBlendMode || "normal") || /paint|layout|strict|content/.test(e10.contain || "") || "preserve-3d" === e10.transformStyle || "auto" === e10.contentVisibility || /transform|translate|scale|rotate|opacity|filter|perspective|clip-path|mask|isolation|mix-blend-mode|z-index/.test(p2);
  }
  function M(e10, t2, r2) {
    let o2 = e10.zIndex || "auto";
    if (x(e10, t2) && "auto" !== o2) return Number(o2);
    let n2 = e10.position || "static";
    return r2 || "static" !== n2 ? 0 : -0.5;
  }
  let _ = (e10) => e10 ? getComputedStyle(e10).display : "";
  function E(e10) {
    for (var t2; e10 && !k(getComputedStyle(t2 = e10), _(t2.parentElement)); ) e10 = e10.parentElement;
    return e10;
  }
  function C(e10, t2) {
    let r2 = t2 ? e10 : e10.parentElement, o2 = getComputedStyle(e10, t2 ?? null), n2 = _(r2), l2 = E(r2), a2 = [{ context: l2, node: e10, pseudo: t2, layer: M(o2, n2, k(o2, n2)) }];
    for (; l2; ) {
      let e11 = E(l2.parentElement);
      a2.unshift({ context: e11, node: l2, layer: M(getComputedStyle(l2), _(l2.parentElement), true) }), l2 = e11;
    }
    return a2;
  }
  let q = (e10) => "::before" === e10 ? -1 : +("::after" === e10);
  function P(e10, t2) {
    for (let r2 = 0; r2 < Math.min(e10.length, t2.length) && e10[r2].context === t2[r2].context; r2++) if (e10[r2].node !== t2[r2].node || e10[r2].pseudo !== t2[r2].pseudo) {
      if (e10[r2].layer !== t2[r2].layer) return e10[r2].layer < t2[r2].layer ? -1 : 1;
      return (function(e11, t3) {
        if (e11.node === t3.node) return Math.sign(q(e11.pseudo) - q(t3.pseudo));
        if (e11.pseudo && e11.node.contains(t3.node)) return q(e11.pseudo);
        if (t3.pseudo && t3.node.contains(e11.node)) return -q(t3.pseudo);
        let r3 = e11.node.compareDocumentPosition(t3.node);
        return r3 & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : r3 & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
      })(e10[r2], t2[r2]);
    }
    return 0;
  }
  function T(e10, t2) {
    let r2 = C(e10);
    for (let o2 of Array.from(t2.querySelectorAll("*"))) if (!(o2 === e10 || e10.contains(o2))) {
      if (!o2.contains(e10) && "static" !== (getComputedStyle(o2).position || "static") && 0 > P(C(o2), r2)) return true;
      for (let e11 of ["::before", "::after"]) if ((function(e12, t3) {
        let r3 = getComputedStyle(e12, t3), o3 = r3.content || "none";
        return "none" !== o3 && "normal" !== o3 && "static" !== (r3.position || "static");
      })(o2, e11) && 0 > P(C(o2, e11), r2)) return true;
    }
    return false;
  }
  let L = ((...e10) => e10.join(", "))(".gml-card__header", ".gml-card__footer", ".gml-card__frame", ".gml-card__overlay", ".gml-card__chrome", ".gml-card__canvas-overlay", ".gml-card__overflow"), N = ((...e10) => e10.join(", "))(".gml-card__header", ".gml-card__footer"), j = ((...e10) => e10.join(", "))(".gml-card__header-rule", ".gml-card__footer-rule"), I = ((...e10) => e10.join(", "))(".gml-card__frame", ".gml-card__overlay"), O = ".gml-card__chrome", F = ".gml-card", z = ((...e10) => e10.join(", "))(".gml-card", ".gml-card__bleed", ".gml-card__canvas", ".gml-card__frame", ".gml-card__overlay"), B = ((...e10) => e10.join(", "))(".gml-card__body > [data-background-image]", ".gml-card__body > .gml-card-grid > [data-background-image]"), R = ".gml-card__body", V = ".gml-card__canvas", H = ((...e10) => e10.join(", "))("[data-has-bg]", "[data-image-backdrop]", "[data-border-sides]", "[data-style]"), W = [".gml-grid-cell__overlay", ".gml-background-overlay", ".gml-grid-cell__content > [data-background-image]"], D = ((...e10) => e10.join(", "))(...W), G = ((...e10) => e10.join(", "))(...W.map((e10) => `:scope > ${e10}`)), X = ".gml-grid-cell__marker", U = ".gml-cell-label", Y = ((...e10) => e10.join(", "))(".gml-bullet-wrapper", ".gml-numbered-wrapper", ".gml-todo-wrapper"), K = "data-role", Q = ["eyebrow", "caption"], J = ((...e10) => e10.join(", "))(".gml-display", ".gml-title"), Z = ((...e10) => e10.join(", "))("h1, h2, h3, h4, h5, h6", J), ee = ((...e10) => e10.join(", "))("p", "blockquote"), et = ".gml-label", er = ((...e10) => e10.join(", "))("img", "picture", "figure", "svg", ".gml-icon"), eo = ".gml-box-frame", en = ".gml-box", el = '.gml-box-frame[data-behind-flow="true"]:not([data-rotated])', ea = ".graphy-chart", ei = "data-graphy-chart-type", es = "data-graphy-orientation", eu = ".graphy-bar", ed = ".graphy-pie-slice", ec = "svg line:not([class])", ef = ".graphy-data-label", em = ((...e10) => e10.join(", "))(".gml-table", ".node-graphic", ".gml-html-block", ".gml-code-block", ".node-chart", ".node-graphyChart", ".node-diagram", ".node-smartDiagram", ".node-drawing", ".node-smartLayout", ".node-embed", ".node-gallery", ".node-video", ".node-toggle", ".node-buttonGroup", ".node-table", ".node-tableOfContents", ".node-contributors", ".node-mediaPlaceholder", "table", "iframe", "video", "canvas"), ep = "gmlHtmlBlockReady", eh = "gmlHtmlBlockClock", eg = "gmlHtmlBlockSeeked", ey = ".gml-html-block__content", eb = ((...e10) => e10.join(", "))(L, ".gml-grid-cell__seam", ".gml-selection-ring", ".gml-grid__editing-rim", ".gml-grid-cell__edge-chrome", ".gml-label-group__controls", "[data-gml-notes]", ".gml-notes", "[data-template-instructions]"), ev = "data-card-id", eS = ["data-card-id", "data-card-scroll-element", "data-animate-value"], ew = "card-present-mode", e$ = "animatable-on-load", eA = "animate-has-animated", ex = "style[data-custom-css-source]";
  e.s(["s", 0, e$, "R", 0, eA, "u", 0, ex, "D", 0, el, "r", 0, en, "M", 0, eo, "t", 0, F, "e", 0, B, "V", 0, z, "_", 0, R, "Z", 0, L, "N", 0, N, "X", 0, j, "Y", 0, O, "z", 0, I, "A", 0, V, "v", 0, D, "g", 0, H, "b", 0, U, "Q", 0, X, "S", 0, ev, "w", 0, eS, "$", 0, er, "x", 0, eu, "O", 0, ea, "F", 0, ei, "P", 0, ef, "T", 0, es, "a", 0, ed, "f", 0, ec, "i", 0, Z, "U", 0, eh, "y", 0, 60, "n", 0, ep, "B", 0, eg, "C", 0, et, "E", 0, Y, "c", 0, em, "d", 0, G, "G", 0, ew, "q", 0, eb, "H", 0, ey, "h", 0, ee, "I", 0, Q, "J", 0, K, "j", 0, J], 246393);
  let ek = /* @__PURE__ */ new Set(["column", "bar", "columnStacked", "barStacked", "pie", "donut"]), eM = /* @__PURE__ */ new Set(["columnStacked", "barStacked"]), e_ = /* @__PURE__ */ new Set(["pie", "donut"]), eE = (e10) => e10 instanceof HTMLElement || e10 instanceof SVGElement, eC = (e10, t2) => window.getComputedStyle(e10, t2 ?? null), eq = /* @__PURE__ */ new Set(["", "none", "transparent", "rgba(0, 0, 0, 0)"]), eP = ["Top", "Right", "Bottom", "Left"];
  function eT(e10) {
    return !eq.has(e10.backgroundColor);
  }
  function eL(e10) {
    return !eq.has(e10.backgroundImage);
  }
  function eN(e10) {
    return eP.some((t2) => parseFloat(e10[`border${t2}Width`] ?? "") > 0 && "none" !== e10[`border${t2}Style`] && "" !== e10[`border${t2}Style`] && !eq.has(e10[`border${t2}Color`] ?? ""));
  }
  function ej(e10) {
    let t2, r2 = e10.content || "none";
    return "none" !== r2 && "normal" !== r2 && "none" !== e10.display && (eT(e10) || eL(e10) || eN(e10) || !(!(t2 = e10.boxShadow) || "none" === t2));
  }
  function eI(e10, t2) {
    let r2, o2, n2 = t2(e10), l2 = [];
    return eT(n2) && l2.push("fill"), eL(n2) && l2.push("image"), eN(n2) && l2.push("border"), (r2 = n2.boxShadow) && "none" !== r2 && l2.push("shadow"), "none" !== (n2.outlineStyle || "none") && parseFloat(n2.outlineWidth || "0") > 0 && l2.push("outline"), (o2 = n2.backdropFilter) && "none" !== o2 && l2.push("backdrop"), (ej(t2(e10, "::before")) || ej(t2(e10, "::after"))) && l2.push("pseudo"), e10.matches(H) && l2.push("marker"), eO(e10).length > 0 && l2.push("layers"), l2;
  }
  function eO(e10) {
    return Array.from(e10.querySelectorAll(G));
  }
  let eF = [em, eo, Y, X, U, et, er].join(", "), ez = `${Z}, ${ee}`, eB = `h1, h2, h3, h4, h5, h6, p, li, img, svg, figure, ${em}`, eR = (e10) => (e10.textContent ?? "").trim().split(/\s+/).filter(Boolean).length;
  function eV(e10, t2) {
    let r2 = t2.split("/").slice(1), o2 = e10;
    for (let e11 of r2) {
      let t3 = o2.children[Number(e11)];
      if (!t3) return null;
      o2 = t3;
    }
    return o2 === e10 ? null : o2 instanceof HTMLElement || o2 instanceof SVGElement ? o2 : null;
  }
  let eH = "video-export-stage", eW = "data-video-export-card", eD = "data-video-export-revealed", eG = "data-video-export-frame-paint", eX = `
.${eH} {
  position: fixed;
  inset: 0;
  z-index: 4;
  background: black;
  overflow: hidden;
}
.${eH} > .video-export-echo {
  position: absolute;
  inset: 0;
  padding: 0;
  margin: 0;
  max-width: none;
}
.${eH} .video-export-echo-wrap {
  display: contents !important;
}
.${eH} [${eW}] {
  position: absolute !important;
  inset: 0 !important;
  transform: none !important;
  transition: none !important;
  overflow: hidden !important;
}
.${eH} [${eW}] *,
.${eH} [${eW}] *::before,
.${eH} [${eW}] *::after {
  transition: none !important;
}
.${eH} [${eW}] *:not(${ey} *),
.${eH} [${eW}] *:not(${ey} *)::before,
.${eH} [${eW}] *:not(${ey} *)::after {
  animation: none !important;
}
.${eH} [${eG}]::before,
.${eH} [${eG}]::after {
  visibility: hidden !important;
}
`;
  function eU(e10, t2) {
    let r2 = Array.from(e10.querySelectorAll(`[${ev}="${t2}"]`));
    return r2.find((e11) => e11.classList.contains(ew)) ?? r2[0] ?? null;
  }
  function eY(e10) {
    return e10.querySelector(V) ?? e10;
  }
  function eK(e10, t2) {
    let r2 = t2;
    for (; r2 && r2 !== e10 && !r2.hasAttribute(eD); ) {
      if (r2.style?.visibility === "hidden") return false;
      r2 = r2.parentElement;
    }
    return true;
  }
  function eQ(e10, t2) {
    for (let r2 of (e10.style.visibility = t2 ? "" : "hidden", Array.from(e10.querySelectorAll(`[${eD}]`)))) r2.style.visibility = t2 ? "visible" : "";
  }
  function eJ(e10, t2 = e4) {
    let r2 = [eZ(e10)], o2 = e10.querySelector(F);
    for (let t3 of (o2?.dataset.fill && r2.push(`fill:${o2.dataset.fill}`), Array.from(e10.querySelectorAll(z)))) r2.push(`${eZ(t3)}|${e0(t3)}`);
    let n2 = e8(e10, t2);
    for (let e11 of n2.paint) r2.push(`cell:${eZ(e11)}|${e0(e11)}`);
    for (let e11 of n2.layers) r2.push(`layer:${eZ(e11)}|${e2(e11)}`);
    for (let t3 of Array.from(e10.querySelectorAll(N))) if ("absolute" !== getComputedStyle(t3).position) for (let e11 of (r2.push(`chrome:${eZ(t3)}|${e0(t3)}`), Array.from(t3.querySelectorAll(j)))) r2.push(`rule:${e11.className}|${eZ(e11)}|${e0(e11)}|${getComputedStyle(e11).height}`);
    for (let t3 of e3(e10)) r2.push(`image:${e2(t3)}`);
    let l2 = e5(e10)[0];
    return l2 && r2.push(`video:${l2.currentSrc || l2.src}`), r2.join("|");
  }
  function eZ(e10) {
    let t2 = getComputedStyle(e10), r2 = getComputedStyle(e10, "::before"), o2 = getComputedStyle(e10, "::after"), n2 = (e11) => e11.content && "none" !== e11.content ? `${e11.backgroundColor}/${e11.backgroundImage}/${e11.opacity}/${e1(e11)}` : "";
    return [t2.backgroundColor, t2.backgroundImage, t2.opacity, t2.backdropFilter, t2.mixBlendMode, n2(r2), n2(o2)].join("/");
  }
  function e0(e10) {
    let t2 = getComputedStyle(e10);
    return `${e1(t2)}|${t2.boxShadow}`;
  }
  let e1 = (e10) => [e10.borderTop, e10.borderRight, e10.borderBottom, e10.borderLeft].join(",");
  function e2(e10) {
    let t2 = e10.matches("img, video") ? e10 : e10.querySelector("img, video");
    if (!t2) return "";
    let r2 = t2.currentSrc || t2.src || "", o2 = getComputedStyle(t2);
    return `${r2}@${o2.objectPosition}/${o2.objectFit}`;
  }
  function e3(e10) {
    return Array.from(e10.querySelectorAll(B));
  }
  function e5(e10) {
    return Array.from(e10.querySelectorAll("video")).filter((e11) => !e11.closest(R));
  }
  let e6 = (e10) => {
    e10.style.visibility = "visible", e10.setAttribute(eD, "");
  }, e4 = { layers: [], paint: [] };
  function e8(e10, t2, r2 = e10) {
    let o2 = e10.querySelector(R), n2 = eY(e10), l2 = eY(r2), a2 = (e11) => e11.filter((e12) => {
      let t3 = eV(n2, e12);
      return null !== t3 && !(o2?.contains(t3) && T(t3, o2));
    }).map((e12) => eV(l2, e12)).filter((e12) => null !== e12);
    return { layers: a2(t2.layers), paint: a2(t2.paint) };
  }
  function e9(e10, t2) {
    let r2 = Array.from(e10.querySelectorAll(L)), o2 = Array.from(t2.querySelectorAll(L)), n2 = (e11) => r2[e11].matches(N) && "absolute" === getComputedStyle(r2[e11]).position;
    return { overBody: o2.filter((e11, t3) => n2(t3)), other: o2.filter((e11, t3) => !n2(t3)) };
  }
  let e7 = /* @__PURE__ */ new WeakMap();
  function te(e10) {
    return e7.get(e10) ?? "";
  }
  function tt(e10) {
    let t2, r2, o2 = document.createElement("div");
    o2.className = eH;
    let n2 = document.createElement("style");
    n2.textContent = eX, o2.appendChild(n2);
    let l2 = document.createElement("style");
    l2.textContent = Array.from(document.querySelectorAll(ex)).map((e11) => e11.textContent ?? "").filter((e11) => e11.includes(`[${ev}=`)).map((e11) => e11.replaceAll(`[${ev}=`, `[${eW}=`)).join("\n"), o2.appendChild(l2);
    let a2 = document.createElement("div");
    a2.className = `${e10.className} video-export-echo`, a2.setAttribute("style", e10.getAttribute("style") ?? ""), o2.appendChild(a2);
    let i2 = (function(e11, t3) {
      let r3 = [], o3 = e11.querySelector(`[${ev}]`)?.parentElement;
      for (; o3 && o3 !== e11; ) r3.unshift(o3), o3 = o3.parentElement;
      let n3 = t3;
      for (let e12 of r3) {
        let t4 = document.createElement("div");
        t4.className = `${e12.className} video-export-echo-wrap`, t4.setAttribute("style", e12.getAttribute("style") ?? ""), n3.appendChild(t4), n3 = t4;
      }
      return n3;
    })(e10, a2);
    e10.parentElement?.appendChild(o2);
    let s2 = /* @__PURE__ */ new Map(), u2 = (t2 = /* @__PURE__ */ new Map(), r2 = (e11) => {
      let r3 = e11.data;
      if (r3?.type === A.g3) {
        for (let [r4, o3] of t2) if (r4.contentWindow === e11.source) return void r4.contentWindow?.postMessage({ type: A.Cu, html: o3 }, "*");
      }
    }, window.addEventListener("message", r2), { adopt(e11, r3) {
      let o3 = e11.querySelectorAll("iframe"), n3 = r3.querySelectorAll("iframe");
      o3.forEach((e12, r4) => {
        let o4 = n3[r4], l3 = (0, A.oj)(e12);
        o4 && l3 && (t2.set(o4, l3), e7.set(o4, l3));
      });
    }, forget(e11) {
      e11.querySelectorAll("iframe").forEach((e12) => t2.delete(e12));
    }, dispose() {
      window.removeEventListener("message", r2), t2.clear();
    } }), d2 = (e11, t3, r3, o3) => {
      let n3, l3, a3, i3, s3 = e11.cloneNode(true);
      for (let t4 of (n3 = [e11, ...e11.querySelectorAll("[style]")], l3 = [s3, ...s3.querySelectorAll("[style]")], n3.forEach((e12, t5) => {
        let r4 = l3[t5];
        if (!r4 || !/:\s*;/.test(e12.getAttribute("style") ?? "")) return;
        let o4 = getComputedStyle(e12);
        for (let t6 = 0; t6 < e12.style.length; t6++) {
          let n4 = e12.style[t6];
          /^(border|background|outline)/.test(n4) && "" === e12.style.getPropertyValue(n4) && r4.style.setProperty(n4, o4.getPropertyValue(n4));
        }
      }), a3 = e11.querySelectorAll("canvas"), i3 = s3.querySelectorAll("canvas"), a3.forEach((e12, t5) => {
        let r4 = i3[t5];
        if (r4 && 0 !== e12.width && 0 !== e12.height) try {
          r4.getContext("2d")?.drawImage(e12, 0, 0);
        } catch {
        }
      }), u2.adopt(e11, s3), eS)) s3.removeAttribute(t4);
      for (let e12 of (s3.setAttribute(eW, t3), Array.from(s3.classList))) e12.startsWith(ew) && s3.classList.remove(e12);
      for (let e12 of Array.from(s3.querySelectorAll(`[contenteditable], [${ev}], [draggable], .ProseMirror-selectednode`))) e12.removeAttribute("contenteditable"), e12.removeAttribute("draggable"), e12.removeAttribute(ev), e12.classList.remove("ProseMirror-selectednode");
      for (let e12 of Array.from(s3.querySelectorAll(`[class*="${e$}"]`))) for (let t4 of Array.from(e12.classList)) (t4.startsWith(e$) || t4 === eA) && e12.classList.remove(t4);
      for (let e12 of Array.from(s3.querySelectorAll("video"))) e12.muted = true;
      return s3.setAttribute("data-video-export-layer", r3), s3.style.zIndex = String(o3), s3.style.visibility = "hidden", s3;
    };
    return { el: o2, mountCard(t3, r3, o3) {
      let n3 = eU(e10, t3);
      if (!n3) return null;
      let l3 = d2(n3, t3, "background", 1 + r3), a3 = d2(n3, t3, "content", 1e3 + r3);
      !(function(e11, t4, r4, o4) {
        let n4, l4, a4 = (n4 = /* @__PURE__ */ new Set(), (l4 = e11.querySelector(R)) && e3(e11).forEach((e12, t5) => {
          l4.contains(e12) && T(e12, l4) && n4.add(t5);
        }), n4), i3 = [...e9(e11, t4).overBody, ...e9(e11, r4).other];
        for (let e12 of Array.from(t4.querySelectorAll(`${R}, ${O}`))) e12.style.visibility = "hidden";
        for (let e12 of Array.from(r4.querySelectorAll(O))) e12.style.visibility = "hidden";
        for (let e12 of i3) e12.style.visibility = "hidden";
        e3(t4).forEach((e12, t5) => {
          a4.has(t5) ? e12.style.visibility = "hidden" : e6(e12);
        });
        let s3 = e8(e11, o4, t4);
        for (let e12 of s3.paint) for (let t5 of (e6(e12), Array.from(e12.children))) (t5 instanceof HTMLElement || t5 instanceof SVGElement) && (t5.style.visibility = "hidden");
        for (let e12 of s3.layers) e6(e12);
        for (let e12 of (r4.style.background = "transparent", Array.from(r4.querySelectorAll(z)))) e12.style.background = "transparent", e12.style.boxShadow = "none", e12.style.borderColor = "transparent", e12.matches(I) && (e12.style.visibility = "hidden");
        let u4 = e8(e11, o4, r4);
        for (let e12 of u4.paint) e12.setAttribute(eG, ""), e12.style.background = "transparent", e12.style.borderColor = "transparent", e12.style.boxShadow = "none", e12.style.outline = "none", e12.style.backdropFilter = "none";
        for (let e12 of [...e5(r4), ...e3(r4).filter((e13, t5) => !a4.has(t5)), ...u4.layers]) e12.style.visibility = "hidden";
      })(n3, l3, a3, o3), i2.appendChild(l3), i2.appendChild(a3);
      let u3 = { background: l3, content: a3, slide: eY(a3) };
      return s2.set(t3, u3), u3;
    }, unmountCard(e11) {
      let t3 = s2.get(e11);
      t3 && (u2.forget(t3.background), u2.forget(t3.content)), t3?.background.remove(), t3?.content.remove(), s2.delete(e11);
    }, destroy() {
      u2.dispose(), o2.remove(), s2.clear();
    } };
  }
  e.s(["c", 0, eW, "u", 0, tt, "Q", 0, eY, "w", 0, eU, "T", 0, te, "I", 0, eK, "X", 0, eJ, "N", 0, eQ], 897555);
  let tr = "[EXPORT_VIDEO_CLIP_TIMEOUT]", to = 1 / 240, tn = (e10, t2, r2) => new Promise((o2, n2) => {
    let l2 = setTimeout(() => {
      e10.removeEventListener(t2, a2), n2(Error(`${tr} no ${t2} within ${r2}ms for ${tl(e10)}`));
    }, r2), a2 = () => {
      clearTimeout(l2), o2();
    };
    e10.addEventListener(t2, a2, { once: true });
  }), tl = (e10) => e10 instanceof HTMLIFrameElement ? e10.src || (e10.srcdoc ? "srcdoc" : "about:blank") : e10.currentSrc || e10.src, ta = (e10) => new Promise((t2) => {
    let r2 = (e11) => {
      if (e11 <= 0) return t2();
      requestAnimationFrame(() => r2(e11 - 1));
    };
    r2(e10);
  });
  function ti(e10, t2, r2) {
    return !Number.isFinite(t2) || t2 <= 0 ? Math.max(0, e10) : r2 ? (e10 % t2 + t2) % t2 : Math.min(Math.max(0, e10), t2);
  }
  function ts(e10, t2 = () => true, r2 = "seek") {
    let o2 = Array.from(e10.querySelectorAll("video")).filter(t2);
    if ("follow" === r2) {
      var n2 = o2;
      for (let e12 of n2) e12.autoplay = false, e12.pause(), e12.muted = true, e12.preload = "auto", 0 === e12.readyState && e12.load();
      let e11 = (e12) => {
        e12.paused || e12.pause();
      };
      return { render(t3, r3 = true) {
        for (let o3 of n2) {
          if (o3.readyState < 1) continue;
          let n3 = ti(t3, o3.duration, o3.loop);
          if (!r3) {
            e11(o3);
            continue;
          }
          let l3 = tu(o3.currentTime, n3, o3.duration, o3.loop) > 0.35;
          if (!o3.loop && (o3.ended || n3 >= o3.duration - to)) {
            e11(o3), l3 && (o3.currentTime = n3);
            continue;
          }
          let a3 = o3.paused && tu(o3.currentTime, n3, o3.duration, o3.loop) > to;
          (l3 || a3) && (o3.currentTime = n3), o3.paused && Promise.resolve(o3.play()).catch(() => void 0);
        }
      }, freeze() {
        for (let t3 of n2) e11(t3);
      }, async settle() {
        await Promise.all(n2.filter((e12) => e12.readyState < 1).map((e12) => tn(e12, "loadedmetadata", 5e3).catch(() => void 0)));
      } };
    }
    let l2 = /* @__PURE__ */ new Map(), a2 = /* @__PURE__ */ new Set(), i2 = /* @__PURE__ */ new WeakSet();
    for (let e11 of o2) e11.autoplay = false, e11.pause(), e11.muted = true, e11.preload = "auto", e11.readyState >= 2 ? i2.add(e11) : e11.addEventListener("loadeddata", () => i2.add(e11), { once: true }), 0 === e11.readyState && e11.load();
    let s2 = (e11, t3) => {
      if (Math.abs(e11.currentTime - t3) < to) return;
      e11.currentTime = t3;
      let r3 = tn(e11, "seeked", 5e3);
      r3.catch(() => void 0), a2.add(r3);
    };
    return { render(e11) {
      for (let t3 of o2) {
        let r3 = ti(e11, t3.duration, t3.loop);
        t3.readyState >= 1 ? (l2.delete(t3), s2(t3, r3)) : l2.set(t3, r3);
      }
    }, freeze() {
    }, async settle() {
      if (0 === o2.length) return;
      for (let [e12, t3] of Array.from(l2.entries())) e12.readyState < 1 && await tn(e12, "loadedmetadata", 5e3), l2.delete(e12), e12.readyState >= 1 && s2(e12, ti(t3, e12.duration, e12.loop));
      for (let e12 of o2) !i2.has(e12) && e12.readyState < 2 && (await tn(e12, "loadeddata", 5e3), i2.add(e12));
      let e11 = Array.from(a2);
      a2.clear(), await Promise.all(e11), await ta(2);
    } };
  }
  let tu = (e10, t2, r2, o2) => {
    let n2 = Math.abs(e10 - t2);
    return o2 && Number.isFinite(r2) && r2 > 0 ? Math.min(n2, r2 - n2) : n2;
  };
  function td(e10, t2 = () => true, r2 = "seek") {
    let o2, n2 = Array.from(e10.querySelectorAll("iframe")).filter(t2), l2 = (e11) => e11.srcdoc || te(e11), a2 = (e11) => l2(e11).includes(eh), i2 = n2.map((e11) => {
      let t3 = l2(e11).includes(ep) ? new Promise((t4, r3) => {
        let o3 = setTimeout(() => {
          window.removeEventListener("message", n3), r3(Error(`${tr} no ${ep} within 12000ms`));
        }, 12e3), n3 = (r4) => {
          r4.source !== e11.contentWindow || r4.data?.type === ep && (clearTimeout(o3), window.removeEventListener("message", n3), t4());
        };
        window.addEventListener("message", n3);
      }) : tn(e11, "load", 5e3);
      return t3.catch(() => void 0), t3;
    });
    if ("follow" === r2) {
      let e11 = n2.flatMap((e12, t3) => {
        var r3, o3;
        let n3, l3, s3, u2, d2, c2, f2, m2;
        return a2(e12) ? [(r3 = e12, o3 = i2[t3], n3 = false, l3 = null, s3 = null, u2 = false, d2 = false, c2 = () => {
          if (d2 = false, !n3 || !l3 || u2 || !r3.isConnected) return;
          if (l3.playing && s3) {
            let e14 = performance.now();
            (s3.playing ? Math.abs(s3.t + (e14 - s3.at) / 1e3 - l3.t) : 1 / 0) > 0.35 && ((0, $.g)(r3, l3.t), s3 = { t: l3.t, playing: true, at: e14 });
            return;
          }
          if (s3 && !s3.playing && s3.t === l3.t) return;
          let e13 = l3.t;
          u2 = true, (0, $.h)(r3, e13, 5e3).then((t4) => {
            u2 = false, t4 && (s3 = { t: e13, playing: false, at: 0 }), c2();
          });
        }, f2 = () => {
          d2 || (d2 = true, Promise.resolve().then(c2));
        }, m2 = () => {
          n3 = true, c2();
        }, o3.then(m2, m2), { pose(e13, t4) {
          l3 = { t: e13, playing: t4 }, f2();
        }, hold() {
          l3 && (l3 = { t: l3.t, playing: false }, f2());
        } })] : [];
      });
      return { render(t3, r3 = true) {
        for (let o3 of e11) o3.pose(t3, r3);
      }, freeze() {
        for (let t3 of e11) t3.hold();
      }, async settle() {
        0 !== n2.length && (await Promise.all(i2), await ta(2));
      } };
    }
    let s2 = async (e11, t3) => {
      if (!await (0, $.h)(e11, t3, 5e3)) throw Error(`${tr} no ${eg} for t=${t3} within 5000ms`);
    };
    return { render(e11) {
      o2 = Math.round(60 * e11) / 60;
    }, freeze() {
    }, async settle() {
      if (0 !== n2.length) {
        if (await Promise.all(i2), void 0 !== o2) {
          let e11 = o2;
          await Promise.all(n2.filter(a2).map((t3) => s2(t3, e11)));
        }
        await ta(2);
      }
    } };
  }
  function tc(e10, t2 = () => true) {
    let r2 = Array.from(e10.querySelectorAll(ey)).filter((e11) => !e11.closest('.gml-html-block[data-motion="still"]') && t2(e11)), o2 = /* @__PURE__ */ new Set();
    return { render(e11) {
      for (let e12 of r2) for (let t3 of e12.getAnimations({ subtree: true })) t3.timeline === document.timeline && o2.add(t3);
      for (let t3 of o2) {
        if ("idle" === t3.playState) {
          o2.delete(t3);
          continue;
        }
        "paused" !== t3.playState && t3.pause(), t3.currentTime = 1e3 * e11;
      }
    }, settle: () => Promise.resolve(), freeze() {
    } };
  }
  let tf = "[EXPORT_VIDEO_LAYOUT_FAILED]";
  e.s(["f", 0, function(e10, $2, A2 = {}) {
    let { readyFrames: x2 = 180, audio: k2, onStage: M2, clips: _2 } = A2, E2 = tt(e10);
    M2?.(E2);
    let C2 = 0, q2 = false, P2 = null, T2 = null, L2 = new Promise((A3, M3) => {
      let L3 = "", N2 = 0, j2 = 0, I2 = (e11) => {
        T2 = null, E2.destroy(), M3(Error(`${tf} ${e11}`));
      };
      T2 = () => M3(Error(`${tf} disposed`));
      let O2 = () => {
        if (q2) return;
        let t2 = (() => {
          let t3 = [];
          for (let r4 of $2) {
            let o2 = eU(e10, r4);
            if (!o2) return false;
            let n2 = eY(o2).getBoundingClientRect();
            if (n2.width <= 0 || n2.height <= 0) return false;
            t3.push(`${n2.left},${n2.top},${n2.width},${n2.height}`);
          }
          let r3 = t3.join(";");
          return N2 = r3 === L3 ? N2 + 1 : 0, L3 = r3, N2 >= 3;
        })();
        if (!t2 && j2 < x2) {
          j2 += 1, C2 = requestAnimationFrame(O2);
          return;
        }
        let r2 = $2.filter((t3) => {
          let r3 = eU(e10, t3);
          if (!r3) return true;
          let o2 = eY(r3).getBoundingClientRect();
          return o2.width <= 0 || o2.height <= 0;
        });
        if (r2.length > 0) return void I2(`cards never laid out: ${r2.join(", ")}`);
        t2 || console.warn(`[video-export] cards still moving after ${x2} frames; planning anyway`);
        try {
          A3(F2()), T2 = null;
        } catch (e11) {
          I2(e11 instanceof Error ? e11.message : String(e11));
        }
      }, F2 = () => {
        let A4, x3 = $2.map((t2, r2) => {
          var o2;
          let n2, l2, a2, i2, s2, u2, d2, c2, f2, m2, p2, h2, g2, y2, b2, v2, S2, w2, $3, A5, x4 = eU(e10, t2);
          if (!x4) throw Error(`card ${t2} disappeared`);
          let M5 = eY(x4), _3 = (n2 = (o2 = { cardId: `c${r2 + 1}` }).measure ?? ((e11) => e11.getBoundingClientRect()), l2 = o2.getStyle ?? eC, a2 = o2.anchorOf ?? ((e11) => (e11 instanceof HTMLElement ? e11.offsetParent : null) ?? null), i2 = n2(M5), s2 = [], u2 = { layers: [], paint: [] }, d2 = (e11) => {
            let t3 = n2(e11), r3 = i2.width || 1, o3 = i2.height || 1, l3 = (e12) => Math.round(10 * e12) / 10;
            return { x: l3((t3.left - i2.left) / r3 * 100), y: l3((t3.top - i2.top) / o3 * 100), w: l3(t3.width / r3 * 100), h: l3(t3.height / o3 * 100) };
          }, c2 = (e11) => {
            let t3 = [], r3 = e11;
            for (; r3 && r3 !== M5 && r3.parentElement; ) t3.unshift(Array.prototype.indexOf.call(r3.parentElement.children, r3)), r3 = r3.parentElement;
            return [o2.cardId, ...t3].join("/");
          }, f2 = (e11) => Array.from(e11.children).filter((e12) => {
            let t3;
            return (e12 instanceof HTMLElement || e12 instanceof SVGSVGElement) && !["STYLE", "SCRIPT", "BR"].includes(e12.tagName) && "none" !== (t3 = l2(e12)).display && "hidden" !== t3.visibility && !e12.matches(eb) && !e12.matches(B) && !e12.matches(D);
          }), m2 = (e11, t3, r3, o3 = {}) => {
            let i3 = d2(e11);
            if (i3.w <= 0 || i3.h <= 0) return;
            let u3 = (e11.textContent ?? "").trim(), f3 = (function(e12, t4) {
              let r4 = e12.matches(ea) ? e12 : e12.querySelector(ea);
              if (!r4 || e12.querySelectorAll(ea).length > 1) return null;
              let o4 = r4.getAttribute(ei) ?? "";
              if (!ek.has(o4)) return null;
              if (e_.has(o4)) return (function(e13, t5, r5) {
                let o5 = Array.from(e13.querySelectorAll(ed)).filter(eE);
                if (o5.length < 2 || o5.length > 24) return null;
                let n4 = Array.from(e13.querySelectorAll(ef)).filter(eE);
                if (n4.length > o5.length) return null;
                let l4 = o5.map(r5);
                if (l4.some((e14) => e14.width <= 0 || e14.height <= 0)) return null;
                let a4 = Math.min(...l4.map((e14) => e14.left)), i5 = Math.min(...l4.map((e14) => e14.top)), s4 = Math.max(...l4.map((e14) => e14.left + e14.width)), u5 = Math.max(...l4.map((e14) => e14.top + e14.height)), d4 = (a4 + s4) / 2, c4 = (i5 + u5) / 2, f5 = (e14) => Math.atan2(e14.top + e14.height / 2 - c4, e14.left + e14.width / 2 - d4), m3 = l4.map(f5), p3 = n4.map((e14) => f5(r5(e14))), h3 = p3.flatMap((e14, t6) => m3.map((e15, r6) => {
                  let o6;
                  return { li: t6, si: r6, d: Math.min(o6 = Math.abs(p3[t6] - m3[r6]) % (2 * Math.PI), 2 * Math.PI - o6) };
                })).sort((e14, t6) => e14.d - t6.d), g3 = /* @__PURE__ */ new Map(), y3 = /* @__PURE__ */ new Set();
                for (let { li: e14, si: t6 } of h3) y3.has(e14) || g3.has(t6) || (y3.add(e14), g3.set(t6, n4[e14]));
                return y3.size !== n4.length ? null : { type: t5, steps: o5.map((e14, t6) => {
                  let r6 = g3.get(t6);
                  return { parts: [e14], labels: r6 ? [r6] : [] };
                }) };
              })(r4, o4, t4);
              let n3 = Array.from(r4.querySelectorAll(eu)).filter(eE);
              if (n3.length < 2 || n3.length > 24) return null;
              let l3 = Array.from(r4.querySelectorAll(ef)).filter(eE), a3 = eM.has(o4);
              if (a3 ? l3.length > n3.length : 0 !== l3.length && l3.length !== n3.length) return null;
              let i4 = n3.map((e13) => ({ bar: e13, box: t4(e13) }));
              if (i4.some(({ box: e13 }) => e13.width <= 0 || e13.height <= 0)) return null;
              let s3 = "horizontal" === r4.getAttribute(es), u4 = (e13) => s3 ? [e13.top, e13.height] : [e13.left, e13.width];
              i4.sort((e13, t5) => u4(e13.box)[0] - u4(t5.box)[0]);
              let d3 = [];
              for (let { bar: e13, box: t5 } of i4) {
                let [r5, o5] = u4(t5), n4 = d3[d3.length - 1];
                if (n4 && 1 > Math.abs(n4.start - r5)) {
                  if (!a3) return null;
                  n4.bars.push(e13);
                } else d3.push({ start: r5, size: o5, bars: [e13] });
              }
              if (d3.length < 2) return null;
              if (a3) for (let e13 of Array.from(r4.querySelectorAll(ec))) {
                if (!eE(e13)) continue;
                let [r5, o5] = u4(t4(e13)), n4 = d3.find((e14) => 1 > Math.abs(e14.start - r5) && 1 > Math.abs(e14.size - o5));
                n4?.bars.push(e13);
              }
              let c3 = [], f4 = /* @__PURE__ */ new Set();
              for (let e13 of d3) {
                let r5 = l3.filter((r6) => {
                  if (f4.has(r6)) return false;
                  let [o5, n4] = u4(t4(r6)), l4 = o5 + n4 / 2;
                  return l4 >= e13.start && l4 <= e13.start + e13.size;
                });
                if (!a3 && l3.length > 0 && 1 !== r5.length) return null;
                for (let e14 of r5) f4.add(e14);
                c3.push({ parts: e13.bars, labels: r5 });
              }
              return f4.size !== l3.length ? null : { type: o4, steps: c3 };
            })(e11, n2);
            s2.push({ id: c2(e11), el: e11, kind: t3, role: ((e12, t4) => {
              if (e12.matches(J)) return "title";
              let r4 = e12.getAttribute(K);
              return r4 && Q.includes(r4) ? r4 : "heading" !== t4 || s2.some((e13) => "title" === e13.role) ? "body" : "title";
            })(e11, t3), rect: i3, words: eR(e11), text: u3 ? u3.slice(0, 40) : void 0, ...Array.from(e11.querySelectorAll("*")).some((t4) => {
              let r4 = l2(t4).position;
              if ("absolute" !== r4 && "fixed" !== r4) return false;
              let o4 = a2(t4);
              return null !== o4 && !e11.contains(o4);
            }) ? { fadeOnly: true } : {}, ...f3 ? { steps: f3.steps.map((e12) => ({ parts: e12.parts.map(c2), labels: e12.labels.map(c2) })) } : {}, reason: r3, ...o3 });
          }, p2 = "rtl" === l2(M5).direction ? -1 : 1, h2 = (e11) => e11.map((e12) => ({ el: e12, rect: d2(e12) })).sort((e12, t3) => Math.abs(e12.rect.y - t3.rect.y) > 6 ? e12.rect.y - t3.rect.y : p2 * (e12.rect.x - t3.rect.x)).map((e12) => e12.el), g2 = (e11) => {
            for (let t3 of h2(e11)) y2(t3);
          }, y2 = (e11) => {
            let t3;
            if (((e12) => {
              if (e12.matches(em)) return m2(e12, "opaque", "renderer-owned node"), true;
              if (e12.matches(eo)) {
                let t4 = e12.matches(el) ? f2(e12).find((e13) => e13.matches(en)) : void 0;
                return t4 ? m2(t4, v2(t4) ? "figure" : "plate", "box behind flow") : m2(e12, "plate", "positioned box"), true;
              }
              if (e12.matches(Y)) return m2(e12, "item", "list item"), true;
              if (e12.matches(X)) return m2(e12, 0 === eR(e12) ? "decor" : "text", "cell marker"), true;
              if (e12.matches(U)) return m2(e12, 0 === eR(e12) ? "decor" : "text", "cell label"), true;
              if (e12.matches(Z)) return m2(e12, "heading", "heading"), true;
              if (e12.matches(ee)) return m2(e12, "text", "text block"), true;
              if (e12.matches(et)) return m2(e12, "text", "label"), true;
              if (e12.matches("ul, ol")) {
                for (let t4 of f2(e12).filter((e13) => "LI" === e13.tagName)) m2(t4, "item", "list item");
                return true;
              }
              return !!e12.matches(er) && (m2(e12, "figure", "figure or icon"), true);
            })(e11)) return;
            let r3 = eI(e11, l2), o3 = e11 === M5 || (t3 = d2(e11)).w * t3.h >= 8100, n3 = A5(e11, f2(e11), r3, o3);
            0 === n3.length ? b2(e11, r3) : ((e12, t4, r4, o4) => {
              if (0 === r4.length || e12 === M5) return false;
              if (o4) return u2.paint.push(c2(e12)), u2.layers.push(...eO(e12).map(c2)), g2(t4), true;
              let n4 = r4.filter((e13) => "marker" !== e13);
              if (n4.length > 0 && n4.every((e13) => "border" === e13) && e12.querySelectorAll(ez).length >= 2) return g2(t4), true;
              let l3 = `painted (${r4.join(", ")})`;
              return v2(e12) ? m2(e12, "figure", l3) : m2(e12, 0 === eR(e12) ? "decor" : "plate", l3), true;
            })(e11, n3, r3, o3) || (1 === n3.length && e11 !== M5 ? y2(n3[0]) : ((e12) => {
              let t4 = $3(e12);
              if (!t4) return false;
              let r4 = `${c2(t4[0])}+tiles`;
              for (let e13 of h2(t4)) m2(e13, "tile", `peer of ${t4.length}`, { tiles: r4 });
              return true;
            })(n3) || g2(n3));
          }, b2 = (e11, t3) => {
            e11 !== M5 && (t3.length > 0 ? m2(e11, "decor", "painted, no content") : eR(e11) > 0 && m2(e11, "text", "text leaf"));
          }, v2 = (e11) => null !== e11.querySelector("img, svg") && null === e11.querySelector(`${ez}, li`), S2 = (e11) => {
            let t3 = e11;
            for (; ; ) {
              if (eI(t3, l2).length > 0) return t3;
              let e12 = f2(t3);
              if (1 !== e12.length || t3.matches(ez)) return t3;
              t3 = e12[0];
            }
          }, w2 = (e11) => {
            let t3 = /* @__PURE__ */ new Set();
            for (let r3 of Array.from(e11.querySelectorAll(eB))) {
              let e12 = r3.tagName;
              t3.add(/^H\d$/.test(e12) ? "h" : "P" === e12 ? "p" : "LI" === e12 ? "li" : "svg" === e12 ? "icon" : r3.matches("img, figure") ? "img" : "chart");
            }
            return Array.from(t3).sort().join("");
          }, $3 = (e11) => {
            if (e11.length < 2) return null;
            let t3 = e11.map(S2), r3 = t3.map(w2);
            if (!r3[0] || r3.some((e12) => e12 !== r3[0]) || t3.some((e12) => eR(e12) > 40)) return null;
            let o3 = t3.map((e12) => {
              let t4 = d2(e12);
              return t4.w * t4.h;
            }), n3 = [...o3].sort((e12, t4) => e12 - t4)[Math.floor(o3.length / 2)];
            return o3.every((e12) => e12 <= 2 * n3 && 2 * e12 >= n3) ? t3 : null;
          }, A5 = (e11, t3, r3, o3) => {
            let a3 = n2(e11), i3 = a3.width * a3.height, s3 = t3.filter((e12) => {
              let t4 = l2(e12);
              if ("absolute" !== t4.position && "fixed" !== t4.position || (e12.textContent ?? "").trim() || e12.matches(eF) || null !== e12.querySelector("img, svg, video")) return false;
              let r4 = n2(e12), o4 = Math.max(0, Math.min(r4.left + r4.width, a3.left + a3.width) - Math.max(r4.left, a3.left)), s4 = Math.max(0, Math.min(r4.top + r4.height, a3.top + a3.height) - Math.max(r4.top, a3.top));
              return i3 > 0 && o4 * s4 / i3 > 0.85;
            });
            return 0 === s3.length || s3.length === t3.length ? t3 : (o3 ? u2.layers.push(...s3.map(c2)) : r3.push("backdrop"), t3.filter((e12) => !s3.includes(e12)));
          }, y2(M5), { units: s2, ground: u2 }), E3 = (function(e11, t3, r3 = eC) {
            let o3 = [...t3.units.map((e12) => e12.el), ...t3.ground.layers.map((t4) => eV(e11, t4)).filter((e12) => null !== e12)];
            return Array.from(e11.querySelectorAll("*")).filter((e12) => !(!Array.from(e12.childNodes).some((e13) => e13.nodeType === Node.TEXT_NODE && (e13.textContent ?? "").trim()) && !e12.matches("img, svg, video, canvas") || e12.closest(`${eb}, ${B}, ${D}`)) && "none" !== r3(e12).display && "hidden" !== r3(e12).visibility && !o3.some((t4) => t4 === e12 || t4.contains(e12)));
          })(M5, _3);
          return E3.length > 0 && console.warn(`[video-export] ${t2}: ${E3.length} element(s) not covered by any unit`, E3.map((e11) => `${e11.tagName.toLowerCase()}.${e11.className}`)), { id: t2, ..._3, background: eJ(x4, _3.ground), ...k2?.[t2] ? { audio: k2[t2] } : {} };
        }), M4 = (A4 = 0, x3.map((e11, i2) => {
          let s2 = x3[i2 - 1], { plan: S2, settled: w2 } = (function(e12, { backgroundIn: i3, last: s3, audio: S3 }) {
            let w3 = d * c, $4 = e12.flatMap((e13, t2) => {
              var r2, l2;
              let i4 = { start: t2 * u, duration: d, easing: "out-expo" };
              return [...e13.fadeOnly ? [o(e13.id, i4, { from: 0, to: 1 })] : (r2 = e13.id, l2 = m, [o(r2, i4, { from: 0, to: 1 }), n(r2, i4, { from: { y: l2 }, to: { y: 0 } })]), ...(function(e14, t3) {
                let r3 = e14.steps;
                if (!r3 || 0 === r3.length) return [];
                let n2 = g * b, l3 = Math.min(h, (y - g - n2) / Math.max(1, r3.length - 1));
                return r3.flatMap((e15, r4) => [...e15.parts.map((e16) => ({ id: e16, delay: 0 })), ...e15.labels.map((e16) => ({ id: e16, delay: n2 }))].map(({ id: e16, delay: n3 }) => o(e16, { start: a(t3 + p + r4 * l3 + n3), duration: g, easing: "out-cubic" }, { from: 0, to: 1 })));
              })(e13, i4.start)];
            }), A5 = i3 ? [o(t, { start: 0, duration: w3 })] : [], x4 = a(l([...$4, ...A5])), k4 = a(x4 + (S3 ? Math.max(v(e12), S3.duration + 0.6) : v(e12))), M5 = s3 ? [] : [...e12].reverse().flatMap((e13, t2) => {
              var r2, l2;
              let a2 = { start: k4 + t2 * u * c, duration: w3, easing: "in-out-cubic" };
              return e13.fadeOnly ? [o(e13.id, a2, { from: 1, to: 0 })] : (r2 = e13.id, l2 = m, [o(r2, a2, { from: 1, to: 0 }), n(r2, a2, { from: { y: 0 }, to: { y: -l2 } })]);
            }), _3 = a(s3 ? k4 : Math.max(k4 + w3, l(M5))), E3 = Math.min(f, k4), C3 = [o(r, { start: 0, duration: E3 })];
            return s3 || C3.push(o(r, { start: _3 - E3, duration: E3 }, { from: 1, to: 0 })), { plan: { duration: _3, tracks: [...A5, ...$4, ...M5, ...C3] }, settled: x4 };
          })(e11.units, { backgroundIn: void 0 !== s2 && s2.background !== e11.background, last: i2 === x3.length - 1, audio: e11.audio }), $3 = Math.max(0, A4), k3 = { start: $3, end: a($3 + S2.duration) };
          return A4 = k3.end - f, { id: e11.id, range: k3, plan: S2, units: e11.units.map(({ id: e12, kind: t2, reason: r2 }) => ({ id: e12, kind: t2, reason: r2 })), ...e11.audio ? { audio: { start: a($3 + w2) } } : {} };
        }));
        return P2 = (function(e11, o2, { clips: n2 = "seek" } = {}) {
          let l2 = Math.max(0, ...e11.map((e12) => e12.range.end)), a2 = /* @__PURE__ */ new Map(), u2 = (e12) => {
            o2.unmountCard(e12), a2.delete(e12);
          }, d2 = (e12, o3, n3) => {
            let l3 = a2.get(e12.id);
            if (!l3) return;
            let { layers: u3, seekers: d3 } = l3;
            for (let l4 of (!(function(e13, t2, r2) {
              let o4 = /* @__PURE__ */ new Map();
              for (let r3 of e13.tracks) {
                let e14 = o4.get(r3.target);
                e14 || (e14 = /* @__PURE__ */ new Map(), o4.set(r3.target, e14));
                let n4 = e14.get(r3.effect);
                (!n4 || (function(e15, t3, r4) {
                  let o5 = r4 >= e15.start;
                  return o5 !== r4 >= t3.start ? o5 : o5 ? e15.start >= t3.start : e15.start < t3.start;
                })(r3, n4, t2)) && e14.set(r3.effect, r3);
              }
              for (let [e14, n4] of o4) {
                let o5 = r2(e14);
                if (!o5) continue;
                let l5 = { ...S };
                for (let e15 of n4.values()) {
                  let r3 = (function(e16, t3) {
                    let { start: r4, duration: o7, easing: n5 = "out-cubic" } = t3;
                    if (o7 <= 0) return +(e16 >= r4);
                    let l6 = (e16 - r4) / o7;
                    return l6 <= 0 ? 0 : l6 >= 1 ? 1 : i[n5](l6);
                  })(t2, e15), { params: o6 } = e15;
                  "fade" === e15.effect ? l5.opacity = s(o6.from ?? 0, o6.to ?? 1, r3) : (l5.tx = s(o6.fromX ?? 0, o6.toX ?? 0, r3), l5.ty = s(o6.fromY ?? 0, o6.toY ?? 0, r3));
                }
                !(function(e15, t3) {
                  let r3 = (function(e16) {
                    let t4 = w.get(e16);
                    if (t4) return t4;
                    let r4 = getComputedStyle(e16), o7 = "" === r4.opacity ? 1 : Number(r4.opacity), n6 = r4.getPropertyValue("translate"), l6 = "none" === n6 || "" === n6 ? [] : n6.split(/\s+/);
                    return t4 = { inline: { opacity: e16.style.getPropertyValue("opacity"), translate: e16.style.getPropertyValue("translate") }, opacity: Number.isFinite(o7) ? o7 : 1, translate: l6.length > 0 ? [l6[0], l6[1] ?? "0px"] : null }, w.set(e16, t4), t4;
                  })(e15);
                  e15.style.setProperty("opacity", t3.opacity < 1 ? String(r3.opacity * t3.opacity) : r3.inline.opacity);
                  let o6 = 0 !== t3.tx || 0 !== t3.ty, n5 = `${t3.tx}px ${t3.ty}px`;
                  e15.style.setProperty("translate", o6 ? r3.translate ? `calc(${r3.translate[0]} + ${t3.tx}px) calc(${r3.translate[1]} + ${t3.ty}px)` : n5 : r3.inline.translate);
                })(o5, l5);
              }
            })(e12.plan, o3, (e13) => e13 === t ? u3.background : e13 === r ? u3.content : eV(u3.slide, e13)), d3)) l4.render(o3, n3);
            eQ(u3.background, n3), eQ(u3.content, n3);
          }, c2 = 0, f2 = false, m2 = false, p2 = (i2) => {
            c2 = i2, f2 = false, e11.forEach((e12, s2) => {
              let { start: c3, end: f3 } = e12.range, m3 = f3 >= l2 - 1e-6;
              if (!(i2 >= c3 - 0.5 && (m3 || i2 < f3 + 0.3))) {
                a2.has(e12.id) && u2(e12.id);
                return;
              }
              a2.has(e12.id) || ((e13, l3) => {
                let i3 = o2.mountCard(e13.id, l3, e13.ground);
                if (!i3) return console.warn("[video-export] no editor element for card", e13.id);
                !(function(e14, o3) {
                  for (let n3 of new Set(o3)) {
                    if (n3 === t || n3 === r) continue;
                    let o4 = eV(e14, n3);
                    if (!o4) continue;
                    let l4 = getComputedStyle(o4).isolation;
                    l4 && "auto" !== l4 || (o4.style.isolation = "isolate");
                  }
                })(i3.slide, e13.plan.tracks.map((e14) => e14.target));
                let s3 = [ts(i3.background, (e14) => eK(i3.background, e14), n2), ts(i3.content, (e14) => eK(i3.content, e14), n2), td(i3.background, (e14) => eK(i3.background, e14), n2), td(i3.content, (e14) => eK(i3.content, e14), n2), tc(i3.background, (e14) => eK(i3.background, e14)), tc(i3.content, (e14) => eK(i3.content, e14))];
                a2.set(e13.id, { layers: i3, seekers: s3 });
              })(e12, s2), i2 < c3 ? d2(e12, 0, false) : i2 < f3 || m3 ? d2(e12, Math.min(i2 - c3, e12.plan.duration), true) : d2(e12, e12.plan.duration, false);
            });
          }, h2 = async () => {
            await Promise.all(Array.from(a2.values()).flatMap((e12) => e12.seekers.map((e13) => e13.settle())));
          }, g2 = () => {
            for (let e12 of (f2 = true, a2.values())) for (let t2 of e12.seekers) t2.freeze();
          };
          return { duration: l2, seek: p2, remount() {
            let e12 = f2;
            for (let e13 of Array.from(a2.keys())) u2(e13);
            p2(c2), e12 && (g2(), h2().then(() => {
              !m2 && f2 && (p2(c2), g2());
            }));
          }, settle: h2, freeze: g2, dispose() {
            for (let e12 of (m2 = true, Array.from(a2.keys()))) u2(e12);
          } };
        })(M4.map((e11, t2) => ({ ...e11, ground: x3[t2].ground })), E2, { clips: _2 }), { stage: E2, player: P2, planned: M4 };
      };
      C2 = requestAnimationFrame(O2);
    });
    return L2.catch(() => void 0), { ready: L2, dispose() {
      q2 = true, T2?.(), cancelAnimationFrame(C2), P2?.dispose(), E2.destroy();
    } };
  }], 127663);
}]);
