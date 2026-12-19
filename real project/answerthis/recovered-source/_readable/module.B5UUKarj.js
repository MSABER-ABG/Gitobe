var m = typeof window < "u" ? window : void 0, ke = typeof globalThis < "u" ? globalThis : m, pe = ke?.navigator, k = ke?.document, re = ke?.location, Hr = ke?.fetch, er = ke != null && ke.XMLHttpRequest && "withCredentials" in new ke.XMLHttpRequest() ? ke.XMLHttpRequest : void 0, cn = ke?.AbortController, Sl = ke?.CompressionStream, Fe = pe?.userAgent;
function Ia() {
  return !(!m || m.navigator.onLine === false);
}
var Qt = typeof globalThis < "u" ? globalThis : m;
Qt && typeof self > "u" && (Qt.self = Qt), Qt && typeof File > "u" && (Qt.File = function() {
});
var T = m ?? {}, Z = { DEBUG: false, LIB_VERSION: "0.7.1", LIB_NAME: "browser-common" };
function dn(s, e, t, i, r, n, a) {
  try {
    var o = s[n](a), l = o.value;
  } catch (u) {
    return void t(u);
  }
  o.done ? e(l) : Promise.resolve(l).then(i, r);
}
function X(s) {
  return function() {
    var e = this, t = arguments;
    return new Promise(function(i, r) {
      var n = s.apply(e, t);
      function a(l) {
        dn(n, i, r, a, o, "next", l);
      }
      function o(l) {
        dn(n, i, r, a, o, "throw", l);
      }
      a(void 0);
    });
  };
}
function w() {
  return w = Object.assign ? Object.assign.bind() : function(s) {
    for (var e = 1; arguments.length > e; e++) {
      var t = arguments[e];
      for (var i in t) ({}).hasOwnProperty.call(t, i) && (s[i] = t[i]);
    }
    return s;
  }, w.apply(null, arguments);
}
function Ca(s, e) {
  if (s == null) return {};
  var t = {};
  for (var i in s) if ({}.hasOwnProperty.call(s, i)) {
    if (e.indexOf(i) !== -1) continue;
    t[i] = s[i];
  }
  return t;
}
var vn = (s) => {
  if (typeof s != "string") return s;
  try {
    return JSON.parse(s);
  } catch {
    return s;
  }
};
function pn(s) {
  return typeof s == "string" || s;
}
function fn(s) {
  return typeof s == "string" ? s : void 0;
}
var Pl = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"], We = (function(s) {
  return s.AnonymousId = "anonymous_id", s.DistinctId = "distinct_id", s.Props = "props", s.EnablePersonProcessing = "enable_person_processing", s.PersonMode = "person_mode", s.FeatureFlagDetails = "feature_flag_details", s.FeatureFlags = "feature_flags", s.FeatureFlagPayloads = "feature_flag_payloads", s.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", s.BootstrapFeatureFlags = "bootstrap_feature_flags", s.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", s.OverrideFeatureFlags = "override_feature_flags", s.Queue = "queue", s.AiQueue = "ai_queue", s.AiCaptureQueue = "ai_capture_queue", s.LogsQueue = "logs_queue", s.OptedOut = "opted_out", s.SessionId = "session_id", s.SessionStartTimestamp = "session_start_timestamp", s.SessionLastTimestamp = "session_timestamp", s.PersonProperties = "person_properties", s.GroupProperties = "group_properties", s.InstalledAppBuild = "installed_app_build", s.InstalledAppVersion = "installed_app_version", s.SessionReplay = "session_replay", s.PushRegistered = "push_registered", s.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", s.SurveyLastSeenDate = "survey_last_seen_date", s.SurveysSeen = "surveys_seen", s.Surveys = "surveys", s.RemoteConfig = "remote_config", s.FlagsEndpointWasHit = "flags_endpoint_was_hit", s.DeviceId = "device_id", s;
})({}), tr = (function(s) {
  return s.GZipJS = "gzip-js", s.Base64 = "base64", s;
})({}), Fl = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"], $l = ["token"], Il = 20, Aa = 1e3, Cl = 1e4, Al = "[Circular]", sr = "[Truncated]", gi = "[Unserializable]", Tl = "[Function]";
function Nt(s) {
  for (var e = "", t = 0; s.length > t; t++) {
    var i = s.charCodeAt(t);
    if (55296 > i || i > 56319) e += 56320 > i || i > 57343 ? s[t] : "\uFFFD";
    else {
      var r = s.charCodeAt(t + 1);
      56320 > r || r > 57343 ? e += "\uFFFD" : (e += s[t] + s[t + 1], t++);
    }
  }
  return e;
}
var Ol = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"], gn = function(s, e) {
  if (e === void 0 && (e = []), !s) return false;
  var t = s.toLowerCase();
  return Ol.concat(e).some((i) => {
    var r = i.toLowerCase();
    return t.indexOf(r) !== -1;
  });
};
function R(s, e) {
  return s.indexOf(e) !== -1;
}
var _i = function(s) {
  return s.trim();
}, ir = function(s) {
  return s.replace(/^\$/, "");
};
function Ta(s) {
  var e, t = [];
  return (e = JSON.stringify(s, function(i, r) {
    if (typeof r == "bigint") return r.toString();
    if (typeof r != "function" && typeof r != "symbol") {
      if (r instanceof Error) return { name: r.name, message: r.message, stack: r.stack };
      if (r && typeof r == "object") {
        for (; t.length > 0 && t[t.length - 1] !== this; ) t.pop();
        if (t.includes(r)) return "[Circular]";
        t.push(r);
      }
      return r;
    }
  })) !== null && e !== void 0 ? e : "null";
}
var Oa = Object.prototype, Ma = Oa.hasOwnProperty, mi = Oa.toString, O = Array.isArray || function(s) {
  return mi.call(s) === "[object Array]";
}, xe = (s) => typeof s == "function", G = (s) => s === Object(s) && !O(s), Le = (s) => {
  if (G(s)) {
    for (var e in s) if (Ma.call(s, e)) return false;
    return true;
  }
  return false;
}, b = (s) => s === void 0, H = (s) => mi.call(s) == "[object String]", ds = (s) => H(s) && s.trim().length === 0, le = (s) => s === null, D = (s) => b(s) || le(s), ue = (s) => mi.call(s) == "[object Number]" && s == s, Qe = (s) => ue(s) && s > 0, Se = (s) => mi.call(s) === "[object Boolean]", Ml = (s) => s instanceof FormData, Rl = (s) => R(Fl, s), Dl = (s) => R($l, s);
function Ra(s) {
  return s === null || typeof s != "object";
}
function zs(s, e) {
  return {}.toString.call(s) === "[object " + e + "]";
}
function Da(s) {
  switch ({}.toString.call(s)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object DOMError]":
    case "[object WebAssembly.Exception]":
      return true;
    default:
      return La(s, Error);
  }
}
function Vr(s) {
  return typeof Event < "u" && La(s, Event);
}
function La(s, e) {
  try {
    return s instanceof e;
  } catch {
    return false;
  }
}
var Ll = [true, "true", 1, "1", "yes"], xi = (s) => R(Ll, s), Nl = [false, "false", 0, "0", "no"];
function Je(s, e, t, i, r) {
  return e > t && (i.warn("min cannot be greater than max."), e = t), ue(s) ? s > t ? (i.warn(" cannot be  greater than max: " + t + ". Using max value instead."), t) : e > s ? (i.warn(" cannot be less than min: " + e + ". Using min value instead."), e) : s : (i.warn(" must be a number. using max or fallback. max: " + t + ", fallback: " + r), Je(r || t, e, t, i));
}
class jl {
  constructor(e) {
    this.C = {}, this.I = e.I, this.R = Je(e.bucketSize, 0, 100, e.A), this.O = Je(e.refillRate, 0, this.R, e.A), this.N = Je(e.refillInterval, 0, 864e5, e.A);
  }
  F(e, t) {
    var i = Math.floor((t - e.lastAccess) / this.N);
    i > 0 && (e.tokens = Math.min(e.tokens + i * this.O, this.R), e.lastAccess = e.lastAccess + i * this.N);
  }
  consumeRateLimit(e) {
    var t, i = Date.now(), r = String(e), n = this.C[r];
    return n ? this.F(n, i) : this.C[r] = n = { tokens: this.R, lastAccess: i }, n.tokens === 0 || (n.tokens--, n.tokens === 0 && ((t = this.I) == null || t.call(this, e)), n.tokens === 0);
  }
  stop() {
    this.C = {};
  }
}
var Me = "Mobile", Gs = "iOS", it = "Android", Vt = "Tablet", Na = it + " " + Vt, ja = "iPad", qa = "Apple", Ba = qa + " Watch", vs = "Safari", zt = "BlackBerry", Ha = "Samsung", Va = Ha + "Browser", za = Ha + " Internet", kt = "Chrome", ql = kt + " OS", Ga = kt + " " + Gs, zr = "Internet Explorer", Ua = zr + " " + Me, Gr = "Opera", Bl = Gr + " Mini", Ur = "Edge", Wa = "Microsoft " + Ur, jt = "Firefox", Ka = jt + " " + Gs, ms = "Nintendo", ys = "PlayStation", qt = "Xbox", Ja = it + " " + Me, Ya = Me + " " + vs, ls = "Windows", rr = ls + " Phone", _n = "Nokia", nr = "Ouya", Za = "Generic", Hl = Za + " " + Me.toLowerCase(), Qa = Za + " " + Vt.toLowerCase(), ar = "Konqueror", Xa = "Oculus Browser", Us = "Vivaldi", eo = "Yandex", Ws = "Whale", or = "DuckDuckGo", to = "Pale Moon", Ks = "Waterfox", ps = "Brave", Js = "Claude", Ys = "Codex", Zs = "ChatGPT", so = "Google Search App", se = "(\\d+(\\.\\d+)?)", ki = new RegExp("Version/" + se), Ei = new RegExp("(" + Js + "|" + Ys + "|" + Zs + ")\\/" + se), Vl = new RegExp(qt, "i"), zl = new RegExp(ys + " \\w+", "i"), Gl = new RegExp(ms + " \\w+", "i"), Wr = new RegExp(zt + "|PlayBook|BB10", "i"), Ul = { "NT3.51": "NT 3.11", "NT4.0": "NT 4.0", "5.0": "2000", 5.1: "XP", 5.2: "XP", "6.0": "Vista", 6.1: "7", 6.2: "8", 6.3: "8.1", 6.4: "10", "10.0": "10" }, io = function(s, e, t, i) {
  e = e || "";
  var r = (function(n) {
    return n != null && n.brave ? ps : null;
  })(t);
  return r || (i != null && i.detectGoogleSearchApp && R(s, "GSA/") ? so : R(s, " OPR/") && R(s, "Mini") ? Bl : R(s, " OPR/") ? Gr : Wr.test(s) ? zt : R(s, "IE" + Me) || R(s, "WPDesktop") ? Ua : R(s, "OculusBrowser") ? Xa : R(s, Va) ? za : R(s, Ur) || R(s, "Edg/") ? Wa : R(s, Us + "/") ? Us : R(s, "YaBrowser/") ? eo : R(s, Ws + "/") ? Ws : R(s, or + "/") || R(s, "Ddg/") ? or : R(s, Js + "/") ? Js : R(s, Ys + "/") ? Ys : R(s, Zs + "/") ? Zs : R(s, "FBIOS") ? "Facebook " + Me : R(s, "UCWEB") || R(s, "UCBrowser") ? "UC Browser" : R(s, "CriOS") ? Ga : R(s, "CrMo") || R(s, kt) ? kt : R(s, it) && R(s, vs) ? Ja : R(s, "FxiOS") ? Ka : R(s.toLowerCase(), ar.toLowerCase()) ? ar : R(s, ps + "/") ? ps : ((n, a) => a && R(a, qa) || (function(o) {
    return R(o, vs) && !R(o, kt) && !R(o, it);
  })(n))(s, e) ? R(s, Me) ? Ya : vs : R(s, "PaleMoon/") ? to : R(s, Ks + "/") ? Ks : R(s, jt) ? jt : R(s, "MSIE") || R(s, "Trident/") ? zr : R(s, "Gecko") ? jt : "");
}, Wl = { [Ua]: [new RegExp("rv:" + se)], [Wa]: [new RegExp(Ur + "?\\/" + se)], [kt]: [new RegExp("(" + kt + "|CrMo)\\/" + se)], [Ga]: [new RegExp("CriOS\\/" + se)], "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/" + se)], [vs]: [ki], [Ya]: [ki], [Gr]: [new RegExp("(Opera|OPR)\\/" + se)], [jt]: [new RegExp(jt + "\\/" + se)], [Ka]: [new RegExp("FxiOS\\/" + se)], [ar]: [new RegExp("Konqueror[:/]?" + se, "i")], [zt]: [new RegExp(zt + " " + se), ki], [Ja]: [new RegExp("android\\s" + se, "i")], [za]: [new RegExp(Va + "\\/" + se)], [Xa]: [new RegExp("OculusBrowser\\/" + se)], [Us]: [new RegExp(Us + "\\/" + se)], [eo]: [new RegExp("YaBrowser\\/" + se)], [Ws]: [new RegExp(Ws + "\\/" + se)], [ps]: [new RegExp(ps + "\\/" + se)], [Js]: [Ei], [Ys]: [Ei], [Zs]: [Ei], [or]: [new RegExp("(DuckDuckGo|Ddg)\\/" + se)], [to]: [new RegExp("PaleMoon\\/" + se)], [Ks]: [new RegExp(Ks + "\\/" + se)], [so]: [new RegExp("GSA\\/" + se)], [zr]: [new RegExp("(rv:|MSIE )" + se)], Mozilla: [new RegExp("rv:" + se)] }, Kl = function(s, e, t, i) {
  var r = io(s, e, t, i), n = Wl[r];
  if (b(n)) return null;
  for (var a = 0; n.length > a; a++) {
    var o = s.match(n[a]);
    if (o) return parseFloat(o[o.length - 2]);
  }
  return null;
}, mn = [[new RegExp(qt + "; " + qt + " (.*?)[);]", "i"), (s) => [qt, s && s[1] || ""]], [new RegExp(ms, "i"), [ms, ""]], [new RegExp(ys, "i"), [ys, ""]], [Wr, [zt, ""]], [new RegExp(ls, "i"), (s, e) => {
  if (/Phone/.test(e) || /WPDesktop/.test(e)) return [rr, ""];
  if (new RegExp(Me).test(e) && !/IEMobile\b/.test(e)) return [ls + " " + Me, ""];
  var t = /Windows NT ([0-9.]+)/i.exec(e);
  if (t && t[1]) {
    var i = Ul[t[1]] || "";
    return /arm/i.test(e) && (i = "RT"), [ls, i];
  }
  return [ls, ""];
}], [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (s) => s && s[3] ? [Gs, [s[3], s[4], s[5] || "0"].join(".")] : [Gs, ""]], [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (s) => {
  var e = "";
  return s && s.length >= 3 && (e = b(s[2]) ? s[3] : s[2]), ["watchOS", e];
}], [new RegExp("(" + it + " (\\d+)\\.(\\d+)\\.?(\\d+)?|" + it + ")", "i"), (s) => s && s[2] ? [it, [s[2], s[3], s[4] || "0"].join(".")] : [it, ""]], [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (s) => {
  var e = ["Mac OS X", ""];
  return s && s[1] && (e[1] = [s[1], s[2], s[3] || "0"].join(".")), e;
}], [/Mac/i, ["Mac OS X", ""]], [/CrOS/, [ql, ""]], [/Linux|debian/i, ["Linux", ""]]], ro = function(s) {
  for (var e = 0; mn.length > e; e++) {
    var t = mn[e], i = t[1], r = t[0].exec(s), n = r && (xe(i) ? i(r, s) : i);
    if (n) return n;
  }
  return ["", ""];
}, yn = function(s) {
  return Gl.test(s) ? ms : zl.test(s) ? ys : Vl.test(s) ? qt : new RegExp(nr, "i").test(s) ? nr : new RegExp("(" + rr + "|WPDesktop)", "i").test(s) ? rr : /iPad/.test(s) ? ja : /iPod/.test(s) ? "iPod Touch" : /iPhone/.test(s) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(s) ? Ba : Wr.test(s) ? zt : /(kobo)\s(ereader|touch)/i.test(s) ? "Kobo" : new RegExp(_n, "i").test(s) ? _n : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(s) || /(kf[a-z]+)( bui|\)).+silk\//i.test(s) ? "Kindle Fire" : /(Android|ZTE)/i.test(s) ? new RegExp(Me).test(s) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(s) || /pixel[\daxl ]{1,6}/i.test(s) && !/pixel c/i.test(s) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(s) || /lmy47v/i.test(s) && !/QTAQZ3/i.test(s) ? it : Na : new RegExp("(pda|" + Me + ")", "i").test(s) ? Hl : new RegExp(Vt, "i").test(s) && !new RegExp(Vt + " pc", "i").test(s) ? Qa : "";
}, Jl = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function bn(s, e) {
  return typeof (t = s) == "string" && Jl.test(t) ? s : e();
  var t;
}
function no(s, e) {
  var t = new Error(e);
  try {
    Object.defineProperty(t, "name", { value: s, writable: true, enumerable: true, configurable: true });
  } catch {
  }
  return t;
}
function ct(s) {
  return s && s.split("#")[0];
}
function Kr(s, e) {
  var t = setTimeout(s, e);
  return t?.unref && t?.unref(), t;
}
function wn(s, e, t) {
  return ao.apply(this, arguments);
}
function ao() {
  return (ao = X(function* (s, e, t) {
    var i;
    try {
      return yield Promise.race([s, new Promise((r, n) => {
        i = Kr(() => {
          try {
            t?.(), r();
          } catch (a) {
            n(a);
          }
        }, e);
      })]);
    } finally {
      clearTimeout(i);
    }
  })).apply(this, arguments);
}
var Xt, oo = "NativeGzipValidationError", lr = (s) => s.length >= 2 && s[0] === 31 && s[1] === 139, xn = (s, e) => s === tr.GZipJS || e === tr.GZipJS || e === "gzip", kn = (s) => !(!s || typeof s != "object") && ("name" in s ? String(s.name) : "") === "NotReadableError", Ps = (s) => {
  throw no(oo, "Native gzip produced invalid output: " + s);
}, Yl = (function() {
  var s = X(function* (e, t) {
    18 > e.size && Ps("too-short");
    var i = new Uint8Array(yield e.slice(0, 10).arrayBuffer());
    lr(i) && i[2] === 8 || Ps("invalid-header");
    var r = new DataView(yield e.slice(e.size - 8).arrayBuffer());
    r.getUint32(0, true) !== ((a) => {
      for (var o = (() => {
        if (Xt) return Xt;
        Xt = [];
        for (var h = 0; 256 > h; h++) {
          for (var c = h, d = 0; 8 > d; d++) c = 1 & c ? 3988292384 ^ c >>> 1 : c >>> 1;
          Xt[h] = c >>> 0;
        }
        return Xt;
      })(), l = 4294967295, u = 0; a.length > u; u++) l = o[255 & (l ^ a[u])] ^ l >>> 8;
      return (4294967295 ^ l) >>> 0;
    })(t) && Ps("invalid-crc");
    var n = t.length >>> 0;
    r.getUint32(4, true) !== n && Ps("invalid-size");
  });
  return function(e, t) {
    return s.apply(this, arguments);
  };
})();
function ur() {
  return ur = X(function* (s, e, t) {
    e === void 0 && (e = true);
    try {
      var i = new TextEncoder().encode(s), r = new globalThis.CompressionStream("gzip"), n = r.writable.getWriter(), a = n.write(i).then(() => n.close()).catch((function() {
        var u = X(function* (h) {
          try {
            yield n.abort(h);
          } catch {
          }
          throw h;
        });
        return function(h) {
          return u.apply(this, arguments);
        };
      })()), o = new Response(r.readable).blob(), l = (yield Promise.all([o, a]))[0];
      return yield Yl(l, i), l;
    } catch (u) {
      if (t != null && t.rethrow) throw u;
      return e && console.error("Failed to gzip compress data", u), null;
    }
  }), ur.apply(this, arguments);
}
var En = 9223372036854776e3, Zl = "9223372036854775808", Ql = {}.propertyIsEnumerable;
function Qs(s, e) {
  try {
    return lo(s, e, { ancestors: /* @__PURE__ */ new WeakSet(), remainingNodes: Cl }, 0);
  } catch {
    return [];
  }
}
function Jr(s, e, t, i) {
  if (0 >= t.remainingNodes) return { stringValue: sr };
  if (t.remainingNodes--, Se(s)) return { boolValue: s };
  if (typeof s == "bigint") return (function(l, u) {
    var h = l.toString(), c = BigInt(Zl);
    return l >= c || -c > l ? (u?.debug("Attribute " + h + " is outside the int64 range; encoding it as a string"), { stringValue: h }) : { intValue: h };
  })(s, e);
  if (typeof s == "number") {
    if (!Number.isFinite(s)) return { stringValue: String(s) };
    if (Number.isInteger(s)) {
      if (Number.isSafeInteger(s)) return { intValue: String(s) };
      if (typeof BigInt > "u") return { stringValue: String(s) };
      var r = BigInt(s).toString();
      return s >= En || -En > s ? (e?.debug("Attribute " + r + " is outside the int64 range; encoding it as a string"), { stringValue: r }) : { intValue: r };
    }
    return { doubleValue: s };
  }
  if (typeof s == "string") return { stringValue: Nt(s) };
  if (typeof s == "function") return { stringValue: Tl };
  if (typeof s == "symbol") return { stringValue: String(s) };
  if (typeof s == "object" && s !== null) {
    if (t.ancestors.has(s)) return { stringValue: Al };
    if (i >= Il) return { stringValue: sr };
    if (s instanceof Date) {
      var n = s.getTime(), a = Number.isFinite(n) ? s.toISOString() : String(s);
      return { stringValue: typeof a == "string" ? Nt(a) : String(a) };
    }
    t.ancestors.add(s);
    try {
      try {
        var o = s.toJSON;
        if (typeof o == "function") return Jr(o.call(s), e, t, i + 1);
      } catch {
      }
      return O(s) ? { arrayValue: { values: Xl(s, e, t, i + 1) } } : { kvlistValue: { values: lo(s, e, t, i + 1) } };
    } finally {
      t.ancestors.delete(s);
    }
  }
  return { stringValue: Nt(String(s)) };
}
function Xl(s, e, t, i) {
  for (var r = [], n = Math.min(s.length, Aa), a = 0; n > a && t.remainingNodes > 0; a++) try {
    var o = a in s ? s[a] : void 0;
    if (D(o)) continue;
    r.push(Jr(o, e, t, i));
  } catch {
    r.push({ stringValue: gi });
  }
  return s.length > a && r.push({ stringValue: sr }), r;
}
function lo(s, e, t, i) {
  var r = [];
  for (var n in s) if (Ql.call(s, n)) {
    if (!n) {
      e?.debug("Dropping an attribute with an empty key");
      continue;
    }
    if (r.length >= Aa || 0 >= t.remainingNodes) {
      e?.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
      break;
    }
    try {
      var a = s[n];
      if (le(a) || b(a)) continue;
      r.push({ key: Nt(n), value: Jr(a, e, t, i) });
    } catch {
      r.push({ key: Nt(n), value: { stringValue: gi } });
    }
  }
  return r;
}
function uo(s, e, t) {
  return w({}, s.resourceAttributes, { "service.name": s.serviceName || "unknown_service" }, s.environment && { "deployment.environment": s.environment }, s.serviceVersion && { "service.version": s.serviceVersion }, { "telemetry.sdk.name": e, "telemetry.sdk.version": t });
}
var Sn = { darwin: "macOS", win32: "Windows", linux: "Linux", android: "Android", freebsd: "FreeBSD", openbsd: "OpenBSD", sunos: "SunOS", aix: "AIX", "Mac OS X": "macOS" }, ho = { trace: { text: "TRACE", number: 1 }, debug: { text: "DEBUG", number: 5 }, info: { text: "INFO", number: 9 }, warn: { text: "WARN", number: 13 }, error: { text: "ERROR", number: 17 }, fatal: { text: "FATAL", number: 21 } }, eu = ho.info;
function tu(s) {
  try {
    return Nt(String(s));
  } catch {
    return gi;
  }
}
function su(s, e, t, i) {
  var r, n = ho[s.level || "info"] || eu, a = n.text, o = n.number, l = ((r = ue(i) ? i : void 0) === void 0 && (r = Date.now()), String(r) + "000000"), u = {};
  e.distinctId && (u.posthogDistinctId = e.distinctId), e.sessionId && (u.sessionId = e.sessionId), e.windowId && (u["window.id"] = e.windowId), D(e.sessionStartTimestamp) || (u.sessionStartTimestamp = String(e.sessionStartTimestamp)), D(e.lastActivityTimestamp) || (u.lastActivityTimestamp = String(e.lastActivityTimestamp)), e.currentUrl && (u["url.full"] = e.currentUrl), e.screenName && (u["screen.name"] = e.screenName), e.appState && (u["app.state"] = e.appState), e.activeFeatureFlags && e.activeFeatureFlags.length > 0 && (u.feature_flags = e.activeFeatureFlags);
  var h = w({}, u), c = s.attributes;
  if (c) {
    var d = [];
    try {
      d = Object.keys(c);
    } catch {
      d = [];
    }
    for (var p of d) {
      var v = void 0;
      try {
        v = c[p];
      } catch {
        v = gi;
      }
      Object.defineProperty(h, p, { value: v, enumerable: true, writable: true, configurable: true });
    }
  }
  var f = { timeUnixNano: l, observedTimeUnixNano: l, severityNumber: o, severityText: a, body: { stringValue: tu(s.body) }, attributes: Qs(h, t) };
  return s.trace_id && (f.traceId = s.trace_id), s.span_id && (f.spanId = s.span_id), b(s.trace_flags) || (f.flags = s.trace_flags), f;
}
function co(s, e, t) {
  return uo(s, e, t);
}
function vo(s, e, t, i) {
  return { resourceLogs: [{ resource: { attributes: Qs(e) }, scopeLogs: [{ scope: { name: t, version: i }, logRecords: s }] }] };
}
let iu = class {
  constructor(s, e, t, i, r, n, a) {
    var o;
    n === void 0 && (n = () => Promise.resolve()), this._instance = s, this.gn = e, this.A = t, this.Pn = i, this.Fn = r, this.Dn = n, this.$n = a, this.Nn = null, this.qn = 0, this.jn = 0, this.Bn = 0, this.Hn = 0, this.zn = 0, this.Un = false, this.Wn = e.maxBufferSize, this.Vn = Math.max((o = e.maxQueueSize) !== null && o !== void 0 ? o : e.maxBufferSize, e.maxBufferSize), this.Gn = e.flushIntervalMs, this.Zn = e.maxBatchRecordsPerPost, this.Qn = e.rateCapWindowMs, this.Jn = e.maxLogsPerInterval;
  }
  clearQueue() {
    this.jn++, this._instance.setPersistedProperty(We.LogsQueue, []);
  }
  reset() {
    this.Kn(), this.Hn = 0, this.zn = 0, this.Un = false, this.Bn = 0, this.Zn = this.gn.maxBatchRecordsPerPost;
  }
  onReconnect() {
    this.Bn = 0, this.Yn();
  }
  captureLog(s, e) {
    var t;
    if (!this._instance.isDisabled && !this._instance.optedOut && s != null && s.body) {
      var i = this.Xn(s);
      if (i !== null) if (i.body) {
        if (this.ts()) {
          var r = { record: su(i, (t = e?.context) !== null && t !== void 0 ? t : this.Pn(), this.A, e?.occurredAtMs) };
          this.Fn(() => this.es(r));
        }
      } else this.A.info("Log was rejected in beforeSend function");
    }
  }
  Xn(s) {
    var e = this.gn.beforeSend;
    if (!e) return s;
    var t = O(e) ? e : [e], i = s;
    for (var r of t) try {
      var n = r(i);
      if (!n) return this.A.info("Log was rejected in beforeSend function"), null;
      i = n;
    } catch (a) {
      return this.A.error("Error in beforeSend function for log:", a), null;
    }
    return i;
  }
  ts() {
    if (this.Jn === void 0) return true;
    var s = Date.now(), e = s - this.Hn;
    return this.Qn > e && e >= 0 || (this.Hn = s, this.zn = 0, this.Un = false), this.Jn > this.zn ? (this.zn++, true) : (this.Un || (this.A.warn("captureLog dropping logs: exceeded " + this.Jn + " logs per " + this.Qn + "ms"), this.Un = true), false);
  }
  flush() {
    var s = this;
    return X(function* () {
      if (!s._instance.isDisabled) return s.Nn || (s.Nn = s.rs().finally(() => {
        s.Nn = null;
      })), s.Nn;
    })();
  }
  rs() {
    var s = this;
    return X(function* () {
      var e;
      s.Kn();
      var t = (e = s._instance.getPersistedProperty(We.LogsQueue)) !== null && e !== void 0 ? e : [];
      if (t.length !== 0) for (var i = t.length, r = 0; t.length > 0 && i > r; ) {
        var n, a, o = s.jn;
        s.qn = 0;
        var l = Math.min(t.length, s.Zn), u = t.slice(0, l), h = vo(u.map((d) => d.record), s.ns(), (n = s.$n) !== null && n !== void 0 ? n : s._instance.getLibraryId(), s._instance.getLibraryVersion()), c = yield s._instance.ss(h);
        if (s.jn !== o) return;
        if (c.kind === "too-large" && u.length > 1) s.Zn = Math.max(1, Math.floor(u.length / 2)), s.A.warn("Received 413 when sending logs batch of size " + u.length + ", reducing batch size to " + s.Zn);
        else if (c.kind === "retry-later" || (c.kind === "too-large" ? s.A.warn("Dropping a single log record after 413 with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : c.kind === "ok" && s.gn.maxBatchRecordsPerPost > s.Zn && (s.Zn = Math.min(s.gn.maxBatchRecordsPerPost, s.Zn + 1)), yield s.os(u.length), t = (a = s._instance.getPersistedProperty(We.LogsQueue)) !== null && a !== void 0 ? a : [], r += u.length, c.kind === "fatal")) throw c.error;
      }
    })();
  }
  os(s) {
    var e = this;
    return X(function* () {
      var t, i = Math.max(0, s - e.qn), r = (t = e._instance.getPersistedProperty(We.LogsQueue)) !== null && t !== void 0 ? t : [];
      e._instance.setPersistedProperty(We.LogsQueue, r.slice(i)), yield e.Dn();
    })();
  }
  ns() {
    return co(this.gn, this._instance.getLibraryId(), this._instance.getLibraryVersion());
  }
  es(s) {
    var e;
    if (!this._instance.optedOut) {
      var t = (e = this._instance.getPersistedProperty(We.LogsQueue)) !== null && e !== void 0 ? e : [];
      this.Vn > t.length || (t.shift(), this.qn++, this.A.info("Logs queue is full, dropping oldest record.")), t.push(s), this._instance.setPersistedProperty(We.LogsQueue, t), this.Wn > t.length ? this.ls() : this.Yn();
    }
  }
  ls(s) {
    s === void 0 && (s = this.Gn), this.us || (this.us = Kr(() => {
      this.us = void 0, this.Yn();
    }, s));
  }
  hs() {
    var s = Math.min(Math.max(0, this.Bn - 1), 6);
    return this.Gn * Math.pow(2, s);
  }
  ds() {
    var s = this._instance.getPersistedProperty(We.LogsQueue);
    return !!s && s.length > 0;
  }
  shutdown(s) {
    var e = this;
    return X(function* () {
      e.Kn();
      var t = e.flush().catch(() => {
      });
      s !== void 0 ? yield wn(t, s) : yield t;
    })();
  }
  flushWithTimeout(s) {
    var e = this;
    return X(function* () {
      var t = e.flush();
      yield wn(t, s, () => {
        t.catch(() => {
        });
      });
    })();
  }
  Yn() {
    this.flush().then(() => {
      this.Bn = 0;
    }, (s) => {
      this.Bn++, this.A.error("PostHog logs flush failed:", s);
    }).finally(() => {
      !this._instance.isDisabled && this.ds() && this.ls(this.hs());
    });
  }
  Kn() {
    this.us && (clearTimeout(this.us), this.us = void 0);
  }
};
var Si = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];
function Pn(s) {
  return String(s) + "000000";
}
function Fn(s, e, t, i) {
  var r = "";
  return i && (r = Object.keys(i).sort().map((n) => JSON.stringify(n) + ":" + JSON.stringify(i[n])).join(",")), s + "\0" + e + "\0" + (t ?? "") + "\0" + r;
}
let ru = class {
  constructor(s, e, t) {
    this._instance = s, this.gn = e, this.A = t, this.vs = /* @__PURE__ */ new Map(), this.Nn = null, this.cs = false, this.fs = /* @__PURE__ */ new Map(), this.ps = /* @__PURE__ */ new Set(), this.gs = 0;
  }
  count(s, e, t) {
    e === void 0 && (e = 1), this.ys({ name: s, type: "count", value: e, unit: t?.unit, attributes: t?.attributes });
  }
  gauge(s, e, t) {
    this.ys({ name: s, type: "gauge", value: e, unit: t?.unit, attributes: t?.attributes });
  }
  histogram(s, e, t) {
    this.ys({ name: s, type: "histogram", value: e, unit: t?.unit, attributes: t?.attributes });
  }
  flush() {
    var s = this, e = this.Nn, t = (function() {
      var r = X(function* () {
        e && (yield e.catch(() => {
        })), yield s.bs();
      });
      return function() {
        return r.apply(this, arguments);
      };
    })(), i = t().finally(() => {
      this.Nn === i && (this.Nn = null);
    });
    return this.Nn = i, i;
  }
  drainWindow() {
    if (this.vs.size === 0) return null;
    var s = this.vs;
    return this.vs = /* @__PURE__ */ new Map(), this.cs = false, this.fs = /* @__PURE__ */ new Map(), this.ps = /* @__PURE__ */ new Set(), this._s(s);
  }
  reset() {
    this.gs++, this.Kn(), this.vs = /* @__PURE__ */ new Map(), this.Nn = null, this.cs = false, this.fs = /* @__PURE__ */ new Map(), this.ps = /* @__PURE__ */ new Set();
  }
  ys(s) {
    if (!this._instance.isDisabled && !this._instance.optedOut) {
      var e = this.Xn(s);
      if (e !== null) if (e.name && typeof e.name == "string") if (typeof e.value == "number" && Number.isFinite(e.value)) if (e.type === "count" && 0 > e.value) this.A.warn("Dropping count '" + e.name + "': counters are monotonic, value must be >= 0");
      else {
        var t, i;
        try {
          t = e.attributes ? w({}, e.attributes) : void 0, i = Fn(e.type, e.name, e.unit, t);
        } catch (a) {
          return void this.A.warn("Dropping metric '" + e.name + "': attributes could not be serialized", a);
        }
        var r = this.vs.get(i);
        if (!r) {
          if (!this.ws()) return;
          r = { name: e.name, type: e.type, unit: e.unit, attributes: t, windowStartMs: Date.now() }, this.vs.set(i, r);
        }
        var n = this.fs.get(e.name);
        n === void 0 ? this.fs.set(e.name, e.type) : n === e.type || this.ps.has(e.name) || (this.ps.add(e.name), this.A.warn("Metric name '" + e.name + "' is already used as a " + n + "; recording it as a " + e.type + " too will blend both series in charts. Use a distinct name.")), this.ks(r, e.value), this.ls();
      }
      else this.A.warn("Dropping metric '" + e.name + "': value must be a finite number");
      else this.A.warn("Dropping metric with empty name");
    }
  }
  ws() {
    return this.gn.maxSeriesPerFlush > this.vs.size || (this.cs || (this.cs = true, this.A.warn("Metric series cap reached (" + this.gn.maxSeriesPerFlush + " per flush window); dropping new series until the next flush. Reduce attribute cardinality.")), false);
  }
  ks(s, e) {
    var t;
    switch (s.type) {
      case "count":
        s.total = ((t = s.total) !== null && t !== void 0 ? t : 0) + e;
        break;
      case "gauge":
        s.last = e;
        break;
      case "histogram":
        s.hist || (s.hist = { count: 0, sum: 0, min: e, max: e, bucketCounts: new Array(Si.length + 1).fill(0) });
        var i = s.hist;
        i.count += 1, i.sum += e, i.min = Math.min(i.min, e), i.max = Math.max(i.max, e), i.bucketCounts[(function(r, n) {
          for (var a = 0; n.length > a; a++) if (n[a] >= r) return a;
          return n.length;
        })(e, Si)] += 1;
    }
  }
  Xn(s) {
    var e = this.gn.beforeSend;
    if (!e) return s;
    var t = O(e) ? e : [e], i = s;
    for (var r of t) try {
      var n = r(i);
      if (!n) return this.A.info("Metric was rejected in beforeSend function"), null;
      i = n;
    } catch (a) {
      return this.A.error("Error in beforeSend function for metric:", a), null;
    }
    return i;
  }
  ls() {
    this.us || (this.us = Kr(() => {
      this.us = void 0, this.flush().catch((s) => {
        this.A.error("Metrics flush failed:", s);
      });
    }, this.gn.flushIntervalMs));
  }
  Kn() {
    this.us && (clearTimeout(this.us), this.us = void 0);
  }
  bs() {
    var s = this;
    return X(function* () {
      if (s.vs.size !== 0) {
        var e = s.vs;
        s.vs = /* @__PURE__ */ new Map(), s.cs = false, s.fs = /* @__PURE__ */ new Map(), s.ps = /* @__PURE__ */ new Set();
        var t = s.gs, i = yield s._instance.Ss(s._s(e));
        if (t === s.gs) switch (i.kind) {
          case "ok":
            return;
          case "retry-later":
            return s.xs(e), void s.ls();
          case "too-large":
            return void s.A.warn("Metrics batch exceeded the server size limit and was dropped");
          case "fatal":
            return void s.A.error("Failed to send metrics batch:", i.error);
        }
      }
    })();
  }
  _s(s) {
    return e = this.Cs(s), t = (function(n, a, o) {
      return uo(n, a, o);
    })(this.gn, this._instance.getLibraryId(), this._instance.getLibraryVersion()), i = this._instance.getLibraryId(), r = this._instance.getLibraryVersion(), { resourceMetrics: [{ resource: { attributes: Qs(t) }, scopeMetrics: [{ scope: { name: i, version: r }, metrics: e }] }] };
    var e, t, i, r;
  }
  Cs(s) {
    var e = Pn(Date.now()), t = /* @__PURE__ */ new Map();
    for (var i of s.values()) {
      var r, n = Fn(i.type, i.name, i.unit, void 0), a = t.get(n);
      a || (a = w({ name: i.name }, i.unit && { unit: i.unit }), i.type === "count" ? a.sum = { aggregationTemporality: 1, isMonotonic: true, dataPoints: [] } : i.type === "gauge" ? a.gauge = { dataPoints: [] } : a.histogram = { aggregationTemporality: 1, dataPoints: [] }, t.set(n, a));
      var o = Qs((r = i.attributes) !== null && r !== void 0 ? r : {}, this.A), l = Pn(i.windowStartMs);
      if (i.type === "count") {
        var u, h = { attributes: o, startTimeUnixNano: l, timeUnixNano: e, asDouble: (u = i.total) !== null && u !== void 0 ? u : 0 };
        a.sum.dataPoints.push(h);
      } else if (i.type === "gauge") {
        var c, d = { attributes: o, timeUnixNano: e, asDouble: (c = i.last) !== null && c !== void 0 ? c : 0 };
        a.gauge.dataPoints.push(d);
      } else i.hist && a.histogram.dataPoints.push({ attributes: o, startTimeUnixNano: l, timeUnixNano: e, count: i.hist.count, sum: i.hist.sum, min: i.hist.min, max: i.hist.max, bucketCounts: i.hist.bucketCounts, explicitBounds: Si });
    }
    return Array.from(t.values());
  }
  xs(s) {
    var e, t;
    for (var i of s) {
      var r = i[0], n = i[1], a = this.vs.get(r);
      if (a) switch (a.windowStartMs = Math.min(a.windowStartMs, n.windowStartMs), a.type) {
        case "count":
          a.total = ((e = a.total) !== null && e !== void 0 ? e : 0) + ((t = n.total) !== null && t !== void 0 ? t : 0);
          break;
        case "gauge":
          break;
        case "histogram":
          if (n.hist) if (a.hist) {
            a.hist.count += n.hist.count, a.hist.sum += n.hist.sum, a.hist.min = Math.min(a.hist.min, n.hist.min), a.hist.max = Math.max(a.hist.max, n.hist.max);
            for (var o = 0; a.hist.bucketCounts.length > o; o++) a.hist.bucketCounts[o] += n.hist.bucketCounts[o];
          } else a.hist = n.hist;
      }
      else this.ws() && this.vs.set(r, n);
    }
  }
};
var Fs, $n, Pi;
function nu(s) {
  var e = globalThis._posthogChunkIds;
  if (e) {
    var t = Object.keys(e);
    return Pi && t.length === $n || ($n = t.length, Pi = t.reduce((i, r) => {
      Fs || (Fs = {});
      var n = Fs[r];
      if (n) i[n[0]] = n[1];
      else for (var a = s(r), o = a.length - 1; o >= 0; o--) {
        var l = a[o], u = l?.filename, h = e[r];
        if (u && h) {
          i[u] = h, Fs[r] = [u, h];
          break;
        }
      }
      return i;
    }, {})), Pi;
  }
}
class au {
  constructor(e, t, i) {
    i === void 0 && (i = []), this.coercers = e, this.stackParser = t, this.modifiers = i;
  }
  buildFromUnknown(e, t) {
    t === void 0 && (t = {});
    var i = t && t.mechanism || { handled: true, type: "generic" }, r = this.buildCoercingContext(i, t, 0).apply(e), n = this.buildParsingContext(t), a = this.parseStacktrace(r, n);
    return { $exception_list: this.convertToExceptionList(a, i), $exception_level: "error" };
  }
  modifyFrames(e) {
    var t = this;
    return X(function* () {
      for (var i of e) i.stacktrace && i.stacktrace.frames && O(i.stacktrace.frames) && (i.stacktrace.frames = yield t.applyModifiers(i.stacktrace.frames));
      return e;
    })();
  }
  coerceFallback(e) {
    var t;
    return { type: "Error", value: "Unknown error", stack: (t = e.syntheticException) == null ? void 0 : t.stack, synthetic: true };
  }
  parseStacktrace(e, t) {
    var i, r;
    return e.cause != null && (i = this.parseStacktrace(e.cause, t)), e.stack != "" && e.stack != null && (r = this.applyChunkIds(this.stackParser(e.stack, e.synthetic ? t.skipFirstLines : 0), t.chunkIdMap)), w({}, e, { cause: i, stack: r });
  }
  applyChunkIds(e, t) {
    return e.map((i) => (i.filename && t && (i.chunk_id = t[i.filename]), i));
  }
  applyCoercers(e, t) {
    for (var i of this.coercers) if (i.match(e)) return i.coerce(e, t);
    return this.coerceFallback(t);
  }
  applyModifiers(e) {
    var t = this;
    return X(function* () {
      var i = e;
      for (var r of t.modifiers) i = yield r(i);
      return i;
    })();
  }
  convertToExceptionList(e, t) {
    var i, r, n, a = { type: e.type, value: e.value, mechanism: { type: (i = t.type) !== null && i !== void 0 ? i : "generic", handled: (r = t.handled) === null || r === void 0 || r, synthetic: (n = e.synthetic) !== null && n !== void 0 && n } };
    e.stack && (a.stacktrace = { type: "raw", frames: e.stack });
    var o = [a];
    return e.cause != null && o.push(...this.convertToExceptionList(e.cause, w({}, t, { handled: true }))), o;
  }
  buildParsingContext(e) {
    var t;
    return { chunkIdMap: nu(this.stackParser), skipFirstLines: (t = e.skipFirstLines) !== null && t !== void 0 ? t : 1 };
  }
  buildCoercingContext(e, t, i) {
    i === void 0 && (i = 0);
    var r = (n, a) => {
      if (4 >= a) {
        var o = this.buildCoercingContext(e, t, a);
        return this.applyCoercers(n, o);
      }
    };
    return w({}, t, { syntheticException: i == 0 ? t.syntheticException : void 0, mechanism: e, apply: (n) => r(n, i), next: (n) => r(n, i + 1) });
  }
}
var Gt = "?";
function hr(s, e, t, i, r) {
  var n = { platform: s, filename: e, function: t === "<anonymous>" ? Gt : t, in_app: !(e != null && e.startsWith("webkit-masked-url://")) && e !== "<anonymous>" };
  return b(i) || (n.lineno = i), b(r) || (n.colno = r), n;
}
var po = (s, e) => {
  var t = s.indexOf("safari-extension") !== -1, i = s.indexOf("safari-web-extension") !== -1;
  return t || i ? [s.indexOf("@") !== -1 ? s.split("@")[0] : Gt, t ? "safari-extension:" + e : "safari-web-extension:" + e] : [s, e];
}, ou = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i, lu = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, uu = /\((\S*)(?::(\d+))(?::(\d+))\)/, hu = (s, e) => {
  var t = ou.exec(s);
  if (t) return hr(e, t[1], Gt, +t[2], +t[3]);
  var i = lu.exec(s);
  if (i) {
    if (i[2] && i[2].indexOf("eval") === 0) {
      var r = uu.exec(i[2]);
      r && (i[2] = r[1], i[3] = r[2], i[4] = r[3]);
    }
    var n = po(i[1] || Gt, i[2]);
    return hr(e, n[1], n[0], i[3] ? +i[3] : void 0, i[4] ? +i[4] : void 0);
  }
}, cu = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, du = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, vu = (s, e) => {
  var t = cu.exec(s);
  if (t) {
    if (t[3] && t[3].indexOf(" > eval") > -1) {
      var i = du.exec(t[3]);
      i && (t[1] = t[1] || "eval", t[3] = i[1], t[4] = i[2], t[5] = "");
    }
    var r = t[3], n = t[1] || Gt, a = po(n, r);
    return hr(e, r = a[1], n = a[0], t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0);
  }
}, In = /\(error: (.*)\)/;
class pu {
  match(e) {
    return this.isDOMException(e) || this.isDOMError(e);
  }
  coerce(e, t) {
    var i = H(e.stack);
    return { type: this.getType(e), value: this.getValue(e), stack: i ? e.stack : void 0, cause: e.cause ? t.next(e.cause) : void 0, synthetic: false };
  }
  getType(e) {
    return this.isDOMError(e) ? "DOMError" : "DOMException";
  }
  getValue(e) {
    var t = e.name || (this.isDOMError(e) ? "DOMError" : "DOMException");
    return e.message ? t + ": " + e.message : t;
  }
  isDOMException(e) {
    return zs(e, "DOMException");
  }
  isDOMError(e) {
    return zs(e, "DOMError");
  }
}
class fu {
  match(e) {
    return Da(e);
  }
  coerce(e, t) {
    var i, r = this.getStack(e), n = r === void 0;
    return { type: this.getType(e), value: this.getMessage(e, t), stack: r ?? ((i = t.syntheticException) == null ? void 0 : i.stack), cause: e.cause ? t.next(e.cause) : void 0, synthetic: n };
  }
  getType(e) {
    return e.name || e.constructor.name;
  }
  getMessage(e, t) {
    var i = e.message;
    return String(i.error && typeof i.error.message == "string" ? i.error.message : i);
  }
  getStack(e) {
    return e.stacktrace || e.stack || void 0;
  }
}
class gu {
  constructor() {
  }
  match(e) {
    return !!zs(e, "ErrorEvent") && (e.error != null || this.Wi(e));
  }
  coerce(e, t) {
    var i;
    if (e.error != null) return t.apply(e.error);
    var r = t.apply(e.message);
    return w({}, r, { stack: (i = this.Vi(e)) !== null && i !== void 0 ? i : r.stack, synthetic: true });
  }
  Wi(e) {
    return H(e.message) && e.message.length > 0;
  }
  Vi(e) {
    var t, i, r = e, n = (t = r.lineno) !== null && t !== void 0 ? t : 0, a = (i = r.colno) !== null && i !== void 0 ? i : 0;
    if (H(r.filename) && r.filename.length !== 0 && n !== 0) return `Error
    at ` + r.filename + ":" + n + ":" + a;
  }
}
var _u = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
class mu {
  match(e) {
    return typeof e == "string";
  }
  coerce(e, t) {
    var i, r = this.getInfos(e), n = r[0], a = r[1];
    return { type: n ?? "Error", value: a ?? e, stack: (i = t.syntheticException) == null ? void 0 : i.stack, synthetic: true };
  }
  getInfos(e) {
    var t = "Error", i = e, r = e.match(_u);
    return r && (t = r[1], i = r[2]), [t, i];
  }
}
var yu = ["fatal", "error", "warning", "log", "info", "debug"];
function fo(s, e) {
  e === void 0 && (e = 40);
  var t = Object.keys(s);
  if (t.sort(), !t.length) return "[object has no keys]";
  for (var i = t.length; i > 0; i--) {
    var r = t.slice(0, i).join(", ");
    if (e >= r.length) return i === t.length ? r : r.length > e ? r.slice(0, e) + "..." : r;
  }
  return "";
}
class bu {
  match(e) {
    return typeof e == "object" && e !== null;
  }
  coerce(e, t) {
    var i, r, n = this.getErrorPropertyFromObject(e);
    return n ? t.apply(n) : { type: this.getType(e), value: this.getValue(e), stack: (i = this.getStack(e)) !== null && i !== void 0 ? i : (r = t.syntheticException) == null ? void 0 : r.stack, level: this.isSeverityLevel(e.level) ? e.level : "error", synthetic: true };
  }
  getType(e) {
    if (Vr(e)) return e.constructor.name;
    var t = "name" in e ? e.name : void 0;
    return H(t) && !ds(t) ? t : "Error";
  }
  getValue(e) {
    if ("name" in e && typeof e.name == "string") {
      var t = "'" + e.name + "' captured as exception";
      return "message" in e && typeof e.message == "string" && (t += " with message: '" + e.message + "'"), t;
    }
    if ("message" in e && typeof e.message == "string") return e.message;
    var i = this.getObjectClassName(e);
    return (i && i !== "Object" ? "'" + i + "'" : "Object") + " captured as exception with keys: " + fo(e);
  }
  isSeverityLevel(e) {
    return H(e) && !ds(e) && yu.indexOf(e) >= 0;
  }
  getStack(e) {
    try {
      return H(e.stacktrace) && e.stacktrace.length > 0 ? e.stacktrace : H(e.stack) && e.stack.length > 0 ? e.stack : void 0;
    } catch {
      return;
    }
  }
  getErrorPropertyFromObject(e) {
    for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
      var i = e[t];
      if (Da(i)) return i;
    }
  }
  getObjectClassName(e) {
    try {
      var t = Object.getPrototypeOf(e);
      return t ? t.constructor.name : void 0;
    } catch {
      return;
    }
  }
}
class wu {
  match(e) {
    return Vr(e);
  }
  coerce(e, t) {
    var i, r = e.constructor.name;
    return { type: r, value: r + " captured as exception with keys: " + fo(e), stack: (i = t.syntheticException) == null ? void 0 : i.stack, synthetic: true };
  }
}
class xu {
  match(e) {
    return Ra(e);
  }
  coerce(e, t) {
    var i;
    return { type: "Error", value: "Primitive value captured as exception: " + String(e), stack: (i = t.syntheticException) == null ? void 0 : i.stack, synthetic: true };
  }
}
class ku {
  match(e) {
    return zs(e, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(e);
  }
  isCustomEventWrappingRejection(e) {
    if (!Vr(e)) return false;
    try {
      var t = e.detail;
      return t != null && typeof t == "object" && "reason" in t;
    } catch {
      return false;
    }
  }
  coerce(e, t) {
    var i, r = this.getUnhandledRejectionReason(e);
    return Ra(r) ? { type: "UnhandledRejection", value: "Non-Error promise rejection captured with value: " + String(r), stack: (i = t.syntheticException) == null ? void 0 : i.stack, synthetic: true } : t.apply(r);
  }
  getUnhandledRejectionReason(e) {
    try {
      if ("reason" in e) return e.reason;
      if ("detail" in e && e.detail != null && typeof e.detail == "object" && "reason" in e.detail) return e.detail.reason;
    } catch {
    }
    return e;
  }
}
var Xs = "$message", ei = "$timestamp", Eu = /* @__PURE__ */ new Set([Xs, ei]), Fi = { enabled: true, max_bytes: 32768 };
function ti(s) {
  var e;
  return s ? { enabled: (e = s.enabled) !== null && e !== void 0 ? e : Fi.enabled, max_bytes: Pu(s.max_bytes, Fi.max_bytes) } : w({}, Fi);
}
class Su {
  constructor(e) {
    this.Ts = [], this.Ms = 0, this.gn = ti(e);
  }
  setConfig(e) {
    this.gn = ti(e), this.Es();
  }
  add(e) {
    var t = (function(r) {
      var n;
      try {
        n = Ta(r);
      } catch {
        return;
      }
      try {
        var a = JSON.parse(n);
        if (!G(a)) return;
        var o = a, l = o[Xs], u = o[ei];
        return !H(l) || l.trim().length === 0 || !H(u) && !ue(u) ? void 0 : { step: o, json: n };
      } catch {
        return;
      }
    })(e);
    if (t) {
      var i = (function(r) {
        if (typeof TextEncoder < "u") return new TextEncoder().encode(r).length;
        for (var n = encodeURIComponent(r), a = 0, o = 0; n.length > o; o++) n[o] === "%" ? (a += 1, o += 2) : a += 1;
        return a;
      })(t.json);
      i > this.gn.max_bytes || (this.Ts.push({ step: t.step, bytes: i }), this.Ms += i, this.Es());
    }
  }
  getAttachable() {
    return this.Ts.map((e) => e.step);
  }
  clear() {
    this.Ts = [], this.Ms = 0;
  }
  size() {
    return this.Ts.length;
  }
  Es() {
    for (; this.Ms > this.gn.max_bytes && this.Ts.length > 0; ) {
      var e = this.Ts.shift();
      e && (this.Ms -= e.bytes);
    }
  }
}
function Pu(s, e) {
  if (!ue(s) || s === 1 / 0 || s === -1 / 0) return e;
  var t = Math.floor(s);
  return 0 > t ? e : t;
}
var go = function(s, e) {
  var t = (e === void 0 ? {} : e).debugEnabled, i = { q(r) {
    if (m && (Z.DEBUG || m.POSTHOG_DEBUG || t) && !b(m.console) && m.console) {
      for (var n = ("__rrweb_original__" in m.console[r]) ? m.console[r].__rrweb_original__ : m.console[r], a = arguments.length, o = new Array(a > 1 ? a - 1 : 0), l = 1; a > l; l++) o[l - 1] = arguments[l];
      n(s, ...o);
    }
  }, debug() {
    for (var r = arguments.length, n = new Array(r), a = 0; r > a; a++) n[a] = arguments[a];
    i.q("debug", ...n);
  }, info() {
    for (var r = arguments.length, n = new Array(r), a = 0; r > a; a++) n[a] = arguments[a];
    i.q("log", ...n);
  }, warn() {
    for (var r = arguments.length, n = new Array(r), a = 0; r > a; a++) n[a] = arguments[a];
    i.q("warn", ...n);
  }, error() {
    for (var r = arguments.length, n = new Array(r), a = 0; r > a; a++) n[a] = arguments[a];
    i.q("error", ...n);
  }, critical() {
    for (var r = arguments.length, n = new Array(r), a = 0; r > a; a++) n[a] = arguments[a];
    console.error(s, ...n);
  }, uninitializedWarning(r) {
    i.error("You must initialize PostHog before calling " + r);
  }, createLogger: (r, n) => go(s + " " + r, n) };
  return i;
}, S = go("[PostHog.js]"), ee = S.createLogger, Fu = ee("[ExternalScriptsLoader]"), si = (s) => {
  var e = k?.querySelectorAll("script");
  if (e) {
    for (var t = 0; e.length > t; t++) if (e[t].src === s || e[t].getAttribute("src") === s) return e[t];
  }
}, yt = (s, e, t) => {
  if (s.config.disable_external_dependency_loading) return Fu.warn(e + " was requested but loading of external scripts is disabled."), t("Loading of external scripts is disabled");
  var i = si(e);
  if (i) {
    if (i.__posthog_loading_callback_fired) return t();
    var r = i.__posthog_loading_error;
    return r ? t(r) : (i.addEventListener("load", (a) => {
      i.__posthog_loading_callback_fired = true, t(void 0, a);
    }), void i.addEventListener("error", (a) => {
      i.__posthog_loading_error = a, t(a);
    }));
  }
  var n = () => {
    if (!k) return t("document not found");
    if (si(e)) return yt(s, e, t);
    var a = k.createElement("script");
    if (a.type = "text/javascript", a.crossOrigin = "anonymous", a.src = e, a.onload = (u) => {
      a.__posthog_loading_callback_fired = true, t(void 0, u);
    }, a.onerror = (u) => {
      a.__posthog_loading_error = u, t(u);
    }, s.config.prepare_external_dependency_script && (a = s.config.prepare_external_dependency_script(a)), !a) return t("prepare_external_dependency_script returned null");
    if (s.config.external_scripts_inject_target === "head") k.head.appendChild(a);
    else {
      var o, l = k.querySelectorAll("body > script");
      l.length > 0 ? (o = l[0].parentNode) == null || o.insertBefore(a, l[0]) : k.body.appendChild(a);
    }
  };
  k != null && k.body ? n() : k?.addEventListener("DOMContentLoaded", n);
}, $i = {}, Cn = (s, e) => {
  var t = "/static/" + e + ".js?v=" + s.version;
  if (e === "toolbar") {
    var i = 3e5;
    t = t + "&t=" + Math.floor(Date.now() / i) * i;
  }
  return s.requestRouter.endpointFor("assets", t);
};
T.__PosthogExtensions__ = T.__PosthogExtensions__ || {}, T.__PosthogExtensions__.loadExternalDependency = (s, e, t) => {
  if (e !== "remote-config") {
    var i = s.config.strict_script_versioning;
    if (i) {
      var r = s.requestRouter.endpointFor("assets", "/static/" + s.version + "/" + e + ".js"), n = $i[r];
      if (i === "fallback" && n) {
        if (si(n)) return void yt(s, n, t);
        delete $i[r];
      }
      yt(s, r, i === "fallback" ? (o, l) => {
        if (o) if (typeof o == "string") t(o);
        else {
          var u, h = Cn(s, e);
          $i[r] = h;
          var c = si(r);
          c == null || (u = c.parentNode) == null || u.removeChild(c), yt(s, h, t);
        }
        else t(void 0, l);
      } : t);
    } else yt(s, Cn(s, e), t);
  } else {
    var a = s.requestRouter.endpointFor("assets", "/array/" + s.config.token + "/config.js");
    yt(s, a, t);
  }
}, T.__PosthogExtensions__.loadSiteApp = (s, e, t) => {
  var i = s.requestRouter.endpointFor("api", e);
  yt(s, i, t);
};
Z.DEBUG = false, Z.LIB_VERSION = "1.424.1", Z.LIB_NAME = "web";
var _o = "$people_distinct_id", _e = "distinct_id", bs = "$device_id", Ii = "$device_model", Rt = "__alias", us = "__timers", cr = "$autocapture_disabled_server_side", dr = "$heatmaps_enabled_server_side", vr = "$exception_capture_enabled_server_side", pr = "$error_tracking_suppression_rules", fr = "$error_tracking_capture_extension_exceptions", gr = "$web_vitals_enabled_server_side", Yr = "$dead_clicks_enabled_server_side", Zr = "$product_tours_enabled_server_side", _r = "$logs_capture_enabled_server_side", mr = "$web_vitals_allowed_metrics", xt = "$session_recording_remote_config", mo = "$replay_sample_rate", yo = "$replay_override_sampling", bo = "$replay_override_linked_flag", wo = "$replay_override_url_trigger", xo = "$replay_override_event_trigger", Dt = "$sesid", Qr = "$session_is_sampled", Ee = "$enabled_feature_flags", Ne = "$active_feature_flags", Ns = "$early_access_features", ut = "$feature_flag_details", He = "$feature_flag_payloads", ht = "$feature_flag_request_id", Bt = "$minimal_flag_called_events", Ue = "$override_feature_flags", bt = "$override_feature_flag_payloads", Ce = "$stored_person_properties", Ke = "$stored_group_properties", ko = "$groups", yr = "$surveys", ii = "$surveys_loaded_at", br = "$surveys_activated", js = "$surveys_activated_session", qs = "$surveys_activated_timestamps", hs = "ph_product_tours", et = "$flag_call_reported", cs = "$flag_call_reported_session_id", Ht = "$feature_flag_errors", rt = "$feature_flag_evaluated_at", N = "$user_state", wr = "$client_session_props", xr = "$capture_rate_limit", kr = "$initial_campaign_params", Er = "$initial_referrer_info", ri = "$initial_person_info", ni = "$epp", St = "$posthog_cookieless", Eo = "$cookieless_mode", So = "$sdk_debug_extensions_init_method", Po = "$sdk_debug_extensions_init_time_ms", Sr = "$sdk_debug_recording_script_not_loaded", Xr = "PostHog loadExternalDependency extension not found.", lt = "on_reject", tt = "always", he = "anonymous", ye = "identified", Pr = "identified_only", Ut = "visibilitychange", ai = "beforeunload", Ot = "$pageview", Ci = "$pageleave", Ai = "$identify", An = "$groupidentify";
function $s(s, e) {
  O(s) && s.forEach(e);
}
function W(s, e) {
  if (!D(s)) if (O(s)) s.forEach(e);
  else if (Ml(s)) s.forEach((i, r) => e(i, r));
  else for (var t in s) Ma.call(s, t) && e(s[t], t);
}
var Q = function(s) {
  for (var e = arguments.length, t = new Array(e > 1 ? e - 1 : 0), i = 1; e > i; i++) t[i - 1] = arguments[i];
  for (var r of t) for (var n in r) r[n] !== void 0 && (s[n] = r[n]);
  return s;
};
function Bs(s) {
  for (var e = Object.keys(s), t = e.length, i = new Array(t); t--; ) i[t] = [e[t], s[e[t]]];
  return i;
}
var Tn = function(s) {
  try {
    return s();
  } catch {
    return;
  }
}, $u = function(s) {
  return function() {
    try {
      for (var e = arguments.length, t = new Array(e), i = 0; e > i; i++) t[i] = arguments[i];
      return s.apply(this, t);
    } catch (r) {
      S.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), S.critical(r);
    }
  };
}, en = function(s) {
  var e = {};
  return W(s, function(t, i) {
    (H(t) && t.length > 0 || ue(t)) && (e[i] = t);
  }), e;
}, Iu = ["herokuapp.com", "vercel.app", "netlify.app"];
function Cu(s) {
  var e = s?.hostname;
  if (!H(e)) return false;
  var t = e.split(".").slice(-2).join(".");
  for (var i of Iu) if (t === i) return false;
  return true;
}
function Y(s, e, t, i) {
  var r = i ?? {}, n = r.capture, a = r.passive;
  s?.addEventListener(e, t, { capture: n !== void 0 && n, passive: a === void 0 || a });
}
function Fr(s) {
  return s.name === "ph_toolbar_internal";
}
var $r = (s) => {
  if (k) {
    try {
      for (var e = s + "=", t = k.cookie.split(";").filter((n) => n.length), i = 0; t.length > i; i++) {
        for (var r = t[i]; r.charAt(0) == " "; ) r = r.substring(1, r.length);
        if (r.indexOf(e) === 0) return decodeURIComponent(r.substring(e.length, r.length));
      }
    } catch {
    }
    return null;
  }
};
Math.trunc || (Math.trunc = function(s) {
  return 0 > s ? Math.ceil(s) : Math.floor(s);
}), Number.isInteger || (Number.isInteger = function(s) {
  return ue(s) && isFinite(s) && Math.floor(s) === s;
});
class oi {
  constructor(e) {
    if (this.bytes = e, e.length !== 16) throw new TypeError("not 128-bit length");
  }
  static fromFieldsV7(e, t, i, r) {
    if (!Number.isInteger(e) || !Number.isInteger(t) || !Number.isInteger(i) || !Number.isInteger(r) || 0 > e || 0 > t || 0 > i || 0 > r || e > 281474976710655 || t > 4095 || i > 1073741823 || r > 4294967295) throw new RangeError("invalid field value");
    var n = new Uint8Array(16);
    return n[0] = e / Math.pow(2, 40), n[1] = e / Math.pow(2, 32), n[2] = e / Math.pow(2, 24), n[3] = e / Math.pow(2, 16), n[4] = e / 256, n[5] = e, n[6] = 112 | t >>> 8, n[7] = t, n[8] = 128 | i >>> 24, n[9] = i >>> 16, n[10] = i >>> 8, n[11] = i, n[12] = r >>> 24, n[13] = r >>> 16, n[14] = r >>> 8, n[15] = r, new oi(n);
  }
  toString() {
    for (var e = "", t = 0; this.bytes.length > t; t++) e = e + (this.bytes[t] >>> 4).toString(16) + (15 & this.bytes[t]).toString(16), t !== 3 && t !== 5 && t !== 7 && t !== 9 || (e += "-");
    if (e.length !== 36) throw new Error("Invalid UUIDv7 was generated");
    return e;
  }
  clone() {
    return new oi(this.bytes.slice(0));
  }
  equals(e) {
    return this.compareTo(e) === 0;
  }
  compareTo(e) {
    for (var t = 0; 16 > t; t++) {
      var i = this.bytes[t] - e.bytes[t];
      if (i !== 0) return Math.sign(i);
    }
    return 0;
  }
}
class Au {
  generate() {
    var e = this.generateOrAbort();
    if (!b(e)) return e;
    this.Yr = 0;
    var t = this.generateOrAbort();
    if (b(t)) throw new Error("Could not generate UUID after timestamp reset");
    return t;
  }
  generateOrAbort() {
    var e = Date.now();
    if (e > this.Yr) this.Yr = e, this.Kr();
    else {
      if (this.Yr >= e + 1e4) return;
      this.Xr++, this.Xr > 4398046511103 && (this.Yr++, this.Kr());
    }
    return oi.fromFieldsV7(this.Yr, Math.trunc(this.Xr / Math.pow(2, 30)), this.Xr & Math.pow(2, 30) - 1, this.ei.nextUint32());
  }
  Kr() {
    this.Xr = 1024 * this.ei.nextUint32() + (1023 & this.ei.nextUint32());
  }
  constructor() {
    this.Yr = 0, this.Xr = 0, this.ei = new Tu();
  }
}
var On, Fo = (s) => {
  if (typeof UUIDV7_DENY_WEAK_RNG < "u" && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
  for (var e = 0; s.length > e; e++) s[e] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
  return s;
};
m && !b(m.crypto) && crypto.getRandomValues && (Fo = (s) => crypto.getRandomValues(s));
class Tu {
  nextUint32() {
    return this.Dt.length > this.ti || (Fo(this.Dt), this.ti = 0), this.Dt[this.ti++];
  }
  constructor() {
    this.Dt = new Uint32Array(8), this.ti = 1 / 0;
  }
}
var Ve = () => Ou().toString(), Ou = () => (On || (On = new Au())).generate(), es = "", Mu = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i, Pt = null, ie = { ri() {
  if (!le(Pt)) return Pt;
  if (Pt = false, k) try {
    var s = "__ph_cookie_support_" + Ve();
    ie.ii(s, "xyz"), Pt = $r(s) === '"xyz"', ie.ai(s);
  } catch {
    Pt = false;
  }
  return Pt;
}, oi(s) {
  S.error("cookieStore error: " + s);
}, ni: $r, si(s) {
  var e;
  try {
    e = JSON.parse(ie.ni(s)) || {};
  } catch {
  }
  return e;
}, ii(s, e, t, i, r) {
  if (!k) return false;
  try {
    var n = "", a = "", o = (function(h, c) {
      if (c) {
        var d = (function(v, f) {
          if (f === void 0 && (f = k), es) return es;
          if (!f || ["localhost", "127.0.0.1"].includes(v)) return "";
          for (var _ = v.split("."), g = Math.min(_.length, 8), y = "dmn_chk_" + Ve(); !es && g--; ) {
            var x = _.slice(g).join("."), P = y + "=1;domain=." + x + ";path=/";
            f.cookie = P + ";max-age=3", f.cookie.includes(y) && (f.cookie = P + ";max-age=0", es = x);
          }
          return es;
        })(h);
        if (!d) {
          var p = ((v) => {
            var f = v.match(Mu);
            return f ? f[0] : "";
          })(h);
          p !== d && S.info("Warning: cookie subdomain discovery mismatch", p, d), d = p;
        }
        return d ? "; domain=." + d : "";
      }
      return "";
    })(k.location.hostname, i);
    if (t) {
      var l = /* @__PURE__ */ new Date();
      l.setTime(l.getTime() + 864e5 * t), n = "; expires=" + l.toUTCString();
    }
    r && (a = "; secure");
    var u = s + "=" + encodeURIComponent(JSON.stringify(e)) + n + "; SameSite=Lax; path=/" + o + a;
    return u.length > 3686.4 && S.warn("cookieStore warning: large cookie, len=" + u.length), k.cookie = u, true;
  } catch {
    return false;
  }
}, ai(s, e) {
  if (k != null && k.cookie) try {
    ie.ii(s, "", -1, e);
  } catch {
    return;
  }
} }, Ti = null, B = { ri() {
  if (!le(Ti)) return Ti;
  var s = true;
  if (b(m)) s = false;
  else try {
    var e = "__mplssupport__";
    B.ii(e, "xyz"), B.ni(e) !== '"xyz"' && (s = false), B.ai(e);
  } catch {
    s = false;
  }
  return s || S.error("localStorage unsupported; falling back to cookie store"), Ti = s, s;
}, oi(s) {
  S.error("localStorage error: " + s);
}, ni(s) {
  try {
    return m?.localStorage.getItem(s);
  } catch (e) {
    B.oi(e);
  }
  return null;
}, si(s) {
  try {
    return JSON.parse(B.ni(s)) || {};
  } catch {
  }
  return null;
}, ii(s, e) {
  try {
    return m?.localStorage.setItem(s, JSON.stringify(e)), true;
  } catch (t) {
    B.oi(t);
  }
  return false;
}, ai(s) {
  try {
    m?.localStorage.removeItem(s);
  } catch (e) {
    B.oi(e);
  }
} }, Oi = [Ce, Ne, Ee, ut, He, ht, rt, Ht, et], wt = [bs, _e, Dt, Qr, ni, ri, N], li = (s) => s + "_cpm", Ru = ["__proto__", "constructor", "prototype"], Mi = (s) => {
  if (!G(s)) return {};
  var e = {};
  return Object.keys(s).forEach((t) => {
    Ru.indexOf(t) === -1 && (e[t] = s[t]);
  }), e;
}, Ri = function(s, e) {
  e === void 0 && (e = []);
  var t = {};
  return [...wt, ...e].forEach((i) => {
    var r = s[i];
    b(r) || le(r) || r === "" || (t[i] = r);
  }), t;
}, $o = (s) => {
  for (var e = 5381, t = 2166136261, i = 0; s.length > i; i++) {
    var r = s.charCodeAt(i);
    e = 33 * e ^ r, t = Math.imul(t ^ r, 16777619);
  }
  return s.length.toString(36) + "." + (e >>> 0).toString(36) + "." + (t >>> 0).toString(36);
}, Mn = (s, e) => ({ p: e, f: $o(JSON.stringify(s)) }), Rn = (s, e) => {
  if (!e) return { properties: [], isValid: false };
  try {
    var t = ie.si(li(s)), i = t?.f === $o(e) && O(t.p);
    return { properties: i ? t.p : [], isValid: i };
  } catch {
    return { properties: [], isValid: false };
  }
}, Di = (s, e) => e + "|" + (ie.ni(li(s)) || ""), Ft = {}, Ir = { ri: () => true, oi(s) {
  S.error("memoryStorage error: " + s);
}, ni: (s) => s in Ft ? Ft[s] : null, si: (s) => s in Ft ? Ft[s] : null, ii: (s, e) => (Ft[s] = e, true), ai(s) {
  delete Ft[s];
} }, pt = null, J = { ri() {
  if (!le(pt)) return pt;
  if (pt = true, b(m)) pt = false;
  else try {
    var s = "__support__";
    J.ii(s, "xyz"), J.ni(s) !== '"xyz"' && (pt = false), J.ai(s);
  } catch {
    pt = false;
  }
  return pt;
}, oi(s) {
  S.error("sessionStorage error: ", s);
}, ni(s) {
  try {
    return m?.sessionStorage.getItem(s);
  } catch (e) {
    J.oi(e);
  }
  return null;
}, si(s) {
  try {
    return JSON.parse(J.ni(s)) || null;
  } catch {
  }
  return null;
}, ii(s, e) {
  try {
    return m?.sessionStorage.setItem(s, JSON.stringify(e)), true;
  } catch (t) {
    J.oi(t);
  }
  return false;
}, ai(s) {
  try {
    m?.sessionStorage.removeItem(s);
  } catch (e) {
    J.oi(e);
  }
} };
class Du {
  constructor(e) {
    this._instance = e;
  }
  get gn() {
    return this._instance.config;
  }
  get consent() {
    return this.Ws() ? 0 : this.Vs;
  }
  isOptedOut() {
    return this.gn.cookieless_mode === tt || this.isRejected() || this.consent === -1 && this.gn.cookieless_mode === lt;
  }
  isOptedIn() {
    return !this.isOptedOut();
  }
  isExplicitlyOptedOut() {
    return this.consent === 0;
  }
  isRejected() {
    return this.consent === 0 || this.consent === -1 && this.gn.opt_out_capturing_by_default;
  }
  optInOut(e) {
    this.Gs.ii(this.Zs, e ? 1 : 0, this.gn.cookie_expiration, this.gn.cross_subdomain_cookie, this.gn.secure_cookie);
  }
  reset() {
    this.Gs.ai(this.Zs, this.gn.cross_subdomain_cookie);
  }
  get Zs() {
    var e = this._instance.config, t = e.token, i = e.opt_out_capturing_cookie_prefix;
    return e.consent_persistence_name || (i ? i + t : "__ph_opt_in_out_" + t);
  }
  get Vs() {
    var e = this.Gs.ni(this.Zs);
    return xi(e) ? 1 : R(Nl, e) ? 0 : -1;
  }
  get Gs() {
    var e = this.gn.opt_out_capturing_persistence_type, t = e === "localStorage" ? B : ie, i = t.ri() ? t : Ir;
    if (!this.Qs || this.Qs !== i) {
      this.Qs = i;
      var r = e === "localStorage" ? ie : B;
      r.ni(this.Zs) && (this.Qs.ni(this.Zs) || this.optInOut(xi(r.ni(this.Zs))), r.ai(this.Zs, this.gn.cross_subdomain_cookie));
    }
    return this.Qs;
  }
  Ws() {
    return !!this.gn.respect_dnt && [pe?.doNotTrack, pe?.msDoNotTrack, T.doNotTrack, pe?.globalPrivacyControl].some((e) => xi(e));
  }
}
function Io(s, e) {
  var t, i = s == null || (t = s.config) == null ? void 0 : t.get_current_url;
  if (!xe(i)) return e;
  try {
    var r = i(e);
    return H(r) && r ? r : e;
  } catch (n) {
    return S.error("Error in get_current_url, falling back to window.location.href", n), e;
  }
}
var Co = "__POSTHOG_TOOLBAR__", Lu = 1, Nu = 3, ju = 11;
function Dn(s) {
  return s instanceof Element && (s.id === Co || !(s.closest == null || !s.closest(".toolbar-global-fade-container")));
}
function dt(s) {
  return !!s && s.nodeType === Lu;
}
function Oe(s, e) {
  return !!s && !!s.tagName && s.tagName.toLowerCase() === e.toLowerCase();
}
function Ao(s) {
  return !!s && s.nodeType === Nu;
}
function To(s) {
  return !!s && s.nodeType === ju && dt(s.host);
}
var Oo = 1e3;
function tn(s) {
  return s ? _i(s).split(/\s+/) : [];
}
function Ln(s, e) {
  var t = (function(i) {
    var r, n = m == null || (r = m.location) == null ? void 0 : r.href;
    return b(n) ? void 0 : Io(i, n);
  })(e);
  return !!(t && s && s.some((i) => t.match(i)));
}
function ui(s) {
  var e = "";
  switch (typeof s.className) {
    case "string":
      e = s.className;
      break;
    case "object":
      e = (s.className && "baseVal" in s.className ? s.className.baseVal : null) || s.getAttribute("class") || "";
      break;
    default:
      e = "";
  }
  return tn(e);
}
function Mo(s) {
  return D(s) ? null : _i(s).split(/(\s+)/).filter((e) => fs(e)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function ws(s) {
  var e = "";
  return Tr(s) && !jo(s) && s.childNodes && s.childNodes.length && W(s.childNodes, function(t) {
    var i;
    Ao(t) && t.textContent && (e += (i = Mo(t.textContent)) !== null && i !== void 0 ? i : "");
  }), _i(e);
}
function Cr(s) {
  var e;
  return b(s.target) ? s.srcElement || null : (e = s.target) != null && e.shadowRoot ? s.composedPath()[0] || null : s.target || null;
}
var sn = ["a", "button", "form", "input", "select", "textarea", "label"];
function Ar(s, e) {
  if (b(e)) return true;
  var t, i = function(n) {
    if (e.some((a) => (function(o, l) {
      var u = o.matches || o.matchesSelector || o.msMatchesSelector || o.mozMatchesSelector || o.webkitMatchesSelector || o.oMatchesSelector;
      try {
        return !!u && u.call(o, l);
      } catch {
        return false;
      }
    })(n, a))) return { v: true };
  };
  for (var r of s) if (t = i(r)) return t.v;
  return false;
}
function Ro(s) {
  var e = s.parentNode;
  return !(!e || !dt(e)) && e;
}
var qu = [".ph-no-autocapture", "[data-ph-no-autocapture]"], Do = ["next", "previous", "prev", ">", "<"], Bu = [...Do, "+", "-", "\u2212", "\u2013"], Nn = (s, e) => /[a-z0-9]/i.test(e) ? s.includes(e) : s === e, jn = [".ph-no-rageclick", ".ph-no-capture"], Hu = ["", "text", "search", "email", "password", "url", "tel", "number"];
function Lo(s, e) {
  if (!m || rn(s)) return false;
  var t, i, r, n, a;
  if (Se(e) ? (t = !!e && jn, i = void 0, r = false) : (t = (n = e?.css_selector_ignorelist) !== null && n !== void 0 ? n : jn, i = e?.content_ignorelist, r = (a = e?.ignore_text_selection) !== null && a !== void 0 && a), t === false || r && (function(l) {
    return !(!l || !dt(l)) && (!!Oe(l, "textarea") || (Oe(l, "input") ? R(Hu, (l.getAttribute("type") || "").toLowerCase()) : (function(u) {
      if (u.isContentEditable) return true;
      var h = u.getAttribute == null ? void 0 : u.getAttribute("contenteditable");
      return h === "true" || h === "";
    })(l)));
  })(s)) return false;
  var o = No(s, false).targetElementList;
  return !(function(l, u) {
    if (l === false || b(l)) return false;
    var h;
    if (l === true) h = Do;
    else {
      if (!O(l)) return false;
      if (l.length > 10) return S.error("[PostHog] content_ignorelist array cannot exceed 10 items. Use css_selector_ignorelist for more complex matching."), false;
      h = l.map((c) => c.toLowerCase());
    }
    return u.some((c) => {
      var d = c.safeText, p = c.ariaLabel;
      return h.some((v) => Nn(d, v) || Nn(p, v));
    });
  })(i, o.map((l) => {
    var u;
    return { safeText: ws(l).toLowerCase(), ariaLabel: ((u = l.getAttribute("aria-label")) == null ? void 0 : u.toLowerCase().trim()) || "" };
  })) && !Ar(o, t);
}
var rn = (s) => !s || Oe(s, "html") || !dt(s), No = (s, e) => {
  if (!m || rn(s)) return { parentIsUsefulElement: false, targetElementList: [] };
  for (var t = false, i = [s], r = s; r.parentNode && !Oe(r, "body"); ) if (To(r.parentNode)) i.push(r.parentNode.host), r = r.parentNode.host;
  else {
    var n = Ro(r);
    if (!n) break;
    if (e || sn.indexOf(n.tagName.toLowerCase()) > -1) t = true;
    else try {
      var a = m.getComputedStyle(n);
      a && a.getPropertyValue("cursor") === "pointer" && (t = true);
    } catch {
    }
    i.push(n), r = n;
  }
  return { parentIsUsefulElement: t, targetElementList: i };
};
function Tr(s) {
  for (var e = /* @__PURE__ */ new Set(), t = 0, i = s; i.parentNode && !Oe(i, "body"); i = i.parentNode) {
    if (t++ >= Oo || e.has(i)) return false;
    e.add(i);
    var r = ui(i);
    if (R(r, "ph-sensitive") || R(r, "ph-no-capture")) return false;
  }
  if (R(ui(s), "ph-include")) return true;
  var n = s.type || "";
  if (H(n)) switch (n.toLowerCase()) {
    case "hidden":
    case "password":
      return false;
  }
  var a = s.name || s.id || "";
  return !H(a) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(a.replace(/[^a-zA-Z0-9]/g, ""));
}
function jo(s) {
  return !!(Oe(s, "input") && !["button", "checkbox", "submit", "reset"].includes(s.type) || Oe(s, "select") || Oe(s, "textarea") || s.getAttribute("contenteditable") === "true");
}
var qn = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), Bn = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Vu = [16, 15, 14, 13], zu = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"), Hn = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"), Vn = /[0-9A-Za-z_]/;
function Gu(s) {
  for (var e = 0, t = false, i = s.length - 1; i >= 0; i--) {
    var r = s.charCodeAt(i) - 48;
    t && (r *= 2) > 9 && (r -= 9), e += r, t = !t;
  }
  return e % 10 == 0;
}
function fs(s, e) {
  if (e === void 0 && (e = true), D(s)) return false;
  if (H(s)) {
    s = _i(s);
    var t = e ? qn.test((s || "").replace(/[- ]/g, "")) : (function(r) {
      var n;
      for (Bn.lastIndex = 0; n = Bn.exec(r); ) {
        var a = n[2];
        if (a) for (var o = a.replace(/[- ]/g, ""), l = 0; o.length > l; l++) for (var u of Vu) {
          var h = l + u;
          if (o.length >= h) {
            var c = o.slice(l, h);
            if (qn.test(c) && Gu(c)) return true;
          }
        }
      }
      return false;
    })(s);
    if (t) return false;
    var i = e ? zu.test(s) : (function(r) {
      var n;
      for (Hn.lastIndex = 0; n = Hn.exec(r); ) {
        var a = n[1], o = n[3];
        if (!(a && o && Vn.test(a) && Vn.test(o))) return true;
      }
      return false;
    })(s);
    if (i) return false;
  }
  return true;
}
function zn(s) {
  var e = ws(s);
  return fs(e = (e + " " + qo(s)).trim()) ? e : "";
}
function qo(s) {
  var e = "";
  return s && s.childNodes && s.childNodes.length && W(s.childNodes, function(t) {
    var i;
    if (t && ((i = t.tagName) == null ? void 0 : i.toLowerCase()) === "span") try {
      var r = ws(t);
      e = (e + " " + r).trim(), t.childNodes && t.childNodes.length && (e = (e + " " + qo(t)).trim());
    } catch (n) {
      S.error("[AutoCapture]", n);
    }
  }), e;
}
function Gn(s) {
  return s.replace(/"|\\"/g, '\\"');
}
function Uu(s) {
  var e = s.attr__class;
  if (e) return O(e) ? e : tn(e);
}
var Is = ee("[Dead Clicks]"), Wu = () => true, Ku = (s) => {
  var e, t = !((e = s.instance.persistence) == null || !e.get_property(Yr)), i = s.instance.config.capture_dead_clicks;
  return Se(i) ? i : !!G(i) || t;
};
class Un {
  get lazyLoadedDeadClicksAutocapture() {
    return this.Js;
  }
  constructor(e, t, i) {
    this.instance = e, this.isEnabled = t, this.onCapture = i, this.startIfEnabledOrStop();
  }
  onRemoteConfig(e) {
    if (e.ok) {
      var t = e.config;
      "captureDeadClicks" in t && (this.instance.persistence && this.instance.persistence.register({ [Yr]: t.captureDeadClicks }), this.startIfEnabledOrStop());
    }
  }
  startIfEnabledOrStop() {
    this.isEnabled(this) ? this.Ks(() => {
      this.Ys();
    }) : this.stop();
  }
  Ks(e) {
    var t, i;
    (t = T.__PosthogExtensions__) != null && t.initDeadClicksAutocapture ? e() : (i = T.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this.instance, "dead-clicks-autocapture", (r) => {
      r ? Is.error("failed to load script", r) : e();
    });
  }
  Ys() {
    var e;
    if (k) {
      if (!this.Js && (e = T.__PosthogExtensions__) != null && e.initDeadClicksAutocapture) {
        var t = G(this.instance.config.capture_dead_clicks) ? w({}, this.instance.config.capture_dead_clicks) : {};
        t.__onCapture = this.onCapture, this.onCapture && (t.capture_dead_swipes = false), this.Js = T.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t), this.Js.start(k), Is.info("starting...");
      }
    } else Is.error("`document` not found. Cannot start.");
  }
  stop() {
    this.Js && (this.Js.stop(), this.Js = void 0, Is.info("stopping..."));
  }
}
var Li = ee("[SegmentIntegration]"), Bo = "posthog-js";
function Ho(s, e) {
  var t = e === void 0 ? {} : e, i = t.organization, r = t.projectId, n = t.prefix, a = t.severityAllowList, o = a === void 0 ? ["error"] : a, l = t.sendExceptionsToPostHog, u = l === void 0 || l;
  return (h) => {
    var c, d, p, v, f;
    if (o !== "*" && !o.includes(h.level) || !s.__loaded) return h;
    h.tags || (h.tags = {});
    var _ = s.requestRouter.endpointFor("ui", "/project/" + s.config.token + "/person/" + s.get_distinct_id());
    h.tags["PostHog Person URL"] = _, s.sessionRecordingStarted() && (h.tags["PostHog Recording URL"] = s.get_session_replay_url({ withTimestamp: true }));
    var g, y = ((c = h.exception) == null ? void 0 : c.values) || [], x = y.map((E) => w({}, E, { stacktrace: E.stacktrace ? w({}, E.stacktrace, { type: "raw", frames: (E.stacktrace.frames || []).map((L) => w({}, L, { platform: "web:javascript" })) }) : void 0 })), P = { $exception_message: ((d = y[0]) == null ? void 0 : d.value) || h.message, $exception_type: (p = y[0]) == null ? void 0 : p.type, $exception_level: h.level, $exception_list: x, $sentry_event_id: h.event_id, $sentry_exception: h.exception, $sentry_exception_message: ((v = y[0]) == null ? void 0 : v.value) || h.message, $sentry_exception_type: (f = y[0]) == null ? void 0 : f.type, $sentry_tags: h.tags };
    return i && r && (P.$sentry_url = (n || "https://sentry.io/organizations/") + i + "/issues/?project=" + r + "&query=" + h.event_id), u && ((g = s.exceptions) == null || g.sendExceptionEvent(P)), h;
  };
}
class Ju {
  constructor(e, t, i, r, n, a) {
    this.name = Bo, this.setupOnce = function(o) {
      o(Ho(e, { organization: t, projectId: i, prefix: r, severityAllowList: n, sendExceptionsToPostHog: a == null || a }));
    };
  }
}
class Wn {
  constructor(e) {
    this.Xs = (t, i, r) => {
      r && (r.noSessionId || r.activityTimeout || r.sessionPastMaximumLength || r.crossTabAdoption) && (S.info("[PageViewManager] Session rotated, clearing pageview state", { sessionId: t, changeReason: r }), this.ta = void 0, this._instance.scrollManager.resetContext());
    }, this._instance = e, this.ea();
  }
  ea() {
    var e;
    this.ia = (e = this._instance.sessionManager) == null ? void 0 : e.onSessionId(this.Xs);
  }
  destroy() {
    var e;
    (e = this.ia) == null || e.call(this), this.ia = void 0;
  }
  doPageView(e, t) {
    var i, r = this.ra(e, t);
    return this.ta = { pathname: (i = m?.location.pathname) !== null && i !== void 0 ? i : "", pageViewId: t, timestamp: e }, this._instance.scrollManager.resetContext(), r;
  }
  doPageLeave(e) {
    var t;
    return this.ra(e, (t = this.ta) == null ? void 0 : t.pageViewId);
  }
  doEvent() {
    var e;
    return { $pageview_id: (e = this.ta) == null ? void 0 : e.pageViewId };
  }
  ra(e, t) {
    var i = this.ta;
    if (!i) return { $pageview_id: t };
    var r = { $pageview_id: t, $prev_pageview_id: i.pageViewId }, n = this._instance.scrollManager.getContext();
    if (n && !this._instance.config.disable_scroll_properties) {
      var a = n.maxScrollHeight, o = n.lastScrollY, l = n.maxScrollY, u = n.maxContentHeight, h = n.lastContentY, c = n.maxContentY;
      if (!(b(a) || b(o) || b(l) || b(u) || b(h) || b(c))) {
        a = Math.ceil(a), o = Math.ceil(o), l = Math.ceil(l), u = Math.ceil(u), h = Math.ceil(h), c = Math.ceil(c);
        var d = a > 1 ? Je(o / a, 0, 1, S) : 1, p = a > 1 ? Je(l / a, 0, 1, S) : 1, v = u > 1 ? Je(h / u, 0, 1, S) : 1, f = u > 1 ? Je(c / u, 0, 1, S) : 1;
        r = Q(r, { $prev_pageview_last_scroll: o, $prev_pageview_last_scroll_percentage: d, $prev_pageview_max_scroll: l, $prev_pageview_max_scroll_percentage: p, $prev_pageview_last_content: h, $prev_pageview_last_content_percentage: v, $prev_pageview_max_content: c, $prev_pageview_max_content_percentage: f });
      }
    }
    return i.pathname && (r.$prev_pageview_pathname = i.pathname), i.timestamp && (r.$prev_pageview_duration = (e.getTime() - i.timestamp.getTime()) / 1e3), r;
  }
}
var ts = ["flags", "surveys"], Yu = { [_o]: { exposure: "hidden" }, [Rt]: { exposure: "hidden" }, __cmpns: { exposure: "hidden" }, [us]: { exposure: "hidden" }, [cr]: { exposure: "event" }, [dr]: { exposure: "hidden" }, [_r]: { exposure: "hidden" }, [vr]: { exposure: "event" }, [pr]: { exposure: "hidden" }, [fr]: { exposure: "event" }, [gr]: { exposure: "event" }, [Yr]: { exposure: "event" }, [Zr]: { exposure: "hidden" }, [mr]: { exposure: "event" }, [xt]: { exposure: "hidden" }, $session_recording_enabled_server_side: { exposure: "hidden" }, [Dt]: { exposure: "hidden" }, [Qr]: { exposure: "event" }, [mo]: { exposure: "event", shouldSkipFromEventProperties: (s) => le(s) }, $session_past_minimum_duration: { exposure: "event" }, $session_recording_url_trigger_activated_session: { exposure: "event" }, $session_recording_event_trigger_activated_session: { exposure: "event" }, $debug_first_full_snapshot_timestamp: { exposure: "event" }, $sess_rec_flush_size: { exposure: "hidden" }, [Ee]: { exposure: "hidden", storageGroup: "flags" }, [Ne]: { exposure: "hidden", storageGroup: "flags" }, [Ns]: { exposure: "hidden" }, [ut]: { exposure: "hidden", storageGroup: "flags" }, [He]: { exposure: "hidden", storageGroup: "flags" }, [ht]: { exposure: "hidden", storageGroup: "flags", volatile: true }, [Bt]: { exposure: "hidden", storageGroup: "flags" }, [Ue]: { exposure: "hidden" }, [bt]: { exposure: "hidden" }, [Ce]: { exposure: "hidden" }, [Ke]: { exposure: "hidden" }, [yr]: { exposure: "hidden", storageGroup: "surveys" }, [ii]: { exposure: "hidden", storageGroup: "surveys", volatile: true }, [br]: { exposure: "event" }, [js]: { exposure: "hidden" }, [qs]: { exposure: "hidden" }, [hs]: { exposure: "hidden" }, $product_tours_activated: { exposure: "hidden" }, $product_tours_activated_session: { exposure: "hidden" }, $conversations_widget_session_id: { exposure: "event" }, $conversations_ticket_id: { exposure: "event" }, $conversations_widget_state: { exposure: "event" }, $conversations_user_traits: { exposure: "event" }, [et]: { exposure: "hidden" }, [cs]: { exposure: "hidden" }, [ko]: { exposure: "event" }, [Ht]: { exposure: "hidden" }, [rt]: { exposure: "hidden", storageGroup: "flags", volatile: true }, [N]: { exposure: "hidden" }, [wr]: { exposure: "hidden" }, [xr]: { exposure: "hidden" }, [kr]: { exposure: "hidden" }, [Er]: { exposure: "hidden" }, [ri]: { exposure: "hidden" }, [ni]: { exposure: "hidden" }, [yo]: { exposure: "event" }, [bo]: { exposure: "event" }, [wo]: { exposure: "event" }, [xo]: { exposure: "event" }, [So]: { exposure: "event" }, [Po]: { exposure: "event" }, [Sr]: { exposure: "event" }, $sdk_debug_replay_event_trigger_status: { exposure: "event" }, $sdk_debug_replay_linked_flag_trigger_status: { exposure: "event" }, $sdk_debug_replay_matched_recording_trigger_groups: { exposure: "event" }, $sdk_debug_replay_pending_trigger_conditions: { exposure: "event" }, $sdk_debug_replay_remote_trigger_matching_config: { exposure: "event" }, $sdk_debug_replay_trigger_groups_count: { exposure: "event" }, $sdk_debug_replay_url_trigger_status: { exposure: "event" }, $session_recording_start_reason: { exposure: "event" } }, Zu = [["$posthog_sr_group_event_trigger_", { exposure: "hidden" }], ["$posthog_sr_group_url_trigger_", { exposure: "hidden" }], ["$posthog_sr_group_sampling_", { exposure: "hidden" }]], me = (s) => {
  var e = Yu[s];
  if (e) return e;
  for (var t of Zu) {
    var i = t[1];
    if (s.indexOf(t[0]) === 0) return i;
  }
}, Lt = (s, e) => {
  try {
    return JSON.stringify(s, (t, i) => typeof i == "bigint" ? i.toString() : i, e);
  } catch {
    return Ta(s);
  }
}, Wt = (s) => {
  var e = k?.createElement("a");
  return b(e) ? null : (e.href = s, e);
}, Kt = function(s, e) {
  for (var t, i = ((s.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&"), r = 0; i.length > r; r++) {
    var n = i[r].split("=");
    if (n[0] === e) {
      t = n;
      break;
    }
  }
  if (!O(t) || 2 > t.length) return "";
  var a = t[1];
  try {
    a = decodeURIComponent(a);
  } catch {
    S.error("Skipping decoding for malformed query param: " + a);
  }
  return a.replace(/\+/g, " ");
}, xs = function(s, e, t) {
  if (!s || !e || !e.length) return s;
  for (var i = s.split("#"), r = i[1], n = (i[0] || "").split("?"), a = n[1], o = n[0], l = (a || "").split("&"), u = [], h = 0; l.length > h; h++) {
    var c = l[h].split("=");
    O(c) && (e.includes(c[0]) ? u.push(c[0] + "=" + t) : u.push(l[h]));
  }
  var d = o;
  return a != null && (d += "?" + u.join("&")), r != null && (d += "#" + r), d;
}, hi = function(s, e) {
  var t = s.match(new RegExp(e + "=([^&]*)"));
  return t ? t[1] : null;
}, Vo = (s, e) => s >= e && Ia(), zo = (s, e, t, i) => {
  if (s === 0) {
    if (Ia()) {
      var r = e + 1;
      return r === t && i(), r;
    }
    return e;
  }
  return 0;
}, Cs = "https?://(.*)", Jt = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "irclid", "_kx"], Qu = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Jt], ks = "<masked>", Xu = ["li_fat_id"];
function Go(s, e, t) {
  if (!k) return {};
  var i, r = e ? [...Jt, ...t || []] : [], n = Uo(xs(k.URL, r, ks), s), a = (i = {}, W(Xu, function(o) {
    var l = $r(o);
    i[o] = l || null;
  }), i);
  return Q(a, n);
}
function Uo(s, e) {
  var t = Qu.concat(e || []), i = {};
  return W(t, function(r) {
    var n = Kt(s, r);
    i[r] = n || null;
  }), i;
}
function Wo(s) {
  var e = (function(n) {
    return n ? n.search(Cs + "google.([^/?]*)") === 0 ? "google" : n.search(Cs + "bing.com") === 0 ? "bing" : n.search(Cs + "yahoo.com") === 0 ? "yahoo" : n.search(Cs + "duckduckgo.com") === 0 ? "duckduckgo" : null : null;
  })(s), t = e != "yahoo" ? "q" : "p", i = {};
  if (!le(e)) {
    i.$search_engine = e;
    var r = k ? Kt(k.referrer, t) : "";
    r.length && (i.ph_keyword = r);
  }
  return i;
}
function Kn() {
  return navigator.language || navigator.userLanguage;
}
var ci = "$direct";
function Ko() {
  return k?.referrer || ci;
}
function Jo(s, e, t) {
  t === void 0 && (t = false);
  var i = s ? [...Jt, ...e || []] : [], r = t ? ct(re?.href) : re?.href, n = r?.substring(0, 1e3);
  return { r: Ko().substring(0, 1e3), u: n ? xs(n, i, ks) : void 0 };
}
function Yo(s, e) {
  var t;
  e === void 0 && (e = false);
  var i = s.r, r = s.u, n = e ? ct(r) : r, a = { $referrer: i, $referring_domain: i == null ? void 0 : i == ci ? ci : (t = Wt(i)) == null ? void 0 : t.host };
  if (n) {
    a.$current_url = n;
    var o = Wt(n);
    a.$host = o?.host, a.$pathname = o?.pathname;
    var l = Uo(n);
    Q(a, l);
  }
  if (i) {
    var u = Wo(i);
    Q(a, u);
  }
  return a;
}
function Zo() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return;
  }
}
function eh() {
  try {
    return (/* @__PURE__ */ new Date()).getTimezoneOffset();
  } catch {
    return;
  }
}
var th = { flags: rt, surveys: ii }, sh = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"], As = (s) => s + "_cookie_identity_change_pending", ce = "main", Xe = [Ee, Ne, ut, He, ht, rt, Bt, Ce], Ni = (s) => Xe.indexOf(s) !== -1, ft = (s, e) => {
  try {
    return JSON.stringify(s) === JSON.stringify(e);
  } catch {
    return s === e;
  }
}, $t = (s) => {
  if (!s) return {};
  var e = JSON.parse(s);
  return G(e) ? e : {};
}, Jn = (s, e) => {
  W(s, (t, i) => {
    var r = me(i);
    r && r.exposure !== "event" || {}.hasOwnProperty.call(e, i) || delete s[i];
  });
};
class ji {
  constructor(e, t, i) {
    if (i === void 0 && (i = true), this.na = {}, this.sa = false, this.aa = false, this.oa = false, this.la = false, this.ua = /* @__PURE__ */ new Map(), this.ha = false, this.da = false, this.va = false, this.ca = /* @__PURE__ */ new Set(), this.gn = e, this.fa = i, this.props = {}, this.pa = void 0, this.ga = ((n) => {
      var a = "";
      return n.token && (a = n.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), n.persistence_name ? "ph_" + n.persistence_name : "ph_" + a + "_posthog";
    })(e), this.Gs = this.ma(e), this.aa = this.ya(e), this.load(), this.ba(), e.debug && S.info("Persistence loaded", e.persistence, w({}, this.props)), this.update_config(e, e, t), this.save(), m) {
      var r = () => this.flush();
      Y(m, "beforeunload", r, { capture: false }), Y(m, "pagehide", r, { capture: false }), this._a = (n) => {
        if (this.sa && (!n.storageArea || n.storageArea === m?.localStorage) && n.key) if (n.key !== this.ga) {
          if (this.aa) {
            var a = ts.find((o) => n.key === this.wa(o));
            a && this.ka(n.key, a);
          }
        } else this.ka(n.key, ce);
      }, Y(m, "storage", this._a);
    }
  }
  markCrossTabFeatureFlagChanges(e) {
    Object.entries(e).forEach((t) => {
      var i = t[0], r = t[1], n = this.ua.get(i);
      if (Ni(i) && n !== true) if (r !== true) {
        var a = new Set(n || []);
        r.forEach((o) => a.add(o)), a.size && this.Sa(i, a);
      } else this.Sa(i, true);
    });
  }
  onCrossTabFeatureFlagChange(e) {
    return this.ca.add(e), () => this.ca.delete(e);
  }
  destroy() {
    this._a && m && (m.removeEventListener("storage", this._a), this._a = void 0), this.ca.clear();
  }
  ka(e, t, i) {
    if (i === void 0 && (i = true), this.xa) return false;
    var r, n;
    try {
      if (n = B.ni(e), le(n)) {
        var a = this.Ca(t);
        return a.storageValue = null, t !== ce && (a.persisted = false), false;
      }
      r = $t(n);
    } catch {
      return false;
    }
    var o = t === ce ? r : B.si(this.ga);
    if (o && this.Ta(o)) return false;
    var l = this.Ma(r, t, i);
    return t === ce && this.aa && !ft(this.Ea().main, r) || this.Ia(r, t, true, n), l;
  }
  Ta(e) {
    var t = this.props[_e], i = e[_e];
    return !b(t) && !b(i) && t !== i;
  }
  Ia(e, t, i, r) {
    var n = this.Ca(t);
    n.storageValue = r, t !== ce && (n.persisted = i);
    try {
      n.fingerprint = this.Ra(e, t);
    } catch {
      n.fingerprint = void 0;
    }
  }
  Ma(e, t, i) {
    var r = false;
    return Xe.forEach((n) => {
      var a, o = (a = me(n)) == null ? void 0 : a.storageGroup;
      if (!(t === ce && this.aa && o || t !== ce && o !== t)) {
        var l = n in e, u = this.Pa(n, l ? e[n] : void 0), h = this.ua.has(n) ? n in this.props : l;
        h === n in this.props && ft(u, this.props[n]) || (h ? this.Aa(n, u, false) : this.Fa(n, false), r = true);
      }
    }), r && i && this.ca.forEach((n) => n()), r;
  }
  Oa() {
    if (!this.sa) return false;
    try {
      this.va = false;
      var e, t = B.ni(this.ga), i = this.Ca(ce), r = false, n = false;
      if (t !== i.storageValue) if (le(t)) i.storageValue = null;
      else {
        if (e = $t(t), this.va = !this.da && this.Ta(e), this.va) return false;
        n = this.Ma(e, ce, false), !this.aa || ft(this.Ea().main, e) ? this.Ia(e, ce, true, t) : i.storageValue = t, r = true;
      }
      return this.aa && ts.forEach((a) => {
        var o = B.ni(this.wa(a)), l = this.Ca(a), u = e || {}, h = r && Xe.some((d) => {
          var p;
          return ((p = me(d)) == null ? void 0 : p.storageGroup) === a && d in u;
        });
        if (o !== l.storageValue || h) {
          if (le(o)) return l.storageValue = null, l.persisted = false, void (h && (n = this.Ma(u, a, false) || n));
          var c = $t(o);
          n = this.Ma(c, a, false) || n, this.Ia(c, a, true, o);
        }
      }), n;
    } catch {
      return false;
    }
  }
  Sa(e, t) {
    this.ua.set(e, t);
    var i = me(e);
    i != null && i.volatile || (this.Ca((this.aa ? i?.storageGroup : void 0) || ce).fingerprint = void 0, this.La(e));
  }
  Da() {
    Xe.forEach((e) => this.ua.set(e, true));
  }
  ba() {
    if (this.sa) try {
      var e = B.ni(this.ga), t = $t(e);
      this.Ca(ce).storageValue = e, Xe.forEach((i) => {
        var r, n = this.aa ? (r = me(i)) == null ? void 0 : r.storageGroup : void 0, a = n ? B.ni(this.wa(n)) : null;
        if (n) {
          var o = this.Ca(n);
          o.storageValue = a, o.persisted = !le(a);
        }
        var l = n && !le(a) ? $t(a) : t;
        i in this.props ? this.$a(i, l[i], this.props[i]) : i in l && this.Sa(i, true);
      });
    } catch {
    }
  }
  Pa(e, t) {
    var i = this.ua.get(e);
    if (!i) return t;
    if (i === true) return this.props[e];
    if (e === Ne) {
      var r = new Set(O(t) ? t : []), n = new Set(O(this.props[e]) ? this.props[e] : []);
      return i.forEach((l) => n.has(l) ? r.add(l) : r.delete(l)), Array.from(r);
    }
    var a = G(t) ? w({}, t) : {}, o = G(this.props[e]) ? this.props[e] : {};
    return i.forEach((l) => {
      l in o ? a[l] = o[l] : delete a[l];
    }), a;
  }
  $a(e, t, i) {
    if (Ni(e)) {
      var r = this.ua.get(e);
      if (r !== true) {
        var n = t;
        if (this.sa) try {
          var a, o = this.aa ? (a = me(e)) == null ? void 0 : a.storageGroup : void 0, l = o ? this.wa(o) : this.ga;
          n = $t(B.ni(l))[e];
        } catch {
        }
        var u = new Set(r || []);
        if (e === Ne) {
          if (!b(t) && !O(t) || !b(n) && !O(n) || !O(i)) return void this.Sa(e, true);
          var h = new Set(t || []), c = new Set(n || []), d = new Set(i);
          (/* @__PURE__ */ new Set([...h, ...d])).forEach((f) => {
            h.has(f) !== d.has(f) && u.add(f);
          }), u.forEach((f) => {
            c.has(f) === d.has(f) && u.delete(f);
          });
        } else {
          if (!G(i)) return void (ft(n, i) ? this.ua.delete(e) : this.Sa(e, true));
          if (!b(t) && !G(t) || b(t) && Le(i) && b(n)) return void this.Sa(e, true);
          var p = G(t) ? t : {}, v = G(n) ? n : {};
          (/* @__PURE__ */ new Set([...Object.keys(p), ...Object.keys(i)])).forEach((f) => {
            f in p == f in i && ft(p[f], i[f]) || u.add(f);
          }), u.forEach((f) => {
            f in v == f in i && ft(v[f], i[f]) && u.delete(f);
          });
        }
        u.size ? this.Sa(e, u) : this.ua.delete(e);
      }
    }
  }
  Na() {
    var e, t = (e = this.gn) == null ? void 0 : e.persistence_save_debounce_ms;
    return ue(t) && t > 0 ? t : 0;
  }
  qa(e) {
    if (this.gn.cookieWinsOnConflict && this.gn.persistence.toLowerCase() === "localstorage+cookie") if (e) try {
      var t = Ri(e, this.gn.cookie_persisted_properties || []), i = Mn(t, this.gn.cookie_persisted_properties || []), r = JSON.stringify(t) + "|" + JSON.stringify(i), n = ie.ni(this.ga) || void 0;
      n && Di(this.ga, n) === r && (this.ja = r, this.Ba = n);
    } catch {
    }
    else try {
      var a = ie.ni(this.ga) || void 0;
      this.ja = a ? Di(this.ga, a) : void 0, this.Ba = a;
    } catch {
    }
  }
  syncCookieProperties() {
    return this.Ha(this.gn);
  }
  Ha(e, t) {
    if (t === void 0 && (t = false), this.xa && !t || this.la || !e.cookieWinsOnConflict || e.persistence.toLowerCase() !== "localstorage+cookie") return false;
    var i;
    try {
      i = ie.ni(this.ga) || void 0;
    } catch {
    }
    if (!i || i === this.Ba) return false;
    var r, n = Di(this.ga, i);
    try {
      r = Mi(JSON.parse(i));
    } catch {
      return false;
    }
    if ((ie.ni(this.ga) || void 0) !== i) return false;
    this.ja = n, this.Ba = i;
    var a = Rn(this.ga, i), o = [...wt, ...a.properties], l = {};
    if (Object.keys(r).forEach((_) => {
      var g = r[_];
      (b(g) || le(g) || g === "" || _ === N && g !== he && g !== ye) && (l[_] = true, delete r[_]);
    }), Le(r)) return false;
    var u = _e in r || r[N] === he || r[N] === ye, h = this.props, c = h[_e], d = h[N], p = Q({}, h);
    [...wt, ...e.cookie_persisted_properties || []].forEach((_) => {
      if (o.indexOf(_) !== -1 && !(_ in r) && !l[_] && (u || _ !== _e && _ !== N)) {
        var g = p[_];
        !a.isValid && wt.indexOf(_) !== -1 && (g === false || g === 0) || delete p[_];
      }
    }), this.props = Q(p, r), Xe.forEach((_) => {
      var g = _ in this.props;
      _ in h === g && ft(h[_], this.props[_]) || (g ? this.$a(_, h[_], this.props[_]) : this.Sa(_, true));
    }), !u || N in r || N in this.props || this.Aa(N, he);
    var v = this.props[_e], f = this.props[N];
    return !u || v === c && f === d || (this.da = true, this.oa = true, J.ii(As(this.ga), true), this.Fa(Ce), this.Fa(Ne), this.Fa(Ee), this.Fa(ut), this.Fa(He), this.Fa(ht), this.Fa(rt), this.Fa(Ht), this.Fa(et), f === he && (d === ye || r[N] === he || !b(c) && v !== c) && (Jn(this.props, r), this.Fa(Ke)), f === ye ? this.props.$user_id = v : delete this.props.$user_id, this.Fa(Rt)), true;
  }
  consumeCookieIdentityChange() {
    var e = As(this.ga), t = this.oa || !!J.ni(e);
    return this.oa = false, t && J.ai(e), t;
  }
  za(e) {
    return e === void 0 && (e = false), !(this.la || this.xa && !e || !this.gn.cookieWinsOnConflict || this.gn.persistence.toLowerCase() !== "localstorage+cookie" || (this.la = true, 0));
  }
  Ua() {
    this.la && (b(this.Wa) || (clearTimeout(this.Wa), this.Wa = void 0), delete this.na[ce], this.Va(true));
  }
  Ga(e) {
    if (e === void 0 && (e = true), this.la) try {
      e ? this.Ua() : b(this.Wa) || (clearTimeout(this.Wa), this.Wa = void 0);
    } finally {
      this.la = false;
    }
  }
  isDisabled() {
    return !!this.xa;
  }
  ma(e) {
    sh.indexOf(e.persistence.toLowerCase()) === -1 && (S.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"), e.persistence = "localStorage+cookie");
    var t, i = (function(a, o) {
      a === void 0 && (a = []), o === void 0 && (o = false);
      var l = [...wt, ...a];
      return w({}, B, { si(u) {
        try {
          var h, c = {};
          try {
            h = ie.ni(u) || void 0, c = h ? Mi(JSON.parse(h)) : {};
          } catch {
          }
          var d, p = JSON.parse(B.ni(u) || "{}");
          if (o) {
            var v = Rn(u, h), f = [...wt, ...v.properties], _ = {};
            Object.keys(c).forEach((E) => {
              var L = c[E];
              le(L) || L === "" || E === N && L !== he && L !== ye || (_[E] = L);
            });
            var g = _e in _ || _[N] === he || _[N] === ye;
            if (Object.keys(_).length > 0) {
              var y, x = p[_e], P = (y = p[N]) !== null && y !== void 0 ? y : he;
              l.forEach((E) => {
                if (f.indexOf(E) !== -1 && !(E in c) && (g || E !== _e && E !== N)) {
                  var L = p[E];
                  !v.isValid && wt.indexOf(E) !== -1 && (L === false || L === 0) || delete p[E];
                }
              }), !g || N in c || N in p || (p[N] = he), !g || (_e in _ ? _[_e] : p[_e]) === x && (N in _ ? _[N] : p[N]) === P || (Oi.forEach((E) => delete p[E]), _[N] === ye && _e in _ ? p.$user_id = _[_e] : delete p.$user_id, _[N] !== ye && (delete p[ko], delete p[Ke]), delete p.__alias);
            }
            d = Q(p, _);
          } else d = Q(c, p);
          return B.ii(u, d), d;
        } catch {
        }
        return null;
      }, ii(u, h, c, d, p, v) {
        var f = B.ii(u, h, void 0, void 0, v);
        try {
          var _ = Ri(h, a);
          if (Object.keys(_).length) {
            if (o) {
              var g = li(u), y = Mn(_, a);
              if (ie.ii(g, y, c, d, p, v), ie.ni(g) !== JSON.stringify(y)) {
                ie.ai(g, d);
                var x = Ri(h);
                return ie.ii(u, x, c, d, p, v), f;
              }
            }
            ie.ii(u, _, c, d, p, v);
          }
        } catch (P) {
          B.oi(P);
        }
        return f;
      }, ai(u, h) {
        try {
          m?.localStorage.removeItem(u), ie.ai(u, h), ie.ai(li(u), h);
        } catch (c) {
          B.oi(c);
        }
      } });
    })(e.cookie_persisted_properties || [], e.cookieWinsOnConflict), r = false, n = e.persistence.toLowerCase();
    return n === "localstorage" && B.ri() ? (t = B, r = true) : n === "localstorage+cookie" && i.ri() ? (t = i, r = true) : n === "sessionstorage" && J.ri() ? t = J : n === "memory" ? t = Ir : n === "cookie" && ie.ri() ? t = ie : i.ri() ? (t = i, r = true) : t = ie.ri() ? ie : Ir, this.sa = r, t;
  }
  wa(e) {
    return this.ga + "__" + e;
  }
  ya(e) {
    return this.sa && !!e.split_storage;
  }
  properties() {
    var e = {};
    return W(this.props, (t, i) => {
      var r = me(i);
      if (!r || r.exposure === "event") {
        if (r != null && r.shouldSkipFromEventProperties != null && r.shouldSkipFromEventProperties(t)) return;
        e[i] = t;
      }
    }), e;
  }
  load(e) {
    if (e === void 0 && (e = false), !this.xa || e) {
      var t = this.gn.cookieWinsOnConflict && this.gn.persistence.toLowerCase() === "localstorage+cookie", i = t ? B.si(this.ga) : null, r = {};
      if (t) try {
        W(r = Mi(ie.si(this.ga)), (v, f) => {
          (b(v) || le(v) || v === "") && delete r[f];
        });
      } catch {
      }
      var n = this.Gs.si(this.ga);
      if (n && (this.props = Q({}, n)), this.aa && this.Za(), t && n) {
        var a, o, l = i?.[_e], u = (a = i?.[N]) !== null && a !== void 0 ? a : he, h = n[_e], c = (o = n[N]) !== null && o !== void 0 ? o : he;
        if (h !== l || c !== u) {
          this.oa = true, J.ii(As(this.ga), true);
          var d = Q({}, this.props);
          Oi.forEach((v) => delete d[v]), c === he && (u === ye || r[N] === he || !b(l) && h !== l) && (Jn(d, r), delete d[Ke]), this.props = d;
          var p = /* @__PURE__ */ new Set();
          Oi.forEach((v) => {
            var f, _ = (f = me(v)) == null ? void 0 : f.storageGroup;
            _ && p.add(_);
          }), p.forEach((v) => {
            var f = {};
            W(this.props, (_, g) => {
              var y;
              ((y = me(g)) == null ? void 0 : y.storageGroup) === v && (f[g] = _);
            }), Le(f) ? (B.ai(this.wa(v)), this.na[v] = {}) : B.ii(this.wa(v), f) && (this.na[v] = { persisted: true, fingerprint: this.Ra(f, v) });
          });
        }
      }
      J.ni(As(this.ga)) && (this.oa = true);
    }
  }
  Za() {
    for (var e of ts) {
      var t = B.si(this.wa(e));
      if (t && !Le(t)) {
        var i = this.Ca(e);
        i.persisted = true, this.Qa(e) || (i.fingerprint = this.Ra(t, e)), this.Ja(e, t) || Q(this.props, t);
      }
    }
  }
  Qa(e) {
    return Object.keys(this.props).some((t) => {
      var i;
      return ((i = me(t)) == null ? void 0 : i.storageGroup) === e;
    });
  }
  Ja(e, t) {
    var i = th[e];
    if (!i) return false;
    var r = t[i], n = this.props[i];
    return ue(r) && ue(n) && n > r;
  }
  refreshKey(e) {
    var t;
    if (!this.xa) {
      var i = this.aa ? (t = me(e)) == null ? void 0 : t.storageGroup : void 0, r = i ? B.si(this.wa(i)) : this.Gs.si(this.ga);
      if (r && e in r) this.Aa(e, r[e]);
      else {
        if (i) {
          var n = this.Gs.si(this.ga);
          if (n && e in n) return void this.Aa(e, n[e]);
        }
        this.Fa(e);
      }
    }
  }
  save() {
    if (!this.xa) {
      var e = this.Na();
      e > 0 ? b(this.Wa) && (this.Wa = setTimeout(() => {
        this.Wa = void 0, this.Va();
      }, e)) : this.Va();
    }
  }
  flush() {
    b(this.Wa) || (clearTimeout(this.Wa), this.Wa = void 0, this.Va());
  }
  Va(e) {
    if (e === void 0 && (e = false), !(this.xa || this.la && !e)) {
      e || this.syncCookieProperties();
      var t = !e && !this.ha;
      t || (this.va = false);
      var i = !!t && this.Oa();
      if (this.va) this.gn.debug && S.warn("skipping persistence write because storage belongs to a different distinct ID");
      else {
        if (this.aa) return this.Ka(), void (i && this.ca.forEach((n) => n()));
        var r = this.Ya(this.Gs, this.ga, this.props, ce);
        r === "written" && this.qa(this.props), r !== "failed" && (this.ua.clear(), this.da = false), i && this.ca.forEach((n) => n());
      }
    }
  }
  Ka() {
    var e = this, t = this.Ea(), i = t.main, r = t.groups, n = this.Ya(this.Gs, this.ga, i, ce);
    n === "written" && this.qa(i), n !== "failed" && (this.da = false, Xe.forEach((l) => {
      var u;
      (u = me(l)) != null && u.storageGroup || this.ua.delete(l);
    }));
    var a = function(l) {
      var u, h = r[l];
      if (Le(h) && ((u = e.na[l]) == null || !u.persisted)) return Xe.forEach((d) => {
        var p;
        ((p = me(d)) == null ? void 0 : p.storageGroup) === l && e.ua.delete(d);
      }), 1;
      var c = e.Ya(B, e.wa(l), h, l);
      c !== "failed" && Xe.forEach((d) => {
        var p = me(d);
        p?.storageGroup !== l || c !== "written" && p.volatile || e.ua.delete(d);
      });
    };
    for (var o of ts) a(o);
  }
  Ea() {
    var e = {}, t = { flags: {}, surveys: {} };
    return W(this.props, (i, r) => {
      var n, a = (n = me(r)) == null ? void 0 : n.storageGroup;
      a ? t[a][r] = i : e[r] = i;
    }), { main: e, groups: t };
  }
  Ra(e, t) {
    if (t === ce) return JSON.stringify(e) + "|" + this.Xa + "|" + this.eo + "|" + this.io;
    var i = {};
    return W(e, (r, n) => {
      var a;
      i[n] = (a = me(n)) != null && a.volatile ? "__volatile__" : r;
    }), JSON.stringify(i);
  }
  Ya(e, t, i, r) {
    var n, a = this.Ca(r);
    if (r !== ce && !a.dirty && !b(a.fingerprint)) return "skipped";
    try {
      if ((n = this.Ra(i, r)) === a.fingerprint) return a.dirty = false, "skipped";
    } catch {
      n = void 0;
    }
    return e.ii(t, i, this.Xa, this.eo, this.io, this.gn.debug) ? (a.dirty = false, r !== ce && (a.persisted = true), b(n) || (a.fingerprint = n), this.sa && (a.storageValue = B.ni(t)), "written") : (this.gn.debug && S.warn('failed to persist storage entry "' + t + '"; will retry on next save'), "failed");
  }
  remove(e) {
    var t = (e === void 0 ? {} : e).keepGroupEntries, i = t !== void 0 && t;
    if (this.Da(), b(this.Wa) || (clearTimeout(this.Wa), this.Wa = void 0), this.Gs.ai(this.ga, false), this.Gs.ai(this.ga, true), !i && this.fa) for (var r of ts) B.ai(this.wa(r));
    i ? delete this.na[ce] : this.na = {}, this.ja = void 0, this.Ba = void 0;
  }
  clear() {
    this.remove(), this.props = {};
  }
  register_once(e, t, i) {
    if (G(e)) {
      this.syncCookieProperties(), b(t) && (t = "None"), this.Xa = b(i) ? this.ro : i;
      var r = false;
      if (W(e, (n, a) => {
        this.props.hasOwnProperty(a) && this.props[a] !== t || (this.Aa(a, n), r = true);
      }), r) return this.save(), true;
    }
    return false;
  }
  register(e, t) {
    if (G(e)) {
      this.syncCookieProperties(), this.Xa = b(t) ? this.ro : t;
      var i = false;
      if (W(e, (r, n) => {
        e.hasOwnProperty(n) && (this.props[n] !== r || G(r) || O(r)) && (this.Aa(n, r), i = true);
      }), i) return this.save(), true;
    }
    return false;
  }
  unregister(e) {
    this.syncCookieProperties();
    var t = typeof e == "string" ? [e] : e, i = false;
    for (var r of t) r in this.props && (this.Fa(r), i = true);
    i && this.save();
  }
  update_campaign_params() {
    var e = k?.URL;
    if (e !== this.pa) {
      var t = Go(this.gn.custom_campaign_params, this.gn.mask_personal_data_properties, this.gn.custom_personal_data_properties);
      Le(en(t)) || this.register(t), this.pa = e;
    }
  }
  update_search_keyword() {
    var e;
    this.register((e = k?.referrer) ? Wo(e) : {});
  }
  update_referrer_info() {
    var e;
    this.register_once({ $referrer: Ko(), $referring_domain: k != null && k.referrer && ((e = Wt(k.referrer)) == null ? void 0 : e.host) || ci }, void 0);
  }
  set_initial_person_info() {
    this.props[kr] || this.props[Er] || this.register_once({ [ri]: Jo(this.gn.mask_personal_data_properties, this.gn.custom_personal_data_properties, this.gn.disable_capture_url_hashes) }, void 0);
  }
  get_initial_props() {
    var e = {};
    W([Er, kr], (r) => {
      var n = this.props[r];
      n && W(n, function(a, o) {
        e["$initial_" + ir(o)] = a;
      });
    });
    var t = this.props[ri];
    if (t) {
      var i = (function(r, n) {
        n === void 0 && (n = false);
        var a = Yo(r, n), o = {};
        return W(a, function(l, u) {
          o["$initial_" + ir(u)] = l;
        }), o;
      })(t, this.gn.disable_capture_url_hashes);
      Q(e, i);
    }
    return e;
  }
  safe_merge(e) {
    return W(this.props, function(t, i) {
      i in e || (e[i] = t);
    }), e;
  }
  update_config(e, t, i) {
    var r = e.persistence !== t.persistence, n = !((f, _) => {
      if (f.length !== _.length) return false;
      var g = [...f].sort(), y = [..._].sort();
      return g.every((x, P) => x === y[P]);
    })(e.cookie_persisted_properties || [], t.cookie_persisted_properties || []), a = r || n, o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict, l = e.disable_persistence || !!i, u = !!this.xa && !l;
    l || this.Ha(t, u), this.gn = e, !l && (r || n || o) && (this.ja = void 0, this.Ba = void 0, this.Ha(w({}, e, { cookie_persisted_properties: t.cookie_persisted_properties }), u));
    var h = a || o ? this.ma(e) : this.Gs, c = this.ya(e), d = a || c !== this.aa, p = !l && (d || e.cross_subdomain_cookie !== this.eo || e.secure_cookie !== this.io) && this.za(u);
    this.ha = d;
    try {
      if (this.ro = this.Xa = e.cookie_expiration, this.set_disabled(l), this.set_cross_subdomain(e.cross_subdomain_cookie), this.set_secure(e.secure_cookie), d) {
        var v = this.props;
        this.clear(), this.Gs = h, this.aa = c, this.props = v, this.save();
      } else o && (this.Gs = h, l || (delete this.na[ce], this.Va()));
    } finally {
      this.ha = false, p && this.Ga();
    }
  }
  set_disabled(e) {
    this.xa = e, this.xa ? this.remove() : this.save();
  }
  set_cross_subdomain(e) {
    e !== this.eo && (this.eo = e, this.remove({ keepGroupEntries: true }), this.save());
  }
  set_secure(e) {
    e !== this.io && (this.io = e, this.remove({ keepGroupEntries: true }), this.save());
  }
  set_event_timer(e, t) {
    var i = this.props[us] || {};
    i[e] = t, this.Aa(us, i), this.save();
  }
  remove_event_timer(e) {
    var t = this.props[us] || {}, i = t[e];
    return b(i) || (delete t[e], this.Aa(us, t), this.save()), i;
  }
  get_property(e) {
    return this.props[e];
  }
  set_property(e, t) {
    this.Aa(e, t), this.save();
  }
  Aa(e, t, i) {
    var r;
    i === void 0 && (i = true);
    var n = this.props[e];
    this.props[e] = t, i && (e !== _e && e !== N || n === t || (this.da = true), this.$a(e, n, t), (r = me(e)) != null && r.volatile || this.La(e));
  }
  Fa(e, t) {
    t === void 0 && (t = true), delete this.props[e], t && (Ni(e) && this.Sa(e, true), this.La(e));
  }
  La(e) {
    var t, i = (t = me(e)) == null ? void 0 : t.storageGroup;
    i && (this.Ca(i).dirty = true);
  }
  Ca(e) {
    return this.na[e] || (this.na[e] = {});
  }
}
function Ts(s) {
  var e = true;
  return { dispose() {
    if (e) {
      e = false;
      var t = s();
      t && xe(t.then) && t.then(void 0, () => {
      });
    }
  } };
}
var Ae = { GZipJS: "gzip-js", Base64: "base64" }, ss = { Activation: "events", Cancellation: "cancelEvents" }, qi = { Popover: "popover", API: "api", Widget: "widget" }, st = { SHOWN: "survey shown", DISMISSED: "survey dismissed", SENT: "survey sent" }, Bi = { SURVEY_ID: "$survey_id", SURVEY_ITERATION: "$survey_iteration", SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date" }, Or = { Popover: "popover", Inline: "inline" }, ih = { SHOWN: "product tour shown" }, Yn = { TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date", TOUR_TYPE: "$product_tour_type" }, Zn = ee("[RateLimiter]");
class rh {
  constructor(e) {
    this.serverLimits = {}, this.lastEventRateLimited = false, this.checkForLimiting = (t) => {
      var i = t.text;
      if (i && i.length) try {
        (JSON.parse(i).quota_limited || []).forEach((r) => {
          Zn.info((r || "events") + " is quota limited."), this.serverLimits[r] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
        });
      } catch (r) {
        return void Zn.warn('could not rate limit - continuing. Error: "' + r?.message + '"', { text: i });
      }
    }, this.instance = e, this.lastEventRateLimited = this.clientRateLimitContext(true).isRateLimited;
  }
  get captureEventsPerSecond() {
    var e;
    return ((e = this.instance.config.rate_limiting) == null ? void 0 : e.events_per_second) || 10;
  }
  get captureEventsBurstLimit() {
    var e;
    return Math.max(((e = this.instance.config.rate_limiting) == null ? void 0 : e.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond);
  }
  clientRateLimitContext(e) {
    var t, i, r;
    e === void 0 && (e = false);
    var n = this.captureEventsBurstLimit, a = this.captureEventsPerSecond, o = (/* @__PURE__ */ new Date()).getTime(), l = (t = (i = this.instance.persistence) == null ? void 0 : i.get_property(xr)) !== null && t !== void 0 ? t : { tokens: n, last: o };
    l.tokens += (o - l.last) / 1e3 * a, l.last = o, l.tokens > n && (l.tokens = n);
    var u = 1 > l.tokens;
    if (u || e || (l.tokens = Math.max(0, l.tokens - 1)), u && !e) {
      var h = (ue(l.dropped) ? l.dropped : 0) + 1;
      l.dropped = h, !this.lastEventRateLimited && this.no(h) && (l.dropped = 0);
    }
    return this.lastEventRateLimited = u, (r = this.instance.persistence) == null || r.set_property(xr, l), { isRateLimited: u, remainingTokens: l.tokens };
  }
  so(e) {
    var t = this.instance.config.property_denylist;
    return !O(t) || !t.includes(e);
  }
  ao() {
    var e;
    if (this.so("$current_url") && this.so("$pathname") && re != null && re.pathname) return "" + ((e = re.origin) !== null && e !== void 0 ? e : "") + re.pathname;
  }
  no(e) {
    var t, i, r = this.captureEventsBurstLimit, n = this.captureEventsPerSecond, a = this.ao(), o = this.so("$session_id") ? (t = (i = this.instance).get_session_id) == null ? void 0 : t.call(i) : void 0, l = [e + " event(s) dropped since the last warning", a ? "triggered on " + a : void 0, o ? "session " + o : void 0].filter(Boolean).join(", ");
    return !!this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: "posthog-js client rate limited: " + l + ". Config is set to " + n + " events per second and " + r + " events burst limit." }, { skip_client_rate_limiting: true });
  }
  isServerRateLimited(e) {
    var t = this.serverLimits[e || "events"] || false;
    return t !== false && (/* @__PURE__ */ new Date()).getTime() < t;
  }
}
var ot = ee("[RemoteConfig]");
class Qo {
  constructor(e) {
    this._instance = e;
  }
  get remoteConfig() {
    var e;
    return (e = T._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null ? void 0 : e.config;
  }
  oo(e) {
    var t, i;
    (t = T.__PosthogExtensions__) != null && t.loadExternalDependency ? (i = T.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, "remote-config", () => e(this.remoteConfig)) : e();
  }
  lo(e) {
    this._instance._send_request({ method: "GET", url: this._instance.requestRouter.endpointFor("assets", "/array/" + this._instance.config.token + "/config"), callback: e });
  }
  load() {
    try {
      if (this.remoteConfig) return ot.info("Using preloaded remote config", this.remoteConfig), void this.uo(this.remoteConfig);
      if (this._instance.ho()) return void ot.warn("Remote config is disabled. Falling back to local config.");
      this.oo((e) => {
        if (!e) return ot.info("No config found after loading remote JS config. Falling back to JSON."), void this.lo((t) => {
          this.uo(t.json, t);
        });
        this.uo(e);
      });
    } catch (e) {
      ot.error("Error loading remote config", e), this.uo();
    }
  }
  uo(e, t) {
    !e && t && (t.statusCode === 0 ? t.error || ot.warn("Failed to fetch remote config from PostHog.") : ot.error("Failed to fetch remote config from PostHog."));
    try {
      this._instance.uo(e ? { ok: true, config: e } : { ok: false });
    } catch (r) {
      ot.error("Error applying remote config", r);
    }
    if (e?.hasFeatureFlags !== false && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
      var i;
      (i = this._instance.featureFlags) == null || i.ensureFlagsLoaded();
    } catch (r) {
      ot.error("Error loading feature flags", r);
    }
  }
}
var je = Uint8Array, $e = Uint16Array, Yt = Uint32Array, nn = new je([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), an = new je([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), Qn = new je([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), Xo = function(s, e) {
  for (var t = new $e(31), i = 0; 31 > i; ++i) t[i] = e += 1 << s[i - 1];
  var r = new Yt(t[30]);
  for (i = 1; 30 > i; ++i) for (var n = t[i]; t[i + 1] > n; ++n) r[n] = n - t[i] << 5 | i;
  return [t, r];
}, el = Xo(nn, 2), Mr = el[1];
el[0][28] = 258, Mr[258] = 28;
for (var Xn = Xo(an, 0)[1], tl = new $e(32768), ne = 0; 32768 > ne; ++ne) {
  var It = (43690 & ne) >>> 1 | (21845 & ne) << 1;
  tl[ne] = ((65280 & (It = (61680 & (It = (52428 & It) >>> 2 | (13107 & It) << 2)) >>> 4 | (3855 & It) << 4)) >>> 8 | (255 & It) << 8) >>> 1;
}
var gs = function(s, e, t) {
  for (var i = s.length, r = 0, n = new $e(e); i > r; ++r) ++n[s[r] - 1];
  var a, o = new $e(e);
  for (r = 0; e > r; ++r) o[r] = o[r - 1] + n[r - 1] << 1;
  for (a = new $e(i), r = 0; i > r; ++r) a[r] = tl[o[s[r] - 1]++] >>> 15 - s[r];
  return a;
}, Et = new je(288);
for (ne = 0; 144 > ne; ++ne) Et[ne] = 8;
for (ne = 144; 256 > ne; ++ne) Et[ne] = 9;
for (ne = 256; 280 > ne; ++ne) Et[ne] = 7;
for (ne = 280; 288 > ne; ++ne) Et[ne] = 8;
var di = new je(32);
for (ne = 0; 32 > ne; ++ne) di[ne] = 5;
var nh = gs(Et, 9), ah = gs(di, 5), sl = function(s) {
  return (s / 8 >> 0) + (7 & s && 1);
}, il = function(s, e, t) {
  (t == null || t > s.length) && (t = s.length);
  var i = new (s instanceof $e ? $e : s instanceof Yt ? Yt : je)(t - e);
  return i.set(s.subarray(e, t)), i;
}, Ye = function(s, e, t) {
  var i = e / 8 >> 0;
  s[i] |= t <<= 7 & e, s[i + 1] |= t >>> 8;
}, is = function(s, e, t) {
  var i = e / 8 >> 0;
  s[i] |= t <<= 7 & e, s[i + 1] |= t >>> 8, s[i + 2] |= t >>> 16;
}, Hi = function(s, e) {
  for (var t = [], i = 0; s.length > i; ++i) s[i] && t.push({ s: i, f: s[i] });
  var r = t.length, n = t.slice();
  if (!r) return [new je(0), 0];
  if (r == 1) {
    var a = new je(t[0].s + 1);
    return a[t[0].s] = 1, [a, 1];
  }
  t.sort(function(E, L) {
    return E.f - L.f;
  }), t.push({ s: -1, f: 25001 });
  var o = t[0], l = t[1], u = 0, h = 1, c = 2;
  for (t[0] = { s: -1, f: o.f + l.f, l: o, r: l }; h != r - 1; ) o = t[t[c].f > t[u].f ? u++ : c++], l = t[u != h && t[c].f > t[u].f ? u++ : c++], t[h++] = { s: -1, f: o.f + l.f, l: o, r: l };
  var d = n[0].s;
  for (i = 1; r > i; ++i) n[i].s > d && (d = n[i].s);
  var p = new $e(d + 1), v = Rr(t[h - 1], p, 0);
  if (v > e) {
    i = 0;
    var f = 0, _ = v - e, g = 1 << _;
    for (n.sort(function(E, L) {
      return p[L.s] - p[E.s] || E.f - L.f;
    }); r > i; ++i) {
      var y = n[i].s;
      if (e >= p[y]) break;
      f += g - (1 << v - p[y]), p[y] = e;
    }
    for (f >>>= _; f > 0; ) {
      var x = n[i].s;
      e > p[x] ? f -= 1 << e - p[x]++ - 1 : ++i;
    }
    for (; i >= 0 && f; --i) {
      var P = n[i].s;
      p[P] == e && (--p[P], ++f);
    }
    v = e;
  }
  return [new je(p), v];
}, Rr = function(s, e, t) {
  return s.s == -1 ? Math.max(Rr(s.l, e, t + 1), Rr(s.r, e, t + 1)) : e[s.s] = t;
}, ea = function(s) {
  for (var e = s.length; e && !s[--e]; ) ;
  for (var t = new $e(++e), i = 0, r = s[0], n = 1, a = function(l) {
    t[i++] = l;
  }, o = 1; e >= o; ++o) if (s[o] == r && o != e) ++n;
  else {
    if (!r && n > 2) {
      for (; n > 138; n -= 138) a(32754);
      n > 2 && (a(n > 10 ? n - 11 << 5 | 28690 : n - 3 << 5 | 12305), n = 0);
    } else if (n > 3) {
      for (a(r), --n; n > 6; n -= 6) a(8304);
      n > 2 && (a(n - 3 << 5 | 8208), n = 0);
    }
    for (; n--; ) a(r);
    n = 1, r = s[o];
  }
  return [t.subarray(0, i), e];
}, rs = function(s, e) {
  for (var t = 0, i = 0; e.length > i; ++i) t += s[i] * e[i];
  return t;
}, Dr = function(s, e, t) {
  var i = t.length, r = sl(e + 2);
  s[r] = 255 & i, s[r + 1] = i >>> 8, s[r + 2] = 255 ^ s[r], s[r + 3] = 255 ^ s[r + 1];
  for (var n = 0; i > n; ++n) s[r + n + 4] = t[n];
  return 8 * (r + 4 + i);
}, ta = function(s, e, t, i, r, n, a, o, l, u, h) {
  Ye(e, h++, t), ++r[256];
  for (var c = Hi(r, 15), d = c[0], p = c[1], v = Hi(n, 15), f = v[0], _ = v[1], g = ea(d), y = g[0], x = g[1], P = ea(f), E = P[0], L = P[1], j = new $e(19), I = 0; y.length > I; ++I) j[31 & y[I]]++;
  for (I = 0; E.length > I; ++I) j[31 & E[I]]++;
  for (var A = Hi(j, 7), $ = A[0], M = A[1], C = 19; C > 4 && !$[Qn[C - 1]]; --C) ;
  var F, V, z, q, K = u + 5 << 3, te = rs(r, Et) + rs(n, di) + a, de = rs(r, d) + rs(n, f) + a + 14 + 3 * C + rs(j, $) + (2 * j[16] + 3 * j[17] + 7 * j[18]);
  if (te >= K && de >= K) return Dr(e, h, s.subarray(l, l + u));
  if (Ye(e, h, 1 + (te > de)), h += 2, te > de) {
    F = gs(d, p), V = d, z = gs(f, _), q = f;
    var fe = gs($, M);
    for (Ye(e, h, x - 257), Ye(e, h + 5, L - 1), Ye(e, h + 10, C - 4), h += 14, I = 0; C > I; ++I) Ye(e, h + 3 * I, $[Qn[I]]);
    h += 3 * C;
    for (var be = [y, E], Ie = 0; 2 > Ie; ++Ie) {
      var ae = be[Ie];
      for (I = 0; ae.length > I; ++I) Ye(e, h, fe[ge = 31 & ae[I]]), h += $[ge], ge > 15 && (Ye(e, h, ae[I] >>> 5 & 127), h += ae[I] >>> 12);
    }
  } else F = nh, V = Et, z = ah, q = di;
  for (I = 0; o > I; ++I) if (i[I] > 255) {
    var ge;
    is(e, h, F[257 + (ge = i[I] >>> 18 & 31)]), h += V[ge + 257], ge > 7 && (Ye(e, h, i[I] >>> 23 & 31), h += nn[ge]);
    var ve = 31 & i[I];
    is(e, h, z[ve]), h += q[ve], ve > 3 && (is(e, h, i[I] >>> 5 & 8191), h += an[ve]);
  } else is(e, h, F[i[I]]), h += V[i[I]];
  return is(e, h, F[256]), h + V[256];
}, oh = new Yt([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]), lh = (function() {
  for (var s = new Yt(256), e = 0; 256 > e; ++e) {
    for (var t = e, i = 9; --i; ) t = (1 & t && 3988292384) ^ t >>> 1;
    s[e] = t;
  }
  return s;
})(), Vi = function(s, e, t) {
  for (; t; ++e) s[e] = t, t >>>= 8;
};
function uh(s, e) {
  e === void 0 && (e = {});
  var t = /* @__PURE__ */ (function() {
    var c = 4294967295;
    return { p(d) {
      for (var p = c, v = 0; d.length > v; ++v) p = lh[255 & p ^ d[v]] ^ p >>> 8;
      c = p;
    }, d() {
      return 4294967295 ^ c;
    } };
  })(), i = s.length;
  t.p(s);
  var r, n, a, o, l, u = (o = 10 + ((r = e).filename && r.filename.length + 1 || 0), l = 8, (function(c, d, p, v, f, _) {
    var g = c.length, y = new je(v + g + 5 * (1 + Math.floor(g / 7e3)) + f), x = y.subarray(v, y.length - f), P = 0;
    if (!d || 8 > g) for (var E = 0; g >= E; E += 65535) {
      var L = E + 65535;
      g > L ? P = Dr(x, P, c.subarray(E, L)) : (x[E] = true, P = Dr(x, P, c.subarray(E, g)));
    }
    else {
      for (var j = oh[d - 1], I = j >>> 13, A = 8191 & j, $ = (1 << p) - 1, M = new $e(32768), C = new $e($ + 1), F = Math.ceil(p / 3), V = 2 * F, z = function(wi) {
        return (c[wi] ^ c[wi + 1] << F ^ c[wi + 2] << V) & $;
      }, q = new Yt(25e3), K = new $e(288), te = new $e(32), de = 0, fe = 0, be = (E = 0, 0), Ie = 0, ae = 0; g > E; ++E) {
        var ge = z(E), ve = 32767 & E, ze = C[ge];
        if (M[ve] = ze, C[ge] = ve, E >= Ie) {
          var vt = g - E;
          if ((de > 7e3 || be > 24576) && vt > 423) {
            P = ta(c, x, 0, q, K, te, fe, be, ae, E - ae, P), be = de = fe = 0, ae = E;
            for (var oe = 0; 286 > oe; ++oe) K[oe] = 0;
            for (oe = 0; 30 > oe; ++oe) te[oe] = 0;
          }
          var qe = 2, nt = 0, Zt = A, Re = ve - ze & 32767;
          if (vt > 2 && ge == z(E - Re)) for (var Pe = Math.min(I, vt) - 1, Ss = Math.min(32767, E), kl = Math.min(258, vt); Ss >= Re && --Zt && ve != ze; ) {
            if (c[E + qe] == c[E + qe - Re]) {
              for (var at = 0; kl > at && c[E + at] == c[E + at - Re]; ++at) ;
              if (at > qe) {
                if (qe = at, nt = Re, at > Pe) break;
                var El = Math.min(Re, at - 2), on = 0;
                for (oe = 0; El > oe; ++oe) {
                  var bi = E - Re + oe + 32768 & 32767, ln = bi - M[bi] + 32768 & 32767;
                  ln > on && (on = ln, ze = bi);
                }
              }
            }
            Re += (ve = ze) - (ze = M[ve]) + 32768 & 32767;
          }
          if (nt) {
            q[be++] = 268435456 | Mr[qe] << 18 | Xn[nt];
            var un = 31 & Mr[qe], hn = 31 & Xn[nt];
            fe += nn[un] + an[hn], ++K[257 + un], ++te[hn], Ie = E + qe, ++de;
          } else q[be++] = c[E], ++K[c[E]];
        }
      }
      P = ta(c, x, true, q, K, te, fe, be, ae, E - ae, P);
    }
    return il(y, 0, v + sl(P) + f);
  })(n = s, (a = e).level == null ? 6 : a.level, a.mem == null ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(n.length)))) : 12 + a.mem, o, l)), h = u.length;
  return (function(c, d) {
    var p = d.filename;
    if (c[0] = 31, c[1] = 139, c[2] = 8, c[8] = 2 > d.level ? 4 : d.level == 9 ? 2 : 0, c[9] = 3, d.mtime != 0 && Vi(c, 4, Math.floor(new Date(d.mtime || Date.now()) / 1e3)), p) {
      c[3] = 8;
      for (var v = 0; p.length >= v; ++v) c[v + 10] = p.charCodeAt(v);
    }
  })(u, e), Vi(u, h - 8, t.d()), Vi(u, h - 4, i), u;
}
var hh = !!er || !!Hr, rl = "text/plain", Hs = false, nl = (s, e) => {
  var t = s.split("#"), i = t[1], r = t[0].split("?"), n = r[0], a = r[1];
  if (!a) return s;
  var o = a.split("&").filter((l) => l.split("=")[0] !== e).join("&");
  return n + (o ? "?" + o : "") + (i ? "#" + i : "");
}, Es = function(s, e, t) {
  var i;
  t === void 0 && (t = true);
  var r = s.split("?"), n = r[0], a = r[1], o = w({}, e), l = (i = a?.split("&").map((h) => {
    var c, d = h.split("="), p = d[0], v = t && (c = o[p]) !== null && c !== void 0 ? c : d[1];
    return delete o[p], p + "=" + v;
  })) !== null && i !== void 0 ? i : [], u = (function(h, c) {
    var d, p;
    c === void 0 && (c = "&");
    var v = [];
    return W(h, function(f, _) {
      b(f) || b(_) || _ === "undefined" || (d = encodeURIComponent(((g) => g instanceof File)(f) ? f.name : f.toString()), p = encodeURIComponent(_), v[v.length] = p + "=" + d);
    }), v.join(c);
  })(o);
  return u && l.push(u), l.length > 0 ? n + "?" + l.join("&") : n;
}, zi = (s) => {
  if (s.do) return s.do;
  var e = s.data, t = s.compression;
  if (e) {
    if (t === Ae.GZipJS) {
      var i = uh((function(o, l) {
        var u = o.length;
        if (typeof TextEncoder < "u") return new TextEncoder().encode(o);
        for (var h = new je(o.length + (o.length >>> 1)), c = 0, d = function(_) {
          h[c++] = _;
        }, p = 0; u > p; ++p) {
          if (c + 5 > h.length) {
            var v = new je(c + 8 + (u - p << 1));
            v.set(h), h = v;
          }
          var f = o.charCodeAt(p);
          128 > f ? d(f) : 2048 > f ? (d(192 | f >>> 6), d(128 | 63 & f)) : f > 55295 && 57344 > f ? (d(240 | (f = 65536 + (1047552 & f) | 1023 & o.charCodeAt(++p)) >>> 18), d(128 | f >>> 12 & 63), d(128 | f >>> 6 & 63), d(128 | 63 & f)) : (d(224 | f >>> 12), d(128 | f >>> 6 & 63), d(128 | 63 & f));
        }
        return il(h, 0, c);
      })(Lt(e)), { mtime: 0 });
      return { contentType: rl, body: i.buffer.slice(i.byteOffset, i.byteOffset + i.byteLength), estimatedSize: i.byteLength };
    }
    if (t === Ae.Base64) {
      var r = (function(o) {
        return o && btoa(encodeURIComponent(o).replace(/%([0-9A-F]{2})/g, (l, u) => String.fromCharCode(parseInt(u, 16))));
      })(Lt(e)), n = ((o) => "data=" + encodeURIComponent(typeof o == "string" ? o : Lt(o)))(r);
      return { contentType: "application/x-www-form-urlencoded", body: n, estimatedSize: new Blob([n]).size };
    }
    var a = Lt(e);
    return { contentType: "application/json", body: a, estimatedSize: new Blob([a]).size };
  }
}, al = (s) => {
  var e, t, i = () => s.transport === "sendBeacon" ? { url: Es(s.url, { compression: Ae.Base64 }), encodedBody: zi(w({}, s, { compression: Ae.Base64, do: void 0 })) } : { url: nl(s.url, "compression"), encodedBody: zi(w({}, s, { compression: void 0, do: void 0 })) };
  try {
    e = zi(s);
  } catch (r) {
    if (xn(s.compression, Kt(s.url, "compression"))) return S.error("Failed to gzip request body, sending uncompressed payload", r), i();
    throw r;
  }
  return e && xn(s.compression, Kt(s.url, "compression")) && !((t = e.body) instanceof ArrayBuffer ? lr(new Uint8Array(t)) : ArrayBuffer.isView(t) && lr(new Uint8Array(t.buffer, t.byteOffset, t.byteLength))) ? (Hs = true, i()) : { url: s.url, encodedBody: e };
}, ol = (s) => {
  try {
    return al(s);
  } catch (e) {
    return S.error(e), void (s.callback == null || s.callback({ statusCode: 0, error: e }));
  }
}, ch = (function() {
  var s = X(function* (e) {
    var t = Lt(e.data), i = yield (function(n, a, o) {
      return ur.apply(this, arguments);
    })(t, Z.DEBUG, { rethrow: true });
    if (!i) return e;
    var r = yield i.arrayBuffer();
    return w({}, e, { do: { contentType: rl, body: r, estimatedSize: r.byteLength } });
  });
  return function(e) {
    return s.apply(this, arguments);
  };
})(), dh = /Failed to fetch|NetworkError|Load failed/i, ll = (s) => s?.name === "TypeError" && dh.test(s?.message || ""), ul = (s) => {
  var e = ol(s);
  if (e) {
    var t = e.url, i = e.encodedBody, r = i ?? {}, n = r.contentType, a = r.body, o = r.estimatedSize, l = new Headers();
    W(s.headers, function(v, f) {
      l.append(f, v);
    }), n && l.append("Content-Type", n);
    var u = null, h = false;
    if (cn) {
      var c = new cn();
      u = { signal: c.signal, timeout: setTimeout(() => {
        var v;
        h = true, c.abort(no("AbortError", "PostHog request timed out" + ((v = s.timeout) ? " after " + v + "ms" : "")));
      }, s.timeout) };
    }
    var d = (v) => {
      h && v?.name === "AbortError" || ll(v) ? S.warn(v) : S.error(v), s.callback == null || s.callback({ statusCode: 0, error: v });
    };
    try {
      var p;
      Hr(t, w({ method: s?.method || "GET", headers: l, keepalive: s.method === "POST" && !s.vo && 52428.8 > (o || 0), body: a, signal: (p = u) == null ? void 0 : p.signal }, s.fetchOptions)).then((v) => v.text().then((f) => {
        var _ = { statusCode: v.status, text: f };
        if (v.status === 200) try {
          _.json = JSON.parse(f);
        } catch (g) {
          S.error(g);
        }
        s.callback == null || s.callback(_);
      })).catch(d).finally(() => u ? clearTimeout(u.timeout) : null);
    } catch (v) {
      u && clearTimeout(u.timeout), d(v);
    }
  }
}, Lr = (s) => {
  try {
    var e, t = al(s), i = t.url, r = t.encodedBody, n = r ?? {}, a = n.body, o = n.estimatedSize;
    if (!a) return;
    var l = a instanceof Blob ? a : new Blob([a], { type: n.contentType });
    if (pe.sendBeacon(i, l)) return;
    var u = O(s.data) ? s.data : (e = s.data) == null ? void 0 : e.batch;
    if (O(u) && u.length > 1 && (o ?? 0) > 16384) {
      var h = Math.ceil(u.length / 2), c = (d) => O(s.data) ? d : w({}, s.data, { batch: d });
      return Lr(w({}, s, { data: c(u.slice(0, h)) })), void Lr(w({}, s, { data: c(u.slice(h)) }));
    }
    S.warn("Beacon of ~" + (o ?? 0) + " bytes was rejected by the browser, falling back to fetch"), ul(w({}, s, { vo: true }));
  } catch (d) {
    S.warn("Beacon send failed", d);
  }
}, sa = (s, e, t, i) => {
  var r = i === "query" ? e === "POST" ? "sent_at" : "_" : void 0;
  return Es(t === Ae.GZipJS ? nl(s, "compression") : s, w({}, r ? { [r]: Date.now().toString() } : {}, t === Ae.GZipJS ? {} : { compression: t }));
}, Vs = [];
Hr && Vs.push({ transport: "fetch", method: ul }), er && Vs.push({ transport: "XHR", method(s) {
  var e = ol(s);
  if (e) {
    var t = new er(), i = e.encodedBody;
    t.open(s.method || "GET", e.url, true);
    var r = i ?? {}, n = r.contentType, a = r.body;
    W(s.headers, function(o, l) {
      t.setRequestHeader(l, o);
    }), n && t.setRequestHeader("Content-Type", n), s.timeout && (t.timeout = s.timeout), t.onreadystatechange = () => {
      if (t.readyState === 4) {
        var o = { statusCode: t.status, text: t.responseText };
        if (t.status === 200) try {
          o.json = JSON.parse(t.responseText);
        } catch {
        }
        s.callback == null || s.callback(o);
      }
    }, t.send(a);
  }
} }), pe != null && pe.sendBeacon && Vs.push({ transport: "sendBeacon", method: Lr });
var Nr = 3e3;
class vh {
  constructor(e, t) {
    this.co = true, this.fo = [], this.po = Je(t?.flush_interval_ms || Nr, 250, 5e3, S.createLogger("flush interval"), Nr), this.mo = e;
  }
  enqueue(e) {
    this.fo.push(e), this.yo || this.bo();
  }
  unload() {
    this._o();
    var e = this.fo.length > 0 ? this.wo() : {}, t = Object.values(e);
    [...t.filter((i) => i.url.indexOf("/e") === 0), ...t.filter((i) => i.url.indexOf("/e") !== 0)].map((i) => {
      this.ko(w({}, i, { transport: "sendBeacon" }));
    });
  }
  enable() {
    this.co = false, this.bo();
  }
  bo() {
    var e = this;
    this.co || (this.yo = setTimeout(() => {
      if (this._o(), this.fo.length > 0) {
        var t = this.wo(), i = function() {
          var n = t[r], a = (/* @__PURE__ */ new Date()).getTime();
          n.data && O(n.data) && W(n.data, (o) => {
            o.offset = Math.abs(o.timestamp - a), delete o.timestamp;
          }), e.ko(n);
        };
        for (var r in t) i();
      }
    }, this.po));
  }
  ko(e) {
    try {
      this.mo(e);
    } catch (t) {
      S.error(t);
    }
  }
  _o() {
    clearTimeout(this.yo), this.yo = void 0;
  }
  wo() {
    var e = {};
    return W(this.fo, (t) => {
      var i, r = t, n = (r ? r.batchKey : null) || r.url;
      b(e[n]) && (e[n] = w({}, r, { data: [] })), (i = e[n].data) == null || i.push(r.data);
    }), this.fo = [], e;
  }
}
var ph = ["retriesPerformedSoFar"];
class fh {
  constructor(e) {
    this.So = false, this.xo = 3e3, this.fo = [], this._instance = e, this.fo = [], this.Co = true, !b(m) && "onLine" in m.navigator && (this.Co = m.navigator.onLine, this.To = () => {
      this.Co = true, this.Mo();
    }, this.Eo = () => {
      this.Co = false;
    }, Y(m, "online", this.To), Y(m, "offline", this.Eo));
  }
  get length() {
    return this.fo.length;
  }
  retriableRequest(e) {
    var t = e.retriesPerformedSoFar, i = Ca(e, ph);
    Qe(t) && (i.url = Es(i.url, { retry_count: t })), this._instance._send_request(w({}, i, { callback: (r) => {
      if (r.statusCode !== 200 && (400 > r.statusCode || r.statusCode >= 500)) {
        if ((r.statusCode === 0 ? 3 : 10) > (t ?? 0)) return void this.es(w({ retriesPerformedSoFar: t }, i));
        r.statusCode === 0 && S.warn("Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after " + (t ?? 0) + " retries.");
      }
      i.callback == null || i.callback(r);
    } }));
  }
  es(e) {
    var t = e.retriesPerformedSoFar || 0;
    e.retriesPerformedSoFar = t + 1;
    var i = (function(a) {
      var o = 3e3 * Math.pow(2, a), l = o / 2, u = Math.min(18e5, o), h = Math.random() - 0.5;
      return Math.ceil(u + h * (u - l));
    })(t), r = Date.now() + i;
    this.fo.push({ retryAt: r, requestOptions: e });
    var n = "Enqueued failed request for retry in " + i;
    navigator.onLine || (n += " (Browser is offline)"), S.warn(n), this.So || (this.So = true, this.Io());
  }
  Io() {
    if (this.Ro && clearTimeout(this.Ro), this.fo.length === 0) return this.So = false, void (this.Ro = void 0);
    this.Ro = setTimeout(() => {
      this.Co && this.fo.length > 0 && this.Mo(), this.Io();
    }, this.xo);
  }
  Mo() {
    var e = Date.now(), t = [], i = this.fo.filter((n) => e > n.retryAt || (t.push(n), false));
    if (this.fo = t, i.length > 0) for (var r of i) this.retriableRequest(r.requestOptions);
  }
  unload() {
    for (var e of (this.Ro && (clearTimeout(this.Ro), this.Ro = void 0), this.So = false, b(m) || (this.To && (m.removeEventListener("online", this.To), this.To = void 0), this.Eo && (m.removeEventListener("offline", this.Eo), this.Eo = void 0)), this.fo)) {
      var t = e.requestOptions;
      try {
        this._instance._send_request(w({}, t, { transport: "sendBeacon" }));
      } catch (i) {
        S.error(i);
      }
    }
    this.fo = [];
  }
}
class gh {
  constructor(e) {
    this.Po = () => {
      var t, i, r, n;
      this.Ao || (this.Ao = {});
      var a = this.scrollElement(), o = this.scrollY(), l = a ? Math.max(0, a.scrollHeight - a.clientHeight) : 0, u = o + (a?.clientHeight || 0), h = a?.scrollHeight || 0;
      this.Ao.lastScrollY = Math.ceil(o), this.Ao.maxScrollY = Math.max(o, (t = this.Ao.maxScrollY) !== null && t !== void 0 ? t : 0), this.Ao.maxScrollHeight = Math.max(l, (i = this.Ao.maxScrollHeight) !== null && i !== void 0 ? i : 0), this.Ao.lastContentY = u, this.Ao.maxContentY = Math.max(u, (r = this.Ao.maxContentY) !== null && r !== void 0 ? r : 0), this.Ao.maxContentHeight = Math.max(h, (n = this.Ao.maxContentHeight) !== null && n !== void 0 ? n : 0);
    }, this._instance = e;
  }
  get Fo() {
    return this._instance.config.scroll_root_selector;
  }
  getContext() {
    return this.Ao;
  }
  resetContext() {
    var e = this.Ao;
    return setTimeout(this.Po, 0), e;
  }
  startMeasuringScrollPosition() {
    Y(m, "scroll", this.Po, { capture: true }), Y(m, "scrollend", this.Po, { capture: true }), Y(m, "resize", this.Po);
  }
  scrollElement() {
    if (!this.Fo) return m?.document.documentElement;
    var e = O(this.Fo) ? this.Fo : [this.Fo];
    for (var t of e) {
      var i = m?.document.querySelector(t);
      if (i) return i;
    }
  }
  Oo(e) {
    var t = e === "y" ? "scrollTop" : "scrollLeft";
    if (this.Fo) {
      var i = this.scrollElement();
      return i && i[t] || 0;
    }
    return m ? e === "y" ? m.scrollY || m.pageYOffset || m.document.documentElement.scrollTop || 0 : m.scrollX || m.pageXOffset || m.document.documentElement.scrollLeft || 0 : 0;
  }
  scrollY() {
    return this.Oo("y");
  }
  scrollX() {
    return this.Oo("x");
  }
}
var _h = (s) => Jo(s?.config.mask_personal_data_properties, s?.config.custom_personal_data_properties, s?.config.disable_capture_url_hashes);
class ia {
  constructor(e, t, i, r) {
    this.Tt = (n) => {
      var a = this.Lo();
      if (!a || a.sessionId !== n) {
        var o = { sessionId: n, props: this.Do(this._instance) };
        this.$o.register({ [wr]: o });
      }
    }, this._instance = e, this.No = t, this.$o = i, this.Do = r || _h, this.No.onSessionId(this.Tt);
  }
  Lo() {
    return this.$o.props[wr];
  }
  getSetOnceProps() {
    var e, t = (e = this.Lo()) == null ? void 0 : e.props;
    return t ? "r" in t ? Yo(t, this._instance.config.disable_capture_url_hashes) : { $referring_domain: t.referringDomain, $pathname: t.initialPathName, utm_source: t.utm_source, utm_campaign: t.utm_campaign, utm_medium: t.utm_medium, utm_content: t.utm_content, utm_term: t.utm_term } : {};
  }
  getSessionProps() {
    var e = {};
    return W(en(this.getSetOnceProps()), (t, i) => {
      i === "$current_url" && (i = "url"), e["$session_entry_" + ir(i)] = t;
    }), e;
  }
}
class vi {
  on(e, t) {
    return this.qo[e] || (this.qo[e] = []), this.qo[e].push(t), () => {
      this.qo[e] = this.qo[e].filter((i) => i !== t);
    };
  }
  emit(e, t) {
    for (var i of this.qo[e] || []) i(t);
    for (var r of this.qo["*"] || []) r(e, t);
  }
  constructor() {
    this.qo = {};
  }
}
var Ct = ee("[SessionId]"), ra = 864e5;
class na {
  on(e, t) {
    return this.jo.on(e, t);
  }
  constructor(e, t, i) {
    var r;
    if (this.Bo = null, this.Ho = null, this.zo = [], this.Uo = void 0, this.Wo = false, this.jo = new vi(), this.Vo = (l, u) => !(!Qe(l) || !Qe(u)) && Math.abs(l - u) > this.sessionTimeoutMs, !e.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
    if (e.config.cookieless_mode === tt) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
    this.gn = e.config, this.$o = e.persistence, this.It = void 0, this.Pe = void 0, this._sessionStartTimestamp = null, this.Go = void 0, this._sessionActivityTimestamp = null, this.Zo = t || Ve, this.Qo = i || Ve;
    var n = this.gn.persistence_name || this.gn.token;
    if (this._sessionTimeoutMs = 1e3 * Je(this.gn.session_idle_timeout_seconds || 1800, 60, 36e3, Ct.createLogger("session_idle_timeout_seconds"), 1800), e.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this.Jo(), this.Ko = "ph_" + n + "_window_id", this.Yo = "ph_" + n + "_primary_window_exists", this.Xo()) {
      var a = J.si(this.Ko), o = J.si(this.Yo);
      a && !o ? this.It = a : J.ai(this.Ko), J.ii(this.Yo, true);
    }
    (r = this.gn.bootstrap) != null && r.sessionID && this.setBootstrapSessionId(this.gn.bootstrap.sessionID), this.tl();
  }
  get sessionTimeoutMs() {
    return this._sessionTimeoutMs;
  }
  onSessionId(e) {
    return b(this.zo) && (this.zo = []), this.zo.push(e), this.Pe && e(this.Pe, this.It), () => {
      this.zo = this.zo.filter((t) => t !== e);
    };
  }
  Xo() {
    return this.gn.persistence !== "memory" && !this.$o.xa && J.ri();
  }
  el(e) {
    e !== this.It && (this.It = e, this.Xo() && J.ii(this.Ko, e));
  }
  il() {
    return this.It ? this.It : this.Xo() ? J.si(this.Ko) : null;
  }
  rl(e) {
    var t = this.Bo;
    return !le(t) && !le(e) && 5e3 > Math.abs(e - t);
  }
  nl(e, t, i) {
    var r = t !== this._sessionActivityTimestamp, n = !(e !== this.Pe || i !== this._sessionStartTimestamp);
    this._sessionStartTimestamp = i, this._sessionActivityTimestamp = t, this.Pe = e, n && !r || n && this.rl(t) || (this.Bo = t, this.$o.register({ [Dt]: [t, e, i] }));
  }
  sl() {
    var e, t = (e = this.gn) == null ? void 0 : e.persistence_save_debounce_ms;
    return Qe(t) && t > 0;
  }
  al() {
    this.sl() ? this.$o.refreshKey(Dt) : (this.$o.flush(), this.$o.load());
  }
  ol() {
    var e;
    if (!le(this._sessionActivityTimestamp) && this._sessionActivityTimestamp !== this.Bo) {
      this.al();
      var t = this.ll();
      t[1] === this.Pe && t[2] === this._sessionStartTimestamp && (this.Bo = this._sessionActivityTimestamp, this.$o.register({ [Dt]: [this._sessionActivityTimestamp, (e = this.Pe) !== null && e !== void 0 ? e : null, this._sessionStartTimestamp] }), this.$o.flush());
    }
  }
  ul() {
    var e = this.ll()[0], t = Qe(e) ? e : 0, i = Qe(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
    return Math.max(t, i);
  }
  hl(e) {
    return this.al(), this.Vo(e, this.ul());
  }
  ll() {
    var e = this.$o.props[Dt];
    return O(e) && e.length === 2 && e.push(e[0]), e || [0, null, 0];
  }
  resetSessionId() {
    this.Bo = null, this.Go = void 0, clearTimeout(this.dl), this.dl = void 0, this.nl(null, null, null);
  }
  setBootstrapSessionId(e, t) {
    t === void 0 && (t = false);
    var i = (function(r, n) {
      n === void 0 && (n = (/* @__PURE__ */ new Date()).getTime());
      try {
        var a = ((o) => {
          var l = o.replace(/-/g, "");
          if (l.length !== 32) throw new Error("Not a valid UUID");
          if (l[12] !== "7") throw new Error("Not a UUIDv7");
          return parseInt(l.substring(0, 12), 16);
        })(r);
        return a > n + 6e4 ? void Ct.error("Bootstrap sessionID cannot be in the future") : a;
      } catch (o) {
        return void Ct.error("Invalid sessionID in bootstrap", o);
      }
    })(e);
    return !b(i) && (t ? this.Go = { sessionId: e, sessionStartTimestamp: i } : this.nl(e, (/* @__PURE__ */ new Date()).getTime(), i), true);
  }
  destroy() {
    this.Wo = true, this.ol(), clearTimeout(this.dl), this.dl = void 0, this.Uo && m && (m.removeEventListener(ai, this.Uo, { capture: false }), this.Uo = void 0), this.zo = [];
  }
  tl() {
    this.Uo = () => {
      this.ol(), this.Xo() && J.ai(this.Yo);
    }, Y(m, ai, this.Uo, { capture: false });
  }
  checkAndGetSessionAndWindowId(e, t, i) {
    if (e === void 0 && (e = false), t === void 0 && (t = null), i === void 0 && (i = false), this.gn.cookieless_mode === tt) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
    var r = t || (/* @__PURE__ */ new Date()).getTime(), n = this.Pe;
    if (i) this.Ho = r;
    else if (le(this.Ho) || this.Ho > r || r - this.Ho >= 1e3) {
      var a, o;
      (a = (o = this.$o).syncCookieProperties) == null || a.call(o), this.Ho = r;
    }
    var l = this.ll(), u = l[1], h = l[2], c = !b(n) && u !== n, d = this.ul(), p = this.il(), v = this.Go, f = !!v && (v.sessionStartTimestamp > r + 6e4 || r - v.sessionStartTimestamp > ra), _ = v ? f : Qe(h) && Math.abs(r - h) > ra, g = false, y = c, x = !u || !!v, P = u, E = !x && !e && this.Vo(r, d);
    if (E) {
      (E = this.hl(r)) || Ct.info("cross-tab refresh kept the session alive", { sessionId: u });
      var L = this.ll();
      u = L[1], h = L[2];
    }
    if (x || E || _) {
      y = false;
      var j = v && !f;
      u = j ? v.sessionId : this.Zo(), p = this.Qo(), Ct.info("new session ID assigned", { sessionId: u, windowId: p, bootstrapped: !!j, changeReason: { noSessionId: x, activityTimeout: E, sessionPastMaximumLength: _ } }), h = j ? v.sessionStartTimestamp : r, this.Go = void 0, g = true;
    } else p || (p = this.Qo(), g = true), (y = y || u !== P) && (Ct.info("adopted cross-tab session id", { sessionId: u, windowId: p }), g = true);
    var I = Qe(d) && e && !_ ? d : r, A = Qe(h) ? h : (/* @__PURE__ */ new Date()).getTime();
    this.el(p), this.nl(u, I, A), e || this.Jo();
    var $ = { noSessionId: x, activityTimeout: E, sessionPastMaximumLength: _, crossTabAdoption: y };
    return g && this.zo.forEach((M) => M(u, p, $)), { sessionId: u, windowId: p, sessionStartTimestamp: A, changeReason: g ? $ : void 0, lastActivityTimestamp: d };
  }
  Jo() {
    this.Wo || (clearTimeout(this.dl), this.dl = setTimeout(() => {
      if (!this.Wo) if (this.hl((/* @__PURE__ */ new Date()).getTime())) {
        var e = this.Pe;
        this.resetSessionId(), this.jo.emit("forcedIdleReset", { idleSessionId: e });
      } else this.Jo();
    }, 1.1 * this.sessionTimeoutMs));
  }
}
var hl = function(s, e) {
  if (!s) return false;
  var t = s.userAgent;
  if (t && gn(t, e)) return true;
  try {
    var i = s?.userAgentData;
    if (i != null && i.brands && i.brands.some((r) => gn(r?.brand, e))) return true;
  } catch {
  }
  return !!s.webdriver;
};
function cl() {
  return (cl = X(function* () {
    var s = pe?.userAgentData;
    if (s != null && s.getHighEntropyValues) try {
      var e = yield s.getHighEntropyValues(["model"]), t = e?.model;
      return H(t) && t.length > 0 ? t : void 0;
    } catch (i) {
      return void S.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", i);
    }
  })).apply(this, arguments);
}
function dl(s) {
  var e;
  return !((e = s.conditions) == null || (e = e.events) == null || (e = e.values) == null || !e.length);
}
var pi = (s, e) => {
  if (!((t) => {
    try {
      new RegExp(t);
    } catch {
      return false;
    }
    return true;
  })(e)) return false;
  try {
    return new RegExp(e).test(s);
  } catch {
    return false;
  }
}, Os = (s) => s.toLowerCase(), vl = { exact: (s, e) => e.some((t) => s.some((i) => t === i)), is_not: (s, e) => e.every((t) => s.every((i) => t !== i)), regex: (s, e) => e.some((t) => s.some((i) => pi(t, i))), not_regex: (s, e) => e.every((t) => s.every((i) => !pi(t, i))), icontains: (s, e) => e.map(Os).some((t) => s.map(Os).some((i) => t.includes(i))), not_icontains: (s, e) => e.map(Os).every((t) => s.map(Os).every((i) => !t.includes(i))), gt: (s, e) => e.some((t) => {
  var i = parseFloat(t);
  return !isNaN(i) && s.some((r) => i > parseFloat(r));
}), lt: (s, e) => e.some((t) => {
  var i = parseFloat(t);
  return !isNaN(i) && s.some((r) => i < parseFloat(r));
}) };
function pl(s, e) {
  return !s || Object.entries(s).every((t) => {
    var i = t[1], r = e?.[t[0]];
    if (r == null) return false;
    var n = vl[i.operator];
    return !!n && n(i.values, [String(r)]);
  });
}
function Gi(s, e, t) {
  return Lt({ distinct_id: s, userPropertiesToSet: e, userPropertiesToSetOnce: t });
}
var jr = "custom", aa = "i.posthog.com", mh = /^\/static\//, yh = ["/s/", "/e/", "/i/"];
class bh {
  constructor(e) {
    this.vl = {}, this.instance = e;
  }
  get apiHost() {
    var e = this.instance.config.api_host.trim().replace(/\/$/, "");
    return e === "https://app.posthog.com" ? "https://us.i.posthog.com" : e;
  }
  get flagsApiHost() {
    var e = this.instance.config.flags_api_host;
    return e ? e.trim().replace(/\/$/, "") : this.apiHost;
  }
  get uiHost() {
    var e, t = (e = this.instance.config.ui_host) == null ? void 0 : e.replace(/\/$/, "");
    return t || (t = this.apiHost.replace("." + aa, ".posthog.com")), t === "https://app.posthog.com" ? "https://us.posthog.com" : t;
  }
  get region() {
    return this.vl[this.apiHost] || (this.vl[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : jr), this.vl[this.apiHost];
  }
  cl(e) {
    if (mh.test(e)) {
      var t = this.instance.config.asset_host;
      if (typeof t == "string") return t.trim().replace(/\/$/, "") || void 0;
    }
  }
  fl(e) {
    var t = Wt(e);
    return t ? t.protocol + "//" + t.host + t.pathname : void 0;
  }
  pl(e, t, i) {
    if (e === "ui") return i;
    var r = i, n = this.instance.config.rewriteRequestPath;
    if (n) {
      var a, o = ((a = Wt(i)) == null ? void 0 : a.href) || i;
      r = n(new URL(o)).toString();
    }
    if (n && e === "api" && yh.some((d) => t.indexOf(d) === 0)) {
      var l = this.fl(r);
      if (l) {
        var u, h = this.apiHost, c = this.gl;
        ((u = c) == null ? void 0 : u.apiHost) === h && c.rewriteRequestPath === n || (c = { apiHost: h, rewriteRequestPath: n, urls: /* @__PURE__ */ new Set() }, this.gl = c), c.urls.add(l);
      }
    }
    return r;
  }
  isIngestionEndpoint(e) {
    var t = this.gl, i = this.fl(e);
    return t?.apiHost === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!i && t.urls.has(i);
  }
  endpointFor(e, t) {
    if (t === void 0 && (t = ""), t && (t = t[0] === "/" ? t : "/" + t), e === "ui") return this.pl(e, t, this.uiHost + t);
    if (e === "flags") return this.pl(e, t, this.flagsApiHost + t);
    if (e === "assets") {
      var i = this.cl(t);
      if (i) return this.pl(e, t, "" + i + t);
    }
    if (this.region === jr) return this.pl(e, t, this.apiHost + t);
    var r = aa + t;
    switch (e) {
      case "assets":
        return this.pl(e, t, "https://" + this.region + "-assets." + r);
      case "api":
        return this.pl(e, t, "https://" + this.region + "." + r);
    }
  }
}
var U = ee("[Surveys]"), fl = "seenSurvey_", gl = (s) => {
  try {
    var e = ((t) => ((i, r) => "" + fl + (function(n) {
      return n.current_iteration && n.current_iteration > 0 ? n.id + "_" + n.current_iteration : n.id;
    })(r))(0, t))(s);
    if (localStorage.getItem(e)) return;
    localStorage.setItem(e, "true");
  } catch (t) {
    U.error("Failed to persist survey seen state", t);
  }
}, wh = [qi.Popover, qi.Widget, qi.API], xh = { ignoreConditions: false, ignoreDelay: false, displayType: Or.Popover }, kh = ee("[PostHog ExternalIntegrations]"), Eh = { intercom: "intercom-integration", crispChat: "crisp-chat-integration" };
class Sh {
  constructor(e) {
    this._instance = e;
  }
  Ks(e, t) {
    var i;
    (i = T.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, e, (r) => {
      if (r) return kh.error("failed to load script", r);
      t();
    });
  }
  startIfEnabledOrStop() {
    var e = this, t = function() {
      var n, a, o, l = i[0], u = i[1];
      !u || (n = T.__PosthogExtensions__) != null && (n = n.integrations) != null && n[l] || e.Ks(Eh[l], () => {
        var h;
        (h = T.__PosthogExtensions__) == null || (h = h.integrations) == null || (h = h[l]) == null || h.start(e._instance);
      }), !u && (a = T.__PosthogExtensions__) != null && (a = a.integrations) != null && a[l] && ((o = T.__PosthogExtensions__) == null || (o = o.integrations) == null || (o = o[l]) == null || o.stop());
    };
    for (var i of Object.entries((r = this._instance.config.integrations) !== null && r !== void 0 ? r : {})) {
      var r;
      t();
    }
  }
}
class Ph {
  constructor(e, t) {
    this.A = e, this.$s = t, this.ml = /* @__PURE__ */ new Map(), this.Fs = false;
  }
  add(e) {
    var t = this;
    return X(function* () {
      if (t.Fs) throw new Error("Cannot add an extension to a disposed ExtensionRuntime");
      if (t.ml.has(e.name)) throw new Error('Browser extension "' + e.name + '" is already registered');
      t.ml.set(e.name, e);
      try {
        var i = e.setup(t.$s);
        i && (yield i);
      } catch (n) {
        var r = t.ml.get(e.name) === e;
        r && t.ml.delete(e.name), t.A.error('Failed to set up browser extension "' + e.name + '"', n), r && t.yl(e);
      }
    })();
  }
  getExtension(e) {
    return this.ml.get(e);
  }
  dispose() {
    if (!this.Fs) {
      this.Fs = true;
      var e = Array.from(this.ml.values()).reverse();
      for (var t of (this.ml.clear(), e)) this.yl(t);
    }
  }
  yl(e) {
    try {
      var t = e.dispose == null ? void 0 : e.dispose();
      t && xe(t.then) && t.then(void 0, (i) => {
        this.A.error('Failed to dispose browser extension "' + e.name + '"', i);
      });
    } catch (i) {
      this.A.error('Failed to dispose browser extension "' + e.name + '"', i);
    }
  }
}
class Fh {
  constructor(e) {
    this._instance = e;
  }
  initialize() {
  }
  get(e) {
    var t = this._instance.persistence;
    if (typeof e == "string") return t?.get_property(e);
    var i = {};
    for (var r of e) {
      var n = t?.get_property(r);
      b(n) || (i[r] = n);
    }
    return i;
  }
  set(e, t) {
    var i;
    (i = this._instance.persistence) == null || i.register(typeof e == "string" ? { [e]: t } : e);
  }
  remove(e) {
    var t;
    (t = this._instance.persistence) == null || t.unregister(e);
  }
}
var oa = "extensionsRemoteConfig";
class $h {
  constructor(e) {
    this.Fs = false, this.instance = e, this.A = S, this.bl = e._l, this.kv = new Fh(e), this.onEvent = (t) => Ts(this.instance.on("eventCaptured", (i) => {
      try {
        t({ event: i.event, properties: i.properties });
      } catch (r) {
        this.A.error("Browser extension event listener failed", r);
      }
    })), this.onRemoteConfig = (t) => {
      if (this.Fs) return Ts(() => {
      });
      var i = (n) => {
        try {
          t(n);
        } catch (a) {
          this.A.error("Browser extension remote config listener failed", a);
        }
      }, r = this.instance.wl.on(oa, i);
      return this.bl && i(this.bl), Ts(r);
    }, this.kl = new Ph(S.createLogger("[BrowserExtensions]"), this);
  }
  get logger() {
    return this.A;
  }
  get distinctId() {
    return this.instance.get_distinct_id();
  }
  get anonymousId() {
    var e;
    return (e = this.instance.get_property(bs)) !== null && e !== void 0 ? e : this.distinctId;
  }
  get deviceId() {
    var e = this.instance.get_property(bs);
    return typeof e == "string" ? e : void 0;
  }
  get library() {
    return { name: Z.LIB_NAME, version: Z.LIB_VERSION };
  }
  get initialPersonProperties() {
    var e, t;
    return (e = (t = this.instance.persistence) == null ? void 0 : t.get_initial_props()) !== null && e !== void 0 ? e : {};
  }
  get groups() {
    return this.instance.getGroups();
  }
  get session() {
    try {
      var e, t, i, r, n = (e = this.instance.sessionManager) == null ? void 0 : e.checkAndGetSessionAndWindowId(true);
      return { sessionId: (t = n?.sessionId) !== null && t !== void 0 ? t : "", windowId: (i = n?.windowId) !== null && i !== void 0 ? i : "", sessionStartTimestamp: (r = n?.sessionStartTimestamp) !== null && r !== void 0 ? r : 0 };
    } catch {
      return { sessionId: "", windowId: "", sessionStartTimestamp: 0 };
    }
  }
  get canCapture() {
    return this.instance.is_capturing();
  }
  get projectToken() {
    return this.instance.config.token;
  }
  add(e) {
    return this.kl.add(e);
  }
  getExtension(e) {
    return this.kl.getExtension(e);
  }
  capture(e, t, i) {
    var r = this;
    return X(function* () {
      i ? r.instance.capture(e, t, { timestamp: i.timestamp, uuid: i.uuid, $set: i.set, $set_once: i.setOnce }) : r.instance.capture(e, t);
    })();
  }
  registerDynamicEventProperties(e) {
    return Ts(this.instance.Sl(e));
  }
  handleRemoteConfig(e) {
    this.Fs || (this.bl = e, this.instance.wl.emit(oa, e));
  }
  sendRequest(e, t) {
    var i = this;
    return X(function* () {
      var r;
      t === void 0 && (t = {});
      var n = i.instance.requestRouter.endpointFor((r = t.target) !== null && r !== void 0 ? r : "api", e), a = { method: t.method, url: t.query ? Es(n, t.query) : n, data: t.body, headers: t.headers, timeout: t.timeoutMs, fireCallbackOnDrop: true, transport: t.transport, compression: t.compression, compressionFallback: t.target === "flags" && t.compression === "best-available" ? tr.Base64 : void 0, timestampMode: t.sentAt };
      return t.transport === "sendBeacon" ? (i.instance._send_request(a), { statusCode: 202 }) : new Promise((o) => {
        a.callback = o, i.instance._send_request(a);
      });
    })();
  }
  dispose() {
    this.Fs || (this.Fs = true, this.kl.dispose());
  }
}
var _s = {}, Ui = 0, fi = () => {
}, la = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored', ns = "Surveys module not available", ua = "sanitize_properties is deprecated. Use before_send instead", _l = "Invalid value for property_denylist config: ", Ih = ["token", "distinct_id", Eo], Mt = "posthog", ml = !hh && Fe?.indexOf("MSIE") === -1 && Fe?.indexOf("Mozilla") === -1, Ch = (s) => {
  var e = {};
  return s && s !== "unset" && ("2025-11-30" > s || (e.strictMinimumDuration = true), "2026-05-30" > s || (e.canvasCapture = { resolutionScale: 0.6 }), "2026-06-25" > s || (e.streamNetworkBody = true), "2026-08-30" > s || (e.captureJsonLd = true)), e;
}, Wi = (s) => {
  var e;
  return w({ api_host: "https://us.i.posthog.com", flags_api_host: null, ui_host: null, asset_host: null, token: "", autocapture: true, cross_subdomain_cookie: Cu(k?.location), persistence: "localStorage+cookie", persistence_name: "", cookie_persisted_properties: [], loaded: fi, save_campaign_params: true, custom_campaign_params: [], custom_blocked_useragents: [], save_referrer: true, capture_pageleave: "if_capture_pageview", defaults: s ?? "unset", __preview_deferred_init_extensions: false, __preview_external_dependency_versioned_paths: false, __preview_cookie_wins_on_conflict: false, debug: re && H(re?.search) && re.search.indexOf("__posthog_debug=true") !== -1 || false, cookie_expiration: 365, upgrade: false, disable_session_recording: false, disable_persistence: false, disable_web_experiments: true, disable_surveys: false, disable_surveys_automatic_display: false, disable_conversations: false, disable_product_tours: false, disableDeviceModel: false, disable_external_dependency_loading: false, strict_script_versioning: "fallback", enable_recording_console_log: void 0, secure_cookie: (m == null || (e = m.location) == null ? void 0 : e.protocol) === "https:", ip: false, opt_out_capturing_by_default: false, opt_out_persistence_by_default: false, opt_out_useragent_filter: false, opt_out_capturing_persistence_type: "localStorage", consent_persistence_name: null, opt_out_capturing_cookie_prefix: null, opt_in_site_apps: false, property_denylist: [], respect_dnt: false, sanitize_properties: null, request_headers: {}, request_batching: true, properties_string_max_length: 65535, mask_all_element_attributes: false, mask_all_text: false, mask_personal_data_properties: false, custom_personal_data_properties: [], advanced_disable_flags: false, advanced_disable_decide: false, advanced_disable_feature_flags: false, advanced_disable_feature_flags_on_first_load: false, advanced_only_evaluate_survey_feature_flags: false, advanced_feature_flags_dedup_per_session: false, advanced_enable_surveys: false, advanced_disable_toolbar_metrics: false, feature_flag_request_timeout_ms: 3e3, surveys_request_timeout_ms: 1e4, on_request_error(t) {
    S.error("Bad HTTP status: " + t.statusCode + " " + t.text);
  }, get_device_id: (t) => t, capture_performance: void 0, name: "posthog", bootstrap: {}, disable_compression: false, session_idle_timeout_seconds: 1800, person_profiles: Pr, before_send: void 0, get_current_url: void 0, request_queue_config: { flush_interval_ms: Nr }, error_tracking: {}, _onCapture: fi }, ((t) => ({ rageclick: t && t >= "2026-05-30" ? { content_ignorelist: Bu, ignore_text_selection: true } : !t || "2025-11-30" > t || { content_ignorelist: true }, capture_pageview: !t || "2025-05-24" > t || "history_change", session_recording: Ch(t), external_scripts_inject_target: t && t >= "2026-01-30" ? "head" : "body", internal_or_test_user_hostname: t && t >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0, persistence_save_debounce_ms: t && t >= "2026-05-30" ? 250 : 0, split_storage: !(!t || "2026-05-30" > t), detect_google_search_app: !(!t || "2026-05-30" > t), disable_capture_url_hashes: !(!t || "2026-06-25" > t), cookieWinsOnConflict: !(!t || t === "unset" || "2026-08-29" > t) }))(s));
}, Ah = [["process_person", "person_profiles"], ["xhr_headers", "request_headers"], ["cookie_name", "persistence_name"], ["disable_cookie", "disable_persistence"], ["__preview_disable_beacon", "disable_beacon"], ["store_google", "save_campaign_params"], ["verbose", "debug"], ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]], ha = (s) => {
  var e = {};
  for (var t of Ah) {
    var i = t[0], r = t[1];
    b(s[i]) || (e[r] = s[i]);
  }
  var n = Q({}, e, s), a = s.__preview_external_dependency_versioned_paths;
  return b(a) || (b(s.strict_script_versioning) && (n.strict_script_versioning = !!a), H(a) && b(s.asset_host) && (n.asset_host = a)), O(s.property_blacklist) && (b(s.property_denylist) ? n.property_denylist = s.property_blacklist : O(s.property_denylist) ? n.property_denylist = [...s.property_blacklist, ...s.property_denylist] : S.error(_l + s.property_denylist)), n;
};
class Th {
  constructor() {
    this.__forceAllowLocalhost = false;
  }
  get xl() {
    return this.__forceAllowLocalhost;
  }
  set xl(e) {
    S.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = e;
  }
}
class Te {
  Cl(e) {
    if (e) {
      var t = this.ml.indexOf(e);
      t !== -1 && this.ml.splice(t, 1);
    }
  }
  Tl(e, t) {
    return this.Cl(e), this.ml.push(t), t.initialize == null || t.initialize(), t;
  }
  Ml() {
    return this.config.cookieless_mode === tt || this.config.cookieless_mode === lt && this.consent.isRejected();
  }
  El() {
    if (!this.Il && !this.config.segment && !this.Ml()) {
      var e, t, i, r = this.config.persistence === "memory" || this.config.persistence === "sessionStorage";
      (r || this.config.disable_persistence) && (this.Rl || (r ? (e = "persistence is set to '" + this.config.persistence + "'", t = this.config.persistence === "memory" ? "on every page load" : "for every new browser tab or window", i = "Either set persistence to 'localStorage+cookie', or keep this persistence and pass a stable ID through bootstrap.distinctID.") : (e = "persistence is disabled (disable_persistence is true)", t = "on every page load", i = "Either set disable_persistence to false, or keep persistence disabled and pass a stable ID through bootstrap.distinctID."), this.Il = true, console.warn("[PostHog.js]", e + " but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID " + t + ", so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. " + i)));
    }
  }
  Pl() {
    if (!this.Ml() && this.get_distinct_id() === St) {
      var e = this.persistence;
      if (e) {
        this.Al() || e.load(true);
        var t = this.get_distinct_id();
        if (!t || t === St) {
          var i = this.config.get_device_id(Ve());
          this.register({ distinct_id: i, $device_id: i }), e.set_property(N, he);
        }
        this.Fl();
      }
    }
  }
  get decideEndpointWasHit() {
    var e, t;
    return (e = (t = this.featureFlags) == null ? void 0 : t.hasLoadedFlags) !== null && e !== void 0 && e;
  }
  get flagsEndpointWasHit() {
    var e, t;
    return (e = (t = this.featureFlags) == null ? void 0 : t.hasLoadedFlags) !== null && e !== void 0 && e;
  }
  constructor() {
    var e;
    this.webPerformance = new Th(), this.Ol = false, this.version = Z.LIB_VERSION, this.Ll = /* @__PURE__ */ new Set(), this.Dl = "", this.wl = new vi(), this.ml = [], this.$l = [], this.Rl = false, this.Il = false, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Wi(), this.SentryIntegration = Ju, this.sentryIntegration = (i) => (function(r, n) {
      var a = Ho(r, n);
      return { name: Bo, processEvent: (o) => a(o) };
    })(this, i), this.__request_queue = [], this.__loaded = false, this.analyticsDefaultEndpoint = "/e/", this.Nl = false, this.ql = null, this.jl = null, this.Bl = null, this.scrollManager = new gh(this), this.pageViewManager = new Wn(this), this.rateLimiter = new rh(this), this.requestRouter = new bh(this), this.consent = new Du(this), this.externalIntegrations = new Sh(this);
    var t = (e = Te.__defaultExtensionClasses) !== null && e !== void 0 ? e : {};
    this.featureFlags = t.featureFlags && new t.featureFlags(this), this.toolbar = t.toolbar && new t.toolbar(this), this.surveys = t.surveys && new t.surveys(this), this.conversations = t.conversations && new t.conversations(this), this.logs = t.logs && new t.logs(this), this.metrics = t.metrics && new t.metrics(this), this.experiments = t.experiments && new t.experiments(this), this.exceptions = t.exceptions && new t.exceptions(this), this.people = { set: (i, r, n) => {
      var a = H(i) ? { [i]: r } : i;
      this.setPersonProperties(a), n?.({});
    }, set_once: (i, r, n) => {
      var a = H(i) ? { [i]: r } : i;
      this.setPersonProperties(void 0, a), n?.({});
    } }, this.on("eventCaptured", (i) => S.info('send "' + i?.event + '"', i));
  }
  init(e, t, i) {
    if (i && i !== Mt) {
      var r, n = (r = _s[i]) !== null && r !== void 0 ? r : new Te();
      return n._init(e, t, i), _s[i] = n, _s[Mt][i] = n, n;
    }
    return this._init(e, t, i);
  }
  _init(e, t, i) {
    var r, n, a;
    t === void 0 && (t = {});
    var o, l = H(e) ? e.trim() : "";
    if (!l) return S.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
    if (this.__loaded) return l !== ((o = this.config) == null ? void 0 : o.token) ? console.warn("[PostHog.js]", "You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('" + l + "', { ... }, 'project2')") : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
    this.__loaded = true, this.config = Wi(t.defaults), t.debug = this.Hl(t.debug), this.zl = t, this.Ul = [], t.person_profiles ? this.jl = t.person_profiles : t.process_person && (this.jl = t.process_person);
    var u = Wi(t.defaults), h = ha(t), c = Q({}, u, h, { name: i, token: l });
    G(u.rageclick) && G(h.rageclick) && (c.rageclick = Q({}, u.rageclick, h.rageclick)), G(u.session_recording) && G(h.session_recording) && (c.session_recording = Q({}, u.session_recording, h.session_recording)), this.set_config(c), this.config.on_xhr_error && S.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = t.disable_compression ? void 0 : Ae.GZipJS;
    var d = this.Al();
    if (this.persistence = new ji(this.config, d), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new ji(w({}, this.config, { persistence: "sessionStorage" }), d, false), this.Dl = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", this.config.persistence !== "memory" && !d && J.ri()) {
      var p = J.si(this.Dl);
      O(p) && p.forEach((I) => {
        H(I) && this.Ll.add(I);
      });
    } else J.ai(this.Dl);
    var v = w({}, this.persistence.props), f = w({}, this.sessionPersistence.props);
    this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this.Wl = new vh((I) => this.Vl(I), this.config.request_queue_config), this.Gl = new fh(this), this.__request_queue = [];
    var _ = this.Ml();
    _ || (this.sessionManager = new na(this), this.sessionPropsManager = new ia(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((I, A, $) => {
      ($ != null && $.activityTimeout || $ != null && $.sessionPastMaximumLength || $ != null && $.crossTabAdoption) && this.Zl();
    })), this.Ql(), this.config.__preview_deferred_init_extensions ? (S.info("Deferring extension initialization to improve startup performance"), setTimeout(() => {
      this.Jl(_);
    }, 0)) : (S.info("Initializing extensions synchronously"), this.Jl(_)), Z.DEBUG = Z.DEBUG || this.config.debug, Z.DEBUG && S.info("Starting in debug mode", { this: this, config: t, thisC: w({}, this.config), p: v, s: f }), !this.config.identity_distinct_id || (r = t.bootstrap) != null && r.distinctID || (t.bootstrap = w({}, t.bootstrap, { distinctID: this.config.identity_distinct_id, isIdentifiedID: true }));
    var g = (n = t.bootstrap) == null ? void 0 : n.distinctID;
    if (this.Rl = !!g && !ds(g), ((a = t.bootstrap) == null ? void 0 : a.distinctID) !== void 0) {
      var y = t.bootstrap.distinctID, x = this.get_distinct_id(), P = this.persistence.get_property(N);
      if (t.bootstrap.isIdentifiedID && x != null && x !== y && P === he) this.identify(y);
      else if (t.bootstrap.isIdentifiedID && x != null && x !== y && P === ye) S.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
      else {
        var E = this.config.get_device_id(Ve()), L = t.bootstrap.isIdentifiedID ? E : y;
        this.persistence.set_property(N, t.bootstrap.isIdentifiedID ? ye : he), this.register({ distinct_id: y, $device_id: L });
      }
    }
    if (_) this.register_once({ distinct_id: St, $device_id: null }, "");
    else if (!this.get_distinct_id()) {
      var j = this.config.get_device_id(Ve());
      this.register_once({ distinct_id: j, $device_id: j }, ""), this.persistence.set_property(N, he);
    }
    return Y(m, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: false }), t.segment ? (function(I, A) {
      var $ = I.config.segment;
      if (!$) return A();
      (function(M, C) {
        var F = M.config.segment;
        if (!F) return C();
        var V = (q) => {
          var K = () => q.anonymousId() || Ve();
          M.config.get_device_id = K, q.id() && (M.register({ distinct_id: q.id(), $device_id: K() }), M.persistence.set_property(N, ye)), C();
        }, z = F.user();
        "then" in z && xe(z.then) ? z.then(V) : V(z);
      })(I, () => {
        $.register(((M) => {
          typeof Promise < "u" && Promise.resolve || Li.warn("This browser does not have Promise support, and can not use the segment integration");
          var C = (F, V) => {
            if (!V) return F;
            F.event.userId || F.event.anonymousId === M.get_distinct_id() || (Li.info("No userId set, resetting PostHog"), M.reset()), F.event.userId && F.event.userId !== M.get_distinct_id() && (Li.info("UserId set, identifying with PostHog"), M.identify(F.event.userId));
            var z = M.calculateEventProperties(V, F.event.properties);
            return F.event.properties = Object.assign({}, z, F.event.properties), F;
          };
          return { name: "PostHog JS", type: "enrichment", version: "1.0.0", isLoaded: () => true, load: () => Promise.resolve(), track: (F) => C(F, F.event.event), page: (F) => C(F, Ot), identify: (F) => C(F, Ai), screen: (F) => C(F, "$screen") };
        })(I)).then(() => {
          A();
        });
      });
    })(this, () => this.Kl()) : this.Kl(), xe(this.config._onCapture) && this.config._onCapture !== fi && (S.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (I) => this.config._onCapture(I.event, I))), this.config.ip && S.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || (function() {
      return cl.apply(this, arguments);
    })().then((I) => {
      I && this.register({ [Ii]: I });
    }).catch(fi), this;
  }
  Yl(e) {
    var t = e;
    return H(t.name) && xe(t.setup);
  }
  Xl(e, t) {
    this.Yl(e) ? t.push(() => {
      this.tu().add(e).catch(() => e.dispose == null ? void 0 : e.dispose()).catch((i) => {
        S.error('Failed to dispose browser extension "' + e.name + '"', i);
      });
    }) : this.ml.push(e);
  }
  Ql() {
    var e, t, i, r, n, a, o = (e = (t = this.config.__extensionClasses) == null ? void 0 : t.featureFlags) !== null && e !== void 0 ? e : (i = Te.__defaultExtensionClasses) == null ? void 0 : i.featureFlags;
    o && (this.featureFlags && this.featureFlags instanceof o || ((r = this.eu) == null || r.call(this), this.eu = void 0, this.featureFlags = new o(this)), xe(this.featureFlags.onReloading) && xe(this.featureFlags.setup) ? this.eu || (this.eu = this.featureFlags.onReloading(() => {
      this.wl.emit("featureFlagsReloading", true);
    }), this.tu().add(this.featureFlags)) : (n = (a = this.featureFlags).initialize) == null || n.call(a));
  }
  Jl(e) {
    var t, i, r, n, a, o, l, u = performance.now(), h = w({}, Te.__defaultExtensionClasses, this.config.__extensionClasses), c = [];
    h.exceptions && this.ml.push(this.exceptions = (t = this.exceptions) !== null && t !== void 0 ? t : new h.exceptions(this)), h.historyAutocapture && this.ml.push(this.historyAutocapture = new h.historyAutocapture(this)), h.tracingHeaders && this.ml.push(this.tracingHeaders = new h.tracingHeaders(this)), h.siteApps && this.ml.push(this.siteApps = new h.siteApps(this)), h.sessionRecording && !e && this.ml.push(this.sessionRecording = new h.sessionRecording(this)), this.config.disable_scroll_properties || c.push(() => {
      this.scrollManager.startMeasuringScrollPosition();
    }), h.autocapture && this.Xl(this.autocapture = new h.autocapture(this), c), h.surveys && this.Xl(this.surveys = (i = this.surveys) !== null && i !== void 0 ? i : new h.surveys(this), c), h.logs && this.Xl(this.logs = (r = this.logs) !== null && r !== void 0 ? r : new h.logs(this), c), h.metrics && this.ml.push(this.metrics = (n = this.metrics) !== null && n !== void 0 ? n : new h.metrics(this)), h.conversations && this.ml.push(this.conversations = (a = this.conversations) !== null && a !== void 0 ? a : new h.conversations(this)), h.productTours && this.ml.push(this.productTours = new h.productTours(this)), h.heatmaps && this.ml.push(this.heatmaps = new h.heatmaps(this)), h.webVitalsAutocapture && this.ml.push(this.webVitalsAutocapture = new h.webVitalsAutocapture(this)), h.exceptionObserver && this.ml.push(this.exceptionObserver = new h.exceptionObserver(this)), h.deadClicksAutocapture && this.ml.push(this.deadClicksAutocapture = new h.deadClicksAutocapture(this, Ku)), h.toolbar && this.ml.push(this.toolbar = (o = this.toolbar) !== null && o !== void 0 ? o : new h.toolbar(this)), h.experiments && this.ml.push(this.experiments = (l = this.experiments) !== null && l !== void 0 ? l : new h.experiments(this)), this.ml.forEach((d) => {
      d.initialize && c.push(() => {
        d.initialize == null || d.initialize();
      });
    }), c.push(() => {
      if (this.iu) {
        var d = this.iu;
        this.iu = void 0, this.ml.forEach((p) => p.onRemoteConfig == null ? void 0 : p.onRemoteConfig(d));
      }
    }), this.ru(c, u);
  }
  ru(e, t) {
    for (; e.length > 0; ) {
      if (this.config.__preview_deferred_init_extensions && performance.now() - t >= 30 && e.length > 0) return void setTimeout(() => {
        this.ru(e, t);
      }, 0);
      var i = e.shift();
      if (i) try {
        i();
      } catch (n) {
        S.error("Error initializing extension:", n);
      }
    }
    var r = Math.round(performance.now() - t);
    this.register_for_session({ [So]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous", [Po]: r }), this.config.__preview_deferred_init_extensions && S.info("PostHog extensions initialized (" + r + "ms)");
  }
  uo(e) {
    var t;
    if (!k || !k.body) return S.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
      this.uo(e);
    }, 500);
    if (this.config.__preview_deferred_init_extensions && (this.iu = e), this._l = e, this.compression = void 0, e.ok) {
      var i, r = e.config;
      r.supportedCompression && !this.config.disable_compression && (this.compression = R(r.supportedCompression, Ae.GZipJS) ? Ae.GZipJS : R(r.supportedCompression, Ae.Base64) ? Ae.Base64 : void 0), (i = r.analytics) != null && i.endpoint && (this.analyticsDefaultEndpoint = r.analytics.endpoint);
    }
    this.set_config({ person_profiles: this.jl ? this.jl : Pr }), (t = this.nu) == null || t.handleRemoteConfig(e), this.ml.forEach((n) => n.onRemoteConfig == null ? void 0 : n.onRemoteConfig(e));
  }
  Kl() {
    try {
      this.config.loaded(this);
    } catch (i) {
      S.critical("`loaded` function failed", i);
    }
    if (this.su(), this.config.internal_or_test_user_hostname && re != null && re.hostname) {
      var e = re.hostname, t = this.config.internal_or_test_user_hostname;
      (typeof t == "string" ? e === t : t.test(e)) && this.setInternalOrTestUser();
    }
    this.config.capture_pageview && setTimeout(() => {
      (this.consent.isOptedIn() || this.Ml()) && this.au();
    }, 1), this.ou = new Qo(this), this.ou.load();
  }
  su() {
    var e;
    this.is_capturing() && this.config.request_batching && ((e = this.Wl) == null || e.enable());
  }
  _dom_loaded() {
    this.is_capturing() && $s(this.__request_queue, (e) => this.Vl(e)), this.__request_queue = [], this.su();
  }
  _handle_unload() {
    var e, t, i, r, n;
    (e = this.surveys) == null || e.handlePageUnload == null || e.handlePageUnload(), (t = this.metrics) == null || t.flush("sendBeacon"), this.config.request_batching ? (this.lu() && this.capture(Ci), (i = this.logs) == null || i.flushLogs("sendBeacon"), (r = this.Wl) == null || r.unload(), (n = this.Gl) == null || n.unload()) : this.lu() && this.capture(Ci, null, { transport: "sendBeacon" });
  }
  _send_request(e) {
    var t;
    this.__loaded ? ml ? this.__request_queue.push(e) : this.rateLimiter.isServerRateLimited(e.batchKey) ? e.fireCallbackOnDrop && (e.callback == null || e.callback({ statusCode: 429 })) : (e.transport = e.transport || this.config.api_transport, e.headers = w({}, this.config.request_headers, e.headers), e.compression = e.compression === "best-available" ? (t = this.compression) !== null && t !== void 0 ? t : e.compressionFallback : e.compression, (b(this.config.disable_beacon) ? this.config.__preview_disable_beacon : this.config.disable_beacon) && (e.disableTransport = ["sendBeacon"]), e.fetchOptions = e.fetchOptions || this.config.fetch_options, ((i) => {
      var r, n, a, o = w({}, i);
      o.timeout = o.timeout || 6e4;
      var l, u, h, c, d, p = (r = o.transport) !== null && r !== void 0 ? r : "fetch";
      p === "sendBeacon" && b(o.compression) && o.data && (o.compression = Ae.Base64), o.method === "POST" && o.data && (o.timestampMode === "capture-body" ? o.data = { api_key: (u = (d = (c = (O(l = o.data) ? l : [l]).map((g) => w({}, g, g.timestamp instanceof Date && !isNaN(g.timestamp.getTime()) ? { timestamp: g.timestamp.toISOString() } : {})))[0]) == null || (h = d.properties) == null ? void 0 : h.token) !== null && u !== void 0 ? u : d?.token, batch: c, sent_at: (/* @__PURE__ */ new Date()).toISOString() } : o.timestampMode === "body" && (o.data = (function(g, y) {
        return y === void 0 && (y = (/* @__PURE__ */ new Date()).toISOString()), O(g) ? g.map((x) => w({}, x, { sent_at: y })) : w({}, g, { sent_at: y });
      })(o.data))), o.url = sa(o.url, o.method, o.compression, o.timestampMode);
      var v = Vs.filter((g) => !o.disableTransport || !g.transport || !o.disableTransport.includes(g.transport)), f = (n = (a = (function(g, y) {
        for (var x = 0; g.length > x; x++) if (g[x].transport === p) return g[x];
      })(v)) == null ? void 0 : a.method) !== null && n !== void 0 ? n : v[0].method;
      if (!f) throw new Error("No available transport method");
      var _ = (g) => {
        try {
          f(g);
        } catch (y) {
          ll(y) ? S.warn(y) : S.error(y), o.callback == null || o.callback({ statusCode: 0, error: y });
        }
      };
      p !== "sendBeacon" && o.data && o.compression === Ae.GZipJS && Sl && typeof Promise < "u" && !Hs ? ch(o).then((g) => {
        _(g);
      }).catch((g) => {
        if (kn(g)) return Hs = true, void _(w({}, o, { compression: void 0, url: sa(i.url, i.method, void 0, i.timestampMode) }));
        ((y) => {
          if (!y || typeof y != "object") return false;
          var x = "name" in y ? String(y.name) : "";
          return kn(y) || x === oo;
        })(g) && (Hs = true), _(o);
      }) : f(o);
    })(w({}, e, { callback: (i) => {
      var r, n;
      this.rateLimiter.checkForLimiting(i), 400 > i.statusCode || (r = (n = this.config).on_request_error) == null || r.call(n, i), e.callback == null || e.callback(i);
    } }))) : e.fireCallbackOnDrop && (e.callback == null || e.callback({ statusCode: 0 }));
  }
  Vl(e) {
    this.Gl ? this.Gl.retriableRequest(e) : this._send_request(e);
  }
  _execute_array(e) {
    Ui++;
    try {
      var t, i = [], r = [], n = [];
      $s(e, (o) => {
        if (o) if (O(t = o[0])) n.push(o);
        else if (xe(o)) try {
          o.call(this);
        } catch (l) {
          S.error("Error executing queued PostHog call", o, l);
        }
        else O(o) && t === "alias" ? i.push(o) : O(o) && t.indexOf("capture") !== -1 && xe(this[t]) ? n.push(o) : r.push(o);
      });
      var a = function(o, l) {
        $s(o, function(u) {
          try {
            if (O(u[0])) {
              var h = l;
              W(u, function(c) {
                h = h[c[0]].apply(h, c.slice(1));
              });
            } else l[u[0]].apply(l, u.slice(1));
          } catch (c) {
            S.error("Error executing queued PostHog call", u, c);
          }
        });
      };
      a(i, this), a(r, this), a(n, this);
    } finally {
      Ui--;
    }
  }
  push(e) {
    if (Ui > 0 && O(e) && H(e[0])) {
      var t = Te.prototype[e[0]];
      xe(t) && t.apply(this, e.slice(1));
    } else this._execute_array([e]);
  }
  capture(e, t, i) {
    var r, n, a, o, l;
    if (this.__loaded && this.persistence && this.sessionPersistence && this.Wl) {
      if (this.is_capturing()) if (!b(e) && H(e)) {
        this.Pl();
        var u = !this.config.opt_out_useragent_filter && this._is_bot();
        if (!u || this.config.__preview_capture_bot_pageviews) {
          var h = i != null && i.skip_client_rate_limiting ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (h == null || !h.isRateLimited) {
            t != null && t.$current_url && !H(t?.$current_url) && (S.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), t == null || delete t.$current_url), e !== "$exception" || i != null && i.uu || S.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && this.sessionPersistence.update_campaign_params(), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
            var c = /* @__PURE__ */ new Date(), d = i?.timestamp || c, p = bn(i?.uuid, Ve), v = { uuid: p, event: e, properties: this.calculateEventProperties(e, t || {}, d, p) };
            e === Ot && this.config.__preview_capture_bot_pageviews && u && (v.event = "$bot_pageview", v.properties.$browser_type = "bot"), h && (v.properties.$lib_rate_limit_remaining_tokens = h.remainingTokens);
            var f = e === "$feature_flag_called" && v.properties.$feature_flag_has_experiment === false && this.get_property(Bt) === true;
            i?.$set && !f && (v.$set = i?.$set);
            var _ = i?.$unset;
            _ && (v.$unset = _);
            var g, y, x, P = f ? void 0 : this.hu(i?.$set_once, e !== An, e === Ai);
            if (P && (v.$set_once = P), i != null && i._noTruncate || (n = this.config.properties_string_max_length, a = v, o = (C) => H(C) ? C.slice(0, n) : C, l = /* @__PURE__ */ new Set(), v = (function C(F, V) {
              if (F !== Object(F)) return o ? o(F) : F;
              if (!l.has(F)) {
                var z;
                if (l.add(F), O(F)) z = [], $s(F, (K) => {
                  z.push(C(K));
                });
                else {
                  var q = {};
                  W(F, (K, te) => {
                    l.has(K) || (q[te] = C(K));
                  }), z = q;
                }
                return z;
              }
            })(a)), v.timestamp = d, b(i?.timestamp) || (v.properties.$event_time_override_provided = true, v.properties.$event_time_override_system_time = c), f && (v.properties = (function(C, F) {
              F === void 0 && (F = []);
              var V = {}, z = (q) => {
                C[q] !== void 0 && (V[q] = C[q]);
              };
              return Pl.forEach(z), F.forEach(z), V;
            })(v.properties, Ih)), e === st.DISMISSED || e === st.SENT) {
              var E = t?.[Bi.SURVEY_ID], L = t?.[Bi.SURVEY_ITERATION];
              gl({ id: E, current_iteration: L }), v.$set = w({}, v.$set, { [(g = { id: E, current_iteration: L }, y = e === st.SENT ? "responded" : "dismissed", x = "$survey_" + y + "/" + g.id, g.current_iteration && g.current_iteration > 0 && (x = "$survey_" + y + "/" + g.id + "/" + g.current_iteration), x)]: true });
            } else e === st.SHOWN && (v.$set = w({}, v.$set, { [Bi.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
            if (e === ih.SHOWN) {
              var j = t?.[Yn.TOUR_TYPE];
              j && (v.$set = w({}, v.$set, { [Yn.TOUR_LAST_SEEN_DATE + "/" + j]: (/* @__PURE__ */ new Date()).toISOString() }));
            }
            var I = w({}, v.properties.$set, v.$set);
            if (Le(I) || this.setPersonPropertiesForFlags(I), !D(this.config.before_send)) {
              var A = this.Xn(v);
              if (!A) return;
              (v = A).uuid = bn(v.uuid, Ve);
            }
            this.wl.emit("eventCaptured", v);
            var $ = (r = i?._url) !== null && r !== void 0 ? r : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), M = { method: "POST", url: $, data: v, compression: "best-available", timestampMode: i?._batchKey === "recordings" || /\/s\/(?:\?|$)/.test($) ? "body" : "capture-body", batchKey: i?._batchKey, transport: i?.transport };
            return !this.config.request_batching || i && (i == null || !i._batchKey) || i != null && i.send_instantly ? this.Vl(M) : this.Wl.enqueue(M), v;
          }
          S.critical("This capture call is ignored due to client rate limiting.");
        }
      } else S.error("No event name provided to posthog.capture");
    } else S.uninitializedWarning("posthog.capture");
  }
  _addCaptureHook(e) {
    return this.on("eventCaptured", (t) => e(t.event, t));
  }
  getExtension(e) {
    var t;
    return (t = this.nu) == null ? void 0 : t.getExtension(e);
  }
  tu() {
    var e;
    return (e = this.nu) !== null && e !== void 0 ? e : this.nu = new $h(this);
  }
  Sl(e) {
    this.$l.push(e);
    var t = true;
    return () => {
      if (t) {
        t = false;
        var i = this.$l.indexOf(e);
        i !== -1 && this.$l.splice(i, 1);
      }
    };
  }
  du(e) {
    var t, i, r;
    return e === void 0 && (e = true), !((t = this.persistence) == null || !t.consumeCookieIdentityChange()) && (this.Bl = null, this.persistence.get_property(N) === he && ((r = this.sessionPersistence) == null || r.clear(), this.Ll.clear(), this.vu()), (i = this.featureFlags) == null || i.reset(), e && this.reloadFeatureFlags(), true);
  }
  calculateEventProperties(e, t, i, r, n) {
    if (i = i || /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return t;
    this.persistence.syncCookieProperties(), this.du();
    var a = n ? void 0 : this.persistence.remove_event_timer(e), o = w({}, t);
    if (o.token = this.config.token, o.$config_defaults = this.config.defaults, this.Ml() && (o[Eo] = true), e === "$snapshot") {
      var l = w({}, this.persistence.properties(), this.sessionPersistence.properties());
      return o.distinct_id = l.distinct_id, (!H(o.distinct_id) && !ue(o.distinct_id) || ds(o.distinct_id)) && S.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), o;
    }
    var u, h = (function(E, L, j, I) {
      var A, $, M, C;
      if (I === void 0 && (I = false), !Fe) return {};
      var F, V = E ? [...Jt, ...L || []] : [], z = ro(Fe), q = z[0], K = z[1], te = (F = typeof navigator < "u" ? navigator : void 0) != null && F.brave ? { brave: true } : {}, de = {};
      b(j) || (de.detectGoogleSearchApp = j);
      var fe = {}, be = (A = navigator) == null || (A = A.userAgentData) == null ? void 0 : A.platform, Ie = ($ = navigator) == null ? void 0 : $.maxTouchPoints, ae = m == null || (M = m.screen) == null ? void 0 : M.width, ge = m == null || (C = m.screen) == null ? void 0 : C.height, ve = m?.devicePixelRatio;
      b(be) || (fe.userAgentDataPlatform = be), b(Ie) || (fe.maxTouchPoints = Ie), b(ae) || (fe.screenWidth = ae), b(ge) || (fe.screenHeight = ge), b(ve) || (fe.devicePixelRatio = ve);
      var ze, vt, oe, qe, nt, Zt, Re, Pe, Ss = Q(en({ $os: q, $os_version: K, $browser: io(Fe, navigator.vendor, te, de), $device: yn(Fe), $device_type: (vt = Fe, oe = fe, Pe = yn(vt), Pe === ja || Pe === Na || Pe === "Kobo" || Pe === "Kindle Fire" || Pe === Qa ? Vt : Pe === ms || Pe === qt || Pe === ys || Pe === nr ? "Console" : Pe === Ba ? "Wearable" : Pe ? Me : oe?.userAgentDataPlatform === "Android" && ((qe = oe?.maxTouchPoints) !== null && qe !== void 0 ? qe : 0) > 0 ? 600 > Math.min((nt = oe?.screenWidth) !== null && nt !== void 0 ? nt : 0, (Zt = oe?.screenHeight) !== null && Zt !== void 0 ? Zt : 0) / ((Re = oe?.devicePixelRatio) !== null && Re !== void 0 ? Re : 1) ? Me : Vt : "Desktop"), $timezone: Zo(), $timezone_offset: eh() }), { $current_url: xs(I ? ct(re?.href) : re?.href, V, ks), $host: re?.host, $pathname: re?.pathname, $raw_user_agent: Fe.length > 1e3 ? Fe.substring(0, 997) + "..." : Fe, $browser_version: Kl(Fe, navigator.vendor, te, de), $browser_language: Kn(), $browser_language_prefix: (ze = Kn(), typeof ze == "string" ? ze.split("-")[0] : void 0), $screen_height: m?.screen.height, $screen_width: m?.screen.width, $viewport_height: m?.innerHeight, $viewport_width: m?.innerWidth, $lib: Z.LIB_NAME, $lib_version: Z.LIB_VERSION, $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10), $time: Date.now() / 1e3 });
      return Z.SDK_DIST_CHANNEL && (Ss.$sdk_dist_channel = Z.SDK_DIST_CHANNEL), Ss;
    })(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
    if (this.sessionManager) {
      var c = this.sessionManager.checkAndGetSessionAndWindowId(n, i.getTime(), true), d = c.windowId;
      o.$session_id = c.sessionId, o.$window_id = d;
    }
    this.sessionPropsManager && Q(o, this.sessionPropsManager.getSessionProps());
    try {
      var p;
      this.sessionRecording && Q(o, this.sessionRecording.sdkDebugProperties), o.$sdk_debug_retry_queue_size = (p = this.Gl) == null ? void 0 : p.length;
    } catch (E) {
      o.$sdk_debug_error_capturing_properties = String(E);
    }
    if (this.requestRouter.region === jr && (o.$lib_custom_api_host = this.config.api_host), u = e !== Ot || n ? e !== Ci || n ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(i) : this.pageViewManager.doPageView(i, r), o = Q(o, u), e === Ot && k && (o.title = k.title), !b(a)) {
      var v = i.getTime() - a;
      o.$duration = parseFloat((v / 1e3).toFixed(3));
    }
    Fe && this.config.opt_out_useragent_filter && (o.$browser_type = this._is_bot() ? "bot" : "browser");
    var f = this.persistence.properties(), _ = this.sessionPersistence.properties();
    W(["$referrer", "$referring_domain"], (E) => {
      E in f && delete _[E];
    });
    var g = {};
    if (this.$l.length > 0) for (var y of this.$l.slice()) try {
      Q(g, y());
    } catch (E) {
      S.error("Failed to produce browser extension event properties", E);
    }
    (o = Q({}, h, f, _, w({}, g, o))).$is_identified = this._isIdentified(), O(this.config.property_denylist) ? W(this.config.property_denylist, function(E) {
      delete o[E];
    }) : S.error(_l + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
    var x = this.config.sanitize_properties;
    x && (S.error(ua), o = x(o, e));
    var P = this.cu();
    return o.$process_person_profile = P, P && !n && this.fu("_calculate_event_properties"), o;
  }
  hu(e, t, i) {
    var r;
    if (t === void 0 && (t = true), i === void 0 && (i = false), !this.persistence || !this.cu() || this.Ol && !i) return e;
    var n = this.persistence.get_initial_props(), a = (r = this.sessionPropsManager) == null ? void 0 : r.getSetOnceProps(), o = Q({}, n, a || {}, e || {}), l = this.config.sanitize_properties;
    return l && (S.error(ua), o = l(o, "$set_once")), t && (this.Ol = true), Le(o) ? void 0 : o;
  }
  register(e, t) {
    var i;
    (i = this.persistence) == null || i.register(e, t);
  }
  register_once(e, t, i) {
    var r;
    (r = this.persistence) == null || r.register_once(e, t, i);
  }
  register_for_session(e) {
    var t, i;
    (t = this.persistence) == null || t.syncCookieProperties(), this.du(), (i = this.sessionPersistence) == null || i.register(e), Object.keys(e).forEach((r) => this.Ll.add(r)), this.vu();
  }
  unregister(e) {
    var t;
    (t = this.persistence) == null || t.unregister(e);
  }
  unregister_for_session(e) {
    var t;
    (t = this.sessionPersistence) == null || t.unregister(e), this.Ll.delete(e), this.vu();
  }
  pu(e, t) {
    this.register({ [e]: t });
  }
  Zl() {
    this.Ll.forEach((e) => {
      var t;
      (t = this.sessionPersistence) == null || t.unregister(e);
    }), this.Ll.clear(), this.vu();
  }
  vu() {
    var e;
    if (this.Dl) if (this.config.persistence === "memory" || (e = this.sessionPersistence) != null && e.xa || !J.ri()) J.ai(this.Dl);
    else {
      var t = [];
      this.Ll.forEach((i) => t.push(i)), t.length > 0 ? J.ii(this.Dl, t) : J.ai(this.Dl);
    }
  }
  getFeatureFlag(e, t) {
    var i;
    return (i = this.featureFlags) == null ? void 0 : i.getFeatureFlag(e, t);
  }
  getFeatureFlagPayload(e) {
    var t;
    return (t = this.featureFlags) == null ? void 0 : t.getFeatureFlagPayload(e);
  }
  getFeatureFlagResult(e, t) {
    var i;
    return (i = this.featureFlags) == null ? void 0 : i.getFeatureFlagResult(e, t);
  }
  getAllFeatureFlags() {
    var e, t;
    return (e = (t = this.featureFlags) == null ? void 0 : t.getAllFeatureFlags()) !== null && e !== void 0 ? e : [];
  }
  isFeatureEnabled(e, t) {
    var i, r;
    return (i = (r = this.featureFlags) == null ? void 0 : r.isFeatureEnabled(e, t)) !== null && i !== void 0 ? i : t?.defaultValue;
  }
  reloadFeatureFlags() {
    var e;
    (e = this.featureFlags) == null || e.reloadFeatureFlags();
  }
  updateFlags(e, t, i) {
    var r;
    (r = this.featureFlags) == null || r.updateFlags(e, t, i);
  }
  updateEarlyAccessFeatureEnrollment(e, t, i) {
    var r;
    (r = this.featureFlags) == null || r.updateEarlyAccessFeatureEnrollment(e, t, i);
  }
  getEarlyAccessFeatures(e, t, i) {
    var r;
    return t === void 0 && (t = false), (r = this.featureFlags) == null ? void 0 : r.getEarlyAccessFeatures(e, t, i);
  }
  on(e, t) {
    return this.wl.on(e, t);
  }
  onFeatureFlags(e) {
    return this.featureFlags ? this.featureFlags.onFeatureFlags(e) : (e([], {}, { errorsLoading: true }), () => {
    });
  }
  onSurveysLoaded(e) {
    return this.surveys ? this.surveys.onSurveysLoaded(e) : (e([], { isLoaded: false, error: ns }), () => {
    });
  }
  onSessionId(e) {
    var t, i;
    return (t = (i = this.sessionManager) == null ? void 0 : i.onSessionId(e)) !== null && t !== void 0 ? t : () => {
    };
  }
  getSurveys(e, t) {
    t === void 0 && (t = false), this.surveys ? this.surveys.getSurveys(e, t) : e([], { isLoaded: false, error: ns });
  }
  getActiveMatchingSurveys(e, t) {
    t === void 0 && (t = false), this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], { isLoaded: false, error: ns });
  }
  renderSurvey(e, t) {
    var i;
    (i = this.surveys) == null || i.renderSurvey(e, t);
  }
  displaySurvey(e, t) {
    var i;
    t === void 0 && (t = xh), (i = this.surveys) == null || i.displaySurvey(e, t);
  }
  cancelPendingSurvey(e) {
    var t;
    (t = this.surveys) == null || t.cancelPendingSurvey(e);
  }
  canRenderSurvey(e) {
    var t, i;
    return (t = (i = this.surveys) == null ? void 0 : i.canRenderSurvey(e)) !== null && t !== void 0 ? t : { visible: false, disabledReason: ns };
  }
  canRenderSurveyAsync(e, t) {
    var i, r;
    return t === void 0 && (t = false), (i = (r = this.surveys) == null ? void 0 : r.canRenderSurveyAsync(e, t)) !== null && i !== void 0 ? i : Promise.resolve({ visible: false, disabledReason: ns });
  }
  gu(e) {
    return !e || ds(e) ? (S.critical("Unique user id has not been set in posthog.identify"), false) : e === St ? (S.critical('The string "' + e + '" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.'), false) : !["distinct_id", "distinctid"].includes(e.toLowerCase()) && !["undefined", "null"].includes(e.toLowerCase()) || (S.critical('The string "' + e + '" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.'), false);
  }
  identify(e, t, i) {
    if (!this.__loaded || !this.persistence) return S.uninitializedWarning("posthog.identify");
    if (ue(e) && (e = e.toString(), S.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), this.gu(e) && this.fu("posthog.identify")) {
      this.Pl();
      var r = this.get_distinct_id(), n = this.persistence.syncCookieProperties() && this.get_distinct_id() !== r, a = this.du(false), o = this.persistence.za(), l = false;
      try {
        var u = this.get_distinct_id();
        this.register({ $user_id: e }), this.get_property(bs) || this.register_once({ $had_persisted_distinct_id: true, $device_id: u }, ""), e !== u && e !== this.get_property(Rt) && (this.unregister(Rt), this.register({ distinct_id: e }));
        var h, c = (this.persistence.get_property(N) || he) === he, d = e !== u, p = !d && c;
        if (d && c) this.persistence.set_property(N, ye), this.setPersonPropertiesForFlags({ $set: t || {}, $set_once: i || {} }, false), this.config.cookieWinsOnConflict && this.persistence.Ua(), this.capture(Ai, { distinct_id: e, $anon_distinct_id: u }, { $set: t || {}, $set_once: i || {} }), this.Bl = Gi(e, t, i), (h = this.featureFlags) == null || h.setAnonymousDistinctId(u);
        else if (p) {
          this.persistence.set_property(N, ye);
          var v = t || {}, f = i || {};
          this.setPersonPropertiesForFlags({ $set: v, $set_once: f }, false), this.config.cookieWinsOnConflict && this.persistence.Ua(), this.capture("$set", { $set: v, $set_once: f }), this.Bl = Gi(e, t, i);
        } else (t || i) && this.setPersonProperties(t, i);
        d || n || a ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(et)) : p && (t || i) && this.reloadFeatureFlags(), l = true;
      } finally {
        o && this.persistence.Ga(l);
      }
    }
  }
  setPersonProperties(e, t) {
    if ((e || t) && this.fu("posthog.setPersonProperties")) {
      var i = Gi(this.get_distinct_id(), e, t);
      this.Bl !== i ? (this.setPersonPropertiesForFlags({ $set: e || {}, $set_once: t || {} }, true), this.capture("$set", { $set: e || {}, $set_once: t || {} }), this.Bl = i) : S.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.");
    }
  }
  unsetPersonProperties(e) {
    var t, i = (O(e) ? e : [e]).filter((r) => H(r) && r.length > 0);
    i.length !== 0 && this.fu("posthog.unsetPersonProperties") && ((t = this.featureFlags) == null || t.unsetPersonPropertiesForFlags(i, true), this.capture("$set", { $unset: i }), this.Bl = null);
  }
  group(e, t, i) {
    var r;
    if (e && t) {
      (r = this.persistence) == null || r.syncCookieProperties(), this.du();
      var n = this.getGroups(), a = n[e] !== t;
      if (a && this.resetGroupPropertiesForFlags(e), this.register({ $groups: w({}, n, { [e]: t }) }), a || i) {
        var o = { $group_type: e, $group_key: t };
        i && (o.$group_set = i), this.capture(An, o);
      }
      i && this.setGroupPropertiesForFlags({ [e]: i }), a && !i && this.reloadFeatureFlags();
    } else S.error("posthog.group requires a group type and group key");
  }
  resetGroups() {
    this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
  }
  setPersonPropertiesForFlags(e, t) {
    var i;
    t === void 0 && (t = true), (i = this.featureFlags) == null || i.setPersonPropertiesForFlags(e, t);
  }
  resetPersonPropertiesForFlags(e) {
    var t;
    e === void 0 && (e = true), (t = this.featureFlags) == null || t.resetPersonPropertiesForFlags(e);
  }
  setGroupPropertiesForFlags(e, t) {
    var i;
    t === void 0 && (t = true), this.fu("posthog.setGroupPropertiesForFlags") && ((i = this.featureFlags) == null || i.setGroupPropertiesForFlags(e, t));
  }
  resetGroupPropertiesForFlags(e) {
    var t;
    (t = this.featureFlags) == null || t.resetGroupPropertiesForFlags(e);
  }
  reset(e) {
    var t = Se(e) ? e : e?.resetDeviceID, i = Se(e) || e == null ? void 0 : e.bootstrap;
    this.mu(t, false, i);
  }
  mu(e, t, i) {
    var r, n, a;
    if (t === void 0 && (t = false), S.info("reset"), !this.__loaded) return S.uninitializedWarning("posthog.reset");
    var o = i?.sessionID;
    this.config.bootstrap = i || ((r = this.zl) == null ? void 0 : r.bootstrap) || {}, (n = this.featureFlags) == null || n.updateConfig == null || n.updateConfig(this.config, this.ho());
    var l = this.get_property(bs), u = this.get_property(Ii), h = this.get_property(xt), c = this.is_capturing();
    this.consent.reset(), t || !c || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
    var d = (a = this.persistence) == null || a.za == null ? void 0 : a.za(), p = false;
    try {
      var v, f, _, g, y, x, P, E, L, j, I, A, $;
      if ((v = this.persistence) == null || v.clear(), (f = this.sessionPersistence) == null || f.clear(), this.Ll.clear(), this.vu(), b(h) || (j = this.persistence) == null || j.register({ [xt]: h }), (_ = this.surveys) == null || _.reset(), (g = this.featureFlags) == null || g.reset(), (y = this.conversations) == null || y.reset(), (x = this.logs) == null || x.reset(), (P = this.metrics) == null || P.reset(), (E = this.persistence) == null || E.set_property(N, he), (L = this.sessionManager) == null || L.resetSessionId(), this.Bl = null, this.config.cookieless_mode === tt) this.register_once({ distinct_id: St, $device_id: null }, "");
      else {
        var M = this.config.get_device_id(Ve());
        this.register_once({ distinct_id: M, $device_id: e ? M : l }, ""), e || b(u) || this.register({ [Ii]: u });
      }
      if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), i && (i.distinctID === void 0 || this.Ml() || (($ = this.persistence) == null || $.set_property(N, i.isIdentifiedID ? ye : he), this.register({ distinct_id: i.distinctID })), (I = this.featureFlags) == null || I.initialize(), !(b(o) || (A = this.sessionManager) != null && A.setBootstrapSessionId(o, true)))) {
        var C = w({}, i);
        delete C.sessionID, this.config.bootstrap = C;
      }
      delete this.config.identity_distinct_id, delete this.config.identity_hash, p = true;
    } finally {
      var F;
      d && ((F = this.persistence) == null || F.Ga == null || F.Ga(p));
    }
    this.reloadFeatureFlags();
  }
  shutdown(e) {
    var t = this;
    return X(function* () {
      var i, r, n, a, o, l, u;
      if (t.__loaded) {
        t.tu().dispose(), (i = t.sessionRecording) == null || i.dispose(), (r = t.logs) == null || r.flushLogs("sendBeacon"), (n = t.metrics) == null || n.flush("sendBeacon"), (a = t.Wl) == null || a.unload(), (o = t.Gl) == null || o.unload();
        try {
          var h;
          (h = t.featureFlags) == null || h.destroy();
        } catch (c) {
          S.error("Error while destroying feature flags", c);
        }
        (l = t.persistence) == null || l.destroy(), (u = t.sessionPersistence) == null || u.destroy();
      } else S.uninitializedWarning("posthog.shutdown");
    })();
  }
  setIdentity(e, t) {
    var i;
    this.config.identity_distinct_id = e, this.config.identity_hash = t, this.alias(e), (i = this.conversations) == null || i.yu();
  }
  clearIdentity() {
    var e;
    delete this.config.identity_distinct_id, delete this.config.identity_hash, (e = this.conversations) == null || e.bu();
  }
  get_distinct_id() {
    return this.get_property("distinct_id");
  }
  getGroups() {
    return this.get_property("$groups") || {};
  }
  get_session_id() {
    var e, t;
    return (e = (t = this.sessionManager) == null ? void 0 : t.checkAndGetSessionAndWindowId(true).sessionId) !== null && e !== void 0 ? e : "";
  }
  get_session_replay_url(e) {
    if (!this.sessionManager) return "";
    var t = this.sessionManager.checkAndGetSessionAndWindowId(true), i = t.sessionStartTimestamp, r = this.requestRouter.endpointFor("ui", "/project/" + this.config.token + "/replay/" + t.sessionId);
    if (e != null && e.withTimestamp && i) {
      var n, a = (n = e.timestampLookBack) !== null && n !== void 0 ? n : 10;
      if (!i) return r;
      r += "?t=" + Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - i) / 1e3) - a, 0);
    }
    return r;
  }
  alias(e, t) {
    return e === this.get_property(_o) ? (S.critical("Attempting to create alias for existing People user - aborting."), -2) : this.fu("posthog.alias") ? (b(t) && (t = this.get_distinct_id()), e !== t ? (this.pu(Rt, e), this.capture("$create_alias", { alias: e, distinct_id: t })) : (S.warn("alias matches current distinct_id - skipping api call."), this.identify(e), -1)) : void 0;
  }
  set_config(e) {
    var t = w({}, this.config);
    if (G(e)) {
      var i, r, n, a, o, l, u, h, c, d, p, v;
      Q(this.config, ha(e));
      var f = this.Al();
      (i = this.persistence) == null || i.update_config(this.config, t, f), this.sessionPersistence = this.config.persistence === "sessionStorage" || this.config.persistence === "memory" ? this.persistence : new ji(w({}, this.config, { persistence: "sessionStorage" }), f, false);
      var _, g = this.Hl(this.config.debug);
      Se(g) && (this.config.debug = g), Se(this.config.debug) && (this.config.debug ? (Z.DEBUG = true, B.ri() && B.ii("ph_debug", true), S.info("set_config", { config: e, oldConfig: t, newConfig: w({}, this.config) })) : (Z.DEBUG = false, B.ri() && B.ai("ph_debug"))), (r = this.featureFlags) == null || r.updateConfig == null || r.updateConfig(this.config, this.ho()), (n = this.exceptionObserver) == null || n.onConfigChange(), (a = this.exceptions) == null || a.onConfigChange(), (o = this.sessionRecording) == null || o.startIfEnabledOrStop(), (l = this.tracingHeaders) == null || l.startIfEnabledOrStop(), (u = this.autocapture) == null || u.startIfEnabled(), (h = this.heatmaps) == null || h.startIfEnabled(), ("capture_pageview" in e || "disable_capture_url_hashes" in e) && ((_ = this.historyAutocapture) == null || _.startIfEnabledOrStop()), (c = this.exceptionObserver) == null || c.startIfEnabledOrStop(), (d = this.deadClicksAutocapture) == null || d.startIfEnabledOrStop(), (p = this.surveys) == null || p.loadIfEnabled(), this.Fl(), (v = this.externalIntegrations) == null || v.startIfEnabledOrStop();
    }
  }
  _overrideSDKInfo(e, t) {
    Z.LIB_NAME = e, Z.LIB_VERSION = t;
  }
  startSessionRecording(e) {
    var t, i, r, n, a, o = e === true, l = { sampling: o || !(e == null || !e.sampling), linked_flag: o || !(e == null || !e.linked_flag), url_trigger: o || !(e == null || !e.url_trigger), event_trigger: o || !(e == null || !e.event_trigger) };
    Object.values(l).some(Boolean) && ((t = this.sessionManager) == null || t.checkAndGetSessionAndWindowId(), l.sampling && ((i = this.sessionRecording) == null || i.overrideSampling()), l.linked_flag && ((r = this.sessionRecording) == null || r.overrideLinkedFlag()), l.url_trigger && ((n = this.sessionRecording) == null || n.overrideTrigger("url")), l.event_trigger && ((a = this.sessionRecording) == null || a.overrideTrigger("event"))), this.set_config({ disable_session_recording: false });
  }
  stopSessionRecording() {
    this.set_config({ disable_session_recording: true });
  }
  sessionRecordingStarted() {
    var e;
    return !((e = this.sessionRecording) == null || !e.started);
  }
  captureException(e, t) {
    if (this.exceptions) {
      var i = new Error("PostHog syntheticException"), r = this.exceptions.buildProperties(e, { handled: true, syntheticException: i });
      return this.exceptions.sendExceptionEvent(w({}, r, t));
    }
  }
  addExceptionStep(e, t) {
    var i;
    (i = this.exceptions) == null || i.addExceptionStep(e, t);
  }
  captureLog(e) {
    var t;
    (t = this.logs) == null || t.captureLog(e);
  }
  get logger() {
    var e, t;
    return (e = (t = this.logs) == null ? void 0 : t.logger) !== null && e !== void 0 ? e : Te._u;
  }
  startExceptionAutocapture(e) {
    this.set_config({ capture_exceptions: e == null || e });
  }
  stopExceptionAutocapture() {
    this.set_config({ capture_exceptions: false });
  }
  loadToolbar(e) {
    var t, i;
    return (t = (i = this.toolbar) == null ? void 0 : i.loadToolbar(e)) !== null && t !== void 0 && t;
  }
  get_property(e) {
    var t;
    return (t = this.persistence) == null ? void 0 : t.props[e];
  }
  getSessionProperty(e) {
    var t;
    return (t = this.sessionPersistence) == null ? void 0 : t.props[e];
  }
  toString() {
    var e, t = (e = this.config.name) !== null && e !== void 0 ? e : Mt;
    return t !== Mt && (t = Mt + "." + t), t;
  }
  _isIdentified() {
    var e, t;
    return ((e = this.persistence) == null ? void 0 : e.get_property(N)) === ye || ((t = this.sessionPersistence) == null ? void 0 : t.get_property(N)) === ye;
  }
  cu() {
    var e, t;
    return !(this.config.person_profiles === "never" || this.config.person_profiles === Pr && !this._isIdentified() && Le(this.getGroups()) && ((e = this.persistence) == null || (e = e.props) == null || !e[Rt]) && ((t = this.persistence) == null || (t = t.props) == null || !t[ni]));
  }
  lu() {
    return this.config.capture_pageleave === true || this.config.capture_pageleave === "if_capture_pageview" && !!this.config.capture_pageview;
  }
  createPersonProfile() {
    this.cu() || this.fu("posthog.createPersonProfile") && this.setPersonProperties({}, {});
  }
  setInternalOrTestUser() {
    this.fu("posthog.setInternalOrTestUser") && this.setPersonProperties({ $internal_or_test_user: true });
  }
  fu(e) {
    return this.config.person_profiles === "never" ? (S.error(e + ' was called, but process_person is set to "never". This call will be ignored.'), false) : (this.El(), this.pu(ni, true), true);
  }
  Al() {
    if (this.config.cookieless_mode === "always") return true;
    var e = this.consent.isOptedOut();
    return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && this.config.cookieless_mode !== lt);
  }
  Fl() {
    var e, t, i, r, n, a = this.Al();
    return this.is_capturing() || (i = this.logs) == null || i.wu(), ((e = this.persistence) == null ? void 0 : e.xa) !== a && ((r = this.persistence) == null || r.set_disabled(a)), ((t = this.sessionPersistence) == null ? void 0 : t.xa) !== a && ((n = this.sessionPersistence) == null || n.set_disabled(a)), a && (this.Ll.clear(), this.vu()), a;
  }
  opt_in_capturing(e) {
    var t;
    if (this.config.cookieless_mode !== tt) {
      if (this.Ml()) {
        var i, r, n, a, o, l;
        (i = this.sessionRecording) == null || i.dispose({ discardBufferedEvents: true }), this.mu(true, true), (r = this.sessionManager) == null || r.destroy(), (n = this.pageViewManager) == null || n.destroy(), this.sessionManager = new na(this), this.pageViewManager = new Wn(this), this.persistence && (this.sessionPropsManager = new ia(this, this.sessionManager, this.persistence));
        var u, h = (a = (o = this.config.__extensionClasses) == null ? void 0 : o.sessionRecording) !== null && a !== void 0 ? a : (l = Te.__defaultExtensionClasses) == null ? void 0 : l.sessionRecording;
        h && (this.sessionRecording = this.Tl(this.sessionRecording, new h(this)), this._l && ((u = this.sessionRecording) == null || u.onRemoteConfig == null || u.onRemoteConfig(this._l)));
      }
      var c, d;
      this.consent.optInOut(true), this.Fl(), this.su(), (t = this.sessionRecording) == null || t.startIfEnabledOrStop(), this.config.cookieless_mode == lt && ((c = this.surveys) == null || c.loadIfEnabled()), (b(e?.captureEventName) || e != null && e.captureEventName) && this.capture((d = e?.captureEventName) !== null && d !== void 0 ? d : "$opt_in", e?.captureProperties, { send_instantly: true }), this.config.capture_pageview && this.au();
    } else S.warn(la);
  }
  opt_out_capturing() {
    if (this.config.cookieless_mode !== tt) {
      var e, t, i = this.config.cookieless_mode === lt ? this.sessionRecording : void 0;
      i?.dispose({ discardBufferedEvents: true }), this.config.cookieless_mode === lt && this.consent.isOptedIn() && this.mu(true, true), this.consent.optInOut(false), this.Fl(), this.config.cookieless_mode === lt && (this.register({ distinct_id: St, $device_id: null }), this.Cl(i), this.sessionRecording = void 0, (e = this.sessionManager) == null || e.destroy(), (t = this.pageViewManager) == null || t.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this.au(), this.su());
    } else S.warn(la);
  }
  has_opted_in_capturing() {
    return this.consent.isOptedIn();
  }
  has_opted_out_capturing() {
    return this.consent.isOptedOut();
  }
  get_explicit_consent_status() {
    var e = this.consent.consent;
    return e === 1 ? "granted" : e === 0 ? "denied" : "pending";
  }
  is_capturing() {
    return this.config.cookieless_mode === tt || (this.config.cookieless_mode === lt ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing());
  }
  clear_opt_in_out_capturing() {
    this.consent.reset(), this.Fl();
  }
  _is_bot() {
    return pe ? hl(pe, this.config.custom_blocked_useragents) : void 0;
  }
  au() {
    k && (k.visibilityState === "visible" ? this.Nl || (this.Nl = true, this.capture(Ot, { title: k.title }, { send_instantly: true }), this.ql && (k.removeEventListener(Ut, this.ql), this.ql = null)) : this.ql || (this.ql = this.au.bind(this), Y(k, Ut, this.ql)));
  }
  debug(e) {
    e === false ? (m?.console.log("You've disabled debug mode."), this.set_config({ debug: false })) : (m?.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: true }));
  }
  ho() {
    var e = this.zl || {};
    return "advanced_disable_flags" in e ? !!e.advanced_disable_flags : this.config.advanced_disable_flags !== false ? !!this.config.advanced_disable_flags : this.config.advanced_disable_decide === true ? (S.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), true) : (function(t, i, r, n, a) {
      var o = i in t && !D(t[i]), l = r in t && !D(t[r]);
      return o ? t[i] : !!l && (a && a.warn("Config field '" + r + "' is deprecated. Please use '" + i + "' instead. The old field will be removed in a future major version."), t[r]);
    })(e, "advanced_disable_flags", "advanced_disable_decide", 0, S);
  }
  Xn(e) {
    var t;
    if (D(this.config.before_send)) return e;
    var i = Object.keys((t = e.properties) !== null && t !== void 0 ? t : {}).filter(Dl), r = O(this.config.before_send) ? this.config.before_send : [this.config.before_send], n = e;
    for (var a of r) try {
      if (n = a(n), D(n)) {
        var o = "Event '" + e.event + "' was rejected in beforeSend function";
        return Rl(e.event) ? S.warn(o + ". This can cause unexpected behavior.") : S.info(o), null;
      }
      n.properties && !Le(n.properties) || S.warn("Event '" + e.event + "' has no properties after beforeSend function, this is likely an error.");
    } catch (u) {
      return S.error("Error in beforeSend function for event '" + e.event + "':", u), null;
    }
    for (var l of i) if (n.properties && D(n.properties[l])) return S.warn("Event '" + e.event + "' had its '" + l + "' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped."), null;
    return n;
  }
  getPageViewId() {
    var e;
    return (e = this.pageViewManager.ta) == null ? void 0 : e.pageViewId;
  }
  captureTraceFeedback(e, t) {
    this.capture("$ai_feedback", { $ai_trace_id: String(e), $ai_feedback_text: t });
  }
  captureTraceMetric(e, t, i) {
    this.capture("$ai_metric", { $ai_trace_id: String(e), $ai_metric_name: t, $ai_metric_value: String(i) });
  }
  Hl(e) {
    var t = Se(e) && !e, i = B.ri() && B.ni("ph_debug") === "true";
    return !t && (!!i || e);
  }
}
Te.__defaultExtensionClasses = {}, Te._u = /* @__PURE__ */ (() => {
  var s = () => {
  };
  return { trace: s, debug: s, info: s, warn: s, error: s, fatal: s };
})(), (function(s, e) {
  for (var t = 0; e.length > t; t++) s.prototype[e[t]] = $u(s.prototype[e[t]]);
})(Te, ["identify"]);
class yl {
  constructor(e) {
    this.disabled = e === false;
    var t = G(e) ? e : {};
    this.thresholdPx = t.threshold_px || 30, this.timeoutMs = t.timeout_ms || 1e3, this.clickCount = t.click_count || 3, this.clicks = [];
  }
  isRageClick(e, t, i) {
    if (this.disabled) return false;
    var r = this.clicks[this.clicks.length - 1];
    if (r && Math.abs(e - r.x) + Math.abs(t - r.y) < this.thresholdPx && this.timeoutMs > i - r.timestamp) {
      if (this.clicks.push({ x: e, y: t, timestamp: i }), this.clicks.length === this.clickCount) return true;
    } else this.clicks = [{ x: e, y: t, timestamp: i }];
    return false;
  }
}
var Ki = "$copy_autocapture", Ms = ee("[AutoCapture]");
function Ji(s, e) {
  return e.length > s ? e.slice(0, s) + "..." : e;
}
function Oh(s) {
  if (s.previousElementSibling) return s.previousElementSibling;
  var e = s;
  do
    e = e.previousSibling;
  while (e && !dt(e));
  return e;
}
function Mh(s, e) {
  var t, i, r = e.e, n = e.maskAllElementAttributes, a = e.maskAllText, o = e.elementAttributeIgnoreList, l = e.elementsChainAsString, u = e.disableCaptureUrlHashes;
  if (!dt(s)) return { props: {} };
  for (var h = [s], c = /* @__PURE__ */ new Set([s]), d = s; d.parentNode && !Oe(d, "body") && Oo > h.length; ) if (To(d.parentNode)) {
    var p = d.parentNode.host;
    if (c.has(p)) break;
    c.add(p), h.push(p), d = p;
  } else {
    if (!dt(d.parentNode) || c.has(d.parentNode)) break;
    c.add(d.parentNode), h.push(d.parentNode), d = d.parentNode;
  }
  var v, f, _ = [], g = {}, y = false, x = false;
  if (W(h, (I) => {
    var A = Tr(I);
    if (Oe(I, "a")) {
      var $ = I.getAttribute("href");
      y = !!(A && $ && fs($)) && (u ? ct($) : $);
    }
    R(ui(I), "ph-no-capture") && (x = true), _.push((function(C, F, V, z, q) {
      q === void 0 && (q = false);
      var K = C.tagName.toLowerCase(), te = { tag_name: K };
      sn.indexOf(K) > -1 && !V && (te.$el_text = K.toLowerCase() === "a" || K.toLowerCase() === "button" ? Ji(1024, zn(C)) : Ji(1024, ws(C)));
      var de = ui(C);
      de.length > 0 && (te.classes = de.filter(function(ae) {
        return ae !== "";
      })), W(C.attributes, function(ae) {
        var ge;
        if ((!jo(C) || ["name", "id", "class", "aria-label"].indexOf(ae.name) !== -1) && (z == null || !z.includes(ae.name)) && !F && fs(ae.value) && (!H(ge = ae.name) || ge.substring(0, 10) !== "_ngcontent" && ge.substring(0, 7) !== "_nghost")) {
          var ve = ae.value;
          ae.name === "class" && (ve = tn(ve).join(" ")), te["attr__" + ae.name] = Ji(1024, ae.name === "href" && q ? ct(ve) : ve);
        }
      });
      for (var fe = 1, be = 1, Ie = C; Ie = Oh(Ie); ) fe++, Ie.tagName === C.tagName && be++;
      return te.nth_child = fe, te.nth_of_type = be, te;
    })(I, n, a, o, u));
    var M = (function(C) {
      if (!Tr(C)) return {};
      var F = {};
      return W(C.attributes, function(V) {
        if (V.name && V.name.indexOf("data-ph-capture-attribute") === 0) {
          var z = V.name.replace("data-ph-capture-attribute-", ""), q = V.value;
          z && q && fs(q) && (F[z] = q);
        }
      }), F;
    })(I);
    W(M, (C, F) => {
      ({}).hasOwnProperty.call(g, F) || (g[F] = C);
    });
  }), x) return { props: {}, explicitNoCapture: x };
  if (a || (_[0].$el_text = Oe(s, "a") || Oe(s, "button") ? zn(s) : ws(s)), y) {
    var P, E;
    _[0].attr__href = y;
    var L = (P = Wt(y)) == null ? void 0 : P.host, j = m == null || (E = m.location) == null ? void 0 : E.host;
    L && j && L !== j && (v = y);
  }
  return { props: Q({ $event_type: r.type, $ce_version: 1 }, l ? {} : { $elements: _ }, { $elements_chain: (f = _, O(f) ? (function(I) {
    return I.map((A) => {
      var $, M, C = "";
      if (A.tag_name && (C += A.tag_name), A.attr_class) for (var F of (A.attr_class.sort(), A.attr_class)) C += "." + F.replace(/"/g, "");
      var V = w({}, A.text ? { text: A.text } : {}, { "nth-child": ($ = A.nth_child) !== null && $ !== void 0 ? $ : 0, "nth-of-type": (M = A.nth_of_type) !== null && M !== void 0 ? M : 0 }, A.href ? { href: A.href } : {}, A.attr_id ? { attr_id: A.attr_id } : {}, A.attributes), z = {};
      return Bs(V).sort((q, K) => {
        return (de = K[0]) > (te = q[0]) ? -1 : te > de ? 1 : 0;
        var te, de;
      }).forEach((q) => {
        var K = q[1];
        return z[Gn(q[0].toString())] = Gn(K.toString());
      }), (C += ":") + Bs(z).map((q) => q[0] + '="' + q[1] + '"').join("");
    }).join(";");
  })((function(I) {
    return I.map((A) => {
      var $, M, C = { text: ($ = A.$el_text) == null ? void 0 : $.slice(0, 400), tag_name: A.tag_name, href: (M = A.attr__href) == null ? void 0 : M.slice(0, 2048), attr_class: Uu(A), attr_id: A.attr__id, nth_child: A.nth_child, nth_of_type: A.nth_of_type, attributes: {} };
      return Bs(A).filter((F) => F[0].indexOf("attr__") === 0).forEach((F) => C.attributes[F[0]] = F[1]), C;
    });
  })(f)) : "") }, (t = _[0]) != null && t.$el_text ? { $el_text: (i = _[0]) == null ? void 0 : i.$el_text } : {}, v && r.type === "click" ? { $external_click_url: v } : {}, g) };
}
class Rh {
  constructor(e) {
    this.name = "autocapture", this.Is = false, this.Rs = null, this.Ps = false, this.As = false, this.gn = { enabled: false, rageclick: false, maskAllElementAttributes: false, maskAllText: false, disableCaptureUrlHashes: false, remoteRequestsDisabled: false }, this.Fs = false, this.Os = e, this.Os.refresh(this.gn), this.rageclicks = new yl(this.gn.rageclick), this.Ls = null;
  }
  setup(e) {
    this.Ds(), this.$s = e;
    var t = e.onRemoteConfig(this.onRemoteConfig.bind(this));
    this.Fs ? t.dispose() : (this.Ns = t, this.startIfEnabled());
  }
  dispose() {
    var e;
    this.Fs || (this.Fs = true, this.$s = void 0, (e = this.Ns) == null || e.dispose(), this.Ns = void 0, this.qs());
  }
  js() {
    return this.Os.refresh(this.gn), this.gn;
  }
  Ds() {
    var e, t;
    return this.js(), this.gn.url_allowlist = (e = this.gn.url_allowlist) == null ? void 0 : e.map((i) => new RegExp(i)), this.gn.url_ignorelist = (t = this.gn.url_ignorelist) == null ? void 0 : t.map((i) => new RegExp(i)), this.gn;
  }
  Bs() {
    if (this.isBrowserSupported()) {
      if (m && k) {
        var e = this.Hs = (i) => {
          i = i || m?.event;
          try {
            this.zs(i);
          } catch (r) {
            Ms.error("Failed to capture event", r);
          }
        };
        if (Y(k, "submit", e, { capture: true }), Y(k, "change", e, { capture: true }), Y(k, "click", e, { capture: true }), this.js().capture_copied_text) {
          var t = this.Us = (i) => {
            i = i || m?.event;
            try {
              this.zs(i, Ki);
            } catch (r) {
              Ms.error("Failed to capture clipboard event", r);
            }
          };
          Y(k, "copy", t, { capture: true }), Y(k, "cut", t, { capture: true }), Y(k, "paste", t, { capture: true });
        }
      }
    } else Ms.info("Disabling Automatic Event Collection because this browser is not supported");
  }
  qs() {
    this.Hs && (k?.removeEventListener("submit", this.Hs, true), k?.removeEventListener("change", this.Hs, true), k?.removeEventListener("click", this.Hs, true), this.Hs = void 0), this.Us && (k?.removeEventListener("copy", this.Us, true), k?.removeEventListener("cut", this.Us, true), k?.removeEventListener("paste", this.Us, true), this.Us = void 0), this.Is = false;
  }
  startIfEnabled() {
    !this.Fs && this.$s && this.isEnabled && !this.Is && (this.Bs(), this.Is = true);
  }
  onRemoteConfig(e) {
    if (!this.Fs) if (this.Ps = true, e.ok) {
      var t = e.config;
      t.elementsChainAsString && (this.As = t.elementsChainAsString);
      var i, r = t.autocapture_opt_out;
      Se(r) && ((i = this.$s) == null || i.kv.set(cr, r), this.Rs = r), this.startIfEnabled();
    } else this.startIfEnabled();
  }
  setElementSelectors(e) {
    this.Ls = e;
  }
  getElementSelectors(e) {
    var t, i = [];
    return (t = this.Ls) == null || t.forEach((r) => {
      var n = k?.querySelectorAll(r);
      n?.forEach((a) => {
        e === a && i.push(r);
      });
    }), i;
  }
  get isEnabled() {
    var e, t;
    if (this.Fs) return false;
    var i = (e = this.$s) == null ? void 0 : e.kv.get(cr), r = this.Rs, n = this.js(), a = n.remoteRequestsDisabled && !this.Ps;
    if (le(r) && !Se(i) && !a) return false;
    var o = (t = this.Rs) !== null && t !== void 0 ? t : !!i;
    return !!n.enabled && !o;
  }
  zs(e, t) {
    if (t === void 0 && (t = "$autocapture"), this.isEnabled) {
      var i = Cr(e);
      Ao(i) && (i = i.parentNode || null);
      var r, n = this.Ds();
      t === "$autocapture" && e.type === "click" && e instanceof MouseEvent && n.rageclick && (r = this.rageclicks) != null && r.isRageClick(e.clientX, e.clientY, e.timeStamp || (/* @__PURE__ */ new Date()).getTime()) && Lo(i, n.rageclick) && this.zs(e, "$rageclick");
      var a = t === Ki, o = a ? w({}, n, { dom_event_allowlist: void 0 }) : n;
      if (i && (function(g, y, x, P, E, L) {
        var j;
        if (!m || rn(g) || x != null && x.url_allowlist && !Ln(x.url_allowlist, L) || x != null && x.url_ignorelist && Ln(x.url_ignorelist, L)) return false;
        if (x != null && x.dom_event_allowlist) {
          var I = x.dom_event_allowlist;
          if (I && !I.some((V) => y.type === V)) return false;
        }
        var A = No(g, P), $ = A.parentIsUsefulElement, M = A.targetElementList;
        if (!(function(V, z) {
          var q = z?.element_allowlist;
          if (b(q)) return true;
          var K, te = function(fe) {
            if (q.some((be) => fe.tagName.toLowerCase() === be)) return { v: true };
          };
          for (var de of V) if (K = te(de)) return K.v;
          return false;
        })(M, x) || !Ar(M, x?.css_selector_allowlist) || Ar(M, (j = x?.css_selector_ignorelist) !== null && j !== void 0 ? j : qu)) return false;
        try {
          var C = m.getComputedStyle(g);
          if (C && C.getPropertyValue("cursor") === "pointer" && y.type === "click") return true;
        } catch {
        }
        var F = g.tagName.toLowerCase();
        switch (F) {
          case "html":
            return false;
          case "form":
            return (E || ["submit"]).indexOf(y.type) >= 0;
          case "input":
          case "select":
          case "textarea":
            return (E || ["change", "click"]).indexOf(y.type) >= 0;
          default:
            return $ ? (E || ["click"]).indexOf(y.type) >= 0 : (E || ["click"]).indexOf(y.type) >= 0 && (sn.indexOf(F) > -1 || g.getAttribute("contenteditable") === "true");
        }
      })(i, e, o, a, a ? ["copy", "cut", "paste"] : void 0, { config: { get_current_url: n.getCurrentUrl } })) {
        var l, u = Mh(i, { e, maskAllElementAttributes: n.maskAllElementAttributes, maskAllText: n.maskAllText, elementAttributeIgnoreList: n.element_attribute_ignorelist, elementsChainAsString: this.As, disableCaptureUrlHashes: n.disableCaptureUrlHashes }), h = u.props;
        if (u.explicitNoCapture) return false;
        var c = this.getElementSelectors(i);
        if (c && c.length > 0 && (h.$element_selectors = c), t === Ki) {
          var d = e.type || "clipboard";
          if (d !== "paste") {
            var p, v, f = m == null || (p = m.getSelection()) == null ? void 0 : p.toString(), _ = Mo(f);
            if (!_) return false;
            h.$selected_content = _, h.$clipboard_text_length = (v = f?.length) !== null && v !== void 0 ? v : 0;
          }
          h.$copy_type = d;
        }
        return (l = this.$s) == null || l.capture(t, h).catch((g) => Ms.error("Failed to capture event", g)), true;
      }
    }
  }
  isBrowserSupported() {
    return xe(k?.querySelectorAll);
  }
}
class Dh {
  constructor(e) {
    this._instance = e;
  }
  refresh(e) {
    var t = this._instance.config, i = G(t.autocapture) ? t.autocapture : void 0;
    e.enabled = !!t.autocapture, e.rageclick = t.rageclick, e.maskAllElementAttributes = t.mask_all_element_attributes, e.maskAllText = t.mask_all_text, e.disableCaptureUrlHashes = t.disable_capture_url_hashes, e.getCurrentUrl = t.get_current_url, e.remoteRequestsDisabled = this._instance.ho(), e.url_allowlist = i?.url_allowlist, e.url_ignorelist = i?.url_ignorelist, e.dom_event_allowlist = i?.dom_event_allowlist, e.element_allowlist = i?.element_allowlist, e.css_selector_allowlist = i?.css_selector_allowlist, e.css_selector_ignorelist = i?.css_selector_ignorelist, e.element_attribute_ignorelist = i?.element_attribute_ignorelist, e.capture_copied_text = i?.capture_copied_text;
  }
}
var as = ee("[ExceptionAutocapture]"), ca = () => {
}, da = (s) => {
  var e;
  if (xe(s)) return (e = s.__posthog_layer__) !== null && e !== void 0 ? e : s.__rrweb_layer__;
};
function bl(s, e, t) {
  try {
    if (!(e in s)) return ca;
    var i = { next: s[e] }, r = t(function() {
      for (var n = arguments.length, a = new Array(n), o = 0; n > o; o++) a[o] = arguments[o];
      return i.next.apply(this, a);
    });
    return xe(r) && (r.prototype = r.prototype || {}, Object.defineProperties(r, { __posthog_wrapped__: { enumerable: false, value: true }, __posthog_layer__: { enumerable: false, value: i } })), s[e] = r, () => {
      if (s[e] !== r) for (var n = s[e], a = da(n); a; ) {
        if (a.next === r) return void (a.next = i.next);
        a = da(n = a.next);
      }
      else s[e] = i.next;
    };
  } catch {
    return ca;
  }
}
var Lh = ee("[TracingHeaders]"), gt = ee("[Web Vitals]"), va = 9e5, pa = ["CLS", "FCP", "INP", "LCP"], Nh = ["INP", "LCP"], jh = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"], Rs = "disabled", fa = "lazy_loading", os = "awaiting_config", Ds = "missing_config";
ee("[SessionRecording]"), ee("[SessionRecording]");
var qr = "[SessionRecording]", Ze = ee(qr), qh = ee("[Heatmaps]");
function Yi(s) {
  return G(s) && "clientX" in s && "clientY" in s && ue(s.clientX) && ue(s.clientY);
}
var Ls = ee("[Product Tours]"), Zi = (s) => {
  var e;
  return !s.config.disable_product_tours && !((e = s.persistence) == null || !e.get_property(Zr));
}, Bh = ["$set_once", "$set"], Ge = ee("[SiteApps]"), ga = "Error while initializing PostHog app with config id ", wl = (s, e) => s != null && s.then ? s.then(e) : e(s), At = "SDK is not enabled or survey functionality is not yet loaded", _a = "Disabled. Not loading surveys.";
class Hh {
  constructor(e, t) {
    this.name = "surveys", this._surveyEventReceiver = null, this._surveyManager = null, this.ku = false, this.Su = [], this.xu = null, this.Cu = null, this.Fs = false, this.Tu = /* @__PURE__ */ new Set(), this.onRemoteConfig = (i) => {
      if (!this.Fs && !this.gn.disableSurveys) {
        if (!i.ok) return U.warn("Remote config unavailable. Not loading surveys.");
        var r = i.config.surveys;
        if (D(r)) return U.warn("Flags not loaded yet. Not loading surveys.");
        this.Mu = Se(r) ? r : r.length > 0, U.info("flags response received, isSurveysEnabled: " + this.Mu), this.loadIfEnabled();
      }
    }, this.Os = e, this.Eu = t;
  }
  setup(e) {
    if (!this.Fs) return this.Iu = e, wl(e.kv.initialize(), () => {
      if (this.Iu === e && !this.Fs) {
        this.Iu = void 0, this.$s = e;
        var t = e.onRemoteConfig(this.onRemoteConfig);
        this.Fs ? t.dispose() : (this.Ns = t, this.loadIfEnabled());
      }
    });
  }
  dispose() {
    var e, t, i;
    this.Fs || (this.Fs = true, this.Iu = void 0, this.$s = void 0, (e = this.Ns) == null || e.dispose(), this.Ns = void 0, (t = this._surveyEventReceiver) == null || t.dispose(), this._surveyEventReceiver = null, (i = this._surveyManager) == null || i.dispose == null || i.dispose(), this._surveyManager = null, this.Su = [], this.xu = null, this.Tu.forEach((r) => clearTimeout(r)), this.Tu.clear());
  }
  get gn() {
    return this.Os.get();
  }
  initialize() {
    this.loadIfEnabled();
  }
  reset() {
    try {
      var e;
      (e = this._surveyEventReceiver) == null || e.reset(), localStorage.removeItem("lastSeenSurveyDate");
      for (var t = [], i = 0; i < localStorage.length; i++) {
        var r = localStorage.key(i);
        (r != null && r.startsWith(fl) || r != null && r.startsWith("inProgressSurvey_")) && t.push(r);
      }
      t.forEach((n) => localStorage.removeItem(n));
    } catch {
    }
  }
  loadIfEnabled() {
    if (!this.Fs && this.$s) {
      var e = this.gn;
      if (!this._surveyManager) if (this.ku) U.info("Already initializing surveys, skipping...");
      else if (e.disableSurveys) U.info(_a);
      else if (e.cookielessMode && this.Os.isOptedOut()) U.info("Not loading surveys in cookieless mode without consent.");
      else {
        var t = this.Os.getExtensions();
        if (t) {
          if (!b(this.Mu) || e.advancedEnableSurveys) {
            var i = this.Mu || e.advancedEnableSurveys;
            this.ku = true;
            try {
              var r = t.generateSurveys;
              if (r) return this.Ru(r, i), void (this.ku = false);
              var n = t.loadExternalDependency;
              if (!n) return this.Pu(Xr), void (this.ku = false);
              n((a) => {
                try {
                  if (this.Fs) return;
                  var o = this.Os.getExtensions();
                  a || o == null || !o.generateSurveys ? this.Pu("Could not load surveys script", a) : this.Ru(o.generateSurveys, i);
                } finally {
                  this.ku = false;
                }
              });
            } catch (a) {
              throw this.ku = false, this.Pu("Error initializing surveys", a), a;
            }
          }
        } else U.error("PostHog Extensions not found.");
      }
    }
  }
  Ru(e, t) {
    this.Fs || (this._surveyManager = e(t), this._surveyEventReceiver = this.Os.createEventReceiver(), U.info("Surveys loaded successfully"), this.Au({ isLoaded: true }));
  }
  Pu(e, t) {
    U.error(e, t), this.Au({ isLoaded: false, error: e });
  }
  onSurveysLoaded(e) {
    return this.Su.push(e), this._surveyManager && this.Au({ isLoaded: true }), () => {
      this.Su = this.Su.filter((t) => t !== e);
    };
  }
  getSurveys(e, t) {
    var i;
    t === void 0 && (t = false);
    var r = (i = this.$s) !== null && i !== void 0 ? i : this.Eu;
    if (r && !this.Fs) {
      if (this.gn.disableSurveys) return U.info(_a), e([]);
      var n = r.kv.get(yr);
      if (n && !t) return e(n, { isLoaded: true }), void (this.Fu() && this.getSurveys(() => {
      }, true));
      if (this.xu) this.xu.then((l) => {
        this.Fs || e(l.surveys, l.context);
      }).catch((l) => U.error("Error in survey callback", l));
      else {
        var a = this.Ou("/api/surveys/", { method: "GET", query: { token: r.projectToken }, sentAt: "query", timeoutMs: this.gn.requestTimeoutMs }).then((l) => {
          try {
            return this.Lu(r, l);
          } catch (u) {
            return U.error("Error processing surveys response", u), this.Lu(r, { statusCode: 0, error: u });
          }
        }, (l) => this.Lu(r, { statusCode: 0, error: l }));
        this.xu = a;
        var o = () => {
          this.xu === a && (this.xu = null);
        };
        a.then((l) => {
          o(), this.Fs || e(l.surveys, l.context);
        }, o).catch((l) => U.error("Error in survey callback", l));
      }
    }
  }
  Ou(e, t) {
    var i = this.$s;
    return i ? i.sendRequest(e, t) : new Promise((r) => r({ statusCode: 0, error: new Error(At) }));
  }
  Lu(e, t) {
    if (this.Fs) return { surveys: [], context: { isLoaded: false, error: At } };
    var i = t.statusCode;
    if (i !== 200 || !t.json) {
      var r = "Surveys API could not be loaded, status: " + i;
      return i !== 0 ? U.error(r) : t.error || U.warn(r), this.Cu = Date.now(), { surveys: [], context: { isLoaded: false, error: r } };
    }
    this.Cu = null;
    var n, a = t.json.surveys || [], o = a.filter((l) => (function(u) {
      return !(!u.start_date || u.end_date);
    })(l) && (dl(l) || (function(u) {
      var h;
      return !((h = u.conditions) == null || (h = h.actions) == null || (h = h.values) == null || !h.length);
    })(l)));
    return o.length > 0 && ((n = this._surveyEventReceiver) == null || n.register(o)), e.kv.set({ [yr]: a, [ii]: Date.now() }), { surveys: a, context: { isLoaded: true } };
  }
  Fu() {
    return this.Du() && !this.xu && !this.$u();
  }
  Du() {
    var e, t, i = (e = (t = this.$s) !== null && t !== void 0 ? t : this.Eu) == null ? void 0 : e.kv.get(ii);
    return ue(i) && Date.now() - i > 3e5;
  }
  $u() {
    return ue(this.Cu) && 3e5 > Date.now() - this.Cu;
  }
  markSurveyAsSeen(e, t) {
    var i, r = { id: e, current_iteration: (i = t?.iteration) !== null && i !== void 0 ? i : null };
    gl(r);
    try {
      localStorage.setItem("lastSeenSurveyDate", (/* @__PURE__ */ new Date()).toISOString());
    } catch {
    }
  }
  Au(e) {
    for (var t of this.Su) try {
      if (!e.isLoaded) return t([], e);
      this.getSurveys(t);
    } catch (i) {
      U.error("Error in survey callback", i);
    }
  }
  getActiveMatchingSurveys(e, t) {
    if (t === void 0 && (t = false), !D(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(e, t);
    U.warn("init was not called");
  }
  Nu(e) {
    var t = null;
    return this.getSurveys((i) => {
      var r;
      t = (r = i.find((n) => n.id === e)) !== null && r !== void 0 ? r : null;
    }), t;
  }
  qu(e) {
    if (D(this._surveyManager)) return { eligible: false, reason: At };
    var t = typeof e == "string" ? this.Nu(e) : e;
    return t ? this._surveyManager.checkSurveyEligibility(t) : { eligible: false, reason: "Survey not found" };
  }
  ju(e) {
    if (D(this._surveyManager)) return { eligible: false, reason: At };
    var t = typeof e == "string" ? this.Nu(e) : e;
    return t ? this._surveyManager.checkSurveyRenderability(t) : { eligible: false, reason: "Survey not found" };
  }
  canRenderSurvey(e) {
    if (D(this._surveyManager)) return U.warn("init was not called"), { visible: false, disabledReason: At };
    var t = this.ju(e);
    return { visible: t.eligible, disabledReason: t.reason };
  }
  canRenderSurveyAsync(e, t) {
    return D(this._surveyManager) ? (U.warn("init was not called"), Promise.resolve({ visible: false, disabledReason: At })) : new Promise((i) => {
      this.getSurveys((r) => {
        var n, a = (n = r.find((l) => l.id === e)) !== null && n !== void 0 ? n : null;
        if (a) {
          var o = this.ju(a);
          i({ visible: o.eligible, disabledReason: o.reason });
        } else i({ visible: false, disabledReason: "Survey not found" });
      }, t);
    });
  }
  renderSurvey(e, t, i) {
    var r;
    if (D(this._surveyManager)) U.warn("init was not called");
    else {
      var n = typeof e == "string" ? this.Nu(e) : e;
      if (n != null && n.id) if (wh.includes(n.type)) {
        var a = k?.querySelector(t);
        if (a) if ((r = n.appearance) != null && r.surveyPopupDelaySeconds) {
          U.info("Rendering survey " + n.id + " with delay of " + n.appearance.surveyPopupDelaySeconds + " seconds");
          var o = setTimeout(() => {
            var l, u;
            this.Tu.delete(o), this.Fs || (U.info("Rendering survey " + n.id + " with delay of " + ((l = n.appearance) == null ? void 0 : l.surveyPopupDelaySeconds) + " seconds"), (u = this._surveyManager) == null || u.renderSurvey(n, a, i), U.info("Survey " + n.id + " rendered"));
          }, 1e3 * n.appearance.surveyPopupDelaySeconds);
          this.Tu.add(o);
        } else this._surveyManager.renderSurvey(n, a, i);
        else U.warn("Survey element not found");
      } else U.warn("Surveys of type " + n.type + " cannot be rendered in the app");
      else U.warn("Survey not found");
    }
  }
  displaySurvey(e, t) {
    var i;
    if (D(this._surveyManager)) U.warn("init was not called");
    else {
      var r = this.Nu(e);
      if (r) {
        var n = r;
        if ((i = r.appearance) != null && i.surveyPopupDelaySeconds && t.ignoreDelay && (n = w({}, r, { appearance: w({}, r.appearance, { surveyPopupDelaySeconds: 0 }) })), t.displayType !== Or.Popover && t.initialResponses && U.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), t.ignoreConditions === false) {
          var a = this.qu(r);
          if (!a.eligible) return void U.warn("Survey is not eligible to be displayed: ", a.reason);
        }
        t.displayType !== Or.Inline ? this._surveyManager.handlePopoverSurvey(n, t) : this.renderSurvey(n, t.selector, t.properties);
      } else U.warn("Survey not found");
    }
  }
  cancelPendingSurvey(e) {
    D(this._surveyManager) ? U.warn("init was not called") : this._surveyManager.cancelSurvey(e);
  }
  handlePageUnload() {
    var e;
    (e = this._surveyManager) == null || e.handlePageUnload == null || e.handlePageUnload();
  }
}
function Tt(s, e, t) {
  if (D(s)) return false;
  switch (t) {
    case "exact":
      return s === e;
    case "contains":
      var i = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
      return new RegExp(i, "i").test(s);
    case "regex":
      try {
        return new RegExp(e).test(s);
      } catch {
        return false;
      }
    default:
      return false;
  }
}
class Vh {
  constructor(e) {
    this.Bu = /* @__PURE__ */ new Set(), this.Hu = /* @__PURE__ */ new Set(), this.zu = new vi(), this.Uu = (t, i) => this.Wu(t, i) && this.Vu(t, i) && this.Gu(t, i) && this.Zu(t, i), this.Wu = (t, i) => i == null || !i.event || t?.event === i?.event, this._instance = e;
  }
  init() {
    var e, t;
    b((e = this._instance) == null ? void 0 : e._addCaptureHook) || (this.Qu = (t = this._instance) == null ? void 0 : t._addCaptureHook((i, r) => {
      this.on(i, r);
    }));
  }
  dispose() {
    var e;
    (e = this.Qu) == null || e.call(this), this.Qu = void 0, this.zu = new vi();
  }
  register(e) {
    var t, i;
    if (!b((t = this._instance) == null ? void 0 : t._addCaptureHook) && (e.forEach((n) => {
      var a;
      this.Bu.add(n), (a = n.steps) == null || a.forEach((o) => {
        this.Hu.add(o?.event || "");
      });
    }), (i = this._instance) != null && i.autocapture)) {
      var r = /* @__PURE__ */ new Set();
      this.Bu.forEach((n) => {
        var a;
        (a = n.steps) == null || a.forEach((o) => {
          o != null && o.selector && r.add(o.selector);
        });
      }), this._instance.autocapture.setElementSelectors(r);
    }
  }
  replace(e) {
    this.Bu.clear(), this.Hu.clear(), this.register(e);
  }
  on(e, t) {
    t != null && e.length != 0 && (this.Hu.has(e) || this.Hu.has(t.event)) && this.Bu.forEach((i) => {
      this.Ju(t, i) && this.zu.emit("actionCaptured", i.name);
    });
  }
  Ku(e) {
    this.onAction("actionCaptured", (t) => e(t));
  }
  Ju(e, t) {
    if (t?.steps == null) return false;
    for (var i of t.steps) if (this.Uu(e, i)) return true;
    return false;
  }
  onAction(e, t) {
    return this.zu.on(e, t);
  }
  Vu(e, t) {
    if (t != null && t.url) {
      var i, r = e == null || (i = e.properties) == null ? void 0 : i.$current_url;
      if (!r || typeof r != "string" || !Tt(r, t.url, t.url_matching || "contains")) return false;
    }
    return true;
  }
  Gu(e, t) {
    return !!this.Yu(e, t) && !!this.Xu(e, t) && !!this.th(e, t);
  }
  Yu(e, t) {
    var i;
    if (t == null || !t.href) return true;
    var r = this.eh(e);
    if (r.length > 0) return r.some((o) => Tt(o.href, t.href, t.href_matching || "exact"));
    var n, a = (e == null || (i = e.properties) == null ? void 0 : i.$elements_chain) || "";
    return !!a && Tt((n = a.match(/(?::|")href="(.*?)"/)) ? n[1] : "", t.href, t.href_matching || "exact");
  }
  Xu(e, t) {
    var i;
    if (t == null || !t.text) return true;
    var r = this.eh(e);
    if (r.length > 0) return r.some((u) => Tt(u.text, t.text, t.text_matching || "exact") || Tt(u.$el_text, t.text, t.text_matching || "exact"));
    var n, a, o, l = (e == null || (i = e.properties) == null ? void 0 : i.$elements_chain) || "";
    return !!l && (n = (function(u) {
      for (var h, c = [], d = /(?::|")text="(.*?)"/g; !D(h = d.exec(u)); ) c.includes(h[1]) || c.push(h[1]);
      return c;
    })(l), a = t.text, o = t.text_matching || "exact", n.some((u) => Tt(u, a, o)));
  }
  th(e, t) {
    var i, r;
    if (t == null || !t.selector) return true;
    var n = e == null || (i = e.properties) == null ? void 0 : i.$element_selectors;
    if (n != null && n.includes(t.selector)) return true;
    var a = (e == null || (r = e.properties) == null ? void 0 : r.$elements_chain) || "";
    if (t.selector_regex && a) try {
      return new RegExp(t.selector_regex).test(a);
    } catch {
      return false;
    }
    return false;
  }
  eh(e) {
    var t;
    return (e == null || (t = e.properties) == null ? void 0 : t.$elements) == null ? [] : e?.properties.$elements;
  }
  Zu(e, t) {
    return t == null || !t.properties || t.properties.length === 0 || pl(t.properties.reduce((i, r) => {
      var n = O(r.value) ? r.value.map(String) : r.value != null ? [String(r.value)] : [];
      return i[r.key] = { values: n, operator: r.operator || "exact" }, i;
    }, {}), e?.properties);
  }
}
class zh {
  constructor(e) {
    var t;
    this.ih = [], this._instance = e, this.rh = /* @__PURE__ */ new Map(), this.nh = /* @__PURE__ */ new Map(), this.sh = /* @__PURE__ */ new Map(), this.ah = (t = this._instance) == null || t.onSessionId == null ? void 0 : t.onSessionId((i) => this.oh(i));
  }
  lh(e) {
    return false;
  }
  uh() {
    return null;
  }
  hh(e) {
  }
  dh() {
  }
  fh(e, t) {
    return !!e && pl(e.propertyFilters, t?.properties);
  }
  ph(e, t) {
    var i = /* @__PURE__ */ new Map();
    return e.forEach((r) => {
      var n;
      (n = r.conditions) == null || (n = n[t]) == null || (n = n.values) == null || n.forEach((a) => {
        if (a != null && a.name) {
          var o = i.get(a.name) || [];
          o.push(r.id), i.set(a.name, o);
        }
      });
    }), i;
  }
  gh(e, t, i) {
    var r = (i === ss.Activation ? this.rh : this.nh).get(e), n = [];
    return this.mh((a) => {
      n = a.filter((o) => r?.includes(o.id));
    }), n.filter((a) => {
      var o, l = (o = a.conditions) == null || (o = o[i]) == null || (o = o.values) == null ? void 0 : o.find((u) => u.name === e);
      return this.fh(l, t);
    });
  }
  register(e) {
    this.yh(e, false);
  }
  replace(e) {
    this.yh(e, true);
  }
  yh(e, t) {
    var i;
    b((i = this._instance) == null ? void 0 : i._addCaptureHook) || (this.bh(e, t), this._h(e, t));
  }
  _h(e, t) {
    var i = e.filter((a) => {
      var o;
      return (o = a.conditions) == null || (o = o.actions) == null || (o = o.values) == null ? void 0 : o.length;
    });
    if (t && this.sh.clear(), i.length !== 0) {
      this.wh || (this.wh = new Vh(this._instance), this.wh.init(), this.wh.Ku((a) => this.onAction(a)));
      var r = [];
      i.forEach((a) => {
        var o;
        (o = a.conditions) == null || (o = o.actions) == null || o.values.forEach((l) => {
          if (r.push(l), l.name) {
            var u, h = (u = this.sh.get(l.name)) !== null && u !== void 0 ? u : [];
            h.includes(a.id) || h.push(a.id), this.sh.set(l.name, h);
          }
        });
      }), t ? this.wh.replace(r) : this.wh.register(r);
    } else {
      var n;
      t && ((n = this.wh) == null || n.replace([]));
    }
  }
  kh(e, t) {
    t.forEach((i, r) => {
      var n, a = (n = e.get(r)) !== null && n !== void 0 ? n : [];
      i.forEach((o) => {
        a.includes(o) || a.push(o);
      }), e.set(r, a);
    });
  }
  bh(e, t) {
    var i, r, n = e.filter((u) => {
      var h, c;
      return ((h = u.conditions) == null ? void 0 : h.events) && ((c = u.conditions) == null || (c = c.events) == null || (c = c.values) == null ? void 0 : c.length) > 0;
    }), a = e.filter((u) => {
      var h, c;
      return ((h = u.conditions) == null ? void 0 : h.cancelEvents) && ((c = u.conditions) == null || (c = c.cancelEvents) == null || (c = c.values) == null ? void 0 : c.length) > 0;
    }), o = this.ph(e, ss.Activation), l = this.ph(e, ss.Cancellation);
    t ? (this.rh = o, this.nh = l) : (this.kh(this.rh, o), this.kh(this.nh, l)), (n.length !== 0 || a.length !== 0) && ((i = this.Qu) !== null && i !== void 0 || (this.Qu = (r = this._instance) == null ? void 0 : r._addCaptureHook((u, h) => {
      this.onEvent(u, h);
    })));
  }
  onEvent(e, t) {
    var i, r, n = this.Sh(), a = (t == null || (i = t.properties) == null ? void 0 : i.$survey_id) || (t == null || (r = t.properties) == null ? void 0 : r.$product_tour_id);
    if (a && this.getActivatedIds().includes(a)) {
      var o = this.xh(e, a);
      if (o === "consume") return n.info("event consumed activated item, removing it", { event: e, itemId: a }), void this.Ch([a]);
      if (o === "persist") return n.info("shown item promoted to persisted activation", { event: e, itemId: a }), this.Th(a), void this.Mh([a]);
    }
    if (this.nh.has(e)) {
      var l = this.gh(e, t, ss.Cancellation);
      l.length > 0 && (n.info("cancel event matched, cancelling items", { event: e, itemsToCancel: l.map((h) => h.id) }), this.Ch(l.map((h) => h.id)), l.forEach((h) => this.Eh(h.id)));
    }
    if (this.rh.has(e)) {
      n.info("event name matched", { event: e, eventPayload: t, items: this.rh.get(e) });
      var u = this.gh(e, t, ss.Activation);
      this.Ih(u.map((h) => h.id));
    }
  }
  onAction(e) {
    this.sh.has(e) && this.Ih(this.sh.get(e) || []);
  }
  Ih(e) {
    var t;
    if (e.length !== 0) {
      var i = !((t = this._instance) == null || t.get_session_id == null || !t.get_session_id()), r = [];
      for (var n of e) i && this.lh(n) ? this.Th(n) && this.Rh(n) : r.push(n);
      r.length > 0 && (this.ih = [.../* @__PURE__ */ new Set([...this.ih, ...r])]), this.Sh().info("updating activated items", { activatedItems: this.getActivatedIds() });
    }
  }
  Th(e) {
    this.ih = this.ih.filter((i) => i !== e);
    var t = this.Ph();
    return !t.includes(e) && (this.Ah([...t, e]), this.Fh(), true);
  }
  Ch(e) {
    var t = new Set(e);
    this.ih = this.ih.filter((n) => !t.has(n));
    var i = this.Oh(), r = i.filter((n) => !t.has(n));
    r.length !== i.length && (this.Ah(r), r.length === 0 && this.Lh()), this.Mh(e);
  }
  Dh() {
    var e, t = this.uh();
    if (!t) return {};
    var i = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.props[t];
    return i && typeof i == "object" ? i : {};
  }
  Rh(e) {
    if (this.uh()) {
      var t = this.Dh();
      this.hh(w({}, t, { [e]: Date.now() }));
    }
  }
  Mh(e) {
    if (this.uh()) {
      var t = this.Dh(), i = {}, r = false;
      for (var n of Object.entries(t)) {
        var a = n[0], o = n[1];
        e.includes(a) ? r = true : i[a] = o;
      }
      r && (Le(i) ? this.dh() : this.hh(i));
    }
  }
  $h() {
    this.uh() && this.dh();
  }
  getActivationTimestamp(e) {
    if (this.Ph().includes(e)) {
      var t = this.Dh()[e];
      return ue(t) ? t : void 0;
    }
  }
  Oh() {
    var e, t = this.Nh();
    return ((e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.props[t]) || [];
  }
  Ph() {
    var e, t, i = this.Oh();
    if (i.length === 0) return [];
    var r = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.props[this.qh()], n = (t = this._instance) == null || t.get_session_id == null ? void 0 : t.get_session_id();
    return n && r === n ? i : [];
  }
  Fh() {
    var e, t = (e = this._instance) == null || e.get_session_id == null ? void 0 : e.get_session_id();
    t && this.jh(t);
  }
  Lh() {
    this.Bh();
  }
  oh(e) {
    var t, i = (t = this._instance) == null || (t = t.persistence) == null ? void 0 : t.props[this.qh()];
    if (i && i !== e) {
      var r = this.Oh(), n = this.Dh();
      r.length > 0 && (this.Ah([]), r.filter((a) => ue(n[a])).forEach((a) => this.Eh(a))), this.Lh(), this.$h();
    }
  }
  getActivatedIds() {
    return [.../* @__PURE__ */ new Set([...this.Ph(), ...this.ih])].filter((e) => !this.Hh(e));
  }
  dispose() {
    var e, t, i;
    (e = this.ah) == null || e.call(this), this.ah = void 0, (t = this.Qu) == null || t.call(this), this.Qu = void 0, (i = this.wh) == null || i.dispose(), this.wh = void 0;
  }
  reset() {
    this.ih = [], this.Oh().length > 0 && this.Ah([]), this.Lh(), this.$h();
  }
  getEventToItemsMap() {
    return this.rh;
  }
  zh() {
    return this.wh;
  }
}
class Gh extends zh {
  constructor(e) {
    super(e);
  }
  Nh() {
    return br;
  }
  qh() {
    return js;
  }
  uh() {
    return qs;
  }
  hh(e) {
    var t;
    (t = this._instance) == null || (t = t.persistence) == null || t.register({ [qs]: e });
  }
  dh() {
    var e;
    (e = this._instance) == null || (e = e.persistence) == null || e.unregister(qs);
  }
  lh(e) {
    var t, i;
    this.mh((n) => {
      i = n.find((a) => a.id === e);
    });
    var r = (t = i) == null || (t = t.appearance) == null ? void 0 : t.surveyPopupDelaySeconds;
    return ue(r) && r > 0;
  }
  Uh() {
    return st.SHOWN;
  }
  mh(e) {
    var t;
    (t = this._instance) == null || t.getSurveys(e);
  }
  Eh(e) {
    var t;
    (t = this._instance) == null || t.cancelPendingSurvey(e);
  }
  Sh() {
    return U;
  }
  Ah(e) {
    var t;
    (t = this._instance) == null || (t = t.persistence) == null || t.register({ [br]: e });
  }
  jh(e) {
    var t;
    (t = this._instance) == null || (t = t.persistence) == null || t.register({ [js]: e });
  }
  Bh() {
    var e;
    (e = this._instance) == null || (e = e.persistence) == null || e.unregister(js);
  }
  Hh() {
    return false;
  }
  xh(e, t) {
    var i;
    this.mh((n) => {
      i = n.find((a) => a.id === t);
    });
    var r = !i || (function(n) {
      var a;
      return dl(n) && !((a = n.conditions) == null || (a = a.events) == null || !a.repeatedActivation) || n.schedule === "always";
    })(i);
    return r ? e === st.SHOWN ? "consume" : "ignore" : e === st.SHOWN ? "persist" : e === st.DISMISSED || e === st.SENT ? "consume" : "ignore";
  }
  getSurveys() {
    return this.getActivatedIds();
  }
  getEventToSurveys() {
    return this.getEventToItemsMap();
  }
}
class Uh {
  constructor(e) {
    this._instance = e;
  }
  initialize() {
  }
  get(e) {
    if (typeof e == "string") return this._instance.get_property(e);
    var t = {};
    for (var i of e) {
      var r = this._instance.get_property(i);
      b(r) || (t[i] = r);
    }
    return t;
  }
  set(e, t) {
    this._instance.register(typeof e == "string" ? { [e]: t } : e);
  }
  remove(e) {
    typeof e != "string" ? e.forEach((t) => this._instance.unregister(t)) : this._instance.unregister(e);
  }
}
class Wh {
  constructor(e) {
    this._instance = e;
  }
  get() {
    var e = this._instance.config;
    return { disableSurveys: e.disable_surveys, cookielessMode: !!e.cookieless_mode, advancedEnableSurveys: e.advanced_enable_surveys, requestTimeoutMs: e.surveys_request_timeout_ms };
  }
  isOptedOut() {
    return this._instance.consent.isOptedOut();
  }
  getExtensions() {
    var e = T?.__PosthogExtensions__;
    if (e) {
      var t = e.generateSurveys, i = e.loadExternalDependency;
      return { generateSurveys: t ? (r) => t(this._instance, r) : void 0, loadExternalDependency: i ? (r) => i(this._instance, "surveys", r) : void 0 };
    }
  }
  createEventReceiver() {
    return new Gh(this._instance);
  }
}
var Kh = m != null && m.location ? hi(m.location.hash, "__posthog") || hi(location.hash, "state") : null, ma = "_postHogToolbarParams", ya = ee("[Toolbar]"), ba = ee("[FeatureFlags]");
class Jh {
  constructor(e, t) {
    t === void 0 && (t = false), this.Wh = false, this.update(e, t);
  }
  update(e, t) {
    this.Vh = ((i, r) => {
      var n, a, o, l, u;
      return { bootstrap: { featureFlags: (n = i.bootstrap) == null ? void 0 : n.featureFlags, featureFlagPayloads: (a = i.bootstrap) == null ? void 0 : a.featureFlagPayloads }, remoteRequestsDisabled: r, featureFlagsDisabled: !!i.advanced_disable_feature_flags, onlyEvaluateSurveyFeatureFlags: !!i.advanced_only_evaluate_survey_feature_flags, deduplicateCallsPerSession: !!i.advanced_feature_flags_dedup_per_session, cacheTtlMs: i.feature_flag_cache_ttl_ms, refreshIntervalMs: (o = i.remote_config_refresh_interval_ms) !== null && o !== void 0 ? o : 3e5, requestTimeoutMs: i.feature_flag_request_timeout_ms, compression: i.disable_compression ? void 0 : "best-available", evaluationContexts: (l = (u = i.evaluation_contexts) !== null && u !== void 0 ? u : i.evaluation_environments) !== null && l !== void 0 ? l : [], flagKeys: O(i.flag_keys) ? i.flag_keys : void 0 };
    })(e, t), !e.evaluation_environments || e.evaluation_contexts || this.Wh || (ba.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this.Wh = true), b(e.flag_keys) || O(e.flag_keys) || ba.error("Invalid flag_keys found:", e.flag_keys, "Expected array of non-empty strings");
  }
  get() {
    return this.Vh;
  }
}
var wa = ee("[FeatureFlags]"), _t = ee("[FeatureFlags]", { debugEnabled: true }), Qi = `" failed. Feature flags didn't load in time.`, xa = "connection_error", ka = (s) => {
  for (var e = {}, t = 0; s.length > t; t++) e[s[t]] = true;
  return e;
}, Ea = (s) => {
  var e = {};
  for (var t of Bs(s || {})) {
    var i = t[1];
    i && (e[t[0]] = i);
  }
  return e;
}, Be = ee("[Error tracking]"), Br = "webkit-masked-url:", Yh = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Br], Zh = ["__firefox__", "__gCrWeb"], Sa = "Refusing to render web experiment since the viewer is a likely bot", Qh = { icontains: (s, e) => e.toLowerCase().indexOf(s.toLowerCase()) > -1, not_icontains: (s, e) => e.toLowerCase().indexOf(s.toLowerCase()) === -1, regex: (s, e) => pi(e, s), not_regex: (s, e) => !pi(e, s), exact: (s, e) => e === s, is_not: (s, e) => e !== s };
class we {
  get gn() {
    return this._instance.config;
  }
  constructor(e) {
    var t = this;
    this.getWebExperimentsAndEvaluateDisplayLogic = function(i) {
      i === void 0 && (i = false), t.getWebExperiments((r) => {
        we.Gh("retrieved web experiments from the server"), t.Zh = /* @__PURE__ */ new Map(), r.forEach((n) => {
          if (n.feature_flag_key) {
            var a;
            t.Zh && (we.Gh("setting flag key ", n.feature_flag_key, " to web experiment ", n), (a = t.Zh) == null || a.set(n.feature_flag_key, n));
            var o = t._instance.getFeatureFlag(n.feature_flag_key);
            H(o) && n.variants[o] && t.Qh(n.name, o, n.variants[o].transforms);
          } else if (n.variants) for (var l in n.variants) {
            var u = n.variants[l];
            we.Jh(u, t._instance) && t.Qh(n.name, l, u.transforms);
          }
        });
      }, i);
    }, this._instance = e, this._instance.onFeatureFlags((i) => {
      this.onFeatureFlags(i);
    });
  }
  initialize() {
  }
  onFeatureFlags(e) {
    if (this._is_bot()) we.Gh(Sa);
    else if (!this.gn.disable_web_experiments) {
      if (D(this.Zh)) return this.Zh = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
      we.Gh("applying feature flags", e), e.forEach((t) => {
        var i;
        if (this.Zh && (i = this.Zh) != null && i.has(t)) {
          var r, n = this._instance.getFeatureFlag(t), a = (r = this.Zh) == null ? void 0 : r.get(t);
          n && a != null && a.variants[n] && this.Qh(a.name, n, a.variants[n].transforms);
        }
      });
    }
  }
  previewWebExperiment() {
    var e = we.getWindowLocation();
    if (e != null && e.search) {
      var t = Kt(e?.search, "__experiment_id"), i = Kt(e?.search, "__experiment_variant");
      t && i && (we.Gh("previewing web experiments " + t + " && " + i), this.getWebExperiments((r) => {
        this.Kh(parseInt(t), i, r);
      }, false, true));
    }
  }
  loadIfEnabled() {
    this.gn.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
  }
  getWebExperiments(e, t, i) {
    if (this.gn.disable_web_experiments && !i) return e([]);
    var r = this._instance.get_property("$web_experiments");
    if (r && !t) return e(r);
    this._instance._send_request({ url: this._instance.requestRouter.endpointFor("api", "/api/web_experiments/?token=" + this.gn.token), method: "GET", timestampMode: "query", callback: (n) => e(n.statusCode === 200 && n.json && n.json.experiments || []) });
  }
  Kh(e, t, i) {
    var r = i.filter((n) => n.id === e);
    r && r.length > 0 && (we.Gh("Previewing web experiment [" + r[0].name + "] with variant [" + t + "]"), this.Qh(r[0].name, t, r[0].variants[t].transforms));
  }
  static Jh(e, t) {
    return !D(e.conditions) && we.Yh(e, t) && we.Xh(e);
  }
  static Yh(e, t) {
    var i;
    if (D(e.conditions) || D((i = e.conditions) == null ? void 0 : i.url)) return true;
    var r = we.getWindowLocation();
    if (r) {
      var n, a, o, l = Io(t, r.href);
      return (n = e.conditions) == null || !n.url || Qh[(a = (o = e.conditions) == null ? void 0 : o.urlMatchType) !== null && a !== void 0 ? a : "icontains"](e.conditions.url, l);
    }
    return false;
  }
  static getWindowLocation() {
    return m?.location;
  }
  static Xh(e) {
    var t;
    if (D(e.conditions) || D((t = e.conditions) == null ? void 0 : t.utm)) return true;
    var i = Go();
    if (i.utm_source) {
      var r, n, a, o, l, u, h, c, d = (r = e.conditions) == null || (r = r.utm) == null || !r.utm_campaign || ((n = e.conditions) == null || (n = n.utm) == null ? void 0 : n.utm_campaign) == i.utm_campaign, p = (a = e.conditions) == null || (a = a.utm) == null || !a.utm_source || ((o = e.conditions) == null || (o = o.utm) == null ? void 0 : o.utm_source) == i.utm_source, v = (l = e.conditions) == null || (l = l.utm) == null || !l.utm_medium || ((u = e.conditions) == null || (u = u.utm) == null ? void 0 : u.utm_medium) == i.utm_medium, f = (h = e.conditions) == null || (h = h.utm) == null || !h.utm_term || ((c = e.conditions) == null || (c = c.utm) == null ? void 0 : c.utm_term) == i.utm_term;
      return d && v && f && p;
    }
    return false;
  }
  static Gh(e) {
    for (var t = arguments.length, i = new Array(t > 1 ? t - 1 : 0), r = 1; t > r; r++) i[r - 1] = arguments[r];
    S.info("[WebExperiments] " + e, i);
  }
  Qh(e, t, i) {
    this._is_bot() ? we.Gh(Sa) : t !== "control" ? i.forEach((r) => {
      if (r.selector) {
        var n;
        we.Gh("applying transform of variant " + t + " for experiment " + e + " ", r);
        var a = (n = document) == null ? void 0 : n.querySelectorAll(r.selector);
        a?.forEach((o) => {
          var l = o;
          r.html && (l.innerHTML = r.html), r.css && l.setAttribute("style", r.css);
        });
      }
    }) : we.Gh("Control variants leave the page unmodified.");
  }
  _is_bot() {
    return pe && this._instance ? hl(pe, this.gn.custom_blocked_useragents) : void 0;
  }
}
var De = ee("[Conversations]"), mt = "Conversations not available yet.";
function Pa(s, e) {
  var t, i, r, n, a, o, l, u = (t = s?.flushIntervalMs) !== null && t !== void 0 ? t : 3e3, h = (i = s?.maxBufferSize) !== null && i !== void 0 ? i : 100, c = e != null && e.consoleCapture ? void 0 : (r = s?.maxLogsPerInterval) !== null && r !== void 0 ? r : 1e3, d = b(c) ? Math.max(h, 2048) : Math.max(h, c), p = w({}, (function() {
    var v = "", f = "";
    try {
      var _ = pe?.userAgent;
      if (_) {
        var g = ro(_);
        v = g[0], f = g[1];
      }
    } catch {
    }
    return (function(y, x) {
      var P = (function(E) {
        if (E) return {}.hasOwnProperty.call(Sn, E) ? Sn[E] : E;
      })(y);
      return w({}, P ? { "os.name": P } : {}, x ? { "os.version": x } : {});
    })(v, f);
  })(), s?.resourceAttributes);
  return { serviceName: (n = (a = p?.["service.name"]) !== null && a !== void 0 ? a : s?.serviceName) !== null && n !== void 0 ? n : e?.serviceNameDefault, serviceVersion: (o = p?.["service.version"]) !== null && o !== void 0 ? o : s?.serviceVersion, environment: (l = p?.["deployment.environment"]) !== null && l !== void 0 ? l : s?.environment, resourceAttributes: p, beforeSend: s?.beforeSend, flushIntervalMs: u, maxBufferSize: h, maxQueueSize: d, maxBatchRecordsPerPost: 100, rateCapWindowMs: u, maxLogsPerInterval: c, backgroundFlushBudgetMs: 0, terminationFlushBudgetMs: 0 };
}
var Xh = ["debug", "log", "warn", "error", "info"], Fa = "console", xl = "__posthogHandledLogsRequestError", Xi = (s, e) => {
  var t = s instanceof Error ? s : new Error(e);
  return t[xl] = true, t;
}, $a = (s) => !!s && typeof s == "object" && s[xl] === true, yi = { featureFlags: class {
  constructor(s) {
    this.name = "featureFlags", this.td = false, this.featureFlagEventHandlers = [], this.A = wa, this.ed = {}, this.rd = {}, this.nd = [], this.sd = false, this.ad = false, this.od = 0, this.ld = false, this.ud = false, this.hd = false, this.dd = false, this.vd = 0, this.zt = () => {
      var e = this.fd();
      this.vd = 0, e && this.reloadFeatureFlags();
    }, this.pd = () => {
      var e, t = this.gd;
      b(t) || this.gn.remoteRequestsDisabled || !k || k.visibilityState === "hidden" || Date.now() - ((e = this.md) !== null && e !== void 0 ? e : 0) < t || (this.reloadFeatureFlags(), this.yd());
    }, this.Wt = () => {
      k?.visibilityState === "visible" && this.pd();
    }, "get" in s ? this.Os = s : (this._instance = s, this.bd = new Jh(s.config, s.ho()), this.Os = this.bd);
  }
  updateConfig(s, e) {
    var t;
    (t = this.bd) == null || t.update(s, e), this.$s && this._d();
  }
  setup(s) {
    return this.Iu = s, this.A = s.logger.createLogger("[FeatureFlags]"), wl(s.kv.initialize(), () => {
      this.Iu === s && (this.Iu = void 0, this.$s = s, this.wd(s));
    });
  }
  wd(s) {
    var e;
    if (this.$s === s) return m && Y(m, "online", this.zt), this._d(), this.kd = s.registerDynamicEventProperties(() => this.Sd() ? this.ed : this.rd), this.xd = (e = this._instance) == null || (e = e.persistence) == null ? void 0 : e.onCrossTabFeatureFlagChange(() => {
      this.Cd(), this.Td();
    }), this.Cd(), this.initialize();
  }
  _d() {
    var s = this.gn.refreshIntervalMs, e = !this.gn.remoteRequestsDisabled && k && !b(s) && s > 0 ? s : void 0;
    e !== this.gd && (this.Md(), b(e) || (this.gd = e, this.yd(), k != null && k.addEventListener && Y(k, Ut, this.Wt)));
  }
  yd() {
    b(this.gd) || (b(this.Ed) || clearInterval(this.Ed), this.md = Date.now(), this.Ed = setInterval(this.pd, this.gd));
  }
  Md() {
    b(this.Ed) || (clearInterval(this.Ed), this.Ed = void 0, k == null || k.removeEventListener == null || k.removeEventListener(Ut, this.Wt)), this.gd = void 0, this.md = void 0;
  }
  destroy() {
    this.Id();
  }
  dispose() {
    this.Id();
  }
  Id() {
    var s, e;
    this.Md(), this.od++, this.ud = false, this.Iu = void 0, this.$s && (this.Rd(), (s = this.kd) == null || s.dispose(), this.kd = void 0, (e = this.xd) == null || e.call(this), this.xd = void 0, this.nd = [], m?.removeEventListener("online", this.zt), this.$s = void 0);
  }
  get gn() {
    return this.Os.get();
  }
  Pd(s) {
    var e;
    return (e = this.$s) == null ? void 0 : e.kv.get(s);
  }
  ii(s) {
    this.Ad(() => {
      var e;
      return (e = this.$s) == null ? void 0 : e.kv.set(s);
    });
  }
  Fd(s, e, t) {
    var i;
    if ((i = this._instance) != null && i.persistence && s[Ee]) {
      var r = this.Pd(Ee) || {}, n = s[Ee] || {}, a = e.flags || e.featureFlags, o = e.flags ? Object.entries(e.flags).filter((g) => {
        var y = g[1];
        return !(y != null && y.failed);
      }).map((g) => g[0]) : [], l = !!e.errorsWhileComputingFlags && !!e.flags, u = l ? o : t && !O(a) ? Object.keys(a || {}) : Array.from(/* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(n)])), h = this.Pd(He) || {}, c = s[He] || {}, d = l || t ? u : Array.from(/* @__PURE__ */ new Set([...Object.keys(h), ...Object.keys(c)])), p = !l && !t, v = !!p || u, f = { [Ne]: v, [Ee]: v, [He]: !!p || d };
      for (var _ of (s[ut] && (f[ut] = v), [ht, rt, Bt])) b(s[_]) || (f[_] = true);
      this._instance.persistence.markCrossTabFeatureFlagChanges(f);
    }
  }
  ai(s) {
    this.Ad(() => {
      var e;
      return (e = this.$s) == null ? void 0 : e.kv.remove(s);
    });
  }
  Ad(s) {
    try {
      s();
    } catch (e) {
      this.A.error("Failed to update feature flag persistence", e);
    }
  }
  Cd() {
    var s = {};
    for (var e of [Ne, He, ht, Ue]) {
      var t = this.Pd(e);
      b(t) || (s[e] = t);
    }
    this.ed = s;
    var i = w({}, s), r = this.Pd(Ee);
    if (r) for (var n of Object.entries(r)) i["$feature/" + n[0]] = n[1];
    this.rd = i;
  }
  Sd() {
    var s = this.gn.cacheTtlMs;
    if (!s || 0 >= s) return false;
    var e = this.Pd(rt);
    return typeof e != "number" || Date.now() - e > s;
  }
  Od() {
    return !!this.Sd() && (this.dd || this.ad || (this.dd = true, this.A.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), true);
  }
  Ld() {
    var s = this.gn.evaluationContexts;
    return s != null && s.length ? s.filter((e) => {
      var t = e && typeof e == "string" && e.trim().length > 0;
      return t || this.A.error("Invalid evaluation context found:", e, "Expected non-empty string"), t;
    }) : [];
  }
  Dd() {
    var s = this.gn.flagKeys;
    if (!b(s)) return s.filter((e) => {
      var t = e && typeof e == "string" && e.trim().length > 0;
      return t || this.A.error("Invalid flag key found:", e, "Expected non-empty string"), t;
    });
  }
  initialize() {
    var s, e, t = this.gn, i = (s = (e = t.bootstrap) == null ? void 0 : e.featureFlags) !== null && s !== void 0 ? s : {};
    if (Object.keys(i).length) {
      var r, n, a = (r = (n = t.bootstrap) == null ? void 0 : n.featureFlagPayloads) !== null && r !== void 0 ? r : {}, o = Object.keys(i).filter((u) => !!i[u]).reduce((u, h) => (u[h] = i[h] || false, u), {}), l = Object.keys(a).filter((u) => o[u]).reduce((u, h) => (u[h] = a[h], u), {});
      return this.$d({ featureFlags: o, featureFlagPayloads: l });
    }
  }
  updateFlags(s, e, t) {
    var i, r, n = t != null && t.merge && (i = this.Pd(Ee)) !== null && i !== void 0 ? i : {}, a = t != null && t.merge && (r = this.Pd(He)) !== null && r !== void 0 ? r : {}, o = w({}, n, s), l = w({}, a, e), u = {};
    for (var h of Object.entries(o)) {
      var c = h[0], d = h[1];
      u[c] = { key: c, enabled: pn(d), variant: fn(d), reason: void 0, metadata: b(l?.[c]) ? void 0 : { id: 0, version: void 0, description: void 0, payload: l[c] } };
    }
    this.$d({ flags: u });
  }
  get hasLoadedFlags() {
    return this.sd;
  }
  getFlags() {
    return Object.keys(this.getFlagVariants());
  }
  getFlagsWithDetails() {
    var s = this.Pd(ut), e = this.Pd(Ue), t = this.Pd(bt);
    if (!t && !e) return s || {};
    var i = Q({}, s || {}), r = [.../* @__PURE__ */ new Set([...Object.keys(t || {}), ...Object.keys(e || {})])];
    for (var n of r) {
      var a, o, l = i[n], u = e?.[n], h = b(u) ? (a = l?.enabled) !== null && a !== void 0 && a : !!u, c = b(u) ? l?.variant : typeof u == "string" ? u : void 0, d = t?.[n], p = w({}, l, { enabled: h, variant: h ? c ?? l?.variant : void 0 });
      h !== l?.enabled && (p.original_enabled = l?.enabled), c !== l?.variant && (p.original_variant = l?.variant), d && (p.metadata = w({}, l?.metadata, { payload: d, original_payload: l == null || (o = l.metadata) == null ? void 0 : o.payload })), i[n] = p;
    }
    return this.td || (this.A.warn(" Overriding feature flag details!", { flagDetails: s, overriddenPayloads: t, finalDetails: i }), this.td = true), i;
  }
  getAllFeatureFlags() {
    var s = this.getFlagVariants(), e = this.getFlagPayloads();
    return Object.keys(s).map((t) => {
      var i = s[t];
      return { key: t, enabled: pn(i), variant: fn(i), payload: vn(e[t]) };
    });
  }
  getFlagVariants() {
    var s = this.Pd(Ee), e = this.Pd(Ue);
    if (!e) return s || {};
    for (var t = Q({}, s || {}), i = Object.keys(e), r = 0; i.length > r; r++) t[i[r]] = e[i[r]];
    return this.td || (this.A.warn(" Overriding feature flags!", { enabledFlags: s, overriddenFlags: e, finalFlags: t }), this.td = true), t;
  }
  getFlagPayloads() {
    var s = this.Pd(He), e = this.Pd(bt);
    if (!e) return s || {};
    for (var t = Q({}, s || {}), i = Object.keys(e), r = 0; i.length > r; r++) t[i[r]] = e[i[r]];
    return this.td || (this.A.warn(" Overriding feature flag payloads!", { flagPayloads: s, overriddenPayloads: e, finalPayloads: t }), this.td = true), t;
  }
  reloadFeatureFlags() {
    this.ld || this.gn.featureFlagsDisabled || this.fd() || this.Nd || (this.nd.slice().forEach((s) => {
      try {
        s();
      } catch (e) {
        this.A.error("Error while running feature flags reloading callback", e);
      }
    }), this.Nd = setTimeout(() => {
      this.qd();
    }, 5));
  }
  Rd() {
    clearTimeout(this.Nd), this.Nd = void 0;
  }
  onReloading(s) {
    return this.nd.push(s), () => {
      this.nd = this.nd.filter((e) => e !== s);
    };
  }
  ensureFlagsLoaded() {
    this.sd || this.ad || this.Nd || this.reloadFeatureFlags();
  }
  setAnonymousDistinctId(s) {
    this.$anon_distinct_id = s;
  }
  setReloadingPaused(s) {
    this.ld = s;
  }
  resetFlagCallReported() {
    this.ai(et);
  }
  qd(s) {
    this.Rd();
    var e = this.$s;
    if (e && !this.gn.remoteRequestsDisabled && !this.fd()) if (this.ad) this.ud = true;
    else {
      var t = { token: e.projectToken, distinct_id: e.distinctId, groups: e.groups, $anon_distinct_id: this.$anon_distinct_id, person_properties: w({}, e.initialPersonProperties, this.Pd(Ce) || {}, { $lib: e.library.name, $lib_version: e.library.version }), group_properties: this.Pd(Ke), timezone: Zo() };
      b(e.deviceId) || (t.$device_id = e.deviceId), (s != null && s.disableFlags || this.gn.featureFlagsDisabled) && (t.disable_flags = true);
      var i = this.Ld();
      i.length && (t.evaluation_contexts = i);
      var r = this.Dd();
      b(r) || (t.flag_keys = r);
      var n = this.gn.onlyEvaluateSurveyFeatureFlags, a = "/flags/?v=2" + (n ? "&only_evaluate_survey_feature_flags=true" : ""), o = this.od;
      this.ad = true;
      var l = () => {
        this.ud && (this.ud = false, this.qd());
      }, u = (h) => {
        this.ad = false, o === this.od && (this.ii({ [Ht]: [xa] }), this.A.error("Feature flag request failed", h)), l();
      };
      try {
        e.sendRequest(a, { target: "flags", method: "POST", body: t, compression: this.gn.compression, sentAt: "body", timeoutMs: this.gn.requestTimeoutMs }).then((h) => {
          var c, d, p = (c = h.json) !== null && c !== void 0 ? c : {}, v = h.statusCode !== 200;
          if (this.ad = false, o === this.od) {
            if (this.jd(h.statusCode), v || this.ud || (this.$anon_distinct_id = void 0), !t.disable_flags || this.ud) {
              this.hd = !v;
              var f = [];
              h.error ? f.push(h.error instanceof Error && h.error.name === "AbortError" ? "timeout" : h.error instanceof Error ? xa : "unknown_error") : h.statusCode !== 200 && f.push("api_error_" + h.statusCode), p.errorsWhileComputingFlags && f.push("errors_while_computing_flags");
              var _ = !((d = p.quotaLimited) == null || !d.includes("feature_flags"));
              _ && f.push("quota_limited"), this.ii({ [Ht]: f }), _ ? this.A.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : t.disable_flags || this.$d(p, v, { partialResponse: n }), l();
            }
          } else l();
        }).catch(u);
      } catch (h) {
        u(h);
      }
    }
  }
  fd() {
    return Vo(this.vd, 3);
  }
  jd(s) {
    this.vd = zo(s, this.vd, 3, () => this.A.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."));
  }
  getFeatureFlag(s, e) {
    var t;
    if (e === void 0 && (e = {}), !e.fresh || this.hd) if (this.sd || this.getFlags() && this.getFlags().length > 0) {
      if (!this.Od()) {
        var i = this.getFeatureFlagResult(s, e);
        return (t = i?.variant) !== null && t !== void 0 ? t : i?.enabled;
      }
    } else this.A.warn('getFeatureFlag for key "' + s + Qi);
  }
  getFeatureFlagDetails(s) {
    return this.getFlagsWithDetails()[s];
  }
  getFeatureFlagPayload(s) {
    var e = this.getFeatureFlagResult(s, { send_event: false });
    return e?.payload;
  }
  getFeatureFlagResult(s, e) {
    if (e === void 0 && (e = {}), !e.fresh || this.hd) if (this.sd || this.getFlags() && this.getFlags().length > 0) {
      if (!this.Od()) {
        var t, i = this.getFlagVariants(), r = s in i, n = i[s], a = this.getFlagPayloads()[s], o = String(n), l = this.Pd(ht) || void 0, u = this.Pd(rt) || void 0, h = this.Pd(et) || {};
        if (this.gn.deduplicateCallsPerSession) {
          var c, d = (c = this.$s) == null ? void 0 : c.session.sessionId, p = this.Pd(cs);
          d && d !== p && (h = {}, t = d);
        }
        if (e.send_event || !("send_event" in e)) if (s in h && h[s].includes(o)) t && this.ii({ [et]: h, [cs]: t });
        else {
          var v, f, _, g, y, x, P, E, L, j, I, A;
          O(h[s]) ? h[s].push(o) : h[s] = [o], this.ii(w({ [et]: h }, t ? { [cs]: t } : {}));
          var $ = this.getFeatureFlagDetails(s), M = [...(v = this.Pd(Ht)) !== null && v !== void 0 ? v : []];
          b(n) && M.push("flag_missing");
          var C = { $feature_flag: s, $feature_flag_response: n, $feature_flag_payload: a ?? null, $feature_flag_request_id: l, $feature_flag_evaluated_at: u, $feature_flag_bootstrapped_response: (f = (_ = this.gn.bootstrap) == null || (_ = _.featureFlags) == null ? void 0 : _[s]) !== null && f !== void 0 ? f : null, $feature_flag_bootstrapped_payload: (g = (y = this.gn.bootstrap) == null || (y = y.featureFlagPayloads) == null ? void 0 : y[s]) !== null && g !== void 0 ? g : null, $used_bootstrap_value: !this.hd };
          b($ == null || (x = $.metadata) == null ? void 0 : x.has_experiment) || (C.$feature_flag_has_experiment = $.metadata.has_experiment), b($ == null || (P = $.metadata) == null ? void 0 : P.version) || (C.$feature_flag_version = $.metadata.version);
          var F, V = (E = $ == null || (L = $.reason) == null ? void 0 : L.description) !== null && E !== void 0 ? E : $ == null || (j = $.reason) == null ? void 0 : j.code;
          V && (C.$feature_flag_reason = V), $ != null && (I = $.metadata) != null && I.id && (C.$feature_flag_id = $.metadata.id), b($?.original_variant) && b($?.original_enabled) || (C.$feature_flag_original_response = b($.original_variant) ? $.original_enabled : $.original_variant), $ != null && (A = $.metadata) != null && A.original_payload && (C.$feature_flag_original_payload = $ == null || (F = $.metadata) == null ? void 0 : F.original_payload), M.length && (C.$feature_flag_error = M.join(",")), this.Bd(C);
        }
        else t && this.ii({ [et]: h, [cs]: t });
        if (r) return { key: s, enabled: !!n, variant: typeof n == "string" ? n : void 0, payload: vn(a) };
      }
    } else this.A.warn('getFeatureFlagResult for key "' + s + Qi);
  }
  Bd(s) {
    try {
      var e;
      (e = this.$s) == null || e.capture("$feature_flag_called", s).catch((t) => {
        this.A.error("Failed to capture feature flag call", t);
      });
    } catch (t) {
      this.A.error("Failed to capture feature flag call", t);
    }
  }
  getRemoteConfigPayload(s, e) {
    this.Hd(s, e);
  }
  Hd(s, e) {
    var t = this;
    return X(function* () {
      var i = t.$s;
      if (i) {
        var r = { distinct_id: i.distinctId, token: i.projectToken, person_properties: { $lib: i.library.name, $lib_version: i.library.version } }, n = t.Ld();
        n.length && (r.evaluation_contexts = n);
        var a, o = t.Dd();
        b(o) || (r.flag_keys = o);
        try {
          var l, u = (l = (yield i.sendRequest("/flags/?v=2", { target: "flags", method: "POST", body: r, compression: t.gn.compression, sentAt: "body", timeoutMs: t.gn.requestTimeoutMs })).json) == null ? void 0 : l.featureFlagPayloads;
          a = u?.[s] || void 0;
        } catch (h) {
          return void t.A.error("Remote config feature flag request failed", h);
        }
        try {
          e(a);
        } catch (h) {
          t.A.error("Remote config feature flag callback failed", h);
        }
      }
    })();
  }
  isFeatureEnabled(s, e) {
    if (e === void 0 && (e = {}), e.fresh && !this.hd) return e.defaultValue;
    if (!(this.sd || this.getFlags() && this.getFlags().length > 0)) return this.A.warn('isFeatureEnabled for key "' + s + Qi), e.defaultValue;
    var t = this.getFeatureFlag(s, e);
    return b(t) ? e.defaultValue : !!t;
  }
  addFeatureFlagsHandler(s) {
    this.featureFlagEventHandlers.push(s);
  }
  removeFeatureFlagsHandler(s) {
    this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((e) => e !== s);
  }
  receivedFeatureFlags(s, e, t) {
    this.$d(s, e, t);
  }
  $d(s, e, t) {
    if (this.$s) {
      this.sd = true;
      var i = (function(r, n, a, o, l, u) {
        n === void 0 && (n = {}), a === void 0 && (a = {}), o === void 0 && (o = {}), u === void 0 && (u = wa);
        var h = ((A, $) => {
          var M = A.flags;
          return M ? w({}, A, { featureFlags: Object.fromEntries(Object.keys(M).map((C) => {
            var F;
            return [C, (F = M[C].variant) !== null && F !== void 0 ? F : M[C].enabled];
          })), featureFlagPayloads: Object.fromEntries(Object.keys(M).filter((C) => M[C].enabled).filter((C) => {
            var F;
            return !b((F = M[C].metadata) == null ? void 0 : F.payload);
          }).map((C) => {
            var F;
            return [C, (F = M[C].metadata) == null ? void 0 : F.payload];
          })) }) : (A.featureFlags && $.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), A);
        })(r, u), c = h.flags, d = h.featureFlags, p = h.featureFlagPayloads;
        if (d) {
          var v = r.requestId, f = r.evaluatedAt;
          if (O(d)) {
            u.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            var _ = {};
            if (d) for (var g = 0; d.length > g; g++) _[d[g]] = true;
            return { [Ne]: d, [Ee]: _, [Bt]: false };
          }
          var y = d, x = p, P = c;
          if (l != null && l.partialResponse) {
            var E = Object.keys(y), L = x || {};
            y = w({}, n, y), x = w({}, a, L), E.forEach((A) => {
              var $;
              A in L || ($ = x) == null || delete $[A];
            }), P = w({}, o, P);
          } else if (r.errorsWhileComputingFlags) if (c) {
            var j = new Set(Object.keys(c).filter((A) => {
              var $;
              return !(($ = c[A]) != null && $.failed);
            }));
            y = w({}, n, Object.fromEntries(Object.entries(y).filter((A) => j.has(A[0]))));
            var I = Object.fromEntries(Object.entries(x || {}).filter((A) => j.has(A[0])));
            x = w({}, a, I), j.forEach((A) => {
              var $;
              A in I || ($ = x) == null || delete $[A];
            }), P = w({}, o, Object.fromEntries(Object.entries(P || {}).filter((A) => j.has(A[0]))));
          } else y = w({}, n, y), x = w({}, a, x), P = w({}, o, P);
          return w({ [Ne]: Object.keys(Ea(y)), [Ee]: y || {}, [He]: x || {}, [ut]: P || {}, [Bt]: r.minimalFlagCalledEvents === true }, v ? { [ht]: v } : {}, f ? { [rt]: f } : {});
        }
      })(s, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), t, this.A);
      i && (this.Fd(i, s, !(t == null || !t.partialResponse)), this.ii(i)), e || (this.dd = false), this.Td(e);
    }
  }
  override(s, e) {
    e === void 0 && (e = false), this.A.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({ flags: s, suppressWarning: e });
  }
  overrideFeatureFlags(s) {
    this.zd(s);
  }
  zd(s) {
    if (this.$s) {
      if (s === false) return this.ai([Ue, bt]), this.Td(), void _t.info("All overrides cleared");
      if (O(s)) return this.ii({ [Ue]: ka(s) }), this.Td(), void _t.info("Flag overrides set", { flags: s });
      if (s && typeof s == "object" && ("flags" in s || "payloads" in s)) {
        var e, t = s;
        this.td = !!((e = t.suppressWarning) !== null && e !== void 0 && e);
        var i = {}, r = t.flags, n = t.payloads;
        return r && (i[Ue] = O(r) ? ka(r) : r), n && (i[bt] = n), Object.keys(i).length && this.ii(i), r === false && n === false ? this.ai([Ue, bt]) : r === false ? this.ai(Ue) : n === false && this.ai(bt), this.Td(), r === false ? _t.info("Flag overrides cleared") : r && _t.info("Flag overrides set", { flags: r }), void (n === false ? _t.info("Payload overrides cleared") : n && _t.info("Payload overrides set", { payloads: n }));
      }
      if (s && typeof s == "object") return this.ii({ [Ue]: s }), this.Td(), void _t.info("Flag overrides set", { flags: s });
      this.A.warn("Invalid overrideOptions provided to overrideFeatureFlags", { overrideOptions: s });
    } else this.A.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready");
  }
  onFeatureFlags(s) {
    if (this.addFeatureFlagsHandler(s), this.sd) {
      var e = this.Ud(), t = e.flags, i = e.flagVariants;
      try {
        s(t, i);
      } catch (r) {
        this.A.error("Error while running feature flags callback", r);
      }
    }
    return () => this.removeFeatureFlagsHandler(s);
  }
  updateEarlyAccessFeatureEnrollment(s, e, t) {
    var i, r = (this.Pd(Ns) || []).find((u) => u.flagKey === s), n = { ["$feature_enrollment/" + s]: e }, a = { $feature_flag: s, $feature_enrollment: e, $set: n };
    r && (a.$early_access_feature_name = r.name), t && (a.$feature_enrollment_stage = t);
    var o = w({}, this.getFlagVariants(), { [s]: e });
    (i = this._instance) == null || (i = i.persistence) == null || i.markCrossTabFeatureFlagChanges({ [Ne]: [s], [Ee]: [s], [Ce]: Object.keys(n) }), this.ii({ [Ne]: Object.keys(Ea(o)), [Ee]: o, [Ce]: w({}, this.Pd(Ce) || {}, n) }), this.Td();
    try {
      var l;
      (l = this.$s) == null || l.capture("$feature_enrollment_update", a).catch((u) => {
        this.A.error("Failed to capture early access feature enrollment", u);
      });
    } catch (u) {
      this.A.error("Failed to capture early access feature enrollment", u);
    }
  }
  getEarlyAccessFeatures(s, e, t) {
    e === void 0 && (e = false);
    var i = this.Pd(Ns);
    !i || e ? this.Wd(s, t) : s(i);
  }
  Wd(s, e) {
    var t = this;
    return X(function* () {
      var i = t.$s;
      if (i) {
        var r, n = e ? "&" + e.map((o) => "stage=" + o).join("&") : "";
        try {
          var a = yield i.sendRequest("/api/early_access_features/?token=" + i.projectToken + n, { target: "api", method: "GET", sentAt: "query" });
          if (!a.json) return;
          t.ii({ [Ns]: r = a.json.earlyAccessFeatures });
        } catch (o) {
          return void t.A.error("Early access feature request failed", o);
        }
        try {
          s(r);
        } catch (o) {
          t.A.error("Early access feature callback failed", o);
        }
      }
    })();
  }
  Ud() {
    var s = this.getFlags(), e = this.getFlagVariants();
    return { flags: s.filter((t) => e[t]), flagVariants: Object.keys(e).filter((t) => e[t]).reduce((t, i) => (t[i] = e[i], t), {}) };
  }
  Td(s) {
    this.Cd();
    var e = this.Ud(), t = e.flags, i = e.flagVariants;
    this.featureFlagEventHandlers.forEach((r) => {
      try {
        r(t, i, { errorsLoading: s });
      } catch (n) {
        this.A.error("Error while running feature flags callback", n);
      }
    });
  }
  setPersonPropertiesForFlags(s, e) {
    e === void 0 && (e = true), this.Vd(s, e);
  }
  Vd(s, e) {
    e === void 0 && (e = true);
    var t = this.Pd(Ce) || {}, i = s?.$set || (s != null && s.$set_once ? {} : s), r = s?.$set_once, n = {};
    if (r) for (var a in r) ({}).hasOwnProperty.call(r, a) && (a in t || (n[a] = r[a]));
    this.ii({ [Ce]: w({}, t, n, i) }), e && this.reloadFeatureFlags();
  }
  unsetPersonPropertiesForFlags(s, e) {
    e === void 0 && (e = true);
    var t = w({}, this.Pd(Ce) || {});
    s.forEach((i) => {
      delete t[i];
    }), this.ii({ [Ce]: t }), e && this.reloadFeatureFlags();
  }
  resetPersonPropertiesForFlags(s) {
    s === void 0 && (s = true), this.ai(Ce), s && this.reloadFeatureFlags();
  }
  setGroupPropertiesForFlags(s, e) {
    e === void 0 && (e = true);
    var t = this.Pd(Ke) || {}, i = w({}, t);
    for (var r of Object.keys(s)) i[r] = w({}, t[r], s[r]);
    this.ii({ [Ke]: i }), e && this.reloadFeatureFlags();
  }
  resetGroupPropertiesForFlags(s) {
    if (s) {
      var e = this.Pd(Ke) || {};
      this.ii({ [Ke]: w({}, e, { [s]: {} }) });
    } else this.ai(Ke);
  }
  reset() {
    this.od++, this.ud = false, this.ed = {}, this.rd = {}, this.sd = false, this.ld = false, this.hd = false, this.$anon_distinct_id = void 0, this.Rd(), this.td = false, this.vd = 0;
  }
} }, ec = { sessionRecording: class {
  get gn() {
    return this._instance.config;
  }
  get $o() {
    return this._instance.persistence;
  }
  get started() {
    var s;
    return !((s = this.Gd) == null || !s.isStarted);
  }
  get status() {
    var s, e;
    return this.Zd === os || this.Zd === Ds ? this.Zd : (s = (e = this.Gd) == null ? void 0 : e.status) !== null && s !== void 0 ? s : this.Zd;
  }
  constructor(s) {
    if (this._forceAllowLocalhostNetworkCapture = false, this.Zd = Rs, this.Qd = void 0, this.Jd = false, this.qt = (() => {
      var e;
      if (k == null || !k.visibilityState || k.visibilityState === "visible") return true;
      var t = m == null || (e = m.performance) == null || e.getEntriesByType == null ? void 0 : e.getEntriesByType("visibility-state");
      return !(t != null && t.length) || t.some((i) => i.name === "visible");
    })(), this.Wt = () => {
      var e;
      k?.visibilityState === "visible" && (this.qt = true, (e = this.Gd) == null || e.setDocumentWasEverVisible == null || e.setDocumentWasEverVisible(true));
    }, this._instance = s, !this._instance.sessionManager) throw Ze.error("started without valid sessionManager"), new Error(qr + " started without valid sessionManager. This is a bug.");
    if (this.gn.cookieless_mode === tt) throw new Error(qr + ' cannot be used with cookieless_mode="always"');
    k != null && k.addEventListener && Y(k, "visibilitychange", this.Wt);
  }
  initialize() {
    this.startIfEnabledOrStop();
  }
  dispose(s) {
    var e = (s === void 0 ? {} : s).discardBufferedEvents, t = e !== void 0 && e;
    this.Jd = true, k == null || k.removeEventListener == null || k.removeEventListener("visibilitychange", this.Wt), t ? this.Kd(true) : this.stopRecording();
  }
  get Yd() {
    var s, e = !((s = this._instance.get_property(xt)) == null || !s.enabled), t = !this.gn.disable_session_recording, i = this.gn.disable_session_recording || this._instance.consent.isOptedOut();
    return m && e && t && !i;
  }
  startIfEnabledOrStop(s) {
    var e;
    if (!(this.Jd || this.Yd && (e = this.Gd) != null && e.isStarted)) {
      var t = !b(Object.assign) && !b(Array.from);
      this.Yd && t ? (this.Xd(s), Ze.info("starting")) : (this.Zd = Rs, this.stopRecording());
    }
  }
  Xd(s) {
    var e, t;
    if (this.Yd) if (this.Zd !== os && this.Zd !== Ds && (this.Zd = fa), T != null && (e = T.__PosthogExtensions__) != null && (e = e.rrweb) != null && e.record && (t = T.__PosthogExtensions__) != null && t.initSessionRecording) this.tv(s);
    else {
      var i, r = this._instance.sessionManager;
      (i = T.__PosthogExtensions__) == null || i.loadExternalDependency == null || i.loadExternalDependency(this._instance, this.ev, (n) => {
        if (!this.Jd && this.Yd && this._instance.sessionManager === r) return n ? (this._instance.register_for_session({ [Sr]: true }), Ze.error("could not load recorder", n)) : void this.tv(s);
        this.Zd = Rs;
      });
    }
  }
  stopRecording() {
    var s, e;
    (s = this.Qd) == null || s.call(this), this.Qd = void 0, (e = this.Gd) == null || e.stop();
  }
  Kd(s) {
    var e, t;
    s === void 0 && (s = false), (e = this.Qd) == null || e.call(this), this.Qd = void 0, (t = this.Gd) == null || t.discard({ discardProducerEvents: s });
  }
  iv() {
    var s, e;
    (s = this.$o) == null || s.unregister(Qr), (e = this.$o) == null || e.unregister(mo);
  }
  rv(s, e) {
    if (D(s)) return null;
    var t, i = ue(s) ? s : parseFloat(s);
    return typeof (t = i) != "number" || !Number.isFinite(t) || 0 > t || t > 1 ? (Ze.warn(e + " must be between 0 and 1. Ignoring invalid value:", s), null) : i;
  }
  nv(s) {
    if (this.$o) {
      var e, t, i = this.$o, r = () => {
        var n, a = s.sessionRecording === false ? void 0 : s.sessionRecording, o = this.rv((n = this.gn.session_recording) == null ? void 0 : n.sampleRate, "session_recording.sampleRate"), l = this.rv(a?.sampleRate, "remote config sampleRate"), u = o ?? l;
        D(u) && this.iv();
        var h = a?.minimumDurationMilliseconds;
        i.register({ [xt]: w({ cache_timestamp: Date.now(), enabled: !!a }, a, { networkPayloadCapture: w({ capturePerformance: s.capturePerformance }, a?.networkPayloadCapture), canvasRecording: { enabled: a?.recordCanvas, fps: a?.canvasFps, quality: a?.canvasQuality }, sampleRate: u, minimumDurationMilliseconds: b(h) ? null : h, endpoint: a?.endpoint, triggerMatchType: a?.triggerMatchType, masking: a?.masking, urlTriggers: a?.urlTriggers, version: a?.version, triggerGroups: a?.triggerGroups }) });
      };
      r(), (e = this.Qd) == null || e.call(this), this.Qd = (t = this._instance.sessionManager) == null ? void 0 : t.onSessionId(r);
    }
  }
  onRemoteConfig(s) {
    var e = s.ok ? s.config : void 0;
    return e && "sessionRecording" in e ? e.sessionRecording === false ? (this.nv(e), void this.Kd()) : (this.nv(e), void this.startIfEnabledOrStop()) : (this.Zd === os && (this.Zd = Ds, Ze.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop());
  }
  log(s, e) {
    var t;
    e === void 0 && (e = "log"), (t = this.Gd) != null && t.log ? this.Gd.log(s, e) : Ze.warn("log called before recorder was ready");
  }
  get ev() {
    var s, e, t = (s = this._instance) == null || (s = s.persistence) == null ? void 0 : s.get_property(xt);
    return (t == null || (e = t.scriptConfig) == null ? void 0 : e.script) || "lazy-recorder";
  }
  sv() {
    var s, e = this._instance.get_property(xt);
    if (!e) return false;
    try {
      s = typeof e == "object" ? e : JSON.parse(e);
    } catch (t) {
      return Ze.warn("persisted remote config for session recording is invalid and will be ignored", t), false;
    }
    return !D(s.cache_timestamp) && 36e5 >= Date.now() - s.cache_timestamp;
  }
  tv(s) {
    var e, t, i;
    if (!this.Jd && this.Yd && this._instance.sessionManager) {
      if ((e = T.__PosthogExtensions__) == null || !e.initSessionRecording) return Ze.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({ [Sr]: true });
      var r;
      if (this.Gd || (this.Gd = (r = T.__PosthogExtensions__) == null ? void 0 : r.initSessionRecording(this._instance, this.qt), this.Gd._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this.sv()) return this.Zd === Ds || this.Zd === os ? void 0 : (this.Zd = os, Ze.info("persisted remote config is stale, requesting fresh config before starting"), void new Qo(this._instance).load());
      this.Zd = fa, (t = (i = this.Gd).setDocumentWasEverVisible) == null || t.call(i, this.qt), this.Gd.start(s);
    } else this.Zd = Rs;
  }
  onRRwebEmit(s) {
    var e;
    (e = this.Gd) == null || e.onRRwebEmit == null || e.onRRwebEmit(s);
  }
  overrideLinkedFlag() {
    var s, e;
    this.Gd || (e = this.$o) == null || e.register({ [bo]: true }), (s = this.Gd) == null || s.overrideLinkedFlag();
  }
  overrideSampling() {
    var s, e;
    this.Gd || (e = this.$o) == null || e.register({ [yo]: true }), (s = this.Gd) == null || s.overrideSampling();
  }
  overrideTrigger(s) {
    var e, t;
    this.Gd || (t = this.$o) == null || t.register({ [s === "url" ? wo : xo]: true }), (e = this.Gd) == null || e.overrideTrigger(s);
  }
  get sdkDebugProperties() {
    var s;
    return ((s = this.Gd) == null ? void 0 : s.sdkDebugProperties) || { $recording_status: this.status };
  }
  tryAddCustomEvent(s, e) {
    var t;
    return !((t = this.Gd) == null || !t.tryAddCustomEvent(s, e));
  }
} }, tc = { autocapture: class extends Rh {
  constructor(s) {
    super(new Dh(s)), this.instance = s;
  }
}, historyAutocapture: class {
  constructor(s) {
    this._instance = s, this.av = this.ov();
  }
  initialize() {
    this.startIfEnabled();
  }
  get isEnabled() {
    var s = this.lv();
    return !!(s.path || s.search || this.uv(s));
  }
  startIfEnabled() {
    this.isEnabled && (S.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
  }
  startIfEnabledOrStop() {
    this.stop(), this.av = this.ov(), this.startIfEnabled();
  }
  stop() {
    this.hv && this.hv(), this.hv = void 0, this.dv && this.dv(), this.dv = void 0, S.info("History API monitoring stopped");
  }
  monitorHistoryChanges() {
    m && m.history && (this.vv("pushState"), this.vv("replaceState"), this.fv(), this.uv() && this.pv());
  }
  vv(s) {
    var e;
    if (m && ((e = m.history[s]) == null || !e.__posthog_wrapped__)) {
      var t = this;
      bl(m.history, s, (i) => function(r, n, a) {
        i.call(this, r, n, a), t.gv(s);
      });
    }
  }
  ov() {
    var s = m?.location;
    if (s != null && s.pathname) return { pathname: s.pathname, search: s.search, hash: s.hash };
  }
  lv() {
    var s = this._instance.config.capture_pageview;
    return s === "history_change" ? { path: true } : G(s) ? s : {};
  }
  uv(s) {
    return s === void 0 && (s = this.lv()), !!s.hash && !this._instance.config.disable_capture_url_hashes;
  }
  mv(s) {
    var e = this.lv(), t = this.av;
    return !(!t || !(e.path && s.pathname !== t.pathname || e.search && s.search !== t.search || this.uv(e) && s.hash !== t.hash));
  }
  gv(s) {
    try {
      var e = this.ov();
      if (!e) return;
      this.mv(e) && this._instance.capture(Ot, { navigation_type: s }), this.av = e;
    } catch (t) {
      S.error("Error capturing " + s + " pageview", t);
    }
  }
  fv() {
    if (!this.hv) {
      var s = () => {
        this.gv("popstate");
      };
      Y(m, "popstate", s), this.hv = () => {
        m && m.removeEventListener("popstate", s);
      };
    }
  }
  pv() {
    if (!this.dv) {
      var s = () => {
        this.gv("hashchange");
      };
      Y(m, "hashchange", s), this.dv = () => {
        m && m.removeEventListener("hashchange", s);
      };
    }
  }
}, heatmaps: class {
  get gn() {
    return this.instance.config;
  }
  constructor(s) {
    var e;
    this.yv = false, this.Is = false, this.bv = null, this.instance = s, this.yv = !((e = this.instance.persistence) == null || !e.props[dr]), this.rageclicks = new yl(s.config.rageclick);
  }
  initialize() {
    this.startIfEnabled();
  }
  get flushIntervalMilliseconds() {
    var s = 5e3;
    return G(this.gn.capture_heatmaps) && this.gn.capture_heatmaps.flush_interval_milliseconds && (s = this.gn.capture_heatmaps.flush_interval_milliseconds), s;
  }
  get isEnabled() {
    return D(this.gn.capture_heatmaps) ? D(this.gn.enable_heatmaps) ? this.yv : this.gn.enable_heatmaps : this.gn.capture_heatmaps !== false;
  }
  startIfEnabled() {
    if (this.isEnabled) {
      if (this.Is) return;
      qh.info("starting..."), this._v(), this.Wt();
    } else {
      var s;
      clearInterval((s = this.bv) !== null && s !== void 0 ? s : void 0), this.wv(), this.getAndClearBuffer();
    }
  }
  onRemoteConfig(s) {
    if (s.ok) {
      var e = s.config;
      if ("heatmaps" in e) {
        var t = !!e.heatmaps;
        this.instance.persistence && this.instance.persistence.register({ [dr]: t }), this.yv = t, this.startIfEnabled();
      }
    }
  }
  getAndClearBuffer() {
    var s = this.Dt;
    return this.Dt = void 0, s;
  }
  Sv(s) {
    Yi(s.originalEvent) && this.Ki(s.originalEvent, "deadclick");
  }
  Wt() {
    this.bv && clearInterval(this.bv), this.bv = k?.visibilityState === "visible" ? setInterval(this.Mo.bind(this), this.flushIntervalMilliseconds) : null;
  }
  _v() {
    m && k && (this.xv = this.Mo.bind(this), Y(m, ai, this.xv), this.Cv = (s) => this.Ki(s || m?.event), Y(k, "click", this.Cv, { capture: true }), this.Tv = (s) => this.Mv(s || m?.event), Y(k, "mousemove", this.Tv, { capture: true }), this.Ev = new Un(this.instance, Wu, this.Sv.bind(this)), this.Ev.startIfEnabledOrStop(), this.Iv = this.Wt.bind(this), Y(k, Ut, this.Iv), this.Is = true);
  }
  wv() {
    var s;
    m && k && (this.xv && m.removeEventListener(ai, this.xv), this.Cv && k.removeEventListener("click", this.Cv, { capture: true }), this.Tv && k.removeEventListener("mousemove", this.Tv, { capture: true }), this.Iv && k.removeEventListener(Ut, this.Iv), clearTimeout(this.Rv), (s = this.Ev) == null || s.stop(), this.Is = false);
  }
  Pv(s, e) {
    var t = this.instance.scrollManager.scrollY(), i = this.instance.scrollManager.scrollX(), r = this.instance.scrollManager.scrollElement(), n = (function(a, o, l) {
      for (var u = a; u && dt(u) && !Oe(u, "body"); ) {
        if (u === l) return false;
        var h = void 0;
        try {
          var c, d, p;
          h = (c = (d = (p = u.ownerDocument) == null ? void 0 : p.defaultView) !== null && d !== void 0 ? d : m) == null ? void 0 : c.getComputedStyle(u).position;
        } catch {
          return false;
        }
        if (R(o, h)) return true;
        u = Ro(u);
      }
      return false;
    })(Cr(s), ["fixed", "sticky"], r);
    return { x: s.clientX + (n ? 0 : i), y: s.clientY + (n ? 0 : t), target_fixed: n, type: e };
  }
  Ki(s, e) {
    var t;
    if (e === void 0 && (e = "click"), !Dn(s.target) && Yi(s)) {
      var i = this.Pv(s, e);
      (t = this.rageclicks) != null && t.isRageClick(s.clientX, s.clientY, (/* @__PURE__ */ new Date()).getTime()) && Lo(Cr(s), this.instance.config.rageclick) && this.ys(w({}, i, { type: "rageclick" })), this.ys(i);
    }
  }
  Mv(s) {
    !Dn(s.target) && Yi(s) && (clearTimeout(this.Rv), this.Rv = setTimeout(() => {
      this.ys(this.Pv(s, "mousemove"));
    }, 500));
  }
  ys(s) {
    if (m) {
      var e = this.gn.disable_capture_url_hashes ? ct(m.location.href) : m.location.href, t = this.gn.custom_personal_data_properties, i = this.gn.mask_personal_data_properties ? [...Jt, ...t || []] : [], r = xs(e, i, ks);
      this.Dt = this.Dt || {}, this.Dt[r] || (this.Dt[r] = []), this.Dt[r].push(s);
    }
  }
  Mo() {
    this.Dt && !Le(this.Dt) && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
  }
}, deadClicksAutocapture: Un, webVitalsAutocapture: class {
  constructor(s) {
    var e;
    this.yv = false, this.Is = false, this.Dt = { navigationKey: void 0, url: void 0, metrics: [], firstMetricTimestamp: void 0 }, this.Av = () => {
      clearTimeout(this.Fv), this.Fv = void 0, this.Dt.metrics.length !== 0 && (this._instance.capture("$web_vitals", w({ $current_url: this.Dt.url }, this.Dt.metrics.reduce((t, i) => w({}, t, { ["$web_vitals_" + i.name + "_event"]: w({}, i), ["$web_vitals_" + i.name + "_value"]: i.value }), {}))), this.Dt = { navigationKey: void 0, url: void 0, metrics: [], firstMetricTimestamp: void 0 });
    }, this.Ov = (t) => {
      var i;
      if (this.Dt = this.Dt || { navigationKey: void 0, url: void 0, metrics: [], firstMetricTimestamp: void 0 }, D(t?.name) || D(t?.value)) gt.error("Invalid metric received", t);
      else {
        var r = typeof t.navigationURL == "string" ? t.navigationURL : void 0, n = this.Lv(r);
        if (!b(n)) {
          var a = ue(t.navigationId) || typeof t.navigationId == "string" ? "navigation:" + t.navigationId : "url:" + n;
          if (!this.Dv || this.Dv > t.value) {
            this.Dt.navigationKey !== a && (this.Av(), this.Fv = setTimeout(this.Av, this.flushToCaptureTimeoutMs)), b(this.Dt.navigationKey) && (this.Dt.navigationKey = a, this.Dt.url = n), this.Dt.firstMetricTimestamp = b(this.Dt.firstMetricTimestamp) ? Date.now() : this.Dt.firstMetricTimestamp;
            var o = (i = this._instance.sessionManager) == null ? void 0 : i.checkAndGetSessionAndWindowId(true), l = w({}, t, r ? { navigationURL: n } : {}, { $current_url: n, timestamp: Date.now() });
            if (delete l.entries, G(t.attribution) && this.attributionMetrics.indexOf(t.name) > -1) {
              var u = {};
              for (var h of jh) {
                var c = h === "url" && typeof t.attribution[h] == "string" ? this.Lv(t.attribution[h]) : t.attribution[h];
                b(c) || (u[h] = c);
              }
              l.attribution = u;
            } else delete l.attribution;
            b(o) || (l.$session_id = o.sessionId, l.$window_id = o.windowId), this.Dt.metrics.push(l), this.Dt.metrics.length === this.allowedMetrics.length && this.Av();
          } else gt.error("Ignoring metric with value >= " + this.Dv, t);
        }
      }
    }, this.$v = () => {
      if (!this.Is) {
        var t, i, r, n, a = false, o = T.__PosthogExtensions__, l = o?.postHogWebVitalsCallbacksByFlavor, u = l?.[this.Nv] || (this.Nv === "web-vitals" && b(l) ? o?.postHogWebVitalsCallbacks : void 0);
        if (!b(u)) {
          var h = u.withoutAttribution, c = this.attributionMetrics;
          a = !b(h), t = c.indexOf("LCP") > -1 ? u.onLCP : h?.onLCP || u.onLCP, i = c.indexOf("CLS") > -1 ? u.onCLS : h?.onCLS || u.onCLS, r = c.indexOf("FCP") > -1 ? u.onFCP : h?.onFCP || u.onFCP, n = c.indexOf("INP") > -1 ? u.onINP : h?.onINP || u.onINP;
        }
        if (t && i && r && n) {
          var d = { reportSoftNavs: this.useSoftNavs }, p = a && this.attributionMetrics.indexOf("INP") > -1 ? w({}, d, { includeProcessedEventEntries: false }) : d;
          this.allowedMetrics.indexOf("LCP") > -1 && t(this.Ov.bind(this), d), this.allowedMetrics.indexOf("CLS") > -1 && i(this.Ov.bind(this), d), this.allowedMetrics.indexOf("FCP") > -1 && r(this.Ov.bind(this), d), this.allowedMetrics.indexOf("INP") > -1 && n(this.Ov.bind(this), p), this.Is = true;
        } else gt.error("web vitals callbacks not loaded - not starting");
      }
    }, this._instance = s, this.yv = !((e = this._instance.persistence) == null || !e.props[gr]), this.startIfEnabled();
  }
  get qv() {
    return this._instance.config.capture_performance;
  }
  get allowedMetrics() {
    var s, e, t = G(this.qv) ? (s = this.qv) == null ? void 0 : s.web_vitals_allowed_metrics : void 0;
    return D(t) ? ((e = this._instance.persistence) == null ? void 0 : e.props[mr]) || pa : t;
  }
  get flushToCaptureTimeoutMs() {
    return (G(this.qv) ? this.qv.web_vitals_delayed_flush_ms : void 0) || 5e3;
  }
  get attributionMetrics() {
    var s = G(this.qv) ? this.qv.web_vitals_attribution : void 0;
    return Se(s) ? s ? pa : [] : O(s) ? s : Nh;
  }
  get useAttribution() {
    return this.attributionMetrics.length > 0;
  }
  get useSoftNavs() {
    var s = G(this.qv) ? this.qv.__preview_web_vitals_soft_navs : void 0;
    return s != null && s;
  }
  get Dv() {
    var s = G(this.qv) && ue(this.qv.__web_vitals_max_value) ? this.qv.__web_vitals_max_value : va;
    return s > 0 && 6e4 >= s ? va : s;
  }
  get isEnabled() {
    var s = re?.protocol;
    if (s !== "http:" && s !== "https:") return gt.info("Web Vitals are disabled on non-http/https protocols"), false;
    var e = G(this.qv) ? this.qv.web_vitals : Se(this.qv) ? this.qv : void 0;
    return Se(e) ? e : this.yv;
  }
  startIfEnabled() {
    this.isEnabled && !this.Is && (gt.info("enabled, starting..."), this.Ks(this.$v));
  }
  onRemoteConfig(s) {
    if (s.ok) {
      var e = s.config;
      if ("capturePerformance" in e) {
        var t = G(e.capturePerformance) && !!e.capturePerformance.web_vitals, i = G(e.capturePerformance) ? e.capturePerformance.web_vitals_allowed_metrics : void 0;
        this._instance.persistence && (this._instance.persistence.register({ [gr]: t }), this._instance.persistence.register({ [mr]: i })), this.yv = t, this.startIfEnabled();
      }
    }
  }
  get Nv() {
    return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals";
  }
  Ks(s) {
    var e = T.__PosthogExtensions__, t = this.Nv, i = e?.postHogWebVitalsCallbacksByFlavor;
    i != null && i[t] || t === "web-vitals" && b(i) && e != null && e.postHogWebVitalsCallbacks ? s() : e == null || e.loadExternalDependency == null || e.loadExternalDependency(this._instance, t, (r) => {
      r ? gt.error("failed to load script", r) : s();
    });
  }
  Lv(s) {
    var e = s || m?.location.href;
    if (e) {
      var t = this._instance.config.disable_capture_url_hashes ? ct(e) : e, i = this._instance.config.custom_personal_data_properties, r = this._instance.config.mask_personal_data_properties ? [...Jt, ...i || []] : [];
      return xs(t, r, ks);
    }
    gt.error("Could not determine current URL");
  }
} }, sc = { exceptionObserver: class {
  constructor(s) {
    var e;
    this.$v = () => {
      var t;
      if (m && this.isEnabled && (t = T.__PosthogExtensions__) != null && t.errorWrappingFunctions) {
        var i = T.__PosthogExtensions__.errorWrappingFunctions.wrapOnError, r = T.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection, n = T.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
        try {
          !this.jv && this.gn.capture_unhandled_errors && (this.jv = i(this.captureException.bind(this))), !this.Bv && this.gn.capture_unhandled_rejections && (this.Bv = r(this.captureException.bind(this))), !this.Hv && this.gn.capture_console_errors && (this.Hv = n(this.captureException.bind(this)));
        } catch (a) {
          as.error("failed to start", a), this.zv();
        }
      }
    }, this._instance = s, this.Uv = !((e = this._instance.persistence) == null || !e.props[vr]), this.pe = new jl(w({}, (function(t) {
      var i, r, n, a;
      return t === void 0 && (t = {}), { refillRate: (i = (r = t.exceptionRateLimiterRefillRate) !== null && r !== void 0 ? r : t.__exceptionRateLimiterRefillRate) !== null && i !== void 0 ? i : 1, bucketSize: (n = (a = t.exceptionRateLimiterBucketSize) !== null && a !== void 0 ? a : t.__exceptionRateLimiterBucketSize) !== null && n !== void 0 ? n : 10 };
    })(this._instance.config.error_tracking), { refillInterval: 1e4, A: as })), this.gn = this.Wv(), this.startIfEnabledOrStop();
  }
  Wv() {
    var s = this._instance.config.capture_exceptions, e = { capture_unhandled_errors: false, capture_unhandled_rejections: false, capture_console_errors: false };
    return G(s) ? e = w({}, e, s) : (b(s) ? this.Uv : s) && (e = w({}, e, { capture_unhandled_errors: true, capture_unhandled_rejections: true })), e;
  }
  get isEnabled() {
    return this.gn.capture_console_errors || this.gn.capture_unhandled_errors || this.gn.capture_unhandled_rejections;
  }
  startIfEnabledOrStop() {
    this.isEnabled ? (as.info("enabled"), this.zv(), this.Ks(this.$v)) : this.zv();
  }
  Ks(s) {
    var e, t;
    (e = T.__PosthogExtensions__) != null && e.errorWrappingFunctions ? s() : (t = T.__PosthogExtensions__) == null || t.loadExternalDependency == null || t.loadExternalDependency(this._instance, "exception-autocapture", (i) => {
      if (i) return as.error("failed to load script", i);
      s();
    });
  }
  zv() {
    var s, e, t;
    (s = this.jv) == null || s.call(this), this.jv = void 0, (e = this.Bv) == null || e.call(this), this.Bv = void 0, (t = this.Hv) == null || t.call(this), this.Hv = void 0;
  }
  onRemoteConfig(s) {
    if (s.ok) {
      var e = s.config;
      "autocaptureExceptions" in e && (this.Uv = !!e.autocaptureExceptions || false, this._instance.persistence && this._instance.persistence.register({ [vr]: this.Uv }), this.gn = this.Wv(), this.startIfEnabledOrStop());
    }
  }
  onConfigChange() {
    this.gn = this.Wv();
  }
  captureException(s) {
    var e, t, i, r = (e = s == null || (t = s.$exception_list) == null || (t = t[0]) == null ? void 0 : t.type) !== null && e !== void 0 ? e : "Exception";
    this.pe.consumeRateLimit(r) ? as.info("Skipping exception capture because of client rate limiting.", { exception: r }) : (i = this._instance.exceptions) == null || i.sendExceptionEvent(s);
  }
}, exceptions: class {
  constructor(s) {
    var e, t;
    this.Vv = [], this.Gv = new au([new pu(), new ku(), new gu(), new fu(), new wu(), new bu(), new mu(), new xu()], (function(i) {
      for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), a = 1; r > a; a++) n[a - 1] = arguments[a];
      return function(o, l) {
        l === void 0 && (l = 0);
        for (var u = [], h = o.split(`
`), c = l; h.length > c; c++) {
          var d = h[c];
          if (1024 >= d.length) {
            var p = In.test(d) ? d.replace(In, "$1") : d;
            if (!p.match(/\S*Error: /)) {
              for (var v of n) {
                var f = v(p, i);
                if (f) {
                  u.push(f);
                  break;
                }
              }
              if (u.length >= 50) break;
            }
          }
        }
        return (function(_) {
          if (!_.length) return [];
          var g = Array.from(_);
          return g.reverse(), g.slice(0, 50).map((y) => {
            return w({}, y, { filename: y.filename || (x = g, x[x.length - 1] || {}).filename, function: y.function || Gt });
            var x;
          });
        })(u);
      };
    })("web:javascript", hu, vu)), this._instance = s, this.Vv = (e = (t = this._instance.persistence) == null ? void 0 : t.get_property(pr)) !== null && e !== void 0 ? e : [], this.Zv = ti(this.Qv()), this.Jv = new Su(this.Zv);
  }
  onConfigChange() {
    this.Zv = ti(this.Qv()), this.Jv.setConfig(this.Zv);
  }
  onRemoteConfig(s) {
    var e, t, i;
    if (s.ok) {
      var r = s.config;
      if ("errorTracking" in r) {
        var n = (e = (t = r.errorTracking) == null ? void 0 : t.suppressionRules) !== null && e !== void 0 ? e : [], a = (i = r.errorTracking) == null ? void 0 : i.captureExtensionExceptions;
        this.Vv = n, this._instance.persistence && this._instance.persistence.register({ [pr]: this.Vv, [fr]: a });
      }
    }
  }
  get Kv() {
    var s, e = !!this._instance.get_property(fr), t = this._instance.config.error_tracking.captureExtensionExceptions;
    return (s = t ?? e) !== null && s !== void 0 && s;
  }
  buildProperties(s, e) {
    return this.Gv.buildFromUnknown(s, { syntheticException: e?.syntheticException, mechanism: { handled: e?.handled } });
  }
  addExceptionStep(s, e) {
    if (this.Zv.enabled) try {
      if (!H(s) || s.trim().length === 0) return void Be.warn("Ignoring exception step because message must be a non-empty string");
      var t = (function(n) {
        if (!n) return { sanitizedProperties: {}, droppedKeys: [] };
        var a = [];
        return { sanitizedProperties: Object.keys(n).reduce((o, l) => Eu.has(l) ? (a.push(l), o) : (o[l] = n[l], o), {}), droppedKeys: a };
      })(this.Yv(e)), i = t.sanitizedProperties, r = t.droppedKeys;
      r.length > 0 && Be.warn("Ignoring reserved exception step fields", { droppedKeys: r }), this.Jv.add(w({ [Xs]: s, [ei]: (/* @__PURE__ */ new Date()).toISOString() }, i));
    } catch (n) {
      Be.error("Failed to add exception step. Ignoring breadcrumb.", n);
    }
  }
  sendExceptionEvent(s) {
    try {
      var e = s.$exception_list;
      if (this.Xv(e)) {
        if (this.tc(e)) return this.ec("Exception dropped: matched a suppression rule"), void Be.info("Skipping exception capture because a suppression rule matched");
        if (!this.Kv && this.ic(e)) return this.ec("Exception dropped: thrown by a browser extension"), void Be.info("Skipping exception capture because it was thrown by an extension");
        if (!this.Kv && this.rc(e)) return this.ec("Exception dropped: thrown by an injected browser script"), void Be.info("Skipping exception capture because it was thrown by an injected browser script");
        if (!this._instance.config.error_tracking.__capturePostHogExceptions && this.nc(e)) return this.ec("Exception dropped: thrown by the PostHog SDK"), void Be.info("Skipping exception capture because it was thrown by the PostHog SDK");
      }
      var t = this.Zv.enabled && D(s.$exception_steps) ? this.sc(s) : s, i = typeof (n = globalThis._posthogReleaseId) == "string" && n.length > 0 ? n : void 0;
      i && (t.$release_id = i);
      try {
        var r = this._instance.capture("$exception", t, { _noTruncate: true, _batchKey: "exceptionEvent", uu: true });
        return r && this.Jv.clear(), r;
      } catch (a) {
        return Be.error("Failed to capture exception event. Dropping this exception.", a), void this.Jv.clear();
      }
    } catch (a) {
      return void Be.error("Failed to process exception event. Ignoring this exception.", a);
    }
    var n;
  }
  sc(s) {
    try {
      var e = this.Jv.getAttachable();
      return e.length === 0 ? s : w({}, s, { $exception_steps: e });
    } catch (t) {
      return Be.error("Failed to read buffered exception steps. Capturing exception without steps.", t), s;
    }
  }
  ec(s) {
    this.Zv.enabled && this.Jv.add({ [Xs]: s, [ei]: (/* @__PURE__ */ new Date()).toISOString() });
  }
  Yv(s) {
    return G(s) ? w({}, s) : {};
  }
  Qv() {
    var s, e;
    return (s = (e = this._instance.config.error_tracking) == null ? void 0 : e.exception_steps) !== null && s !== void 0 ? s : {};
  }
  tc(s) {
    if (s.length === 0) return false;
    try {
      var e = s.reduce((t, i) => {
        var r = i.type, n = i.value;
        return H(r) && r.length > 0 && t.$exception_types.push(r), H(n) && n.length > 0 && t.$exception_values.push(n), t;
      }, { $exception_types: [], $exception_values: [] });
      return this.Vv.some((t) => {
        var i = t.values.map((r) => {
          var n = vl[r.operator], a = e[r.key];
          if (!n || !a) return false;
          var o = O(r.value) ? r.value : [r.value];
          return o.length > 0 && n(o, a);
        });
        return t.type === "OR" ? i.some(Boolean) : i.every(Boolean);
      });
    } catch (t) {
      return Be.warn("Failed to evaluate suppression rules. Capturing the exception.", t), false;
    }
  }
  ic(s) {
    var e = s.flatMap((i) => {
      var r, n;
      return (r = (n = i.stacktrace) == null ? void 0 : n.frames) !== null && r !== void 0 ? r : [];
    }), t = e.filter((i) => {
      var r = i.filename;
      return !!r && Yh.some((n) => r.startsWith(n));
    });
    return t.length !== 0 && (!t.every((i) => {
      var r = i.filename;
      return !!r && r.startsWith(Br);
    }) || s.some((i) => {
      var r = i.value;
      return H(r) && r.includes("isolatedAPI.contexts.topHostname");
    }) && !e.some((i) => {
      var r = i.filename;
      return i.in_app && !(r != null && r.startsWith(Br));
    }));
  }
  rc(s) {
    return s.some((e) => {
      var t = e.value;
      return H(t) && Zh.some((i) => t.includes(i));
    });
  }
  nc(s) {
    if (s.length > 0) {
      var e, t, i, r, n = (e = (t = s[0].stacktrace) == null ? void 0 : t.frames) !== null && e !== void 0 ? e : [], a = n[n.length - 1];
      return (i = a == null || (r = a.filename) == null ? void 0 : r.includes("posthog.com/static")) !== null && i !== void 0 && i;
    }
    return false;
  }
  Xv(s) {
    return !D(s) && O(s);
  }
} }, ic = w({ productTours: class {
  get $o() {
    return this._instance.persistence;
  }
  constructor(s) {
    this.ac = null, this.oc = null, this._instance = s;
  }
  initialize() {
    this.loadIfEnabled();
  }
  onRemoteConfig(s) {
    if (s.ok) {
      var e = s.config;
      if ("productTours" in e) {
        var t, i;
        if (this.$o && this.$o.register({ [Zr]: !!e.productTours }), !Zi(this._instance)) return !this.ac && D((t = this.$o) == null ? void 0 : t.props[hs]) || Ls.info("product tours disabled; stopping and clearing cached tours"), (i = this.ac) == null || i.stop(), this.ac = null, void this.clearCache();
        this.loadIfEnabled();
      }
    }
  }
  loadIfEnabled() {
    !this.ac && Zi(this._instance) && this.Ks(() => this.lc());
  }
  Ks(s) {
    var e, t;
    (e = T.__PosthogExtensions__) != null && e.generateProductTours ? s() : (t = T.__PosthogExtensions__) == null || t.loadExternalDependency == null || t.loadExternalDependency(this._instance, "product-tours", (i) => {
      i ? Ls.error("Could not load product tours script", i) : s();
    });
  }
  lc() {
    var s;
    !this.ac && (s = T.__PosthogExtensions__) != null && s.generateProductTours && (this.ac = T.__PosthogExtensions__.generateProductTours(this._instance, true));
  }
  getProductTours(s, e) {
    if (e === void 0 && (e = false), !O(this.oc) || e) {
      var t = this.$o;
      if (t) {
        var i = t.props[hs];
        if (O(i) && !e) return this.oc = i, void s(i, { isLoaded: true });
      }
      this._instance._send_request({ url: this._instance.requestRouter.endpointFor("api", "/api/product_tours/?token=" + this._instance.config.token), method: "GET", timestampMode: "query", callback: (r) => {
        if (Zi(this._instance)) {
          var n = r.statusCode;
          if (n !== 200 || !r.json) {
            var a = "Product Tours API could not be loaded, status: " + n;
            return n === 0 ? r.error || Ls.warn(a) : Ls.error(a), void s([], { isLoaded: false, error: a });
          }
          var o = O(r.json.product_tours) ? r.json.product_tours : [];
          this.oc = o, t && t.register({ [hs]: o }), s(o, { isLoaded: true });
        } else s([], { isLoaded: true });
      } });
    } else s(this.oc, { isLoaded: true });
  }
  getActiveProductTours(s) {
    D(this.ac) ? s([], { isLoaded: false, error: "Product tours not loaded" }) : this.ac.getActiveProductTours(s);
  }
  showProductTour(s) {
    var e;
    (e = this.ac) == null || e.showTourById(s);
  }
  previewTour(s) {
    this.ac ? this.ac.previewTour(s) : this.Ks(() => {
      var e;
      this.lc(), (e = this.ac) == null || e.previewTour(s);
    });
  }
  dismissProductTour() {
    var s;
    (s = this.ac) == null || s.dismissTour("user_clicked_skip");
  }
  nextStep() {
    var s;
    (s = this.ac) == null || s.nextStep();
  }
  previousStep() {
    var s;
    (s = this.ac) == null || s.previousStep();
  }
  clearCache() {
    var s;
    this.oc = null, (s = this.$o) == null || s.unregister(hs);
  }
  resetTour(s) {
    var e;
    (e = this.ac) == null || e.resetTour(s);
  }
  resetAllTours() {
    var s;
    (s = this.ac) == null || s.resetAllTours();
  }
  cancelPendingTour(s) {
    var e;
    (e = this.ac) == null || e.cancelPendingTour(s);
  }
} }, yi), rc = { siteApps: class {
  constructor(s) {
    this.uc = 0, this._instance = s, this.hc = [], this.apps = {};
  }
  get isEnabled() {
    return !!this._instance.config.opt_in_site_apps;
  }
  dc(s, e) {
    if (e) {
      var t = this.globalsForEvent(e);
      this.hc.push(t), this.hc.length > 1e3 && (this.hc = this.hc.slice(10));
    }
  }
  get siteAppLoaders() {
    var s;
    return (s = T._POSTHOG_REMOTE_CONFIG) == null || (s = s[this._instance.config.token]) == null ? void 0 : s.siteApps;
  }
  initialize() {
    if (this.isEnabled) {
      var s = this._instance._addCaptureHook(this.dc.bind(this));
      this.vc = () => {
        s(), this.hc = [], this.vc = void 0;
      };
    }
  }
  globalsForEvent(s) {
    var e, t, i, r, n, a, o;
    if (!s) throw new Error("Event payload is required");
    var l = {}, u = this._instance.get_property("$groups") || [], h = this._instance.get_property("$stored_group_properties") || {};
    for (var c of Object.entries(h)) {
      var d = c[0];
      l[d] = { id: u[d], type: d, properties: c[1] };
    }
    var p = s.$set_once, v = s.$set;
    return { event: w({}, Ca(s, Bh), { properties: w({}, s.properties, v ? { $set: w({}, (e = (t = s.properties) == null ? void 0 : t.$set) !== null && e !== void 0 ? e : {}, v) } : {}, p ? { $set_once: w({}, (i = (r = s.properties) == null ? void 0 : r.$set_once) !== null && i !== void 0 ? i : {}, p) } : {}), elements_chain: (n = (a = s.properties) == null ? void 0 : a.$elements_chain) !== null && n !== void 0 ? n : "", distinct_id: (o = s.properties) == null ? void 0 : o.distinct_id }), person: { properties: this._instance.get_property("$stored_person_properties") }, groups: l };
  }
  cc(s) {
    var e, t = (e = s.tagName) == null ? void 0 : e.toLowerCase();
    return t === "style" && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(s) || (Ge.error("prepare_external_dependency_stylesheet returned null"), null) : t === "script" && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(s) || (Ge.error("prepare_external_dependency_script returned null"), null) : s;
  }
  fc() {
    var s, e, t, i, r, n, a, o;
    if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {
    };
    var l = k?.defaultView, u = l == null || (s = l.Node) == null ? void 0 : s.prototype;
    if (!l || !u) return () => {
    };
    if (this.uc++, this.gc) return this.mc();
    var h = [], c = this, d = /* @__PURE__ */ new WeakSet(), p = (_, g, y) => {
      if (_ != null && _[g]) {
        var x = _[g];
        _[g] = y(x), h.push(() => {
          _[g] = x;
        });
      }
    }, v = (_) => {
      if (d.has(_)) return _;
      var g = c.cc(_);
      return g && d.add(g), g;
    }, f = (_) => _.map((g) => typeof g == "string" ? g : v(g)).filter((g) => !le(g));
    return p(u, "appendChild", (_) => function(g) {
      var y = v(g);
      return y ? _.call(this, y) : g;
    }), p(u, "insertBefore", (_) => function(g, y) {
      var x = v(g);
      return x ? _.call(this, x, y) : g;
    }), p(u, "replaceChild", (_) => function(g, y) {
      var x = v(g);
      return x ? _.call(this, x, y) : y;
    }), [(e = l.Element) == null ? void 0 : e.prototype, (t = l.Document) == null ? void 0 : t.prototype, (i = l.DocumentFragment) == null ? void 0 : i.prototype].forEach((_) => {
      p(_, "append", (g) => function() {
        for (var y = arguments.length, x = new Array(y), P = 0; y > P; P++) x[P] = arguments[P];
        return g.apply(this, f(x));
      }), p(_, "prepend", (g) => function() {
        for (var y = arguments.length, x = new Array(y), P = 0; y > P; P++) x[P] = arguments[P];
        return g.apply(this, f(x));
      });
    }), [(r = l.Element) == null ? void 0 : r.prototype, (n = l.CharacterData) == null ? void 0 : n.prototype, (a = l.DocumentType) == null ? void 0 : a.prototype].forEach((_) => {
      p(_, "before", (g) => function() {
        for (var y = arguments.length, x = new Array(y), P = 0; y > P; P++) x[P] = arguments[P];
        return g.apply(this, f(x));
      }), p(_, "after", (g) => function() {
        for (var y = arguments.length, x = new Array(y), P = 0; y > P; P++) x[P] = arguments[P];
        return g.apply(this, f(x));
      }), p(_, "replaceWith", (g) => function() {
        for (var y = arguments.length, x = new Array(y), P = 0; y > P; P++) x[P] = arguments[P];
        var E = f(x);
        return x.length && !E.length ? void 0 : g.apply(this, E);
      });
    }), p((o = l.Element) == null ? void 0 : o.prototype, "insertAdjacentElement", (_) => function(g, y) {
      var x = v(y);
      return x ? _.call(this, g, x) : null;
    }), this.gc = () => {
      h.forEach((_) => _()), this.gc = void 0;
    }, this.mc();
  }
  mc() {
    var s = false;
    return () => {
      var e;
      s || (s = true, this.uc--, this.uc === 0 && ((e = this.gc) == null || e.call(this)));
    };
  }
  yc(s, e) {
    e === void 0 && (e = true);
    var t = this.fc();
    try {
      var i = s(t);
      return e && t(), i;
    } catch (r) {
      throw t(), r;
    }
  }
  setupSiteApp(s) {
    var e = this.apps[s.id], t = () => {
      var a;
      !e.errored && this.hc.length && (Ge.info("Processing " + this.hc.length + " events for site app with id " + s.id), this.hc.forEach((o) => this.yc(() => e.processEvent == null ? void 0 : e.processEvent(o))), e.processedBuffer = true), Object.values(this.apps).every((o) => o.processedBuffer || o.errored) && ((a = this.vc) == null || a.call(this));
    }, i = false, r = (a) => {
      e.errored = !a, e.loaded = true, Ge.info("Site app with id " + s.id + " " + (a ? "loaded" : "errored")), i && t();
    };
    try {
      var n = this.yc((a) => s.init({ posthog: this._instance, callback(o) {
        a(), r(o);
      } }), false).processEvent;
      n && (e.processEvent = n), i = true;
    } catch (a) {
      Ge.error(ga + s.id, a), r(false);
    }
    if (i && e.loaded) try {
      t();
    } catch (a) {
      Ge.error("Error while processing buffered events PostHog app with config id " + s.id, a), e.errored = true;
    }
  }
  bc() {
    var s = this.siteAppLoaders || [];
    for (var e of s) this.apps[e.id] = { id: e.id, loaded: false, errored: false, processedBuffer: false };
    for (var t of s) this.setupSiteApp(t);
  }
  _c(s) {
    var e = this;
    if (Object.keys(this.apps).length !== 0) {
      var t = this.globalsForEvent(s), i = function(n) {
        try {
          e.yc(() => n.processEvent == null ? void 0 : n.processEvent(t));
        } catch (a) {
          Ge.error("Error while processing event " + s.event + " for site app " + n.id, a);
        }
      };
      for (var r of Object.values(this.apps)) i(r);
    }
  }
  onRemoteConfig(s) {
    var e, t, i, r = this;
    if ((e = this.siteAppLoaders) != null && e.length) return this.isEnabled ? (this.bc(), void this._instance.on("eventCaptured", (l) => this._c(l))) : void Ge.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
    if ((t = this.vc) == null || t.call(this), s.ok) {
      var n = s.config;
      if ((i = n.siteApps) != null && i.length) if (this.isEnabled) {
        var a = function() {
          var l, u = o.id, h = o.url;
          T["__$$ph_site_app_" + u] = r._instance, (l = T.__PosthogExtensions__) == null || l.loadSiteApp == null || l.loadSiteApp(r._instance, h, (c) => {
            if (c) return Ge.error(ga + u, c);
          });
        };
        for (var o of n.siteApps) a();
      } else Ge.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
    }
  }
} }, nc = { tracingHeaders: class {
  constructor(s) {
    this.wc = void 0, this.kc = void 0, this.Sc = void 0, this.$v = () => {
      var e, t, i = this.xc();
      i ? (b(this.wc) && (this.wc = (e = T.__PosthogExtensions__) == null || (e = e.tracingHeadersPatchFns) == null ? void 0 : e._patchXHR(i, () => this._instance.get_distinct_id(), this._instance.sessionManager)), b(this.kc) && (this.kc = (t = T.__PosthogExtensions__) == null || (t = t.tracingHeadersPatchFns) == null ? void 0 : t._patchFetch(i, () => this._instance.get_distinct_id(), this._instance.sessionManager))) : this.zv();
    }, this._instance = s;
  }
  initialize() {
    this.startIfEnabledOrStop();
  }
  Ks(s) {
    var e, t;
    (e = T.__PosthogExtensions__) != null && e.tracingHeadersPatchFns ? s() : (t = T.__PosthogExtensions__) == null || t.loadExternalDependency == null || t.loadExternalDependency(this._instance, "tracing-headers", (i) => {
      if (i) return Lh.error("failed to load script", i);
      s();
    });
  }
  Cc() {
    var s, e;
    return (s = (e = this._instance.config.tracing_headers) !== null && e !== void 0 ? e : this._instance.config.addTracingHeaders) !== null && s !== void 0 ? s : this._instance.config.__add_tracing_headers;
  }
  xc() {
    var s = this.Cc();
    return O(s) ? (O(this.Sc) ? this.Sc.splice(0, this.Sc.length, ...s) : this.Sc = [...s], s.length > 0 ? this.Sc : void 0) : (O(this.Sc) && this.Sc.splice(0), this.Sc = s || void 0, this.Sc);
  }
  zv() {
    var s, e;
    (s = this.wc) == null || s.call(this), (e = this.kc) == null || e.call(this), this.wc = void 0, this.kc = void 0;
  }
  startIfEnabledOrStop() {
    this.xc() ? this.Ks(this.$v) : this.zv();
  }
} }, ac = w({ surveys: class extends Hh {
  constructor(s) {
    var e;
    super(new Wh(s), { get projectToken() {
      return e.config.token;
    }, kv: new Uh(e = s) }), this._instance = s;
  }
  Ou(s, e) {
    var t = e.query ? Es(s, e.query) : s;
    return new Promise((i) => {
      var r;
      this._instance._send_request({ method: e.method, url: this._instance.requestRouter.endpointFor((r = e.target) !== null && r !== void 0 ? r : "api", t), data: e.body, headers: e.headers, timeout: e.timeoutMs, fireCallbackOnDrop: true, transport: e.transport, compression: e.compression, timestampMode: e.sentAt, callback: i });
    });
  }
} }, yi), oc = { toolbar: class {
  constructor(s) {
    this.instance = s;
  }
  Tc(s) {
    T.ph_toolbar_state = s;
  }
  Mc() {
    var s;
    return (s = T.ph_toolbar_state) !== null && s !== void 0 ? s : 0;
  }
  initialize() {
    return this.maybeLoadToolbar();
  }
  maybeLoadToolbar(s, e, t) {
    if (s === void 0 && (s = void 0), e === void 0 && (e = void 0), t === void 0 && (t = void 0), Fr(this.instance.config) || !m || !k) return false;
    s = s ?? m.location, t = t ?? m.history;
    try {
      if (!e) {
        try {
          m.localStorage.setItem("test", "test"), m.localStorage.removeItem("test");
        } catch {
          return false;
        }
        e = m?.localStorage;
      }
      var i, r = Kh || hi(s.hash, "__posthog") || hi(s.hash, "state"), n = r ? Tn(() => JSON.parse(atob(decodeURIComponent(r)))) || Tn(() => JSON.parse(decodeURIComponent(r))) : null;
      return n && n.action === "ph_authorize" ? ((i = n).source = "url", i && Object.keys(i).length > 0 && (n.desiredHash ? s.hash = n.desiredHash : t ? t.replaceState(t.state, "", s.pathname + s.search) : s.hash = "")) : ((i = JSON.parse(e.getItem(ma) || "{}")).source = "localstorage", delete i.userIntent), !(!i.token || this.instance.config.token !== i.token || (this.loadToolbar(i), 0));
    } catch {
      return false;
    }
  }
  Ec(s) {
    var e = T.ph_load_toolbar || T.ph_load_editor;
    !D(e) && xe(e) ? e(s, this.instance) : ya.warn("No toolbar load function found");
  }
  loadToolbar(s) {
    var e = !(k == null || !k.getElementById(Co));
    if (!m || e) return false;
    var t = this.instance.requestRouter.region === "custom" && this.instance.config.advanced_disable_toolbar_metrics, i = w({ token: this.instance.config.token }, s, { apiURL: this.instance.requestRouter.endpointFor("ui") }, t ? { instrument: false } : {});
    if (m.localStorage.setItem(ma, JSON.stringify(w({}, i, { source: void 0 }))), this.Mc() === 2) this.Ec(i);
    else if (this.Mc() === 0) {
      var r;
      this.Tc(1), (r = T.__PosthogExtensions__) == null || r.loadExternalDependency == null || r.loadExternalDependency(this.instance, "toolbar", (n) => {
        if (n) return ya.error("[Toolbar] Failed to load", n), void this.Tc(0);
        this.Tc(2), this.Ec(i);
      }), Y(m, "turbolinks:load", () => {
        this.Tc(0), this.loadToolbar(i);
      });
    }
    return true;
  }
  Ic(s) {
    return this.loadToolbar(s);
  }
  maybeLoadEditor(s, e, t) {
    return s === void 0 && (s = void 0), e === void 0 && (e = void 0), t === void 0 && (t = void 0), this.maybeLoadToolbar(s, e, t);
  }
} }, lc = w({ experiments: we }, yi), uc = { conversations: class {
  constructor(s) {
    this.Rc = void 0, this._conversationsManager = null, this.Pc = false, this.je = null, this.Ac = false, this._instance = s;
  }
  initialize() {
    this.loadIfEnabled();
  }
  onRemoteConfig(s) {
    if (!this._instance.config.disable_conversations && (this.Fc = s.ok, s.ok)) {
      var e = s.config.conversations;
      D(e) || (Se(e) ? this.Rc = e : (this.Rc = e.enabled, this.je = e), this.loadIfEnabled());
    }
  }
  reset() {
    var s;
    (s = this._conversationsManager) == null || s.reset(), this._conversationsManager = null, this.Rc = void 0, this.je = null, this.Fc = void 0, this.Ac = false;
  }
  loadIfEnabled() {
    if (!(this._conversationsManager || this.Pc || this._instance.config.disable_conversations || Fr(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut())) {
      var s = T?.__PosthogExtensions__;
      if (s && !b(this.Rc) && this.Rc) if (this.je && this.je.token) {
        this.Pc = true;
        try {
          var e = s.initConversations;
          if (e) return this.Oc(e), void (this.Pc = false);
          var t = s.loadExternalDependency;
          if (!t) return void this.Lc(Xr);
          t(this._instance, "conversations", (i) => {
            i || !s.initConversations ? this.Lc("Could not load conversations script", i) : this.Oc(s.initConversations), this.Pc = false;
          });
        } catch (i) {
          this.Lc("Error initializing conversations", i), this.Pc = false;
        }
      } else De.error("Conversations enabled but missing token in remote config.");
    }
  }
  Oc(s) {
    if (this.je) try {
      this._conversationsManager = s(this.je, this._instance), this.Ac = false, De.info("Conversations loaded successfully");
    } catch (e) {
      this.Lc("Error completing conversations initialization", e);
    }
    else De.error("Cannot complete initialization: remote config is null");
  }
  Lc(s, e) {
    De.error(s, e), this._conversationsManager = null, this.Pc = false, this.Ac = true;
  }
  show() {
    this._conversationsManager ? this._conversationsManager.show() : De.warn("Conversations not loaded yet.");
  }
  hide() {
    this._conversationsManager && this._conversationsManager.hide();
  }
  isAvailable() {
    return this.Rc === true && !le(this._conversationsManager);
  }
  getUnavailableReason() {
    return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Fr(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : this.Fc === false ? "remote_config_failed" : b(this.Rc) ? this.Fc ? "disabled_in_project" : "remote_config_pending" : this.Rc ? D(this.je) || !this.je.token ? "missing_token" : T != null && T.__PosthogExtensions__ ? this.Pc ? "initializing" : this.Ac ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project";
  }
  isVisible() {
    var s, e;
    return (s = (e = this._conversationsManager) == null ? void 0 : e.isVisible()) !== null && s !== void 0 && s;
  }
  sendMessage(s, e, t) {
    var i = this;
    return X(function* () {
      return i._conversationsManager ? i._conversationsManager.sendMessage(s, e, t) : (De.warn(mt), null);
    })();
  }
  getMessages(s, e) {
    var t = this;
    return X(function* () {
      return t._conversationsManager ? t._conversationsManager.getMessages(s, e) : (De.warn(mt), null);
    })();
  }
  markAsRead(s) {
    var e = this;
    return X(function* () {
      return e._conversationsManager ? e._conversationsManager.markAsRead(s) : (De.warn(mt), null);
    })();
  }
  getTickets(s) {
    var e = this;
    return X(function* () {
      return e._conversationsManager ? e._conversationsManager.getTickets(s) : (De.warn(mt), null);
    })();
  }
  requestRestoreLink(s) {
    var e = this;
    return X(function* () {
      return e._conversationsManager ? e._conversationsManager.requestRestoreLink(s) : (De.warn(mt), null);
    })();
  }
  restoreFromToken(s) {
    var e = this;
    return X(function* () {
      return e._conversationsManager ? e._conversationsManager.restoreFromToken(s) : (De.warn(mt), null);
    })();
  }
  restoreFromUrlToken() {
    var s = this;
    return X(function* () {
      return s._conversationsManager ? s._conversationsManager.restoreFromUrlToken() : (De.warn(mt), null);
    })();
  }
  getCurrentTicketId() {
    var s, e;
    return (s = (e = this._conversationsManager) == null ? void 0 : e.getCurrentTicketId()) !== null && s !== void 0 ? s : null;
  }
  getWidgetSessionId() {
    var s, e;
    return (s = (e = this._conversationsManager) == null ? void 0 : e.getWidgetSessionId()) !== null && s !== void 0 ? s : null;
  }
  yu() {
    var s;
    (s = this._conversationsManager) == null || s.setIdentity();
  }
  bu() {
    var s;
    (s = this._conversationsManager) == null || s.clearIdentity();
  }
} }, hc = { logs: class {
  constructor(s) {
    var e, t = this;
    this.name = "logs", this.Dc = false, this.$c = false, this.Nc = false, this.A = ee("[logs]"), this.qc = w({}, this.A, { error() {
      for (var i = arguments.length, r = new Array(i), n = 0; i > n; n++) r[n] = arguments[n];
      r.some($a) || t.A.error(...r);
    } }), this.fo = [], this.jc = [], this.vd = 0, this.Fs = false, this.Bc = [], this.Hc = [], this.zc = false, this.Uc = false, this.Wc = () => {
      var i, r;
      this.Fs || (this.vd = 0, (i = this.Vc) == null || i.onReconnect(), (r = this.Gc) == null || r.onReconnect());
    }, this._instance = s, this._instance && (e = this._instance.config.logs) != null && e.captureConsoleLogs && (this.Dc = true), m && Y(m, "online", this.Wc);
  }
  Zc(s, e, t, i) {
    var r, n = Pa((r = this._instance) == null || (r = r.config) == null ? void 0 : r.logs, t);
    return [new iu(this.Qc(s, e), n, this.qc, () => this.Jc(), (a) => a(), void 0, i), n];
  }
  Kc() {
    var s, e = (s = this._instance) == null || (s = s.config) == null ? void 0 : s.logs;
    if (!this.Vc || this.Yc !== e) {
      var t;
      (t = this.Vc) == null || t.reset(), this.Yc = e;
      var i = this.Zc(() => this.fo, (r) => {
        this.fo = r;
      });
      this.Vc = i[0], this.Xc = i[1];
    }
    return this.Vc;
  }
  tf() {
    var s, e = (s = this._instance) == null || (s = s.config) == null ? void 0 : s.logs;
    if (!this.Gc || this.ef !== e) {
      var t;
      (t = this.Gc) == null || t.reset(), this.ef = e;
      var i = this.Zc(() => this.jc, (r) => {
        this.jc = r;
      }, { serviceNameDefault: "posthog-browser-logs", consoleCapture: true }, Fa);
      this.Gc = i[0], this.if = i[1];
    }
    return this.Gc;
  }
  setup(s) {
    var e;
    if (!this.Fs) {
      this.$s = s, (e = this._instance) != null && (e = e.config) != null && (e = e.logs) != null && e.captureConsoleLogs && (this.Dc = true), (this.Dc || this.rf() && this.nf()) && this.sf();
      var t = false, i = s.onRemoteConfig((r) => {
        var n;
        t = r.ok && ((n = r.config.logs) == null ? void 0 : n.captureConsoleLogs) === true, this.onRemoteConfig(r);
      });
      this.Fs ? i.dispose() : (this.Ns = i, t || this.loadIfEnabled());
    }
  }
  dispose() {
    var s, e, t, i;
    this.Fs || (this.Fs = true, this.af(), (s = this.Ns) == null || s.dispose(), this.Ns = void 0, this.$s = void 0, this.Nc = false, m?.removeEventListener("online", this.Wc), (e = this.lf) == null || e.call(this), this.lf = void 0, (t = this.Vc) == null || t.reset(), (i = this.Gc) == null || i.reset());
  }
  onRemoteConfig(s) {
    var e, t;
    if (!this.Fs) {
      var i = s.ok ? (e = s.config.logs) == null ? void 0 : e.captureConsoleLogs : void 0;
      D(i) ? this.uf() : ((t = this._instance) == null || (t = t.persistence) == null || t.register({ [_r]: !!i }), i ? (this.Dc = true, this.$c || this.sf(), this.loadIfEnabled()) : this.uf());
    }
  }
  reset() {
    var s, e, t, i;
    this.af(), (s = this.Vc) == null || s.clearQueue(), this.fo = [], (e = this.Vc) == null || e.reset(), (t = this.Gc) == null || t.clearQueue(), this.jc = [], (i = this.Gc) == null || i.reset(), this.vd = 0;
  }
  captureLog(s) {
    this.Fs || this.Kc().captureLog(s);
  }
  captureConsoleLog(s) {
    this.Fs || this.tf().captureLog(s);
  }
  captureBufferedConsoleLog(s, e, t) {
    this.Fs || this.tf().captureLog(s, { context: e, occurredAtMs: t });
  }
  nf() {
    var s;
    return !((s = this._instance) == null || (s = s.persistence) == null || (s = s.props) == null || !s[_r]);
  }
  rf() {
    var s, e;
    return (s = this._instance) == null || s.ho == null || !s.ho() || !((e = T._POSTHOG_REMOTE_CONFIG) == null || (e = e[this._instance.config.token]) == null || !e.config);
  }
  wu() {
    var s;
    this.af(), (s = this.Gc) == null || s.clearQueue(), this.jc = [];
  }
  uf() {
    this.Dc || this.af();
  }
  sf() {
    var s, e = this;
    if (!this.zc && T != null && T.console) {
      var t = Pa((s = this._instance) == null || (s = s.config) == null ? void 0 : s.logs).maxBufferSize, i = function(n) {
        var a;
        try {
          a = ((o) => {
            for (; (l = o) != null && l.__rrweb_original__; ) {
              var l;
              o = o.__rrweb_original__;
            }
            return o;
          })(T.console[n]);
        } catch {
          return 0;
        }
        if (!a) return 0;
        e.Hc.push(bl(T.console, n, (o) => {
          var l = function() {
            for (var u = arguments.length, h = new Array(u), c = 0; u > c; c++) h[c] = arguments[c];
            try {
              e.hf(n, h, t);
            } catch {
            }
            return o.apply(T.console, h);
          };
          return l.__rrweb_original__ = a, l;
        }));
      };
      for (var r of Xh) i(r);
      this.zc = true, this.df = setTimeout(() => {
        this.af();
      }, 3e4);
    }
  }
  hf(s, e, t) {
    var i;
    if (this.zc && !this.Uc && e.length !== 0) if ((i = this._instance) != null && i.is_capturing()) {
      if (t > this.Bc.length) {
        this.Uc = true;
        try {
          this.Bc.push({ level: s, args: e, occurredAtMs: Date.now(), context: this.Jc() });
        } finally {
          this.Uc = false;
        }
      }
    } else this.af();
  }
  af() {
    if (this.Bc = [], this.zc) {
      for (var s of (this.zc = false, this.df && (clearTimeout(this.df), this.df = void 0), this.Hc)) s();
      this.Hc = [];
    }
  }
  vf() {
    var s = this.Bc;
    return this.af(), s;
  }
  get logger() {
    return this.cf || (this.cf = { trace: (s, e) => this.captureLog({ body: s, level: "trace", attributes: e }), debug: (s, e) => this.captureLog({ body: s, level: "debug", attributes: e }), info: (s, e) => this.captureLog({ body: s, level: "info", attributes: e }), warn: (s, e) => this.captureLog({ body: s, level: "warn", attributes: e }), error: (s, e) => this.captureLog({ body: s, level: "error", attributes: e }), fatal: (s, e) => this.captureLog({ body: s, level: "fatal", attributes: e }) }), this.cf;
  }
  flushLogs(s) {
    s ? this.ff(s) : (this.Vc && this.Vc.flush().catch((e) => this.pf(e)), this.Gc && this.Gc.flush().catch((e) => this.pf(e)));
  }
  pf(s) {
    $a(s) || this.A.error("PostHog logs flush failed:", s);
  }
  loadIfEnabled() {
    if (!this.Fs && this.Dc && !this.$c && !this.Nc) {
      var s = T?.__PosthogExtensions__;
      if (!s) return this.A.error("PostHog Extensions not found."), void this.af();
      var e = s.loadExternalDependency;
      if (!e) return this.A.error(Xr), void this.af();
      this.Nc = true;
      try {
        e(this._instance, "logs", (t) => {
          if (this.Nc = false, !this.Fs && this.Dc) {
            var i = s.logs;
            if (t || i == null || !i.initializeLogs) this.A.error("Could not load logs script", t), this.af();
            else {
              var r, n, a = this.vf();
              this.lf = i.initializeLogs((r = this.$s) !== null && r !== void 0 ? r : this._instance), this.$c = true, a.length > 0 && (i.replayConsoleBuffer == null || i.replayConsoleBuffer((n = this.$s) !== null && n !== void 0 ? n : this._instance, a));
            }
          }
        });
      } catch (t) {
        throw this.Nc = false, t;
      }
    }
  }
  Qc(s, e) {
    var t = this._instance;
    return { get isDisabled() {
      return false;
    }, get optedOut() {
      return !t.is_capturing();
    }, getPersistedProperty: (i) => i === We.LogsQueue ? s() : void 0, setPersistedProperty(i, r) {
      var n;
      i === We.LogsQueue && e((n = r) !== null && n !== void 0 ? n : []);
    }, ss: (i) => this.ss(i), getLibraryId: () => Z.LIB_NAME, getLibraryVersion: () => Z.LIB_VERSION };
  }
  ss(s) {
    return new Promise((e) => {
      if (Vo(this.vd, 3)) e({ kind: "fatal", error: Xi(void 0, "logs endpoint is unreachable, dropping batch") });
      else {
        var t = false, i = (n) => {
          t || (t = true, clearTimeout(r), e(n));
        }, r = setTimeout(() => {
          this.A.warn("Logs request timed out before receiving a response"), i({ kind: "retry-later", error: Xi(void 0, "logs request timed out") });
        }, 9e4);
        this._instance._send_request({ method: "POST", url: this.gf(), data: s, compression: "best-available", batchKey: "logs", fireCallbackOnDrop: true, callback: (n) => {
          var a = n.statusCode;
          if (this.mf(a), a >= 200 && 300 > a) i({ kind: "ok" });
          else if (a === 413) i({ kind: "too-large" });
          else if (a !== 0 && a !== 408 && a !== 429 && 500 > a) i({ kind: "fatal", error: new Error("logs request failed with status " + a) });
          else {
            var o;
            a === 0 ? (n.error || this.A.warn("Logs request failed before receiving an HTTP response"), i({ kind: "retry-later", error: Xi(n.error, "logs request failed before receiving an HTTP response") })) : i({ kind: "retry-later", error: (o = n.error) !== null && o !== void 0 ? o : new Error("logs request failed with status " + a) });
          }
        } });
      }
    });
  }
  mf(s) {
    (s !== 0 || this._instance.__loaded) && (this.vd = zo(s, this.vd, 3, () => this.A.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")));
  }
  ff(s) {
    this.fo.length > 0 && this.yf(s, this.fo, this.Xc, Z.LIB_NAME, (e) => {
      this.fo = e;
    }), this.jc.length > 0 && this.yf(s, this.jc, this.if, Fa, (e) => {
      this.jc = e;
    });
  }
  yf(s, e, t, i, r) {
    if (e.length !== 0) {
      var n = e.map((o) => o.record);
      r([]);
      var a = vo(n, co(t, Z.LIB_NAME, Z.LIB_VERSION), i, Z.LIB_VERSION);
      this._instance._send_request({ method: "POST", url: this.gf(), data: a, compression: "best-available", batchKey: "logs", transport: s });
    }
  }
  gf() {
    return this._instance.requestRouter.endpointFor("api", "/i/v1/logs") + "?token=" + encodeURIComponent(this._instance.config.token);
  }
  Jc() {
    var s, e = {};
    if (e.distinctId = this._instance.get_distinct_id(), this._instance.sessionManager) {
      var t = this._instance.sessionManager.checkAndGetSessionAndWindowId(true), i = t.windowId, r = t.sessionStartTimestamp, n = t.lastActivityTimestamp;
      e.sessionId = t.sessionId, e.windowId = i, D(r) || (e.sessionStartTimestamp = r), D(n) || (e.lastActivityTimestamp = n);
    }
    if (T != null && (s = T.location) != null && s.href && (e.currentUrl = this._instance.config.disable_capture_url_hashes ? ct(T.location.href) : T.location.href), this._instance.featureFlags) {
      var a = this._instance.featureFlags.getFlags();
      a && a.length > 0 && (e.activeFeatureFlags = a);
    }
    return e;
  }
} }, cc = { metrics: class {
  constructor(s) {
    this.A = ee("[metrics]"), this._instance = s;
  }
  initialize() {
  }
  Kc() {
    var s, e, t = (s = this._instance) == null || (s = s.config) == null ? void 0 : s.metrics;
    return this.Vc && this.Yc === t || ((e = this.Vc) == null || e.reset(), this.Yc = t, this.Vc = new ru(this.Qc(), (function(i) {
      var r, n, a, o, l, u = i?.resourceAttributes;
      return { serviceName: (r = u?.["service.name"]) !== null && r !== void 0 ? r : i?.serviceName, serviceVersion: (n = u?.["service.version"]) !== null && n !== void 0 ? n : i?.serviceVersion, environment: (a = u?.["deployment.environment"]) !== null && a !== void 0 ? a : i?.environment, resourceAttributes: u, beforeSend: i?.beforeSend, flushIntervalMs: (o = i?.flushIntervalMs) !== null && o !== void 0 ? o : 1e4, maxSeriesPerFlush: (l = i?.maxSeriesPerFlush) !== null && l !== void 0 ? l : 1e3 };
    })(t), this.A)), this.Vc;
  }
  count(s, e, t) {
    e === void 0 && (e = 1), this.Kc().count(s, e, t);
  }
  gauge(s, e, t) {
    this.Kc().gauge(s, e, t);
  }
  histogram(s, e, t) {
    this.Kc().histogram(s, e, t);
  }
  flush(s) {
    if (!this.Vc) return Promise.resolve();
    if (s) {
      var e = this.Vc.drainWindow();
      return e && this.Ss(e, s), Promise.resolve();
    }
    return this.Vc.flush().catch((t) => this.A.error("PostHog metrics flush failed:", t));
  }
  reset() {
    var s;
    (s = this.Vc) == null || s.reset();
  }
  Qc() {
    var s = this._instance, e = this;
    return { get isDisabled() {
      return false;
    }, get optedOut() {
      return !s.is_capturing();
    }, Ss: (t) => e.Ss(t), getLibraryId: () => Z.LIB_NAME, getLibraryVersion: () => Z.LIB_VERSION };
  }
  Ss(s, e) {
    return new Promise((t) => {
      var i = false, r = (a) => {
        i || (i = true, clearTimeout(n), t(a));
      }, n = setTimeout(() => r({ kind: "retry-later", error: new Error("metrics request timed out") }), 9e4);
      this._instance._send_request(w({ method: "POST", url: this.bf(), data: s, compression: "best-available", batchKey: "metrics" }, e && { transport: e }, { fireCallbackOnDrop: true, callback(a) {
        var o = a.statusCode;
        if (o >= 200 && 300 > o) r({ kind: "ok" });
        else if (o === 413) r({ kind: "too-large" });
        else if (o !== 0 && o !== 408 && o !== 429 && 500 > o) r({ kind: "fatal", error: new Error("metrics request failed with status " + o) });
        else {
          var l;
          r({ kind: "retry-later", error: (l = a.error) !== null && l !== void 0 ? l : new Error("metrics request failed with status " + o) });
        }
      } }));
    });
  }
  bf() {
    return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token);
  }
} }, dc = w({}, yi, ec, tc, sc, ic, rc, ac, nc, oc, lc, uc, hc, cc);
Te.__defaultExtensionClasses = w({}, dc);
var vc = (function() {
  Z.SDK_DIST_CHANNEL = "npm";
  var s = _s[Mt] = new Te();
  return (function() {
    function e() {
      e.done || (e.done = true, ml = false, W(_s, function(t) {
        t._dom_loaded();
      }));
    }
    k != null && k.addEventListener ? k.readyState === "complete" ? e() : Y(k, "DOMContentLoaded", e, { capture: false }) : m && S.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
  })(), s;
})();
export { Ae as Compression, Or as DisplaySurveyType, Te as PostHog, ih as ProductTourEventName, Yn as ProductTourEventProperties, st as SurveyEventName, Bi as SurveyEventProperties, ss as SurveyEventType, qi as SurveyType, vc as default, vc as posthog };
