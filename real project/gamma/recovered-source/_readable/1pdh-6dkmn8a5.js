;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "a1389f3a-b187-7446-4d25-cd2883b768e3");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 851427, (e) => {
  "use strict";
  var t = e.i(85547), a = e.i(977581);
  e.s(["f", 0, (e2, o) => {
    let r = e2.state.doc.content.content[0].content.content[0].attrs.id, i = e2.state.doc.resolve(o), n = e2.state.doc.nodeAt(o);
    if (n?.type.name === "card" && 1 === i.depth) return n.attrs.id;
    let l = (0, a.$)(i, (e3, a2) => "card" === e3.type.name && a2 <= t.g);
    return l ? l.node.attrs.id : r;
  }]);
}, 282279, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(428683), o = e.i(613616), r = e.i(131254), i = e.i(191788), n = e.i(325059), l = e.i(418755), d = e.i(546257), c = e.i(218945), s = e.i(781376), m = e.i(853361);
  let p = (e2) => {
    if (!e2) return;
    let t2 = { base: s.y + 99, sm: s.y + 175, md: s.y + 300, lg: s.y + 450 };
    return e2 <= t2.base ? "base" : e2 <= t2.sm ? "sm" : e2 <= t2.md ? "md" : e2 <= t2.lg ? "lg" : "xl";
  };
  e.s(["X", 0, ({ setWidth: e2, width: p2, minWidth: g = s.y, position: u, panelPosition: h, onClose: b, panelRef: f, initialWidth: y, isDragging: v, setIsDragging: w }) => {
    let k = (0, n.i)(), x = (0, i.useMemo)(() => (0, d.f)(), []) > 0 && u === (k ? "left" : "right"), { onResize: S } = (({ position: e3 }) => {
      let t2 = (0, l.t)();
      return { onResize: (0, i.useCallback)((a2) => {
        t2((0, m.u)({ position: e3, width: a2 }));
      }, [t2, e3]) };
    })({ position: h }), _ = (0, c.C)(), C = _ ? "whiteAlpha.200" : "blackAlpha.200", [T, L] = (0, i.useState)(p2), [I, E] = (0, i.useState)(null), z = (0, i.useMemo)(() => (0, r.default)((e3) => {
      let t2;
      if ("left" === u) {
        let a3 = I - T;
        t2 = e3.clientX - a3;
      } else t2 = -((e3.clientX - I) * 1) + T;
      let a2 = Math.min(Math.max(t2, g), s.$);
      t2 <= s.N ? (f.current.style.transitionProperty = "width", f.current.style.transitionDuration = "var(--chakra-transition-duration-normal)", a2 = 0) : a2 > g && (f.current.style.transitionProperty = "", f.current.style.transitionDuration = ""), S(a2), f.current.style.width = `${a2}px`;
    }, 30), [g, S, f, u, I, T]), A = (0, i.useCallback)(() => {
      w(false), E(null);
      let t2 = f.current.style.width;
      "0px" === t2 ? (b(), e2(y)) : e2(parseInt(t2.replace("px", ""), 10)), f.current.style.transitionProperty = "", f.current.style.transitionDuration = "", window.removeEventListener("mousemove", z), window.removeEventListener("mouseup", A);
    }, [z, y, b, f, w, e2]), D = (0, i.useCallback)((e3) => {
      e3.preventDefault(), w(true), E(e3.clientX), L(p2);
    }, [w, p2]);
    (0, i.useEffect)(() => (I && (window.addEventListener("mousemove", z), window.addEventListener("mouseup", A)), () => {
      window.removeEventListener("mousemove", z), window.removeEventListener("mouseup", A);
    }), [z, A, I]);
    let $ = x ? { position: "relative" } : { ["left" === u ? "right" : "left"]: -4, position: "absolute" };
    return (0, t.jsx)(o.f, { h: "100%", flexShrink: 0, bg: x ? _ ? "elevation.5" : "gray.200" : v ? C : "transparent", w: x ? 2 : 4, justifyContent: "center", alignItems: "center", cursor: "col-resize", _hover: { bg: x ? _ ? "elevation.6" : "gray.400" : C }, transitionProperty: "common", transitionDuration: "normal", role: "group", onMouseDown: D, display: ["none", "none", "none", "flex"], ...$, children: !x && (0, t.jsx)(a.f, { bg: "white", borderRadius: "full", w: 1, h: 10, opacity: v ? 1 : ".5", transitionProperty: "common", transitionDuration: "normal", _groupHover: { opacity: 1 } }) });
  }, "G", 0, p, "I", 0, (e2) => p((0, l.g)((0, m.X)(e2)))]);
}, 45139, (e) => {
  "use strict";
  var t = e.i(367792), a = e.i(54120), o = e.i(655650), r = e.i(576897);
  let i = "staging" === t.S.APPLICATION_ENVIRONMENT && t.S.API_HOST.endsWith("api-custom-backend.staging.gamma.app");
  e.s(["f", 0, (e2, n = true) => ({ DOC_ID: e2, SCHEMA_VERSION: String(o.f), SHARE_TOKEN: t.S.SHARE_TOKEN, ...(0, r.v)() ? { FOLLOW_LINK: "true" } : {}, ...i ? { API_HOST: t.S.API_HOST } : {}, ...n && (0, a.f)().hasCachedCopy(e2) ? { HAS_LOCAL_STATE: "true" } : {} })]);
}, 52714, (e) => {
  "use strict";
  let t, a, o;
  var r = e.i(191788), i = e.i(367792);
  e.i(144786);
  var n = e.i(731378), l = e.i(418755);
  e.A(513918).then((e2) => {
    t = e2.applyDevTools, a = e2.removeDevTools, o = e2.appendNewHistoryEntry;
  }), e.s(["f", 0, (e2) => {
    let d = (0, l.g)(n.v);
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
  var t = e.i(391398), a = e.i(991988), o = e.i(707065), r = e.i(191788), i = e.i(283591), n = e.i(85547), l = e.i(685290), d = e.i(136484);
  let c = { fontSize: "var(--chakra-fontSizes-sm) !important", fontFamily: "var(--chakra-fonts-body), sans-serif !important", fontWeight: "500 !important", lineHeight: "1.5 !important", textTransform: "none", letterSpacing: "normal !important", textAlign: "start !important", margin: "0 !important", color: "var(--chakra-colors-gray-800) !important", background: "none !important", blockquote: { borderLeftWidth: "0px !important", borderLeftStyle: "solid !important", borderLeftColor: "transparent !important", padding: "0 !important", color: "var(--chakra-colors-gray-800) !important", fontStyle: "normal !important" }, border: "0 none !important", padding: "0 !important", content: '""' }, s = { ...c, color: "var(--chakra-colors-blue-500) !important", "&:hover": { textDecoration: "underline" }, cursor: "pointer" }, m = { "p,h1,h2,h3,h4,h5,h6, .title, .section-title": { ...c, margin: 0 }, a: s, "ul, ol": { marginLeft: "1.2em", marginTop: "0.25em", marginBottom: "0.25em", color: "inherit" }, "li > ul, li > ol": { marginTop: 0, marginBottom: 0 }, blockquote: { borderLeft: "3px solid var(--chakra-colors-gray-200)", paddingLeft: "0.5em" }, color: "var(--chakra-colors-gray-800) !important", wordBreak: "break-word", lineHeight: "1.5 !important", letterSpacing: "normal !important", ".mention": { bgColor: "trueblue.50", whiteSpace: "break-spaces" }, ".block-codeBlock": { pre: { color: "var(--chakra-colors-gray-800)", background: "var(--chakra-colors-gray-100)", borderRadius: "md", code: { padding: ".75em 1em" } } }, code: { backgroundColor: "var(--chakra-colors-gray-100)", color: "var(--chakra-colors-gray-800)" } }, p = { fontFamily: "var(--chakra-fonts-body) !important", fontWeight: "500", "@media screen and (max-width: 30rem)": { ".controls-wrapper": {} }, "@media screen and (min-width: 30rem)": { ".controls-wrapper": { paddingInlineStart: "var(--comment-padding)" }, ".controls-wrapper__gridLayout, .controls-wrapper__gallery": { paddingInlineStart: "calc(-1 * var(--grid-padding) + var(--comment-padding))" } }, ".comments-list": { ".comments-sign-up": { a: { ...c, ...s, fontSize: "xs", color: "gray.500", fontWeight: "bold", "&:hover": { color: "gray.500", textDecoration: "underline" } } }, ".comment": { ".reactions-row ul": { marginInlineStart: "auto" }, ".comment-date": { fontSize: "var(--chakra-fontSizes-xs) !important", color: "var(--chakra-colors-gray-500) !important" }, ...m }, ".block-image": { "&.is-focused": { "img, .image, .placeholder": { boxShadow: "var(--chakra-shadows-outline)" } } }, ".block-target-html": { "p,h1,h2,h3,h4,h5,h6,blockquote,ol,ul,li, .title, .section-title": { ...c, "::after": c }, a: { ...s }, li: { margin: "0 !important", padding: "0 !important", listStyle: "none !important", p: { margin: 0 } }, img: { maxWidth: "200px", maxHeight: "80px" } } }, ".comment-editor .ProseMirror": { ...m, [`
      @media only screen and (max-device-width: 812px) and (-webkit-min-device-pixel-ratio: 2),
      @media only screen and (max-device-width: 812px) and (-webkit-min-device-pixel-ratio: 3),
      @media only screen and (max-device-width: 640px) and (-webkit-min-device-pixel-ratio: 4)
    `]: { fontSize: "16px  !important" }, padding: "12px", borderRadius: "5px", "&.focus-visible": { boxShadow: "0 0 0 2px rgb(49, 130, 206)" }, "a.image-link": { pointerEvents: "none" } } };
  var g = e.i(650292), u = e.i(912960), h = e.i(51913), b = e.i(154759), f = e.i(878410);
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
  var S = e.i(408122), _ = e.i(10736);
  let C = { ".block-math_display": { fontSize: "1.125em" }, 'div[data-node-type="math_display"]': { fontSize: "1em", "&.ProseMirror-selectednode": { fontSize: "1rem", lineHeight: "1.5" }, ".katex": { whiteSpace: "normal" } }, ".block-math_display + span:has(> .ProseMirror-gapcursor), span:has(> .ProseMirror-gapcursor):has(+ .block-math_display)": { fontSize: "1rem", lineHeight: "1.5" }, [`.${_.$} & span[data-node-type="math_inline"] .math-render`]: { paddingInlineEnd: "0.15em" }, 'span[data-node-type="math_inline"]': { "&.ProseMirror-selectednode": { marginY: "-0.25em" } }, 'div[data-node-type="math_display"], span[data-node-type="math_inline"]': { "&.ProseMirror-selectednode": { boxShadow: "outline", borderRadius: "var(--box-border-radius)", backgroundColor: "gray.50", padding: ".25em", marginX: "3px", ".math-src": { color: "gray.600" } } } };
  var T = e.i(337130);
  e.i(828525);
  var L = e.i(180962);
  e.i(871968);
  var I = e.i(393642), E = e.i(810983), z = e.i(122488);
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
`, D = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", animation: `${A} ${n.A}ms ease-out forwards`, "& > .gml-card-rail-anchor > .gml-card": { minHeight: 0, width: "100%", maxWidth: "none", marginInline: 0 } }, $ = { ".gml-card .gml-card__body .block:not([data-fill-image], [data-background-image])": { my: 0, mt: "var(--block-gap, var(--block-margin))" }, ".gml-card .gml-card__body :is(.gml-spacer[data-painted-space] + .block, .gml-spacer[data-painted-space] + :has(> .ProseMirror-gapcursor) + .block):not([data-fill-image], [data-background-image])": { mt: 0 }, '.gml-card :is(.gml-card__body, [data-node-view-content-inner="card"], .gml-grid-cell__content, .gml-blockquote) > .first-block.block': { mt: 0 }, ".gml-card .gml-callout__body > .first-block.block": { mt: "var(--callout-first-child-margin)" } }, F = { ".ProseMirror :is(span, div):has(> .block-reflow-gap)": { display: "block", width: "100%", alignSelf: "stretch", justifySelf: "stretch", flex: "0 0 auto" }, ".ProseMirror :is(span, div):has(> [data-block-reflow-after-space]) + :is(.gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-label-group, .gml-blockquote, .gml-callout, .gml-divider-wrapper, .gml-html-block, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-grid, .gml-table, .block)": { mt: 0 } };
  var R = e.i(830075), H = e.i(584990), P = e.i(645315);
  let M = (0, r.memo)(() => {
    let e2 = (0, d.h)(), r2 = (0, i.N)();
    return (0, t.jsx)(o.B, { styles: (t2) => {
      let o2 = { [`.${n.P}`]: (({ isMobileDevice: e3, isDark: t3 }) => ({ height: "100%", outlineWidth: "0px", lineHeight: (0, f.y)("var(--line-height-body)"), letterSpacing: "var(--letter-spacing-body)", counterReset: "footnote", "--gml-role-letter-spacing": "var(--letter-spacing-body)", ".block-card.is-focused &": { ".is-empty": { "[data-placeholder]:not(.gml-paragraph):not(.gml-bullet):not(.themed-heading)": { _after: b.h }, ".themed-heading[data-placeholder]": { _after: b.g }, ".gml-paragraph[data-placeholder]": { _before: b.h }, ".gml-bullet[data-placeholder]": { _before: b.Z } } }, "--block-margin": (0, f.V)((0, h.l)(e3)), "--heading-block-margin": (0, h._)(e3).default.mt, "--title-block-margin": (0, h._)(e3).default.mt, "--list-item-margin": (0, f.V)(h.i), "--callout-block-margin": (0, h.K)(e3).compact.my, "--callout-first-child-margin": (0, h._)(e3).compact.mt, "--code-font-size": h.u, "@media (min-width: 30em)": { "--code-font-size": h.t }, "@media print": { "--code-font-size": h.t }, "--grid-border": "1px", "--grid-padding": "1.22em", ".block-card": { "&.expandable-node": { "&-selected .expandable-selected": { animation: `${k} 3000ms ease-in-out forwards` }, "&-reset .expandable-selected": { animation: `${x}` } } }, ".block": { my: "var(--block-margin)", fontFamily: "var(--body-font)", fontWeight: "var(--body-font-weight)", color: "var(--body-color)" }, ".gml-table__cell.selectedCell": { position: "relative", _after: { zIndex: 2, position: "absolute", content: '""', insetInlineStart: 0, insetInlineEnd: 0, top: 0, bottom: 0, backgroundColor: "deepocean.100", pointerEvents: "none", opacity: 0.4 } }, ".gml-box": { ".gml-box__flow > :where(.first-block)": { mt: "0rem" }, ".gml-box__flow > :where(.last-block)": { mb: "0rem" }, ".gml-box__flow > .first-block:is(.block-buttonGroup, .block-toggle, .block-math_display)": { mt: 0 }, ".gml-box__flow > .last-block:is(.block-buttonGroup, .block-toggle, .block-math_display)": { mb: 0 }, "&:not(.gml-positioned-textbox) .gml-box__flow > .first-block.block-image": { mt: 0 }, "&:not(.gml-positioned-textbox) .gml-box__flow > .last-block.block-image": { mb: 0 }, ".themed-heading": { width: "100%" }, ".block, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-divider-wrapper, .gml-paragraph:not(.gml-eyebrow):not(.gml-caption), .gml-bullet, .gml-numbered, .gml-todo:not([data-checked]), .gml-blockquote, .gml-divider": { color: "inherit", fontFamily: "inherit" } }, "&.is-nested": { display: "grid", animation: `${A} ${n.A}ms ease-out forwards` }, '[data-node-view-content-inner="cardLayoutItem"], [data-node-view-content-inner="card"]': { "> .first-block": { mt: "0em" }, "> .last-block": { mb: "0em" } }, "a.link": { color: "var(--text-color, var(--link-color))", cursor: "pointer", fontWeight: "bold", textDecoration: "underline", '&[href=""]': { textDecorationStyle: "dashed" }, "&:hover": { color: "var(--text-color, var(--link-color-hover))" }, "&:active": { color: "var(--text-color, var(--link-color-hover))" } }, ".block-toggle": { "&.expandable-node": { "&-selected .toggle": { animation: `${k} 3000ms ease-in-out forwards` }, "&-reset .toggle": { animation: `${x}` } }, '[data-open="false"]': { '[data-node-view-content-inner="toggle"]': { "> :not(:first-child)": { display: "none" } } } }, ...E.M.default, ...z.f.default, ".gml-bullet-wrapper.first-block:where(:not(.gml-card *)), .gml-numbered-wrapper.first-block:where(:not(.gml-card *)), .gml-todo-wrapper.first-block:where(:not(.gml-card *))": { marginTop: (0, f.V)(h.z) }, ...C, ".block-embed, .block-video": { "&.expandable-node": { "&-selected": { ".embed-preview, .embed-viewer, .video-player": { animation: `${k} 3000ms ease-in-out forwards` } }, "&-reset": { ".embed-preview, .embed-viewer, .video-player": { animation: `${x}` } } } }, ".block-image": { "&.expandable-node": { "&-selected": { "[data-selection-ring]": { animation: `${k} 3000ms ease-in-out forwards` } }, "&-reset ": { "[data-selection-ring]": { animation: `${x}` } } } }, "[data-fill-image], [data-background-image]": { margin: 0, "[data-image-node-element]": { borderRadius: 0 } }, ".block-contributors": { ".contributors-list": { fontSize: "1.25em", fontWeight: "bold" } }, ".mention": { bgColor: "var(--accent-color-background-muted)", color: "var(--body-color)" }, ".block-gallery": { "&.gallery-layout-flex": { ".add-image": { mb: "calc(0.75 * var(--grid-padding))" } }, mx: "calc(-1 * var(--grid-padding))", my: "calc(-0.25 * var(--grid-padding))", ".gallery": { px: "var(--grid-padding)", py: "calc(0.75 * var(--grid-padding))", border: "1px solid", borderColor: "transparent", borderRadius: "var(--box-border-radius)", [`&.${u.n}`]: { border: "1px dashed var(--chakra-colors-trueblue-300) !important", backgroundColor: "var(--chakra-colors-trueblue-50) !important", ".gallery-placeholder": { pointerEvents: "none" } } }, "&.is-focused, &.is-empty": { ".gallery": { backgroundColor: `${t3 ? T.f.DARK_BG : T.f.LIGHT_BG}` } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".add-image": { opacity: 1 } }, "&.expandable-node": { "&-selected .gallery": { animation: `${k} 3000ms ease-in-out forwards` }, "&-reset .gallery": { animation: `${x}` } } }, ...y, ...{ ".block-smartLayout": { '[data-node-view-content-outer="smartLayout"]': { display: "contents" }, '[data-node-view-content-inner="smartLayout"]': { display: "contents" }, "[data-selection-ring]": { outlineStyle: "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)" }, '[data-selection-ring="padded"]': { outlineOffset: "0.25em", ".add-button": { m: "-0.25em" } }, "&:not(.is-focused)": { "[data-content-empty=true] > [data-node-view-content]": { height: 0, "[data-placeholder]::after": { display: "none" } } }, "&.is-focused": { "[data-content-empty=true]": { "[placeholder]::before": b.h } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".is-editable": { "[data-selection-ring]": { outlineStyle: "solid" }, ".add-button": { opacity: 1 } } } }, ".node-smartLayoutCell": { display: "contents", "> [data-node-view-wrapper]": { display: "contents" }, '> .is-comment-highlighted [data-content-reference]:not([data-node-view-content-inner="smartLayoutCell"] *)': { boxShadow: `inset 0 0 0 9999px ${(0, I.f)(L.K.colors.yellow[200], 0.25)}` }, "--heading-placeholder": (0, b.l)(S.X._({ id: "HX5SVx" })), '[data-node-view-content-inner="smartLayoutCell"] > .first-block': { mt: [0, 0] }, '[data-node-view-content-inner="smartLayoutCell"] > .last-block': { mb: [0, 0] }, ".slash-menu-prompt": { display: "none" }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight }, ".block-paragraph, .gml-paragraph-wrapper": { ...(0, h.K)(e3).tight } }, ".smart-layout-cell-not-emphasized  > [data-content-reference], .smart-layout-cell-not-emphasized [data-smart-layout-emphasis]": { opacity: 0.5 } }, ...{ ".block-grid": { mx: "calc(-1 * var(--grid-padding))", '[data-node-view-content-outer="grid"]': { display: "contents" }, '[data-node-view-content-inner="grid"]': { display: "contents" }, "[data-selection-ring]": { outlineStyle: "none", outlineWidth: "1px", outlineColor: "var(--grid-outline-color)" }, '[data-selection-ring="extra-padded"]': { outlineOffset: "0em" }, "&:not(.is-focused)": { "[data-content-empty=true] > [data-node-view-content]": { height: 0, "[data-placeholder]::after": { display: "none" } } }, "&.is-focused": { "[data-content-empty=true]": { "[placeholder]::before": b.h } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".is-editable": { "[data-selection-ring]": { outlineStyle: "solid" } } }, ".grid-nested-full-bleed": { height: "100%" }, ".grid-nested": { marginInline: "calc(var(--grid-padding) / 2)" }, ".grid-item-vertical": { paddingInlineStart: "calc(var(--grid-padding) / 2)", paddingInlineEnd: "calc(var(--grid-padding) / 2)", paddingTop: "calc(var(--grid-padding) / 2)", paddingBottom: "calc(var(--grid-padding) / 2)", "&.subgrid-parent": { paddingTop: "0", paddingBottom: "0" } }, ".grid-item-horizontal": { paddingInlineStart: "calc(var(--grid-padding) / 2)", paddingInlineEnd: "calc(var(--grid-padding) / 2)", paddingTop: "calc(var(--grid-padding) / 2)", paddingBottom: "calc(var(--grid-padding) / 2)", "&.subgrid-parent": { paddingTop: "0", paddingBottom: "0" } }, ".grid-item-cell-style-none, .grid-item-full-bleed": { paddingX: "var(--grid-padding)" } }, ".node-gridItem": { display: "contents", "> [data-node-view-wrapper]": { display: "contents" }, '[data-node-view-content-inner="gridItem"]': { height: "100%" }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".cell-edge-control": { opacity: 1 } }, "--heading-placeholder": (0, b.l)(S.X._({ id: "HX5SVx" })), ".subgrid-parent > [data-node-view-content]": { height: "100%", ".block-grid": { height: "100%" }, '> [data-node-view-content-inner="gridItem"]': { height: "100%", "> .first-block": { mt: [0, 0] }, "> .last-block": { mb: [0, 0] } } }, ".slash-menu-prompt": { display: "none" }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight }, ".block-paragraph, .gml-paragraph-wrapper": { ...(0, h.K)(e3).tight } }, ".grid-item-not-emphasized  > [data-content-reference], .grid-item-not-emphasized [data-grid-emphasis]": { opacity: 0.5 }, "[data-spacer-cell]": { minHeight: "1.5em", "[data-placeholder]::after": { display: "none" } } }, ".block-gridLayout": { mx: "calc(-1 * var(--grid-padding))", ".layout-content": { display: "contents", "> div": { display: "contents" } }, ".grid-cell": { position: "relative", height: "100%", paddingX: "var(--grid-padding)", display: "flex", flexDirection: "column", outlineWidth: "1px", outlineStyle: "none", outlineColor: "var(--grid-outline-color)", ".block-gallery": { my: "0" } }, [`&.is-focused, &:hover, &[${v.S}]`]: { ".is-editable": { ".grid-cell": { outlineStyle: "solid" } }, ".add-column": { opacity: 1 } } }, ".node-cardLayoutItem, .node-cardAccentLayoutItem": { position: "relative", display: "flex", flexDirection: "column", justifyContent: "stretch", minWidth: 0, minHeight: 0, "> [data-node-view-wrapper]": { position: "relative", height: "100%", width: "100%" } }, ".node-cardNotes": { display: "none" }, ".block-table": { table: { '[data-node-view-content-inner="table"]': { display: "contents", '[data-node-view-content-inner="tableRow"]': { display: "contents" }, td: { verticalAlign: "top", ".block-heading [data-placeholder]::before, .gml-heading-wrapper [data-placeholder]::before": { display: "none" } } } }, td: { minWidth: "3em", paddingX: "1em", position: g.o ? "static" : "relative", ".block, .block-paragraph, .block-heading, .block-title, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-blockquote, .gml-callout": { maxWidth: e3 ? "75vw" : void 0 }, ".block, .block-paragraph, .block-heading, .block-title, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-heading-wrapper, .gml-title-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper, .gml-paragraph, .gml-heading, .gml-title, .gml-bullet, .gml-numbered, .gml-todo:not([data-checked]), .gml-blockquote": { color: "var(--table-cell-text-color, var(--body-color))" }, "&:not(:first-of-type)": { borderInlineStart: "1px solid transparent" } }, ".selectedCell:after": { zIndex: 2, position: "absolute", content: '""', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: "trueblue.100", pointerEvents: "none", opacity: 0.4 }, "&.is-focused, &:hover": { '.themed-table[data-table-style="striped"], .themed-table[data-table-style="bordered"], .themed-table[data-table-style="vertical"]': { "td:not(:first-of-type)": { borderInlineStart: "1px solid var(--grid-outline-color)" } }, '.themed-table[data-table-style="horizontal"], .themed-table[data-table-style="outer"], .themed-table[data-table-style="none"]': { "td:not(:first-of-type)": { borderInlineStart: "1px dashed var(--grid-outline-color)" } } } }, ".footnote-label": { textDecoration: "underline", textDecorationColor: "var(--link-color)", _hover: { bgColor: "var(--accent-color-background-muted)", color: "gray.700", borderRadius: "sm" } }, ".footnote": { color: "var(--link-color)", _hover: { _after: { bgColor: "var(--accent-color-background-muted)", color: "gray.700" } } }, ".node-emoji": { color: "initial" }, ".node-gridLayout": { ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).compact } }, ".node-gridLayout :is(.block-paragraph, .gml-paragraph-wrapper)": { ...(0, h.K)(e3).compact }, ".gml-grid-cell:where(:not(.gml-card *))": { ".gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight }, ".gml-paragraph-wrapper": { ...(0, h.K)(e3).tight }, ".gml-grid-cell__content": { "> .first-block": { mt: 0 }, "> .last-block": { mb: 0 } } }, ".block-table td": { ".block, .block-paragraph, .block-bullet, .block-numbered, .block-todo, .gml-paragraph-wrapper, .gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper": { ...(0, h.K)(e3).tight, "&.first-block": { mt: (0, h.K)(e3).tight.my } }, ".block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper": { ...(0, h._)(e3).tight } }, ".gml-box .block-table td > .first-block": { mt: "0rem" }, ".gml-box .block-table td > .last-block": { mb: "0rem" }, '[data-node-view-content-inner="card"]:not(:has(> .node-cardAccentLayoutItem)) [data-node-view-content-inner="cardLayoutItem"] > .first-block:not(.last-block)': { "&.block-heading, &.block-title, &.gml-heading-wrapper, &.gml-title-wrapper": { "&:not(:has(+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper, + .node-gridLayout))": { mb: (0, h._)(e3).relaxed.mb } } }, '[data-node-view-content-inner="cardLayoutItem"] > .first-block:not(.last-block)': { "&.block-paragraph, &.gml-paragraph-wrapper": { ...(0, h.K)(e3).compact, "+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper": { mt: (0, h._)(e3).compact.mt } } }, ".block-heading:has(h1, h2, h3, h4):where(:not(.gml-card *)) + .block-heading:has(h1, h2, h3, h4)": { mt: (0, h._)(e3).superTight.mt }, ".gml-heading-wrapper:has(h1, h2, h3, h4):where(:not(.gml-card *)) + .gml-heading-wrapper:has(h1, h2, h3, h4)": { mt: (0, h._)(e3).superTight.mt }, ".block-heading:has(+ .block-heading):where(:not(.gml-card *))": { mb: (0, h._)(e3).superTight.mb }, ".gml-heading-wrapper:has(+ .gml-heading-wrapper):where(:not(.gml-card *))": { mb: (0, h._)(e3).superTight.mb }, ".gml-label-group:has(+ .block-heading, + .block-title, + .gml-heading-wrapper, + .gml-title-wrapper):where(:not(.gml-card *))": { mb: (0, h._)(e3).superTight.mb }, ".gml-label-group + :is(.block-heading, .block-title, .gml-heading-wrapper, .gml-title-wrapper):where(:not(.gml-card *))": { mt: (0, h._)(e3).superTight.mt } }))({ isMobileDevice: e2, isDark: r2 }), ".gml-card .gml-card__body": { counterReset: "footnote" }, ".gml-card[data-overflow-mode='fluid-present']": { height: "auto" }, ".gml-card[data-seamless]": { paddingLeft: "var(--doc-padding-left, 0px)", paddingRight: "var(--doc-padding-right, 0px)" }, ...$, ...F, [`.${n.N}.is-nested`]: D, [`body:not([style*='cursor']) .${n.N}[${P.o}]`]: { cursor: "default", ".gml-card__canvas": { cursor: "auto" } }, [`.${R.J}`]: p, [`.${H.l}`]: p, [`.${l.Q}`]: l.L };
      return (0, a.f)(o2)(t2);
    } });
  });
  M.displayName = "GlobalCardStyles", e.s(["f", 0, M], 583170);
}, 480850, 707720, (e) => {
  "use strict";
  var t = e.i(391398), a = e.i(620020), o = e.i(358280), r = e.i(755453), i = e.i(157888), n = e.i(473226), l = e.i(131254), d = e.i(191788), c = e.i(783197), s = e.i(418755), m = e.i(49202), p = e.i(929362);
  let g = { portrait: { max: 1, min: 0.4 }, landscape: { max: 1, min: 0.5 } }, u = (e2) => {
    let { max: t2, min: a2 } = g[e2 || "landscape"] || g.landscape;
    return { max: t2, min: a2 };
  };
  var h = e.i(85547), b = e.i(967233), f = e.i(551880), y = e.i(256266), v = e.i(367369);
  let w = (0, i.default)(() => parseFloat(getComputedStyle(document.documentElement).fontSize)), k = ({ docSettingsFontSize: e2, defaultContentWidth: t2, zoomLevel: a2 = 1, viewportScaleFactor: o2, theme: r2 }) => {
    let i2 = (0, y.r)(), { cardWidthEms: n2, baseFontSize: l2 } = (0, v.t)({ fontSize: e2, contentWidth: t2, theme: r2, isMobileDevice: i2 });
    return o2 * l2 * w() * a2 * n2;
  };
  var x = e.i(75524), S = e.i(353865), _ = e.i(576826), C = e.i(372764), T = e.i(615393), L = e.i(977581), I = e.i(988849), E = e.i(236), z = e.i(555999), A = e.i(275885), D = e.i(979021), $ = e.i(781376), F = e.i(853361), R = e.i(218945), H = e.i(975952);
  function P(e2, t2) {
    let a2 = e2 && getComputedStyle(e2).getPropertyValue(t2);
    return a2 ? parseInt(a2.match(/\d+/)?.[0], 10) : 0;
  }
  let M = () => u((0, s.g)(f.ou));
  e.s(["f", 0, ({ editor: e2, editorWrapperDiv: t2, aspectRatioValue: a2 }) => {
    let o2 = (0, s.t)(), { max: r2, min: i2 } = M(), n2 = (0, d.useCallback)((e3) => {
      e3 < r2 && e3 > i2 ? o2((0, f.xu)({ zoomLevel: e3 })) : e3 >= r2 ? o2((0, f.xu)({ zoomLevel: r2 })) : e3 <= i2 && o2((0, f.xu)({ zoomLevel: i2 }));
    }, [o2, r2, i2]), l2 = (0, s.g)((0, F.X)("left")), c2 = (0, s.g)((0, F.X)("right")), m2 = (0, R.h)(), p2 = (0, s.g)(f.Gv), g2 = e2 && (0, L.Q)(e2, 0), u2 = ((e3 = 1) => {
      let { fontSize: t3, defaultContentWidth: a3 } = (0, s.g)(f.xR);
      return k({ zoomLevel: e3, docSettingsFontSize: t3, defaultContentWidth: a3, viewportScaleFactor: (0, b.f)(), theme: (0, s.g)(f.UK) });
    })(), h2 = (0, _.T)(e2?.state.doc), y2 = (0, d.useCallback)(() => {
      try {
        let e3, o3, r3, i3, l3, d2;
        if (!t2 || h2) return;
        document.body.classList.add(H.H);
        let c3 = (e3 = g2?.querySelector(".card-wrapper"), o3 = P(e3, "padding-top"), r3 = P(e3, "padding-bottom"), i3 = e3?.clientWidth, l3 = P(e3, "padding-left"), d2 = P(e3, "padding-right"), { editorHeight: t2.clientHeight, cardWrapperTopPaddingNum: o3, cardWrapperBottomPaddingNum: r3, cardWrapperWidth: i3, cardWrapperLeftPaddingNum: l3, cardWrapperRightPaddingNum: d2 });
        if (0 === c3.cardWrapperWidth) return;
        let s2 = ((e4) => {
          let { cardWrapperWidth: t3, cardWrapperLeftPaddingNum: a3, cardWrapperRightPaddingNum: o4 } = e4;
          return t3 - a3 - o4;
        })(c3), m3 = a2 && s2 / a2, p3 = (function(e4) {
          let { editorHeight: t3, cardWrapperTopPaddingNum: a3, cardWrapperBottomPaddingNum: o4 } = e4;
          return t3 - a3 - o4;
        })(c3), b2 = m3 && m3 - p3;
        if (a2 && b2 && b2 > -10) {
          let e4 = p3 * a2, t3 = Math.round(e4 / u2 * 100);
          n2(t3 / 100);
        } else {
          let e4 = Math.round(s2 / u2 * 100);
          n2(e4 / 100);
        }
        requestAnimationFrame(() => {
          document.body.classList.remove(H.H);
        });
      } catch (e3) {
        A.y(e3), console.error(e3);
      }
    }, [h2, t2, a2, g2, u2, n2]);
    (0, d.useEffect)(() => {
      p2 && y2();
    }, [p2, y2]), (0, d.useLayoutEffect)(() => {
      if (!p2) return;
      if (null !== m2) {
        let e4 = requestAnimationFrame(y2);
        return () => cancelAnimationFrame(e4);
      }
      let e3 = (0, D.default)(y2, $.X);
      return e3(), () => e3.cancel();
    }, [p2, y2, l2, c2, m2]), (0, d.useEffect)(() => (p2 && !h2 ? window.addEventListener("resize", y2) : window.removeEventListener("resize", y2), () => {
      window.removeEventListener("resize", y2);
    }), [y2, p2, h2]);
  }, "j", 0, M], 707720);
  let W = "disable-card-size-animations", q = ["scaleContentToFit", "cardDimensions", "customCardSize"], O = (e2) => (0, p.f)(e2).aspectRatio, j = ({ docSettings: e2 }) => e2.scaleContentToFit && e2.cardDimensions && "fluid" !== e2.cardDimensions, N = async ({ id: e2, editor: t2, cardFontScale: a2, isTopLayout: o2, docSettingsFromTransaction: r2, viewportScaleFactor: i2, store: n2 }) => {
    if (!t2) return;
    let l2 = (0, x.w)(t2, e2);
    if (!l2) return;
    let d2 = (0, L.Q)(t2, l2.pos);
    if (!d2 || d2.hasAttribute("data-card-virtualized-placeholder")) return;
    let c2 = X({ cardElt: d2, cardFontScale: a2, isTopLayout: o2, docSettingsFromTransaction: r2, viewportScaleFactor: i2, store: n2 });
    c2 !== a2 && t2.chain().updateAttributesAtPos(l2.pos, { fontScale: c2 }).setMeta("scaleContentToFit", true).setMeta("addToHistory", false).run();
  }, K = (0, l.default)(N, 250, { leading: true }), X = ({ cardElt: e2, cardFontScale: t2, isTopLayout: a2, docSettingsFromTransaction: o2, viewportScaleFactor: r2, store: i2 }) => {
    let l2, d2 = i2.getState(), c2 = (0, f.ja)(d2), s2 = (0, f.UK)(d2), m2 = (0, f.C9)(d2) === T.f.SLIDE_VIEW, p2 = 1, g2 = e2?.querySelector("[data-card-id]"), u2 = e2?.querySelector("[data-card-body]");
    if (!g2 || !u2) return t2 || p2;
    let b2 = B({ docSettingsFromTransaction: o2, zoomLevel: c2, viewportScaleFactor: r2, theme: s2 });
    if (m2) {
      let e3 = O(o2), t3 = g2.clientWidth;
      e3 && t3 && (l2 = t3 / e3);
    }
    if (l2 || (l2 = b2), !l2) return t2 || p2;
    let y2 = (0, E.f)(e2), v2 = G(e2, a2), w2 = 1.01 * l2;
    if (v2 >= l2 / 1.01 && v2 <= w2) return y2(), t2;
    for (document.body.classList.add(W), p2 += 0.05; p2 > h.h && (p2 = (0, n.default)(p2 - 0.05, 2), g2.style.setProperty("--card-font-scale", p2.toString()), !(G(e2, a2) <= w2)); ) ;
    return y2(), document.body.classList.remove(W), requestAnimationFrame(() => {
      g2.style.removeProperty("--card-font-scale");
    }), p2;
  }, B = (0, i.default)(function({ docSettingsFromTransaction: e2, zoomLevel: t2, viewportScaleFactor: a2, theme: o2 }) {
    let r2 = O(e2);
    if (r2) return k({ zoomLevel: t2, docSettingsFontSize: e2?.fontSize, defaultContentWidth: e2?.defaultContentWidth, viewportScaleFactor: a2, theme: o2 }) / r2;
  });
  function G(e2, t2) {
    let a2 = e2.querySelector('[data-layout-item-id="body"]'), o2 = a2?.querySelector("[data-node-view-content]"), r2 = e2.querySelector('[data-layout-item-id="accent"]');
    if (t2 && r2) {
      let e3 = r2.clientHeight, t3 = o2?.clientHeight;
      return t3 ? t3 + e3 : 0;
    }
    return o2?.clientHeight || 0;
  }
  e.s(["t", 0, ({ editor: e2 }) => {
    let i2 = (0, s.Q)(), n2 = (0, c.r)(), l2 = (0, b.f)(), p2 = (0, _.T)(e2?.state.doc), g2 = (({ canvasCards: e3 }) => {
      let r2 = (0, s.g)(f.Gv) ?? false, i3 = (0, s.g)(f.ja), n3 = (0, s.g)(f.xR), l3 = (0, s.g)(f.CM), c2 = (0, a.f)(), { min: m2 } = M(), [p3, g3] = (0, d.useState)(null), [u3, h2] = (0, d.useState)(null);
      return (0, d.useEffect)(() => {
        !e3 && i3 <= m2 && j({ docSettings: { scaleContentToFit: n3.scaleContentToFit, cardDimensions: n3.cardDimensions } }) && (u3 && c2.close(u3), g3(c2({ title: (0, t.jsx)(o.O, { id: "IxUcyZ" }), description: (0, t.jsx)(o.O, { id: "v9rGLj" }), status: "info", position: "top", duration: 3e3, isClosable: true })));
      }, [e3, i3, n3.scaleContentToFit, n3.cardDimensions, m2, c2, u3]), (0, d.useEffect)(() => {
        if (!e3 && p3 && i3 > m2 && j({ docSettings: { scaleContentToFit: n3.scaleContentToFit, cardDimensions: n3.cardDimensions } })) {
          c2.close(p3);
          let e4 = c2({ title: (0, t.jsx)(o.O, { id: "oWpmCA" }), description: "slide" === l3 ? (0, t.jsx)(o.O, { id: "1L8WnT" }) : (0, t.jsx)(o.O, { id: "6R61rL" }), status: "success", position: "top", duration: 3e3, isClosable: true });
          g3(null), h2(e4);
        }
      }, [e3, l3, p3, n3.scaleContentToFit, n3.cardDimensions, m2, c2, i3]), (({ zoomToFit: e4, zoomLevel: t2, minZoomLevel: a2 }) => !e4 || t2 <= a2)({ zoomToFit: r2, zoomLevel: i3, minZoomLevel: m2 });
    })({ canvasCards: p2 }), u2 = (0, d.useCallback)(({ transaction: t2 }) => {
      let a2, o2, n3;
      if (!t2.docChanged || t2.getMeta("scaleContentToFit") || g2 || t2.getMeta("rearrangeCards") || (0, _.T)(t2.doc)) return;
      let d2 = (0, C.S)(t2.doc)?.attrs.settings;
      if (!d2 || !j({ docSettings: d2 })) return;
      let c2 = t2.steps.some((e3) => "attr" in e3 && "settings" === e3.attr), s2 = c2 && (a2 = (0, C.S)(t2.before)?.attrs.settings, q.some((e3) => a2?.[e3] !== d2[e3])), m2 = (o2 = t2.before.firstChild?.attrs.generateInfo?.contentFitRequestId, "string" == typeof (n3 = t2.doc.firstChild?.attrs.generateInfo?.contentFitRequestId) && n3.length > 0 && n3 !== o2 || t2.steps.some((e3) => "attr" in e3 && "generateStatus" === e3.attr && "value" in e3 && "done" === e3.value));
      if ((0, z.N)(t2) && !s2 && !m2) return;
      if (c2 || (0, z.o)(t2) || m2) {
        let a3 = (0, r.findChildrenInRange)(t2.doc, { from: 0, to: t2.doc.lastChild.nodeSize }, S.U);
        requestAnimationFrame(() => {
          e2?.isDestroyed || a3.forEach(({ node: t3 }) => {
            N({ id: t3.attrs.id, editor: e2, cardFontScale: t3.attrs.fontScale, isTopLayout: "top" === t3.attrs.layout, docSettingsFromTransaction: d2, viewportScaleFactor: l2, store: i2 });
          });
        });
        return;
      }
      let p3 = (0, I.f)(t2, S.U);
      p3.length && p3.forEach(({ node: t3 }) => {
        K({ id: t3.attrs.id, editor: e2, cardFontScale: t3.attrs.fontScale, isTopLayout: "top" === t3.attrs.layout, docSettingsFromTransaction: d2, viewportScaleFactor: l2, store: i2 });
      });
    }, [e2, i2, l2, g2]);
    return (0, d.useEffect)(() => {
      if (e2) return e2.on("update", u2), () => {
        e2.off("update", u2);
      };
    }, [e2, u2]), (0, d.useEffect)(() => {
      if (e2 && !n2 && !p2) return m.T.on(m.X.CARD_VIRTUALIZED_MOUNT, ({ cardId: t2, scaleImmediately: a2 }) => {
        let o2 = (0, x.w)(e2, t2);
        if (!o2) return;
        let r2 = i2.getState(), n3 = (0, f.xR)(r2);
        if (!n3 || g2 || !j({ docSettings: n3 })) return;
        let d2 = () => {
          N({ id: t2, editor: e2, cardFontScale: o2.node.attrs.fontScale, isTopLayout: "top" === o2.node.attrs.layout, docSettingsFromTransaction: n3, viewportScaleFactor: l2, store: i2 });
        };
        a2 ? d2() : requestAnimationFrame(d2);
      });
    }, [e2, n2, p2, g2, i2, l2]), null;
  }, "m", 0, ({ editor: e2, store: t2, viewportScaleFactor: a2 }) => {
    if ((0, _.T)(e2.state.doc)) return;
    let o2 = t2.getState(), i2 = (0, f.xR)(o2);
    if (!i2) return;
    let n2 = (0, f.Gv)(o2) ?? false, l2 = (0, f.ja)(o2), { min: d2 } = u((0, f.ou)(o2));
    !(({ zoomToFit: e3, zoomLevel: t3, minZoomLevel: a3 }) => !e3 || t3 <= a3)({ zoomToFit: n2, zoomLevel: l2, minZoomLevel: d2 }) && j({ docSettings: i2 }) && requestAnimationFrame(() => {
      let o3 = (0, r.findChildrenInRange)(e2.state.doc, { from: 0, to: e2.state.doc.content.size }, S.U).filter(({ node: e3 }) => !e3.attrs.fontScale);
      o3.length > 0 && o3.forEach(({ node: o4 }) => {
        N({ id: o4.attrs.id, editor: e2, cardFontScale: o4.attrs.fontScale, isTopLayout: "top" === o4.attrs.layout, docSettingsFromTransaction: i2, viewportScaleFactor: a2, store: t2 });
      });
    });
  }], 480850);
}]);
