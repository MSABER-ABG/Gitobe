/*! 20261220-16-RELEASE */
function _defineProperty(e, t, n) {
  return t in e ? Object.defineProperty(e, t, { value: n, enumerable: true, configurable: true, writable: true }) : e[t] = n, e;
}
function _typeof(e) {
  "@babel/helpers - typeof";
  return (_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
    return typeof e2;
  } : function(e2) {
    return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
  })(e);
}
!(function(e) {
  var t = "TFASC";
  t.indexOf("{jsScope}") > -1 && (t = "TRC"), e[t] || (e[t] = {});
})(window), (function(e, t) {
  e.TRC = e.TRC || {};
  var n = function e2() {
    return true;
  }, r = function n2(r2, i2, o2, a) {
    var s = r2 + "/" + encodeURIComponent(o2 || e.TRC.publisherId) + "/log/3/" + i2;
    return a && (s += "?" + t.TRCLogger.formatParams(a)), s;
  }, i = function t2(r2, i2, a, s) {
    var c, l = new (e.XDomainRequest || e.XMLHttpRequest)();
    return l.open(r2, i2), l.onload = "function" == typeof s ? s : n, l.onerror = n, l.ontimeout = n, l.onprogress = n, l.withCredentials = true, a && o(l, a), l;
  }, o = function e2(t2, n2) {
    for (var r2 in n2) n2.hasOwnProperty(r2) && t2.setRequestHeader(r2, n2[r2]);
  };
  e.TRC.TRCLogger = t.TRCLogger = { post: function n2(o2, a, s, c, l, u) {
    var f = r(o2, a, c, l), d = i("POST", f);
    u && "function" == typeof e.navigator.sendBeacon ? e.navigator.sendBeacon(f, t.TRCLogger.formatBeaconParams(s)) : (d.setRequestHeader && d.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"), d.send(t.TRCLogger.formatParams(s)));
  }, get: function e2(t2, n2, o2, a, s) {
    if (o2.headers) {
      var c = o2.headers;
      delete o2.headers;
    }
    var l = r(t2, n2, a, o2), u;
    i("GET", l, c, s).send();
  }, formatParams: function e2(t2) {
    var n2 = [];
    for (var r2 in t2) if (t2.hasOwnProperty(r2)) {
      var i2 = t2[r2];
      null !== i2 && "object" === _typeof(i2) && (i2 = JSON.stringify(i2)), n2.push(encodeURIComponent(r2) + "=" + encodeURIComponent(i2));
    }
    return n2.join("&");
  }, formatBeaconParams: function e2(t2) {
    var n2 = "", r2;
    for (var i2 in t2) if (t2.hasOwnProperty(i2)) {
      var o2 = t2[i2];
      null !== o2 && "object" === _typeof(o2) && (o2 = JSON.stringify(o2)), n2 += i2 + "=" + encodeURIComponent(o2) + "&";
    }
    return new Blob([n2.slice(0, -1)], { type: "application/x-www-form-urlencoded" });
  }, reportES: function e2(n2) {
    if (t && t.util && t.util.isPercentEnabled(TRCImpl.global, "enable-rbox-es-events")) {
      var r2 = TRCImpl && TRCImpl.global && TRCImpl.global["rbox-es-events-url"] || "https://vidanalytics.taboola.com/putes";
      r2 = r2 + "/" + n2.index;
      var i2 = { timestamp: (/* @__PURE__ */ new Date()).toISOString(), name: n2.name };
      for (var o2 in n2.data) i2[o2] = n2.data[o2];
      if ("function" == typeof navigator.sendBeacon) navigator.sendBeacon(r2, JSON.stringify(i2));
      else {
        var a = new XMLHttpRequest();
        a.open("POST", r2, true), a.send(JSON.stringify(i2));
      }
    }
  } };
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  if (t && !t.MessageDelayer) {
    var n = function n2(r2) {
      return function(n3) {
        var i2 = n3.detail, o2 = n3.type, a = "" + i2[this.groupingKeyName], s = this.delayedEventsMap[a], c = t.eventUtils.getDateNow();
        if (s) {
          this.timeoutHandles[a] && (clearTimeout(this.timeoutHandles[a]), this.timeoutHandles[a] = null);
          var l = [].concat(s);
          this.delayedEventsMap[a] = [];
          for (var u = 0; u < l.length; u++) {
            var f = l[u], d;
            r2(f.config).apply(e, [f.groupingKey, f.message, i2, o2, c - f.queueTime]);
          }
        }
      };
    }, r = n(function(e2) {
      return e2.successCallback;
    }), i = n(function(e2) {
      return e2.failCallback;
    }), o = function e2(t2, n2) {
      var r2 = "" + t2;
      this.timeoutHandles[r2] || (this.timeoutHandles[r2] = setTimeout(function() {
        this.timeoutHandles[r2] = null;
        var e3 = {};
        e3[this.groupingKeyName] = t2, i.call(this, { detail: e3, type: "dt" });
      }.bind(this), n2));
    };
    t.MessageDelayer = function(e2, n2, o2) {
      if (this.groupingKeyName = e2, this.delayedEventsMap = {}, this.timeoutHandles = {}, t.eventUtils.safeAddEventListener(n2, r.bind(this)), o2) for (var a = 0; a < o2.length; a++) t.eventUtils.safeAddEventListener(o2[a], i.bind(this));
    }, t.MessageDelayer.prototype = { constructor: t.MessageDelayer, delayMessage: function e2(n2, r2, i2) {
      var a = "" + n2;
      i2.failCallback = i2.failCallback || function() {
      }, this.delayedEventsMap[a] || (this.delayedEventsMap[a] = []), this.delayedEventsMap[a].push({ groupingKey: n2, message: r2, config: i2, queueTime: t.eventUtils.getDateNow() }), i2.timeoutInMillis && o.call(this, n2, i2.timeoutInMillis);
    } };
  }
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e) {
  e.TRC = e.TRC || {}, e.TRC.sharedObjects = e.TRC.sharedObjects || {}, e.TRC.sharedObjects.loadedScripts = e.TRC.sharedObjects.loadedScripts || {}, e.TRC.sharedObjects.loadedPixels = e.TRC.sharedObjects.loadedPixels || {};
})(window), (function(e, t, n) {
  !(function() {
    if ("function" == typeof e.CustomEvent) return false;
    function n2(e2, n3) {
      n3 = n3 || { bubbles: false, cancelable: false, detail: void 0 };
      var r = t.createEvent("CustomEvent");
      return r.initCustomEvent(e2, n3.bubbles, n3.cancelable, n3.detail), r;
    }
    n2.prototype = e.Event.prototype, e.CustomEvent = n2;
  })(), n.eventUtils = n.eventUtils || {}, n.eventUtils.dispatchEvent = n.eventUtils.dispatchEvent || function(e2, t2) {
    "function" == typeof CustomEvent && document.dispatchEvent(new CustomEvent(e2, { detail: t2 || {} }));
  }, n.eventUtils.safeAddEventListener = n.eventUtils.safeAddEventListener || function(e2, t2) {
    document.addEventListener(e2, function(e3) {
      try {
        t2.call(this, e3);
      } catch (e4) {
      }
    });
  }, n.eventUtils.safeAddEventListenerToWindow = n.eventUtils.safeAddEventListenerToWindow || function(e2, t2) {
    window.addEventListener(e2, function(e3) {
      try {
        t2.call(this, e3);
      } catch (e4) {
      }
    });
  }, n.eventUtils.getDateNow = n.eventUtils.getDateNow || function() {
    var e2, t2;
    if (Date.now) {
      if ("number" == typeof (e2 = Date.now())) return e2;
      if ("number" == typeof (t2 = Number(e2))) return t2;
    }
    return (/* @__PURE__ */ new Date()).getTime();
  }, n.eventUtils.hashString = n.eventUtils.hashString || function(e2) {
    var t2 = 0;
    if (0 == e2.length) return t2;
    for (var n2 = 0; n2 < e2.length; n2++) {
      var r;
      t2 = (t2 << 5) - t2 + e2.charCodeAt(n2), t2 &= t2;
    }
    return t2;
  }, n.sharedEvents = n.sharedEvents || { PAGE_VIEW: "TRK_TFA_PAGE_VIEW", REQUEST_ID_CREATED: "TRK_TFA_REQUEST_ID_CREATED", REQUEST_ID_CREATION_TIMEOUT: "TRK_TFA_REQUEST_ID_CREATION_TIMEOUT", REQUEST_ID_CREATION_ERROR: "TRK_TFA_REQUEST_ID_CREATION_ERROR", REQUEST_ID_CREATION_JS_ERROR: "TRK_TFA_REQUEST_ID_CREATION_JS_ERROR", INVALID_TRK_RESPONSE: "TRK_TFA_INVALID_TRK_RESPONSE" }, n.publisherIdType = n.publisherIdType || { NAME: "n", ID: "i" }, n.pageViewInitiator = n.pageViewInitiator || { TRK: "trk", TFA: "tfa" };
})(window, document, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  e._tfa = e._tfa || [], e._tfa.config || (e._tfa.TfaConfig = function() {
    this.configMap = {}, this.trackedElements = [];
  }, e._tfa.TfaConfig.prototype = { safeGet: function e2(t2, n, r) {
    var i, o, a;
    if (r && this.configMap[r]) i = "" + r;
    else {
      if (!this.firstPublisherId) return n;
      i = this.firstPublisherId;
    }
    try {
      return void 0 === (a = (o = this.configMap[i])[t2]) ? n : a;
    } catch (e3) {
      return n;
    }
  }, hasValidConfig: function e2() {
    return !!this.firstPublisherId;
  }, addConfig: function e2(t2, n) {
    "string" == typeof n || n instanceof String || (this.firstPublisherId || (this.firstPublisherId = t2), this.configMap["" + t2] = n);
  }, addTrackedElements: function e2(t2) {
    this.trackedElements = t2;
  } }, e._tfa.config = new e._tfa.TfaConfig(), e._taboola = e._taboola || []), e._tfa.config.addConfig(1973983, { "tfa:auto-event:enabled": true, "tfa:event-host-map": { "pre_d_eng_tb": "trc-events.taboola.com" }, "tfa:add-item-url:event-list": "*", "tfa:trk:is-unified-page-view": true, "eid:send-eid-encoded": true, "tfa-uid:send-ids-to-cds": false, "cds:send-uad-req": true, "cds:send-dnid-req": true, "tfa:get-publisher-id-from-baker": true, "tfa:trk:flc-enabled": true, "tfa:engagement:return-visits:is-enabled": true, "tfa:collect-eid-from-page": false, "eid-enabled": "false", "eid:tfa:common-eid-keywords": "help,support,contact,readme,test,info,reply,careers,spam,login,subscribe,feedback,reachus,customers,cookie,members", "tfa:trk:topics-enabled": true, "tfa:allow-cross-domain-tracking": true, "tfa:engagement:use-new-interval-calculation": true, "tfa:allow-codeless-tracking": true, "tfa:tfa-codeless-tracking:selector-matching-by-native-css": true, "tfa:tfa-codeless-tracking:advanced-matching": true, "tfa:codeless-domain-override": false, "tfa:search-click-id-in-query-string-prefix": "tbl" }), e._tfa.config.addTrackedElements([]);
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t, n) {
  "use strict";
  var r = e[n.jsScope], i = { map: function e2(t2, n2) {
    if ("function" == typeof Array.prototype.map) return n2.map(t2);
    for (var r2 = [], i2 = 0; i2 < n2.length; i2++) r2.push(t2(n2[i2], i2, n2));
    return r2;
  }, forEach: function e2(t2, n2) {
    if ("function" == typeof Array.prototype.forEach) return n2.forEach(t2);
    for (var r2 = 0; r2 < n2.length; r2++) t2(n2[r2], r2, n2);
  }, filter: function e2(t2, n2) {
    if ("function" == typeof Array.prototype.filter) return n2.filter(t2);
    for (var r2 = [], i2 = 0; i2 < n2.length; i2++) t2(n2[i2], i2, n2) && r2.push(n2[i2]);
    return r2;
  }, objKeys: Object.keys || (o = Object.prototype.hasOwnProperty, a = !{ toString: null }.propertyIsEnumerable("toString"), s = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"], c = s.length, function(e2) {
    if ("function" != typeof e2 && ("object" !== _typeof(e2) || null === e2)) throw new TypeError("Object.keys called on non-object");
    var t2 = [], n2, r2;
    for (n2 in e2) o.call(e2, n2) && t2.push(n2);
    if (a) for (r2 = 0; r2 < c; r2++) o.call(e2, s[r2]) && t2.push(s[r2]);
    return t2;
  }) }, o, a, s, c;
  n.networkMap && "string" != typeof n.networkMap || (n.networkMap = {});
  var l = null, u = null, f = null, d = null, p = {}, h = 0, g = false, v = "https://cdn.taboola.com/libtrc/static/topics/taboola-browsing-topics-trk.html", m = "requestTimeoutHandle", y = "requestId", S = "requestStatus", b = "trkRequestDone", E = 5e3, I = 2e3, C = "init", T = "pr", _ = "pud", w = "tto", k = "s", R = "f", O = "u", P = [w, R], A = [C, T, _], U = (($ = {})[r.publisherIdType.NAME] = "name", $[r.publisherIdType.ID] = "id", $), N = (function() {
    for (var e2 = {}, t2 = i.objKeys(n.networkMap), o2 = 0; o2 < t2.length; ++o2) {
      var a2;
      e2["" + n.networkMap[t2[o2]][U[r.publisherIdType.ID]]] = true;
    }
    return e2;
  })(), D = "gk", x = "dk", L = "TRK_RELEASE_DELAYED_REQUESTS_EVENT", M = (function() {
    var e2 = {};
    return e2[D] = x, e2;
  })(), j = new r.MessageDelayer(D, L), V = function e2(t2, n2) {
    F = F.loadTrc(n2.publisherId, n2.publisherIdType, n2.config, n2.requestData);
  }, B = { UNINITIALIZED: { loadTrc: function e2(t2, n2, r2, i2) {
    var o2 = Me();
    return ae(t2, n2, r2, i2), o2 ? B.USER_ID_SET : B.PENDING_USER_ID_SET;
  } }, PENDING_USER_ID_SET: { loadTrc: function e2(t2, n2, r2, i2) {
    return i2[S] = _, j.delayMessage(x, { publisherId: t2, publisherIdType: n2, config: r2, requestData: i2 }, { successCallback: V }), B.PENDING_USER_ID_SET;
  } }, USER_ID_SET: { loadTrc: function e2(t2, n2, r2, i2) {
    return ae(t2, n2, r2, i2), B.USER_ID_SET;
  } } }, F = B.UNINITIALIZED, K = (e.taboola_view_id || (e.taboola_view_id = (/* @__PURE__ */ new Date()).getTime()), e.taboola_view_id), G, $, H = function t2() {
    var i2 = function e2() {
    };
    i2.prototype.isCookieBannerOfProvider = function() {
      throw new Error("method isCookieBannerOfProvider must be implemented in subclasses.");
    }, i2.prototype.parseConsent = function() {
    }, i2.prototype.addListenerForConsentChange = function() {
    }, i2.prototype.isCookieBannerOpen = function() {
      return false;
    }, i2.prototype.version = "1";
    var o2 = function e2() {
    };
    (o2.prototype = Object.create(i2.prototype)).constructor = o2, o2.prototype.providerName = "TcfApi", o2.prototype.version = "2", o2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.__tcfapi && "function" == typeof e.__tcfapi;
    }, o2.prototype.addListenerForConsentChange = function() {
      e.__tcfapi("addEventListener", 2, function(e2, t3) {
        !t3 || "tcloaded" !== e2.eventStatus && "useractioncomplete" !== e2.eventStatus || q({ tcString: e2.tcString, gdprApplies: e2.gdprApplies, cmpStatus: 0 });
      });
    };
    var a2 = function e2() {
    };
    (a2.prototype = Object.create(i2.prototype)).constructor = a2, a2.prototype.providerName = "OneTrust", a2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.OnetrustActiveGroups && void 0 !== e.OneTrust;
    }, a2.prototype.parseConsent = function() {
      q({ consentData: e.OnetrustActiveGroups });
    }, a2.prototype.addListenerForConsentChange = function() {
      if (void 0 !== e.OneTrust.OnConsentChanged) {
        var t3 = function e2() {
          r.trk.parseCookieBannerConsent(a2.prototype);
        };
        e.OneTrust.OnConsentChanged(t3);
      }
    };
    var s2 = function e2() {
    };
    (s2.prototype = Object.create(i2.prototype)).constructor = s2, s2.prototype.providerName = "Didomi", s2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.Didomi;
    }, s2.prototype.parseConsent = function() {
      void 0 !== e.Didomi.getUserStatus && void 0 !== e.Didomi.getUserStatus().consent_string ? q({ tcString: e.Didomi.getUserStatus().consent_string }) : q(null);
    }, s2.prototype.addListenerForConsentChange = function() {
      e.didomiEventListeners = window.didomiEventListeners || [], e.didomiEventListeners.push({ event: "consent.changed", listener: function e2(t3) {
        r.trk.parseCookieBannerConsent(s2.prototype);
      } });
    }, s2.prototype.isCookieBannerOpen = function() {
      return void 0 !== e.Didomi.notice && void 0 !== e.Didomi.notice.isVisible && e.Didomi.notice.isVisible();
    };
    var c2 = function e2() {
    };
    (c2.prototype = Object.create(i2.prototype)).constructor = c2, c2.prototype.providerName = "Usercentrics", c2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.UC_UI;
    }, c2.prototype.parseConsent = function() {
      "function" == typeof e.UC_UI.areAllConsentsAccepted && "boolean" == typeof e.UC_UI.areAllConsentsAccepted() ? q({ consentData: e.UC_UI.areAllConsentsAccepted().toString() }) : q(null);
    };
    var l2 = function e2() {
    };
    (l2.prototype = Object.create(i2.prototype)).constructor = l2, l2.prototype.providerName = "Cookiebot", l2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.Cookiebot;
    }, l2.prototype.parseConsent = function() {
      void 0 !== e.Cookiebot.consent && "boolean" == typeof e.Cookiebot.consent.marketing ? q({ consentData: e.Cookiebot.consent.marketing.toString() }) : q(null);
    }, l2.prototype.addListenerForConsentChange = function() {
      if ("function" == typeof window.addEventListener) {
        var e2 = function e3(t3) {
          r.trk.parseCookieBannerConsent(l2.prototype);
        };
        window.addEventListener("CookiebotOnConsentReady", e2);
      }
    };
    var u2 = function e2() {
    };
    (u2.prototype = Object.create(i2.prototype)).constructor = u2, u2.prototype.providerName = "SourcePoint", u2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e._sp_;
    }, u2.prototype.addListenerForConsentChange = function() {
      "function" == typeof e._sp_.addEventListener ? window._sp_.addEventListener("onConsentReady", function(e2, t3, n2) {
        q("string" == typeof n2 ? { tcString: n2, cmpStatus: 0 } : "string" == typeof t3 ? { tcString: t3, cmpStatus: 0 } : null);
      }) : q(null);
    };
    var f2 = function e2() {
    };
    (f2.prototype = Object.create(i2.prototype)).constructor = f2, f2.prototype.providerName = "ConsentManager", f2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.cmpmngr && "function" == typeof e.__cmp;
    }, f2.prototype.parseConsent = function() {
      var t3 = e.__cmp("getCMPData");
      void 0 !== t3 && void 0 !== t3.consentstring && "" !== t3.consentstring ? q({ tcString: t3.consentstring, cmpStatus: 0 }) : q(null);
    }, f2.prototype.addListenerForConsentChange = function() {
      var t3 = function e2() {
        r.trk.parseCookieBannerConsent(f2.prototype);
      };
      e.__cmp("addEventListener", ["consent", t3, false, null]);
    };
    var d2 = function e2() {
    };
    (d2.prototype = Object.create(i2.prototype)).constructor = d2, d2.prototype.providerName = "Shopify", d2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.Shopify && void 0 !== e.Shopify.customerPrivacy;
    }, d2.prototype.parseConsent = function() {
      "function" == typeof e.Shopify.customerPrivacy.marketingAllowed ? q({ consentData: e.Shopify.customerPrivacy.marketingAllowed().toString() }) : q(null);
    }, d2.prototype.addListenerForConsentChange = function() {
      if ("function" == typeof window.addEventListener) {
        var e2 = function e3(t3) {
          r.trk.parseCookieBannerConsent(d2.prototype);
        };
        window.addEventListener("visitorConsentCollected", e2);
      }
    };
    var p2 = function e2() {
    };
    (p2.prototype = Object.create(i2.prototype)).constructor = p2, p2.prototype.providerName = "CookieYes", p2.prototype.isCookieBannerOfProvider = function() {
      return "function" == typeof e.getCkyConsent;
    }, p2.prototype.parseConsent = function() {
      var t3 = null;
      try {
        if (e.getCkyConsent && "function" == typeof e.getCkyConsent) {
          var n2 = e.getCkyConsent();
          if (n2 && n2.categories && "object" === _typeof(n2.categories)) {
            var r2 = n2.categories, i3;
            t3 = { consentData: (Object.keys(r2).length > 0 && Object.keys(r2).every(function(e2) {
              return true === r2[e2];
            })).toString() };
          }
        }
      } catch (e2) {
      }
      q(t3);
    };
    var h2 = function e2() {
    };
    (h2.prototype = Object.create(i2.prototype)).constructor = h2, h2.prototype.providerName = "CookieFirst", h2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.CookieFirst && void 0 !== e.CookieFirst.consent;
    }, h2.prototype.parseConsent = function() {
      var t3 = null;
      try {
        if (e.CookieFirst && e.CookieFirst.consent && "object" === _typeof(e.CookieFirst.consent)) {
          var n2 = e.CookieFirst.consent, r2;
          t3 = { consentData: (Object.keys(n2).length > 0 && Object.keys(n2).every(function(e2) {
            return true === n2[e2];
          })).toString() };
        }
      } catch (e2) {
      }
      q(t3);
    };
    var g2 = function e2() {
    };
    (g2.prototype = Object.create(i2.prototype)).constructor = g2, g2.prototype.providerName = "Klaro", g2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.klaroConfig || void 0 !== e.klaro;
    }, g2.prototype.parseConsent = function() {
      var t3 = null;
      try {
        if (e.klaro && "function" == typeof e.klaro.getManager) {
          var n2 = e.klaro.getManager();
          if (n2 && n2.consents && "object" === _typeof(n2.consents)) {
            var r2 = n2.consents, i3;
            t3 = { consentData: (Object.keys(r2).length > 0 && Object.keys(r2).every(function(e2) {
              return true === r2[e2];
            })).toString() };
          }
        }
      } catch (e2) {
      }
      q(t3);
    };
    var v2 = function e2() {
    };
    (v2.prototype = Object.create(i2.prototype)).constructor = v2, v2.prototype.providerName = "CookieScript", v2.prototype.isCookieBannerOfProvider = function() {
      return void 0 !== e.CookieScript;
    }, v2.prototype.parseConsent = function() {
      var t3 = null;
      try {
        if (e.CookieScript && e.CookieScript.instance && "function" == typeof e.CookieScript.instance.currentState) {
          var n2 = e.CookieScript.instance.currentState();
          t3 = n2 && "accept" === n2.action ? { consentData: "true" } : { consentData: "false" };
        }
      } catch (e2) {
      }
      q(t3);
    };
    var m2 = ["ad_storage"], y2 = function e2() {
    };
    (y2.prototype = Object.create(i2.prototype)).constructor = y2, y2.prototype.providerName = "Gtm", y2.prototype.isCookieBannerOfProvider = function() {
      return !!(e.dataLayer && "function" == typeof e.dataLayer.push || e.google_tag_data);
    }, y2.prototype.parseConsent = function() {
      function t3(e2, t4) {
        return e2 ? "granted" : t4 ? "denied" : null;
      }
      function r2(e2) {
        q("granted" === e2 ? { consentData: "true" } : "denied" === e2 ? { consentData: "false" } : null);
      }
      function i3(e2, n2) {
        for (var r3 = true, i4 = false, o4 = 0; o4 < n2.length; o4++) {
          var a4, s4 = e2[n2[o4]], c4 = s4 && s4.update;
          if (false === c4) {
            i4 = true, r3 = false;
            break;
          }
          true !== c4 && (r3 = false);
        }
        return t3(r3, i4);
      }
      function o3(e2, n2) {
        for (var r3 = true, i4 = false, o4 = 0; o4 < n2.length; o4++) {
          var a4, s4 = e2[n2[o4]];
          if ("denied" === s4) {
            i4 = true, r3 = false;
            break;
          }
          "granted" !== s4 && (r3 = false);
        }
        return t3(r3, i4);
      }
      function a3(e2) {
        for (var t4 = e2.length - 1; t4 >= 0; t4--) {
          var n2 = e2[t4];
          if (n2 && "consent" === n2[0] && "update" === n2[1] && n2[2] && "object" === _typeof(n2[2])) return n2[2];
        }
        return null;
      }
      try {
        var s3 = e._tfa.config.safeGet("tfa:trk:gtm-consent-fields", m2, n.bakedPublisherId), c3;
        if (e.google_tag_data && e.google_tag_data.ics && e.google_tag_data.ics.entries && null !== (c3 = i3(e.google_tag_data.ics.entries, s3))) return void r2(c3);
        if (e.dataLayer && e.dataLayer.length) {
          var l3 = a3(e.dataLayer);
          if (l3) return void r2(c3 = o3(l3, s3));
        }
      } catch (e2) {
      }
      q(null);
    }, y2.prototype.addListenerForConsentChange = function() {
      var t3 = e._tfa.config.safeGet("tfa:trk:gtm-consent-fields", m2, n.bakedPublisherId);
      e.google_tag_data && e.google_tag_data.ics && "function" == typeof e.google_tag_data.ics.addListener && e.google_tag_data.ics.addListener(t3, function() {
        r.trk.parseCookieBannerConsent(y2.prototype);
      });
    };
    var S2 = function e2() {
    };
    return S2.COOKIE_NAME = "aep_usuc_f", S2.CONSENT_FIELD = "ae_u_p_s", S2.CONSENT_VALUE = "2", S2.NON_CONSENT_VALUE = "1", (S2.prototype = Object.create(i2.prototype)).constructor = S2, S2.prototype.providerName = "AliExpress", S2.prototype.isCookieBannerOfProvider = function() {
      return null !== Se(S2.COOKIE_NAME);
    }, S2.prototype.parseConsent = function() {
      var e2 = Se(S2.COOKIE_NAME);
      if (e2) {
        for (var t3 = e2.split("&"), n2 = 0; n2 < t3.length; n2++) {
          var r2 = t3[n2].split("=");
          if (r2[0] === S2.CONSENT_FIELD) {
            var i3 = r2[1];
            return void q(i3 === S2.CONSENT_VALUE ? { consentData: "true" } : i3 === S2.NON_CONSENT_VALUE ? { consentData: "false" } : null);
          }
        }
        q(null);
      } else q(null);
    }, { "TcfApi,V2": new o2(), "OneTrust,V1": new a2(), "Didomi,V1": new s2(), "Usercentrics,V1": new c2(), "Cookiebot,V1": new l2(), "SourcePoint,V1": new u2(), "ConsentManager,V1": new f2(), "Shopify,V1": new d2(), "AliExpress,V1": new S2(), "CookieYes,V1": new p2(), "CookieFirst,V1": new h2(), "CookieScript,V1": new v2(), "Klaro,V1": new g2(), "GTMConsentMode,V1": new y2() };
  }, q = function e2(t2) {
    r.trk.cookieBannerConsent = t2;
  }, Q = function e2() {
    return r.trk.cookieBannerProvider && r.trk.cookieBannerConsent ? { cookieBannerConsent: r.trk.cookieBannerConsent, cookieBannerProvider: r.trk.cookieBannerProvider } : null;
  }, z = function e2() {
    return true === n.tfaContext;
  }, J = function e2() {
    try {
      localStorage.setItem("taboolaStorageDetection", "detect"), localStorage.removeItem("taboolaStorageDetection");
    } catch (e3) {
      return false;
    }
    return true;
  }, W = function e2(t2, n2, r2) {
    var i2 = t2.split(n2);
    return i2.slice(0, r2 - 1).concat(i2.length >= r2 ? i2.slice(r2 - 1).join(n2) : []);
  }, Y = function e2(t2) {
    if (!t2) throw new Error("Invalid URL!");
    this.href = t2;
    var n2 = W(t2, "#", 2);
    return this.hash = n2.length > 1 ? "#" + n2.pop() : "", t2 = n2[0], n2 = W(t2, "?", 2), this.search = n2.length > 1 ? "?" + n2.pop() : "", t2 = n2[0], n2 = W(t2, "://", 2), this.protocol = n2.length > 1 ? n2.shift() + ":" : "", t2 = n2[0], n2 = W(t2, "/", 2), this.pathname = n2.length > 1 ? "/" + n2.pop() : "/", t2 = n2[0], n2 = W(t2, "@", 2), this.auth = n2.length > 1 ? n2.shift() : "", t2 = n2[0], n2 = W(t2, ":", 2), this.port = n2.length > 1 ? parseInt(n2.pop()) : 0, this.host = n2[0], this;
  }, X = { "http:": 1, "https:": 1 };
  Y.prototype.toString = function(e2) {
    return (this.host ? this.protocol + "//" + (this.auth ? this.auth + "@" : "") + this.host + (this.port ? ":" + this.port : "") : "") + this.pathname + this.search + (e2 ? "" : this.hash || "");
  }, Y.prototype.switchProtocol = function(e2, t2) {
    var n2 = this instanceof Y ? this : new Y(this), r2;
    return X[e2] && (t2 && "https:" === n2.protocol || (n2.protocol = e2)), (r2 = n2.toString(false)).length > 1 ? r2 : "";
  }, Y.prototype.getParameter = function(e2) {
    for (var t2, n2 = (this instanceof Y ? this : new Y(this)).search.substr(1).split(/&/), r2 = 0; r2 < n2.length; r2++) {
      var i2 = n2[r2].split(new RegExp("="), 2);
      if (unescape(i2[0]) === e2) return unescape(i2[1]);
    }
    return null;
  };
  var Z = { states: { ABP_DETECTION_DISABLED: -2, ABP_NOT_DETECTED: 0, ABP_DETECTED: 1 }, createBlockDetectionDiv: function e2(n2) {
    var r2 = t.createElement("div");
    return r2.className = n2, r2.style.fontSize = "initial", r2.appendChild(t.createTextNode(".")), t.documentElement.appendChild(r2), r2;
  }, isBlockDetectedOnDiv: function e2(t2) {
    return !t2.offsetHeight;
  }, isBlockDetectedOnClassNames: function e2(n2) {
    var r2, i2 = n2.length, o2;
    for (r2 = 0; r2 < i2; r2++) if (n2[r2]) {
      o2 = this.createBlockDetectionDiv(n2[r2]);
      try {
        if (this.isBlockDetectedOnDiv(o2)) return true;
      } catch (e3) {
      } finally {
        t.documentElement.removeChild(o2);
      }
    }
    return false;
  }, getBlockedState: function e2(t2) {
    return ke() || Re() ? this.states.ABP_NOT_DETECTED : t2 && this.isBlockDetectedOnClassNames(t2) ? this.states.ABP_DETECTED : this.states.ABP_NOT_DETECTED;
  } }, ee = function e2(t2, n2) {
    for (var r2 = i.objKeys(t2), o2 = 0; o2 < r2.length; o2++) {
      var a2 = r2[o2];
      n2.push([a2, t2[a2]]);
    }
  }, te = function e2(t2) {
    r[t2.callbackName] = function() {
    }, t2.newScriptElement.parentNode && t2.newScriptElement.parentNode.removeChild(t2.newScriptElement), t2.newScriptElement = null, delete t2.newScriptElement;
  }, ne = function t2(n2) {
    te(n2), n2[S] = w, n2.isMediaRequest || (e.TRC.trkRequestStatus = false), F === B.PENDING_USER_ID_SET && (F = B.UNINITIALIZED), n2[b] ? r.eventUtils.dispatchEvent(r.sharedEvents.INVALID_TRK_RESPONSE, { publisherId: n2.publisherId }) : r.eventUtils.dispatchEvent(r.sharedEvents.REQUEST_ID_CREATION_TIMEOUT, { publisherId: n2.publisherId }), ue();
  }, re = function e2(n2, r2, i2, o2) {
    var a2 = t.getElementsByTagName("script")[0], s2 = t.createElement("script");
    return s2.type = "text/javascript", s2.src = n2, s2.charset = "UTF-8", i2 ? s2.setAttribute("defer", "defer") : o2 && s2.setAttribute("async", "async"), "function" == typeof r2 && (s2.addEventListener ? (s2.addEventListener("load", r2, false), s2.addEventListener("error", r2, false)) : s2.onreadystatechange = function() {
      "loaded" !== s2.readyState && "complete" !== s2.readyState || r2.apply(s2);
    }), a2.parentNode.insertBefore(s2, a2), s2;
  }, ie = function e2(t2, n2, r2, i2) {
    var o2 = { publisherId: t2, isMediaRequest: r2.isMediaRequest, isUnifiedPageView: r2.isUnifiedPageView, publisherIdType: n2, callbackName: "trkCallback" + (0 === h ? "" : h), metadata: i2 };
    return o2[S] = C, p[t2] || (p[t2] = []), p[t2].push(o2), ++h, o2;
  }, oe = function e2(t2) {
    return function() {
      ne(t2);
    };
  }, ae = function t2(r2, i2, o2, a2) {
    var s2 = n.rboxTrcProtocol + "//trc.taboola.com/" + r2 + "/trc/3/json?tim=" + (/* @__PURE__ */ new Date()).getTime() + "&data=" + encodeURIComponent(JSON.stringify(ce(a2))) + "&pubit=" + i2, c2 = o2.isMediaRequest ? e._tfa.config.safeGet("tfa:trk:tracking-request-timeout", I, r2) : E;
    a2[S] = T, a2[m] = e.setTimeout(oe(a2), c2), a2.newScriptElement = re(s2, function() {
      a2[b] = true;
    });
  }, se = function e2(t2) {
    return function(e3) {
      fe(t2, e3);
    };
  }, ce = function e2(t2) {
    return r[t2.callbackName] = se(t2), Ie(t2);
  }, le = function e2(t2) {
    var n2 = p[t2 = "" + t2];
    return n2 && n2.length > 0 ? n2[n2.length - 1] : null;
  }, ue = function e2() {
    r.eventUtils.dispatchEvent(L, M);
  }, fe = function t2(i2, o2) {
    if (e.clearTimeout(i2[m]), o2 && o2.trc) {
      if (o2.trc.ui ? (o2.trc["DNT"] && "TRUE" === o2.trc["DNT"].toUpperCase() ? localStorage.removeItem("taboola global:user-id") : o2.trc["cm"] || localStorage.setItem("taboola global:user-id", o2.trc["ui"]), F = B.USER_ID_SET) : F = B.UNINITIALIZED, o2.trc.sd && !o2.trc["cm"] && localStorage.setItem(i2.publisherId + ":session-data", o2.trc["sd"]), o2.trc["vl"] && o2.trc["vl"].length) {
        var a2 = o2.trc["vl"][0].ri;
        i2.isMediaRequest || (e.TRC.events_ri = a2), i2[y] = a2, i2[S] = k, r.eventUtils.dispatchEvent(r.sharedEvents.REQUEST_ID_CREATED, { publisherId: i2.publisherId, requestId: a2 });
      }
      i2.isMediaRequest && r.trk.rboxNotLoaded() && (o2.trc.stp && r.trk.loadPixels(o2.trc.stp), o2.trc.jst && r.trk.loadScriptTags(o2.trc.jst)), r.privacySandbox && r.privacySandbox.isProtectedAudienceSupported() && i2.isMediaRequest && o2.trc.ig && r.privacySandbox.joinInterestGroupsInIframe(o2.trc.ig);
    }
    i2[S] !== k && (i2[S] = R, r.eventUtils.dispatchEvent(r.sharedEvents.REQUEST_ID_CREATION_ERROR, { publisherId: i2.publisherId })), i2.isMediaRequest || (e.TRC.trkRequestStatus = !(P.indexOf(i2[S]) >= 0)), e.TRC.alertVVResponseLoaded && e.TRC.alertVVResponseLoaded(n.tblVersion), te(i2), ue();
  }, de = (function() {
    var e2, t2 = function e3() {
      try {
        return decodeURI(top.window.document.referrer);
      } catch (e4) {
      }
      return null;
    }, n2 = /https?:\/\/\w+\.taboola(?:syndication)?\.com/, r2 = function e3(t3) {
      return n2.test(t3) ? t3.split("?")[0] : t3.substr(0, 400);
    }, i2, o2 = [function e3() {
      for (var t3 = document.head.getElementsByTagName("link"), n3 = 0; n3 < t3.length; n3++) if ("referrer" === t3[n3].rel) return t3[n3].href;
      return null;
    }, function e3() {
      var n3 = t2();
      return n3 ? r2(n3) : null;
    }], a2 = function e3() {
      for (var e4, t3 = 0; !e4 && t3 < o2.length; t3++) e4 = o2[t3].call(this);
      return e4;
    };
    return a2.innerExtractReferrerFromTopMostReferrer = r2, a2;
  })(), pe = function e2() {
    var t2 = d;
    return t2 || (t2 = de()), t2;
  }, he = function e2(t2) {
    var n2;
    if (t2) {
      try {
        n2 = Y.prototype.getParameter.call(window.location.href, "cnsntstr");
      } catch (e3) {
      }
      n2 && (t2.tcs = n2, t2.ga = true, t2.cmps = 5), t2.ad = { sdkd: { os: "AMP", osv: 1, sdkt: "Taboola AMP Driver", sdkv: "1" } };
    }
  }, ge = function t2() {
    if (G) return G;
    var n2 = 400, r2;
    return (G = e.location.search).length > n2 && (r2 = G.substring(0, n2 - 1), G = r2.substring(0, r2.lastIndexOf("&"))), G;
  }, ve = function e2(t2) {
    var n2 = Se("usprivacy");
    if ("function" == typeof __uspapi) try {
      __uspapi("getUSPData", 1, function(e3, r2) {
        r2 && e3 ? t2(e3.uspString) : n2 && t2(n2);
      });
    } catch (e3) {
      throw n2 && t2(n2), new Error("Error while calling __uspapi for getUSPData");
    }
    else n2 && t2(n2);
  };
  function me(e2, t2, n2) {
    if (t2) {
      try {
        window.__gpp("removeEventListener", function() {
        }, e2.listenerId);
      } catch (e3) {
      }
      n2(e2);
    }
  }
  var ye = function e2(t2) {
    if ("function" == typeof t2) try {
      var n2 = function e3(n3, r2) {
        me(n3, r2, t2);
      };
      window.__gpp("addEventListener", n2);
    } catch (e3) {
    }
  }, Se = function e2(t2) {
    var n2 = t2 + "=", r2 = "; " + document.cookie;
    if (r2) {
      for (var i2 = r2.split(";"), o2 = 0; o2 < i2.length; o2++) for (var a2 = i2[o2]; " " === a2.charAt(0); ) if (0 === (a2 = a2.substring(1, a2.length)).indexOf(n2)) return a2.substring(n2.length, a2.length);
    }
    return null;
  }, be = function t2(o2, a2) {
    var s2 = {}, c2 = o2.metadata, l2 = o2.publisherId, u2 = e._tfa.config.safeGet("tfa:trk:should-send-media-data", true, l2), f2 = e._tfa.config.safeGet("tfa:trk:media-data-param-name", "mpvd", l2), d2 = e._tfa.config.safeGet("tfa:trk:unified-page-view-param-name", "supv", l2), p2 = {}, h2;
    return e._tfa.config.safeGet("tfa:trk:collect-cookie-banner-consent:enabled", true, n.bakedPublisherId) && (p2 = r.trk.parseCookieBanner()) && (a2.cbp = p2.cookieBannerProvider.providerName, a2.cbpv = p2.cookieBannerProvider.version, p2.cookieBannerConsent.tcString && e._tfa.config.safeGet("tfa:trk:send-tc-string:enabled", true, n.bakedPublisherId) ? (a2.tcs = p2.cookieBannerConsent.tcString, p2.cookieBannerConsent.gdprApplies && (a2.ga = p2.cookieBannerConsent.gdprApplies), p2.cookieBannerConsent.cmpStatus && (a2.cmps = p2.cookieBannerConsent.cmpStatus)) : p2.cookieBannerConsent.consentData && (a2.cbcd = p2.cookieBannerConsent.consentData)), i.forEach(function(e2) {
      var t3 = c2[e2];
      a2.hasOwnProperty(e2) && t3 === a2[e2] || (s2[e2] = t3);
    }, i.objKeys(c2)), o2.isUnifiedPageView && (s2[d2] = true), u2 && (a2[f2] = s2), e._tfa.config.safeGet("tfa:trk:collect-ccpa", true, n.bakedPublisherId) && ve(function(e2) {
      a2.ccpa = e2;
    }), e._tfa.config.safeGet("tfa:trk:collect-gpp", false, n.bakedPublisherId) && ye(function(e2) {
      e2 && (a2.cmpStatus = 0, a2.applicableSections = e2.pingData.applicableSections, a2.gppString = e2.pingData.gppString);
    }), r.privacySandbox && r.privacySandbox.isProtectedAudienceSupported() && (a2.pa = { su: true }, a2.psb = true), a2;
  }, Ee = function t2(r2) {
    var i2 = n.jsScope + "." + r2.callbackName, o2 = Z.getBlockedState(["banner_ad", "sponsored_ad"]);
    return { id: ~~(1e3 * Math.random()), ii: _e(r2), it: xe(e._taboola), sd: Le(r2.publisherId), ui: Me(), vi: K, cv: n.tblVersion, uiv: "default", u: je(), e: pe(), cb: i2, qs: ge(), r: [{ li: "rbox-tracking", s: 0, uim: "rbox-tracking:pub=" + n.bakedPublisherName + ":abp=" + o2, uip: "rbox-tracking", orig_uip: "rbox-tracking" }] };
  }, Ie = function e2(t2) {
    var n2 = Ee(t2);
    return ke() && he(n2), t2.isMediaRequest && (n2 = be(t2, n2)), n2;
  }, Ce = function e2(t2) {
    for (var n2 = 0; n2 < t2.length; ++n2) for (var r2 = t2[n2], o2 = i.objKeys(r2), a2 = 0; a2 < o2.length; ++a2) {
      var s2 = o2[a2], c2 = r2[s2];
      if ("unknown" !== c2) switch ("auto" === c2 && (c2 = ""), s2) {
        case "video":
          l = c2;
          break;
        case "url":
          f = c2;
          break;
        case "article":
        case "category":
        case "home":
        case "search":
        case "photo":
        case "other":
        case "content_hub":
          u = c2;
          break;
        case "ref_url":
          d = c2;
      }
    }
  }, Te = function t2(n2) {
    if (n2) {
      var i2 = r.trk.getPublisherRequestId(n2);
      if (i2) return i2;
    }
    return e.TRC.events_ri;
  }, _e = function e2(t2) {
    var r2 = null;
    return l || "" === l ? r2 = l : (u || "" === u) && (r2 = u), ("" === r2 || t2.isMediaRequest) && (r2 = Pe("item-id", n.normalizeItemId, n.prenormalizeIdRules)), r2;
  }, we = function e2(t2, n2, r2) {
    var o2;
    if (!r2) return n2;
    i.forEach(function(e3) {
      var t3 = n2.search(e3);
      t3 >= 0 && (n2 = n2.substr(0, t3));
    }, r2["truncate-at"] || []);
    for (var a2 = new Y(n2), s2 = i.objKeys(r2), c2 = 0; c2 < s2.length; ++c2) {
      var l2 = s2[c2];
      if (r2[l2]) switch (l2) {
        case "host":
          delete a2.host;
          break;
        case "trailing-dirsep":
          for (; "/" === a2.pathname.substr(a2.pathname.length - 1); ) a2.pathname = a2.pathname.substr(0, a2.pathname.length - 1);
          break;
        case "query":
          var u2 = [], f2 = a2.search.replace(/^\?/, "").split("&");
          "string" == typeof (o2 = r2[l2]) && (o2 = new RegExp(o2));
          var d2 = o2 instanceof Array ? function(e3) {
            for (var t3 = 0; t3 < o2.length; t3++) if (e3 === o2[t3]) return true;
            return false;
          } : o2 instanceof RegExp ? o2.test.trcBind(o2) : function() {
            return false;
          };
          f2.forEach(function(e3) {
            d2(decodeURIComponent(e3.split("=")[0])) && u2.push(e3);
          }), a2.search = (u2.length ? "?" : "") + u2.join("&");
          break;
        case "fragment":
          var p2 = a2.hash.replace(/^#/, "");
          "string" == typeof (o2 = r2[l2]) && (o2 = new RegExp(o2)), a2.hash = "", o2 instanceof RegExp && o2.test(p2) ? a2.hash = "#" + p2 : o2 instanceof Array && o2.forEach(function(e3) {
            p2.search(e3) >= 0 && (a2.hash = "#" + p2);
          });
      }
    }
    return a2.pathname || (a2.pathname = "/"), "item-id" === t2 ? a2.toString().toLowerCase() : a2.toString();
  }, ke = function e2() {
    return Oe(pe(), "ampproject.net");
  }, Re = function e2() {
    return Oe(pe(), "instantarticles.fb.com");
  }, Oe = function e2(t2, n2) {
    try {
      return void 0 !== t2 && void 0 !== n2 && t2.indexOf(n2) > 0;
    } catch (e3) {
      return false;
    }
  }, Pe = function e2(t2, r2, i2) {
    var o2 = ["paramUrl", "meta", "canonical", "og", "location"], a2 = { paramUrl: Ae, canonical: Ue, og: Ne, location: De }, s2 = n.urlExtractOrder && Array.isArray(n.urlExtractOrder) ? n.urlExtractOrder : o2, c2 = 0, u2, f2, d2, p2 = "", h2 = function e3(t3, n2) {
      return we.call(this, t3, n2, i2);
    };
    for (s2.push("location"); c2 < s2.length && (!p2 || /^\s*$/.test(p2)); ) f2 = s2[c2], p2 = (u2 = a2[s2[c2]]) ? u2.call(null, t2, h2) : null, c2++;
    return "item-url" === t2 && f2 === Ae ? p2 : (d2 = f2 !== De, p2 = "function" == typeof r2 ? r2.call(this, p2, l ? "video" : "text", d2) : p2);
  }, Ae = function e2(t2, n2) {
    return !f || "item-id" !== t2 && "item-url" !== t2 ? null : n2.call(this, t2, r.trk.encodeItemUrlIfNeeded(f));
  }, Ue = function e2(n2, i2) {
    for (var o2 = t.head.getElementsByTagName("link"), a2 = 0; a2 < o2.length; a2++) if ("canonical" === o2[a2].rel && o2[a2].href) return i2.call(this, n2, r.trk.encodeItemUrlIfNeeded(o2[a2].href));
    return null;
  }, Ne = function e2(n2, i2) {
    for (var o2 = t.head.getElementsByTagName("meta"), a2 = 0; a2 < o2.length; a2++) if ("og:url" === o2[a2].getAttribute("property") && o2[a2].content.length > 5) return i2.call(this, n2, r.trk.encodeItemUrlIfNeeded(o2[a2].content));
    return null;
  }, De = function t2(n2, r2) {
    var o2 = function t3() {
      var n3 = e.location, r3 = i.filter(function(e2) {
        return 0 !== e2.search("trc_") && "taboola-debug" !== e2;
      }, n3.search.replace(/^\?/, "").split("&")).join("&");
      return n3.origin + n3.pathname + "?" + r3;
    };
    return r2.call(this, n2, o2());
  }, xe = function e2(t2) {
    try {
      var n2 = i.objKeys(t2[0]);
      for (var r2 in n2) switch (n2[r2]) {
        case "home":
          return "home";
        case "category":
          return "category";
        case "text":
        case "article":
          return "text";
        case "search":
          return "search";
        case "photo":
          return "photo";
        case "other":
          return "other";
        case "content_hub":
          return "content_hub";
        case "video":
        default:
          return "video";
      }
    } catch (e3) {
      return "video";
    }
  }, Le = function e2(t2) {
    return localStorage.getItem(t2 + ":session-data");
  }, Me = function e2() {
    return localStorage.getItem("taboola global:user-id");
  }, je = function e2() {
    return Pe("item-url", n.normalizeItemUrl, n.prenormalizeUrlRules);
  }, Ve = function e2(t2) {
    for (var n2, r2 = /^(.*\/libtrc\/.+\/)(?:(?:trk)|(?:tfa))\.js(?:\?(.*))?$/, i2 = 0; i2 < t2.length; i2++) if (n2 = t2[i2].src.match(r2)) return n2[1];
  }, Be = function e2() {
    for (var n2 = Ve(t.getElementsByTagName("script")), r2 = [{ key: "?", index: 0 }, { key: "://", index: 1 }, { key: "//", index: 1 }, { key: "/", index: 0 }], i2 = 0, o2 = r2.length, a2 = n2, s2; i2 < o2; i2++) a2 = (s2 = W(a2, r2[i2].key, 2)).length > 1 ? s2[r2[i2].index] : s2[0];
    return a2;
  }, Fe = function t2() {
    if (!e.TRC.AdServerManager) {
      var r2 = Be();
      e.TRC.VVReady = Ke, re("//" + r2 + "/libtrc/vv." + n.tblVersion + ".js");
    }
  }, Ke = function t2() {
    e.TRC.adManager = new e.TRC.AdServerManager(n.vvConfig, n.tblVersion), e.TRC.adManager.startVV().then(function() {
      e.TRC.adManager.run();
    });
  }, Ge = function e2(t2, n2) {
    return t2 ? t2[n2] : t2;
  }, $e = function e2(t2, n2, r2) {
    if (0 === i.objKeys(r2).length || N["" + t2]) return t2;
    var o2 = document.createElement("a");
    o2.href = f;
    var a2 = (o2.host || location.host).toLowerCase(), s2 = (o2.href || location.href).toLowerCase(), c2 = U[n2], l2 = Ge(r2[a2], c2), u2 = "/", d2 = ["m", "mobile", "www2", "www3"], p2 = [], h2, g2, v2, m2, y2;
    if (!l2) {
      for (ee(r2, p2), p2.sort(function(e3, t3) {
        return e3[0].length > t3[0].length ? -1 : e3[0].length < t3[0].length ? 1 : 0;
      }), h2 = 0, g2 = p2.length; h2 < g2; h2++) if ((v2 = p2[h2][0].toLowerCase()).indexOf(u2) > 0) {
        if (s2.match(v2)) {
          l2 = Ge(p2[h2][1], c2);
          break;
        }
        if (v2.indexOf("www.") > -1 && s2.match(v2.replace("www.", ""))) {
          l2 = Ge(p2[h2][1], c2);
          break;
        }
      } else if (a2.match(v2)) {
        l2 = Ge(p2[h2][1], c2);
        break;
      }
      if (!l2 && a2.indexOf("www.") < 0) {
        for (h2 = 0, g2 = d2.length; h2 < g2 && (m2 = new RegExp("(https://|http://|^)" + d2[h2] + "."), y2 = a2.replace(m2, "www."), !(l2 = Ge(r2[y2], c2))); h2++) ;
        l2 || (l2 = Ge(r2[y2 = "www." + a2], c2));
      }
    }
    return l2 || "unknown-site-on-" + t2;
  }, He = function e2(t2, n2, r2) {
    var i2 = le(t2);
    return i2 ? n2.call(this, i2[S]) : r2;
  }, qe = function e2(t2, n2, i2) {
    var o2, a2, s2 = [];
    try {
      if (!Array.isArray(t2)) return;
      for (a2 = 0; a2 < t2.length; a2++) (o2 = t2[a2]) && !n2[o2] && (n2[o2] = true, o2 = Y.prototype.switchProtocol.call(o2, r.trk.rboxTrcProtocol()), s2.push(i2(o2)));
      return s2;
    } catch (e3) {
    }
  };
  e.TRC = e.TRC || {}, e.TRC.trk = r.trk = e.TRC.trk || { init: function t2() {
    r.trk.parseCookieBanner(), e.TRC.utm && !z() || (z() || g || (e.TRC._getGlobalRequestId = Te, e.TRC._getItemId = _e, e.TRC._getItemType = xe, g = true), e.TRC.hasTrk ? z() || r.trk.execute() : e._tfa && !e._tfa.config.hasValidConfig() || (r.hasTrk = true, J() && (r.eventUtils.safeAddEventListener(r.sharedEvents.PAGE_VIEW, function(t3) {
      try {
        var i2 = t3.detail, o2 = i2.publisherIdType, a2 = i2.accountId, s2 = i2.pageViewInitiator, c2 = i2.isUnifiedPageView, l2 = s2 === r.pageViewInitiator.TFA, u2 = i2.metadata, f2, d2;
        if (Ce(e._taboola), l2) {
          if (e._tfa.config.safeGet("tfa:trk:prevent-concurrent-requests", true, a2) && r.trk.isRequestProcessing(a2)) return;
          e._tfa.config.safeGet("tfa:trk:network-solution-enabled", false, a2) && (a2 = $e(a2, o2, n.networkMap));
        }
        d2 = ie(a2, o2, f2 = { pageViewInitiator: s2, isMediaRequest: l2, isUnifiedPageView: c2 }, u2), F = F.loadTrc(a2, o2, f2, d2);
      } catch (t4) {
        r.eventUtils.dispatchEvent(r.sharedEvents.REQUEST_ID_CREATION_JS_ERROR, { publisherId: a2 });
      }
    }), z() || r.trk.execute(), n.enableVV && Fe())));
  }, execute: function t2() {
    var i2 = r.publisherIdType.NAME, o2 = $e(n.bakedPublisherName, i2, n.networkMap);
    r.eventUtils.dispatchEvent(r.sharedEvents.PAGE_VIEW, { accountId: o2, publisherIdType: i2, pageViewInitiator: r.pageViewInitiator.TRK }), e.TRC.publisherId = e.TRC.publisherId || o2;
  }, getRequestStatus: function e2(t2) {
    var n2 = le(t2);
    return n2 ? n2[S] : O;
  }, isRequestProcessing: function e2(t2) {
    return He(t2, function(e3) {
      return A.indexOf(e3) > -1;
    }, false);
  }, hasRequestEnded: function e2(t2) {
    return He(t2, function(e3) {
      return P.indexOf(e3) > -1 || !(A.indexOf(e3) > -1);
    }, false);
  }, getPublisherRequestId: function e2(t2) {
    var n2 = le(t2);
    return n2 && n2[S] === k ? n2[y] : null;
  }, getPublisherSessionData: function e2(t2) {
    var n2 = Le(t2);
    return n2 || null;
  }, getViewId: function e2() {
    return K;
  }, getReferrer: de, getCcpaParam: function e2(t2) {
    return ve(t2);
  }, getGppParam: function e2(t2) {
    return ye(t2);
  }, COOKIE_BANNER_MAP: H(), parseCookieBanner: function e2() {
    var t2, n2;
    try {
      return (n2 = Q()) ? n2 : null === (t2 = r.trk.parseCookieBannerProvider()) ? null : (r.trk.parseCookieBannerConsent(t2), Q());
    } catch (e3) {
      return null;
    }
  }, parseCookieBannerProvider: function e2() {
    var t2, n2;
    if (r.trk.cookieBannerProvider) return r.trk.COOKIE_BANNER_MAP[r.trk.cookieBannerProvider.providerName + ",V" + r.trk.cookieBannerProvider.version];
    for (n2 in r.trk.COOKIE_BANNER_MAP) if (r.trk.COOKIE_BANNER_MAP.hasOwnProperty(n2) && (t2 = r.trk.COOKIE_BANNER_MAP[n2]).isCookieBannerOfProvider()) return r.trk.cookieBannerProvider = { providerName: t2.providerName, version: t2.version }, t2.addListenerForConsentChange(), t2;
    return null;
  }, parseCookieBannerConsent: function e2(t2) {
    try {
      t2.isCookieBannerOpen() || t2.parseConsent();
    } catch (e3) {
    }
  }, loadPixels: function t2(n2) {
    try {
      return qe(n2, e.TRC.sharedObjects.loadedPixels, function(e2) {
        var t3 = new Image();
        return t3.src = e2, t3;
      });
    } catch (e2) {
    }
  }, loadScriptTags: function t2(n2) {
    try {
      return qe(n2, e.TRC.sharedObjects.loadedScripts, function(e2) {
        return re(e2, null, null, true);
      });
    } catch (e2) {
    }
  }, rboxNotLoaded: function t2() {
    return !(e.TRC && e.TRC.utm);
  }, rboxTrcProtocol: function e2() {
    return n.rboxTrcProtocol;
  }, hasSuperUTFSeq: function e2(t2) {
    for (var n2 = t2.split("").map(function(e3) {
      return e3.charCodeAt(0);
    }), i2 = 0, o2 = 0; o2 < n2.length; o2++) {
      if (r.trk.isSuperUTF(n2[o2]) || (i2 = 0), i2 >= 3) return true;
      i2++;
    }
    return false;
  }, isSuperUTF: function e2(t2) {
    var n2;
    return t2 > 1200;
  }, encodeItemUrlIfNeeded: function e2(t2) {
    try {
      if (r.trk.hasSuperUTFSeq(t2)) return encodeURI(t2);
    } catch (e3) {
    }
    return t2;
  }, getItemUrl: je }, z() && !e._tfa.config.safeGet("tfa:trk:enabled", true, n.bakedPublisherId) || r.trk.init();
})(window, document, { bakedPublisherId: 1973983, bakedPublisherName: "taboolaaccount-richellepaynecactusglobalcom", tblVersion: "20261220-16-RELEASE", normalizeItemId: function(itemid, type, canon) {
  if (!canon && type == "text" && typeof itemid == "string" && itemid.search(new RegExp("^https?://")) == 0) itemid = itemid.replace(/\?.*/, "", false);
  return itemid.toLowerCase();
}, prenormalizeIdRules: { "host": true, "fragment": "^(/video/|!)", "query": ["p", "id"], "truncate-at": ["search.searchcompletion.com", "org.mozilla.javascript.undefined"], "trailing-dirsep": true }, prenormalizeUrlRules: false, normalizeItemUrl: function(itemurl, type, canon) {
  return itemurl;
}, urlExtractOrder: null, networkMap: {}, vvConfig: null, enableVV: false, rboxTrcProtocol: "https:", tfaContext: true, jsScope: "TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC" }), (function(e, t) {
  e._tfa = e._tfa || [], t.useStorageDetection = e.TRC.useStorageDetection = e.TRC.useStorageDetection || true, t.text = t.text || {}, t.text.lsplit = t.text.lsplit || function(e2, t2, n2) {
    var r = e2.split(t2);
    return r.slice(0, n2 - 1).concat(r.length >= n2 ? r.slice(n2 - 1).join(t2) : []);
  }, t.tfaUtil = t.tfaUtil || {}, t.tfaUtil.safeAddParam = t.tfaUtil.safeAddParam || function(e2, t2, n2) {
    var r, i;
    n2 && t2 && e2 && (r = encodeURIComponent(e2), i = encodeURIComponent(t2), n2.push(r + "=" + i));
  }, t.tfaUtil.getParameterByName = t.tfaUtil.getParameterByName || function(e2, t2) {
    if (!t2 || !e2) return null;
    e2 = e2.replace(/[\[\]]/g, "\\$&");
    var n2, r = new RegExp("[?&]" + e2 + "(=([^&#]*)|&|#|$)").exec(t2);
    return r ? r[2] ? decodeURIComponent(r[2].replace(/\+/g, " ")) : "" : null;
  }, t.cnxUtil = t.cnxUtil || {}, t.cnxUtil.CNX_CLICK_ID_KEY = "cnxclid", t.cnxUtil.TBLA_CNX_ROI_COOKIE_NAME = "tbla_cnx_roi", t.cnxUtil.CNX_TRACKER_ID_SEPARATOR = "~", t.cnxUtil.CNX_TRACKER_IDS_TO_KEEP = 3, t.cnxUtil.getCnxClickId = function() {
    var n2 = t.tfaPageManager, r = e._tfa || {}, i = !r.config || !r.config.safeGet || r.config.safeGet("tfa:ecomm:setTblacnxclidCookie", true), o = t.tfaUtil.getParameterByName(t.cnxUtil.CNX_CLICK_ID_KEY, e.location.href), a;
    if (i && o) {
      var s = t.cnxUtil.buildTrackerIds(o);
      return n2.storePublisherValue(n2.TABOOLA_GLOBAL_KEY, t.cnxUtil.TBLA_CNX_ROI_COOKIE_NAME, s), o;
    }
    if (a = n2.getPublisherValue(n2.TABOOLA_GLOBAL_KEY, t.cnxUtil.TBLA_CNX_ROI_COOKIE_NAME)) return a.split(t.cnxUtil.CNX_TRACKER_ID_SEPARATOR)[0];
  }, t.cnxUtil.buildTrackerIds = function(e2) {
    var n2 = t.tfaPageManager, r = n2.getPublisherValue(n2.TABOOLA_GLOBAL_KEY, t.cnxUtil.TBLA_CNX_ROI_COOKIE_NAME);
    if (e2) {
      var i = r ? r.split(t.cnxUtil.CNX_TRACKER_ID_SEPARATOR) : [];
      i.unshift(e2), r = i.slice(0, t.cnxUtil.CNX_TRACKER_IDS_TO_KEEP).join(t.cnxUtil.CNX_TRACKER_ID_SEPARATOR);
    }
    return r;
  };
  var n = e.TRCImpl = e.TRCImpl || {};
  n.global = n.global || {}, e.__trcError = e.__trcError || function e2() {
  };
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  var n = "taboola global", r = "trctestcookie";
  function i() {
    for (var e2 = "trc_cookie_storage", n2 = new Object(), r2 = document.cookie.split(/;\s+/), i2 = 0; i2 < r2.length; i2++) {
      var o2 = t.text.lsplit(r2[i2], "=", 2), a2 = unescape(o2[0]), s2 = unescape(o2[1]);
      if (a2 == e2) {
        for (var c2 = s2.split("|"), l2 = 0; l2 < c2.length; l2++) {
          var o2 = c2[l2].split("=");
          n2[unescape(o2[0])] = unescape(o2[1]);
        }
        break;
      }
    }
    function u2() {
      var t2 = new Array(), r3, i3;
      for (var o3 in n2) n2.hasOwnProperty(o3) && null != n2[o3] && (t2[t2.length] = escape(o3) + "=" + escape(n2[o3]));
      r3 = t2.length > 0 ? 1 : -1, i3 = new Date((/* @__PURE__ */ new Date()).getTime() + 365 * r3 * 864e5);
      var a3 = "", s3 = document.domain.match(/[^\.]*\.[^.]*$/);
      s3 && s3.length > 0 && (a3 = ";domain=." + s3[0]), document.cookie = e2 + "=" + escape(t2.join("|")) + ";path=/;expires=" + i3.toUTCString() + a3;
    }
    return this.getValue = function(e3) {
      return n2.hasOwnProperty(e3) ? n2[e3] : null;
    }, this.setValue = function(e3, t2) {
      n2[e3] = t2, u2();
    }, this.removeKey = function(e3) {
      delete n2[e3], u2();
    }, this;
  }
  function o(e2) {
    var t2 = e2 || {};
    return this.getValue = function(e3) {
      return t2[e3] ? t2[e3] : null;
    }, this.setValue = function(e3, n2) {
      t2[e3] = n2;
    }, this.removeKey = function(e3) {
      delete t2[e3];
    }, this.getData = function() {
      return t2;
    }, this;
  }
  function a(t2) {
    return this.getValue = function(n2) {
      return e[t2 + "Storage"].getItem(n2);
    }, this.setValue = function(n2, r2) {
      try {
        e[t2 + "Storage"].setItem(n2, r2);
      } catch (e2) {
      }
    }, this.removeKey = function(n2) {
      try {
        e[t2 + "Storage"].removeItem(n2);
      } catch (e2) {
      }
    }, this;
  }
  function s(t2) {
    var n2 = e[t2 + "Storage"], r2 = (/* @__PURE__ */ new Date()).getTime() + "", i2 = "_taboolaStorageDetection";
    try {
      if (n2.setItem(i2, r2), n2.getItem(i2) == r2) return n2.removeItem(i2), n2;
    } catch (e2) {
    }
    return null;
  }
  function c(n2) {
    try {
      if (e.localStorage instanceof Storage && t.useStorageDetection && s(n2)) return new a(n2);
    } catch (e2) {
      return null;
    }
  }
  function l(e2) {
    var t2 = [c("local"), new i(), c("session")];
    try {
      for (var n2 = 0, r2 = t2; n2 < r2.length; n2++) {
        var a2 = r2[n2];
        if (a2) {
          var s2 = a2.getValue(e2);
          if (s2) return s2;
        }
      }
    } catch (e3) {
    }
    return new o().getValue(e2);
  }
  var u = function r2() {
    return this.state = {}, this.getLocalStorageImplementation = function(t2, n2) {
      if (null != this.state.privateStorageImpl && "strict-w3c-storage" != t2) return this.state.privateStorageImpl;
      var r3 = e._tfa.config.safeGet("tfa:local-storage-usage", "prefer-w3c-storage");
      switch (t2 = t2 || r3) {
        case "strict-w3c-storage":
          return c("session" === n2 ? "session" : "local");
        case "prefer-w3c-storage":
          var a2 = c("local");
          if (a2) return this.state.privateStorageImpl = a2;
        case "prefer-cookies":
          try {
            if (this.canWriteCookies()) return this.state.privateStorageImpl = new i();
          } catch (e2) {
          }
        default:
          return this.state.privateStorageImpl = new o();
      }
    }, this.getFirstPartyCookie = function() {
      if (this.state.firstPartyCookie) return this.state.firstPartyCookie;
      var e2 = this.getLocalStorageImplementation();
      if (e2 instanceof i || e2 instanceof o) return this.state.firstPartyCookie = e2;
      try {
        if (this.canWriteCookies()) return this.state.firstPartyCookie = new i();
      } catch (e3) {
      }
      return this.state.firstPartyCookie = new o();
    }, this.canWriteCookies = function() {
      return e.navigator.cookieEnabled;
    }, this.getDummyStorage = function(e2) {
      return new o(e2);
    }, this.getValue = function(e2) {
      return this.getPublisherValue(n, e2);
    }, this.storePublisherValue = function(e2, t2, n2) {
      var r3;
      this.isNotAllowedToWriteValue(t2, n2) || (r3 = this.buildKeyWithPublisher(e2, t2), this.getLocalStorageImplementation().setValue(r3, n2), this.addKeyToStoredKeysList(r3));
    }, this.isNotAllowedToWriteValue = function(e2, n2) {
      return null == n2 || void 0 == n2 || t.doNotTrack && !this.isAllowedKeyWhenDoNotTrack(e2);
    }, this.buildKeyWithPublisher = function(e2, t2) {
      return e2 + ":" + t2;
    }, this.getPublisherValue = function(e2, n2) {
      return t.doNotTrack && !this.isAllowedKeyWhenDoNotTrack(n2) ? null : l(this.buildKeyWithPublisher(e2, n2));
    }, this.addKeyToStoredKeysList = function(e2) {
      var t2 = this.getStoredKeysList();
      -1 === t2.indexOf(e2) && (t2.push(e2), this.setStoredKeysList(t2));
    }, this.getStoredKeysList = function() {
      var e2 = this.buildKeyWithPublisher(n, "local-storage-keys"), t2 = this.getLocalStorageImplementation().getValue(e2), r3 = [];
      try {
        r3 = JSON.parse(t2) || [];
      } catch (e3) {
        __trcError("Could not parse local storage keys", e3);
      }
      return r3;
    }, this.setStoredKeysList = function(e2) {
      var t2, r3;
      try {
        t2 = JSON.stringify(e2), r3 = this.buildKeyWithPublisher(n, "local-storage-keys"), this.getLocalStorageImplementation().setValue(r3, t2);
      } catch (e3) {
        __trcError("Could not stringify local storage keys", e3);
      }
    }, this.isAllowedKeyWhenDoNotTrack = function(t2) {
      var n2, r3 = (e.TRCImpl && e.TRCImpl.global || {})["dnt-allowed-keys"] || ["session-id"], i2;
      return null !== t2 && void 0 !== t2 && (i2 = t2.split(":")[1] || t2, -1 !== r3.indexOf(i2));
    }, this.storeUserId = function(e2) {
      this.isNotAllowedToWriteValue("user-id", e2) || this.storePublisherValue(n, "user-id", e2);
    }, this.getUserIdFirstPartyCookie = function() {
      return this.getFirstPartyCookie().getValue(this.buildKeyWithPublisher(n, "user-id"));
    }, this.getSessionDataFirstPartyCookie = function() {
      return this.getFirstPartyCookie().getValue(this.buildKeyWithPublisher(n, "session-data"));
    }, this.initState = function() {
      void 0 === this.state && (this.state = {}), this.state.privateStorageImpl = null;
    }, this.initState(), this;
  };
  t.tfaPageManager = t.tfaPageManager || new u(), t.tfaPageManager.TABOOLA_GLOBAL_KEY = n;
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t, n) {
  var r = function e2(t2, n2, r2) {
    var i2 = t2.split(n2);
    return i2.slice(0, r2 - 1).concat(i2.length >= r2 ? i2.slice(r2 - 1).join(n2) : []);
  }, i = n.TFA_URL = function(e2) {
    if (!e2) throw new Error("Invalid URL!");
    this.href = e2;
    var t2 = r(e2, "#", 2);
    return this.hash = t2.length > 1 ? "#" + t2.pop() : "", e2 = t2[0], t2 = r(e2, "?", 2), this.search = t2.length > 1 ? "?" + t2.pop() : "", e2 = t2[0], t2 = r(e2, "://", 2), this.protocol = t2.length > 1 ? t2.shift() + ":" : "", e2 = t2[0], t2 = r(e2, "/", 2), this.pathname = t2.length > 1 ? "/" + t2.pop() : "/", e2 = t2[0], t2 = r(e2, "@", 2), this.auth = t2.length > 1 ? t2.shift() : "", e2 = t2[0], t2 = r(e2, ":", 2), this.port = t2.length > 1 ? parseInt(t2.pop()) : 0, this.host = t2[0], this;
  };
  function o(e2) {
    for (var t2 = {}, n2 = 0; n2 < e2.length; n2++) if (e2[n2]) {
      var r2 = e2[n2].split(new RegExp("="), 2);
      2 === r2.length && (t2[r2[0]] = r2[1]);
    }
    return t2;
  }
  function a(e2, t2, n2) {
    for (var r2 in e2) if (unescape(r2) == t2) return n2 ? n2(e2[r2]) : unescape(e2[r2]);
    return null;
  }
  i.prototype.getParameter = function(e2, t2) {
    var r2;
    return a(n.TFA_URL.prototype.getQueryStringObj.call(this), e2, t2);
  }, i.prototype.getParameterFromHash = function(e2, t2) {
    var r2;
    return a(n.TFA_URL.prototype.getHashStringObj.call(this), e2, t2);
  }, i.prototype.getQueryStringObj = function() {
    var e2, t2;
    return o((this instanceof n.TFA_URL ? this : new n.TFA_URL(this)).search.substr(1).split(/&/));
  }, i.prototype.getHashStringObj = function() {
    var e2, t2;
    return o((this instanceof n.TFA_URL ? this : new n.TFA_URL(this)).hash.substr(1).split(/&/));
  }, i.prototype.addParamsToUrl = function(e2, t2) {
    var n2 = e2.split("#");
    return n2[0] + (n2[0].search("\\?") >= 0 ? "&" : "?") + t2 + (n2[1] ? "#" + n2[1] : "");
  }, i.prototype.removeParamFromUrl = function(e2, t2) {
    var n2 = e2.split("?");
    if (n2.length >= 2) {
      for (var r2 = n2[0], i2, o2 = [], a2 = n2[1].split("&"), s = 0; s < a2.length; s++) {
        var c;
        a2[s].split("=")[0] !== t2 && o2.push(a2[s]);
      }
      return o2.length > 0 ? r2 + "?" + o2.join("&") : r2;
    }
    return e2;
  }, i.prototype.removeAllUrlParametersAndFragment = function(e2) {
    var t2 = e2.indexOf("?"), n2 = -1 !== t2 ? e2.substr(0, t2) : e2, r2 = n2.indexOf("#");
    return -1 !== r2 ? n2.substr(0, r2) : n2;
  };
})(window, document, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t, n) {
  var r = n.tfaPageManager, i = "https://", o = "tblci", a = "TABOOLA-DO-NOT-TRACK", s = "(?:tbl|Gi)[A-Za-z0-9_-]{40,200}", c = new RegExp("^#" + o + "(" + s + ")"), l = new RegExp("^" + s), u = { QUERY: "q", HASH: "h", CUSTOM_QUERY: "cq", LOCAL_STORAGE: "ls" };
  function f(e2, t2) {
    e2 && t2 && (t2[e2] = true);
  }
  function d(e2, t2, n2) {
    for (var r2 = {}, i2 = 0; i2 < arguments.length; i2++) f(arguments[i2], r2);
    return Object.keys(r2).length > 1;
  }
  n.tfaUserId = { initialized: false, userId: null, clickId: null, clickIdSource: null, cnxClickId: null, getUserId: function e2() {
    return this.userId;
  }, getClickId: function e2() {
    return this.clickId;
  }, getClickIdSource: function e2() {
    return this.clickIdSource;
  }, getCnxClickId: function e2() {
    return this.cnxClickId;
  }, getHttpsPrefix: function e2() {
    return i;
  }, sendUserIdsToTrc: function t2(r2, i2, o2, a2) {
    var s2, c2 = "https:", l2 = [];
    if (d(r2, i2, o2)) return n.tfaUtil.safeAddParam("uiref", r2, l2), n.tfaUtil.safeAddParam("uils", i2, l2), n.tfaUtil.safeAddParam("uifpc", o2, l2), n.tfaUtil.safeAddParam("tblci", a2, l2), s2 = new Image(), e._tfa.config.safeGet("tfa:add-referrer-policy-when-firing-pixel", true) && (s2.referrerPolicy = "no-referrer-when-downgrade"), s2.src = c2 + "//trc.taboola.com/sg/taboola-tfa/1/um/?" + l2.join("&"), s2;
  }, isUserCanBeTracked: function t2(n2) {
    return !n2 || !e._tfa.config.safeGet("tfa-uid:filter-do-not-track", true) || -1 === n2.indexOf(a);
  }, readAndStoreUserId: function e2() {
    var t2 = this.extractUserIdFromReferrer(), n2 = r.getValue("user-id"), i2 = r.getUserIdFirstPartyCookie();
    this.isUserCanBeTracked(t2) || (t2 = void 0), this.isUserCanBeTracked(n2) || (n2 = void 0), this.isUserCanBeTracked(i2) || (i2 = void 0), this.sendUserIdsToTrc(t2, n2, i2, this.getClickId()), t2 && (r.storeUserId(t2), i2 && r.getFirstPartyCookie().setValue(r.TABOOLA_GLOBAL_KEY + ":user-id", t2)), this.userId = t2 || n2 || i2;
  }, readAndStoreClickIdParam: function e2() {
    var t2 = this.extractClickIdFromUrl(this.getWindowLocation().toString()) || this.extractClickIdFromUrl(this.getItemUrlFromTrk()) || this.extractClickIdFromUrl(this.getReferrer()), n2 = t2 ? t2.clickId : null, i2 = t2 ? t2.source : null, a2 = r.getValue(o);
    n2 ? (r.storePublisherValue(r.TABOOLA_GLOBAL_KEY, o, n2), this.clickId = n2, this.clickIdSource = i2) : a2 && (this.clickId = a2, this.clickIdSource = u.LOCAL_STORAGE);
  }, readAndStoreCnxClickId: function e2() {
    this.cnxClickId = n.cnxUtil.getCnxClickId() || null;
  }, extractUserIdFromReferrer: function e2() {
    var t2 = this.getReferrer();
    if (t2 && t2.indexOf("taboola") > -1) return n.tfaUtil.getParameterByName("ui", t2);
  }, searchAllParameterValuesForClickId: function e2(t2) {
    if (t2) for (var r2 = n.TFA_URL.prototype.getQueryStringObj.call(t2), i2 = Object.keys(r2), o2 = 0; o2 < i2.length; o2++) {
      var a2 = r2[i2[o2]], s2 = decodeURIComponent(a2), c2 = s2 && s2.match(l);
      if (c2) return c2[0];
    }
  }, extractClickIdFromUrl: function t2(r2) {
    if (r2) {
      var i2 = r2.length > 1 && r2.indexOf("#") > -1 ? r2.substring(r2.indexOf("#")) : "", a2 = n.tfaUtil.getParameterByName(o, r2), s2, l2;
      if (a2) return { clickId: a2, source: u.QUERY };
      if (l2 = i2.match(c)) return { clickId: l2[1], source: u.HASH };
      if (e._tfa.config.safeGet("tfa:search-click-id-in-query-string-enabled", true) && (s2 = this.searchAllParameterValuesForClickId(r2))) return { clickId: s2, source: u.CUSTOM_QUERY };
    }
  }, getWindowLocation: function t2() {
    return e.location;
  }, getReferrer: function e2() {
    return t.referrer;
  }, getItemUrlFromTrk: function e2() {
    return n && n.trk && "function" == typeof n.trk.getItemUrl && n.trk.getItemUrl();
  }, init: function e2() {
    this.initialized || (this.readAndStoreClickIdParam(), this.readAndStoreCnxClickId(), this.readAndStoreUserId(), this.initialized = true);
  } }, n.tfaUserId.init(), n.tfaUserId.CLICK_ID_KEY = o, n.tfaUserId.CLICK_ID_SOURCE = u;
})(window, document, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  var n = "_tfa", r = e[n] = e[n] || [], i, o, a, s, c = 6 * 60 * 60 * 1e3, l = "eng_mt", u = "crossSessionsData", f = 36, d;
  function p(e2, t2, n2) {
    var r2 = this.getTimeLeftForSession(e2, this.getSessionDuration(), t2);
    r2 < 0 && (r2 = 0), setTimeout(function() {
      n2();
    }, r2);
  }
  function h(e2) {
    return e2.ver && e2.ver === this.getDataVersion();
  }
  var g = function e2() {
  };
  g.prototype = { constructor: g, init: function e2(n2) {
    if (d = r.config.safeGet("tfa:engagement:session-duration-in-milliseconds", c), !this.isInitialized()) {
      var i2 = t.eventUtils.getDateNow(), o2 = this.getSessionDataFromStorage();
      if (this.getIsLocalStorageAvailable()) return a = o2 && o2.sessionStartTime, p.call(this, o2, i2, n2), a && !this.isSessionInvalid(o2) || (a = i2, this.persistDefaultValues(a)), s = true, this;
    }
  }, getStorageKey: function e2() {
    return l;
  }, getCrossSessionsData: function e2(t2) {
    var n2 = t2 && t2.getValue(this.getStorageKey()), r2 = n2 && JSON.parse(n2);
    return r2 && r2[u];
  }, resetStorageMetricData: function e2() {
    var n2 = t.tfaPageManager.getLocalStorageImplementation("strict-w3c-storage"), r2 = this.getCrossSessionsData(n2), i2 = { crossSessionsData: r2 };
    n2.setValue(this.getStorageKey(), r2 ? JSON.stringify(i2) : "");
  }, hasOnlyCrossSessionData: function e2(t2, n2) {
    return t2 && 1 === t2.length && n2.hasOwnProperty(u);
  }, isSessionInvalid: function e2(t2) {
    if (!t2) return true;
    var n2 = Object.keys(t2);
    return this.hasOnlyCrossSessionData(n2, t2);
  }, getSessionDataFromStorage: function e2() {
    var n2, r2;
    n2 = t.tfaPageManager.getLocalStorageImplementation("strict-w3c-storage"), o = !!n2;
    var i2 = n2 && n2.getValue(this.getStorageKey());
    if (r2 = i2 && JSON.parse(i2)) return this.isSessionInvalid(r2) ? r2 : !h.call(this, r2) || this.hasSessionEnded() ? (this.resetStorageMetricData(), r2) : r2;
  }, hasSessionEnded: function e2() {
    return !!s && (!a || t.eventUtils.getDateNow() - a > this.getSessionDuration());
  }, persistDefaultValues: function e2(n2) {
    var r2 = t.tfaPageManager.getLocalStorageImplementation("strict-w3c-storage");
    if (r2) {
      var i2 = { ver: f, sessionStartTime: n2, scrollDepth: 0, sessionDepth: [], timeOnSite: 0 }, o2 = this.getCrossSessionsData(r2);
      o2 && (i2[u] = o2), r2.setValue(this.getStorageKey(), JSON.stringify(i2));
    }
  }, persistSpecificMetricsData: function e2(n2, r2) {
    var i2 = t.tfaPageManager.getLocalStorageImplementation("strict-w3c-storage"), o2;
    i2 && n2 && (o2 = this.getSessionDataFromStorage()) && (o2[n2] = r2, i2.setValue(this.getStorageKey(), JSON.stringify(o2)));
  }, getCrossSessionsDataKey: function e2() {
    return u;
  }, getSessionDuration: function e2() {
    return d;
  }, getDataVersion: function e2() {
    return f;
  }, getIsLocalStorageAvailable: function e2() {
    return o;
  }, getSessionStartTime: function e2() {
    return a;
  }, getTimeLeftForSession: function e2(t2, n2, r2) {
    return t2 && a ? a + n2 - r2 : n2;
  }, isInitialized: function e2() {
    return s;
  } }, (i = r.TEM = r.TEM || {}).ESU = i.ESU || new g();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  var n = "_tfa", r;
  function i(e2, t2) {
    this.storageUtils.persistSpecificMetricsData(e2, t2);
  }
  var o = function e2() {
  };
  o.prototype = { constructor: o, init: function e2(t2, n2, r2) {
    this.isValid = t2 && n2 && r2, this.storageUtils = t2, this.visibilityListener = r2, this.refreshFromStorage(), this.initLastVisibleStartTime(), this.visibilityListener.subscribeToEvent(this.handleVisibilityChange.bind(this)), n2.subscribeToEvent(this.handleStorageChange.bind(this));
  }, getStorageKey: function e2() {
    return "timeOnSite";
  }, initLastVisibleStartTime: function e2() {
    this.isValid && (this.lastVisibleStartTime = t.eventUtils.getDateNow());
  }, refreshFromStorage: function e2() {
    if (this.isValid) {
      var t2 = this.storageUtils.getSessionDataFromStorage(), n2 = 0;
      t2 && t2[this.getStorageKey()] && (n2 = t2[this.getStorageKey()] || 0), this.timeOnSite = n2;
    }
  }, calcTimeOnSite: function e2() {
    if (this.isValid) return this.lastVisibleStartTime ? this.timeOnSite + (t.eventUtils.getDateNow() - this.lastVisibleStartTime) : this.timeOnSite;
  }, handleVisibilityChange: function e2() {
    this.isValid && (this.visibilityListener.getIsPageHidden() ? (this.timeOnSite = this.calcTimeOnSite(), i.call(this, this.getStorageKey(), this.timeOnSite)) : this.lastVisibleStartTime = t.eventUtils.getDateNow());
  }, handleStorageChange: function e2() {
    this.refreshFromStorage();
  }, getTimeOnSite: function e2() {
    if (this.isValid) return this.visibilityListener.getIsPageHidden() ? this.timeOnSite : this.calcTimeOnSite();
  } }, (r = e[n] = e[n] || []).TEM = r.TEM || {}, r.TEM.TOS = r.TEM.TOS || new o();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function() {
  var e = "_tfa", t, n = false, r;
  function i() {
    return void 0 == document.body || void 0 == document.documentElement ? 0 : (n = true, Math.max(document.body.scrollHeight, document.body.offsetHeight, document.documentElement.clientHeight, document.documentElement.scrollHeight, document.documentElement.offsetHeight) - document.documentElement.clientHeight);
    var e2;
  }
  function o(e2, t2) {
    this.storageUtils.persistSpecificMetricsData(e2, t2);
  }
  function a(e2, t2) {
    var n2;
    return function() {
      var r2 = this, i2 = arguments;
      clearTimeout(n2), n2 = setTimeout(function() {
        e2.apply(r2, i2);
      }, t2);
    };
  }
  var s = function e2() {
  };
  s.prototype = { constructor: s, init: function e2(t2, n2) {
    this.storageUtils = t2 || {}, n2.subscribeToEvent(this.handleStorageChange.bind(this)), this.refreshFromStorage(), this.initEventListeners(), this.updateMeasurements(), this.calcMaxScrollPercentage();
  }, getStorageKey: function e2() {
    return "scrollDepth";
  }, getScrollDepth: function e2() {
    return n || this.calcMaxScrollPercentage(), this.maxScrollPercentage;
  }, getMaxScrollableAmount: function e2() {
    return n || (this.maxScrollableAmount = i()), this.maxScrollableAmount;
  }, initEventListeners: function e2() {
    window.addEventListener("resize", a(this.onResize.bind(this), 100)), window.addEventListener("scroll", a(this.onScroll.bind(this), 50));
  }, refreshFromStorage: function e2() {
    var t2 = this.storageUtils.getSessionDataFromStorage(), n2 = 0;
    t2 && t2[this.getStorageKey()] && (n2 = t2[this.getStorageKey()] || 0), this.maxScrollPercentage = n2;
  }, onResize: function e2() {
    this.updateMeasurements();
  }, onScroll: function e2() {
    this.calcMaxScrollPercentage();
  }, updateMeasurements: function e2() {
    this.winHeight = window.innerHeight, this.maxScrollableAmount = i();
  }, calcMaxScrollPercentage: function e2() {
    this.updateMeasurements();
    var t2 = 0 === this.maxScrollableAmount ? 0 : Math.floor(window.pageYOffset / this.maxScrollableAmount * 100);
    t2 > this.maxScrollPercentage && (this.maxScrollPercentage = t2, o.call(this, this.getStorageKey(), this.maxScrollPercentage));
  }, handleStorageChange: function e2() {
    this.refreshFromStorage();
  } }, (r = (t = window[e] = window[e] || []).TEM = t.TEM || {}).SCD = r.SCD || new s();
})(), (function(e, t) {
  var n, r, i = e["_tfa"].TEM, o = function e2() {
  };
  o.prototype = { constructor: o, init: function e2(n2, r2, i2) {
    this.storageUtils = n2, this.refreshFromStorage(), t.eventUtils.safeAddEventListener(i2, this.handleUnipPageView.bind(this)), r2.subscribeToEvent(this.handleStorageChange.bind(this));
  }, getKey: function e2() {
    return "ssd";
  }, getStorageKey: function e2() {
    return "sessionDepth";
  }, setState: function e2(t2) {
    this.visitedUrls = {};
    for (var n2 = 0; n2 < t2.length; n2++) this.visitedUrls[t2[n2]] = true;
  }, getState: function e2() {
    return this.visitedUrls ? Object.keys(this.visitedUrls) : [];
  }, getMetric: function e2() {
    return this.getState().length;
  }, persistState: function e2() {
    var t2 = this.getState();
    this.storageUtils.persistSpecificMetricsData(this.getStorageKey(), t2);
  }, refreshFromStorage: function e2() {
    var t2 = this.storageUtils.getSessionDataFromStorage(), n2 = [];
    t2 && t2[this.getStorageKey()] && (n2 = t2[this.getStorageKey()] || []), this.setState(n2);
  }, handleUnipPageView: function e2() {
    try {
      var n2 = t.eventUtils.hashString(window.location.href);
      this.visitedUrls[n2] || (this.visitedUrls[n2] = true, this.persistState());
    } catch (e3) {
    }
  }, handleStorageChange: function e2() {
    this.refreshFromStorage();
  }, isURLVisited: function e2(t2) {
    return this.visitedUrls && this.visitedUrls[t2];
  } }, i.SSD = i.SSD || new o();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e) {
  var t, n = e["_tfa"] || [], r = n.TEM || {}, i = 30 * 24 * 60 * 60 * 1e3, o = 10, a = "tfa:engagement:session-history-timeframe-in-milliseconds", s = "tfa:engagement:session-history-limit", c = "sessionsHistory", l, u, f = function e2() {
  };
  f.prototype = { init: function e2(t2) {
    l = n.config.safeGet(s, o), u = n.config.safeGet(a, i), this.storageUtils = t2, this.updateCrossSessionsData(this.storageUtils.getSessionStartTime());
  }, updateCrossSessionsData: function e2(t2) {
    var n2 = this.updateData(t2);
    return this.storageUtils.persistSpecificMetricsData(this.storageUtils.getCrossSessionsDataKey(), n2), n2;
  }, updateData: function e2(t2) {
    var n2 = this.getCrossSessionsDataFromStorage() || {};
    return n2[c] = this.getSessionsHistory(t2), n2;
  }, resetCrossSessionsData: function e2() {
    this.storageUtils.persistSpecificMetricsData(this.storageUtils.getCrossSessionsDataKey(), "");
  }, getCrossSessionsDataFromStorage: function e2() {
    var t2 = this.storageUtils.getSessionDataFromStorage();
    return t2 && t2[this.storageUtils.getCrossSessionsDataKey()];
  }, getFilteredSessionsHistory: function e2(t2, n2) {
    var r2 = t2 ? this.removeOldSessions(t2, n2) : [];
    if (!r2.indexOf(n2) > -1 && !this.isInPreviousSession(r2, n2)) {
      for (; r2.length > l - 1; ) r2.shift();
      r2.push(n2);
    }
    return r2;
  }, removeOldSessions: function e2(t2, n2) {
    for (var r2 = [], i2 = 0; i2 < t2.length; i2++) this.isSessionOld(t2[i2], n2) || r2.push(t2[i2]);
    return r2;
  }, isSessionOld: function e2(t2, n2) {
    return n2 - u > t2;
  }, getSessionsHistory: function e2(t2) {
    var n2 = this.getCrossSessionsDataFromStorage(), r2 = n2 ? n2[c] : [];
    return this.getFilteredSessionsHistory(r2, t2);
  }, isInPreviousSession: function e2(t2, n2) {
    return !(!Array.isArray(t2) || !t2.length) && n2 - t2[t2.length - 1] < this.storageUtils.getSessionDuration();
    var r2, i2;
  } }, r.crossSessionsUtils = r.crossSessionsUtils || new f();
})(window), (function(e) {
  var t, n = e["_tfa"] || [], r = n.TEM || {}, i = "tfa:engagement:return-visits:is-enabled", o, a = function e2() {
  };
  a.prototype = { init: function e2(t2, r2, a2) {
    (o = n.config.safeGet(i, false)) && (this.storageUtils = t2, this.crossSessionsUtils = a2, this.refreshSessionsHistoryFromLocalStorage(), r2.subscribeToEvent(this.handleStorageChange.bind(this)));
  }, setState: function e2(t2) {
    this.sessionsHistory = [];
    for (var n2 = 0; n2 < t2.length; n2++) this.sessionsHistory.push(t2[n2]);
  }, addReturnVisits: function e2(t2) {
    if (t2) {
      if (o) {
        var n2 = this.getReturnVisits();
        t2.rv = n2 && n2.length;
      }
      return t2;
    }
  }, getReturnVisits: function e2() {
    var t2 = this.sessionsHistory;
    return Array.isArray(t2) && t2.length ? t2 : [];
  }, refreshSessionsHistoryFromLocalStorage: function e2() {
    var t2 = this.storageUtils ? this.storageUtils.getSessionStartTime() : [], n2 = this.crossSessionsUtils && this.crossSessionsUtils.getSessionsHistory(t2);
    this.setState(n2);
  }, handleStorageChange: function e2() {
    this.refreshSessionsHistoryFromLocalStorage();
  } }, r.returnVisits = r.returnVisits || new a();
})(window), (function(e, t) {
  var n = "_tfa", r, i = function e2() {
  };
  i.prototype = { constructor: i, init: function e2() {
    this.runningId = 0, this.subscribers = {}, this.setVisibilityProperties(), this.initMetricData(), this.initListener();
  }, initMetricData: function e2() {
    this.isPageHidden = document[this.hiddenProp];
  }, initListener: function e2() {
    t.eventUtils.safeAddEventListener(this.visibilityChangeEventName, this.handleVisibilityChange.bind(this));
  }, setVisibilityProperties: function e2() {
    void 0 !== document.hidden ? (this.hiddenProp = "hidden", this.visibilityChangeEventName = "visibilitychange") : void 0 !== document.msHidden ? (this.hiddenProp = "msHidden", this.visibilityChangeEventName = "msvisibilitychange") : void 0 !== document.webkitHidden && (this.hiddenProp = "webkitHidden", this.visibilityChangeEventName = "webkitvisibilitychange");
  }, handleVisibilityChange: function e2() {
    this.isPageHidden = document[this.hiddenProp], this.notify();
  }, getIsPageHidden: function e2() {
    return this.isPageHidden;
  }, subscribeToEvent: function e2(t2) {
    var n2 = this.runningId++;
    return this.subscribers[n2] = t2, function() {
      delete this.subscribers[n2];
    }.bind(this);
  }, notify: function e2() {
    Object.keys(this.subscribers).forEach(function(e3) {
      this.subscribers[e3]();
    }.bind(this));
  } }, (r = e[n] = e[n] || []).TEM = r.TEM || {}, r.TEM.visibilityListener = r.TEM.visibilityListener || new i();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  var n = "_tfa", r, i = function e2() {
  };
  i.prototype = { constructor: i, init: function e2(t2) {
    this.runningId = 0, this.subscribers = {}, this.storageUtils = t2, this.initListener();
  }, initListener: function e2() {
    t.eventUtils.safeAddEventListenerToWindow("storage", this.handleStorageChange.bind(this));
  }, handleStorageChange: function e2(t2) {
    t2 && t2.key === this.storageUtils.getStorageKey() && this.notify(t2);
  }, subscribeToEvent: function e2(t2) {
    var n2 = this.runningId++;
    return this.subscribers[n2] = t2, function() {
      delete this.subscribers[n2];
    }.bind(this);
  }, notify: function e2(t2) {
    Object.keys(this.subscribers).forEach(function(e3) {
      this.subscribers[e3](t2);
    }.bind(this));
  } }, (r = e[n] = e[n] || []).TEM = r.TEM || {}, r.TEM.storageListener = r.TEM.storageListener || new i();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  var n = "_tfa", r = e[n] = e[n] || [], i, o = r.TEM = r.TEM || {}, a = o.ESU || {}, s = o.SCD || {}, c = o.SSD || {}, l = o.TOS || {}, u = o.returnVisits || {}, f = o.crossSessionsUtils || {}, d = o.visibilityListener || {}, p = o.storageListener || {}, h = 1500, g = 50, v = 3e4, m = "numOfTimesMetricsSent", y = "pre_d_eng_tb", S = "external-pixel-id", b = "external-source", E = { SESSION_END: "SESSION_END" }, I, C, T = false, _ = Date.now();
  function w(e2, t2) {
    var n2 = l.getTimeOnSite(), r2 = s.getScrollDepth(), o2 = c.getMetric(), f2 = { notify: "event", name: y, tos: n2, scd: r2, ssd: o2, est: a.getSessionStartTime(), ver: a.getDataVersion(), isls: a.getIsLocalStorageAvailable(), src: e2, invt: t2, msa: "function" == typeof s.getMaxScrollableAmount ? s.getMaxScrollableAmount() : void 0 };
    return f2 = u.addReturnVisits(f2), i.externalPixelId && (f2[S] = i.externalPixelId), i.externalSource && (f2[b] = i.externalSource), f2;
  }
  function k(e2, t2) {
    var n2 = w(e2, t2);
    n2.est && (i.pageViewAccountIds ? R(i.pageViewAccountIds, n2) : O(n2));
  }
  function R(e2, t2) {
    var n2 = Object.keys(e2);
    n2.length > 0 ? n2.forEach(function(n3) {
      t2.id = e2[n3], O(t2);
    }) : O(t2);
  }
  function O(e2) {
    i.push(e2);
  }
  function P() {
    A(), a.resetStorageMetricData();
  }
  function A() {
    clearTimeout(C);
  }
  function U(e2) {
    (isNaN(I) || I < 0) && (I = 0), a.hasSessionEnded() || (I++, a.persistSpecificMetricsData(m, I), N() || o.sendMetrics("i", e2), x());
  }
  function N() {
    return l.getTimeOnSite() > 5 * 60 * 1e3 && c.getMetric() > 5;
  }
  function D(e2) {
    var t2;
    return t2 = 0 === e2 ? 4500 : 1 === e2 ? 5500 : e2 > 1 && e2 <= 9 ? 1e4 : h * Math.pow(2, e2 - 3);
  }
  function x() {
    if (clearTimeout(C), T && !d.getIsPageHidden()) {
      var e2, t2 = r.config.safeGet("tfa:engagement:use-new-interval-calculation", false) ? D(I) : h * Math.pow(2, I);
      t2 !== 1 / 0 && (C = setTimeout(U, t2, t2));
    }
  }
  function L() {
    M(), x();
  }
  function M() {
    var e2 = a.getSessionDataFromStorage();
    I = e2 && e2[m] && e2[m] || 0;
  }
  function j() {
    p.subscribeToEvent(B.bind(this)), d.subscribeToEvent(V.bind(this));
  }
  function V() {
    d.getIsPageHidden() ? A() : x();
  }
  function B(e2) {
    function t2(e3) {
      var t3 = JSON.parse(e3.newValue), i2 = JSON.parse(e3.oldValue);
      return !n2(t3, i2) && !r2(t3, i2);
    }
    function n2(e3, t3) {
      return e3.sessionDepth.length !== t3.sessionDepth.length;
    }
    function r2(e3, t3) {
      return e3.timeOnSite !== t3.timeOnSite;
    }
    M(), e2 && T && !d.getIsPageHidden() && t2(e2) && (T = false, A(), F(g, v, L, A));
  }
  function F(e2, t2, n2, r2) {
    var i2 = false;
    function o2(e3) {
      if (window.top !== window) {
        var t3 = window.parent;
        for (t3.postMessage(e3, "*"); t3 !== t3.parent; ) (t3 = t3.parent).postMessage(e3, "*");
      }
      function n3(t4) {
        try {
          for (var r3 = 0; r3 < t4.frames.length; r3++) {
            var i3 = t4.frames[r3];
            i3 !== window && (i3.postMessage(e3, "*"), n3(i3));
          }
        } catch (e4) {
        }
      }
      n3(window.top), window.parent !== window && n3(window);
    }
    function a2() {
      o2({ type: "TARP", query: false, t: _ });
    }
    function s2() {
      i2 = false, o2({ type: "TARP", query: true }), setTimeout(function() {
        i2 ? setTimeout(t2, s2) : T || (T = true, n2(), a2());
      }, e2);
    }
    T = false, window.addEventListener("message", function(e3) {
      var o3 = e3.data;
      o3 && "TARP" === o3.type && e3.source !== window && (T ? o3.query ? a2() : o3.t < _ ? (T = false, i2 = true, r2(), setTimeout(t2, s2)) : a2() : o3.query || (o3.t < _ ? i2 = true : (T = true, n2(), a2())));
    }), s2();
  }
  function K() {
    o.initialized || r.config.safeGet("tfa:engagement:is-manager-disabled", false, 1973983) || (i = r.TUP || {}, o.initialized = true, o.ESU.init(P), d.init(), p.init(a), j(), o.ESU.getIsLocalStorageAvailable() && (f.init(a), l.init(a, p, d), s.init(a, p), c.init(a, p, t.sharedEvents.PAGE_VIEW), u.init(a, p, f), o.initIntervalTrigger()), F(g, v, L, A));
  }
  o.init = o.init || K, o.onSessionEndTrigger = o.onSessionEndTrigger || P, o.sendMetrics = o.sendMetrics || k, o.initIntervalTrigger = o.initIntervalTrigger || L, o.EVENTS = o.EVENTS || E;
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t) {
  var n = "_tfa", r = e[n] = e[n] || [], i = "taboola global:last-external-referrer", o = "taboola", a = "other", s = ["taboola", "taboolanews", "taboolasyndication"];
  t.lastExternalReferrer = { init: function e2() {
    r.config.safeGet("tfa:last-external-referrer:is-disabled", false, 1973983) || this.extractExternalReferrerIfExistsAndStoreLocally();
  }, extractExternalReferrerIfExistsAndStoreLocally: function t2() {
    var n2 = this.extractExternalReferrer(e);
    n2 && this.saveExternalReferrerToLocalStorage(n2);
  }, extractExternalReferrer: function e2(n2) {
    var r2 = n2.location.href, i2 = this.getExternalReferrer(n2);
    return this.isExternalReferrerTaboola(r2, i2) ? o : i2 || t.tfaUtil.getParameterByName("utm_source", r2) || t.tfaUtil.getParameterByName("gclid", r2) || t.tfaUtil.getParameterByName("fbclid", r2) || t.tfaUtil.getParameterByName("dicbo", r2) || t.tfaUtil.getParameterByName("dclid", r2) ? a : "";
  }, isExternalReferrerTaboola: function e2(n2, r2) {
    if (t.tfaUtil.getParameterByName("tblci", n2)) return true;
    var i2 = t.tfaUtil.getParameterByName("utm_source", n2);
    if (i2 && "taboola" === i2.toLowerCase()) return true;
    if (r2) for (var o2 = r2.split("/")[2], a2 = 0; a2 < s.length; a2++) {
      var c, l;
      if (new RegExp("(^|.+\\.)" + s[a2] + "\\.com.*").exec(o2)) return true;
    }
    return false;
  }, getExternalReferrer: function e2(t2) {
    var n2 = t2.document.referrer, r2, i2;
    if (n2 && t2.location.hostname !== n2.split("/")[2]) return n2;
    return "";
  }, saveExternalReferrerToLocalStorage: function e2(n2) {
    var r2 = t.tfaPageManager.getLocalStorageImplementation("strict-w3c-storage");
    r2 && r2.setValue(i, n2);
  }, getLastExternalReferrer: function n2() {
    var r2 = t.tfaPageManager.getLocalStorageImplementation("strict-w3c-storage");
    return r2 ? r2.getValue(i) : this.extractExternalReferrer(e);
  } }, t.lastExternalReferrer.init();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t, n) {
  var r = "https://pa.taboola.com/ig/joinIg.html";
  n.privacySandbox = { isProtectedAudienceSupported: function e2() {
    return navigator && !!navigator.joinAdInterestGroup;
  }, joinInterestGroupsInIframe: function e2(t2) {
    var n2;
    if (this.isProtectedAudienceSupported() && t2 && t2.igList && Array.isArray(t2.igList) && t2.igList.length) return (n2 = document.createElement("iframe")).style.display = "none", n2.src = r, n2.addEventListener("load", function() {
      n2.contentWindow.postMessage(JSON.stringify(t2), "*");
    }), document.body.appendChild(n2), n2;
  } };
})(window, document, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]), (function(e, t, n) {
  var r = "tfa:allow-cross-domain-tracking", i = "tfa:cross-domain-tracking:elements-to-update", o = [{ selector: 'a[href^="http"], a[href^="https"], a[href^="//"]', urlAttribute: "href" }], a = "UpdateTrackingData", s = ["tblci"], c = n.jsScope, l = n.publisherId, u = c.tfaPageManager;
  function f() {
    e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(r, false, l) && c.cdt.init();
  }
  e.TRC = e.TRC || {}, e.TRC.cdt = c.cdt = e.TRC.cdt || { init: function e2() {
    t.addEventListener(a, this.updateTrackingData.bind(this)), this.verifyUpdatesAfterDomLoaded();
  }, updateTrackingData: function e2() {
    for (var t2 = this.getAdvertiserSelectors(), n2 = 0; n2 < t2.length; n2++) try {
      var r2 = this.getLinksToUpdate(t2[n2].selector, t2[n2].urlAttribute);
      this.updateLinks(r2, t2[n2].urlAttribute);
    } catch (e3) {
    }
  }, getAdvertiserSelectors: function t2() {
    try {
      var n2 = e._tfa.config.safeGet(i, "", l);
      if (n2 || "" !== n2) return JSON.parse(n2).concat(o);
    } catch (e2) {
    }
    return o;
  }, getLinksToUpdate: function e2(n2, r2) {
    for (var i2 = window.location.hostname, o2 = [], a2 = t.querySelectorAll(n2), s2 = 0; s2 < a2.length; ++s2) try {
      var l2 = a2[s2], u2, f2;
      i2 !== new c.TFA_URL(l2.getAttribute(r2)).host && o2.push(l2);
    } catch (e3) {
    }
    return o2;
  }, updateLinks: function e2(t2, n2) {
    for (var r2 = 0; r2 < t2.length; r2++) {
      var i2 = t2[r2], o2 = this.updateUrl(i2, n2);
      i2.setAttribute(n2, o2);
    }
  }, updateUrl: function e2(t2, n2) {
    for (var r2 = t2.getAttribute(n2), i2 = 0; i2 < s.length; i2++) {
      var o2;
      if (!(null !== this.getQueryParamFromSearch(r2, s[i2]) || null !== this.getQueryParamFromHash(r2, s[i2]))) {
        var a2 = this.getQueryParamFromSearch(window.location.href, s[i2]);
        if (a2) {
          var l2 = s[i2] + "=" + a2;
          return c.TFA_URL.prototype.addParamsToUrl.call(t2, r2, l2);
        }
        var u2 = this.getQueryParamFromHash(window.location.href, s[i2]);
        if (u2) {
          var f2 = s[i2] + "=" + u2;
          return c.TFA_URL.prototype.addParamsToUrl.call(t2, r2, f2);
        }
        var d = this.getParamFromLocalStorage(s[i2]);
        if (d) {
          var p = s[i2] + "=" + d;
          return c.TFA_URL.prototype.addParamsToUrl.call(t2, r2, p);
        }
      }
    }
    return r2;
  }, getParamFromLocalStorage: function e2(t2) {
    return u.getValue(t2);
  }, getQueryParamFromSearch: function e2(t2, n2) {
    return c.TFA_URL.prototype.getParameter.call(t2, n2);
  }, getQueryParamFromHash: function e2(t2, n2) {
    return c.TFA_URL.prototype.getParameterFromHash.call(t2, n2);
  }, dispatchUpdateTrackingData: function e2() {
    if ("complete" === t.readyState) {
      var n2 = new CustomEvent(a);
      t.dispatchEvent(n2);
    }
  }, verifyUpdatesAfterDomLoaded: function e2() {
    var n2;
    "complete" === t.readyState ? this.dispatchUpdateTrackingData() : t.addEventListener("readystatechange", this.dispatchUpdateTrackingData.bind(this));
  } }, e.TRC.cdtInit = c.cdtInit = f, f();
})(window, document, { publisherId: 1973983, jsScope: window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"] }), (function(e, t, n) {
  var r = "tfa:allow-codeless-tracking", i = "tfa:codeless-domain-override", o = "taboola-codeless-active", a = n.jsScope, s = n.publisherId;
  function c() {
    return t.referrer && "string" == typeof t.referrer && t.referrer.indexOf("ads.realizeperformance.com") > -1;
  }
  function l() {
    try {
      return !!sessionStorage.getItem(o);
    } catch (e2) {
      return false;
    }
  }
  function u() {
    (c() || l()) && e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(r, false, s) && a.codeless.init();
  }
  e.TRC = e.TRC || {}, e.TRC.codeless = a.codeless = e.TRC.codeless || { shouldUseCspBypass: function t2() {
    return !!(e._tfa && e._tfa.config && e._tfa.config.safeGet) && true === e._tfa.config.safeGet(i, false, s);
  }, isCodelessResourceUrl: function t2(n2) {
    return "string" == typeof n2 && "string" == typeof e.__CODELESS_APP_HOST__ && 0 === n2.indexOf(e.__CODELESS_APP_HOST__ + "/resources/codeless/");
  }, init: function e2() {
    this.loadCodelessScript();
  }, loadCodelessScript: function n2() {
    var r2 = t.createElement("script"), i2, o2 = this.shouldUseCspBypass() ? "https://code.taboola.com" : "https://ads.realizeperformance.com";
    e.__CODELESS_APP_HOST__ = o2;
    var a2 = o2 + "/resources/codeless/codeless-events.js", s2 = (/* @__PURE__ */ new Date()).getTime();
    r2.src = a2 + "?t=" + s2, r2.async = true, r2.type = "text/javascript", r2.id = "codeless_script", t.head.appendChild(r2);
  } }, e.TRC.codelessInit = a.codelessInit = u, u();
})(window, document, { publisherId: 1973983, jsScope: window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"] }), (function(e, t, n) {
  var r = n.jsScope;
  e.TRC = e.TRC || {};
  var i = "advancedMatching", o = "originalMatching", a = "tfa:tfa-codeless-tracking:advanced-matching", s = "tfa:allow-codeless-debug-events", c = "tfa:tfa-codeless-tracking:selector-matching-by-native-css";
  function l() {
    if (!isNaN(parseInt(n.publisherId, 10))) return n.publisherId;
    if (e._tfa && e._tfa.config && e._tfa.config.firstPublisherId) {
      var t2 = e._tfa.config.firstPublisherId;
      if (!isNaN(parseInt(t2, 10))) return t2;
    }
    return null;
  }
  e.TRC.codelessTrackingInit = r.codelessTrackingInit = function() {
    var u, f = l();
    if (f) {
      var d = "codelessTracking-" + f, p = "string" == typeof n.publisherName && -1 === n.publisherName.indexOf("${") ? n.publisherName : null;
      e.TRC[d] = r[d] = e.TRC[d] || (_defineProperty(u = { trackedElements: [], init: function e2() {
        this.trackedElements = this.getTrackedElements(), this.trackedElements.length && this.setupClickTracking();
      }, getTrackedElements: function t2() {
        var n2 = e._tfa && e._tfa.config && e._tfa.config.trackedElements || [];
        if (Array.isArray(n2)) return n2;
        if ("string" == typeof n2) try {
          var r2 = JSON.parse(n2);
          return Array.isArray(r2) ? r2 : [];
        } catch (e2) {
          return [];
        }
        return "object" === _typeof(n2) ? Object.values(n2) : [];
      }, setupClickTracking: function e2() {
        t.addEventListener("click", this.handleClick.bind(this), true);
      }, extractElementText: function e2(t2) {
        var n2 = "";
        return !n2 && t2 && void 0 !== t2.textContent && (n2 = t2.textContent.trim()), t2 && void 0 !== t2.innerText && (n2 = t2.innerText.trim()), !n2 && t2 && t2.tagName && "input" === t2.tagName.toLowerCase() && (n2 = t2.getAttribute("value") || ""), !n2 && t2 && (n2 = t2.getAttribute("aria-label") || t2.getAttribute("data-text") || t2.getAttribute("title") || ""), n2.trim();
      }, extractHref: function e2(t2) {
        if (t2) {
          if (t2.tagName && "a" === t2.tagName.toLowerCase() && t2.href) return this.readAnchorHref(t2);
          var n2 = t2.closest("a");
          return n2 ? this.readAnchorHref(n2) : void 0;
        }
      }, readAnchorHref: function e2(t2) {
        var n2 = t2.href, r2, i2;
        return "string" == typeof n2 ? n2 : n2 && n2.baseVal || void 0;
      }, handleClick: function t2(n2) {
        var r2 = n2.target;
        if (this.trackedElements && this.trackedElements.length) {
          var i2 = n2 && n2.target && n2.target.form;
          if (!i2 || i2.checkValidity()) {
            var o2 = this.findAllMatchingTrackedElements({ clickedElement: r2, sendCodelessDebugEvents: this.isCodelessDebugEventsAllowed(), isAdvancedMatchingEnabled: this.isAdvancedMatchingEnabled(), isSelectorMatchingByNativeCSSEnabled: this.isSelectorMatchingByNativeCSSEnabled(), publisherName: p });
            if (o2 && o2.length) {
              var a2 = this;
              o2.forEach(function(t3) {
                t3.eventNames && t3.eventNames.length && t3.eventNames.forEach(function(t4) {
                  a2.pushEvent(t4), e._tfa.lastNonAutoTrackedClickEvent = n2;
                });
              });
            }
          }
        }
      }, isCodelessDebugEventsAllowed: function t2() {
        return e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(s, false, f);
      }, isAdvancedMatchingEnabled: function t2() {
        return e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(a, false, f);
      }, isSelectorMatchingByNativeCSSEnabled: function t2() {
        return e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(c, false, f);
      }, getFeatureFlag: function t2(n2, r2) {
        return e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(n2, r2 || false, f);
      } }, "isCodelessDebugEventsAllowed", function e2() {
        return this.getFeatureFlag(s);
      }), _defineProperty(u, "isAdvancedMatchingEnabled", function e2() {
        return this.getFeatureFlag(a);
      }), _defineProperty(u, "isSelectorMatchingByNativeCSSEnabled", function e2() {
        return this.getFeatureFlag(c);
      }), _defineProperty(u, "findAllMatchingTrackedElements", function e2(t2) {
        var n2 = t2.clickedElement, r2 = this.getElementPath(n2), i2 = this.extractElementText(n2), o2 = this.extractHref(n2), a2 = t2.sendCodelessDebugEvents, s2 = t2.publisherName, c2 = t2.isAdvancedMatchingEnabled, l2 = t2.isSelectorMatchingByNativeCSSEnabled;
        try {
          var u2;
          return this.trackedElements.filter(function(e3) {
            var t3 = this.isElementMatched({ clickedElement: n2, trackedElement: e3, legacyElementPath: r2, elementText: i2, elementHref: o2, isAdvancedMatchingEnabled: c2, isSelectorMatchingByNativeCSSEnabled: l2 });
            return t3.isMatch && a2 && this.sendCodelessDebugEvent({ matchInfo: t3, publisherName: s2 }), t3.isMatch;
          }.bind(this));
        } catch (e3) {
          var d2 = n2 ? n2.tagName : null;
          return this.sendCodelessErrorEvent({ error: e3, functionName: "findAllMatchingTrackedElements", publisherId: f, additionalContext: { clickedElementTag: d2 } }), [];
        }
      }), _defineProperty(u, "isElementMatched", function e2(t2) {
        var n2 = t2.clickedElement, r2 = t2.trackedElement, a2 = t2.legacyElementPath, s2 = t2.elementText, c2 = t2.elementHref, l2 = t2.isAdvancedMatchingEnabled, u2 = t2.isSelectorMatchingByNativeCSSEnabled;
        if (!r2) return { isMatch: false };
        var f2 = this.isMatchedBySelector({ clickedElement: n2, trackedSelector: r2.selector, legacyElementPath: a2, isSelectorMatchingByNativeCSSEnabled: u2 }), d2 = this.hasValidDisplayText(r2.displayText), p2 = !!d2 && this.isMatchedByDisplayText(r2.displayText, s2), h2 = this.isMatchedByHref(r2.href, c2), g;
        return g = l2 ? !!h2 || (r2.selector ? d2 ? f2 && p2 : f2 : p2) : f2 || p2, { legacyElementPath: a2, elementText: s2, elementHref: c2, trackedElementSelector: r2.selector, trackedElementDisplayText: r2.displayText, trackedElementHref: r2.href, isMatchedBySelector: f2, isMatchedByDisplayText: p2, isMatchedByHref: h2, isMatch: g, eventNames: r2.eventNames, matchingStrategy: l2 ? i : o };
      }), _defineProperty(u, "isMatchedBySelector", function e2(t2) {
        var n2 = t2.clickedElement, r2 = t2.trackedSelector, i2 = t2.legacyElementPath, o2 = t2.isSelectorMatchingByNativeCSSEnabled;
        if (!r2) return false;
        var a2 = function e3() {
          return i2.includes(r2);
        };
        if (!o2) return a2();
        try {
          return !!n2.matches(r2) || !!n2.closest(r2);
          var s2;
        } catch (e3) {
          var c2 = n2 ? n2.tagName : null;
          return this.sendCodelessErrorEvent({ error: e3, functionName: "isMatchedBySelector", publisherId: f, additionalContext: { trackedSelector: r2, clickedElementTag: c2 } }), a2();
        }
      }), _defineProperty(u, "unescapeEmojis", function e2(t2) {
        return t2 ? t2.replace(/\\u\{([0-9a-fA-F]+)\}/g, function(e3, t3) {
          var n2 = parseInt(t3, 16);
          return String.fromCodePoint(n2);
        }) : "";
      }), _defineProperty(u, "normalizeWhitespace", function e2(t2) {
        return t2 && "string" == typeof t2 ? t2.replace(/\s+/g, " ").trim() : "";
      }), _defineProperty(u, "hasValidDisplayText", function e2(t2) {
        return t2 && "string" == typeof t2 && t2.trim().length > 0;
      }), _defineProperty(u, "isMatchedByDisplayText", function e2(t2, n2) {
        if ("string" != typeof n2) return false;
        var r2 = this.normalizeWhitespace(this.unescapeEmojis(t2)).toLowerCase(), i2;
        return this.normalizeWhitespace(n2).toLowerCase().includes(r2);
      }), _defineProperty(u, "isMatchedByHref", function e2(t2, n2) {
        return !(!t2 || "string" != typeof t2 || void 0 === n2 || !n2.toLowerCase().includes(t2.toLowerCase()));
      }), _defineProperty(u, "sendLogMessage", function e2(t2, n2, r2) {
        if (r2) try {
          var i2 = /* @__PURE__ */ new Date(), o2 = i2.toTimeString().slice(0, 8).replace(/:/g, "%3A") + "." + i2.getMilliseconds().toString().padStart(3, "0"), a2 = new URL("https://trc.taboola.com/" + r2 + "/log/2/debug"), s2;
          a2.searchParams.set("tim", o2), a2.searchParams.set("type", n2), a2.searchParams.set("msg", JSON.stringify(t2)), new Image().src = a2.toString();
        } catch (e3) {
        }
      }), _defineProperty(u, "sendCodelessDebugEvent", function e2(t2) {
        var n2 = t2.matchInfo, r2 = t2.publisherName;
        this.sendLogMessage(n2, "CODELESS_TRACKING", r2);
      }), _defineProperty(u, "sendCodelessErrorEvent", function e2(t2) {
        var n2 = t2.error, r2 = t2.functionName, i2 = t2.publisherId, o2 = t2.additionalContext, a2 = void 0 === o2 ? {} : o2, s2, c2, l2 = { errorMessage: "string" == typeof n2 ? n2 : n2 && n2.message ? n2.message : "Unknown error", errorStack: n2 && n2.stack ? n2.stack : void 0, functionName: r2, publisherId: i2, additionalContext: a2, timestamp: (/* @__PURE__ */ new Date()).toISOString() };
        this.sendLogMessage(l2, "CODELESS_ERROR", p);
      }), _defineProperty(u, "pushEvent", function t2(r2) {
        try {
          var i2 = f;
          if (!i2) return void this.sendCodelessErrorEvent({ error: "Could not find valid publisher id", functionName: "pushEvent", publisherId: null, additionalContext: { eventName: r2, configPublisherId: n.publisherId, tfaFirstPublisherId: e._tfa && e._tfa.config && e._tfa.config.firstPublisherId } });
          i2 = parseInt(i2, 10), e._tfa.push({ notify: "event", name: r2, id: i2 });
        } catch (e2) {
          this.sendCodelessErrorEvent({ error: e2, functionName: "pushEvent", publisherId: f, additionalContext: { eventName: r2, parsedId: i2 } });
        }
      }), _defineProperty(u, "getElementPath", function e2(n2) {
        for (var r2 = [], i2 = n2; i2 && i2 !== t; ) {
          var o2 = i2.tagName.toLowerCase(), a2 = i2.id ? "#" + i2.id : "", s2 = "";
          i2.className && (s2 = "." + Array.from(i2.classList || i2.className.split(" ")).join(".")), r2.unshift(o2 + a2 + s2), i2 = i2.parentElement;
        }
        return r2.join(" > ");
      }), u), h();
    }
    function h() {
      e._tfa && e._tfa.config && ("complete" === t.readyState || "interactive" === t.readyState ? setTimeout(function() {
        r[d].init();
      }, 0) : t.addEventListener("DOMContentLoaded", function() {
        r[d].init();
      }));
    }
  }, e.TRC.codelessTrackingInit();
})(window, document, { publisherName: "taboolaaccount-richellepaynecactusglobalcom", publisherId: 1973983, jsScope: window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"] }), (function(e, t, n) {
  var r = n.jsScope;
  e.TRC = e.TRC || {};
  var i = "tfa:allow-codeless-error-reporting", o = "scriptLoadFailure", a = "cspViolation", s = "windowError", c = "codelessInitCheck", l = "heavyAdIntervention";
  function u() {
    if (!isNaN(parseInt(n.publisherId, 10))) return n.publisherId;
    if (e._tfa && e._tfa.config && e._tfa.config.firstPublisherId) {
      var t2 = e._tfa.config.firstPublisherId;
      if (!isNaN(parseInt(t2, 10))) return t2;
    }
    return null;
  }
  var f = u();
  if (f && e._tfa && e._tfa.config && e._tfa.config.safeGet && e._tfa.config.safeGet(i, true, f)) {
    var d, p = r["codelessTracking-" + f];
    if (p && p.sendLogMessage) {
      var h = "string" == typeof n.publisherName && -1 === n.publisherName.indexOf("${") ? n.publisherName : null, g = t.getElementById("codeless_script");
      g && g.addEventListener("error", function() {
        b({ error: "Script failed to load: " + (g.src || "unknown"), errorType: o, publisherId: f, additionalContext: { scriptSrc: g.src } });
      }), t.addEventListener("securitypolicyviolation", function(e2) {
        var t2 = e2.blockedURI ? e2.blockedURI.split("?")[0] : "";
        t2 && (t2.indexOf("codeless") > -1 || t2.indexOf("realizeperformance") > -1 || t2.indexOf("code.taboola.com") > -1) && b({ error: "CSP violation: " + e2.violatedDirective, errorType: a, publisherId: f, additionalContext: { blockedURI: e2.blockedURI, violatedDirective: e2.violatedDirective, originalPolicy: (e2.originalPolicy || "").substring(0, 200) } });
      }), e.addEventListener("error", function(e2) {
        e2.filename && r.codeless && r.codeless.isCodelessResourceUrl(e2.filename) && b({ error: e2.error || e2.message, errorType: s, publisherId: f, additionalContext: { filename: e2.filename, lineno: e2.lineno, colno: e2.colno } });
      });
      var v = t.referrer && "string" == typeof t.referrer && t.referrer.indexOf("ads.realizeperformance.com") > -1, m = false;
      try {
        m = !!sessionStorage.getItem("taboola-codeless-active");
      } catch (e2) {
      }
      if ((v || m) && !g) {
        var y = !!(e._tfa && e._tfa.config && e._tfa.config.safeGet), S = y && e._tfa.config.safeGet("tfa:allow-codeless-tracking", false, f);
        b({ error: "Codeless expected but not loaded", errorType: c, publisherId: f, additionalContext: { referrerFromRealize: v, codelessInSessionStorage: m, tfaConfigAvailable: y, featureFlagEnabled: !!S } });
      }
      "function" == typeof e.ReportingObserver && g && new e.ReportingObserver(function(e2) {
        var n2 = e2.find(function(e3) {
          return e3.body && "HeavyAdIntervention" === e3.body.id;
        });
        n2 && b({ error: n2.body.message || "Heavy Ad Intervention", errorType: l, publisherId: f, additionalContext: { iframeStillInDom: !!t.getElementById("taboola-codeless-events"), reportId: n2.body.id, reportUrl: n2.url } });
      }, { types: ["intervention"], buffered: true }).observe();
    }
  }
  function b(e2) {
    var t2 = e2.error, n2 = e2.errorType, r2 = e2.additionalContext || {}, i2, o2, a2 = { errorMessage: "string" == typeof t2 ? t2 : t2 && t2.message ? t2.message : "Unknown error", errorStack: t2 && t2.stack ? t2.stack : void 0, errorType: n2, publisherId: e2.publisherId, additionalContext: r2, timestamp: (/* @__PURE__ */ new Date()).toISOString() };
    p.sendLogMessage(a2, "CODELESS_LOADING_ERROR", h);
  }
})(window, document, { publisherName: "taboolaaccount-richellepaynecactusglobalcom", publisherId: 1973983, jsScope: window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"] }), (function(e, t, n) {
  var r = t.tfaPageManager || {}, i = "_tfa", o = window[i] = window[i] || [], a = o.TEM || {}, s = { event: he, subscription: ve }, c = /(\S+)taboola(\S+|)\.com\/libtrc\/unip\/(\S+)\/tfa\.js(\S+|)/, l = "script[src*='/tfa.js']", u = "//", f, d = ["notify", "id"], p = "JS_PIXEL", h = { name: "en", url: "item-url", referrer: "ref", timestamp: "tim", integrationType: "it" }, g = -1, v = { protocol: "https:", host: "trc.taboola.com", httpMethod: "get", loggerEventName: "unip", logToConsole: true }, m = { EMPTY_COMMAND: "EMPTY_COMMAND", MISSING_NOTIFY: "MISSING_NOTIFY", INVALID_NOTIFY: "INVALID_NOTIFY", MISSING_NAME: "MISSING_NAME", INVALID_ID: "INVALID_ID" }, y = { TFA_VALIDATION_ERROR: "TFA_VALIDATION_ERROR" }, S = ((k = {})["page_view"] = me, k), b = (function() {
    var e2 = {};
    return e2[t.sharedEvents.REQUEST_ID_CREATION_TIMEOUT] = "to", e2[t.sharedEvents.REQUEST_ID_CREATION_ERROR] = "err", e2[t.sharedEvents.REQUEST_ID_CREATION_JS_ERROR] = "jserr", e2[t.sharedEvents.INVALID_TRK_RESPONSE] = "itrkr", e2;
  })(), E = !isNaN(parseFloat(1973983)), I = "callback", C = "ler", T = "_tfaOverrideConfig", _ = "lt", w = "tfa-", k;
  function R() {
    var e2 = Se();
    e2.initialized && e2.domAccountId && setTimeout(function() {
      for (var e3 = Se().asyncQueue; e3.length; ) be(e3.shift());
    }, 0);
  }
  function O() {
    var e2 = P(), t2;
    if (e2 && e2.src && (t2 = e2.src.replace(c, "$3"))) return /^\d+$/.test(t2) ? parseInt(t2, 10) : (Ie("Value '" + t2 + "' is invalid for 'id' param in script source url '" + e2.src + "'. Only numeric values are allowed."), g);
  }
  function P() {
    for (var e2 = document.querySelectorAll(l), t2, n2 = 0; n2 < e2.length; n2++) if ((t2 = e2[n2]).src && t2.src.indexOf("/unip/") > 0) return t2;
  }
  function A() {
    return t.eventUtils.getDateNow();
  }
  function U(e2) {
    e2["ce"] = "subscr";
  }
  function N(e2) {
    var t2 = r.getSessionDataFirstPartyCookie();
    void 0 !== t2 && t2 && (e2["sd"] = t2);
  }
  function D(e2) {
    var t2 = x();
    t2 && (e2["ui"] = t2);
  }
  function x() {
    try {
      var e2 = t.tfaUserId.getUserId(), n2 = r.getValue("user-id");
      if (e2 || n2) return e2 || n2;
    } catch (e3) {
      Ie("Error while trying to add user-id param", e3);
    }
  }
  function L(e2) {
    try {
      var n2 = t.tfaUserId.getClickId();
      n2 && (e2[t.tfaUserId.CLICK_ID_KEY] = n2);
    } catch (t2) {
      Ie("Error while trying to addClickIdParam, params=" + JSON.stringify(e2), t2);
    }
  }
  function M(e2) {
    try {
      var n2 = t.tfaUserId.getCnxClickId();
      n2 && (e2[t.cnxUtil.CNX_CLICK_ID_KEY] = n2);
    } catch (t2) {
      Ie("Error while trying to addCnxClickIdParam, params=" + JSON.stringify(e2), t2);
    }
  }
  function j(e2, n2) {
    try {
      if (!o.config.safeGet("unip:add-click-id-source", true, n2)) return;
      var r2 = t.tfaUserId.getClickIdSource();
      r2 && (e2["cis"] = r2);
    } catch (t2) {
      Ie("Error while trying to addClickIdSourceParam, params=" + JSON.stringify(e2), t2);
    }
  }
  function V(e2) {
    var n2 = Se();
    n2.referrer || (n2.referrer = t.trk.getReferrer()), e2[h.referrer] = n2.referrer;
  }
  function B(e2, t2) {
    var n2 = h.url, r2;
    Ae(_e(e2), t2) && (e2[n2] = e2[n2] || document.location.href);
  }
  function F(e2) {
    var t2 = {}, n2 = false, r2;
    for (var i2 in e2[h.timestamp] = A(), e2) !e2.hasOwnProperty(i2) || d.indexOf(i2) >= 0 || (t2[r2 = h.hasOwnProperty(i2) ? h[i2] : i2] = e2[i2], n2 = true);
    return n2 && t2;
  }
  function K(e2, t2) {
    J(t2), q(e2, t2);
  }
  function G(e2) {
    var n2;
    if (t.privacySandbox && t.privacySandbox.isProtectedAudienceSupported()) try {
      n2 = JSON.parse(e2), t.privacySandbox.joinInterestGroupsInIframe(n2);
    } catch (e3) {
    }
  }
  function $() {
    200 === this.status && G(this.responseText);
  }
  function H(e2) {
    return !!(t.privacySandbox && t.privacySandbox.isProtectedAudienceSupported() && e2 && "pre_d_eng_tb" !== e2[h.name]) && (e2["psb"] = "true", true);
  }
  function q(e2, n2) {
    var r2 = we(e2) + u + ke(e2, n2), i2, o2;
    ae(n2, e2), W(n2, e2), (o2 = H(n2)) && (i2 = $);
    try {
      t.TRCLogger[v.httpMethod](r2, v.loggerEventName, Q(n2, e2), e2, i2);
    } catch (t2) {
      Ie("Error while trying to send to server event with id '" + e2 + "' and params '" + JSON.stringify(n2) + "'.", t2);
    }
  }
  function Q(e2, t2) {
    var n2 = z(t2), r2, i2;
    if (!n2) return e2;
    for (i2 in r2 = {}, e2) e2.hasOwnProperty(i2) && (r2[i2] = e2[i2]);
    return r2[_] = n2, r2;
  }
  function z(t2) {
    var n2, r2, i2, o2;
    try {
      if ("string" == typeof (o2 = (i2 = (r2 = (n2 = e[T]) && "object" === _typeof(n2) ? n2["" + t2] : null) && "object" === _typeof(r2) ? r2.systemFlags : null) && "object" === _typeof(i2) ? i2.loaderType : null) && o2) return o2.substring(0, w.length) === w ? o2 : w + o2;
    } catch (e2) {
    }
  }
  function J(e2) {
    var t2 = x(), n2 = e2[I];
    if (n2) {
      if (!t2) return Ce("No UserId to notify callback"), void delete e2[I];
      if ("function" != typeof n2) return Ce("Callback function parameter is not a function " + n2), void delete e2[I];
      try {
        n2({ userId: t2 });
      } catch (e3) {
        Ie("Error calling advertiser callback", e3);
      }
      delete e2[I];
    }
  }
  function W(e2, t2) {
    D(e2), L(e2), j(e2, t2), M(e2), V(e2), de(e2), B(e2, t2), ee(e2), Y(e2), ie(e2, t2), Z(e2, t2), oe(e2, t2), X(e2);
  }
  function Y(e2) {
    var n2 = t.lastExternalReferrer.getLastExternalReferrer();
    n2 && (e2[C] = n2);
  }
  function X(e2) {
    var t2 = h.integrationType, n2 = e2[t2];
    n2 ? n2 !== p && (r.currentIntegrationType = n2) : r.currentIntegrationType ? e2[t2] = r.currentIntegrationType : (r.scriptIntegrationType || (r.scriptIntegrationType = Ue(), r.scriptIntegrationType && r.scriptIntegrationType !== p && (r.currentIntegrationType = r.scriptIntegrationType)), r.scriptIntegrationType ? e2[t2] = r.scriptIntegrationType : e2[t2] = p);
  }
  function Z(e2, n2) {
    var r2;
    o.config.safeGet("unip:collect-cookie-banner-consent:enabled", true, n2) && (r2 = t.trk.parseCookieBanner()) && (e2.cbp = r2.cookieBannerProvider.providerName, e2.cbpv = r2.cookieBannerProvider.version, r2.cookieBannerConsent.tcString && o.config.safeGet("unip:send-tc-string:enabled", true, n2) ? (e2.tcs = r2.cookieBannerConsent.tcString, void 0 !== r2.cookieBannerConsent.gdprApplies && (e2.ga = r2.cookieBannerConsent.gdprApplies), void 0 !== r2.cookieBannerConsent.cmpStatus && (e2.cmps = r2.cookieBannerConsent.cmpStatus)) : r2.cookieBannerConsent.consentData && (e2.cbcd = r2.cookieBannerConsent.consentData));
  }
  function ee(e2) {
    e2 && a && a.ESU && a.ESU.getIsLocalStorageAvailable() && (te(e2), ne(e2), re(e2));
  }
  function te(e2) {
    a.TOS && (e2.tos = a.TOS.getTimeOnSite());
  }
  function ne(e2) {
    if (a.SSD) {
      var n2 = a.SSD.getMetric(), r2 = t.eventUtils.hashString(window.location.href);
      a.SSD.isURLVisited(r2) || n2++, e2.ssd = n2;
    }
  }
  function re(e2) {
    a.SCD && (e2.scd = a.SCD.getScrollDepth());
  }
  function ie(e2, n2) {
    o.config.safeGet("unip:add-ccpa-params", true, n2) && t.trk.getCcpaParam(function(t2) {
      t2 && (e2["ccpaPs"] = t2);
    });
  }
  function oe(e2, n2) {
    if (o.config.safeGet("unip:add-gpp-params", false, n2)) try {
      t.trk.getGppParam(function(t2) {
        t2 && (e2.cmpStatus = 0, e2.applicableSections = t2.pingData.applicableSections, e2.gppString = t2.pingData.gppString);
      });
    } catch (e3) {
    }
  }
  function ae(e2, t2) {
    ce(e2), le(e2, t2), ue(e2, t2);
  }
  function se(e2, t2) {
    U(t2), N(t2), ge(e2, t2);
  }
  function ce(e2) {
    e2["vi"] = t.trk.getViewId();
  }
  function le(e2, n2) {
    var r2 = t.trk.getPublisherRequestId(n2);
    r2 && (e2["ri"] = r2);
  }
  function ue(e2, n2) {
    var r2 = t.trk.getPublisherSessionData(n2);
    r2 && (e2["sd"] = r2);
  }
  function fe(e2, t2) {
    e2["mrir"] = t2;
  }
  function de(e2) {
    e2["cv"] = n;
  }
  function pe(e2, n2) {
    var r2 = Se(), i2;
    if (!t.trk.getPublisherRequestId(e2)) {
      if (t.trk.isRequestProcessing(e2)) return void r2.messageDelayer.delayMessage(e2, n2, { successCallback: K, failCallback: function e3(t2, n3, r3, i3) {
        var o2 = b[i3];
        o2 || (o2 = i3), fe(n3, o2), q(t2, n3);
      }, timeoutInMillis: Te(e2) });
      fe(n2, t.trk.getRequestStatus(e2));
    }
    q(e2, n2);
  }
  function he(e2, n2) {
    var r2 = F(e2), i2 = _e(r2), o2 = S[i2];
    if (n2 = parseInt(n2, 10), !o2 || !o2(r2, n2)) {
      if (Oe(n2)) {
        if (Pe(n2)) return void pe(n2, r2);
        t.trk.getPublisherRequestId(n2) || fe(r2, "wffo");
      } else fe(r2, "ttd");
      q(n2, r2);
    }
  }
  function ge(e2, t2) {
    void 0 !== e2["sourceurl"] && e2["sourceurl"] && (t2["surl"] = e2["sourceurl"]);
  }
  function ve(e2, t2) {
    var n2 = F(e2);
    se(e2, n2), q(parseInt(t2, 10), n2);
  }
  function me(e2, n2) {
    var r2 = Se(), i2 = false;
    return n2 && (i2 = Re(n2), W(e2), r2.pageViewAccountIds[n2] = parseInt(n2, 10), e2["external-pixel-id"] && (r2.externalPixelId = e2["external-pixel-id"]), e2["external-source"] && (r2.externalSource = e2["external-source"]), t.eventUtils.dispatchEvent(t.sharedEvents.PAGE_VIEW, { accountId: n2, publisherIdType: t.publisherIdType.ID, pageViewInitiator: t.pageViewInitiator.TFA, isUnifiedPageView: i2, metadata: e2 })), i2;
  }
  function ye(e2) {
    return e2 ? e2.notify ? s.hasOwnProperty(e2.notify) ? e2.name ? !(e2.hasOwnProperty("id") && !/^\d+$/.test(e2.id)) || (Ee(m.INVALID_ID, e2, "Value '" + e2.id + "' is invalid for 'id' field in command '" + JSON.stringify(e2) + "'. Only numeric values are allowed."), false) : (Ee(m.MISSING_NAME, e2, "Mandatory 'name' field is missing in command '" + JSON.stringify(e2) + "'."), false) : (Ee(m.INVALID_NOTIFY, e2, "Value '" + e2.notify + "' is invalid for 'notify' field in command '" + JSON.stringify(e2) + "'."), false) : (Ee(m.MISSING_NOTIFY, e2, "Mandatory 'notify' field is missing in command '" + JSON.stringify(e2) + "'."), false) : (Ee(m.EMPTY_COMMAND, e2, "Command is '" + e2 + "'."), false);
  }
  function Se() {
    return window && window[i] && window[i].TUP || {};
  }
  function be(e2) {
    var t2, n2;
    if (ye(e2)) if (t2 = Se(), n2 = e2.id || t2.domAccountId) {
      if (n2 !== g) try {
        s[e2.notify](e2, n2);
      } catch (t3) {
        Ie("An error occurred while handling command '" + JSON.stringify(e2) + "'.", t3);
      }
    } else t2.asyncQueue.push(e2);
  }
  function Ee(e2, n2, r2) {
    var i2 = Se();
    t.eventUtils.dispatchEvent(y.TFA_VALIDATION_ERROR, { accountId: i2.domAccountId, errorCode: e2, command: n2 }), Ie(r2);
  }
  function Ie(e2, t2) {
    v.logToConsole && Ce(e2, t2);
  }
  function Ce(e2, t2) {
    t2 ? console.log("Taboola Pixel: " + e2, t2) : console.log("Taboola Pixel: " + e2);
  }
  function Te(e2) {
    return 500 + o.config.safeGet("tfa:trk:tracking-request-timeout", 2e3, e2);
  }
  function _e(e2) {
    return e2[h.name];
  }
  function we(e2) {
    return o.config.safeGet("tfa:default-protocol", v.protocol, e2);
  }
  function ke(e2, t2) {
    var n2 = _e(t2), r2;
    return o.config.safeGet("tfa:event-host-map", {}, e2)[n2] || v.host;
  }
  function Re(e2) {
    return Oe(e2) && o.config.safeGet("tfa:trk:is-unified-page-view", false, e2);
  }
  function Oe(e2) {
    return o.config.safeGet("tfa:trk:enabled", true, e2);
  }
  function Pe(e2) {
    return o.config.safeGet("tfa:trk:wait-for-request-id", true, e2);
  }
  function Ae(e2, t2) {
    var n2 = o.config.safeGet("tfa:add-item-url:event-list", [], t2);
    return "*" === n2 || n2.indexOf(e2) >= 0;
  }
  function Ue() {
    var e2 = P(), t2;
    if (e2 && e2.src && (t2 = e2.src.match(/[?&]it=([^&]+)/)) && t2[1]) try {
      return decodeURIComponent(t2[1]);
    } catch (e3) {
      return t2[1];
    }
  }
  function Ne() {
    var e2 = o.TUP = o.TUP || {}, n2 = o.config.safeGet("tfa:get-publisher-id-from-baker", false);
    e2.domAccountId = e2.domAccountId || (n2 && E ? 1973983 : O()), e2.initialized || (e2.push = o.TUP.push || be, e2.initialized = true, e2.asyncQueue = [], e2.EVENTS = y, e2.pageViewAccountIds = {}, e2.messageDelayer = new t.MessageDelayer("publisherId", t.sharedEvents.REQUEST_ID_CREATED, [t.sharedEvents.REQUEST_ID_CREATION_JS_ERROR, t.sharedEvents.REQUEST_ID_CREATION_ERROR, t.sharedEvents.REQUEST_ID_CREATION_TIMEOUT, t.sharedEvents.INVALID_TRK_RESPONSE]), a && a.init && a.init(), r.scriptIntegrationType = Ue(), r.scriptIntegrationType && r.scriptIntegrationType !== p && (r.currentIntegrationType = r.scriptIntegrationType)), R();
  }
  Ne();
})(window, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"], "20261220-16-RELEASE"), (function(e, t, n) {
  var r = "_tfa", i, o = { orderid: "orderid", currency: "currency", revenue: "revenue", quantity: "quantity", name: "name", attributionGroup: "attributionGroup" }, a = { type: "marking-type" }, s = "https://trc.taboola.com/{$publishreId}log/3/{$logType}?", c = /(\S+)taboola(\S+|)\.com\/libtrc\/(\S+)\/tfa\.js(\S+|)/, l = "unip/", u = [], f = [], d = "_tecq", p = "_dcojobs", h = !isNaN(parseFloat(1973983));
  function g(e2) {
    var t2;
    switch (e2.notify) {
      case "action":
        t2 = u;
        break;
      case "mark":
        t2 = f;
        break;
      case "event":
      case "subscription":
        t2 = i.TUP;
        break;
      case "ecevent":
        var n2 = i.config && i.config.safeGet("tfa:ecomm:enabled", false, e2.id), r2 = i.config && i.config.safeGet("tfa:ecomm:cnx-enabled", false, e2.id);
        n2 || r2 ? t2 = window[d] = window[d] || [] : i.config && i.config.safeGet("tfa:dco:jobs:enabled", false, e2.id) && (t2 = window[p] = window[p] || []);
        break;
      default:
        return;
    }
    t2 && t2.push(e2);
  }
  function v() {
    return n.tfaUserId && n.tfaUserId.getUserId() ? "&ui=" + encodeURIComponent(n.tfaUserId.getUserId()) : "";
  }
  function m() {
    return n.tfaUserId && n.tfaUserId.getClickId() ? "&" + n.tfaUserId.CLICK_ID_KEY + "=" + encodeURIComponent(n.tfaUserId.getClickId()) : "";
  }
  function y() {
    var t2, n2, r2, i2;
    if (r2 = e._tfa.config.safeGet("tfa:get-publisher-id-from-baker", false) && h ? 1973983 : w()) for (t2 = 0, n2 = u.length; t2 < n2; t2++) E(b(s, { $publishreId: r2 ? r2 + "/" : "", $logType: "action" }) + "tim=" + escape(C()) + "&item-url=" + escape(I()) + k(o, u.shift()) + T() + v() + m());
  }
  function S() {
    var t2, n2, r2, i2;
    if (r2 = e._tfa.config.safeGet("tfa:get-publisher-id-from-baker", false) && h ? 1973983 : w()) for (t2 = 0, n2 = f.length; t2 < n2; t2++) E(b(s, { $publishreId: r2 ? r2 + "/" : "", $logType: "mark" }) + "tim=" + escape(C()) + "&item-url=" + escape(I()) + k(a, f.shift()) + T() + v() + m());
  }
  function b(e2, t2) {
    return e2.replace(/\{([^{}]*)\}/g, function(e3, n2) {
      var r2 = t2[n2];
      return "string" == typeof r2 || "number" == typeof r2 ? r2 : e3;
    });
  }
  function E(t2) {
    var n2 = new Image();
    e._tfa.config.safeGet("tfa:add-referrer-policy-when-firing-pixel", true) && (n2.referrerPolicy = "no-referrer-when-downgrade"), n2.src = t2;
  }
  function I() {
    return e.location.href;
  }
  function C() {
    var e2 = /* @__PURE__ */ new Date(), t2 = e2.getHours(), n2 = e2.getMinutes(), r2 = e2.getSeconds() + e2.getMilliseconds() / 1e3;
    return (t2 < 10 ? "0" : "") + t2 + ":" + (n2 < 10 ? "0" : "") + n2 + ":" + (r2 < 10 ? "0" : "") + r2.toFixed(3);
  }
  function T() {
    var n2 = e.location.search, r2 = t.referrer.match(/(\?\S+)$/g), i2 = "";
    return i2 = _(n2.replace(/^\?/, "").split(/&/)) + (r2 ? _(r2[0].replace(/^\?/, "").split(/&/)) : "");
  }
  function _(e2) {
    var t2 = "", n2, r2, i2 = "trc_";
    for (n2 = 0, r2 = e2.length; n2 < r2; n2++) 0 == e2[n2].indexOf(i2) && (t2 = t2 + "&" + e2[n2]);
    return t2;
  }
  function w() {
    var e2 = document.getElementsByTagName("script"), t2, n2, r2 = "", i2;
    for (t2 = 0, n2 = e2.length; t2 < n2; t2++) if ((i2 = e2[t2].src) && (r2 = i2.replace(c, "$3")) !== e2[t2].src && r2.indexOf(l) < 0) return r2;
    return r2;
  }
  function k(e2, t2) {
    var n2, r2 = "";
    for (n2 in e2) void 0 !== t2[n2] && (r2 += "&" + e2[n2] + "=" + t2[n2]);
    return r2;
  }
  function R(e2) {
    for (var t2 = 0; t2 < arguments.length; t2++) (e2 = arguments[t2]) instanceof Object && g(e2);
    return O(), arguments.length;
  }
  function O() {
    y(), S();
  }
  function P() {
    for (; i.length; ) R(i.shift());
  }
  function A() {
    (i = e[r] = e[r] || []).registered || (i.push = R, i.registered = true, P());
  }
  A();
})(window, document, window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"]);
/*! 20261213-19-RELEASE */
!(function(t, e, n) {
  var r = n.jsScope;
  t.TRC = t.TRC || {};
  var i = "tfa:auto-event:enabled", a = 50, u = "auto_", o = ["a", "button", "input[type=submit]", "input[type=button]", "[role=button]", "[role=link]", "[onclick]"].join(",");
  function c() {
    if (!isNaN(parseInt(n.publisherId, 10))) return n.publisherId;
    if (t._tfa && t._tfa.config && t._tfa.config.firstPublisherId) {
      var e2 = t._tfa.config.firstPublisherId;
      if (!isNaN(parseInt(e2, 10))) return e2;
    }
    return null;
  }
  function f(t2) {
    var e2 = "";
    return t2 && void 0 !== t2.innerText && (e2 = t2.innerText.trim()), !e2 && t2 && void 0 !== t2.textContent && (e2 = t2.textContent.trim()), !e2 && t2 && (e2 = t2.getAttribute("aria-label") || t2.getAttribute("data-text") || t2.getAttribute("title") || t2.getAttribute("value") || ""), e2.trim();
  }
  function s(t2) {
    if (!t2) return "";
    var e2 = t2.querySelector("img[alt]");
    return e2 ? (e2.getAttribute("alt") || "").trim() : "";
  }
  function l(t2) {
    if (!t2) return "";
    var e2 = t2.href ? t2 : t2.closest && t2.closest("a[href]");
    return e2 && e2.getAttribute("href") || "";
  }
  function p(t2) {
    var e2 = t2.toLowerCase();
    return !t2 || "#" === t2 || 0 === e2.indexOf("javascript:");
  }
  function d(t2) {
    var e2 = t2.toLowerCase();
    return 0 === e2.indexOf("mailto:") ? "mailto" : 0 === e2.indexOf("tel:") ? "phone_call" : /whatsapp\.com\/send|wa\.me\/|wa\.link\/|whatsapp:\/\/send/.test(e2) ? "connect_to_whatsapp" : "";
  }
  function v(t2) {
    if (!t2) return "";
    try {
      var e2;
      return (t2.indexOf("://") >= 0 ? new URL(t2).pathname : t2.split("?")[0].split("#")[0]).replace(/^\/|\/$/g, "").replace(/\//g, "_");
    } catch (t3) {
      return "";
    }
  }
  function h(t2) {
    return t2 ? (t2.id || t2.getAttribute("name") || "").trim() : "";
  }
  function g(t2) {
    if (!t2 || "string" != typeof t2) return "";
    var e2 = t2.toLowerCase().replace(/[\s-]+/g, "_").replace(/[^a-z0-9_]/g, "").replace(/_+/g, "_").replace(/^_|_$/g, "");
    if (!e2) return "";
    var n2 = u + e2;
    return n2.length > a && (n2 = n2.substring(0, a)), n2;
  }
  function m(t2) {
    return t2 ? "INPUT" === t2.tagName ? (t2.value || "").trim() : ((void 0 !== t2.innerText ? t2.innerText : t2.textContent) || "").trim() : "";
    var e2;
  }
  function b(t2) {
    return !(!t2 || !t2.form || "submit" !== t2.type);
  }
  function _(t2) {
    return !m(t2) && !b(t2);
  }
  function C(t2) {
    var e2 = l(t2), n2 = p(e2) ? "" : e2, r2 = g(d(n2));
    return !r2 && _(t2) ? "" : r2 || g(f(t2)) || g(s(t2)) || g(v(n2)) || g(h(t2));
  }
  function I(t2) {
    return t2 && t2.closest ? t2.matches && t2.matches(o) ? t2 : t2.closest(o) : null;
  }
  t.TRC.autoEventInit = r.autoEventInit = function() {
    var n2 = c();
    if (n2 && t._tfa && t._tfa.config && t._tfa.config.safeGet && t._tfa.config.safeGet(i, false, n2)) {
      var a2 = "autoEvent-" + n2;
      t.TRC[a2] = r[a2] = t.TRC[a2] || { init: function t2() {
        this.setupClickTracking();
      }, setupClickTracking: function t2() {
        this.boundInteractionHandler = this.handleInteraction.bind(this), e.addEventListener("click", this.boundInteractionHandler, true);
      }, handleInteraction: function e2(n3) {
        try {
          var r2 = I(n3.target);
          if (!r2) return;
          var i2 = C(r2);
          if (!i2) return;
          var a3 = n3, u3 = this;
          setTimeout(function() {
            try {
              if (t._tfa.lastNonAutoTrackedClickEvent === a3) return;
              u3.pushEvent(i2);
            } catch (t2) {
            }
          }, 0);
        } catch (t2) {
        }
      }, pushEvent: function e2(r2) {
        try {
          var i2 = parseInt(n2, 10);
          if (isNaN(i2)) return;
          t._tfa.push({ notify: "event", name: r2, id: i2 });
        } catch (t2) {
        }
      } }, u2();
    }
    function u2() {
      t._tfa && t._tfa.config && ("complete" === e.readyState || "interactive" === e.readyState ? setTimeout(function() {
        r[a2].init();
      }, 0) : e.addEventListener("DOMContentLoaded", function() {
        r[a2].init();
      }));
    }
  }, t.TRC.autoEventInit();
})(window, document, { publisherName: "taboolaaccount-richellepaynecactusglobalcom", publisherId: 1973983, jsScope: window["TFASC".indexOf("{jsScope}") >= 0 ? "TRC" : "TFASC"] });
