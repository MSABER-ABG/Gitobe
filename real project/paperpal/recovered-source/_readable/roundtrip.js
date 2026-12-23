window.__adroll || (function() {
  function h() {
    this.pxlstart = (/* @__PURE__ */ new Date()).getTime();
    this.version = "1.0";
    this.exp = 8760;
    this.eexp = 720;
    this.pv = 1e11 * this._rand();
    this.__adc = "__ar_v4";
    this._nad = 0;
    this._lce = null;
    this._loaded = this._broken = false;
    this._url = 2e3;
    this._kwl = 300;
    this._r = {};
    this.cm_urls = [];
    this._logs = [];
    this.consent_networks = { facebook: "f", linkedin: "linkedin" };
    this.pixelstart = this.session_time = 0;
    this._init_idb();
    for (var a2 = Array(4), b2 = 0; b2 < a2.length; b2++) a2[b2] = (Math.round(1e11 * this._rand()).toString(16) + Array(9).join("0")).substr(0, 8);
    this._set_global(
      "adroll_sid",
      a2.join("")
    );
    this._set_webworker_vars();
    this._has_global("adroll_adv_id") && (this.init_pixchk(), this._load_precheck_js(), this.trigger_gtm_consent_event(), this.load_pixel_assistant(), ["adroll_adv_id", "adroll_pix_id"].forEach(function(a3) {
      window.hasOwnProperty(a3) && ("string" === typeof window[a3] || window[a3] instanceof String) && (window[a3] = window[a3].replace(/[^A-Z0-9_]/g, ""));
    }));
    window.adroll = window.adroll || {};
    window.adroll.identify_email = this.identify_email.bind(this);
    a2 = "ABCDEFG".split("");
    this._has_global("adroll_adv_id") && 0 <= a2.indexOf(window.adroll_adv_id.substr(0, 1)) && this._pixel_timing(true, true, null);
  }
  ;
  h.prototype._sync_page_category = function() {
    var a2 = this;
    if (a2.is_under_experiment("pxlcat")) {
      var b2 = a2._global("__adroll_upl_category");
      if (a2._is_defined(b2) && -1 === window.navigator.userAgent.indexOf("Mobile") && "generated" !== a2._get_fpc_source()) {
        var c = window.localStorage.getItem("adroll_pxlcat") || 0, d = (/* @__PURE__ */ new Date()).getTime();
        c > d - 864e5 || window.setTimeout(function() {
          try {
            var c2 = window.document.documentElement || window.document.getElementsByTagName("html")[0], g = a2._lzstring().compressToEncodedURIComponent(a2.encode_utf8(a2._redact_pci(c2.innerHTML.replace(
              /(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>)/g,
              ""
            ))));
            if (!(1e5 < g.length)) {
              var f = a2._srv("/pxl/cat/" + a2._global("adroll_adv_id"));
              a2._xhr({ body: a2.jsonStringify({ x: b2, h: g }), headers: { "Content-Type": "application/json" }, method: "POST", url: f, withCredentials: true });
              window.localStorage.setItem("adroll_pxlcat", d);
            }
          } catch (m) {
            a2.log(m);
          }
        }, 100);
      }
    }
  };
  h.prototype._clarity_filter_events = function(a2) {
    if (!a2) return [];
    var b2 = { 0: true, 4: true, 9: true, 16: true, 23: true, 25: true };
    return a2.filter(function(a3) {
      return b2[a3[1]];
    });
  };
  h.prototype._clarity_log_event = function(a2) {
    var b2 = this._ensure_global("adroll_adv_id", ""), c = this._ensure_global("adroll_pix_id", "");
    a2 = JSON.parse(a2);
    a2.a = this._clarity_filter_events(a2.a);
    a2.p = this._clarity_filter_events(a2.p);
    a2 = JSON.stringify(a2);
    a2 = this._lzstring().compressToEncodedURIComponent(this.encode_utf8(a2));
    b2 = this._srv("/cla/" + b2 + "/" + c + "?ex=" + a2);
    "function" === typeof navigator.sendBeacon ? navigator.sendBeacon(b2) : this.imgRequest(b2);
  };
  h.prototype._clarity_init = function() {
    var a2 = this;
    if (!window.__adroll_clarity_started) if (true === window.__adroll_consent || true === (window.__adroll_consent || {}).a) window.__adroll_clarity_started = true, (function(a3, b3, e, g, f, m, q) {
      a3[e] = a3[e] || function() {
        (a3[e].q = a3[e].q || []).push(arguments);
      };
      m = b3.createElement("script");
      m.async = 1;
      m.text = '!function(clarity, _document, _window, _script, _config, _new_script, _first_script) {                     if(_window[clarity].v || _window[clarity].t) {                         return _window[clarity]("event", clarity, "dup." + _config.projectId);                     }                     _window[clarity].t = true;                     _new_script = _document.createElement(_script);                     _new_script.async = true;                     _new_script.src = "https://s.adroll.com/j/clarity.js";                     _first_script = _document.getElementsByTagName(_script)[0];                     _first_script.parentNode.insertBefore(_new_script,_first_script);                     _window[clarity]("start",_config);                     _window[clarity].q.unshift(_window[clarity].q.pop());                     _window[clarity]("set","C_IS","0");                 }("clarity", document, window, "script", {                     "projectId": "Cla" + window.__adroll._ensure_global("adroll_adv_id", ""),                     "upload": function(data) { (async function() { window.__adroll._clarity_log_event(data); })(); },                     "cookies": ["_testclkid", "_testsessid"],                     "track": true,                     "fraud": false,                     "content": false,                     "delay": 5000,                     "dob": 1598                 });';
      q = b3.getElementsByTagName(g)[0];
      q.parentNode.insertBefore(m, q);
    })(window, document, "clarity", "script");
    else {
      var b2 = window.__adroll_clarity_backoff_retry || 100, b2 = 5e3 < b2 ? b2 : 2 * b2;
      window.__adroll_clarity_backoff_retry = b2;
      window.setTimeout(function() {
        a2._clarity_init();
      }, b2);
    }
  };
  h.prototype.call_consent_check = function() {
    function a2() {
      var a3 = ["_s=" + b2.get_adroll_sid(), "_b=2"];
      "#_ar_gdpr=" === (window.location.hash || "").substr(0, 10) && a3.push("dbg=" + unescape((window.location.hash || "").substr(10)));
      window.adroll_fpconsent && a3.push("_afc=1");
      a3 = b2._srv("/consent/check/" + b2._global("adroll_adv_id") + "?" + a3.join("&"));
      b2.add_script_element(a3);
    }
    var b2 = this;
    this._is_defined(window.adroll_fpconsent) ? a2() : window.setTimeout(a2, 100);
  };
  h.prototype.call_consent_write = function(a2) {
    window.adroll_fpconsent && (a2 += "&_afc=1");
    this.add_script_element(this._srv("/consent/write?" + a2));
  };
  h.prototype._consent_cookie = function(a2) {
    if (a2) {
      var b2 = this._get_etld();
      b2 && this.set("__adroll_consent", a2, -86400);
      this.set("__adroll_consent", a2, 8760, b2);
      return a2;
    }
    return this.get("__adroll_consent");
  };
  h.prototype.load_consent_banner = function() {
    window.document.getElementById("__adroll_consent_banner_el") || this.add_script_element("s.adroll.com/j/consent_tcfv2.js", { id: "__adroll_consent_banner_el" });
  };
  h.prototype.get_consent_params = function() {
    return this.get("__adroll_consent_params");
  };
  h.prototype.set_consent_params = function(a2) {
    this.set("__adroll_consent_params", a2);
  };
  h.prototype.clear_consent_params = function() {
    this.del("__adroll_consent_params");
  };
  h.prototype.handle_null_consent = function(a2) {
    a2 || (a2 = this.get_consent_params()) && this.call_consent_write(a2);
  };
  h.prototype.save_first_party_consent = function(a2) {
    var b2 = (a2 || {}).euconsent;
    if ((a2 = (a2 || {}).arconsent) || b2) this._consent_cookie(a2), window.localStorage.setItem("__adroll_consent_data", this.jsonStringify({ arconsent: a2, euconsent: b2 }));
  };
  h.prototype.get_first_party_consent = function() {
    if (this._has_global("__adroll_consent_data")) return this._global("__adroll_consent_data");
    var a2 = null;
    try {
      if (window.localStorage) {
        var b2 = window.localStorage.getItem("__adroll_consent_data");
        b2 && (a2 = this.jsonParse(b2));
      }
    } catch (c) {
    }
    if (b2 = this._consent_cookie()) a2 = a2 || {}, a2.arconsent = b2;
    this._set_global("__adroll_consent_data", a2);
    return a2;
  };
  h.prototype.trigger_gtm_consent_event = function(a2) {
    function b2(a3, b3, c2) {
      b3 = isNaN(Number(b3)) ? "c:" + b3 : "tcf:" + b3;
      true !== c2 && false !== c2 && (c2 = "unknown");
      a3[c2][b3] = 1;
    }
    function c(a3) {
      return "," + p.object_keys(a3).join(",") + ",";
    }
    if (!window.dataLayer || "function" === typeof window.dataLayer.push) if (window.dataLayer = window.dataLayer || [], a2) {
      var d = this._global("__adroll_consent"), e = this._global("__adroll_consent_data") || {}, g = e.eucookie || {}, f = g.max_vendor_id || e.max_vendor_id || 0, m = e.networks || [], q = g.purposes_allowed || 0, k = {
        "true": {},
        "false": {},
        unknown: {}
      }, l = { "true": {}, "false": {}, unknown: {} }, n = { "true": {}, "false": {} }, p = this, r;
      if ("boolean" === typeof d) {
        for (r = 0; r < m.length; r++) b2(k, m[r], d);
        for (r = 1; r < f; r++) b2(k, r, d), b2(l, r, d);
        for (r = 1; 25 > r; r++) n[d][r] = 1;
      } else {
        for (r in d) d.hasOwnProperty(r) && b2(k, r, d[r]);
        for (r = 1; r <= f; r++) b2(l, r, (g.vendor_consent || {})[r]);
        for (r = 0; 24 > r; r++) n[!!(q & 1 << r)][r + 1] = 1;
      }
      window.dataLayer.push({
        event: a2,
        nextrollVendorsConsent: c(k["true"]),
        nextrollVendorsConsentUnknown: c(k.unknown),
        nextrollVendorsConsentDenied: c(k["false"]),
        nextrollVendorsRawConsent: c(l["true"]),
        nextrollVendorsRawConsentUnknown: c(l.unknown),
        nextrollVendorsRawConsentDenied: c(l["false"]),
        nextrollPurposesConsent: c(n["true"]),
        nextrollPurposesConsentUnknown: null,
        nextrollPurposesConsentDenied: c(n["false"]),
        nextrollgdpr: this._global("__adroll_consent_is_gdpr"),
        nextrolliab: e.euconsent
      });
    } else window.dataLayer.push({ event: "nextroll-ready" });
  };
  h.prototype._install_tcf_proxy = function() {
    if (this.cmpFrame || window.__tcfapi) return true;
    for (var a2 = window, b2 = this; a2; ) {
      try {
        if (a2.frames.__tcfapiLocator) {
          this.cmpFrame = a2;
          break;
        }
      } catch (c) {
      }
      if (a2 === window.top) break;
      a2 = a2.parent;
    }
    if (!this.cmpFrame) return false;
    this.cmpCallbacks = {};
    window.__tcfapi = function(a3, d, e, g) {
      if (!b2.cmpFrame) throw Error("No CMP found");
      var f = Math.random() + "";
      b2.cmpCallbacks[f] = e;
      b2.cmpFrame.postMessage(b2.jsonStringify({ command: a3, version: d, callId: f, parameter: g }), "*");
    };
    window.addEventListener(
      "message",
      function(a3) {
        var d = {};
        try {
          d = "string" === typeof a3.data ? b2.jsonParse(a3.data) : a3.data;
        } catch (e) {
        }
        if ((d = (d || {}).__tcfapiReturn) && "function" === typeof b2.cmpCallbacks[d.callId]) b2.cmpCallbacks[d.callId](d.returnValue, d.success);
      }
    );
    return true;
  };
  h.prototype._is_house_advertisable = function(a2) {
    return 0 <= ["5L5IV3X4ZNCUZFMLN5KKOD", "VMYZUWPHFRH37EAOEU2EQS", "3QOM4TKN4RD7TO3HCPYRKV"].indexOf(a2);
  };
  h.prototype._show_optout_banner = function() {
    var a2 = this._global("adroll_adv_id");
    if (!this._is_house_advertisable(a2)) return false;
    var b2 = this._global("__adroll_consent"), c = this._global("__adroll_consent_is_gdpr"), a2 = this._global("__adroll_consent_data") || {};
    if (false === b2 || false === (b2 || {}).a || c) return false;
    b2 = (a2 || {}).ipgeo || {};
    if (!{ "California,US": 1, "Connecticut,US": 1, "Florida,US": 1, "Illinois,US": 1, "Maryland,US": 1, "Massachusetts,US": 1, "Washington,US": 1 }[[b2.region_name, b2.country_code].join()] || a2.post_optout_banner) return false;
    a2.post_optout_banner = true;
    this._set_global("__adroll_consent_data", a2);
    window.document.getElementById("__adroll_opbanner_el") || this.add_script_element("s.adroll.com/j/optout_banner.js", { id: "__adroll_opbanner_el" });
    return true;
  };
  h.prototype._wait_shopify_consent = function(a2, b2, c, d, e, g) {
    var f = this, m = g || {}, q = false;
    if ("object" !== typeof window.Shopify || !c || true !== a2 || "custom" !== (m.banner || "").substr(0, 6)) return false;
    g = window.document.querySelectorAll("script");
    for (var k = false, l = 0; l < g.length; l++) if (-1 !== g[l].src.indexOf("shopify_rolling_bootstrap")) {
      k = true;
      break;
    }
    if (!k) return this._log_pex_event("wait_shopify_consent", "not-integration"), false;
    if (window.__tcfapi || this._install_tcf_proxy()) return m.banner = "shopify_tcf", this._log_pex_event(
      "wait_shopify_consent",
      "wait-consent"
    ), window.__tcfapi("addEventListener", 2, function(g2) {
      g2 = g2 || {};
      "loaded" !== g2.cmpStatus && "useractioncomplete" !== g2.cmpStatus || !((g2.vendor || {}).consents || {})[130] || q || (f._log_pex_event("wait_shopify_consent", "consent-allow"), q = true, f.set_consent(a2, b2, c, d, e, m));
    }), true;
    this._log_pex_event("wait_shopify_consent", "not-tcf22");
    return false;
  };
  h.prototype.set_consent = function(a2, b2, c, d, e, g) {
    if (0 === arguments.length) {
      if (!this._has_global("__adroll_consent")) return;
      a2 = this._global("__adroll_consent");
      c = this._global("__adroll_consent_is_gdpr");
      g = this._global("__adroll_consent_data");
    }
    if (!this._wait_shopify_consent(a2, b2, c, d, e, g)) {
      var f = this._global("adroll_adv_id");
      "CA" === d && this._is_house_advertisable(f) && (c = true, true === a2 && "" === ((g || {}).arconsent || "") && (a2 = null));
      f = "nextroll-consent";
      this._has_global("__adroll_consent") && (f = "nextroll-consent-modified");
      this._set_global("__adroll_consent", a2);
      this._set_global("__adroll_consent_is_gdpr", c);
      this._set_global("__adroll_consent_data", g || {});
      d && this._set_global("__adroll_consent_user_country", d);
      e && this._set_global("__adroll_consent_adv_country", e);
      if (g) {
        var m = g.gppconsent || this.gpp_from_tcfstr(g.euconsent);
        m && (m = this.gpp_decode_string(m), this._set_global("__adroll_consent_gpp", m));
      }
      c && ("adroll" === (g || {}).banner || b2) && this.load_consent_banner();
      if (this._install_cmp) this._install_cmp();
      else {
        var q = this;
        window.setTimeout(function() {
          q._install_cmp && q._install_cmp();
        }, 1e3);
      }
      this._show_optout_banner() || (null === a2 ? this.handle_null_consent(b2) : (this.save_first_party_consent(g), b2 || this.clear_consent_params(), this._trigger_consent_event && this._trigger_consent_event(), false !== a2 && false !== (a2 || {}).a && (this._sync_fpid(), this._set_webworker_vars(), this.trigger_gtm_consent_event(f), this._log_multiple_ids(), this._sync_page_category(), this._log_long_session(), this._log_consent_test(c, d, e, g), this.call_next_tpc())));
    }
  };
  h.prototype.ipgeo = function() {
    return (this._global("__adroll_consent_data") || {}).ipgeo || {};
  };
  h.prototype.check_ipgeo = function(a2) {
    var b2 = this.ipgeo();
    if (!a2) return false;
    if (a2 instanceof Array) switch (a2.length) {
      case 2:
        return a2[0] === b2.country_code && (a2[1] === b2.region_name || "" === a2[1]);
      case 1:
        return a2[0] === b2.country_code;
      default:
        return false;
    }
    return (a2 || {}).country_code === b2.country_code && ((a2 || {}).region_name === b2.region_name || "" === ((a2 || {}).region_name || ""));
  };
  h.prototype.check_snippet_allowed = function(a2, b2, c) {
    return (a2 || []).length !== (a2 || []).filter(this.consent_allowed.bind(this)).length || 0 < (b2 || []).length && (a2 = b2.map(function(a3) {
      return a3.split("|");
    }), 0 === a2.filter(this.check_ipgeo.bind(this)).length) || 0 < (c || []).length && (a2 = c.map(function(a3) {
      return a3.split("|");
    }), 0 < a2.filter(this.check_ipgeo.bind(this)).length) ? false : true;
  };
  h.prototype._load_precheck_js = function() {
    this.add_script_element("https://s.adroll.com/j/pre/" + window.adroll_adv_id + "/" + window.adroll_pix_id + "/fpconsent.js");
    this.add_script_element("https://s.adroll.com/j/pre/" + window.adroll_adv_id + "/" + window.adroll_pix_id + "/index.js");
  };
  h.prototype._get_etld = function() {
    return (this._global("__adroll_consent_data") || {}).etld;
  };
  h.prototype.cookieEnabled = function(a2) {
    if (this._global("adroll_ext_network") || this._global("adroll_optout") || this._broken) return false;
    if (2 <= this._nad || a2) return this._lce;
    this.set("_te_", "1");
    return "1" === this.get("_te_") ? (this.del("_te_"), 0 < this._nad && !this.get(this.__adc) ? this._lce = false : this._lce = true) : this._lce = false;
  };
  h.prototype.get = function(a2) {
    var b2 = window.document.cookie;
    if (null === b2) return this._broken = true, null;
    var c;
    0 > b2.indexOf(a2 + "=") ? b2 = null : (a2 = b2.indexOf(a2 + "=") + a2.length + 1, c = b2.indexOf(";", a2), -1 === c && (c = b2.length), b2 = b2.substring(a2, c), b2 = "" === b2 ? null : window.unescape(b2));
    return b2;
  };
  h.prototype.set = function(a2, b2, c, d) {
    var e;
    c && "number" === typeof c ? (e = /* @__PURE__ */ new Date(), e.setTime(e.getTime() + 36e5 * c), c = e.toGMTString(), c = "; expires=" + c) : c = "";
    d = "; domain=" + (d || window.location.hostname);
    b2 = window.escape(b2);
    window.document.cookie = a2 + "=" + b2 + c + "; path=/" + d + "; samesite=lax";
  };
  h.prototype.del = function(a2) {
    this.set(a2, "", -8760);
  };
  h.prototype.check_cookie = function(a2, b2) {
    if (this._global("adroll_ext_network") || this._global("adroll_optout")) return "";
    for (var c = a2.split("|"), d = c.length - 1; 0 <= d; d--) if (c[d]) {
      var e = c[d].split(":");
      b2 === e[0] && (e[2] = "" + (parseInt(e[2]) + 1), c[d] = e.join(":"));
    }
    return c.join("|");
  };
  h.prototype.handle = function(a2) {
    var b2 = this.get(this.__adc) || "";
    -1 !== b2.indexOf(a2) ? this.set(this.__adc, this.check_cookie(b2, a2), this.exp) : (a2 = [b2, [a2, this.get_date(this.eexp), "1"].join(":")].join("|"), this.set(this.__adc, a2, this.exp));
  };
  h.prototype.expire_old = function() {
    if (!this._global("adroll_ext_network") && !this._global("adroll_optout")) {
      for (var a2 = this.get_date(false), b2 = this.get(this.__adc), b2 = b2 ? b2.split("|") : [""], c = [], d = b2.length - 1; 0 <= d; d--) b2[d] && b2[d].split(":")[1] > a2 && c.push(b2[d]);
      this.set(this.__adc, c.join("|"), this.exp);
    }
  };
  h.prototype.get_date = function(a2) {
    var b2 = /* @__PURE__ */ new Date();
    a2 && b2.setTime(b2.getTime() + 36e5 * a2);
    a2 = "" + b2.getUTCFullYear();
    var c = b2.getUTCMonth(), c = 10 <= c ? c : "0" + c, b2 = b2.getUTCDate();
    return [a2, c, 10 <= b2 ? b2 : "0" + b2].join("");
  };
  h.prototype.consent_allowed = function(a2) {
    var b2 = this._global("__adroll_consent");
    return b2 ? "object" === typeof b2 ? b2[a2] : b2 : false;
  };
  h.prototype.generate_link = function() {
    return "";
  };
  h.prototype.view = function(a2) {
    var b2 = new window.Image();
    b2.src = this._srv("/view/" + a2);
    b2.setAttribute("width", "1");
    b2.setAttribute("height", "1");
    b2.setAttribute("border", "0");
    b2.setAttribute("alt", "");
    this._head().appendChild(b2);
  };
  h.prototype.set_cookie = function() {
  };
  h.prototype.reset = function() {
    this._set_global("adroll_c_id", null);
    this._set_global("adroll_url_macro", "");
    this._set_global("adroll_c_macro", "");
    this._set_global("adroll_cpm_macro", "");
    this._set_global("adroll_ext_network", null);
    this._set_global("adroll_subnetwork", null);
    this._set_global("adroll_ad_payload", null);
    this._set_global("adroll_win_notif", null);
  };
  h.prototype.set_pixel_cookie = function(a2, b2, c) {
    this._global("adroll_optout") || (this.handle(a2), this.handle(b2), this.handle(c), this.pixel_loaded());
  };
  h.prototype.add_pixel_load_callback = function(a2) {
    this._loaded ? a2() : this._ensure_global("adroll_callbacks", []).push(a2);
  };
  h.prototype.pixel_loaded = function() {
    this._loaded = true;
    for (var a2 = this._ensure_global("adroll_callbacks", []), b2 = 0; b2 < a2.length; b2++) a2[b2].called || (a2[b2](), a2[b2].called = true);
  };
  h.prototype.addLoadEvent = function(a2) {
    if (this._has_global("__adroll_loaded") && this._global("__adroll_loaded") || this._has_global("_adroll_ie") && this._global("_adroll_ie") || /msie/i.test(window.navigator.userAgent)) return a2();
    if (/WebKit/i.test(window.navigator.userAgent)) {
      var b2 = window.setInterval(function() {
        /loaded|complete/.test(window.document.readyState) && window.clearInterval(b2);
        a2();
      }, 10);
      return null;
    }
    var c = window.onload;
    window.onload = function() {
      a2();
      c && c();
    };
  };
  h.prototype._head = function() {
    return (window.document.getElementsByTagName("head") || [null])[0] || (window.document.getElementsByTagName("body") || [null])[0] || window.document.getElementsByTagName("script")[0].parentNode;
  };
  h.prototype._body = function() {
    return window.document.body || (window.document.getElementsByTagName("body") || [null])[0];
  };
  h.prototype.listenToEvent = function(a2, b2, c) {
    a2.addEventListener ? a2.addEventListener(b2, this.wrapException(c), false) : a2.attachEvent("on" + b2, this.wrapException(c));
  };
  h.prototype.listenToEventOnce = function(a2, b2, c, d) {
    d = "listener_" + ("object" === typeof a2 && null !== a2 ? a2.forms && 0 < a2.forms.length && (a2.forms[0].id || a2.forms[0].className) || a2.id || a2.constructor.name || Object.keys(a2).join("_").toString() : String(a2)) + "_" + b2 + "_" + d;
    var e = this._ensure_global("adroll_f_obs", {});
    e[d] || (e[d] = c, this._set_global("adroll_f_obs", e), a2.addEventListener ? a2.addEventListener(b2, this.wrapException(c), false) : a2.attachEvent("on" + b2, this.wrapException(c)));
  };
  h.prototype.matchesSelector = function(a2, b2) {
    var c = a2.matches || a2.webkitMatchesSelector || a2.mozMatchesSelector || a2.msMatchesSelector || a2.oMatchesSelector;
    return c && c.call(a2, b2);
  };
  h.prototype.runCookieMatch = function() {
    var a2 = this.cm_urls.length;
    if (!(0 >= a2)) for (var b2 = 0; b2 <= a2; b2++) this.popAndSend();
  };
  h.prototype.popAndSend = function() {
    if (!(0 >= this.cm_urls.length)) {
      var a2 = this.cm_urls.shift(), b2 = new Image();
      b2.src = a2;
      b2.setAttribute("alt", "");
    }
  };
  h.prototype.add_param_to_url = function(a2, b2) {
    var c = a2.indexOf("?"), d = "", e = "";
    -1 !== c ? (d = a2.slice(0, c + 1), e = "&" + a2.slice(c + 1)) : (c = a2.indexOf("#", -1 === c ? 0 : c), -1 === c ? d = a2 + "?" : (d = a2.slice(0, c) + "?", e = a2.slice(c)));
    return d + b2 + e;
  };
  h.prototype._init_idb = function() {
    function a2() {
      return b2._adroll_idb.transaction("adroll", "readwrite").objectStore("adroll");
    }
    var b2 = this, c = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
    if (c && !this._adroll_idb) {
      this._adroll_idb = true;
      var d;
      try {
        d = c.open("adroll", 1);
      } catch (e) {
        b2.log("Error opening indexedDB: " + e);
        b2._adroll_idb = null;
        return;
      }
      d.onupgradeneeded = function() {
        b2._adroll_idb = d.result;
        b2._adroll_idb.createObjectStore("adroll", { keyPath: "id" });
        b2._adroll_idb.getStore = a2;
      };
      d.onsuccess = function() {
        b2._adroll_idb = d.result;
        b2._adroll_idb.getStore = a2;
      };
      d.onblocked = function() {
        b2._adroll_idb = null;
      };
    }
  };
  h.prototype._get_idb_row = function(a2, b2, c) {
    var d = this;
    if (this._adroll_idb) if (true === this._adroll_idb) 5 > c ? window.setTimeout(this._get_idb_row.call(this, a2, b2, (c || 1) + 1), 100) : b2 && b2.call(d, null);
    else {
      var e = b2, g = window.setTimeout(function() {
        e && e.call(d, null);
      }, 1e3);
      this._adroll_idb.getStore().get(a2).onsuccess = function() {
        e = null;
        window.clearTimeout(g);
        b2 && b2.call(d, this.result);
      };
    }
    else b2.call(this, null);
  };
  h.prototype._set_idb_row = function(a2, b2, c) {
    if ("object" !== typeof b2) throw Error("Row must be object");
    this._adroll_idb && (true === this._adroll_idb ? 5 > c && window.setTimeout(this._set_idb_row.call(this, a2, b2, (c || 1) + 1), 100) : (b2.id = a2, this._adroll_idb.getStore().put(b2)));
  };
  h.prototype.closest = function(a2, b2) {
    if (a2.closest) return a2.closest(b2);
    if (!b2) return null;
    for (var c = a2; null !== c; c = c.parentNode) {
      var d = c.matches || c.webkitMatchesSelector || c.mozMatchesSelector || c.msMatchesSelector || c.oMatchesSelector;
      if (d && d.call(c, b2)) return c;
    }
    return null;
  };
  h.prototype.is_under_experiment = function(a2) {
    return window.adroll_exp_list && 0 <= window.adroll_exp_list.indexOf(a2);
  };
  h.prototype.is_experiment_js_loaded = function() {
    return !!window.adroll_exp_list;
  };
  h.prototype.is_test_advertisable = function() {
    return "ADV_EID" === this._global("adroll_adv_id");
  };
  h.prototype.if_under_experiment_js = function(a2, b2, c, d) {
    var e = this;
    this.on_experiment_loaded(function() {
      e.is_under_experiment(a2) ? "function" === typeof b2 && b2.call(e) : "function" === typeof c && c.call(e);
    }, d);
  };
  h.prototype.on_experiment_loaded = function(a2, b2) {
    function c() {
      if (e.is_experiment_js_loaded() || e.is_test_advertisable()) d = true;
      d ? a2.call(e) : window.setTimeout(c, 10);
    }
    var d = false, e = this;
    window.setTimeout(function() {
      d = true;
    }, b2 || 500);
    c();
  };
  h.prototype.external_data_to_qs = function(a2) {
    var b2 = [], c = this.get_external_data();
    if (!c) return null;
    for (var d in c) c.hasOwnProperty(d) && this._is_defined(c[d]) && null !== c[d] && b2.push(this.normalize_var(window.escape("" + d) + "=" + window.escape("" + c[d]), false));
    b2 = b2.join("&");
    a2 && (b2 = window.escape(b2));
    return "adroll_external_data=" + b2;
  };
  h.prototype.replace_external_data = function(a2) {
    var b2 = this.get_external_data(), c = this.get_conversion_value(), d = null, e;
    if (b2) for (e in b2) b2.hasOwnProperty(e) && (d = new RegExp("\\[" + e + "\\]", "gi"), a2 = a2.replace(d, b2[e]), d = new RegExp("\\[" + e + "_ESC\\]", "gi"), a2 = a2.replace(d, window.escape(b2[e])));
    if (c) for (e in c) c.hasOwnProperty(e) && (d = new RegExp("\\[" + e + "\\]", "gi"), a2 = a2.replace(d, c[e]), d = new RegExp("\\[" + e + "_ESC\\]", "gi"), a2 = a2.replace(d, window.escape(c[e])));
    return a2;
  };
  h.prototype.get_external_data = function() {
    if (this._has_global("adroll_custom_data")) {
      var a2 = this._global("adroll_custom_data"), b2 = {}, c;
      for (c in a2) a2.hasOwnProperty(c) && "undefined" !== a2[c] && (b2[c.toLowerCase()] = a2[c]);
      return b2;
    }
    return null;
  };
  h.prototype.get_conversion_value = function() {
    var a2 = this._ensure_global("adroll_currency", null), b2 = this._ensure_global("adroll_conversion_value", null), c = this._ensure_global("adroll_conversion_value_in_dollars", null);
    return b2 ? { conv_value: "" + b2, currency: a2 } : c ? { conv_value: "" + parseInt(100 * c), currency: "USC" } : null;
  };
  h.prototype.fibonacci = function() {
    return [
      1,
      1,
      2,
      3,
      5,
      8,
      13,
      21,
      34,
      55,
      89,
      144,
      233,
      377,
      610,
      987,
      1597,
      2584,
      4181,
      6765,
      10946,
      17711,
      28657,
      46368,
      75025,
      121393,
      196418,
      317811,
      514229,
      832040,
      1346269,
      2178309,
      3524578,
      5702887,
      9227465,
      14930352,
      24157817,
      39088169,
      63245986,
      102334155,
      165580141,
      267914296,
      433494437,
      701408733,
      1134903170,
      1836311903,
      2971215073,
      4807526976,
      7778742049,
      12586269025,
      20365011074,
      32951280099,
      53316291173,
      86267571272,
      139583862445,
      225851433717,
      365435296162,
      591286729879,
      956722026041,
      1548008755920,
      2504730781961,
      4052739537881,
      6557470319842,
      10610209857723,
      17167680177565,
      27777890035288,
      44945570212853,
      72723460248141,
      117669030460994,
      190392490709135,
      308061521170129,
      498454011879264,
      806515533049393,
      1304969544928657,
      2111485077978050,
      3416454622906707,
      5527939700884757,
      8944394323791464
    ];
  };
  h.prototype.tofib = function(a2) {
    var b2 = this.fibonacci();
    if (1 > a2) throw Error("Must be num >= 1");
    for (var c = 1; b2[c] <= a2; ) c += 1;
    --c;
    for (var d = "1"; 0 < c; ) b2[c] > a2 ? d = "0" + d : (d = "1" + d, a2 -= b2[c]), --c;
    return d;
  };
  h.prototype.fromfib = function(a2) {
    for (var b2 = this.fibonacci(), c = 1, d = 0, e, g, f = a2.split(""); 0 < f.length; ) {
      e = f.shift();
      if ("1" === e) {
        if ("1" === g) return d;
        d += b2[c];
        c += 1;
      } else if ("0" === e) c += 1;
      else throw Error("Invalid char in bstr " + a2);
      g = e;
    }
  };
  h.prototype._form_attach = function() {
    function a2(a3) {
      try {
        if (!a3) return null;
        if (a3 && a3.contentDocument) return a3.contentDocument;
        if (a3 && a3.contentWindow) return a3.contentWindow.document;
      } catch (b3) {
      }
      return null;
    }
    var b2 = this._form_els_allowed();
    if (b2) {
      var c = [], d;
      for (d in b2) b2.hasOwnProperty(d) && "submit" === b2[d].type && c.push(d);
      this._adroll_submit_sels = c.join(",");
      b2 = window.document.querySelectorAll("input,select,textarea");
      for (c = 0; c < b2.length; c++) this._form_data(b2[c]);
      b2 = this._body();
      this.listenToEventOnce(
        b2,
        "blur",
        this._form_change.bind(this),
        "_form_change"
      );
      this.listenToEventOnce(b2, "change", this._form_change.bind(this), "_form_change");
      this.listenToEventOnce(b2, "focusout", this._form_change.bind(this), "_form_change");
      this.listenToEventOnce(b2, "click", this._form_click.bind(this), "_form_click");
      this.listenToEventOnce(b2, "submit", this._form_save.bind(this), "_form_save");
      b2 = b2.getElementsByTagName("iframe");
      for (c = 0; c < b2.length; c++) (d = a2(b2[c])) && d.querySelector("form") && (this.listenToEventOnce(d, "blur", this._form_change.bind(this), "_form_change"), this.listenToEventOnce(d, "change", this._form_change.bind(this), "_form_change"), this.listenToEventOnce(d, "focusout", this._form_change.bind(this), "_form_change"), this.listenToEventOnce(d, "click", this._form_click.bind(this), "_form_click"), this.listenToEventOnce(d, "submit", this._form_save.bind(this), "_form_save"));
    }
  };
  h.prototype._form_els_allowed = function() {
    return 0 === this.object_keys(this._ensure_global("adroll_form_fields", {})).length ? null : this._global("adroll_form_fields");
  };
  h.prototype._form_el_allowed = function(a2) {
    if (!a2 || !a2.type || !this._form_els_allowed()) return a2._adroll_el_ok = false;
    if (this._is_defined(a2._adroll_el_ok)) return a2._adroll_el_ok;
    var b2 = a2.type.toLowerCase(), c = (a2.name || "").toLowerCase(), d = this._form_els_allowed(), e = ((a2.form ? this._desc_el(a2.form) : "") + " " + this._desc_el(a2)).trim();
    if ("password" === b2 || "file" === b2 || c.match(/cc_number|credit_card|card_number|cv[cv]_code/)) return a2._adroll_el_ok = false;
    if (this._is_defined(d.length)) {
      if (0 <= d.indexOf(e)) return a2._adroll_el_ok = [true];
      for (e = 0; e < d.length; e++) if (this.closest(a2, d[e])) return a2._adroll_el_ok = [true];
    } else {
      if (d[e]) return d[e + ":is(*)"] ? a2._adroll_el_ok = [d[e], d[e + ":is(*)"]] : a2._adroll_el_ok = [d[e]];
      a2._adroll_el_ok = false;
      for (e in d) d.hasOwnProperty(e) && !e.match(/:noconsent/) && (b2 = this.closest(a2, e.replace(/\s*(:not\(:is\(.*?\)\)|:is\(.*?\))/, ""))) && b2 === a2 && (a2._adroll_el_ok ? a2._adroll_el_ok.push(d[e]) : a2._adroll_el_ok = [d[e]]);
    }
    return a2._adroll_el_ok;
  };
  h.prototype._desc_el = function(a2) {
    if (!a2) return "";
    var b2 = a2.tagName.toLowerCase();
    return b2 = a2.id ? b2 + "#" + a2.id : a2.getAttribute("name") ? b2 + '[name="' + a2.getAttribute("name") + '"]' : a2.className ? b2 + "." + a2.className.replace(/ /g, ".") : b2 + ":not(:is([id],[class],[name]))";
  };
  h.prototype._find_el = function(a2, b2) {
    var c;
    b2 = b2 || window.document;
    try {
      c = b2.querySelector(a2);
    } catch (e) {
      c = null;
    }
    if (c) return c;
    try {
      c = this.matchesSelector(b2, a2) && b2;
    } catch (e) {
      c = null;
    }
    if (c) return c;
    var d = a2.match(/(\s*):is\(([^\)]*)\)/);
    d && (c = d[1] ? b2.querySelector(d[2]) : this.matchesSelector(b2, d[2]) && b2);
    return c || null;
  };
  h.prototype._form_data = function(a2) {
    var b2 = "form" === a2.tagName.toLowerCase(), c = this._desc_el(b2 ? a2 : a2.form);
    this._is_defined(this._adroll_form_data) || (this._adroll_form_data = {});
    this._is_defined(this._adroll_form_data[c]) || (this._adroll_form_data[c] = { data: {}, kind: {}, contact: {} });
    if (!b2) {
      var b2 = this._form_el_allowed(a2), d = this._desc_el(a2);
      if (!b2) return delete this._adroll_form_data[c].contact[d], null;
      for (var e = 0; e < b2.length; e++) {
        var g = b2[e];
        if (":contact" === g.type) ":is(*)" === g.sel.substr(-6) ? this._adroll_form_data[c].contact[d] = g.sel : this._find_el(g.sel, a2) ? this._adroll_form_data[c].contact[d] = g.sel : delete this._adroll_form_data[c].contact[d];
        else {
          var f = a2.value, m = g.auth || 0;
          this._is_defined(a2.options) && this._is_defined(a2.selectedIndex) ? f = (a2.options[a2.selectedIndex] || {}).value : "button" === a2.tagName.toLowerCase() && (f = f || a2.textContent);
          f ? (this._adroll_form_data[c].data[d] = { val: f, auth: m }, g.type && (this._adroll_form_data[c].kind[g.type] = { val: f, auth: m })) : (delete this._adroll_form_data[c].data[d], g.type && delete this._adroll_form_data[c].kind[g.type]);
        }
      }
    }
    a2 = { contact: this._adroll_form_data[c].contact, data: {}, kind: this._adroll_form_data[c].kind };
    a2.data[c] = this._adroll_form_data[c].data;
    return 0 === this.object_keys(a2.data[c]).length ? null : a2;
  };
  h.prototype._form_change = function(a2) {
    a2 = a2.target;
    this._form_el_allowed(a2) && this._form_data(a2);
  };
  h.prototype._form_click = function(a2) {
    a2 = a2.target;
    this.closest(a2, this._adroll_submit_sels) && (a2 = this.closest(a2, "form")) && this._form_save({ target: a2 });
  };
  h.prototype._form_save = function(a2) {
    var b2 = this._form_data(a2.target);
    b2 && b2.contact && (a2 = this.object_keys(b2.contact), 0 < a2.length ? b2.contact = a2 : delete b2.contact);
    a2 = this._redact_pci(this.jsonStringify(b2));
    b2 && !a2.match(/^{"data":{"contact":\[[^\]]*\],"[^"]+":{}},"kind":{}}$/) && (b2.kind.email && b2.kind.email.auth && this.identify_email(b2.kind.email.val), b2 = this._ensure_global("adroll_adv_id", ""), b2 = this._srv("/form/" + b2 + "?pv=" + encodeURIComponent(this.pv)), this._xhr({
      body: a2,
      headers: { "Content-Type": "application/json" },
      method: "POST",
      url: b2,
      withCredentials: true
    }));
  };
  h.prototype._redact_pci = function(a2) {
    a2 = a2.split(/([\d\-\.\ ]+)/);
    for (var b2 = 0; b2 < a2.length; b2++) this.is_luhn(a2[b2]) && (a2[b2] = " <PCI_REDACTED> ");
    return a2.join("");
  };
  h.prototype._xhr = function(a2) {
    a2 = a2 || {};
    var b2 = new XMLHttpRequest();
    b2.open(a2.method || "GET", a2.url, false !== a2.async);
    for (var c in a2.headers || {}) a2.headers.hasOwnProperty(c) && b2.setRequestHeader(c, a2.headers[c]);
    a2.onreadystatechange && (b2.onreadystatechange = a2.onreadystatechange);
    a2.withCredentials && (b2.withCredentials = a2.withCredentials);
    b2.send(a2.body || null);
  };
  h.prototype._form_tp_change = function(a2) {
    a2 = a2.target;
    this._form_el_tp_allowed(a2) && this._form_tp_data(a2);
  };
  h.prototype._get_form_tp_obj = function() {
    return this._adroll_tp_forms.map(this._get_tpform_sel);
  };
  h.prototype._form_tp_click = function(a2) {
    a2 = a2.target;
    var b2 = this.closest(a2, "form"), c = b2.querySelector("[type=submit]");
    a2 === c && b2 && this._form_tp_save({ target: b2 });
  };
  h.prototype._set_tp_auth = function(a2, b2) {
    function c(a3, b3) {
      for (var g in a3) if (a3.hasOwnProperty(g)) {
        var f = a3[g];
        "object" === typeof f && null !== f ? c(f, b3) : "auth" === g && (a3[g] = b3);
      }
    }
    return c(a2, b2);
  };
  h.prototype._form_tp_is_legitimate_interest = function(a2, b2) {
    var c = false;
    if (b2.context) {
      var d = a2.querySelector(b2.context);
      d && "undefined" !== typeof d.value && (c = (c = (c = JSON.parse(d.value)) && c.legalConsentOptions ? JSON.parse(c.legalConsentOptions) : null) && true === c.isLegitimateInterest || false);
    }
    return c;
  };
  h.prototype._form_tp_save = function(a2) {
    a2 = a2.target;
    var b2 = this._form_tp_data(a2);
    if (b2 && b2.contact) {
      var c = this.object_keys(b2.contact);
      0 < c.length ? b2.contact = c : delete b2.contact;
    }
    for (var c = this._get_form_tp_obj(), d = 0; d < c.length; d++) {
      var e = c[d];
      if ((this.matchesSelector(a2, e.form) || this.matchesSelector(a2, e.iframeForm)) && null !== b2) {
        var g = this._form_tp_provider_allowed()[e.name].has_marketing_consent_comm, f = this._form_tp_is_legitimate_interest(a2, e), m = (((b2 || {}).kind || {}).gdpr_consent || {}).val;
        true === g || "true" === g || f || m ? this._set_tp_auth(b2, 1) : delete b2.contact;
        g = this._redact_pci(this.jsonStringify(b2));
        if (!b2 || g.match(/^{"data":{"contact":\[[^\]]*\],"[^"]+":{}},"kind":{}}$/)) break;
        b2.kind.email && b2.kind.email.auth && this.identify_email(b2.kind.email.val);
        e = e.name;
        f = this._ensure_global("adroll_adv_id", "");
        e = this._srv("/form/" + f + "?pv=" + encodeURIComponent(this.pv) + "&fp=" + encodeURIComponent(e));
        this._xhr({ body: g, headers: { "Content-Type": "application/json" }, method: "POST", url: e, withCredentials: true });
      }
    }
  };
  h.prototype._form_tp_provider_allowed = function() {
    return 0 === this.object_keys(this._ensure_global("adroll_third_party_forms", {})).length ? null : this._global("adroll_third_party_forms");
  };
  h.prototype._get_tpform_sel = function(a2) {
    var b2 = { HUBSPOT: { name: "HUBSPOT", form: "form[id^=hsForm]", iframe: ".hs-form-iframe", iframeForm: "form[id^=hsForm]", context: 'input[name="hs_context"]', _field_sel: function(a3) {
      return '.hs-input[name^="' + a3 + '"]';
    }, fields: { firstname: "first_name", lastname: "last_name", email: "email", company: "organization", jobtitle: "title", phone: "phone_number", address: "address_1", city: "city", state: "state", country: "country", zip: "zip_code", "LEGAL_CONSENT.subscription": "gdpr_consent" } }, MAILCHIMP: {
      name: "MAILCHIMP",
      form: 'form[id^="mc-embedded-subscribe-form"], form[id^="mailchimp-signup-subscribe-block-"]',
      iframe: "div.mc-modal iframe",
      iframeForm: "form",
      _field_sel: function(a3) {
        return '[name^="' + a3 + '"]';
      },
      fields: { FNAME: "first_name", LNAME: "last_name", EMAIL: "email", PHONE: "phone_number", "ADDRESS[addr1]": "address_1", "ADDRESS[addr2]": "address_2", "ADDRESS[city]": "city", "ADDRESS[state]": "state", "ADDRESS[zip]": "zip_code", "ADDRESS[country]": "country", gdpr: "gdpr_consent" }
    }, MARKETO: {
      name: "MARKETO",
      form: "form[id^=mktoForm_]",
      iframe: null,
      iframeForm: null,
      _field_sel: function(a3) {
        return '[name="' + a3 + '"]';
      },
      fields: { FirstName: "first_name", LastName: "last_name", Email: "email", Company: "organization", Title: "title", Phone: "phone_number", Address: "address_1", City: "city", State: "state", Country: "country", PostalCode: "zip_code" }
    } };
    return b2.hasOwnProperty(a2) ? b2[a2] : { form: "", _field_sel: function() {
    }, fields: {} };
  };
  h.prototype._form_tp_data = function(a2, b2) {
    var c = "form" === a2.tagName.toLowerCase(), d = this._desc_tp_el(c ? a2 : a2.form);
    this._adroll_form_tp_data || (this._adroll_form_tp_data = {});
    this._adroll_form_tp_data[d] || (this._adroll_form_tp_data[d] = { data: {}, kind: {}, contact: {} });
    if (!c) {
      var e = this._form_el_tp_allowed(a2, b2), c = this._desc_tp_el(a2);
      if (e) {
        e = a2.value;
        this._is_defined(a2.options) && this._is_defined(a2.selectedIndex) ? e = (a2.options[a2.selectedIndex] || {}).value : "button" === a2.tagName.toLowerCase() ? e = e || a2.textContent : "input" === a2.tagName.toLowerCase() && "checkbox" === a2.type.toLowerCase() && (e = a2.checked ? true : false);
        for (var g = null, f = ["email"], m = this._get_form_tp_obj(), q = 0; q < m.length; q++) {
          var k = m[q];
          if ((g = this.closest(a2, k.form) || this.closest(a2, k.iframeForm)) && (this.matchesSelector(g, k.form) || this.matchesSelector(g, k.iframeForm))) {
            g = k.fields[a2.name];
            if (!g) for (var l = this.object_keys(k.fields), n = 0; n < l.length; n++) {
              var p = l[n], r = a2.name;
              if (0 === p.indexOf(r.slice(0, 24)) || 0 === p.indexOf(r.slice(0, 4))) {
                g = k.fields[l[n]];
                break;
              }
            }
            e && g ? (this._adroll_form_tp_data[d].data[c] = { val: e, auth: null }, this._adroll_form_tp_data[d].kind[g] = { val: e, auth: null }, -1 !== f.indexOf(g) && (this._adroll_form_tp_data[d].contact[c] = c)) : (-1 !== f.indexOf(g) && delete this._adroll_form_tp_data[d].contact[c], delete this._adroll_form_tp_data[d].data[c], delete this._adroll_form_tp_data[d].kind[g]);
          }
        }
      }
    }
    c = { contact: this._adroll_form_tp_data[d].contact, data: {}, kind: this._adroll_form_tp_data[d].kind };
    c.data[d] = this._adroll_form_tp_data[d].data;
    return 0 === this.object_keys(c.data[d]).length ? null : c;
  };
  h.prototype._form_tp_attach = function(a2) {
    function b2() {
      10 > a2 && window.setTimeout(function() {
        e._form_tp_attach(a2 + 1);
      }, 500);
    }
    function c() {
      var a3 = [], b3 = false, c2 = false, d2 = false, g2 = false;
      window.document.querySelector(e._get_tpform_sel("HUBSPOT").form) && (b3 = true);
      window.document.querySelector(e._get_tpform_sel("HUBSPOT").iframe) && (c2 = true);
      (b3 || c2) && a3.push("HUBSPOT");
      window.document.querySelector(e._get_tpform_sel("MAILCHIMP").iframe) && (g2 = true);
      window.document.querySelector(e._get_tpform_sel("MAILCHIMP").form) && (d2 = true);
      (d2 || g2) && a3.push("MAILCHIMP");
      window.document.querySelector(e._get_tpform_sel("MARKETO").form) && a3.push("MARKETO");
      return a3;
    }
    function d(a3) {
      try {
        if (!a3) return null;
        if (a3 && a3.contentDocument) return a3.contentDocument;
        if (a3 && a3.contentWindow) return a3.contentWindow.document;
      } catch (b3) {
      }
      return null;
    }
    var e = this;
    "undefined" === typeof a2 && (a2 = 0);
    var g = this._form_tp_provider_allowed();
    if (g) {
      var f = c();
      if (0 === f.length) b2();
      else {
        for (var m = [], q = [], k, l, n, p, r = 0; r < f.length; r++) {
          l = null;
          var u = f[r];
          if (g && g.hasOwnProperty(u)) if (k = this._get_tpform_sel(u), null !== k.iframe && null !== k.form && (l = window.document.querySelector(k.iframe), (n = d(l)) && (p = n.body ? n.body.querySelector(k.iframeForm) : null)), null === k.form || p || (p = window.document.querySelector(k.form)), null === p) {
            b2();
            continue;
          } else for (m.push(u), k = this.object_keys(k.fields).map(k._field_sel), k = p.querySelectorAll(k), n = 0; n < k.length; n++) q.push(this._desc_tp_el(k[n])), this._form_tp_data(k[n], u);
          l && null !== l && null !== p && (this.listenToEventOnce(l.contentWindow.document.body, "blur", this._form_tp_change.bind(this), "_form_tp_change"), this.listenToEventOnce(l.contentWindow.document.body, "change", this._form_tp_change.bind(this), "_form_tp_change"), this.listenToEventOnce(l.contentWindow.document.body, "focusout", this._form_tp_change.bind(this), "_form_tp_change"), this.listenToEventOnce(l.contentWindow.document.body, "click", this._form_tp_click.bind(this), "_form_tp_click"));
        }
        this._adroll_tp_forms = m;
        this._adroll_tp_fields = q.join(",");
        g = this._body();
        this.listenToEventOnce(g, "blur", this._form_tp_change.bind(this), "_form_tp_change");
        this.listenToEventOnce(
          g,
          "change",
          this._form_tp_change.bind(this),
          "_form_tp_change"
        );
        this.listenToEventOnce(g, "focusout", this._form_tp_change.bind(this), "_form_tp_change");
        this.listenToEventOnce(g, "click", this._form_tp_click.bind(this), "_form_tp_click");
      }
    } else b2();
  };
  h.prototype._form_el_tp_allowed = function(a2, b2) {
    if (!a2 || !a2.type || !this._form_tp_provider_allowed()) return a2._adroll_el_provider = b2, a2._adroll_el_ok = false;
    var c = a2.type.toLowerCase(), d = (a2.name || "").toLowerCase(), e = this._desc_tp_el(a2);
    return "password" === c || "file" === c || d.match(/cc_number|credit_card|card_number|cv[cv]_code/) ? (a2._adroll_el_provider = b2, a2._adroll_el_ok = false) : this._is_defined(this._adroll_tp_fields) && 0 <= this._adroll_tp_fields.indexOf(e) ? (a2._adroll_el_provider = b2, a2._adroll_el_ok = true) : (a2._adroll_el_provider = b2, a2._adroll_el_ok = false);
  };
  h.prototype._desc_tp_el = function(a2) {
    if (!a2) return "";
    var b2 = a2.tagName.toLowerCase();
    return b2 = a2.id ? b2 + "#" + a2.id : a2.getAttribute("name") ? b2 + '[name="' + a2.getAttribute("name") + '"]' : a2.className ? b2 + "." + a2.className.replace(/ /g, ".") : this.matchesSelector(a2, 'form[action*="list-manage.com/subscribe/form-post"]') ? b2 + ":mc-popup-form-pa" : b2 + ":not(:is([id],[class],[name]))";
  };
  h.prototype._has_global = function(a2) {
    return this._is_defined(this._global(a2));
  };
  h.prototype._global = function(a2) {
    return window[a2];
  };
  h.prototype._set_global = function(a2, b2) {
    window[a2] = b2;
  };
  h.prototype._unset_global = function(a2) {
    delete window[a2];
  };
  h.prototype._ensure_global = function(a2, b2) {
    this._has_global(a2) || this._set_global(a2, b2);
    return this._global(a2);
  };
  h.prototype.GppTypes = function() {
    function a2(a3) {
      this.size = a3;
      this.data = null;
    }
    function b2(a3, b3) {
      this.size = a3;
      this.data = b3 || 0;
    }
    function c(a3) {
      this.data = a3 || 0;
    }
    function d(a3) {
      this.size = 36;
      this.data = new Date(a3 || 0);
    }
    function e(a3) {
      this.data = true === a3;
    }
    function g(a3, b3) {
      this.size = a3;
      this.data = b3 || "";
    }
    function f(a3, b3) {
      this.size = a3;
      this.data = b3 || [];
    }
    function m(a3, b3) {
      this.size = a3;
      this.data = b3 || Array(a3);
    }
    function q(a3) {
      this.data = a3 || [];
    }
    function k(a3) {
      this.data = a3;
    }
    function l(a3, b3) {
      this.type = null;
      this.data = b3 || [];
    }
    function n(a3, b3, c2) {
      this.maxval = a3 || 0;
      this.type = b3 || false;
      this.data = c2 || [];
    }
    function p(a3, b3, c2, d2) {
      this.MaxVendorId = a3 || null;
      this.DefaultConsent = b3 || null;
      this.EncodingType = c2 || null;
      this.VendorIds = d2 || [];
    }
    function r() {
      this.PurposeId = new b2(6);
      this.RestrictionType = new b2(2);
      this.PubRestrictionEntry = new n();
    }
    function u(a3) {
      this.PubRestrictions = a3 || [];
      this.NumPubRestrictions = new b2(12, this.PubRestrictions.length);
    }
    function v() {
      this._set = false;
      this.PubPurposesConsent = new f(24);
      this.PubPurposesLITransparency = new f(24);
      this.NumCustomPurposes = new b2(6);
      this.CustomPurposesConsent = new f(0);
      this.CustomPurposesLITransparency = new f(0);
    }
    function w(a3, b3, c2) {
      this.name = a3;
      this._fields = [];
      for (var d2 in b3) b3.hasOwnProperty(d2) && (this._fields.push(d2), this[d2] = b3[d2]);
      this._subsections = [];
      for (var e2 in c2 || {}) c2.hasOwnProperty(e2) && (this._subsections[e2] = c2[e2], this[c2[e2].name] = c2[e2].data);
    }
    var t = this;
    a2.prototype.set = function(a3) {
      this.data = a3;
    };
    a2.prototype.valueOf = function() {
      return this.data instanceof Array ? this.data.concat() : this.data instanceof Date ? this.data : this.data instanceof Object ? t.extendObj({}, this.data) : "string" === typeof this.data ? "" + this.data : this.data;
    };
    b2.prototype = Object.create(a2.prototype);
    b2.prototype.toString = function() {
      return this.data || 0 === this.data ? t.inttobits(this.data, this.size) : "";
    };
    b2.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3 = parseInt(a3.substr(0, this.size), 2);
      this.set(b3);
      return a3.substr(this.size);
    };
    c.prototype = Object.create(a2.prototype);
    c.prototype.toString = function() {
      return t.tofib(this.data);
    };
    c.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3, c2 = "";
      for (b3 = 0; b3 < a3.length; b3++) if (c2 += a3[b3], 0 < b3 && "1" === a3[b3] && "1" === a3[b3 - 1]) return this.set(t.fromfib(c2)), a3.substr(b3 + 1);
      return "";
    };
    d.prototype = Object.create(a2.prototype);
    d.prototype.toString = function() {
      return this.data ? t.inttobits(Math.round(this.data.getTime() / 100), this.size) : "";
    };
    d.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3 = a3.substr(0, this.size), c2 = /* @__PURE__ */ new Date();
      c2.setTime(100 * parseInt(b3, 2));
      this.set(c2);
      return a3.substr(this.size);
    };
    e.prototype = Object.create(a2.prototype);
    e.prototype.toString = function() {
      return this.data ? "1" : "0";
    };
    e.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      this.set("1" === a3[0]);
      return a3.substr(1);
    };
    g.prototype = Object.create(a2.prototype);
    g.prototype.toString = function() {
      if (!this.data) return "";
      for (var a3 = "", b3, c2 = 0; c2 < this.data.length; c2++) b3 = Number(this.data.charCodeAt(c2) - 65), a3 += t.inttobits(b3, 6);
      return a3;
    };
    g.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      for (var b3 = a3.substr(0, 6 * this.size), c2 = "", d2, e2 = 0; e2 < b3.length; e2 += 6) d2 = parseInt(b3.substr(e2, 6), 2), c2 += String.fromCharCode(d2 + 65);
      this.set(c2);
      return a3.substr(b3.length);
    };
    f.prototype = Object.create(a2.prototype);
    f.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3;
      this.data = [];
      for (b3 = 0; b3 < this.size; b3++) "1" === a3[b3] && this.data.push(b3 + 1);
      return a3.substr(this.size);
    };
    f.prototype.toString = function() {
      var a3, b3, c2 = t.repeatstr("0", this.size).split("");
      for (a3 = 0; a3 < this.data.length; a3++) b3 = parseInt(this.data[a3]), 0 < b3 && (c2[b3 - 1] = "1");
      return c2.join("");
    };
    m.prototype = Object.create(a2.prototype);
    m.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3;
      this.size = parseInt(a3.substr(0, 16), 2);
      a3 = a3.substr(16);
      this.data = [];
      for (b3 = 0; b3 < this.size; b3++) this.data[b3] = "1" === a3[b3];
      return a3.substr(this.size);
    };
    m.prototype.toString = function() {
      var a3 = "", b3;
      for (b3 = 0; b3 < this.data.length; b3++) a3 += this.data[b3] ? "1" : "0";
      return t.inttobits(this.data.length, 16) + a3;
    };
    q.prototype = Object.create(a2.prototype);
    q.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3 = 12, c2 = parseInt(a3.substr(0, b3), 2), d2, e2, g2;
      this.data = [];
      for (g2 = 0; g2 < c2; g2++) if (d2 = "1" === a3[b3], b3 += 1, d2) for (d2 = parseInt(a3.substr(
        b3,
        16
      ), 2), b3 += 16, e2 = parseInt(a3.substr(b3, 16), 2), b3 += 16; d2 <= e2; d2++) this.data.push(d2);
      else this.data.push(parseInt(a3.substr(b3, 16), 2)), b3 += 16;
      return a3.substr(b3);
    };
    q.prototype.toString = function() {
      for (var a3 = 0, b3, c2 = "", d2 = 0, a3 = 0; a3 < this.data.length; a3++) if (d2 += 1, this.data[a3] + 1 === this.data[a3 + 1]) {
        for (b3 = 1; this.data[a3 + b3] === this.data[a3] + b3; b3++) ;
        b3 = a3 + b3 - 1;
        c2 += "1" + t.inttobits(this.data[a3], 16) + t.inttobits(this.data[b3], 16);
        a3 = b3;
      } else c2 += "0" + t.inttobits(this.data[a3], 16);
      return t.inttobits(d2, 12) + c2;
    };
    k.prototype = Object.create(a2.prototype);
    k.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3, d2, e2 = parseInt(a3.substr(0, 12), 2), g2, f2 = 0;
      a3 = a3.substr(12);
      this.data = [];
      for (d2 = 0; d2 < e2; d2++) if (b3 = "1" === a3[0], a3 = a3.substr(1), g2 = new c(), a3 = g2.fromString(a3), b3) {
        f2 += g2.valueOf();
        g2 = new c();
        a3 = g2.fromString(a3);
        g2 = g2.valueOf();
        for (b3 = 0; b3 < g2; b3++) this.data.push(f2 + b3);
        f2 += g2;
      } else f2 += g2.valueOf(), this.data.push(f2);
      return a3;
    };
    k.prototype.toString = function() {
      var a3, b3, d2 = "", e2 = 0, g2;
      for (a3 = b3 = 0; a3 < this.data.length; a3++) {
        e2 += 1;
        g2 = new c();
        g2.set(this.data[a3] - b3);
        if (this.data[a3] + 1 === this.data[a3 + 1]) {
          d2 += "1" + g2.toString();
          for (b3 = 1; this.data[a3 + b3] === this.data[a3] + b3; b3++) ;
          --b3;
          g2 = new c();
          g2.set(b3);
          d2 += g2.toString();
          a3 += b3;
        } else d2 += "0" + g2.toString();
        b3 = this.data[a3];
      }
      return t.inttobits(e2, 12) + d2;
    };
    l.prototype.set = function(a3, b3) {
      this.type = a3;
      this.data = b3;
    };
    l.prototype.toString = function() {
      var a3;
      if (this.type) return a3 = new k(this.data), "1" + a3.toString();
      a3 = new m(this.data.length);
      a3.set(this.data);
      return "0" + a3.toString();
    };
    l.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3 = "1" === a3[0], c2;
      a3 = a3.substr(1);
      c2 = b3 ? new k() : new m();
      a3 = c2.fromString(a3);
      this.set(b3, c2.valueOf());
      return a3;
    };
    n.prototype.set = function(a3, b3, c2) {
      this.maxval = a3;
      this.type = b3;
      this.data = c2;
    };
    n.prototype.toString = function() {
      var a3 = new b2(12, this.maxval).toString(), a3 = this.type ? new q() : new f(this.data.length);
      a3.set(this.data);
      a3 = a3.toString();
      return t.inttobits(this.maxval, 16) + (this.type ? "1" : "0") + a3;
    };
    n.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3;
      this.maxval = parseInt(a3.substr(0, 16), 2);
      this.type = "1" === a3[16];
      a3 = a3.substr(17);
      b3 = this.type ? new q() : new f(this.maxval);
      a3 = b3.fromString(a3);
      this.data = b3.valueOf();
      return a3;
    };
    n.prototype.valueOf = function() {
      return this.data;
    };
    p.prototype.set = function(a3, b3, c2, d2) {
      this.MaxVendorId = a3;
      this.DefaultConsent = b3;
      this.EncodingType = c2;
      this.VendorIds = d2;
    };
    p.prototype.toString = function() {
      var a3 = t.inttobits(this.MaxVendorId, 16) + (this.EncodingType ? "1" : "0");
      if (this.EncodingType) {
        var b3 = new q();
        b3.set(this.VendorIds);
        a3 += (this.DefaultConsent ? "1" : "0") + b3.toString();
      } else b3 = new f(this.MaxVendorId), b3.set(this.VendorIds), a3 += b3.toString();
      return a3;
    };
    p.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      var b3 = parseInt(a3.substr(0, 16), 2), c2 = "1" === a3.substr(16, 1);
      if (c2) {
        var d2 = "1" === a3.substr(17, 1), e2 = new q();
        a3 = e2.fromString(a3.substr(18));
        this.set(b3, d2, c2, e2.valueOf());
      } else d2 = new f(b3), a3 = d2.fromString(a3.substr(17)), this.set(b3, false, c2, d2.valueOf());
      return a3;
    };
    r.prototype.toString = function() {
      return this.PurposeId.toString() + this.RestrictionType.toString() + this.PubRestrictionEntry.toString();
    };
    r.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      a3 = this.PurposeId.fromString(a3);
      a3 = this.RestrictionType.fromString(a3);
      return a3 = this.PubRestrictionEntry.fromString(a3);
    };
    r.prototype.valueOf = function() {
      return { PurposeId: this.PurposeId.valueOf(), RestrictionType: this.RestrictionType.valueOf(), PubRestrictionEntry: this.PubRestrictionEntry.valueOf() };
    };
    u.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      a3 = this.NumPubRestrictions.fromString(a3);
      this.PubRestrictions = [];
      for (var b3 = 0; b3 < this.NumPubRestrictions.valueOf(); b3++) {
        var c2 = new r();
        a3 = c2.fromString(a3);
        this.PubRestrictions.push(c2);
      }
      return a3;
    };
    u.prototype.toString = function() {
      for (var a3 = this.NumPubRestrictions.toString(), b3 = 0; b3 < this.NumPubRestrictions.valueOf(); b3++) a3 += this.PubRestrictions[b3].toString();
      return a3;
    };
    u.prototype.valueOf = function() {
      for (var a3 = [], b3 = 0; b3 < this.NumPubRestrictions.valueOf(); b3++) a3.push(this.PubRestrictions[b3].valueOf());
      return a3;
    };
    v.prototype.toString = function() {
      return this._set ? this.PubPurposesConsent.toString() + this.PubPurposesLITransparency.toString() + this.NumCustomPurposes.toString() + this.CustomPurposesConsent.toString() + this.CustomPurposesLITransparency.toString() : "";
    };
    v.prototype.fromString = function(a3) {
      if (!a3 || !a3.length) return a3;
      this._set = true;
      a3 = this.PubPurposesConsent.fromString(a3);
      a3 = this.PubPurposesLITransparency.fromString(a3);
      a3 = this.NumCustomPurposes.fromString(a3);
      var b3 = this.NumCustomPurposes.valueOf();
      this.CustomPurposesConsent = new f(b3);
      this.CustomPurposesLITransparency = new f(b3);
      a3 = this.CustomPurposesConsent.fromString(a3);
      return a3 = this.CustomPurposesLITransparency.fromString(a3);
    };
    v.prototype.valueOf = function() {
      var a3 = null;
      0 < this.PubPurposesConsent.valueOf().length && (a3 = a3 || {}, a3.PubPurposesConsent = this.PubPurposesConsent.valueOf());
      0 < this.PubPurposesLITransparency.valueOf().length && (a3 = a3 || {}, a3.PubPurposesLITransparency = this.PubPurposesLITransparency.valueOf());
      0 < this.NumCustomPurposes.valueOf() && (a3 = a3 || {}, a3.NumCustomPurposes = this.NumCustomPurposes.valueOf(), a3.CustomPurposesConsent = this.CustomPurposesConsent.valueOf(), a3.CustomPurposesLITransparency = this.CustomPurposesLITransparency.valueOf());
      return a3;
    };
    w.prototype.toString = function() {
      for (var a3 = "", c2 = 0; c2 < this._fields.length; c2++) a3 += this[this._fields[c2]].toString();
      var c2 = [a3], d2;
      if (0 < this._subsections.length) for (var e2 in this._subsections) this._subsections.hasOwnProperty(e2) && (a3 = this[this._subsections[e2].name].valueOf()) && 0 !== a3.length && (a3 = this[this._subsections[e2].name].toString()) && (d2 = new b2(3, parseInt(e2, 10)), c2.push(d2.toString() + a3));
      return c2;
    };
    w.prototype.fromString = function(a3) {
      var c2;
      "string" === typeof a3 ? (c2 = a3, a3 = []) : c2 = (a3 || []).shift();
      if (!c2 || !c2.length) return c2;
      for (var d2 = 0; d2 < this._fields.length; d2++) c2 = this[this._fields[d2]].fromString(c2);
      for (; 0 < a3.length; ) c2 = a3.shift(), d2 = new b2(3), c2 = d2.fromString(c2), (d2 = this._subsections[d2.valueOf()]) && (c2 = this[d2.name].fromString(c2));
      return c2;
    };
    w.prototype.valueOf = function() {
      for (var a3 = {}, b3 = 0; b3 < this._fields.length; b3++) a3[this._fields[b3]] = this[this._fields[b3]].valueOf();
      for (var c2 in this._subsections) this._subsections.hasOwnProperty(c2) && (b3 = this[this._subsections[c2].name].valueOf()) && 0 !== b3.length && (a3[this._subsections[c2].name] = b3);
      this.str && (a3.str = this.str);
      return a3;
    };
    return {
      Section: w,
      Int: b2,
      Fibonacci: c,
      DateTime: d,
      Boolean: e,
      String: g,
      Bitfield: f,
      BitfieldVariable: m,
      RangeInt: q,
      RangeFibonacci: k,
      OptimizedRange: l,
      OptimizedIntRange: n,
      TcfV1Consent: p,
      TcfV2PubRestriction: r,
      TcfV2PublisherRestrictions: u,
      TcfV2PublisherPurposes: v
    };
  };
  h.prototype.GppStruct = function() {
    var a2 = this.GppTypes(), b2 = new a2.Section("SECTION_GPP_HEADER", { Type: new a2.Int(6, 3), Version: new a2.Int(6, 1), Sections: new a2.RangeFibonacci() }), c = new a2.Section("tcfeuv1", { Version: new a2.Int(6, 1), Created: new a2.DateTime(), LastUpdated: new a2.DateTime(), CmpId: new a2.Int(12), CmpVersion: new a2.Int(12), ConsentScreen: new a2.Int(6), ConsentLanguage: new a2.String(2), VendorListVersion: new a2.Int(12), PurposesAllowed: new a2.Int(24), TcfV1Consent: new a2.TcfV1Consent() }), a2 = new a2.Section("tcfeuv2", {
      Version: new a2.Int(
        6,
        2
      ),
      Created: new a2.DateTime(),
      LastUpdated: new a2.DateTime(),
      CmpId: new a2.Int(12),
      CmpVersion: new a2.Int(12),
      ConsentScreen: new a2.Int(6),
      ConsentLanguage: new a2.String(2),
      VendorListVersion: new a2.Int(12),
      TcfPolicyVersion: new a2.Int(6),
      IsServiceSpecific: new a2.Boolean(),
      UseNonStandardStacks: new a2.Boolean(),
      SpecialFeatureOptIns: new a2.Bitfield(12),
      PurposeConsent: new a2.Bitfield(24),
      PurposesLITransparency: new a2.Bitfield(24),
      PurposeOneTreatment: new a2.Boolean(),
      PublisherCC: new a2.String(2),
      VendorConsent: new a2.OptimizedIntRange(),
      VendorLegitimateInterest: new a2.OptimizedIntRange(),
      PublisherRestrictions: new a2.TcfV2PublisherRestrictions()
    }, { 1: { name: "DisclosedVendors", data: new a2.OptimizedIntRange() }, 3: { name: "PublisherPurposes", data: new a2.TcfV2PublisherPurposes() } });
    return { SECTION_DELIMITER: "~", SEG_DELIMITER: ".", ids: { tcfeuv1: 1, tcfeuv2: 2, SECTION_GPP_HEADER: 3, SECTION_GPP_SIGNAL: 4, tcfcav1: 5, uspv1: 6, usnat: 7, usca: 8, usva: 9, usco: 10, usut: 11, usct: 12 }, sections: [null, c, a2, b2] };
  };
  h.prototype.gpp_decode_string = function(a2) {
    var b2 = { str: a2, sections: {} }, c = this.GppStruct();
    a2 = a2.split(c.SECTION_DELIMITER);
    var d, e, g = [], f = this.b64tobits(a2.shift());
    d = c.sections[c.ids.SECTION_GPP_HEADER];
    d.fromString(f);
    b2.header = d.valueOf();
    for (g = [].concat(b2.header.Sections); 0 < a2.length; ) {
      d = a2.shift();
      e = d.split(c.SEG_DELIMITER);
      for (var f = [], m = 0; m < e.length; m++) f.push(this.b64tobits(e[m]));
      e = g.shift();
      if (e = c.sections[e]) e.fromString(f), e.str = d, b2.sections[e.name] = e.valueOf();
    }
    return b2;
  };
  h.prototype.gpp_encode_string = function(a2) {
    for (var b2 = [], c = this.GppStruct(), d = [], e, g, f = 0; f < a2.length; f++) {
      d.push(a2[f].Version.valueOf());
      g = [];
      e = a2[f].toString();
      for (var m = 0; m < e.length; m++) g.push(this.bitstob64(e[m], true));
      b2.push(g.join(c.SEG_DELIMITER));
    }
    a2 = c.sections[c.ids.SECTION_GPP_HEADER];
    a2.Sections.set(d);
    b2.unshift(this.bitstob64(a2.toString(), true));
    return b2.join(c.SECTION_DELIMITER);
  };
  h.prototype.gpp_from_tcfstr = function(a2) {
    if (!a2) return null;
    var b2 = { B: "DBABYA", C: "DBABMA" }[a2.charAt(0)];
    return b2 ? b2 + "~" + a2 : null;
  };
  h.prototype.set_first_party_cookie = function(a2) {
    a2 = this.get_first_party_cookie() || a2;
    var b2 = this._get_etld(), c = window.location.hostname;
    if (a2) return this._cookie_source = "got", b2 && c !== b2 && this.set("__adroll_fpc", a2, -8760, c), this.set("__adroll_fpc", a2, 8766, b2 || c), this.__adroll_fpc = a2, this._queueAndCallback("_fpc_callback", [a2]), a2;
    var d = this.md5((/* @__PURE__ */ new Date()).getTime() + Math.round(1e11 * Math.random()) + window.navigator.userAgent.toLowerCase() + window.document.referrer) + "-" + (/* @__PURE__ */ new Date()).getTime();
    this._cookie_source = "generated";
    this.set("__adroll_fpc", d, 8766, b2 || c);
    this.__adroll_fpc = a2;
    this._queueAndCallback("_fpc_callback", [d]);
    return d;
  };
  h.prototype.get_cookie = function(a2, b2) {
    this._registerCallback("_fpc_callback", a2, b2);
  };
  h.prototype._fpc_callback = function(a2) {
    return a2;
  };
  h.prototype._get_fpc_source = function() {
    return this._cookie_source;
  };
  h.prototype.get_first_party_cookie = function() {
    try {
      var a2 = this.get("__adroll_fpc") || this.__adroll_fpc;
      if (a2) {
        var b2 = a2.replace("-s2-", "-").replace(/-$/, "");
        if ("-" === b2.charAt(32) && b2.substr(33).match(/\D/) && Date.parse) {
          var c = new Date(b2.substr(33));
          if (c && !isNaN(c.getTime())) return b2.substr(0, 33) + c.getTime();
        }
        return b2;
      }
    } catch (d) {
    }
    return null;
  };
  h.prototype._get_fpid_ls = function() {
    return window.localStorage.getItem("__adroll_fpc");
  };
  h.prototype._set_fpid_ls = function(a2) {
    window.localStorage.setItem("__adroll_fpc", a2);
  };
  h.prototype._get_fpid_idb = function(a2) {
    var b2 = this;
    this._get_idb_row("__adroll_fpc", function(c) {
      a2 && a2.call(b2, (c || {}).val);
    });
  };
  h.prototype._set_fpid_idb = function(a2) {
    this._set_idb_row("__adroll_fpc", { val: a2 });
  };
  h.prototype._sync_fpid = function() {
    var a2 = this;
    if (this.is_under_experiment("fpidexp")) {
      var b2 = this.get_first_party_cookie(), c = this._get_fpid_ls();
      this._get_fpid_idb(function(d) {
        a2._log_pex_event("fpidexp", "load", "", "", { fpc: b2 || "", lsid: c || "", idbid: d || "" });
        (d = b2 || c || d) ? a2.set_first_party_cookie(d) : d = a2.set_first_party_cookie();
        a2._set_fpid_ls(d);
        a2._set_fpid_idb(d);
      });
    }
    this.set_first_party_cookie();
  };
  h.prototype.jsonStringify = function(a2) {
    this.jsonStringifyFunc || this.initJsonStringify();
    return this.jsonStringifyFunc(a2);
  };
  h.prototype.jsonParse = function(a) {
    var b = this._global("JSON");
    return "function" === typeof b.parse ? b.parse(a) : eval("(" + a + ")");
  };
  h.prototype.initJsonStringify = function() {
    var a2 = this._global("JSON");
    this.jsonStringifyFunc = a2 && a2.stringify && "function" === typeof a2.stringify ? a2.stringify : /* @__PURE__ */ (function() {
      function a3(b2) {
        return e[b2] || "\\u" + (b2.charCodeAt(0) + 65536).toString(16).substr(1);
      }
      var c = Object.prototype.toString, d = Array.isArray || function(a4) {
        return "[object Array]" === c.call(a4);
      }, e = { '"': '\\"', "\\": "\\\\", "\b": "\\b", "\f": "\\f", "\n": "\\n", "\r": "\\r", "	": "\\t" }, g = /[\\"\u0000-\u001F\u2028\u2029]/g;
      return function m(e2) {
        if (null === e2) return "null";
        if ("number" === typeof e2) return isFinite(e2) ? e2.toString() : "null";
        if ("boolean" === typeof e2) return e2.toString();
        if ("object" === typeof e2) {
          if ("function" === typeof e2.toJSON) return m(e2.toJSON());
          if (d(e2)) {
            for (var k = "[", l = 0; l < e2.length; l++) k += (l ? ", " : "") + m(e2[l]);
            return k + "]";
          }
          if ("[object Object]" === c.call(e2)) {
            k = [];
            for (l in e2) e2.hasOwnProperty(l) && k.push(m(l) + ": " + m(e2[l]));
            return "{" + k.join(", ") + "}";
          }
        }
        return '"' + e2.toString().replace(g, a3) + '"';
      };
    })();
  };
  h.prototype._lzstring = function() {
    function a2(a3, b3) {
      if (!c[a3]) {
        c[a3] = {};
        for (var d2 = 0; d2 < a3.length; d2++) c[a3][a3.charAt(d2)] = d2;
      }
      return c[a3][b3];
    }
    var b2 = String.fromCharCode, c = {}, d = {
      compressToBase64: function(a3) {
        if (null === a3) return "";
        a3 = d._compress(a3, 6, function(a4) {
          return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".charAt(a4);
        });
        switch (a3.length % 4) {
          case 3:
            return a3 + "=";
          case 2:
            return a3 + "==";
          case 1:
            return a3 + "===";
          default:
            return a3;
        }
      },
      decompressFromBase64: function(b3) {
        return null === b3 ? "" : "" === b3 ? null : d._decompress(
          b3.length,
          32,
          function(c2) {
            return a2("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", b3.charAt(c2));
          }
        );
      },
      compressToUTF16: function(a3) {
        return null === a3 ? "" : d._compress(a3, 15, function(a4) {
          return b2(a4 + 32);
        }) + " ";
      },
      decompressFromUTF16: function(a3) {
        return null === a3 ? "" : "" === a3 ? null : d._decompress(a3.length, 16384, function(b3) {
          return a3.charCodeAt(b3) - 32;
        });
      },
      compressToUint8Array: function(a3) {
        a3 = d.compress(a3);
        for (var b3 = new Uint8Array(2 * a3.length), c2 = 0, m = a3.length; c2 < m; c2++) {
          var q = a3.charCodeAt(c2);
          b3[2 * c2] = q >>> 8;
          b3[2 * c2 + 1] = q % 256;
        }
        return b3;
      },
      decompressFromUint8Array: function(a3) {
        if (null === a3 || "undefined" === typeof a3) return d.decompress(a3);
        for (var c2 = Array(a3.length / 2), f = 0, m = c2.length; f < m; f++) c2[f] = 256 * a3[2 * f] + a3[2 * f + 1];
        var q = [];
        c2.forEach(function(a4) {
          q.push(b2(a4));
        });
        return d.decompress(q.join(""));
      },
      compressToEncodedURIComponent: function(a3) {
        return null === a3 ? "" : d._compress(a3, 6, function(a4) {
          return "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$".charAt(a4);
        });
      },
      decompressFromEncodedURIComponent: function(b3) {
        if (null === b3) return "";
        if ("" === b3) return null;
        b3 = b3.replace(/ /g, "+");
        return d._decompress(b3.length, 32, function(c2) {
          return a2("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", b3.charAt(c2));
        });
      },
      compress: function(a3) {
        return d._compress(a3, 16, function(a4) {
          return b2(a4);
        });
      },
      _compressBits: function(a3, b3, c2) {
        var d2;
        for (d2 = 0; d2 < b3; d2++) c2.val = c2.val << 1 | a3 & 1, c2.position === c2.bitsPerChar - 1 ? (c2.position = 0, c2.data.push(c2.getCharFromInt(c2.val)), c2.val = 0) : c2.position++, a3 >>= 1;
        return a3;
      },
      _compressChunk: function(a3, b3, c2, m) {
        Object.prototype.hasOwnProperty.call(
          c2,
          a3
        ) ? (256 > a3.charCodeAt(0) ? (d._compressBits(0, m.numBits, m), d._compressBits(a3.charCodeAt(0), 8, m)) : (d._compressBits(1, m.numBits, m), d._compressBits(a3.charCodeAt(0), 16, m)), m.enlargeIn--, 0 === m.enlargeIn && (m.enlargeIn = Math.pow(2, m.numBits), m.numBits++), delete c2[a3]) : d._compressBits(b3[a3], m.numBits, m);
        m.enlargeIn--;
        0 === m.enlargeIn && (m.enlargeIn = Math.pow(2, m.numBits), m.numBits++);
      },
      _compress: function(a3, b3, c2) {
        if (null === a3) return "";
        var m, q = {}, k = {}, l = "", n = "", p = "", r = {
          data: [],
          val: 0,
          position: 0,
          bitsPerChar: b3,
          getCharFromInt: c2,
          dictSize: 3,
          numBits: 2,
          enlargeIn: 2
        };
        for (m = 0; m < a3.length; m += 1) l = a3.charAt(m), Object.prototype.hasOwnProperty.call(q, l) || (q[l] = r.dictSize++, k[l] = true), n = p + l, Object.prototype.hasOwnProperty.call(q, n) ? p = n : (d._compressChunk(p, q, k, r), q[n] = r.dictSize++, p = String(l));
        "" !== p && d._compressChunk(p, q, k, r);
        for (d._compressBits(2, r.numBits, r); ; ) if (r.val <<= 1, r.position === b3 - 1) {
          r.data.push(c2(r.val));
          break;
        } else r.position++;
        return r.data.join("");
      },
      decompress: function(a3) {
        return null === a3 ? "" : "" === a3 ? null : d._decompress(
          a3.length,
          32768,
          function(b3) {
            return a3.charCodeAt(b3);
          }
        );
      },
      _decompressBits: function(a3, b3) {
        for (var c2 = 1, d2 = 0, q; c2 !== a3; ) q = b3.val & b3.position, b3.position >>= 1, 0 === b3.position && (b3.position = b3.resetValue, b3.val = b3.getNextValue(b3.index++)), d2 |= (0 < q ? 1 : 0) * c2, c2 <<= 1;
        return d2;
      },
      _decompress: function(a3, c2, f) {
        var m = [0, 1, 2], q = "", k = [];
        f = { val: f(0), position: c2, index: 1, resetValue: c2, getNextValue: f, dictSize: 4, numBits: 3, enlargeIn: 4 };
        q = d._decompressBits(Math.pow(2, 2), f);
        switch (q) {
          case 0:
            q = d._decompressBits(Math.pow(2, 8), f);
            q = b2(q);
            break;
          case 1:
            q = d._decompressBits(Math.pow(
              2,
              16
            ), f);
            q = b2(q);
            break;
          default:
            return "";
        }
        c2 = m[3] = q;
        for (k.push(q); ; ) {
          if (f.index > a3) return "";
          q = d._decompressBits(Math.pow(2, f.numBits), f);
          switch (q) {
            case 0:
              q = d._decompressBits(Math.pow(2, 8), f);
              m[f.dictSize++] = b2(q);
              q = f.dictSize - 1;
              f.enlargeIn--;
              break;
            case 1:
              q = d._decompressBits(Math.pow(2, 16), f);
              m[f.dictSize++] = b2(q);
              q = f.dictSize - 1;
              f.enlargeIn--;
              break;
            case 2:
              return k.join("");
          }
          0 === f.enlargeIn && (f.enlargeIn = Math.pow(2, f.numBits), f.numBits++);
          if (m[q]) q = m[q];
          else if (q === f.dictSize) q = c2 + c2.charAt(0);
          else return null;
          k.push(q);
          m[f.dictSize++] = c2 + q.charAt(0);
          f.enlargeIn--;
          c2 = q;
          0 === f.enlargeIn && (f.enlargeIn = Math.pow(2, f.numBits), f.numBits++);
        }
      }
    };
    return d;
  };
  h.prototype.encode_utf8 = function(a2) {
    return encodeURIComponent(a2).replace(/%([0-9A-F]{2})/g, function(a3, c) {
      return String.fromCharCode("0x" + c);
    });
  };
  h.prototype.decode_utf8 = function(a2) {
    return decodeURIComponent(a2.split("").map(function(a3) {
      return "%" + ("00" + a3.charCodeAt(0).toString(16)).slice(-2);
    }).join(""));
  };
  h.prototype.macro_values = function() {
    var a2 = this._ensure_global("adroll_cpm_macro", null), b2 = this._ensure_global("adroll_url_macro", null), c = this._ensure_global("adroll_c_macro", null), d = this._ensure_global("adroll_subnetwork", null), e = this._ensure_global("adroll_ad_payload", null), g = this._ensure_global("adroll_win_notif", null), f = this._ensure_global("adroll_rtb_dict", null), m = this._ensure_global("adroll_debug_string", null), q = this._ensure_global("adroll_ad_container_version", null), k = {
      r: /^\$\{.*\}$/i,
      g: /^%%.*%%$/i,
      b: /^\[.*\]$/i,
      x: /^\$\{.*\}$/i,
      t: /INSERTCLICKTRACKER/
    }[this._global("adroll_ext_network")], k = this._is_defined(k) ? k : /CANNOT_MATCH_THIS/, l = {};
    a2 && !k.test(a2) && (l.adroll_cpm_macro = a2);
    m && !k.test(m) && (l.adroll_debug_string = m);
    q && !k.test(q) && (l.adroll_ad_container_version = q);
    b2 && !k.test(b2) && (l.adroll_url_macro = b2);
    c && !k.test(c) && (l.adroll_c_macro = c);
    d && !k.test(d) && (l.adroll_subnetwork = d);
    e && !k.test(e) && (l.adroll_ad_payload = e);
    g && !/^[|$]/.test(g) && (l.adroll_win_notif = g);
    if (f && ("string" !== typeof f || !/^[|$]/.test(f))) {
      if ("string" === typeof f) try {
        0 === f.indexOf("b64:") && (f = atob(f.substr(4))), f = this.jsonParse(f);
      } catch (n) {
        this.log("failed to parse: " + n), f = {};
      }
      "object" === typeof f && (l.adroll_rtb_dict = f);
    }
    return l;
  };
  h.prototype.format_macros = function(a2, b2, c, d) {
    return this.macro_url_params(this.macro_values(), a2, b2, c, d);
  };
  h.prototype.macro_url_params = function(a2, b2, c, d, e) {
    e = this._is_defined(e) ? e : false;
    var g = d ? window.escape : function(a3) {
      return a3;
    }, f = a2.adroll_cpm_macro, m = a2.adroll_url_macro, q = c ? a2.adroll_c_macro : null, k = [], l = this.is_lenient_click(b2);
    q && 0 === q.indexOf("http") ? (l = g, "g" === this._global("adroll_ext_network") && (l = d ? function(a3) {
      return a3;
    } : window.unescape), k.push(["clickurl", l(q)])) : l && e && k.push(["clickurl", ""]);
    this._global("adroll_ad_destination_url") && !e && (k.push(["desturl", g(this._global("adroll_ad_destination_url"))]), this._global("adroll_ad_destination_url_signature") && k.push(["s", this._global("adroll_ad_destination_url_signature")]));
    this._global("adroll_ext_network") && k.push(["adroll_network", this._global("adroll_ext_network")]);
    f && k.push(["cpm", f]);
    a2.adroll_subnetwork && k.push(["adroll_subnetwork", a2.adroll_subnetwork]);
    a2.adroll_ad_payload && k.push(["adroll_ad_payload", a2.adroll_ad_payload]);
    a2.adroll_debug_string && k.push(["debug_string", g(a2.adroll_debug_string)]);
    a2.adroll_ad_container_version && k.push([
      "adroll_ad_container_version",
      g(a2.adroll_ad_container_version)
    ]);
    m && (a2 = this.parseUri(window.unescape(m)), k.push(["site_url", g("http://" + a2.host)]), c && (k.push(["adroll_width", g(this._global("adroll_width"))]), k.push(["adroll_height", g(this._global("adroll_height"))])));
    this._global("adroll_insertion_id") && k.push(["adroll_insertion_id", this._global("adroll_insertion_id")]);
    this.log("Macros found " + this.serialize(k));
    b2 = b2 ? this.buildurl(b2, k) : this.serialize(k);
    return this.replace_user_macros(b2, {});
  };
  h.prototype.replace_user_macros = function(a2, b2) {
    var c = Math.random(), d = 1e16 * c, c = c.toString().substring(2, 11), d = { timestamp: d, randomNo: c, ADROLL_WIDTH: this._ensure_global("adroll_width", null), ADROLL_HEIGHT: this._ensure_global("adroll_height", null), CAMPAIGN_EID: this._ensure_global("adroll_campaign_eid", null), AD_EID: this._ensure_global("adroll_ad_eid", null), ADGROUP_EID: this._ensure_global("adroll_c_id", null), PLACEMENT: this._ensure_global("adroll_a_id", null), "ADROLL:CAMPAIGN_TYPE": this._ensure_global(
      "adroll_campaign_type",
      null
    ), "ADROLL:CAMPAIGN_NAME": this._ensure_global("adroll_campaign_name", null) }, d = this.extendObj({}, d, b2), c = /(\[|%5B)/, e = /(\]|%5D)/, g;
    for (g in d) if (d.hasOwnProperty(g)) {
      var f = d[g];
      f && (a2 = a2.replace(new RegExp(c.source + g + e.source, "gi"), f));
    }
    return a2;
  };
  h.prototype.serialize = function(a2) {
    if (a2.length) {
      for (var b2 = [], c = a2.length - 1; 0 <= c; c--) b2.push(a2[c].join("="));
      return b2.join("&");
    }
    return "";
  };
  h.prototype.includes = function(a2, b2) {
    return -1 !== a2.indexOf(b2);
  };
  h.prototype.startswith = function(a2, b2) {
    return 0 === a2.indexOf(b2);
  };
  h.prototype.endswith = function(a2, b2) {
    return -1 !== a2.indexOf(b2, a2.length - b2.length);
  };
  h.prototype.buildurl = function(a2, b2) {
    var c = this.serialize(b2), d = a2.indexOf("?");
    return c ? d === a2.length - 1 ? a2 + c : -1 !== d ? "&" === a2[a2.length - 1] ? a2 + c : a2 + "&" + c : a2 + "?" + c : a2;
  };
  h.prototype.md5 = (function() {
    function a2(a3, b3) {
      var c2 = (a3 & 65535) + (b3 & 65535);
      return (a3 >> 16) + (b3 >> 16) + (c2 >> 16) << 16 | c2 & 65535;
    }
    function b2(b3, c2, d2, e2, g2, f2) {
      c2 = a2(a2(c2, b3), a2(e2, f2));
      return a2(c2 << g2 | c2 >>> 32 - g2, d2);
    }
    function c(a3, c2, d2, e2, g2, f2, r) {
      return b2(c2 & d2 | ~c2 & e2, a3, c2, g2, f2, r);
    }
    function d(a3, c2, d2, e2, g2, f2, r) {
      return b2(c2 & e2 | d2 & ~e2, a3, c2, g2, f2, r);
    }
    function e(a3, c2, d2, e2, g2, f2, r) {
      return b2(d2 ^ (c2 | ~e2), a3, c2, g2, f2, r);
    }
    function g(g2, f2) {
      var k = g2[0], l = g2[1], n = g2[2], p = g2[3], k = c(k, l, n, p, f2[0], 7, -680876936), p = c(p, k, l, n, f2[1], 12, -389564586), n = c(n, p, k, l, f2[2], 17, 606105819), l = c(
        l,
        n,
        p,
        k,
        f2[3],
        22,
        -1044525330
      ), k = c(k, l, n, p, f2[4], 7, -176418897), p = c(p, k, l, n, f2[5], 12, 1200080426), n = c(n, p, k, l, f2[6], 17, -1473231341), l = c(l, n, p, k, f2[7], 22, -45705983), k = c(k, l, n, p, f2[8], 7, 1770035416), p = c(p, k, l, n, f2[9], 12, -1958414417), n = c(n, p, k, l, f2[10], 17, -42063), l = c(l, n, p, k, f2[11], 22, -1990404162), k = c(k, l, n, p, f2[12], 7, 1804603682), p = c(p, k, l, n, f2[13], 12, -40341101), n = c(n, p, k, l, f2[14], 17, -1502002290), l = c(l, n, p, k, f2[15], 22, 1236535329), k = d(k, l, n, p, f2[1], 5, -165796510), p = d(p, k, l, n, f2[6], 9, -1069501632), n = d(n, p, k, l, f2[11], 14, 643717713), l = d(
        l,
        n,
        p,
        k,
        f2[0],
        20,
        -373897302
      ), k = d(k, l, n, p, f2[5], 5, -701558691), p = d(p, k, l, n, f2[10], 9, 38016083), n = d(n, p, k, l, f2[15], 14, -660478335), l = d(l, n, p, k, f2[4], 20, -405537848), k = d(k, l, n, p, f2[9], 5, 568446438), p = d(p, k, l, n, f2[14], 9, -1019803690), n = d(n, p, k, l, f2[3], 14, -187363961), l = d(l, n, p, k, f2[8], 20, 1163531501), k = d(k, l, n, p, f2[13], 5, -1444681467), p = d(p, k, l, n, f2[2], 9, -51403784), n = d(n, p, k, l, f2[7], 14, 1735328473), l = d(l, n, p, k, f2[12], 20, -1926607734), k = b2(l ^ n ^ p, k, l, f2[5], 4, -378558), p = b2(k ^ l ^ n, p, k, f2[8], 11, -2022574463), n = b2(p ^ k ^ l, n, p, f2[11], 16, 1839030562), l = b2(n ^ p ^ k, l, n, f2[14], 23, -35309556), k = b2(l ^ n ^ p, k, l, f2[1], 4, -1530992060), p = b2(k ^ l ^ n, p, k, f2[4], 11, 1272893353), n = b2(p ^ k ^ l, n, p, f2[7], 16, -155497632), l = b2(n ^ p ^ k, l, n, f2[10], 23, -1094730640), k = b2(l ^ n ^ p, k, l, f2[13], 4, 681279174), p = b2(k ^ l ^ n, p, k, f2[0], 11, -358537222), n = b2(p ^ k ^ l, n, p, f2[3], 16, -722521979), l = b2(n ^ p ^ k, l, n, f2[6], 23, 76029189), k = b2(l ^ n ^ p, k, l, f2[9], 4, -640364487), p = b2(k ^ l ^ n, p, k, f2[12], 11, -421815835), n = b2(p ^ k ^ l, n, p, f2[15], 16, 530742520), l = b2(n ^ p ^ k, l, n, f2[2], 23, -995338651), k = e(k, l, n, p, f2[0], 6, -198630844), p = e(p, k, l, n, f2[7], 10, 1126891415), n = e(n, p, k, l, f2[14], 15, -1416354905), l = e(l, n, p, k, f2[5], 21, -57434055), k = e(k, l, n, p, f2[12], 6, 1700485571), p = e(p, k, l, n, f2[3], 10, -1894986606), n = e(n, p, k, l, f2[10], 15, -1051523), l = e(l, n, p, k, f2[1], 21, -2054922799), k = e(k, l, n, p, f2[8], 6, 1873313359), p = e(p, k, l, n, f2[15], 10, -30611744), n = e(n, p, k, l, f2[6], 15, -1560198380), l = e(l, n, p, k, f2[13], 21, 1309151649), k = e(k, l, n, p, f2[4], 6, -145523070), p = e(p, k, l, n, f2[11], 10, -1120210379), n = e(n, p, k, l, f2[2], 15, 718787259), l = e(l, n, p, k, f2[9], 21, -343485551);
      g2[0] = a2(k, g2[0]);
      g2[1] = a2(l, g2[1]);
      g2[2] = a2(n, g2[2]);
      g2[3] = a2(p, g2[3]);
    }
    var f = "0123456789abcdef".split("");
    return function(a3) {
      var b3 = a3;
      /[\x80-\xFF]/.test(b3) && (b3 = unescape(encodeURI(b3)));
      var c2 = b3.length;
      a3 = [1732584193, -271733879, -1732584194, 271733878];
      var d2;
      for (d2 = 64; d2 <= b3.length; d2 += 64) {
        for (var e2 = b3.substring(d2 - 64, d2), p = [], r = void 0, r = 0; 64 > r; r += 4) p[r >> 2] = e2.charCodeAt(r) + (e2.charCodeAt(r + 1) << 8) + (e2.charCodeAt(r + 2) << 16) + (e2.charCodeAt(r + 3) << 24);
        g(a3, p);
      }
      b3 = b3.substring(d2 - 64);
      e2 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      for (d2 = 0; d2 < b3.length; d2++) e2[d2 >> 2] |= b3.charCodeAt(d2) << (d2 % 4 << 3);
      e2[d2 >> 2] |= 128 << (d2 % 4 << 3);
      if (55 < d2) for (g(a3, e2), d2 = 0; 16 > d2; d2++) e2[d2] = 0;
      e2[14] = 8 * c2;
      g(a3, e2);
      for (b3 = 0; b3 < a3.length; b3++) {
        c2 = a3;
        d2 = b3;
        e2 = a3[b3];
        p = "";
        for (r = 0; 4 > r; r++) p += f[e2 >> 8 * r + 4 & 15] + f[e2 >> 8 * r & 15];
        c2[d2] = p;
      }
      return a3.join("");
    };
  })();
  h.prototype._log_multiple_ids = function() {
    var a2 = this;
    this.if_under_experiment_js("multidexp", function() {
      a2._log_pex_event("multid", "load", "", "", "");
    }, function() {
    });
  };
  h.prototype._log_pex_event = function(a2, b2, c, d, e) {
    a2 = encodeURIComponent(a2);
    b2 = encodeURIComponent(b2);
    c = encodeURIComponent(c);
    var g = this._ensure_global("adroll_adv_id", ""), f = this._ensure_global("adroll_pix_id", "");
    e = e ? "&ex=" + encodeURIComponent(this.jsonStringify(e)) : "";
    var m = "";
    "object" === typeof d && (m = "&" + this.object_to_querystring(d));
    d = this._srv("/pex/" + g + "/" + f + "?ev=" + a2 + "&es=" + b2 + "&esv=" + c + "&pv=" + this.pv + m + e);
    "function" === typeof navigator.sendBeacon ? navigator.sendBeacon(d) : this.imgRequest(d);
  };
  h.prototype._log_long_session = function() {
    if (!this.adroll_log_long_session_called) {
      this.adroll_log_long_session_called = true;
      var a2 = this.pxlstart, b2 = this;
      ((window.performance || {}).timing || {}).domContentLoadedEventStart && (a2 = Number(window.performance.timing.domContentLoadedEventStart));
      var c = 1e4 + a2 - (/* @__PURE__ */ new Date()).getTime(), d = (/* @__PURE__ */ new Date()).getTime(), e, g, f = { log_session: function() {
        g = null;
        var c2 = (/* @__PURE__ */ new Date()).getTime();
        b2._log_pex_event("ttl", "elapsed", "v20260522", "", { t0: a2, to: c2 });
        window.document.removeEventListener(
          "visibilitychange",
          f.onvisibilitychange
        );
      }, onvisibilitychange: function() {
        "hidden" === document.visibilityState ? g && (window.clearTimeout(g), g = null, d = (/* @__PURE__ */ new Date()).getTime(), c -= d - e) : g || (e = (/* @__PURE__ */ new Date()).getTime(), g = window.setTimeout(f.log_session, c));
      } };
      window.document.addEventListener("visibilitychange", f.onvisibilitychange);
      f.onvisibilitychange();
    }
  };
  h.prototype._log_consent_test = function(a2, b2, c, d, e) {
    var g = this;
    window.__tcfapi || window.__gpp || e ? this._log_pex_event("chktcf", (d || {}).banner || "", "GDPR=" + (a2 ? "1" : "0"), "", { tcf: "function" === typeof window.__tcfapi ? 1 : 0, tcflocator: "object" === typeof window.frames.__tcfapiLocator ? 1 : 0, gpp: "function" === typeof window.__gpp ? 1 : 0, adv_country: c || "", user_country: b2 || "" }) : window.setTimeout(function() {
      g._log_consent_test(a2, b2, c, d, true);
    }, 1e3);
  };
  h.prototype._pixel_timing = function(a2, b2, c) {
    function d() {
      m.session_time += (/* @__PURE__ */ new Date()).getTime() - (c || 0);
    }
    function e(a3, b3) {
      var d2 = b3;
      18e5 < m.session_time && (d2 = "newsession", m.preconsent_sent = false, m.prepixel_sent = false);
      b3 = d2;
      if (!("preconsent" === b3 && m.preconsent_sent || "prepixel" === b3 && m.prepixel_sent)) {
        d2 = b3;
        m.preconsent_sent = m.preconsent_sent || "preconsent" === d2;
        m.prepixel_sent = m.prepixel_sent || "prepixel" === d2;
        "newsession" === b3 && (a3 = 0, c = q = (/* @__PURE__ */ new Date()).getTime(), m.pixelstart = q, m.session_time = 0);
        d2 = ["f=" + a3];
        "undefined" !== typeof b3 && d2.push("ft=" + b3);
        var e2 = m._global("adct");
        e2 && "undefined" !== e2 && d2.push("adct=" + window.escape(e2));
        d2 = encodeURIComponent(d2.join("&"));
        d2 = m._srv("/onp/" + m._global("adroll_adv_id") + "/" + m._global("adroll_pix_id") + "?ev=" + d2);
        "function" === typeof navigator.sendBeacon ? navigator.sendBeacon(d2) : m.imgRequest(d2);
      }
    }
    function g(a3, b3) {
      window.setTimeout(function() {
        !b3 || true !== window.__adroll_consent && true !== (window.__adroll_consent || {}).a || (d(), e(m.session_time, "preconsent"), "object" === typeof window.performance && e(
          m.pixelstart - window.performance.timing.domInteractive,
          "prepixel"
        ));
      }, 500 * Math.random());
    }
    function f(a3) {
      if ("visible" === window.document.visibilityState || a3.type in k) m._pixel_timing(false, false, q);
      else if ("hidden" === window.document.visibilityState || a3.type in l) true === window.__adroll_consent || true === (window.__adroll_consent || {}).a ? (d(), e(m.session_time)) : d();
    }
    var m = this, q = (/* @__PURE__ */ new Date()).getTime(), k = ["focus", "focusin", "pageshow"], l = ["blur", "focusout", "pagehide"];
    0 === m.pixelstart && (m.pixelstart = q);
    "function" === typeof window.__tcfapi && true === b2 && (b2 = false, window.__tcfapi(
      "addEventListener",
      2,
      g
    ));
    true !== window.__adroll_consent && true !== (window.__adroll_consent || {}).a ? window.setTimeout(function() {
      m._pixel_timing(true, b2, q);
    }, 500) : true === a2 && ("hidden" in window.document ? window.document.addEventListener("visibilitychange", f) : "mozHidden" in window.document ? window.document.addEventListener("mozvisibilitychange", f) : "webkitHidden" in window.document ? window.document.addEventListener("webkitvisibilitychange", f) : "msHidden" in window.document ? window.document.addEventListener("msvisibilitychange", f) : "onfocusin" in window.document ? (window.document.addEventListener("focusin", f), window.document.addEventListener("focusout", f)) : (window.document.addEventListener("pageshow", f), window.document.addEventListener("pagehide", f), window.document.addEventListener("focus", f), window.document.addEventListener("blur", f)));
  };
  h.prototype._gurl = function() {
    var a2 = window.location;
    return this.normalize_url(a2.pathname + a2.search);
  };
  h.prototype.get_dummy_product_for_facebook = function(a2) {
    return { product_id: "adroll_dummy_product", product_group: a2, product_action: null, product_category: null };
  };
  h.prototype.facebook_dummy_product_enabled = function() {
    return true;
  };
  h.prototype.extract_pid = function(a2, b2, c) {
    function d(a3) {
      return a3 ? (a3 = new RegExp(a3, "gi"), !!a3.exec(q)) : null;
    }
    a2 || (a2 = {});
    var e = null, g = null, f = null, m = null, q = this._gurl(), k = this.get_external_data();
    k && (g = k.product_id, e = k.product_group, f = k.product_action, m = k.adroll_product_category_id);
    if (!g && a2.regexp_group && !("string" === a2.regexp_group && a2.regexp_group instanceof String) && "html" === a2.regexp_group.scheme) {
      if (d(a2.blacklist_regexp) || true !== d(a2.regexp)) return "";
      g = this.get_product_id_from_dom(a2.regexp_group);
    } else if (!g) {
      if (d(a2.blacklist_regexp)) return "";
      g = this.get_product_id_from_url(q, a2.regexp, a2.regexp_group);
    }
    e || !a2.product_group_group || "string" === a2.product_group_group && a2.product_group_group instanceof String || "html" !== a2.product_group_group.scheme ? e || a2.product_group_regexp && (e = this.get_product_id_from_url(q, a2.product_group_regexp, a2.product_group_group)) : e = this.get_product_id_from_dom(a2.product_group_group);
    if (g) a2 = { product_id: g, product_group: e, product_action: f, product_category: m };
    else if (this.facebook_dummy_product_enabled() && "facebook" === b2) a2 = this.get_dummy_product_for_facebook(e);
    else return null;
    c && c(a2);
    return a2;
  };
  h.prototype.get_pid = function(a2) {
    this.extract_pid(a2, "adroll", function(a3) {
      if (a3) {
        var c = a3.product_id, d = a3.product_group, e = a3.product_action, g = a3.product_category;
        a3 = [];
        var f;
        if (c instanceof Array) for (f = 0; f < c.length; f++) a3.push(["adroll_product_id", this.normalize_var((c[f] + "").toLowerCase(), true)]);
        else a3.push(["adroll_product_id", this.normalize_var((c + "").toLowerCase(), true)]);
        if (g instanceof Array) for (f = 0; f < g.length; f++) a3.push(["adroll_product_category_id", this.normalize_var((g[f] + "").toLowerCase(), true)]);
        else g && a3.push(["adroll_product_category_id", this.normalize_var((g + "").toLowerCase(), true)]);
        d && a3.push(["adroll_product_group", this.normalize_var((d + "").toLowerCase(), true)]);
        e && a3.push(["adroll_product_action", this.normalize_var((e + "").toLowerCase(), true)]);
        a3.push(["adroll_version", this.get_version()]);
        (c = this.external_data_to_qs(true)) && a3.push([c]);
        c = this._srv(this.buildurl("/p/" + this._global("adroll_adv_id") + "/", a3));
        d = window.document.createElement("img");
        d.src = c;
        d.height = d.width = 1;
        d.border = 0;
        d.setAttribute(
          "alt",
          ""
        );
        this._head().appendChild(d);
      }
    }.bind(this));
  };
  h.prototype.get_product_id_from_dom = function(a2) {
    var b2 = null, c;
    a2.path && (window.jQuery ? (c = window.jQuery(a2.path), c.length && (c = c.eq(0), b2 = "text" === a2.attribute ? c.text() : c.attr(a2.attribute))) : window.Prototype && window.$$ ? (c = window.$$(a2.path), c.length && (c = c[0], b2 = "text" === a2.attribute ? c.innerText && !window.opera ? c.innerText : c.innerHTML.stripScripts().unescapeHTML().replace(/[\n\r\s]+/g, " ") : c.readAttribute(a2.attribute))) : window.YUI ? (c = window.YUI().use("node"), c.one && (c = c.one(a2.path), b2 = null, c && (b2 = "text" === a2.attribute ? c.get("text") : c.getAttribute(a2.attribute)))) : window.$$ && (c = window.$$(a2.path), c.length && (c = c[0], b2 = "text" === a2.attribute ? c.get("text") : c.getProperty(a2.attribute))));
    if (b2 && (b2 = b2.replace(/^\s\s*/, "").replace(/\s\s*$/, ""), a2.regular_expression && a2.regular_expression_replace)) if (c = new RegExp(a2.regular_expression, "gi"), b2 = c.exec(b2), null !== b2) {
      a2 = a2.regular_expression_replace;
      for (c = 0; c < b2.length; c++) a2 = a2.replace(new RegExp("\\\\" + c, "gi"), b2[c] || "");
      b2 = a2;
    } else b2 = "";
    return b2;
  };
  h.prototype.get_product_id_from_url = function(a2, b2, c) {
    var d = null;
    try {
      d = parseInt(c);
    } catch (e) {
    }
    return null !== d && !isNaN(d) && b2 && (a2 = new RegExp(b2, "gi").exec(a2), null !== a2 && d in a2) ? a2[d] : null;
  };
  h.prototype.store_adroll_loaded_record = function(a2, b2) {
    window.adroll_loaded = (window.adroll_loaded || []).concat({ version: this.version, ts: (/* @__PURE__ */ new Date()).getTime(), adroll_adv_id: a2, adroll_pix_id: b2 });
    if (this.__nrpa_event_handler) try {
      this.__nrpa_event_handler({ adroll_loaded: window.adroll_loaded });
    } catch (c) {
    }
  };
  h.prototype.render_pixel_code = function(a2, b2) {
    var c = this;
    c._has_global("adroll_tpc") ? c.render_pixel_code_exec(a2, b2) : c.load_adroll_tpc(function() {
      c.render_pixel_code_exec(a2, b2);
    });
  };
  h.prototype.render_pixel_code_exec = function(a2, b2) {
    this.expire_old();
    var c = this.get_keywords();
    this.addLoadEvent(/* @__PURE__ */ (function(d) {
      return function() {
        var e = [];
        try {
          200 >= window.document.referrer.length && e.push("adroll_s_ref=" + window.escape(window.document.referrer));
        } catch (l) {
        }
        try {
          e.push("keyw=" + window.escape(c));
        } catch (l) {
        }
        try {
          d._has_global("adroll_segments") && e.push("name=" + window.escape(d._global("adroll_segments").toLowerCase()));
        } catch (l) {
        }
        try {
          d._has_global("adroll_p") && e.push("adroll_p=" + window.escape(d._global("adroll_p")));
        } catch (l) {
        }
        try {
          d._has_global("adroll_u") && e.push("adroll_u=" + window.escape(d._global("adroll_u")));
        } catch (l) {
        }
        try {
          d._has_global("adroll_m") && d._has_global("adroll_m_type") && (e.push("adroll_m=" + window.escape(d._global("adroll_m"))), e.push("adroll_m_type=" + window.escape(d._global("adroll_m_type"))));
        } catch (l) {
        }
        try {
          var g = d.get_conversion_value();
          g.conv_value && e.push("conv_value=" + g.conv_value);
          g.currency && e.push("adroll_currency=" + g.currency);
        } catch (l) {
        }
        try {
          if (d._has_user_identifier()) {
            var f = d._global("adroll_user_identifier"), f = f.replace(
              /^\s\s*/,
              ""
            ).replace(/\s\s*$/, "");
            e.push("user_identifier=" + window.encodeURIComponent(f));
          }
        } catch (l) {
        }
        try {
          var m = d._global("adct"), q = d.extract_query_param("adct", window.location.search.substr(1));
          q && "undefined" !== q && m !== q && (d._set_global("adct", q), e.push("adct=" + window.escape(q)));
        } catch (l) {
        }
        try {
          d._has_global("adroll_shop_id") && (g = {}, d._has_global("adroll_custom_data") ? g = d._global("adroll_custom_data") : d._set_global("adroll_custom_data", g), "undefined" === typeof g.adroll_shop_id && (g.adroll_shop_id = d._global("adroll_shop_id")));
          var k = d.external_data_to_qs(true);
          k && e.push(k);
        } catch (l) {
        }
        ((window.performance || {}).timing || {}).domLoading && (k = d.pxlstart - window.performance.timing.domLoading, !isNaN(k) && 0 < k && e.push("p0=" + k));
        e.push("adroll_version=" + d.get_version());
        e = d.get_base_url("", a2, b2, null, "", e);
        d.add_script_element(d._srv("/pixel" + e), { async: "true" });
        d.is_ipv6() && d.imgRequest(d._srv("/px4" + e, true));
      };
    })(this));
    this.addLoadEvent(/* @__PURE__ */ (function(a3) {
      return function() {
        var b3 = a3._global("adroll");
        if (b3 && "object" === typeof b3) {
          b3.identify = function() {
            return a3.identify.apply(
              a3,
              arguments
            );
          };
          b3.identify_email = function() {
            return a3.identify_email.apply(a3, arguments);
          };
          b3.track = function() {
            return a3.track.apply(a3, arguments);
          };
          b3.get_cookie = function() {
            return a3.get_cookie.apply(a3, arguments);
          };
          for (var c2, f, m = 0; m < b3.length; m++) c2 = b3[m][0], f = b3[m][1], "identify" === c2 ? a3.identify.apply(a3, f) : "identify_email" === c2 ? a3.identify_email.apply(a3, f) : "track" === c2 && a3.track.apply(a3, f);
        }
      };
    })(this));
  };
  h.prototype.render_ad_code = function(a2, b2) {
    b2 = this._is_defined(b2) ? b2 : null;
    if (!this._is_defined(this._r[a2]) || b2) {
      var c = ["width=" + this._global("adroll_width"), "height=" + this._global("adroll_height"), "x=0", "y=0"];
      if (b2) {
        var d = this.macro_values(), e = this.macro_url_params(d, false, false, false, false);
        c.push(e);
        this.render_win_notification(d);
        this.render_extra_script(d);
      }
      this.expire_old();
      c = this._srv("/impression?" + c.join("&"));
      window.document.write('<script src="' + c + '"><\/script>');
      this._nad += 1;
      this._r[a2] = 1;
    }
  };
  h.prototype.render_win_notification = function(a2) {
    if (a2.adroll_cpm_macro && a2.adroll_win_notif) {
      var b2 = (this._secure() ? "https://" : "http://") + a2.adroll_win_notif + a2.adroll_cpm_macro;
      a2.adroll_ad_payload && (a2.adroll_rtb_dict && a2.adroll_rtb_dict.waap || /waap=1&/.test(a2.adroll_win_notif) && !this._is_defined(a2.adroll_rtb_dict)) && (b2 += "&ad_payload=" + a2.adroll_ad_payload);
      this.imgRequest(b2);
    }
  };
  h.prototype.render_extra_script = function(a2) {
    a2.adroll_rtb_dict && a2.adroll_rtb_dict.extra_script_src && this.add_script_element(a2.adroll_rtb_dict.extra_script_src, {});
  };
  h.prototype.add_script_element = function(a2, b2) {
    var c = window.document.createElement("script"), d = this._secure() ? "https://" : "http://";
    a2.match(/^(\w+:)*\/\//) && (d = "");
    for (var e in b2) b2.hasOwnProperty(e) && "src" !== e && c.setAttribute(e, b2[e]);
    c.type = "text/javascript";
    c.src = d + a2;
    this._head().appendChild(c);
    return c;
  };
  h.prototype.get_base_url = function(a2, b2, c, d, e, g) {
    var f = a2.split("?");
    a2 = f[0] + "/" + b2 + "/" + c + (d ? "/" + d : "") + (e ? "/" + e : "");
    var m = "?";
    f[1] && (a2 += "?" + f[1], m = "&");
    var f = m + "no-cookies=1", q = "";
    this.cookieEnabled(false) ? (q = window.escape(this.get_eids()), a2 += m + "cookie=" + q) : a2 += f;
    g && (a2 += "&" + g.join("&"));
    a2 = this.add_tpc_to_url(a2);
    if (a2.length > this._url) {
      try {
        this.del(this.__adc);
      } catch (k) {
      }
      if (a2.length - q.length > this._url) return a2;
      this.log("Url was too big, shrinking it");
      return this.get_url(b2, c, d, e, g);
    }
    this.log("Generated url: " + a2);
    return a2;
  };
  h.prototype.get_url = function(a2, b2, c, d, e) {
    var g = c ? this._srv("/c") : this._srv("/r");
    return this.get_base_url(g, a2, b2, c, d, e);
  };
  h.prototype.get_eids = function() {
    if (this._global("adroll_ext_network") || this._global("adroll_optout")) return "";
    try {
      for (var a2 = this.get(this.__adc), b2 = a2 ? a2.split("|") : "", a2 = [], c = b2.length - 1; 0 <= c; c--) if (b2[c]) {
        var d = b2[c].split(":");
        a2.push([d[0], d[2]].join(":"));
      }
      return a2.join("|");
    } catch (e) {
      return this.del(this.__adc), "";
    }
  };
  h.prototype.sha256 = function(a2) {
    function b2(a3, b3) {
      return a3 >>> b3 | a3 << 32 - b3;
    }
    var c = window.unescape(window.encodeURIComponent(a2)), d = Math.pow(2, 32), e, g = "", f = [], m = 8 * c.length, q = [], k = [];
    e = 0;
    for (var l = {}, n = 2; 64 > e; n++) if (!l[n]) {
      for (a2 = 0; 313 > a2; a2 += n) l[a2] = n;
      q[e] = Math.pow(n, 0.5) * d | 0;
      k[e++] = Math.pow(n, 1 / 3) * d | 0;
    }
    for (c += "\x80"; 0 !== c.length % 64 - 56; ) c += "\0";
    for (a2 = 0; a2 < c.length; a2++) {
      e = c.charCodeAt(a2);
      if (e >> 8) return null;
      f[a2 >> 2] |= e << (3 - a2) % 4 * 8;
    }
    f[f.length] = m / d | 0;
    f[f.length] = m;
    for (e = 0; e < f.length; ) {
      c = f.slice(e, e += 16);
      d = q;
      q = q.slice(
        0,
        8
      );
      for (a2 = 0; 64 > a2; a2++) {
        var l = c[a2 - 15], n = c[a2 - 2], m = q[0], p = q[4], l = q[7] + (b2(p, 6) ^ b2(p, 11) ^ b2(p, 25)) + (p & q[5] ^ ~p & q[6]) + k[a2] + (c[a2] = 16 > a2 ? c[a2] : c[a2 - 16] + (b2(l, 7) ^ b2(l, 18) ^ l >>> 3) + c[a2 - 7] + (b2(n, 17) ^ b2(n, 19) ^ n >>> 10) | 0), m = (b2(m, 2) ^ b2(m, 13) ^ b2(m, 22)) + (m & q[1] ^ m & q[2] ^ q[1] & q[2]), q = [l + m | 0].concat(q);
        q[4] = q[4] + l | 0;
      }
      for (a2 = 0; 8 > a2; a2++) q[a2] = q[a2] + d[a2] | 0;
    }
    for (a2 = 0; 8 > a2; a2++) for (e = 3; e + 1; e--) f = q[a2] >> 8 * e & 255, g += (16 > f ? 0 : "") + f.toString(16);
    return g;
  };
  h.prototype._container_is_secure = function(a2) {
    return this._is_defined(a2) ? a2 : this._secure();
  };
  h.prototype.ad_servers_url = function(a2, b2) {
    return (this._container_is_secure(b2) ? "https://" : "http://") + "d.adroll.com" + a2;
  };
  h.prototype.ad_request_url = function(a2, b2, c, d, e) {
    var g = this._global("adroll_a_id"), f = this._global("adroll_s_id"), m = this._global("adroll_insertion_id");
    a2 = this.ad_servers_url("/r/" + f + "/" + g + "/" + m + "." + a2, e);
    return this.format_macros(a2, b2, c, d);
  };
  h.prototype.click_url = function(a2, b2) {
    var c = this.ad_servers_url(a2 ? "/click/lenient/" : "/click/", false);
    return this.format_macros(c, true, true, b2);
  };
  h.prototype.engage_url = function() {
    var a2 = this.ad_servers_url("/event/");
    return this.format_macros(a2, false, true, false);
  };
  h.prototype.cdn_url = function(a2, b2) {
    return (this._container_is_secure(b2) ? "https://s.adroll.com" : "http://a.adroll.com") + a2;
  };
  h.prototype.ad_file_url = function(a2, b2) {
    var c = this._global("adroll_ad_filename");
    a2 = a2 ? c.split(".")[0] + a2 : c;
    c = "/a/" + c.substring(0, 3) + "/" + c.substring(3, 6) + "/" + a2;
    return this.cdn_url(c, b2);
  };
  h.prototype.roll_crawl_url = function() {
    return "https://d.adroll.com/p";
  };
  h.prototype.is_lenient_click = function(a2) {
    return (a2 = a2 ? this.parseUri(a2) : null) && this.includes(a2.path, "lenient");
  };
  h.prototype.record_user = function(a2) {
    var b2 = "adroll_conversion_value adroll_conversion_value_in_dollars adroll_segments adroll_email adroll_user_identifier adroll_currency".split(" "), c, d;
    a2 = a2 || {};
    var e = { adroll_user_identifier: true };
    for (c = 0; c < b2.length; c++) {
      try {
        this._unset_global(b2[c]);
      } catch (g) {
      }
      if (b2[c] in a2) {
        b2[c] in e ? this._set_global(b2[c], window.escape(a2[b2[c]])) : "adroll_email" !== b2[c] && this._set_global(b2[c], a2[b2[c]]);
        try {
          delete a2[b2[c]];
        } catch (g) {
        }
      }
    }
    try {
      this._unset_global("adroll_custom_data");
    } catch (g) {
    }
    for (d in a2) if (a2.hasOwnProperty(d)) {
      this._set_global(
        "adroll_custom_data",
        a2
      );
      break;
    }
    this.render_pixel_code(this._global("adroll_adv_id"), this._global("adroll_pix_id"));
  };
  h.prototype.record_adroll_email = function(a2) {
    this._record_adroll_email(a2, "/id");
  };
  h.prototype.record_adroll_private_email = function(a2) {
    this._record_adroll_email(a2, "/idp");
  };
  h.prototype._record_adroll_email = function(a2, b2) {
    if (this._has_email()) {
      var c = this._global("_adroll_email"), c = c.replace(/^\s+|\s+$/g, ""), d, e, g = c.toLowerCase(), f = this.is_email_valid(c);
      this.is_already_hashed(g) ? d = g : f && (d = this.md5(g), e = this.sha256(g));
      c = b2 || "/id";
      d = { hashed_email: d, sha256_email: e };
      f && (g = g.split("@")[1], d.email_domain = g);
      a2 && (d.idsource = a2);
      g = [[this._global("adroll_adv_id")]];
      this._has_global("adroll_inc_ids") && (g = g.concat(this._global("adroll_inc_ids")));
      d = this._reg_lpq("?epq", d);
      for (e = 0; e < g.length; e++) this.imgRequest(this._srv(c + "/" + g[e][0] + "/" + d));
    }
  };
  h.prototype._send_plain_text_identifiers = function(a2, b2, c) {
    if ((a2 || b2) && c) {
      c = { idsource: c };
      var d = (false === window.adroll_sendrolling_cross_device ? "/idp/" : "/id/") + this._global("adroll_adv_id") + "/";
      a2 && (a2 = a2.replace(/^\s+|\s+$/g, "").toLowerCase(), c.email = a2, c.hashed_email = this.md5(a2), c.sha256_email = this.sha256(a2), a2 = a2.split("@")[1], c.email_domain = a2);
      b2 && (c.user_identifier = b2);
      d += this._reg_lpq("?epq", c);
      this.imgRequest(this._srv(d));
    }
  };
  h.prototype._has_email = function() {
    return this._has_global("_adroll_email");
  };
  h.prototype._has_user_identifier = function() {
    return this._has_global("adroll_user_identifier") && "example_user_id" !== this._global("adroll_user_identifier");
  };
  h.prototype.is_already_hashed = function(a2) {
    return /^[a-f0-9]{32}$/.test(a2);
  };
  h.prototype.is_email_valid = function(a2) {
    return /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/.test(a2);
  };
  h.prototype.identify = function(a2, b2) {
    (a2.email || a2.userId) && this._send_plain_text_identifiers(a2.email, a2.userId, b2 || "adroll-identify");
    a2.email && this._set_global("_adroll_email", a2.email);
    var c = this.copyObj(a2, ["email", "userId"]);
    c && (c = "/uat/" + this._global("adroll_adv_id") + "/" + this._global("adroll_pix_id") + "/?user_attributes=" + window.encodeURIComponent(this.jsonStringify(c)), b2 && (c += "&idsource=" + b2), this.imgRequest(this._srv(c)));
    this._queueAndCallback("identify", [a2, b2]);
  };
  h.prototype.identify_email = function(a2) {
    var b2 = this;
    this.add_pixel_load_callback(function() {
      function c() {
        if (window.__adroll_idem0) window.__adroll_idem0(a2, "adroll-identify-email");
        else if (0 < d) {
          --d;
          for (var e = window.document.querySelectorAll("script"), g = 0; g < e.length; g++) if (e[g].src.match(/sendrolling/)) {
            window.setTimeout(c, 500);
            return;
          }
          window._adroll_email = a2;
          b2.record_adroll_private_email("adroll-identify-email");
        }
      }
      var d = 3;
      c();
    });
  };
  h.prototype.track = function(a2, b2) {
    this._track_pxl_assistant(a2, b2);
    if (a2) {
      var c = "/uev/" + this._global("adroll_adv_id") + "/" + this._global("adroll_pix_id") + "/?event_name=" + window.encodeURIComponent(a2) + "&adroll_version=" + this.get_version(), d = this.copyObj(b2);
      d && (c += "&event_attributes=" + window.encodeURIComponent(this.jsonStringify(d)));
      this.imgRequest(this._srv(c));
      this._queueAndCallback("track", [a2, b2]);
    }
  };
  h.prototype._registerCallback = function(a2, b2, c) {
    this.callbacks = this.callbacks || {};
    this.callbackNames = this.callbackNames || [];
    this.callbacks[a2] = this.callbacks[a2] || [];
    if (!("function" !== typeof b2 || -1 < this.callbackNames.indexOf(c)) && (this.callbackNames.push(c), this.callbacks[a2].push(b2), this.callbackQueues && this.callbackQueues[a2] && this.callbackQueues[a2].length)) for (c = 0; c < this.callbackQueues[a2].length; c++) b2.apply(null, this.callbackQueues[a2][c]);
  };
  h.prototype._queueAndCallback = function(a2, b2) {
    this.callbackQueues = this.callbackQueues || {};
    this.callbackQueues[a2] = this.callbackQueues[a2] || [];
    this.callbackQueues[a2].push(b2);
    if (this.callbacks && this.callbacks[a2] && this.callbacks[a2].length) for (var c = 0; c < this.callbacks[a2].length; c++) this.callbacks[a2][c].apply(null, b2);
  };
  h.prototype.registerIdentifyCallback = function(a2, b2) {
    this._registerCallback("identify", a2, b2);
  };
  h.prototype.registerTrackCallback = function(a2, b2) {
    this._registerCallback("track", a2, b2);
  };
  h.prototype._track_pxl_assistant = function(a2, b2) {
    this._has_global("__adroll_pxl_assistant_track") || this._set_global("__adroll_pxl_assistant_track", []);
    this._global("__adroll_pxl_assistant_track").push({ eventName: a2, eventAttrs: b2 });
    if (this.__nrpa_event_handler) try {
      this.__nrpa_event_handler({ track: this._global("__adroll_pxl_assistant_track") });
    } catch (c) {
    }
  };
  h.prototype._is_defined = function(a2) {
    return "undefined" !== typeof a2;
  };
  h.prototype.normalize_var = function(a2, b2) {
    if (!a2) return "";
    a2 = a2.toString().substr(0, this._kwl).replace(/,/gi, ".");
    b2 && (a2 = window.escape(a2));
    return a2;
  };
  h.prototype.get_version = function() {
    return this._has_global("adroll_version") ? this._global("adroll_version") : "1.0";
  };
  h.prototype.get_keywords = function() {
    try {
      var a2 = window.document.referrer || "";
      if (!a2) return "";
      var b2 = this.parseUri(a2);
      return -1 !== b2.host.indexOf("www.google.") ? b2.queryKey.q.substring(0, this._kwl) : -1 !== b2.host.indexOf("bing.com") ? b2.queryKey.q.substring(0, this._kwl) : "";
    } catch (c) {
      return "";
    }
  };
  h.prototype.parseUri = function(a2) {
    a2 = /^(?:(?![^:@]+:[^:@\/]*@)([^:\/?#.]+):)?(?:\/\/)?((?:(([^:@]*):?([^:@]*))?@)?([^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/.exec(a2);
    for (var b2 = { queryKey: {} }, c = 14, d = "source protocol authority userInfo user password host port relative path directory file query anchor".split(" "); c--; ) b2[d[c]] = a2[c] || "";
    b2[d[12]].replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(a3, c2, d2) {
      c2 && (b2.queryKey[c2] = d2);
    });
    return b2;
  };
  h.prototype._secure = function() {
    return true;
  };
  h.prototype._protocol = function() {
    return window.document.location.protocol;
  };
  h.prototype._native = function() {
    try {
      return "http" !== this._protocol().slice(0, 4);
    } catch (a2) {
      return true;
    }
  };
  h.prototype.has_param_in_url = function(a2, b2) {
    var c = a2.split("?");
    return 1 < c.length && -1 !== ("&" + c[1]).indexOf("&" + b2 + "=");
  };
  h.prototype._srv = function(a2, b2) {
    a2 = this._is_defined(a2) ? a2 : "";
    var c = "d.adroll.com";
    b2 && (c = "ipv4.d.adroll.com");
    var d = a2, e = true;
    "https://" !== a2.substr(0, 8) && (e = false, d = "https://" + c + a2);
    d = this.add_tpc_to_url(d);
    this._has_global("adroll_tag_source") && !this.has_param_in_url(d, "ats1") && (d = this.add_param_to_url(d, "ats1=" + encodeURIComponent(this._global("adroll_tag_source"))));
    this.has_param_in_url(d, "arrfrr") || (c = this._get_arrfrr(), d = this.add_param_to_url(d, "arrfrr=" + encodeURIComponent(c)));
    this.has_param_in_url(
      d,
      "pv"
    ) || (d = this.add_param_to_url(d, "pv=" + this.pv));
    return this.add_consent_to_url(this.add_fpc_to_url(d, e));
  };
  h.prototype._get_arrfrr = function(a2) {
    a2 || (a2 = window.location.href);
    var b2 = a2.split("#");
    a2 = b2.shift();
    var b2 = b2.length ? "#" + b2.join("#") : null, c = a2.split("?"), d = this;
    if (1 < c.length) {
      var e = c[1].replace(/([^&=]+)=([^&]+)/g, function(a3, b3, c2) {
        return "adct" !== b3 && (b3.match(/ad_payload|cc_number|credit_card|card_number|cv[cv]_code/) || d.is_luhn(unescape(c2))) ? b3 + "=NR_REDACT" : b3 + "=" + c2;
      });
      c[1] !== e && (a2 = c[0] + "?" + e);
    }
    b2 && (a2 += b2);
    return a2;
  };
  h.prototype.is_luhn = function(a2) {
    if ("string" !== typeof a2) return false;
    a2 = a2.replace(/\D/g, "");
    if (13 > a2.length || 19 < a2.length) return false;
    for (var b2 = 0, c = false, d, e = a2.length - 1; 0 <= e; e--) d = parseInt(a2.charAt(e), 10), c && (d *= 2, 9 < d && (d -= 9)), b2 += d, c = !c;
    return 0 === b2 % 10;
  };
  h.prototype._cdn = function(a2) {
    a2 = this._is_defined(a2) ? a2 : "";
    return "https://s.adroll.com" + a2;
  };
  h.prototype.log = function(a2) {
    this._logs.push(a2);
  };
  h.prototype.read_log = function(a2) {
    return this._logs.join(a2 ? "\n" : "<br>\n");
  };
  h.prototype.normalize_url = function(a2) {
    return a2.toLowerCase();
  };
  h.prototype.imgRequest = function(a2) {
    var b2 = new window.Image();
    b2.src = this.add_tpc_to_url(a2);
    b2.setAttribute("width", "1");
    b2.setAttribute("height", "1");
    b2.setAttribute("border", "0");
    b2.setAttribute("alt", "");
    return this._head().appendChild(b2);
  };
  h.prototype.repeatstr = function(a2, b2) {
    if (a2.repeat) return a2.repeat(b2);
    if (1 > b2) return "";
    if (b2 % 2) return this.repeatstr(a2, b2 - 1) + a2;
    var c = this.repeatstr(a2, b2 / 2);
    return c + c;
  };
  h.prototype.inttobits = function(a2, b2) {
    var c = a2.toString(2);
    return c.length > b2 ? c.substr(c.length - b2, b2) : this.repeatstr("0", b2 - c.length) + c;
  };
  h.prototype.b64tobits = function(a2) {
    var b2 = "", c;
    a2 = a2.replace(/-/g, "+").replace(/_/g, "/");
    for (var d = 0; d < a2.length; d++) c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".indexOf(a2[d]).toString(2), b2 = b2 + this.repeatstr("0", 6 - c.length) + c;
    return b2;
  };
  h.prototype.b64toint = function(a2) {
    return parseInt(this.b64tobits(a2), 2);
  };
  h.prototype.bitstob64 = function(a2, b2) {
    var c = "", d;
    a2 += "00000000".substr(0, 8 - a2.length % 8);
    for (var e = 0; e < a2.length; e += 6) d = a2.substr(e, 6), 6 > d.length && (d = (d + "000000").substr(0, 6)), d = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(parseInt(d, 2)), c += d;
    b2 && (c = c.replace(/\+/g, "-").replace(/\//g, "_"));
    return c;
  };
  h.prototype.copyObj = function(a2, b2) {
    if (!a2) return null;
    var c = {}, d = 0, e;
    for (e in a2) !a2.hasOwnProperty(e) || b2 && -1 !== b2.indexOf(e) || (d++, c[e] = a2[e]);
    return d ? c : null;
  };
  h.prototype.extendObj = function(a2, b2) {
    var c = Array.prototype.slice.call(arguments, 1);
    if (Object.assign) return Object.assign.apply(this, [].concat(a2, c));
    for (var d = 0; d < c.length; d++) {
      b2 = c[d];
      for (var e in b2) b2.hasOwnProperty(e) && (a2[e] = b2[e]);
    }
    return a2;
  };
  h.prototype.object_keys = function(a2) {
    if (window.Object && window.Object.keys) return Object.keys(a2);
    if ("object" === typeof a2) return [];
    var b2 = [], c;
    for (c in a2) a2.hasOwnProperty(c) && b2.push(c);
    return b2;
  };
  h.prototype.wrapException = function(a2) {
    return function(b2) {
      try {
        return a2(b2);
      } catch (c) {
      }
    };
  };
  h.prototype.add_tpc_to_url = function(a2) {
    var b2 = this._global("adroll_tpc");
    if (!a2 || !b2) return a2;
    var c = a2.substr(a2.indexOf("://") + 3).split("/")[0];
    return a2.match(/[?&]adroll_tpc=/) && "d.adroll.com" !== c ? a2 : this.add_param_to_url(a2, "adroll_tpc=" + encodeURIComponent(b2));
  };
  h.prototype.add_fpc_to_url = function(a2, b2) {
    var c = this.get_first_party_cookie();
    if (!a2 || !c) return a2;
    var d = this.parseUri(a2);
    if (!b2 && (d.queryKey.adroll_fpc || "d.adroll.com" !== d.host && "ipv4.d.adroll.com" !== d.host && "d.adroll.com" !== d.host + ":" + d.port && "ipv4.d.adroll.com" !== d.host + ":" + d.port)) return a2;
    d = this.md5(String(window.navigator.userAgent).toLowerCase()).substr(0, 8);
    a2 = this.add_param_to_url(a2, "adroll_fpc=" + encodeURIComponent(c));
    return this.add_param_to_url(a2, "af0=" + d);
  };
  h.prototype.add_consent_to_url = function(a2) {
    if (!a2) return a2;
    if (this.has_param_in_url(a2, "_arc")) return a2;
    var b2 = this.get_first_party_consent();
    if (!b2 || !b2.arconsent) return a2;
    var c = a2.match(/^\w+:\/\/([^\/]+)/);
    return c && "d.adroll.com" !== c[1] && "ipv4.d.adroll.com" !== c[1] ? a2 : this.add_param_to_url(a2, "_arc=" + encodeURIComponent(b2.arconsent));
  };
  h.prototype.getSafariVersion = function() {
    var a2 = /^Mozilla\/5\.0 \([^)]+\) AppleWebKit\/[^ ]+ \(KHTML, like Gecko\) Version\/([^ ]+)( Mobile\/[^ ]+)? Safari\/[^ ]+$/i.exec(navigator.userAgent);
    return a2 ? a2[1] : null;
  };
  h.prototype.set_tpc = function(a2, b2) {
    a2 && b2 && this._set_global("adroll_tpc", encodeURIComponent(a2) + "=" + encodeURIComponent(b2));
  };
  h.prototype.tpc_callback = function(a2) {
    var b2 = window.adroll_tpc_callback, c = this;
    if (!a2) return window.adroll_tpc_callback = a2, b2;
    window.adroll_tpc_callback = function() {
      if (b2) try {
        b2.call(c);
      } catch (d) {
        c.log("tpc callback failed: " + d);
      }
      try {
        a2.call(c);
      } catch (d) {
        c.log("tpc callback failed: " + d);
      }
    };
    return null;
  };
  h.prototype.call_next_tpc = function() {
    var a2 = this.tpc_callback();
    window.adroll_lex33_called ? a2 && a2.call(this) : (window.adroll_lex33_called = 1, this._call_33across(a2));
  };
  h.prototype.extract_query_param = function(a2, b2) {
    for (var c = b2.split("&"), d = 0; d < c.length; d++) {
      var e = c[d].split("=");
      if (decodeURIComponent(e[0]) === a2) return decodeURIComponent(e[1]);
    }
    return null;
  };
  h.prototype.get_adroll_sid = function() {
    var a2 = this.get_consent_params();
    return a2 && (a2 = this.extract_query_param("_s", a2)) ? a2 : this._global("adroll_sid");
  };
  h.prototype.load_adroll_tpc = function(a2) {
    this.tpc_callback(a2);
    if (this._consent_checked) return this.set_consent();
    this._consent_checked = true;
    this.call_consent_check();
  };
  h.prototype.get_tpc_decode_timeout = function() {
    return 1500;
  };
  h.prototype.init_pixchk = function() {
    this.if_under_experiment_js("pixchk", function() {
      window.addEventListener("message", this.pixchk_handler, false);
    }, function() {
    }, 1e3);
  };
  h.prototype.pixchk_handler = function(a2) {
    if (a2.origin.match(/^https?:\/\/[^\/:]*\.adroll\.com\b/)) try {
      var b2 = JSON.parse(a2.data);
      "pixchk" === b2.cmd && a2.source.postMessage(JSON.stringify({ cmd: "pixrpl", adv_id: window.adroll_adv_id, pix_id: window.adroll_pix_id, token: b2.token }), "*");
    } catch (c) {
    }
  };
  h.prototype.load_pixel_assistant = function() {
    if (!window.document.getElementById("adroll_nrpa_sdk")) {
      var a2 = (window.location.hash || "").match("nrpa=([A-Z0-7]+)8([A-F0-9]+Z)"), b2 = Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3) - 3600;
      (window.sessionStorage.getItem("adroll_nrpa_sdk") || a2 && a2[1] === window.adroll_adv_id && !(parseInt(a2[2], 16) < b2)) && this.add_script_element("https://s.adroll.com/j/nrpa.js", { id: "adroll_nrpa_sdk" });
    }
  };
  h.prototype._set_webworker_vars = function() {
    var a2 = this._global("adroll_tpc");
    a2 && window.sessionStorage.setItem("adroll_tpc", a2);
    a2 = ((this._srv("/") || "").split("?", 2) || [])[1];
    window.sessionStorage.setItem("adroll_dqs", a2);
    window.sessionStorage.setItem("adroll_flgs", window.navigator.joinAdInterestGroup ? "1" : "0");
  };
  h.prototype.set_suspended = function() {
    this._set_global("__adroll_data_suspended", true);
  };
  h.prototype.is_suspended = function() {
    return this._has_global("__adroll_data_suspended");
  };
  h.prototype.object_to_querystring = function(a2) {
    var b2 = null;
    if ("object" === typeof a2 && ("function" === typeof window.URLSearchParams && (b2 = new window.URLSearchParams(a2).toString(), "[object URLSearchParams]" === b2 && (b2 = null)), null === b2)) {
      var b2 = "", c;
      for (c in a2) a2.hasOwnProperty(c) && (b2 = b2 + "&" + encodeURIComponent(c) + "=" + encodeURIComponent(a2[c]));
      b2 = b2.substr(1);
    }
    return b2;
  };
  h.prototype._get_lex_timeout = function() {
    return 1e3;
  };
  h.prototype.is_ipv6 = function() {
    return (this._global("__adroll_consent_data") || {}).isipv6;
  };
  h.prototype._call_33across = function(a2) {
    function b2() {
      a2 && a2.call(c);
    }
    var c = this;
    if (true === this._ensure_global("__adroll_consent_is_gdpr", null)) b2();
    else {
      var d = (this._global("__adroll_consent_data") || {}).ipgeo || {}, e = (d.country_code || "").toLowerCase(), d = (d.region_name || "").toLowerCase();
      if ("us" !== e || "california" === d) b2();
      else if (e = navigator.userAgent.toLowerCase(), -1 === e.indexOf("safari/")) b2();
      else {
        if (-1 !== e.indexOf(" edg/")) {
          if ((e = e.match(/ edg\/([\d\.]+)/)) && 79 > parseFloat(e[1])) {
            b2();
            return;
          }
        } else if (-1 !== e.indexOf(" chrome/")) {
          if (!this.is_under_experiment("33lexchrome")) {
            b2();
            return;
          }
        } else if ((e = e.match(/ version\/([\d\.]+)/)) && 11 > parseFloat(e[1])) {
          b2();
          return;
        }
        this.if_under_experiment_js("block33a", function() {
          b2();
        }, function() {
          var d2 = c._ensure_global("adroll_adv_id", ""), e2 = c._ensure_global("adroll_pix_id", ""), d2 = c._srv("/lex/" + d2 + "/" + e2 + "?id=${PUBTOK}&pv=" + c.pv), d2 = "https://lex.33across.com/ps/v1/pubtoken/?pid=115&event=rtg&us_privacy=&rnd=<RANDOM>&ru=<URL>".replace("<RANDOM>", c.pv).replace("<URL>", encodeURIComponent(d2));
          window.adroll_lex_cb = a2;
          window.adroll_lex_to = window.setTimeout(function() {
            window.adroll_lex_to = null;
            window.adroll_lex_cb = null;
            b2();
          }, c._get_lex_timeout());
          c.add_script_element(d2);
        });
      }
    }
  };
  h.prototype.set_lex_id = function(a2) {
    window.adroll_lex_to && (window.clearTimeout(window.adroll_lex_to), window.adroll_lex_to = null);
    this.set_tpc("lx3", a2);
    this._set_webworker_vars();
    a2 = window.adroll_lex_cb;
    window.adroll_lex_cb = null;
    a2 && a2.call(this);
  };
  h.prototype._reg_lpq = function(a2, b2) {
    var c, d, e = [], g = {}, f = btoa(this.object_to_querystring(b2));
    if (!f) return "";
    for (c = 65; 91 > c; c++) e.push(String.fromCharCode(c));
    f = f.split("");
    e.push("-", "_", "	");
    f = f.reverse();
    e.splice(13, 0, "+", "/", "=");
    for (c = 0; c < e.length - 3; c++) d = e.concat(e)[c + e.length / 2], g[e[c]] = d, g[e[c].toLowerCase()] = d.toLowerCase();
    return (e = f.map(function(a3) {
      return g[a3] || a3;
    }).join("").trim()) ? a2 + "=" + e : "";
  };
  h.prototype._rand = function() {
    if (window.Uint32Array && (window.crypto || {}).getRandomValues) {
      var a2 = new Uint32Array(2);
      window.crypto.getRandomValues(a2);
      return parseFloat("0." + a2[0] + a2[1]);
    }
    this._randrngstate || (this._randrngstate = (/* @__PURE__ */ new Date()).getTime());
    this._randrngstate = (1103515245 * this._randrngstate + 12345) % 2147483648;
    return this._randrngstate / 2147483647;
  };
  var x = [], y = window.adroll_adv_id;
  y && 0 <= x.indexOf(y.substr(0, 1)) ? (window.__adroll_v1_to_v2_shim = true, window.adroll_version = "2.0", (function(a2, b2, c, d, e) {
    a2.__adroll_loaded = true;
    a2.adroll = a2.adroll || [];
    a2.adroll.f = ["setProperties", "identify", "track"];
    var g = "https://s.adroll.com/j/" + y + "/roundtrip.js";
    for (e = 0; e < a2.adroll.f.length; e++) a2.adroll[a2.adroll.f[e]] = a2.adroll[a2.adroll.f[e]] || /* @__PURE__ */ (function(b3) {
      return function() {
        a2.adroll.push([b3, arguments]);
      };
    })(a2.adroll.f[e]);
    c = b2.createElement("script");
    d = b2.getElementsByTagName("script")[0];
    c.async = 1;
    c.src = g;
    d.parentNode.insertBefore(
      c,
      d
    );
  })(window, document), window.adroll.track("pageView")) : window.__adroll = window.__adroll || new h();
})();
(function(a2) {
  a2.adroll_optout = false;
  true === a2.__adroll_v1_to_v2_shim ? a2.adroll_loaded = (a2.adroll_loaded || []).concat({ version: a2.adroll_version, ts: (/* @__PURE__ */ new Date()).getTime(), adroll_adv_id: a2.adroll_adv_id, adroll_pix_id: a2.adroll_pix_id }) : (a2.__adroll.store_adroll_loaded_record(a2.adroll_adv_id, a2.adroll_pix_id), "2.0" === a2.adroll_version ? a2.console && a2.console.debug && a2.console.debug("Both the NextRoll v1 and v2 pixel detected?") : (a2.adroll_ext_network = null, a2.adroll_callbacks = "undefined" === typeof a2.adroll_callbacks ? [] : a2.adroll_callbacks, a2.__adroll.render_pixel_code(a2.adroll_adv_id, a2.adroll_pix_id)));
})(window);
