;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "5e30c1c7-c6a1-c9d3-efbc-7d5383a82f33");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 851427, (e) => {
  "use strict";
  var t = e.i(85547), a = e.i(977581);
  e.s(["f", 0, (e2, o) => {
    let r = e2.state.doc.content.content[0].content.content[0].attrs.id, i = e2.state.doc.resolve(o), l = e2.state.doc.nodeAt(o);
    if (l?.type.name === "card" && 1 === i.depth) return l.attrs.id;
    let n = (0, a.$)(i, (e3, a2) => "card" === e3.type.name && a2 <= t.g);
    return n ? n.node.attrs.id : r;
  }]);
}, 282279, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(428683), o = e.i(613616), r = e.i(131254), i = e.i(191788), l = e.i(325059), n = e.i(418755), d = e.i(546257), c = e.i(218945), s = e.i(781376), m = e.i(853361);
  let p = (e2) => {
    if (!e2) return;
    let t2 = { base: s.y + 99, sm: s.y + 175, md: s.y + 300, lg: s.y + 450 };
    return e2 <= t2.base ? "base" : e2 <= t2.sm ? "sm" : e2 <= t2.md ? "md" : e2 <= t2.lg ? "lg" : "xl";
  };
  e.s(["X", 0, ({ setWidth: e2, width: p2, minWidth: g = s.y, position: h, panelPosition: b, onClose: u, panelRef: f, initialWidth: y, isDragging: v, setIsDragging: w }) => {
    let k = (0, l.i)(), x = (0, i.useMemo)(() => (0, d.f)(), []) > 0 && h === (k ? "left" : "right"), { onResize: _ } = (({ position: e3 }) => {
      let t2 = (0, n.t)();
      return { onResize: (0, i.useCallback)((a2) => {
        t2((0, m.u)({ position: e3, width: a2 }));
      }, [t2, e3]) };
    })({ position: b }), S = (0, c.C)(), I = S ? "whiteAlpha.200" : "blackAlpha.200", [L, T] = (0, i.useState)(p2), [C, $] = (0, i.useState)(null), P = (0, i.useMemo)(() => (0, r.default)((e3) => {
      let t2;
      if ("left" === h) {
        let a3 = C - L;
        t2 = e3.clientX - a3;
      } else t2 = -((e3.clientX - C) * 1) + L;
      let a2 = Math.min(Math.max(t2, g), s.$);
      t2 <= s.N ? (f.current.style.transitionProperty = "width", f.current.style.transitionDuration = "var(--chakra-transition-duration-normal)", a2 = 0) : a2 > g && (f.current.style.transitionProperty = "", f.current.style.transitionDuration = ""), _(a2), f.current.style.width = `${a2}px`;
    }, 30), [g, _, f, h, C, L]), A = (0, i.useCallback)(() => {
      w(false), $(null);
      let t2 = f.current.style.width;
      "0px" === t2 ? (u(), e2(y)) : e2(parseInt(t2.replace("px", ""), 10)), f.current.style.transitionProperty = "", f.current.style.transitionDuration = "", window.removeEventListener("mousemove", P), window.removeEventListener("mouseup", A);
    }, [P, y, u, f, w, e2]), E = (0, i.useCallback)((e3) => {
      e3.preventDefault(), w(true), $(e3.clientX), T(p2);
    }, [w, p2]);
    (0, i.useEffect)(() => (C && (window.addEventListener("mousemove", P), window.addEventListener("mouseup", A)), () => {
      window.removeEventListener("mousemove", P), window.removeEventListener("mouseup", A);
    }), [P, A, C]);
    let z = x ? { position: "relative" } : { ["left" === h ? "right" : "left"]: -4, position: "absolute" };
    return (0, t.jsx)(o.f, { h: "100%", flexShrink: 0, bg: x ? S ? "elevation.5" : "gray.200" : v ? I : "transparent", w: x ? 2 : 4, justifyContent: "center", alignItems: "center", cursor: "col-resize", _hover: { bg: x ? S ? "elevation.6" : "gray.400" : I }, transitionProperty: "common", transitionDuration: "normal", role: "group", onMouseDown: E, display: ["none", "none", "none", "flex"], ...z, children: !x && (0, t.jsx)(a.f, { bg: "white", borderRadius: "full", w: 1, h: 10, opacity: v ? 1 : ".5", transitionProperty: "common", transitionDuration: "normal", _groupHover: { opacity: 1 } }) });
  }, "G", 0, p, "I", 0, (e2) => p((0, n.g)((0, m.X)(e2)))]);
}, 45139, (e) => {
  "use strict";
  var t = e.i(367792), a = e.i(54120), o = e.i(655650), r = e.i(576897);
  let i = "staging" === t.S.APPLICATION_ENVIRONMENT && t.S.API_HOST.endsWith("api-custom-backend.staging.gamma.app");
  e.s(["f", 0, (e2, l = true) => ({ DOC_ID: e2, SCHEMA_VERSION: String(o.f), SHARE_TOKEN: t.S.SHARE_TOKEN, ...(0, r.v)() ? { FOLLOW_LINK: "true" } : {}, ...i ? { API_HOST: t.S.API_HOST } : {}, ...l && (0, a.f)().hasCachedCopy(e2) ? { HAS_LOCAL_STATE: "true" } : {} })]);
}, 52714, (e) => {
  "use strict";
  let t, a, o;
  var r = e.i(191788), i = e.i(367792);
  e.i(144786);
  var l = e.i(731378), n = e.i(418755);
  e.A(513918).then((e2) => {
    t = e2.applyDevTools, a = e2.removeDevTools, o = e2.appendNewHistoryEntry;
  }), e.s(["f", 0, (e2) => {
    let d = (0, n.g)(l.v);
    (0, r.useEffect)(() => {
      let r2;
      if (e2) {
        if (d) {
          console.debug("[Prosemirror DevTools] Activating prosemirror-dev-tools");
          try {
            "function" == typeof t && t(e2.view);
          } catch (e3) {
          }
          r2 = e2.dispatchTransaction.bind(e2), e2.dispatchTransaction = (t2) => {
            let a2 = e2.state;
            r2?.(t2);
            try {
              "function" == typeof o && o([t2], e2.state, a2);
            } catch (e3) {
            }
          };
        } else try {
          "function" == typeof a && a();
        } catch (e3) {
        }
        return i.S.DEBUG_ENABLED && (window.openPMDT = () => {
          "function" == typeof t && t(e2.view);
        }), () => {
          r2 && (e2.dispatchTransaction = r2), "function" == typeof a && a(), delete window.openPMDT;
        };
      }
    }, [e2, d]);
  }]);
}, 583170, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(991988), o = e.i(707065), r = e.i(191788), i = e.i(283591), l = e.i(85547), n = e.i(685290), d = e.i(136484);
  let c = { fontSize: "var(--chakra-fontSizes-sm) !important", fontFamily: "var(--chakra-fonts-body), sans-serif !important", fontWeight: "500 !important", lineHeight: "1.5 !important", textTransform: "none", letterSpacing: "normal !important", textAlign: "start !important", margin: "0 !important", color: "var(--chakra-colors-gray-800) !important", background: "none !important", blockquote: { borderLeftWidth: "0px !important", borderLeftStyle: "solid !important", borderLeftColor: "transparent !important", padding: "0 !important", color: "var(--chakra-colors-gray-800) !important", fontStyle: "normal !important" }, border: "0 none !important", padding: "0 !important", content: '""' }, s = { ...c, color: "var(--chakra-colors-blue-500) !important", "&:hover": { textDecoration: "underline" }, cursor: "pointer" }, m = { "p,h1,h2,h3,h4,h5,h6, .title, .section-title": { ...c, margin: 0 }, a: s, "ul, ol": { marginLeft: "1.2em", marginTop: "0.25em", marginBottom: "0.25em", color: "inherit" }, "li > ul, li > ol": { marginTop: 0, marginBottom: 0 }, blockquote: { borderLeft: "3px solid var(--chakra-colors-gray-200)", paddingLeft: "0.5em" }, color: "var(--chakra-colors-gray-800) !important", wordBreak: "break-word", lineHeight: "1.5 !important", letterSpacing: "normal !important", ".mention": { bgColor: "trueblue.50", whiteSpace: "break-spaces" }, ".block-codeBlock": { pre: { color: "var(--chakra-colors-gray-800)", background: "var(--chakra-colors-gray-100)", borderRadius: "md", code: { padding: ".75em 1em" } } }, code: { backgroundColor: "var(--chakra-colors-gray-100)", color: "var(--chakra-colors-gray-800)" } }, p = { fontFamily: "var(--chakra-fonts-body) !important", fontWeight: "500", "@media screen and (max-width: 30rem)": { ".controls-wrapper": {} }, "@media screen and (min-width: 30rem)": { ".controls-wrapper": { paddingInlineStart: "var(--comment-padding)" }, ".controls-wrapper__gridLayout, .controls-wrapper__gallery": { paddingInlineStart: "calc(-1 * var(--grid-padding) + var(--comment-padding))" } }, ".comments-list": { ".comments-sign-up": { a: { ...c, ...s, fontSize: "xs", color: "gray.500", fontWeight: "bold", "&:hover": { color: "gray.500", textDecoration: "underline" } } }, ".comment": { ".reactions-row ul": { marginInlineStart: "auto" }, ".comment-date": { fontSize: "var(--chakra-fontSizes-xs) !important", color: "var(--chakra-colors-gray-500) !important" }, ...m }, ".block-image": { "&.is-focused": { "img, .image, .placeholder": { boxShadow: "var(--chakra-shadows-outline)" } } }, ".block-target-html": { "p,h1,h2,h3,h4,h5,h6,blockquote,ol,ul,li, .title, .section-title": { ...c, "::after": c }, a: { ...s }, li: { margin: "0 !important", padding: "0 !important", listStyle: "none !important", p: { margin: 0 } }, img: { maxWidth: "200px", maxHeight: "80px" } } }, ".comment-editor .ProseMirror": { ...m, [`
      @media only screen and (max-device-width: 812px) and (-webkit-min-device-pixel-ratio: 2),
      @media only screen and (max-device-width: 812px) and (-webkit-min-device-pixel-ratio: 3),
      @media only screen and (max-device-width: 640px) and (-webkit-min-device-pixel-ratio: 4)
    `]: { fontSize: "16px  !important" }, padding: "12px", borderRadius: "5px", "&.focus-visible": { boxShadow: "0 0 0 2px rgb(49, 130, 206)" }, "a.image-link": { pointerEvents: "none" } } };
  var g = e.i(650292), h = e.i(912960), b = e.i(51913), u = e.i(154759), f = e.i(878410);
  let y = { ".slash-menu-prompt": { containerType: "inline-size" }, ".slash-menu-placeholder-long": { display: "inline" }, ".slash-menu-placeholder-short": { display: "none" }, ".slash-menu-button-text": { display: "inline" }, "@container (max-width: 450px)": { ".slash-menu-prompt .slash-menu-button-text": { display: "none" }, ".slash-menu-prompt .slash-menu-placeholder-long": { display: "none" }, ".slash-menu-prompt .slash-menu-placeholder-short": { display: "inline" } } };
  var v = e.i(755161);
  let w = "0 0 0 0 rgba(0, 0, 0, 0.0)", k = o.q`
  0% {
    box-shadow: ${w};
  }
  7%,
  60% {
    box-shadow: var(--link-box-shadow);
  }
  100% {
    box-shadow: ${w};
  }
`, x = o.q`
  0% 
  100% {
    box-shadow: ${w};
  }
`;
  var _ = e.i(408122), S = e.i(10736);
  let I = { ".block-math_display": { fontSize: "1.125em" }, 'div[data-node-type="math_display"]': { fontSize: "1em", "&.ProseMirror-selectednode": { fontSize: "1rem", lineHeight: "1.5" }, ".katex": { whiteSpace: "normal" } }, ".block-math_display + span:has(> .ProseMirror-gapcursor), span:has(> .ProseMirror-gapcursor):has(+ .block-math_display)": { fontSize: "1rem", lineHeight: "1.5" }, [`.${S.$} & span[data-node-type="math_inline"] .math-render`]: { paddingInlineEnd: "0.15em" }, 'span[data-node-type="math_inline"]': { "&.ProseMirror-selectednode": { marginY: "-0.25em" } }, 'div[data-node-type="math_display"], span[data-node-type="math_inline"]': { "&.ProseMirror-selectednode": { boxShadow: "outline", borderRadius: "var(--box-border-radius)", backgroundColor: "gray.50", padding: ".25em", marginX: "3px", ".math-src": { color: "gray.600" } } } };
  var L = e.i(337130);
  e.i(828525);
  var T = e.i(180962);
  e.i(871968);
  var C = e.i(393642), $ = e.i(810983), P = e.i(122488);
  let A = o.q`
  0% {
    align-items: flex-start;
    grid-template-rows: 0.2fr;
    overflow: hidden;
  }
  99% {
    align-items: flex-start;
    overflow: hidden;
  }
  100% {
    align-items: initial;
    grid-template-rows: 1fr;
    overflow: visible;
  }
`, E = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", animation: `${A} ${l.A}ms ease-out forwards`, "& > .gml-card-rail-anchor > .gml-card": { minHeight: 0, width: "100%", maxWidth: "none", marginInline: 0 } }, z = { ".gml-card .gml-card__body .block:not([data-fill-image], [data-background-image])": { my: 0, mt: "var(--block-gap, var(--block-margin))" }, ".gml-card .gml-card__body :is(.gml-spacer[data-painted-space] + .block, .gml-spacer[data-painted-space] + :has(> .ProseMirror-gapcursor) + .block):not([data-fill-image], [data-background-image])": { mt: 0 }, '.gml-card :is(.gml-card__body, [data-node-view-content-inner="card"], .gml-grid-cell__content, .gml-blockquote) > .first-block.block': { mt: 0 }, ".gml-card .gml-callout__body > .first-block.block": { mt: "var(--callout-first-child-margin)" } }, D = { ".ProseMirror :is(span, div):has(> .block-reflow-gap)": { display: "block", width: "100%", alignSelf: "stretch", justifySelf: "stretch", flex: "0 0 auto" }, ".ProseMirror :is(span, div):has(> [data-block-reflow-after-space]) + :is(.gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-label-group, .gml-blockquote, .gml-callout, .gml-divider-wrapper, .gml-html-block, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-grid, .gml-table, .block)": { mt: 0 } };
  var H = e.i(830075), M = e.i(584990), R = e.i(645315);
  let O = (0, r.memo)(() => {
    let e2 = (0, d.h)(), r2 = (0, i.N)();
    return (0, t.jsx)(o.B, { styles: (t2) => {
      let o2 = { [`.${l.P}`]: (({ isMobileDevice: e3, isDark: t3 }) => ({ height: "100%", outlineWidth: "0px", lineHeight: (0, f.y)("var(--line-height-body)"), letterSpacing: "var(--letter-spacing-body)", counterReset: "footnote", "--gml-role-letter-spacing": "var(--letter-spacing-body)", ".block-card.is-focused &": { ".is-empty": { "[data-placeholder]:not(.gml-paragraph):not(.gml-bullet):not(.themed-heading)": { _after: u.h }, ".themed-heading[data-placeholder]": { _after: u.g }, ".gml-paragraph[data-placeholder]": { _before: u.h }, ".gml-bullet[data-placeholder]": { _before: u.Z } } }, "--block-margin": (0, f.V)((0, b.l)(e3)), "--heading-block-margin": (0, b._)(e3).default.mt, "--title-block-margin": (0, b._)(e3).default.mt, "--list-item-margin": (0, f.V)(b.i), "--callout-block-margin": (0, b.K)(e3).compact.my, "--callout-first-child-margin": (0, b._)(e3).compact.mt, "--code-font-size": b.u, "@media (min-width: 30em)": { "--code-font-size": b.t }, "@media print": { "--code-font-size": b.t }, "--grid-border": "1px", "--grid-padding": "1.22em", ".block-card": { "&.expandable-node": { "&-selected .expandable-selected": { animation: `${k} 3000ms ease-in-out forwards` }, "&-reset .expandable-selected": { animation: `${x}` } } }, ".block": { my: "var(--block-margin)", fontFamily: "var(--body-font)", fontWeight: "var(--body-font-weight)", color: "var(--body-color)" }, ".gml-table__cell.selectedCell": { position: "relative", _after: { zIndex: 2, position: "absolute", content: '""', insetInlineStart: 0, insetInlineEnd: 0, top: 0, bottom: 0, backgroundColor: "deepocean.100", pointerEvents: "none", opacity: 0.4 } }, ".gml-box": { ".gml-box__flow > :where(.first-block)": { mt: "0rem" }, ".gml-box__flow > :where(.last-block)": { mb: "0rem" }, ".gml-box__flow > .first-block:is(.block-buttonGroup, .block-toggle, .block-math_display)": { mt: 0 }, ".gml-box__flow > .last-block:is(.block-buttonGroup, .block-toggle, .block-math_display)": { mb: 0 }, "&:not(.gml-positioned-textbox) .gml-box__flow > .first-block.block-image": { mt: 0 }, "&:not(.gml-positioned-textbox) .gml-box__flow > .last-block.block-image": { mb: 0 }, ".themed-heading": { width: "100%" }, ".block, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-divider-wrapper, .gml-paragraph:not(.gml-eyebrow):not(.gml-caption), .gml-bullet, .gml-numbered, .gml-todo:not([data-checked]), .gml-blockquote, .gml-divider": { color: "inherit", fontFamily: "inherit" } }, "&.is-nested": { display: "grid", animation: `${A} ${l.A}ms ease-out forwards` }, '[data-node-view-content-inner="cardLayoutItem"], [data-node-view-content-inner="card"]': { "> .first-block": { mt: "0em" }, "> .last-block": { mb: "0em" } }, "a.link": { color: "var(--text-color, var(--link-color))", cursor: "pointer", fontWeight: "bold", textDecoration: "underline", '&[href=""]': { textDecorationStyle: "dashed" }, "&:hover": { color: "var(--text-color, var(--link-color-hover))" }, "&:active": { color: "var(--text-color, var(--link-color-hover))" } }, ".block-toggle": { "&.expandable-node": { "&-selected .toggle": { animation: `${k} 3000ms ease-in-out forwards` }, "&-reset .toggle": { animation: `${x}` } }, '[data-open="false"]': { '[data-node-view-content-inner="toggle"]': { "> :not(:first-child)": { display: "none" } } } }, ...$.M.default, ...P.f.default, ".gml-bullet-wrapper.first-block:where(:not(.gml-card *)), .gml-numbered-wrapper.first-block:where(:not(.gml-card *)), .gml-todo-wrapper.first-block:where(:not(.gml-card *))": { marginTop: (0, f.V)(b.z) }, ...I, ".block-embed, .block-video": { "&.expandable-node": { "&-selected": { ".embed-preview, .embed-viewer, .video-player": { animation: `${k} 3000ms ease-in-out forwards` } }, "&-reset": { ".embed-preview, .embed-viewer, .video-player": { animation: `${x}` } } } }, ".block-image": { "&.expandable-node": { "&-selected": { "[data-selection-ring]": { animation: `${k} 3000ms ease-in-out forwards` } }, "&-reset ": { "[data-selection-ring]": { animation: `${x}` } } } }, "[data-fill-image], [data-background-image]": { margin: 0, "[data-image-node-element]": { borderRadius: 0 } }, ".block-contributors": { ".contributors-list": { fontSize: "1.25em", fontWeight: "bold" } }, ".mention": { bgColor: "var(--accent-color-background-muted)", color: "var(--body-color)" }, ".block-gallery": { "&.gallery-layout-flex": { ".add-image": { mb: "calc(0.75 * var(--grid-padding))" } }, mx: "calc(-1 * var(--grid-padding))", my: "calc(-0.25 * var(--grid-padding))", ".gallery": { px: "var(--grid-padding)", py: "calc(0.75 * var(--grid-padding))", border: "1px solid", borderColor: "transparent", borderRadius: "var(--box-border-radius)", [`&.${h.n}`]: { border: "1px dashed var(--chakra-colors-trueblue-300) !important", backgroundColor: "var(--chakra-colors-trueblue-50) !important", ".gallery-placeholder": { pointerEvents: "none" } } }, "&.is-focused, &.is-empty": { ".gallery": { backgroundColor: `${t3 ? L.f.DARK_BG : L.f.LIGHT_BG}` } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".add-image": { opacity: 1 } }, "&.expandable-node": { "&-selected .gallery": { animation: `${k} 3000ms ease-in-out forwards` }, "&-reset .gallery": { animation: `${x}` } } }, ...y, ...{ ".block-smartLayout": { '[data-node-view-content-outer="smartLayout"]': { display: "contents" }, '[data-node-view-content-inner="smartLayout"]': { display: "contents" }, "[data-selection-ring]": { outlineStyle: "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)" }, '[data-selection-ring="padded"]': { outlineOffset: "0.25em", ".add-button": { m: "-0.25em" } }, "&:not(.is-focused)": { "[data-content-empty=true] > [data-node-view-content]": { height: 0, "[data-placeholder]::after": { display: "none" } } }, "&.is-focused": { "[data-content-empty=true]": { "[placeholder]::before": u.h } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".is-editable": { "[data-selection-ring]": { outlineStyle: "solid" }, ".add-button": { opacity: 1 } } } }, ".node-smartLayoutCell": { display: "contents", "> [data-node-view-wrapper]": { display: "contents" }, '> .is-comment-highlighted [data-content-reference]:not([data-node-view-content-inner="smartLayoutCell"] *)': { boxShadow: `inset 0 0 0 9999px ${(0, C.f)(T.K.colors.yellow[200], 0.25)}` }, "--heading-placeholder": (0, u.l)(_.X._({ id: "HX5SVx" })), '[data-node-view-content-inner="smartLayoutCell"] > .first-block': { mt: [0, 0] }, '[data-node-view-content-inner="smartLayoutCell"] > .last-block': { mb: [0, 0] }, ".slash-menu-prompt": { display: "none" }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, b._)(e3).tight }, ".block-paragraph, .gml-paragraph-wrapper": { ...(0, b.K)(e3).tight } }, ".smart-layout-cell-not-emphasized  > [data-content-reference], .smart-layout-cell-not-emphasized [data-smart-layout-emphasis]": { opacity: 0.5 } }, ...{ ".block-grid": { mx: "calc(-1 * var(--grid-padding))", '[data-node-view-content-outer="grid"]': { display: "contents" }, '[data-node-view-content-inner="grid"]': { display: "contents" }, "[data-selection-ring]": { outlineStyle: "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)" }, '[data-selection-ring="extra-padded"]': { outlineOffset: "0em" }, "&:not(.is-focused)": { "[data-content-empty=true] > [data-node-view-content]": { height: 0, "[data-placeholder]::after": { display: "none" } } }, "&.is-focused": { "[data-content-empty=true]": { "[placeholder]::before": u.h } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".is-editable": { "[data-selection-ring]": { outlineStyle: "solid" } } }, ".grid-nested-full-bleed": { height: "100%" }, ".grid-nested": { marginInline: "calc(var(--grid-padding) / 2)" }, ".grid-item-vertical": { paddingInlineStart: "calc(var(--grid-padding) / 2)", paddingInlineEnd: "calc(var(--grid-padding) / 2)", paddingTop: "calc(var(--grid-padding) / 2)", paddingBottom: "calc(var(--grid-padding) / 2)", "&.subgrid-parent": { paddingTop: "0", paddingBottom: "0" } }, ".grid-item-horizontal": { paddingInlineStart: "calc(var(--grid-padding) / 2)", paddingInlineEnd: "calc(var(--grid-padding) / 2)", paddingTop: "calc(var(--grid-padding) / 2)", paddingBottom: "calc(var(--grid-padding) / 2)", "&.subgrid-parent": { paddingTop: "0", paddingBottom: "0" } }, ".grid-item-cell-style-none, .grid-item-full-bleed": { paddingX: "var(--grid-padding)" } }, ".node-gridItem": { display: "contents", "> [data-node-view-wrapper]": { display: "contents" }, '[data-node-view-content-inner="gridItem"]': { height: "100%" }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".cell-edge-control": { opacity: 1 } }, "--heading-placeholder": (0, u.l)(_.X._({ id: "HX5SVx" })), ".subgrid-parent > [data-node-view-content]": { height: "100%", ".block-grid": { height: "100%" }, '> [data-node-view-content-inner="gridItem"]': { height: "100%", "> .first-block": { mt: [0, 0] }, "> .last-block": { mb: [0, 0] } } }, ".slash-menu-prompt": { display: "none" }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, b._)(e3).tight }, ".block-paragraph, .gml-paragraph-wrapper": { ...(0, b.K)(e3).tight } }, ".grid-item-not-emphasized  > [data-content-reference], .grid-item-not-emphasized [data-grid-emphasis]": { opacity: 0.5 }, "[data-spacer-cell]": { minHeight: "1.5em", "[data-placeholder]::after": { display: "none" } } }, ".block-gridLayout": { mx: "calc(-1 * var(--grid-padding))", ".layout-content": { display: "contents", "> div": { display: "contents" } }, ".grid-cell": { position: "relative", height: "100%", paddingX: "var(--grid-padding)", display: "flex", flexDirection: "column", outlineWidth: "1px", outlineStyle: "none", outlineColor: "var(--grid-outline-color)", ".block-gallery": { my: "0" } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".is-editable": { ".grid-cell": { outlineStyle: "solid" } }, ".add-column": { opacity: 1 } } }, ".node-cardLayoutItem, .node-cardAccentLayoutItem": { position: "relative", display: "flex", flexDirection: "column", justifyContent: "stretch", minWidth: 0, minHeight: 0, "> [data-node-view-wrapper]": { position: "relative", height: "100%", width: "100%" } }, ".node-cardNotes": { display: "none" }, ".block-table": { table: { '[data-node-view-content-inner="table"]': { display: "contents", '[data-node-view-content-inner="tableRow"]': { display: "contents" }, td: { verticalAlign: "top", ".block-heading [data-placeholder]::before, .gml-heading-wrapper [data-placeholder]::before": { display: "none" } } } }, td: { minWidth: "3em", paddingX: "1em", position: g.o ? "static" : "relative", ".block, .block-paragraph, .block-heading, .block-title, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-blockquote, .gml-callout": { maxWidth: e3 ? "75vw" : void 0 }, ".block, .block-paragraph, .block-heading, .block-title, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-paragraph, .gml-heading, .gml-title, .gml-bullet, .gml-numbered, .gml-todo:not([data-checked]), .gml-blockquote": { color: "var(--table-cell-text-color, var(--body-color))" }, "&:not(:first-of-type)": { borderInlineStart: "1px solid transparent" } }, ".selectedCell:after": { zIndex: 2, position: "absolute", content: '""', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: "trueblue.100", pointerEvents: "none", opacity: 0.4 }, "&.is-focused, &:hover": { '.themed-table[data-table-style="striped"], .themed-table[data-table-style="bordered"], .themed-table[data-table-style="vertical"]': { "td:not(:first-of-type)": { borderInlineStart: "1px solid var(--grid-outline-color)" } }, '.themed-table[data-table-style="horizontal"], .themed-table[data-table-style="outer"], .themed-table[data-table-style="none"]': { "td:not(:first-of-type)": { borderInlineStart: "1px dashed var(--grid-outline-color)" } } } }, ".footnote-label": { textDecoration: "underline", textDecorationColor: "var(--link-color)", _hover: { bgColor: "var(--accent-color-background-muted)", color: "gray.700", borderRadius: "sm" } }, ".footnote": { color: "var(--link-color)", _hover: { _after: { bgColor: "var(--accent-color-background-muted)", color: "gray.700" } } }, ".node-emoji": { color: "initial" }, ".node-gridLayout": { ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, b._)(e3).compact } }, ".node-gridLayout :is(.block-paragraph, .gml-paragraph-wrapper)": { ...(0, b.K)(e3).compact }, ".gml-grid-cell:where(:not(.gml-card *))": { ".gml-heading-wrapper, .gml-title-wrapper": { ...(0, b._)(e3).tight }, ".gml-paragraph-wrapper": { ...(0, b.K)(e3).tight }, ".gml-grid-cell__content": { "> .first-block": { mt: 0 }, "> .last-block": { mb: 0 } } }, ".block-table td": { ".block, .block-paragraph, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper": { ...(0, b.K)(e3).tight, "&.first-block": { mt: (0, b.K)(e3).tight.my } }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, b._)(e3).tight } }, ".gml-box .block-table td > .first-block": { mt: "0rem" }, ".gml-box .block-table td > .last-block": { mb: "0rem" }, '[data-node-view-content-inner="card"]:not(:has(> .node-cardAccentLayoutItem)) [data-node-view-content-inner="cardLayoutItem"] > .first-block:not(.last-block)': { "&.block-heading, &.block-title, &.gml-heading-wrapper, &.gml-title-wrapper": { "&:not(:has(+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper, + .node-gridLayout))": { mb: (0, b._)(e3).relaxed.mb } } }, '[data-node-view-content-inner="cardLayoutItem"] > .first-block:not(.last-block)': { "&.block-paragraph, &.gml-paragraph-wrapper": { ...(0, b.K)(e3).compact, "+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper": { mt: (0, b._)(e3).compact.mt } } }, ".block-heading:has(h1, h2, h3, h4):where(:not(.gml-card *)) + .block-heading:has(h1, h2, h3, h4)": { mt: (0, b._)(e3).superTight.mt }, ".gml-heading-wrapper:has(h1, h2, h3, h4):where(:not(.gml-card *)) + .gml-heading-wrapper:has(h1, h2, h3, h4)": { mt: (0, b._)(e3).superTight.mt }, ".block-heading:has(+ .block-heading):where(:not(.gml-card *))": { mb: (0, b._)(e3).superTight.mb }, ".gml-heading-wrapper:has(+ .gml-heading-wrapper):where(:not(.gml-card *))": { mb: (0, b._)(e3).superTight.mb }, ".gml-label-group:has(+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper):where(:not(.gml-card *))": { mb: (0, b._)(e3).superTight.mb }, ".gml-label-group + :is(.block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper):where(:not(.gml-card *))": { mt: (0, b._)(e3).superTight.mt } }))({ isMobileDevice: e2, isDark: r2 }), ".gml-card .gml-card__body": { counterReset: "footnote" }, ".gml-card[data-overflow-mode='fluid-present']": { height: "auto" }, ".gml-card[data-seamless]": { paddingLeft: "var(--doc-padding-left, 0px)", paddingRight: "var(--doc-padding-right, 0px)" }, ...z, ...D, [`.${l.N}.is-nested`]: E, [`body:not([style*='cursor']) .${l.N}[${R.o}]`]: { cursor: "default", ".gml-card__canvas": { cursor: "auto" } }, [`.${H.J}`]: p, [`.${M.l}`]: p, [`.${n.Q}`]: n.L };
      return (0, a.f)(o2)(t2);
    } });
  });
  O.displayName = "GlobalCardStyles", e.s(["f", 0, O], 583170);
}, 79657, (e) => {
  "use strict";
  e.i(158417);
  var t = e.i(72611), a = e.i(654597), o = e.i(755453), r = e.i(551880), i = e.i(419020), l = e.i(772054);
  e.i(75524);
  var n = e.i(353865), d = e.i(576826);
  let c = () => new Promise((e2) => requestAnimationFrame(() => e2())), s = (e2) => {
    let t2 = () => "function" == typeof e2.decode ? e2.decode().catch(() => void 0) : Promise.resolve();
    return e2.complete ? t2() : new Promise((a2) => {
      let o2 = () => {
        e2.removeEventListener("load", o2), e2.removeEventListener("error", o2), t2().then(a2);
      };
      e2.addEventListener("load", o2), e2.addEventListener("error", o2);
    });
  };
  async function m({ root: e2 = document, timeoutMs: t2 = 15e3 } = {}) {
    await c();
    let a2 = Array.from(e2.querySelectorAll("[data-card-id] .gml-card__canvas img[src]")), o2 = Promise.all([document.fonts?.ready?.then(() => void 0) ?? Promise.resolve(), ...a2.map(s)]).then(() => void 0);
    await new Promise((e3) => {
      let a3 = setTimeout(e3, t2);
      o2.then(() => {
        clearTimeout(a3), e3();
      });
    }), await c();
  }
  async function p({ editor: e2, store: c2 }) {
    if (!(0, d.T)(e2.state.doc)) return;
    let s2 = c2.getState(), g = (0, r.xR)(s2);
    if (!g?.scaleContentToFit || !g.cardDimensions) return;
    let h = (0, t.f)(g) ?? (0, l.j)((0, r.Uf)(s2));
    if (!h) return;
    let b = (0, r.UK)(s2), u = (0, i.Q)({ minFontPt: g.minFontPt, bodyNormalPt: b ? (0, a.f)(b)["body-normal"] : 0 }), f = e2.view.dom;
    await m({ root: f }), e2.isDestroyed || (0, o.findChildrenInRange)(e2.state.doc, { from: 0, to: e2.state.doc.content.size }, n.U).forEach(({ node: t2, pos: a2 }) => {
      let o2 = f.querySelector(`[data-card-id="${t2.attrs.id}"] .gml-card__canvas`);
      o2 instanceof HTMLElement && (0, i.U)({ editor: e2, pos: a2, canvasEl: o2, canvasHeightPx: h.heightPx, floor: u });
    });
  }
  e.s(["f", 0, p]);
}, 814055, (e, t, a) => {
  "use strict";
  Object.defineProperty(a, "__esModule", { value: true }), a.collectContentFontIds = a.collectThemeFontIds = void 0, a.collectThemeFontIds = (e2) => {
    var t2, a2;
    let o2 = /* @__PURE__ */ new Set();
    for (let a3 of (e2.headingFont && o2.add(e2.headingFont), e2.bodyFont && o2.add(e2.bodyFont), Object.values(null != (t2 = e2.contentFontIds) ? t2 : {}))) if (Array.isArray(a3)) for (let e3 of a3) e3 && "string" == typeof e3 && o2.add(e3);
    let r2 = null == (a2 = e2.config) ? void 0 : a2.roleStyles;
    if (r2) for (let e3 of Object.values(r2)) (null == e3 ? void 0 : e3.font) && o2.add(e3.font);
    return [...o2].sort();
  };
  let o = (e2, t2) => {
    if ("string" != typeof e2) return;
    let a2 = e2.trim();
    a2 && t2.add(a2);
  }, r = (e2, t2) => {
    if (!e2 || "object" != typeof e2) return;
    let { attrs: a2, marks: i, content: l } = e2;
    if (a2 && "object" == typeof a2 && o(a2.fontId, t2), Array.isArray(i)) for (let e3 of i) {
      if (!e3 || "object" != typeof e3) continue;
      let { type: a3, attrs: r2 } = e3;
      "textStyle" === a3 && r2 && "object" == typeof r2 && o(r2.fontId, t2);
    }
    if (Array.isArray(l)) for (let e3 of l) r(e3, t2);
  };
  a.collectContentFontIds = (e2) => {
    let t2 = /* @__PURE__ */ new Set();
    return r(e2, t2), [...t2].sort();
  };
}]);
