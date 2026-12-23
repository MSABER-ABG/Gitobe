(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[67498], { 609: (e, t, n) => {
  "use strict";
  function r(e2) {
    let t2 = [], n2 = String(e2 || ""), r2 = n2.indexOf(","), a2 = 0, i = false;
    for (; !i; ) {
      -1 === r2 && (r2 = n2.length, i = true);
      let e3 = n2.slice(a2, r2).trim();
      (e3 || !i) && t2.push(e3), a2 = r2 + 1, r2 = n2.indexOf(",", a2);
    }
    return t2;
  }
  function a(e2, t2) {
    let n2 = t2 || {};
    return ("" === e2[e2.length - 1] ? [...e2, ""] : e2).join((n2.padRight ? " " : "") + "," + (false === n2.padLeft ? "" : " ")).trim();
  }
  n.d(t, { A: () => a, q: () => r });
}, 2045: (e, t, n) => {
  "use strict";
  n.d(t, { E: () => s });
  var r = n(90181), a = n(20238);
  let i = Object.keys(a);
  class s extends r.R {
    constructor(e2, t2, n2, r2) {
      let s2 = -1;
      if (super(e2, t2), (function(e3, t3, n3) {
        n3 && (e3[t3] = n3);
      })(this, "space", r2), "number" == typeof n2) for (; ++s2 < i.length; ) {
        let e3 = i[s2];
        !(function(e4, t3, n3) {
          n3 && (e4[t3] = n3);
        })(this, i[s2], (n2 & a[e3]) === a[e3]);
      }
    }
  }
  s.prototype.defined = true;
}, 3195: (e, t, n) => {
  "use strict";
  n.d(t, { I: () => c });
  var r = n(2045), a = n(90181), i = n(97215);
  let s = /[A-Z]/g, o = /-[a-z]/g, l = /^data[-\w.:]+$/i;
  function c(e2, t2) {
    let n2 = (0, i.S)(t2), c2 = t2, h = a.R;
    if (n2 in e2.normal) return e2.property[e2.normal[n2]];
    if (n2.length > 4 && "data" === n2.slice(0, 4) && l.test(t2)) {
      if ("-" === t2.charAt(4)) {
        let e3 = t2.slice(5).replace(o, d);
        c2 = "data" + e3.charAt(0).toUpperCase() + e3.slice(1);
      } else {
        let e3 = t2.slice(4);
        if (!o.test(e3)) {
          let n3 = e3.replace(s, u);
          "-" !== n3.charAt(0) && (n3 = "-" + n3), t2 = "data" + n3;
        }
      }
      h = r.E;
    }
    return new h(c2, t2);
  }
  function u(e2) {
    return "-" + e2.toLowerCase();
  }
  function d(e2) {
    return e2.charAt(1).toUpperCase();
  }
}, 20238: (e, t, n) => {
  "use strict";
  n.r(t), n.d(t, { boolean: () => a, booleanish: () => i, commaOrSpaceSeparated: () => u, commaSeparated: () => c, number: () => o, overloadedBoolean: () => s, spaceSeparated: () => l });
  let r = 0, a = d(), i = d(), s = d(), o = d(), l = d(), c = d(), u = d();
  function d() {
    return 2 ** ++r;
  }
}, 27514: (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: true }), t.camelCase = void 0;
  var n = /^--[a-zA-Z0-9-]+$/, r = /-([a-z])/g, a = /^[^-]+$/, i = /^-(webkit|moz|ms|o|khtml)-/, s = /^-(ms)-/, o = function(e2, t2) {
    return t2.toUpperCase();
  }, l = function(e2, t2) {
    return "".concat(t2, "-");
  };
  t.camelCase = function(e2, t2) {
    var c;
    return (void 0 === t2 && (t2 = {}), !(c = e2) || a.test(c) || n.test(c)) ? e2 : (e2 = e2.toLowerCase(), (e2 = t2.reactCompat ? e2.replace(s, l) : e2.replace(i, l)).replace(r, o));
  };
}, 30799: (e, t, n) => {
  "use strict";
  n.d(t, { m: () => a });
  let r = /[ \t\n\f\r]/g;
  function a(e2) {
    return "object" == typeof e2 ? "text" === e2.type && i(e2.value) : i(e2);
  }
  function i(e2) {
    return "" === e2.replace(r, "");
  }
}, 33182: (e, t, n) => {
  "use strict";
  n.d(t, { qy: () => T, JW: () => g });
  class r {
    constructor(e2, t2, n2) {
      this.normal = t2, this.property = e2, n2 && (this.space = n2);
    }
  }
  function a(e2, t2) {
    let n2 = {}, a2 = {};
    for (let t3 of e2) Object.assign(n2, t3.property), Object.assign(a2, t3.normal);
    return new r(n2, a2, t2);
  }
  r.prototype.normal = {}, r.prototype.property = {}, r.prototype.space = void 0;
  var i = n(97215), s = n(2045);
  function o(e2) {
    let t2 = {}, n2 = {};
    for (let [r2, a2] of Object.entries(e2.properties)) {
      let o2 = new s.E(r2, e2.transform(e2.attributes || {}, r2), a2, e2.space);
      e2.mustUseProperty && e2.mustUseProperty.includes(r2) && (o2.mustUseProperty = true), t2[r2] = o2, n2[(0, i.S)(r2)] = r2, n2[(0, i.S)(o2.attribute)] = r2;
    }
    return new r(t2, n2, e2.space);
  }
  var l = n(20238);
  let c = o({ properties: { ariaActiveDescendant: null, ariaAtomic: l.booleanish, ariaAutoComplete: null, ariaBusy: l.booleanish, ariaChecked: l.booleanish, ariaColCount: l.number, ariaColIndex: l.number, ariaColSpan: l.number, ariaControls: l.spaceSeparated, ariaCurrent: null, ariaDescribedBy: l.spaceSeparated, ariaDetails: null, ariaDisabled: l.booleanish, ariaDropEffect: l.spaceSeparated, ariaErrorMessage: null, ariaExpanded: l.booleanish, ariaFlowTo: l.spaceSeparated, ariaGrabbed: l.booleanish, ariaHasPopup: null, ariaHidden: l.booleanish, ariaInvalid: null, ariaKeyShortcuts: null, ariaLabel: null, ariaLabelledBy: l.spaceSeparated, ariaLevel: l.number, ariaLive: null, ariaModal: l.booleanish, ariaMultiLine: l.booleanish, ariaMultiSelectable: l.booleanish, ariaOrientation: null, ariaOwns: l.spaceSeparated, ariaPlaceholder: null, ariaPosInSet: l.number, ariaPressed: l.booleanish, ariaReadOnly: l.booleanish, ariaRelevant: null, ariaRequired: l.booleanish, ariaRoleDescription: l.spaceSeparated, ariaRowCount: l.number, ariaRowIndex: l.number, ariaRowSpan: l.number, ariaSelected: l.booleanish, ariaSetSize: l.number, ariaSort: null, ariaValueMax: l.number, ariaValueMin: l.number, ariaValueNow: l.number, ariaValueText: null, role: null }, transform: (e2, t2) => "role" === t2 ? t2 : "aria-" + t2.slice(4).toLowerCase() });
  function u(e2, t2) {
    return t2 in e2 ? e2[t2] : t2;
  }
  function d(e2, t2) {
    return u(e2, t2.toLowerCase());
  }
  let h = o({ attributes: { acceptcharset: "accept-charset", classname: "class", htmlfor: "for", httpequiv: "http-equiv" }, mustUseProperty: ["checked", "multiple", "muted", "selected"], properties: { abbr: null, accept: l.commaSeparated, acceptCharset: l.spaceSeparated, accessKey: l.spaceSeparated, action: null, allow: null, allowFullScreen: l.boolean, allowPaymentRequest: l.boolean, allowUserMedia: l.boolean, alt: null, as: null, async: l.boolean, autoCapitalize: null, autoComplete: l.spaceSeparated, autoFocus: l.boolean, autoPlay: l.boolean, blocking: l.spaceSeparated, capture: null, charSet: null, checked: l.boolean, cite: null, className: l.spaceSeparated, cols: l.number, colSpan: null, content: null, contentEditable: l.booleanish, controls: l.boolean, controlsList: l.spaceSeparated, coords: l.number | l.commaSeparated, crossOrigin: null, data: null, dateTime: null, decoding: null, default: l.boolean, defer: l.boolean, dir: null, dirName: null, disabled: l.boolean, download: l.overloadedBoolean, draggable: l.booleanish, encType: null, enterKeyHint: null, fetchPriority: null, form: null, formAction: null, formEncType: null, formMethod: null, formNoValidate: l.boolean, formTarget: null, headers: l.spaceSeparated, height: l.number, hidden: l.overloadedBoolean, high: l.number, href: null, hrefLang: null, htmlFor: l.spaceSeparated, httpEquiv: l.spaceSeparated, id: null, imageSizes: null, imageSrcSet: null, inert: l.boolean, inputMode: null, integrity: null, is: null, isMap: l.boolean, itemId: null, itemProp: l.spaceSeparated, itemRef: l.spaceSeparated, itemScope: l.boolean, itemType: l.spaceSeparated, kind: null, label: null, lang: null, language: null, list: null, loading: null, loop: l.boolean, low: l.number, manifest: null, max: null, maxLength: l.number, media: null, method: null, min: null, minLength: l.number, multiple: l.boolean, muted: l.boolean, name: null, nonce: null, noModule: l.boolean, noValidate: l.boolean, onAbort: null, onAfterPrint: null, onAuxClick: null, onBeforeMatch: null, onBeforePrint: null, onBeforeToggle: null, onBeforeUnload: null, onBlur: null, onCancel: null, onCanPlay: null, onCanPlayThrough: null, onChange: null, onClick: null, onClose: null, onContextLost: null, onContextMenu: null, onContextRestored: null, onCopy: null, onCueChange: null, onCut: null, onDblClick: null, onDrag: null, onDragEnd: null, onDragEnter: null, onDragExit: null, onDragLeave: null, onDragOver: null, onDragStart: null, onDrop: null, onDurationChange: null, onEmptied: null, onEnded: null, onError: null, onFocus: null, onFormData: null, onHashChange: null, onInput: null, onInvalid: null, onKeyDown: null, onKeyPress: null, onKeyUp: null, onLanguageChange: null, onLoad: null, onLoadedData: null, onLoadedMetadata: null, onLoadEnd: null, onLoadStart: null, onMessage: null, onMessageError: null, onMouseDown: null, onMouseEnter: null, onMouseLeave: null, onMouseMove: null, onMouseOut: null, onMouseOver: null, onMouseUp: null, onOffline: null, onOnline: null, onPageHide: null, onPageShow: null, onPaste: null, onPause: null, onPlay: null, onPlaying: null, onPopState: null, onProgress: null, onRateChange: null, onRejectionHandled: null, onReset: null, onResize: null, onScroll: null, onScrollEnd: null, onSecurityPolicyViolation: null, onSeeked: null, onSeeking: null, onSelect: null, onSlotChange: null, onStalled: null, onStorage: null, onSubmit: null, onSuspend: null, onTimeUpdate: null, onToggle: null, onUnhandledRejection: null, onUnload: null, onVolumeChange: null, onWaiting: null, onWheel: null, open: l.boolean, optimum: l.number, pattern: null, ping: l.spaceSeparated, placeholder: null, playsInline: l.boolean, popover: null, popoverTarget: null, popoverTargetAction: null, poster: null, preload: null, readOnly: l.boolean, referrerPolicy: null, rel: l.spaceSeparated, required: l.boolean, reversed: l.boolean, rows: l.number, rowSpan: l.number, sandbox: l.spaceSeparated, scope: null, scoped: l.boolean, seamless: l.boolean, selected: l.boolean, shadowRootClonable: l.boolean, shadowRootDelegatesFocus: l.boolean, shadowRootMode: null, shape: null, size: l.number, sizes: null, slot: null, span: l.number, spellCheck: l.booleanish, src: null, srcDoc: null, srcLang: null, srcSet: null, start: l.number, step: null, style: null, tabIndex: l.number, target: null, title: null, translate: null, type: null, typeMustMatch: l.boolean, useMap: null, value: l.booleanish, width: l.number, wrap: null, writingSuggestions: null, align: null, aLink: null, archive: l.spaceSeparated, axis: null, background: null, bgColor: null, border: l.number, borderColor: null, bottomMargin: l.number, cellPadding: null, cellSpacing: null, char: null, charOff: null, classId: null, clear: null, code: null, codeBase: null, codeType: null, color: null, compact: l.boolean, declare: l.boolean, event: null, face: null, frame: null, frameBorder: null, hSpace: l.number, leftMargin: l.number, link: null, longDesc: null, lowSrc: null, marginHeight: l.number, marginWidth: l.number, noResize: l.boolean, noHref: l.boolean, noShade: l.boolean, noWrap: l.boolean, object: null, profile: null, prompt: null, rev: null, rightMargin: l.number, rules: null, scheme: null, scrolling: l.booleanish, standby: null, summary: null, text: null, topMargin: l.number, valueType: null, version: null, vAlign: null, vLink: null, vSpace: l.number, allowTransparency: null, autoCorrect: null, autoSave: null, disablePictureInPicture: l.boolean, disableRemotePlayback: l.boolean, prefix: null, property: null, results: l.number, security: null, unselectable: null }, space: "html", transform: d }), p = o({ attributes: { accentHeight: "accent-height", alignmentBaseline: "alignment-baseline", arabicForm: "arabic-form", baselineShift: "baseline-shift", capHeight: "cap-height", className: "class", clipPath: "clip-path", clipRule: "clip-rule", colorInterpolation: "color-interpolation", colorInterpolationFilters: "color-interpolation-filters", colorProfile: "color-profile", colorRendering: "color-rendering", crossOrigin: "crossorigin", dataType: "datatype", dominantBaseline: "dominant-baseline", enableBackground: "enable-background", fillOpacity: "fill-opacity", fillRule: "fill-rule", floodColor: "flood-color", floodOpacity: "flood-opacity", fontFamily: "font-family", fontSize: "font-size", fontSizeAdjust: "font-size-adjust", fontStretch: "font-stretch", fontStyle: "font-style", fontVariant: "font-variant", fontWeight: "font-weight", glyphName: "glyph-name", glyphOrientationHorizontal: "glyph-orientation-horizontal", glyphOrientationVertical: "glyph-orientation-vertical", hrefLang: "hreflang", horizAdvX: "horiz-adv-x", horizOriginX: "horiz-origin-x", horizOriginY: "horiz-origin-y", imageRendering: "image-rendering", letterSpacing: "letter-spacing", lightingColor: "lighting-color", markerEnd: "marker-end", markerMid: "marker-mid", markerStart: "marker-start", navDown: "nav-down", navDownLeft: "nav-down-left", navDownRight: "nav-down-right", navLeft: "nav-left", navNext: "nav-next", navPrev: "nav-prev", navRight: "nav-right", navUp: "nav-up", navUpLeft: "nav-up-left", navUpRight: "nav-up-right", onAbort: "onabort", onActivate: "onactivate", onAfterPrint: "onafterprint", onBeforePrint: "onbeforeprint", onBegin: "onbegin", onCancel: "oncancel", onCanPlay: "oncanplay", onCanPlayThrough: "oncanplaythrough", onChange: "onchange", onClick: "onclick", onClose: "onclose", onCopy: "oncopy", onCueChange: "oncuechange", onCut: "oncut", onDblClick: "ondblclick", onDrag: "ondrag", onDragEnd: "ondragend", onDragEnter: "ondragenter", onDragExit: "ondragexit", onDragLeave: "ondragleave", onDragOver: "ondragover", onDragStart: "ondragstart", onDrop: "ondrop", onDurationChange: "ondurationchange", onEmptied: "onemptied", onEnd: "onend", onEnded: "onended", onError: "onerror", onFocus: "onfocus", onFocusIn: "onfocusin", onFocusOut: "onfocusout", onHashChange: "onhashchange", onInput: "oninput", onInvalid: "oninvalid", onKeyDown: "onkeydown", onKeyPress: "onkeypress", onKeyUp: "onkeyup", onLoad: "onload", onLoadedData: "onloadeddata", onLoadedMetadata: "onloadedmetadata", onLoadStart: "onloadstart", onMessage: "onmessage", onMouseDown: "onmousedown", onMouseEnter: "onmouseenter", onMouseLeave: "onmouseleave", onMouseMove: "onmousemove", onMouseOut: "onmouseout", onMouseOver: "onmouseover", onMouseUp: "onmouseup", onMouseWheel: "onmousewheel", onOffline: "onoffline", onOnline: "ononline", onPageHide: "onpagehide", onPageShow: "onpageshow", onPaste: "onpaste", onPause: "onpause", onPlay: "onplay", onPlaying: "onplaying", onPopState: "onpopstate", onProgress: "onprogress", onRateChange: "onratechange", onRepeat: "onrepeat", onReset: "onreset", onResize: "onresize", onScroll: "onscroll", onSeeked: "onseeked", onSeeking: "onseeking", onSelect: "onselect", onShow: "onshow", onStalled: "onstalled", onStorage: "onstorage", onSubmit: "onsubmit", onSuspend: "onsuspend", onTimeUpdate: "ontimeupdate", onToggle: "ontoggle", onUnload: "onunload", onVolumeChange: "onvolumechange", onWaiting: "onwaiting", onZoom: "onzoom", overlinePosition: "overline-position", overlineThickness: "overline-thickness", paintOrder: "paint-order", panose1: "panose-1", pointerEvents: "pointer-events", referrerPolicy: "referrerpolicy", renderingIntent: "rendering-intent", shapeRendering: "shape-rendering", stopColor: "stop-color", stopOpacity: "stop-opacity", strikethroughPosition: "strikethrough-position", strikethroughThickness: "strikethrough-thickness", strokeDashArray: "stroke-dasharray", strokeDashOffset: "stroke-dashoffset", strokeLineCap: "stroke-linecap", strokeLineJoin: "stroke-linejoin", strokeMiterLimit: "stroke-miterlimit", strokeOpacity: "stroke-opacity", strokeWidth: "stroke-width", tabIndex: "tabindex", textAnchor: "text-anchor", textDecoration: "text-decoration", textRendering: "text-rendering", transformOrigin: "transform-origin", typeOf: "typeof", underlinePosition: "underline-position", underlineThickness: "underline-thickness", unicodeBidi: "unicode-bidi", unicodeRange: "unicode-range", unitsPerEm: "units-per-em", vAlphabetic: "v-alphabetic", vHanging: "v-hanging", vIdeographic: "v-ideographic", vMathematical: "v-mathematical", vectorEffect: "vector-effect", vertAdvY: "vert-adv-y", vertOriginX: "vert-origin-x", vertOriginY: "vert-origin-y", wordSpacing: "word-spacing", writingMode: "writing-mode", xHeight: "x-height", playbackOrder: "playbackorder", timelineBegin: "timelinebegin" }, properties: { about: l.commaOrSpaceSeparated, accentHeight: l.number, accumulate: null, additive: null, alignmentBaseline: null, alphabetic: l.number, amplitude: l.number, arabicForm: null, ascent: l.number, attributeName: null, attributeType: null, azimuth: l.number, bandwidth: null, baselineShift: null, baseFrequency: null, baseProfile: null, bbox: null, begin: null, bias: l.number, by: null, calcMode: null, capHeight: l.number, className: l.spaceSeparated, clip: null, clipPath: null, clipPathUnits: null, clipRule: null, color: null, colorInterpolation: null, colorInterpolationFilters: null, colorProfile: null, colorRendering: null, content: null, contentScriptType: null, contentStyleType: null, crossOrigin: null, cursor: null, cx: null, cy: null, d: null, dataType: null, defaultAction: null, descent: l.number, diffuseConstant: l.number, direction: null, display: null, dur: null, divisor: l.number, dominantBaseline: null, download: l.boolean, dx: null, dy: null, edgeMode: null, editable: null, elevation: l.number, enableBackground: null, end: null, event: null, exponent: l.number, externalResourcesRequired: null, fill: null, fillOpacity: l.number, fillRule: null, filter: null, filterRes: null, filterUnits: null, floodColor: null, floodOpacity: null, focusable: null, focusHighlight: null, fontFamily: null, fontSize: null, fontSizeAdjust: null, fontStretch: null, fontStyle: null, fontVariant: null, fontWeight: null, format: null, fr: null, from: null, fx: null, fy: null, g1: l.commaSeparated, g2: l.commaSeparated, glyphName: l.commaSeparated, glyphOrientationHorizontal: null, glyphOrientationVertical: null, glyphRef: null, gradientTransform: null, gradientUnits: null, handler: null, hanging: l.number, hatchContentUnits: null, hatchUnits: null, height: null, href: null, hrefLang: null, horizAdvX: l.number, horizOriginX: l.number, horizOriginY: l.number, id: null, ideographic: l.number, imageRendering: null, initialVisibility: null, in: null, in2: null, intercept: l.number, k: l.number, k1: l.number, k2: l.number, k3: l.number, k4: l.number, kernelMatrix: l.commaOrSpaceSeparated, kernelUnitLength: null, keyPoints: null, keySplines: null, keyTimes: null, kerning: null, lang: null, lengthAdjust: null, letterSpacing: null, lightingColor: null, limitingConeAngle: l.number, local: null, markerEnd: null, markerMid: null, markerStart: null, markerHeight: null, markerUnits: null, markerWidth: null, mask: null, maskContentUnits: null, maskUnits: null, mathematical: null, max: null, media: null, mediaCharacterEncoding: null, mediaContentEncodings: null, mediaSize: l.number, mediaTime: null, method: null, min: null, mode: null, name: null, navDown: null, navDownLeft: null, navDownRight: null, navLeft: null, navNext: null, navPrev: null, navRight: null, navUp: null, navUpLeft: null, navUpRight: null, numOctaves: null, observer: null, offset: null, onAbort: null, onActivate: null, onAfterPrint: null, onBeforePrint: null, onBegin: null, onCancel: null, onCanPlay: null, onCanPlayThrough: null, onChange: null, onClick: null, onClose: null, onCopy: null, onCueChange: null, onCut: null, onDblClick: null, onDrag: null, onDragEnd: null, onDragEnter: null, onDragExit: null, onDragLeave: null, onDragOver: null, onDragStart: null, onDrop: null, onDurationChange: null, onEmptied: null, onEnd: null, onEnded: null, onError: null, onFocus: null, onFocusIn: null, onFocusOut: null, onHashChange: null, onInput: null, onInvalid: null, onKeyDown: null, onKeyPress: null, onKeyUp: null, onLoad: null, onLoadedData: null, onLoadedMetadata: null, onLoadStart: null, onMessage: null, onMouseDown: null, onMouseEnter: null, onMouseLeave: null, onMouseMove: null, onMouseOut: null, onMouseOver: null, onMouseUp: null, onMouseWheel: null, onOffline: null, onOnline: null, onPageHide: null, onPageShow: null, onPaste: null, onPause: null, onPlay: null, onPlaying: null, onPopState: null, onProgress: null, onRateChange: null, onRepeat: null, onReset: null, onResize: null, onScroll: null, onSeeked: null, onSeeking: null, onSelect: null, onShow: null, onStalled: null, onStorage: null, onSubmit: null, onSuspend: null, onTimeUpdate: null, onToggle: null, onUnload: null, onVolumeChange: null, onWaiting: null, onZoom: null, opacity: null, operator: null, order: null, orient: null, orientation: null, origin: null, overflow: null, overlay: null, overlinePosition: l.number, overlineThickness: l.number, paintOrder: null, panose1: null, path: null, pathLength: l.number, patternContentUnits: null, patternTransform: null, patternUnits: null, phase: null, ping: l.spaceSeparated, pitch: null, playbackOrder: null, pointerEvents: null, points: null, pointsAtX: l.number, pointsAtY: l.number, pointsAtZ: l.number, preserveAlpha: null, preserveAspectRatio: null, primitiveUnits: null, propagate: null, property: l.commaOrSpaceSeparated, r: null, radius: null, referrerPolicy: null, refX: null, refY: null, rel: l.commaOrSpaceSeparated, rev: l.commaOrSpaceSeparated, renderingIntent: null, repeatCount: null, repeatDur: null, requiredExtensions: l.commaOrSpaceSeparated, requiredFeatures: l.commaOrSpaceSeparated, requiredFonts: l.commaOrSpaceSeparated, requiredFormats: l.commaOrSpaceSeparated, resource: null, restart: null, result: null, rotate: null, rx: null, ry: null, scale: null, seed: null, shapeRendering: null, side: null, slope: null, snapshotTime: null, specularConstant: l.number, specularExponent: l.number, spreadMethod: null, spacing: null, startOffset: null, stdDeviation: null, stemh: null, stemv: null, stitchTiles: null, stopColor: null, stopOpacity: null, strikethroughPosition: l.number, strikethroughThickness: l.number, string: null, stroke: null, strokeDashArray: l.commaOrSpaceSeparated, strokeDashOffset: null, strokeLineCap: null, strokeLineJoin: null, strokeMiterLimit: l.number, strokeOpacity: l.number, strokeWidth: null, style: null, surfaceScale: l.number, syncBehavior: null, syncBehaviorDefault: null, syncMaster: null, syncTolerance: null, syncToleranceDefault: null, systemLanguage: l.commaOrSpaceSeparated, tabIndex: l.number, tableValues: null, target: null, targetX: l.number, targetY: l.number, textAnchor: null, textDecoration: null, textRendering: null, textLength: null, timelineBegin: null, title: null, transformBehavior: null, type: null, typeOf: l.commaOrSpaceSeparated, to: null, transform: null, transformOrigin: null, u1: null, u2: null, underlinePosition: l.number, underlineThickness: l.number, unicode: null, unicodeBidi: null, unicodeRange: null, unitsPerEm: l.number, values: null, vAlphabetic: l.number, vMathematical: l.number, vectorEffect: null, vHanging: l.number, vIdeographic: l.number, version: null, vertAdvY: l.number, vertOriginX: l.number, vertOriginY: l.number, viewBox: null, viewTarget: null, visibility: null, width: null, widths: null, wordSpacing: null, writingMode: null, x: null, x1: null, x2: null, xChannelSelector: null, xHeight: l.number, y: null, y1: null, y2: null, yChannelSelector: null, z: null, zoomAndPan: null }, space: "svg", transform: u }), m = o({ properties: { xLinkActuate: null, xLinkArcRole: null, xLinkHref: null, xLinkRole: null, xLinkShow: null, xLinkTitle: null, xLinkType: null }, space: "xlink", transform: (e2, t2) => "xlink:" + t2.slice(5).toLowerCase() }), f = o({ attributes: { xmlnsxlink: "xmlns:xlink" }, properties: { xmlnsXLink: null, xmlns: null }, space: "xmlns", transform: d }), E = o({ properties: { xmlBase: null, xmlLang: null, xmlSpace: null }, space: "xml", transform: (e2, t2) => "xml:" + t2.slice(3).toLowerCase() }), T = a([c, h, m, f, E], "html"), g = a([c, p, m, f, E], "svg");
}, 44887: (e) => {
  "use strict";
  var t = Object.prototype.hasOwnProperty, n = Object.prototype.toString, r = Object.defineProperty, a = Object.getOwnPropertyDescriptor, i = function(e2) {
    return "function" == typeof Array.isArray ? Array.isArray(e2) : "[object Array]" === n.call(e2);
  }, s = function(e2) {
    if (!e2 || "[object Object]" !== n.call(e2)) return false;
    var r2, a2 = t.call(e2, "constructor"), i2 = e2.constructor && e2.constructor.prototype && t.call(e2.constructor.prototype, "isPrototypeOf");
    if (e2.constructor && !a2 && !i2) return false;
    for (r2 in e2) ;
    return void 0 === r2 || t.call(e2, r2);
  }, o = function(e2, t2) {
    r && "__proto__" === t2.name ? r(e2, t2.name, { enumerable: true, configurable: true, value: t2.newValue, writable: true }) : e2[t2.name] = t2.newValue;
  }, l = function(e2, n2) {
    if ("__proto__" === n2) {
      if (!t.call(e2, n2)) return;
      else if (a) return a(e2, n2).value;
    }
    return e2[n2];
  };
  e.exports = function e2() {
    var t2, n2, r2, a2, c, u, d = arguments[0], h = 1, p = arguments.length, m = false;
    for ("boolean" == typeof d && (m = d, d = arguments[1] || {}, h = 2), (null == d || "object" != typeof d && "function" != typeof d) && (d = {}); h < p; ++h) if (t2 = arguments[h], null != t2) for (n2 in t2) r2 = l(d, n2), d !== (a2 = l(t2, n2)) && (m && a2 && (s(a2) || (c = i(a2))) ? (c ? (c = false, u = r2 && i(r2) ? r2 : []) : u = r2 && s(r2) ? r2 : {}, o(d, { name: n2, newValue: e2(m, u, a2) })) : void 0 !== a2 && o(d, { name: n2, newValue: a2 }));
    return d;
  };
}, 53882: function(e, t, n) {
  "use strict";
  var r = (this && this.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  })(n(67832)), a = n(27514);
  function i(e2, t2) {
    var n2 = {};
    return e2 && "string" == typeof e2 && (0, r.default)(e2, function(e3, r2) {
      e3 && r2 && (n2[(0, a.camelCase)(e3, t2)] = r2);
    }), n2;
  }
  i.default = i, e.exports = i;
}, 58001: (e, t, n) => {
  "use strict";
  function r(e2) {
    let t2 = String(e2 || "").trim();
    return t2 ? t2.split(/[ \t\n\r\f]+/g) : [];
  }
  function a(e2) {
    return e2.join(" ").trim();
  }
  n.d(t, { A: () => a, q: () => r });
}, 65876: (e, t, n) => {
  "use strict";
  n.d(t, { a: () => lH, b: () => lG, c: () => c3, d: () => cW, e: () => cQ, f: () => cX, g: () => cJ, h: () => cZ, i: () => c0 });
  var r, a, i, s, o, l, c, u, d, h, p, m, f, E, T, g, A, _ = {};
  n.r(_), n.d(_, { attentionMarkers: () => o1, contentInitial: () => oQ, disable: () => o0, document: () => oW, flow: () => oK, flowInitial: () => oX, insideSpan: () => oZ, string: () => o$, text: () => oJ });
  var b = n(53239);
  let k = function(e10) {
    var t10, n10;
    if (null == e10) return C;
    if ("function" == typeof e10) return N(e10);
    if ("object" == typeof e10) {
      return Array.isArray(e10) ? (function(e11) {
        let t11 = [], n11 = -1;
        for (; ++n11 < e11.length; ) t11[n11] = k(e11[n11]);
        return N(function(...e12) {
          let n12 = -1;
          for (; ++n12 < t11.length; ) if (t11[n12].apply(this, e12)) return true;
          return false;
        });
      })(e10) : (t10 = e10, N(function(e11) {
        let n11;
        for (n11 in t10) if (e11[n11] !== t10[n11]) return false;
        return true;
      }));
    }
    if ("string" == typeof e10) {
      return n10 = e10, N(function(e11) {
        return e11 && e11.type === n10;
      });
    }
    throw Error("Expected function, string, or object as test");
  };
  function N(e10) {
    return function(t10, n10, r10) {
      return !!((function(e11) {
        return null !== e11 && "object" == typeof e11 && "type" in e11;
      })(t10) && e10.call(this, t10, "number" == typeof n10 ? n10 : void 0, r10 || void 0));
    };
  }
  function C() {
    return true;
  }
  let S = [], I = "skip";
  function y(e10, t10, n10, r10) {
    let a10;
    "function" == typeof t10 && "function" != typeof n10 ? (r10 = n10, n10 = t10) : a10 = t10;
    let i10 = k(a10), s10 = r10 ? -1 : 1;
    (function e11(a11, o10, l10) {
      let c4 = a11 && "object" == typeof a11 ? a11 : {};
      if ("string" == typeof c4.type) {
        let e12 = "string" == typeof c4.tagName ? c4.tagName : "string" == typeof c4.name ? c4.name : void 0;
        Object.defineProperty(u2, "name", { value: "node (" + a11.type + (e12 ? "<" + e12 + ">" : "") + ")" });
      }
      return u2;
      function u2() {
        var c5;
        let u3, d2, h2, p2 = S;
        if ((!t10 || i10(a11, o10, l10[l10.length - 1] || void 0)) && false === (p2 = Array.isArray(c5 = n10(a11, l10)) ? c5 : "number" == typeof c5 ? [true, c5] : null == c5 ? S : [c5])[0]) return p2;
        if ("children" in a11 && a11.children && a11.children && p2[0] !== I) for (d2 = (r10 ? a11.children.length : -1) + s10, h2 = l10.concat(a11); d2 > -1 && d2 < a11.children.length; ) {
          if (false === (u3 = e11(a11.children[d2], d2, h2)())[0]) return u3;
          d2 = "number" == typeof u3[1] ? u3[1] : d2 + s10;
        }
        return p2;
      }
    })(e10, void 0, [])();
  }
  function D(e10, t10, n10, r10) {
    let a10, i10, s10;
    "function" == typeof t10 && "function" != typeof n10 ? (i10 = void 0, s10 = t10, a10 = n10) : (i10 = t10, s10 = n10, a10 = r10), y(e10, i10, function(e11, t11) {
      let n11 = t11[t11.length - 1], r11 = n11 ? n11.children.indexOf(e11) : void 0;
      return s10(e11, r11, n11);
    }, a10);
  }
  let R = { indicator: "indicator", textOnly: "text-only", remove: "remove" };
  function x(e10, t10) {
    if ("string" != typeof e10) return null;
    try {
      return new URL(e10);
    } catch {
      if (t10) try {
        return new URL(e10, t10);
      } catch {
        return null;
      }
      if (e10.startsWith("/") || e10.startsWith("./") || e10.startsWith("../")) try {
        return new URL(e10, "http://example.com");
      } catch {
      }
      return null;
    }
  }
  let O = /* @__PURE__ */ new Set(["https:", "http:", "irc:", "ircs:", "mailto:", "xmpp:", "blob:"]), L = /* @__PURE__ */ new Set(["javascript:", "data:", "file:", "vbscript:"]);
  function v(e10, t10, n10, r10 = false, a10 = false, i10 = []) {
    if (!e10) return null;
    if ("string" == typeof e10 && e10.startsWith("#") && !a10) try {
      if (new URL(e10, "http://example.com").hash === e10) return e10;
    } catch {
    }
    if ("string" == typeof e10 && e10.startsWith("data:")) return a10 && r10 && e10.startsWith("data:image/") ? e10 : null;
    if ("string" == typeof e10 && e10.startsWith("blob:")) {
      try {
        let t11 = new URL(e10);
        if ("blob:" === t11.protocol && e10.length > 5) {
          let t12 = e10.substring(5);
          if (t12 && t12.length > 0 && "invalid" !== t12) return e10;
        }
      } catch {
      }
      return null;
    }
    let s10 = x(e10, n10);
    if (!s10 || L.has(s10.protocol) || !(O.has(s10.protocol) || i10.includes(s10.protocol) || i10.includes("*"))) return null;
    if ("mailto:" === s10.protocol || !s10.protocol.match(/^https?:$/)) return s10.href;
    let o10 = "string" == typeof e10 && (e10.startsWith("/") || e10.startsWith("./") || e10.startsWith("../"));
    return s10 && t10.some((e11) => {
      let t11 = x(e11, n10);
      return !!t11 && t11.origin === s10.origin && s10.href.startsWith(t11.href);
    }) ? o10 ? s10.pathname + s10.search + s10.hash : s10.href : t10.includes("*") ? "https:" !== s10.protocol && "http:" !== s10.protocol ? null : o10 ? s10.pathname + s10.search + s10.hash : s10.href : null;
  }
  let M = /* @__PURE__ */ Symbol("node-seen"), P = (e10, t10, n10, r10, a10, i10, s10, o10, l10) => {
    let c4 = (u2, d2, h2) => {
      if ("element" !== u2.type || u2[M]) return true;
      if ("a" === u2.tagName) {
        let n11 = v(u2.properties.href, t10, e10, false, false, a10);
        if (null !== n11) return u2.properties.href = n11, u2.properties.target = "_blank", u2.properties.rel = "noopener noreferrer", true;
        if (u2[M] = true, D(u2, c4), h2 && "number" == typeof d2) {
          let e11 = (function(e12, t11, n12) {
            return t11 === R.remove ? { type: "remove" } : t11 === R.textOnly ? { type: "replace", element: { type: "element", tagName: "span", properties: {}, children: [...e12.children] } } : { type: "replace", element: { type: "element", tagName: "span", properties: { title: "Blocked URL: " + String(e12.properties.href), class: n12 }, children: [...e12.children, { type: "text", value: " [blocked]" }] } };
          })(u2, o10, s10);
          if ("remove" === e11.type) return h2.children.splice(d2, 1), [I, d2];
          h2.children[d2] = e11.element;
        }
        return I;
      }
      if ("img" === u2.tagName) {
        let t11 = v(u2.properties.src, n10, e10, r10, true, a10);
        if (null === t11) {
          if (u2[M] = true, D(u2, c4), h2 && "number" == typeof d2) {
            let e11 = (function(e12, t12, n11) {
              if (t12 === R.remove) return { type: "remove" };
              if (t12 === R.textOnly) {
                let t13 = String(e12.properties.alt || "");
                return t13 ? { type: "replace", element: { type: "element", tagName: "span", properties: {}, children: [{ type: "text", value: t13 }] } } : { type: "remove" };
              }
              return { type: "replace", element: { type: "element", tagName: "span", properties: { class: n11 }, children: [{ type: "text", value: "[Image blocked: " + String(e12.properties.alt || "No description") + "]" }] } };
            })(u2, l10, i10);
            if ("remove" === e11.type) return h2.children.splice(d2, 1), [I, d2];
            h2.children[d2] = e11.element;
          }
          return I;
        }
        u2.properties.src = t11;
      }
      return true;
    };
    return c4;
  };
  var w = n(33182), F = n(609);
  let B = /[#.]/g;
  var H = n(3195), U = n(97215), G = n(58001);
  function j(e10, t10, n10) {
    let r10 = n10 ? (function(e11) {
      let t11 = /* @__PURE__ */ new Map();
      for (let n11 of e11) t11.set(n11.toLowerCase(), n11);
      return t11;
    })(n10) : void 0;
    return function(n11, a10, ...i10) {
      let s10;
      if (null == n11) s10 = { type: "root", children: [] }, i10.unshift(a10);
      else {
        let o10 = (s10 = (function(e11, t11) {
          let n12, r11, a11 = e11 || "", i11 = {}, s11 = 0;
          for (; s11 < a11.length; ) {
            B.lastIndex = s11;
            let e12 = B.exec(a11), t12 = a11.slice(s11, e12 ? e12.index : a11.length);
            t12 && (n12 ? "#" === n12 ? i11.id = t12 : Array.isArray(i11.className) ? i11.className.push(t12) : i11.className = [t12] : r11 = t12, s11 += t12.length), e12 && (n12 = e12[0], s11++);
          }
          return { type: "element", tagName: r11 || t11 || "div", properties: i11, children: [] };
        })(n11, t10)).tagName.toLowerCase(), l10 = r10 ? r10.get(o10) : void 0;
        if (s10.tagName = l10 || o10, (function(e11) {
          if (null === e11 || "object" != typeof e11 || Array.isArray(e11)) return true;
          if ("string" != typeof e11.type) return false;
          for (let t11 of Object.keys(e11)) {
            let n12 = e11[t11];
            if (n12 && "object" == typeof n12) {
              if (!Array.isArray(n12)) return true;
              for (let e12 of n12) if ("number" != typeof e12 && "string" != typeof e12) return true;
            }
          }
          return !!("children" in e11 && Array.isArray(e11.children));
        })(a10)) i10.unshift(a10);
        else for (let [t11, n12] of Object.entries(a10)) !(function(e11, t12, n13, r11) {
          let a11, i11 = (0, H.I)(e11, n13);
          if (null != r11) {
            if ("number" == typeof r11) {
              if (Number.isNaN(r11)) return;
              a11 = r11;
            } else a11 = "boolean" == typeof r11 ? r11 : "string" == typeof r11 ? i11.spaceSeparated ? (0, G.q)(r11) : i11.commaSeparated ? (0, F.q)(r11) : i11.commaOrSpaceSeparated ? (0, G.q)((0, F.q)(r11).join(" ")) : z(i11, i11.property, r11) : Array.isArray(r11) ? [...r11] : "style" === i11.property ? (function(e12) {
              let t13 = [];
              for (let [n14, r12] of Object.entries(e12)) t13.push([n14, r12].join(": "));
              return t13.join("; ");
            })(r11) : String(r11);
            if (Array.isArray(a11)) {
              let e12 = [];
              for (let t13 of a11) e12.push(z(i11, i11.property, t13));
              a11 = e12;
            }
            "className" === i11.property && Array.isArray(t12.className) && (a11 = t12.className.concat(a11)), t12[i11.property] = a11;
          }
        })(e10, s10.properties, t11, n12);
      }
      for (let e11 of i10) !(function e12(t11, n12) {
        if (null == n12) ;
        else if ("number" == typeof n12 || "string" == typeof n12) t11.push({ type: "text", value: String(n12) });
        else if (Array.isArray(n12)) for (let r11 of n12) e12(t11, r11);
        else if ("object" == typeof n12 && "type" in n12) "root" === n12.type ? e12(t11, n12.children) : t11.push(n12);
        else throw Error("Expected node, nodes, or string, got `" + n12 + "`");
      })(s10.children, e11);
      return "element" === s10.type && "template" === s10.tagName && (s10.content = { type: "root", children: s10.children }, s10.children = []), s10;
    };
  }
  function z(e10, t10, n10) {
    if ("string" == typeof n10) {
      if (e10.number && n10 && !Number.isNaN(Number(n10))) return Number(n10);
      if ((e10.boolean || e10.overloadedBoolean) && ("" === n10 || (0, U.S)(n10) === (0, U.S)(t10))) return true;
    }
    return n10;
  }
  let Y = j(w.qy, "div"), q = j(w.JW, "g", ["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "solidColor", "textArea", "textPath"]), V = { html: "http://www.w3.org/1999/xhtml", mathml: "http://www.w3.org/1998/Math/MathML", svg: "http://www.w3.org/2000/svg", xlink: "http://www.w3.org/1999/xlink", xml: "http://www.w3.org/XML/1998/namespace", xmlns: "http://www.w3.org/2000/xmlns/" };
  function W(e10, t10) {
    let n10 = (function(e11, t11) {
      switch (e11.nodeType) {
        case 1:
          return (function(e12, t12) {
            let n11 = e12.namespaceURI, r10 = n11 === V.svg ? q : Y, a10 = n11 === V.html ? e12.tagName.toLowerCase() : e12.tagName, i10 = n11 === V.html && "template" === a10 ? e12.content : e12, s10 = e12.getAttributeNames(), o10 = {}, l10 = -1;
            for (; ++l10 < s10.length; ) o10[s10[l10]] = e12.getAttribute(s10[l10]) || "";
            return r10(a10, o10, Q(i10, t12));
          })(e11, t11);
        case 3:
          return { type: "text", value: e11.nodeValue || "" };
        case 8:
          return { type: "comment", value: e11.nodeValue || "" };
        case 9:
        case 11:
          return (function(e12, t12) {
            return { type: "root", children: Q(e12, t12) };
          })(e11, t11);
        case 10:
          return { type: "doctype" };
        default:
          return;
      }
    })(e10, t10);
    return n10 && t10.afterTransform && t10.afterTransform(e10, n10), n10;
  }
  function Q(e10, t10) {
    let n10 = e10.childNodes, r10 = [], a10 = -1;
    for (; ++a10 < n10.length; ) {
      let e11 = W(n10[a10], t10);
      void 0 !== e11 && r10.push(e11);
    }
    return r10;
  }
  let X = new DOMParser(), K = function(e10, t10, n10) {
    let r10 = k(n10);
    if (!e10 || !e10.type || !e10.children) throw Error("Expected parent node");
    if ("number" == typeof t10) {
      if (t10 < 0 || t10 === Number.POSITIVE_INFINITY) throw Error("Expected positive finite number as index");
    } else if ((t10 = e10.children.indexOf(t10)) < 0) throw Error("Expected child node or index");
    for (; ++t10 < e10.children.length; ) if (r10(e10.children[t10], t10, e10)) return e10.children[t10];
  }, $ = function(e10) {
    if (null == e10) return Z;
    if ("string" == typeof e10) {
      var t10;
      return t10 = e10, J(function(e11) {
        return e11.tagName === t10;
      });
    }
    if ("object" == typeof e10) {
      var n10 = e10;
      let t11 = [], r10 = -1;
      for (; ++r10 < n10.length; ) t11[r10] = $(n10[r10]);
      return J(function(...e11) {
        let n11 = -1;
        for (; ++n11 < t11.length; ) if (t11[n11].apply(this, e11)) return true;
        return false;
      });
    }
    if ("function" == typeof e10) return J(e10);
    throw Error("Expected function, string, or array as `test`");
  };
  function J(e10) {
    return function(t10, n10, r10) {
      var a10;
      return !!(null !== (a10 = t10) && "object" == typeof a10 && "type" in a10 && "tagName" in a10 && e10.call(this, t10, "number" == typeof n10 ? n10 : void 0, r10 || void 0));
    };
  }
  function Z(e10) {
    return !!(e10 && "object" == typeof e10 && "type" in e10 && "element" === e10.type && "tagName" in e10 && "string" == typeof e10.tagName);
  }
  let ee = /\n/g, et = /[\t ]+/g, en = $("br"), er = $(function(e10) {
    return "td" === e10.tagName || "th" === e10.tagName;
  }), ea = $("p"), ei = $("tr"), es = $(["datalist", "head", "noembed", "noframes", "noscript", "rp", "script", "style", "template", "title", function(e10) {
    return !!(e10.properties || {}).hidden;
  }, function(e10) {
    return "dialog" === e10.tagName && !(e10.properties || {}).open;
  }]), eo = $(["address", "article", "aside", "blockquote", "body", "caption", "center", "dd", "dialog", "dir", "dl", "dt", "div", "figure", "figcaption", "footer", "form,", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "legend", "li", "listing", "main", "menu", "nav", "ol", "p", "plaintext", "pre", "section", "ul", "xmp"]);
  function el(e10, t10) {
    let n10, r10 = String(e10.value), a10 = [], i10 = [], s10 = 0;
    for (; s10 <= r10.length; ) {
      ee.lastIndex = s10;
      let e11 = ee.exec(r10), n11 = e11 && "index" in e11 ? e11.index : r10.length;
      a10.push((function(e12, t11, n12) {
        let r11, a11 = [], i11 = 0;
        for (; i11 < e12.length; ) {
          et.lastIndex = i11;
          let n13 = et.exec(e12);
          r11 = n13 ? n13.index : e12.length, i11 || r11 || !n13 || t11 || a11.push(""), i11 !== r11 && a11.push(e12.slice(i11, r11)), i11 = n13 ? r11 + n13[0].length : r11;
        }
        return i11 === r11 || n12 || a11.push(""), a11.join(" ");
      })(r10.slice(s10, n11).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ""), 0 !== s10 || t10.breakBefore, n11 !== r10.length || t10.breakAfter)), s10 = n11 + 1;
    }
    let o10 = -1;
    for (; ++o10 < a10.length; ) 8203 === a10[o10].charCodeAt(a10[o10].length - 1) || o10 < a10.length - 1 && 8203 === a10[o10 + 1].charCodeAt(0) ? (i10.push(a10[o10]), n10 = void 0) : a10[o10] ? ("number" == typeof n10 && i10.push(n10), i10.push(a10[o10]), n10 = 0) : (0 === o10 || o10 === a10.length - 1) && i10.push(0);
    return i10;
  }
  function ec(e10, t10) {
    if ("element" === e10.type) {
      let n10 = e10.properties || {};
      switch (e10.tagName) {
        case "listing":
        case "plaintext":
        case "xmp":
          return "pre";
        case "nobr":
          return "nowrap";
        case "pre":
          return n10.wrap ? "pre-wrap" : "pre";
        case "td":
        case "th":
          return n10.noWrap ? "nowrap" : t10.whitespace;
        case "textarea":
          return "pre-wrap";
      }
    }
    return t10.whitespace;
  }
  var eu = n(6164);
  let ed = {}, eh = [];
  function ep(e10) {
    let t10 = e10 || ed;
    return function(e11, n10) {
      y(e11, "element", function(e12, r10) {
        let a10, i10 = Array.isArray(e12.properties.className) ? e12.properties.className : eh, s10 = i10.includes("language-math"), o10 = i10.includes("math-display"), l10 = i10.includes("math-inline"), c4 = o10;
        if (!s10 && !o10 && !l10) return;
        let u2 = r10[r10.length - 1], d2 = e12;
        if ("code" === e12.tagName && s10 && u2 && "element" === u2.type && "pre" === u2.tagName && (d2 = u2, u2 = r10[r10.length - 2], c4 = true), !u2) return;
        let h2 = (function(e13, t11) {
          let n11, r11 = "children" in e13 ? e13.children : [], a11 = eo(e13), i11 = ec(e13, { whitespace: (t11 || {}).whitespace || "normal", breakBefore: false, breakAfter: false }), s11 = [];
          ("text" === e13.type || "comment" === e13.type) && s11.push(...el(e13, { whitespace: i11, breakBefore: true, breakAfter: true }));
          let o11 = -1;
          for (; ++o11 < r11.length; ) s11.push(...(function e14(t12, n12, r12) {
            return "element" === t12.type ? (function(t13, n13, r13) {
              let a12, i12, s12 = ec(t13, r13), o12 = t13.children || [], l12 = -1, c5 = [];
              if (es(t13)) return c5;
              for (en(t13) || ei(t13) && K(n13, t13, ei) ? i12 = "\n" : ea(t13) ? (a12 = 2, i12 = 2) : eo(t13) && (a12 = 1, i12 = 1); ++l12 < o12.length; ) c5 = c5.concat(e14(o12[l12], t13, { whitespace: s12, breakBefore: l12 ? void 0 : a12, breakAfter: l12 < o12.length - 1 ? en(o12[l12 + 1]) : i12 }));
              return er(t13) && K(n13, t13, er) && c5.push("	"), a12 && c5.unshift(a12), i12 && c5.push(i12), c5;
            })(t12, n12, r12) : "text" === t12.type ? "normal" === r12.whitespace ? el(t12, r12) : [String(t12.value)] : [];
          })(r11[o11], e13, { whitespace: i11, breakBefore: o11 ? void 0 : a11, breakAfter: o11 < r11.length - 1 ? en(r11[o11 + 1]) : a11 }));
          let l11 = [];
          for (o11 = -1; ++o11 < s11.length; ) {
            let e14 = s11[o11];
            "number" == typeof e14 ? void 0 !== n11 && e14 > n11 && (n11 = e14) : e14 && (void 0 !== n11 && n11 > -1 && l11.push("\n".repeat(n11) || " "), n11 = -1, l11.push(e14));
          }
          return l11.join("");
        })(d2, { whitespace: "pre" });
        try {
          a10 = eu.default.renderToString(h2, { ...t10, displayMode: c4, throwOnError: true });
        } catch (s11) {
          let i11 = s11.name.toLowerCase();
          n10.message("Could not render math with KaTeX", { ancestors: [...r10, e12], cause: s11, place: e12.position, ruleId: i11, source: "rehype-katex" });
          try {
            a10 = eu.default.renderToString(h2, { ...t10, displayMode: c4, strict: "ignore", throwOnError: false });
          } catch {
            a10 = [{ type: "element", tagName: "span", properties: { className: ["katex-error"], style: "color:" + (t10.errorColor || "#cc0000"), title: String(s11) }, children: [{ type: "text", value: h2 }] }];
          }
        }
        if ("string" == typeof a10) {
          var p2, m2;
          a10 = (p2 = a10, m2 = { fragment: true }, W(m2?.fragment ? (function(e13) {
            let t11 = document.createElement("template");
            return t11.innerHTML = e13, t11.content;
          })(p2) : X.parseFromString(p2, "text/html"), {}) || { type: "root", children: [] }).children;
        }
        let f2 = u2.children.indexOf(d2);
        return u2.children.splice(f2, 1, ...a10), I;
      });
    };
  }
  let em = "object" == typeof self ? self : globalThis, ef = (e10, t10) => {
    let n10 = (t11, n11) => (e10.set(n11, t11), t11), r10 = (a10) => {
      if (e10.has(a10)) return e10.get(a10);
      let [i10, s10] = t10[a10];
      switch (i10) {
        case 0:
        case -1:
          return n10(s10, a10);
        case 1: {
          let e11 = n10([], a10);
          for (let t11 of s10) e11.push(r10(t11));
          return e11;
        }
        case 2: {
          let e11 = n10({}, a10);
          for (let [t11, n11] of s10) e11[r10(t11)] = r10(n11);
          return e11;
        }
        case 3:
          return n10(new Date(s10), a10);
        case 4: {
          let { source: e11, flags: t11 } = s10;
          return n10(new RegExp(e11, t11), a10);
        }
        case 5: {
          let e11 = n10(/* @__PURE__ */ new Map(), a10);
          for (let [t11, n11] of s10) e11.set(r10(t11), r10(n11));
          return e11;
        }
        case 6: {
          let e11 = n10(/* @__PURE__ */ new Set(), a10);
          for (let t11 of s10) e11.add(r10(t11));
          return e11;
        }
        case 7: {
          let { name: e11, message: t11 } = s10;
          return n10(new em[e11](t11), a10);
        }
        case 8:
          return n10(BigInt(s10), a10);
        case "BigInt":
          return n10(Object(BigInt(s10)), a10);
        case "ArrayBuffer":
          return n10(new Uint8Array(s10).buffer, s10);
        case "DataView": {
          let { buffer: e11 } = new Uint8Array(s10);
          return n10(new DataView(e11), s10);
        }
      }
      return n10(new em[i10](s10), a10);
    };
    return r10;
  }, eE = (e10) => ef(/* @__PURE__ */ new Map(), e10)(0), { toString: eT } = {}, { keys: eg } = Object, eA = (e10) => {
    let t10 = typeof e10;
    if ("object" !== t10 || !e10) return [0, t10];
    let n10 = eT.call(e10).slice(8, -1);
    switch (n10) {
      case "Array":
        return [1, ""];
      case "Object":
        return [2, ""];
      case "Date":
        return [3, ""];
      case "RegExp":
        return [4, ""];
      case "Map":
        return [5, ""];
      case "Set":
        return [6, ""];
      case "DataView":
        return [1, n10];
    }
    return n10.includes("Array") ? [1, n10] : n10.includes("Error") ? [7, n10] : [2, n10];
  }, e_ = ([e10, t10]) => 0 === e10 && ("function" === t10 || "symbol" === t10), eb = (e10, t10, n10, r10) => {
    let a10 = (e11, t11) => {
      let a11 = r10.push(e11) - 1;
      return n10.set(t11, a11), a11;
    }, i10 = (r11) => {
      if (n10.has(r11)) return n10.get(r11);
      let [s10, o10] = eA(r11);
      switch (s10) {
        case 0: {
          let t11 = r11;
          switch (o10) {
            case "bigint":
              s10 = 8, t11 = r11.toString();
              break;
            case "function":
            case "symbol":
              if (e10) throw TypeError("unable to serialize " + o10);
              t11 = null;
              break;
            case "undefined":
              return a10([-1], r11);
          }
          return a10([s10, t11], r11);
        }
        case 1: {
          if (o10) {
            let e12 = r11;
            return "DataView" === o10 ? e12 = new Uint8Array(r11.buffer) : "ArrayBuffer" === o10 && (e12 = new Uint8Array(r11)), a10([o10, [...e12]], r11);
          }
          let e11 = [], t11 = a10([s10, e11], r11);
          for (let t12 of r11) e11.push(i10(t12));
          return t11;
        }
        case 2: {
          if (o10) switch (o10) {
            case "BigInt":
              return a10([o10, r11.toString()], r11);
            case "Boolean":
            case "Number":
            case "String":
              return a10([o10, r11.valueOf()], r11);
          }
          if (t10 && "toJSON" in r11) return i10(r11.toJSON());
          let n11 = [], l11 = a10([s10, n11], r11);
          for (let t11 of eg(r11)) (e10 || !e_(eA(r11[t11]))) && n11.push([i10(t11), i10(r11[t11])]);
          return l11;
        }
        case 3:
          return a10([s10, r11.toISOString()], r11);
        case 4: {
          let { source: e11, flags: t11 } = r11;
          return a10([s10, { source: e11, flags: t11 }], r11);
        }
        case 5: {
          let t11 = [], n11 = a10([s10, t11], r11);
          for (let [n12, a11] of r11) (e10 || !(e_(eA(n12)) || e_(eA(a11)))) && t11.push([i10(n12), i10(a11)]);
          return n11;
        }
        case 6: {
          let t11 = [], n11 = a10([s10, t11], r11);
          for (let n12 of r11) (e10 || !e_(eA(n12))) && t11.push(i10(n12));
          return n11;
        }
      }
      let { message: l10 } = r11;
      return a10([s10, { name: o10, message: l10 }], r11);
    };
    return i10;
  }, ek = (e10, { json: t10, lossy: n10 } = {}) => {
    let r10 = [];
    return eb(!(t10 || n10), !!t10, /* @__PURE__ */ new Map(), r10)(e10), r10;
  }, eN = "function" == typeof structuredClone ? (e10, t10) => t10 && ("json" in t10 || "lossy" in t10) ? eE(ek(e10, t10)) : structuredClone(e10) : (e10, t10) => eE(ek(e10, t10));
  function eC(e10, t10) {
    let n10 = e10.indexOf("\r", t10), r10 = e10.indexOf("\n", t10);
    return -1 === r10 ? n10 : -1 === n10 || n10 + 1 === r10 ? r10 : n10 < r10 ? n10 : r10;
  }
  let eS = {}.hasOwnProperty, eI = Object.prototype;
  function ey(e10, t10) {
    let n10;
    switch (t10.nodeName) {
      case "#comment":
        return n10 = { type: "comment", value: t10.data }, eR(e10, t10, n10), n10;
      case "#document":
      case "#document-fragment": {
        let r10 = "mode" in t10 && ("quirks" === t10.mode || "limited-quirks" === t10.mode);
        if (n10 = { type: "root", children: eD(e10, t10.childNodes), data: { quirksMode: r10 } }, e10.file && e10.location) {
          let t11 = String(e10.file), r11 = (function(e11) {
            let t12 = String(e11), n11 = [];
            return { toOffset: function(e12) {
              if (e12 && "number" == typeof e12.line && "number" == typeof e12.column && !Number.isNaN(e12.line) && !Number.isNaN(e12.column)) {
                for (; n11.length < e12.line; ) {
                  let e13 = n11[n11.length - 1], r13 = eC(t12, e13), a11 = -1 === r13 ? t12.length + 1 : r13 + 1;
                  if (e13 === a11) break;
                  n11.push(a11);
                }
                let r12 = (e12.line > 1 ? n11[e12.line - 2] : 0) + e12.column - 1;
                if (r12 < n11[e12.line - 1]) return r12;
              }
            }, toPoint: function(e12) {
              if ("number" == typeof e12 && e12 > -1 && e12 <= t12.length) {
                let r12 = 0;
                for (; ; ) {
                  let a11 = n11[r12];
                  if (void 0 === a11) {
                    let e13 = eC(t12, n11[r12 - 1]);
                    a11 = -1 === e13 ? t12.length + 1 : e13 + 1, n11[r12] = a11;
                  }
                  if (a11 > e12) return { line: r12 + 1, column: e12 - (r12 > 0 ? n11[r12 - 1] : 0) + 1, offset: e12 };
                  r12++;
                }
              }
            } };
          })(t11), a10 = r11.toPoint(0), i10 = r11.toPoint(t11.length);
          n10.position = { start: a10, end: i10 };
        }
        return n10;
      }
      case "#documentType":
        return eR(e10, t10, n10 = { type: "doctype" }), n10;
      case "#text":
        return n10 = { type: "text", value: t10.value }, eR(e10, t10, n10), n10;
      default:
        return (function(e11, t11) {
          let n11 = e11.schema;
          e11.schema = t11.namespaceURI === V.svg ? w.JW : w.qy;
          let r10 = -1, a10 = {};
          for (; ++r10 < t11.attrs.length; ) {
            let e12 = t11.attrs[r10], n12 = (e12.prefix ? e12.prefix + ":" : "") + e12.name;
            eS.call(eI, n12) || (a10[n12] = e12.value);
          }
          let i10 = ("svg" === e11.schema.space ? q : Y)(t11.tagName, a10, eD(e11, t11.childNodes));
          if (eR(e11, t11, i10), "template" === i10.tagName) {
            let n12 = t11.sourceCodeLocation, r11 = n12 && n12.startTag && ex(n12.startTag), a11 = n12 && n12.endTag && ex(n12.endTag), s10 = ey(e11, t11.content);
            r11 && a11 && e11.file && (s10.position = { start: r11.end, end: a11.start }), i10.content = s10;
          }
          return e11.schema = n11, i10;
        })(e10, t10);
    }
  }
  function eD(e10, t10) {
    let n10 = -1, r10 = [];
    for (; ++n10 < t10.length; ) {
      let a10 = ey(e10, t10[n10]);
      r10.push(a10);
    }
    return r10;
  }
  function eR(e10, t10, n10) {
    if ("sourceCodeLocation" in t10 && t10.sourceCodeLocation && e10.file) {
      let r10 = (function(e11, t11, n11) {
        let r11 = ex(n11);
        if ("element" === t11.type) {
          let a10 = t11.children[t11.children.length - 1];
          if (r11 && !n11.endTag && a10 && a10.position && a10.position.end && (r11.end = Object.assign({}, a10.position.end)), e11.verbose) {
            let r12, a11 = {};
            if (n11.attrs) for (r12 in n11.attrs) eS.call(n11.attrs, r12) && (a11[(0, H.I)(e11.schema, r12).property] = ex(n11.attrs[r12]));
            n11.startTag;
            let i10 = ex(n11.startTag), s10 = n11.endTag ? ex(n11.endTag) : void 0, o10 = { opening: i10 };
            s10 && (o10.closing = s10), o10.properties = a11, t11.data = { position: o10 };
          }
        }
        return r11;
      })(e10, n10, t10.sourceCodeLocation);
      r10 && (e10.location = true, n10.position = r10);
    }
  }
  function ex(e10) {
    let t10 = eO({ line: e10.startLine, column: e10.startCol, offset: e10.startOffset }), n10 = eO({ line: e10.endLine, column: e10.endCol, offset: e10.endOffset });
    return t10 || n10 ? { start: t10, end: n10 } : void 0;
  }
  function eO(e10) {
    return e10.line && e10.column ? e10 : void 0;
  }
  var eL = n(92232);
  let ev = {}.hasOwnProperty, eM = (0, eL.A)("type", { handlers: { root: function(e10, t10) {
    let n10 = { nodeName: "#document", mode: (e10.data || {}).quirksMode ? "quirks" : "no-quirks", childNodes: [] };
    return n10.childNodes = eP(e10.children, n10, t10), ew(e10, n10), n10;
  }, element: function(e10, t10) {
    let n10, r10 = t10;
    "element" === e10.type && "svg" === e10.tagName.toLowerCase() && "html" === t10.space && (r10 = w.JW);
    let a10 = [];
    if (e10.properties) {
      for (n10 in e10.properties) if ("children" !== n10 && ev.call(e10.properties, n10)) {
        let t11 = (function(e11, t12, n11) {
          let r11 = (0, H.I)(e11, t12);
          if (false === n11 || null == n11 || "number" == typeof n11 && Number.isNaN(n11) || !n11 && r11.boolean) return;
          Array.isArray(n11) && (n11 = r11.commaSeparated ? (0, F.A)(n11) : (0, G.A)(n11));
          let a11 = { name: r11.attribute, value: true === n11 ? "" : String(n11) };
          if (r11.space && "html" !== r11.space && "svg" !== r11.space) {
            let e12 = a11.name.indexOf(":");
            e12 < 0 ? a11.prefix = "" : (a11.name = a11.name.slice(e12 + 1), a11.prefix = r11.attribute.slice(0, e12)), a11.namespace = V[r11.space];
          }
          return a11;
        })(r10, n10, e10.properties[n10]);
        t11 && a10.push(t11);
      }
    }
    let i10 = r10.space, s10 = { nodeName: e10.tagName, tagName: e10.tagName, attrs: a10, namespaceURI: V[i10], childNodes: [], parentNode: null };
    return s10.childNodes = eP(e10.children, s10, r10), ew(e10, s10), "template" === e10.tagName && e10.content && (s10.content = (function(e11, t11) {
      let n11 = { nodeName: "#document-fragment", childNodes: [] };
      return n11.childNodes = eP(e11.children, n11, t11), ew(e11, n11), n11;
    })(e10.content, r10)), s10;
  }, text: function(e10) {
    let t10 = { nodeName: "#text", value: e10.value, parentNode: null };
    return ew(e10, t10), t10;
  }, comment: function(e10) {
    let t10 = { nodeName: "#comment", data: e10.value, parentNode: null };
    return ew(e10, t10), t10;
  }, doctype: function(e10) {
    let t10 = { nodeName: "#documentType", name: "html", publicId: "", systemId: "", parentNode: null };
    return ew(e10, t10), t10;
  } } });
  function eP(e10, t10, n10) {
    let r10 = -1, a10 = [];
    if (e10) for (; ++r10 < e10.length; ) {
      let i10 = eM(e10[r10], n10);
      i10.parentNode = t10, a10.push(i10);
    }
    return a10;
  }
  function ew(e10, t10) {
    let n10 = e10.position;
    n10 && n10.start && n10.end && (n10.start.offset, n10.end.offset, t10.sourceCodeLocation = { startLine: n10.start.line, startCol: n10.start.column, startOffset: n10.start.offset, endLine: n10.end.line, endCol: n10.end.column, endOffset: n10.end.offset });
  }
  var eF = n(99383);
  let eB = /* @__PURE__ */ new Set([65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1048574, 1048575, 1114110, 1114111]);
  !(function(e10) {
    e10[e10.EOF = -1] = "EOF", e10[e10.NULL = 0] = "NULL", e10[e10.TABULATION = 9] = "TABULATION", e10[e10.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", e10[e10.LINE_FEED = 10] = "LINE_FEED", e10[e10.FORM_FEED = 12] = "FORM_FEED", e10[e10.SPACE = 32] = "SPACE", e10[e10.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", e10[e10.QUOTATION_MARK = 34] = "QUOTATION_MARK", e10[e10.NUMBER_SIGN = 35] = "NUMBER_SIGN", e10[e10.AMPERSAND = 38] = "AMPERSAND", e10[e10.APOSTROPHE = 39] = "APOSTROPHE", e10[e10.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", e10[e10.SOLIDUS = 47] = "SOLIDUS", e10[e10.DIGIT_0 = 48] = "DIGIT_0", e10[e10.DIGIT_9 = 57] = "DIGIT_9", e10[e10.SEMICOLON = 59] = "SEMICOLON", e10[e10.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", e10[e10.EQUALS_SIGN = 61] = "EQUALS_SIGN", e10[e10.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", e10[e10.QUESTION_MARK = 63] = "QUESTION_MARK", e10[e10.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", e10[e10.LATIN_CAPITAL_F = 70] = "LATIN_CAPITAL_F", e10[e10.LATIN_CAPITAL_X = 88] = "LATIN_CAPITAL_X", e10[e10.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", e10[e10.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", e10[e10.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", e10[e10.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", e10[e10.LATIN_SMALL_F = 102] = "LATIN_SMALL_F", e10[e10.LATIN_SMALL_X = 120] = "LATIN_SMALL_X", e10[e10.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z", e10[e10.REPLACEMENT_CHARACTER = 65533] = "REPLACEMENT_CHARACTER";
  })(r = r || (r = {}));
  let eH = { DASH_DASH: "--", CDATA_START: "[CDATA[", DOCTYPE: "doctype", SCRIPT: "script", PUBLIC: "public", SYSTEM: "system" };
  function eU(e10) {
    return e10 >= 55296 && e10 <= 57343;
  }
  function eG(e10) {
    return 32 !== e10 && 10 !== e10 && 13 !== e10 && 9 !== e10 && 12 !== e10 && e10 >= 1 && e10 <= 31 || e10 >= 127 && e10 <= 159;
  }
  function ej(e10) {
    return e10 >= 64976 && e10 <= 65007 || eB.has(e10);
  }
  !(function(e10) {
    e10.controlCharacterInInputStream = "control-character-in-input-stream", e10.noncharacterInInputStream = "noncharacter-in-input-stream", e10.surrogateInInputStream = "surrogate-in-input-stream", e10.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", e10.endTagWithAttributes = "end-tag-with-attributes", e10.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", e10.unexpectedSolidusInTag = "unexpected-solidus-in-tag", e10.unexpectedNullCharacter = "unexpected-null-character", e10.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", e10.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", e10.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", e10.missingEndTagName = "missing-end-tag-name", e10.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", e10.unknownNamedCharacterReference = "unknown-named-character-reference", e10.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", e10.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", e10.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", e10.eofBeforeTagName = "eof-before-tag-name", e10.eofInTag = "eof-in-tag", e10.missingAttributeValue = "missing-attribute-value", e10.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", e10.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", e10.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", e10.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", e10.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", e10.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", e10.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", e10.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", e10.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", e10.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", e10.cdataInHtmlContent = "cdata-in-html-content", e10.incorrectlyOpenedComment = "incorrectly-opened-comment", e10.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", e10.eofInDoctype = "eof-in-doctype", e10.nestedComment = "nested-comment", e10.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", e10.eofInComment = "eof-in-comment", e10.incorrectlyClosedComment = "incorrectly-closed-comment", e10.eofInCdata = "eof-in-cdata", e10.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", e10.nullCharacterReference = "null-character-reference", e10.surrogateCharacterReference = "surrogate-character-reference", e10.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", e10.controlCharacterReference = "control-character-reference", e10.noncharacterCharacterReference = "noncharacter-character-reference", e10.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", e10.missingDoctypeName = "missing-doctype-name", e10.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", e10.duplicateAttribute = "duplicate-attribute", e10.nonConformingDoctype = "non-conforming-doctype", e10.missingDoctype = "missing-doctype", e10.misplacedDoctype = "misplaced-doctype", e10.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", e10.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", e10.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", e10.openElementsLeftAfterEof = "open-elements-left-after-eof", e10.abandonedHeadElementChild = "abandoned-head-element-child", e10.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", e10.nestedNoscriptInHead = "nested-noscript-in-head", e10.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
  })(a = a || (a = {}));
  class ez {
    constructor(e10) {
      this.handler = e10, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = false, this.lastChunkWritten = false, this.endOfChunkHit = false, this.bufferWaterline = 65536, this.isEol = false, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1;
    }
    get col() {
      return this.pos - this.lineStartPos + Number(this.lastGapPos !== this.pos);
    }
    get offset() {
      return this.droppedBufferSize + this.pos;
    }
    getError(e10) {
      let { line: t10, col: n10, offset: r10 } = this;
      return { code: e10, startLine: t10, endLine: t10, startCol: n10, endCol: n10, startOffset: r10, endOffset: r10 };
    }
    _err(e10) {
      this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(e10)));
    }
    _addGap() {
      this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos;
    }
    _processSurrogate(e10) {
      if (this.pos !== this.html.length - 1) {
        let t10 = this.html.charCodeAt(this.pos + 1);
        if (t10 >= 56320 && t10 <= 57343) return this.pos++, this._addGap(), (e10 - 55296) * 1024 + 9216 + t10;
      } else if (!this.lastChunkWritten) return this.endOfChunkHit = true, r.EOF;
      return this._err(a.surrogateInInputStream), e10;
    }
    willDropParsedChunk() {
      return this.pos > this.bufferWaterline;
    }
    dropParsedChunk() {
      this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0);
    }
    write(e10, t10) {
      this.html.length > 0 ? this.html += e10 : this.html = e10, this.endOfChunkHit = false, this.lastChunkWritten = t10;
    }
    insertHtmlAtCurrentPos(e10) {
      this.html = this.html.substring(0, this.pos + 1) + e10 + this.html.substring(this.pos + 1), this.endOfChunkHit = false;
    }
    startsWith(e10, t10) {
      if (this.pos + e10.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, false;
      if (t10) return this.html.startsWith(e10, this.pos);
      for (let t11 = 0; t11 < e10.length; t11++) if ((32 | this.html.charCodeAt(this.pos + t11)) !== e10.charCodeAt(t11)) return false;
      return true;
    }
    peek(e10) {
      let t10 = this.pos + e10;
      if (t10 >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, r.EOF;
      let n10 = this.html.charCodeAt(t10);
      return n10 === r.CARRIAGE_RETURN ? r.LINE_FEED : n10;
    }
    advance() {
      if (this.pos++, this.isEol && (this.isEol = false, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, r.EOF;
      let e10 = this.html.charCodeAt(this.pos);
      return e10 === r.CARRIAGE_RETURN ? (this.isEol = true, this.skipNextNewLine = true, r.LINE_FEED) : e10 === r.LINE_FEED && (this.isEol = true, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = false, this._addGap(), this.advance()) : (this.skipNextNewLine = false, eU(e10) && (e10 = this._processSurrogate(e10)), null === this.handler.onParseError || e10 > 31 && e10 < 127 || e10 === r.LINE_FEED || e10 === r.CARRIAGE_RETURN || e10 > 159 && e10 < 64976 || this._checkForProblematicCharacters(e10), e10);
    }
    _checkForProblematicCharacters(e10) {
      eG(e10) ? this._err(a.controlCharacterInInputStream) : ej(e10) && this._err(a.noncharacterInInputStream);
    }
    retreat(e10) {
      for (this.pos -= e10; this.pos < this.lastGapPos; ) this.lastGapPos = this.gapStack.pop(), this.pos--;
      this.isEol = false;
    }
  }
  function eY(e10, t10) {
    for (let n10 = e10.attrs.length - 1; n10 >= 0; n10--) if (e10.attrs[n10].name === t10) return e10.attrs[n10].value;
    return null;
  }
  !(function(e10) {
    e10[e10.CHARACTER = 0] = "CHARACTER", e10[e10.NULL_CHARACTER = 1] = "NULL_CHARACTER", e10[e10.WHITESPACE_CHARACTER = 2] = "WHITESPACE_CHARACTER", e10[e10.START_TAG = 3] = "START_TAG", e10[e10.END_TAG = 4] = "END_TAG", e10[e10.COMMENT = 5] = "COMMENT", e10[e10.DOCTYPE = 6] = "DOCTYPE", e10[e10.EOF = 7] = "EOF", e10[e10.HIBERNATION = 8] = "HIBERNATION";
  })(i = i || (i = {}));
  let eq = new Uint16Array('\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map((e10) => e10.charCodeAt(0))), eV = new Uint16Array("\u0200aglq	\x1B\u026D\0\0p;\u4026os;\u4027t;\u403Et;\u403Cuot;\u4022".split("").map((e10) => e10.charCodeAt(0))), eW = /* @__PURE__ */ new Map([[0, 65533], [128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]), eQ = null != (s = String.fromCodePoint) ? s : function(e10) {
    let t10 = "";
    return e10 > 65535 && (e10 -= 65536, t10 += String.fromCharCode(e10 >>> 10 & 1023 | 55296), e10 = 56320 | 1023 & e10), t10 += String.fromCharCode(e10);
  };
  function eX(e10) {
    return e10 >= o.ZERO && e10 <= o.NINE;
  }
  !(function(e10) {
    e10[e10.NUM = 35] = "NUM", e10[e10.SEMI = 59] = "SEMI", e10[e10.EQUALS = 61] = "EQUALS", e10[e10.ZERO = 48] = "ZERO", e10[e10.NINE = 57] = "NINE", e10[e10.LOWER_A = 97] = "LOWER_A", e10[e10.LOWER_F = 102] = "LOWER_F", e10[e10.LOWER_X = 120] = "LOWER_X", e10[e10.LOWER_Z = 122] = "LOWER_Z", e10[e10.UPPER_A = 65] = "UPPER_A", e10[e10.UPPER_F = 70] = "UPPER_F", e10[e10.UPPER_Z = 90] = "UPPER_Z";
  })(o || (o = {})), !(function(e10) {
    e10[e10.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e10[e10.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", e10[e10.JUMP_TABLE = 127] = "JUMP_TABLE";
  })(l || (l = {})), !(function(e10) {
    e10[e10.EntityStart = 0] = "EntityStart", e10[e10.NumericStart = 1] = "NumericStart", e10[e10.NumericDecimal = 2] = "NumericDecimal", e10[e10.NumericHex = 3] = "NumericHex", e10[e10.NamedEntity = 4] = "NamedEntity";
  })(c || (c = {})), (function(e10) {
    e10[e10.Legacy = 0] = "Legacy", e10[e10.Strict = 1] = "Strict", e10[e10.Attribute = 2] = "Attribute";
  })(u || (u = {}));
  class eK {
    constructor(e10, t10, n10) {
      this.decodeTree = e10, this.emitCodePoint = t10, this.errors = n10, this.state = c.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = u.Strict;
    }
    startEntity(e10) {
      this.decodeMode = e10, this.state = c.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
    }
    write(e10, t10) {
      switch (this.state) {
        case c.EntityStart:
          if (e10.charCodeAt(t10) === o.NUM) return this.state = c.NumericStart, this.consumed += 1, this.stateNumericStart(e10, t10 + 1);
          return this.state = c.NamedEntity, this.stateNamedEntity(e10, t10);
        case c.NumericStart:
          return this.stateNumericStart(e10, t10);
        case c.NumericDecimal:
          return this.stateNumericDecimal(e10, t10);
        case c.NumericHex:
          return this.stateNumericHex(e10, t10);
        case c.NamedEntity:
          return this.stateNamedEntity(e10, t10);
      }
    }
    stateNumericStart(e10, t10) {
      return t10 >= e10.length ? -1 : (32 | e10.charCodeAt(t10)) === o.LOWER_X ? (this.state = c.NumericHex, this.consumed += 1, this.stateNumericHex(e10, t10 + 1)) : (this.state = c.NumericDecimal, this.stateNumericDecimal(e10, t10));
    }
    addToNumericResult(e10, t10, n10, r10) {
      if (t10 !== n10) {
        let a10 = n10 - t10;
        this.result = this.result * Math.pow(r10, a10) + parseInt(e10.substr(t10, a10), r10), this.consumed += a10;
      }
    }
    stateNumericHex(e10, t10) {
      let n10 = t10;
      for (; t10 < e10.length; ) {
        var r10;
        let a10 = e10.charCodeAt(t10);
        if (!eX(a10) && (!((r10 = a10) >= o.UPPER_A) || !(r10 <= o.UPPER_F)) && (!(r10 >= o.LOWER_A) || !(r10 <= o.LOWER_F))) return this.addToNumericResult(e10, n10, t10, 16), this.emitNumericEntity(a10, 3);
        t10 += 1;
      }
      return this.addToNumericResult(e10, n10, t10, 16), -1;
    }
    stateNumericDecimal(e10, t10) {
      let n10 = t10;
      for (; t10 < e10.length; ) {
        let r10 = e10.charCodeAt(t10);
        if (!eX(r10)) return this.addToNumericResult(e10, n10, t10, 10), this.emitNumericEntity(r10, 2);
        t10 += 1;
      }
      return this.addToNumericResult(e10, n10, t10, 10), -1;
    }
    emitNumericEntity(e10, t10) {
      var n10, r10, a10;
      if (this.consumed <= t10) return null == (n10 = this.errors) || n10.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
      if (e10 === o.SEMI) this.consumed += 1;
      else if (this.decodeMode === u.Strict) return 0;
      return this.emitCodePoint((r10 = this.result) >= 55296 && r10 <= 57343 || r10 > 1114111 ? 65533 : null != (a10 = eW.get(r10)) ? a10 : r10, this.consumed), this.errors && (e10 !== o.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
    }
    stateNamedEntity(e10, t10) {
      let { decodeTree: n10 } = this, r10 = n10[this.treeIndex], a10 = (r10 & l.VALUE_LENGTH) >> 14;
      for (; t10 < e10.length; t10++, this.excess++) {
        let i10 = e10.charCodeAt(t10);
        if (this.treeIndex = eJ(n10, r10, this.treeIndex + Math.max(1, a10), i10), this.treeIndex < 0) return 0 === this.result || this.decodeMode === u.Attribute && (0 === a10 || (function(e11) {
          var t11;
          return e11 === o.EQUALS || (t11 = e11) >= o.UPPER_A && t11 <= o.UPPER_Z || t11 >= o.LOWER_A && t11 <= o.LOWER_Z || eX(t11);
        })(i10)) ? 0 : this.emitNotTerminatedNamedEntity();
        if (0 != (a10 = ((r10 = n10[this.treeIndex]) & l.VALUE_LENGTH) >> 14)) {
          if (i10 === o.SEMI) return this.emitNamedEntityData(this.treeIndex, a10, this.consumed + this.excess);
          this.decodeMode !== u.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
        }
      }
      return -1;
    }
    emitNotTerminatedNamedEntity() {
      var e10;
      let { result: t10, decodeTree: n10 } = this, r10 = (n10[t10] & l.VALUE_LENGTH) >> 14;
      return this.emitNamedEntityData(t10, r10, this.consumed), null == (e10 = this.errors) || e10.missingSemicolonAfterCharacterReference(), this.consumed;
    }
    emitNamedEntityData(e10, t10, n10) {
      let { decodeTree: r10 } = this;
      return this.emitCodePoint(1 === t10 ? r10[e10] & ~l.VALUE_LENGTH : r10[e10 + 1], n10), 3 === t10 && this.emitCodePoint(r10[e10 + 2], n10), n10;
    }
    end() {
      var e10;
      switch (this.state) {
        case c.NamedEntity:
          return 0 !== this.result && (this.decodeMode !== u.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
        case c.NumericDecimal:
          return this.emitNumericEntity(0, 2);
        case c.NumericHex:
          return this.emitNumericEntity(0, 3);
        case c.NumericStart:
          return null == (e10 = this.errors) || e10.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
        case c.EntityStart:
          return 0;
      }
    }
  }
  function e$(e10) {
    let t10 = "", n10 = new eK(e10, (e11) => t10 += eQ(e11));
    return function(e11, r10) {
      let a10 = 0, i10 = 0;
      for (; (i10 = e11.indexOf("&", i10)) >= 0; ) {
        t10 += e11.slice(a10, i10), n10.startEntity(r10);
        let s11 = n10.write(e11, i10 + 1);
        if (s11 < 0) {
          a10 = i10 + n10.end();
          break;
        }
        a10 = i10 + s11, i10 = 0 === s11 ? a10 + 1 : a10;
      }
      let s10 = t10 + e11.slice(a10);
      return t10 = "", s10;
    };
  }
  function eJ(e10, t10, n10, r10) {
    let a10 = (t10 & l.BRANCH_LENGTH) >> 7, i10 = t10 & l.JUMP_TABLE;
    if (0 === a10) return 0 !== i10 && r10 === i10 ? n10 : -1;
    if (i10) {
      let t11 = r10 - i10;
      return t11 < 0 || t11 >= a10 ? -1 : e10[n10 + t11] - 1;
    }
    let s10 = n10, o10 = s10 + a10 - 1;
    for (; s10 <= o10; ) {
      let t11 = s10 + o10 >>> 1, n11 = e10[t11];
      if (n11 < r10) s10 = t11 + 1;
      else {
        if (!(n11 > r10)) return e10[t11 + a10];
        o10 = t11 - 1;
      }
    }
    return -1;
  }
  e$(eq), e$(eV), !(function(e10) {
    e10.HTML = "http://www.w3.org/1999/xhtml", e10.MATHML = "http://www.w3.org/1998/Math/MathML", e10.SVG = "http://www.w3.org/2000/svg", e10.XLINK = "http://www.w3.org/1999/xlink", e10.XML = "http://www.w3.org/XML/1998/namespace", e10.XMLNS = "http://www.w3.org/2000/xmlns/";
  })(d = d || (d = {})), (function(e10) {
    e10.TYPE = "type", e10.ACTION = "action", e10.ENCODING = "encoding", e10.PROMPT = "prompt", e10.NAME = "name", e10.COLOR = "color", e10.FACE = "face", e10.SIZE = "size";
  })(h = h || (h = {})), (function(e10) {
    e10.NO_QUIRKS = "no-quirks", e10.QUIRKS = "quirks", e10.LIMITED_QUIRKS = "limited-quirks";
  })(p = p || (p = {})), (function(e10) {
    e10.A = "a", e10.ADDRESS = "address", e10.ANNOTATION_XML = "annotation-xml", e10.APPLET = "applet", e10.AREA = "area", e10.ARTICLE = "article", e10.ASIDE = "aside", e10.B = "b", e10.BASE = "base", e10.BASEFONT = "basefont", e10.BGSOUND = "bgsound", e10.BIG = "big", e10.BLOCKQUOTE = "blockquote", e10.BODY = "body", e10.BR = "br", e10.BUTTON = "button", e10.CAPTION = "caption", e10.CENTER = "center", e10.CODE = "code", e10.COL = "col", e10.COLGROUP = "colgroup", e10.DD = "dd", e10.DESC = "desc", e10.DETAILS = "details", e10.DIALOG = "dialog", e10.DIR = "dir", e10.DIV = "div", e10.DL = "dl", e10.DT = "dt", e10.EM = "em", e10.EMBED = "embed", e10.FIELDSET = "fieldset", e10.FIGCAPTION = "figcaption", e10.FIGURE = "figure", e10.FONT = "font", e10.FOOTER = "footer", e10.FOREIGN_OBJECT = "foreignObject", e10.FORM = "form", e10.FRAME = "frame", e10.FRAMESET = "frameset", e10.H1 = "h1", e10.H2 = "h2", e10.H3 = "h3", e10.H4 = "h4", e10.H5 = "h5", e10.H6 = "h6", e10.HEAD = "head", e10.HEADER = "header", e10.HGROUP = "hgroup", e10.HR = "hr", e10.HTML = "html", e10.I = "i", e10.IMG = "img", e10.IMAGE = "image", e10.INPUT = "input", e10.IFRAME = "iframe", e10.KEYGEN = "keygen", e10.LABEL = "label", e10.LI = "li", e10.LINK = "link", e10.LISTING = "listing", e10.MAIN = "main", e10.MALIGNMARK = "malignmark", e10.MARQUEE = "marquee", e10.MATH = "math", e10.MENU = "menu", e10.META = "meta", e10.MGLYPH = "mglyph", e10.MI = "mi", e10.MO = "mo", e10.MN = "mn", e10.MS = "ms", e10.MTEXT = "mtext", e10.NAV = "nav", e10.NOBR = "nobr", e10.NOFRAMES = "noframes", e10.NOEMBED = "noembed", e10.NOSCRIPT = "noscript", e10.OBJECT = "object", e10.OL = "ol", e10.OPTGROUP = "optgroup", e10.OPTION = "option", e10.P = "p", e10.PARAM = "param", e10.PLAINTEXT = "plaintext", e10.PRE = "pre", e10.RB = "rb", e10.RP = "rp", e10.RT = "rt", e10.RTC = "rtc", e10.RUBY = "ruby", e10.S = "s", e10.SCRIPT = "script", e10.SECTION = "section", e10.SELECT = "select", e10.SOURCE = "source", e10.SMALL = "small", e10.SPAN = "span", e10.STRIKE = "strike", e10.STRONG = "strong", e10.STYLE = "style", e10.SUB = "sub", e10.SUMMARY = "summary", e10.SUP = "sup", e10.TABLE = "table", e10.TBODY = "tbody", e10.TEMPLATE = "template", e10.TEXTAREA = "textarea", e10.TFOOT = "tfoot", e10.TD = "td", e10.TH = "th", e10.THEAD = "thead", e10.TITLE = "title", e10.TR = "tr", e10.TRACK = "track", e10.TT = "tt", e10.U = "u", e10.UL = "ul", e10.SVG = "svg", e10.VAR = "var", e10.WBR = "wbr", e10.XMP = "xmp";
  })(m = m || (m = {})), (function(e10) {
    e10[e10.UNKNOWN = 0] = "UNKNOWN", e10[e10.A = 1] = "A", e10[e10.ADDRESS = 2] = "ADDRESS", e10[e10.ANNOTATION_XML = 3] = "ANNOTATION_XML", e10[e10.APPLET = 4] = "APPLET", e10[e10.AREA = 5] = "AREA", e10[e10.ARTICLE = 6] = "ARTICLE", e10[e10.ASIDE = 7] = "ASIDE", e10[e10.B = 8] = "B", e10[e10.BASE = 9] = "BASE", e10[e10.BASEFONT = 10] = "BASEFONT", e10[e10.BGSOUND = 11] = "BGSOUND", e10[e10.BIG = 12] = "BIG", e10[e10.BLOCKQUOTE = 13] = "BLOCKQUOTE", e10[e10.BODY = 14] = "BODY", e10[e10.BR = 15] = "BR", e10[e10.BUTTON = 16] = "BUTTON", e10[e10.CAPTION = 17] = "CAPTION", e10[e10.CENTER = 18] = "CENTER", e10[e10.CODE = 19] = "CODE", e10[e10.COL = 20] = "COL", e10[e10.COLGROUP = 21] = "COLGROUP", e10[e10.DD = 22] = "DD", e10[e10.DESC = 23] = "DESC", e10[e10.DETAILS = 24] = "DETAILS", e10[e10.DIALOG = 25] = "DIALOG", e10[e10.DIR = 26] = "DIR", e10[e10.DIV = 27] = "DIV", e10[e10.DL = 28] = "DL", e10[e10.DT = 29] = "DT", e10[e10.EM = 30] = "EM", e10[e10.EMBED = 31] = "EMBED", e10[e10.FIELDSET = 32] = "FIELDSET", e10[e10.FIGCAPTION = 33] = "FIGCAPTION", e10[e10.FIGURE = 34] = "FIGURE", e10[e10.FONT = 35] = "FONT", e10[e10.FOOTER = 36] = "FOOTER", e10[e10.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", e10[e10.FORM = 38] = "FORM", e10[e10.FRAME = 39] = "FRAME", e10[e10.FRAMESET = 40] = "FRAMESET", e10[e10.H1 = 41] = "H1", e10[e10.H2 = 42] = "H2", e10[e10.H3 = 43] = "H3", e10[e10.H4 = 44] = "H4", e10[e10.H5 = 45] = "H5", e10[e10.H6 = 46] = "H6", e10[e10.HEAD = 47] = "HEAD", e10[e10.HEADER = 48] = "HEADER", e10[e10.HGROUP = 49] = "HGROUP", e10[e10.HR = 50] = "HR", e10[e10.HTML = 51] = "HTML", e10[e10.I = 52] = "I", e10[e10.IMG = 53] = "IMG", e10[e10.IMAGE = 54] = "IMAGE", e10[e10.INPUT = 55] = "INPUT", e10[e10.IFRAME = 56] = "IFRAME", e10[e10.KEYGEN = 57] = "KEYGEN", e10[e10.LABEL = 58] = "LABEL", e10[e10.LI = 59] = "LI", e10[e10.LINK = 60] = "LINK", e10[e10.LISTING = 61] = "LISTING", e10[e10.MAIN = 62] = "MAIN", e10[e10.MALIGNMARK = 63] = "MALIGNMARK", e10[e10.MARQUEE = 64] = "MARQUEE", e10[e10.MATH = 65] = "MATH", e10[e10.MENU = 66] = "MENU", e10[e10.META = 67] = "META", e10[e10.MGLYPH = 68] = "MGLYPH", e10[e10.MI = 69] = "MI", e10[e10.MO = 70] = "MO", e10[e10.MN = 71] = "MN", e10[e10.MS = 72] = "MS", e10[e10.MTEXT = 73] = "MTEXT", e10[e10.NAV = 74] = "NAV", e10[e10.NOBR = 75] = "NOBR", e10[e10.NOFRAMES = 76] = "NOFRAMES", e10[e10.NOEMBED = 77] = "NOEMBED", e10[e10.NOSCRIPT = 78] = "NOSCRIPT", e10[e10.OBJECT = 79] = "OBJECT", e10[e10.OL = 80] = "OL", e10[e10.OPTGROUP = 81] = "OPTGROUP", e10[e10.OPTION = 82] = "OPTION", e10[e10.P = 83] = "P", e10[e10.PARAM = 84] = "PARAM", e10[e10.PLAINTEXT = 85] = "PLAINTEXT", e10[e10.PRE = 86] = "PRE", e10[e10.RB = 87] = "RB", e10[e10.RP = 88] = "RP", e10[e10.RT = 89] = "RT", e10[e10.RTC = 90] = "RTC", e10[e10.RUBY = 91] = "RUBY", e10[e10.S = 92] = "S", e10[e10.SCRIPT = 93] = "SCRIPT", e10[e10.SECTION = 94] = "SECTION", e10[e10.SELECT = 95] = "SELECT", e10[e10.SOURCE = 96] = "SOURCE", e10[e10.SMALL = 97] = "SMALL", e10[e10.SPAN = 98] = "SPAN", e10[e10.STRIKE = 99] = "STRIKE", e10[e10.STRONG = 100] = "STRONG", e10[e10.STYLE = 101] = "STYLE", e10[e10.SUB = 102] = "SUB", e10[e10.SUMMARY = 103] = "SUMMARY", e10[e10.SUP = 104] = "SUP", e10[e10.TABLE = 105] = "TABLE", e10[e10.TBODY = 106] = "TBODY", e10[e10.TEMPLATE = 107] = "TEMPLATE", e10[e10.TEXTAREA = 108] = "TEXTAREA", e10[e10.TFOOT = 109] = "TFOOT", e10[e10.TD = 110] = "TD", e10[e10.TH = 111] = "TH", e10[e10.THEAD = 112] = "THEAD", e10[e10.TITLE = 113] = "TITLE", e10[e10.TR = 114] = "TR", e10[e10.TRACK = 115] = "TRACK", e10[e10.TT = 116] = "TT", e10[e10.U = 117] = "U", e10[e10.UL = 118] = "UL", e10[e10.SVG = 119] = "SVG", e10[e10.VAR = 120] = "VAR", e10[e10.WBR = 121] = "WBR", e10[e10.XMP = 122] = "XMP";
  })(f = f || (f = {}));
  let eZ = /* @__PURE__ */ new Map([[m.A, f.A], [m.ADDRESS, f.ADDRESS], [m.ANNOTATION_XML, f.ANNOTATION_XML], [m.APPLET, f.APPLET], [m.AREA, f.AREA], [m.ARTICLE, f.ARTICLE], [m.ASIDE, f.ASIDE], [m.B, f.B], [m.BASE, f.BASE], [m.BASEFONT, f.BASEFONT], [m.BGSOUND, f.BGSOUND], [m.BIG, f.BIG], [m.BLOCKQUOTE, f.BLOCKQUOTE], [m.BODY, f.BODY], [m.BR, f.BR], [m.BUTTON, f.BUTTON], [m.CAPTION, f.CAPTION], [m.CENTER, f.CENTER], [m.CODE, f.CODE], [m.COL, f.COL], [m.COLGROUP, f.COLGROUP], [m.DD, f.DD], [m.DESC, f.DESC], [m.DETAILS, f.DETAILS], [m.DIALOG, f.DIALOG], [m.DIR, f.DIR], [m.DIV, f.DIV], [m.DL, f.DL], [m.DT, f.DT], [m.EM, f.EM], [m.EMBED, f.EMBED], [m.FIELDSET, f.FIELDSET], [m.FIGCAPTION, f.FIGCAPTION], [m.FIGURE, f.FIGURE], [m.FONT, f.FONT], [m.FOOTER, f.FOOTER], [m.FOREIGN_OBJECT, f.FOREIGN_OBJECT], [m.FORM, f.FORM], [m.FRAME, f.FRAME], [m.FRAMESET, f.FRAMESET], [m.H1, f.H1], [m.H2, f.H2], [m.H3, f.H3], [m.H4, f.H4], [m.H5, f.H5], [m.H6, f.H6], [m.HEAD, f.HEAD], [m.HEADER, f.HEADER], [m.HGROUP, f.HGROUP], [m.HR, f.HR], [m.HTML, f.HTML], [m.I, f.I], [m.IMG, f.IMG], [m.IMAGE, f.IMAGE], [m.INPUT, f.INPUT], [m.IFRAME, f.IFRAME], [m.KEYGEN, f.KEYGEN], [m.LABEL, f.LABEL], [m.LI, f.LI], [m.LINK, f.LINK], [m.LISTING, f.LISTING], [m.MAIN, f.MAIN], [m.MALIGNMARK, f.MALIGNMARK], [m.MARQUEE, f.MARQUEE], [m.MATH, f.MATH], [m.MENU, f.MENU], [m.META, f.META], [m.MGLYPH, f.MGLYPH], [m.MI, f.MI], [m.MO, f.MO], [m.MN, f.MN], [m.MS, f.MS], [m.MTEXT, f.MTEXT], [m.NAV, f.NAV], [m.NOBR, f.NOBR], [m.NOFRAMES, f.NOFRAMES], [m.NOEMBED, f.NOEMBED], [m.NOSCRIPT, f.NOSCRIPT], [m.OBJECT, f.OBJECT], [m.OL, f.OL], [m.OPTGROUP, f.OPTGROUP], [m.OPTION, f.OPTION], [m.P, f.P], [m.PARAM, f.PARAM], [m.PLAINTEXT, f.PLAINTEXT], [m.PRE, f.PRE], [m.RB, f.RB], [m.RP, f.RP], [m.RT, f.RT], [m.RTC, f.RTC], [m.RUBY, f.RUBY], [m.S, f.S], [m.SCRIPT, f.SCRIPT], [m.SECTION, f.SECTION], [m.SELECT, f.SELECT], [m.SOURCE, f.SOURCE], [m.SMALL, f.SMALL], [m.SPAN, f.SPAN], [m.STRIKE, f.STRIKE], [m.STRONG, f.STRONG], [m.STYLE, f.STYLE], [m.SUB, f.SUB], [m.SUMMARY, f.SUMMARY], [m.SUP, f.SUP], [m.TABLE, f.TABLE], [m.TBODY, f.TBODY], [m.TEMPLATE, f.TEMPLATE], [m.TEXTAREA, f.TEXTAREA], [m.TFOOT, f.TFOOT], [m.TD, f.TD], [m.TH, f.TH], [m.THEAD, f.THEAD], [m.TITLE, f.TITLE], [m.TR, f.TR], [m.TRACK, f.TRACK], [m.TT, f.TT], [m.U, f.U], [m.UL, f.UL], [m.SVG, f.SVG], [m.VAR, f.VAR], [m.WBR, f.WBR], [m.XMP, f.XMP]]);
  function e1(e10) {
    var t10;
    return null != (t10 = eZ.get(e10)) ? t10 : f.UNKNOWN;
  }
  let e0 = f, e2 = { [d.HTML]: /* @__PURE__ */ new Set([e0.ADDRESS, e0.APPLET, e0.AREA, e0.ARTICLE, e0.ASIDE, e0.BASE, e0.BASEFONT, e0.BGSOUND, e0.BLOCKQUOTE, e0.BODY, e0.BR, e0.BUTTON, e0.CAPTION, e0.CENTER, e0.COL, e0.COLGROUP, e0.DD, e0.DETAILS, e0.DIR, e0.DIV, e0.DL, e0.DT, e0.EMBED, e0.FIELDSET, e0.FIGCAPTION, e0.FIGURE, e0.FOOTER, e0.FORM, e0.FRAME, e0.FRAMESET, e0.H1, e0.H2, e0.H3, e0.H4, e0.H5, e0.H6, e0.HEAD, e0.HEADER, e0.HGROUP, e0.HR, e0.HTML, e0.IFRAME, e0.IMG, e0.INPUT, e0.LI, e0.LINK, e0.LISTING, e0.MAIN, e0.MARQUEE, e0.MENU, e0.META, e0.NAV, e0.NOEMBED, e0.NOFRAMES, e0.NOSCRIPT, e0.OBJECT, e0.OL, e0.P, e0.PARAM, e0.PLAINTEXT, e0.PRE, e0.SCRIPT, e0.SECTION, e0.SELECT, e0.SOURCE, e0.STYLE, e0.SUMMARY, e0.TABLE, e0.TBODY, e0.TD, e0.TEMPLATE, e0.TEXTAREA, e0.TFOOT, e0.TH, e0.THEAD, e0.TITLE, e0.TR, e0.TRACK, e0.UL, e0.WBR, e0.XMP]), [d.MATHML]: /* @__PURE__ */ new Set([e0.MI, e0.MO, e0.MN, e0.MS, e0.MTEXT, e0.ANNOTATION_XML]), [d.SVG]: /* @__PURE__ */ new Set([e0.TITLE, e0.FOREIGN_OBJECT, e0.DESC]), [d.XLINK]: /* @__PURE__ */ new Set(), [d.XML]: /* @__PURE__ */ new Set(), [d.XMLNS]: /* @__PURE__ */ new Set() };
  function e3(e10) {
    return e10 === e0.H1 || e10 === e0.H2 || e10 === e0.H3 || e10 === e0.H4 || e10 === e0.H5 || e10 === e0.H6;
  }
  m.STYLE, m.SCRIPT, m.XMP, m.IFRAME, m.NOEMBED, m.NOFRAMES, m.PLAINTEXT;
  let e5 = /* @__PURE__ */ new Map([[128, 8364], [130, 8218], [131, 402], [132, 8222], [133, 8230], [134, 8224], [135, 8225], [136, 710], [137, 8240], [138, 352], [139, 8249], [140, 338], [142, 381], [145, 8216], [146, 8217], [147, 8220], [148, 8221], [149, 8226], [150, 8211], [151, 8212], [152, 732], [153, 8482], [154, 353], [155, 8250], [156, 339], [158, 382], [159, 376]]);
  !(function(e10) {
    e10[e10.DATA = 0] = "DATA", e10[e10.RCDATA = 1] = "RCDATA", e10[e10.RAWTEXT = 2] = "RAWTEXT", e10[e10.SCRIPT_DATA = 3] = "SCRIPT_DATA", e10[e10.PLAINTEXT = 4] = "PLAINTEXT", e10[e10.TAG_OPEN = 5] = "TAG_OPEN", e10[e10.END_TAG_OPEN = 6] = "END_TAG_OPEN", e10[e10.TAG_NAME = 7] = "TAG_NAME", e10[e10.RCDATA_LESS_THAN_SIGN = 8] = "RCDATA_LESS_THAN_SIGN", e10[e10.RCDATA_END_TAG_OPEN = 9] = "RCDATA_END_TAG_OPEN", e10[e10.RCDATA_END_TAG_NAME = 10] = "RCDATA_END_TAG_NAME", e10[e10.RAWTEXT_LESS_THAN_SIGN = 11] = "RAWTEXT_LESS_THAN_SIGN", e10[e10.RAWTEXT_END_TAG_OPEN = 12] = "RAWTEXT_END_TAG_OPEN", e10[e10.RAWTEXT_END_TAG_NAME = 13] = "RAWTEXT_END_TAG_NAME", e10[e10.SCRIPT_DATA_LESS_THAN_SIGN = 14] = "SCRIPT_DATA_LESS_THAN_SIGN", e10[e10.SCRIPT_DATA_END_TAG_OPEN = 15] = "SCRIPT_DATA_END_TAG_OPEN", e10[e10.SCRIPT_DATA_END_TAG_NAME = 16] = "SCRIPT_DATA_END_TAG_NAME", e10[e10.SCRIPT_DATA_ESCAPE_START = 17] = "SCRIPT_DATA_ESCAPE_START", e10[e10.SCRIPT_DATA_ESCAPE_START_DASH = 18] = "SCRIPT_DATA_ESCAPE_START_DASH", e10[e10.SCRIPT_DATA_ESCAPED = 19] = "SCRIPT_DATA_ESCAPED", e10[e10.SCRIPT_DATA_ESCAPED_DASH = 20] = "SCRIPT_DATA_ESCAPED_DASH", e10[e10.SCRIPT_DATA_ESCAPED_DASH_DASH = 21] = "SCRIPT_DATA_ESCAPED_DASH_DASH", e10[e10.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN = 22] = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN", e10[e10.SCRIPT_DATA_ESCAPED_END_TAG_OPEN = 23] = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN", e10[e10.SCRIPT_DATA_ESCAPED_END_TAG_NAME = 24] = "SCRIPT_DATA_ESCAPED_END_TAG_NAME", e10[e10.SCRIPT_DATA_DOUBLE_ESCAPE_START = 25] = "SCRIPT_DATA_DOUBLE_ESCAPE_START", e10[e10.SCRIPT_DATA_DOUBLE_ESCAPED = 26] = "SCRIPT_DATA_DOUBLE_ESCAPED", e10[e10.SCRIPT_DATA_DOUBLE_ESCAPED_DASH = 27] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH", e10[e10.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH = 28] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH", e10[e10.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN = 29] = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN", e10[e10.SCRIPT_DATA_DOUBLE_ESCAPE_END = 30] = "SCRIPT_DATA_DOUBLE_ESCAPE_END", e10[e10.BEFORE_ATTRIBUTE_NAME = 31] = "BEFORE_ATTRIBUTE_NAME", e10[e10.ATTRIBUTE_NAME = 32] = "ATTRIBUTE_NAME", e10[e10.AFTER_ATTRIBUTE_NAME = 33] = "AFTER_ATTRIBUTE_NAME", e10[e10.BEFORE_ATTRIBUTE_VALUE = 34] = "BEFORE_ATTRIBUTE_VALUE", e10[e10.ATTRIBUTE_VALUE_DOUBLE_QUOTED = 35] = "ATTRIBUTE_VALUE_DOUBLE_QUOTED", e10[e10.ATTRIBUTE_VALUE_SINGLE_QUOTED = 36] = "ATTRIBUTE_VALUE_SINGLE_QUOTED", e10[e10.ATTRIBUTE_VALUE_UNQUOTED = 37] = "ATTRIBUTE_VALUE_UNQUOTED", e10[e10.AFTER_ATTRIBUTE_VALUE_QUOTED = 38] = "AFTER_ATTRIBUTE_VALUE_QUOTED", e10[e10.SELF_CLOSING_START_TAG = 39] = "SELF_CLOSING_START_TAG", e10[e10.BOGUS_COMMENT = 40] = "BOGUS_COMMENT", e10[e10.MARKUP_DECLARATION_OPEN = 41] = "MARKUP_DECLARATION_OPEN", e10[e10.COMMENT_START = 42] = "COMMENT_START", e10[e10.COMMENT_START_DASH = 43] = "COMMENT_START_DASH", e10[e10.COMMENT = 44] = "COMMENT", e10[e10.COMMENT_LESS_THAN_SIGN = 45] = "COMMENT_LESS_THAN_SIGN", e10[e10.COMMENT_LESS_THAN_SIGN_BANG = 46] = "COMMENT_LESS_THAN_SIGN_BANG", e10[e10.COMMENT_LESS_THAN_SIGN_BANG_DASH = 47] = "COMMENT_LESS_THAN_SIGN_BANG_DASH", e10[e10.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH = 48] = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH", e10[e10.COMMENT_END_DASH = 49] = "COMMENT_END_DASH", e10[e10.COMMENT_END = 50] = "COMMENT_END", e10[e10.COMMENT_END_BANG = 51] = "COMMENT_END_BANG", e10[e10.DOCTYPE = 52] = "DOCTYPE", e10[e10.BEFORE_DOCTYPE_NAME = 53] = "BEFORE_DOCTYPE_NAME", e10[e10.DOCTYPE_NAME = 54] = "DOCTYPE_NAME", e10[e10.AFTER_DOCTYPE_NAME = 55] = "AFTER_DOCTYPE_NAME", e10[e10.AFTER_DOCTYPE_PUBLIC_KEYWORD = 56] = "AFTER_DOCTYPE_PUBLIC_KEYWORD", e10[e10.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER = 57] = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER", e10[e10.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED = 58] = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED", e10[e10.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED = 59] = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED", e10[e10.AFTER_DOCTYPE_PUBLIC_IDENTIFIER = 60] = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER", e10[e10.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS = 61] = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS", e10[e10.AFTER_DOCTYPE_SYSTEM_KEYWORD = 62] = "AFTER_DOCTYPE_SYSTEM_KEYWORD", e10[e10.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER = 63] = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER", e10[e10.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED = 64] = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED", e10[e10.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED = 65] = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED", e10[e10.AFTER_DOCTYPE_SYSTEM_IDENTIFIER = 66] = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER", e10[e10.BOGUS_DOCTYPE = 67] = "BOGUS_DOCTYPE", e10[e10.CDATA_SECTION = 68] = "CDATA_SECTION", e10[e10.CDATA_SECTION_BRACKET = 69] = "CDATA_SECTION_BRACKET", e10[e10.CDATA_SECTION_END = 70] = "CDATA_SECTION_END", e10[e10.CHARACTER_REFERENCE = 71] = "CHARACTER_REFERENCE", e10[e10.NAMED_CHARACTER_REFERENCE = 72] = "NAMED_CHARACTER_REFERENCE", e10[e10.AMBIGUOUS_AMPERSAND = 73] = "AMBIGUOUS_AMPERSAND", e10[e10.NUMERIC_CHARACTER_REFERENCE = 74] = "NUMERIC_CHARACTER_REFERENCE", e10[e10.HEXADEMICAL_CHARACTER_REFERENCE_START = 75] = "HEXADEMICAL_CHARACTER_REFERENCE_START", e10[e10.HEXADEMICAL_CHARACTER_REFERENCE = 76] = "HEXADEMICAL_CHARACTER_REFERENCE", e10[e10.DECIMAL_CHARACTER_REFERENCE = 77] = "DECIMAL_CHARACTER_REFERENCE", e10[e10.NUMERIC_CHARACTER_REFERENCE_END = 78] = "NUMERIC_CHARACTER_REFERENCE_END";
  })(E || (E = {}));
  let e8 = { DATA: E.DATA, RCDATA: E.RCDATA, RAWTEXT: E.RAWTEXT, SCRIPT_DATA: E.SCRIPT_DATA, PLAINTEXT: E.PLAINTEXT, CDATA_SECTION: E.CDATA_SECTION };
  function e9(e10) {
    return e10 >= r.DIGIT_0 && e10 <= r.DIGIT_9;
  }
  function e4(e10) {
    return e10 >= r.LATIN_CAPITAL_A && e10 <= r.LATIN_CAPITAL_Z;
  }
  function e6(e10) {
    return e10 >= r.LATIN_SMALL_A && e10 <= r.LATIN_SMALL_Z || e4(e10);
  }
  function e7(e10) {
    return e6(e10) || e9(e10);
  }
  function te(e10) {
    return e10 >= r.LATIN_CAPITAL_A && e10 <= r.LATIN_CAPITAL_F;
  }
  function tt(e10) {
    return e10 >= r.LATIN_SMALL_A && e10 <= r.LATIN_SMALL_F;
  }
  function tn(e10) {
    return e10 === r.SPACE || e10 === r.LINE_FEED || e10 === r.TABULATION || e10 === r.FORM_FEED;
  }
  function tr(e10) {
    return tn(e10) || e10 === r.SOLIDUS || e10 === r.GREATER_THAN_SIGN;
  }
  class ta {
    constructor(e10, t10) {
      this.options = e10, this.handler = t10, this.paused = false, this.inLoop = false, this.inForeignNode = false, this.lastStartTagName = "", this.active = false, this.state = E.DATA, this.returnState = E.DATA, this.charRefCode = -1, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = { name: "", value: "" }, this.preprocessor = new ez(t10), this.currentLocation = this.getCurrentLocation(-1);
    }
    _err(e10) {
      var t10, n10;
      null == (n10 = (t10 = this.handler).onParseError) || n10.call(t10, this.preprocessor.getError(e10));
    }
    getCurrentLocation(e10) {
      return this.options.sourceCodeLocationInfo ? { startLine: this.preprocessor.line, startCol: this.preprocessor.col - e10, startOffset: this.preprocessor.offset - e10, endLine: -1, endCol: -1, endOffset: -1 } : null;
    }
    _runParsingLoop() {
      if (!this.inLoop) {
        for (this.inLoop = true; this.active && !this.paused; ) {
          this.consumedAfterSnapshot = 0;
          let e10 = this._consume();
          this._ensureHibernation() || this._callState(e10);
        }
        this.inLoop = false;
      }
    }
    pause() {
      this.paused = true;
    }
    resume(e10) {
      if (!this.paused) throw Error("Parser was already resumed");
      this.paused = false, !this.inLoop && (this._runParsingLoop(), this.paused || null == e10 || e10());
    }
    write(e10, t10, n10) {
      this.active = true, this.preprocessor.write(e10, t10), this._runParsingLoop(), this.paused || null == n10 || n10();
    }
    insertHtmlAtCurrentPos(e10) {
      this.active = true, this.preprocessor.insertHtmlAtCurrentPos(e10), this._runParsingLoop();
    }
    _ensureHibernation() {
      return !!this.preprocessor.endOfChunkHit && (this._unconsume(this.consumedAfterSnapshot), this.active = false, true);
    }
    _consume() {
      return this.consumedAfterSnapshot++, this.preprocessor.advance();
    }
    _unconsume(e10) {
      this.consumedAfterSnapshot -= e10, this.preprocessor.retreat(e10);
    }
    _reconsumeInState(e10, t10) {
      this.state = e10, this._callState(t10);
    }
    _advanceBy(e10) {
      this.consumedAfterSnapshot += e10;
      for (let t10 = 0; t10 < e10; t10++) this.preprocessor.advance();
    }
    _consumeSequenceIfMatch(e10, t10) {
      return !!this.preprocessor.startsWith(e10, t10) && (this._advanceBy(e10.length - 1), true);
    }
    _createStartTagToken() {
      this.currentToken = { type: i.START_TAG, tagName: "", tagID: f.UNKNOWN, selfClosing: false, ackSelfClosing: false, attrs: [], location: this.getCurrentLocation(1) };
    }
    _createEndTagToken() {
      this.currentToken = { type: i.END_TAG, tagName: "", tagID: f.UNKNOWN, selfClosing: false, ackSelfClosing: false, attrs: [], location: this.getCurrentLocation(2) };
    }
    _createCommentToken(e10) {
      this.currentToken = { type: i.COMMENT, data: "", location: this.getCurrentLocation(e10) };
    }
    _createDoctypeToken(e10) {
      this.currentToken = { type: i.DOCTYPE, name: e10, forceQuirks: false, publicId: null, systemId: null, location: this.currentLocation };
    }
    _createCharacterToken(e10, t10) {
      this.currentCharacterToken = { type: e10, chars: t10, location: this.currentLocation };
    }
    _createAttr(e10) {
      this.currentAttr = { name: e10, value: "" }, this.currentLocation = this.getCurrentLocation(0);
    }
    _leaveAttrName() {
      var e10, t10;
      let n10 = this.currentToken;
      null === eY(n10, this.currentAttr.name) ? (n10.attrs.push(this.currentAttr), n10.location && this.currentLocation && ((null != (e10 = (t10 = n10.location).attrs) ? e10 : t10.attrs = /* @__PURE__ */ Object.create(null))[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue())) : this._err(a.duplicateAttribute);
    }
    _leaveAttrValue() {
      this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset);
    }
    prepareToken(e10) {
      this._emitCurrentCharacterToken(e10.location), this.currentToken = null, e10.location && (e10.location.endLine = this.preprocessor.line, e10.location.endCol = this.preprocessor.col + 1, e10.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1);
    }
    emitCurrentTagToken() {
      let e10 = this.currentToken;
      this.prepareToken(e10), e10.tagID = e1(e10.tagName), e10.type === i.START_TAG ? (this.lastStartTagName = e10.tagName, this.handler.onStartTag(e10)) : (e10.attrs.length > 0 && this._err(a.endTagWithAttributes), e10.selfClosing && this._err(a.endTagWithTrailingSolidus), this.handler.onEndTag(e10)), this.preprocessor.dropParsedChunk();
    }
    emitCurrentComment(e10) {
      this.prepareToken(e10), this.handler.onComment(e10), this.preprocessor.dropParsedChunk();
    }
    emitCurrentDoctype(e10) {
      this.prepareToken(e10), this.handler.onDoctype(e10), this.preprocessor.dropParsedChunk();
    }
    _emitCurrentCharacterToken(e10) {
      if (this.currentCharacterToken) {
        switch (e10 && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = e10.startLine, this.currentCharacterToken.location.endCol = e10.startCol, this.currentCharacterToken.location.endOffset = e10.startOffset), this.currentCharacterToken.type) {
          case i.CHARACTER:
            this.handler.onCharacter(this.currentCharacterToken);
            break;
          case i.NULL_CHARACTER:
            this.handler.onNullCharacter(this.currentCharacterToken);
            break;
          case i.WHITESPACE_CHARACTER:
            this.handler.onWhitespaceCharacter(this.currentCharacterToken);
        }
        this.currentCharacterToken = null;
      }
    }
    _emitEOFToken() {
      let e10 = this.getCurrentLocation(0);
      e10 && (e10.endLine = e10.startLine, e10.endCol = e10.startCol, e10.endOffset = e10.startOffset), this._emitCurrentCharacterToken(e10), this.handler.onEof({ type: i.EOF, location: e10 }), this.active = false;
    }
    _appendCharToCurrentCharacterToken(e10, t10) {
      if (this.currentCharacterToken) if (this.currentCharacterToken.type !== e10) this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
      else {
        this.currentCharacterToken.chars += t10;
        return;
      }
      this._createCharacterToken(e10, t10);
    }
    _emitCodePoint(e10) {
      let t10 = tn(e10) ? i.WHITESPACE_CHARACTER : e10 === r.NULL ? i.NULL_CHARACTER : i.CHARACTER;
      this._appendCharToCurrentCharacterToken(t10, String.fromCodePoint(e10));
    }
    _emitChars(e10) {
      this._appendCharToCurrentCharacterToken(i.CHARACTER, e10);
    }
    _matchNamedCharacterReference(e10) {
      let t10 = null, n10 = 0, i10 = false;
      for (let a10 = 0, o10 = eq[0]; a10 >= 0 && !((a10 = eJ(eq, o10, a10 + 1, e10)) < 0); e10 = this._consume()) {
        n10 += 1;
        let c4 = (o10 = eq[a10]) & l.VALUE_LENGTH;
        if (c4) {
          var s10;
          let o11 = (c4 >> 14) - 1;
          if (e10 !== r.SEMICOLON && this._isCharacterReferenceInAttribute() && ((s10 = this.preprocessor.peek(1)) === r.EQUALS_SIGN || e7(s10)) ? (t10 = [r.AMPERSAND], a10 += o11) : (t10 = 0 === o11 ? [eq[a10] & ~l.VALUE_LENGTH] : 1 === o11 ? [eq[++a10]] : [eq[++a10], eq[++a10]], n10 = 0, i10 = e10 !== r.SEMICOLON), 0 === o11) {
            this._consume();
            break;
          }
        }
      }
      return this._unconsume(n10), i10 && !this.preprocessor.endOfChunkHit && this._err(a.missingSemicolonAfterCharacterReference), this._unconsume(1), t10;
    }
    _isCharacterReferenceInAttribute() {
      return this.returnState === E.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === E.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === E.ATTRIBUTE_VALUE_UNQUOTED;
    }
    _flushCodePointConsumedAsCharacterReference(e10) {
      this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(e10) : this._emitCodePoint(e10);
    }
    _callState(e10) {
      switch (this.state) {
        case E.DATA:
          this._stateData(e10);
          break;
        case E.RCDATA:
          this._stateRcdata(e10);
          break;
        case E.RAWTEXT:
          this._stateRawtext(e10);
          break;
        case E.SCRIPT_DATA:
          this._stateScriptData(e10);
          break;
        case E.PLAINTEXT:
          this._statePlaintext(e10);
          break;
        case E.TAG_OPEN:
          this._stateTagOpen(e10);
          break;
        case E.END_TAG_OPEN:
          this._stateEndTagOpen(e10);
          break;
        case E.TAG_NAME:
          this._stateTagName(e10);
          break;
        case E.RCDATA_LESS_THAN_SIGN:
          this._stateRcdataLessThanSign(e10);
          break;
        case E.RCDATA_END_TAG_OPEN:
          this._stateRcdataEndTagOpen(e10);
          break;
        case E.RCDATA_END_TAG_NAME:
          this._stateRcdataEndTagName(e10);
          break;
        case E.RAWTEXT_LESS_THAN_SIGN:
          this._stateRawtextLessThanSign(e10);
          break;
        case E.RAWTEXT_END_TAG_OPEN:
          this._stateRawtextEndTagOpen(e10);
          break;
        case E.RAWTEXT_END_TAG_NAME:
          this._stateRawtextEndTagName(e10);
          break;
        case E.SCRIPT_DATA_LESS_THAN_SIGN:
          this._stateScriptDataLessThanSign(e10);
          break;
        case E.SCRIPT_DATA_END_TAG_OPEN:
          this._stateScriptDataEndTagOpen(e10);
          break;
        case E.SCRIPT_DATA_END_TAG_NAME:
          this._stateScriptDataEndTagName(e10);
          break;
        case E.SCRIPT_DATA_ESCAPE_START:
          this._stateScriptDataEscapeStart(e10);
          break;
        case E.SCRIPT_DATA_ESCAPE_START_DASH:
          this._stateScriptDataEscapeStartDash(e10);
          break;
        case E.SCRIPT_DATA_ESCAPED:
          this._stateScriptDataEscaped(e10);
          break;
        case E.SCRIPT_DATA_ESCAPED_DASH:
          this._stateScriptDataEscapedDash(e10);
          break;
        case E.SCRIPT_DATA_ESCAPED_DASH_DASH:
          this._stateScriptDataEscapedDashDash(e10);
          break;
        case E.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
          this._stateScriptDataEscapedLessThanSign(e10);
          break;
        case E.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
          this._stateScriptDataEscapedEndTagOpen(e10);
          break;
        case E.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
          this._stateScriptDataEscapedEndTagName(e10);
          break;
        case E.SCRIPT_DATA_DOUBLE_ESCAPE_START:
          this._stateScriptDataDoubleEscapeStart(e10);
          break;
        case E.SCRIPT_DATA_DOUBLE_ESCAPED:
          this._stateScriptDataDoubleEscaped(e10);
          break;
        case E.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
          this._stateScriptDataDoubleEscapedDash(e10);
          break;
        case E.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
          this._stateScriptDataDoubleEscapedDashDash(e10);
          break;
        case E.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
          this._stateScriptDataDoubleEscapedLessThanSign(e10);
          break;
        case E.SCRIPT_DATA_DOUBLE_ESCAPE_END:
          this._stateScriptDataDoubleEscapeEnd(e10);
          break;
        case E.BEFORE_ATTRIBUTE_NAME:
          this._stateBeforeAttributeName(e10);
          break;
        case E.ATTRIBUTE_NAME:
          this._stateAttributeName(e10);
          break;
        case E.AFTER_ATTRIBUTE_NAME:
          this._stateAfterAttributeName(e10);
          break;
        case E.BEFORE_ATTRIBUTE_VALUE:
          this._stateBeforeAttributeValue(e10);
          break;
        case E.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
          this._stateAttributeValueDoubleQuoted(e10);
          break;
        case E.ATTRIBUTE_VALUE_SINGLE_QUOTED:
          this._stateAttributeValueSingleQuoted(e10);
          break;
        case E.ATTRIBUTE_VALUE_UNQUOTED:
          this._stateAttributeValueUnquoted(e10);
          break;
        case E.AFTER_ATTRIBUTE_VALUE_QUOTED:
          this._stateAfterAttributeValueQuoted(e10);
          break;
        case E.SELF_CLOSING_START_TAG:
          this._stateSelfClosingStartTag(e10);
          break;
        case E.BOGUS_COMMENT:
          this._stateBogusComment(e10);
          break;
        case E.MARKUP_DECLARATION_OPEN:
          this._stateMarkupDeclarationOpen(e10);
          break;
        case E.COMMENT_START:
          this._stateCommentStart(e10);
          break;
        case E.COMMENT_START_DASH:
          this._stateCommentStartDash(e10);
          break;
        case E.COMMENT:
          this._stateComment(e10);
          break;
        case E.COMMENT_LESS_THAN_SIGN:
          this._stateCommentLessThanSign(e10);
          break;
        case E.COMMENT_LESS_THAN_SIGN_BANG:
          this._stateCommentLessThanSignBang(e10);
          break;
        case E.COMMENT_LESS_THAN_SIGN_BANG_DASH:
          this._stateCommentLessThanSignBangDash(e10);
          break;
        case E.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
          this._stateCommentLessThanSignBangDashDash(e10);
          break;
        case E.COMMENT_END_DASH:
          this._stateCommentEndDash(e10);
          break;
        case E.COMMENT_END:
          this._stateCommentEnd(e10);
          break;
        case E.COMMENT_END_BANG:
          this._stateCommentEndBang(e10);
          break;
        case E.DOCTYPE:
          this._stateDoctype(e10);
          break;
        case E.BEFORE_DOCTYPE_NAME:
          this._stateBeforeDoctypeName(e10);
          break;
        case E.DOCTYPE_NAME:
          this._stateDoctypeName(e10);
          break;
        case E.AFTER_DOCTYPE_NAME:
          this._stateAfterDoctypeName(e10);
          break;
        case E.AFTER_DOCTYPE_PUBLIC_KEYWORD:
          this._stateAfterDoctypePublicKeyword(e10);
          break;
        case E.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
          this._stateBeforeDoctypePublicIdentifier(e10);
          break;
        case E.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
          this._stateDoctypePublicIdentifierDoubleQuoted(e10);
          break;
        case E.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
          this._stateDoctypePublicIdentifierSingleQuoted(e10);
          break;
        case E.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
          this._stateAfterDoctypePublicIdentifier(e10);
          break;
        case E.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
          this._stateBetweenDoctypePublicAndSystemIdentifiers(e10);
          break;
        case E.AFTER_DOCTYPE_SYSTEM_KEYWORD:
          this._stateAfterDoctypeSystemKeyword(e10);
          break;
        case E.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
          this._stateBeforeDoctypeSystemIdentifier(e10);
          break;
        case E.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
          this._stateDoctypeSystemIdentifierDoubleQuoted(e10);
          break;
        case E.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
          this._stateDoctypeSystemIdentifierSingleQuoted(e10);
          break;
        case E.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
          this._stateAfterDoctypeSystemIdentifier(e10);
          break;
        case E.BOGUS_DOCTYPE:
          this._stateBogusDoctype(e10);
          break;
        case E.CDATA_SECTION:
          this._stateCdataSection(e10);
          break;
        case E.CDATA_SECTION_BRACKET:
          this._stateCdataSectionBracket(e10);
          break;
        case E.CDATA_SECTION_END:
          this._stateCdataSectionEnd(e10);
          break;
        case E.CHARACTER_REFERENCE:
          this._stateCharacterReference(e10);
          break;
        case E.NAMED_CHARACTER_REFERENCE:
          this._stateNamedCharacterReference(e10);
          break;
        case E.AMBIGUOUS_AMPERSAND:
          this._stateAmbiguousAmpersand(e10);
          break;
        case E.NUMERIC_CHARACTER_REFERENCE:
          this._stateNumericCharacterReference(e10);
          break;
        case E.HEXADEMICAL_CHARACTER_REFERENCE_START:
          this._stateHexademicalCharacterReferenceStart(e10);
          break;
        case E.HEXADEMICAL_CHARACTER_REFERENCE:
          this._stateHexademicalCharacterReference(e10);
          break;
        case E.DECIMAL_CHARACTER_REFERENCE:
          this._stateDecimalCharacterReference(e10);
          break;
        case E.NUMERIC_CHARACTER_REFERENCE_END:
          this._stateNumericCharacterReferenceEnd(e10);
          break;
        default:
          throw Error("Unknown state");
      }
    }
    _stateData(e10) {
      switch (e10) {
        case r.LESS_THAN_SIGN:
          this.state = E.TAG_OPEN;
          break;
        case r.AMPERSAND:
          this.returnState = E.DATA, this.state = E.CHARACTER_REFERENCE;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitCodePoint(e10);
          break;
        case r.EOF:
          this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateRcdata(e10) {
      switch (e10) {
        case r.AMPERSAND:
          this.returnState = E.RCDATA, this.state = E.CHARACTER_REFERENCE;
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.RCDATA_LESS_THAN_SIGN;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateRawtext(e10) {
      switch (e10) {
        case r.LESS_THAN_SIGN:
          this.state = E.RAWTEXT_LESS_THAN_SIGN;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateScriptData(e10) {
      switch (e10) {
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_LESS_THAN_SIGN;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _statePlaintext(e10) {
      switch (e10) {
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateTagOpen(e10) {
      if (e6(e10)) this._createStartTagToken(), this.state = E.TAG_NAME, this._stateTagName(e10);
      else switch (e10) {
        case r.EXCLAMATION_MARK:
          this.state = E.MARKUP_DECLARATION_OPEN;
          break;
        case r.SOLIDUS:
          this.state = E.END_TAG_OPEN;
          break;
        case r.QUESTION_MARK:
          this._err(a.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = E.BOGUS_COMMENT, this._stateBogusComment(e10);
          break;
        case r.EOF:
          this._err(a.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
          break;
        default:
          this._err(a.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = E.DATA, this._stateData(e10);
      }
    }
    _stateEndTagOpen(e10) {
      if (e6(e10)) this._createEndTagToken(), this.state = E.TAG_NAME, this._stateTagName(e10);
      else switch (e10) {
        case r.GREATER_THAN_SIGN:
          this._err(a.missingEndTagName), this.state = E.DATA;
          break;
        case r.EOF:
          this._err(a.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
          break;
        default:
          this._err(a.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = E.BOGUS_COMMENT, this._stateBogusComment(e10);
      }
    }
    _stateTagName(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this.state = E.BEFORE_ATTRIBUTE_NAME;
          break;
        case r.SOLIDUS:
          this.state = E.SELF_CLOSING_START_TAG;
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentTagToken();
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.tagName += "\uFFFD";
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          t10.tagName += String.fromCodePoint(e4(e10) ? e10 + 32 : e10);
      }
    }
    _stateRcdataLessThanSign(e10) {
      e10 === r.SOLIDUS ? this.state = E.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = E.RCDATA, this._stateRcdata(e10));
    }
    _stateRcdataEndTagOpen(e10) {
      e6(e10) ? (this.state = E.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e10)) : (this._emitChars("</"), this.state = E.RCDATA, this._stateRcdata(e10));
    }
    handleSpecialEndTag(e10) {
      if (!this.preprocessor.startsWith(this.lastStartTagName, false)) return !this._ensureHibernation();
      switch (this._createEndTagToken(), this.currentToken.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          return this._advanceBy(this.lastStartTagName.length), this.state = E.BEFORE_ATTRIBUTE_NAME, false;
        case r.SOLIDUS:
          return this._advanceBy(this.lastStartTagName.length), this.state = E.SELF_CLOSING_START_TAG, false;
        case r.GREATER_THAN_SIGN:
          return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = E.DATA, false;
        default:
          return !this._ensureHibernation();
      }
    }
    _stateRcdataEndTagName(e10) {
      this.handleSpecialEndTag(e10) && (this._emitChars("</"), this.state = E.RCDATA, this._stateRcdata(e10));
    }
    _stateRawtextLessThanSign(e10) {
      e10 === r.SOLIDUS ? this.state = E.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = E.RAWTEXT, this._stateRawtext(e10));
    }
    _stateRawtextEndTagOpen(e10) {
      e6(e10) ? (this.state = E.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e10)) : (this._emitChars("</"), this.state = E.RAWTEXT, this._stateRawtext(e10));
    }
    _stateRawtextEndTagName(e10) {
      this.handleSpecialEndTag(e10) && (this._emitChars("</"), this.state = E.RAWTEXT, this._stateRawtext(e10));
    }
    _stateScriptDataLessThanSign(e10) {
      switch (e10) {
        case r.SOLIDUS:
          this.state = E.SCRIPT_DATA_END_TAG_OPEN;
          break;
        case r.EXCLAMATION_MARK:
          this.state = E.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
          break;
        default:
          this._emitChars("<"), this.state = E.SCRIPT_DATA, this._stateScriptData(e10);
      }
    }
    _stateScriptDataEndTagOpen(e10) {
      e6(e10) ? (this.state = E.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e10)) : (this._emitChars("</"), this.state = E.SCRIPT_DATA, this._stateScriptData(e10));
    }
    _stateScriptDataEndTagName(e10) {
      this.handleSpecialEndTag(e10) && (this._emitChars("</"), this.state = E.SCRIPT_DATA, this._stateScriptData(e10));
    }
    _stateScriptDataEscapeStart(e10) {
      e10 === r.HYPHEN_MINUS ? (this.state = E.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = E.SCRIPT_DATA, this._stateScriptData(e10));
    }
    _stateScriptDataEscapeStartDash(e10) {
      e10 === r.HYPHEN_MINUS ? (this.state = E.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = E.SCRIPT_DATA, this._stateScriptData(e10));
    }
    _stateScriptDataEscaped(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateScriptDataEscapedDash(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.state = E.SCRIPT_DATA_ESCAPED, this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
          break;
        default:
          this.state = E.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e10);
      }
    }
    _stateScriptDataEscapedDashDash(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this._emitChars("-");
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.SCRIPT_DATA, this._emitChars(">");
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.state = E.SCRIPT_DATA_ESCAPED, this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
          break;
        default:
          this.state = E.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e10);
      }
    }
    _stateScriptDataEscapedLessThanSign(e10) {
      e10 === r.SOLIDUS ? this.state = E.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : e6(e10) ? (this._emitChars("<"), this.state = E.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e10)) : (this._emitChars("<"), this.state = E.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e10));
    }
    _stateScriptDataEscapedEndTagOpen(e10) {
      e6(e10) ? (this.state = E.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e10)) : (this._emitChars("</"), this.state = E.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e10));
    }
    _stateScriptDataEscapedEndTagName(e10) {
      this.handleSpecialEndTag(e10) && (this._emitChars("</"), this.state = E.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e10));
    }
    _stateScriptDataDoubleEscapeStart(e10) {
      if (this.preprocessor.startsWith(eH.SCRIPT, false) && tr(this.preprocessor.peek(eH.SCRIPT.length))) {
        this._emitCodePoint(e10);
        for (let e11 = 0; e11 < eH.SCRIPT.length; e11++) this._emitCodePoint(this._consume());
        this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED;
      } else this._ensureHibernation() || (this.state = E.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e10));
    }
    _stateScriptDataDoubleEscaped(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateScriptDataDoubleEscapedDash(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
          break;
        default:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e10);
      }
    }
    _stateScriptDataDoubleEscapedDashDash(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this._emitChars("-");
          break;
        case r.LESS_THAN_SIGN:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.SCRIPT_DATA, this._emitChars(">");
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("\uFFFD");
          break;
        case r.EOF:
          this._err(a.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
          break;
        default:
          this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e10);
      }
    }
    _stateScriptDataDoubleEscapedLessThanSign(e10) {
      e10 === r.SOLIDUS ? (this.state = E.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e10));
    }
    _stateScriptDataDoubleEscapeEnd(e10) {
      if (this.preprocessor.startsWith(eH.SCRIPT, false) && tr(this.preprocessor.peek(eH.SCRIPT.length))) {
        this._emitCodePoint(e10);
        for (let e11 = 0; e11 < eH.SCRIPT.length; e11++) this._emitCodePoint(this._consume());
        this.state = E.SCRIPT_DATA_ESCAPED;
      } else this._ensureHibernation() || (this.state = E.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e10));
    }
    _stateBeforeAttributeName(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.SOLIDUS:
        case r.GREATER_THAN_SIGN:
        case r.EOF:
          this.state = E.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e10);
          break;
        case r.EQUALS_SIGN:
          this._err(a.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = E.ATTRIBUTE_NAME;
          break;
        default:
          this._createAttr(""), this.state = E.ATTRIBUTE_NAME, this._stateAttributeName(e10);
      }
    }
    _stateAttributeName(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
        case r.SOLIDUS:
        case r.GREATER_THAN_SIGN:
        case r.EOF:
          this._leaveAttrName(), this.state = E.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e10);
          break;
        case r.EQUALS_SIGN:
          this._leaveAttrName(), this.state = E.BEFORE_ATTRIBUTE_VALUE;
          break;
        case r.QUOTATION_MARK:
        case r.APOSTROPHE:
        case r.LESS_THAN_SIGN:
          this._err(a.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e10);
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.currentAttr.name += "\uFFFD";
          break;
        default:
          this.currentAttr.name += String.fromCodePoint(e4(e10) ? e10 + 32 : e10);
      }
    }
    _stateAfterAttributeName(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.SOLIDUS:
          this.state = E.SELF_CLOSING_START_TAG;
          break;
        case r.EQUALS_SIGN:
          this.state = E.BEFORE_ATTRIBUTE_VALUE;
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentTagToken();
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          this._createAttr(""), this.state = E.ATTRIBUTE_NAME, this._stateAttributeName(e10);
      }
    }
    _stateBeforeAttributeValue(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.QUOTATION_MARK:
          this.state = E.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          this.state = E.ATTRIBUTE_VALUE_SINGLE_QUOTED;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.missingAttributeValue), this.state = E.DATA, this.emitCurrentTagToken();
          break;
        default:
          this.state = E.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e10);
      }
    }
    _stateAttributeValueDoubleQuoted(e10) {
      switch (e10) {
        case r.QUOTATION_MARK:
          this.state = E.AFTER_ATTRIBUTE_VALUE_QUOTED;
          break;
        case r.AMPERSAND:
          this.returnState = E.ATTRIBUTE_VALUE_DOUBLE_QUOTED, this.state = E.CHARACTER_REFERENCE;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.currentAttr.value += "\uFFFD";
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          this.currentAttr.value += String.fromCodePoint(e10);
      }
    }
    _stateAttributeValueSingleQuoted(e10) {
      switch (e10) {
        case r.APOSTROPHE:
          this.state = E.AFTER_ATTRIBUTE_VALUE_QUOTED;
          break;
        case r.AMPERSAND:
          this.returnState = E.ATTRIBUTE_VALUE_SINGLE_QUOTED, this.state = E.CHARACTER_REFERENCE;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.currentAttr.value += "\uFFFD";
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          this.currentAttr.value += String.fromCodePoint(e10);
      }
    }
    _stateAttributeValueUnquoted(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this._leaveAttrValue(), this.state = E.BEFORE_ATTRIBUTE_NAME;
          break;
        case r.AMPERSAND:
          this.returnState = E.ATTRIBUTE_VALUE_UNQUOTED, this.state = E.CHARACTER_REFERENCE;
          break;
        case r.GREATER_THAN_SIGN:
          this._leaveAttrValue(), this.state = E.DATA, this.emitCurrentTagToken();
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this.currentAttr.value += "\uFFFD";
          break;
        case r.QUOTATION_MARK:
        case r.APOSTROPHE:
        case r.LESS_THAN_SIGN:
        case r.EQUALS_SIGN:
        case r.GRAVE_ACCENT:
          this._err(a.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(e10);
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          this.currentAttr.value += String.fromCodePoint(e10);
      }
    }
    _stateAfterAttributeValueQuoted(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this._leaveAttrValue(), this.state = E.BEFORE_ATTRIBUTE_NAME;
          break;
        case r.SOLIDUS:
          this._leaveAttrValue(), this.state = E.SELF_CLOSING_START_TAG;
          break;
        case r.GREATER_THAN_SIGN:
          this._leaveAttrValue(), this.state = E.DATA, this.emitCurrentTagToken();
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          this._err(a.missingWhitespaceBetweenAttributes), this.state = E.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e10);
      }
    }
    _stateSelfClosingStartTag(e10) {
      switch (e10) {
        case r.GREATER_THAN_SIGN:
          this.currentToken.selfClosing = true, this.state = E.DATA, this.emitCurrentTagToken();
          break;
        case r.EOF:
          this._err(a.eofInTag), this._emitEOFToken();
          break;
        default:
          this._err(a.unexpectedSolidusInTag), this.state = E.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e10);
      }
    }
    _stateBogusComment(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentComment(t10);
          break;
        case r.EOF:
          this.emitCurrentComment(t10), this._emitEOFToken();
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.data += "\uFFFD";
          break;
        default:
          t10.data += String.fromCodePoint(e10);
      }
    }
    _stateMarkupDeclarationOpen(e10) {
      this._consumeSequenceIfMatch(eH.DASH_DASH, true) ? (this._createCommentToken(eH.DASH_DASH.length + 1), this.state = E.COMMENT_START) : this._consumeSequenceIfMatch(eH.DOCTYPE, false) ? (this.currentLocation = this.getCurrentLocation(eH.DOCTYPE.length + 1), this.state = E.DOCTYPE) : this._consumeSequenceIfMatch(eH.CDATA_START, true) ? this.inForeignNode ? this.state = E.CDATA_SECTION : (this._err(a.cdataInHtmlContent), this._createCommentToken(eH.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = E.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(a.incorrectlyOpenedComment), this._createCommentToken(2), this.state = E.BOGUS_COMMENT, this._stateBogusComment(e10));
    }
    _stateCommentStart(e10) {
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.COMMENT_START_DASH;
          break;
        case r.GREATER_THAN_SIGN: {
          this._err(a.abruptClosingOfEmptyComment), this.state = E.DATA;
          let e11 = this.currentToken;
          this.emitCurrentComment(e11);
          break;
        }
        default:
          this.state = E.COMMENT, this._stateComment(e10);
      }
    }
    _stateCommentStartDash(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.COMMENT_END;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.abruptClosingOfEmptyComment), this.state = E.DATA, this.emitCurrentComment(t10);
          break;
        case r.EOF:
          this._err(a.eofInComment), this.emitCurrentComment(t10), this._emitEOFToken();
          break;
        default:
          t10.data += "-", this.state = E.COMMENT, this._stateComment(e10);
      }
    }
    _stateComment(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.COMMENT_END_DASH;
          break;
        case r.LESS_THAN_SIGN:
          t10.data += "<", this.state = E.COMMENT_LESS_THAN_SIGN;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.data += "\uFFFD";
          break;
        case r.EOF:
          this._err(a.eofInComment), this.emitCurrentComment(t10), this._emitEOFToken();
          break;
        default:
          t10.data += String.fromCodePoint(e10);
      }
    }
    _stateCommentLessThanSign(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.EXCLAMATION_MARK:
          t10.data += "!", this.state = E.COMMENT_LESS_THAN_SIGN_BANG;
          break;
        case r.LESS_THAN_SIGN:
          t10.data += "<";
          break;
        default:
          this.state = E.COMMENT, this._stateComment(e10);
      }
    }
    _stateCommentLessThanSignBang(e10) {
      e10 === r.HYPHEN_MINUS ? this.state = E.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = E.COMMENT, this._stateComment(e10));
    }
    _stateCommentLessThanSignBangDash(e10) {
      e10 === r.HYPHEN_MINUS ? this.state = E.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = E.COMMENT_END_DASH, this._stateCommentEndDash(e10));
    }
    _stateCommentLessThanSignBangDashDash(e10) {
      e10 !== r.GREATER_THAN_SIGN && e10 !== r.EOF && this._err(a.nestedComment), this.state = E.COMMENT_END, this._stateCommentEnd(e10);
    }
    _stateCommentEndDash(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.HYPHEN_MINUS:
          this.state = E.COMMENT_END;
          break;
        case r.EOF:
          this._err(a.eofInComment), this.emitCurrentComment(t10), this._emitEOFToken();
          break;
        default:
          t10.data += "-", this.state = E.COMMENT, this._stateComment(e10);
      }
    }
    _stateCommentEnd(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentComment(t10);
          break;
        case r.EXCLAMATION_MARK:
          this.state = E.COMMENT_END_BANG;
          break;
        case r.HYPHEN_MINUS:
          t10.data += "-";
          break;
        case r.EOF:
          this._err(a.eofInComment), this.emitCurrentComment(t10), this._emitEOFToken();
          break;
        default:
          t10.data += "--", this.state = E.COMMENT, this._stateComment(e10);
      }
    }
    _stateCommentEndBang(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.HYPHEN_MINUS:
          t10.data += "--!", this.state = E.COMMENT_END_DASH;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.incorrectlyClosedComment), this.state = E.DATA, this.emitCurrentComment(t10);
          break;
        case r.EOF:
          this._err(a.eofInComment), this.emitCurrentComment(t10), this._emitEOFToken();
          break;
        default:
          t10.data += "--!", this.state = E.COMMENT, this._stateComment(e10);
      }
    }
    _stateDoctype(e10) {
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this.state = E.BEFORE_DOCTYPE_NAME;
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e10);
          break;
        case r.EOF: {
          this._err(a.eofInDoctype), this._createDoctypeToken(null);
          let e11 = this.currentToken;
          e11.forceQuirks = true, this.emitCurrentDoctype(e11), this._emitEOFToken();
          break;
        }
        default:
          this._err(a.missingWhitespaceBeforeDoctypeName), this.state = E.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e10);
      }
    }
    _stateBeforeDoctypeName(e10) {
      if (e4(e10)) this._createDoctypeToken(String.fromCharCode(e10 + 32)), this.state = E.DOCTYPE_NAME;
      else switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), this._createDoctypeToken("\uFFFD"), this.state = E.DOCTYPE_NAME;
          break;
        case r.GREATER_THAN_SIGN: {
          this._err(a.missingDoctypeName), this._createDoctypeToken(null);
          let e11 = this.currentToken;
          e11.forceQuirks = true, this.emitCurrentDoctype(e11), this.state = E.DATA;
          break;
        }
        case r.EOF: {
          this._err(a.eofInDoctype), this._createDoctypeToken(null);
          let e11 = this.currentToken;
          e11.forceQuirks = true, this.emitCurrentDoctype(e11), this._emitEOFToken();
          break;
        }
        default:
          this._createDoctypeToken(String.fromCodePoint(e10)), this.state = E.DOCTYPE_NAME;
      }
    }
    _stateDoctypeName(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this.state = E.AFTER_DOCTYPE_NAME;
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.name += "\uFFFD";
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          t10.name += String.fromCodePoint(e4(e10) ? e10 + 32 : e10);
      }
    }
    _stateAfterDoctypeName(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._consumeSequenceIfMatch(eH.PUBLIC, false) ? this.state = E.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(eH.SYSTEM, false) ? this.state = E.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(a.invalidCharacterSequenceAfterDoctypeName), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10));
      }
    }
    _stateAfterDoctypePublicKeyword(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this.state = E.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
          break;
        case r.QUOTATION_MARK:
          this._err(a.missingWhitespaceAfterDoctypePublicKeyword), t10.publicId = "", this.state = E.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          this._err(a.missingWhitespaceAfterDoctypePublicKeyword), t10.publicId = "", this.state = E.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.missingDoctypePublicIdentifier), t10.forceQuirks = true, this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.missingQuoteBeforeDoctypePublicIdentifier), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateBeforeDoctypePublicIdentifier(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.QUOTATION_MARK:
          t10.publicId = "", this.state = E.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          t10.publicId = "", this.state = E.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.missingDoctypePublicIdentifier), t10.forceQuirks = true, this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.missingQuoteBeforeDoctypePublicIdentifier), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateDoctypePublicIdentifierDoubleQuoted(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.QUOTATION_MARK:
          this.state = E.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.publicId += "\uFFFD";
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.abruptDoctypePublicIdentifier), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          t10.publicId += String.fromCodePoint(e10);
      }
    }
    _stateDoctypePublicIdentifierSingleQuoted(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.APOSTROPHE:
          this.state = E.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.publicId += "\uFFFD";
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.abruptDoctypePublicIdentifier), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          t10.publicId += String.fromCodePoint(e10);
      }
    }
    _stateAfterDoctypePublicIdentifier(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this.state = E.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
          break;
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.QUOTATION_MARK:
          this._err(a.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          this._err(a.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateBetweenDoctypePublicAndSystemIdentifiers(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.GREATER_THAN_SIGN:
          this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.QUOTATION_MARK:
          t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateAfterDoctypeSystemKeyword(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          this.state = E.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
          break;
        case r.QUOTATION_MARK:
          this._err(a.missingWhitespaceAfterDoctypeSystemKeyword), t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          this._err(a.missingWhitespaceAfterDoctypeSystemKeyword), t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.missingDoctypeSystemIdentifier), t10.forceQuirks = true, this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateBeforeDoctypeSystemIdentifier(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.QUOTATION_MARK:
          t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
          break;
        case r.APOSTROPHE:
          t10.systemId = "", this.state = E.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.missingDoctypeSystemIdentifier), t10.forceQuirks = true, this.state = E.DATA, this.emitCurrentDoctype(t10);
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.missingQuoteBeforeDoctypeSystemIdentifier), t10.forceQuirks = true, this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateDoctypeSystemIdentifierDoubleQuoted(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.QUOTATION_MARK:
          this.state = E.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.systemId += "\uFFFD";
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.abruptDoctypeSystemIdentifier), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          t10.systemId += String.fromCodePoint(e10);
      }
    }
    _stateDoctypeSystemIdentifierSingleQuoted(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.APOSTROPHE:
          this.state = E.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter), t10.systemId += "\uFFFD";
          break;
        case r.GREATER_THAN_SIGN:
          this._err(a.abruptDoctypeSystemIdentifier), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          t10.systemId += String.fromCodePoint(e10);
      }
    }
    _stateAfterDoctypeSystemIdentifier(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.SPACE:
        case r.LINE_FEED:
        case r.TABULATION:
        case r.FORM_FEED:
          break;
        case r.GREATER_THAN_SIGN:
          this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.EOF:
          this._err(a.eofInDoctype), t10.forceQuirks = true, this.emitCurrentDoctype(t10), this._emitEOFToken();
          break;
        default:
          this._err(a.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = E.BOGUS_DOCTYPE, this._stateBogusDoctype(e10);
      }
    }
    _stateBogusDoctype(e10) {
      let t10 = this.currentToken;
      switch (e10) {
        case r.GREATER_THAN_SIGN:
          this.emitCurrentDoctype(t10), this.state = E.DATA;
          break;
        case r.NULL:
          this._err(a.unexpectedNullCharacter);
          break;
        case r.EOF:
          this.emitCurrentDoctype(t10), this._emitEOFToken();
      }
    }
    _stateCdataSection(e10) {
      switch (e10) {
        case r.RIGHT_SQUARE_BRACKET:
          this.state = E.CDATA_SECTION_BRACKET;
          break;
        case r.EOF:
          this._err(a.eofInCdata), this._emitEOFToken();
          break;
        default:
          this._emitCodePoint(e10);
      }
    }
    _stateCdataSectionBracket(e10) {
      e10 === r.RIGHT_SQUARE_BRACKET ? this.state = E.CDATA_SECTION_END : (this._emitChars("]"), this.state = E.CDATA_SECTION, this._stateCdataSection(e10));
    }
    _stateCdataSectionEnd(e10) {
      switch (e10) {
        case r.GREATER_THAN_SIGN:
          this.state = E.DATA;
          break;
        case r.RIGHT_SQUARE_BRACKET:
          this._emitChars("]");
          break;
        default:
          this._emitChars("]]"), this.state = E.CDATA_SECTION, this._stateCdataSection(e10);
      }
    }
    _stateCharacterReference(e10) {
      e10 === r.NUMBER_SIGN ? this.state = E.NUMERIC_CHARACTER_REFERENCE : e7(e10) ? (this.state = E.NAMED_CHARACTER_REFERENCE, this._stateNamedCharacterReference(e10)) : (this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this._reconsumeInState(this.returnState, e10));
    }
    _stateNamedCharacterReference(e10) {
      let t10 = this._matchNamedCharacterReference(e10);
      if (this._ensureHibernation()) ;
      else if (t10) {
        for (let e11 = 0; e11 < t10.length; e11++) this._flushCodePointConsumedAsCharacterReference(t10[e11]);
        this.state = this.returnState;
      } else this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this.state = E.AMBIGUOUS_AMPERSAND;
    }
    _stateAmbiguousAmpersand(e10) {
      e7(e10) ? this._flushCodePointConsumedAsCharacterReference(e10) : (e10 === r.SEMICOLON && this._err(a.unknownNamedCharacterReference), this._reconsumeInState(this.returnState, e10));
    }
    _stateNumericCharacterReference(e10) {
      this.charRefCode = 0, e10 === r.LATIN_SMALL_X || e10 === r.LATIN_CAPITAL_X ? this.state = E.HEXADEMICAL_CHARACTER_REFERENCE_START : e9(e10) ? (this.state = E.DECIMAL_CHARACTER_REFERENCE, this._stateDecimalCharacterReference(e10)) : (this._err(a.absenceOfDigitsInNumericCharacterReference), this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this._flushCodePointConsumedAsCharacterReference(r.NUMBER_SIGN), this._reconsumeInState(this.returnState, e10));
    }
    _stateHexademicalCharacterReferenceStart(e10) {
      e9(e10) || te(e10) || tt(e10) ? (this.state = E.HEXADEMICAL_CHARACTER_REFERENCE, this._stateHexademicalCharacterReference(e10)) : (this._err(a.absenceOfDigitsInNumericCharacterReference), this._flushCodePointConsumedAsCharacterReference(r.AMPERSAND), this._flushCodePointConsumedAsCharacterReference(r.NUMBER_SIGN), this._unconsume(2), this.state = this.returnState);
    }
    _stateHexademicalCharacterReference(e10) {
      te(e10) ? this.charRefCode = 16 * this.charRefCode + e10 - 55 : tt(e10) ? this.charRefCode = 16 * this.charRefCode + e10 - 87 : e9(e10) ? this.charRefCode = 16 * this.charRefCode + e10 - 48 : e10 === r.SEMICOLON ? this.state = E.NUMERIC_CHARACTER_REFERENCE_END : (this._err(a.missingSemicolonAfterCharacterReference), this.state = E.NUMERIC_CHARACTER_REFERENCE_END, this._stateNumericCharacterReferenceEnd(e10));
    }
    _stateDecimalCharacterReference(e10) {
      e9(e10) ? this.charRefCode = 10 * this.charRefCode + e10 - 48 : e10 === r.SEMICOLON ? this.state = E.NUMERIC_CHARACTER_REFERENCE_END : (this._err(a.missingSemicolonAfterCharacterReference), this.state = E.NUMERIC_CHARACTER_REFERENCE_END, this._stateNumericCharacterReferenceEnd(e10));
    }
    _stateNumericCharacterReferenceEnd(e10) {
      if (this.charRefCode === r.NULL) this._err(a.nullCharacterReference), this.charRefCode = r.REPLACEMENT_CHARACTER;
      else if (this.charRefCode > 1114111) this._err(a.characterReferenceOutsideUnicodeRange), this.charRefCode = r.REPLACEMENT_CHARACTER;
      else if (eU(this.charRefCode)) this._err(a.surrogateCharacterReference), this.charRefCode = r.REPLACEMENT_CHARACTER;
      else if (ej(this.charRefCode)) this._err(a.noncharacterCharacterReference);
      else if (eG(this.charRefCode) || this.charRefCode === r.CARRIAGE_RETURN) {
        this._err(a.controlCharacterReference);
        let e11 = e5.get(this.charRefCode);
        void 0 !== e11 && (this.charRefCode = e11);
      }
      this._flushCodePointConsumedAsCharacterReference(this.charRefCode), this._reconsumeInState(this.returnState, e10);
    }
  }
  let ti = /* @__PURE__ */ new Set([f.DD, f.DT, f.LI, f.OPTGROUP, f.OPTION, f.P, f.RB, f.RP, f.RT, f.RTC]), ts = /* @__PURE__ */ new Set([...ti, f.CAPTION, f.COLGROUP, f.TBODY, f.TD, f.TFOOT, f.TH, f.THEAD, f.TR]), to = /* @__PURE__ */ new Map([[f.APPLET, d.HTML], [f.CAPTION, d.HTML], [f.HTML, d.HTML], [f.MARQUEE, d.HTML], [f.OBJECT, d.HTML], [f.TABLE, d.HTML], [f.TD, d.HTML], [f.TEMPLATE, d.HTML], [f.TH, d.HTML], [f.ANNOTATION_XML, d.MATHML], [f.MI, d.MATHML], [f.MN, d.MATHML], [f.MO, d.MATHML], [f.MS, d.MATHML], [f.MTEXT, d.MATHML], [f.DESC, d.SVG], [f.FOREIGN_OBJECT, d.SVG], [f.TITLE, d.SVG]]), tl = [f.H1, f.H2, f.H3, f.H4, f.H5, f.H6], tc = [f.TR, f.TEMPLATE, f.HTML], tu = [f.TBODY, f.TFOOT, f.THEAD, f.TEMPLATE, f.HTML], td = [f.TABLE, f.TEMPLATE, f.HTML], th = [f.TD, f.TH];
  class tp {
    get currentTmplContentOrNode() {
      return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
    }
    constructor(e10, t10, n10) {
      this.treeAdapter = t10, this.handler = n10, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = f.UNKNOWN, this.current = e10;
    }
    _indexOf(e10) {
      return this.items.lastIndexOf(e10, this.stackTop);
    }
    _isInTemplate() {
      return this.currentTagId === f.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === d.HTML;
    }
    _updateCurrentElement() {
      this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop];
    }
    push(e10, t10) {
      this.stackTop++, this.items[this.stackTop] = e10, this.current = e10, this.tagIDs[this.stackTop] = t10, this.currentTagId = t10, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e10, t10, true);
    }
    pop() {
      let e10 = this.current;
      this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e10, true);
    }
    replace(e10, t10) {
      let n10 = this._indexOf(e10);
      this.items[n10] = t10, n10 === this.stackTop && (this.current = t10);
    }
    insertAfter(e10, t10, n10) {
      let r10 = this._indexOf(e10) + 1;
      this.items.splice(r10, 0, t10), this.tagIDs.splice(r10, 0, n10), this.stackTop++, r10 === this.stackTop && this._updateCurrentElement(), this.handler.onItemPush(this.current, this.currentTagId, r10 === this.stackTop);
    }
    popUntilTagNamePopped(e10) {
      let t10 = this.stackTop + 1;
      do
        t10 = this.tagIDs.lastIndexOf(e10, t10 - 1);
      while (t10 > 0 && this.treeAdapter.getNamespaceURI(this.items[t10]) !== d.HTML);
      this.shortenToLength(t10 < 0 ? 0 : t10);
    }
    shortenToLength(e10) {
      for (; this.stackTop >= e10; ) {
        let t10 = this.current;
        this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t10, this.stackTop < e10);
      }
    }
    popUntilElementPopped(e10) {
      let t10 = this._indexOf(e10);
      this.shortenToLength(t10 < 0 ? 0 : t10);
    }
    popUntilPopped(e10, t10) {
      let n10 = this._indexOfTagNames(e10, t10);
      this.shortenToLength(n10 < 0 ? 0 : n10);
    }
    popUntilNumberedHeaderPopped() {
      this.popUntilPopped(tl, d.HTML);
    }
    popUntilTableCellPopped() {
      this.popUntilPopped(th, d.HTML);
    }
    popAllUpToHtmlElement() {
      this.tmplCount = 0, this.shortenToLength(1);
    }
    _indexOfTagNames(e10, t10) {
      for (let n10 = this.stackTop; n10 >= 0; n10--) if (e10.includes(this.tagIDs[n10]) && this.treeAdapter.getNamespaceURI(this.items[n10]) === t10) return n10;
      return -1;
    }
    clearBackTo(e10, t10) {
      let n10 = this._indexOfTagNames(e10, t10);
      this.shortenToLength(n10 + 1);
    }
    clearBackToTableContext() {
      this.clearBackTo(td, d.HTML);
    }
    clearBackToTableBodyContext() {
      this.clearBackTo(tu, d.HTML);
    }
    clearBackToTableRowContext() {
      this.clearBackTo(tc, d.HTML);
    }
    remove(e10) {
      let t10 = this._indexOf(e10);
      t10 >= 0 && (t10 === this.stackTop ? this.pop() : (this.items.splice(t10, 1), this.tagIDs.splice(t10, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e10, false)));
    }
    tryPeekProperlyNestedBodyElement() {
      return this.stackTop >= 1 && this.tagIDs[1] === f.BODY ? this.items[1] : null;
    }
    contains(e10) {
      return this._indexOf(e10) > -1;
    }
    getCommonAncestor(e10) {
      let t10 = this._indexOf(e10) - 1;
      return t10 >= 0 ? this.items[t10] : null;
    }
    isRootHtmlElementCurrent() {
      return 0 === this.stackTop && this.tagIDs[0] === f.HTML;
    }
    hasInScope(e10) {
      for (let t10 = this.stackTop; t10 >= 0; t10--) {
        let n10 = this.tagIDs[t10], r10 = this.treeAdapter.getNamespaceURI(this.items[t10]);
        if (n10 === e10 && r10 === d.HTML) break;
        if (to.get(n10) === r10) return false;
      }
      return true;
    }
    hasNumberedHeaderInScope() {
      for (let e10 = this.stackTop; e10 >= 0; e10--) {
        let t10 = this.tagIDs[e10], n10 = this.treeAdapter.getNamespaceURI(this.items[e10]);
        if (e3(t10) && n10 === d.HTML) break;
        if (to.get(t10) === n10) return false;
      }
      return true;
    }
    hasInListItemScope(e10) {
      for (let t10 = this.stackTop; t10 >= 0; t10--) {
        let n10 = this.tagIDs[t10], r10 = this.treeAdapter.getNamespaceURI(this.items[t10]);
        if (n10 === e10 && r10 === d.HTML) break;
        if ((n10 === f.UL || n10 === f.OL) && r10 === d.HTML || to.get(n10) === r10) return false;
      }
      return true;
    }
    hasInButtonScope(e10) {
      for (let t10 = this.stackTop; t10 >= 0; t10--) {
        let n10 = this.tagIDs[t10], r10 = this.treeAdapter.getNamespaceURI(this.items[t10]);
        if (n10 === e10 && r10 === d.HTML) break;
        if (n10 === f.BUTTON && r10 === d.HTML || to.get(n10) === r10) return false;
      }
      return true;
    }
    hasInTableScope(e10) {
      for (let t10 = this.stackTop; t10 >= 0; t10--) {
        let n10 = this.tagIDs[t10];
        if (this.treeAdapter.getNamespaceURI(this.items[t10]) === d.HTML) {
          if (n10 === e10) return true;
          if (n10 === f.TABLE || n10 === f.TEMPLATE || n10 === f.HTML) return false;
        }
      }
      return true;
    }
    hasTableBodyContextInTableScope() {
      for (let e10 = this.stackTop; e10 >= 0; e10--) {
        let t10 = this.tagIDs[e10];
        if (this.treeAdapter.getNamespaceURI(this.items[e10]) === d.HTML) {
          if (t10 === f.TBODY || t10 === f.THEAD || t10 === f.TFOOT) return true;
          if (t10 === f.TABLE || t10 === f.HTML) return false;
        }
      }
      return true;
    }
    hasInSelectScope(e10) {
      for (let t10 = this.stackTop; t10 >= 0; t10--) {
        let n10 = this.tagIDs[t10];
        if (this.treeAdapter.getNamespaceURI(this.items[t10]) === d.HTML) {
          if (n10 === e10) return true;
          if (n10 !== f.OPTION && n10 !== f.OPTGROUP) return false;
        }
      }
      return true;
    }
    generateImpliedEndTags() {
      for (; ti.has(this.currentTagId); ) this.pop();
    }
    generateImpliedEndTagsThoroughly() {
      for (; ts.has(this.currentTagId); ) this.pop();
    }
    generateImpliedEndTagsWithExclusion(e10) {
      for (; this.currentTagId !== e10 && ts.has(this.currentTagId); ) this.pop();
    }
  }
  !(function(e10) {
    e10[e10.Marker = 0] = "Marker", e10[e10.Element = 1] = "Element";
  })(T = T || (T = {}));
  let tm = { type: T.Marker };
  class tf {
    constructor(e10) {
      this.treeAdapter = e10, this.entries = [], this.bookmark = null;
    }
    _getNoahArkConditionCandidates(e10, t10) {
      let n10 = [], r10 = t10.length, a10 = this.treeAdapter.getTagName(e10), i10 = this.treeAdapter.getNamespaceURI(e10);
      for (let e11 = 0; e11 < this.entries.length; e11++) {
        let t11 = this.entries[e11];
        if (t11.type === T.Marker) break;
        let { element: s10 } = t11;
        if (this.treeAdapter.getTagName(s10) === a10 && this.treeAdapter.getNamespaceURI(s10) === i10) {
          let t12 = this.treeAdapter.getAttrList(s10);
          t12.length === r10 && n10.push({ idx: e11, attrs: t12 });
        }
      }
      return n10;
    }
    _ensureNoahArkCondition(e10) {
      if (this.entries.length < 3) return;
      let t10 = this.treeAdapter.getAttrList(e10), n10 = this._getNoahArkConditionCandidates(e10, t10);
      if (n10.length < 3) return;
      let r10 = new Map(t10.map((e11) => [e11.name, e11.value])), a10 = 0;
      for (let e11 = 0; e11 < n10.length; e11++) {
        let t11 = n10[e11];
        t11.attrs.every((e12) => r10.get(e12.name) === e12.value) && (a10 += 1) >= 3 && this.entries.splice(t11.idx, 1);
      }
    }
    insertMarker() {
      this.entries.unshift(tm);
    }
    pushElement(e10, t10) {
      this._ensureNoahArkCondition(e10), this.entries.unshift({ type: T.Element, element: e10, token: t10 });
    }
    insertElementAfterBookmark(e10, t10) {
      let n10 = this.entries.indexOf(this.bookmark);
      this.entries.splice(n10, 0, { type: T.Element, element: e10, token: t10 });
    }
    removeEntry(e10) {
      let t10 = this.entries.indexOf(e10);
      t10 >= 0 && this.entries.splice(t10, 1);
    }
    clearToLastMarker() {
      let e10 = this.entries.indexOf(tm);
      e10 >= 0 ? this.entries.splice(0, e10 + 1) : this.entries.length = 0;
    }
    getElementEntryInScopeWithTagName(e10) {
      let t10 = this.entries.find((t11) => t11.type === T.Marker || this.treeAdapter.getTagName(t11.element) === e10);
      return t10 && t10.type === T.Element ? t10 : null;
    }
    getElementEntry(e10) {
      return this.entries.find((t10) => t10.type === T.Element && t10.element === e10);
    }
  }
  function tE(e10) {
    return { nodeName: "#text", value: e10, parentNode: null };
  }
  let tT = { createDocument: () => ({ nodeName: "#document", mode: p.NO_QUIRKS, childNodes: [] }), createDocumentFragment: () => ({ nodeName: "#document-fragment", childNodes: [] }), createElement: (e10, t10, n10) => ({ nodeName: e10, tagName: e10, attrs: n10, namespaceURI: t10, childNodes: [], parentNode: null }), createCommentNode: (e10) => ({ nodeName: "#comment", data: e10, parentNode: null }), appendChild(e10, t10) {
    e10.childNodes.push(t10), t10.parentNode = e10;
  }, insertBefore(e10, t10, n10) {
    let r10 = e10.childNodes.indexOf(n10);
    e10.childNodes.splice(r10, 0, t10), t10.parentNode = e10;
  }, setTemplateContent(e10, t10) {
    e10.content = t10;
  }, getTemplateContent: (e10) => e10.content, setDocumentType(e10, t10, n10, r10) {
    let a10 = e10.childNodes.find((e11) => "#documentType" === e11.nodeName);
    a10 ? (a10.name = t10, a10.publicId = n10, a10.systemId = r10) : tT.appendChild(e10, { nodeName: "#documentType", name: t10, publicId: n10, systemId: r10, parentNode: null });
  }, setDocumentMode(e10, t10) {
    e10.mode = t10;
  }, getDocumentMode: (e10) => e10.mode, detachNode(e10) {
    if (e10.parentNode) {
      let t10 = e10.parentNode.childNodes.indexOf(e10);
      e10.parentNode.childNodes.splice(t10, 1), e10.parentNode = null;
    }
  }, insertText(e10, t10) {
    if (e10.childNodes.length > 0) {
      let n10 = e10.childNodes[e10.childNodes.length - 1];
      if (tT.isTextNode(n10)) {
        n10.value += t10;
        return;
      }
    }
    tT.appendChild(e10, tE(t10));
  }, insertTextBefore(e10, t10, n10) {
    let r10 = e10.childNodes[e10.childNodes.indexOf(n10) - 1];
    r10 && tT.isTextNode(r10) ? r10.value += t10 : tT.insertBefore(e10, tE(t10), n10);
  }, adoptAttributes(e10, t10) {
    let n10 = new Set(e10.attrs.map((e11) => e11.name));
    for (let r10 = 0; r10 < t10.length; r10++) n10.has(t10[r10].name) || e10.attrs.push(t10[r10]);
  }, getFirstChild: (e10) => e10.childNodes[0], getChildNodes: (e10) => e10.childNodes, getParentNode: (e10) => e10.parentNode, getAttrList: (e10) => e10.attrs, getTagName: (e10) => e10.tagName, getNamespaceURI: (e10) => e10.namespaceURI, getTextNodeContent: (e10) => e10.value, getCommentNodeContent: (e10) => e10.data, getDocumentTypeNodeName: (e10) => e10.name, getDocumentTypeNodePublicId: (e10) => e10.publicId, getDocumentTypeNodeSystemId: (e10) => e10.systemId, isTextNode: (e10) => "#text" === e10.nodeName, isCommentNode: (e10) => "#comment" === e10.nodeName, isDocumentTypeNode: (e10) => "#documentType" === e10.nodeName, isElementNode: (e10) => Object.prototype.hasOwnProperty.call(e10, "tagName"), setNodeSourceCodeLocation(e10, t10) {
    e10.sourceCodeLocation = t10;
  }, getNodeSourceCodeLocation: (e10) => e10.sourceCodeLocation, updateNodeSourceCodeLocation(e10, t10) {
    e10.sourceCodeLocation = { ...e10.sourceCodeLocation, ...t10 };
  } }, tg = "html", tA = ["+//silmaril//dtd html pro v0r11 19970101//", "-//as//dtd html 3.0 aswedit + extensions//", "-//advasoft ltd//dtd html 3.0 aswedit + extensions//", "-//ietf//dtd html 2.0 level 1//", "-//ietf//dtd html 2.0 level 2//", "-//ietf//dtd html 2.0 strict level 1//", "-//ietf//dtd html 2.0 strict level 2//", "-//ietf//dtd html 2.0 strict//", "-//ietf//dtd html 2.0//", "-//ietf//dtd html 2.1e//", "-//ietf//dtd html 3.0//", "-//ietf//dtd html 3.2 final//", "-//ietf//dtd html 3.2//", "-//ietf//dtd html 3//", "-//ietf//dtd html level 0//", "-//ietf//dtd html level 1//", "-//ietf//dtd html level 2//", "-//ietf//dtd html level 3//", "-//ietf//dtd html strict level 0//", "-//ietf//dtd html strict level 1//", "-//ietf//dtd html strict level 2//", "-//ietf//dtd html strict level 3//", "-//ietf//dtd html strict//", "-//ietf//dtd html//", "-//metrius//dtd metrius presentational//", "-//microsoft//dtd internet explorer 2.0 html strict//", "-//microsoft//dtd internet explorer 2.0 html//", "-//microsoft//dtd internet explorer 2.0 tables//", "-//microsoft//dtd internet explorer 3.0 html strict//", "-//microsoft//dtd internet explorer 3.0 html//", "-//microsoft//dtd internet explorer 3.0 tables//", "-//netscape comm. corp.//dtd html//", "-//netscape comm. corp.//dtd strict html//", "-//o'reilly and associates//dtd html 2.0//", "-//o'reilly and associates//dtd html extended 1.0//", "-//o'reilly and associates//dtd html extended relaxed 1.0//", "-//sq//dtd html 2.0 hotmetal + extensions//", "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//", "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//", "-//spyglass//dtd html 2.0 extended//", "-//sun microsystems corp.//dtd hotjava html//", "-//sun microsystems corp.//dtd hotjava strict html//", "-//w3c//dtd html 3 1995-03-24//", "-//w3c//dtd html 3.2 draft//", "-//w3c//dtd html 3.2 final//", "-//w3c//dtd html 3.2//", "-//w3c//dtd html 3.2s draft//", "-//w3c//dtd html 4.0 frameset//", "-//w3c//dtd html 4.0 transitional//", "-//w3c//dtd html experimental 19960712//", "-//w3c//dtd html experimental 970421//", "-//w3c//dtd w3 html//", "-//w3o//dtd w3 html 3.0//", "-//webtechs//dtd mozilla html 2.0//", "-//webtechs//dtd mozilla html//"], t_ = [...tA, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"], tb = /* @__PURE__ */ new Set(["-//w3o//dtd w3 html strict 3.0//en//", "-/w3c/dtd html 4.0 transitional/en", "html"]), tk = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"], tN = [...tk, "-//w3c//dtd html 4.01 frameset//", "-//w3c//dtd html 4.01 transitional//"];
  function tC(e10, t10) {
    return t10.some((t11) => e10.startsWith(t11));
  }
  let tS = { TEXT_HTML: "text/html", APPLICATION_XML: "application/xhtml+xml" }, tI = new Map(["attributeName", "attributeType", "baseFrequency", "baseProfile", "calcMode", "clipPathUnits", "diffuseConstant", "edgeMode", "filterUnits", "glyphRef", "gradientTransform", "gradientUnits", "kernelMatrix", "kernelUnitLength", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "limitingConeAngle", "markerHeight", "markerUnits", "markerWidth", "maskContentUnits", "maskUnits", "numOctaves", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "refX", "refY", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "specularConstant", "specularExponent", "spreadMethod", "startOffset", "stdDeviation", "stitchTiles", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textLength", "viewBox", "viewTarget", "xChannelSelector", "yChannelSelector", "zoomAndPan"].map((e10) => [e10.toLowerCase(), e10])), ty = /* @__PURE__ */ new Map([["xlink:actuate", { prefix: "xlink", name: "actuate", namespace: d.XLINK }], ["xlink:arcrole", { prefix: "xlink", name: "arcrole", namespace: d.XLINK }], ["xlink:href", { prefix: "xlink", name: "href", namespace: d.XLINK }], ["xlink:role", { prefix: "xlink", name: "role", namespace: d.XLINK }], ["xlink:show", { prefix: "xlink", name: "show", namespace: d.XLINK }], ["xlink:title", { prefix: "xlink", name: "title", namespace: d.XLINK }], ["xlink:type", { prefix: "xlink", name: "type", namespace: d.XLINK }], ["xml:base", { prefix: "xml", name: "base", namespace: d.XML }], ["xml:lang", { prefix: "xml", name: "lang", namespace: d.XML }], ["xml:space", { prefix: "xml", name: "space", namespace: d.XML }], ["xmlns", { prefix: "", name: "xmlns", namespace: d.XMLNS }], ["xmlns:xlink", { prefix: "xmlns", name: "xlink", namespace: d.XMLNS }]]), tD = new Map(["altGlyph", "altGlyphDef", "altGlyphItem", "animateColor", "animateMotion", "animateTransform", "clipPath", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "foreignObject", "glyphRef", "linearGradient", "radialGradient", "textPath"].map((e10) => [e10.toLowerCase(), e10])), tR = /* @__PURE__ */ new Set([f.B, f.BIG, f.BLOCKQUOTE, f.BODY, f.BR, f.CENTER, f.CODE, f.DD, f.DIV, f.DL, f.DT, f.EM, f.EMBED, f.H1, f.H2, f.H3, f.H4, f.H5, f.H6, f.HEAD, f.HR, f.I, f.IMG, f.LI, f.LISTING, f.MENU, f.META, f.NOBR, f.OL, f.P, f.PRE, f.RUBY, f.S, f.SMALL, f.SPAN, f.STRONG, f.STRIKE, f.SUB, f.SUP, f.TABLE, f.TT, f.U, f.UL, f.VAR]);
  function tx(e10) {
    for (let t10 = 0; t10 < e10.attrs.length; t10++) if ("definitionurl" === e10.attrs[t10].name) {
      e10.attrs[t10].name = "definitionURL";
      break;
    }
  }
  function tO(e10) {
    for (let t10 = 0; t10 < e10.attrs.length; t10++) {
      let n10 = tI.get(e10.attrs[t10].name);
      null != n10 && (e10.attrs[t10].name = n10);
    }
  }
  function tL(e10) {
    for (let t10 = 0; t10 < e10.attrs.length; t10++) {
      let n10 = ty.get(e10.attrs[t10].name);
      n10 && (e10.attrs[t10].prefix = n10.prefix, e10.attrs[t10].name = n10.name, e10.attrs[t10].namespace = n10.namespace);
    }
  }
  !(function(e10) {
    e10[e10.INITIAL = 0] = "INITIAL", e10[e10.BEFORE_HTML = 1] = "BEFORE_HTML", e10[e10.BEFORE_HEAD = 2] = "BEFORE_HEAD", e10[e10.IN_HEAD = 3] = "IN_HEAD", e10[e10.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", e10[e10.AFTER_HEAD = 5] = "AFTER_HEAD", e10[e10.IN_BODY = 6] = "IN_BODY", e10[e10.TEXT = 7] = "TEXT", e10[e10.IN_TABLE = 8] = "IN_TABLE", e10[e10.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", e10[e10.IN_CAPTION = 10] = "IN_CAPTION", e10[e10.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", e10[e10.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", e10[e10.IN_ROW = 13] = "IN_ROW", e10[e10.IN_CELL = 14] = "IN_CELL", e10[e10.IN_SELECT = 15] = "IN_SELECT", e10[e10.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", e10[e10.IN_TEMPLATE = 17] = "IN_TEMPLATE", e10[e10.AFTER_BODY = 18] = "AFTER_BODY", e10[e10.IN_FRAMESET = 19] = "IN_FRAMESET", e10[e10.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", e10[e10.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", e10[e10.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
  })(g || (g = {}));
  let tv = { startLine: -1, startCol: -1, startOffset: -1, endLine: -1, endCol: -1, endOffset: -1 }, tM = /* @__PURE__ */ new Set([f.TABLE, f.TBODY, f.TFOOT, f.THEAD, f.TR]), tP = { scriptingEnabled: true, sourceCodeLocationInfo: false, treeAdapter: tT, onParseError: null };
  class tw {
    constructor(e10, t10, n10 = null, r10 = null) {
      this.fragmentContext = n10, this.scriptHandler = r10, this.currentToken = null, this.stopped = false, this.insertionMode = g.INITIAL, this.originalInsertionMode = g.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = false, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = false, this.framesetOk = true, this.skipNextNewLine = false, this.fosterParentingEnabled = false, this.options = { ...tP, ...e10 }, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = true), this.document = null != t10 ? t10 : this.treeAdapter.createDocument(), this.tokenizer = new ta(this.options, this), this.activeFormattingElements = new tf(this.treeAdapter), this.fragmentContextID = n10 ? e1(this.treeAdapter.getTagName(n10)) : f.UNKNOWN, this._setContextModes(null != n10 ? n10 : this.document, this.fragmentContextID), this.openElements = new tp(this.document, this.treeAdapter, this);
    }
    static parse(e10, t10) {
      let n10 = new this(t10);
      return n10.tokenizer.write(e10, true), n10.document;
    }
    static getFragmentParser(e10, t10) {
      let n10 = { ...tP, ...t10 };
      null != e10 || (e10 = n10.treeAdapter.createElement(m.TEMPLATE, d.HTML, []));
      let r10 = n10.treeAdapter.createElement("documentmock", d.HTML, []), a10 = new this(n10, r10, e10);
      return a10.fragmentContextID === f.TEMPLATE && a10.tmplInsertionModeStack.unshift(g.IN_TEMPLATE), a10._initTokenizerForFragmentParsing(), a10._insertFakeRootElement(), a10._resetInsertionMode(), a10._findFormInFragmentContext(), a10;
    }
    getFragment() {
      let e10 = this.treeAdapter.getFirstChild(this.document), t10 = this.treeAdapter.createDocumentFragment();
      return this._adoptNodes(e10, t10), t10;
    }
    _err(e10, t10, n10) {
      var r10;
      if (!this.onParseError) return;
      let a10 = null != (r10 = e10.location) ? r10 : tv, i10 = { code: t10, startLine: a10.startLine, startCol: a10.startCol, startOffset: a10.startOffset, endLine: n10 ? a10.startLine : a10.endLine, endCol: n10 ? a10.startCol : a10.endCol, endOffset: n10 ? a10.startOffset : a10.endOffset };
      this.onParseError(i10);
    }
    onItemPush(e10, t10, n10) {
      var r10, a10;
      null == (a10 = (r10 = this.treeAdapter).onItemPush) || a10.call(r10, e10), n10 && this.openElements.stackTop > 0 && this._setContextModes(e10, t10);
    }
    onItemPop(e10, t10) {
      var n10, r10;
      if (this.options.sourceCodeLocationInfo && this._setEndLocation(e10, this.currentToken), null == (r10 = (n10 = this.treeAdapter).onItemPop) || r10.call(n10, e10, this.openElements.current), t10) {
        let e11, t11;
        0 === this.openElements.stackTop && this.fragmentContext ? (e11 = this.fragmentContext, t11 = this.fragmentContextID) : { current: e11, currentTagId: t11 } = this.openElements, this._setContextModes(e11, t11);
      }
    }
    _setContextModes(e10, t10) {
      let n10 = e10 === this.document || this.treeAdapter.getNamespaceURI(e10) === d.HTML;
      this.currentNotInHTML = !n10, this.tokenizer.inForeignNode = !n10 && !this._isIntegrationPoint(t10, e10);
    }
    _switchToTextParsing(e10, t10) {
      this._insertElement(e10, d.HTML), this.tokenizer.state = t10, this.originalInsertionMode = this.insertionMode, this.insertionMode = g.TEXT;
    }
    switchToPlaintextParsing() {
      this.insertionMode = g.TEXT, this.originalInsertionMode = g.IN_BODY, this.tokenizer.state = e8.PLAINTEXT;
    }
    _getAdjustedCurrentElement() {
      return 0 === this.openElements.stackTop && this.fragmentContext ? this.fragmentContext : this.openElements.current;
    }
    _findFormInFragmentContext() {
      let e10 = this.fragmentContext;
      for (; e10; ) {
        if (this.treeAdapter.getTagName(e10) === m.FORM) {
          this.formElement = e10;
          break;
        }
        e10 = this.treeAdapter.getParentNode(e10);
      }
    }
    _initTokenizerForFragmentParsing() {
      if (this.fragmentContext && this.treeAdapter.getNamespaceURI(this.fragmentContext) === d.HTML) switch (this.fragmentContextID) {
        case f.TITLE:
        case f.TEXTAREA:
          this.tokenizer.state = e8.RCDATA;
          break;
        case f.STYLE:
        case f.XMP:
        case f.IFRAME:
        case f.NOEMBED:
        case f.NOFRAMES:
        case f.NOSCRIPT:
          this.tokenizer.state = e8.RAWTEXT;
          break;
        case f.SCRIPT:
          this.tokenizer.state = e8.SCRIPT_DATA;
          break;
        case f.PLAINTEXT:
          this.tokenizer.state = e8.PLAINTEXT;
      }
    }
    _setDocumentType(e10) {
      let t10 = e10.name || "", n10 = e10.publicId || "", r10 = e10.systemId || "";
      if (this.treeAdapter.setDocumentType(this.document, t10, n10, r10), e10.location) {
        let t11 = this.treeAdapter.getChildNodes(this.document).find((e11) => this.treeAdapter.isDocumentTypeNode(e11));
        t11 && this.treeAdapter.setNodeSourceCodeLocation(t11, e10.location);
      }
    }
    _attachElementToTree(e10, t10) {
      if (this.options.sourceCodeLocationInfo) {
        let n10 = t10 && { ...t10, startTag: t10 };
        this.treeAdapter.setNodeSourceCodeLocation(e10, n10);
      }
      if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(e10);
      else {
        let t11 = this.openElements.currentTmplContentOrNode;
        this.treeAdapter.appendChild(t11, e10);
      }
    }
    _appendElement(e10, t10) {
      let n10 = this.treeAdapter.createElement(e10.tagName, t10, e10.attrs);
      this._attachElementToTree(n10, e10.location);
    }
    _insertElement(e10, t10) {
      let n10 = this.treeAdapter.createElement(e10.tagName, t10, e10.attrs);
      this._attachElementToTree(n10, e10.location), this.openElements.push(n10, e10.tagID);
    }
    _insertFakeElement(e10, t10) {
      let n10 = this.treeAdapter.createElement(e10, d.HTML, []);
      this._attachElementToTree(n10, null), this.openElements.push(n10, t10);
    }
    _insertTemplate(e10) {
      let t10 = this.treeAdapter.createElement(e10.tagName, d.HTML, e10.attrs), n10 = this.treeAdapter.createDocumentFragment();
      this.treeAdapter.setTemplateContent(t10, n10), this._attachElementToTree(t10, e10.location), this.openElements.push(t10, e10.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n10, null);
    }
    _insertFakeRootElement() {
      let e10 = this.treeAdapter.createElement(m.HTML, d.HTML, []);
      this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e10, null), this.treeAdapter.appendChild(this.openElements.current, e10), this.openElements.push(e10, f.HTML);
    }
    _appendCommentNode(e10, t10) {
      let n10 = this.treeAdapter.createCommentNode(e10.data);
      this.treeAdapter.appendChild(t10, n10), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n10, e10.location);
    }
    _insertCharacters(e10) {
      let t10, n10;
      if (this._shouldFosterParentOnInsertion() ? ({ parent: t10, beforeElement: n10 } = this._findFosterParentingLocation(), n10 ? this.treeAdapter.insertTextBefore(t10, e10.chars, n10) : this.treeAdapter.insertText(t10, e10.chars)) : (t10 = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(t10, e10.chars)), !e10.location) return;
      let r10 = this.treeAdapter.getChildNodes(t10), a10 = n10 ? r10.lastIndexOf(n10) : r10.length, i10 = r10[a10 - 1];
      if (this.treeAdapter.getNodeSourceCodeLocation(i10)) {
        let { endLine: t11, endCol: n11, endOffset: r11 } = e10.location;
        this.treeAdapter.updateNodeSourceCodeLocation(i10, { endLine: t11, endCol: n11, endOffset: r11 });
      } else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(i10, e10.location);
    }
    _adoptNodes(e10, t10) {
      for (let n10 = this.treeAdapter.getFirstChild(e10); n10; n10 = this.treeAdapter.getFirstChild(e10)) this.treeAdapter.detachNode(n10), this.treeAdapter.appendChild(t10, n10);
    }
    _setEndLocation(e10, t10) {
      if (this.treeAdapter.getNodeSourceCodeLocation(e10) && t10.location) {
        let n10 = t10.location, r10 = this.treeAdapter.getTagName(e10), a10 = t10.type === i.END_TAG && r10 === t10.tagName ? { endTag: { ...n10 }, endLine: n10.endLine, endCol: n10.endCol, endOffset: n10.endOffset } : { endLine: n10.startLine, endCol: n10.startCol, endOffset: n10.startOffset };
        this.treeAdapter.updateNodeSourceCodeLocation(e10, a10);
      }
    }
    shouldProcessStartTagTokenInForeignContent(e10) {
      let t10, n10;
      return !!this.currentNotInHTML && (0 === this.openElements.stackTop && this.fragmentContext ? (t10 = this.fragmentContext, n10 = this.fragmentContextID) : { current: t10, currentTagId: n10 } = this.openElements, (e10.tagID !== f.SVG || this.treeAdapter.getTagName(t10) !== m.ANNOTATION_XML || this.treeAdapter.getNamespaceURI(t10) !== d.MATHML) && (this.tokenizer.inForeignNode || (e10.tagID === f.MGLYPH || e10.tagID === f.MALIGNMARK) && !this._isIntegrationPoint(n10, t10, d.HTML)));
    }
    _processToken(e10) {
      switch (e10.type) {
        case i.CHARACTER:
          this.onCharacter(e10);
          break;
        case i.NULL_CHARACTER:
          this.onNullCharacter(e10);
          break;
        case i.COMMENT:
          this.onComment(e10);
          break;
        case i.DOCTYPE:
          this.onDoctype(e10);
          break;
        case i.START_TAG:
          this._processStartTag(e10);
          break;
        case i.END_TAG:
          this.onEndTag(e10);
          break;
        case i.EOF:
          this.onEof(e10);
          break;
        case i.WHITESPACE_CHARACTER:
          this.onWhitespaceCharacter(e10);
      }
    }
    _isIntegrationPoint(e10, t10, n10) {
      let r10 = this.treeAdapter.getNamespaceURI(t10), a10 = this.treeAdapter.getAttrList(t10);
      return (!n10 || n10 === d.HTML) && (function(e11, t11, n11) {
        if (t11 === d.MATHML && e11 === f.ANNOTATION_XML) {
          for (let e12 = 0; e12 < n11.length; e12++) if (n11[e12].name === h.ENCODING) {
            let t12 = n11[e12].value.toLowerCase();
            return t12 === tS.TEXT_HTML || t12 === tS.APPLICATION_XML;
          }
        }
        return t11 === d.SVG && (e11 === f.FOREIGN_OBJECT || e11 === f.DESC || e11 === f.TITLE);
      })(e10, r10, a10) || (!n10 || n10 === d.MATHML) && r10 === d.MATHML && (e10 === f.MI || e10 === f.MO || e10 === f.MN || e10 === f.MS || e10 === f.MTEXT);
    }
    _reconstructActiveFormattingElements() {
      let e10 = this.activeFormattingElements.entries.length;
      if (e10) {
        let t10 = this.activeFormattingElements.entries.findIndex((e11) => e11.type === T.Marker || this.openElements.contains(e11.element)), n10 = t10 < 0 ? e10 - 1 : t10 - 1;
        for (let e11 = n10; e11 >= 0; e11--) {
          let t11 = this.activeFormattingElements.entries[e11];
          this._insertElement(t11.token, this.treeAdapter.getNamespaceURI(t11.element)), t11.element = this.openElements.current;
        }
      }
    }
    _closeTableCell() {
      this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = g.IN_ROW;
    }
    _closePElement() {
      this.openElements.generateImpliedEndTagsWithExclusion(f.P), this.openElements.popUntilTagNamePopped(f.P);
    }
    _resetInsertionMode() {
      for (let e10 = this.openElements.stackTop; e10 >= 0; e10--) switch (0 === e10 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e10]) {
        case f.TR:
          this.insertionMode = g.IN_ROW;
          return;
        case f.TBODY:
        case f.THEAD:
        case f.TFOOT:
          this.insertionMode = g.IN_TABLE_BODY;
          return;
        case f.CAPTION:
          this.insertionMode = g.IN_CAPTION;
          return;
        case f.COLGROUP:
          this.insertionMode = g.IN_COLUMN_GROUP;
          return;
        case f.TABLE:
          this.insertionMode = g.IN_TABLE;
          return;
        case f.BODY:
          this.insertionMode = g.IN_BODY;
          return;
        case f.FRAMESET:
          this.insertionMode = g.IN_FRAMESET;
          return;
        case f.SELECT:
          return void this._resetInsertionModeForSelect(e10);
        case f.TEMPLATE:
          this.insertionMode = this.tmplInsertionModeStack[0];
          return;
        case f.HTML:
          this.insertionMode = this.headElement ? g.AFTER_HEAD : g.BEFORE_HEAD;
          return;
        case f.TD:
        case f.TH:
          if (e10 > 0) {
            this.insertionMode = g.IN_CELL;
            return;
          }
          break;
        case f.HEAD:
          if (e10 > 0) {
            this.insertionMode = g.IN_HEAD;
            return;
          }
      }
      this.insertionMode = g.IN_BODY;
    }
    _resetInsertionModeForSelect(e10) {
      if (e10 > 0) for (let t10 = e10 - 1; t10 > 0; t10--) {
        let e11 = this.openElements.tagIDs[t10];
        if (e11 === f.TEMPLATE) break;
        if (e11 === f.TABLE) {
          this.insertionMode = g.IN_SELECT_IN_TABLE;
          return;
        }
      }
      this.insertionMode = g.IN_SELECT;
    }
    _isElementCausesFosterParenting(e10) {
      return tM.has(e10);
    }
    _shouldFosterParentOnInsertion() {
      return this.fosterParentingEnabled && this._isElementCausesFosterParenting(this.openElements.currentTagId);
    }
    _findFosterParentingLocation() {
      for (let e10 = this.openElements.stackTop; e10 >= 0; e10--) {
        let t10 = this.openElements.items[e10];
        switch (this.openElements.tagIDs[e10]) {
          case f.TEMPLATE:
            if (this.treeAdapter.getNamespaceURI(t10) === d.HTML) return { parent: this.treeAdapter.getTemplateContent(t10), beforeElement: null };
            break;
          case f.TABLE: {
            let n10 = this.treeAdapter.getParentNode(t10);
            if (n10) return { parent: n10, beforeElement: t10 };
            return { parent: this.openElements.items[e10 - 1], beforeElement: null };
          }
        }
      }
      return { parent: this.openElements.items[0], beforeElement: null };
    }
    _fosterParentElement(e10) {
      let t10 = this._findFosterParentingLocation();
      t10.beforeElement ? this.treeAdapter.insertBefore(t10.parent, e10, t10.beforeElement) : this.treeAdapter.appendChild(t10.parent, e10);
    }
    _isSpecialElement(e10, t10) {
      return e2[this.treeAdapter.getNamespaceURI(e10)].has(t10);
    }
    onCharacter(e10) {
      if (this.skipNextNewLine = false, this.tokenizer.inForeignNode) {
        var t10, n10;
        return void (t10 = this, n10 = e10, t10._insertCharacters(n10), t10.framesetOk = false);
      }
      switch (this.insertionMode) {
        case g.INITIAL:
          tU(this, e10);
          break;
        case g.BEFORE_HTML:
          tG(this, e10);
          break;
        case g.BEFORE_HEAD:
          tj(this, e10);
          break;
        case g.IN_HEAD:
          tq(this, e10);
          break;
        case g.IN_HEAD_NO_SCRIPT:
          tV(this, e10);
          break;
        case g.AFTER_HEAD:
          tW(this, e10);
          break;
        case g.IN_BODY:
        case g.IN_CAPTION:
        case g.IN_CELL:
        case g.IN_TEMPLATE:
          tK(this, e10);
          break;
        case g.TEXT:
        case g.IN_SELECT:
        case g.IN_SELECT_IN_TABLE:
          this._insertCharacters(e10);
          break;
        case g.IN_TABLE:
        case g.IN_TABLE_BODY:
        case g.IN_ROW:
          t8(this, e10);
          break;
        case g.IN_TABLE_TEXT:
          ne(this, e10);
          break;
        case g.IN_COLUMN_GROUP:
          na(this, e10);
          break;
        case g.AFTER_BODY:
          np(this, e10);
          break;
        case g.AFTER_AFTER_BODY:
          nm(this, e10);
      }
    }
    onNullCharacter(e10) {
      if (this.skipNextNewLine = false, this.tokenizer.inForeignNode) {
        var t10, n10;
        return void (t10 = this, (n10 = e10).chars = "\uFFFD", t10._insertCharacters(n10));
      }
      switch (this.insertionMode) {
        case g.INITIAL:
          tU(this, e10);
          break;
        case g.BEFORE_HTML:
          tG(this, e10);
          break;
        case g.BEFORE_HEAD:
          tj(this, e10);
          break;
        case g.IN_HEAD:
          tq(this, e10);
          break;
        case g.IN_HEAD_NO_SCRIPT:
          tV(this, e10);
          break;
        case g.AFTER_HEAD:
          tW(this, e10);
          break;
        case g.TEXT:
          this._insertCharacters(e10);
          break;
        case g.IN_TABLE:
        case g.IN_TABLE_BODY:
        case g.IN_ROW:
          t8(this, e10);
          break;
        case g.IN_COLUMN_GROUP:
          na(this, e10);
          break;
        case g.AFTER_BODY:
          np(this, e10);
          break;
        case g.AFTER_AFTER_BODY:
          nm(this, e10);
      }
    }
    onComment(e10) {
      var t10, n10, r10, a10;
      if (this.skipNextNewLine = false, this.currentNotInHTML) return void tB(this, e10);
      switch (this.insertionMode) {
        case g.INITIAL:
        case g.BEFORE_HTML:
        case g.BEFORE_HEAD:
        case g.IN_HEAD:
        case g.IN_HEAD_NO_SCRIPT:
        case g.AFTER_HEAD:
        case g.IN_BODY:
        case g.IN_TABLE:
        case g.IN_CAPTION:
        case g.IN_COLUMN_GROUP:
        case g.IN_TABLE_BODY:
        case g.IN_ROW:
        case g.IN_CELL:
        case g.IN_SELECT:
        case g.IN_SELECT_IN_TABLE:
        case g.IN_TEMPLATE:
        case g.IN_FRAMESET:
        case g.AFTER_FRAMESET:
          tB(this, e10);
          break;
        case g.IN_TABLE_TEXT:
          nt(this, e10);
          break;
        case g.AFTER_BODY:
          t10 = this, n10 = e10, t10._appendCommentNode(n10, t10.openElements.items[0]);
          break;
        case g.AFTER_AFTER_BODY:
        case g.AFTER_AFTER_FRAMESET:
          r10 = this, a10 = e10, r10._appendCommentNode(a10, r10.document);
      }
    }
    onDoctype(e10) {
      switch (this.skipNextNewLine = false, this.insertionMode) {
        case g.INITIAL:
          !(function(e11, t10) {
            e11._setDocumentType(t10);
            let n10 = t10.forceQuirks ? p.QUIRKS : (function(e12) {
              if (e12.name !== tg) return p.QUIRKS;
              let { systemId: t11 } = e12;
              if (t11 && "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd" === t11.toLowerCase()) return p.QUIRKS;
              let { publicId: n11 } = e12;
              if (null !== n11) {
                if (n11 = n11.toLowerCase(), tb.has(n11)) return p.QUIRKS;
                let e13 = null === t11 ? t_ : tA;
                if (tC(n11, e13)) return p.QUIRKS;
                if (tC(n11, e13 = null === t11 ? tk : tN)) return p.LIMITED_QUIRKS;
              }
              return p.NO_QUIRKS;
            })(t10);
            (t10.name !== tg || null !== t10.publicId || null !== t10.systemId && "about:legacy-compat" !== t10.systemId) && e11._err(t10, a.nonConformingDoctype), e11.treeAdapter.setDocumentMode(e11.document, n10), e11.insertionMode = g.BEFORE_HTML;
          })(this, e10);
          break;
        case g.BEFORE_HEAD:
        case g.IN_HEAD:
        case g.IN_HEAD_NO_SCRIPT:
        case g.AFTER_HEAD:
          this._err(e10, a.misplacedDoctype);
          break;
        case g.IN_TABLE_TEXT:
          nt(this, e10);
      }
    }
    onStartTag(e10) {
      this.skipNextNewLine = false, this.currentToken = e10, this._processStartTag(e10), e10.selfClosing && !e10.ackSelfClosing && this._err(e10, a.nonVoidHtmlElementStartTagWithTrailingSolidus);
    }
    _processStartTag(e10) {
      this.shouldProcessStartTagTokenInForeignContent(e10) ? (function(e11, t10) {
        if ((function(e12) {
          let t11 = e12.tagID;
          return t11 === f.FONT && e12.attrs.some(({ name: e13 }) => e13 === h.COLOR || e13 === h.SIZE || e13 === h.FACE) || tR.has(t11);
        })(t10)) nf(e11), e11._startTagOutsideForeignContent(t10);
        else {
          let n10 = e11._getAdjustedCurrentElement(), r10 = e11.treeAdapter.getNamespaceURI(n10);
          if (r10 === d.MATHML) tx(t10);
          else if (r10 === d.SVG) {
            let e12 = tD.get(t10.tagName);
            null != e12 && (t10.tagName = e12, t10.tagID = e1(t10.tagName)), tO(t10);
          }
          tL(t10), t10.selfClosing ? e11._appendElement(t10, r10) : e11._insertElement(t10, r10), t10.ackSelfClosing = true;
        }
      })(this, e10) : this._startTagOutsideForeignContent(e10);
    }
    _startTagOutsideForeignContent(e10) {
      switch (this.insertionMode) {
        case g.INITIAL:
          tU(this, e10);
          break;
        case g.BEFORE_HTML:
          t10 = this, (n10 = e10).tagID === f.HTML ? (t10._insertElement(n10, d.HTML), t10.insertionMode = g.BEFORE_HEAD) : tG(t10, n10);
          break;
        case g.BEFORE_HEAD:
          var t10, n10, r10, i10, s10, o10, l10 = this, c4 = e10;
          switch (c4.tagID) {
            case f.HTML:
              t0(l10, c4);
              break;
            case f.HEAD:
              l10._insertElement(c4, d.HTML), l10.headElement = l10.openElements.current, l10.insertionMode = g.IN_HEAD;
              break;
            default:
              tj(l10, c4);
          }
          break;
        case g.IN_HEAD:
          tz(this, e10);
          break;
        case g.IN_HEAD_NO_SCRIPT:
          var u2 = this, h2 = e10;
          switch (h2.tagID) {
            case f.HTML:
              t0(u2, h2);
              break;
            case f.BASEFONT:
            case f.BGSOUND:
            case f.HEAD:
            case f.LINK:
            case f.META:
            case f.NOFRAMES:
            case f.STYLE:
              tz(u2, h2);
              break;
            case f.NOSCRIPT:
              u2._err(h2, a.nestedNoscriptInHead);
              break;
            default:
              tV(u2, h2);
          }
          break;
        case g.AFTER_HEAD:
          var p2 = this, m2 = e10;
          switch (m2.tagID) {
            case f.HTML:
              t0(p2, m2);
              break;
            case f.BODY:
              p2._insertElement(m2, d.HTML), p2.framesetOk = false, p2.insertionMode = g.IN_BODY;
              break;
            case f.FRAMESET:
              p2._insertElement(m2, d.HTML), p2.insertionMode = g.IN_FRAMESET;
              break;
            case f.BASE:
            case f.BASEFONT:
            case f.BGSOUND:
            case f.LINK:
            case f.META:
            case f.NOFRAMES:
            case f.SCRIPT:
            case f.STYLE:
            case f.TEMPLATE:
            case f.TITLE:
              p2._err(m2, a.abandonedHeadElementChild), p2.openElements.push(p2.headElement, f.HEAD), tz(p2, m2), p2.openElements.remove(p2.headElement);
              break;
            case f.HEAD:
              p2._err(m2, a.misplacedStartTagForHeadElement);
              break;
            default:
              tW(p2, m2);
          }
          break;
        case g.IN_BODY:
          t0(this, e10);
          break;
        case g.IN_TABLE:
          t9(this, e10);
          break;
        case g.IN_TABLE_TEXT:
          nt(this, e10);
          break;
        case g.IN_CAPTION:
          var E2 = this, T2 = e10;
          let A2 = T2.tagID;
          nn.has(A2) ? E2.openElements.hasInTableScope(f.CAPTION) && (E2.openElements.generateImpliedEndTags(), E2.openElements.popUntilTagNamePopped(f.CAPTION), E2.activeFormattingElements.clearToLastMarker(), E2.insertionMode = g.IN_TABLE, t9(E2, T2)) : t0(E2, T2);
          break;
        case g.IN_COLUMN_GROUP:
          nr(this, e10);
          break;
        case g.IN_TABLE_BODY:
          ni(this, e10);
          break;
        case g.IN_ROW:
          no(this, e10);
          break;
        case g.IN_CELL:
          var _2 = this, b2 = e10;
          let k2 = b2.tagID;
          nn.has(k2) ? (_2.openElements.hasInTableScope(f.TD) || _2.openElements.hasInTableScope(f.TH)) && (_2._closeTableCell(), no(_2, b2)) : t0(_2, b2);
          break;
        case g.IN_SELECT:
          nc(this, e10);
          break;
        case g.IN_SELECT_IN_TABLE:
          var N2 = this, C2 = e10;
          let S2 = C2.tagID;
          S2 === f.CAPTION || S2 === f.TABLE || S2 === f.TBODY || S2 === f.TFOOT || S2 === f.THEAD || S2 === f.TR || S2 === f.TD || S2 === f.TH ? (N2.openElements.popUntilTagNamePopped(f.SELECT), N2._resetInsertionMode(), N2._processStartTag(C2)) : nc(N2, C2);
          break;
        case g.IN_TEMPLATE:
          var I2 = this, y2 = e10;
          switch (y2.tagID) {
            case f.BASE:
            case f.BASEFONT:
            case f.BGSOUND:
            case f.LINK:
            case f.META:
            case f.NOFRAMES:
            case f.SCRIPT:
            case f.STYLE:
            case f.TEMPLATE:
            case f.TITLE:
              tz(I2, y2);
              break;
            case f.CAPTION:
            case f.COLGROUP:
            case f.TBODY:
            case f.TFOOT:
            case f.THEAD:
              I2.tmplInsertionModeStack[0] = g.IN_TABLE, I2.insertionMode = g.IN_TABLE, t9(I2, y2);
              break;
            case f.COL:
              I2.tmplInsertionModeStack[0] = g.IN_COLUMN_GROUP, I2.insertionMode = g.IN_COLUMN_GROUP, nr(I2, y2);
              break;
            case f.TR:
              I2.tmplInsertionModeStack[0] = g.IN_TABLE_BODY, I2.insertionMode = g.IN_TABLE_BODY, ni(I2, y2);
              break;
            case f.TD:
            case f.TH:
              I2.tmplInsertionModeStack[0] = g.IN_ROW, I2.insertionMode = g.IN_ROW, no(I2, y2);
              break;
            default:
              I2.tmplInsertionModeStack[0] = g.IN_BODY, I2.insertionMode = g.IN_BODY, t0(I2, y2);
          }
          break;
        case g.AFTER_BODY:
          r10 = this, (i10 = e10).tagID === f.HTML ? t0(r10, i10) : np(r10, i10);
          break;
        case g.IN_FRAMESET:
          var D2 = this, R2 = e10;
          switch (R2.tagID) {
            case f.HTML:
              t0(D2, R2);
              break;
            case f.FRAMESET:
              D2._insertElement(R2, d.HTML);
              break;
            case f.FRAME:
              D2._appendElement(R2, d.HTML), R2.ackSelfClosing = true;
              break;
            case f.NOFRAMES:
              tz(D2, R2);
          }
          break;
        case g.AFTER_FRAMESET:
          var x2 = this, O2 = e10;
          switch (O2.tagID) {
            case f.HTML:
              t0(x2, O2);
              break;
            case f.NOFRAMES:
              tz(x2, O2);
          }
          break;
        case g.AFTER_AFTER_BODY:
          s10 = this, (o10 = e10).tagID === f.HTML ? t0(s10, o10) : nm(s10, o10);
          break;
        case g.AFTER_AFTER_FRAMESET:
          var L2 = this, v2 = e10;
          switch (v2.tagID) {
            case f.HTML:
              t0(L2, v2);
              break;
            case f.NOFRAMES:
              tz(L2, v2);
          }
      }
    }
    onEndTag(e10) {
      this.skipNextNewLine = false, this.currentToken = e10, this.currentNotInHTML ? (function(e11, t10) {
        if (t10.tagID === f.P || t10.tagID === f.BR) {
          nf(e11), e11._endTagOutsideForeignContent(t10);
          return;
        }
        for (let n10 = e11.openElements.stackTop; n10 > 0; n10--) {
          let r10 = e11.openElements.items[n10];
          if (e11.treeAdapter.getNamespaceURI(r10) === d.HTML) {
            e11._endTagOutsideForeignContent(t10);
            break;
          }
          let a10 = e11.treeAdapter.getTagName(r10);
          if (a10.toLowerCase() === t10.tagName) {
            t10.tagName = a10, e11.openElements.shortenToLength(n10);
            break;
          }
        }
      })(this, e10) : this._endTagOutsideForeignContent(e10);
    }
    _endTagOutsideForeignContent(e10) {
      switch (this.insertionMode) {
        case g.INITIAL:
          tU(this, e10);
          break;
        case g.BEFORE_HTML:
          var t10, n10, r10, i10, s10, o10, l10 = this, c4 = e10;
          let u2 = c4.tagID;
          (u2 === f.HTML || u2 === f.HEAD || u2 === f.BODY || u2 === f.BR) && tG(l10, c4);
          break;
        case g.BEFORE_HEAD:
          var d2 = this, h2 = e10;
          let p2 = h2.tagID;
          p2 === f.HEAD || p2 === f.BODY || p2 === f.HTML || p2 === f.BR ? tj(d2, h2) : d2._err(h2, a.endTagWithoutMatchingOpenElement);
          break;
        case g.IN_HEAD:
          var m2 = this, E2 = e10;
          switch (E2.tagID) {
            case f.HEAD:
              m2.openElements.pop(), m2.insertionMode = g.AFTER_HEAD;
              break;
            case f.BODY:
            case f.BR:
            case f.HTML:
              tq(m2, E2);
              break;
            case f.TEMPLATE:
              tY(m2, E2);
              break;
            default:
              m2._err(E2, a.endTagWithoutMatchingOpenElement);
          }
          break;
        case g.IN_HEAD_NO_SCRIPT:
          var T2 = this, A2 = e10;
          switch (A2.tagID) {
            case f.NOSCRIPT:
              T2.openElements.pop(), T2.insertionMode = g.IN_HEAD;
              break;
            case f.BR:
              tV(T2, A2);
              break;
            default:
              T2._err(A2, a.endTagWithoutMatchingOpenElement);
          }
          break;
        case g.AFTER_HEAD:
          var _2 = this, b2 = e10;
          switch (b2.tagID) {
            case f.BODY:
            case f.HTML:
            case f.BR:
              tW(_2, b2);
              break;
            case f.TEMPLATE:
              tY(_2, b2);
              break;
            default:
              _2._err(b2, a.endTagWithoutMatchingOpenElement);
          }
          break;
        case g.IN_BODY:
          t3(this, e10);
          break;
        case g.TEXT:
          t10 = this, e10.tagID === f.SCRIPT && (null == (n10 = t10.scriptHandler) || n10.call(t10, t10.openElements.current)), t10.openElements.pop(), t10.insertionMode = t10.originalInsertionMode;
          break;
        case g.IN_TABLE:
          t4(this, e10);
          break;
        case g.IN_TABLE_TEXT:
          nt(this, e10);
          break;
        case g.IN_CAPTION:
          var k2 = this, N2 = e10;
          let C2 = N2.tagID;
          switch (C2) {
            case f.CAPTION:
            case f.TABLE:
              k2.openElements.hasInTableScope(f.CAPTION) && (k2.openElements.generateImpliedEndTags(), k2.openElements.popUntilTagNamePopped(f.CAPTION), k2.activeFormattingElements.clearToLastMarker(), k2.insertionMode = g.IN_TABLE, C2 === f.TABLE && t4(k2, N2));
              break;
            case f.BODY:
            case f.COL:
            case f.COLGROUP:
            case f.HTML:
            case f.TBODY:
            case f.TD:
            case f.TFOOT:
            case f.TH:
            case f.THEAD:
            case f.TR:
              break;
            default:
              t3(k2, N2);
          }
          break;
        case g.IN_COLUMN_GROUP:
          var S2 = this, I2 = e10;
          switch (I2.tagID) {
            case f.COLGROUP:
              S2.openElements.currentTagId === f.COLGROUP && (S2.openElements.pop(), S2.insertionMode = g.IN_TABLE);
              break;
            case f.TEMPLATE:
              tY(S2, I2);
              break;
            case f.COL:
              break;
            default:
              na(S2, I2);
          }
          break;
        case g.IN_TABLE_BODY:
          ns(this, e10);
          break;
        case g.IN_ROW:
          nl(this, e10);
          break;
        case g.IN_CELL:
          var y2 = this, D2 = e10;
          let R2 = D2.tagID;
          switch (R2) {
            case f.TD:
            case f.TH:
              y2.openElements.hasInTableScope(R2) && (y2.openElements.generateImpliedEndTags(), y2.openElements.popUntilTagNamePopped(R2), y2.activeFormattingElements.clearToLastMarker(), y2.insertionMode = g.IN_ROW);
              break;
            case f.TABLE:
            case f.TBODY:
            case f.TFOOT:
            case f.THEAD:
            case f.TR:
              y2.openElements.hasInTableScope(R2) && (y2._closeTableCell(), nl(y2, D2));
              break;
            case f.BODY:
            case f.CAPTION:
            case f.COL:
            case f.COLGROUP:
            case f.HTML:
              break;
            default:
              t3(y2, D2);
          }
          break;
        case g.IN_SELECT:
          nu(this, e10);
          break;
        case g.IN_SELECT_IN_TABLE:
          var x2 = this, O2 = e10;
          let L2 = O2.tagID;
          L2 === f.CAPTION || L2 === f.TABLE || L2 === f.TBODY || L2 === f.TFOOT || L2 === f.THEAD || L2 === f.TR || L2 === f.TD || L2 === f.TH ? x2.openElements.hasInTableScope(L2) && (x2.openElements.popUntilTagNamePopped(f.SELECT), x2._resetInsertionMode(), x2.onEndTag(O2)) : nu(x2, O2);
          break;
        case g.IN_TEMPLATE:
          r10 = this, (i10 = e10).tagID === f.TEMPLATE && tY(r10, i10);
          break;
        case g.AFTER_BODY:
          nh(this, e10);
          break;
        case g.IN_FRAMESET:
          s10 = this, e10.tagID === f.FRAMESET && !s10.openElements.isRootHtmlElementCurrent() && (s10.openElements.pop(), s10.fragmentContext || s10.openElements.currentTagId === f.FRAMESET || (s10.insertionMode = g.AFTER_FRAMESET));
          break;
        case g.AFTER_FRAMESET:
          o10 = this, e10.tagID === f.HTML && (o10.insertionMode = g.AFTER_AFTER_FRAMESET);
          break;
        case g.AFTER_AFTER_BODY:
          nm(this, e10);
      }
    }
    onEof(e10) {
      switch (this.insertionMode) {
        case g.INITIAL:
          tU(this, e10);
          break;
        case g.BEFORE_HTML:
          tG(this, e10);
          break;
        case g.BEFORE_HEAD:
          tj(this, e10);
          break;
        case g.IN_HEAD:
          tq(this, e10);
          break;
        case g.IN_HEAD_NO_SCRIPT:
          tV(this, e10);
          break;
        case g.AFTER_HEAD:
          tW(this, e10);
          break;
        case g.IN_BODY:
        case g.IN_TABLE:
        case g.IN_CAPTION:
        case g.IN_COLUMN_GROUP:
        case g.IN_TABLE_BODY:
        case g.IN_ROW:
        case g.IN_CELL:
        case g.IN_SELECT:
        case g.IN_SELECT_IN_TABLE:
          t5(this, e10);
          break;
        case g.TEXT:
          var t10, n10;
          t10 = this, n10 = e10, t10._err(n10, a.eofInElementThatCanContainOnlyText), t10.openElements.pop(), t10.insertionMode = t10.originalInsertionMode, t10.onEof(n10);
          break;
        case g.IN_TABLE_TEXT:
          nt(this, e10);
          break;
        case g.IN_TEMPLATE:
          nd(this, e10);
          break;
        case g.AFTER_BODY:
        case g.IN_FRAMESET:
        case g.AFTER_FRAMESET:
        case g.AFTER_AFTER_BODY:
        case g.AFTER_AFTER_FRAMESET:
          tH(this, e10);
      }
    }
    onWhitespaceCharacter(e10) {
      if (this.skipNextNewLine && (this.skipNextNewLine = false, e10.chars.charCodeAt(0) === r.LINE_FEED)) {
        if (1 === e10.chars.length) return;
        e10.chars = e10.chars.substr(1);
      }
      if (this.tokenizer.inForeignNode) return void this._insertCharacters(e10);
      switch (this.insertionMode) {
        case g.IN_HEAD:
        case g.IN_HEAD_NO_SCRIPT:
        case g.AFTER_HEAD:
        case g.TEXT:
        case g.IN_COLUMN_GROUP:
        case g.IN_SELECT:
        case g.IN_SELECT_IN_TABLE:
        case g.IN_FRAMESET:
        case g.AFTER_FRAMESET:
          this._insertCharacters(e10);
          break;
        case g.IN_BODY:
        case g.IN_CAPTION:
        case g.IN_CELL:
        case g.IN_TEMPLATE:
        case g.AFTER_BODY:
        case g.AFTER_AFTER_BODY:
        case g.AFTER_AFTER_FRAMESET:
          tX(this, e10);
          break;
        case g.IN_TABLE:
        case g.IN_TABLE_BODY:
        case g.IN_ROW:
          t8(this, e10);
          break;
        case g.IN_TABLE_TEXT:
          t7(this, e10);
      }
    }
  }
  function tF(e10, t10) {
    for (let n10 = 0; n10 < 8; n10++) {
      let n11 = (function(e11, t11) {
        let n12 = e11.activeFormattingElements.getElementEntryInScopeWithTagName(t11.tagName);
        return n12 ? e11.openElements.contains(n12.element) ? e11.openElements.hasInScope(t11.tagID) || (n12 = null) : (e11.activeFormattingElements.removeEntry(n12), n12 = null) : t2(e11, t11), n12;
      })(e10, t10);
      if (!n11) break;
      let r10 = (function(e11, t11) {
        let n12 = null, r11 = e11.openElements.stackTop;
        for (; r11 >= 0; r11--) {
          let a11 = e11.openElements.items[r11];
          if (a11 === t11.element) break;
          e11._isSpecialElement(a11, e11.openElements.tagIDs[r11]) && (n12 = a11);
        }
        return n12 || (e11.openElements.shortenToLength(r11 < 0 ? 0 : r11), e11.activeFormattingElements.removeEntry(t11)), n12;
      })(e10, n11);
      if (!r10) break;
      e10.activeFormattingElements.bookmark = n11;
      let a10 = (function(e11, t11, n12) {
        let r11 = t11, a11 = e11.openElements.getCommonAncestor(t11);
        for (let i11 = 0, s11 = a11; s11 !== n12; i11++, s11 = a11) {
          a11 = e11.openElements.getCommonAncestor(s11);
          let n13 = e11.activeFormattingElements.getElementEntry(s11), o11 = n13 && i11 >= 3;
          !n13 || o11 ? (o11 && e11.activeFormattingElements.removeEntry(n13), e11.openElements.remove(s11)) : (s11 = (function(e12, t12) {
            let n14 = e12.treeAdapter.getNamespaceURI(t12.element), r12 = e12.treeAdapter.createElement(t12.token.tagName, n14, t12.token.attrs);
            return e12.openElements.replace(t12.element, r12), t12.element = r12, r12;
          })(e11, n13), r11 === t11 && (e11.activeFormattingElements.bookmark = n13), e11.treeAdapter.detachNode(r11), e11.treeAdapter.appendChild(s11, r11), r11 = s11);
        }
        return r11;
      })(e10, r10, n11.element), i10 = e10.openElements.getCommonAncestor(n11.element);
      e10.treeAdapter.detachNode(a10), i10 && (function(e11, t11, n12) {
        let r11 = e1(e11.treeAdapter.getTagName(t11));
        if (e11._isElementCausesFosterParenting(r11)) e11._fosterParentElement(n12);
        else {
          let a11 = e11.treeAdapter.getNamespaceURI(t11);
          r11 === f.TEMPLATE && a11 === d.HTML && (t11 = e11.treeAdapter.getTemplateContent(t11)), e11.treeAdapter.appendChild(t11, n12);
        }
      })(e10, i10, a10);
      let s10 = e10.treeAdapter.getNamespaceURI(n11.element), { token: o10 } = n11, l10 = e10.treeAdapter.createElement(o10.tagName, s10, o10.attrs);
      e10._adoptNodes(r10, l10), e10.treeAdapter.appendChild(r10, l10), e10.activeFormattingElements.insertElementAfterBookmark(l10, o10), e10.activeFormattingElements.removeEntry(n11), e10.openElements.remove(n11.element), e10.openElements.insertAfter(r10, l10, o10.tagID);
    }
  }
  function tB(e10, t10) {
    e10._appendCommentNode(t10, e10.openElements.currentTmplContentOrNode);
  }
  function tH(e10, t10) {
    if (e10.stopped = true, t10.location) {
      let n10 = 2 * !e10.fragmentContext;
      for (let r10 = e10.openElements.stackTop; r10 >= n10; r10--) e10._setEndLocation(e10.openElements.items[r10], t10);
      if (!e10.fragmentContext && e10.openElements.stackTop >= 0) {
        let n11 = e10.openElements.items[0], r10 = e10.treeAdapter.getNodeSourceCodeLocation(n11);
        if (r10 && !r10.endTag && (e10._setEndLocation(n11, t10), e10.openElements.stackTop >= 1)) {
          let n12 = e10.openElements.items[1], r11 = e10.treeAdapter.getNodeSourceCodeLocation(n12);
          r11 && !r11.endTag && e10._setEndLocation(n12, t10);
        }
      }
    }
  }
  function tU(e10, t10) {
    e10._err(t10, a.missingDoctype, true), e10.treeAdapter.setDocumentMode(e10.document, p.QUIRKS), e10.insertionMode = g.BEFORE_HTML, e10._processToken(t10);
  }
  function tG(e10, t10) {
    e10._insertFakeRootElement(), e10.insertionMode = g.BEFORE_HEAD, e10._processToken(t10);
  }
  function tj(e10, t10) {
    e10._insertFakeElement(m.HEAD, f.HEAD), e10.headElement = e10.openElements.current, e10.insertionMode = g.IN_HEAD, e10._processToken(t10);
  }
  function tz(e10, t10) {
    switch (t10.tagID) {
      case f.HTML:
        t0(e10, t10);
        break;
      case f.BASE:
      case f.BASEFONT:
      case f.BGSOUND:
      case f.LINK:
      case f.META:
        e10._appendElement(t10, d.HTML), t10.ackSelfClosing = true;
        break;
      case f.TITLE:
        e10._switchToTextParsing(t10, e8.RCDATA);
        break;
      case f.NOSCRIPT:
        e10.options.scriptingEnabled ? e10._switchToTextParsing(t10, e8.RAWTEXT) : (e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_HEAD_NO_SCRIPT);
        break;
      case f.NOFRAMES:
      case f.STYLE:
        e10._switchToTextParsing(t10, e8.RAWTEXT);
        break;
      case f.SCRIPT:
        e10._switchToTextParsing(t10, e8.SCRIPT_DATA);
        break;
      case f.TEMPLATE:
        e10._insertTemplate(t10), e10.activeFormattingElements.insertMarker(), e10.framesetOk = false, e10.insertionMode = g.IN_TEMPLATE, e10.tmplInsertionModeStack.unshift(g.IN_TEMPLATE);
        break;
      case f.HEAD:
        e10._err(t10, a.misplacedStartTagForHeadElement);
        break;
      default:
        tq(e10, t10);
    }
  }
  function tY(e10, t10) {
    e10.openElements.tmplCount > 0 ? (e10.openElements.generateImpliedEndTagsThoroughly(), e10.openElements.currentTagId !== f.TEMPLATE && e10._err(t10, a.closingOfElementWithOpenChildElements), e10.openElements.popUntilTagNamePopped(f.TEMPLATE), e10.activeFormattingElements.clearToLastMarker(), e10.tmplInsertionModeStack.shift(), e10._resetInsertionMode()) : e10._err(t10, a.endTagWithoutMatchingOpenElement);
  }
  function tq(e10, t10) {
    e10.openElements.pop(), e10.insertionMode = g.AFTER_HEAD, e10._processToken(t10);
  }
  function tV(e10, t10) {
    let n10 = t10.type === i.EOF ? a.openElementsLeftAfterEof : a.disallowedContentInNoscriptInHead;
    e10._err(t10, n10), e10.openElements.pop(), e10.insertionMode = g.IN_HEAD, e10._processToken(t10);
  }
  function tW(e10, t10) {
    e10._insertFakeElement(m.BODY, f.BODY), e10.insertionMode = g.IN_BODY, tQ(e10, t10);
  }
  function tQ(e10, t10) {
    switch (t10.type) {
      case i.CHARACTER:
        tK(e10, t10);
        break;
      case i.WHITESPACE_CHARACTER:
        tX(e10, t10);
        break;
      case i.COMMENT:
        tB(e10, t10);
        break;
      case i.START_TAG:
        t0(e10, t10);
        break;
      case i.END_TAG:
        t3(e10, t10);
        break;
      case i.EOF:
        t5(e10, t10);
    }
  }
  function tX(e10, t10) {
    e10._reconstructActiveFormattingElements(), e10._insertCharacters(t10);
  }
  function tK(e10, t10) {
    e10._reconstructActiveFormattingElements(), e10._insertCharacters(t10), e10.framesetOk = false;
  }
  function t$(e10, t10) {
    e10._reconstructActiveFormattingElements(), e10._appendElement(t10, d.HTML), e10.framesetOk = false, t10.ackSelfClosing = true;
  }
  function tJ(e10) {
    let t10 = eY(e10, h.TYPE);
    return null != t10 && "hidden" === t10.toLowerCase();
  }
  function tZ(e10, t10) {
    e10._switchToTextParsing(t10, e8.RAWTEXT);
  }
  function t1(e10, t10) {
    e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML);
  }
  function t0(e10, t10) {
    switch (t10.tagID) {
      case f.I:
      case f.S:
      case f.B:
      case f.U:
      case f.EM:
      case f.TT:
      case f.BIG:
      case f.CODE:
      case f.FONT:
      case f.SMALL:
      case f.STRIKE:
      case f.STRONG:
        e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML), e10.activeFormattingElements.pushElement(e10.openElements.current, t10);
        break;
      case f.A:
        let n10 = e10.activeFormattingElements.getElementEntryInScopeWithTagName(m.A);
        n10 && (tF(e10, t10), e10.openElements.remove(n10.element), e10.activeFormattingElements.removeEntry(n10)), e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML), e10.activeFormattingElements.pushElement(e10.openElements.current, t10);
        break;
      case f.H1:
      case f.H2:
      case f.H3:
      case f.H4:
      case f.H5:
      case f.H6:
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e3(e10.openElements.currentTagId) && e10.openElements.pop(), e10._insertElement(t10, d.HTML);
        break;
      case f.P:
      case f.DL:
      case f.OL:
      case f.UL:
      case f.DIV:
      case f.DIR:
      case f.NAV:
      case f.MAIN:
      case f.MENU:
      case f.ASIDE:
      case f.CENTER:
      case f.FIGURE:
      case f.FOOTER:
      case f.HEADER:
      case f.HGROUP:
      case f.DIALOG:
      case f.DETAILS:
      case f.ADDRESS:
      case f.ARTICLE:
      case f.SECTION:
      case f.SUMMARY:
      case f.FIELDSET:
      case f.BLOCKQUOTE:
      case f.FIGCAPTION:
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._insertElement(t10, d.HTML);
        break;
      case f.LI:
      case f.DD:
      case f.DT:
        e10.framesetOk = false;
        let r10 = t10.tagID;
        for (let t11 = e10.openElements.stackTop; t11 >= 0; t11--) {
          let n11 = e10.openElements.tagIDs[t11];
          if (r10 === f.LI && n11 === f.LI || (r10 === f.DD || r10 === f.DT) && (n11 === f.DD || n11 === f.DT)) {
            e10.openElements.generateImpliedEndTagsWithExclusion(n11), e10.openElements.popUntilTagNamePopped(n11);
            break;
          }
          if (n11 !== f.ADDRESS && n11 !== f.DIV && n11 !== f.P && e10._isSpecialElement(e10.openElements.items[t11], n11)) break;
        }
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._insertElement(t10, d.HTML);
        break;
      case f.BR:
      case f.IMG:
      case f.WBR:
      case f.AREA:
      case f.EMBED:
      case f.KEYGEN:
        t$(e10, t10);
        break;
      case f.HR:
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._appendElement(t10, d.HTML), e10.framesetOk = false, t10.ackSelfClosing = true;
        break;
      case f.RB:
      case f.RTC:
        e10.openElements.hasInScope(f.RUBY) && e10.openElements.generateImpliedEndTags(), e10._insertElement(t10, d.HTML);
        break;
      case f.RT:
      case f.RP:
        e10.openElements.hasInScope(f.RUBY) && e10.openElements.generateImpliedEndTagsWithExclusion(f.RTC), e10._insertElement(t10, d.HTML);
        break;
      case f.PRE:
      case f.LISTING:
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._insertElement(t10, d.HTML), e10.skipNextNewLine = true, e10.framesetOk = false;
        break;
      case f.XMP:
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._reconstructActiveFormattingElements(), e10.framesetOk = false, e10._switchToTextParsing(t10, e8.RAWTEXT);
        break;
      case f.SVG:
        e10._reconstructActiveFormattingElements(), tO(t10), tL(t10), t10.selfClosing ? e10._appendElement(t10, d.SVG) : e10._insertElement(t10, d.SVG), t10.ackSelfClosing = true;
        break;
      case f.HTML:
        0 === e10.openElements.tmplCount && e10.treeAdapter.adoptAttributes(e10.openElements.items[0], t10.attrs);
        break;
      case f.BASE:
      case f.LINK:
      case f.META:
      case f.STYLE:
      case f.TITLE:
      case f.SCRIPT:
      case f.BGSOUND:
      case f.BASEFONT:
      case f.TEMPLATE:
        tz(e10, t10);
        break;
      case f.BODY:
        let a10 = e10.openElements.tryPeekProperlyNestedBodyElement();
        a10 && 0 === e10.openElements.tmplCount && (e10.framesetOk = false, e10.treeAdapter.adoptAttributes(a10, t10.attrs));
        break;
      case f.FORM:
        let i10 = e10.openElements.tmplCount > 0;
        (!e10.formElement || i10) && (e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._insertElement(t10, d.HTML), i10 || (e10.formElement = e10.openElements.current));
        break;
      case f.NOBR:
        e10._reconstructActiveFormattingElements(), e10.openElements.hasInScope(f.NOBR) && (tF(e10, t10), e10._reconstructActiveFormattingElements()), e10._insertElement(t10, d.HTML), e10.activeFormattingElements.pushElement(e10.openElements.current, t10);
        break;
      case f.MATH:
        e10._reconstructActiveFormattingElements(), tx(t10), tL(t10), t10.selfClosing ? e10._appendElement(t10, d.MATHML) : e10._insertElement(t10, d.MATHML), t10.ackSelfClosing = true;
        break;
      case f.TABLE:
        e10.treeAdapter.getDocumentMode(e10.document) !== p.QUIRKS && e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._insertElement(t10, d.HTML), e10.framesetOk = false, e10.insertionMode = g.IN_TABLE;
        break;
      case f.INPUT:
        e10._reconstructActiveFormattingElements(), e10._appendElement(t10, d.HTML), tJ(t10) || (e10.framesetOk = false), t10.ackSelfClosing = true;
        break;
      case f.PARAM:
      case f.TRACK:
      case f.SOURCE:
        e10._appendElement(t10, d.HTML), t10.ackSelfClosing = true;
        break;
      case f.IMAGE:
        t10.tagName = m.IMG, t10.tagID = f.IMG, t$(e10, t10);
        break;
      case f.BUTTON:
        e10.openElements.hasInScope(f.BUTTON) && (e10.openElements.generateImpliedEndTags(), e10.openElements.popUntilTagNamePopped(f.BUTTON)), e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML), e10.framesetOk = false;
        break;
      case f.APPLET:
      case f.OBJECT:
      case f.MARQUEE:
        e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML), e10.activeFormattingElements.insertMarker(), e10.framesetOk = false;
        break;
      case f.IFRAME:
        e10.framesetOk = false, e10._switchToTextParsing(t10, e8.RAWTEXT);
        break;
      case f.SELECT:
        e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML), e10.framesetOk = false, e10.insertionMode = e10.insertionMode === g.IN_TABLE || e10.insertionMode === g.IN_CAPTION || e10.insertionMode === g.IN_TABLE_BODY || e10.insertionMode === g.IN_ROW || e10.insertionMode === g.IN_CELL ? g.IN_SELECT_IN_TABLE : g.IN_SELECT;
        break;
      case f.OPTION:
      case f.OPTGROUP:
        e10.openElements.currentTagId === f.OPTION && e10.openElements.pop(), e10._reconstructActiveFormattingElements(), e10._insertElement(t10, d.HTML);
        break;
      case f.NOEMBED:
        tZ(e10, t10);
        break;
      case f.FRAMESET:
        let s10 = e10.openElements.tryPeekProperlyNestedBodyElement();
        e10.framesetOk && s10 && (e10.treeAdapter.detachNode(s10), e10.openElements.popAllUpToHtmlElement(), e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_FRAMESET);
        break;
      case f.TEXTAREA:
        e10._insertElement(t10, d.HTML), e10.skipNextNewLine = true, e10.tokenizer.state = e8.RCDATA, e10.originalInsertionMode = e10.insertionMode, e10.framesetOk = false, e10.insertionMode = g.TEXT;
        break;
      case f.NOSCRIPT:
        e10.options.scriptingEnabled ? tZ(e10, t10) : t1(e10, t10);
        break;
      case f.PLAINTEXT:
        e10.openElements.hasInButtonScope(f.P) && e10._closePElement(), e10._insertElement(t10, d.HTML), e10.tokenizer.state = e8.PLAINTEXT;
        break;
      case f.COL:
      case f.TH:
      case f.TD:
      case f.TR:
      case f.HEAD:
      case f.FRAME:
      case f.TBODY:
      case f.TFOOT:
      case f.THEAD:
      case f.CAPTION:
      case f.COLGROUP:
        break;
      default:
        t1(e10, t10);
    }
  }
  function t2(e10, t10) {
    let n10 = t10.tagName, r10 = t10.tagID;
    for (let t11 = e10.openElements.stackTop; t11 > 0; t11--) {
      let a10 = e10.openElements.items[t11], i10 = e10.openElements.tagIDs[t11];
      if (r10 === i10 && (r10 !== f.UNKNOWN || e10.treeAdapter.getTagName(a10) === n10)) {
        e10.openElements.generateImpliedEndTagsWithExclusion(r10), e10.openElements.stackTop >= t11 && e10.openElements.shortenToLength(t11);
        break;
      }
      if (e10._isSpecialElement(a10, i10)) break;
    }
  }
  function t3(e10, t10) {
    switch (t10.tagID) {
      case f.A:
      case f.B:
      case f.I:
      case f.S:
      case f.U:
      case f.EM:
      case f.TT:
      case f.BIG:
      case f.CODE:
      case f.FONT:
      case f.NOBR:
      case f.SMALL:
      case f.STRIKE:
      case f.STRONG:
        tF(e10, t10);
        break;
      case f.P:
        e10.openElements.hasInButtonScope(f.P) || e10._insertFakeElement(m.P, f.P), e10._closePElement();
        break;
      case f.DL:
      case f.UL:
      case f.OL:
      case f.DIR:
      case f.DIV:
      case f.NAV:
      case f.PRE:
      case f.MAIN:
      case f.MENU:
      case f.ASIDE:
      case f.BUTTON:
      case f.CENTER:
      case f.FIGURE:
      case f.FOOTER:
      case f.HEADER:
      case f.HGROUP:
      case f.DIALOG:
      case f.ADDRESS:
      case f.ARTICLE:
      case f.DETAILS:
      case f.SECTION:
      case f.SUMMARY:
      case f.LISTING:
      case f.FIELDSET:
      case f.BLOCKQUOTE:
      case f.FIGCAPTION:
        let n10 = t10.tagID;
        e10.openElements.hasInScope(n10) && (e10.openElements.generateImpliedEndTags(), e10.openElements.popUntilTagNamePopped(n10));
        break;
      case f.LI:
        e10.openElements.hasInListItemScope(f.LI) && (e10.openElements.generateImpliedEndTagsWithExclusion(f.LI), e10.openElements.popUntilTagNamePopped(f.LI));
        break;
      case f.DD:
      case f.DT:
        let r10 = t10.tagID;
        e10.openElements.hasInScope(r10) && (e10.openElements.generateImpliedEndTagsWithExclusion(r10), e10.openElements.popUntilTagNamePopped(r10));
        break;
      case f.H1:
      case f.H2:
      case f.H3:
      case f.H4:
      case f.H5:
      case f.H6:
        e10.openElements.hasNumberedHeaderInScope() && (e10.openElements.generateImpliedEndTags(), e10.openElements.popUntilNumberedHeaderPopped());
        break;
      case f.BR:
        e10._reconstructActiveFormattingElements(), e10._insertFakeElement(m.BR, f.BR), e10.openElements.pop(), e10.framesetOk = false;
        break;
      case f.BODY:
        if (e10.openElements.hasInScope(f.BODY) && (e10.insertionMode = g.AFTER_BODY, e10.options.sourceCodeLocationInfo)) {
          let n11 = e10.openElements.tryPeekProperlyNestedBodyElement();
          n11 && e10._setEndLocation(n11, t10);
        }
        break;
      case f.HTML:
        e10.openElements.hasInScope(f.BODY) && (e10.insertionMode = g.AFTER_BODY, nh(e10, t10));
        break;
      case f.FORM:
        let a10 = e10.openElements.tmplCount > 0, { formElement: i10 } = e10;
        a10 || (e10.formElement = null), (i10 || a10) && e10.openElements.hasInScope(f.FORM) && (e10.openElements.generateImpliedEndTags(), a10 ? e10.openElements.popUntilTagNamePopped(f.FORM) : i10 && e10.openElements.remove(i10));
        break;
      case f.APPLET:
      case f.OBJECT:
      case f.MARQUEE:
        let s10 = t10.tagID;
        e10.openElements.hasInScope(s10) && (e10.openElements.generateImpliedEndTags(), e10.openElements.popUntilTagNamePopped(s10), e10.activeFormattingElements.clearToLastMarker());
        break;
      case f.TEMPLATE:
        tY(e10, t10);
        break;
      default:
        t2(e10, t10);
    }
  }
  function t5(e10, t10) {
    e10.tmplInsertionModeStack.length > 0 ? nd(e10, t10) : tH(e10, t10);
  }
  function t8(e10, t10) {
    if (tM.has(e10.openElements.currentTagId)) switch (e10.pendingCharacterTokens.length = 0, e10.hasNonWhitespacePendingCharacterToken = false, e10.originalInsertionMode = e10.insertionMode, e10.insertionMode = g.IN_TABLE_TEXT, t10.type) {
      case i.CHARACTER:
        ne(e10, t10);
        break;
      case i.WHITESPACE_CHARACTER:
        t7(e10, t10);
    }
    else t6(e10, t10);
  }
  function t9(e10, t10) {
    switch (t10.tagID) {
      case f.TD:
      case f.TH:
      case f.TR:
        e10.openElements.clearBackToTableContext(), e10._insertFakeElement(m.TBODY, f.TBODY), e10.insertionMode = g.IN_TABLE_BODY, ni(e10, t10);
        break;
      case f.STYLE:
      case f.SCRIPT:
      case f.TEMPLATE:
        tz(e10, t10);
        break;
      case f.COL:
        e10.openElements.clearBackToTableContext(), e10._insertFakeElement(m.COLGROUP, f.COLGROUP), e10.insertionMode = g.IN_COLUMN_GROUP, nr(e10, t10);
        break;
      case f.FORM:
        e10.formElement || 0 !== e10.openElements.tmplCount || (e10._insertElement(t10, d.HTML), e10.formElement = e10.openElements.current, e10.openElements.pop());
        break;
      case f.TABLE:
        e10.openElements.hasInTableScope(f.TABLE) && (e10.openElements.popUntilTagNamePopped(f.TABLE), e10._resetInsertionMode(), e10._processStartTag(t10));
        break;
      case f.TBODY:
      case f.TFOOT:
      case f.THEAD:
        e10.openElements.clearBackToTableContext(), e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_TABLE_BODY;
        break;
      case f.INPUT:
        tJ(t10) ? e10._appendElement(t10, d.HTML) : t6(e10, t10), t10.ackSelfClosing = true;
        break;
      case f.CAPTION:
        e10.openElements.clearBackToTableContext(), e10.activeFormattingElements.insertMarker(), e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_CAPTION;
        break;
      case f.COLGROUP:
        e10.openElements.clearBackToTableContext(), e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_COLUMN_GROUP;
        break;
      default:
        t6(e10, t10);
    }
  }
  function t4(e10, t10) {
    switch (t10.tagID) {
      case f.TABLE:
        e10.openElements.hasInTableScope(f.TABLE) && (e10.openElements.popUntilTagNamePopped(f.TABLE), e10._resetInsertionMode());
        break;
      case f.TEMPLATE:
        tY(e10, t10);
        break;
      case f.BODY:
      case f.CAPTION:
      case f.COL:
      case f.COLGROUP:
      case f.HTML:
      case f.TBODY:
      case f.TD:
      case f.TFOOT:
      case f.TH:
      case f.THEAD:
      case f.TR:
        break;
      default:
        t6(e10, t10);
    }
  }
  function t6(e10, t10) {
    let n10 = e10.fosterParentingEnabled;
    e10.fosterParentingEnabled = true, tQ(e10, t10), e10.fosterParentingEnabled = n10;
  }
  function t7(e10, t10) {
    e10.pendingCharacterTokens.push(t10);
  }
  function ne(e10, t10) {
    e10.pendingCharacterTokens.push(t10), e10.hasNonWhitespacePendingCharacterToken = true;
  }
  function nt(e10, t10) {
    let n10 = 0;
    if (e10.hasNonWhitespacePendingCharacterToken) for (; n10 < e10.pendingCharacterTokens.length; n10++) t6(e10, e10.pendingCharacterTokens[n10]);
    else for (; n10 < e10.pendingCharacterTokens.length; n10++) e10._insertCharacters(e10.pendingCharacterTokens[n10]);
    e10.insertionMode = e10.originalInsertionMode, e10._processToken(t10);
  }
  let nn = /* @__PURE__ */ new Set([f.CAPTION, f.COL, f.COLGROUP, f.TBODY, f.TD, f.TFOOT, f.TH, f.THEAD, f.TR]);
  function nr(e10, t10) {
    switch (t10.tagID) {
      case f.HTML:
        t0(e10, t10);
        break;
      case f.COL:
        e10._appendElement(t10, d.HTML), t10.ackSelfClosing = true;
        break;
      case f.TEMPLATE:
        tz(e10, t10);
        break;
      default:
        na(e10, t10);
    }
  }
  function na(e10, t10) {
    e10.openElements.currentTagId === f.COLGROUP && (e10.openElements.pop(), e10.insertionMode = g.IN_TABLE, e10._processToken(t10));
  }
  function ni(e10, t10) {
    switch (t10.tagID) {
      case f.TR:
        e10.openElements.clearBackToTableBodyContext(), e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_ROW;
        break;
      case f.TH:
      case f.TD:
        e10.openElements.clearBackToTableBodyContext(), e10._insertFakeElement(m.TR, f.TR), e10.insertionMode = g.IN_ROW, no(e10, t10);
        break;
      case f.CAPTION:
      case f.COL:
      case f.COLGROUP:
      case f.TBODY:
      case f.TFOOT:
      case f.THEAD:
        e10.openElements.hasTableBodyContextInTableScope() && (e10.openElements.clearBackToTableBodyContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE, t9(e10, t10));
        break;
      default:
        t9(e10, t10);
    }
  }
  function ns(e10, t10) {
    let n10 = t10.tagID;
    switch (t10.tagID) {
      case f.TBODY:
      case f.TFOOT:
      case f.THEAD:
        e10.openElements.hasInTableScope(n10) && (e10.openElements.clearBackToTableBodyContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE);
        break;
      case f.TABLE:
        e10.openElements.hasTableBodyContextInTableScope() && (e10.openElements.clearBackToTableBodyContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE, t4(e10, t10));
        break;
      case f.BODY:
      case f.CAPTION:
      case f.COL:
      case f.COLGROUP:
      case f.HTML:
      case f.TD:
      case f.TH:
      case f.TR:
        break;
      default:
        t4(e10, t10);
    }
  }
  function no(e10, t10) {
    switch (t10.tagID) {
      case f.TH:
      case f.TD:
        e10.openElements.clearBackToTableRowContext(), e10._insertElement(t10, d.HTML), e10.insertionMode = g.IN_CELL, e10.activeFormattingElements.insertMarker();
        break;
      case f.CAPTION:
      case f.COL:
      case f.COLGROUP:
      case f.TBODY:
      case f.TFOOT:
      case f.THEAD:
      case f.TR:
        e10.openElements.hasInTableScope(f.TR) && (e10.openElements.clearBackToTableRowContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE_BODY, ni(e10, t10));
        break;
      default:
        t9(e10, t10);
    }
  }
  function nl(e10, t10) {
    switch (t10.tagID) {
      case f.TR:
        e10.openElements.hasInTableScope(f.TR) && (e10.openElements.clearBackToTableRowContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE_BODY);
        break;
      case f.TABLE:
        e10.openElements.hasInTableScope(f.TR) && (e10.openElements.clearBackToTableRowContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE_BODY, ns(e10, t10));
        break;
      case f.TBODY:
      case f.TFOOT:
      case f.THEAD:
        (e10.openElements.hasInTableScope(t10.tagID) || e10.openElements.hasInTableScope(f.TR)) && (e10.openElements.clearBackToTableRowContext(), e10.openElements.pop(), e10.insertionMode = g.IN_TABLE_BODY, ns(e10, t10));
        break;
      case f.BODY:
      case f.CAPTION:
      case f.COL:
      case f.COLGROUP:
      case f.HTML:
      case f.TD:
      case f.TH:
        break;
      default:
        t4(e10, t10);
    }
  }
  function nc(e10, t10) {
    switch (t10.tagID) {
      case f.HTML:
        t0(e10, t10);
        break;
      case f.OPTION:
        e10.openElements.currentTagId === f.OPTION && e10.openElements.pop(), e10._insertElement(t10, d.HTML);
        break;
      case f.OPTGROUP:
        e10.openElements.currentTagId === f.OPTION && e10.openElements.pop(), e10.openElements.currentTagId === f.OPTGROUP && e10.openElements.pop(), e10._insertElement(t10, d.HTML);
        break;
      case f.INPUT:
      case f.KEYGEN:
      case f.TEXTAREA:
      case f.SELECT:
        e10.openElements.hasInSelectScope(f.SELECT) && (e10.openElements.popUntilTagNamePopped(f.SELECT), e10._resetInsertionMode(), t10.tagID !== f.SELECT && e10._processStartTag(t10));
        break;
      case f.SCRIPT:
      case f.TEMPLATE:
        tz(e10, t10);
    }
  }
  function nu(e10, t10) {
    switch (t10.tagID) {
      case f.OPTGROUP:
        e10.openElements.stackTop > 0 && e10.openElements.currentTagId === f.OPTION && e10.openElements.tagIDs[e10.openElements.stackTop - 1] === f.OPTGROUP && e10.openElements.pop(), e10.openElements.currentTagId === f.OPTGROUP && e10.openElements.pop();
        break;
      case f.OPTION:
        e10.openElements.currentTagId === f.OPTION && e10.openElements.pop();
        break;
      case f.SELECT:
        e10.openElements.hasInSelectScope(f.SELECT) && (e10.openElements.popUntilTagNamePopped(f.SELECT), e10._resetInsertionMode());
        break;
      case f.TEMPLATE:
        tY(e10, t10);
    }
  }
  function nd(e10, t10) {
    e10.openElements.tmplCount > 0 ? (e10.openElements.popUntilTagNamePopped(f.TEMPLATE), e10.activeFormattingElements.clearToLastMarker(), e10.tmplInsertionModeStack.shift(), e10._resetInsertionMode(), e10.onEof(t10)) : tH(e10, t10);
  }
  function nh(e10, t10) {
    var n10;
    if (t10.tagID === f.HTML) {
      if (e10.fragmentContext || (e10.insertionMode = g.AFTER_AFTER_BODY), e10.options.sourceCodeLocationInfo && e10.openElements.tagIDs[0] === f.HTML) {
        e10._setEndLocation(e10.openElements.items[0], t10);
        let r10 = e10.openElements.items[1];
        !r10 || (null == (n10 = e10.treeAdapter.getNodeSourceCodeLocation(r10)) ? void 0 : n10.endTag) || e10._setEndLocation(r10, t10);
      }
    } else np(e10, t10);
  }
  function np(e10, t10) {
    e10.insertionMode = g.IN_BODY, tQ(e10, t10);
  }
  function nm(e10, t10) {
    e10.insertionMode = g.IN_BODY, tQ(e10, t10);
  }
  function nf(e10) {
    for (; e10.treeAdapter.getNamespaceURI(e10.openElements.current) !== d.HTML && !e10._isIntegrationPoint(e10.openElements.currentTagId, e10.openElements.current); ) e10.openElements.pop();
  }
  let nE = /* @__PURE__ */ new Map([[34, "&quot;"], [38, "&amp;"], [39, "&apos;"], [60, "&lt;"], [62, "&gt;"]]);
  function nT(e10, t10) {
    return function(n10) {
      let r10, a10 = 0, i10 = "";
      for (; r10 = e10.exec(n10); ) a10 !== r10.index && (i10 += n10.substring(a10, r10.index)), i10 += t10.get(r10[0].charCodeAt(0)), a10 = r10.index + 1;
      return i10 + n10.substring(a10);
    };
  }
  null != String.prototype.codePointAt || ((e10, t10) => (64512 & e10.charCodeAt(t10)) == 55296 ? (e10.charCodeAt(t10) - 55296) * 1024 + e10.charCodeAt(t10 + 1) - 56320 + 65536 : e10.charCodeAt(t10)), nT(/[&<>'"]/g, nE), nT(/["&\u00A0]/g, /* @__PURE__ */ new Map([[34, "&quot;"], [38, "&amp;"], [160, "&nbsp;"]])), nT(/[&<>\u00A0]/g, /* @__PURE__ */ new Map([[38, "&amp;"], [60, "&lt;"], [62, "&gt;"], [160, "&nbsp;"]]));
  let ng = /* @__PURE__ */ new Set([m.AREA, m.BASE, m.BASEFONT, m.BGSOUND, m.BR, m.COL, m.EMBED, m.FRAME, m.HR, m.IMG, m.INPUT, m.KEYGEN, m.LINK, m.META, m.PARAM, m.SOURCE, m.TRACK, m.WBR]), nA = nb("end"), n_ = nb("start");
  function nb(e10) {
    return function(t10) {
      let n10 = t10 && t10.position && t10.position[e10] || {};
      if ("number" == typeof n10.line && n10.line > 0 && "number" == typeof n10.column && n10.column > 0) return { line: n10.line, column: n10.column, offset: "number" == typeof n10.offset && n10.offset > -1 ? n10.offset : void 0 };
    };
  }
  let nk = /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi, nN = /* @__PURE__ */ new Set(["mdxFlowExpression", "mdxJsxFlowElement", "mdxJsxTextElement", "mdxTextExpression", "mdxjsEsm"]), nC = { sourceCodeLocationInfo: true, scriptingEnabled: false };
  function nS(e10, t10) {
    let n10 = (function(e11) {
      let t11 = "root" === e11.type ? e11.children[0] : e11;
      return !!(t11 && ("doctype" === t11.type || "element" === t11.type && "html" === t11.tagName.toLowerCase()));
    })(e10), r10 = (0, eL.A)("type", { handlers: { root: ny, element: nD, text: nR, comment: nO, doctype: nx, raw: nL }, unknown: nv }), a10 = { parser: n10 ? new tw(nC) : tw.getFragmentParser(void 0, nC), handle(e11) {
      r10(e11, a10);
    }, stitches: false, options: t10 || {} };
    r10(e10, a10), nM(a10, n_());
    let i10 = (function(e11, t11) {
      let n11 = t11 || {};
      return ey({ file: n11.file || void 0, location: false, schema: "svg" === n11.space ? w.JW : w.qy, verbose: n11.verbose || false }, e11);
    })(n10 ? a10.parser.document : a10.parser.getFragment(), { file: a10.options.file });
    return (a10.stitches && D(i10, "comment", function(e11, t11, n11) {
      if (e11.value.stitch && n11 && void 0 !== t11) return n11.children[t11] = e11.value.stitch, t11;
    }), "root" === i10.type && 1 === i10.children.length && i10.children[0].type === e10.type) ? i10.children[0] : i10;
  }
  function nI(e10, t10) {
    let n10 = -1;
    if (e10) for (; ++n10 < e10.length; ) t10.handle(e10[n10]);
  }
  function ny(e10, t10) {
    nI(e10.children, t10);
  }
  function nD(e10, t10) {
    (function(e11, t11) {
      let n10 = e11.tagName.toLowerCase();
      if (t11.parser.tokenizer.state === e8.PLAINTEXT) return;
      nM(t11, n_(e11));
      let r10 = t11.parser.openElements.current, a10 = "namespaceURI" in r10 ? r10.namespaceURI : V.html;
      a10 === V.html && "svg" === n10 && (a10 = V.svg);
      let s10 = eM({ ...e11, children: [] }, "svg" === { space: a10 === V.svg ? "svg" : "html" }.space ? w.JW : w.qy), o10 = { type: i.START_TAG, tagName: n10, tagID: e1(n10), selfClosing: false, ackSelfClosing: false, attrs: "attrs" in s10 ? s10.attrs : [], location: nw(e11) };
      t11.parser.currentToken = o10, t11.parser._processToken(t11.parser.currentToken), t11.parser.tokenizer.lastStartTagName = n10;
    })(e10, t10), nI(e10.children, t10), (function(e11, t11) {
      let n10 = e11.tagName.toLowerCase();
      if (!t11.parser.tokenizer.inForeignNode && eF.b.includes(n10) || t11.parser.tokenizer.state === e8.PLAINTEXT) return;
      nM(t11, nA(e11));
      let r10 = { type: i.END_TAG, tagName: n10, tagID: e1(n10), selfClosing: false, ackSelfClosing: false, attrs: [], location: nw(e11) };
      t11.parser.currentToken = r10, t11.parser._processToken(t11.parser.currentToken), n10 === t11.parser.tokenizer.lastStartTagName && (t11.parser.tokenizer.state === e8.RCDATA || t11.parser.tokenizer.state === e8.RAWTEXT || t11.parser.tokenizer.state === e8.SCRIPT_DATA) && (t11.parser.tokenizer.state = e8.DATA);
    })(e10, t10);
  }
  function nR(e10, t10) {
    t10.parser.tokenizer.state > 4 && (t10.parser.tokenizer.state = 0);
    let n10 = { type: i.CHARACTER, chars: e10.value, location: nw(e10) };
    nM(t10, n_(e10)), t10.parser.currentToken = n10, t10.parser._processToken(t10.parser.currentToken);
  }
  function nx(e10, t10) {
    let n10 = { type: i.DOCTYPE, name: "html", forceQuirks: false, publicId: "", systemId: "", location: nw(e10) };
    nM(t10, n_(e10)), t10.parser.currentToken = n10, t10.parser._processToken(t10.parser.currentToken);
  }
  function nO(e10, t10) {
    let n10 = e10.value, r10 = { type: i.COMMENT, data: n10, location: nw(e10) };
    nM(t10, n_(e10)), t10.parser.currentToken = r10, t10.parser._processToken(t10.parser.currentToken);
  }
  function nL(e10, t10) {
    if (t10.parser.tokenizer.preprocessor.html = "", t10.parser.tokenizer.preprocessor.pos = -1, t10.parser.tokenizer.preprocessor.lastGapPos = -2, t10.parser.tokenizer.preprocessor.gapStack = [], t10.parser.tokenizer.preprocessor.skipNextNewLine = false, t10.parser.tokenizer.preprocessor.lastChunkWritten = false, t10.parser.tokenizer.preprocessor.endOfChunkHit = false, t10.parser.tokenizer.preprocessor.isEol = false, nP(t10, n_(e10)), t10.parser.tokenizer.write(t10.options.tagfilter ? e10.value.replace(nk, "&lt;$1$2") : e10.value, false), t10.parser.tokenizer._runParsingLoop(), 72 === t10.parser.tokenizer.state || 78 === t10.parser.tokenizer.state) {
      t10.parser.tokenizer.preprocessor.lastChunkWritten = true;
      let e11 = t10.parser.tokenizer._consume();
      t10.parser.tokenizer._callState(e11);
    }
  }
  function nv(e10, t10) {
    if (t10.options.passThrough && t10.options.passThrough.includes(e10.type)) {
      var n10;
      t10.stitches = true;
      let r10 = "children" in (n10 = e10) ? eN({ ...n10, children: [] }) : eN(n10);
      "children" in e10 && "children" in r10 && (r10.children = nS({ type: "root", children: e10.children }, t10.options).children), nO({ type: "comment", value: { stitch: r10 } }, t10);
    } else {
      let t11 = "";
      throw nN.has(e10.type) && (t11 = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), Error("Cannot compile `" + e10.type + "` node" + t11);
    }
  }
  function nM(e10, t10) {
    nP(e10, t10);
    let n10 = e10.parser.tokenizer.currentCharacterToken;
    n10 && n10.location && (n10.location.endLine = e10.parser.tokenizer.preprocessor.line, n10.location.endCol = e10.parser.tokenizer.preprocessor.col + 1, n10.location.endOffset = e10.parser.tokenizer.preprocessor.offset + 1, e10.parser.currentToken = n10, e10.parser._processToken(e10.parser.currentToken)), e10.parser.tokenizer.paused = false, e10.parser.tokenizer.inLoop = false, e10.parser.tokenizer.active = false, e10.parser.tokenizer.returnState = e8.DATA, e10.parser.tokenizer.charRefCode = -1, e10.parser.tokenizer.consumedAfterSnapshot = -1, e10.parser.tokenizer.currentLocation = null, e10.parser.tokenizer.currentCharacterToken = null, e10.parser.tokenizer.currentToken = null, e10.parser.tokenizer.currentAttr = { name: "", value: "" };
  }
  function nP(e10, t10) {
    if (t10 && void 0 !== t10.offset) {
      let n10 = { startLine: t10.line, startCol: t10.column, startOffset: t10.offset, endLine: -1, endCol: -1, endOffset: -1 };
      e10.parser.tokenizer.preprocessor.lineStartPos = -t10.column + 1, e10.parser.tokenizer.preprocessor.droppedBufferSize = t10.offset, e10.parser.tokenizer.preprocessor.line = t10.line, e10.parser.tokenizer.currentLocation = n10;
    }
  }
  function nw(e10) {
    let t10 = n_(e10) || { line: void 0, column: void 0, offset: void 0 }, n10 = nA(e10) || { line: void 0, column: void 0, offset: void 0 };
    return { startLine: t10.line, startCol: t10.column, startOffset: t10.offset, endLine: n10.line, endCol: n10.column, endOffset: n10.offset };
  }
  let nF = { eof: null, asterisk: 42, underscore: 95, tilde: 126 }, nB = { attentionSideAfter: 2, characterGroupPunctuation: 2, characterGroupWhitespace: 1 }, nH = n$(/[A-Za-z]/), nU = n$(/[\dA-Za-z]/), nG = n$(/[#-'*+\--9=?A-Z^-~]/);
  function nj(e10) {
    return null !== e10 && (e10 < 32 || 127 === e10);
  }
  let nz = n$(/\d/), nY = n$(/[\dA-Fa-f]/), nq = n$(/[!-/:-@[-`{-~]/);
  function nV(e10) {
    return null !== e10 && e10 < -2;
  }
  function nW(e10) {
    return null !== e10 && (e10 < 0 || 32 === e10);
  }
  function nQ(e10) {
    return -2 === e10 || -1 === e10 || 32 === e10;
  }
  let nX = n$(/\p{P}|\p{S}/u), nK = n$(/\s/);
  function n$(e10) {
    return function(t10) {
      return null !== t10 && t10 > -1 && e10.test(String.fromCharCode(t10));
    };
  }
  var nJ = Object.defineProperty, nZ = (e10, t10, n10) => t10 in e10 ? nJ(e10, t10, { enumerable: true, configurable: true, writable: true, value: n10 }) : e10[t10] = n10, n1 = (e10, t10, n10) => nZ(e10, "symbol" != typeof t10 ? t10 + "" : t10, n10), n0 = n3(/\p{P}|\p{S}/u), n2 = n3(/\s/);
  function n3(e10) {
    return function(t10) {
      return null !== t10 && t10 > -1 && e10.test(String.fromCodePoint(t10));
    };
  }
  function n5(e10) {
    if (e10 === nF.eof || nW(e10) || n2(e10)) return nB.characterGroupWhitespace;
    let t10 = 0;
    if (e10 >= 4352) {
      if (null !== e10 && e10 >= 65024 && e10 <= 65038) return A.nonEmojiGeneralUseVS;
      switch ((function(e11) {
        if (!e11 || e11 < 4352) return false;
        switch ((function(e12) {
          var t11 = e12;
          if (!Number.isSafeInteger(t11)) throw TypeError(`Expected a code point, got \`${typeof t11}\`.`);
          return 161 === e12 || 164 === e12 || 167 === e12 || 168 === e12 || 170 === e12 || 173 === e12 || 174 === e12 || e12 >= 176 && e12 <= 180 || e12 >= 182 && e12 <= 186 || e12 >= 188 && e12 <= 191 || 198 === e12 || 208 === e12 || 215 === e12 || 216 === e12 || e12 >= 222 && e12 <= 225 || 230 === e12 || e12 >= 232 && e12 <= 234 || 236 === e12 || 237 === e12 || 240 === e12 || 242 === e12 || 243 === e12 || e12 >= 247 && e12 <= 250 || 252 === e12 || 254 === e12 || 257 === e12 || 273 === e12 || 275 === e12 || 283 === e12 || 294 === e12 || 295 === e12 || 299 === e12 || e12 >= 305 && e12 <= 307 || 312 === e12 || e12 >= 319 && e12 <= 322 || 324 === e12 || e12 >= 328 && e12 <= 331 || 333 === e12 || 338 === e12 || 339 === e12 || 358 === e12 || 359 === e12 || 363 === e12 || 462 === e12 || 464 === e12 || 466 === e12 || 468 === e12 || 470 === e12 || 472 === e12 || 474 === e12 || 476 === e12 || 593 === e12 || 609 === e12 || 708 === e12 || 711 === e12 || e12 >= 713 && e12 <= 715 || 717 === e12 || 720 === e12 || e12 >= 728 && e12 <= 731 || 733 === e12 || 735 === e12 || e12 >= 768 && e12 <= 879 || e12 >= 913 && e12 <= 929 || e12 >= 931 && e12 <= 937 || e12 >= 945 && e12 <= 961 || e12 >= 963 && e12 <= 969 || 1025 === e12 || e12 >= 1040 && e12 <= 1103 || 1105 === e12 || 8208 === e12 || e12 >= 8211 && e12 <= 8214 || 8216 === e12 || 8217 === e12 || 8220 === e12 || 8221 === e12 || e12 >= 8224 && e12 <= 8226 || e12 >= 8228 && e12 <= 8231 || 8240 === e12 || 8242 === e12 || 8243 === e12 || 8245 === e12 || 8251 === e12 || 8254 === e12 || 8308 === e12 || 8319 === e12 || e12 >= 8321 && e12 <= 8324 || 8364 === e12 || 8451 === e12 || 8453 === e12 || 8457 === e12 || 8467 === e12 || 8470 === e12 || 8481 === e12 || 8482 === e12 || 8486 === e12 || 8491 === e12 || 8531 === e12 || 8532 === e12 || e12 >= 8539 && e12 <= 8542 || e12 >= 8544 && e12 <= 8555 || e12 >= 8560 && e12 <= 8569 || 8585 === e12 || e12 >= 8592 && e12 <= 8601 || 8632 === e12 || 8633 === e12 || 8658 === e12 || 8660 === e12 || 8679 === e12 || 8704 === e12 || 8706 === e12 || 8707 === e12 || 8711 === e12 || 8712 === e12 || 8715 === e12 || 8719 === e12 || 8721 === e12 || 8725 === e12 || 8730 === e12 || e12 >= 8733 && e12 <= 8736 || 8739 === e12 || 8741 === e12 || e12 >= 8743 && e12 <= 8748 || 8750 === e12 || e12 >= 8756 && e12 <= 8759 || 8764 === e12 || 8765 === e12 || 8776 === e12 || 8780 === e12 || 8786 === e12 || 8800 === e12 || 8801 === e12 || e12 >= 8804 && e12 <= 8807 || 8810 === e12 || 8811 === e12 || 8814 === e12 || 8815 === e12 || 8834 === e12 || 8835 === e12 || 8838 === e12 || 8839 === e12 || 8853 === e12 || 8857 === e12 || 8869 === e12 || 8895 === e12 || 8978 === e12 || e12 >= 9312 && e12 <= 9449 || e12 >= 9451 && e12 <= 9547 || e12 >= 9552 && e12 <= 9587 || e12 >= 9600 && e12 <= 9615 || e12 >= 9618 && e12 <= 9621 || 9632 === e12 || 9633 === e12 || e12 >= 9635 && e12 <= 9641 || 9650 === e12 || 9651 === e12 || 9654 === e12 || 9655 === e12 || 9660 === e12 || 9661 === e12 || 9664 === e12 || 9665 === e12 || e12 >= 9670 && e12 <= 9672 || 9675 === e12 || e12 >= 9678 && e12 <= 9681 || e12 >= 9698 && e12 <= 9701 || 9711 === e12 || 9733 === e12 || 9734 === e12 || 9737 === e12 || 9742 === e12 || 9743 === e12 || 9756 === e12 || 9758 === e12 || 9792 === e12 || 9794 === e12 || 9824 === e12 || 9825 === e12 || e12 >= 9827 && e12 <= 9829 || e12 >= 9831 && e12 <= 9834 || 9836 === e12 || 9837 === e12 || 9839 === e12 || 9886 === e12 || 9887 === e12 || 9919 === e12 || e12 >= 9926 && e12 <= 9933 || e12 >= 9935 && e12 <= 9939 || e12 >= 9941 && e12 <= 9953 || 9955 === e12 || 9960 === e12 || 9961 === e12 || e12 >= 9963 && e12 <= 9969 || 9972 === e12 || e12 >= 9974 && e12 <= 9977 || 9979 === e12 || 9980 === e12 || 9982 === e12 || 9983 === e12 || 10045 === e12 || e12 >= 10102 && e12 <= 10111 || e12 >= 11094 && e12 <= 11097 || e12 >= 12872 && e12 <= 12879 || e12 >= 57344 && e12 <= 63743 || e12 >= 65024 && e12 <= 65039 || 65533 === e12 || e12 >= 127232 && e12 <= 127242 || e12 >= 127248 && e12 <= 127277 || e12 >= 127280 && e12 <= 127337 || e12 >= 127344 && e12 <= 127373 || 127375 === e12 || 127376 === e12 || e12 >= 127387 && e12 <= 127404 || e12 >= 917760 && e12 <= 917999 || e12 >= 983040 && e12 <= 1048573 || e12 >= 1048576 && e12 <= 1114109 ? "ambiguous" : 12288 === e12 || e12 >= 65281 && e12 <= 65376 || e12 >= 65504 && e12 <= 65510 ? "fullwidth" : 8361 === e12 || e12 >= 65377 && e12 <= 65470 || e12 >= 65474 && e12 <= 65479 || e12 >= 65482 && e12 <= 65487 || e12 >= 65490 && e12 <= 65495 || e12 >= 65498 && e12 <= 65500 || e12 >= 65512 && e12 <= 65518 ? "halfwidth" : e12 >= 32 && e12 <= 126 || 162 === e12 || 163 === e12 || 165 === e12 || 166 === e12 || 172 === e12 || 175 === e12 || e12 >= 10214 && e12 <= 10221 || 10629 === e12 || 10630 === e12 ? "narrow" : e12 >= 4352 && e12 <= 4447 || 8986 === e12 || 8987 === e12 || 9001 === e12 || 9002 === e12 || e12 >= 9193 && e12 <= 9196 || 9200 === e12 || 9203 === e12 || 9725 === e12 || 9726 === e12 || 9748 === e12 || 9749 === e12 || e12 >= 9776 && e12 <= 9783 || e12 >= 9800 && e12 <= 9811 || 9855 === e12 || e12 >= 9866 && e12 <= 9871 || 9875 === e12 || 9889 === e12 || 9898 === e12 || 9899 === e12 || 9917 === e12 || 9918 === e12 || 9924 === e12 || 9925 === e12 || 9934 === e12 || 9940 === e12 || 9962 === e12 || 9970 === e12 || 9971 === e12 || 9973 === e12 || 9978 === e12 || 9981 === e12 || 9989 === e12 || 9994 === e12 || 9995 === e12 || 10024 === e12 || 10060 === e12 || 10062 === e12 || e12 >= 10067 && e12 <= 10069 || 10071 === e12 || e12 >= 10133 && e12 <= 10135 || 10160 === e12 || 10175 === e12 || 11035 === e12 || 11036 === e12 || 11088 === e12 || 11093 === e12 || e12 >= 11904 && e12 <= 11929 || e12 >= 11931 && e12 <= 12019 || e12 >= 12032 && e12 <= 12245 || e12 >= 12272 && e12 <= 12287 || e12 >= 12289 && e12 <= 12350 || e12 >= 12353 && e12 <= 12438 || e12 >= 12441 && e12 <= 12543 || e12 >= 12549 && e12 <= 12591 || e12 >= 12593 && e12 <= 12686 || e12 >= 12688 && e12 <= 12773 || e12 >= 12783 && e12 <= 12830 || e12 >= 12832 && e12 <= 12871 || e12 >= 12880 && e12 <= 42124 || e12 >= 42128 && e12 <= 42182 || e12 >= 43360 && e12 <= 43388 || e12 >= 44032 && e12 <= 55203 || e12 >= 63744 && e12 <= 64255 || e12 >= 65040 && e12 <= 65049 || e12 >= 65072 && e12 <= 65106 || e12 >= 65108 && e12 <= 65126 || e12 >= 65128 && e12 <= 65131 || e12 >= 94176 && e12 <= 94180 || e12 >= 94192 && e12 <= 94198 || e12 >= 94208 && e12 <= 101589 || e12 >= 101631 && e12 <= 101662 || e12 >= 101760 && e12 <= 101874 || e12 >= 110576 && e12 <= 110579 || e12 >= 110581 && e12 <= 110587 || 110589 === e12 || 110590 === e12 || e12 >= 110592 && e12 <= 110882 || 110898 === e12 || e12 >= 110928 && e12 <= 110930 || 110933 === e12 || e12 >= 110948 && e12 <= 110951 || e12 >= 110960 && e12 <= 111355 || e12 >= 119552 && e12 <= 119638 || e12 >= 119648 && e12 <= 119670 || 126980 === e12 || 127183 === e12 || 127374 === e12 || e12 >= 127377 && e12 <= 127386 || e12 >= 127488 && e12 <= 127490 || e12 >= 127504 && e12 <= 127547 || e12 >= 127552 && e12 <= 127560 || 127568 === e12 || 127569 === e12 || e12 >= 127584 && e12 <= 127589 || e12 >= 127744 && e12 <= 127776 || e12 >= 127789 && e12 <= 127797 || e12 >= 127799 && e12 <= 127868 || e12 >= 127870 && e12 <= 127891 || e12 >= 127904 && e12 <= 127946 || e12 >= 127951 && e12 <= 127955 || e12 >= 127968 && e12 <= 127984 || 127988 === e12 || e12 >= 127992 && e12 <= 128062 || 128064 === e12 || e12 >= 128066 && e12 <= 128252 || e12 >= 128255 && e12 <= 128317 || e12 >= 128331 && e12 <= 128334 || e12 >= 128336 && e12 <= 128359 || 128378 === e12 || 128405 === e12 || 128406 === e12 || 128420 === e12 || e12 >= 128507 && e12 <= 128591 || e12 >= 128640 && e12 <= 128709 || 128716 === e12 || e12 >= 128720 && e12 <= 128722 || e12 >= 128725 && e12 <= 128728 || e12 >= 128732 && e12 <= 128735 || 128747 === e12 || 128748 === e12 || e12 >= 128756 && e12 <= 128764 || e12 >= 128992 && e12 <= 129003 || 129008 === e12 || e12 >= 129292 && e12 <= 129338 || e12 >= 129340 && e12 <= 129349 || e12 >= 129351 && e12 <= 129535 || e12 >= 129648 && e12 <= 129660 || e12 >= 129664 && e12 <= 129674 || e12 >= 129678 && e12 <= 129734 || 129736 === e12 || e12 >= 129741 && e12 <= 129756 || e12 >= 129759 && e12 <= 129770 || e12 >= 129775 && e12 <= 129784 || e12 >= 131072 && e12 <= 196605 || e12 >= 196608 && e12 <= 262141 ? "wide" : "neutral";
        })(e11)) {
          case "fullwidth":
          case "halfwidth":
            return true;
          case "wide":
            return !/^\p{Emoji_Presentation}/u.test(String.fromCodePoint(e11));
          case "narrow":
            return false;
          case "ambiguous":
            return 917760 <= e11 && e11 <= 917999 && null;
          case "neutral":
            return /^\p{sc=Hangul}/u.test(String.fromCodePoint(e11));
        }
      })(e10)) {
        case null:
          return A.ivs;
        case true:
          t10 |= A.cjk;
      }
    }
    return n0(e10) && (t10 |= nB.characterGroupPunctuation), t10;
  }
  function n8(e10, t10, n10) {
    if (e10 !== A.nonEmojiGeneralUseVS) return e10;
    let r10 = t10(), a10 = n5(r10);
    return !r10 || n9(a10) ? e10 : 65025 === n10 && r10 && !(r10 < 8216) && (8216 === r10 || 8217 === r10 || 8220 === r10 || 8221 === r10) ? A.cjkPunctuation : a10 & ~A.ivs;
  }
  function n9(e10) {
    return !!(e10 & nB.characterGroupWhitespace);
  }
  function n4(e10) {
    return (e10 & A.cjkPunctuation) === nB.characterGroupPunctuation;
  }
  function n6(e10) {
    return !!(e10 & A.cjk);
  }
  function n7(e10) {
    return !!(e10 & A.spaceOrPunctuation);
  }
  function re(e10) {
    return !!(e10 && e10 >= 55296 && e10 <= 56319);
  }
  function rt(e10) {
    return !!(e10 && e10 >= 56320 && e10 <= 57343);
  }
  function rn(e10, t10, n10) {
    if (t10._bufferIndex < 2) return e10;
    let r10 = n10({ start: { ...t10, _bufferIndex: t10._bufferIndex - 2 }, end: t10 }).codePointAt(0);
    return r10 && r10 >= 65536 ? r10 : e10;
  }
  ((e10) => {
    e10.spaceOrPunctuation = 3, e10.cjk = 4096, e10.cjkPunctuation = 4098, e10.ivs = 8192, e10.cjkOrIvs = 12288, e10.nonEmojiGeneralUseVS = 16384, e10.variationSelector = 24576, e10.ivsToCjkRightShift = 1;
  })(A || (A = {}));
  var rr = class {
    constructor(e10, t10, n10) {
      this.previousCode = e10, this.nowPoint = t10, this.sliceSerialize = n10, n1(this, "cachedValue");
    }
    value() {
      return void 0 === this.cachedValue && (this.cachedValue = (function(e10, t10, n10) {
        let r10 = e10 >= 65536 ? 2 : 1;
        if (t10._bufferIndex < 1 + r10) return null;
        let a10 = t10._bufferIndex - r10 - 2, i10 = n10({ start: { ...t10, _bufferIndex: a10 >= 0 ? a10 : 0 }, end: { ...t10, _bufferIndex: t10._bufferIndex - r10 } }), s10 = i10.charCodeAt(i10.length - 1);
        if (Number.isNaN(s10)) return null;
        if (i10.length < 2 || s10 < 56320 || 57343 < s10) return s10;
        let o10 = i10.codePointAt(0);
        return o10 && o10 >= 65536 ? o10 : s10;
      })(this.previousCode, this.nowPoint, this.sliceSerialize)), this.cachedValue;
    }
  };
  function ra(e10, t10, n10) {
    let r10 = n10({ start: t10, end: { ...t10, _bufferIndex: t10._bufferIndex + 2 } }).codePointAt(0);
    return r10 && r10 >= 65536 ? r10 : e10;
  }
  function ri(e10, t10, n10, r10) {
    let a10, i10 = e10.length, s10 = 0;
    if (t10 = t10 < 0 ? -t10 > i10 ? 0 : i10 + t10 : t10 > i10 ? i10 : t10, n10 = n10 > 0 ? n10 : 0, r10.length < 1e4) (a10 = Array.from(r10)).unshift(t10, n10), e10.splice(...a10);
    else for (n10 && e10.splice(t10, n10); s10 < r10.length; ) (a10 = r10.slice(s10, s10 + 1e4)).unshift(t10, 0), e10.splice(...a10), s10 += 1e4, t10 += 1e4;
  }
  function rs(e10, t10) {
    return e10.length > 0 ? (ri(e10, e10.length, 0, t10), e10) : t10;
  }
  function ro(e10, t10, n10) {
    let r10 = [], a10 = -1;
    for (; ++a10 < e10.length; ) {
      let i10 = e10[a10].resolveAll;
      i10 && !r10.includes(i10) && (t10 = i10(t10, n10), r10.push(i10));
    }
    return t10;
  }
  let rl = { data: "data", characterEscape: "characterEscape", emphasis: "emphasis", emphasisSequence: "emphasisSequence", emphasisText: "emphasisText", strong: "strong", strongSequence: "strongSequence", strongText: "strongText" };
  var rc = { name: "attention", resolveAll: function(e10, t10) {
    let n10, r10, a10, i10, s10, o10, l10, c4, u2 = -1;
    for (; ++u2 < e10.length; ) if ("enter" === e10[u2][0] && "attentionSequence" === e10[u2][1].type && e10[u2][1]._close) {
      for (n10 = u2; n10--; ) if ("exit" === e10[n10][0] && "attentionSequence" === e10[n10][1].type && e10[n10][1]._open && t10.sliceSerialize(e10[n10][1]).charCodeAt(0) === t10.sliceSerialize(e10[u2][1]).charCodeAt(0)) {
        if ((e10[n10][1]._close || e10[u2][1]._open) && (e10[u2][1].end.offset - e10[u2][1].start.offset) % 3 && !((e10[n10][1].end.offset - e10[n10][1].start.offset + e10[u2][1].end.offset - e10[u2][1].start.offset) % 3)) continue;
        o10 = e10[n10][1].end.offset - e10[n10][1].start.offset > 1 && e10[u2][1].end.offset - e10[u2][1].start.offset > 1 ? 2 : 1;
        let d2 = { ...e10[n10][1].end }, h2 = { ...e10[u2][1].start };
        ru(d2, -o10), ru(h2, o10), i10 = { type: o10 > 1 ? rl.strongSequence : rl.emphasisSequence, start: d2, end: { ...e10[n10][1].end } }, s10 = { type: o10 > 1 ? rl.strongSequence : rl.emphasisSequence, start: { ...e10[u2][1].start }, end: h2 }, a10 = { type: o10 > 1 ? rl.strongText : rl.emphasisText, start: { ...e10[n10][1].end }, end: { ...e10[u2][1].start } }, r10 = { type: o10 > 1 ? rl.strong : rl.emphasis, start: { ...i10.start }, end: { ...s10.end } }, e10[n10][1].end = { ...i10.start }, e10[u2][1].start = { ...s10.end }, l10 = [], e10[n10][1].end.offset - e10[n10][1].start.offset && (l10 = rs(l10, [["enter", e10[n10][1], t10], ["exit", e10[n10][1], t10]])), l10 = rs(l10, [["enter", r10, t10], ["enter", i10, t10], ["exit", i10, t10], ["enter", a10, t10]]), t10.parser.constructs.insideSpan.null, l10 = rs(l10, ro(t10.parser.constructs.insideSpan.null, e10.slice(n10 + 1, u2), t10)), l10 = rs(l10, [["exit", a10, t10], ["enter", s10, t10], ["exit", s10, t10], ["exit", r10, t10]]), e10[u2][1].end.offset - e10[u2][1].start.offset ? (c4 = 2, l10 = rs(l10, [["enter", e10[u2][1], t10], ["exit", e10[u2][1], t10]])) : c4 = 0, ri(e10, n10 - 1, u2 - n10 + 3, l10), u2 = n10 + l10.length - c4 - 2;
        break;
      }
    }
    for (u2 = -1; ++u2 < e10.length; ) "attentionSequence" === e10[u2][1].type && (e10[u2][1].type = "data");
    return e10;
  }, tokenize: function(e10, t10) {
    let n10, r10 = this.parser.constructs.attentionMarkers.null, { now: a10, sliceSerialize: i10, previous: s10 } = this, o10 = rt(s10) ? rn(s10, a10(), i10) : s10, l10 = n5(o10), c4 = new rr(o10, a10(), i10), u2 = n8(l10, c4.value.bind(c4), o10);
    return function(s11) {
      return s11 === nF.asterisk || nF.underscore, n10 = s11, e10.enter("attentionSequence"), (function s12(l11) {
        if (l11 === n10) return e10.consume(l11), s12;
        let c5 = e10.exit("attentionSequence"), d2 = n5(re(l11) ? ra(l11, a10(), i10) : l11), h2 = n4(u2), p2 = h2 || n9(u2), m2 = n4(d2), f2 = m2 || n9(d2), E2 = !!(u2 & A.cjkOrIvs), T2 = !f2 || m2 && (p2 || E2) || r10.includes(l11), g2 = !p2 || h2 && (f2 || n6(d2)) || r10.includes(o10);
        return c5._open = !!(n10 === nF.asterisk ? T2 : T2 && (n7(u2) || !g2)), c5._close = !!(n10 === nF.asterisk ? g2 : g2 && (n7(d2) || !T2)), t10(l11);
      })(s11);
    };
  } };
  function ru(e10, t10) {
    e10.column += t10, e10.offset += t10, e10._bufferIndex += t10;
  }
  var rd = n(67047);
  let rh = "phrasing", rp = ["autolink", "link", "image", "label"];
  function rm(e10) {
    this.enter({ type: "link", title: null, url: "", children: [] }, e10);
  }
  function rf(e10) {
    this.config.enter.autolinkProtocol.call(this, e10);
  }
  function rE(e10) {
    this.config.exit.autolinkProtocol.call(this, e10);
  }
  function rT(e10) {
    this.config.exit.data.call(this, e10);
    let t10 = this.stack[this.stack.length - 1];
    t10.type, t10.url = "http://" + this.sliceSerialize(e10);
  }
  function rg(e10) {
    this.config.exit.autolinkEmail.call(this, e10);
  }
  function rA(e10) {
    this.exit(e10);
  }
  function r_(e10) {
    !(function(e11, t10, n10) {
      let r10 = k((n10 || {}).ignore || []), a10 = (function(e12) {
        let t11 = [];
        if (!Array.isArray(e12)) throw TypeError("Expected find and replace tuple or list of tuples");
        let n11 = !e12[0] || Array.isArray(e12[0]) ? e12 : [e12], r11 = -1;
        for (; ++r11 < n11.length; ) {
          var a11;
          let e13 = n11[r11];
          t11.push(["string" == typeof (a11 = e13[0]) ? RegExp((function(e14) {
            if ("string" != typeof e14) throw TypeError("Expected a string");
            return e14.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
          })(a11), "g") : a11, /* @__PURE__ */ (function(e14) {
            return "function" == typeof e14 ? e14 : function() {
              return e14;
            };
          })(e13[1])]);
        }
        return t11;
      })(t10), i10 = -1;
      for (; ++i10 < a10.length; ) y(e11, "text", s10);
      function s10(e12, t11) {
        let n11, s11 = -1;
        for (; ++s11 < t11.length; ) {
          let e13 = t11[s11], a11 = n11 ? n11.children : void 0;
          if (r10(e13, a11 ? a11.indexOf(e13) : void 0, n11)) return;
          n11 = e13;
        }
        if (n11) return (function(e13, t12) {
          let n12 = t12[t12.length - 1], r11 = a10[i10][0], s12 = a10[i10][1], o10 = 0, l10 = n12.children.indexOf(e13), c4 = false, u2 = [];
          r11.lastIndex = 0;
          let d2 = r11.exec(e13.value);
          for (; d2; ) {
            let n13 = d2.index, a11 = { index: d2.index, input: d2.input, stack: [...t12, e13] }, i11 = s12(...d2, a11);
            if ("string" == typeof i11 && (i11 = i11.length > 0 ? { type: "text", value: i11 } : void 0), false === i11 ? r11.lastIndex = n13 + 1 : (o10 !== n13 && u2.push({ type: "text", value: e13.value.slice(o10, n13) }), Array.isArray(i11) ? u2.push(...i11) : i11 && u2.push(i11), o10 = n13 + d2[0].length, c4 = true), !r11.global) break;
            d2 = r11.exec(e13.value);
          }
          return c4 ? (o10 < e13.value.length && u2.push({ type: "text", value: e13.value.slice(o10) }), n12.children.splice(l10, 1, ...u2)) : u2 = [e13], l10 + u2.length;
        })(e12, t11);
      }
    })(e10, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, rb], [/([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/g, rk]], { ignore: ["link", "linkReference"] });
  }
  function rb(e10, t10, n10, r10, a10) {
    let i10 = "";
    if (!rN(a10) || (/^w/i.test(t10) && (n10 = t10 + n10, t10 = "", i10 = "http://"), !(function(e11) {
      let t11 = e11.split(".");
      return !(t11.length < 2 || t11[t11.length - 1] && (/_/.test(t11[t11.length - 1]) || !/[a-zA-Z\d]/.test(t11[t11.length - 1])) || t11[t11.length - 2] && (/_/.test(t11[t11.length - 2]) || !/[a-zA-Z\d]/.test(t11[t11.length - 2])));
    })(n10))) return false;
    let s10 = (function(e11) {
      let t11 = /[!"&'),.:;<>?\]}]+$/.exec(e11);
      if (!t11) return [e11, void 0];
      e11 = e11.slice(0, t11.index);
      let n11 = t11[0], r11 = n11.indexOf(")"), a11 = (0, rd.D)(e11, "("), i11 = (0, rd.D)(e11, ")");
      for (; -1 !== r11 && a11 > i11; ) e11 += n11.slice(0, r11 + 1), r11 = (n11 = n11.slice(r11 + 1)).indexOf(")"), i11++;
      return [e11, n11];
    })(n10 + r10);
    if (!s10[0]) return false;
    let o10 = { type: "link", title: null, url: i10 + t10 + s10[0], children: [{ type: "text", value: t10 + s10[0] }] };
    return s10[1] ? [o10, { type: "text", value: s10[1] }] : o10;
  }
  function rk(e10, t10, n10, r10) {
    return !(!rN(r10, true) || /[-\d_]$/.test(n10)) && { type: "link", title: null, url: "mailto:" + t10 + "@" + n10, children: [{ type: "text", value: t10 + "@" + n10 }] };
  }
  function rN(e10, t10) {
    let n10 = e10.input.charCodeAt(e10.index - 1);
    return (0 === e10.index || nK(n10) || nX(n10)) && (!t10 || 47 !== n10);
  }
  function rC(e10) {
    return e10.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
  }
  function rS() {
    this.buffer();
  }
  function rI(e10) {
    this.enter({ type: "footnoteReference", identifier: "", label: "" }, e10);
  }
  function ry() {
    this.buffer();
  }
  function rD(e10) {
    this.enter({ type: "footnoteDefinition", identifier: "", label: "", children: [] }, e10);
  }
  function rR(e10) {
    let t10 = this.resume(), n10 = this.stack[this.stack.length - 1];
    n10.type, n10.identifier = rC(this.sliceSerialize(e10)).toLowerCase(), n10.label = t10;
  }
  function rx(e10) {
    this.exit(e10);
  }
  function rO(e10) {
    let t10 = this.resume(), n10 = this.stack[this.stack.length - 1];
    n10.type, n10.identifier = rC(this.sliceSerialize(e10)).toLowerCase(), n10.label = t10;
  }
  function rL(e10) {
    this.exit(e10);
  }
  function rv(e10, t10, n10, r10) {
    let a10 = n10.createTracker(r10), i10 = a10.move("[^"), s10 = n10.enter("footnoteReference"), o10 = n10.enter("reference");
    return i10 += a10.move(n10.safe(n10.associationId(e10), { after: "]", before: i10 })), o10(), s10(), i10 += a10.move("]");
  }
  function rM(e10, t10, n10) {
    return 0 === t10 ? e10 : rP(e10, t10, n10);
  }
  function rP(e10, t10, n10) {
    return (n10 ? "" : "    ") + e10;
  }
  rv.peek = function() {
    return "[";
  };
  let rw = ["autolink", "destinationLiteral", "destinationRaw", "reference", "titleQuote", "titleApostrophe"];
  function rF(e10) {
    this.enter({ type: "delete", children: [] }, e10);
  }
  function rB(e10) {
    this.exit(e10);
  }
  function rH(e10, t10, n10, r10) {
    let a10 = n10.createTracker(r10), i10 = n10.enter("strikethrough"), s10 = a10.move("~~");
    return s10 += n10.containerPhrasing(e10, { ...a10.current(), before: s10, after: "~" }), s10 += a10.move("~~"), i10(), s10;
  }
  function rU(e10) {
    return e10.length;
  }
  function rG(e10) {
    let t10 = "string" == typeof e10 ? e10.codePointAt(0) : 0;
    return 67 === t10 || 99 === t10 ? 99 : 76 === t10 || 108 === t10 ? 108 : 114 * (82 === t10 || 114 === t10);
  }
  rH.peek = function() {
    return "~";
  };
  function rj(e10, t10, n10) {
    if ("string" == typeof t10 && (t10 = [t10]), !t10 || 0 === t10.length) return n10;
    let r10 = -1;
    for (; ++r10 < t10.length; ) if (e10.includes(t10[r10])) return true;
    return false;
  }
  function rz(e10) {
    let t10 = e10.options.quote || '"';
    if ('"' !== t10 && "'" !== t10) throw Error("Cannot serialize title with `" + t10 + "` for `options.quote`, expected `\"`, or `'`");
    return t10;
  }
  function rY(e10) {
    return "&#x" + e10.toString(16).toUpperCase() + ";";
  }
  function rq(e10) {
    return null === e10 || nW(e10) || nK(e10) ? 1 : nX(e10) ? 2 : void 0;
  }
  function rV(e10, t10, n10) {
    let r10 = rq(e10), a10 = rq(t10);
    return void 0 === r10 ? void 0 === a10 ? "_" === n10 ? { inside: true, outside: true } : { inside: false, outside: false } : 1 === a10 ? { inside: true, outside: true } : { inside: false, outside: true } : 1 === r10 ? void 0 === a10 ? { inside: false, outside: false } : 1 === a10 ? { inside: true, outside: true } : { inside: false, outside: false } : void 0 === a10 ? { inside: false, outside: false } : 1 === a10 ? { inside: true, outside: false } : { inside: false, outside: false };
  }
  let rW = {};
  function rQ(e10, t10) {
    let n10 = t10 || rW;
    return rX(e10, "boolean" != typeof n10.includeImageAlt || n10.includeImageAlt, "boolean" != typeof n10.includeHtml || n10.includeHtml);
  }
  function rX(e10, t10, n10) {
    var r10;
    if ((r10 = e10) && "object" == typeof r10) {
      if ("value" in e10) return "html" !== e10.type || n10 ? e10.value : "";
      if (t10 && "alt" in e10 && e10.alt) return e10.alt;
      if ("children" in e10) return rK(e10.children, t10, n10);
    }
    return Array.isArray(e10) ? rK(e10, t10, n10) : "";
  }
  function rK(e10, t10, n10) {
    let r10 = [], a10 = -1;
    for (; ++a10 < e10.length; ) r10[a10] = rX(e10[a10], t10, n10);
    return r10.join("");
  }
  function r$(e10, t10, n10) {
    let r10 = e10.value || "", a10 = "`", i10 = -1;
    for (; RegExp("(^|[^`])" + a10 + "([^`]|$)").test(r10); ) a10 += "`";
    for (/[^ \r\n]/.test(r10) && (/^[ \r\n]/.test(r10) && /[ \r\n]$/.test(r10) || /^`|`$/.test(r10)) && (r10 = " " + r10 + " "); ++i10 < n10.unsafe.length; ) {
      let e11, t11 = n10.unsafe[i10], a11 = n10.compilePattern(t11);
      if (t11.atBreak) for (; e11 = a11.exec(r10); ) {
        let t12 = e11.index;
        10 === r10.charCodeAt(t12) && 13 === r10.charCodeAt(t12 - 1) && t12--, r10 = r10.slice(0, t12) + " " + r10.slice(e11.index + 1);
      }
    }
    return a10 + r10 + a10;
  }
  function rJ(e10, t10) {
    let n10 = rQ(e10);
    return !!(!t10.options.resourceLink && e10.url && !e10.title && e10.children && 1 === e10.children.length && "text" === e10.children[0].type && (n10 === e10.url || "mailto:" + n10 === e10.url) && /^[a-z][a-z+.-]+:/i.test(e10.url) && !/[\0- <>\u007F]/.test(e10.url));
  }
  r$.peek = function() {
    return "`";
  };
  k(["break", "delete", "emphasis", "footnote", "footnoteReference", "image", "imageReference", "inlineCode", "inlineMath", "link", "linkReference", "mdxJsxTextElement", "mdxTextExpression", "strong", "text", "textDirective"]);
  let rZ = { inlineCode: r$, listItem: function(e10, t10, n10, r10) {
    let a10 = (function(e11) {
      let t11 = e11.options.listItemIndent || "one";
      if ("tab" !== t11 && "one" !== t11 && "mixed" !== t11) throw Error("Cannot serialize items with `" + t11 + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
      return t11;
    })(n10), i10 = n10.bulletCurrent || (function(e11) {
      let t11 = e11.options.bullet || "*";
      if ("*" !== t11 && "+" !== t11 && "-" !== t11) throw Error("Cannot serialize items with `" + t11 + "` for `options.bullet`, expected `*`, `+`, or `-`");
      return t11;
    })(n10);
    t10 && "list" === t10.type && t10.ordered && (i10 = ("number" == typeof t10.start && t10.start > -1 ? t10.start : 1) + (false === n10.options.incrementListMarker ? 0 : t10.children.indexOf(e10)) + i10);
    let s10 = i10.length + 1;
    ("tab" === a10 || "mixed" === a10 && (t10 && "list" === t10.type && t10.spread || e10.spread)) && (s10 = 4 * Math.ceil(s10 / 4));
    let o10 = n10.createTracker(r10);
    o10.move(i10 + " ".repeat(s10 - i10.length)), o10.shift(s10);
    let l10 = n10.enter("listItem"), c4 = n10.indentLines(n10.containerFlow(e10, o10.current()), function(e11, t11, n11) {
      return t11 ? (n11 ? "" : " ".repeat(s10)) + e11 : (n11 ? i10 : i10 + " ".repeat(s10 - i10.length)) + e11;
    });
    return l10(), c4;
  } };
  function r1(e10) {
    let t10 = e10._align;
    this.enter({ type: "table", align: t10.map(function(e11) {
      return "none" === e11 ? null : e11;
    }), children: [] }, e10), this.data.inTable = true;
  }
  function r0(e10) {
    this.exit(e10), this.data.inTable = void 0;
  }
  function r2(e10) {
    this.enter({ type: "tableRow", children: [] }, e10);
  }
  function r3(e10) {
    this.exit(e10);
  }
  function r5(e10) {
    this.enter({ type: "tableCell", children: [] }, e10);
  }
  function r8(e10) {
    let t10 = this.resume();
    this.data.inTable && (t10 = t10.replace(/\\([\\|])/g, r9));
    let n10 = this.stack[this.stack.length - 1];
    n10.type, n10.value = t10, this.exit(e10);
  }
  function r9(e10, t10) {
    return "|" === t10 ? t10 : e10;
  }
  function r4(e10) {
    let t10 = this.stack[this.stack.length - 2];
    t10.type, t10.checked = "taskListCheckValueChecked" === e10.type;
  }
  function r6(e10) {
    let t10 = this.stack[this.stack.length - 2];
    if (t10 && "listItem" === t10.type && "boolean" == typeof t10.checked) {
      let e11 = this.stack[this.stack.length - 1];
      e11.type;
      let n10 = e11.children[0];
      if (n10 && "text" === n10.type) {
        let r10, a10 = t10.children, i10 = -1;
        for (; ++i10 < a10.length; ) {
          let e12 = a10[i10];
          if ("paragraph" === e12.type) {
            r10 = e12;
            break;
          }
        }
        r10 === e11 && (n10.value = n10.value.slice(1), 0 === n10.value.length ? e11.children.shift() : e11.position && n10.position && "number" == typeof n10.position.start.offset && (n10.position.start.column++, n10.position.start.offset++, e11.position.start = Object.assign({}, n10.position.start)));
      }
    }
    this.exit(e10);
  }
  function r7(e10, t10, n10, r10) {
    let a10 = e10.children[0], i10 = "boolean" == typeof e10.checked && a10 && "paragraph" === a10.type, s10 = "[" + (e10.checked ? "x" : " ") + "] ", o10 = n10.createTracker(r10);
    i10 && o10.move(s10);
    let l10 = rZ.listItem(e10, t10, n10, { ...r10, ...o10.current() });
    return i10 && (l10 = l10.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, function(e11) {
      return e11 + s10;
    })), l10;
  }
  let ae = {}.hasOwnProperty;
  function at(e10) {
    let t10 = {}, n10 = -1;
    for (; ++n10 < e10.length; ) !(function(e11, t11) {
      let n11;
      for (n11 in t11) {
        let r10, a10 = (ae.call(e11, n11) ? e11[n11] : void 0) || (e11[n11] = {}), i10 = t11[n11];
        if (i10) for (r10 in i10) {
          ae.call(a10, r10) || (a10[r10] = []);
          let e12 = i10[r10];
          !(function(e13, t12) {
            let n12 = -1, r11 = [];
            for (; ++n12 < t12.length; ) ("after" === t12[n12].add ? e13 : r11).push(t12[n12]);
            ri(e13, 0, 0, r11);
          })(a10[r10], Array.isArray(e12) ? e12 : e12 ? [e12] : []);
        }
      }
    })(t10, e10[n10]);
    return t10;
  }
  let an = { tokenize: function(e10, t10, n10) {
    let r10 = 0;
    return function t11(i10) {
      return (87 === i10 || 119 === i10) && r10 < 3 ? (r10++, e10.consume(i10), t11) : 46 === i10 && 3 === r10 ? (e10.consume(i10), a10) : n10(i10);
    };
    function a10(e11) {
      return null === e11 ? n10(e11) : t10(e11);
    }
  }, partial: true }, ar = { tokenize: function(e10, t10, n10) {
    let r10, a10, i10;
    return s10;
    function s10(t11) {
      return 46 === t11 || 95 === t11 ? e10.check(ai, l10, o10)(t11) : null === t11 || nW(t11) || nK(t11) || 45 !== t11 && nX(t11) ? l10(t11) : (i10 = true, e10.consume(t11), s10);
    }
    function o10(t11) {
      return 95 === t11 ? r10 = true : (a10 = r10, r10 = void 0), e10.consume(t11), s10;
    }
    function l10(e11) {
      return a10 || r10 || !i10 ? n10(e11) : t10(e11);
    }
  }, partial: true }, aa = { tokenize: function(e10, t10) {
    let n10 = 0, r10 = 0;
    return a10;
    function a10(s10) {
      return 40 === s10 ? (n10++, e10.consume(s10), a10) : 41 === s10 && r10 < n10 ? i10(s10) : 33 === s10 || 34 === s10 || 38 === s10 || 39 === s10 || 41 === s10 || 42 === s10 || 44 === s10 || 46 === s10 || 58 === s10 || 59 === s10 || 60 === s10 || 63 === s10 || 93 === s10 || 95 === s10 || 126 === s10 ? e10.check(ai, t10, i10)(s10) : null === s10 || nW(s10) || nK(s10) ? t10(s10) : (e10.consume(s10), a10);
    }
    function i10(t11) {
      return 41 === t11 && r10++, e10.consume(t11), a10;
    }
  }, partial: true }, ai = { tokenize: function(e10, t10, n10) {
    return r10;
    function r10(s10) {
      return 33 === s10 || 34 === s10 || 39 === s10 || 41 === s10 || 42 === s10 || 44 === s10 || 46 === s10 || 58 === s10 || 59 === s10 || 63 === s10 || 95 === s10 || 126 === s10 ? (e10.consume(s10), r10) : 38 === s10 ? (e10.consume(s10), i10) : 93 === s10 ? (e10.consume(s10), a10) : 60 === s10 || null === s10 || nW(s10) || nK(s10) ? t10(s10) : n10(s10);
    }
    function a10(e11) {
      return null === e11 || 40 === e11 || 91 === e11 || nW(e11) || nK(e11) ? t10(e11) : r10(e11);
    }
    function i10(t11) {
      return nH(t11) ? (function t12(a11) {
        return 59 === a11 ? (e10.consume(a11), r10) : nH(a11) ? (e10.consume(a11), t12) : n10(a11);
      })(t11) : n10(t11);
    }
  }, partial: true }, as = { tokenize: function(e10, t10, n10) {
    return function(t11) {
      return e10.consume(t11), r10;
    };
    function r10(e11) {
      return nU(e11) ? n10(e11) : t10(e11);
    }
  }, partial: true }, ao = { name: "wwwAutolink", tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return 87 !== t11 && 119 !== t11 || !ah.call(r10, r10.previous) || aE(r10.events) ? n10(t11) : (e10.enter("literalAutolink"), e10.enter("literalAutolinkWww"), e10.check(an, e10.attempt(ar, e10.attempt(aa, a10), n10), n10)(t11));
    };
    function a10(n11) {
      return e10.exit("literalAutolinkWww"), e10.exit("literalAutolink"), t10(n11);
    }
  }, previous: ah }, al = { name: "protocolAutolink", tokenize: function(e10, t10, n10) {
    let r10 = this, a10 = "", i10 = false;
    return function(t11) {
      return (72 === t11 || 104 === t11) && ap.call(r10, r10.previous) && !aE(r10.events) ? (e10.enter("literalAutolink"), e10.enter("literalAutolinkHttp"), a10 += String.fromCodePoint(t11), e10.consume(t11), s10) : n10(t11);
    };
    function s10(t11) {
      if (nH(t11) && a10.length < 5) return a10 += String.fromCodePoint(t11), e10.consume(t11), s10;
      if (58 === t11) {
        let n11 = a10.toLowerCase();
        if ("http" === n11 || "https" === n11) return e10.consume(t11), o10;
      }
      return n10(t11);
    }
    function o10(t11) {
      return 47 === t11 ? (e10.consume(t11), i10) ? l10 : (i10 = true, o10) : n10(t11);
    }
    function l10(t11) {
      return null === t11 || nj(t11) || nW(t11) || nK(t11) || nX(t11) ? n10(t11) : e10.attempt(ar, e10.attempt(aa, c4), n10)(t11);
    }
    function c4(n11) {
      return e10.exit("literalAutolinkHttp"), e10.exit("literalAutolink"), t10(n11);
    }
  }, previous: ap }, ac = { name: "emailAutolink", tokenize: function(e10, t10, n10) {
    let r10, a10, i10 = this;
    return function(t11) {
      return !af(t11) || !am.call(i10, i10.previous) || aE(i10.events) ? n10(t11) : (e10.enter("literalAutolink"), e10.enter("literalAutolinkEmail"), (function t12(r11) {
        return af(r11) ? (e10.consume(r11), t12) : 64 === r11 ? (e10.consume(r11), s10) : n10(r11);
      })(t11));
    };
    function s10(t11) {
      return 46 === t11 ? e10.check(as, l10, o10)(t11) : 45 === t11 || 95 === t11 || nU(t11) ? (a10 = true, e10.consume(t11), s10) : l10(t11);
    }
    function o10(t11) {
      return e10.consume(t11), r10 = true, s10;
    }
    function l10(s11) {
      return a10 && r10 && nH(i10.previous) ? (e10.exit("literalAutolinkEmail"), e10.exit("literalAutolink"), t10(s11)) : n10(s11);
    }
  }, previous: am }, au = {}, ad = 48;
  for (; ad < 123; ) au[ad] = ac, 58 == ++ad ? ad = 65 : 91 === ad && (ad = 97);
  function ah(e10) {
    return null === e10 || 40 === e10 || 42 === e10 || 95 === e10 || 91 === e10 || 93 === e10 || 126 === e10 || nW(e10);
  }
  function ap(e10) {
    return !nH(e10);
  }
  function am(e10) {
    return !(47 === e10 || af(e10));
  }
  function af(e10) {
    return 43 === e10 || 45 === e10 || 46 === e10 || 95 === e10 || nU(e10);
  }
  function aE(e10) {
    let t10 = e10.length, n10 = false;
    for (; t10--; ) {
      let r10 = e10[t10][1];
      if (("labelLink" === r10.type || "labelImage" === r10.type) && !r10._balanced) {
        n10 = true;
        break;
      }
      if (r10._gfmAutolinkLiteralWalkedInto) {
        n10 = false;
        break;
      }
    }
    return e10.length > 0 && !n10 && (e10[e10.length - 1][1]._gfmAutolinkLiteralWalkedInto = true), n10;
  }
  function aT(e10, t10, n10, r10) {
    let a10 = r10 ? r10 - 1 : Number.POSITIVE_INFINITY, i10 = 0;
    return function(r11) {
      return nQ(r11) ? (e10.enter(n10), (function r12(s10) {
        return nQ(s10) && i10++ < a10 ? (e10.consume(s10), r12) : (e10.exit(n10), t10(s10));
      })(r11)) : t10(r11);
    };
  }
  au[43] = ac, au[45] = ac, au[46] = ac, au[95] = ac, au[72] = [ac, al], au[104] = [ac, al], au[87] = [ac, ao], au[119] = [ac, ao];
  let ag = { partial: true, tokenize: function(e10, t10, n10) {
    return function(t11) {
      return nQ(t11) ? aT(e10, r10, "linePrefix")(t11) : r10(t11);
    };
    function r10(e11) {
      return null === e11 || nV(e11) ? t10(e11) : n10(e11);
    }
  } }, aA = { tokenize: function(e10, t10, n10) {
    let r10 = this;
    return aT(e10, function(e11) {
      let a10 = r10.events[r10.events.length - 1];
      return a10 && "gfmFootnoteDefinitionIndent" === a10[1].type && 4 === a10[2].sliceSerialize(a10[1], true).length ? t10(e11) : n10(e11);
    }, "gfmFootnoteDefinitionIndent", 5);
  }, partial: true };
  function a_(e10, t10, n10) {
    let r10, a10 = this, i10 = a10.events.length, s10 = a10.parser.gfmFootnotes || (a10.parser.gfmFootnotes = []);
    for (; i10--; ) {
      let e11 = a10.events[i10][1];
      if ("labelImage" === e11.type) {
        r10 = e11;
        break;
      }
      if ("gfmFootnoteCall" === e11.type || "labelLink" === e11.type || "label" === e11.type || "image" === e11.type || "link" === e11.type) break;
    }
    return function(i11) {
      if (!r10 || !r10._balanced) return n10(i11);
      let o10 = rC(a10.sliceSerialize({ start: r10.end, end: a10.now() }));
      return 94 === o10.codePointAt(0) && s10.includes(o10.slice(1)) ? (e10.enter("gfmFootnoteCallLabelMarker"), e10.consume(i11), e10.exit("gfmFootnoteCallLabelMarker"), t10(i11)) : n10(i11);
    };
  }
  function ab(e10, t10) {
    let n10 = e10.length;
    for (; n10--; ) if ("labelImage" === e10[n10][1].type && "enter" === e10[n10][0]) {
      e10[n10][1];
      break;
    }
    e10[n10 + 1][1].type = "data", e10[n10 + 3][1].type = "gfmFootnoteCallLabelMarker";
    let r10 = { type: "gfmFootnoteCall", start: Object.assign({}, e10[n10 + 3][1].start), end: Object.assign({}, e10[e10.length - 1][1].end) }, a10 = { type: "gfmFootnoteCallMarker", start: Object.assign({}, e10[n10 + 3][1].end), end: Object.assign({}, e10[n10 + 3][1].end) };
    a10.end.column++, a10.end.offset++, a10.end._bufferIndex++;
    let i10 = { type: "gfmFootnoteCallString", start: Object.assign({}, a10.end), end: Object.assign({}, e10[e10.length - 1][1].start) }, s10 = { type: "chunkString", contentType: "string", start: Object.assign({}, i10.start), end: Object.assign({}, i10.end) }, o10 = [e10[n10 + 1], e10[n10 + 2], ["enter", r10, t10], e10[n10 + 3], e10[n10 + 4], ["enter", a10, t10], ["exit", a10, t10], ["enter", i10, t10], ["enter", s10, t10], ["exit", s10, t10], ["exit", i10, t10], e10[e10.length - 2], e10[e10.length - 1], ["exit", r10, t10]];
    return e10.splice(n10, e10.length - n10 + 1, ...o10), e10;
  }
  function ak(e10, t10, n10) {
    let r10, a10 = this, i10 = a10.parser.gfmFootnotes || (a10.parser.gfmFootnotes = []), s10 = 0;
    return function(t11) {
      return e10.enter("gfmFootnoteCall"), e10.enter("gfmFootnoteCallLabelMarker"), e10.consume(t11), e10.exit("gfmFootnoteCallLabelMarker"), o10;
    };
    function o10(t11) {
      return 94 !== t11 ? n10(t11) : (e10.enter("gfmFootnoteCallMarker"), e10.consume(t11), e10.exit("gfmFootnoteCallMarker"), e10.enter("gfmFootnoteCallString"), e10.enter("chunkString").contentType = "string", l10);
    }
    function l10(o11) {
      if (s10 > 999 || 93 === o11 && !r10 || null === o11 || 91 === o11 || nW(o11)) return n10(o11);
      if (93 === o11) {
        e10.exit("chunkString");
        let r11 = e10.exit("gfmFootnoteCallString");
        return i10.includes(rC(a10.sliceSerialize(r11))) ? (e10.enter("gfmFootnoteCallLabelMarker"), e10.consume(o11), e10.exit("gfmFootnoteCallLabelMarker"), e10.exit("gfmFootnoteCall"), t10) : n10(o11);
      }
      return nW(o11) || (r10 = true), s10++, e10.consume(o11), 92 === o11 ? c4 : l10;
    }
    function c4(t11) {
      return 91 === t11 || 92 === t11 || 93 === t11 ? (e10.consume(t11), s10++, l10) : l10(t11);
    }
  }
  function aN(e10, t10, n10) {
    let r10, a10, i10 = this, s10 = i10.parser.gfmFootnotes || (i10.parser.gfmFootnotes = []), o10 = 0;
    return function(t11) {
      return e10.enter("gfmFootnoteDefinition")._container = true, e10.enter("gfmFootnoteDefinitionLabel"), e10.enter("gfmFootnoteDefinitionLabelMarker"), e10.consume(t11), e10.exit("gfmFootnoteDefinitionLabelMarker"), l10;
    };
    function l10(t11) {
      return 94 === t11 ? (e10.enter("gfmFootnoteDefinitionMarker"), e10.consume(t11), e10.exit("gfmFootnoteDefinitionMarker"), e10.enter("gfmFootnoteDefinitionLabelString"), e10.enter("chunkString").contentType = "string", c4) : n10(t11);
    }
    function c4(t11) {
      if (o10 > 999 || 93 === t11 && !a10 || null === t11 || 91 === t11 || nW(t11)) return n10(t11);
      if (93 === t11) {
        e10.exit("chunkString");
        let n11 = e10.exit("gfmFootnoteDefinitionLabelString");
        return r10 = rC(i10.sliceSerialize(n11)), e10.enter("gfmFootnoteDefinitionLabelMarker"), e10.consume(t11), e10.exit("gfmFootnoteDefinitionLabelMarker"), e10.exit("gfmFootnoteDefinitionLabel"), d2;
      }
      return nW(t11) || (a10 = true), o10++, e10.consume(t11), 92 === t11 ? u2 : c4;
    }
    function u2(t11) {
      return 91 === t11 || 92 === t11 || 93 === t11 ? (e10.consume(t11), o10++, c4) : c4(t11);
    }
    function d2(t11) {
      return 58 === t11 ? (e10.enter("definitionMarker"), e10.consume(t11), e10.exit("definitionMarker"), s10.includes(r10) || s10.push(r10), aT(e10, h2, "gfmFootnoteDefinitionWhitespace")) : n10(t11);
    }
    function h2(e11) {
      return t10(e11);
    }
  }
  function aC(e10, t10, n10) {
    return e10.check(ag, t10, e10.attempt(aA, t10, n10));
  }
  function aS(e10) {
    e10.exit("gfmFootnoteDefinition");
  }
  class aI {
    constructor() {
      this.map = [];
    }
    add(e10, t10, n10) {
      !(function(e11, t11, n11, r10) {
        let a10 = 0;
        if (0 !== n11 || 0 !== r10.length) {
          for (; a10 < e11.map.length; ) {
            if (e11.map[a10][0] === t11) {
              e11.map[a10][1] += n11, e11.map[a10][2].push(...r10);
              return;
            }
            a10 += 1;
          }
          e11.map.push([t11, n11, r10]);
        }
      })(this, e10, t10, n10);
    }
    consume(e10) {
      if (this.map.sort(function(e11, t11) {
        return e11[0] - t11[0];
      }), 0 === this.map.length) return;
      let t10 = this.map.length, n10 = [];
      for (; t10 > 0; ) t10 -= 1, n10.push(e10.slice(this.map[t10][0] + this.map[t10][1]), this.map[t10][2]), e10.length = this.map[t10][0];
      n10.push(e10.slice()), e10.length = 0;
      let r10 = n10.pop();
      for (; r10; ) {
        for (let t11 of r10) e10.push(t11);
        r10 = n10.pop();
      }
      this.map.length = 0;
    }
  }
  function ay(e10, t10, n10) {
    let r10, a10 = this, i10 = 0, s10 = 0;
    return function(e11) {
      let t11 = a10.events.length - 1;
      for (; t11 > -1; ) {
        let e12 = a10.events[t11][1].type;
        if ("lineEnding" === e12 || "linePrefix" === e12) t11--;
        else break;
      }
      let r11 = t11 > -1 ? a10.events[t11][1].type : null, i11 = "tableHead" === r11 || "tableRow" === r11 ? g2 : o10;
      return i11 === g2 && a10.parser.lazy[a10.now().line] ? n10(e11) : i11(e11);
    };
    function o10(t11) {
      var n11;
      return e10.enter("tableHead"), e10.enter("tableRow"), 124 === (n11 = t11) || (r10 = true, s10 += 1), l10(n11);
    }
    function l10(t11) {
      return null === t11 ? n10(t11) : nV(t11) ? s10 > 1 ? (s10 = 0, a10.interrupt = true, e10.exit("tableRow"), e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), d2) : n10(t11) : nQ(t11) ? aT(e10, l10, "whitespace")(t11) : (s10 += 1, r10 && (r10 = false, i10 += 1), 124 === t11) ? (e10.enter("tableCellDivider"), e10.consume(t11), e10.exit("tableCellDivider"), r10 = true, l10) : (e10.enter("data"), c4(t11));
    }
    function c4(t11) {
      return null === t11 || 124 === t11 || nW(t11) ? (e10.exit("data"), l10(t11)) : (e10.consume(t11), 92 === t11 ? u2 : c4);
    }
    function u2(t11) {
      return 92 === t11 || 124 === t11 ? (e10.consume(t11), c4) : c4(t11);
    }
    function d2(t11) {
      return (a10.interrupt = false, a10.parser.lazy[a10.now().line]) ? n10(t11) : (e10.enter("tableDelimiterRow"), r10 = false, nQ(t11)) ? aT(e10, h2, "linePrefix", a10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t11) : h2(t11);
    }
    function h2(t11) {
      return 45 === t11 || 58 === t11 ? m2(t11) : 124 === t11 ? (r10 = true, e10.enter("tableCellDivider"), e10.consume(t11), e10.exit("tableCellDivider"), p2) : n10(t11);
    }
    function p2(t11) {
      return nQ(t11) ? aT(e10, m2, "whitespace")(t11) : m2(t11);
    }
    function m2(t11) {
      return 58 === t11 ? (s10 += 1, r10 = true, e10.enter("tableDelimiterMarker"), e10.consume(t11), e10.exit("tableDelimiterMarker"), f2) : 45 === t11 ? (s10 += 1, f2(t11)) : null === t11 || nV(t11) ? T2(t11) : n10(t11);
    }
    function f2(t11) {
      return 45 === t11 ? (e10.enter("tableDelimiterFiller"), (function t12(n11) {
        return 45 === n11 ? (e10.consume(n11), t12) : 58 === n11 ? (r10 = true, e10.exit("tableDelimiterFiller"), e10.enter("tableDelimiterMarker"), e10.consume(n11), e10.exit("tableDelimiterMarker"), E2) : (e10.exit("tableDelimiterFiller"), E2(n11));
      })(t11)) : n10(t11);
    }
    function E2(t11) {
      return nQ(t11) ? aT(e10, T2, "whitespace")(t11) : T2(t11);
    }
    function T2(a11) {
      if (124 === a11) return h2(a11);
      if (null === a11 || nV(a11)) return r10 && i10 === s10 ? (e10.exit("tableDelimiterRow"), e10.exit("tableHead"), t10(a11)) : n10(a11);
      return n10(a11);
    }
    function g2(t11) {
      return e10.enter("tableRow"), A2(t11);
    }
    function A2(n11) {
      return 124 === n11 ? (e10.enter("tableCellDivider"), e10.consume(n11), e10.exit("tableCellDivider"), A2) : null === n11 || nV(n11) ? (e10.exit("tableRow"), t10(n11)) : nQ(n11) ? aT(e10, A2, "whitespace")(n11) : (e10.enter("data"), _2(n11));
    }
    function _2(t11) {
      return null === t11 || 124 === t11 || nW(t11) ? (e10.exit("data"), A2(t11)) : (e10.consume(t11), 92 === t11 ? b2 : _2);
    }
    function b2(t11) {
      return 92 === t11 || 124 === t11 ? (e10.consume(t11), _2) : _2(t11);
    }
  }
  function aD(e10, t10) {
    let n10, r10, a10, i10 = -1, s10 = true, o10 = 0, l10 = [0, 0, 0, 0], c4 = [0, 0, 0, 0], u2 = false, d2 = 0, h2 = new aI();
    for (; ++i10 < e10.length; ) {
      let p2 = e10[i10], m2 = p2[1];
      "enter" === p2[0] ? "tableHead" === m2.type ? (u2 = false, 0 !== d2 && (ax(h2, t10, d2, n10, r10), r10 = void 0, d2 = 0), n10 = { type: "table", start: Object.assign({}, m2.start), end: Object.assign({}, m2.end) }, h2.add(i10, 0, [["enter", n10, t10]])) : "tableRow" === m2.type || "tableDelimiterRow" === m2.type ? (s10 = true, a10 = void 0, l10 = [0, 0, 0, 0], c4 = [0, i10 + 1, 0, 0], u2 && (u2 = false, r10 = { type: "tableBody", start: Object.assign({}, m2.start), end: Object.assign({}, m2.end) }, h2.add(i10, 0, [["enter", r10, t10]])), o10 = "tableDelimiterRow" === m2.type ? 2 : r10 ? 3 : 1) : o10 && ("data" === m2.type || "tableDelimiterMarker" === m2.type || "tableDelimiterFiller" === m2.type) ? (s10 = false, 0 === c4[2] && (0 !== l10[1] && (c4[0] = c4[1], a10 = aR(h2, t10, l10, o10, void 0, a10), l10 = [0, 0, 0, 0]), c4[2] = i10)) : "tableCellDivider" === m2.type && (s10 ? s10 = false : (0 !== l10[1] && (c4[0] = c4[1], a10 = aR(h2, t10, l10, o10, void 0, a10)), c4 = [(l10 = c4)[1], i10, 0, 0])) : "tableHead" === m2.type ? (u2 = true, d2 = i10) : "tableRow" === m2.type || "tableDelimiterRow" === m2.type ? (d2 = i10, 0 !== l10[1] ? (c4[0] = c4[1], a10 = aR(h2, t10, l10, o10, i10, a10)) : 0 !== c4[1] && (a10 = aR(h2, t10, c4, o10, i10, a10)), o10 = 0) : o10 && ("data" === m2.type || "tableDelimiterMarker" === m2.type || "tableDelimiterFiller" === m2.type) && (c4[3] = i10);
    }
    for (0 !== d2 && ax(h2, t10, d2, n10, r10), h2.consume(t10.events), i10 = -1; ++i10 < t10.events.length; ) {
      let e11 = t10.events[i10];
      "enter" === e11[0] && "table" === e11[1].type && (e11[1]._align = (function(e12, t11) {
        let n11 = false, r11 = [];
        for (; t11 < e12.length; ) {
          let a11 = e12[t11];
          if (n11) {
            if ("enter" === a11[0]) "tableContent" === a11[1].type && r11.push("tableDelimiterMarker" === e12[t11 + 1][1].type ? "left" : "none");
            else if ("tableContent" === a11[1].type) {
              if ("tableDelimiterMarker" === e12[t11 - 1][1].type) {
                let e13 = r11.length - 1;
                r11[e13] = "left" === r11[e13] ? "center" : "right";
              }
            } else if ("tableDelimiterRow" === a11[1].type) break;
          } else "enter" === a11[0] && "tableDelimiterRow" === a11[1].type && (n11 = true);
          t11 += 1;
        }
        return r11;
      })(t10.events, i10));
    }
    return e10;
  }
  function aR(e10, t10, n10, r10, a10, i10) {
    0 !== n10[0] && (i10.end = Object.assign({}, aO(t10.events, n10[0])), e10.add(n10[0], 0, [["exit", i10, t10]]));
    let s10 = aO(t10.events, n10[1]);
    if (i10 = { type: 1 === r10 ? "tableHeader" : 2 === r10 ? "tableDelimiter" : "tableData", start: Object.assign({}, s10), end: Object.assign({}, s10) }, e10.add(n10[1], 0, [["enter", i10, t10]]), 0 !== n10[2]) {
      let a11 = aO(t10.events, n10[2]), i11 = aO(t10.events, n10[3]), s11 = { type: "tableContent", start: Object.assign({}, a11), end: Object.assign({}, i11) };
      if (e10.add(n10[2], 0, [["enter", s11, t10]]), 2 !== r10) {
        let r11 = t10.events[n10[2]], a12 = t10.events[n10[3]];
        if (r11[1].end = Object.assign({}, a12[1].end), r11[1].type = "chunkText", r11[1].contentType = "text", n10[3] > n10[2] + 1) {
          let t11 = n10[2] + 1, r12 = n10[3] - n10[2] - 1;
          e10.add(t11, r12, []);
        }
      }
      e10.add(n10[3] + 1, 0, [["exit", s11, t10]]);
    }
    return void 0 !== a10 && (i10.end = Object.assign({}, aO(t10.events, a10)), e10.add(a10, 0, [["exit", i10, t10]]), i10 = void 0), i10;
  }
  function ax(e10, t10, n10, r10, a10) {
    let i10 = [], s10 = aO(t10.events, n10);
    a10 && (a10.end = Object.assign({}, s10), i10.push(["exit", a10, t10])), r10.end = Object.assign({}, s10), i10.push(["exit", r10, t10]), e10.add(n10 + 1, 0, i10);
  }
  function aO(e10, t10) {
    let n10 = e10[t10], r10 = "enter" === n10[0] ? "start" : "end";
    return n10[1][r10];
  }
  let aL = { name: "tasklistCheck", tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return null === r10.previous && r10._gfmTasklistFirstContentOfListItem ? (e10.enter("taskListCheck"), e10.enter("taskListCheckMarker"), e10.consume(t11), e10.exit("taskListCheckMarker"), a10) : n10(t11);
    };
    function a10(t11) {
      return nW(t11) ? (e10.enter("taskListCheckValueUnchecked"), e10.consume(t11), e10.exit("taskListCheckValueUnchecked"), i10) : 88 === t11 || 120 === t11 ? (e10.enter("taskListCheckValueChecked"), e10.consume(t11), e10.exit("taskListCheckValueChecked"), i10) : n10(t11);
    }
    function i10(t11) {
      return 93 === t11 ? (e10.enter("taskListCheckMarker"), e10.consume(t11), e10.exit("taskListCheckMarker"), e10.exit("taskListCheck"), s10) : n10(t11);
    }
    function s10(r11) {
      return nV(r11) ? t10(r11) : nQ(r11) ? e10.check({ tokenize: av }, t10, n10)(r11) : n10(r11);
    }
  } };
  function av(e10, t10, n10) {
    return aT(e10, function(e11) {
      return null === e11 ? n10(e11) : t10(e11);
    }, "whitespace");
  }
  let aM = {}, aP = { tokenize: function(e10, t10, n10) {
    let r10 = this, a10 = r10.events[r10.events.length - 1], i10 = a10 && "linePrefix" === a10[1].type ? a10[2].sliceSerialize(a10[1], true).length : 0, s10 = 0;
    return function(t11) {
      return e10.enter("mathFlow"), e10.enter("mathFlowFence"), e10.enter("mathFlowFenceSequence"), (function t12(r11) {
        return 36 === r11 ? (e10.consume(r11), s10++, t12) : s10 < 2 ? n10(r11) : (e10.exit("mathFlowFenceSequence"), aT(e10, o10, "whitespace")(r11));
      })(t11);
    };
    function o10(t11) {
      return null === t11 || nV(t11) ? l10(t11) : (e10.enter("mathFlowFenceMeta"), e10.enter("chunkString", { contentType: "string" }), (function t12(r11) {
        return null === r11 || nV(r11) ? (e10.exit("chunkString"), e10.exit("mathFlowFenceMeta"), l10(r11)) : 36 === r11 ? n10(r11) : (e10.consume(r11), t12);
      })(t11));
    }
    function l10(n11) {
      return (e10.exit("mathFlowFence"), r10.interrupt) ? t10(n11) : e10.attempt(aw, c4, h2)(n11);
    }
    function c4(t11) {
      return e10.attempt({ tokenize: p2, partial: true }, h2, u2)(t11);
    }
    function u2(t11) {
      return (i10 ? aT(e10, d2, "linePrefix", i10 + 1) : d2)(t11);
    }
    function d2(t11) {
      return null === t11 ? h2(t11) : nV(t11) ? e10.attempt(aw, c4, h2)(t11) : (e10.enter("mathFlowValue"), (function t12(n11) {
        return null === n11 || nV(n11) ? (e10.exit("mathFlowValue"), d2(n11)) : (e10.consume(n11), t12);
      })(t11));
    }
    function h2(n11) {
      return e10.exit("mathFlow"), t10(n11);
    }
    function p2(e11, t11, n11) {
      let a11 = 0;
      return aT(e11, function(t12) {
        return e11.enter("mathFlowFence"), e11.enter("mathFlowFenceSequence"), (function t13(r11) {
          return 36 === r11 ? (a11++, e11.consume(r11), t13) : a11 < s10 ? n11(r11) : (e11.exit("mathFlowFenceSequence"), aT(e11, i11, "whitespace")(r11));
        })(t12);
      }, "linePrefix", r10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
      function i11(r11) {
        return null === r11 || nV(r11) ? (e11.exit("mathFlowFence"), t11(r11)) : n11(r11);
      }
    }
  }, concrete: true, name: "mathFlow" }, aw = { tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(n11) {
      return null === n11 ? t10(n11) : (e10.enter("lineEnding"), e10.consume(n11), e10.exit("lineEnding"), a10);
    };
    function a10(e11) {
      return r10.parser.lazy[r10.now().line] ? n10(e11) : t10(e11);
    }
  }, partial: true };
  function aF(e10) {
    let t10, n10, r10 = e10.length - 4, a10 = 3;
    if (("lineEnding" === e10[3][1].type || "space" === e10[a10][1].type) && ("lineEnding" === e10[r10][1].type || "space" === e10[r10][1].type)) {
      for (t10 = a10; ++t10 < r10; ) if ("mathTextData" === e10[t10][1].type) {
        e10[r10][1].type = "mathTextPadding", e10[a10][1].type = "mathTextPadding", a10 += 2, r10 -= 2;
        break;
      }
    }
    for (t10 = a10 - 1, r10++; ++t10 <= r10; ) void 0 === n10 ? t10 !== r10 && "lineEnding" !== e10[t10][1].type && (n10 = t10) : (t10 === r10 || "lineEnding" === e10[t10][1].type) && (e10[n10][1].type = "mathTextData", t10 !== n10 + 2 && (e10[n10][1].end = e10[t10 - 1][1].end, e10.splice(n10 + 2, t10 - n10 - 2), r10 -= t10 - n10 - 2, t10 = n10 + 2), n10 = void 0);
    return e10;
  }
  function aB(e10) {
    return 36 !== e10 || "characterEscape" === this.events[this.events.length - 1][1].type;
  }
  let aH = {};
  function aU(e10) {
    let t10, n10 = e10 || aH, r10 = this.data(), a10 = r10.micromarkExtensions || (r10.micromarkExtensions = []), i10 = r10.fromMarkdownExtensions || (r10.fromMarkdownExtensions = []), s10 = r10.toMarkdownExtensions || (r10.toMarkdownExtensions = []);
    a10.push({ flow: { 36: aP }, text: { 36: (null == (t10 = (n10 || {}).singleDollarTextMath) && (t10 = true), { tokenize: function(e11, n11, r11) {
      let a11, i11, s11 = 0;
      return function(n12) {
        return e11.enter("mathText"), e11.enter("mathTextSequence"), (function n13(a12) {
          return 36 === a12 ? (e11.consume(a12), s11++, n13) : s11 < 2 && !t10 ? r11(a12) : (e11.exit("mathTextSequence"), o10(a12));
        })(n12);
      };
      function o10(t11) {
        return null === t11 ? r11(t11) : 36 === t11 ? (i11 = e11.enter("mathTextSequence"), a11 = 0, (function t12(r12) {
          return 36 === r12 ? (e11.consume(r12), a11++, t12) : a11 === s11 ? (e11.exit("mathTextSequence"), e11.exit("mathText"), n11(r12)) : (i11.type = "mathTextData", l10(r12));
        })(t11)) : 32 === t11 ? (e11.enter("space"), e11.consume(t11), e11.exit("space"), o10) : nV(t11) ? (e11.enter("lineEnding"), e11.consume(t11), e11.exit("lineEnding"), o10) : (e11.enter("mathTextData"), l10(t11));
      }
      function l10(t11) {
        return null === t11 || 32 === t11 || 36 === t11 || nV(t11) ? (e11.exit("mathTextData"), o10(t11)) : (e11.consume(t11), l10);
      }
    }, resolve: aF, previous: aB, name: "mathText" }) } }), i10.push(/* @__PURE__ */ (function() {
      return { enter: { mathFlow: function(e12) {
        this.enter({ type: "math", meta: null, value: "", data: { hName: "pre", hChildren: [{ type: "element", tagName: "code", properties: { className: ["language-math", "math-display"] }, children: [] }] } }, e12);
      }, mathFlowFenceMeta: function() {
        this.buffer();
      }, mathText: function(e12) {
        this.enter({ type: "inlineMath", value: "", data: { hName: "code", hProperties: { className: ["language-math", "math-inline"] }, hChildren: [] } }, e12), this.buffer();
      } }, exit: { mathFlow: function(e12) {
        let t11 = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), n11 = this.stack[this.stack.length - 1];
        n11.type, this.exit(e12), n11.value = t11;
        let r11 = n11.data.hChildren[0];
        r11.type, r11.tagName, r11.children.push({ type: "text", value: t11 }), this.data.mathFlowInside = void 0;
      }, mathFlowFence: function() {
        this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = true);
      }, mathFlowFenceMeta: function() {
        let e12 = this.resume(), t11 = this.stack[this.stack.length - 1];
        t11.type, t11.meta = e12;
      }, mathFlowValue: e11, mathText: function(e12) {
        let t11 = this.resume(), n11 = this.stack[this.stack.length - 1];
        n11.type, this.exit(e12), n11.value = t11, n11.data.hChildren.push({ type: "text", value: t11 });
      }, mathTextData: e11 } };
      function e11(e12) {
        this.config.enter.data.call(this, e12), this.config.exit.data.call(this, e12);
      }
    })()), s10.push((function(e11) {
      let t11 = (e11 || {}).singleDollarTextMath;
      return null == t11 && (t11 = true), n11.peek = function() {
        return "$";
      }, { unsafe: [{ character: "\r", inConstruct: "mathFlowMeta" }, { character: "\n", inConstruct: "mathFlowMeta" }, { character: "$", after: t11 ? void 0 : "\\$", inConstruct: "phrasing" }, { character: "$", inConstruct: "mathFlowMeta" }, { atBreak: true, character: "$", after: "\\$" }], handlers: { math: function(e12, t12, n12, r11) {
        let a11 = e12.value || "", i11 = n12.createTracker(r11), s11 = "$".repeat(Math.max((function(e13, t13) {
          let n13 = String(e13), r12 = n13.indexOf("$"), a12 = r12, i12 = 0, s12 = 0;
          if ("string" != typeof t13) throw TypeError("Expected substring");
          for (; -1 !== r12; ) r12 === a12 ? ++i12 > s12 && (s12 = i12) : i12 = 1, a12 = r12 + t13.length, r12 = n13.indexOf(t13, a12);
          return s12;
        })(a11, "$") + 1, 2)), o10 = n12.enter("mathFlow"), l10 = i11.move(s11);
        if (e12.meta) {
          let t13 = n12.enter("mathFlowMeta");
          l10 += i11.move(n12.safe(e12.meta, { after: "\n", before: l10, encode: ["$"], ...i11.current() })), t13();
        }
        return l10 += i11.move("\n"), a11 && (l10 += i11.move(a11 + "\n")), l10 += i11.move(s11), o10(), l10;
      }, inlineMath: n11 } };
      function n11(e12, n12, r11) {
        let a11 = e12.value || "", i11 = 1;
        for (!t11 && i11++; RegExp("(^|[^$])" + "\\$".repeat(i11) + "([^$]|$)").test(a11); ) i11++;
        let s11 = "$".repeat(i11);
        /[^ \r\n]/.test(a11) && (/^[ \r\n]/.test(a11) && /[ \r\n]$/.test(a11) || /^\$|\$$/.test(a11)) && (a11 = " " + a11 + " ");
        let o10 = -1;
        for (; ++o10 < r11.unsafe.length; ) {
          let e13, t12 = r11.unsafe[o10];
          if (!t12.atBreak) continue;
          let n13 = r11.compilePattern(t12);
          for (; e13 = n13.exec(a11); ) {
            let t13 = e13.index;
            10 === a11.codePointAt(t13) && 13 === a11.codePointAt(t13 - 1) && t13--, a11 = a11.slice(0, t13) + " " + a11.slice(e13.index + 1);
          }
        }
        return s11 + a11 + s11;
      }
    })(n10));
  }
  var aG = /(\*\*)([^*]*?)$/, aj = /(__)([^_]*?)$/, az = /(\*\*\*)([^*]*?)$/, aY = /(\*)([^*]*?)$/, aq = /(_)([^_]*?)$/, aV = /(`)([^`]*?)$/, aW = /(~~)([^~]*?)$/, aQ = /^[\s_~*`]*$/, aX = /^[\s]*[-*+][\s]+$/, aK = /[\p{L}\p{N}_]/u, a$ = /^```[^`\n]*```?$/, aJ = /^\*{4,}$/, aZ = (e10) => {
    if (!e10) return false;
    let t10 = e10.charCodeAt(0);
    return t10 >= 48 && t10 <= 57 || t10 >= 65 && t10 <= 90 || t10 >= 97 && t10 <= 122 || 95 === t10 || aK.test(e10);
  }, a1 = (e10) => {
    let t10 = (e10.match(/```/g) || []).length;
    return t10 > 0 && t10 % 2 == 0 && e10.includes(`
`);
  }, a0 = (e10, t10) => {
    let n10 = 1;
    for (let r10 = t10 - 1; r10 >= 0; r10 -= 1) if ("]" === e10[r10]) n10 += 1;
    else if ("[" === e10[r10] && 0 == (n10 -= 1)) return r10;
    return -1;
  }, a2 = (e10, t10) => {
    let n10 = 1;
    for (let r10 = t10 + 1; r10 < e10.length; r10 += 1) if ("[" === e10[r10]) n10 += 1;
    else if ("]" === e10[r10] && 0 == (n10 -= 1)) return r10;
    return -1;
  }, a3 = (e10, t10) => {
    let n10 = false, r10 = false;
    for (let a10 = 0; a10 < e10.length && a10 < t10; a10 += 1) {
      if ("\\" === e10[a10] && "$" === e10[a10 + 1]) {
        a10 += 1;
        continue;
      }
      "$" === e10[a10] && ("$" === e10[a10 + 1] ? (r10 = !r10, a10 += 1, n10 = false) : r10 || (n10 = !n10));
    }
    return n10 || r10;
  }, a5 = (e10, t10, n10) => {
    if (" " !== n10 && "	" !== n10) return false;
    let r10 = 0;
    for (let n11 = t10 - 1; n11 >= 0; n11 -= 1) if (e10[n11] === `
`) {
      r10 = n11 + 1;
      break;
    }
    for (let n11 = r10; n11 < t10; n11 += 1) if (" " !== e10[n11] && "	" !== e10[n11]) return false;
    return true;
  }, a8 = (e10, t10, n10, r10) => !!("\\" === n10 || "*" === n10 || "*" === r10 || n10 && r10 && aZ(n10) && aZ(r10) || a5(e10, t10, r10)), a9 = (e10) => {
    let t10 = 0, n10 = e10.length;
    for (let r10 = 0; r10 < n10; r10 += 1) {
      if ("*" !== e10[r10]) continue;
      let a10 = r10 > 0 ? e10[r10 - 1] : "", i10 = r10 < n10 - 1 ? e10[r10 + 1] : "";
      a8(e10, r10, a10, i10) || (t10 += 1);
    }
    return t10;
  }, a4 = (e10, t10, n10, r10) => !!("\\" === n10 || e10.includes("$") && a3(e10, t10) || "_" === n10 || "_" === r10 || n10 && r10 && aZ(n10) && aZ(r10)), a6 = (e10) => {
    let t10 = 0, n10 = e10.length;
    for (let r10 = 0; r10 < n10; r10 += 1) {
      if ("_" !== e10[r10]) continue;
      let a10 = r10 > 0 ? e10[r10 - 1] : "", i10 = r10 < n10 - 1 ? e10[r10 + 1] : "";
      a4(e10, r10, a10, i10) || (t10 += 1);
    }
    return t10;
  }, a7 = (e10) => {
    let t10 = 0, n10 = 0;
    for (let r10 = 0; r10 < e10.length; r10 += 1) "*" === e10[r10] ? n10 += 1 : (n10 >= 3 && (t10 += Math.floor(n10 / 3)), n10 = 0);
    return n10 >= 3 && (t10 += Math.floor(n10 / 3)), t10;
  }, ie = (e10) => {
    if (a1(e10)) return e10;
    let t10 = e10.match(aG);
    if (t10) {
      let n10 = t10[2];
      if (!n10 || aQ.test(n10)) return e10;
      let r10 = e10.lastIndexOf(t10[1]), a10 = e10.substring(0, r10).lastIndexOf(`
`), i10 = e10.substring(-1 === a10 ? 0 : a10 + 1, r10);
      if (aX.test(i10) && n10.includes(`
`)) return e10;
      if ((e10.match(/\*\*/g) || []).length % 2 == 1) return `${e10}**`;
    }
    return e10;
  }, it = (e10) => {
    let t10 = e10.match(aj);
    if (t10) {
      let n10 = t10[2];
      if (!n10 || aQ.test(n10)) return e10;
      let r10 = e10.lastIndexOf(t10[1]), a10 = e10.substring(0, r10).lastIndexOf(`
`), i10 = e10.substring(-1 === a10 ? 0 : a10 + 1, r10);
      if (aX.test(i10) && n10.includes(`
`)) return e10;
      if ((e10.match(/__/g) || []).length % 2 == 1) return `${e10}__`;
    }
    return e10;
  }, ir = (e10) => {
    for (let t10 = 0; t10 < e10.length; t10 += 1) if ("*" === e10[t10] && "*" !== e10[t10 - 1] && "*" !== e10[t10 + 1] && "\\" !== e10[t10 - 1]) {
      let n10 = t10 > 0 ? e10[t10 - 1] : "", r10 = t10 < e10.length - 1 ? e10[t10 + 1] : "";
      if (n10 && r10 && aZ(n10) && aZ(r10)) continue;
      return t10;
    }
    return -1;
  }, ia = (e10) => {
    if (a1(e10) || !e10.match(aY)) return e10;
    let t10 = ir(e10);
    if (-1 === t10) return e10;
    let n10 = e10.substring(t10 + 1);
    return !n10 || aQ.test(n10) ? e10 : a9(e10) % 2 == 1 ? `${e10}*` : e10;
  }, ii = (e10) => {
    for (let t10 = 0; t10 < e10.length; t10 += 1) if ("_" === e10[t10] && "_" !== e10[t10 - 1] && "_" !== e10[t10 + 1] && "\\" !== e10[t10 - 1] && !a3(e10, t10)) {
      let n10 = t10 > 0 ? e10[t10 - 1] : "", r10 = t10 < e10.length - 1 ? e10[t10 + 1] : "";
      if (n10 && r10 && aZ(n10) && aZ(r10)) continue;
      return t10;
    }
    return -1;
  }, is = (e10) => {
    let t10 = e10.length;
    for (; t10 > 0 && e10[t10 - 1] === `
`; ) t10 -= 1;
    if (t10 < e10.length) {
      let n10 = e10.slice(0, t10), r10 = e10.slice(t10);
      return `${n10}_${r10}`;
    }
    return `${e10}_`;
  }, io = (e10) => {
    if (a1(e10) || !e10.match(aq)) return e10;
    let t10 = ii(e10);
    if (-1 === t10) return e10;
    let n10 = e10.substring(t10 + 1);
    return !n10 || aQ.test(n10) ? e10 : a6(e10) % 2 == 1 ? is(e10) : e10;
  }, il = (e10) => {
    if (a1(e10) || aJ.test(e10)) return e10;
    let t10 = e10.match(az);
    if (t10) {
      let n10 = t10[2];
      if (!n10 || aQ.test(n10)) return e10;
      if (a7(e10) % 2 == 1) return `${e10}***`;
    }
    return e10;
  }, ic = (e10, t10) => {
    let n10 = false, r10 = false;
    for (let a10 = 0; a10 < t10; a10 += 1) {
      if ("```" === e10.substring(a10, a10 + 3)) {
        r10 = !r10, a10 += 2;
        continue;
      }
      r10 || "`" !== e10[a10] || (n10 = !n10);
    }
    return n10 || r10;
  }, iu = (e10, t10) => {
    let n10 = "```" === e10.substring(t10, t10 + 3), r10 = t10 > 0 && "```" === e10.substring(t10 - 1, t10 + 2), a10 = t10 > 1 && "```" === e10.substring(t10 - 2, t10 + 1);
    return n10 || r10 || a10;
  }, id = (e10) => {
    let t10 = 0;
    for (let n10 = 0; n10 < e10.length; n10 += 1) "`" !== e10[n10] || iu(e10, n10) || (t10 += 1);
    return t10;
  }, ih = (e10) => !e10.match(a$) || e10.includes(`
`) ? null : e10.endsWith("``") && !e10.endsWith("```") ? `${e10}\`` : e10, ip = (e10) => {
    let t10 = (e10.match(/```/g) || []).length;
    return !!(t10 > 0 && t10 % 2 == 0 && e10.includes(`
`) || (e10.endsWith("```\n") || e10.endsWith("```")) && t10 % 2 == 0);
  }, im = (e10) => (e10.match(/```/g) || []).length % 2 == 1, iE = (e10) => {
    let t10 = ih(e10);
    if (null !== t10) return t10;
    if (ip(e10)) return e10;
    let n10 = e10.match(aV);
    if (n10 && !im(e10)) {
      let t11 = n10[2];
      if (!t11 || aQ.test(t11)) return e10;
      if (id(e10) % 2 == 1) return `${e10}\``;
    }
    return e10;
  }, iT = (e10) => {
    if ((e10.match(/\$\$/g) || []).length % 2 == 0) return e10;
    let t10 = e10.indexOf("$$");
    return -1 === t10 || -1 === e10.indexOf(`
`, t10) || e10.endsWith(`
`) ? `${e10}$$` : `${e10}
$$`;
  }, ig = (e10, t10) => {
    if (e10.substring(t10 + 2).includes(")")) return null;
    let n10 = a0(e10, t10);
    if (-1 === n10 || ic(e10, n10)) return null;
    let r10 = n10 > 0 && "!" === e10[n10 - 1], a10 = e10.substring(0, r10 ? n10 - 1 : n10);
    if (r10) return a10;
    let i10 = e10.substring(n10 + 1, t10);
    return `${a10}[${i10}](streamdown:incomplete-link)`;
  }, iA = (e10, t10) => {
    let n10 = t10 > 0 && "!" === e10[t10 - 1];
    if (!e10.substring(t10 + 1).includes("]") || -1 === a2(e10, t10)) {
      let r10 = e10.substring(0, n10 ? t10 - 1 : t10);
      return n10 ? r10 : `${e10}](streamdown:incomplete-link)`;
    }
    return null;
  }, i_ = (e10) => {
    let t10 = e10.lastIndexOf("](");
    if (-1 !== t10 && !ic(e10, t10)) {
      let n10 = ig(e10, t10);
      if (null !== n10) return n10;
    }
    for (let t11 = e10.length - 1; t11 >= 0; t11 -= 1) if ("[" === e10[t11] && !ic(e10, t11)) {
      let n10 = iA(e10, t11);
      if (null !== n10) return n10;
    }
    return e10;
  }, ib = (e10) => {
    let t10 = e10.match(aW);
    if (t10) {
      let n10 = t10[2];
      if (!n10 || aQ.test(n10)) return e10;
      if ((e10.match(/~~/g) || []).length % 2 == 1) return `${e10}~~`;
    }
    return e10;
  }, ik = (e10) => {
    if (!e10 || "string" != typeof e10) return e10;
    let t10 = e10, n10 = i_(t10);
    return n10.endsWith("](streamdown:incomplete-link)") ? n10 : t10 = iT(t10 = ib(t10 = iE(t10 = io(t10 = ia(t10 = it(t10 = ie(t10 = il(t10 = n10))))))));
  };
  let iN = (e10) => e10.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), iC = (e10) => e10.replace(/^([A-Z])|[\s-_]+(\w)/g, (e11, t10, n10) => n10 ? n10.toUpperCase() : t10.toLowerCase()), iS = (e10) => {
    let t10 = iC(e10);
    return t10.charAt(0).toUpperCase() + t10.slice(1);
  }, iI = function() {
    for (var e10 = arguments.length, t10 = Array(e10), n10 = 0; n10 < e10; n10++) t10[n10] = arguments[n10];
    return t10.filter((e11, t11, n11) => !!e11 && "" !== e11.trim() && n11.indexOf(e11) === t11).join(" ").trim();
  }, iy = (e10) => {
    for (let t10 in e10) if (t10.startsWith("aria-") || "role" === t10 || "title" === t10) return true;
  };
  var iD = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  let iR = (0, b.forwardRef)((e10, t10) => {
    let { color: n10 = "currentColor", size: r10 = 24, strokeWidth: a10 = 2, absoluteStrokeWidth: i10, className: s10 = "", children: o10, iconNode: l10, ...c4 } = e10;
    return (0, b.createElement)("svg", { ref: t10, ...iD, width: r10, height: r10, stroke: n10, strokeWidth: i10 ? 24 * Number(a10) / Number(r10) : a10, className: iI("lucide", s10), ...!o10 && !iy(c4) && { "aria-hidden": "true" }, ...c4 }, [...l10.map((e11) => {
      let [t11, n11] = e11;
      return (0, b.createElement)(t11, n11);
    }), ...Array.isArray(o10) ? o10 : [o10]]);
  }), ix = (e10, t10) => {
    let n10 = (0, b.forwardRef)((n11, r10) => {
      let { className: a10, ...i10 } = n11;
      return (0, b.createElement)(iR, { ref: r10, iconNode: t10, className: iI("lucide-".concat(iN(iS(e10))), "lucide-".concat(e10), a10), ...i10 });
    });
    return n10.displayName = iS(e10), n10;
  }, iO = ix("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]), iL = ix("copy", [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]]), iv = ix("download", [["path", { d: "M12 15V3", key: "m9g1x1" }], ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }], ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]]), iM = ix("loader-circle", [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]]), iP = ix("maximize-2", [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "m21 3-7 7", key: "1l2asr" }], ["path", { d: "m3 21 7-7", key: "tjx5ai" }], ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]]), iw = ix("x", [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]]), iF = ix("zoom-in", [["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }], ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }], ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }], ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]]), iB = ix("zoom-out", [["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }], ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }], ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]]), iH = ix("rotate-ccw", [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }], ["path", { d: "M3 3v5h5", key: "1xhq8a" }]]);
  var iU = n(3638);
  let iG = (e10) => {
    let t10 = iq(e10), { conflictingClassGroups: n10, conflictingClassGroupModifiers: r10 } = e10;
    return { getClassGroupId: (e11) => {
      let n11 = e11.split("-");
      return "" === n11[0] && 1 !== n11.length && n11.shift(), ij(n11, t10) || iY(e11);
    }, getConflictingClassGroupIds: (e11, t11) => {
      let a10 = n10[e11] || [];
      return t11 && r10[e11] ? [...a10, ...r10[e11]] : a10;
    } };
  }, ij = (e10, t10) => {
    if (0 === e10.length) return t10.classGroupId;
    let n10 = e10[0], r10 = t10.nextPart.get(n10), a10 = r10 ? ij(e10.slice(1), r10) : void 0;
    if (a10) return a10;
    if (0 === t10.validators.length) return;
    let i10 = e10.join("-");
    return t10.validators.find(({ validator: e11 }) => e11(i10))?.classGroupId;
  }, iz = /^\[(.+)\]$/, iY = (e10) => {
    if (iz.test(e10)) {
      let t10 = iz.exec(e10)[1], n10 = t10?.substring(0, t10.indexOf(":"));
      if (n10) return "arbitrary.." + n10;
    }
  }, iq = (e10) => {
    let { theme: t10, classGroups: n10 } = e10, r10 = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
    for (let e11 in n10) iV(n10[e11], r10, e11, t10);
    return r10;
  }, iV = (e10, t10, n10, r10) => {
    e10.forEach((e11) => {
      if ("string" == typeof e11) {
        ("" === e11 ? t10 : iW(t10, e11)).classGroupId = n10;
        return;
      }
      if ("function" == typeof e11) return iQ(e11) ? void iV(e11(r10), t10, n10, r10) : void t10.validators.push({ validator: e11, classGroupId: n10 });
      Object.entries(e11).forEach(([e12, a10]) => {
        iV(a10, iW(t10, e12), n10, r10);
      });
    });
  }, iW = (e10, t10) => {
    let n10 = e10;
    return t10.split("-").forEach((e11) => {
      n10.nextPart.has(e11) || n10.nextPart.set(e11, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), n10 = n10.nextPart.get(e11);
    }), n10;
  }, iQ = (e10) => e10.isThemeGetter, iX = (e10) => {
    if (e10 < 1) return { get: () => void 0, set: () => {
    } };
    let t10 = 0, n10 = /* @__PURE__ */ new Map(), r10 = /* @__PURE__ */ new Map(), a10 = (a11, i10) => {
      n10.set(a11, i10), ++t10 > e10 && (t10 = 0, r10 = n10, n10 = /* @__PURE__ */ new Map());
    };
    return { get(e11) {
      let t11 = n10.get(e11);
      return void 0 !== t11 ? t11 : void 0 !== (t11 = r10.get(e11)) ? (a10(e11, t11), t11) : void 0;
    }, set(e11, t11) {
      n10.has(e11) ? n10.set(e11, t11) : a10(e11, t11);
    } };
  }, iK = (e10) => {
    let { prefix: t10, experimentalParseClassName: n10 } = e10, r10 = (e11) => {
      let t11, n11 = [], r11 = 0, a10 = 0, i10 = 0;
      for (let s11 = 0; s11 < e11.length; s11++) {
        let o11 = e11[s11];
        if (0 === r11 && 0 === a10) {
          if (":" === o11) {
            n11.push(e11.slice(i10, s11)), i10 = s11 + 1;
            continue;
          }
          if ("/" === o11) {
            t11 = s11;
            continue;
          }
        }
        "[" === o11 ? r11++ : "]" === o11 ? r11-- : "(" === o11 ? a10++ : ")" === o11 && a10--;
      }
      let s10 = 0 === n11.length ? e11 : e11.substring(i10), o10 = i$(s10);
      return { modifiers: n11, hasImportantModifier: o10 !== s10, baseClassName: o10, maybePostfixModifierPosition: t11 && t11 > i10 ? t11 - i10 : void 0 };
    };
    if (t10) {
      let e11 = t10 + ":", n11 = r10;
      r10 = (t11) => t11.startsWith(e11) ? n11(t11.substring(e11.length)) : { isExternal: true, modifiers: [], hasImportantModifier: false, baseClassName: t11, maybePostfixModifierPosition: void 0 };
    }
    if (n10) {
      let e11 = r10;
      r10 = (t11) => n10({ className: t11, parseClassName: e11 });
    }
    return r10;
  }, i$ = (e10) => e10.endsWith("!") ? e10.substring(0, e10.length - 1) : e10.startsWith("!") ? e10.substring(1) : e10, iJ = (e10) => {
    let t10 = Object.fromEntries(e10.orderSensitiveModifiers.map((e11) => [e11, true]));
    return (e11) => {
      if (e11.length <= 1) return e11;
      let n10 = [], r10 = [];
      return e11.forEach((e12) => {
        "[" === e12[0] || t10[e12] ? (n10.push(...r10.sort(), e12), r10 = []) : r10.push(e12);
      }), n10.push(...r10.sort()), n10;
    };
  }, iZ = (e10) => ({ cache: iX(e10.cacheSize), parseClassName: iK(e10), sortModifiers: iJ(e10), ...iG(e10) }), i1 = /\s+/, i0 = (e10, t10) => {
    let { parseClassName: n10, getClassGroupId: r10, getConflictingClassGroupIds: a10, sortModifiers: i10 } = t10, s10 = [], o10 = e10.trim().split(i1), l10 = "";
    for (let e11 = o10.length - 1; e11 >= 0; e11 -= 1) {
      let t11 = o10[e11], { isExternal: c4, modifiers: u2, hasImportantModifier: d2, baseClassName: h2, maybePostfixModifierPosition: p2 } = n10(t11);
      if (c4) {
        l10 = t11 + (l10.length > 0 ? " " + l10 : l10);
        continue;
      }
      let m2 = !!p2, f2 = r10(m2 ? h2.substring(0, p2) : h2);
      if (!f2) {
        if (!m2 || !(f2 = r10(h2))) {
          l10 = t11 + (l10.length > 0 ? " " + l10 : l10);
          continue;
        }
        m2 = false;
      }
      let E2 = i10(u2).join(":"), T2 = d2 ? E2 + "!" : E2, g2 = T2 + f2;
      if (s10.includes(g2)) continue;
      s10.push(g2);
      let A2 = a10(f2, m2);
      for (let e12 = 0; e12 < A2.length; ++e12) {
        let t12 = A2[e12];
        s10.push(T2 + t12);
      }
      l10 = t11 + (l10.length > 0 ? " " + l10 : l10);
    }
    return l10;
  };
  function i2() {
    let e10, t10, n10 = 0, r10 = "";
    for (; n10 < arguments.length; ) (e10 = arguments[n10++]) && (t10 = i3(e10)) && (r10 && (r10 += " "), r10 += t10);
    return r10;
  }
  let i3 = (e10) => {
    let t10;
    if ("string" == typeof e10) return e10;
    let n10 = "";
    for (let r10 = 0; r10 < e10.length; r10++) e10[r10] && (t10 = i3(e10[r10])) && (n10 && (n10 += " "), n10 += t10);
    return n10;
  }, i5 = (e10) => {
    let t10 = (t11) => t11[e10] || [];
    return t10.isThemeGetter = true, t10;
  }, i8 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, i9 = /^\((?:(\w[\w-]*):)?(.+)\)$/i, i4 = /^\d+\/\d+$/, i6 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, i7 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, se = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, st = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, sn = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, sr = (e10) => i4.test(e10), sa = (e10) => !!e10 && !Number.isNaN(Number(e10)), si = (e10) => !!e10 && Number.isInteger(Number(e10)), ss = (e10) => e10.endsWith("%") && sa(e10.slice(0, -1)), so = (e10) => i6.test(e10), sl = () => true, sc = (e10) => i7.test(e10) && !se.test(e10), su = () => false, sd = (e10) => st.test(e10), sh = (e10) => sn.test(e10), sp = (e10) => !sf(e10) && !sb(e10), sm = (e10) => sD(e10, sL, su), sf = (e10) => i8.test(e10), sE = (e10) => sD(e10, sv, sc), sT = (e10) => sD(e10, sM, sa), sg = (e10) => sD(e10, sx, su), sA = (e10) => sD(e10, sO, sh), s_ = (e10) => sD(e10, sw, sd), sb = (e10) => i9.test(e10), sk = (e10) => sR(e10, sv), sN = (e10) => sR(e10, sP), sC = (e10) => sR(e10, sx), sS = (e10) => sR(e10, sL), sI = (e10) => sR(e10, sO), sy = (e10) => sR(e10, sw, true), sD = (e10, t10, n10) => {
    let r10 = i8.exec(e10);
    return !!r10 && (r10[1] ? t10(r10[1]) : n10(r10[2]));
  }, sR = (e10, t10, n10 = false) => {
    let r10 = i9.exec(e10);
    return !!r10 && (r10[1] ? t10(r10[1]) : n10);
  }, sx = (e10) => "position" === e10 || "percentage" === e10, sO = (e10) => "image" === e10 || "url" === e10, sL = (e10) => "length" === e10 || "size" === e10 || "bg-size" === e10, sv = (e10) => "length" === e10, sM = (e10) => "number" === e10, sP = (e10) => "family-name" === e10, sw = (e10) => "shadow" === e10;
  Symbol.toStringTag;
  let sF = /* @__PURE__ */ (function(e10, ...t10) {
    let n10, r10, a10, i10 = function(o10) {
      return r10 = (n10 = iZ(t10.reduce((e11, t11) => t11(e11), e10()))).cache.get, a10 = n10.cache.set, i10 = s10, s10(o10);
    };
    function s10(e11) {
      let t11 = r10(e11);
      if (t11) return t11;
      let i11 = i0(e11, n10);
      return a10(e11, i11), i11;
    }
    return function() {
      return i10(i2.apply(null, arguments));
    };
  })(() => {
    let e10 = i5("color"), t10 = i5("font"), n10 = i5("text"), r10 = i5("font-weight"), a10 = i5("tracking"), i10 = i5("leading"), s10 = i5("breakpoint"), o10 = i5("container"), l10 = i5("spacing"), c4 = i5("radius"), u2 = i5("shadow"), d2 = i5("inset-shadow"), h2 = i5("text-shadow"), p2 = i5("drop-shadow"), m2 = i5("blur"), f2 = i5("perspective"), E2 = i5("aspect"), T2 = i5("ease"), g2 = i5("animate"), A2 = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], _2 = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"], b2 = () => [..._2(), sb, sf], k2 = () => ["auto", "hidden", "clip", "visible", "scroll"], N2 = () => ["auto", "contain", "none"], C2 = () => [sb, sf, l10], S2 = () => [sr, "full", "auto", ...C2()], I2 = () => [si, "none", "subgrid", sb, sf], y2 = () => ["auto", { span: ["full", si, sb, sf] }, si, sb, sf], D2 = () => [si, "auto", sb, sf], R2 = () => ["auto", "min", "max", "fr", sb, sf], x2 = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], O2 = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], L2 = () => ["auto", ...C2()], v2 = () => [sr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...C2()], M2 = () => [e10, sb, sf], P2 = () => [..._2(), sC, sg, { position: [sb, sf] }], w2 = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }], F2 = () => ["auto", "cover", "contain", sS, sm, { size: [sb, sf] }], B2 = () => [ss, sk, sE], H2 = () => ["", "none", "full", c4, sb, sf], U2 = () => ["", sa, sk, sE], G2 = () => ["solid", "dashed", "dotted", "double"], j2 = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], z2 = () => [sa, ss, sC, sg], Y2 = () => ["", "none", m2, sb, sf], q2 = () => ["none", sa, sb, sf], V2 = () => ["none", sa, sb, sf], W2 = () => [sa, sb, sf], Q2 = () => [sr, "full", ...C2()];
    return { cacheSize: 500, theme: { animate: ["spin", "ping", "pulse", "bounce"], aspect: ["video"], blur: [so], breakpoint: [so], color: [sl], container: [so], "drop-shadow": [so], ease: ["in", "out", "in-out"], font: [sp], "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"], "inset-shadow": [so], leading: ["none", "tight", "snug", "normal", "relaxed", "loose"], perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"], radius: [so], shadow: [so], spacing: ["px", sa], text: [so], "text-shadow": [so], tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"] }, classGroups: { aspect: [{ aspect: ["auto", "square", sr, sf, sb, E2] }], container: ["container"], columns: [{ columns: [sa, sf, sb, o10] }], "break-after": [{ "break-after": A2() }], "break-before": [{ "break-before": A2() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], sr: ["sr-only", "not-sr-only"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: b2() }], overflow: [{ overflow: k2() }], "overflow-x": [{ "overflow-x": k2() }], "overflow-y": [{ "overflow-y": k2() }], overscroll: [{ overscroll: N2() }], "overscroll-x": [{ "overscroll-x": N2() }], "overscroll-y": [{ "overscroll-y": N2() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: S2() }], "inset-x": [{ "inset-x": S2() }], "inset-y": [{ "inset-y": S2() }], start: [{ start: S2() }], end: [{ end: S2() }], top: [{ top: S2() }], right: [{ right: S2() }], bottom: [{ bottom: S2() }], left: [{ left: S2() }], visibility: ["visible", "invisible", "collapse"], z: [{ z: [si, "auto", sb, sf] }], basis: [{ basis: [sr, "full", "auto", o10, ...C2()] }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }], flex: [{ flex: [sa, sr, "auto", "initial", "none", sf] }], grow: [{ grow: ["", sa, sb, sf] }], shrink: [{ shrink: ["", sa, sb, sf] }], order: [{ order: [si, "first", "last", "none", sb, sf] }], "grid-cols": [{ "grid-cols": I2() }], "col-start-end": [{ col: y2() }], "col-start": [{ "col-start": D2() }], "col-end": [{ "col-end": D2() }], "grid-rows": [{ "grid-rows": I2() }], "row-start-end": [{ row: y2() }], "row-start": [{ "row-start": D2() }], "row-end": [{ "row-end": D2() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": R2() }], "auto-rows": [{ "auto-rows": R2() }], gap: [{ gap: C2() }], "gap-x": [{ "gap-x": C2() }], "gap-y": [{ "gap-y": C2() }], "justify-content": [{ justify: [...x2(), "normal"] }], "justify-items": [{ "justify-items": [...O2(), "normal"] }], "justify-self": [{ "justify-self": ["auto", ...O2()] }], "align-content": [{ content: ["normal", ...x2()] }], "align-items": [{ items: [...O2(), { baseline: ["", "last"] }] }], "align-self": [{ self: ["auto", ...O2(), { baseline: ["", "last"] }] }], "place-content": [{ "place-content": x2() }], "place-items": [{ "place-items": [...O2(), "baseline"] }], "place-self": [{ "place-self": ["auto", ...O2()] }], p: [{ p: C2() }], px: [{ px: C2() }], py: [{ py: C2() }], ps: [{ ps: C2() }], pe: [{ pe: C2() }], pt: [{ pt: C2() }], pr: [{ pr: C2() }], pb: [{ pb: C2() }], pl: [{ pl: C2() }], m: [{ m: L2() }], mx: [{ mx: L2() }], my: [{ my: L2() }], ms: [{ ms: L2() }], me: [{ me: L2() }], mt: [{ mt: L2() }], mr: [{ mr: L2() }], mb: [{ mb: L2() }], ml: [{ ml: L2() }], "space-x": [{ "space-x": C2() }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": C2() }], "space-y-reverse": ["space-y-reverse"], size: [{ size: v2() }], w: [{ w: [o10, "screen", ...v2()] }], "min-w": [{ "min-w": [o10, "screen", "none", ...v2()] }], "max-w": [{ "max-w": [o10, "screen", "none", "prose", { screen: [s10] }, ...v2()] }], h: [{ h: ["screen", "lh", ...v2()] }], "min-h": [{ "min-h": ["screen", "lh", "none", ...v2()] }], "max-h": [{ "max-h": ["screen", "lh", ...v2()] }], "font-size": [{ text: ["base", n10, sk, sE] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: [r10, sb, sT] }], "font-stretch": [{ "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", ss, sf] }], "font-family": [{ font: [sN, sf, t10] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: [a10, sb, sf] }], "line-clamp": [{ "line-clamp": [sa, "none", sb, sT] }], leading: [{ leading: [i10, ...C2()] }], "list-image": [{ "list-image": ["none", sb, sf] }], "list-style-position": [{ list: ["inside", "outside"] }], "list-style-type": [{ list: ["disc", "decimal", "none", sb, sf] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "placeholder-color": [{ placeholder: M2() }], "text-color": [{ text: M2() }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...G2(), "wavy"] }], "text-decoration-thickness": [{ decoration: [sa, "from-font", "auto", sb, sE] }], "text-decoration-color": [{ decoration: M2() }], "underline-offset": [{ "underline-offset": [sa, "auto", sb, sf] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: C2() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", sb, sf] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], wrap: [{ wrap: ["break-word", "anywhere", "normal"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", sb, sf] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: P2() }], "bg-repeat": [{ bg: w2() }], "bg-size": [{ bg: F2() }], "bg-image": [{ bg: ["none", { linear: [{ to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, si, sb, sf], radial: ["", sb, sf], conic: [si, sb, sf] }, sI, sA] }], "bg-color": [{ bg: M2() }], "gradient-from-pos": [{ from: B2() }], "gradient-via-pos": [{ via: B2() }], "gradient-to-pos": [{ to: B2() }], "gradient-from": [{ from: M2() }], "gradient-via": [{ via: M2() }], "gradient-to": [{ to: M2() }], rounded: [{ rounded: H2() }], "rounded-s": [{ "rounded-s": H2() }], "rounded-e": [{ "rounded-e": H2() }], "rounded-t": [{ "rounded-t": H2() }], "rounded-r": [{ "rounded-r": H2() }], "rounded-b": [{ "rounded-b": H2() }], "rounded-l": [{ "rounded-l": H2() }], "rounded-ss": [{ "rounded-ss": H2() }], "rounded-se": [{ "rounded-se": H2() }], "rounded-ee": [{ "rounded-ee": H2() }], "rounded-es": [{ "rounded-es": H2() }], "rounded-tl": [{ "rounded-tl": H2() }], "rounded-tr": [{ "rounded-tr": H2() }], "rounded-br": [{ "rounded-br": H2() }], "rounded-bl": [{ "rounded-bl": H2() }], "border-w": [{ border: U2() }], "border-w-x": [{ "border-x": U2() }], "border-w-y": [{ "border-y": U2() }], "border-w-s": [{ "border-s": U2() }], "border-w-e": [{ "border-e": U2() }], "border-w-t": [{ "border-t": U2() }], "border-w-r": [{ "border-r": U2() }], "border-w-b": [{ "border-b": U2() }], "border-w-l": [{ "border-l": U2() }], "divide-x": [{ "divide-x": U2() }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": U2() }], "divide-y-reverse": ["divide-y-reverse"], "border-style": [{ border: [...G2(), "hidden", "none"] }], "divide-style": [{ divide: [...G2(), "hidden", "none"] }], "border-color": [{ border: M2() }], "border-color-x": [{ "border-x": M2() }], "border-color-y": [{ "border-y": M2() }], "border-color-s": [{ "border-s": M2() }], "border-color-e": [{ "border-e": M2() }], "border-color-t": [{ "border-t": M2() }], "border-color-r": [{ "border-r": M2() }], "border-color-b": [{ "border-b": M2() }], "border-color-l": [{ "border-l": M2() }], "divide-color": [{ divide: M2() }], "outline-style": [{ outline: [...G2(), "none", "hidden"] }], "outline-offset": [{ "outline-offset": [sa, sb, sf] }], "outline-w": [{ outline: ["", sa, sk, sE] }], "outline-color": [{ outline: M2() }], shadow: [{ shadow: ["", "none", u2, sy, s_] }], "shadow-color": [{ shadow: M2() }], "inset-shadow": [{ "inset-shadow": ["none", d2, sy, s_] }], "inset-shadow-color": [{ "inset-shadow": M2() }], "ring-w": [{ ring: U2() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: M2() }], "ring-offset-w": [{ "ring-offset": [sa, sE] }], "ring-offset-color": [{ "ring-offset": M2() }], "inset-ring-w": [{ "inset-ring": U2() }], "inset-ring-color": [{ "inset-ring": M2() }], "text-shadow": [{ "text-shadow": ["none", h2, sy, s_] }], "text-shadow-color": [{ "text-shadow": M2() }], opacity: [{ opacity: [sa, sb, sf] }], "mix-blend": [{ "mix-blend": [...j2(), "plus-darker", "plus-lighter"] }], "bg-blend": [{ "bg-blend": j2() }], "mask-clip": [{ "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"] }, "mask-no-clip"], "mask-composite": [{ mask: ["add", "subtract", "intersect", "exclude"] }], "mask-image-linear-pos": [{ "mask-linear": [sa] }], "mask-image-linear-from-pos": [{ "mask-linear-from": z2() }], "mask-image-linear-to-pos": [{ "mask-linear-to": z2() }], "mask-image-linear-from-color": [{ "mask-linear-from": M2() }], "mask-image-linear-to-color": [{ "mask-linear-to": M2() }], "mask-image-t-from-pos": [{ "mask-t-from": z2() }], "mask-image-t-to-pos": [{ "mask-t-to": z2() }], "mask-image-t-from-color": [{ "mask-t-from": M2() }], "mask-image-t-to-color": [{ "mask-t-to": M2() }], "mask-image-r-from-pos": [{ "mask-r-from": z2() }], "mask-image-r-to-pos": [{ "mask-r-to": z2() }], "mask-image-r-from-color": [{ "mask-r-from": M2() }], "mask-image-r-to-color": [{ "mask-r-to": M2() }], "mask-image-b-from-pos": [{ "mask-b-from": z2() }], "mask-image-b-to-pos": [{ "mask-b-to": z2() }], "mask-image-b-from-color": [{ "mask-b-from": M2() }], "mask-image-b-to-color": [{ "mask-b-to": M2() }], "mask-image-l-from-pos": [{ "mask-l-from": z2() }], "mask-image-l-to-pos": [{ "mask-l-to": z2() }], "mask-image-l-from-color": [{ "mask-l-from": M2() }], "mask-image-l-to-color": [{ "mask-l-to": M2() }], "mask-image-x-from-pos": [{ "mask-x-from": z2() }], "mask-image-x-to-pos": [{ "mask-x-to": z2() }], "mask-image-x-from-color": [{ "mask-x-from": M2() }], "mask-image-x-to-color": [{ "mask-x-to": M2() }], "mask-image-y-from-pos": [{ "mask-y-from": z2() }], "mask-image-y-to-pos": [{ "mask-y-to": z2() }], "mask-image-y-from-color": [{ "mask-y-from": M2() }], "mask-image-y-to-color": [{ "mask-y-to": M2() }], "mask-image-radial": [{ "mask-radial": [sb, sf] }], "mask-image-radial-from-pos": [{ "mask-radial-from": z2() }], "mask-image-radial-to-pos": [{ "mask-radial-to": z2() }], "mask-image-radial-from-color": [{ "mask-radial-from": M2() }], "mask-image-radial-to-color": [{ "mask-radial-to": M2() }], "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }], "mask-image-radial-size": [{ "mask-radial": [{ closest: ["side", "corner"], farthest: ["side", "corner"] }] }], "mask-image-radial-pos": [{ "mask-radial-at": _2() }], "mask-image-conic-pos": [{ "mask-conic": [sa] }], "mask-image-conic-from-pos": [{ "mask-conic-from": z2() }], "mask-image-conic-to-pos": [{ "mask-conic-to": z2() }], "mask-image-conic-from-color": [{ "mask-conic-from": M2() }], "mask-image-conic-to-color": [{ "mask-conic-to": M2() }], "mask-mode": [{ mask: ["alpha", "luminance", "match"] }], "mask-origin": [{ "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"] }], "mask-position": [{ mask: P2() }], "mask-repeat": [{ mask: w2() }], "mask-size": [{ mask: F2() }], "mask-type": [{ "mask-type": ["alpha", "luminance"] }], "mask-image": [{ mask: ["none", sb, sf] }], filter: [{ filter: ["", "none", sb, sf] }], blur: [{ blur: Y2() }], brightness: [{ brightness: [sa, sb, sf] }], contrast: [{ contrast: [sa, sb, sf] }], "drop-shadow": [{ "drop-shadow": ["", "none", p2, sy, s_] }], "drop-shadow-color": [{ "drop-shadow": M2() }], grayscale: [{ grayscale: ["", sa, sb, sf] }], "hue-rotate": [{ "hue-rotate": [sa, sb, sf] }], invert: [{ invert: ["", sa, sb, sf] }], saturate: [{ saturate: [sa, sb, sf] }], sepia: [{ sepia: ["", sa, sb, sf] }], "backdrop-filter": [{ "backdrop-filter": ["", "none", sb, sf] }], "backdrop-blur": [{ "backdrop-blur": Y2() }], "backdrop-brightness": [{ "backdrop-brightness": [sa, sb, sf] }], "backdrop-contrast": [{ "backdrop-contrast": [sa, sb, sf] }], "backdrop-grayscale": [{ "backdrop-grayscale": ["", sa, sb, sf] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [sa, sb, sf] }], "backdrop-invert": [{ "backdrop-invert": ["", sa, sb, sf] }], "backdrop-opacity": [{ "backdrop-opacity": [sa, sb, sf] }], "backdrop-saturate": [{ "backdrop-saturate": [sa, sb, sf] }], "backdrop-sepia": [{ "backdrop-sepia": ["", sa, sb, sf] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": C2() }], "border-spacing-x": [{ "border-spacing-x": C2() }], "border-spacing-y": [{ "border-spacing-y": C2() }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", sb, sf] }], "transition-behavior": [{ transition: ["normal", "discrete"] }], duration: [{ duration: [sa, "initial", sb, sf] }], ease: [{ ease: ["linear", "initial", T2, sb, sf] }], delay: [{ delay: [sa, sb, sf] }], animate: [{ animate: ["none", g2, sb, sf] }], backface: [{ backface: ["hidden", "visible"] }], perspective: [{ perspective: [f2, sb, sf] }], "perspective-origin": [{ "perspective-origin": b2() }], rotate: [{ rotate: q2() }], "rotate-x": [{ "rotate-x": q2() }], "rotate-y": [{ "rotate-y": q2() }], "rotate-z": [{ "rotate-z": q2() }], scale: [{ scale: V2() }], "scale-x": [{ "scale-x": V2() }], "scale-y": [{ "scale-y": V2() }], "scale-z": [{ "scale-z": V2() }], "scale-3d": ["scale-3d"], skew: [{ skew: W2() }], "skew-x": [{ "skew-x": W2() }], "skew-y": [{ "skew-y": W2() }], transform: [{ transform: [sb, sf, "", "none", "gpu", "cpu"] }], "transform-origin": [{ origin: b2() }], "transform-style": [{ transform: ["3d", "flat"] }], translate: [{ translate: Q2() }], "translate-x": [{ "translate-x": Q2() }], "translate-y": [{ "translate-y": Q2() }], "translate-z": [{ "translate-z": Q2() }], "translate-none": ["translate-none"], accent: [{ accent: M2() }], appearance: [{ appearance: ["none", "auto"] }], "caret-color": [{ caret: M2() }], "color-scheme": [{ scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", sb, sf] }], "field-sizing": [{ "field-sizing": ["fixed", "content"] }], "pointer-events": [{ "pointer-events": ["auto", "none"] }], resize: [{ resize: ["none", "", "y", "x"] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": C2() }], "scroll-mx": [{ "scroll-mx": C2() }], "scroll-my": [{ "scroll-my": C2() }], "scroll-ms": [{ "scroll-ms": C2() }], "scroll-me": [{ "scroll-me": C2() }], "scroll-mt": [{ "scroll-mt": C2() }], "scroll-mr": [{ "scroll-mr": C2() }], "scroll-mb": [{ "scroll-mb": C2() }], "scroll-ml": [{ "scroll-ml": C2() }], "scroll-p": [{ "scroll-p": C2() }], "scroll-px": [{ "scroll-px": C2() }], "scroll-py": [{ "scroll-py": C2() }], "scroll-ps": [{ "scroll-ps": C2() }], "scroll-pe": [{ "scroll-pe": C2() }], "scroll-pt": [{ "scroll-pt": C2() }], "scroll-pr": [{ "scroll-pr": C2() }], "scroll-pb": [{ "scroll-pb": C2() }], "scroll-pl": [{ "scroll-pl": C2() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", sb, sf] }], fill: [{ fill: ["none", ...M2()] }], "stroke-w": [{ stroke: [sa, sk, sE, sT] }], stroke: [{ stroke: ["none", ...M2()] }], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], translate: ["translate-x", "translate-y", "translate-none"], "translate-none": ["translate", "translate-x", "translate-y", "translate-z"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] }, orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"] };
  });
  var sB = n(80263);
  let sH = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, sU = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u, sG = {};
  function sj(e10, t10) {
    return ((t10 || sG).jsx ? sU : sH).test(e10);
  }
  var sz = n(30799);
  let sY = { classId: "classID", dataType: "datatype", itemId: "itemID", strokeDashArray: "strokeDasharray", strokeDashOffset: "strokeDashoffset", strokeLineCap: "strokeLinecap", strokeLineJoin: "strokeLinejoin", strokeMiterLimit: "strokeMiterlimit", typeOf: "typeof", xLinkActuate: "xlinkActuate", xLinkArcRole: "xlinkArcrole", xLinkHref: "xlinkHref", xLinkRole: "xlinkRole", xLinkShow: "xlinkShow", xLinkTitle: "xlinkTitle", xLinkType: "xlinkType", xmlnsXLink: "xmlnsXlink" };
  var sq = n(53882);
  function sV(e10) {
    return e10 && "object" == typeof e10 ? "position" in e10 || "type" in e10 ? sQ(e10.position) : "start" in e10 || "end" in e10 ? sQ(e10) : "line" in e10 || "column" in e10 ? sW(e10) : "" : "";
  }
  function sW(e10) {
    return sX(e10 && e10.line) + ":" + sX(e10 && e10.column);
  }
  function sQ(e10) {
    return sW(e10 && e10.start) + "-" + sW(e10 && e10.end);
  }
  function sX(e10) {
    return e10 && "number" == typeof e10 ? e10 : 1;
  }
  class sK extends Error {
    constructor(e10, t10, n10) {
      super(), "string" == typeof t10 && (n10 = t10, t10 = void 0);
      let r10 = "", a10 = {}, i10 = false;
      if (t10 && (a10 = "line" in t10 && "column" in t10 || "start" in t10 && "end" in t10 ? { place: t10 } : "type" in t10 ? { ancestors: [t10], place: t10.position } : { ...t10 }), "string" == typeof e10 ? r10 = e10 : !a10.cause && e10 && (i10 = true, r10 = e10.message, a10.cause = e10), !a10.ruleId && !a10.source && "string" == typeof n10) {
        let e11 = n10.indexOf(":");
        -1 === e11 ? a10.ruleId = n10 : (a10.source = n10.slice(0, e11), a10.ruleId = n10.slice(e11 + 1));
      }
      if (!a10.place && a10.ancestors && a10.ancestors) {
        let e11 = a10.ancestors[a10.ancestors.length - 1];
        e11 && (a10.place = e11.position);
      }
      let s10 = a10.place && "start" in a10.place ? a10.place.start : a10.place;
      this.ancestors = a10.ancestors || void 0, this.cause = a10.cause || void 0, this.column = s10 ? s10.column : void 0, this.fatal = void 0, this.file = "", this.message = r10, this.line = s10 ? s10.line : void 0, this.name = sV(a10.place) || "1:1", this.place = a10.place || void 0, this.reason = this.message, this.ruleId = a10.ruleId || void 0, this.source = a10.source || void 0, this.stack = i10 && a10.cause && "string" == typeof a10.cause.stack ? a10.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
    }
  }
  sK.prototype.file = "", sK.prototype.name = "", sK.prototype.reason = "", sK.prototype.message = "", sK.prototype.stack = "", sK.prototype.column = void 0, sK.prototype.line = void 0, sK.prototype.ancestors = void 0, sK.prototype.cause = void 0, sK.prototype.fatal = void 0, sK.prototype.place = void 0, sK.prototype.ruleId = void 0, sK.prototype.source = void 0;
  let s$ = {}.hasOwnProperty, sJ = /* @__PURE__ */ new Map(), sZ = /[A-Z]/g, s1 = /* @__PURE__ */ new Set(["table", "tbody", "thead", "tfoot", "tr"]), s0 = /* @__PURE__ */ new Set(["td", "th"]), s2 = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
  function s3(e10, t10, n10) {
    var r10;
    return "element" === t10.type ? (function(e11, t11, n11) {
      let r11 = e11.schema, a10 = r11;
      "svg" === t11.tagName.toLowerCase() && "html" === r11.space && (e11.schema = w.JW), e11.ancestors.push(t11);
      let i10 = s4(e11, t11.tagName, false), s10 = (function(e12, t12) {
        let n12, r12, a11 = {};
        for (r12 in t12.properties) if ("children" !== r12 && s$.call(t12.properties, r12)) {
          let i11 = (function(e13, t13, n13) {
            let r13 = (0, H.I)(e13.schema, t13);
            if (!(null == n13 || "number" == typeof n13 && Number.isNaN(n13))) {
              if (Array.isArray(n13) && (n13 = r13.commaSeparated ? (0, F.A)(n13) : (0, G.A)(n13)), "style" === r13.property) {
                let t14 = "object" == typeof n13 ? n13 : (function(e14, t15) {
                  try {
                    return sq(t15, { reactCompat: true });
                  } catch (n14) {
                    if (e14.ignoreInvalidStyle) return {};
                    let t16 = new sK("Cannot parse `style` attribute", { ancestors: e14.ancestors, cause: n14, ruleId: "style", source: "hast-util-to-jsx-runtime" });
                    throw t16.file = e14.filePath || void 0, t16.url = s2 + "#cannot-parse-style-attribute", t16;
                  }
                })(e13, String(n13));
                return "css" === e13.stylePropertyNameCase && (t14 = (function(e14) {
                  let t15, n14 = {};
                  for (t15 in e14) s$.call(e14, t15) && (n14[(function(e15) {
                    let t16 = e15.replace(sZ, s7);
                    return "ms-" === t16.slice(0, 3) && (t16 = "-" + t16), t16;
                  })(t15)] = e14[t15]);
                  return n14;
                })(t14)), ["style", t14];
              }
              return ["react" === e13.elementAttributeNameCase && r13.space ? sY[r13.property] || r13.property : r13.attribute, n13];
            }
          })(e12, r12, t12.properties[r12]);
          if (i11) {
            let [r13, s11] = i11;
            e12.tableCellAlignToStyle && "align" === r13 && "string" == typeof s11 && s0.has(t12.tagName) ? n12 = s11 : a11[r13] = s11;
          }
        }
        return n12 && ((a11.style || (a11.style = {}))["css" === e12.stylePropertyNameCase ? "text-align" : "textAlign"] = n12), a11;
      })(e11, t11), o10 = s9(e11, t11);
      return s1.has(t11.tagName) && (o10 = o10.filter(function(e12) {
        return "string" != typeof e12 || !(0, sz.m)(e12);
      })), s5(e11, s10, i10, t11), s8(s10, o10), e11.ancestors.pop(), e11.schema = r11, e11.create(t11, i10, s10, n11);
    })(e10, t10, n10) : "mdxFlowExpression" === t10.type || "mdxTextExpression" === t10.type ? (function(e11, t11) {
      if (t11.data && t11.data.estree && e11.evaluater) {
        let n11 = t11.data.estree.body[0];
        return n11.type, e11.evaluater.evaluateExpression(n11.expression);
      }
      s6(e11, t11.position);
    })(e10, t10) : "mdxJsxFlowElement" === t10.type || "mdxJsxTextElement" === t10.type ? (function(e11, t11, n11) {
      let r11 = e11.schema, a10 = r11;
      "svg" === t11.name && "html" === r11.space && (e11.schema = w.JW), e11.ancestors.push(t11);
      let i10 = null === t11.name ? e11.Fragment : s4(e11, t11.name, true), s10 = (function(e12, t12) {
        let n12 = {};
        for (let r12 of t12.attributes) if ("mdxJsxExpressionAttribute" === r12.type) if (r12.data && r12.data.estree && e12.evaluater) {
          let t13 = r12.data.estree.body[0];
          t13.type;
          let a11 = t13.expression;
          a11.type;
          let i11 = a11.properties[0];
          i11.type, Object.assign(n12, e12.evaluater.evaluateExpression(i11.argument));
        } else s6(e12, t12.position);
        else {
          let a11, i11 = r12.name;
          if (r12.value && "object" == typeof r12.value) if (r12.value.data && r12.value.data.estree && e12.evaluater) {
            let t13 = r12.value.data.estree.body[0];
            t13.type, a11 = e12.evaluater.evaluateExpression(t13.expression);
          } else s6(e12, t12.position);
          else a11 = null === r12.value || r12.value;
          n12[i11] = a11;
        }
        return n12;
      })(e11, t11), o10 = s9(e11, t11);
      return s5(e11, s10, i10, t11), s8(s10, o10), e11.ancestors.pop(), e11.schema = r11, e11.create(t11, i10, s10, n11);
    })(e10, t10, n10) : "mdxjsEsm" === t10.type ? (function(e11, t11) {
      if (t11.data && t11.data.estree && e11.evaluater) return e11.evaluater.evaluateProgram(t11.data.estree);
      s6(e11, t11.position);
    })(e10, t10) : "root" === t10.type ? (function(e11, t11, n11) {
      let r11 = {};
      return s8(r11, s9(e11, t11)), e11.create(t11, e11.Fragment, r11, n11);
    })(e10, t10, n10) : "text" === t10.type ? (r10 = 0, t10.value) : void 0;
  }
  function s5(e10, t10, n10, r10) {
    "string" != typeof n10 && n10 !== e10.Fragment && e10.passNode && (t10.node = r10);
  }
  function s8(e10, t10) {
    if (t10.length > 0) {
      let n10 = t10.length > 1 ? t10 : t10[0];
      n10 && (e10.children = n10);
    }
  }
  function s9(e10, t10) {
    let n10 = [], r10 = -1, a10 = e10.passKeys ? /* @__PURE__ */ new Map() : sJ;
    for (; ++r10 < t10.children.length; ) {
      let i10, s10 = t10.children[r10];
      if (e10.passKeys) {
        let e11 = "element" === s10.type ? s10.tagName : "mdxJsxFlowElement" === s10.type || "mdxJsxTextElement" === s10.type ? s10.name : void 0;
        if (e11) {
          let t11 = a10.get(e11) || 0;
          i10 = e11 + "-" + t11, a10.set(e11, t11 + 1);
        }
      }
      let o10 = s3(e10, s10, i10);
      void 0 !== o10 && n10.push(o10);
    }
    return n10;
  }
  function s4(e10, t10, n10) {
    let r10;
    if (n10) if (t10.includes(".")) {
      let e11, n11 = t10.split("."), a10 = -1;
      for (; ++a10 < n11.length; ) {
        let t11 = sj(n11[a10]) ? { type: "Identifier", name: n11[a10] } : { type: "Literal", value: n11[a10] };
        e11 = e11 ? { type: "MemberExpression", object: e11, property: t11, computed: !!(a10 && "Literal" === t11.type), optional: false } : t11;
      }
      r10 = e11;
    } else r10 = sj(t10) && !/^[a-z]/.test(t10) ? { type: "Identifier", name: t10 } : { type: "Literal", value: t10 };
    else r10 = { type: "Literal", value: t10 };
    if ("Literal" === r10.type) {
      let t11 = r10.value;
      return s$.call(e10.components, t11) ? e10.components[t11] : t11;
    }
    if (e10.evaluater) return e10.evaluater.evaluateExpression(r10);
    s6(e10);
  }
  function s6(e10, t10) {
    let n10 = new sK("Cannot handle MDX estrees without `createEvaluater`", { ancestors: e10.ancestors, place: t10, ruleId: "mdx-estree", source: "hast-util-to-jsx-runtime" });
    throw n10.file = e10.filePath || void 0, n10.url = s2 + "#cannot-handle-mdx-estrees-without-createevaluater", n10;
  }
  function s7(e10) {
    return "-" + e10.toLowerCase();
  }
  class oe {
    constructor(e10) {
      this.left = e10 ? [...e10] : [], this.right = [];
    }
    get(e10) {
      if (e10 < 0 || e10 >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e10 + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
      return e10 < this.left.length ? this.left[e10] : this.right[this.right.length - e10 + this.left.length - 1];
    }
    get length() {
      return this.left.length + this.right.length;
    }
    shift() {
      return this.setCursor(0), this.right.pop();
    }
    slice(e10, t10) {
      let n10 = null == t10 ? Number.POSITIVE_INFINITY : t10;
      return n10 < this.left.length ? this.left.slice(e10, n10) : e10 > this.left.length ? this.right.slice(this.right.length - n10 + this.left.length, this.right.length - e10 + this.left.length).reverse() : this.left.slice(e10).concat(this.right.slice(this.right.length - n10 + this.left.length).reverse());
    }
    splice(e10, t10, n10) {
      this.setCursor(Math.trunc(e10));
      let r10 = this.right.splice(this.right.length - (t10 || 0), Number.POSITIVE_INFINITY);
      return n10 && ot(this.left, n10), r10.reverse();
    }
    pop() {
      return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
    }
    push(e10) {
      this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e10);
    }
    pushMany(e10) {
      this.setCursor(Number.POSITIVE_INFINITY), ot(this.left, e10);
    }
    unshift(e10) {
      this.setCursor(0), this.right.push(e10);
    }
    unshiftMany(e10) {
      this.setCursor(0), ot(this.right, e10.reverse());
    }
    setCursor(e10) {
      if (e10 !== this.left.length && (!(e10 > this.left.length) || 0 !== this.right.length) && (!(e10 < 0) || 0 !== this.left.length)) if (e10 < this.left.length) {
        let t10 = this.left.splice(e10, Number.POSITIVE_INFINITY);
        ot(this.right, t10.reverse());
      } else {
        let t10 = this.right.splice(this.left.length + this.right.length - e10, Number.POSITIVE_INFINITY);
        ot(this.left, t10.reverse());
      }
    }
  }
  function ot(e10, t10) {
    let n10 = 0;
    if (t10.length < 1e4) e10.push(...t10);
    else for (; n10 < t10.length; ) e10.push(...t10.slice(n10, n10 + 1e4)), n10 += 1e4;
  }
  function on(e10) {
    let t10, n10, r10, a10, i10, s10, o10, l10 = {}, c4 = -1, u2 = new oe(e10);
    for (; ++c4 < u2.length; ) {
      for (; c4 in l10; ) c4 = l10[c4];
      if (t10 = u2.get(c4), c4 && "chunkFlow" === t10[1].type && "listItemPrefix" === u2.get(c4 - 1)[1].type && ((r10 = 0) < (s10 = t10[1]._tokenizer.events).length && "lineEndingBlank" === s10[r10][1].type && (r10 += 2), r10 < s10.length && "content" === s10[r10][1].type)) for (; ++r10 < s10.length && "content" !== s10[r10][1].type; ) "chunkText" === s10[r10][1].type && (s10[r10][1]._isInFirstContentOfListItem = true, r10++);
      if ("enter" === t10[0]) t10[1].contentType && (Object.assign(l10, (function(e11, t11) {
        let n11, r11, a11 = e11.get(t11)[1], i11 = e11.get(t11)[2], s11 = t11 - 1, o11 = [], l11 = a11._tokenizer;
        !l11 && (l11 = i11.parser[a11.contentType](a11.start), a11._contentTypeTextTrailing && (l11._contentTypeTextTrailing = true));
        let c5 = l11.events, u3 = [], d2 = {}, h2 = -1, p2 = a11, m2 = 0, f2 = 0, E2 = [0];
        for (; p2; ) {
          for (; e11.get(++s11)[1] !== p2; ) ;
          o11.push(s11), !p2._tokenizer && (n11 = i11.sliceStream(p2), p2.next || n11.push(null), r11 && l11.defineSkip(p2.start), p2._isInFirstContentOfListItem && (l11._gfmTasklistFirstContentOfListItem = true), l11.write(n11), p2._isInFirstContentOfListItem && (l11._gfmTasklistFirstContentOfListItem = void 0)), r11 = p2, p2 = p2.next;
        }
        for (p2 = a11; ++h2 < c5.length; ) "exit" === c5[h2][0] && "enter" === c5[h2 - 1][0] && c5[h2][1].type === c5[h2 - 1][1].type && c5[h2][1].start.line !== c5[h2][1].end.line && (f2 = h2 + 1, E2.push(f2), p2._tokenizer = void 0, p2.previous = void 0, p2 = p2.next);
        for (l11.events = [], p2 ? (p2._tokenizer = void 0, p2.previous = void 0) : E2.pop(), h2 = E2.length; h2--; ) {
          let t12 = c5.slice(E2[h2], E2[h2 + 1]), n12 = o11.pop();
          u3.push([n12, n12 + t12.length - 1]), e11.splice(n12, 2, t12);
        }
        for (u3.reverse(), h2 = -1; ++h2 < u3.length; ) d2[m2 + u3[h2][0]] = m2 + u3[h2][1], m2 += u3[h2][1] - u3[h2][0] - 1;
        return d2;
      })(u2, c4)), c4 = l10[c4], o10 = true);
      else if (t10[1]._container) {
        for (r10 = c4, n10 = void 0; r10--; ) if ("lineEnding" === (a10 = u2.get(r10))[1].type || "lineEndingBlank" === a10[1].type) "enter" === a10[0] && (n10 && (u2.get(n10)[1].type = "lineEndingBlank"), a10[1].type = "lineEnding", n10 = r10);
        else if ("linePrefix" === a10[1].type || "listItemIndent" === a10[1].type) ;
        else break;
        n10 && (t10[1].end = { ...u2.get(n10)[1].start }, (i10 = u2.slice(n10, c4)).unshift(t10), u2.splice(n10, c4 - n10 + 1, i10));
      }
    }
    return ri(e10, 0, Number.POSITIVE_INFINITY, u2.slice(0)), !o10;
  }
  let or = { tokenize: function(e10) {
    let t10, n10 = e10.attempt(this.parser.constructs.contentInitial, function(t11) {
      return null === t11 ? void e10.consume(t11) : (e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), aT(e10, n10, "linePrefix"));
    }, function(n11) {
      return e10.enter("paragraph"), (function n12(r10) {
        let a10 = e10.enter("chunkText", { contentType: "text", previous: t10 });
        return t10 && (t10.next = a10), t10 = a10, (function t11(r11) {
          if (null === r11) {
            e10.exit("chunkText"), e10.exit("paragraph"), e10.consume(r11);
            return;
          }
          return nV(r11) ? (e10.consume(r11), e10.exit("chunkText"), n12) : (e10.consume(r11), t11);
        })(r10);
      })(n11);
    });
    return n10;
  } }, oa = { tokenize: function(e10) {
    let t10, n10, r10, a10 = this, i10 = [], s10 = 0;
    return o10;
    function o10(t11) {
      if (s10 < i10.length) {
        let n11 = i10[s10];
        return a10.containerState = n11[1], e10.attempt(n11[0].continuation, l10, c4)(t11);
      }
      return c4(t11);
    }
    function l10(e11) {
      if (s10++, a10.containerState._closeFlow) {
        let n11;
        a10.containerState._closeFlow = void 0, t10 && T2();
        let r11 = a10.events.length, i11 = r11;
        for (; i11--; ) if ("exit" === a10.events[i11][0] && "chunkFlow" === a10.events[i11][1].type) {
          n11 = a10.events[i11][1].end;
          break;
        }
        E2(s10);
        let o11 = r11;
        for (; o11 < a10.events.length; ) a10.events[o11][1].end = { ...n11 }, o11++;
        return ri(a10.events, i11 + 1, 0, a10.events.slice(r11)), a10.events.length = o11, c4(e11);
      }
      return o10(e11);
    }
    function c4(n11) {
      if (s10 === i10.length) {
        if (!t10) return h2(n11);
        if (t10.currentConstruct && t10.currentConstruct.concrete) return m2(n11);
        a10.interrupt = !!(t10.currentConstruct && !t10._gfmTableDynamicInterruptHack);
      }
      return a10.containerState = {}, e10.check(oi, u2, d2)(n11);
    }
    function u2(e11) {
      return t10 && T2(), E2(s10), h2(e11);
    }
    function d2(e11) {
      return a10.parser.lazy[a10.now().line] = s10 !== i10.length, r10 = a10.now().offset, m2(e11);
    }
    function h2(t11) {
      return a10.containerState = {}, e10.attempt(oi, p2, m2)(t11);
    }
    function p2(e11) {
      return s10++, i10.push([a10.currentConstruct, a10.containerState]), h2(e11);
    }
    function m2(r11) {
      if (null === r11) {
        t10 && T2(), E2(0), e10.consume(r11);
        return;
      }
      return t10 = t10 || a10.parser.flow(a10.now()), e10.enter("chunkFlow", { _tokenizer: t10, contentType: "flow", previous: n10 }), (function t11(n11) {
        if (null === n11) {
          f2(e10.exit("chunkFlow"), true), E2(0), e10.consume(n11);
          return;
        }
        return nV(n11) ? (e10.consume(n11), f2(e10.exit("chunkFlow")), s10 = 0, a10.interrupt = void 0, o10) : (e10.consume(n11), t11);
      })(r11);
    }
    function f2(e11, i11) {
      let o11 = a10.sliceStream(e11);
      if (i11 && o11.push(null), e11.previous = n10, n10 && (n10.next = e11), n10 = e11, t10.defineSkip(e11.start), t10.write(o11), a10.parser.lazy[e11.start.line]) {
        let e12, n11, i12 = t10.events.length;
        for (; i12--; ) if (t10.events[i12][1].start.offset < r10 && (!t10.events[i12][1].end || t10.events[i12][1].end.offset > r10)) return;
        let o12 = a10.events.length, l11 = o12;
        for (; l11--; ) if ("exit" === a10.events[l11][0] && "chunkFlow" === a10.events[l11][1].type) {
          if (e12) {
            n11 = a10.events[l11][1].end;
            break;
          }
          e12 = true;
        }
        for (E2(s10), i12 = o12; i12 < a10.events.length; ) a10.events[i12][1].end = { ...n11 }, i12++;
        ri(a10.events, l11 + 1, 0, a10.events.slice(o12)), a10.events.length = i12;
      }
    }
    function E2(t11) {
      let n11 = i10.length;
      for (; n11-- > t11; ) {
        let t12 = i10[n11];
        a10.containerState = t12[1], t12[0].exit.call(a10, e10);
      }
      i10.length = t11;
    }
    function T2() {
      t10.write([null]), n10 = void 0, t10 = void 0, a10.containerState._closeFlow = void 0;
    }
  } }, oi = { tokenize: function(e10, t10, n10) {
    return aT(e10, e10.attempt(this.parser.constructs.document, t10, n10), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
  } }, os = { resolve: function(e10) {
    return on(e10), e10;
  }, tokenize: function(e10, t10) {
    let n10;
    return function(t11) {
      return e10.enter("content"), n10 = e10.enter("chunkContent", { contentType: "content" }), r10(t11);
    };
    function r10(t11) {
      return null === t11 ? a10(t11) : nV(t11) ? e10.check(oo, i10, a10)(t11) : (e10.consume(t11), r10);
    }
    function a10(n11) {
      return e10.exit("chunkContent"), e10.exit("content"), t10(n11);
    }
    function i10(t11) {
      return e10.consume(t11), e10.exit("chunkContent"), n10.next = e10.enter("chunkContent", { contentType: "content", previous: n10 }), n10 = n10.next, r10;
    }
  } }, oo = { partial: true, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return e10.exit("chunkContent"), e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), aT(e10, a10, "linePrefix");
    };
    function a10(a11) {
      if (null === a11 || nV(a11)) return n10(a11);
      let i10 = r10.events[r10.events.length - 1];
      return !r10.parser.constructs.disable.null.includes("codeIndented") && i10 && "linePrefix" === i10[1].type && i10[2].sliceSerialize(i10[1], true).length >= 4 ? t10(a11) : e10.interrupt(r10.parser.constructs.flow, n10, t10)(a11);
    }
  } }, ol = { tokenize: function(e10) {
    let t10 = this, n10 = e10.attempt(ag, function(r11) {
      return null === r11 ? void e10.consume(r11) : (e10.enter("lineEndingBlank"), e10.consume(r11), e10.exit("lineEndingBlank"), t10.currentConstruct = void 0, n10);
    }, e10.attempt(this.parser.constructs.flowInitial, r10, aT(e10, e10.attempt(this.parser.constructs.flow, r10, e10.attempt(os, r10)), "linePrefix")));
    return n10;
    function r10(r11) {
      return null === r11 ? void e10.consume(r11) : (e10.enter("lineEnding"), e10.consume(r11), e10.exit("lineEnding"), t10.currentConstruct = void 0, n10);
    }
  } }, oc = { resolveAll: op() }, ou = oh("string"), od = oh("text");
  function oh(e10) {
    return { resolveAll: op("text" === e10 ? om : void 0), tokenize: function(t10) {
      let n10 = this, r10 = this.parser.constructs[e10], a10 = t10.attempt(r10, i10, s10);
      return i10;
      function i10(e11) {
        return l10(e11) ? a10(e11) : s10(e11);
      }
      function s10(e11) {
        return null === e11 ? void t10.consume(e11) : (t10.enter("data"), t10.consume(e11), o10);
      }
      function o10(e11) {
        return l10(e11) ? (t10.exit("data"), a10(e11)) : (t10.consume(e11), o10);
      }
      function l10(e11) {
        if (null === e11) return true;
        let t11 = r10[e11], a11 = -1;
        if (t11) for (; ++a11 < t11.length; ) {
          let e12 = t11[a11];
          if (!e12.previous || e12.previous.call(n10, n10.previous)) return true;
        }
        return false;
      }
    } };
  }
  function op(e10) {
    return function(t10, n10) {
      let r10, a10 = -1;
      for (; ++a10 <= t10.length; ) void 0 === r10 ? t10[a10] && "data" === t10[a10][1].type && (r10 = a10, a10++) : t10[a10] && "data" === t10[a10][1].type || (a10 !== r10 + 2 && (t10[r10][1].end = t10[a10 - 1][1].end, t10.splice(r10 + 2, a10 - r10 - 2), a10 = r10 + 2), r10 = void 0);
      return e10 ? e10(t10, n10) : t10;
    };
  }
  function om(e10, t10) {
    let n10 = 0;
    for (; ++n10 <= e10.length; ) if ((n10 === e10.length || "lineEnding" === e10[n10][1].type) && "data" === e10[n10 - 1][1].type) {
      let r10, a10 = e10[n10 - 1][1], i10 = t10.sliceStream(a10), s10 = i10.length, o10 = -1, l10 = 0;
      for (; s10--; ) {
        let e11 = i10[s10];
        if ("string" == typeof e11) {
          for (o10 = e11.length; 32 === e11.charCodeAt(o10 - 1); ) l10++, o10--;
          if (o10) break;
          o10 = -1;
        } else if (-2 === e11) r10 = true, l10++;
        else if (-1 === e11) ;
        else {
          s10++;
          break;
        }
      }
      if (t10._contentTypeTextTrailing && n10 === e10.length && (l10 = 0), l10) {
        let i11 = { type: n10 === e10.length || r10 || l10 < 2 ? "lineSuffix" : "hardBreakTrailing", start: { _bufferIndex: s10 ? o10 : a10.start._bufferIndex + o10, _index: a10.start._index + s10, line: a10.end.line, column: a10.end.column - l10, offset: a10.end.offset - l10 }, end: { ...a10.end } };
        a10.end = { ...i11.start }, a10.start.offset === a10.end.offset ? Object.assign(a10, i11) : (e10.splice(n10, 0, ["enter", i11, t10], ["exit", i11, t10]), n10 += 2);
      }
      n10++;
    }
    return e10;
  }
  let of = { name: "thematicBreak", tokenize: function(e10, t10, n10) {
    let r10, a10 = 0;
    return function(i10) {
      var s10;
      return e10.enter("thematicBreak"), r10 = s10 = i10, (function i11(s11) {
        return s11 === r10 ? (e10.enter("thematicBreakSequence"), (function t11(n11) {
          return n11 === r10 ? (e10.consume(n11), a10++, t11) : (e10.exit("thematicBreakSequence"), nQ(n11) ? aT(e10, i11, "whitespace")(n11) : i11(n11));
        })(s11)) : a10 >= 3 && (null === s11 || nV(s11)) ? (e10.exit("thematicBreak"), t10(s11)) : n10(s11);
      })(s10);
    };
  } }, oE = { continuation: { tokenize: function(e10, t10, n10) {
    let r10 = this;
    return r10.containerState._closeFlow = void 0, e10.check(ag, function(n11) {
      return r10.containerState.furtherBlankLines = r10.containerState.furtherBlankLines || r10.containerState.initialBlankLine, aT(e10, t10, "listItemIndent", r10.containerState.size + 1)(n11);
    }, function(n11) {
      return r10.containerState.furtherBlankLines || !nQ(n11) ? (r10.containerState.furtherBlankLines = void 0, r10.containerState.initialBlankLine = void 0, a10(n11)) : (r10.containerState.furtherBlankLines = void 0, r10.containerState.initialBlankLine = void 0, e10.attempt(og, t10, a10)(n11));
    });
    function a10(a11) {
      return r10.containerState._closeFlow = true, r10.interrupt = void 0, aT(e10, e10.attempt(oE, t10, n10), "linePrefix", r10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(a11);
    }
  } }, exit: function(e10) {
    e10.exit(this.containerState.type);
  }, name: "list", tokenize: function(e10, t10, n10) {
    let r10 = this, a10 = r10.events[r10.events.length - 1], i10 = a10 && "linePrefix" === a10[1].type ? a10[2].sliceSerialize(a10[1], true).length : 0, s10 = 0;
    return function(t11) {
      let a11 = r10.containerState.type || (42 === t11 || 43 === t11 || 45 === t11 ? "listUnordered" : "listOrdered");
      if ("listUnordered" === a11 ? !r10.containerState.marker || t11 === r10.containerState.marker : nz(t11)) {
        if (r10.containerState.type || (r10.containerState.type = a11, e10.enter(a11, { _container: true })), "listUnordered" === a11) return e10.enter("listItemPrefix"), 42 === t11 || 45 === t11 ? e10.check(of, n10, o10)(t11) : o10(t11);
        if (!r10.interrupt || 49 === t11) return e10.enter("listItemPrefix"), e10.enter("listItemValue"), (function t12(a12) {
          return nz(a12) && ++s10 < 10 ? (e10.consume(a12), t12) : (!r10.interrupt || s10 < 2) && (r10.containerState.marker ? a12 === r10.containerState.marker : 41 === a12 || 46 === a12) ? (e10.exit("listItemValue"), o10(a12)) : n10(a12);
        })(t11);
      }
      return n10(t11);
    };
    function o10(t11) {
      return e10.enter("listItemMarker"), e10.consume(t11), e10.exit("listItemMarker"), r10.containerState.marker = r10.containerState.marker || t11, e10.check(ag, r10.interrupt ? n10 : l10, e10.attempt(oT, u2, c4));
    }
    function l10(e11) {
      return r10.containerState.initialBlankLine = true, i10++, u2(e11);
    }
    function c4(t11) {
      return nQ(t11) ? (e10.enter("listItemPrefixWhitespace"), e10.consume(t11), e10.exit("listItemPrefixWhitespace"), u2) : n10(t11);
    }
    function u2(n11) {
      return r10.containerState.size = i10 + r10.sliceSerialize(e10.exit("listItemPrefix"), true).length, t10(n11);
    }
  } }, oT = { partial: true, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return aT(e10, function(e11) {
      let a10 = r10.events[r10.events.length - 1];
      return !nQ(e11) && a10 && "listItemPrefixWhitespace" === a10[1].type ? t10(e11) : n10(e11);
    }, "listItemPrefixWhitespace", r10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
  } }, og = { partial: true, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return aT(e10, function(e11) {
      let a10 = r10.events[r10.events.length - 1];
      return a10 && "listItemIndent" === a10[1].type && a10[2].sliceSerialize(a10[1], true).length === r10.containerState.size ? t10(e11) : n10(e11);
    }, "listItemIndent", r10.containerState.size + 1);
  } }, oA = { continuation: { tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return nQ(t11) ? aT(e10, a10, "linePrefix", r10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t11) : a10(t11);
    };
    function a10(r11) {
      return e10.attempt(oA, t10, n10)(r11);
    }
  } }, exit: function(e10) {
    e10.exit("blockQuote");
  }, name: "blockQuote", tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      if (62 === t11) {
        let n11 = r10.containerState;
        return n11.open || (e10.enter("blockQuote", { _container: true }), n11.open = true), e10.enter("blockQuotePrefix"), e10.enter("blockQuoteMarker"), e10.consume(t11), e10.exit("blockQuoteMarker"), a10;
      }
      return n10(t11);
    };
    function a10(n11) {
      return nQ(n11) ? (e10.enter("blockQuotePrefixWhitespace"), e10.consume(n11), e10.exit("blockQuotePrefixWhitespace"), e10.exit("blockQuotePrefix"), t10) : (e10.exit("blockQuotePrefix"), t10(n11));
    }
  } };
  function o_(e10, t10, n10, r10, a10, i10, s10, o10, l10) {
    let c4 = l10 || Number.POSITIVE_INFINITY, u2 = 0;
    return function(t11) {
      return 60 === t11 ? (e10.enter(r10), e10.enter(a10), e10.enter(i10), e10.consume(t11), e10.exit(i10), d2) : null === t11 || 32 === t11 || 41 === t11 || nj(t11) ? n10(t11) : (e10.enter(r10), e10.enter(s10), e10.enter(o10), e10.enter("chunkString", { contentType: "string" }), m2(t11));
    };
    function d2(n11) {
      return 62 === n11 ? (e10.enter(i10), e10.consume(n11), e10.exit(i10), e10.exit(a10), e10.exit(r10), t10) : (e10.enter(o10), e10.enter("chunkString", { contentType: "string" }), h2(n11));
    }
    function h2(t11) {
      return 62 === t11 ? (e10.exit("chunkString"), e10.exit(o10), d2(t11)) : null === t11 || 60 === t11 || nV(t11) ? n10(t11) : (e10.consume(t11), 92 === t11 ? p2 : h2);
    }
    function p2(t11) {
      return 60 === t11 || 62 === t11 || 92 === t11 ? (e10.consume(t11), h2) : h2(t11);
    }
    function m2(a11) {
      return !u2 && (null === a11 || 41 === a11 || nW(a11)) ? (e10.exit("chunkString"), e10.exit(o10), e10.exit(s10), e10.exit(r10), t10(a11)) : u2 < c4 && 40 === a11 ? (e10.consume(a11), u2++, m2) : 41 === a11 ? (e10.consume(a11), u2--, m2) : null === a11 || 32 === a11 || 40 === a11 || nj(a11) ? n10(a11) : (e10.consume(a11), 92 === a11 ? f2 : m2);
    }
    function f2(t11) {
      return 40 === t11 || 41 === t11 || 92 === t11 ? (e10.consume(t11), m2) : m2(t11);
    }
  }
  function ob(e10, t10, n10, r10, a10, i10) {
    let s10, o10 = this, l10 = 0;
    return function(t11) {
      return e10.enter(r10), e10.enter(a10), e10.consume(t11), e10.exit(a10), e10.enter(i10), c4;
    };
    function c4(d3) {
      return l10 > 999 || null === d3 || 91 === d3 || 93 === d3 && !s10 || 94 === d3 && !l10 && "_hiddenFootnoteSupport" in o10.parser.constructs ? n10(d3) : 93 === d3 ? (e10.exit(i10), e10.enter(a10), e10.consume(d3), e10.exit(a10), e10.exit(r10), t10) : nV(d3) ? (e10.enter("lineEnding"), e10.consume(d3), e10.exit("lineEnding"), c4) : (e10.enter("chunkString", { contentType: "string" }), u2(d3));
    }
    function u2(t11) {
      return null === t11 || 91 === t11 || 93 === t11 || nV(t11) || l10++ > 999 ? (e10.exit("chunkString"), c4(t11)) : (e10.consume(t11), s10 || (s10 = !nQ(t11)), 92 === t11 ? d2 : u2);
    }
    function d2(t11) {
      return 91 === t11 || 92 === t11 || 93 === t11 ? (e10.consume(t11), l10++, u2) : u2(t11);
    }
  }
  function ok(e10, t10, n10, r10, a10, i10) {
    let s10;
    return function(t11) {
      return 34 === t11 || 39 === t11 || 40 === t11 ? (e10.enter(r10), e10.enter(a10), e10.consume(t11), e10.exit(a10), s10 = 40 === t11 ? 41 : t11, o10) : n10(t11);
    };
    function o10(n11) {
      return n11 === s10 ? (e10.enter(a10), e10.consume(n11), e10.exit(a10), e10.exit(r10), t10) : (e10.enter(i10), l10(n11));
    }
    function l10(t11) {
      return t11 === s10 ? (e10.exit(i10), o10(s10)) : null === t11 ? n10(t11) : nV(t11) ? (e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), aT(e10, l10, "linePrefix")) : (e10.enter("chunkString", { contentType: "string" }), c4(t11));
    }
    function c4(t11) {
      return t11 === s10 || null === t11 || nV(t11) ? (e10.exit("chunkString"), l10(t11)) : (e10.consume(t11), 92 === t11 ? u2 : c4);
    }
    function u2(t11) {
      return t11 === s10 || 92 === t11 ? (e10.consume(t11), c4) : c4(t11);
    }
  }
  function oN(e10, t10) {
    let n10;
    return function r10(a10) {
      return nV(a10) ? (e10.enter("lineEnding"), e10.consume(a10), e10.exit("lineEnding"), n10 = true, r10) : nQ(a10) ? aT(e10, r10, n10 ? "linePrefix" : "lineSuffix")(a10) : t10(a10);
    };
  }
  let oC = { partial: true, tokenize: function(e10, t10, n10) {
    return function(t11) {
      return nW(t11) ? oN(e10, r10)(t11) : n10(t11);
    };
    function r10(t11) {
      return ok(e10, a10, n10, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t11);
    }
    function a10(t11) {
      return nQ(t11) ? aT(e10, i10, "whitespace")(t11) : i10(t11);
    }
    function i10(e11) {
      return null === e11 || nV(e11) ? t10(e11) : n10(e11);
    }
  } }, oS = { name: "codeIndented", tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return e10.enter("codeIndented"), aT(e10, a10, "linePrefix", 5)(t11);
    };
    function a10(t11) {
      let a11 = r10.events[r10.events.length - 1];
      return a11 && "linePrefix" === a11[1].type && a11[2].sliceSerialize(a11[1], true).length >= 4 ? (function t12(n11) {
        return null === n11 ? i10(n11) : nV(n11) ? e10.attempt(oI, t12, i10)(n11) : (e10.enter("codeFlowValue"), (function n12(r11) {
          return null === r11 || nV(r11) ? (e10.exit("codeFlowValue"), t12(r11)) : (e10.consume(r11), n12);
        })(n11));
      })(t11) : n10(t11);
    }
    function i10(n11) {
      return e10.exit("codeIndented"), t10(n11);
    }
  } }, oI = { partial: true, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return a10;
    function a10(t11) {
      return r10.parser.lazy[r10.now().line] ? n10(t11) : nV(t11) ? (e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), a10) : aT(e10, i10, "linePrefix", 5)(t11);
    }
    function i10(e11) {
      let i11 = r10.events[r10.events.length - 1];
      return i11 && "linePrefix" === i11[1].type && i11[2].sliceSerialize(i11[1], true).length >= 4 ? t10(e11) : nV(e11) ? a10(e11) : n10(e11);
    }
  } }, oy = { name: "setextUnderline", resolveTo: function(e10, t10) {
    let n10, r10, a10, i10 = e10.length;
    for (; i10--; ) if ("enter" === e10[i10][0]) {
      if ("content" === e10[i10][1].type) {
        n10 = i10;
        break;
      }
      "paragraph" === e10[i10][1].type && (r10 = i10);
    } else "content" === e10[i10][1].type && e10.splice(i10, 1), a10 || "definition" !== e10[i10][1].type || (a10 = i10);
    let s10 = { type: "setextHeading", start: { ...e10[n10][1].start }, end: { ...e10[e10.length - 1][1].end } };
    return e10[r10][1].type = "setextHeadingText", a10 ? (e10.splice(r10, 0, ["enter", s10, t10]), e10.splice(a10 + 1, 0, ["exit", e10[n10][1], t10]), e10[n10][1].end = { ...e10[a10][1].end }) : e10[n10][1] = s10, e10.push(["exit", s10, t10]), e10;
  }, tokenize: function(e10, t10, n10) {
    let r10, a10 = this;
    return function(t11) {
      var s10;
      let o10, l10 = a10.events.length;
      for (; l10--; ) if ("lineEnding" !== a10.events[l10][1].type && "linePrefix" !== a10.events[l10][1].type && "content" !== a10.events[l10][1].type) {
        o10 = "paragraph" === a10.events[l10][1].type;
        break;
      }
      return !a10.parser.lazy[a10.now().line] && (a10.interrupt || o10) ? (e10.enter("setextHeadingLine"), r10 = t11, s10 = t11, e10.enter("setextHeadingLineSequence"), (function t12(n11) {
        return n11 === r10 ? (e10.consume(n11), t12) : (e10.exit("setextHeadingLineSequence"), nQ(n11) ? aT(e10, i10, "lineSuffix")(n11) : i10(n11));
      })(s10)) : n10(t11);
    };
    function i10(r11) {
      return null === r11 || nV(r11) ? (e10.exit("setextHeadingLine"), t10(r11)) : n10(r11);
    }
  } }, oD = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"], oR = ["pre", "script", "style", "textarea"], ox = { partial: true, tokenize: function(e10, t10, n10) {
    return function(r10) {
      return e10.enter("lineEnding"), e10.consume(r10), e10.exit("lineEnding"), e10.attempt(ag, t10, n10);
    };
  } }, oO = { partial: true, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return nV(t11) ? (e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), a10) : n10(t11);
    };
    function a10(e11) {
      return r10.parser.lazy[r10.now().line] ? n10(e11) : t10(e11);
    }
  } }, oL = { partial: true, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return null === t11 ? n10(t11) : (e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), a10);
    };
    function a10(e11) {
      return r10.parser.lazy[r10.now().line] ? n10(e11) : t10(e11);
    }
  } }, ov = { concrete: true, name: "codeFenced", tokenize: function(e10, t10, n10) {
    let r10, a10 = this, i10 = { partial: true, tokenize: function(e11, t11, n11) {
      let i11 = 0;
      return function(t12) {
        return e11.enter("lineEnding"), e11.consume(t12), e11.exit("lineEnding"), s11;
      };
      function s11(t12) {
        return e11.enter("codeFencedFence"), nQ(t12) ? aT(e11, l11, "linePrefix", a10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t12) : l11(t12);
      }
      function l11(t12) {
        return t12 === r10 ? (e11.enter("codeFencedFenceSequence"), (function t13(a11) {
          return a11 === r10 ? (i11++, e11.consume(a11), t13) : i11 >= o10 ? (e11.exit("codeFencedFenceSequence"), nQ(a11) ? aT(e11, c5, "whitespace")(a11) : c5(a11)) : n11(a11);
        })(t12)) : n11(t12);
      }
      function c5(r11) {
        return null === r11 || nV(r11) ? (e11.exit("codeFencedFence"), t11(r11)) : n11(r11);
      }
    } }, s10 = 0, o10 = 0;
    return function(t11) {
      var i11 = t11;
      let c5 = a10.events[a10.events.length - 1];
      return s10 = c5 && "linePrefix" === c5[1].type ? c5[2].sliceSerialize(c5[1], true).length : 0, r10 = i11, e10.enter("codeFenced"), e10.enter("codeFencedFence"), e10.enter("codeFencedFenceSequence"), (function t12(a11) {
        return a11 === r10 ? (o10++, e10.consume(a11), t12) : o10 < 3 ? n10(a11) : (e10.exit("codeFencedFenceSequence"), nQ(a11) ? aT(e10, l10, "whitespace")(a11) : l10(a11));
      })(i11);
    };
    function l10(i11) {
      return null === i11 || nV(i11) ? (e10.exit("codeFencedFence"), a10.interrupt ? t10(i11) : e10.check(oL, u2, m2)(i11)) : (e10.enter("codeFencedFenceInfo"), e10.enter("chunkString", { contentType: "string" }), (function t11(a11) {
        return null === a11 || nV(a11) ? (e10.exit("chunkString"), e10.exit("codeFencedFenceInfo"), l10(a11)) : nQ(a11) ? (e10.exit("chunkString"), e10.exit("codeFencedFenceInfo"), aT(e10, c4, "whitespace")(a11)) : 96 === a11 && a11 === r10 ? n10(a11) : (e10.consume(a11), t11);
      })(i11));
    }
    function c4(t11) {
      return null === t11 || nV(t11) ? l10(t11) : (e10.enter("codeFencedFenceMeta"), e10.enter("chunkString", { contentType: "string" }), (function t12(a11) {
        return null === a11 || nV(a11) ? (e10.exit("chunkString"), e10.exit("codeFencedFenceMeta"), l10(a11)) : 96 === a11 && a11 === r10 ? n10(a11) : (e10.consume(a11), t12);
      })(t11));
    }
    function u2(t11) {
      return e10.attempt(i10, m2, d2)(t11);
    }
    function d2(t11) {
      return e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), h2;
    }
    function h2(t11) {
      return s10 > 0 && nQ(t11) ? aT(e10, p2, "linePrefix", s10 + 1)(t11) : p2(t11);
    }
    function p2(t11) {
      return null === t11 || nV(t11) ? e10.check(oL, u2, m2)(t11) : (e10.enter("codeFlowValue"), (function t12(n11) {
        return null === n11 || nV(n11) ? (e10.exit("codeFlowValue"), p2(n11)) : (e10.consume(n11), t12);
      })(t11));
    }
    function m2(n11) {
      return e10.exit("codeFenced"), t10(n11);
    }
  } }, oM = document.createElement("i");
  function oP(e10) {
    let t10 = "&" + e10 + ";";
    oM.innerHTML = t10;
    let n10 = oM.textContent;
    return (59 !== n10.charCodeAt(n10.length - 1) || "semi" === e10) && n10 !== t10 && n10;
  }
  let ow = { name: "characterReference", tokenize: function(e10, t10, n10) {
    let r10, a10, i10 = this, s10 = 0;
    return function(t11) {
      return e10.enter("characterReference"), e10.enter("characterReferenceMarker"), e10.consume(t11), e10.exit("characterReferenceMarker"), o10;
    };
    function o10(t11) {
      return 35 === t11 ? (e10.enter("characterReferenceMarkerNumeric"), e10.consume(t11), e10.exit("characterReferenceMarkerNumeric"), l10) : (e10.enter("characterReferenceValue"), r10 = 31, a10 = nU, c4(t11));
    }
    function l10(t11) {
      return 88 === t11 || 120 === t11 ? (e10.enter("characterReferenceMarkerHexadecimal"), e10.consume(t11), e10.exit("characterReferenceMarkerHexadecimal"), e10.enter("characterReferenceValue"), r10 = 6, a10 = nY, c4) : (e10.enter("characterReferenceValue"), r10 = 7, a10 = nz, c4(t11));
    }
    function c4(o11) {
      if (59 === o11 && s10) {
        let r11 = e10.exit("characterReferenceValue");
        return a10 !== nU || oP(i10.sliceSerialize(r11)) ? (e10.enter("characterReferenceMarker"), e10.consume(o11), e10.exit("characterReferenceMarker"), e10.exit("characterReference"), t10) : n10(o11);
      }
      return a10(o11) && s10++ < r10 ? (e10.consume(o11), c4) : n10(o11);
    }
  } }, oF = { name: "characterEscape", tokenize: function(e10, t10, n10) {
    return function(t11) {
      return e10.enter("characterEscape"), e10.enter("escapeMarker"), e10.consume(t11), e10.exit("escapeMarker"), r10;
    };
    function r10(r11) {
      return nq(r11) ? (e10.enter("characterEscapeValue"), e10.consume(r11), e10.exit("characterEscapeValue"), e10.exit("characterEscape"), t10) : n10(r11);
    }
  } }, oB = { name: "lineEnding", tokenize: function(e10, t10) {
    return function(n10) {
      return e10.enter("lineEnding"), e10.consume(n10), e10.exit("lineEnding"), aT(e10, t10, "linePrefix");
    };
  } }, oH = { name: "labelEnd", resolveAll: function(e10) {
    let t10 = -1, n10 = [];
    for (; ++t10 < e10.length; ) {
      let r10 = e10[t10][1];
      if (n10.push(e10[t10]), "labelImage" === r10.type || "labelLink" === r10.type || "labelEnd" === r10.type) {
        let e11 = "labelImage" === r10.type ? 4 : 2;
        r10.type = "data", t10 += e11;
      }
    }
    return e10.length !== n10.length && ri(e10, 0, e10.length, n10), e10;
  }, resolveTo: function(e10, t10) {
    let n10, r10, a10, i10, s10 = e10.length, o10 = 0;
    for (; s10--; ) if (n10 = e10[s10][1], r10) {
      if ("link" === n10.type || "labelLink" === n10.type && n10._inactive) break;
      "enter" === e10[s10][0] && "labelLink" === n10.type && (n10._inactive = true);
    } else if (a10) {
      if ("enter" === e10[s10][0] && ("labelImage" === n10.type || "labelLink" === n10.type) && !n10._balanced && (r10 = s10, "labelLink" !== n10.type)) {
        o10 = 2;
        break;
      }
    } else "labelEnd" === n10.type && (a10 = s10);
    let l10 = { type: "labelLink" === e10[r10][1].type ? "link" : "image", start: { ...e10[r10][1].start }, end: { ...e10[e10.length - 1][1].end } }, c4 = { type: "label", start: { ...e10[r10][1].start }, end: { ...e10[a10][1].end } }, u2 = { type: "labelText", start: { ...e10[r10 + o10 + 2][1].end }, end: { ...e10[a10 - 2][1].start } };
    return i10 = rs(i10 = [["enter", l10, t10], ["enter", c4, t10]], e10.slice(r10 + 1, r10 + o10 + 3)), i10 = rs(i10, [["enter", u2, t10]]), i10 = rs(i10, ro(t10.parser.constructs.insideSpan.null, e10.slice(r10 + o10 + 4, a10 - 3), t10)), i10 = rs(i10, [["exit", u2, t10], e10[a10 - 2], e10[a10 - 1], ["exit", c4, t10]]), i10 = rs(i10, e10.slice(a10 + 1)), i10 = rs(i10, [["exit", l10, t10]]), ri(e10, r10, e10.length, i10), e10;
  }, tokenize: function(e10, t10, n10) {
    let r10, a10, i10 = this, s10 = i10.events.length;
    for (; s10--; ) if (("labelImage" === i10.events[s10][1].type || "labelLink" === i10.events[s10][1].type) && !i10.events[s10][1]._balanced) {
      r10 = i10.events[s10][1];
      break;
    }
    return function(t11) {
      return r10 ? r10._inactive ? u2(t11) : (a10 = i10.parser.defined.includes(rC(i10.sliceSerialize({ start: r10.end, end: i10.now() }))), e10.enter("labelEnd"), e10.enter("labelMarker"), e10.consume(t11), e10.exit("labelMarker"), e10.exit("labelEnd"), o10) : n10(t11);
    };
    function o10(t11) {
      return 40 === t11 ? e10.attempt(oU, c4, a10 ? c4 : u2)(t11) : 91 === t11 ? e10.attempt(oG, c4, a10 ? l10 : u2)(t11) : a10 ? c4(t11) : u2(t11);
    }
    function l10(t11) {
      return e10.attempt(oj, c4, u2)(t11);
    }
    function c4(e11) {
      return t10(e11);
    }
    function u2(e11) {
      return r10._balanced = true, n10(e11);
    }
  } }, oU = { tokenize: function(e10, t10, n10) {
    return function(t11) {
      return e10.enter("resource"), e10.enter("resourceMarker"), e10.consume(t11), e10.exit("resourceMarker"), r10;
    };
    function r10(t11) {
      return nW(t11) ? oN(e10, a10)(t11) : a10(t11);
    }
    function a10(t11) {
      return 41 === t11 ? c4(t11) : o_(e10, i10, s10, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t11);
    }
    function i10(t11) {
      return nW(t11) ? oN(e10, o10)(t11) : c4(t11);
    }
    function s10(e11) {
      return n10(e11);
    }
    function o10(t11) {
      return 34 === t11 || 39 === t11 || 40 === t11 ? ok(e10, l10, n10, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t11) : c4(t11);
    }
    function l10(t11) {
      return nW(t11) ? oN(e10, c4)(t11) : c4(t11);
    }
    function c4(r11) {
      return 41 === r11 ? (e10.enter("resourceMarker"), e10.consume(r11), e10.exit("resourceMarker"), e10.exit("resource"), t10) : n10(r11);
    }
  } }, oG = { tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return ob.call(r10, e10, a10, i10, "reference", "referenceMarker", "referenceString")(t11);
    };
    function a10(e11) {
      return r10.parser.defined.includes(rC(r10.sliceSerialize(r10.events[r10.events.length - 1][1]).slice(1, -1))) ? t10(e11) : n10(e11);
    }
    function i10(e11) {
      return n10(e11);
    }
  } }, oj = { tokenize: function(e10, t10, n10) {
    return function(t11) {
      return e10.enter("reference"), e10.enter("referenceMarker"), e10.consume(t11), e10.exit("referenceMarker"), r10;
    };
    function r10(r11) {
      return 93 === r11 ? (e10.enter("referenceMarker"), e10.consume(r11), e10.exit("referenceMarker"), e10.exit("reference"), t10) : n10(r11);
    }
  } }, oz = { name: "labelStartImage", resolveAll: oH.resolveAll, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return e10.enter("labelImage"), e10.enter("labelImageMarker"), e10.consume(t11), e10.exit("labelImageMarker"), a10;
    };
    function a10(t11) {
      return 91 === t11 ? (e10.enter("labelMarker"), e10.consume(t11), e10.exit("labelMarker"), e10.exit("labelImage"), i10) : n10(t11);
    }
    function i10(e11) {
      return 94 === e11 && "_hiddenFootnoteSupport" in r10.parser.constructs ? n10(e11) : t10(e11);
    }
  } }, oY = { name: "attention", resolveAll: function(e10, t10) {
    let n10, r10, a10, i10, s10, o10, l10, c4, u2 = -1;
    for (; ++u2 < e10.length; ) if ("enter" === e10[u2][0] && "attentionSequence" === e10[u2][1].type && e10[u2][1]._close) {
      for (n10 = u2; n10--; ) if ("exit" === e10[n10][0] && "attentionSequence" === e10[n10][1].type && e10[n10][1]._open && t10.sliceSerialize(e10[n10][1]).charCodeAt(0) === t10.sliceSerialize(e10[u2][1]).charCodeAt(0)) {
        if ((e10[n10][1]._close || e10[u2][1]._open) && (e10[u2][1].end.offset - e10[u2][1].start.offset) % 3 && !((e10[n10][1].end.offset - e10[n10][1].start.offset + e10[u2][1].end.offset - e10[u2][1].start.offset) % 3)) continue;
        o10 = e10[n10][1].end.offset - e10[n10][1].start.offset > 1 && e10[u2][1].end.offset - e10[u2][1].start.offset > 1 ? 2 : 1;
        let d2 = { ...e10[n10][1].end }, h2 = { ...e10[u2][1].start };
        oq(d2, -o10), oq(h2, o10), i10 = { type: o10 > 1 ? "strongSequence" : "emphasisSequence", start: d2, end: { ...e10[n10][1].end } }, s10 = { type: o10 > 1 ? "strongSequence" : "emphasisSequence", start: { ...e10[u2][1].start }, end: h2 }, a10 = { type: o10 > 1 ? "strongText" : "emphasisText", start: { ...e10[n10][1].end }, end: { ...e10[u2][1].start } }, r10 = { type: o10 > 1 ? "strong" : "emphasis", start: { ...i10.start }, end: { ...s10.end } }, e10[n10][1].end = { ...i10.start }, e10[u2][1].start = { ...s10.end }, l10 = [], e10[n10][1].end.offset - e10[n10][1].start.offset && (l10 = rs(l10, [["enter", e10[n10][1], t10], ["exit", e10[n10][1], t10]])), l10 = rs(l10, [["enter", r10, t10], ["enter", i10, t10], ["exit", i10, t10], ["enter", a10, t10]]), l10 = rs(l10, ro(t10.parser.constructs.insideSpan.null, e10.slice(n10 + 1, u2), t10)), l10 = rs(l10, [["exit", a10, t10], ["enter", s10, t10], ["exit", s10, t10], ["exit", r10, t10]]), e10[u2][1].end.offset - e10[u2][1].start.offset ? (c4 = 2, l10 = rs(l10, [["enter", e10[u2][1], t10], ["exit", e10[u2][1], t10]])) : c4 = 0, ri(e10, n10 - 1, u2 - n10 + 3, l10), u2 = n10 + l10.length - c4 - 2;
        break;
      }
    }
    for (u2 = -1; ++u2 < e10.length; ) "attentionSequence" === e10[u2][1].type && (e10[u2][1].type = "data");
    return e10;
  }, tokenize: function(e10, t10) {
    let n10, r10 = this.parser.constructs.attentionMarkers.null, a10 = this.previous, i10 = rq(a10);
    return function(s10) {
      return n10 = s10, e10.enter("attentionSequence"), (function s11(o10) {
        if (o10 === n10) return e10.consume(o10), s11;
        let l10 = e10.exit("attentionSequence"), c4 = rq(o10), u2 = !c4 || 2 === c4 && i10 || r10.includes(o10), d2 = !i10 || 2 === i10 && c4 || r10.includes(a10);
        return l10._open = !!(42 === n10 ? u2 : u2 && (i10 || !d2)), l10._close = !!(42 === n10 ? d2 : d2 && (c4 || !u2)), t10(o10);
      })(s10);
    };
  } };
  function oq(e10, t10) {
    e10.column += t10, e10.offset += t10, e10._bufferIndex += t10;
  }
  let oV = { name: "labelStartLink", resolveAll: oH.resolveAll, tokenize: function(e10, t10, n10) {
    let r10 = this;
    return function(t11) {
      return e10.enter("labelLink"), e10.enter("labelMarker"), e10.consume(t11), e10.exit("labelMarker"), e10.exit("labelLink"), a10;
    };
    function a10(e11) {
      return 94 === e11 && "_hiddenFootnoteSupport" in r10.parser.constructs ? n10(e11) : t10(e11);
    }
  } }, oW = { 42: oE, 43: oE, 45: oE, 48: oE, 49: oE, 50: oE, 51: oE, 52: oE, 53: oE, 54: oE, 55: oE, 56: oE, 57: oE, 62: oA }, oQ = { 91: { name: "definition", tokenize: function(e10, t10, n10) {
    let r10, a10 = this;
    return function(t11) {
      var r11;
      return e10.enter("definition"), r11 = t11, ob.call(a10, e10, i10, n10, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(r11);
    };
    function i10(t11) {
      return (r10 = rC(a10.sliceSerialize(a10.events[a10.events.length - 1][1]).slice(1, -1)), 58 === t11) ? (e10.enter("definitionMarker"), e10.consume(t11), e10.exit("definitionMarker"), s10) : n10(t11);
    }
    function s10(t11) {
      return nW(t11) ? oN(e10, o10)(t11) : o10(t11);
    }
    function o10(t11) {
      return o_(e10, l10, n10, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t11);
    }
    function l10(t11) {
      return e10.attempt(oC, c4, c4)(t11);
    }
    function c4(t11) {
      return nQ(t11) ? aT(e10, u2, "whitespace")(t11) : u2(t11);
    }
    function u2(i11) {
      return null === i11 || nV(i11) ? (e10.exit("definition"), a10.parser.defined.push(r10), t10(i11)) : n10(i11);
    }
  } } }, oX = { [-2]: oS, [-1]: oS, 32: oS }, oK = { 35: { name: "headingAtx", resolve: function(e10, t10) {
    let n10, r10, a10 = e10.length - 2, i10 = 3;
    return "whitespace" === e10[3][1].type && (i10 += 2), a10 - 2 > i10 && "whitespace" === e10[a10][1].type && (a10 -= 2), "atxHeadingSequence" === e10[a10][1].type && (i10 === a10 - 1 || a10 - 4 > i10 && "whitespace" === e10[a10 - 2][1].type) && (a10 -= i10 + 1 === a10 ? 2 : 4), a10 > i10 && (n10 = { type: "atxHeadingText", start: e10[i10][1].start, end: e10[a10][1].end }, r10 = { type: "chunkText", start: e10[i10][1].start, end: e10[a10][1].end, contentType: "text" }, ri(e10, i10, a10 - i10 + 1, [["enter", n10, t10], ["enter", r10, t10], ["exit", r10, t10], ["exit", n10, t10]])), e10;
  }, tokenize: function(e10, t10, n10) {
    let r10 = 0;
    return function(a10) {
      var i10;
      return e10.enter("atxHeading"), i10 = a10, e10.enter("atxHeadingSequence"), (function a11(i11) {
        return 35 === i11 && r10++ < 6 ? (e10.consume(i11), a11) : null === i11 || nW(i11) ? (e10.exit("atxHeadingSequence"), (function n11(r11) {
          return 35 === r11 ? (e10.enter("atxHeadingSequence"), (function t11(r12) {
            return 35 === r12 ? (e10.consume(r12), t11) : (e10.exit("atxHeadingSequence"), n11(r12));
          })(r11)) : null === r11 || nV(r11) ? (e10.exit("atxHeading"), t10(r11)) : nQ(r11) ? aT(e10, n11, "whitespace")(r11) : (e10.enter("atxHeadingText"), (function t11(r12) {
            return null === r12 || 35 === r12 || nW(r12) ? (e10.exit("atxHeadingText"), n11(r12)) : (e10.consume(r12), t11);
          })(r11));
        })(i11)) : n10(i11);
      })(i10);
    };
  } }, 42: of, 45: [oy, of], 60: { concrete: true, name: "htmlFlow", resolveTo: function(e10) {
    let t10 = e10.length;
    for (; t10-- && ("enter" !== e10[t10][0] || "htmlFlow" !== e10[t10][1].type); ) ;
    return t10 > 1 && "linePrefix" === e10[t10 - 2][1].type && (e10[t10][1].start = e10[t10 - 2][1].start, e10[t10 + 1][1].start = e10[t10 - 2][1].start, e10.splice(t10 - 2, 2)), e10;
  }, tokenize: function(e10, t10, n10) {
    let r10, a10, i10, s10, o10, l10 = this;
    return function(t11) {
      var n11;
      return n11 = t11, e10.enter("htmlFlow"), e10.enter("htmlFlowData"), e10.consume(n11), c4;
    };
    function c4(s11) {
      return 33 === s11 ? (e10.consume(s11), u2) : 47 === s11 ? (e10.consume(s11), a10 = true, p2) : 63 === s11 ? (e10.consume(s11), r10 = 3, l10.interrupt ? t10 : L2) : nH(s11) ? (e10.consume(s11), i10 = String.fromCharCode(s11), m2) : n10(s11);
    }
    function u2(a11) {
      return 45 === a11 ? (e10.consume(a11), r10 = 2, d2) : 91 === a11 ? (e10.consume(a11), r10 = 5, s10 = 0, h2) : nH(a11) ? (e10.consume(a11), r10 = 4, l10.interrupt ? t10 : L2) : n10(a11);
    }
    function d2(r11) {
      return 45 === r11 ? (e10.consume(r11), l10.interrupt ? t10 : L2) : n10(r11);
    }
    function h2(r11) {
      let a11 = "CDATA[";
      return r11 === a11.charCodeAt(s10++) ? (e10.consume(r11), s10 === a11.length) ? l10.interrupt ? t10 : C2 : h2 : n10(r11);
    }
    function p2(t11) {
      return nH(t11) ? (e10.consume(t11), i10 = String.fromCharCode(t11), m2) : n10(t11);
    }
    function m2(s11) {
      if (null === s11 || 47 === s11 || 62 === s11 || nW(s11)) {
        let o11 = 47 === s11, c5 = i10.toLowerCase();
        return !o11 && !a10 && oR.includes(c5) ? (r10 = 1, l10.interrupt ? t10(s11) : C2(s11)) : oD.includes(i10.toLowerCase()) ? (r10 = 6, o11) ? (e10.consume(s11), f2) : l10.interrupt ? t10(s11) : C2(s11) : (r10 = 7, l10.interrupt && !l10.parser.lazy[l10.now().line] ? n10(s11) : a10 ? (function t11(n11) {
          return nQ(n11) ? (e10.consume(n11), t11) : k2(n11);
        })(s11) : E2(s11));
      }
      return 45 === s11 || nU(s11) ? (e10.consume(s11), i10 += String.fromCharCode(s11), m2) : n10(s11);
    }
    function f2(r11) {
      return 62 === r11 ? (e10.consume(r11), l10.interrupt ? t10 : C2) : n10(r11);
    }
    function E2(t11) {
      return 47 === t11 ? (e10.consume(t11), k2) : 58 === t11 || 95 === t11 || nH(t11) ? (e10.consume(t11), T2) : nQ(t11) ? (e10.consume(t11), E2) : k2(t11);
    }
    function T2(t11) {
      return 45 === t11 || 46 === t11 || 58 === t11 || 95 === t11 || nU(t11) ? (e10.consume(t11), T2) : g2(t11);
    }
    function g2(t11) {
      return 61 === t11 ? (e10.consume(t11), A2) : nQ(t11) ? (e10.consume(t11), g2) : E2(t11);
    }
    function A2(t11) {
      return null === t11 || 60 === t11 || 61 === t11 || 62 === t11 || 96 === t11 ? n10(t11) : 34 === t11 || 39 === t11 ? (e10.consume(t11), o10 = t11, _2) : nQ(t11) ? (e10.consume(t11), A2) : (function t12(n11) {
        return null === n11 || 34 === n11 || 39 === n11 || 47 === n11 || 60 === n11 || 61 === n11 || 62 === n11 || 96 === n11 || nW(n11) ? g2(n11) : (e10.consume(n11), t12);
      })(t11);
    }
    function _2(t11) {
      return t11 === o10 ? (e10.consume(t11), o10 = null, b2) : null === t11 || nV(t11) ? n10(t11) : (e10.consume(t11), _2);
    }
    function b2(e11) {
      return 47 === e11 || 62 === e11 || nQ(e11) ? E2(e11) : n10(e11);
    }
    function k2(t11) {
      return 62 === t11 ? (e10.consume(t11), N2) : n10(t11);
    }
    function N2(t11) {
      return null === t11 || nV(t11) ? C2(t11) : nQ(t11) ? (e10.consume(t11), N2) : n10(t11);
    }
    function C2(t11) {
      return 45 === t11 && 2 === r10 ? (e10.consume(t11), D2) : 60 === t11 && 1 === r10 ? (e10.consume(t11), R2) : 62 === t11 && 4 === r10 ? (e10.consume(t11), v2) : 63 === t11 && 3 === r10 ? (e10.consume(t11), L2) : 93 === t11 && 5 === r10 ? (e10.consume(t11), O2) : nV(t11) && (6 === r10 || 7 === r10) ? (e10.exit("htmlFlowData"), e10.check(ox, M2, S2)(t11)) : null === t11 || nV(t11) ? (e10.exit("htmlFlowData"), S2(t11)) : (e10.consume(t11), C2);
    }
    function S2(t11) {
      return e10.check(oO, I2, M2)(t11);
    }
    function I2(t11) {
      return e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), y2;
    }
    function y2(t11) {
      return null === t11 || nV(t11) ? S2(t11) : (e10.enter("htmlFlowData"), C2(t11));
    }
    function D2(t11) {
      return 45 === t11 ? (e10.consume(t11), L2) : C2(t11);
    }
    function R2(t11) {
      return 47 === t11 ? (e10.consume(t11), i10 = "", x2) : C2(t11);
    }
    function x2(t11) {
      if (62 === t11) {
        let n11 = i10.toLowerCase();
        return oR.includes(n11) ? (e10.consume(t11), v2) : C2(t11);
      }
      return nH(t11) && i10.length < 8 ? (e10.consume(t11), i10 += String.fromCharCode(t11), x2) : C2(t11);
    }
    function O2(t11) {
      return 93 === t11 ? (e10.consume(t11), L2) : C2(t11);
    }
    function L2(t11) {
      return 62 === t11 ? (e10.consume(t11), v2) : 45 === t11 && 2 === r10 ? (e10.consume(t11), L2) : C2(t11);
    }
    function v2(t11) {
      return null === t11 || nV(t11) ? (e10.exit("htmlFlowData"), M2(t11)) : (e10.consume(t11), v2);
    }
    function M2(n11) {
      return e10.exit("htmlFlow"), t10(n11);
    }
  } }, 61: oy, 95: of, 96: ov, 126: ov }, o$ = { 38: ow, 92: oF }, oJ = { [-5]: oB, [-4]: oB, [-3]: oB, 33: oz, 38: ow, 42: oY, 60: [{ name: "autolink", tokenize: function(e10, t10, n10) {
    let r10 = 0;
    return function(t11) {
      return e10.enter("autolink"), e10.enter("autolinkMarker"), e10.consume(t11), e10.exit("autolinkMarker"), e10.enter("autolinkProtocol"), a10;
    };
    function a10(t11) {
      return nH(t11) ? (e10.consume(t11), i10) : 64 === t11 ? n10(t11) : o10(t11);
    }
    function i10(t11) {
      return 43 === t11 || 45 === t11 || 46 === t11 || nU(t11) ? (r10 = 1, (function t12(n11) {
        return 58 === n11 ? (e10.consume(n11), r10 = 0, s10) : (43 === n11 || 45 === n11 || 46 === n11 || nU(n11)) && r10++ < 32 ? (e10.consume(n11), t12) : (r10 = 0, o10(n11));
      })(t11)) : o10(t11);
    }
    function s10(r11) {
      return 62 === r11 ? (e10.exit("autolinkProtocol"), e10.enter("autolinkMarker"), e10.consume(r11), e10.exit("autolinkMarker"), e10.exit("autolink"), t10) : null === r11 || 32 === r11 || 60 === r11 || nj(r11) ? n10(r11) : (e10.consume(r11), s10);
    }
    function o10(t11) {
      return 64 === t11 ? (e10.consume(t11), l10) : nG(t11) ? (e10.consume(t11), o10) : n10(t11);
    }
    function l10(a11) {
      return nU(a11) ? (function a12(i11) {
        return 46 === i11 ? (e10.consume(i11), r10 = 0, l10) : 62 === i11 ? (e10.exit("autolinkProtocol").type = "autolinkEmail", e10.enter("autolinkMarker"), e10.consume(i11), e10.exit("autolinkMarker"), e10.exit("autolink"), t10) : (function t11(i12) {
          if ((45 === i12 || nU(i12)) && r10++ < 63) {
            let n11 = 45 === i12 ? t11 : a12;
            return e10.consume(i12), n11;
          }
          return n10(i12);
        })(i11);
      })(a11) : n10(a11);
    }
  } }, { name: "htmlText", tokenize: function(e10, t10, n10) {
    let r10, a10, i10, s10 = this;
    return function(t11) {
      return e10.enter("htmlText"), e10.enter("htmlTextData"), e10.consume(t11), o10;
    };
    function o10(t11) {
      return 33 === t11 ? (e10.consume(t11), l10) : 47 === t11 ? (e10.consume(t11), _2) : 63 === t11 ? (e10.consume(t11), g2) : nH(t11) ? (e10.consume(t11), k2) : n10(t11);
    }
    function l10(t11) {
      return 45 === t11 ? (e10.consume(t11), c4) : 91 === t11 ? (e10.consume(t11), a10 = 0, p2) : nH(t11) ? (e10.consume(t11), T2) : n10(t11);
    }
    function c4(t11) {
      return 45 === t11 ? (e10.consume(t11), h2) : n10(t11);
    }
    function u2(t11) {
      return null === t11 ? n10(t11) : 45 === t11 ? (e10.consume(t11), d2) : nV(t11) ? (i10 = u2, x2(t11)) : (e10.consume(t11), u2);
    }
    function d2(t11) {
      return 45 === t11 ? (e10.consume(t11), h2) : u2(t11);
    }
    function h2(e11) {
      return 62 === e11 ? R2(e11) : 45 === e11 ? d2(e11) : u2(e11);
    }
    function p2(t11) {
      let r11 = "CDATA[";
      return t11 === r11.charCodeAt(a10++) ? (e10.consume(t11), a10 === r11.length ? m2 : p2) : n10(t11);
    }
    function m2(t11) {
      return null === t11 ? n10(t11) : 93 === t11 ? (e10.consume(t11), f2) : nV(t11) ? (i10 = m2, x2(t11)) : (e10.consume(t11), m2);
    }
    function f2(t11) {
      return 93 === t11 ? (e10.consume(t11), E2) : m2(t11);
    }
    function E2(t11) {
      return 62 === t11 ? R2(t11) : 93 === t11 ? (e10.consume(t11), E2) : m2(t11);
    }
    function T2(t11) {
      return null === t11 || 62 === t11 ? R2(t11) : nV(t11) ? (i10 = T2, x2(t11)) : (e10.consume(t11), T2);
    }
    function g2(t11) {
      return null === t11 ? n10(t11) : 63 === t11 ? (e10.consume(t11), A2) : nV(t11) ? (i10 = g2, x2(t11)) : (e10.consume(t11), g2);
    }
    function A2(e11) {
      return 62 === e11 ? R2(e11) : g2(e11);
    }
    function _2(t11) {
      return nH(t11) ? (e10.consume(t11), b2) : n10(t11);
    }
    function b2(t11) {
      return 45 === t11 || nU(t11) ? (e10.consume(t11), b2) : (function t12(n11) {
        return nV(n11) ? (i10 = t12, x2(n11)) : nQ(n11) ? (e10.consume(n11), t12) : R2(n11);
      })(t11);
    }
    function k2(t11) {
      return 45 === t11 || nU(t11) ? (e10.consume(t11), k2) : 47 === t11 || 62 === t11 || nW(t11) ? N2(t11) : n10(t11);
    }
    function N2(t11) {
      return 47 === t11 ? (e10.consume(t11), R2) : 58 === t11 || 95 === t11 || nH(t11) ? (e10.consume(t11), C2) : nV(t11) ? (i10 = N2, x2(t11)) : nQ(t11) ? (e10.consume(t11), N2) : R2(t11);
    }
    function C2(t11) {
      return 45 === t11 || 46 === t11 || 58 === t11 || 95 === t11 || nU(t11) ? (e10.consume(t11), C2) : (function t12(n11) {
        return 61 === n11 ? (e10.consume(n11), S2) : nV(n11) ? (i10 = t12, x2(n11)) : nQ(n11) ? (e10.consume(n11), t12) : N2(n11);
      })(t11);
    }
    function S2(t11) {
      return null === t11 || 60 === t11 || 61 === t11 || 62 === t11 || 96 === t11 ? n10(t11) : 34 === t11 || 39 === t11 ? (e10.consume(t11), r10 = t11, I2) : nV(t11) ? (i10 = S2, x2(t11)) : nQ(t11) ? (e10.consume(t11), S2) : (e10.consume(t11), y2);
    }
    function I2(t11) {
      return t11 === r10 ? (e10.consume(t11), r10 = void 0, D2) : null === t11 ? n10(t11) : nV(t11) ? (i10 = I2, x2(t11)) : (e10.consume(t11), I2);
    }
    function y2(t11) {
      return null === t11 || 34 === t11 || 39 === t11 || 60 === t11 || 61 === t11 || 96 === t11 ? n10(t11) : 47 === t11 || 62 === t11 || nW(t11) ? N2(t11) : (e10.consume(t11), y2);
    }
    function D2(e11) {
      return 47 === e11 || 62 === e11 || nW(e11) ? N2(e11) : n10(e11);
    }
    function R2(r11) {
      return 62 === r11 ? (e10.consume(r11), e10.exit("htmlTextData"), e10.exit("htmlText"), t10) : n10(r11);
    }
    function x2(t11) {
      return e10.exit("htmlTextData"), e10.enter("lineEnding"), e10.consume(t11), e10.exit("lineEnding"), O2;
    }
    function O2(t11) {
      return nQ(t11) ? aT(e10, L2, "linePrefix", s10.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t11) : L2(t11);
    }
    function L2(t11) {
      return e10.enter("htmlTextData"), i10(t11);
    }
  } }], 91: oV, 92: [{ name: "hardBreakEscape", tokenize: function(e10, t10, n10) {
    return function(t11) {
      return e10.enter("hardBreakEscape"), e10.consume(t11), r10;
    };
    function r10(r11) {
      return nV(r11) ? (e10.exit("hardBreakEscape"), t10(r11)) : n10(r11);
    }
  } }, oF], 93: oH, 95: oY, 96: { name: "codeText", previous: function(e10) {
    return 96 !== e10 || "characterEscape" === this.events[this.events.length - 1][1].type;
  }, resolve: function(e10) {
    let t10, n10, r10 = e10.length - 4, a10 = 3;
    if (("lineEnding" === e10[3][1].type || "space" === e10[a10][1].type) && ("lineEnding" === e10[r10][1].type || "space" === e10[r10][1].type)) {
      for (t10 = a10; ++t10 < r10; ) if ("codeTextData" === e10[t10][1].type) {
        e10[a10][1].type = "codeTextPadding", e10[r10][1].type = "codeTextPadding", a10 += 2, r10 -= 2;
        break;
      }
    }
    for (t10 = a10 - 1, r10++; ++t10 <= r10; ) void 0 === n10 ? t10 !== r10 && "lineEnding" !== e10[t10][1].type && (n10 = t10) : (t10 === r10 || "lineEnding" === e10[t10][1].type) && (e10[n10][1].type = "codeTextData", t10 !== n10 + 2 && (e10[n10][1].end = e10[t10 - 1][1].end, e10.splice(n10 + 2, t10 - n10 - 2), r10 -= t10 - n10 - 2, t10 = n10 + 2), n10 = void 0);
    return e10;
  }, tokenize: function(e10, t10, n10) {
    let r10, a10, i10 = 0;
    return function(t11) {
      return e10.enter("codeText"), e10.enter("codeTextSequence"), (function t12(n11) {
        return 96 === n11 ? (e10.consume(n11), i10++, t12) : (e10.exit("codeTextSequence"), s10(n11));
      })(t11);
    };
    function s10(l10) {
      return null === l10 ? n10(l10) : 32 === l10 ? (e10.enter("space"), e10.consume(l10), e10.exit("space"), s10) : 96 === l10 ? (a10 = e10.enter("codeTextSequence"), r10 = 0, (function n11(s11) {
        return 96 === s11 ? (e10.consume(s11), r10++, n11) : r10 === i10 ? (e10.exit("codeTextSequence"), e10.exit("codeText"), t10(s11)) : (a10.type = "codeTextData", o10(s11));
      })(l10)) : nV(l10) ? (e10.enter("lineEnding"), e10.consume(l10), e10.exit("lineEnding"), s10) : (e10.enter("codeTextData"), o10(l10));
    }
    function o10(t11) {
      return null === t11 || 32 === t11 || 96 === t11 || nV(t11) ? (e10.exit("codeTextData"), s10(t11)) : (e10.consume(t11), o10);
    }
  } } }, oZ = { null: [oY, oc] }, o1 = { null: [42, 95] }, o0 = { null: [] }, o2 = /[\0\t\n\r]/g;
  function o3(e10, t10) {
    let n10 = Number.parseInt(e10, t10);
    return n10 < 9 || 11 === n10 || n10 > 13 && n10 < 32 || n10 > 126 && n10 < 160 || n10 > 55295 && n10 < 57344 || n10 > 64975 && n10 < 65008 || (65535 & n10) == 65535 || (65535 & n10) == 65534 || n10 > 1114111 ? "\uFFFD" : String.fromCodePoint(n10);
  }
  let o5 = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
  function o8(e10, t10, n10) {
    if (t10) return t10;
    if (35 === n10.charCodeAt(0)) {
      let e11 = n10.charCodeAt(1), t11 = 120 === e11 || 88 === e11;
      return o3(n10.slice(t11 ? 2 : 1), t11 ? 16 : 10);
    }
    return oP(n10) || e10;
  }
  let o9 = {}.hasOwnProperty;
  function o4(e10) {
    return { line: e10.line, column: e10.column, offset: e10.offset };
  }
  function o6(e10, t10) {
    if (e10) throw Error("Cannot close `" + e10.type + "` (" + sV({ start: e10.start, end: e10.end }) + "): a different token (`" + t10.type + "`, " + sV({ start: t10.start, end: t10.end }) + ") is open");
    throw Error("Cannot close document, a token (`" + t10.type + "`, " + sV({ start: t10.start, end: t10.end }) + ") is still open");
  }
  function o7(e10) {
    let t10 = this;
    t10.parser = function(n10) {
      var r10, a10;
      let i10, s10, o10, l10;
      return "string" != typeof (r10 = { ...t10.data("settings"), ...e10, extensions: t10.data("micromarkExtensions") || [], mdastExtensions: t10.data("fromMarkdownExtensions") || [] }) && (a10 = r10, r10 = void 0), (function(e11) {
        let t11 = { transforms: [], canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"], enter: { autolink: r11(T2), autolinkProtocol: c4, autolinkEmail: c4, atxHeading: r11(m2), blockQuote: r11(function() {
          return { type: "blockquote", children: [] };
        }), characterEscape: c4, characterReference: c4, codeFenced: r11(p2), codeFencedFenceInfo: a11, codeFencedFenceMeta: a11, codeIndented: r11(p2, a11), codeText: r11(function() {
          return { type: "inlineCode", value: "" };
        }, a11), codeTextData: c4, data: c4, codeFlowValue: c4, definition: r11(function() {
          return { type: "definition", identifier: "", label: null, title: null, url: "" };
        }), definitionDestinationString: a11, definitionLabelString: a11, definitionTitleString: a11, emphasis: r11(function() {
          return { type: "emphasis", children: [] };
        }), hardBreakEscape: r11(f2), hardBreakTrailing: r11(f2), htmlFlow: r11(E2, a11), htmlFlowData: c4, htmlText: r11(E2, a11), htmlTextData: c4, image: r11(function() {
          return { type: "image", title: null, url: "", alt: null };
        }), label: a11, link: r11(T2), listItem: r11(function(e12) {
          return { type: "listItem", spread: e12._spread, checked: null, children: [] };
        }), listItemValue: function(e12) {
          this.data.expectingFirstListItemValue && (this.stack[this.stack.length - 2].start = Number.parseInt(this.sliceSerialize(e12), 10), this.data.expectingFirstListItemValue = void 0);
        }, listOrdered: r11(g2, function() {
          this.data.expectingFirstListItemValue = true;
        }), listUnordered: r11(g2), paragraph: r11(function() {
          return { type: "paragraph", children: [] };
        }), reference: function() {
          this.data.referenceType = "collapsed";
        }, referenceString: a11, resourceDestinationString: a11, resourceTitleString: a11, setextHeading: r11(m2), strong: r11(function() {
          return { type: "strong", children: [] };
        }), thematicBreak: r11(function() {
          return { type: "thematicBreak" };
        }) }, exit: { atxHeading: s11(), atxHeadingSequence: function(e12) {
          let t12 = this.stack[this.stack.length - 1];
          t12.depth || (t12.depth = this.sliceSerialize(e12).length);
        }, autolink: s11(), autolinkEmail: function(e12) {
          u2.call(this, e12), this.stack[this.stack.length - 1].url = "mailto:" + this.sliceSerialize(e12);
        }, autolinkProtocol: function(e12) {
          u2.call(this, e12), this.stack[this.stack.length - 1].url = this.sliceSerialize(e12);
        }, blockQuote: s11(), characterEscapeValue: u2, characterReferenceMarkerHexadecimal: h2, characterReferenceMarkerNumeric: h2, characterReferenceValue: function(e12) {
          let t12, n12 = this.sliceSerialize(e12), r12 = this.data.characterReferenceType;
          r12 ? (t12 = o3(n12, "characterReferenceMarkerNumeric" === r12 ? 10 : 16), this.data.characterReferenceType = void 0) : t12 = oP(n12);
          let a12 = this.stack[this.stack.length - 1];
          a12.value += t12;
        }, characterReference: function(e12) {
          this.stack.pop().position.end = o4(e12.end);
        }, codeFenced: s11(function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].value = e12.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
        }), codeFencedFence: function() {
          this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = true);
        }, codeFencedFenceInfo: function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].lang = e12;
        }, codeFencedFenceMeta: function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].meta = e12;
        }, codeFlowValue: u2, codeIndented: s11(function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].value = e12.replace(/(\r?\n|\r)$/g, "");
        }), codeText: s11(function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].value = e12;
        }), codeTextData: u2, data: u2, definition: s11(), definitionDestinationString: function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].url = e12;
        }, definitionLabelString: function(e12) {
          let t12 = this.resume(), n12 = this.stack[this.stack.length - 1];
          n12.label = t12, n12.identifier = rC(this.sliceSerialize(e12)).toLowerCase();
        }, definitionTitleString: function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].title = e12;
        }, emphasis: s11(), hardBreakEscape: s11(d2), hardBreakTrailing: s11(d2), htmlFlow: s11(function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].value = e12;
        }), htmlFlowData: u2, htmlText: s11(function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].value = e12;
        }), htmlTextData: u2, image: s11(function() {
          let e12 = this.stack[this.stack.length - 1];
          if (this.data.inReference) {
            let t12 = this.data.referenceType || "shortcut";
            e12.type += "Reference", e12.referenceType = t12, delete e12.url, delete e12.title;
          } else delete e12.identifier, delete e12.label;
          this.data.referenceType = void 0;
        }), label: function() {
          let e12 = this.stack[this.stack.length - 1], t12 = this.resume(), n12 = this.stack[this.stack.length - 1];
          this.data.inReference = true, "link" === n12.type ? n12.children = e12.children : n12.alt = t12;
        }, labelText: function(e12) {
          let t12 = this.sliceSerialize(e12), n12 = this.stack[this.stack.length - 2];
          n12.label = t12.replace(o5, o8), n12.identifier = rC(t12).toLowerCase();
        }, lineEnding: function(e12) {
          let n12 = this.stack[this.stack.length - 1];
          if (this.data.atHardBreak) {
            n12.children[n12.children.length - 1].position.end = o4(e12.end), this.data.atHardBreak = void 0;
            return;
          }
          !this.data.setextHeadingSlurpLineEnding && t11.canContainEols.includes(n12.type) && (c4.call(this, e12), u2.call(this, e12));
        }, link: s11(function() {
          let e12 = this.stack[this.stack.length - 1];
          if (this.data.inReference) {
            let t12 = this.data.referenceType || "shortcut";
            e12.type += "Reference", e12.referenceType = t12, delete e12.url, delete e12.title;
          } else delete e12.identifier, delete e12.label;
          this.data.referenceType = void 0;
        }), listItem: s11(), listOrdered: s11(), listUnordered: s11(), paragraph: s11(), referenceString: function(e12) {
          let t12 = this.resume(), n12 = this.stack[this.stack.length - 1];
          n12.label = t12, n12.identifier = rC(this.sliceSerialize(e12)).toLowerCase(), this.data.referenceType = "full";
        }, resourceDestinationString: function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].url = e12;
        }, resourceTitleString: function() {
          let e12 = this.resume();
          this.stack[this.stack.length - 1].title = e12;
        }, resource: function() {
          this.data.inReference = void 0;
        }, setextHeading: s11(function() {
          this.data.setextHeadingSlurpLineEnding = void 0;
        }), setextHeadingLineSequence: function(e12) {
          this.stack[this.stack.length - 1].depth = 61 === this.sliceSerialize(e12).codePointAt(0) ? 1 : 2;
        }, setextHeadingText: function() {
          this.data.setextHeadingSlurpLineEnding = true;
        }, strong: s11(), thematicBreak: s11() } };
        !(function e12(t12, n12) {
          let r12 = -1;
          for (; ++r12 < n12.length; ) {
            let a12 = n12[r12];
            Array.isArray(a12) ? e12(t12, a12) : (function(e13, t13) {
              let n13;
              for (n13 in t13) if (o9.call(t13, n13)) switch (n13) {
                case "canContainEols": {
                  let r13 = t13[n13];
                  r13 && e13[n13].push(...r13);
                  break;
                }
                case "transforms": {
                  let r13 = t13[n13];
                  r13 && e13[n13].push(...r13);
                  break;
                }
                case "enter":
                case "exit": {
                  let r13 = t13[n13];
                  r13 && Object.assign(e13[n13], r13);
                }
              }
            })(t12, a12);
          }
        })(t11, (e11 || {}).mdastExtensions || []);
        let n11 = {};
        return function(e12) {
          let r12 = { type: "root", children: [] }, s12 = { stack: [r12], tokenStack: [], config: t11, enter: i11, exit: o11, buffer: a11, resume: l11, data: n11 }, c5 = [], u3 = -1;
          for (; ++u3 < e12.length; ) ("listOrdered" === e12[u3][1].type || "listUnordered" === e12[u3][1].type) && ("enter" === e12[u3][0] ? c5.push(u3) : u3 = (function(e13, t12, n12) {
            let r13, a12, i12, s13, o12 = t12 - 1, l12 = -1, c6 = false;
            for (; ++o12 <= n12; ) {
              let t13 = e13[o12];
              switch (t13[1].type) {
                case "listUnordered":
                case "listOrdered":
                case "blockQuote":
                  "enter" === t13[0] ? l12++ : l12--, s13 = void 0;
                  break;
                case "lineEndingBlank":
                  "enter" === t13[0] && (!r13 || s13 || l12 || i12 || (i12 = o12), s13 = void 0);
                  break;
                case "linePrefix":
                case "listItemValue":
                case "listItemMarker":
                case "listItemPrefix":
                case "listItemPrefixWhitespace":
                  break;
                default:
                  s13 = void 0;
              }
              if (!l12 && "enter" === t13[0] && "listItemPrefix" === t13[1].type || -1 === l12 && "exit" === t13[0] && ("listUnordered" === t13[1].type || "listOrdered" === t13[1].type)) {
                if (r13) {
                  let s14 = o12;
                  for (a12 = void 0; s14--; ) {
                    let t14 = e13[s14];
                    if ("lineEnding" === t14[1].type || "lineEndingBlank" === t14[1].type) {
                      if ("exit" === t14[0]) continue;
                      a12 && (e13[a12][1].type = "lineEndingBlank", c6 = true), t14[1].type = "lineEnding", a12 = s14;
                    } else if ("linePrefix" === t14[1].type || "blockQuotePrefix" === t14[1].type || "blockQuotePrefixWhitespace" === t14[1].type || "blockQuoteMarker" === t14[1].type || "listItemIndent" === t14[1].type) ;
                    else break;
                  }
                  i12 && (!a12 || i12 < a12) && (r13._spread = true), r13.end = Object.assign({}, a12 ? e13[a12][1].start : t13[1].end), e13.splice(a12 || o12, 0, ["exit", r13, t13[2]]), o12++, n12++;
                }
                if ("listItemPrefix" === t13[1].type) {
                  let a13 = { type: "listItem", _spread: false, start: Object.assign({}, t13[1].start), end: void 0 };
                  r13 = a13, e13.splice(o12, 0, ["enter", a13, t13[2]]), o12++, n12++, i12 = void 0, s13 = true;
                }
              }
            }
            return e13[t12][1]._spread = c6, n12;
          })(e12, c5.pop(), u3));
          for (u3 = -1; ++u3 < e12.length; ) {
            let n12 = t11[e12[u3][0]];
            o9.call(n12, e12[u3][1].type) && n12[e12[u3][1].type].call(Object.assign({ sliceSerialize: e12[u3][2].sliceSerialize }, s12), e12[u3][1]);
          }
          if (s12.tokenStack.length > 0) {
            let e13 = s12.tokenStack[s12.tokenStack.length - 1];
            (e13[1] || o6).call(s12, void 0, e13[0]);
          }
          for (r12.position = { start: o4(e12.length > 0 ? e12[0][1].start : { line: 1, column: 1, offset: 0 }), end: o4(e12.length > 0 ? e12[e12.length - 2][1].end : { line: 1, column: 1, offset: 0 }) }, u3 = -1; ++u3 < t11.transforms.length; ) r12 = t11.transforms[u3](r12) || r12;
          return r12;
        };
        function r11(e12, t12) {
          return function(n12) {
            i11.call(this, e12(n12), n12), t12 && t12.call(this, n12);
          };
        }
        function a11() {
          this.stack.push({ type: "fragment", children: [] });
        }
        function i11(e12, t12, n12) {
          this.stack[this.stack.length - 1].children.push(e12), this.stack.push(e12), this.tokenStack.push([t12, n12 || void 0]), e12.position = { start: o4(t12.start), end: void 0 };
        }
        function s11(e12) {
          return function(t12) {
            e12 && e12.call(this, t12), o11.call(this, t12);
          };
        }
        function o11(e12, t12) {
          let n12 = this.stack.pop(), r12 = this.tokenStack.pop();
          if (r12) r12[0].type !== e12.type && (t12 ? t12.call(this, e12, r12[0]) : (r12[1] || o6).call(this, e12, r12[0]));
          else throw Error("Cannot close `" + e12.type + "` (" + sV({ start: e12.start, end: e12.end }) + "): it\u2019s not open");
          n12.position.end = o4(e12.end);
        }
        function l11() {
          return rQ(this.stack.pop());
        }
        function c4(e12) {
          let t12 = this.stack[this.stack.length - 1].children, n12 = t12[t12.length - 1];
          n12 && "text" === n12.type || ((n12 = { type: "text", value: "" }).position = { start: o4(e12.start), end: void 0 }, t12.push(n12)), this.stack.push(n12);
        }
        function u2(e12) {
          let t12 = this.stack.pop();
          t12.value += this.sliceSerialize(e12), t12.position.end = o4(e12.end);
        }
        function d2() {
          this.data.atHardBreak = true;
        }
        function h2(e12) {
          this.data.characterReferenceType = e12.type;
        }
        function p2() {
          return { type: "code", lang: null, meta: null, value: "" };
        }
        function m2() {
          return { type: "heading", depth: 0, children: [] };
        }
        function f2() {
          return { type: "break" };
        }
        function E2() {
          return { type: "html", value: "" };
        }
        function T2() {
          return { type: "link", title: null, url: "", children: [] };
        }
        function g2(e12) {
          return { type: "list", ordered: "listOrdered" === e12.type, start: null, spread: e12._spread, children: [] };
        }
      })(a10)((function(e11) {
        for (; !on(e11); ) ;
        return e11;
      })((function(e11) {
        let t11 = { constructs: at([_, ...(e11 || {}).extensions || []]), content: n11(or), defined: [], document: n11(oa), flow: n11(ol), lazy: {}, string: n11(ou), text: n11(od) };
        return t11;
        function n11(e12) {
          return function(n12) {
            return (function(e13, t12, n13) {
              let r11 = { _bufferIndex: -1, _index: 0, line: n13 && n13.line || 1, column: n13 && n13.column || 1, offset: n13 && n13.offset || 0 }, a11 = {}, i11 = [], s11 = [], o11 = [], l11 = { attempt: m2(function(e14, t13) {
                f2(e14, t13.from);
              }), check: m2(p2), consume: function(e14) {
                nV(e14) ? (r11.line++, r11.column = 1, r11.offset += -3 === e14 ? 2 : 1, E2()) : -1 !== e14 && (r11.column++, r11.offset++), r11._bufferIndex < 0 ? r11._index++ : (r11._bufferIndex++, r11._bufferIndex === s11[r11._index].length && (r11._bufferIndex = -1, r11._index++)), c4.previous = e14;
              }, enter: function(e14, t13) {
                let n14 = t13 || {};
                return n14.type = e14, n14.start = h2(), c4.events.push(["enter", n14, c4]), o11.push(n14), n14;
              }, exit: function(e14) {
                let t13 = o11.pop();
                return t13.end = h2(), c4.events.push(["exit", t13, c4]), t13;
              }, interrupt: m2(p2, { interrupt: true }) }, c4 = { code: null, containerState: {}, defineSkip: function(e14) {
                a11[e14.line] = e14.column, E2();
              }, events: [], now: h2, parser: e13, previous: null, sliceSerialize: function(e14, t13) {
                return (function(e15, t14) {
                  let n14, r12 = -1, a12 = [];
                  for (; ++r12 < e15.length; ) {
                    let i12, s12 = e15[r12];
                    if ("string" == typeof s12) i12 = s12;
                    else switch (s12) {
                      case -5:
                        i12 = "\r";
                        break;
                      case -4:
                        i12 = "\n";
                        break;
                      case -3:
                        i12 = "\r\n";
                        break;
                      case -2:
                        i12 = t14 ? " " : "	";
                        break;
                      case -1:
                        if (!t14 && n14) continue;
                        i12 = " ";
                        break;
                      default:
                        i12 = String.fromCharCode(s12);
                    }
                    n14 = -2 === s12, a12.push(i12);
                  }
                  return a12.join("");
                })(d2(e14), t13);
              }, sliceStream: d2, write: function(e14) {
                return (s11 = rs(s11, e14), (function() {
                  let e15;
                  for (; r11._index < s11.length; ) {
                    let n14 = s11[r11._index];
                    if ("string" == typeof n14) for (e15 = r11._index, r11._bufferIndex < 0 && (r11._bufferIndex = 0); r11._index === e15 && r11._bufferIndex < n14.length; ) {
                      var t13;
                      t13 = n14.charCodeAt(r11._bufferIndex), u2 = u2(t13);
                    }
                    else u2 = u2(n14);
                  }
                })(), null !== s11[s11.length - 1]) ? [] : (f2(t12, 0), c4.events = ro(i11, c4.events, c4), c4.events);
              } }, u2 = t12.tokenize.call(c4, l11);
              return t12.resolveAll && i11.push(t12), c4;
              function d2(e14) {
                return (function(e15, t13) {
                  let n14, r12 = t13.start._index, a12 = t13.start._bufferIndex, i12 = t13.end._index, s12 = t13.end._bufferIndex;
                  if (r12 === i12) n14 = [e15[r12].slice(a12, s12)];
                  else {
                    if (n14 = e15.slice(r12, i12), a12 > -1) {
                      let e16 = n14[0];
                      "string" == typeof e16 ? n14[0] = e16.slice(a12) : n14.shift();
                    }
                    s12 > 0 && n14.push(e15[i12].slice(0, s12));
                  }
                  return n14;
                })(s11, e14);
              }
              function h2() {
                let { _bufferIndex: e14, _index: t13, line: n14, column: a12, offset: i12 } = r11;
                return { _bufferIndex: e14, _index: t13, line: n14, column: a12, offset: i12 };
              }
              function p2(e14, t13) {
                t13.restore();
              }
              function m2(e14, t13) {
                return function(n14, a12, i12) {
                  var s12;
                  let u3, d3, p3, m3;
                  return Array.isArray(n14) ? f3(n14) : "tokenize" in n14 ? f3([n14]) : (s12 = n14, function(e15) {
                    let t14 = null !== e15 && s12[e15], n15 = null !== e15 && s12.null;
                    return f3([...Array.isArray(t14) ? t14 : t14 ? [t14] : [], ...Array.isArray(n15) ? n15 : n15 ? [n15] : []])(e15);
                  });
                  function f3(e15) {
                    return (u3 = e15, d3 = 0, 0 === e15.length) ? i12 : T2(e15[d3]);
                  }
                  function T2(e15) {
                    return function(n15) {
                      return (m3 = (function() {
                        let e16 = h2(), t14 = c4.previous, n16 = c4.currentConstruct, a13 = c4.events.length, i13 = Array.from(o11);
                        return { from: a13, restore: function() {
                          r11 = e16, c4.previous = t14, c4.currentConstruct = n16, c4.events.length = a13, o11 = i13, E2();
                        } };
                      })(), p3 = e15, e15.partial || (c4.currentConstruct = e15), e15.name && c4.parser.constructs.disable.null.includes(e15.name)) ? A2(n15) : e15.tokenize.call(t13 ? Object.assign(Object.create(c4), t13) : c4, l11, g2, A2)(n15);
                    };
                  }
                  function g2(t14) {
                    return e14(p3, m3), a12;
                  }
                  function A2(e15) {
                    return (m3.restore(), ++d3 < u3.length) ? T2(u3[d3]) : i12;
                  }
                };
              }
              function f2(e14, t13) {
                e14.resolveAll && !i11.includes(e14) && i11.push(e14), e14.resolve && ri(c4.events, t13, c4.events.length - t13, e14.resolve(c4.events.slice(t13), c4)), e14.resolveTo && (c4.events = e14.resolveTo(c4.events, c4));
              }
              function E2() {
                r11.line in a11 && r11.column < 2 && (r11.column = a11[r11.line], r11.offset += a11[r11.line] - 1);
              }
            })(t11, e12, n12);
          };
        }
      })(a10).document().write((s10 = 1, o10 = "", l10 = true, function(e11, t11, n11) {
        let r11, a11, c4, u2, d2, h2 = [];
        for (e11 = o10 + ("string" == typeof e11 ? e11.toString() : new TextDecoder(t11 || void 0).decode(e11)), c4 = 0, o10 = "", l10 && (65279 === e11.charCodeAt(0) && c4++, l10 = void 0); c4 < e11.length; ) {
          if (o2.lastIndex = c4, u2 = (r11 = o2.exec(e11)) && void 0 !== r11.index ? r11.index : e11.length, d2 = e11.charCodeAt(u2), !r11) {
            o10 = e11.slice(c4);
            break;
          }
          if (10 === d2 && c4 === u2 && i10) h2.push(-3), i10 = void 0;
          else switch (i10 && (h2.push(-5), i10 = void 0), c4 < u2 && (h2.push(e11.slice(c4, u2)), s10 += u2 - c4), d2) {
            case 0:
              h2.push(65533), s10++;
              break;
            case 9:
              for (a11 = 4 * Math.ceil(s10 / 4), h2.push(-2); s10++ < a11; ) h2.push(-1);
              break;
            case 10:
              h2.push(-4), s10 = 1;
              break;
            default:
              i10 = true, s10 = 1;
          }
          c4 = u2 + 1;
        }
        return n11 && (i10 && h2.push(-5), o10 && h2.push(o10), h2.push(null)), h2;
      })(n10, r10, true))));
    };
  }
  function le(e10) {
    let t10 = [], n10 = -1, r10 = 0, a10 = 0;
    for (; ++n10 < e10.length; ) {
      let i10 = e10.charCodeAt(n10), s10 = "";
      if (37 === i10 && nU(e10.charCodeAt(n10 + 1)) && nU(e10.charCodeAt(n10 + 2))) a10 = 2;
      else if (i10 < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(i10)) || (s10 = String.fromCharCode(i10));
      else if (i10 > 55295 && i10 < 57344) {
        let t11 = e10.charCodeAt(n10 + 1);
        i10 < 56320 && t11 > 56319 && t11 < 57344 ? (s10 = String.fromCharCode(i10, t11), a10 = 1) : s10 = "\uFFFD";
      } else s10 = String.fromCharCode(i10);
      s10 && (t10.push(e10.slice(r10, n10), encodeURIComponent(s10)), r10 = n10 + a10 + 1, s10 = ""), a10 && (n10 += a10, a10 = 0);
    }
    return t10.join("") + e10.slice(r10);
  }
  function lt(e10, t10) {
    let n10 = [{ type: "text", value: "\u21A9" }];
    return t10 > 1 && n10.push({ type: "element", tagName: "sup", properties: {}, children: [{ type: "text", value: String(t10) }] }), n10;
  }
  function ln(e10, t10) {
    return "Back to reference " + (e10 + 1) + (t10 > 1 ? "-" + t10 : "");
  }
  function lr(e10, t10) {
    let n10 = t10.referenceType, r10 = "]";
    if ("collapsed" === n10 ? r10 += "[]" : "full" === n10 && (r10 += "[" + (t10.label || t10.identifier) + "]"), "imageReference" === t10.type) return [{ type: "text", value: "![" + t10.alt + r10 }];
    let a10 = e10.all(t10), i10 = a10[0];
    i10 && "text" === i10.type ? i10.value = "[" + i10.value : a10.unshift({ type: "text", value: "[" });
    let s10 = a10[a10.length - 1];
    return s10 && "text" === s10.type ? s10.value += r10 : a10.push({ type: "text", value: r10 }), a10;
  }
  function la(e10) {
    let t10 = e10.spread;
    return null == t10 ? e10.children.length > 1 : t10;
  }
  function li(e10, t10, n10) {
    let r10 = 0, a10 = e10.length;
    if (t10) {
      let t11 = e10.codePointAt(r10);
      for (; 9 === t11 || 32 === t11; ) r10++, t11 = e10.codePointAt(r10);
    }
    if (n10) {
      let t11 = e10.codePointAt(a10 - 1);
      for (; 9 === t11 || 32 === t11; ) a10--, t11 = e10.codePointAt(a10 - 1);
    }
    return a10 > r10 ? e10.slice(r10, a10) : "";
  }
  let ls = { blockquote: function(e10, t10) {
    let n10 = { type: "element", tagName: "blockquote", properties: {}, children: e10.wrap(e10.all(t10), true) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, break: function(e10, t10) {
    let n10 = { type: "element", tagName: "br", properties: {}, children: [] };
    return e10.patch(t10, n10), [e10.applyData(t10, n10), { type: "text", value: "\n" }];
  }, code: function(e10, t10) {
    let n10 = t10.value ? t10.value + "\n" : "", r10 = {};
    t10.lang && (r10.className = ["language-" + t10.lang]);
    let a10 = { type: "element", tagName: "code", properties: r10, children: [{ type: "text", value: n10 }] };
    return t10.meta && (a10.data = { meta: t10.meta }), e10.patch(t10, a10), a10 = { type: "element", tagName: "pre", properties: {}, children: [a10 = e10.applyData(t10, a10)] }, e10.patch(t10, a10), a10;
  }, delete: function(e10, t10) {
    let n10 = { type: "element", tagName: "del", properties: {}, children: e10.all(t10) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, emphasis: function(e10, t10) {
    let n10 = { type: "element", tagName: "em", properties: {}, children: e10.all(t10) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, footnoteReference: function(e10, t10) {
    let n10, r10 = "string" == typeof e10.options.clobberPrefix ? e10.options.clobberPrefix : "user-content-", a10 = String(t10.identifier).toUpperCase(), i10 = le(a10.toLowerCase()), s10 = e10.footnoteOrder.indexOf(a10), o10 = e10.footnoteCounts.get(a10);
    void 0 === o10 ? (o10 = 0, e10.footnoteOrder.push(a10), n10 = e10.footnoteOrder.length) : n10 = s10 + 1, o10 += 1, e10.footnoteCounts.set(a10, o10);
    let l10 = { type: "element", tagName: "a", properties: { href: "#" + r10 + "fn-" + i10, id: r10 + "fnref-" + i10 + (o10 > 1 ? "-" + o10 : ""), dataFootnoteRef: true, ariaDescribedBy: ["footnote-label"] }, children: [{ type: "text", value: String(n10) }] };
    e10.patch(t10, l10);
    let c4 = { type: "element", tagName: "sup", properties: {}, children: [l10] };
    return e10.patch(t10, c4), e10.applyData(t10, c4);
  }, heading: function(e10, t10) {
    let n10 = { type: "element", tagName: "h" + t10.depth, properties: {}, children: e10.all(t10) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, html: function(e10, t10) {
    if (e10.options.allowDangerousHtml) {
      let n10 = { type: "raw", value: t10.value };
      return e10.patch(t10, n10), e10.applyData(t10, n10);
    }
  }, imageReference: function(e10, t10) {
    let n10 = String(t10.identifier).toUpperCase(), r10 = e10.definitionById.get(n10);
    if (!r10) return lr(e10, t10);
    let a10 = { src: le(r10.url || ""), alt: t10.alt };
    null !== r10.title && void 0 !== r10.title && (a10.title = r10.title);
    let i10 = { type: "element", tagName: "img", properties: a10, children: [] };
    return e10.patch(t10, i10), e10.applyData(t10, i10);
  }, image: function(e10, t10) {
    let n10 = { src: le(t10.url) };
    null !== t10.alt && void 0 !== t10.alt && (n10.alt = t10.alt), null !== t10.title && void 0 !== t10.title && (n10.title = t10.title);
    let r10 = { type: "element", tagName: "img", properties: n10, children: [] };
    return e10.patch(t10, r10), e10.applyData(t10, r10);
  }, inlineCode: function(e10, t10) {
    let n10 = { type: "text", value: t10.value.replace(/\r?\n|\r/g, " ") };
    e10.patch(t10, n10);
    let r10 = { type: "element", tagName: "code", properties: {}, children: [n10] };
    return e10.patch(t10, r10), e10.applyData(t10, r10);
  }, linkReference: function(e10, t10) {
    let n10 = String(t10.identifier).toUpperCase(), r10 = e10.definitionById.get(n10);
    if (!r10) return lr(e10, t10);
    let a10 = { href: le(r10.url || "") };
    null !== r10.title && void 0 !== r10.title && (a10.title = r10.title);
    let i10 = { type: "element", tagName: "a", properties: a10, children: e10.all(t10) };
    return e10.patch(t10, i10), e10.applyData(t10, i10);
  }, link: function(e10, t10) {
    let n10 = { href: le(t10.url) };
    null !== t10.title && void 0 !== t10.title && (n10.title = t10.title);
    let r10 = { type: "element", tagName: "a", properties: n10, children: e10.all(t10) };
    return e10.patch(t10, r10), e10.applyData(t10, r10);
  }, listItem: function(e10, t10, n10) {
    let r10 = e10.all(t10), a10 = n10 ? (function(e11) {
      let t11 = false;
      if ("list" === e11.type) {
        t11 = e11.spread || false;
        let n11 = e11.children, r11 = -1;
        for (; !t11 && ++r11 < n11.length; ) t11 = la(n11[r11]);
      }
      return t11;
    })(n10) : la(t10), i10 = {}, s10 = [];
    if ("boolean" == typeof t10.checked) {
      let e11, n11 = r10[0];
      n11 && "element" === n11.type && "p" === n11.tagName ? e11 = n11 : (e11 = { type: "element", tagName: "p", properties: {}, children: [] }, r10.unshift(e11)), e11.children.length > 0 && e11.children.unshift({ type: "text", value: " " }), e11.children.unshift({ type: "element", tagName: "input", properties: { type: "checkbox", checked: t10.checked, disabled: true }, children: [] }), i10.className = ["task-list-item"];
    }
    let o10 = -1;
    for (; ++o10 < r10.length; ) {
      let e11 = r10[o10];
      (a10 || 0 !== o10 || "element" !== e11.type || "p" !== e11.tagName) && s10.push({ type: "text", value: "\n" }), "element" !== e11.type || "p" !== e11.tagName || a10 ? s10.push(e11) : s10.push(...e11.children);
    }
    let l10 = r10[r10.length - 1];
    l10 && (a10 || "element" !== l10.type || "p" !== l10.tagName) && s10.push({ type: "text", value: "\n" });
    let c4 = { type: "element", tagName: "li", properties: i10, children: s10 };
    return e10.patch(t10, c4), e10.applyData(t10, c4);
  }, list: function(e10, t10) {
    let n10 = {}, r10 = e10.all(t10), a10 = -1;
    for ("number" == typeof t10.start && 1 !== t10.start && (n10.start = t10.start); ++a10 < r10.length; ) {
      let e11 = r10[a10];
      if ("element" === e11.type && "li" === e11.tagName && e11.properties && Array.isArray(e11.properties.className) && e11.properties.className.includes("task-list-item")) {
        n10.className = ["contains-task-list"];
        break;
      }
    }
    let i10 = { type: "element", tagName: t10.ordered ? "ol" : "ul", properties: n10, children: e10.wrap(r10, true) };
    return e10.patch(t10, i10), e10.applyData(t10, i10);
  }, paragraph: function(e10, t10) {
    let n10 = { type: "element", tagName: "p", properties: {}, children: e10.all(t10) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, root: function(e10, t10) {
    let n10 = { type: "root", children: e10.wrap(e10.all(t10)) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, strong: function(e10, t10) {
    let n10 = { type: "element", tagName: "strong", properties: {}, children: e10.all(t10) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, table: function(e10, t10) {
    let n10 = e10.all(t10), r10 = n10.shift(), a10 = [];
    if (r10) {
      let n11 = { type: "element", tagName: "thead", properties: {}, children: e10.wrap([r10], true) };
      e10.patch(t10.children[0], n11), a10.push(n11);
    }
    if (n10.length > 0) {
      let r11 = { type: "element", tagName: "tbody", properties: {}, children: e10.wrap(n10, true) }, i11 = n_(t10.children[1]), s10 = nA(t10.children[t10.children.length - 1]);
      i11 && s10 && (r11.position = { start: i11, end: s10 }), a10.push(r11);
    }
    let i10 = { type: "element", tagName: "table", properties: {}, children: e10.wrap(a10, true) };
    return e10.patch(t10, i10), e10.applyData(t10, i10);
  }, tableCell: function(e10, t10) {
    let n10 = { type: "element", tagName: "td", properties: {}, children: e10.all(t10) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, tableRow: function(e10, t10, n10) {
    let r10 = n10 ? n10.children : void 0, a10 = 0 === (r10 ? r10.indexOf(t10) : 1) ? "th" : "td", i10 = n10 && "table" === n10.type ? n10.align : void 0, s10 = i10 ? i10.length : t10.children.length, o10 = -1, l10 = [];
    for (; ++o10 < s10; ) {
      let n11 = t10.children[o10], r11 = {}, s11 = i10 ? i10[o10] : void 0;
      s11 && (r11.align = s11);
      let c5 = { type: "element", tagName: a10, properties: r11, children: [] };
      n11 && (c5.children = e10.all(n11), e10.patch(n11, c5), c5 = e10.applyData(n11, c5)), l10.push(c5);
    }
    let c4 = { type: "element", tagName: "tr", properties: {}, children: e10.wrap(l10, true) };
    return e10.patch(t10, c4), e10.applyData(t10, c4);
  }, text: function(e10, t10) {
    let n10 = { type: "text", value: (function(e11) {
      let t11 = String(e11), n11 = /\r?\n|\r/g, r10 = n11.exec(t11), a10 = 0, i10 = [];
      for (; r10; ) i10.push(li(t11.slice(a10, r10.index), a10 > 0, true), r10[0]), a10 = r10.index + r10[0].length, r10 = n11.exec(t11);
      return i10.push(li(t11.slice(a10), a10 > 0, false)), i10.join("");
    })(String(t10.value)) };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, thematicBreak: function(e10, t10) {
    let n10 = { type: "element", tagName: "hr", properties: {}, children: [] };
    return e10.patch(t10, n10), e10.applyData(t10, n10);
  }, toml: lo, yaml: lo, definition: lo, footnoteDefinition: lo };
  function lo() {
  }
  let ll = {}.hasOwnProperty, lc = {};
  function lu(e10, t10) {
    e10.position && (t10.position = (function(e11) {
      let t11 = n_(e11), n10 = nA(e11);
      if (t11 && n10) return { start: t11, end: n10 };
    })(e10));
  }
  function ld(e10, t10) {
    let n10 = t10;
    if (e10 && e10.data) {
      let t11 = e10.data.hName, r10 = e10.data.hChildren, a10 = e10.data.hProperties;
      "string" == typeof t11 && ("element" === n10.type ? n10.tagName = t11 : n10 = { type: "element", tagName: t11, properties: {}, children: "children" in n10 ? n10.children : [n10] }), "element" === n10.type && a10 && Object.assign(n10.properties, eN(a10)), "children" in n10 && n10.children && null != r10 && (n10.children = r10);
    }
    return n10;
  }
  function lh(e10, t10) {
    let n10 = [], r10 = -1;
    for (t10 && n10.push({ type: "text", value: "\n" }); ++r10 < e10.length; ) r10 && n10.push({ type: "text", value: "\n" }), n10.push(e10[r10]);
    return t10 && e10.length > 0 && n10.push({ type: "text", value: "\n" }), n10;
  }
  function lp(e10) {
    let t10 = 0, n10 = e10.charCodeAt(t10);
    for (; 9 === n10 || 32 === n10; ) t10++, n10 = e10.charCodeAt(t10);
    return e10.slice(t10);
  }
  function lm(e10, t10) {
    let n10 = (function(e11, t11) {
      let n11 = t11 || lc, r11 = /* @__PURE__ */ new Map(), a11 = /* @__PURE__ */ new Map(), i11 = { all: function(e12) {
        let t12 = [];
        if ("children" in e12) {
          let n12 = e12.children, r12 = -1;
          for (; ++r12 < n12.length; ) {
            let a12 = i11.one(n12[r12], e12);
            if (a12) {
              if (r12 && "break" === n12[r12 - 1].type && (Array.isArray(a12) || "text" !== a12.type || (a12.value = lp(a12.value)), !Array.isArray(a12) && "element" === a12.type)) {
                let e13 = a12.children[0];
                e13 && "text" === e13.type && (e13.value = lp(e13.value));
              }
              Array.isArray(a12) ? t12.push(...a12) : t12.push(a12);
            }
          }
        }
        return t12;
      }, applyData: ld, definitionById: r11, footnoteById: a11, footnoteCounts: /* @__PURE__ */ new Map(), footnoteOrder: [], handlers: { ...ls, ...n11.handlers }, one: function(e12, t12) {
        let n12 = e12.type, r12 = i11.handlers[n12];
        if (ll.call(i11.handlers, n12) && r12) return r12(i11, e12, t12);
        if (i11.options.passThrough && i11.options.passThrough.includes(n12)) {
          if ("children" in e12) {
            let { children: t13, ...n13 } = e12, r13 = eN(n13);
            return r13.children = i11.all(e12), r13;
          }
          return eN(e12);
        }
        return (i11.options.unknownHandler || function(e13, t13) {
          let n13 = t13.data || {}, r13 = "value" in t13 && !(ll.call(n13, "hProperties") || ll.call(n13, "hChildren")) ? { type: "text", value: t13.value } : { type: "element", tagName: "div", properties: {}, children: e13.all(t13) };
          return e13.patch(t13, r13), e13.applyData(t13, r13);
        })(i11, e12, t12);
      }, options: n11, patch: lu, wrap: lh };
      return D(e11, function(e12) {
        if ("definition" === e12.type || "footnoteDefinition" === e12.type) {
          let t12 = "definition" === e12.type ? r11 : a11, n12 = String(e12.identifier).toUpperCase();
          t12.has(n12) || t12.set(n12, e12);
        }
      }), i11;
    })(e10, t10), r10 = n10.one(e10, void 0), a10 = (function(e11) {
      let t11 = "string" == typeof e11.options.clobberPrefix ? e11.options.clobberPrefix : "user-content-", n11 = e11.options.footnoteBackContent || lt, r11 = e11.options.footnoteBackLabel || ln, a11 = e11.options.footnoteLabel || "Footnotes", i11 = e11.options.footnoteLabelTagName || "h2", s10 = e11.options.footnoteLabelProperties || { className: ["sr-only"] }, o10 = [], l10 = -1;
      for (; ++l10 < e11.footnoteOrder.length; ) {
        let a12 = e11.footnoteById.get(e11.footnoteOrder[l10]);
        if (!a12) continue;
        let i12 = e11.all(a12), s11 = String(a12.identifier).toUpperCase(), c4 = le(s11.toLowerCase()), u2 = 0, d2 = [], h2 = e11.footnoteCounts.get(s11);
        for (; void 0 !== h2 && ++u2 <= h2; ) {
          d2.length > 0 && d2.push({ type: "text", value: " " });
          let e12 = "string" == typeof n11 ? n11 : n11(l10, u2);
          "string" == typeof e12 && (e12 = { type: "text", value: e12 }), d2.push({ type: "element", tagName: "a", properties: { href: "#" + t11 + "fnref-" + c4 + (u2 > 1 ? "-" + u2 : ""), dataFootnoteBackref: "", ariaLabel: "string" == typeof r11 ? r11 : r11(l10, u2), className: ["data-footnote-backref"] }, children: Array.isArray(e12) ? e12 : [e12] });
        }
        let p2 = i12[i12.length - 1];
        if (p2 && "element" === p2.type && "p" === p2.tagName) {
          let e12 = p2.children[p2.children.length - 1];
          e12 && "text" === e12.type ? e12.value += " " : p2.children.push({ type: "text", value: " " }), p2.children.push(...d2);
        } else i12.push(...d2);
        let m2 = { type: "element", tagName: "li", properties: { id: t11 + "fn-" + c4 }, children: e11.wrap(i12, true) };
        e11.patch(a12, m2), o10.push(m2);
      }
      if (0 !== o10.length) return { type: "element", tagName: "section", properties: { dataFootnotes: true, className: ["footnotes"] }, children: [{ type: "element", tagName: i11, properties: { ...eN(s10), id: "footnote-label" }, children: [{ type: "text", value: a11 }] }, { type: "text", value: "\n" }, { type: "element", tagName: "ol", properties: {}, children: e11.wrap(o10, true) }, { type: "text", value: "\n" }] };
    })(n10), i10 = Array.isArray(r10) ? { type: "root", children: r10 } : r10 || { type: "root", children: [] };
    return a10 && i10.children.push({ type: "text", value: "\n" }, a10), i10;
  }
  function lf(e10, t10) {
    return e10 && "run" in e10 ? async function(n10, r10) {
      let a10 = lm(n10, { file: r10, ...t10 });
      await e10.run(a10, r10);
    } : function(n10, r10) {
      return lm(n10, { file: r10, ...e10 || t10 });
    };
  }
  function lE(e10) {
    if (e10) throw e10;
  }
  var lT = n(44887);
  function lg(e10) {
    if ("object" != typeof e10 || null === e10) return false;
    let t10 = Object.getPrototypeOf(e10);
    return (null === t10 || t10 === Object.prototype || null === Object.getPrototypeOf(t10)) && !(Symbol.toStringTag in e10) && !(Symbol.iterator in e10);
  }
  let lA = { basename: function(e10, t10) {
    let n10;
    if (void 0 !== t10 && "string" != typeof t10) throw TypeError('"ext" argument must be a string');
    l_(e10);
    let r10 = 0, a10 = -1, i10 = e10.length;
    if (void 0 === t10 || 0 === t10.length || t10.length > e10.length) {
      for (; i10--; ) if (47 === e10.codePointAt(i10)) {
        if (n10) {
          r10 = i10 + 1;
          break;
        }
      } else a10 < 0 && (n10 = true, a10 = i10 + 1);
      return a10 < 0 ? "" : e10.slice(r10, a10);
    }
    if (t10 === e10) return "";
    let s10 = -1, o10 = t10.length - 1;
    for (; i10--; ) if (47 === e10.codePointAt(i10)) {
      if (n10) {
        r10 = i10 + 1;
        break;
      }
    } else s10 < 0 && (n10 = true, s10 = i10 + 1), o10 > -1 && (e10.codePointAt(i10) === t10.codePointAt(o10--) ? o10 < 0 && (a10 = i10) : (o10 = -1, a10 = s10));
    return r10 === a10 ? a10 = s10 : a10 < 0 && (a10 = e10.length), e10.slice(r10, a10);
  }, dirname: function(e10) {
    let t10;
    if (l_(e10), 0 === e10.length) return ".";
    let n10 = -1, r10 = e10.length;
    for (; --r10; ) if (47 === e10.codePointAt(r10)) {
      if (t10) {
        n10 = r10;
        break;
      }
    } else t10 || (t10 = true);
    return n10 < 0 ? 47 === e10.codePointAt(0) ? "/" : "." : 1 === n10 && 47 === e10.codePointAt(0) ? "//" : e10.slice(0, n10);
  }, extname: function(e10) {
    let t10;
    l_(e10);
    let n10 = e10.length, r10 = -1, a10 = 0, i10 = -1, s10 = 0;
    for (; n10--; ) {
      let o10 = e10.codePointAt(n10);
      if (47 === o10) {
        if (t10) {
          a10 = n10 + 1;
          break;
        }
        continue;
      }
      r10 < 0 && (t10 = true, r10 = n10 + 1), 46 === o10 ? i10 < 0 ? i10 = n10 : 1 !== s10 && (s10 = 1) : i10 > -1 && (s10 = -1);
    }
    return i10 < 0 || r10 < 0 || 0 === s10 || 1 === s10 && i10 === r10 - 1 && i10 === a10 + 1 ? "" : e10.slice(i10, r10);
  }, join: function(...e10) {
    let t10, n10 = -1;
    for (; ++n10 < e10.length; ) l_(e10[n10]), e10[n10] && (t10 = void 0 === t10 ? e10[n10] : t10 + "/" + e10[n10]);
    return void 0 === t10 ? "." : (function(e11) {
      l_(e11);
      let t11 = 47 === e11.codePointAt(0), n11 = (function(e12, t12) {
        let n12, r10, a10 = "", i10 = 0, s10 = -1, o10 = 0, l10 = -1;
        for (; ++l10 <= e12.length; ) {
          if (l10 < e12.length) n12 = e12.codePointAt(l10);
          else if (47 === n12) break;
          else n12 = 47;
          if (47 === n12) {
            if (s10 === l10 - 1 || 1 === o10) ;
            else if (s10 !== l10 - 1 && 2 === o10) {
              if (a10.length < 2 || 2 !== i10 || 46 !== a10.codePointAt(a10.length - 1) || 46 !== a10.codePointAt(a10.length - 2)) {
                if (a10.length > 2) {
                  if ((r10 = a10.lastIndexOf("/")) !== a10.length - 1) {
                    r10 < 0 ? (a10 = "", i10 = 0) : i10 = (a10 = a10.slice(0, r10)).length - 1 - a10.lastIndexOf("/"), s10 = l10, o10 = 0;
                    continue;
                  }
                } else if (a10.length > 0) {
                  a10 = "", i10 = 0, s10 = l10, o10 = 0;
                  continue;
                }
              }
              t12 && (a10 = a10.length > 0 ? a10 + "/.." : "..", i10 = 2);
            } else a10.length > 0 ? a10 += "/" + e12.slice(s10 + 1, l10) : a10 = e12.slice(s10 + 1, l10), i10 = l10 - s10 - 1;
            s10 = l10, o10 = 0;
          } else 46 === n12 && o10 > -1 ? o10++ : o10 = -1;
        }
        return a10;
      })(e11, !t11);
      return 0 !== n11.length || t11 || (n11 = "."), n11.length > 0 && 47 === e11.codePointAt(e11.length - 1) && (n11 += "/"), t11 ? "/" + n11 : n11;
    })(t10);
  }, sep: "/" };
  function l_(e10) {
    if ("string" != typeof e10) throw TypeError("Path must be a string. Received " + JSON.stringify(e10));
  }
  let lb = { cwd: function() {
    return "/";
  } };
  function lk(e10) {
    return !!(null !== e10 && "object" == typeof e10 && "href" in e10 && e10.href && "protocol" in e10 && e10.protocol && void 0 === e10.auth);
  }
  let lN = ["history", "path", "basename", "stem", "extname", "dirname"];
  class lC {
    constructor(e10) {
      let t10, n10;
      t10 = e10 ? lk(e10) ? { path: e10 } : "string" == typeof e10 || (function(e11) {
        return !!(e11 && "object" == typeof e11 && "byteLength" in e11 && "byteOffset" in e11);
      })(e10) ? { value: e10 } : e10 : {}, this.cwd = "cwd" in t10 ? "" : lb.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
      let r10 = -1;
      for (; ++r10 < lN.length; ) {
        let e11 = lN[r10];
        e11 in t10 && void 0 !== t10[e11] && null !== t10[e11] && (this[e11] = "history" === e11 ? [...t10[e11]] : t10[e11]);
      }
      for (n10 in t10) lN.includes(n10) || (this[n10] = t10[n10]);
    }
    get basename() {
      return "string" == typeof this.path ? lA.basename(this.path) : void 0;
    }
    set basename(e10) {
      lI(e10, "basename"), lS(e10, "basename"), this.path = lA.join(this.dirname || "", e10);
    }
    get dirname() {
      return "string" == typeof this.path ? lA.dirname(this.path) : void 0;
    }
    set dirname(e10) {
      ly(this.basename, "dirname"), this.path = lA.join(e10 || "", this.basename);
    }
    get extname() {
      return "string" == typeof this.path ? lA.extname(this.path) : void 0;
    }
    set extname(e10) {
      if (lS(e10, "extname"), ly(this.dirname, "extname"), e10) {
        if (46 !== e10.codePointAt(0)) throw Error("`extname` must start with `.`");
        if (e10.includes(".", 1)) throw Error("`extname` cannot contain multiple dots");
      }
      this.path = lA.join(this.dirname, this.stem + (e10 || ""));
    }
    get path() {
      return this.history[this.history.length - 1];
    }
    set path(e10) {
      lk(e10) && (e10 = (function(e11) {
        if ("string" == typeof e11) e11 = new URL(e11);
        else if (!lk(e11)) {
          let t10 = TypeError('The "path" argument must be of type string or an instance of URL. Received `' + e11 + "`");
          throw t10.code = "ERR_INVALID_ARG_TYPE", t10;
        }
        if ("file:" !== e11.protocol) {
          let e12 = TypeError("The URL must be of scheme file");
          throw e12.code = "ERR_INVALID_URL_SCHEME", e12;
        }
        return (function(e12) {
          if ("" !== e12.hostname) {
            let e13 = TypeError('File URL host must be "localhost" or empty on darwin');
            throw e13.code = "ERR_INVALID_FILE_URL_HOST", e13;
          }
          let t10 = e12.pathname, n10 = -1;
          for (; ++n10 < t10.length; ) if (37 === t10.codePointAt(n10) && 50 === t10.codePointAt(n10 + 1)) {
            let e13 = t10.codePointAt(n10 + 2);
            if (70 === e13 || 102 === e13) {
              let e14 = TypeError("File URL path must not include encoded / characters");
              throw e14.code = "ERR_INVALID_FILE_URL_PATH", e14;
            }
          }
          return decodeURIComponent(t10);
        })(e11);
      })(e10)), lI(e10, "path"), this.path !== e10 && this.history.push(e10);
    }
    get stem() {
      return "string" == typeof this.path ? lA.basename(this.path, this.extname) : void 0;
    }
    set stem(e10) {
      lI(e10, "stem"), lS(e10, "stem"), this.path = lA.join(this.dirname || "", e10 + (this.extname || ""));
    }
    fail(e10, t10, n10) {
      let r10 = this.message(e10, t10, n10);
      throw r10.fatal = true, r10;
    }
    info(e10, t10, n10) {
      let r10 = this.message(e10, t10, n10);
      return r10.fatal = void 0, r10;
    }
    message(e10, t10, n10) {
      let r10 = new sK(e10, t10, n10);
      return this.path && (r10.name = this.path + ":" + r10.name, r10.file = this.path), r10.fatal = false, this.messages.push(r10), r10;
    }
    toString(e10) {
      return void 0 === this.value ? "" : "string" == typeof this.value ? this.value : new TextDecoder(e10 || void 0).decode(this.value);
    }
  }
  function lS(e10, t10) {
    if (e10 && e10.includes(lA.sep)) throw Error("`" + t10 + "` cannot be a path: did not expect `" + lA.sep + "`");
  }
  function lI(e10, t10) {
    if (!e10) throw Error("`" + t10 + "` cannot be empty");
  }
  function ly(e10, t10) {
    if (!e10) throw Error("Setting `" + t10 + "` requires `path` to be set too");
  }
  let lD = function(e10) {
    let t10 = this.constructor.prototype, n10 = t10[e10], r10 = function() {
      return n10.apply(r10, arguments);
    };
    return Object.setPrototypeOf(r10, t10), r10;
  }, lR = {}.hasOwnProperty;
  class lx extends lD {
    constructor() {
      super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = /* @__PURE__ */ (function() {
        let e10 = [], t10 = { run: function(...t11) {
          let n10 = -1, r10 = t11.pop();
          if ("function" != typeof r10) throw TypeError("Expected function as last argument, not " + r10);
          !(function a10(i10, ...s10) {
            let o10 = e10[++n10], l10 = -1;
            if (i10) return void r10(i10);
            for (; ++l10 < t11.length; ) (null === s10[l10] || void 0 === s10[l10]) && (s10[l10] = t11[l10]);
            t11 = s10, o10 ? (/* @__PURE__ */ (function(e11, t12) {
              let n11;
              return function(...t13) {
                let i11, s11 = e11.length > t13.length;
                s11 && t13.push(r11);
                try {
                  i11 = e11.apply(this, t13);
                } catch (e12) {
                  if (s11 && n11) throw e12;
                  return r11(e12);
                }
                s11 || (i11 && i11.then && "function" == typeof i11.then ? i11.then(a11, r11) : i11 instanceof Error ? r11(i11) : a11(i11));
              };
              function r11(e12, ...a12) {
                n11 || (n11 = true, t12(e12, ...a12));
              }
              function a11(e12) {
                r11(null, e12);
              }
            })(o10, a10))(...s10) : r10(null, ...s10);
          })(null, ...t11);
        }, use: function(n10) {
          if ("function" != typeof n10) throw TypeError("Expected `middelware` to be a function, not " + n10);
          return e10.push(n10), t10;
        } };
        return t10;
      })();
    }
    copy() {
      let e10 = new lx(), t10 = -1;
      for (; ++t10 < this.attachers.length; ) {
        let n10 = this.attachers[t10];
        e10.use(...n10);
      }
      return e10.data(lT(true, {}, this.namespace)), e10;
    }
    data(e10, t10) {
      return "string" == typeof e10 ? 2 == arguments.length ? (lM("data", this.frozen), this.namespace[e10] = t10, this) : lR.call(this.namespace, e10) && this.namespace[e10] || void 0 : e10 ? (lM("data", this.frozen), this.namespace = e10, this) : this.namespace;
    }
    freeze() {
      if (this.frozen) return this;
      for (; ++this.freezeIndex < this.attachers.length; ) {
        let [e10, ...t10] = this.attachers[this.freezeIndex];
        if (false === t10[0]) continue;
        true === t10[0] && (t10[0] = void 0);
        let n10 = e10.call(this, ...t10);
        "function" == typeof n10 && this.transformers.use(n10);
      }
      return this.frozen = true, this.freezeIndex = Number.POSITIVE_INFINITY, this;
    }
    parse(e10) {
      this.freeze();
      let t10 = lF(e10), n10 = this.parser || this.Parser;
      return lL("parse", n10), n10(String(t10), t10);
    }
    process(e10, t10) {
      let n10 = this;
      return this.freeze(), lL("process", this.parser || this.Parser), lv("process", this.compiler || this.Compiler), t10 ? r10(void 0, t10) : new Promise(r10);
      function r10(r11, a10) {
        let i10 = lF(e10), s10 = n10.parse(i10);
        function o10(e11, n11) {
          e11 || !n11 ? a10(e11) : r11 ? r11(n11) : t10(void 0, n11);
        }
        n10.run(s10, i10, function(e11, t11, r12) {
          var a11, i11;
          if (e11 || !t11 || !r12) return o10(e11);
          let s11 = n10.stringify(t11, r12);
          "string" == typeof (a11 = s11) || (i11 = a11) && "object" == typeof i11 && "byteLength" in i11 && "byteOffset" in i11 ? r12.value = s11 : r12.result = s11, o10(e11, r12);
        });
      }
    }
    processSync(e10) {
      let t10, n10 = false;
      return this.freeze(), lL("processSync", this.parser || this.Parser), lv("processSync", this.compiler || this.Compiler), this.process(e10, function(e11, r10) {
        n10 = true, lE(e11), t10 = r10;
      }), lw("processSync", "process", n10), t10;
    }
    run(e10, t10, n10) {
      lP(e10), this.freeze();
      let r10 = this.transformers;
      return n10 || "function" != typeof t10 || (n10 = t10, t10 = void 0), n10 ? a10(void 0, n10) : new Promise(a10);
      function a10(a11, i10) {
        let s10 = lF(t10);
        r10.run(e10, s10, function(t11, r11, s11) {
          let o10 = r11 || e10;
          t11 ? i10(t11) : a11 ? a11(o10) : n10(void 0, o10, s11);
        });
      }
    }
    runSync(e10, t10) {
      let n10, r10 = false;
      return this.run(e10, t10, function(e11, t11) {
        lE(e11), n10 = t11, r10 = true;
      }), lw("runSync", "run", r10), n10;
    }
    stringify(e10, t10) {
      this.freeze();
      let n10 = lF(t10), r10 = this.compiler || this.Compiler;
      return lv("stringify", r10), lP(e10), r10(e10, n10);
    }
    use(e10, ...t10) {
      let n10 = this.attachers, r10 = this.namespace;
      if (lM("use", this.frozen), null == e10) ;
      else if ("function" == typeof e10) s10(e10, t10);
      else if ("object" == typeof e10) Array.isArray(e10) ? i10(e10) : a10(e10);
      else throw TypeError("Expected usable value, not `" + e10 + "`");
      return this;
      function a10(e11) {
        if (!("plugins" in e11) && !("settings" in e11)) throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
        i10(e11.plugins), e11.settings && (r10.settings = lT(true, r10.settings, e11.settings));
      }
      function i10(e11) {
        let t11 = -1;
        if (null == e11) ;
        else if (Array.isArray(e11)) for (; ++t11 < e11.length; ) {
          var n11 = e11[t11];
          if ("function" == typeof n11) s10(n11, []);
          else if ("object" == typeof n11) if (Array.isArray(n11)) {
            let [e12, ...t12] = n11;
            s10(e12, t12);
          } else a10(n11);
          else throw TypeError("Expected usable value, not `" + n11 + "`");
        }
        else throw TypeError("Expected a list of plugins, not `" + e11 + "`");
      }
      function s10(e11, t11) {
        let r11 = -1, a11 = -1;
        for (; ++r11 < n10.length; ) if (n10[r11][0] === e11) {
          a11 = r11;
          break;
        }
        if (-1 === a11) n10.push([e11, ...t11]);
        else if (t11.length > 0) {
          let [r12, ...i11] = t11, s11 = n10[a11][1];
          lg(s11) && lg(r12) && (r12 = lT(true, s11, r12)), n10[a11] = [e11, r12, ...i11];
        }
      }
    }
  }
  let lO = new lx().freeze();
  function lL(e10, t10) {
    if ("function" != typeof t10) throw TypeError("Cannot `" + e10 + "` without `parser`");
  }
  function lv(e10, t10) {
    if ("function" != typeof t10) throw TypeError("Cannot `" + e10 + "` without `compiler`");
  }
  function lM(e10, t10) {
    if (t10) throw Error("Cannot call `" + e10 + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
  }
  function lP(e10) {
    if (!lg(e10) || "string" != typeof e10.type) throw TypeError("Expected node, got `" + e10 + "`");
  }
  function lw(e10, t10, n10) {
    if (!n10) throw Error("`" + e10 + "` finished async. Use `" + t10 + "` instead");
  }
  function lF(e10) {
    var t10;
    return (t10 = e10) && "object" == typeof t10 && "message" in t10 && "messages" in t10 ? e10 : new lC(e10);
  }
  var lB = n(16635), lH = (...e10) => sF((0, iU.$)(e10)), lU = (e10, t10, n10) => {
    let r10 = "string" == typeof t10 ? new Blob([t10], { type: n10 }) : t10, a10 = URL.createObjectURL(r10), i10 = document.createElement("a");
    i10.href = a10, i10.download = e10, document.body.appendChild(i10), i10.click(), document.body.removeChild(i10), URL.revokeObjectURL(a10);
  }, lG = (0, b.createContext)({ code: "" }), lj = () => (0, b.useContext)(lG), lz = ({ onCopy: e10, onError: t10, timeout: n10 = 2e3, children: r10, className: a10, code: i10, ...s10 }) => {
    let [o10, l10] = (0, b.useState)(false), c4 = (0, b.useRef)(0), { code: u2 } = lj(), { isAnimating: d2 } = (0, b.useContext)(cJ), h2 = null != i10 ? i10 : u2, p2 = async () => {
      var r11;
      if ("undefined" == typeof window || !(null != (r11 = null == navigator ? void 0 : navigator.clipboard) && r11.writeText)) {
        null == t10 || t10(Error("Clipboard API not available"));
        return;
      }
      try {
        o10 || (await navigator.clipboard.writeText(h2), l10(true), null == e10 || e10(), c4.current = window.setTimeout(() => l10(false), n10));
      } catch (e11) {
        null == t10 || t10(e11);
      }
    };
    return (0, b.useEffect)(() => () => {
      window.clearTimeout(c4.current);
    }, []), (0, sB.jsx)("button", { className: lH("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", a10), "data-streamdown": "code-block-copy-button", disabled: d2, onClick: p2, title: "Copy Code", type: "button", ...s10, children: null != r10 ? r10 : (0, sB.jsx)(o10 ? iO : iL, { size: 14 }) });
  }, lY = { "1c": "1c", "1c-query": "1cq", abap: "abap", "actionscript-3": "as", ada: "ada", adoc: "adoc", "angular-html": "html", "angular-ts": "ts", apache: "conf", apex: "cls", apl: "apl", applescript: "applescript", ara: "ara", asciidoc: "adoc", asm: "asm", astro: "astro", awk: "awk", ballerina: "bal", bash: "sh", bat: "bat", batch: "bat", be: "be", beancount: "beancount", berry: "berry", bibtex: "bib", bicep: "bicep", blade: "blade.php", bsl: "bsl", c: "c", "c#": "cs", "c++": "cpp", cadence: "cdc", cairo: "cairo", cdc: "cdc", clarity: "clar", clj: "clj", clojure: "clj", "closure-templates": "soy", cmake: "cmake", cmd: "cmd", cobol: "cob", codeowners: "CODEOWNERS", codeql: "ql", coffee: "coffee", coffeescript: "coffee", "common-lisp": "lisp", console: "sh", coq: "v", cpp: "cpp", cql: "cql", crystal: "cr", cs: "cs", csharp: "cs", css: "css", csv: "csv", cue: "cue", cypher: "cql", d: "d", dart: "dart", dax: "dax", desktop: "desktop", diff: "diff", docker: "dockerfile", dockerfile: "dockerfile", dotenv: "env", "dream-maker": "dm", edge: "edge", elisp: "el", elixir: "ex", elm: "elm", "emacs-lisp": "el", erb: "erb", erl: "erl", erlang: "erl", f: "f", "f#": "fs", f03: "f03", f08: "f08", f18: "f18", f77: "f77", f90: "f90", f95: "f95", fennel: "fnl", fish: "fish", fluent: "ftl", for: "for", "fortran-fixed-form": "f", "fortran-free-form": "f90", fs: "fs", fsharp: "fs", fsl: "fsl", ftl: "ftl", gdresource: "tres", gdscript: "gd", gdshader: "gdshader", genie: "gs", gherkin: "feature", "git-commit": "gitcommit", "git-rebase": "gitrebase", gjs: "js", gleam: "gleam", "glimmer-js": "js", "glimmer-ts": "ts", glsl: "glsl", gnuplot: "plt", go: "go", gql: "gql", graphql: "graphql", groovy: "groovy", gts: "gts", hack: "hack", haml: "haml", handlebars: "hbs", haskell: "hs", haxe: "hx", hbs: "hbs", hcl: "hcl", hjson: "hjson", hlsl: "hlsl", hs: "hs", html: "html", "html-derivative": "html", http: "http", hxml: "hxml", hy: "hy", imba: "imba", ini: "ini", jade: "jade", java: "java", javascript: "js", jinja: "jinja", jison: "jison", jl: "jl", js: "js", json: "json", json5: "json5", jsonc: "jsonc", jsonl: "jsonl", jsonnet: "jsonnet", jssm: "jssm", jsx: "jsx", julia: "jl", kotlin: "kt", kql: "kql", kt: "kt", kts: "kts", kusto: "kql", latex: "tex", lean: "lean", lean4: "lean", less: "less", liquid: "liquid", lisp: "lisp", lit: "lit", llvm: "ll", log: "log", logo: "logo", lua: "lua", luau: "luau", make: "mak", makefile: "mak", markdown: "md", marko: "marko", matlab: "m", md: "md", mdc: "mdc", mdx: "mdx", mediawiki: "wiki", mermaid: "mmd", mips: "s", mipsasm: "s", mmd: "mmd", mojo: "mojo", move: "move", nar: "nar", narrat: "narrat", nextflow: "nf", nf: "nf", nginx: "conf", nim: "nim", nix: "nix", nu: "nu", nushell: "nu", objc: "m", "objective-c": "m", "objective-cpp": "mm", ocaml: "ml", pascal: "pas", perl: "pl", perl6: "p6", php: "php", plsql: "pls", po: "po", polar: "polar", postcss: "pcss", pot: "pot", potx: "potx", powerquery: "pq", powershell: "ps1", prisma: "prisma", prolog: "pl", properties: "properties", proto: "proto", protobuf: "proto", ps: "ps", ps1: "ps1", pug: "pug", puppet: "pp", purescript: "purs", py: "py", python: "py", ql: "ql", qml: "qml", qmldir: "qmldir", qss: "qss", r: "r", racket: "rkt", raku: "raku", razor: "cshtml", rb: "rb", reg: "reg", regex: "regex", regexp: "regexp", rel: "rel", riscv: "s", rs: "rs", rst: "rst", ruby: "rb", rust: "rs", sas: "sas", sass: "sass", scala: "scala", scheme: "scm", scss: "scss", sdbl: "sdbl", sh: "sh", shader: "shader", shaderlab: "shader", shell: "sh", shellscript: "sh", shellsession: "sh", smalltalk: "st", solidity: "sol", soy: "soy", sparql: "rq", spl: "spl", splunk: "spl", sql: "sql", "ssh-config": "config", stata: "do", styl: "styl", stylus: "styl", svelte: "svelte", swift: "swift", "system-verilog": "sv", systemd: "service", talon: "talon", talonscript: "talon", tasl: "tasl", tcl: "tcl", templ: "templ", terraform: "tf", tex: "tex", tf: "tf", tfvars: "tfvars", toml: "toml", ts: "ts", "ts-tags": "ts", tsp: "tsp", tsv: "tsv", tsx: "tsx", turtle: "ttl", twig: "twig", typ: "typ", typescript: "ts", typespec: "tsp", typst: "typ", v: "v", vala: "vala", vb: "vb", verilog: "v", vhdl: "vhdl", vim: "vim", viml: "vim", vimscript: "vim", vue: "vue", "vue-html": "html", "vue-vine": "vine", vy: "vy", vyper: "vy", wasm: "wasm", wenyan: "wy", wgsl: "wgsl", wiki: "wiki", wikitext: "wiki", wit: "wit", wl: "wl", wolfram: "wl", xml: "xml", xsl: "xsl", yaml: "yaml", yml: "yml", zenscript: "zs", zig: "zig", zsh: "zsh", \u6587\u8A00: "wy" }, lq = ({ onDownload: e10, onError: t10, language: n10, children: r10, className: a10, code: i10, ...s10 }) => {
    let { code: o10 } = lj(), { isAnimating: l10 } = (0, b.useContext)(cJ), c4 = null != i10 ? i10 : o10, u2 = `file.${n10 && n10 in lY ? lY[n10] : "txt"}`;
    return (0, sB.jsx)("button", { className: lH("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", a10), "data-streamdown": "code-block-download-button", disabled: l10, onClick: () => {
      try {
        lU(u2, c4, "text/plain"), null == e10 || e10();
      } catch (e11) {
        null == t10 || t10(e11);
      }
    }, title: "Download file", type: "button", ...s10, children: null != r10 ? r10 : (0, sB.jsx)(iv, { size: 14 }) });
  }, lV = () => (0, sB.jsxs)("div", { className: "w-full divide-y divide-border overflow-hidden rounded-xl border border-border", children: [(0, sB.jsx)("div", { className: "h-[46px] w-full bg-muted/80" }), (0, sB.jsx)("div", { className: "flex w-full items-center justify-center p-4", children: (0, sB.jsx)(iM, { className: "size-4 animate-spin" }) })] }), lW = /\.[^/.]+$/, lQ = async (e10) => {
    let t10 = { startOnLoad: false, theme: "default", securityLevel: "strict", fontFamily: "monospace", suppressErrorRendering: true, ...e10 }, r10 = (await Promise.all([n.e(22232), n.e(98144)]).then(n.bind(n, 98144))).default;
    return r10.initialize(t10), r10;
  }, lX = (e10, t10) => new Promise((t11, n10) => {
    let r10 = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(e10))), a10 = new Image();
    a10.crossOrigin = "anonymous", a10.onload = () => {
      let e11 = document.createElement("canvas"), r11 = 5 * a10.width, i10 = 5 * a10.height;
      e11.width = r11, e11.height = i10;
      let s10 = e11.getContext("2d");
      if (!s10) return void n10(Error("Failed to create 2D canvas context for PNG export"));
      s10.drawImage(a10, 0, 0, r11, i10), e11.toBlob((e12) => {
        if (!e12) return void n10(Error("Failed to create PNG blob"));
        t11(e12);
      }, "image/png");
    }, a10.onerror = () => n10(Error("Failed to load SVG image")), a10.src = r10;
  }), lK = ({ chart: e10, children: t10, className: n10, onDownload: r10, config: a10, onError: i10 }) => {
    let [s10, o10] = (0, b.useState)(false), l10 = (0, b.useRef)(null), { isAnimating: c4 } = (0, b.useContext)(cJ), u2 = async (t11) => {
      try {
        if ("mmd" === t11) {
          lU("diagram.mmd", e10, "text/plain"), o10(false), null == r10 || r10(t11);
          return;
        }
        let n11 = await lQ(a10), s11 = e10.split("").reduce((e11, t12) => (e11 << 5) - e11 + t12.charCodeAt(0) | 0, 0), l11 = `mermaid-${Math.abs(s11)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`, { svg: c5 } = await n11.render(l11, e10);
        if (!c5) {
          null == i10 || i10(Error("SVG not found. Please wait for the diagram to render."));
          return;
        }
        if ("svg" === t11) {
          lU("diagram.svg", c5, "image/svg+xml"), o10(false), null == r10 || r10(t11);
          return;
        }
        if ("png" === t11) {
          let e11 = await lX(c5);
          lU("diagram.png", e11, "image/png"), null == r10 || r10(t11), o10(false);
          return;
        }
      } catch (e11) {
        null == i10 || i10(e11);
      }
    };
    return (0, b.useEffect)(() => {
      let e11 = (e12) => {
        l10.current && !l10.current.contains(e12.target) && o10(false);
      };
      return document.addEventListener("mousedown", e11), () => {
        document.removeEventListener("mousedown", e11);
      };
    }, []), (0, sB.jsxs)("div", { className: "relative", ref: l10, children: [(0, sB.jsx)("button", { className: lH("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", n10), disabled: c4, onClick: () => o10(!s10), title: "Download diagram", type: "button", children: null != t10 ? t10 : (0, sB.jsx)(iv, { size: 14 }) }), s10 && (0, sB.jsxs)("div", { className: "absolute top-full right-0 z-10 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg", children: [(0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => u2("svg"), title: "Download diagram as SVG", type: "button", children: "SVG" }), (0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => u2("png"), title: "Download diagram as PNG", type: "button", children: "PNG" }), (0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => u2("mmd"), title: "Download diagram as MMD", type: "button", children: "MMD" })] })] });
  }, l$ = 0, lJ = () => {
    1 === (l$ += 1) && (document.body.style.overflow = "hidden");
  }, lZ = () => {
    0 === (l$ = Math.max(0, l$ - 1)) && (document.body.style.overflow = "");
  }, l1 = ({ chart: e10, config: t10, onFullscreen: n10, onExit: r10, className: a10, ...i10 }) => {
    let [s10, o10] = (0, b.useState)(false), { isAnimating: l10, controls: c4 } = (0, b.useContext)(cJ), u2 = (() => {
      if ("boolean" == typeof c4) return c4;
      let e11 = c4.mermaid;
      return false !== e11 && (true === e11 || void 0 === e11 || false !== e11.panZoom);
    })(), d2 = () => {
      o10(!s10);
    };
    return (0, b.useEffect)(() => {
      if (s10) {
        lJ();
        let e11 = (e12) => {
          "Escape" === e12.key && o10(false);
        };
        return document.addEventListener("keydown", e11), () => {
          document.removeEventListener("keydown", e11), lZ();
        };
      }
    }, [s10]), (0, b.useEffect)(() => {
      s10 ? null == n10 || n10() : r10 && r10();
    }, [s10, n10, r10]), (0, sB.jsxs)(sB.Fragment, { children: [(0, sB.jsx)("button", { className: lH("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", a10), disabled: l10, onClick: d2, title: "View fullscreen", type: "button", ...i10, children: (0, sB.jsx)(iP, { size: 14 }) }), s10 && (0, sB.jsxs)("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm", onClick: d2, onKeyDown: (e11) => {
      "Escape" === e11.key && d2();
    }, role: "button", tabIndex: 0, children: [(0, sB.jsx)("button", { className: "absolute top-4 right-4 z-10 rounded-md p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground", onClick: d2, title: "Exit fullscreen", type: "button", children: (0, sB.jsx)(iw, { size: 20 }) }), (0, sB.jsx)("div", { className: "flex h-full w-full items-center justify-center p-4", onClick: (e11) => e11.stopPropagation(), onKeyDown: (e11) => e11.stopPropagation(), role: "presentation", children: (0, sB.jsx)(c3, { chart: e10, className: "h-full w-full [&>div]:h-full [&>div]:overflow-hidden [&_svg]:h-auto [&_svg]:w-auto", config: t10, fullscreen: true, showControls: u2 }) })] })] });
  }, l0 = (e10) => {
    var t10, n10;
    let r10 = [], a10 = [];
    for (let n11 of e10.querySelectorAll("thead th")) r10.push((null == (t10 = n11.textContent) ? void 0 : t10.trim()) || "");
    for (let t11 of e10.querySelectorAll("tbody tr")) {
      let e11 = [];
      for (let r11 of t11.querySelectorAll("td")) e11.push((null == (n10 = r11.textContent) ? void 0 : n10.trim()) || "");
      a10.push(e11);
    }
    return { headers: r10, rows: a10 };
  }, l2 = (e10) => {
    let { headers: t10, rows: n10 } = e10, r10 = (e11) => {
      let t11 = false, n11 = false;
      for (let r11 = 0; r11 < e11.length; r11 += 1) {
        let a11 = e11[r11];
        if ('"' === a11) {
          t11 = true, n11 = true;
          break;
        }
        ("," === a11 || a11 === `
`) && (t11 = true);
      }
      return t11 ? n11 ? `"${e11.replace(/"/g, '""')}"` : `"${e11}"` : e11;
    }, a10 = Array(t10.length > 0 ? n10.length + 1 : n10.length), i10 = 0;
    for (let e11 of (t10.length > 0 && (a10[i10] = t10.map(r10).join(","), i10 += 1), n10)) a10[i10] = e11.map(r10).join(","), i10 += 1;
    return a10.join(`
`);
  }, l3 = (e10) => {
    let { headers: t10, rows: n10 } = e10, r10 = (e11) => {
      let t11 = false;
      for (let n12 = 0; n12 < e11.length; n12 += 1) {
        let r11 = e11[n12];
        if ("	" === r11 || r11 === `
` || "\r" === r11) {
          t11 = true;
          break;
        }
      }
      if (!t11) return e11;
      let n11 = [];
      for (let t12 = 0; t12 < e11.length; t12 += 1) {
        let r11 = e11[t12];
        "	" === r11 ? n11.push("\\t") : r11 === `
` ? n11.push("\\n") : "\r" === r11 ? n11.push("\\r") : n11.push(r11);
      }
      return n11.join("");
    }, a10 = Array(t10.length > 0 ? n10.length + 1 : n10.length), i10 = 0;
    for (let e11 of (t10.length > 0 && (a10[i10] = t10.map(r10).join("	"), i10 += 1), n10)) a10[i10] = e11.map(r10).join("	"), i10 += 1;
    return a10.join(`
`);
  }, l5 = (e10) => {
    let t10 = false;
    for (let n11 = 0; n11 < e10.length; n11 += 1) {
      let r10 = e10[n11];
      if ("\\" === r10 || "|" === r10) {
        t10 = true;
        break;
      }
    }
    if (!t10) return e10;
    let n10 = [];
    for (let t11 = 0; t11 < e10.length; t11 += 1) {
      let r10 = e10[t11];
      "\\" === r10 ? n10.push("\\\\") : "|" === r10 ? n10.push("\\|") : n10.push(r10);
    }
    return n10.join("");
  }, l8 = (e10) => {
    let { headers: t10, rows: n10 } = e10;
    if (0 === t10.length) return "";
    let r10 = Array(n10.length + 2), a10 = 0, i10 = t10.map((e11) => l5(e11));
    r10[a10] = `| ${i10.join(" | ")} |`, a10 += 1;
    let s10 = Array(t10.length);
    for (let e11 = 0; e11 < t10.length; e11 += 1) s10[e11] = "---";
    for (let e11 of (r10[a10] = `| ${s10.join(" | ")} |`, a10 += 1, n10)) if (e11.length < t10.length) {
      let n11 = Array(t10.length);
      for (let r11 = 0; r11 < t10.length; r11 += 1) n11[r11] = r11 < e11.length ? l5(e11[r11]) : "";
      r10[a10] = `| ${n11.join(" | ")} |`, a10 += 1;
    } else {
      let t11 = e11.map((e12) => l5(e12));
      r10[a10] = `| ${t11.join(" | ")} |`, a10 += 1;
    }
    return r10.join(`
`);
  }, l9 = ({ children: e10, className: t10, onCopy: n10, onError: r10, timeout: a10 = 2e3 }) => {
    let [i10, s10] = (0, b.useState)(false), [o10, l10] = (0, b.useState)(false), c4 = (0, b.useRef)(null), u2 = (0, b.useRef)(0), { isAnimating: d2 } = (0, b.useContext)(cJ), h2 = async (e11) => {
      var t11, i11;
      if ("undefined" == typeof window || !(null != (t11 = null == navigator ? void 0 : navigator.clipboard) && t11.write)) {
        null == r10 || r10(Error("Clipboard API not available"));
        return;
      }
      try {
        let t12 = null == (i11 = c4.current) ? void 0 : i11.closest('[data-streamdown="table-wrapper"]'), o11 = null == t12 ? void 0 : t12.querySelector("table");
        if (!o11) {
          null == r10 || r10(Error("Table not found"));
          return;
        }
        let d3 = l0(o11), h3 = "csv" === e11 ? l2(d3) : l3(d3), p2 = new ClipboardItem({ "text/plain": new Blob([h3], { type: "text/plain" }), "text/html": new Blob([o11.outerHTML], { type: "text/html" }) });
        await navigator.clipboard.write([p2]), l10(true), s10(false), null == n10 || n10(e11), u2.current = window.setTimeout(() => l10(false), a10);
      } catch (e12) {
        null == r10 || r10(e12);
      }
    };
    return (0, b.useEffect)(() => {
      let e11 = (e12) => {
        c4.current && !c4.current.contains(e12.target) && s10(false);
      };
      return document.addEventListener("mousedown", e11), () => {
        document.removeEventListener("mousedown", e11), window.clearTimeout(u2.current);
      };
    }, []), (0, sB.jsxs)("div", { className: "relative", ref: c4, children: [(0, sB.jsx)("button", { className: lH("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", t10), disabled: d2, onClick: () => s10(!i10), title: "Copy table", type: "button", children: null != e10 ? e10 : (0, sB.jsx)(o10 ? iO : iL, { size: 14 }) }), i10 && (0, sB.jsxs)("div", { className: "absolute top-full right-0 z-10 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg", children: [(0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => h2("csv"), title: "Copy table as CSV", type: "button", children: "CSV" }), (0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => h2("tsv"), title: "Copy table as TSV", type: "button", children: "TSV" })] })] });
  }, l4 = ({ children: e10, className: t10, onDownload: n10, onError: r10 }) => {
    let [a10, i10] = (0, b.useState)(false), s10 = (0, b.useRef)(null), { isAnimating: o10 } = (0, b.useContext)(cJ), l10 = (e11) => {
      var t11;
      try {
        let a11 = null == (t11 = s10.current) ? void 0 : t11.closest('[data-streamdown="table-wrapper"]'), o11 = null == a11 ? void 0 : a11.querySelector("table");
        if (!o11) {
          null == r10 || r10(Error("Table not found"));
          return;
        }
        let l11 = l0(o11), c4 = "csv" === e11 ? l2(l11) : l8(l11);
        lU(`table.${"csv" === e11 ? "csv" : "md"}`, c4, "csv" === e11 ? "text/csv" : "text/markdown"), i10(false), null == n10 || n10(e11);
      } catch (e12) {
        null == r10 || r10(e12);
      }
    };
    return (0, b.useEffect)(() => {
      let e11 = (e12) => {
        s10.current && !s10.current.contains(e12.target) && i10(false);
      };
      return document.addEventListener("mousedown", e11), () => {
        document.removeEventListener("mousedown", e11);
      };
    }, []), (0, sB.jsxs)("div", { className: "relative", ref: s10, children: [(0, sB.jsx)("button", { className: lH("cursor-pointer p-1 text-muted-foreground transition-all hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", t10), disabled: o10, onClick: () => i10(!a10), title: "Download table", type: "button", children: null != e10 ? e10 : (0, sB.jsx)(iv, { size: 14 }) }), a10 && (0, sB.jsxs)("div", { className: "absolute top-full right-0 z-10 mt-1 min-w-[120px] overflow-hidden rounded-md border border-border bg-background shadow-lg", children: [(0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => l10("csv"), title: "Download table as CSV", type: "button", children: "CSV" }), (0, sB.jsx)("button", { className: "w-full px-3 py-2 text-left text-sm transition-colors hover:bg-muted/40", onClick: () => l10("markdown"), title: "Download table as Markdown", type: "button", children: "Markdown" })] })] });
  }, l6 = ({ children: e10, className: t10, showControls: n10, ...r10 }) => (0, sB.jsxs)("div", { className: "my-4 flex flex-col space-y-2", "data-streamdown": "table-wrapper", children: [n10 && (0, sB.jsxs)("div", { className: "flex items-center justify-end gap-1", children: [(0, sB.jsx)(l9, {}), (0, sB.jsx)(l4, {})] }), (0, sB.jsx)("div", { className: "overflow-x-auto", children: (0, sB.jsx)("table", { className: lH("w-full border-collapse border border-border", t10), "data-streamdown": "table", ...r10, children: e10 }) })] }), l7 = (0, b.lazy)(() => n.e(13543).then(n.bind(n, 13543)).then((e10) => ({ default: e10.CodeBlock }))), ce = (0, b.lazy)(() => n.e(54059).then(n.bind(n, 54059)).then((e10) => ({ default: e10.Mermaid }))), ct = /language-([^\s]+)/;
  function cn(e10, t10) {
    if (!(null != e10 && e10.position || null != t10 && t10.position)) return true;
    if (!(null != e10 && e10.position && null != t10 && t10.position)) return false;
    let n10 = e10.position.start, r10 = t10.position.start, a10 = e10.position.end, i10 = t10.position.end;
    return (null == n10 ? void 0 : n10.line) === (null == r10 ? void 0 : r10.line) && (null == n10 ? void 0 : n10.column) === (null == r10 ? void 0 : r10.column) && (null == a10 ? void 0 : a10.line) === (null == i10 ? void 0 : i10.line) && (null == a10 ? void 0 : a10.column) === (null == i10 ? void 0 : i10.column);
  }
  function cr(e10, t10) {
    return e10.className === t10.className && cn(e10.node, t10.node);
  }
  var ca = (e10, t10) => "boolean" == typeof e10 ? e10 : false !== e10[t10], ci = (e10, t10) => {
    if ("boolean" == typeof e10) return e10;
    let n10 = e10.mermaid;
    return false !== n10 && (true === n10 || void 0 === n10 || false !== n10[t10]);
  }, cs = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("ol", { className: lH("list-inside list-decimal whitespace-normal", t10), "data-streamdown": "ordered-list", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cs.displayName = "MarkdownOl";
  var co = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("li", { className: lH("py-1 [&>p]:inline", t10), "data-streamdown": "list-item", ...r10, children: e10 }), (e10, t10) => e10.className === t10.className && cn(e10.node, t10.node));
  co.displayName = "MarkdownLi";
  var cl = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("ul", { className: lH("list-inside list-disc whitespace-normal", t10), "data-streamdown": "unordered-list", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cl.displayName = "MarkdownUl";
  var cc = (0, b.memo)(({ className: e10, node: t10, ...n10 }) => (0, sB.jsx)("hr", { className: lH("my-6 border-border", e10), "data-streamdown": "horizontal-rule", ...n10 }), (e10, t10) => cr(e10, t10));
  cc.displayName = "MarkdownHr";
  var cu = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("span", { className: lH("font-semibold", t10), "data-streamdown": "strong", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cu.displayName = "MarkdownStrong";
  var cd = (0, b.memo)(({ children: e10, className: t10, href: n10, node: r10, ...a10 }) => (0, sB.jsx)("a", { className: lH("wrap-anywhere font-medium text-primary underline", t10), "data-incomplete": "streamdown:incomplete-link" === n10, "data-streamdown": "link", href: n10, rel: "noreferrer", target: "_blank", ...a10, children: e10 }), (e10, t10) => cr(e10, t10) && e10.href === t10.href);
  cd.displayName = "MarkdownA";
  var ch = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("h1", { className: lH("mt-6 mb-2 font-semibold text-3xl", t10), "data-streamdown": "heading-1", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  ch.displayName = "MarkdownH1";
  var cp = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("h2", { className: lH("mt-6 mb-2 font-semibold text-2xl", t10), "data-streamdown": "heading-2", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cp.displayName = "MarkdownH2";
  var cm = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("h3", { className: lH("mt-6 mb-2 font-semibold text-xl", t10), "data-streamdown": "heading-3", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cm.displayName = "MarkdownH3";
  var cf = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("h4", { className: lH("mt-6 mb-2 font-semibold text-lg", t10), "data-streamdown": "heading-4", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cf.displayName = "MarkdownH4";
  var cE = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("h5", { className: lH("mt-6 mb-2 font-semibold text-base", t10), "data-streamdown": "heading-5", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cE.displayName = "MarkdownH5";
  var cT = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("h6", { className: lH("mt-6 mb-2 font-semibold text-sm", t10), "data-streamdown": "heading-6", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cT.displayName = "MarkdownH6";
  var cg = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => {
    let { controls: a10 } = (0, b.useContext)(cJ), i10 = ca(a10, "table");
    return (0, sB.jsx)(l6, { className: t10, "data-streamdown": "table-wrapper", showControls: i10, ...r10, children: e10 });
  }, (e10, t10) => cr(e10, t10));
  cg.displayName = "MarkdownTable";
  var cA = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("thead", { className: lH("bg-muted/80", t10), "data-streamdown": "table-header", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cA.displayName = "MarkdownThead";
  var c_ = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("tbody", { className: lH("divide-y divide-border bg-muted/40", t10), "data-streamdown": "table-body", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  c_.displayName = "MarkdownTbody";
  var cb = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("tr", { className: lH("border-border border-b", t10), "data-streamdown": "table-row", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cb.displayName = "MarkdownTr";
  var ck = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("th", { className: lH("whitespace-nowrap px-4 py-2 text-left font-semibold text-sm", t10), "data-streamdown": "table-header-cell", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  ck.displayName = "MarkdownTh";
  var cN = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("td", { className: lH("px-4 py-2 text-sm", t10), "data-streamdown": "table-cell", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cN.displayName = "MarkdownTd";
  var cC = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("blockquote", { className: lH("my-4 border-muted-foreground/30 border-l-4 pl-4 text-muted-foreground italic", t10), "data-streamdown": "blockquote", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cC.displayName = "MarkdownBlockquote";
  var cS = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("sup", { className: lH("text-sm", t10), "data-streamdown": "superscript", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cS.displayName = "MarkdownSup";
  var cI = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => (0, sB.jsx)("sub", { className: lH("text-sm", t10), "data-streamdown": "subscript", ...r10, children: e10 }), (e10, t10) => cr(e10, t10));
  cI.displayName = "MarkdownSub";
  var cy = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => {
    if ("data-footnotes" in r10) {
      let n11 = (e11) => {
        var t11, n12;
        if (!(0, b.isValidElement)(e11)) return false;
        let r11 = Array.isArray(e11.props.children) ? e11.props.children : [e11.props.children], a11 = false, i10 = false;
        for (let e12 of r11) if (e12) {
          if ("string" == typeof e12) "" !== e12.trim() && (a11 = true);
          else if ((0, b.isValidElement)(e12)) {
            if ((null == (t11 = e12.props) ? void 0 : t11["data-footnote-backref"]) !== void 0) i10 = true;
            else for (let t12 of Array.isArray(e12.props.children) ? e12.props.children : [e12.props.children]) if ("string" == typeof t12 && "" !== t12.trim() || (0, b.isValidElement)(t12) && (null == (n12 = t12.props) ? void 0 : n12["data-footnote-backref"]) === void 0) {
              a11 = true;
              break;
            }
          }
        }
        return i10 && !a11;
      }, a10 = Array.isArray(e10) ? e10.map((e11) => {
        if (!(0, b.isValidElement)(e11)) return e11;
        if (e11.type === cs) {
          let t11 = (Array.isArray(e11.props.children) ? e11.props.children : [e11.props.children]).filter((e12) => !n11(e12));
          return 0 === t11.length ? null : { ...e11, props: { ...e11.props, children: t11 } };
        }
        return e11;
      }) : e10;
      return (Array.isArray(a10) ? a10.some((e11) => null !== e11) : null !== a10) ? (0, sB.jsx)("section", { className: t10, ...r10, children: a10 }) : null;
    }
    return (0, sB.jsx)("section", { className: t10, ...r10, children: e10 });
  }, (e10, t10) => cr(e10, t10));
  cy.displayName = "MarkdownSection";
  var cD = (0, b.memo)(({ node: e10, className: t10, children: n10, ...r10 }) => {
    var a10, i10, s10;
    let o10 = (null == (a10 = null == e10 ? void 0 : e10.position) ? void 0 : a10.start.line) === (null == (i10 = null == e10 ? void 0 : e10.position) ? void 0 : i10.end.line), { mermaid: l10, controls: c4 } = (0, b.useContext)(cJ);
    if (o10) return (0, sB.jsx)("code", { className: lH("rounded bg-muted px-1.5 py-0.5 font-mono text-sm", t10), "data-streamdown": "inline-code", ...r10, children: n10 });
    let u2 = null == t10 ? void 0 : t10.match(ct), d2 = null != (s10 = null == u2 ? void 0 : u2.at(1)) ? s10 : "", h2 = "";
    if ((0, b.isValidElement)(n10) && n10.props && "object" == typeof n10.props && "children" in n10.props && "string" == typeof n10.props.children ? h2 = n10.props.children : "string" == typeof n10 && (h2 = n10), "mermaid" === d2) {
      let e11 = ca(c4, "mermaid"), n11 = ci(c4, "download"), r11 = ci(c4, "copy"), a11 = ci(c4, "fullscreen"), i11 = ci(c4, "panZoom");
      return (0, sB.jsx)(b.Suspense, { fallback: (0, sB.jsx)(lV, {}), children: (0, sB.jsxs)("div", { className: lH("group relative my-4 h-auto rounded-xl border p-4", t10), "data-streamdown": "mermaid-block", children: [e11 && (n11 || r11 || a11) && (0, sB.jsxs)("div", { className: "flex items-center justify-end gap-2", children: [n11 && (0, sB.jsx)(lK, { chart: h2, config: null == l10 ? void 0 : l10.config }), r11 && (0, sB.jsx)(lz, { code: h2 }), a11 && (0, sB.jsx)(l1, { chart: h2, config: null == l10 ? void 0 : l10.config })] }), (0, sB.jsx)(ce, { chart: h2, config: null == l10 ? void 0 : l10.config, showControls: i11 })] }) });
    }
    let p2 = ca(c4, "code");
    return (0, sB.jsx)(b.Suspense, { fallback: (0, sB.jsx)(lV, {}), children: (0, sB.jsx)(l7, { className: lH("overflow-x-auto border-border border-t", t10), code: h2, language: d2, children: p2 && (0, sB.jsxs)(sB.Fragment, { children: [(0, sB.jsx)(lq, { code: h2, language: d2 }), (0, sB.jsx)(lz, {})] }) }) });
  }, (e10, t10) => e10.className === t10.className && cn(e10.node, t10.node));
  cD.displayName = "MarkdownCode";
  var cR = (0, b.memo)(({ node: e10, className: t10, src: n10, alt: r10, ...a10 }) => {
    let i10 = async () => {
      if (n10) try {
        let e11 = await (await fetch(n10)).blob(), t11 = new URL(n10, window.location.origin).pathname.split("/").pop() || "", a11 = t11.split(".").pop(), i11 = t11.includes(".") && void 0 !== a11 && a11.length <= 4, s10 = "";
        if (i11) s10 = t11;
        else {
          let n11 = e11.type, a12 = "png";
          n11.includes("jpeg") || n11.includes("jpg") ? a12 = "jpg" : n11.includes("png") ? a12 = "png" : n11.includes("svg") ? a12 = "svg" : n11.includes("gif") ? a12 = "gif" : n11.includes("webp") && (a12 = "webp"), s10 = `${(r10 || t11 || "image").replace(lW, "")}.${a12}`;
        }
        lU(s10, e11, e11.type);
      } catch (e11) {
        console.error("Failed to download image:", e11);
      }
    };
    return n10 ? (0, sB.jsxs)("div", { className: "group relative my-4 inline-block", "data-streamdown": "image-wrapper", children: [(0, sB.jsx)("img", { alt: r10, className: lH("max-w-full rounded-lg", t10), "data-streamdown": "image", src: n10, ...a10 }), (0, sB.jsx)("div", { className: "pointer-events-none absolute inset-0 hidden rounded-lg bg-black/10 group-hover:block" }), (0, sB.jsx)("button", { className: lH("absolute right-2 bottom-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-background", "opacity-0 group-hover:opacity-100"), onClick: i10, title: "Download image", type: "button", children: (0, sB.jsx)(iv, { size: 14 }) })] }) : null;
  }, (e10, t10) => e10.className === t10.className && cn(e10.node, t10.node));
  cR.displayName = "MarkdownImg";
  var cx = (0, b.memo)(({ children: e10, className: t10, node: n10, ...r10 }) => {
    var a10;
    let i10 = (Array.isArray(e10) ? e10 : [e10]).filter((e11) => null != e11 && "" !== e11);
    return 1 === i10.length && (0, b.isValidElement)(i10[0]) && (null == (a10 = i10[0].props.node) ? void 0 : a10.tagName) === "img" ? (0, sB.jsx)(sB.Fragment, { children: e10 }) : (0, sB.jsx)("p", { className: t10, ...r10, children: e10 });
  }, (e10, t10) => cr(e10, t10));
  cx.displayName = "MarkdownParagraph";
  var cO = { ol: cs, li: co, ul: cl, hr: cc, strong: cu, a: cd, h1: ch, h2: cp, h3: cm, h4: cf, h5: cE, h6: cT, table: cg, thead: cA, tbody: c_, tr: cb, th: ck, td: cN, blockquote: cC, code: cD, img: cR, pre: ({ children: e10 }) => e10, sup: cS, sub: cI, p: cx, section: cy }, cL = [], cv = { allowDangerousHtml: true }, cM = /* @__PURE__ */ new WeakMap(), cP = new class {
    constructor() {
      this.cache = /* @__PURE__ */ new Map(), this.keyCache = /* @__PURE__ */ new WeakMap(), this.maxSize = 100;
    }
    generateCacheKey(e10) {
      let t10 = this.keyCache.get(e10);
      if (t10) return t10;
      let n10 = e10.rehypePlugins, r10 = e10.remarkPlugins, a10 = e10.remarkRehypeOptions;
      if (!(n10 || r10 || a10)) {
        let t11 = "default";
        return this.keyCache.set(e10, t11), t11;
      }
      let i10 = (e11) => {
        if (!e11 || 0 === e11.length) return "";
        let t11 = "";
        for (let n11 = 0; n11 < e11.length; n11 += 1) {
          let r11 = e11[n11];
          if (n11 > 0 && (t11 += ","), Array.isArray(r11)) {
            let [e12, n12] = r11;
            if ("function" == typeof e12) {
              let n13 = cM.get(e12);
              n13 || (n13 = e12.name, cM.set(e12, n13)), t11 += n13;
            } else t11 += String(e12);
            t11 += ":", t11 += JSON.stringify(n12);
          } else if ("function" == typeof r11) {
            let e12 = cM.get(r11);
            e12 || (e12 = r11.name, cM.set(r11, e12)), t11 += e12;
          } else t11 += String(r11);
        }
        return t11;
      }, s10 = i10(n10), o10 = i10(r10), l10 = a10 ? JSON.stringify(a10) : "", c4 = `${o10}::${s10}::${l10}`;
      return this.keyCache.set(e10, c4), c4;
    }
    get(e10) {
      let t10 = this.generateCacheKey(e10), n10 = this.cache.get(t10);
      return n10 && (this.cache.delete(t10), this.cache.set(t10, n10)), n10;
    }
    set(e10, t10) {
      let n10 = this.generateCacheKey(e10);
      if (this.cache.size >= this.maxSize) {
        let e11 = this.cache.keys().next().value;
        e11 && this.cache.delete(e11);
      }
      this.cache.set(n10, t10);
    }
    clear() {
      this.cache.clear();
    }
  }(), cw = (e10) => {
    let t10 = cF(e10), n10 = e10.children || "";
    return cH(t10.runSync(t10.parse(n10), n10), e10);
  }, cF = (e10) => {
    let t10 = cP.get(e10);
    if (t10) return t10;
    let n10 = cB(e10);
    return cP.set(e10, n10), n10;
  }, cB = (e10) => {
    let t10 = e10.rehypePlugins || cL, n10 = e10.remarkPlugins || cL, r10 = e10.remarkRehypeOptions ? { ...cv, ...e10.remarkRehypeOptions } : cv;
    return lO().use(o7).use(n10).use(lf, r10).use(t10);
  }, cH = (e10, t10) => (function(e11, t11) {
    var n10, r10, a10, i10, s10;
    let o10;
    if (!t11 || void 0 === t11.Fragment) throw TypeError("Expected `Fragment` in options");
    let l10 = t11.filePath || void 0;
    if (t11.development) {
      if ("function" != typeof t11.jsxDEV) throw TypeError("Expected `jsxDEV` in options when `development: true`");
      n10 = l10, r10 = t11.jsxDEV, o10 = function(e12, t12, a11, i11) {
        let s11 = Array.isArray(a11.children), o11 = n_(e12);
        return r10(t12, a11, i11, s11, { columnNumber: o11 ? o11.column - 1 : void 0, fileName: n10, lineNumber: o11 ? o11.line : void 0 }, void 0);
      };
    } else {
      if ("function" != typeof t11.jsx) throw TypeError("Expected `jsx` in production options");
      if ("function" != typeof t11.jsxs) throw TypeError("Expected `jsxs` in production options");
      a10 = 0, i10 = t11.jsx, s10 = t11.jsxs, o10 = function(e12, t12, n11, r11) {
        let a11 = Array.isArray(n11.children) ? s10 : i10;
        return r11 ? a11(t12, n11, r11) : a11(t12, n11);
      };
    }
    let c4 = { Fragment: t11.Fragment, ancestors: [], components: t11.components || {}, create: o10, elementAttributeNameCase: t11.elementAttributeNameCase || "react", evaluater: t11.createEvaluater ? t11.createEvaluater() : void 0, filePath: l10, ignoreInvalidStyle: t11.ignoreInvalidStyle || false, passKeys: false !== t11.passKeys, passNode: t11.passNode || false, schema: "svg" === t11.space ? w.JW : w.qy, stylePropertyNameCase: t11.stylePropertyNameCase || "dom", tableCellAlignToStyle: false !== t11.tableCellAlignToStyle }, u2 = s3(c4, e11, void 0);
    return u2 && "string" != typeof u2 ? u2 : c4.create(e11, c4.Fragment, { children: u2 || void 0 }, void 0);
  })(e10, { Fragment: sB.Fragment, components: t10.components, ignoreInvalidStyle: true, jsx: sB.jsx, jsxs: sB.jsxs, passKeys: true, passNode: true }), cU = /\[\^[^\]\s]{1,200}\](?!:)/, cG = /\[\^[^\]\s]{1,200}\]:/, cj = /<\/(\w+)>/, cz = /<(\w+)[\s>]/, cY = (e10) => {
    let t10 = 0;
    for (; t10 < e10.length && (" " === e10[t10] || "	" === e10[t10] || e10[t10] === `
` || "\r" === e10[t10]); ) t10 += 1;
    return t10 + 1 < e10.length && "$" === e10[t10] && "$" === e10[t10 + 1];
  }, cq = (e10) => {
    let t10 = e10.length - 1;
    for (; t10 >= 0 && (" " === e10[t10] || "	" === e10[t10] || e10[t10] === `
` || "\r" === e10[t10]); ) t10 -= 1;
    return t10 >= 1 && "$" === e10[t10] && "$" === e10[t10 - 1];
  }, cV = (e10) => {
    let t10 = 0;
    for (let n10 = 0; n10 < e10.length - 1; n10 += 1) "$" === e10[n10] && "$" === e10[n10 + 1] && (t10 += 1, n10 += 1);
    return t10;
  }, cW = (e10) => {
    let t10 = cU.test(e10), n10 = cG.test(e10);
    if (t10 || n10) return [e10];
    let r10 = lB.JG.lex(e10, { gfm: true }), a10 = [], i10 = [];
    for (let e11 of r10) {
      let t11 = e11.raw, n11 = a10.length;
      if (i10.length > 0) {
        if (a10[n11 - 1] += t11, "html" === e11.type) {
          let e12 = t11.match(cj);
          if (e12) {
            let t12 = e12[1];
            i10.at(-1) === t12 && i10.pop();
          }
        }
        continue;
      }
      if ("html" === e11.type && e11.block) {
        let e12 = t11.match(cz);
        if (e12) {
          let n12 = e12[1];
          t11.includes(`</${n12}>`) || i10.push(n12);
        }
      }
      if ("$$" === t11.trim() && n11 > 0) {
        let e12 = a10[n11 - 1], r11 = cY(e12), i11 = cV(e12);
        if (r11 && i11 % 2 == 1) {
          a10[n11 - 1] = e12 + t11;
          continue;
        }
      }
      if (n11 > 0 && cq(t11)) {
        let e12 = a10[n11 - 1], r11 = cY(e12), i11 = cV(e12), s10 = cV(t11);
        if (r11 && i11 % 2 == 1 && !cY(t11) && 1 === s10) {
          a10[n11 - 1] = e12 + t11;
          continue;
        }
      }
      a10.push(t11);
    }
    return a10;
  }, cQ = { raw: function(e10) {
    return function(t10, n10) {
      return nS(t10, { ...e10, file: n10 });
    };
  }, katex: [ep, { errorColor: "var(--color-muted-foreground)" }], harden: [function({ defaultOrigin: e10 = "", allowedLinkPrefixes: t10 = [], allowedImagePrefixes: n10 = [], allowDataImages: r10 = false, allowedProtocols: a10 = [], blockedImageClass: i10 = "inline-block bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded text-sm", blockedLinkClass: s10 = "text-gray-500", linkBlockPolicy: o10 = R.indicator, imageBlockPolicy: l10 = R.indicator }) {
    let c4 = t10.length && !t10.every((e11) => "*" === e11), u2 = n10.length && !n10.every((e11) => "*" === e11);
    if (!e10 && (c4 || u2)) throw Error("defaultOrigin is required when allowedLinkPrefixes or allowedImagePrefixes are provided");
    return (c5) => {
      let u3 = P(e10, t10, n10, r10, a10, i10, s10, o10, l10);
      (function e11(t11) {
        if ("children" in t11 && Array.isArray(t11.children)) for (let n11 of (t11.children = t11.children.filter((e12) => null != e12), t11.children)) e11(n11);
      })(c5), D(c5, u3);
    };
  }, { allowedImagePrefixes: ["*"], allowedLinkPrefixes: ["*"], allowedProtocols: ["*"], defaultOrigin: void 0, allowDataImages: true }] }, cX = { gfm: [function(e10) {
    let t10, n10 = e10 || aM, r10 = this.data(), a10 = r10.micromarkExtensions || (r10.micromarkExtensions = []), i10 = r10.fromMarkdownExtensions || (r10.fromMarkdownExtensions = []), s10 = r10.toMarkdownExtensions || (r10.toMarkdownExtensions = []);
    a10.push(at([{ text: au }, { document: { 91: { name: "gfmFootnoteDefinition", tokenize: aN, continuation: { tokenize: aC }, exit: aS } }, text: { 91: { name: "gfmFootnoteCall", tokenize: ak }, 93: { name: "gfmPotentialFootnoteCall", add: "after", tokenize: a_, resolveTo: ab } } }, (function(e11) {
      let t11 = (e11 || {}).singleTilde, n11 = { name: "strikethrough", tokenize: function(e12, n12, r11) {
        let a11 = this.previous, i11 = this.events, s11 = 0;
        return function(o10) {
          return 126 === a11 && "characterEscape" !== i11[i11.length - 1][1].type ? r11(o10) : (e12.enter("strikethroughSequenceTemporary"), (function i12(o11) {
            let l10 = rq(a11);
            if (126 === o11) return s11 > 1 ? r11(o11) : (e12.consume(o11), s11++, i12);
            if (s11 < 2 && !t11) return r11(o11);
            let c4 = e12.exit("strikethroughSequenceTemporary"), u2 = rq(o11);
            return c4._open = !u2 || 2 === u2 && !!l10, c4._close = !l10 || 2 === l10 && !!u2, n12(o11);
          })(o10));
        };
      }, resolveAll: function(e12, t12) {
        let n12 = -1;
        for (; ++n12 < e12.length; ) if ("enter" === e12[n12][0] && "strikethroughSequenceTemporary" === e12[n12][1].type && e12[n12][1]._close) {
          let r11 = n12;
          for (; r11--; ) if ("exit" === e12[r11][0] && "strikethroughSequenceTemporary" === e12[r11][1].type && e12[r11][1]._open && e12[n12][1].end.offset - e12[n12][1].start.offset == e12[r11][1].end.offset - e12[r11][1].start.offset) {
            e12[n12][1].type = "strikethroughSequence", e12[r11][1].type = "strikethroughSequence";
            let a11 = { type: "strikethrough", start: Object.assign({}, e12[r11][1].start), end: Object.assign({}, e12[n12][1].end) }, i11 = { type: "strikethroughText", start: Object.assign({}, e12[r11][1].end), end: Object.assign({}, e12[n12][1].start) }, s11 = [["enter", a11, t12], ["enter", e12[r11][1], t12], ["exit", e12[r11][1], t12], ["enter", i11, t12]], o10 = t12.parser.constructs.insideSpan.null;
            o10 && ri(s11, s11.length, 0, ro(o10, e12.slice(r11 + 1, n12), t12)), ri(s11, s11.length, 0, [["exit", i11, t12], ["enter", e12[n12][1], t12], ["exit", e12[n12][1], t12], ["exit", a11, t12]]), ri(e12, r11 - 1, n12 - r11 + 3, s11), n12 = r11 + s11.length - 2;
            break;
          }
        }
        for (n12 = -1; ++n12 < e12.length; ) "strikethroughSequenceTemporary" === e12[n12][1].type && (e12[n12][1].type = "data");
        return e12;
      } };
      return null == t11 && (t11 = true), { text: { 126: n11 }, insideSpan: { null: [n11] }, attentionMarkers: { null: [126] } };
    })(n10), { flow: { null: { name: "table", tokenize: ay, resolveAll: aD } } }, { text: { 91: aL } }])), i10.push([{ transforms: [r_], enter: { literalAutolink: rm, literalAutolinkEmail: rf, literalAutolinkHttp: rf, literalAutolinkWww: rf }, exit: { literalAutolink: rA, literalAutolinkEmail: rg, literalAutolinkHttp: rE, literalAutolinkWww: rT } }, { enter: { gfmFootnoteCallString: rS, gfmFootnoteCall: rI, gfmFootnoteDefinitionLabelString: ry, gfmFootnoteDefinition: rD }, exit: { gfmFootnoteCallString: rR, gfmFootnoteCall: rx, gfmFootnoteDefinitionLabelString: rO, gfmFootnoteDefinition: rL } }, { canContainEols: ["delete"], enter: { strikethrough: rF }, exit: { strikethrough: rB } }, { enter: { table: r1, tableData: r5, tableHeader: r5, tableRow: r2 }, exit: { codeText: r8, table: r0, tableData: r3, tableHeader: r3, tableRow: r3 } }, { exit: { taskListCheckValueChecked: r4, taskListCheckValueUnchecked: r4, paragraph: r6 } }]), s10.push({ extensions: [{ unsafe: [{ character: "@", before: "[+\\-.\\w]", after: "[\\-.\\w]", inConstruct: rh, notInConstruct: rp }, { character: ".", before: "[Ww]", after: "[\\-.\\w]", inConstruct: rh, notInConstruct: rp }, { character: ":", before: "[ps]", after: "\\/", inConstruct: rh, notInConstruct: rp }] }, (t10 = false, n10 && n10.firstLineBlank && (t10 = true), { handlers: { footnoteDefinition: function(e11, n11, r11, a11) {
      let i11 = r11.createTracker(a11), s11 = i11.move("[^"), o10 = r11.enter("footnoteDefinition"), l10 = r11.enter("label");
      return s11 += i11.move(r11.safe(r11.associationId(e11), { before: s11, after: "]" })), l10(), s11 += i11.move("]:"), e11.children && e11.children.length > 0 && (i11.shift(4), s11 += i11.move((t10 ? "\n" : " ") + r11.indentLines(r11.containerFlow(e11, i11.current()), t10 ? rP : rM))), o10(), s11;
    }, footnoteReference: rv }, unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }] }), { unsafe: [{ character: "~", inConstruct: "phrasing", notInConstruct: rw }], handlers: { delete: rH } }, (function(e11) {
      let t11 = e11 || {}, n11 = t11.tableCellPadding, r11 = t11.tablePipeAlign, a11 = t11.stringLength, i11 = n11 ? " " : "|";
      return { unsafe: [{ character: "\r", inConstruct: "tableCell" }, { character: "\n", inConstruct: "tableCell" }, { atBreak: true, character: "|", after: "[	 :-]" }, { character: "|", inConstruct: "tableCell" }, { atBreak: true, character: ":", after: "-" }, { atBreak: true, character: "-", after: "[:|-]" }], handlers: { inlineCode: function(e12, t12, n12) {
        let r12 = rZ.inlineCode(e12, t12, n12);
        return n12.stack.includes("tableCell") && (r12 = r12.replace(/\|/g, "\\$&")), r12;
      }, table: function(e12, t12, n12, r12) {
        return o10((function(e13, t13, n13) {
          let r13 = e13.children, a12 = -1, i12 = [], s12 = t13.enter("table");
          for (; ++a12 < r13.length; ) i12[a12] = l10(r13[a12], t13, n13);
          return s12(), i12;
        })(e12, n12, r12), e12.align);
      }, tableCell: s11, tableRow: function(e12, t12, n12, r12) {
        let a12 = o10([l10(e12, n12, r12)]);
        return a12.slice(0, a12.indexOf("\n"));
      } } };
      function s11(e12, t12, n12, r12) {
        let a12 = n12.enter("tableCell"), s12 = n12.enter("phrasing"), o11 = n12.containerPhrasing(e12, { ...r12, before: i11, after: i11 });
        return s12(), a12(), o11;
      }
      function o10(e12, t12) {
        return (function(e13, t13) {
          let n12 = t13 || {}, r12 = (n12.align || []).concat(), a12 = n12.stringLength || rU, i12 = [], s12 = [], o11 = [], l11 = [], c4 = 0, u2 = -1;
          for (; ++u2 < e13.length; ) {
            let t14 = [], r13 = [], i13 = -1;
            for (e13[u2].length > c4 && (c4 = e13[u2].length); ++i13 < e13[u2].length; ) {
              var d2;
              let s13 = null == (d2 = e13[u2][i13]) ? "" : String(d2);
              if (false !== n12.alignDelimiters) {
                let e14 = a12(s13);
                r13[i13] = e14, (void 0 === l11[i13] || e14 > l11[i13]) && (l11[i13] = e14);
              }
              t14.push(s13);
            }
            s12[u2] = t14, o11[u2] = r13;
          }
          let h2 = -1;
          if ("object" == typeof r12 && "length" in r12) for (; ++h2 < c4; ) i12[h2] = rG(r12[h2]);
          else {
            let e14 = rG(r12);
            for (; ++h2 < c4; ) i12[h2] = e14;
          }
          h2 = -1;
          let p2 = [], m2 = [];
          for (; ++h2 < c4; ) {
            let e14 = i12[h2], t14 = "", r13 = "";
            99 === e14 ? (t14 = ":", r13 = ":") : 108 === e14 ? t14 = ":" : 114 === e14 && (r13 = ":");
            let a13 = false === n12.alignDelimiters ? 1 : Math.max(1, l11[h2] - t14.length - r13.length), s13 = t14 + "-".repeat(a13) + r13;
            false !== n12.alignDelimiters && ((a13 = t14.length + a13 + r13.length) > l11[h2] && (l11[h2] = a13), m2[h2] = a13), p2[h2] = s13;
          }
          s12.splice(1, 0, p2), o11.splice(1, 0, m2), u2 = -1;
          let f2 = [];
          for (; ++u2 < s12.length; ) {
            let e14 = s12[u2], t14 = o11[u2];
            h2 = -1;
            let r13 = [];
            for (; ++h2 < c4; ) {
              let a13 = e14[h2] || "", s13 = "", o12 = "";
              if (false !== n12.alignDelimiters) {
                let e15 = l11[h2] - (t14[h2] || 0), n13 = i12[h2];
                114 === n13 ? s13 = " ".repeat(e15) : 99 === n13 ? e15 % 2 ? (s13 = " ".repeat(e15 / 2 + 0.5), o12 = " ".repeat(e15 / 2 - 0.5)) : o12 = s13 = " ".repeat(e15 / 2) : o12 = " ".repeat(e15);
              }
              false === n12.delimiterStart || h2 || r13.push("|"), false !== n12.padding && (false !== n12.alignDelimiters || "" !== a13) && (false !== n12.delimiterStart || h2) && r13.push(" "), false !== n12.alignDelimiters && r13.push(s13), r13.push(a13), false !== n12.alignDelimiters && r13.push(o12), false !== n12.padding && r13.push(" "), (false !== n12.delimiterEnd || h2 !== c4 - 1) && r13.push("|");
            }
            f2.push(false === n12.delimiterEnd ? r13.join("").replace(/ +$/, "") : r13.join(""));
          }
          return f2.join("\n");
        })(e12, { align: t12, alignDelimiters: r11, padding: n11, stringLength: a11 });
      }
      function l10(e12, t12, n12) {
        let r12 = e12.children, a12 = -1, i12 = [], o11 = t12.enter("tableRow");
        for (; ++a12 < r12.length; ) i12[a12] = s11(r12[a12], e12, t12, n12);
        return o11(), i12;
      }
    })(n10), { unsafe: [{ atBreak: true, character: "-", after: "[:|-]" }], handlers: { listItem: r7 } }] });
  }, {}], math: [aU, { singleDollarTextMath: false }], cjkFriendly: [function() {
    let e10 = this.data();
    (e10.micromarkExtensions || (e10.micromarkExtensions = [])).push({ text: { [nF.asterisk]: rc, [nF.underscore]: rc }, insideSpan: { null: [rc] } });
  }, {}], cjkFriendlyGfmStrikethrough: [function(e10) {
    let t10 = this.data();
    (t10.micromarkExtensions || (t10.micromarkExtensions = [])).push((function(e11) {
      let t11 = (e11 || {}).singleTilde, n10 = { name: "strikethrough", tokenize: function(e12, n11, r10) {
        let { now: a10, sliceSerialize: i10, previous: s10 } = this, o10 = rt(s10) ? rn(s10, a10(), i10) : s10, l10 = n5(o10), c4 = new rr(o10, a10(), i10), u2 = n8(l10, c4.value.bind(c4), o10), d2 = this.events, h2 = 0;
        return function(s11) {
          return (nF.tilde, o10 === nF.tilde && d2[d2.length - 1][1].type !== rl.characterEscape) ? r10(s11) : (e12.enter("strikethroughSequenceTemporary"), (function s12(l11) {
            let c5 = n5(o10);
            if (l11 === nF.tilde) return h2 > 1 ? r10(l11) : (e12.consume(l11), h2++, s12);
            if (h2 < 2 && !t11) return r10(l11);
            let d3 = e12.exit("strikethroughSequenceTemporary"), p2 = n5(re(l11) ? ra(l11, a10(), i10) : l11), m2 = n4(u2) || n9(u2), f2 = n4(p2) || n9(p2), E2 = n6(u2) || c5 === A.ivs;
            return d3._open = !f2 || p2 === nB.attentionSideAfter && (m2 || E2), d3._close = !m2 || c5 === nB.attentionSideAfter && (f2 || n6(p2)), n11(l11);
          })(s11));
        };
      }, resolveAll: function(e12, t12) {
        let n11 = -1;
        for (; ++n11 < e12.length; ) if ("enter" === e12[n11][0] && "strikethroughSequenceTemporary" === e12[n11][1].type && e12[n11][1]._close) {
          let r10 = n11;
          for (; r10--; ) if ("exit" === e12[r10][0] && "strikethroughSequenceTemporary" === e12[r10][1].type && e12[r10][1]._open && e12[n11][1].end.offset - e12[n11][1].start.offset == e12[r10][1].end.offset - e12[r10][1].start.offset) {
            e12[n11][1].type = "strikethroughSequence", e12[r10][1].type = "strikethroughSequence";
            let a10 = { type: "strikethrough", start: Object.assign({}, e12[r10][1].start), end: Object.assign({}, e12[n11][1].end) }, i10 = { type: "strikethroughText", start: Object.assign({}, e12[r10][1].end), end: Object.assign({}, e12[n11][1].start) }, s10 = [["enter", a10, t12], ["enter", e12[r10][1], t12], ["exit", e12[r10][1], t12], ["enter", i10, t12]], o10 = t12.parser.constructs.insideSpan.null;
            o10 && ri(s10, s10.length, 0, ro(o10, e12.slice(r10 + 1, n11), t12)), ri(s10, s10.length, 0, [["exit", i10, t12], ["enter", e12[n11][1], t12], ["exit", e12[n11][1], t12], ["exit", a10, t12]]), ri(e12, r10 - 1, n11 - r10 + 3, s10), n11 = r10 + s10.length - 2;
            break;
          }
        }
        for (n11 = -1; ++n11 < e12.length; ) "strikethroughSequenceTemporary" === e12[n11][1].type && (e12[n11][1].type = rl.data);
        return e12;
      } };
      return null == t11 && (t11 = true), { text: { [nF.tilde]: n10 }, insideSpan: { null: [n10] }, attentionMarkers: { null: [nF.tilde] } };
    })(e10));
  }, {}] }, cK = Object.values(cQ), c$ = Object.values(cX), cJ = (0, b.createContext)({ shikiTheme: ["github-light", "github-dark"], controls: true, isAnimating: false, mode: "streaming", mermaid: void 0 }), cZ = (0, b.memo)(({ content: e10, shouldParseIncompleteMarkdown: t10, ...n10 }) => {
    let r10 = (0, b.useMemo)(() => "string" == typeof e10 && t10 ? ik(e10.trim()) : e10, [e10, t10]);
    return (0, sB.jsx)(cw, { ...n10, children: r10 });
  }, (e10, t10) => {
    if (e10.content !== t10.content || e10.shouldParseIncompleteMarkdown !== t10.shouldParseIncompleteMarkdown || e10.index !== t10.index) return false;
    if (e10.components !== t10.components) {
      let n10 = Object.keys(e10.components || {}), r10 = Object.keys(t10.components || {});
      if (n10.length !== r10.length || n10.some((n11) => {
        var r11, a10;
        return (null == (r11 = e10.components) ? void 0 : r11[n11]) !== (null == (a10 = t10.components) ? void 0 : a10[n11]);
      })) return false;
    }
    return e10.rehypePlugins === t10.rehypePlugins && e10.remarkPlugins === t10.remarkPlugins;
  });
  cZ.displayName = "Block";
  var c1 = ["github-light", "github-dark"], c0 = (0, b.memo)(({ children: e10, mode: t10 = "streaming", parseIncompleteMarkdown: r10 = true, components: a10, rehypePlugins: i10 = cK, remarkPlugins: s10 = c$, className: o10, shikiTheme: l10 = c1, mermaid: c4, controls: u2 = true, isAnimating: d2 = false, BlockComponent: h2 = cZ, parseMarkdownIntoBlocksFn: p2 = cW, ...m2 }) => {
    let f2 = (0, b.useId)(), [E2, T2] = (0, b.useTransition)(), [g2, A2] = (0, b.useState)([]), _2 = (0, b.useMemo)(() => p2("string" == typeof e10 ? e10 : ""), [e10, p2]);
    (0, b.useEffect)(() => {
      "streaming" === t10 ? T2(() => {
        A2(_2);
      }) : A2(_2);
    }, [_2, t10]);
    let k2 = "streaming" === t10 ? g2 : _2, N2 = (0, b.useMemo)(() => k2.map((e11, t11) => `${f2}-${t11}`), [k2.length, f2]), C2 = (0, b.useMemo)(() => ({ shikiTheme: l10, controls: u2, isAnimating: d2, mode: t10, mermaid: c4 }), [l10, u2, d2, t10, c4]), S2 = (0, b.useMemo)(() => ({ ...cO, ...a10 }), [a10]);
    return (0, b.useEffect)(() => {
      if (!(Array.isArray(i10) && i10.some((e11) => Array.isArray(e11) ? e11[0] === ep : e11 === ep))) return;
      let t11 = false;
      if (Array.isArray(s10)) {
        let e11 = s10.find((e12) => Array.isArray(e12) ? e12[0] === aU : e12 === aU);
        e11 && Array.isArray(e11) && e11[1] && (t11 = true === e11[1].singleDollarTextMath);
      }
      let r11 = "string" == typeof e10 ? e10 : "", a11 = r11.includes("$$"), o11 = t11 && (/[^$]\$[^$]/.test(r11) || /^\$[^$]/.test(r11) || /[^$]\$$/.test(r11));
      (a11 || o11) && Promise.resolve().then(n.t.bind(n, 79175, 19));
    }, [i10, s10, e10]), "static" === t10 ? (0, sB.jsx)(cJ.Provider, { value: C2, children: (0, sB.jsx)("div", { className: lH("space-y-4 whitespace-normal", o10), children: (0, sB.jsx)(cw, { components: S2, rehypePlugins: i10, remarkPlugins: s10, ...m2, children: e10 }) }) }) : (0, sB.jsx)(cJ.Provider, { value: C2, children: (0, sB.jsx)("div", { className: lH("space-y-4 whitespace-normal", o10), children: k2.map((e11, t11) => (0, sB.jsx)(h2, { components: S2, content: e11, index: t11, rehypePlugins: i10, remarkPlugins: s10, shouldParseIncompleteMarkdown: r10, ...m2 }, N2[t11])) }) });
  }, (e10, t10) => e10.children === t10.children && e10.shikiTheme === t10.shikiTheme && e10.isAnimating === t10.isAnimating && e10.mode === t10.mode);
  c0.displayName = "Streamdown";
  var c2 = ({ children: e10, className: t10, minZoom: n10 = 0.5, maxZoom: r10 = 3, zoomStep: a10 = 0.1, showControls: i10 = true, initialZoom: s10 = 1, fullscreen: o10 = false }) => {
    let l10 = (0, b.useRef)(null), c4 = (0, b.useRef)(null), [u2, d2] = (0, b.useState)(s10), [h2, p2] = (0, b.useState)({ x: 0, y: 0 }), [m2, f2] = (0, b.useState)(false), [E2, T2] = (0, b.useState)({ x: 0, y: 0 }), [g2, A2] = (0, b.useState)({ x: 0, y: 0 }), _2 = (0, b.useCallback)((e11) => {
      d2((t11) => Math.max(n10, Math.min(r10, t11 + e11)));
    }, [n10, r10]), k2 = (0, b.useCallback)(() => {
      _2(a10);
    }, [_2, a10]), N2 = (0, b.useCallback)(() => {
      _2(-a10);
    }, [_2, a10]), C2 = (0, b.useCallback)(() => {
      d2(s10), p2({ x: 0, y: 0 });
    }, [s10]), S2 = (0, b.useCallback)((e11) => {
      e11.preventDefault(), _2(e11.deltaY > 0 ? -a10 : a10);
    }, [_2, a10]), I2 = (0, b.useCallback)((e11) => {
      if (0 !== e11.button || false === e11.isPrimary) return;
      f2(true), T2({ x: e11.clientX, y: e11.clientY }), A2(h2);
      let t11 = e11.currentTarget;
      t11 instanceof HTMLElement && t11.setPointerCapture(e11.pointerId);
    }, [h2]), y2 = (0, b.useCallback)((e11) => {
      if (!m2) return;
      e11.preventDefault();
      let t11 = e11.clientX - E2.x, n11 = e11.clientY - E2.y;
      p2({ x: g2.x + t11, y: g2.y + n11 });
    }, [m2, E2, g2]), D2 = (0, b.useCallback)((e11) => {
      f2(false);
      let t11 = e11.currentTarget;
      t11 instanceof HTMLElement && t11.releasePointerCapture(e11.pointerId);
    }, []);
    return (0, b.useEffect)(() => {
      let e11 = l10.current;
      if (e11) return e11.addEventListener("wheel", S2, { passive: false }), () => {
        e11.removeEventListener("wheel", S2);
      };
    }, [S2]), (0, b.useEffect)(() => {
      let e11 = c4.current;
      if (e11 && m2) return document.body.style.userSelect = "none", e11.addEventListener("pointermove", y2, { passive: false }), e11.addEventListener("pointerup", D2), e11.addEventListener("pointercancel", D2), () => {
        document.body.style.userSelect = "", e11.removeEventListener("pointermove", y2), e11.removeEventListener("pointerup", D2), e11.removeEventListener("pointercancel", D2);
      };
    }, [m2, y2, D2]), (0, sB.jsxs)("div", { className: lH("relative", o10 ? "h-full w-full" : "w-full", t10), ref: l10, style: { cursor: m2 ? "grabbing" : "grab" }, children: [i10 && (0, sB.jsxs)("div", { className: lH("absolute z-10 flex flex-col gap-1 rounded-md border border-border bg-background/90 p-1 shadow-sm backdrop-blur-sm", o10 ? "bottom-4 left-4" : "bottom-2 left-2"), children: [(0, sB.jsx)("button", { className: "flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", disabled: u2 >= r10, onClick: k2, title: "Zoom in", type: "button", children: (0, sB.jsx)(iF, { size: 16 }) }), (0, sB.jsx)("button", { className: "flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50", disabled: u2 <= n10, onClick: N2, title: "Zoom out", type: "button", children: (0, sB.jsx)(iB, { size: 16 }) }), (0, sB.jsx)("button", { className: "flex items-center justify-center rounded p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", onClick: C2, title: "Reset zoom and pan", type: "button", children: (0, sB.jsx)(iH, { size: 16 }) })] }), (0, sB.jsx)("div", { className: lH("origin-center transition-transform duration-150 ease-out", o10 && "flex w-full items-center justify-center"), onPointerDown: I2, ref: c4, role: "application", style: { transform: `translate(${h2.x}px, ${h2.y}px) scale(${u2})`, transformOrigin: "center center", touchAction: "none", willChange: "transform" }, children: e10 })] });
  }, c3 = ({ chart: e10, className: t10, config: n10, fullscreen: r10 = false, showControls: a10 = true }) => {
    let [i10, s10] = (0, b.useState)(null), [o10, l10] = (0, b.useState)(true), [c4, u2] = (0, b.useState)(""), [d2, h2] = (0, b.useState)(""), [p2, m2] = (0, b.useState)(0), { mermaid: f2 } = (0, b.useContext)(cJ), E2 = null == f2 ? void 0 : f2.errorComponent;
    return ((0, b.useEffect)(() => {
      (async () => {
        try {
          s10(null), l10(true);
          let t11 = await lQ(n10), r11 = e10.split("").reduce((e11, t12) => (e11 << 5) - e11 + t12.charCodeAt(0) | 0, 0), a11 = `mermaid-${Math.abs(r11)}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`, { svg: i11 } = await t11.render(a11, e10);
          u2(i11), h2(i11);
        } catch (e11) {
          d2 || c4 || s10(e11 instanceof Error ? e11.message : "Failed to render Mermaid chart");
        } finally {
          l10(false);
        }
      })();
    }, [e10, n10, p2]), !o10 || c4 || d2) ? !i10 || c4 || d2 ? (0, sB.jsx)(c2, { className: lH(r10 ? "h-full w-full overflow-hidden" : "my-4 overflow-hidden", t10), fullscreen: r10, maxZoom: 3, minZoom: 0.5, showControls: a10, zoomStep: 0.1, children: (0, sB.jsx)("div", { "aria-label": "Mermaid chart", className: lH("flex justify-center", r10 && "h-full w-full items-center"), dangerouslySetInnerHTML: { __html: c4 || d2 }, role: "img" }) }) : E2 ? (0, sB.jsx)(E2, { chart: e10, error: i10, retry: () => m2((e11) => e11 + 1) }) : (0, sB.jsxs)("div", { className: lH("rounded-lg border border-red-200 bg-red-50 p-4", t10), children: [(0, sB.jsxs)("p", { className: "font-mono text-red-700 text-sm", children: ["Mermaid Error: ", i10] }), (0, sB.jsxs)("details", { className: "mt-2", children: [(0, sB.jsx)("summary", { className: "cursor-pointer text-red-600 text-xs", children: "Show Code" }), (0, sB.jsx)("pre", { className: "mt-2 overflow-x-auto rounded bg-red-100 p-2 text-red-800 text-xs", children: e10 })] })] }) : (0, sB.jsx)("div", { className: lH("my-4 flex justify-center p-4", t10), children: (0, sB.jsxs)("div", { className: "flex items-center space-x-2 text-muted-foreground", children: [(0, sB.jsx)("div", { className: "h-4 w-4 animate-spin rounded-full border-current border-b-2" }), (0, sB.jsx)("span", { className: "text-sm", children: "Loading diagram..." })] }) });
  };
}, 67047: (e, t, n) => {
  "use strict";
  function r(e2, t2) {
    let n2 = String(e2);
    if ("string" != typeof t2) throw TypeError("Expected character");
    let r2 = 0, a = n2.indexOf(t2);
    for (; -1 !== a; ) r2++, a = n2.indexOf(t2, a + t2.length);
    return r2;
  }
  n.d(t, { D: () => r });
}, 67498: (e, t, n) => {
  "use strict";
  n.r(t), n.d(t, { Block: () => r.h, Streamdown: () => r.i, StreamdownContext: () => r.g, defaultRehypePlugins: () => r.e, defaultRemarkPlugins: () => r.f, parseMarkdownIntoBlocks: () => r.d });
  var r = n(65876);
}, 67832: function(e, t, n) {
  "use strict";
  var r = this && this.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(t, "__esModule", { value: true });
  var a = r(n(73747));
  t.default = function(e2, t2) {
    var n2 = null;
    if (!e2 || "string" != typeof e2) return n2;
    var r2 = (0, a.default)(e2), i = "function" == typeof t2;
    return r2.forEach(function(e3) {
      if ("declaration" === e3.type) {
        var r3 = e3.property, a2 = e3.value;
        i ? t2(r3, a2, e3) : a2 && ((n2 = n2 || {})[r3] = a2);
      }
    }), n2;
  };
}, 73747: (e) => {
  var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g, n = /\n/g, r = /^\s*/, a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/, i = /^:\s*/, s = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/, o = /^[;\s]*/, l = /^\s+|\s+$/g;
  function c(e2) {
    return e2 ? e2.replace(l, "") : "";
  }
  e.exports = function(e2, l2) {
    if ("string" != typeof e2) throw TypeError("First argument must be a string");
    if (!e2) return [];
    l2 = l2 || {};
    var u = 1, d = 1;
    function h(e3) {
      var t2 = e3.match(n);
      t2 && (u += t2.length);
      var r2 = e3.lastIndexOf("\n");
      d = ~r2 ? e3.length - r2 : d + e3.length;
    }
    function p() {
      var e3 = { line: u, column: d };
      return function(t2) {
        return t2.position = new m(e3), T(r), t2;
      };
    }
    function m(e3) {
      this.start = e3, this.end = { line: u, column: d }, this.source = l2.source;
    }
    m.prototype.content = e2;
    var f = [];
    function E(t2) {
      var n2 = Error(l2.source + ":" + u + ":" + d + ": " + t2);
      if (n2.reason = t2, n2.filename = l2.source, n2.line = u, n2.column = d, n2.source = e2, l2.silent) f.push(n2);
      else throw n2;
    }
    function T(t2) {
      var n2 = t2.exec(e2);
      if (n2) {
        var r2 = n2[0];
        return h(r2), e2 = e2.slice(r2.length), n2;
      }
    }
    function g(e3) {
      var t2;
      for (e3 = e3 || []; t2 = A(); ) false !== t2 && e3.push(t2);
      return e3;
    }
    function A() {
      var t2 = p();
      if ("/" == e2.charAt(0) && "*" == e2.charAt(1)) {
        for (var n2 = 2; "" != e2.charAt(n2) && ("*" != e2.charAt(n2) || "/" != e2.charAt(n2 + 1)); ) ++n2;
        if (n2 += 2, "" === e2.charAt(n2 - 1)) return E("End of comment missing");
        var r2 = e2.slice(2, n2 - 2);
        return d += 2, h(r2), e2 = e2.slice(n2), d += 2, t2({ type: "comment", comment: r2 });
      }
    }
    T(r);
    var _, b = [];
    for (g(b); _ = (function() {
      var e3 = p(), n2 = T(a);
      if (n2) {
        if (A(), !T(i)) return E("property missing ':'");
        var r2 = T(s), l3 = e3({ type: "declaration", property: c(n2[0].replace(t, "")), value: r2 ? c(r2[0].replace(t, "")) : "" });
        return T(o), l3;
      }
    })(); ) false !== _ && (b.push(_), g(b));
    return b;
  };
}, 90181: (e, t, n) => {
  "use strict";
  n.d(t, { R: () => r });
  class r {
    constructor(e2, t2) {
      this.attribute = t2, this.property = e2;
    }
  }
  r.prototype.attribute = "", r.prototype.booleanish = false, r.prototype.boolean = false, r.prototype.commaOrSpaceSeparated = false, r.prototype.commaSeparated = false, r.prototype.defined = false, r.prototype.mustUseProperty = false, r.prototype.number = false, r.prototype.overloadedBoolean = false, r.prototype.property = "", r.prototype.spaceSeparated = false, r.prototype.space = void 0;
}, 92232: (e, t, n) => {
  "use strict";
  n.d(t, { A: () => a });
  let r = {}.hasOwnProperty;
  function a(e2, t2) {
    let n2 = t2 || {};
    function a2(t3, ...n3) {
      let i = a2.invalid, s = a2.handlers;
      if (t3 && r.call(t3, e2)) {
        let n4 = String(t3[e2]);
        i = r.call(s, n4) ? s[n4] : a2.unknown;
      }
      if (i) return i.call(this, t3, ...n3);
    }
    return a2.handlers = n2.handlers || {}, a2.invalid = n2.invalid, a2.unknown = n2.unknown, a2;
  }
}, 97215: (e, t, n) => {
  "use strict";
  function r(e2) {
    return e2.toLowerCase();
  }
  n.d(t, { S: () => r });
}, 99383: (e, t, n) => {
  "use strict";
  n.d(t, { b: () => r });
  let r = ["area", "base", "basefont", "bgsound", "br", "col", "command", "embed", "frame", "hr", "image", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"];
} }]);
