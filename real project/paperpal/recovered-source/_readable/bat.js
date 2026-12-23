!(function() {
  function decodeUrl$1(e2) {
    try {
      return decodeURIComponent(e2);
    } catch {
      return e2;
    }
  }
  function extractMsClkId(e2, t2) {
    if (this.stringExists(this.msClkId)) return;
    const i2 = decodeUrl$1(e2.p);
    if (this.msClkId = this.getQueryParam(i2, this.msClkIdParamName)?.replace(/;/g, "") ?? null, this.stringExists(this.msClkId)) return;
    if (this.stringExists(t2) || !this.stringExists(e2.r)) return;
    const o2 = decodeUrl$1(e2.r), parseHost = (e3) => {
      const t3 = document.createElement("a");
      return t3.href = e3, t3.hostname ? t3.hostname.toLowerCase() : "";
    }, n2 = parseHost(i2), s2 = parseHost(o2);
    this.stringExists(n2) && this.stringExists(s2) && n2 === s2 && (this.msClkId = this.getQueryParam(o2, this.msClkIdParamName)?.replace(/;/g, "") ?? null);
  }
  function addMsClkId(e2) {
    if (!this.isAdStorageAllowed()) return e2;
    let t2 = "0", i2 = this.getCookie(this.msClkIdCookieName, this.msClkIdCookieValuePrefix, this.lengthMsClkId);
    return this.stringExists(i2) || (i2 = this.getLocalStorageBackup(this.msClkIdCookieName, this.lengthMsClkId)), this.extractMsClkId(this.addUrlData({}), i2), this.stringExists(this.msClkId) ? i2 !== this.msClkId && (t2 = "1") : this.msClkId = i2, this.stringExists(this.msClkId) ? (this.setCookie(this.msClkIdCookieName, this.msClkId, this.msClkIdExpirationTime, true, true, this.msClkIdCookieValuePrefix, this.lengthMsClkId), this.getCookie(this.msClkIdCookieName, this.msClkIdCookieValuePrefix, this.lengthMsClkId) !== this.msClkId && (t2 += "N"), e2.msclkid = encodeURIComponent(this.msClkId + "-" + t2)) : e2.msclkid = "N", e2;
  }
  function decodeUrl(e2) {
    try {
      return decodeURIComponent(e2);
    } catch {
      return e2;
    }
  }
  function extractClxId(e2, t2) {
    if (this.stringExists(this.clxId)) return;
    const i2 = decodeUrl(e2.p);
    if (this.clxId = this.getQueryParam(i2, this.clxIdParamName)?.replace(/;/g, "") ?? null, this.stringExists(this.clxId)) return;
    if (this.stringExists(t2) || !this.stringExists(e2.r)) return;
    const o2 = decodeUrl(e2.r), parseHost = (e3) => {
      const t3 = document.createElement("a");
      return t3.href = e3, t3.hostname ? t3.hostname.toLowerCase() : "";
    }, n2 = parseHost(i2), s2 = parseHost(o2);
    this.stringExists(n2) && this.stringExists(s2) && n2 === s2 && (this.clxId = this.getQueryParam(o2, this.clxIdParamName)?.replace(/;/g, "") ?? null);
  }
  function addClxId(e2) {
    if (!this.isAdStorageAllowed()) return e2;
    let t2 = "0", i2 = this.getCookie(this.clxIdCookieName, this.clxIdCookieValuePrefix, this.lengthClxId);
    return this.stringExists(i2) || (i2 = this.getLocalStorageBackup(this.clxIdCookieName, this.lengthClxId)), this.extractClxId(this.addUrlData({}), i2), this.stringExists(this.clxId) ? i2 !== this.clxId && (t2 = "1") : this.clxId = i2, this.stringExists(this.clxId) ? (this.setCookie(this.clxIdCookieName, this.clxId, this.clxIdExpirationTime, true, true, this.clxIdCookieValuePrefix, this.lengthClxId), this.getCookie(this.clxIdCookieName, this.clxIdCookieValuePrefix, this.lengthClxId) !== this.clxId && (t2 += "N"), e2.clxid = encodeURIComponent(this.clxId + "-" + t2)) : e2.clxid = "N", e2;
  }
  var e = 1, t = 2, i = 4, o = 8, n = 16, s = 32, r = 64, h = 128, d = "application/x-www-form-urlencoded";
  function createTransportMarker(d2, u) {
    const l = [o, n, s, r, h];
    if (-1 === [e, t, i].indexOf(d2)) throw new RangeError("Transport marker requires exactly one method bit.");
    if (-1 === l.indexOf(u)) throw new RangeError("Transport marker requires exactly one reason bit.");
    return d2 | u;
  }
  function createEventTransport(n2) {
    const { endpoint: u, urlLengthLimit: l, serializeGet: p, serializePost: g, dependencies: m } = n2;
    function withTransportMarker(e2, t2, i2) {
      return { ...e2, etm: createTransportMarker(t2, i2) };
    }
    function recordFailure(e2) {
      m.recordFailure?.(i, e2);
    }
    function startFetch(e2, t2) {
      if (m.fetch) try {
        const o2 = g(withTransportMarker(e2, i, t2)), n3 = new Blob([o2]).size <= 65536, r2 = m.fetch(u, { method: "POST", mode: "no-cors", keepalive: n3, credentials: "include", headers: { "Content-Type": d }, body: o2 });
        Promise.resolve(r2).then(void 0, (() => {
          recordFailure(s);
        }));
      } catch {
        recordFailure(s);
      }
      else recordFailure(r);
    }
    function startBeacon(e2, i2) {
      if (m.sendBeacon) {
        try {
          const o2 = g(withTransportMarker(e2, t, i2)), n3 = m.createBeaconBody(o2, d);
          if (m.sendBeacon(u, n3)) return;
        } catch {
          return void startFetch(e2, s);
        }
        startFetch(e2, s);
      } else startFetch(e2, r);
    }
    return { send(t2) {
      !(function startImage(t3) {
        const i2 = p(withTransportMarker(t3, e, o));
        if (encodeURI(`${i2}&rn=999999`).length > l) startBeacon(t3, h);
        else if (m.createImage) try {
          const e2 = m.createImage();
          m.appendImage(e2), e2.setSource(i2);
        } catch {
          startBeacon(t3, s);
        }
        else startBeacon(t3, r);
      })(t2);
    } };
  }
  function UET(e2) {
    this.stringExists = function(e3) {
      return e3 && e3.length > 0;
    }, this.domain = "bat.bing.com", this.domainCl = "bat.bing.net", this.URLLENGTHLIMIT = 4096, this.pageLoadEvt = "pageLoad", this.customEvt = "custom", this.pageViewEvt = "page_view", void 0 === e2.Ver || "1" !== e2.Ver && 1 !== e2.Ver ? e2.Ver = 2 : e2.Ver = 1, this.uetConfig = {}, this.uetConfig.enableAdStorage = true, this.uetConfig.consent = { enabled: false, adStorageAllowed: true, adStorageUpdated: false, timeoutId: null, waitForUpdate: 0, enforced: false }, this.uetConfig.tcf = { enabled: false, vendorId: 1126, hasVendor: false, hasLoaded: false, auto: false, listenerId: void 0, timeoutId: null, gdprApplies: void 0, adStorageAllowed: void 0, measurementAllowed: void 0, personalizationAllowed: void 0 }, this.uetConfig.cusig = { hasLoaded: false, timeoutId: null, blob: {} }, this.uetConfig.debugFlags = {}, this.beaconParams = {}, this.supportsCORS = this.supportsXDR = false, this.paramValidations = { string_currency: { type: "regex", regex: /^[a-zA-Z]{3}$/, error: "{p} value must be ISO standard currency code" }, number: { type: "num", digits: 3, max: 999999999999 }, integer: { type: "num", digits: 0, max: 999999999999 }, hct_los: { type: "num", digits: 0, max: 30 }, date: { type: "regex", regex: /^\d{4}-\d{2}-\d{2}$/, error: "{p} value must be in YYYY-MM-DD date format" }, pid: { type: "pid" }, enum: { type: "enum", error: "{p} value must be one of the allowed values" }, array: { type: "array", error: "{p} must be an array with 1+ elements" }, object: { type: "object", error: "{p} must be an object with 1+ elements" }, truthy: { type: "truthy" } }, this.knownParams = { event_action: { beacon: "ea" }, event_category: { beacon: "ec" }, event_label: { beacon: "el" }, event_value: { type: "number", beacon: "ev" }, event_id: {}, page_title: {}, page_location: {}, page_path: {}, ecomm_prodid: { beacon: "prodid" }, ecomm_pagetype: { type: "enum", values: ["home", "searchresults", "category", "product", "cart", "purchase", "other"], beacon: "pagetype" }, ecomm_totalvalue: { type: "number" }, ecomm_category: {}, ecomm_query: {}, ecomm_exp: {}, hct_base_price: { type: "number" }, hct_booking_xref: {}, hct_checkin_date: { type: "date" }, hct_checkout_date: { type: "date" }, hct_length_of_stay: { type: "hct_los" }, hct_partner_hotel_id: {}, hct_total_price: { type: "number" }, hct_pagetype: { type: "enum", values: ["home", "searchresults", "offerdetail", "conversionintent", "conversion", "property", "cart", "purchase", "cancel", "other"] }, travel_destid: {}, travel_originid: {}, travel_pagetype: { type: "enum", values: ["home", "searchresults", "offerdetail", "conversionintent", "conversion", "cancel", "other"] }, travel_startdate: { type: "date" }, travel_enddate: { type: "date" }, travel_totalvalue: { type: "number" }, flight_destid: {}, flight_originid: {}, flight_pagetype: { type: "enum", values: ["home", "searchresults", "offerdetail", "cart", "purchase", "cancel", "other"] }, flight_startdate: { type: "date" }, flight_enddate: { type: "date" }, flight_totalvalue: { type: "number" }, affiliation: {}, brs_response_id: {}, checkout_option: {}, checkout_step: { type: "integer" }, content_id: {}, content_type: {}, coupon: {}, currency: { type: "string_currency", beacon: "gc" }, description: {}, fatal: {}, method: {}, name: {}, revenue_value: { type: "number", beacon: "gv" }, screen_name: {}, search_term: {}, shipping: { type: "number" }, tax: { type: "number" }, transaction_id: {}, new_customer: { type: "truthy", beacon: "nca" }, rep: {}, vid: {}, tpp: {}, gtm_tag_source: {}, items: { type: "array" }, "items.brand": {}, "items.category": {}, "items.creative_name": {}, "items.creative_slot": {}, "items.id": {}, "items.list_name": {}, "items.list_position": { type: "integer" }, "items.location_id": {}, "items.name": {}, "items.price": { type: "number" }, "items.quantity": { type: "number" }, "items.variant": {}, promotions: { type: "array" }, "promotions.creative_name": {}, "promotions.creative_slot": {}, "promotions.id": {}, "promotions.name": {}, pid: { type: "object" }, "pid.em": { type: "pid" }, "pid.email": { type: "pid", beacon: "em" }, "pid.ph": { type: "pid" }, "pid.phone_number": { type: "pid", beacon: "ph" } }, this.knownEvents = { add_payment_info: [], add_to_cart: ["revenue_value", "currency", "items"], add_to_wishlist: ["revenue_value", "currency", "items"], begin_checkout: ["revenue_value", "currency", "items", "coupon"], checkout_progress: ["revenue_value", "currency", "items", "coupon", "checkout_step", "checkout_option"], exception: ["description", "fatal"], generate_lead: ["revenue_value", "currency", "transaction_id"], login: ["method"], page_view: ["page_title", "page_location", "page_path", "rep", "tpp", "gtm_tag_source", "pid"], purchase: ["transaction_id", "revenue_value", "currency", "tax", "shipping", "items", "coupon"], refund: ["transaction_id", "revenue_value", "currency", "tax", "shipping", "items"], remove_from_cart: ["revenue_value", "currency", "items"], screen_view: ["screen_name"], search: ["search_term"], select_content: ["items", "promotions", "content_type", "content_id"], set_checkout_option: ["checkout_step", "checkout_option"], share: ["method", "content_type", "content_id"], sign_up: ["method"], view_item: ["items"], view_item_list: ["items"], view_promotion: ["promotions"], view_search_results: ["search_term"] }, this.pageLevelParams = {}, this.legacyValidPageLoadKeyNames = { rep: 1, pid: 1 }, this.legacyValidCustomEventKeyNames = { ec: 1, el: 1, ev: 1, ea: 1, gv: 1, gc: 1, prodid: 1, pagetype: 1 }, this.ambiguousValidCustomEventKeyNames = { ecomm_prodid: 1, ecomm_pagetype: 1, rep: 1, pid: 1 }, this.validRetailPageTypeValues = { home: 1, searchresults: 1, category: 1, product: 1, cart: 1, purchase: 1, other: 1 }, this.invalidKeyException = "Invalid data: Key Name: ", this.invalidEventException = "Invalid event type: Event Type: ", this.invalidPageTypeException = "Invalid pagetype value: ", this.invalidProdIdException = "The prodid value must be within 1 to 50 characters.", this.missingPageTypeException = "The pagetype parameter is required when you include the prodid parameter.", this.goalCurrencyFormatException = "gc value must be ISO standard currency code", this.missingHotelParametersException = "The hotel total price (hct_total_price) and currency parameters are required when you include other hotel parameters.", this.hotelVariableRevenueException = "The variable revenue parameter (revenue_value) cannot be sent when you include other hotel parameters.", this.evq = e2.q instanceof Array ? e2.q : [], this.evqDispatch = false, this.evqCDispatch = false, this.processEarly = { set: 1, consent: 1, config: 1 }, this.pageLoadDispatch = false, this.documentLoaded = false, this.containerLoaded = false, this.deferLoad = false, this.uetLoaded = false, this.eventPushQueue = [], this.uetInstance = this, this.domainName = null, this.sessionCookieName = "_uetsid", this.sessionExpirationTime = 86400, this.visitorExpirationTime = 33696e3, this.cookieIdMaxLength = 36, this.insightsDataMaxLength = 128, this.insightsCookieMaxLength = this.cookieIdMaxLength + 1 + this.insightsDataMaxLength, (function initializeMsClickId(e3) {
      e3.msClkIdCookieValuePrefix = "_uet", e3.msClkIdCookieName = "_uetmsclkid", e3.msClkIdParamName = "msclkid", e3.msClkIdExpirationTime = 7776e3, e3.lengthMsClkId = 32, e3.msClkId = null, e3.extractMsClkId = extractMsClkId, e3.addMsClkId = addMsClkId;
    })(this), (function initializeClxId(e3) {
      e3.clxIdCookieValuePrefix = "_uet", e3.clxIdCookieName = "_uetclxid", e3.clxIdParamName = "clxid", e3.clxIdExpirationTime = 7776e3, e3.lengthClxId = 32, e3.clxId = null, e3.extractClxId = extractClxId, e3.addClxId = addClxId;
    })(this), this.subVersion = 2, this.previousPage = null, this.snippetEventQueue = [], this.midOverride = false, this.plOverride = null, this.tzEnforced = ["Europe/Amsterdam"], this.beaconPilotTags = ["5901541"], this.checkuetHostdocumentload = function() {
      var e3 = this.uetInstance;
      if (e3.documentLoaded || !document.body || document.readyState && "interactive" !== document.readyState && "complete" !== document.readyState && "loaded" !== document.readyState || e3.deferLoad || (e3.documentLoaded = true), e3.documentLoaded) if (e3.invisibleDiv || e3.createInvisibleDiv(document.body), e3.uetConfig.disableContainer || e3.containerLoaded || e3.uetConfig.cusig.hasLoaded || e3.uetConfig.cusig.timeoutId) {
        if (false === e3.evqCDispatch) {
          e3.dispatchq(true), e3.evqCDispatch = true;
          for (var t3 = 0; t3 < e3.eventPushQueue.length; t3++) e3.eventPushQueue[t3] instanceof Array && e3.processEarly[e3.eventPushQueue[t3][0]] && e3._push(e3.eventPushQueue[t3]);
        }
        if (e3.uetConfig.consent.enabled && !e3.uetConfig.consent.timeoutId && e3.uetConfig.consent.waitForUpdate > 0) e3.uetConfig.consent.timeoutId = setTimeout((function() {
          e3.checkuetHostdocumentload();
        }), e3.uetConfig.consent.waitForUpdate);
        else if (!e3.uetConfig.tcf.enabled || e3.uetConfig.tcf.hasLoaded || e3.uetConfig.tcf.timeoutId) {
          if (!e3.uetLoaded) {
            if (e3.enforceConsent(), e3.eventPushQueue.length > 0) {
              for (t3 = 0; t3 < e3.eventPushQueue.length; t3++) e3.eventPushQueue[t3] instanceof Array && !e3.processEarly[e3.eventPushQueue[t3][0]] && e3._push(e3.eventPushQueue[t3]);
              e3.eventPushQueue = [];
            }
            e3.uetLoaded = true;
          }
        } else e3.uetConfig.tcf.timeoutId = setTimeout((function() {
          e3.checkuetHostdocumentload();
        }), 500);
      } else e3.uetConfig.cusig.timeoutId = setTimeout((function() {
        e3.preEnforce(), e3.checkuetHostdocumentload();
      }), 1500);
      else setTimeout((function() {
        e3.checkuetHostdocumentload();
      }), 5);
    }, this.tcfSubscribe = function(e3) {
      this.uetConfig.tcf.listenerId || "function" == typeof window.__tcfapi && (this.uetConfig.tcf.enabled = true, this.uetConfig.tcf.auto = e3, window.__tcfapi("addEventListener", 2, this.tcfCallback.bind(this)));
    }, this.tcfCallback = function(e3, t3) {
      if (t3) {
        e3.listenerId && (this.uetConfig.tcf.listenerId = e3.listenerId), this.uetConfig.tcf.adStorageAllowed = void 0, this.uetConfig.tcf.measurementAllowed = void 0, this.uetConfig.tcf.personalizationAllowed = void 0;
        try {
          if (this.uetConfig.tcf.gdprApplies = e3.gdprApplies, true === e3.gdprApplies) {
            var cc = function(t4) {
              return true === e3.purpose.consents[t4] || true === e3.purpose.legitimateInterests[t4];
            };
            this.uetConfig.tcf.hasVendor = true === e3.vendor.consents[this.uetConfig.tcf.vendorId] || true === e3.vendor.legitimateInterests[this.uetConfig.tcf.vendorId], this.uetConfig.tcf.hasVendor && (this.uetConfig.tcf.adStorageAllowed = cc(1), this.uetConfig.tcf.measurementAllowed = cc(7) && cc(9) && cc(10), this.uetConfig.tcf.personalizationAllowed = cc(3) && cc(4));
          }
        } catch (i3) {
        }
        this.uetConfig.tcf.hasLoaded || (this.uetConfig.tcf.hasLoaded = true, clearTimeout(this.uetConfig.tcf.timeoutId), this.uetConfig.tcf.timeoutId = null), this.handleCookieIds(), true === this.uetLoaded && this.enforceConsent(), false !== this.uetConfig.tcf.auto && true !== this.uetConfig.tcf.hasVendor || this.fireConsentPing("tcf"), true !== this.uetLoaded && this.checkuetHostdocumentload();
      }
    }, this.getClUrl = function(e3) {
      return false === this.uetConfig.enableAdStorage || false === this.uetConfig.uetLoaded ? e3.replace(this.domain, this.domainCl) : e3;
    }, this.isAdStorageAllowed = function() {
      return !(this.beaconParams.Ver < 2 || false === this.uetConfig.cookieAllowed || false === this.uetConfig.enableAdStorage);
    }, this.sanitizeTagId = function(e3) {
      1 !== e3.Ver && this.stringExists(e3.tagId) && !this.stringExists(e3.ti) && (e3.ti = e3.tagId.toString()), e3.ti && (e3.ti = e3.ti.toString(), e3.ti = e3.ti.replace(/[^\w-]/g, ""));
    }, this.isDuplicate = function(e3) {
      try {
        return !(!e3 || !e3.q || "object" != typeof e3.q) && (!(2 !== e3.Ver || !e3.q.beaconParams || 2 !== e3.q.beaconParams.Ver) && !(!e3.q.beaconParams.ti || e3.ti !== e3.q.beaconParams.ti));
      } catch (t3) {
        return false;
      }
    }, this.loadConfig = function() {
      if (this.uetConfig.cookieAllowed = true, false === e2.storeConvTrackCookies && (this.uetConfig.cookieAllowed = false), this.uetConfig.cookieDomain = "", e2.hasOwnProperty("cookieDomain") && e2.cookieDomain && "string" == typeof e2.cookieDomain && (this.uetConfig.cookieDomain = e2.cookieDomain), this.uetConfig.cookieFlags = "", e2.hasOwnProperty("cookieFlags") && e2.cookieFlags && "string" == typeof e2.cookieFlags && (this.uetConfig.cookieFlags = e2.cookieFlags), this.uetConfig.navTimingApi = false, true === e2.navTimingApi && (this.uetConfig.navTimingApi = true), this.uetConfig.errorBeaconLevel = 0, e2.hasOwnProperty("errorBeaconLevel")) {
        var t3 = e2.errorBeaconLevel;
        "number" == typeof t3 && t3 % 1 == 0 && t3 >= 0 && t3 <= 2 && (this.uetConfig.errorBeaconLevel = t3);
      }
      this.uetConfig.disableAutoPageView = false, true === e2.disableAutoPageView && (this.uetConfig.disableAutoPageView = true), this.uetConfig.disableVisibilityEvents = false, true === e2.disableVisibilityEvents && (this.uetConfig.disableVisibilityEvents = true), this.uetConfig.useUpdatedTransports = false, this.uetConfig.removeQueryFromUrls = false, true === e2.removeQueryFromUrls && (this.uetConfig.removeQueryFromUrls = true), this.uetConfig.allRep = false, true === e2.allRep && (this.uetConfig.allRep = true);
      var i3 = "_uetmsdns";
      e2.hasOwnProperty("msDnsCookie") && e2.msDnsCookie && "string" == typeof e2.msDnsCookie && (i3 = e2.msDnsCookie), this.uetConfig.msDns = "1" === this.getCookie(i3, "", 1), this.uetConfig.disableUetVid = false, true === e2.disableUetVid && (this.uetConfig.disableUetVid = true), this.uetConfig.vidCookie = "_uetvid", this.uetConfig.uidCookie = "_uetuid", e2.hasOwnProperty("uidCookie") && e2.uidCookie && "string" == typeof e2.uidCookie && (this.uetConfig.uidCookie = e2.uidCookie), this.uetConfig.gtmTagSource = void 0, e2.hasOwnProperty("gtmTagSource") && e2.gtmTagSource && "string" == typeof e2.gtmTagSource && (this.uetConfig.gtmTagSource = e2.gtmTagSource), this.uetConfig.gtagPid = false, e2.hasOwnProperty("pagePid") && e2.pagePid && "object" == typeof e2.pagePid ? this.pageLevelParams.pid = e2.pagePid : e2.hasOwnProperty("gtagPid") && true === e2.gtagPid && (this.uetConfig.gtagPid = true), this.uetConfig.enableAutoSpaTracking = false, true === e2.enableAutoSpaTracking && (this.uetConfig.enableAutoSpaTracking = true), this.uetConfig.enableAutoConsent = true, false === e2.enableAutoConsent && (this.uetConfig.enableAutoConsent = false);
      var o2 = this.getQueryParam(window.location.href, "bat_dbgff");
      if (this.stringExists(o2)) for (var n2 = o2.split("+"), s2 = 0; s2 < n2.length; s2++) this.uetConfig.debugFlags[n2[s2]] = true;
      (this.uetConfig.disableContainer = false, e2.hasOwnProperty("disableContainer") && (this.uetConfig.disableContainer = true === e2.disableContainer), e2.hasOwnProperty("alt") && (this.uetConfig.imgAlt = e2.alt), e2.hasOwnProperty("clarityProjectId") && e2.clarityProjectId && "string" == typeof e2.clarityProjectId) && ((m = document.createElement("script")).src = "https://clarity.microsoft.com/js/" + encodeURIComponent(e2.clarityProjectId), m.type = "text/javascript", m.setAttribute("crossorigin", "anonymous"), m.async = 1, m.onload = this.clarityOnLoad, document.head.appendChild(m));
      void 0 !== window.XMLHttpRequest && "withCredentials" in new XMLHttpRequest() && (this.supportsCORS = true), "undefined" != typeof XDomainRequest && (this.supportsXDR = true);
      var r2 = "https:", validBatDebug = function(e3) {
        return e3.match(/^[0-9]{13}$/) || e3.match(/^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/);
      };
      this.uetConfig.dbgCookie = "_uetdbg";
      var h2 = this.getQueryParam(window.location.href, "bat_debug");
      this.stringExists(h2) && validBatDebug(h2) ? this.setCookie(this.uetConfig.dbgCookie, h2, 0, true, false, "", this.cookieIdMaxLength) : h2 = this.getCookie(this.uetConfig.dbgCookie, "", this.cookieIdMaxLength), this.stringExists(h2) && validBatDebug(h2) && (this.uetConfig.batDebug = h2);
      var d2 = 0;
      1 === e2.Ver && void 0 !== e2.advertiserId && (d2 = e2.advertiserId), this.postURL = r2 + "//" + this.domain + "/action/" + d2, this.urlPrefix = this.postURL + "?", this.errPrefix = r2 + "//" + this.domainCl + "/action-err/" + d2 + "?", this.previewPrefix = r2 + "//" + this.domain + "/actionp/" + d2 + "?";
      var u = 1 !== e2.Ver ? { ti: 0, Ver: 0, tm: 1, Tag: 0, EXT_Data: 0 } : { Ver: 0, tagId: 0, Tag: 0, Sig: 0, EXT_Data: 0 };
      for (var l in e2) u.hasOwnProperty(l) && (this.beaconParams[l] = 1 === u[l] ? encodeURIComponent(e2[l]) : e2[l]);
      this.beaconParams.mid = this.getUuidV4(true), this.beaconParams.bo = 0;
      var p = void 0;
      for (s2 = 0; s2 < 5 && (p = "ueto_" + this.makeRandomStr(10), window[p]); s2++) ;
      if (this.stringExists(e2.ti)) {
        var g = window.navigator.userLanguage || window.navigator.language;
        this.stringExists(g) && 0 === g.indexOf("de") && -1 !== ["56004448", "5798164", "20132024", "4000835", "4074038"].indexOf(e2.ti) && (this.uetConfig.deBlock = true, this.uetConfig.cookieAllowed = false);
      }
      try {
        this.stringExists(p) && !window[p] ? window[p] = this.uetInstance : p = void 0;
      } catch (m2) {
      }
      if (this.stringExists(e2.ti) && !this.uetConfig.disableContainer) {
        var m = document.createElement("script"), f = r2 + "//" + this.domain + "/p/action/" + encodeURIComponent(e2.ti) + ".js";
        this.stringExists(this.uetConfig.batDebug) && (f += "?bat_debug=" + this.uetConfig.batDebug), m.src = f, m.type = "text/javascript", m.async = 1, m.onload = this.containerOnLoad.bind(this), p && m.setAttribute("data-ueto", p), document.head.appendChild(m);
      }
      var v = [], C = this;
      if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues && "Windows" === navigator.userAgentData.platform && v.push(navigator.userAgentData.getHighEntropyValues(["platformVersion"]).then((function(e3) {
        e3.hasOwnProperty("platformVersion") && (C.uetConfig.uach = {}, C.uetConfig.uach.pv = encodeURIComponent(e3.platformVersion));
      }), (function(e3) {
        return new Error("Error requesting UA CH: " + e3);
      }))), "cookieDeprecationLabel" in navigator && v.push(navigator.cookieDeprecationLabel.getValue().then((function(e3) {
        C.stringExists(e3) && (C.uetConfig.cdl = encodeURIComponent(e3));
      }), (function(e3) {
        return new Error("Error requesting cookieDeprecationLabel: " + e3);
      }))), v.length > 0 && window.Promise && window.Promise.allSettled) {
        this.deferLoad = true;
        var y = setTimeout((function() {
          C.deferLoad = false;
        }), 50);
        Promise.allSettled(v).then((function(e3) {
          C.deferLoad = false, clearTimeout(y);
        }));
      }
      if (this.stringExists(this.uetConfig.batDebug) && window.opener && this.stringExists(e2.ti)) {
        var w = "https://ui.ads.microsoft.com";
        if (document.referrer && window.URL) {
          var b = new URL(document.referrer);
          "https:" === b.protocol && /\.microsoft\.com$/.test(b.hostname) && (w = b.origin);
        }
        window.opener.postMessage({ type: "AckBatDbgMode", tagId: e2.ti }, w);
      }
    }, this.makeRandomStr = function(e3) {
      for (var t3 = "", i3 = 0; i3 < Math.ceil(e3 / 2); i3++) t3 += this._SB(Math.floor(256 * Math.random()));
      return t3.slice(-e3);
    }, this.push = function() {
      var e3, t3, i3 = arguments, o2 = false;
      if (1 === i3.length) if (e3 = "event", i3[0] === this.pageLoadEvt) t3 = [this.pageViewEvt, {}], o2 = true;
      else {
        if (i3[0] instanceof Array) {
          if (!(i3[0].length > 0)) return;
          i3[0] = i3[0][0];
        }
        t3 = ["", i3[0] || {}], o2 = true;
      }
      else {
        if (!(i3.length > 1 && i3[0] !== this.pageLoadEvt)) return;
        e3 = i3[0], t3 = Array.prototype.slice.call(i3, 1);
      }
      this.uetInstance.uetLoaded || this.uetInstance.documentLoaded && this.evqCDispatch && this.processEarly[e3] ? this.uetInstance._push([e3, t3, o2]) : this.uetInstance.eventPushQueue.push([e3, t3, o2]);
    }, this._push = function(e3) {
      if (e3[1] instanceof Array) {
        if ("event" === e3[0]) {
          var t3 = e3[1][1] || {}, i3 = e3[1][0];
          if (null == i3) return;
          var o2 = i3 === this.pageViewEvt ? this.pageLoadEvt : this.customEvt;
          this.evt(o2, i3, t3, e3[2]);
        } else if ("set" === e3[0]) {
          if ("object" != typeof e3[1][0]) return;
          for (var n2 in e3[1][0]) if (this.knownParams.hasOwnProperty(n2) && (this.pageLevelParams[n2] = e3[1][0][n2], "pid" === n2 && true === this.pageLoadDispatch)) {
            var s2 = this.validateSubparams({ pid: e3[1][0][n2] }, "");
            s2.hasOwnProperty("pid") && this.firePidEvent(s2.pid);
          }
        } else if ("consent" === e3[0]) {
          var r2 = e3[1][1], h2 = e3[1][0];
          if (null === r2 || "object" != typeof r2) return;
          if (this.shouldEnforceSb()) return;
          var d2 = false;
          if (r2.hasOwnProperty("source") && this.stringExists(r2.source) && 0 === r2.source.indexOf("gtm_")) {
            if ("gtm_update" === r2.source && r2.hasOwnProperty("ad_storage")) {
              if (true !== this.uetConfig.cusig.blob.ec && true !== this.uetConfig.cusig.blob.ea) return void this.fireSendBeacon("gtmConsent", { gasc: "denied" !== r2.ad_storage ? "G" : "D" });
              d2 = true;
            } else if ("gtm_auto" !== r2.source) return;
          }
          if (this.uetConfig.consent.enabled = true, "default" === h2) {
            if (r2.hasOwnProperty("ad_storage") && false === this.uetConfig.consent.adStorageUpdated && (this.uetConfig.consent.adStorageAllowed = "denied" !== r2.ad_storage, this.uetConfig.consent.enforced = false, true === this.uetConfig.tcf.auto && (this.uetConfig.tcf.enabled = false, this.uetConfig.tcf.auto = false)), this.handleCookieIds(), this.fireConsentPing("default"), r2.hasOwnProperty("wait_for_update")) {
              var u = parseInt(r2.wait_for_update, 10);
              !isNaN(u) && u > 0 && (u = Math.min(u, 1e4), this.uetConfig.consent.waitForUpdate = u);
            }
          } else "update" === h2 && r2.hasOwnProperty("ad_storage") && (this.uetConfig.consent.adStorageAllowed = "denied" !== r2.ad_storage, this.uetConfig.consent.adStorageUpdated = true, this.uetConfig.consent.enforced = false, true === this.uetConfig.tcf.auto && (this.uetConfig.tcf.enabled = false, this.uetConfig.tcf.auto = false), this.handleCookieIds(), d2 && this.fireSendBeacon("gtmConsent", { gasc: "denied" !== r2.ad_storage ? "G" : "D" }), this.fireConsentPing("update"), this.uetConfig.consent.timeoutId && true !== this.uetLoaded && (clearTimeout(this.uetConfig.consent.timeoutId), this.checkuetHostdocumentload()));
        } else if ("config" === e3[0]) {
          r2 = e3[1][1], h2 = e3[1][0];
          if (null === r2 || "object" != typeof r2) return;
          if ("tcf" === h2) {
            if (this.shouldEnforceSb()) return;
            r2.hasOwnProperty("enabled") && true === r2.enabled && this.tcfSubscribe(false);
          }
        }
      }
    }, this.dispatchq = function(e3) {
      var t3, i3;
      e3 || (this.evqDispatch = true, false === this.uetConfig.disableVisibilityEvents && "onpagehide" in window && (window.addEventListener("pageshow", this.firePageShow.bind(this)), window.addEventListener("pagehide", this.firePageHide.bind(this))), true === this.uetConfig.enableAutoSpaTracking && ("onpopstate" in window && window.addEventListener("popstate", this.documentUrlChanged.bind(this, "popstate")), this.wrapHistoryMethod("pushState"), this.wrapHistoryMethod("replaceState")));
      for (var o2 = 0; o2 < this.evq.length; o2++) if ("object" == typeof this.evq[o2]) {
        var n2 = this.evq[o2];
        if ("set" === t3) e3 && this.push(t3, n2);
        else if ("consent" === t3 || "config" === t3) e3 && void 0 !== i3 && this.push(t3, i3, n2);
        else if (e3) ;
        else if ("event" === t3) {
          var s2 = false;
          for (var r2 in this.legacyValidCustomEventKeyNames) if (n2.hasOwnProperty(r2)) {
            s2 = true;
            break;
          }
          void 0 !== i3 && (this.push(t3, i3, s2 ? {} : n2), s2 && this.push(n2));
        } else this.push(n2);
        t3 = i3 = void 0;
      } else if ("string" == typeof this.evq[o2] || this.evq[o2] instanceof String) {
        void 0 !== t3 && void 0 !== i3 && (e3 || this.push(t3, i3, {}), t3 = i3 = void 0);
        var h2 = this.evq[o2];
        void 0 !== t3 || "set" !== h2 && "consent" !== h2 && "config" !== h2 && "event" !== h2 ? void 0 !== t3 && void 0 === i3 ? i3 = h2 : t3 = i3 = void 0 : t3 = h2, o2 !== this.evq.length - 1 || "event" !== t3 || e3 || void 0 === i3 || this.push(t3, i3, {});
      } else t3 = i3 = void 0;
    }, this.invisibleDiv = null, this.invisibleFrame = null, this._SB = function(e3) {
      return (e3 + 256).toString(16).substring(1, 3);
    }, this._SU = function(e3, t3) {
      for (var i3 = "", o2 = 0; o2 < 16; o2++) t3 && o2 >= 4 && o2 <= 10 && o2 % 2 == 0 && (i3 += "-"), i3 += this._SB(e3[o2]);
      return i3;
    }, this.getRandomValues = window.crypto && window.crypto.getRandomValues && window.crypto.getRandomValues.bind(window.crypto) || window.msCrypto && window.msCrypto.getRandomValues && window.msCrypto.getRandomValues.bind(window.msCrypto) || function(e3) {
      for (var t3 = 0; t3 < e3.length; t3++) e3[t3] = Math.floor(256 * Math.random());
    }, this.getUuidV1 = function(e3) {
      try {
        var t3 = new Uint8Array(10);
        this.getRandomValues(t3);
        var i3 = 1e4 * (Date.now() + 122192928e5) + (t3[8] + (t3[9] << 8)) % 1e4, o2 = new Uint8Array(16);
        o2[3] = 255 & i3, o2[2] = i3 >> 8 & 255, o2[1] = i3 >> 16 & 255, o2[0] = i3 >> 24 & 255, i3 /= 4294967296, o2[5] = 255 & i3, o2[4] = i3 >> 8 & 255, o2[7] = i3 >> 16 & 255, o2[6] = i3 >> 24 & 255;
        for (var n2 = 0; n2 < 8; n2++) o2[n2 + 8] = t3[n2];
        return o2[8] &= 63, o2[8] |= 128, o2[6] &= 15, o2[6] |= 16, o2[10] |= 1, this._SU(o2, e3);
      } catch (s2) {
        return "";
      }
    }, this.getUuidV4 = function(e3) {
      try {
        var t3 = new Uint8Array(16);
        return this.getRandomValues(t3), t3[8] &= 63, t3[8] |= 128, t3[6] &= 15, t3[6] |= 64, this._SU(t3, e3);
      } catch (i3) {
        return "";
      }
    }, this.stringifyToRequest = function(e3, t3) {
      var i3 = "", o2 = "";
      for (var n2 in t3 && (o2 = t3 + "."), e3) "object" == typeof e3[n2] ? i3 += this.stringifyToRequest(e3[n2], o2 + n2) : i3 += o2 + n2 + "=" + e3[n2] + "&";
      return i3;
    }, this.createInvisibleElement = function(e3, t3) {
      var i3 = document.createElement(t3);
      return i3.style.width = "0px", i3.style.height = "0px", i3.style.display = "none", i3.style.visibility = "hidden", i3.id = "batBeacon" + Math.floor(1e12 * Math.random()), e3.appendChild(i3), i3;
    }, this.createInvisibleDiv = function(e3) {
      return this.invisibleDiv = this.createInvisibleElement(e3, "div"), this.invisibleDiv.id;
    }, this.fireBeaconImg = function(e3) {
      if (true !== this.uetConfig.msDns) {
        var t3 = this.createInvisibleElement(this.invisibleDiv, "img");
        t3.width = 0, t3.height = 0;
        var i3 = Math.floor(1e6 * Math.random()), o2 = e3 + "&rn=" + i3;
        return t3.setAttribute("alt", ""), this.uetConfig.imgAlt && t3.setAttribute("alt", this.uetConfig.imgAlt), t3.setAttribute("src", o2), i3;
      }
    }, this.addLoadTime = function(e3) {
      if (window.performance) {
        var t3 = window.performance.timing?.domContentLoadedEventEnd;
        if (window.performance.timing?.loadEventEnd && (t3 = window.performance.timing.loadEventEnd), void 0 !== t3 && 0 !== t3 && (e3.lt = t3 - window.performance.timing.navigationStart), this.uetConfig.navTimingApi && null != window.performance.timing) {
          for (var i3 = ["navigationStart", "unloadEventStart", "unloadEventEnd", "redirectStart", "redirectEnd", "fetchStart", "domainLookupStart", "domainLookupEnd", "connectStart", "connectEnd", "secureConnectionStart", "requestStart", "responseStart", "responseEnd", "domLoading", "domInteractive", "domContentLoadedEventStart", "domContentLoadedEventEnd", "domComplete", "loadEventStart", "loadEventEnd"], o2 = window.performance.timing[i3[0]], n2 = o2, s2 = 1; s2 < i3.length; s2++) {
            var r2 = window.performance.timing[i3[s2]];
            n2 += ",", n2 += null == r2 || 0 === r2 ? "" : r2 - o2;
          }
          n2.length <= 150 && (e3.pt = n2), null != window.performance.navigation && (e3.pn = window.performance.navigation.type + "," + window.performance.navigation.redirectCount);
        }
      }
      return e3;
    }, this.hashCode = function(e3) {
      var t3 = 0;
      if (0 === e3.length) return t3;
      for (var i3 = 0; i3 < e3.length; i3++) {
        t3 = (t3 << 5) - t3 + e3.charCodeAt(i3), t3 |= 0;
      }
      return t3;
    }, this.addPluginData = function(e3) {
      for (var t3 = [], i3 = 0; i3 < window.navigator.plugins.length; i3++) t3.push({ name: window.navigator.plugins[i3].name });
      for (var o2 = t3.sort((function(e4, t4) {
        return e4.name > t4.name ? 1 : e4.name < t4.name ? -1 : 0;
      })), n2 = "", s2 = 0; s2 < o2.length; s2++) n2 += o2[s2].name;
      return e3.pi = this.hashCode(n2), e3;
    }, this.addFraudSignals = function(e3) {
      return screen && (screen.width && (e3.sw = screen.width), screen.height && (e3.sh = screen.height), screen.colorDepth && (e3.sc = screen.colorDepth)), navigator && true === navigator.webdriver && (e3.nwd = "1"), e3;
    }, this.addUrlData = function(e3, t3) {
      t3 = true === t3;
      var i3 = false;
      if (window.window != window.top) try {
        for (var o2 = 0, n2 = window.window; o2 <= 5 && null != n2 && n2 != window.top; o2++, n2 = n2.parent) if (null != n2.document && this.stringExists(n2.document.referrer) && "about:blank" !== n2.document.referrer.toLowerCase()) {
          var s2 = n2.document.referrer;
          (true === this.uetConfig.removeQueryFromUrls || t3) && (s2 = s2.split("?")[0]), e3.p = encodeURIComponent(s2), e3.r = "", i3 = true;
          break;
        }
      } catch (u) {
      }
      if (this.stringExists(this.plOverride)) {
        s2 = this.plOverride;
        (true === this.uetConfig.removeQueryFromUrls || t3) && (s2 = s2.split("?")[0]), e3.p = encodeURIComponent(s2), e3.r = "";
      } else if (!i3) {
        var r2 = window.document.referrer;
        s2 = window.location.href;
        (true === this.uetConfig.removeQueryFromUrls || t3) && (s2 = s2.split("?")[0], r2 = r2.split("?")[0]);
        var h2 = window.location.hash, d2 = s2.indexOf(h2) >= 0 ? s2 : s2 + h2;
        e3.p = encodeURIComponent(d2), e3.r = encodeURIComponent(r2);
      }
      return t3 && delete e3.r, e3;
    }, this.addPageData = function(e3, t3) {
      t3 = true === t3, e3 = this.addPluginData(e3);
      var i3 = window.navigator.userLanguage || window.navigator.language;
      this.stringExists(i3) && (e3.lg = i3), e3 = this.addFraudSignals(e3);
      var o2 = window.document.title;
      if (this.stringExists(o2) && !this.stringExists(e3.tl) && (e3.tl = encodeURIComponent(o2).replace(/%2C/gi, ",")), window.document.head.getElementsByTagName("meta").keywords) {
        var n2 = window.document.head.getElementsByTagName("meta").keywords.content;
        this.stringExists(n2) && (e3.kw = encodeURIComponent(n2).replace(/%2C/gi, ","));
      }
      return t3 ? this.stringExists(this.previousPage) && !e3.hasOwnProperty("r") && (e3.r = this.previousPage) : (e3 = this.addUrlData(e3), e3 = this.addLoadTime(e3)), navigator.maxTouchPoints && (e3.mtp = navigator.maxTouchPoints), e3;
    }, this.removeTrailingAmp = function(e3) {
      var t3 = e3.charAt(e3.length - 1);
      return "&" !== t3 && "?" !== t3 || (e3 = e3.substring(0, e3.length - 1)), e3;
    }, this.helperError = function(e3) {
      if ("function" == typeof CustomEvent) {
        var t3 = { errMsg: e3, tagId: this.beaconParams.ti }, i3 = new CustomEvent("uetError", { detail: t3 });
        window.dispatchEvent(i3);
      }
    }, this.throwError = function(e3) {
      if (this.helperError(e3), this.uetConfig.errorBeaconLevel > 0) {
        var t3 = this.combine(this.beaconParams, { errMsg: encodeURIComponent(e3) }), i3 = this.stringifyToRequest(t3), o2 = this.removeTrailingAmp(this.errPrefix + i3);
        this.fireBeaconImg(o2);
      }
      throw e3;
    }, this.validateValue = function(e3, t3, i3, o2) {
      var n2 = 0, s2 = t3, r2 = void 0 === i3 || 0 === i3;
      return -1 !== t3.toString().indexOf(",") && (s2 = t3.replace(/,/g, "")), n2 = parseFloat(s2), (isNaN(s2) || isNaN(n2) || r2 && -1 !== n2.toString().indexOf(".")) && this.throwError(e3 + " should be " + (r2 ? "an integer" : "a number")), n2 > o2 ? this.throwError(e3 + " cannot be greater than " + o2) : n2 < 0 ? this.throwError(e3 + " cannot be less than 0") : this.getDecimalPlaces(n2) > i3 && (n2 = parseFloat(n2.toFixed(i3))), n2;
    }, this.validateRegex = function(e3, t3, i3) {
      var o2 = null == e3 ? "" : e3.toString();
      return o2.match(t3) || this.throwError(i3), o2;
    }, this.encodeParameter = function(e3) {
      return (null == e3 ? "" : e3.toString()).replace(/&/gi, "%26").replace(/#/gi, "%23");
    }, this._validateProdId = function(e3) {
      return null == e3 && this.throwError(this.invalidProdIdException), ((e3 = e3.toString()).length < 1 || e3.length > 50) && this.throwError(this.invalidProdIdException), e3;
    }, this.validateProdId = function(e3) {
      var t3 = "";
      if (e3 instanceof Array) {
        for (var i3 = 0; i3 < e3.length; i3++) e3[i3] instanceof Array && this.throwError(this.invalidProdIdException), null !== e3[i3] && void 0 !== e3[i3] && (t3 += "" !== t3 ? "," : "", t3 += encodeURIComponent(this._validateProdId(e3[i3])));
        "" === t3 && this.throwError(this.invalidProdIdException);
      } else t3 = encodeURIComponent(this._validateProdId(e3));
      return t3;
    }, this.validatePageType = function(e3, t3) {
      null == e3 && this.throwError(this.invalidPageTypeException + e3);
      var i3 = e3.toString().toLowerCase();
      return t3[i3] || this.throwError(this.invalidPageTypeException + i3), i3;
    }, this.getDecimalPlaces = function(e3) {
      if (isNaN(e3) || isNaN(parseFloat(e3))) return 0;
      var t3 = ("" + e3).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
      return t3 ? Math.max(0, (t3[1] ? t3[1].length : 0) - (t3[2] ? +t3[2] : 0)) : 0;
    }, this.sha256 = function a(e3) {
      function c(e4, t4) {
        return e4 >>> t4 | e4 << 32 - t4;
      }
      try {
        for (var t3, i3, o2 = Math.pow, n2 = o2(2, 32), s2 = "length", r2 = "push", h2 = "", d2 = [], u = 8 * e3[s2], l = a.h = a.h || [], p = a.k = a.k || [], g = p[s2], m = {}, f = 2; 64 > g; f++) if (!m[f]) {
          for (t3 = 0; 313 > t3; t3 += f) m[t3] = f;
          l[g] = o2(f, 0.5) * n2 | 0, p[g++] = o2(f, 1 / 3) * n2 | 0;
        }
        for (e3 += "\x80"; e3[s2] % 64 - 56; ) e3 += "\0";
        for (t3 = 0; t3 < e3[s2]; t3++) d2[t3 >> 2] |= e3.charCodeAt(t3) << (3 - t3) % 4 * 8;
        for (d2[r2](u / n2 | 0), d2[r2](0 | u); d2[s2]; ) {
          var v = d2.splice(0, 16), C = l;
          for (l = l.slice(0, 8), t3 = 0; 64 > t3; t3++) {
            var y = v[t3 - 15], w = v[t3 - 2], b = l[0], P = l[4], _ = l[7] + (c(P, 6) ^ c(P, 11) ^ c(P, 25)) + (P & l[5] ^ ~P & l[6]) + p[t3] + (v[t3] = 16 > t3 ? v[t3] : v[t3 - 16] + (c(y, 7) ^ c(y, 18) ^ y >>> 3) + v[t3 - 7] + (c(w, 17) ^ c(w, 19) ^ w >>> 10) | 0);
            (l = [_ + ((c(b, 2) ^ c(b, 13) ^ c(b, 22)) + (b & l[1] ^ b & l[2] ^ l[1] & l[2])) | 0].concat(l))[4] = l[4] + _ | 0;
          }
          for (t3 = 0; 8 > t3; t3++) l[t3] = l[t3] + C[t3] | 0;
        }
        for (t3 = 0; 8 > t3; t3++) for (i3 = 24; i3 >= 0; i3 -= 8) {
          var k = l[t3] >> i3 & 255;
          h2 += (16 > k ? "0" : "") + k.toString(16);
        }
        return h2;
      } catch (i4) {
        return "";
      }
    }, this.validatePid = function(e3, t3) {
      if ("" === (e3 = e3.trim().toLowerCase())) return "";
      if (!e3.match(/^[a-z0-9]{64}$/)) switch (t3) {
        case "em":
        case "email":
          var i3 = e3.split("@");
          if (2 != i3.length) {
            e3 = "";
            break;
          }
          i3[0] = i3[0].trim();
          var o2 = i3[0].indexOf("+");
          -1 != o2 && (i3[0] = i3[0].substring(0, o2)), i3[0] = i3[0].replace(/\./g, ""), i3[1] = i3[1].trim(), e3 = i3[0] + "@" + i3[1], e3 = this.sha256(e3);
          break;
        case "ph":
        case "phone_number":
          if ("+" !== (e3 = e3.replace(/[-() \t]/g, "")).charAt(0) && (e3 = "+" + e3), !e3.match(/^\+\d{11,15}$/)) {
            e3 = "";
            break;
          }
          e3 = this.sha256(e3);
          break;
        default:
          e3 = "";
      }
      return e3;
    }, this.validateParameter = function(e3, t3, i3) {
      if (t3.match(/^[a-z_]{2,32}$/) || this.throwError(e3 + " invalid parameter name"), null == i3.type || null == this.paramValidations[i3.type]) return e3.toString();
      var o2 = this.paramValidations[i3.type];
      switch (o2.type) {
        case "regex":
          var n2 = o2.error.replace("{p}", t3);
          e3 = this.validateRegex(e3, o2.regex, n2);
          break;
        case "num":
          e3 = this.validateValue(t3, e3, o2.digits, o2.max);
          break;
        case "enum":
          "" !== (e3 = e3.toString().toLowerCase()) && -1 === i3.values.indexOf(e3) && this.throwError(o2.error.replace("{p}", t3));
          break;
        case "pid":
          e3 = e3.toString(), e3 = this.validatePid(e3, t3);
          break;
        case "array":
          e3 instanceof Array && !(e3.length < 1) || this.throwError(o2.error.replace("{p}", t3)), e3 = this.validateParameterArray(e3, t3);
          break;
        case "object":
          "object" != typeof e3 ? (this.helperError(o2.error.replace("{p}", t3)), e3 = "") : e3 = this.validateParameterObject(e3, t3);
          break;
        case "truthy":
          if ("boolean" == typeof e3) e3 = e3 ? "1" : "0";
          else if ("number" == typeof e3) e3 = 0 !== e3 ? "1" : "0";
          else if ("string" == typeof e3) {
            var s2 = e3.toLowerCase().trim();
            e3 = "0" === s2 || "false" === s2 ? "0" : "1" === s2 || "true" === s2 ? "1" : "";
          } else e3 = "";
          break;
        default:
          e3 = e3.toString();
      }
      return e3;
    }, this.validateParameterObject = function(e3, t3) {
      return e3 = this.validateSubparams(e3, t3 + "."), e3 = this.removeTrailingAmp(this.stringifyToRequest(e3));
    }, this.validateParameterArray = function(e3, t3) {
      for (var i3 = 0; i3 < e3.length; i3++) "object" == typeof e3[i3] && (e3[i3] = this.validateParameterObject(e3[i3], t3));
      return e3.join(",");
    }, this.validateSubparams = function(e3, t3) {
      var i3 = {};
      for (var o2 in e3) if (this.knownParams.hasOwnProperty(t3 + o2) && null != e3[o2]) {
        var n2 = this.knownParams[t3 + o2], s2 = this.validateParameter(e3[o2], o2, n2);
        if ("string" == typeof s2 || s2 instanceof String) {
          if ("" === s2) continue;
          s2 = encodeURIComponent(s2);
        }
        i3[n2.hasOwnProperty("beacon") ? n2.beacon : o2] = s2;
      }
      return i3;
    }, this.eventBasicChecks = function(e3, t3) {
      e3 || this.throwError(this.invalidEventException + "undefined event."), e3 !== this.pageLoadEvt && e3 !== this.customEvt && this.throwError(this.invalidEventException + e3), t3 || this.throwError("undefined data object passed to validate");
    }, this.validateDataObjectNew = function(e3, t3) {
      this.eventBasicChecks(e3, t3), !t3.hasOwnProperty("ecomm_prodid") || null == t3.ecomm_prodid || "string" == typeof t3.ecomm_prodid && "" === t3.ecomm_prodid.toString() || (t3.ecomm_prodid = this.validateProdId(t3.ecomm_prodid));
      var i3 = t3.event_action;
      if (null != i3 && this.knownEvents.hasOwnProperty(i3)) {
        var o2 = this.knownEvents[i3];
        for (var n2 in o2) {
          var s2 = o2[n2];
          this.pageLevelParams.hasOwnProperty(s2) && !t3.hasOwnProperty(s2) && (t3[s2] = this.pageLevelParams[s2]);
        }
      }
      var r2 = this.validateSubparams(t3, "");
      return !r2.hasOwnProperty("pagetype") && r2.hasOwnProperty("prodid") && this.throwError(this.missingPageTypeException), r2.hasOwnProperty("pagetype") && "purchase" === r2.pagetype && r2.hasOwnProperty("ea") && "purchase" === r2.ea && r2.hasOwnProperty("ecomm_totalvalue") && !r2.hasOwnProperty("gv") && (r2.gv = r2.ecomm_totalvalue), (r2.hasOwnProperty("hct_base_price") || r2.hasOwnProperty("hct_booking_xref") || r2.hasOwnProperty("hct_pagetype") || r2.hasOwnProperty("hct_checkin_date") || r2.hasOwnProperty("hct_checkout_date") || r2.hasOwnProperty("hct_length_of_stay") || r2.hasOwnProperty("hct_partner_hotel_id")) && (r2.hasOwnProperty("hct_total_price") && r2.hasOwnProperty("gc") || this.throwError(this.missingHotelParametersException)), r2.hasOwnProperty("hct_total_price") && r2.hasOwnProperty("gv") && this.throwError(this.hotelVariableRevenueException), r2;
    }, this.validateDataObject = function(e3, t3) {
      for (var i3 in this.eventBasicChecks(e3, t3), t3) e3 === this.customEvt && (this.legacyValidCustomEventKeyNames[i3] || this.ambiguousValidCustomEventKeyNames[i3]) || e3 === this.pageLoadEvt && this.legacyValidPageLoadKeyNames[i3] || this.throwError(this.invalidKeyException + i3);
      if (t3.hasOwnProperty("pid") && (t3.pid = this.validateParameter(t3.pid, "pid", this.knownParams.pid), "" === t3.pid ? delete t3.pid : t3.pid = encodeURIComponent(t3.pid)), t3.hasOwnProperty("ev") > 0 && (t3.ev = this.validateValue("ev", t3.ev, 3, 999999999999)), t3.hasOwnProperty("gv") > 0 && (t3.gv = this.validateValue("gv", t3.gv, 3, 999999999999)), t3.hasOwnProperty("gc") > 0 && (t3.gc = this.validateRegex(t3.gc, /^[a-zA-Z]{3}$/, this.goalCurrencyFormatException)), t3.hasOwnProperty("ec") > 0 && null !== t3.ec && void 0 !== t3.ec) {
        var o2 = encodeURIComponent(t3.ec);
        t3.ec = this.encodeParameter(t3.ec), t3.ec !== o2 && (t3.ec2 = o2);
      }
      if (t3.hasOwnProperty("ea") > 0 && null !== t3.ea && void 0 !== t3.ea) {
        var n2 = encodeURIComponent(t3.ea);
        t3.ea = this.encodeParameter(t3.ea), t3.ea !== n2 && (t3.ea2 = n2);
      }
      if (t3.hasOwnProperty("el") > 0 && null !== t3.el && void 0 !== t3.el) {
        var s2 = encodeURIComponent(t3.el);
        t3.el = this.encodeParameter(t3.el), t3.el !== s2 && (t3.el2 = s2);
      }
      t3.hasOwnProperty("ecomm_prodid") > 0 && (t3.prodid = t3.ecomm_prodid, delete t3.ecomm_prodid), t3.hasOwnProperty("ecomm_pagetype") > 0 && (t3.pagetype = t3.ecomm_pagetype, delete t3.ecomm_pagetype), !t3.hasOwnProperty("pagetype") || null != t3.pagetype && "" !== t3.pagetype.toString() || delete t3.pagetype, t3.hasOwnProperty("prodid") && (null == t3.prodid || "string" == typeof t3.prodid && "" === t3.prodid) && delete t3.prodid, t3.hasOwnProperty("pagetype") > 0 ? (t3.pagetype = this.validatePageType(t3.pagetype, this.validRetailPageTypeValues), t3.hasOwnProperty("prodid") > 0 && (t3.prodid = this.validateProdId(t3.prodid))) : t3.hasOwnProperty("prodid") > 0 && this.throwError(this.missingPageTypeException);
    }, this.evt = function(e3, t3, i3, o2) {
      if (o2 = false !== o2, i3 = i3 || {}, true === this.uetConfig.disableAutoPageView && false === this.evqDispatch && this.dispatchq(false), "object" == typeof i3) {
        if (true === this.uetConfig.allRep ? i3.rep = "1" : i3.hasOwnProperty("rep") && (1 === i3.rep || "1" === i3.rep || true === i3.rep ? i3.rep = "1" : delete i3.rep), this.enforceConsent(), e3 === this.pageLoadEvt && (true === this.uetConfig.gtagPid && "enhanced_conversion_data" in window && "object" == typeof window.enhanced_conversion_data && (this.pageLevelParams.pid = { em: window.enhanced_conversion_data.email, ph: window.enhanced_conversion_data.phone_number }), o2 && this.pageLevelParams.hasOwnProperty("pid") && !i3.hasOwnProperty("pid") && (i3.pid = this.pageLevelParams.pid), i3.hasOwnProperty("page_location"))) try {
          this.plOverride = new URL(i3.page_location).toString();
        } catch (f) {
        }
        if (this.pageLevelParams.hasOwnProperty("pid") && (this.knownEvents[t3] = this.knownEvents[t3] || [], -1 === this.knownEvents[t3].indexOf("pid") && this.knownEvents[t3].push("pid")), o2 ? this.validateDataObject(e3, i3) : (i3.event_action = t3, e3 === this.customEvt && i3.hasOwnProperty("gtm_tag_source") && (i3 = this.mapGtmParams(i3)), i3 = this.validateDataObjectNew(e3, i3)), this.uetConfig.cdl && (i3.cdl = this.uetConfig.cdl), e3 === this.customEvt) {
          var n2 = [];
          for (var s2 in i3) n2.push(s2);
          if (0 === n2.length) return;
          o2 || (i3.en = "Y"), i3 = this.addUrlData(i3, true), i3 = this.addFraudSignals(i3);
        } else if (e3 === this.pageLoadEvt) {
          if (null != i3.ea && this.knownEvents.hasOwnProperty(i3.ea)) {
            var r2 = this.knownEvents[i3.ea];
            for (var h2 in i3) -1 === r2.indexOf(h2) && delete i3[h2];
          }
          var d2 = !o2 && i3.hasOwnProperty("page_path");
          if (d2) {
            if (i3.spa = "Y", false === this.pageLoadDispatch) {
              var u = {};
              u = this.addPageData(u, false), this.stringExists(u.p) && (this.previousPage = u.p), i3.r = u.r, i3.lt = u.lt, u.hasOwnProperty("pt") && (i3.pt = u.pt), u.hasOwnProperty("pn") && (i3.pn = u.pn);
            } else this.firePageHide(), this.midOverride || (this.beaconParams.mid = this.getUuidV4(true), this.beaconParams.bo = 0);
            if (i3.hasOwnProperty("page_title") && (i3.tl = i3.page_title, delete i3.page_title), this.stringExists(this.previousPage)) {
              var l = this.previousPage.toUpperCase(), p = l.indexOf("%3A%2F%2F");
              if (-1 === p) return;
              if ("%2F" === i3.page_path.substring(0, 3).toUpperCase()) {
                p += 9;
                var g = l.indexOf("%2F", p);
                i3.p = -1 === g ? this.previousPage + i3.page_path : this.previousPage.substring(0, g) + i3.page_path;
              } else i3.p = this.previousPage;
            }
          } else {
            if (true === this.pageLoadDispatch) return;
            if (true === this.uetConfig.disableAutoPageView && o2) return;
            this.stringExists(this.uetConfig.gtmTagSource) && (i3.gtm_tag_source = this.uetConfig.gtmTagSource);
          }
          if (this.uetConfig.uach) {
            var m = this.stringifyToRequest(this.uetConfig.uach);
            m = this.removeTrailingAmp(m), m = encodeURIComponent(m), i3.uach = m;
          }
          false === this.pageLoadDispatch && (this.pageLoadDispatch = true), i3 = this.addPageData(i3, d2), this.stringExists(i3.p) && (this.previousPage = i3.p);
        }
        i3.evt = e3, window.window != window.top && (i3.ifm = 1), this.addCookieIds(), e3 === this.pageLoadEvt && (i3.sv = this.subVersion, "undefined" != typeof performance && "number" == typeof performance.timeOrigin && null !== this.msClkId && (i3.plt = performance.timeOrigin.toFixed(0))), i3 = this.addConsentParams(i3), true === this.midOverride && (i3.et = "up");
        try {
          i3.cdb = this.buildConsentDetectionBlob();
        } catch (f) {
        }
        this.stringExists(this.uetConfig.batDebug) && (i3.dbg = this.uetConfig.batDebug), true !== this.uetConfig.msDns && (this.beaconParams.bo = (this.beaconParams.bo || 0) + 1, this.fireBeacon(i3), i3.abf = true), e3 === this.pageLoadEvt && i3.hasOwnProperty("pid") && this.firePidEvent(i3.pid), e3 === this.pageLoadEvt && false === this.evqDispatch && this.dispatchq(false);
      }
    }, this.removeLocalStorageBackup = function(e3) {
      try {
        localStorage.removeItem(e3 + "_exp"), localStorage.removeItem(e3);
      } catch (t3) {
      }
    }, this.setLocalStorageBackup = function(e3, t3, i3) {
      try {
        var o2 = /* @__PURE__ */ new Date();
        o2.setTime(o2.getTime() + 1e3 * i3), localStorage.setItem(e3, t3), localStorage.setItem(e3 + "_exp", o2.toUTCString());
      } catch (n2) {
      }
    }, this.getLocalStorageBackup = function(e3, t3) {
      try {
        var i3 = localStorage.getItem(e3 + "_exp");
        if (null == i3) return null;
        if (/* @__PURE__ */ new Date() > new Date(i3)) return this.removeLocalStorageBackup(e3), null;
        var o2 = localStorage.getItem(e3);
        return null == o2 || o2.length > t3 ? null : o2;
      } catch (n2) {
        return null;
      }
    }, this.getCookie = function(e3, t3, i3) {
      if (!this.stringExists(e3)) return null;
      var o2 = document.cookie;
      if (0 === o2.length) return null;
      this.stringExists(t3) || (t3 = "");
      for (var n2, s2 = 0; s2 < o2.length; ) {
        if ((n2 = o2.indexOf(e3 + "=" + t3, s2)) < 0) return null;
        if (!(n2 > 0 && " " !== o2[n2 - 1] && ";" !== o2[n2 - 1])) break;
        s2 = n2 + e3.length + 1;
      }
      var r2 = o2.indexOf(";", n2);
      r2 = r2 >= 0 ? r2 : o2.length;
      var h2 = o2.substring(n2 + e3.length + 1 + t3.length, r2);
      return h2.length > i3 ? null : h2;
    }, this._setCookie = function(e3, t3, i3, o2, n2) {
      return document.cookie = e3 + "=" + t3 + (i3 ? ";expires=" + i3.toUTCString() : "") + (o2 ? ";domain=." + o2 : "") + ";path=/" + (this.stringExists(n2) ? ";" + n2 : "");
    }, this.getHostname = function() {
      return document.location && document.location.hostname;
    }, this.setCookie = function(e3, t3, i3, o2, n2, s2, r2) {
      if (!this.stringExists(e3)) return null;
      if (this.stringExists(s2) || (s2 = ""), !this.stringExists(t3) || t3.length > r2) return null;
      var h2 = null;
      i3 > 0 && (h2 = /* @__PURE__ */ new Date()).setTime(h2.getTime() + 1e3 * i3);
      var d2 = /* @__PURE__ */ new Date();
      if (d2.setTime(0), n2 && null != h2 && this.setLocalStorageBackup(e3, t3, i3), null === this.domainName || o2) {
        var u = this.getHostname();
        if (u && "string" == typeof u && "localhost" !== u) {
          var l = u.split("."), p = l.pop();
          for (3 === l.length && Number(p) >= 0 && (l = []); l.length > 0; ) if (p = l.pop() + "." + p, ("" === this.uetConfig.cookieDomain || this.uetConfig.cookieDomain.toLowerCase() === p.toLowerCase()) && (o2 && (this._setCookie(e3, "", d2, p, this.uetConfig.cookieFlags), o2 = !!this.getCookie(e3, s2, r2)), !o2 && (this._setCookie(e3, s2 + t3, h2, p, this.uetConfig.cookieFlags), this.getCookie(e3, s2, r2)))) return void (this.domainName = p);
        }
        this.domainName = "";
      }
      this._setCookie(e3, s2 + t3, h2, this.domainName, this.uetConfig.cookieFlags);
    }, this.getQueryParam = function(e3, t3) {
      return this.stringExists(e3) && this.stringExists(t3) && !/[^\d\w]/.exec(t3) ? (new RegExp("[?&]" + t3 + "=([^&#]*)", "i").exec(e3) || [, null])[1] : null;
    }, this.addCookieIds = function() {
      this.addCookieId(this.beaconParams, "sid", "", this.sessionCookieName, this.sessionExpirationTime), this.addCookieId(this.beaconParams, "uid", "", this.uetConfig.uidCookie, 0), (function addVisitorId(e3) {
        if (e3.pageLevelParams.hasOwnProperty("vid")) {
          const t3 = e3.pageLevelParams.vid;
          if ("string" == typeof t3 && e3.stringExists(t3)) {
            const i3 = t3.replace(/[-{}]/g, "").toLowerCase();
            /^[0-9a-f]{32}$/.test(i3) && (e3.beaconParams.vid = i3, e3.beaconParams.vids = "3");
          }
        } else e3.uetConfig.disableUetVid || e3.addCookieId(e3.beaconParams, "vid", "vids", e3.uetConfig.vidCookie, e3.visitorExpirationTime);
      })(this), this.addMsClkId(this.beaconParams), this.addClxId(this.beaconParams);
    }, this.clearCookieIds = function() {
      delete this.beaconParams.sid, delete this.beaconParams.vid, delete this.beaconParams.vids, delete this.beaconParams.msclkid, delete this.beaconParams.clxid;
    }, this.handleCookieIds = function() {
      var e3 = true;
      true === this.uetConfig.consent.enabled && false === this.uetConfig.consent.adStorageAllowed && (e3 = false), true === this.uetConfig.tcf.enabled && true === this.uetConfig.tcf.hasLoaded && true === this.uetConfig.tcf.gdprApplies && true !== this.uetConfig.tcf.adStorageAllowed && (false !== this.uetConfig.tcf.auto && true !== this.uetConfig.tcf.hasVendor || (e3 = false));
      try {
        if ("function" == typeof window.CustomEvent) {
          var t3 = new CustomEvent("UetConsent", { bubbles: true, detail: { adStorageConsent: e3 } });
          this.invisibleDiv.dispatchEvent(t3);
        }
      } catch (i3) {
      }
      this.uetConfig.enableAdStorage != e3 && (this.uetConfig.enableAdStorage = e3, e3 ? this.addCookieIds() : this.clearCookieIds());
    }, this.addCookieId = function(e3, t3, i3, o2, n2) {
      if (!this.isAdStorageAllowed()) return e3;
      var s2 = "2", r2 = true, h2 = this.getCookie(o2, "", this.insightsCookieMaxLength);
      this.stringExists(h2) || (r2 = false, h2 = this.getLocalStorageBackup(o2, this.insightsCookieMaxLength));
      var d2 = this.insightsTrimCookie(h2, true);
      if (h2 = this.insightsTrimCookie(h2, false), 0 === n2) return this.stringExists(h2) && (e3[t3] = encodeURIComponent(h2), this.stringExists(i3) && (e3[i3] = s2)), e3;
      this.stringExists(h2) && !h2.match(/^[0-9a-f]{32}$/) && (h2 = h2.replace(/-/g, "")), this.stringExists(h2) && h2.match(/^[0-9a-f]{32}$/) ? s2 = "0" : (h2 = this.getUuidV1(false), s2 = "1");
      var u = null === d2 ? h2 : h2 + "|" + d2;
      return this.setCookie(o2, u, n2, r2, true, "", this.insightsCookieMaxLength), this.getCookie(o2, "", this.insightsCookieMaxLength) !== u && this.getLocalStorageBackup(o2, this.insightsCookieMaxLength) !== u || (e3[t3] = encodeURIComponent(h2), this.stringExists(i3) && (e3[i3] = s2)), e3;
    }, this.clone = function(e3, t3) {
      for (var i3 in void 0 === t3 && (t3 = {}), e3) e3.hasOwnProperty(i3) && (t3[i3] = e3[i3]);
      return t3;
    }, this.combine = function(e3, t3) {
      var i3 = this.clone(e3);
      return i3.alt && delete i3.alt, i3 = this.clone(t3, i3);
    }, this.fireBeacon = function(e3) {
      for (var t3 = this.getClUrl(this.urlPrefix), i3 = this.combine(this.beaconParams, e3), o2 = true === this.uetConfig.useUpdatedTransports ? this.clone(i3) : null, n2 = this.stringifyToRequest(i3), s2 = this.removeTrailingAmp(t3 + n2), r2 = [{ param: "r", action: "trimQuery" }, { param: "el2", action: "empty" }, { param: "ec2", action: "empty" }, { param: "ea2", action: "empty" }, { param: "page_location", action: "remove" }, { param: "page_path", action: "remove" }, { param: "kw", action: "remove" }, { param: "tl", action: "remove" }, { param: "items", action: "remove" }, { param: "p", action: "trimQuery" }, { param: "r", action: "remove" }, { param: "p", action: "remove" }], h2 = 0; encodeURI(s2).length > this.URLLENGTHLIMIT && r2.length > h2; h2++) {
        var d2 = r2[h2];
        d2.param in i3 && ("trimQuery" == d2.action ? i3[d2.param] = i3[d2.param].split(/%3F|\?/i)[0] : "empty" == d2.action ? i3[d2.param] = "" : delete i3[d2.param], n2 = this.stringifyToRequest(i3), s2 = this.removeTrailingAmp(t3 + n2));
      }
      if (true === this.uetConfig.useUpdatedTransports) {
        var u = this;
        (function createBrowserEventTransport(e4) {
          const t4 = "function" == typeof document.createElement ? () => {
            const t5 = document.createElement("img");
            return t5.style.width = "0px", t5.style.height = "0px", t5.style.display = "none", t5.style.visibility = "hidden", t5.id = `batBeacon${Math.floor(1e12 * Math.random())}`, t5.width = 0, t5.height = 0, t5.setAttribute("alt", e4.imageAlt || ""), { element: t5, setSource(e5) {
              const i4 = Math.floor(1e6 * Math.random());
              t5.setAttribute("src", `${e5}&rn=${i4}`);
            } };
          } : void 0;
          return createEventTransport({ endpoint: e4.endpoint, urlLengthLimit: e4.urlLengthLimit, serializeGet: e4.serializeGet, serializePost: e4.serializePost, dependencies: { createImage: t4, appendImage(t5) {
            e4.container.appendChild(t5.element);
          }, createBeaconBody: (e5, t5) => new Blob([e5], { type: t5 }), sendBeacon: "function" == typeof navigator.sendBeacon ? (e5, t5) => navigator.sendBeacon(e5, t5) : void 0, fetch: "function" == typeof window.fetch ? (e5, t5) => window.fetch(e5, t5) : void 0, recordFailure: e4.recordFailure } });
        })({ endpoint: this.getClUrl(this.postURL), urlLengthLimit: this.URLLENGTHLIMIT, container: this.invisibleDiv, imageAlt: this.uetConfig.imgAlt, serializeGet: function(e4) {
          return u.removeTrailingAmp(t3 + u.stringifyToRequest(e4));
        }, serializePost: function(e4) {
          return u.removeTrailingAmp(u.stringifyToRequest(e4));
        }, recordFailure: function(e4, t4) {
          u.fireSendBeacon("transportError", { etm: createTransportMarker(e4, t4) });
        } }).send(o2);
      } else -1 !== this.beaconPilotTags.indexOf(this.beaconParams.ti) && navigator.sendBeacon && navigator.sendBeacon(s2) || this.fireBeaconImg(s2);
      this.snippetEventQueue.push(n2), this.snippetEventQueue.length > 20 && this.snippetEventQueue.shift();
      try {
        if ("function" == typeof window.CustomEvent) {
          var l = new CustomEvent("UetEvent", { bubbles: true, detail: { uetEvent: n2 } });
          this.invisibleDiv.dispatchEvent(l);
        }
      } catch (p) {
      }
    }, this.firePageShow = function(e3) {
      false === this.uetConfig.disableVisibilityEvents && e3 && e3.persisted && this.fireSendBeacon("pageShow");
    }, this.firePageHide = function(e3) {
      false === this.uetConfig.disableVisibilityEvents && this.fireSendBeacon("pageHide");
    }, this.firePidEvent = function(e3) {
      this.beaconParams.bo = (this.beaconParams.bo || 0) + 1;
      var t3 = this.combine(this.beaconParams, { evt: "pid", pid: e3 });
      t3 = this.addConsentParams(t3);
      var i3 = this.removeTrailingAmp(this.getClUrl(this.urlPrefix) + this.stringifyToRequest(t3));
      -1 !== this.beaconPilotTags.indexOf(this.beaconParams.ti) && navigator.sendBeacon && navigator.sendBeacon(i3) || this.fireBeaconImg(i3);
    }, this.fireConsentPing = function(e3) {
      var t3 = {};
      e3 && (t3.src = e3), t3.cdb = this.buildConsentDetectionBlob(), this.fireSendBeacon("consent", t3);
    }, this.fireSendBeacon = function(e3, t3) {
      if (true !== this.uetConfig.msDns) {
        this.beaconParams.bo = (this.beaconParams.bo || 0) + 1;
        var i3 = this.combine(this.beaconParams, { evt: e3 });
        t3 && (i3 = this.clone(t3, i3)), i3 = this.addConsentParams(i3);
        var o2 = this.removeTrailingAmp(this.getClUrl(this.previewPrefix) + this.stringifyToRequest(i3));
        try {
          navigator.sendBeacon && navigator.sendBeacon(o2) || this.fireBeaconImg(o2);
        } catch (n2) {
        }
      }
    }, this.getCmpData = function() {
      try {
        for (var e3 = ["Optanon", "CookieConsent", "Usercentrics", "osano", "ketch", "didomi", "cookieyes", "TrustArc", "CookieScript", "__cmp", "iubenda", "utag", "CookieInformation", "mineos", "termly", "privacytools", "SeersConsentManagementPlatform", "ethyca", "PiwikPro", "SecurePrivacy", "borlabsCookie", "SalesforceConsent", "IBMVerify", "adopt", "illow", "analytics", "CommandersAct", "Complianz", "consentmanager", "Sirdata"], t3 = 0, i3 = 0; i3 < e3.length; i3++) if (window.hasOwnProperty(e3[i3])) {
          t3 = i3 + 1;
          break;
        }
        return t3;
      } catch (o2) {
      }
      return 0;
    }, this.preEnforce = function() {
      if (!this.shouldEnforceSb() && this.shouldEnforce() && false !== this.uetConfig.enableAutoConsent) {
        var e3 = this.getGASC();
        void 0 !== e3.update ? this.push("consent", "update", { ad_storage: true === e3.update ? "granted" : "denied", source: "gtm_auto" }) : void 0 !== e3.default && this.push("consent", "default", { ad_storage: true === e3.default ? "granted" : "denied", source: "gtm_auto", wait_for_update: 500 }), this.shouldEnforce() && false === this.uetConfig.tcf.enabled && this.tcfSubscribe(true);
      }
    }, this.getGASC = function() {
      var e3 = {};
      if (!window.hasOwnProperty("google_tag_data") || "object" != typeof window.google_tag_data) return e3;
      var t3 = window.google_tag_data.ics;
      return "object" != typeof t3 || true !== t3.active || true !== t3.usedDefault && true !== t3.usedUpdate || "object" != typeof t3.entries || "object" != typeof t3.entries.ad_storage || (true === t3.usedDefault && (e3.default = true === t3.entries.ad_storage.default), true === t3.usedUpdate && (e3.update = true === t3.entries.ad_storage.update)), e3;
    }, this.buildConsentDetectionBlob = function() {
      var e3 = this.getCmpData(), t3 = this.getGASC(), i3 = 0 != e3 | (void 0 !== t3.update ? true === t3.update : true === t3.default) << 1 | ("undefined" != typeof navigator && "globalPrivacyControl" in navigator && true === navigator.globalPrivacyControl) << 2 | (true === this.uetConfig.consent.enforced) << 3 | (true === this.uetConfig.cusig.hasLoaded) << 4;
      return btoa(String.fromCharCode(1, e3, i3)).replace("+", "-").replace("/", "_").replace(/={1,2}$/, "");
    }, this.isTzEnforced = function(e3) {
      try {
        var t3 = e3 || Intl.DateTimeFormat().resolvedOptions().timeZone;
        return this.tzEnforced.includes(t3);
      } catch (i3) {
        return false;
      }
    }, this.shouldEnforceSb = function() {
      return true === this.uetConfig.cusig.blob.sb && true === this.uetConfig.cusig.blob.ec && true !== this.uetConfig.debugFlags.disablesb;
    }, this.shouldEnforce = function() {
      if (true === this.shouldEnforceSb()) return true;
      if (true === this.uetConfig.consent.enabled && false === this.uetConfig.consent.enforced) return false;
      if (true === this.uetConfig.tcf.enabled && true === this.uetConfig.tcf.hasLoaded) {
        if (false === this.uetConfig.tcf.auto) return false;
        if (true === this.uetConfig.tcf.gdprApplies && true === this.uetConfig.tcf.hasVendor) return false;
      }
      return true !== this.uetConfig.cusig.hasLoaded ? this.isTzEnforced() : true === this.uetConfig.cusig.blob.bi || (true === this.uetConfig.cusig.blob.dt && true === this.uetConfig.cusig.blob.ea || true === this.uetConfig.cusig.blob.ec && (true !== this.uetConfig.cusig.blob.at && (true === this.uetConfig.cusig.blob.ah || true !== this.uetConfig.cusig.blob.pt)));
    }, this.enforceConsent = function() {
      var e3 = this.uetConfig.consent.enforced;
      this.shouldEnforce() ? (this.uetConfig.consent.enabled = true, this.uetConfig.consent.adStorageAllowed = false, this.uetConfig.consent.enforced = true, this.handleCookieIds(), true !== e3 && this.fireConsentPing("enforced")) : true === e3 && (this.uetConfig.consent.enabled = false, this.uetConfig.consent.adStorageAllowed = true, this.uetConfig.consent.enforced = false, this.handleCookieIds(), this.fireConsentPing("unenforced"));
    }, this.addConsentParams = function(e3) {
      if (true === this.uetConfig.consent.enabled && (e3.asc = this.uetConfig.consent.adStorageAllowed ? "G" : "D"), true === this.uetConfig.tcf.enabled && (false === this.uetConfig.tcf.auto || true === this.uetConfig.tcf.hasVendor)) {
        var t3 = { st: true === this.uetConfig.tcf.hasLoaded ? "L" : "E" };
        true === this.uetConfig.tcf.auto && (t3.al = "1"), true === this.uetConfig.tcf.gdprApplies && (t3.gdpr = "Y", true === this.uetConfig.tcf.adStorageAllowed && (t3.as = "G"), true === this.uetConfig.tcf.measurementAllowed && (t3.ms = "G"), true === this.uetConfig.tcf.personalizationAllowed && (t3.pz = "G")), e3.tcf = encodeURIComponent(this.removeTrailingAmp(this.stringifyToRequest(t3)));
      }
      return e3;
    }, this.clarityOnLoad = function() {
      void 0 !== window.clarity && window.clarity.start();
    }, this.mapGtmUasProducts = function(e3) {
      if (e3.hasOwnProperty("ecomm_totalvalue")) {
        if (e3.ecomm_pagetype = "purchase", e3.ecomm_prodid = [], e3.items = [], e3.hasOwnProperty("transactionProducts") && e3.transactionProducts instanceof Array) for (var t3 = 0; t3 < e3.transactionProducts.length; t3++) {
          var i3 = e3.transactionProducts[t3];
          if ("object" == typeof i3) {
            var o2 = {};
            i3.hasOwnProperty("sku") && (o2.id = i3.sku, e3.ecomm_prodid.push(o2.id)), i3.hasOwnProperty("price") && (o2.price = i3.price), i3.hasOwnProperty("quantity") && (o2.quantity = i3.quantity), e3.items.push(o2);
          }
        }
        delete e3.transactionProducts;
      }
    }, this.mapGtmEcommercePurchase = function(e3) {
      if (e3.hasOwnProperty("ecommerce") && "object" == typeof e3.ecommerce) {
        var t3;
        if (e3.ecommerce.hasOwnProperty("ecommerce") && "object" == typeof e3.ecommerce.ecommerce && (e3.ecommerce = e3.ecommerce.ecommerce), e3.ecommerce.hasOwnProperty("purchase") && "object" == typeof e3.ecommerce.purchase) t3 = e3.ecommerce.purchase, e3.ecomm_pagetype = "purchase";
        else if (e3.ecommerce.hasOwnProperty("add") && "object" == typeof e3.ecommerce.add) t3 = e3.ecommerce.add, e3.ecomm_pagetype = "cart";
        else if (e3.ecommerce.hasOwnProperty("click") && "object" == typeof e3.ecommerce.click) t3 = e3.ecommerce.click, e3.ecomm_pagetype = "product";
        else if (e3.ecommerce.hasOwnProperty("detail") && "object" == typeof e3.ecommerce.detail) t3 = e3.ecommerce.detail, e3.ecomm_pagetype = "product";
        else {
          if (!(e3.ecommerce.hasOwnProperty("impressions") && e3.ecommerce.impressions instanceof Array)) return void delete e3.ecommerce;
          t3 = { products: e3.ecommerce.impressions }, e3.ecomm_pagetype = "other";
        }
        if (e3.ecommerce.hasOwnProperty("currencyCode") && (e3.currency = e3.ecommerce.currencyCode), t3.hasOwnProperty("actionField") && "object" == typeof t3.actionField && (t3.actionField.hasOwnProperty("id") && (e3.transaction_id = t3.actionField.id), t3.actionField.hasOwnProperty("revenue") && (e3.ecomm_totalvalue = t3.actionField.revenue)), t3.hasOwnProperty("products") && t3.products instanceof Array) {
          e3.ecomm_prodid = [], e3.items = [];
          for (var i3 = 0; i3 < t3.products.length; i3++) {
            var o2 = t3.products[i3];
            if ("object" == typeof o2) {
              var n2 = {};
              o2.hasOwnProperty("id") && (n2.id = o2.id, e3.ecomm_prodid.push(n2.id)), o2.hasOwnProperty("price") && (n2.price = o2.price), o2.hasOwnProperty("quantity") && (n2.quantity = o2.quantity), e3.items.push(n2);
            }
          }
        }
        delete e3.ecommerce;
      }
    }, this.mapGtmGa4Items = function(e3) {
      if (e3.hasOwnProperty("event_action")) switch (e3.event_action) {
        case "purchase":
          e3.ecomm_pagetype = "purchase";
          break;
        case "add_to_cart":
          e3.ecomm_pagetype = "cart";
          break;
        case "view_item_list":
          e3.ecomm_pagetype = "category";
          break;
        case "view_item":
        case "select_item":
          e3.ecomm_pagetype = "product";
      }
      if (e3.hasOwnProperty("ecomm_pagetype") && e3.hasOwnProperty("event_value") && (e3.ecomm_totalvalue = e3.event_value), e3.hasOwnProperty("items") && e3.items instanceof Array) {
        e3.ecomm_prodid = [];
        for (var t3 = [], i3 = 0; i3 < e3.items.length; i3++) {
          var o2 = e3.items[i3];
          if ("object" == typeof o2) {
            var n2 = {};
            (o2.item_id || o2.id) && (n2.id = o2.item_id || o2.id, e3.ecomm_prodid.push(n2.id)), o2.hasOwnProperty("price") && (n2.price = o2.price), o2.hasOwnProperty("quantity") && (n2.quantity = o2.quantity), t3.push(n2);
          }
        }
        e3.items = t3;
      }
    }, this.replaceGtmParam = function(e3, t3, i3) {
      e3.hasOwnProperty(t3) && (e3[i3] = e3[t3], delete e3[t3]);
    }, this.mapGtmParams = function(e3) {
      switch (e3.hasOwnProperty("event_value") && "" === e3.event_value && delete e3.event_value, e3.gtm_tag_source) {
        case "ua_s":
          this.replaceGtmParam(e3, "transactionId", "transaction_id"), this.replaceGtmParam(e3, "transactionTotal", "ecomm_totalvalue"), this.mapGtmUasProducts(e3);
          break;
        case "ua_e":
          this.mapGtmEcommercePurchase(e3);
          break;
        case "ga4":
          this.replaceGtmParam(e3, "value", "event_value"), this.mapGtmGa4Items(e3);
      }
      return e3;
    };
    var t2 = window.location.href;
    if (this.documentUrlChanged = function(e3) {
      var i3 = window.location.href;
      if (t2 != i3) {
        t2 = i3;
        var o2 = window.location.pathname + window.location.search + window.location.hash;
        this.push("event", "page_view", { page_path: o2 });
      }
    }, this.wrapHistoryMethod = function(e3) {
      if (window.history && window.history[e3]) {
        var t3 = window.history[e3], i3 = this.documentUrlChanged.bind(this, e3);
        window.history[e3] = function() {
          var e4 = t3.apply(window.history, arguments);
          try {
            i3();
          } catch (o2) {
          }
          return e4;
        };
      }
    }, this.insightsTrimCookie = function(e3, t3) {
      if (!this.stringExists(e3)) return null;
      var i3 = e3.indexOf("|");
      return -1 === i3 ? t3 ? null : e3 : t3 ? e3.substring(i3 + 1) : e3.substring(0, i3);
    }, this.insightsGetCookie = function(e3) {
      if (!this.isAdStorageAllowed()) return null;
      var t3 = 0 === e3 ? this.sessionCookieName : this.uetConfig.vidCookie, i3 = this.getCookie(t3, "", this.insightsCookieMaxLength);
      return this.stringExists(i3) || (i3 = this.getLocalStorageBackup(t3, this.insightsCookieMaxLength)), this.insightsTrimCookie(i3, true);
    }, this.insightsSetCookie = function(e3, t3) {
      if (this.isAdStorageAllowed() && this.stringExists(e3) && !(e3.length > this.insightsDataMaxLength)) {
        var i3 = 0 === t3 ? this.sessionCookieName : this.uetConfig.vidCookie, o2 = true, n2 = this.getCookie(i3, "", this.insightsCookieMaxLength);
        this.stringExists(n2) || (o2 = false, n2 = this.getLocalStorageBackup(i3, this.insightsCookieMaxLength)), this.stringExists(n2) || (n2 = "");
        var s2 = this.insightsTrimCookie(n2, false) + "|" + e3;
        this.setCookie(i3, s2, 0 === t3 ? this.sessionExpirationTime : this.visitorExpirationTime, o2, true, "", this.insightsCookieMaxLength);
      }
    }, this.setExternalMid = function(e3) {
      this.stringExists(e3) && e3.match(/^[0-9a-fA-F]{8}-?([0-9a-fA-F]{4}-?){3}[0-9a-fA-F]{12}$/) && (this.beaconParams.mid = e3, this.beaconParams.bo = 0, this.midOverride = true);
    }, this.setUserSignals = function(e3) {
      this.uetConfig.cusig.hasLoaded = true, "object" == typeof e3 && null !== e3 && (this.uetConfig.cusig.blob = e3, this.preEnforce(), true === this.uetLoaded && this.enforceConsent()), this.containerCheckLoad();
    }, this.containerOnLoad = function() {
      this.containerLoaded = true, this.containerCheckLoad();
    }, this.containerCheckLoad = function() {
      this.uetConfig.cusig.timeoutId && true === this.uetConfig.cusig.hasLoaded && true === this.containerLoaded && (clearTimeout(this.uetConfig.cusig.timeoutId), this.uetConfig.cusig.timeoutId = null, true !== this.uetLoaded && this.checkuetHostdocumentload());
    }, this.sanitizeTagId(e2), this.isDuplicate(e2)) {
      this.uetInstance = e2.q;
      var i2 = this.uetInstance, logDedup = function() {
        true === i2.uetLoaded ? i2.fireSendBeacon("dedup") : setTimeout(logDedup, 100);
      };
      logDedup();
    } else this.loadConfig(), this.checkuetHostdocumentload();
  }
  globalThis.UET = UET, globalThis.UET_init = function UET_init(e2, t2) {
    "object" == typeof window[e2] && "[object Array]" !== Object.prototype.toString.call(window[e2]) || (t2.q = window[e2], window[e2] = new UET(t2));
  }, globalThis.UET_push = function UET_push(e2) {
    var t2 = Array.prototype.slice.call(arguments, 1);
    window[e2] = window[e2] || [], window[e2].push.apply(window[e2], t2);
  };
})();
