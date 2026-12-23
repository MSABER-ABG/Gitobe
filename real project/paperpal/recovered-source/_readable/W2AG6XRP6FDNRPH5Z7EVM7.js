(function() {
  var scheme = "https:" == document.location.protocol ? "https" : "http";
  var adnxs_domain = "secure.adnxs.com";
  var aol_domain = "secure.leadback.advertising.com";
  window.adroll_seg_eid = "W2AG6XRP6FDNRPH5Z7EVM7";
  window.adroll_sendrolling_cross_device = true;
  window.adroll_form_fields = {};
  window.adroll_third_party_forms = {};
  window.adroll_third_party_detected = {};
  window.adroll_snippet_errors = [];
  if (typeof __adroll._form_attach != "undefined") {
    __adroll._form_attach();
  }
  if (typeof __adroll._form_tp_attach != "undefined") {
    __adroll._form_tp_attach();
  }
  window.adroll_rule_type = "p";
  var rule = ["*", "*"];
  if (scheme == "http") {
    adnxs_domain = "ib.adnxs.com";
    aol_domain = "leadback.advertising.com";
  }
  var el = document.createElement("div");
  el.style["width"] = "1px";
  el.style["height"] = "1px";
  el.style["display"] = "inline";
  el.style["position"] = "absolute";
  var content = "";
  if (__adroll.consent_allowed(__adroll.consent_networks.facebook)) {
    !(function(f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "//connect.facebook.net/en_US/fbevents.js"
    );
  }
  try {
    try {
      (function(adroll, n, ga, gd) {
        if (!adroll.check_snippet_allowed(n, ga, gd)) {
          return;
        }
        (function() {
          var rtb = document.createElement("div");
          rtb.style["width"] = "1px";
          rtb.style["height"] = "1px";
          rtb.style["display"] = "inline";
          rtb.style["position"] = "absolute";
          rtb.innerHTML = ["/cm/b/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/b_s/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/bombora/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/equativ/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/experian/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/eyeota/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/g/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/index/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/l/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/n/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/o/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/outbrain/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/pubmatic/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/taboola/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/triplelift/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D", "/cm/x/out?advertisable=IN2VE6SN4ZET5GFJQVKH7D"].reduce(function(acc, cmURL) {
            return acc + '<img height="1" width="1" style="border-style:none;" alt="" src="' + __adroll._srv(cmURL) + '"/>';
          }, "");
          __adroll._head().appendChild(rtb);
        })();
      })(window.__adroll, [], [], []);
    } catch (e) {
      window.adroll_snippet_errors["maya_snippet"] = e;
    }
    try {
      (function(adroll, n, ga, gd) {
        if (!adroll.check_snippet_allowed(n, ga, gd)) {
          return;
        }
        (function() {
          window.adroll_sendrolling_email_collection = false;
          var scr = document.createElement("script");
          scr.type = "text/javascript";
          scr.src = "//s.adroll.com/j/sendrolling.js";
          ((document.getElementsByTagName("head") || [null])[0] || document.getElementsByTagName("script")[0].parentNode).appendChild(scr);
        })();
      })(window.__adroll, [], [], []);
    } catch (e) {
      window.adroll_snippet_errors["sendrolling"] = e;
    }
  } catch (e) {
  }
  var r = Math.random() * 1e16;
  content = content.replace(/\[ord\]/gi, r);
  content = content.replace(/\[protocol\]/gi, scheme);
  content = content.replace(/\[adnxs_domain\]/gi, adnxs_domain);
  content = content.replace(/\[aol_domain\]/gi, aol_domain);
  var adroll_tpc = __adroll._global("adroll_tpc");
  if (adroll_tpc) {
    var srv_parts = __adroll._srv().split("?");
    var srv_host = srv_parts[0].substr(srv_parts[0].indexOf(":") + 1);
    var srv_re = new RegExp(srv_host + `([^?"'>#S]+)\\?*`, "gi");
    content = content.replace(srv_re, srv_host + "$1?" + srv_parts[1] + "&");
  }
  content = __adroll.replace_external_data(content);
  el.innerHTML = content;
  __adroll._head().appendChild(el);
  if (typeof __adroll.set_pixel_cookie != "undefined") {
    __adroll.set_pixel_cookie(adroll_adv_id, adroll_pix_id, "W2AG6XRP6FDNRPH5Z7EVM7");
  }
})();
