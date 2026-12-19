;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "08d3acda-2d09-8842-1d4f-b1aee7821fe4");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 857051, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(218154), r = e.i(724836), s = e.i(216912), n = e.i(358003);
  function o(e2) {
    return (0, r.b)(e2, (e3) => "auto" === e3 ? "auto" : `span ${e3}/span ${e3}`);
  }
  let a = (0, s.f)(function(e2, r2) {
    let { area: s2, colSpan: a2, colStart: l, colEnd: u, rowEnd: h, rowSpan: p, rowStart: d, ...c } = e2, f = (0, i.f)({ gridArea: s2, gridColumn: o(a2), gridRow: o(p), gridColumnStart: l, gridColumnEnd: u, gridRowStart: d, gridRowEnd: h });
    return (0, t.jsx)(n.f.div, { ref: r2, __css: f, ...c });
  });
  a.displayName = "GridItem", e.s(["f", 0, a]);
}, 96095, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(191788), r = e.i(66539), s = e.i(66657), n = e.i(470645), o = e.i(707065), a = e.i(530521), l = e.i(358003), u = e.i(216912), h = e.i(244180);
  let p = (0, l.f)("div", { baseStyle: { boxShadow: "none", backgroundClip: "padding-box", cursor: "default", color: "transparent", pointerEvents: "none", userSelect: "none", "&::before, &::after, *": { visibility: "hidden" } } }), d = (0, r.T)("skeleton-start-color"), c = (0, r.T)("skeleton-end-color"), f = (0, o.q)({ from: { opacity: 0 }, to: { opacity: 1 } }), m = (0, o.q)({ from: { borderColor: d.reference, background: d.reference }, to: { borderColor: c.reference, background: c.reference } }), g = (0, u.f)((e2, r2) => {
    let o2, u2, g2 = { ...e2, fadeDuration: "number" == typeof e2.fadeDuration ? e2.fadeDuration : 0.4, speed: "number" == typeof e2.speed ? e2.speed : 0.8 }, y = (0, h.y)("Skeleton", g2), b = (o2 = (0, i.useRef)(true), (0, i.useEffect)(() => {
      o2.current = false;
    }, []), o2.current), { startColor: v = "", endColor: w = "", isLoaded: _, fadeDuration: k, speed: S, className: P, fitContent: O, animation: C, ...E } = (0, s.f)(g2), [A, x] = (0, a.s)("colors", [v, w]), T = (u2 = (0, i.useRef)(void 0), (0, i.useEffect)(() => {
      u2.current = _;
    }, [_]), u2.current), F = (0, n.f)("chakra-skeleton", P), R = { ...A && { [d.variable]: A }, ...x && { [c.variable]: x } };
    if (_) {
      let e3 = b || T ? "none" : `${f} ${k}s`;
      return (0, t.jsx)(l.f.div, { ref: r2, className: F, __css: { animation: e3 }, ...E });
    }
    return (0, t.jsx)(p, { ref: r2, className: F, ...E, __css: { width: O ? "fit-content" : void 0, ...y, ...R, _dark: { ...y._dark, ...R }, animation: C || `${S}s linear infinite alternate ${m}` } });
  });
  g.displayName = "Skeleton", e.s(["f", 0, g], 96095);
}, 296285, (e, t, i) => {
  t.exports = function(e2) {
    if ("number" != typeof e2 || isNaN(e2)) throw TypeError(`Expected a number, got ${typeof e2}`);
    let t2 = e2 < 0, i2 = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    if (t2 && (e2 = -e2), e2 < 1) return `${(t2 ? "-" : "") + e2} B`;
    let r = Math.min(Math.floor(Math.log(e2) / Math.log(1024)), i2.length - 1);
    e2 = Number(e2 / Math.pow(1024, r));
    let s = i2[r];
    return e2 >= 10 || e2 % 1 == 0 ? `${(t2 ? "-" : "") + e2.toFixed(0)} ${s}` : `${(t2 ? "-" : "") + e2.toFixed(1)} ${s}`;
  };
}, 438078, 723975, 677457, 111756, 145876, 655929, 143542, 214190, 972783, 131736, 528320, (e) => {
  "use strict";
  let t, i, r, s, n, o, a, l, u;
  function h(e10, t10) {
    return Object.prototype.hasOwnProperty.call(e10, t10);
  }
  function p(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var d, c, f = 0;
  function m(e10, t10) {
    let i10 = /\$/g, r10 = [e10];
    if (null == t10) return r10;
    for (let e11 of Object.keys(t10)) if ("_" !== e11) {
      let s10 = t10[e11];
      "string" == typeof s10 && (s10 = i10[Symbol.replace](s10, "$$$$")), r10 = (function(e12, t11, i11) {
        let r11 = [];
        return e12.forEach((e13) => "string" != typeof e13 ? r11.push(e13) : t11[Symbol.split](e13).forEach((e14, t12, s11) => {
          "" !== e14 && r11.push(e14), t12 < s11.length - 1 && r11.push(i11);
        })), r11;
      })(r10, RegExp(`%\\{${e11}\\}`, "g"), s10);
    }
    return r10;
  }
  var g = "__private_" + f++ + "_apply";
  class y {
    constructor(e10) {
      Object.defineProperty(this, g, { value: b }), this.locale = { strings: {}, pluralize: (e11) => +(1 !== e11) }, Array.isArray(e10) ? e10.forEach(p(this, g)[g], this) : p(this, g)[g](e10);
    }
    translate(e10, t10) {
      return this.translateArray(e10, t10).join("");
    }
    translateArray(e10, t10) {
      if (!h(this.locale.strings, e10)) throw Error(`missing string: ${e10}`);
      let i10 = this.locale.strings[e10];
      if ("object" == typeof i10) {
        if (t10 && void 0 !== t10.smart_count) return m(i10[this.locale.pluralize(t10.smart_count)], t10);
        throw Error("Attempted to use a string with plural forms, but no value was given for %{smart_count}");
      }
      return m(i10, t10);
    }
  }
  function b(e10) {
    if (!(null != e10 && e10.strings)) return;
    let t10 = this.locale;
    this.locale = { ...t10, strings: { ...t10.strings, ...e10.strings } }, this.locale.pluralize = e10.pluralize || t10.pluralize;
  }
  var v = e.i(102844), w = e.i(56018);
  function _(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var k = 0;
  function S(e10) {
    return "__private_" + k++ + "_" + e10;
  }
  var P = S("callbacks"), O = S("publish");
  class C {
    constructor() {
      Object.defineProperty(this, O, { value: E }), Object.defineProperty(this, P, { writable: true, value: /* @__PURE__ */ new Set() }), this.state = {};
    }
    getState() {
      return this.state;
    }
    setState(e10) {
      let t10 = { ...this.state }, i10 = { ...this.state, ...e10 };
      this.state = i10, _(this, O)[O](t10, i10, e10);
    }
    subscribe(e10) {
      return _(this, P)[P].add(e10), () => {
        _(this, P)[P].delete(e10);
      };
    }
  }
  function E() {
    for (var e10 = arguments.length, t10 = Array(e10), i10 = 0; i10 < e10; i10++) t10[i10] = arguments[i10];
    _(this, P)[P].forEach((e11) => {
      e11(...t10);
    });
  }
  function A(e10) {
    let t10 = e10.lastIndexOf(".");
    return -1 === t10 || t10 === e10.length - 1 ? { name: e10, extension: void 0 } : { name: e10.slice(0, t10), extension: e10.slice(t10 + 1) };
  }
  C.VERSION = "3.0.2";
  let x = { md: "text/markdown", markdown: "text/markdown", mp4: "video/mp4", mp3: "audio/mp3", svg: "image/svg+xml", jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", heic: "image/heic", heif: "image/heif", yaml: "text/yaml", yml: "text/yaml", csv: "text/csv", tsv: "text/tab-separated-values", tab: "text/tab-separated-values", avi: "video/x-msvideo", mks: "video/x-matroska", mkv: "video/x-matroska", mov: "video/quicktime", dicom: "application/dicom", doc: "application/msword", docm: "application/vnd.ms-word.document.macroenabled.12", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", dot: "application/msword", dotm: "application/vnd.ms-word.template.macroenabled.12", dotx: "application/vnd.openxmlformats-officedocument.wordprocessingml.template", xla: "application/vnd.ms-excel", xlam: "application/vnd.ms-excel.addin.macroenabled.12", xlc: "application/vnd.ms-excel", xlf: "application/x-xliff+xml", xlm: "application/vnd.ms-excel", xls: "application/vnd.ms-excel", xlsb: "application/vnd.ms-excel.sheet.binary.macroenabled.12", xlsm: "application/vnd.ms-excel.sheet.macroenabled.12", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", xlt: "application/vnd.ms-excel", xltm: "application/vnd.ms-excel.template.macroenabled.12", xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template", xlw: "application/vnd.ms-excel", txt: "text/plain", text: "text/plain", conf: "text/plain", log: "text/plain", pdf: "application/pdf", zip: "application/zip", "7z": "application/x-7z-compressed", rar: "application/x-rar-compressed", tar: "application/x-tar", gz: "application/gzip", dmg: "application/x-apple-diskimage" };
  function T(e10) {
    let t10 = "";
    return e10.replace(/[^A-Z0-9]/ig, (e11) => (t10 += `-${e11.charCodeAt(0).toString(32)}`, "/")) + t10;
  }
  function F(e10) {
    return e10 < 10 ? `0${e10}` : e10.toString();
  }
  function R() {
    let e10 = /* @__PURE__ */ new Date(), t10 = F(e10.getHours()), i10 = F(e10.getMinutes()), r10 = F(e10.getSeconds());
    return `${t10}:${i10}:${r10}`;
  }
  e.s(["f", 0, x], 723975);
  let U = { debug: () => {
  }, warn: () => {
  }, error: function() {
    for (var e10 = arguments.length, t10 = Array(e10), i10 = 0; i10 < e10; i10++) t10[i10] = arguments[i10];
    return console.error(`[Uppy] [${R()}]`, ...t10);
  } }, D = { debug: function() {
    for (var e10 = arguments.length, t10 = Array(e10), i10 = 0; i10 < e10; i10++) t10[i10] = arguments[i10];
    return console.debug(`[Uppy] [${R()}]`, ...t10);
  }, warn: function() {
    for (var e10 = arguments.length, t10 = Array(e10), i10 = 0; i10 < e10; i10++) t10[i10] = arguments[i10];
    return console.warn(`[Uppy] [${R()}]`, ...t10);
  }, error: function() {
    for (var e10 = arguments.length, t10 = Array(e10), i10 = 0; i10 < e10; i10++) t10[i10] = arguments[i10];
    return console.error(`[Uppy] [${R()}]`, ...t10);
  } };
  var N = e.i(296285), I = e.i(566378);
  let j = { maxFileSize: null, minFileSize: null, maxTotalFileSize: null, maxNumberOfFiles: null, minNumberOfFiles: null, allowedFileTypes: null, requiredMetaFields: [] };
  class L extends Error {
    constructor() {
      super(...arguments), this.isRestriction = true;
    }
  }
  class B {
    constructor(e10, t10) {
      this.i18n = t10, this.getOpts = () => {
        let t11 = e10();
        if (null != t11.restrictions.allowedFileTypes && !Array.isArray(t11.restrictions.allowedFileTypes)) throw TypeError("`restrictions.allowedFileTypes` must be an array");
        return t11;
      };
    }
    validate(e10, t10) {
      let { maxFileSize: i10, minFileSize: r10, maxTotalFileSize: s10, maxNumberOfFiles: n2, allowedFileTypes: o2 } = this.getOpts().restrictions;
      if (n2 && t10.filter((e11) => !e11.isGhost).length + 1 > n2) throw new L(`${this.i18n("youCanOnlyUploadX", { smart_count: n2 })}`);
      if (o2 && !o2.some((t11) => t11.includes("/") ? !!e10.type && (0, I.default)(e10.type.replace(/;.*?$/, ""), t11) : "." === t11[0] && !!e10.extension && e10.extension.toLowerCase() === t11.slice(1).toLowerCase())) {
        let e11 = o2.join(", ");
        throw new L(this.i18n("youCanOnlyUploadFileTypes", { types: e11 }));
      }
      if (s10 && null != e10.size && t10.reduce((e11, t11) => e11 + t11.size, e10.size) > s10) throw new L(this.i18n("exceedsSize", { size: (0, N.default)(s10), file: e10.name }));
      if (i10 && null != e10.size && e10.size > i10) throw new L(this.i18n("exceedsSize", { size: (0, N.default)(i10), file: e10.name }));
      if (r10 && null != e10.size && e10.size < r10) throw new L(this.i18n("inferiorSize", { size: (0, N.default)(r10) }));
    }
    validateMinNumberOfFiles(e10) {
      let { minNumberOfFiles: t10 } = this.getOpts().restrictions;
      if (Object.keys(e10).length < t10) throw new L(this.i18n("youHaveToAtLeastSelectX", { smart_count: t10 }));
    }
    getMissingRequiredMetaFields(e10) {
      let t10 = new L(this.i18n("missingRequiredMetaFieldOnFile", { fileName: e10.name })), { requiredMetaFields: i10 } = this.getOpts().restrictions, r10 = [];
      for (let t11 of i10) Object.hasOwn(e10.meta, t11) && "" !== e10.meta[t11] || r10.push(t11);
      return { missingFields: r10, error: t10 };
    }
  }
  let M = { strings: { addBulkFilesFailed: { 0: "Failed to add %{smart_count} file due to an internal error", 1: "Failed to add %{smart_count} files due to internal errors" }, youCanOnlyUploadX: { 0: "You can only upload %{smart_count} file", 1: "You can only upload %{smart_count} files" }, youHaveToAtLeastSelectX: { 0: "You have to select at least %{smart_count} file", 1: "You have to select at least %{smart_count} files" }, exceedsSize: "%{file} exceeds maximum allowed size of %{size}", missingRequiredMetaField: "Missing required meta fields", missingRequiredMetaFieldOnFile: "Missing required meta fields in %{fileName}", inferiorSize: "This file is smaller than the allowed size of %{size}", youCanOnlyUploadFileTypes: "You can only upload: %{types}", noMoreFilesAllowed: "Cannot add more files", noDuplicates: "Cannot add the duplicate file '%{fileName}', it already exists", companionError: "Connection with Companion failed", authAborted: "Authentication aborted", companionUnauthorizeHint: "To unauthorize to your %{provider} account, please go to %{url}", failedToUpload: "Failed to upload %{file}", noInternetConnection: "No Internet connection", connectedToInternet: "Connected to the Internet", noFilesFound: "You have no files or folders here", selectX: { 0: "Select %{smart_count}", 1: "Select %{smart_count}" }, allFilesFromFolderNamed: "All files from folder %{name}", openFolderNamed: "Open folder %{name}", cancel: "Cancel", logOut: "Log out", filter: "Filter", resetFilter: "Reset filter", loading: "Loading...", authenticateWithTitle: "Please authenticate with %{pluginName} to select files", authenticateWith: "Connect to %{pluginName}", signInWithGoogle: "Sign in with Google", searchImages: "Search for images", enterTextToSearch: "Enter text to search for images", search: "Search", emptyFolderAdded: "No files were added from empty folder", folderAlreadyAdded: 'The folder "%{folder}" was already added', folderAdded: { 0: "Added %{smart_count} file from %{folder}", 1: "Added %{smart_count} files from %{folder}" } } };
  function z(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var q = 0;
  function $(e10) {
    return "__private_" + q++ + "_" + e10;
  }
  var H = $("plugins"), V = $("restricter"), W = $("storeUnsubscribe"), X = $("emitter"), G = $("preProcessors"), K = $("uploaders"), Y = $("postProcessors"), Q = $("informAndEmit"), J = $("checkRequiredMetaFieldsOnFile"), Z = $("checkRequiredMetaFields"), ee = $("assertNewUploadAllowed"), et = $("checkAndCreateFileStateObject"), ei = $("startIfAutoProceed"), er = $("addListeners"), es = $("updateOnlineStatus"), en = $("createUpload"), eo = $("getUpload"), ea = $("removeUpload"), el = $("runUpload");
  t = /* @__PURE__ */ Symbol.for("uppy test: getPlugins"), i = /* @__PURE__ */ Symbol.for("uppy test: createUpload");
  class eu {
    constructor(e10) {
      Object.defineProperty(this, el, { value: ew }), Object.defineProperty(this, ea, { value: ev }), Object.defineProperty(this, eo, { value: eb }), Object.defineProperty(this, en, { value: ey }), Object.defineProperty(this, er, { value: eg }), Object.defineProperty(this, ei, { value: em }), Object.defineProperty(this, et, { value: ef }), Object.defineProperty(this, ee, { value: ec }), Object.defineProperty(this, Z, { value: ed }), Object.defineProperty(this, J, { value: ep }), Object.defineProperty(this, Q, { value: eh }), Object.defineProperty(this, H, { writable: true, value: /* @__PURE__ */ Object.create(null) }), Object.defineProperty(this, V, { writable: true, value: void 0 }), Object.defineProperty(this, W, { writable: true, value: void 0 }), Object.defineProperty(this, X, { writable: true, value: (0, v.default)() }), Object.defineProperty(this, G, { writable: true, value: /* @__PURE__ */ new Set() }), Object.defineProperty(this, K, { writable: true, value: /* @__PURE__ */ new Set() }), Object.defineProperty(this, Y, { writable: true, value: /* @__PURE__ */ new Set() }), Object.defineProperty(this, es, { writable: true, value: this.updateOnlineStatus.bind(this) }), this.defaultLocale = M;
      let t10 = { id: "uppy", autoProceed: false, allowMultipleUploadBatches: true, debug: false, restrictions: j, meta: {}, onBeforeFileAdded: (e11) => e11, onBeforeUpload: (e11) => e11, store: new C(), logger: U, infoTimeout: 5e3 };
      this.opts = { ...t10, ...e10, restrictions: { ...t10.restrictions, ...e10 && e10.restrictions } }, e10 && e10.logger && e10.debug ? this.log("You are using a custom `logger`, but also set `debug: true`, which uses built-in logger to output logs to console. Ignoring `debug: true` and using your custom `logger`.", "warning") : e10 && e10.debug && (this.opts.logger = D), this.log(`Using Core v${this.constructor.VERSION}`), this.i18nInit(), this.calculateProgress = (0, w.default)(this.calculateProgress.bind(this), 500, { leading: true, trailing: true }), this.store = this.opts.store, this.setState({ plugins: {}, files: {}, currentUploads: {}, allowNewUpload: true, capabilities: { uploadProgress: (function(e11) {
        if (null == e11 && "u" > typeof navigator && (e11 = navigator.userAgent), !e11) return true;
        let t11 = /Edge\/(\d+\.\d+)/.exec(e11);
        if (!t11) return true;
        let [i10, r10] = t11[1].split(".");
        return i10 = parseInt(i10, 10), r10 = parseInt(r10, 10), !!(i10 < 15) || 15 === i10 && !!(r10 < 15063) || !!(i10 > 18) || 18 === i10 && !!(r10 >= 18218);
      })(), individualCancellation: true, resumableUploads: false }, totalProgress: 0, meta: { ...this.opts.meta }, info: [], recoveredState: null }), z(this, V)[V] = new B(() => this.opts, this.i18n), z(this, W)[W] = this.store.subscribe((e11, t11, i10) => {
        this.emit("state-update", e11, t11, i10), this.updateAll(t11);
      }), this.opts.debug && "u" > typeof window && (window[this.opts.id] = this), z(this, er)[er]();
    }
    emit(e10) {
      for (var t10 = arguments.length, i10 = Array(t10 > 1 ? t10 - 1 : 0), r10 = 1; r10 < t10; r10++) i10[r10 - 1] = arguments[r10];
      z(this, X)[X].emit(e10, ...i10);
    }
    on(e10, t10) {
      return z(this, X)[X].on(e10, t10), this;
    }
    once(e10, t10) {
      return z(this, X)[X].once(e10, t10), this;
    }
    off(e10, t10) {
      return z(this, X)[X].off(e10, t10), this;
    }
    updateAll(e10) {
      this.iteratePlugins((t10) => {
        t10.update(e10);
      });
    }
    setState(e10) {
      this.store.setState(e10);
    }
    getState() {
      return this.store.getState();
    }
    setFileState(e10, t10) {
      if (!this.getState().files[e10]) throw Error(`Can\u2019t set state for ${e10} (the file could have been removed)`);
      this.setState({ files: { ...this.getState().files, [e10]: { ...this.getState().files[e10], ...t10 } } });
    }
    i18nInit() {
      let e10 = new y([this.defaultLocale, this.opts.locale]);
      this.i18n = e10.translate.bind(e10), this.i18nArray = e10.translateArray.bind(e10), this.locale = e10.locale;
    }
    setOptions(e10) {
      this.opts = { ...this.opts, ...e10, restrictions: { ...this.opts.restrictions, ...e10 && e10.restrictions } }, e10.meta && this.setMeta(e10.meta), this.i18nInit(), e10.locale && this.iteratePlugins((e11) => {
        e11.setOptions();
      }), this.setState();
    }
    resetProgress() {
      let e10 = { percentage: 0, bytesUploaded: 0, uploadComplete: false, uploadStarted: null }, t10 = { ...this.getState().files }, i10 = {};
      Object.keys(t10).forEach((r10) => {
        let s10 = { ...t10[r10] };
        s10.progress = { ...s10.progress, ...e10 }, i10[r10] = s10;
      }), this.setState({ files: i10, totalProgress: 0 }), this.emit("reset-progress");
    }
    addPreProcessor(e10) {
      z(this, G)[G].add(e10);
    }
    removePreProcessor(e10) {
      return z(this, G)[G].delete(e10);
    }
    addPostProcessor(e10) {
      z(this, Y)[Y].add(e10);
    }
    removePostProcessor(e10) {
      return z(this, Y)[Y].delete(e10);
    }
    addUploader(e10) {
      z(this, K)[K].add(e10);
    }
    removeUploader(e10) {
      return z(this, K)[K].delete(e10);
    }
    setMeta(e10) {
      let t10 = { ...this.getState().meta, ...e10 }, i10 = { ...this.getState().files };
      Object.keys(i10).forEach((t11) => {
        i10[t11] = { ...i10[t11], meta: { ...i10[t11].meta, ...e10 } };
      }), this.log("Adding metadata:"), this.log(e10), this.setState({ meta: t10, files: i10 });
    }
    setFileMeta(e10, t10) {
      let i10 = { ...this.getState().files };
      if (!i10[e10]) return void this.log("Was trying to set metadata for a file that has been removed: ", e10);
      let r10 = { ...i10[e10].meta, ...t10 };
      i10[e10] = { ...i10[e10], meta: r10 }, this.setState({ files: i10 });
    }
    getFile(e10) {
      return this.getState().files[e10];
    }
    getFiles() {
      let { files: e10 } = this.getState();
      return Object.values(e10);
    }
    getObjectOfFilesPerState() {
      let { files: e10, totalProgress: t10, error: i10 } = this.getState(), r10 = Object.values(e10), s10 = r10.filter((e11) => {
        let { progress: t11 } = e11;
        return !t11.uploadComplete && t11.uploadStarted;
      }), n2 = r10.filter((e11) => !e11.progress.uploadStarted), o2 = r10.filter((e11) => e11.progress.uploadStarted || e11.progress.preprocess || e11.progress.postprocess), a2 = r10.filter((e11) => e11.progress.uploadStarted), l2 = r10.filter((e11) => e11.isPaused), u2 = r10.filter((e11) => e11.progress.uploadComplete), h2 = r10.filter((e11) => e11.error), p2 = s10.filter((e11) => !e11.isPaused), d2 = r10.filter((e11) => e11.progress.preprocess || e11.progress.postprocess);
      return { newFiles: n2, startedFiles: o2, uploadStartedFiles: a2, pausedFiles: l2, completeFiles: u2, erroredFiles: h2, inProgressFiles: s10, inProgressNotPausedFiles: p2, processingFiles: d2, isUploadStarted: a2.length > 0, isAllComplete: 100 === t10 && u2.length === r10.length && 0 === d2.length, isAllErrored: !!i10 && h2.length === r10.length, isAllPaused: 0 !== s10.length && l2.length === s10.length, isUploadInProgress: s10.length > 0, isSomeGhost: r10.some((e11) => e11.isGhost) };
    }
    validateRestrictions(e10, t10) {
      void 0 === t10 && (t10 = this.getFiles());
      try {
        z(this, V)[V].validate(e10, t10);
      } catch (e11) {
        return e11;
      }
      return null;
    }
    checkIfFileAlreadyExists(e10) {
      let { files: t10 } = this.getState();
      return !!t10[e10] && !t10[e10].isGhost;
    }
    addFile(e10) {
      z(this, ee)[ee](e10);
      let { files: t10 } = this.getState(), i10 = z(this, et)[et](t10, e10);
      return t10[i10.id] && t10[i10.id].isGhost && (i10 = { ...t10[i10.id], data: e10.data, isGhost: false }, this.log(`Replaced the blob in the restored ghost file: ${i10.name}, ${i10.id}`)), this.setState({ files: { ...t10, [i10.id]: i10 } }), this.emit("file-added", i10), this.emit("files-added", [i10]), this.log(`Added file: ${i10.name}, ${i10.id}, mime type: ${i10.type}`), z(this, ei)[ei](), i10.id;
    }
    addFiles(e10) {
      z(this, ee)[ee]();
      let t10 = { ...this.getState().files }, i10 = [], r10 = [];
      for (let s10 = 0; s10 < e10.length; s10++) try {
        let r11 = z(this, et)[et](t10, e10[s10]);
        t10[r11.id] && t10[r11.id].isGhost && (r11 = { ...t10[r11.id], data: e10[s10].data, isGhost: false }, this.log(`Replaced blob in a ghost file: ${r11.name}, ${r11.id}`)), t10[r11.id] = r11, i10.push(r11);
      } catch (e11) {
        e11.isRestriction || r10.push(e11);
      }
      if (this.setState({ files: t10 }), i10.forEach((e11) => {
        this.emit("file-added", e11);
      }), this.emit("files-added", i10), i10.length > 5 ? this.log(`Added batch of ${i10.length} files`) : Object.keys(i10).forEach((e11) => {
        this.log(`Added file: ${i10[e11].name}
 id: ${i10[e11].id}
 type: ${i10[e11].type}`);
      }), i10.length > 0 && z(this, ei)[ei](), r10.length > 0) {
        let e11 = "Multiple errors occurred while adding files:\n";
        if (r10.forEach((t11) => {
          e11 += `
 * ${t11.message}`;
        }), this.info({ message: this.i18n("addBulkFilesFailed", { smart_count: r10.length }), details: e11 }, "error", this.opts.infoTimeout), "function" == typeof AggregateError) throw AggregateError(r10, e11);
        {
          let t11 = Error(e11);
          throw t11.errors = r10, t11;
        }
      }
    }
    removeFiles(e10, t10) {
      let { files: i10, currentUploads: r10 } = this.getState(), s10 = { ...i10 }, n2 = { ...r10 }, o2 = /* @__PURE__ */ Object.create(null);
      function a2(e11) {
        return void 0 === o2[e11];
      }
      e10.forEach((e11) => {
        i10[e11] && (o2[e11] = i10[e11], delete s10[e11]);
      }), Object.keys(n2).forEach((e11) => {
        let t11 = r10[e11].fileIDs.filter(a2);
        if (0 === t11.length) return void delete n2[e11];
        let { capabilities: i11 } = this.getState();
        if (t11.length !== r10[e11].fileIDs.length && !i11.individualCancellation) throw Error("individualCancellation is disabled");
        n2[e11] = { ...r10[e11], fileIDs: t11 };
      });
      let l2 = { currentUploads: n2, files: s10 };
      0 === Object.keys(s10).length && (l2.allowNewUpload = true, l2.error = null, l2.recoveredState = null), this.setState(l2), this.calculateTotalProgress();
      let u2 = Object.keys(o2);
      u2.forEach((e11) => {
        this.emit("file-removed", o2[e11], t10);
      }), u2.length > 5 ? this.log(`Removed ${u2.length} files`) : this.log(`Removed files: ${u2.join(", ")}`);
    }
    removeFile(e10, t10) {
      void 0 === t10 && (t10 = null), this.removeFiles([e10], t10);
    }
    pauseResume(e10) {
      if (!this.getState().capabilities.resumableUploads || this.getFile(e10).uploadComplete) return;
      let t10 = !this.getFile(e10).isPaused;
      return this.setFileState(e10, { isPaused: t10 }), this.emit("upload-pause", e10, t10), t10;
    }
    pauseAll() {
      let e10 = { ...this.getState().files };
      Object.keys(e10).filter((t10) => !e10[t10].progress.uploadComplete && e10[t10].progress.uploadStarted).forEach((t10) => {
        let i10 = { ...e10[t10], isPaused: true };
        e10[t10] = i10;
      }), this.setState({ files: e10 }), this.emit("pause-all");
    }
    resumeAll() {
      let e10 = { ...this.getState().files };
      Object.keys(e10).filter((t10) => !e10[t10].progress.uploadComplete && e10[t10].progress.uploadStarted).forEach((t10) => {
        let i10 = { ...e10[t10], isPaused: false, error: null };
        e10[t10] = i10;
      }), this.setState({ files: e10 }), this.emit("resume-all");
    }
    retryAll() {
      let e10 = { ...this.getState().files }, t10 = Object.keys(e10).filter((t11) => e10[t11].error);
      if (t10.forEach((t11) => {
        let i11 = { ...e10[t11], isPaused: false, error: null };
        e10[t11] = i11;
      }), this.setState({ files: e10, error: null }), this.emit("retry-all", t10), 0 === t10.length) return Promise.resolve({ successful: [], failed: [] });
      let i10 = z(this, en)[en](t10, { forceAllowNewUpload: true });
      return z(this, el)[el](i10);
    }
    cancelAll(e10) {
      let { reason: t10 = "user" } = void 0 === e10 ? {} : e10;
      if (this.emit("cancel-all", { reason: t10 }), "user" === t10) {
        let { files: e11 } = this.getState(), t11 = Object.keys(e11);
        t11.length && this.removeFiles(t11, "cancel-all"), this.setState({ totalProgress: 0, error: null, recoveredState: null });
      }
    }
    retryUpload(e10) {
      this.setFileState(e10, { error: null, isPaused: false }), this.emit("upload-retry", e10);
      let t10 = z(this, en)[en]([e10], { forceAllowNewUpload: true });
      return z(this, el)[el](t10);
    }
    logout() {
      this.iteratePlugins((e10) => {
        e10.provider && e10.provider.logout && e10.provider.logout();
      });
    }
    calculateProgress(e10, t10) {
      if (null == e10 || !this.getFile(e10.id)) return void this.log(`Not setting progress for a file that has been removed: ${null == e10 ? void 0 : e10.id}`);
      let i10 = Number.isFinite(t10.bytesTotal) && t10.bytesTotal > 0;
      this.setFileState(e10.id, { progress: { ...this.getFile(e10.id).progress, bytesUploaded: t10.bytesUploaded, bytesTotal: t10.bytesTotal, percentage: i10 ? Math.round(t10.bytesUploaded / t10.bytesTotal * 100) : 0 } }), this.calculateTotalProgress();
    }
    calculateTotalProgress() {
      let e10 = this.getFiles().filter((e11) => e11.progress.uploadStarted || e11.progress.preprocess || e11.progress.postprocess);
      if (0 === e10.length) {
        this.emit("progress", 0), this.setState({ totalProgress: 0 });
        return;
      }
      let t10 = e10.filter((e11) => null != e11.progress.bytesTotal), i10 = e10.filter((e11) => null == e11.progress.bytesTotal);
      if (0 === t10.length) {
        let t11 = 100 * e10.length, r11 = Math.round(i10.reduce((e11, t12) => e11 + t12.progress.percentage, 0) / t11 * 100);
        this.setState({ totalProgress: r11 });
        return;
      }
      let r10 = t10.reduce((e11, t11) => e11 + t11.progress.bytesTotal, 0), s10 = r10 / t10.length;
      r10 += s10 * i10.length;
      let n2 = 0;
      t10.forEach((e11) => {
        n2 += e11.progress.bytesUploaded;
      }), i10.forEach((e11) => {
        n2 += s10 * (e11.progress.percentage || 0) / 100;
      });
      let o2 = 0 === r10 ? 0 : Math.round(n2 / r10 * 100);
      o2 > 100 && (o2 = 100), this.setState({ totalProgress: o2 }), this.emit("progress", o2);
    }
    updateOnlineStatus() {
      void 0 === window.navigator.onLine || window.navigator.onLine ? (this.emit("is-online"), this.wasOffline && (this.emit("back-online"), this.info(this.i18n("connectedToInternet"), "success", 3e3), this.wasOffline = false)) : (this.emit("is-offline"), this.info(this.i18n("noInternetConnection"), "error", 0), this.wasOffline = true);
    }
    getID() {
      return this.opts.id;
    }
    use(e10, t10) {
      if ("function" != typeof e10) throw TypeError(`Expected a plugin class, but got ${null === e10 ? "null" : typeof e10}. Please verify that the plugin was imported and spelled correctly.`);
      let i10 = new e10(this, t10), r10 = i10.id;
      if (!r10) throw Error("Your plugin must have an id");
      if (!i10.type) throw Error("Your plugin must have a type");
      let s10 = this.getPlugin(r10);
      if (s10) throw Error(`Already found a plugin named '${s10.id}'. Tried to use: '${r10}'.
Uppy plugins must have unique \`id\` options. See https://uppy.io/docs/plugins/#id.`);
      return e10.VERSION && this.log(`Using ${r10} v${e10.VERSION}`), i10.type in z(this, H)[H] ? z(this, H)[H][i10.type].push(i10) : z(this, H)[H][i10.type] = [i10], i10.install(), this;
    }
    getPlugin(e10) {
      for (let t10 of Object.values(z(this, H)[H])) {
        let i10 = t10.find((t11) => t11.id === e10);
        if (null != i10) return i10;
      }
    }
    [t](e10) {
      return z(this, H)[H][e10];
    }
    iteratePlugins(e10) {
      Object.values(z(this, H)[H]).flat(1).forEach(e10);
    }
    removePlugin(e10) {
      this.log(`Removing plugin ${e10.id}`), this.emit("plugin-remove", e10), e10.uninstall && e10.uninstall();
      let t10 = z(this, H)[H][e10.type], i10 = t10.findIndex((t11) => t11.id === e10.id);
      -1 !== i10 && t10.splice(i10, 1);
      let r10 = { plugins: { ...this.getState().plugins, [e10.id]: void 0 } };
      this.setState(r10);
    }
    close(e10) {
      let { reason: t10 } = void 0 === e10 ? {} : e10;
      this.log(`Closing Uppy instance ${this.opts.id}: removing all files and uninstalling plugins`), this.cancelAll({ reason: t10 }), z(this, W)[W](), this.iteratePlugins((e11) => {
        this.removePlugin(e11);
      }), "u" > typeof window && window.removeEventListener && (window.removeEventListener("online", z(this, es)[es]), window.removeEventListener("offline", z(this, es)[es]));
    }
    hideInfo() {
      let { info: e10 } = this.getState();
      this.setState({ info: e10.slice(1) }), this.emit("info-hidden");
    }
    info(e10, t10, i10) {
      void 0 === t10 && (t10 = "info"), void 0 === i10 && (i10 = 3e3);
      let r10 = "object" == typeof e10;
      this.setState({ info: [...this.getState().info, { type: t10, message: r10 ? e10.message : e10, details: r10 ? e10.details : null }] }), setTimeout(() => this.hideInfo(), i10), this.emit("info-visible");
    }
    log(e10, t10) {
      let { logger: i10 } = this.opts;
      switch (t10) {
        case "error":
          i10.error(e10);
          break;
        case "warning":
          i10.warn(e10);
          break;
        default:
          i10.debug(e10);
      }
    }
    restore(e10) {
      return (this.log(`Core: attempting to restore upload "${e10}"`), this.getState().currentUploads[e10]) ? z(this, el)[el](e10) : (z(this, ea)[ea](e10), Promise.reject(Error("Nonexistent upload")));
    }
    [i]() {
      return z(this, en)[en](...arguments);
    }
    addResultData(e10, t10) {
      if (!z(this, eo)[eo](e10)) return void this.log(`Not setting result for an upload that has been removed: ${e10}`);
      let { currentUploads: i10 } = this.getState(), r10 = { ...i10[e10], result: { ...i10[e10].result, ...t10 } };
      this.setState({ currentUploads: { ...i10, [e10]: r10 } });
    }
    upload() {
      var e10;
      null != (e10 = z(this, H)[H].uploader) && e10.length || this.log("No uploader type plugins are used", "warning");
      let { files: t10 } = this.getState(), i10 = this.opts.onBeforeUpload(t10);
      return false === i10 ? Promise.reject(Error("Not starting the upload because onBeforeUpload returned false")) : (i10 && "object" == typeof i10 && (t10 = i10, this.setState({ files: t10 })), Promise.resolve().then(() => z(this, V)[V].validateMinNumberOfFiles(t10)).catch((e11) => {
        throw z(this, Q)[Q](e11), e11;
      }).then(() => {
        if (!z(this, Z)[Z](t10)) throw new L(this.i18n("missingRequiredMetaField"));
      }).catch((e11) => {
        throw e11;
      }).then(() => {
        let { currentUploads: e11 } = this.getState(), i11 = Object.values(e11).flatMap((e12) => e12.fileIDs), r10 = [];
        Object.keys(t10).forEach((e12) => {
          let t11 = this.getFile(e12);
          t11.progress.uploadStarted || -1 !== i11.indexOf(e12) || r10.push(t11.id);
        });
        let s10 = z(this, en)[en](r10);
        return z(this, el)[el](s10);
      }).catch((e11) => {
        throw this.emit("error", e11), this.log(e11, "error"), e11;
      }));
    }
  }
  function eh(e10, t10) {
    let { message: i10, details: r10 = "" } = e10;
    e10.isRestriction ? this.emit("restriction-failed", t10, e10) : this.emit("error", e10), this.info({ message: i10, details: r10 }, "error", this.opts.infoTimeout), this.log(e10, "warning");
  }
  function ep(e10) {
    let { missingFields: t10, error: i10 } = z(this, V)[V].getMissingRequiredMetaFields(e10);
    return !(t10.length > 0) || (this.setFileState(e10.id, { missingRequiredMetaFields: t10 }), this.log(i10.message), this.emit("restriction-failed", e10, i10), false);
  }
  function ed(e10) {
    let t10 = true;
    for (let i10 of Object.values(e10)) z(this, J)[J](i10) || (t10 = false);
    return t10;
  }
  function ec(e10) {
    let { allowNewUpload: t10 } = this.getState();
    if (false === t10) {
      let t11 = new L(this.i18n("noMoreFilesAllowed"));
      throw z(this, Q)[Q](t11, e10), t11;
    }
  }
  function ef(e10, t10) {
    var i10, r10;
    let s10;
    t10 instanceof File && (t10 = { name: t10.name, type: t10.type, size: t10.size, data: t10 });
    let n2 = (function(e11) {
      var t11;
      if (e11.type) return e11.type;
      let i11 = e11.name ? null == (t11 = A(e11.name).extension) ? void 0 : t11.toLowerCase() : null;
      return i11 && i11 in x ? x[i11] : "application/octet-stream";
    })(t10), o2 = (i10 = t10).name ? i10.name : "image" === n2.split("/")[0] ? `${n2.split("/")[0]}.${n2.split("/")[1]}` : "noname", a2 = A(o2).extension, l2 = !!t10.isRemote, u2 = (r10 = { ...t10, type: n2 }, s10 = "uppy", "string" == typeof r10.name && (s10 += `-${T(r10.name.toLowerCase())}`), void 0 !== r10.type && (s10 += `-${r10.type}`), r10.meta && "string" == typeof r10.meta.relativePath && (s10 += `-${T(r10.meta.relativePath.toLowerCase())}`), void 0 !== r10.data.size && (s10 += `-${r10.data.size}`), void 0 !== r10.data.lastModified && (s10 += `-${r10.data.lastModified}`), s10);
    if (this.checkIfFileAlreadyExists(u2)) {
      let e11 = new L(this.i18n("noDuplicates", { fileName: o2 }));
      throw z(this, Q)[Q](e11, t10), e11;
    }
    let h2 = t10.meta || {};
    h2.name = o2, h2.type = n2;
    let p2 = Number.isFinite(t10.data.size) ? t10.data.size : null, d2 = { source: t10.source || "", id: u2, name: o2, extension: a2 || "", meta: { ...this.getState().meta, ...h2 }, type: n2, data: t10.data, progress: { percentage: 0, bytesUploaded: 0, bytesTotal: p2, uploadComplete: false, uploadStarted: null }, size: p2, isRemote: l2, remote: t10.remote || "", preview: t10.preview }, c2 = this.opts.onBeforeFileAdded(d2, e10);
    if (false === c2) {
      let e11 = new L("Cannot add the file because onBeforeFileAdded returned false.");
      throw this.emit("restriction-failed", t10, e11), e11;
    }
    "object" == typeof c2 && null !== c2 && (d2 = c2);
    try {
      let t11 = Object.keys(e10).map((t12) => e10[t12]);
      z(this, V)[V].validate(d2, t11);
    } catch (e11) {
      throw z(this, Q)[Q](e11, d2), e11;
    }
    return d2;
  }
  function em() {
    this.opts.autoProceed && !this.scheduledAutoProceed && (this.scheduledAutoProceed = setTimeout(() => {
      this.scheduledAutoProceed = null, this.upload().catch((e10) => {
        e10.isRestriction || this.log(e10.stack || e10.message || e10);
      });
    }, 4));
  }
  function eg() {
    let e10, t10 = (e11, t11, i10) => {
      let r10 = e11.message || "Unknown error";
      e11.details && (r10 += ` ${e11.details}`), this.setState({ error: r10 }), null != t11 && t11.id in this.getState().files && this.setFileState(t11.id, { error: r10, response: i10 });
    };
    this.on("error", t10), this.on("upload-error", (e11, i10, r10) => {
      if (t10(i10, e11, r10), "object" == typeof i10 && i10.message) {
        let t11 = Error(i10.message);
        t11.details = i10.message, i10.details && (t11.details += ` ${i10.details}`), t11.message = this.i18n("failedToUpload", { file: null == e11 ? void 0 : e11.name }), z(this, Q)[Q](t11);
      } else z(this, Q)[Q](i10);
    }), this.on("upload-stalled", (t11, i10) => {
      let { message: r10 } = t11, s10 = i10.map((e11) => e11.meta.name).join(", ");
      e10 || (this.info({ message: r10, details: s10 }, "warning", this.opts.infoTimeout), e10 = setTimeout(() => {
        e10 = null;
      }, this.opts.infoTimeout)), this.log(`${r10} ${s10}`.trim(), "warning");
    }), this.on("upload", () => {
      this.setState({ error: null });
    }), this.on("upload-started", (e11) => {
      null != e11 && this.getFile(e11.id) ? this.setFileState(e11.id, { progress: { uploadStarted: Date.now(), uploadComplete: false, percentage: 0, bytesUploaded: 0, bytesTotal: e11.size } }) : this.log(`Not setting progress for a file that has been removed: ${null == e11 ? void 0 : e11.id}`);
    }), this.on("upload-progress", this.calculateProgress), this.on("upload-success", (e11, t11) => {
      if (null == e11 || !this.getFile(e11.id)) return void this.log(`Not setting progress for a file that has been removed: ${null == e11 ? void 0 : e11.id}`);
      let i10 = this.getFile(e11.id).progress;
      this.setFileState(e11.id, { progress: { ...i10, postprocess: z(this, Y)[Y].size > 0 ? { mode: "indeterminate" } : null, uploadComplete: true, percentage: 100, bytesUploaded: i10.bytesTotal }, response: t11, uploadURL: t11.uploadURL, isPaused: false }), null == e11.size && this.setFileState(e11.id, { size: t11.bytesUploaded || i10.bytesTotal }), this.calculateTotalProgress();
    }), this.on("preprocess-progress", (e11, t11) => {
      null != e11 && this.getFile(e11.id) ? this.setFileState(e11.id, { progress: { ...this.getFile(e11.id).progress, preprocess: t11 } }) : this.log(`Not setting progress for a file that has been removed: ${null == e11 ? void 0 : e11.id}`);
    }), this.on("preprocess-complete", (e11) => {
      if (null == e11 || !this.getFile(e11.id)) return void this.log(`Not setting progress for a file that has been removed: ${null == e11 ? void 0 : e11.id}`);
      let t11 = { ...this.getState().files };
      t11[e11.id] = { ...t11[e11.id], progress: { ...t11[e11.id].progress } }, delete t11[e11.id].progress.preprocess, this.setState({ files: t11 });
    }), this.on("postprocess-progress", (e11, t11) => {
      null != e11 && this.getFile(e11.id) ? this.setFileState(e11.id, { progress: { ...this.getState().files[e11.id].progress, postprocess: t11 } }) : this.log(`Not setting progress for a file that has been removed: ${null == e11 ? void 0 : e11.id}`);
    }), this.on("postprocess-complete", (e11) => {
      if (null == e11 || !this.getFile(e11.id)) return void this.log(`Not setting progress for a file that has been removed: ${null == e11 ? void 0 : e11.id}`);
      let t11 = { ...this.getState().files };
      t11[e11.id] = { ...t11[e11.id], progress: { ...t11[e11.id].progress } }, delete t11[e11.id].progress.postprocess, this.setState({ files: t11 });
    }), this.on("restored", () => {
      this.calculateTotalProgress();
    }), this.on("dashboard:file-edit-complete", (e11) => {
      e11 && z(this, J)[J](e11);
    }), "u" > typeof window && window.addEventListener && (window.addEventListener("online", z(this, es)[es]), window.addEventListener("offline", z(this, es)[es]), setTimeout(z(this, es)[es], 3e3));
  }
  function ey(e10, t10) {
    void 0 === t10 && (t10 = {});
    let { forceAllowNewUpload: i10 = false } = t10, { allowNewUpload: r10, currentUploads: s10 } = this.getState();
    if (!r10 && !i10) throw Error("Cannot create a new upload: already uploading.");
    let n2 = ((e11 = 21) => {
      let t11 = "", i11 = e11;
      for (; i11--; ) t11 += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64 * Math.random() | 0];
      return t11;
    })();
    return this.emit("upload", { id: n2, fileIDs: e10 }), this.setState({ allowNewUpload: false !== this.opts.allowMultipleUploadBatches && false !== this.opts.allowMultipleUploads, currentUploads: { ...s10, [n2]: { fileIDs: e10, step: 0, result: {} } } }), n2;
  }
  function eb(e10) {
    let { currentUploads: t10 } = this.getState();
    return t10[e10];
  }
  function ev(e10) {
    let t10 = { ...this.getState().currentUploads };
    delete t10[e10], this.setState({ currentUploads: t10 });
  }
  async function ew(e10) {
    let t10, { currentUploads: i10 } = this.getState(), r10 = i10[e10], s10 = r10.step || 0, n2 = [...z(this, G)[G], ...z(this, K)[K], ...z(this, Y)[Y]];
    try {
      for (let t11 = s10; t11 < n2.length && r10; t11++) {
        let s11 = n2[t11], o2 = { ...r10, step: t11 };
        this.setState({ currentUploads: { ...i10, [e10]: o2 } }), await s11(o2.fileIDs, e10), r10 = (i10 = this.getState().currentUploads)[e10];
      }
    } catch (t11) {
      throw z(this, ea)[ea](e10), t11;
    }
    if (r10) {
      r10.fileIDs.forEach((e11) => {
        let t12 = this.getFile(e11);
        t12 && t12.progress.postprocess && this.emit("postprocess-complete", t12);
      });
      let t11 = r10.fileIDs.map((e11) => this.getFile(e11)), s11 = t11.filter((e11) => !e11.error), n3 = t11.filter((e11) => e11.error);
      await this.addResultData(e10, { successful: s11, failed: n3, uploadID: e10 }), r10 = (i10 = this.getState().currentUploads)[e10];
    }
    return r10 && (t10 = r10.result, this.emit("complete", t10), z(this, ea)[ea](e10)), null == t10 && this.log(`Not setting result for an upload that has been removed: ${e10}`), t10;
  }
  eu.VERSION = "3.0.6", e.s(["f", 0, eu], 677457);
  var e_, ek, eS, eP, eO, eC, eE = {}, eA = [], ex = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  function eT(e10, t10) {
    for (var i10 in t10) e10[i10] = t10[i10];
    return e10;
  }
  function eF(e10) {
    var t10 = e10.parentNode;
    t10 && t10.removeChild(e10);
  }
  function eR(e10, t10, i10) {
    var r10, s10, n2, o2 = {};
    for (n2 in t10) "key" == n2 ? r10 = t10[n2] : "ref" == n2 ? s10 = t10[n2] : o2[n2] = t10[n2];
    if (arguments.length > 2 && (o2.children = arguments.length > 3 ? e_.call(arguments, 2) : i10), "function" == typeof e10 && null != e10.defaultProps) for (n2 in e10.defaultProps) void 0 === o2[n2] && (o2[n2] = e10.defaultProps[n2]);
    return eU(e10, o2, r10, s10, null);
  }
  function eU(e10, t10, i10, r10, s10) {
    var n2 = { type: e10, props: t10, key: i10, ref: r10, __k: null, __: null, __b: 0, __e: null, __d: void 0, __c: null, __h: null, constructor: void 0, __v: null == s10 ? ++eS : s10 };
    return null == s10 && null != ek.vnode && ek.vnode(n2), n2;
  }
  function eD(e10) {
    return e10.children;
  }
  function eN(e10, t10) {
    this.props = e10, this.context = t10;
  }
  function eI(e10, t10) {
    if (null == t10) return e10.__ ? eI(e10.__, e10.__.__k.indexOf(e10) + 1) : null;
    for (var i10; t10 < e10.__k.length; t10++) if (null != (i10 = e10.__k[t10]) && null != i10.__e) return i10.__e;
    return "function" == typeof e10.type ? eI(e10) : null;
  }
  function ej(e10) {
    (!e10.__d && (e10.__d = true) && eP.push(e10) && !eL.__r++ || eC !== ek.debounceRendering) && ((eC = ek.debounceRendering) || eO)(eL);
  }
  function eL() {
    for (var e10; eL.__r = eP.length; ) e10 = eP.sort(function(e11, t10) {
      return e11.__v.__b - t10.__v.__b;
    }), eP = [], e10.some(function(e11) {
      var t10, i10, r10, s10, n2;
      e11.__d && (s10 = (r10 = e11.__v).__e, (n2 = e11.__P) && (t10 = [], (i10 = eT({}, r10)).__v = r10.__v + 1, eV(n2, r10, i10, e11.__n, void 0 !== n2.ownerSVGElement, null != r10.__h ? [s10] : null, t10, null == s10 ? eI(r10) : s10, r10.__h), eW(t10, r10), r10.__e != s10 && (function e12(t11) {
        var i11, r11;
        if (null != (t11 = t11.__) && null != t11.__c) {
          for (t11.__e = t11.__c.base = null, i11 = 0; i11 < t11.__k.length; i11++) if (null != (r11 = t11.__k[i11]) && null != r11.__e) {
            t11.__e = t11.__c.base = r11.__e;
            break;
          }
          return e12(t11);
        }
      })(r10)));
    });
  }
  function eB(e10, t10, i10, r10, s10, n2, o2, a2, l2, u2) {
    var h2, p2, d2, c2, f2, m2, g2, y2 = r10 && r10.__k || eA, b2 = y2.length;
    for (i10.__k = [], h2 = 0; h2 < t10.length; h2++) if (null != (c2 = i10.__k[h2] = null == (c2 = t10[h2]) || "boolean" == typeof c2 ? null : "string" == typeof c2 || "number" == typeof c2 || "bigint" == typeof c2 ? eU(null, c2, null, null, c2) : Array.isArray(c2) ? eU(eD, { children: c2 }, null, null, null) : c2.__b > 0 ? eU(c2.type, c2.props, c2.key, null, c2.__v) : c2)) {
      if (c2.__ = i10, c2.__b = i10.__b + 1, null === (d2 = y2[h2]) || d2 && c2.key == d2.key && c2.type === d2.type) y2[h2] = void 0;
      else for (p2 = 0; p2 < b2; p2++) {
        if ((d2 = y2[p2]) && c2.key == d2.key && c2.type === d2.type) {
          y2[p2] = void 0;
          break;
        }
        d2 = null;
      }
      eV(e10, c2, d2 = d2 || eE, s10, n2, o2, a2, l2, u2), f2 = c2.__e, (p2 = c2.ref) && d2.ref != p2 && (g2 || (g2 = []), d2.ref && g2.push(d2.ref, null, c2), g2.push(p2, c2.__c || f2, c2)), null != f2 ? (null == m2 && (m2 = f2), "function" == typeof c2.type && c2.__k === d2.__k ? c2.__d = l2 = (function e11(t11, i11, r11) {
        for (var s11, n3 = t11.__k, o3 = 0; n3 && o3 < n3.length; o3++) (s11 = n3[o3]) && (s11.__ = t11, i11 = "function" == typeof s11.type ? e11(s11, i11, r11) : eM(r11, s11, s11, n3, s11.__e, i11));
        return i11;
      })(c2, l2, e10) : l2 = eM(e10, c2, d2, y2, f2, l2), "function" == typeof i10.type && (i10.__d = l2)) : l2 && d2.__e == l2 && l2.parentNode != e10 && (l2 = eI(d2));
    }
    for (i10.__e = m2, h2 = b2; h2--; ) null != y2[h2] && ("function" == typeof i10.type && null != y2[h2].__e && y2[h2].__e == i10.__d && (i10.__d = eI(r10, h2 + 1)), (function e11(t11, i11, r11) {
      var s11, n3;
      if (ek.unmount && ek.unmount(t11), (s11 = t11.ref) && (s11.current && s11.current !== t11.__e || eX(s11, null, i11)), null != (s11 = t11.__c)) {
        if (s11.componentWillUnmount) try {
          s11.componentWillUnmount();
        } catch (e12) {
          ek.__e(e12, i11);
        }
        s11.base = s11.__P = null;
      }
      if (s11 = t11.__k) for (n3 = 0; n3 < s11.length; n3++) s11[n3] && e11(s11[n3], i11, "function" != typeof t11.type);
      r11 || null == t11.__e || eF(t11.__e), t11.__e = t11.__d = void 0;
    })(y2[h2], y2[h2]));
    if (g2) for (h2 = 0; h2 < g2.length; h2++) eX(g2[h2], g2[++h2], g2[++h2]);
  }
  function eM(e10, t10, i10, r10, s10, n2) {
    var o2, a2, l2;
    if (void 0 !== t10.__d) o2 = t10.__d, t10.__d = void 0;
    else if (null == i10 || s10 != n2 || null == s10.parentNode) e: if (null == n2 || n2.parentNode !== e10) e10.appendChild(s10), o2 = null;
    else {
      for (a2 = n2, l2 = 0; (a2 = a2.nextSibling) && l2 < r10.length; l2 += 2) if (a2 == s10) break e;
      e10.insertBefore(s10, n2), o2 = n2;
    }
    return void 0 !== o2 ? o2 : s10.nextSibling;
  }
  function ez(e10, t10, i10) {
    "-" === t10[0] ? e10.setProperty(t10, i10) : e10[t10] = null == i10 ? "" : "number" != typeof i10 || ex.test(t10) ? i10 : i10 + "px";
  }
  function eq(e10, t10, i10, r10, s10) {
    var n2;
    e: if ("style" === t10) if ("string" == typeof i10) e10.style.cssText = i10;
    else {
      if ("string" == typeof r10 && (e10.style.cssText = r10 = ""), r10) for (t10 in r10) i10 && t10 in i10 || ez(e10.style, t10, "");
      if (i10) for (t10 in i10) r10 && i10[t10] === r10[t10] || ez(e10.style, t10, i10[t10]);
    }
    else if ("o" === t10[0] && "n" === t10[1]) n2 = t10 !== (t10 = t10.replace(/Capture$/, "")), t10 = t10.toLowerCase() in e10 ? t10.toLowerCase().slice(2) : t10.slice(2), e10.l || (e10.l = {}), e10.l[t10 + n2] = i10, i10 ? r10 || e10.addEventListener(t10, n2 ? eH : e$, n2) : e10.removeEventListener(t10, n2 ? eH : e$, n2);
    else if ("dangerouslySetInnerHTML" !== t10) {
      if (s10) t10 = t10.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("href" !== t10 && "list" !== t10 && "form" !== t10 && "tabIndex" !== t10 && "download" !== t10 && t10 in e10) try {
        e10[t10] = null == i10 ? "" : i10;
        break e;
      } catch (e11) {
      }
      "function" == typeof i10 || (null != i10 && (false !== i10 || "a" === t10[0] && "r" === t10[1]) ? e10.setAttribute(t10, i10) : e10.removeAttribute(t10));
    }
  }
  function e$(e10) {
    this.l[e10.type + false](ek.event ? ek.event(e10) : e10);
  }
  function eH(e10) {
    this.l[e10.type + true](ek.event ? ek.event(e10) : e10);
  }
  function eV(e10, t10, i10, r10, s10, n2, o2, a2, l2) {
    var u2, h2, p2, d2, c2, f2, m2, g2, y2, b2, v2, w2, _2, k2 = t10.type;
    if (void 0 !== t10.constructor) return null;
    null != i10.__h && (l2 = i10.__h, a2 = t10.__e = i10.__e, t10.__h = null, n2 = [a2]), (u2 = ek.__b) && u2(t10);
    try {
      e: if ("function" == typeof k2) {
        if (g2 = t10.props, y2 = (u2 = k2.contextType) && r10[u2.__c], b2 = u2 ? y2 ? y2.props.value : u2.__ : r10, i10.__c ? m2 = (h2 = t10.__c = i10.__c).__ = h2.__E : ("prototype" in k2 && k2.prototype.render ? t10.__c = h2 = new k2(g2, b2) : (t10.__c = h2 = new eN(g2, b2), h2.constructor = k2, h2.render = eG), y2 && y2.sub(h2), h2.props = g2, h2.state || (h2.state = {}), h2.context = b2, h2.__n = r10, p2 = h2.__d = true, h2.__h = []), null == h2.__s && (h2.__s = h2.state), null != k2.getDerivedStateFromProps && (h2.__s == h2.state && (h2.__s = eT({}, h2.__s)), eT(h2.__s, k2.getDerivedStateFromProps(g2, h2.__s))), d2 = h2.props, c2 = h2.state, p2) null == k2.getDerivedStateFromProps && null != h2.componentWillMount && h2.componentWillMount(), null != h2.componentDidMount && h2.__h.push(h2.componentDidMount);
        else {
          if (null == k2.getDerivedStateFromProps && g2 !== d2 && null != h2.componentWillReceiveProps && h2.componentWillReceiveProps(g2, b2), !h2.__e && null != h2.shouldComponentUpdate && false === h2.shouldComponentUpdate(g2, h2.__s, b2) || t10.__v === i10.__v) {
            h2.props = g2, h2.state = h2.__s, t10.__v !== i10.__v && (h2.__d = false), h2.__v = t10, t10.__e = i10.__e, t10.__k = i10.__k, t10.__k.forEach(function(e11) {
              e11 && (e11.__ = t10);
            }), h2.__h.length && o2.push(h2);
            break e;
          }
          null != h2.componentWillUpdate && h2.componentWillUpdate(g2, h2.__s, b2), null != h2.componentDidUpdate && h2.__h.push(function() {
            h2.componentDidUpdate(d2, c2, f2);
          });
        }
        if (h2.context = b2, h2.props = g2, h2.__v = t10, h2.__P = e10, v2 = ek.__r, w2 = 0, "prototype" in k2 && k2.prototype.render) h2.state = h2.__s, h2.__d = false, v2 && v2(t10), u2 = h2.render(h2.props, h2.state, h2.context);
        else do
          h2.__d = false, v2 && v2(t10), u2 = h2.render(h2.props, h2.state, h2.context), h2.state = h2.__s;
        while (h2.__d && ++w2 < 25);
        h2.state = h2.__s, null != h2.getChildContext && (r10 = eT(eT({}, r10), h2.getChildContext())), p2 || null == h2.getSnapshotBeforeUpdate || (f2 = h2.getSnapshotBeforeUpdate(d2, c2)), _2 = null != u2 && u2.type === eD && null == u2.key ? u2.props.children : u2, eB(e10, Array.isArray(_2) ? _2 : [_2], t10, i10, r10, s10, n2, o2, a2, l2), h2.base = t10.__e, t10.__h = null, h2.__h.length && o2.push(h2), m2 && (h2.__E = h2.__ = null), h2.__e = false;
      } else null == n2 && t10.__v === i10.__v ? (t10.__k = i10.__k, t10.__e = i10.__e) : t10.__e = (function(e11, t11, i11, r11, s11, n3, o3, a3) {
        var l3, u3, h3, p3 = i11.props, d3 = t11.props, c3 = t11.type, f3 = 0;
        if ("svg" === c3 && (s11 = true), null != n3) {
          for (; f3 < n3.length; f3++) if ((l3 = n3[f3]) && "setAttribute" in l3 == !!c3 && (c3 ? l3.localName === c3 : 3 === l3.nodeType)) {
            e11 = l3, n3[f3] = null;
            break;
          }
        }
        if (null == e11) {
          if (null === c3) return document.createTextNode(d3);
          e11 = s11 ? document.createElementNS("http://www.w3.org/2000/svg", c3) : document.createElement(c3, d3.is && d3), n3 = null, a3 = false;
        }
        if (null === c3) p3 === d3 || a3 && e11.data === d3 || (e11.data = d3);
        else {
          if (n3 = n3 && e_.call(e11.childNodes), u3 = (p3 = i11.props || eE).dangerouslySetInnerHTML, h3 = d3.dangerouslySetInnerHTML, !a3) {
            if (null != n3) for (p3 = {}, f3 = 0; f3 < e11.attributes.length; f3++) p3[e11.attributes[f3].name] = e11.attributes[f3].value;
            (h3 || u3) && (h3 && (u3 && h3.__html == u3.__html || h3.__html === e11.innerHTML) || (e11.innerHTML = h3 && h3.__html || ""));
          }
          if ((function(e12, t12, i12, r12, s12) {
            var n4;
            for (n4 in i12) "children" === n4 || "key" === n4 || n4 in t12 || eq(e12, n4, null, i12[n4], r12);
            for (n4 in t12) s12 && "function" != typeof t12[n4] || "children" === n4 || "key" === n4 || "value" === n4 || "checked" === n4 || i12[n4] === t12[n4] || eq(e12, n4, t12[n4], i12[n4], r12);
          })(e11, d3, p3, s11, a3), h3) t11.__k = [];
          else if (eB(e11, Array.isArray(f3 = t11.props.children) ? f3 : [f3], t11, i11, r11, s11 && "foreignObject" !== c3, n3, o3, n3 ? n3[0] : i11.__k && eI(i11, 0), a3), null != n3) for (f3 = n3.length; f3--; ) null != n3[f3] && eF(n3[f3]);
          a3 || ("value" in d3 && void 0 !== (f3 = d3.value) && (f3 !== e11.value || "progress" === c3 && !f3 || "option" === c3 && f3 !== p3.value) && eq(e11, "value", f3, p3.value, false), "checked" in d3 && void 0 !== (f3 = d3.checked) && f3 !== e11.checked && eq(e11, "checked", f3, p3.checked, false));
        }
        return e11;
      })(i10.__e, t10, i10, r10, s10, n2, o2, l2);
      (u2 = ek.diffed) && u2(t10);
    } catch (e11) {
      t10.__v = null, (l2 || null != n2) && (t10.__e = a2, t10.__h = !!l2, n2[n2.indexOf(a2)] = null), ek.__e(e11, t10, i10);
    }
  }
  function eW(e10, t10) {
    ek.__c && ek.__c(t10, e10), e10.some(function(t11) {
      try {
        e10 = t11.__h, t11.__h = [], e10.some(function(e11) {
          e11.call(t11);
        });
      } catch (e11) {
        ek.__e(e11, t11.__v);
      }
    });
  }
  function eX(e10, t10, i10) {
    try {
      "function" == typeof e10 ? e10(t10) : e10.current = t10;
    } catch (e11) {
      ek.__e(e11, i10);
    }
  }
  function eG(e10, t10, i10) {
    return this.constructor(e10, i10);
  }
  function eK(e10, t10, i10) {
    var r10, s10, n2;
    ek.__ && ek.__(e10, t10), s10 = (r10 = "function" == typeof i10) ? null : i10 && i10.__k || t10.__k, n2 = [], eV(t10, e10 = (!r10 && i10 || t10).__k = eR(eD, null, [e10]), s10 || eE, eE, void 0 !== t10.ownerSVGElement, !r10 && i10 ? [i10] : s10 ? null : t10.firstChild ? e_.call(t10.childNodes) : null, n2, !r10 && i10 ? i10 : s10 ? s10.__e : t10.firstChild, r10), eW(n2, e10);
  }
  function eY(e10) {
    return (null == e10 ? void 0 : e10.nodeType) === Node.ELEMENT_NODE;
  }
  e_ = eA.slice, ek = { __e: function(e10, t10, i10, r10) {
    for (var s10, n2, o2; t10 = t10.__; ) if ((s10 = t10.__c) && !s10.__) try {
      if ((n2 = s10.constructor) && null != n2.getDerivedStateFromError && (s10.setState(n2.getDerivedStateFromError(e10)), o2 = s10.__d), null != s10.componentDidCatch && (s10.componentDidCatch(e10, r10 || {}), o2 = s10.__d), o2) return s10.__E = s10;
    } catch (t11) {
      e10 = t11;
    }
    throw e10;
  } }, eS = 0, eN.prototype.setState = function(e10, t10) {
    var i10;
    i10 = null != this.__s && this.__s !== this.state ? this.__s : this.__s = eT({}, this.state), "function" == typeof e10 && (e10 = e10(eT({}, i10), this.props)), e10 && eT(i10, e10), null != e10 && this.__v && (t10 && this.__h.push(t10), ej(this));
  }, eN.prototype.forceUpdate = function(e10) {
    this.__v && (this.__e = true, e10 && this.__h.push(e10), ej(this));
  }, eN.prototype.render = eD, eP = [], eO = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, eL.__r = 0, e.s(["s", 0, eN, "y", 0, eD, "o", 0, function(e10, t10, i10) {
    var r10, s10, n2, o2 = eT({}, e10.props);
    for (n2 in t10) "key" == n2 ? r10 = t10[n2] : "ref" == n2 ? s10 = t10[n2] : o2[n2] = t10[n2];
    return arguments.length > 2 && (o2.children = arguments.length > 3 ? e_.call(arguments, 2) : i10), eU(e10.type, o2, r10 || e10.key, s10 || e10.ref, null);
  }, "J", 0, function() {
    return { current: null };
  }, "h", 0, eR, "a", 0, eK, "H", 0, function e10(t10, i10) {
    return i10 = i10 || [], null == t10 || "boolean" == typeof t10 || (Array.isArray(t10) ? t10.some(function(t11) {
      e10(t11, i10);
    }) : i10.push(t10)), i10;
  }], 111756), e.s(["f", 0, eY], 145876);
  let eQ = function(e10) {
    for (var t10; e10 && !e10.dir; ) e10 = e10.parentNode;
    return null == (t10 = e10) ? void 0 : t10.dir;
  };
  e.s(["f", 0, eQ], 655929);
  class eJ {
    constructor(e10, t10) {
      void 0 === t10 && (t10 = {}), this.uppy = e10, this.opts = t10;
    }
    getPluginState() {
      let { plugins: e10 } = this.uppy.getState();
      return e10[this.id] || {};
    }
    setPluginState(e10) {
      let { plugins: t10 } = this.uppy.getState();
      this.uppy.setState({ plugins: { ...t10, [this.id]: { ...t10[this.id], ...e10 } } });
    }
    setOptions(e10) {
      this.opts = { ...this.opts, ...e10 }, this.setPluginState(), this.i18nInit();
    }
    i18nInit() {
      let e10 = new y([this.defaultLocale, this.uppy.locale, this.opts.locale]);
      this.i18n = e10.translate.bind(e10), this.i18nArray = e10.translateArray.bind(e10), this.setPluginState();
    }
    addTarget() {
      throw Error("Extend the addTarget method to add your plugin to another plugin's target");
    }
    install() {
    }
    uninstall() {
    }
    render() {
      throw Error("Extend the render method to add your plugin to a DOM element");
    }
    update() {
    }
    afterUpdate() {
    }
  }
  function eZ(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var e0 = 0, e1 = "__private_" + e0++ + "_updateUI";
  let e2 = class e10 extends eJ {
    constructor() {
      super(...arguments), Object.defineProperty(this, e1, { writable: true, value: void 0 });
    }
    getTargetPlugin(t10) {
      let i10;
      return "object" == typeof t10 && t10 instanceof e10 ? i10 = t10 : "function" == typeof t10 && this.uppy.iteratePlugins((e11) => {
        e11 instanceof t10 && (i10 = e11);
      }), i10;
    }
    mount(e11, t10) {
      var i10, r10;
      let s10 = t10.id, n2 = (void 0 === i10 && (i10 = document), "string" == typeof e11) ? i10.querySelector(e11) : eY(e11) ? e11 : null;
      if (n2) {
        let t11, i11;
        this.isTargetDOMEl = true;
        let o3 = document.createElement("div");
        return o3.classList.add("uppy-Root"), eZ(this, e1)[e1] = (r10 = (e12) => {
          this.uppy.getPlugin(this.id) && (eK(this.render(e12), o3), this.afterUpdate());
        }, t11 = null, i11 = null, function() {
          for (var e12 = arguments.length, s11 = Array(e12), n3 = 0; n3 < e12; n3++) s11[n3] = arguments[n3];
          return i11 = s11, t11 || (t11 = Promise.resolve().then(() => (t11 = null, r10(...i11)))), t11;
        }), this.uppy.log(`Installing ${s10} to a DOM element '${e11}'`), this.opts.replaceTargetContent && (n2.innerHTML = ""), eK(this.render(this.uppy.getState()), o3), this.el = o3, n2.appendChild(o3), o3.dir = this.opts.direction || eQ(o3) || "ltr", this.onMount(), this.el;
      }
      let o2 = this.getTargetPlugin(e11);
      if (o2) return this.uppy.log(`Installing ${s10} to ${o2.id}`), this.parent = o2, this.el = o2.addTarget(t10), this.onMount(), this.el;
      this.uppy.log(`Not installing ${s10}`);
      let a2 = `Invalid target option given to ${s10}.`;
      throw "function" == typeof e11 ? a2 += " The given target is not a Plugin class. Please check that you're not specifying a React Component instead of a plugin. If you are using @uppy/* packages directly, make sure you have only 1 version of @uppy/core installed: run `npm ls @uppy/core` on the command line and verify that all the versions match and are deduped correctly." : a2 += "If you meant to target an HTML element, please make sure that the element exists. Check that the <script> tag initializing Uppy is right before the closing </body> tag at the end of the page. (see https://github.com/transloadit/uppy/issues/1042)\n\nIf you meant to target a plugin, please confirm that your `import` statements or `require` calls are correct.", Error(a2);
    }
    update(e11) {
      if (null != this.el) {
        var t10, i10;
        null == (t10 = (i10 = eZ(this, e1))[e1]) || t10.call(i10, e11);
      }
    }
    unmount() {
      if (this.isTargetDOMEl) {
        var e11;
        null == (e11 = this.el) || e11.remove();
      }
      this.onUnmount();
    }
    onMount() {
    }
    onUnmount() {
    }
  };
  e.s([], 438078);
  let e5 = class extends Error {
    constructor(e10, t10) {
      void 0 === t10 && (t10 = {}), super(e10), this.cause = t10.cause, this.cause && h(this.cause, "isNetworkError") && (this.isNetworkError = this.cause.isNetworkError);
    }
  };
  function e4(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var e3 = 0;
  function e6(e10) {
    return "__private_" + e3++ + "_" + e10;
  }
  function e8(e10) {
    if (null != e10) {
      let t10 = () => this.abort(e10.reason);
      e10.addEventListener("abort", t10, { once: true });
      let i10 = () => {
        e10.removeEventListener("abort", t10);
      };
      this.then(i10, i10);
    }
    return this;
  }
  var e7 = e6("activeRequests"), e9 = e6("queuedHandlers"), te = e6("paused"), tt = e6("pauseTimer"), ti = e6("downLimit"), tr = e6("upperLimit"), ts = e6("rateLimitingTimer"), tn = e6("call"), to = e6("queueNext"), ta = e6("next"), tl = e6("queue"), tu = e6("dequeue"), th = e6("resume"), tp = e6("increaseLimit");
  class td {
    constructor(e10) {
      Object.defineProperty(this, tu, { value: ty }), Object.defineProperty(this, tl, { value: tg }), Object.defineProperty(this, ta, { value: tm }), Object.defineProperty(this, to, { value: tf }), Object.defineProperty(this, tn, { value: tc }), Object.defineProperty(this, e7, { writable: true, value: 0 }), Object.defineProperty(this, e9, { writable: true, value: [] }), Object.defineProperty(this, te, { writable: true, value: false }), Object.defineProperty(this, tt, { writable: true, value: void 0 }), Object.defineProperty(this, ti, { writable: true, value: 1 }), Object.defineProperty(this, tr, { writable: true, value: void 0 }), Object.defineProperty(this, ts, { writable: true, value: void 0 }), Object.defineProperty(this, th, { writable: true, value: () => this.resume() }), Object.defineProperty(this, tp, { writable: true, value: () => {
        if (e4(this, te)[te]) {
          e4(this, ts)[ts] = setTimeout(e4(this, tp)[tp], 0);
          return;
        }
        e4(this, ti)[ti] = this.limit, this.limit = Math.ceil((e4(this, tr)[tr] + e4(this, ti)[ti]) / 2);
        for (let e11 = e4(this, ti)[ti]; e11 <= this.limit; e11++) e4(this, to)[to]();
        e4(this, tr)[tr] - e4(this, ti)[ti] > 3 ? e4(this, ts)[ts] = setTimeout(e4(this, tp)[tp], 2e3) : e4(this, ti)[ti] = Math.floor(e4(this, ti)[ti] / 2);
      } }), "number" != typeof e10 || 0 === e10 ? this.limit = 1 / 0 : this.limit = e10;
    }
    run(e10, t10) {
      return !e4(this, te)[te] && e4(this, e7)[e7] < this.limit ? e4(this, tn)[tn](e10) : e4(this, tl)[tl](e10, t10);
    }
    wrapPromiseFunction(e10, t10) {
      var i10 = this;
      return function() {
        let r10;
        for (var s10 = arguments.length, n2 = Array(s10), o2 = 0; o2 < s10; o2++) n2[o2] = arguments[o2];
        let a2 = new Promise((s11, o3) => {
          r10 = i10.run(() => {
            let t11, i11;
            try {
              i11 = Promise.resolve(e10(...n2));
            } catch (e11) {
              i11 = Promise.reject(e11);
            }
            return i11.then((e11) => {
              t11 ? o3(t11) : (r10.done(), s11(e11));
            }, (e11) => {
              t11 ? o3(t11) : (r10.done(), o3(e11));
            }), (e11) => {
              t11 = Error("Cancelled", { cause: e11 });
            };
          }, t10);
        });
        return a2.abort = (e11) => {
          r10.abort(e11);
        }, a2.abortOn = e8, a2;
      };
    }
    resume() {
      e4(this, te)[te] = false, clearTimeout(e4(this, tt)[tt]);
      for (let e10 = 0; e10 < this.limit; e10++) e4(this, to)[to]();
    }
    pause(e10) {
      void 0 === e10 && (e10 = null), e4(this, te)[te] = true, clearTimeout(e4(this, tt)[tt]), null != e10 && (e4(this, tt)[tt] = setTimeout(e4(this, th)[th], e10));
    }
    rateLimit(e10) {
      clearTimeout(e4(this, ts)[ts]), this.pause(e10), this.limit > 1 && Number.isFinite(this.limit) && (e4(this, tr)[tr] = this.limit - 1, this.limit = e4(this, ti)[ti], e4(this, ts)[ts] = setTimeout(e4(this, tp)[tp], e10));
    }
    get isPaused() {
      return e4(this, te)[te];
    }
  }
  function tc(e10) {
    let t10;
    e4(this, e7)[e7] += 1;
    let i10 = false;
    try {
      t10 = e10();
    } catch (e11) {
      throw e4(this, e7)[e7] -= 1, e11;
    }
    return { abort: (e11) => {
      i10 || (i10 = true, e4(this, e7)[e7] -= 1, t10(e11), e4(this, to)[to]());
    }, done: () => {
      i10 || (i10 = true, e4(this, e7)[e7] -= 1, e4(this, to)[to]());
    } };
  }
  function tf() {
    queueMicrotask(() => e4(this, ta)[ta]());
  }
  function tm() {
    if (e4(this, te)[te] || e4(this, e7)[e7] >= this.limit || 0 === e4(this, e9)[e9].length) return;
    let e10 = e4(this, e9)[e9].shift(), t10 = e4(this, tn)[tn](e10.fn);
    e10.abort = t10.abort, e10.done = t10.done;
  }
  function tg(e10, t10) {
    void 0 === t10 && (t10 = {});
    let i10 = { fn: e10, priority: t10.priority || 0, abort: () => {
      e4(this, tu)[tu](i10);
    }, done: () => {
      throw Error("Cannot mark a queued request as done: this indicates a bug");
    } }, r10 = e4(this, e9)[e9].findIndex((e11) => i10.priority > e11.priority);
    return -1 === r10 ? e4(this, e9)[e9].push(i10) : e4(this, e9)[e9].splice(r10, 0, i10), i10;
  }
  function ty(e10) {
    let t10 = e4(this, e9)[e9].indexOf(e10);
    -1 !== t10 && e4(this, e9)[e9].splice(t10, 1);
  }
  /* @__PURE__ */ Symbol("__queue");
  var tb = e.i(221168);
  let tv = "function" == typeof atob, tw = "function" == typeof btoa, t_ = "function" == typeof tb.Buffer, tk = "function" == typeof TextDecoder ? new TextDecoder() : void 0, tS = "function" == typeof TextEncoder ? new TextEncoder() : void 0, tP = Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="), tO = (l = {}, tP.forEach((e10, t10) => l[e10] = t10), l), tC = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/, tE = String.fromCharCode.bind(String), tA = "function" == typeof Uint8Array.from ? Uint8Array.from.bind(Uint8Array) : (e10) => new Uint8Array(Array.prototype.slice.call(e10, 0)), tx = (e10) => e10.replace(/=/g, "").replace(/[+\/]/g, (e11) => "+" == e11 ? "-" : "_"), tT = tw ? (e10) => btoa(e10) : t_ ? (e10) => tb.Buffer.from(e10, "binary").toString("base64") : (e10) => {
    let t10, i10, r10, s10, n2 = "", o2 = e10.length % 3;
    for (let o3 = 0; o3 < e10.length; ) {
      if ((i10 = e10.charCodeAt(o3++)) > 255 || (r10 = e10.charCodeAt(o3++)) > 255 || (s10 = e10.charCodeAt(o3++)) > 255) throw TypeError("invalid character found");
      n2 += tP[(t10 = i10 << 16 | r10 << 8 | s10) >> 18 & 63] + tP[t10 >> 12 & 63] + tP[t10 >> 6 & 63] + tP[63 & t10];
    }
    return o2 ? n2.slice(0, o2 - 3) + "===".substring(o2) : n2;
  }, tF = t_ ? (e10) => tb.Buffer.from(e10).toString("base64") : (e10) => {
    let t10 = [];
    for (let i10 = 0, r10 = e10.length; i10 < r10; i10 += 4096) t10.push(tE.apply(null, e10.subarray(i10, i10 + 4096)));
    return tT(t10.join(""));
  }, tR = (e10) => {
    if (e10.length < 2) {
      var t10 = e10.charCodeAt(0);
      return t10 < 128 ? e10 : t10 < 2048 ? tE(192 | t10 >>> 6) + tE(128 | 63 & t10) : tE(224 | t10 >>> 12 & 15) + tE(128 | t10 >>> 6 & 63) + tE(128 | 63 & t10);
    }
    var t10 = 65536 + (e10.charCodeAt(0) - 55296) * 1024 + (e10.charCodeAt(1) - 56320);
    return tE(240 | t10 >>> 18 & 7) + tE(128 | t10 >>> 12 & 63) + tE(128 | t10 >>> 6 & 63) + tE(128 | 63 & t10);
  }, tU = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, tD = t_ ? (e10) => tb.Buffer.from(e10, "utf8").toString("base64") : tS ? (e10) => tF(tS.encode(e10)) : (e10) => tT(e10.replace(tU, tR)), tN = (e10, t10 = false) => t10 ? tx(tD(e10)) : tD(e10), tI = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g, tj = (e10) => {
    switch (e10.length) {
      case 4:
        var t10 = ((7 & e10.charCodeAt(0)) << 18 | (63 & e10.charCodeAt(1)) << 12 | (63 & e10.charCodeAt(2)) << 6 | 63 & e10.charCodeAt(3)) - 65536;
        return tE((t10 >>> 10) + 55296) + tE((1023 & t10) + 56320);
      case 3:
        return tE((15 & e10.charCodeAt(0)) << 12 | (63 & e10.charCodeAt(1)) << 6 | 63 & e10.charCodeAt(2));
      default:
        return tE((31 & e10.charCodeAt(0)) << 6 | 63 & e10.charCodeAt(1));
    }
  }, tL = tv ? (e10) => atob(e10.replace(/[^A-Za-z0-9\+\/]/g, "")) : t_ ? (e10) => tb.Buffer.from(e10, "base64").toString("binary") : (e10) => {
    if (e10 = e10.replace(/\s+/g, ""), !tC.test(e10)) throw TypeError("malformed base64.");
    e10 += "==".slice(2 - (3 & e10.length));
    let t10, i10 = "", r10, s10;
    for (let n2 = 0; n2 < e10.length; ) t10 = tO[e10.charAt(n2++)] << 18 | tO[e10.charAt(n2++)] << 12 | (r10 = tO[e10.charAt(n2++)]) << 6 | (s10 = tO[e10.charAt(n2++)]), i10 += 64 === r10 ? tE(t10 >> 16 & 255) : 64 === s10 ? tE(t10 >> 16 & 255, t10 >> 8 & 255) : tE(t10 >> 16 & 255, t10 >> 8 & 255, 255 & t10);
    return i10;
  }, tB = t_ ? (e10) => tA(tb.Buffer.from(e10, "base64")) : (e10) => tA(tL(e10).split("").map((e11) => e11.charCodeAt(0))), tM = t_ ? (e10) => tb.Buffer.from(e10, "base64").toString("utf8") : tk ? (e10) => tk.decode(tB(e10)) : (e10) => tL(e10).replace(tI, tj);
  var tz = e.i(707095);
  function tq(e10) {
    return (tq = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  function t$(e10) {
    var t10 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return (t$ = function(e11) {
      var i10;
      if (null === e11 || (i10 = e11, -1 === Function.toString.call(i10).indexOf("[native code]"))) return e11;
      if ("function" != typeof e11) throw TypeError("Super expression must either be null or a function");
      if (void 0 !== t10) {
        if (t10.has(e11)) return t10.get(e11);
        t10.set(e11, r10);
      }
      function r10() {
        return tH(e11, arguments, tX(this).constructor);
      }
      return r10.prototype = Object.create(e11.prototype, { constructor: { value: r10, enumerable: false, writable: true, configurable: true } }), tW(r10, e11);
    })(e10);
  }
  function tH(e10, t10, i10) {
    return (tH = tV() ? Reflect.construct.bind() : function(e11, t11, i11) {
      var r10 = [null];
      r10.push.apply(r10, t11);
      var s10 = new (Function.bind.apply(e11, r10))();
      return i11 && tW(s10, i11.prototype), s10;
    }).apply(null, arguments);
  }
  function tV() {
    if ("u" < typeof Reflect || !Reflect.construct || Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      })), true;
    } catch (e10) {
      return false;
    }
  }
  function tW(e10, t10) {
    return (tW = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e11, t11) {
      return e11.__proto__ = t11, e11;
    })(e10, t10);
  }
  function tX(e10) {
    return (tX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e11) {
      return e11.__proto__ || Object.getPrototypeOf(e11);
    })(e10);
  }
  var tG = (function(e10) {
    if ("function" != typeof e10 && null !== e10) throw TypeError("Super expression must either be null or a function");
    r10.prototype = Object.create(e10 && e10.prototype, { constructor: { value: r10, writable: true, configurable: true } }), Object.defineProperty(r10, "prototype", { writable: false }), e10 && tW(r10, e10);
    var t10, i10 = (t10 = tV(), function() {
      var e11, i11 = tX(r10);
      return e11 = t10 ? Reflect.construct(i11, arguments, tX(this).constructor) : i11.apply(this, arguments), (function(e12, t11) {
        if (t11 && ("object" === tq(t11) || "function" == typeof t11)) return t11;
        if (void 0 !== t11) throw TypeError("Derived constructors may only return object or undefined");
        var i12 = e12;
        if (void 0 === i12) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return i12;
      })(this, e11);
    });
    function r10(e11) {
      var t11, s10 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, n2 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, o2 = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      if (!(this instanceof r10)) throw TypeError("Cannot call a class as a function");
      if ((t11 = i10.call(this, e11)).originalRequest = n2, t11.originalResponse = o2, t11.causingError = s10, null != s10 && (e11 += ", caused by ".concat(s10.toString())), null != n2) {
        var a2 = n2.getHeader("X-Request-ID") || "n/a", l2 = n2.getMethod(), u2 = n2.getURL(), h2 = o2 ? o2.getStatus() : "n/a", p2 = o2 ? o2.getBody() || "" : "n/a";
        e11 += ", originated from request (method: ".concat(l2, ", url: ").concat(u2, ", response code: ").concat(h2, ", response text: ").concat(p2, ", request id: ").concat(a2, ")");
      }
      return t11.message = e11, t11;
    }
    return Object.defineProperty(r10, "prototype", { writable: false }), r10;
  })(t$(Error));
  function tK(e10) {
  }
  function tY(e10, t10) {
    return (function(e11) {
      if (Array.isArray(e11)) return e11;
    })(e10) || (function(e11, t11) {
      var i10, r10, s10 = null == e11 ? null : "u" > typeof Symbol && e11[Symbol.iterator] || e11["@@iterator"];
      if (null != s10) {
        var n2 = [], o2 = true, a2 = false;
        try {
          for (s10 = s10.call(e11); !(o2 = (i10 = s10.next()).done) && (n2.push(i10.value), !t11 || n2.length !== t11); o2 = true) ;
        } catch (e12) {
          a2 = true, r10 = e12;
        } finally {
          try {
            o2 || null == s10.return || s10.return();
          } finally {
            if (a2) throw r10;
          }
        }
        return n2;
      }
    })(e10, t10) || (function(e11, t11) {
      if (e11) {
        if ("string" == typeof e11) return tQ(e11, t11);
        var i10 = Object.prototype.toString.call(e11).slice(8, -1);
        if ("Object" === i10 && e11.constructor && (i10 = e11.constructor.name), "Map" === i10 || "Set" === i10) return Array.from(e11);
        if ("Arguments" === i10 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i10)) return tQ(e11, t11);
      }
    })(e10, t10) || (function() {
      throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    })();
  }
  function tQ(e10, t10) {
    (null == t10 || t10 > e10.length) && (t10 = e10.length);
    for (var i10 = 0, r10 = Array(t10); i10 < t10; i10++) r10[i10] = e10[i10];
    return r10;
  }
  function tJ(e10, t10) {
    var i10 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var r10 = Object.getOwnPropertySymbols(e10);
      t10 && (r10 = r10.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), i10.push.apply(i10, r10);
    }
    return i10;
  }
  function tZ(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var i10 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? tJ(Object(i10), true).forEach(function(t11) {
        var r10, s10, n2;
        r10 = e10, s10 = t11, n2 = i10[t11], s10 in r10 ? Object.defineProperty(r10, s10, { value: n2, enumerable: true, configurable: true, writable: true }) : r10[s10] = n2;
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(i10)) : tJ(Object(i10)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(i10, t11));
      });
    }
    return e10;
  }
  function t0(e10, t10) {
    for (var i10 = 0; i10 < t10.length; i10++) {
      var r10 = t10[i10];
      r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e10, r10.key, r10);
    }
  }
  var t1 = (function() {
    var e10, t10;
    function i10(e11, t11) {
      if (!(this instanceof i10)) throw TypeError("Cannot call a class as a function");
      "resume" in t11 && console.log("tus: The `resume` option has been removed in tus-js-client v2. Please use the URL storage API instead."), this.options = t11, this.options.chunkSize = Number(this.options.chunkSize), this._urlStorage = this.options.urlStorage, this.file = e11, this.url = null, this._req = null, this._fingerprint = null, this._urlStorageKey = null, this._offset = null, this._aborted = false, this._size = null, this._source = null, this._retryAttempt = 0, this._retryTimeout = null, this._offsetBeforeRetry = 0, this._parallelUploads = null, this._parallelUploadUrls = null;
    }
    return e10 = [{ key: "findPreviousUploads", value: function() {
      var e11 = this;
      return this.options.fingerprint(this.file, this.options).then(function(t11) {
        return e11._urlStorage.findUploadsByFingerprint(t11);
      });
    } }, { key: "resumeFromPreviousUpload", value: function(e11) {
      this.url = e11.uploadUrl || null, this._parallelUploadUrls = e11.parallelUploadUrls || null, this._urlStorageKey = e11.urlStorageKey;
    } }, { key: "start", value: function() {
      var e11 = this, t11 = this.file;
      if (!t11) return void this._emitError(Error("tus: no file or stream to upload provided"));
      if (!this.options.endpoint && !this.options.uploadUrl && !this.url) return void this._emitError(Error("tus: neither an endpoint or an upload URL is provided"));
      var i11 = this.options.retryDelays;
      if (null != i11 && "[object Array]" !== Object.prototype.toString.call(i11)) return void this._emitError(Error("tus: the `retryDelays` option must either be an array or null"));
      if (this.options.parallelUploads > 1) for (var r10 = 0, s10 = ["uploadUrl", "uploadSize", "uploadLengthDeferred"]; r10 < s10.length; r10++) {
        var n2 = s10[r10];
        if (this.options[n2]) return void this._emitError(Error("tus: cannot use the ".concat(n2, " option when parallelUploads is enabled")));
      }
      if (this.options.parallelUploadBoundaries) {
        if (this.options.parallelUploads <= 1) return void this._emitError(Error("tus: cannot use the `parallelUploadBoundaries` option when `parallelUploads` is disabled"));
        if (this.options.parallelUploads !== this.options.parallelUploadBoundaries.length) return void this._emitError(Error("tus: the `parallelUploadBoundaries` must have the same length as the value of `parallelUploads`"));
      }
      this.options.fingerprint(t11, this.options).then(function(i12) {
        return (null == i12 ? tK("No fingerprint was calculated meaning that the upload cannot be stored in the URL storage.") : tK("Calculated fingerprint: ".concat(i12)), e11._fingerprint = i12, e11._source) ? e11._source : e11.options.fileReader.openFile(t11, e11.options.chunkSize);
      }).then(function(t12) {
        if (e11._source = t12, e11.options.uploadLengthDeferred) e11._size = null;
        else if (null != e11.options.uploadSize) {
          if (e11._size = Number(e11.options.uploadSize), Number.isNaN(e11._size)) return void e11._emitError(Error("tus: cannot convert `uploadSize` option into a number"));
        } else if (e11._size = e11._source.size, null == e11._size) return void e11._emitError(Error("tus: cannot automatically derive upload's size from input. Specify it manually using the `uploadSize` option or use the `uploadLengthDeferred` option"));
        e11.options.parallelUploads > 1 || null != e11._parallelUploadUrls ? e11._startParallelUpload() : e11._startSingleUpload();
      }).catch(function(t12) {
        e11._emitError(t12);
      });
    } }, { key: "_startParallelUpload", value: function() {
      var e11, t11, r10 = this, s10 = this._size, n2 = 0;
      this._parallelUploads = [];
      var o2 = null != this._parallelUploadUrls ? this._parallelUploadUrls.length : this.options.parallelUploads, a2 = null != (t11 = this.options.parallelUploadBoundaries) ? t11 : (function(e12, t12) {
        for (var i11 = Math.floor(e12 / t12), r11 = [], s11 = 0; s11 < t12; s11++) r11.push({ start: i11 * s11, end: i11 * (s11 + 1) });
        return r11[t12 - 1].end = e12, r11;
      })(this._source.size, o2);
      this._parallelUploadUrls && a2.forEach(function(e12, t12) {
        e12.uploadUrl = r10._parallelUploadUrls[t12] || null;
      }), this._parallelUploadUrls = Array(a2.length), Promise.all(a2.map(function(e12, t12) {
        var o3 = 0;
        return r10._source.slice(e12.start, e12.end).then(function(l2) {
          var u2 = l2.value;
          return new Promise(function(l3, h2) {
            var p2 = new i10(u2, tZ(tZ({}, r10.options), {}, { uploadUrl: e12.uploadUrl || null, storeFingerprintForResuming: false, removeFingerprintOnSuccess: false, parallelUploads: 1, parallelUploadBoundaries: null, metadata: {}, headers: tZ(tZ({}, r10.options.headers), {}, { "Upload-Concat": "partial" }), onSuccess: l3, onError: h2, onProgress: function(e13) {
              n2 = n2 - o3 + e13, o3 = e13, r10._emitProgress(n2, s10);
            }, onUploadUrlAvailable: function() {
              r10._parallelUploadUrls[t12] = p2.url, r10._parallelUploadUrls.filter(function(e13) {
                return !!e13;
              }).length === a2.length && r10._saveUploadInUrlStorage();
            } }));
            p2.start(), r10._parallelUploads.push(p2);
          });
        });
      })).then(function() {
        (e11 = r10._openRequest("POST", r10.options.endpoint)).setHeader("Upload-Concat", "final;".concat(r10._parallelUploadUrls.join(" ")));
        var t12 = t2(r10.options.metadata);
        return "" !== t12 && e11.setHeader("Upload-Metadata", t12), r10._sendRequest(e11, null);
      }).then(function(t12) {
        if (!t5(t12.getStatus(), 200)) return void r10._emitHttpError(e11, t12, "tus: unexpected response while creating upload");
        var i11 = t12.getHeader("Location");
        null == i11 ? r10._emitHttpError(e11, t12, "tus: invalid or missing Location header") : (r10.url = t8(r10.options.endpoint, i11), tK("Created upload at ".concat(r10.url)), r10._emitSuccess());
      }).catch(function(e12) {
        r10._emitError(e12);
      });
    } }, { key: "_startSingleUpload", value: function() {
      if (this._aborted = false, null != this.url) {
        tK("Resuming upload from previous URL: ".concat(this.url)), this._resumeUpload();
        return;
      }
      if (null != this.options.uploadUrl) {
        tK("Resuming upload from provided URL: ".concat(this.options.uploadUrl)), this.url = this.options.uploadUrl, this._resumeUpload();
        return;
      }
      tK("Creating a new upload"), this._createUpload();
    } }, { key: "abort", value: function(e11) {
      var t11 = this;
      return (null != this._parallelUploads && this._parallelUploads.forEach(function(t12) {
        t12.abort(e11);
      }), null !== this._req && this._req.abort(), this._aborted = true, null != this._retryTimeout && (clearTimeout(this._retryTimeout), this._retryTimeout = null), e11 && null != this.url) ? i10.terminate(this.url, this.options).then(function() {
        return t11._removeFromUrlStorage();
      }) : Promise.resolve();
    } }, { key: "_emitHttpError", value: function(e11, t11, i11, r10) {
      this._emitError(new tG(i11, r10, e11, t11));
    } }, { key: "_emitError", value: function(e11) {
      var t11 = this;
      if (!this._aborted) {
        if (null != this.options.retryDelays && (null != this._offset && this._offset > this._offsetBeforeRetry && (this._retryAttempt = 0), t6(e11, this._retryAttempt, this.options))) {
          var i11 = this.options.retryDelays[this._retryAttempt++];
          this._offsetBeforeRetry = this._offset, this._retryTimeout = setTimeout(function() {
            t11.start();
          }, i11);
          return;
        }
        if ("function" == typeof this.options.onError) this.options.onError(e11);
        else throw e11;
      }
    } }, { key: "_emitSuccess", value: function() {
      this.options.removeFingerprintOnSuccess && this._removeFromUrlStorage(), "function" == typeof this.options.onSuccess && this.options.onSuccess();
    } }, { key: "_emitProgress", value: function(e11, t11) {
      "function" == typeof this.options.onProgress && this.options.onProgress(e11, t11);
    } }, { key: "_emitChunkComplete", value: function(e11, t11, i11) {
      "function" == typeof this.options.onChunkComplete && this.options.onChunkComplete(e11, t11, i11);
    } }, { key: "_createUpload", value: function() {
      var e11, t11 = this;
      if (!this.options.endpoint) return void this._emitError(Error("tus: unable to create upload because no endpoint is provided"));
      var i11 = this._openRequest("POST", this.options.endpoint);
      this.options.uploadLengthDeferred ? i11.setHeader("Upload-Defer-Length", 1) : i11.setHeader("Upload-Length", this._size);
      var r10 = t2(this.options.metadata);
      "" !== r10 && i11.setHeader("Upload-Metadata", r10), this.options.uploadDataDuringCreation && !this.options.uploadLengthDeferred ? (this._offset = 0, e11 = this._addChunkToRequest(i11)) : e11 = this._sendRequest(i11, null), e11.then(function(e12) {
        if (!t5(e12.getStatus(), 200)) return void t11._emitHttpError(i11, e12, "tus: unexpected response while creating upload");
        var r11 = e12.getHeader("Location");
        if (null == r11) return void t11._emitHttpError(i11, e12, "tus: invalid or missing Location header");
        if (t11.url = t8(t11.options.endpoint, r11), tK("Created upload at ".concat(t11.url)), "function" == typeof t11.options.onUploadUrlAvailable && t11.options.onUploadUrlAvailable(), 0 === t11._size) {
          t11._emitSuccess(), t11._source.close();
          return;
        }
        t11._saveUploadInUrlStorage().then(function() {
          t11.options.uploadDataDuringCreation ? t11._handleUploadResponse(i11, e12) : (t11._offset = 0, t11._performUpload());
        });
      }).catch(function(e12) {
        t11._emitHttpError(i11, null, "tus: failed to create upload", e12);
      });
    } }, { key: "_resumeUpload", value: function() {
      var e11 = this, t11 = this._openRequest("HEAD", this.url);
      this._sendRequest(t11, null).then(function(i11) {
        var r10 = i11.getStatus();
        if (!t5(r10, 200)) return 423 === r10 ? void e11._emitHttpError(t11, i11, "tus: upload is currently locked; retry later") : (t5(r10, 400) && e11._removeFromUrlStorage(), e11.options.endpoint) ? (e11.url = null, void e11._createUpload()) : void e11._emitHttpError(t11, i11, "tus: unable to resume upload (new upload cannot be created without an endpoint)");
        var s10 = parseInt(i11.getHeader("Upload-Offset"), 10);
        if (Number.isNaN(s10)) return void e11._emitHttpError(t11, i11, "tus: invalid or missing offset value");
        var n2 = parseInt(i11.getHeader("Upload-Length"), 10);
        Number.isNaN(n2) && !e11.options.uploadLengthDeferred ? e11._emitHttpError(t11, i11, "tus: invalid or missing length value") : ("function" == typeof e11.options.onUploadUrlAvailable && e11.options.onUploadUrlAvailable(), e11._saveUploadInUrlStorage().then(function() {
          if (s10 === n2) {
            e11._emitProgress(n2, n2), e11._emitSuccess();
            return;
          }
          e11._offset = s10, e11._performUpload();
        }));
      }).catch(function(i11) {
        e11._emitHttpError(t11, null, "tus: failed to resume upload", i11);
      });
    } }, { key: "_performUpload", value: function() {
      var e11, t11 = this;
      this._aborted || (this.options.overridePatchMethod ? (e11 = this._openRequest("POST", this.url)).setHeader("X-HTTP-Method-Override", "PATCH") : e11 = this._openRequest("PATCH", this.url), e11.setHeader("Upload-Offset", this._offset), this._addChunkToRequest(e11).then(function(i11) {
        t5(i11.getStatus(), 200) ? t11._handleUploadResponse(e11, i11) : t11._emitHttpError(e11, i11, "tus: unexpected response while uploading chunk");
      }).catch(function(i11) {
        t11._aborted || t11._emitHttpError(e11, null, "tus: failed to upload chunk at offset ".concat(t11._offset), i11);
      }));
    } }, { key: "_addChunkToRequest", value: function(e11) {
      var t11 = this, i11 = this._offset, r10 = this._offset + this.options.chunkSize;
      return e11.setProgressHandler(function(e12) {
        t11._emitProgress(i11 + e12, t11._size);
      }), e11.setHeader("Content-Type", "application/offset+octet-stream"), (1 / 0 === r10 || r10 > this._size) && !this.options.uploadLengthDeferred && (r10 = this._size), this._source.slice(i11, r10).then(function(i12) {
        var r11 = i12.value, s10 = i12.done;
        return (t11.options.uploadLengthDeferred && s10 && (t11._size = t11._offset + (r11 && r11.size ? r11.size : 0), e11.setHeader("Upload-Length", t11._size)), null === r11) ? t11._sendRequest(e11) : (t11._emitProgress(t11._offset, t11._size), t11._sendRequest(e11, r11));
      });
    } }, { key: "_handleUploadResponse", value: function(e11, t11) {
      var i11 = parseInt(t11.getHeader("Upload-Offset"), 10);
      if (Number.isNaN(i11)) return void this._emitHttpError(e11, t11, "tus: invalid or missing offset value");
      if (this._emitProgress(i11, this._size), this._emitChunkComplete(i11 - this._offset, i11, this._size), this._offset = i11, i11 === this._size) {
        this._emitSuccess(), this._source.close();
        return;
      }
      this._performUpload();
    } }, { key: "_openRequest", value: function(e11, t11) {
      var i11 = t4(e11, t11, this.options);
      return this._req = i11, i11;
    } }, { key: "_removeFromUrlStorage", value: function() {
      var e11 = this;
      this._urlStorageKey && (this._urlStorage.removeUpload(this._urlStorageKey).catch(function(t11) {
        e11._emitError(t11);
      }), this._urlStorageKey = null);
    } }, { key: "_saveUploadInUrlStorage", value: function() {
      var e11 = this;
      if (!this.options.storeFingerprintForResuming || !this._fingerprint || null !== this._urlStorageKey) return Promise.resolve();
      var t11 = { size: this._size, metadata: this.options.metadata, creationTime: (/* @__PURE__ */ new Date()).toString() };
      return this._parallelUploads ? t11.parallelUploadUrls = this._parallelUploadUrls : t11.uploadUrl = this.url, this._urlStorage.addUpload(this._fingerprint, t11).then(function(t12) {
        e11._urlStorageKey = t12;
      });
    } }, { key: "_sendRequest", value: function(e11) {
      var t11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return t3(e11, t11, this.options);
    } }], t10 = [{ key: "terminate", value: function(e11) {
      var t11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}, r10 = t4("DELETE", e11, t11);
      return t3(r10, null, t11).then(function(e12) {
        if (204 !== e12.getStatus()) throw new tG("tus: unexpected response while terminating upload", null, r10, e12);
      }).catch(function(s10) {
        if (s10 instanceof tG || (s10 = new tG("tus: failed to terminate upload", s10, r10, null)), !t6(s10, 0, t11)) throw s10;
        var n2 = t11.retryDelays[0], o2 = t11.retryDelays.slice(1), a2 = tZ(tZ({}, t11), {}, { retryDelays: o2 });
        return new Promise(function(e12) {
          return setTimeout(e12, n2);
        }).then(function() {
          return i10.terminate(e11, a2);
        });
      });
    } }], e10 && t0(i10.prototype, e10), t10 && t0(i10, t10), Object.defineProperty(i10, "prototype", { writable: false }), i10;
  })();
  function t2(e10) {
    return Object.entries(e10).map(function(e11) {
      var t10 = tY(e11, 2), i10 = t10[0], r10 = t10[1];
      return "".concat(i10, " ").concat(tN(String(r10)));
    }).join(",");
  }
  function t5(e10, t10) {
    return e10 >= t10 && e10 < t10 + 100;
  }
  function t4(e10, t10, i10) {
    var r10 = i10.httpStack.createRequest(e10, t10);
    if (r10.setHeader("Tus-Resumable", "1.0.0"), Object.entries(i10.headers || {}).forEach(function(e11) {
      var t11 = tY(e11, 2), i11 = t11[0], s11 = t11[1];
      r10.setHeader(i11, s11);
    }), i10.addRequestId) {
      var s10 = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e11) {
        var t11 = 16 * Math.random() | 0;
        return ("x" === e11 ? t11 : 3 & t11 | 8).toString(16);
      });
      r10.setHeader("X-Request-ID", s10);
    }
    return r10;
  }
  function t3(e10, t10, i10) {
    return ("function" == typeof i10.onBeforeRequest ? Promise.resolve(i10.onBeforeRequest(e10)) : Promise.resolve()).then(function() {
      return e10.send(t10).then(function(t11) {
        return ("function" == typeof i10.onAfterResponse ? Promise.resolve(i10.onAfterResponse(e10, t11)) : Promise.resolve()).then(function() {
          return t11;
        });
      });
    });
  }
  function t6(e10, t10, i10) {
    if (null == i10.retryDelays || t10 >= i10.retryDelays.length || null == e10.originalRequest) return false;
    if (i10 && "function" == typeof i10.onShouldRetry) return i10.onShouldRetry(e10, t10, i10);
    var r10, s10 = e10.originalResponse ? e10.originalResponse.getStatus() : 0;
    return (!t5(s10, 400) || 409 === s10 || 423 === s10) && (r10 = true, "u" > typeof window && "navigator" in window && false === window.navigator.onLine && (r10 = false), r10);
  }
  function t8(e10, t10) {
    return new tz.default(t10, e10).toString();
  }
  t1.defaultOptions = { endpoint: null, uploadUrl: null, metadata: {}, fingerprint: null, uploadSize: null, onProgress: null, onChunkComplete: null, onSuccess: null, onError: null, onUploadUrlAvailable: null, overridePatchMethod: false, headers: {}, addRequestId: false, onBeforeRequest: null, onAfterResponse: null, onShouldRetry: null, chunkSize: 1 / 0, retryDelays: [0, 1e3, 3e3, 5e3], parallelUploads: 1, parallelUploadBoundaries: null, storeFingerprintForResuming: true, removeFingerprintOnSuccess: false, uploadLengthDeferred: false, uploadDataDuringCreation: false, urlStorage: null, fileReader: null, httpStack: null };
  var t7 = (function() {
    var e10;
    function t10() {
      if (!(this instanceof t10)) throw TypeError("Cannot call a class as a function");
    }
    return e10 = [{ key: "listAllUploads", value: function() {
      return Promise.resolve([]);
    } }, { key: "findUploadsByFingerprint", value: function(e11) {
      return Promise.resolve([]);
    } }, { key: "removeUpload", value: function(e11) {
      return Promise.resolve();
    } }, { key: "addUpload", value: function(e11, t11) {
      return Promise.resolve(null);
    } }], (function(e11, t11) {
      for (var i10 = 0; i10 < t11.length; i10++) {
        var r10 = t11[i10];
        r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e11, r10.key, r10);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })(), t9 = false;
  try {
    t9 = "localStorage" in window;
    var ie = "tusSupport", it = localStorage.getItem(ie);
    localStorage.setItem(ie, it), null === it && localStorage.removeItem(ie);
  } catch (e10) {
    if (e10.code === e10.SECURITY_ERR || e10.code === e10.QUOTA_EXCEEDED_ERR) t9 = false;
    else throw e10;
  }
  var ii = t9, ir = (function() {
    var e10;
    function t10() {
      if (!(this instanceof t10)) throw TypeError("Cannot call a class as a function");
    }
    return e10 = [{ key: "findAllUploads", value: function() {
      return Promise.resolve(this._findEntries("tus::"));
    } }, { key: "findUploadsByFingerprint", value: function(e11) {
      return Promise.resolve(this._findEntries("tus::".concat(e11, "::")));
    } }, { key: "removeUpload", value: function(e11) {
      return localStorage.removeItem(e11), Promise.resolve();
    } }, { key: "addUpload", value: function(e11, t11) {
      var i10 = Math.round(1e12 * Math.random()), r10 = "tus::".concat(e11, "::").concat(i10);
      return localStorage.setItem(r10, JSON.stringify(t11)), Promise.resolve(r10);
    } }, { key: "_findEntries", value: function(e11) {
      for (var t11 = [], i10 = 0; i10 < localStorage.length; i10++) {
        var r10 = localStorage.key(i10);
        if (0 === r10.indexOf(e11)) try {
          var s10 = JSON.parse(localStorage.getItem(r10));
          s10.urlStorageKey = r10, t11.push(s10);
        } catch (e12) {
        }
      }
      return t11;
    } }], (function(e11, t11) {
      for (var i10 = 0; i10 < t11.length; i10++) {
        var r10 = t11[i10];
        r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e11, r10.key, r10);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function is(e10, t10) {
    if (!(e10 instanceof t10)) throw TypeError("Cannot call a class as a function");
  }
  function io(e10, t10) {
    for (var i10 = 0; i10 < t10.length; i10++) {
      var r10 = t10[i10];
      r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e10, r10.key, r10);
    }
  }
  function ia(e10, t10, i10) {
    return t10 && io(e10.prototype, t10), i10 && io(e10, i10), Object.defineProperty(e10, "prototype", { writable: false }), e10;
  }
  var il = (function() {
    function e10() {
      is(this, e10);
    }
    return ia(e10, [{ key: "createRequest", value: function(e11, t10) {
      return new iu(e11, t10);
    } }, { key: "getName", value: function() {
      return "XHRHttpStack";
    } }]), e10;
  })(), iu = (function() {
    function e10(t10, i10) {
      is(this, e10), this._xhr = new XMLHttpRequest(), this._xhr.open(t10, i10, true), this._method = t10, this._url = i10, this._headers = {};
    }
    return ia(e10, [{ key: "getMethod", value: function() {
      return this._method;
    } }, { key: "getURL", value: function() {
      return this._url;
    } }, { key: "setHeader", value: function(e11, t10) {
      this._xhr.setRequestHeader(e11, t10), this._headers[e11] = t10;
    } }, { key: "getHeader", value: function(e11) {
      return this._headers[e11];
    } }, { key: "setProgressHandler", value: function(e11) {
      "upload" in this._xhr && (this._xhr.upload.onprogress = function(t10) {
        t10.lengthComputable && e11(t10.loaded);
      });
    } }, { key: "send", value: function() {
      var e11 = this, t10 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      return new Promise(function(i10, r10) {
        e11._xhr.onload = function() {
          i10(new ih(e11._xhr));
        }, e11._xhr.onerror = function(e12) {
          r10(e12);
        }, e11._xhr.send(t10);
      });
    } }, { key: "abort", value: function() {
      return this._xhr.abort(), Promise.resolve();
    } }, { key: "getUnderlyingObject", value: function() {
      return this._xhr;
    } }]), e10;
  })(), ih = (function() {
    function e10(t10) {
      is(this, e10), this._xhr = t10;
    }
    return ia(e10, [{ key: "getStatus", value: function() {
      return this._xhr.status;
    } }, { key: "getHeader", value: function(e11) {
      return this._xhr.getResponseHeader(e11);
    } }, { key: "getBody", value: function() {
      return this._xhr.responseText;
    } }, { key: "getUnderlyingObject", value: function() {
      return this._xhr;
    } }]), e10;
  })();
  let ip = function() {
    return "u" > typeof navigator && "string" == typeof navigator.product && "reactnative" === navigator.product.toLowerCase();
  };
  var id = (function() {
    var e10;
    function t10(e11) {
      if (!(this instanceof t10)) throw TypeError("Cannot call a class as a function");
      this._file = e11, this.size = e11.size;
    }
    return e10 = [{ key: "slice", value: function(e11, t11) {
      if ("u" > typeof window && (void 0 !== window.PhoneGap || void 0 !== window.Cordova || void 0 !== window.cordova)) {
        var i10;
        return i10 = this._file.slice(e11, t11), new Promise(function(e12, t12) {
          var r10 = new FileReader();
          r10.onload = function() {
            e12({ value: new Uint8Array(r10.result) });
          }, r10.onerror = function(e13) {
            t12(e13);
          }, r10.readAsArrayBuffer(i10);
        });
      }
      return Promise.resolve({ value: this._file.slice(e11, t11) });
    } }, { key: "close", value: function() {
    } }], (function(e11, t11) {
      for (var i10 = 0; i10 < t11.length; i10++) {
        var r10 = t11[i10];
        r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e11, r10.key, r10);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function ic(e10) {
    return void 0 === e10 ? 0 : void 0 !== e10.size ? e10.size : e10.length;
  }
  var im = (function() {
    var e10;
    function t10(e11) {
      if (!(this instanceof t10)) throw TypeError("Cannot call a class as a function");
      this._buffer = void 0, this._bufferOffset = 0, this._reader = e11, this._done = false;
    }
    return e10 = [{ key: "slice", value: function(e11, t11) {
      return e11 < this._bufferOffset ? Promise.reject(Error("Requested data is before the reader's current offset")) : this._readUntilEnoughDataOrDone(e11, t11);
    } }, { key: "_readUntilEnoughDataOrDone", value: function(e11, t11) {
      var i10 = this, r10 = t11 <= this._bufferOffset + ic(this._buffer);
      if (this._done || r10) {
        var s10 = this._getDataFromBuffer(e11, t11), n2 = null == s10 && this._done;
        return Promise.resolve({ value: s10, done: n2 });
      }
      return this._reader.read().then(function(r11) {
        var s11 = r11.value;
        return r11.done ? i10._done = true : void 0 === i10._buffer ? i10._buffer = s11 : i10._buffer = (function(e12, t12) {
          if (e12.concat) return e12.concat(t12);
          if (e12 instanceof Blob) return new Blob([e12, t12], { type: e12.type });
          if (e12.set) {
            var i11 = new e12.constructor(e12.length + t12.length);
            return i11.set(e12), i11.set(t12, e12.length), i11;
          }
          throw Error("Unknown data type");
        })(i10._buffer, s11), i10._readUntilEnoughDataOrDone(e11, t11);
      });
    } }, { key: "_getDataFromBuffer", value: function(e11, t11) {
      e11 > this._bufferOffset && (this._buffer = this._buffer.slice(e11 - this._bufferOffset), this._bufferOffset = e11);
      var i10 = 0 === ic(this._buffer);
      return this._done && i10 ? null : this._buffer.slice(0, t11 - e11);
    } }, { key: "close", value: function() {
      this._reader.cancel && this._reader.cancel();
    } }], (function(e11, t11) {
      for (var i10 = 0; i10 < t11.length; i10++) {
        var r10 = t11[i10];
        r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e11, r10.key, r10);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })(), ig = (function() {
    var e10;
    function t10() {
      if (!(this instanceof t10)) throw TypeError("Cannot call a class as a function");
    }
    return e10 = [{ key: "openFile", value: function(e11, t11) {
      if (ip() && e11 && void 0 !== e11.uri) {
        var i10;
        return (i10 = e11.uri, new Promise(function(e12, t12) {
          var r10 = new XMLHttpRequest();
          r10.responseType = "blob", r10.onload = function() {
            e12(r10.response);
          }, r10.onerror = function(e13) {
            t12(e13);
          }, r10.open("GET", i10), r10.send();
        })).then(function(e12) {
          return new id(e12);
        }).catch(function(e12) {
          throw Error("tus: cannot fetch `file.uri` as Blob, make sure the uri is correct and accessible. ".concat(e12));
        });
      }
      return "function" == typeof e11.slice && void 0 !== e11.size ? Promise.resolve(new id(e11)) : "function" == typeof e11.read ? Number.isFinite(t11 = Number(t11)) ? Promise.resolve(new im(e11, t11)) : Promise.reject(Error("cannot create source for stream without a finite value for the `chunkSize` option")) : Promise.reject(Error("source object may only be an instance of File, Blob, or Reader in this environment"));
    } }], (function(e11, t11) {
      for (var i10 = 0; i10 < t11.length; i10++) {
        var r10 = t11[i10];
        r10.enumerable = r10.enumerable || false, r10.configurable = true, "value" in r10 && (r10.writable = true), Object.defineProperty(e11, r10.key, r10);
      }
    })(t10.prototype, e10), Object.defineProperty(t10, "prototype", { writable: false }), t10;
  })();
  function iy(e10) {
    return (iy = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e11) {
      return typeof e11;
    } : function(e11) {
      return e11 && "function" == typeof Symbol && e11.constructor === Symbol && e11 !== Symbol.prototype ? "symbol" : typeof e11;
    })(e10);
  }
  function ib(e10, t10) {
    return (ib = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e11, t11) {
      return e11.__proto__ = t11, e11;
    })(e10, t10);
  }
  function iv(e10) {
    return (iv = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e11) {
      return e11.__proto__ || Object.getPrototypeOf(e11);
    })(e10);
  }
  function iw(e10, t10) {
    var i10 = Object.keys(e10);
    if (Object.getOwnPropertySymbols) {
      var r10 = Object.getOwnPropertySymbols(e10);
      t10 && (r10 = r10.filter(function(t11) {
        return Object.getOwnPropertyDescriptor(e10, t11).enumerable;
      })), i10.push.apply(i10, r10);
    }
    return i10;
  }
  function i_(e10) {
    for (var t10 = 1; t10 < arguments.length; t10++) {
      var i10 = null != arguments[t10] ? arguments[t10] : {};
      t10 % 2 ? iw(Object(i10), true).forEach(function(t11) {
        var r10, s10, n2;
        r10 = e10, s10 = t11, n2 = i10[t11], s10 in r10 ? Object.defineProperty(r10, s10, { value: n2, enumerable: true, configurable: true, writable: true }) : r10[s10] = n2;
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e10, Object.getOwnPropertyDescriptors(i10)) : iw(Object(i10)).forEach(function(t11) {
        Object.defineProperty(e10, t11, Object.getOwnPropertyDescriptor(i10, t11));
      });
    }
    return e10;
  }
  var ik = i_(i_({}, t1.defaultOptions), {}, { httpStack: new il(), fileReader: new ig(), urlStorage: ii ? new ir() : new t7(), fingerprint: function(e10, t10) {
    var i10, r10, s10;
    return ip() ? Promise.resolve((i10 = e10, r10 = t10, s10 = i10.exif ? (function(e11) {
      var t11 = 0;
      if (0 === e11.length) return t11;
      for (var i11 = 0; i11 < e11.length; i11++) t11 = (t11 << 5) - t11 + e11.charCodeAt(i11), t11 &= t11;
      return t11;
    })(JSON.stringify(i10.exif)) : "noexif", ["tus-rn", i10.name || "noname", i10.size || "nosize", s10, r10.endpoint].join("/"))) : Promise.resolve(["tus-br", e10.name, e10.type, e10.size, e10.lastModified, t10.endpoint].join("-"));
  } }), iS = (function(e10) {
    if ("function" != typeof e10 && null !== e10) throw TypeError("Super expression must either be null or a function");
    s10.prototype = Object.create(e10 && e10.prototype, { constructor: { value: s10, writable: true, configurable: true } }), Object.defineProperty(s10, "prototype", { writable: false }), e10 && ib(s10, e10);
    var t10, i10, r10 = (t10 = (function() {
      if ("u" < typeof Reflect || !Reflect.construct || Reflect.construct.sham) return false;
      if ("function" == typeof Proxy) return true;
      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        })), true;
      } catch (e11) {
        return false;
      }
    })(), function() {
      var e11, i11 = iv(s10);
      return e11 = t10 ? Reflect.construct(i11, arguments, iv(this).constructor) : i11.apply(this, arguments), (function(e12, t11) {
        if (t11 && ("object" === iy(t11) || "function" == typeof t11)) return t11;
        if (void 0 !== t11) throw TypeError("Derived constructors may only return object or undefined");
        var i12 = e12;
        if (void 0 === i12) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
        return i12;
      })(this, e11);
    });
    function s10() {
      var e11 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null, t11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!(this instanceof s10)) throw TypeError("Cannot call a class as a function");
      return t11 = i_(i_({}, ik), t11), r10.call(this, e11, t11);
    }
    return i10 = [{ key: "terminate", value: function(e11) {
      var t11 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return t11 = i_(i_({}, ik), t11), t1.terminate(e11, t11);
    } }], (function(e11, t11) {
      for (var i11 = 0; i11 < t11.length; i11++) {
        var r11 = t11[i11];
        r11.enumerable = r11.enumerable || false, r11.configurable = true, "value" in r11 && (r11.writable = true), Object.defineProperty(e11, r11.key, r11);
      }
    })(s10, i10), Object.defineProperty(s10, "prototype", { writable: false }), s10;
  })(t1), iP = window, iO = iP.XMLHttpRequest, iC = iP.Blob;
  iO && iC && iC.prototype.slice;
  let iE = class extends Error {
    constructor(e10, t10) {
      void 0 === t10 && (t10 = null), super("This looks like a network error, the endpoint might be blocked by an internet provider or a firewall."), this.cause = e10, this.isNetworkError = true, this.request = t10;
    }
  };
  function iA() {
    return fetch(...arguments).catch((e10) => {
      if ("AbortError" === e10.name) throw e10;
      throw new iE(e10);
    });
  }
  let ix = class extends Error {
    constructor() {
      super("Authorization required"), this.name = "AuthError", this.isAuthError = true;
    }
  };
  function iT(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var iF = 0;
  function iR(e10) {
    return "__private_" + iF++ + "_" + e10;
  }
  async function iU(e10) {
    if (401 === e10.status) throw new ix();
    let t10 = e10.json();
    if (e10.ok) return t10;
    let i10 = `Failed request with status: ${e10.status}. ${e10.statusText}`;
    try {
      let e11 = await t10;
      i10 = e11.message ? `${i10} message: ${e11.message}` : i10, i10 = e11.requestId ? `${i10} request-Id: ${e11.requestId}` : i10;
    } catch {
    }
    throw Error(i10);
  }
  let iD = /* @__PURE__ */ new Map();
  var iN = iR("companionHeaders"), iI = iR("getUrl"), ij = iR("request");
  r = /* @__PURE__ */ Symbol.for("uppy test: getCompanionHeaders");
  class iL {
    constructor(e10, t10) {
      Object.defineProperty(this, ij, { value: iM }), Object.defineProperty(this, iI, { value: iB }), Object.defineProperty(this, iN, { writable: true, value: void 0 }), this.uppy = e10, this.opts = t10, this.onReceiveResponse = this.onReceiveResponse.bind(this), iT(this, iN)[iN] = null == t10 ? void 0 : t10.companionHeaders;
    }
    setCompanionHeaders(e10) {
      iT(this, iN)[iN] = e10;
    }
    [r]() {
      return iT(this, iN)[iN];
    }
    get hostname() {
      let { companion: e10 } = this.uppy.getState(), t10 = this.opts.companionUrl;
      return (e10 && e10[t10] ? e10[t10] : t10).replace(/\/$/, "");
    }
    async headers() {
      return { ...{ Accept: "application/json", "Content-Type": "application/json", "Uppy-Versions": `@uppy/companion-client=${iL.VERSION}` }, ...iT(this, iN)[iN] };
    }
    onReceiveResponse(e10) {
      let { headers: t10 } = e10, i10 = this.uppy.getState().companion || {}, r10 = this.opts.companionUrl;
      t10.has("i-am") && t10.get("i-am") !== i10[r10] && this.uppy.setState({ companion: { ...i10, [r10]: t10.get("i-am") } });
    }
    async preflight(e10) {
      let t10 = iD.get(this.hostname);
      if (null != t10) return t10;
      let i10 = ["accept", "content-type", "uppy-auth-token"], r10 = (async () => {
        try {
          let t11 = (await fetch(iT(this, iI)[iI](e10), { method: "OPTIONS" })).headers.get("access-control-allow-headers");
          if (null == t11 || "*" === t11) return iD.set(this.hostname, i10), i10;
          this.uppy.log(`[CompanionClient] adding allowed preflight headers to companion cache: ${this.hostname} ${t11}`);
          let r11 = t11.split(",").map((e11) => e11.trim().toLowerCase());
          return iD.set(this.hostname, r11), r11;
        } catch (e11) {
          return this.uppy.log(`[CompanionClient] unable to make preflight request ${e11}`, "warning"), iD.delete(this.hostname), i10;
        }
      })();
      return iD.set(this.hostname, r10), r10;
    }
    async preflightAndHeaders(e10) {
      let [t10, i10] = await Promise.all([this.preflight(e10), this.headers()]);
      return Object.fromEntries(Object.entries(i10).filter((e11) => {
        let [i11] = e11;
        return !!t10.includes(i11.toLowerCase()) || (this.uppy.log(`[CompanionClient] excluding disallowed header ${i11}`), false);
      }));
    }
    async get(e10, t10) {
      return void 0 === t10 && (t10 = void 0), "boolean" == typeof t10 && (t10 = { skipPostResponse: t10 }), iT(this, ij)[ij]({ ...t10, path: e10 });
    }
    async post(e10, t10, i10) {
      return void 0 === i10 && (i10 = void 0), "boolean" == typeof i10 && (i10 = { skipPostResponse: i10 }), iT(this, ij)[ij]({ ...i10, path: e10, method: "POST", data: t10 });
    }
    async delete(e10, t10, i10) {
      return void 0 === t10 && (t10 = void 0), "boolean" == typeof i10 && (i10 = { skipPostResponse: i10 }), iT(this, ij)[ij]({ ...i10, path: e10, method: "DELETE", data: t10 });
    }
  }
  function iB(e10) {
    return /^(https?:|)\/\//.test(e10) ? e10 : `${this.hostname}/${e10}`;
  }
  async function iM(e10) {
    let { path: t10, method: i10 = "GET", data: r10, skipPostResponse: s10, signal: n2 } = e10;
    try {
      let e11 = await this.preflightAndHeaders(t10), o2 = await iA(iT(this, iI)[iI](t10), { method: i10, signal: n2, headers: e11, credentials: this.opts.companionCookiesRule || "same-origin", body: r10 ? JSON.stringify(r10) : null });
      return s10 || this.onReceiveResponse(o2), iU(o2);
    } catch (e11) {
      if (null != e11 && e11.isAuthError) throw e11;
      throw new e5(`Could not ${i10} ${iT(this, iI)[iI](t10)}`, { cause: e11 });
    }
  }
  iL.VERSION = "3.1.1", e.s(["getItem", 0, function(e10) {
    return Promise.resolve(localStorage.getItem(e10));
  }, "removeItem", 0, function(e10) {
    return new Promise((t10) => {
      localStorage.removeItem(e10), t10();
    });
  }, "setItem", 0, function(e10, t10) {
    return new Promise((i10) => {
      localStorage.setItem(e10, t10), i10();
    });
  }], 449325);
  var iz = e.i(449325);
  class iq extends iL {
    constructor(e10, t10) {
      super(e10, t10), this.provider = t10.provider, this.id = this.provider, this.name = this.opts.name || this.id.split("-").map((e11) => e11.charAt(0).toUpperCase() + e11.slice(1)).join(" "), this.pluginId = this.opts.pluginId, this.tokenKey = `companion-${this.pluginId}-auth-token`, this.companionKeysParams = this.opts.companionKeysParams, this.preAuthToken = null;
    }
    async headers() {
      let [e10, t10] = await Promise.all([super.headers(), this.getAuthToken()]), i10 = {};
      return t10 && (i10["uppy-auth-token"] = t10), this.companionKeysParams && (i10["uppy-credentials-params"] = btoa(JSON.stringify({ params: this.companionKeysParams }))), { ...e10, ...i10 };
    }
    onReceiveResponse(e10) {
      super.onReceiveResponse(e10);
      let t10 = this.uppy.getPlugin(this.pluginId), i10 = t10.getPluginState().authenticated ? 401 !== e10.status : e10.status < 400;
      return t10.setPluginState({ authenticated: i10 }), e10;
    }
    setAuthToken(e10) {
      return this.uppy.getPlugin(this.pluginId).storage.setItem(this.tokenKey, e10);
    }
    getAuthToken() {
      return this.uppy.getPlugin(this.pluginId).storage.getItem(this.tokenKey);
    }
    async ensurePreAuth() {
      if (this.companionKeysParams && !this.preAuthToken && (await this.fetchPreAuthToken(), !this.preAuthToken)) throw Error("Could not load authentication data required for third-party login. Please try again later.");
    }
    authUrl(e10) {
      void 0 === e10 && (e10 = {});
      let t10 = new URLSearchParams(e10);
      return this.preAuthToken && t10.set("uppyPreAuthToken", this.preAuthToken), `${this.hostname}/${this.id}/connect?${t10}`;
    }
    fileUrl(e10) {
      return `${this.hostname}/${this.id}/get/${e10}`;
    }
    async fetchPreAuthToken() {
      if (this.companionKeysParams) try {
        let e10 = await this.post(`${this.id}/preauth/`, { params: this.companionKeysParams });
        this.preAuthToken = e10.token;
      } catch (e10) {
        this.uppy.log(`[CompanionClient] unable to fetch preAuthToken ${e10}`, "warning");
      }
    }
    list(e10) {
      return this.get(`${this.id}/list/${e10 || ""}`);
    }
    logout() {
      return this.get(`${this.id}/logout`).then((e10) => Promise.all([e10, this.uppy.getPlugin(this.pluginId).storage.removeItem(this.tokenKey)])).then((e10) => {
        let [t10] = e10;
        return t10;
      });
    }
    static initPlugin(e10, t10, i10) {
      if (e10.type = "acquirer", e10.files = [], i10 && (e10.opts = { ...i10, ...t10 }), t10.serverUrl || t10.serverPattern) throw Error("`serverUrl` and `serverPattern` have been renamed to `companionUrl` and `companionAllowedHosts` respectively in the 0.30.5 release. Please consult the docs (for example, https://uppy.io/docs/instagram/ for the Instagram plugin) and use the updated options.`");
      if (t10.companionAllowedHosts) {
        let i11 = t10.companionAllowedHosts;
        if ("string" != typeof i11 && !Array.isArray(i11) && !(i11 instanceof RegExp)) throw TypeError(`${e10.id}: the option "companionAllowedHosts" must be one of string, Array, RegExp`);
        e10.opts.companionAllowedHosts = i11;
      } else /^(?!https?:\/\/).*$/i.test(t10.companionUrl) ? e10.opts.companionAllowedHosts = `https://${t10.companionUrl.replace(/^\/\//, "")}` : e10.opts.companionAllowedHosts = new URL(t10.companionUrl).origin;
      e10.storage = e10.opts.storage || iz;
    }
  }
  function i$(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var iH = 0;
  function iV(e10) {
    return "__private_" + iH++ + "_" + e10;
  }
  var iW = iV("queued"), iX = iV("emitter"), iG = iV("isOpen"), iK = iV("socket"), iY = iV("handleMessage");
  s = /* @__PURE__ */ Symbol.for("uppy test: getSocket"), n = /* @__PURE__ */ Symbol.for("uppy test: getQueued");
  class iQ {
    constructor(e10) {
      Object.defineProperty(this, iW, { writable: true, value: [] }), Object.defineProperty(this, iX, { writable: true, value: (0, v.default)() }), Object.defineProperty(this, iG, { writable: true, value: false }), Object.defineProperty(this, iK, { writable: true, value: void 0 }), Object.defineProperty(this, iY, { writable: true, value: (e11) => {
        try {
          let t10 = JSON.parse(e11.data);
          this.emit(t10.action, t10.payload);
        } catch (e12) {
          console.log(e12);
        }
      } }), this.opts = e10, e10 && false === e10.autoOpen || this.open();
    }
    get isOpen() {
      return i$(this, iG)[iG];
    }
    [s]() {
      return i$(this, iK)[iK];
    }
    [n]() {
      return i$(this, iW)[iW];
    }
    open() {
      i$(this, iK)[iK] = new WebSocket(this.opts.target), i$(this, iK)[iK].onopen = () => {
        for (i$(this, iG)[iG] = true; i$(this, iW)[iW].length > 0 && i$(this, iG)[iG]; ) {
          let e10 = i$(this, iW)[iW].shift();
          this.send(e10.action, e10.payload);
        }
      }, i$(this, iK)[iK].onclose = () => {
        i$(this, iG)[iG] = false;
      }, i$(this, iK)[iK].onmessage = i$(this, iY)[iY];
    }
    close() {
      var e10;
      null == (e10 = i$(this, iK)[iK]) || e10.close();
    }
    send(e10, t10) {
      i$(this, iG)[iG] ? i$(this, iK)[iK].send(JSON.stringify({ action: e10, payload: t10 })) : i$(this, iW)[iW].push({ action: e10, payload: t10 });
    }
    on(e10, t10) {
      i$(this, iX)[iX].on(e10, t10);
    }
    emit(e10, t10) {
      i$(this, iX)[iX].emit(e10, t10);
    }
    once(e10, t10) {
      i$(this, iX)[iX].once(e10, t10);
    }
  }
  let iJ = (0, w.default)(function(e10, t10, i10) {
    let { progress: r10, bytesUploaded: s10, bytesTotal: n2 } = t10;
    r10 && (e10.uppy.log(`Upload progress: ${r10}`), e10.uppy.emit("upload-progress", i10, { uploader: e10, bytesUploaded: s10, bytesTotal: n2 }));
  }, 300, { leading: true, trailing: true });
  function iZ(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var i0 = 0;
  function i1(e10) {
    return "__private_" + i0++ + "_" + e10;
  }
  var i2 = i1("emitter"), i5 = i1("events");
  class i4 {
    constructor(e10) {
      Object.defineProperty(this, i2, { writable: true, value: void 0 }), Object.defineProperty(this, i5, { writable: true, value: [] }), iZ(this, i2)[i2] = e10;
    }
    on(e10, t10) {
      return iZ(this, i5)[i5].push([e10, t10]), iZ(this, i2)[i2].on(e10, t10);
    }
    remove() {
      for (let [e10, t10] of iZ(this, i5)[i5].splice(0)) iZ(this, i2)[i2].off(e10, t10);
    }
  }
  function i3(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var i6 = 0;
  function i8(e10) {
    return "__private_" + i6++ + "_" + e10;
  }
  let i7 = { endpoint: "", uploadUrl: null, metadata: {}, uploadSize: null, onProgress: null, onChunkComplete: null, onSuccess: null, onError: null, overridePatchMethod: false, headers: {}, addRequestId: false, chunkSize: 1 / 0, retryDelays: [100, 1e3, 3e3, 5e3], parallelUploads: 1, removeFingerprintOnSuccess: false, uploadLengthDeferred: false, uploadDataDuringCreation: false };
  var i9 = i8("retryDelayIterator"), re = i8("queueRequestSocketToken"), rt = i8("requestSocketToken");
  class ri extends eJ {
    constructor(e10, t10) {
      var i10, r10;
      super(e10, t10), Object.defineProperty(this, i9, { writable: true, value: void 0 }), Object.defineProperty(this, re, { writable: true, value: void 0 }), Object.defineProperty(this, rt, { writable: true, value: async (e11) => {
        let t11 = new (e11.remote.providerOptions.provider ? iq : iL)(this.uppy, e11.remote.providerOptions), i11 = { ...this.opts };
        return e11.tus && Object.assign(i11, e11.tus), (await t11.post(e11.remote.url, { ...e11.remote.body, endpoint: i11.endpoint, uploadUrl: i11.uploadUrl, protocol: "tus", size: e11.data.size, headers: i11.headers, metadata: e11.meta })).token;
      } }), this.type = "uploader", this.id = this.opts.id || "Tus", this.title = "Tus";
      let s10 = { useFastRemoteRetry: true, limit: 20, retryDelays: i7.retryDelays, withCredentials: false };
      if (this.opts = { ...s10, ...t10 }, (null == t10 ? void 0 : t10.allowedMetaFields) === void 0 && "metaFields" in this.opts) throw Error("The `metaFields` option has been renamed to `allowedMetaFields`.");
      if ("autoRetry" in t10) throw Error("The `autoRetry` option was deprecated and has been removed.");
      this.requests = null != (i10 = this.opts.rateLimitedQueue) ? i10 : new td(this.opts.limit), i3(this, i9)[i9] = null == (r10 = this.opts.retryDelays) ? void 0 : r10.values(), this.uploaders = /* @__PURE__ */ Object.create(null), this.uploaderEvents = /* @__PURE__ */ Object.create(null), this.uploaderSockets = /* @__PURE__ */ Object.create(null), this.handleResetProgress = this.handleResetProgress.bind(this), this.handleUpload = this.handleUpload.bind(this), i3(this, re)[re] = this.requests.wrapPromiseFunction(i3(this, rt)[rt], { priority: -1 });
    }
    handleResetProgress() {
      let e10 = { ...this.uppy.getState().files };
      Object.keys(e10).forEach((t10) => {
        if (e10[t10].tus && e10[t10].tus.uploadUrl) {
          let i10 = { ...e10[t10].tus };
          delete i10.uploadUrl, e10[t10] = { ...e10[t10], tus: i10 };
        }
      }), this.uppy.setState({ files: e10 });
    }
    resetUploaderReferences(e10, t10) {
      if (void 0 === t10 && (t10 = {}), this.uploaders[e10]) {
        let i10 = this.uploaders[e10];
        i10.abort(), t10.abort && i10.abort(true), this.uploaders[e10] = null;
      }
      this.uploaderEvents[e10] && (this.uploaderEvents[e10].remove(), this.uploaderEvents[e10] = null), this.uploaderSockets[e10] && (this.uploaderSockets[e10].close(), this.uploaderSockets[e10] = null);
    }
    upload(e10) {
      var t10 = this;
      return this.resetUploaderReferences(e10.id), new Promise((i10, r10) => {
        let s10, n2, o2;
        this.uppy.emit("upload-started", e10);
        let a2 = { ...this.opts, ...e10.tus || {} };
        "function" == typeof a2.headers && (a2.headers = a2.headers(e10));
        let l2 = { ...i7, ...a2 };
        l2.fingerprint = (t11, i11) => "u" > typeof window && (void 0 !== window.PhoneGap || void 0 !== window.Cordova || void 0 !== window.cordova) || "u" > typeof navigator && "string" == typeof navigator.product && "reactnative" === navigator.product.toLowerCase() ? ik.fingerprint(t11, i11) : Promise.resolve(["tus", e10.id, i11.endpoint].join("-")), l2.onBeforeRequest = (t11) => {
          let i11;
          if (t11.getUnderlyingObject().withCredentials = !!a2.withCredentials, "function" == typeof a2.onBeforeRequest && (i11 = a2.onBeforeRequest(t11, e10)), h(s10, "shouldBeRequeued")) {
            let t12;
            if (!s10.shouldBeRequeued) return Promise.reject();
            let r11 = new Promise((e11) => {
              t12 = e11;
            });
            return s10 = this.requests.run(() => (e10.isPaused && s10.abort(), t12(), () => {
            })), Promise.all([r11, i11]);
          }
          return i11;
        }, l2.onError = (t11) => {
          var i11;
          this.uppy.log(t11);
          let n3 = t11.originalRequest ? t11.originalRequest.getUnderlyingObject() : null;
          n3 && (0 !== n3.readyState && 4 !== n3.readyState || 0 === n3.status) && (t11 = new iE(t11, n3)), this.resetUploaderReferences(e10.id), null == (i11 = s10) || i11.abort(), this.uppy.emit("upload-error", e10, t11), r10(t11);
        }, l2.onProgress = (t11, i11) => {
          this.onReceiveUploadUrl(e10, o2.url), this.uppy.emit("upload-progress", e10, { uploader: this, bytesUploaded: t11, bytesTotal: i11 });
        }, l2.onSuccess = () => {
          let t11 = { uploadURL: o2.url };
          this.resetUploaderReferences(e10.id), s10.done(), this.uppy.emit("upload-success", e10, t11), o2.url && this.uppy.log(`Download ${o2.file.name} from ${o2.url}`), i10(o2);
        };
        let u2 = (e11) => {
          var t11, i11;
          let r11 = null == e11 || null == (t11 = e11.originalResponse) ? void 0 : t11.getStatus();
          if (429 === r11) {
            if (!this.requests.isPaused) {
              let e12 = null == (i11 = i3(this, i9)[i9]) ? void 0 : i11.next();
              if (null == e12 || e12.done) return false;
              this.requests.rateLimit(e12.value);
            }
          } else {
            if (r11 > 400 && r11 < 500 && 409 !== r11) return false;
            "u" > typeof navigator && false === navigator.onLine && !this.requests.isPaused && (this.requests.pause(), window.addEventListener("online", () => {
              this.requests.resume();
            }, { once: true }));
          }
          return s10.abort(), s10 = { shouldBeRequeued: true, abort() {
            this.shouldBeRequeued = false;
          }, done() {
            throw Error("Cannot mark a queued request as done: this indicates a bug");
          }, fn() {
            throw Error("Cannot run a queued request: this indicates a bug");
          } }, true;
        };
        null != a2.onShouldRetry ? l2.onShouldRetry = function() {
          for (var e11 = arguments.length, t11 = Array(e11), i11 = 0; i11 < e11; i11++) t11[i11] = arguments[i11];
          return a2.onShouldRetry(...t11, u2);
        } : l2.onShouldRetry = u2;
        let p2 = (e11, t11, i11) => {
          h(e11, t11) && !h(e11, i11) && (e11[i11] = e11[t11]);
        }, d2 = {};
        (Array.isArray(a2.allowedMetaFields) ? a2.allowedMetaFields : Object.keys(e10.meta)).forEach((t11) => {
          d2[t11] = e10.meta[t11];
        }), p2(d2, "type", "filetype"), p2(d2, "name", "filename"), l2.metadata = d2, o2 = new iS(e10.data, l2), this.uploaders[e10.id] = o2, this.uploaderEvents[e10.id] = new i4(this.uppy), n2 = () => (e10.isPaused || o2.start(), () => {
        }), o2.findPreviousUploads().then((t11) => {
          let i11 = t11[0];
          i11 && (this.uppy.log(`[Tus] Resuming upload of ${e10.id} started at ${i11.creationTime}`), o2.resumeFromPreviousUpload(i11));
        }), s10 = this.requests.run(n2), this.onFileRemove(e10.id, (t11) => {
          s10.abort(), this.resetUploaderReferences(e10.id, { abort: !!o2.url }), i10(`upload ${t11} was removed`);
        }), this.onPause(e10.id, (e11) => {
          s10.abort(), e11 ? o2.abort() : s10 = this.requests.run(n2);
        }), this.onPauseAll(e10.id, () => {
          s10.abort(), o2.abort();
        }), this.onCancelAll(e10.id, function(r11) {
          let { reason: n3 } = void 0 === r11 ? {} : r11;
          "user" === n3 && (s10.abort(), t10.resetUploaderReferences(e10.id, { abort: !!o2.url })), i10(`upload ${e10.id} was canceled`);
        }), this.onResumeAll(e10.id, () => {
          s10.abort(), e10.error && o2.abort(), s10 = this.requests.run(n2);
        });
      }).catch((t11) => {
        throw this.uppy.emit("upload-error", e10, t11), t11;
      });
    }
    async uploadRemote(e10) {
      this.resetUploaderReferences(e10.id), e10.progress.uploadStarted && e10.isRestored || this.uppy.emit("upload-started", e10);
      try {
        if (e10.serverToken) return this.connectToServerSocket(e10);
        let t10 = await i3(this, re)[re](e10);
        if (!this.uppy.getState().files[e10.id]) return;
        return this.uppy.setFileState(e10.id, { serverToken: t10 }), this.connectToServerSocket(this.uppy.getFile(e10.id));
      } catch (t10) {
        throw this.uppy.emit("upload-error", e10, t10), t10;
      }
    }
    connectToServerSocket(e10) {
      var t10 = this;
      return new Promise((i10, r10) => {
        var s10;
        let n2, o2, a2, l2 = e10.serverToken, u2 = (s10 = e10.remote.companionUrl, o2 = /^(?:https?:\/\/|\/\/)?(?:[^@\n]+@)?(?:www\.)?([^\n]+)/i.exec(s10)[1], a2 = /^http:\/\//i.test(s10) ? "ws" : "wss", `${a2}://${o2}`), h2 = new iQ({ target: `${u2}/api/${l2}` });
        this.uploaderSockets[e10.id] = h2, this.uploaderEvents[e10.id] = new i4(this.uppy), this.onFileRemove(e10.id, () => {
          n2.abort(), h2.send("cancel", {}), this.resetUploaderReferences(e10.id), i10(`upload ${e10.id} was removed`);
        }), this.onPause(e10.id, (e11) => {
          e11 ? (n2.abort(), h2.send("pause", {})) : (n2.abort(), n2 = this.requests.run(() => (h2.send("resume", {}), () => {
          })));
        }), this.onPauseAll(e10.id, () => {
          n2.abort(), h2.send("pause", {});
        }), this.onCancelAll(e10.id, function(r11) {
          let { reason: s11 } = void 0 === r11 ? {} : r11;
          "user" === s11 && (n2.abort(), h2.send("cancel", {}), t10.resetUploaderReferences(e10.id)), i10(`upload ${e10.id} was canceled`);
        }), this.onResumeAll(e10.id, () => {
          n2.abort(), e10.error && h2.send("pause", {}), n2 = this.requests.run(() => (h2.send("resume", {}), () => {
          }));
        }), this.onRetry(e10.id, () => {
          h2.isOpen && (h2.send("pause", {}), h2.send("resume", {}));
        }), this.onRetryAll(e10.id, () => {
          h2.isOpen && (h2.send("pause", {}), h2.send("resume", {}));
        }), h2.on("progress", (t11) => iJ(this, t11, e10)), h2.on("error", (t11) => {
          let { message: i11 } = t11.error, s11 = Object.assign(Error(i11), { cause: t11.error });
          this.opts.useFastRemoteRetry ? h2.close() : (this.resetUploaderReferences(e10.id), this.uppy.setFileState(e10.id, { serverToken: null })), this.uppy.emit("upload-error", e10, s11), n2.done(), r10(s11);
        }), h2.on("success", (t11) => {
          let r11 = { uploadURL: t11.url };
          this.uppy.emit("upload-success", e10, r11), this.resetUploaderReferences(e10.id), n2.done(), i10();
        }), n2 = this.requests.run(() => (e10.isPaused && h2.send("pause", {}), () => {
        }));
      });
    }
    onReceiveUploadUrl(e10, t10) {
      let i10 = this.uppy.getFile(e10.id);
      i10 && (i10.tus && i10.tus.uploadUrl === t10 || (this.uppy.log("[Tus] Storing upload url"), this.uppy.setFileState(i10.id, { tus: { ...i10.tus, uploadUrl: t10 } })));
    }
    onFileRemove(e10, t10) {
      this.uploaderEvents[e10].on("file-removed", (i10) => {
        e10 === i10.id && t10(i10.id);
      });
    }
    onPause(e10, t10) {
      this.uploaderEvents[e10].on("upload-pause", (i10, r10) => {
        e10 === i10 && t10(r10);
      });
    }
    onRetry(e10, t10) {
      this.uploaderEvents[e10].on("upload-retry", (i10) => {
        e10 === i10 && t10();
      });
    }
    onRetryAll(e10, t10) {
      this.uploaderEvents[e10].on("retry-all", () => {
        this.uppy.getFile(e10) && t10();
      });
    }
    onPauseAll(e10, t10) {
      this.uploaderEvents[e10].on("pause-all", () => {
        this.uppy.getFile(e10) && t10();
      });
    }
    onCancelAll(e10, t10) {
      var i10 = this;
      this.uploaderEvents[e10].on("cancel-all", function() {
        i10.uppy.getFile(e10) && t10(...arguments);
      });
    }
    onResumeAll(e10, t10) {
      this.uploaderEvents[e10].on("resume-all", () => {
        this.uppy.getFile(e10) && t10();
      });
    }
    uploadFiles(e10) {
      var t10 = e10.map((t11, i11) => {
        let r11 = i11 + 1, s11 = e10.length;
        return "error" in t11 && t11.error ? Promise.reject(Error(t11.error)) : t11.isRemote ? (t11.progress.uploadStarted && t11.isRestored || this.uppy.emit("upload-started", t11), this.uploadRemote(t11, r11, s11)) : (t11.progress.uploadStarted && t11.isRestored || this.uppy.emit("upload-started", t11), this.upload(t11, r11, s11));
      });
      let i10 = [], r10 = [];
      function s10(e11) {
        i10.push(e11);
      }
      function n2(e11) {
        r10.push(e11);
      }
      return Promise.all(t10.map((e11) => e11.then(s10, n2))).then(() => ({ successful: i10, failed: r10 }));
    }
    handleUpload(e10) {
      if (0 === e10.length) return this.uppy.log("[Tus] No files to upload"), Promise.resolve();
      0 === this.opts.limit && this.uppy.log("[Tus] When uploading multiple files at once, consider setting the `limit` option (to `10` for example), to limit the number of concurrent uploads, which helps prevent memory and network issues: https://uppy.io/docs/tus/#limit-0", "warning"), this.uppy.log("[Tus] Uploading...");
      let t10 = e10.map((e11) => this.uppy.getFile(e11));
      return this.uploadFiles(t10).then(() => null);
    }
    install() {
      this.uppy.setState({ capabilities: { ...this.uppy.getState().capabilities, resumableUploads: true } }), this.uppy.addUploader(this.handleUpload), this.uppy.on("reset-progress", this.handleResetProgress);
    }
    uninstall() {
      this.uppy.setState({ capabilities: { ...this.uppy.getState().capabilities, resumableUploads: false } }), this.uppy.removeUploader(this.handleUpload);
    }
  }
  ri.VERSION = "3.0.5";
  var rr = e.i(314205);
  let rs = /* @__PURE__ */ Object.create(null);
  rs.open = "0", rs.close = "1", rs.ping = "2", rs.pong = "3", rs.message = "4", rs.upgrade = "5", rs.noop = "6";
  let rn = /* @__PURE__ */ Object.create(null);
  Object.keys(rs).forEach((e10) => {
    rn[rs[e10]] = e10;
  });
  let ro = { type: "error", data: "parser error" }, ra = "function" == typeof Blob || "u" > typeof Blob && "[object BlobConstructor]" === Object.prototype.toString.call(Blob), rl = "function" == typeof ArrayBuffer, ru = (e10) => "function" == typeof ArrayBuffer.isView ? ArrayBuffer.isView(e10) : e10 && e10.buffer instanceof ArrayBuffer, rh = ({ type: e10, data: t10 }, i10, r10) => {
    if (ra && t10 instanceof Blob) if (i10) return r10(t10);
    else return rp(t10, r10);
    if (rl && (t10 instanceof ArrayBuffer || ru(t10))) if (i10) return r10(t10);
    else return rp(new Blob([t10]), r10);
    return r10(rs[e10] + (t10 || ""));
  }, rp = (e10, t10) => {
    let i10 = new FileReader();
    return i10.onload = function() {
      t10("b" + (i10.result.split(",")[1] || ""));
    }, i10.readAsDataURL(e10);
  };
  function rd(e10) {
    return e10 instanceof Uint8Array ? e10 : e10 instanceof ArrayBuffer ? new Uint8Array(e10) : new Uint8Array(e10.buffer, e10.byteOffset, e10.byteLength);
  }
  let rc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", rf = "u" < typeof Uint8Array ? [] : new Uint8Array(256);
  for (let e10 = 0; e10 < rc.length; e10++) rf[rc.charCodeAt(e10)] = e10;
  let rm = "function" == typeof ArrayBuffer, rg = (e10, t10) => {
    if ("string" != typeof e10) return { type: "message", data: rb(e10, t10) };
    let i10 = e10.charAt(0);
    return "b" === i10 ? { type: "message", data: ry(e10.substring(1), t10) } : rn[i10] ? e10.length > 1 ? { type: rn[i10], data: e10.substring(1) } : { type: rn[i10] } : ro;
  }, ry = (e10, t10) => rm ? rb(((e11) => {
    let t11 = 0.75 * e11.length, i10 = e11.length, r10, s10 = 0, n2, o2, a2, l2;
    "=" === e11[e11.length - 1] && (t11--, "=" === e11[e11.length - 2] && t11--);
    let u2 = new ArrayBuffer(t11), h2 = new Uint8Array(u2);
    for (r10 = 0; r10 < i10; r10 += 4) n2 = rf[e11.charCodeAt(r10)], o2 = rf[e11.charCodeAt(r10 + 1)], a2 = rf[e11.charCodeAt(r10 + 2)], l2 = rf[e11.charCodeAt(r10 + 3)], h2[s10++] = n2 << 2 | o2 >> 4, h2[s10++] = (15 & o2) << 4 | a2 >> 2, h2[s10++] = (3 & a2) << 6 | 63 & l2;
    return u2;
  })(e10), t10) : { base64: true, data: e10 }, rb = (e10, t10) => "blob" === t10 ? e10 instanceof Blob ? e10 : new Blob([e10]) : e10 instanceof ArrayBuffer ? e10 : e10.buffer;
  function rv(e10) {
    return e10.reduce((e11, t10) => e11 + t10.length, 0);
  }
  function rw(e10, t10) {
    if (e10[0].length === t10) return e10.shift();
    let i10 = new Uint8Array(t10), r10 = 0;
    for (let s10 = 0; s10 < t10; s10++) i10[s10] = e10[0][r10++], r10 === e10[0].length && (e10.shift(), r10 = 0);
    return e10.length && r10 < e10[0].length && (e10[0] = e10[0].slice(r10)), i10;
  }
  function r_(e10) {
    if (e10) {
      var t10 = e10;
      for (var i10 in r_.prototype) t10[i10] = r_.prototype[i10];
      return t10;
    }
  }
  r_.prototype.on = r_.prototype.addEventListener = function(e10, t10) {
    return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e10] = this._callbacks["$" + e10] || []).push(t10), this;
  }, r_.prototype.once = function(e10, t10) {
    function i10() {
      this.off(e10, i10), t10.apply(this, arguments);
    }
    return i10.fn = t10, this.on(e10, i10), this;
  }, r_.prototype.off = r_.prototype.removeListener = r_.prototype.removeAllListeners = r_.prototype.removeEventListener = function(e10, t10) {
    if (this._callbacks = this._callbacks || {}, 0 == arguments.length) return this._callbacks = {}, this;
    var i10, r10 = this._callbacks["$" + e10];
    if (!r10) return this;
    if (1 == arguments.length) return delete this._callbacks["$" + e10], this;
    for (var s10 = 0; s10 < r10.length; s10++) if ((i10 = r10[s10]) === t10 || i10.fn === t10) {
      r10.splice(s10, 1);
      break;
    }
    return 0 === r10.length && delete this._callbacks["$" + e10], this;
  }, r_.prototype.emit = function(e10) {
    this._callbacks = this._callbacks || {};
    for (var t10 = Array(arguments.length - 1), i10 = this._callbacks["$" + e10], r10 = 1; r10 < arguments.length; r10++) t10[r10 - 1] = arguments[r10];
    if (i10) {
      i10 = i10.slice(0);
      for (var r10 = 0, s10 = i10.length; r10 < s10; ++r10) i10[r10].apply(this, t10);
    }
    return this;
  }, r_.prototype.emitReserved = r_.prototype.emit, r_.prototype.listeners = function(e10) {
    return this._callbacks = this._callbacks || {}, this._callbacks["$" + e10] || [];
  }, r_.prototype.hasListeners = function(e10) {
    return !!this.listeners(e10).length;
  };
  let rk = "function" == typeof Promise && "function" == typeof Promise.resolve ? (e10) => Promise.resolve().then(e10) : (e10, t10) => t10(e10, 0), rS = "u" > typeof self ? self : "u" > typeof window ? window : Function("return this")();
  function rP(e10, ...t10) {
    return t10.reduce((t11, i10) => (e10.hasOwnProperty(i10) && (t11[i10] = e10[i10]), t11), {});
  }
  let rO = rS.setTimeout, rC = rS.clearTimeout;
  function rE(e10, t10) {
    t10.useNativeTimers ? (e10.setTimeoutFn = rO.bind(rS), e10.clearTimeoutFn = rC.bind(rS)) : (e10.setTimeoutFn = rS.setTimeout.bind(rS), e10.clearTimeoutFn = rS.clearTimeout.bind(rS));
  }
  function rA() {
    return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
  }
  class rx extends Error {
    constructor(e10, t10, i10) {
      super(e10), this.description = t10, this.context = i10, this.type = "TransportError";
    }
  }
  class rT extends r_ {
    constructor(e10) {
      super(), this.writable = false, rE(this, e10), this.opts = e10, this.query = e10.query, this.socket = e10.socket, this.supportsBinary = !e10.forceBase64;
    }
    onError(e10, t10, i10) {
      return super.emitReserved("error", new rx(e10, t10, i10)), this;
    }
    open() {
      return this.readyState = "opening", this.doOpen(), this;
    }
    close() {
      return ("opening" === this.readyState || "open" === this.readyState) && (this.doClose(), this.onClose()), this;
    }
    send(e10) {
      "open" === this.readyState && this.write(e10);
    }
    onOpen() {
      this.readyState = "open", this.writable = true, super.emitReserved("open");
    }
    onData(e10) {
      let t10 = rg(e10, this.socket.binaryType);
      this.onPacket(t10);
    }
    onPacket(e10) {
      super.emitReserved("packet", e10);
    }
    onClose(e10) {
      this.readyState = "closed", super.emitReserved("close", e10);
    }
    pause(e10) {
    }
    createUri(e10, t10 = {}) {
      return e10 + "://" + this._hostname() + this._port() + this.opts.path + this._query(t10);
    }
    _hostname() {
      let e10 = this.opts.hostname;
      return -1 === e10.indexOf(":") ? e10 : "[" + e10 + "]";
    }
    _port() {
      return this.opts.port && (this.opts.secure && 443 !== Number(this.opts.port) || !this.opts.secure && 80 !== Number(this.opts.port)) ? ":" + this.opts.port : "";
    }
    _query(e10) {
      let t10 = (function(e11) {
        let t11 = "";
        for (let i10 in e11) e11.hasOwnProperty(i10) && (t11.length && (t11 += "&"), t11 += encodeURIComponent(i10) + "=" + encodeURIComponent(e11[i10]));
        return t11;
      })(e10);
      return t10.length ? "?" + t10 : "";
    }
  }
  class rF extends rT {
    constructor() {
      super(...arguments), this._polling = false;
    }
    get name() {
      return "polling";
    }
    doOpen() {
      this._poll();
    }
    pause(e10) {
      this.readyState = "pausing";
      let t10 = () => {
        this.readyState = "paused", e10();
      };
      if (this._polling || !this.writable) {
        let e11 = 0;
        this._polling && (e11++, this.once("pollComplete", function() {
          --e11 || t10();
        })), this.writable || (e11++, this.once("drain", function() {
          --e11 || t10();
        }));
      } else t10();
    }
    _poll() {
      this._polling = true, this.doPoll(), this.emitReserved("poll");
    }
    onData(e10) {
      let t10 = (e11) => {
        if ("opening" === this.readyState && "open" === e11.type && this.onOpen(), "close" === e11.type) return this.onClose({ description: "transport closed by the server" }), false;
        this.onPacket(e11);
      };
      ((e11, t11) => {
        let i10 = e11.split(""), r10 = [];
        for (let e12 = 0; e12 < i10.length; e12++) {
          let s10 = rg(i10[e12], t11);
          if (r10.push(s10), "error" === s10.type) break;
        }
        return r10;
      })(e10, this.socket.binaryType).forEach(t10), "closed" !== this.readyState && (this._polling = false, this.emitReserved("pollComplete"), "open" === this.readyState && this._poll());
    }
    doClose() {
      let e10 = () => {
        this.write([{ type: "close" }]);
      };
      "open" === this.readyState ? e10() : this.once("open", e10);
    }
    write(e10) {
      var t10;
      let i10, r10, s10;
      this.writable = false, t10 = (e11) => {
        this.doWrite(e11, () => {
          this.writable = true, this.emitReserved("drain");
        });
      }, r10 = Array(i10 = e10.length), s10 = 0, e10.forEach((e11, n2) => {
        rh(e11, false, (e12) => {
          r10[n2] = e12, ++s10 === i10 && t10(r10.join(""));
        });
      });
    }
    uri() {
      let e10 = this.opts.secure ? "https" : "http", t10 = this.query || {};
      return false !== this.opts.timestampRequests && (t10[this.opts.timestampParam] = rA()), this.supportsBinary || t10.sid || (t10.b64 = 1), this.createUri(e10, t10);
    }
  }
  let rR = false;
  try {
    rR = "u" > typeof XMLHttpRequest && "withCredentials" in new XMLHttpRequest();
  } catch (e10) {
  }
  let rU = rR;
  function rD() {
  }
  class rN extends rF {
    constructor(e10) {
      if (super(e10), "u" > typeof location) {
        let t10 = "https:" === location.protocol, i10 = location.port;
        i10 || (i10 = t10 ? "443" : "80"), this.xd = "u" > typeof location && e10.hostname !== location.hostname || i10 !== e10.port;
      }
    }
    doWrite(e10, t10) {
      let i10 = this.request({ method: "POST", data: e10 });
      i10.on("success", t10), i10.on("error", (e11, t11) => {
        this.onError("xhr post error", e11, t11);
      });
    }
    doPoll() {
      let e10 = this.request();
      e10.on("data", this.onData.bind(this)), e10.on("error", (e11, t10) => {
        this.onError("xhr poll error", e11, t10);
      }), this.pollXhr = e10;
    }
  }
  class rI extends r_ {
    constructor(e10, t10, i10) {
      super(), this.createRequest = e10, rE(this, i10), this._opts = i10, this._method = i10.method || "GET", this._uri = t10, this._data = void 0 !== i10.data ? i10.data : null, this._create();
    }
    _create() {
      var e10;
      let t10 = rP(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
      t10.xdomain = !!this._opts.xd;
      let i10 = this._xhr = this.createRequest(t10);
      try {
        i10.open(this._method, this._uri, true);
        try {
          if (this._opts.extraHeaders) for (let e11 in i10.setDisableHeaderCheck && i10.setDisableHeaderCheck(true), this._opts.extraHeaders) this._opts.extraHeaders.hasOwnProperty(e11) && i10.setRequestHeader(e11, this._opts.extraHeaders[e11]);
        } catch (e11) {
        }
        if ("POST" === this._method) try {
          i10.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch (e11) {
        }
        try {
          i10.setRequestHeader("Accept", "*/*");
        } catch (e11) {
        }
        null == (e10 = this._opts.cookieJar) || e10.addCookies(i10), "withCredentials" in i10 && (i10.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (i10.timeout = this._opts.requestTimeout), i10.onreadystatechange = () => {
          var e11;
          3 === i10.readyState && (null == (e11 = this._opts.cookieJar) || e11.parseCookies(i10.getResponseHeader("set-cookie"))), 4 === i10.readyState && (200 === i10.status || 1223 === i10.status ? this._onLoad() : this.setTimeoutFn(() => {
            this._onError("number" == typeof i10.status ? i10.status : 0);
          }, 0));
        }, i10.send(this._data);
      } catch (e11) {
        this.setTimeoutFn(() => {
          this._onError(e11);
        }, 0);
        return;
      }
      "u" > typeof document && (this._index = rI.requestsCount++, rI.requests[this._index] = this);
    }
    _onError(e10) {
      this.emitReserved("error", e10, this._xhr), this._cleanup(true);
    }
    _cleanup(e10) {
      if (void 0 !== this._xhr && null !== this._xhr) {
        if (this._xhr.onreadystatechange = rD, e10) try {
          this._xhr.abort();
        } catch (e11) {
        }
        "u" > typeof document && delete rI.requests[this._index], this._xhr = null;
      }
    }
    _onLoad() {
      let e10 = this._xhr.responseText;
      null !== e10 && (this.emitReserved("data", e10), this.emitReserved("success"), this._cleanup());
    }
    abort() {
      this._cleanup();
    }
  }
  function rj() {
    for (let e10 in rI.requests) rI.requests.hasOwnProperty(e10) && rI.requests[e10].abort();
  }
  rI.requestsCount = 0, rI.requests = {}, "u" > typeof document && ("function" == typeof attachEvent ? attachEvent("onunload", rj) : "function" == typeof addEventListener && addEventListener("onpagehide" in rS ? "pagehide" : "unload", rj, false));
  let rL = (u = rB({ xdomain: false })) && null !== u.responseType;
  function rB(e10) {
    let t10 = e10.xdomain;
    try {
      if ("u" > typeof XMLHttpRequest && (!t10 || rU)) return new XMLHttpRequest();
    } catch (e11) {
    }
    if (!t10) try {
      return new rS[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch (e11) {
    }
  }
  let rM = "u" > typeof navigator && "string" == typeof navigator.product && "reactnative" === navigator.product.toLowerCase();
  class rz extends rT {
    get name() {
      return "websocket";
    }
    doOpen() {
      let e10 = this.uri(), t10 = this.opts.protocols, i10 = rM ? {} : rP(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
      this.opts.extraHeaders && (i10.headers = this.opts.extraHeaders);
      try {
        this.ws = this.createSocket(e10, t10, i10);
      } catch (e11) {
        return this.emitReserved("error", e11);
      }
      this.ws.binaryType = this.socket.binaryType, this.addEventListeners();
    }
    addEventListeners() {
      this.ws.onopen = () => {
        this.opts.autoUnref && this.ws._socket.unref(), this.onOpen();
      }, this.ws.onclose = (e10) => this.onClose({ description: "websocket connection closed", context: e10 }), this.ws.onmessage = (e10) => this.onData(e10.data), this.ws.onerror = (e10) => this.onError("websocket error", e10);
    }
    write(e10) {
      this.writable = false;
      for (let t10 = 0; t10 < e10.length; t10++) {
        let i10 = e10[t10], r10 = t10 === e10.length - 1;
        rh(i10, this.supportsBinary, (e11) => {
          try {
            this.doWrite(i10, e11);
          } catch (e12) {
          }
          r10 && rk(() => {
            this.writable = true, this.emitReserved("drain");
          }, this.setTimeoutFn);
        });
      }
    }
    doClose() {
      void 0 !== this.ws && (this.ws.onerror = () => {
      }, this.ws.close(), this.ws = null);
    }
    uri() {
      let e10 = this.opts.secure ? "wss" : "ws", t10 = this.query || {};
      return this.opts.timestampRequests && (t10[this.opts.timestampParam] = rA()), this.supportsBinary || (t10.b64 = 1), this.createUri(e10, t10);
    }
  }
  let rq = rS.WebSocket || rS.MozWebSocket, r$ = { websocket: class extends rz {
    createSocket(e10, t10, i10) {
      return rM ? new rq(e10, t10, i10) : t10 ? new rq(e10, t10) : new rq(e10);
    }
    doWrite(e10, t10) {
      this.ws.send(t10);
    }
  }, webtransport: class extends rT {
    get name() {
      return "webtransport";
    }
    doOpen() {
      try {
        this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
      } catch (e10) {
        return this.emitReserved("error", e10);
      }
      this._transport.closed.then(() => {
        this.onClose();
      }).catch((e10) => {
        this.onError("webtransport error", e10);
      }), this._transport.ready.then(() => {
        this._transport.createBidirectionalStream().then((e10) => {
          var t10, i10;
          let r10, s10, n2, l2, u2 = (t10 = Number.MAX_SAFE_INTEGER, i10 = this.socket.binaryType, a || (a = new TextDecoder()), r10 = [], s10 = 0, n2 = -1, l2 = false, new TransformStream({ transform(e11, o2) {
            for (r10.push(e11); ; ) {
              if (0 === s10) {
                if (1 > rv(r10)) break;
                let e12 = rw(r10, 1);
                l2 = (128 & e12[0]) == 128, s10 = (n2 = 127 & e12[0]) < 126 ? 3 : 126 === n2 ? 1 : 2;
              } else if (1 === s10) {
                if (2 > rv(r10)) break;
                let e12 = rw(r10, 2);
                n2 = new DataView(e12.buffer, e12.byteOffset, e12.length).getUint16(0), s10 = 3;
              } else if (2 === s10) {
                if (8 > rv(r10)) break;
                let e12 = rw(r10, 8), t11 = new DataView(e12.buffer, e12.byteOffset, e12.length), i11 = t11.getUint32(0);
                if (i11 > 2097151) {
                  o2.enqueue(ro);
                  break;
                }
                n2 = 4294967296 * i11 + t11.getUint32(4), s10 = 3;
              } else {
                if (rv(r10) < n2) break;
                let e12 = rw(r10, n2);
                o2.enqueue(rg(l2 ? e12 : a.decode(e12), i10)), s10 = 0;
              }
              if (0 === n2 || n2 > t10) {
                o2.enqueue(ro);
                break;
              }
            }
          } })), h2 = e10.readable.pipeThrough(u2).getReader(), p2 = new TransformStream({ transform(e11, t11) {
            var i11;
            i11 = (i12) => {
              let r11, s11 = i12.length;
              if (s11 < 126) new DataView((r11 = new Uint8Array(1)).buffer).setUint8(0, s11);
              else if (s11 < 65536) {
                let e12 = new DataView((r11 = new Uint8Array(3)).buffer);
                e12.setUint8(0, 126), e12.setUint16(1, s11);
              } else {
                let e12 = new DataView((r11 = new Uint8Array(9)).buffer);
                e12.setUint8(0, 127), e12.setBigUint64(1, BigInt(s11));
              }
              e11.data && "string" != typeof e11.data && (r11[0] |= 128), t11.enqueue(r11), t11.enqueue(i12);
            }, ra && e11.data instanceof Blob ? e11.data.arrayBuffer().then(rd).then(i11) : rl && (e11.data instanceof ArrayBuffer || ru(e11.data)) ? i11(rd(e11.data)) : rh(e11, false, (e12) => {
              o || (o = new TextEncoder()), i11(o.encode(e12));
            });
          } });
          p2.readable.pipeTo(e10.writable), this._writer = p2.writable.getWriter();
          let d2 = () => {
            h2.read().then(({ done: e11, value: t11 }) => {
              e11 || (this.onPacket(t11), d2());
            }).catch((e11) => {
            });
          };
          d2();
          let c2 = { type: "open" };
          this.query.sid && (c2.data = `{"sid":"${this.query.sid}"}`), this._writer.write(c2).then(() => this.onOpen());
        });
      });
    }
    write(e10) {
      this.writable = false;
      for (let t10 = 0; t10 < e10.length; t10++) {
        let i10 = e10[t10], r10 = t10 === e10.length - 1;
        this._writer.write(i10).then(() => {
          r10 && rk(() => {
            this.writable = true, this.emitReserved("drain");
          }, this.setTimeoutFn);
        });
      }
    }
    doClose() {
      var e10;
      null == (e10 = this._transport) || e10.close();
    }
  }, polling: class extends rN {
    constructor(e10) {
      super(e10);
      let t10 = e10 && e10.forceBase64;
      this.supportsBinary = rL && !t10;
    }
    request(e10 = {}) {
      return Object.assign(e10, { xd: this.xd }, this.opts), new rI(rB, this.uri(), e10);
    }
  } }, rH = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, rV = ["source", "protocol", "authority", "userInfo", "user", "password", "host", "port", "relative", "path", "directory", "file", "query", "anchor"];
  function rW(e10) {
    var t10, i10;
    let r10, s10;
    if (e10.length > 8e3) throw "URI too long";
    let n2 = e10, o2 = e10.indexOf("["), a2 = e10.indexOf("]");
    -1 != o2 && -1 != a2 && (e10 = e10.substring(0, o2) + e10.substring(o2, a2).replace(/:/g, ";") + e10.substring(a2, e10.length));
    let l2 = rH.exec(e10 || ""), u2 = {}, h2 = 14;
    for (; h2--; ) u2[rV[h2]] = l2[h2] || "";
    return -1 != o2 && -1 != a2 && (u2.source = n2, u2.host = u2.host.substring(1, u2.host.length - 1).replace(/;/g, ":"), u2.authority = u2.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), u2.ipv6uri = true), r10 = (t10 = u2.path).replace(/\/{2,9}/g, "/").split("/"), ("/" == t10.slice(0, 1) || 0 === t10.length) && r10.splice(0, 1), "/" == t10.slice(-1) && r10.splice(r10.length - 1, 1), u2.pathNames = r10, i10 = u2.query, s10 = {}, i10.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(e11, t11, i11) {
      t11 && (s10[t11] = i11);
    }), u2.queryKey = s10, u2;
  }
  let rX = "function" == typeof addEventListener && "function" == typeof removeEventListener, rG = [];
  rX && addEventListener("offline", () => {
    rG.forEach((e10) => e10());
  }, false);
  class rK extends r_ {
    constructor(e10, t10) {
      if (super(), this.binaryType = "arraybuffer", this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, e10 && "object" == typeof e10 && (t10 = e10, e10 = null), e10) {
        let i10 = rW(e10);
        t10.hostname = i10.host, t10.secure = "https" === i10.protocol || "wss" === i10.protocol, t10.port = i10.port, i10.query && (t10.query = i10.query);
      } else t10.host && (t10.hostname = rW(t10.host).host);
      rE(this, t10), this.secure = null != t10.secure ? t10.secure : "u" > typeof location && "https:" === location.protocol, t10.hostname && !t10.port && (t10.port = this.secure ? "443" : "80"), this.hostname = t10.hostname || ("u" > typeof location ? location.hostname : "localhost"), this.port = t10.port || ("u" > typeof location && location.port ? location.port : this.secure ? "443" : "80"), this.transports = [], this._transportsByName = {}, t10.transports.forEach((e11) => {
        let t11 = e11.prototype.name;
        this.transports.push(t11), this._transportsByName[t11] = e11;
      }), this.opts = Object.assign({ path: "/engine.io", agent: false, withCredentials: false, upgrade: true, timestampParam: "t", rememberUpgrade: false, addTrailingSlash: true, rejectUnauthorized: true, perMessageDeflate: { threshold: 1024 }, transportOptions: {}, closeOnBeforeunload: false }, t10), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), "string" == typeof this.opts.query && (this.opts.query = (function(e11) {
        let t11 = {}, i10 = e11.split("&");
        for (let e12 = 0, r10 = i10.length; e12 < r10; e12++) {
          let r11 = i10[e12].split("=");
          t11[decodeURIComponent(r11[0])] = decodeURIComponent(r11[1]);
        }
        return t11;
      })(this.opts.query)), rX && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
        this.transport && (this.transport.removeAllListeners(), this.transport.close());
      }, addEventListener("beforeunload", this._beforeunloadEventListener, false)), "localhost" !== this.hostname && (this._offlineEventListener = () => {
        this._onClose("transport close", { description: "network connection lost" });
      }, rG.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
    }
    createTransport(e10) {
      let t10 = Object.assign({}, this.opts.query);
      t10.EIO = 4, t10.transport = e10, this.id && (t10.sid = this.id);
      let i10 = Object.assign({}, this.opts, { query: t10, socket: this, hostname: this.hostname, secure: this.secure, port: this.port }, this.opts.transportOptions[e10]);
      return new this._transportsByName[e10](i10);
    }
    _open() {
      if (0 === this.transports.length) return void this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      let e10 = this.opts.rememberUpgrade && rK.priorWebsocketSuccess && -1 !== this.transports.indexOf("websocket") ? "websocket" : this.transports[0];
      this.readyState = "opening";
      let t10 = this.createTransport(e10);
      t10.open(), this.setTransport(t10);
    }
    setTransport(e10) {
      this.transport && this.transport.removeAllListeners(), this.transport = e10, e10.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (e11) => this._onClose("transport close", e11));
    }
    onOpen() {
      this.readyState = "open", rK.priorWebsocketSuccess = "websocket" === this.transport.name, this.emitReserved("open"), this.flush();
    }
    _onPacket(e10) {
      if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) switch (this.emitReserved("packet", e10), this.emitReserved("heartbeat"), e10.type) {
        case "open":
          this.onHandshake(JSON.parse(e10.data));
          break;
        case "ping":
          this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
          break;
        case "error":
          let t10 = Error("server error");
          t10.code = e10.data, this._onError(t10);
          break;
        case "message":
          this.emitReserved("data", e10.data), this.emitReserved("message", e10.data);
      }
    }
    onHandshake(e10) {
      this.emitReserved("handshake", e10), this.id = e10.sid, this.transport.query.sid = e10.sid, this._pingInterval = e10.pingInterval, this._pingTimeout = e10.pingTimeout, this._maxPayload = e10.maxPayload, this.onOpen(), "closed" !== this.readyState && this._resetPingTimeout();
    }
    _resetPingTimeout() {
      this.clearTimeoutFn(this._pingTimeoutTimer);
      let e10 = this._pingInterval + this._pingTimeout;
      this._pingTimeoutTime = Date.now() + e10, this._pingTimeoutTimer = this.setTimeoutFn(() => {
        this._onClose("ping timeout");
      }, e10), this.opts.autoUnref && this._pingTimeoutTimer.unref();
    }
    _onDrain() {
      this.writeBuffer.splice(0, this._prevBufferLen), this._prevBufferLen = 0, 0 === this.writeBuffer.length ? this.emitReserved("drain") : this.flush();
    }
    flush() {
      if ("closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
        let e10 = this._getWritablePackets();
        this.transport.send(e10), this._prevBufferLen = e10.length, this.emitReserved("flush");
      }
    }
    _getWritablePackets() {
      if (!(this._maxPayload && "polling" === this.transport.name && this.writeBuffer.length > 1)) return this.writeBuffer;
      let e10 = 1;
      for (let t10 = 0; t10 < this.writeBuffer.length; t10++) {
        let i10 = this.writeBuffer[t10].data;
        if (i10 && (e10 += "string" == typeof i10 ? (function(e11) {
          let t11 = 0, i11 = 0;
          for (let r10 = 0, s10 = e11.length; r10 < s10; r10++) (t11 = e11.charCodeAt(r10)) < 128 ? i11 += 1 : t11 < 2048 ? i11 += 2 : t11 < 55296 || t11 >= 57344 ? i11 += 3 : (r10++, i11 += 4);
          return i11;
        })(i10) : Math.ceil(1.33 * (i10.byteLength || i10.size))), t10 > 0 && e10 > this._maxPayload) return this.writeBuffer.slice(0, t10);
        e10 += 2;
      }
      return this.writeBuffer;
    }
    _hasPingExpired() {
      if (!this._pingTimeoutTime) return true;
      let e10 = Date.now() > this._pingTimeoutTime;
      return e10 && (this._pingTimeoutTime = 0, rk(() => {
        this._onClose("ping timeout");
      }, this.setTimeoutFn)), e10;
    }
    write(e10, t10, i10) {
      return this._sendPacket("message", e10, t10, i10), this;
    }
    send(e10, t10, i10) {
      return this._sendPacket("message", e10, t10, i10), this;
    }
    _sendPacket(e10, t10, i10, r10) {
      if ("function" == typeof t10 && (r10 = t10, t10 = void 0), "function" == typeof i10 && (r10 = i10, i10 = null), "closing" === this.readyState || "closed" === this.readyState) return;
      (i10 = i10 || {}).compress = false !== i10.compress;
      let s10 = { type: e10, data: t10, options: i10 };
      this.emitReserved("packetCreate", s10), this.writeBuffer.push(s10), r10 && this.once("flush", r10), this.flush();
    }
    close() {
      let e10 = () => {
        this._onClose("forced close"), this.transport.close();
      }, t10 = () => {
        this.off("upgrade", t10), this.off("upgradeError", t10), e10();
      }, i10 = () => {
        this.once("upgrade", t10), this.once("upgradeError", t10);
      };
      return ("opening" === this.readyState || "open" === this.readyState) && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
        this.upgrading ? i10() : e10();
      }) : this.upgrading ? i10() : e10()), this;
    }
    _onError(e10) {
      if (rK.priorWebsocketSuccess = false, this.opts.tryAllTransports && this.transports.length > 1 && "opening" === this.readyState) return this.transports.shift(), this._open();
      this.emitReserved("error", e10), this._onClose("transport error", e10);
    }
    _onClose(e10, t10) {
      if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
        if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), rX && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, false), this._offlineEventListener)) {
          let e11 = rG.indexOf(this._offlineEventListener);
          -1 !== e11 && rG.splice(e11, 1);
        }
        this.readyState = "closed", this.id = null, this.emitReserved("close", e10, t10), this.writeBuffer = [], this._prevBufferLen = 0;
      }
    }
  }
  rK.protocol = 4;
  class rY extends rK {
    constructor() {
      super(...arguments), this._upgrades = [];
    }
    onOpen() {
      if (super.onOpen(), "open" === this.readyState && this.opts.upgrade) for (let e10 = 0; e10 < this._upgrades.length; e10++) this._probe(this._upgrades[e10]);
    }
    _probe(e10) {
      let t10 = this.createTransport(e10), i10 = false;
      rK.priorWebsocketSuccess = false;
      let r10 = () => {
        i10 || (t10.send([{ type: "ping", data: "probe" }]), t10.once("packet", (e11) => {
          if (!i10) if ("pong" === e11.type && "probe" === e11.data) {
            if (this.upgrading = true, this.emitReserved("upgrading", t10), !t10) return;
            rK.priorWebsocketSuccess = "websocket" === t10.name, this.transport.pause(() => {
              i10 || "closed" !== this.readyState && (u2(), this.setTransport(t10), t10.send([{ type: "upgrade" }]), this.emitReserved("upgrade", t10), t10 = null, this.upgrading = false, this.flush());
            });
          } else {
            let e12 = Error("probe error");
            e12.transport = t10.name, this.emitReserved("upgradeError", e12);
          }
        }));
      };
      function s10() {
        i10 || (i10 = true, u2(), t10.close(), t10 = null);
      }
      let n2 = (e11) => {
        let i11 = Error("probe error: " + e11);
        i11.transport = t10.name, s10(), this.emitReserved("upgradeError", i11);
      };
      function o2() {
        n2("transport closed");
      }
      function a2() {
        n2("socket closed");
      }
      function l2(e11) {
        t10 && e11.name !== t10.name && s10();
      }
      let u2 = () => {
        t10.removeListener("open", r10), t10.removeListener("error", n2), t10.removeListener("close", o2), this.off("close", a2), this.off("upgrading", l2);
      };
      t10.once("open", r10), t10.once("error", n2), t10.once("close", o2), this.once("close", a2), this.once("upgrading", l2), -1 !== this._upgrades.indexOf("webtransport") && "webtransport" !== e10 ? this.setTimeoutFn(() => {
        i10 || t10.open();
      }, 200) : t10.open();
    }
    onHandshake(e10) {
      this._upgrades = this._filterUpgrades(e10.upgrades), super.onHandshake(e10);
    }
    _filterUpgrades(e10) {
      let t10 = [];
      for (let i10 = 0; i10 < e10.length; i10++) ~this.transports.indexOf(e10[i10]) && t10.push(e10[i10]);
      return t10;
    }
  }
  class rQ extends rY {
    constructor(e10, t10 = {}) {
      let i10 = "object" == typeof e10, r10 = i10 ? { ...e10 } : { ...t10 };
      (!r10.transports || r10.transports && "string" == typeof r10.transports[0]) && (r10.transports = (r10.transports || ["polling", "websocket", "webtransport"]).map((e11) => r$[e11]).filter((e11) => !!e11)), super(i10 ? r10 : e10, r10);
    }
  }
  rQ.protocol;
  let rJ = "function" == typeof ArrayBuffer, rZ = Object.prototype.toString, r0 = "function" == typeof Blob || "u" > typeof Blob && "[object BlobConstructor]" === rZ.call(Blob), r1 = "function" == typeof File || "u" > typeof File && "[object FileConstructor]" === rZ.call(File);
  function r2(e10) {
    return rJ && (e10 instanceof ArrayBuffer || ("function" == typeof ArrayBuffer.isView ? ArrayBuffer.isView(e10) : e10.buffer instanceof ArrayBuffer)) || r0 && e10 instanceof Blob || r1 && e10 instanceof File;
  }
  let r5 = ["connect", "connect_error", "disconnect", "disconnecting", "newListener", "removeListener"];
  (d = c || (c = {}))[d.CONNECT = 0] = "CONNECT", d[d.DISCONNECT = 1] = "DISCONNECT", d[d.EVENT = 2] = "EVENT", d[d.ACK = 3] = "ACK", d[d.CONNECT_ERROR = 4] = "CONNECT_ERROR", d[d.BINARY_EVENT = 5] = "BINARY_EVENT", d[d.BINARY_ACK = 6] = "BINARY_ACK";
  class r4 extends r_ {
    constructor(e10) {
      super(), this.opts = Object.assign({ reviver: void 0, maxAttachments: 10 }, "function" == typeof e10 ? { reviver: e10 } : e10);
    }
    add(e10) {
      let t10;
      if ("string" == typeof e10) {
        if (this.reconstructor) throw Error("got plaintext data when reconstructing a packet");
        let i10 = (t10 = this.decodeString(e10)).type === c.BINARY_EVENT;
        i10 || t10.type === c.BINARY_ACK ? (t10.type = i10 ? c.EVENT : c.ACK, this.reconstructor = new r3(t10)) : super.emitReserved("decoded", t10);
      } else if (r2(e10) || e10.base64) if (this.reconstructor) (t10 = this.reconstructor.takeBinaryData(e10)) && (this.reconstructor = null, super.emitReserved("decoded", t10));
      else throw Error("got binary data when not reconstructing a packet");
      else throw Error("Unknown type: " + e10);
    }
    decodeString(e10) {
      let t10 = 0, i10 = { type: Number(e10.charAt(0)) };
      if (void 0 === c[i10.type]) throw Error("unknown packet type " + i10.type);
      if (i10.type === c.BINARY_EVENT || i10.type === c.BINARY_ACK) {
        let r11 = t10 + 1;
        for (; "-" !== e10.charAt(++t10) && t10 != e10.length; ) ;
        let s10 = e10.substring(r11, t10);
        if (s10 != Number(s10) || "-" !== e10.charAt(t10)) throw Error("Illegal attachments");
        let n2 = Number(s10);
        if (!r6(n2) || n2 < 1) throw Error("Illegal attachments");
        if (n2 > this.opts.maxAttachments) throw Error("too many attachments");
        i10.attachments = n2;
      }
      if ("/" === e10.charAt(t10 + 1)) {
        let r11 = t10 + 1;
        for (; ++t10 && "," !== e10.charAt(t10) && t10 !== e10.length; ) ;
        i10.nsp = e10.substring(r11, t10);
      } else i10.nsp = "/";
      let r10 = e10.charAt(t10 + 1);
      if ("" !== r10 && Number(r10) == r10) {
        let r11 = t10 + 1;
        for (; ++t10; ) {
          let i11 = e10.charAt(t10);
          if (null == i11 || Number(i11) != i11) {
            --t10;
            break;
          }
          if (t10 === e10.length) break;
        }
        i10.id = Number(e10.substring(r11, t10 + 1));
      }
      if (e10.charAt(++t10)) {
        let r11 = this.tryParse(e10.substr(t10));
        if (r4.isPayloadValid(i10.type, r11)) i10.data = r11;
        else throw Error("invalid payload");
      }
      return i10;
    }
    tryParse(e10) {
      try {
        return JSON.parse(e10, this.opts.reviver);
      } catch (e11) {
        return false;
      }
    }
    static isPayloadValid(e10, t10) {
      switch (e10) {
        case c.CONNECT:
          return r8(t10);
        case c.DISCONNECT:
          return void 0 === t10;
        case c.CONNECT_ERROR:
          return "string" == typeof t10 || r8(t10);
        case c.EVENT:
        case c.BINARY_EVENT:
          return Array.isArray(t10) && ("number" == typeof t10[0] || "string" == typeof t10[0] && -1 === r5.indexOf(t10[0]));
        case c.ACK:
        case c.BINARY_ACK:
          return Array.isArray(t10);
      }
    }
    destroy() {
      this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null);
    }
  }
  class r3 {
    constructor(e10) {
      this.packet = e10, this.buffers = [], this.reconPack = e10;
    }
    takeBinaryData(e10) {
      if (this.buffers.push(e10), this.buffers.length === this.reconPack.attachments) {
        var t10, i10;
        let e11 = (t10 = this.reconPack, i10 = this.buffers, t10.data = (function e12(t11, i11) {
          if (!t11) return t11;
          if (t11 && true === t11._placeholder) {
            if ("number" == typeof t11.num && t11.num >= 0 && t11.num < i11.length) return i11[t11.num];
            throw Error("illegal attachments");
          }
          if (Array.isArray(t11)) for (let r10 = 0; r10 < t11.length; r10++) t11[r10] = e12(t11[r10], i11);
          else if ("object" == typeof t11) for (let r10 in t11) Object.prototype.hasOwnProperty.call(t11, r10) && (t11[r10] = e12(t11[r10], i11));
          return t11;
        })(t10.data, i10), delete t10.attachments, t10);
        return this.finishedReconstruction(), e11;
      }
      return null;
    }
    finishedReconstruction() {
      this.reconPack = null, this.buffers = [];
    }
  }
  let r6 = Number.isInteger || function(e10) {
    return "number" == typeof e10 && isFinite(e10) && Math.floor(e10) === e10;
  };
  function r8(e10) {
    return "[object Object]" === Object.prototype.toString.call(e10);
  }
  function r7(e10, t10, i10) {
    return e10.on(t10, i10), function() {
      e10.off(t10, i10);
    };
  }
  e.s(["Decoder", 0, r4, "Encoder", 0, class {
    constructor(e10) {
      this.replacer = e10;
    }
    encode(e10) {
      return (e10.type === c.EVENT || e10.type === c.ACK) && (function e11(t10, i10) {
        if (!t10 || "object" != typeof t10) return false;
        if (Array.isArray(t10)) {
          for (let i11 = 0, r10 = t10.length; i11 < r10; i11++) if (e11(t10[i11])) return true;
          return false;
        }
        if (r2(t10)) return true;
        if (t10.toJSON && "function" == typeof t10.toJSON && 1 == arguments.length) return e11(t10.toJSON(), true);
        for (let i11 in t10) if (Object.prototype.hasOwnProperty.call(t10, i11) && e11(t10[i11])) return true;
        return false;
      })(e10) ? this.encodeAsBinary({ type: e10.type === c.EVENT ? c.BINARY_EVENT : c.BINARY_ACK, nsp: e10.nsp, data: e10.data, id: e10.id }) : [this.encodeAsString(e10)];
    }
    encodeAsString(e10) {
      let t10 = "" + e10.type;
      return (e10.type === c.BINARY_EVENT || e10.type === c.BINARY_ACK) && (t10 += e10.attachments + "-"), e10.nsp && "/" !== e10.nsp && (t10 += e10.nsp + ","), null != e10.id && (t10 += e10.id), null != e10.data && (t10 += JSON.stringify(e10.data, this.replacer)), t10;
    }
    encodeAsBinary(e10) {
      let t10, i10, r10 = (t10 = [], i10 = e10.data, e10.data = (function e11(t11, i11, r11) {
        if (!t11) return t11;
        if (r2(t11)) {
          let e12 = { _placeholder: true, num: i11.length };
          return i11.push(t11), e12;
        }
        if (Array.isArray(t11)) {
          let r12 = Array(t11.length);
          for (let s11 = 0; s11 < t11.length; s11++) r12[s11] = e11(t11[s11], i11);
          return r12;
        }
        if ("object" == typeof t11 && !(t11 instanceof Date)) {
          if (t11.toJSON && "function" == typeof t11.toJSON && !r11) return e11(t11.toJSON(), i11, true);
          let s11 = {};
          for (let r12 in t11) Object.prototype.hasOwnProperty.call(t11, r12) && (s11[r12] = e11(t11[r12], i11));
          return s11;
        }
        return t11;
      })(i10, t10), e10.attachments = t10.length, { packet: e10, buffers: t10 }), s10 = this.encodeAsString(r10.packet), n2 = r10.buffers;
      return n2.unshift(s10), n2;
    }
  }, "PacketType", 0, c, "isPacketValid", 0, function(e10) {
    var t10;
    return "string" == typeof e10.nsp && (void 0 === (t10 = e10.id) || r6(t10)) && (function(e11, t11) {
      switch (e11) {
        case c.CONNECT:
          return void 0 === t11 || r8(t11);
        case c.DISCONNECT:
          return void 0 === t11;
        case c.EVENT:
          return Array.isArray(t11) && ("number" == typeof t11[0] || "string" == typeof t11[0] && -1 === r5.indexOf(t11[0]));
        case c.ACK:
          return Array.isArray(t11);
        case c.CONNECT_ERROR:
          return "string" == typeof t11 || r8(t11);
        default:
          return false;
      }
    })(e10.type, e10.data);
  }, "protocol", 0, 5], 796498);
  let r9 = Object.freeze({ connect: 1, connect_error: 1, disconnect: 1, disconnecting: 1, newListener: 1, removeListener: 1 });
  class se extends r_ {
    constructor(e10, t10, i10) {
      super(), this.connected = false, this.recovered = false, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = e10, this.nsp = t10, i10 && i10.auth && (this.auth = i10.auth), this._opts = Object.assign({}, i10), this.io._autoConnect && this.open();
    }
    get disconnected() {
      return !this.connected;
    }
    subEvents() {
      if (this.subs) return;
      let e10 = this.io;
      this.subs = [r7(e10, "open", this.onopen.bind(this)), r7(e10, "packet", this.onpacket.bind(this)), r7(e10, "error", this.onerror.bind(this)), r7(e10, "close", this.onclose.bind(this))];
    }
    get active() {
      return !!this.subs;
    }
    connect() {
      return this.connected || (this.subEvents(), this.io._reconnecting || this.io.open(), "open" === this.io._readyState && this.onopen()), this;
    }
    open() {
      return this.connect();
    }
    send(...e10) {
      return e10.unshift("message"), this.emit.apply(this, e10), this;
    }
    emit(e10, ...t10) {
      var i10, r10, s10;
      if (r9.hasOwnProperty(e10)) throw Error('"' + e10.toString() + '" is a reserved event name');
      if (t10.unshift(e10), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) return this._addToQueue(t10), this;
      let n2 = { type: c.EVENT, data: t10 };
      if (n2.options = {}, n2.options.compress = false !== this.flags.compress, "function" == typeof t10[t10.length - 1]) {
        let e11 = this.ids++, i11 = t10.pop();
        this._registerAckCallback(e11, i11), n2.id = e11;
      }
      let o2 = null == (r10 = null == (i10 = this.io.engine) ? void 0 : i10.transport) ? void 0 : r10.writable, a2 = this.connected && !(null == (s10 = this.io.engine) ? void 0 : s10._hasPingExpired());
      return this.flags.volatile && !o2 || (a2 ? (this.notifyOutgoingListeners(n2), this.packet(n2)) : this.sendBuffer.push(n2)), this.flags = {}, this;
    }
    _registerAckCallback(e10, t10) {
      var i10;
      let r10 = null != (i10 = this.flags.timeout) ? i10 : this._opts.ackTimeout;
      if (void 0 === r10) {
        this.acks[e10] = t10;
        return;
      }
      let s10 = this.io.setTimeoutFn(() => {
        delete this.acks[e10];
        for (let t11 = 0; t11 < this.sendBuffer.length; t11++) this.sendBuffer[t11].id === e10 && this.sendBuffer.splice(t11, 1);
        t10.call(this, Error("operation has timed out"));
      }, r10), n2 = (...e11) => {
        this.io.clearTimeoutFn(s10), t10.apply(this, e11);
      };
      n2.withError = true, this.acks[e10] = n2;
    }
    emitWithAck(e10, ...t10) {
      return new Promise((i10, r10) => {
        let s10 = (e11, t11) => e11 ? r10(e11) : i10(t11);
        s10.withError = true, t10.push(s10), this.emit(e10, ...t10);
      });
    }
    _addToQueue(e10) {
      let t10;
      "function" == typeof e10[e10.length - 1] && (t10 = e10.pop());
      let i10 = { id: this._queueSeq++, tryCount: 0, pending: false, args: e10, flags: Object.assign({ fromQueue: true }, this.flags) };
      e10.push((e11, ...r10) => (this._queue[0], null !== e11 ? i10.tryCount > this._opts.retries && (this._queue.shift(), t10 && t10(e11)) : (this._queue.shift(), t10 && t10(null, ...r10)), i10.pending = false, this._drainQueue())), this._queue.push(i10), this._drainQueue();
    }
    _drainQueue(e10 = false) {
      if (!this.connected || 0 === this._queue.length) return;
      let t10 = this._queue[0];
      (!t10.pending || e10) && (t10.pending = true, t10.tryCount++, this.flags = t10.flags, this.emit.apply(this, t10.args));
    }
    packet(e10) {
      e10.nsp = this.nsp, this.io._packet(e10);
    }
    onopen() {
      "function" == typeof this.auth ? this.auth((e10) => {
        this._sendConnectPacket(e10);
      }) : this._sendConnectPacket(this.auth);
    }
    _sendConnectPacket(e10) {
      this.packet({ type: c.CONNECT, data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, e10) : e10 });
    }
    onerror(e10) {
      this.connected || this.emitReserved("connect_error", e10);
    }
    onclose(e10, t10) {
      this.connected = false, delete this.id, this.emitReserved("disconnect", e10, t10), this._clearAcks();
    }
    _clearAcks() {
      Object.keys(this.acks).forEach((e10) => {
        if (!this.sendBuffer.some((t10) => String(t10.id) === e10)) {
          let t10 = this.acks[e10];
          delete this.acks[e10], t10.withError && t10.call(this, Error("socket has been disconnected"));
        }
      });
    }
    onpacket(e10) {
      if (e10.nsp === this.nsp) switch (e10.type) {
        case c.CONNECT:
          e10.data && e10.data.sid ? this.onconnect(e10.data.sid, e10.data.pid) : this.emitReserved("connect_error", Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case c.EVENT:
        case c.BINARY_EVENT:
          this.onevent(e10);
          break;
        case c.ACK:
        case c.BINARY_ACK:
          this.onack(e10);
          break;
        case c.DISCONNECT:
          this.ondisconnect();
          break;
        case c.CONNECT_ERROR:
          this.destroy();
          let t10 = Error(e10.data.message);
          t10.data = e10.data.data, this.emitReserved("connect_error", t10);
      }
    }
    onevent(e10) {
      let t10 = e10.data || [];
      null != e10.id && t10.push(this.ack(e10.id)), this.connected ? this.emitEvent(t10) : this.receiveBuffer.push(Object.freeze(t10));
    }
    emitEvent(e10) {
      if (this._anyListeners && this._anyListeners.length) for (let t10 of this._anyListeners.slice()) t10.apply(this, e10);
      super.emit.apply(this, e10), this._pid && e10.length && "string" == typeof e10[e10.length - 1] && (this._lastOffset = e10[e10.length - 1]);
    }
    ack(e10) {
      let t10 = this, i10 = false;
      return function(...r10) {
        i10 || (i10 = true, t10.packet({ type: c.ACK, id: e10, data: r10 }));
      };
    }
    onack(e10) {
      let t10 = this.acks[e10.id];
      "function" == typeof t10 && (delete this.acks[e10.id], t10.withError && e10.data.unshift(null), t10.apply(this, e10.data));
    }
    onconnect(e10, t10) {
      this.id = e10, this.recovered = t10 && this._pid === t10, this._pid = t10, this.connected = true, this.emitBuffered(), this._drainQueue(true), this.emitReserved("connect");
    }
    emitBuffered() {
      this.receiveBuffer.forEach((e10) => this.emitEvent(e10)), this.receiveBuffer = [], this.sendBuffer.forEach((e10) => {
        this.notifyOutgoingListeners(e10), this.packet(e10);
      }), this.sendBuffer = [];
    }
    ondisconnect() {
      this.destroy(), this.onclose("io server disconnect");
    }
    destroy() {
      this.subs && (this.subs.forEach((e10) => e10()), this.subs = void 0), this.io._destroy(this);
    }
    disconnect() {
      return this.connected && this.packet({ type: c.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
    }
    close() {
      return this.disconnect();
    }
    compress(e10) {
      return this.flags.compress = e10, this;
    }
    get volatile() {
      return this.flags.volatile = true, this;
    }
    timeout(e10) {
      return this.flags.timeout = e10, this;
    }
    onAny(e10) {
      return this._anyListeners = this._anyListeners || [], this._anyListeners.push(e10), this;
    }
    prependAny(e10) {
      return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(e10), this;
    }
    offAny(e10) {
      if (!this._anyListeners) return this;
      if (e10) {
        let t10 = this._anyListeners;
        for (let i10 = 0; i10 < t10.length; i10++) if (e10 === t10[i10]) {
          t10.splice(i10, 1);
          break;
        }
      } else this._anyListeners = [];
      return this;
    }
    listenersAny() {
      return this._anyListeners || [];
    }
    onAnyOutgoing(e10) {
      return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(e10), this;
    }
    prependAnyOutgoing(e10) {
      return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(e10), this;
    }
    offAnyOutgoing(e10) {
      if (!this._anyOutgoingListeners) return this;
      if (e10) {
        let t10 = this._anyOutgoingListeners;
        for (let i10 = 0; i10 < t10.length; i10++) if (e10 === t10[i10]) {
          t10.splice(i10, 1);
          break;
        }
      } else this._anyOutgoingListeners = [];
      return this;
    }
    listenersAnyOutgoing() {
      return this._anyOutgoingListeners || [];
    }
    notifyOutgoingListeners(e10) {
      if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) for (let t10 of this._anyOutgoingListeners.slice()) t10.apply(this, e10.data);
    }
  }
  var st = e.i(796498);
  function si(e10) {
    e10 = e10 || {}, this.ms = e10.min || 100, this.max = e10.max || 1e4, this.factor = e10.factor || 2, this.jitter = e10.jitter > 0 && e10.jitter <= 1 ? e10.jitter : 0, this.attempts = 0;
  }
  si.prototype.duration = function() {
    var e10 = this.ms * Math.pow(this.factor, this.attempts++);
    if (this.jitter) {
      var t10 = Math.random(), i10 = Math.floor(t10 * this.jitter * e10);
      e10 = (1 & Math.floor(10 * t10)) == 0 ? e10 - i10 : e10 + i10;
    }
    return 0 | Math.min(e10, this.max);
  }, si.prototype.reset = function() {
    this.attempts = 0;
  }, si.prototype.setMin = function(e10) {
    this.ms = e10;
  }, si.prototype.setMax = function(e10) {
    this.max = e10;
  }, si.prototype.setJitter = function(e10) {
    this.jitter = e10;
  };
  class sr extends r_ {
    constructor(e10, t10) {
      var i10;
      super(), this.nsps = {}, this.subs = [], e10 && "object" == typeof e10 && (t10 = e10, e10 = void 0), (t10 = t10 || {}).path = t10.path || "/socket.io", this.opts = t10, rE(this, t10), this.reconnection(false !== t10.reconnection), this.reconnectionAttempts(t10.reconnectionAttempts || 1 / 0), this.reconnectionDelay(t10.reconnectionDelay || 1e3), this.reconnectionDelayMax(t10.reconnectionDelayMax || 5e3), this.randomizationFactor(null != (i10 = t10.randomizationFactor) ? i10 : 0.5), this.backoff = new si({ min: this.reconnectionDelay(), max: this.reconnectionDelayMax(), jitter: this.randomizationFactor() }), this.timeout(null == t10.timeout ? 2e4 : t10.timeout), this._readyState = "closed", this.uri = e10;
      let r10 = t10.parser || st;
      this.encoder = new r10.Encoder(), this.decoder = new r10.Decoder(), this._autoConnect = false !== t10.autoConnect, this._autoConnect && this.open();
    }
    reconnection(e10) {
      return arguments.length ? (this._reconnection = !!e10, e10 || (this.skipReconnect = true), this) : this._reconnection;
    }
    reconnectionAttempts(e10) {
      return void 0 === e10 ? this._reconnectionAttempts : (this._reconnectionAttempts = e10, this);
    }
    reconnectionDelay(e10) {
      var t10;
      return void 0 === e10 ? this._reconnectionDelay : (this._reconnectionDelay = e10, null == (t10 = this.backoff) || t10.setMin(e10), this);
    }
    randomizationFactor(e10) {
      var t10;
      return void 0 === e10 ? this._randomizationFactor : (this._randomizationFactor = e10, null == (t10 = this.backoff) || t10.setJitter(e10), this);
    }
    reconnectionDelayMax(e10) {
      var t10;
      return void 0 === e10 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = e10, null == (t10 = this.backoff) || t10.setMax(e10), this);
    }
    timeout(e10) {
      return arguments.length ? (this._timeout = e10, this) : this._timeout;
    }
    maybeReconnectOnOpen() {
      !this._reconnecting && this._reconnection && 0 === this.backoff.attempts && this.reconnect();
    }
    open(e10) {
      if (~this._readyState.indexOf("open")) return this;
      this.engine = new rQ(this.uri, this.opts);
      let t10 = this.engine, i10 = this;
      this._readyState = "opening", this.skipReconnect = false;
      let r10 = r7(t10, "open", function() {
        i10.onopen(), e10 && e10();
      }), s10 = (t11) => {
        this.cleanup(), this._readyState = "closed", this.emitReserved("error", t11), e10 ? e10(t11) : this.maybeReconnectOnOpen();
      }, n2 = r7(t10, "error", s10);
      if (false !== this._timeout) {
        let e11 = this._timeout, i11 = this.setTimeoutFn(() => {
          r10(), s10(Error("timeout")), t10.close();
        }, e11);
        this.opts.autoUnref && i11.unref(), this.subs.push(() => {
          this.clearTimeoutFn(i11);
        });
      }
      return this.subs.push(r10), this.subs.push(n2), this;
    }
    connect(e10) {
      return this.open(e10);
    }
    onopen() {
      this.cleanup(), this._readyState = "open", this.emitReserved("open");
      let e10 = this.engine;
      this.subs.push(r7(e10, "ping", this.onping.bind(this)), r7(e10, "data", this.ondata.bind(this)), r7(e10, "error", this.onerror.bind(this)), r7(e10, "close", this.onclose.bind(this)), r7(this.decoder, "decoded", this.ondecoded.bind(this)));
    }
    onping() {
      this.emitReserved("ping");
    }
    ondata(e10) {
      try {
        this.decoder.add(e10);
      } catch (e11) {
        this.onclose("parse error", e11);
      }
    }
    ondecoded(e10) {
      rk(() => {
        this.emitReserved("packet", e10);
      }, this.setTimeoutFn);
    }
    onerror(e10) {
      this.emitReserved("error", e10);
    }
    socket(e10, t10) {
      let i10 = this.nsps[e10];
      return i10 ? this._autoConnect && !i10.active && i10.connect() : (i10 = new se(this, e10, t10), this.nsps[e10] = i10), i10;
    }
    _destroy(e10) {
      for (let e11 of Object.keys(this.nsps)) if (this.nsps[e11].active) return;
      this._close();
    }
    _packet(e10) {
      let t10 = this.encoder.encode(e10);
      for (let i10 = 0; i10 < t10.length; i10++) this.engine.write(t10[i10], e10.options);
    }
    cleanup() {
      this.subs.forEach((e10) => e10()), this.subs.length = 0, this.decoder.destroy();
    }
    _close() {
      this.skipReconnect = true, this._reconnecting = false, this.onclose("forced close");
    }
    disconnect() {
      return this._close();
    }
    onclose(e10, t10) {
      var i10;
      this.cleanup(), null == (i10 = this.engine) || i10.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", e10, t10), this._reconnection && !this.skipReconnect && this.reconnect();
    }
    reconnect() {
      if (this._reconnecting || this.skipReconnect) return this;
      let e10 = this;
      if (this.backoff.attempts >= this._reconnectionAttempts) this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = false;
      else {
        let t10 = this.backoff.duration();
        this._reconnecting = true;
        let i10 = this.setTimeoutFn(() => {
          e10.skipReconnect || (this.emitReserved("reconnect_attempt", e10.backoff.attempts), e10.skipReconnect || e10.open((t11) => {
            t11 ? (e10._reconnecting = false, e10.reconnect(), this.emitReserved("reconnect_error", t11)) : e10.onreconnect();
          }));
        }, t10);
        this.opts.autoUnref && i10.unref(), this.subs.push(() => {
          this.clearTimeoutFn(i10);
        });
      }
    }
    onreconnect() {
      let e10 = this.backoff.attempts;
      this._reconnecting = false, this.backoff.reset(), this.emitReserved("reconnect", e10);
    }
  }
  let ss = {};
  function sn(e10, t10) {
    let i10;
    "object" == typeof e10 && (t10 = e10, e10 = void 0);
    let r10 = (function(e11, t11 = "", i11) {
      let r11 = e11;
      i11 = i11 || "u" > typeof location && location, null == e11 && (e11 = i11.protocol + "//" + i11.host), "string" == typeof e11 && ("/" === e11.charAt(0) && (e11 = "/" === e11.charAt(1) ? i11.protocol + e11 : i11.host + e11), /^(https?|wss?):\/\//.test(e11) || (e11 = void 0 !== i11 ? i11.protocol + "//" + e11 : "https://" + e11), r11 = rW(e11)), !r11.port && (/^(http|ws)$/.test(r11.protocol) ? r11.port = "80" : /^(http|ws)s$/.test(r11.protocol) && (r11.port = "443")), r11.path = r11.path || "/";
      let s11 = -1 !== r11.host.indexOf(":") ? "[" + r11.host + "]" : r11.host;
      return r11.id = r11.protocol + "://" + s11 + ":" + r11.port + t11, r11.href = r11.protocol + "://" + s11 + (i11 && i11.port === r11.port ? "" : ":" + r11.port), r11;
    })(e10, (t10 = t10 || {}).path || "/socket.io"), s10 = r10.source, n2 = r10.id, o2 = r10.path, a2 = ss[n2] && o2 in ss[n2].nsps;
    return t10.forceNew || t10["force new connection"] || false === t10.multiplex || a2 ? i10 = new sr(s10, t10) : (ss[n2] || (ss[n2] = new sr(s10, t10)), i10 = ss[n2]), r10.query && !t10.query && (t10.query = r10.queryKey), i10.socket(r10.path, t10);
  }
  function so(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  Object.assign(sn, { Manager: sr, Socket: se, io: sn, connect: sn });
  var sa = 0;
  function sl(e10) {
    return "__private_" + sa++ + "_" + e10;
  }
  let su = "ASSEMBLY_EXECUTING", sh = "ASSEMBLY_COMPLETED", sp = ["ASSEMBLY_UPLOADING", su, sh];
  function sd(e10, t10) {
    return sp.indexOf(e10) >= sp.indexOf(t10);
  }
  var sc = sl("rateLimitedQueue"), sf = sl("fetchWithNetworkError"), sm = sl("previousFetchStatusStillPending"), sg = sl("onFinished"), sy = sl("connectSocket"), sb = sl("onError"), sv = sl("beginPolling"), sw = sl("fetchStatus"), s_ = sl("diffStatus");
  class sk extends rr.default {
    constructor(e10, t10) {
      super(), Object.defineProperty(this, s_, { value: sA }), Object.defineProperty(this, sw, { value: sE }), Object.defineProperty(this, sv, { value: sC }), Object.defineProperty(this, sb, { value: sO }), Object.defineProperty(this, sy, { value: sP }), Object.defineProperty(this, sg, { value: sS }), Object.defineProperty(this, sc, { writable: true, value: void 0 }), Object.defineProperty(this, sf, { writable: true, value: void 0 }), Object.defineProperty(this, sm, { writable: true, value: false }), this.status = e10, this.socket = null, this.pollInterval = null, this.closed = false, so(this, sc)[sc] = t10, so(this, sf)[sf] = t10.wrapPromiseFunction(iA);
    }
    connect() {
      so(this, sy)[sy](), so(this, sv)[sv]();
    }
    update() {
      return so(this, sw)[sw]({ diff: true });
    }
    updateStatus(e10) {
      so(this, s_)[s_](this.status, e10), this.status = e10;
    }
    close() {
      this.closed = true, this.socket && (this.socket.disconnect(), this.socket = null), clearInterval(this.pollInterval), this.pollInterval = null;
    }
  }
  function sS() {
    this.emit("finished"), this.close();
  }
  function sP() {
    var e10;
    let t10, i10, r10, s10 = (e10 = this.status.websocket_url, t10 = /^\w+:\/\//.exec(e10), i10 = 0, t10 && (i10 = t10[0].length + 1), -1 === (r10 = e10.indexOf("/", i10)) ? { origin: e10, pathname: "/" } : { origin: e10.slice(0, r10), pathname: e10.slice(r10) }), n2 = sn(s10.origin, { transports: ["websocket"], path: s10.pathname });
    n2.on("connect", () => {
      n2.emit("assembly_connect", { id: this.status.assembly_id }), this.emit("connect");
    }), n2.on("connect_error", () => {
      n2.disconnect(), this.socket = null;
    }), n2.on("assembly_finished", () => {
      so(this, sg)[sg]();
    }), n2.on("assembly_upload_finished", (e11) => {
      this.emit("upload", e11), this.status.uploads.push(e11);
    }), n2.on("assembly_uploading_finished", () => {
      this.emit("executing");
    }), n2.on("assembly_upload_meta_data_extracted", () => {
      this.emit("metadata"), so(this, sw)[sw]({ diff: false });
    }), n2.on("assembly_result_finished", (e11, t11) => {
      this.emit("result", e11, t11), this.status.results[e11] || (this.status.results[e11] = []), this.status.results[e11].push(t11);
    }), n2.on("assembly_error", (e11) => {
      so(this, sb)[sb](e11), so(this, sw)[sw]({ diff: false });
    }), this.socket = n2;
  }
  function sO(e10) {
    this.emit("error", Object.assign(Error(e10.message), e10)), this.close();
  }
  function sC() {
    this.pollInterval = setInterval(() => {
      this.socket && this.socket.connected || so(this, sw)[sw]();
    }, 2e3);
  }
  async function sE(e10) {
    let { diff: t10 = true } = void 0 === e10 ? {} : e10;
    if (!this.closed && !so(this, sc)[sc].isPaused && !so(this, sm)[sm]) try {
      so(this, sm)[sm] = true;
      let e11 = await so(this, sf)[sf](this.status.assembly_ssl_url);
      if (so(this, sm)[sm] = false, this.closed) return;
      if (429 === e11.status) return void so(this, sc)[sc].rateLimit(2e3);
      if (!e11.ok) return void so(this, sb)[sb](new iE(e11.statusText));
      let i10 = await e11.json();
      if (this.closed) return;
      this.emit("status", i10), t10 ? this.updateStatus(i10) : this.status = i10;
    } catch (e11) {
      so(this, sb)[sb](e11);
    }
  }
  function sA(e10, t10) {
    let i10 = e10.ok, r10 = t10.ok;
    if (t10.error && !e10.error) return so(this, sb)[sb](t10);
    let s10 = sd(r10, su) && !sd(i10, su);
    s10 && this.emit("executing"), Object.keys(t10.uploads).filter((t11) => !h(e10.uploads, t11)).forEach((e11) => {
      this.emit("upload", t10.uploads[e11]);
    }), s10 && this.emit("metadata"), Object.keys(t10.results).forEach((i11) => {
      let r11 = t10.results[i11], s11 = e10.results[i11];
      r11.filter((e11) => !s11 || !s11.some((t11) => t11.id === e11.id)).forEach((e11) => {
        this.emit("result", i11, e11);
      });
    }), sd(r10, sh) && !sd(i10, sh) && this.emit("finished");
  }
  function sx(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var sT = 0;
  function sF(e10) {
    return "__private_" + sT++ + "_" + e10;
  }
  let sR = "/assemblies";
  var sU = sF("headers"), sD = sF("fetchWithNetworkError"), sN = sF("fetchJSON"), sI = sF("reportError");
  class sj {
    constructor(e10) {
      void 0 === e10 && (e10 = {}), Object.defineProperty(this, sN, { value: sL }), Object.defineProperty(this, sU, { writable: true, value: {} }), Object.defineProperty(this, sD, { writable: true, value: void 0 }), Object.defineProperty(this, sI, { writable: true, value: (e11, t10) => {
        if (false === this.opts.errorReporting) throw e11;
        let i10 = { type: t10.type };
        throw t10.assembly && (i10.assembly = t10.assembly.assembly_id, i10.instance = t10.assembly.instance), t10.url && (i10.endpoint = t10.url), this.submitError(e11, i10).catch(() => {
        }), e11;
      } }), this.opts = e10, null != this.opts.client && (sx(this, sU)[sU]["Transloadit-Client"] = this.opts.client), sx(this, sD)[sD] = this.opts.rateLimitedQueue.wrapPromiseFunction(iA);
    }
    createAssembly(e10) {
      let { params: t10, fields: i10, signature: r10, expectedFiles: s10 } = e10, n2 = new FormData();
      n2.append("params", "string" == typeof t10 ? t10 : JSON.stringify(t10)), r10 && n2.append("signature", r10), Object.keys(i10).forEach((e11) => {
        n2.append(e11, i10[e11]);
      }), n2.append("num_expected_upload_files", s10);
      let o2 = new URL(sR, `${this.opts.service}`).href;
      return sx(this, sN)[sN](o2, { method: "post", headers: sx(this, sU)[sU], body: n2 }).catch((e11) => sx(this, sI)[sI](e11, { url: o2, type: "API_ERROR" }));
    }
    reserveFile(e10, t10) {
      let i10 = encodeURIComponent(t10.size), r10 = `${e10.assembly_ssl_url}/reserve_file?size=${i10}`;
      return sx(this, sN)[sN](r10, { method: "post", headers: sx(this, sU)[sU] }).catch((i11) => sx(this, sI)[sI](i11, { assembly: e10, file: t10, url: r10, type: "API_ERROR" }));
    }
    addFile(e10, t10) {
      if (!t10.uploadURL) return Promise.reject(Error("File does not have an `uploadURL`."));
      let i10 = encodeURIComponent(t10.size), r10 = encodeURIComponent(t10.uploadURL), s10 = encodeURIComponent(t10.name), n2 = `size=${i10}&filename=${s10}&fieldname=file&s3Url=${r10}`, o2 = `${e10.assembly_ssl_url}/add_file?${n2}`;
      return sx(this, sN)[sN](o2, { method: "post", headers: sx(this, sU)[sU] }).catch((i11) => sx(this, sI)[sI](i11, { assembly: e10, file: t10, url: o2, type: "API_ERROR" }));
    }
    updateNumberOfFilesInAssembly(e10, t10) {
      let i10 = new URL(e10.assembly_ssl_url);
      i10.pathname = "/update_assemblies";
      let r10 = JSON.stringify({ assembly_updates: [{ assembly_id: e10.assembly_id, num_expected_upload_files: t10 }] });
      return sx(this, sN)[sN](i10, { method: "post", headers: sx(this, sU)[sU], body: r10 }).catch((e11) => sx(this, sI)[sI](e11, { url: i10, type: "API_ERROR" }));
    }
    cancelAssembly(e10) {
      let t10 = e10.assembly_ssl_url;
      return sx(this, sN)[sN](t10, { method: "delete", headers: sx(this, sU)[sU] }).catch((e11) => sx(this, sI)[sI](e11, { url: t10, type: "API_ERROR" }));
    }
    getAssemblyStatus(e10) {
      return sx(this, sN)[sN](e10, { headers: sx(this, sU)[sU] }).catch((t10) => sx(this, sI)[sI](t10, { url: e10, type: "STATUS_ERROR" }));
    }
    submitError(e10, t10) {
      let { endpoint: i10, instance: r10, assembly: s10 } = void 0 === t10 ? {} : t10, n2 = e10.details ? `${e10.message} (${e10.details})` : e10.message;
      return sx(this, sN)[sN]("https://transloaditstatus.com/client_error", { method: "post", body: JSON.stringify({ endpoint: i10, instance: r10, assembly_id: s10, agent: "u" > typeof navigator ? navigator.userAgent : "", client: this.opts.client, error: n2 }) });
    }
  }
  function sL() {
    for (var e10 = arguments.length, t10 = Array(e10), i10 = 0; i10 < e10; i10++) t10[i10] = arguments[i10];
    return sx(this, sD)[sD](...t10).then((e11) => {
      if (429 === e11.status) return this.opts.rateLimitedQueue.rateLimit(2e3), sx(this, sN)[sN](...t10);
      if (!e11.ok) {
        let i11 = Error(e11.statusText);
        return (i11.statusCode = e11.status, `${t10[0]}`.endsWith(sR)) ? e11.json().then((e12) => {
          if (!e12.error) throw i11;
          let t11 = Error(e12.error);
          throw t11.details = e12.message, t11.assembly = e12, e12.assembly_id && (t11.details += ` Assembly ID: ${e12.assembly_id}`), t11;
        }, (e12) => {
          throw e12.cause = i11, e12;
        }) : Promise.reject(i11);
      }
      return e11.json();
    });
  }
  function sB(e10) {
    if (null == e10) throw Error("Transloadit: The `params` option is required.");
    if ("string" == typeof e10) try {
      e10 = JSON.parse(e10);
    } catch (e11) {
      throw new e5("Transloadit: The `params` option is a malformed JSON string.", { cause: e11 });
    }
    if (!e10.auth || !e10.auth.key) throw Error("Transloadit: The `params.auth.key` option is required. You can find your Transloadit API key at https://transloadit.com/c/template-credentials");
  }
  function sM(e10) {
    let t10 = /* @__PURE__ */ Object.create(null);
    for (let { fileIDs: i10, options: r10 } of e10.filter(Boolean)) {
      let e11 = JSON.stringify(r10);
      e11 in t10 ? t10[e11].fileIDArrays.push(i10) : t10[e11] = { options: r10, fileIDArrays: [i10] };
    }
    return Object.values(t10).map((e11) => {
      let { options: t11, fileIDArrays: i10 } = e11;
      return { options: t11, fileIDs: i10.flat(1) };
    });
  }
  async function sz(e10, t10) {
    let i10 = "function" == typeof t10.assemblyOptions ? await t10.assemblyOptions(e10, t10) : t10.assemblyOptions;
    return sB(i10.params), i10;
  }
  let sq = class {
    constructor(e10, t10) {
      this.files = e10, this.opts = t10;
    }
    async build() {
      let e10 = this.opts;
      if (this.files.length > 0) return Promise.all(this.files.map(async (t10) => {
        if (null == t10) return;
        let i10 = await sz(t10, e10);
        if (null != t10) return i10.fields = (function(e11, t11) {
          let { fields: i11 } = t11;
          return null == i11 ? {} : Array.isArray(i11) ? Object.fromEntries(i11.map((t12) => [t12, e11.meta[t12]])) : i11;
        })(t10, i10), { fileIDs: [t10.id], options: i10 };
      })).then(sM);
      if (e10.alwaysRunAssembly) {
        let t10 = await sz(null, e10);
        return [{ fileIDs: this.files.map((e11) => e11.id), options: t10 }];
      }
      return [];
    }
  };
  var s$ = rr;
  function sH(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var sV = 0;
  function sW(e10) {
    return "__private_" + sV++ + "_" + e10;
  }
  var sX = sW("assemblyIDs"), sG = sW("reject"), sK = sW("remaining"), sY = sW("resolve"), sQ = sW("uppy"), sJ = sW("watching"), sZ = sW("onAssemblyComplete"), s0 = sW("onAssemblyCancel"), s1 = sW("onAssemblyError"), s2 = sW("onImportError"), s5 = sW("checkAllComplete"), s4 = sW("removeListeners"), s3 = sW("addListeners");
  class s6 extends s$.default {
    constructor(e10, t10) {
      super(), Object.defineProperty(this, s3, { value: ne }), Object.defineProperty(this, s4, { value: s9 }), Object.defineProperty(this, s5, { value: s7 }), Object.defineProperty(this, sJ, { value: s8 }), Object.defineProperty(this, sX, { writable: true, value: void 0 }), Object.defineProperty(this, sG, { writable: true, value: void 0 }), Object.defineProperty(this, sK, { writable: true, value: void 0 }), Object.defineProperty(this, sY, { writable: true, value: void 0 }), Object.defineProperty(this, sQ, { writable: true, value: void 0 }), Object.defineProperty(this, sZ, { writable: true, value: (e11) => {
        sH(this, sJ)[sJ](e11.assembly_id) && (sH(this, sQ)[sQ].log(`[Transloadit] AssemblyWatcher: Got Assembly finish ${e11.assembly_id}`), this.emit("assembly-complete", e11.assembly_id), sH(this, s5)[s5]());
      } }), Object.defineProperty(this, s0, { writable: true, value: (e11) => {
        sH(this, sJ)[sJ](e11.assembly_id) && sH(this, s5)[s5]();
      } }), Object.defineProperty(this, s1, { writable: true, value: (e11, t11) => {
        sH(this, sJ)[sJ](e11.assembly_id) && (sH(this, sQ)[sQ].log(`[Transloadit] AssemblyWatcher: Got Assembly error ${e11.assembly_id}`), sH(this, sQ)[sQ].log(t11), this.emit("assembly-error", e11.assembly_id, t11), sH(this, s5)[s5]());
      } }), Object.defineProperty(this, s2, { writable: true, value: (e11, t11, i10) => {
        sH(this, sJ)[sJ](e11.assembly_id) && sH(this, s1)[s1](e11, i10);
      } }), sH(this, sQ)[sQ] = e10, sH(this, sX)[sX] = t10, sH(this, sK)[sK] = t10.length, this.promise = new Promise((e11, t11) => {
        sH(this, sY)[sY] = e11, sH(this, sG)[sG] = t11;
      }), sH(this, s3)[s3]();
    }
  }
  function s8(e10) {
    return -1 !== sH(this, sX)[sX].indexOf(e10);
  }
  function s7() {
    sH(this, sK)[sK] -= 1, 0 === sH(this, sK)[sK] && (sH(this, s4)[s4](), sH(this, sY)[sY]());
  }
  function s9() {
    sH(this, sQ)[sQ].off("transloadit:complete", sH(this, sZ)[sZ]), sH(this, sQ)[sQ].off("transloadit:assembly-cancel", sH(this, s0)[s0]), sH(this, sQ)[sQ].off("transloadit:assembly-error", sH(this, s1)[s1]), sH(this, sQ)[sQ].off("transloadit:import-error", sH(this, s2)[s2]);
  }
  function ne() {
    sH(this, sQ)[sQ].on("transloadit:complete", sH(this, sZ)[sZ]), sH(this, sQ)[sQ].on("transloadit:assembly-cancel", sH(this, s0)[s0]), sH(this, sQ)[sQ].on("transloadit:assembly-error", sH(this, s1)[s1]), sH(this, sQ)[sQ].on("transloadit:import-error", sH(this, s2)[s2]);
  }
  let nt = { strings: { creatingAssembly: "Preparing upload...", creatingAssemblyFailed: "Transloadit: Could not create Assembly", encoding: "Encoding..." } };
  function ni(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var nr = 0;
  function ns(e10) {
    return "__private_" + nr++ + "_" + e10;
  }
  let nn = (e10) => (t10) => {
    console.error(new e5("Failed to send error to the client", { cause: t10 }), e10);
  }, no = "https://api2.transloadit.com/companion", na = /https?:\/\/api2(?:-\w+)?\.transloadit\.com\/companion/;
  var nl = ns("rateLimitedQueue"), nu = ns("getClientVersion"), nh = ns("attachAssemblyMetadata"), np = ns("createAssembly"), nd = ns("createAssemblyWatcher"), nc = ns("shouldWaitAfterUpload"), nf = ns("reserveFiles"), nm = ns("onFileUploadURLAvailable"), ng = ns("findFile"), ny = ns("onFileUploadComplete"), nb = ns("onResult"), nv = ns("onAssemblyFinished"), nw = ns("cancelAssembly"), n_ = ns("onCancelAll"), nk = ns("getPersistentData"), nS = ns("onRestored"), nP = ns("connectAssembly"), nO = ns("prepareUpload"), nC = ns("afterUpload"), nE = ns("closeAssemblyIfExists"), nA = ns("onError"), nx = ns("onTusError");
  class nT extends eJ {
    constructor(e10, t10) {
      var i10, r10, s10;
      super(e10, t10), i10 = this, Object.defineProperty(this, nP, { value: nq }), Object.defineProperty(this, nw, { value: nz }), Object.defineProperty(this, nv, { value: nM }), Object.defineProperty(this, nb, { value: nB }), Object.defineProperty(this, ny, { value: nL }), Object.defineProperty(this, ng, { value: nj }), Object.defineProperty(this, nf, { value: nI }), Object.defineProperty(this, nc, { value: nN }), Object.defineProperty(this, nd, { value: nD }), Object.defineProperty(this, np, { value: nU }), Object.defineProperty(this, nh, { value: nR }), Object.defineProperty(this, nu, { value: nF }), Object.defineProperty(this, nl, { writable: true, value: void 0 }), Object.defineProperty(this, nm, { writable: true, value: (e11) => {
        var t11;
        let i11 = this.uppy.getFile(e11.id);
        if (!(null != i11 && null != (t11 = i11.transloadit) && t11.assembly)) return;
        let { assemblies: r11 } = this.getPluginState(), s11 = r11[i11.transloadit.assembly];
        this.client.addFile(s11, i11).catch((e12) => {
          this.uppy.log(e12), this.uppy.emit("transloadit:import-error", s11, i11.id, e12);
        });
      } }), Object.defineProperty(this, n_, { writable: true, value: async function(e11) {
        let { reason: t11 } = void 0 === e11 ? {} : e11;
        try {
          if ("user" !== t11) return;
          let { uploadsAssemblies: e12 } = i10.getPluginState(), r11 = Object.values(e12).flat(1).map((e13) => i10.getAssembly(e13));
          await Promise.all(r11.map((e13) => ni(i10, nw)[nw](e13)));
        } catch (e12) {
          i10.uppy.log(e12);
        }
      } }), Object.defineProperty(this, nk, { writable: true, value: (e11) => {
        let { assemblies: t11, uploadsAssemblies: i11 } = this.getPluginState();
        e11({ [this.id]: { assemblies: t11, uploadsAssemblies: i11 } });
      } }), Object.defineProperty(this, nS, { writable: true, value: (e11) => {
        let t11 = e11 && e11[this.id] ? e11[this.id] : {}, i11 = t11.assemblies || {}, r11 = t11.uploadsAssemblies || {};
        if (0 === Object.keys(r11).length) return;
        let s11 = (e12) => {
          let t12 = {}, i12 = [];
          for (let [r12, s12] of Object.entries(e12)) {
            s12.uploads.forEach((e14) => {
              let i13 = ni(this, ng)[ng](e14);
              t12[e14.id] = { id: i13.id, assembly: r12, uploadedFile: e14 };
            });
            let e13 = this.getPluginState();
            Object.keys(s12.results).forEach((t13) => {
              for (let n3 of s12.results[t13]) {
                let s13 = e13.files[n3.original_id];
                n3.localId = s13 ? s13.id : null, i12.push({ id: n3.id, result: n3, stepName: t13, assembly: r12 });
              }
            });
          }
          this.setPluginState({ assemblies: e12, files: t12, results: i12, uploadsAssemblies: r11 });
        }, n2 = () => {
          let { assemblies: e12, uploadsAssemblies: t12 } = this.getPluginState();
          Object.keys(t12).forEach((e13) => {
            let i12 = t12[e13];
            ni(this, nd)[nd](i12, e13);
          }), Object.keys(e12).forEach((t13) => {
            let i12 = new sk(e12[t13], ni(this, nl)[nl]);
            ni(this, nP)[nP](i12);
          });
        }, o2 = () => {
          let { assemblies: e12 } = this.getPluginState();
          return Promise.all(Object.keys(e12).map((e13) => this.activeAssemblies[e13].update()));
        };
        this.restored = Promise.resolve().then(() => (s11(i11), n2(), o2())), this.restored.then(() => {
          this.restored = null;
        });
      } }), Object.defineProperty(this, nO, { writable: true, value: (e11, t11) => {
        let i11 = e11.map((e12) => this.uppy.getFile(e12)).filter((e12) => !e12.error && (this.uppy.emit("preprocess-progress", e12, { mode: "indeterminate", message: this.i18n("creatingAssembly") }), true)), r11 = async (e12) => {
          let { fileIDs: i12, options: r12 } = e12;
          try {
            let e13 = await ni(this, np)[np](i12, t11, r12);
            return this.opts.importFromUploadURLs && await ni(this, nf)[nf](e13, i12), i12.forEach((e14) => {
              let t12 = this.uppy.getFile(e14);
              this.uppy.emit("preprocess-complete", t12);
            }), e13;
          } catch (e13) {
            throw i12.forEach((t12) => {
              let i13 = this.uppy.getFile(t12);
              this.uppy.emit("preprocess-complete", i13), this.uppy.emit("upload-error", i13, e13);
            }), e13;
          }
        }, { uploadsAssemblies: s11 } = this.getPluginState();
        return this.setPluginState({ uploadsAssemblies: { ...s11, [t11]: [] } }), new sq(i11, this.opts).build().then((e12) => Promise.all(e12.map(r11))).then((e12) => {
          let i12 = e12.filter(Boolean), r12 = i12.map((e13) => e13.status.assembly_id);
          return ni(this, nd)[nd](r12, t11), Promise.all(i12.map((e13) => ni(this, nP)[nP](e13)));
        }).catch((e12) => {
          throw i11.forEach((t12) => {
            this.uppy.emit("preprocess-complete", t12), this.uppy.emit("upload-error", t12, e12);
          }), e12;
        });
      } }), Object.defineProperty(this, nC, { writable: true, value: (e11, t11) => {
        let i11 = e11.map((e12) => this.uppy.getFile(e12)), r11 = i11.filter((e12) => !e12.error).map((e12) => e12.id), s11 = this.getPluginState();
        if (this.restored) return this.restored.then(() => ni(this, nC)[nC](r11, t11));
        let n2 = s11.uploadsAssemblies[t11], o2 = () => {
          n2.forEach((e12) => {
            this.activeAssemblies[e12].close(), delete this.activeAssemblies[e12];
          });
        };
        if (!ni(this, nc)[nc]()) {
          o2();
          let e12 = n2.map((e13) => this.getAssembly(e13));
          return this.uppy.addResultData(t11, { transloadit: e12 }), Promise.resolve();
        }
        return 0 === n2.length ? (this.uppy.addResultData(t11, { transloadit: [] }), Promise.resolve()) : (i11.filter((e12) => !h(this.completedFiles, e12.id)).forEach((e12) => {
          this.uppy.emit("postprocess-progress", e12, { mode: "indeterminate", message: this.i18n("encoding") });
        }), this.assemblyWatchers[t11].promise.then(() => {
          o2();
          let e12 = n2.map((e13) => this.getAssembly(e13)), i12 = { ...this.getPluginState().uploadsAssemblies };
          delete i12[t11], this.setPluginState({ uploadsAssemblies: i12 }), this.uppy.addResultData(t11, { transloadit: e12 });
        }));
      } }), Object.defineProperty(this, nE, { writable: true, value: (e11) => {
        var t11;
        null == (t11 = this.activeAssemblies[e11]) || t11.close();
      } }), Object.defineProperty(this, nA, { writable: true, value: function(e11, t11) {
        void 0 === e11 && (e11 = null);
        let r11 = i10.getPluginState().uploadsAssemblies[t11];
        null == r11 || r11.forEach(ni(i10, nE)[nE]), i10.client.submitError(e11).catch(nn(e11));
      } }), Object.defineProperty(this, nx, { writable: true, value: (e11, t11) => {
        var i11, r11, s11, n2;
        if (ni(this, nE)[nE](null == e11 || null == (i11 = e11.transloadit) ? void 0 : i11.assembly), null != t11 && null != (r11 = t11.message) && r11.startsWith("tus: ")) {
          let e12 = null == (s11 = t11.originalRequest) || null == (n2 = s11.getUnderlyingObject()) ? void 0 : n2.responseURL;
          this.client.submitError(t11, { endpoint: e12, type: "TUS_ERROR" }).catch(nn(t11));
        }
      } }), this.type = "uploader", this.id = this.opts.id || "Transloadit", this.title = "Transloadit", this.defaultLocale = nt, this.opts = { service: "https://api2.transloadit.com", errorReporting: true, waitForEncoding: false, waitForMetadata: false, alwaysRunAssembly: false, importFromUploadURLs: false, signature: null, params: null, fields: null, getAssemblyOptions: null, limit: 20, retryDelays: [7e3, 1e4, 15e3, 2e4], ...t10 }, null != (r10 = this.opts).assemblyOptions || (r10.assemblyOptions = null != (s10 = this.opts.getAssemblyOptions) ? s10 : { params: this.opts.params, signature: this.opts.signature, fields: this.opts.fields }), (null == t10 ? void 0 : t10.params) != null && null == t10.getAssemblyOptions && null == t10.assemblyOptions && sB(this.opts.assemblyOptions.params), ni(this, nl)[nl] = new td(this.opts.limit), this.i18nInit(), this.client = new sj({ service: this.opts.service, client: ni(this, nu)[nu](), errorReporting: this.opts.errorReporting, rateLimitedQueue: ni(this, nl)[nl] }), this.activeAssemblies = {}, this.assemblyWatchers = {}, this.completedFiles = /* @__PURE__ */ Object.create(null);
    }
    install() {
      this.uppy.addPreProcessor(ni(this, nO)[nO]), this.uppy.addPostProcessor(ni(this, nC)[nC]), this.uppy.on("error", ni(this, nA)[nA]), this.uppy.on("cancel-all", ni(this, n_)[n_]), this.uppy.on("upload-error", ni(this, nx)[nx]), this.opts.importFromUploadURLs ? this.uppy.on("upload-success", ni(this, nm)[nm]) : this.uppy.use(ri, { storeFingerprintForResuming: false, useFastRemoteRetry: false, allowedMetaFields: ["assembly_url", "filename", "fieldname"], limit: this.opts.limit, rateLimitedQueue: ni(this, nl)[nl], retryDelays: this.opts.retryDelays }), this.uppy.on("restore:get-data", ni(this, nk)[nk]), this.uppy.on("restored", ni(this, nS)[nS]), this.setPluginState({ assemblies: {}, uploadsAssemblies: {}, files: {}, results: [] });
      let { capabilities: e10 } = this.uppy.getState();
      this.uppy.setState({ capabilities: { ...e10, individualCancellation: false } });
    }
    uninstall() {
      this.uppy.removePreProcessor(ni(this, nO)[nO]), this.uppy.removePostProcessor(ni(this, nC)[nC]), this.uppy.off("error", ni(this, nA)[nA]), this.opts.importFromUploadURLs && this.uppy.off("upload-success", ni(this, nm)[nm]);
      let { capabilities: e10 } = this.uppy.getState();
      this.uppy.setState({ capabilities: { ...e10, individualCancellation: true } });
    }
    getAssembly(e10) {
      let { assemblies: t10 } = this.getPluginState();
      return t10[e10];
    }
    getAssemblyFiles(e10) {
      return this.uppy.getFiles().filter((t10) => {
        var i10;
        return (null == t10 || null == (i10 = t10.transloadit) ? void 0 : i10.assembly) === e10;
      });
    }
  }
  function nF() {
    let e10 = [`uppy-core:${this.uppy.constructor.VERSION}`, `uppy-transloadit:${this.constructor.VERSION}`, `uppy-tus:${ri.VERSION}`], t10 = (t11, i10) => {
      let r10 = this.uppy.getPlugin(t11);
      r10 && e10.push(`${i10}:${r10.constructor.VERSION}`);
    };
    return this.opts.importFromUploadURLs && (t10("XHRUpload", "uppy-xhr-upload"), t10("AwsS3", "uppy-aws-s3"), t10("AwsS3Multipart", "uppy-aws-s3-multipart")), t10("Dropbox", "uppy-dropbox"), t10("Box", "uppy-box"), t10("Facebook", "uppy-facebook"), t10("GoogleDrive", "uppy-google-drive"), t10("Instagram", "uppy-instagram"), t10("OneDrive", "uppy-onedrive"), t10("Zoom", "uppy-zoom"), t10("Url", "uppy-url"), e10.join(",");
  }
  function nR(e10, t10) {
    let i10 = { ...e10.meta, assembly_url: t10.assembly_url, filename: e10.name, fieldname: "file" }, r10 = { ...e10.tus, endpoint: t10.tus_url, addRequestId: true }, { remote: s10 } = e10;
    if (e10.remote && na.test(e10.remote.companionUrl)) {
      let i11 = t10.companion_url.replace(/\/$/, ""), r11 = e10.remote.url.replace(e10.remote.companionUrl, "").replace(/^\//, "");
      s10 = { ...e10.remote, companionUrl: i11, url: `${i11}/${r11}` };
    }
    let n2 = { ...e10, transloadit: { assembly: t10.assembly_id } };
    return this.opts.importFromUploadURLs || Object.assign(n2, { meta: i10, tus: r10, remote: s10 }), n2;
  }
  function nU(e10, t10, i10) {
    return this.uppy.log("[Transloadit] Create Assembly"), this.client.createAssembly({ params: i10.params, fields: i10.fields, expectedFiles: e10.length, signature: i10.signature }).then(async (i11) => {
      let r10 = this.uppy.getFiles().filter((t11) => {
        let { id: i12 } = t11;
        return e10.includes(i12);
      });
      if (r10.length !== e10.length) {
        if (0 === r10.length) return await this.client.cancelAssembly(i11), null;
        await this.client.updateNumberOfFilesInAssembly(i11, r10.length);
      }
      let s10 = new sk(i11, ni(this, nl)[nl]), { status: n2 } = s10, o2 = n2.assembly_id, { assemblies: a2, uploadsAssemblies: l2 } = this.getPluginState();
      this.setPluginState({ assemblies: { ...a2, [o2]: n2 }, uploadsAssemblies: { ...l2, [t10]: [...l2[t10], o2] } });
      let u2 = {};
      r10.forEach((e11) => {
        u2[e11.id] = ni(this, nh)[nh](e11, n2);
      }), this.uppy.setState({ files: { ...this.uppy.getState().files, ...u2 } });
      let h2 = (e11, t11) => {
        if ("cancel-all" === t11) s10.close(), this.uppy.off(h2);
        else if (e11.id in u2) {
          delete u2[e11.id];
          let t12 = Object.keys(u2).length;
          0 === t12 ? (s10.close(), ni(this, nw)[nw](i11).catch(() => {
          }), this.uppy.off(h2)) : this.client.updateNumberOfFilesInAssembly(i11, t12).catch(() => {
          });
        }
      };
      return this.uppy.on("file-removed", h2), this.uppy.emit("transloadit:assembly-created", n2, e10), this.uppy.log(`[Transloadit] Created Assembly ${o2}`), s10;
    }).catch((e11) => {
      let t11 = new e5(`${this.i18n("creatingAssemblyFailed")}: ${e11.message}`, { cause: e11 });
      throw "details" in e11 && (t11.details = e11.details), "assembly" in e11 && (t11.assembly = e11.assembly), t11;
    });
  }
  function nD(e10, t10) {
    let i10 = new s6(this.uppy, e10);
    i10.on("assembly-complete", (e11) => {
      this.getAssemblyFiles(e11).forEach((e12) => {
        this.completedFiles[e12.id] = true, this.uppy.emit("postprocess-complete", e12);
      });
    }), i10.on("assembly-error", (e11, t11) => {
      this.getAssemblyFiles(e11).forEach((e12) => {
        this.uppy.emit("upload-error", e12, t11), this.uppy.emit("postprocess-complete", e12);
      });
    }), this.assemblyWatchers[t10] = i10;
  }
  function nN() {
    return this.opts.waitForEncoding || this.opts.waitForMetadata;
  }
  function nI(e10, t10) {
    return Promise.all(t10.map((t11) => {
      let i10 = this.uppy.getFile(t11);
      return this.client.reserveFile(e10.status, i10);
    }));
  }
  function nj(e10) {
    let t10 = this.uppy.getFiles();
    for (let i10 = 0; i10 < t10.length; i10++) {
      let r10 = t10[i10];
      if (r10.uploadURL === e10.tus_upload_url || r10.tus && r10.tus.uploadUrl === e10.tus_upload_url || !e10.is_tus_file && r10.name === e10.name && r10.size === e10.size) return r10;
    }
  }
  function nL(e10, t10) {
    let i10 = this.getPluginState(), r10 = ni(this, ng)[ng](t10);
    r10 ? (this.setPluginState({ files: { ...i10.files, [t10.id]: { assembly: e10, id: r10.id, uploadedFile: t10 } } }), this.uppy.emit("transloadit:upload", t10, this.getAssembly(e10))) : this.uppy.log("[Transloadit] Couldn\u2019t file the file, it was likely removed in the process");
  }
  function nB(e10, t10, i10) {
    let r10 = this.getPluginState(), s10 = r10.files[i10.original_id];
    i10.localId = s10 ? s10.id : null;
    let n2 = { result: i10, stepName: t10, id: i10.id, assembly: e10 };
    this.setPluginState({ results: [...r10.results, n2] }), this.uppy.emit("transloadit:result", t10, i10, this.getAssembly(e10));
  }
  function nM(e10) {
    let t10 = e10.assembly_ssl_url;
    this.client.getAssemblyStatus(t10).then((e11) => {
      let t11 = e11.assembly_id, i10 = this.getPluginState();
      this.setPluginState({ assemblies: { ...i10.assemblies, [t11]: e11 } }), this.uppy.emit("transloadit:complete", e11);
    });
  }
  async function nz(e10) {
    await this.client.cancelAssembly(e10), this.uppy.emit("transloadit:assembly-cancelled", e10);
  }
  function nq(e10) {
    let { status: t10 } = e10, i10 = t10.assembly_id;
    return this.activeAssemblies[i10] = e10, e10.on("status", (e11) => {
      let { assemblies: t11 } = this.getPluginState();
      this.setPluginState({ assemblies: { ...t11, [i10]: e11 } });
    }), e10.on("upload", (e11) => {
      ni(this, ny)[ny](i10, e11);
    }), e10.on("error", (t11) => {
      t11.assembly = e10.status, this.uppy.emit("transloadit:assembly-error", e10.status, t11);
    }), e10.on("executing", () => {
      this.uppy.emit("transloadit:assembly-executing", e10.status);
    }), this.opts.waitForEncoding && e10.on("result", (e11, t11) => {
      ni(this, nb)[nb](i10, e11, t11);
    }), this.opts.waitForEncoding ? e10.on("finished", () => {
      ni(this, nv)[nv](e10.status);
    }) : this.opts.waitForMetadata && e10.on("metadata", () => {
      ni(this, nv)[nv](e10.status);
    }), "ASSEMBLY_COMPLETE" === e10.ok || e10.connect(), e10;
  }
  nT.VERSION = "3.1.1", nT.COMPANION = no, nT.COMPANION_PATTERN = /\.transloadit\.com$/, e.s(["i", 0, no, "U", 0, nT], 143542), e.s(["f", 0, e2], 214190);
  let n$ = Array.from;
  function nH(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  e.s(["f", 0, n$], 972783);
  var nV = 0;
  function nW(e10) {
    return "__private_" + nV++ + "_" + e10;
  }
  var nX = nW("handleKeyPress"), nG = nW("handleSubmit");
  let nK = class extends eN {
    constructor() {
      super(...arguments), Object.defineProperty(this, nX, { writable: true, value: (e10) => {
        13 === e10.keyCode && nH(this, nG)[nG]();
      } }), Object.defineProperty(this, nG, { writable: true, value: () => {
        let { addFile: e10 } = this.props;
        e10(this.input.value.trim());
      } });
    }
    componentDidMount() {
      this.input.value = "";
    }
    render() {
      let { i18n: e10 } = this.props;
      return eR("div", { className: "uppy-Url" }, eR("input", { className: "uppy-u-reset uppy-c-textInput uppy-Url-input", type: "text", "aria-label": e10("enterUrlToImport"), placeholder: e10("enterUrlToImport"), onKeyUp: nH(this, nX)[nX], ref: (e11) => {
        this.input = e11;
      }, "data-uppy-super-focusable": true }), eR("button", { className: "uppy-u-reset uppy-c-btn uppy-c-btn-primary uppy-Url-importButton", type: "button", onClick: nH(this, nG)[nG] }, e10("import")));
    }
  };
  function nY(e10, t10, i10) {
    let r10, s10 = n$(e10.items);
    switch (t10) {
      case "paste":
        if (s10.some((e11) => "file" === e11.kind)) return;
        r10 = s10.filter((e11) => "string" === e11.kind && "text/plain" === e11.type);
        break;
      case "drop":
        r10 = s10.filter((e11) => "string" === e11.kind && "text/uri-list" === e11.type);
        break;
      default:
        throw Error(`isDropOrPaste must be either 'drop' or 'paste', but it's ${t10}`);
    }
    r10.forEach((e11) => {
      e11.getAsString((e12) => i10(e12));
    });
  }
  let nQ = { strings: { import: "Import", enterUrlToImport: "Enter URL to import a file", failedToFetch: "Companion failed to fetch this URL, please make sure it\u2019s correct", enterCorrectUrl: "Incorrect URL: Please make sure you are entering a direct link to a file" } };
  function nJ() {
    return eR("svg", { "aria-hidden": "true", focusable: "false", width: "32", height: "32", viewBox: "0 0 32 32" }, eR("g", { fill: "none", fillRule: "evenodd" }, eR("rect", { className: "uppy-ProviderIconBg", fill: "#FF753E", width: "32", height: "32", rx: "16" }), eR("path", { d: "M22.788 15.389l-2.199 2.19a3.184 3.184 0 0 1-.513.437c-.806.584-1.686.876-2.638.876a4.378 4.378 0 0 1-3.519-1.752c-.22-.292-.146-.802.147-1.021.293-.22.806-.146 1.026.146.953 1.313 2.785 1.532 4.105.583a.571.571 0 0 0 .293-.292l2.199-2.189c1.1-1.167 1.1-2.992-.073-4.086a2.976 2.976 0 0 0-4.105 0l-1.246 1.24a.71.71 0 0 1-1.026 0 .703.703 0 0 1 0-1.022l1.246-1.24a4.305 4.305 0 0 1 6.083 0c1.833 1.605 1.906 4.451.22 6.13zm-7.183 5.035l-1.246 1.24a2.976 2.976 0 0 1-4.105 0c-1.172-1.094-1.172-2.991-.073-4.086l2.2-2.19.292-.291c.66-.438 1.393-.657 2.2-.584.805.146 1.465.51 1.905 1.168.22.292.733.365 1.026.146.293-.22.367-.73.147-1.022-.733-.949-1.76-1.532-2.859-1.678-1.1-.22-2.272.073-3.225.802l-.44.438-2.199 2.19c-1.686 1.75-1.612 4.524.074 6.202.88.803 1.979 1.241 3.078 1.241 1.1 0 2.199-.438 3.079-1.24l1.246-1.241a.703.703 0 0 0 0-1.022c-.294-.292-.807-.365-1.1-.073z", fill: "#FFF", fillRule: "nonzero" })));
  }
  class nZ extends e2 {
    constructor(e10, t10) {
      if (super(e10, t10), this.id = this.opts.id || "Url", this.title = this.opts.title || "Link", this.type = "acquirer", this.icon = () => eR(nJ, null), this.defaultLocale = nQ, this.opts = { ...t10 }, this.i18nInit(), this.hostname = this.opts.companionUrl, !this.hostname) throw Error("Companion hostname is required, please consult https://uppy.io/docs/companion");
      this.getMeta = this.getMeta.bind(this), this.addFile = this.addFile.bind(this), this.handleRootDrop = this.handleRootDrop.bind(this), this.handleRootPaste = this.handleRootPaste.bind(this), this.client = new iL(e10, { companionUrl: this.opts.companionUrl, companionHeaders: this.opts.companionHeaders, companionCookiesRule: this.opts.companionCookiesRule });
    }
    getMeta(e10) {
      return this.client.post("url/meta", { url: e10 }).then((e11) => {
        if (e11.error) throw this.uppy.log("[URL] Error:"), this.uppy.log(e11.error), Error("Failed to fetch the file");
        return e11;
      });
    }
    async addFile(e10, t10) {
      void 0 === t10 && (t10 = void 0);
      let i10 = /^[a-z0-9]+:\/\//.test(e10) ? e10 : "http://" + e10;
      if (!(function(e11) {
        if (!e11) return false;
        let t11 = e11.match(/^([a-z0-9]+):\/\//)[1];
        return "http" === t11 || "https" === t11;
      })(i10)) {
        this.uppy.log(`[URL] Incorrect URL entered: ${i10}`), this.uppy.info(this.i18n("enterCorrectUrl"), "error", 4e3);
        return;
      }
      try {
        let e11 = await this.getMeta(i10), r10 = { meta: t10, source: this.id, name: (function(e12) {
          let { pathname: t11 } = new URL(e12);
          return t11.substring(t11.lastIndexOf("/") + 1);
        })(i10), type: e11.type, data: { size: e11.size }, isRemote: true, body: { url: i10 }, remote: { companionUrl: this.opts.companionUrl, url: `${this.hostname}/url/get`, body: { fileId: i10, url: i10 }, providerOptions: this.client.opts } };
        this.uppy.log("[Url] Adding remote file");
        try {
          return this.uppy.addFile(r10);
        } catch (e12) {
          return e12.isRestriction || this.uppy.log(e12), e12;
        }
      } catch (e11) {
        return this.uppy.log(e11), this.uppy.info({ message: this.i18n("failedToFetch"), details: e11 }, "error", 4e3), e11;
      }
    }
    handleRootDrop(e10) {
      nY(e10.dataTransfer, "drop", (e11) => {
        this.uppy.log(`[URL] Adding file from dropped url: ${e11}`), this.addFile(e11);
      });
    }
    handleRootPaste(e10) {
      nY(e10.clipboardData, "paste", (e11) => {
        this.uppy.log(`[URL] Adding file from pasted url: ${e11}`), this.addFile(e11);
      });
    }
    render() {
      return eR(nK, { i18n: this.i18n, addFile: this.addFile });
    }
    install() {
      let { target: e10 } = this.opts;
      e10 && this.mount(e10, this);
    }
    uninstall() {
      this.unmount();
    }
  }
  nZ.VERSION = "3.1.0", nZ.prototype.canHandleRootDrop = function(e10) {
    return n$(e10.dataTransfer.items).filter((e11) => "string" === e11.kind && "text/uri-list" === e11.type).length > 0;
  }, e.s(["f", 0, nZ], 131736), e.s([], 528320);
}, 541264, (e, t, i) => {
  t.exports = function(e2) {
    if ("number" != typeof e2 || isNaN(e2)) throw TypeError("Expected a number, got " + typeof e2);
    var t2 = e2 < 0, i2 = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    if (t2 && (e2 = -e2), e2 < 1) return (t2 ? "-" : "") + e2 + " B";
    var r = Math.min(Math.floor(Math.log(e2) / Math.log(1024)), i2.length - 1);
    e2 = Number(e2 / Math.pow(1024, r));
    var s = i2[r];
    return e2 >= 10 || e2 % 1 == 0 ? (t2 ? "-" : "") + e2.toFixed(0) + " " + s : (t2 ? "-" : "") + e2.toFixed(1) + " " + s;
  };
}, 767365, 554712, (e) => {
  "use strict";
  let t;
  var i = e.i(191788), r = e.i(111756);
  e.i(438078);
  var s = e.i(214190), n = s, o = e.i(655929);
  let a = { STATE_ERROR: "error", STATE_WAITING: "waiting", STATE_PREPROCESSING: "preprocessing", STATE_UPLOADING: "uploading", STATE_POSTPROCESSING: "postprocessing", STATE_COMPLETE: "complete" };
  var l = e.i(272043);
  function u(e10) {
    let t10, i2, r2 = [];
    for (let { progress: s2 } of Object.values(e10)) {
      let { preprocess: e11, postprocess: n2 } = s2;
      null == i2 && (e11 || n2) && ({ mode: t10, message: i2 } = e11 || n2), (null == e11 ? void 0 : e11.mode) === "determinate" && r2.push(e11.value), (null == n2 ? void 0 : n2.mode) === "determinate" && r2.push(n2.value);
    }
    return { mode: t10, message: i2, value: r2.reduce((e11, t11) => e11 + t11 / r2.length, 0) };
  }
  var h = e.i(56018), p = e.i(296285);
  function d(e10) {
    let { newFiles: t10, isUploadStarted: i2, recoveredState: s2, i18n: n2, uploadState: o2, isSomeGhost: u2, startUpload: h2 } = e10, p2 = (0, l.default)("uppy-u-reset", "uppy-c-btn", "uppy-StatusBar-actionBtn", "uppy-StatusBar-actionBtn--upload", { "uppy-c-btn-primary": o2 === a.STATE_WAITING }, { "uppy-StatusBar-actionBtn--disabled": u2 }), d2 = n2(t10 && i2 && !s2 ? "uploadXNewFiles" : "uploadXFiles", { smart_count: t10 });
    return (0, r.h)("button", { type: "button", className: p2, "aria-label": n2("uploadXFiles", { smart_count: t10 }), onClick: h2, disabled: u2, "data-uppy-super-focusable": true }, d2);
  }
  function c(e10) {
    let { i18n: t10, uppy: i2 } = e10;
    return (0, r.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-StatusBar-actionBtn uppy-StatusBar-actionBtn--retry", "aria-label": t10("retryUpload"), onClick: () => i2.retryAll(), "data-uppy-super-focusable": true }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "8", height: "10", viewBox: "0 0 8 10" }, (0, r.h)("path", { d: "M4 2.408a2.75 2.75 0 1 0 2.75 2.75.626.626 0 0 1 1.25.018v.023a4 4 0 1 1-4-4.041V.25a.25.25 0 0 1 .389-.208l2.299 1.533a.25.25 0 0 1 0 .416l-2.3 1.533A.25.25 0 0 1 4 3.316v-.908z" })), t10("retry"));
  }
  function f(e10) {
    let { i18n: t10, uppy: i2 } = e10;
    return (0, r.h)("button", { type: "button", className: "uppy-u-reset uppy-StatusBar-actionCircleBtn", title: t10("cancel"), "aria-label": t10("cancel"), onClick: () => i2.cancelAll(), "data-cy": "cancel", "data-uppy-super-focusable": true }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "16", height: "16", viewBox: "0 0 16 16" }, (0, r.h)("g", { fill: "none", fillRule: "evenodd" }, (0, r.h)("circle", { fill: "#888", cx: "8", cy: "8", r: "8" }), (0, r.h)("path", { fill: "#FFF", d: "M9.283 8l2.567 2.567-1.283 1.283L8 9.283 5.433 11.85 4.15 10.567 6.717 8 4.15 5.433 5.433 4.15 8 6.717l2.567-2.567 1.283 1.283z" }))));
  }
  function m(e10) {
    let { isAllPaused: t10, i18n: i2, isAllComplete: s2, resumableUploads: n2, uppy: o2 } = e10, a2 = i2(t10 ? "resume" : "pause");
    return (0, r.h)("button", { title: a2, "aria-label": a2, className: "uppy-u-reset uppy-StatusBar-actionCircleBtn", type: "button", onClick: function() {
      return s2 ? null : n2 ? t10 ? o2.resumeAll() : o2.pauseAll() : o2.cancelAll();
    }, "data-uppy-super-focusable": true }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "16", height: "16", viewBox: "0 0 16 16" }, (0, r.h)("g", { fill: "none", fillRule: "evenodd" }, (0, r.h)("circle", { fill: "#888", cx: "8", cy: "8", r: "8" }), (0, r.h)("path", { fill: "#FFF", d: t10 ? "M6 4.25L11.5 8 6 11.75z" : "M5 4.5h2v7H5v-7zm4 0h2v7H9v-7z" }))));
  }
  function g(e10) {
    let { i18n: t10, doneButtonHandler: i2 } = e10;
    return (0, r.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-StatusBar-actionBtn uppy-StatusBar-actionBtn--done", onClick: i2, "data-uppy-super-focusable": true }, t10("done"));
  }
  function y() {
    return (0, r.h)("svg", { className: "uppy-StatusBar-spinner", "aria-hidden": "true", focusable: "false", width: "14", height: "14" }, (0, r.h)("path", { d: "M13.983 6.547c-.12-2.509-1.64-4.893-3.939-5.936-2.48-1.127-5.488-.656-7.556 1.094C.524 3.367-.398 6.048.162 8.562c.556 2.495 2.46 4.52 4.94 5.183 2.932.784 5.61-.602 7.256-3.015-1.493 1.993-3.745 3.309-6.298 2.868-2.514-.434-4.578-2.349-5.153-4.84a6.226 6.226 0 0 1 2.98-6.778C6.34.586 9.74 1.1 11.373 3.493c.407.596.693 1.282.842 1.988.127.598.073 1.197.161 1.794.078.525.543 1.257 1.15.864.525-.341.49-1.05.456-1.592-.007-.15.02.3 0 0", fillRule: "evenodd" }));
  }
  function b(e10) {
    let { progress: t10 } = e10, { value: i2, mode: s2, message: n2 } = t10, o2 = Math.round(100 * i2);
    return (0, r.h)("div", { className: "uppy-StatusBar-content" }, (0, r.h)(y, null), "determinate" === s2 ? `${o2}% \xB7 ` : "", n2);
  }
  function v(e10) {
    let { i18n: t10, complete: i2, numUploads: s2 } = e10;
    return (0, r.h)("div", { className: "uppy-StatusBar-statusSecondary" }, t10("filesUploadedOfTotal", { complete: i2, smart_count: s2 }));
  }
  function w(e10) {
    let { i18n: t10, newFiles: i2, startUpload: s2 } = e10, n2 = (0, l.default)("uppy-u-reset", "uppy-c-btn", "uppy-StatusBar-actionBtn", "uppy-StatusBar-actionBtn--uploadNewlyAdded");
    return (0, r.h)("div", { className: "uppy-StatusBar-statusSecondary" }, (0, r.h)("div", { className: "uppy-StatusBar-statusSecondaryHint" }, t10("xMoreFilesAdded", { smart_count: i2 })), (0, r.h)("button", { type: "button", className: n2, "aria-label": t10("uploadXFiles", { smart_count: i2 }), onClick: s2 }, t10("upload")));
  }
  let _ = (0, h.default)(function(e10) {
    let t10, i2, s2, n2, { numUploads: o2, complete: a2, totalUploadedSize: l2, totalSize: u2, totalETA: h2, i18n: d2 } = e10, c2 = o2 > 1;
    return (0, r.h)("div", { className: "uppy-StatusBar-statusSecondary" }, c2 && d2("filesUploadedOfTotal", { complete: a2, smart_count: o2 }), (0, r.h)("span", { className: "uppy-StatusBar-additionalInfo" }, c2 && " \xB7 ", d2("dataUploadedOfTotal", { complete: (0, p.default)(l2), total: (0, p.default)(u2) }), " \xB7 ", d2("xTimeLeft", { time: (i2 = 0 === (t10 = { hours: Math.floor(h2 / 3600) % 24, minutes: Math.floor(h2 / 60) % 60, seconds: Math.floor(h2 % 60) }).hours ? "" : `${t10.hours}h`, s2 = 0 === t10.minutes ? "" : `${0 === t10.hours ? t10.minutes : ` ${t10.minutes.toString(10).padStart(2, "0")}`}m`, n2 = 0 !== t10.hours ? "" : `${0 === t10.minutes ? t10.seconds : ` ${t10.seconds.toString(10).padStart(2, "0")}`}s`, `${i2}${s2}${n2}`) })));
  }, 500, { leading: true, trailing: true });
  function k(e10) {
    let { i18n: t10, supportsUploadProgress: i2, totalProgress: s2, showProgressDetails: n2, isUploadStarted: o2, isAllComplete: a2, isAllPaused: l2, newFiles: u2, numUploads: h2, complete: p2, totalUploadedSize: d2, totalSize: c2, totalETA: f2, startUpload: m2 } = e10, g2 = u2 && o2;
    if (!o2 || a2) return null;
    let b2 = l2 ? t10("paused") : t10("uploading");
    return (0, r.h)("div", { className: "uppy-StatusBar-content", "aria-label": b2, title: b2 }, l2 ? null : (0, r.h)(y, null), (0, r.h)("div", { className: "uppy-StatusBar-status" }, (0, r.h)("div", { className: "uppy-StatusBar-statusPrimary" }, i2 ? `${b2}: ${s2}%` : b2), l2 || g2 || !n2 ? null : i2 ? (0, r.h)(_, { numUploads: h2, complete: p2, totalUploadedSize: d2, totalSize: c2, totalETA: f2, i18n: t10 }) : (0, r.h)(v, { i18n: t10, complete: p2, numUploads: h2 }), g2 ? (0, r.h)(w, { i18n: t10, newFiles: u2, startUpload: m2 }) : null));
  }
  function S(e10) {
    let { i18n: t10 } = e10;
    return (0, r.h)("div", { className: "uppy-StatusBar-content", role: "status", title: t10("complete") }, (0, r.h)("div", { className: "uppy-StatusBar-status" }, (0, r.h)("div", { className: "uppy-StatusBar-statusPrimary" }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-StatusBar-statusIndicator uppy-c-icon", width: "15", height: "11", viewBox: "0 0 15 11" }, (0, r.h)("path", { d: "M.414 5.843L1.627 4.63l3.472 3.472L13.202 0l1.212 1.213L5.1 10.528z" })), t10("complete"))));
  }
  function P(e10) {
    let { error: t10, i18n: i2, complete: s2, numUploads: n2 } = e10;
    return (0, r.h)("div", { className: "uppy-StatusBar-content", title: i2("uploadFailed") }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-StatusBar-statusIndicator uppy-c-icon", width: "11", height: "11", viewBox: "0 0 11 11" }, (0, r.h)("path", { d: "M4.278 5.5L0 1.222 1.222 0 5.5 4.278 9.778 0 11 1.222 6.722 5.5 11 9.778 9.778 11 5.5 6.722 1.222 11 0 9.778z" })), (0, r.h)("div", { className: "uppy-StatusBar-status" }, (0, r.h)("div", { className: "uppy-StatusBar-statusPrimary" }, i2("uploadFailed"), (0, r.h)("button", { className: "uppy-u-reset uppy-StatusBar-details", "aria-label": i2("showErrorDetails"), "data-microtip-position": "top-right", "data-microtip-size": "medium", onClick: function() {
      alert(`${i2("uploadFailed")} 

 ${t10}`);
    }, type: "button" }, "?")), (0, r.h)(v, { i18n: i2, complete: s2, numUploads: n2 })));
  }
  let { STATE_ERROR: O, STATE_WAITING: C, STATE_PREPROCESSING: E, STATE_UPLOADING: A, STATE_POSTPROCESSING: x, STATE_COMPLETE: T } = a, F = { strings: { uploading: "Uploading", complete: "Complete", uploadFailed: "Upload failed", paused: "Paused", retry: "Retry", cancel: "Cancel", pause: "Pause", resume: "Resume", done: "Done", filesUploadedOfTotal: { 0: "%{complete} of %{smart_count} file uploaded", 1: "%{complete} of %{smart_count} files uploaded" }, dataUploadedOfTotal: "%{complete} of %{total}", xTimeLeft: "%{time} left", uploadXFiles: { 0: "Upload %{smart_count} file", 1: "Upload %{smart_count} files" }, uploadXNewFiles: { 0: "Upload +%{smart_count} file", 1: "Upload +%{smart_count} files" }, upload: "Upload", retryUpload: "Retry upload", xMoreFilesAdded: { 0: "%{smart_count} more file added", 1: "%{smart_count} more files added" }, showErrorDetails: "Show error details" } };
  class R extends n.f {
    constructor(e10, t10) {
      super(e10, t10), this.startUpload = () => {
        let { recoveredState: e11 } = this.uppy.getState();
        return e11 ? void this.uppy.emit("restore-confirmed") : this.uppy.upload().catch(() => {
        });
      }, this.id = this.opts.id || "StatusBar", this.title = "StatusBar", this.type = "progressindicator", this.defaultLocale = F, this.opts = { target: "body", hideUploadButton: false, hideRetryButton: false, hidePauseResumeButton: false, hideCancelButton: false, showProgressDetails: false, hideAfterFinish: true, doneButtonHandler: null, ...t10 }, this.i18nInit(), this.render = this.render.bind(this), this.install = this.install.bind(this);
    }
    render(e10) {
      var t10;
      let i2, s2, { capabilities: n2, files: o2, allowNewUpload: h2, totalProgress: p2, error: y2, recoveredState: v2 } = e10, { newFiles: w2, startedFiles: _2, completeFiles: F2, inProgressNotPausedFiles: R2, isUploadStarted: U2, isAllComplete: D2, isAllErrored: N2, isAllPaused: I2, isUploadInProgress: j2, isSomeGhost: L2 } = this.uppy.getObjectOfFilesPerState(), B2 = v2 ? Object.values(o2) : w2, M2 = 0 === (s2 = (i2 = 0, (t10 = R2).forEach((e11) => {
        i2 += (function(e12) {
          if (!e12.bytesUploaded) return 0;
          let t11 = Date.now() - e12.uploadStarted;
          return e12.bytesUploaded / (t11 / 1e3);
        })(e11.progress);
      }), i2)) ? 0 : Math.round(t10.reduce((e11, t11) => {
        var i3;
        return e11 + ((i3 = t11.progress).bytesTotal - i3.bytesUploaded);
      }, 0) / s2 * 10) / 10, z2 = !!n2.resumableUploads, q2 = false !== n2.uploadProgress, $2 = 0, H2 = 0;
      return _2.forEach((e11) => {
        $2 += e11.progress.bytesTotal || 0, H2 += e11.progress.bytesUploaded || 0;
      }), (function(e11) {
        let { newFiles: t11, allowNewUpload: i3, isUploadInProgress: s3, isAllPaused: n3, resumableUploads: o3, error: a2, hideUploadButton: h3, hidePauseResumeButton: p3, hideCancelButton: y3, hideRetryButton: v3, recoveredState: w3, uploadState: _3, totalProgress: F3, files: R3, supportsUploadProgress: U3, hideAfterFinish: D3, isSomeGhost: N3, doneButtonHandler: I3, isUploadStarted: j3, i18n: L3, startUpload: B3, uppy: M3, isAllComplete: z3, showProgressDetails: q3, numUploads: $3, complete: H3, totalSize: V2, totalETA: W2, totalUploadedSize: X2 } = e11, G2 = (function() {
          switch (_3) {
            case x:
            case E: {
              let e12 = u(R3);
              if ("determinate" === e12.mode) return 100 * e12.value;
              return F3;
            }
            case O:
              return null;
            case A:
              if (!U3) return null;
              return F3;
            default:
              return F3;
          }
        })(), K2 = (function() {
          if (w3) return false;
          switch (_3) {
            case C:
              return h3 || 0 === t11;
            case T:
              return D3;
            default:
              return false;
          }
        })(), Y2 = null != G2 ? G2 : 100, Q2 = !a2 && t11 && !s3 && !n3 && i3 && !h3, J2 = !y3 && _3 !== C && _3 !== T, Z2 = o3 && !p3 && _3 === A, ee2 = a2 && !z3 && !v3, et2 = I3 && _3 === T, ei2 = (0, l.default)("uppy-StatusBar-progress", { "is-indeterminate": (function() {
          switch (_3) {
            case x:
            case E: {
              let { mode: e12 } = u(R3);
              return "indeterminate" === e12;
            }
            case A:
              if (!U3) return true;
              return false;
            default:
              return false;
          }
        })() }), er2 = (0, l.default)("uppy-StatusBar", `is-${_3}`, { "has-ghosts": N3 });
        return (0, r.h)("div", { className: er2, "aria-hidden": K2 }, (0, r.h)("div", { className: ei2, style: { width: `${Y2}%` }, role: "progressbar", "aria-label": `${Y2}%`, "aria-valuetext": `${Y2}%`, "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": G2 }), (() => {
          switch (_3) {
            case E:
            case x:
              return (0, r.h)(b, { progress: u(R3) });
            case T:
              return (0, r.h)(S, { i18n: L3 });
            case O:
              return (0, r.h)(P, { error: a2, i18n: L3, numUploads: $3, complete: H3 });
            case A:
              return (0, r.h)(k, { i18n: L3, supportsUploadProgress: U3, totalProgress: F3, showProgressDetails: q3, isUploadStarted: j3, isAllComplete: z3, isAllPaused: n3, newFiles: t11, numUploads: $3, complete: H3, totalUploadedSize: X2, totalSize: V2, totalETA: W2, startUpload: B3 });
            default:
              return null;
          }
        })(), (0, r.h)("div", { className: "uppy-StatusBar-actions" }, w3 || Q2 ? (0, r.h)(d, { newFiles: t11, isUploadStarted: j3, recoveredState: w3, i18n: L3, isSomeGhost: N3, startUpload: B3, uploadState: _3 }) : null, ee2 ? (0, r.h)(c, { i18n: L3, uppy: M3 }) : null, Z2 ? (0, r.h)(m, { isAllPaused: n3, i18n: L3, isAllComplete: z3, resumableUploads: o3, uppy: M3 }) : null, J2 ? (0, r.h)(f, { i18n: L3, uppy: M3 }) : null, et2 ? (0, r.h)(g, { i18n: L3, doneButtonHandler: I3 }) : null));
      })({ error: y2, uploadState: (function(e11, t11, i3, r2) {
        if (e11 && !t11) return a.STATE_ERROR;
        if (t11) return a.STATE_COMPLETE;
        if (i3) return a.STATE_WAITING;
        let s3 = a.STATE_WAITING, n3 = Object.keys(r2);
        for (let e12 = 0; e12 < n3.length; e12++) {
          let { progress: t12 } = r2[n3[e12]];
          if (t12.uploadStarted && !t12.uploadComplete) return a.STATE_UPLOADING;
          t12.preprocess && s3 !== a.STATE_UPLOADING && (s3 = a.STATE_PREPROCESSING), t12.postprocess && s3 !== a.STATE_UPLOADING && s3 !== a.STATE_PREPROCESSING && (s3 = a.STATE_POSTPROCESSING);
        }
        return s3;
      })(y2, D2, v2, e10.files || {}), allowNewUpload: h2, totalProgress: p2, totalSize: $2, totalUploadedSize: H2, isAllComplete: false, isAllPaused: I2, isAllErrored: N2, isUploadStarted: U2, isUploadInProgress: j2, isSomeGhost: L2, recoveredState: v2, complete: F2.length, newFiles: B2.length, numUploads: _2.length, totalETA: M2, files: o2, i18n: this.i18n, uppy: this.uppy, startUpload: this.startUpload, doneButtonHandler: this.opts.doneButtonHandler, resumableUploads: z2, supportsUploadProgress: q2, showProgressDetails: this.opts.showProgressDetails, hideUploadButton: this.opts.hideUploadButton, hideRetryButton: this.opts.hideRetryButton, hidePauseResumeButton: this.opts.hidePauseResumeButton, hideCancelButton: this.opts.hideCancelButton, hideAfterFinish: this.opts.hideAfterFinish, isTargetDOMEl: this.isTargetDOMEl });
    }
    onMount() {
      let e10 = this.el;
      (0, o.f)(e10) || (e10.dir = "ltr");
    }
    install() {
      let { target: e10 } = this.opts;
      e10 && this.mount(e10, this);
    }
    uninstall() {
      this.unmount();
    }
  }
  R.VERSION = "3.0.1";
  var U = s, D = r;
  class N extends D.s {
    constructor() {
      super(...arguments), this.ref = (0, D.J)();
    }
    componentWillEnter(e10) {
      this.ref.current.style.opacity = "1", this.ref.current.style.transform = "none", setTimeout(e10, 300);
    }
    componentWillLeave(e10) {
      this.ref.current.style.opacity = "0", this.ref.current.style.transform = "translateY(350%)", setTimeout(e10, 300);
    }
    render() {
      let { children: e10 } = this.props;
      return (0, D.h)("div", { className: "uppy-Informer-animated", ref: this.ref }, e10);
    }
  }
  var I = r;
  function j(e10) {
    let t10 = {};
    for (let i2 = 0; i2 < e10.length; i2++) null != e10[i2] && (t10[(function(e11, t11) {
      var i3;
      return null != (i3 = null == e11 ? void 0 : e11.key) ? i3 : t11;
    })(e10[i2], i2.toString(36))] = e10[i2]);
    return t10;
  }
  class L extends I.s {
    constructor(e10, t10) {
      super(e10, t10), this.refs = {}, this.state = { children: j((0, I.H)((0, I.H)(this.props.children)) || []) }, this.performAppear = this.performAppear.bind(this), this.performEnter = this.performEnter.bind(this), this.performLeave = this.performLeave.bind(this);
    }
    componentWillMount() {
      this.currentlyTransitioningKeys = {}, this.keysToAbortLeave = [], this.keysToEnter = [], this.keysToLeave = [];
    }
    componentDidMount() {
      let e10 = this.state.children;
      for (let t10 in e10) e10[t10] && this.performAppear(t10);
    }
    componentWillReceiveProps(e10) {
      let t10, i2 = j((0, I.H)(e10.children) || []), r2 = this.state.children;
      for (t10 in this.setState((e11) => ({ children: (function(e12, t11) {
        e12 = e12 || {}, t11 = t11 || {};
        let i3 = (i4) => t11.hasOwnProperty(i4) ? t11[i4] : e12[i4], r3 = {}, s2 = [];
        for (let i4 in e12) t11.hasOwnProperty(i4) ? s2.length && (r3[i4] = s2, s2 = []) : s2.push(i4);
        let n2 = {};
        for (let e13 in t11) {
          if (r3.hasOwnProperty(e13)) for (let t12 = 0; t12 < r3[e13].length; t12++) {
            let s3 = r3[e13][t12];
            n2[r3[e13][t12]] = i3(s3);
          }
          n2[e13] = i3(e13);
        }
        for (let e13 = 0; e13 < s2.length; e13++) n2[s2[e13]] = i3(s2[e13]);
        return n2;
      })(e11.children, i2) })), i2) if (i2.hasOwnProperty(t10)) {
        let e11 = r2 && r2.hasOwnProperty(t10);
        i2[t10] && e11 && this.currentlyTransitioningKeys[t10] ? (this.keysToEnter.push(t10), this.keysToAbortLeave.push(t10)) : !i2[t10] || e11 || this.currentlyTransitioningKeys[t10] || this.keysToEnter.push(t10);
      }
      for (t10 in r2) if (r2.hasOwnProperty(t10)) {
        let e11 = i2 && i2.hasOwnProperty(t10);
        !r2[t10] || e11 || this.currentlyTransitioningKeys[t10] || this.keysToLeave.push(t10);
      }
    }
    componentDidUpdate() {
      let { keysToEnter: e10 } = this;
      this.keysToEnter = [], e10.forEach(this.performEnter);
      let { keysToLeave: t10 } = this;
      this.keysToLeave = [], t10.forEach(this.performLeave);
    }
    _finishAbort(e10) {
      let t10 = this.keysToAbortLeave.indexOf(e10);
      -1 !== t10 && this.keysToAbortLeave.splice(t10, 1);
    }
    performAppear(e10) {
      this.currentlyTransitioningKeys[e10] = true;
      let t10 = this.refs[e10];
      t10.componentWillAppear ? t10.componentWillAppear(this._handleDoneAppearing.bind(this, e10)) : this._handleDoneAppearing(e10);
    }
    _handleDoneAppearing(e10) {
      let t10 = this.refs[e10];
      t10.componentDidAppear && t10.componentDidAppear(), delete this.currentlyTransitioningKeys[e10], this._finishAbort(e10);
      let i2 = j((0, I.H)(this.props.children) || []);
      i2 && i2.hasOwnProperty(e10) || this.performLeave(e10);
    }
    performEnter(e10) {
      this.currentlyTransitioningKeys[e10] = true;
      let t10 = this.refs[e10];
      t10.componentWillEnter ? t10.componentWillEnter(this._handleDoneEntering.bind(this, e10)) : this._handleDoneEntering(e10);
    }
    _handleDoneEntering(e10) {
      let t10 = this.refs[e10];
      t10.componentDidEnter && t10.componentDidEnter(), delete this.currentlyTransitioningKeys[e10], this._finishAbort(e10);
      let i2 = j((0, I.H)(this.props.children) || []);
      i2 && i2.hasOwnProperty(e10) || this.performLeave(e10);
    }
    performLeave(e10) {
      if (-1 !== this.keysToAbortLeave.indexOf(e10)) return;
      this.currentlyTransitioningKeys[e10] = true;
      let t10 = this.refs[e10];
      t10.componentWillLeave ? t10.componentWillLeave(this._handleDoneLeaving.bind(this, e10)) : this._handleDoneLeaving(e10);
    }
    _handleDoneLeaving(e10) {
      if (-1 !== this.keysToAbortLeave.indexOf(e10)) return;
      let t10 = this.refs[e10];
      t10.componentDidLeave && t10.componentDidLeave(), delete this.currentlyTransitioningKeys[e10];
      let i2 = j((0, I.H)(this.props.children) || []);
      if (i2 && i2.hasOwnProperty(e10)) this.performEnter(e10);
      else {
        let t11 = Object.assign({}, this.state.children);
        delete t11[e10], this.setState({ children: t11 });
      }
    }
    render(e10, t10) {
      let { childFactory: i2, transitionLeave: r2, transitionName: s2, transitionAppear: n2, transitionEnter: o2, transitionLeaveTimeout: a2, transitionEnterTimeout: l2, transitionAppearTimeout: u2, component: h2, ...p2 } = e10, { children: d2 } = t10, c2 = Object.entries(d2).map((e11) => {
        var t11;
        let r3, [s3, n3] = e11;
        if (!n3) return;
        let o3 = (t11 = this, (r3 = t11._ptgLinkedRefs || (t11._ptgLinkedRefs = {}))[s3] || (r3[s3] = (e12) => {
          t11.refs[s3] = e12;
        }));
        return (0, I.o)(i2(n3), { ref: o3, key: s3 });
      }).filter(Boolean);
      return (0, I.h)(h2, p2, c2);
    }
  }
  L.defaultProps = { component: "span", childFactory: (e10) => e10 };
  class B extends U.f {
    constructor(e10, t10) {
      super(e10, t10), this.render = (e11) => (0, r.h)("div", { className: "uppy uppy-Informer" }, (0, r.h)(L, null, e11.info.map((e12) => (0, r.h)(N, { key: e12.message }, (0, r.h)("p", { role: "alert" }, e12.message, " ", e12.details && (0, r.h)("span", { "aria-label": e12.details, "data-microtip-position": "top-left", "data-microtip-size": "medium", role: "tooltip", onClick: () => alert(`${e12.message} 

 ${e12.details}`) }, "?")))))), this.type = "progressindicator", this.id = this.opts.id || "Informer", this.title = "Informer", this.opts = { ...t10 };
    }
    install() {
      let { target: e10 } = this.opts;
      e10 && this.mount(e10, this);
    }
  }
  B.VERSION = "3.0.1";
  var M = s;
  let z = /^data:([^/]+\/[^,;]+(?:[^,]*?))(;base64)?,([\s\S]*)$/;
  function q(e10) {
    return e10.startsWith("blob:");
  }
  function $(e10) {
    return !!e10 && /^[^/]+\/(jpe?g|gif|png|svg|svg\+xml|bmp|webp|avif)$/.test(e10);
  }
  var H = e.i(350461), V = e.i(221168);
  function W(e10, t10, i2) {
    return t10 in e10 ? Object.defineProperty(e10, t10, { value: i2, enumerable: true, configurable: true, writable: true }) : e10[t10] = i2, e10;
  }
  var X = "u" > typeof self ? self : e.g;
  let G = "u" > typeof navigator, K = G && "u" < typeof HTMLImageElement, Y = !(void 0 === H.default || !H.default.versions || !H.default.versions.node), Q = X.Buffer, J = !!Q, Z = (e10) => void 0 !== e10;
  function ee(e10) {
    return void 0 === e10 || (e10 instanceof Map ? 0 === e10.size : 0 === Object.values(e10).filter(Z).length);
  }
  function et(e10) {
    let t10 = Error(e10);
    throw delete t10.stack, t10;
  }
  function ei(e10) {
    let t10, i2 = (t10 = 0, e10.ifd0.enabled && (t10 += 1024), e10.exif.enabled && (t10 += 2048), e10.makerNote && (t10 += 2048), e10.userComment && (t10 += 1024), e10.gps.enabled && (t10 += 512), e10.interop.enabled && (t10 += 100), e10.ifd1.enabled && (t10 += 1024), t10 + 2048);
    return e10.jfif.enabled && (i2 += 50), e10.xmp.enabled && (i2 += 2e4), e10.iptc.enabled && (i2 += 14e3), e10.icc.enabled && (i2 += 6e3), i2;
  }
  let er = (e10) => String.fromCharCode.apply(null, e10), es = "u" > typeof TextDecoder ? new TextDecoder("utf-8") : void 0;
  class en {
    static from(e10, t10) {
      return e10 instanceof this && e10.le === t10 ? e10 : new en(e10, void 0, void 0, t10);
    }
    constructor(e10, t10 = 0, i2, r2) {
      if ("boolean" == typeof r2 && (this.le = r2), Array.isArray(e10) && (e10 = new Uint8Array(e10)), 0 === e10) this.byteOffset = 0, this.byteLength = 0;
      else if (e10 instanceof ArrayBuffer) {
        void 0 === i2 && (i2 = e10.byteLength - t10);
        let r3 = new DataView(e10, t10, i2);
        this._swapDataView(r3);
      } else if (e10 instanceof Uint8Array || e10 instanceof DataView || e10 instanceof en) {
        void 0 === i2 && (i2 = e10.byteLength - t10), (t10 += e10.byteOffset) + i2 > e10.byteOffset + e10.byteLength && et("Creating view outside of available memory in ArrayBuffer");
        let r3 = new DataView(e10.buffer, t10, i2);
        this._swapDataView(r3);
      } else if ("number" == typeof e10) {
        let t11 = new DataView(new ArrayBuffer(e10));
        this._swapDataView(t11);
      } else et("Invalid input argument for BufferView: " + e10);
    }
    _swapArrayBuffer(e10) {
      this._swapDataView(new DataView(e10));
    }
    _swapBuffer(e10) {
      this._swapDataView(new DataView(e10.buffer, e10.byteOffset, e10.byteLength));
    }
    _swapDataView(e10) {
      this.dataView = e10, this.buffer = e10.buffer, this.byteOffset = e10.byteOffset, this.byteLength = e10.byteLength;
    }
    _lengthToEnd(e10) {
      return this.byteLength - e10;
    }
    set(e10, t10, i2 = en) {
      return e10 instanceof DataView || e10 instanceof en ? e10 = new Uint8Array(e10.buffer, e10.byteOffset, e10.byteLength) : e10 instanceof ArrayBuffer && (e10 = new Uint8Array(e10)), e10 instanceof Uint8Array || et("BufferView.set(): Invalid data argument."), this.toUint8().set(e10, t10), new i2(this, t10, e10.byteLength);
    }
    subarray(e10, t10) {
      return t10 = t10 || this._lengthToEnd(e10), new en(this, e10, t10);
    }
    toUint8() {
      return new Uint8Array(this.buffer, this.byteOffset, this.byteLength);
    }
    getUint8Array(e10, t10) {
      return new Uint8Array(this.buffer, this.byteOffset + e10, t10);
    }
    getString(e10 = 0, t10 = this.byteLength) {
      let i2 = this.getUint8Array(e10, t10);
      return es ? es.decode(i2) : J ? V.Buffer.from(i2).toString("utf8") : decodeURIComponent(escape(er(i2)));
    }
    getLatin1String(e10 = 0, t10 = this.byteLength) {
      return er(this.getUint8Array(e10, t10));
    }
    getUnicodeString(e10 = 0, t10 = this.byteLength) {
      let i2 = [];
      for (let r2 = 0; r2 < t10 && e10 + r2 < this.byteLength; r2 += 2) i2.push(this.getUint16(e10 + r2));
      return er(i2);
    }
    getInt8(e10) {
      return this.dataView.getInt8(e10);
    }
    getUint8(e10) {
      return this.dataView.getUint8(e10);
    }
    getInt16(e10, t10 = this.le) {
      return this.dataView.getInt16(e10, t10);
    }
    getInt32(e10, t10 = this.le) {
      return this.dataView.getInt32(e10, t10);
    }
    getUint16(e10, t10 = this.le) {
      return this.dataView.getUint16(e10, t10);
    }
    getUint32(e10, t10 = this.le) {
      return this.dataView.getUint32(e10, t10);
    }
    getFloat32(e10, t10 = this.le) {
      return this.dataView.getFloat32(e10, t10);
    }
    getFloat64(e10, t10 = this.le) {
      return this.dataView.getFloat64(e10, t10);
    }
    getFloat(e10, t10 = this.le) {
      return this.dataView.getFloat32(e10, t10);
    }
    getDouble(e10, t10 = this.le) {
      return this.dataView.getFloat64(e10, t10);
    }
    getUintBytes(e10, t10, i2) {
      switch (t10) {
        case 1:
          return this.getUint8(e10, i2);
        case 2:
          return this.getUint16(e10, i2);
        case 4:
          return this.getUint32(e10, i2);
        case 8:
          return this.getUint64 && this.getUint64(e10, i2);
      }
    }
    getUint(e10, t10, i2) {
      switch (t10) {
        case 8:
          return this.getUint8(e10, i2);
        case 16:
          return this.getUint16(e10, i2);
        case 32:
          return this.getUint32(e10, i2);
        case 64:
          return this.getUint64 && this.getUint64(e10, i2);
      }
    }
    toString(e10) {
      return this.dataView.toString(e10, this.constructor.name);
    }
    ensureChunk() {
    }
  }
  function eo(e10, t10) {
    et(`${e10} '${t10}' was not loaded, try using full build of exifr.`);
  }
  class ea extends Map {
    constructor(e10) {
      super(), this.kind = e10;
    }
    get(e10, t10) {
      var i2;
      return this.has(e10) || eo(this.kind, e10), t10 && (e10 in t10 || (i2 = this.kind, et(`Unknown ${i2} '${e10}'.`)), t10[e10].enabled || eo(this.kind, e10)), super.get(e10);
    }
    keyList() {
      return Array.from(this.keys());
    }
  }
  var el = new ea("file parser"), eu = new ea("segment parser"), eh = new ea("file reader");
  let ep = X.fetch;
  function ed(e10, t10) {
    return e10.startsWith("data:") || e10.length > 1e4 ? ef(e10, t10, "base64") : Y && e10.includes("://") ? ec(e10, t10, "url", em) : Y ? ef(e10, t10, "fs") : G ? ec(e10, t10, "url", em) : void et("Invalid input argument");
  }
  async function ec(e10, t10, i2, r2) {
    return eh.has(i2) ? ef(e10, t10, i2) : r2 ? (async function(e11, t11) {
      return new en(await t11(e11));
    })(e10, r2) : void et(`Parser ${i2} is not loaded`);
  }
  async function ef(e10, t10, i2) {
    let r2 = new (eh.get(i2))(e10, t10);
    return await r2.read(), r2;
  }
  let em = (e10) => ep(e10).then((e11) => e11.arrayBuffer()), eg = (e10) => new Promise((t10, i2) => {
    let r2 = new FileReader();
    r2.onloadend = () => t10(r2.result || new ArrayBuffer()), r2.onerror = i2, r2.readAsArrayBuffer(e10);
  });
  class ey extends Map {
    get tagKeys() {
      return this.allKeys || (this.allKeys = Array.from(this.keys())), this.allKeys;
    }
    get tagValues() {
      return this.allValues || (this.allValues = Array.from(this.values())), this.allValues;
    }
  }
  function eb(e10, t10, i2) {
    let r2 = new ey();
    for (let [e11, t11] of i2) r2.set(e11, t11);
    if (Array.isArray(t10)) for (let i3 of t10) e10.set(i3, r2);
    else e10.set(t10, r2);
    return r2;
  }
  function ev(e10, t10, i2) {
    let r2, s2 = e10.get(t10);
    for (r2 of i2) s2.set(r2[0], r2[1]);
  }
  let ew = /* @__PURE__ */ new Map(), e_ = /* @__PURE__ */ new Map(), ek = /* @__PURE__ */ new Map(), eS = ["chunked", "firstChunkSize", "firstChunkSizeNode", "firstChunkSizeBrowser", "chunkSize", "chunkLimit"], eP = ["jfif", "xmp", "icc", "iptc", "ihdr"], eO = ["tiff", ...eP], eC = ["ifd0", "ifd1", "exif", "gps", "interop"], eE = [...eO, ...eC], eA = ["makerNote", "userComment"], ex = ["translateKeys", "translateValues", "reviveValues", "multiSegment"], eT = [...ex, "sanitize", "mergeOutput", "silentErrors"];
  class eF {
    get translate() {
      return this.translateKeys || this.translateValues || this.reviveValues;
    }
  }
  class eR extends eF {
    get needed() {
      return this.enabled || this.deps.size > 0;
    }
    constructor(e10, t10, i2, r2) {
      if (super(), W(this, "enabled", false), W(this, "skip", /* @__PURE__ */ new Set()), W(this, "pick", /* @__PURE__ */ new Set()), W(this, "deps", /* @__PURE__ */ new Set()), W(this, "translateKeys", false), W(this, "translateValues", false), W(this, "reviveValues", false), this.key = e10, this.enabled = t10, this.parse = this.enabled, this.applyInheritables(r2), this.canBeFiltered = eC.includes(e10), this.canBeFiltered && (this.dict = ew.get(e10)), void 0 !== i2) if (Array.isArray(i2)) this.parse = this.enabled = true, this.canBeFiltered && i2.length > 0 && this.translateTagSet(i2, this.pick);
      else if ("object" == typeof i2) {
        if (this.enabled = true, this.parse = false !== i2.parse, this.canBeFiltered) {
          let { pick: e11, skip: t11 } = i2;
          e11 && e11.length > 0 && this.translateTagSet(e11, this.pick), t11 && t11.length > 0 && this.translateTagSet(t11, this.skip);
        }
        this.applyInheritables(i2);
      } else true === i2 || false === i2 ? this.parse = this.enabled = i2 : et(`Invalid options argument: ${i2}`);
    }
    applyInheritables(e10) {
      let t10, i2;
      for (t10 of ex) void 0 !== (i2 = e10[t10]) && (this[t10] = i2);
    }
    translateTagSet(e10, t10) {
      if (this.dict) {
        let i2, r2, { tagKeys: s2, tagValues: n2 } = this.dict;
        for (i2 of e10) "string" == typeof i2 ? (-1 === (r2 = n2.indexOf(i2)) && (r2 = s2.indexOf(Number(i2))), -1 !== r2 && t10.add(Number(s2[r2]))) : t10.add(i2);
      } else for (let i2 of e10) t10.add(i2);
    }
    finalizeFilters() {
      !this.enabled && this.deps.size > 0 ? (this.enabled = true, eL(this.pick, this.deps)) : this.enabled && this.pick.size > 0 && eL(this.pick, this.deps);
    }
  }
  var eU = { jfif: false, tiff: true, xmp: false, icc: false, iptc: false, ifd0: true, ifd1: false, exif: true, gps: true, interop: false, ihdr: void 0, makerNote: false, userComment: false, multiSegment: false, skip: [], pick: [], translateKeys: true, translateValues: true, reviveValues: true, sanitize: true, mergeOutput: true, silentErrors: true, chunked: true, firstChunkSize: void 0, firstChunkSizeNode: 512, firstChunkSizeBrowser: 65536, chunkSize: 65536, chunkLimit: 5 }, eD = /* @__PURE__ */ new Map();
  class eN extends eF {
    static useCached(e10) {
      let t10 = eD.get(e10);
      return void 0 !== t10 || (t10 = new this(e10), eD.set(e10, t10)), t10;
    }
    constructor(e10) {
      super(), true === e10 ? this.setupFromTrue() : void 0 === e10 ? this.setupFromUndefined() : Array.isArray(e10) ? this.setupFromArray(e10) : "object" == typeof e10 ? this.setupFromObject(e10) : et(`Invalid options argument ${e10}`), void 0 === this.firstChunkSize && (this.firstChunkSize = G ? this.firstChunkSizeBrowser : this.firstChunkSizeNode), this.mergeOutput && (this.ifd1.enabled = false), this.filterNestedSegmentTags(), this.traverseTiffDependencyTree(), this.checkLoadedPlugins();
    }
    setupFromUndefined() {
      let e10;
      for (e10 of eS) this[e10] = eU[e10];
      for (e10 of eT) this[e10] = eU[e10];
      for (e10 of eA) this[e10] = eU[e10];
      for (e10 of eE) this[e10] = new eR(e10, eU[e10], void 0, this);
    }
    setupFromTrue() {
      let e10;
      for (e10 of eS) this[e10] = eU[e10];
      for (e10 of eT) this[e10] = eU[e10];
      for (e10 of eA) this[e10] = true;
      for (e10 of eE) this[e10] = new eR(e10, true, void 0, this);
    }
    setupFromArray(e10) {
      let t10;
      for (t10 of eS) this[t10] = eU[t10];
      for (t10 of eT) this[t10] = eU[t10];
      for (t10 of eA) this[t10] = eU[t10];
      for (t10 of eE) this[t10] = new eR(t10, false, void 0, this);
      this.setupGlobalFilters(e10, void 0, eC);
    }
    setupFromObject(e10) {
      let t10;
      for (t10 of (eC.ifd0 = eC.ifd0 || eC.image, eC.ifd1 = eC.ifd1 || eC.thumbnail, Object.assign(this, e10), eS)) this[t10] = ej(e10[t10], eU[t10]);
      for (t10 of eT) this[t10] = ej(e10[t10], eU[t10]);
      for (t10 of eA) this[t10] = ej(e10[t10], eU[t10]);
      for (t10 of eO) this[t10] = new eR(t10, eU[t10], e10[t10], this);
      for (t10 of eC) this[t10] = new eR(t10, eU[t10], e10[t10], this.tiff);
      this.setupGlobalFilters(e10.pick, e10.skip, eC, eE), true === e10.tiff ? this.batchEnableWithBool(eC, true) : false === e10.tiff ? this.batchEnableWithUserValue(eC, e10) : Array.isArray(e10.tiff) ? this.setupGlobalFilters(e10.tiff, void 0, eC) : "object" == typeof e10.tiff && this.setupGlobalFilters(e10.tiff.pick, e10.tiff.skip, eC);
    }
    batchEnableWithBool(e10, t10) {
      for (let i2 of e10) this[i2].enabled = t10;
    }
    batchEnableWithUserValue(e10, t10) {
      for (let i2 of e10) {
        let e11 = t10[i2];
        this[i2].enabled = false !== e11 && void 0 !== e11;
      }
    }
    setupGlobalFilters(e10, t10, i2, r2 = i2) {
      if (e10 && e10.length) {
        for (let e11 of r2) this[e11].enabled = false;
        for (let [t11, r3] of eI(e10, i2)) eL(this[t11].pick, r3), this[t11].enabled = true;
      } else if (t10 && t10.length) for (let [e11, r3] of eI(t10, i2)) eL(this[e11].skip, r3);
    }
    filterNestedSegmentTags() {
      let { ifd0: e10, exif: t10, xmp: i2, iptc: r2, icc: s2 } = this;
      this.makerNote ? t10.deps.add(37500) : t10.skip.add(37500), this.userComment ? t10.deps.add(37510) : t10.skip.add(37510), i2.enabled || e10.skip.add(700), r2.enabled || e10.skip.add(33723), s2.enabled || e10.skip.add(34675);
    }
    traverseTiffDependencyTree() {
      let { ifd0: e10, exif: t10, gps: i2, interop: r2 } = this;
      for (let s2 of (r2.needed && (t10.deps.add(40965), e10.deps.add(40965)), t10.needed && e10.deps.add(34665), i2.needed && e10.deps.add(34853), this.tiff.enabled = eC.some((e11) => true === this[e11].enabled) || this.makerNote || this.userComment, eC)) this[s2].finalizeFilters();
    }
    get onlyTiff() {
      return !eP.map((e10) => this[e10].enabled).some((e10) => true === e10) && this.tiff.enabled;
    }
    checkLoadedPlugins() {
      for (let e10 of eO) this[e10].enabled && !eu.has(e10) && eo("segment parser", e10);
    }
  }
  function eI(e10, t10) {
    let i2, r2, s2, n2, o2 = [];
    for (s2 of t10) {
      for (n2 of (i2 = ew.get(s2), r2 = [], i2)) (e10.includes(n2[0]) || e10.includes(n2[1])) && r2.push(n2[0]);
      r2.length && o2.push([s2, r2]);
    }
    return o2;
  }
  function ej(e10, t10) {
    return void 0 !== e10 ? e10 : void 0 !== t10 ? t10 : void 0;
  }
  function eL(e10, t10) {
    for (let i2 of t10) e10.add(i2);
  }
  W(eN, "default", eU);
  class eB {
    constructor(e10) {
      W(this, "parsers", {}), W(this, "output", {}), W(this, "errors", []), W(this, "pushToErrors", (e11) => this.errors.push(e11)), this.options = eN.useCached(e10);
    }
    async read(e10) {
      var t10;
      this.file = await (t10 = this.options, "string" == typeof e10 ? ed(e10, t10) : G && !K && e10 instanceof HTMLImageElement ? ed(e10.src, t10) : e10 instanceof Uint8Array || e10 instanceof ArrayBuffer || e10 instanceof DataView ? new en(e10) : G && e10 instanceof Blob ? ec(e10, t10, "blob", eg) : void et("Invalid input argument"));
    }
    setup() {
      if (this.fileParser) return;
      let { file: e10 } = this, t10 = e10.getUint16(0);
      for (let [i2, r2] of el) if (r2.canHandle(e10, t10)) return this.fileParser = new r2(this.options, this.file, this.parsers), e10[i2] = true;
      this.file.close && this.file.close(), et("Unknown file format");
    }
    async parse() {
      let { output: e10, errors: t10 } = this;
      return this.setup(), this.options.silentErrors ? (await this.executeParsers().catch(this.pushToErrors), t10.push(...this.fileParser.errors)) : await this.executeParsers(), this.file.close && this.file.close(), this.options.silentErrors && t10.length > 0 && (e10.errors = t10), ee(e10) ? void 0 : e10;
    }
    async executeParsers() {
      let { output: e10 } = this;
      await this.fileParser.parse();
      let t10 = Object.values(this.parsers).map(async (t11) => {
        let i2 = await t11.parse();
        t11.assignToOutput(e10, i2);
      });
      this.options.silentErrors && (t10 = t10.map((e11) => e11.catch(this.pushToErrors))), await Promise.all(t10);
    }
    async extractThumbnail() {
      var e10;
      this.setup();
      let { options: t10, file: i2 } = this, r2 = eu.get("tiff", t10);
      if (i2.tiff ? e10 = { start: 0, type: "tiff" } : i2.jpeg && (e10 = await this.fileParser.getOrFindSegment("tiff")), void 0 === e10) return;
      let s2 = await this.fileParser.ensureSegmentChunk(e10), n2 = this.parsers.tiff = new r2(s2, t10, i2), o2 = await n2.extractThumbnail();
      return i2.close && i2.close(), o2;
    }
  }
  async function eM(e10, t10) {
    let i2 = new eB(t10);
    return await i2.read(e10), i2.parse();
  }
  var ez = Object.freeze({ __proto__: null, parse: eM, Exifr: eB, fileParsers: el, segmentParsers: eu, fileReaders: eh, tagKeys: ew, tagValues: e_, tagRevivers: ek, createDictionary: eb, extendDictionary: ev, fetchUrlAsArrayBuffer: em, readBlobAsArrayBuffer: eg, chunkedProps: eS, otherSegments: eP, segments: eO, tiffBlocks: eC, segmentsAndBlocks: eE, tiffExtractables: eA, inheritables: ex, allFormatters: eT, Options: eN });
  class eq {
    static findPosition(e10, t10) {
      let i2 = e10.getUint16(t10 + 2) + 2, r2 = "function" == typeof this.headerLength ? this.headerLength(e10, t10, i2) : this.headerLength, s2 = t10 + r2, n2 = i2 - r2;
      return { offset: t10, length: i2, headerLength: r2, start: s2, size: n2, end: s2 + n2 };
    }
    static parse(e10, t10 = {}) {
      return new this(e10, new eN({ [this.type]: t10 }), e10).parse();
    }
    normalizeInput(e10) {
      return e10 instanceof en ? e10 : new en(e10);
    }
    constructor(e10, t10 = {}, i2) {
      W(this, "errors", []), W(this, "raw", /* @__PURE__ */ new Map()), W(this, "handleError", (e11) => {
        if (!this.options.silentErrors) throw e11;
        this.errors.push(e11.message);
      }), this.chunk = this.normalizeInput(e10), this.file = i2, this.type = this.constructor.type, this.globalOptions = this.options = t10, this.localOptions = t10[this.type], this.canTranslate = this.localOptions && this.localOptions.translate;
    }
    translate() {
      this.canTranslate && (this.translated = this.translateBlock(this.raw, this.type));
    }
    get output() {
      return this.translated ? this.translated : this.raw ? Object.fromEntries(this.raw) : void 0;
    }
    translateBlock(e10, t10) {
      let i2 = ek.get(t10), r2 = e_.get(t10), s2 = ew.get(t10), n2 = this.options[t10], o2 = n2.reviveValues && !!i2, a2 = n2.translateValues && !!r2, l2 = n2.translateKeys && !!s2, u2 = {};
      for (let [t11, n3] of e10) o2 && i2.has(t11) ? n3 = i2.get(t11)(n3) : a2 && r2.has(t11) && (n3 = this.translateValue(n3, r2.get(t11))), l2 && s2.has(t11) && (t11 = s2.get(t11) || t11), u2[t11] = n3;
      return u2;
    }
    translateValue(e10, t10) {
      return t10[e10] || t10.DEFAULT || e10;
    }
    assignToOutput(e10, t10) {
      this.assignObjectToOutput(e10, this.constructor.type, t10);
    }
    assignObjectToOutput(e10, t10, i2) {
      if (this.globalOptions.mergeOutput) return Object.assign(e10, i2);
      e10[t10] ? Object.assign(e10[t10], i2) : e10[t10] = i2;
    }
  }
  W(eq, "headerLength", 4), W(eq, "type", void 0), W(eq, "multiSegment", false), W(eq, "canHandle", () => false);
  class e$ extends class {
    constructor(e10, t10, i2) {
      W(this, "errors", []), W(this, "ensureSegmentChunk", async (e11) => {
        let t11 = e11.start, i3 = e11.size || 65536;
        if (this.file.chunked) if (this.file.available(t11, i3)) e11.chunk = this.file.subarray(t11, i3);
        else try {
          e11.chunk = await this.file.readChunk(t11, i3);
        } catch (t12) {
          et(`Couldn't read segment: ${JSON.stringify(e11)}. ${t12.message}`);
        }
        else this.file.byteLength > t11 + i3 ? e11.chunk = this.file.subarray(t11, i3) : void 0 === e11.size ? e11.chunk = this.file.subarray(t11) : et("Segment unreachable: " + JSON.stringify(e11));
        return e11.chunk;
      }), this.extendOptions && this.extendOptions(e10), this.options = e10, this.file = t10, this.parsers = i2;
    }
    injectSegment(e10, t10) {
      this.options[e10].enabled && this.createParser(e10, t10);
    }
    createParser(e10, t10) {
      let i2 = new (eu.get(e10))(t10, this.options, this.file);
      return this.parsers[e10] = i2;
    }
    createParsers(e10) {
      for (let t10 of e10) {
        let { type: e11, chunk: i2 } = t10, r2 = this.options[e11];
        if (r2 && r2.enabled) {
          let t11 = this.parsers[e11];
          t11 && t11.append || t11 || this.createParser(e11, i2);
        }
      }
    }
    async readSegments(e10) {
      let t10 = e10.map(this.ensureSegmentChunk);
      await Promise.all(t10);
    }
  } {
    constructor(...e10) {
      super(...e10), W(this, "appSegments", []), W(this, "jpegSegments", []), W(this, "unknownSegments", []);
    }
    static canHandle(e10, t10) {
      return 65496 === t10;
    }
    async parse() {
      await this.findAppSegments(), await this.readSegments(this.appSegments), this.mergeMultiSegments(), this.createParsers(this.mergedAppSegments || this.appSegments);
    }
    setupSegmentFinderArgs(e10) {
      true === e10 ? (this.findAll = true, this.wanted = new Set(eu.keyList())) : (e10 = void 0 === e10 ? eu.keyList().filter((e11) => this.options[e11].enabled) : e10.filter((e11) => this.options[e11].enabled && eu.has(e11)), this.findAll = false, this.remaining = new Set(e10), this.wanted = new Set(e10)), this.unfinishedMultiSegment = false;
    }
    async findAppSegments(e10 = 0, t10) {
      this.setupSegmentFinderArgs(t10);
      let { file: i2, findAll: r2, wanted: s2, remaining: n2 } = this;
      if (!r2 && this.file.chunked && (r2 = Array.from(s2).some((e11) => {
        let t11 = eu.get(e11), i3 = this.options[e11];
        return t11.multiSegment && i3.multiSegment;
      })) && await this.file.readWhole(), e10 = this.findAppSegmentsInRange(e10, i2.byteLength), !this.options.onlyTiff && i2.chunked) {
        let t11 = false;
        for (; n2.size > 0 && !t11 && (i2.canReadNextChunk || this.unfinishedMultiSegment); ) {
          let { nextChunkOffset: r3 } = i2, s3 = this.appSegments.some((e11) => !this.file.available(e11.offset || e11.start, e11.length || e11.size));
          if (t11 = e10 > r3 && !s3 ? !await i2.readNextChunk(e10) : !await i2.readNextChunk(r3), void 0 === (e10 = this.findAppSegmentsInRange(e10, i2.byteLength))) return;
        }
      }
    }
    findAppSegmentsInRange(e10, t10) {
      t10 -= 2;
      let i2, r2, s2, n2, o2, a2, { file: l2, findAll: u2, wanted: h2, remaining: p2, options: d2 } = this;
      for (; e10 < t10; e10++) if (255 === l2.getUint8(e10)) {
        var c2;
        if ((c2 = i2 = l2.getUint8(e10 + 1)) >= 224 && c2 <= 239) {
          if (r2 = l2.getUint16(e10 + 2), (s2 = (function(e11, t11, i3) {
            for (let [r3, s3] of eu) if (s3.canHandle(e11, t11, i3)) return r3;
          })(l2, e10, r2)) && h2.has(s2) && (o2 = (n2 = eu.get(s2)).findPosition(l2, e10), a2 = d2[s2], o2.type = s2, this.appSegments.push(o2), !u2 && (n2.multiSegment && a2.multiSegment ? (this.unfinishedMultiSegment = o2.chunkNumber < o2.chunkCount, this.unfinishedMultiSegment || p2.delete(s2)) : p2.delete(s2), 0 === p2.size))) break;
          d2.recordUnknownSegments && ((o2 = eq.findPosition(l2, e10)).marker = i2, this.unknownSegments.push(o2)), e10 += r2 + 1;
        } else if (192 === i2 || 194 === i2 || 196 === i2 || 219 === i2 || 221 === i2 || 218 === i2 || 254 === i2) {
          if (r2 = l2.getUint16(e10 + 2), 218 === i2 && false !== d2.stopAfterSos) return;
          d2.recordJpegSegments && this.jpegSegments.push({ offset: e10, length: r2, marker: i2 }), e10 += r2 + 1;
        }
      }
      return e10;
    }
    mergeMultiSegments() {
      if (!this.appSegments.some((e11) => e11.multiSegment)) return;
      let e10 = (function(e11, t10) {
        let i2, r2, s2, n2 = /* @__PURE__ */ new Map();
        for (let o2 = 0; o2 < e11.length; o2++) r2 = (i2 = e11[o2])[t10], n2.has(r2) ? s2 = n2.get(r2) : n2.set(r2, s2 = []), s2.push(i2);
        return Array.from(n2);
      })(this.appSegments, "type");
      this.mergedAppSegments = e10.map(([e11, t10]) => {
        let i2 = eu.get(e11, this.options);
        return i2.handleMultiSegments ? { type: e11, chunk: i2.handleMultiSegments(t10) } : t10[0];
      });
    }
    getSegment(e10) {
      return this.appSegments.find((t10) => t10.type === e10);
    }
    async getOrFindSegment(e10) {
      let t10 = this.getSegment(e10);
      return void 0 === t10 && (await this.findAppSegments(0, [e10]), t10 = this.getSegment(e10)), t10;
    }
  }
  W(e$, "type", "jpeg"), el.set("jpeg", e$);
  let eH = [void 0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8, 4];
  class eV extends eq {
    parseHeader() {
      var e10 = this.chunk.getUint16();
      18761 === e10 ? this.le = true : 19789 === e10 && (this.le = false), this.chunk.le = this.le, this.headerParsed = true;
    }
    parseTags(e10, t10, i2 = /* @__PURE__ */ new Map()) {
      let { pick: r2, skip: s2 } = this.options[t10], n2 = (r2 = new Set(r2)).size > 0, o2 = 0 === s2.size, a2 = this.chunk.getUint16(e10);
      e10 += 2;
      for (let l2 = 0; l2 < a2; l2++) {
        let a3 = this.chunk.getUint16(e10);
        if (n2) {
          if (r2.has(a3) && (i2.set(a3, this.parseTag(e10, a3, t10)), r2.delete(a3), 0 === r2.size)) break;
        } else !o2 && s2.has(a3) || i2.set(a3, this.parseTag(e10, a3, t10));
        e10 += 12;
      }
      return i2;
    }
    parseTag(e10, t10, i2) {
      var r2;
      let { chunk: s2 } = this, n2 = s2.getUint16(e10 + 2), o2 = s2.getUint32(e10 + 4), a2 = eH[n2];
      if (a2 * o2 <= 4 ? e10 += 8 : e10 = s2.getUint32(e10 + 8), (n2 < 1 || n2 > 13) && et(`Invalid TIFF value type. block: ${i2.toUpperCase()}, tag: ${t10.toString(16)}, type: ${n2}, offset ${e10}`), e10 > s2.byteLength && et(`Invalid TIFF value offset. block: ${i2.toUpperCase()}, tag: ${t10.toString(16)}, type: ${n2}, offset ${e10} is outside of chunk size ${s2.byteLength}`), 1 === n2) return s2.getUint8Array(e10, o2);
      if (2 === n2) return "" === (r2 = (function(e11) {
        for (; e11.endsWith("\0"); ) e11 = e11.slice(0, -1);
        return e11;
      })(r2 = s2.getString(e10, o2)).trim()) ? void 0 : r2;
      if (7 === n2) return s2.getUint8Array(e10, o2);
      if (1 === o2) return this.parseTagValue(n2, e10);
      {
        let t11 = new ((function(e11) {
          switch (e11) {
            case 1:
              return Uint8Array;
            case 3:
              return Uint16Array;
            case 4:
              return Uint32Array;
            case 5:
            case 10:
            default:
              return Array;
            case 6:
              return Int8Array;
            case 8:
              return Int16Array;
            case 9:
              return Int32Array;
            case 11:
              return Float32Array;
            case 12:
              return Float64Array;
          }
        })(n2))(o2);
        for (let i3 = 0; i3 < o2; i3++) t11[i3] = this.parseTagValue(n2, e10), e10 += a2;
        return t11;
      }
    }
    parseTagValue(e10, t10) {
      let { chunk: i2 } = this;
      switch (e10) {
        case 1:
          return i2.getUint8(t10);
        case 3:
          return i2.getUint16(t10);
        case 4:
        case 13:
          return i2.getUint32(t10);
        case 5:
          return i2.getUint32(t10) / i2.getUint32(t10 + 4);
        case 6:
          return i2.getInt8(t10);
        case 8:
          return i2.getInt16(t10);
        case 9:
          return i2.getInt32(t10);
        case 10:
          return i2.getInt32(t10) / i2.getInt32(t10 + 4);
        case 11:
          return i2.getFloat(t10);
        case 12:
          return i2.getDouble(t10);
        default:
          et(`Invalid tiff type ${e10}`);
      }
    }
  }
  class eW extends eV {
    static canHandle(e10, t10) {
      return 225 === e10.getUint8(t10 + 1) && 1165519206 === e10.getUint32(t10 + 4) && 0 === e10.getUint16(t10 + 8);
    }
    async parse() {
      this.parseHeader();
      let { options: e10 } = this;
      return e10.ifd0.enabled && await this.parseIfd0Block(), e10.exif.enabled && await this.safeParse("parseExifBlock"), e10.gps.enabled && await this.safeParse("parseGpsBlock"), e10.interop.enabled && await this.safeParse("parseInteropBlock"), e10.ifd1.enabled && await this.safeParse("parseThumbnailBlock"), this.createOutput();
    }
    safeParse(e10) {
      let t10 = this[e10]();
      return void 0 !== t10.catch && (t10 = t10.catch(this.handleError)), t10;
    }
    findIfd0Offset() {
      void 0 === this.ifd0Offset && (this.ifd0Offset = this.chunk.getUint32(4));
    }
    findIfd1Offset() {
      if (void 0 === this.ifd1Offset) {
        this.findIfd0Offset();
        let e10 = this.chunk.getUint16(this.ifd0Offset), t10 = this.ifd0Offset + 2 + 12 * e10;
        this.ifd1Offset = this.chunk.getUint32(t10);
      }
    }
    parseBlock(e10, t10) {
      let i2 = /* @__PURE__ */ new Map();
      return this[t10] = i2, this.parseTags(e10, t10, i2), i2;
    }
    async parseIfd0Block() {
      if (this.ifd0) return;
      let { file: e10 } = this;
      this.findIfd0Offset(), this.ifd0Offset < 8 && et("Malformed EXIF data"), !e10.chunked && this.ifd0Offset > e10.byteLength && et(`IFD0 offset points to outside of file.
this.ifd0Offset: ${this.ifd0Offset}, file.byteLength: ${e10.byteLength}`), e10.tiff && await e10.ensureChunk(this.ifd0Offset, ei(this.options));
      let t10 = this.parseBlock(this.ifd0Offset, "ifd0");
      return 0 !== t10.size ? (this.exifOffset = t10.get(34665), this.interopOffset = t10.get(40965), this.gpsOffset = t10.get(34853), this.xmp = t10.get(700), this.iptc = t10.get(33723), this.icc = t10.get(34675), this.options.sanitize && (t10.delete(34665), t10.delete(40965), t10.delete(34853), t10.delete(700), t10.delete(33723), t10.delete(34675)), t10) : void 0;
    }
    async parseExifBlock() {
      if (this.exif || (this.ifd0 || await this.parseIfd0Block(), void 0 === this.exifOffset)) return;
      this.file.tiff && await this.file.ensureChunk(this.exifOffset, ei(this.options));
      let e10 = this.parseBlock(this.exifOffset, "exif");
      return this.interopOffset || (this.interopOffset = e10.get(40965)), this.makerNote = e10.get(37500), this.userComment = e10.get(37510), this.options.sanitize && (e10.delete(40965), e10.delete(37500), e10.delete(37510)), this.unpack(e10, 41728), this.unpack(e10, 41729), e10;
    }
    unpack(e10, t10) {
      let i2 = e10.get(t10);
      i2 && 1 === i2.length && e10.set(t10, i2[0]);
    }
    async parseGpsBlock() {
      if (this.gps || (this.ifd0 || await this.parseIfd0Block(), void 0 === this.gpsOffset)) return;
      let e10 = this.parseBlock(this.gpsOffset, "gps");
      return e10 && e10.has(2) && e10.has(4) && (e10.set("latitude", eX(...e10.get(2), e10.get(1))), e10.set("longitude", eX(...e10.get(4), e10.get(3)))), e10;
    }
    async parseInteropBlock() {
      if (!this.interop && (this.ifd0 || await this.parseIfd0Block(), void 0 !== this.interopOffset || this.exif || await this.parseExifBlock(), void 0 !== this.interopOffset)) return this.parseBlock(this.interopOffset, "interop");
    }
    async parseThumbnailBlock(e10 = false) {
      if (!this.ifd1 && !this.ifd1Parsed && (!this.options.mergeOutput || e10)) return this.findIfd1Offset(), this.ifd1Offset > 0 && (this.parseBlock(this.ifd1Offset, "ifd1"), this.ifd1Parsed = true), this.ifd1;
    }
    async extractThumbnail() {
      if (this.headerParsed || this.parseHeader(), this.ifd1Parsed || await this.parseThumbnailBlock(true), void 0 === this.ifd1) return;
      let e10 = this.ifd1.get(513), t10 = this.ifd1.get(514);
      return this.chunk.getUint8Array(e10, t10);
    }
    get image() {
      return this.ifd0;
    }
    get thumbnail() {
      return this.ifd1;
    }
    createOutput() {
      let e10, t10, i2, r2 = {};
      for (t10 of eC) if (!ee(e10 = this[t10])) if (i2 = this.canTranslate ? this.translateBlock(e10, t10) : Object.fromEntries(e10), this.options.mergeOutput) {
        if ("ifd1" === t10) continue;
        Object.assign(r2, i2);
      } else r2[t10] = i2;
      return this.makerNote && (r2.makerNote = this.makerNote), this.userComment && (r2.userComment = this.userComment), r2;
    }
    assignToOutput(e10, t10) {
      if (this.globalOptions.mergeOutput) Object.assign(e10, t10);
      else for (let [i2, r2] of Object.entries(t10)) this.assignObjectToOutput(e10, i2, r2);
    }
  }
  function eX(e10, t10, i2, r2) {
    var s2 = e10 + t10 / 60 + i2 / 3600;
    return "S" !== r2 && "W" !== r2 || (s2 *= -1), s2;
  }
  W(eW, "type", "tiff"), W(eW, "headerLength", 10), eu.set("tiff", eW), Object.freeze({ __proto__: null, default: ez, Exifr: eB, fileParsers: el, segmentParsers: eu, fileReaders: eh, tagKeys: ew, tagValues: e_, tagRevivers: ek, createDictionary: eb, extendDictionary: ev, fetchUrlAsArrayBuffer: em, readBlobAsArrayBuffer: eg, chunkedProps: eS, otherSegments: eP, segments: eO, tiffBlocks: eC, segmentsAndBlocks: eE, tiffExtractables: eA, inheritables: ex, allFormatters: eT, Options: eN, parse: eM });
  let eG = { ifd0: false, ifd1: false, exif: false, gps: false, interop: false, sanitize: false, reviveValues: true, translateKeys: false, translateValues: false, mergeOutput: false };
  Object.assign({}, eG, { firstChunkSize: 4e4, gps: [1, 2, 3, 4] }), Object.assign({}, eG, { tiff: false, ifd1: true, mergeOutput: false });
  let eK = Object.assign({}, eG, { firstChunkSize: 4e4, ifd0: [274] });
  async function eY(e10) {
    let t10 = new eB(eK);
    await t10.read(e10);
    let i2 = await t10.parse();
    if (i2 && i2.ifd0) return i2.ifd0[274];
  }
  let eQ = Object.freeze({ 1: { dimensionSwapped: false, scaleX: 1, scaleY: 1, deg: 0, rad: 0 }, 2: { dimensionSwapped: false, scaleX: -1, scaleY: 1, deg: 0, rad: 0 }, 3: { dimensionSwapped: false, scaleX: 1, scaleY: 1, deg: 180, rad: 180 * Math.PI / 180 }, 4: { dimensionSwapped: false, scaleX: -1, scaleY: 1, deg: 180, rad: 180 * Math.PI / 180 }, 5: { dimensionSwapped: true, scaleX: 1, scaleY: -1, deg: 90, rad: 90 * Math.PI / 180 }, 6: { dimensionSwapped: true, scaleX: 1, scaleY: 1, deg: 90, rad: 90 * Math.PI / 180 }, 7: { dimensionSwapped: true, scaleX: 1, scaleY: -1, deg: 270, rad: 270 * Math.PI / 180 }, 8: { dimensionSwapped: true, scaleX: 1, scaleY: 1, deg: 270, rad: 270 * Math.PI / 180 } }), eJ = true, eZ = true;
  if ("object" == typeof navigator) {
    let e10 = navigator.userAgent;
    if (e10.includes("iPad") || e10.includes("iPhone")) {
      let t10 = e10.match(/OS (\d+)_(\d+)/);
      if (t10) {
        let [, e11, i2] = t10;
        eJ = Number(e11) + 0.1 * Number(i2) < 13.4, eZ = false;
      }
    } else if (e10.includes("OS X 10")) {
      let [, t10] = e10.match(/OS X 10[_.](\d+)/);
      eJ = eZ = 15 > Number(t10);
    }
    if (e10.includes("Chrome/")) {
      let [, t10] = e10.match(/Chrome\/(\d+)/);
      eJ = eZ = 81 > Number(t10);
    } else if (e10.includes("Firefox/")) {
      let [, t10] = e10.match(/Firefox\/(\d+)/);
      eJ = eZ = 77 > Number(t10);
    }
  }
  async function e0(e10) {
    let t10 = await eY(e10);
    return Object.assign({ canvas: eJ, css: eZ }, eQ[t10]);
  }
  class e1 extends en {
    constructor(...e10) {
      super(...e10), W(this, "ranges", new e2()), 0 !== this.byteLength && this.ranges.add(0, this.byteLength);
    }
    _tryExtend(e10, t10, i2) {
      if (0 === e10 && 0 === this.byteLength && i2) {
        let e11 = new DataView(i2.buffer || i2, i2.byteOffset, i2.byteLength);
        this._swapDataView(e11);
      } else {
        let i3 = e10 + t10;
        if (i3 > this.byteLength) {
          let { dataView: e11 } = this._extend(i3);
          this._swapDataView(e11);
        }
      }
    }
    _extend(e10) {
      let t10, i2 = new DataView((t10 = J ? Q.allocUnsafe(e10) : new Uint8Array(e10)).buffer, t10.byteOffset, t10.byteLength);
      return t10.set(new Uint8Array(this.buffer, this.byteOffset, this.byteLength), 0), { uintView: t10, dataView: i2 };
    }
    subarray(e10, t10, i2 = false) {
      return t10 = t10 || this._lengthToEnd(e10), i2 && this._tryExtend(e10, t10), this.ranges.add(e10, t10), super.subarray(e10, t10);
    }
    set(e10, t10, i2 = false) {
      i2 && this._tryExtend(t10, e10.byteLength, e10);
      let r2 = super.set(e10, t10);
      return this.ranges.add(t10, r2.byteLength), r2;
    }
    async ensureChunk(e10, t10) {
      this.chunked && (this.ranges.available(e10, t10) || await this.readChunk(e10, t10));
    }
    available(e10, t10) {
      return this.ranges.available(e10, t10);
    }
  }
  class e2 {
    constructor() {
      W(this, "list", []);
    }
    get length() {
      return this.list.length;
    }
    add(e10, t10, i2 = 0) {
      let r2 = e10 + t10, s2 = this.list.filter((t11) => {
        var i3, s3, n2, o2, a2, l2;
        return i3 = e10, s3 = t11.offset, n2 = r2, i3 <= s3 && s3 <= n2 || (o2 = e10, a2 = t11.end, l2 = r2, o2 <= a2 && a2 <= l2);
      });
      if (s2.length > 0) {
        e10 = Math.min(e10, ...s2.map((e11) => e11.offset)), t10 = (r2 = Math.max(r2, ...s2.map((e11) => e11.end))) - e10;
        let i3 = s2.shift();
        i3.offset = e10, i3.length = t10, i3.end = r2, this.list = this.list.filter((e11) => !s2.includes(e11));
      } else this.list.push({ offset: e10, length: t10, end: r2 });
    }
    available(e10, t10) {
      let i2 = e10 + t10;
      return this.list.some((t11) => t11.offset <= e10 && i2 <= t11.end);
    }
  }
  class e5 extends e1 {
    constructor(e10, t10) {
      super(0), W(this, "chunksRead", 0), this.input = e10, this.options = t10;
    }
    async readWhole() {
      this.chunked = false, await this.readChunk(this.nextChunkOffset);
    }
    async readChunked() {
      this.chunked = true, await this.readChunk(0, this.options.firstChunkSize);
    }
    async readNextChunk(e10 = this.nextChunkOffset) {
      if (this.fullyRead) return this.chunksRead++, false;
      let t10 = this.options.chunkSize, i2 = await this.readChunk(e10, t10);
      return !!i2 && i2.byteLength === t10;
    }
    async readChunk(e10, t10) {
      if (this.chunksRead++, 0 !== (t10 = this.safeWrapAddress(e10, t10))) return this._readChunk(e10, t10);
    }
    safeWrapAddress(e10, t10) {
      return void 0 !== this.size && e10 + t10 > this.size ? Math.max(0, this.size - e10) : t10;
    }
    get nextChunkOffset() {
      if (0 !== this.ranges.list.length) return this.ranges.list[0].length;
    }
    get canReadNextChunk() {
      return this.chunksRead < this.options.chunkLimit;
    }
    get fullyRead() {
      return void 0 !== this.size && this.nextChunkOffset === this.size;
    }
    read() {
      return this.options.chunked ? this.readChunked() : this.readWhole();
    }
    close() {
    }
  }
  eh.set("blob", class extends e5 {
    async readWhole() {
      this.chunked = false;
      let e10 = await eg(this.input);
      this._swapArrayBuffer(e10);
    }
    readChunked() {
      return this.chunked = true, this.size = this.input.size, super.readChunked();
    }
    async _readChunk(e10, t10) {
      let i2 = t10 ? e10 + t10 : void 0, r2 = this.input.slice(e10, i2), s2 = await eg(r2);
      return this.set(s2, e10, true);
    }
  });
  let e4 = { strings: { generatingThumbnails: "Generating thumbnails..." } };
  class e3 extends M.f {
    constructor(e10, t10) {
      if (super(e10, t10), this.onFileAdded = (e11) => {
        !e11.preview && e11.data && $(e11.type) && !e11.isRemote && this.addToQueue(e11.id);
      }, this.onCancelRequest = (e11) => {
        let t11 = this.queue.indexOf(e11.id);
        -1 !== t11 && this.queue.splice(t11, 1);
      }, this.onFileRemoved = (e11) => {
        let t11 = this.queue.indexOf(e11.id);
        -1 !== t11 && this.queue.splice(t11, 1), e11.preview && q(e11.preview) && URL.revokeObjectURL(e11.preview);
      }, this.onRestored = () => {
        this.uppy.getFiles().filter((e11) => e11.isRestored).forEach((e11) => {
          (!e11.preview || q(e11.preview)) && this.addToQueue(e11.id);
        });
      }, this.onAllFilesRemoved = () => {
        this.queue = [];
      }, this.waitUntilAllProcessed = (e11) => {
        e11.forEach((e12) => {
          let t12 = this.uppy.getFile(e12);
          this.uppy.emit("preprocess-progress", t12, { mode: "indeterminate", message: this.i18n("generatingThumbnails") });
        });
        let t11 = () => {
          e11.forEach((e12) => {
            let t12 = this.uppy.getFile(e12);
            this.uppy.emit("preprocess-complete", t12);
          });
        };
        return new Promise((e12) => {
          this.queueProcessing ? this.uppy.once("thumbnail:all-generated", () => {
            t11(), e12();
          }) : (t11(), e12());
        });
      }, this.type = "modifier", this.id = this.opts.id || "ThumbnailGenerator", this.title = "Thumbnail Generator", this.queue = [], this.queueProcessing = false, this.defaultThumbnailDimension = 200, this.thumbnailType = this.opts.thumbnailType || "image/jpeg", this.defaultLocale = e4, this.opts = { thumbnailWidth: null, thumbnailHeight: null, waitForThumbnailsBeforeUpload: false, lazy: false, ...t10 }, this.i18nInit(), this.opts.lazy && this.opts.waitForThumbnailsBeforeUpload) throw Error("ThumbnailGenerator: The `lazy` and `waitForThumbnailsBeforeUpload` options are mutually exclusive. Please ensure at most one of them is set to `true`.");
    }
    createThumbnail(e10, t10, i2) {
      let r2 = URL.createObjectURL(e10.data);
      return Promise.all([new Promise((e11, t11) => {
        let i3 = new Image();
        i3.src = r2, i3.addEventListener("load", () => {
          URL.revokeObjectURL(r2), e11(i3);
        }), i3.addEventListener("error", (e12) => {
          URL.revokeObjectURL(r2), t11(e12.error || Error("Could not create thumbnail"));
        });
      }), e0(e10.data).catch(() => 1)]).then((e11) => {
        let r3, s2, n2, o2, [a2, l2] = e11, u2 = this.getProportionalDimensions(a2, t10, i2, l2.deg), h2 = (r3 = a2.width, s2 = a2.height, (90 === l2.deg || 270 === l2.deg) && (r3 = a2.height, s2 = a2.width), (n2 = document.createElement("canvas")).width = r3, n2.height = s2, (o2 = n2.getContext("2d")).translate(r3 / 2, s2 / 2), l2.canvas && (o2.rotate(l2.rad), o2.scale(l2.scaleX, l2.scaleY)), o2.drawImage(a2, -a2.width / 2, -a2.height / 2, a2.width, a2.height), n2);
        var p2 = this.resizeImage(h2, u2.width, u2.height), d2 = this.thumbnailType;
        try {
          p2.getContext("2d").getImageData(0, 0, 1, 1);
        } catch (e12) {
          if (18 === e12.code) return Promise.reject(Error("cannot read image, probably an svg with external resources"));
        }
        return p2.toBlob ? new Promise((e12) => {
          p2.toBlob(e12, d2, 80);
        }).then((e12) => {
          if (null === e12) throw Error("cannot read image, probably an svg with external resources");
          return e12;
        }) : Promise.resolve().then(() => (function(e12, t11) {
          var i3, r4;
          let s3, n3 = z.exec(e12), o3 = null != (i3 = null != (r4 = t11.mimeType) ? r4 : null == n3 ? void 0 : n3[1]) ? i3 : "plain/text";
          if (null != n3[2]) {
            let e13 = atob(decodeURIComponent(n3[3])), t12 = new Uint8Array(e13.length);
            for (let i4 = 0; i4 < e13.length; i4++) t12[i4] = e13.charCodeAt(i4);
            s3 = [t12];
          } else s3 = [decodeURIComponent(n3[3])];
          return new Blob(s3, { type: o3 });
        })(p2.toDataURL(d2, 80), {})).then((e12) => {
          if (null === e12) throw Error("could not extract blob, probably an old browser");
          return e12;
        });
      }).then((e11) => URL.createObjectURL(e11));
    }
    getProportionalDimensions(e10, t10, i2, r2) {
      let s2 = e10.width / e10.height;
      return ((90 === r2 || 270 === r2) && (s2 = e10.height / e10.width), null != t10) ? { width: t10, height: Math.round(t10 / s2) } : null != i2 ? { width: Math.round(i2 * s2), height: i2 } : { width: this.defaultThumbnailDimension, height: Math.round(this.defaultThumbnailDimension / s2) };
    }
    resizeImage(e10, t10, i2) {
      let r2 = (function(e11) {
        let t11 = e11.width / e11.height, i3 = Math.floor(Math.sqrt(5e6 * t11)), r3 = Math.floor(5e6 / Math.sqrt(5e6 * t11));
        if (i3 > 4096 && (r3 = Math.round((i3 = 4096) / t11)), r3 > 4096 && (i3 = Math.round(t11 * (r3 = 4096))), e11.width > i3) {
          let t12 = document.createElement("canvas");
          return t12.width = i3, t12.height = r3, t12.getContext("2d").drawImage(e11, 0, 0, i3, r3), t12;
        }
        return e11;
      })(e10), s2 = Math.ceil(Math.log2(r2.width / t10));
      s2 < 1 && (s2 = 1);
      let n2 = t10 * 2 ** (s2 - 1), o2 = i2 * 2 ** (s2 - 1);
      for (; s2--; ) {
        let e11 = document.createElement("canvas");
        e11.width = n2, e11.height = o2, e11.getContext("2d").drawImage(r2, 0, 0, n2, o2), r2 = e11, n2 = Math.round(n2 / 2), o2 = Math.round(o2 / 2);
      }
      return r2;
    }
    setPreviewURL(e10, t10) {
      this.uppy.setFileState(e10, { preview: t10 });
    }
    addToQueue(e10) {
      this.queue.push(e10), false === this.queueProcessing && this.processQueue();
    }
    processQueue() {
      if (this.queueProcessing = true, this.queue.length > 0) {
        let e10 = this.uppy.getFile(this.queue.shift());
        return e10 ? this.requestThumbnail(e10).catch(() => {
        }).then(() => this.processQueue()) : (this.uppy.log("[ThumbnailGenerator] file was removed before a thumbnail could be generated, but not removed from the queue. This is probably a bug", "error"), Promise.resolve());
      }
      return this.queueProcessing = false, this.uppy.log("[ThumbnailGenerator] Emptied thumbnail queue"), this.uppy.emit("thumbnail:all-generated"), Promise.resolve();
    }
    requestThumbnail(e10) {
      return $(e10.type) && !e10.isRemote ? this.createThumbnail(e10, this.opts.thumbnailWidth, this.opts.thumbnailHeight).then((t10) => {
        this.setPreviewURL(e10.id, t10), this.uppy.log(`[ThumbnailGenerator] Generated thumbnail for ${e10.id}`), this.uppy.emit("thumbnail:generated", this.uppy.getFile(e10.id), t10);
      }).catch((t10) => {
        this.uppy.log(`[ThumbnailGenerator] Failed thumbnail for ${e10.id}:`, "warning"), this.uppy.log(t10, "warning"), this.uppy.emit("thumbnail:error", this.uppy.getFile(e10.id), t10);
      }) : Promise.resolve();
    }
    install() {
      this.uppy.on("file-removed", this.onFileRemoved), this.uppy.on("cancel-all", this.onAllFilesRemoved), this.opts.lazy ? (this.uppy.on("thumbnail:request", this.onFileAdded), this.uppy.on("thumbnail:cancel", this.onCancelRequest)) : (this.uppy.on("file-added", this.onFileAdded), this.uppy.on("restored", this.onRestored)), this.opts.waitForThumbnailsBeforeUpload && this.uppy.addPreProcessor(this.waitUntilAllProcessed);
    }
    uninstall() {
      this.uppy.off("file-removed", this.onFileRemoved), this.uppy.off("cancel-all", this.onAllFilesRemoved), this.opts.lazy ? (this.uppy.off("thumbnail:request", this.onFileAdded), this.uppy.off("thumbnail:cancel", this.onCancelRequest)) : (this.uppy.off("file-added", this.onFileAdded), this.uppy.off("restored", this.onRestored)), this.opts.waitForThumbnailsBeforeUpload && this.uppy.removePreProcessor(this.waitUntilAllProcessed);
    }
  }
  e3.VERSION = "3.0.2";
  var e6 = e.i(145876);
  function e8(e10) {
    if ("string" == typeof e10) {
      let t10 = document.querySelectorAll(e10);
      return 0 === t10.length ? null : Array.from(t10);
    }
    return "object" == typeof e10 && (0, e6.f)(e10) ? [e10] : null;
  }
  var e7 = e.i(972783);
  async function* e9(e10, t10, i2) {
    if (void 0 === i2 && (i2 = void 0), "file" === e10.kind) {
      let r2 = await e10.getFile();
      null !== r2 ? (r2.relativePath = t10 ? `${t10}/${e10.name}` : null, yield r2) : null != i2 && (yield i2);
    } else if ("directory" === e10.kind) for await (let i3 of e10.values()) yield* e9(i3, `${t10}/${e10.name}`);
    else null != i2 && (yield i2);
  }
  async function* te(e10, t10) {
    for (let { lastResortFile: i2, entry: r2 } of await Promise.all(Array.from(e10.items, async (e11) => {
      var i3;
      return { lastResortFile: e11.getAsFile(), entry: null != (i3 = await (null == e11.getAsFileSystemHandle ? void 0 : e11.getAsFileSystemHandle())) ? i3 : (function e12(t11, i4) {
        return null == t11 ? t11 : { kind: t11.isFile ? "file" : t11.isDirectory ? "directory" : void 0, name: t11.name, getFile: () => new Promise((e13, i5) => t11.file(e13, i5)), async *values() {
          let r3 = t11.createReader(), s2 = await new Promise((t12) => {
            !(function e13(t13, i5, r4, s3) {
              let { onSuccess: n2 } = s3;
              t13.readEntries((s4) => {
                let o2 = [...i5, ...s4];
                s4.length ? queueMicrotask(() => {
                  e13(t13, o2, r4, { onSuccess: n2 });
                }) : n2(o2);
              }, (e14) => {
                r4(e14), n2(i5);
              });
            })(r3, [], i4, { onSuccess: (r4) => t12(r4.map((t13) => e12(t13, i4))) });
          });
          yield* s2;
        } };
      })(e11.webkitGetAsEntry(), t10) };
    }))) if (null != r2) try {
      yield* e9(r2, "", i2);
    } catch (e11) {
      null != i2 ? yield i2 : t10(e11);
    }
    else null != i2 && (yield i2);
  }
  async function tt(e10, t10) {
    let { logDropError: i2 = () => {
    } } = void 0 === t10 ? {} : t10;
    try {
      let t11 = [];
      for await (let r2 of te(e10, i2)) t11.push(r2);
      return t11;
    } catch {
      return Promise.resolve((0, e7.f)(e10.files));
    }
  }
  let ti = (e10 = 21) => {
    let t10 = "", i2 = e10;
    for (; i2--; ) t10 += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict"[64 * Math.random() | 0];
    return t10;
  };
  var tr = Number.isNaN || function(e10) {
    return "number" == typeof e10 && e10 != e10;
  };
  function ts(e10, t10) {
    if (e10.length !== t10.length) return false;
    for (var i2, r2, s2 = 0; s2 < e10.length; s2++) if (!((i2 = e10[s2]) === (r2 = t10[s2]) || tr(i2) && tr(r2)) && 1) return false;
    return true;
  }
  function tn(e10, t10) {
    void 0 === t10 && (t10 = ts);
    var i2 = null;
    function r2() {
      for (var r3 = [], s2 = 0; s2 < arguments.length; s2++) r3[s2] = arguments[s2];
      if (i2 && i2.lastThis === this && t10(r3, i2.lastArgs)) return i2.lastResult;
      var n2 = e10.apply(this, r3);
      return i2 = { lastResult: n2, lastArgs: r3, lastThis: this }, n2;
    }
    return r2.clear = function() {
      i2 = null;
    }, r2;
  }
  let to = ['a[href]:not([tabindex^="-"]):not([inert]):not([aria-hidden])', 'area[href]:not([tabindex^="-"]):not([inert]):not([aria-hidden])', "input:not([disabled]):not([inert]):not([aria-hidden])", "select:not([disabled]):not([inert]):not([aria-hidden])", "textarea:not([disabled]):not([inert]):not([aria-hidden])", "button:not([disabled]):not([inert]):not([aria-hidden])", 'iframe:not([tabindex^="-"]):not([inert]):not([aria-hidden])', 'object:not([tabindex^="-"]):not([inert]):not([aria-hidden])', 'embed:not([tabindex^="-"]):not([inert]):not([aria-hidden])', '[contenteditable]:not([tabindex^="-"]):not([inert]):not([aria-hidden])', '[tabindex]:not([tabindex^="-"]):not([inert]):not([aria-hidden])'];
  function ta(e10, t10) {
    if (t10) {
      let i2 = e10.querySelector(`[data-uppy-paneltype="${t10}"]`);
      if (i2) return i2;
    }
    return e10;
  }
  function tl(e10, t10) {
    let i2 = t10[0];
    i2 && (i2.focus(), e10.preventDefault());
  }
  function tu(e10, t10, i2) {
    let r2 = ta(i2, t10), s2 = (0, e7.f)(r2.querySelectorAll(to)), n2 = s2.indexOf(document.activeElement);
    if (r2.contains(document.activeElement)) if (e10.shiftKey && 0 === n2) {
      let t11;
      (t11 = s2[s2.length - 1]) && (t11.focus(), e10.preventDefault());
    } else e10.shiftKey || n2 !== s2.length - 1 || tl(e10, s2);
    else tl(e10, s2);
  }
  var th = e.i(325016);
  function tp() {
    let e10 = document.body;
    return !!("draggable" in e10 && "ondragstart" in e10 && "ondrop" in e10 && "FormData" in window && "FileReader" in window);
  }
  var td = r, tc = e.i(660242);
  function tf(e10) {
    let t10 = { color: "#838999", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("g", { fill: "#A7AFB7", fillRule: "nonzero" }, (0, r.h)("path", { d: "M5.5 22a.5.5 0 0 1-.5-.5v-18a.5.5 0 0 1 .5-.5h10.719a.5.5 0 0 1 .367.16l3.281 3.556a.5.5 0 0 1 .133.339V21.5a.5.5 0 0 1-.5.5h-14zm.5-1h13V7.25L16 4H6v17z" }), (0, r.h)("path", { d: "M15 4v3a1 1 0 0 0 1 1h3V7h-3V4h-1z" }))) };
    if (!e10) return t10;
    let i2 = e10.split("/")[0], s2 = e10.split("/")[1];
    return "text" === i2 ? { color: "#5a5e69", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("path", { d: "M4.5 7h13a.5.5 0 1 1 0 1h-13a.5.5 0 0 1 0-1zm0 3h15a.5.5 0 1 1 0 1h-15a.5.5 0 1 1 0-1zm0 3h15a.5.5 0 1 1 0 1h-15a.5.5 0 1 1 0-1zm0 3h10a.5.5 0 1 1 0 1h-10a.5.5 0 1 1 0-1z", fill: "#5A5E69", fillRule: "nonzero" })) } : "image" === i2 ? { color: "#686de0", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("g", { fill: "#686DE0", fillRule: "evenodd" }, (0, r.h)("path", { d: "M5 7v10h15V7H5zm0-1h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z", fillRule: "nonzero" }), (0, r.h)("path", { d: "M6.35 17.172l4.994-5.026a.5.5 0 0 1 .707 0l2.16 2.16 3.505-3.505a.5.5 0 0 1 .707 0l2.336 2.31-.707.72-1.983-1.97-3.505 3.505a.5.5 0 0 1-.707 0l-2.16-2.159-3.938 3.939-1.409.026z", fillRule: "nonzero" }), (0, r.h)("circle", { cx: "7.5", cy: "9.5", r: "1.5" }))) } : "audio" === i2 ? { color: "#068dbb", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("path", { d: "M9.5 18.64c0 1.14-1.145 2-2.5 2s-2.5-.86-2.5-2c0-1.14 1.145-2 2.5-2 .557 0 1.079.145 1.5.396V7.25a.5.5 0 0 1 .379-.485l9-2.25A.5.5 0 0 1 18.5 5v11.64c0 1.14-1.145 2-2.5 2s-2.5-.86-2.5-2c0-1.14 1.145-2 2.5-2 .557 0 1.079.145 1.5.396V8.67l-8 2v7.97zm8-11v-2l-8 2v2l8-2zM7 19.64c.855 0 1.5-.484 1.5-1s-.645-1-1.5-1-1.5.484-1.5 1 .645 1 1.5 1zm9-2c.855 0 1.5-.484 1.5-1s-.645-1-1.5-1-1.5.484-1.5 1 .645 1 1.5 1z", fill: "#049BCF", fillRule: "nonzero" })) } : "video" === i2 ? { color: "#19af67", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("path", { d: "M16 11.834l4.486-2.691A1 1 0 0 1 22 10v6a1 1 0 0 1-1.514.857L16 14.167V17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2.834zM15 9H5v8h10V9zm1 4l5 3v-6l-5 3z", fill: "#19AF67", fillRule: "nonzero" })) } : "application" === i2 && "pdf" === s2 ? { color: "#e25149", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("path", { d: "M9.766 8.295c-.691-1.843-.539-3.401.747-3.726 1.643-.414 2.505.938 2.39 3.299-.039.79-.194 1.662-.537 3.148.324.49.66.967 1.055 1.51.17.231.382.488.629.757 1.866-.128 3.653.114 4.918.655 1.487.635 2.192 1.685 1.614 2.84-.566 1.133-1.839 1.084-3.416.249-1.141-.604-2.457-1.634-3.51-2.707a13.467 13.467 0 0 0-2.238.426c-1.392 4.051-4.534 6.453-5.707 4.572-.986-1.58 1.38-4.206 4.914-5.375.097-.322.185-.656.264-1.001.08-.353.306-1.31.407-1.737-.678-1.059-1.2-2.031-1.53-2.91zm2.098 4.87c-.033.144-.068.287-.104.427l.033-.01-.012.038a14.065 14.065 0 0 1 1.02-.197l-.032-.033.052-.004a7.902 7.902 0 0 1-.208-.271c-.197-.27-.38-.526-.555-.775l-.006.028-.002-.003c-.076.323-.148.632-.186.8zm5.77 2.978c1.143.605 1.832.632 2.054.187.26-.519-.087-1.034-1.113-1.473-.911-.39-2.175-.608-3.55-.608.845.766 1.787 1.459 2.609 1.894zM6.559 18.789c.14.223.693.16 1.425-.413.827-.648 1.61-1.747 2.208-3.206-2.563 1.064-4.102 2.867-3.633 3.62zm5.345-10.97c.088-1.793-.351-2.48-1.146-2.28-.473.119-.564 1.05-.056 2.405.213.566.52 1.188.908 1.859.18-.858.268-1.453.294-1.984z", fill: "#E2514A", fillRule: "nonzero" })) } : "application" === i2 && -1 !== ["zip", "x-7z-compressed", "x-rar-compressed", "x-tar", "x-gzip", "x-apple-diskimage"].indexOf(s2) ? { color: "#00C469", icon: (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", width: "25", height: "25", viewBox: "0 0 25 25" }, (0, r.h)("path", { d: "M10.45 2.05h1.05a.5.5 0 0 1 .5.5v.024a.5.5 0 0 1-.5.5h-1.05a.5.5 0 0 1-.5-.5V2.55a.5.5 0 0 1 .5-.5zm2.05 1.024h1.05a.5.5 0 0 1 .5.5V3.6a.5.5 0 0 1-.5.5H12.5a.5.5 0 0 1-.5-.5v-.025a.5.5 0 0 1 .5-.5v-.001zM10.45 0h1.05a.5.5 0 0 1 .5.5v.025a.5.5 0 0 1-.5.5h-1.05a.5.5 0 0 1-.5-.5V.5a.5.5 0 0 1 .5-.5zm2.05 1.025h1.05a.5.5 0 0 1 .5.5v.024a.5.5 0 0 1-.5.5H12.5a.5.5 0 0 1-.5-.5v-.024a.5.5 0 0 1 .5-.5zm-2.05 3.074h1.05a.5.5 0 0 1 .5.5v.025a.5.5 0 0 1-.5.5h-1.05a.5.5 0 0 1-.5-.5v-.025a.5.5 0 0 1 .5-.5zm2.05 1.025h1.05a.5.5 0 0 1 .5.5v.024a.5.5 0 0 1-.5.5H12.5a.5.5 0 0 1-.5-.5v-.024a.5.5 0 0 1 .5-.5zm-2.05 1.024h1.05a.5.5 0 0 1 .5.5v.025a.5.5 0 0 1-.5.5h-1.05a.5.5 0 0 1-.5-.5v-.025a.5.5 0 0 1 .5-.5zm2.05 1.025h1.05a.5.5 0 0 1 .5.5v.025a.5.5 0 0 1-.5.5H12.5a.5.5 0 0 1-.5-.5v-.025a.5.5 0 0 1 .5-.5zm-2.05 1.025h1.05a.5.5 0 0 1 .5.5v.025a.5.5 0 0 1-.5.5h-1.05a.5.5 0 0 1-.5-.5v-.025a.5.5 0 0 1 .5-.5zm2.05 1.025h1.05a.5.5 0 0 1 .5.5v.024a.5.5 0 0 1-.5.5H12.5a.5.5 0 0 1-.5-.5v-.024a.5.5 0 0 1 .5-.5zm-1.656 3.074l-.82 5.946c.52.302 1.174.458 1.976.458.803 0 1.455-.156 1.975-.458l-.82-5.946h-2.311zm0-1.025h2.312c.512 0 .946.378 1.015.885l.82 5.946c.056.412-.142.817-.501 1.026-.686.398-1.515.597-2.49.597-.974 0-1.804-.199-2.49-.597a1.025 1.025 0 0 1-.5-1.026l.819-5.946c.07-.507.503-.885 1.015-.885zm.545 6.6a.5.5 0 0 1-.397-.561l.143-.999a.5.5 0 0 1 .495-.429h.74a.5.5 0 0 1 .495.43l.143.998a.5.5 0 0 1-.397.561c-.404.08-.819.08-1.222 0z", fill: "#00C469", fillRule: "nonzero" })) } : t10;
  }
  function tm(e10) {
    let { file: t10 } = e10;
    if (t10.preview) return (0, r.h)("img", { className: "uppy-Dashboard-Item-previewImg", alt: t10.name, src: t10.preview });
    let { color: i2, icon: s2 } = tf(t10.type);
    return (0, r.h)("div", { className: "uppy-Dashboard-Item-previewIconWrap" }, (0, r.h)("span", { className: "uppy-Dashboard-Item-previewIcon", style: { color: i2 } }, s2), (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-Dashboard-Item-previewIconBg", width: "58", height: "76", viewBox: "0 0 58 76" }, (0, r.h)("rect", { fill: "#FFF", width: "58", height: "76", rx: "3", fillRule: "evenodd" })));
  }
  function tg(e10) {
    let { file: t10, toggleFileCard: i2, i18n: s2, metaFields: n2 } = e10, { missingRequiredMetaFields: o2 } = t10;
    if (!(null != o2 && o2.length)) return null;
    let a2 = o2.map((e11) => ("function" == typeof n2 ? n2() : n2).filter((t11) => t11.id === e11)[0].name).join(", ");
    return (0, r.h)("div", { className: "uppy-Dashboard-Item-errorMessage" }, s2("missingRequiredMetaFields", { smart_count: o2.length, fields: a2 }), " ", (0, r.h)("button", { type: "button", class: "uppy-u-reset uppy-Dashboard-Item-errorMessageBtn", onClick: () => i2(true, t10.id) }, s2("editFile")));
  }
  function ty(e10) {
    return (0, r.h)("div", { className: "uppy-Dashboard-Item-previewInnerWrap", style: { backgroundColor: tf(e10.file.type).color } }, e10.showLinkToFileUploadResult && e10.file.uploadURL && (0, r.h)("a", { className: "uppy-Dashboard-Item-previewLink", href: e10.file.uploadURL, rel: "noreferrer noopener", target: "_blank", "aria-label": e10.file.meta.name }, (0, r.h)("span", { hidden: true }, e10.file.meta.name)), (0, r.h)(tm, { file: e10.file }), (0, r.h)(tg, { file: e10.file, i18n: e10.i18n, toggleFileCard: e10.toggleFileCard, metaFields: e10.metaFields }));
  }
  function tb(e10) {
    return e10.isUploaded ? e10.i18n("uploadComplete") : e10.error ? e10.i18n("retryUpload") : e10.resumableUploads ? e10.file.isPaused ? e10.i18n("resumeUpload") : e10.i18n("pauseUpload") : e10.individualCancellation ? e10.i18n("cancelUpload") : "";
  }
  function tv(e10) {
    return (0, r.h)("div", { className: "uppy-Dashboard-Item-progress" }, (0, r.h)("button", { className: "uppy-u-reset uppy-c-btn uppy-Dashboard-Item-progressIndicator", type: "button", "aria-label": tb(e10), title: tb(e10), onClick: () => (function(e11) {
      if (!e11.isUploaded) {
        if (e11.error && !e11.hideRetryButton) return void e11.uppy.retryUpload(e11.file.id);
        e11.resumableUploads && !e11.hidePauseResumeButton ? e11.uppy.pauseResume(e11.file.id) : e11.individualCancellation && !e11.hideCancelButton && e11.uppy.removeFile(e11.file.id);
      }
    })(e10) }, e10.children));
  }
  function tw(e10) {
    let { children: t10 } = e10;
    return (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", width: "70", height: "70", viewBox: "0 0 36 36", className: "uppy-c-icon uppy-Dashboard-Item-progressIcon--circle" }, t10);
  }
  function t_(e10) {
    let { progress: t10 } = e10, i2 = 2 * Math.PI * 15;
    return (0, r.h)("g", null, (0, r.h)("circle", { className: "uppy-Dashboard-Item-progressIcon--bg", r: "15", cx: "18", cy: "18", "stroke-width": "2", fill: "none" }), (0, r.h)("circle", { className: "uppy-Dashboard-Item-progressIcon--progress", r: "15", cx: "18", cy: "18", transform: "rotate(-90, 18, 18)", fill: "none", "stroke-width": "2", "stroke-dasharray": i2, "stroke-dashoffset": i2 - i2 / 100 * t10 }));
  }
  function tk(e10) {
    return e10.file.progress.uploadStarted ? e10.isUploaded ? (0, r.h)("div", { className: "uppy-Dashboard-Item-progress" }, (0, r.h)("div", { className: "uppy-Dashboard-Item-progressIndicator" }, (0, r.h)(tw, null, (0, r.h)("circle", { r: "15", cx: "18", cy: "18", fill: "#1bb240" }), (0, r.h)("polygon", { className: "uppy-Dashboard-Item-progressIcon--check", transform: "translate(2, 3)", points: "14 22.5 7 15.2457065 8.99985857 13.1732815 14 18.3547104 22.9729883 9 25 11.1005634" })))) : e10.recoveredState ? void 0 : e10.error && !e10.hideRetryButton ? (0, r.h)(tv, e10, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon uppy-Dashboard-Item-progressIcon--retry", width: "28", height: "31", viewBox: "0 0 16 19" }, (0, r.h)("path", { d: "M16 11a8 8 0 1 1-8-8v2a6 6 0 1 0 6 6h2z" }), (0, r.h)("path", { d: "M7.9 3H10v2H7.9z" }), (0, r.h)("path", { d: "M8.536.5l3.535 3.536-1.414 1.414L7.12 1.914z" }), (0, r.h)("path", { d: "M10.657 2.621l1.414 1.415L8.536 7.57 7.12 6.157z" }))) : e10.resumableUploads && !e10.hidePauseResumeButton ? (0, r.h)(tv, e10, (0, r.h)(tw, null, (0, r.h)(t_, { progress: e10.file.progress.percentage }), e10.file.isPaused ? (0, r.h)("polygon", { className: "uppy-Dashboard-Item-progressIcon--play", transform: "translate(3, 3)", points: "12 20 12 10 20 15" }) : (0, r.h)("g", { className: "uppy-Dashboard-Item-progressIcon--pause", transform: "translate(14.5, 13)" }, (0, r.h)("rect", { x: "0", y: "0", width: "2", height: "10", rx: "0" }), (0, r.h)("rect", { x: "5", y: "0", width: "2", height: "10", rx: "0" })))) : e10.resumableUploads || !e10.individualCancellation || e10.hideCancelButton ? (0, r.h)("div", { className: "uppy-Dashboard-Item-progress" }, (0, r.h)("div", { className: "uppy-Dashboard-Item-progressIndicator" }, (0, r.h)(tw, null, (0, r.h)(t_, { progress: e10.file.progress.percentage })))) : (0, r.h)(tv, e10, (0, r.h)(tw, null, (0, r.h)(t_, { progress: e10.file.progress.percentage }), (0, r.h)("polygon", { className: "cancel", transform: "translate(2, 2)", points: "19.8856516 11.0625 16 14.9481516 12.1019737 11.0625 11.0625 12.1143484 14.9481516 16 11.0625 19.8980263 12.1019737 20.9375 16 17.0518484 19.8856516 20.9375 20.9375 19.8980263 17.0518484 16 20.9375 12" }))) : null;
  }
  var tS = e.i(541264);
  function tP(e10, t10) {
    if (0 === t10) return "";
    if (e10.length <= t10) return e10;
    if (t10 <= 4) return `${e10.slice(0, t10 - 1)}\u2026`;
    let i2 = t10 - 3, r2 = Math.ceil(i2 / 2), s2 = Math.floor(i2 / 2);
    return e10.slice(0, r2) + "..." + e10.slice(-s2);
  }
  let tO = (e10) => {
    let { file: t10, onClick: i2 } = e10;
    return t10.error ? (0, r.h)("button", { className: "uppy-u-reset uppy-c-btn uppy-Dashboard-Item-errorDetails", "aria-label": t10.error, "data-microtip-position": "bottom", "data-microtip-size": "medium", onClick: i2, type: "button" }, "?") : null;
  };
  function tC(e10) {
    let { file: t10 } = e10;
    return (0, r.h)("div", { className: "uppy-Dashboard-Item-fileInfo", "data-uppy-file-source": t10.source }, (0, r.h)("div", { className: "uppy-Dashboard-Item-fileName" }, ((e11) => {
      let { author: t11, name: i2 } = e11.file.meta;
      return (0, r.h)("div", { className: "uppy-Dashboard-Item-name", title: i2 }, tP(i2, e11.singleFile ? 200 : e11.containerWidth <= 352 ? 35 : e11.containerWidth <= 576 ? 60 : t11 ? 20 : 30));
    })(e10), (0, r.h)(tO, { file: e10.file, onClick: () => alert(e10.file.error) })), (0, r.h)("div", { className: "uppy-Dashboard-Item-status" }, ((e11) => {
      let { author: t11 } = e11.file.meta, { providerName: i2 } = e11.file.remote;
      return t11 ? (0, r.h)("div", { className: "uppy-Dashboard-Item-author" }, (0, r.h)("a", { href: `${t11.url}?utm_source=Companion&utm_medium=referral`, target: "_blank", rel: "noopener noreferrer" }, tP(t11.name, 13)), i2 ? (0, r.h)(r.y, null, " \xB7 ", i2, " \xB7 ") : null) : null;
    })(e10), e10.file.size && (0, r.h)("div", { className: "uppy-Dashboard-Item-statusSize" }, (0, tS.default)(e10.file.size)), e10.file.isGhost && (0, r.h)("span", null, " \u2022 ", (0, r.h)("button", { className: "uppy-u-reset uppy-c-btn uppy-Dashboard-Item-reSelect", type: "button", onClick: e10.toggleAddFilesPanel }, e10.i18n("reSelect")))), (0, r.h)(tg, { file: e10.file, i18n: e10.i18n, toggleFileCard: e10.toggleFileCard, metaFields: e10.metaFields }));
  }
  function tE(e10) {
    let { file: t10, uploadInProgressOrComplete: i2, metaFields: s2, canEditFile: n2, i18n: o2, onClick: a2 } = e10;
    return !i2 && s2 && s2.length > 0 || !i2 && n2(t10) ? (0, r.h)("button", { className: "uppy-u-reset uppy-c-btn uppy-Dashboard-Item-action uppy-Dashboard-Item-action--edit", type: "button", "aria-label": o2("editFileWithFilename", { file: t10.meta.name }), title: o2("editFileWithFilename", { file: t10.meta.name }), onClick: () => a2() }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "14", height: "14", viewBox: "0 0 14 14" }, (0, r.h)("g", { fillRule: "evenodd" }, (0, r.h)("path", { d: "M1.5 10.793h2.793A1 1 0 0 0 5 10.5L11.5 4a1 1 0 0 0 0-1.414L9.707.793a1 1 0 0 0-1.414 0l-6.5 6.5A1 1 0 0 0 1.5 8v2.793zm1-1V8L9 1.5l1.793 1.793-6.5 6.5H2.5z", fillRule: "nonzero" }), (0, r.h)("rect", { x: "1", y: "12.293", width: "11", height: "1", rx: ".5" }), (0, r.h)("path", { fillRule: "nonzero", d: "M6.793 2.5L9.5 5.207l.707-.707L7.5 1.793z" })))) : null;
  }
  function tA(e10) {
    let { i18n: t10, onClick: i2, file: s2 } = e10;
    return (0, r.h)("button", { className: "uppy-u-reset uppy-Dashboard-Item-action uppy-Dashboard-Item-action--remove", type: "button", "aria-label": t10("removeFile", { file: s2.meta.name }), title: t10("removeFile", { file: s2.meta.name }), onClick: () => i2() }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "18", height: "18", viewBox: "0 0 18 18" }, (0, r.h)("path", { d: "M9 0C4.034 0 0 4.034 0 9s4.034 9 9 9 9-4.034 9-9-4.034-9-9-9z" }), (0, r.h)("path", { fill: "#FFF", d: "M13 12.222l-.778.778L9 9.778 5.778 13 5 12.222 8.222 9 5 5.778 5.778 5 9 8.222 12.222 5l.778.778L9.778 9z" })));
  }
  function tx(e10) {
    let { i18n: t10 } = e10;
    return (0, r.h)("button", { className: "uppy-u-reset uppy-Dashboard-Item-action uppy-Dashboard-Item-action--copyLink", type: "button", "aria-label": t10("copyLink"), title: t10("copyLink"), onClick: (t11) => {
      var i2, r2;
      (i2 = e10.file.uploadURL, void 0 === (r2 = e10.i18n("copyLinkToClipboardFallback")) && (r2 = "Copy the URL below"), new Promise((e11) => {
        let t12 = document.createElement("textarea");
        t12.setAttribute("style", { position: "fixed", top: 0, left: 0, width: "2em", height: "2em", padding: 0, border: "none", outline: "none", boxShadow: "none", background: "transparent" }), t12.value = i2, document.body.appendChild(t12), t12.select();
        let s2 = () => {
          document.body.removeChild(t12), window.prompt(r2, i2), e11();
        };
        try {
          if (!document.execCommand("copy")) return s2();
          return document.body.removeChild(t12), e11();
        } catch (e12) {
          return document.body.removeChild(t12), s2();
        }
      })).then(() => {
        e10.uppy.log("Link copied to clipboard."), e10.uppy.info(e10.i18n("copyLinkToClipboardSuccess"), "info", 3e3);
      }).catch(e10.uppy.log).then(() => t11.target.focus({ preventScroll: true }));
    } }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "14", height: "14", viewBox: "0 0 14 12" }, (0, r.h)("path", { d: "M7.94 7.703a2.613 2.613 0 0 1-.626 2.681l-.852.851a2.597 2.597 0 0 1-1.849.766A2.616 2.616 0 0 1 2.764 7.54l.852-.852a2.596 2.596 0 0 1 2.69-.625L5.267 7.099a1.44 1.44 0 0 0-.833.407l-.852.851a1.458 1.458 0 0 0 1.03 2.486c.39 0 .755-.152 1.03-.426l.852-.852c.231-.231.363-.522.406-.824l1.04-1.038zm4.295-5.937A2.596 2.596 0 0 0 10.387 1c-.698 0-1.355.272-1.849.766l-.852.851a2.614 2.614 0 0 0-.624 2.688l1.036-1.036c.041-.304.173-.6.407-.833l.852-.852c.275-.275.64-.426 1.03-.426a1.458 1.458 0 0 1 1.03 2.486l-.852.851a1.442 1.442 0 0 1-.824.406l-1.04 1.04a2.596 2.596 0 0 0 2.683-.628l.851-.85a2.616 2.616 0 0 0 0-3.697zm-6.88 6.883a.577.577 0 0 0 .82 0l3.474-3.474a.579.579 0 1 0-.819-.82L5.355 7.83a.579.579 0 0 0 0 .819z" })));
  }
  function tT(e10) {
    let { uppy: t10, file: i2, uploadInProgressOrComplete: s2, canEditFile: n2, metaFields: o2, showLinkToFileUploadResult: a2, showRemoveButton: l2, i18n: u2, toggleFileCard: h2, openFileEditor: p2 } = e10;
    return (0, r.h)("div", { className: "uppy-Dashboard-Item-actionWrapper" }, (0, r.h)(tE, { i18n: u2, file: i2, uploadInProgressOrComplete: s2, canEditFile: n2, metaFields: o2, onClick: () => {
      o2 && o2.length > 0 ? h2(true, i2.id) : p2(i2);
    } }), a2 && i2.uploadURL ? (0, r.h)(tx, { file: i2, uppy: t10, i18n: u2 }) : null, l2 ? (0, r.h)(tA, { i18n: u2, file: i2, uppy: t10, onClick: () => e10.uppy.removeFile(i2.id, "removed-by-user") }) : null);
  }
  class tF extends td.s {
    componentDidMount() {
      let { file: e10 } = this.props;
      e10.preview || this.props.handleRequestThumbnail(e10);
    }
    shouldComponentUpdate(e10) {
      return !(0, tc.default)(this.props, e10);
    }
    componentDidUpdate() {
      let { file: e10 } = this.props;
      e10.preview || this.props.handleRequestThumbnail(e10);
    }
    componentWillUnmount() {
      let { file: e10 } = this.props;
      e10.preview || this.props.handleCancelThumbnail(e10);
    }
    render() {
      let { file: e10 } = this.props, t10 = e10.progress.preprocess || e10.progress.postprocess, i2 = e10.progress.uploadComplete && !t10 && !e10.error, r2 = e10.progress.uploadStarted || t10, s2 = e10.progress.uploadStarted && !e10.progress.uploadComplete || t10, n2 = e10.error || false, { isGhost: o2 } = e10, a2 = this.props.individualCancellation ? !i2 : !s2 && !i2;
      i2 && this.props.showRemoveButtonAfterComplete && (a2 = true);
      let u2 = (0, l.default)({ "uppy-Dashboard-Item": true, "is-inprogress": s2 && !this.props.recoveredState, "is-processing": t10, "is-complete": i2, "is-error": !!n2, "is-resumable": this.props.resumableUploads, "is-noIndividualCancellation": !this.props.individualCancellation, "is-ghost": o2 });
      return (0, td.h)("div", { className: u2, id: `uppy_${e10.id}`, role: this.props.role }, (0, td.h)("div", { className: "uppy-Dashboard-Item-preview" }, (0, td.h)(ty, { file: e10, showLinkToFileUploadResult: this.props.showLinkToFileUploadResult, i18n: this.props.i18n, toggleFileCard: this.props.toggleFileCard, metaFields: this.props.metaFields }), (0, td.h)(tk, { uppy: this.props.uppy, file: e10, error: n2, isUploaded: i2, hideRetryButton: this.props.hideRetryButton, hideCancelButton: this.props.hideCancelButton, hidePauseResumeButton: this.props.hidePauseResumeButton, recoveredState: this.props.recoveredState, showRemoveButtonAfterComplete: this.props.showRemoveButtonAfterComplete, resumableUploads: this.props.resumableUploads, individualCancellation: this.props.individualCancellation, i18n: this.props.i18n })), (0, td.h)("div", { className: "uppy-Dashboard-Item-fileInfoAndButtons" }, (0, td.h)(tC, { file: e10, id: this.props.id, acquirers: this.props.acquirers, containerWidth: this.props.containerWidth, i18n: this.props.i18n, toggleAddFilesPanel: this.props.toggleAddFilesPanel, toggleFileCard: this.props.toggleFileCard, metaFields: this.props.metaFields, singleFile: this.props.singleFile }), (0, td.h)(tT, { file: e10, metaFields: this.props.metaFields, showLinkToFileUploadResult: this.props.showLinkToFileUploadResult, showRemoveButton: a2, canEditFile: this.props.canEditFile, uploadInProgressOrComplete: r2, toggleFileCard: this.props.toggleFileCard, openFileEditor: this.props.openFileEditor, uppy: this.props.uppy, i18n: this.props.i18n })));
    }
  }
  var tR = r;
  function tU() {
    return (tU = Object.assign.bind()).apply(this, arguments);
  }
  let tD = { position: "relative", width: "100%", minHeight: "100%" }, tN = { position: "absolute", top: 0, left: 0, width: "100%", overflow: "visible" };
  class tI extends tR.s {
    constructor(e10) {
      super(e10), this.handleScroll = () => {
        this.setState({ offset: this.base.scrollTop });
      }, this.handleResize = () => {
        this.resize();
      }, this.focusElement = null, this.state = { offset: 0, height: 0 };
    }
    componentDidMount() {
      this.resize(), window.addEventListener("resize", this.handleResize);
    }
    componentWillUpdate() {
      this.base.contains(document.activeElement) && (this.focusElement = document.activeElement);
    }
    componentDidUpdate() {
      this.focusElement && this.focusElement.parentNode && document.activeElement !== this.focusElement && this.focusElement.focus(), this.focusElement = null, this.resize();
    }
    componentWillUnmount() {
      window.removeEventListener("resize", this.handleResize);
    }
    resize() {
      let { height: e10 } = this.state;
      e10 !== this.base.offsetHeight && this.setState({ height: this.base.offsetHeight });
    }
    render(e10) {
      let { data: t10, rowHeight: i2, renderRow: r2, overscanCount: s2 = 10, ...n2 } = e10, { offset: o2, height: a2 } = this.state, l2 = Math.floor(o2 / i2), u2 = Math.floor(a2 / i2);
      s2 && (l2 = Math.max(0, l2 - l2 % s2), u2 += s2);
      let h2 = l2 + u2 + 4, p2 = t10.slice(l2, h2), d2 = { ...tD, height: t10.length * i2 }, c2 = { ...tN, top: l2 * i2 };
      return (0, tR.h)("div", tU({ onScroll: this.handleScroll }, n2), (0, tR.h)("div", { role: "presentation", style: d2 }, (0, tR.h)("div", { role: "presentation", style: c2 }, p2.map(r2))));
    }
  }
  function tj() {
    return (tj = Object.assign.bind()).apply(this, arguments);
  }
  let tL = (e10) => {
    var t10;
    let i2, s2, n2 = 1 === e10.itemsPerRow ? 71 : 200, o2 = { id: e10.id, error: e10.error, i18n: e10.i18n, uppy: e10.uppy, acquirers: e10.acquirers, resumableUploads: e10.resumableUploads, individualCancellation: e10.individualCancellation, hideRetryButton: e10.hideRetryButton, hidePauseResumeButton: e10.hidePauseResumeButton, hideCancelButton: e10.hideCancelButton, showLinkToFileUploadResult: e10.showLinkToFileUploadResult, showRemoveButtonAfterComplete: e10.showRemoveButtonAfterComplete, isWide: e10.isWide, metaFields: e10.metaFields, recoveredState: e10.recoveredState, singleFile: e10.singleFile, toggleFileCard: e10.toggleFileCard, handleRequestThumbnail: e10.handleRequestThumbnail, handleCancelThumbnail: e10.handleCancelThumbnail }, a2 = Object.keys(e10.files);
    e10.recoveredState && a2.sort((t11, i3) => e10.files[i3].isGhost - e10.files[t11].isGhost);
    let l2 = (t10 = e10.itemsPerRow, i2 = [], s2 = [], a2.forEach((e11) => {
      s2.length < t10 ? s2.push(e11) : (i2.push(s2), s2 = [e11]);
    }), s2.length && i2.push(s2), i2), u2 = (t11) => (0, r.h)("div", { class: "uppy-Dashboard-filesInner", role: "presentation", key: t11[0] }, t11.map((t12) => (0, r.h)(tF, tj({ key: t12, uppy: e10.uppy }, o2, { role: "listitem", openFileEditor: e10.openFileEditor, canEditFile: e10.canEditFile, toggleAddFilesPanel: e10.toggleAddFilesPanel, file: e10.files[t12] }))));
    return e10.singleFile ? (0, r.h)("div", { class: "uppy-Dashboard-files" }, u2(l2[0])) : (0, r.h)(tI, { class: "uppy-Dashboard-files", role: "list", data: l2, renderRow: u2, rowHeight: n2 });
  };
  var tB = r;
  t = /* @__PURE__ */ Symbol.for("uppy test: disable unused locale key warning");
  class tM extends tB.s {
    constructor() {
      super(...arguments), this.triggerFileInputClick = () => {
        this.fileInput.click();
      }, this.triggerFolderInputClick = () => {
        this.folderInput.click();
      }, this.triggerVideoCameraInputClick = () => {
        this.mobileVideoFileInput.click();
      }, this.triggerPhotoCameraInputClick = () => {
        this.mobilePhotoFileInput.click();
      }, this.onFileInputChange = (e10) => {
        this.props.handleInputChange(e10), e10.target.value = null;
      }, this.renderHiddenInput = (e10, t10) => (0, tB.h)("input", { className: "uppy-Dashboard-input", hidden: true, "aria-hidden": "true", tabIndex: -1, webkitdirectory: e10, type: "file", name: "files[]", multiple: 1 !== this.props.maxNumberOfFiles, onChange: this.onFileInputChange, accept: this.props.allowedFileTypes, ref: t10 }), this.renderHiddenCameraInput = (e10, t10, i2) => (0, tB.h)("input", { className: "uppy-Dashboard-input", hidden: true, "aria-hidden": "true", tabIndex: -1, type: "file", name: `camera-${e10}`, onChange: this.onFileInputChange, capture: t10, accept: { photo: "image/*", video: "video/*" }[e10], ref: i2 }), this.renderMyDeviceAcquirer = () => (0, tB.h)("div", { className: "uppy-DashboardTab", role: "presentation", "data-uppy-acquirer-id": "MyDevice" }, (0, tB.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-DashboardTab-btn", role: "tab", tabIndex: 0, "data-uppy-super-focusable": true, onClick: this.triggerFileInputClick }, (0, tB.h)("svg", { "aria-hidden": "true", focusable: "false", width: "32", height: "32", viewBox: "0 0 32 32" }, (0, tB.h)("g", { fill: "none", fillRule: "evenodd" }, (0, tB.h)("rect", { className: "uppy-ProviderIconBg", width: "32", height: "32", rx: "16", fill: "#2275D7" }), (0, tB.h)("path", { d: "M21.973 21.152H9.863l-1.108-5.087h14.464l-1.246 5.087zM9.935 11.37h3.958l.886 1.444a.673.673 0 0 0 .585.316h6.506v1.37H9.935v-3.13zm14.898 3.44a.793.793 0 0 0-.616-.31h-.978v-2.126c0-.379-.275-.613-.653-.613H15.75l-.886-1.445a.673.673 0 0 0-.585-.316H9.232c-.378 0-.667.209-.667.587V14.5h-.782a.793.793 0 0 0-.61.303.795.795 0 0 0-.155.663l1.45 6.633c.078.36.396.618.764.618h13.354c.36 0 .674-.246.76-.595l1.631-6.636a.795.795 0 0 0-.144-.675z", fill: "#FFF" }))), (0, tB.h)("div", { className: "uppy-DashboardTab-name" }, this.props.i18n("myDevice")))), this.renderPhotoCamera = () => (0, tB.h)("div", { className: "uppy-DashboardTab", role: "presentation", "data-uppy-acquirer-id": "MobilePhotoCamera" }, (0, tB.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-DashboardTab-btn", role: "tab", tabIndex: 0, "data-uppy-super-focusable": true, onClick: this.triggerPhotoCameraInputClick }, (0, tB.h)("svg", { "aria-hidden": "true", focusable: "false", width: "32", height: "32", viewBox: "0 0 32 32" }, (0, tB.h)("g", { fill: "none", fillRule: "evenodd" }, (0, tB.h)("rect", { className: "uppy-ProviderIconBg", fill: "#03BFEF", width: "32", height: "32", rx: "16" }), (0, tB.h)("path", { d: "M22 11c1.133 0 2 .867 2 2v7.333c0 1.134-.867 2-2 2H10c-1.133 0-2-.866-2-2V13c0-1.133.867-2 2-2h2.333l1.134-1.733C13.6 9.133 13.8 9 14 9h4c.2 0 .4.133.533.267L19.667 11H22zm-6 1.533a3.764 3.764 0 0 0-3.8 3.8c0 2.129 1.672 3.801 3.8 3.801s3.8-1.672 3.8-3.8c0-2.13-1.672-3.801-3.8-3.801zm0 6.261c-1.395 0-2.46-1.066-2.46-2.46 0-1.395 1.065-2.461 2.46-2.461s2.46 1.066 2.46 2.46c0 1.395-1.065 2.461-2.46 2.461z", fill: "#FFF", fillRule: "nonzero" }))), (0, tB.h)("div", { className: "uppy-DashboardTab-name" }, this.props.i18n("takePictureBtn")))), this.renderVideoCamera = () => (0, tB.h)("div", { className: "uppy-DashboardTab", role: "presentation", "data-uppy-acquirer-id": "MobileVideoCamera" }, (0, tB.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-DashboardTab-btn", role: "tab", tabIndex: 0, "data-uppy-super-focusable": true, onClick: this.triggerVideoCameraInputClick }, (0, tB.h)("svg", { "aria-hidden": "true", width: "32", height: "32", viewBox: "0 0 32 32" }, (0, tB.h)("rect", { fill: "#1abc9c", width: "32", height: "32", rx: "16" }), (0, tB.h)("path", { fill: "#FFF", fillRule: "nonzero", d: "m21.254 14.277 2.941-2.588c.797-.313 1.243.818 1.09 1.554-.01 2.094.02 4.189-.017 6.282-.126.915-1.145 1.08-1.58.34l-2.434-2.142c-.192.287-.504 1.305-.738.468-.104-1.293-.028-2.596-.05-3.894.047-.312.381.823.426 1.069.063-.384.206-.744.362-1.09zm-12.939-3.73c3.858.013 7.717-.025 11.574.02.912.129 1.492 1.237 1.351 2.217-.019 2.412.04 4.83-.03 7.239-.17 1.025-1.166 1.59-2.029 1.429-3.705-.012-7.41.025-11.114-.019-.913-.129-1.492-1.237-1.352-2.217.018-2.404-.036-4.813.029-7.214.136-.82.83-1.473 1.571-1.454z " })), (0, tB.h)("div", { className: "uppy-DashboardTab-name" }, this.props.i18n("recordVideoBtn")))), this.renderBrowseButton = (e10, t10) => {
        let i2 = this.props.acquirers.length;
        return (0, tB.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-Dashboard-browse", onClick: t10, "data-uppy-super-focusable": 0 === i2 }, e10);
      }, this.renderDropPasteBrowseTagline = (e10) => {
        let t10 = this.renderBrowseButton(this.props.i18n("browseFiles"), this.triggerFileInputClick), i2 = this.renderBrowseButton(this.props.i18n("browseFolders"), this.triggerFolderInputClick), r2 = this.props.fileManagerSelectionType, s2 = r2.charAt(0).toUpperCase() + r2.slice(1);
        return (0, tB.h)("div", { class: "uppy-Dashboard-AddFiles-title" }, this.props.disableLocalFiles ? this.props.i18n("importFiles") : e10 > 0 ? this.props.i18nArray(`dropPasteImport${s2}`, { browseFiles: t10, browseFolders: i2, browse: t10 }) : this.props.i18nArray(`dropPaste${s2}`, { browseFiles: t10, browseFolders: i2, browse: t10 }));
      }, this.renderAcquirer = (e10) => (0, tB.h)("div", { className: "uppy-DashboardTab", role: "presentation", "data-uppy-acquirer-id": e10.id }, (0, tB.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-DashboardTab-btn", role: "tab", tabIndex: 0, "data-cy": e10.id, "aria-controls": `uppy-DashboardContent-panel--${e10.id}`, "aria-selected": this.props.activePickerPanel.id === e10.id, "data-uppy-super-focusable": true, onClick: () => this.props.showPanel(e10.id) }, e10.icon(), (0, tB.h)("div", { className: "uppy-DashboardTab-name" }, e10.name))), this.renderAcquirers = (e10) => {
        let t10 = [...e10], i2 = t10.splice(e10.length - 2, e10.length);
        return (0, tB.h)(tB.y, null, t10.map((e11) => this.renderAcquirer(e11)), (0, tB.h)("span", { role: "presentation", style: { "white-space": "nowrap" } }, i2.map((e11) => this.renderAcquirer(e11))));
      }, this.renderSourcesList = (e10, t10) => {
        let { showNativePhotoCameraButton: i2, showNativeVideoCameraButton: r2 } = this.props, s2 = [], n2 = "myDevice";
        !t10 && (s2.push({ key: n2, elements: this.renderMyDeviceAcquirer() }), i2 && s2.push({ key: "nativePhotoCameraButton", elements: this.renderPhotoCamera() }), r2 && s2.push({ key: "nativePhotoCameraButton", elements: this.renderVideoCamera() })), s2.push(...e10.map((e11) => ({ key: e11.id, elements: this.renderAcquirer(e11) }))), 1 === s2.length && s2[0].key === n2 && (s2 = []);
        let o2 = [...s2], a2 = o2.splice(s2.length - 2, s2.length), l2 = (e11) => e11.map((e12) => {
          let { key: t11, elements: i3 } = e12;
          return (0, tB.h)(tB.y, { key: t11 }, i3);
        });
        return (0, tB.h)(tB.y, null, this.renderDropPasteBrowseTagline(s2.length), (0, tB.h)("div", { className: "uppy-Dashboard-AddFiles-list", role: "tablist" }, l2(o2), (0, tB.h)("span", { role: "presentation", style: { "white-space": "nowrap" } }, l2(a2))));
      };
    }
    [t]() {
      this.props.i18nArray("dropPasteBoth"), this.props.i18nArray("dropPasteFiles"), this.props.i18nArray("dropPasteFolders"), this.props.i18nArray("dropPasteImportBoth"), this.props.i18nArray("dropPasteImportFiles"), this.props.i18nArray("dropPasteImportFolders");
    }
    renderPoweredByUppy() {
      let { i18nArray: e10 } = this.props, t10 = e10("poweredBy", { uppy: (0, tB.h)("span", null, (0, tB.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon uppy-Dashboard-poweredByIcon", width: "11", height: "11", viewBox: "0 0 11 11" }, (0, tB.h)("path", { d: "M7.365 10.5l-.01-4.045h2.612L5.5.806l-4.467 5.65h2.604l.01 4.044h3.718z", fillRule: "evenodd" })), (0, tB.h)("span", { className: "uppy-Dashboard-poweredByUppy" }, "Uppy")) });
      return (0, tB.h)("a", { tabIndex: "-1", href: "https://uppy.io", rel: "noreferrer noopener", target: "_blank", className: "uppy-Dashboard-poweredBy" }, t10);
    }
    render() {
      let { showNativePhotoCameraButton: e10, showNativeVideoCameraButton: t10, nativeCameraFacingMode: i2 } = this.props;
      return (0, tB.h)("div", { className: "uppy-Dashboard-AddFiles" }, this.renderHiddenInput(false, (e11) => {
        this.fileInput = e11;
      }), this.renderHiddenInput(true, (e11) => {
        this.folderInput = e11;
      }), e10 && this.renderHiddenCameraInput("photo", i2, (e11) => {
        this.mobilePhotoFileInput = e11;
      }), t10 && this.renderHiddenCameraInput("video", i2, (e11) => {
        this.mobileVideoFileInput = e11;
      }), this.renderSourcesList(this.props.acquirers, this.props.disableLocalFiles), (0, tB.h)("div", { className: "uppy-Dashboard-AddFiles-info" }, this.props.note && (0, tB.h)("div", { className: "uppy-Dashboard-note" }, this.props.note), this.props.proudlyDisplayPoweredByUppy && this.renderPoweredByUppy(this.props)));
    }
  }
  let tz = (e10) => (0, r.h)("div", { className: (0, l.default)("uppy-Dashboard-AddFilesPanel", e10.className), "data-uppy-panelType": "AddFiles", "aria-hidden": e10.showAddFilesPanel }, (0, r.h)("div", { className: "uppy-DashboardContent-bar" }, (0, r.h)("div", { className: "uppy-DashboardContent-title", role: "heading", "aria-level": "1" }, e10.i18n("addingMoreFiles")), (0, r.h)("button", { className: "uppy-DashboardContent-back", type: "button", onClick: () => e10.toggleAddFilesPanel(false) }, e10.i18n("back"))), (0, r.h)(tM, e10)), tq = function(e10) {
    let { tagName: t10 } = e10.target;
    "INPUT" === t10 || "TEXTAREA" === t10 || e10.preventDefault(), e10.stopPropagation();
  }, t$ = function(e10) {
    let { activePickerPanel: t10, className: i2, hideAllPanels: s2, i18n: n2, state: o2, uppy: a2 } = e10;
    return (0, r.h)("div", { className: (0, l.default)("uppy-DashboardContent-panel", i2), role: "tabpanel", "data-uppy-panelType": "PickerPanel", id: `uppy-DashboardContent-panel--${t10.id}`, onDragOver: tq, onDragLeave: tq, onDrop: tq, onPaste: tq }, (0, r.h)("div", { className: "uppy-DashboardContent-bar" }, (0, r.h)("div", { className: "uppy-DashboardContent-title", role: "heading", "aria-level": "1" }, n2("importFrom", { name: t10.name })), (0, r.h)("button", { className: "uppy-DashboardContent-back", type: "button", onClick: s2 }, n2("cancel"))), (0, r.h)("div", { className: "uppy-DashboardContent-panelBody" }, a2.getPlugin(t10.id).render(o2)));
  }, tH = function(e10) {
    let t10 = e10.files[e10.fileCardFor];
    return (0, r.h)("div", { className: (0, l.default)("uppy-DashboardContent-panel", e10.className), role: "tabpanel", "data-uppy-panelType": "FileEditor", id: "uppy-DashboardContent-panel--editor" }, (0, r.h)("div", { className: "uppy-DashboardContent-bar" }, (0, r.h)("div", { className: "uppy-DashboardContent-title", role: "heading", "aria-level": "1" }, e10.i18nArray("editing", { file: (0, r.h)("span", { className: "uppy-DashboardContent-titleFile" }, t10.meta ? t10.meta.name : t10.name) })), (0, r.h)("button", { className: "uppy-DashboardContent-back", type: "button", onClick: e10.hideAllPanels }, e10.i18n("cancel")), (0, r.h)("button", { className: "uppy-DashboardContent-save", type: "button", onClick: e10.saveFileEditor }, e10.i18n("save"))), (0, r.h)("div", { className: "uppy-DashboardContent-panelBody" }, e10.editors.map((t11) => e10.uppy.getPlugin(t11.id).render(e10.state))));
  }, tV = "preprocessing", tW = "uploading";
  function tX(e10) {
    let { files: t10, i18n: i2, isAllComplete: r2, isAllErrored: s2, isAllPaused: n2, inProgressNotPausedFiles: o2, newFiles: a2, processingFiles: l2 } = e10;
    switch ((function(e11, t11, i3, r3) {
      if (void 0 === r3 && (r3 = {}), e11) return "error";
      if (t11) return "complete";
      if (i3) return "paused";
      let s3 = "waiting", n3 = Object.keys(r3);
      for (let e12 = 0; e12 < n3.length; e12++) {
        let { progress: t12 } = r3[n3[e12]];
        if (t12.uploadStarted && !t12.uploadComplete) return tW;
        t12.preprocess && s3 !== tW && (s3 = tV), t12.postprocess && s3 !== tW && s3 !== tV && (s3 = "postprocessing");
      }
      return s3;
    })(s2, r2, n2, t10)) {
      case "uploading":
        return i2("uploadingXFiles", { smart_count: o2.length });
      case "preprocessing":
      case "postprocessing":
        return i2("processingXFiles", { smart_count: l2.length });
      case "paused":
        return i2("uploadPaused");
      case "waiting":
        return i2("xFilesSelected", { smart_count: a2.length });
      case "complete":
        return i2("uploadComplete");
    }
  }
  let tG = function(e10) {
    let { i18n: t10, isAllComplete: i2, hideCancelButton: s2, maxNumberOfFiles: n2, toggleAddFilesPanel: o2, uppy: a2 } = e10, { allowNewUpload: l2 } = e10;
    return l2 && n2 && (l2 = e10.totalFileCount < e10.maxNumberOfFiles), (0, r.h)("div", { className: "uppy-DashboardContent-bar" }, i2 || s2 ? (0, r.h)("div", null) : (0, r.h)("button", { className: "uppy-DashboardContent-back", type: "button", onClick: () => a2.cancelAll() }, t10("cancel")), (0, r.h)("div", { className: "uppy-DashboardContent-title", role: "heading", "aria-level": "1" }, (0, r.h)(tX, e10)), l2 ? (0, r.h)("button", { className: "uppy-DashboardContent-addMore", type: "button", "aria-label": t10("addMoreFiles"), title: t10("addMoreFiles"), onClick: () => o2(true) }, (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon", width: "15", height: "15", viewBox: "0 0 15 15" }, (0, r.h)("path", { d: "M8 6.5h6a.5.5 0 0 1 .5.5v.5a.5.5 0 0 1-.5.5H8v6a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V8h-6a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5h6v-6A.5.5 0 0 1 7 0h.5a.5.5 0 0 1 .5.5v6z" })), (0, r.h)("span", { className: "uppy-DashboardContent-addMoreCaption" }, t10("addMore"))) : (0, r.h)("div", null));
  };
  var tK = r;
  class tY extends tK.s {
    constructor(e10) {
      super(e10), this.form = document.createElement("form"), this.updateMeta = (e11, t11) => {
        this.setState((i3) => {
          let { formState: r3 } = i3;
          return { formState: { ...r3, [t11]: e11 } };
        });
      }, this.handleSave = (e11) => {
        e11.preventDefault();
        let t11 = this.props.fileCardFor;
        this.props.saveFileCard(this.state.formState, t11);
      }, this.handleCancel = () => {
        let e11 = this.props.files[this.props.fileCardFor];
        this.props.uppy.emit("file-editor:cancel", e11), this.props.toggleFileCard(false);
      }, this.saveOnEnter = (e11) => {
        if (13 === e11.keyCode) {
          e11.stopPropagation(), e11.preventDefault();
          let t11 = this.props.files[this.props.fileCardFor];
          this.props.saveFileCard(this.state.formState, t11.id);
        }
      }, this.renderMetaFields = () => {
        let e11 = this.getMetaFields() || [], t11 = { text: "uppy-u-reset uppy-c-textInput uppy-Dashboard-FileCard-input" };
        return e11.map((e12) => {
          let i3 = `uppy-Dashboard-FileCard-input-${e12.id}`, r3 = this.props.requiredMetaFields.includes(e12.id);
          return (0, tK.h)("fieldset", { key: e12.id, className: "uppy-Dashboard-FileCard-fieldset" }, (0, tK.h)("label", { className: "uppy-Dashboard-FileCard-label", htmlFor: i3 }, e12.name), void 0 !== e12.render ? e12.render({ value: this.state.formState[e12.id], onChange: (t12) => this.updateMeta(t12, e12.id), fieldCSSClasses: t11, required: r3, form: this.form.id }, tK.h) : (0, tK.h)("input", { className: t11.text, id: i3, form: this.form.id, type: e12.type || "text", required: r3, value: this.state.formState[e12.id], placeholder: e12.placeholder, onKeyUp: "form" in HTMLInputElement.prototype ? void 0 : this.saveOnEnter, onKeyDown: "form" in HTMLInputElement.prototype ? void 0 : this.saveOnEnter, onKeyPress: "form" in HTMLInputElement.prototype ? void 0 : this.saveOnEnter, onInput: (t12) => this.updateMeta(t12.target.value, e12.id), "data-uppy-super-focusable": true }));
        });
      };
      let t10 = this.props.files[this.props.fileCardFor], i2 = this.getMetaFields() || [], r2 = {};
      i2.forEach((e11) => {
        r2[e11.id] = t10.meta[e11.id] || "";
      }), this.state = { formState: r2 }, this.form.id = ti();
    }
    componentWillMount() {
      this.form.addEventListener("submit", this.handleSave), document.body.appendChild(this.form);
    }
    componentWillUnmount() {
      this.form.removeEventListener("submit", this.handleSave), document.body.removeChild(this.form);
    }
    getMetaFields() {
      return "function" == typeof this.props.metaFields ? this.props.metaFields(this.props.files[this.props.fileCardFor]) : this.props.metaFields;
    }
    render() {
      let e10 = this.props.files[this.props.fileCardFor], t10 = this.props.canEditFile(e10);
      return (0, tK.h)("div", { className: (0, l.default)("uppy-Dashboard-FileCard", this.props.className), "data-uppy-panelType": "FileCard", onDragOver: tq, onDragLeave: tq, onDrop: tq, onPaste: tq }, (0, tK.h)("div", { className: "uppy-DashboardContent-bar" }, (0, tK.h)("div", { className: "uppy-DashboardContent-title", role: "heading", "aria-level": "1" }, this.props.i18nArray("editing", { file: (0, tK.h)("span", { className: "uppy-DashboardContent-titleFile" }, e10.meta ? e10.meta.name : e10.name) })), (0, tK.h)("button", { className: "uppy-DashboardContent-back", type: "button", form: this.form.id, title: this.props.i18n("finishEditingFile"), onClick: this.handleCancel }, this.props.i18n("cancel"))), (0, tK.h)("div", { className: "uppy-Dashboard-FileCard-inner" }, (0, tK.h)("div", { className: "uppy-Dashboard-FileCard-preview", style: { backgroundColor: tf(e10.type).color } }, (0, tK.h)(tm, { file: e10 }), t10 && (0, tK.h)("button", { type: "button", className: "uppy-u-reset uppy-c-btn uppy-Dashboard-FileCard-edit", onClick: (t11) => {
        this.handleSave(t11), this.props.openFileEditor(e10);
      }, form: this.form.id }, this.props.i18n("editFile"))), (0, tK.h)("div", { className: "uppy-Dashboard-FileCard-info" }, this.renderMetaFields()), (0, tK.h)("div", { className: "uppy-Dashboard-FileCard-actions" }, (0, tK.h)("button", { className: "uppy-u-reset uppy-c-btn uppy-c-btn-primary uppy-Dashboard-FileCard-actionsBtn", type: "form" in HTMLButtonElement.prototype ? "submit" : "button", onClick: "form" in HTMLButtonElement.prototype ? void 0 : this.handleSave, form: this.form.id }, this.props.i18n("saveChanges")), (0, tK.h)("button", { className: "uppy-u-reset uppy-c-btn uppy-c-btn-link uppy-Dashboard-FileCard-actionsBtn", type: "button", onClick: this.handleCancel, form: this.form.id }, this.props.i18n("cancel")))));
    }
  }
  var tQ = r;
  let tJ = "uppy-transition-slideDownUp";
  class tZ extends tQ.s {
    constructor(e10) {
      super(e10), this.state = { cachedChildren: null, className: "" };
    }
    componentWillUpdate(e10) {
      let { cachedChildren: t10 } = this.state, i2 = (0, tQ.H)(e10.children)[0];
      if (t10 === i2) return null;
      let r2 = { cachedChildren: i2 };
      i2 && !t10 && (r2.className = `${tJ}-enter`, cancelAnimationFrame(this.animationFrame), clearTimeout(this.leaveTimeout), this.leaveTimeout = void 0, this.animationFrame = requestAnimationFrame(() => {
        this.setState({ className: `${tJ}-enter ${tJ}-enter-active` }), this.enterTimeout = setTimeout(() => {
          this.setState({ className: "" });
        }, 250);
      })), t10 && !i2 && void 0 === this.leaveTimeout && (r2.cachedChildren = t10, r2.className = `${tJ}-leave`, cancelAnimationFrame(this.animationFrame), clearTimeout(this.enterTimeout), this.enterTimeout = void 0, this.animationFrame = requestAnimationFrame(() => {
        this.setState({ className: `${tJ}-leave ${tJ}-leave-active` }), this.leaveTimeout = setTimeout(() => {
          this.setState({ cachedChildren: null, className: "" });
        }, 250);
      })), this.setState(r2);
    }
    render() {
      let { cachedChildren: e10, className: t10 } = this.state;
      return e10 ? (0, tQ.o)(e10, { className: (0, l.default)(t10, e10.props.className) }) : null;
    }
  }
  function t0() {
    return (t0 = Object.assign.bind()).apply(this, arguments);
  }
  let t1 = { strings: { closeModal: "Close Modal", addMoreFiles: "Add more files", addingMoreFiles: "Adding more files", importFrom: "Import from %{name}", dashboardWindowTitle: "Uppy Dashboard Window (Press escape to close)", dashboardTitle: "Uppy Dashboard", copyLinkToClipboardSuccess: "Link copied to clipboard.", copyLinkToClipboardFallback: "Copy the URL below", copyLink: "Copy link", back: "Back", removeFile: "Remove file", editFile: "Edit file", editing: "Editing %{file}", finishEditingFile: "Finish editing file", saveChanges: "Save changes", myDevice: "My Device", dropHint: "Drop your files here", uploadComplete: "Upload complete", uploadPaused: "Upload paused", resumeUpload: "Resume upload", pauseUpload: "Pause upload", retryUpload: "Retry upload", cancelUpload: "Cancel upload", xFilesSelected: { 0: "%{smart_count} file selected", 1: "%{smart_count} files selected" }, uploadingXFiles: { 0: "Uploading %{smart_count} file", 1: "Uploading %{smart_count} files" }, processingXFiles: { 0: "Processing %{smart_count} file", 1: "Processing %{smart_count} files" }, poweredBy: "Powered by %{uppy}", addMore: "Add more", editFileWithFilename: "Edit file %{file}", save: "Save", cancel: "Cancel", dropPasteFiles: "Drop files here or %{browseFiles}", dropPasteFolders: "Drop files here or %{browseFolders}", dropPasteBoth: "Drop files here, %{browseFiles} or %{browseFolders}", dropPasteImportFiles: "Drop files here, %{browseFiles} or import from:", dropPasteImportFolders: "Drop files here, %{browseFolders} or import from:", dropPasteImportBoth: "Drop files here, %{browseFiles}, %{browseFolders} or import from:", importFiles: "Import files from:", browseFiles: "browse files", browseFolders: "browse folders", recoveredXFiles: { 0: "We could not fully recover 1 file. Please re-select it and resume the upload.", 1: "We could not fully recover %{smart_count} files. Please re-select them and resume the upload." }, recoveredAllFiles: "We restored all files. You can now resume the upload.", sessionRestored: "Session restored", reSelect: "Re-select", missingRequiredMetaFields: { 0: "Missing required meta field: %{fields}.", 1: "Missing required meta fields: %{fields}." }, takePictureBtn: "Take Picture", recordVideoBtn: "Record Video" } };
  function t2(e10, t10) {
    if (!Object.prototype.hasOwnProperty.call(e10, t10)) throw TypeError("attempted to use private field on non-instance");
    return e10;
  }
  var t5 = 0;
  function t4(e10) {
    return "__private_" + t5++ + "_" + e10;
  }
  let t3 = tn.default || tn;
  function t6() {
    let e10 = {};
    return e10.promise = new Promise((t10, i2) => {
      e10.resolve = t10, e10.reject = i2;
    }), e10;
  }
  function t8() {
    return (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", width: "30", height: "30", viewBox: "0 0 30 30" }, (0, r.h)("path", { d: "M15 30c8.284 0 15-6.716 15-15 0-8.284-6.716-15-15-15C6.716 0 0 6.716 0 15c0 8.284 6.716 15 15 15zm4.258-12.676v6.846h-8.426v-6.846H5.204l9.82-12.364 9.82 12.364H19.26z" }));
  }
  var t7 = t4("disabledNodes"), t9 = t4("generateLargeThumbnailIfSingleFile"), ie = t4("openFileEditorWhenFilesAdded"), it = t4("attachRenderFunctionToTarget"), ii = t4("isTargetSupported"), ir = t4("getAcquirers"), is = t4("getProgressIndicators"), io = t4("getEditors");
  class ia extends s.f {
    constructor(e10, t10) {
      var i2;
      let s2;
      super(e10, t10), i2 = this, Object.defineProperty(this, t7, { writable: true, value: null }), this.removeTarget = (e11) => {
        let t11 = this.getPluginState().targets.filter((t12) => t12.id !== e11.id);
        this.setPluginState({ targets: t11 });
      }, this.addTarget = (e11) => {
        let t11 = e11.id || e11.constructor.name, i3 = e11.title || t11, r2 = e11.type;
        if ("acquirer" !== r2 && "progressindicator" !== r2 && "editor" !== r2) return void this.uppy.log("Dashboard: can only be targeted by plugins of types: acquirer, progressindicator, editor", "error");
        let s3 = this.getPluginState().targets.slice();
        return s3.push({ id: t11, name: i3, type: r2 }), this.setPluginState({ targets: s3 }), this.el;
      }, this.hideAllPanels = () => {
        let e11 = this.getPluginState(), t11 = { activePickerPanel: false, showAddFilesPanel: false, activeOverlayType: null, fileCardFor: null, showFileEditor: false };
        (e11.activePickerPanel !== t11.activePickerPanel || e11.showAddFilesPanel !== t11.showAddFilesPanel || e11.showFileEditor !== t11.showFileEditor || e11.activeOverlayType !== t11.activeOverlayType) && this.setPluginState(t11);
      }, this.showPanel = (e11) => {
        let { targets: t11 } = this.getPluginState(), i3 = t11.filter((t12) => "acquirer" === t12.type && t12.id === e11)[0];
        this.setPluginState({ activePickerPanel: i3, activeOverlayType: "PickerPanel" }), this.uppy.emit("dashboard:show-panel", e11);
      }, this.canEditFile = (e11) => {
        let { targets: t11 } = this.getPluginState();
        return t2(this, io)[io](t11).some((t12) => this.uppy.getPlugin(t12.id).canEditFile(e11));
      }, this.openFileEditor = (e11) => {
        let { targets: t11 } = this.getPluginState(), i3 = t2(this, io)[io](t11);
        this.setPluginState({ showFileEditor: true, fileCardFor: e11.id || null, activeOverlayType: "FileEditor" }), i3.forEach((t12) => {
          this.uppy.getPlugin(t12.id).selectFile(e11);
        });
      }, this.saveFileEditor = () => {
        let { targets: e11 } = this.getPluginState();
        t2(this, io)[io](e11).forEach((e12) => {
          this.uppy.getPlugin(e12.id).save();
        }), this.hideAllPanels();
      }, this.openModal = () => {
        let { promise: e11, resolve: t11 } = t6();
        if (this.savedScrollPosition = window.pageYOffset, this.savedActiveElement = document.activeElement, this.opts.disablePageScrollWhenModalOpen && document.body.classList.add("uppy-Dashboard-isFixed"), this.opts.animateOpenClose && this.getPluginState().isClosing) {
          let e12 = () => {
            this.setPluginState({ isHidden: false }), this.el.removeEventListener("animationend", e12, false), t11();
          };
          this.el.addEventListener("animationend", e12, false);
        } else this.setPluginState({ isHidden: false }), t11();
        return this.opts.browserBackButtonClose && this.updateBrowserHistory(), document.addEventListener("keydown", this.handleKeyDownInModal), this.uppy.emit("dashboard:modal-open"), e11;
      }, this.closeModal = function(e11) {
        void 0 === e11 && (e11 = {});
        let { manualClose: t11 = true } = e11, { isHidden: r2, isClosing: s3 } = i2.getPluginState();
        if (r2 || s3) return;
        let { promise: n2, resolve: o2 } = t6();
        if (i2.opts.disablePageScrollWhenModalOpen && document.body.classList.remove("uppy-Dashboard-isFixed"), i2.opts.animateOpenClose) {
          i2.setPluginState({ isClosing: true });
          let e12 = () => {
            i2.setPluginState({ isHidden: true, isClosing: false }), i2.superFocus.cancel(), i2.savedActiveElement.focus(), i2.el.removeEventListener("animationend", e12, false), o2();
          };
          i2.el.addEventListener("animationend", e12, false);
        } else i2.setPluginState({ isHidden: true }), i2.superFocus.cancel(), i2.savedActiveElement.focus(), o2();
        if (document.removeEventListener("keydown", i2.handleKeyDownInModal), t11 && i2.opts.browserBackButtonClose) {
          var a2;
          null != (a2 = history.state) && a2[i2.modalName] && history.back();
        }
        return i2.uppy.emit("dashboard:modal-closed"), n2;
      }, this.isModalOpen = () => !this.getPluginState().isHidden, this.requestCloseModal = () => this.opts.onRequestCloseModal ? this.opts.onRequestCloseModal() : this.closeModal(), this.setDarkModeCapability = (e11) => {
        let { capabilities: t11 } = this.uppy.getState();
        this.uppy.setState({ capabilities: { ...t11, darkMode: e11 } });
      }, this.handleSystemDarkModeChange = (e11) => {
        let t11 = e11.matches;
        this.uppy.log(`[Dashboard] Dark mode is ${t11 ? "on" : "off"}`), this.setDarkModeCapability(t11);
      }, this.toggleFileCard = (e11, t11) => {
        let i3 = this.uppy.getFile(t11);
        e11 ? this.uppy.emit("dashboard:file-edit-start", i3) : this.uppy.emit("dashboard:file-edit-complete", i3), this.setPluginState({ fileCardFor: e11 ? t11 : null, activeOverlayType: e11 ? "FileCard" : null });
      }, this.toggleAddFilesPanel = (e11) => {
        this.setPluginState({ showAddFilesPanel: e11, activeOverlayType: e11 ? "AddFiles" : null });
      }, this.addFiles = (e11) => {
        let t11 = e11.map((e12) => ({ source: this.id, name: e12.name, type: e12.type, data: e12, meta: { relativePath: e12.relativePath || e12.webkitRelativePath || null } }));
        try {
          this.uppy.addFiles(t11);
        } catch (e12) {
          this.uppy.log(e12);
        }
      }, this.startListeningToResize = () => {
        this.resizeObserver = new ResizeObserver((e11) => {
          let { width: t11, height: i3 } = e11[0].contentRect;
          this.setPluginState({ containerWidth: t11, containerHeight: i3, areInsidesReadyToBeVisible: true });
        }), this.resizeObserver.observe(this.el.querySelector(".uppy-Dashboard-inner")), this.makeDashboardInsidesVisibleAnywayTimeout = setTimeout(() => {
          let e11 = this.getPluginState(), t11 = !this.opts.inline && e11.isHidden;
          e11.areInsidesReadyToBeVisible || t11 || (this.uppy.log("[Dashboard] resize event didn\u2019t fire on time: defaulted to mobile layout", "warning"), this.setPluginState({ areInsidesReadyToBeVisible: true }));
        }, 1e3);
      }, this.stopListeningToResize = () => {
        this.resizeObserver.disconnect(), clearTimeout(this.makeDashboardInsidesVisibleAnywayTimeout);
      }, this.recordIfFocusedOnUppyRecently = (e11) => {
        this.el.contains(e11.target) ? this.ifFocusedOnUppyRecently = true : (this.ifFocusedOnUppyRecently = false, this.superFocus.cancel());
      }, this.disableInteractiveElements = (e11) => {
        var t11;
        let i3 = null != (t11 = t2(this, t7)[t7]) ? t11 : (0, e7.f)(this.el.querySelectorAll(["a[href]", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", "button:not([disabled])", '[role="button"]:not([disabled])'])).filter((e12) => !e12.classList.contains("uppy-Dashboard-close"));
        for (let t12 of i3) "A" === t12.tagName ? t12.setAttribute("aria-disabled", e11) : t12.disabled = e11;
        e11 ? t2(this, t7)[t7] = i3 : t2(this, t7)[t7] = null, this.dashboardIsDisabled = e11;
      }, this.updateBrowserHistory = () => {
        var e11;
        null != (e11 = history.state) && e11[this.modalName] || history.pushState({ ...history.state, [this.modalName]: true }, ""), window.addEventListener("popstate", this.handlePopState, false);
      }, this.handlePopState = (e11) => {
        var t11;
        !this.isModalOpen() || e11.state && e11.state[this.modalName] || this.closeModal({ manualClose: false }), !this.isModalOpen() && null != (t11 = e11.state) && t11[this.modalName] && history.back();
      }, this.handleKeyDownInModal = (e11) => {
        27 === e11.keyCode && this.requestCloseModal(e11), 9 === e11.keyCode && tu(e11, this.getPluginState().activeOverlayType, this.el);
      }, this.handleClickOutside = () => {
        this.opts.closeModalOnClickOutside && this.requestCloseModal();
      }, this.handlePaste = (e11) => {
        this.uppy.iteratePlugins((t12) => {
          "acquirer" === t12.type && (null == t12.handleRootPaste || t12.handleRootPaste(e11));
        });
        let t11 = (0, e7.f)(e11.clipboardData.files);
        t11.length > 0 && (this.uppy.log("[Dashboard] Files pasted"), this.addFiles(t11));
      }, this.handleInputChange = (e11) => {
        e11.preventDefault();
        let t11 = (0, e7.f)(e11.target.files);
        t11.length > 0 && (this.uppy.log("[Dashboard] Files selected through input"), this.addFiles(t11));
      }, this.handleDragOver = (e11) => {
        var t11, i3;
        e11.preventDefault(), e11.stopPropagation();
        let r2 = (() => {
          let t12 = true;
          return this.uppy.iteratePlugins((i4) => {
            null != i4.canHandleRootDrop && i4.canHandleRootDrop(e11) && (t12 = true);
          }), t12;
        })(), s3 = (() => {
          let { types: t12 } = e11.dataTransfer;
          return t12.some((e12) => "Files" === e12);
        })();
        if (!r2 && !s3 || this.opts.disabled || this.opts.disableLocalFiles && (s3 || !r2) || !this.uppy.getState().allowNewUpload) {
          e11.dataTransfer.dropEffect = "none", clearTimeout(this.removeDragOverClassTimeout);
          return;
        }
        e11.dataTransfer.dropEffect = "copy", clearTimeout(this.removeDragOverClassTimeout), this.setPluginState({ isDraggingOver: true }), null == (t11 = (i3 = this.opts).onDragOver) || t11.call(i3, e11);
      }, this.handleDragLeave = (e11) => {
        var t11, i3;
        e11.preventDefault(), e11.stopPropagation(), clearTimeout(this.removeDragOverClassTimeout), this.removeDragOverClassTimeout = setTimeout(() => {
          this.setPluginState({ isDraggingOver: false });
        }, 50), null == (t11 = (i3 = this.opts).onDragLeave) || t11.call(i3, e11);
      }, this.handleDrop = async (e11) => {
        var t11, i3;
        e11.preventDefault(), e11.stopPropagation(), clearTimeout(this.removeDragOverClassTimeout), this.setPluginState({ isDraggingOver: false }), this.uppy.iteratePlugins((t12) => {
          "acquirer" === t12.type && (null == t12.handleRootDrop || t12.handleRootDrop(e11));
        });
        let r2 = false, s3 = (e12) => {
          this.uppy.log(e12, "error"), r2 || (this.uppy.info(e12.message, "error"), r2 = true);
        }, n2 = await tt(e11.dataTransfer, { logDropError: s3 });
        n2.length > 0 && (this.uppy.log("[Dashboard] Files dropped"), this.addFiles(n2)), null == (t11 = (i3 = this.opts).onDrop) || t11.call(i3, e11);
      }, this.handleRequestThumbnail = (e11) => {
        this.opts.waitForThumbnailsBeforeUpload || this.uppy.emit("thumbnail:request", e11);
      }, this.handleCancelThumbnail = (e11) => {
        this.opts.waitForThumbnailsBeforeUpload || this.uppy.emit("thumbnail:cancel", e11);
      }, this.handleKeyDownInInline = (e11) => {
        var t11, i3;
        9 === e11.keyCode && (t11 = this.getPluginState().activeOverlayType, i3 = this.el, null === t11 || tu(e11, t11, i3));
      }, this.handlePasteOnBody = (e11) => {
        this.el.contains(document.activeElement) && this.handlePaste(e11);
      }, this.handleComplete = (e11) => {
        let { failed: t11 } = e11;
        this.opts.closeAfterFinish && 0 === t11.length && this.requestCloseModal();
      }, this.handleCancelRestore = () => {
        this.uppy.emit("restore-canceled");
      }, Object.defineProperty(this, t9, { writable: true, value: () => {
        if (this.opts.disableThumbnailGenerator) return;
        let e11 = this.uppy.getFiles();
        if (1 === e11.length) {
          let t11 = this.uppy.getPlugin(`${this.id}:ThumbnailGenerator`);
          null == t11 || t11.setOptions({ thumbnailWidth: 600 });
          let i3 = { ...e11[0], preview: void 0 };
          t11.requestThumbnail(i3).then(() => {
            null == t11 || t11.setOptions({ thumbnailWidth: this.opts.thumbnailWidth });
          });
        }
      } }), Object.defineProperty(this, ie, { writable: true, value: (e11) => {
        let t11 = e11[0];
        this.canEditFile(t11) && this.openFileEditor(t11);
      } }), this.initEvents = () => {
        if (this.opts.trigger && !this.opts.inline) {
          let e11 = e8(this.opts.trigger);
          e11 ? e11.forEach((e12) => e12.addEventListener("click", this.openModal)) : this.uppy.log("Dashboard modal trigger not found. Make sure `trigger` is set in Dashboard options, unless you are planning to call `dashboard.openModal()` method yourself", "warning");
        }
        this.startListeningToResize(), document.addEventListener("paste", this.handlePasteOnBody), this.uppy.on("plugin-remove", this.removeTarget), this.uppy.on("file-added", this.hideAllPanels), this.uppy.on("dashboard:modal-closed", this.hideAllPanels), this.uppy.on("file-editor:complete", this.hideAllPanels), this.uppy.on("complete", this.handleComplete), this.uppy.on("files-added", t2(this, t9)[t9]), this.uppy.on("file-removed", t2(this, t9)[t9]), document.addEventListener("focus", this.recordIfFocusedOnUppyRecently, true), document.addEventListener("click", this.recordIfFocusedOnUppyRecently, true), this.opts.inline && this.el.addEventListener("keydown", this.handleKeyDownInInline), this.opts.autoOpenFileEditor && this.uppy.on("files-added", t2(this, ie)[ie]);
      }, this.removeEvents = () => {
        let e11 = e8(this.opts.trigger);
        !this.opts.inline && e11 && e11.forEach((e12) => e12.removeEventListener("click", this.openModal)), this.stopListeningToResize(), document.removeEventListener("paste", this.handlePasteOnBody), window.removeEventListener("popstate", this.handlePopState, false), this.uppy.off("plugin-remove", this.removeTarget), this.uppy.off("file-added", this.hideAllPanels), this.uppy.off("dashboard:modal-closed", this.hideAllPanels), this.uppy.off("file-editor:complete", this.hideAllPanels), this.uppy.off("complete", this.handleComplete), this.uppy.off("files-added", t2(this, t9)[t9]), this.uppy.off("file-removed", t2(this, t9)[t9]), document.removeEventListener("focus", this.recordIfFocusedOnUppyRecently), document.removeEventListener("click", this.recordIfFocusedOnUppyRecently), this.opts.inline && this.el.removeEventListener("keydown", this.handleKeyDownInInline), this.opts.autoOpenFileEditor && this.uppy.off("files-added", t2(this, ie)[ie]);
      }, this.superFocusOnEachUpdate = () => {
        let e11 = this.el.contains(document.activeElement), t11 = document.activeElement === document.body || null === document.activeElement, i3 = 0 === this.uppy.getState().info.length, r2 = !this.opts.inline;
        i3 && (r2 || e11 || t11 && this.ifFocusedOnUppyRecently) ? this.superFocus(this.el, this.getPluginState().activeOverlayType) : this.superFocus.cancel();
      }, this.afterUpdate = () => {
        this.opts.disabled && !this.dashboardIsDisabled ? this.disableInteractiveElements(true) : (!this.opts.disabled && this.dashboardIsDisabled && this.disableInteractiveElements(false), this.superFocusOnEachUpdate());
      }, this.saveFileCard = (e11, t11) => {
        this.uppy.setFileMeta(t11, e11), this.toggleFileCard(false, t11);
      }, Object.defineProperty(this, it, { writable: true, value: (e11) => {
        let t11 = this.uppy.getPlugin(e11.id);
        return { ...e11, icon: t11.icon || this.opts.defaultPickerIcon, render: t11.render };
      } }), Object.defineProperty(this, ii, { writable: true, value: (e11) => {
        let t11 = this.uppy.getPlugin(e11.id);
        return "function" != typeof t11.isSupported || t11.isSupported();
      } }), Object.defineProperty(this, ir, { writable: true, value: t3((e11) => e11.filter((e12) => "acquirer" === e12.type && t2(this, ii)[ii](e12)).map(t2(this, it)[it])) }), Object.defineProperty(this, is, { writable: true, value: t3((e11) => e11.filter((e12) => "progressindicator" === e12.type).map(t2(this, it)[it])) }), Object.defineProperty(this, io, { writable: true, value: t3((e11) => e11.filter((e12) => "editor" === e12.type).map(t2(this, it)[it])) }), this.render = (e11) => {
        var t11;
        let i3, s3, n2, o2, a2, u2, h2, p2, d2, c2 = this.getPluginState(), { files: f2, capabilities: m2, allowNewUpload: g2 } = e11, { newFiles: y2, uploadStartedFiles: b2, completeFiles: v2, erroredFiles: w2, inProgressFiles: _2, inProgressNotPausedFiles: k2, processingFiles: S2, isUploadStarted: P2, isAllComplete: O2, isAllErrored: C2, isAllPaused: E2 } = this.uppy.getObjectOfFilesPerState(), A2 = t2(this, ir)[ir](c2.targets), x2 = t2(this, is)[is](c2.targets), T2 = t2(this, io)[io](c2.targets);
        return i3 = "auto" === this.opts.theme ? m2.darkMode ? "dark" : "light" : this.opts.theme, 0 > ["files", "folders", "both"].indexOf(this.opts.fileManagerSelectionType) && (this.opts.fileManagerSelectionType = "files", console.warn(`Unsupported option for "fileManagerSelectionType". Using default of "${this.opts.fileManagerSelectionType}".`)), s3 = 0 === (t11 = { state: e11, isHidden: c2.isHidden, files: f2, newFiles: y2, uploadStartedFiles: b2, completeFiles: v2, erroredFiles: w2, inProgressFiles: _2, inProgressNotPausedFiles: k2, processingFiles: S2, isUploadStarted: P2, isAllComplete: O2, isAllErrored: C2, isAllPaused: E2, totalFileCount: Object.keys(f2).length, totalProgress: e11.totalProgress, allowNewUpload: g2, acquirers: A2, theme: i3, disabled: this.opts.disabled, disableLocalFiles: this.opts.disableLocalFiles, direction: this.opts.direction, activePickerPanel: c2.activePickerPanel, showFileEditor: c2.showFileEditor, saveFileEditor: this.saveFileEditor, disableInteractiveElements: this.disableInteractiveElements, animateOpenClose: this.opts.animateOpenClose, isClosing: c2.isClosing, progressindicators: x2, editors: T2, autoProceed: this.uppy.opts.autoProceed, id: this.id, closeModal: this.requestCloseModal, handleClickOutside: this.handleClickOutside, handleInputChange: this.handleInputChange, handlePaste: this.handlePaste, inline: this.opts.inline, showPanel: this.showPanel, hideAllPanels: this.hideAllPanels, i18n: this.i18n, i18nArray: this.i18nArray, uppy: this.uppy, note: this.opts.note, recoveredState: e11.recoveredState, metaFields: c2.metaFields, resumableUploads: m2.resumableUploads || false, individualCancellation: m2.individualCancellation, isMobileDevice: m2.isMobileDevice, fileCardFor: c2.fileCardFor, toggleFileCard: this.toggleFileCard, toggleAddFilesPanel: this.toggleAddFilesPanel, showAddFilesPanel: c2.showAddFilesPanel, saveFileCard: this.saveFileCard, openFileEditor: this.openFileEditor, canEditFile: this.canEditFile, width: this.opts.width, height: this.opts.height, showLinkToFileUploadResult: this.opts.showLinkToFileUploadResult, fileManagerSelectionType: this.opts.fileManagerSelectionType, proudlyDisplayPoweredByUppy: this.opts.proudlyDisplayPoweredByUppy, hideCancelButton: this.opts.hideCancelButton, hideRetryButton: this.opts.hideRetryButton, hidePauseResumeButton: this.opts.hidePauseResumeButton, showRemoveButtonAfterComplete: this.opts.showRemoveButtonAfterComplete, containerWidth: c2.containerWidth, containerHeight: c2.containerHeight, areInsidesReadyToBeVisible: c2.areInsidesReadyToBeVisible, isTargetDOMEl: this.isTargetDOMEl, parentElement: this.el, allowedFileTypes: this.uppy.opts.restrictions.allowedFileTypes, maxNumberOfFiles: this.uppy.opts.restrictions.maxNumberOfFiles, requiredMetaFields: this.uppy.opts.restrictions.requiredMetaFields, showSelectedFiles: this.opts.showSelectedFiles, showNativePhotoCameraButton: this.opts.showNativePhotoCameraButton, showNativeVideoCameraButton: this.opts.showNativeVideoCameraButton, nativeCameraFacingMode: this.opts.nativeCameraFacingMode, handleCancelRestore: this.handleCancelRestore, handleRequestThumbnail: this.handleRequestThumbnail, handleCancelThumbnail: this.handleCancelThumbnail, isDraggingOver: c2.isDraggingOver, handleDragOver: this.handleDragOver, handleDragLeave: this.handleDragLeave, handleDrop: this.handleDrop }).totalFileCount, n2 = 1 === t11.totalFileCount, o2 = t11.containerWidth > 576, a2 = (0, l.default)({ "uppy-Dashboard": true, "uppy-Dashboard--isDisabled": t11.disabled, "uppy-Dashboard--animateOpenClose": t11.animateOpenClose, "uppy-Dashboard--isClosing": t11.isClosing, "uppy-Dashboard--isDraggingOver": t11.isDraggingOver, "uppy-Dashboard--modal": !t11.inline, "uppy-size--md": t11.containerWidth > 576, "uppy-size--lg": t11.containerWidth > 700, "uppy-size--xl": t11.containerWidth > 900, "uppy-size--height-md": t11.containerHeight > 400, "uppy-Dashboard--isAddFilesPanelVisible": t11.showAddFilesPanel, "uppy-Dashboard--isInnerWrapVisible": t11.areInsidesReadyToBeVisible, "uppy-Dashboard--singleFile": n2 }), u2 = 1, t11.containerWidth > 900 ? u2 = 5 : t11.containerWidth > 700 ? u2 = 4 : t11.containerWidth > 576 && (u2 = 3), h2 = t11.showSelectedFiles && !s3, p2 = t11.recoveredState ? Object.keys(t11.recoveredState.files).length : null, d2 = t11.files ? Object.keys(t11.files).filter((e12) => t11.files[e12].isGhost).length : null, (0, r.h)("div", { className: a2, "data-uppy-theme": t11.theme, "data-uppy-num-acquirers": t11.acquirers.length, "data-uppy-drag-drop-supported": !t11.disableLocalFiles && tp(), "aria-hidden": t11.inline ? "false" : t11.isHidden, "aria-disabled": t11.disabled, "aria-label": t11.inline ? t11.i18n("dashboardTitle") : t11.i18n("dashboardWindowTitle"), onPaste: t11.handlePaste, onDragOver: t11.handleDragOver, onDragLeave: t11.handleDragLeave, onDrop: t11.handleDrop }, (0, r.h)("div", { "aria-hidden": "true", className: "uppy-Dashboard-overlay", tabIndex: -1, onClick: t11.handleClickOutside }), (0, r.h)("div", { className: "uppy-Dashboard-inner", "aria-modal": !t11.inline && "true", role: !t11.inline && "dialog", style: { width: t11.inline && t11.width ? t11.width : "", height: t11.inline && t11.height ? t11.height : "" } }, t11.inline ? null : (0, r.h)("button", { className: "uppy-u-reset uppy-Dashboard-close", type: "button", "aria-label": t11.i18n("closeModal"), title: t11.i18n("closeModal"), onClick: t11.closeModal }, (0, r.h)("span", { "aria-hidden": "true" }, "\xD7")), (0, r.h)("div", { className: "uppy-Dashboard-innerWrap" }, (0, r.h)("div", { className: "uppy-Dashboard-dropFilesHereHint" }, t11.i18n("dropHint")), h2 && (0, r.h)(tG, t11), p2 && (0, r.h)("div", { className: "uppy-Dashboard-serviceMsg" }, (0, r.h)("svg", { className: "uppy-Dashboard-serviceMsg-icon", "aria-hidden": "true", focusable: "false", width: "21", height: "16", viewBox: "0 0 24 19" }, (0, r.h)("g", { transform: "translate(0 -1)", fill: "none", fillRule: "evenodd" }, (0, r.h)("path", { d: "M12.857 1.43l10.234 17.056A1 1 0 0122.234 20H1.766a1 1 0 01-.857-1.514L11.143 1.429a1 1 0 011.714 0z", fill: "#FFD300" }), (0, r.h)("path", { fill: "#000", d: "M11 6h2l-.3 8h-1.4z" }), (0, r.h)("circle", { fill: "#000", cx: "12", cy: "17", r: "1" }))), (0, r.h)("strong", { className: "uppy-Dashboard-serviceMsg-title" }, t11.i18n("sessionRestored")), (0, r.h)("div", { className: "uppy-Dashboard-serviceMsg-text" }, d2 > 0 ? t11.i18n("recoveredXFiles", { smart_count: d2 }) : t11.i18n("recoveredAllFiles"))), h2 ? (0, r.h)(tL, t0({}, t11, { singleFile: n2, itemsPerRow: u2 })) : (0, r.h)(tM, t0({}, t11, { isSizeMD: o2 })), (0, r.h)(tZ, null, t11.showAddFilesPanel ? (0, r.h)(tz, t0({ key: "AddFiles" }, t11, { isSizeMD: o2 })) : null), (0, r.h)(tZ, null, t11.fileCardFor ? (0, r.h)(tY, t0({ key: "FileCard" }, t11)) : null), (0, r.h)(tZ, null, t11.activePickerPanel ? (0, r.h)(t$, t0({ key: "Picker" }, t11)) : null), (0, r.h)(tZ, null, t11.showFileEditor ? (0, r.h)(tH, t0({ key: "Editor" }, t11)) : null), (0, r.h)("div", { className: "uppy-Dashboard-progressindicators" }, t11.progressindicators.map((e12) => t11.uppy.getPlugin(e12.id).render(t11.state))))));
      }, this.discoverProviderPlugins = () => {
        this.uppy.iteratePlugins((e11) => {
          e11 && !e11.target && e11.opts && e11.opts.target === this.constructor && this.addTarget(e11);
        });
      }, this.install = () => {
        this.setPluginState({ isHidden: true, fileCardFor: null, activeOverlayType: null, showAddFilesPanel: false, activePickerPanel: false, showFileEditor: false, metaFields: this.opts.metaFields, targets: [], areInsidesReadyToBeVisible: false, isDraggingOver: false });
        let { inline: e11, closeAfterFinish: t11 } = this.opts;
        if (e11 && t11) throw Error("[Dashboard] `closeAfterFinish: true` cannot be used on an inline Dashboard, because an inline Dashboard cannot be closed at all. Either set `inline: false`, or disable the `closeAfterFinish` option.");
        let { allowMultipleUploads: i3, allowMultipleUploadBatches: r2 } = this.uppy.opts;
        (i3 || r2) && t11 && this.uppy.log("[Dashboard] When using `closeAfterFinish`, we recommended setting the `allowMultipleUploadBatches` option to `false` in the Uppy constructor. See https://uppy.io/docs/uppy/#allowMultipleUploads-true", "warning");
        let { target: s3 } = this.opts;
        s3 && this.mount(s3, this), (this.opts.plugins || []).forEach((e12) => {
          let t12 = this.uppy.getPlugin(e12);
          t12 && t12.mount(this, t12);
        }), this.opts.disableStatusBar || this.uppy.use(R, { id: `${this.id}:StatusBar`, target: this, hideUploadButton: this.opts.hideUploadButton, hideRetryButton: this.opts.hideRetryButton, hidePauseResumeButton: this.opts.hidePauseResumeButton, hideCancelButton: this.opts.hideCancelButton, showProgressDetails: this.opts.showProgressDetails, hideAfterFinish: this.opts.hideProgressAfterFinish, locale: this.opts.locale, doneButtonHandler: this.opts.doneButtonHandler }), this.opts.disableInformer || this.uppy.use(B, { id: `${this.id}:Informer`, target: this }), this.opts.disableThumbnailGenerator || this.uppy.use(e3, { id: `${this.id}:ThumbnailGenerator`, thumbnailWidth: this.opts.thumbnailWidth, thumbnailHeight: this.opts.thumbnailHeight, thumbnailType: this.opts.thumbnailType, waitForThumbnailsBeforeUpload: this.opts.waitForThumbnailsBeforeUpload, lazy: !this.opts.waitForThumbnailsBeforeUpload }), this.darkModeMediaQuery = "u" > typeof window && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
        let n2 = !!this.darkModeMediaQuery && this.darkModeMediaQuery.matches;
        this.uppy.log(`[Dashboard] Dark mode is ${n2 ? "on" : "off"}`), this.setDarkModeCapability(n2), "auto" === this.opts.theme && this.darkModeMediaQuery.addListener(this.handleSystemDarkModeChange), this.discoverProviderPlugins(), this.initEvents();
      }, this.uninstall = () => {
        if (!this.opts.disableInformer) {
          let e11 = this.uppy.getPlugin(`${this.id}:Informer`);
          e11 && this.uppy.removePlugin(e11);
        }
        if (!this.opts.disableStatusBar) {
          let e11 = this.uppy.getPlugin(`${this.id}:StatusBar`);
          e11 && this.uppy.removePlugin(e11);
        }
        if (!this.opts.disableThumbnailGenerator) {
          let e11 = this.uppy.getPlugin(`${this.id}:ThumbnailGenerator`);
          e11 && this.uppy.removePlugin(e11);
        }
        (this.opts.plugins || []).forEach((e11) => {
          let t11 = this.uppy.getPlugin(e11);
          t11 && t11.unmount();
        }), "auto" === this.opts.theme && this.darkModeMediaQuery.removeListener(this.handleSystemDarkModeChange), this.unmount(), this.removeEvents();
      }, this.id = this.opts.id || "Dashboard", this.title = "Dashboard", this.type = "orchestrator", this.modalName = `uppy-Dashboard-${ti()}`, this.defaultLocale = t1, this.opts = { target: "body", metaFields: [], trigger: null, inline: false, width: 750, height: 550, thumbnailWidth: 280, thumbnailType: "image/jpeg", waitForThumbnailsBeforeUpload: false, defaultPickerIcon: t8, showLinkToFileUploadResult: false, showProgressDetails: false, hideUploadButton: false, hideCancelButton: false, hideRetryButton: false, hidePauseResumeButton: false, hideProgressAfterFinish: false, doneButtonHandler: () => {
        this.uppy.cancelAll(), this.requestCloseModal();
      }, note: null, closeModalOnClickOutside: false, closeAfterFinish: false, disableStatusBar: false, disableInformer: false, disableThumbnailGenerator: false, disablePageScrollWhenModalOpen: true, animateOpenClose: true, fileManagerSelectionType: "files", proudlyDisplayPoweredByUppy: true, onRequestCloseModal: () => this.closeModal(), showSelectedFiles: true, showRemoveButtonAfterComplete: false, browserBackButtonClose: false, showNativePhotoCameraButton: false, showNativeVideoCameraButton: false, theme: "light", autoOpenFileEditor: false, disabled: false, disableLocalFiles: false, ...t10 }, this.i18nInit(), this.superFocus = (s2 = false, (0, th.default)((e11, t11) => {
        let i3 = ta(e11, t11), r2 = i3.contains(document.activeElement);
        if (r2 && s2) return;
        let n2 = i3.querySelector("[data-uppy-super-focusable]");
        if (!r2 || n2) if (n2) n2.focus({ preventScroll: true }), s2 = true;
        else {
          let e12 = i3.querySelector(to);
          null == e12 || e12.focus({ preventScroll: true }), s2 = false;
        }
      }, 260)), this.ifFocusedOnUppyRecently = false, this.makeDashboardInsidesVisibleAnywayTimeout = null, this.removeDragOverClassTimeout = null;
    }
  }
  ia.VERSION = "3.2.2";
  var il = e.i(691567), iu = e.i(677457), iu = iu;
  let ih = il.default.instanceOf(iu.f), ip = il.default.arrayOf(il.default.string), id = il.default.shape({ strings: il.default.object, pluralize: il.default.func }), ic = il.default.shape({ id: il.default.string.isRequired, name: il.default.string.isRequired, placeholder: il.default.string }), im = il.default.oneOfType([il.default.arrayOf(ic), il.default.func]), ig = il.default.oneOfType([il.default.string, il.default.number]), iy = { uppy: ih, inline: il.default.bool, plugins: ip, width: ig, height: ig, showProgressDetails: il.default.bool, hideUploadButton: il.default.bool, hideProgressAfterFinish: il.default.bool, note: il.default.string, metaFields: im, proudlyDisplayPoweredByUppy: il.default.bool, disableStatusBar: il.default.bool, disableInformer: il.default.bool, disableThumbnailGenerator: il.default.bool, thumbnailWidth: il.default.number, locale: id }, ib = ["defaultChecked", "defaultValue", "suppressContentEditableWarning", "suppressHydrationWarning", "dangerouslySetInnerHTML", "accessKey", "className", "contentEditable", "contextMenu", "dir", "draggable", "hidden", "id", "lang", "placeholder", "slot", "spellCheck", "style", "tabIndex", "title", "translate", "radioGroup", "role", "about", "datatype", "inlist", "prefix", "property", "resource", "typeof", "vocab", "autoCapitalize", "autoCorrect", "autoSave", "color", "itemProp", "itemScope", "itemType", "itemID", "itemRef", "results", "security", "unselectable", "inputMode", "is", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"], iv = /^(aria-|data-)/, iw = (e10) => Object.fromEntries(Object.entries(e10).filter((e11) => {
    let [t10] = e11;
    return iv.test(t10) || ib.includes(t10);
  }));
  function i_(e10, t10) {
    return Object.keys(e10).some((i2) => !Object.hasOwn(e10, i2) && e10[i2] !== t10[i2]);
  }
  class ik extends i.Component {
    componentDidMount() {
      this.installPlugin();
    }
    componentDidUpdate(e10) {
      if (e10.uppy !== this.props.uppy) this.uninstallPlugin(e10), this.installPlugin();
      else if (i_(this.props, e10)) {
        let e11 = { ...this.props, target: this.container };
        delete e11.uppy, this.plugin.setOptions(e11);
      }
    }
    componentWillUnmount() {
      this.uninstallPlugin();
    }
    installPlugin() {
      let { uppy: e10 } = this.props, t10 = { id: "react:Dashboard", ...this.props, target: this.container };
      delete t10.uppy, e10.use(ia, t10), this.plugin = e10.getPlugin(t10.id);
    }
    uninstallPlugin(e10) {
      void 0 === e10 && (e10 = this.props);
      let { uppy: t10 } = e10;
      t10.removePlugin(this.plugin);
    }
    render() {
      return (0, i.createElement)("div", { className: "uppy-Container", ref: (e10) => {
        this.container = e10;
      }, ...iw(this.props) });
    }
  }
  ik.propTypes = iy, ik.defaultProps = { inline: true };
  var iS = i;
  class iP extends iS.Component {
    componentDidMount() {
      this.installPlugin();
    }
    componentDidUpdate(e10) {
      let { uppy: t10, open: i2, onRequestClose: r2 } = this.props;
      if (e10.uppy !== t10) this.uninstallPlugin(e10), this.installPlugin();
      else if (i_(this.props, e10)) {
        let e11 = { ...this.props, onRequestCloseModal: r2 };
        delete e11.uppy, this.plugin.setOptions(e11);
      }
      e10.open && !i2 ? this.plugin.closeModal() : !e10.open && i2 && this.plugin.openModal();
    }
    componentWillUnmount() {
      this.uninstallPlugin();
    }
    installPlugin() {
      let { uppy: e10, target: t10, open: i2, onRequestClose: r2, closeModalOnClickOutside: s2, disablePageScrollWhenModalOpen: n2, inline: o2, plugins: a2, width: l2, height: u2, showProgressDetails: h2, note: p2, metaFields: d2, proudlyDisplayPoweredByUppy: c2, autoOpenFileEditor: f2, animateOpenClose: m2, browserBackButtonClose: g2, closeAfterFinish: y2, disableStatusBar: b2, disableInformer: v2, disableThumbnailGenerator: w2, disableLocalFiles: _2, disabled: k2, hideCancelButton: S2, hidePauseResumeButton: P2, hideProgressAfterFinish: O2, hideRetryButton: C2, hideUploadButton: E2, showLinkToFileUploadResult: A2, showRemoveButtonAfterComplete: x2, showSelectedFiles: T2, waitForThumbnailsBeforeUpload: F2, fileManagerSelectionType: R2, theme: U2, thumbnailType: D2, thumbnailWidth: N2, locale: I2 } = this.props, j2 = { id: "react:DashboardModal", target: t10, closeModalOnClickOutside: s2, disablePageScrollWhenModalOpen: n2, inline: o2, plugins: a2, width: l2, height: u2, showProgressDetails: h2, note: p2, metaFields: d2, proudlyDisplayPoweredByUppy: c2, autoOpenFileEditor: f2, animateOpenClose: m2, browserBackButtonClose: g2, closeAfterFinish: y2, disableStatusBar: b2, disableInformer: v2, disableThumbnailGenerator: w2, disableLocalFiles: _2, disabled: k2, hideCancelButton: S2, hidePauseResumeButton: P2, hideProgressAfterFinish: O2, hideRetryButton: C2, hideUploadButton: E2, showLinkToFileUploadResult: A2, showRemoveButtonAfterComplete: x2, showSelectedFiles: T2, waitForThumbnailsBeforeUpload: F2, fileManagerSelectionType: R2, theme: U2, thumbnailType: D2, thumbnailWidth: N2, locale: I2, onRequestCloseModal: r2 };
      j2.target || (j2.target = this.container), delete j2.uppy, e10.use(ia, j2), this.plugin = e10.getPlugin(j2.id), i2 && this.plugin.openModal();
    }
    uninstallPlugin(e10) {
      void 0 === e10 && (e10 = this.props);
      let { uppy: t10 } = e10;
      t10.removePlugin(this.plugin);
    }
    render() {
      return (0, iS.createElement)("div", { className: "uppy-Container", ref: (e10) => {
        this.container = e10;
      }, ...iw(this.props) });
    }
  }
  iP.propTypes = { uppy: ih.isRequired, target: "u" > typeof window ? il.default.instanceOf(window.HTMLElement) : il.default.any, open: il.default.bool, onRequestClose: il.default.func, closeModalOnClickOutside: il.default.bool, disablePageScrollWhenModalOpen: il.default.bool, inline: il.default.bool, plugins: ip, width: ig, height: ig, showProgressDetails: il.default.bool, note: il.default.string, metaFields: im, proudlyDisplayPoweredByUppy: il.default.bool, autoOpenFileEditor: il.default.bool, animateOpenClose: il.default.bool, browserBackButtonClose: il.default.bool, closeAfterFinish: il.default.bool, disableStatusBar: il.default.bool, disableInformer: il.default.bool, disableThumbnailGenerator: il.default.bool, disableLocalFiles: il.default.bool, disabled: il.default.bool, hideCancelButton: il.default.bool, hidePauseResumeButton: il.default.bool, hideProgressAfterFinish: il.default.bool, hideRetryButton: il.default.bool, hideUploadButton: il.default.bool, showLinkToFileUploadResult: il.default.bool, showRemoveButtonAfterComplete: il.default.bool, showSelectedFiles: il.default.bool, waitForThumbnailsBeforeUpload: il.default.bool, fileManagerSelectionType: il.default.string, theme: il.default.string, thumbnailType: il.default.string, thumbnailWidth: il.default.number, locale: id }, iP.defaultProps = { metaFields: [], plugins: [], inline: false, width: 750, height: 550, thumbnailWidth: 280, thumbnailType: "image/jpeg", waitForThumbnailsBeforeUpload: false, showLinkToFileUploadResult: false, showProgressDetails: false, hideUploadButton: false, hideCancelButton: false, hideRetryButton: false, hidePauseResumeButton: false, hideProgressAfterFinish: false, note: null, closeModalOnClickOutside: false, closeAfterFinish: false, disableStatusBar: false, disableInformer: false, disableThumbnailGenerator: false, disablePageScrollWhenModalOpen: true, animateOpenClose: true, fileManagerSelectionType: "files", proudlyDisplayPoweredByUppy: true, showSelectedFiles: true, showRemoveButtonAfterComplete: false, browserBackButtonClose: false, theme: "light", autoOpenFileEditor: false, disabled: false, disableLocalFiles: false, open: void 0, target: void 0, locale: null, onRequestClose: void 0 };
  var iO = i, iC = s;
  let iE = { strings: { dropHereOr: "Drop here or %{browse}", browse: "browse" } };
  class iA extends iC.f {
    constructor(e10, t10) {
      super(e10, t10), this.handleDrop = async (e11) => {
        var t11, i2;
        e11.preventDefault(), e11.stopPropagation(), clearTimeout(this.removeDragOverClassTimeout), this.setPluginState({ isDraggingOver: false });
        let r2 = (e12) => {
          this.uppy.log(e12, "error");
        }, s2 = await tt(e11.dataTransfer, { logDropError: r2 });
        s2.length > 0 && (this.uppy.log("[DragDrop] Files dropped"), this.addFiles(s2)), null == (t11 = (i2 = this.opts).onDrop) || t11.call(i2, e11);
      }, this.type = "acquirer", this.id = this.opts.id || "DragDrop", this.title = "Drag & Drop", this.defaultLocale = iE, this.opts = { target: null, inputName: "files[]", width: "100%", height: "100%", note: null, ...t10 }, this.i18nInit(), this.isDragDropSupported = tp(), this.removeDragOverClassTimeout = null, this.onInputChange = this.onInputChange.bind(this), this.handleDragOver = this.handleDragOver.bind(this), this.handleDragLeave = this.handleDragLeave.bind(this), this.handleDrop = this.handleDrop.bind(this), this.addFiles = this.addFiles.bind(this), this.render = this.render.bind(this);
    }
    addFiles(e10) {
      let t10 = e10.map((e11) => ({ source: this.id, name: e11.name, type: e11.type, data: e11, meta: { relativePath: e11.relativePath || null } }));
      try {
        this.uppy.addFiles(t10);
      } catch (e11) {
        this.uppy.log(e11);
      }
    }
    onInputChange(e10) {
      let t10 = (0, e7.f)(e10.target.files);
      t10.length > 0 && (this.uppy.log("[DragDrop] Files selected through input"), this.addFiles(t10)), e10.target.value = null;
    }
    handleDragOver(e10) {
      var t10, i2;
      e10.preventDefault(), e10.stopPropagation();
      let { types: r2 } = e10.dataTransfer, s2 = r2.some((e11) => "Files" === e11), { allowNewUpload: n2 } = this.uppy.getState();
      if (!s2 || !n2) {
        e10.dataTransfer.dropEffect = "none", clearTimeout(this.removeDragOverClassTimeout);
        return;
      }
      e10.dataTransfer.dropEffect = "copy", clearTimeout(this.removeDragOverClassTimeout), this.setPluginState({ isDraggingOver: true }), null == (t10 = (i2 = this.opts).onDragOver) || t10.call(i2, e10);
    }
    handleDragLeave(e10) {
      var t10, i2;
      e10.preventDefault(), e10.stopPropagation(), clearTimeout(this.removeDragOverClassTimeout), this.removeDragOverClassTimeout = setTimeout(() => {
        this.setPluginState({ isDraggingOver: false });
      }, 50), null == (t10 = (i2 = this.opts).onDragLeave) || t10.call(i2, e10);
    }
    renderHiddenFileInput() {
      let { restrictions: e10 } = this.uppy.opts;
      return (0, r.h)("input", { className: "uppy-DragDrop-input", type: "file", hidden: true, ref: (e11) => {
        this.fileInputRef = e11;
      }, name: this.opts.inputName, multiple: 1 !== e10.maxNumberOfFiles, accept: e10.allowedFileTypes, onChange: this.onInputChange });
    }
    static renderArrowSvg() {
      return (0, r.h)("svg", { "aria-hidden": "true", focusable: "false", className: "uppy-c-icon uppy-DragDrop-arrow", width: "16", height: "16", viewBox: "0 0 16 16" }, (0, r.h)("path", { d: "M11 10V0H5v10H2l6 6 6-6h-3zm0 0", fillRule: "evenodd" }));
    }
    renderLabel() {
      return (0, r.h)("div", { className: "uppy-DragDrop-label" }, this.i18nArray("dropHereOr", { browse: (0, r.h)("span", { className: "uppy-DragDrop-browse" }, this.i18n("browse")) }));
    }
    renderNote() {
      return (0, r.h)("span", { className: "uppy-DragDrop-note" }, this.opts.note);
    }
    render() {
      let e10 = `uppy-u-reset
      uppy-DragDrop-container
      ${this.isDragDropSupported ? "uppy-DragDrop--isDragDropSupported" : ""}
      ${this.getPluginState().isDraggingOver ? "uppy-DragDrop--isDraggingOver" : ""}
    `, t10 = { width: this.opts.width, height: this.opts.height };
      return (0, r.h)("button", { type: "button", className: e10, style: t10, onClick: () => this.fileInputRef.click(), onDragOver: this.handleDragOver, onDragLeave: this.handleDragLeave, onDrop: this.handleDrop }, this.renderHiddenFileInput(), (0, r.h)("div", { className: "uppy-DragDrop-inner" }, iA.renderArrowSvg(), this.renderLabel(), this.renderNote()));
    }
    install() {
      let { target: e10 } = this.opts;
      this.setPluginState({ isDraggingOver: false }), e10 && this.mount(e10, this);
    }
    uninstall() {
      this.unmount();
    }
  }
  iA.VERSION = "3.0.1";
  class ix extends iO.Component {
    componentDidMount() {
      this.installPlugin();
    }
    componentDidUpdate(e10) {
      if (e10.uppy !== this.props.uppy) this.uninstallPlugin(e10), this.installPlugin();
      else if (i_(this.props, e10)) {
        let e11 = { ...this.props, target: this.container };
        delete e11.uppy, this.plugin.setOptions(e11);
      }
    }
    componentWillUnmount() {
      this.uninstallPlugin();
    }
    installPlugin() {
      let { uppy: e10, locale: t10, inputName: i2, width: r2, height: s2, note: n2 } = this.props, o2 = { id: "react:DragDrop", locale: t10, inputName: i2, width: r2, height: s2, note: n2, target: this.container };
      delete o2.uppy, e10.use(iA, o2), this.plugin = e10.getPlugin(o2.id);
    }
    uninstallPlugin(e10) {
      void 0 === e10 && (e10 = this.props);
      let { uppy: t10 } = e10;
      t10.removePlugin(this.plugin);
    }
    render() {
      return (0, iO.createElement)("div", { className: "uppy-Container", ref: (e10) => {
        this.container = e10;
      }, ...iw(this.props) });
    }
  }
  ix.propTypes = { uppy: ih.isRequired, locale: id, inputName: il.default.string, width: il.default.string, height: il.default.string, note: il.default.string }, ix.defaultProps = { locale: null, inputName: "files[]", width: "100%", height: "100%", note: null };
  var iT = i, iF = s;
  class iR extends iF.f {
    constructor(e10, t10) {
      super(e10, t10), this.id = this.opts.id || "ProgressBar", this.title = "Progress Bar", this.type = "progressindicator", this.opts = { target: "body", fixed: false, hideAfterFinish: true, ...t10 }, this.render = this.render.bind(this);
    }
    render(e10) {
      let t10 = e10.totalProgress || 0, i2 = (0 === t10 || 100 === t10) && this.opts.hideAfterFinish;
      return (0, r.h)("div", { className: "uppy uppy-ProgressBar", style: { position: this.opts.fixed ? "fixed" : "initial" }, "aria-hidden": i2 }, (0, r.h)("div", { className: "uppy-ProgressBar-inner", style: { width: `${t10}%` } }), (0, r.h)("div", { className: "uppy-ProgressBar-percentage" }, t10));
    }
    install() {
      let { target: e10 } = this.opts;
      e10 && this.mount(e10, this);
    }
    uninstall() {
      this.unmount();
    }
  }
  iR.VERSION = "3.0.1";
  class iU extends iT.Component {
    componentDidMount() {
      this.installPlugin();
    }
    componentDidUpdate(e10) {
      if (e10.uppy !== this.props.uppy) this.uninstallPlugin(e10), this.installPlugin();
      else if (i_(this.props, e10)) {
        let e11 = { ...this.props, target: this.container };
        delete e11.uppy, this.plugin.setOptions(e11);
      }
    }
    componentWillUnmount() {
      this.uninstallPlugin();
    }
    installPlugin() {
      let { uppy: e10, fixed: t10, hideAfterFinish: i2 } = this.props, r2 = { id: "react:ProgressBar", fixed: t10, hideAfterFinish: i2, target: this.container };
      delete r2.uppy, e10.use(iR, r2), this.plugin = e10.getPlugin(r2.id);
    }
    uninstallPlugin(e10) {
      void 0 === e10 && (e10 = this.props);
      let { uppy: t10 } = e10;
      t10.removePlugin(this.plugin);
    }
    render() {
      return (0, iT.createElement)("div", { className: "uppy-Container", ref: (e10) => {
        this.container = e10;
      }, ...iw(this.props) });
    }
  }
  iU.propTypes = { uppy: ih.isRequired, fixed: il.default.bool, hideAfterFinish: il.default.bool }, iU.defaultProps = { fixed: false, hideAfterFinish: true };
  var iD = i;
  class iN extends iD.Component {
    componentDidMount() {
      this.installPlugin();
    }
    componentDidUpdate(e10) {
      if (e10.uppy !== this.props.uppy) this.uninstallPlugin(e10), this.installPlugin();
      else if (i_(this.props, e10)) {
        let e11 = { ...this.props, target: this.container };
        delete e11.uppy, this.plugin.setOptions(e11);
      }
    }
    componentWillUnmount() {
      this.uninstallPlugin();
    }
    installPlugin() {
      let { uppy: e10, hideUploadButton: t10, hideRetryButton: i2, hidePauseResumeButton: r2, hideCancelButton: s2, showProgressDetails: n2, hideAfterFinish: o2, doneButtonHandler: a2 } = this.props, l2 = { id: "react:StatusBar", hideUploadButton: t10, hideRetryButton: i2, hidePauseResumeButton: r2, hideCancelButton: s2, showProgressDetails: n2, hideAfterFinish: o2, doneButtonHandler: a2, target: this.container };
      delete l2.uppy, e10.use(R, l2), this.plugin = e10.getPlugin(l2.id);
    }
    uninstallPlugin(e10) {
      void 0 === e10 && (e10 = this.props);
      let { uppy: t10 } = e10;
      t10.removePlugin(this.plugin);
    }
    render() {
      return (0, iD.createElement)("div", { className: "uppy-Container", ref: (e10) => {
        this.container = e10;
      }, ...iw(this.props) });
    }
  }
  iN.propTypes = { uppy: ih.isRequired, hideUploadButton: il.default.bool, hideRetryButton: il.default.bool, hidePauseResumeButton: il.default.bool, hideCancelButton: il.default.bool, showProgressDetails: il.default.bool, hideAfterFinish: il.default.bool, doneButtonHandler: il.default.func }, iN.defaultProps = { hideUploadButton: false, hideRetryButton: false, hidePauseResumeButton: false, hideCancelButton: false, showProgressDetails: false, hideAfterFinish: true, doneButtonHandler: null };
  var iI = i, ij = s;
  let iL = { strings: { chooseFiles: "Choose files" } };
  class iB extends ij.f {
    constructor(e10, t10) {
      super(e10, t10), this.id = this.opts.id || "FileInput", this.title = "File Input", this.type = "acquirer", this.defaultLocale = iL, this.opts = { target: null, pretty: true, inputName: "files[]", ...t10 }, this.i18nInit(), this.render = this.render.bind(this), this.handleInputChange = this.handleInputChange.bind(this), this.handleClick = this.handleClick.bind(this);
    }
    addFiles(e10) {
      let t10 = e10.map((e11) => ({ source: this.id, name: e11.name, type: e11.type, data: e11 }));
      try {
        this.uppy.addFiles(t10);
      } catch (e11) {
        this.uppy.log(e11);
      }
    }
    handleInputChange(e10) {
      this.uppy.log("[FileInput] Something selected through input...");
      let t10 = (0, e7.f)(e10.target.files);
      this.addFiles(t10), e10.target.value = null;
    }
    handleClick() {
      this.input.click();
    }
    render() {
      let { restrictions: e10 } = this.uppy.opts, t10 = e10.allowedFileTypes ? e10.allowedFileTypes.join(",") : null;
      return (0, r.h)("div", { className: "uppy-FileInput-container" }, (0, r.h)("input", { className: "uppy-FileInput-input", style: this.opts.pretty && { width: "0.1px", height: "0.1px", opacity: 0, overflow: "hidden", position: "absolute", zIndex: -1 }, type: "file", name: this.opts.inputName, onChange: this.handleInputChange, multiple: 1 !== e10.maxNumberOfFiles, accept: t10, ref: (e11) => {
        this.input = e11;
      } }), this.opts.pretty && (0, r.h)("button", { className: "uppy-FileInput-btn", type: "button", onClick: this.handleClick }, this.i18n("chooseFiles")));
    }
    install() {
      let { target: e10 } = this.opts;
      e10 && this.mount(e10, this);
    }
    uninstall() {
      this.unmount();
    }
  }
  iB.VERSION = "3.0.1";
  class iM extends iI.Component {
    componentDidMount() {
      this.installPlugin();
    }
    componentDidUpdate(e10) {
      e10.uppy !== this.props.uppy && (this.uninstallPlugin(e10), this.installPlugin());
    }
    componentWillUnmount() {
      this.uninstallPlugin();
    }
    installPlugin() {
      let { uppy: e10, locale: t10, pretty: i2, inputName: r2 } = this.props, s2 = { id: "react:FileInput", locale: t10, pretty: i2, inputName: r2, target: this.container };
      delete s2.uppy, e10.use(iB, s2), this.plugin = e10.getPlugin(s2.id);
    }
    uninstallPlugin(e10) {
      void 0 === e10 && (e10 = this.props);
      let { uppy: t10 } = e10;
      t10.removePlugin(this.plugin);
    }
    render() {
      return (0, iI.createElement)("div", { className: "uppy-Container", ref: (e10) => {
        this.container = e10;
      } });
    }
  }
  iM.propTypes = { uppy: ih.isRequired, locale: id, pretty: il.default.bool, inputName: il.default.string }, iM.defaultProps = { locale: void 0, pretty: true, inputName: "files[]" };
  var iu = iu;
  e.s([], 767365), e.s(["f", 0, ix], 554712);
}, 272043, (e, t, i) => {
  !(function() {
    "use strict";
    var i2 = {}.hasOwnProperty;
    function r() {
      for (var e2 = [], t2 = 0; t2 < arguments.length; t2++) {
        var s = arguments[t2];
        if (s) {
          var n = typeof s;
          if ("string" === n || "number" === n) e2.push(s);
          else if (Array.isArray(s)) {
            if (s.length) {
              var o = r.apply(null, s);
              o && e2.push(o);
            }
          } else if ("object" === n) if (s.toString === Object.prototype.toString) for (var a in s) i2.call(s, a) && s[a] && e2.push(a);
          else e2.push(s.toString());
        }
      }
      return e2.join(" ");
    }
    if (t.exports) r.default = r, t.exports = r;
    else if ("function" == typeof define && "object" == typeof define.amd && define.amd) void 0 !== r && e.v(r);
    else window.classNames = r;
  })();
}, 314205, (e, t, i) => {
  function r(e2) {
    if (e2) {
      var t2 = e2;
      for (var i2 in r.prototype) t2[i2] = r.prototype[i2];
      return t2;
    }
  }
  t.exports = r, r.prototype.on = r.prototype.addEventListener = function(e2, t2) {
    return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e2] = this._callbacks["$" + e2] || []).push(t2), this;
  }, r.prototype.once = function(e2, t2) {
    function i2() {
      this.off(e2, i2), t2.apply(this, arguments);
    }
    return i2.fn = t2, this.on(e2, i2), this;
  }, r.prototype.off = r.prototype.removeListener = r.prototype.removeAllListeners = r.prototype.removeEventListener = function(e2, t2) {
    if (this._callbacks = this._callbacks || {}, 0 == arguments.length) return this._callbacks = {}, this;
    var i2, r2 = this._callbacks["$" + e2];
    if (!r2) return this;
    if (1 == arguments.length) return delete this._callbacks["$" + e2], this;
    for (var s = 0; s < r2.length; s++) if ((i2 = r2[s]) === t2 || i2.fn === t2) {
      r2.splice(s, 1);
      break;
    }
    return 0 === r2.length && delete this._callbacks["$" + e2], this;
  }, r.prototype.emit = function(e2) {
    this._callbacks = this._callbacks || {};
    for (var t2 = Array(arguments.length - 1), i2 = this._callbacks["$" + e2], r2 = 1; r2 < arguments.length; r2++) t2[r2 - 1] = arguments[r2];
    if (i2) {
      i2 = i2.slice(0);
      for (var r2 = 0, s = i2.length; r2 < s; ++r2) i2[r2].apply(this, t2);
    }
    return this;
  }, r.prototype.listeners = function(e2) {
    return this._callbacks = this._callbacks || {}, this._callbacks["$" + e2] || [];
  }, r.prototype.hasListeners = function(e2) {
    return !!this.listeners(e2).length;
  };
}, 660242, (e, t, i) => {
  t.exports = function(e2, t2) {
    if (e2 === t2) return true;
    for (var i2 in e2) if (!(i2 in t2)) return false;
    for (var i2 in t2) if (e2[i2] !== t2[i2]) return false;
    return true;
  };
}, 325016, (e, t, i) => {
  var r = /^\s+|\s+$/g, s = /^[-+]0x[0-9a-f]+$/i, n = /^0b[01]+$/i, o = /^0o[0-7]+$/i, a = parseInt, l = e.g && e.g.Object === Object && e.g, u = "object" == typeof self && self && self.Object === Object && self, h = l || u || Function("return this")(), p = Object.prototype.toString, d = Math.max, c = Math.min, f = function() {
    return h.Date.now();
  };
  function m(e2) {
    var t2 = typeof e2;
    return !!e2 && ("object" == t2 || "function" == t2);
  }
  function g(e2) {
    if ("number" == typeof e2) return e2;
    if ("symbol" == typeof (t2 = e2) || t2 && "object" == typeof t2 && "[object Symbol]" == p.call(t2)) return 0 / 0;
    if (m(e2)) {
      var t2, i2 = "function" == typeof e2.valueOf ? e2.valueOf() : e2;
      e2 = m(i2) ? i2 + "" : i2;
    }
    if ("string" != typeof e2) return 0 === e2 ? e2 : +e2;
    e2 = e2.replace(r, "");
    var l2 = n.test(e2);
    return l2 || o.test(e2) ? a(e2.slice(2), l2 ? 2 : 8) : s.test(e2) ? 0 / 0 : +e2;
  }
  t.exports = function(e2, t2, i2) {
    var r2, s2, n2, o2, a2, l2, u2 = 0, h2 = false, p2 = false, y = true;
    if ("function" != typeof e2) throw TypeError("Expected a function");
    function b(t3) {
      var i3 = r2, n3 = s2;
      return r2 = s2 = void 0, u2 = t3, o2 = e2.apply(n3, i3);
    }
    function v(e3) {
      var i3 = e3 - l2, r3 = e3 - u2;
      return void 0 === l2 || i3 >= t2 || i3 < 0 || p2 && r3 >= n2;
    }
    function w() {
      var e3, i3, r3, s3 = f();
      if (v(s3)) return _(s3);
      a2 = setTimeout(w, (e3 = s3 - l2, i3 = s3 - u2, r3 = t2 - e3, p2 ? c(r3, n2 - i3) : r3));
    }
    function _(e3) {
      return (a2 = void 0, y && r2) ? b(e3) : (r2 = s2 = void 0, o2);
    }
    function k() {
      var e3, i3 = f(), n3 = v(i3);
      if (r2 = arguments, s2 = this, l2 = i3, n3) {
        if (void 0 === a2) return u2 = e3 = l2, a2 = setTimeout(w, t2), h2 ? b(e3) : o2;
        if (p2) return a2 = setTimeout(w, t2), b(l2);
      }
      return void 0 === a2 && (a2 = setTimeout(w, t2)), o2;
    }
    return t2 = g(t2) || 0, m(i2) && (h2 = !!i2.leading, n2 = (p2 = "maxWait" in i2) ? d(g(i2.maxWait) || 0, t2) : n2, y = "trailing" in i2 ? !!i2.trailing : y), k.cancel = function() {
      void 0 !== a2 && clearTimeout(a2), u2 = 0, r2 = l2 = s2 = a2 = void 0;
    }, k.flush = function() {
      return void 0 === a2 ? o2 : _(f());
    }, k;
  };
}, 56018, (e, t, i) => {
  var r = "Expected a function", s = /^\s+|\s+$/g, n = /^[-+]0x[0-9a-f]+$/i, o = /^0b[01]+$/i, a = /^0o[0-7]+$/i, l = parseInt, u = e.g && e.g.Object === Object && e.g, h = "object" == typeof self && self && self.Object === Object && self, p = u || h || Function("return this")(), d = Object.prototype.toString, c = Math.max, f = Math.min, m = function() {
    return p.Date.now();
  };
  function g(e2) {
    var t2 = typeof e2;
    return !!e2 && ("object" == t2 || "function" == t2);
  }
  function y(e2) {
    if ("number" == typeof e2) return e2;
    if ("symbol" == typeof (t2 = e2) || t2 && "object" == typeof t2 && "[object Symbol]" == d.call(t2)) return 0 / 0;
    if (g(e2)) {
      var t2, i2 = "function" == typeof e2.valueOf ? e2.valueOf() : e2;
      e2 = g(i2) ? i2 + "" : i2;
    }
    if ("string" != typeof e2) return 0 === e2 ? e2 : +e2;
    e2 = e2.replace(s, "");
    var r2 = o.test(e2);
    return r2 || a.test(e2) ? l(e2.slice(2), r2 ? 2 : 8) : n.test(e2) ? 0 / 0 : +e2;
  }
  t.exports = function(e2, t2, i2) {
    var s2 = true, n2 = true;
    if ("function" != typeof e2) throw TypeError(r);
    return g(i2) && (s2 = "leading" in i2 ? !!i2.leading : s2, n2 = "trailing" in i2 ? !!i2.trailing : n2), (function(e3, t3, i3) {
      var s3, n3, o2, a2, l2, u2, h2 = 0, p2 = false, d2 = false, b = true;
      if ("function" != typeof e3) throw TypeError(r);
      function v(t4) {
        var i4 = s3, r2 = n3;
        return s3 = n3 = void 0, h2 = t4, a2 = e3.apply(r2, i4);
      }
      function w(e4) {
        var i4 = e4 - u2, r2 = e4 - h2;
        return void 0 === u2 || i4 >= t3 || i4 < 0 || d2 && r2 >= o2;
      }
      function _() {
        var e4, i4, r2, s4 = m();
        if (w(s4)) return k(s4);
        l2 = setTimeout(_, (e4 = s4 - u2, i4 = s4 - h2, r2 = t3 - e4, d2 ? f(r2, o2 - i4) : r2));
      }
      function k(e4) {
        return (l2 = void 0, b && s3) ? v(e4) : (s3 = n3 = void 0, a2);
      }
      function S() {
        var e4, i4 = m(), r2 = w(i4);
        if (s3 = arguments, n3 = this, u2 = i4, r2) {
          if (void 0 === l2) return h2 = e4 = u2, l2 = setTimeout(_, t3), p2 ? v(e4) : a2;
          if (d2) return l2 = setTimeout(_, t3), v(u2);
        }
        return void 0 === l2 && (l2 = setTimeout(_, t3)), a2;
      }
      return t3 = y(t3) || 0, g(i3) && (p2 = !!i3.leading, o2 = (d2 = "maxWait" in i3) ? c(y(i3.maxWait) || 0, t3) : o2, b = "trailing" in i3 ? !!i3.trailing : b), S.cancel = function() {
        void 0 !== l2 && clearTimeout(l2), h2 = 0, s3 = u2 = n3 = l2 = void 0;
      }, S.flush = function() {
        return void 0 === l2 ? a2 : k(m());
      }, S;
    })(e2, t2, { leading: s2, maxWait: t2, trailing: n2 });
  };
}, 665511, (e, t, i) => {
  var r = e.r(483722);
  t.exports = function(e2) {
    var t2 = e2.length;
    return t2 ? e2[r(0, t2 - 1)] : void 0;
  };
}, 954489, (e, t, i) => {
  var r = e.r(338402), s = e.r(640535);
  t.exports = function(e2) {
    return s(r(e2));
  };
}, 483722, (e, t, i) => {
  var r = Math.floor, s = Math.random;
  t.exports = function(e2, t2) {
    return e2 + r(s() * (t2 - e2 + 1));
  };
}, 561763, (e, t, i) => {
  var r = e.r(665511), s = e.r(636890);
  t.exports = function(e2) {
    return r(s(e2));
  };
}, 415707, (e, t, i) => {
  var r = e.r(640535), s = e.r(636890);
  t.exports = function(e2) {
    return r(s(e2));
  };
}, 428772, (e, t, i) => {
  var r = e.r(648346);
  t.exports = function(e2, t2) {
    return r(t2, function(t3) {
      return e2[t3];
    });
  };
}, 640535, (e, t, i) => {
  var r = e.r(483722);
  t.exports = function(e2, t2) {
    var i2 = -1, s = e2.length, n = s - 1;
    for (t2 = void 0 === t2 ? s : t2; ++i2 < t2; ) {
      var o = r(i2, n), a = e2[o];
      e2[o] = e2[i2], e2[i2] = a;
    }
    return e2.length = t2, e2;
  };
}, 501027, (e, t, i) => {
  var r = e.r(665511), s = e.r(561763), n = e.r(448684);
  t.exports = function(e2) {
    return (n(e2) ? r : s)(e2);
  };
}, 910656, (e, t, i) => {
  var r = e.r(954489), s = e.r(415707), n = e.r(448684);
  t.exports = function(e2) {
    return (n(e2) ? r : s)(e2);
  };
}, 636890, (e, t, i) => {
  var r = e.r(428772), s = e.r(622335);
  t.exports = function(e2) {
    return null == e2 ? [] : r(e2, s(e2));
  };
}, 566378, (e, t, i) => {
  var r = e.r(872270), s = /[\/\+\.]/;
  t.exports = function(e2, t2) {
    function i2(t3) {
      var i3 = r(t3, e2, s);
      return i3 && i3.length >= 2;
    }
    return t2 ? i2(t2.split(";")[0]) : i2;
  };
}, 102844, (e, t, i) => {
  t.exports = function() {
    var e2 = {}, t2 = e2._fns = {};
    return e2.emit = function(e3, i2, r, s, n, o, a) {
      var l = (function(e4) {
        for (var i3 = t2[e4] ? t2[e4] : [], r2 = e4.indexOf(":"), s2 = -1 === r2 ? [e4] : [e4.substring(0, r2), e4.substring(r2 + 1)], n2 = Object.keys(t2), o2 = 0, a2 = n2.length; o2 < a2; o2++) {
          var l2 = n2[o2];
          if ("*" === l2 && (i3 = i3.concat(t2[l2])), 2 === s2.length && s2[0] === l2) {
            i3 = i3.concat(t2[l2]);
            break;
          }
        }
        return i3;
      })(e3);
      l.length && (function(e4, t3, i3) {
        for (var r2 = 0, s2 = t3.length; r2 < s2 && t3[r2]; r2++) t3[r2].event = e4, t3[r2].apply(t3[r2], i3);
      })(e3, l, [i2, r, s, n, o, a]);
    }, e2.on = function(e3, i2) {
      t2[e3] || (t2[e3] = []), t2[e3].push(i2);
    }, e2.once = function(t3, i2) {
      this.on(t3, function r() {
        i2.apply(this, arguments), e2.off(t3, r);
      });
    }, e2.off = function(e3, t3) {
      var i2 = [];
      if (e3 && t3) for (var r = this._fns[e3], s = 0, n = r ? r.length : 0; s < n; s++) r[s] !== t3 && i2.push(r[s]);
      i2.length ? this._fns[e3] = i2 : delete this._fns[e3];
    }, e2;
  };
}, 72349, (e, t, i) => {
  "use strict";
  var r, s = Object.prototype.hasOwnProperty;
  function n(e2) {
    try {
      return decodeURIComponent(e2.replace(/\+/g, " "));
    } catch (e3) {
      return null;
    }
  }
  function o(e2) {
    try {
      return encodeURIComponent(e2);
    } catch (e3) {
      return null;
    }
  }
  i.stringify = function(e2, t2) {
    var i2, n2, a = [];
    for (n2 in "string" != typeof (t2 = t2 || "") && (t2 = "?"), e2) if (s.call(e2, n2)) {
      if (!(i2 = e2[n2]) && (null === i2 || i2 === r || isNaN(i2)) && (i2 = ""), n2 = o(n2), i2 = o(i2), null === n2 || null === i2) continue;
      a.push(n2 + "=" + i2);
    }
    return a.length ? t2 + a.join("&") : "";
  }, i.parse = function(e2) {
    for (var t2, i2 = /([^=?#&]+)=?([^&]*)/g, r2 = {}; t2 = i2.exec(e2); ) {
      var s2 = n(t2[1]), o2 = n(t2[2]);
      null === s2 || null === o2 || s2 in r2 || (r2[s2] = o2);
    }
    return r2;
  };
}, 941394, 928370, (e) => {
  "use strict";
  var t = e.i(191788);
  function i() {
    return (i = Object.assign || function(e2) {
      for (var t2 = 1; t2 < arguments.length; t2++) {
        var i2 = arguments[t2];
        for (var r2 in i2) Object.prototype.hasOwnProperty.call(i2, r2) && (e2[r2] = i2[r2]);
      }
      return e2;
    }).apply(this, arguments);
  }
  function r(e2, t2) {
    return (r = Object.setPrototypeOf || function(e3, t3) {
      return e3.__proto__ = t3, e3;
    })(e2, t2);
  }
  var s = (function(e2) {
    function s2() {
      return e2.apply(this, arguments) || this;
    }
    s2.prototype = Object.create(e2.prototype), s2.prototype.constructor = s2, r(s2, e2);
    var n2 = s2.prototype;
    return n2.getColumns = function() {
      var e3 = this.props, i2 = e3.children, r2 = e3.columnsCount, s3 = Array.from({ length: r2 }, function() {
        return [];
      });
      return t.default.Children.forEach(i2, function(e4, i3) {
        e4 && t.default.isValidElement(e4) && s3[i3 % r2].push(e4);
      }), s3;
    }, n2.renderColumns = function() {
      var e3 = this.props.gutter;
      return this.getColumns().map(function(i2, r2) {
        return t.default.createElement("div", { key: r2, style: { display: "flex", flexDirection: "column", justifyContent: "flex-start", alignContent: "stretch", flex: 1, width: 0, gap: e3 } }, i2.map(function(e4) {
          return e4;
        }));
      });
    }, n2.render = function() {
      var e3 = this.props, r2 = e3.gutter, s3 = e3.className, n3 = e3.style;
      return t.default.createElement("div", { style: i({ display: "flex", flexDirection: "row", justifyContent: "center", alignContent: "stretch", boxSizing: "border-box", width: "100%", gap: r2 }, n3), className: s3 }, this.renderColumns());
    }, s2;
  })(t.default.Component);
  s.propTypes = {}, s.defaultProps = { columnsCount: 3, gutter: "0", className: null, style: {} };
  var n = "u" > typeof window ? t.useLayoutEffect : t.useEffect, o = function() {
    var e2 = (0, t.useState)(false), i2 = e2[0], r2 = e2[1];
    return n(function() {
      r2(true);
    }, []), i2;
  }, a = function() {
    var e2 = o(), i2 = (0, t.useState)(0), r2 = i2[0], s2 = i2[1], a2 = (0, t.useCallback)(function() {
      e2 && s2(window.innerWidth);
    }, [e2]);
    return n(function() {
      if (e2) return window.addEventListener("resize", a2), a2(), function() {
        return window.removeEventListener("resize", a2);
      };
    }, [e2, a2]), r2;
  }, l = function(e2) {
    var i2 = e2.columnsCountBreakPoints, r2 = void 0 === i2 ? { 350: 1, 750: 2, 900: 3 } : i2, s2 = e2.children, n2 = e2.className, o2 = e2.style, l2 = a(), u = (0, t.useMemo)(function() {
      var e3 = Object.keys(r2).sort(function(e4, t3) {
        return e4 - t3;
      }), t2 = e3.length > 0 ? r2[e3[0]] : 1;
      return e3.forEach(function(e4) {
        e4 < l2 && (t2 = r2[e4]);
      }), t2;
    }, [l2, r2]);
    return t.default.createElement("div", { className: void 0 === n2 ? null : n2, style: void 0 === o2 ? null : o2 }, t.default.Children.map(s2, function(e3, i3) {
      return t.default.cloneElement(e3, { key: i3, columnsCount: u });
    }));
  };
  l.propTypes = {}, e.s(["f", 0, l], 928370), e.s(["f", 0, s], 941394);
}, 31578, (e, t, i) => {
  "use strict";
  t.exports = function(e2, t2) {
    if (t2 = t2.split(":")[0], !(e2 *= 1)) return false;
    switch (t2) {
      case "http":
      case "ws":
        return 80 !== e2;
      case "https":
      case "wss":
        return 443 !== e2;
      case "ftp":
        return 21 !== e2;
      case "gopher":
        return 70 !== e2;
      case "file":
        return false;
    }
    return 0 !== e2;
  };
}, 707095, (e, t, i) => {
  "use strict";
  var r = e.r(31578), s = e.r(72349), n = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/, o = /[\n\r\t]/g, a = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//, l = /:\d+$/, u = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i, h = /^[a-zA-Z]:/;
  function p(e2) {
    return (e2 || "").toString().replace(n, "");
  }
  var d = [["#", "hash"], ["?", "query"], function(e2, t2) {
    return m(t2.protocol) ? e2.replace(/\\/g, "/") : e2;
  }, ["/", "pathname"], ["@", "auth", 1], [0 / 0, "host", void 0, 1, 1], [/:(\d*)$/, "port", void 0, 1], [0 / 0, "hostname", void 0, 1, 1]], c = { hash: 1, query: 1 };
  function f(t2) {
    var i2, r2, s2 = (i2 = "u" > typeof window ? window : e.g).location || {}, n2 = {}, o2 = typeof (t2 = t2 || s2);
    if ("blob:" === t2.protocol) n2 = new y(unescape(t2.pathname), {});
    else if ("string" === o2) for (r2 in n2 = new y(t2, {}), c) delete n2[r2];
    else if ("object" === o2) {
      for (r2 in t2) r2 in c || (n2[r2] = t2[r2]);
      void 0 === n2.slashes && (n2.slashes = a.test(t2.href));
    }
    return n2;
  }
  function m(e2) {
    return "file:" === e2 || "ftp:" === e2 || "http:" === e2 || "https:" === e2 || "ws:" === e2 || "wss:" === e2;
  }
  function g(e2, t2) {
    e2 = (e2 = p(e2)).replace(o, ""), t2 = t2 || {};
    var i2, r2 = u.exec(e2), s2 = r2[1] ? r2[1].toLowerCase() : "", n2 = !!r2[2], a2 = !!r2[3], l2 = 0;
    return n2 ? a2 ? (i2 = r2[2] + r2[3] + r2[4], l2 = r2[2].length + r2[3].length) : (i2 = r2[2] + r2[4], l2 = r2[2].length) : a2 ? (i2 = r2[3] + r2[4], l2 = r2[3].length) : i2 = r2[4], "file:" === s2 ? l2 >= 2 && (i2 = i2.slice(2)) : m(s2) ? i2 = r2[4] : s2 ? n2 && (i2 = i2.slice(2)) : l2 >= 2 && m(t2.protocol) && (i2 = r2[4]), { protocol: s2, slashes: n2 || m(s2), slashesCount: l2, rest: i2 };
  }
  function y(e2, t2, i2) {
    if (e2 = (e2 = p(e2)).replace(o, ""), !(this instanceof y)) return new y(e2, t2, i2);
    var n2, a2, l2, u2, c2, b, v = d.slice(), w = typeof t2, _ = 0;
    for ("object" !== w && "string" !== w && (i2 = t2, t2 = null), i2 && "function" != typeof i2 && (i2 = s.parse), n2 = !(a2 = g(e2 || "", t2 = f(t2))).protocol && !a2.slashes, this.slashes = a2.slashes || n2 && t2.slashes, this.protocol = a2.protocol || t2.protocol || "", e2 = a2.rest, ("file:" === a2.protocol && (2 !== a2.slashesCount || h.test(e2)) || !a2.slashes && (a2.protocol || a2.slashesCount < 2 || !m(this.protocol))) && (v[3] = [/(.*)/, "pathname"]); _ < v.length; _++) {
      if ("function" == typeof (u2 = v[_])) {
        e2 = u2(e2, this);
        continue;
      }
      l2 = u2[0], b = u2[1], l2 != l2 ? this[b] = e2 : "string" == typeof l2 ? ~(c2 = "@" === l2 ? e2.lastIndexOf(l2) : e2.indexOf(l2)) && ("number" == typeof u2[2] ? (this[b] = e2.slice(0, c2), e2 = e2.slice(c2 + u2[2])) : (this[b] = e2.slice(c2), e2 = e2.slice(0, c2))) : (c2 = l2.exec(e2)) && (this[b] = c2[1], e2 = e2.slice(0, c2.index)), this[b] = this[b] || n2 && u2[3] && t2[b] || "", u2[4] && (this[b] = this[b].toLowerCase());
    }
    i2 && (this.query = i2(this.query)), n2 && t2.slashes && "/" !== this.pathname.charAt(0) && ("" !== this.pathname || "" !== t2.pathname) && (this.pathname = (function(e3, t3) {
      if ("" === e3) return t3;
      for (var i3 = (t3 || "/").split("/").slice(0, -1).concat(e3.split("/")), r2 = i3.length, s2 = i3[r2 - 1], n3 = false, o2 = 0; r2--; ) "." === i3[r2] ? i3.splice(r2, 1) : ".." === i3[r2] ? (i3.splice(r2, 1), o2++) : o2 && (0 === r2 && (n3 = true), i3.splice(r2, 1), o2--);
      return n3 && i3.unshift(""), ("." === s2 || ".." === s2) && i3.push(""), i3.join("/");
    })(this.pathname, t2.pathname)), "/" !== this.pathname.charAt(0) && m(this.protocol) && (this.pathname = "/" + this.pathname), r(this.port, this.protocol) || (this.host = this.hostname, this.port = ""), this.username = this.password = "", this.auth && (~(c2 = this.auth.indexOf(":")) ? (this.username = this.auth.slice(0, c2), this.username = encodeURIComponent(decodeURIComponent(this.username)), this.password = this.auth.slice(c2 + 1), this.password = encodeURIComponent(decodeURIComponent(this.password))) : this.username = encodeURIComponent(decodeURIComponent(this.auth)), this.auth = this.password ? this.username + ":" + this.password : this.username), this.origin = "file:" !== this.protocol && m(this.protocol) && this.host ? this.protocol + "//" + this.host : "null", this.href = this.toString();
  }
  y.prototype = { set: function(e2, t2, i2) {
    switch (e2) {
      case "query":
        "string" == typeof t2 && t2.length && (t2 = (i2 || s.parse)(t2)), this[e2] = t2;
        break;
      case "port":
        this[e2] = t2, r(t2, this.protocol) ? t2 && (this.host = this.hostname + ":" + t2) : (this.host = this.hostname, this[e2] = "");
        break;
      case "hostname":
        this[e2] = t2, this.port && (t2 += ":" + this.port), this.host = t2;
        break;
      case "host":
        this[e2] = t2, l.test(t2) ? (t2 = t2.split(":"), this.port = t2.pop(), this.hostname = t2.join(":")) : (this.hostname = t2, this.port = "");
        break;
      case "protocol":
        this.protocol = t2.toLowerCase(), this.slashes = !i2;
        break;
      case "pathname":
      case "hash":
        if (t2) {
          var n2 = "pathname" === e2 ? "/" : "#";
          this[e2] = t2.charAt(0) !== n2 ? n2 + t2 : t2;
        } else this[e2] = t2;
        break;
      case "username":
      case "password":
        this[e2] = encodeURIComponent(t2);
        break;
      case "auth":
        var o2 = t2.indexOf(":");
        ~o2 ? (this.username = t2.slice(0, o2), this.username = encodeURIComponent(decodeURIComponent(this.username)), this.password = t2.slice(o2 + 1), this.password = encodeURIComponent(decodeURIComponent(this.password))) : this.username = encodeURIComponent(decodeURIComponent(t2));
    }
    for (var a2 = 0; a2 < d.length; a2++) {
      var u2 = d[a2];
      u2[4] && (this[u2[1]] = this[u2[1]].toLowerCase());
    }
    return this.auth = this.password ? this.username + ":" + this.password : this.username, this.origin = "file:" !== this.protocol && m(this.protocol) && this.host ? this.protocol + "//" + this.host : "null", this.href = this.toString(), this;
  }, toString: function(e2) {
    e2 && "function" == typeof e2 || (e2 = s.stringify);
    var t2, i2 = this.host, r2 = this.protocol;
    r2 && ":" !== r2.charAt(r2.length - 1) && (r2 += ":");
    var n2 = r2 + (this.protocol && this.slashes || m(this.protocol) ? "//" : "");
    return this.username ? (n2 += this.username, this.password && (n2 += ":" + this.password), n2 += "@") : this.password ? (n2 += ":" + this.password, n2 += "@") : "file:" !== this.protocol && m(this.protocol) && !i2 && "/" !== this.pathname && (n2 += "@"), (":" === i2[i2.length - 1] || l.test(this.hostname) && !this.port) && (i2 += ":"), n2 += i2 + this.pathname, (t2 = "object" == typeof this.query ? e2(this.query) : this.query) && (n2 += "?" !== t2.charAt(0) ? "?" + t2 : t2), this.hash && (n2 += this.hash), n2;
  } }, y.extractProtocol = g, y.location = f, y.trimLeft = p, y.qs = s, t.exports = y;
}, 872270, (e, t, i) => {
  "use strict";
  function r(e2, t2) {
    this.text = e2 = e2 || "", this.hasWild = ~e2.indexOf("*"), this.separator = t2, this.parts = e2.split(t2);
  }
  r.prototype.match = function(e2) {
    var t2, i2, r2 = true, s = this.parts, n = s.length;
    if ("string" == typeof e2 || e2 instanceof String) if (this.hasWild || this.text == e2) {
      for (i2 = (e2 || "").split(this.separator), t2 = 0; r2 && t2 < n; t2++) if ("*" === s[t2]) continue;
      else r2 = t2 < i2.length && s[t2] === i2[t2];
      r2 = r2 && i2;
    } else r2 = false;
    else if ("function" == typeof e2.splice) for (r2 = [], t2 = e2.length; t2--; ) this.match(e2[t2]) && (r2[r2.length] = e2[t2]);
    else if ("object" == typeof e2) for (var o in r2 = {}, e2) this.match(o) && (r2[o] = e2[o]);
    return r2;
  }, t.exports = function(e2, t2, i2) {
    var s = new r(e2, i2 || /[\/\.]/);
    return void 0 !== t2 ? s.match(t2) : s;
  };
}, 369736, (e) => {
  "use strict";
  var t = e.i(85583), i = e.i(708378);
  class r {
    traceCreator;
    name;
    spanContext;
    parentSpanId;
    attributes;
    events;
    links;
    endTime;
    startTime;
    duration;
    status;
    startTimestamp;
    exporter;
    constructor(e2, t2, i2, r2, s2) {
      this.traceCreator = e2, this.attributes = { dd: { service: "client" } }, this.events = [], this.links = [], this.endTime = null, this.startTime = null, this.duration = -1, this.status = "created", this.name = t2, this.spanContext = i2, this.parentSpanId = r2, this.exporter = s2;
    }
    static fromSerialized(e2, t2, i2) {
      let s2 = new r(e2, t2.name, t2.spanContext, t2.parentSpanId, i2);
      return s2.attributes = t2.attributes, s2.events = t2.events, s2.endTime = t2.endTime, s2.startTime = t2.startTime, s2.duration = t2.duration, s2.status = t2.status, t2.startTime && (s2.startTimestamp = new Date(t2.startTime).getTime()), s2;
    }
    get traceparent() {
      return `${this.spanContext.traceId}-${this.spanContext.spanId}`;
    }
    datadogTraceHeaders() {
      return { "x-datadog-trace-id": BigInt(`0x${this.spanContext.traceId}`).toString(), "x-datadog-parent-id": BigInt(`0x${this.spanContext.spanId}`).toString(), "x-datadog-sampling-priority": "1" };
    }
    trace(e2, t2, i2) {
      return this.traceCreator.trace(e2, { ...t2, parent: this.spanContext }, i2);
    }
    start(e2 = Date.now()) {
      if ("created" !== this.status) {
        console.warn("ClientSpan.start called when already started or ended");
        let e3 = Error("ClientSpan.start called when already started or ended");
        return t.f.logger.warn("ClientSpan.start called when already started or ended.  This could indicate a problem in instrumentation", { logType: "ClientSpan.error" }, e3), this;
      }
      return this.status = "started", this.startTimestamp = e2, this.startTime = new Date(e2).toISOString(), this;
    }
    setAttributes(e2, t2 = false) {
      return t2 ? (0, i.default)(this.attributes, e2) : Object.assign(this.attributes, e2), this;
    }
    addLink(e2, t2) {
      return "ended" === this.status || this.links.push({ context: e2, attributes: t2 }), this;
    }
    addEvent(e2, t2, i2) {
      if ("ended" === this.status) return this;
      let r2 = new Date(i2 || Date.now()).toISOString();
      return this.events.push({ name: e2, timestamp: r2, attributes: t2 }), this;
    }
    recordException(e2, t2) {
      let i2 = t2 || Date.now(), r2 = {};
      return r2 = "string" == typeof e2 ? { name: "Error", message: e2 } : { name: e2.name, message: e2.message, stack: e2.stack }, this.addEvent("exception", r2, i2);
    }
    serialize() {
      return { name: this.name, status: this.status, spanContext: this.spanContext, parentSpanId: this.parentSpanId, attributes: this.attributes, events: this.events, endTime: this.endTime, startTime: this.startTime, duration: this.duration };
    }
    end(e2 = false) {
      if ("started" !== this.status) {
        let e3 = 'ClientSpan.end when not in status = "started"';
        console.warn(e3);
        let i3 = Error(e3);
        t.f.logger.warn(e3, { logType: "ClientSpan.error" }, i3);
      }
      this.status = "ended";
      let i2 = Date.now();
      this.endTime = new Date(i2).toISOString(), this.duration = i2 - this.startTimestamp, this.exporter && (e2 ? this.exporter.sendBeacons([this]).catch((e3) => {
        console.warn("Failed to export span on end:", e3);
      }) : this.exporter.export([this]).catch((e3) => {
        console.warn("Failed to export span on end:", e3);
      }));
    }
  }
  var s = e.i(367792);
  class n {
    export(e2) {
      return Promise.resolve();
    }
    sendBeacons(e2) {
      return Promise.resolve();
    }
  }
  let o = () => Array.from(crypto.getRandomValues(new Uint8Array(8))).map((e2) => e2.toString(16).padStart(2, "0")).join(""), a = new class {
    exporter = new n();
    setExporter(e2) {
      this.exporter = e2;
    }
    loadSpan(e2) {
      return r.fromSerialized(this, e2, this.exporter);
    }
    createSpan(e2, t2 = {}) {
      let i2 = new r(this, e2, { traceId: t2.parent?.traceId || o(), spanId: t2.spanId || o() }, t2.parent?.spanId || null, this.exporter);
      return t2.attributes && i2.setAttributes(t2.attributes), t2.links && t2.links.forEach((e3) => {
        i2.addLink(e3.context, e3.attributes);
      }), i2;
    }
    async trace(e2, t2, i2) {
      let r2 = this.createSpan(e2, t2);
      r2.start();
      try {
        let e3 = await i2(r2);
        return r2.end(), e3;
      } catch (e3) {
        throw r2.recordException(e3), r2.end(), e3;
      }
    }
  }();
  a.setExporter(new class {
    trackUrl = `${s.S.API_HOST}/ai/v2/track-span`;
    async sendBeacons(e2) {
      let t2 = e2.map((e3) => this.sendBeacon(e3));
      await Promise.allSettled(t2);
    }
    async sendBeacon(e2) {
      try {
        if ("navigator" in window) {
          let t2 = this.makeSpanData(e2);
          navigator.sendBeacon(this.trackUrl, JSON.stringify(t2));
        } else await this.exportSpan(e2);
      } catch (e3) {
        t.f.logger.error("HTTPSpanExporter.sendBeacon failed", {}, e3);
      }
    }
    async export(e2) {
      let t2 = e2.map((e3) => this.exportSpan(e3));
      await Promise.allSettled(t2);
    }
    async exportSpan(e2) {
      let t2 = this.makeSpanData(e2);
      try {
        let e3 = await fetch(this.trackUrl, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify(t2) });
        if (!e3.ok) throw Error(`Failed to export span: ${e3.status} ${e3.statusText}`);
      } catch (e3) {
        console.warn("Failed to export span:", e3);
      }
    }
    makeSpanData(e2) {
      let t2 = e2.events.find((e3) => "exception" === e3.name), i2 = new Date(e2.startTime).getTime(), r2 = new Date(e2.endTime).getTime();
      return { name: e2.name, duration: r2 - i2, endTime: e2.endTime, attributes: e2.attributes, traceId: e2.spanContext.traceId, parentSpanId: e2.parentSpanId, spanId: e2.spanContext.spanId, ...t2 && { errorInfo: { message: t2.attributes.message, stack: t2.attributes.stack, type: t2.attributes.name } } };
    }
  }()), e.s(["f", 0, a], 369736);
}, 400340, (e) => {
  "use strict";
  var t = e.i(408122), i = e.i(65594);
  e.i(144786);
  var r = e.i(275316);
  class s extends Error {
    body;
    status;
    type;
    constructor(e2) {
      super(e2.message), this.name = e2.name, this.body = e2.body, this.status = e2.status, this.type = e2.type;
    }
    static errorLogLevel(e2) {
      return "rate_limited" === e2.type || "aborted" === e2.type ? "info" : "network" === e2.type || "timeout" === e2.type ? "warning" : "error";
    }
    static async fromResponse(e2) {
      let t2, i2 = e2.clone();
      try {
        t2 = await e2.json();
      } catch {
        t2 = await i2.text().catch(() => "");
      }
      let r2 = s.getTypeFromStatus(e2.status);
      return new s({ name: `fetch returned ${e2.status}`, type: r2, body: t2, status: e2.status, message: t2?.message || e2.statusText });
    }
    static getTypeFromStatus(e2) {
      switch (e2) {
        case 400:
          return "bad_request";
        case 401:
          return "unauthorized";
        case 403:
          return "forbidden";
        case 404:
          return "not_found";
        case 409:
          return "conflict";
        case 429:
          return "rate_limited";
        default:
          return e2 >= 500 ? "server" : "network";
      }
    }
    static fromError(e2, t2) {
      let i2 = new s({ type: e2, name: t2.name, message: t2.message });
      return i2.stack = t2.stack, i2;
    }
    static fromUserAbort(e2) {
      return new s({ name: "User aborted fetch request", type: "aborted", message: e2, body: { reason: e2 } });
    }
    static userFacingErrorDescription(e2) {
      if (e2 instanceof s) return e2.userFacingErrorDescription();
    }
    logLevel() {
      return s.errorLogLevel(this);
    }
    logToErrorTracker() {
      if (r.h.get("disableAiErrorLogging")) return;
      let e2 = this.logLevel();
      ("error" === e2 || "warning" === e2) && (0, i.Q)(this, { customErrorType: "fetch" });
    }
    userFacingErrorDescription() {
      switch (this.type) {
        case "rate_limited":
          return t.X._({ id: "M68C8m" });
        case "network":
          return t.X._({ id: "ZLU2WX" });
        default:
          return;
      }
    }
  }
  async function n(e2, t2 = {}, i2 = {}) {
    let r2, o = i2.parseResponse ?? ((e3) => e3);
    r2 = false === i2.captureException ? () => {
    } : "function" == typeof i2.captureException ? i2.captureException : (e3) => e3.logToErrorTracker();
    let a = void 0 !== i2.maxDuration ? AbortSignal.timeout(i2.maxDuration) : void 0, l = t2.signal ? AbortSignal.any([t2.signal, a].filter((e3) => !!e3)) : a;
    try {
      let i3 = await fetch(e2, { ...t2, signal: l });
      if (!i3.ok) throw await s.fromResponse(i3);
      try {
        return await o(i3);
      } catch (e3) {
        throw s.fromError("parse", e3);
      }
    } catch (i3) {
      let e3;
      throw r2(e3 = t2.signal?.aborted ? s.fromUserAbort(t2.signal.reason) : a?.aborted ? s.fromError("timeout", i3) : i3 instanceof s ? i3 : s.fromError("network", i3)), e3;
    }
  }
  e.s(["t", 0, s, "m", 0, n]);
}, 305524, 741471, (e) => {
  "use strict";
  e.i(438078);
  var t = e.i(677457), i = e.i(143542);
  e.i(528320);
  var r = e.i(131736), s = e.i(723975), n = e.i(367792), o = e.i(369736), a = e.i(258518), l = e.i(256266), u = e.i(669288), h = e.i(160396), p = e.i(292270), d = e.i(304521);
  let c = /* @__PURE__ */ new Set(["path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "text", "tspan"]), f = /* @__PURE__ */ new Set(["image", "linearGradient", "radialGradient", "pattern", "mask", "filter", "use", "animate", "animateTransform", "animateMotion", "set"]), m = ["mask", "filter"], g = /^(?:\.([A-Za-z_][\w-]*)|([a-zA-Z][\w-]*))$/, y = (e2) => {
    let t2 = {};
    for (let i2 of e2.split(";")) {
      let e3 = i2.indexOf(":");
      if (-1 === e3) continue;
      let r2 = i2.slice(0, e3).trim().toLowerCase();
      ("fill" === r2 || "stroke" === r2 || "color" === r2) && (t2[r2] = i2.slice(e3 + 1).trim());
    }
    return t2;
  }, b = (e2, t2, i2) => {
    let r2, s2, n2 = y(e2.getAttribute("style") || "")[t2];
    if (n2) return n2;
    let o2 = Array.from(e2.classList), a2 = e2.localName;
    for (let e3 of i2) {
      let i3 = e3.decls[t2];
      i3 && (e3.classes.some((e4) => o2.includes(e4)) && (r2 = i3), e3.tags.includes(a2) && (s2 = i3));
    }
    return r2 || s2 || e2.getAttribute(t2) || void 0;
  }, v = (e2, t2, i2) => {
    let r2 = e2;
    for (; r2; ) {
      let e3 = b(r2, t2, i2);
      if (e3 && "inherit" !== e3.toLowerCase()) return e3;
      r2 = r2.parentElement;
    }
  }, w = (e2) => {
    let t2 = e2.trim().toLowerCase().replace(/\s+/g, " ");
    if (_(t2) || "currentcolor" === t2 || t2.startsWith("url(") || t2.includes("var(")) return t2;
    let i2 = (0, d.default)(t2);
    return i2.isValid() ? i2.toHexString() : t2;
  }, _ = (e2) => "none" === e2 || "transparent" === e2, k = (e2) => {
    if (!e2) return null;
    let t2 = /^\s*([\d.]+)\s*(px)?\s*$/.exec(e2);
    if (!t2) return null;
    let i2 = Number(t2[1]);
    return Number.isFinite(i2) && i2 > 0 ? i2 : null;
  }, S = ["fill", "stroke", "color"], P = (e2) => e2.split(";").filter((e3) => {
    let t2 = e3.slice(0, e3.indexOf(":")).trim().toLowerCase();
    return "" !== e3.trim() && !S.includes(t2);
  }).join(";"), O = (e2) => {
    let t2 = e2.getAttribute("style");
    if (null === t2) return;
    let i2 = P(t2);
    i2 ? e2.setAttribute("style", i2) : e2.removeAttribute("style");
  }, C = "image/svg+xml", E = /* @__PURE__ */ new WeakMap(), A = (e2) => (0, p.looksLikeSvg)(e2) && /<\/svg\s*>\s*$/i.test(e2), x = (e2) => {
    try {
      return (0, p.sanitizeSvg)(e2);
    } catch (e3) {
      if (e3 instanceof p.SvgSanitizationError) return null;
      throw e3;
    }
  }, T = (e2, t2) => {
    let i2 = ((e3) => {
      let t3 = new DOMParser().parseFromString(e3, "image/svg+xml"), i3 = ((e4) => {
        let t4 = e4.documentElement;
        if (!t4 || "svg" !== t4.localName || e4.getElementsByTagName("parsererror").length > 0) return null;
        let i4 = Array.from(t4.querySelectorAll("*"));
        if (i4.some((e5) => f.has(e5.localName)) || [t4, ...i4].some((e5) => m.some((t5) => e5.hasAttribute(t5)))) return null;
        let r4 = ((e5) => {
          let t5 = [];
          for (let i5 of Array.from(e5.getElementsByTagName("style"))) {
            let e6, r5 = i5.textContent || "", s3 = /([^{}]+)\{([^{}]*)\}/g;
            for (; e6 = s3.exec(r5); ) {
              let i6 = y(e6[2]);
              if (!i6.fill && !i6.stroke && !i6.color) continue;
              let r6 = { classes: [], tags: [], decls: i6 };
              for (let t6 of e6[1].split(",")) {
                let e7 = g.exec(t6.trim());
                if (!e7) return null;
                e7[1] ? r6.classes.push(e7[1]) : r6.tags.push(e7[2]);
              }
              t5.push(r6);
            }
          }
          return t5;
        })(e4);
        if (null === r4) return null;
        let s2 = /* @__PURE__ */ new Set(), n2 = (e5, t5) => {
          let i5 = v(e5, t5, r4), n3 = i5 ? w(i5) : "fill" === t5 ? "#000000" : "none";
          if (_(n3)) return "none";
          if ("currentcolor" === n3) {
            let t6 = v(e5, "color", r4);
            if (!t6) return null;
            n3 = w(t6);
          }
          return n3.startsWith("url(") || n3.includes("var(") ? null : (s2.add(n3), "currentColor");
        }, o2 = [];
        for (let e5 of i4) {
          if (!c.has(e5.localName)) continue;
          let t5 = n2(e5, "fill"), i5 = n2(e5, "stroke");
          if (!t5 || !i5) return null;
          o2.push({ el: e5, fill: t5, stroke: i5 });
        }
        if (0 === o2.length || 1 !== s2.size) return null;
        let a2 = ((e5) => {
          let t5 = (e5.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
          if (4 === t5.length && t5[2] > 0 && t5[3] > 0) return { width: t5[2], height: t5[3] };
          let i5 = k(e5.getAttribute("width")), r5 = k(e5.getAttribute("height"));
          return i5 && r5 ? { width: i5, height: r5 } : null;
        })(t4);
        return a2 ? { info: { color: [...s2][0], ...a2 }, rules: r4, shapes: o2 } : null;
      })(t3);
      if (!i3) return null;
      let r3 = t3.documentElement;
      for (let e4 of [r3, ...Array.from(r3.querySelectorAll("*"))]) {
        for (let t4 of S) e4.removeAttribute(t4);
        O(e4);
      }
      for (let e4 of Array.from(t3.getElementsByTagName("style"))) e4.textContent = (e4.textContent || "").replace(/([^{}]+)\{([^{}]*)\}/g, (e5, t4, i4) => {
        let r4 = P(i4);
        return r4 ? `${t4}{${r4}}` : "";
      }), e4.textContent.trim() || e4.remove();
      for (let { el: e4, fill: t4, stroke: r4 } of i3.shapes) e4.setAttribute("fill", t4), e4.setAttribute("stroke", r4);
      return { svg: new XMLSerializer().serializeToString(r3), info: i3.info };
    })(e2), r2 = i2?.svg ?? e2;
    return { file: t2 ? new File([r2], t2, { type: C }) : (0, h.m)(r2), recolor: i2?.info ?? null };
  }, F = (e2) => e2.split(";")[0].trim().toLowerCase() === C, R = async (e2) => {
    let t2 = E.get(e2);
    if (t2) return t2;
    let i2 = x(await new Promise((t3, i3) => {
      let r2 = new FileReader();
      r2.onload = () => t3(String(r2.result)), r2.onerror = () => i3(r2.error), r2.readAsText(e2);
    }));
    return null === i2 ? null : T(i2, e2.name);
  };
  e.s(["$", 0, (e2) => {
    let t2, i2, r2 = e2.getData(C) || "";
    if (A(r2)) return r2;
    let s2 = e2.getData("text/plain") || "";
    if (A(s2)) return s2;
    let n2 = e2.getData("text/html") || "";
    return n2 ? (i2 = 1 === (t2 = Array.from(new DOMParser().parseFromString(n2, "text/html").body.childNodes).filter((e3) => !(e3 instanceof HTMLMetaElement) && e3.nodeType !== e3.COMMENT_NODE && !(e3.nodeType === e3.TEXT_NODE && !e3.nodeValue?.trim()))).length ? t2[0] : null) instanceof Element && "svg" === i2.localName ? i2.outerHTML : null : null;
  }, "V", 0, F, "p", 0, R, "L", 0, x, "Z", 0, (e2) => {
    let t2 = T(e2);
    return E.set(t2.file, t2), t2.file;
  }], 741471);
  let U = { auth: { key: n.S.TRANSLOADIT_AUTH_KEY }, template_id: n.S.TRANSLOADIT_IMAGE_TEMPLATE_ID }, D = ["image/*", s.f.heic, s.f.heif], N = ["application/vnd.openxmlformats-officedocument.presentationml.presentation"], I = [s.f.doc, s.f.docx], j = ["text/csv", "application/csv", ".csv"], L = [...I, ...N, s.f.pdf], B = ["font/otf", "font/ttf", "application/x-font-ttf", "application/x-font-otf", ".otf", ".ttf"], M = { all: [...L, ...N, ...D, ...j], importDoc: [...L], importPdf: [s.f.pdf], importCsv: [...j], doc: L, font: B, image: D, icon: [".png", ".ico", ".gif", ".svg"], favicon: [".ico", ".png", ".gif", ".jpg", ".jpeg"], json: ["application/json", ".json"] }, z = { autoProceed: true, restrictions: { allowedFileTypes: [], maxNumberOfFiles: 1 } }, q = { createUppyInstance: (e2, { onUploadStart: r2, onOriginalFileUpload: s2, onUploadComplete: p2, onUploadFailed: d2, onProgress: c2, setErrorMessage: f2 }, m2 = "node", g2 = 1, y2, b2, v2) => {
    let w2 = 2560, _2 = "false", k2 = o.f.createSpan("transloadit.upload", { attributes: { "upload.imageType": m2, "upload.uploadType": y2, "upload.templateId": b2 || U.template_id, "upload.maxFilesAllowed": g2, "upload.maxFileSize": v2 } }), S2 = setTimeout(() => {
      k2.setAttributes({ "upload.secondsThreshold": 60, "upload.errorMessage": "Upload taking longer than 60 seconds" }), console.warn("Upload taking longer than 60 seconds");
    }, 6e4);
    "background" === m2 || "themeBackground" === m2 ? w2 = 3840 : "icon" === m2 || "favicon" === m2 ? w2 = 250 : "profile" === m2 ? (w2 = 1024, _2 = "true") : ("workspaceLogo" === m2 || "cardMargins" === m2) && (w2 = 1024), y2 = y2 || "image";
    let P2 = new t.f({ ...z, restrictions: { ...z.restrictions, maxNumberOfFiles: g2, allowedFileTypes: M[y2], maxFileSize: v2 } }), O2 = /* @__PURE__ */ new Map();
    P2.addPreProcessor(async (e3) => {
      for (let t2 of e3) {
        let e4 = P2.getFile(t2);
        if (!e4 || !F(e4.type ?? "") || !(e4.data instanceof File)) continue;
        let i2 = await R(e4.data);
        if (!i2) {
          P2.removeFile(t2), d2 && d2("SVG contains unsupported or unsafe content");
          continue;
        }
        P2.setFileState(t2, { data: i2.file, size: i2.file.size }), i2.recolor && O2.set(t2, i2.recolor);
      }
    });
    let C2 = (e3) => {
      let t2 = P2.getFiles().map((e4) => O2.get(e4.id)).find((e4) => void 0 !== e4);
      return t2 ? { ...e3, meta: { ...e3.meta, svgRecolorable: true }, iconColor: t2.color } : e3;
    };
    return P2.use(i.U, { assemblyOptions: async () => {
      let t2 = P2.getFiles().some((e3) => (0, u.b)(e3.type || "", e3.extension || "")), i2 = b2 || U.template_id;
      t2 && !b2 && (i2 = n.S.TRANSLOADIT_FILE_TEMPLATE_ID), "importPdf" !== y2 && "importCsv" !== y2 || b2 || (i2 = n.S.TRANSLOADIT_FILE_TEMPLATE_ID);
      let { signature: r3, expires: s3, authKey: o2 } = await (0, a.f)(i2);
      return { params: { ...U, auth: { ...U.auth, key: o2, expires: s3 }, template_id: i2 }, fields: { orgId: e2, imageType: m2, resizePx: w2, cropPadding: "50%", detectAndCropFace: _2 }, signature: r3 };
    }, waitForEncoding: true }), P2.on("file-added", async (e3) => {
      let t2 = e3?.type && (0, h.N)(e3?.type) && !(0, l.G)();
      k2.start();
      try {
        e3?.type?.includes("image") && e3?.data instanceof File && !t2 && await (0, h.x)(e3), r2 && 1 === g2 && r2({ tempUrl: URL.createObjectURL(e3.data), file: e3 }), c2 && c2(0);
      } catch (t3) {
        console.error(`[Uppy.file-added] ${t3.message}`), k2.recordException(t3), clearTimeout(S2), P2.removeFile(e3.id);
      }
    }), P2.on("files-added", (e3) => {
      k2.start(), r2 && 1 !== g2 && e3.forEach((e4) => {
        r2({ tempUrl: URL.createObjectURL(e4.data), file: e4 });
      }), c2 && c2(0);
    }), P2.on("error", (e3) => {
      let t2 = `Error uploading to Transloadit: ${e3.message}`;
      k2.recordException(e3), k2.setAttributes({ "upload.status": "error", "upload.errorMessage": t2 }), clearTimeout(S2), k2.end(), f2 && f2(""), d2 && d2(t2), console.error(t2);
    }), P2.on("upload-progress", (e3, t2) => {
      c2 && c2(t2.bytesUploaded / t2.bytesTotal * 100);
    }), P2.on("transloadit:result", (e3, t2, i2) => {
      if (k2.setAttributes({ "upload.uploadsCount": i2.uploads.length, "upload.resultsCount": Object.keys(i2.results).length }), 1 === g2) {
        if (!s2 || "original_file" !== e3 || 0 === i2.uploads.length || (0, h.N)(i2.uploads[0].mime) || (0, u.N)(i2.uploads[0].mime, i2.uploads[0].ext) || !t2) return;
        let { url: r3, meta: n2, name: o2 } = t2;
        f2 && f2(""), r3 ? s2(C2({ src: r3, meta: n2, name: o2, uploadResultStep: "original" })) : (d2 && d2("Error uploading to Transloadit"), console.error("Error uploading to Transloadit"));
      }
    }), P2.on("transloadit:complete", (e3) => {
      let t2, i2, r3, s3;
      if (k2.setAttributes({ "upload.uploadsCount": e3.uploads.length, "upload.resultsCount": Object.keys(e3.results).length }), 1 != g2) {
        for (let t3 of (f2?.(""), e3.uploads)) {
          let i3 = e3.results.original_file?.find((e4) => e4.original_id === t3.id), r4 = e3.results.optimized?.find((e4) => e4.original_id === t3.id) || e3.results.filter_skip_optimize?.find((e4) => e4.original_id === t3.id) || i3;
          r4?.ssl_url || r4?.url ? p2?.({ src: r4.ssl_url || r4.url, meta: r4.meta, name: t3.name, uploadResultStep: "optimized", fullResults: e3.results }, i3?.url) : d2?.("Error uploading to Transloadit");
        }
        k2.setAttributes({ "upload.multiFile": true }), clearTimeout(S2), k2.end();
        return;
      }
      if (0 === e3.uploads.length) throw console.error("[transloadit:complete] No uploads in assembly", e3), k2.recordException(Error("No uploads in assembly")), k2.setAttributes({ "upload.status": "error", "upload.errorMessage": "No uploads in assembly" }), clearTimeout(S2), k2.end(), Error("No uploads in assembly");
      let o2 = (0, u.b)(e3.uploads[0].mime, e3.uploads[0].ext);
      if ("importDoc" === y2) i2 = e3.results.convert_to_html[0];
      else if ("importCsv" === y2 || o2) i2 = e3.results[":original"][0];
      else {
        if ((0, u.f)(e3.uploads[0].ext)) return;
        "importPdf" === y2 || b2 === n.S.TRANSLOADIT_FILE_TEMPLATE_ID ? i2 = e3.results[":original"][0] : (0, u.t)(e3.uploads[0].mime) ? (i2 = e3.results.original_file[0], r3 = e3.results.doc_thumbnail[0].url) : (0, u.N)(e3.uploads[0].mime, e3.uploads[0].ext) ? (i2 = e3.results.convert_to_pdf[0], r3 = e3.results.doc_thumbnail[0].url) : (0, h.N)(e3.uploads[0].mime) ? (i2 = e3.results.optimized?.[0] || e3.results.filter_skip_optimize?.[0], s3 = e3.results.detect_and_crop_face?.[0]?.url) : (t2 = e3.results.original_file?.[0]?.url, s3 = e3.results.detect_and_crop_face?.[0]?.url, i2 = e3.results.optimized?.[0] || e3.results.original_file?.[0] || e3.results.filter_skip_optimize?.[0]);
      }
      let { url: a2, ssl_url: l2, meta: c3, name: m3 } = i2 ?? {};
      f2 && f2(""), l2 || a2 ? (k2.setAttributes({ "upload.status": "success", "upload.resultUrl": l2 || a2, "upload.resultName": m3, "upload.uploadType": y2 }), clearTimeout(S2), k2.end(), p2 && p2(C2({ src: l2 || a2, meta: c3, name: m3, thumbnail: r3, croppedFace: s3, uploadResultStep: "optimized", fullResults: e3.results }), t2)) : (k2.recordException(Error("No URL in upload result")), k2.setAttributes({ "upload.status": "error" }), clearTimeout(S2), k2.end(), d2 && d2("Error uploading to Transloadit"), console.error("Error uploading to Transloadit"));
    }), P2;
  } }, $ = async (e2, t2, s2, n2 = "node", o2) => {
    if (!t2) throw Error("Tried uploading an image with no orgId");
    let a2 = q.createUppyInstance(t2, s2, n2, "themeBackground" === n2 ? null : 1, void 0, o2);
    a2.use(r.f, { companionUrl: i.i }), a2.on("complete", () => a2.close()), a2.on("error", () => a2.close());
    let l2 = await a2.getPlugin("Url").addFile(e2);
    l2 instanceof Error && (s2?.onUploadFailed?.(l2.message), a2.close());
  };
  e.s(["UPPY_CONFIG", 0, z, "UppyUploader", 0, q, "documentTypes", 0, I, "fontTypes", 0, B, "imageTypes", 0, D, "slideTypes", 0, N, "uploadFile", 0, (e2, t2, i2, r2 = "node", s2 = "image", n2, o2) => {
    if (!t2) throw Error("Tried uploading an image with no orgId");
    var a2 = e2, l2 = t2, u2 = i2, h2 = r2, p2 = s2, d2 = n2, c2 = o2;
    let f2 = q.createUppyInstance(l2, u2, h2, 1, p2, d2, c2);
    try {
      f2.addFile({ name: a2.name, type: a2.type, data: a2 });
    } catch (e3) {
      u2?.onUploadFailed?.(e3.message), f2.close();
      return;
    }
    return f2.upload().then(() => f2.close(), () => f2.close()), { cancel: () => f2.close() };
  }, "uploadFileFromUrl", 0, $], 305524);
}, 97317, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(721455), s = e.i(148318), n = e.i(182895), o = e.i(704273), a = e.i(259658), l = e.i(935020), u = e.i(887527), h = e.i(575084), p = e.i(541075), d = e.i(408122);
  let c = { label: () => d.X._({ id: "DAmK-T" }), key: "All", description: () => d.X._({ id: "Zz_1wq" }) }, f = [c, { label: () => d.X._({ id: "10G8Kb" }), key: "Share", description: () => d.X._({ id: "EVNJ2h" }) }, { label: () => d.X._({ id: "SjDzTh" }), key: "ShareCommercially", description: () => d.X._({ id: "DHhpJP" }) }], m = c.key, g = (e2) => f.find((t2) => t2.key === e2)?.label();
  e.s(["T", 0, ({ value: e2 = m, onChange: d2, isDisabled: y }) => (0, t.jsxs)(r.k, { children: [(0, t.jsx)(s.f, { w: "100%", as: i.f, boxShadow: "sm", size: "sm", variant: "plain", rightIcon: (0, t.jsx)(p.f, { icon: h.dH }), textAlign: "start", isDisabled: y, children: g(e2) }), (0, t.jsx)(l.f, { children: (0, t.jsx)(o.f, { zIndex: "tooltip", w: "350px", children: (0, t.jsx)(a.f, { type: "radio", w: "100%", defaultValue: c.key, value: e2, onChange: (e3) => d2(e3), children: f.map(({ key: e3, label: i2, description: r2 }) => (0, t.jsxs)(n.f, { value: e3, children: [i2(), (0, t.jsx)(u.f, { fontSize: "sm", color: "gray.400", children: r2() })] }, e3)) }) }) })] }), "U", 0, g]);
}, 954435, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(996651), s = e.i(843946), n = e.i(344233), o = e.i(865639), a = e.i(965837), l = e.i(774314), u = e.i(654656), h = e.i(524473), p = e.i(541075);
  e.i(828525);
  var d = e.i(896620), c = e.i(358280), f = e.i(408122), m = e.i(198311), g = e.i(501027), y = e.i(191788), b = e.i(606004), v = e.i(261442);
  e.i(905506);
  var w = e.i(84723), _ = e.i(267158), k = e.i(97317), S = e.i(271806), P = e.i(40317), O = e.i(531768), C = e.i(969641), E = e.i(613616), A = e.i(857051), x = e.i(641099), T = e.i(96095), F = e.i(887527), R = e.i(521689), U = e.i(941394), D = e.i(312965), N = e.i(349904), I = e.i(623184), j = e.i(818315), L = e.i(382167), B = e.i(160396);
  let M = (0, y.memo)(({ image: e2, isSelected: r2, onImageClick: s2, resizeThumbnail: n2 }) => {
    let o2 = n2 ? (0, B.b)(e2.thumbnailUrl, B.Q) : e2.thumbnailUrl;
    return (0, t.jsxs)(C.f, { borderRadius: "base", overflow: "hidden", display: "block", variant: "ghost", width: "100%", opacity: 1, textAlign: "left", pos: "relative", p: 0, minH: "auto", h: "auto", _hover: { shadow: "outline" }, _active: { shadow: "outline" }, transition: "box-shadow .2s ease", cursor: "pointer", onClick: () => s2(e2), sx: { _focusVisible: { ".attribution-container": { opacity: 1 } }, _hover: { ".attribution-container": { opacity: 1 } } }, "data-testid": "image-search-grid-item", children: [(0, t.jsx)(j.f, { w: "100%", src: o2, fallback: (0, t.jsx)(T.f, { height: "120px", borderRadius: "base" }) }), (0, t.jsx)(I.A, { in: r2, children: (0, t.jsx)(i.f, { pointerEvents: "none", color: "white", pos: "absolute", inset: 0, bg: "rgba(0,0,0,.5)", borderRadius: "base", children: (0, t.jsx)(N.V, { h: "100%", w: "100%", children: (0, t.jsx)(p.f, { icon: h.Ld }) }) }) }), !e2.thumbnailUrl && (0, t.jsx)(A.f, { width: "100%", children: (0, t.jsx)(T.f, { height: "80px", borderRadius: "base" }) }), (0, t.jsxs)(i.f, { left: 0, right: 0, bottom: 0, p: 2, pos: "absolute", color: "white", fontSize: "xs", textOverflow: "ellipsis", overflow: "hidden", bg: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)", borderBottomRadius: "base", className: "attribution-container", opacity: 0, transitionProperty: "common", transitionDuration: "normal", children: [e2.attributionUrl && e2.credit && (0, t.jsx)(d.f, { label: e2.credit, placement: "left", children: (0, t.jsx)(L.f, { mr: 1, target: "_blank", rel: "noopener noreferrer", href: e2.attributionUrl, tabIndex: -1, children: (0, t.jsx)(p.f, { transform: "shrink-4", icon: h.gr }) }) }), e2.credit] })] });
  });
  M.displayName = "ImageSearchGridItem";
  let z = ({ searchQuery: e2, currentImageUrl: r2, updateAttributes: s2, provider: n2, imageResults: o2, isLoading: a2, canLoadMore: l2, loadMore: u2, hasError: h2, resultsPerPage: p2, resizeThumbnails: d2 }) => {
    let f2 = (0, S.s)(n2), m2 = (0, y.useCallback)((t2) => {
      f2(t2), s2((0, D.Q)(t2, e2, n2));
    }, [n2, e2, f2, s2]), g2 = o2.map((e3) => {
      let i2 = e3.imageUrl.split("?")[0], s3 = r2 && r2.split("?")[0];
      return (0, t.jsx)(M, { provider: n2, image: e3, isSelected: i2 === s3, onImageClick: m2, resizeThumbnail: d2 }, e3.id);
    });
    return (0, t.jsxs)(E.f, { direction: "column", align: "stretch", children: [a2 && 0 === o2.length && (0, t.jsx)(q, { resultsPerPage: p2 }), o2.length > 0 && (0, t.jsx)(U.f, { columnsCount: 3, gutter: "0.5rem", children: g2 }), l2 && (0, t.jsx)(C.f, { variant: "plain", onClick: u2, mt: 4, isLoading: a2, children: (0, t.jsx)(c.O, { id: "yQ2kGp" }) }), 0 === o2.length && !a2 && (0, t.jsx)(i.f, { width: "100%", textAlign: "center", padding: "10px", children: (0, t.jsx)(F.f, { style: { color: "gray" }, children: (0, t.jsx)(c.O, { id: "SihI8q", values: { searchQuery: e2 } }) }) }), h2 && (0, t.jsxs)(P.f, { status: "error", children: [(0, t.jsx)(O.f, {}), (0, t.jsx)(c.O, { id: "Fkbzp8" })] })] });
  }, q = ({ resultsPerPage: e2 }) => (0, t.jsx)(x.f, { columns: 3, spacing: 2, children: (0, R.default)(e2).map((e3, i2) => (0, t.jsx)(A.f, { children: (0, t.jsx)(T.f, { height: "120px", borderRadius: "base" }) }, i2)) }), $ = "75px", H = y.default.memo(({ image: e2, isSelected: r2, onImageClick: s2 }) => (0, t.jsx)(A.f, { height: $, width: $, children: (0, t.jsx)(C.f, { borderRadius: "base", bgColor: r2 ? "blue.100" : void 0, color: "gray.800", display: "block", width: "100%", height: "100%", maxH: "100%", pos: "relative", _hover: { bgColor: r2 ? "blue.100" : "blue.50" }, _active: { bgColor: "blue.100" }, transition: "box-shadow .2s ease", variant: "ghost", cursor: "pointer", onClick: () => s2(e2), "data-testid": "image-search-grid-item", children: (0, t.jsx)(i.f, { height: "100%", maxH: "100%", sx: { img: { width: "100%", height: "100%", objectFit: "contain" } }, children: (0, t.jsx)("img", { src: e2.thumbnailUrl, alt: e2.title || "Image search result", style: { width: "100%", height: "100%", objectFit: "contain" } }) }) }) }, e2.id));
  H.displayName = "ImageSearchGridItem";
  let V = ({ searchQuery: e2, currentImageUrl: r2, updateAttributes: s2, provider: n2, imageResults: o2, isLoading: a2, canLoadMore: l2, loadMore: u2, hasError: h2, resultsPerPage: p2, resultEntityType: d2 = "image" }) => {
    let f2 = (0, S.s)(n2), m2 = (0, y.useCallback)((t2) => {
      f2(t2), s2((0, D.Q)(t2, e2, n2));
    }, [n2, e2, f2, s2]), g2 = o2.map((e3) => {
      let i2 = e3.imageUrl.split("?")[0], s3 = r2 && r2.split("?")[0];
      return (0, t.jsx)(H, { image: e3, isSelected: i2 === s3, onImageClick: m2 }, e3.id);
    });
    return (0, t.jsxs)(E.f, { direction: "column", align: "stretch", pb: 4, children: [a2 && 0 === o2.length && (0, t.jsx)(W, { resultsPerPage: p2 }), o2.length > 0 && (0, t.jsx)(x.f, { gap: 2, columns: { base: 4, "2xl": 6 }, children: g2 }), l2 && (0, t.jsx)(C.f, { variant: "plain", onClick: u2, mt: 4, isLoading: a2, children: (0, t.jsx)(c.O, { id: "yQ2kGp" }) }), 0 === o2.length && !a2 && (0, t.jsx)(i.f, { width: "100%", textAlign: "center", padding: "10px", children: (0, t.jsx)(F.f, { style: { color: "gray" }, children: "icon" === d2 ? (0, t.jsx)(c.O, { id: "2AY48J", values: { searchQuery: e2 } }) : (0, t.jsx)(c.O, { id: "SihI8q", values: { searchQuery: e2 } }) }) }), h2 && (0, t.jsxs)(P.f, { status: "error", children: [(0, t.jsx)(O.f, {}), "icon" === d2 ? (0, t.jsx)(c.O, { id: "5hlcZg" }) : (0, t.jsx)(c.O, { id: "Fkbzp8" })] })] });
  }, W = ({ resultsPerPage: e2 }) => (0, t.jsx)(x.f, { columns: { base: 4, "2xl": 6 }, spacing: 2, children: (0, R.default)(e2).map((e3, i2) => (0, t.jsx)(A.f, { height: $, width: $, children: (0, t.jsx)(T.f, { height: "100%", borderRadius: "base" }) }, i2)) }), X = m.f.create(n.f), G = 18;
  e.s(["ImageSearch", 0, ({ currentImageUrl: e2, updateAttributes: n2, defaultQuery: m2, randomQueries: P2, provider: O2, enablePagination: C2 = true, enableSearch: E2 = true, enableLicenseFilter: A2 = false, resultsPerPage: x2 = G, resizeThumbnails: T2 = false, resultEntityType: F2 = "image", mediaSearchQuery: R2, setMediaSearchQuery: U2, displayAsGrid: D2 = false }) => {
    let [N2, I2] = (0, y.useState)(""), { isInOfflineMode: j2 } = (0, b.f)(), { search: L2, isLoading: B2, loadMore: M2, canLoadMore: q2, hasError: $2, imageResults: H2, resetResults: W2, searchQuery: K, license: Y, updateLicense: Q } = (0, S.T)({ provider: O2, enablePagination: C2, resultsPerPage: x2 });
    (0, y.useEffect)(() => {
      U2 && K !== R2 && U2(K);
    }, [K, U2, R2]), (0, _.f)(() => {
      if (!j2) {
        if (m2) {
          I2(m2), L2(m2);
          return;
        }
        I2(""), P2 ? L2((0, g.default)(P2) || "") : W2();
      }
    }, [m2, j2, P2, W2, L2], [O2]);
    let J = (0, y.useCallback)(() => {
      let e3 = (0, g.default)(P2);
      e3 && L2(e3);
    }, [P2, L2]), Z = (0, w.C)(L2, 1e3);
    return (0, t.jsxs)(u.f, { spacing: 4, align: "stretch", translate: "no", children: [(0, t.jsx)(d.f, { placement: "top", label: (0, t.jsx)(c.O, { id: "wj1Zq8" }), isDisabled: E2, children: (0, t.jsxs)(a.H, { size: "md", children: [(0, t.jsx)(l.K, { pointerEvents: "none", children: (0, t.jsx)(i.f, { color: "gray.400", children: (0, t.jsx)(p.f, { icon: h.xq }) }) }), (0, t.jsx)(o.f, { isDisabled: !E2, placeholder: "icon" === F2 ? f.X._({ id: "oMAM3_" }) : f.X._({ id: "6YBjmV" }), value: N2, onChange: (e3) => {
      I2(e3.target.value), Z(e3.target.value);
    }, "data-testid": "image-search-input" }), P2 && (0, t.jsx)(l.w, { children: (0, t.jsx)(d.f, { placement: "top", label: (0, t.jsx)(c.O, { id: "OVjfHO" }), children: (0, t.jsx)(X, { icon: (0, t.jsx)(p.f, { icon: h.FH }), "aria-label": "Surprise me", variant: "ghost", onClick: J, size: "sm", whileTap: { y: "-5px" }, onMouseDown: v.E }) }) })] }) }), A2 && (0, t.jsxs)(r.K, { children: [(0, t.jsx)(s.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(c.O, { id: "6TSHCF" }) }), (0, t.jsx)(k.T, { value: Y, onChange: Q })] }), K && (D2 ? (0, t.jsx)(V, { updateAttributes: n2, currentImageUrl: e2, searchQuery: K, provider: O2, imageResults: H2, isLoading: B2, canLoadMore: q2, loadMore: M2, hasError: $2, resultsPerPage: x2, resizeThumbnails: T2, resultEntityType: F2 }) : (0, t.jsx)(z, { updateAttributes: n2, currentImageUrl: e2, searchQuery: K, provider: O2, imageResults: H2, isLoading: B2, canLoadMore: q2, loadMore: M2, hasError: $2, resultsPerPage: x2, resizeThumbnails: T2 }))] });
  }], 954435);
}, 271806, 492174, 413754, 232957, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(367792);
  e.i(437994), e.i(144786);
  var r = e.i(275316), s = e.i(160396), n = e.i(501313), o = e.i(400340);
  let a = (e2) => "AbortError" === e2.name || e2 instanceof o.t && "aborted" === e2.type;
  e.s(["f", 0, a], 492174);
  var l = e.i(653861), u = e.i(910656);
  let h = async (e2, t2) => {
    let r2 = e2.split(" ")[0], s2 = `${i.S.FRONTEND_URL}/api/icons/search?count=5&query=${r2}`;
    try {
      let e3 = await fetch(s2, { credentials: "include", signal: t2?.signal }), i2 = (await e3.json())?.data;
      if (!i2 || 0 === i2.length) return console.warn("[fetchIcons] No icons found. Using default set"), (0, u.default)(p);
      return console.debug("[AI fetchIcons] fetched icons", i2), i2;
    } catch (e3) {
      return console.error("(caught) [fetchIcons] fetchResults:", e3), (0, u.default)(p);
    }
  }, p = [{ prefix: "fal", iconName: "user", icon: [448, 512, [128100, 62144], "f007", "M320 128a96 96 0 1 0 -192 0 96 96 0 1 0 192 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM32 480l384 0c-1.2-79.7-66.2-144-146.3-144l-91.4 0c-80 0-145 64.3-146.3 144zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"] }, { prefix: "fal", iconName: "magnifying-glass", icon: [512, 512, [128269, "search"], "f002", "M384 208A176 176 0 1 0 32 208a176 176 0 1 0 352 0zM343.3 366C307 397.2 259.7 416 208 416C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208c0 51.7-18.8 99-50 135.3L507.3 484.7c6.2 6.2 6.2 16.4 0 22.6s-16.4 6.2-22.6 0L343.3 366z"] }, { prefix: "fal", iconName: "star", icon: [576, 512, [11088, 61446], "f005", "M226.5 168.8L287.9 42.3l61.4 126.5c4.6 9.5 13.6 16.1 24.1 17.7l137.4 20.3-99.8 98.8c-7.4 7.3-10.8 17.8-9 28.1l23.5 139.5L303 407.7c-9.4-5-20.7-5-30.2 0L150.2 473.2l23.5-139.5c1.7-10.3-1.6-20.7-9-28.1L65 206.8l137.4-20.3c10.5-1.5 19.5-8.2 24.1-17.7zM424.9 509.1c8.1 4.3 17.9 3.7 25.3-1.7s11.2-14.5 9.7-23.5L433.6 328.4 544.8 218.2c6.5-6.4 8.7-15.9 5.9-24.5s-10.3-14.9-19.3-16.3L378.1 154.8 309.5 13.5C305.5 5.2 297.1 0 287.9 0s-17.6 5.2-21.6 13.5L197.7 154.8 44.5 177.5c-9 1.3-16.5 7.6-19.3 16.3s-.5 18.1 5.9 24.5L142.2 328.4 116 483.9c-1.5 9 2.2 18.1 9.7 23.5s17.3 6 25.3 1.7l137-73.2 137 73.2z"] }, { prefix: "fal", iconName: "comment", icon: [512, 512, [128489, 61669], "f075", "M256 64C125.8 64 32 148.6 32 240c0 37.1 15.5 70.6 40 100c5.2 6.3 8.4 14.8 7.4 23.9c-3.1 27-11.4 52.5-25.7 76.3c-.5 .9-1.1 1.8-1.6 2.6c11.1-2.9 22.2-7 32.7-11.5L91.2 446l-6.4-14.7c17-7.4 33-16.7 48.4-27.4c8.5-5.9 19.4-7.5 29.2-4.2C193 410.1 224.1 416 256 416c130.2 0 224-84.6 224-176s-93.8-176-224-176zM0 240C0 125.2 114.5 32 256 32s256 93.2 256 208s-114.5 208-256 208c-36 0-70.5-6.7-103.8-17.9c-.2-.1-.5 0-.7 .1c-16.9 11.7-34.7 22.1-53.9 30.5C73.6 471.1 44.7 480 16 480c-6.5 0-12.3-3.9-14.8-9.8s-1.1-12.8 3.4-17.4c8.1-8.2 15.2-18.2 21.7-29c11.7-19.6 18.7-40.6 21.3-63.1c0 0-.1-.1-.1-.2C19.6 327.1 0 286.6 0 240z"] }, { prefix: "fal", iconName: "pen-nib", icon: [512, 512, [10001], "f5ad", "M377.4 45.3L310.6 112 400 201.4l66.7-66.7c12.5-12.5 12.5-32.8 0-45.3L422.6 45.3c-12.5-12.5-32.8-12.5-45.3 0zM279.7 97.7l75.1-75.1c25-25 65.5-25 90.5 0l44.1 44.1c25 25 25 65.5 0 90.5l-75.1 75.1L376.8 370c-7.3 26.6-27.7 47.6-54.2 55.6L47.4 508.1c-12.3 3.7-25.7 .3-34.7-8.8s-12.5-22.4-8.8-34.7L86.5 189.4c7.9-26.4 28.9-46.9 55.6-54.2L279.7 97.7zm3.6 32.2L150.5 166.1c-16 4.4-28.6 16.6-33.3 32.5L42.7 446.7 152.9 336.5c-5.6-9.5-8.9-20.6-8.9-32.5c0-35.3 28.7-64 64-64s64 28.7 64 64s-28.7 64-64 64c-11.9 0-23-3.2-32.5-8.9L65.3 469.3l248.1-74.4c15.9-4.8 28.2-17.4 32.5-33.3l36.2-132.8-98.9-98.9zM208 272a32 32 0 1 0 0 64 32 32 0 1 0 0-64z"] }, { prefix: "fal", iconName: "file", icon: [384, 512, [128196, 128459, 61462], "f15b", "M352 448l0-256-112 0c-26.5 0-48-21.5-48-48l0-112L64 32C46.3 32 32 46.3 32 64l0 384c0 17.7 14.3 32 32 32l256 0c17.7 0 32-14.3 32-32zm-.5-288c-.7-2.8-2.1-5.4-4.2-7.4L231.4 36.7c-2.1-2.1-4.6-3.5-7.4-4.2L224 144c0 8.8 7.2 16 16 16l111.5 0zM0 64C0 28.7 28.7 0 64 0L220.1 0c12.7 0 24.9 5.1 33.9 14.1L369.9 129.9c9 9 14.1 21.2 14.1 33.9L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64z"] }].map((e2) => {
    let t2 = (0, l.J)(e2), [r2, s2] = t2.icon;
    return { id: e2.iconName, provider: "fa", styles: ["light"], src: `${i.S.FRONTEND_URL}/api/icons/${e2.iconName}.svg?provider=fa&style=light`, html: t2.html[0], width: r2, height: s2 };
  }), d = 35, c = async ({ query: e2, provider: t2, options: i2 = {}, count: o2 = d, prefetch: l2 = false, traceparent: u2, abortController: p2 }) => {
    let c2 = "web" === t2 ? r.h.get("webImageProviderType") : void 0;
    if ("fontawesome" === t2) return (await h(e2, p2)).map((e3) => ({ id: e3.id, imageUrl: e3.src, width: e3.width, height: e3.height, attributionUrl: "", thumbnailUrl: "", credit: "" }));
    let m2 = f({ query: e2, provider: t2, options: { type: c2, ...i2 }, count: o2 }), g = {};
    u2 && (g["aijsx-traceparent"] = u2);
    try {
      let e3 = await (0, n.f)(m2, { credentials: "include", signal: p2?.signal, headers: g }), t3 = await e3.json();
      if (!(t3?.length >= 0)) throw Error(`Invalid image search response: ${"object" == typeof t3 ? JSON.stringify(t3) : t3}`);
      return l2 && Promise.all(t3.map((e4) => (0, s.S)(e4.imageUrl))).then(() => {
        console.debug("[fetchImageSearchResults] images downloaded in background");
      }).catch((e4) => {
        console.debug("[fetchImageSearchResults] error downloading image:", e4);
      }), t3;
    } catch (e3) {
      if (a(e3)) throw e3;
      return console.error("(caught) [fetchImages] fetchResults:", e3 instanceof Error ? e3.message : e3, e3), [];
    }
  }, f = ({ query: e2, count: t2, provider: r2, options: s2 = {} }) => {
    let n2 = new URLSearchParams(), o2 = i.S.API_HOST || "https://api.gamma.app";
    return n2.append("query", e2), n2.append("provider", r2), n2.append("count", String(t2)), Object.entries(s2).forEach(([e3, t3]) => {
      void 0 !== t3 && n2.append(e3, String(t3));
    }), `${o2}/media/images/search?${n2.toString()}`;
  };
  e.s(["f", 0, c], 413754);
  let m = { minWidth: 1800, maxWidth: 5e3, count: 10 };
  e.s(["f", 0, m], 232957), e.s(["T", 0, ({ provider: e2, enablePagination: i2, resultsPerPage: r2 }) => {
    let [n2, o2] = (0, t.useState)(""), [a2, l2] = (0, t.useState)([]), [u2, h2] = (0, t.useState)(false), [p2, d2] = (0, t.useState)(false), [f2, g] = (0, t.useState)(1), [y, b] = (0, t.useState)("All"), v = (0, t.useRef)(y), [w, _] = (0, t.useState)(0), k = i2 && a2.length > 0 && f2 < 6 && w === r2, S = (0, t.useCallback)(async (t2, i3) => {
      h2(true), d2(false);
      try {
        let n3 = { license: v.current, page: i3, gammaFeature: "mediaDrawer" };
        "bing" === e2 && (n3.minWidth = m.minWidth, n3.maxWidth = m.maxWidth);
        let o3 = await c({ query: t2, count: r2, provider: e2, options: n3 });
        if (h2(false), !(o3?.length >= 0)) throw Error("No images found");
        let a3 = o3.filter((e3) => (0, s.f)(e3.imageUrl));
        _(a3.length), l2((e3) => e3.concat(a3));
      } catch (e3) {
        d2(true), h2(false), console.error("(caught) [ImageSearchGrid] fetchResults:", e3);
      }
    }, [e2, r2]), P = (0, t.useCallback)((e3) => {
      l2([]), _(0), g(1), o2(e3), S(e3, 1);
    }, [S]), O = (0, t.useCallback)(() => {
      S(n2, f2 + 1), g(f2 + 1);
    }, [S, n2, f2]), C = (0, t.useCallback)(() => {
      o2(""), l2([]), g(1), _(0);
    }, []), E = (0, t.useCallback)((e3) => {
      b(e3), v.current = e3, C(), P(n2);
    }, [C, P, n2]);
    return { search: P, isLoading: u2, loadMore: O, canLoadMore: k, hasError: p2, imageResults: a2, resetResults: C, searchQuery: n2, license: y, updateLicense: E };
  }, "s", 0, (e2) => (0, t.useCallback)((t2) => {
    fetch(`${i.S.API_HOST || ""}/media/images/track`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ provider: e2, id: t2.id }) });
  }, [e2])], 271806);
}, 146626, 728173, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(408122), r = e.i(191788), s = e.i(40317), n = e.i(531768), o = e.i(613616), a = e.i(654656), l = e.i(500425), u = e.i(541075), h = i;
  e.i(767365);
  var p = e.i(554712);
  let d = (0, e.i(180078).f)(({ uppyInstance: e2, dropHereText: i2 = h.X._({ id: "mgPDos", values: { 0: "%{browse}" } }), tipText: r2, customHeight: d2, errorMessage: c2, ...f }) => (0, t.jsxs)(a.f, { align: "stretch", spacing: 4, pos: "relative", ...f, children: [(0, t.jsx)(o.f, { pos: "absolute", inset: 0, justify: "center", align: "center", zIndex: 1, pointerEvents: "none", mt: -14, color: "gray.600", children: (0, t.jsx)(u.f, { icon: l.AS, size: "3x" }) }), (0, t.jsx)(p.f, { width: "100%", height: d2 || "100%", note: r2 || void 0, uppy: e2, locale: { strings: { dropHereOr: i2, browse: h.X._({ id: "wZ9s-A" }) } } }), c2 && (0, t.jsxs)(s.f, { status: "error", children: [(0, t.jsx)(n.f, {}), c2] })] }));
  e.s(["f", 0, d], 728173);
  var c = e.i(305524);
  e.s(["UploadBox", 0, ({ orgId: e2, uploadType: s2, editType: n2, onUploadStart: o2, onUploadSuccess: a2, onUploadFailed: l2, dropHereText: u2 = i.X._({ id: "mgPDos", values: { 0: "%{browse}" } }), customHeight: h2, customFontSize: p2, maxFilesAllowed: f = 1, templateId: m, sx: g, tipText: y }) => {
    let [b, v] = (0, r.useState)(""), w = (0, r.useMemo)(() => c.UppyUploader.createUppyInstance(e2, { onUploadStart: o2, onOriginalFileUpload: a2, onUploadComplete: (...e3) => {
      a2(...e3), w.cancelAll();
    }, onUploadFailed: l2, setErrorMessage: v }, n2, f, s2, m), [e2, n2, s2, f, m, a2, o2, l2]);
    return (0, t.jsx)(d, { uppyInstance: w, dropHereText: u2, tipText: y, customHeight: h2, errorMessage: b, fontSize: p2, sx: g });
  }], 146626);
}, 261991, (e) => {
  "use strict";
  e.i(305524), e.i(954435), e.i(146626), e.i(879891), e.s([]);
}, 454519, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = "image.ai-animated", s = { key: r, featureFlag: "aiAnimations", label: () => i.X._({ id: "BsbxjR" }), icon: t.q9, description: () => i.X._({ id: "5V5QAt" }), keywords: ["ai", "video", "generate"], resizeToFit: true, productFeature: "ai_models_ultra" };
  e.s(["E", 0, s, "K", 0, r]);
}, 656881, 52834, 329272, 393243, 872575, 265585, (e) => {
  "use strict";
  var t = e.i(575084), i = e.i(408122);
  let r = "smartDiagram.ai-drawn", s = { key: r, featureFlag: "diagramDrawingEditor", label: () => i.X._({ id: "PeKgqB" }), icon: t.Hz, description: () => i.X._({ id: "c8eTCA" }), keywords: ["diagram", "draw", "drawing", "labeled", "anatomy", "map"], badge: () => i.X._({ id: "YBt9YP" }) };
  e.s(["J", 0, s, "L", 0, r], 656881);
  let n = "image.ai-infographic", o = { key: n, featureFlag: "aiInfographics", label: () => i.X._({ id: "b6DoGi" }), icon: t.Y2, description: () => i.X._({ id: "eayq0N" }), keywords: ["ai", "infographic", "diagram", "visualization", "gemini", "nano", "banana"], resizeToFit: true, badge: () => i.X._({ id: "YBt9YP" }) };
  e.s(["C", 0, o, "x", 0, n], 52834);
  var a = e.i(500425);
  let l = { src: e.i(137448).default, width: 64, height: 64, blurWidth: 0, blurHeight: 0 }, u = { label: () => "Airtable", key: "embed.airtable", description: () => i.X._({ id: "KlL5LU" }), icon: a.hP, image: l, urlRegex: /^https?:\/\/airtable.com/, categories: ["app", "form"], defaultDisplayStyle: "inline", inlineInteractive: true, iframeOptions: { allowPopups: true }, rewriteEmbedUrl: (e2) => {
    try {
      if (e2.includes("/embed/")) return e2;
      let t2 = new URL(e2);
      return t2.pathname = `/embed${t2.pathname}`, t2.toString();
    } catch (t2) {
      return e2;
    }
  }, keywords: ["airtable", "database", "spreadsheet", "table"] };
  e.s(["f", 0, u], 329272);
  let h = { src: e.i(720813).default, width: 64, height: 64, blurWidth: 0, blurHeight: 0 }, p = { label: () => "Amplitude", key: "embed.amplitude", keywords: ["amplitude", "analytics"], description: () => i.X._({ id: "wa1wV8" }), icon: a.UP, image: h, urlRegex: /^https?:\/\/analytics.amplitude.com/ };
  e.s(["f", 0, p], 393243);
  var d = e.i(277395);
  let c = { src: e.i(753377).default, width: 678, height: 1024, blurWidth: 0, blurHeight: 0 }, f = { key: "image.bing", label: () => i.X._({ id: "2V6hMo" }), icon: d.a, image: c, keywords: ["image", "photo", "bing", "pic"] };
  e.s(["f", 0, f], 872575);
  let m = { src: e.i(833448).default, width: 150, height: 150, blurWidth: 0, blurHeight: 0 }, g = { label: () => "Calendly", key: "embed.calendly", description: () => i.X._({ id: "grPhlY" }), icon: a.ub, image: m, urlRegex: /^https?:\/\/calendly.com/, defaultDisplayStyle: "inline", inlineInteractive: true, categories: ["form"], iframeOptions: { allowPopups: true }, keywords: ["calendly", "meeting", "schedule", "appointment"] };
  e.s(["f", 0, g], 265585);
}, 469305, (e) => {
  "use strict";
  var t = e.i(575084), i = e.i(408122);
  let r = "image.ai-generated", s = { key: r, checkDisabled: () => false, label: () => i.X._({ id: "O-LXs1" }), icon: t.XZ, description: () => i.X._({ id: "yXA4hx" }), keywords: ["ai", "image", "illustration", "graphics", "generate"], resizeToFit: true };
  e.s(["z", 0, s, "i", 0, "image.ai-edited", "s", 0, "image.ai-image-card", "p", 0, r]);
}, 383540, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = "image.custom", s = { label: () => i.X._({ id: "bk8Zu0" }), key: r, description: () => i.X._({ id: "pHPD7F" }), icon: t.t$, keywords: ["image", "upload"], resizeToFit: true };
  e.s(["$", 0, r, "r", 0, s]);
}, 987541, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  e.i(144786);
  var r = e.i(275316);
  let s = "video.custom", n = { label: () => i.X._({ id: "Mm6AFs" }), description: () => i.X._({ id: "oKMJNm" }), key: s, icon: t.yf, checkDisabled: () => r.h.get("videoUpload"), keywords: ["video", "audio", "podcast", "embed"], iframeOptions: { allowPopups: true }, preferHtml: true };
  e.s(["O", 0, s, "J", 0, n]);
}, 556269, 604316, (e) => {
  "use strict";
  var t = e.i(277395), i = e.i(408122), r = e.i(275885);
  let s = { src: e.i(339915).default, width: 1667, height: 2500, blurWidth: 0, blurHeight: 0 }, n = { label: () => "Figma", key: "embed.figma", icon: t.l, keywords: ["design", "prototype", "wireframe", "figjam", "whiteboard"], description: () => i.X._({ id: "riUMyL" }), image: s, urlRegex: /^https?:\/\/www.figma.com/, canEmbedPrivate: true, forcePreviewOnMobile: true, rewriteEmbedUrl: (e2) => {
    if (e2.includes("embed.figma.com")) return e2;
    let t2 = e2.match(/figma\.com\/(file|proto|design|board)\/([^/?]+)\/([^/?]+)/);
    if (!t2) return e2;
    let [, i2, s2, n2] = t2;
    try {
      return `https://embed.figma.com/${i2}/${s2}/${n2}?embed-host=share`;
    } catch (t3) {
      return console.error(`[FigmaProvider] Error rewriting Figma URL: ${t3}`), r.w("figmaEmbedData", { type: i2, designId: s2, title: n2, url: e2 }), r.y(t3), e2;
    }
  } };
  e.s(["f", 0, n], 556269);
  let o = { label: () => i.X._({ id: "T4i0-p" }), key: "embed.pdf", description: () => i.X._({ id: "8CswFW" }), icon: e.i(500425).U$, urlRegex: /\.(pdf|csv)$/, iframeOptions: { noSandbox: true }, downloadable: true, keywords: ["pdf", "doc", "upload", "file", "csv", "spreadsheet"] };
  e.s(["f", 0, o], 604316);
}, 612099, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = { key: "image.icon", label: () => i.X._({ id: "0EarAx" }), icon: t.K$, checkDisabled: () => true, keywords: ["fontawesome", "icon", "symbol", "picture"] };
  e.s(["f", 0, r]);
}, 167096, 126406, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122), r = e.i(367792);
  e.i(727961);
  var s = e.i(976154), n = e.i(576897);
  let o = (e2, { htmlRoute: t2 = false } = {}) => e2 === s.xF.Aurora ? "aurora" : t2 && e2 === s.xF.Html ? "html" : "docs", a = (e2) => {
    try {
      let t2 = new URL(e2, r.S.FRONTEND_URL || "https://gamma.app");
      if (t2.pathname.startsWith("/html/")) {
        let e3 = t2.pathname.split("/")[2] ?? "";
        return (0, n.D)(e3);
      }
      return (0, n.n)(t2.href);
    } catch {
      return null;
    }
  };
  e.s(["h", 0, a, "J", 0, o, "Y", 0, ({ docId: e2, docTitle: t2, contentType: i2, token: r2 }) => {
    let s2 = o(i2);
    return "aurora" === s2 ? (0, n.R)({ docId: e2, docTitle: t2 ?? "" }) : (0, n.E)({ docId: e2, token: r2, path: s2 });
  }], 126406);
  var l = e.i(103104);
  let u = { src: e.i(78193).default, width: 40, height: 40, blurWidth: 0, blurHeight: 0 };
  var h = e.i(242349);
  let p = { label: () => "Gamma embed", key: "embed.gamma", icon: t.b9, keywords: ["embed"], description: () => i.X._({ id: "XLlwPZ", values: { GAMMA_ARTIFACT_PROPER_NOUN: l.rS } }), image: u, urlRegex: /^https?:\/\/(www\.|staging\.)?gamma.app/, canEmbedPrivate: true, forcePreviewOnMobile: true, rewriteEmbedUrl: (e2) => {
    if ((0, n.r)(e2)) return e2;
    let t2 = a(e2), i2 = (0, h.U)(e2) || "gamma.app";
    return `https://${i2}/embed/${t2}`;
  } };
  e.s(["f", 0, p], 167096);
}, 727055, (e) => {
  "use strict";
  var t = e.i(524473), i = e.i(408122);
  let r = { src: e.i(699320).default, width: 2500, height: 2500, blurWidth: 0, blurHeight: 0 }, s = { key: "image.giphy", label: () => i.X._({ id: "E435oC", values: { GIPHY_PROPER_NOUN: "GIPHY" } }), description: () => i.X._({ id: "AbFJB5" }), icon: t.Ua, image: r, keywords: ["gif", "animation", "animated", "giphy"], resizeToFit: true };
  e.s(["f", 0, s], 727055);
}, 996168, 825595, 114661, 308330, 93163, (e) => {
  "use strict";
  var t = e.i(277395), i = e.i(408122), r = e.i(103104);
  let s = { src: e.i(79687).default, width: 87, height: 78, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, s], 825595);
  let n = { label: () => "Google Drive", key: "embed.gdrive", description: () => i.X._({ id: "1q3pN1", values: { SHEETS_PROPER_NOUN: "Sheets", DOCS_PROPER_NOUN: "Docs", SLIDES_PROPER_NOUN: "Slides", GAMMA_ARTIFACT_PROPER_NOUN: r.rS } }), icon: t.R, image: s, urlRegex: /^https?:\/\/docs.google.com\//, canEmbedPrivate: true, rewriteEmbedUrl: (e2) => {
    if (!e2.includes("/presentation/")) return new URL(e2.replace("/preview", "/edit")).toString();
    {
      let t2 = new URL(e2.replace("/edit", "/preview"));
      return t2.searchParams.set("rm", "minimal"), t2.toString();
    }
  }, keywords: ["docs", "sheet", "slide", "gdrive", "document"] };
  e.s(["f", 0, n], 996168);
  let o = { src: e.i(757345).default, width: 48, height: 66, blurWidth: 0, blurHeight: 0 }, a = { label: () => "Google Form", key: "embed.google.form", description: () => i.X._({ id: "sgbNf4" }), icon: t.R, image: o, urlRegex: /^https?:\/\/docs.google.com\/forms/, canEmbedPrivate: true, keywords: ["google form", "form", "survey", "questionnaire"], defaultDisplayStyle: "inline", inlineInteractive: true, categories: ["form"], iframeOptions: { allowPopups: true } };
  e.s(["f", 0, a], 114661);
  let l = { src: e.i(557283).default, width: 24, height: 24, blurWidth: 0, blurHeight: 0 }, u = { key: "image.google", label: () => i.X._({ id: "h2JWN5" }), icon: t._, image: l, keywords: ["image", "photo"] };
  e.s(["f", 0, u], 308330);
  let h = { key: "color.gradient", label: () => i.X._({ id: "_S8bMP" }), description: () => i.X._({ id: "_XRwS6" }), icon: e.i(500425).vn, keywords: ["gradient", "color", "mesh"] };
  e.s(["f", 0, h], 93163);
}, 386064, 704115, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = "image.icon.library", s = [".svg", ".eps", ".ai", ".png", ".jpg", ".jpeg", ".gif", ".tif", ".tiff", ".ico", ".mp4"], n = ".zip", o = [...s, n].join(",");
  e.s(["L", 0, n, "Z", 0, r, "R", 0, o, "S", 0, s], 704115);
  let a = { key: r, label: () => i.X._({ id: "mcmuCe" }), description: () => i.X._({ id: "2TlDCJ" }), icon: t.K$, keywords: ["icons", "library", "workspace"] };
  e.s(["f", 0, a], 386064);
}, 204708, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(524473), r = e.i(408122), s = e.i(454519), n = e.i(469305), o = e.i(727055), a = e.i(789697), l = e.i(929963), u = e.i(288058), h = e.i(68779);
  let p = { unsplash: u.f, pexels: a.f, web: h.f, aiGenerated: n.z, aiAnimation: s.E, pictographic: l.f, giphy: o.f, placeholder: { key: "image.placeholder", label: () => r.X._({ id: "hx1ePY" }), description: () => r.X._({ id: "1fQB0l" }), icon: i.pg, keywords: [] }, none: { key: "image.none", label: () => r.X._({ id: "EdQY6l" }), icon: i._j, keywords: [] }, accentTheme: { key: "accent.theme", label: (e2) => e2 ? r.X._({ id: "COXEr5" }) : r.X._({ id: "GeRTPY" }), description: () => r.X._({ id: "IbLzy4" }), icon: t.aO, keywords: [] } };
  e.s(["S", 0, p, "P", 0, { bing: "image.bing", giphy: "image.giphy", google: "image.google", web: "image.web", unsplash: "image.unsplash", pexels: "image.pexels", lexica: "image.lexica", aiGenerated: "image.ai-generated", aiAnimation: "image.ai-animated", aiInfographic: "image.ai-infographic", fontawesome: "image.icon", pictographic: "image.pictographic", pictographicIcons: "image.pictographic.icon", none: "image.none", placeholder: "image.placeholder", accentTheme: "accent.theme" }]);
}, 76420, 955508, 72697, 812865, 261697, 268974, 859569, (e) => {
  "use strict";
  var t = e.i(277395);
  let i = { src: e.i(22111).default, width: 132, height: 132, blurWidth: 0, blurHeight: 0 }, r = { label: () => "Instagram", key: "embed.instagram", icon: t.K, image: i, urlRegex: /^https?:\/\/www.instagram.com/, defaultDisplayStyle: "inline", iframeOptions: { allowPopups: true }, inlineInteractive: true, preferHtml: true, keywords: ["instagram", "insta", "social"], minWidth: "328px" };
  e.s(["f", 0, r], 76420);
  var s = e.i(500425), n = e.i(408122);
  let o = { src: e.i(940852).default, width: 304, height: 334, blurWidth: 0, blurHeight: 0 }, a = { label: () => "Jotform", key: "embed.jotform", description: () => n.X._({ id: "7yLOnm" }), icon: s.RN, image: o, urlRegex: /^https?:\/\/form\.jotform\.com/, defaultDisplayStyle: "inline", inlineInteractive: true, categories: ["form"], iframeOptions: { allowPopups: true }, keywords: ["jotform", "form", "survey", "questionnaire"] };
  e.s(["f", 0, a], 955508);
  let l = { src: e.i(167843).default, width: 48, height: 48, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAb0lEQVR42sXMoQ2AMBAF0N4FkA2koklZAYNmABIEG9TVIDpEVUeoRcEcWAQz8QMGUc9PfnI/eTkh3pCUsldKDbhLkUlhrV1DCAcz11ngvd9TSidA8xdwzm0xxgugw27R6gtYaz0ZYxYimrFH9Pl0AxO1HcjQGzIRAAAAAElFTkSuQmCC" };
  e.s(["f", 0, { key: "image.lexica", featureFlag: "lexicaImageSearch", label: () => n.X._({ id: "cSVX-F" }), description: () => n.X._({ id: "RdyK6U" }), image: l, keywords: ["ai", "lexica", "stable diffusion", "generated", "photo", "photography", "image"] }], 72697);
  let u = { src: e.i(837255).default, width: 190, height: 190, blurWidth: 0, blurHeight: 0 }, h = { key: "video.loom", label: () => n.X._({ id: "yrPgHm" }), description: () => n.X._({ id: "NMTPSf" }), icon: s.OK, image: u, urlRegex: /^https:\/\/www.loom.com/, rewriteEmbedUrl: (e2) => {
    if (!e2.includes("/embed/")) return e2;
    let t2 = new URL(e2);
    return t2.searchParams.set("hideEmbedTopBar", "true"), t2.toString();
  }, keywords: ["video", "recording", "loom", "screen"] };
  e.s(["f", 0, h], 812865);
  let p = "image.media-library", d = { label: () => n.X._({ id: "MWMDvi" }), key: p, description: () => n.X._({ id: "0iuvA3" }), icon: s.aO, keywords: ["media library", "saved media", "image", "upload"], resizeToFit: true };
  e.s(["M", 0, p, "q", 0, d], 261697);
  var c = e.i(103104);
  let f = { src: e.i(230021).default, width: 48, height: 48, blurWidth: 0, blurHeight: 0 }, m = { key: "embed.microsoft.office", label: () => c.f9, description: () => n.X._({ id: "cbRq5v", values: { MICROSOFT_PROPER_NOUN: c.Xo, WORD_PROPER_NOUN: c.zG, POWERPOINT_PROPER_NOUN: c.Nm, EXCEL_PROPER_NOUN: c._, ONENOTE_PROPER_NOUN: c.cY } }), icon: t.a, image: f, urlRegex: /^https?:\/\/.*\.sharepoint\.com\//, canEmbedPrivate: true, iframeOptions: { allowPopups: true }, rewriteEmbedUrl: (e2) => {
    let t2 = new URL(e2.replace("/:p:/r", "").replace("/doc2.aspx", "/Doc.aspx"));
    return t2.searchParams.set("action", "embedview"), t2.searchParams.delete("mobileredirect"), t2.toString();
  }, keywords: ["word", "excel", "powerpoint", "office", "microsoft", "msoffice"] };
  e.s(["f", 0, m], 268974);
  let g = { src: e.i(280581).default, width: 2500, height: 2500, blurWidth: 0, blurHeight: 0 }, y = { label: () => n.X._({ id: "yA1Sb-", values: { MIRO_PROPER_NOUN: "Miro" } }), key: "embed.miro", icon: s.nh, description: () => n.X._({ id: "Px3dYF" }), image: g, urlRegex: /^https?:\/\/miro.com/, canEmbedPrivate: true, forcePreviewOnMobile: true, iframeOptions: { allowPopups: true }, keywords: ["whiteboard", "workshop", "brainstorm", "miro"], rewriteEmbedUrl: (e2) => (e2.includes("/embed/") || e2.includes("/live-embed/") || (e2 = e2.replace("/board/", "/embed/")), e2.includes("embedAutoplay=") || (e2 += (e2.includes("?") ? "&" : "?") + "embedAutoplay=true&autoplay=yep"), e2) };
  e.s(["f", 0, y], 859569);
}, 879891, 547119, 586794, 198672, (e) => {
  "use strict";
  var t = e.i(454519), i = e.i(469305), r = e.i(656881), s = e.i(52834), n = e.i(329272), o = e.i(393243), a = e.i(872575), l = e.i(265585), u = e.i(383540), h = e.i(987541), p = e.i(556269), d = e.i(604316), c = e.i(612099), f = e.i(167096), m = e.i(727055), g = e.i(996168), y = e.i(114661), b = e.i(308330), v = e.i(93163), w = e.i(386064), _ = e.i(76420), k = e.i(955508), S = e.i(72697), P = e.i(812865), O = e.i(261697), C = e.i(268974), E = e.i(859569), A = e.i(789697), x = e.i(929963), T = e.i(917067), F = e.i(872038), R = e.i(954364), U = e.i(333674), D = e.i(973077), N = e.i(96500), I = e.i(147455), j = e.i(829254), L = e.i(213507), B = e.i(288058), M = e.i(95690), z = e.i(188439), q = e.i(68779), $ = e.i(500425), H = e.i(408122);
  let V = { label: () => H.X._({ id: "_hLjBB" }), description: () => H.X._({ id: "wRlboO" }), key: "embed.custom", icon: $.b9, keywords: ["webpage", "website", "app", "embed", "iframe"] };
  e.s(["f", 0, V], 547119);
  let W = { src: e.i(936465).default, width: 2500, height: 1899, blurWidth: 0, blurHeight: 0 }, X = { label: () => "Wistia", key: "video.wistia", icon: $.OK, image: W, urlRegex: /^https?:\/\/fast.wistia.net/, keywords: ["wistia", "video"] };
  e.s(["f", 0, X], 586794);
  var G = e.i(277395);
  let K = { src: e.i(981227).default, width: 461, height: 461, blurWidth: 0, blurHeight: 0 }, Y = { key: "video.youtube", label: () => H.X._({ id: "7J5KkU" }), icon: G.Q, image: K, urlRegex: /^https?:\/\/www\.youtube\.com/, keywords: ["youtube", "video"] };
  e.s(["f", 0, Y], 198672);
  let Q = [a.f, m.f, b.f, q.f, O.q, S.f, B.f, A.f, Y, P.f, p.f, y.f, g.f, V, u.r, R.f, i.z, s.C, r.J, t.E, C.f, F.f, j.f, z.f, h.J, d.f, E.f, n.f, o.f, X, U.f, I.f, _.f, v.f, c.f, l.f, L.f, k.f, N.f, D.f, f.f, x.f, T.f, M.f, w.f], J = Object.fromEntries(Object.values(Q).flat().map((e2) => [e2.key, e2]));
  e.s(["C", 0, Q, "X", 0, J], 879891);
}, 789697, 929963, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = { src: e.i(132946).default, width: 256, height: 256, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAe0lEQVR42l2OwQnAIAxFHaOCnlxIN3AHb0I9uYQFtVM4gKAXjy7U1JYq/ZeEPF4StC3BGH89egqlVEoZQlBKMcYmEEK01qy1OWdgN8AjWusYIyEEmPceJugYqbX23s94ggc7b2MfSSmVUsDjnMO9ecMY45xbP3wBSD9wAVf7O7ux0LL0AAAAAElFTkSuQmCC" }, s = { key: "image.pexels", featureFlag: "pexelsImageSearch", label: () => i.X._({ id: "Oi5M1y" }), description: () => i.X._({ id: "ZVBK2b" }), icon: t.aO, image: r, keywords: ["stock", "photo", "photography", "image", "pexels"], resizeToFit: true };
  e.s(["f", 0, s], 789697);
  let n = { src: e.i(238836).default, width: 692, height: 759, blurWidth: 0, blurHeight: 0 };
  e.s(["f", 0, { key: "image.pictographic", featureFlag: "pictographicImageSearch", label: () => i.X._({ id: "ualVui" }), description: () => i.X._({ id: "pnIyl1" }), image: n, keywords: ["pictographic", "illustrations", "photo", "image"] }], 929963);
}, 917067, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = { key: "image.pictographic.icon", featureFlag: "pictographicIconsSearch", label: () => i.X._({ id: "aW5SOA" }), description: () => i.X._({ id: "cR6GgR" }), icon: t.F_, checkDisabled: () => true, keywords: ["pictographic", "icons", "illustrations"] };
  e.s(["f", 0, r]);
}, 872038, 954364, 333674, 973077, 96500, 147455, 829254, 213507, (e) => {
  "use strict";
  var t = e.i(575084);
  let i = { key: "embed.microsoft.powerbi", label: () => "PowerBI", image: { src: e.i(292788).default, width: 630, height: 630, blurWidth: 0, blurHeight: 0 }, icon: t.Tp, urlRegex: /^https?:\/\/app\.powerbi\.com\//, canEmbedPrivate: true, iframeOptions: { allowPopups: true }, keywords: ["microsoft", "powerbi"] };
  e.s(["f", 0, i], 872038);
  var r = e.i(524473), s = e.i(408122);
  let n = { label: () => s.X._({ id: "toutGW" }), key: "image.qrCode", icon: r.mF, keywords: ["qr", "qrcode"], resizeToFit: true };
  e.s(["f", 0, n], 954364);
  var o = e.i(277395);
  let a = { src: e.i(198459).default, width: 1333, height: 1333, blurWidth: 0, blurHeight: 0 }, l = { label: () => "Spotify", key: "video.spotify", keywords: ["spotify", "music", "podcast", "playlist", "song", "album"], description: () => s.X._({ id: "lrKTd0" }), icon: o.O, image: a, urlRegex: /^https?:\/\/open.spotify.com/, preferHtml: true };
  e.s(["f", 0, l], 333674);
  var u = e.i(500425);
  let h = { src: e.i(525771).default, width: 238, height: 238, blurWidth: 0, blurHeight: 0 }, p = { label: () => "StreamAlive", key: "embed.streamalive", description: () => s.X._({ id: "d0qSHh" }), icon: u.RN, image: h, urlRegex: /^https?:\/\/app\.streamalive\.com/, defaultDisplayStyle: "inline", inlineInteractive: true, categories: ["app"], iframeOptions: { allowPopups: true }, keywords: ["streamalive", "interactive", "engagement", "audience"] };
  e.s(["f", 0, p], 973077);
  let d = { src: e.i(453403).default, width: 512, height: 512, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAzUlEQVR42l3NuwqCcBQGcKMgakxqiSZpaSnoChFk0Y20UERSJLqYFCQ61WRTe+3h1tgjRENzQ49Qz9AoaP9jEOLwW77v4xysrVLh1pKOIwmfOHRYczzMVjKjW5kQnl6QQYe113S0WuLNfEyyEQc0cMUmS6IJHdbRKbiSK6bEF5QkrjiH5OmzYbc8rbIRd9DRqGCN5IwCLllqYm/diev7Uj8fp/I8/RsgrcUgVU4Ljwpi9HeriTwjIP8PkECdYTjQ0wahrk4H/AP3lcuTfQGrc1KvL65DwQAAAABJRU5ErkJggg==" }, c = { label: () => "Tally Form", key: "embed.tally", description: () => s.X._({ id: "Qzo1BZ" }), icon: u.RN, image: d, urlRegex: /^https?:\/\/tally.so/, defaultDisplayStyle: "inline", inlineInteractive: true, categories: ["form"], iframeOptions: { allowPopups: true } };
  e.s(["f", 0, c], 96500);
  let f = { src: e.i(297834).default, width: 256, height: 256, blurWidth: 0, blurHeight: 0 }, m = /\/video\/(\d+)/, g = { label: () => "TikTok", key: "video.tiktok", icon: o.L, image: f, urlRegex: /^https?:\/\/www.tiktok.com/, defaultDisplayStyle: "inline", iframeOptions: { allowPopups: true }, preferHtml: true, rewriteEmbedUrl(e2) {
    let t2 = e2.match(m)?.[1];
    return t2 ? `https://www.tiktok.com/embed/v2/${t2}` : e2;
  }, keywords: ["tiktok", "video", "social"], minWidth: "325px", maxWidth: "325px" };
  e.s(["f", 0, g], 147455);
  let y = { src: e.i(907402).default, width: 1110, height: 1110, blurWidth: 0, blurHeight: 0 }, b = { key: "embed.twitter", label: () => "Tweet", icon: o.x, image: y, urlRegex: /^https?:\/\/(www\.)?twitter\.com/, keywords: ["twitter", "tweet"], preferHtml: true, defaultDisplayStyle: "inline", inlineInteractive: true };
  e.s(["f", 0, b], 829254);
  let v = { src: e.i(111539).default, width: 800, height: 800, blurWidth: 0, blurHeight: 0 }, w = { label: () => "Typeform", key: "embed.typeform", description: () => s.X._({ id: "yjYR46" }), icon: t.RN, image: v, urlRegex: /^https?:\/\/([a-z0-9]*\.)?typeform\.com/, defaultDisplayStyle: "inline", inlineInteractive: true, categories: ["form"], iframeOptions: { allowPopups: true }, keywords: ["typeform", "form", "survey", "questionnaire"] };
  e.s(["f", 0, w], 213507);
}, 288058, (e) => {
  "use strict";
  var t = e.i(277395), i = e.i(408122);
  let r = { src: e.i(275648).default, width: 24, height: 24, blurWidth: 0, blurHeight: 0 }, s = { key: "image.unsplash", featureFlag: "unsplashImageSearch", label: () => i.X._({ id: "olwQVc", values: { UNSPLASH_PROPER_NOUN: "Unsplash" } }), description: () => i.X._({ id: "SDSvdl" }), icon: t.M, image: r, keywords: ["stock", "photo", "photography", "image", "unsplash"], resizeToFit: true };
  e.s(["f", 0, s], 288058);
}, 95690, 188439, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = { key: e.i(160396).k, featureFlag: "videoUpload", label: () => i.X._({ id: "S70Tj9" }), icon: t.yf, description: () => i.X._({ id: "ILL2Cf" }), keywords: ["video", "upload", "mp4", "webm", "mov"], categories: ["video"], resizeToFit: true };
  e.s(["f", 0, r], 95690);
  var s = e.i(277395);
  let n = { src: e.i(883506).default, width: 48, height: 48, blurWidth: 0, blurHeight: 0 }, o = { key: "video.vimeo", label: () => i.X._({ id: "M1Uyl1" }), icon: s.P, image: n, urlRegex: /^https?:\/\/(player\.)?vimeo\.com/, keywords: ["vimeo", "video"] };
  e.s(["f", 0, o], 188439);
}, 68779, (e) => {
  "use strict";
  var t = e.i(500425), i = e.i(408122);
  let r = { key: "image.web", label: () => i.X._({ id: "coorYU" }), icon: t.CL, keywords: ["image", "photo", "pic"], description: () => i.X._({ id: "NMbF1d" }), resizeToFit: true };
  e.s(["f", 0, r]);
}, 136234, (e) => {
  "use strict";
  let t = { square: "1:1", landscape: "16:9", portrait: "3:4", portrait4x5: "4:5", portrait9x16: "9:16", landscape4x3: "4:3", landscape16x9: "16:9" }, i = ["Public", "Share", "ShareCommercially", "All"];
  e.s(["Y", 0, "square", "R", 0, function(e2) {
    return t[e2];
  }, "f", 0, function(e2) {
    return i.includes(e2);
  }, "S", 0, function(e2) {
    return void 0 !== e2 && e2 in t ? e2 : Object.keys(t).find((i2) => t[i2] === e2);
  }]);
}, 312965, (e) => {
  "use strict";
  var t = e.i(204708), i = e.i(136234);
  let r = (e2) => {
    if (e2.height > e2.width) {
      let t2 = e2.height / e2.width;
      return t2 >= 1.7 ? "portrait9x16" : t2 >= 1.2 && t2 < 1.3 ? "portrait4x5" : "portrait";
    }
    if (e2.height < e2.width) {
      let t2 = e2.width / e2.height;
      return t2 >= 1.3 && t2 < 1.4 ? "landscape4x3" : "landscape";
    }
    return "square";
  };
  e.s(["a", 0, r, "I", 0, (e2) => {
    if (e2.meta && e2.meta.width && e2.meta.height) return r(e2.meta);
    if (e2.aiParams) {
      let t2 = e2.aiParams, s = (0, i.S)(t2.aspectRatio);
      if (s) return s;
      if (t2.width && t2.height) return r({ width: t2.width, height: t2.height });
    }
    return i.Y;
  }, "l", 0, (e2) => ("image.ai-generated" === e2.source || "image.ai-image-card" === e2.source ? e2.aiParams?.prompt : e2.query) || e2.meta?.description || e2.meta?.alt_description || e2.meta?.title || e2.meta?.snippet || e2.meta?.tags?.join(", "), "Q", 0, (e2, i2, r2) => {
    let s = { src: e2.imageUrl, tempUrl: e2.thumbnailUrl, meta: { height: e2.height, width: e2.width, description: e2.description, alt_description: e2.altDescription, title: e2.title, snippet: e2.snippet }, query: i2, source: t.P[r2], attributionUrl: "web" === r2 && e2.attributionUrl ? e2.attributionUrl : null };
    return "aiGenerated" === r2 && (s.aiParams = { prompt: e2.aiPrompt, height: e2.height, width: e2.width, model: e2.aiModel, stylePreset: e2.aiStylePreset }), s;
  }]);
}, 180078, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(606004);
  e.s(["f", 0, (e2) => (r) => {
    let { isInOfflineMode: s } = (0, i.f)();
    return s ? null : (0, t.jsx)(e2, { ...r });
  }]);
}, 258518, (e) => {
  "use strict";
  var t = e.i(275885), i = e.i(367792);
  let r = {}, s = {}, n = async (e2) => {
    let t2 = r[e2];
    return t2 && new Date(t2.expires) - 3e5 > Date.now() ? t2 : (s[e2] ??= o(e2).finally(() => {
      delete s[e2];
    }), s[e2]);
  }, o = async (e2) => {
    let s2, n2;
    try {
      s2 = await fetch(`${i.S.API_HOST}/media/transloadit/signature`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ templateId: e2 }) });
    } catch {
      throw Error("Could not get Transloadit signature: request failed");
    }
    if (!s2.ok) throw Error(`Could not get Transloadit signature: HTTP ${s2.status}`);
    try {
      n2 = await s2.json();
    } catch {
      throw Error("Could not get Transloadit signature: invalid JSON");
    }
    let { signature: o2, expires: a } = n2;
    if (!o2 || !a) throw Error("Could not get Transloadit signature: missing fields");
    let { authKey: l } = n2;
    if (!l) {
      let e3 = Error("Could not get Transloadit signature: the API returned no authKey");
      throw t.y(e3), e3;
    }
    return r[e2] = { signature: o2, expires: a, authKey: l }, r[e2];
  };
  e.s(["f", 0, n]);
}, 669288, (e) => {
  "use strict";
  var t = e.i(408122), i = e.i(507535);
  let r = ["application/pdf"], s = ["pdf"], n = ["application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.ms-powerpoint"], o = ["pptx", "ppt"], a = ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword"], l = ["docx", "doc"], u = "image/", h = ["jpg", "jpeg", "png", "gif", "webp", "svg"], p = ["text/csv", "application/csv"], d = ["csv"], c = ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel"], f = ["xlsx", "xls"], m = ["text/markdown"], g = ["md", "markdown", "mdx"], y = ["otf", "ttf"];
  function b(e2) {
    if (!e2) return "";
    let t2 = e2.toLowerCase();
    return t2.includes(".") ? (0, i.default)(t2.split(".")) || "" : t2;
  }
  function v(e2, t2, i2, r2) {
    if (e2 && i2.includes(e2)) return true;
    let s2 = b(t2);
    return r2.includes(s2);
  }
  let w = (e2, t2) => v(e2, t2, r, s), _ = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml" }, k = (e2, t2) => v(e2, t2, p, d);
  e.s(["e", 0, l, "Q", 0, a, "r", 0, h, "U", 0, u, "d", 0, s, "q", 0, r, "l", 0, o, "a", 0, n, "L", 0, (e2, i2 = 2) => {
    let r2 = [t.X._({ id: "fThVxs" }), t.X._({ id: "mEV6m3" }), t.X._({ id: "lDTCKO" }), t.X._({ id: "8s03x7" }), t.X._({ id: "GBDgtV" }), t.X._({ id: "2wy2hj" }), t.X._({ id: "nr6UkK" }), t.X._({ id: "ld54kA" }), t.X._({ id: "kk90ct" })];
    if (!+e2) return `0 ${r2[0]}`;
    let s2 = Math.floor(Math.log(e2) / Math.log(1024));
    return `${parseFloat((e2 / Math.pow(1024, s2)).toFixed(i2 < 0 ? 0 : i2))} ${r2[s2]}`;
  }, "i", 0, (e2, t2) => w(e2, t2) ? "PDF" : v(e2, t2, a, l) ? "DOCX" : v(e2, t2, n, o) ? "PPTX" : k(e2, t2) ? "CSV" : v(e2, t2, c, f) ? "XLSX" : v(e2, t2, m, g) ? "MD" : "FILE", "D", 0, (e2) => e2.name && (0, i.default)(e2.name.split(".")) || "", "n", 0, (e2) => {
    let t2 = _[b(e2)];
    return t2 || "image/jpeg";
  }, "N", 0, (e2, t2) => w(e2, t2) || v(e2, t2, a, l) || v(e2, t2, n, o), "f", 0, (e2, t2) => y.includes(b(t2)), "o", 0, (e2, t2) => e2?.startsWith(u) || h.includes(b(t2)), "t", 0, w, "b", 0, k]);
}, 261442, (e) => {
  "use strict";
  e.s(["F", 0, (e2) => {
    e2.preventDefault(), e2.stopPropagation();
  }, "L", 0, (e2) => e2.preventDefault(), "E", 0, (e2) => e2.preventDefault(), "z", 0, (e2) => e2.stopPropagation()]);
}, 501313, (e) => {
  "use strict";
  var t, i, r = e.i(350461);
  let s = new class e2 {
    constructor(t2) {
      let i2 = this;
      i2._currentContext = t2 ? new Map(t2) : /* @__PURE__ */ new Map(), i2.getValue = (e3) => i2._currentContext.get(e3), i2.setValue = (t3, r2) => {
        let s2 = new e2(i2._currentContext);
        return s2._currentContext.set(t3, r2), s2;
      }, i2.deleteValue = (t3) => {
        let r2 = new e2(i2._currentContext);
        return r2._currentContext.delete(t3), r2;
      };
    }
  }(), n = "1.9.1", o = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/, a = (function(e2) {
    let t2 = /* @__PURE__ */ new Set([e2]), i2 = /* @__PURE__ */ new Set(), r2 = e2.match(o);
    if (!r2) return () => false;
    let s2 = { major: +r2[1], minor: +r2[2], patch: +r2[3], prerelease: r2[4] };
    if (null != s2.prerelease) return function(t3) {
      return t3 === e2;
    };
    function n2(e3) {
      return i2.add(e3), false;
    }
    return function(e3) {
      if (t2.has(e3)) return true;
      if (i2.has(e3)) return false;
      let r3 = e3.match(o);
      if (!r3) return n2(e3);
      let a2 = { major: +r3[1], minor: +r3[2], patch: +r3[3], prerelease: r3[4] };
      if (null != a2.prerelease || s2.major !== a2.major) return n2(e3);
      if (0 === s2.major) return s2.minor === a2.minor && s2.patch <= a2.patch ? (t2.add(e3), true) : n2(e3);
      return s2.minor <= a2.minor ? (t2.add(e3), true) : n2(e3);
    };
  })(n), l = n.split(".")[0], u = /* @__PURE__ */ Symbol.for(`opentelemetry.js.api.${l}`), h = "object" == typeof globalThis ? globalThis : "object" == typeof self ? self : "object" == typeof window ? window : e.g;
  function p(e2, t2, i2, r2 = false) {
    var s2;
    let o2 = h[u] = null != (s2 = h[u]) ? s2 : { version: n };
    if (!r2 && o2[e2]) {
      let t3 = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e2}`);
      return i2.error(t3.stack || t3.message), false;
    }
    if (o2.version !== n) {
      let t3 = Error(`@opentelemetry/api: Registration of version v${o2.version} for ${e2} does not match previously registered API v${n}`);
      return i2.error(t3.stack || t3.message), false;
    }
    return o2[e2] = t2, i2.debug(`@opentelemetry/api: Registered a global for ${e2} v${n}.`), true;
  }
  function d(e2) {
    var t2, i2;
    let r2 = null == (t2 = h[u]) ? void 0 : t2.version;
    if (r2 && a(r2)) return null == (i2 = h[u]) ? void 0 : i2[e2];
  }
  function c(e2, t2) {
    t2.debug(`@opentelemetry/api: Unregistering a global for ${e2} v${n}.`);
    let i2 = h[u];
    i2 && delete i2[e2];
  }
  class f {
    constructor(e2) {
      this._namespace = e2.namespace || "DiagComponentLogger";
    }
    debug(...e2) {
      return m("debug", this._namespace, e2);
    }
    error(...e2) {
      return m("error", this._namespace, e2);
    }
    info(...e2) {
      return m("info", this._namespace, e2);
    }
    warn(...e2) {
      return m("warn", this._namespace, e2);
    }
    verbose(...e2) {
      return m("verbose", this._namespace, e2);
    }
  }
  function m(e2, t2, i2) {
    let r2 = d("diag");
    if (r2) return r2[e2](t2, ...i2);
  }
  (t = i || (i = {}))[t.NONE = 0] = "NONE", t[t.ERROR = 30] = "ERROR", t[t.WARN = 50] = "WARN", t[t.INFO = 60] = "INFO", t[t.DEBUG = 70] = "DEBUG", t[t.VERBOSE = 80] = "VERBOSE", t[t.ALL = 9999] = "ALL";
  class g {
    static instance() {
      return this._instance || (this._instance = new g()), this._instance;
    }
    constructor() {
      function e2(e3) {
        return function(...t3) {
          let i2 = d("diag");
          if (i2) return i2[e3](...t3);
        };
      }
      let t2 = this;
      t2.setLogger = (e3, r2 = { logLevel: i.INFO }) => {
        var s2, n2, o2;
        if (e3 === t2) {
          let e4 = Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
          return t2.error(null != (s2 = e4.stack) ? s2 : e4.message), false;
        }
        "number" == typeof r2 && (r2 = { logLevel: r2 });
        let a2 = d("diag"), l2 = (function(e4, t3) {
          function r3(i2, r4) {
            let s3 = t3[i2];
            return "function" == typeof s3 && e4 >= r4 ? s3.bind(t3) : function() {
            };
          }
          return e4 < i.NONE ? e4 = i.NONE : e4 > i.ALL && (e4 = i.ALL), t3 = t3 || {}, { error: r3("error", i.ERROR), warn: r3("warn", i.WARN), info: r3("info", i.INFO), debug: r3("debug", i.DEBUG), verbose: r3("verbose", i.VERBOSE) };
        })(null != (n2 = r2.logLevel) ? n2 : i.INFO, e3);
        if (a2 && !r2.suppressOverrideMessage) {
          let e4 = null != (o2 = Error().stack) ? o2 : "<failed to generate stacktrace>";
          a2.warn(`Current logger will be overwritten from ${e4}`), l2.warn(`Current logger will overwrite one already registered from ${e4}`);
        }
        return p("diag", l2, t2, true);
      }, t2.disable = () => {
        c("diag", t2);
      }, t2.createComponentLogger = (e3) => new f(e3), t2.verbose = e2("verbose"), t2.debug = e2("debug"), t2.info = e2("info"), t2.warn = e2("warn"), t2.error = e2("error");
    }
  }
  let y = "context", b = new class {
    active() {
      return s;
    }
    with(e2, t2, i2, ...r2) {
      return t2.call(i2, ...r2);
    }
    bind(e2, t2) {
      return t2;
    }
    enable() {
      return this;
    }
    disable() {
      return this;
    }
  }();
  class v {
    static getInstance() {
      return this._instance || (this._instance = new v()), this._instance;
    }
    setGlobalContextManager(e2) {
      return p(y, e2, g.instance());
    }
    active() {
      return this._getContextManager().active();
    }
    with(e2, t2, i2, ...r2) {
      return this._getContextManager().with(e2, t2, i2, ...r2);
    }
    bind(e2, t2) {
      return this._getContextManager().bind(e2, t2);
    }
    _getContextManager() {
      return d(y) || b;
    }
    disable() {
      this._getContextManager().disable(), c(y, g.instance());
    }
  }
  let w = v.getInstance(), _ = { get(e2, t2) {
    if (null != e2) return e2[t2];
  }, keys: (e2) => null == e2 ? [] : Object.keys(e2) }, k = { set(e2, t2, i2) {
    null != e2 && (e2[t2] = i2);
  } }, S = /* @__PURE__ */ Symbol.for("OpenTelemetry Baggage Key");
  function P(e2) {
    return e2.getValue(S) || void 0;
  }
  function O() {
    return P(v.getInstance().active());
  }
  function C(e2, t2) {
    return e2.setValue(S, t2);
  }
  function E(e2) {
    return e2.deleteValue(S);
  }
  class A {
    constructor(e2) {
      this._entries = e2 ? new Map(e2) : /* @__PURE__ */ new Map();
    }
    getEntry(e2) {
      let t2 = this._entries.get(e2);
      if (t2) return Object.assign({}, t2);
    }
    getAllEntries() {
      return Array.from(this._entries.entries());
    }
    setEntry(e2, t2) {
      let i2 = new A(this._entries);
      return i2._entries.set(e2, t2), i2;
    }
    removeEntry(e2) {
      let t2 = new A(this._entries);
      return t2._entries.delete(e2), t2;
    }
    removeEntries(...e2) {
      let t2 = new A(this._entries);
      for (let i2 of e2) t2._entries.delete(i2);
      return t2;
    }
    clear() {
      return new A();
    }
  }
  function x(e2 = {}) {
    return new A(new Map(Object.entries(e2)));
  }
  g.instance();
  let T = "propagation", F = new class {
    inject(e2, t2) {
    }
    extract(e2, t2) {
      return e2;
    }
    fields() {
      return [];
    }
  }(), R = class e2 {
    constructor() {
      this.createBaggage = x, this.getBaggage = P, this.getActiveBaggage = O, this.setBaggage = C, this.deleteBaggage = E;
    }
    static getInstance() {
      return this._instance || (this._instance = new e2()), this._instance;
    }
    setGlobalPropagator(e3) {
      return p(T, e3, g.instance());
    }
    inject(e3, t2, i2 = k) {
      return this._getGlobalPropagator().inject(e3, t2, i2);
    }
    extract(e3, t2, i2 = _) {
      return this._getGlobalPropagator().extract(e3, t2, i2);
    }
    fields() {
      return this._getGlobalPropagator().fields();
    }
    disable() {
      c(T, g.instance());
    }
    _getGlobalPropagator() {
      return d(T) || F;
    }
  }.getInstance();
  var U = e.i(650292);
  let D = async (t2, i2) => {
    if ((0, U.J)()) {
      if (!r.default.env.SYSTEM_TO_SYSTEM_SECRET) throw Error("[vercelIsomorphicFetch] SYSTEM_TO_SYSTEM_SECRET is not set on the server.");
      let { buildSystemToSystemToken: s2 } = await e.A(525824), n2 = s2("gamma-api"), o2 = i2?.headers || {};
      return R.inject(w.active(), o2), (function(e2, t3) {
        let i3 = e2.startsWith("https://api.gamma.app/") || e2.startsWith("https://api.staging.gamma.app/") || e2.startsWith("https://ai.api.gamma.app/") || e2.startsWith("https://ai.api.staging.gamma.app/"), s3 = (0, U.J)() && i3 ? r.default.env.GAMMA_VERCEL_SERVICE_TOKEN : void 0;
        if (!s3) return fetch(e2, t3);
        let n3 = new Headers(t3.headers);
        return n3.set("X-Gamma-Service-Token", s3), fetch(e2, { ...t3, headers: n3, redirect: "error" });
      })(t2, { ...i2, credentials: "omit", headers: { ...o2, Authorization: `Bearer ${n2}`, "User-Agent": "gamma/vercel-api" } });
    }
    return fetch(t2, i2);
  };
  e.s(["f", 0, D], 501313);
}, 292270, (e, t, i) => {
  "use strict";
  var r = e.e && e.e.__importDefault || function(e2) {
    return e2 && e2.__esModule ? e2 : { default: e2 };
  };
  Object.defineProperty(i, "__esModule", { value: true }), i.SvgSanitizationError = i.SVG_NAMESPACE = void 0, i.sanitizeSvg = function(e2) {
    let t2;
    f(e2), s.default.addHook("uponSanitizeAttribute", g), s.default.addHook("uponSanitizeElement", y), s.default.addHook("afterSanitizeElements", b);
    try {
      t2 = s.default.sanitize(e2, { ALLOWED_TAGS: [...n, ...o, "#text"], ALLOWED_ATTR: [...h, ...l], ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false, ADD_URI_SAFE_ATTR: ["href", "xlink:href"], KEEP_CONTENT: false });
    } finally {
      s.default.removeHook("uponSanitizeAttribute", g), s.default.removeHook("uponSanitizeElement", y), s.default.removeHook("afterSanitizeElements", b);
    }
    if (!/<svg[\s>]/.test(t2)) throw new c("Invalid SVG");
    return f(t2), t2;
  }, i.looksLikeSvg = function(e2) {
    let t2 = e2.search(/<svg[\s>]/i);
    if (t2 < 0) return false;
    let i2 = e2.slice(0, t2).replace(/^\uFEFF/, "").trim();
    for (; i2; ) {
      let e3 = i2.match(/^(?:<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->|<!doctype[\s\S]*?>)/i);
      if (!e3) return false;
      i2 = i2.slice(e3[0].length).trim();
    }
    return true;
  };
  let s = r(e.r(277051));
  i.SVG_NAMESPACE = "http://www.w3.org/2000/svg";
  let n = ["svg", "g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "text", "tspan", "defs", "linearGradient", "radialGradient", "stop", "clipPath", "mask", "pattern", "marker", "use", "image", "title", "desc", "symbol", "style"], o = ["animate", "animateTransform", "animateMotion", "set", "mpath"], a = new Set(o.map((e2) => e2.toLowerCase())), l = ["attributeName", "attributeType", "type", "from", "to", "by", "values", "dur", "begin", "end", "min", "max", "restart", "repeatCount", "repeatDur", "calcMode", "keyTimes", "keySplines", "keyPoints", "additive", "accumulate", "path", "rotate", "origin"], u = /* @__PURE__ */ new Set(["x", "y", "dx", "dy", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "fx", "fy", "fr", "d", "points", "width", "height", "offset", "transform", "gradientTransform", "patternTransform", "fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "opacity", "visibility", "display", "color", "stop-color", "stop-opacity"]), h = ["id", "xmlns", "xmlns:xlink", "viewBox", "width", "height", "x", "y", "dx", "dy", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "fx", "fy", "fr", "d", "points", "fill", "fill-rule", "fill-opacity", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-miterlimit", "dominant-baseline", "paint-order", "vector-effect", "display", "visibility", "opacity", "class", "style", "transform", "preserveAspectRatio", "gradientUnits", "gradientTransform", "spreadMethod", "patternUnits", "patternContentUnits", "patternTransform", "clipPathUnits", "maskUnits", "maskContentUnits", "markerWidth", "markerHeight", "markerUnits", "refX", "refY", "orient", "marker-start", "marker-mid", "marker-end", "offset", "stop-color", "stop-opacity", "clip-path", "clip-rule", "mask", "href", "xlink:href", "font-family", "font-size", "font-weight", "font-style", "letter-spacing", "text-anchor", "textLength", "lengthAdjust"], p = /* @__PURE__ */ new Set(["fill", "fill-rule", "fill-opacity", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-miterlimit", "dominant-baseline", "paint-order", "vector-effect", "display", "visibility", "color", "opacity", "stop-color", "stop-opacity", "clip-path", "clip-rule", "mask", "marker-start", "marker-mid", "marker-end", "transform", "font-family", "font-size", "font-weight", "font-style", "letter-spacing", "text-anchor"]), d = /^data:image\/(?:png|jpe?g|gif|webp);base64,/i;
  class c extends Error {
    constructor(e2) {
      super(e2), this.name = "SvgSanitizationError";
    }
  }
  function f(e2) {
    var t2;
    let i2 = (function(e3) {
      var t3;
      let i3 = [];
      for (let r3 of e3.matchAll(/=\s*(?:"([^"]*)"|'([^']*)')/g)) i3.push(null != (t3 = r3[1]) ? t3 : r3[2]);
      for (let t4 of e3.matchAll(/<style[^>]*>([\s\S]*?)<\/style\s*>/gi)) i3.push(t4[1]);
      return i3.join("\n");
    })(e2).replace(/\\(?:([0-9a-f]{1,6})(?:\r\n|[ \t\r\n\f])?|(\r\n|[\r\n\f])|([\s\S]))/gi, (e3, t3, i3, r3) => {
      if (t3) {
        let e4 = parseInt(t3, 16);
        return 0 === e4 || e4 > 1114111 || e4 >= 55296 && e4 <= 57343 ? "\uFFFD" : String.fromCodePoint(e4);
      }
      return i3 ? "" : null != r3 ? r3 : "";
    }), r2 = (null != (t2 = i2.match(/data:[^"')\s]*/gi)) ? t2 : []).some((e3) => !d.test(e3));
    if (/(?:javascript:|@import)/i.test(i2) || /image-set\s*\(/i.test(i2) || r2 || /url\((?!\s*['"]?\s*(?:#|data:image\/))/i.test(i2) || /(?:href|xlink:href)\s*=\s*['"](?!#|data:image\/)/i.test(e2)) throw new c("SVG contains external resources");
  }
  function m(e2) {
    return e2.split(";").map((e3) => {
      let t2 = e3.indexOf(":");
      if (t2 < 0) return "";
      let i2 = e3.slice(0, t2).trim().toLowerCase(), r2 = e3.slice(t2 + 1).trim();
      return p.has(i2) && r2 ? `${i2}:${r2}` : "";
    }).filter(Boolean).join(";");
  }
  i.SvgSanitizationError = c;
  let g = (e2, t2) => {
    "style" === t2.attrName && (t2.attrValue = m(t2.attrValue));
  }, y = (e2, t2) => {
    var i2, r2;
    if ("style" === t2.tagName && e2.childNodes.forEach((e3) => {
      var t3;
      e3.nodeValue = (null != (t3 = e3.nodeValue) ? t3 : "").replace(/\{([^{}]*)\}/g, (e4, t4) => `{${m(t4)}}`);
    }), ("use" === t2.tagName || "mpath" === t2.tagName) && e2.nodeType === e2.ELEMENT_NODE) {
      let t3 = null != (i2 = e2.getAttribute("href")) ? i2 : e2.getAttribute("xlink:href");
      t3 && !t3.startsWith("#") && (e2.removeAttribute("href"), e2.removeAttribute("xlink:href"));
    }
    if (a.has(t2.tagName) && e2.nodeType === e2.ELEMENT_NODE) {
      let t3 = e2.getAttribute("attributeName");
      null === t3 || u.has(t3) || null == (r2 = e2.parentNode) || r2.removeChild(e2);
    }
  }, b = (e2) => {
    e2.nodeType !== e2.ELEMENT_NODE || "svg" !== e2.localName || e2.hasAttribute("xmlns") || e2.setAttribute("xmlns", i.SVG_NAMESPACE);
  };
}]);
