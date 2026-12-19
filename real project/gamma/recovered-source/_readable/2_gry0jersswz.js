;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "45b38b56-b957-d793-c554-5c91751406fd");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 938779, (e, t, r) => {
  let s = "/_app";
  (window.__NEXT_P = window.__NEXT_P || []).push([s, () => e.r(259138)]), t.hot && t.hot.dispose(function() {
    window.__NEXT_P.push([s]);
  });
}, 276746, (e, t, r) => {
  "use strict";
  function s(e2) {
    return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
      return typeof e3;
    } : function(e3) {
      return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
    })(e2);
  }
  Object.defineProperty(r, "__esModule", { value: true });
  var n, i = "clover", a = "https://js.stripe.com", o = "".concat(a, "/").concat(i, "/stripe.js"), l = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/, c = /^https:\/\/js\.stripe\.com\/(v3|[a-z]+)\/stripe\.js(\?.*)?$/, d = "loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used", u = function() {
    for (var e2 = document.querySelectorAll('script[src^="'.concat(a, '"]')), t2 = 0; t2 < e2.length; t2++) {
      var r2, s2 = e2[t2];
      if (r2 = s2.src, l.test(r2) || c.test(r2)) return s2;
    }
    return null;
  }, h = function(e2) {
    var t2 = e2 && !e2.advancedFraudSignals ? "?advancedFraudSignals=false" : "", r2 = document.createElement("script");
    r2.src = "".concat(o).concat(t2);
    var s2 = document.head || document.body;
    if (!s2) throw Error("Expected document.body not to be null. Stripe.js requires a <body> element.");
    return s2.appendChild(r2), r2;
  }, p = function(e2, t2) {
    e2 && e2._registerWrapper && e2._registerWrapper({ name: "stripe-js", version: "8.11.0", startTime: t2 });
  }, f = null, g = null, m = null, v = function(e2, t2, r2) {
    if (null === e2) return null;
    var n2, a2 = t2[0];
    if ("string" != typeof a2) throw Error("Expected publishable key to be of type string, got type ".concat(s(a2), " instead."));
    var o2 = a2.match(/^pk_test/), l2 = 3 === (n2 = e2.version) ? "v3" : n2;
    o2 && l2 !== i && console.warn("Stripe.js@".concat(l2, " was loaded on the page, but @stripe/stripe-js@").concat("8.11.0", " expected Stripe.js@").concat(i, ". This may result in unexpected behavior. For more information, see https://docs.stripe.com/sdks/stripejs-versioning"));
    var c2 = e2.apply(void 0, t2);
    return p(c2, r2), c2;
  }, x = function(e2) {
    var t2 = "invalid load parameters; expected object of shape\n\n    {advancedFraudSignals: boolean}\n\nbut received\n\n    ".concat(JSON.stringify(e2), "\n");
    if (null === e2 || "object" !== s(e2)) throw Error(t2);
    if (1 === Object.keys(e2).length && "boolean" == typeof e2.advancedFraudSignals) return e2;
    throw Error(t2);
  }, j = false, b = function() {
    for (var e2, t2 = arguments.length, r2 = Array(t2), s2 = 0; s2 < t2; s2++) r2[s2] = arguments[s2];
    j = true;
    var i2 = Date.now();
    return (e2 = n, null !== f ? f : (f = new Promise(function(t3, r3) {
      if ("u" < typeof window || "u" < typeof document) return void t3(null);
      if (window.Stripe && e2 && console.warn(d), window.Stripe) return void t3(window.Stripe);
      try {
        var s3, n2 = u();
        n2 && e2 ? console.warn(d) : n2 ? n2 && null !== m && null !== g && (n2.removeEventListener("load", m), n2.removeEventListener("error", g), null == (s3 = n2.parentNode) || s3.removeChild(n2), n2 = h(e2)) : n2 = h(e2), m = function() {
          window.Stripe ? t3(window.Stripe) : r3(Error("Stripe.js not available"));
        }, g = function(e3) {
          r3(Error("Failed to load Stripe.js", { cause: e3 }));
        }, n2.addEventListener("load", m), n2.addEventListener("error", g);
      } catch (e3) {
        r3(e3);
        return;
      }
    })).catch(function(e3) {
      return f = null, Promise.reject(e3);
    })).then(function(e3) {
      return v(e3, r2, i2);
    });
  };
  b.setLoadParameters = function(e2) {
    if (!(j && n && Object.keys(x(e2)).reduce(function(t2, r2) {
      var s2;
      return t2 && e2[r2] === (null == (s2 = n) ? void 0 : s2[r2]);
    }, true))) {
      if (j) throw Error("You cannot change load parameters after calling loadStripe");
      n = x(e2);
    }
  }, r.loadStripe = b;
}, 255941, (e, t, r) => {
  t.exports = e.r(276746);
}, 649137, (e, t, r) => {
  t.exports = { baseUrl: "https://static.gamma.app/js/vendor/birdie/d8b4c769412cf453958c/", manifest: { "main.css": "css/main2.css", "main.js": "main.d8b4c769412cf453958c.js", "655.js": "655.fa0962272a2e17bbba9d.js", "birdielogger.js": "birdielogger.d2f79ed67d619c151cf3.js", "567.js": "567.cf6dec8d8b629cb868d2.js", "790.js": "790.ca9ff8f01cf7c76aefa7.js", "floatingcontrols.js": "floatingcontrols.9a14fe13e8059742ab3a.js", "tabstatus.js": "tabstatus.bf6f6f218c02718a0bb5.js", "948.js": "948.afd2f38214d36d142056.js", "birdie_logger.js": "birdie_logger.b66f124ac3d3ac1ad60a.js", "hidden.woff": "hidden.woff", integrity: { "css/main2.css": "sha384-RtH1miBID6UAOVZqPEeHxsiDRU+wpsNuMfzJhYRtm5AU5ZxAu0ogz1jCoN5DPYBU", "main.d8b4c769412cf453958c.js": "sha384-C3DrauXVD66Unx0XMOwV0kCIx5KgkhWF+Sc1c8jrMM5RTahmA3lm2uM82jU9XoMc", "655.fa0962272a2e17bbba9d.js": "sha384-9U5LaHMN7dXNX1Dki6uQBWqN5oaV3MdoGReBdUXEiGrYTUgD8JuHm4HeC2vQ8cY0", "birdielogger.d2f79ed67d619c151cf3.js": "sha384-KElhejcDwgvAgtalB+2bZFuyT56n6nzP9OU7sGEpt5K+1vDFVrzI3doK7eow2iDT", "567.cf6dec8d8b629cb868d2.js": "sha384-3V0k4BDRnMar59tVc2SlCJ7XzFbpiycU9iBVhn5PwvzS+clT285Z6G4nn8oe/qv2", "790.ca9ff8f01cf7c76aefa7.js": "sha384-/PY6TQQ0+/KMnmAgHPBFpj/UcOAnUkUfvRkOl3AZj4qThHfUIOAtqlNvNH/qz7cQ", "floatingcontrols.9a14fe13e8059742ab3a.js": "sha384-r3dwWlP3cowAtOyKrKqYqJ3Z9bMLC6PFQoWxObvPas1CCXwtxvCTEIBUSMEtqtK7", "tabstatus.bf6f6f218c02718a0bb5.js": "sha384-X0ZdjCQTrdz0V0c/bjnhA1HUG2bXJOUPjtrwP+BR8pEYyzu5EoNSyEkV7yonmzyW", "948.afd2f38214d36d142056.js": "sha384-ZscVQ7fQGJRqaRzJJL7JtCEuobPvjLZ3NiyyZdIM1KZe4Pmii0hsq7NoUfEK0y1X", "birdie_logger.b66f124ac3d3ac1ad60a.js": "sha384-yerBhNQE3fYY8hnhyqZztN7DmtiO0piSxjnwjVbgoIhgLeFSVqh6yL3o+lvheieT" } }, files: { "css/main2.css": "sha384-RtH1miBID6UAOVZqPEeHxsiDRU+wpsNuMfzJhYRtm5AU5ZxAu0ogz1jCoN5DPYBU", "main.d8b4c769412cf453958c.js": "sha384-tBdBUgQiDToa6QZxvWJwX7KX8u7+MFhSfT8fL48w16ySWRTWbZyc0MPwsBJCx0Yj", "655.fa0962272a2e17bbba9d.js": "sha384-9U5LaHMN7dXNX1Dki6uQBWqN5oaV3MdoGReBdUXEiGrYTUgD8JuHm4HeC2vQ8cY0", "birdielogger.d2f79ed67d619c151cf3.js": "sha384-KElhejcDwgvAgtalB+2bZFuyT56n6nzP9OU7sGEpt5K+1vDFVrzI3doK7eow2iDT", "567.cf6dec8d8b629cb868d2.js": "sha384-3V0k4BDRnMar59tVc2SlCJ7XzFbpiycU9iBVhn5PwvzS+clT285Z6G4nn8oe/qv2", "790.ca9ff8f01cf7c76aefa7.js": "sha384-/PY6TQQ0+/KMnmAgHPBFpj/UcOAnUkUfvRkOl3AZj4qThHfUIOAtqlNvNH/qz7cQ", "floatingcontrols.9a14fe13e8059742ab3a.js": "sha384-r3dwWlP3cowAtOyKrKqYqJ3Z9bMLC6PFQoWxObvPas1CCXwtxvCTEIBUSMEtqtK7", "tabstatus.bf6f6f218c02718a0bb5.js": "sha384-X0ZdjCQTrdz0V0c/bjnhA1HUG2bXJOUPjtrwP+BR8pEYyzu5EoNSyEkV7yonmzyW", "948.afd2f38214d36d142056.js": "sha384-ZscVQ7fQGJRqaRzJJL7JtCEuobPvjLZ3NiyyZdIM1KZe4Pmii0hsq7NoUfEK0y1X", "birdie_logger.b66f124ac3d3ac1ad60a.js": "sha384-yerBhNQE3fYY8hnhyqZztN7DmtiO0piSxjnwjVbgoIhgLeFSVqh6yL3o+lvheieT", "hidden.woff": "sha384-o6tW3Qv+1hqHsn83GFpBrPfU7qn+l8/Y9ho8xS43I6IA4XNvjgaGp072sBZGzbO8" } };
}, 830296, (e, t, r) => {
  t.exports = JSON.parse('{"version":"2b657b81d9","releasedAt":"2026-11-22T21:00:27.476Z","baseUrl":"https://static.gamma.app/js/vendor/intercom/2b657b81d9/","shim":"shim.4129fef3.js","hosts":["a.example","api-iam.au.intercom.io","api-iam.eu.intercom.io","api-iam.intercom.io","app.au.fin.ai","app.au.intercom.com","app.eu.fin.ai","app.eu.intercom.com","app.fin.ai","app.guideflow.com","app.intercom.com","app.intercom.io","app.intercom.test","app.storylane.io","app.supademo.com","bit.ly","cdn.intercom-fin-sense.com","cdn.jwplayer.com","clubhouse.com","content.jwplatform.com","demo.arcade.software","developers.intercom.com","discord.com","docs.sentry.io","dribbble.com","embed.app.guidde.com","embed.eu.guidde.com","example.com","exemple.com","exemplu.com","facebook.com","fast.wistia.net","fb.me","figma.com","fonts.intercomcdn.com","github.com","google.com","help.ably.io","help.trainn.co","instagram.com","intercom-js.test","intercom-sheets.com","intercom.test","intercomrades.au.intercom.com","intercomrades.eu.intercom.com","intercomrades.intercom.com","intercomrades.intercom.io","intercomrades.intercom.test","internet-up.ably-realtime.com","js.intercomcdn.com","lexical.dev","linkedin.com","medium.com","npm.pkg.github.com","pinterest.com","platform.twitter.com","play.vidyard.com","player.mux.com","player.vimeo.com","players.brightcove.net","priklad.com","react.dev","reactrouter.com","reddit.com","redux-toolkit.js.org","redux.js.org","share.descript.com","share.synthesia.io","signal.org","skype.com","snapchat.com","spotify.com","static.gamma.app","static.intercomassets.com","strava.com","supercut.ai","switchet.intercomcdn.com","telegram.com","tiktok.com","tumblr.com","twitch.tv","twitter.com","vk.com","wa.me","watchclueso.com","web.microsoftstream.com","www.example.com","www.facebook.com","www.intercom-reporting.com","www.intercom.com","www.loom.com","www.tella.tv","www.w3.org","www.youtube.com","x.com","youtube.com","zapier.com"],"files":{"app-modern.06a82070.js":{"source":"sha384-W58SYKFo6dghylHvIT7sKkO2jAExGyciUXieY9jWJ27sDBxIZRl70VlxzL6iO3E1","served":"sha384-W58SYKFo6dghylHvIT7sKkO2jAExGyciUXieY9jWJ27sDBxIZRl70VlxzL6iO3E1"},"app.90a0b7a1.js":{"source":"sha384-4n46kzqiwBLbjK27UnzTRNOAxMhps/uJO1YuxFFZfFfexJTqm5QK90L2IHN99qgP","served":"sha384-4n46kzqiwBLbjK27UnzTRNOAxMhps/uJO1YuxFFZfFfexJTqm5QK90L2IHN99qgP"},"app~tooltips-modern.becdadeb.js":{"source":"sha384-s3Bnp7TvjBOvJmSr/zLJItLA/1GjEmeQci07+S0+5xculyWR/+ayjZcirjfALIwJ","served":"sha384-s3Bnp7TvjBOvJmSr/zLJItLA/1GjEmeQci07+S0+5xculyWR/+ayjZcirjfALIwJ"},"app~tooltips.1da0a750.js":{"source":"sha384-byseX0t0+jXFW7UNaNo5Dz8VNxiMfM5K16mH2nuQLyq/joSRRXaEUrpU/YIjXq90","served":"sha384-byseX0t0+jXFW7UNaNo5Dz8VNxiMfM5K16mH2nuQLyq/joSRRXaEUrpU/YIjXq90"},"audio/failed.bf68c0d255ca6d996b96.mp3":{"source":"sha384-WCeSBgA+cEyYqcC+dTtkbs1ZBwaRArFkDJpONeIhsu4v9hkH+tUhBt0eTUS6AhiB","served":"sha384-WCeSBgA+cEyYqcC+dTtkbs1ZBwaRArFkDJpONeIhsu4v9hkH+tUhBt0eTUS6AhiB"},"audio/notification.017f82b1c7eb24df60af.mp3":{"source":"sha384-Lv+zIrruoju8PchxayakjdqKerd8IuSHJF8XAV2xanBzf7osSTNoM3wIcp9reJug","served":"sha384-Lv+zIrruoju8PchxayakjdqKerd8IuSHJF8XAV2xanBzf7osSTNoM3wIcp9reJug"},"audio/operator.1b2a758a7eb92c631251.mp3":{"source":"sha384-32SW0WD/XCoWR9e+IZKzG1ZVUDSfLX1MkaRg7149XbPP0Y1kbucX2v/AcwPismdz","served":"sha384-32SW0WD/XCoWR9e+IZKzG1ZVUDSfLX1MkaRg7149XbPP0Y1kbucX2v/AcwPismdz"},"audio/submit.d014ca836f883488e39c.mp3":{"source":"sha384-ChdMSfJscl4MH0oGoFDNdu4POuzV3SBCbOMVYWWw43b1qbvjOg0+on235h7ZMzFl","served":"sha384-ChdMSfJscl4MH0oGoFDNdu4POuzV3SBCbOMVYWWw43b1qbvjOg0+on235h7ZMzFl"},"banner-modern.d430baf0.js":{"source":"sha384-/mB7zLCUxIXOU7NyedbeDkKTsALmLSOGvpaXAxfLnX88iJIeypjLSLA6fMsy2yNO","served":"sha384-/mB7zLCUxIXOU7NyedbeDkKTsALmLSOGvpaXAxfLnX88iJIeypjLSLA6fMsy2yNO"},"banner.0fbf6ef6.js":{"source":"sha384-rEsXr7Sn/kqxTj+E7B+XK9DkxSvXGfDMtSAc+l22bYiI2tUAvRhsRoaclonAZrnN","served":"sha384-rEsXr7Sn/kqxTj+E7B+XK9DkxSvXGfDMtSAc+l22bYiI2tUAvRhsRoaclonAZrnN"},"card-fallback.131dc327.js":{"source":"sha384-bHEnRWv9uTRgsq2RsnThS3OYlZGjguOMF/MxPeApoXb8B+RxJW6TSHiwKLqXMDuf","served":"sha384-57zIzCwjuB4opZmP2tz48TEtx5rnlXOV1Y4tojWu8Iob11zrlw7bQOu1eubPxrPu"},"confetti-modern.cdfc1012.js":{"source":"sha384-fAiYxxVTRL3Wjs/AEw+AsUP+qURwI6jDq4blKM874sxPdAdeIv4FYjhvvkJzZTJ6","served":"sha384-fAiYxxVTRL3Wjs/AEw+AsUP+qURwI6jDq4blKM874sxPdAdeIv4FYjhvvkJzZTJ6"},"confetti.e137d0c5.js":{"source":"sha384-8XalkDUTbh1bRA2r0UuTpUV8I3Wto2XWbtOFXU8bakU/TywKHZqEUD+WlQfD3x4F","served":"sha384-8XalkDUTbh1bRA2r0UuTpUV8I3Wto2XWbtOFXU8bakU/TywKHZqEUD+WlQfD3x4F"},"demo-mode-modern.07300776.js":{"source":"sha384-w31Dl6Ev5tKlyOvBWJR3VuQiWfmrVxALu8xoaxWM/T53PfGySWdELDMIYHxtwyBD","served":"sha384-w31Dl6Ev5tKlyOvBWJR3VuQiWfmrVxALu8xoaxWM/T53PfGySWdELDMIYHxtwyBD"},"demo-mode.ad1bc7aa.js":{"source":"sha384-DKqQhHWPDJYjw1hsrdNI31g9cPSNDB3xLroxIApejBKNNEUmDZgd/Y4batOGncPq","served":"sha384-DKqQhHWPDJYjw1hsrdNI31g9cPSNDB3xLroxIApejBKNNEUmDZgd/Y4batOGncPq"},"fin-search-library.c918e621.js":{"source":"sha384-i/psJ/xshTB06xQC0OPUDbviwMCET79bLa2RCQhCDXYpk0PBfwy1QvrQz3X5v7VZ","served":"sha384-QaJ9tAHjvaPoSEXqtnbqCmGp4ndcwALetOIkFUfzg1DrFKADS5zAg4a4w+d39UO9"},"fin-voice-modern.e8775924.js":{"source":"sha384-ofbfqHLJATvNHoFuhUPYxvCotNiKSw8mZ/JTS9vgIntlXuX8ffydsZaJw3b/OfxE","served":"sha384-ofbfqHLJATvNHoFuhUPYxvCotNiKSw8mZ/JTS9vgIntlXuX8ffydsZaJw3b/OfxE"},"fin-voice.79b3ecfe.js":{"source":"sha384-tnw5R7FaF/qb/TvLeuZ/Qp6f6U7xBBchf827H6Y1wwe4Ec24bHXtrtRNqKqedgg0","served":"sha384-tnw5R7FaF/qb/TvLeuZ/Qp6f6U7xBBchf827H6Y1wwe4Ec24bHXtrtRNqKqedgg0"},"frame-modern.e4744cd4.js":{"source":"sha384-S2SwN4Fgck27za3pCJ45OqJNz8qFhflHpWR8XgtA0qujvGKsuWi/d5uzF8D73vKa","served":"sha384-lqJMRFAUfU8PL3Fj3pif3EIR+S4I7rwAgp5yskbw7xgV1ZwK8DQowRvk5jZUTVkz"},"frame.69e3e914.js":{"source":"sha384-qUDxcIbi+N9xkkUfS/1Wn2/szLWIRMItnb1i823ORv3orTRWdfYjC3O2CkiX3Gij","served":"sha384-IP9+IzNgAIkZXP0k7YBDn9W/JMj2OOW/KhzJtVA7QVsEDESeJ2gz2djCPISjZ1VM"},"images/check-icon.900d4161ec398d5a11b6.png":{"source":"sha384-H8qq4rNZkpkf+hPCG3cwFwB5f2IWdfvo9MOb9k0aPTuV46cMQNUtPYuINbyHB0Zd","served":"sha384-H8qq4rNZkpkf+hPCG3cwFwB5f2IWdfvo9MOb9k0aPTuV46cMQNUtPYuINbyHB0Zd"},"images/check-icon@2x.d53d4d5ad95d9ae26fc1.png":{"source":"sha384-whuegPKo5d6qViUs3PqNPNCQsOzUs9bgSdIOUqghCy7hOSXLmzuyNVyIoMazrFAy","served":"sha384-whuegPKo5d6qViUs3PqNPNCQsOzUs9bgSdIOUqghCy7hOSXLmzuyNVyIoMazrFAy"},"images/close.c036bf2e3a1332f79142.png":{"source":"sha384-P/LR7i7SRjh70SbjdOl6dD2cY/dUAGMYe115+CaxKmUfRVTa27UuIRRpAeXDTCj3","served":"sha384-P/LR7i7SRjh70SbjdOl6dD2cY/dUAGMYe115+CaxKmUfRVTa27UuIRRpAeXDTCj3"},"images/close@2x.a696bc899f5c73bbb162.png":{"source":"sha384-1Gi1SDkWxbma8A+6zJaWAdaITCJJmbvQ4iHb3zfH9/dHiFxOtBjatzCCpTCtDIGU","served":"sha384-1Gi1SDkWxbma8A+6zJaWAdaITCJJmbvQ4iHb3zfH9/dHiFxOtBjatzCCpTCtDIGU"},"images/dismiss.68763d5e856c1bcb003b.png":{"source":"sha384-e9GmMTvfzq2dt4OF5JYJS7yrpq6puHHJc6V3RHg7GsGVWAAODWzyaNc9hRI8LKxN","served":"sha384-e9GmMTvfzq2dt4OF5JYJS7yrpq6puHHJc6V3RHg7GsGVWAAODWzyaNc9hRI8LKxN"},"images/dismiss@2x.e8672d2ef1a422711fbb.png":{"source":"sha384-V+/f1wkHrlNvub+uuCH1KF1i8vtwdADPYfzpupm8YRVUcNmLSy0TDDToYi8eA9ou","served":"sha384-V+/f1wkHrlNvub+uuCH1KF1i8vtwdADPYfzpupm8YRVUcNmLSy0TDDToYi8eA9ou"},"images/emoji-spritemap-16.f2bebfd34bc1a1e64d0a.png":{"source":"sha384-WkcwgOU/i8Vj/IU8UjNcEDB2Q1d7MFviavMFyJNjscCZN6AXjyzQi4gMuqP6zvDJ","served":"sha384-WkcwgOU/i8Vj/IU8UjNcEDB2Q1d7MFviavMFyJNjscCZN6AXjyzQi4gMuqP6zvDJ"},"images/emoji-spritemap-32.687095f51afe2312042e.png":{"source":"sha384-+R1ayaYFD2nS9yeaQF4ilpV17kfIeN1exWdpuhl7LEt0z60U1lzrYqAW1nLrhedG","served":"sha384-+R1ayaYFD2nS9yeaQF4ilpV17kfIeN1exWdpuhl7LEt0z60U1lzrYqAW1nLrhedG"},"images/fin-thinking-branded.954c8b49bc0953ce2b2c.webp":{"source":"sha384-xym509zVdbhfOQyayOrEzXhdb6DS2Oh5t2qvdwBxuZtKFHqOfp2RHSl/BPm5wGTj","served":"sha384-xym509zVdbhfOQyayOrEzXhdb6DS2Oh5t2qvdwBxuZtKFHqOfp2RHSl/BPm5wGTj"},"images/fin-thinking-unbranded.f93aa81be03d8dfffe3f.webp":{"source":"sha384-X9/Ftms/mFBBF/X30+AR6Ikke3dkIXa5Ya/52TdpV19Ng1WZDfPr8gKQfjTXNT4t","served":"sha384-X9/Ftms/mFBBF/X30+AR6Ikke3dkIXa5Ya/52TdpV19Ng1WZDfPr8gKQfjTXNT4t"},"images/flags.ad9bfb8389670b4baae7.png":{"source":"sha384-BO1zo2wrhTutEoopeihrOcBx9Vx4is/uQ58IOHgevmaDiCk9mZXcVz/QenF7kD17","served":"sha384-BO1zo2wrhTutEoopeihrOcBx9Vx4is/uQ58IOHgevmaDiCk9mZXcVz/QenF7kD17"},"images/flags@2x.57d192c06bb46bfa0b6e.png":{"source":"sha384-WJuyeo2mY7MI9apcjcllQhIveZ/e6vcP3WnNV7WBC2UDkN0ddedh0x6WfsDf4+a+","served":"sha384-WJuyeo2mY7MI9apcjcllQhIveZ/e6vcP3WnNV7WBC2UDkN0ddedh0x6WfsDf4+a+"},"images/green-check-icon.40d3d085cf8e5b36562f.png":{"source":"sha384-gng5lFmn/XZwZkWylMuov5SxccdyLVMfqrnAiKgFlYPFVuJSOIgf4vJJBoYkgOqD","served":"sha384-gng5lFmn/XZwZkWylMuov5SxccdyLVMfqrnAiKgFlYPFVuJSOIgf4vJJBoYkgOqD"},"images/green-check-icon@2x.9b41adcb0951feff3137.png":{"source":"sha384-3ieg2POo1XRzlUVqDXzG5Eiwqleh8fYGKnd2hmGXA4svhlJ+x5bekChXATLf3TT3","served":"sha384-3ieg2POo1XRzlUVqDXzG5Eiwqleh8fYGKnd2hmGXA4svhlJ+x5bekChXATLf3TT3"},"images/next-icon.bec7df861347b47b620e.png":{"source":"sha384-0ORGTRyIUpCNNv9iEk+vE1VjRDFHiGFDCaYfnsaEMogrCIjtbobBJ9wrtwmnfoUK","served":"sha384-0ORGTRyIUpCNNv9iEk+vE1VjRDFHiGFDCaYfnsaEMogrCIjtbobBJ9wrtwmnfoUK"},"images/next-icon@2x.9dc9df3260a7f819d99a.png":{"source":"sha384-7rUNWdzs81OiEhkRoK+LydcTcqHgQ7ml2j6twhZm+5nz9Wx3k0AVhh5zVL+Hmz34","served":"sha384-7rUNWdzs81OiEhkRoK+LydcTcqHgQ7ml2j6twhZm+5nz9Wx3k0AVhh5zVL+Hmz34"},"images/open-list-icon.cb65a0b7fab79c65f5c0.png":{"source":"sha384-beWqdluWZAA7SwvX4+/Nr8ohIFuDnPEZFT30mpRy0UMr0jo1x2tV+gYT50/MDFrr","served":"sha384-beWqdluWZAA7SwvX4+/Nr8ohIFuDnPEZFT30mpRy0UMr0jo1x2tV+gYT50/MDFrr"},"images/open-list-icon@2x.8d20037d0a2677af3bcd.png":{"source":"sha384-yoUDDZX0r9ncJJgv/5qUZK7EV5jRNYxYtMW00OgSgxBaK4KguSBjsJB9fQn6NXGq","served":"sha384-yoUDDZX0r9ncJJgv/5qUZK7EV5jRNYxYtMW00OgSgxBaK4KguSBjsJB9fQn6NXGq"},"images/rating-1.bf490749b4a7ca9d8653.png":{"source":"sha384-LGGTd9TCJeoUM7+fdQb379zhkT2FX4+MmKvpp3fVFLVGv/sbiPYXqSLsE9YfBdI0","served":"sha384-LGGTd9TCJeoUM7+fdQb379zhkT2FX4+MmKvpp3fVFLVGv/sbiPYXqSLsE9YfBdI0"},"images/rating-1@2x.6a3aa6ac8c6ab90bb33a.png":{"source":"sha384-AWPhAnEilOukUsfuoYA2GVrOvbXzfqMhWORMrMtC9Bw0IeCrgjy1d4fo4B3kkP2w","served":"sha384-AWPhAnEilOukUsfuoYA2GVrOvbXzfqMhWORMrMtC9Bw0IeCrgjy1d4fo4B3kkP2w"},"images/rating-2.d98d6f92d27685e2091a.png":{"source":"sha384-dX33eoByDkLLlus8D292L+ZJTxhCx6OAMHEn57O/DWucQtPWKtBItC406VqwBBsE","served":"sha384-dX33eoByDkLLlus8D292L+ZJTxhCx6OAMHEn57O/DWucQtPWKtBItC406VqwBBsE"},"images/rating-2@2x.9a8da88f1780cda9e023.png":{"source":"sha384-XOCIN1IW8WqD1tzNRjMfY9tyC5RnEmkDbJxcEVs5+rO46Pt7XQBPzqlcyFohcax5","served":"sha384-XOCIN1IW8WqD1tzNRjMfY9tyC5RnEmkDbJxcEVs5+rO46Pt7XQBPzqlcyFohcax5"},"images/rating-3.04724c144bb3a33420bb.png":{"source":"sha384-PkLqx8iqp3FPOwzNOAO+mNPiWAHKXrDDzx5HBGd0B9zIi6MqzST7YjAhybgkmch2","served":"sha384-PkLqx8iqp3FPOwzNOAO+mNPiWAHKXrDDzx5HBGd0B9zIi6MqzST7YjAhybgkmch2"},"images/rating-3@2x.02f225bc5a7d0a79bdec.png":{"source":"sha384-udtUJPfVU3m4NQMYOUDLrKDipXCw2PMOS9yIP9AHKOpo0Pvo6CiUz+EAQql0XB4G","served":"sha384-udtUJPfVU3m4NQMYOUDLrKDipXCw2PMOS9yIP9AHKOpo0Pvo6CiUz+EAQql0XB4G"},"images/rating-4.d5ff256456a9520d27f7.png":{"source":"sha384-fuDCf/IrIz5x4jbRTGiXFGdD4tjb51d5hb9AK+r65+fJnYmLM3S/PUNRZs4gATh8","served":"sha384-fuDCf/IrIz5x4jbRTGiXFGdD4tjb51d5hb9AK+r65+fJnYmLM3S/PUNRZs4gATh8"},"images/rating-4@2x.74192105846bf66e46b9.png":{"source":"sha384-XBS7ALInzuV9tE/O6L2qWqdoQT8CdTu1i9rwa5OkWi6sFM7kc2LbZyHJUq/9ePh7","served":"sha384-XBS7ALInzuV9tE/O6L2qWqdoQT8CdTu1i9rwa5OkWi6sFM7kc2LbZyHJUq/9ePh7"},"images/rating-5.c91dae975f496659f0dc.png":{"source":"sha384-CFqw+TWqw0peJvIXlZTZ4zv0g5wfASidR12nqulYL1hQX2oOpEo52Kj9+nYtHF+j","served":"sha384-CFqw+TWqw0peJvIXlZTZ4zv0g5wfASidR12nqulYL1hQX2oOpEo52Kj9+nYtHF+j"},"images/rating-5@2x.6136d13b7da0c9abf5c4.png":{"source":"sha384-7LvDvs98YCDlEdytktP6BjHSneLQRfFHjhfyYeFSQ0U6a+9EoZ91eOBljE70ogLZ","served":"sha384-7LvDvs98YCDlEdytktP6BjHSneLQRfFHjhfyYeFSQ0U6a+9EoZ91eOBljE70ogLZ"},"images/send-button.b96f781af8294c6c5416.png":{"source":"sha384-3p+hPeTqp6IkJE9lL4RDkMjYmk9EcThpbLM1oG0PaSyHexa7WXFukB6KC1tIlpyh","served":"sha384-3p+hPeTqp6IkJE9lL4RDkMjYmk9EcThpbLM1oG0PaSyHexa7WXFukB6KC1tIlpyh"},"images/send-button@2x.f77810ee02e28e5843df.png":{"source":"sha384-1PH+oqQBgyJcT1tOy/FRWyqDeDDJesdBltZKExzGTWjjp2jbTTTHQg04BYHEqPZl","served":"sha384-1PH+oqQBgyJcT1tOy/FRWyqDeDDJesdBltZKExzGTWjjp2jbTTTHQg04BYHEqPZl"},"images/Spotlight-typing-indicator-dots-dark.721b20b8ffdbae2f0604.webp":{"source":"sha384-44QZJ1Fr97jxBVKSU3RFxkvqKV79gwETnNfGf8Vb7FFXT7OvQ7+0FVjpYxvhwjgh","served":"sha384-44QZJ1Fr97jxBVKSU3RFxkvqKV79gwETnNfGf8Vb7FFXT7OvQ7+0FVjpYxvhwjgh"},"images/typing-indicator-dots-dark.b4911cf33eaefdefd295.webp":{"source":"sha384-wM3ZiRrePSqEV62TfMq6WDtkVWLNKKyYSnd/Ntvy0STF9msQZehSDuxBaEXLg615","served":"sha384-wM3ZiRrePSqEV62TfMq6WDtkVWLNKKyYSnd/Ntvy0STF9msQZehSDuxBaEXLg615"},"images/typing-indicator-dots-light.5721bd84269f3292a306.webp":{"source":"sha384-vji7mit0DkNYG8Lrmx/ixE1dGcW2ayZHW8gv56cVoJ86L9uqxmvT5MEfX6g0oqtz","served":"sha384-vji7mit0DkNYG8Lrmx/ixE1dGcW2ayZHW8gv56cVoJ86L9uqxmvT5MEfX6g0oqtz"},"images/warning-icon.4632b21e71c4fa1a8bdf.png":{"source":"sha384-h9SE8VAZk6FYBTFmcYuG+7yV+e38ba20gVh+BzeXz+AmqFVOzf7U1D8/6agPmlzW","served":"sha384-h9SE8VAZk6FYBTFmcYuG+7yV+e38ba20gVh+BzeXz+AmqFVOzf7U1D8/6agPmlzW"},"images/warning-icon@2x.cb91f379407978c5b0a6.png":{"source":"sha384-AcCZPSshfAIM3cq/b5CF4HN73a15Pbd6VrPiWWpqZpwAaWYEeevfl+YR6zouR/Rt","served":"sha384-AcCZPSshfAIM3cq/b5CF4HN73a15Pbd6VrPiWWpqZpwAaWYEeevfl+YR6zouR/Rt"},"launcher-discovery-modern.b73841ca.js":{"source":"sha384-mA8NARNsbyAVbJe07iDCBaB5/1vwYQCUT0Se3/ISlw17EtrRyOQZJ1aYWlTPlmvb","served":"sha384-mA8NARNsbyAVbJe07iDCBaB5/1vwYQCUT0Se3/ISlw17EtrRyOQZJ1aYWlTPlmvb"},"launcher-discovery.dd42080f.js":{"source":"sha384-MM1KBDOCwajW4r+uc/Q2NFVXTO9zn/9D+XBiJIlLsiymfFPYwkYth8RdvZCA5nQd","served":"sha384-MM1KBDOCwajW4r+uc/Q2NFVXTO9zn/9D+XBiJIlLsiymfFPYwkYth8RdvZCA5nQd"},"locale-package-json-modern.fe8ef73c.js":{"source":"sha384-YQk/i8TmlDOumgXBUZO8DsrpCKHO+Mr2z26hVB0nhcFuBz6te6UnDeSB+19HW/pn","served":"sha384-YQk/i8TmlDOumgXBUZO8DsrpCKHO+Mr2z26hVB0nhcFuBz6te6UnDeSB+19HW/pn"},"locale-package-json.fe8ef73c.js":{"source":"sha384-oHW0rCbZuPGhhdliQYpHIB4s8b9/vkjeitS7ZjKJcAGzzKCAhH61cbR00VI1aRWo","served":"sha384-oHW0rCbZuPGhhdliQYpHIB4s8b9/vkjeitS7ZjKJcAGzzKCAhH61cbR00VI1aRWo"},"message-modern.1f6b7639.js":{"source":"sha384-cp/j7gg6MNX4opD/QQWZsM1yWNMuhHjlKifLer+xDdcFd2Y6px6M23GcB5b/AhFw","served":"sha384-cp/j7gg6MNX4opD/QQWZsM1yWNMuhHjlKifLer+xDdcFd2Y6px6M23GcB5b/AhFw"},"message.7fb5a0f3.js":{"source":"sha384-JNIlAeau68Hbf1C1G0gokR9kWdOFVKr4kY+7cooxu+fW1iIALwzrxJZJJpY+CBQW","served":"sha384-JNIlAeau68Hbf1C1G0gokR9kWdOFVKr4kY+7cooxu+fW1iIALwzrxJZJJpY+CBQW"},"messenger-card-view.ab1bdce9.js":{"source":"sha384-k75vY9v9kkY9LQPkqrKOOWyCpIv+6vjTTlf1KcVnECyy9gvZrKkBXtyheEhQmRsi","served":"sha384-zbXW0EF/TufRsE/dVVR/bmgN9pfbdmaQ6JHELu5B76IKDgreuPjhYhrso+hz/I6E"},"messenger-sheet-library.6d8b2786.js":{"source":"sha384-WfzH6NWOXyPlx+Cn3gl/VE4vX4RyPOuipqbwWVpt246s7xmxvw3rAWoWH7hvMNAQ","served":"sha384-WfzH6NWOXyPlx+Cn3gl/VE4vX4RyPOuipqbwWVpt246s7xmxvw3rAWoWH7hvMNAQ"},"nudge-modern.cd93a169.js":{"source":"sha384-QrFsiCNEPlCgDPu3uo5CdtUx884PFaGgEtVTVcQ1DIULhSyoxoWsGUhY7Vd3+g9w","served":"sha384-QrFsiCNEPlCgDPu3uo5CdtUx884PFaGgEtVTVcQ1DIULhSyoxoWsGUhY7Vd3+g9w"},"nudge.71470508.js":{"source":"sha384-7T4rgM3o02BiTScrWmEG8YygEWW/ZFq8CyxRa07tMVrWTWOnn4wmqUkSSO5dscdJ","served":"sha384-7T4rgM3o02BiTScrWmEG8YygEWW/ZFq8CyxRa07tMVrWTWOnn4wmqUkSSO5dscdJ"},"plugins-modern.f7b78ffc.js":{"source":"sha384-nHdn08Xncs/752YSfBGbqKW5xDEuAAEqbEZWOv59qVz38gzL0fn2IzYkjCiIKiAO","served":"sha384-nHdn08Xncs/752YSfBGbqKW5xDEuAAEqbEZWOv59qVz38gzL0fn2IzYkjCiIKiAO"},"plugins.47dc2263.js":{"source":"sha384-GHsP7ncUQevRL68Q1OnduDJsfqxezVRSmfgBrsoZ33J4R0L9+n3Qti7hLbwKa8qZ","served":"sha384-GHsP7ncUQevRL68Q1OnduDJsfqxezVRSmfgBrsoZ33J4R0L9+n3Qti7hLbwKa8qZ"},"sentry-modern.d88e3d03.js":{"source":"sha384-C6n4HoZYuAm6riz3kbrmY5xL/MkdDiUvLFit27Qn4E6vAC1hEW6EVtP5kG8mv/YX","served":"sha384-C6n4HoZYuAm6riz3kbrmY5xL/MkdDiUvLFit27Qn4E6vAC1hEW6EVtP5kG8mv/YX"},"sentry.53f57d9d.js":{"source":"sha384-H7r622ANypikeX1AZVmBg0HgCa9+Vj55s92iYKpTVOddK8SA4cPFuK8CII+RxqdV","served":"sha384-H7r622ANypikeX1AZVmBg0HgCa9+Vj55s92iYKpTVOddK8SA4cPFuK8CII+RxqdV"},"session-recorder-modern.30dc9b67.js":{"source":"sha384-2ecq0GJLBtH5wMOmOrdGfrUYkI+qLESwMe02oSPt/obah0et0qYglBpjL4sByQRz","served":"sha384-2ecq0GJLBtH5wMOmOrdGfrUYkI+qLESwMe02oSPt/obah0et0qYglBpjL4sByQRz"},"session-recorder-popup-vendor.40bd3d4b.js":{"source":"sha384-qjP0OIHlhst7pguUwC+shUg/50akE+DGj749e9po9A1oB24i+mYOmzzTt7PgtAuu","served":"sha384-qjP0OIHlhst7pguUwC+shUg/50akE+DGj749e9po9A1oB24i+mYOmzzTt7PgtAuu"},"session-recorder-popup.be9dd3c9.js":{"source":"sha384-uNzrCbkHQIJdb9FI3WZRdicMt0jIQKRcp+yAQdJ1+Dk7JsBnwtBecJcDnh51gpMB","served":"sha384-VDb0hdgZVhV3f+sYKmGDG9kvZzJlram3i6Ihu+jMlsLfwO4XSU1kFvRIEqFtA43Z"},"session-recorder.99eaa000.js":{"source":"sha384-YKkPED9fR3p3D2n6EOcdp+oGlmVxkDyo9uLLraoO/ee1mSOQ3iStbb8qB+LTjoE0","served":"sha384-YKkPED9fR3p3D2n6EOcdp+oGlmVxkDyo9uLLraoO/ee1mSOQ3iStbb8qB+LTjoE0"},"session-recorder~app~tooltips-modern.2d031189.js":{"source":"sha384-StsG3byiXpyuTaLMU349EOm3J8CV5OUMaal1H9MKjWAtTHTTytY5wGBhiQye+NDi","served":"sha384-StsG3byiXpyuTaLMU349EOm3J8CV5OUMaal1H9MKjWAtTHTTytY5wGBhiQye+NDi"},"session-recorder~app~tooltips.11d7c388.js":{"source":"sha384-ZR5nOxrak6tTLclSin2jv0EC68rlwgcNVGmJ0O1Z3GkkntY3xI3iohXZ6zTomg4G","served":"sha384-ZR5nOxrak6tTLclSin2jv0EC68rlwgcNVGmJ0O1Z3GkkntY3xI3iohXZ6zTomg4G"},"sheet-proxy.58e8df01.js":{"source":"sha384-P7AbtISzUAn+HnbJu3CiFMVHkZ7EepoHan3mhrU8V44iRFPNhFhrd0eg0rf4hj/2","served":"sha384-P7AbtISzUAn+HnbJu3CiFMVHkZ7EepoHan3mhrU8V44iRFPNhFhrd0eg0rf4hj/2"},"shim.4129fef3.js":{"source":"sha384-/xZ5Vo3o7oNBWaIjCtLioeSPmC5t3Mc68sc5uBK8jdWomhheTwZ71MgI/ucZxoqm","served":"sha384-B5HKzoF46rESmvwAV99TLzueE7JcWeUGiBH2nBRaEzMFtjEgtbu0Ua+Tus5AmAIg"},"survey-modern.4395f565.js":{"source":"sha384-kjxSj6CXCxni5xihYF8bFrGXhWlqCpUcAd/DTHgEcdwvVQTRIuwHVuQc09iMzVqp","served":"sha384-kjxSj6CXCxni5xihYF8bFrGXhWlqCpUcAd/DTHgEcdwvVQTRIuwHVuQc09iMzVqp"},"survey.e2497d6a.js":{"source":"sha384-d5OL4C3t9knlmCsWMpU9LDTxgD5Jz6o0xZxPPGzhUwSv4vB+RryV/7FeY7ytGIBy","served":"sha384-d5OL4C3t9knlmCsWMpU9LDTxgD5Jz6o0xZxPPGzhUwSv4vB+RryV/7FeY7ytGIBy"},"tooltips-modern.3f760998.js":{"source":"sha384-wF3FQQJ6D2H/Gr0WYY+boNrcNSTizPJb3IjTOlMklAZjyj1ICxhpFLjpQsQp+O7Z","served":"sha384-wF3FQQJ6D2H/Gr0WYY+boNrcNSTizPJb3IjTOlMklAZjyj1ICxhpFLjpQsQp+O7Z"},"tooltips.c0a40f00.js":{"source":"sha384-eRTddwcMABHOvS+nRzYssZRgcs2i4/wykEK04l5NtrY8GP1rs6A8/YwmEDzOUkb+","served":"sha384-eRTddwcMABHOvS+nRzYssZRgcs2i4/wykEK04l5NtrY8GP1rs6A8/YwmEDzOUkb+"},"vendor-modern.8174c6e4.js":{"source":"sha384-vuypNrrVBSxiQygqDp4AMp3ORYIdXc/uaqCH8/n2YkbVh0eEmd19rwEI8vDVeBwm","served":"sha384-vuypNrrVBSxiQygqDp4AMp3ORYIdXc/uaqCH8/n2YkbVh0eEmd19rwEI8vDVeBwm"},"vendor.6e1355a1.js":{"source":"sha384-osYL8oSTv8WqfMw6MUK3+5pIikMRJAdXcPaIAWVvJGZpyRL4/evENpNH9R+MJf20","served":"sha384-osYL8oSTv8WqfMw6MUK3+5pIikMRJAdXcPaIAWVvJGZpyRL4/evENpNH9R+MJf20"},"vendors-modern.3777187e.js":{"source":"sha384-aI4BexggL4hwgn4OrvLiXzCWl4XCfERYzu6pkkKYrUoL4iFi4QjLCnyo7GxINUFM","served":"sha384-aI4BexggL4hwgn4OrvLiXzCWl4XCfERYzu6pkkKYrUoL4iFi4QjLCnyo7GxINUFM"},"vendors.6faa9e4e.js":{"source":"sha384-cT8imWeCOo2negt1FBqrmXIj0aylfrhXOvNwxusYC/I5qhfU+xKTeipbML/oeB9t","served":"sha384-cT8imWeCOo2negt1FBqrmXIj0aylfrhXOvNwxusYC/I5qhfU+xKTeipbML/oeB9t"},"vendors~app-modern.997271cc.js":{"source":"sha384-ZeZb4KYXxkYkL30HgkguJwiGhPOFW6pL+FMy6eXME1cZadY4m0/3Ed8Z1XWunFCj","served":"sha384-ZeZb4KYXxkYkL30HgkguJwiGhPOFW6pL+FMy6eXME1cZadY4m0/3Ed8Z1XWunFCj"},"vendors~app.0e0cff54.js":{"source":"sha384-Ju49A3UyOvmmt8YAahU9AdPZCQOMDcTJlPjs/+1hLBA0UABW0LTo4lRA3BEnCRmm","served":"sha384-Ju49A3UyOvmmt8YAahU9AdPZCQOMDcTJlPjs/+1hLBA0UABW0LTo4lRA3BEnCRmm"},"vendors~app~tooltips-modern.76ffc836.js":{"source":"sha384-dO18MprLWJ0gcU/J+ITSybmtlHTH7auySF8bxcJtriIQ1oA8dLe9IssG+arWzokK","served":"sha384-dO18MprLWJ0gcU/J+ITSybmtlHTH7auySF8bxcJtriIQ1oA8dLe9IssG+arWzokK"},"vendors~app~tooltips.1895c581.js":{"source":"sha384-d/mhTfxyIYvS1HMwB3ix9JBXWjfSZgC7pbGo2HEo+jkRI+ekXZ3s/iMMgaO5RE2x","served":"sha384-d/mhTfxyIYvS1HMwB3ix9JBXWjfSZgC7pbGo2HEo+jkRI+ekXZ3s/iMMgaO5RE2x"},"vendors~locale-ar-json-modern.4a810477.js":{"source":"sha384-cgfeZMAFhK2LFVFSKTZJLKaKny7V8zhvWsRGZwCHXRSf1s0jlW8GbP+9OPH312YY","served":"sha384-cgfeZMAFhK2LFVFSKTZJLKaKny7V8zhvWsRGZwCHXRSf1s0jlW8GbP+9OPH312YY"},"vendors~locale-ar-json.4a810477.js":{"source":"sha384-ex+NqXXkeKnT2JAGQmgvt8fQYV93mbMf8/JvgyTqJFU5BuqzydGhiFyLXlKoxGSh","served":"sha384-ex+NqXXkeKnT2JAGQmgvt8fQYV93mbMf8/JvgyTqJFU5BuqzydGhiFyLXlKoxGSh"},"vendors~locale-az-AZ-json-modern.77b30db0.js":{"source":"sha384-m+JJxv4jMtRF1Y2co5ic+7I84AM6WWrDTwkjSwMjY+U1HTQ6VIDgJHbhBhefiAgY","served":"sha384-m+JJxv4jMtRF1Y2co5ic+7I84AM6WWrDTwkjSwMjY+U1HTQ6VIDgJHbhBhefiAgY"},"vendors~locale-az-AZ-json.77b30db0.js":{"source":"sha384-+giRaPl7yl8H9qlr9z+VNzR+XSrVYyBiaf1YCY3hr5IKpbdId5iikof7FrT3OY+4","served":"sha384-+giRaPl7yl8H9qlr9z+VNzR+XSrVYyBiaf1YCY3hr5IKpbdId5iikof7FrT3OY+4"},"vendors~locale-bg-json-modern.310b8b18.js":{"source":"sha384-G0mDjDWW1Wg03Wz0XZq5cjVNx5IYol17lQEP25tN4cUfpfBKYgMSxG9OIEFMHzyu","served":"sha384-G0mDjDWW1Wg03Wz0XZq5cjVNx5IYol17lQEP25tN4cUfpfBKYgMSxG9OIEFMHzyu"},"vendors~locale-bg-json.310b8b18.js":{"source":"sha384-j9RdtxVxH7eSIxCRATZBUY6pd+qJKNoITbBcvaS1A8hcHdRcUpyoAB6+9GrQ+COa","served":"sha384-j9RdtxVxH7eSIxCRATZBUY6pd+qJKNoITbBcvaS1A8hcHdRcUpyoAB6+9GrQ+COa"},"vendors~locale-bn-json-modern.1f9f01da.js":{"source":"sha384-XL6TtZYK2wggIq10AZi3IqqNhxTUwf9du89uX1VSesL/7GO7rIHomSzQYfbtI3qf","served":"sha384-XL6TtZYK2wggIq10AZi3IqqNhxTUwf9du89uX1VSesL/7GO7rIHomSzQYfbtI3qf"},"vendors~locale-bn-json.1f9f01da.js":{"source":"sha384-wCbKbmS/GqFfgfNVhTZH3jllAAj1J9FSyIG6hBtcBs5Ug4gaK9ptOY8+6dNJpLlp","served":"sha384-wCbKbmS/GqFfgfNVhTZH3jllAAj1J9FSyIG6hBtcBs5Ug4gaK9ptOY8+6dNJpLlp"},"vendors~locale-bs-json-modern.bad7ed40.js":{"source":"sha384-RmWIm5jrNPOA0WJA1d6u9Dpcz1OYVd4AxlYyWqAQZq0fjvImv85umcflBlWLWfLm","served":"sha384-RmWIm5jrNPOA0WJA1d6u9Dpcz1OYVd4AxlYyWqAQZq0fjvImv85umcflBlWLWfLm"},"vendors~locale-bs-json.bad7ed40.js":{"source":"sha384-OBae0kLFjHqNcUtuiovf9rUsBm+xiwVz9D+xvAVEpnAdY/+pKIPtEfE/N7lgYPh/","served":"sha384-OBae0kLFjHqNcUtuiovf9rUsBm+xiwVz9D+xvAVEpnAdY/+pKIPtEfE/N7lgYPh/"},"vendors~locale-ca-json-modern.a8980650.js":{"source":"sha384-01ZTJK9AfqwakJzIIr2i7sM82nFrAZDS13CaeSoxm8lp6wO8vwl9fzrwPz67mRqp","served":"sha384-01ZTJK9AfqwakJzIIr2i7sM82nFrAZDS13CaeSoxm8lp6wO8vwl9fzrwPz67mRqp"},"vendors~locale-ca-json.a8980650.js":{"source":"sha384-CGL0Ayhoka8cThLeoYUTJEh23dOvLicpDgrBxjc8W2PqYOl0a13OhrhWq6Tti6ee","served":"sha384-CGL0Ayhoka8cThLeoYUTJEh23dOvLicpDgrBxjc8W2PqYOl0a13OhrhWq6Tti6ee"},"vendors~locale-cs-json-modern.a814652d.js":{"source":"sha384-cnAv3qBlyTTPECBMOjnHHiRAE3N5duB+1SbVOrnTBDu23LlorNU9LKDpdLDtp4W8","served":"sha384-cnAv3qBlyTTPECBMOjnHHiRAE3N5duB+1SbVOrnTBDu23LlorNU9LKDpdLDtp4W8"},"vendors~locale-cs-json.a814652d.js":{"source":"sha384-fP1yYkFfQCIG0wPiWGYPo72FUBTUPDS3uut2TPtn44v42ZuUZAiPfxP4tGyRVGiu","served":"sha384-fP1yYkFfQCIG0wPiWGYPo72FUBTUPDS3uut2TPtn44v42ZuUZAiPfxP4tGyRVGiu"},"vendors~locale-da-json-modern.8848d09b.js":{"source":"sha384-t55iwUpQMBWD4PtVS9p4ReOAD5gOPK5z2VD/UDSpIQvQJMAUWC6HLe1KGhbDLp1l","served":"sha384-t55iwUpQMBWD4PtVS9p4ReOAD5gOPK5z2VD/UDSpIQvQJMAUWC6HLe1KGhbDLp1l"},"vendors~locale-da-json.8848d09b.js":{"source":"sha384-D88q9NZFOdY8CVceUdhAF96WuHOteAOq5fAkBPNUttQ3b+7aIQjPxqzuC+HafuJR","served":"sha384-D88q9NZFOdY8CVceUdhAF96WuHOteAOq5fAkBPNUttQ3b+7aIQjPxqzuC+HafuJR"},"vendors~locale-de-form-json-modern.f6d993f2.js":{"source":"sha384-r5WKbHczI+thOFuBWP8NFmOjopCnhJLtQAk0DriyQmngC5rKiF4BeOUKWTlDlcch","served":"sha384-r5WKbHczI+thOFuBWP8NFmOjopCnhJLtQAk0DriyQmngC5rKiF4BeOUKWTlDlcch"},"vendors~locale-de-form-json.f6d993f2.js":{"source":"sha384-F4rkfI2GQAkbhuEgik8XeQu71xHTZQ795s4KCsW7PR7oSYU3fyS8RXIfHpwEQzfS","served":"sha384-F4rkfI2GQAkbhuEgik8XeQu71xHTZQ795s4KCsW7PR7oSYU3fyS8RXIfHpwEQzfS"},"vendors~locale-de-json-modern.a1a8ba80.js":{"source":"sha384-Ml/vY9tv41Ap9ZK1k2tGXoIbR4GbXQBomIdhWNyUh3goRxhmuOGrna4CNlNCDUba","served":"sha384-Ml/vY9tv41Ap9ZK1k2tGXoIbR4GbXQBomIdhWNyUh3goRxhmuOGrna4CNlNCDUba"},"vendors~locale-de-json.a1a8ba80.js":{"source":"sha384-laN+vMmHXFxkYICX8am/7QSbNEDwdrXUd31Trqr3KGv40GLL6XTtve6b656cng5B","served":"sha384-laN+vMmHXFxkYICX8am/7QSbNEDwdrXUd31Trqr3KGv40GLL6XTtve6b656cng5B"},"vendors~locale-el-json-modern.0fe2ee72.js":{"source":"sha384-3NWBq0T77l8rAmKfoWR4U4y1Kif1Qrs+gg8UXVsLIkpyAn1hnKwPetxahajqxEvk","served":"sha384-3NWBq0T77l8rAmKfoWR4U4y1Kif1Qrs+gg8UXVsLIkpyAn1hnKwPetxahajqxEvk"},"vendors~locale-el-json.0fe2ee72.js":{"source":"sha384-bfjddRPF8i/4QOYvAGZAw8bwuzN3wmnFXBZ818LuvBPtxhYKALNcN7GOcsD6pSjY","served":"sha384-bfjddRPF8i/4QOYvAGZAw8bwuzN3wmnFXBZ818LuvBPtxhYKALNcN7GOcsD6pSjY"},"vendors~locale-es-json-modern.6d4cd5a3.js":{"source":"sha384-DNeTCeBFiaSD7VKkqjxbYzWVC3CLzAZtAac26UMfmosOgIDWp57mhCFPT8fI9vci","served":"sha384-DNeTCeBFiaSD7VKkqjxbYzWVC3CLzAZtAac26UMfmosOgIDWp57mhCFPT8fI9vci"},"vendors~locale-es-json.6d4cd5a3.js":{"source":"sha384-oGZv+IPUSUDAAaUwP3Lkvo/dN1z4CCxDzQsXeQLQKO6AZO2rVD+MRlPYcISIh5qH","served":"sha384-oGZv+IPUSUDAAaUwP3Lkvo/dN1z4CCxDzQsXeQLQKO6AZO2rVD+MRlPYcISIh5qH"},"vendors~locale-et-json-modern.8002c84f.js":{"source":"sha384-s8uywUdTTRqGd6nWes5sJ2taixKJFFINjgP8gvJzqmZFerByElYfb0+7eHpotyr4","served":"sha384-s8uywUdTTRqGd6nWes5sJ2taixKJFFINjgP8gvJzqmZFerByElYfb0+7eHpotyr4"},"vendors~locale-et-json.8002c84f.js":{"source":"sha384-XUwdChcPgSnJX688JSframBwR6VQyLkKPBNVxBfIUu6ESqXTLw5XJz/pPoWgLPL8","served":"sha384-XUwdChcPgSnJX688JSframBwR6VQyLkKPBNVxBfIUu6ESqXTLw5XJz/pPoWgLPL8"},"vendors~locale-fa-IR-json-modern.19f61734.js":{"source":"sha384-Omz/0TNyRj7mx6EnztOyPTRvzdHo9GsnkWBHpgJCXvc1mT16fKeGSB8wP1w3YAXf","served":"sha384-Omz/0TNyRj7mx6EnztOyPTRvzdHo9GsnkWBHpgJCXvc1mT16fKeGSB8wP1w3YAXf"},"vendors~locale-fa-IR-json.19f61734.js":{"source":"sha384-EICd7Ao63gdaJAC0xHONEQ6QbmiH6+FBKgOMALVNEaK9isdO92Ou6QBu84crgTkN","served":"sha384-EICd7Ao63gdaJAC0xHONEQ6QbmiH6+FBKgOMALVNEaK9isdO92Ou6QBu84crgTkN"},"vendors~locale-fi-json-modern.12b1a3ab.js":{"source":"sha384-VEI5BelJ+UmQ6FQDlaYiStKq7dPuzqgJnvDL0jlgoHuBefnBmO394xziFpkazeIV","served":"sha384-VEI5BelJ+UmQ6FQDlaYiStKq7dPuzqgJnvDL0jlgoHuBefnBmO394xziFpkazeIV"},"vendors~locale-fi-json.12b1a3ab.js":{"source":"sha384-DjLArjLO/TpAH4TQAHJYWq086TV32/RnhI4XdDj1n1Wls29+Q+ijs8qmy68sqc7C","served":"sha384-DjLArjLO/TpAH4TQAHJYWq086TV32/RnhI4XdDj1n1Wls29+Q+ijs8qmy68sqc7C"},"vendors~locale-fr-CA-json-modern.5ce5cc2b.js":{"source":"sha384-NBJhTMKKXRdub/xSaYiQZCZpnhIA4zgFZ2I8Kdjlfr0Hfo8XEy7vu/Hzj31iI/3b","served":"sha384-NBJhTMKKXRdub/xSaYiQZCZpnhIA4zgFZ2I8Kdjlfr0Hfo8XEy7vu/Hzj31iI/3b"},"vendors~locale-fr-CA-json.5ce5cc2b.js":{"source":"sha384-YQoI/RXnlxLN9H/WDO0XE+Hstjzm28iNuTwytBF9A2mtS/4nI84J+n6NBbMYjzug","served":"sha384-YQoI/RXnlxLN9H/WDO0XE+Hstjzm28iNuTwytBF9A2mtS/4nI84J+n6NBbMYjzug"},"vendors~locale-fr-json-modern.bb5773a6.js":{"source":"sha384-6TAlYZjIMtGVKbN35QJJFlHf3vGEUT4jQXV8J+0ODnzp0cyJuFA6gI0AdR6+TMpm","served":"sha384-6TAlYZjIMtGVKbN35QJJFlHf3vGEUT4jQXV8J+0ODnzp0cyJuFA6gI0AdR6+TMpm"},"vendors~locale-fr-json.bb5773a6.js":{"source":"sha384-mHkCMw5GRWNzn868VCXva9/7Si9TO0JOKKffwdsGg6ku5tZ6nTWsFzEIDGlfwHui","served":"sha384-mHkCMw5GRWNzn868VCXva9/7Si9TO0JOKKffwdsGg6ku5tZ6nTWsFzEIDGlfwHui"},"vendors~locale-he-json-modern.ccde30eb.js":{"source":"sha384-I/crgVjwijLZ5HyyRfszyevgp64lqXe1OxW/tmB3EEpOs7Xxhv8oPdS5BKEdIqLa","served":"sha384-I/crgVjwijLZ5HyyRfszyevgp64lqXe1OxW/tmB3EEpOs7Xxhv8oPdS5BKEdIqLa"},"vendors~locale-he-json.ccde30eb.js":{"source":"sha384-4QvzGC/LZlD1sdKwixkxP5QUBMUWOAHTxEMjowGJKgG9Xc6BRm+t20FKGLoZMmoq","served":"sha384-4QvzGC/LZlD1sdKwixkxP5QUBMUWOAHTxEMjowGJKgG9Xc6BRm+t20FKGLoZMmoq"},"vendors~locale-hi-json-modern.3ede62d8.js":{"source":"sha384-T3b3E0V+B05DVCCEqqVJ6x9XXE+sa5J03rm3o8UUzVr13kSCGLxGywS7uaninW7a","served":"sha384-T3b3E0V+B05DVCCEqqVJ6x9XXE+sa5J03rm3o8UUzVr13kSCGLxGywS7uaninW7a"},"vendors~locale-hi-json.3ede62d8.js":{"source":"sha384-qTfXKAc/+tMCtYshP1SYzuMUvhvVZGPhfXyCLk0Js+un8RgPiaVCY8o+GQUc/+dJ","served":"sha384-qTfXKAc/+tMCtYshP1SYzuMUvhvVZGPhfXyCLk0Js+un8RgPiaVCY8o+GQUc/+dJ"},"vendors~locale-hr-json-modern.b455fe7d.js":{"source":"sha384-1OMwcB5Lgg/3b2QtLjiUk+h655XqIISIzJooLzxWXR9WMcqIwdNpgFob9c/Ipqua","served":"sha384-1OMwcB5Lgg/3b2QtLjiUk+h655XqIISIzJooLzxWXR9WMcqIwdNpgFob9c/Ipqua"},"vendors~locale-hr-json.b455fe7d.js":{"source":"sha384-vOPGKjqTrIrReBTaVs4xBKMOis6mBkMGFxRIeNOhzxZTuVRaS3ZrZVZOac/hqXiY","served":"sha384-vOPGKjqTrIrReBTaVs4xBKMOis6mBkMGFxRIeNOhzxZTuVRaS3ZrZVZOac/hqXiY"},"vendors~locale-hu-json-modern.49a6abd1.js":{"source":"sha384-8/THN3ICJsjmIZFgu7wDNpjoNl8S9UQrN1eEHhZXv2jsxQsszFx8vj9g7VSNz544","served":"sha384-8/THN3ICJsjmIZFgu7wDNpjoNl8S9UQrN1eEHhZXv2jsxQsszFx8vj9g7VSNz544"},"vendors~locale-hu-json.49a6abd1.js":{"source":"sha384-XAKDWaZSLLubEL8gvJSH3bYX5xyQ30hkp7dPJ1xwwiPpzpb3Dpbtjg96ReZ9x26F","served":"sha384-XAKDWaZSLLubEL8gvJSH3bYX5xyQ30hkp7dPJ1xwwiPpzpb3Dpbtjg96ReZ9x26F"},"vendors~locale-hy-json-modern.f2df4207.js":{"source":"sha384-AuHMMemXkfC1TBsTIrZRVJmYrqH0e8e1ghPiSthOe1494N6fk3jCi7yLcjXy1lQs","served":"sha384-AuHMMemXkfC1TBsTIrZRVJmYrqH0e8e1ghPiSthOe1494N6fk3jCi7yLcjXy1lQs"},"vendors~locale-hy-json.f2df4207.js":{"source":"sha384-639d7pBfjUnysGx9H9JrJ1dABzvOY8Tu6eCv4CtkoqZw4fp/bvrB8IrWbcK2ubAm","served":"sha384-639d7pBfjUnysGx9H9JrJ1dABzvOY8Tu6eCv4CtkoqZw4fp/bvrB8IrWbcK2ubAm"},"vendors~locale-id-json-modern.3a602628.js":{"source":"sha384-SjgsPsi++cWkTSd+JPkY/eX7PGUAg08BHCP6DS8d8DG7E4J/i5KDUi0zw3MPJg1f","served":"sha384-SjgsPsi++cWkTSd+JPkY/eX7PGUAg08BHCP6DS8d8DG7E4J/i5KDUi0zw3MPJg1f"},"vendors~locale-id-json.3a602628.js":{"source":"sha384-Ci0nzJhVtq4BG43hDDDaNV8mQmfwqz4sHgE0gvZuC0uvp/zOTM6TFI3B6VR2etQE","served":"sha384-Ci0nzJhVtq4BG43hDDDaNV8mQmfwqz4sHgE0gvZuC0uvp/zOTM6TFI3B6VR2etQE"},"vendors~locale-it-json-modern.edbd1a3a.js":{"source":"sha384-mJrfpQWeE5Q23XU7dtdIM1qTvIRQKe4KDsGZP+DUSuEPSOdeTHLd/3OlYKcvaUrd","served":"sha384-mJrfpQWeE5Q23XU7dtdIM1qTvIRQKe4KDsGZP+DUSuEPSOdeTHLd/3OlYKcvaUrd"},"vendors~locale-it-json.edbd1a3a.js":{"source":"sha384-SHHJMi62EBE98uTIpfjd3AGoRUtFiqiHRvxOvWAb2L1dN+GWD+VGZT/hRDP3vlH0","served":"sha384-SHHJMi62EBE98uTIpfjd3AGoRUtFiqiHRvxOvWAb2L1dN+GWD+VGZT/hRDP3vlH0"},"vendors~locale-ja-json-modern.b5a08aa1.js":{"source":"sha384-kTaUiD115yC+n6cahlmFbLOP4RmZjGTRYiMQr+MjFr8HwrDkF787pVe5hRXPOIgU","served":"sha384-kTaUiD115yC+n6cahlmFbLOP4RmZjGTRYiMQr+MjFr8HwrDkF787pVe5hRXPOIgU"},"vendors~locale-ja-json.b5a08aa1.js":{"source":"sha384-fMOlmXx5U9nmCjVvQDcQ5qcwbz3przYpr2taxMQqGGFmnwPDFCpaGEodzWFuMJ7/","served":"sha384-fMOlmXx5U9nmCjVvQDcQ5qcwbz3przYpr2taxMQqGGFmnwPDFCpaGEodzWFuMJ7/"},"vendors~locale-ka-json-modern.bf6f470f.js":{"source":"sha384-FyjtEPjLS4HeqR6XaX4faXDGk3t7YUHhvdZ5g3TrI/RLv+dXRkDg0CN2JTIVofEC","served":"sha384-FyjtEPjLS4HeqR6XaX4faXDGk3t7YUHhvdZ5g3TrI/RLv+dXRkDg0CN2JTIVofEC"},"vendors~locale-ka-json.bf6f470f.js":{"source":"sha384-C7ce7vO3SW/RF49CumHzYtARjvh+vqXTkaj7EgkN1ejKnv15+p20FXXW8rPWz0kw","served":"sha384-C7ce7vO3SW/RF49CumHzYtARjvh+vqXTkaj7EgkN1ejKnv15+p20FXXW8rPWz0kw"},"vendors~locale-ko-json-modern.43369bc2.js":{"source":"sha384-Powmnc6V+botKxIuZQEEYp4WfuhiVn1UrYZh07POIlMLXz2i4fiGZAo+oU8HbNF+","served":"sha384-Powmnc6V+botKxIuZQEEYp4WfuhiVn1UrYZh07POIlMLXz2i4fiGZAo+oU8HbNF+"},"vendors~locale-ko-json.43369bc2.js":{"source":"sha384-nkzu/6Jbu55+Gt4gf70K/Ozrg5ItUDz3CrpdB8XRR/dckKIij5+zAdeh76ngYXH1","served":"sha384-nkzu/6Jbu55+Gt4gf70K/Ozrg5ItUDz3CrpdB8XRR/dckKIij5+zAdeh76ngYXH1"},"vendors~locale-lt-json-modern.024e26a6.js":{"source":"sha384-4nNI0ENZX/GDcLGOhdhJBrC3s2+f7WR6tKYDl75gx6be3a7BWP/wx+7jLd/0OT0W","served":"sha384-4nNI0ENZX/GDcLGOhdhJBrC3s2+f7WR6tKYDl75gx6be3a7BWP/wx+7jLd/0OT0W"},"vendors~locale-lt-json.024e26a6.js":{"source":"sha384-aM7Nvj/RtQm7UnNzqAu9SK9P0z8Z8+BlJZ/t/ZyOOy/qBuuNeKH/twTtFwMzuBWX","served":"sha384-aM7Nvj/RtQm7UnNzqAu9SK9P0z8Z8+BlJZ/t/ZyOOy/qBuuNeKH/twTtFwMzuBWX"},"vendors~locale-lv-json-modern.7af2acce.js":{"source":"sha384-NhSz0fg4YxlMe91wMbGNcEzdpPz6Kgchgxs/8h7N13dVDCgr+NkR4cU/oSyA1dya","served":"sha384-NhSz0fg4YxlMe91wMbGNcEzdpPz6Kgchgxs/8h7N13dVDCgr+NkR4cU/oSyA1dya"},"vendors~locale-lv-json.7af2acce.js":{"source":"sha384-0/HMeqE5eW1MQI4jS6bOJCBXDQqDvjHVvQ2XicQCwZHX4QO1bgTxImZMeehO4CmS","served":"sha384-0/HMeqE5eW1MQI4jS6bOJCBXDQqDvjHVvQ2XicQCwZHX4QO1bgTxImZMeehO4CmS"},"vendors~locale-mn-json-modern.b1d702a7.js":{"source":"sha384-QRX+hJr33foI8QLQvxUoJBPmANtPd9GXckZMbkEvrwqFktO4DvxoIF/6GYVjR47L","served":"sha384-QRX+hJr33foI8QLQvxUoJBPmANtPd9GXckZMbkEvrwqFktO4DvxoIF/6GYVjR47L"},"vendors~locale-mn-json.b1d702a7.js":{"source":"sha384-/4HKyYajfKNzP+qDDj5kVMxTiYLJvFbqhGCqqVzG0eOoxc3P1wYGx8XTKtfLjj6F","served":"sha384-/4HKyYajfKNzP+qDDj5kVMxTiYLJvFbqhGCqqVzG0eOoxc3P1wYGx8XTKtfLjj6F"},"vendors~locale-ms-json-modern.7b02b534.js":{"source":"sha384-kH+imLOlmYk8CbyNUcyMRrDcr0zH5RJ4cEleP7dT3TPjQ4AGx+lMSj6hDNeB1Qq7","served":"sha384-kH+imLOlmYk8CbyNUcyMRrDcr0zH5RJ4cEleP7dT3TPjQ4AGx+lMSj6hDNeB1Qq7"},"vendors~locale-ms-json.7b02b534.js":{"source":"sha384-zLU7AGdZGDvR1tM3vedNzJuJ84gBIahYpdxdw7IlrAFmc69Y9Kidea4q0x7qsT+M","served":"sha384-zLU7AGdZGDvR1tM3vedNzJuJ84gBIahYpdxdw7IlrAFmc69Y9Kidea4q0x7qsT+M"},"vendors~locale-nb-json-modern.29db204a.js":{"source":"sha384-mELv62/5fcj4sO/Q0NoG5tW8nsmC2AvzYP+sP/DfZQXhaxp/6XBdRx7gsv71meso","served":"sha384-mELv62/5fcj4sO/Q0NoG5tW8nsmC2AvzYP+sP/DfZQXhaxp/6XBdRx7gsv71meso"},"vendors~locale-nb-json.29db204a.js":{"source":"sha384-lH+30Sv1w5rbE55/pMCOa7E7GZKF4pj2fpAPNNVsL8ddk6ywSJe9Cm/fYMBPRPV4","served":"sha384-lH+30Sv1w5rbE55/pMCOa7E7GZKF4pj2fpAPNNVsL8ddk6ywSJe9Cm/fYMBPRPV4"},"vendors~locale-ne-json-modern.d9b5f827.js":{"source":"sha384-p8rquK8ebSDiU5a8xfr6/bWHlS9QU47hVjty13ZJe8xHmN0sVOf3A48JriKUpkMJ","served":"sha384-p8rquK8ebSDiU5a8xfr6/bWHlS9QU47hVjty13ZJe8xHmN0sVOf3A48JriKUpkMJ"},"vendors~locale-ne-json.d9b5f827.js":{"source":"sha384-6c7+xVx6KS3k1s8he5ASVSfPbVr7/EGndGOnsUbTcN7nzUfefVQD1ZdCZsXHAXMR","served":"sha384-6c7+xVx6KS3k1s8he5ASVSfPbVr7/EGndGOnsUbTcN7nzUfefVQD1ZdCZsXHAXMR"},"vendors~locale-nl-json-modern.946b0982.js":{"source":"sha384-zgkm+bYnG991R61HvuZNPdGwts+OgF/fy49VJq/2EGSD4gElqyANmRHee1rdPVoF","served":"sha384-zgkm+bYnG991R61HvuZNPdGwts+OgF/fy49VJq/2EGSD4gElqyANmRHee1rdPVoF"},"vendors~locale-nl-json.946b0982.js":{"source":"sha384-H69l2GZTUYzFmEvOp9wR7FTfLtA0FVaU0X2nu8WehhmmLDYXssEsiPmBdIdINPiV","served":"sha384-H69l2GZTUYzFmEvOp9wR7FTfLtA0FVaU0X2nu8WehhmmLDYXssEsiPmBdIdINPiV"},"vendors~locale-pl-json-modern.5ffa81fc.js":{"source":"sha384-9DjsQS/lrX7ZgeSjjWwgSQU0xQ5VE2bXuKozf4k3x0udjWESoniCSgCN6kL2I0QL","served":"sha384-9DjsQS/lrX7ZgeSjjWwgSQU0xQ5VE2bXuKozf4k3x0udjWESoniCSgCN6kL2I0QL"},"vendors~locale-pl-json.5ffa81fc.js":{"source":"sha384-DNy8GX5EtgkvkVPvVMvIHmRL3dwEDWQ0rm1Cf+IgXhq/xbCv8caPYJaX9v1HJGAZ","served":"sha384-DNy8GX5EtgkvkVPvVMvIHmRL3dwEDWQ0rm1Cf+IgXhq/xbCv8caPYJaX9v1HJGAZ"},"vendors~locale-pt-BR-json-modern.60c0b4a7.js":{"source":"sha384-k5kWW4v266KfYiz2jU0+hLwe62D/WExI/RWb51Iv96CmdJeg41xY023l5YGj8x5a","served":"sha384-k5kWW4v266KfYiz2jU0+hLwe62D/WExI/RWb51Iv96CmdJeg41xY023l5YGj8x5a"},"vendors~locale-pt-BR-json.60c0b4a7.js":{"source":"sha384-5UXRPID8ghAD9PKL8n7108AjugJYQWFFp5Rd2KSdrjBIFZSS40ET2Tacdr7DjnWx","served":"sha384-5UXRPID8ghAD9PKL8n7108AjugJYQWFFp5Rd2KSdrjBIFZSS40ET2Tacdr7DjnWx"},"vendors~locale-pt-json-modern.5ef29bee.js":{"source":"sha384-Wehj/justC4COOBxugo4FuFY5V5cubirN9NxQrv+ZBga7Z7uUBfmgkC/+Bfxay2G","served":"sha384-Wehj/justC4COOBxugo4FuFY5V5cubirN9NxQrv+ZBga7Z7uUBfmgkC/+Bfxay2G"},"vendors~locale-pt-json.5ef29bee.js":{"source":"sha384-ORJeVj6sSQ03r0dR5PMDXbO8x89SL7lHnjIykeBzryS+LNeS/bCXFUTz+hO3GuR7","served":"sha384-ORJeVj6sSQ03r0dR5PMDXbO8x89SL7lHnjIykeBzryS+LNeS/bCXFUTz+hO3GuR7"},"vendors~locale-ro-json-modern.3a50d3a3.js":{"source":"sha384-ESAGSf7DPm78EZsfLMltIS+C7GP+32tZDaqc+cHUrWpvq+y7M3qtRwnpewJ5iGr8","served":"sha384-ESAGSf7DPm78EZsfLMltIS+C7GP+32tZDaqc+cHUrWpvq+y7M3qtRwnpewJ5iGr8"},"vendors~locale-ro-json.3a50d3a3.js":{"source":"sha384-H15cuAA9zldlYEeZsNn6kH0KyVNMr9stP3d8Ar7yTwPjtotwVwk3/aC6LlSu+uP1","served":"sha384-H15cuAA9zldlYEeZsNn6kH0KyVNMr9stP3d8Ar7yTwPjtotwVwk3/aC6LlSu+uP1"},"vendors~locale-ru-json-modern.b1454c59.js":{"source":"sha384-T62gyqSqSV07Q6hNrYdmmMIaMG2LAvORKq577Aki5I6lOpkuQuGDNln8Tqo6agCB","served":"sha384-T62gyqSqSV07Q6hNrYdmmMIaMG2LAvORKq577Aki5I6lOpkuQuGDNln8Tqo6agCB"},"vendors~locale-ru-json.b1454c59.js":{"source":"sha384-0ddj2Op8y9aw/atugvUI1IYoK3whUsyraU8a9d14vmMWyemcNlP5bAGoV2Vy05mJ","served":"sha384-0ddj2Op8y9aw/atugvUI1IYoK3whUsyraU8a9d14vmMWyemcNlP5bAGoV2Vy05mJ"},"vendors~locale-si-json-modern.64cc6e3e.js":{"source":"sha384-lqm30JP2ANd57ZP161muBx1dr21c7Aqx+UU3XFvADq8Vnh9sDMVTVh6SwaNvGB3O","served":"sha384-lqm30JP2ANd57ZP161muBx1dr21c7Aqx+UU3XFvADq8Vnh9sDMVTVh6SwaNvGB3O"},"vendors~locale-si-json.64cc6e3e.js":{"source":"sha384-if1ZqOOwwb6iytDuVmLWVlg0TyVaF0AgVNKo9QcETAwDgNtiL5TP3vciTAIh58tE","served":"sha384-if1ZqOOwwb6iytDuVmLWVlg0TyVaF0AgVNKo9QcETAwDgNtiL5TP3vciTAIh58tE"},"vendors~locale-sk-json-modern.dbed7d52.js":{"source":"sha384-rQRpne3jFVhPTKT7sBc4+3KYm51xdWPpu8Pw4gpzHGUHzqwY3IYf/xijuPXQfhzo","served":"sha384-rQRpne3jFVhPTKT7sBc4+3KYm51xdWPpu8Pw4gpzHGUHzqwY3IYf/xijuPXQfhzo"},"vendors~locale-sk-json.dbed7d52.js":{"source":"sha384-W8tBhcvOJ/bUCuj1l+E2Lv8vwW/a4QrJg/GUQ7W+kzkD2E0+aDgrak0Zd7LgIsB1","served":"sha384-W8tBhcvOJ/bUCuj1l+E2Lv8vwW/a4QrJg/GUQ7W+kzkD2E0+aDgrak0Zd7LgIsB1"},"vendors~locale-sl-json-modern.0892be52.js":{"source":"sha384-ICvvzWFwr1/LsHcBhhEpJhsdtydqI/zhi+ltHRl+D7oxOSFOf9y2R60kSuXPIq2E","served":"sha384-ICvvzWFwr1/LsHcBhhEpJhsdtydqI/zhi+ltHRl+D7oxOSFOf9y2R60kSuXPIq2E"},"vendors~locale-sl-json.0892be52.js":{"source":"sha384-YeMclnLJim1vLrHAOIIA1nXTW+1SN1JvhBDfiu6CypTmrwvznL/x2uzeYlhbNOeX","served":"sha384-YeMclnLJim1vLrHAOIIA1nXTW+1SN1JvhBDfiu6CypTmrwvznL/x2uzeYlhbNOeX"},"vendors~locale-sr-json-modern.dfa0244a.js":{"source":"sha384-uIexBKOK0Lll3soSo7Et5H8qxRo+psxJRlCa+ZIAsklsJir5luBPo+qp70Fghokk","served":"sha384-uIexBKOK0Lll3soSo7Et5H8qxRo+psxJRlCa+ZIAsklsJir5luBPo+qp70Fghokk"},"vendors~locale-sr-json.dfa0244a.js":{"source":"sha384-aLIGPznJEs78ieXsYfBtseiEcHsliLa4zkwAHR0W3gYKpIhsFYNhLEg/LhRhr+vw","served":"sha384-aLIGPznJEs78ieXsYfBtseiEcHsliLa4zkwAHR0W3gYKpIhsFYNhLEg/LhRhr+vw"},"vendors~locale-sv-json-modern.bee0f9c7.js":{"source":"sha384-sjo/QCdcWOr/UW6r29yxNgeAsKXHqswY+5OVKzkvqamSI6cwovRMiHVKQgB/MfDG","served":"sha384-sjo/QCdcWOr/UW6r29yxNgeAsKXHqswY+5OVKzkvqamSI6cwovRMiHVKQgB/MfDG"},"vendors~locale-sv-json.bee0f9c7.js":{"source":"sha384-KG85Zno0eUYK4rmxF+sIrg2f8fZqEh+lWaYQd+tiesjIONCYKnQcqklbIKuMqOEx","served":"sha384-KG85Zno0eUYK4rmxF+sIrg2f8fZqEh+lWaYQd+tiesjIONCYKnQcqklbIKuMqOEx"},"vendors~locale-sw-json-modern.da451ded.js":{"source":"sha384-1J6AJh10pfy6e+4FQ3ek4F3BHGrFtGx4iCk25fmkAGULCZHWzBK6L12rXcdZbkLT","served":"sha384-1J6AJh10pfy6e+4FQ3ek4F3BHGrFtGx4iCk25fmkAGULCZHWzBK6L12rXcdZbkLT"},"vendors~locale-sw-json.da451ded.js":{"source":"sha384-Y6kAwTgJ1nthju4e5p5hOamSnBk0kptX9jAyaCQ2f3Mr3kfmBjGp5r6ZVeQ1Ee4T","served":"sha384-Y6kAwTgJ1nthju4e5p5hOamSnBk0kptX9jAyaCQ2f3Mr3kfmBjGp5r6ZVeQ1Ee4T"},"vendors~locale-ta-json-modern.c479f8c6.js":{"source":"sha384-WGP4GGmoGfdVQOh09Q/xYiDsyMe7HQ6W4hoxXgGEiqpwVFO8JH4D1AnAYUAyEQ7t","served":"sha384-WGP4GGmoGfdVQOh09Q/xYiDsyMe7HQ6W4hoxXgGEiqpwVFO8JH4D1AnAYUAyEQ7t"},"vendors~locale-ta-json.c479f8c6.js":{"source":"sha384-QYinleJZSKds4Q9Txf/sqfz/1Qqw5cBBpqGb4++AVkiNZ73gjgH6VoC//MDvmbI+","served":"sha384-QYinleJZSKds4Q9Txf/sqfz/1Qqw5cBBpqGb4++AVkiNZ73gjgH6VoC//MDvmbI+"},"vendors~locale-th-json-modern.f7c3369f.js":{"source":"sha384-iQds/5pldWF5uXSdJRxvxBHwRfo8pGnZNKqkQkGIDKanX53Ztbk/pUyZ4Aouuoj3","served":"sha384-iQds/5pldWF5uXSdJRxvxBHwRfo8pGnZNKqkQkGIDKanX53Ztbk/pUyZ4Aouuoj3"},"vendors~locale-th-json.f7c3369f.js":{"source":"sha384-xbREK/Fb1DSvrfYMmLQ64uOR7xZZ2syEsF/fvIQPz+4tzedbB37QyNdnmkF9mXce","served":"sha384-xbREK/Fb1DSvrfYMmLQ64uOR7xZZ2syEsF/fvIQPz+4tzedbB37QyNdnmkF9mXce"},"vendors~locale-tl-json-modern.ec4f540e.js":{"source":"sha384-+cN179kcgXH6Yw8rDRtcItD0q04mrBAw5sJcys8Iny9VwnPg0a46tn0CFFtixV5d","served":"sha384-+cN179kcgXH6Yw8rDRtcItD0q04mrBAw5sJcys8Iny9VwnPg0a46tn0CFFtixV5d"},"vendors~locale-tl-json.ec4f540e.js":{"source":"sha384-wCcQcS6h1mKZ/FgU1nWxGAV3Iak7rvSNGSmAcvgLWh20ppFf7OAQpxXjUIUbub1Y","served":"sha384-wCcQcS6h1mKZ/FgU1nWxGAV3Iak7rvSNGSmAcvgLWh20ppFf7OAQpxXjUIUbub1Y"},"vendors~locale-tr-json-modern.cffaae7e.js":{"source":"sha384-SHkGSejdiQI2dIwG29oYjxoWNBMIMW7PFy/h7Y60qtfHfdLzqwhyR4FVaFevu/U4","served":"sha384-SHkGSejdiQI2dIwG29oYjxoWNBMIMW7PFy/h7Y60qtfHfdLzqwhyR4FVaFevu/U4"},"vendors~locale-tr-json.cffaae7e.js":{"source":"sha384-obMEeXgxEgH4H+ImZGFFW4xLQhzzYg7CkJXOmTQebYyBkNYvIgtJGpIGNlmcSyyf","served":"sha384-obMEeXgxEgH4H+ImZGFFW4xLQhzzYg7CkJXOmTQebYyBkNYvIgtJGpIGNlmcSyyf"},"vendors~locale-uk-json-modern.50191355.js":{"source":"sha384-D4PriGvR264IJheb/idEzwxOfUtbvnFhBHdBGw8UCXwZT8JuMRLas1hLr4lBnJ3X","served":"sha384-D4PriGvR264IJheb/idEzwxOfUtbvnFhBHdBGw8UCXwZT8JuMRLas1hLr4lBnJ3X"},"vendors~locale-uk-json.50191355.js":{"source":"sha384-q1PVtH2kFKDoii+h0GmRs9hI/ugNFELCM2CicfcrGEl+masRHFmydlu9d/w/90+1","served":"sha384-q1PVtH2kFKDoii+h0GmRs9hI/ugNFELCM2CicfcrGEl+masRHFmydlu9d/w/90+1"},"vendors~locale-ur-json-modern.6a162919.js":{"source":"sha384-sBLntDL/TcYiUcoS7UlBVBBZNa+A0fRSo6h4Xc0X06U1kln0Y8l9hLob67id24i4","served":"sha384-sBLntDL/TcYiUcoS7UlBVBBZNa+A0fRSo6h4Xc0X06U1kln0Y8l9hLob67id24i4"},"vendors~locale-ur-json.6a162919.js":{"source":"sha384-QAQg27VofL7ulUgteq4bwvs3Zz3NcLZLYLEqzKYnMWGmpKpNezQJuV6WLB7eDvti","served":"sha384-QAQg27VofL7ulUgteq4bwvs3Zz3NcLZLYLEqzKYnMWGmpKpNezQJuV6WLB7eDvti"},"vendors~locale-uz-json-modern.9cf99285.js":{"source":"sha384-b+0MTtOljqr9OivGjN1vFBwPhyXSWDHl+D6MxInhLiNQ3jbOCIJj3HfsIo5bj9qy","served":"sha384-b+0MTtOljqr9OivGjN1vFBwPhyXSWDHl+D6MxInhLiNQ3jbOCIJj3HfsIo5bj9qy"},"vendors~locale-uz-json.9cf99285.js":{"source":"sha384-AYyrr5097XvM4IrBSEPJ3MNxpDkW8ztroc7RgBZKkuM+aLVGN3zKSc0tudG1Sh53","served":"sha384-AYyrr5097XvM4IrBSEPJ3MNxpDkW8ztroc7RgBZKkuM+aLVGN3zKSc0tudG1Sh53"},"vendors~locale-vi-json-modern.4cf8f555.js":{"source":"sha384-ZkiU8111BR+ODCkEQhMF2IDZhnth0CaEkgWjH/JTtJoj6W3cm4VLbRPkSx0DH2JT","served":"sha384-ZkiU8111BR+ODCkEQhMF2IDZhnth0CaEkgWjH/JTtJoj6W3cm4VLbRPkSx0DH2JT"},"vendors~locale-vi-json.4cf8f555.js":{"source":"sha384-RWX9qDoupMO7IFVsgk3ZAdnwawX0h6fT/E8ch7gqJOQeI+HPlfQYA+StyhlwIiwL","served":"sha384-RWX9qDoupMO7IFVsgk3ZAdnwawX0h6fT/E8ch7gqJOQeI+HPlfQYA+StyhlwIiwL"},"vendors~locale-zh-CN-json-modern.ef392358.js":{"source":"sha384-XoXj8JTZ2Fy22ndA1Qy4qVjcwIierrGLp44KiMvTn/bzEG6gU5OLbsU1Xt9GUqje","served":"sha384-XoXj8JTZ2Fy22ndA1Qy4qVjcwIierrGLp44KiMvTn/bzEG6gU5OLbsU1Xt9GUqje"},"vendors~locale-zh-CN-json.ef392358.js":{"source":"sha384-Pg1JY2YbDlsFIU6Hqv8zufWqJl1hkEzZ6TcetGKQ6t+Ic+Mrs+c028aWCiE1owe8","served":"sha384-Pg1JY2YbDlsFIU6Hqv8zufWqJl1hkEzZ6TcetGKQ6t+Ic+Mrs+c028aWCiE1owe8"},"vendors~locale-zh-TW-json-modern.0a98f1c4.js":{"source":"sha384-PaWgydVH6bh5l5iNqsU8gOp0NWMygL7mNfSuCznd4jve/ylhCwVc0JJEzRMYgE3r","served":"sha384-PaWgydVH6bh5l5iNqsU8gOp0NWMygL7mNfSuCznd4jve/ylhCwVc0JJEzRMYgE3r"},"vendors~locale-zh-TW-json.0a98f1c4.js":{"source":"sha384-HiOfZHl4Z1Smqexag+OXgZAswMTjaRvSMrgLv3IuWo6scSTxCWO5bxj7vusuYav2","served":"sha384-HiOfZHl4Z1Smqexag+OXgZAswMTjaRvSMrgLv3IuWo6scSTxCWO5bxj7vusuYav2"},"vendors~resize-observer-polyfill-modern.3ef813f2.js":{"source":"sha384-JqcJYLN93zZd/7IDVLCIwxANdnYEoJEzuqbJ3Jyg/haC5JJ4swH5xwtcbLB4qaJf","served":"sha384-JqcJYLN93zZd/7IDVLCIwxANdnYEoJEzuqbJ3Jyg/haC5JJ4swH5xwtcbLB4qaJf"},"vendors~resize-observer-polyfill.0e935ecc.js":{"source":"sha384-31pjt+C66J08bdbOIAHLBvy1db+Zaq1N76AJT30w7bVAUK0oBSjKLLhjfyr++nnp","served":"sha384-31pjt+C66J08bdbOIAHLBvy1db+Zaq1N76AJT30w7bVAUK0oBSjKLLhjfyr++nnp"},"vendors~sentry~app-modern.26ef476b.js":{"source":"sha384-GBsIxnstunOCvM03prIQYna3NzjjzgLwUjTzC0iHRVRMfNJIjxwy2zXuHAVhYxPX","served":"sha384-GBsIxnstunOCvM03prIQYna3NzjjzgLwUjTzC0iHRVRMfNJIjxwy2zXuHAVhYxPX"},"vendors~sentry~app.73cee001.js":{"source":"sha384-7PlPcSa4Niar6qoIuDhlvgu1+Jx6MKs4+ZV117ZTsEYQGMIwPy2CRXQGruRmBEag","served":"sha384-7PlPcSa4Niar6qoIuDhlvgu1+Jx6MKs4+ZV117ZTsEYQGMIwPy2CRXQGruRmBEag"},"vendors~session-recorder-modern.69f59f6d.js":{"source":"sha384-bTLQa2RVvNq6094Wcv1e6Jjyon01qy6rtcDJI7qNRUOiciwNxv11T2s+lze3+pjv","served":"sha384-bTLQa2RVvNq6094Wcv1e6Jjyon01qy6rtcDJI7qNRUOiciwNxv11T2s+lze3+pjv"},"vendors~session-recorder.5594f5aa.js":{"source":"sha384-9tWnGzbHb8vkoEfjrTvgIDvz4O8ymvJIyXJgH+X+ReuFZsa2ZSJYfgGMepAiRLgp","served":"sha384-9tWnGzbHb8vkoEfjrTvgIDvz4O8ymvJIyXJgH+X+ReuFZsa2ZSJYfgGMepAiRLgp"},"worklets/audio-processor.worklet.8cea15d243cc22658c0f.js":{"source":"sha384-dGc4ucIaeTTOE+fD27G5VZC7cYLtKksFJRT1tWzWEqyy5XzsEUpu9RAPtt5krt0m","served":"sha384-dGc4ucIaeTTOE+fD27G5VZC7cYLtKksFJRT1tWzWEqyy5XzsEUpu9RAPtt5krt0m"},"worklets/stream-processor.worklet.9bc2c76881044eac8cb5.js":{"source":"sha384-Rp8d+6JYVhLjQ5oUHUAipDw7dsBHZgkJlJLQ7Hhfan/Z02eEud96zO+ilAJ/H9Mq","served":"sha384-Rp8d+6JYVhLjQ5oUHUAipDw7dsBHZgkJlJLQ7Hhfan/Z02eEud96zO+ilAJ/H9Mq"}}}');
}, 259138, (e) => {
  "use strict";
  let t, r, s;
  var n, i, a = e.i(391398);
  e.i(810321), e.i(186860);
  var o = e.i(653861), l = e.i(203828), c = e.i(191788), d = e.i(738070), u = e.i(958678), h = e.i(422276), p = e.i(85583), f = e.i(275885), g = c, m = e.i(367792);
  e.i(185340);
  var v = e.i(957481), x = e.i(78387), j = e.i(84978);
  class b extends g.Component {
    constructor(e10) {
      super(e10), this.state = { hasError: false, errMessage: "", shouldMountChildren: true }, this.handleError = this.handleError.bind(this), this.handleUnhandledRejection = this.handleUnhandledRejection.bind(this);
    }
    static defaultProps = { unhandledRejectionFilter: (e10) => {
      var t10;
      let r10;
      return t10 = e10.reason?.message || "", r10 = ["malformed", "encoded", "illegal"], !!(t10.includes("URIError") && t10.split(" ").some((e11) => r10.includes(e11))) || e10.reason instanceof v.f && false === document.hidden || e10.reason instanceof v.N;
    } };
    componentDidMount() {
      window.addEventListener("error", this.handleError), window.addEventListener("unhandledrejection", this.handleUnhandledRejection);
    }
    componentWillUnmount() {
      window.removeEventListener("error", this.handleError), window.removeEventListener("unhandledrejection", this.handleUnhandledRejection);
    }
    componentDidCatch(e10, t10) {
      if ("dev" === m.S.APPLICATION_ENVIRONMENT) throw e10;
      f.y(e10, { extra: { info: t10?.componentStack } }), p.f.logger.error("[ErrorBoundary]", { event: x.m.ERROR_BOUNDARY_ERROR, errorInfo: { message: e10.message, stack: e10.stack, name: e10.name, componentStack: t10?.componentStack } }, e10);
    }
    static getDerivedStateFromError(e10) {
      return { hasError: true, errMessage: e10.message, shouldMountChildren: false };
    }
    handleError(e10) {
      if ("dev" === m.S.APPLICATION_ENVIRONMENT) throw Error(`[ErrorBoundary]: ${e10.message}`);
    }
    handleUnhandledRejection(e10) {
      if (this.props.unhandledRejectionFilter(e10)) {
        let t10 = e10.reason?.message || "";
        this.setState({ hasError: true, errMessage: t10 });
      }
    }
    render() {
      return (0, a.jsxs)(a.Fragment, { children: [this.state.hasError && (0, a.jsx)(j.f, { errMessage: "" === this.state.errMessage ? void 0 : this.state.errMessage, showDisclosure: true }), this.state.shouldMountChildren && this.props.children] });
    }
  }
  var y = e.i(269515), w = e.i(683989), O = e.i(274634), k = e.i(757632);
  e.i(828525);
  var E = e.i(180962), S = e.i(440234), C = e.i(816350), P = e.i(200456), A = e.i(606966);
  let I = ({ children: e10, transparentBackground: t10 = false }) => {
    let r10 = (0, C.d)(), s10 = P.f[r10], n10 = s10?.rtl === true ? "rtl" : "ltr", i10 = (0, c.useMemo)(() => (0, k.Z)(E.K, { direction: n10, styles: { global: { ...S.M, ".ProseMirror": { outline: "0 none" }, ...t10 && { body: { background: "transparent" } } } } }), [n10, t10]);
    return (0, c.useEffect)(() => {
      var e11;
      (e11 = window).globalToast || (e11.globalToast = (0, A.f)({ theme: i10 }));
    }, []), (0, a.jsxs)(O.f, { toastOptions: E.q, theme: i10, resetCSS: false, children: [(0, a.jsx)(S.N, {}), e10] });
  };
  var R = e.i(4094), D = e.i(606004), T = e.i(652923), M = e.i(842368), N = e.i(256266), z = e.i(820555), U = e.i(443557);
  e.i(615835);
  var L = e.i(25747), _ = e.i(275316), F = e.i(102574), W = e.i(604408), B = Object.defineProperty, G = Object.defineProperties, H = Object.getOwnPropertyDescriptors, q = Object.getOwnPropertySymbols, V = Object.prototype.hasOwnProperty, X = Object.prototype.propertyIsEnumerable, J = (e10, t10, r10) => t10 in e10 ? B(e10, t10, { enumerable: true, configurable: true, writable: true, value: r10 }) : e10[t10] = r10, Y = (e10, t10) => {
    for (var r10 in t10 || (t10 = {})) V.call(t10, r10) && J(e10, r10, t10[r10]);
    if (q) for (var r10 of q(t10)) X.call(t10, r10) && J(e10, r10, t10[r10]);
    return e10;
  }, K = (e10, t10) => {
    var r10 = {};
    for (var s10 in e10) V.call(e10, s10) && 0 > t10.indexOf(s10) && (r10[s10] = e10[s10]);
    if (null != e10 && q) for (var s10 of q(e10)) 0 > t10.indexOf(s10) && X.call(e10, s10) && (r10[s10] = e10[s10]);
    return r10;
  };
  function Q(e10) {
    return e10.indexOf("~") ? e10.replace(/~1/g, "/").replace(/~0/g, "~") : e10;
  }
  var Z = class {
    constructor(e10, t10 = false) {
      if (t10) this.y = [e10], this.isValid = "" !== e10, this.redactionName = e10.startsWith("/") ? `/${e10.replace(/~/g, "~0").replace(/\//g, "~1")}` : e10;
      else {
        if (this.redactionName = e10, "" === e10 || "/" === e10 || e10.match(/\/\/|(^\/.*~[^0|^1])|~$/)) {
          this.isValid = false, this.y = [];
          return;
        }
        e10.startsWith("/") ? 0 > e10.indexOf("/", 1) ? this.y = [Q(e10.slice(1))] : this.y = (e10.startsWith("/") ? e10.substring(1) : e10).split("/").map((e11) => Q(e11)) : this.y = [e10], "_meta" === this.y[0] ? this.isValid = false : this.isValid = true;
      }
    }
    get(e10) {
      let { y: t10, isValid: r10 } = this;
      if (!r10) return;
      let s10 = e10;
      for (let e11 = 0; e11 < t10.length; e11 += 1) {
        let r11 = t10[e11];
        if (!(null != s10 && Object.prototype.hasOwnProperty.call(s10, r11)) || "object" != typeof s10 || Array.isArray(s10)) return;
        s10 = s10[r11];
      }
      return s10;
    }
    getComponent(e10) {
      return this.y[e10];
    }
    get depth() {
      return this.y.length;
    }
    get isKind() {
      return 1 === this.y.length && "kind" === this.y[0];
    }
    compare(e10) {
      return this.depth === e10.depth && this.y.every((t10, r10) => t10 === e10.getComponent(r10));
    }
    get components() {
      return [...this.y];
    }
  };
  Z.InvalidReference = new Z("");
  var $ = class {
    is(e10) {
      if (Array.isArray(e10)) return false;
      let t10 = typeof e10;
      return "function" === t10 || "object" === t10;
    }
    getType() {
      return "factory method or object";
    }
  }, ee = class {
    constructor(e10, t10) {
      this.mt = e10, this.typeOf = typeof t10;
    }
    is(e10) {
      return !Array.isArray(e10) && typeof e10 === this.typeOf;
    }
    getType() {
      return this.mt;
    }
  }, et = class {
    constructor(e10, t10) {
      this.mt = e10, this.typeOf = typeof t10;
    }
    is(e10) {
      return !!Array.isArray(e10) && (!(e10.length > 0) || e10.every((e11) => typeof e11 === this.typeOf));
    }
    getType() {
      return this.mt;
    }
  }, er = class extends ee {
    constructor(e10) {
      super(`number with minimum value of ${e10}`, 0), this.min = e10;
    }
    is(e10) {
      return typeof e10 === this.typeOf && e10 >= this.min;
    }
  }, es = class extends ee {
    constructor(e10) {
      super(`string matching ${e10}`, ""), this.expression = e10;
    }
    is(e10) {
      return "string" == typeof e10 && !!e10.match(this.expression);
    }
  }, en = /^\d\d\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d\d*)?(Z|[-+]\d\d(:\d\d)?)/, ei = class {
    is(e10) {
      return "number" == typeof e10 || "string" == typeof e10 && en.test(e10);
    }
    getType() {
      return "date";
    }
  }, ea = class extends es {
    constructor() {
      super(/^(\w|\.|-)+$/);
    }
    is(e10) {
      return super.is(e10) && "kind" !== e10;
    }
  }, eo = class {
    constructor(e10) {
      this.Zt = e10;
    }
    is(e10) {
      return "string" == typeof e10 && this.Zt.includes(e10);
    }
    getType() {
      return this.Zt.join(" | ");
    }
  };
  function el(e10) {
    return null == e10;
  }
  var ec = class {
    static createTypeArray(e10, t10) {
      return new et(e10, t10);
    }
    static numberWithMin(e10) {
      return new er(e10);
    }
    static stringMatchingRegex(e10) {
      return new es(e10);
    }
    static oneOf(...e10) {
      return new eo(e10);
    }
  };
  function ed(e10) {
    return "kind" in e10 && ec.String.is(e10.kind) && "multi" !== e10.kind;
  }
  function eu(e10) {
    return "kind" in e10 && ec.String.is(e10.kind) && "multi" === e10.kind;
  }
  function eh(e10) {
    return !("kind" in e10) || null === e10.kind || void 0 === e10.kind;
  }
  function ep(e10, t10 = []) {
    if (null === e10 || "object" != typeof e10) return JSON.stringify(e10);
    if (t10.includes(e10)) throw Error("Cycle detected");
    return Array.isArray(e10) ? `[${e10.map((r10) => ep(r10, [...t10, e10])).map((e11) => void 0 === e11 ? "null" : e11).join(",")}]` : `{${Object.keys(e10).sort().map((r10) => {
      let s10 = ep(e10[r10], [...t10, e10]);
      if (void 0 !== s10) return `${JSON.stringify(r10)}:${s10}`;
    }).filter((e11) => void 0 !== e11).join(",")}}`;
  }
  ec.String = new ee("string", ""), ec.Number = new ee("number", 0), ec.ObjectOrFactory = new $(), ec.Object = new ee("object", {}), ec.StringArray = new et("string[]", ""), ec.Boolean = new ee("boolean", true), ec.Function = new class {
    is(e10) {
      return "function" == typeof e10;
    }
    getType() {
      return "function";
    }
  }(), ec.Date = new ei(), ec.Kind = new ea(), ec.NullableBoolean = new class {
    is(e10) {
      return "boolean" == typeof e10 || null == e10;
    }
    getType() {
      return "boolean | undefined | null";
    }
  }();
  var ef = "user";
  function eg(e10) {
    return e10.includes("%") || e10.includes(":") ? e10.replace(/%/g, "%25").replace(/:/g, "%3A") : e10;
  }
  function em(e10) {
    return ec.Kind.is(e10);
  }
  function ev(e10) {
    return ec.String.is(e10) && "" !== e10;
  }
  function ex(e10, t10 = false) {
    return e10 ? e10.map((e11) => new Z(e11, t10)) : [];
  }
  var ej = class e10 {
    constructor(e11, t10, r10) {
      this.P = false, this.Q = false, this.Xt = false, this.M = {}, this.kind = t10, this.valid = e11, this.message = r10;
    }
    static D(t10, r10) {
      return new e10(false, t10, r10);
    }
    static Re(e11, t10) {
      if (!(!t10 || !e11.isValid)) return 1 === e11.depth && "anonymous" === e11.getComponent(0) ? !!(null != t10 && t10.anonymous) : e11.get(t10);
    }
    Qt(e11) {
      return this.P ? this.M[e11] : this.kind === e11 ? this.v : void 0;
    }
    static Ne(t10) {
      let r10 = Object.keys(t10).filter((e11) => "kind" !== e11), s10 = r10.every(em);
      if (!r10.length) return e10.D("multi", "A multi-kind context must contain at least one kind");
      if (!s10) return e10.D("multi", "Context contains invalid kinds");
      let n10 = {}, i10 = true, a10 = r10.reduce((e11, r11) => {
        var s11;
        let a11 = t10[r11];
        return a11 && ec.Object.is(a11) ? (e11[r11] = a11, n10[r11] = ex(null == (s11 = a11._meta) ? void 0 : s11.privateAttributes)) : i10 = false, e11;
      }, {});
      if (!i10) return e10.D("multi", "Context contained contexts that were not objects");
      if (!Object.values(a10).every((e11) => ev(e11.key))) return e10.D("multi", "Context contained invalid keys");
      if (1 === r10.length) {
        let t11 = r10[0], s11 = new e10(true, t11);
        return s11.v = G(Y({}, a10[t11]), H({ kind: t11 })), s11.tt = n10, s11.Q = "user" === t11, s11;
      }
      let o10 = new e10(true, t10.kind);
      return o10.M = a10, o10.tt = n10, o10.P = true, o10;
    }
    static Ue(t10) {
      var r10;
      let { key: s10, kind: n10 } = t10, i10 = em(n10), a10 = ev(s10);
      if (!i10) return e10.D(null != n10 ? n10 : "unknown", "The kind was not valid for the context");
      if (!a10) return e10.D(n10, "The key for the context was not valid");
      let o10 = ex(null == (r10 = t10._meta) ? void 0 : r10.privateAttributes), l10 = new e10(true, n10);
      return l10.Q = "user" === n10, l10.v = t10, l10.tt = { [n10]: o10 }, l10;
    }
    static ze(t10) {
      if (void 0 === t10.key || null === t10.key) return e10.D("user", "The key for the context was not valid");
      let r10 = new e10(true, "user");
      return r10.Q = true, r10.Xt = true, r10.v = (function(e11) {
        let t11 = G(Y({}, e11.custom || []), H({ kind: "user", key: String(e11.key) }));
        if (null != e11.anonymous) {
          let r11 = !!e11.anonymous;
          delete t11.anonymous, t11.anonymous = r11;
        }
        return null !== e11.name && void 0 !== e11.name && (t11.name = e11.name), null !== e11.ip && void 0 !== e11.ip && (t11.ip = e11.ip), null !== e11.firstName && void 0 !== e11.firstName && (t11.firstName = e11.firstName), null !== e11.lastName && void 0 !== e11.lastName && (t11.lastName = e11.lastName), null !== e11.email && void 0 !== e11.email && (t11.email = e11.email), null !== e11.avatar && void 0 !== e11.avatar && (t11.avatar = e11.avatar), null !== e11.country && void 0 !== e11.country && (t11.country = e11.country), null !== e11.privateAttributeNames && void 0 !== e11.privateAttributeNames && (t11._meta = { privateAttributes: e11.privateAttributeNames }), t11;
      })(t10), r10.tt = { user: ex(t10.privateAttributeNames, true) }, r10;
    }
    static fromLDContext(t10) {
      return t10 ? ed(t10) ? e10.Ue(t10) : eu(t10) ? e10.Ne(t10) : eh(t10) ? e10.ze(t10) : e10.D("unknown", "Context was not of a valid kind") : e10.D("unknown", "No context specified. Returning default value");
    }
    static toLDContext(e11) {
      if (!e11.valid) return;
      let t10 = e11.getContexts();
      if (!e11.P) return t10[0][1];
      let r10 = { kind: "multi" };
      return t10.forEach((e12) => {
        let t11 = e12[0], s10 = e12[1];
        r10[t11] = s10;
      }), r10;
    }
    valueForKind(t10, r10 = ef) {
      return t10.isKind ? this.kinds : e10.Re(t10, this.Qt(r10));
    }
    key(e11 = ef) {
      var t10;
      return null == (t10 = this.Qt(e11)) ? void 0 : t10.key;
    }
    get isMultiKind() {
      return this.P;
    }
    get canonicalKey() {
      return this.Q ? this.v.key : this.P ? Object.keys(this.M).sort().map((e11) => `${e11}:${eg(this.M[e11].key)}`).join(":") : `${this.kind}:${eg(this.v.key)}`;
    }
    get kinds() {
      return this.P ? Object.keys(this.M) : [this.kind];
    }
    get kindsAndKeys() {
      return this.P ? Object.entries(this.M).reduce((e11, [t10, r10]) => (e11[t10] = r10.key, e11), {}) : { [this.kind]: this.v.key };
    }
    privateAttributes(e11) {
      var t10;
      return (null == (t10 = this.tt) ? void 0 : t10[e11]) || [];
    }
    getContexts() {
      return this.P ? Object.entries(this.M) : [[this.kind, this.v]];
    }
    get legacy() {
      return this.Xt;
    }
    canonicalUnfilteredJson() {
      if (this.valid) {
        if (this.yt) return this.yt;
        try {
          this.yt = ep(e10.toLDContext(this));
        } catch (e11) {
        }
        return this.yt;
      }
    }
  };
  ej.UserKind = ef;
  var eb = ["key", "kind", "_meta", "anonymous"].map((e10) => new Z(e10, true)), ey = ["name", "ip", "firstName", "lastName", "email", "avatar", "country"], ew = class {
    constructor(e10, t10) {
      this.je = e10, this._e = t10;
    }
    filter(e10, t10 = false) {
      let r10 = e10.getContexts();
      if (1 === r10.length) return this.te(e10, r10[0][1], r10[0][0], t10);
      let s10 = { kind: "multi" };
      return r10.forEach(([r11, n10]) => {
        s10[r11] = this.te(e10, n10, r11, t10);
      }), s10;
    }
    Ve(e10, t10, r10, s10) {
      return (s10 ? Object.keys(t10).map((e11) => new Z(e11, true)) : [...this._e, ...e10.privateAttributes(r10)]).filter((e11) => !eb.some((t11) => t11.compare(e11)));
    }
    te(e10, t10, r10, s10) {
      let n10 = this.je || s10 && true === t10.anonymous, { cloned: i10, excluded: a10 } = (function(e11, t11) {
        let r11 = [], s11 = {}, n11 = [];
        for (r11.push(...Object.keys(e11).map((t12) => ({ key: t12, ptr: [t12], source: e11, parent: s11, visited: [e11] }))); r11.length; ) {
          let e12 = r11.pop(), s12 = t11.find((t12) => (function(e13, t13) {
            return e13.depth === t13.length && t13.every((t14, r12) => t14 === e13.getComponent(r12));
          })(t12, e12.ptr));
          if (s12) n11.push(s12.redactionName);
          else {
            let t12 = e12.source[e12.key];
            null === t12 ? e12.parent[e12.key] = t12 : Array.isArray(t12) ? e12.parent[e12.key] = [...t12] : "object" == typeof t12 ? e12.visited.includes(t12) || (e12.parent[e12.key] = {}, r11.push(...Object.keys(t12).map((r12) => ({ key: r12, ptr: [...e12.ptr, r12], source: t12, parent: e12.parent[e12.key], visited: [...e12.visited, t12] })))) : e12.parent[e12.key] = t12;
          }
        }
        return { cloned: s11, excluded: n11.sort() };
      })(t10, this.Ve(e10, t10, r10, n10));
      return e10.legacy && ey.forEach((e11) => {
        e11 in i10 && (i10[e11] = String(i10[e11]));
      }), a10.length && (i10._meta || (i10._meta = {}), i10._meta.redactedAttributes = a10), i10._meta && (delete i10._meta.privateAttributes, 0 === Object.keys(i10._meta).length && delete i10._meta), i10;
    }
  }, eO = class {
    constructor(e10, t10, r10 = Math.random) {
      this.Be = t10, this.He = r10, this.gt = 0, this.ee = Math.max(1, e10), this.qe = Math.ceil(Math.log2(3e4 / this.ee));
    }
    x() {
      let e10 = Math.min(this.gt, this.qe);
      return Math.min(this.ee * 2 ** e10, 3e4);
    }
    Ge(e10) {
      return e10 - Math.trunc(0.5 * this.He() * e10);
    }
    success(e10 = Date.now()) {
      this.vt = e10;
    }
    fail(e10 = Date.now()) {
      void 0 !== this.vt && e10 - this.vt > this.Be && (this.gt = 0), this.vt = void 0;
      let t10 = this.Ge(this.x());
      return this.gt += 1, t10;
    }
  };
  (e0 = e6 || (e6 = {}))[e0.Valid = 0] = "Valid", e0[e0.Initializing = 1] = "Initializing", e0[e0.Interrupted = 2] = "Interrupted", e0[e0.Closed = 3] = "Closed";
  var ek = class extends Error {
    constructor(e10, t10, r10, s10 = true) {
      super(t10), this.kind = e10, this.status = r10, this.name = "LaunchDarklyPollingError", this.recoverable = s10;
    }
  }, eE = class extends Error {
    constructor(e10, t10, r10, s10 = true) {
      super(t10), this.kind = e10, this.code = r10, this.name = "LaunchDarklyStreamingError", this.recoverable = s10;
    }
  };
  function eS(e10) {
    if ("string" == typeof e10) return e10;
    if (void 0 === e10) return "undefined";
    if (null === e10) return "null";
    if (Object.prototype.hasOwnProperty.call(e10, "toString")) try {
      return e10.toString();
    } catch (e11) {
    }
    if ("bigint" == typeof e10) return `${e10}n`;
    try {
      return JSON.stringify(e10);
    } catch (e11) {
      return e11 instanceof TypeError && e11.message.indexOf("circular") >= 0 ? "[Circular]" : "[Not Stringifiable]";
    }
  }
  (e1 = e2 || (e2 = {})).Unknown = "UNKNOWN", e1.NetworkError = "NETWORK_ERROR", e1.ErrorResponse = "ERROR_RESPONSE", e1.InvalidData = "INVALID_DATA", (e3 = e7 || (e7 = {}))[e3.Disabled = 0] = "Disabled", e3[e3.Enabled = 1] = "Enabled", (e4 = e9 || (e9 = {}))[e4.AnalyticsEvents = 0] = "AnalyticsEvents", e4[e4.DiagnosticEvent = 1] = "DiagnosticEvent", (e8 = te || (te = {}))[e8.Succeeded = 0] = "Succeeded", e8[e8.Failed = 1] = "Failed", e8[e8.FailedAndMustShutDown = 2] = "FailedAndMustShutDown";
  var eC = { s: (e10) => eS(e10), d: (e10) => "symbol" == typeof e10 ? "NaN" : "bigint" == typeof e10 ? `${e10}n` : String(Number(e10)), i: (e10) => "symbol" == typeof e10 ? "NaN" : "bigint" == typeof e10 ? `${e10}n` : String(parseInt(e10, 10)), f: (e10) => "symbol" == typeof e10 ? "NaN" : String(parseFloat(e10)), j: (e10) => eS(e10), o: (e10) => eS(e10), O: (e10) => eS(e10), c: () => "" };
  function eP(...e10) {
    var t10;
    let r10 = e10.shift();
    if (ec.String.is(r10)) {
      let s10 = "", n10 = 0;
      for (; n10 < r10.length; ) {
        let i10 = r10.charAt(n10);
        if ("%" === i10) {
          if (n10 + 1 < r10.length) {
            let i11 = r10.charAt(n10 + 1);
            if (i11 in eC && e10.length) {
              let r11 = e10.shift();
              s10 += null == (t10 = eC[i11]) ? void 0 : t10.call(eC, r11);
            } else "%" === i11 ? s10 += "%" : s10 += `%${i11}`;
            n10 += 2;
          }
        } else s10 += i10, n10 += 1;
      }
      return e10.length && (s10.length && (s10 += " "), s10 += e10.map(eS).join(" ")), s10;
    }
    return e10.map(eS).join(" ");
  }
  (e5 = tt || (tt = {}))[e5.debug = 0] = "debug", e5[e5.info = 1] = "info", e5[e5.warn = 2] = "warn", e5[e5.error = 3] = "error", e5[e5.none = 4] = "none";
  var eA = ["debug", "info", "warn", "error", "none"], eI = class e10 {
    static get() {
      return new e10({});
    }
    constructor(e11) {
      var t10, r10, s10;
      if (this.tn = null != (r10 = tt[null != (t10 = e11.level) ? t10 : "info"]) ? r10 : tt.info, this.en = null != (s10 = e11.name) ? s10 : "LaunchDarkly", this.se = e11.formatter, "object" == typeof e11.destination) this.ae = { [tt.debug]: e11.destination.debug, [tt.info]: e11.destination.info, [tt.warn]: e11.destination.warn, [tt.error]: e11.destination.error };
      else if ("function" == typeof e11.destination) {
        let { destination: t11 } = e11;
        this.ae = { [tt.debug]: t11, [tt.info]: t11, [tt.warn]: t11, [tt.error]: t11 };
      }
    }
    nn(...e11) {
      var t10;
      try {
        return this.se ? null == (t10 = this.se) ? void 0 : t10.call(this, ...e11) : eP(...e11);
      } catch (t11) {
        return eP(...e11);
      }
    }
    rn(e11, t10) {
      try {
        e11(t10);
      } catch (e12) {
        console.error(t10);
      }
    }
    S(e11, t10) {
      var r10;
      if (e11 >= this.tn) {
        let s10 = `${eA[e11]}: [${this.en}]`;
        try {
          let n10 = null == (r10 = this.ae) ? void 0 : r10[e11];
          n10 ? this.rn(n10, `${s10} ${this.nn(...t10)}`) : console.error(...t10);
        } catch (e12) {
          console.error(...t10);
        }
      }
    }
    error(...e11) {
      this.S(tt.error, e11);
    }
    warn(...e11) {
      this.S(tt.warn, e11);
    }
    info(...e11) {
      this.S(tt.info, e11);
    }
    debug(...e11) {
      this.S(tt.debug, e11);
    }
  }, eR = { error: ec.Function, warn: ec.Function, info: ec.Function, debug: ec.Function }, eD = class {
    constructor(e10, t10) {
      Object.entries(eR).forEach(([t11, r10]) => {
        if (!r10.is(e10[t11])) throw Error(`Provided logger instance must support logger.${t11}(...) method`);
      }), this.t = e10, this.sn = t10;
    }
    S(e10, t10) {
      try {
        this.t[e10](...t10);
      } catch (r10) {
        this.sn[e10](...t10);
      }
    }
    error(...e10) {
      this.S("error", e10);
    }
    warn(...e10) {
      this.S("warn", e10);
    }
    info(...e10) {
      this.S("info", e10);
    }
    debug(...e10) {
      this.S("debug", e10);
    }
  }, eT = (e10) => {
    let t10 = new eI({ level: "info", destination: console.error, formatter: eP });
    return e10 ? new eD(e10, t10) : t10;
  }, eM = class {
    static deprecated(e10, t10) {
      return `"${e10}" is deprecated, please use "${t10}"`;
    }
    static optionBelowMinimum(e10, t10, r10) {
      return `Config option "${e10}" had invalid value of ${t10}, using minimum of ${r10} instead`;
    }
    static unknownOption(e10) {
      return `Ignoring unknown config option "${e10}"`;
    }
    static wrongOptionType(e10, t10, r10) {
      return `Config option "${e10}" should be of type ${t10}, got ${r10}, using default value`;
    }
    static wrongOptionTypeBoolean(e10, t10) {
      return `Config option "${e10}" should be a boolean, got ${t10}, converting to boolean`;
    }
    static invalidTagValue(e10) {
      return `Config option "${e10}" must only contain letters, numbers, ., _ or -.`;
    }
    static tagValueTooLong(e10) {
      return `Value of "${e10}" was longer than 64 characters and was discarded.`;
    }
    static partialEndpoint(e10) {
      return `You have set custom uris without specifying the ${e10} URI; connections may not work properly`;
    }
  }, eN = ec.stringMatchingRegex(/^(\w|\.|-)+$/), ez = class {
    constructor(e10) {
      let t10 = {}, r10 = null == e10 ? void 0 : e10.application, s10 = null == e10 ? void 0 : e10.logger;
      r10 && Object.entries(r10).forEach(([e11, r11]) => {
        if (null != r11) {
          let n11, i10, { valid: a10, message: o10 } = (n11 = r11, i10 = `application.${e11}`, eN.is(n11) ? n11.length > 64 ? { valid: false, message: eM.tagValueTooLong(i10) } : { valid: true } : { valid: false, message: eM.invalidTagValue(i10) });
          a10 ? "versionName" === e11 ? t10["application-version-name"] = [r11] : t10[`application-${e11}`] = [r11] : null == s10 || s10.warn(o10);
        }
      });
      let n10 = Object.keys(t10);
      n10.length && (this.value = n10.sort().flatMap((e11) => t10[e11].sort().map((t11) => `${e11}/${t11}`)).join(" "));
    }
  }, eU = class {
    constructor(e10, t10, r10) {
      this.platform = r10, this.basicConfiguration = { tags: t10.tags, logger: t10.logger, offline: t10.offline, serviceEndpoints: t10.serviceEndpoints, sdkKey: e10 };
    }
  };
  function eL(e10) {
    return e10.replace(/\/+$/, "");
  }
  function e_(e10) {
    return e10.replace(/^\/+/, "").replace(/\?$/, "");
  }
  var eF = class e10 {
    constructor(t10, r10, s10 = e10.DEFAULT_EVENTS, n10 = "/bulk", i10 = "/diagnostic", a10 = true, o10) {
      this.streaming = eL(t10), this.polling = eL(r10), this.events = eL(s10), this.analyticsEventPath = n10, this.diagnosticEventPath = i10, this.includeAuthorizationHeader = a10, this.payloadFilterKey = o10;
    }
  };
  function eW(e10, t10 = []) {
    if (0 === t10.length) return e10;
    let r10 = t10.map(({ key: e11, value: t11 }) => `${e11}=${t11}`);
    return `${e10}?${r10.join("&")}`;
  }
  function eB(e10, t10, r10) {
    let s10 = e_(t10), n10 = [...r10];
    return e10.payloadFilterKey && n10.push({ key: "filter", value: e10.payloadFilterKey }), eW(`${e10.streaming}/${s10}`, n10);
  }
  function eG(e10, t10, r10 = []) {
    let s10 = e_(t10), n10 = [...r10];
    return e10.payloadFilterKey && n10.push({ key: "filter", value: e10.payloadFilterKey }), eW(`${e10.polling}/${s10}`, n10);
  }
  function eH(e10, t10, r10 = []) {
    let s10 = e_(t10);
    return eW(`${e10.events}/${s10}`, r10);
  }
  eF.DEFAULT_EVENTS = "https://events.launchdarkly.com";
  var eq = class extends Error {
    constructor(e10) {
      super(e10), this.name = "LaunchDarklyUnexpectedResponseError";
    }
  }, eV = class extends Error {
    constructor(e10) {
      super(e10), this.name = "LaunchDarklyClientError";
    }
  }, eX = class extends Error {
    constructor(e10) {
      super(e10), this.name = "LaunchDarklyTimeoutError";
    }
  };
  function eJ(e10) {
    return !(e10 >= 400) || !(e10 < 500) || 400 === e10 || 408 === e10 || 429 === e10;
  }
  function eY(e10, t10) {
    let r10, s10;
    return { promise: new Promise((n10, i10) => {
      s10 = n10, r10 = setTimeout(() => {
        i10(new eX(`${t10} timed out after ${e10} seconds.`));
      }, 1e3 * e10);
    }), cancel: () => {
      s10(), clearTimeout(r10);
    } };
  }
  function eK(e10) {
    return null == e10 ? e10 : JSON.parse(JSON.stringify(e10));
  }
  function eQ(e10) {
    return Math.trunc(1e3 * e10);
  }
  var eZ = (e10, t10) => e10 && Object.entries(e10).reduce((e11, [r10, s10]) => (!s10 || "{}" === JSON.stringify(s10) || null != t10 && t10.includes(r10) || (e11[r10] = "object" == typeof s10 ? eZ(s10, t10) : s10), e11), {});
  function e$(e10, t10, r10) {
    let s10;
    return s10 = e10.status ? `error ${e10.status}${401 === e10.status ? " (invalid SDK key)" : ""}` : `I/O error (${e10.message || "unknown error"})`, `Received ${s10} for ${t10} - ${null != r10 ? r10 : "giving up permanently"}`;
  }
  var e0, e1, e3, e4, e8, e5, e6, e2, e7, e9, te, tt, tr, ts = (e10, t10) => t10.btoa(e10).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), tn = async (e10 = 1e3) => new Promise((t10) => {
    setTimeout(t10, e10);
  }), ti = class {
    constructor(e10, t10, r10) {
      this.a = t10, this.an = r10, this.Dt = [], this.oe = Date.now(), this.ce = this.oe, this.ue = { diagnosticId: t10.crypto.randomUUID(), sdkKeySuffix: e10.length > 6 ? e10.substring(e10.length - 6) : e10 };
    }
    createInitEvent() {
      var e10, t10, r10;
      let s10 = this.a.info.sdkData(), n10 = this.a.info.platformData();
      return { kind: "diagnostic-init", id: this.ue, creationDate: this.oe, sdk: s10, configuration: this.an, platform: Y({ name: n10.name, osArch: null == (e10 = n10.os) ? void 0 : e10.arch, osName: null == (t10 = n10.os) ? void 0 : t10.name, osVersion: null == (r10 = n10.os) ? void 0 : r10.version }, n10.additional || {}) };
    }
    recordStreamInit(e10, t10, r10) {
      this.Dt.push({ timestamp: e10, failed: t10, durationMillis: r10 });
    }
    createStatsEventAndReset(e10, t10, r10) {
      let s10 = Date.now(), n10 = { kind: "diagnostic", id: this.ue, creationDate: s10, dataSinceDate: this.ce, droppedEvents: e10, deduplicatedUsers: t10, eventsInLastBatch: r10, streamInits: this.Dt };
      return this.Dt = [], this.ce = s10, n10;
    }
  };
  (n = tr || (tr = {})).MalformedFlag = "MALFORMED_FLAG", n.UserNotSpecified = "USER_NOT_SPECIFIED", n.FlagNotFound = "FLAG_NOT_FOUND", n.ClientNotReady = "CLIENT_NOT_READY", n.WrongType = "WRONG_TYPE";
  var ta = tr, to = class {
    static invalidMetricValue(e10) {
      return `The track function was called with a non-numeric "metricValue" (${e10}), only numeric metric values are supported.`;
    }
  };
  to.MissingContextKeyNoEvent = "Context was unspecified or had no key; event will not be sent";
  var tl = class {
    constructor(e10, t10) {
      let { basicConfiguration: r10, platform: s10 } = e10, { serviceEndpoints: { analyticsEventPath: n10, diagnosticEventPath: i10 } } = r10, { crypto: a10, requests: o10 } = s10;
      this.cn = Y({}, t10), this.le = eH(r10.serviceEndpoints, n10, []), this.un = eH(r10.serviceEndpoints, i10, []), this.z = o10, this.ln = a10;
    }
    async nt(e10, t10, r10, s10) {
      let n10, i10 = { status: te.Succeeded }, a10 = G(Y({}, this.cn), H({ "content-type": "application/json" }));
      r10 && (a10["x-launchdarkly-payload-id"] = r10, a10["x-launchDarkly-event-schema"] = "4");
      try {
        let { status: r11, headers: s11 } = await this.z.fetch(t10, { headers: a10, body: JSON.stringify(e10), compressBodyIfPossible: true, method: "POST", keepalive: true }), o10 = Date.parse(s11.get("date") || "");
        if (o10 && (i10.serverTime = o10), r11 <= 204) return i10;
        if (n10 = new eq(e$({ status: r11, message: "some events were dropped" }, "event posting")), !eJ(r11)) return 413 === r11 || eJ(r11) ? i10.status = te.Failed : i10.status = te.FailedAndMustShutDown, i10.error = n10, i10;
      } catch (e11) {
        n10 = e11;
      }
      return n10 && !s10 ? (i10.status = te.Failed, i10.error = n10, i10) : (await tn(), this.nt(e10, this.le, r10, false));
    }
    async sendEventData(e10, t10) {
      let r10 = e10 === e9.AnalyticsEvents ? this.ln.randomUUID() : void 0, s10 = e10 === e9.AnalyticsEvents ? this.le : this.un;
      return this.nt(t10, s10, r10, true);
    }
  };
  function tc(e10) {
    return "feature" === e10.kind;
  }
  var td = class {
    constructor(e10, t10, r10, s10, n10, i10) {
      this.count = e10, this.key = t10, this.value = r10, this.version = n10, this.variation = i10, this.default = s10;
    }
    increment() {
      this.count += 1;
    }
  }, tu = class {
    constructor(e10 = false, t10) {
      this.dn = e10, this.k = t10, this.K = 0, this.it = 0, this.rt = {}, this.st = {};
    }
    summarizeEvent(e10) {
      if (tc(e10) && !e10.excludeFromSummaries) {
        this.v || (this.v = e10.context);
        let t10 = `${e10.key}:${null !== e10.variation && void 0 !== e10.variation ? e10.variation : ""}:${null !== e10.version && void 0 !== e10.version ? e10.version : ""}`, r10 = this.rt[t10], s10 = this.st[e10.key];
        s10 || (s10 = /* @__PURE__ */ new Set(), this.st[e10.key] = s10), e10.context.kinds.forEach((e11) => s10.add(e11)), r10 ? r10.increment() : this.rt[t10] = new td(1, e10.key, e10.value, e10.default, e10.version, e10.variation), (0 === this.K || e10.creationDate < this.K) && (this.K = e10.creationDate), e10.creationDate > this.it && (this.it = e10.creationDate);
      }
    }
    getSummary() {
      var e10;
      let t10 = Object.values(this.rt).reduce((e11, t11) => {
        let r11 = e11[t11.key];
        r11 || (r11 = { default: t11.default, counters: [], contextKinds: [...this.st[t11.key]] }, e11[t11.key] = r11);
        let s10 = { value: t11.value, count: t11.count };
        return void 0 !== t11.variation && null !== t11.variation && (s10.variation = t11.variation), void 0 !== t11.version && null !== t11.version ? s10.version = t11.version : s10.unknown = true, r11.counters.push(s10), e11;
      }, {}), r10 = { startDate: this.K, endDate: this.it, features: t10, kind: "summary", context: void 0 !== this.v && this.dn ? null == (e10 = this.k) ? void 0 : e10.filter(this.v) : void 0 };
      return this.hn(), r10;
    }
    hn() {
      this.K = 0, this.it = 0, this.rt = {}, this.st = {};
    }
  }, th = class extends Error {
    constructor(e10) {
      super(e10), this.name = "LaunchDarklyInvalidSDKKeyError";
    }
  }, tp = class {
    constructor(e10, t10) {
      this.k = e10, this.t = t10, this.J = {};
    }
    summarizeEvent(e10) {
      var t10;
      if (tc(e10)) {
        let r10 = e10.context.canonicalUnfilteredJson();
        if (!r10) {
          e10.context.valid && (null == (t10 = this.t) || t10.error("Unable to serialize context, likely the context contains a cycle."));
          return;
        }
        let s10 = this.J[r10];
        s10 || (this.J[r10] = new tu(true, this.k), s10 = this.J[r10]), s10.summarizeEvent(e10);
      }
    }
    getSummaries() {
      let e10 = this.J;
      return this.J = {}, Object.values(e10).map((e11) => e11.getSummary());
    }
  };
  function tf(e10) {
    let t10 = Math.trunc(e10);
    return 1 === t10 || 0 !== t10 && 0 === Math.floor(Math.random() * t10);
  }
  var tg = class {
    constructor(e10, t10, r10, s10, n10 = 1, i10) {
      this.context = e10, this.key = t10, this.data = r10, this.metricValue = s10, this.samplingRatio = n10, this.url = i10, this.kind = "custom", this.creationDate = Date.now(), this.context = e10;
    }
  }, tm = class {
    constructor(e10, t10, r10, s10, n10, i10, a10, o10, l10, c2, d2, u2, h2 = 1) {
      this.withReasons = e10, this.context = t10, this.key = r10, this.samplingRatio = h2, this.kind = "feature", this.creationDate = Date.now(), this.value = s10, this.default = n10, void 0 !== i10 && (this.version = i10), void 0 !== a10 && (this.variation = a10), void 0 !== o10 && (this.trackEvents = o10), void 0 !== l10 && (this.prereqOf = l10), void 0 !== c2 && (this.reason = c2), void 0 !== d2 && (this.debugEventsUntilDate = d2), void 0 !== u2 && (this.excludeFromSummaries = u2);
    }
  }, tv = class {
    constructor(e10, t10 = 1) {
      this.context = e10, this.samplingRatio = t10, this.kind = "identify", this.creationDate = Date.now();
    }
  }, tx = "FDv1Fallback", tj = { type: "none" };
  function tb(e10, t10) {
    let r10 = "inactive", s10 = "partial", n10 = [];
    function i10() {
      r10 = "inactive", s10 = "partial", n10 = [];
    }
    return { get state() {
      return r10;
    }, processEvent(a10) {
      switch (a10.event) {
        case "server-intent":
          return (function(e11) {
            var i11;
            if (!(null != (i11 = e11.payloads) && i11.length)) return { type: "error", kind: "MISSING_PAYLOAD", message: "No payload present in server-intent" };
            let a11 = e11.payloads[0];
            switch (null == a11 ? void 0 : a11.intentCode) {
              case "xfer-full":
                return r10 = "full", n10 = [], s10 = "full", tj;
              case "xfer-changes":
                return r10 = "changes", n10 = [], s10 = "partial", tj;
              case "none":
                return r10 = "changes", n10 = [], s10 = "partial", el(a11.target) ? (null == t10 || t10.warn(`Ignoring 'none' intent with missing fields: target=${a11.target}`), tj) : { type: "payload", payload: { version: a11.target, type: "none", updates: [] } };
              default:
                return null == t10 || t10.warn(`Unable to process intent code '${null == a11 ? void 0 : a11.intentCode}'.`), tj;
            }
          })(a10.data);
        case "put-object":
          return (function(s11) {
            var i11, a11, o11;
            if ("inactive" === r10) return null == t10 || t10.warn("Received put-object before server-intent was established. Ignoring."), tj;
            if (!s11.kind || !s11.key || el(s11.version) || !s11.object) return null == t10 || t10.warn(`Ignoring put-object with missing fields: kind=${s11.kind}, key=${s11.key}, version=${s11.version}`), tj;
            let l11 = (i11 = s11.kind, a11 = s11.object, null == (o11 = e10[i11]) ? void 0 : o11.call(e10, a11));
            return l11 ? n10.push({ kind: s11.kind, key: s11.key, version: s11.version, object: l11 }) : null == t10 || t10.warn(`Unable to process object for kind: '${s11.kind}'`), tj;
          })(a10.data);
        case "delete-object":
          return o10 = a10.data, "inactive" === r10 ? null == t10 || t10.warn("Received delete-object before server-intent was established. Ignoring.") : !o10.kind || !o10.key || el(o10.version) ? null == t10 || t10.warn(`Ignoring delete-object with missing fields: kind=${o10.kind}, key=${o10.key}, version=${o10.version}`) : n10.push({ kind: o10.kind, key: o10.key, version: o10.version, deleted: true }), tj;
        case "payload-transferred":
          var o10, l10, c2, d2 = a10.data;
          if ("inactive" === r10) return { type: "error", kind: "PROTOCOL_ERROR", message: "A payload transferred has been received without an intent having been established." };
          if (el(d2.state) || el(d2.version)) return null == t10 || t10.warn(`Ignoring payload-transferred with missing fields: state=${d2.state}, version=${d2.version}`), i10(), tj;
          let u2 = { type: "payload", payload: { version: d2.version, state: d2.state, type: s10, updates: n10 } };
          return r10 = "changes", s10 = "partial", n10 = [], u2;
        case "goodbye":
          return l10 = a10.data, null == t10 || t10.info(`Goodbye was received from the LaunchDarkly connection with reason: ${l10.reason}.`), i10(), { type: "goodbye", reason: l10.reason };
        case "error":
          return c2 = a10.data, null == t10 || t10.info(`An issue was encountered receiving updates with reason: ${c2.reason}.`), n10 = [], { type: "serverError", id: c2.payload_id, reason: c2.reason };
        case "heart-beat":
          return tj;
        default:
          return { type: "error", kind: "UNKNOWN_EVENT", message: `Received an unknown event of type '${a10.event}'` };
      }
    }, reset() {
      i10();
    } };
  }
  var ty = class {
    constructor(e10, t10, r10) {
      this.m = t10, this.t = r10, this.n = [], this.gn = tb(e10, r10);
    }
    addPayloadListener(e10) {
      this.n.push(e10);
    }
    removePayloadListener(e10) {
      let t10 = this.n.indexOf(e10, 0);
      t10 > -1 && this.n.splice(t10, 1);
    }
    processEvents(e10) {
      e10.forEach((e11) => {
        var t10, r10, s10;
        let n10 = this.gn.processEvent(e11);
        switch (n10.type) {
          case "payload":
            this.n.forEach((e12) => e12(n10.payload));
            break;
          case "error":
            "MISSING_PAYLOAD" === (s10 = n10.kind) || "PROTOCOL_ERROR" === s10 ? null == (t10 = this.m) || t10.call(this, e2.InvalidData, n10.message) : null == (r10 = this.t) || r10.warn(n10.message);
        }
      });
    }
  }, tw = class {
    constructor(e10, t10, r10, s10) {
      this.m = r10, this.t = s10, this._(e10, "server-intent"), this._(e10, "put-object"), this._(e10, "delete-object"), this._(e10, "payload-transferred"), this._(e10, "goodbye"), this._(e10, "error"), this.At = new ty(t10, r10, s10);
    }
    addPayloadListener(e10) {
      this.At.addPayloadListener(e10);
    }
    removePayloadListener(e10) {
      this.At.removePayloadListener(e10);
    }
    _(e10, t10) {
      e10.addEventListener(t10, async (e11) => {
        var r10, s10, n10, i10, a10;
        if (null != e11 && e11.data) {
          null == (r10 = this.t) || r10.debug(`Received ${t10} event.  Data is ${e11.data}`);
          try {
            this.At.processEvents([{ event: t10, data: JSON.parse(e11.data) }]);
          } catch (r11) {
            null == (s10 = this.t) || s10.error(`Stream received data that was unable to be processed in "${t10}" message`), null == (n10 = this.t) || n10.debug(`Data follows: ${e11.data}`), null == (i10 = this.m) || i10.call(this, e2.InvalidData, "Malformed data in EventStream.");
          }
        } else null == (a10 = this.m) || a10.call(this, e2.Unknown, "Event from EventStream missing data.");
      });
    }
  }, tO = "unknown plugin";
  function tk(e10, t10) {
    try {
      return t10.getMetadata().name || tO;
    } catch (t11) {
      return e10.error("Exception thrown getting metadata for plugin. Unable to get plugin name."), tO;
    }
  }
  var tE = Object.freeze({ __proto__: null, ClientMessages: to, DiagnosticsManager: ti, ErrorKinds: ta, EventFactoryBase: class {
    constructor(e10) {
      this.Lt = e10;
    }
    evalEvent(e10) {
      var t10;
      return new tm(this.Lt, e10.context, e10.flagKey, e10.value, e10.defaultVal, e10.version, null != (t10 = e10.variation) ? t10 : void 0, e10.trackEvents || e10.addExperimentData, e10.prereqOfFlagKey, this.Lt || e10.addExperimentData ? e10.reason : void 0, e10.debugEventsUntilDate, e10.excludeFromSummaries, e10.samplingRatio);
    }
    unknownFlagEvent(e10, t10, r10) {
      return new tm(this.Lt, r10, e10, t10, t10, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0);
    }
    identifyEvent(e10) {
      return new tv(e10, 1);
    }
    customEvent(e10, t10, r10, s10, n10 = 1) {
      return new tg(t10, e10, null != r10 ? r10 : void 0, null != s10 ? s10 : void 0, n10);
    }
  }, EventProcessor: class {
    constructor(e10, t10, r10, s10, n10, i10 = true, a10 = false) {
      this.e = e10, this.at = s10, this.C = n10, this.ot = [], this.de = 0, this.St = 0, this.kt = 0, this.Ct = false, this.he = 0, this.It = false, this.Pt = null, this.fn = e10.eventsCapacity, this.t = t10.basicConfiguration.logger, this.fe = new tl(t10, r10), this.k = new ew(e10.allAttributesPrivate, e10.privateAttributes.map((e11) => new Z(e11))), a10 ? this.W = new tp(this.k, this.t) : this.W = new tu(), i10 && this.start();
    }
    start() {
      var e10, t10;
      if ((null == (e10 = this.at) ? void 0 : e10.flushInterval) !== void 0 && (this.Pt = setInterval(() => {
        var e11;
        null == (e11 = this.at) || e11.flush();
      }, 1e3 * this.at.flushInterval)), this.pn = setInterval(async () => {
        var e11;
        try {
          await this.flush();
        } catch (t11) {
          null == (e11 = this.t) || e11.debug(`Flush failed: ${t11}`);
        }
      }, 1e3 * this.e.flushInterval), this.C) {
        let e11 = this.C.createInitEvent();
        this.pe(e11), this.me = setInterval(() => {
          let e12 = this.C.createStatsEventAndReset(this.St, this.kt, this.he);
          this.St = 0, this.kt = 0, this.pe(e12);
        }, 1e3 * this.e.diagnosticRecordingInterval);
      }
      null == (t10 = this.t) || t10.debug("Started EventProcessor.");
    }
    pe(e10) {
      this.fe.sendEventData(e9.DiagnosticEvent, e10);
    }
    close() {
      clearInterval(this.pn), this.Pt && clearInterval(this.Pt), this.me && clearInterval(this.me);
    }
    async flush() {
      var e10;
      if (this.It) throw new th("Events cannot be posted because a permanent error has been encountered. This is most likely an invalid SDK key. The specific error information is logged independently.");
      let t10 = this.ot;
      if (this.ot = [], void 0 !== this.W.getSummaries) this.W.getSummaries().forEach((e11) => {
        Object.keys(e11.features).length && t10.push(e11);
      });
      else {
        let e11 = this.W.getSummary();
        Object.keys(e11.features).length && t10.push(e11);
      }
      t10.length && (this.he = t10.length, null == (e10 = this.t) || e10.debug("Flushing %d events", t10.length), await this.nt(t10));
    }
    sendEvent(e10) {
      var t10;
      if (this.It) return;
      if ("migration_op" === e10.kind) {
        if (tf(e10.samplingRatio)) {
          let t11 = G(Y({}, e10), H({ context: e10.context ? this.k.filter(e10.context) : void 0 }));
          1 === t11.samplingRatio && delete t11.samplingRatio, this.ct(t11);
        }
        return;
      }
      this.W.summarizeEvent(e10);
      let r10 = tc(e10), s10 = r10 && e10.trackEvents || !r10, n10 = this.mn(e10), i10 = "identify" === e10.kind, a10 = null == (t10 = this.at) ? void 0 : t10.processContext(e10.context);
      a10 || i10 || (this.kt += 1), a10 && !i10 && this.ct(this.xt({ kind: "index", creationDate: e10.creationDate, context: e10.context, samplingRatio: 1 }, false)), s10 && tf(e10.samplingRatio) && this.ct(this.xt(e10, false)), n10 && tf(e10.samplingRatio) && this.ct(this.xt(e10, true));
    }
    xt(e10, t10) {
      switch (e10.kind) {
        case "feature": {
          let r10 = { kind: t10 ? "debug" : "feature", creationDate: e10.creationDate, context: this.k.filter(e10.context, !t10), key: e10.key, value: e10.value, default: e10.default };
          return 1 !== e10.samplingRatio && (r10.samplingRatio = e10.samplingRatio), e10.prereqOf && (r10.prereqOf = e10.prereqOf), void 0 !== e10.variation && (r10.variation = e10.variation), void 0 !== e10.version && (r10.version = e10.version), e10.reason && (r10.reason = e10.reason), r10;
        }
        case "index":
        case "identify": {
          let t11 = { kind: e10.kind, creationDate: e10.creationDate, context: this.k.filter(e10.context) };
          return 1 !== e10.samplingRatio && (t11.samplingRatio = e10.samplingRatio), t11;
        }
        case "custom": {
          let t11 = { kind: "custom", creationDate: e10.creationDate, key: e10.key, context: this.k.filter(e10.context) };
          return 1 !== e10.samplingRatio && (t11.samplingRatio = e10.samplingRatio), void 0 !== e10.data && (t11.data = e10.data), void 0 !== e10.metricValue && (t11.metricValue = e10.metricValue), void 0 !== e10.url && (t11.url = e10.url), t11;
        }
        case "click":
          return { kind: "click", creationDate: e10.creationDate, contextKeys: e10.context.kindsAndKeys, key: e10.key, url: e10.url, selector: e10.selector };
        case "pageview":
          return { kind: "pageview", creationDate: e10.creationDate, contextKeys: e10.context.kindsAndKeys, key: e10.key, url: e10.url };
        default:
          return e10;
      }
    }
    ct(e10) {
      var t10;
      this.ot.length < this.fn ? (this.ot.push(e10), this.Ct = false) : (this.Ct || (this.Ct = true, null == (t10 = this.t) || t10.warn("Exceeded event queue capacity. Increase capacity to avoid dropping events.")), this.St += 1);
    }
    mn(e10) {
      return tc(e10) && e10.debugEventsUntilDate && e10.debugEventsUntilDate > this.de && e10.debugEventsUntilDate > Date.now();
    }
    async nt(e10) {
      let t10 = await this.fe.sendEventData(e9.AnalyticsEvents, e10);
      if (t10.status === te.FailedAndMustShutDown && (this.It = true), t10.serverTime && (this.de = t10.serverTime), t10.error) throw t10.error;
    }
  }, FDv1PayloadAdaptor: function(e10) {
    return { yn: e10, ye: "", useSelector(e11) {
      return this.ye = e11, this;
    }, processFullTransfer(e11) {
      let t10 = [{ event: "server-intent", data: { payloads: [{ id: tx, target: 1, intentCode: "xfer-full", reason: "payload-missing" }] } }];
      Object.entries((null == e11 ? void 0 : e11.flags) || []).forEach(([e12, r10]) => {
        t10.push({ event: "put-object", data: { kind: "flag", key: e12, version: r10.version || 1, object: r10 } });
      }), Object.entries((null == e11 ? void 0 : e11.segments) || []).forEach(([e12, r10]) => {
        t10.push({ event: "put-object", data: { kind: "segment", key: e12, version: r10.version || 1, object: r10 } });
      }), t10.push({ event: "payload-transferred", data: { state: this.ye, version: 1, id: tx } }), this.yn.processEvents(t10);
    } };
  }, InputCustomEvent: tg, InputEvalEvent: tm, InputIdentifyEvent: tv, NullEventProcessor: class {
    close() {
    }
    async flush() {
    }
    sendEvent() {
    }
  }, PayloadProcessor: ty, PayloadStreamReader: tw, canonicalize: ep, createProtocolHandler: tb, initMetadataFromHeaders: function(e10) {
    if (e10) {
      let t10 = Object.keys(e10).find((e11) => "x-ld-envid" === e11.toLowerCase());
      if (t10) return { environmentId: e10[t10] };
    }
  }, isLegacyUser: eh, isMultiKind: eu, isSingleKind: ed, safeGetHooks: function(e10, t10, r10) {
    let s10 = [];
    return r10.forEach((r11) => {
      var n10;
      try {
        let i10 = null == (n10 = r11.getHooks) ? void 0 : n10.call(r11, t10);
        void 0 === i10 ? e10.error(`Plugin ${tk(e10, r11)} returned undefined from getHooks.`) : i10 && i10.length > 0 && s10.push(...i10);
      } catch (t11) {
        e10.error(`Exception thrown getting hooks for plugin ${tk(e10, r11)}. Unable to get hooks.`);
      }
    }), s10;
  }, safeGetName: tk, safeRegisterPlugins: function(e10, t10, r10, s10) {
    s10.forEach((s11) => {
      try {
        s11.register(r10, t10);
      } catch (t11) {
        e10.error(`Exception thrown registering plugin ${tk(e10, s11)}.`);
      }
    });
  }, shouldSample: tf }), tS = class extends Error {
    constructor(e10, t10) {
      super(e10), this.status = t10, this.name = "LaunchDarklyRequestError";
    }
  };
  function tC(e10, t10, r10, s10, n10, i10, a10, o10, l10, c2) {
    let d2, u2 = "GET", h2 = Y({}, i10);
    l10 && (u2 = "REPORT", h2["content-type"] = "application/json", d2 = e10);
    let p2 = l10 ? r10.pathReport(n10, e10) : r10.pathGet(n10, e10), f2 = [...null != a10 ? a10 : []];
    o10 && f2.push({ key: "withReasons", value: "true" }), c2 && f2.push({ key: "h", value: c2 });
    let g2 = eG(t10, p2, f2);
    return { async requestPayload() {
      let e11;
      try {
        var t11;
        let r11 = await s10.fetch(g2, { method: u2, headers: h2, body: d2 });
        if ((t11 = r11.status) >= 200 && t11 <= 299) return await r11.text();
        e11 = r11.status;
      } catch (e12) {
        throw new tS(null == e12 ? void 0 : e12.message);
      }
      throw new tS(`Unexpected status code: ${e11}`, e11);
    } };
  }
  var tP = Error("Task has already been executed or shed. This is likely an implementation error. The task will not be executed again.");
  function tA(e10) {
    return "validate" in e10;
  }
  function tI(e10, t10, r10, s10, n10) {
    let i10 = Y({}, r10);
    return el(e10) || (ec.Object.is(e10) ? Object.entries(e10).forEach(([e11, a10]) => {
      let o10 = t10[e11], l10 = n10 ? `${n10}.${e11}` : e11;
      if (!o10) {
        null == s10 || s10.warn(eM.unknownOption(l10));
        return;
      }
      if (el(a10)) return;
      if (tA(o10)) {
        let t11 = o10.validate(a10, l10, s10, r10[e11]);
        void 0 !== t11 && (i10[e11] = t11.value);
        return;
      }
      if (o10.is(a10)) {
        i10[e11] = a10;
        return;
      }
      let c2 = o10.getType();
      "boolean" === c2 ? (null == s10 || s10.warn(eM.wrongOptionTypeBoolean(l10, typeof a10)), i10[e11] = !!a10) : "boolean | undefined | null" === c2 ? (null == s10 || s10.warn(eM.wrongOptionTypeBoolean(l10, typeof a10)), "boolean" != typeof a10 && null != a10 && (i10[e11] = !!a10)) : o10 instanceof er && ec.Number.is(a10) ? (null == s10 || s10.warn(eM.optionBelowMinimum(l10, a10, o10.min)), i10[e11] = o10.min) : null == s10 || s10.warn(eM.wrongOptionType(l10, c2, typeof a10));
    }) : null == s10 || s10.warn(eM.wrongOptionType(null != n10 ? n10 : "config", "object", typeof e10))), i10;
  }
  function tR(e10, t10) {
    var r10;
    let s10 = null == t10 ? void 0 : t10.defaults;
    return { is: null != (r10 = null == t10 ? void 0 : t10.is) ? r10 : (e11) => ec.Object.is(e11), getType: () => "object", validate(t11, r11, n10, i10) {
      if (!ec.Object.is(t11)) {
        null == n10 || n10.warn(eM.wrongOptionType(r11, "object", typeof t11));
        return;
      }
      let a10 = tI(t11, e10, null != s10 ? s10 : ec.Object.is(i10) ? i10 : {}, n10, r11);
      return Object.keys(a10).length > 0 ? { value: a10 } : void 0;
    } };
  }
  function tD(e10, t10) {
    return { is: (e11) => Array.isArray(e11), getType: () => "array", validate(r10, s10, n10) {
      if (!Array.isArray(r10)) {
        null == n10 || n10.warn(eM.wrongOptionType(s10, "array", typeof r10));
        return;
      }
      let i10 = [];
      return r10.forEach((r11, a10) => {
        let o10 = `${s10}[${a10}]`;
        if (el(r11) || !ec.Object.is(r11)) {
          null == n10 || n10.warn(eM.wrongOptionType(o10, "object", typeof r11));
          return;
        }
        let l10 = r11[e10], c2 = "string" == typeof l10 ? t10[l10] : void 0;
        if (!c2) {
          let r12 = Object.keys(t10).join(" | ");
          null == n10 || n10.warn(eM.wrongOptionType(`${o10}.${e10}`, r12, "string" == typeof l10 ? l10 : typeof l10));
          return;
        }
        i10.push(tI(r11, c2, {}, n10, o10));
      }), { value: i10 };
    } };
  }
  var tT = ec.oneOf("cache", "polling", "streaming"), tM = ec.oneOf("streaming", "polling", "offline", "one-shot", "background"), tN = { pollingBaseUri: ec.String, streamingBaseUri: ec.String }, tz = { type: tT, pollInterval: ec.numberWithMin(30), endpoints: tR(tN) }, tU = { type: tT, initialReconnectDelay: ec.numberWithMin(1), endpoints: tR(tN) }, tL = tD("type", { cache: { type: tT }, polling: tz, streaming: tU }), t_ = tD("type", { polling: tz, streaming: tU }), tF = { pollInterval: ec.numberWithMin(30), endpoints: tR(tN) }, tW = { initializers: tL, synchronizers: t_, fdv1Fallback: tR(tF) }, tB = { streaming: { initializers: [{ type: "cache" }, { type: "polling" }], synchronizers: [{ type: "streaming" }, { type: "polling" }], fdv1Fallback: { pollInterval: 300 } }, polling: { initializers: [{ type: "cache" }], synchronizers: [{ type: "polling" }], fdv1Fallback: { pollInterval: 300 } }, offline: { initializers: [{ type: "cache" }], synchronizers: [] }, "one-shot": { initializers: [{ type: "cache" }, { type: "polling" }, { type: "streaming" }], synchronizers: [] }, background: { initializers: [{ type: "cache" }], synchronizers: [{ type: "polling", pollInterval: 3600 }], fdv1Fallback: { pollInterval: 3600 } } }, tG = (i = tR(tW), s = void 0, { is: (e10) => ec.Object.is(e10), getType: () => "object", validate(e10, t10, r10, n10) {
    if (el(e10)) return;
    if (!ec.Object.is(e10)) {
      null == r10 || r10.warn(eM.wrongOptionType(t10, "object", typeof e10));
      return;
    }
    let a10 = {}, o10 = {};
    return Object.keys(e10).forEach((s10) => {
      tM.is(s10) ? (a10[s10] = e10[s10], o10[s10] = i) : null == r10 || r10.warn(eM.wrongOptionType(t10, tM.getType(), s10));
    }), { value: tI(a10, o10, null != s ? s : ec.Object.is(n10) ? n10 : {}, r10, t10) };
  } });
  function tH(e10, t10) {
    return ec.Object.is(e10) && e10.type === t10;
  }
  var tq = { type: ec.oneOf("automatic"), lifecycle: ec.Boolean, network: ec.Boolean }, tV = { type: ec.oneOf("manual"), initialConnectionMode: tM }, tX = { backgroundConnectionMode: tM, automaticModeSwitching: /* @__PURE__ */ (function(...e10) {
    return { is: (t10) => e10.some((e11) => e11.is(t10)), getType: () => e10.map((e11) => e11.getType()).join(" | "), validate(t10, r10, s10, n10) {
      let i10 = e10.find((e11) => e11.is(t10));
      if (i10) return tA(i10) ? i10.validate(t10, r10, s10, n10) : { value: t10 };
      null == s10 || s10.warn(eM.wrongOptionType(r10, this.getType(), typeof t10));
    } };
  })(ec.Boolean, tR(tq, { is: (e10) => tH(e10, "automatic") }), tR(tV, { is: (e10) => tH(e10, "manual") })), connectionModes: tG }, tJ = { foregroundConnectionMode: "one-shot", backgroundConnectionMode: void 0, automaticModeSwitching: false }, tY = "https://clientsdk.launchdarkly.com", tK = "https://clientstream.launchdarkly.com", tQ = class {
    constructor(e10 = {}, t10 = { getImplementationHooks: () => [], credentialType: "mobileKey" }) {
      var r10, s10, n10, i10, a10;
      this.logger = eT(), this.baseUri = tY, this.eventsUri = eF.DEFAULT_EVENTS, this.streamUri = tK, this.maxCachedContexts = 5, this.disableCache = false, this.capacity = 100, this.diagnosticRecordingInterval = 900, this.flushInterval = 30, this.streamInitialReconnectDelay = 1, this.allAttributesPrivate = false, this.debug = false, this.diagnosticOptOut = false, this.sendEvents = true, this.sendLDHeaders = true, this.useReport = false, this.withReasons = false, this.privateAttributes = [], this.pollInterval = 300, this.hooks = [], this.inspectors = [], this.logger = (i10 = e10.logger) instanceof eD ? i10 : eT(i10), Object.entries(tI(e10, (a10 = { dataSystemDefaults: t10.dataSystemDefaults }, { logger: ec.Object, maxCachedContexts: ec.numberWithMin(0), baseUri: ec.String, streamUri: ec.String, eventsUri: ec.String, capacity: ec.numberWithMin(1), diagnosticRecordingInterval: ec.numberWithMin(2), flushInterval: ec.numberWithMin(2), streamInitialReconnectDelay: ec.numberWithMin(0), allAttributesPrivate: ec.Boolean, debug: ec.Boolean, diagnosticOptOut: ec.Boolean, withReasons: ec.Boolean, sendEvents: ec.Boolean, pollInterval: ec.numberWithMin(30), useReport: ec.Boolean, privateAttributes: ec.StringArray, disableCache: ec.Boolean, applicationInfo: ec.Object, wrapperName: ec.String, wrapperVersion: ec.String, payloadFilterKey: ec.stringMatchingRegex(/^[a-zA-Z0-9](\w|\.|-)*$/), hooks: ec.createTypeArray("Hook[]", {}), inspectors: ec.createTypeArray("LDInspection", {}), cleanOldPersistentData: ec.Boolean, dataSystem: null != a10 && a10.dataSystemDefaults ? tR(tX, { defaults: G(Y({}, a10.dataSystemDefaults), H({ connectionModes: tB })) }) : ec.Object }), {}, this.logger)).forEach(([e11, t11]) => {
        "logger" !== e11 && (this[e11] = t11);
      }), this.serviceEndpoints = new eF(this.streamUri, this.baseUri, this.eventsUri, t10.analyticsEventPath, t10.diagnosticEventPath, t10.includeAuthorizationHeader, e10.payloadFilterKey), this.useReport = null != (r10 = e10.useReport) && r10, this.tags = new ez({ application: this.applicationInfo, logger: this.logger }), this.userAgentHeaderName = null != (s10 = t10.userAgentHeaderName) ? s10 : "user-agent", this.trackEventModifier = null != (n10 = t10.trackEventModifier) ? n10 : (e11) => e11, this.credentialType = t10.credentialType, this.getImplementationHooks = t10.getImplementationHooks;
    }
  };
  async function tZ(e10, t10) {
    if (e10.digest) return e10.digest(t10);
    if (e10.asyncDigest) return e10.asyncDigest(t10);
    throw Error("Platform must implement digest or asyncDigest");
  }
  var t$ = async (e10, { crypto: t10, storage: r10 }, s10) => {
    let n10 = await (null == r10 ? void 0 : r10.get(e10));
    return null == n10 && (s10 && null != (n10 = await (null == r10 ? void 0 : r10.get(s10))) && (await (null == r10 ? void 0 : r10.set(e10, n10)), await (null == r10 ? void 0 : r10.get(e10)) != null && await (null == r10 ? void 0 : r10.clear(s10))), null == n10 && (n10 = t10.randomUUID(), await (null == r10 ? void 0 : r10.set(e10, n10)))), n10;
  };
  function t0(e10) {
    return async (t10) => tZ(e10.createHash("sha256").update(t10), "base64");
  }
  var t1 = async (e10) => e10;
  async function t3(e10) {
    return (await Promise.all(e10.map((e11) => e11.transform(e11.value)))).join("_");
  }
  async function t4(e10, t10) {
    return t3([{ value: "LaunchDarkly", transform: t1 }, { value: t10, transform: t0(e10) }]);
  }
  async function t8(e10) {
    return t3([{ value: "LaunchDarkly", transform: t1 }, { value: "AnonymousKeys", transform: t1 }, { value: e10, transform: t1 }]);
  }
  async function t5(e10) {
    return t3([{ value: "LaunchDarkly", transform: t1 }, { value: "ContextKeys", transform: t1 }, { value: e10, transform: t1 }]);
  }
  async function t6(e10) {
    return t3([{ value: e10, transform: t1 }, { value: "ContextIndex", transform: t1 }]);
  }
  async function t2(e10, t10, r10) {
    return t3([{ value: t10, transform: t1 }, { value: r10.canonicalKey, transform: t0(e10) }]);
  }
  var { isLegacyUser: t7, isSingleKind: t9, isMultiKind: re } = tE, rt = async ({ crypto: e10, info: t10 }, { applicationInfo: r10 }) => {
    var s10;
    let { ld_application: n10 } = t10.platformData(), i10 = null != (s10 = eZ(n10)) ? s10 : {}, a10 = (null == r10 ? void 0 : r10.id) || (null == i10 ? void 0 : i10.id);
    if (a10) {
      let t11 = (null == r10 ? void 0 : r10.version) || (null == i10 ? void 0 : i10.version), s11 = (null == r10 ? void 0 : r10.name) || (null == i10 ? void 0 : i10.name), n11 = (null == r10 ? void 0 : r10.versionName) || (null == i10 ? void 0 : i10.versionName);
      return (i10 = Y(Y(Y(G(Y({}, i10), H({ id: a10 })), t11 ? { version: t11 } : {}), s11 ? { name: s11 } : {}), n11 ? { versionName: n11 } : {})).key = await tZ(e10.createHash("sha256").update(a10), "base64"), i10.envAttributesVersion = i10.envAttributesVersion || "1.0", i10;
    }
  }, rr = async (e10) => {
    var t10, r10, s10, n10;
    let { ld_device: i10, os: a10 } = e10.info.platformData(), o10 = null != (t10 = eZ(i10)) ? t10 : {}, l10 = (null == a10 ? void 0 : a10.name) || (null == (r10 = o10.os) ? void 0 : r10.name), c2 = (null == a10 ? void 0 : a10.version) || (null == (s10 = o10.os) ? void 0 : s10.version), d2 = null == (n10 = o10.os) ? void 0 : n10.family;
    if ((l10 || c2 || d2) && (o10.os = Y(Y(Y({}, l10 ? { name: l10 } : {}), c2 ? { version: c2 } : {}), d2 ? { family: d2 } : {})), Object.keys(o10).filter((e11) => "key" !== e11 && "envAttributesVersion" !== e11).length) {
      let t11 = await t5("ld_device");
      return o10.key = await t$(t11, e10), o10.envAttributesVersion = o10.envAttributesVersion || "1.0", o10;
    }
  }, rs = async (e10, t10, r10) => {
    let s10, n10;
    return t7(e10) ? e10 : (t9(e10) && "ld_application" !== e10.kind || re(e10) && !e10.ld_application ? s10 = await rt(t10, r10) : r10.logger.warn("Not adding ld_application environment attributes because it already exists."), t9(e10) && "ld_device" !== e10.kind || re(e10) && !e10.ld_device ? n10 = await rr(t10) : r10.logger.warn("Not adding ld_device environment attributes because it already exists."), s10 || n10) ? Y(Y(Y({}, t9(e10) ? ((e11) => {
      let { kind: t11 } = e11;
      return { kind: "multi", [t11]: K(e11, ["kind"]) };
    })(e10) : e10), s10 ? { ld_application: s10 } : {}), n10 ? { ld_device: n10 } : {}) : e10;
  }, { isLegacyUser: rn, isMultiKind: ri, isSingleKind: ra } = tE, ro = async (e10, t10, r10) => {
    let { anonymous: s10, key: n10 } = t10;
    if (s10 && !n10) {
      let s11 = await t5(e10), n11 = await t8(e10);
      t10.key = await t$(s11, r10, n11);
    }
  }, rl = async (e10, t10) => {
    await ro(e10.kind, e10, t10);
  }, rc = async (e10, t10) => {
    let { kind: r10 } = e10;
    return Promise.all(Object.entries(K(e10, ["kind"])).map(([e11, r11]) => ro(e11, r11, t10)));
  }, rd = async (e10, t10) => {
    await ro("user", e10, t10);
  }, ru = async (e10, t10) => {
    let r10 = eK(e10);
    return ra(r10) && await rl(r10, t10), ri(r10) && await rc(r10, t10), rn(r10) && await rd(r10, t10), r10;
  };
  function rh(e10, t10) {
    return { value: null != t10 ? t10 : null, variationIndex: null, reason: { kind: "ERROR", errorKind: e10 } };
  }
  function rp(e10, t10, r10) {
    return Y({ value: e10, variationIndex: null != t10 ? t10 : null }, void 0 !== r10 && { reason: r10 });
  }
  var rf = class extends tE.EventFactoryBase {
    evalEventClient(e10, t10, r10, s10, n10, i10) {
      let { trackEvents: a10, debugEventsUntilDate: o10, trackReason: l10, flagVersion: c2, version: d2, variation: u2 } = s10;
      return super.evalEvent({ addExperimentData: l10, context: n10, debugEventsUntilDate: o10, defaultVal: r10, flagKey: e10, reason: i10, trackEvents: !!a10, value: t10, variation: u2, version: null != c2 ? c2 : d2 });
    }
  };
  function rg(e10, t10) {
    let r10 = Object.keys(t10), s10 = "$flagsState", n10 = "$valid", i10 = t10[s10];
    !i10 && r10.length && e10.warn("LaunchDarkly client was initialized with bootstrap data that did not include flag metadata. Events may not be sent correctly."), false === t10[n10] && e10.warn("LaunchDarkly bootstrap data is not available because the back end could not read the flags.");
    let a10 = {};
    return r10.forEach((e11) => {
      if (e11 !== s10 && e11 !== n10) {
        let r11;
        r11 = i10 && i10[e11] ? Y({ value: t10[e11] }, i10[e11]) : { value: t10[e11], version: 0 }, a10[e11] = { version: r11.version, flag: r11 };
      }
    }), a10;
  }
  var rm = "_freshness";
  async function rv(e10, t10) {
    let r10 = t10.canonicalUnfilteredJson();
    if (r10) return tZ(e10.createHash("sha256").update(r10), "base64");
  }
  async function rx(e10, t10, r10, s10, n10) {
    let i10 = await t2(t10, r10, s10), a10 = await e10.get(`${i10}${rm}`);
    if (null != a10) try {
      let e11 = JSON.parse(a10), r11 = await rv(t10, s10);
      return void 0 === r11 || e11.contextHash !== r11 || "number" != typeof e11.timestamp || Number.isNaN(e11.timestamp) ? void 0 : e11.timestamp;
    } catch (e11) {
      null == n10 || n10.warn(`Could not read freshness data from persistent storage: ${e11.message}`);
      return;
    }
  }
  async function rj(e10, t10, r10, s10, n10) {
    let i10 = await t2(t10, r10, s10), a10 = await e10.get(i10), o10 = false;
    if (null == a10) {
      if (null == (a10 = await e10.get(s10.canonicalKey))) return;
      o10 = true;
    }
    try {
      let e11 = JSON.parse(a10);
      if (null === e11 || "object" != typeof e11) {
        null == n10 || n10.warn("Cached flag data is not a valid object");
        return;
      }
      let t11 = Object.entries(e11), r11 = t11.find(([, e12]) => null === e12 || "object" != typeof e12 || "number" != typeof e12.version);
      if (r11) {
        null == n10 || n10.warn(`Discarding cached flags due to invalid entry: ${r11[0]}`);
        return;
      }
      return { flags: t11.reduce((e12, [t12, r12]) => (e12[t12] = r12, e12), {}), storageKey: i10, fromLegacyKey: o10 };
    } catch (e11) {
      null == n10 || n10.warn(`Could not parse cached flag evaluations from persistent storage: ${e11.message}`);
      return;
    }
  }
  var rb = class e10 {
    constructor() {
      this.container = { index: [] };
    }
    static fromJson(t10) {
      let r10 = new e10();
      try {
        r10.container = JSON.parse(t10);
      } catch (e11) {
      }
      return r10;
    }
    toJson() {
      return JSON.stringify(this.container);
    }
    notice(e11, t10) {
      let r10 = this.container.index.find((t11) => t11.id === e11);
      void 0 === r10 ? this.container.index.push({ id: e11, timestamp: t10 }) : r10.timestamp = t10;
    }
    prune(e11) {
      let t10 = Math.max(e11, 0);
      return this.container.index.length > t10 ? (this.container.index.sort((e12, t11) => e12.timestamp - t11.timestamp), this.container.index.splice(0, this.container.index.length - t10)) : [];
    }
  }, ry = class {
    constructor(e10, t10, r10, s10, n10, i10, a10, o10 = () => Date.now()) {
      this.a = e10, this.Tt = t10, this.ut = r10, this.ge = s10, this.A = n10, this.g = i10, this.t = a10, this.vn = o10, this.ve = t6(this.Tt);
    }
    async init(e10, t10) {
      this.g.init(e10, t10), await this.Ot(e10);
    }
    async upsert(e10, t10, r10) {
      return !!this.g.upsert(e10, t10, r10) && (await this.Ot(e10), true);
    }
    async applyChanges(e10, t10, r10) {
      this.g.applyChanges(e10, t10, r10), await this.Ot(e10);
    }
    async loadCached(e10) {
      if (this.ge || this.ut <= 0 || !this.a.storage) return false;
      let t10 = await rj(this.a.storage, this.a.crypto, this.Tt, e10, this.t);
      if (!t10) return false;
      t10.fromLegacyKey && (await this.a.storage.set(t10.storageKey, JSON.stringify(t10.flags)), await this.a.storage.clear(e10.canonicalKey));
      let r10 = Object.entries(t10.flags).reduce((e11, [t11, r11]) => (e11[t11] = { version: r11.version, flag: r11 }, e11), {});
      return this.g.initCached(e10, r10), this.t.debug("Loaded cached flag evaluations from persistent storage"), true;
    }
    async wn(e10, t10, r10) {
      var s10;
      let n10 = await rv(this.a.crypto, t10);
      void 0 === n10 ? this.t.error("Could not serialize context for freshness tracking") : await (null == (s10 = this.a.storage) ? void 0 : s10.set(`${e10}${rm}`, JSON.stringify({ timestamp: r10, contextHash: n10 })));
    }
    async En() {
      var e10;
      if (void 0 !== this.V) return this.V;
      let t10 = await (null == (e10 = this.a.storage) ? void 0 : e10.get(await this.ve));
      if (!t10) return this.V = new rb(), this.V;
      try {
        this.V = rb.fromJson(t10), this.t.debug("Loaded context index from persistent storage");
      } catch (e11) {
        this.t.warn(`Could not load index from persistent storage: ${e11.message}`), this.V = new rb();
      }
      return this.V;
    }
    async Ot(e10) {
      var t10, r10;
      if (this.ge) return;
      let s10 = this.vn(), n10 = await this.En(), i10 = await t2(this.a.crypto, this.Tt, e10);
      this.ut > 0 && n10.notice(i10, s10);
      let a10 = n10.prune(this.ut), o10 = this.ut <= 0 || a10.some((e11) => e11.id === i10);
      if (await Promise.all(a10.flatMap((e11) => {
        var t11, r11;
        return [null == (t11 = this.a.storage) ? void 0 : t11.clear(e11.id), null == (r11 = this.a.storage) ? void 0 : r11.clear(`${e11.id}${rm}`)];
      })), await (null == (t10 = this.a.storage) ? void 0 : t10.set(await this.ve, n10.toJson())), o10) return;
      let l10 = JSON.stringify(Object.entries(this.A.getAll()).reduce((e11, [t11, r11]) => (null !== r11.flag && void 0 !== r11.flag && (e11[t11] = r11.flag), e11), {}));
      await (null == (r10 = this.a.storage) ? void 0 : r10.set(i10, l10));
      try {
        await this.wn(i10, e10, s10);
      } catch (e11) {
        this.t.warn(`Failed to store freshness data: ${e11.message}`);
      }
    }
  };
  function rw(e10, t10) {
    let r10 = [];
    return Object.entries(e10).forEach(([e11, s10]) => {
      let n10 = t10[e11];
      n10 && (function e12(t11, r11) {
        if (t11 === r11) return true;
        if (t11 && r11 && "object" == typeof t11 && "object" == typeof r11) {
          if (t11.constructor !== r11.constructor) return false;
          if (Array.isArray(t11)) {
            if ((s11 = t11.length) != r11.length) return false;
            for (n11 = s11; 0 != n11--; ) if (!e12(t11[n11], r11[n11])) return false;
            return true;
          }
          if (t11 instanceof Map && r11 instanceof Map) {
            if (t11.size !== r11.size) return false;
            for (n11 of t11.entries()) if (!r11.has(n11[0])) return false;
            for (n11 of t11.entries()) if (!e12(n11[1], r11.get(n11[0]))) return false;
            return true;
          }
          if (t11 instanceof Set && r11 instanceof Set) {
            if (t11.size !== r11.size) return false;
            for (n11 of t11.entries()) if (!r11.has(n11[0])) return false;
            return true;
          }
          if (ArrayBuffer.isView(t11) && ArrayBuffer.isView(r11)) {
            if ((s11 = t11.length) != r11.length) return false;
            for (n11 = s11; 0 != n11--; ) if (t11[n11] !== r11[n11]) return false;
            return true;
          }
          if (t11.constructor === RegExp) return t11.source === r11.source && t11.flags === r11.flags;
          if (t11.valueOf !== Object.prototype.valueOf) return t11.valueOf() === r11.valueOf();
          if (t11.toString !== Object.prototype.toString) return t11.toString() === r11.toString();
          if ((s11 = (i10 = Object.keys(t11)).length) !== Object.keys(r11).length) return false;
          for (n11 = s11; 0 != n11--; ) if (!Object.prototype.hasOwnProperty.call(r11, i10[n11])) return false;
          for (n11 = s11; 0 != n11--; ) {
            var s11, n11, i10, a10 = i10[n11];
            if (!e12(t11[a10], r11[a10])) return false;
          }
          return true;
        }
        return t11 != t11 && r11 != r11;
      })(s10, n10) || r10.push(e11);
    }), Object.keys(t10).forEach((t11) => {
      e10[t11] || r10.push(t11);
    }), r10;
  }
  var rO = class {
    constructor(e10, t10, r10, s10, n10, i10 = () => Date.now()) {
      var a10;
      let o10, l10, c2;
      this.A = (o10 = {}, { init(e11) {
        o10 = Object.entries(e11).reduce((e12, [t11, r11]) => (e12[t11] = r11, e12), {});
      }, insertOrUpdate(e11, t11) {
        o10[e11] = t11;
      }, get(e11) {
        if (Object.prototype.hasOwnProperty.call(o10, e11)) return o10[e11];
      }, getAll: () => o10, applyChanges(e11, t11) {
        "full" === t11 ? this.init(e11) : "partial" === t11 && Object.entries(e11).forEach(([e12, t12]) => {
          o10[e12] = t12;
        });
      } }), this.g = (a10 = this.A, c2 = [], { handleFlagChanges(e11, t11) {
        l10 ? c2.forEach((r11) => {
          try {
            r11(l10, e11, t11);
          } catch (e12) {
          }
        }) : n10.warn("Received a change event without an active context. Changes will not be propagated.");
      }, init(e11, t11) {
        l10 = e11;
        let r11 = a10.getAll();
        a10.init(t11);
        let s11 = rw(r11, t11);
        s11.length > 0 && this.handleFlagChanges(s11, "init");
      }, initCached(e11, t11) {
        (null == l10 ? void 0 : l10.canonicalKey) !== e11.canonicalKey && this.init(e11, t11);
      }, applyChanges(e11, t11, r11) {
        l10 = e11;
        let s11 = a10.getAll();
        if (a10.applyChanges(t11, r11), "full" === r11) {
          let e12 = rw(s11, t11);
          e12.length > 0 && this.handleFlagChanges(e12, "init");
        } else if ("partial" === r11) {
          let e12 = Object.keys(t11);
          e12.length > 0 && this.handleFlagChanges(e12, "patch");
        }
      }, upsert(e11, t11, r11) {
        if ((null == l10 ? void 0 : l10.canonicalKey) !== e11.canonicalKey) return n10.warn("Received an update for an inactive context."), false;
        let s11 = a10.get(t11);
        return (void 0 === s11 || !(s11.version >= r11.version)) && (a10.insertOrUpdate(t11, r11), this.handleFlagChanges([t11], "patch"), true);
      }, on(e11) {
        c2.push(e11);
      }, off(e11) {
        let t11 = c2.indexOf(e11);
        t11 > -1 && c2.splice(t11, 1);
      } }), this.lt = this.bn(e10, t10, r10, s10, n10, i10);
    }
    async bn(e10, t10, r10, s10, n10, i10 = () => Date.now()) {
      let a10 = await t4(e10.crypto, t10);
      return new ry(e10, a10, r10, s10, this.A, this.g, n10, i10);
    }
    get(e10) {
      return this.r && Object.prototype.hasOwnProperty.call(this.r, e10) ? this.Mt(this.r[e10]) : this.A.get(e10);
    }
    getAll() {
      return this.r ? Y(Y({}, this.A.getAll()), Object.entries(this.r).reduce((e10, [t10, r10]) => (e10[t10] = this.Mt(r10), e10), {})) : this.A.getAll();
    }
    presetFlags(e10) {
      this.A.init(e10);
    }
    setBootstrap(e10, t10) {
      this.g.init(e10, t10);
    }
    async init(e10, t10) {
      return (await this.lt).init(e10, t10);
    }
    async upsert(e10, t10, r10) {
      return (await this.lt).upsert(e10, t10, r10);
    }
    async loadCached(e10) {
      return (await this.lt).loadCached(e10);
    }
    async applyChanges(e10, t10, r10) {
      return (await this.lt).applyChanges(e10, t10, r10);
    }
    on(e10) {
      this.g.on(e10);
    }
    off(e10) {
      this.g.off(e10);
    }
    Mt(e10) {
      return { flag: { value: e10, version: 0 }, version: 0 };
    }
    setOverride(e10, t10) {
      this.r || (this.r = {}), this.r[e10] = t10, this.g.handleFlagChanges([e10], "override");
    }
    removeOverride(e10) {
      this.r && Object.prototype.hasOwnProperty.call(this.r, e10) && (delete this.r[e10], 0 === Object.keys(this.r).length && (this.r = void 0), this.g.handleFlagChanges([e10], "override"));
    }
    clearAllOverrides() {
      if (this.r) {
        let e10 = Y({}, this.r);
        this.r = void 0, this.g.handleFlagChanges(Object.keys(e10), "override");
      }
    }
    getAllOverrides() {
      if (!this.r) return {};
      let e10 = {};
      return Object.entries(this.r).forEach(([t10, r10]) => {
        e10[t10] = this.Mt(r10);
      }), e10;
    }
    getDebugOverride() {
      return { setOverride: this.setOverride.bind(this), removeOverride: this.removeOverride.bind(this), clearAllOverrides: this.clearAllOverrides.bind(this), getAllOverrides: this.getAllOverrides.bind(this) };
    }
  }, rk = "unknown hook", rE = "beforeEvaluation", rS = "afterEvaluation";
  function rC(e10, t10, r10, s10, n10) {
    try {
      return s10();
    } catch (s11) {
      return null == e10 || e10.error(`An error was encountered in "${t10}" of the "${r10}" hook: ${s11}`), n10;
    }
  }
  function rP(e10, t10) {
    try {
      return t10.getMetadata().name || rk;
    } catch (t11) {
      return e10.error("Exception thrown getting metadata for hook. Unable to get hook name."), rk;
    }
  }
  var rA = class {
    constructor(e10, t10) {
      this.t = e10, this.$ = [], this.$.push(...t10);
    }
    withEvaluation(e10, t10, r10, s10) {
      var n10;
      if (0 === this.$.length) return s10();
      let i10 = [...this.$], a10 = { flagKey: e10, context: t10, defaultValue: r10 }, o10 = (n10 = this.t, i10.map((e11) => rC(n10, rE, rP(n10, e11), () => {
        var t11, r11;
        return null != (r11 = null == (t11 = null == e11 ? void 0 : e11.beforeEvaluation) ? void 0 : t11.call(e11, a10, {})) ? r11 : {};
      }, {}))), l10 = s10();
      return (function(e11, t11, r11, s11, n11) {
        for (let i11 = t11.length - 1; i11 >= 0; i11 -= 1) {
          let a11 = t11[i11], o11 = s11[i11];
          rC(e11, rS, rP(e11, a11), () => {
            var e12, t12;
            return null != (t12 = null == (e12 = null == a11 ? void 0 : a11.afterEvaluation) ? void 0 : e12.call(a11, r11, o11, n11)) ? t12 : {};
          }, {});
        }
      })(this.t, i10, a10, o10, l10), l10;
    }
    identify(e10, t10) {
      var r10;
      let s10 = [...this.$], n10 = { context: e10, timeout: t10 }, i10 = (r10 = this.t, s10.map((e11) => rC(r10, rE, rP(r10, e11), () => {
        var t11, r11;
        return null != (r11 = null == (t11 = null == e11 ? void 0 : e11.beforeIdentify) ? void 0 : t11.call(e11, n10, {})) ? r11 : {};
      }, {})));
      return (e11) => {
        !(function(e12, t11, r11, s11, n11) {
          for (let i11 = t11.length - 1; i11 >= 0; i11 -= 1) {
            let a10 = t11[i11], o10 = s11[i11];
            rC(e12, rS, rP(e12, a10), () => {
              var e13, t12;
              return null != (t12 = null == (e13 = null == a10 ? void 0 : a10.afterIdentify) ? void 0 : e13.call(a10, r11, o10, n11)) ? t12 : {};
            }, {});
          }
        })(this.t, s10, n10, i10, e11);
      };
    }
    addHook(e10) {
      this.$.push(e10);
    }
    afterTrack(e10) {
      if (0 === this.$.length) return;
      let t10 = [...this.$];
      var r10 = this.t;
      for (let s10 = 0; s10 < t10.length; s10 += 1) {
        let n10 = t10[s10];
        rC(r10, "afterTrack", rP(r10, n10), () => {
          var t11;
          return null == (t11 = null == n10 ? void 0 : n10.afterTrack) ? void 0 : t11.call(n10, e10);
        }, void 0);
      }
    }
  }, rI = "flag-used", rR = "flag-details-changed", rD = "flag-detail-changed", rT = "client-identity-changed", rM = [rI, rR, rD, rT], rN = class {
    constructor(e10, t10) {
      this.B = [];
      let r10 = e10.filter((e11) => {
        var r11, s10;
        let n10;
        return (n10 = rM.includes(e11.type) && e11.method && "function" == typeof e11.method) || t10.warn((r11 = e11.type, s10 = e11.name, `an inspector: "${s10}" of an invalid type (${r11}) was configured`)), n10;
      });
      this.B = r10.map((e11) => {
        let r11, s10;
        return r11 = false, s10 = { method: (...n10) => {
          try {
            e11.method(...n10);
          } catch (e12) {
            var i10, a10;
            r11 || (r11 = true, t10.warn((i10 = s10.type, a10 = s10.name, `an inspector: "${a10}" of type: "${i10}" generated an exception`)));
          }
        }, type: e11.type, name: e11.name, synchronous: e11.synchronous };
      });
    }
    hasInspectors() {
      return 0 !== this.B.length;
    }
    onFlagUsed(e10, t10, r10) {
      this.B.forEach((s10) => {
        s10.type === rI && s10.method(e10, t10, r10);
      });
    }
    onFlagsChanged(e10) {
      this.B.forEach((t10) => {
        t10.type === rR && t10.method(e10);
      });
    }
    onFlagChanged(e10, t10) {
      this.B.forEach((r10) => {
        r10.type === rD && r10.method(e10, t10);
      });
    }
    onIdentityChanged(e10) {
      this.B.forEach((t10) => {
        t10.type === rT && t10.method(e10);
      });
    }
  }, rz = class {
    constructor(e10) {
      this.t = e10, this.n = /* @__PURE__ */ new Map();
    }
    on(e10, t10) {
      var r10, s10;
      if ("string" != typeof e10) {
        null == (r10 = this.t) || r10.warn("Only string event names are supported.");
        return;
      }
      this.n.has(e10) ? null == (s10 = this.n.get(e10)) || s10.push(t10) : this.n.set(e10, [t10]);
    }
    off(e10, t10) {
      let r10 = this.n.get(e10);
      if (r10) {
        if (t10) {
          let s10 = r10.filter((e11) => e11 !== t10);
          0 === s10.length ? this.n.delete(e10) : this.n.set(e10, s10);
          return;
        }
        this.n.delete(e10);
      }
    }
    Dn(e10, t10, ...r10) {
      var s10;
      try {
        e10(...r10);
      } catch (e11) {
        null == (s10 = this.t) || s10.error(`Encountered error invoking handler for "${t10}", detail: "${e11}"`);
      }
    }
    emit(e10, ...t10) {
      let r10 = this.n.get(e10);
      null == r10 || r10.forEach((r11) => this.Dn(r11, e10, ...t10));
    }
    eventNames() {
      return [...this.n.keys()];
    }
    listenerCount(e10) {
      var t10, r10;
      return null != (r10 = null == (t10 = this.n.get(e10)) ? void 0 : t10.length) ? r10 : 0;
    }
  }, { ClientMessages: rU, ErrorKinds: rL } = tE, r_ = class {
    constructor(e10, t10, r10, s10, n10, i10) {
      var a10, o10, l10, c2, d2, u2, h2, p2;
      let f2, g2, m2, v2, x2, j2, b2, y2;
      if (this.sdkKey = e10, this.autoEnvAttributes = t10, this.platform = r10, this.u = { set(e11, t11) {
        f2 = e11, g2 = t11;
      }, getContext: () => g2, getUnwrappedContext: () => f2, newIdentificationPromise() {
        let e11, t11;
        return { identifyPromise: new Promise((r11, s11) => {
          e11 = r11, t11 = s11;
        }), identifyResolve: e11, identifyReject: t11 };
      }, hasContext: () => void 0 !== g2, hasValidContext() {
        return this.hasContext() && g2.valid;
      } }, this.Ft = 15, this.T = new rf(false), this.dt = new rf(true), this.$t = false, this.Sn = (v2 = [], { execute(e11, t11 = false) {
        var r11, s11;
        let n11 = (function(e12, t12, r12 = false) {
          let s12, n12 = new Promise((r13) => {
            s12 = (s13, n13) => {
              var i12;
              try {
                null == (i12 = e12.after) || i12.call(e12, s13, n13);
              } catch (e13) {
                null == t12 || t12.error(`Error in after callback: ${e13}`);
              }
              r13(s13);
            };
          }), i11 = e12.before ? e12.before() : Promise.resolve(void 0), a11 = false;
          return { execute: () => {
            a11 && (null == t12 || t12.error(tP)), a11 = true, i11.then((t13) => {
              e12.execute(t13).then((e13) => s12({ status: "complete", result: e13 }, t13)).catch((e13) => s12({ status: "error", error: e13 }, t13));
            }).catch((e13) => {
              null == t12 || t12.error(e13), s12({ status: "error", error: e13 }, void 0);
            });
          }, shed: () => {
            a11 && (null == t12 || t12.error(tP)), a11 = true, i11.then((e13) => {
              s12({ status: "shed" }, e13);
            });
          }, promise: n12, sheddable: r12 };
        })(e11, void 0, t11);
        return m2 ? (null != (r11 = v2[v2.length - 1]) && r11.sheddable && (null == (s11 = v2.pop()) || s11.shed()), v2.push(n11)) : (m2 = n11.promise.finally(() => {
          m2 = void 0, (function e12() {
            if (!m2 && v2.length > 0) {
              let t12 = v2.shift();
              m2 = t12.promise.finally(() => {
                m2 = void 0, e12();
              }), t12.execute();
            }
          })();
        }), n11.execute()), n11.promise;
      }, pendingCount: () => v2.length }), this.we = false, !e10) throw Error("You must configure the client with a client-side SDK key");
      if (!r10.encoding) throw Error("Platform must implement Encoding because btoa is required.");
      this.e = new tQ(s10, i10), this.logger = this.e.logger, this.we = null != (a10 = null == i10 ? void 0 : i10.requiresStart) && a10, this.initialContext = null == i10 ? void 0 : i10.initialContext, this.Ee = (function(e11, t11, r11, s11 = true, n11 = "user-agent") {
        let { userAgentBase: i11, version: a11, wrapperName: o11, wrapperVersion: l11 } = t11.sdkData(), c3 = { [n11]: `${null != i11 ? i11 : "NodeJSClient"}/${a11}` };
        return s11 && (c3.authorization = e11), o11 && (c3["x-launchdarkly-wrapper"] = l11 ? `${o11}/${l11}` : o11), null != r11 && r11.value && (c3["x-launchdarkly-tags"] = r11.value), c3;
      })(this.sdkKey, this.platform.info, this.e.tags, this.e.serviceEndpoints.includeAuthorizationHeader, this.e.userAgentHeaderName), this.R = new rO(this.platform, e10, this.e.maxCachedContexts, null != (o10 = this.e.disableCache) && o10, this.e.logger);
      let w2 = null == (c2 = (l10 = this.R).getDebugOverride) ? void 0 : c2.call(l10);
      w2 && null != i10 && i10.registerDebugOverrides && i10.registerDebugOverrides(w2), this.C = ((e11, t11, r11) => {
        if (t11.sendEvents && !t11.diagnosticOptOut) return new tE.DiagnosticsManager(e11, r11, { customBaseURI: t11.serviceEndpoints.polling !== tY, customStreamURI: t11.serviceEndpoints.streaming !== tK, customEventsURI: t11.serviceEndpoints.events !== eF.DEFAULT_EVENTS, eventsCapacity: t11.capacity, eventsFlushIntervalMillis: eQ(t11.flushInterval), reconnectTimeMillis: eQ(t11.streamInitialReconnectDelay), diagnosticRecordingIntervalMillis: eQ(t11.diagnosticRecordingInterval), allAttributesPrivate: t11.allAttributesPrivate, usingSecureMode: false, bootstrapMode: false });
      })(e10, this.e, r10), this.E = ((e11, t11, r11, s11, n11) => {
        if (t11.sendEvents) return new tE.EventProcessor(G(Y({}, t11), H({ eventsCapacity: t11.capacity })), new eU(e11, t11, r11), s11, void 0, n11, false, true);
      })(e10, this.e, r10, this.Ee, this.C), this.emitter = new rz(), this.emitter.on("error", (e11, t11) => {
        this.logger.error(`error: ${t11}, context: ${JSON.stringify(e11)}`);
      }), this.R.on((e11, t11, r11) => {
        this.kn(t11, r11);
        let s11 = ej.toLDContext(e11);
        this.emitter.emit("change", s11, t11), t11.forEach((e12) => {
          this.emitter.emit(`change:${e12}`, s11);
        });
      }), this.dataManager = n10(this.R, this.e, this.Ee, this.emitter, this.C), this.isFDv2 = !!this.e.dataSystem, this.dataSystemConfig = this.e.dataSystem;
      let O2 = [...this.e.hooks];
      if (this.environmentMetadata = (d2 = this.sdkKey, u2 = this.platform, h2 = this.e, x2 = u2.info.sdkData(), h2.applicationInfo && (h2.applicationInfo.id && ((j2 = null != j2 ? j2 : {}).id = h2.applicationInfo.id), h2.applicationInfo.version && ((j2 = null != j2 ? j2 : {}).version = h2.applicationInfo.version), h2.applicationInfo.name && ((j2 = null != j2 ? j2 : {}).name = h2.applicationInfo.name), h2.applicationInfo.versionName && ((j2 = null != j2 ? j2 : {}).versionName = h2.applicationInfo.versionName)), b2 = { name: x2.userAgentBase, version: x2.version }, x2.wrapperName && (b2.wrapperName = x2.wrapperName), x2.wrapperVersion && (b2.wrapperVersion = x2.wrapperVersion), y2 = { sdk: b2, [h2.credentialType]: d2 }, j2 && (y2.application = j2), y2), this.e.getImplementationHooks(this.environmentMetadata).forEach((e11) => {
        O2.push(e11);
      }), this.N = new rA(this.logger, O2), this.Y = new rN(this.e.inspectors, this.logger), this.Y.hasInspectors() && this.N.addHook((p2 = this.Y, { getMetadata: () => ({ name: "LaunchDarkly-Inspector-Adapter" }), afterEvaluation: (e11, t11, r11) => (p2.onFlagUsed(e11.flagKey, r11, e11.context), t11), afterIdentify: (e11, t11, r11) => (p2.onIdentityChanged(e11.context), t11) })), s10.cleanOldPersistentData && null != i10 && i10.getLegacyStorageKeys && this.platform.storage) try {
        this.logger.debug("Cleaning old persistent data."), Promise.all(i10.getLegacyStorageKeys().map((e11) => {
          var t11;
          return null == (t11 = this.platform.storage) ? void 0 : t11.clear(e11);
        })).catch((e11) => {
          this.logger.error(`Error cleaning old persistent data: ${e11}`);
        }).finally(() => {
          this.logger.debug("Cleaned old persistent data.");
        });
      } catch (e11) {
        this.logger.error(`Error cleaning old persistent data: ${e11}`);
      }
    }
    allFlags() {
      return Object.entries(this.R.getAll()).reduce((e10, [t10, r10]) => (null === r10.flag || void 0 === r10.flag || r10.flag.deleted || (e10[t10] = r10.flag.value), e10), {});
    }
    async close() {
      var e10;
      await this.flush(), null == (e10 = this.E) || e10.close(), this.dataManager.close(), this.logger.debug("Closed event processor and data source.");
    }
    async flush() {
      var e10;
      try {
        await (null == (e10 = this.E) ? void 0 : e10.flush()), this.logger.debug("Successfully flushed event processor.");
      } catch (e11) {
        return this.logger.error(`Error flushing event processor: ${e11}.`), { error: e11, result: false };
      }
      return { result: true };
    }
    getContext() {
      return this.u.hasContext() ? eK(this.u.getUnwrappedContext()) : void 0;
    }
    getInternalContext() {
      return this.u.getContext();
    }
    presetFlags(e10) {
      this.R.presetFlags(e10);
    }
    start(e10) {
      var t10, r10;
      if (this.initializeResult) return Promise.resolve(this.initializeResult);
      if (this.startPromise) return this.startPromise;
      if (!this.initialContext) return this.logger.error("Initial context not set"), Promise.resolve({ status: "failed", error: Error("Initial context not set") });
      let s10 = G(Y({}, null != (t10 = null == e10 ? void 0 : e10.identifyOptions) ? t10 : {}), H({ sheddable: false }));
      if (null != e10 && e10.bootstrap && !s10.bootstrap && (s10.bootstrap = e10.bootstrap), s10.bootstrap) try {
        s10.bootstrapParsed || (s10.bootstrapParsed = rg(this.logger, s10.bootstrap)), s10.bootstrapParsed && this.presetFlags(s10.bootstrapParsed);
      } catch (e11) {
        this.logger.error("Failed to bootstrap data", e11);
      }
      return this.initializedPromise || (this.initializedPromise = new Promise((e11) => {
        this.initResolve = e11;
      })), this.startPromise = this.Rt(this.initializedPromise, null != (r10 = null == e10 ? void 0 : e10.timeout) ? r10 : 5, "start"), this.identifyResult(this.initialContext, s10), this.startPromise;
    }
    async identify(e10, t10) {
      let r10 = await this.identifyResult(e10, t10);
      if ("error" === r10.status) throw r10.error;
      if ("timeout" === r10.status) {
        let e11 = new eX(`identify timed out after ${r10.timeout} seconds.`);
        throw this.logger.error(e11.message), e11;
      }
    }
    async identifyResult(e10, t10) {
      var r10, s10;
      if (this.we && !this.startPromise) return this.logger.error("The client must be started before a context can be identified. Call start() prior to identifying a context."), { status: "error", error: Error("Identify called before start") };
      let n10 = null != (r10 = null == t10 ? void 0 : t10.timeout) ? r10 : 5, i10 = (null == t10 ? void 0 : t10.timeout) === void 0 && (null == t10 ? void 0 : t10.noTimeout) === true;
      n10 > this.Ft && this.logger.warn(`The identify function was called with a timeout greater than ${this.Ft} seconds. We recommend a timeout of less than ${this.Ft} seconds.`);
      let a10 = this.Sn.execute({ before: async () => {
        let r11 = await ru(e10, this.platform);
        this.autoEnvAttributes === e7.Enabled && (r11 = await rs(r11, this.platform, this.e));
        let s11 = ej.fromLDContext(r11);
        if (s11.valid) {
          let e11 = this.N.identify(r11, null == t10 ? void 0 : t10.timeout);
          return { context: r11, checkedContext: s11, afterIdentify: e11 };
        }
        return { context: r11, checkedContext: s11 };
      }, execute: async (e11) => {
        var r11;
        let { context: s11, checkedContext: n11 } = e11;
        if (!n11.valid) {
          let e12 = Error("Context was unspecified or had no key");
          return this.emitter.emit("error", s11, e12), Promise.reject(e12);
        }
        this.u.set(s11, n11), null == (r11 = this.E) || r11.sendEvent(this.T.identifyEvent(n11));
        let { identifyPromise: i11, identifyResolve: a11, identifyReject: o10 } = this.u.newIdentificationPromise();
        return this.logger.debug(`Identifying ${JSON.stringify(n11)}`), await this.dataManager.identify(a11, o10, n11, t10), i11;
      }, after: async (e11, t11) => {
        var r11, s11, n11;
        "complete" === e11.status ? null == (r11 = null == t11 ? void 0 : t11.afterIdentify) || r11.call(t11, { status: "completed" }) : "shed" === e11.status ? null == (s11 = null == t11 ? void 0 : t11.afterIdentify) || s11.call(t11, { status: "shed" }) : "error" === e11.status && (null == (n11 = null == t11 ? void 0 : t11.afterIdentify) || n11.call(t11, { status: "error" }));
      } }, null != (s10 = null == t10 ? void 0 : t10.sheddable) && s10).then((e11) => {
        if ("error" === e11.status) {
          let t11 = { status: "error", error: e11.error };
          return this.maybeSetInitializationResult({ status: "failed", error: e11.error }), t11;
        }
        return "shed" === e11.status ? { status: "shed" } : (this.maybeSetInitializationResult({ status: "complete" }), { status: "completed" });
      });
      return i10 ? a10 : Promise.race([a10, new Promise((e11) => {
        setTimeout(() => {
          e11({ status: "timeout", timeout: n10 });
        }, 1e3 * n10);
      })]);
    }
    maybeSetInitializationResult(e10) {
      void 0 === this.initializeResult && (this.initializeResult = e10, this.emitter.emit("ready"), "complete" === e10.status && this.emitter.emit("initialized"), this.initResolve && (this.initResolve(e10), this.initResolve = void 0));
    }
    waitForInitialization(e10) {
      var t10;
      let r10 = null != (t10 = null == e10 ? void 0 : e10.timeout) ? t10 : 5;
      return this.initializeResult ? Promise.resolve(this.initializeResult) : (this.initializedPromise || this.initializedPromise || (this.initializedPromise = new Promise((e11) => {
        this.initResolve = e11;
      })), this.Rt(this.initializedPromise, r10));
    }
    Rt(e10, t10, r10 = "waitForInitialization") {
      let s10 = eY(t10, r10);
      return Promise.race([e10.then((e11) => (s10.cancel(), e11)), s10.promise.then(() => ({ status: "complete" })).catch(() => ({ status: "timeout" }))]).catch((e11) => {
        var t11;
        return null == (t11 = this.logger) || t11.error(e11.message), { status: "failed", error: e11 };
      });
    }
    on(e10, t10) {
      this.emitter.on(e10, t10);
    }
    off(e10, t10) {
      this.emitter.off(e10, t10);
    }
    track(e10, t10, r10) {
      var s10, n10;
      this.u.hasValidContext() ? (void 0 === r10 || ec.Number.is(r10) || null == (s10 = this.logger) || s10.warn(rU.invalidMetricValue(typeof r10)), null == (n10 = this.E) || n10.sendEvent(this.e.trackEventModifier(this.T.customEvent(e10, this.u.getContext(), t10, r10))), this.N.afterTrack({ key: e10, context: this.u.getUnwrappedContext(), data: t10, metricValue: r10 })) : this.logger.warn(rU.MissingContextKeyNoEvent);
    }
    ht(e10, t10, r10, s10) {
      var n10, i10, a10, o10, l10;
      let c2 = this.u.hasContext();
      c2 || null == (n10 = this.logger) || n10.warn("Flag evaluation called before client is fully initialized, data from this evaulation could be stale.");
      let d2 = this.u.getContext(), u2 = this.R.get(e10);
      if (void 0 === u2 || u2.flag.deleted) {
        let r11 = null != t10 ? t10 : null;
        return null == (i10 = this.logger) || i10.warn(`Unknown feature flag "${e10}"; returning default value ${r11}.`), c2 && (null == (a10 = this.E) || a10.sendEvent(this.T.unknownFlagEvent(e10, r11, d2))), rh(rL.FlagNotFound, t10);
      }
      let { reason: h2, value: p2, variation: f2, prerequisites: g2 } = u2.flag;
      if (s10) {
        let [n11, i11] = s10(p2);
        if (!n11) {
          c2 && (null == (o10 = this.E) || o10.sendEvent(r10.evalEventClient(e10, t10, t10, u2.flag, d2, h2)));
          let s11 = new eV(`Wrong type "${i11}" for feature flag "${e10}"; returning default value`);
          return this.emitter.emit("error", this.u.getUnwrappedContext(), s11), rh(rL.WrongType, t10);
        }
      }
      let m2 = rp(p2, f2, h2);
      return null == p2 && (this.logger.debug("Result value is null. Providing default value."), m2.value = t10), null == g2 || g2.forEach((e11) => {
        this.ht(e11, void 0, this.T);
      }), c2 && (null == (l10 = this.E) || l10.sendEvent(r10.evalEventClient(e10, p2, t10, u2.flag, d2, h2))), m2;
    }
    variation(e10, t10) {
      let { value: r10 } = this.N.withEvaluation(e10, this.u.getUnwrappedContext(), t10, () => this.ht(e10, t10, this.T));
      return r10;
    }
    variationDetail(e10, t10) {
      return this.N.withEvaluation(e10, this.u.getUnwrappedContext(), t10, () => this.ht(e10, t10, this.dt));
    }
    H(e10, t10, r10, s10) {
      return this.N.withEvaluation(e10, this.u.getUnwrappedContext(), t10, () => this.ht(e10, t10, r10, s10));
    }
    boolVariation(e10, t10) {
      return this.H(e10, t10, this.T, (e11) => [ec.Boolean.is(e11), ec.Boolean.getType()]).value;
    }
    jsonVariation(e10, t10) {
      return this.variation(e10, t10);
    }
    numberVariation(e10, t10) {
      return this.H(e10, t10, this.T, (e11) => [ec.Number.is(e11), ec.Number.getType()]).value;
    }
    stringVariation(e10, t10) {
      return this.H(e10, t10, this.T, (e11) => [ec.String.is(e11), ec.String.getType()]).value;
    }
    boolVariationDetail(e10, t10) {
      return this.H(e10, t10, this.dt, (e11) => [ec.Boolean.is(e11), ec.Boolean.getType()]);
    }
    numberVariationDetail(e10, t10) {
      return this.H(e10, t10, this.dt, (e11) => [ec.Number.is(e11), ec.Number.getType()]);
    }
    stringVariationDetail(e10, t10) {
      return this.H(e10, t10, this.dt, (e11) => [ec.String.is(e11), ec.String.getType()]);
    }
    jsonVariationDetail(e10, t10) {
      return this.variationDetail(e10, t10);
    }
    addHook(e10) {
      this.N.addHook(e10);
    }
    setEventSendingEnabled(e10, t10) {
      var r10, s10, n10, i10;
      this.$t !== e10 && (this.$t = e10, e10 ? (this.logger.debug("Starting event processor"), null == (r10 = this.E) || r10.start()) : t10 ? (null == (s10 = this.logger) || s10.debug("Flushing event processor before disabling."), this.flush().then(() => {
        var e11, t11;
        this.$t || (null == (e11 = this.logger) || e11.debug("Stopping event processor."), null == (t11 = this.E) || t11.close());
      })) : (null == (n10 = this.logger) || n10.debug("Stopping event processor."), null == (i10 = this.E) || i10.close()));
    }
    sendEvent(e10) {
      var t10;
      null == (t10 = this.E) || t10.sendEvent(e10);
    }
    kn(e10, t10) {
      if (!this.Y.hasInspectors()) return;
      let r10 = {};
      e10.forEach((e11) => {
        let t11 = this.R.get(e11);
        if (null != t11 && t11.flag && !t11.flag.deleted) {
          let { reason: s10, value: n10, variation: i10 } = t11.flag;
          r10[e11] = rp(n10, i10, s10);
        } else r10[e11] = { value: void 0, variationIndex: null };
      }), "init" === t10 ? this.Y.onFlagsChanged(r10) : "patch" === t10 && Object.entries(r10).forEach(([e11, t11]) => {
        this.Y.onFlagChanged(e11, t11);
      });
    }
  };
  function rF(e10) {
    return { polling: () => ({ pathGet: (t10, r10) => `/sdk/evalx/${e10}/contexts/${ts(r10, t10)}`, pathReport: (t10, r10) => `/sdk/evalx/${e10}/context`, pathPost(e11, t10) {
      throw Error("Post for FDv1 unsupported.");
    }, pathPing(e11, t10) {
      throw Error("Ping for polling unsupported.");
    } }), streaming: () => ({ pathGet: (t10, r10) => `/eval/${e10}/${ts(r10, t10)}`, pathReport: (t10, r10) => `/eval/${e10}`, pathPost(e11, t10) {
      throw Error("Post for FDv1 unsupported.");
    }, pathPing: (t10, r10) => `/ping/${e10}` }) };
  }
  function rW(e10, t10 = () => Date.now()) {
    let r10 = "CLOSED", s10 = t10(), n10;
    function i10() {
      return { state: r10, stateSince: s10, lastError: n10 };
    }
    function a10(n11, o10 = false) {
      let l10 = "INTERRUPTED" === n11 && "INITIALIZING" === r10 ? "INITIALIZING" : n11, c2 = r10 !== l10;
      c2 && (r10 = l10, s10 = t10()), (c2 || o10) && e10.emit("dataSourceStatus", i10());
    }
    return { get status() {
      return i10();
    }, requestStateUpdate(e11) {
      a10(e11);
    }, reportError(e11, r11, s11, i11 = false) {
      n10 = { kind: e11, message: r11, statusCode: s11, time: t10() }, a10(i11 ? "INTERRUPTED" : "CLOSED", true);
    } };
  }
  function rB(e10) {
    null == e10 || e10.debug("Poll completed after the processor was closed. Skipping processing.");
  }
  var rG = class {
    constructor(e10, t10, r10, s10, n10) {
      this.Cn = e10, this.In = t10, this.Pn = r10, this.m = s10, this.t = n10, this.h = false;
    }
    async be() {
      var e10, t10, r10, s10, n10, i10, a10;
      if (this.h) return;
      let o10 = (e11) => {
        var t11, r11, s11;
        null == (t11 = this.t) || t11.error("Polling received invalid data"), null == (r11 = this.t) || r11.debug(`Invalid JSON follows: ${e11}`), null == (s11 = this.m) || s11.call(this, new ek(e2.InvalidData, "Malformed JSON data in polling response"));
      };
      null == (e10 = this.t) || e10.debug("Polling LaunchDarkly for feature flag updates");
      let l10 = Date.now();
      try {
        let e11 = await this.Cn.requestPayload();
        try {
          if (this.h) return void rB(this.t);
          let s11 = JSON.parse(e11);
          try {
            null == (t10 = this.Pn) || t10.call(this, s11);
          } catch (e12) {
            null == (r10 = this.t) || r10.error(`Exception from data handler: ${e12}`);
          }
        } catch (t11) {
          o10(e11);
        }
      } catch (e11) {
        if (this.h) return void rB(this.t);
        if (void 0 !== e11.status && !eJ(e11.status)) {
          null == (s10 = this.t) || s10.error(e$(e11, "polling request")), null == (n10 = this.m) || n10.call(this, new ek(e2.ErrorResponse, e11.message, e11.status));
          return;
        }
        null == (i10 = this.t) || i10.error(e$(e11, "polling request", "will retry"));
      }
      let c2 = Date.now() - l10, d2 = Math.max(1e3 * this.In - c2, 0);
      null == (a10 = this.t) || a10.debug("Elapsed: %d ms, sleeping for %d ms", c2, d2), this.Nt = setTimeout(() => {
        this.be();
      }, d2);
    }
    start() {
      this.be();
    }
    stop() {
      this.Nt && (clearTimeout(this.Nt), this.Nt = void 0), this.h = true;
    }
    close() {
      this.stop();
    }
  };
  function rH(e10) {
    null == e10 || e10.debug("Ping completed after processor was closed. Skipping processing.");
  }
  var rq = class {
    constructor(e10, t10, r10, s10, n10, i10, a10, o10, l10) {
      var c2;
      let d2;
      this.xn = e10, this.Ut = t10, this.n = r10, this.z = s10, this.Ln = i10, this.C = a10, this.m = o10, this.t = l10, this.h = false, d2 = t10.useReport && !s10.getEventSourceCapabilities().customMethod ? t10.paths.pathPing(n10, e10) : t10.useReport ? t10.paths.pathReport(n10, e10) : t10.paths.pathGet(n10, e10);
      let u2 = [...null != (c2 = t10.queryParameters) ? c2 : []];
      this.Ut.withReasons && u2.push({ key: "withReasons", value: "true" }), this.z = s10, this.De = Y({}, t10.baseHeaders), this.t = l10, this.An = eB(t10.serviceEndpoints, d2, u2);
    }
    Se() {
      this.ft = Date.now();
    }
    zt(e10) {
      this.ft && this.C && this.C.recordStreamInit(this.ft, !e10, Date.now() - this.ft), this.ft = void 0;
    }
    Tn(e10) {
      var t10, r10, s10;
      return !(function({ status: e11 }) {
        return !e11 || eJ(e11);
      })(e10) ? (this.zt(false), null == (t10 = this.m) || t10.call(this, new eE(e2.ErrorResponse, e10.message, e10.status, false)), null == (r10 = this.t) || r10.error(e$(e10, "streaming request")), false) : (null == (s10 = this.t) || s10.warn(e$(e10, "streaming request", "will retry")), this.zt(false), this.Se(), true);
    }
    start() {
      let e10;
      this.Se(), this.Ut.useReport ? (this.De["content-type"] = "application/json", e10 = { method: "REPORT", body: this.xn }) : e10 = {};
      let t10 = this.z.createEventSource(this.An, G(Y({ headers: this.De }, e10), H({ errorFilter: (e11) => this.Tn(e11), initialRetryDelayMillis: this.Ut.initialRetryDelayMillis, readTimeoutMillis: 3e5, retryResetIntervalMillis: 6e4 })));
      this.ke = t10, t10.onclose = () => {
        var e11;
        null == (e11 = this.t) || e11.info("Closed LaunchDarkly stream connection");
      }, t10.onerror = () => {
      }, t10.onopen = () => {
        var e11;
        null == (e11 = this.t) || e11.info("Opened LaunchDarkly stream connection");
      }, t10.onretrying = (e11) => {
        var t11;
        null == (t11 = this.t) || t11.info(`Will retry stream connection in ${e11.delayMillis} milliseconds`);
      }, this.n.forEach(({ deserializeData: e11, processJson: r10 }, s10) => {
        t10.addEventListener(s10, (t11) => {
          var n10, i10, a10, o10, l10;
          if (this.h) return void (null == (a10 = this.t) || a10.debug(`Received ${s10} event after processor was closed. Skipping processing.`));
          if (null == (n10 = this.t) || n10.debug(`Received ${s10} event`), null != t11 && t11.data) {
            this.zt(true);
            let { data: n11 } = t11, i11 = e11(n11);
            if (!i11) return void (o10 = this.t, l10 = this.m, null == o10 || o10.error(`Stream received invalid data in "${s10}" message`), null == o10 || o10.debug(`Invalid JSON follows: ${n11}`), null == l10 || l10(new eE(e2.InvalidData, "Malformed JSON data in event stream")));
            r10(i11);
          } else null == (i10 = this.m) || i10.call(this, new eE(e2.InvalidData, "Unexpected payload from event stream"));
        });
      }), t10.addEventListener("ping", async () => {
        var e11, t11, r10, s10, n10, i10, a10;
        null == (e11 = this.t) || e11.debug("Got PING, going to poll LaunchDarkly for feature flag updates");
        try {
          let e12 = await this.Ln.requestPayload();
          try {
            if (this.h) return void rH(this.t);
            let s11 = JSON.parse(e12);
            try {
              null == (t11 = this.n.get("put")) || t11.processJson(s11);
            } catch (e13) {
              null == (r10 = this.t) || r10.error(`Exception from data handler: ${e13}`);
            }
          } catch (t12) {
            null == (s10 = this.t) || s10.error("Polling after ping received invalid data"), null == (n10 = this.t) || n10.debug(`Invalid JSON follows: ${e12}`), null == (i10 = this.m) || i10.call(this, new ek(e2.InvalidData, "Malformed JSON data in ping polling response"));
          }
        } catch (e12) {
          if (this.h) return void rH(this.t);
          null == (a10 = this.m) || a10.call(this, new ek(e2.ErrorResponse, e12.message, e12.status));
        }
      });
    }
    stop() {
      var e10;
      null == (e10 = this.ke) || e10.close(), this.ke = void 0, this.h = true;
    }
    close() {
      this.stop();
    }
  }, rV = class {
    constructor(e10, t10, r10, s10, n10, i10, a10, o10, l10) {
      var c2, d2;
      this.platform = e10, this.flagManager = t10, this.credential = r10, this.config = s10, this.getPollingPaths = n10, this.getStreamingPaths = i10, this.baseHeaders = a10, this.emitter = o10, this.diagnosticsManager = l10, this.closed = false, this.logger = s10.logger, this.dataSourceStatusManager = rW(o10), this.q = (c2 = this.dataSourceStatusManager, d2 = this.config.logger, { async handlePut(e11, r11) {
        d2.debug(`Got PUT: ${Object.keys(r11)}`);
        let s11 = Object.entries(r11).reduce((e12, [t11, r12]) => (e12[t11] = { version: r12.version, flag: r12 }, e12), {});
        await t10.init(e11, s11), c2.requestStateUpdate("VALID");
      }, async handlePatch(e11, r11) {
        d2.debug(`Got PATCH ${JSON.stringify(r11, null, 2)}`), t10.upsert(e11, r11.key, { version: r11.version, flag: r11 });
      }, async handleDelete(e11, r11) {
        d2.debug(`Got DELETE ${JSON.stringify(r11, null, 2)}`), t10.upsert(e11, r11.key, { version: r11.version, flag: G(Y({}, r11), H({ deleted: true, flagVersion: 0, value: void 0, variation: 0, trackEvents: false })) });
      }, handleStreamingError(e11) {
        c2.reportError(e11.kind, e11.message, e11.code, e11.recoverable);
      }, handlePollingError(e11) {
        c2.reportError(e11.kind, e11.message, e11.status, e11.recoverable);
      } });
    }
    setConnectionParams(e10) {
      this.On = e10;
    }
    createPollingProcessor(e10, t10, r10, s10, n10) {
      let i10 = new rG(r10, this.config.pollInterval, async (e11) => {
        await this.q.handlePut(t10, e11), null == s10 || s10();
      }, (t11) => {
        this.emitter.emit("error", e10, t11), this.q.handlePollingError(t11), null == n10 || n10(t11);
      }, this.logger);
      this.updateProcessor = this.Ce(i10, this.dataSourceStatusManager);
    }
    createStreamingProcessor(e10, t10, r10, s10, n10) {
      var i10;
      let a10 = new rq(JSON.stringify(e10), { credential: this.credential, serviceEndpoints: this.config.serviceEndpoints, paths: this.getStreamingPaths(), baseHeaders: this.baseHeaders, initialRetryDelayMillis: 1e3 * this.config.streamInitialReconnectDelay, withReasons: this.config.withReasons, useReport: this.config.useReport, queryParameters: null == (i10 = this.On) ? void 0 : i10.queryParameters }, this.createStreamListeners(t10, s10), this.platform.requests, this.platform.encoding, r10, this.diagnosticsManager, (t11) => {
        this.emitter.emit("error", e10, t11), this.q.handleStreamingError(t11), null == n10 || n10(t11);
      }, this.logger);
      this.updateProcessor = this.Ce(a10, this.dataSourceStatusManager);
    }
    createStreamListeners(e10, t10) {
      let r10 = /* @__PURE__ */ new Map();
      return r10.set("put", { deserializeData: JSON.parse, processJson: async (r11) => {
        await this.q.handlePut(e10, r11), null == t10 || t10();
      } }), r10.set("patch", { deserializeData: JSON.parse, processJson: async (t11) => {
        this.q.handlePatch(e10, t11);
      } }), r10.set("delete", { deserializeData: JSON.parse, processJson: async (t11) => {
        this.q.handleDelete(e10, t11);
      } }), r10;
    }
    Ce(e10, t10) {
      return { start: () => {
        t10.requestStateUpdate("INITIALIZING"), e10.start();
      }, stop: () => {
        e10.stop(), t10.requestStateUpdate("CLOSED");
      }, close: () => {
        e10.close(), t10.requestStateUpdate("CLOSED");
      } };
    }
    close() {
      var e10;
      null == (e10 = this.updateProcessor) || e10.close(), this.closed = true;
    }
  }, rX = { foreground: "foregroundMode", background: "backgroundMode" }, rJ = [{ conditions: { networkAvailable: false }, mode: "offline" }, { conditions: {}, mode: { configured: "foreground" } }];
  function rY(e10, t10, r10, s10) {
    return { type: "changeSet", payload: e10, fdv1Fallback: t10, environmentId: r10, freshness: s10 };
  }
  function rK(e10, t10) {
    return { type: "status", state: "interrupted", errorInfo: e10, fdv1Fallback: t10 };
  }
  function rQ() {
    return { type: "status", state: "shutdown", fdv1Fallback: false };
  }
  function rZ(e10, t10) {
    return { type: "status", state: "terminal_error", errorInfo: e10, fdv1Fallback: t10 };
  }
  function r$(e10, t10) {
    return { type: "status", state: "goodbye", reason: e10, fdv1Fallback: t10 };
  }
  function r0(e10) {
    return { kind: e2.ErrorResponse, message: `Unexpected status code: ${e10}`, statusCode: e10, time: Date.now() };
  }
  function r1(e10) {
    return { kind: e2.NetworkError, message: e10, time: Date.now() };
  }
  function r3(e10) {
    return { kind: e2.InvalidData, message: e10, time: Date.now() };
  }
  function r4(e10) {
    return { kind: e2.Unknown, message: e10, time: Date.now() };
  }
  async function r8(e10) {
    let { storage: t10, crypto: r10, environmentNamespace: s10, context: n10, logger: i10 } = e10;
    if (!t10) return null == i10 || i10.debug("No storage available for cache initializer"), rY({ version: 0, type: "none", updates: [] }, false);
    let a10 = await rj(t10, r10, s10, n10, i10);
    if (!a10) return null == i10 || i10.debug("Cache miss for context"), rY({ version: 0, type: "none", updates: [] }, false);
    let o10 = { version: 0, type: "full", updates: Object.entries(a10.flags).map(([e11, t11]) => ({ kind: "flag-eval", key: e11, version: t11.version, object: (function(e12) {
      let { version: t12 } = e12;
      return K(e12, ["version"]);
    })(t11) })) }, l10 = await rx(t10, r10, s10, n10, i10);
    return null == i10 || i10.debug("Loaded cached flag evaluations via cache initializer"), rY(o10, false, void 0, l10);
  }
  function r5(e10, t10, r10, s10, n10, i10, a10, o10) {
    let l10 = Y({}, i10), c2, d2 = "GET", u2;
    return o10 ? (d2 = "POST", l10["content-type"] = "application/json", c2 = e10, u2 = r10.pathPost(n10, e10)) : u2 = r10.pathGet(n10, e10), { async poll(e11) {
      let r11 = [...null != a10 ? a10 : []];
      e11 && r11.push({ key: "basis", value: e11 });
      let n11 = eG(t10, u2, r11), i11 = await s10.fetch(n11, { method: d2, headers: l10, body: c2 }), o11 = 304 === i11.status ? null : await i11.text();
      return { status: i11.status, headers: i11.headers, body: o11 };
    } };
  }
  function r6(e10) {
    return e10;
  }
  async function r2(e10, t10, r10) {
    var s10, n10, i10;
    let a10 = false, o10;
    try {
      let s11, l10, c2 = await e10.poll(t10);
      if (s11 = c2.headers.get("x-ld-fd-fallback"), a10 = null !== s11 && "true" === s11.toLowerCase(), n10 = c2.headers, o10 = null != (i10 = n10.get("x-ld-envid")) ? i10 : void 0, 304 === c2.status) return rY({ version: 0, type: "none", updates: [] }, a10, o10);
      if (c2.status < 200 || c2.status >= 300) {
        let e11 = r0(c2.status);
        return null == r10 || r10.error(`Polling request failed with HTTP error: ${c2.status}`), c2.status <= 0 || eJ(c2.status) ? rK(e11, a10) : rZ(e11, a10);
      }
      if (!c2.body) {
        let e11 = r3("Empty response body");
        return null == r10 || r10.error("Polling request received empty response body"), rK(e11, a10);
      }
      try {
        l10 = JSON.parse(c2.body);
      } catch (t11) {
        let e11 = r3("Malformed JSON data in polling response");
        return null == r10 || r10.error("Polling request received malformed data"), rK(e11, a10);
      }
      if (!Array.isArray(l10.events)) {
        let e11 = r3("Invalid polling response: missing or invalid events array");
        return null == r10 || r10.error("Polling response does not contain a valid events array"), rK(e11, a10);
      }
      return (function(e11, t11, r11, s12) {
        let n11 = tE.createProtocolHandler({ "flag-eval": r6 }, s12), i11;
        if (e11.forEach((e12) => {
          if (i11) return;
          let a12 = n11.processEvent(e12);
          switch (a12.type) {
            case "payload":
              i11 = rY(a12.payload, t11, r11);
              break;
            case "goodbye":
              i11 = r$(a12.reason, t11);
              break;
            case "serverError": {
              let e13 = r4(a12.reason);
              null == s12 || s12.error(`Server error during polling: ${a12.reason}`), i11 = rK(e13, t11);
              break;
            }
            case "error":
              if ("MISSING_PAYLOAD" === a12.kind || "PROTOCOL_ERROR" === a12.kind) {
                let e13 = r3(a12.message);
                null == s12 || s12.warn(`Protocol error during polling: ${a12.message}`), i11 = rK(e13, t11);
              } else null == s12 || s12.warn(a12.message);
          }
        }), i11) return i11;
        let a11 = r4("Unexpected end of polling response");
        return null == s12 || s12.error("Unexpected end of polling response"), rK(a11, t11);
      })(l10.events, a10, o10, r10);
    } catch (t11) {
      let e11 = null != (s10 = null == t11 ? void 0 : t11.message) ? s10 : String(t11);
      return null == r10 || r10.error(`Polling request failed with network error: ${e11}`), rK(r1(e11), a10);
    }
  }
  var r7 = /* @__PURE__ */ Symbol("shutdown");
  function r9() {
    let e10 = [], t10 = [];
    return { put(r10) {
      let s10 = t10.shift();
      s10 ? s10(r10) : e10.push(r10);
    }, take: () => e10.length > 0 ? Promise.resolve(e10.shift()) : new Promise((e11) => {
      t10.push(e11);
    }) };
  }
  function se(e10, t10) {
    var r10, s10;
    let n10 = null != (r10 = null == t10 ? void 0 : t10.isFDv1Fallback) && r10, i10 = null != (s10 = null == t10 ? void 0 : t10.initialState) ? s10 : n10 ? "blocked" : "available";
    return { factory: e10, isFDv1Fallback: n10, state: i10 };
  }
  var st = ["server-intent", "put-object", "delete-object", "payload-transferred", "goodbye", "error", "heart-beat"];
  function sr(e10, t10) {
    var r10, s10;
    return null != t10 && t10.pollingBaseUri || null != t10 && t10.streamingBaseUri ? new eF(null != (r10 = t10.streamingBaseUri) ? r10 : e10.serviceEndpoints.streaming, null != (s10 = t10.pollingBaseUri) ? s10 : e10.serviceEndpoints.polling, e10.serviceEndpoints.events, e10.serviceEndpoints.analyticsEventPath, e10.serviceEndpoints.diagnosticEventPath, e10.serviceEndpoints.includeAuthorizationHeader, e10.serviceEndpoints.payloadFilterKey) : e10.serviceEndpoints;
  }
  function ss(e10, t10) {
    if (!(null != t10 && t10.pollingBaseUri)) return e10.requestor;
    let r10 = sr(e10, t10);
    return r5(e10.plainContextString, r10, e10.polling.paths, e10.requests, e10.encoding, e10.baseHeaders, e10.queryParams);
  }
  function sn(e10, t10, r10) {
    var s10, n10;
    let i10 = sr(t10, e10.endpoints), a10 = ss(t10, e10.endpoints), o10 = t10.streaming.paths.pathGet(t10.encoding, t10.plainContextString);
    return (function(e11) {
      let t11 = r9(), r11 = tE.createProtocolHandler({ "flag-eval": r6 }, e11.logger), s11 = Y({}, e11.headers);
      function n11() {
        var t12;
        let r12 = [...e11.parameters], s12 = null == (t12 = e11.selectorGetter) ? void 0 : t12.call(e11);
        return s12 && r12.push({ key: "basis", value: encodeURIComponent(s12) }), eB(e11.serviceEndpoints, e11.streamUriPath, r12);
      }
      let i11, a11, o11 = false, l10 = false, c2 = false;
      function d2() {
        a11 = Date.now();
      }
      function u2(t12) {
        a11 && e11.diagnosticsManager && e11.diagnosticsManager.recordStreamInit(a11, !t12, Date.now() - a11), a11 = void 0;
      }
      return { start() {
        if (l10 || c2) return;
        l10 = true, d2();
        let a12 = e11.requests.createEventSource(n11(), { headers: s11, errorFilter: (r12) => {
          var s12, n12, i12, a13, l11, c3;
          return (null == (s12 = r12.headers) ? void 0 : s12["x-ld-fd-fallback"]) === "true" ? (o11 = true, u2(false), t11.put(rZ(r0(null != (n12 = r12.status) ? n12 : 0), true)), false) : !(function({ status: e12 }) {
            return !e12 || eJ(e12);
          })(r12) ? (null == (i12 = e11.logger) || i12.error(e$(r12, "streaming request")), u2(false), t11.put(rZ(r0(null != (a13 = r12.status) ? a13 : 0), o11)), false) : (null == (l11 = e11.logger) || l11.warn(e$(r12, "streaming request", "will retry")), u2(false), d2(), t11.put(rK(r0(null != (c3 = r12.status) ? c3 : 0), o11)), true);
        }, initialRetryDelayMillis: e11.initialRetryDelayMillis, readTimeoutMillis: 3e5, retryResetIntervalMillis: 6e4, urlBuilder: n11 });
        i11 = a12, st.forEach((s12) => {
          a12.addEventListener(s12, (n12) => {
            let i12;
            if (c2) {
              null == (a13 = e11.logger) || a13.debug(`Received ${s12} event after processor was closed. Skipping.`);
              return;
            }
            if (!(null != n12 && n12.data)) {
              "error" !== s12 && (null == (l11 = e11.logger) || l11.warn(`Event from EventStream missing data for "${s12}".`));
              return;
            }
            null == (d3 = e11.logger) || d3.debug(`Received ${s12} event`);
            try {
              i12 = JSON.parse(n12.data);
            } catch (r12) {
              null == (h2 = e11.logger) || h2.error(`Stream received data that was unable to be parsed in "${s12}" message`), null == (p2 = e11.logger) || p2.debug(`Data follows: ${n12.data}`), t11.put(rK(r3("Malformed JSON in EventStream"), o11));
              return;
            }
            var a13, l11, d3, h2, p2, f2 = r11.processEvent({ event: s12, data: i12 });
            switch (f2.type) {
              case "payload":
                u2(true), t11.put(rY(f2.payload, o11));
                break;
              case "goodbye":
                t11.put(r$(f2.reason, o11));
                break;
              case "serverError":
                t11.put(rK(r4(f2.reason), o11));
                break;
              case "error":
                ("MISSING_PAYLOAD" === f2.kind || "PROTOCOL_ERROR" === f2.kind) && t11.put(rK(r3(f2.message), o11));
            }
          });
        }), a12.addEventListener("ping", async () => {
          var r12, s12, n12, i12, a13, l11, d3;
          if (c2) {
            null == (r12 = e11.logger) || r12.debug("Ping received after processor was closed. Skipping.");
            return;
          }
          if (null == (s12 = e11.logger) || s12.debug("Got PING, going to poll LaunchDarkly for feature flag updates"), !e11.pingHandler) {
            null == (n12 = e11.logger) || n12.warn("Ping event received but no ping handler configured.");
            return;
          }
          try {
            let r13 = await e11.pingHandler.handlePing();
            if (c2) {
              null == (i12 = e11.logger) || i12.debug("Ping completed after processor was closed. Skipping processing.");
              return;
            }
            t11.put(r13);
          } catch (r13) {
            if (c2) return;
            null == (l11 = e11.logger) || l11.error(`Error handling ping: ${null != (a13 = null == r13 ? void 0 : r13.message) ? a13 : r13}`), t11.put(rK(r1(null != (d3 = null == r13 ? void 0 : r13.message) ? d3 : "Error during ping poll"), o11));
          }
        }), a12.onclose = () => {
          var t12;
          null == (t12 = e11.logger) || t12.info("Closed LaunchDarkly stream connection");
        }, a12.onerror = (e12) => {
          var r12;
          c2 || e12 && "number" == typeof e12.status || t11.put(rK(r1(null != (r12 = null == e12 ? void 0 : e12.message) ? r12 : "IO Error"), o11));
        }, a12.onopen = () => {
          var t12;
          null == (t12 = e11.logger) || t12.info("Opened LaunchDarkly stream connection"), r11.reset();
        }, a12.onretrying = (t12) => {
          var r12;
          null == (r12 = e11.logger) || r12.info(`Will retry stream connection in ${t12.delayMillis} milliseconds`);
        };
      }, close() {
        c2 || (c2 = true, null == i11 || i11.close(), i11 = void 0, t11.put(rQ()));
      }, takeResult: () => t11.take() };
    })({ requests: t10.requests, serviceEndpoints: i10, streamUriPath: o10, parameters: t10.queryParams, selectorGetter: r10, headers: t10.baseHeaders, initialRetryDelayMillis: (null != (s10 = e10.initialReconnectDelay) ? s10 : t10.streaming.initialReconnectDelaySeconds) * 1e3, logger: t10.logger, pingHandler: (n10 = t10.logger, { handlePing: () => r2(a10, r10(), n10) }) });
  }
  function si(e10, t10, r10) {
    let s10, n10, i10 = false, a10 = new Promise((e11) => {
      s10 = e11;
    });
    function o10() {
      let r11;
      n10 || i10 || (n10 = { promise: (r11 = eY(e10 / 1e3, `${t10} condition`)).promise.then(() => new Promise(() => {
      }), () => t10), cancel: r11.cancel }).promise.then((e11) => {
        n10 = void 0, null == s10 || s10(e11);
      });
    }
    function l10() {
      null == n10 || n10.cancel(), n10 = void 0;
    }
    return r10 || o10(), { promise: a10, inform(e11) {
      i10 || null == r10 || r10(e11, { start: o10, cancel: l10 });
    }, close() {
      i10 = true, l10();
    } };
  }
  function sa(e10) {
    return si(e10, "fallback", (e11, { start: t10, cancel: r10 }) => {
      "changeSet" === e11.type ? r10() : "status" === e11.type && "interrupted" === e11.state && t10();
    });
  }
  function so(e10) {
    return { promise: 0 === e10.length ? void 0 : Promise.race(e10.map((e11) => e11.promise)), inform(t10) {
      e10.forEach((e11) => e11.inform(t10));
    }, close() {
      e10.forEach((e11) => e11.close());
    } };
  }
  var sl = "[FDv2DataManagerBase]";
  function sc() {
    return "u" > typeof document;
  }
  function sd() {
    return "u" > typeof window;
  }
  function su(e10, t10, r10) {
    return sc() ? (document.addEventListener(e10, t10, r10), () => {
      document.removeEventListener(e10, t10, r10);
    }) : () => {
    };
  }
  function sh(e10, t10, r10) {
    return sd() ? (window.addEventListener(e10, t10, r10), () => {
      window.removeEventListener(e10, t10, r10);
    }) : () => {
    };
  }
  function sp() {
    return sd() ? window.location.href : "";
  }
  var sf = class extends rV {
    constructor(e10, t10, r10, s10, n10, i10, a10, o10, l10, c2) {
      super(e10, t10, r10, s10, i10, a10, o10, l10, c2), this.Hn = n10, this.Z = void 0, this.jt = false, this.Z = n10.streaming;
    }
    I(e10, ...t10) {
      this.logger.debug(`[BrowserDataManager] ${e10}`, ...t10);
    }
    async identify(e10, t10, r10, s10) {
      this.closed ? this.I("Identify called after data manager was closed.") : (this.context = r10, null != s10 && s10.hash ? this.setConnectionParams({ queryParameters: [{ key: "h", value: s10.hash }] }) : this.setConnectionParams(), this._t = null == s10 ? void 0 : s10.hash, null != s10 && s10.bootstrap ? this.Mn(r10, s10, e10) : (await this.flagManager.loadCached(r10) && this.I("Identify - Flags loaded from cache. Continuing to initialize via a poll."), await this.Fn(r10, e10, t10)), this.Ie(), this.Vt());
    }
    async $n(e10) {
      let t10 = tC(JSON.stringify(ej.toLDContext(e10)), this.config.serviceEndpoints, this.getPollingPaths(), this.platform.requests, this.platform.encoding, this.baseHeaders, [], this.config.withReasons, this.config.useReport, this._t), r10;
      for (let e11 = 0; e11 <= 3; e11 += 1) try {
        return await t10.requestPayload();
      } catch (t11) {
        if (!(function({ status: e12 }) {
          return !e12 || eJ(e12);
        })(t11)) throw t11;
        r10 = t11, e11 < 3 && (this.I(e$(t11, "initial poll request", "will retry")), await tn(1e3));
      }
      throw r10;
    }
    async Fn(e10, t10, r10) {
      var s10, n10;
      try {
        this.dataSourceStatusManager.requestStateUpdate("INITIALIZING");
        let r11 = await this.$n(e10);
        try {
          let s11 = this.createStreamListeners(e10, t10).get("put");
          s11.processJson(s11.deserializeData(r11));
        } catch (e11) {
          this.dataSourceStatusManager.reportError(e2.InvalidData, null != (s10 = e11.message) ? s10 : "Could not parse poll response");
        }
      } catch (e11) {
        this.dataSourceStatusManager.reportError(e2.NetworkError, null != (n10 = e11.message) ? n10 : "unexpected network error", e11.status), r10(e11);
      }
    }
    Mn(e10, t10, r10) {
      let { bootstrapParsed: s10 } = t10;
      s10 || (s10 = rg(this.logger, t10.bootstrap)), this.flagManager.setBootstrap(e10, s10), this.dataSourceStatusManager.requestStateUpdate("VALID"), this.I("Identify - Initialization completed from bootstrap"), r10();
    }
    setForcedStreaming(e10) {
      this.Z = e10, this.Vt();
    }
    setAutomaticStreamingState(e10) {
      this.jt = e10, this.Vt();
    }
    Vt() {
      let e10 = this.Z || this.jt && void 0 === this.Z;
      this.I(`Updating streaming state. forced(${this.Z}) automatic(${this.jt})`), e10 ? this.Rn() : this.Ie();
    }
    Ie() {
      var e10;
      this.updateProcessor && this.I("Stopping update processor."), null == (e10 = this.updateProcessor) || e10.close(), this.updateProcessor = void 0;
    }
    Rn() {
      this.updateProcessor ? this.I("Update processor already active. Not changing state.") : this.context ? (this.I("Starting update processor."), this.Nn(this.context)) : this.I("Context not set, not starting update processor.");
    }
    Nn(e10, t10, r10) {
      var s10;
      let n10 = ej.toLDContext(e10);
      null == (s10 = this.updateProcessor) || s10.close();
      let i10 = tC(JSON.stringify(ej.toLDContext(e10)), this.config.serviceEndpoints, this.getPollingPaths(), this.platform.requests, this.platform.encoding, this.baseHeaders, [], this.config.withReasons, this.config.useReport, this._t);
      this.createStreamingProcessor(n10, e10, i10, t10, r10), this.updateProcessor.start();
    }
  };
  function sg(e10) {
    if ("string" != typeof e10) throw TypeError("Expected a string");
    return e10.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
  }
  var sm = class {
    constructor(e10, t10) {
      let r10 = e10.filter((e11) => {
        var t11;
        return null == (t11 = e11.urls) ? void 0 : t11.some((e12) => (function(e13, t12, r11, s11) {
          let n11 = (("substring" === e13.kind || "regex" === e13.kind) && s11.includes("/") ? t12 : t12.replace(s11, "")).replace(r11, "");
          switch (e13.kind) {
            case "exact":
              return RegExp(`^${sg(e13.url)}/?$`).test(t12);
            case "canonical":
              return RegExp(`^${sg(e13.url)}/?$`).test(n11);
            case "substring":
              return RegExp(`.*${sg(e13.substring)}.*$`).test(n11);
            case "regex":
              return new RegExp(e13.pattern).test(n11);
            default:
              return false;
          }
        })(e12, sp(), sd() ? window.location.search : "", sd() ? window.location.hash : ""));
      }), s10 = r10.filter((e11) => "pageview" === e11.kind), n10 = r10.filter((e11) => "click" === e11.kind);
      s10.forEach((e11) => t10(e11)), n10.length && (this.Pe = su("click", (e11) => {
        let r11;
        (r11 = [], n10.forEach((t11) => {
          let s11 = e11.target, { selector: n11 } = t11, i10 = (function(e12) {
            if (sc()) return document.querySelectorAll(e12);
          })(n11);
          for (; s11 && null != i10 && i10.length; ) {
            for (let e12 = 0; e12 < i10.length; e12 += 1) if (s11 === i10[e12]) {
              r11.push(t11);
              break;
            }
            s11 = s11.parentNode;
          }
        }), r11).forEach((e12) => {
          t10(e12);
        });
      }));
    }
    close() {
      var e10;
      null == (e10 = this.Pe) || e10.call(this);
    }
  }, sv = class {
    constructor(e10) {
      this.Bt = sp();
      let t10 = () => {
        let t11 = sp();
        t11 !== this.Bt && (this.Bt = t11, e10());
      };
      this.Ht = setInterval(t10, 300);
      let r10 = sh("popstate", t10);
      this.xe = () => {
        r10();
      };
    }
    close() {
      var e10;
      this.Ht && clearInterval(this.Ht), null == (e10 = this.xe) || e10.call(this);
    }
  }, sx = class {
    constructor(e10, t10, r10, s10, n10, i10 = (e11) => new sv(e11)) {
      this.z = t10, this.jn = s10, this.zn = n10, this.pt = [], this.Ae = false, this.X = `${r10}/sdk/goals/${e10}`, this.Le = i10(() => {
        this.Gt();
      });
    }
    async initialize() {
      await this.Un(), this.Gt();
    }
    startTracking() {
      this.Ae = true, this.Gt();
    }
    Gt() {
      var e10;
      this.Ae && (null == (e10 = this.qt) || e10.close(), this.pt && this.pt.length && (this.qt = new sm(this.pt, (e11) => {
        this.zn(sp(), e11);
      })));
    }
    async Un() {
      try {
        let e10 = await this.z.fetch(this.X);
        this.pt = await e10.json();
      } catch (e10) {
        this.jn(new eq(`Encountered error fetching goals: ${e10}`));
      }
    }
    close() {
      var e10, t10;
      null == (e10 = this.Le) || e10.close(), null == (t10 = this.qt) || t10.close();
    }
  }, sj = { fetchGoals: true, eventUrlTransformer: (e10) => e10, streaming: void 0, plugins: [] }, sb = { fetchGoals: ec.Boolean, eventUrlTransformer: ec.Function, streaming: ec.Boolean, plugins: ec.createTypeArray("LDPlugin", {}) }, sy = class {
    constructor(e10, t10) {
      switch (this._n = e10, this.Te = [], t10) {
        case "sha1":
          this.Kt = "SHA-1";
          break;
        case "sha256":
          this.Kt = "SHA-256";
          break;
        default:
          throw Error(`Algorithm is not supported ${t10}`);
      }
    }
    async asyncDigest(e10) {
      let t10 = this.Te.join(""), r10 = new TextEncoder().encode(t10), s10 = await this._n.subtle.digest(this.Kt, r10);
      switch (e10) {
        case "base64":
          return btoa(String.fromCharCode(...new Uint8Array(s10)));
        case "hex":
          return [...new Uint8Array(s10)].map((e11) => e11.toString(16).padStart(2, "0")).join("");
        default:
          throw Error(`Encoding is not supported ${e10}`);
      }
    }
    update(e10) {
      return this.Te.push(e10), this;
    }
  }, sw = { start: 0, end: 3 }, sO = { start: 4, end: 5 }, sk = { start: 6, end: 7 }, sE = { start: 8, end: 8 }, sS = { start: 9, end: 9 }, sC = { start: 10, end: 15 };
  function sP(e10, t10) {
    let r10 = "";
    for (let s10 = t10.start; s10 <= t10.end; s10 += 1) r10 += e10[s10].toString(16).padStart(2, "0");
    return r10;
  }
  var sA = class {
    createHash(e10) {
      return new sy((function() {
        if ("u" > typeof crypto) return crypto;
        throw Error("Access to a web crypto API is required");
      })(), e10);
    }
    randomUUID() {
      var e10;
      return "u" > typeof crypto && "function" == typeof crypto.randomUUID ? crypto.randomUUID() : ((e10 = (function() {
        if ("u" > typeof crypto && crypto.getRandomValues) {
          let e12 = new Uint8Array(16);
          return crypto.getRandomValues(e12), [...e12.values()];
        }
        let e11 = [];
        for (let t10 = 0; t10 < 16; t10 += 1) e11.push(Math.floor(256 * Math.random()));
        return e11;
      })())[sE.start] = (128 | e10[sE.start]) & 191, e10[sk.start] = 15 & e10[sk.start] | 64, `${sP(e10, sw)}-${sP(e10, sO)}-${sP(e10, sk)}-${sP(e10, sE)}${sP(e10, sS)}-${sP(e10, sC)}`);
    }
  }, sI = class {
    btoa(e10) {
      return btoa(Array.from(new TextEncoder().encode(e10), (e11) => String.fromCodePoint(e11)).join(""));
    }
  }, sR = class {
    constructor(e10) {
      this.e = e10;
    }
    platformData() {
      return { name: "JS" };
    }
    sdkData() {
      let e10 = { name: "@launchdarkly/js-client-sdk", version: "4.7.3", userAgentBase: "JSClient" };
      return this.e.wrapperName && (e10.wrapperName = this.e.wrapperName), this.e.wrapperVersion && (e10.wrapperVersion = this.e.wrapperVersion), e10;
    }
  }, sD = class {
    constructor(e10, t10) {
      this.X = e10, this.n = {}, this.x = new eO(t10.initialRetryDelayMillis, t10.retryResetIntervalMillis), this.Oe = t10.errorFilter, this.Jt = t10.urlBuilder, this.Me();
    }
    Me() {
      this.Jt && (this.X = this.Jt()), this.G = new EventSource(this.X), this.G.onopen = () => {
        var e10;
        this.x.success(), null == (e10 = this.onopen) || e10.call(this);
      }, this.G.onerror = (e10) => {
        var t10;
        e10 instanceof MessageEvent || (this.Vn(e10), null == (t10 = this.onerror) || t10.call(this, e10));
      }, Object.entries(this.n).forEach(([e10, t10]) => {
        t10.forEach((t11) => {
          var r10;
          null == (r10 = this.G) || r10.addEventListener(e10, t11);
        });
      });
    }
    addEventListener(e10, t10) {
      var r10, s10;
      null != (r10 = this.n)[e10] || (r10[e10] = []), this.n[e10].push(t10), null == (s10 = this.G) || s10.addEventListener(e10, t10);
    }
    close() {
      var e10, t10;
      clearTimeout(this.Wt), this.Wt = void 0, null == (e10 = this.G) || e10.close(), null == (t10 = this.onclose) || t10.call(this);
    }
    Bn(e10) {
      var t10;
      null == (t10 = this.onretrying) || t10.call(this, { delayMillis: e10 }), this.Wt = setTimeout(() => {
        this.Me();
      }, e10);
    }
    Vn(e10) {
      this.close(), ("number" != typeof e10.status || this.Oe(e10)) && this.Bn(this.x.fail());
    }
  }, sT = class {
    fetch(e10, t10) {
      return fetch(e10, t10);
    }
    createEventSource(e10, t10) {
      return new sD(e10, t10);
    }
    getEventSourceCapabilities() {
      return { customMethod: false, readTimeout: false, headers: false };
    }
  };
  function sM() {
    return "u" > typeof localStorage;
  }
  var sN = class {
    constructor(e10) {
      this.t = e10;
    }
    async clear(e10) {
      var t10;
      try {
        localStorage.removeItem(e10);
      } catch (r10) {
        null == (t10 = this.t) || t10.error(`Error clearing key from localStorage: ${e10}, reason: ${r10}`);
      }
    }
    async get(e10) {
      var t10;
      try {
        let t11 = localStorage.getItem(e10);
        return null != t11 ? t11 : null;
      } catch (r10) {
        return null == (t10 = this.t) || t10.error(`Error getting key from localStorage: ${e10}, reason: ${r10}`), null;
      }
    }
    async set(e10, t10) {
      var r10;
      try {
        localStorage.setItem(e10, t10);
      } catch (t11) {
        null == (r10 = this.t) || r10.error(`Error setting key in localStorage: ${e10}, reason: ${t11}`);
      }
    }
  }, sz = class {
    constructor(e10, t10) {
      this.encoding = new sI(), this.crypto = new sA(), this.requests = new sT(), sM() && (this.storage = new sN(e10)), this.info = new sR(t10);
    }
  }, sU = class extends r_ {
    constructor(e10, t10, r10, s10 = {}, n10) {
      var i10, a10, o10, l10, c2, d2, u2;
      let h2, p2, f2, { logger: g2, debug: m2 } = s10, v2 = null != g2 ? g2 : new eI({ destination: { debug: console.debug, info: console.info, warn: console.warn, error: console.error }, level: m2 ? "debug" : "info" }), x2 = null != (i10 = s10.baseUri) ? i10 : "https://clientsdk.launchdarkly.com", j2 = null != n10 ? n10 : new sz(v2, s10), b2 = (f2 = Y({}, sj), Object.entries(sb).forEach((e11) => {
        let [t11, r11] = e11, n11 = s10[t11];
        void 0 !== n11 && (r11.is(n11) ? f2[t11] = n11 : v2.warn(eM.wrongOptionType(t11, r11.getType(), typeof n11)));
      }), f2), y2 = (u2 = G(Y({}, s10), H({ logger: v2 })), p2 = (null != (h2 = Y({}, u2)).flushInterval || (h2.flushInterval = 2), h2), Object.keys(sj).forEach((e11) => {
        delete p2[e11];
      }), p2), { eventUrlTransformer: w2 } = b2, O2 = rF(e10);
      super(e10, r10, j2, y2, (t11, r11, s11, n11, i11) => {
        var a11, o11, l11;
        return r11.dataSystem ? (function(e11) {
          var t12;
          let { platform: r12, flagManager: s12, config: n12, baseHeaders: i12, emitter: a12, transitionTable: o12, foregroundMode: l12, backgroundMode: c3, modeTable: d3, sourceFactoryProvider: u3, buildQueryParams: h3, fdv1Endpoints: p3, fallbackTimeoutMs: f3, recoveryTimeoutMs: g3 } = e11, { logger: m3 } = n12, v3 = rW(a12), x3 = null != (t12 = n12.dataSystem) && t12.connectionModes ? Y(Y({}, d3), n12.dataSystem.connectionModes) : d3, j3, b3 = l12, y3 = l12, w3, O3, k2, E2, S2 = false, C2 = false, P2 = false, A2, I2 = "fresh", R2, D2, T2 = false, M2, N2, z2 = "available", U2 = "foreground";
          function L2() {
            return void 0 !== R2 ? R2 : (function(e12, t13) {
              let r13 = e12.find((e13) => {
                var r14;
                return r14 = e13.conditions, Object.entries(r14).every(([e14, r15]) => void 0 === r15 || t13[e14] === r15);
              });
              if (r13) {
                let { mode: e13 } = r13;
                return "object" == typeof e13 ? t13[rX[e13.configured]] : e13;
              }
              return t13.foregroundMode;
            })(o12, { lifecycle: U2, networkAvailable: "available" === z2, foregroundMode: y3, backgroundMode: null != c3 ? c3 : "offline" });
          }
          function _2() {
            return true === D2 ? "streaming" : false === D2 ? "streaming" === l12 ? "one-shot" : l12 : T2 ? "streaming" : l12;
          }
          function F2() {
            y3 = _2(), null == O3 || O3.setRequestedMode(y3);
          }
          function W2(e12) {
            var t13, r13;
            let n13;
            m3.debug(`${sl} dataCallback: type=${e12.type}, updates=${e12.updates.length}, state=${e12.state}`), j3 = e12.state;
            let i13 = k2;
            if (!i13) return void m3.warn(`${sl} dataCallback called without an identified context.`);
            let a13 = (r13 = null != (t13 = e12.updates) ? t13 : [], n13 = {}, r13.forEach((e13) => {
              "flag-eval" === e13.kind && (n13[e13.key] = (function(e14) {
                if (e14.deleted) return { version: e14.version, flag: { version: e14.version, deleted: true, value: void 0, trackEvents: false } };
                let t14 = e14.object;
                return { version: e14.version, flag: G(Y({}, t14), H({ version: e14.version })) };
              })(e13));
            }), n13);
            s12.applyChanges(i13, a13, e12.type).catch((e13) => {
              m3.warn(`${sl} Failed to persist flag cache: ${e13}`);
            }), "cached" === I2 && !S2 && M2 && (S2 = true, M2(), M2 = void 0, N2 = void 0);
          }
          function B2(e12, t13) {
            if (!E2) return void m3.warn(`${sl} Cannot create data source without factory context.`);
            let { initializerFactories: r13, synchronizerSlots: s13 } = (function(e13, t14, r14) {
              var s14, i13, a13, o13, l13;
              let c4 = [];
              r14 && e13.initializers.filter((e14) => !(C2 && "cache" === e14.type)).forEach((e14) => {
                let r15 = u3.createInitializerFactory(e14, t14);
                r15 ? c4.push(r15) : m3.warn(`${sl} Unsupported initializer type '${e14.type}'. It will be skipped.`);
              });
              let d4 = [];
              if (e13.synchronizers.forEach((e14) => {
                let r15 = u3.createSynchronizerSlot(e14, t14);
                r15 ? d4.push(r15) : m3.warn(`${sl} Unsupported synchronizer type '${e14.type}'. It will be skipped.`);
              }), p3 && d4.length > 0) {
                let r15 = e13.fdv1Fallback, c5 = (null != (s14 = null == r15 ? void 0 : r15.pollInterval) ? s14 : n12.pollInterval) * 1e3, u4 = null != (i13 = null == r15 ? void 0 : r15.endpoints) && i13.pollingBaseUri || null != (a13 = null == r15 ? void 0 : r15.endpoints) && a13.streamingBaseUri ? new eF(null != (o13 = r15.endpoints.streamingBaseUri) ? o13 : t14.serviceEndpoints.streaming, null != (l13 = r15.endpoints.pollingBaseUri) ? l13 : t14.serviceEndpoints.polling, t14.serviceEndpoints.events, t14.serviceEndpoints.analyticsEventPath, t14.serviceEndpoints.diagnosticEventPath, t14.serviceEndpoints.includeAuthorizationHeader, t14.serviceEndpoints.payloadFilterKey) : t14.serviceEndpoints;
                d4.push(se({ create: () => (function(e14, t15, r16) {
                  let s15 = r9(), n13, i14 = new Promise((e15) => {
                    n13 = e15;
                  }), a14, o14 = false, l14 = false;
                  function c6(e15) {
                    o14 || (a14 = setTimeout(d5, Math.min(Math.max(t15 - (Date.now() - e15), 0), t15)));
                  }
                  async function d5() {
                    if (o14) return;
                    null == r16 || r16.debug("Polling FDv1 endpoint for feature flag updates");
                    let t16 = Date.now();
                    try {
                      let n14, a15 = await e14.requestPayload();
                      if (o14) return;
                      try {
                        var i15;
                        i15 = JSON.parse(a15), n14 = { version: 1, type: "full", updates: Object.entries(i15).map(([e15, t17]) => {
                          var r17;
                          return { kind: "flag", key: e15, version: null != (r17 = t17.version) ? r17 : 1, object: t17 };
                        }) };
                      } catch (e15) {
                        null == r16 || r16.error("FDv1 polling received malformed data"), s15.put({ type: "status", state: "interrupted", errorInfo: r3("Malformed data in FDv1 polling response"), fdv1Fallback: false }), c6(t16);
                        return;
                      }
                      s15.put(rY(n14, false));
                    } catch (e15) {
                      if (o14) return;
                      if (void 0 !== e15.status && !eJ(e15.status)) {
                        null == r16 || r16.error(e$(e15, "FDv1 polling request")), o14 = true, null == n13 || n13(rZ(r0(e15.status), false)), n13 = void 0;
                        return;
                      }
                      null == r16 || r16.warn(e$(e15, "FDv1 polling request", "will retry")), s15.put({ type: "status", state: "interrupted", errorInfo: e15.status ? r0(e15.status) : r1(e15.message), fdv1Fallback: false });
                    }
                    c6(t16);
                  }
                  return { next: () => (l14 || (l14 = true, d5()), Promise.race([i14, s15.take()])), close() {
                    o14 = true, void 0 !== a14 && (clearTimeout(a14), a14 = void 0), null == n13 || n13(rQ()), n13 = void 0;
                  } };
                })(tC(t14.plainContextString, u4, p3.polling(), t14.requests, t14.encoding, t14.baseHeaders, t14.queryParams, n12.withReasons, n12.useReport), c5, m3) }, { isFDv1Fallback: true }));
              }
              return { initializerFactories: c4, synchronizerSlots: d4 };
            })(x3[e12], E2, t13);
            if (b3 = e12, 0 === r13.length && 0 === s13.length) {
              m3.debug(`${sl} Mode '${e12}' has no sources. No data source created.`), !S2 && M2 && (S2 = true, M2(), M2 = void 0, N2 = void 0);
              return;
            }
            (w3 = (function(e13) {
              let { initializerFactories: t14, synchronizerSlots: r14, dataCallback: s14, statusManager: n13, selectorGetter: i13, logger: a13, fallbackTimeoutMs: o13 = 12e4, recoveryTimeoutMs: l13 = 3e5 } = e13, c4 = false, d4 = false, u4 = false, h4, p4, f4 = t14.length > 0 && t14.every((e14) => true === e14.isCache) && 0 === r14.length, g4 = /* @__PURE__ */ (function(e14, t15, r15) {
                let s15, n14 = -1, i14 = -1, a14 = false;
                function o14() {
                  s15 && (s15.close(), s15 = void 0);
                }
                return { get isShutdown() {
                  return a14;
                }, getNextInitializerAndSetActive() {
                  if (a14 || (n14 += 1) >= e14.length) return;
                  o14();
                  let t16 = e14[n14].create(r15);
                  return s15 = t16, t16;
                }, getNextAvailableSynchronizerAndSetActive() {
                  if (a14 || 0 === t15.length) return;
                  let e15 = 0;
                  for (; e15 < t15.length; ) {
                    (i14 += 1) >= t15.length && (i14 = 0);
                    let n15 = t15[i14];
                    if ("available" === n15.state) {
                      o14();
                      let e16 = n15.factory.create(r15);
                      return s15 = e16, e16;
                    }
                    e15 += 1;
                  }
                }, blockCurrentSynchronizer() {
                  i14 >= 0 && i14 < t15.length && (t15[i14].state = "blocked");
                }, resetSourceIndex() {
                  i14 = -1;
                }, fdv1Fallback() {
                  t15.forEach((e15) => {
                    e15.state = e15.isFDv1Fallback ? "available" : "blocked";
                  }), i14 = -1;
                }, isPrimeSynchronizer: () => i14 === t15.findIndex((e15) => "available" === e15.state), getAvailableSynchronizerCount: () => t15.filter((e15) => "available" === e15.state).length, hasFDv1Fallback: () => t15.some((e15) => e15.isFDv1Fallback), close() {
                  a14 = true, o14();
                } };
              })(t14, r14, i13);
              function m4() {
                c4 || (c4 = true, null == h4 || h4(), h4 = void 0, p4 = void 0);
              }
              function v4(e14) {
                s14(e14.payload), n13.requestStateUpdate("VALID");
              }
              function x4(e14) {
                e14.errorInfo && n13.reportError(e14.errorInfo.kind, e14.errorInfo.message, e14.errorInfo.statusCode, "interrupted" === e14.state);
              }
              function j4(e14) {
                return !!(e14.fdv1Fallback && g4.hasFDv1Fallback()) && (g4.fdv1Fallback(), true);
              }
              async function b4() {
                var e14, t15;
                let r15 = false;
                for (; !d4; ) {
                  let s15 = g4.getNextInitializerAndSetActive();
                  if (void 0 === s15) break;
                  let n14 = await s15.run();
                  if (d4) return;
                  if ("changeSet" === n14.type && "none" !== n14.payload.type) {
                    if (v4(n14), j4(n14)) {
                      u4 = true;
                      break;
                    }
                    if (n14.payload.state) return void m4();
                    u4 = true;
                  } else if ("status" === n14.type) {
                    switch (n14.state) {
                      case "interrupted":
                      case "terminal_error":
                        null == a13 || a13.warn(`Initializer failed: ${null != (t15 = null == (e14 = n14.errorInfo) ? void 0 : e14.message) ? t15 : "unknown error"}`), x4(n14), r15 = true;
                        break;
                      case "shutdown":
                        return;
                    }
                    j4(n14);
                  }
                }
                d4 || (f4 ? (u4 || r15 || n13.requestStateUpdate("VALID"), m4()) : u4 && m4());
              }
              async function y4() {
                for (var e14, t15, r15, s15; !d4; ) {
                  let n14 = g4.getNextAvailableSynchronizerAndSetActive();
                  if (void 0 === n14) {
                    c4 || (null == p4 || p4(Error("All data sources exhausted without receiving data.")), h4 = void 0, p4 = void 0);
                    return;
                  }
                  let i14 = (function(e15, t16, r16 = 12e4, s16 = 3e5) {
                    return e15 <= 1 ? so([]) : so(t16 ? [sa(r16)] : [sa(r16), si(s16, "recovery")]);
                  })(g4.getAvailableSynchronizerCount(), g4.isPrimeSynchronizer(), o13, l13);
                  i14.promise && (null == a13 || a13.debug("Fallback condition active for current synchronizer."));
                  let u5 = true;
                  try {
                    for (; !d4 && u5; ) {
                      let o14 = [n14.next().then((e15) => ({ source: "sync", value: e15 }))];
                      void 0 !== i14.promise && o14.push(i14.promise.then((e15) => ({ source: "condition", value: e15 })));
                      let l14 = await Promise.race(o14);
                      if (d4) return;
                      if ("condition" === l14.source) {
                        let e15 = l14.value;
                        "fallback" === e15 ? null == a13 || a13.warn("Fallback condition fired, moving to next synchronizer.") : "recovery" === e15 && (null == a13 || a13.info("Recovery condition fired, resetting to primary synchronizer."), g4.resetSourceIndex()), u5 = false;
                      } else {
                        let n15 = l14.value;
                        if (i14.inform(n15), "changeSet" === n15.type) v4(n15), c4 || m4();
                        else if ("status" === n15.type) switch (n15.state) {
                          case "interrupted":
                            null == a13 || a13.warn(`Synchronizer interrupted: ${null != (t15 = null == (e14 = n15.errorInfo) ? void 0 : e14.message) ? t15 : "unknown error"}`), x4(n15);
                            break;
                          case "terminal_error":
                            null == a13 || a13.error(`Synchronizer terminal error: ${null != (s15 = null == (r15 = n15.errorInfo) ? void 0 : r15.message) ? s15 : "unknown error"}`), x4(n15), g4.blockCurrentSynchronizer(), u5 = false;
                            break;
                          case "shutdown":
                            return;
                        }
                        j4(n15) && (u5 = false);
                      }
                    }
                  } finally {
                    i14.close();
                  }
                }
              }
              async function w4() {
                if (0 === t14.length && 0 === r14.length) {
                  n13.requestStateUpdate("VALID"), m4();
                  return;
                }
                await b4(), d4 || await y4();
              }
              return { start: () => new Promise((e14, t15) => {
                h4 = e14, p4 = t15, n13.requestStateUpdate("INITIALIZING"), w4().then(() => {
                  c4 || (null == p4 || p4(Error("Data source closed before initialization completed.")), h4 = void 0, p4 = void 0);
                }).catch((e15) => {
                  c4 ? null == a13 || a13.error(`Orchestration error: ${e15}`) : (null == p4 || p4(e15 instanceof Error ? e15 : Error(String(e15))), h4 = void 0, p4 = void 0);
                });
              }), close() {
                d4 = true, g4.close();
              } };
            })({ initializerFactories: r13, synchronizerSlots: s13, dataCallback: W2, statusManager: v3, selectorGetter: () => j3, logger: m3, fallbackTimeoutMs: f3, recoveryTimeoutMs: g3 })).start().then(() => {
              S2 = true, M2 && (M2(), M2 = void 0, N2 = void 0);
            }).catch((e13) => {
              N2 && (N2(e13 instanceof Error ? e13 : Error(String(e13))), M2 = void 0, N2 = void 0);
            });
          }
          function q2(e12) {
            if (P2 || !E2) return;
            z2 = e12.networkState, U2 = e12.lifecycleState, y3 = e12.requestedMode;
            let t13 = L2();
            t13 === b3 ? m3.debug(`${sl} Reconcile: mode unchanged (${t13}). No action.`) : (m3.debug(`${sl} Reconcile: mode switching from '${b3}' to '${t13}'.`), null == w3 || w3.close(), w3 = void 0, B2(t13, !j3));
          }
          return { get configuredForegroundMode() {
            return l12;
          }, async identify(t13, s13, a13, o13) {
            if (P2) return void m3.debug(`${sl} Identify called after close.`);
            null == w3 || w3.close(), w3 = void 0, null == O3 || O3.close(), O3 = void 0, j3 = void 0, S2 = false, C2 = false, I2 = null != o13 && o13.waitForNetworkResults ? "fresh" : "cached", k2 = a13, M2 = t13, N2 = s13;
            let l13 = JSON.stringify(ej.toLDContext(a13)), c4 = h3(o13);
            n12.withReasons && c4.push({ key: "withReasons", value: "true" });
            let d4 = { pathGet: (e12, t14) => `/sdk/stream/eval/${ts(t14, e12)}`, pathReport(e12, t14) {
              throw Error("Report for FDv2 unsupported.");
            }, pathPost: (e12, t14) => "/sdk/stream/eval", pathPing(e12, t14) {
              throw Error("Ping for streaming unsupported.");
            } }, u4 = { pathGet: (e12, t14) => `/sdk/poll/eval/${ts(t14, e12)}`, pathReport(e12, t14) {
              throw Error("Report for FDv2 unsupported.");
            }, pathPost: (e12, t14) => "/sdk/poll/eval", pathPing(e12, t14) {
              throw Error("Ping for polling unsupported.");
            } }, p4 = r5(l13, n12.serviceEndpoints, u4, r12.requests, r12.encoding, i12, c4), f4 = await t4(r12.crypto, e11.credential);
            if (P2) return void m3.debug(`${sl} Identify aborted: closed during async setup.`);
            E2 = { requestor: p4, requests: r12.requests, encoding: r12.encoding, serviceEndpoints: n12.serviceEndpoints, baseHeaders: i12, queryParams: c4, plainContextString: l13, logger: m3, polling: { paths: u4, intervalSeconds: n12.pollInterval }, streaming: { paths: d4, initialReconnectDelaySeconds: n12.streamInitialReconnectDelay }, storage: r12.storage, crypto: r12.crypto, environmentNamespace: f4, context: a13 }, y3 = _2();
            let g4 = L2();
            m3.debug(`${sl} Identify: initial mode resolved to '${g4}'.`), (C2 = (null == o13 ? void 0 : o13.bootstrap) !== void 0) ? (S2 = true, v3.requestStateUpdate("VALID"), null == M2 || M2(), M2 = void 0, N2 = void 0, x3[g4].synchronizers.length > 0 && B2(g4, false)) : B2(g4, true), O3 = (function(e12) {
              let { initialState: t14, onReconcile: r13, debounceMs: s14 = 1e3 } = e12, { networkState: n13, lifecycleState: i13, requestedMode: a14 } = t14, o14, l14 = false;
              function c5() {
                l14 || (void 0 !== o14 && clearTimeout(o14), o14 = setTimeout(() => {
                  o14 = void 0, l14 || r13({ networkState: n13, lifecycleState: i13, requestedMode: a14 });
                }, s14));
              }
              return { setNetworkState(e13) {
                n13 !== e13 && (n13 = e13, c5());
              }, setLifecycleState(e13) {
                i13 !== e13 && (i13 = e13, c5());
              }, setRequestedMode(e13) {
                a14 !== e13 && (a14 = e13, c5());
              }, close() {
                l14 = true, void 0 !== o14 && (clearTimeout(o14), o14 = void 0);
              } };
            })({ initialState: { networkState: z2, lifecycleState: U2, requestedMode: y3 }, onReconcile: q2 });
          }, close() {
            P2 = true, null == w3 || w3.close(), w3 = void 0, null == O3 || O3.close(), O3 = void 0, M2 = void 0, N2 = void 0;
          }, setNetworkState(e12) {
            z2 = e12, null == O3 || O3.setNetworkState(e12);
          }, setLifecycleState(e12) {
            "background" === e12 && "background" !== U2 && (null == A2 || A2()), U2 = e12, null == O3 || O3.setLifecycleState(e12);
          }, setConnectionMode(e12) {
            R2 = e12, void 0 !== e12 ? null == O3 || O3.setRequestedMode(e12) : F2();
          }, getCurrentMode: () => b3, setFlushCallback(e12) {
            A2 = e12;
          }, setForcedStreaming(e12) {
            D2 = e12, F2();
          }, setAutomaticStreamingState(e12) {
            T2 = e12, F2();
          } };
        })({ platform: j2, flagManager: t11, credential: e10, config: r11, baseHeaders: s11, emitter: n11, transitionTable: rJ, foregroundMode: (a11 = r11.dataSystem, "object" == typeof (l11 = a11.automaticModeSwitching) && null !== l11 && "type" in l11 && "manual" === l11.type ? a11.automaticModeSwitching.initialConnectionMode : null != (o11 = a11.foregroundConnectionMode) ? o11 : tJ.foregroundConnectionMode), backgroundMode: void 0, modeTable: tB, sourceFactoryProvider: { createInitializerFactory(e11, t12) {
          switch (e11.type) {
            case "polling": {
              let r13 = ss(t12, e11.endpoints);
              return { create: (e12) => {
                var s12;
                let n12, i12;
                return s12 = t12.logger, i12 = new Promise((e13) => {
                  n12 = e13;
                }), { async run() {
                  let t13 = e12(), n13;
                  for (let e13 = 0; e13 <= 3; e13 += 1) {
                    let a13 = await Promise.race([i12, r2(r13, t13, s12)]);
                    if (a13 === r7) return rQ();
                    if ("changeSet" === a13.type || "interrupted" !== a13.state) return a13;
                    if (n13 = a13, e13 < 3 && (null == s12 || s12.warn(`Recoverable polling error (attempt ${e13 + 1}/4), retrying in 1000ms...`), await Promise.race([i12, tn(1e3)]) === r7)) return rQ();
                  }
                  let a12 = n13;
                  return rZ(a12.errorInfo, a12.fdv1Fallback);
                }, close() {
                  null == n12 || n12(r7), n12 = void 0;
                } };
              } };
            }
            case "streaming":
              return { create: (r13) => {
                var s12;
                let n12, i12, a12;
                return s12 = sn(e11, t12, r13), n12 = false, a12 = new Promise((e12) => {
                  i12 = e12;
                }), { run: () => n12 ? Promise.resolve(rQ()) : (s12.start(), Promise.race([s12.takeResult().then((e12) => (s12.close(), e12)), a12])), close() {
                  n12 || (n12 = true, s12.close(), null == i12 || i12(rQ()), i12 = void 0);
                } };
              } };
            case "cache":
              var r12;
              return r12 = { storage: t12.storage, crypto: t12.crypto, environmentNamespace: t12.environmentNamespace, context: t12.context, logger: t12.logger }, { isCache: true, create(e12) {
                let t13, s12 = new Promise((e13) => {
                  t13 = e13;
                });
                return { run: async () => Promise.race([s12, r8(r12)]), close() {
                  null == t13 || t13(rQ()), t13 = void 0;
                } };
              } };
            default:
              return;
          }
        }, createSynchronizerSlot(e11, t12) {
          var r12;
          switch (e11.type) {
            case "polling": {
              let s12 = (null != (r12 = e11.pollInterval) ? r12 : t12.polling.intervalSeconds) * 1e3, n12 = ss(t12, e11.endpoints);
              return se({ create: (e12) => (function(e13, t13, r13, s13) {
                let n13 = r9(), i12, a12 = new Promise((e14) => {
                  i12 = e14;
                }), o12, l12 = false;
                async function c3() {
                  if (l12) return;
                  let a13 = Date.now();
                  try {
                    let s14 = await r2(e13, r13(), t13);
                    if (l12) return;
                    let a14 = false;
                    "status" === s14.type && "terminal_error" === s14.state && (l12 = true, a14 = true), a14 ? (null == i12 || i12(s14), i12 = void 0) : n13.put(s14);
                  } catch (e14) {
                    null == t13 || t13.debug(`Polling error: ${e14}`);
                  }
                  l12 || (o12 = setTimeout(() => {
                    c3();
                  }, Math.min(Math.max(s13 - (Date.now() - a13), 0), s13)));
                }
                return c3(), { next: async () => Promise.race([a12, n13.take()]), close() {
                  l12 = true, void 0 !== o12 && (clearTimeout(o12), o12 = void 0), null == i12 || i12(rQ()), i12 = void 0;
                } };
              })(n12, t12.logger, e12, s12) });
            }
            case "streaming":
              return se({ create: (r13) => {
                var s12;
                let n12, i12, a12, o12;
                return s12 = sn(e11, t12, r13), n12 = false, i12 = false, o12 = new Promise((e12) => {
                  a12 = e12;
                }), { next: () => i12 ? Promise.resolve(rQ()) : (n12 || (n12 = true, s12.start()), Promise.race([s12.takeResult(), o12])), close() {
                  i12 || (i12 = true, s12.close(), null == a12 || a12(rQ()), a12 = void 0);
                } };
              } });
            default:
              return;
          }
        } }, fdv1Endpoints: rF(e10), buildQueryParams: (t12) => {
          let r12 = [{ key: "auth", value: e10 }];
          return null != t12 && t12.hash && r12.push({ key: "h", value: t12.hash }), r12;
        } }) : new sf(j2, t11, e10, r11, b2, O2.polling, O2.streaming, s11, n11, i11);
      }, { getLegacyStorageKeys: () => (function() {
        if (!sM()) return [];
        let e11 = [];
        for (let t11 = 0; t11 < localStorage.length; t11 += 1) {
          let r11 = localStorage.key(t11);
          r11 && e11.push(r11);
        }
        return e11;
      })().filter((t11) => t11.startsWith(`ld:${e10}:`)), analyticsEventPath: `/events/bulk/${e10}`, diagnosticEventPath: `/events/diagnostic/${e10}`, includeAuthorizationHeader: false, highTimeoutThreshold: 5, userAgentHeaderName: "x-launchdarkly-user-agent", dataSystemDefaults: tJ, trackEventModifier: (e11) => new tE.InputCustomEvent(e11.context, e11.key, e11.data, e11.metricValue, e11.samplingRatio, w2(sp())), getImplementationHooks: (e11) => tE.safeGetHooks(v2, e11, b2.plugins), registerDebugOverrides: (e11) => {
        b2.plugins.forEach((t11) => {
          var r11;
          try {
            null == (r11 = t11.registerDebug) || r11.call(t11, e11);
          } catch (e12) {
            v2.error(`Exception thrown registering plugin ${tE.safeGetName(v2, t11)}.`);
          }
        });
      }, credentialType: "clientSideId", requiresStart: true, initialContext: t10 }), this.setEventSendingEnabled(true, false), void 0 !== b2.streaming && (null == (o10 = (a10 = this.dataManager).setForcedStreaming) || o10.call(a10, b2.streaming)), null == (c2 = (l10 = this.dataManager).setFlushCallback) || c2.call(l10, () => this.flush()), this.Fe = b2.plugins, b2.fetchGoals && (this.Yt = new sx(e10, j2.requests, x2, (e11) => {
        v2.error(e11.message);
      }, (e11, t11) => {
        let r11 = this.getInternalContext();
        if (!r11) return;
        let s11 = w2(e11);
        "click" === t11.kind ? this.sendEvent({ kind: "click", url: s11, samplingRatio: 1, key: t11.key, creationDate: Date.now(), context: r11, selector: t11.selector }) : this.sendEvent({ kind: "pageview", url: s11, samplingRatio: 1, key: t11.key, creationDate: Date.now(), context: r11 });
      }), this.Yt.initialize(), b2.automaticBackgroundHandling && (d2 = () => this.flush(), su("visibilitychange", () => {
        "hidden" === (sc() ? document.visibilityState : "visibile") && d2();
      }), sh("pagehide", d2)));
    }
    registerPlugins(e10) {
      tE.safeRegisterPlugins(this.logger, this.environmentMetadata, e10, this.Fe || []);
    }
    async identify(e10, t10) {
      return super.identify(e10, t10);
    }
    async identifyResult(e10, t10) {
      var r10;
      let s10 = (null == t10 ? void 0 : t10.sheddable) === void 0 ? G(Y({}, t10), H({ sheddable: true })) : Y({}, t10);
      s10.waitForNetworkResults = true;
      let n10 = await super.identifyResult(e10, s10);
      return this.startPromise && (null == (r10 = this.Yt) || r10.startTracking()), n10;
    }
    setConnectionMode(e10) {
      this.dataManager.setConnectionMode ? void 0 === e10 || e10 in tB ? this.dataManager.setConnectionMode(e10) : this.logger.warn(`setConnectionMode called with invalid mode '${e10}'. Valid modes: ${Object.keys(tB).join(", ")}.`) : this.logger.warn("setConnectionMode requires the FDv2 data system (dataSystem option). The call has no effect without it.");
    }
    setStreaming(e10) {
      var t10, r10;
      null == (r10 = (t10 = this.dataManager).setForcedStreaming) || r10.call(t10, e10);
    }
    $e() {
      var e10, t10;
      let r10 = this.emitter.eventNames().some((e11) => e11.startsWith("change:") || "change" === e11);
      null == (t10 = (e10 = this.dataManager).setAutomaticStreamingState) || t10.call(e10, r10);
    }
    on(e10, t10) {
      super.on(e10, t10), this.$e();
    }
    off(e10, t10) {
      super.off(e10, t10), this.$e();
    }
  }, sL = e.i(65594), s_ = e.i(902485);
  let sF = (e10, t10) => (r10) => {
    t10(r10), (0, s_.F)() && p.f.logger[e10]("launchdarkly.sdk_log", { customErrorType: "launchdarkly", sdk_message: r10.replace(/\{[\s\S]*\}/, "{\u2026}") });
  }, sW = new eI({ level: "info", destination: { debug: (e10) => console.debug(e10), info: (e10) => console.info(e10), warn: sF("warn", (e10) => console.warn(e10)), error: sF("error", (e10) => console.error(e10)) } }), sB = async (e10, t10, r10, s10) => {
    let n10 = { wrapperName: "react-client-sdk-gamma", withReasons: true, logger: sW, ...r10 }, i10 = performance.now(), a10 = (function(e11, t11, r11, s11 = {}) {
      let n11 = new sU(e11, t11, r11, s11, void 0), i11 = { variation: (e12, t12) => n11.variation(e12, t12), variationDetail: (e12, t12) => n11.variationDetail(e12, t12), boolVariation: (e12, t12) => n11.boolVariation(e12, t12), boolVariationDetail: (e12, t12) => n11.boolVariationDetail(e12, t12), numberVariation: (e12, t12) => n11.numberVariation(e12, t12), numberVariationDetail: (e12, t12) => n11.numberVariationDetail(e12, t12), stringVariation: (e12, t12) => n11.stringVariation(e12, t12), stringVariationDetail: (e12, t12) => n11.stringVariationDetail(e12, t12), jsonVariation: (e12, t12) => n11.jsonVariation(e12, t12), jsonVariationDetail: (e12, t12) => n11.jsonVariationDetail(e12, t12), track: (e12, t12, r12) => n11.track(e12, t12, r12), on: (e12, t12) => n11.on(e12, t12), off: (e12, t12) => n11.off(e12, t12), flush: () => n11.flush(), setConnectionMode: (e12) => n11.setConnectionMode(e12), setStreaming: (e12) => n11.setStreaming(e12), identify: (e12, t12) => n11.identifyResult(e12, t12), getContext: () => n11.getContext(), close: () => n11.close(), allFlags: () => n11.allFlags(), addHook: (e12) => n11.addHook(e12), waitForInitialization: (e12) => n11.waitForInitialization(e12), logger: n11.logger, start: (e12) => n11.start(e12) };
      return n11.registerPlugins(i11), i11;
    })(e10, t10, e7.Disabled, n10);
    return new Promise((e11, t11) => {
      a10.on("initialized", () => {
        let t12 = performance.now() - i10;
        t12 > 1e3 && p.f.logger.warn("LD client took too long to initialize", { customErrorType: "initLDClient", timeToReady: t12 }), e11({ flags: sG(a10, s10), ldClient: a10 });
      }), a10.on("error", (e12, r11) => {
        console.error("Failed to initialize LaunchDarkly client", r11), (0, sL.Q)(r11, { customErrorType: "initLDClient" }), t11(r11);
      }), a10.start();
    });
  }, sG = (e10, t10) => {
    let r10 = {};
    if (t10) for (let s10 in t10) r10[s10] = e10.variation(s10, t10[s10]);
    else r10 = e10.allFlags();
    return r10;
  }, sH = ({ email: e10, workspaceId: t10, userMetadata: r10 }) => {
    let { browser: s10, device: n10, locale: i10, location: a10 } = r10 || {}, o10 = { ...n10, osName: N.a.getOS().name?.toLowerCase() };
    return { isGammaE2E: m.S.GAMMA_E2E_USER, isGammaUser: !!e10 && e10.endsWith("@gamma.app"), orgId: t10 || "no_org_id", isMobileDevice: (0, N.r)(), isGammaMobileApp: (0, z.Q)(), deployTime: m.S.DEPLOYMENT_TIMESTAMP, deploymentHash: (0, T.f)(m.S.NEXT_PUBLIC_VERCEL_URL || ""), browser: s10, device: o10, locale: i10, location: a10, ...a10?.country ? { currentCountryCode: a10.country } : {} };
  }, sq = ({ children: e10 }) => {
    let { user: t10, anonymousUser: r10, currentWorkspace: s10, isUserLoading: n10, isGammaOrgUser: i10 } = (0, L.G)(), { isInOfflineMode: o10 } = (0, D.f)(), l10 = (0, c.useRef)(false), [d2, u2] = (0, c.useState)(null);
    return (0, c.useEffect)(() => {
      (0, U.f)().fetch().then((e11) => {
        u2(e11);
      }).catch(() => {
      });
    }, []), (0, c.useEffect)(() => {
      if (n10 || !i10) return;
      let e11 = (0, W.w)({ search: window.location.search, environment: m.S.APPLICATION_ENVIRONMENT, defaults: F.B });
      for (let t11 of Object.keys(e11)) _.h.overrideFlag(t11, e11[t11]);
    }, [n10, i10]), (0, c.useEffect)(() => {
      let e11;
      if (!n10) {
        if (o10 || (0, N._)() && !m.S.GAMMA_E2E_USER && "production" === m.S.APPLICATION_ENVIRONMENT) return void _.h.setUnavailable(true);
        if (_.h.setUnavailable(false), t10) {
          let { id: r11, firstName: n11, lastName: i11, email: a10, profileImageUrl: o11, jobFunction: l11, createdTime: c2 } = t10, u3 = s10?.id ? ((e12) => {
            if (!_.h.hasInitialized) return;
            let t11 = _.h.ldClient.getContext(), r12 = t11?.workspace;
            if (r12 && "object" == typeof r12 && r12.key === e12) return r12.subscription;
          })(s10.id) : void 0;
          e11 = { kind: "multi", user: { key: r11, firstName: n11, lastName: i11, email: a10, anonymous: false, avatar: o11, jobFunction: l11, userSettings: t10.settings || {}, createdTime: c2, emailCategory: a10 ? (0, R.classifyEmailCategory)(a10) : void 0, signupCountryCode: t10.signupCountryCode, ...sH({ email: a10, workspaceId: s10?.id, userMetadata: d2 || void 0 }) }, ...s10?.id ? { workspace: { key: s10?.id, name: s10?.name, plan: (0, M.v)(s10) ?? "free", createdTime: s10?.createdTime, ...void 0 !== u3 ? { subscription: u3 } : {} } } : {} };
        } else e11 = { kind: "multi", user: { key: "ld_anonymous_user", anonymous: true, ...sH({ userMetadata: d2 || void 0 }) } };
        _.h.hasInitialized || l10.current ? _.h.initializePromise.then(() => {
          _.h.hasFlagsForContext(e11) || _.h.identify(e11);
        }) : (l10.current = true, sB(m.S.LAUNCH_DARKLY_CLIENT_SIDE_ID, e11).then(({ flags: e12, ldClient: t11 }) => {
          _.h.initialize(t11, e12);
        }).catch(() => {
          _.h.clearPersistentCache(), _.h.setUnavailable(true);
        }).finally(() => {
          l10.current = false;
        }));
      }
    }, [n10, o10, t10, r10, s10, d2]), (0, a.jsx)(a.Fragment, { children: e10 });
  };
  var sV = e.i(408122), sX = e.i(358280), sJ = e.i(482920), sY = e.i(325059);
  let sK = () => {
    let e10 = (0, C.d)();
    (0, c.useEffect)(() => {
      let t10 = (0, sY.b)(e10);
      document.documentElement.setAttribute("lang", e10), document.documentElement.setAttribute("dir", t10 ? "rtl" : "ltr");
    }, [e10]);
  }, sQ = ({ children: e10 }) => ((0, sJ.m)(), sK(), (0, a.jsx)(sX.T, { i18n: sV.X, children: e10 }));
  var sZ = e.i(418755), s$ = e.i(763896), s0 = e.i(750734), s1 = e.i(379457), s3 = e.i(45652);
  let s4 = (0, sZ.R)(), s8 = ({ children: e10 }) => {
    let t10 = (0, c.useRef)(false);
    t10.current || (t10.current = true, (0, s1.e)()), (0, s3.d)();
    let r10 = (0, c.useMemo)(() => (0, w.N)({ supportOfflineMode: false, disableSubscriptions: true }), []), s10 = (0, c.useMemo)(() => (0, y.Q)(), []), n10 = (0, s$.u)();
    return (0, a.jsxs)(h.g, { store: s4, children: [(0, a.jsxs)(u.default, { children: [(0, a.jsx)("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900", rel: "stylesheet" }), (0, a.jsx)("link", { rel: "stylesheet", href: "https://use.typekit.net/tiw2cwq.css" })] }), (0, a.jsx)(sQ, { children: (0, a.jsx)(I, { children: (0, a.jsx)(b, { children: (0, a.jsx)(d.f, { client: r10, children: (0, a.jsx)(y.l, { client: s10, children: (0, a.jsx)(s0.f, { children: (0, a.jsx)(sq, { children: (0, a.jsx)(s$.H, { value: n10, children: e10 }) }) }) }) }) }) }) })] });
  };
  var s5 = e.i(168489);
  e.i(734710);
  var s6 = e.i(430378);
  let s2 = () => {
    let e10 = (0, c.useRef)(false), t10 = (0, c.useRef)(/* @__PURE__ */ new Map());
    (0, c.useEffect)(() => {
      if ("production" !== m.S.APPLICATION_ENVIRONMENT) return;
      let r10 = (r11) => {
        r11.isTrusted || t10.current.set("notTrusted", (t10.current.get("notTrusted") || 0) + 1), t10.current.set("total", (t10.current.get("total") || 0) + 1), (() => {
          if (e10.current) return;
          let r12 = t10.current.get("total"), s10 = t10.current.get("notTrusted");
          s10 / r12 > 0.5 && r12 > 5 && (e10.current = true, s6.f.track(x.m.NOT_TRUSTED_EVENTS_DETECTED, { totalEvents: r12, notTrustedEvents: s10 }));
        })();
      };
      return document.addEventListener("paste", r10, { capture: true }), document.addEventListener("mousedown", r10, { capture: true }), document.addEventListener("keydown", r10, { capture: true }), () => {
        document.removeEventListener("paste", r10, { capture: true }), document.removeEventListener("mousedown", r10, { capture: true }), document.removeEventListener("keydown", r10, { capture: true });
      };
    }, []);
  };
  var s7 = e.i(917285), s9 = e.i(246664), ne = e.i(700183);
  e.i(195305);
  var nt = e.i(940709), nr = e.i(649137);
  let ns = nr.default.manifest["main.js"], nn = `${nr.default.baseUrl}${ns}?slug=6qyevaie`, ni = nr.default.files[ns], na = () => {
    let e10 = (0, sZ.g)(ne.u), { user: t10 } = (0, L.G)(), r10 = (e10 || (0, s9.K)()) && !(0, N._)() && !(0, nt.F)() && !!t10, s10 = t10?.email ?? "";
    return (0, c.useEffect)(() => {
      let e11;
      r10 && (window.birdieSettings = { contact_email: s10 }, Object.defineProperty(window, "__birdie_verified_manifest_handoff__", { configurable: true, enumerable: false, writable: true, value: Object.freeze({ version: 1, manifestUrl: "https://cdn.birdie.so/widget/embed/manifest.json", mainFile: ns, manifest: Object.freeze({ ...nr.default.manifest }), expiresAt: Date.now() + 6e5 }) }), (e11 = document.createElement("script")).src = nn, e11.async = true, e11.integrity = ni, e11.crossOrigin = "anonymous", document.body.appendChild(e11));
    }, [r10, s10]), null;
  };
  var no = e.i(532317), nl = e.i(862529);
  let nc = "canny-jssdk", nd = () => {
    if (document.getElementById(nc)) return;
    let e10 = document.createElement("script");
    e10.id = nc, e10.src = "https://static.gamma.app/js/vendor/canny-v1.js", e10.integrity = "sha384-dvLqsTUskk+ndunQvhVyAiks0LPfGIAl2gYMW4/ObDTG4ZDew903ayM5WOodF9XU", e10.crossOrigin = "anonymous", e10.async = true, e10.onerror = () => e10.remove(), document.head.appendChild(e10);
  }, nu = () => {
    if ("function" == typeof window.Canny) return;
    let e10 = (...t10) => {
      e10.q.push(t10);
    };
    e10.q = [], window.Canny = e10;
  }, nh = () => {
    let e10;
    ("function" != typeof window.Canny || "function" == typeof (e10 = window.Canny) && Array.isArray(e10.q)) && (nu(), "complete" === document.readyState ? nd() : window.addEventListener("load", nd, false));
  }, np = () => {
    let e10 = !(0, N._)() && !(0, nt.F)();
    return (0, c.useEffect)(() => {
      if (e10) return nu(), (0, nl.a)(no.X.Functional, nh);
    }, [e10]), null;
  };
  var nf = e.i(24533), ng = e.i(992168);
  let nm = Number(new URLSearchParams(m.S.IS_CLIENT_SIDE ? window.location.search : "").get("MAX_BACKGROUND_TIME_ALLOWED")) || 432e5, nv = (0, c.memo)(() => {
    let e10, t10, r10, s10, n10, i10, a10;
    return (0, nf.B)(), e10 = (0, sZ.Q)(), t10 = (0, c.useRef)(false), r10 = (0, c.useRef)(null), s10 = (0, c.useCallback)((e11) => {
      r10.current && (clearTimeout(r10.current), r10.current = null), r10.current = setTimeout(() => {
        console.debug(`%c[useApiRefetch] Refetching due to ${e11}`, "background-color: aqua"), (0, w.n)().reFetchObservableQueries(), r10.current = null;
      }, 3e3);
    }, []), n10 = (0, c.useCallback)(() => (0, ng.n)(e10.getState()).backgrounded, [e10]), (0, nf.n)("online", (0, c.useCallback)(() => {
      if (n10()) {
        t10.current = true;
        return;
      }
      s10("online");
    }, [s10, n10])), (0, nf.n)("wakeup", (0, c.useCallback)(() => {
      if (n10()) {
        t10.current = true;
        return;
      }
      s10("wakeup");
    }, [s10, n10])), (0, nf.n)("foreground", (0, c.useCallback)(() => {
      t10.current && (s10("foreground"), t10.current = false);
    }, [s10])), i10 = (0, c.useRef)(false), a10 = (0, c.useCallback)((e11) => {
      e11.timeInBackground && !i10.current && e11.timeInBackground > nm && (i10.current = true, window.location.reload());
    }, []), (0, nf.n)("foreground", a10), null;
  });
  nv.displayName = "ConnectionMonitor";
  var nx = e.i(963356);
  e.i(791060);
  var nj = e.i(57606);
  let nb = () => {
    let { user: e10 } = (0, L.G)(), t10 = e10?.id;
    return (0, c.useEffect)(() => {
      let e11, r10;
      if (!t10) return;
      let s10 = false, n10 = () => {
        let r11;
        s10 || e11 || (r11 = _.h.ldClient?.getContext(), r11?.user?.key !== t10) || (e11 = ((e12) => {
          if ("function" == typeof requestIdleCallback) {
            let t12 = requestIdleCallback(e12, { timeout: 5e3 });
            return () => cancelIdleCallback(t12);
          }
          let t11 = setTimeout(e12, 0);
          return () => clearTimeout(t11);
        })(() => {
          _.h.get("dummyGlobalExposureCheck");
        }));
      };
      return Promise.all([_.h.initializePromise, s6.f.loadSdkPromise]).then(() => {
        s10 || (r10 = _.h.onChange(n10), n10());
      }), () => {
        s10 = true, r10?.(), e11?.();
      };
    }, [t10]), null;
  };
  var ny = e.i(743373), nw = e.i(613616), nO = e.i(555145), nk = e.i(344233), nE = e.i(775493), nS = e.i(704077), nC = e.i(112010), nP = e.i(588183), nA = e.i(575329), nI = e.i(751827), nR = e.i(306841), nD = e.i(50034), nT = e.i(877763), nM = e.i(406112), nN = e.i(16120), nz = e.i(575084), nU = e.i(541075), nL = e.i(896620), n_ = e.i(28561), nF = e.i(24246), nW = e.i(598999), nB = e.i(783212), nG = e.i(451097), nH = e.i(731378);
  let nq = "gml-spacer-debug-style", nV = "data-debug-spacers", nX = `
[${nV}] .gml-spacer {
  outline: 1px dashed rgb(139 147 238 / 0.9);
  outline-offset: -1px;
  background: repeating-linear-gradient(
    45deg,
    rgb(139 147 238 / 0.14) 0 6px,
    transparent 6px 12px
  );
}
[${nV}] .gml-spacer::after {
  content: attr(data-mode) "\xB7" attr(data-axis);
  position: absolute;
  top: 0;
  inset-inline-start: 0;
  z-index: 2;
  padding: 1px 4px;
  border-radius: 0 0 4px 0;
  background: rgb(139 147 238 / 0.9);
  color: #fff;
  font: 700 9px/1.4 monospace;
  pointer-events: none;
  user-select: none;
}
`, nJ = (0, nH.S)({ showSpacerDebugOverlay: true });
  e.i(905506);
  var nY = e.i(792565), nK = e.i(428683), nQ = e.i(188407);
  let nZ = () => {
    let e10 = (0, sZ.g)(nH.Z), t10 = (0, nQ.W)(), [r10, s10] = (0, c.useState)({ width: 0, height: 0 });
    return ((0, c.useEffect)(() => {
      let e11 = () => {
        s10({ width: window.innerWidth, height: window.innerHeight });
      };
      return e11(), window.addEventListener("resize", e11), () => window.removeEventListener("resize", e11);
    }, []), e10) ? (0, a.jsx)(nK.f, { position: "fixed", bottom: "0px", left: "100px", dir: "ltr", px: "4", py: "2", bg: "gray.700", color: "white", zIndex: 99999, fontSize: "xs", borderTopRadius: "lg", _hover: { opacity: 1 }, textAlign: "center", cursor: "default", children: (0, a.jsxs)(nw.f, { alignItems: "center", gap: 2, children: [(0, a.jsx)(nK.f, { children: t10 }), (0, a.jsxs)(nK.f, { children: ["(", r10.width, "px \xD7 ", r10.height, "px)"] })] }) }) : null;
  };
  var n$ = e.i(654656), n0 = e.i(397394), n1 = e.i(964369);
  let n3 = (e10) => {
    let t10 = e10.tagName.toLowerCase(), r10 = Array.from(e10.classList).slice(0, 3).join(".");
    return r10 ? `${t10}.${r10}` : t10;
  }, n4 = (0, c.memo)(() => {
    let e10 = (0, sZ.g)(nH.c), [t10, r10] = (0, c.useState)(null);
    if ((0, c.useEffect)(() => {
      if (!e10) return;
      let t11 = 0, s11 = (e11) => {
        t11 || (t11 = requestAnimationFrame(() => {
          t11 = 0, r10(((e12, t12, r11) => {
            if (!(e12 instanceof Element)) return null;
            let s12 = (0, n1.x)();
            if (!s12.length) return null;
            for (let n11 = e12; n11 && n11 !== document.documentElement; n11 = n11.parentElement) {
              let e13 = (0, n1.S)(n11, s12);
              if (e13.length) return { elementLabel: n3(n11), rules: e13, x: t12, y: r11 };
            }
            return null;
          })(e11.target, e11.clientX, e11.clientY));
        }));
      };
      return document.addEventListener("mousemove", s11, true), () => {
        document.removeEventListener("mousemove", s11, true), t11 && cancelAnimationFrame(t11), r10(null);
      };
    }, [e10]), !e10 || !t10) return null;
    let s10 = Math.max(8, Math.min(t10.x + 16, window.innerWidth - 360 - 16)), n10 = Math.max(8, Math.min(t10.y + 16, window.innerHeight - 240));
    return (0, a.jsx)(nK.f, { position: "fixed", style: { left: `${s10}px`, top: `${n10}px` }, dir: "ltr", zIndex: 99999, pointerEvents: "none", userSelect: "none", w: "360px", maxH: "220px", overflow: "hidden", bg: "blackAlpha.900", color: "white", fontFamily: "mono", fontSize: "11px", lineHeight: "16px", borderRadius: "md", px: 3, py: 2, shadow: "lg", children: (0, a.jsxs)(n$.f, { align: "start", spacing: 1, w: "100%", children: [(0, a.jsx)(nK.f, { color: "gray.400", children: t10.elementLabel }), t10.rules.map((e11, t11) => {
      let r11 = n0.f[e11.source];
      return (0, a.jsxs)(nK.f, { children: [(0, a.jsxs)(nK.f, { display: "inline-block", px: 1, borderRadius: "sm", bg: r11?.color ?? "gray.500", color: "white", wordBreak: "break-all", children: [r11?.label ?? e11.source, e11.condition ? ` \u2022 ${e11.condition}` : "", " \u2022 ", e11.selector] }), e11.declarations.map((e12, t12) => (0, a.jsx)(nK.f, { ps: 3, color: "gray.100", wordBreak: "break-all", children: e12 }, t12))] }, t11);
    })] }) });
  });
  n4.displayName = "CustomCssInspector";
  var n8 = e.i(675316), n5 = e.i(865799), n6 = e.i(647715);
  let n2 = () => {
    let e10 = (0, sZ.g)(n6.c), t10 = (0, sZ.g)(n6.P);
    return (0, a.jsx)(n5.f, { variant: "solid", colorScheme: "purple", role: "status", children: null === e10 ? t10 ? (0, a.jsx)(sX.O, { id: "XX6nsA" }) : (0, a.jsx)(sX.O, { id: "4e7BUl" }) : (0, a.jsx)(sX.O, { id: "T57gLR", values: { credits: e10 } }) });
  }, n7 = (0, nH.X)({ showDebugCardView: true }), n9 = (0, nH.u)({ showGmlInspector: true }), ie = (0, nH.$)({ showProsemirrorDevTools: true }), it = (0, n_.default)("mod+alt+shift+g"), ir = (0, c.forwardRef)((e10, t10) => (0, a.jsx)(ny.E, { ref: t10, tabIndex: 0, _focus: { shadow: "outline" }, transitionProperty: "common", transitionDuration: "normal", width: "40px", height: "40px", src: "https://res.cloudinary.com/bizzaboprod/image/upload/q_auto:best,c_crop,g_custom/v1560896151/yecilv8jlrtehq3zmea2.png", shadow: "base", outline: "none", alignItems: "center", flexDirection: "column", cursor: "pointer", _groupHover: { shadow: "0 0 0 3px #CBD5E0", opacity: 1 }, ...e10 }));
  ir.displayName = "TriggerAvatar";
  let is = ({ position: e10, setPosition: t10, restingOpacity: r10, showCreditsBadge: s10, avatar: n10 }) => (0, a.jsx)(nL.f, { label: "Feature Flags", children: (0, a.jsxs)(nO.f, { className: "group", children: ["bottom-right" === e10 && (0, a.jsx)(nk.f, { size: "xs", icon: (0, a.jsx)(nU.f, { icon: nz.eI }), "aria-label": "Toggle position", opacity: r10, _groupHover: { opacity: 1 }, onClick: () => t10("bottom-left") }), n10, s10 && (0, a.jsx)(n2, {}), "bottom-left" === e10 && (0, a.jsx)(nk.f, { size: "xs", icon: (0, a.jsx)(nU.f, { icon: nz.t6 }), "aria-label": "Toggle position", opacity: r10, _groupHover: { opacity: 1 }, onClick: () => t10("bottom-right") })] }) }), ii = (0, c.memo)(() => {
    let e10, t10 = (0, c.useRef)(null), { isGammaOrgUser: r10 } = (0, L.G)();
    !(function() {
      let e11 = (0, sZ.t)(), t11 = (0, sZ.g)(nH.Z), [r11, s11] = (0, nY.j)("showBreakpoint", false);
      (0, c.useEffect)(() => {
        r11 && e11((0, nH.R)({ showBreakpoint: true }));
      }, [e11, r11]), (0, c.useEffect)(() => {
        s11(t11);
      }, [s11, t11]);
    })(), (0, nG.f)("showProsemirrorDevTools", nH.v, ie), (0, nG.f)("showGmlInspector", nH.W, n9), (0, nG.f)("showDebugCardView", nH.q, n7), (0, nF.U)(), e10 = (0, nG.f)("showSpacerDebugOverlay", nH.n, nJ), (0, c.useEffect)(() => {
      if (!e10) return void document.body.removeAttribute(nV);
      if (!document.getElementById(nq)) {
        let e11 = document.createElement("style");
        e11.id = nq, e11.textContent = nX, document.head.appendChild(e11);
      }
      return document.body.setAttribute(nV, ""), () => {
        document.body.removeAttribute(nV);
      };
    }, [e10]), (0, nB.m)(), (0, nW.F)();
    let [s10, n10] = (0, nY.j)("featureFlagDevtoolBallPosition", "bottom-left"), [i10] = (0, nY.j)("showCreditsBadge", false);
    (0, c.useEffect)(() => {
      if (true !== r10) return;
      let e11 = (e12 = true) => {
        document.cookie = "gammadebug=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/", document.cookie = "gammadebug=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/docs";
        let t12 = /* @__PURE__ */ new Date();
        t12.setTime(t12.getTime() + 7776e6), document.cookie = `gammadebug=${e12 ? "gtpwtw" : "false"}; expires=${t12.toUTCString()}; path=/`, e12 !== m.S.DEBUG_ENABLED && window.location.reload();
      };
      window.gammaDebug = e11, /-gamma-app\.vercel\.app$/.test(window.location.hostname) && !document.cookie.includes("gammadebug=") && e11(true);
      let t11 = (t12) => {
        it(t12) && (t12.preventDefault(), e11());
      };
      return window.addEventListener("keydown", t11), () => {
        window.removeEventListener("keydown", t11);
      };
    }, [r10]);
    let o10 = (0, nM.f)(), l10 = (0, nN.f)(), d2 = (0, c.useMemo)(() => {
      let e11;
      return e11 = l10.components?.Switch?.baseStyle, { ...l10, direction: "ltr", components: { ...l10.components, Switch: { ...l10.components?.Switch, baseStyle: (t11) => {
        let r11 = "function" == typeof e11 ? e11(t11) : e11;
        return { ...r11, container: { ...r11?.container, _rtl: { "--switch-thumb-x": "var(--switch-track-diff)" } } };
      } } } };
    }, [l10]);
    if (!(0, s3.Q)() || !m.S.DEBUG_ENABLED) return null;
    let h2 = (0, N.r)(), p2 = h2 || i10 ? 1 : 0;
    return (0, a.jsxs)(nT.J, { theme: d2, children: [(0, a.jsx)(nZ, {}), (0, a.jsx)(n4, {}), (0, a.jsx)(nw.f, { zIndex: "overlay", position: "fixed", bottom: "16px", left: "16px", dir: "ltr", transform: "bottom-right" === s10 ? "translateX(calc(100vw - 100% - 32px))" : void 0, transition: "transform 0.5s", children: h2 ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(is, { position: s10, setPosition: n10, restingOpacity: p2, showCreditsBadge: i10, avatar: (0, a.jsx)(ir, { opacity: p2, onClick: o10.onOpen }) }), o10.isOpen && (0, a.jsx)(u.default, { children: (0, a.jsx)("meta", { name: "viewport", content: "width=device-width, user-scalable=no" }) }), (0, a.jsxs)(nE.n, { isOpen: o10.isOpen, onClose: o10.onClose, size: "full", scrollBehavior: "inside", children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { dir: "ltr", children: [(0, a.jsx)(nA.f, { children: "Feature flags" }), (0, a.jsx)(nC.f, {}), (0, a.jsx)(nS.f, { p: 0, children: (0, a.jsx)(n8.f, { as: nw.f, width: "100%", maxH: "100%", h: "100%", initialFocusRef: t10, isOpen: o10.isOpen }) })] })] })] }) : (0, a.jsx)(nR.f, { placement: "top", initialFocusRef: t10, children: ({ isOpen: e11 }) => (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(is, { position: s10, setPosition: n10, restingOpacity: p2, showCreditsBadge: i10, avatar: (0, a.jsx)(nD.f, { children: (0, a.jsx)(ir, { opacity: p2, ...e11 && { shadow: "0 0 0 3px #CBD5E0", opacity: 1 } }) }) }), (0, a.jsx)(n8.f, { initialFocusRef: t10, isOpen: e11 })] }) }) })] });
  });
  ii.displayName = "FeatureFlagDevtoolBall";
  var ia = e.i(201491);
  e.i(500711);
  var io = e.i(500190), il = e.i(413479), ic = e.i(830296);
  let id = `${ic.default.baseUrl}${ic.default.shim}`, iu = ic.default.files[ic.default.shim].served, ih = () => {
    let e10 = document.createElement("script");
    e10.src = id, e10.async = true, e10.integrity = iu, e10.crossOrigin = "anonymous", document.head.appendChild(e10);
  }, ip = () => {
    let e10 = window;
    if ("function" == typeof e10.Intercom) {
      e10.Intercom("reattach_activator"), e10.Intercom("update", e10.intercomSettings);
      return;
    }
    e10.intercomSettings = { ...e10.intercomSettings, api_base: "https://api-iam.intercom.io" };
    let t10 = (...e11) => t10.c(e11);
    t10.q = [], t10.c = (e11) => t10.q.push(e11), e10.Intercom = t10, "complete" === document.readyState ? ih() : window.addEventListener("load", ih, { once: true });
  }, ig = ({ waitForConsent: e10 = false }) => {
    let t10 = !(0, N._)() && !(0, nt.F)();
    (0, c.useEffect)(() => {
      if (t10 && !e10 && ip(), t10 && e10) return (0, nl.a)(no.X.Functional, () => {
        ip(), (0, il.I)(), (0, il.T)();
      });
    }, [t10, e10]);
    let r10 = (0, sZ.g)(ne.u);
    return (0, s3.Q)() && t10 ? (0, a.jsx)("style", { children: `
       #intercom-container > div {
         display: ${r10 ? "block" : "none"} !important;
       }
       div.intercom-app .intercom-borderless-frame,
       div.intercom-app .intercom-messenger-frame  {
         transform: translateY(calc(${r10 ? "0px" : "100% + 20px"})) !important;
       }
     ` }) : null;
  };
  e.i(312434);
  var im = e.i(151345), iv = e.i(498682), ix = e.i(620801), ij = e.i(974727), ib = e.i(652474), iy = e.i(727961), iw = e.i(337337), iO = e.i(819197), ik = e.i(887527), iE = e.i(976154), iS = e.i(965580), iC = e.i(334199), iP = e.i(474536), iA = e.i(969641), iI = e.i(75495), iR = e.i(103104), iD = e.i(601583);
  let iT = ({ onClose: e10, reason: t10, billingProvider: r10, nextCreditRefillTime: s10 }) => {
    let n10 = s10 ? new Date(s10) : null, i10 = n10 && n10.getTime() > Date.now() ? (0, iD.C)(s10, "PPP") : null, o10 = r10 === iE.mQ.AppStore;
    return (0, a.jsxs)(nE.n, { isOpen: true, onClose: e10, size: "md", isCentered: true, children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { children: [(0, a.jsx)(nA.f, { children: "upgrade" === t10 ? (0, a.jsx)(sX.O, { id: "fJjRkY", values: { GAMMA_PROPER_NOUN: iR.Wk } }) : (0, a.jsx)(sX.O, { id: "mK1VNx", values: { GAMMA_PROPER_NOUN: iR.Wk } }) }), (0, a.jsx)(nC.f, {}), (0, a.jsx)(nS.f, { children: "upgrade" === t10 ? o10 ? (0, a.jsx)(sX.O, { id: "yDwMue", values: { GAMMA_PROPER_NOUN: iR.Wk } }) : (0, a.jsx)(sX.O, { id: "CbkyNr", values: { GAMMA_PROPER_NOUN: iR.Wk } }) : (0, a.jsxs)(a.Fragment, { children: [o10 ? (0, a.jsx)(sX.O, { id: "YQznHP", values: { GAMMA_PROPER_NOUN: iR.Wk } }) : (0, a.jsx)(sX.O, { id: "ExH562", values: { GAMMA_PROPER_NOUN: iR.Wk } }), " ", i10 ? (0, a.jsx)(sX.O, { id: "UU9vwq", values: { formattedRefillDate: i10 } }) : (0, a.jsx)(sX.O, { id: "59JIDq" })] }) }), (0, a.jsx)(iI.f, { children: (0, a.jsx)(iA.f, { variant: "solid", onClick: e10, children: (0, a.jsx)(sX.O, { id: "76gPWk" }) }) })] })] });
  };
  var iM = e.i(656806), iN = e.i(468738), iz = e.i(620020), iU = e.i(147349), iL = e.i(936150);
  let i_ = (e10, t10) => e10?.price ? e10.price / (0, M.c)(e10.currency) * t10 : void 0, iF = ({ creditCost: e10, creditAmount: t10 }) => {
    let { price: r10, currency: s10 } = e10 ?? {}, n10 = (0, M.c)(s10), i10 = r10 ? t10 / 100 * r10 / n10 : null;
    return i10 ? (0, iL.f)(i10, { currency: s10 }) : null;
  }, iW = ({ workspaceId: e10, creditAmount: t10, creditCost: r10 }) => {
    let s10 = ((e11) => {
      let [t11, r11] = (0, c.useState)(e11);
      return (0, c.useEffect)(() => {
        let t12 = setTimeout(() => r11(e11), 500);
        return () => clearTimeout(t12);
      }, [e11, 500]), t11;
    })(t10), n10 = s10 === t10, i10 = !!e10 && t10 > 0, { data: a10, loading: o10, error: l10 } = (0, iy.Ng)({ variables: { input: { workspaceId: e10 ?? "", amount: s10 } }, skip: !i10 || !n10 }), d2 = n10 && !o10 ? a10?.previewCreditsPurchase : null;
    return d2 ? { amountDueFormatted: (0, iL.f)(d2.total / (0, M.c)(d2.currency), { currency: d2.currency }), isLoading: false } : { amountDueFormatted: iF({ creditCost: r10, creditAmount: t10 }), isLoading: i10 && !l10 };
  };
  var iB = e.i(876247), iG = e.i(266221), iH = e.i(468911), iq = e.i(996651), iV = e.i(579650), iX = e.i(865639), iJ = e.i(965837);
  let iY = ({ value: e10, onChange: t10, placeholder: r10, minValue: s10, isDisabled: n10 = false, error: i10 = null }) => (0, a.jsxs)(iq.K, { isInvalid: null !== i10, children: [(0, a.jsx)(iJ.H, { children: (0, a.jsx)(iX.f, { type: "number", value: e10 || "", onChange: (e11) => t10(parseInt(e11.target.value, 10) || 0), placeholder: r10, isDisabled: n10, min: s10, step: iH.P.CREDIT_STEP }) }), i10 && (0, a.jsx)(iV.f, { children: i10 })] }), iK = ({ subscription: e10, product: t10, credits: r10, creditCost: s10, onClose: n10, modalOpenedSource: i10 }) => {
    let o10 = (0, iz.f)(), l10 = (0, iN.T)(), { rechargeEnabled: d2, rechargeThreshold: u2, rechargeAmount: h2 } = (0, iS.f)(e10?.workspaceId), p2 = iH.f?.[t10.key]?.recharge, [f2, g2] = (0, c.useState)(d2 ? h2 ?? p2.amount.start : p2.amount.start), [m2, v2] = (0, c.useState)(d2 ? u2 ?? p2.threshold.start : p2.threshold.start), { amountDueFormatted: j2, isLoading: b2 } = iW({ workspaceId: e10?.workspaceId, creditAmount: f2, creditCost: s10 }), [y2, { loading: w2 }] = (0, iy.fc)({ refetchQueries: ["creditsAutoPurchase"] }), O2 = e10?.products?.[0]?.units === 1, { blockPayments: k2 } = (0, iG.U)(), E2 = (0, iH.g)(m2), S2 = (0, iH.y)(f2), C2 = () => {
      o10({ title: (0, a.jsx)(sX.O, { id: "daCsuT" }), description: (0, a.jsx)(sX.O, { id: "pr91_M" }), status: "error", position: "top", duration: 9e3, isClosable: true });
    };
    return (0, a.jsxs)(a.Fragment, { children: [(0, a.jsxs)(n$.f, { alignItems: "start", spacing: 4, children: [(0, a.jsxs)(n$.f, { alignItems: "start", w: "100%", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "wb4MVq" }) }), (0, a.jsx)(iY, { value: m2, onChange: v2, placeholder: sV.X._({ id: "FPM42p" }), minValue: iH.P.MIN_THRESHOLD, isDisabled: w2, error: E2 })] }), (0, a.jsxs)(n$.f, { alignItems: "start", w: "100%", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "iGc2SS" }) }), (0, a.jsx)(iY, { value: f2, onChange: g2, placeholder: sV.X._({ id: "lsV3Ya" }), minValue: iH.P.MIN_CREDITS_PURCHASE, isDisabled: w2, error: S2 })] }), (0, a.jsxs)(n$.f, { spacing: 2, alignItems: "start", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "8AULTO" }) }), (0, a.jsx)(ik.f, { children: O2 ? (0, a.jsx)(sX.O, { id: "pwFZDU", values: { creditThreshold: m2, creditAmount: f2 }, components: { 0: (0, a.jsx)("strong", {}), 1: (0, a.jsx)("strong", {}) } }) : (0, a.jsx)(sX.O, { id: "X5pPtd", values: { creditThreshold: m2, creditAmount: f2 }, components: { 0: (0, a.jsx)("strong", {}), 1: (0, a.jsx)("strong", {}) } }) })] }), (0, a.jsxs)(n$.f, { bg: "blue.50", p: 4, w: "100%", rounded: "lg", alignItems: "start", children: [(0, a.jsxs)(nO.f, { justifyContent: "space-between", w: "100%", children: [(0, a.jsx)(ik.f, { fontSize: "lg", fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "p69GUm" }) }), (0, a.jsx)(ik.f, { fontSize: "lg", fontWeight: "semibold", children: b2 ? (0, a.jsx)(iU.f, { size: "sm" }) : j2 })] }), (0, a.jsx)(ik.f, { fontWeight: "thin", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "C0VHmp" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "thin" })] })] }), k2 && (0, a.jsx)(iB.f, { blockedAction: "payment", updateYourBillingInformationReason: d2 ? (0, a.jsx)(sX.O, { id: "Umf7rX" }) : (0, a.jsx)(sX.O, { id: "c-nyVE" }) }), (0, a.jsx)(iA.f, { onClick: () => {
      if (!k2 && e10.workspaceId) try {
        y2({ variables: { input: { workspaceId: e10.workspaceId, productPriceId: s10?.id, creditsThreshold: m2, creditsToAdd: f2, enabled: true } }, onCompleted: () => {
          n10(), o10({ title: r10 < m2 ? d2 ? (0, a.jsx)(sX.O, { id: "UxEuUA" }) : (0, a.jsx)(sX.O, { id: "c0XqOU" }) : d2 ? (0, a.jsx)(sX.O, { id: "HJQnmN" }) : (0, a.jsx)(sX.O, { id: "SsP_8Q" }), status: "success", position: "top", duration: 5e3 }), l10?.track(x.o.CREDITS_AUTO_RECHARGE_UPDATED, { source: i10, current_balance: r10, current_recharge_enabled: d2, current_recharge_threshold: u2, current_recharge_amount: h2, new_recharge_threshold: m2, new_recharge_amount: f2, new_recharge_enabled: true, cost: s10?.price ? s10.price / (0, M.c)(s10.currency) * f2 : void 0, currency: s10?.currency });
        }, onError: () => {
          C2();
        } });
      } catch (e11) {
        console.error("Failed to update credits auto purchase:", e11), C2();
      }
    }, variant: "solid", w: "100%", fontSize: "sm", my: 4, isDisabled: w2 || k2 || null !== E2 || null !== S2, leftIcon: w2 ? (0, a.jsx)(iU.f, { size: "xs" }) : void 0, children: d2 ? w2 ? (0, a.jsx)(sX.O, { id: "QV52jP" }) : (0, a.jsx)(sX.O, { id: "DZ7o4_" }) : w2 ? (0, a.jsx)(sX.O, { id: "mWN-qw" }) : (0, a.jsx)(sX.O, { id: "tJYKc2" }) })] });
  };
  var iQ = e.i(29215), iZ = e.i(40317), i$ = e.i(404529), i0 = e.i(531768), i1 = e.i(131669);
  let i3 = ({ hostedInvoiceUrl: e10 }) => (0, a.jsxs)(iZ.f, { status: "info", children: [(0, a.jsx)(i0.f, {}), (0, a.jsxs)(n$.f, { align: "start", spacing: 3, flex: 1, children: [(0, a.jsxs)(n$.f, { align: "start", spacing: 0, children: [(0, a.jsx)(i1.f, { children: (0, a.jsx)(sX.O, { id: "f3-KbS" }) }), (0, a.jsx)(i$.f, { children: (0, a.jsx)(sX.O, { id: "Hk8065", values: { STRIPE_PROPER_NOUN: iR.me } }) })] }), (0, a.jsx)(iA.f, { as: "a", href: e10, target: "_blank", rel: "noopener noreferrer", variant: "solid", size: "sm", rightIcon: (0, a.jsx)(iQ.f, {}), children: (0, a.jsx)(sX.O, { id: "tyEe33", values: { STRIPE_PROPER_NOUN: iR.me } }) })] })] });
  var i4 = e.i(533879);
  let i8 = (e10) => {
    if ("string" != typeof e10) return null;
    try {
      return "https:" === new URL(e10).protocol ? e10 : null;
    } catch {
      return null;
    }
  }, i5 = () => {
    let e10 = (0, iz.f)();
    return (0, c.useCallback)((t10) => {
      let r10 = ((e11) => {
        if (!(e11 instanceof i4.o)) return null;
        for (let t11 of e11.graphQLErrors) if (t11.extensions?.code === "credits_purchase_authentication_required") return i8(t11.extensions?.hostedInvoiceUrl);
        return null;
      })(t10);
      return r10 ? { pendingAuthentication: true, hostedInvoiceUrl: r10 } : (e10({ title: (0, a.jsx)(sX.O, { id: "xiddf0" }), description: (0, a.jsx)(sX.O, { id: "pr91_M" }), status: "error", position: "top", duration: 5e3, isClosable: true }), { pendingAuthentication: false, hostedInvoiceUrl: null });
    }, [e10]);
  }, i6 = ({ onPaid: e10 }) => {
    let t10 = (0, sZ.g)(n6.I), r10 = t10 ? t10.userPurchased + t10.workspacePurchased : null, s10 = (0, c.useRef)(r10), n10 = (0, c.useRef)(e10);
    n10.current = e10;
    let [i10, a10] = (0, c.useState)(null), o10 = (0, c.useCallback)((e11, t11) => {
      a10({ hostedInvoiceUrl: e11, amount: t11 });
    }, []);
    return (0, c.useEffect)(() => {
      let e11 = s10.current;
      s10.current = r10, i10 && null !== r10 && null !== e11 && !(r10 <= e11) && (a10(null), n10.current(i10.amount));
    }, [i10, r10]), { pendingPaymentUrl: i10?.hostedInvoiceUrl ?? null, isAwaitingPayment: null !== i10, holdForAuthentication: o10 };
  }, i2 = ({ subscription: e10, productKey: t10, creditCost: r10, credits: s10, onClose: n10, modalOpenedSource: i10 }) => {
    let o10 = (0, iz.f)(), l10 = (0, iN.T)(), d2 = i5(), { pendingPaymentUrl: u2, isAwaitingPayment: h2, holdForAuthentication: p2 } = i6({ onPaid: () => {
      n10(), k2();
    } }), f2 = iH.f[t10].oneTime, [g2, m2] = (0, c.useState)(f2.amount.start), { amountDueFormatted: v2, isLoading: j2 } = iW({ workspaceId: e10.workspaceId, creditAmount: g2, creditCost: r10 }), [b2, { loading: y2 }] = (0, iy.FY)(), w2 = (0, iH.y)(g2), O2 = { source: i10, current_balance: s10, credits_amount: g2, cost: r10?.price ? r10.price / (0, M.c)(r10.currency) * g2 : void 0, currency: r10?.currency }, k2 = () => {
      o10({ title: (0, a.jsx)(sX.O, { id: "nSu1Pt", values: { creditAmount: g2 } }), status: "success", position: "top", duration: 5e3 }), l10?.track(x.o.CREDITS_PURCHASE_COMPLETED, { ...O2 });
    }, E2 = (e11) => {
      let { pendingAuthentication: t11, hostedInvoiceUrl: r11 } = d2(e11);
      r11 && p2(r11, g2), l10?.track(t11 ? x.o.CREDITS_PURCHASE_AUTHENTICATION_REQUIRED : x.o.CREDITS_PURCHASE_FAILED, { ...O2 });
    }, { blockPayments: S2 } = (0, iG.U)();
    return (0, a.jsxs)(a.Fragment, { children: [(0, a.jsxs)(n$.f, { alignItems: "start", spacing: 4, w: "100%", children: [(0, a.jsxs)(n$.f, { alignItems: "start", w: "100%", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "iGc2SS" }) }), (0, a.jsx)(iY, { value: g2, onChange: m2, placeholder: sV.X._({ id: "vkAzZZ" }), minValue: iH.P.MIN_CREDITS_PURCHASE, isDisabled: y2 || h2, error: w2 })] }), (0, a.jsxs)(n$.f, { bg: "blue.50", p: 4, w: "100%", rounded: "lg", alignItems: "start", children: [(0, a.jsxs)(nO.f, { justifyContent: "space-between", w: "100%", children: [(0, a.jsx)(ik.f, { fontSize: "lg", fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "tV8kNA" }) }), (0, a.jsx)(ik.f, { fontSize: "lg", fontWeight: "semibold", children: j2 ? (0, a.jsx)(iU.f, { size: "sm" }) : v2 })] }), (0, a.jsx)(ik.f, { fontWeight: "thin", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "C0VHmp" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "thin" })] })] }), u2 && (0, a.jsx)(i3, { hostedInvoiceUrl: u2 }), S2 && (0, a.jsx)(iB.f, { blockedAction: "payment", updateYourBillingInformationReason: (0, a.jsx)(sX.O, { id: "U9Th9I" }) }), (0, a.jsx)(iA.f, { onClick: () => {
      if (!S2 && e10.workspaceId) {
        try {
          b2({ variables: { input: { workspaceId: e10.workspaceId, amount: g2 } }, refetchQueries: ["getCredits"], onCompleted: () => {
            n10(), k2();
          }, onError: (e11) => {
            E2(e11);
          } });
        } catch (e11) {
          console.error("Failed to purchase credits:", e11), E2(e11);
        }
        l10?.track(x.o.CREDITS_PURCHASE_STARTED, { ...O2 });
      }
    }, variant: "solid", w: "100%", fontSize: "sm", my: 4, isDisabled: y2 || S2 || null !== w2 || h2, leftIcon: y2 ? (0, a.jsx)(iU.f, { size: "xs" }) : void 0, children: y2 ? (0, a.jsx)(sX.O, { id: "wdxRmt" }) : (0, a.jsx)(sX.O, { id: "34-TCH" }) })] });
  }, i7 = ({ isBuyCreditsModalOpen: e10, closeBuyCreditsModal: t10, product: r10, subscription: s10, startInAutoRechargeMode: n10, modalOpenedSource: i10 }) => {
    let o10 = (0, iN.T)(), { buyCredits: l10, autoRecharge: d2, isOnePersonWorkspace: u2 } = (0, iP.f)(), h2 = l10.shouldShow && !l10.isDisabled, [p2, f2] = (0, c.useState)(n10 || !h2 ? "recharge" : "one-time"), { rechargeEnabled: g2, rechargeThreshold: m2, rechargeAmount: v2, loading: j2 } = (0, iS.f)(s10?.workspaceId), b2 = r10.key, { credits: y2, lowCreditStatus: w2 } = (0, iC.f)(b2), { data: O2 } = (0, iy.ep)({ variables: { workspaceId: s10.workspaceId, productType: iE.zV.AddOn } }), k2 = O2?.products?.find((e11) => "credits" === e11.key)?.prices?.[0], E2 = (0, c.useRef)(p2), S2 = (0, c.useRef)(false);
    return (0, c.useEffect)(() => {
      if (!S2.current) if ("recharge" === E2.current) {
        if (j2) return;
        S2.current = true, o10?.track(x.o.CREDITS_AUTO_RECHARGE_MODAL_OPENED, { source: i10, current_balance: y2, low_credit_status: w2, current_recharge_enabled: g2, current_recharge_threshold: m2, current_recharge_amount: v2 });
      } else S2.current = true, o10?.track(x.o.CREDITS_PURCHASE_MODAL_OPENED, { source: i10, workspaceId: s10.workspaceId, current_balance: y2, low_credit_status: w2 });
    }, [j2]), (0, a.jsxs)(nE.n, { isOpen: e10, size: "xl", onClose: t10, trapFocus: false, closeOnEsc: true, closeOnOverlayClick: true, children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { "data-id": "buy-credits-modal", children: [(0, a.jsx)(nC.f, { _hover: { bgColor: "blackAlpha.50" } }), (0, a.jsxs)(nS.f, { children: [(0, a.jsx)(nA.f, { px: 0, children: "one-time" === p2 ? (0, a.jsx)(sX.O, { id: "34-TCH" }) : g2 ? (0, a.jsx)(sX.O, { id: "jPpLJz" }) : u2 ? (0, a.jsx)(sX.O, { id: "9n-Q7i" }) : (0, a.jsx)(sX.O, { id: "5WyIEy" }) }), (0, a.jsxs)(n$.f, { alignItems: "start", spacing: 4, children: [h2 && d2.shouldShow && !d2.isDisabled && (0, a.jsxs)(n$.f, { spacing: 2, alignItems: "start", children: [(0, a.jsx)(ik.f, { size: "md", fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "uohV9E" }) }), (0, a.jsx)(nO.f, { children: (0, a.jsx)(iO.f, { isChecked: "recharge" === p2, onChange: () => {
      let e11 = "one-time" === p2 ? "recharge" : "one-time";
      f2(e11), "recharge" === e11 ? o10?.track(x.o.CREDITS_AUTO_RECHARGE_MODAL_OPENED, { source: i10, current_balance: y2, low_credit_status: w2, used_recharge_checkbox: true, current_recharge_enabled: g2, current_recharge_threshold: m2, current_recharge_amount: v2 }) : o10?.track(x.o.CREDITS_PURCHASE_MODAL_OPENED, { source: i10, workspaceId: s10.workspaceId, current_balance: y2, low_credit_status: w2, used_recharge_checkbox: true });
    }, children: (0, a.jsx)(ik.f, { children: (0, a.jsx)(sX.O, { id: "O_Rzj_" }) }) }) })] }), "one-time" === p2 && (0, a.jsx)(i2, { subscription: s10, productKey: b2, creditCost: k2, credits: y2, onClose: t10, modalOpenedSource: i10 }), "recharge" === p2 && (0, a.jsx)(iK, { subscription: s10, product: r10, creditCost: k2, credits: y2, onClose: t10, modalOpenedSource: i10 })] })] })] })] });
  }, i9 = (e10) => (0, a.jsx)(iM.f, { surface: "BuyCreditsModal", blockedBehavior: e10.mobileNoticeExpected ? "notice" : "unexpected", isOpen: e10.isBuyCreditsModalOpen, subscription: e10.subscription, fallback: e10.isBuyCreditsModalOpen ? (0, a.jsx)(iT, { reason: "credits", billingProvider: e10.subscription?.billingProvider, onClose: e10.closeBuyCreditsModal, nextCreditRefillTime: e10.subscription?.nextCreditRefillTime }) : null, children: (0, a.jsx)(ae, { ...e10 }) }), ae = ({ isBuyCreditsModalOpen: e10, closeBuyCreditsModal: t10, subscription: r10, startInAutoRechargeMode: s10 = false, modalOpenedSource: n10 }) => r10 && r10.products?.[0] ? (0, a.jsx)(i7, { isBuyCreditsModalOpen: e10, closeBuyCreditsModal: t10, product: r10.products[0], subscription: r10, startInAutoRechargeMode: s10, modalOpenedSource: n10 }) : null;
  var at = e.i(950327), ar = e.i(960480), as = e.i(736386);
  e.i(188970);
  var an = e.i(905377), ai = e.i(957714), aa = e.i(641099);
  let ao = { plus: [1500, 3e3, 6e3, 15e3], pro: [3e3, 6e3, 15e3, 4e4], ultra: [6e3, 15e3, 4e4, 16e4], team: [3e3, 6e3, 15e3, 4e4], business: [3e3, 6e3, 15e3, 4e4], enterprise: [3e3, 6e3, 15e3, 4e4] }, al = [1500, 3e3, 6e3, 15e3, 4e4, 1e5, 16e4, 25e4, 5e5, 1e6, 15e5, 2e6], ac = [1500, 3e3, 6e3, 15e3, 5e4, 1e5, 25e4, 5e5, 1e6, 15e5, 2e6], ad = [500, 1e3, 2e3, 5e3, 1e4, 2e4, 3e4, 4e4, 5e4], au = { plus: 1500, pro: 6e3, ultra: 15e3, team: 6e3, business: 6e3, enterprise: 6e3 }, ah = ({ workspaceId: e10, creditCost: t10, modalOpenedSource: r10, currentBalance: s10, currentSettings: n10, selection: i10, permissions: o10, chargesImmediately: l10, blockPayments: c2, autoRechargeTooltipContent: d2, disableAutoRechargeLoading: u2, onDisableAutoRecharge: h2, onBack: p2, onSuccess: f2 }) => {
    let { enabled: g2, amount: m2, threshold: v2, loading: j2 } = n10, { amount: b2, threshold: y2, onChangeAmount: w2, onChangeThreshold: O2 } = i10, { canManageWorkspace: k2, canPurchaseCredits: E2, autoRechargeActionsDisabled: S2 } = o10, C2 = (0, iz.f)(), P2 = (0, iN.T)(), [A2, { loading: I2 }] = (0, iy.fc)(), R2 = I2 || u2, { amountDueFormatted: D2, isLoading: T2 } = iW({ workspaceId: e10, creditAmount: b2, creditCost: t10 }), M2 = ac.includes(b2) ? ac : [...ac, b2].sort((e11, t11) => e11 - t11), N2 = ad.includes(y2) ? ad : [...ad, y2].sort((e11, t11) => e11 - t11);
    return j2 ? (0, a.jsx)(nw.f, { justify: "center", py: 10, children: (0, a.jsx)(iU.f, {}) }) : (0, a.jsxs)(n$.f, { align: "stretch", spacing: 4, borderWidth: "1px", rounded: "xl", p: 5, children: [(0, a.jsxs)(aa.f, { columns: { base: 1, md: 2 }, spacing: 4, alignItems: "end", children: [(0, a.jsxs)(n$.f, { align: "stretch", spacing: 1.5, children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "700", children: (0, a.jsx)(sX.O, { id: "2J8LMX" }) }), (0, a.jsx)(ai.f, { size: "sm", rounded: "lg", value: b2, onChange: (e11) => w2(Number(e11.target.value)), children: M2.map((e11) => {
      let t11 = sV.X.number(e11);
      return (0, a.jsx)("option", { value: e11, children: sV.X._({ id: "XM8XRI", values: { amountFormatted: t11 } }) }, e11);
    }) })] }), (0, a.jsxs)(n$.f, { align: "stretch", spacing: 1.5, children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "700", children: (0, a.jsx)(sX.O, { id: "LLzJOZ" }) }), (0, a.jsx)(ai.f, { size: "sm", rounded: "lg", value: y2, onChange: (e11) => O2(Number(e11.target.value)), children: N2.map((e11) => {
      let t11 = sV.X.number(e11);
      return (0, a.jsx)("option", { value: e11, children: sV.X._({ id: "1CpDN8", values: { thresholdFormatted: t11 } }) }, e11);
    }) })] })] }), (0, a.jsxs)(nw.f, { bg: "gray.50", rounded: "lg", px: 4, py: 3, justify: "space-between", align: "center", children: [(0, a.jsxs)(nK.f, { children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "700", children: l10 ? (0, a.jsx)(sX.O, { id: "vUPqvs" }) : (0, a.jsx)(sX.O, { id: "p69GUm" }) }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.500", children: (0, a.jsx)(sX.O, { id: "MlfG_T" }) })] }), (0, a.jsx)(ik.f, { fontSize: "md", fontWeight: "800", children: T2 ? (0, a.jsx)(iU.f, { size: "sm" }) : D2 })] }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.500", children: (0, a.jsx)(sX.O, { id: "-7SeQi" }) }), c2 && (0, a.jsx)(iB.f, { blockedAction: "payment", updateYourBillingInformationReason: g2 ? (0, a.jsx)(sX.O, { id: "Umf7rX" }) : (0, a.jsx)(sX.O, { id: "c-nyVE" }) }), (0, a.jsxs)(aa.f, { columns: { base: 1, md: 2 }, spacing: 3, children: [(0, a.jsx)(iA.f, { variant: "outline", size: "lg", onClick: p2, children: (0, a.jsx)(sX.O, { id: "ubetQ9" }) }), (0, a.jsx)(nL.f, { label: d2, shouldWrapChildren: true, children: (0, a.jsx)(iA.f, { variant: "solid", size: "lg", w: "100%", isDisabled: R2 || c2 || S2 || !g2 && !E2, leftIcon: R2 ? (0, a.jsx)(iU.f, { size: "xs" }) : void 0, onClick: () => {
      c2 || S2 || !e10 || A2({ variables: { input: { workspaceId: e10, productPriceId: t10?.id, creditsThreshold: y2, creditsToAdd: b2, enabled: true } }, onCompleted: () => {
        P2?.track(x.o.CREDITS_AUTO_RECHARGE_UPDATED, { source: r10, current_balance: s10, current_recharge_enabled: g2, current_recharge_threshold: v2, current_recharge_amount: m2, new_recharge_threshold: y2, new_recharge_amount: b2, new_recharge_enabled: true, cost: i_(t10, b2), currency: t10?.currency }), f2(g2 ? { kind: "autoRechargeUpdated", amount: b2, threshold: y2 } : { kind: "autoRechargeOn", amount: b2, threshold: y2, chargesImmediately: l10 });
      }, onError: () => {
        C2({ title: (0, a.jsx)(sX.O, { id: "daCsuT" }), description: (0, a.jsx)(sX.O, { id: "pr91_M" }), status: "error", position: "top", duration: 9e3, isClosable: true });
      } });
    }, children: g2 ? (0, a.jsx)(sX.O, { id: "y3aU20" }) : (0, a.jsx)(sX.O, { id: "tJYKc2" }) }) })] }), g2 && (0, a.jsx)(iA.f, { size: "sm", variant: "plain", color: "red.500", alignSelf: "center", isDisabled: R2 || !k2, onClick: h2, children: (0, a.jsx)(sX.O, { id: "O178SL" }) })] });
  }, ap = ({ selected: e10, isDisabled: t10, onSelect: r10, children: s10 }) => (0, a.jsx)(iA.f, { variant: "outline", isDisabled: t10, h: "auto", py: 4, rounded: "lg", borderWidth: e10 ? 2 : 1, borderColor: e10 ? "deepocean.500" : "gray.200", boxShadow: e10 ? "sm" : "none", _hover: { borderColor: "deepocean.400", boxShadow: "sm" }, onClick: r10, children: (0, a.jsx)(n$.f, { spacing: 1, children: s10 }) }), af = ({ workspaceId: e10, productKey: t10, creditCost: r10, modalOpenedSource: s10, currentBalance: n10, quickAmount: i10, otherAmount: o10, onSelectQuickAmount: l10, onSelectOtherAmount: c2, blockPayments: d2, canManageWorkspace: u2, nonAdminTooltipContent: h2, onSuccess: p2 }) => {
    let f2 = (0, iN.T)(), g2 = i5(), { pendingPaymentUrl: m2, isAwaitingPayment: v2, holdForAuthentication: j2 } = i6({ onPaid: (e11) => p2({ kind: "purchase", amount: e11 }) }), [b2, { loading: y2 }] = (0, iy.FY)(), w2 = ao[t10], O2 = al.filter((e11) => !ao[t10].includes(e11)), k2 = o10 ?? i10, { amountDueFormatted: E2, isLoading: S2 } = iW({ workspaceId: e10, creditAmount: k2, creditCost: r10 });
    return (0, a.jsxs)(n$.f, { align: "stretch", spacing: 3.5, children: [(0, a.jsx)(aa.f, { columns: { base: 1, md: 2 }, spacing: 3, children: w2.map((e11) => {
      let t11 = sV.X.number(e11);
      return (0, a.jsxs)(ap, { selected: null === o10 && e11 === i10, isDisabled: v2, onSelect: () => {
        l10(e11), c2(null);
      }, children: [(0, a.jsx)(ik.f, { fontSize: "md", fontWeight: "600", children: (0, a.jsx)(sX.O, { id: "XM8XRI", values: { amountFormatted: t11 } }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", children: iF({ creditCost: r10, creditAmount: e11 }) })] }, e11);
    }) }), (0, a.jsxs)(n$.f, { align: "stretch", spacing: 1.5, children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "700", children: (0, a.jsx)(sX.O, { id: "Xk_tf4" }) }), (0, a.jsx)(ai.f, { rounded: "lg", isDisabled: v2, placeholder: sV.X._({ id: "Y2l7lo" }), borderWidth: o10 ? 2 : 1, borderColor: o10 ? "deepocean.500" : "gray.200", bg: o10 ? "sky.50" : "white", color: o10 ? "deepocean.600" : void 0, fontWeight: o10 ? "600" : void 0, value: o10 ?? "", onChange: (e11) => c2(e11.target.value ? Number(e11.target.value) : null), children: O2.map((e11) => {
      let t11 = sV.X.number(e11), s11 = iF({ creditCost: r10, creditAmount: e11 });
      return (0, a.jsx)("option", { value: e11, children: sV.X._({ id: "DP4AU8", values: { amountFormatted: t11, amountPrice: s11 } }) }, e11);
    }) })] }), (0, a.jsxs)(n$.f, { align: "stretch", spacing: 1.5, bg: "gray.50", rounded: "lg", px: 4, py: 3, children: [(0, a.jsxs)(nw.f, { justify: "space-between", fontSize: "sm", children: [(0, a.jsx)(ik.f, { color: "gray.600", children: (0, a.jsx)(sX.O, { id: "lDIOek" }) }), (0, a.jsx)(ik.f, { fontWeight: "700", children: sV.X.number(k2) })] }), (0, a.jsxs)(nw.f, { justify: "space-between", fontSize: "sm", children: [(0, a.jsx)(ik.f, { color: "gray.600", children: (0, a.jsx)(sX.O, { id: "MYggMZ" }) }), (0, a.jsx)(ik.f, { fontWeight: "700", children: S2 ? (0, a.jsx)(iU.f, { size: "xs" }) : E2 })] }), (0, a.jsxs)(nw.f, { justify: "space-between", fontSize: "sm", children: [(0, a.jsx)(ik.f, { color: "gray.600", children: (0, a.jsx)(sX.O, { id: "ENEPLY" }) }), (0, a.jsx)(ik.f, { fontWeight: "700", children: (0, a.jsx)(sX.O, { id: "IkVKwR" }) })] })] }), m2 && (0, a.jsx)(i3, { hostedInvoiceUrl: m2 }), d2 && (0, a.jsx)(iB.f, { blockedAction: "payment", updateYourBillingInformationReason: (0, a.jsx)(sX.O, { id: "U9Th9I" }) }), (0, a.jsx)(nL.f, { label: h2, shouldWrapChildren: true, children: (0, a.jsx)(iA.f, { variant: "solid", size: "lg", w: "100%", isDisabled: y2 || d2 || !u2 || v2, leftIcon: y2 ? (0, a.jsx)(iU.f, { size: "xs" }) : void 0, onClick: () => {
      if (d2 || !u2 || !e10) return;
      let t11 = { source: s10, current_balance: n10, credits_amount: k2, cost: i_(r10, k2), currency: r10?.currency };
      b2({ variables: { input: { workspaceId: e10, amount: k2 } }, refetchQueries: ["getCredits"], onCompleted: () => {
        f2?.track(x.o.CREDITS_PURCHASE_COMPLETED, { ...t11 }), p2({ kind: "purchase", amount: k2 });
      }, onError: (e11) => {
        let { pendingAuthentication: r11, hostedInvoiceUrl: s11 } = g2(e11);
        s11 && j2(s11, k2), f2?.track(r11 ? x.o.CREDITS_PURCHASE_AUTHENTICATION_REQUIRED : x.o.CREDITS_PURCHASE_FAILED, { ...t11 });
      } }), f2?.track(x.o.CREDITS_PURCHASE_STARTED, { ...t11 });
    }, children: (0, a.jsx)(sX.O, { id: "FbHdKB", values: { buyAmountDue: E2 } }) }) })] });
  };
  var ag = e.i(676828), am = e.i(376067), av = e.i(851734), ax = e.i(427001), aj = e.i(524473);
  let ab = ({ amount: e10, claimStatus: t10, onClaim: r10 }) => {
    let s10 = sV.X.number(e10), n10 = (0, nQ.Z)({ base: "md", md: "sm" });
    return (0, a.jsxs)(n$.f, { align: "stretch", spacing: 2.5, borderWidth: "1.5px", borderColor: "deepocean.500", bg: "sky.50", rounded: "xl", p: 5, children: [(0, a.jsxs)(nO.f, { spacing: 2, children: [(0, a.jsx)(ax.f, { as: nU.f, icon: aj.HU, color: "deepocean.500", boxSize: 4 }), (0, a.jsx)(ag.f, { size: "sm", children: (0, a.jsx)(sX.O, { id: "N0jt-n", values: { GAMMA_5_PROPER_NOUN: iR.xa } }) })] }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", flex: "1", children: (0, a.jsx)(sX.O, { id: "bJ1BMu", values: { amountFormatted: s10, GAMMA_5_PROPER_NOUN: iR.xa } }) }), (0, a.jsx)(nO.f, { spacing: 3, mt: "auto", children: (0, a.jsx)(iA.f, { size: n10, variant: "solid", isLoading: "claiming" === t10, onClick: r10, children: "error" === t10 ? (0, a.jsx)(sX.O, { id: "r1hd1I" }) : (0, a.jsx)(sX.O, { id: "sma3FZ" }) }) })] });
  }, ay = ({ targetProductKey: e10, onUpgradeClick: t10 }) => {
    let { subscription: r10 } = (0, as.l)(), { productPrices: s10 } = (0, av.f)({ workspaceId: r10?.workspaceId }), n10 = (0, am.f)(e10), i10 = (0, M.d)(s10?.[e10]?.yearly), o10 = i10.discountedPrice ?? i10.price, l10 = "pro" === e10 ? iR.l : iR.I0;
    if (!o10 || !n10) return null;
    let c2 = sV.X.number(n10.monthlyCredits);
    return (0, a.jsxs)(n$.f, { align: "stretch", spacing: 2.5, borderWidth: "1px", rounded: "xl", p: 5, children: [(0, a.jsx)(ag.f, { size: "sm", children: (0, a.jsx)(sX.O, { id: "aa6yic", values: { planNoun: l10 } }) }), (0, a.jsxs)(n$.f, { align: "stretch", spacing: 0.5, fontSize: "xs", color: "gray.600", flex: "1", children: [(0, a.jsxs)(ik.f, { children: [(0, a.jsx)(ik.f, { as: "span", fontWeight: "700", color: "gray.800", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "EN-yRg", values: { monthlyCredits: c2 } }) }), " ", (0, a.jsx)(ik.f, { as: "span", color: "gray.500", children: (0, a.jsx)(sX.O, { id: "9EFd6W" }) })] }), (0, a.jsxs)(ik.f, { children: [(0, a.jsx)(ik.f, { as: "span", color: "green.600", children: "\u2713" }), " ", "pro" === e10 ? (0, a.jsx)(sX.O, { id: "QY25Zo" }) : (0, a.jsx)(sX.O, { id: "7D6Cj0" })] }), (0, a.jsxs)(ik.f, { children: [(0, a.jsx)(ik.f, { as: "span", color: "green.600", children: "\u2713" }), " ", "pro" === e10 ? (0, a.jsx)(sX.O, { id: "sjfiEU" }) : (0, a.jsx)(sX.O, { id: "zeffR0" })] })] }), (0, a.jsxs)(nO.f, { spacing: 3, mt: "auto", children: [(0, a.jsx)(iA.f, { size: "sm", variant: "outline", onClick: t10, children: (0, a.jsx)(sX.O, { id: "aa6yic", values: { planNoun: l10 } }) }), (0, a.jsxs)(ik.f, { fontSize: "sm", fontWeight: "800", children: [o10, " ", (0, a.jsx)(ik.f, { as: "span", fontWeight: "500", color: "gray.500", fontSize: "xs", children: (0, a.jsx)(sX.O, { id: "1h9Dm1" }) })] })] })] });
  }, aw = ({ bonusOffer: e10, showAutoRechargeCard: t10, showBuyOnce: r10, upgradeTargetKey: s10, rechargeEnabled: n10, isOutOfCredits: i10, savedAmountFormatted: o10, savedThresholdFormatted: l10, defaultRechargeAmountFormatted: c2, canManageWorkspace: d2, autoRechargeActionsDisabled: u2, autoRechargeTooltipContent: h2, nonAdminTooltipContent: p2, disableAutoRechargeLoading: f2, onOpenAutoRecharge: g2, onOpenBuyOnce: m2, onDisableAutoRecharge: v2, onUpgradeClick: x2 }) => {
    let j2 = !e10;
    return (0, a.jsxs)(a.Fragment, { children: [e10 && (0, a.jsx)(ab, { amount: e10.amount, claimStatus: e10.claimStatus, onClaim: e10.onClaim }), (0, a.jsxs)(aa.f, { columns: s10 && t10 ? { base: 1, md: 2 } : 1, spacing: 3.5, children: [t10 && (0, a.jsxs)(n$.f, { align: "stretch", spacing: 2.5, borderWidth: n10 || j2 ? "1.5px" : "1px", borderColor: n10 ? "green.200" : j2 ? "deepocean.500" : void 0, bg: n10 ? "green.50" : j2 ? "sky.50" : void 0, rounded: "xl", p: 5, children: [(0, a.jsx)(ag.f, { size: "sm", children: (0, a.jsx)(sX.O, { id: "9n-Q7i" }) }), n10 ? (0, a.jsx)(ik.f, { fontSize: "sm", color: "green.700", fontWeight: "600", children: (0, a.jsx)(sX.O, { id: "ADwFF5", values: { savedThresholdFormatted: l10, savedAmountFormatted: o10 } }) }) : (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", flex: "1", children: i10 ? (0, a.jsx)(sX.O, { id: "BmvGJ3", values: { defaultRechargeAmountFormatted: c2 } }) : (0, a.jsx)(sX.O, { id: "nI8VtB" }) }), (0, a.jsx)(nO.f, { spacing: 3, mt: "auto", children: n10 ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(nL.f, { label: h2, shouldWrapChildren: true, children: (0, a.jsx)(iA.f, { size: "sm", variant: "outline", bg: "white", isDisabled: u2, onClick: g2, children: (0, a.jsx)(sX.O, { id: "1brSWR" }) }) }), (0, a.jsx)(nL.f, { label: p2, shouldWrapChildren: true, children: (0, a.jsx)(iA.f, { size: "sm", variant: "plain", color: "gray.500", isDisabled: f2 || !d2, onClick: v2, children: (0, a.jsx)(sX.O, { id: "psE4XZ" }) }) })] }) : (0, a.jsx)(nL.f, { label: h2, shouldWrapChildren: true, children: (0, a.jsx)(iA.f, { size: "sm", variant: j2 ? "solid" : "outline", isDisabled: u2, onClick: g2, children: (0, a.jsx)(sX.O, { id: "otc0F-" }) }) }) })] }), s10 && (0, a.jsx)(ay, { targetProductKey: s10, onUpgradeClick: x2 })] }), !e10 && !t10 && !r10 && !s10 && (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", children: (0, a.jsx)(sX.O, { id: "3M-Wo3" }) }), r10 && (0, a.jsx)(nL.f, { label: p2, children: (0, a.jsxs)(nO.f, { as: "button", onClick: () => {
      d2 && m2();
    }, borderWidth: "1.5px", borderColor: "gray.200", bg: "white", rounded: "xl", px: 5, py: 3.5, spacing: 3, w: "100%", cursor: d2 ? "pointer" : "not-allowed", opacity: d2 ? 1 : 0.5, children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "700", flex: "1", textAlign: "start", children: (0, a.jsx)(sX.O, { id: "YJ5YyX" }) }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.500", children: (0, a.jsx)(sX.O, { id: "jDopZ4" }) })] }) })] });
  }, aO = ({ viewKind: e10, startInAutoRechargeMode: t10, isPaused: r10, isOutOfCredits: s10, autoRechargeChargesImmediately: n10, rechargeAmountFormatted: i10, onBack: o10 }) => "menu" === e10 || t10 ? r10 ? (0, a.jsxs)(nK.f, { px: { base: 5, md: 8 }, pt: 8, pb: 1, children: [(0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "4VbXrI" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", mt: 1, children: (0, a.jsx)(sX.O, { id: "mrGFQo" }) })] }) : s10 ? (0, a.jsxs)(nK.f, { bgGradient: "linear(to-b, sky.50, white)", px: { base: 5, md: 8 }, pt: 8, pb: 4, children: [(0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "Cthpec" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", mt: 1, children: (0, a.jsx)(sX.O, { id: "dv348Y" }) })] }) : (0, a.jsxs)(nK.f, { px: { base: 5, md: 8 }, pt: 8, pb: 1, children: [(0, a.jsx)(ag.f, { size: "md", children: t10 ? (0, a.jsx)(sX.O, { id: "9n-Q7i" }) : (0, a.jsx)(sX.O, { id: "w2VXeR" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.500", mt: 1, children: t10 ? (0, a.jsx)(sX.O, { id: "nI8VtB" }) : (0, a.jsx)(sX.O, { id: "1d_Gfs" }) })] }) : (0, a.jsxs)(nK.f, { px: { base: 5, md: 8 }, pt: 7, pb: 1, children: [(0, a.jsx)(iA.f, { size: "xs", variant: "ghost", color: "gray.500", px: 0, ms: -1, onClick: o10, children: (0, a.jsx)(sX.O, { id: "3wzWn5" }) }), (0, a.jsx)(ag.f, { size: "md", mt: 2, children: "autoRecharge" === e10 ? (0, a.jsx)(sX.O, { id: "9n-Q7i" }) : (0, a.jsx)(sX.O, { id: "34-TCH" }) }), "autoRecharge" === e10 && (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.500", mt: 1, children: n10 ? (0, a.jsx)(sX.O, { id: "Ndw6J8", values: { rechargeAmountFormatted: i10 } }) : (0, a.jsx)(sX.O, { id: "nI8VtB" }) })] }), ak = ({ result: e10, onContinue: t10 }) => {
    let { title: r10, sub: s10 } = ((e11) => {
      switch (e11.kind) {
        case "purchase": {
          let t11 = sV.X.number(e11.amount);
          return { title: (0, a.jsx)(sX.O, { id: "oWAJ61" }), sub: (0, a.jsx)(sX.O, { id: "A8-JEA", values: { amount: t11 } }) };
        }
        case "bonus": {
          let t11 = sV.X.number(e11.amount);
          return { title: (0, a.jsx)(sX.O, { id: "D4t75z" }), sub: (0, a.jsx)(sX.O, { id: "dgYM3V", values: { amount: t11 } }) };
        }
        case "autoRechargeOn": {
          let t11 = sV.X.number(e11.amount), r11 = sV.X.number(e11.threshold);
          return { title: (0, a.jsx)(sX.O, { id: "UJ8nPT" }), sub: e11.chargesImmediately ? (0, a.jsx)(sX.O, { id: "i6JvKZ", values: { amount: t11, threshold: r11 } }) : (0, a.jsx)(sX.O, { id: "WZJ5ll", values: { amount: t11, threshold: r11 } }) };
        }
        case "autoRechargeUpdated": {
          let t11 = sV.X.number(e11.amount), r11 = sV.X.number(e11.threshold);
          return { title: (0, a.jsx)(sX.O, { id: "HJQnmN" }), sub: (0, a.jsx)(sX.O, { id: "nKKrGV", values: { amount: t11, threshold: r11 } }) };
        }
        case "autoRechargeOff":
          return { title: (0, a.jsx)(sX.O, { id: "rDjf0R" }), sub: (0, a.jsx)(sX.O, { id: "BeYV8j" }) };
      }
    })(e10);
    return (0, a.jsxs)(nS.f, { px: 10, pt: 12, pb: 10, textAlign: "center", children: [(0, a.jsx)(nw.f, { w: "52px", h: "52px", rounded: "full", bg: "green.100", color: "green.600", align: "center", justify: "center", mx: "auto", children: (0, a.jsx)(nU.f, { icon: aj.Ld }) }), (0, a.jsx)(ag.f, { size: "md", mt: 4, children: r10 }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", mt: 2, children: s10 }), (0, a.jsx)(iA.f, { variant: "solid", mt: 6, px: 10, onClick: t10, children: (0, a.jsx)(sX.O, { id: "xGVfLh" }) })] });
  }, aE = ({ isBuyCreditsModalOpen: e10, closeBuyCreditsModal: t10, productKey: r10, subscription: s10, startInAutoRechargeMode: n10, modalOpenedSource: i10 }) => {
    let o10 = (0, iz.f)(), l10 = (0, iN.T)(), { openUpsellModal: d2 } = (0, as.l)(), u2 = (0, nQ.Z)({ base: "sm", md: "xl" }), { credits: h2, lowCreditStatus: p2 } = (0, iC.f)(r10), f2 = (0, an.p)(s10), g2 = p2 === ar.f.EXHAUSTED && !f2, { rechargeEnabled: m2, rechargeThreshold: v2, rechargeAmount: j2, loading: b2 } = (0, iS.f)(s10.workspaceId), { data: y2 } = (0, iy.ep)({ variables: { workspaceId: s10.workspaceId, productType: iE.zV.AddOn } }), w2 = y2?.products?.find((e11) => "credits" === e11.key)?.prices?.[0], [O2, k2] = (0, c.useState)(n10 ? { kind: "autoRecharge" } : { kind: "menu" }), E2 = (0, at.f)({ isOutOfCredits: g2, upsellLocation: "credits.fundingModal", onGranted: (e11) => k2({ kind: "success", result: { kind: "bonus", amount: e11 } }) }), [S2, C2] = (0, c.useState)(au[r10]), [P2, A2] = (0, c.useState)(500), I2 = (0, c.useRef)(false);
    (0, c.useEffect)(() => {
      I2.current || b2 || (I2.current = true, j2 && C2(j2), v2 && A2(v2));
    }, [b2, j2, v2]);
    let [R2, D2] = (0, c.useState)(ao[r10][0]), [T2, M2] = (0, c.useState)(null), { blockPayments: N2 } = (0, iG.U)(), { canPurchaseCredits: z2, canManageWorkspace: U2, suppressPurchaseUI: L2, canBuyOnce: _2, cancellationRequested: F2, autoRecharge: { isDisabled: W2 } } = (0, iP.f)(), B2 = z2 && _2, G2 = m2 || z2, H2 = U2 ? null : (0, a.jsx)(sX.O, { id: "nIm4-f" }), q2 = F2 ? (0, a.jsx)(sX.O, { id: "UcqG0l" }) : H2, [V2, { loading: X2 }] = (0, iy.fc)(), J2 = (0, c.useRef)(false);
    (0, c.useEffect)(() => {
      if (!J2.current) if (n10) {
        if (b2) return;
        J2.current = true, l10?.track(x.o.CREDITS_AUTO_RECHARGE_MODAL_OPENED, { source: i10, current_balance: h2, low_credit_status: p2, current_recharge_enabled: m2, current_recharge_threshold: v2, current_recharge_amount: j2 });
      } else J2.current = true, l10?.track(x.o.CREDITS_PURCHASE_MODAL_OPENED, { source: i10, workspaceId: s10.workspaceId, current_balance: h2, low_credit_status: p2 });
    }, [b2]);
    let Y2 = () => {
      s10.workspaceId && U2 && V2({ variables: { input: { workspaceId: s10.workspaceId, productPriceId: w2?.id, enabled: false } }, onCompleted: () => {
        l10?.track(x.o.CREDITS_AUTO_RECHARGE_DISABLED, { source: i10, current_recharge_enabled: m2, current_recharge_threshold: v2, current_recharge_amount: j2 }), k2({ kind: "success", result: { kind: "autoRechargeOff" } });
      }, onError: () => {
        o10({ title: (0, a.jsx)(sX.O, { id: "ACf5Uc" }), status: "error", position: "top", duration: 5e3, isClosable: true });
      } });
    }, K2 = "plus" === r10 ? "pro" : "pro" === r10 ? "ultra" : null, Q2 = sV.X.number(S2), Z2 = j2 ? sV.X.number(j2) : Q2, $2 = v2 ? sV.X.number(v2) : sV.X.number(P2), ee2 = g2 && !m2;
    return L2 ? null : (0, a.jsxs)(nE.n, { isOpen: e10, size: u2, onClose: t10, trapFocus: false, closeOnEsc: true, closeOnOverlayClick: true, children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { "data-id": "funding-modal", rounded: "2xl", overflow: "hidden", children: [(0, a.jsx)(nC.f, { zIndex: 2, _hover: { bgColor: "blackAlpha.50" } }), "success" === O2.kind ? (0, a.jsx)(ak, { result: O2.result, onContinue: t10 }) : (0, a.jsxs)(nS.f, { p: 0, children: [(0, a.jsx)(aO, { viewKind: O2.kind, startInAutoRechargeMode: n10, isPaused: f2, isOutOfCredits: g2, autoRechargeChargesImmediately: ee2, rechargeAmountFormatted: Q2, onBack: () => k2({ kind: "menu" }) }), (0, a.jsxs)(n$.f, { align: "stretch", spacing: 3.5, px: { base: 5, md: 8 }, pt: 4, pb: 7, children: ["menu" === O2.kind && (0, a.jsx)(aw, { bonusOffer: E2.isEligible ? { amount: E2.amount, claimStatus: E2.claimStatus, onClaim: E2.claimBonus } : void 0, showAutoRechargeCard: G2, showBuyOnce: B2, upgradeTargetKey: K2, rechargeEnabled: m2, isOutOfCredits: g2, savedAmountFormatted: Z2, savedThresholdFormatted: $2, defaultRechargeAmountFormatted: Q2, canManageWorkspace: U2, autoRechargeActionsDisabled: W2, autoRechargeTooltipContent: q2, nonAdminTooltipContent: H2, disableAutoRechargeLoading: X2, onOpenAutoRecharge: () => k2({ kind: "autoRecharge" }), onOpenBuyOnce: () => k2({ kind: "buyOnce" }), onDisableAutoRecharge: Y2, onUpgradeClick: () => {
      K2 && (t10(), d2({ targetFeature: "unlimited_credits", targetProduct: K2, segmentEvent: x.o.GAMMA_PRO_UPSELL_CALLOUT_AI_CREDITS, upsellLocation: "fundingModal" }));
    } }), "autoRecharge" === O2.kind && (0, a.jsx)(ah, { workspaceId: s10.workspaceId, creditCost: w2, modalOpenedSource: i10, currentBalance: h2, currentSettings: { enabled: m2, amount: j2, threshold: v2, loading: b2 }, selection: { amount: S2, threshold: P2, onChangeAmount: C2, onChangeThreshold: A2 }, permissions: { canManageWorkspace: U2, canPurchaseCredits: z2, autoRechargeActionsDisabled: W2 }, chargesImmediately: ee2, blockPayments: N2, autoRechargeTooltipContent: q2, disableAutoRechargeLoading: X2, onDisableAutoRecharge: Y2, onBack: () => n10 ? t10() : k2({ kind: "menu" }), onSuccess: (e11) => k2({ kind: "success", result: e11 }) }), "buyOnce" === O2.kind && (0, a.jsx)(af, { workspaceId: s10.workspaceId, productKey: r10, creditCost: w2, modalOpenedSource: i10, currentBalance: h2, quickAmount: R2, otherAmount: T2, onSelectQuickAmount: D2, onSelectOtherAmount: M2, blockPayments: N2, canManageWorkspace: U2, nonAdminTooltipContent: H2, onSuccess: (e11) => k2({ kind: "success", result: e11 }) })] })] })] })] });
  }, aS = (e10) => (0, a.jsx)(iM.f, { surface: "FundingModal", blockedBehavior: e10.mobileNoticeExpected ? "notice" : "unexpected", isOpen: e10.isBuyCreditsModalOpen, subscription: e10.subscription, fallback: e10.isBuyCreditsModalOpen ? (0, a.jsx)(iT, { reason: "credits", billingProvider: e10.subscription?.billingProvider, onClose: e10.closeBuyCreditsModal, nextCreditRefillTime: e10.subscription?.nextCreditRefillTime }) : null, children: (0, a.jsx)(aC, { ...e10 }) }), aC = ({ isBuyCreditsModalOpen: e10, closeBuyCreditsModal: t10, subscription: r10, startInAutoRechargeMode: s10 = false, modalOpenedSource: n10 }) => {
    let i10 = ib.PAID_PRODUCT_KEYS.find((e11) => e11 === r10?.products?.[0]?.key);
    return r10 && i10 ? (0, a.jsx)(aE, { isBuyCreditsModalOpen: e10, closeBuyCreditsModal: t10, productKey: i10, subscription: r10, startInAutoRechargeMode: s10, modalOpenedSource: n10 }) : null;
  };
  e.i(144786);
  var aP = e.i(849187), aA = e.i(994633), aI = e.i(911562), aR = e.i(576897), aD = e.i(335799), aT = e.i(918228), aM = e.i(493735);
  e.i(832019);
  var aN = e.i(869557);
  let az = (e10) => e10 instanceof i4.o && e10.graphQLErrors.some((e11) => e11.extensions?.code === "FORBIDDEN"), aU = (e10) => {
    let { subscription: t10 } = (0, as.l)();
    return (0, a.jsx)(iM.f, { surface: "CancelDowngradeModal", blockedBehavior: "unexpected", isOpen: e10.isOpen, subscription: t10, children: (0, a.jsx)(aL, { ...e10 }) });
  }, aL = ({ isOpen: e10, onClose: t10 }) => {
    let { subscription: r10, product: s10, refetchSubscription: n10 } = (0, as.l)(), i10 = (0, aN.f)(), o10 = (0, iN.T)(), l10 = (0, iz.f)(), [d2] = (0, iy.TM)(), [u2, h2] = (0, c.useState)("confirm"), [p2, g2] = (0, c.useState)(false), m2 = r10 ? (0, an.S)(r10) : null, v2 = s10 ? aM.H[s10].name : null, j2 = m2 ? aM.H[m2.targetProductKey].name : null, b2 = m2 ? (0, iD.C)(m2.effectiveDate, "PPP") : null, y2 = !!m2 && s10 === m2.targetProductKey, [w2, O2] = (0, c.useState)(false), k2 = "success" === u2 ? w2 : y2, E2 = (0, c.useCallback)(() => {
      p2 || t10();
    }, [p2, t10]), S2 = (0, c.useCallback)(async () => {
      if (!r10?.id) return;
      let e11 = m2 ? (0, M.h)(m2.targetProductKey, m2.targetInterval) : void 0, t11 = s10 ? (0, M.h)(s10, r10.products?.[0]?.productPrice?.frequencyUnit) : void 0;
      g2(true);
      try {
        await d2({ variables: { id: r10.id } }), o10?.track(x.o.DOWNGRADE_CANCELED, { ...(0, an.f)(i10, r10), current_plan: t11, canceled_target_plan: e11 }), O2(y2), h2("success"), await n10?.()?.catch((e12) => {
          f.y(e12);
        });
      } catch (s11) {
        f.y(s11), o10?.track(x.o.DOWNGRADE_CANCEL_ERROR, { ...(0, an.f)(i10, r10), current_plan: t11, canceled_target_plan: e11, error_message: s11?.message, forbidden: az(s11) }), l10({ title: az(s11) ? (0, a.jsx)(sX.O, { id: "2MKj6s" }) : (0, a.jsx)(sX.O, { id: "fWsBTs" }), status: "error", duration: null, isClosable: true });
      } finally {
        g2(false);
      }
    }, [o10, d2, s10, n10, m2, r10, l10, i10]);
    return r10 && v2 && ("confirm" !== u2 || p2 || m2 && j2 && b2) ? (0, a.jsxs)(nE.n, { isOpen: e10, onClose: E2, isCentered: true, children: [(0, a.jsx)(nI.f, {}), (0, a.jsx)(nP.f, { children: "confirm" === u2 ? (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(nA.f, { children: k2 ? (0, a.jsx)(sX.O, { id: "O1dnb2" }) : (0, a.jsx)(sX.O, { id: "Q3fxQD", values: { currentPlanName: v2 } }) }), (0, a.jsx)(nC.f, { isDisabled: p2 }), (0, a.jsx)(nS.f, { children: (0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "300", children: k2 ? (0, a.jsx)(sX.O, { id: "HMNJpg", values: { currentPlanName: v2, formattedDate: b2 } }) : (0, a.jsx)(sX.O, { id: "nOiWtm", values: { targetPlanName: j2, formattedDate: b2, currentPlanName: v2 } }) }) }), (0, a.jsx)(iI.f, { children: (0, a.jsx)(nw.f, { w: "100%", justifyContent: "center", children: (0, a.jsxs)(aD.f, { children: [(0, a.jsx)(iA.f, { variant: "ghost", colorScheme: "gray", onClick: t10, isDisabled: p2, children: (0, a.jsx)(sX.O, { id: "huLVvi" }) }), (0, a.jsx)(iA.f, { variant: "solid", onClick: S2, isLoading: p2, children: k2 ? (0, a.jsx)(sX.O, { id: "rggXKf" }) : (0, a.jsx)(sX.O, { id: "d3-nVq", values: { currentPlanName: v2 } }) })] }) }) })] }) : (0, a.jsx)(nS.f, { py: 10, children: (0, a.jsxs)(aT.f, { spacing: 5, align: "center", textAlign: "center", children: [(0, a.jsx)(nw.f, { w: 16, h: 16, borderRadius: "full", bg: "green.100", color: "green.600", align: "center", justify: "center", fontSize: "2xl", children: (0, a.jsx)(nU.f, { icon: nz.Le }) }), (0, a.jsxs)(aT.f, { spacing: 2, children: [(0, a.jsx)(ag.f, { size: "md", children: k2 ? (0, a.jsx)(sX.O, { id: "F0YqJB" }) : (0, a.jsx)(sX.O, { id: "VwPagY", values: { currentPlanName: v2 } }) }), (0, a.jsx)(ik.f, { color: "gray.600", children: (0, a.jsx)(sX.O, { id: "hmFb3O" }) })] }), (0, a.jsx)(iA.f, { variant: "solid", w: "100%", onClick: t10, children: (0, a.jsx)(sX.O, { id: "76gPWk" }) })] }) }) })] }) : null;
  };
  var a_ = e.i(402818), aF = e.i(809701), aW = e.i(500425);
  let aB = (e10) => "out" === e10 || "not-enough" === e10;
  var aG = e.i(946840), aH = e.i(7820);
  function aq({ formattedThreshold: e10, formattedAmount: t10, isOnePersonWorkspace: r10, Bold: s10 = "strong" }) {
    return r10 ? (0, a.jsx)(sX.O, { id: "bT3C62", values: { formattedThreshold: e10, formattedAmount: t10 }, components: { 0: (0, a.jsx)(s10, {}), 1: (0, a.jsx)(s10, {}) } }) : (0, a.jsx)(sX.O, { id: "skV-wN", values: { formattedThreshold: e10, formattedAmount: t10 }, components: { 0: (0, a.jsx)(s10, {}), 1: (0, a.jsx)(s10, {}) } });
  }
  function aV({ state: e10, onCancel: t10, hideToggle: r10, noPadding: s10 }) {
    let n10 = e10.credits.config, { amountDueFormatted: i10, isLoading: o10 } = iW({ workspaceId: e10.ctx.workspace?.id, creditAmount: e10.autoRecharge.amount, creditCost: e10.ctx.creditProductPrice });
    if (!n10) return null;
    let l10 = e10.autoRecharge.threshold, c2 = e10.autoRecharge.amount, d2 = (0, iH.g)(e10.autoRecharge.threshold), u2 = (0, iH.y)(e10.autoRecharge.amount);
    return (0, a.jsxs)(n$.f, { alignItems: "start", spacing: 4, w: "100%", px: 10 * !s10, children: [!r10 && (0, a.jsxs)(nO.f, { spacing: 3, children: [(0, a.jsx)(aH.f, { size: "sm", isChecked: true, onChange: t10, colorScheme: "green" }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.600", children: (0, a.jsx)(sX.O, { id: "8bFdKh" }) })] }), (0, a.jsxs)(n$.f, { alignItems: "start", w: "100%", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", fontSize: "sm", children: e10.ctx.isOnePersonWorkspace ? (0, a.jsx)(sX.O, { id: "LxAN0t" }) : (0, a.jsx)(sX.O, { id: "wb4MVq" }) }), (0, a.jsx)(iY, { value: e10.autoRecharge.threshold, onChange: e10.autoRecharge.setThreshold, placeholder: sV.X._({ id: "FPM42p" }), minValue: iH.P.MIN_THRESHOLD, isDisabled: e10.autoRecharge.loading, error: d2 })] }), (0, a.jsxs)(n$.f, { alignItems: "start", w: "100%", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "dvPgpe" }) }), (0, a.jsx)(iY, { value: e10.autoRecharge.amount, onChange: e10.autoRecharge.setAmount, placeholder: sV.X._({ id: "lsV3Ya" }), minValue: iH.P.MIN_CREDITS_PURCHASE, isDisabled: e10.autoRecharge.loading, error: u2 })] }), (0, a.jsxs)(n$.f, { spacing: 1, alignItems: "start", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "8AULTO" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", children: (0, a.jsx)(aq, { formattedThreshold: l10.toLocaleString(), formattedAmount: c2.toLocaleString(), isOnePersonWorkspace: e10.ctx.isOnePersonWorkspace }) })] }), (i10 || o10) && (0, a.jsxs)(n$.f, { bg: "blue.50", p: 3, w: "100%", rounded: "lg", alignItems: "start", children: [(0, a.jsxs)(nO.f, { justifyContent: "space-between", w: "100%", children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "p69GUm" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "semibold", children: o10 ? (0, a.jsx)(iU.f, { size: "xs" }) : i10 })] }), (0, a.jsx)(ik.f, { fontWeight: "thin", fontSize: "xs", children: (0, a.jsx)(sX.O, { id: "C0VHmp" }) })] }), e10.ctx.blockPayments && (0, a.jsx)(iB.f, { blockedAction: "payment", updateYourBillingInformationReason: e10.autoRecharge.currentEnabled ? (0, a.jsx)(sX.O, { id: "Umf7rX" }) : (0, a.jsx)(sX.O, { id: "c-nyVE" }) }), (0, a.jsx)(iA.f, { onClick: e10.autoRecharge.save, variant: "solid", w: "100%", fontSize: "sm", isDisabled: e10.autoRecharge.loading || e10.ctx.blockPayments || null !== d2 || null !== u2 || !e10.ctx.creditProductPrice, leftIcon: e10.autoRecharge.loading ? (0, a.jsx)(iU.f, { size: "xs" }) : void 0, children: e10.autoRecharge.currentEnabled ? e10.autoRecharge.loading ? (0, a.jsx)(sX.O, { id: "QV52jP" }) : (0, a.jsx)(sX.O, { id: "DZ7o4_" }) : e10.autoRecharge.loading ? (0, a.jsx)(sX.O, { id: "mWN-qw" }) : (0, a.jsx)(sX.O, { id: "tJYKc2" }) })] });
  }
  function aX({ state: e10, onEdit: t10 }) {
    let { currentThreshold: r10, currentAmount: s10 } = e10.autoRecharge;
    return (0, a.jsxs)(n$.f, { spacing: 4, align: "stretch", w: "100%", children: [(0, a.jsxs)(n$.f, { bg: "blue.50", p: 4, rounded: "lg", spacing: 3, align: "stretch", w: "100%", children: [(0, a.jsxs)(nO.f, { spacing: 2, children: [(0, a.jsx)(nK.f, { color: "blue.950", fontSize: "md", children: (0, a.jsx)(nU.f, { icon: nz.BV }) }), (0, a.jsx)(ik.f, { fontWeight: "bold", fontSize: "md", color: "blue.950", children: (0, a.jsx)(sX.O, { id: "UJ8nPT" }) })] }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.700", children: (0, a.jsx)(aq, { formattedThreshold: r10?.toLocaleString() ?? "", formattedAmount: s10?.toLocaleString() ?? "", isOnePersonWorkspace: e10.ctx.isOnePersonWorkspace, Bold: ({ children: e11 }) => (0, a.jsx)(ik.f, { as: "span", fontWeight: "bold", children: e11 }) }) }), (0, a.jsx)(iA.f, { variant: "outline", w: "100%", borderRadius: "full", onClick: t10, isDisabled: e10.autoRecharge.loading, children: (0, a.jsx)(sX.O, { id: "jPpLJz" }) })] }), (0, a.jsx)(iA.f, { variant: "link", size: "sm", color: "gray.500", fontWeight: "normal", onClick: e10.autoRecharge.disable, isDisabled: e10.ctx.blockPayments || e10.autoRecharge.loading, isLoading: e10.autoRecharge.loading, loadingText: sV.X._({ id: "kVPTfJ" }), _hover: { color: "gray.700" }, children: (0, a.jsx)(sX.O, { id: "HBlqDq" }) })] });
  }
  function aJ({ state: e10 }) {
    return e10.autoRecharge.isConfiguring ? (0, a.jsx)(aV, { state: e10, onCancel: () => e10.autoRecharge.cancelEdit(), noPadding: true }) : (0, a.jsxs)(nO.f, { spacing: 3, children: [(0, a.jsx)(aH.f, { size: "sm", isChecked: false, onChange: () => e10.autoRecharge.setIsConfiguring(true) }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.600", children: (0, a.jsx)(sX.O, { id: "mONE5A" }) })] });
  }
  function aY({ state: e10 }) {
    let t10 = e10.credits.config, r10 = e10.credits.selectedAmount, { amountDueFormatted: s10, isLoading: n10 } = iW({ workspaceId: e10.ctx.workspace?.id, creditAmount: r10, creditCost: e10.ctx.creditProductPrice });
    if (e10.autoRecharge.currentEnabled && !e10.autoRecharge.isConfiguring) return (0, a.jsx)(aX, { state: e10, onEdit: () => e10.autoRecharge.setIsConfiguring(true) });
    if (!t10) return null;
    let i10 = (0, iH.y)(e10.credits.selectedAmount);
    if (!e10.ctx.isOnePersonWorkspace) return (0, a.jsx)(aV, { state: e10, hideToggle: true, onCancel: () => e10.autoRecharge.cancelEdit() });
    let o10 = null !== e10.credits.pendingPaymentUrl, l10 = !e10.autoRecharge.isConfiguring, c2 = e10.ctx.blockPayments || null !== i10 || e10.credits.loading || !e10.ctx.creditProductPrice || !r10 || o10;
    return (0, a.jsxs)(n$.f, { alignItems: "start", spacing: 4, px: 10, children: [(0, a.jsx)(n$.f, { alignItems: "start", w: "100%", children: (0, a.jsx)(iY, { value: e10.credits.selectedAmount, onChange: e10.credits.setSelectedAmount, placeholder: sV.X._({ id: "vkAzZZ" }), minValue: iH.P.MIN_CREDITS_PURCHASE, isDisabled: e10.credits.loading || e10.autoRecharge.isConfiguring || o10, error: i10 }) }), (s10 || n10) && !e10.autoRecharge.isConfiguring && (0, a.jsx)(n$.f, { bg: "blue.50", p: 3, w: "100%", rounded: "lg", alignItems: "start", children: (0, a.jsxs)(nO.f, { justifyContent: "space-between", w: "100%", children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "MYggMZ" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "semibold", children: n10 ? (0, a.jsx)(iU.f, { size: "xs" }) : s10 })] }) }), l10 && (0, a.jsx)(iA.f, { colorScheme: "blue", w: "100%", size: "md", variant: "solid", borderRadius: "full", isLoading: e10.credits.loading, loadingText: sV.X._({ id: "McUwpY" }), isDisabled: c2, onClick: () => e10.credits.purchase(), children: (0, a.jsx)(sX.O, { id: "bN2uHr" }) }), e10.credits.pendingPaymentUrl && (0, a.jsx)(i3, { hostedInvoiceUrl: e10.credits.pendingPaymentUrl }), e10.ctx.blockPayments && (0, a.jsx)(iB.f, { blockedAction: "payment", updateYourBillingInformationReason: (0, a.jsx)(sX.O, { id: "U9Th9I" }) }), (0, a.jsx)(aJ, { state: e10 })] });
  }
  let aK = { free: "plus", plus: "pro", pro: "ultra", ultra: null, team: "business", business: null, enterprise: null };
  function aQ(e10) {
    return aK[e10.currentPlan ?? "free"];
  }
  function aZ(e10) {
    return aM.H[e10 ?? "free"].name;
  }
  var a$ = e.i(818315), a0 = e.i(382167), a1 = e.i(96095), a3 = e.i(501013), a4 = e.i(166179), a8 = e.i(370556), a5 = e.i(464492);
  function a6({ state: e10, onSeeAllPlans: t10, upsellLocation: r10 }) {
    let s10 = (0, iN.T)(), n10 = (0, aP.S)("plan-credits"), i10 = e10.upgrade.upgradeTarget;
    if (!i10) return null;
    let o10 = aZ(i10), l10 = (0, a4.e)(i10), c2 = null === e10.ctx.currentPlan, d2 = n10[i10], u2 = d2?.enabled ? sV.X.number(d2.monthlyCredits, { useGrouping: true }) : null, h2 = [...c2 ? [(0, a.jsx)(sX.O, { id: "B4C6fw", values: { maxCards: l10 } })] : [], (0, aM.u)().label, ..."pro" === i10 ? [(0, aM.U)().label] : [], ..."business" === i10 ? [(0, aM.K)().label] : [], (0, a.jsx)(sX.O, { id: "6eHn9X" })];
    return (0, a.jsxs)(n$.f, { alignItems: "start", spacing: 3, w: "100%", ps: 10, pe: 2, children: [(e10.ctx.blockPayments || e10.ctx.blockSubscriptionUpdates) && (0, a.jsx)(iB.f, { updateYourBillingInformationReason: (0, a.jsx)(sX.O, { id: "7_vhDM" }) }), (0, a.jsxs)(nw.f, { w: "100%", gap: 4, align: "center", children: [(0, a.jsxs)(nK.f, { flex: 1, children: [u2 && (0, a.jsx)(ag.f, { size: "sm", color: "blue.950", mb: 2, fontWeight: "bold", children: (0, a.jsx)(sX.O, { id: "EN-yRg", values: { monthlyCredits: u2 } }) }), (0, a.jsx)(n$.f, { alignItems: "start", spacing: 0.8, children: h2.map((e11, t11) => (0, a.jsxs)(nO.f, { spacing: 2, children: [(0, a.jsx)(nK.f, { color: "green.400", fontSize: "xs", flexShrink: 0, children: (0, a.jsx)(nU.f, { icon: nz.Le }) }), (0, a.jsx)(ik.f, { fontSize: "xs", children: e11 })] }, t11)) })] }), (0, a.jsxs)(n$.f, { spacing: 2, flexShrink: 0, align: "stretch", minW: "160px", children: [(0, a.jsx)(iA.f, { onClick: () => {
      s10?.track(x.o.COMBINED_MODAL_UPGRADE_INITIATED, { fromPlan: e10.ctx.currentPlan ?? "free", toPlan: e10.upgrade.upgradeTarget, currentBalance: e10.ctx.credits }), e10.ctx.isFreeUser ? (function(e11, t11) {
        let { upgradeTarget: r11 } = e11.upgrade, { productPrices: s11, subscriptionFrequency: n11 } = e11.ctx;
        if (!r11 || !s11) return;
        let i11 = n11 === iE.nJ.Year ? "yearly" : "monthly", a10 = s11[r11]?.[i11];
        a10 && (e11.upgrade.setStripeCheckoutInFlight(true), e11.upgrade.openStripeCheckout({ productPriceId: a10.id, productPrice: a10.price ?? 0, productKey: r11, currency: a10.currency, frequencyUnit: "yearly" === i11 ? iE.nJ.Year : iE.nJ.Month, source: "combined_credits_upgrade_modal", upsellLocation: t11 }));
      })(e10, r10) : e10.upgrade.setUpgradeStep("confirming");
    }, variant: "solid", fontSize: "md", borderRadius: "full", w: "100%", isDisabled: !e10.ctx.isAdmin || e10.ctx.blockPayments || e10.ctx.blockSubscriptionUpdates || e10.ctx.productPricesLoading || !e10.ctx.productPrices, children: (0, a.jsx)(sX.O, { id: "xUe5Y1", values: { planName: o10 } }) }), (0, a.jsx)(iA.f, { onClick: t10, variant: "plain", fontSize: "md", borderRadius: "full", w: "100%", children: (0, a.jsx)(sX.O, { id: "bSNSR8" }) })] })] })] });
  }
  function a2({ state: e10, onBack: t10, onClose: r10 }) {
    let s10 = e10.upgrade.upgradeTarget, n10 = e10.ctx.subscriptionFrequency === iE.nJ.Year ? "yearly" : "monthly", i10 = s10 ? e10.ctx.productPrices?.[s10]?.[n10] ?? null : null, o10 = (0, c.useMemo)(() => e10.upgrade.prorationPreview && i10 ? (0, a8.f)({ previewData: e10.upgrade.prorationPreview, newProductPrice: i10, seatCount: e10.ctx.subscription?.products?.[0]?.units || 1 }) : null, [e10.upgrade.prorationPreview, i10, e10.ctx.subscription]), { upgradeStatus: l10, pendingUpdatesEnabled: d2, upgradeErrorCode: u2 } = e10.upgrade, { subscription: h2 } = e10.ctx;
    if (!s10) return null;
    if (d2 ? "complete" === l10 && (0, aG.E)(h2) : "complete" === l10) return (0, a.jsx)(a9, { upgradeTarget: s10, subscriptionFrequency: e10.ctx.subscriptionFrequency, onClose: r10 });
    if ("verifying" === l10) return (0, a.jsxs)(n$.f, { py: 8, spacing: 4, children: [(0, a.jsx)(iU.f, { size: "lg" }), (0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "it0Uj0" }) }), (0, a.jsx)(ik.f, { children: (0, a.jsx)(sX.O, { id: "sHEnqn" }) })] });
    if ("poll-failed" === l10) return (0, a.jsxs)(n$.f, { py: 8, spacing: 4, children: [(0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "txj9Hh" }) }), (0, a.jsx)(ik.f, { textAlign: "center", children: (0, a.jsx)(sX.O, { id: "IsJU_6" }) }), (0, a.jsx)(iA.f, { variant: "solid", onClick: () => window.location.reload(), children: (0, a.jsx)(sX.O, { id: "C6f2hU" }) })] });
    let p2 = e10.upgrade.prorationPreview?.periodEnd;
    return (0, a.jsxs)(n$.f, { alignItems: "start", spacing: 4, w: "100%", px: 10, pt: 2, children: [(0, a.jsx)(aT.f, { bg: "blue.50", p: 4, borderRadius: "lg", w: "100%", spacing: 2, children: e10.upgrade.prorationError ? (0, a.jsx)(ik.f, { fontSize: "sm", color: "red.600", children: (0, a.jsx)(sX.O, { id: "d7WyRl" }) }) : e10.upgrade.prorationLoading || !o10 ? (0, a.jsxs)(aT.f, { spacing: 3, children: [(0, a.jsxs)(nO.f, { justify: "space-between", children: [(0, a.jsx)(a1.f, { h: 5, w: "60%" }), (0, a.jsx)(a1.f, { h: 5, w: "25%" })] }), (0, a.jsxs)(nO.f, { justify: "space-between", children: [(0, a.jsx)(a1.f, { h: 5, w: "50%" }), (0, a.jsx)(a1.f, { h: 5, w: "25%" })] })] }) : (0, a.jsxs)(a.Fragment, { children: [(0, a.jsxs)(nO.f, { w: "100%", justify: "space-between", children: [(0, a.jsx)(ik.f, { fontWeight: "bold", fontSize: "sm", children: aM.H[s10].gammaName }), (0, a.jsx)(ik.f, { fontSize: "sm", children: o10.totalPrice ?? (0, a.jsx)(a1.f, { h: 5, w: 15 }) })] }), o10.prorationAmount > 0 && (0, a.jsxs)(nO.f, { justify: "space-between", children: [(0, a.jsx)(ik.f, { fontWeight: "medium", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "axBiAh" }) }), (0, a.jsxs)(ik.f, { color: "green.600", fontSize: "sm", children: ["-", o10.prorationCredit] })] }), o10.accountBalance > 0 && (0, a.jsxs)(nO.f, { justify: "space-between", children: [(0, a.jsx)(ik.f, { fontWeight: "medium", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "hzBYbK" }) }), (0, a.jsxs)(ik.f, { color: "green.600", fontSize: "sm", children: ["-", o10.accountBalanceFormatted] })] }), (0, a.jsx)(a_.f, { borderColor: "gray.300", my: 1 }), (0, a.jsxs)(nO.f, { justify: "space-between", children: [(0, a.jsx)(ik.f, { fontWeight: "bold", fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "tV8kNA" }) }), (0, a.jsx)(ik.f, { fontWeight: "bold", fontSize: "sm", children: o10.proratedUpgradePrice })] }), (0, a.jsx)(ik.f, { fontWeight: "thin", fontSize: "xs", children: (0, a.jsx)(sX.O, { id: "C0VHmp" }) })] }) }), p2 && (0, a.jsxs)(ik.f, { fontSize: "sm", color: "gray.700", children: [(0, a.jsx)(sX.O, { id: "PQmzn8" }), " ", (0, iD.C)(p2, "PPP")] }), (e10.ctx.blockPayments || e10.ctx.blockSubscriptionUpdates) && (0, a.jsx)(iB.f, { updateYourBillingInformationReason: (0, a.jsx)(sX.O, { id: "7_vhDM" }) }), (0, a.jsx)(a5.e, { lastUpdateAttempt: h2?.lastUpdateAttempt ?? null, errorCode: u2, updateType: "upgrade", didUserJustTriggerUpdate: d2 && "complete" === l10 }), (0, a.jsx)(iA.f, { onClick: e10.upgrade.confirmUpgradeAndVerify, variant: "solid", w: "100%", fontSize: "sm", isDisabled: "in-progress" === l10 || e10.upgrade.prorationLoading || e10.ctx.blockPayments || e10.ctx.blockSubscriptionUpdates || (0, aG.O)(h2) || !o10, leftIcon: "in-progress" === l10 ? (0, a.jsx)(iU.f, { size: "xs" }) : void 0, children: "in-progress" === l10 ? (0, a.jsx)(sX.O, { id: "-Gi3x1" }) : (0, a.jsx)(sX.O, { id: "DDbn3x" }) }), ("idle" === l10 || "complete" === l10) && (0, a.jsx)(a0.f, { onClick: t10, fontSize: "sm", color: "gray.600", _hover: { color: "gray.800" }, textAlign: "center", w: "100%", children: (0, a.jsx)(sX.O, { id: "iH8pgl" }) })] });
  }
  function a7({ state: e10, onClose: t10 }) {
    let r10 = e10.upgrade.upgradeTarget, s10 = r10 ? aM.H[r10].name : "";
    return (0, a.jsxs)(n$.f, { py: 6, spacing: 6, children: [(0, a.jsx)(nK.f, { color: "green.500", children: (0, a.jsx)(nU.f, { icon: aW.BV, size: "4x" }) }), (0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "7Xmwpp" }) }), (0, a.jsx)(iA.f, { variant: "solid", onClick: t10, children: (0, a.jsx)(sX.O, { id: "SGsdhu", values: { GAMMA_PROPER_NOUN: iR.Wk, productName: s10 } }) })] });
  }
  function a9({ upgradeTarget: e10, subscriptionFrequency: t10, onClose: r10 }) {
    let s10 = aM.H[e10].gammaName, { reward: n10 } = (0, a3.f)("combined-modal-bear", "balloons", { startVelocity: 3, spread: 80 }), { reward: i10 } = (0, a3.f)("combined-modal-bear", "confetti"), o10 = (0, c.useRef)(false);
    return (0, a.jsxs)(nO.f, { align: "end", w: "100%", spacing: 0, mx: -6, p: 0, pt: 2, mb: -4, children: [(0, a.jsxs)(nw.f, { justifyContent: "flex-end", flexShrink: 0, onMouseEnter: () => {
      o10.current || (n10(), i10(), o10.current = true);
    }, position: "relative", alignSelf: "flex-end", children: [(0, a.jsx)(a$.f, { src: "https://static.gamma.app/images/bear-with-balloons-50042070.webp", maxW: "120px", w: "120px", mb: -5 }), (0, a.jsx)(nK.f, { position: "absolute", top: "30%", insetEnd: "25%", id: "combined-modal-bear" })] }), (0, a.jsxs)(aT.f, { spacing: 2, pb: 8, mt: 4, pe: 4, ps: 6, children: [(0, a.jsxs)(n$.f, { alignItems: "start", spacing: 0.5, children: [(0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "JzTNkl" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", children: t10 === iE.nJ.Month ? (0, a.jsx)(sX.O, { id: "6PnCqf", values: { newProductPronoun: s10 } }) : (0, a.jsx)(sX.O, { id: "qcsMsa", values: { newProductPronoun: s10 } }) }), "business" === e10 && (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", children: (0, a.jsx)(sX.O, { id: "cGGuAB" }) })] }), (0, a.jsx)(nK.f, { pt: 2, children: (0, a.jsx)(iA.f, { variant: "solid", w: "fit-content", fontSize: "md", px: 8, onClick: r10, children: (0, a.jsx)(sX.O, { id: "C9yTHG", values: { GAMMA_PROPER_NOUN: iR.Wk } }) }) })] })] });
  }
  function oe({ state: e10, onClose: t10, upsellLocation: r10 }) {
    let { openUpsellModal: s10 } = (0, as.l)(), n10 = (0, c.useCallback)(() => {
      e10.upgrade.isStripeCheckoutInFlight || (t10(), s10({ targetFeature: null, segmentEvent: x.o.UPGRADE_MODAL_VIEW, upsellLocation: "combinedCreditsUpgradeModal", eventProperties: { source: "combined_credits_upgrade_modal" } }));
    }, [t10, s10, e10.upgrade.isStripeCheckoutInFlight]);
    return e10.upgrade.wasFreeUserAtPurchase && e10.upgrade.isPurchaseComplete ? (0, a.jsx)(a7, { state: e10, onClose: t10 }) : "confirming" !== e10.upgrade.upgradeStep || e10.ctx.isFreeUser ? (0, a.jsx)(a6, { state: e10, onSeeAllPlans: n10, upsellLocation: r10 }) : (0, a.jsx)(a2, { state: e10, onBack: () => e10.upgrade.setUpgradeStep("selecting"), onClose: t10 });
  }
  function ot(e10) {
    let t10 = e10?.recharge?.threshold;
    return t10 && "start" in t10 ? t10.start : 500;
  }
  function or(e10) {
    let t10 = e10?.recharge?.amount;
    return t10 && "start" in t10 ? t10.start : 1500;
  }
  var os = e.i(389928), on = e.i(180939), oi = e.i(824479), oa = e.i(502247), oo = e.i(358146), ol = e.i(25869), oc = e.i(910348), od = e.i(255941), ou = e.i(650292);
  async function oh() {
    for (let e10 = 0; e10 <= 1; e10++) try {
      return await Promise.race([(0, od.loadStripe)(m.S.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY), new Promise((e11, t10) => setTimeout(() => t10(Error("Stripe.js load timed out")), 6e3))]);
    } catch {
    }
    return null;
  }
  function op() {
    return !(0, z.Q)() && !ou.K && !!m.S.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  }
  let of = null;
  var og = e.i(251092);
  let om = (e10, t10) => e10 && e10 * (t10 ?? 1), ov = { month: 2.5 }, ox = ({ workspaceId: e10, onSuccess: t10, onPopupClosed: r10, embeddedStripeCheckoutEnabled: s10 = false }) => {
    let [n10, i10] = (0, c.useState)(false), [a10, o10] = (0, c.useState)(null), [l10, d2] = (0, c.useState)(void 0), u2 = (0, c.useRef)(false), h2 = (0, c.useRef)(null), p2 = (0, c.useRef)(null), f2 = (0, c.useRef)(null), g2 = (0, iN.T)(), m2 = (0, iz.f)(), v2 = (0, aN.f)(), { productPrices: j2 } = (0, av.f)({ workspaceId: v2?.id }), [b2] = (0, iy.eQ)(), { product: y2, subscription: w2 } = (0, as.l)(), O2 = (0, aP.S)("enablePastDueCheckoutBlock"), { launchBillingInfoUpdate: k2, updateYourBillingInfoHref: E2, isCurrentUserBillingAdmin: S2 } = (0, og.f)(), { data: C2, refetch: P2 } = (0, iy.v0)({ variables: { workspaceId: e10 }, skip: !e10, fetchPolicy: "cache-and-network" }), A2 = C2?.subscriptions?.length;
    (0, c.useEffect)(() => {
      n10 && y2 && e10 && P2();
    }, [n10, y2, e10, P2]);
    let I2 = (0, c.useRef)(null);
    (0, c.useEffect)(() => {
      s10 && op() && (!op() ? Promise.resolve(null) : (!of && (of = oh()), of)).then((e11) => {
        I2.current = e11;
      });
    }, [s10]);
    let R2 = (0, c.useCallback)((t11) => {
      let { productPriceId: r11, productPrice: s11, productKey: n11, currency: i11, frequencyUnit: a11, numSeats: o11, memberCount: l11, source: c2, upsellLocation: d3, upsellTrigger: u3, contextualUpsellModal: h3 } = t11, p3 = om(s11, o11 ?? l11), f3 = { price: s11, productPriceId: r11, product: n11, currency: i11, frequency: a11, workspaceId: e10, totalPrice: p3, numSeats: o11, numWorkspaceMembers: l11, source: c2, upsellLocation: d3, ...void 0 !== u3 && { upsellTrigger: u3 }, ...void 0 !== h3 && { contextualUpsellModal: h3 } };
      g2?.track(x.o.PURCHASE_COMPLETE, f3);
      let m3 = { ...f3 };
      s11 && (m3.price = s11 / (0, M.c)(i11), p3 && (m3.value = p3 * (ov[a11] ?? 1) / (0, M.c)(i11))), (0, oa.v)(m3);
    }, [g2, e10]), D2 = (0, c.useCallback)(() => {
      f2.current && (f2.current.destroy(), f2.current = null);
    }, []);
    (0, c.useEffect)(() => () => D2(), [D2]);
    let T2 = (0, c.useCallback)(() => {
      D2(), o10(null), i10(false), u2.current = false;
    }, [D2]), N2 = (0, c.useCallback)(async (n11) => {
      let { productPriceId: l11, productPrice: c2, productKey: v3, currency: y3, frequencyUnit: C3, numSeats: P3, memberCount: D3, source: N3, upsellLocation: U2, upsellModalPricingLayout: L2, upsellTrigger: _2, contextualUpsellModal: F2 } = n11;
      if (!e10) {
        let e11 = Error("Attempted to start checkout with no workspaceId");
        return (0, sL.Q)(e11, { context: "checkout" }), m2({ title: sV.X._({ id: "Q60WUZ" }), description: sV.X._({ id: "xdWv2Z" }), status: "error", position: "top" }), r10?.(), false;
      }
      let W2 = w2?.status === iE.w.PastDue && w2.billingProvider === iE.mQ.Stripe && w2.collectionMethod !== iE.w$.SendInvoice;
      if (O2 && W2) {
        if ((0, z.Q)()) return g2?.track(x.o.CHECKOUT_BLOCKED_PAST_DUE, { workspaceId: e10, source: N3, fixPaymentPath: "mobile_pricing" }), oo.f.setHref("/pricing"), false;
        let t11 = "none", s11 = () => {
          let r11 = E2 ?? (S2 ? (0, ol.W)(e10) : void 0);
          if (r11) t11 = "billing_portal", m2({ title: sV.X._({ id: "a7HEHE" }), description: sV.X._({ id: "CgJFC_" }), status: "warning", position: "top" }), window.open(r11, "_blank", "noopener,noreferrer");
          else {
            let e11 = w2?.managedByUser?.email;
            m2({ title: sV.X._({ id: "a7HEHE" }), description: e11 ? sV.X._({ id: "fOAoCS", values: { billingAdminEmail: e11 } }) : sV.X._({ id: "M0Mb7Q" }), status: "warning", position: "top" });
          }
        };
        return k2 ? await k2({ onLaunchFailure: s11 }) && (t11 = "churnkey") : s11(), g2?.track(x.o.CHECKOUT_BLOCKED_PAST_DUE, { workspaceId: e10, source: N3, fixPaymentPath: t11 }), r10?.(), false;
      }
      if (d2(void 0 === A2 ? void 0 : 0 === A2), null !== a10) {
        let e11 = Error("Attempted to start multiple checkouts concurrently");
        return (0, sL.Q)(e11, { context: "checkout" }), m2({ title: sV.X._({ id: "xESk4B" }), status: "error", position: "top" }), r10?.(), false;
      }
      let B2 = om(c2, P3 ?? D3), G2 = { ...(0, ol.C)(j2), price: c2, productPriceId: l11, product: v3, currency: y3, frequency: C3, workspaceId: e10, existingSubscriptionStatus: w2?.status ?? null, totalPrice: B2, numSeats: P3, numWorkspaceMembers: D3, source: N3, upsellLocation: U2, ...void 0 !== L2 && { upsellModalPricingLayout: L2 }, ...void 0 !== _2 && { upsellTrigger: _2 }, ...void 0 !== F2 && { contextualUpsellModal: F2 } }, H2 = I2.current, q2 = s10 && op() && null !== H2;
      if (g2?.track(x.o.CHECKOUT_STARTED, { ...G2, checkoutVariant: q2 ? "embedded" : "popup", isGammaMobileApp: (0, z.Q)() }), (0, z.Q)()) return oo.f.setHref((0, M.F)("free" === v3 ? null : v3)), false;
      if (q2) {
        T2(), o10({ state: "loading", productKey: v3 });
        try {
          let r11 = await H2.initEmbeddedCheckout({ fetchClientSecret: async () => {
            let { data: t11 } = await b2({ variables: { workspaceId: e10, items: [{ productPriceId: l11, ...null != P3 && { quantity: P3 } }], embedded: true } }), r12 = t11?.createCheckoutSession?.clientSecret;
            if (!r12) throw Error("Failed to get checkout client secret");
            return r12;
          }, onComplete: () => {
            u2.current || (u2.current = true, f2.current = null, o10(null), i10(true), R2(n11), t10?.());
          } });
          return f2.current = r11, g2?.track(x.o.EMBEDDED_CHECKOUT_SHOWN, { workspaceId: e10 }), o10({ state: "loaded", productKey: v3, mount: (e11) => (r11.mount(e11), () => {
            f2.current && r11.unmount();
          }) }), true;
        } catch (s11) {
          let t11 = s11 instanceof Error ? s11 : Error(String(s11));
          if ((0, sL.Q)(t11, { context: "checkout", workspaceId: e10, productPriceId: l11 }), g2?.track(x.o.EMBEDDED_CHECKOUT_FAILED, { workspaceId: e10 }), o10(null), t11.message.includes("already has an associated subscription") || t11.message.includes("unable to process the subscription")) return m2({ title: sV.X._({ id: "Q60WUZ" }), description: sV.X._({ id: "y6wtR0" }), status: "error", position: "top" }), r10?.(), false;
        }
      }
      let V2 = (0, ol.v)(e10, [l11], P3), X2 = (0, ol.Z)({ url: V2, title: "Gamma", w: 1200, h: 1e3 });
      h2.current && window.removeEventListener("message", h2.current, false);
      let J2 = (e11) => {
        e11.origin === window.location.origin && e11.data.type === oc.f && !u2.current && (i10(true), setTimeout(() => {
          X2?.close();
        }, 100), u2.current || (R2(n11), u2.current = true, t10?.()), window.removeEventListener("message", J2, false), h2.current = null, p2.current && (clearInterval(p2.current), p2.current = null));
      };
      return (h2.current = J2, window.addEventListener("message", J2, false), p2.current && clearInterval(p2.current), X2) ? (p2.current = setInterval(() => {
        X2.closed && !u2.current && (p2.current && clearInterval(p2.current), p2.current = null, r10?.());
      }, 500), true) : (r10?.(), false);
    }, [e10, j2, g2, t10, r10, s10, a10, b2, R2, T2, m2, A2, w2, O2, k2, E2, S2]);
    return (0, c.useEffect)(() => () => {
      h2.current && (window.removeEventListener("message", h2.current, false), h2.current = null), p2.current && (clearInterval(p2.current), p2.current = null);
    }, []), { openStripeCheckout: N2, isPurchaseComplete: n10, resetPurchaseState: T2, embeddedCheckout: a10, isFirstSubscription: l10 };
  }, oj = { normal: { title: "blue.950", credits: "blue.950" }, low: { title: "orange.600", credits: "orange.600" }, exhausted: { title: "red.600", credits: "red.600" } };
  function ob({ ctx: e10 }) {
    if ((0, an.p)(e10.subscription)) return (0, a.jsx)(sX.O, { id: "4VbXrI" });
    if (e10.lowCreditStatus === ar.f.EXHAUSTED) return (0, a.jsx)(sX.O, { id: "15ZVEk" });
    if (e10.lowCreditStatus === ar.f.LOW) return (0, a.jsx)(sX.O, { id: "URgIZH" });
    let t10 = aZ(e10.currentPlan);
    return (0, a.jsx)(sX.O, { id: "NW5X7y", values: { planName: t10 }, components: { 0: (0, a.jsx)(ik.f, { as: "span", fontWeight: "bold" }) } });
  }
  function oy({ ctx: e10, autoRechargeEnabled: t10 }) {
    let r10 = (0, an.p)(e10.subscription), s10 = oj[e10.lowCreditStatus === ar.f.EXHAUSTED ? "exhausted" : e10.lowCreditStatus === ar.f.LOW ? "low" : "normal"] ?? oj.normal, n10 = (function(e11) {
      let [t11, r11] = (0, c.useState)(e11), s11 = (0, c.useRef)(e11), n11 = (0, c.useRef)(null), i11 = (0, c.useCallback)(() => {
        null !== n11.current && (cancelAnimationFrame(n11.current), n11.current = null);
      }, []);
      return (0, c.useEffect)(() => {
        let t12 = s11.current;
        if (s11.current = e11, e11 <= t12) {
          i11(), r11(e11);
          return;
        }
        let a10 = e11 - t12, o11 = performance.now(), l11 = (e12) => {
          let s12 = Math.min((e12 - o11) / 1e3, 1);
          r11(Math.max(t12, Math.round(t12 + a10 * (1 - Math.pow(1 - s12, 3))))), s12 < 1 ? n11.current = requestAnimationFrame(l11) : n11.current = null;
        };
        return i11(), n11.current = requestAnimationFrame(l11), i11;
      }, [e11, i11]), t11;
    })(e10.credits), i10 = e10.subscription?.nextCreditRefillTime, o10 = 0;
    if (i10) {
      let e11 = new Date(i10).getTime() - Date.now();
      e11 > 0 && (o10 = Math.max(1, Math.ceil(e11 / 864e5)));
    }
    let l10 = !!i10 && 0 === o10, d2 = "ultra" === e10.currentPlan || "business" === e10.currentPlan || "enterprise" === e10.currentPlan, u2 = e10.isOnePersonWorkspace, h2 = null;
    return void 0 === e10.isInvoiced ? h2 = null : e10.isInvoiced ? h2 = e10.isAdmin ? (0, a.jsx)(sX.O, { id: "JvBOdj", values: { GAMMA_PROPER_NOUN: iR.Wk } }) : (0, a.jsx)(sX.O, { id: "anoJMQ" }) : d2 ? false === t10 && (h2 = u2 ? (0, a.jsx)(sX.O, { id: "PS8uvm" }) : (0, a.jsx)(sX.O, { id: "Dzt7y5" })) : h2 = u2 ? (0, a.jsx)(sX.O, { id: "v3emqn" }) : (0, a.jsx)(sX.O, { id: "hQZRGX" }), (0, a.jsx)(nK.f, { bg: "blue.50", borderTopRadius: "xl", w: "100%", children: (0, a.jsxs)(n$.f, { spacing: 2, align: "center", w: "100%", px: 6, pt: 6, pb: 10, children: [(0, a.jsx)(ik.f, { fontSize: "sm", color: s10.title, textAlign: "center", children: (0, a.jsx)(ob, { ctx: e10 }) }), (0, a.jsxs)(nO.f, { spacing: 2, justify: "center", children: [(0, a.jsx)(nK.f, { color: s10.credits, fontSize: "sm", children: (0, a.jsx)(nU.f, { icon: aW.zz }) }), (0, a.jsxs)(ag.f, { size: "xl", color: s10.credits, children: [sV.X.number(n10), " ", (0, a.jsx)(sX.O, { id: "UQ4Hjl" })] })] }), r10 ? (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.600", textAlign: "center", children: (0, a.jsx)(sX.O, { id: "mrGFQo" }) }) : (h2 || o10 > 0 || l10) && (0, a.jsxs)(ik.f, { fontSize: "xs", color: "gray.600", textAlign: "center", children: [h2, h2 && (o10 > 0 || l10) && (0, a.jsx)("br", {}), o10 > 0 ? (0, a.jsx)(sX.O, { id: "ok6pna", values: { refreshDays: o10 } }) : l10 ? (0, a.jsx)(sX.O, { id: "Gy4-CV" }) : null] })] }) });
  }
  function ow({ option: e10, isSelected: t10, onSelect: r10, rightLabel: s10, children: n10 }) {
    let i10 = (0, a.jsxs)(nK.f, { w: "100%", bg: "white", borderWidth: "1px", borderColor: t10 ? "blue.950" : "gray.200", borderRadius: "lg", overflow: "hidden", opacity: e10.disabled ? 0.6 : 1, transition: "border-color 0.15s, box-shadow 0.15s", shadow: t10 ? "lg" : "sm", children: [(0, a.jsxs)(nO.f, { as: "button", type: "button", w: "100%", px: 4, py: 2, bg: t10 ? "gray.50" : "white", cursor: e10.disabled ? "not-allowed" : "pointer", onClick: e10.disabled ? void 0 : r10, _hover: e10.disabled ? {} : { bg: t10 ? "gray.100" : "gray.50" }, justify: "space-between", role: "radio", "aria-checked": t10, color: "blue.950", children: [(0, a.jsxs)(nO.f, { spacing: 3, m: 1.5, children: [(0, a.jsx)(nK.f, { w: "22px", h: "22px", borderRadius: "full", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", borderWidth: "1.5px", borderColor: "gray.300", children: t10 && (0, a.jsx)(nK.f, { w: "10px", h: "10px", borderRadius: "full", bg: "blue.800", display: "flex", alignItems: "center", justifyContent: "center" }) }), (0, a.jsx)(ik.f, { fontWeight: "semibold", fontSize: "md", children: e10.label })] }), s10 && (0, a.jsx)(ik.f, { fontSize: "sm", color: "blue.950", children: s10 })] }), t10 && n10 && (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(a_.f, { borderColor: "gray.200" }), (0, a.jsx)(nK.f, { px: 4, py: 4, bg: "white", children: n10 })] })] });
    return e10.disabled && e10.disabledReason ? (0, a.jsx)(aF.f, { label: e10.disabledReason, hasArrow: true, children: i10 }) : i10;
  }
  function oO({ optionId: e10, state: t10, onClose: r10, upsellLocation: s10 }) {
    return (0, a.jsx)(nK.f, { children: "credits" === e10 ? (0, a.jsx)(aY, { state: t10 }) : (0, a.jsx)(oe, { state: t10, onClose: r10, upsellLocation: s10 }) });
  }
  function ok(e10) {
    let { subscription: t10 } = (0, as.l)();
    return (0, a.jsx)(iM.f, { surface: "CombinedCreditsUpgradeModal", blockedBehavior: "auto-recharge" === e10.defaultTab ? "unexpected" : "notice", isOpen: e10.isOpen, subscription: t10, fallback: e10.isOpen ? (0, a.jsx)(iT, { reason: "credits", billingProvider: t10?.billingProvider, onClose: e10.onClose, nextCreditRefillTime: t10?.nextCreditRefillTime }) : null, children: (0, a.jsx)(oE, { ...e10 }) });
  }
  function oE({ isOpen: e10, onClose: t10, defaultTab: r10, analyticsParams: s10 }) {
    let { refetchSubscription: n10, subscription: i10 } = (0, as.l)(), { currentWorkspace: o10, refetch: l10 } = (0, L.G)(), d2 = (0, iN.T)(), u2 = (0, aN.f)(), [, { refetch: h2 }] = (0, iy.Xh)({ variables: { workspaceId: u2?.id } }), p2 = (function(e11) {
      let { defaultTab: t11 } = e11, r11 = (function() {
        let { product: e12, subscription: t12, refetchSubscription: r12 } = (0, as.l)(), { refetch: s12 } = (0, L.G)(), n12 = (0, aN.f)(), i12 = (0, aA.X)(), a11 = null === e12, { credits: o11, lowCreditStatus: l11 } = (0, os.k)(), c2 = (0, on.m)("purchase_credits", n12), d3 = n12?.memberCount === 1, { blockPayments: u3, blockSubscriptionUpdates: h3, isInvoiced: p3 } = (0, iG.U)(), { productPrices: f2, isLoading: g3 } = (0, av.f)({ workspaceId: n12?.id }), { data: m3 } = (0, iy.ep)({ variables: { workspaceId: n12?.id ?? "", productType: iE.zV.AddOn }, skip: !n12?.id }), v3 = m3?.products?.find((e13) => "credits" === e13.key)?.prices?.[0], x2 = t12?.products?.[0]?.productPrice?.frequencyUnit ?? null;
        return { currentPlan: a11 ? null : e12, isFreeUser: a11, isAdmin: i12, isOnePersonWorkspace: d3, canBuyCredits: c2 && !a11 && false === p3, isInvoiced: p3, credits: o11 ?? 0, lowCreditStatus: l11, subscription: t12, refetchSubscription: r12, refetchUser: s12, workspace: n12, blockPayments: u3, blockSubscriptionUpdates: h3, subscriptionFrequency: x2, productPrices: f2, productPricesLoading: g3, creditProductPrice: v3 };
      })(), s11 = (function(e12) {
        let t12 = (0, iz.f)(), r12 = (0, iN.T)(), s12 = (0, aP.S)("pendingSubscriptionUpgrades"), n12 = (0, oi.f)(), { currentPlan: i12, isFreeUser: a11, subscription: o11, subscriptionFrequency: l11, productPrices: d3, workspace: u3, refetchUser: h3, refetchSubscription: p3 } = e12, g3 = (0, c.useRef)(u3), m3 = (0, c.useRef)(o11), [v3, j3] = (0, c.useState)("selecting"), [b3, y3] = (0, c.useState)("idle"), [w2, O2] = (0, c.useState)(null), k2 = (0, c.useMemo)(() => aQ({ currentPlan: i12 }), [i12]), [E2, S2] = (0, c.useState)(null), C2 = E2 ?? k2, P2 = (0, c.useCallback)((e13) => {
          j3(e13), "confirming" === e13 ? S2((e14) => e14 ?? k2) : S2(null);
        }, [k2]), A2 = (0, c.useMemo)(() => {
          if (!C2 || !d3) return null;
          let e13 = l11 === iE.nJ.Year ? "yearly" : "monthly";
          return d3[C2]?.[e13] ?? null;
        }, [C2, d3, l11]), { data: I2, loading: R2, error: D2 } = (0, iy.hE)({ variables: { subscriptionId: o11?.id ?? "", newProductPriceId: A2?.id ?? "" }, skip: !o11?.id || !A2?.id || "confirming" !== v3 || a11 }), T2 = (0, c.useMemo)(() => {
          let e13 = I2?.previewSubscriptionUpdate;
          return e13 ? { amountDue: e13.amountDue ?? 0, currency: e13.currency ?? "usd", periodEnd: e13.periodEnd ?? "", subtotal: e13.subtotal ?? 0, total: e13.total ?? 0, startingBalance: e13.startingBalance ?? 0, endingBalance: e13.endingBalance ?? 0 } : null;
        }, [I2]), [M2] = (0, iy.Qo)(), N2 = (0, c.useRef)(null), z2 = (0, c.useCallback)(async () => {
          if (!o11?.id || !A2?.id || !C2) throw Error("Cannot confirm upgrade: missing subscription, product price, or upgrade target");
          if (R2 || D2) throw Error("Cannot confirm upgrade: proration preview is loading or errored");
          let a12 = new AbortController();
          if (N2.current = a12, g3.current = u3, m3.current = o11, r12?.track(x.o.COMBINED_MODAL_UPGRADE_CONFIRMED, { fromPlan: i12 ?? "free", toPlan: C2, prorationAmount: T2?.amountDue ?? null, currentBalance: e12.credits }), O2(null), y3("in-progress"), s12) {
            let e13 = await n12({ subscription: m3.current, target: { productKey: C2, productPrice: A2 }, workspace: g3.current, signal: a12.signal, eventProperties: { modal_source: "combined_credits_upgrade_modal" } });
            if ("aborted" === e13.kind) return;
            "error" === e13.kind && O2(e13.errorCode), h3?.(), y3("complete");
            return;
          }
          try {
            await M2({ variables: { id: o11.id, productPriceId: A2.id } });
          } catch (e13) {
            f.y(e13, { level: "error", extra: { workspaceId: u3?.id, upgradeTarget: C2, source: "combined_credits_upgrade_modal", phase: "mutation" } }), t12({ title: sV.X._({ id: "KBx35k" }), status: "error", duration: null, isClosable: true }), y3("poll-failed");
            return;
          }
          y3("verifying");
          for (let e13 = 0; e13 < 25; e13++) {
            if (a12.signal.aborted || (await new Promise((e14) => setTimeout(e14, 500)), a12.signal.aborted)) return;
            try {
              h3?.();
              let { data: e14 } = await p3(), t13 = e14?.subscription?.products?.[0];
              if (t13?.key === C2) {
                y3("complete"), r12?.track(x.o.UPGRADE_COMPLETE, { ...(0, an.f)(g3.current, m3.current), new_plan: C2, modal_source: "combined_credits_upgrade_modal" });
                return;
              }
            } catch {
            }
          }
          f.T("Subscription upgrade polling exhausted \u2014 subscription did not propagate in time", { level: "warning", extra: { workspaceId: u3?.id, upgradeTarget: C2, attempts: 25, source: "combined_credits_upgrade_modal", phase: "polling_exhausted" } }), t12({ title: sV.X._({ id: "KBx35k" }), status: "error", duration: null, isClosable: true }), y3("poll-failed");
        }, [o11, A2, R2, D2, u3, r12, i12, C2, T2?.amountDue, e12.credits, t12, M2, s12, n12, h3, p3]), [U2, L2] = (0, c.useState)(false), [_2, F2] = (0, c.useState)(false), W2 = (0, c.useRef)(null), { openStripeCheckout: B2, isPurchaseComplete: G2 } = ox({ workspaceId: u3?.id, onPopupClosed: () => {
          F2(false);
        }, onSuccess: () => {
          F2(false), S2((e14) => e14 ?? k2), g3.current = u3, m3.current = o11, a11 && L2(true), h3?.(), p3?.();
          let e13 = 0;
          W2.current = setInterval(() => {
            if (++e13 > 25) {
              W2.current && clearInterval(W2.current), W2.current = null, f.T("Free\u2192paid upgrade polling exhausted \u2014 subscription did not propagate in time", { level: "warning", extra: { workspaceId: u3?.id, upgradeTarget: C2, attempts: e13, source: "combined_credits_upgrade_modal", phase: "free_to_paid_polling_exhausted" } }), t12({ title: sV.X._({ id: "G8L5kC" }), status: "info", duration: null, isClosable: true, position: "top" });
              return;
            }
            h3?.(), p3?.();
          }, 1e3);
        } });
        return (0, c.useEffect)(() => {
          i12 && W2.current && (clearInterval(W2.current), W2.current = null, r12?.track(x.o.UPGRADE_COMPLETE, { ...(0, an.f)(g3.current, m3.current), new_plan: C2, modal_source: "combined_credits_upgrade_modal" }));
        }, [i12, r12, C2]), (0, c.useEffect)(() => () => {
          N2.current?.abort(), W2.current && clearInterval(W2.current);
        }, []), { upgradeTarget: C2, upgradeStep: v3, setUpgradeStep: P2, upgradeStatus: b3, prorationPreview: T2, prorationLoading: R2, prorationError: !!D2, confirmUpgradeAndVerify: z2, pendingUpdatesEnabled: s12, upgradeErrorCode: w2, openStripeCheckout: B2, isPurchaseComplete: G2, wasFreeUserAtPurchase: U2, isStripeCheckoutInFlight: _2, setStripeCheckoutInFlight: F2 };
      })(r11), n11 = (function(e12) {
        let { ctx: t12, upgradeStep: r12, defaultTab: s12 } = e12, { currentPlan: n12, isAdmin: i12, canBuyCredits: a11 } = t12, o11 = (0, c.useMemo)(() => (function(e13) {
          let { currentPlan: t13, isAdmin: r13, canBuyCredits: s13 } = e13, n13 = t13 ?? "free", i13 = r13 ? null : sV.X._({ id: "nIm4-f" }), a12 = s13 ? null : sV.X._({ id: "bWNUsF" }), o12 = aQ({ currentPlan: n13 }), l12 = o12 ? aM.H[o12].name : "";
          return ({ free: ["upgrade", "credits"], plus: ["upgrade", "credits"], pro: ["upgrade", "credits"], ultra: ["credits"], team: ["upgrade", "credits"], business: ["credits"], enterprise: ["credits"] }[n13] ?? []).map((e14) => {
            switch (e14) {
              case "upgrade":
                return { id: "upgrade", label: sV.X._({ id: "8_QLCh", values: { upgradeTargetName: l12 } }), disabled: !r13, disabledReason: i13 };
              case "credits":
                return "free" === n13 ? { id: "credits", label: sV.X._({ id: "1On7cG" }), disabled: true, disabledReason: sV.X._({ id: "92GIwh" }) } : { id: "credits", label: sV.X._({ id: "1On7cG" }), disabled: !r13 || !s13, disabledReason: i13 ?? a12 };
            }
          });
        })({ currentPlan: n12, isAdmin: i12, canBuyCredits: a11 }), [n12, i12, a11]), [l11, d3] = (0, c.useState)(() => (function(e13) {
          let { preferredTab: t13, options: r13 } = e13;
          if ("credits" === t13 && r13.find((e14) => "credits" === e14.id && !e14.disabled)) return "credits";
          let s13 = r13.find((e14) => !e14.disabled);
          return s13?.id ?? null;
        })({ preferredTab: "auto-recharge" === s12 ? "credits" : s12, options: o11 }) ?? o11[0]?.id ?? "upgrade"), [u3, h3] = (0, c.useState)(null);
        (0, c.useEffect)(() => {
          "confirming" === r12 ? h3((e13) => e13 ?? o11) : h3(null);
        }, [r12, o11]);
        let p3 = u3 ?? o11;
        return (0, c.useEffect)(() => {
          d3((e13) => p3.some((t13) => t13.id === e13) ? e13 : p3[0]?.id ?? e13);
        }, [p3]), { options: p3, selectedOption: l11, setSelectedOption: d3 };
      })({ ctx: r11, upgradeStep: s11.upgradeStep, defaultTab: t11 }), i11 = (function(e12) {
        let t12 = (0, iz.f)(), r12 = (0, iN.T)(), s12 = i5(), { currentPlan: n12, blockPayments: i12, workspace: a11 } = e12, o11 = (0, c.useMemo)(() => n12 ? (function(e13) {
          let { currentPlan: t13 } = e13;
          return { oneTime: { amount: { min: iH.P.MIN_CREDITS_PURCHASE, step: iH.P.CREDIT_STEP, start: iH.P.MIN_CREDITS_PURCHASE } }, recharge: { amount: { min: iH.P.MIN_CREDITS_PURCHASE, step: iH.P.CREDIT_STEP, start: iH.f[t13].recharge.amount.start }, threshold: { min: iH.P.MIN_THRESHOLD, step: iH.P.CREDIT_STEP, start: iH.P.MIN_THRESHOLD } } };
        })({ currentPlan: n12 }) : null, [n12]), l11 = o11?.oneTime?.amount?.start ?? 1500, [d3, u3] = (0, c.useState)(l11), [h3, p3] = (0, c.useState)(null), { pendingPaymentUrl: f2, holdForAuthentication: g3 } = i6({ onPaid: (e13) => {
          let r13 = e13.toLocaleString();
          t12({ title: sV.X._({ id: "huWyiG", values: { formattedAmount: r13 } }), status: "success", position: "top", duration: 5e3 });
        } }), [m3, { loading: v3 }] = (0, iy.FY)(), j3 = (0, c.useCallback)(async (n13) => {
          if (i12 || !a11?.id) throw Error("Cannot purchase credits: payments blocked or no workspace");
          let o12 = n13 ?? d3, l12 = { current_balance: e12.credits, credits_amount: o12, cost: e12.creditProductPrice?.price ? e12.creditProductPrice.price / (0, M.c)(e12.creditProductPrice.currency) * o12 : void 0, currency: e12.creditProductPrice?.currency, modal_source: "combined_credits_upgrade_modal" };
          p3(o12), r12?.track(x.o.CREDITS_PURCHASE_STARTED, l12);
          let c2 = o12.toLocaleString();
          try {
            await m3({ variables: { input: { workspaceId: a11.id, amount: o12 } }, refetchQueries: ["getCredits"] }), t12({ title: sV.X._({ id: "_NTr5x", values: { formattedPurchaseAmount: c2 } }), status: "success", position: "top", duration: 5e3 }), r12?.track(x.o.CREDITS_PURCHASE_COMPLETED, l12), r12?.track(x.o.COMBINED_MODAL_CREDITS_PURCHASED, { amount: o12, currentBalance: e12.credits });
          } catch (n14) {
            let { pendingAuthentication: e13, hostedInvoiceUrl: t13 } = s12(n14);
            t13 && g3(t13, o12), r12?.track(e13 ? x.o.CREDITS_PURCHASE_AUTHENTICATION_REQUIRED : x.o.CREDITS_PURCHASE_FAILED, l12);
          } finally {
            p3(null);
          }
        }, [i12, a11?.id, d3, e12.credits, e12.creditProductPrice, r12, m3, s12, g3, t12]);
        return { config: o11, selectedAmount: d3, setSelectedAmount: u3, purchase: j3, loading: v3, purchasingAmount: h3, pendingPaymentUrl: f2 };
      })(r11), a10 = (function(e12, t12, r12 = false) {
        let s12 = (0, iz.f)(), n12 = (0, iN.T)(), { blockPayments: i12, workspace: a11, creditProductPrice: o11 } = e12, [l11, d3] = (0, c.useState)(r12), [u3, h3] = (0, c.useState)(ot(t12)), [p3, f2] = (0, c.useState)(or(t12)), { rechargeEnabled: g3, rechargeThreshold: m3, rechargeAmount: v3 } = (0, iS.f)(e12.subscription?.workspaceId, { onCompleted: (e13) => {
          void 0 !== e13.rechargeThreshold && h3(e13.rechargeThreshold), void 0 !== e13.rechargeAmount && f2(e13.rechargeAmount);
        } }), j3 = (0, c.useCallback)(() => {
          d3(false), h3(m3 ?? ot(t12)), f2(v3 ?? or(t12));
        }, [m3, v3, t12]), [b3, { loading: y3 }] = (0, iy.fc)({ refetchQueries: ["creditsAutoPurchase"] }), w2 = (0, c.useCallback)(async () => {
          if (i12 || !a11?.id) throw Error("Cannot update auto-recharge: payments blocked or no workspace");
          try {
            await b3({ variables: { input: { workspaceId: a11.id, productPriceId: o11?.id, creditsThreshold: u3, creditsToAdd: p3, enabled: true } } });
            let t13 = e12.credits < u3;
            s12({ title: t13 ? g3 ? sV.X._({ id: "UxEuUA" }) : sV.X._({ id: "c0XqOU" }) : g3 ? sV.X._({ id: "HJQnmN" }) : sV.X._({ id: "SsP_8Q" }), status: "success", position: "top", duration: 5e3 }), n12?.track(x.o.COMBINED_MODAL_AUTO_RECHARGE_SAVED, { threshold: u3, amount: p3, wasEnabled: g3 ?? false, currentBalance: e12.credits }), n12?.track(x.o.CREDITS_AUTO_RECHARGE_UPDATED, { modal_source: "combined_credits_upgrade_modal", current_balance: e12.credits, current_recharge_enabled: g3, current_recharge_threshold: m3, current_recharge_amount: v3, new_recharge_threshold: u3, new_recharge_amount: p3, new_recharge_enabled: true, cost: o11?.price ? o11.price / (0, M.c)(o11.currency) * p3 : void 0, currency: o11?.currency }), d3(false);
          } catch {
            s12({ title: sV.X._({ id: "daCsuT" }), description: sV.X._({ id: "pr91_M" }), status: "error", position: "top", duration: 9e3, isClosable: true });
          }
        }, [i12, a11?.id, b3, o11, u3, p3, e12.credits, g3, m3, v3, n12, s12]), O2 = (0, c.useCallback)(async () => {
          if (i12 || !a11?.id) throw Error("Cannot update auto-recharge: payments blocked or no workspace");
          try {
            await b3({ variables: { input: { workspaceId: a11.id, productPriceId: o11?.id, enabled: false } } }), s12({ title: sV.X._({ id: "dpCX-6" }), status: "success", position: "top", duration: 5e3 }), n12?.track(x.o.CREDITS_AUTO_RECHARGE_DISABLED, { modal_source: "combined_credits_upgrade_modal", current_recharge_enabled: g3, current_recharge_threshold: m3, current_recharge_amount: v3 });
          } catch {
            s12({ title: sV.X._({ id: "ACf5Uc" }), description: sV.X._({ id: "pr91_M" }), status: "error", position: "top", duration: 9e3, isClosable: true });
          }
        }, [i12, a11?.id, b3, o11?.id, g3, m3, v3, n12, s12]);
        return { isConfiguring: l11, setIsConfiguring: d3, cancelEdit: j3, threshold: u3, setThreshold: h3, amount: p3, setAmount: f2, currentEnabled: g3, currentThreshold: m3, currentAmount: v3, save: w2, disable: O2, loading: y3 };
      })(r11, i11.config, "auto-recharge" === t11);
      return { nav: n11, upgrade: s11, credits: i11, autoRecharge: a10, ctx: r11 };
    })({ defaultTab: r10 }), g2 = (function(e11) {
      let { upgradeTarget: t11 } = e11.upgrade, { productPrices: r11, subscriptionFrequency: s11, isOnePersonWorkspace: n11 } = e11.ctx;
      return (0, c.useMemo)(() => {
        if (!t11 || !r11) return null;
        let e12 = s11 === iE.nJ.Year ? "yearly" : "monthly", i11 = r11[t11]?.[e12];
        if (!i11?.price || !i11.currency) return null;
        let o11 = (0, M.c)(i11.currency), l11 = "yearly" === e12 ? i11.price / o11 / 12 : i11.price / o11, c2 = (0, iL.f)(l11, { currency: i11.currency });
        return (0, a.jsx)(nK.f, { me: 3, children: n11 ? (0, a.jsx)(sX.O, { id: "aIjtzR", values: { displayPrice: c2 }, components: { 0: (0, a.jsx)(ik.f, { as: "span", fontSize: "md", fontWeight: "bold" }), 1: (0, a.jsx)(ik.f, { as: "span", color: "gray.600" }) } }) : (0, a.jsx)(sX.O, { id: "UeWU3B", values: { displayPrice: c2 }, components: { 0: (0, a.jsx)(ik.f, { as: "span", fontSize: "md", fontWeight: "bold" }), 1: (0, a.jsx)(ik.f, { as: "span", color: "gray.600" }) } }) });
      }, [t11, r11, s11, n11]);
    })(p2), m2 = (0, c.useCallback)(() => {
      d2?.track(x.o.COMBINED_MODAL_CLOSED, { activeTab: p2.nav.selectedOption, upgradeStatus: p2.upgrade.upgradeStatus, currentBalance: p2.ctx.credits }), n10?.(), l10?.(), u2?.id && h2?.(), t10();
    }, [t10, n10, l10, h2, u2?.id, d2, p2.nav.selectedOption, p2.upgrade.upgradeStatus, p2.ctx.credits]), v2 = "in-progress" === p2.upgrade.upgradeStatus || "verifying" === p2.upgrade.upgradeStatus || p2.upgrade.isStripeCheckoutInFlight, j2 = p2.upgrade.wasFreeUserAtPurchase && p2.upgrade.isPurchaseComplete || "complete" === p2.upgrade.upgradeStatus && (!p2.upgrade.pendingUpdatesEnabled || (0, aG.E)(p2.ctx.subscription)), b2 = (0, c.useRef)(false);
    (0, c.useEffect)(() => {
      e10 && !b2.current && (b2.current = true, d2?.track(x.o.COMBINED_MODAL_OPENED, { ...(0, an.f)(o10, i10), defaultTab: r10 ?? "upgrade", upsellLocation: s10?.upsellLocation ?? null, targetFeature: s10?.targetFeature ?? null, insufficientCreditsWarning: aB(s10?.creditWarningLevel ?? "none"), currentBalance: p2.ctx.credits }));
    }, [e10]);
    let y2 = (0, c.useRef)(p2.nav.selectedOption);
    return (0, c.useEffect)(() => {
      p2.nav.selectedOption !== y2.current && (d2?.track(x.o.COMBINED_MODAL_TAB_SWITCHED, { fromTab: y2.current, toTab: p2.nav.selectedOption, currentBalance: p2.ctx.credits }), y2.current = p2.nav.selectedOption);
    }, [p2.nav.selectedOption, p2.ctx.credits, d2]), (0, a.jsx)(a.Fragment, { children: (0, a.jsxs)(nE.n, { isOpen: e10, onClose: m2, size: "xl", trapFocus: false, closeOnEsc: !v2, closeOnOverlayClick: !v2, children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { rounded: "xl", "data-id": "combined-credits-upgrade-modal", overflow: "hidden", children: [!v2 && (0, a.jsx)(nC.f, { _hover: { bgColor: "blackAlpha.50" }, bg: "transparent", zIndex: 2 }), (0, a.jsxs)(n$.f, { spacing: 0, children: [(0, a.jsx)(oy, { ctx: p2.ctx, autoRechargeEnabled: p2.autoRecharge.currentEnabled }), (0, a.jsx)(nS.f, { px: 6, pt: 0, pb: 9, w: "100%", children: (0, a.jsx)(n$.f, { spacing: 5, align: "stretch", mt: -4, role: "radiogroup", w: "100%", children: j2 ? (0, a.jsx)(nK.f, { pt: 8, children: (0, a.jsx)(oO, { optionId: "upgrade", state: p2, onClose: m2, upsellLocation: s10?.upsellLocation }) }) : p2.nav.options.filter((e11) => "confirming" !== p2.upgrade.upgradeStep || "upgrade" !== p2.nav.selectedOption || "upgrade" === e11.id).map((e11) => (0, a.jsx)(ow, { option: e11, isSelected: p2.nav.selectedOption === e11.id, onSelect: () => {
      v2 || p2.nav.setSelectedOption(e11.id);
    }, rightLabel: "upgrade" === e11.id ? g2 : void 0, children: (0, a.jsx)(oO, { optionId: e11.id, state: p2, onClose: m2, upsellLocation: s10?.upsellLocation }) }, e11.id)) }) })] })] })] }) });
  }
  var oS = e.i(744720), oC = e.i(700605), oP = e.i(394013), oA = e.i(508806), oI = e.i(707065), oR = e.i(876533);
  let oD = { plus: { title: (0, a.jsx)(sX.O, { id: "it2BzR", values: { GAMMA_PROPER_NOUN: iR.Wk } }), description: (0, a.jsx)(sX.O, { id: "1uOgas" }) }, pro: { title: (0, a.jsx)(sX.O, { id: "af15YR" }), description: (0, a.jsx)(sX.O, { id: "9ul0x6" }) }, ultra: { title: (0, a.jsx)(sX.O, { id: "af15YR" }), description: (0, a.jsx)(sX.O, { id: "9ul0x6" }) }, team: { title: (0, a.jsx)(sX.O, { id: "vNC37I" }), description: (0, a.jsx)(sX.O, { id: "2OlmZw" }) }, business: { title: (0, a.jsx)(sX.O, { id: "xt7Ebq" }), description: (0, a.jsx)(sX.O, { id: "1U-Zcy" }) }, enterprise: { title: (0, a.jsx)(sX.O, { id: "xt7Ebq" }), description: (0, a.jsx)(sX.O, { id: "1U-Zcy" }) } }, oT = (e10) => {
    switch (e10) {
      case "team":
      case "business":
        return (0, a.jsx)(sX.O, { id: "d-Y-rP" });
      default:
        return (0, a.jsx)(sX.O, { id: "3mRmgG" });
    }
  }, oM = "https://static.gamma.app/images/upgrade-confirmation", oN = `${oM}/welcome-stars-28711c9f.svg`, oz = (e10, t10) => oI.q`
  0%, 100% { transform: ${e10} rotate(-1deg); }
  50% { transform: ${t10} rotate(1deg); }
`, oU = { plus: { src: `${oM}/welcome-plus-balloon-3c2dea19.webp`, width: "121px", height: "162px", animation: `${oz("translate(0, 2px)", "translate(3px, -6px)")} 8s ease-in-out infinite` }, pro: { src: `${oM}/welcome-pro-plane-c3b732c4.webp`, width: "247px", height: "126px", animation: `${oz("translateY(0)", "translateY(-7px)")} 7s ease-in-out infinite` }, ultra: { src: `${oM}/welcome-ultra-rocket-67df5f27.webp`, width: "109px", height: "162px", animation: `${oz("translate(-2px, 2px)", "translate(2px, -6px)")} 6.5s ease-in-out infinite` }, business: { src: `${oM}/welcome-business-building-c11eeeac.webp`, width: "208px", height: "172px", animation: void 0 } }, oL = ({ product: e10 }) => (0, aP.S)("subscriptionConfirmationRedesign") && e10 && e10 in oU ? e10 : null, o_ = ({ product: e10, onSetUp: t10 }) => {
    let r10 = (0, oS.f)({ direction: "forward" });
    return (0, a.jsxs)(nO.f, { spacing: 3, px: 6, py: 5, bg: "blue.900", color: "white", children: [(0, a.jsx)(nU.f, { icon: aj.A_, fixedWidth: true }), (0, a.jsxs)(n$.f, { align: "start", spacing: 0, flex: 1, minW: 0, children: [(0, a.jsx)(ik.f, { fontSize: "sm", fontWeight: "semibold", children: "business" === e10 ? (0, a.jsx)(sX.O, { id: "1DBCQq" }) : (0, a.jsx)(sX.O, { id: "auVZRt" }) }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "blue.100", children: "business" === e10 ? (0, a.jsx)(sX.O, { id: "eZmr24" }) : (0, a.jsx)(sX.O, { id: "utOOTa" }) })] }), (0, a.jsx)(oR.f, { isDark: true, children: (0, a.jsx)(iA.f, { variant: "ghost", colorScheme: "alpha", size: "sm", flexShrink: 0, rightIcon: (0, a.jsx)(nU.f, { icon: r10 }), onClick: t10, children: (0, a.jsx)(sX.O, { id: "8zoLTO" }) }) })] });
  }, oF = ({ product: e10, onClick: t10 }) => {
    let r10 = aM.H[e10].name, s10 = oU[e10], n10 = (0, oS.f)({ direction: "forward" }), { openAutoRechargeModal: i10 } = (0, as.l)(), { autoRecharge: o10, suppressPurchaseUI: l10 } = (0, iP.f)(), c2 = o10.shouldShow && !o10.isDisabled && !l10;
    return (0, a.jsxs)(nS.f, { p: 0, bg: "blue.950", borderRadius: "xl", overflow: "hidden", children: [(0, a.jsx)(nK.f, { bgGradient: "linear(to-b, blue.950 0%, blue.900 32%, blue.700 72%, blue.500 100%)", children: (0, a.jsxs)(n$.f, { spacing: 6, px: 6, pt: 6, pb: 8, textAlign: "center", bgImage: `url(${oN})`, bgSize: "100% 100%", bgRepeat: "no-repeat", children: [(0, a.jsxs)(n$.f, { spacing: 0, children: [(0, a.jsx)(nK.f, { h: 48, display: "grid", placeItems: "center", children: (0, a.jsx)(a$.f, { src: s10.src, alt: "", w: s10.width, h: s10.height, maxW: "100%", objectFit: "contain", animation: s10.animation, sx: { "@media (prefers-reduced-motion: reduce)": { animation: "none" } } }) }), (0, a.jsx)(ag.f, { size: "xl", fontWeight: "medium", color: "white", children: (0, a.jsx)(sX.O, { id: "X1Fjeq", values: { productName: r10 } }) })] }), t10 && (0, a.jsx)(iA.f, { variant: "plain", rightIcon: (0, a.jsx)(nU.f, { icon: n10 }), onClick: t10, children: oT(e10) })] }) }), c2 && (0, a.jsx)(o_, { product: e10, onSetUp: () => {
      t10?.(), i10("subscription_confirmation");
    } })] });
  }, oW = ({ iconBg: e10, iconColor: t10, icon: r10, title: s10, description: n10, badge: i10 }) => (0, a.jsxs)(nO.f, { align: "start", spacing: 5, px: 5, py: 6, children: [(0, a.jsx)(oC.f, { size: 10, bg: e10, borderRadius: "xl", flexShrink: 0, children: (0, a.jsx)(nK.f, { color: t10, fontSize: "xl", children: r10 }) }), (0, a.jsxs)(n$.f, { align: "start", spacing: 1, children: [(0, a.jsx)(ik.f, { fontSize: "md", fontWeight: "bold", children: s10 }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.500", children: n10 }), i10] })] }), oB = (0, oP.f)(({ isVerifying: e10 = false, product: t10, onClick: r10, monthlyCredits: s10, welcomeBonusCredits: n10, maxCards: i10, isPaidUpgrade: o10 = false }) => {
    let d2 = t10 ? aM.H[t10].name : "", u2 = (0, l.useRouter)(), h2 = "team" === t10 || "business" === t10, p2 = (0, c.useRef)(false);
    (0, c.useEffect)(() => {
      e10 || !h2 || p2.current || (p2.current = true, u2.push(oA.s.SETTINGS_MEMBERS));
    }, [e10, h2, u2]);
    let f2 = oL({ product: t10 });
    if (e10) return (0, a.jsx)(nS.f, { children: (0, a.jsxs)(n$.f, { py: 12, spacing: 4, children: [(0, a.jsx)(iU.f, { size: "lg" }), (0, a.jsx)(ag.f, { variant: "brand", letterSpacing: "tight", size: "lg", fontWeight: "semibold", children: (0, a.jsx)(sX.O, { id: "kzd5yt" }) }), (0, a.jsx)(ik.f, { children: (0, a.jsx)(sX.O, { id: "Nwo9pM" }) })] }) });
    if (f2) return (0, a.jsx)(oF, { product: f2, onClick: r10 });
    let g2 = null != s10 ? sV.X.number(s10, { useGrouping: true }) : null, m2 = n10 && n10 > 0 ? sV.X.number(n10, { useGrouping: true }) : null, v2 = null != s10 ? 2 * s10 : null, x2 = null != v2 ? sV.X.number(v2, { useGrouping: true }) : null, j2 = null;
    if (g2) {
      let e11 = h2 ? (0, a.jsx)(sX.O, { id: "6ewKZR", values: { formattedMonthlyCredits: g2 } }) : (0, a.jsx)(sX.O, { id: "Az8mtZ", values: { formattedMonthlyCredits: g2 } }), t11 = x2 ? h2 ? (0, a.jsx)(sX.O, { id: "yL_KvI", values: { formattedRolloverCap: x2 } }) : (0, a.jsx)(sX.O, { id: "-UYbwF", values: { formattedRolloverCap: x2 } }) : null, r11 = m2 ? (0, a.jsx)(n5.f, { colorScheme: "green", variant: "subtle", textTransform: "none", fontWeight: "bold", fontSize: "xs", px: 2, py: 1, children: (0, a.jsx)(sX.O, { id: "y_GOP3", values: { formattedBonusCredits: m2 } }) }) : void 0;
      j2 = { iconBg: "blue.100", iconColor: "blue.600", icon: (0, a.jsx)(nU.f, { icon: aW.Tp }), title: e11, description: t11, badge: r11 };
    }
    let b2 = ((e11, t11, r11) => {
      let s11 = r11 ? null : (0, a.jsxs)(a.Fragment, { children: [" ", (0, a.jsx)(sX.O, { id: "5S1uny", values: { maxCards: t11 } })] });
      switch (e11) {
        case "plus":
        default:
          return { title: r11 ? (0, a.jsx)(sX.O, { id: "S3f7cv" }) : (0, a.jsx)(sX.O, { id: "z6W4wy" }), description: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(sX.O, { id: "AVBQ5x" }), s11] }) };
        case "pro":
          return { title: r11 ? (0, a.jsx)(sX.O, { id: "Sl_lQ7" }) : (0, a.jsx)(sX.O, { id: "586Y3-" }), description: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(sX.O, { id: "VjCZfC" }), s11] }) };
        case "ultra":
          return { title: (0, a.jsx)(sX.O, { id: "bd0RJ-" }), description: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(sX.O, { id: "YA761Y" }), s11] }) };
        case "team":
          return { title: (0, a.jsx)(sX.O, { id: "x8Mpyv" }), description: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(sX.O, { id: "VjCZfC" }), s11] }) };
        case "business":
          return { title: (0, a.jsx)(sX.O, { id: "-8WJAj" }), description: (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(sX.O, { id: "YA761Y" }), s11] }) };
      }
    })(t10, i10, o10), y2 = { iconBg: "purple.100", iconColor: "purple.600", icon: (0, a.jsx)(nU.f, { icon: aW.zz }), title: b2.title, description: b2.description }, w2 = t10 && "free" !== t10 ? oD[t10] : void 0, O2 = w2 ? { iconBg: "orange.100", iconColor: "orange.600", icon: (0, a.jsx)(nU.f, { icon: aW.m0 }), title: w2.title, description: w2.description } : null, k2 = ("team" === t10 ? [y2, O2, j2] : "business" === t10 ? [O2, y2, j2] : [j2, y2, O2]).filter((e11) => null != e11);
    return (0, a.jsxs)(nS.f, { bg: "white", p: 0, borderRadius: "xl", overflow: "hidden", children: [(0, a.jsxs)(n$.f, { bg: "blue.50", spacing: 2, px: 6, pt: 12, pb: 16, textAlign: "center", borderBottomWidth: "1px", borderColor: "blue.100", children: [(0, a.jsx)(ag.f, { variant: "brand", letterSpacing: "tight", size: "xl", fontWeight: "bold", children: (0, a.jsx)(sX.O, { id: "saY7fd", values: { productName: d2 } }) }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.600", children: ((e11) => {
      switch (e11) {
        case "team":
          return (0, a.jsx)(sX.O, { id: "SelZcM" });
        case "business":
          return (0, a.jsx)(sX.O, { id: "f-GWtR" });
        default:
          return (0, a.jsx)(sX.O, { id: "D93yd7" });
      }
    })(t10) })] }), (0, a.jsxs)(n$.f, { spacing: 10, px: 6, pb: 10, mt: -10, children: [(0, a.jsx)(nK.f, { bg: "white", borderRadius: "lg", w: "100%", overflow: "hidden", boxShadow: "md", borderWidth: "1px", borderColor: "gray.200", children: k2.map((e11, t11) => (0, a.jsxs)(c.Fragment, { children: [t11 > 0 && (0, a.jsx)(nK.f, { px: 5, children: (0, a.jsx)(a_.f, { borderColor: "gray.100" }) }), (0, a.jsx)(oW, { ...e11 })] }, t11)) }), r10 && (0, a.jsx)(iA.f, { size: "md", variant: "solid", borderRadius: "full", onClick: r10, w: "calc(100% - 6rem)", children: oT(t10) })] })] });
  }, false), oG = (e10, t10, r10) => {
    if (!e10) return {};
    let s10 = t10[e10];
    return { monthlyCredits: s10?.enabled ? s10.monthlyCredits : void 0, welcomeBonusCredits: s10?.enabled && r10 ? s10.welcomeBonusCredits : void 0, maxCards: (0, a4.e)(e10), isPaidUpgrade: false === r10 };
  };
  var oH = e.i(253624), oq = e.i(977790), oV = e.i(891494), oX = e.i(45646), oJ = e.i(882255), oY = e.i(214804);
  let oK = new (e.i(161385)).f(), oQ = ({ mount: e10 }) => {
    let t10 = (0, c.useRef)(null);
    return (0, c.useEffect)(() => t10.current ? e10(t10.current) : () => {
    }, [e10]), (0, a.jsx)(nK.f, { ref: t10 });
  };
  var oZ = e.i(143831), o$ = e.i(979928);
  let o0 = ({ docFormat: e10 }) => {
    switch (e10) {
      case "document":
        return (0, a.jsx)(sX.O, { id: "-ANRWB" });
      case "webpage":
        return (0, a.jsx)(sX.O, { id: "6AfTLY" });
      case "social":
        return (0, a.jsx)(sX.O, { id: "PGJDL6" });
      default:
        return (0, a.jsx)(sX.O, { id: "y928tx" });
    }
  }, o1 = ({ docFormat: e10, cardCount: t10 }) => {
    switch (e10) {
      case "document":
        return t10 ? (0, a.jsx)(sX.O, { id: "fNjO-f", values: { cardCount: t10 } }) : (0, a.jsx)(sX.O, { id: "6-gPDH" });
      case "webpage":
        return t10 ? (0, a.jsx)(sX.O, { id: "qXRc4m", values: { cardCount: t10 } }) : (0, a.jsx)(sX.O, { id: "0xAcQU" });
      case "social":
        return t10 ? (0, a.jsx)(sX.O, { id: "oa-xBz", values: { cardCount: t10 } }) : (0, a.jsx)(sX.O, { id: "Kg8kLC" });
      default:
        return t10 ? (0, a.jsx)(sX.O, { id: "mhPYmb", values: { cardCount: t10 } }) : (0, a.jsx)(sX.O, { id: "vKcBa3" });
    }
  }, o3 = ({ trigger: e10, creditWarningLevel: t10, cardCount: r10, docFormat: s10 }) => (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(ag.f, { size: "lg", textAlign: "center", children: "credits" === e10 ? (0, a.jsx)(sX.O, { id: "e9sHSO" }) : "maxMode" === e10 ? (0, a.jsx)(sX.O, { id: "qKHOng", values: { GAMMA_PRO_PROPER_NOUN: iR.F7 } }) : (0, a.jsx)(o0, { docFormat: s10 }) }), (0, a.jsx)(ik.f, { color: "gray.600", fontSize: "md", textAlign: "center", children: "credits" === e10 ? "out" === t10 ? (0, a.jsx)(sX.O, { id: "rZLAUp" }) : (0, a.jsx)(sX.O, { id: "-i-Bhg" }) : "maxMode" === e10 ? (0, a.jsx)(sX.O, { id: "al_Hf8" }) : (0, a.jsx)(o1, { docFormat: s10, cardCount: r10 }) })] }), o4 = ({ trigger: e10, plan: t10, planCreditsJson: r10, docFormat: s10, showPaintedDoorLimit: n10 = false }) => {
    let i10, { i18n: o10 } = (0, sX.z)(), l10 = "free" === t10 ? void 0 : r10[t10], c2 = l10?.enabled ? o10.number(l10.monthlyCredits) : null, d2 = null;
    if ("credits" === e10) {
      if (!c2) return null;
      i10 = (0, a.jsx)(sX.O, { id: "FygdoW", values: { proCredits: c2 } }), d2 = (0, a.jsx)(sX.O, { id: "NpLrK7", values: { FREE_PROPER_NOUN: iR.$b } });
    } else if ("maxMode" === e10) i10 = (0, a.jsx)(sX.O, { id: "xsCE5D" }), d2 = (0, a.jsx)(sX.O, { id: "OFrZWc" });
    else {
      let e11 = o10.number(n10 ? aM.O : a4.a);
      i10 = "section" === (0, o$.h)(s10) ? (0, a.jsx)(sX.O, { id: "v8_GGy", values: { maxCards: e11 } }) : (0, a.jsx)(sX.O, { id: "Mnnqby", values: { maxCards: e11 } }), d2 = c2 ? (0, a.jsx)(sX.O, { id: "2dWH6z", values: { proCredits: c2 } }) : null;
    }
    return (0, a.jsx)(o5, { lead: i10, detail: d2 });
  }, o8 = ({ lead: e10, detail: t10, detailRef: r10 }) => (0, a.jsxs)(nw.f, { align: "center", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", whiteSpace: "nowrap", flexShrink: 0, children: e10 }), (0, a.jsx)(nK.f, { as: "span", mx: 1.5, color: "blue.50", flexShrink: 0, "aria-hidden": true, children: "\xB7" }), (0, a.jsx)(ik.f, { ref: r10, minW: 0, color: "blue.50", sx: { textWrap: "pretty" }, children: t10 })] }), o5 = ({ lead: e10, detail: t10 }) => {
    let r10 = (0, c.useRef)(null), [s10, n10] = (0, c.useState)(false), i10 = !!t10;
    return (0, c.useLayoutEffect)(() => {
      let e11 = r10.current;
      if (!e11) return;
      let t11 = () => {
        let t12 = parseFloat(getComputedStyle(e11).lineHeight);
        t12 && n10(e11.offsetHeight > 2 * t12 + 1);
      };
      t11();
      let s11 = new ResizeObserver(t11);
      return s11.observe(e11), () => s11.disconnect();
    }, [i10]), (0, a.jsxs)(nw.f, { position: "relative", minH: 9, px: 5, py: 2, align: "center", bg: "blue.800", color: "white", borderTopRadius: "lg", fontSize: "xs", lineHeight: "short", overflow: "hidden", children: [i10 ? s10 ? (0, a.jsxs)(ik.f, { sx: { textWrap: "pretty" }, children: [(0, a.jsx)(ik.f, { as: "span", fontWeight: "semibold", children: e10 }), (0, a.jsxs)(nK.f, { as: "span", color: "blue.50", children: [(0, a.jsx)(nK.f, { as: "span", mx: 1.5, "aria-hidden": true, children: "\xB7" }), t10] })] }) : (0, a.jsx)(o8, { lead: e10, detail: t10 }) : (0, a.jsx)(ik.f, { fontWeight: "semibold", children: e10 }), i10 && (0, a.jsx)(nK.f, { position: "absolute", top: 0, insetX: 0, px: 5, visibility: "hidden", pointerEvents: "none", "aria-hidden": true, children: (0, a.jsx)(o8, { lead: e10, detail: t10, detailRef: r10 }) })] });
  }, o6 = () => (0, a.jsx)(ik.f, { fontSize: "xs", color: "gray.600", pt: 1, children: (0, a.jsx)(sX.O, { id: "junybU" }) });
  var o2 = e.i(307534), o7 = e.i(57652), o9 = e.i(942762), le = e.i(102011);
  let lt = (e10) => {
    let { subscription: t10 } = (0, as.l)();
    return (0, a.jsx)(iM.f, { surface: "UpsellModal", blockedBehavior: "notice", isOpen: e10.isUpsellModalOpen, subscription: t10, fallback: e10.isUpsellModalOpen ? (0, a.jsx)(iT, { reason: "upgrade", billingProvider: t10?.billingProvider, onClose: e10.closeUpsellModal }) : null, children: (0, a.jsx)(lr, { ...e10 }) });
  }, lr = ({ creditWarningLevel: e10, isUpsellModalOpen: t10, closeUpsellModal: r10, targetFeature: s10, targetProduct: n10, upsellLocation: i10, cardCount: o10, docFormat: l10 }) => {
    let d2, u2 = (d2 = (0, aP.S)("upsellModalPricingLayout"), F.R.includes(d2) ? d2 : "control"), h2 = (0, aN.f)(), p2 = (0, iN.T)(), { productPrices: g2 } = (0, av.f)({ workspaceId: h2?.id }), m2 = (0, aA.X)(), { subscription: v2, product: j2, refetchSubscription: b2, openScheduleDowngradeModal: y2, isSubscriptionLoading: w2 } = (0, as.l)(), { refetch: O2 } = (0, L.G)(), { frequency: k2 } = (0, M._)(v2), E2 = (0, an.S)(v2), S2 = (0, aP.S)("businessProductCheckout"), C2 = (0, aP.S)("highlightPlusToFree"), P2 = (0, aP.S)("plan-credits"), A2 = { highlightPlusToFreeEnabled: C2, businessProductCheckoutEnabled: S2, creditsCopyVariant: (0, aP.S)("creditsCopyVariant") }, I2 = (0, an.h)(h2), R2 = (0, an.w)(v2), D2 = !!j2, T2 = (0, ol.K)(n10), N2 = (({ currentProduct: e11, targetFeature: t11, creditWarningLevel: r11, upsellLocation: s11, isSalesAssisted: n11, cardCount: i11 }) => {
      if (false !== n11) return null;
      let a10 = null === e11;
      return a10 && "unlimited_credits" === t11 && aB(r11) ? "credits" : (a10 || "plus" === e11) && "agent_premium_models" === t11 ? "maxMode" : a10 && "aiGenerateLonger" === s11 && (void 0 === i11 || i11 <= a4.a) ? "cardLimit" : null;
    })({ currentProduct: j2, targetFeature: s10, creditWarningLevel: e10, upsellLocation: i10, isSalesAssisted: (0, iG.S)(v2), cardCount: o10 }), z2 = (0, c.useMemo)(() => !!N2 && true === _.h.get("contextualUpsellModal"), [N2]), U2 = z2 ? N2 : null, W2 = !!U2 && !("credits" === U2 && !P2.pro.enabled), B2 = (0, ol.Y)({ currentProduct: j2, targetFeature: s10, flags: A2, targetProduct: T2 }), G2 = (0, ol.N)(j2, A2), H2 = "cardLimit" === U2 && B2 ? B2 : "pro", [q2, V2] = (0, c.useState)(), X2 = (0, c.useRef)(null), J2 = (0, c.useCallback)((e11) => {
      if (X2.current?.disconnect(), X2.current = null, !e11) return;
      let t11 = new ResizeObserver(() => V2(e11.offsetHeight));
      t11.observe(e11), X2.current = t11;
    }, []), Y2 = "control" === u2, K2 = (0, c.useMemo)(() => aM.q.individual.filter((e11) => "free" !== e11), []), Q2 = (0, c.useMemo)(() => aM.q.group.filter((e11) => "team" !== e11), []), Z2 = "ultraFolded" === u2 ? ["pro", "ultra"] : "groupedIndividual" === u2 ? K2 : void 0, $2 = (e11) => e11 && Z2?.includes(e11) ? e11 : void 0, ee2 = Z2 ? $2(B2) ?? $2(j2) ?? Z2[0] : void 0, { intendedProduct: et2, targetAudience: er2, setTargetAudience: es2, selectedBillingCycleKey: en2, setSelectedBillingCycleKey: ei2, numSeatsForProduct: ea2, setNumSeatsForProduct: eo2, selectedIndividualPlan: el2, setSelectedIndividualPlan: ec2, resetPricingTable: ed2 } = (0, le.f)({ workspaceSubscriptionProductKey: j2, workspaceSubscriptionFrequency: k2, currentWorkspaceMinRequiredSeats: I2, currentSubscriptionSeats: D2 ? R2 : void 0, targetProduct: T2, targetFeature: s10, defaultSelectedIndividualPlan: ee2 }), eu2 = !Y2 || "individual" === er2, eh2 = (0, c.useRef)(false), ep2 = (0, c.useRef)(false), ef2 = (0, M.v)(h2), eg2 = v2?.products?.[0]?.productPrice?.frequencyUnit, em2 = (0, c.useMemo)(() => Y2 ? "individual" === er2 ? K2 : Q2 : [...K2, ...Q2], [Y2, er2, K2, Q2]), ev2 = Z2 ? [...em2.filter((e11) => !Z2.includes(e11)), el2 ?? Z2[0]] : em2, ex2 = "control" === u2 ? void 0 : u2, ej2 = h2?.id, eb2 = (0, aP.S)("embeddedStripeCheckout"), { openStripeCheckout: ey2, isPurchaseComplete: ew2, resetPurchaseState: eO2, embeddedCheckout: ek2, isFirstSubscription: eE2 } = ox({ workspaceId: ej2, embeddedStripeCheckoutEnabled: eb2, onSuccess: () => {
      O2?.(), b2?.();
    } }), eS2 = ek2?.state === "loaded", eC2 = (0, iG.S)(v2), eP2 = (0, ol.O)({ hasProductPrices: !!g2, hasExistingPlan: D2, isCurrentPlanSalesLed: eC2, isSubscriptionLoading: w2, isPurchaseComplete: ew2, isCheckoutLoaded: eS2 }), eA2 = "sales_led" === eP2 || "purchase_complete" === eP2, eI2 = oL({ product: ew2 && j2 ? ef2 : null }), eR2 = (0, oY.f)(t10 && "pricing_table" === eP2 && Y2 && "individual" === er2, "upsellModal"), eD2 = "cardLimit" === U2 && "plus" === H2, eT2 = W2 && !(eD2 && "pending" === eR2) ? (0, a.jsx)(nK.f, { ref: J2, children: (0, a.jsx)(o4, { trigger: U2, plan: H2, docFormat: l10, planCreditsJson: P2, showPaintedDoorLimit: eD2 && true === eR2 }) }) : null, eM2 = !!eT2 && ev2.includes(H2), eN2 = m2 && ej2, ez2 = j2 && ej2 && m2, eU2 = !eN2 && !ez2, eL2 = (0, ol.x)(g2), e_2 = !m2;
    (0, c.useEffect)(() => {
      if (j2 || !ew2) return;
      let e11 = setInterval(() => {
        O2?.(), b2?.();
      }, 1e3);
      return O2?.(), b2?.(), () => {
        clearInterval(e11);
      };
    }, [ew2, j2, O2, b2]), (0, c.useEffect)(() => {
      t10 || (ed2(), eO2());
    }, [t10, ed2, eO2]), (0, c.useEffect)(() => {
      eh2.current || !j2 && m2 && t10 && g2 && (eh2.current = true, p2?.track(x.o.GAMMA_PRO_UPSELL_PRODUCTS_VIEWED, { ...(0, an.f)(h2, v2), ...(0, ol.s)(g2, en2, em2), ...(0, ol.C)(g2), targetFeature: s10, highlightedProduct: B2, intendedProduct: et2, insufficientCreditsWarning: aB(e10), upsellLocation: i10, upsellModalPricingLayout: u2, upsellTrigger: N2, contextualUpsellModal: z2, cardCount: o10, docFormat: l10, modal_source: "upsell_modal" }));
    }, [p2, m2, e10, h2, B2, et2, t10, j2, g2, en2, v2, s10, u2, i10, N2, z2, o10, l10, em2]), (0, c.useEffect)(() => {
      ep2.current || t10 && "sales_led" === eP2 && (ep2.current = true, p2?.track(x.o.UPSELL_SALES_LED_VIEWED, { ...(0, an.f)(h2, v2), targetFeature: s10, upsellLocation: i10, canManageWorkspace: m2, modal_source: "upsell_modal" }));
    }, [p2, m2, h2, t10, eP2, v2, s10, i10]);
    let eF2 = (0, c.useCallback)((e11, t11, r11) => {
      r11 !== t11 && p2?.track(x.o.GAMMA_PRO_PLAN_SWITCHER_CLICK, { plans: e11, previousPlan: t11, selectedPlan: r11, upsellLocation: i10, upsellModalPricingLayout: u2, modal_source: "upsell_modal" }), ec2(r11);
    }, [p2, i10, u2, ec2]), eW2 = (0, oH.I)(), eB2 = eW2?.showSubscriptionUpgradeModal, eG2 = (0, c.useCallback)((e11) => () => {
      if ("free" === e11) return void f.y("Free product should not be available for checkout in UpsellModal");
      let t11 = aM.H[e11].canSelectNumSeats ?? false, s11 = (0, ol.$)(en2, g2?.[e11]), n11 = g2?.[e11]?.[s11], a10 = t11 ? ea2[e11] : void 0;
      if (n11 && n11.price && n11.frequencyUnit && ej2) {
        if (j2) {
          let t12 = "monthly" === s11 ? iE.nJ.Month : iE.nJ.Year;
          if ((0, ol.P)({ fromProduct: j2, toProduct: e11, fromFrequency: eg2, toFrequency: t12 })) {
            y2({ targetProductKey: e11, productPriceId: n11.id, newFrequency: t12, newSeatCount: a10, source: "upsell_modal" }), r10?.();
            return;
          }
          eB2?.({ newPlan: e11, newFrequency: t12, newNumSeats: a10, source: "upsell_modal" }), r10?.();
          return;
        }
        ey2({ productPriceId: n11.id, productPrice: n11.price, productKey: e11, currency: n11.currency, frequencyUnit: n11.frequencyUnit, numSeats: a10, memberCount: h2?.memberCount, source: "upsell_modal", upsellLocation: i10, upsellModalPricingLayout: u2, upsellTrigger: N2, contextualUpsellModal: z2 });
      }
    }, [g2, ea2, ej2, j2, h2?.memberCount, r10, eB2, en2, ey2, i10, u2, N2, z2, y2, eg2]), eH2 = (0, c.useCallback)(() => {
      eO2();
    }, [eO2]);
    (0, c.useEffect)(() => oK.on("openUpgradeToProModal", eG2("pro")), [eG2]);
    let eq2 = (e11, t11) => {
      let r11 = (e11.length > 1 ? el2 : e11[0]) ?? e11[0], s11 = (0, ol.$)(en2, g2?.[r11]), n11 = !!E2 && E2.targetProductKey === r11 && E2.targetInterval === ("monthly" === s11 ? iE.nJ.Month : iE.nJ.Year);
      return (0, a.jsx)(o7.f, { plans: e11, title: t11?.title, tagline: t11?.tagline, isHighlighted: t11?.isHighlighted, selectedPlan: r11, onSelectPlan: (t12) => eF2(e11, r11, t12), productPricesByProduct: g2 ?? void 0, currentProduct: j2, currentFrequency: eg2, upgradeDisabled: eU2, onClick: (e12) => eG2(e12)(), selectedBillingCycleKey: en2, numSeats: ea2[r11], setNumSeats: (e12) => eo2(r11, e12), minSeats: (0, an.l)(h2, r11), maxSeats: (0, an.N)(h2, v2, r11), isSeatCountDisabled: D2, isUpgrade: (0, ol.z)({ fromProduct: j2, toProduct: r11 }), highlightedProduct: B2, showBadge: 1 === e11.length || r11 === G2, unifiedLayout: ex2, planCreditsJson: P2, plusSlideLimitPaintedDoor: eR2, freeCurrency: (0, ol.y)(g2), hasScheduledDowngrade: !!E2, isScheduledDowngradeTarget: n11, banner: r11 === H2 ? eT2 : void 0, footnote: "maxMode" === U2 && "plus" === r11 ? (0, a.jsx)(o6, {}) : void 0, isButtonLoading: ek2?.state === "loading" }, e11.join("-"));
    };
    return (0, a.jsxs)(nE.n, { isOpen: t10, trapFocus: false, size: eA2 ? "lg" : "7xl", scrollBehavior: eA2 ? void 0 : "inside", onClose: r10, children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { m: eI2 ? { base: 0, md: 8, lg: 24 } : eA2 ? { base: "0", lg: "4" } : { base: 0, lg: 3 }, ...!eA2 && { w: { base: "100%", lg: "calc(100vw - 1.5rem)" }, maxW: "92rem", h: { base: "100dvh", lg: "calc(100dvh - 1.5rem)" }, maxH: { base: "100dvh", lg: "calc(100dvh - 1.5rem)" } }, bg: eb2 ? "puddle.50" : "blue.50", borderRadius: "xl", "data-id": "upsell-modal", sx: { position: "relative" }, children: [(0, a.jsx)(nC.f, { position: { base: "fixed", lg: "absolute" }, zIndex: "tooltip", ...eI2 ? { color: "white" } : { bgColor: { base: "white", lg: "transparent" }, _hover: { bgColor: "blackAlpha.50" } } }), "loading" === eP2 ? (0, a.jsx)(ln, {}) : "sales_led" === eP2 ? (0, a.jsx)(li, { canManageWorkspace: m2, onClose: r10 }) : "purchase_complete" === eP2 ? (0, a.jsx)(oB, { isVerifying: !j2, product: ef2, onClick: r10, ...oG(ef2, P2, eE2) }) : "checkout" === eP2 && eS2 ? (0, a.jsxs)(nS.f, { p: 0, position: "relative", children: [(0, a.jsx)(iA.f, { variant: "ghost", size: "sm", leftIcon: (0, a.jsx)(nU.f, { icon: nz.GZ }), onClick: eH2, position: "absolute", top: 3, insetStart: 3, children: (0, a.jsx)(sX.O, { id: "0IGu7Q" }) }), (0, a.jsx)(nK.f, { w: "100%", px: { base: 4, lg: 8 }, py: 8, minH: "80vh", children: (0, a.jsx)(oQ, { mount: ek2.mount }) })] }) : (0, a.jsx)(nS.f, { p: 0, position: "relative", children: (0, a.jsxs)(aT.f, { spacing: 3, alignItems: "center", children: [(0, a.jsx)(n$.f, { spacing: 2, px: 8, pt: "60px", pb: 4, children: U2 ? (0, a.jsx)(o3, { trigger: U2, creditWarningLevel: e10, cardCount: o10, docFormat: l10 }) : (0, a.jsxs)(a.Fragment, { children: [aB(e10) && (0, a.jsx)(ik.f, { color: "red.600", fontSize: { base: "lg", lg: "xl" }, fontWeight: "600", textAlign: "center", children: "out" === e10 ? (0, a.jsx)(sX.O, { id: "zcb_qN" }) : (0, a.jsx)(sX.O, { id: "72xmIi" }) }), (0, a.jsx)(ag.f, { size: "lg", textAlign: "center", children: "out" === e10 ? (0, a.jsx)(sX.O, { id: "kozAMy" }) : (0, a.jsx)(sX.O, { id: "VKo8BT" }) })] }) }), (0, a.jsxs)(aT.f, { w: "100%", spacing: 0, justifyContent: "center", alignItems: "center", position: "relative", children: [Y2 && (0, a.jsx)(o9.f, { targetAudience: er2, setTargetAudience: (e11) => {
      es2(e11), p2?.track(x.o.GAMMA_PRO_TARGET_AUDIENCE_CLICK, { targetAudience: e11, currency: (0, ol.y)(g2) });
    } }), (0, a.jsxs)(aT.f, { zIndex: 2, direction: "column", mt: "-2px", w: "100%", bg: "linear-gradient(to bottom,rgb(255, 255, 255, 1), rgb(255,255,255, 0))", alignItems: "center", px: "ultraFolded" === ex2 ? { base: 0, md: 8, lg: 12 } : { base: 0, lg: 6 }, pt: 7 * !eu2, pb: 3, spacing: 0, borderRadius: "md", children: [e_2 && (0, a.jsx)(nK.f, { pt: 7 * !!eu2, children: (0, a.jsx)(la, {}) }), eu2 && (0, a.jsx)(nK.f, { my: 7, w: "full", children: (0, a.jsx)(oZ.f, { showSale: true, formattedMaxAnnualDiscountPercentage: eL2, selectedBillingCycleKey: en2, setSelectedBillingCycleKey: (e11) => {
      ei2(e11), p2?.track(x.o.GAMMA_PRO_BILLING_CYCLE_CLICK, { ...(0, ol.s)(g2, en2, em2), billingCycle: e11, upsellModalPricingLayout: u2 });
    } }) }), (0, a.jsx)(o7.U, { productKeyToScrollTo: B2, wrapCards: !Y2, fillRow: Y2, pairCardsOnWrap: "ultraFolded" === u2, topBannerSpace: eM2 ? q2 ? `${q2}px` : 9 : void 0, children: Z2 ? [..."ultraFolded" === u2 ? [eq2(["plus"])] : [], eq2(Z2, "groupedIndividual" === u2 ? { title: (0, a.jsx)(sX.O, { id: "4iZoEY" }), tagline: (0, a.jsx)(sX.O, { id: "z1TXBv" }) } : void 0), ...Q2.map((e11) => eq2([e11]))] : em2.map((e11) => eq2([e11], { isHighlighted: B2 === e11 })) })] }), "team" === j2 && (0, a.jsx)(lo, {}), (0, a.jsx)(o2.f, { flags: A2 })] })] }) })] })] });
  }, ls = () => (0, a.jsxs)(aT.f, { w: "100%", spacing: 4, minW: "300px", maxW: "300px", _notFirst: { display: { base: "none", md: "flex" } }, children: [(0, a.jsx)(a1.f, { height: "200px" }), (0, a.jsx)(a1.f, { height: "20px" }), (0, a.jsx)(a1.f, { height: "20px" }), (0, a.jsx)(a1.f, { height: "20px" }), (0, a.jsx)(a1.f, { height: "20px" }), (0, a.jsx)(a1.f, { height: "20px" }), (0, a.jsx)(a1.f, { height: "20px" })] }), ln = () => (0, a.jsx)(nS.f, { minH: "80vh", children: (0, a.jsxs)(aT.f, { spacing: 12, children: [(0, a.jsxs)(aT.f, { w: "100%", px: 10, pt: 10, spacing: 4, alignItems: "center", justifyContent: "center", children: [(0, a.jsx)(a1.f, { height: "60px", w: "50%" }), (0, a.jsx)(a1.f, { height: "30px", w: "80%" })] }), (0, a.jsxs)(nw.f, { w: "100%", justifyContent: "center", gap: 4, px: 12, flexWrap: "wrap", children: [(0, a.jsx)(ls, {}), (0, a.jsx)(ls, {}), (0, a.jsx)(ls, {})] })] }) }), li = ({ canManageWorkspace: e10, onClose: t10 }) => (0, a.jsx)(nS.f, { p: 0, children: (0, a.jsxs)(n$.f, { spacing: 6, px: 8, py: 12, textAlign: "center", children: [(0, a.jsx)(ag.f, { size: "lg", children: (0, a.jsx)(sX.O, { id: "j79elO", values: { GAMMA_PROPER_NOUN: iR.Wk } }) }), (0, a.jsx)(ik.f, { fontSize: "lg", children: e10 ? (0, a.jsx)(sX.O, { id: "iAw6Ta" }) : (0, a.jsx)(sX.O, { id: "0VRZ44" }) }), (0, a.jsx)(iA.f, { onClick: t10, children: (0, a.jsx)(sX.O, { id: "dqe7VV" }) })] }) }), la = () => (0, a.jsxs)(iZ.f, { status: "warning", children: [(0, a.jsx)(i0.f, {}), (0, a.jsxs)(aT.f, { spacing: "0", children: [(0, a.jsx)(i1.f, { fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "4Y1tbj" }) }), (0, a.jsx)(i$.f, { fontSize: "xs", children: (0, a.jsx)(sX.O, { id: "B18q9c" }) })] })] }), lo = () => (0, a.jsxs)(nR.f, { placement: "top", trigger: "click", children: [(0, a.jsx)(nD.f, { children: (0, a.jsx)(iA.f, { variant: "link", size: "sm", colorScheme: "blue", children: (0, a.jsx)(sX.O, { id: "vDNBuH", values: { TEAM_PROPER_NOUN: iR.b4 } }) }) }), (0, a.jsxs)(oJ.f, { children: [(0, a.jsx)(oq.f, {}), (0, a.jsx)(oX.f, {}), (0, a.jsx)(oV.f, { children: (0, a.jsx)(n$.f, { spacing: 3, align: "start", pe: 4, children: (0, a.jsx)(ik.f, { fontSize: "sm", children: (0, a.jsx)(sX.O, { id: "SMY2bs", values: { TEAM_PROPER_NOUN: iR.b4 } }) }) }) })] })] }), ll = "max_mode_modal", lc = "deepocean.950", ld = ({ isOpen: e10, onClose: t10, layout: r10, targetFeature: s10, upsellLocation: n10, creditWarningLevel: i10 }) => {
    let { i18n: o10 } = (0, sX.z)(), l10 = (0, oS.f)({ direction: "forward", leftIconOverride: aj.GZ, rightIconOverride: aj.z1 }), d2 = (0, iz.f)(), u2 = (0, aN.f)(), h2 = u2?.id, { product: p2, subscription: g2, refetchSubscription: m2 } = (0, as.l)(), { refetch: v2 } = (0, L.G)(), { productPrices: j2 } = (0, av.f)({ workspaceId: h2 }), b2 = (0, aP.S)("plan-credits"), y2 = (0, aP.S)("billingCycleMonthly"), w2 = (0, oH.I)(), { isOpen: O2, onOpen: k2, onClose: E2 } = (0, nM.f)({ id: "max-mode-modal-all-plans" }), S2 = "plus" === p2, { frequency: C2 } = (0, M._)(g2), P2 = C2 === iE.nJ.Year ? "yearly" : "monthly", [A2, I2] = (0, c.useState)(y2 ? "monthly" : "yearly"), R2 = S2 ? P2 : A2, { openStripeCheckout: D2, isPurchaseComplete: T2, isFirstSubscription: N2 } = ox({ workspaceId: h2, onSuccess: () => {
      v2?.(), m2?.();
    } }), z2 = j2?.pro, U2 = (0, M.d)(z2?.monthly), _2 = (0, M.d)(z2?.yearly), F2 = (0, M.Y)(z2?.yearly), W2 = U2.discountedPrice || U2.price, B2 = _2.discountedPrice || _2.price, G2 = F2.discountedPrice || F2.price, H2 = lu(z2), q2 = H2 ? o10.number(H2, { style: "percent" }) : void 0, V2 = !W2 || !B2, X2 = (u2?.memberCount ?? 1) > 1, J2 = b2.pro.enabled ? o10.number(b2.pro.monthlyCredits) : void 0, Y2 = b2.plus.enabled ? o10.number(b2.plus.monthlyCredits) : void 0, K2 = (0, c.useRef)(false);
    (0, c.useEffect)(() => {
      !K2.current && e10 && j2 && (K2.current = true, s6.f?.track(x.o.GAMMA_PRO_UPSELL_PRODUCTS_VIEWED, { ...(0, an.f)(u2, g2), ...(0, ol.C)(j2), currentProduct: p2, targetFeature: s10, highlightedProduct: "pro", visibleProducts: ["pro"], modal_source: ll, maxModeModalLayout: r10, billingCycleShown: R2, upsellLocation: n10 }));
    }, [e10, j2, u2, g2, p2, s10, r10, R2, n10]), (0, c.useEffect)(() => {
      let e11;
      if (p2 || !T2) return;
      let t11 = Date.now(), r11 = () => {
        v2?.(), m2?.();
        let s11 = Date.now() - t11;
        s11 >= 12e4 || (e11 = setTimeout(r11, s11 < 1e4 ? 1e3 : 5e3));
      };
      return r11(), () => clearTimeout(e11);
    }, [T2, p2, v2, m2]);
    let Q2 = (0, c.useCallback)(() => {
      s6.f?.track(x.o.UPGRADE_TARGET_POPUP_DISMISS, { modal_source: ll, maxModeModalLayout: r10 }), t10();
    }, [r10, t10]), Z2 = S2 ? null : (0, a.jsxs)(n$.f, { spacing: 2, children: [(0, a.jsx)(lf, { cycle: A2, onChange: (e11) => {
      e11 !== A2 && (s6.f?.track(x.o.GAMMA_PRO_BILLING_CYCLE_CLICK, { modal_source: ll, selectedBillingCycleKey: e11 }), I2(e11));
    }, savings: q2 }), (0, a.jsx)(a1.f, { isLoaded: !V2, rounded: "md", minW: "12rem", children: (0, a.jsxs)(nO.f, { spacing: 1, align: "baseline", justify: "center", children: [(0, a.jsx)(ik.f, { fontSize: "md", fontWeight: "700", lineHeight: "1", children: "yearly" === R2 ? B2 : W2 }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "whiteAlpha.800", dir: "auto", children: X2 ? "yearly" === R2 ? (0, a.jsx)(sX.O, { id: "MuVfyT", values: { yearlyTotalPrice: G2 } }) : (0, a.jsx)(sX.O, { id: "4uUHAm" }) : "yearly" === R2 ? (0, a.jsx)(sX.O, { id: "uBgZIP", values: { yearlyTotalPrice: G2 } }) : (0, a.jsx)(sX.O, { id: "dnQZO6" }) })] }) })] }), $2 = (0, a.jsxs)(n$.f, { spacing: 3, align: "stretch", pt: 4, children: [(0, a.jsx)(iA.f, { variant: "plain", size: "md", w: "full", onClick: () => {
      let e11 = z2?.[R2], s11 = "monthly" === R2 ? iE.nJ.Month : iE.nJ.Year;
      if (s6.f?.track(x.o.UPGRADE_TARGET_POPUP_CLICK, { modal_source: ll, maxModeModalLayout: r10, currentProduct: p2, selectedBillingCycleKey: R2, upsellLocation: n10 }), !e11?.price || !h2) {
        f.y("Max mode modal: Pro price or workspace missing", { extra: { workspaceId: h2, billingCycle: R2, priceId: e11?.id } }), d2({ title: (0, a.jsx)(sX.O, { id: "avax2a" }), description: (0, a.jsx)(sX.O, { id: "HiyjQW" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
        return;
      }
      if (S2) {
        w2?.showSubscriptionUpgradeModal?.({ newPlan: "pro", newFrequency: s11, source: ll }), t10();
        return;
      }
      D2({ productPriceId: e11.id, productPrice: e11.price, productKey: "pro", currency: e11.currency, frequencyUnit: s11, memberCount: u2?.memberCount, source: ll, upsellLocation: n10 });
    }, isDisabled: V2, children: (0, a.jsx)(sX.O, { id: "wOTOI0", values: { PRO_PROPER_NOUN: iR.l } }) }), (0, a.jsxs)(nO.f, { justify: "center", spacing: 3, fontSize: "xs", children: [(0, a.jsx)(iA.f, { variant: "link", size: "xs", color: "whiteAlpha.800", fontWeight: "500", iconSpacing: 1, rightIcon: (0, a.jsx)(nU.f, { icon: l10, fontSize: "8px" }), onClick: () => {
      s6.f?.track(x.o.MONETIZATION_VIEW_ALL_PLANS_CLICKED, { modal_source: ll, maxModeModalLayout: r10 }), k2();
    }, children: (0, a.jsx)(sX.O, { id: "2lvUY_" }) }), (0, a.jsx)(ik.f, { color: "whiteAlpha.400", "aria-hidden": true, children: "\xB7" }), (0, a.jsx)(iA.f, { variant: "link", size: "xs", color: "whiteAlpha.600", fontWeight: "500", onClick: Q2, children: (0, a.jsx)(sX.O, { id: "Fx6wYA" }) })] })] }), ee2 = oL({ product: T2 && p2 ? p2 : null });
    return T2 ? (0, a.jsxs)(nE.n, { isOpen: e10, onClose: t10, size: "lg", children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { rounded: "xl", overflow: "hidden", children: [(0, a.jsx)(nC.f, { color: ee2 ? "white" : void 0 }), (0, a.jsx)(nS.f, { p: 0, m: 0, children: (0, a.jsx)(oB, { isVerifying: !p2, product: p2, onClick: t10, ...oG(p2, b2, N2) }) })] })] }) : (0, a.jsxs)(nE.n, { isOpen: e10, onClose: Q2, isCentered: true, children: [(0, a.jsx)(nI.f, { bg: "blackAlpha.600", backdropFilter: "blur(2px)" }), (0, a.jsxs)(nP.f, { bg: lc, color: "white", rounded: "2xl", overflow: "hidden", overflowY: "auto", maxW: "compare" === r10 ? "440px" : "400px", maxH: "calc(100dvh - 32px)", "data-testid": "max-mode-modal", children: [(0, a.jsx)(nC.f, { color: "white", zIndex: 1, top: 3, insetEnd: 3 }), (0, a.jsx)(lh, {}), (0, a.jsxs)(n$.f, { align: "stretch", spacing: "compare" === r10 ? 4 : 5, px: "compare" === r10 ? 5 : 6, pb: 5, mt: -3, position: "relative", children: [(0, a.jsxs)(n$.f, { spacing: 2, textAlign: "center", children: [(0, a.jsx)(ag.f, { size: "lg", color: "white", lineHeight: "1.15", fontWeight: "600", textAlign: "center", children: (0, a.jsx)(sX.O, { id: "RicwNH", values: { GAMMA_PRO_PROPER_NOUN: iR.F7 }, components: { 0: (0, a.jsx)("br", {}) } }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "whiteAlpha.800", children: (0, a.jsx)(sX.O, { id: "9enHLY" }) })] }), "compare" === r10 ? (0, a.jsx)(lj, { currentPlanTitle: S2 ? (0, a.jsx)(sX.O, { id: "Exjmuu", values: { PLUS_PROPER_NOUN: iR.cb } }) : (0, a.jsx)(sX.O, { id: "1Ho3eu", values: { FREE_PROPER_NOUN: iR.$b } }), currentPlanCredits: S2 && Y2 ? (0, a.jsx)(sX.O, { id: "yrbeiz", values: { plusCredits: Y2 } }) : void 0, proCredits: J2 }) : (0, a.jsx)(lg, { proCredits: J2 }), Z2 ? (0, a.jsx)(nK.f, { pt: 5 * ("compare" !== r10), children: Z2 }) : null, $2] }), O2 && (0, a.jsx)(lt, { creditWarningLevel: i10, isUpsellModalOpen: O2, closeUpsellModal: E2, targetFeature: s10, targetProduct: "pro", upsellLocation: n10 })] })] });
  }, lu = (e10) => {
    let t10 = e10?.monthly?.price, r10 = e10?.yearly?.price;
    if (!t10 || !r10) return;
    let s10 = 1 - r10 / (12 * t10);
    return s10 > 0 ? Math.round(100 * s10) / 100 : void 0;
  }, lh = () => (0, a.jsx)(nK.f, { position: "relative", h: "200px", flexShrink: 0, bgImage: "url(/images/monetization/max-mode-rocket.jpg)", bgSize: "cover", bgPosition: "center 45%", bgRepeat: "no-repeat", bgColor: lc, children: (0, a.jsx)(nK.f, { position: "absolute", inset: 0, bgGradient: `linear(to-b, transparent 45%, ${lc} 100%)` }) }), lp = ({ isActive: e10, onClick: t10, children: r10 }) => (0, a.jsx)(nO.f, { as: "button", type: "button", "aria-pressed": e10, spacing: 1.5, px: 2.5, py: 1, fontSize: "xs", fontWeight: "600", lineHeight: "16px", rounded: "full", bg: e10 ? "whiteAlpha.300" : "transparent", color: e10 ? "white" : "whiteAlpha.600", _hover: { color: "white" }, onClick: t10, transition: "background 0.16s, color 0.16s", whiteSpace: "nowrap", children: r10 }), lf = ({ cycle: e10, onChange: t10, savings: r10 }) => (0, a.jsxs)(nO.f, { spacing: 0, p: "3px", rounded: "full", bg: "whiteAlpha.50", border: "1px solid", borderColor: "whiteAlpha.300", boxShadow: "0 2px 2px var(--chakra-colors-blackAlpha-200)", flexShrink: 0, children: [(0, a.jsx)(lp, { isActive: "monthly" === e10, onClick: () => t10("monthly"), children: (0, a.jsx)(ik.f, { as: "span", children: (0, a.jsx)(sX.O, { id: "0i3c4y" }) }) }), (0, a.jsxs)(lp, { isActive: "yearly" === e10, onClick: () => t10("yearly"), children: [(0, a.jsx)(ik.f, { as: "span", children: (0, a.jsx)(sX.O, { id: "SFscwG" }) }), r10 ? (0, a.jsx)(ik.f, { as: "span", color: "#5cf08f", fontSize: "xxs", children: (0, a.jsx)(sX.O, { id: "-0R3Uq", values: { savings: r10 } }) }) : null] })] }), lg = ({ proCredits: e10 }) => {
    let t10 = [{ icon: aj.U2, label: (0, a.jsx)(sX.O, { id: "6nQlEA" }) }, { icon: aj.t$, label: (0, a.jsx)(sX.O, { id: "BGzJkw" }) }, ...e10 ? [{ icon: aj.A_, label: (0, a.jsx)(sX.O, { id: "Mv7zHl", values: { proCredits: e10 } }) }] : []];
    return (0, a.jsx)(nO.f, { justify: "space-between", align: "flex-start", children: t10.map((e11, t11) => (0, a.jsxs)(n$.f, { spacing: 1.5, flex: 1, textAlign: "center", children: [(0, a.jsx)(nw.f, { w: "28px", h: "28px", rounded: "full", border: "1px solid", borderColor: "whiteAlpha.400", align: "center", justify: "center", children: (0, a.jsx)(nU.f, { icon: e11.icon, fontSize: "11px" }) }), (0, a.jsx)(ik.f, { fontSize: "xs", color: "whiteAlpha.900", lineHeight: "1.3", children: e11.label })] }, t11)) });
  }, lm = ({ level: e10, color: t10 }) => {
    let r10 = 2 === e10 ? [1, 2, 2] : [1, 2, 3];
    return (0, a.jsx)(nK.f, { as: "svg", color: t10, w: "14px", h: "14px", viewBox: "0 0 3 3", flexShrink: 0, "aria-hidden": true, children: [0, 1, 2].flatMap((e11) => [0, 1, 2].map((t11) => (0, a.jsx)("circle", { cx: e11 + 0.5, cy: t11 + 0.5, r: 0.34, fill: "currentColor", opacity: t11 >= 3 - r10[e11] ? 1 : 0.22 }, `${e11}-${t11}`))) });
  }, lv = ({ children: e10 }) => (0, a.jsxs)(nO.f, { spacing: 1.5, children: [(0, a.jsx)(nK.f, { as: "span", color: "evergreen.400", display: "inline-flex", children: (0, a.jsx)(nU.f, { icon: aj.Ld, fontSize: "10px" }) }), (0, a.jsx)(ik.f, { as: "span", children: e10 })] }), lx = ({ title: e10, rows: t10, isHighlighted: r10 }) => (0, a.jsx)(nK.f, { flex: 1, rounded: "xl", borderStyle: "solid", borderWidth: r10 ? "2px" : "1px", borderColor: r10 ? "blue.500" : "whiteAlpha.200", bg: r10 ? "deepocean.900" : "whiteAlpha.100", boxShadow: r10 ? "lg" : "none", children: (0, a.jsxs)(n$.f, { align: "stretch", spacing: 2.5, p: 2.5, h: "100%", children: [(0, a.jsx)(ik.f, { fontWeight: "700", fontSize: "sm", children: e10 }), (0, a.jsx)(n$.f, { align: "stretch", spacing: 2, children: t10.map((e11, t11) => (0, a.jsx)(nK.f, { fontSize: "xxs", whiteSpace: "nowrap", color: e11.isMuted ? "whiteAlpha.600" : "whiteAlpha.900", children: e11.node }, t11)) })] }) }), lj = ({ currentPlanTitle: e10, currentPlanCredits: t10, proCredits: r10 }) => {
    let s10 = (0, oS.f)({ direction: "forward" });
    return (0, a.jsxs)(nO.f, { align: "stretch", spacing: 1.5, mt: 4, children: [(0, a.jsx)(lx, { title: e10, rows: [{ node: (0, a.jsxs)(nO.f, { spacing: 1.5, children: [(0, a.jsx)(lm, { level: 2, color: "aurora.500" }), (0, a.jsx)(ik.f, { as: "span", children: (0, a.jsx)(sX.O, { id: "idRqVO" }) })] }) }, { node: (0, a.jsx)(sX.O, { id: "irAifi" }), isMuted: true }, { node: (0, a.jsx)(sX.O, { id: "U-Nc4C" }), isMuted: true }, ...t10 ? [{ node: t10, isMuted: true }] : []] }), (0, a.jsx)(nw.f, { align: "center", color: "whiteAlpha.500", fontSize: "10px", children: (0, a.jsx)(nU.f, { icon: s10 }) }), (0, a.jsx)(lx, { title: iR.F7, isHighlighted: true, rows: [{ node: (0, a.jsxs)(nO.f, { spacing: 1.5, color: "white", fontWeight: "600", children: [(0, a.jsx)(lm, { level: 3, color: "bordeaux.400" }), (0, a.jsx)(ik.f, { as: "span", children: (0, a.jsx)(sX.O, { id: "Rr5Bgf" }) })] }) }, { node: (0, a.jsx)(lv, { children: (0, a.jsx)(sX.O, { id: "BGzJkw" }) }) }, { node: (0, a.jsx)(lv, { children: (0, a.jsx)(sX.O, { id: "6nQlEA" }) }) }, ...r10 ? [{ node: (0, a.jsx)(lv, { children: (0, a.jsx)(sX.O, { id: "Q1nAZt", values: { proCredits: r10 } }) }) }] : []] })] });
  }, lb = (e10) => {
    let { subscription: t10 } = (0, as.l)();
    return (0, a.jsx)(iM.f, { surface: "ScheduleDowngradeModal", blockedBehavior: "unexpected", isOpen: e10.isOpen, subscription: t10, children: (0, a.jsx)(ly, { ...e10 }) });
  }, ly = ({ isOpen: e10, onClose: t10, args: r10, onScheduled: s10 }) => {
    let { subscription: n10, product: i10, refetchSubscription: o10 } = (0, as.l)(), l10 = (0, aP.S)("pendingSubscriptionUpgrades"), d2 = (0, aN.f)(), u2 = (0, iz.f)(), h2 = (0, iN.T)(), [p2] = (0, iy.Qo)(), [g2, m2] = (0, c.useState)("confirm"), { blockSubscriptionUpdates: v2 } = (0, iG.U)(), j2 = r10 ? aM.H[r10.targetProductKey].name : null, b2 = i10 ? aM.H[i10].name : null, y2 = n10 ? (0, an.S)(n10) : null, w2 = n10?.nextBillingTime ? new Date(n10.nextBillingTime) : null, O2 = y2?.effectiveDate ?? w2, k2 = O2 ? (0, iD.C)(O2, "PPP") : null, E2 = !!r10 && i10 === r10.targetProductKey, S2 = (({ sourcePlan: e11, targetPlan: t11 }) => {
      let r11 = (0, aP.S)("plan-credits"), s11 = r11?.[e11]?.monthlyCredits, n11 = r11?.[t11]?.monthlyCredits, i11 = s11 && n11 ? sV.X._({ id: "RHgbDy", values: { 0: sV.X.number(s11), 1: sV.X.number(n11) } }) : null;
      switch (`${e11}->${t11}`) {
        case "pro->plus":
          return [...i11 ? [i11] : [], sV.X._({ id: "evKaxJ" })];
        case "ultra->pro":
        case "ultra->plus":
          return [...i11 ? [i11] : [], sV.X._({ id: "Tl1Vm3" })];
        case "business->team":
          return [sV.X._({ id: "5aIdHt" }), sV.X._({ id: "Tl1Vm3" }), sV.X._({ id: "NcaheJ" })];
        default:
          return [];
      }
    })({ sourcePlan: i10 ?? "pro", targetPlan: r10?.targetProductKey ?? "plus" }), C2 = E2 ? [] : S2, P2 = (0, c.useCallback)(() => {
      "scheduling" !== g2 && t10();
    }, [g2, t10]), A2 = (0, c.useCallback)(async () => {
      if (n10?.id && r10 && i10) {
        m2("scheduling");
        try {
          await p2({ variables: { id: n10.id, productPriceId: r10.productPriceId, ...r10.newSeatCount ? { newSeatCount: r10.newSeatCount } : {} }, ...l10 ? { context: aG.i } : {} }), s10(), h2?.track(x.o.DOWNGRADE_SCHEDULED, { ...(0, an.f)(d2, n10), previous_plan: (0, M.h)(i10, n10.products?.[0]?.productPrice?.frequencyUnit), new_plan: (0, M.h)(r10.targetProductKey, r10.newFrequency), source: r10.source }), m2("success"), await o10?.()?.catch((e11) => {
            f.y(e11);
          });
        } catch (t11) {
          f.y(t11), h2?.track(x.o.DOWNGRADE_SCHEDULE_ERROR, { ...(0, an.f)(d2, n10), error_message: t11?.message, new_plan: (0, M.h)(r10.targetProductKey, r10.newFrequency), source: r10.source });
          let e11 = (0, a5.O)({ error: t11 });
          u2({ title: (0, a.jsx)(a5.j, { errorCode: e11 }), status: "error", duration: null, isClosable: true }), m2("confirm");
        }
      }
    }, [r10, i10, n10, p2, o10, h2, d2, u2, l10, s10]);
    return n10 && r10 && j2 && b2 ? (0, a.jsxs)(nE.n, { isOpen: e10, onClose: P2, isCentered: true, size: "lg", trapFocus: false, children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { p: 1, pb: 4, children: ["confirm" === g2 && (0, a.jsxs)(a.Fragment, { children: [(0, a.jsx)(nA.f, { fontSize: "2xl", fontWeight: "bold", children: E2 ? (0, a.jsx)(sX.O, { id: "ej8XVo" }) : (0, a.jsx)(sX.O, { id: "kZkFSm" }) }), (0, a.jsx)(nC.f, {}), (0, a.jsx)(nS.f, { children: (0, a.jsxs)(aT.f, { spacing: 4, children: [(0, a.jsxs)(nO.f, { alignSelf: "flex-start", bg: "sky.100", color: "deepocean.700", borderRadius: "full", px: 3, py: 1, spacing: 2, fontSize: "sm", fontWeight: "medium", children: [(0, a.jsx)(nU.f, { icon: aj.ub }), (0, a.jsx)(ik.f, { children: E2 ? k2 ? (0, a.jsx)(sX.O, { id: "Y541fZ", values: { formattedEffectiveDate: k2 } }) : (0, a.jsx)(sX.O, { id: "oHSp42" }) : k2 ? (0, a.jsx)(sX.O, { id: "YiPSYv", values: { formattedEffectiveDate: k2 } }) : (0, a.jsx)(sX.O, { id: "x9fLBG" }) })] }), (0, a.jsx)(ik.f, { children: E2 ? (0, a.jsx)(sX.O, { id: "5my7fV", values: { currentPlanName: b2 }, components: { 0: (0, a.jsx)("strong", {}) } }) : (0, a.jsx)(sX.O, { id: "vfhW_a", values: { currentPlanName: b2 }, components: { 0: (0, a.jsx)("strong", {}) } }) }), v2 && (0, a.jsx)(iB.f, { updateYourBillingInformationReason: (0, a.jsx)(sX.O, { id: "JznsCl" }) }), n10?.lastUpdateAttempt && (0, a.jsx)(a5.e, { lastUpdateAttempt: n10.lastUpdateAttempt, didUserJustTriggerUpdate: false, updateType: (0, aG.e)(n10.lastUpdateAttempt) }), C2.length > 0 && (0, a.jsx)(nK.f, { bg: "orange.100", borderRadius: "md", p: 4, children: (0, a.jsxs)(aT.f, { spacing: 3, color: "orange.600", mt: 0.5, mb: 0.5, children: [(0, a.jsx)(nO.f, { spacing: 2, fontWeight: "900", children: (0, a.jsx)(ik.f, { fontWeight: "bold", fontSize: "lg", children: (0, a.jsx)(sX.O, { id: "-X54GZ" }) }) }), (0, a.jsx)(aT.f, { spacing: 2, ps: 1, children: C2.map((e11, t11) => (0, a.jsx)(lw, { title: e11 }, t11)) })] }) })] }) }), (0, a.jsx)(iI.f, { children: (0, a.jsxs)(aT.f, { w: "100%", spacing: 2, children: [(0, a.jsx)(iA.f, { variant: "solid", colorScheme: "orange", w: "100%", onClick: A2, isDisabled: v2 || (0, aG.O)(n10), bg: "orange.600", _hover: { bg: "orange.700" }, size: "sm", p: 4, children: E2 ? (0, a.jsx)(sX.O, { id: "w5pvjX" }) : (0, a.jsx)(sX.O, { id: "-cXBy-", values: { targetPlanName: j2 } }) }), (0, a.jsx)(iA.f, { size: "sm", p: 4, variant: "outline", borderColor: "gray.200", color: "blue.950", w: "100%", onClick: t10, children: E2 ? (0, a.jsx)(sX.O, { id: "R8YV_O" }) : (0, a.jsx)(sX.O, { id: "KhQrK1", values: { currentPlanName: b2 } }) })] }) })] }), "scheduling" === g2 && (0, a.jsx)(nS.f, { py: 12, children: (0, a.jsxs)(aT.f, { spacing: 5, align: "center", textAlign: "center", children: [(0, a.jsx)(iU.f, { size: "xl", thickness: "3px", color: "deepocean.500" }), (0, a.jsxs)(aT.f, { spacing: 1, children: [(0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "qtThIh" }) }), (0, a.jsx)(ik.f, { color: "gray.600", children: (0, a.jsx)(sX.O, { id: "G-Gie_" }) })] })] }) }), "success" === g2 && (0, a.jsx)(nS.f, { pt: 6, pb: 4, children: (0, a.jsxs)(aT.f, { spacing: 5, align: "center", textAlign: "center", children: [(0, a.jsx)(nw.f, { w: 16, h: 16, borderRadius: "full", bg: "green.100", color: "green.600", align: "center", justify: "center", fontSize: "2xl", children: (0, a.jsx)(nU.f, { icon: nz.Le }) }), (0, a.jsxs)(aT.f, { spacing: 2, children: [(0, a.jsx)(ag.f, { size: "md", children: (0, a.jsx)(sX.O, { id: "ThaNT2" }) }), (0, a.jsx)(ik.f, { color: "gray.600", children: E2 ? k2 ? (0, a.jsx)(sX.O, { id: "eqKwp6", values: { currentPlanName: b2, formattedEffectiveDate: k2 } }) : (0, a.jsx)(sX.O, { id: "wLUA5f", values: { currentPlanName: b2 } }) : k2 ? (0, a.jsx)(sX.O, { id: "e66Yrv", values: { targetPlanName: j2, formattedEffectiveDate: k2 } }) : (0, a.jsx)(sX.O, { id: "ReM4B9", values: { targetPlanName: j2 } }) })] }), (0, a.jsx)(iA.f, { variant: "solid", w: "100%", onClick: t10, children: (0, a.jsx)(sX.O, { id: "76gPWk" }) })] }) })] })] }) : null;
  }, lw = ({ title: e10 }) => (0, a.jsxs)(nO.f, { align: "center", spacing: 3, children: [(0, a.jsx)(nU.f, { icon: nz.gP, size: "lg" }), (0, a.jsx)(ik.f, { fontWeight: "bold", fontSize: "sm", children: e10 })] });
  var lO = e.i(53158), lk = e.i(457947);
  let lE = { plus: { mp4Src: "https://static.gamma.app/videos/TargetedUpgradeModal/jelly-fish-d7ac97b2-h264.mp4", webmSrc: "https://static.gamma.app/videos/TargetedUpgradeModal/jelly-fish-7dffb468-vp9.webm", poster: "https://static.gamma.app/videos/TargetedUpgradeModal/jelly-fish-poster-7d302eea.jpg" }, pro: { mp4Src: "https://static.gamma.app/videos/TargetedUpgradeModal/sparkle-b6639331-h264.mp4", webmSrc: "https://static.gamma.app/videos/TargetedUpgradeModal/sparkle-c9d4ca1b-vp9.webm", poster: "https://static.gamma.app/videos/TargetedUpgradeModal/sparkle-779eb79d-poster.jpg" } }, lS = { DEFAULT: (0, a.jsx)(sX.O, { id: "r7HTdu", values: { GAMMA_PROPER_NOUN: iR.Wk } }), UPGRADE_FOR_MORE_AI: (0, a.jsx)(sX.O, { id: "4Cfb5w" }), MAX_CARDS: (0, a.jsx)(sX.O, { id: "V_7drR" }), REMOVE_GAMMA_BRANDING: (0, a.jsx)(sX.O, { id: "KwYpNe", values: { GAMMA_PROPER_NOUN: iR.Wk } }), AI_IMAGE_MODELS: (0, a.jsx)(sX.O, { id: "mFPSml" }), AGENT: (0, a.jsx)(sX.O, { id: "-C1ZkQ", values: { AGENT_PROPER_NOUN: iR.Hq } }) }, lC = ({ targetFeature: e10, currentProduct: t10 }) => {
    if (null !== t10 || null == e10) return null;
    let r10 = (0, M.A)(e10);
    if ("plus" !== r10 && "pro" !== r10) return null;
    let s10 = _.h.get("targetedUpgradeModal2");
    return "tumWithPlusForCredits" === s10 ? "unlimited_credits" === e10 ? "plus" : r10 : "tumWithProForCredits" === s10 ? "unlimited_credits" === e10 ? "pro" : r10 : null;
  }, lP = (e10) => {
    let { subscription: t10 } = (0, as.l)();
    return (0, a.jsx)(iM.f, { surface: "TargetedUpgradeModal", blockedBehavior: "unexpected", isOpen: e10.isOpen, subscription: t10, fallback: e10.isOpen ? (0, a.jsx)(iT, { reason: "upgrade", billingProvider: t10?.billingProvider, onClose: e10.onClose }) : null, children: (0, a.jsx)(lA, { ...e10 }) });
  }, lA = ({ isOpen: e10, onClose: t10, targetFeature: r10, upsellLocation: s10, creditWarningLevel: n10 }) => {
    let { isOpen: i10, onClose: o10, onOpen: l10 } = (0, nM.f)({ id: "upsell-modal" }), d2 = (0, nQ.Z)({ base: false, md: true }) && true, u2 = (0, lk.f)(), h2 = (0, aN.f)(), p2 = h2?.id, g2 = (0, iz.f)(), { product: m2, subscription: v2, refetchSubscription: j2 } = (0, as.l)(), { productPrices: b2 } = (0, av.f)({ workspaceId: p2 }), { refetch: y2 } = (0, L.G)(), { openStripeCheckout: w2, isPurchaseComplete: O2, isFirstSubscription: k2 } = ox({ workspaceId: p2, onSuccess: () => {
      y2?.(), j2?.();
    } }), E2 = lC({ targetFeature: r10, currentProduct: m2 }) ?? "plus", S2 = (0, oY.f)(e10 && !O2 && "plus" === E2, "targetedUpgradeModal"), C2 = (({ targetProduct: e11, targetFeature: t11, upsellLocation: r11, plusSlideLimitPaintedDoor: s11 = false }) => {
      var n11;
      let i11, o11, l11, c2 = lE[e11], d3 = (i11 = aM.H[e11].gammaName, { DEFAULT: (0, a.jsx)(sX.O, { id: "iMUJhz", values: { gammaProductName: i11, GAMMA_PROPER_NOUN: iR.Wk } }), MAX_CARDS: (0, a.jsx)(sX.O, { id: "fHKo9S", values: { gammaProductName: i11 } }), REMOVE_GAMMA_BRANDING: (0, a.jsx)(sX.O, { id: "jn56MH", values: { gammaProductName: i11 } }), AGENT: (0, a.jsx)(sX.O, { id: "ocsIiM", values: { gammaProductName: i11 } }) }), u3 = (n11 = true === s11, o11 = "plus" === e11 && n11 ? aM.O : (0, a4.e)(e11), l11 = sV.X.number(_.h.get("plan-credits")?.[e11]?.monthlyCredits ?? 1e3), { UNLIMITED_AI_CREATIONS: { title: (0, a.jsx)(sX.O, { id: "Wa7gl2" }), body: (0, a.jsx)(sX.O, { id: "Mke6Lz", values: { maxCards: o11 } }), icon: aj.zz }, REMOVE_GAMMA_BRANDING: { title: (0, a.jsx)(sX.O, { id: "3i1rvH", values: { GAMMA_PROPER_NOUN: iR.Wk } }), body: (0, a.jsx)(sX.O, { id: "Wzgh4f", values: { GAMMA_PROPER_NOUN: iR.Wk } }), icon: aj.A_ }, AGENT: { title: (0, a.jsx)(sX.O, { id: "n6pg1L", values: { AGENT_PROPER_NOUN: iR.Hq } }), body: (0, a.jsx)(sX.O, { id: "EJAdcT", values: { numMonthlyCredits: l11, AGENT_PROPER_NOUN: iR.Hq } }), icon: aj.SB } }), h3 = "plus" === e11 && "pending" === s11 ? [] : [u3.UNLIMITED_AI_CREATIONS], p3 = [...h3, u3.REMOVE_GAMMA_BRANDING, u3.AGENT];
      switch (t11) {
        case "ai_card_count_plus":
          return { video: c2, headline: lS.MAX_CARDS, body: d3.MAX_CARDS, features: p3 };
        case "ai_models_plus":
        case "ai_premium_models":
        case "ai_models_ultra":
          return { video: c2, headline: lS.AI_IMAGE_MODELS, body: d3.DEFAULT, features: p3 };
        case "agent_standard_models":
        case "agent_premium_models":
        case "deep_research":
          return { video: c2, headline: lS.AGENT, body: d3.AGENT, features: [u3.AGENT, ...h3, u3.REMOVE_GAMMA_BRANDING] };
        case "unlimited_credits":
          if (r11?.includes("buddy")) return { video: c2, headline: lS.AGENT, body: d3.AGENT, features: [u3.AGENT, ...h3, u3.REMOVE_GAMMA_BRANDING] };
          return { video: c2, headline: lS.UPGRADE_FOR_MORE_AI, body: d3.DEFAULT, features: p3 };
        case "hide_gamma_badge":
          return { video: c2, headline: lS.REMOVE_GAMMA_BRANDING, body: d3.REMOVE_GAMMA_BRANDING, features: [u3.REMOVE_GAMMA_BRANDING, ...h3, u3.AGENT] };
        default:
          return { video: c2, headline: lS.DEFAULT, body: d3.DEFAULT, features: p3 };
      }
    })({ targetProduct: E2, targetFeature: r10, upsellLocation: s10, plusSlideLimitPaintedDoor: S2 }), P2 = (0, aP.S)("plan-credits"), A2 = (0, aP.S)("billingCycleMonthly"), [I2, R2] = (0, c.useState)(A2 ? "monthly" : "yearly"), D2 = b2?.[E2], T2 = (0, M.d)(D2?.monthly), N2 = (0, M.d)(D2?.yearly), z2 = (0, M.Y)(D2?.yearly), U2 = z2?.discountedPrice ?? z2?.price, F2 = { monthly: T2?.discountedPrice || T2?.price, yearly: N2?.discountedPrice || N2?.price, unit: sV.X._({ id: "oRwjgs" }) }, W2 = !b2 || !T2?.price || !N2?.price, B2 = (0, M.v)(h2), G2 = (0, c.useRef)(false), H2 = (0, c.useCallback)(() => {
      s6.f?.track(x.o.UPGRADE_TARGET_POPUP_DISMISS, { modal_source: "targeted_upgrade_modal" }), t10();
    }, [t10]);
    (0, c.useEffect)(() => {
      if (G2.current || !e10 || !b2) return;
      G2.current = true;
      let t11 = [E2];
      s6.f?.track(x.o.GAMMA_PRO_UPSELL_PRODUCTS_VIEWED, { ...(0, an.f)(h2, v2), ...(0, ol.s)(b2, I2, t11), ...(0, ol.C)(b2), currentProduct: B2, targetFeature: r10, highlightedProduct: E2, modal_source: "targeted_upgrade_modal", upsellLocation: s10 });
    }, [h2, B2, e10, m2, b2, I2, v2, r10, E2, s10]), (0, c.useEffect)(() => {
      if (m2 || !O2) return;
      let e11 = setInterval(() => {
        y2?.(), j2?.();
      }, 1e3);
      return y2?.(), j2?.(), () => {
        clearInterval(e11);
      };
    }, [O2, m2, y2, j2]);
    let q2 = (0, c.useCallback)(() => {
      let e11 = "monthly" === I2 ? "monthly" : "yearly", t11 = D2?.[e11];
      if (t11 && t11.price && p2) w2({ productPriceId: t11.id, productPrice: t11.price, productKey: E2, currency: t11.currency, frequencyUnit: "monthly" === I2 ? iE.nJ.Month : iE.nJ.Year, memberCount: h2?.memberCount, source: "targeted_upgrade_modal", upsellLocation: s10 });
      else {
        let e12 = "Plus product pricing not available or workspace ID missing";
        console.error(e12), f.y(e12, { extra: { workspaceId: p2, selectedBillingCycleKey: I2, targetProductAvailable: !!D2, selectedProductPriceAvailable: !!t11, productPriceId: t11?.id, productPrice: t11?.price } }), g2({ title: (0, a.jsx)(sX.O, { id: "avax2a" }), description: (0, a.jsx)(sX.O, { id: "HiyjQW" }), status: "error", duration: 5e3, isClosable: true, position: "top" });
      }
    }, [I2, D2, E2, p2, w2, h2?.memberCount, g2, s10]), V2 = (0, c.useCallback)(() => {
      s6.f?.track(x.o.MONETIZATION_VIEW_ALL_PLANS_CLICKED, { modal_source: "targeted_upgrade_modal" }), l10();
    }, [l10]), X2 = aM.H[E2].name, J2 = oL({ product: O2 && m2 ? B2 : null });
    return (0, a.jsxs)(nE.n, { isOpen: e10, onClose: H2, size: d2 && !O2 ? "3xl" : "lg", children: [(0, a.jsx)(nI.f, {}), (0, a.jsxs)(nP.f, { rounded: "xl", overflow: "hidden", children: [(0, a.jsx)(nC.f, { color: J2 ? "white" : void 0 }), (0, a.jsx)(nS.f, { p: 0, m: 0, children: O2 ? (0, a.jsx)(oB, { isVerifying: !m2, product: B2, onClick: t10, ...oG(B2, P2, k2) }) : (0, a.jsxs)(nw.f, { flexDirection: { base: "column-reverse", md: "row" }, minH: "0", children: [d2 && (0, a.jsx)(nK.f, { position: "absolute", top: "0", insetStart: "0", bottom: "0", w: "45%", display: { base: "none", md: "block" }, overflow: "hidden", children: u2 ? (0, a.jsx)(nK.f, { bgImage: C2.video.poster ? `url(${C2.video.poster})` : void 0, bgSize: "cover", bgPos: "center", w: "100%", h: "101%" }) : (0, a.jsxs)(nK.f, { as: "video", autoPlay: true, muted: true, loop: true, playsInline: true, preload: "metadata", poster: C2.video.poster, w: "100%", h: "101%", objectFit: "cover", pointerEvents: "none", "aria-hidden": "true", children: [(0, a.jsx)("source", { src: C2.video.webmSrc, type: "video/webm; codecs=vp9" }), (0, a.jsx)("source", { src: C2.video.mp4Src, type: "video/mp4; codecs=avc1" })] }) }), (0, a.jsxs)(aT.f, { spacing: 6, px: 8, pt: { base: 8, md: 10 }, pb: { base: 12, md: 10 }, ms: { base: 0, md: d2 ? "45%" : 0 }, children: [(0, a.jsxs)(aT.f, { spacing: 4, children: [false !== C2.showBillingCycleSwitcher && (0, a.jsx)(nK.f, { alignSelf: "flex-start", children: (0, a.jsx)(oZ.f, { selectedBillingCycleKey: I2, setSelectedBillingCycleKey: (e11) => {
      s6.f?.track(x.o.GAMMA_PRO_BILLING_CYCLE_CLICK, { modal_source: "targeted_upgrade_modal", selectedBillingCycleKey: I2 }), R2(e11);
    }, compact: true }) }), (0, a.jsx)(ag.f, { size: C2.headlineSize ?? "xl", as: "h1", lineHeight: "1.1", letterSpacing: "tight", children: C2.headline }), W2 ? (0, a.jsxs)(aT.f, { direction: "row", align: "center", children: [(0, a.jsx)(a1.f, { height: "1.8rem", width: "4.5em" }), (0, a.jsx)(a1.f, { height: "16px", width: "5em" })] }) : (0, a.jsxs)(aT.f, { direction: "column", spacing: 1, children: [(0, a.jsxs)(aT.f, { direction: "row", align: "center", children: [(0, a.jsx)(ik.f, { fontSize: { base: "2rem", md: "1.8rem" }, fontFamily: "heading", fontWeight: "semibold", lineHeight: "1", color: "blue.950", children: "monthly" === I2 ? F2.monthly : F2.yearly }), (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", children: F2.unit })] }), "yearly" === I2 && (0, a.jsx)(ik.f, { fontSize: "sm", color: "gray.600", children: (0, a.jsx)(sX.O, { id: "-xSspr", values: { billedAnnuallyPriceDisplay: U2 } }) })] }), (0, a.jsx)(ik.f, { children: C2.body })] }), (0, a.jsx)(aT.f, { spacing: 4, children: C2.features.map((e11, t11) => (0, a.jsxs)(nO.f, { alignItems: "flex-start", spacing: 3, children: [(0, a.jsx)(lO.f, { color: "purple.600", flexShrink: 0, size: 6, children: (0, a.jsx)(nU.f, { icon: e11.icon, fixedWidth: true }) }), (0, a.jsxs)(n$.f, { spacing: 0, alignItems: "flex-start", children: [(0, a.jsx)(ik.f, { fontWeight: "semibold", children: e11.title }), (0, a.jsx)(ik.f, { fontSize: "sm", children: e11.body })] }, t11)] }, t11)) }), (0, a.jsxs)(aT.f, { spacing: 4, children: [(0, a.jsx)(iA.f, { variant: "solid", onClick: q2, children: (0, a.jsx)(sX.O, { id: "n2Z6tA", values: { productName: X2 } }) }), (0, a.jsx)(iA.f, { variant: "link", onClick: V2, size: "sm", children: (0, a.jsx)(sX.O, { id: "0bJULH" }) })] })] })] }) }), i10 && (0, a.jsx)(lt, { creditWarningLevel: n10, isUpsellModalOpen: i10, closeUpsellModal: o10, targetFeature: r10, targetProduct: E2, upsellLocation: s10 })] })] });
  };
  var lI = e.i(170957), lR = e.i(640378), lD = e.i(547059);
  let lT = "get-gamma-pro", lM = "product", lN = (e10) => e10?.products?.map((e11) => e11?.key).sort().join(",") ?? "", lz = ({ children: e10 }) => {
    let { currentWorkspace: t10, isUserLoading: r10, user: s10, refetch: n10 } = (0, L.G)(), i10 = (0, aA.X)(), { pathname: o10 } = (0, l.useRouter)(), { purchaseIntent: d2, clearPurchaseIntent: u2 } = (0, lI.f)(), [h2, p2] = (0, c.useState)("none"), [g2, m2] = (0, c.useState)(), [v2, j2] = (0, c.useState)(), [b2, y2] = (0, c.useState)(), [w2, O2] = (0, c.useState)(), [k2, E2] = (0, c.useState)(), S2 = (0, iN.T)(), C2 = (0, aP.S)("enableWorkspaceSubscriptionLiveUpdates"), { data: P2, refetch: A2, subscribeToMore: I2, loading: R2 } = (0, iy.sD)({ variables: { workspaceId: t10?.id, includeExpired: true }, skip: !t10?.id }), D2 = P2?.subscription, T2 = t10?.id, N2 = (0, c.useRef)(n10);
    N2.current = n10, (0, c.useEffect)(() => {
      if (C2 && T2) return I2({ document: iy.BR, variables: { workspaceId: T2, includeExpired: true }, updateQuery: (e11, { subscriptionData: t11 }) => {
        if (t11.data?.workspaceSubscription === void 0) return e11;
        let r11 = t11.data.workspaceSubscription;
        return lN(r11) !== lN(e11?.subscription) && N2.current?.(), { subscription: r11 };
      }, onError: (e11) => {
        f.y(e11, { level: "warning", tags: { scope: "monetization.workspaceSubscriptionLiveUpdates" } });
      } });
    }, [C2, T2, I2]);
    let U2 = (0, sZ.g)(nH.V), F2 = (0, c.useRef)(false);
    (0, c.useEffect)(() => {
      if (!U2 && t10 && !R2) {
        if (D2?.createdTime) {
          F2.current = true, _.h.updateWorkspaceInLdContext(t10, { subscription: { createdTime: D2.createdTime } });
          return;
        }
        F2.current && (F2.current = false, _.h.updateWorkspaceInLdContext(t10));
      }
    }, [t10, D2, R2, U2]);
    let W2 = (0, aP.S)("enableSubscriptionRefetchOnPaymentResolved"), B2 = (0, lR.f)(A2);
    (0, iw.A)({ subscription: D2, workspace: t10, autoLaunch: true, onPaymentResolved: W2 ? B2 : void 0 });
    let G2 = (0, M.v)(t10), { isOpen: H2, onOpen: q2, onClose: V2 } = (0, nM.f)({ id: "targeted-upgrade-modal" }), { isOpen: X2, onOpen: J2, onClose: Y2 } = (0, nM.f)({ id: "upsell-modal" }), { isOpen: K2, onOpen: Q2, onClose: Z2 } = (0, nM.f)({ id: "max-mode-modal" }), [$2, ee2] = (0, c.useState)("spotlight"), { isOpen: et2, onOpen: er2, onClose: es2 } = (0, nM.f)({ id: "cancel-downgrade-modal" }), en2 = (0, c.useCallback)((e11) => {
      S2?.track(x.o.DOWNGRADE_CANCEL_INITIATED, { ...(0, an.f)(t10, D2), source: e11?.source }), er2();
    }, [S2, t10, D2, er2]), { isOpen: ei2, onOpen: ea2, onClose: eo2 } = (0, nM.f)({ id: "schedule-downgrade-modal" }), [el2, ec2] = (0, c.useState)(null), ed2 = (0, c.useRef)(false), eu2 = (0, c.useCallback)(() => {
      ed2.current = true;
    }, []), eh2 = (0, c.useCallback)(() => {
      !ed2.current && el2 && S2?.track(x.o.DOWNGRADE_ABANDONED, { ...(0, an.f)(t10, D2), new_plan: (0, M.h)(el2.targetProductKey, el2.newFrequency), source: el2.source }), ec2(null), eo2();
    }, [S2, t10, D2, el2, eo2]), ep2 = (0, c.useCallback)((e11) => {
      ed2.current = false, ec2(e11), ea2(), S2?.track(x.o.DOWNGRADE_MODAL_VIEW, { ...(0, an.f)(t10, D2), new_plan: (0, M.h)(e11.targetProductKey, e11.newFrequency), source: e11.source });
    }, [S2, t10, D2, ea2]), { isOpen: ef2, onOpen: eg2, onClose: em2 } = (0, nM.f)({ id: "buy-credits-modal" }), [ev2, ex2] = (0, c.useState)(false), [ej2, eb2] = (0, c.useState)(void 0), ey2 = (0, c.useCallback)(() => {
      ex2(false), eb2(void 0), em2();
    }, [em2]), ew2 = (0, aP.S)("combinedCreditsUpgradeModal"), eO2 = (0, aP.S)("billingCreditsUiRevamp"), { isOpen: ek2, onOpen: eE2, onClose: eS2 } = (0, nM.f)({ id: "combined-credits-upgrade-modal" }), [eC2, eP2] = (0, c.useState)("upgrade"), [eA2, eI2] = (0, c.useState)(void 0), eR2 = (0, c.useRef)(null), eD2 = (0, c.useRef)([]), eT2 = (0, c.useCallback)(() => {
      eD2.current.push("upsell"), J2();
    }, [J2]), eM2 = (0, c.useCallback)(({ onOpenCallback: e11, onCloseCallback: r11, creditWarningLevel: s11 = "none", targetFeature: n11, targetProduct: a10, segmentEvent: o11, eventProperties: l10, upsellLocation: c2, cardCount: d3, docFormat: u3 }) => {
      if (S2?.track(o11, { ...(0, an.f)(t10, D2), targetFeature: n11, targetProduct: a10, isGammaMobileApp: (0, z.Q)(), ...l10 }), (0, z.Q)()) {
        window.location.href = (0, M.F)(a10 ?? (n11 ? (0, M.A)(n11) : null));
        return;
      }
      let h3 = lC({ targetFeature: n11, currentProduct: G2 });
      p2(s11), m2(n11), j2(a10 ?? void 0), y2(c2), O2(d3), E2(u3), e11?.(), 0 === eD2.current.length && (eR2.current = r11 || null);
      let f2 = (({ targetFeature: e12, currentProduct: t11, canManageWorkspace: r12, subscription: s12 }) => {
        if ("agent_premium_models" !== e12 || null !== t11 && "plus" !== t11 || !r12 || false !== (0, iG.H)(s12) || false !== (0, iG.S)(s12)) return null;
        let n12 = _.h.get("maxModeModal");
        return "spotlight" === n12 || "compare" === n12 ? n12 : null;
      })({ targetFeature: n11, currentProduct: G2, canManageWorkspace: i10, subscription: D2 });
      if (f2) {
        ee2(f2), eD2.current.push("maxMode"), Q2();
        return;
      }
      null !== h3 && i10 && false === (0, iG.H)(D2) ? (eD2.current.push("targeted"), q2()) : eT2();
    }, [G2, S2, i10, t10, D2, q2, eT2, Q2]), [eN2, ez2] = (0, c.useState)(false), eU2 = (0, c.useCallback)((e11, t11 = false) => {
      ez2(t11), ex2(false), eb2(e11), eg2();
    }, [eg2]), eL2 = (0, c.useCallback)((e11) => {
      ez2(false), ex2(true), eb2(e11), eg2();
    }, [eg2]), e_2 = (0, c.useCallback)((e11) => {
      eO2 && "auto-recharge" === e11.defaultTab ? eL2(e11.upsellLocation) : eO2 && "credits" === e11.defaultTab ? eU2(e11.upsellLocation, true) : ew2 ? (eP2(e11.defaultTab), eI2({ upsellLocation: e11.upsellLocation, targetFeature: e11.targetFeature, creditWarningLevel: e11.creditWarningLevel ?? "none" }), eE2()) : "auto-recharge" === e11.defaultTab ? eL2() : "credits" === e11.defaultTab ? eU2(void 0, true) : "upgrade" === e11.defaultTab && eM2({ targetFeature: e11.targetFeature, segmentEvent: e11.segmentEvent, upsellLocation: e11.upsellLocation, creditWarningLevel: e11.creditWarningLevel });
    }, [eO2, ew2, eE2, eU2, eL2, eM2]), eF2 = (0, c.useCallback)(() => {
      p2("none"), m2(void 0), j2(void 0), y2(void 0);
    }, [y2]), eW2 = (0, c.useCallback)(() => {
      let e11 = eD2.current.pop();
      "targeted" === e11 ? V2() : "upsell" === e11 ? Y2() : "maxMode" === e11 && Z2(), 0 === eD2.current.length && (eF2(), eR2.current?.(), eR2.current = null);
    }, [Y2, V2, Z2, eF2]), eB2 = X2 || H2 || K2, [eG2, eH2] = (0, c.useState)({ openUpsellModal: eM2, openBuyCreditsModal: eU2, openAutoRechargeModal: eL2, openCombinedCreditsUpgradeModal: e_2, openCancelDowngradeModal: en2, openScheduleDowngradeModal: ep2, isUpsellModalOpen: false, isTargetedUpgradeModalOpen: false, isProductLoading: r10, isSubscriptionLoading: R2, product: G2, subscription: D2 });
    (0, c.useEffect)(() => {
      let e11 = "true" === (0, aR.X)()[lT], s11 = (0, aR.X)()[lM];
      e11 && !r10 && t10 && (s11 && ib.PAID_PRODUCT_KEYS.includes(s11) && j2(s11), eT2(), (0, io.K)({ query: { ...(0, aR.X)(), [lT]: void 0, [lM]: void 0 }, emitChange: false }), setTimeout(() => {
        u2();
      }, 1e3));
    }, [eT2, t10, r10, u2]);
    let eq2 = "/create" === o10 || "/create/generate" === o10, eV2 = (0, aI.f)(s10);
    (0, c.useEffect)(() => {
      if (r10 || !t10 || G2 || !d2?.product || !eq2 || eV2 || X2) return;
      let { product: e11 } = d2;
      j2(e11), eT2(), setTimeout(() => {
        u2();
      }, 1e3);
    }, [r10, t10, G2, d2, eT2, j2, eq2, eV2, X2, u2]);
    let { isOpen: eX2 } = (0, sZ.g)(lD.z);
    return (0, c.useEffect)(() => {
      eH2({ openUpsellModal: eM2, openBuyCreditsModal: eU2, openAutoRechargeModal: eL2, openCombinedCreditsUpgradeModal: e_2, openCancelDowngradeModal: en2, openScheduleDowngradeModal: ep2, isUpsellModalOpen: eB2, isTargetedUpgradeModalOpen: H2, refetchSubscription: A2, isProductLoading: r10, isSubscriptionLoading: R2, product: G2, subscription: D2 });
    }, [G2, D2, A2, r10, R2, H2, eM2, eU2, eL2, e_2, en2, ep2, eB2]), (0, a.jsxs)(as.K.Provider, { value: eG2, children: [e10, X2 && (0, a.jsx)(lt, { creditWarningLevel: h2, isUpsellModalOpen: X2, closeUpsellModal: eW2, targetFeature: g2, targetProduct: v2, upsellLocation: b2, cardCount: w2, docFormat: k2 }), ef2 && (eO2 ? (0, a.jsx)(aS, { isBuyCreditsModalOpen: ef2, closeBuyCreditsModal: ey2, subscription: D2, startInAutoRechargeMode: ev2, modalOpenedSource: ej2, mobileNoticeExpected: eN2 }) : (0, a.jsx)(i9, { isBuyCreditsModalOpen: ef2, closeBuyCreditsModal: ey2, subscription: D2, startInAutoRechargeMode: ev2, modalOpenedSource: ej2, mobileNoticeExpected: eN2 })), eX2 && (0, a.jsx)(oH.E, {}), H2 && (0, a.jsx)(lP, { creditWarningLevel: h2, isOpen: H2, onClose: eW2, targetFeature: g2, upsellLocation: b2 }), K2 && (0, a.jsx)(ld, { creditWarningLevel: h2, isOpen: K2, onClose: eW2, layout: $2, targetFeature: g2, upsellLocation: b2 }), ek2 && (0, a.jsx)(ok, { isOpen: ek2, onClose: eS2, defaultTab: eC2, analyticsParams: eA2 }), et2 && (0, a.jsx)(aU, { isOpen: et2, onClose: es2 }), ei2 && (0, a.jsx)(lb, { isOpen: ei2, onClose: eh2, args: el2, onScheduled: eu2 }), s10 && (0, a.jsx)(iw.b, {})] });
  };
  var lU = e.i(872563), lL = e.i(584710), l_ = e.i(551880), lF = e.i(544212);
  let lW = "connector-reward-toast", lB = (0, lU.K)({ key: "connector-reward-toast-shown", defaultValue: [], parse: (e10) => Array.isArray(e10) && e10.every((e11) => "string" == typeof e11) ? e10 : void 0 }), lG = () => {
    let { notification: e10 } = (0, lF.t)(lL.M.connector), t10 = (0, lF.X)(lL.M.connector), { user: r10 } = (0, L.G)(), s10 = r10?.id, n10 = lB.useValue(), i10 = !!s10 && n10.includes(s10), a10 = (0, c.useRef)(false), o10 = (0, sZ.g)(l_.tK), l10 = (0, iz.f)(), d2 = e10?.status === iE.T7.GrantedReward ? e10.reward?.amount : void 0, u2 = !!d2 && !o10 && !(0, z.Q)();
    return (0, c.useEffect)(() => {
      if (d2 && s10 && !a10.current) {
        if (i10) {
          a10.current = true, t10(iE.T7.GrantedRewardSeen);
          return;
        }
        !u2 || l10.isActive(lW) || (l10({ id: lW, title: sV.X._({ id: "vMjKKy", values: { 0: sV.X.number(d2) } }), description: sV.X._({ id: "CoIYKR" }), status: "success", duration: 8e3, isClosable: true, position: "top" }), a10.current = true, lB.update((e11) => [...e11, s10]), t10(iE.T7.GrantedRewardSeen));
      }
    }, [d2, t10, u2, l10, s10, i10]), null;
  };
  var lH = e.i(323047), lq = e.i(413121), lV = e.i(979976), lX = e.i(476116), lJ = e.i(420564);
  class lY {
    store = (0, sZ.R)();
    async enable() {
      try {
        await window.serwist.register();
      } catch (e10) {
        console.error("Error registering Serwist service worker:", e10);
      }
    }
    async disable() {
      try {
        for (let e10 of await navigator.serviceWorker.getRegistrations()) console.debug("offlineMode - [SerwistOfflineCache] Unregistering service worker:", e10), await e10.unregister();
      } catch (e10) {
        console.error("Error unregistering Serwist service worker:", e10);
      }
      try {
        await this.clearCaches();
      } catch (e10) {
        console.error("Error clearing caches", e10);
      }
      this.store.dispatch((0, lJ.u)());
    }
    async debug() {
      let e10 = await window.caches.keys();
      return { cache: (await Promise.all(e10.map(async (e11) => {
        let t10 = await window.caches.open(e11).then((e12) => e12.matchAll());
        return [e11, t10];
      }))).reduce((e11, t10) => (e11[t10[0]] = t10[1], e11), {}) };
    }
    async gc(e10) {
    }
    async clearCaches() {
      try {
        if (!window.caches) return;
        for (let e10 of await window.caches.keys()) await window.caches.delete(e10);
        console.debug("offlineMode - [SerwistOfflineCache] Serwist caches cleared successfully");
      } catch (e10) {
        console.error("Error clearing caches", e10);
      }
    }
  }
  let lK = (0, lX.default)(() => new lY());
  var lQ = e.i(54120), lZ = e.i(588848), l$ = e.i(979021), l0 = e.i(949125);
  let l1 = "offline-state-v1", l3 = async (e10) => {
    try {
      let t10 = JSON.stringify(e10);
      localStorage.setItem(l1, t10);
    } catch (e11) {
      console.error("Error persisting state", e11);
    }
  }, l4 = (0, lZ.j)();
  class l8 {
    store = (0, sZ.R)();
    serwistOfflineCache = lK();
    ydocOfflineCache = (0, lQ.f)();
    apolloOfflineCache = (0, lV.f)();
    caches = [this.serwistOfflineCache, this.ydocOfflineCache, this.apolloOfflineCache];
    cleanupFns = [];
    get enabled() {
      return (0, lJ.s)(this.store.getState());
    }
    async init() {
      var e10;
      let t10, r10, s10;
      l4 ? (this.cleanupFns.push((e10 = this.store, t10 = (() => {
        try {
          let e11 = localStorage.getItem(l1);
          return JSON.parse(e11);
        } catch (e11) {
          return null;
        }
      })(), r10 = null, t10 && (console.debug("offlineMode - [setupOfflineManagerPersistence] LOADING PERSISTED STATE", t10), e10.dispatch((0, lJ.C)(t10)), r10 = t10), s10 = (0, l$.default)((e11) => {
        l3(e11);
      }, 500), e10.subscribe(() => {
        let t11 = (0, lJ.U)(e10.getState());
        if (r10 !== t11) {
          if ((0, l0.default)(r10, t11)) {
            r10 = t11;
            return;
          }
          r10 = t11, console.debug("offlineMode - [setupOfflineManagerPersistence] PERSISTING STATE", t11), s10(t11);
        }
      }))), await this.notifyCaches(this.enabled), console.debug("offlineMode - [OfflineManager] caches initialized", this.enabled), this.setupFeatureFlagSubscription(), this.setupConnectionListener(), console.debug("offlineMode - [OfflineManager] subscriptions initialized")) : console.debug("offlineMode - [OfflineManager] Offline mode is not supported");
    }
    setupConnectionListener() {
      let e10 = lH.f.on("offline", () => {
        this.apolloOfflineCache.useOfflineCache();
      }), t10 = lH.f.on("online", () => {
        this.apolloOfflineCache.backOnline();
      });
      this.cleanupFns.push(t10), this.cleanupFns.push(e10);
    }
    setupFeatureFlagSubscription() {
      _.h.initializePromise.then(() => {
        let e10 = _.h.get("offline");
        e10 !== this.enabled && (e10 ? this.enable() : this.disable()), this.cleanupFns.push(_.h.subscribe("offline", (e11) => {
          e11 ? this.enable() : this.disable();
        }));
      });
    }
    async enable() {
      if (!l4) return void console.debug("offlineMode - [OfflineManager] Offline mode is not supported");
      if (this.enabled) return void console.warn("Offline mode already enabled");
      let { user: e10, status: t10 } = await (0, lq.f)({ returnOfflineUser: false });
      "loggedIn" !== t10 ? console.warn("[OfflineManager] Offline mode user not logged in") : (await this.notifyCaches(true), this.store.dispatch((0, lJ.R)({ user: e10, lastSynced: (/* @__PURE__ */ new Date()).toISOString() })));
    }
    async disable() {
      l4 ? this.enabled ? (await this.notifyCaches(false), this.store.dispatch((0, lJ.H)())) : console.warn("[OfflineManager] Offline mode already disabled") : console.debug("offlineMode - [OfflineManager] Offline mode is not supported");
    }
    async notifyCaches(e10) {
      return Promise.all(e10 ? this.caches.map((e11) => e11.enable()) : this.caches.map((e11) => e11.disable()));
    }
    cleanup() {
      for (; this.cleanupFns.length > 0; ) this.cleanupFns.pop()?.();
    }
  }
  let l5 = async () => {
    if (t) throw Error("OfflineManager already initialized");
    try {
      t = new l8(), await t.init();
    } catch (e10) {
      console.error("Error initializing OfflineManager", e10);
    }
  };
  window.getOfflineManagerState = () => (0, sZ.R)().getState().OfflineManager, window.getOfflineManager = () => t;
  var l6 = e.i(673921), l2 = e.i(105725), l7 = e.i(82050), l9 = e.i(100726);
  let ce = "gamma.posthog.identity", ct = () => e.A(225881).then((e10) => e10.default);
  class cr {
    client = null;
    loading = null;
    wantsRecording = false;
    recording = false;
    identityKey;
    projectToken;
    apiHost;
    load;
    storage;
    constructor({ projectToken: e10, apiHost: t10, load: r10 = ct, storage: s10 = (() => {
      try {
        return window.sessionStorage;
      } catch {
        return null;
      }
    })() }) {
      this.projectToken = e10, this.apiHost = t10, this.load = r10, this.storage = s10;
    }
    setRecording(e10, t10) {
      let r10 = t10 !== this.identityKey;
      (this.identityKey = t10, this.wantsRecording = e10, r10 && this.rotateIdentity(), e10) ? this.start() : this.pause();
    }
    async start() {
      let e10;
      try {
        e10 = await this.ensureClient();
      } catch (e11) {
        (0, sL.Q)(e11 instanceof Error ? e11 : Error(String(e11)), { source: "posthog-session-replay" });
        return;
      }
      if (!this.wantsRecording || this.recording) return;
      let t10 = this.readStoredIdentityKey();
      void 0 !== t10 && t10 !== this.identityKey && e10.reset(true), this.writeStoredIdentityKey(this.identityKey), e10.opt_in_capturing({ captureEventName: null }), e10.startSessionRecording(), this.recording = true;
    }
    pause() {
      this.client && this.recording && (this.client.stopSessionRecording(), this.client.opt_out_capturing(), this.recording = false);
    }
    rotateIdentity() {
      this.client && (this.pause(), this.client.reset(true), this.writeStoredIdentityKey(void 0));
    }
    ensureClient() {
      return this.client ? Promise.resolve(this.client) : (this.loading || (this.loading = this.load().then((e10) => (e10.init(this.projectToken, { api_host: this.apiHost, ui_host: "https://eu.posthog.com", defaults: "2026-08-30", persistence: "sessionStorage", person_profiles: "never", ip: false, autocapture: false, capture_pageview: "history_change", disable_session_recording: true, disable_surveys: true, opt_out_capturing_by_default: true }), this.client = e10, e10)).catch((e10) => {
        throw this.loading = null, e10;
      })), this.loading);
    }
    readStoredIdentityKey() {
      try {
        return this.storage?.getItem(ce) ?? void 0;
      } catch {
        return;
      }
    }
    writeStoredIdentityKey(e10) {
      try {
        void 0 === e10 ? this.storage?.removeItem(ce) : this.storage?.setItem(ce, e10);
      } catch {
        return;
      }
    }
  }
  let cs = () => {
    let e10, { user: t10, currentWorkspace: s10, isUserLoading: n10, isGammaAdminUser: i10 } = (0, L.G)(), { hasInitialized: a10 } = (0, _.Y)(), o10 = (0, aP.S)("posthogSessionReplay"), l10 = (0, l2.$)(), c2 = (0, sZ.g)(l7.A), d2 = t10?.id, u2 = s10?.id, h2 = d2 && u2 ? `${d2}:${u2}` : void 0, p2 = (e10 = { configured: !!(m.S.POSTHOG_PROJECT_TOKEN && m.S.POSTHOG_API_HOST), rolloutEnabled: o10, flagsInitialized: a10, userLoaded: !n10 && !!t10, hasWorkspace: !!s10, inGamma5: l10, hasPaidProduct: (0, M.r)(s10), docWorkspaceHasPaidProduct: !!c2?.products?.length, isGammaAdminUser: i10, isRobot: !!(0, N._)(), isPublishedVersion: !!(0, nt.F)() }).configured && e10.rolloutEnabled && e10.flagsInitialized && e10.userLoaded && e10.hasWorkspace && e10.inGamma5 && !e10.hasPaidProduct && !e10.docWorkspaceHasPaidProduct && !e10.isGammaAdminUser && !e10.isRobot && !e10.isPublishedVersion;
    return (0, l9.f)(() => {
      let e11 = (r || (r = new cr({ projectToken: m.S.POSTHOG_PROJECT_TOKEN, apiHost: m.S.POSTHOG_API_HOST })), r);
      return e11.setRecording(p2, h2), () => e11.setRecording(false, h2);
    }, [p2, h2]), null;
  };
  var cn = e.i(350461);
  let ci = (0, sZ.R)(), ca = (0, s5.default)(() => e.A(67349).then((e10) => ({ default: e10.DeviceEmulationReloadToast })), { loadableGenerated: { modules: [598862] }, ssr: false }), co = ({ children: t10 }) => {
    let r10 = (0, l.useRouter)();
    (({ disableDatadog: t11 = false } = {}) => {
      let r11 = (0, c.useRef)(false);
      r11.current || (r11.current = true, l5(), (0, s1.e)(), im.f.initialize(), (0, io.b)(), s6.f.init(), t11 || (0, sL.p)(), t11 || (0, sL.b)(), (0, il.I)(), m.S.DEBUG_ENABLED && (window.__gammaE2EHelpers = { createBlankGamma: async () => {
        let { createBlankGamma: t12 } = await e.A(646099);
        return t12();
      }, deleteGamma: async (t12) => {
        let { deleteGamma: r12 } = await e.A(646099);
        return r12(t12);
      } }), (0, iv.w)(), (0, ij.S)(), (0, z.Q)() && (ix.f.on("track", ({ eventName: e10, properties: t12 }) => {
        (0, iv.M)({ type: "analytics_track", eventName: e10, properties: t12 });
      }), ix.f.on("page", ({ name: e10, properties: t12 }) => {
        (0, iv.M)({ type: "analytics_page", name: e10, properties: t12 });
      })), (0, nj.d)(), (0, l6.f)("appMainBundleLoaded"));
    })({ disableDatadog: "/docs/screenshot" === r10.asPath || (0, N._)() }), (0, s3.d)(), s2();
    let s10 = (0, c.useMemo)(() => (0, w.N)({ supportOfflineMode: true, disableSubscriptions: !!m.S.GAMMA_PUPPETEER_SERVICE }), []), n10 = (0, c.useMemo)(() => (0, y.Q)(), []);
    (0, c.useEffect)(() => {
      let e10 = (e11, { shallow: t11 }) => {
        console.debug(`[GammaApp - handleRouteChange] App is changing to ${e11} ${t11 ? "with" : "without"} shallow routing`);
      };
      return r10.events.on("routeChangeStart", e10), () => {
        r10.events.off("routeChangeStart", e10);
      };
    }, [r10]);
    let i10 = (0, s$.u)();
    return (0, c.useEffect)(() => (console.debug("%c[GammaApp] mounting", "background: #4CAF50; color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;"), () => {
      console.debug("%c[GammaApp] unmounting", "background: #4CAF50; color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;");
    }), []), (0, a.jsx)(h.g, { store: ci, children: (0, a.jsx)(sQ, { children: (0, a.jsx)(I, { children: (0, a.jsx)(b, { children: (0, a.jsx)(d.f, { client: s10, children: (0, a.jsxs)(y.l, { client: n10, children: [(0, a.jsx)(cl, {}), (0, a.jsx)(s7.g, {}), (0, a.jsx)(ig, {}), (0, a.jsx)(np, {}), (0, a.jsx)(nv, {}), (0, a.jsx)(s0.f, { children: (0, a.jsxs)(nx.s, { children: [(0, a.jsx)(iN.Q, { children: (0, a.jsxs)(sq, { children: [(0, a.jsx)(nb, {}), (0, a.jsx)(cs, {}), (0, a.jsx)(na, {}), (0, a.jsxs)(lF.Q, { children: [(0, a.jsx)(lG, {}), (0, a.jsx)(lz, { children: (0, a.jsx)(s$.H, { value: i10, children: t10 }) })] })] }) }), (0, a.jsx)(ii, {}), m.S.DEBUG_ENABLED && (0, a.jsx)(ca, {})] }) })] }) }) }) }) }) });
  }, cl = () => {
    let e10 = m.S.OG_IMAGE_URL_REBRAND, t10 = sV.X._({ id: "NAEDfX" }), r10 = m.S.APPLICATION_ENVIRONMENT, s10 = (0, ia.f)();
    return (0, a.jsxs)(u.default, { children: [(0, a.jsx)("title", { children: "Gamma" }), "production" !== r10 && (0, a.jsx)("meta", { name: "robots", content: "noindex, nofollow" }), (0, a.jsx)("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" }), (0, a.jsx)("link", { rel: "manifest", href: "/manifest.json" }), (0, a.jsx)("link", { rel: "icon", href: "https://static.gamma.app/favicons/favicon_light.ico", sizes: "32x32" }, "favicon"), (0, a.jsx)("link", { rel: "icon", type: "image/svg+xml", href: s10.dark, media: "(prefers-color-scheme: dark)" }, "favicon-dark"), (0, a.jsx)("link", { rel: "icon", type: "image/svg+xml", href: s10.light, media: "(prefers-color-scheme: light)" }, "favicon-light"), (0, a.jsx)("link", { rel: "apple-touch-icon", href: "https://static.gamma.app/favicons/apple-touch-icon.png" }), (0, a.jsx)("meta", { content: t10, name: "description" }, "description"), (0, a.jsx)("meta", { content: "Gamma", property: "og:title" }, "og:title"), (0, a.jsx)("meta", { content: t10, property: "og:description" }, "og:description"), (0, a.jsx)("meta", { content: e10, property: "og:image" }, "og:image"), (0, a.jsx)("meta", { content: "Gamma", property: "twitter:title" }, "twitter:title"), (0, a.jsx)("meta", { content: t10, property: "twitter:description" }, "twitter:description"), (0, a.jsx)("meta", { content: e10, property: "twitter:image" }, "twitter:image"), (0, a.jsx)("meta", { property: "og:type", content: "website" }, "og:type"), (0, a.jsx)("meta", { content: "summary_large_image", name: "twitter:card" }, "twitter:card"), (0, a.jsx)("meta", { name: "google", content: "notranslate" }), (0, a.jsx)("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900", rel: "stylesheet" }), (0, a.jsx)("link", { rel: "stylesheet", href: "https://use.typekit.net/tiw2cwq.css" })] });
  };
  var cc = e.i(308254);
  e.i(458454), e.i(910175);
  var cd = e.i(514945);
  e.i(405054), ["main", "prod"].includes(cn.default.env.VERCEL_GIT_COMMIT_REF || "");
  let cu = ({ children: e10, locale: t10, requestLocale: r10, messages: s10 }) => (console.debug("%c[I18nProviderWrapperMarketing]", "background:rgb(58, 201, 249); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;", `locale: ${t10}, requestLocale: ${r10}, i18n.locale: ${sV.X.locale}`), !(function({ locale: e11, requestLocale: t11, messages: r11 }) {
    console.debug("%c[useLinguiInitSSG]", "background:rgb(13, 195, 0); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;", `locale: ${e11}, requestLocale: ${t11}, i18n.locale: ${sV.X.locale}`);
    let s11 = (0, c.useRef)(false), n10 = (0, sZ.t)();
    s11.current || (sV.X.activate("en"), n10((0, cd.L)({ locale: e11 })), s11.current = true), t11 && e11 !== sV.X.locale && (console.debug("%c[useLinguiInitSSG] loadAndActivate", "background: #47f93a; color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;", `locale: ${e11}, i18n.locale: ${sV.X.locale}`), sV.X.loadAndActivate({ locale: e11, messages: r11 })), sV.X;
  })({ locale: t10, requestLocale: r10, messages: s10 }), (0, sJ.m)(), sK(), (0, a.jsx)(sX.T, { i18n: sV.X, children: e10 }));
  var ch = e.i(982725), cp = e.i(136651), cf = e.i(817393);
  let cg = (0, sZ.R)(), cm = ({ children: e10, locale: t10, requestLocale: r10, messages: s10 }) => {
    let n10 = (0, c.useRef)(false);
    if (!n10.current) {
      n10.current = true, (0, nl.a)(no.X.Analytics, () => {
        s6.f.init();
      }), (0, l6.f)("appMainBundleLoaded");
      try {
        document.referrer && -1 === document.referrer.indexOf("gamma.app") && ch.f.set("lastReferrer", document.referrer, { expires: 30 }), ch.f.get("firstPageSeen") || "gamma.app" !== window.location.hostname || (() => {
          try {
            return window.self !== window.top;
          } catch (e11) {
            return true;
          }
        })() || ch.f.set("firstPageSeen", window.location.href, { expires: 365 });
      } catch (e11) {
      }
    }
    (0, s3.d)(), s2(), (0, cp.f)();
    let i10 = (0, c.useMemo)(() => (0, w.N)({ supportOfflineMode: false }), []), o10 = (0, c.useMemo)(() => (0, y.Q)(), []), l10 = (0, s$.u)();
    return (0, c.useEffect)(() => (console.debug("%c[GammaMarketingApp] mounting", "background:rgb(253, 151, 18); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;"), () => {
      console.debug("%c[GammaMarketingApp] unmounting", "background:rgb(253, 151, 18); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;");
    }), []), (0, a.jsx)(h.g, { store: cg, children: (0, a.jsx)(cu, { locale: t10, requestLocale: r10, messages: s10, children: (0, a.jsx)(I, { children: (0, a.jsx)(d.f, { client: i10, children: (0, a.jsxs)(y.l, { client: o10, children: [(0, a.jsx)(cv, {}), (0, a.jsx)(ig, { waitForConsent: true }), (0, a.jsx)(np, {}), (0, a.jsxs)(s0.f, { children: [(0, a.jsx)(iN.Q, { children: (0, a.jsx)(sq, { children: (0, a.jsx)(lz, { children: (0, a.jsx)(s$.H, { value: l10, children: e10 }) }) }) }), (0, a.jsx)(ii, {})] })] }) }) }) }, "gamma-i18n-provider") });
  }, cv = () => {
    let { asPath: e10, query: t10 } = (0, l.useRouter)(), r10 = e10.replace(/\/formats-first(?=$|[?#])/, ""), s10 = void 0 !== t10.locale, n10 = sV.X._({ id: "8HIYNv" }), i10 = sV.X._({ id: "NAEDfX" }), o10 = sV.X._({ id: "0v7kQB" }), c2 = m.S.APPLICATION_ENVIRONMENT, d2 = (0, ia.f)(), h2 = ((e11) => {
      try {
        let t11 = new URL(e11);
        t11.protocol = "https:", t11.hostname = t11.hostname.replace(/^www\./, ""), t11.search = "", t11.hash = "", t11.username = "", t11.password = "";
        let r11 = ["marketing", "en"];
        return t11.pathname = t11.pathname.split("/").filter((e12) => !r11.includes(e12)).join("/"), t11.pathname = t11.pathname.replace(/\/+/g, "/"), t11.href.toString().replace(/\/$/, "");
      } catch {
        return console.error(`Failed to canonicalize URL: ${e11}`), e11;
      }
    })(`${m.S.FRONTEND_URL}${r10}`), p2 = t10.locale, f2 = void 0 !== p2 && p2 !== cc.DEFAULT_GAMMA_LOCALE && p2 in P.f ? `${m.S.FRONTEND_URL}/${p2}` : m.S.FRONTEND_URL, g2 = s10 ? (({ asPath: e11 }) => {
      var t11;
      let r11 = ("marketing" === (t11 = e11.split("?")[0].split("#")[0].split("/").filter(Boolean))[0] && (t11.shift(), t11.shift()), t11), s11 = r11[0];
      Object.keys(P.f).includes(s11) && r11.shift();
      let n11 = r11.length > 0 ? `/${r11.join("/")}` : "";
      return Object.keys(P.f).map((e12) => (0, a.jsx)("link", { rel: "alternate", hrefLang: e12, href: e12 === cc.DEFAULT_GAMMA_LOCALE ? `${m.S.FRONTEND_URL}${n11}` : `${m.S.FRONTEND_URL}/${e12}${n11}` }, e12)).concat((0, a.jsx)("link", { rel: "alternate", hrefLang: "x-default", href: `${m.S.FRONTEND_URL}${n11}` }, "default"));
    })({ asPath: r10 }) : null;
    return (0, a.jsxs)(u.default, { children: [(0, a.jsx)("title", { children: n10 }), (0, a.jsx)("link", { rel: "canonical", href: h2 }, "canonical"), (0, a.jsx)("meta", { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" }), (0, a.jsx)("meta", { name: "robots", content: "production" == c2 ? "index, follow" : "noindex, nofollow" }), (0, a.jsx)("link", { rel: "manifest", href: "/manifest.json" }), (0, a.jsx)("link", { rel: "icon", href: "https://static.gamma.app/favicons/favicon_light.ico", sizes: "32x32" }), (0, a.jsx)("link", { rel: "icon", type: "image/svg+xml", href: d2.dark, media: "(prefers-color-scheme: dark)" }), (0, a.jsx)("link", { rel: "icon", type: "image/svg+xml", href: d2.light, media: "(prefers-color-scheme: light)" }), (0, a.jsx)("link", { rel: "apple-touch-icon", href: "https://static.gamma.app/favicons/apple-touch-icon.png" }), (0, a.jsx)("meta", { content: i10, name: "description" }, "description"), (0, a.jsx)("meta", { content: n10, property: "og:title" }, "og:title"), (0, a.jsx)("meta", { content: i10, property: "og:description" }, "og:description"), (0, a.jsx)("meta", { content: m.S.OG_IMAGE_URL_REBRAND, property: "og:image" }, "og:image"), (0, a.jsx)("meta", { content: n10, property: "twitter:title" }, "twitter:title"), (0, a.jsx)("meta", { content: i10, property: "twitter:description" }, "twitter:description"), (0, a.jsx)("meta", { content: m.S.OG_IMAGE_URL_REBRAND, property: "twitter:image" }, "twitter:image"), (0, a.jsx)("meta", { property: "og:type", content: "website" }, "og:type"), (0, a.jsx)("meta", { content: "summary_large_image", name: "twitter:card" }, "twitter:card"), (0, a.jsx)("meta", { name: "google", content: "notranslate" }), (0, a.jsx)("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }), (0, a.jsx)("link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" }), (0, a.jsx)("link", { rel: "preconnect", href: "https://use.typekit.net" }), (0, a.jsx)("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900", rel: "stylesheet" }), (0, a.jsx)("link", { rel: "stylesheet", href: "https://use.typekit.net/tiw2cwq.css" }), g2, (0, a.jsx)("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: (0, cf.f)({ "@context": "https://schema.org", "@type": "Organization", name: "Gamma", url: f2, logo: "https://static.gamma.app/images/gamma-logo-duotone-e4ad4c8e.png", description: o10, sameAs: ["https://www.instagram.com/meetgamma/", "https://www.linkedin.com/company/gamma-app/", "https://www.tiktok.com/@gamma.app", "https://x.com/gammaapp", "https://www.youtube.com/@meetgamma"] }) } })] });
  };
  var cx = e.i(349904), cj = e.i(892194), cb = c, cy = e.i(865757);
  let cw = () => {
    let e10 = (0, cj.W)("gray.50", "gray.800"), { primaryText: t10, secondaryText: r10 } = (0, cy.c)();
    return (0, a.jsx)(nK.f, { "data-error-component": true, height: "100%", minHeight: "200px", maxHeight: "400px", overflow: "hidden", bg: e10, children: (0, a.jsx)(cx.V, { height: "100%", p: 6, children: (0, a.jsxs)(aT.f, { spacing: 2, textAlign: "center", maxW: "300px", children: [(0, a.jsx)(ik.f, { fontWeight: "medium", fontSize: "md", color: t10, children: (0, a.jsx)(sX.O, { id: "nwtY4N" }) }), (0, a.jsx)(ik.f, { fontSize: "sm", color: r10, children: (0, a.jsx)(sX.O, { id: "W5A0Ly" }) })] }) }) });
  };
  class cO extends cb.Component {
    constructor(e10) {
      super(e10), this.state = { hasError: false, shouldMountChildren: true };
    }
    static getDerivedStateFromError() {
      return { hasError: true, shouldMountChildren: false };
    }
    componentDidCatch(e10, t10) {
      console.error("[McpErrorBoundary]", e10, t10?.componentStack), f.y(e10, { extra: { componentStack: t10?.componentStack } });
    }
    render() {
      return (0, a.jsxs)(a.Fragment, { children: [this.state.hasError && (0, a.jsx)(cw, {}), this.state.shouldMountChildren && this.props.children] });
    }
  }
  let ck = { type: "localStorage", ssr: false, get: (e10) => e10, set: () => {
  } }, cE = ({ children: e10 }) => {
    let { locale: t10 } = (0, sX.z)().i18n, r10 = P.f[t10]?.rtl === true ? "rtl" : "ltr";
    (0, c.useEffect)(() => {
      t10 && (document.documentElement.setAttribute("lang", t10), document.documentElement.setAttribute("dir", r10));
    }, [t10, r10]);
    let s10 = (0, c.useMemo)(() => (0, k.Z)(E.K, { direction: r10, fontSizes: { xxs: "0.8125rem", xs: "0.8125rem" }, styles: { global: { ...S.M, body: { background: "transparent" } } } }), [r10]);
    return (0, a.jsxs)(O.f, { toastOptions: E.q, colorModeManager: ck, theme: s10, resetCSS: false, children: [(0, a.jsx)(S.N, {}), e10] });
  }, cS = ({ children: e10 }) => (0, a.jsx)(sX.T, { i18n: sV.X, children: (0, a.jsx)(cE, { children: (0, a.jsx)(cO, { children: e10 }) }) });
  var cC = e.i(584770), cP = e.i(850785), cA = e.i(889229);
  let cI = (0, sZ.R)(), cR = ({ children: e10 }) => {
    (0, s3.d)(), (0, c.useMemo)(() => {
      (0, s1.e)(), im.f.initialize();
      let e11 = (e12, t11) => (r11, s11, n10) => {
        let i10 = "string" == typeof r11 ? r11 : `${r11.pathname ?? ""}${r11.query ? `?${new URLSearchParams(r11.query)}` : ""}`;
        return i10.startsWith("/editor-frame") ? t11(r11, s11, n10) : ((0, cP.f)().send({ type: "navigate", url: i10, replace: e12 }), Promise.resolve(true));
      };
      l.default.ready(() => {
        let t11 = l.default.router;
        t11 && (t11.push = e11(false, t11.push.bind(t11)), t11.replace = e11(true, t11.replace.bind(t11)));
      }), (0, io.y)((e12, t11, r11) => (0, cP.f)().send({ type: "hash", hash: e12, method: t11, data: r11 })), (0, cA.K)((e12, t11) => (0, cP.f)().relayFetch(e12, t11));
    }, []);
    let t10 = (0, c.useMemo)(() => (0, w.N)({ supportOfflineMode: false, linkOverride: (0, cP.f)().createApolloLink() }), []), r10 = (0, c.useMemo)(() => (0, y.Q)(), []), s10 = (0, s$.u)();
    return (0, a.jsxs)(h.g, { store: cI, children: [(0, a.jsxs)(u.default, { children: [(0, a.jsx)("link", { href: "https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900", rel: "stylesheet" }), (0, a.jsx)("link", { rel: "stylesheet", href: "https://use.typekit.net/tiw2cwq.css" })] }), (0, a.jsx)(sQ, { children: (0, a.jsx)(I, { children: (0, a.jsx)(b, { children: (0, a.jsx)(d.f, { client: t10, children: (0, a.jsx)(y.l, { client: r10, children: (0, a.jsx)(s0.f, { children: (0, a.jsx)(iN.Q, { children: (0, a.jsx)(lz, { children: (0, a.jsx)(s$.H, { value: s10, children: e10 }) }) }) }) }) }) }) }) })] });
  };
  o.S.autoAddCss = false, _.h.get("debugLogging") || (window.console.debug = () => {
  });
  let cD = ["/marketing"], cT = ["/docs-robot", "/published", "/published_mobile"], cM = ["/auth"], cN = ["/mcp"];
  e.s(["default", 0, function({ Component: e10, pageProps: t10 }) {
    let r10 = (0, l.useRouter)(), s10 = cD.some((e11) => r10.pathname.startsWith(e11)), n10 = cT.some((e11) => r10.pathname.startsWith(e11)), i10 = cM.some((e11) => r10.pathname.startsWith(e11)), o10 = cN.some((e11) => r10.pathname.startsWith(e11));
    if (console.debug("[GammaAppWrapper] isMarketingPage", s10), console.debug("[GammaAppWrapper] router.asPath", r10.asPath), (0, c.useEffect)(() => (console.debug("%c[GammaAppWrapper] mounting", "background:rgb(58, 201, 249); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;"), () => {
      console.debug("%c[GammaAppWrapper] unmounting", "background:rgb(58, 201, 249); color: white; padding: 2px 4px; border-radius: 3px; font-weight: bold;");
    }), []), n10) return (0, a.jsx)(cC.f, { children: (0, a.jsx)(e10, { ...t10 }) });
    if (s10) {
      let { locale: r11, requestLocale: s11, messages: n11, ...i11 } = t10;
      return (0, a.jsx)(cm, { locale: r11, requestLocale: s11, messages: n11, children: (0, a.jsx)(e10, { ...i11 }) });
    }
    return i10 ? (0, a.jsx)(e10, { ...t10 }) : "/docs/screenshot" === r10.pathname || "/docs/doc-viewer" === r10.pathname || r10.pathname.startsWith("/browser-activity/") ? (0, a.jsx)(s8, { children: (0, a.jsx)(e10, { ...t10 }) }) : "/editor-frame" === r10.pathname ? (0, a.jsx)(cR, { children: (0, a.jsx)(e10, { ...t10 }) }) : o10 ? (0, a.jsx)(cS, { children: (0, a.jsx)(e10, { ...t10 }) }) : (0, a.jsx)(co, { children: (0, a.jsx)(e10, { ...t10 }) });
  }], 259138);
}, 4094, (e, t, r) => {
  "use strict";
  var s, n;
  Object.defineProperty(r, "__esModule", { value: true }), r.EmailCategory = void 0, r.classifyEmailCategory = function(e2) {
    let t2 = e2.indexOf("@");
    if (-1 === t2) return s.Business;
    let r2 = e2.slice(t2 + 1).toLowerCase();
    return i.has(r2) || a.some((e3) => r2.startsWith(e3)) ? s.Personal : o.has(r2) || l.some((e3) => r2.includes(e3)) ? s.Disposable : r2.endsWith(".gov") || r2.includes(".gov.") || r2.includes(".gob.") || r2.endsWith(".mil") || r2.includes(".mil.") ? s.Government : r2.endsWith(".edu") || r2.includes(".edu.") || r2.includes(".ac.") || r2.includes(".k12.") || r2.endsWith("belajar.id") || r2.endsWith(".go.kr") || r2.endsWith("edu.kr") || r2.endsWith("jbedu.kr") || r2.includes("educa") && r2.endsWith(".es") || r2.endsWith("xtec.cat") || r2.includes("senai") && r2.endsWith(".br") || r2.includes("sesi") && r2.endsWith(".br") || r2.endsWith("educacao.org.br") || r2.startsWith("alumnos.") || r2.startsWith("alumno.") || r2.endsWith("edu.mx") || r2.includes("edu") && r2.endsWith(".org.il") || r2.includes("educ") && r2.endsWith(".org.il") || r2.endsWith("tzfonet.org.il") || r2.endsWith("-edu.kz") || r2.includes("turan-edu") || r2.startsWith("edu.moe.") ? s.Education : s.Business;
  }, (n = s || (r.EmailCategory = s = {})).Personal = "Personal", n.Disposable = "Disposable", n.Government = "Government", n.Education = "Education", n.Business = "Business";
  let i = /* @__PURE__ */ new Set(["googlemail.com", "windowslive.com", "ymail.com", "msn.com", "icloud.com", "me.com", "mac.com", "mail.ru", "bk.ru", "inbox.ru", "list.ru", "ya.ru", "ukr.net", "internet.ru", "rambler.ru", "vk.com", "inbox.lv", "qq.com", "163.com", "126.com", "sina.com", "foxmail.com", "naver.com", "daum.net", "hanmail.net", "nate.com", "web.de", "freenet.de", "t-online.de", "bluewin.ch", "seznam.cz", "email.cz", "wp.pl", "o2.pl", "interia.pl", "op.pl", "onet.pl", "orange.fr", "free.fr", "laposte.net", "wanadoo.fr", "sfr.fr", "protonmail.com", "proton.me", "tutanota.com", "duck.com", "mozmail.com", "aol.com", "comcast.net", "verizon.net", "cox.net", "sbcglobal.net", "att.net", "libero.it", "virgilio.it", "tiscali.it", "sapo.pt", "terra.com.br", "bol.com.br", "uol.com.br", "zoho.com", "rediffmail.com", "abv.bg", "mail.com"]), a = ["gmail.", "outlook.", "hotmail.", "live.", "yahoo.", "yandex.", "gmx."], o = /* @__PURE__ */ new Set(["rapidletter.net", "emaily.pro", "throwaway.email", "jioso.com", "bcooq.com", "spumail.net", "indigobook.com"]), l = ["tempmail", "fakeinbox", "mailnesia"];
}]);
