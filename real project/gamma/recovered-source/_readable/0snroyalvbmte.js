;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "d76b5d99-9c4e-7d3d-d564-568b61537502");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 979463, (e) => {
  e.q("/_next/static/immutable/media/pdf.worker.min.121j85hv2_ceu.mjs");
}, 793137, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(613616), r = e.i(641099), o = e.i(887527), a = e.i(654656), s = e.i(358280), l = e.i(191788), d = e.i(842252), c = e.i(320012);
  let u = "560px";
  e.s(["v", 0, ({ selected: e2, onPick: r2, compact: o2 = false, compactBorderColor: a2, children: l2 }) => {
    let d2 = void 0 !== r2, c2 = (0, t.jsxs)(t.Fragment, { children: [l2, d2 && !e2 && (0, t.jsx)(i.f, { position: "absolute", inset: 0, align: "center", justify: "center", borderRadius: "xl", bg: "blackAlpha.300", backdropFilter: "blur(3px)", opacity: 0, transition: "opacity 120ms ease", _groupHover: { opacity: 1 }, _groupFocusVisible: { opacity: 1 }, pointerEvents: "none", children: (0, t.jsx)(n.f, { bg: "white", color: "gray.800", borderRadius: "full", px: 3, py: 1, fontSize: "sm", fontWeight: "semibold", boxShadow: "md", children: (0, t.jsx)(s.O, { id: "wItay1" }) }) })] }), u2 = { position: "relative", p: 3 * !o2, bg: o2 ? "transparent" : "white", borderRadius: "xl", overflow: o2 ? "hidden" : void 0, borderWidth: o2 ? "1px" : "2px", borderStyle: "solid", borderColor: o2 ? a2 ?? "gray.200" : e2 ? "blue.500" : "gray.200", textAlign: "start" };
    return d2 ? (0, t.jsx)(n.f, { ...u2, as: "button", type: "button", onClick: r2, role: "group", cursor: "pointer", _focusVisible: { boxShadow: "outline" }, children: c2 }) : (0, t.jsx)(n.f, { ...u2, children: c2 });
  }, "f", 0, () => (0, t.jsxs)(r.f, { columns: 2, spacing: 6, children: [(0, t.jsx)(o.f, { fontSize: "sm", fontWeight: "semibold", color: "gray.600", maxW: u, children: (0, t.jsx)(s.O, { id: "4n23A1" }) }), (0, t.jsx)(o.f, { fontSize: "sm", fontWeight: "semibold", color: "blue.600", maxW: u, children: (0, t.jsx)(s.O, { id: "hgRIlB" }) })] }), "u", 0, ({ children: e2, largePreviews: i2 = false }) => (0, t.jsx)(n.f, { "data-testid": "comparison-scroll-body", flex: 1, minH: 0, overflowY: "auto", px: i2 ? 4 : 6, py: i2 ? 4 : 8, children: (0, t.jsx)(a.f, { align: "stretch", spacing: 6, maxW: i2 ? "1600px" : "1200px", mx: "auto", children: e2 }) }), "r", 0, ({ dimensionsHint: e2, initiallyVisible: i2, children: r2 }) => {
    let o2 = (0, l.useRef)(i2), { inViewport: a2, ref: s2, dimensions: u2 } = (0, c.f)({ dimensions: e2, initialInViewport: i2 });
    (0, l.useEffect)(() => {
      true === a2 && (o2.current = true);
    }, [a2]);
    let h = u2 && 1 > Math.abs(u2.width - e2.width), f = o2.current && h && u2.height > 0 ? u2 : e2;
    return (0, t.jsx)(n.f, { ref: s2, children: false === a2 ? (0, t.jsx)(d.f, { "data-testid": "comparison-card-placeholder", dimensions: f, disableSpinner: true }) : r2 });
  }]);
}, 549101, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(727961);
  var n = e.i(976154);
  e.i(144786);
  var i = e.i(849187), r = e.i(134264);
  let o = (0, t.createContext)(null);
  e.s(["a", 0, o, "d", 0, (e2) => {
    let a = (0, t.useContext)(o), s = (0, i.S)("htmlFiles"), { file: l } = (0, r.f)(e2 && s && a ? e2 : void 0);
    return l?.contentType === n.xF.Html ? l : void 0;
  }]);
}, 677668, (e) => {
  "use strict";
  var t = e.i(759237), n = e.i(607189), i = e.i(195885);
  let r = /* @__PURE__ */ new Set(["src", "srcSet", "srcset", "url", "tempUrl", "embedUrl", "sourceUrl", "poster", "thumbnail", "embed", "logoUrl", "previewUrl", "customCode", "loadImageParams", "loadImageId", "loadImageStatus", "uploadStatus"]), o = (e2) => Array.isArray(e2) ? e2.map(o) : e2 && "object" == typeof e2 ? Object.fromEntries(Object.entries(e2).filter(([e3]) => !r.has(e3)).map(([e3, r2]) => {
    let a2;
    return [e3, ("css" === e3 || "style" === e3) && "string" == typeof r2 ? ((a2 = t.f.parse((0, i.b)(r2))).walkDecls((e4) => {
      let t2 = false;
      (0, n.default)(e4.value).walk((e5) => {
        "function" !== e5.type || !("url" === e5.value.toLowerCase() && e5.nodes[0]?.value.trim().startsWith("#")) && (e5.value.includes("\\") || ["url", "image-set", "-webkit-image-set"].includes(e5.value.toLowerCase())) && (t2 = true);
      }), t2 && e4.remove();
    }), a2.toString()) : o("meta" === e3 && r2 && "object" == typeof r2 && !Array.isArray(r2) && "icon" in r2 ? Object.fromEntries(Object.entries(r2).filter(([e4]) => "icon" !== e4)) : r2)];
  })) : e2, a = (e2) => "image" === e2.type.name && !!e2.attrs.background && "image.ai-image-card" === e2.attrs.source && "string" == typeof e2.attrs.src && e2.attrs.src.length > 0, s = /* @__PURE__ */ new WeakMap(), l = (e2) => {
    let t2 = s.get(e2);
    if (t2) return t2;
    let n2 = { type: e2.type.name };
    return Object.keys(e2.attrs).length && (n2.attrs = a(e2) ? { ...o(e2.attrs), src: e2.attrs.src } : o(e2.attrs)), e2.isText && (n2.text = e2.text), e2.marks.length && (n2.marks = e2.marks.map((e3) => o(e3.toJSON()))), e2.childCount && (n2.content = [], e2.forEach((e3) => {
      "cardNotes" === e3.type.name || e3.attrs.hidden || n2.content.push(l(e3));
    })), ("video" === n2.type || "embed" === n2.type) && (n2.type = "image", n2.attrs = { ...n2.attrs, source: "image.custom" }), s.set(e2, n2), n2;
  }, d = "generation-placeholder", c = (e2, t2) => {
    let n2;
    return { ...e2, attrs: { ...e2.attrs, layout: "blank", verticalAlign: "center" }, content: [{ type: "heading", attrs: { level: 1, horizontalAlign: "center", class: d }, ...(n2 = t2?.trim()) ? { content: [{ type: "text", text: n2 }] } : {} }] };
  }, u = (e2) => {
    let t2 = "childCount" in e2 ? 1 === e2.childCount ? e2.firstChild : null : e2.content?.length === 1 ? e2.content[0] : void 0;
    if (t2 && "heading" === ("string" == typeof t2.type ? t2.type : t2.type?.name) && t2.attrs?.class === d) return t2;
  };
  e.s(["n", 0, 400, "Z", 0, 280, "C", 0, 680, "w", 0, 0.88, "a", 0, (e2) => {
    let t2 = u(e2);
    if (t2) return ("textContent" in t2 ? t2.textContent : t2.content?.[0] && "text" in t2.content[0] ? t2.content[0].text : void 0)?.trim() ?? "";
  }, "k", 0, (e2, t2, n2) => {
    let i2 = /* @__PURE__ */ new Map(), r2 = [];
    (e2.firstChild?.type.name === "document" ? e2.firstChild : e2).forEach((e3) => {
      "card" !== e3.type.name || e3.attrs.hidden || r2.push(e3.attrs.id);
    });
    for (let e3 = 0; e3 < t2; e3++) i2.set(r2[e3] ?? `generation-pending-${e3 - r2.length}`, n2?.[e3]?.trim() ?? "");
    return i2;
  }, "M", 0, (e2, t2, n2, i2) => {
    let r2 = l(e2), o2 = r2.content?.[0];
    if (!o2) return r2;
    let a2 = (o2.content ?? []).map((e3, t3) => n2 && !n2.has(e3.attrs?.id) ? c(e3, i2?.[t3]) : e3);
    return { ...r2, content: [{ ...o2, content: [...a2, ...Array.from({ length: Math.max(0, t2 - a2.length) }, (e3, t3) => c({ type: "card", attrs: { id: `generation-pending-${t3}` } }, i2?.[a2.length + t3]))] }] };
  }, "P", 0, (e2) => !!u(e2), "Q", 0, (e2) => {
    let t2 = false;
    return e2.forEach((e3) => {
      a(e3) && (t2 = true);
    }), t2;
  }, "W", 0, o]);
}, 320437, (e) => {
  "use strict";
  e.i(795399);
  var t = e.i(811118), n = e.i(653889);
  e.i(727961);
  var i = e.i(976154), r = e.i(275316), o = e.i(264041);
  let a = /\.gml$/i;
  async function s(e2, a2, { maxCards: h } = {}) {
    let f = (await e2.listDir(a2)).entries.map((e3) => e3.name);
    if (!f.includes("gamma.json")) return null;
    let [p, m, g] = await Promise.all([u(e2, `${a2}/gamma.json`), f.includes("theme.json") ? e2.readText(`${a2}/theme.json`).catch(() => void 0) : void 0, f.includes("theme.css") ? e2.readText(`${a2}/theme.css`).catch(() => void 0) : void 0]);
    if (r.h.get("htmlFiles") && p?.contentType === i.xF.Html) return null;
    let v = c(m, g), { gml: b, docSettings: y, docSettingsPath: x } = await d(e2, a2, h);
    if (!b.trim()) throw Error("This deck has no cards on disk.");
    let w = (0, n.f)(y.settings ?? {}), S = (0, t.f)(b), j = (0, o.f)(S, w, { docId: p?.mainPageId ?? a2, docFlags: y.docFlags }), k = f.includes("brand-base.json");
    return { brandBase: k, restyled: k && await l(e2, a2, m), content: j, theme: v, themeCss: g, docSettingsPath: x, title: p?.title ?? a2.split("/").pop() ?? "Deck", cardCount: S.length };
  }
  async function l(e2, t2, n2) {
    if (void 0 === n2 || !globalThis.crypto?.subtle) return false;
    let i2 = await u(e2, `${t2}/brand-base.json`), r2 = i2?.shippedThemeSha256;
    return "string" == typeof r2 && Array.from(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(n2))), (e3) => e3.toString(16).padStart(2, "0")).join("") !== r2;
  }
  async function d(e2, t2, n2) {
    let i2, r2 = `${t2}/pages`, o2 = (await e2.listDir(r2)).entries.filter((e3) => "dir" === e3.type).map((e3) => e3.name).sort(), s2 = {}, l2 = [], d2 = () => !!(s2.settings || s2.docFlags);
    for (let t3 of o2) {
      let o3 = void 0 !== n2 && l2.length >= n2;
      if (o3 && d2()) break;
      let c2 = `${r2}/${t3}`, h = await e2.listDir(c2);
      if (h.entries.some((e3) => "docSettings.json" === e3.name) && !d2() && (s2 = await u(e2, `${c2}/docSettings.json`) ?? {}, i2 = `${c2}/docSettings.json`), !h.entries.some((e3) => "cards" === e3.name && "dir" === e3.type) || o3) continue;
      let f = (await e2.listDir(`${c2}/cards`)).entries.filter((e3) => "file" === e3.type && a.test(e3.name)).map((e3) => e3.name).sort(), p = void 0 === n2 ? f : f.slice(0, n2 - l2.length);
      l2.push(...await Promise.all(p.map((t4) => e2.readText(`${c2}/cards/${t4}`))));
    }
    return { gml: l2.join("\n"), docSettings: s2, docSettingsPath: i2 };
  }
  function c(e2, t2) {
    let n2;
    if (null != e2) {
      try {
        n2 = JSON.parse(e2);
      } catch (e3) {
        console.warn("[downloadedDeck] could not parse theme.json", e3);
        return;
      }
      return !n2.config?.customCss && t2?.trim() && (n2.config = { ...n2.config ?? {}, customCss: t2 }), n2;
    }
  }
  async function u(e2, t2) {
    try {
      return JSON.parse(await e2.readText(t2));
    } catch (e3) {
      console.warn(`[downloadedDeck] could not read ${t2}`, e3);
      return;
    }
  }
  e.s(["F", 0, s, "P", 0, c]);
}, 117952, (e) => {
  "use strict";
  let t = /<meta\b[^>]*>/gi, n = /\bname\s*=\s*["']?viewport["'\s/>]/i, i = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i, r = /<body[\s>]/i, o = /<!--[\s\S]*?(?:-->|$)/g, a = (e2, t2) => {
    let n2 = RegExp(`(?:^|[,;\\s])${t2}\\s*=\\s*(\\d+(?:\\.\\d+)?)`, "i").exec(e2), i2 = n2 ? Number(n2[1]) : 0 / 0;
    return i2 > 0 ? Math.round(i2) : null;
  };
  e.s(["f", 0, function(e2) {
    let s = e2.replace(o, ""), l = s.search(r);
    for (let [e3] of (-1 === l ? s : s.slice(0, l)).matchAll(t)) {
      if (!n.test(e3)) continue;
      let t2 = i.exec(e3), r2 = t2?.[1] ?? t2?.[2] ?? "", o2 = a(r2, "width"), s2 = a(r2, "height");
      return o2 && s2 ? { width: o2, height: s2 } : null;
    }
    return null;
  }]);
}, 487888, (e) => {
  "use strict";
  var t = e.i(191788);
  let n = (0, t.createContext)(null);
  e.s(["W", 0, n, "r", 0, () => (0, t.useContext)(n)?.actionsSlot ?? null, "H", 0, (e2) => {
    let i = (0, t.useContext)(n)?.registerBackInterceptor, r = (0, t.useRef)(e2);
    r.current = e2;
    let o = null !== e2;
    (0, t.useEffect)(() => {
      if (i && o) return i(() => r.current?.()), () => i(null);
    }, [i, o]);
  }, "j", 0, () => (0, t.useContext)(n)?.hideContents ?? false]);
}, 623537, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(892194), r = e.i(879913), o = e.i(707065), a = e.i(24951);
  let s = o.q`
  from { transform: translateX(-100%); }
  to { transform: translateX(250%); }
`;
  e.s(["f", 0, ({ delayS: e2 = 0, children: o2, aspectRatio: l = "16 / 9", contrast: d = false }) => {
    let c = (0, i.W)(d ? "gray.200" : (0, a.u)("surface2"), d ? "gray.700" : "whiteAlpha.100"), u = (0, i.W)(d ? "whiteAlpha.900" : "whiteAlpha.700", d ? "whiteAlpha.300" : "whiteAlpha.100"), h = (0, r.f)();
    return (0, t.jsxs)(n.f, { sx: { aspectRatio: l }, bg: c, borderRadius: "sm", position: "relative", overflow: "hidden", children: [o2, !h && (0, t.jsx)(n.f, { position: "absolute", top: 0, bottom: 0, left: 0, w: "40%", bgGradient: `linear(to-r, transparent 0%, ${u} 50%, transparent 100%)`, animation: `${s} 1.2s linear infinite`, sx: { animationDelay: `${e2}s` } })] });
  }]);
}, 134264, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(185340);
  var n = e.i(727961), i = e.i(510777);
  e.s(["f", 0, (e2, r) => {
    let { data: o, loading: a } = (0, n.BA)({ variables: { id: e2, password: r }, skip: !e2 });
    return { file: (0, t.useMemo)(() => {
      let e3 = o?.currentPage?.file;
      if (e3) return (0, i.F)(e3);
    }, [o?.currentPage?.file]), doc: (0, t.useMemo)(() => {
      let e3 = o?.currentPage?.page;
      if (e3) return { id: e3.id, title: e3.title ?? "", archived: e3.archived ?? false, offline: false, createdTime: new Date(e3.createdTime), updatedTime: new Date(e3.updatedTime ?? e3.createdTime), editedTime: e3.editedTime ? new Date(e3.editedTime) : void 0, publishedTime: e3.publishedTime ? new Date(e3.publishedTime) : void 0, titleEdited: e3.titleEdited ?? false, previewUrl: e3.previewUrl ?? void 0, pageOrder: 0, currentSnapshotId: e3.currentSnapshotId ?? void 0, publishedSnapshotId: e3.publishedSnapshotId ?? void 0 };
    }, [o?.currentPage?.page]), loading: a };
  }]);
}, 314352, 114195, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683);
  e.i(314572);
  var i = e.i(133350), r = e.i(636339), o = e.i(835128), a = e.i(191788), s = e.i(52714), l = e.i(492812), d = e.i(195305), c = e.i(335799), u = e.i(555145);
  e.i(197071);
  var h = e.i(564246), f = e.i(175863), p = e.i(353865), m = e.i(261442), g = e.i(344233), v = e.i(865639), b = e.i(306841), y = e.i(891494), x = e.i(882255), w = e.i(50034), S = e.i(406112), j = e.i(524473), k = e.i(541075), C = e.i(717834), M = e.i(408122), A = e.i(296690);
  let z = () => {
    let e2 = (0, h.f)(), { isOpen: i2, onOpen: r2, onClose: o2 } = (0, S.f)(), [s2, l2] = (0, a.useState)(""), d2 = (0, a.useRef)(null), c2 = ((e3) => {
      let t2 = e3.schema.marks.link;
      if (!t2) return false;
      let { from: n2, $from: i3, empty: r3 } = e3.selection;
      if (r3) return null != t2.isInSet(e3.storedMarks ?? i3.marks());
      let o3 = false;
      return e3.doc.nodesBetween(n2, e3.selection.to, (e4) => {
        t2.isInSet(e4.marks) && (o3 = true);
      }), o3;
    })(e2), f2 = (0, C.f)((e3) => {
      l2(e3.getAttributes("link").href || ""), setTimeout(() => d2.current?.focus(), 50);
    });
    (0, a.useEffect)(() => {
      i2 && f2();
    }, [i2, f2]);
    let p2 = (0, C.f)((e3) => {
      if (s2.trim()) {
        let t2 = s2.match(/^https?:\/\//) ? s2 : `https://${s2}`;
        e3.chain().focus().setLink({ href: t2 }).run();
      }
      o2();
    }), z2 = (0, C.f)((e3) => {
      e3.chain().focus().unsetLink().run(), l2(""), o2();
    });
    return (0, t.jsxs)(b.f, { isOpen: i2, onClose: o2, placement: "bottom", isLazy: true, children: [(0, t.jsx)(w.f, { children: (0, t.jsx)(n.f, { children: (0, t.jsx)(A.B, { icon: j.dl, label: c2 ? M.X._({ id: "_PoNoq" }) : M.X._({ id: "VzGJRl" }), isActive: c2, onClick: r2 }) }) }), (0, t.jsx)(x.f, { w: "280px", onMouseDown: m.E, children: (0, t.jsx)(y.f, { p: 2, children: (0, t.jsxs)(u.f, { spacing: 2, children: [(0, t.jsx)(v.f, { ref: d2, placeholder: M.X._({ id: "88cOh2" }), value: s2, onChange: (e3) => l2(e3.target.value), onKeyDown: (e3) => {
      "Enter" === e3.key && (e3.preventDefault(), p2()), "Escape" === e3.key && o2();
    }, size: "sm" }), c2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(g.f, { icon: (0, t.jsx)(k.f, { icon: j.MR }), "aria-label": M.X._({ id: "x57cJf" }), size: "sm", variant: "ghost", onClick: () => window.open(s2, "_blank", "noopener,noreferrer") }), (0, t.jsx)(g.f, { icon: (0, t.jsx)(k.f, { icon: j._d }), "aria-label": M.X._({ id: "484LKL" }), size: "sm", variant: "ghost", colorScheme: "red", onClick: z2 })] })] }) }) })] });
  };
  var E = e.i(969641), T = e.i(721455), I = e.i(148318), F = e.i(182895), _ = e.i(704273), D = e.i(259658), O = e.i(864860), $ = e.i(887527), N = e.i(127969), X = e.i(559027), R = e.i(932049);
  let P = [{ key: "h1", level: 1, label: () => M.X._({ id: "lXKZGw" }), icon: j.HJ }, { key: "h2", level: 2, label: () => M.X._({ id: "El7NbA" }), icon: j.h1 }, { key: "h3", level: 3, label: () => M.X._({ id: "SFN6dN" }), icon: j.on }, { key: "h4", level: 4, label: () => M.X._({ id: "nJeKmw" }), icon: j.cd }, { key: "paragraph", level: null, label: () => (0, X.f)("paragraph"), icon: j.Rv }], W = () => {
    let e2 = (0, h.f)(), n2 = ((e3) => {
      let t2 = e3.schema.nodes.heading;
      if (!t2) return "paragraph";
      for (let n3 of P) if (n3.level) {
        let { $from: i3 } = e3.selection, r3 = i3.parent;
        if (r3.type === t2 && r3.attrs.level === n3.level) return n3.key;
      }
      return "paragraph";
    })(e2), i2 = (0, R.x)(e2, N.S.Bullet), r2 = (0, R.x)(e2, N.S.Numbered), o2 = P.find((e3) => e3.key === n2) ?? P[0], a2 = (0, C.f)((e3, t2) => {
      let n3 = P.find((e4) => e4.key === t2);
      n3 && (n3.level ? e3.chain().focus().toggleHeading({ level: n3.level }).run() : e3.chain().focus().setParagraph().run());
    }), s2 = (0, C.f)((e3) => {
      e3.commands.toggleListItems({ variant: N.S.Bullet });
    }), l2 = (0, C.f)((e3) => {
      e3.commands.toggleListItems({ variant: N.S.Numbered });
    });
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(T.k, { closeOnSelect: true, isLazy: true, children: [(0, t.jsx)(I.f, { size: "sm", as: E.f, rightIcon: (0, t.jsx)(k.f, { icon: j.dH, transform: "shrink-6" }), variant: "toolbar", pl: 2, children: (0, t.jsxs)(u.f, { spacing: 2, children: [(0, t.jsx)(k.f, { icon: o2.icon, fixedWidth: true }), (0, t.jsx)($.f, { children: o2.label() })] }) }), (0, t.jsx)(_.f, { minW: "160px", children: (0, t.jsx)(D.f, { type: "radio", value: n2, children: P.map((e3) => (0, t.jsx)(F.f, { value: e3.key, onClick: () => a2(e3.key), children: (0, t.jsxs)(u.f, { children: [(0, t.jsx)(k.f, { icon: e3.icon, fixedWidth: true }), (0, t.jsx)($.f, { fontWeight: e3.level ? "bold" : "normal", children: e3.label() }), (0, t.jsx)(O.f, {})] }) }, e3.key)) }) })] }), (0, t.jsx)(g.f, { "aria-label": M.X._({ id: "ijLc3m" }), icon: (0, t.jsx)(k.f, { icon: j.JK }), size: "sm", variant: "toolbar", isActive: i2, minW: "auto", px: 2, onClick: s2 }), (0, t.jsx)(g.f, { "aria-label": M.X._({ id: "M3G9ZD" }), icon: (0, t.jsx)(k.f, { icon: j.vk }), size: "sm", variant: "toolbar", isActive: r2, minW: "auto", px: 2, onClick: l2 })] });
  }, L = ["attachment", "attachmentList"], U = () => {
    let e2 = (0, h.f)();
    return ((e3) => {
      let { selection: t2 } = e3;
      if (t2 instanceof f.C && L.includes(t2.node.type.name)) return true;
      let n2 = false;
      return e3.doc.nodesBetween(t2.from, t2.to, (e4) => (L.includes(e4.type.name) && (n2 = true), !n2)), n2;
    })(e2) || e2.selection instanceof f.C && (0, p.U)(e2.selection.node) ? null : (0, t.jsx)(n.f, { borderRadius: "xl", bg: "white", shadow: "lg", w: "auto", minW: "0px", h: "fit-content", "data-testid": "gen3-formatting-menu", children: (0, t.jsxs)(u.f, { spacing: 3, px: 2, minH: 10, children: [(0, t.jsx)(c.f, { spacing: 1, size: "sm", onMouseDown: m.E, children: (0, t.jsx)(W, {}) }), (0, t.jsx)(c.f, { spacing: 0, size: "sm", onMouseDown: m.E, children: (0, t.jsx)(z, {}) })] }) });
  };
  var B = e.i(723641), H = e.i(70146), q = e.i(423409), K = e.i(78105), G = e.i(457752), V = e.i(578518), J = e.i(263606), Y = e.i(55204), Z = e.i(716544), Q = e.i(771401), ee = e.i(864652), et = e.i(597514), en = e.i(696305), ei = e.i(113957), er = e.i(883838), eo = e.i(755453);
  e.i(838054);
  var ea = e.i(408767), es = e.i(613616), el = e.i(654656), ed = e.i(959022), ec = e.i(432247);
  let eu = () => {
    let e2 = (0, a.useRef)(null);
    return (0, t.jsx)(ed.f, { as: el.f, ref: e2, spacing: 0, align: "stretch", className: "gen3-section", mb: 6, children: (0, t.jsx)(es.f, { bg: "white", _dark: { bg: "gray.800" }, borderWidth: "1px", borderColor: "gray.200", borderRadius: "xl", overflow: "hidden", flexDir: "column", position: "relative", children: (0, t.jsx)(n.f, { sx: { "& > [data-node-view-wrapper].gen3-card": { mx: 2 }, "& > [data-node-view-wrapper].gen3-card:first-of-type": { mt: 2 }, "& > [data-node-view-wrapper].gen3-card:last-of-type": { mb: 2 } }, children: (0, t.jsx)(ec.f, {}) }) }) });
  };
  eu.displayName = "Gen3SectionView";
  var eh = e.i(615505);
  let ef = new f.x({ props: { decorations: ({ doc: e2 }) => {
    let t2 = [], n2 = 0;
    return e2.descendants((e3, i2) => {
      if ("section" === e3.type.name) {
        n2++, t2.push(eh.G.node(i2, i2 + e3.nodeSize, {}, { sectionNumber: n2, isSectionDecoration: true }));
        let r2 = 0;
        e3.descendants((e4, o2) => {
          let a2 = i2 + o2 + 1;
          "sectionTitle" === e4.type.name && t2.push(eh.G.node(a2, a2 + e4.nodeSize, {}, { sectionNumber: n2, isSectionDecoration: true })), "card" === e4.type.name && (r2++, t2.push(eh.G.node(a2, a2 + e4.nodeSize, {}, { cardNumber: r2, sectionNumber: n2, isCardDecoration: true })));
        });
      }
    }), 0 === t2.length ? eh.q.empty : eh.q.create(e2, t2);
  } } }), ep = eo.Node.create({ name: "section", content: "sectionTitle card+", isolating: true, selectable: true, draggable: true, defining: true, parseHTML: () => [{ tag: "chapter" }, { tag: "section" }], renderHTML: ({ HTMLAttributes: e2 }) => ["section", (0, eo.mergeAttributes)(e2), 0], addNodeView: () => (0, ea.f)(eu), addProseMirrorPlugins: () => [ef], addKeyboardShortcuts() {
    return { Tab: () => this.editor.commands.selectNextCardInSection(true), "Shift-Tab": () => this.editor.commands.selectNextCardInSection(false) };
  }, addCommands: () => ({ selectNextCardInSection: (e2) => ({ state: t2, dispatch: n2, commands: i2 }) => {
    if (!n2) return true;
    let { selection: r2 } = t2, o2 = (0, eo.findParentNode)(p.U)(r2);
    if (!o2 || !r2.empty) return false;
    let a2 = t2.doc.resolve(o2.pos), s2 = a2.depth - 1;
    if (s2 < 1) return false;
    let l2 = t2.doc.resolve(a2.before(s2)), d2 = l2.nodeAfter;
    if (!d2 || "section" !== d2.type.name) return false;
    let c2 = a2.index(s2) - 1;
    if (e2) {
      if (c2 + 2 >= d2.childCount) return false;
      i2.selectInsideNodeAtPos(o2.pos + o2.node.nodeSize);
    } else {
      if (0 === c2) return false;
      let e3 = l2.posAtIndex(c2);
      i2.selectInsideNodeAtPos(e3);
    }
    return true;
  } }) });
  var em = e.i(402818), eg = e.i(575084);
  e.i(828525);
  var ev = e.i(896620), eb = e.i(358280), ey = e.i(549950), ex = e.i(899611);
  let ew = (e2) => {
    let i2, { decorations: r2, editor: o2, getPos: s2 } = e2, l2 = (0, a.useRef)(null), d2 = (0, ey.t)(), { sectionNumber: c2 } = (i2 = r2.find((e3) => e3.spec?.isSectionDecoration)) ? i2.spec : { sectionNumber: 0 }, h2 = (0, a.useCallback)(() => {
      let e3 = s2();
      if ("number" != typeof e3) return;
      let t2 = o2.state.doc.resolve(e3), n2 = t2.depth - 1;
      if (n2 < 1) return;
      let i3 = t2.before(n2), r3 = o2.state.doc.nodeAt(i3);
      r3 && o2.chain().deleteRange({ from: i3, to: i3 + r3.nodeSize }).run();
    }, [o2, s2]), f2 = (0, a.useCallback)(() => {
      let e3 = s2();
      if ("number" != typeof e3) return;
      let t2 = o2.state.doc.resolve(e3), n2 = t2.depth - 1;
      if (n2 < 1) return;
      let i3 = t2.before(n2), r3 = o2.state.doc.nodeAt(i3);
      if (!r3) return;
      let a2 = i3 + r3.nodeSize - 1;
      o2.chain().insertContentAt(a2, { type: "card", content: [{ type: "paragraph" }] }).focus(a2 + 2).run();
    }, [o2, s2]), p2 = (0, a.useCallback)((e3) => {
      let t2 = s2();
      if ("number" != typeof t2) return;
      let n2 = o2.state.doc.resolve(t2), i3 = n2.depth - 1;
      if (i3 < 1) return;
      let r3 = n2.before(i3);
      (0, ex.f)(o2, e3.nativeEvent, r3, l2.current ?? void 0);
    }, [o2, s2]), m2 = (0, a.useMemo)(() => ((e3, t2) => {
      let n2 = t2();
      if ("number" != typeof n2) return 0;
      let i3 = e3.state.doc.resolve(n2), r3 = i3.depth - 1;
      if (r3 < 1) return 0;
      let o3 = i3.before(r3), a2 = e3.state.doc.nodeAt(o3);
      if (!a2) return 0;
      let s3 = 0;
      return a2.forEach((e4) => {
        "card" === e4.type.name && s3++;
      }), s3;
    })(o2, s2), [o2, s2, o2.state.doc]);
    return (0, t.jsxs)(ed.f, { as: el.f, ref: l2, bg: "transparent", spacing: 1, align: "stretch", "data-drag-handle": true, role: "group", py: 2, children: [(0, t.jsx)($.f, { fontSize: "xs", color: "gray.500", contentEditable: false, children: (0, t.jsx)(eb.O, { id: "mDb2w6", values: { sectionNumber: c2 } }) }), (0, t.jsxs)(es.f, { align: "center", gap: 2, children: [(0, t.jsx)(ev.f, { label: (0, t.jsx)(eb.O, { id: "M3QW4j" }), placement: "left", children: (0, t.jsx)(n.f, { w: 5, h: 5, borderRadius: "md", display: "flex", alignItems: "center", justifyContent: "center", cursor: "grab", draggable: true, onDragStart: p2, contentEditable: false, color: "gray.400", opacity: 0, _groupHover: { opacity: 1 }, _hover: { bg: "gray.100" }, _active: { cursor: "grabbing" }, flexShrink: 0, transition: "opacity 0.15s", children: (0, t.jsx)(k.f, { icon: eg.SR, fixedWidth: true }) }) }), (0, t.jsx)($.f, { as: "span", fontWeight: "semibold", color: "gray.900", _dark: { color: "gray.100" }, fontSize: "md", flexShrink: 0, children: (0, t.jsx)(ec.f, {}) }), (0, t.jsx)($.f, { fontSize: "sm", color: "gray.500", contentEditable: false, flexShrink: 0, children: "slide" === d2 ? (0, t.jsx)(eb.O, { id: "3buAkA", values: { cardCount: m2 } }) : (0, t.jsx)(eb.O, { id: "J4savJ", values: { cardCount: m2 } }) }), (0, t.jsx)(em.f, { flex: 1, borderColor: "gray.200" }), (0, t.jsxs)(u.f, { spacing: 0, opacity: 0, _groupHover: { opacity: 1 }, transition: "opacity 0.15s", children: [(0, t.jsx)(ev.f, { label: "slide" === d2 ? (0, t.jsx)(eb.O, { id: "lNISTF" }) : (0, t.jsx)(eb.O, { id: "RxFV0G" }), placement: "top", children: (0, t.jsx)(n.f, { as: "button", onClick: f2, w: 6, h: 6, borderRadius: "full", display: "flex", alignItems: "center", justifyContent: "center", color: "gray.500", _hover: { bg: "gray.100" }, "aria-label": "slide" === d2 ? M.X._({ id: "lNISTF" }) : M.X._({ id: "RxFV0G" }), children: (0, t.jsx)(k.f, { icon: eg.$E, size: "sm" }) }) }), (0, t.jsx)(ev.f, { label: (0, t.jsx)(eb.O, { id: "S84eso" }), placement: "top", children: (0, t.jsx)(n.f, { as: "button", onClick: h2, w: 6, h: 6, borderRadius: "full", display: "flex", alignItems: "center", justifyContent: "center", color: "gray.500", _hover: { bg: "gray.100" }, "aria-label": M.X._({ id: "S84eso" }), children: (0, t.jsx)(k.f, { icon: eg.ff, size: "sm" }) }) })] })] })] });
  };
  ew.displayName = "Gen3SectionTitleView";
  let eS = eo.Node.create({ name: "sectionTitle", content: "inline*", isolating: false, defining: true, parseHTML: () => [{ tag: "title" }, { tag: "section-title" }], renderHTML: ({ HTMLAttributes: e2 }) => ["section-title", (0, eo.mergeAttributes)(e2), 0], addNodeView: () => (0, ea.f)(ew), addKeyboardShortcuts() {
    return { Enter: () => {
      let { selection: e2 } = this.editor.state, { $from: t2 } = e2;
      if ("sectionTitle" !== t2.parent.type.name || t2.parentOffset !== t2.parent.content.size) return false;
      let n2 = t2.before(1);
      if (!this.editor.state.doc.nodeAt(n2)) return false;
      let i2 = n2 + 1 + t2.parent.nodeSize;
      return this.editor.chain().insertContentAt(i2, { type: "card", content: [{ type: "paragraph" }] }).focus(i2 + 2).run(), true;
    } };
  } }), ej = (e2) => ({ card: (0, B.f)({ component: (n2) => (0, t.jsx)(ee.f, { ...n2, generator: e2 }), extension: Q.f }), bullet: (0, B.f)({ component: Z.f, extension: Y.f, as: "ul", attrs: ({ node: e3 }) => ({ indent: String(e3.attrs.indent) }) }), numbered: (0, B.f)({ component: er.f, extension: ei.f, as: "ol", attrs: ({ node: e3 }) => ({ indent: String(e3.attrs.indent) }) }), gen3Citation: (0, B.f)({ component: en.f, extension: et.f }), section: (0, B.f)({ component: eu, extension: ep }), sectionTitle: (0, B.f)({ component: ew, extension: eS }), image: (0, B.f)({ component: q.f, extension: H.f }), attachment: (0, B.f)({ component: J.f, extension: K.f, stopEvent: () => true }), attachmentList: (0, B.f)({ component: V.I, extension: G.f, stopEvent: () => true }) });
  e.s(["f", 0, ej], 114195);
  var ek = e.i(495676), eC = e.i(979021), eM = e.i(851427), eA = e.i(418755), ez = e.i(684252);
  let eE = { outline: "none", display: "flex", flexDirection: "column", gap: "0.75rem", "& p, & li": { fontSize: "13px", margin: 0 }, "& h1": { fontSize: "lg", fontWeight: "bold", marginBottom: "0.5em" }, "& h2": { fontSize: "md", fontWeight: "bold", marginTop: "0.75em", marginBottom: "0.25em" }, ".block-bullet, .block-numbered": { margin: 0, textAlign: "start" }, ...Object.fromEntries([...Array(9).keys()].map((e2) => [`ul.block-bullet[indent="${e2}"]`, { li: { listStyle: ["disc", "circle", "square"][e2 % 3], paddingStart: "0.4em", marginStart: `calc(${e2 + 1} * 1.6em - 0.4em)` } }])), ...Object.fromEntries([...Array(9).keys()].map((e2) => [`ol.block-numbered[indent="${e2}"]`, { listStyle: "none", li: { marginStart: `calc(${e2 + 1} * 1.6em)`, position: "relative", _before: { position: "absolute", insetInlineStart: "-1.6em", content: 'attr(data-list-counter) "."' } } }])) };
  function eT({ agent: e2 }) {
    let t2 = (0, a.useRef)(null);
    return (0, o.f)(() => {
      if (t2.current !== e2) {
        t2.current = e2;
        let n2 = e2.setupEditor();
        n2.setEditable(true);
        let i2 = (0, d.x)();
        i2 && n2.commands.initializeUploadExtension?.(i2);
      }
    }, [e2]), null;
  }
  let eI = (0, a.memo)(({ containerProps: e2 }) => {
    var o2;
    let d2, c2 = (0, ek.f)(), u2 = c2.editor, h2 = (0, a.useMemo)(() => ej("legacyGenerators"), []);
    return o2 = u2 ?? void 0, d2 = (0, eA.t)(), (0, a.useEffect)(() => {
      if (!o2) return;
      let e3 = () => {
        let e4 = ((e5) => {
          if (!e5) return null;
          let t3 = e5.state.selection;
          if (!t3) return null;
          let n2 = (0, eM.f)(e5, t3.from);
          if (t3 instanceof f.k) {
            let i2 = e5.state.doc.textBetween(t3.from, t3.to);
            if (i2.length > 0) return { type: "text", cardId: n2, text: i2, from: t3.from, to: t3.to };
          }
          return { type: "cursor", cardId: n2 };
        })(o2);
        d2((0, ez.N)(e4));
      }, t2 = (0, eC.default)(e3, 200, { leading: true, maxWait: 500 });
      return o2.on("update", t2), o2.on("selectionUpdate", t2), e3(), () => {
        t2.cancel(), o2.off("update", t2), o2.off("selectionUpdate", t2);
      };
    }, [o2, d2]), (0, s.f)(u2), (0, t.jsx)(n.f, { className: "gen3-outline-editor-container", sx: { ".ProseMirror": { ...eE, minHeight: "250px", "& a": { color: "blue.500", textDecoration: "underline" }, "& h3, & h4": { fontSize: "sm", fontWeight: "bold", marginTop: "0.5em", marginBottom: "0.25em" }, "& table": { width: "100%", borderCollapse: "collapse", margin: "0.5em 0", fontSize: "xs" }, "& th, & td": { border: "1px solid", borderColor: "gray.200", padding: "0.375em 0.5em", textAlign: "left", _dark: { borderColor: "gray.600" } }, "& th": { backgroundColor: "gray.50", fontWeight: "semibold", _dark: { backgroundColor: "gray.700" } }, "& tr:nth-of-type(even) td": { backgroundColor: "gray.25", _dark: { backgroundColor: "gray.750" } }, ".is-selecting-node": { "[data-selection-ring]": { _before: { content: '""', position: "absolute", inset: 0, borderRadius: "inherit", outline: "1px solid", outlineColor: "blue.600", pointerEvents: "none", zIndex: 1 } }, '[data-selection-ring="inside"]': { _before: { zIndex: 10, outlineOffset: "-1px" } } }, ".is-selecting-text": { backgroundColor: "highlight", padding: 0, margin: 0, display: "inline", lineHeight: "inherit", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" } } }, ...e2, children: u2 && (0, t.jsxs)(r.f, { editor: u2, nodeViewComponents: h2, children: [(0, t.jsx)(eT, { agent: c2 }), (0, t.jsx)(i.f, { editor: u2 }), (0, t.jsx)(l.f, { editor: u2, floatingUIOptions: { placement: "top", style: { maxWidth: "none" }, getContainer: () => document.querySelector("[data-gen3-formatting-menu-portal]") ?? document.body }, onHide: () => {
    }, children: (0, t.jsx)(U, {}) })] }) });
  });
  eI.displayName = "Gen3OutlineEditor", e.s(["Y", 0, eI, "g", 0, eE], 314352);
}, 264041, (e) => {
  "use strict";
  var t = e.i(745725);
  e.s(["f", 0, function(e2, n, { docId: i, docFlags: r }) {
    let o = e2.map((e3) => e3.attrs?.id ? e3 : { ...e3, attrs: { ...e3.attrs ?? {}, id: (0, t.t)(15) } });
    return { type: "doc", content: [{ type: "document", attrs: { docId: i, settings: n, ...r ? { docFlags: r } : {} }, content: o }] };
  }]);
}, 330126, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), i = e.i(892194);
  e.s(["t", 0, function({ children: e2 }) {
    return (0, t.jsx)(n.f, { position: "relative", display: "inline-flex", children: e2 });
  }, "N", 0, function({ shown: e2 }) {
    let r = (0, i.W)("blue.500", "blue.300");
    return e2 ? (0, t.jsx)(n.f, { "aria-hidden": true, position: "absolute", top: "3px", insetEnd: "3px", boxSize: "6px", borderRadius: "full", bg: r, pointerEvents: "none" }) : null;
  }]);
}, 397749, 76956, 940810, 1265, 318143, 726855, 478048, (e) => {
  "use strict";
  var t = e.i(524473), n = e.i(408122);
  let i = "colorize", r = [{ id: "noir", label: () => n.X._({ id: "4aqy-o" }), colors: ["#111111", "#FAFAFA"] }, { id: "sepia", label: () => n.X._({ id: "rLV_we" }), colors: ["#2B1E12", "#F5E8D0"] }, { id: "rose", label: () => n.X._({ id: "_cz-kE" }), colors: ["#2B0B3A", "#D6336C", "#FBE4EC"] }, { id: "sunset", label: () => n.X._({ id: "MXBReX" }), colors: ["#1E1B4B", "#F59E0B"] }, { id: "forest", label: () => n.X._({ id: "vSax5K" }), colors: ["#0A2415", "#2E7D46", "#8FA35C", "#F5E7B7"] }, { id: "ocean", label: () => n.X._({ id: "s9nEgg" }), colors: ["#050F28", "#14547F", "#4FB3C0", "#EAF7EF"], stops: [0, 0.45, 0.78, 1] }, { id: "teal-coral", label: () => n.X._({ id: "gkeoXe" }), colors: ["#07223A", "#1F6F78", "#E07A5F", "#F2E9D8"] }, { id: "vaporwave", label: () => n.X._({ id: "thPJqk" }), colors: ["#2D0A4E", "#FF2E97", "#00F0FF"] }], o = "custom", a = ["#1A1033", "#C0392B", "#F39C12"];
  function s() {
    return { selection: null, customColors: a, strength: 1 };
  }
  function l(e2, t2) {
    return e2.selection === t2.selection && e2.strength === t2.strength && e2.customColors.length === t2.customColors.length && e2.customColors.every((e3, n2) => e3 === t2.customColors[n2]);
  }
  function d(e2, t2, n2, r2 = 1) {
    return { effect: i, version: 1, enabled: true, strength: r2, params: { stops: e2.map((e3, n3) => t2 ? { color: e3, at: t2[n3] } : { color: e3 }), ...n2 ? { mode: n2 } : {} } };
  }
  function c(e2) {
    let t2 = (function(e3) {
      var t3;
      if (null === e3.selection) return;
      if (e3.selection === o) return { colors: e3.customColors };
      let n2 = (t3 = e3.selection, r.find((e4) => e4.id === t3));
      return n2 ? { colors: n2.colors, stops: n2.stops } : void 0;
    })(e2);
    if (t2 && !(e2.strength <= 0)) return d(t2.colors, t2.stops, void 0, e2.strength);
  }
  function u(e2) {
    return e2.effect === i ? `${e2.effect}@${e2.version}:${JSON.stringify(e2.params)}` : e2.effect;
  }
  function h(e2) {
    let t2 = e2.trim().replace(/^#/, "");
    return 3 === t2.length && (t2 = t2[0] + t2[0] + t2[1] + t2[1] + t2[2] + t2[2]), `#${t2.toUpperCase()}`;
  }
  e.s(["t", 0, i, "k", 0, o, "b", 0, a, "o", 0, 1, "W", 0, r, "l", 0, c, "v", 0, function(e2) {
    return "tint" === e2.params.mode ? "tint" : "replace";
  }, "E", 0, function(e2) {
    return e2.length >= 3 ? e2[1] : null;
  }, "j", 0, l, "w", 0, d, "m", 0, function(e2, t2) {
    let n2 = parseInt(h(e2).slice(1), 16), i2 = parseInt(h(t2).slice(1), 16), r2 = [16, 8, 0].map((e3) => Math.round(((n2 >> e3 & 255) + (i2 >> e3 & 255)) / 2));
    return `#${r2.map((e3) => e3.toString(16).padStart(2, "0").toUpperCase()).join("")}`;
  }, "O", 0, h, "D", 0, u, "d", 0, s, "x", 0, function(e2, t2) {
    let n2 = e2[0], i2 = e2[e2.length - 1];
    return null === t2 ? [n2, i2] : [n2, t2, i2];
  }], 76956);
  let f = [{ id: "noir", label: () => n.X._({ id: "sUN4-S" }), color: null }, { id: "sepia", label: () => n.X._({ id: "wpTVrX" }), color: "#A47E4E" }, { id: "rose", label: () => n.X._({ id: "-XqxNC" }), color: "#F10778" }, { id: "sunset", label: () => n.X._({ id: "0Jqx7j" }), color: "#FF8A00" }, { id: "forest", label: () => n.X._({ id: "YGzbWD" }), color: "#659815" }, { id: "ocean", label: () => n.X._({ id: "vKebbe" }), color: "#1F91C2" }, { id: "teal-coral", label: () => n.X._({ id: "kSUMjy" }), color: "#D0603D" }, { id: "vaporwave", label: () => n.X._({ id: "BtqYDv" }), color: "#EF0488" }], p = "custom", m = "#7C3AED";
  function g() {
    return { selection: null, customColor: m, strength: 0.3 };
  }
  function v(e2, t2) {
    return e2.selection === t2.selection && e2.customColor === t2.customColor && e2.strength === t2.strength;
  }
  function b(e2) {
    return null === e2 ? ["#000000", "#FFFFFF"] : ["#000000", e2, "#FFFFFF"];
  }
  function y(e2, t2 = 1) {
    return d(e2, void 0, "tint", t2);
  }
  function x(e2) {
    let t2 = (function(e3) {
      var t3;
      if (null === e3.selection) return;
      if (e3.selection === p) return b(e3.customColor);
      let n2 = (t3 = e3.selection, f.find((e4) => e4.id === t3));
      return n2 ? b(n2.color) : void 0;
    })(e2);
    if (t2 && !(e2.strength <= 0)) return y(t2, e2.strength);
  }
  e.s(["C", 0, p, "k", 0, m, "c", 0, f, "U", 0, x, "W", 0, y, "K", 0, g, "M", 0, v, "v", 0, b], 940810), e.s(["f", 0, 1], 1265);
  let w = [{ key: "enhance", version: 1, kind: "toggle", label: () => n.X._({ id: "2Db9HG" }), min: 0, max: 1, step: 1, detent: 0 }, { key: "brightness", version: 1, kind: "slider", label: () => n.X._({ id: "BasaG0" }), min: -1, max: 1, step: 0.01, detent: 0 }, { key: "dynamics", version: 1, kind: "slider", label: () => n.X._({ id: "EHyauQ" }), min: -1, max: 1, step: 0.01, detent: 0 }, { key: "saturation", version: 1, kind: "slider", label: () => n.X._({ id: "5oNszH" }), min: -1, max: 1, step: 0.01, detent: 0 }, { key: "temperature", version: 1, kind: "slider", label: () => n.X._({ id: "coJONd" }), min: -1, max: 1, step: 0.01, detent: 0 }];
  function S(e2, t2) {
    return { effect: e2.key, version: e2.version, enabled: true, strength: 1, params: "toggle" === e2.kind ? {} : { value: t2 } };
  }
  function j(e2, t2) {
    return !t2 || "failed" !== t2.status && !t2.unsupported.has(u(e2));
  }
  function k(e2, t2) {
    let { adjustments: n2 } = e2, i2 = w.filter((e3) => (n2[e3.key] ?? e3.detent) !== e3.detent).map((e3) => S(e3, n2[e3.key])), r2 = c(e2.duotone);
    r2 && i2.push(r2);
    let o2 = x(e2.tint);
    o2 && i2.push(o2);
    let a2 = i2.filter((e3) => j(e3, t2));
    return a2.length > 0 ? { version: 1, entries: a2 } : void 0;
  }
  e.s(["u", 0, w, "Q", 0, S, "H", 0, j, "c", 0, k, "y", 0, function(e2, t2) {
    return k(e2, { status: "ready", unsupported: t2 });
  }], 318143);
  var C = e.i(391398), M = e.i(191788), A = e.i(875748), z = e.i(124896);
  let E = { "1:1": 1, "4:3": 4 / 3, "16:9": 16 / 9, "4:5": 0.8, "3:4": 0.75, "9:16": 9 / 16 };
  function T(e2) {
    return { left: 0, top: 0, width: e2.width, height: e2.height };
  }
  function I(e2, t2) {
    return e2.left === t2.left && e2.top === t2.top && e2.width === t2.width && e2.height === t2.height;
  }
  function F(e2) {
    let t2 = Math.round(e2.left), n2 = Math.round(e2.top), i2 = Math.max(1, Math.round(e2.left + e2.width) - t2), r2 = Math.max(1, Math.round(e2.top + e2.height) - n2);
    return { left: t2, top: n2, width: i2, height: r2 };
  }
  function _(e2, t2) {
    let n2 = Math.min(e2.width, t2.width), i2 = Math.min(e2.height, t2.height);
    return { left: Math.max(0, Math.min(t2.width - n2, e2.left)), top: Math.max(0, Math.min(t2.height - i2, e2.top)), width: n2, height: i2 };
  }
  function D(e2, t2) {
    return e2 >= t2.width / t2.height ? { width: t2.width, height: t2.width / e2 } : { width: t2.height * e2, height: t2.height };
  }
  let O = ["nw", "ne", "sw", "se"];
  function $() {
    let e2 = {};
    for (let t2 of w) e2[t2.key] = t2.detent;
    return e2;
  }
  function N(e2) {
    return { crop: T(e2), shape: "rect", ratioMode: "free", adjustments: $(), duotone: s(), tint: g() };
  }
  function X(e2, t2) {
    var n2, i2;
    return I(e2.crop, t2.crop) && e2.shape === t2.shape && e2.ratioMode === t2.ratioMode && (n2 = e2.adjustments, i2 = t2.adjustments, w.every((e3) => n2[e3.key] === i2[e3.key])) && l(e2.duotone, t2.duotone) && v(e2.tint, t2.tint);
  }
  function R(e2) {
    return { status: e2.planStatus, unsupported: e2.unsupportedKeys };
  }
  e.s(["x", 0, ["1:1", "4:3", "16:9", "4:5", "3:4", "9:16"], "Y", 0, function(e2) {
    var t2, n2, i2, r2, o2, a2;
    let s2, l2, d2, c2, { handle: u2, origin: h2, dx: f2, dy: p2, source: m2, ratio: g2, minSize: v2 } = e2, b2 = Math.max(1, v2);
    return "move" === u2 ? _(F({ ...h2, left: h2.left + f2, top: h2.top + p2 }), m2) : _(F(null === g2 ? (t2 = u2, n2 = h2, i2 = f2, r2 = p2, o2 = m2, a2 = b2, s2 = n2.left, l2 = n2.top, d2 = n2.left + n2.width, c2 = n2.top + n2.height, ("w" === t2 || "nw" === t2 || "sw" === t2) && (s2 = Math.max(0, Math.min(d2 - a2, s2 + i2))), ("e" === t2 || "ne" === t2 || "se" === t2) && (d2 = Math.min(o2.width, Math.max(s2 + a2, d2 + i2))), ("n" === t2 || "nw" === t2 || "ne" === t2) && (l2 = Math.max(0, Math.min(c2 - a2, l2 + r2))), ("s" === t2 || "sw" === t2 || "se" === t2) && (c2 = Math.min(o2.height, Math.max(l2 + a2, c2 + r2))), { left: s2, top: l2, width: d2 - s2, height: c2 - l2 }) : (function(e3, t3, n3, i3, r3, o3, a3) {
      let s3, l3, d3;
      if (O.includes(e3)) {
        let r4 = "ne" === e3 || "se" === e3 ? 1 : -1, o4 = "sw" === e3 || "se" === e3 ? 1 : -1, a4 = r4 * t3.width, l4 = o4 * t3.height, d4 = Math.hypot(a4, l4);
        if (d4 < 1) return t3;
        s3 = t3.width * Math.max(0, (d4 + (n3 * a4 + i3 * l4) / d4) / d4);
      } else s3 = "e" === e3 ? t3.width + n3 : "w" === e3 ? t3.width - n3 : ("s" === e3 ? t3.height + i3 : t3.height - i3) * o3;
      let c3 = (s3 = Math.min(s3 = Math.max(Math.max(a3, a3 * o3), s3), r3.width, r3.height * o3)) / o3, u3 = t3.left + t3.width / 2, h3 = t3.top + t3.height / 2;
      switch (e3) {
        case "se":
          l3 = t3.left, d3 = t3.top;
          break;
        case "nw":
          l3 = t3.left + t3.width - s3, d3 = t3.top + t3.height - c3;
          break;
        case "ne":
          l3 = t3.left, d3 = t3.top + t3.height - c3;
          break;
        case "sw":
          l3 = t3.left + t3.width - s3, d3 = t3.top;
          break;
        case "e":
          l3 = t3.left, d3 = h3 - c3 / 2;
          break;
        case "w":
          l3 = t3.left + t3.width - s3, d3 = h3 - c3 / 2;
          break;
        case "s":
          l3 = u3 - s3 / 2, d3 = t3.top;
          break;
        case "n":
          l3 = u3 - s3 / 2, d3 = t3.top + t3.height - c3;
      }
      return { left: l3, top: d3, width: s3, height: c3 };
    })(u2, h2, f2, p2, m2, g2, b2)), m2);
  }, "G", 0, function(e2, t2, n2, i2) {
    let r2 = D(e2, t2), o2 = Math.min(1, Math.max(0.01, i2)), a2 = r2.width * o2, s2 = r2.height * o2;
    return _(F({ left: n2.x - a2 / 2, top: n2.y - s2 / 2, width: a2, height: s2 }), t2);
  }, "b", 0, T, "I", 0, function(e2, t2) {
    return "free" === e2 ? null : "original" === e2 ? t2.width / t2.height : E[e2];
  }, "s", 0, I, "t", 0, function(e2, t2, n2) {
    return null !== t2 ? e2.width / D(t2, n2).width : Math.max(e2.width / n2.width, e2.height / n2.height);
  }], 726855);
  let P = (0, M.createContext)(null);
  e.s(["u", 0, function({ store: e2, children: t2 }) {
    return (0, C.jsx)(P.Provider, { value: e2, children: t2 });
  }, "v", 0, function(e2) {
    if (!e2.sourceSize || !e2.draft) return false;
    let t2 = N(e2.sourceSize);
    return !I(e2.draft.crop, t2.crop) || e2.draft.shape !== t2.shape || e2.draft.ratioMode !== t2.ratioMode;
  }, "j", 0, function(e2) {
    let { sourceSize: t2, draft: n2 } = e2;
    if (!t2 || !n2) return false;
    let i2 = N(t2), r2 = R(e2);
    return !I(n2.crop, i2.crop) || n2.shape !== i2.shape || void 0 !== k(n2, r2);
  }, "k", 0, $, "b", 0, R, "W", 0, function(e2) {
    let t2 = (0, M.useContext)(P);
    if (!t2) throw Error("useEditorStore must be used inside ImageEditorView");
    return (0, z.f)(t2, e2);
  }, "r", 0, function() {
    let e2 = (0, M.useContext)(P);
    if (!e2) throw Error("useEditorStoreApi must be used inside ImageEditorView");
    return e2;
  }, "D", 0, function(e2) {
    let t2, n2 = (0, M.useRef)(null);
    return n2.current?.key !== e2 && (n2.current = { key: e2, store: (t2 = null, (0, A.f)((e3, n3) => ({ sourceSize: null, measurements: null, payloads: null, planStatus: "loading", unsupportedKeys: /* @__PURE__ */ new Set(), planAttempt: 0, previewUrl: null, draft: null, past: [], future: [], activeTool: null, runOperation: null, hostActivity: null, setOperationRunner: (t3) => e3({ runOperation: t3 }), setHostActivity: (t3) => e3({ hostActivity: t3 }), setSourceSize: (t3) => {
      n3().sourceSize || e3({ sourceSize: t3, draft: N(t3) });
    }, setMeasurements: (t3) => e3({ measurements: t3 }), clearMeasurements: () => e3({ measurements: null }), setPayloads: (t3) => e3({ payloads: t3 }), setPlanStatus: (t3) => e3({ planStatus: t3 }), setUnsupportedKeys: (t3) => e3({ unsupportedKeys: t3 }), addUnsupportedKey: (t3) => e3({ unsupportedKeys: /* @__PURE__ */ new Set([...n3().unsupportedKeys, t3]) }), retryPlan: () => e3({ planStatus: "loading", planAttempt: n3().planAttempt + 1 }), setPreviewUrl: (t3) => e3({ previewUrl: t3 }), toggleTool: (t3) => {
      n3().endDrag(), e3({ activeTool: n3().activeTool === t3 ? null : t3 });
    }, deselectTool: () => {
      null !== n3().activeTool && (n3().endDrag(), e3({ activeTool: null }));
    }, applyChange: (t3) => {
      let { draft: i2, past: r2 } = n3();
      if (!i2) return;
      let o2 = { ...i2, ...t3 };
      X(o2, i2) || e3({ draft: o2, past: [...r2, i2], future: [] });
    }, beginDrag: () => {
      t2 || (t2 = n3().draft);
    }, updateDraft: (t3) => {
      let { draft: i2 } = n3();
      i2 && e3({ draft: { ...i2, ...t3 } });
    }, endDrag: () => {
      let { draft: i2, past: r2 } = n3();
      t2 && i2 && (X(i2, t2) || e3({ past: [...r2, t2], future: [] }), t2 = null);
    }, undo: () => {
      n3().endDrag();
      let { draft: t3, past: i2, future: r2 } = n3();
      t3 && 0 !== i2.length && e3({ draft: i2[i2.length - 1], past: i2.slice(0, -1), future: [t3, ...r2] });
    }, redo: () => {
      n3().endDrag();
      let { draft: t3, past: i2, future: r2 } = n3();
      t3 && 0 !== r2.length && e3({ draft: r2[0], past: [...i2, t3], future: r2.slice(1) });
    } }))) }), n2.current.store;
  }], 478048);
  let W = { crop: t.n3, adjust: t.ux, duotone: t.Gc, tint: t.mX, ai: t.zz }, L = (e2) => {
    switch (e2) {
      case "crop":
        return n.X._({ id: "qKx-US" });
      case "adjust":
        return n.X._({ id: "qvvxqz" });
      case "duotone":
        return n.X._({ id: "GzVYEM" });
      case "tint":
        return n.X._({ id: "X26bSI" });
      case "ai":
        return n.X._({ id: "crqzW5" });
    }
  };
  e.s(["s", 0, W, "Q", 0, function(e2, t2) {
    return e2.map((e3) => !(function(e4, t3) {
      let { draft: n2, sourceSize: i2 } = t3;
      if (!n2 || !i2) return false;
      let r2 = (e5) => void 0 !== e5 && j(e5, R(t3));
      switch (e4) {
        case "crop":
          return !I(n2.crop, T(i2)) || "rect" !== n2.shape;
        case "adjust":
          return w.some((e5) => (n2.adjustments[e5.key] ?? e5.detent) !== e5.detent);
        case "duotone":
          return r2(c(n2.duotone));
        case "tint":
          return r2(x(n2.tint));
        case "ai":
          return false;
      }
    })(e3, t2) ? "0" : "1").join("");
  }, "O", 0, function(e2, t2) {
    switch (e2) {
      case "crop":
      case "ai":
        return false;
      case "adjust":
        return w.every((e3) => t2.has(e3.key));
      case "duotone":
        return r.every((e3) => t2.has(u(d(e3.colors, e3.stops))));
      case "tint":
        return f.every((e3) => t2.has(u(y(b(e3.color)))));
    }
  }, "Z", 0, function(e2, t2) {
    return t2 ? e2 : e2.filter((e3) => "ai" !== e3);
  }, "C", 0, (e2, t2) => {
    let i2 = L(e2);
    return t2 ? n.X._({ id: "fsti7z", values: { name: i2 } }) : i2;
  }, "y", 0, L, "V", 0, function(e2) {
    return "adjust" === e2 || "duotone" === e2 || "tint" === e2;
  }, "j", 0, () => n.X._({ id: "O-Zenh" })], 397749);
}, 916975, 290206, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(191788), i = e.i(897477), r = e.i(267812), o = e.i(428683), a = e.i(860686), s = e.i(879913), l = e.i(408122), d = e.i(627703), c = e.i(677668), u = e.i(903673), h = e.i(418755), f = e.i(672887), p = e.i(572383), m = e.i(579210), g = e.i(551880), v = e.i(250203), b = e.i(910347), y = e.i(349904), x = e.i(676828);
  let w = (0, n.createContext)(null), S = /* @__PURE__ */ new Set(), j = {}, k = (e2) => {
    let t2 = (0, n.useContext)(w), i2 = ((e3) => {
      let t3 = (0, c.P)(e3), i3 = t3 ? (0, c.a)(e3) ?? "" : void 0, r3 = (0, n.useRef)(i3), o3 = (0, s.f)(), [a2, l2] = (0, n.useState)(), [d2, u2] = (0, n.useState)(false), h2 = i3 ?? a2 ?? (t3 ? void 0 : r3.current);
      return (0, n.useLayoutEffect)(() => {
        if (t3) {
          r3.current = i3 ?? "", l2(void 0), u2(false);
          return;
        }
        if (void 0 === r3.current) return;
        if (o3) {
          r3.current = void 0, l2(void 0), u2(false);
          return;
        }
        l2(r3.current);
        let e4 = requestAnimationFrame(() => u2(true)), n2 = window.setTimeout(() => {
          r3.current = void 0, l2(void 0), u2(false);
        }, c.C);
        return () => {
          cancelAnimationFrame(e4), window.clearTimeout(n2);
        };
      }, [t3, i3, o3]), { isPlaceholder: t3, title: h2, fading: !!(!t3 && void 0 !== h2 && d2), active: false, painting: false, imagesLoading: false, generationPhase: null };
    })(e2), r2 = e2.attrs.id;
    if (!t2) return i2;
    let o2 = t2.fading.get(r2);
    return { isPlaceholder: !t2.writingIds.has(r2), title: o2 ?? t2.titles.get(r2) ?? "", fading: void 0 !== o2, active: t2.activeIds.has(r2), painting: t2.paintingIds.has(r2), imagesLoading: t2.imagingIds.has(r2), generationPhase: t2.phaseById[r2] ?? null };
  }, C = ({ title: e2, fading: n2, expanding: i2 }) => {
    let r2 = (0, s.f)(), o2 = r2 ? void 0 : `opacity ${c.n}ms ease`;
    return (0, t.jsx)(v.f, { variant: "filled", position: "absolute", inset: 0, h: "100%", overflow: "hidden", pointerEvents: "none", backgroundColor: "var(--card-background-color)", backgroundImage: "var(--card-background-image)", color: "var(--body-color)", borderWidth: "1px", borderColor: "var(--neutral-border-color)", boxShadow: "none", opacity: +!i2, transition: o2, "data-testid": "generation-placeholder-card", "data-generation-placeholder-fading": n2 ? "" : void 0, "data-generation-placeholder-expanding": i2 ? "" : void 0, children: (0, t.jsx)(b.f, { as: y.V, h: "100%", children: e2 ? (0, t.jsx)(x.f, { size: "sm", fontWeight: "medium", color: "var(--heading-color)", textAlign: "center", opacity: +!n2, transition: r2 ? void 0 : `opacity ${c.Z}ms ease`, children: e2 }) : null }) });
  };
  e.s(["O", 0, C, "M", 0, ({ titles: e2, writingIds: i2, activeIds: r2 = S, paintingIds: o2 = S, imagingIds: a2 = S, phaseById: l2 = j, children: d2 }) => {
    let u2 = (0, s.f)(), h2 = (0, n.useRef)(new Set(i2)), f2 = (0, n.useRef)([]), [p2, m2] = (0, n.useState)(() => /* @__PURE__ */ new Map()), g2 = [];
    for (let e3 of i2) h2.current.has(e3) || g2.push(e3);
    if (g2.length && (h2.current = /* @__PURE__ */ new Set([...h2.current, ...g2]), f2.current = g2, !u2)) {
      let t2 = new Map(p2);
      g2.forEach((n2) => t2.set(n2, e2.get(n2) ?? "")), m2(t2);
    }
    let v2 = (0, n.useRef)(/* @__PURE__ */ new Set());
    (0, n.useLayoutEffect)(() => {
      let e3 = f2.current;
      f2.current = [], e3.length && !u2 && e3.forEach((e4) => {
        let t2 = window.setTimeout(() => {
          v2.current.delete(t2), m2((t3) => {
            if (!t3.has(e4)) return t3;
            let n2 = new Map(t3);
            return n2.delete(e4), n2;
          });
        }, c.C);
        v2.current.add(t2);
      });
    }, [i2, u2]), (0, n.useEffect)(() => {
      let e3 = v2.current;
      return () => {
        e3.forEach((e4) => window.clearTimeout(e4)), e3.clear();
      };
    }, []);
    let b2 = (0, n.useMemo)(() => ({ titles: e2, writingIds: i2, activeIds: r2, paintingIds: o2, imagingIds: a2, phaseById: l2, fading: p2 }), [e2, i2, r2, o2, a2, l2, p2]);
    return (0, t.jsx)(w.Provider, { value: b2, children: d2 });
  }, "c", 0, k], 290206);
  let M = `calc((100% - ${d.L - 1} * var(--chakra-space-3)) / ${d.L})`, A = `min(100%, max(${d.$}px, ${M}))`, z = `repeat(auto-fit, minmax(${A}, 1fr))`;
  var E = e.i(949125), T = e.i(308822), I = e.i(524617);
  let F = (e2, t2, n2, i2, r2) => {
    for (let [o2, a2] of Object.entries(i2.attrs)) ("id" !== o2 || "image" === n2.type.name || !n2.attrs.id || null != a2) && ((0, E.default)(n2.attrs[o2], a2) || r2.push({ pos: t2, stepIndex: e2.steps.length, type: i2.type, key: o2, value: a2 }));
  }, _ = (e2, t2, n2, i2, r2) => {
    if (t2.content.eq(n2.content)) return;
    if (t2.childCount === n2.childCount) {
      let o3 = t2.content.size;
      for (let a3 = t2.childCount - 1; a3 >= 0; a3 -= 1) {
        let s3 = t2.child(a3), l3 = n2.child(a3);
        if (o3 -= s3.nodeSize, s3.eq(l3)) continue;
        let d3 = i2 + o3;
        if (s3.type !== l3.type || s3.isText || "gridItem" !== s3.type.name && s3.attrs.id && l3.attrs.id && s3.attrs.id !== l3.attrs.id) e2.replaceWith(d3, d3 + s3.nodeSize, l3);
        else {
          for (let t3 of (F(e2, d3, s3, l3, r2), s3.marks)) t3.isInSet(l3.marks) || e2.removeNodeMark(d3, t3);
          for (let t3 of l3.marks) t3.isInSet(s3.marks) || e2.addNodeMark(d3, t3);
          s3.isLeaf || _(e2, s3, l3, d3 + 1, r2);
        }
      }
      return;
    }
    let o2 = Array.from({ length: t2.childCount }, (e3, n3) => t2.child(n3)), a2 = Array.from({ length: n2.childCount }, (e3, t3) => n2.child(t3)), s2 = (e3, t3) => t3.attrs.id && e3.some((e4) => e4.type === t3.type && e4.attrs.id === t3.attrs.id), l2 = (e3, t3) => e3.type === t3.type && !e3.isText && (e3.attrs.id === t3.attrs.id || !s2(a2, e3) && !s2(o2, t3)) && ("gridItem" === e3.type.name || (e3.attrs.id || t3.attrs.id ? !e3.attrs.id || !t3.attrs.id || e3.attrs.id === t3.attrs.id : e3.sameMarkup(t3))), d2 = 0;
    for (; d2 < Math.min(o2.length, a2.length) && l2(o2[d2], a2[d2]); ) d2 += 1;
    let c2 = 0;
    for (; c2 < Math.min(o2.length, a2.length) - d2 && l2(o2[o2.length - 1 - c2], a2[a2.length - 1 - c2]); ) c2 += 1;
    let u2 = o2.slice(0, d2).reduce((e3, t3) => e3 + t3.nodeSize, 0), h2 = o2.slice(o2.length - c2).reduce((e3, t3) => e3 + t3.nodeSize, 0), f2 = i2 + t2.content.size - h2;
    _(e2, t2.copy(T.y.fromArray(o2.slice(o2.length - c2))), n2.copy(T.y.fromArray(a2.slice(a2.length - c2))), f2, r2), e2.step(new I.z(i2 + u2, f2, new T.k(T.y.fromArray(a2.slice(d2, a2.length - c2)), 0, 0))), _(e2, t2.copy(T.y.fromArray(o2.slice(0, d2))), n2.copy(T.y.fromArray(a2.slice(0, d2))), i2, r2);
  };
  var D = e.i(550927);
  let O = [r.d], $ = { document: ({ children: e2, nodeProps: i2, ...r2 }) => {
    let o2 = (0, h.g)(g.UK), s2 = (0, n.useMemo)(() => ({ ...(0, p.h)(o2), ...(0, f.f)(o2, false) }), [o2]);
    return (0, t.jsx)(a.f, { ...r2, "data-testid": "generation-grid", role: "list", "aria-label": l.X._({ id: "eCtkUB" }), templateColumns: `var(--generation-grid-columns, ${z})`, gap: 3, p: 6, position: "relative", alignContent: "start", className: "generation-grid", sx: s2, children: e2 });
  }, card: (e2) => {
    let { isPlaceholder: i2, title: r2, fading: a2, active: l2, painting: d2, imagesLoading: h2, generationPhase: f2 } = k(e2.nodeProps.node), p2 = (0, c.Q)(e2.nodeProps.node), g2 = (0, n.useRef)(false);
    null !== f2 ? g2.current = false : d2 && (g2.current = true);
    let v2 = (0, s.f)(), b2 = !i2, [y2, x2] = (0, n.useState)(() => b2 && !a2 ? "expand" : "idle");
    (0, n.useLayoutEffect)(() => {
      if (!b2) return void x2("idle");
      if (!a2) return void x2("expand");
      let e3 = requestAnimationFrame(() => x2("text")), t2 = window.setTimeout(() => x2("expand"), c.Z);
      return () => {
        cancelAnimationFrame(e3), window.clearTimeout(t2);
      };
    }, [b2, a2]);
    let w2 = v2 || "expand" === y2;
    return (0, t.jsxs)(o.f, { position: "relative", transform: w2 ? "scale(1)" : `scale(${c.w})`, transformOrigin: "center", transition: v2 ? void 0 : `transform ${c.n}ms cubic-bezier(0.22, 1, 0.36, 1)`, role: "listitem", "data-generation-card-id": e2.nodeProps.node.attrs.id, "data-generation-placeholder-pending": i2 ? "" : void 0, "data-generation-card-active": l2 && w2 && !i2 ? "" : void 0, children: [(0, t.jsx)(o.f, { opacity: +!!w2, "aria-hidden": i2 || void 0, transition: v2 ? void 0 : `opacity ${c.n}ms ease`, children: (0, t.jsx)(u.A, { ...e2 }) }), (i2 || a2) && void 0 !== r2 && (0, t.jsx)(C, { title: r2, fading: "text" === y2 || "expand" === y2, expanding: w2 && a2 }), !i2 && (0, t.jsx)(o.f, { position: "absolute", inset: 0, pointerEvents: "none", sx: { "--gml-card-frame-radius": "var(--chakra-radii-lg)" }, children: (0, t.jsx)(m.f, { phase: f2 ?? (d2 ? "polishing" : null), isImageCardPainting: d2 || p2 && g2.current, imagesLoading: h2, glowActive: l2 && w2 }, String(d2 || p2)) })] });
  } }, N = (e2, t2, n2) => {
    if (!(n2 && "object" == typeof n2 && !Array.isArray(n2) && n2.content?.[0])) return false;
    var i2 = e2.schema.nodeFromJSON(n2);
    let r2 = [];
    for (let e3 of (_(t2, t2.doc, i2, 0, r2), r2)) {
      let n3 = t2.mapping.slice(e3.stepIndex).map(e3.pos);
      t2.doc.nodeAt(n3)?.type === e3.type && t2.setNodeAttribute(n3, e3.key, e3.value);
    }
    return t2.setMeta("preventUpdate", true), true;
  };
  e.s(["N", 0, ({ completedCardIds: e2, typewriterPaused: o2, onCreate: a2, ...s2 }) => {
    let l2 = (0, n.useRef)(null), d2 = (0, n.useCallback)((e3) => {
      l2.current = e3.editor, a2?.(e3);
    }, [a2]), c2 = (0, n.useMemo)(() => ({ decorateTransaction: (t2) => {
      t2.setMeta(r.S, { now: performance.now(), completedCardIds: e2 }), t2.setMeta(i.f, { skipGridDeleteNormalization: true });
    }, replaceContent: N }), [e2]), u2 = (0, n.useRef)(false);
    return (0, n.useEffect)(() => {
      let e3 = l2.current, t2 = !!o2;
      e3 && u2.current !== t2 && (u2.current = t2, e3.view.dispatch(e3.state.tr.setMeta(r.S, { now: performance.now(), paused: t2 }).setMeta("addToHistory", false)));
    }, [o2]), (0, t.jsx)(D.f, { ...s2, onCreate: d2, extensions: O, nodeViews: $, contentStrategy: c2 });
  }, "w", 0, N], 916975);
}, 267812, 667239, 593482, 627703, (e) => {
  "use strict";
  var t = e.i(755453), n = e.i(175863), i = e.i(615505);
  let r = (e2, t2, n2) => {
    let i2 = e2;
    for (let e3 = 0; e3 < n2 && i2 < t2; e3++) {
      let e4 = Math.max(4, Math.ceil((t2 - i2) / 20));
      i2 = Math.min(t2, i2 + e4);
    }
    return i2;
  }, o = (e2, t2) => {
    let n2 = Math.floor((t2 - e2) / 30);
    return n2 <= 0 ? { steps: 0, lastStepAt: e2 } : { steps: n2, lastStepAt: e2 + 30 * n2 };
  };
  e.s(["n", 0, r, "p", 0, o], 667239);
  let a = new Intl.Segmenter(void 0, { granularity: "grapheme" }), s = new n.p("generationTypewriter"), l = (e2, t2, n2, i2, r2) => {
    let o2 = /* @__PURE__ */ new Map(), s2 = (e3, l2, d2) => {
      let c2 = e3.attrs.id, u2 = d2 || !!e3.attrs.hidden, h2 = !!r2?.has(c2), f2 = 0;
      e3.descendants((e4, r3) => {
        let d3;
        if ("cardNotes" === e4.type.name) return false;
        if ("card" === e4.type.name) return s2(e4, l2 + 1 + r3, u2), false;
        if (!e4.isTextblock) return true;
        let p2 = `${c2}:${e4.attrs.id || f2}`;
        f2 += 1;
        let m = l2 + 1 + r3, g = t2.get(p2);
        if (g?.node === e4 && g.pos === m) return o2.set(p2, { ...g, finalized: g.finalized || h2 }), false;
        let v = "", b = [];
        if (e4.descendants((e5, t3) => (e5.isText && e5.text && (b.push({ pos: m + 1 + t3, offset: v.length, length: e5.text.length }), v += e5.text), true)), g?.text === v) return o2.set(p2, { ...g, node: e4, pos: m, runs: b, finalized: g.finalized || h2 }), false;
        let y = (d3 = v, Array.from(a.segment(d3), ({ index: e5, segment: t3 }) => e5 + t3.length)), x = !g || v.startsWith(g.text), w = i2 && x && !h2 && !u2 && !e4.attrs.hidden;
        return o2.set(p2, { cardId: c2, node: e4, pos: m, text: v, runs: b, ends: y, visible: w ? Math.min(g?.visible ?? 0, y.length) : y.length, lastStepAt: g && g.visible < g.ends.length ? g.lastStepAt : n2, started: !h2 && !u2 && (g?.started || w && v.length > (g?.text.length ?? 0)), finalized: h2 }), false;
      });
    };
    return e2.descendants((e3, t3) => "card" !== e3.type.name || (s2(e3, t3, false), false)), o2;
  }, d = t.Extension.create({ name: "generationTypewriter", addProseMirrorPlugins: () => {
    let e2, t2;
    return [(e2 = window.matchMedia?.("(prefers-reduced-motion: reduce)"), t2 = false, new n.x({ key: s, state: { init: (e3, t3) => l(t3.doc, /* @__PURE__ */ new Map(), performance.now(), false), apply(n2, i2) {
      let a2 = n2.getMeta(s), d2 = a2?.now ?? performance.now(), c2 = a2?.paused === false && t2;
      a2?.paused !== void 0 && (t2 = a2.paused);
      let u2 = n2.docChanged ? l(n2.doc, i2, d2, !e2?.matches, a2?.completedCardIds) : i2;
      return a2 || e2?.matches ? new Map([...u2].map(([n3, i3]) => {
        if (a2?.finish || e2?.matches || a2?.completedCardIds?.has(i3.cardId) || i3.finalized) return [n3, { ...i3, visible: i3.ends.length, finalized: true, started: false }];
        if (i3.visible >= i3.ends.length) return [n3, i3];
        if (c2) return [n3, { ...i3, lastStepAt: d2 }];
        if (t2) return [n3, i3];
        let s2 = o(i3.lastStepAt, d2);
        return [n3, { ...i3, visible: r(i3.visible, i3.ends.length, s2.steps), lastStepAt: s2.lastStepAt }];
      })) : u2;
    } }, props: { decorations(e3) {
      let t3 = [];
      for (let n2 of s.getState(e3)?.values() ?? []) {
        if (n2.started && !n2.finalized && n2.visible > 0) {
          let e5 = n2.ends[n2.visible - 1] ?? 0;
          for (let r2 of n2.runs) {
            let n3 = Math.min(r2.length, Math.max(0, e5 - r2.offset));
            n3 > 0 && t3.push(i.G.inline(r2.pos, r2.pos + n3, { "data-generation-typewriter-pulse": "" }));
          }
        }
        if (n2.visible >= n2.ends.length) continue;
        let e4 = n2.ends[n2.visible - 1] ?? 0;
        for (let r2 of n2.runs) {
          let n3 = Math.max(0, e4 - r2.offset);
          n3 < r2.length && t3.push(i.G.inline(r2.pos + n3, r2.pos + r2.length, { style: "visibility: hidden", "data-generation-typewriter-hidden": "" }));
        }
      }
      return t3.length ? i.q.create(e3.doc, t3) : i.q.empty;
    } }, view(n2) {
      let i2 = null, r2 = () => {
        let e3;
        !t2 && null === i2 && (e3 = s.getState(n2.state)) && [...e3.values()].some((e4) => e4.visible < e4.ends.length) && (i2 = requestAnimationFrame((e4) => {
          i2 = null, n2.isDestroyed || (n2.dispatch(n2.state.tr.setMeta(s, { now: e4 }).setMeta("addToHistory", false)), r2());
        }));
      }, o2 = () => {
        e2?.matches && !n2.isDestroyed && n2.dispatch(n2.state.tr.setMeta(s, { now: performance.now(), finish: true }).setMeta("addToHistory", false));
      };
      return e2?.addEventListener("change", o2), r2(), { update: r2, destroy() {
        null !== i2 && cancelAnimationFrame(i2), e2?.removeEventListener("change", o2);
      } };
    } }))];
  } });
  e.s(["d", 0, d, "S", 0, s], 267812);
  var c = e.i(707065);
  let u = "cubic-bezier(0.22, 1, 0.36, 1)", h = (0, c.q)({ from: { opacity: 0, transform: "translateY(6px)" } });
  e.s(["N", 0, 280, "S", 0, 120, "L", 0, u, "e", 0, 200, "z", 0, (e2) => ({ "@media (prefers-reduced-motion: no-preference)": { animation: `${h} 220ms ${u} ${40 * e2}ms backwards` } })], 593482);
  var f = e.i(116364);
  let p = /* @__PURE__ */ new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"]);
  e.s(["K", 0, class {
    viewport;
    reducedMotion;
    onReveal;
    written;
    track;
    animation;
    target;
    returning;
    frozen;
    detached;
    activeRowIds;
    resizeObserver;
    mountObserver;
    constructor(e2, t2, n2 = () => {
    }) {
      this.viewport = e2, this.reducedMotion = t2, this.onReveal = n2, this.written = /* @__PURE__ */ new Set(), this.track = null, this.animation = null, this.target = null, this.returning = false, this.frozen = false, this.detached = false, this.activeRowIds = [], this.onUserScrollIntent = () => this.detach(), this.onScrollbarIntent = (e3) => {
        e3.target === this.viewport && this.detach();
      }, this.onKeyboardScrollIntent = (e3) => {
        if (e3.defaultPrevented || !p.has(e3.key)) return;
        let t3 = e3.target;
        t3 instanceof Element && (t3.closest("input, textarea, select, [contenteditable]:not([contenteditable=false])") || (" " === e3.key || "Spacebar" === e3.key) && t3.closest("button, a")) || this.detach();
      }, this.resizeObserver = "u" < typeof ResizeObserver ? null : new ResizeObserver(() => this.layout(true)), this.resizeObserver?.observe(e2), this.mountObserver = new MutationObserver(() => this.layout(true)), this.mountObserver.observe(e2, { childList: true, subtree: true }), e2.addEventListener("wheel", this.onUserScrollIntent, { passive: true }), e2.addEventListener("touchstart", this.onUserScrollIntent, { passive: true }), e2.addEventListener("mousedown", this.onScrollbarIntent), e2.addEventListener("keydown", this.onKeyboardScrollIntent), this.layout(true);
    }
    onUserScrollIntent;
    onScrollbarIntent;
    onKeyboardScrollIntent;
    detach() {
      this.frozen || this.returning || this.detached || (this.detached = true, this.animation?.cancel(), this.animation = null);
    }
    update(e2) {
      this.written = e2, this.returning = false, this.layout(false);
    }
    freeze() {
      this.frozen = true, this.animation?.cancel(), this.animation = null;
    }
    resetForFocus() {
      this.freeze(), this.target = null;
      let e2 = this.track ?? this.viewport.querySelector('[data-testid="generation-grid"]');
      e2 && (this.track = e2, e2.style.paddingTop = "0px", e2.style.paddingBottom = "0px", e2.style.transform = "");
    }
    hasUserPositioned() {
      return this.detached;
    }
    unfreeze() {
      this.frozen && (this.frozen = false, this.detached = false, this.layout(true));
    }
    layout(e2) {
      if (this.returning || this.frozen || !this.viewport.clientHeight) return;
      let t2 = this.viewport.querySelector('[data-testid="generation-grid"]'), n2 = Array.from(t2?.querySelectorAll("[data-generation-card-id]") ?? []);
      if (!t2 || !n2.length) return;
      t2 !== this.track && (this.track = t2, this.mountObserver.disconnect(), this.resizeObserver?.observe(t2));
      let i2 = getComputedStyle(t2), r2 = parseFloat(i2.paddingInlineStart || ("rtl" === i2.direction ? i2.paddingRight : i2.paddingLeft)) || 0;
      this.sizeColumns(t2, n2, i2, r2);
      let o2 = [];
      for (let e3 of n2) {
        let t3 = e3.offsetTop, n3 = e3.offsetHeight;
        if (!n3) continue;
        let i3 = o2.at(-1);
        i3 && 1 > Math.abs(i3.top - t3) ? (i3.cells.push(e3), i3.height = Math.max(i3.height, n3)) : o2.push({ cells: [e3], top: t3, height: n3 });
      }
      if (!o2.length) return;
      let a2 = parseFloat(i2.paddingTop) || 0, s2 = o2.at(-1);
      if (t2.style.paddingTop = `${r2}px`, t2.style.paddingBottom = `${r2}px`, this.detached) return;
      let l2 = o2.find(({ cells: e3 }) => e3.some((e4) => !this.written.has(e4.dataset.generationCardId))) ?? s2;
      this.activeRowIds = l2.cells.map((e3) => e3.dataset.generationCardId);
      let d2 = () => this.onReveal(this.activeRowIds), c2 = t2.offsetTop + s2.top - a2 + s2.height + 2 * r2 - this.viewport.clientHeight, u2 = Math.max(0, Math.min(t2.offsetTop + l2.top - a2, c2));
      if (null !== this.target && 1 > Math.abs(this.target - u2)) {
        this.animation || d2();
        return;
      }
      this.move(u2, e2, d2);
    }
    sizeColumns(e2, t2, n2, i2) {
      let r2 = t2[0].querySelector(`[${f.e}]`);
      if (!r2) return;
      let [o2, a2 = 1] = getComputedStyle(r2).aspectRatio.split("/").map(Number), s2 = o2 / a2, l2 = this.viewport.clientWidth - 2 * i2, d2 = this.viewport.clientHeight - e2.offsetTop - 2 * i2;
      if (l2 <= 0 || !Number.isFinite(s2) || s2 <= 0) return;
      let c2 = parseFloat(n2.columnGap) || 0, u2 = parseFloat(n2.rowGap) || 0, h2 = (e3) => (l2 - (e3 - 1) * c2) / e3, p2 = (e3) => {
        let n3 = Math.ceil(t2.length / e3);
        return n3 * h2(e3) / s2 + (n3 - 1) * u2 <= d2;
      }, m = 1;
      for (; m < Math.min(3, t2.length) && !p2(m) && h2(m + 1) >= 288; ) m++;
      let g = `repeat(${m}, minmax(0, 1fr))`;
      e2.style.getPropertyValue("--generation-grid-columns") !== g && e2.style.setProperty("--generation-grid-columns", g);
    }
    move(e2, t2, n2) {
      let i2 = this.track;
      if (!i2) return void n2?.();
      let r2 = this.viewport.getBoundingClientRect().top + i2.offsetTop - i2.getBoundingClientRect().top;
      this.animation?.cancel(), this.animation = null, this.target = e2, this.viewport.scrollTop = e2;
      let o2 = this.viewport.scrollTop - r2;
      if (t2 || this.reducedMotion || 1 > Math.abs(o2) || "function" != typeof i2.animate) return void n2?.();
      let a2 = i2.animate([{ transform: `translateY(${o2}px)` }, { transform: "translateY(0px)" }], { duration: this.returning ? Math.min(1e3, 550 + 0.1 * Math.abs(o2)) : 550, easing: u, fill: "both" });
      this.animation = a2, a2.finished.then(() => {
        this.animation === a2 && (this.animation = null, a2.cancel(), n2?.());
      }, () => {
      });
    }
    returnToTop(e2) {
      return this.detached ? (e2(), () => {
      }) : (this.returning = true, this.move(0, false, e2), () => {
        this.animation?.cancel(), this.animation = null, this.target = null, this.returning = false;
      });
    }
    destroy() {
      this.animation?.cancel(), this.animation = null, this.mountObserver.disconnect(), this.resizeObserver?.disconnect(), this.viewport.removeEventListener("wheel", this.onUserScrollIntent), this.viewport.removeEventListener("touchstart", this.onUserScrollIntent), this.viewport.removeEventListener("mousedown", this.onScrollbarIntent), this.viewport.removeEventListener("keydown", this.onKeyboardScrollIntent);
    }
  }, "L", 0, 3, "$", 0, 288], 627703);
}, 653889, (e) => {
  "use strict";
  var t = e.i(583833);
  e.s(["f", () => t.N]);
}]);
