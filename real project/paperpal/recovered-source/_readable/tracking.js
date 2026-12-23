"use strict";
function _extends() {
  return (_extends = Object.assign ? Object.assign.bind() : function(e) {
    for (var n = 1; n < arguments.length; n++) {
      var t, r = arguments[n];
      for (t in r) !{}.hasOwnProperty.call(r, t) || (e[t] = r[t]);
    }
    return e;
  }).apply(null, arguments);
}
!(function(e) {
  var a = "trakdesk_cid";
  function s(e2) {
    return "trakdesk_cid_" + e2;
  }
  function u(e2, n2) {
    var n2 = t(n2 ? s(e2) : a);
    return n2 ? (n2 = JSON.parse(n2)).tenantId !== e2 ? (console.debug("provided tenant id in cookie '" + n2.tenantId + "' does not equal with event tenant id '" + e2 + "'"), null) : n2 : null;
  }
  function n(e2, n2, t2, r2) {
    var i2, o2 = r2 ? s(e2) : a, e2 = JSON.stringify({ tenantId: e2, cid: n2 }), n2 = t2, t2 = r2;
    n2 ? i2 = new Date(n2) : (i2 = /* @__PURE__ */ new Date()).setMonth(i2.getMonth() + 1), n2 = (function(e3) {
      if (e3) {
        if ((function(e4) {
          try {
            var n3 = new URL("https://" + e4);
            return e4 === n3.hostname;
          } catch (e5) {
          }
        })(e3) && (function(e4, n3) {
          if (!n3.endsWith(e4)) return;
          e4 = e4.split("."), n3 = n3.split(".");
          if (e4.length > n3.length) return;
          var t3 = e4[0], n3 = n3[n3.length - e4.length];
          return t3 === n3 || "" === t3;
        })(e3, location.hostname)) return e3;
        console.debug("Specified domain '" + e3 + "' is not parent of current domain '" + location.hostname + "'. '" + location.hostname + "' will be used instead.");
      }
      return (function(e4) {
        if (e4.startsWith("www.")) return e4.slice(4);
        return e4;
      })(location.hostname);
    })(t2), document.cookie = o2 + "=" + e2 + ";expires=" + i2.toUTCString() + ";domain=" + n2 + ";path=/";
  }
  function t(e2) {
    e2 = ("; " + document.cookie).split("; " + e2 + "=");
    return 2 === e2.length ? e2.pop().split(";").shift() : null;
  }
  r.getStringValue = function(e2) {
    return e2 ? this.isString(e2) ? e2 : "object" != typeof e2 ? (console.debug("type is neither a string nor an object: " + typeof e2), null) : e2.cookieParam && this.isString(e2.cookieParam) ? t(e2.cookieParam) : e2.queryParam && this.isString(e2.queryParam) ? r.getFromQuery(e2.queryParam) : null : null;
  }, r.isString = function(e2) {
    return "string" == typeof e2 || e2 instanceof String;
  }, r.getFromQuery = function(e2) {
    e2 = RegExp("[?&]" + e2 + "=([^&]*)").exec(window.location.search);
    return e2 && decodeURIComponent(e2[1].replace(/\+/g, " "));
  }, (e = r).config = { host: "trackdesk.com", service: "tracking", cidCookieKey: "trakdesk_cid", directClickApi: "/direct-click/v1", conversionApi: "/conversion/v1", externalCidApi: "/external-cid/v1", anuraSetId: "/anura/v1" };
  var c = e;
  function r() {
  }
  (e = i.prototype).getUrl = function() {
    return c.config.directClickApi;
  }, e.prepareEventData = function(e2, n2) {
    var t2, r2, i2 = c.getFromQuery("sourceId");
    return i2 ? (t2 = c.getFromQuery("linkId")) ? (r2 = c.getFromQuery("tenantId")) ? n2 !== r2 ? (console.debug("provided tenant id in url '" + r2 + "' not equals with event '" + n2 + "'"), null) : { _meta: null == e2 ? void 0 : e2._meta, data: { linkId: t2, sourceId: i2, referrer: window.document.referrer, customParams: { affS1: c.getFromQuery("affS1"), affS2: c.getFromQuery("affS2"), affS3: c.getFromQuery("affS3"), affS4: c.getFromQuery("affS4"), affS5: c.getFromQuery("affS5"), adClickId: (function(e3, n3, t3) {
      var r3 = [];
      n3 && r3.push({ type: "AD_CLICK_ID_TYPE_GCLID", value: n3 });
      e3 && r3.push({ type: "AD_CLICK_ID_TYPE_FBCLID", value: e3 });
      t3 && r3.push({ type: "AD_CLICK_ID_TYPE_TTCLID", value: t3 });
      if (0 !== r3.length) return 1 < r3.length ? { type: r3[0].type, value: "MULTIPLE_AD_CLICK_IDS" } : r3[0];
    })(c.getFromQuery("fbclid"), c.getFromQuery("gclid"), c.getFromQuery("ttclid")) } } } : (console.debug("not provided tenant id in url params"), null) : (console.debug("not provided link id in url params"), null) : (console.debug("not provided source id in url params"), null);
  }, e.processResponse = function(e2, n2, t2, r2) {
    if ("CONVERSION_ATTRIBUTION_TYPE_LAST_TOUCH" !== n2.conversionAttributionType && this.cookieGetter(t2, null == r2 ? void 0 : r2.cidDomain) || this.cookieSetter(t2, n2.cid, n2.expiredAt, null == r2 ? void 0 : r2.cidDomain), n2.anuraInstance) {
      var i2, o2 = t2, a2 = n2.cid, r2 = n2.anuraInstance, t2 = "anuraResponseTrackdeskCallback", n2 = (window[t2] = function() {
        var e3;
        window.Anura && ((e3 = new XMLHttpRequest()).open("POST", "https://" + o2 + "." + c.config.host + "/tracking/anura/v1/script-click-id/" + a2 + "/" + window.Anura.getAnura().getId(), false), e3.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), e3.send());
      }, document.createElement("script")), s2 = { instance: r2, callback: t2 }, u2 = [Math.floor(1e12 * Math.random() + 1)];
      for (i2 in s2) u2.push(i2 + "=" + encodeURIComponent(s2[i2]));
      n2.async = true, n2.src = "https://script.anura.io/request.js?" + u2.join("&"), (r2 = document.getElementsByTagName("script")[0]).parentNode.insertBefore(n2, r2);
    }
  };
  e = i;
  function i(e2, n2) {
    this.cookieGetter = e2, this.cookieSetter = n2;
  }
  (o = l.prototype).getUrl = function() {
    return c.config.conversionApi;
  }, o.prepareEventData = function(e2, n2) {
    var t2, r2, i2, o2, a2, n2 = (function(e3, n3, t3, r3) {
      var i3 = !!e3.externalCid, o3 = !(!e3.couponCodes || !e3.couponCodes.length), a3 = null;
      if (!t3 && (i3 || o3)) return console.error("missing revenue origin id"), null;
      if (!e3.externalCid && !(a3 = u(n3, r3)) && !o3) return console.debug("cid cookie not found"), null;
      t3 = {};
      i3 && (t3.externalCid = e3.externalCid);
      a3 && (t3.cid = a3.cid);
      o3 && (t3.couponCodes = e3.couponCodes);
      return t3;
    })(e2, n2, e2.revenueOriginId, null == e2 || null == (n2 = e2._meta) ? void 0 : n2.cidDomain);
    return n2 && (i2 = (t2 = e2).amount ? c.getStringValue(t2.amount.value) : null, o2 = t2.status ? c.getStringValue(t2.status) : null, o2 = (a2 = c.getStringValue(t2.conversionType)) ? (r2 = c.getStringValue(t2.currencyCode), { conversionTypeCode: a2, status: o2, amount: i2 ? { value: i2 } : null, currency: r2 ? { code: r2 } : null, customParams: { advS1: c.getStringValue(null == (a2 = t2.customParams) ? void 0 : a2.advS1), advS2: c.getStringValue(null == (o2 = t2.customParams) ? void 0 : o2.advS2), advS3: c.getStringValue(null == (i2 = t2.customParams) ? void 0 : i2.advS3), advS4: c.getStringValue(null == (r2 = t2.customParams) ? void 0 : r2.advS4), advS5: c.getStringValue(null == (a2 = t2.customParams) ? void 0 : a2.advS5) }, customerId: c.getStringValue(t2.customerId), externalId: c.getStringValue(t2.externalId), revenueOriginId: c.getStringValue(t2.revenueOriginId) }) : (console.error("missing conversion type code"), null)) ? { _meta: null == e2 ? void 0 : e2._meta, data: _extends({}, n2, o2) } : null;
  }, o.processResponse = function(e2, n2, t2) {
  };
  var o = l;
  function l() {
  }
  (d = g.prototype).getUrl = function() {
    return c.config.externalCidApi;
  }, d.prepareEventData = function(e2, n2) {
    var t2, n2 = u(n2, null == (n2 = e2._meta) ? void 0 : n2.cidDomain);
    return n2 ? (t2 = c.getStringValue(e2.externalCid)) ? (e2 = c.getStringValue(e2.revenueOriginId)) ? { data: { externalCid: t2, revenueOriginId: e2, cid: n2.cid } } : (console.error("missing revenue origin id"), null) : (console.error("missing external cid"), null) : (console.debug("cid cookie not found"), null);
  }, d.processResponse = function(e2, n2, t2) {
  };
  var d = g;
  function g() {
  }
  (v = {}).click = "click", v.conversion = "conversion", v.externalCid = "externalCid";
  var p, f, v, m = v;
  function h(e2, n2, t2) {
    this.clickHandler = e2, this.conversionHandler = n2, this.externalCidHandler = t2;
  }
  (v = h.prototype).processEvent = function(e2) {
    var n2, t2, r2, e2 = this.createTrackingEvent(e2);
    e2 && ((n2 = this.findTrackingHandler(e2.eventType)) ? (r2 = n2.getUrl()) && (t2 = n2.prepareEventData(e2.eventData, e2.tenantId)) && (r2 = this.getRequestUrl(e2.tenantId, r2), this.sendXhrRequest(new XMLHttpRequest(), n2, e2.tenantId, r2, t2, e2.callback)) : console.error("invalid tracking event type: " + e2.eventType));
  }, v.getRequestUrl = function(e2, n2) {
    return "https://" + e2 + "." + c.config.host + "/" + c.config.service + n2;
  }, v.sendXhrRequest = function(n2, t2, r2, e2, i2, o2) {
    n2.onreadystatechange = function() {
      var e3;
      n2.readyState === XMLHttpRequest.DONE && 200 <= n2.status && n2.status < 300 && (e3 = n2.responseText ? JSON.parse(n2.responseText) : {}, t2.processResponse(n2, e3, r2, i2._meta), o2) && o2(e3);
    }, n2.open("POST", e2, true), n2.setRequestHeader("Content-Type", "application/json;charset=UTF-8"), n2.send(JSON.stringify(i2.data));
  }, v.handleData = function(e2) {
    if (e2 && Array.isArray(e2)) for (; e2.length; ) {
      var n2 = e2.shift();
      n2.length && this.processEvent(n2);
    }
  }, v.processEventFromArguments = function() {
    arguments && arguments.length && this.processEvent(arguments);
  }, v.findTrackingHandler = function(e2) {
    switch (e2) {
      case "click":
        return this.clickHandler;
      case "conversion":
        return this.conversionHandler;
      case "externalCid":
        return this.externalCidHandler;
      default:
        return null;
    }
  }, v.createTrackingEvent = function(e2) {
    if (e2.length < 2 || 4 < e2.length) console.error("invalid data length");
    else if (c.isString(e2[0])) {
      var n2 = e2[0];
      if (n2) {
        var t2 = m[e2[1]];
        if (t2) return { tenantId: n2, eventType: t2, eventData: null != (n2 = e2[2]) ? n2 : {}, callback: e2[3] };
        console.error("invalid tracking event type: " + t2);
      } else console.error("missing tenant id");
    } else console.error("tenant id is not a string");
  }, v = new h(new e(u, n), new o(), new d()), e = (v = v).processEventFromArguments.bind(v), (o = window)[d = "TrackdeskObject"] ? (f = o[d].shift(), null != (p = o[f]) && p.q && v.handleData(o[f].q), o[f] = e) : (o[d] = [], o[d].f = e);
})();
