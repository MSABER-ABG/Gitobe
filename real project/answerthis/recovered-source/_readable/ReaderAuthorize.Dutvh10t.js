import { j as c, B as R, y as E } from "./index.B4KJdnIm.js";
import { r as h, a2 as j } from "./utils.B3KshGJL.js";
import { s as z } from "./onboardingSession.BvFeQ556.js";
const $ = { connection_owner_unconfirmed: "Open Connections where you added this server, or contact support if its grant was already removed.", provider_unavailable: "Connections are temporarily unavailable. Try again.", connections_rate_limited: "Please wait a moment before trying again.", invalid_tool_request: "Enter a valid tool name and shorten your description.", tool_requests_unavailable: "Tool requests are temporarily unavailable. Try again later.", zotero_reauthorization_required: "Zotero needs a new sign-in. Reconnect to continue.", zotero_connection_changed: "Your Zotero sign-in changed. Try again.", zotero_sign_in_unavailable: "Zotero sign-in is unavailable here. Connect Zotero in Library, then try again.", mendeley_sign_in_unavailable: "Mendeley sign-in is unavailable here. Connect Mendeley in Library, then try again.", invalid_custom_url: "Enter a public HTTPS MCP endpoint without credentials or query parameters.", invalid_custom_tools: "Select up to eight tools when adding this server.", invalid_tool_selection: "Choose tools that are available on this connection.", invalid_custom_key: "Enter a valid token or API key for this server.", custom_server_rejected: "Check the server URL and its authentication settings, then try again.", custom_server_unavailable: "Private custom servers are unavailable for this integration.", custom_server_exists: "You already added this server.", custom_server_limit: "Disconnect a custom server before adding another.", custom_sync_failed: "Could not sync the server. Check its settings or disconnect it and add it again.", connection_prompt_expired: "The answer is no longer waiting for this connection.", toolkit_not_supported: "This connector does not support the available sign-in method." };
class v extends Error {
  constructor(t, n) {
    super($[n] ?? "Could not update the connection. Try again."), this.status = t, this.code = n;
  }
}
async function a(e, t = "GET", n, s) {
  const o = await fetch(`${z}/api/reader-connections${e}`, { method: t, credentials: "include", headers: n ? { "Content-Type": "application/json" } : void 0, body: n ? JSON.stringify(n) : void 0, signal: s });
  if (!o.ok) {
    const i = await o.json().catch(() => ({}));
    throw new v(o.status, i.code);
  }
  return o.status === 204 ? void 0 : o.json();
}
async function U(e) {
  try {
    return (await a("/catalogue", "GET", void 0, e)).toolkits;
  } catch (t) {
    if (t instanceof v && t.status === 404) return null;
    throw t;
  }
}
async function q(e) {
  return (await a("", "GET", void 0, e)).connections;
}
async function D(e, t, n) {
  const s = new URLSearchParams({ q: e });
  t && s.set("cursor", t);
  try {
    return await a(`/catalogue/search?${s}`, "GET", void 0, n);
  } catch (o) {
    if (!(o instanceof v) || o.status !== 404) throw o;
    const i = await U(n);
    if (!i) throw o;
    return { toolkits: i.filter((p) => p.name.toLowerCase().includes(e.toLowerCase())), next_cursor: null };
  }
}
function I(e) {
  return a("/authorize", "POST", { toolkit: e });
}
function M(e, t) {
  return a("/tool-requests", "POST", { name: e, purpose: t });
}
async function N(e, t) {
  try {
    return (await a(`/${encodeURIComponent(e)}`, "GET", void 0, t)).connection;
  } catch (n) {
    if (n instanceof v && n.status === 404) return null;
    throw n;
  }
}
function O(e, t) {
  return a(`/${encodeURIComponent(e)}`, "PATCH", { enabled: t });
}
function Y(e) {
  return a(`/${encodeURIComponent(e)}`, "DELETE");
}
function H(e) {
  return a("/custom", "POST", e);
}
function J(e, t) {
  return a(`/${encodeURIComponent(e)}/reconnect`, "POST", { api_key: t });
}
async function W(e, t) {
  return (await a(`/${encodeURIComponent(e)}/tools`, "GET", void 0, t)).tools;
}
function F(e, t) {
  return a(`/${encodeURIComponent(e)}/tools`, "PUT", { tools: t });
}
function K(e) {
  return a(`/${encodeURIComponent(e)}/tools/sync`, "POST", {});
}
function Q(e, t) {
  return a(`/requests/${encodeURIComponent(e)}/dismiss`, "POST", t);
}
async function V(e, t) {
  try {
    return await a(`/requests/${encodeURIComponent(e)}/ready`, "POST", { catalogue: true }, t), true;
  } catch (n) {
    if (n instanceof v && [403, 404].includes(n.status)) return false;
    throw n;
  }
}
function X(e) {
  if (typeof e != "object" || e === null) return null;
  const { toolkit: t, request_id: n, name: s } = e;
  return typeof t == "string" && /^[a-z][a-z0-9_-]{0,79}$/.test(t) && typeof n == "string" && /^[a-f0-9]{32}$/.test(n) ? { toolkit: t, request_id: n, ...typeof s == "string" && s.length <= 80 ? { name: s } : {} } : null;
}
function L() {
  let e = null;
  try {
    if (e = window.open("", "_blank"), !e) return null;
    e.opener = null;
    const t = e.document.createElement("meta");
    return t.name = "referrer", t.content = "no-referrer", e.document.head.append(t), e.document.title = "Opening sign-in", e.document.body.textContent = "Opening sign-in\u2026", e;
  } catch {
    return e?.close(), null;
  }
}
function G({ authorization: e, onSettlement: t, className: n }) {
  const [s, o] = h.useState(""), { connection: i, authorization_url: p } = e, y = i.id;
  return h.useEffect(() => {
    const d = new AbortController();
    let f;
    const g = async () => {
      try {
        const l = await N(y, d.signal);
        if (d.signal.aborted) return;
        if (l?.state === "pending") {
          o(""), f = setTimeout(g, 1500);
          return;
        }
        t(l);
      } catch (l) {
        if (d.signal.aborted) return;
        o(l instanceof Error ? l.message : "Could not check sign-in."), f = setTimeout(g, 3e3);
      }
    };
    return f = setTimeout(g, 1500), () => {
      d.abort(), clearTimeout(f);
    };
  }, [y, t]), c.jsxs("div", { className: E("flex min-w-0 flex-wrap items-center gap-2", n), children: [c.jsx(R, { asChild: true, size: "sm", children: c.jsx("a", { href: p ?? void 0, target: "_blank", rel: "noopener noreferrer", children: "Open sign-in" }) }), s ? c.jsx("span", { role: "alert", className: "min-w-0 break-words text-xs text-red-700", children: s }) : c.jsx("span", { role: "status", className: "text-xs text-[var(--text-secondary)]", children: "Waiting for sign-in" })] });
}
function ee({ toolkit: e, onConnected: t, onConnectionChange: n, buttonLabel: s = "Connect", iconOnly: o = false, inConnectorRow: i = false, allowEnable: p = false, begin: y }) {
  const [d, f] = h.useState(null), [g, l] = h.useState(false), [b, _] = h.useState(""), [m, C] = h.useState(null), w = h.useRef(null), T = (r) => {
    n?.(r), r?.state === "connected" || !p && r?.state === "select_tools" ? t(r) : p && r?.state === "disabled" ? C(r) : r?.state === "select_tools" ? _("Select tools in Connections before continuing.") : _(r?.state === "denied" ? "Sign-in didn't complete." : "This connection is unavailable. Try again.");
  };
  if (d) return c.jsx(G, { authorization: d, className: i ? "order-last col-span-full" : void 0, onSettlement: (r) => {
    f(null), w.current?.close(), w.current = null, T(r);
  } });
  const k = async () => {
    const r = m ? null : L();
    _(""), l(true);
    try {
      if (m) {
        await O(m.id, true), C(null);
        const P = await q();
        T(P.find((S) => S.toolkit === e) ?? null);
        return;
      }
      const u = await (y ? y() : I(e));
      if (!u.authorization_url) {
        r?.close(), T(u.connection);
        return;
      }
      if (f(u), n?.(u.connection), r && !r.closed) try {
        r.location.replace(u.authorization_url), w.current = r;
      } catch {
        r.close();
      }
    } catch (u) {
      r?.close(), C(null), _(u instanceof Error ? u.message : "Could not start sign-in.");
    } finally {
      l(false);
    }
  }, x = m ? `Enable ${m.name}` : s;
  return c.jsxs("div", { className: i ? "contents" : "flex flex-wrap items-center gap-2", children: [c.jsx(R, { type: "button", size: o ? "icon" : "sm", variant: o ? "ghost" : "default", "aria-label": o ? x : void 0, title: o ? x : void 0, onClick: k, disabled: g, className: o ? "h-8 w-8 text-[var(--sidebar-text-primary)]" : void 0, children: o ? c.jsx(j, { size: 18, "aria-hidden": "true" }) : g ? m ? "Enabling\u2026" : "Starting\u2026" : b && !m ? "Try again" : x }), b && c.jsx("span", { role: "alert", className: E("min-w-0 break-words text-xs text-red-700", i && "order-last col-span-full"), children: b })] });
}
export { ee as R, V as a, G as b, F as c, Q as d, H as e, M as f, D as g, q as h, v as i, O as j, Y as k, W as l, U as m, X as p, J as r, K as s };
