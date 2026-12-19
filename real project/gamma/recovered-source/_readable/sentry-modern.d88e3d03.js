"use strict";
(globalThis.webpackChunkintercom_js ||= []).push([[3326], { 2637(e, r, t) {
  t.r(r), t.d(r, { createIntercomTransport: () => m });
  var n = t(96540), o = t(93500), s = t(64251), a = t(41186), i = t(6810), d = t(95334), c = t(80496), l = t(35612), u = t(49974);
  const p = t(45976), f = (e2) => "object" == typeof e2 && null !== e2 && "message" in e2 ? e2.message : void 0;
  function g(e2, r2) {
    (0, u.sq)("captureSentryEventFailed", { message: f(e2) }), r2({ status: "error" });
  }
  function m(e2) {
    return (0, d.o)(e2, (function(r2) {
      return new Promise(((t2) => {
        try {
          if (!(0, c.US)()) return t2({ status: "success" });
          if ("string" != typeof (n2 = r2.body) || !n2.split("\n").some(((e3) => "event" === JSON.parse(e3).type))) return t2({ status: "success" });
          const o2 = { url: e2.url, event: r2.body, version: 1 };
          new Promise(((e3, r3) => {
            const t3 = window.parent.document.querySelector("#sentry-errors-frame");
            if (t3) return void setTimeout((() => e3(t3)), 1e3);
            const n3 = document.createElement("iframe");
            n3.id = "sentry-errors-frame", n3.style.display = "none", n3.src = p.sentry_proxy_path, n3.onload = () => setTimeout((() => e3(n3)), 1e3), n3.onerror = () => {
              n3.parentNode?.removeChild(n3), r3(new Error("Failed to load Sentry proxy frame"));
            }, window.parent.document.body.appendChild(n3);
          })).then(((e3) => {
            if (!e3.contentWindow) throw new Error("Sentry proxy frame has no window");
            e3.contentWindow.postMessage(o2, e3.src), t2({ status: "success" });
          })).catch(((e3) => g(e3, t2)));
        } catch (e3) {
          g(e3, t2);
        }
        var n2;
      }));
    }));
  }
  const y = (e2) => {
    if (!(0, l.Tu)()) return e2;
    const r2 = e2.tags?.["location.href"];
    if (e2.tags && "string" == typeof r2 && (e2.tags["location.href"] = (0, l.MU)(r2)), e2.request) {
      e2.request.url = (0, l.MU)(e2.request.url);
      const r3 = e2.request.headers?.Referer;
      e2.request.headers && void 0 !== r3 && (e2.request.headers.Referer = (0, l.MU)(r3) ?? "");
    }
    return e2;
  };
  o.Ts({ dsn: p.sentry_dsn, release: "2b657b81d990b36d72419e0b1b04b27cebdc765e", environment: "production", transport: m, beforeSend: y, sampleRate: 0.2, allowUrls: [/https?:\/\/js\.intercomcdn\.com/, /https?:\/\/intercom-sheets\.com/], ignoreErrors: [/getByteTimeDomainData/, "Network request failed", "Network request aborted", "ucapi is not defined", "TrackerStorageType is not defined", /is not a valid selector/, "NotAllowedError", /play.*not allowed/i, /ResizeObserver.*/, /(can't|cannot) redefine (non-configurable )?property|Attempting to change value of a readonly property/i], integrations: (e2) => e2.filter(((e3) => "GlobalHandlers" !== e3.name)) }), s.SA(((e2) => {
    let r2 = "";
    e2.exception?.values?.[0]?.value ? r2 = e2.exception.values[0].value : "window.onerror caught null or undefined error" === e2.message && e2.extra?.errorMessage ? r2 = String(e2.extra.errorMessage) : e2.message ? r2 = e2.message : e2.extra?.errorMessage && (r2 = String(e2.extra.errorMessage));
    return (() => {
      if (e2.message && -1 !== e2.message.indexOf("Conversation missing reply")) return true;
      if (-1 !== r2.indexOf("Upload failed with")) return true;
      if (-1 !== r2.indexOf("Object Not Found Matching Id")) return false;
      if (/ResizeObserver.*/.test(r2)) return false;
      return e2.tags?.["i18n.error_type"] || -1 !== r2.indexOf("Unknown locale") || -1 !== r2.indexOf("Unknown key") || -1 !== r2.indexOf("Failed to load locale") || -1 !== r2.indexOf("Interpolation failed") ? Math.random() <= 0.01 : Math.random() <= 0.2;
    })() ? e2 : null;
  }));
  const h = a.o5();
  h.setTag("react.version", n.version), window?.parent?.location?.href && h.setTag("location.href", window.parent.location.href);
  t.d(r, ["addBreadcrumb", 0, (e2) => {
    i.Z(e2);
  }, "addExtra", 0, (e2, r2) => {
    h.setExtra(e2, r2);
  }, "addTag", 0, (e2, r2) => {
    h.setTag(e2, r2);
  }, "hidePageUrlFromEvent", 0, y, "logError", 0, (e2) => {
    try {
      s.Cp(e2);
    } catch (e3) {
      (0, u.sq)("captureSentryExceptionFailed", { message: f(e3) });
    }
  }, "logErrorWithExtras", 0, (e2, r2) => {
    try {
      a.v4(((t2) => {
        Object.keys(r2).forEach(((e3) => t2.setExtra(e3, r2[e3]))), s.Cp(e2);
      }));
    } catch (e3) {
      (0, u.sq)("captureSentryExceptionFailed", { message: f(e3) });
    }
  }, "logMessage", 0, (e2) => {
    try {
      s.wd(e2);
    } catch (e3) {
      (0, u.sq)("captureSentryMessageFailed", { message: f(e3) });
    }
  }]);
} }]);
