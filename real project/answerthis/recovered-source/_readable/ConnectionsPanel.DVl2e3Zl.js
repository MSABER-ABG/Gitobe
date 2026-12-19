import { j as e, B as y, I as T, C as ge, D as pe, e as ve, g as je, h as Ce, A as ye, bj as Se } from "./index.B4KJdnIm.js";
import { r as a, bA as Ne, s as we, az as ke } from "./utils.B3KshGJL.js";
import { D as Re, a as Ee, b as Te, c as U } from "./dropdown-menu.CmGA4bIr.js";
import { R as W, r as se, l as Le, b as _e, s as ze, c as Ae, e as Ie, f as Pe, g as ae, h as qe, i as De, j as Me, k as Oe } from "./ReaderAuthorize.Dutvh10t.js";
import { S as Be, a as $e, b as Fe, c as Ve, d as B } from "./select.DdhLulEy.js";
import { T as Ke } from "./textarea.BopR_LSz.js";
const Ue = /^[a-z][a-z0-9_-]{0,79}$/, We = /^https:\/\/(?:logos\.composio\.dev\/api|assets\.composio\.dev\/logos)\/[a-zA-Z0-9_.-]{1,160}$/;
function re({ toolkit: s, logoUrl: i, custom: l = false }) {
  const [x, h] = a.useState(), o = !l && !s.startsWith("custom_") && Ue.test(s), d = o ? `https://logos.composio.dev/api/${s}` : "", u = (s === "zotero" || s === "mendeley" ? `/img/${s}.png` : "") || (i && We.test(i) ? i : d), c = o ? u : "";
  return c && x !== c ? e.jsx("img", { src: c, alt: "", className: "h-5 w-5 shrink-0 rounded-sm object-contain", referrerPolicy: "no-referrer", onError: () => h(c) }) : e.jsx(Ne, { "aria-hidden": "true", className: "h-5 w-5 shrink-0 text-[var(--text-secondary)]" });
}
const $ = (s) => s === "api_key" || s === "bearer";
function Ge({ onChange: s }) {
  const [i, l] = a.useState(""), [x, h] = a.useState(""), [o, d] = a.useState("none"), [m, u] = a.useState(""), [c, v] = a.useState(""), [p, f] = a.useState(false), [b, j] = a.useState(""), [E, L] = a.useState(null), _ = async () => {
    f(true), j("");
    try {
      const r = await Ie({ name: i.trim(), url: x.trim(), auth_mode: o, api_key: $(o) ? m.trim() : void 0, discovery_url: o === "oauth" ? c.trim() : void 0 });
      r.authorization_url ? L(r) : s();
    } catch (r) {
      j(r instanceof Error ? r.message : "Could not add this server.");
    } finally {
      u(""), f(false);
    }
  };
  return E ? e.jsx(_e, { authorization: E, onSettlement: s }) : e.jsxs("div", { className: "mt-3 space-y-2", children: [e.jsx(T, { value: i, onChange: (r) => l(r.target.value), "aria-label": "Server name", placeholder: "Server name", maxLength: 80 }), e.jsx(T, { value: x, onChange: (r) => h(r.target.value), type: "url", "aria-label": "Server URL", placeholder: "Public HTTPS MCP URL", maxLength: 2048 }), e.jsxs(Be, { value: o, onValueChange: (r) => {
    d(r), u("");
  }, children: [e.jsx($e, { "aria-label": "Server authentication", children: e.jsx(Fe, {}) }), e.jsxs(Ve, { children: [e.jsx(B, { value: "none", children: "No authentication" }), e.jsx(B, { value: "bearer", children: "Bearer token" }), e.jsx(B, { value: "api_key", children: "API key (X-API-Key)" }), e.jsx(B, { value: "oauth", children: "OAuth (dynamic registration)" })] })] }), $(o) && e.jsx(T, { value: m, onChange: (r) => u(r.target.value), type: "password", autoComplete: "off", "aria-label": "Server credential", placeholder: o === "bearer" ? "Bearer token" : "API key", maxLength: 4096 }), o === "oauth" && e.jsx(T, { value: c, onChange: (r) => v(r.target.value), type: "url", "aria-label": "OAuth discovery URL", placeholder: "HTTPS authorization server metadata URL", maxLength: 2048 }), b && e.jsx("p", { role: "alert", className: "text-xs text-red-700", children: b }), e.jsx(y, { type: "button", size: "sm", onClick: () => void _(), disabled: p || !i.trim() || !x.trim() || $(o) && !m.trim() || o === "oauth" && !c.trim(), children: "Add server" })] });
}
function He({ connection: s, onChange: i, onConnectionChange: l }) {
  const [x, h] = a.useState(""), [o, d] = a.useState(false), [m, u] = a.useState(""), [c, v] = a.useState(false), p = s.state === "connected" || s.state === "select_tools";
  return s.auth_mode === "oauth" ? p ? null : e.jsx(W, { toolkit: s.toolkit, buttonLabel: "Reconnect", onConnected: i, onConnectionChange: l, begin: () => se(s.id) }) : $(s.auth_mode) ? p && !c ? e.jsx(y, { type: "button", size: "sm", variant: "outline", onClick: () => v(true), children: "Replace credential" }) : e.jsxs("div", { className: "space-y-2", children: [e.jsx(T, { value: x, onChange: (f) => h(f.target.value), type: "password", autoComplete: "off", "aria-label": "New server credential", maxLength: 4096 }), m && e.jsx("p", { role: "alert", className: "text-xs text-red-700", children: m }), e.jsx(y, { type: "button", size: "sm", disabled: o || !x.trim(), onClick: async () => {
    d(true), u("");
    try {
      await se(s.id, x.trim()), v(false), i();
    } catch (f) {
      u(f instanceof Error ? f.message : "Could not reconnect this server.");
    } finally {
      h(""), d(false);
    }
  }, children: p ? "Save credential" : "Reconnect" }), p && e.jsx(y, { type: "button", size: "sm", variant: "ghost", disabled: o, onClick: () => {
    h(""), u(""), v(false);
  }, children: "Cancel" })] }) : null;
}
function Ye({ connection: s, onChange: i }) {
  const [l, x] = a.useState(null), [h, o] = a.useState(s.tools), [d, m] = a.useState(false), [u, c] = a.useState(""), [v, p] = a.useState(0), [f, b] = a.useState(""), j = s.id, E = new Set(h);
  a.useEffect(() => {
    const r = new AbortController();
    return Le(j, r.signal).then((C) => {
      r.signal.aborted || (x(C), o((w) => w.filter((k) => C.includes(k))));
    }).catch((C) => {
      r.signal.aborted || c(C instanceof Error ? C.message : "Could not load tools.");
    }), () => r.abort();
  }, [j, v]);
  const L = async () => {
    m(true), c("");
    try {
      await Ae(j, h), i();
    } catch (r) {
      c(r instanceof Error ? r.message : "Could not save tools.");
    } finally {
      m(false);
    }
  }, _ = async () => {
    m(true), c("");
    try {
      s.custom && await ze(j), p((r) => r + 1);
    } catch (r) {
      c(r instanceof Error ? r.message : "Could not sync this server.");
    } finally {
      m(false);
    }
  };
  return e.jsxs("div", { className: "space-y-2", children: [l === null && !u && e.jsx("p", { role: "status", className: "text-xs", children: "Loading tools\u2026" }), l?.length === 0 && e.jsx("p", { className: "text-xs", children: "Tools are still syncing. Refresh to check again." }), u && e.jsx("p", { role: "alert", className: "text-xs text-red-700", children: u }), (l !== null || u) && e.jsx(y, { type: "button", variant: "outline", size: "sm", disabled: d, onClick: () => void _(), children: "Refresh tools" }), l && l.length > 0 && e.jsxs(e.Fragment, { children: [e.jsx("p", { className: "text-xs", children: "Selected tools can be used in your answers, including tools that change data." }), e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("input", { "aria-label": "Filter tools", className: "min-w-0 flex-1 rounded border px-2 py-1 text-sm", value: f, onChange: (r) => b(r.target.value), placeholder: "Filter tools" }), e.jsx(y, { type: "button", variant: "outline", size: "sm", disabled: d || E.size === l.length, onClick: () => o(l), children: "Select all tools" })] }), e.jsx("ul", { className: "max-h-40 space-y-1 overflow-auto text-xs", children: l.filter((r) => r.toLowerCase().includes(f.toLowerCase().trim())).map((r) => e.jsx("li", { children: e.jsxs("label", { className: "flex items-center gap-2 break-all", children: [e.jsx(ge, { checked: E.has(r), disabled: d, onCheckedChange: (C) => o((w) => C ? [...w, r] : w.filter((k) => k !== r)) }), r] }) }, r)) }), e.jsx(y, { type: "button", size: "sm", disabled: d || h.length === 0, onClick: () => void L(), children: "Save tools" })] })] });
}
function Ze({ toolName: s, onClose: i }) {
  const [l, x] = a.useState(s), [h, o] = a.useState(""), [d, m] = a.useState(false), [u, c] = a.useState(""), v = a.useId(), p = a.useId();
  async function f(b) {
    if (b.preventDefault(), !(!l.trim() || d)) {
      m(true), c("");
      try {
        await Pe(l.trim(), h.trim()), ye.success("Request received"), i();
      } catch (j) {
        c(j instanceof Error ? j.message : "Could not send the request. Try again.");
      } finally {
        m(false);
      }
    }
  }
  return e.jsx(pe, { open: true, onOpenChange: (b) => {
    !b && !d && i();
  }, children: e.jsx(ve, { showCloseButton: false, overlayClassName: "bg-black/40 backdrop-blur-sm", className: "max-w-[535px] gap-0 rounded-2xl px-4 py-6 font-Geist text-[var(--sidebar-text-primary)]", children: e.jsxs("form", { onSubmit: f, className: "flex flex-col gap-6", children: [e.jsxs("div", { className: "space-y-2", children: [e.jsx(je, { className: "text-xl", children: "Request a tool" }), e.jsx(Ce, { className: "text-[var(--sidebar-text-nav)]", children: "We read every request. You\u2019ll get an email when it\u2019s ready." })] }), e.jsxs("label", { htmlFor: v, className: "flex flex-col gap-2 text-sm text-[var(--sidebar-text-nav)]", children: ["Tool name", e.jsx(T, { id: v, value: l, onChange: (b) => x(b.target.value), required: true, maxLength: 80 })] }), e.jsxs("label", { htmlFor: p, className: "flex flex-col gap-2 text-sm text-[var(--sidebar-text-nav)]", children: ["What would you use it for? (optional)", e.jsx(Ke, { id: p, value: h, onChange: (b) => o(b.target.value), maxLength: 1e3, className: "min-h-[103px]" })] }), u && e.jsx("div", { role: "alert", className: "text-sm text-red-700", children: u }), e.jsxs("div", { className: "flex justify-end gap-2", children: [e.jsx(y, { type: "button", variant: "outline", disabled: d, onClick: i, children: "Cancel" }), e.jsx(y, { type: "submit", disabled: d || !l.trim(), children: d ? "Sending\u2026" : "Send request" })] })] }) }) });
}
const Xe = { connected: "Connected", disabled: "Disabled", pending: "Sign-in pending", denied: "Sign-in declined", expired: "Sign-in expired", select_tools: "Choose tools to finish setup" }, ne = "mb-2 text-sm font-medium text-[var(--sidebar-text-nav)]", G = "grid min-h-10 min-w-0 items-center gap-2 text-sm", le = `${G} min-h-[60px] px-4 py-2`, oe = "divide-y divide-[var(--border-light)] overflow-hidden rounded-xl border border-[var(--border-light)]", ie = "flex min-w-0 flex-1 items-center gap-2", Je = 6, Qe = 16;
function ce(s, i) {
  return s.connectable !== false && !i.has(s.id);
}
function ot({ userId: s }) {
  const [i, l] = a.useState(null);
  return e.jsxs(e.Fragment, { children: [e.jsx(et, { settings: true, onRequest: l }, s), i !== null && e.jsx(Ze, { toolName: i, onClose: () => l(null) })] });
}
function et({ settings: s = false, onManage: i, onRequest: l }) {
  const [x, h] = a.useState([]), [o, d] = a.useState(""), [m, u] = a.useState(0), [c, v] = a.useState(false), [p, f] = a.useState(""), [b, j] = a.useState(false), [E, L] = a.useState(null), [_, r] = a.useState([]), [C, w] = a.useState(null), [k, A] = a.useState(true), [H, P] = a.useState(false), [Y, de] = a.useState(false), [ue, F] = a.useState(null), q = a.useRef(null), D = a.useRef(null), S = o.trim();
  a.useEffect(() => {
    const t = new AbortController();
    q.current = t, A(true), P(false);
    const n = setTimeout(() => {
      ae(S, null, t.signal).then((g) => {
        t.signal.aborted || (r(Array.from(new Map(g.toolkits.map((N) => [N.id, N])).values())), w(g.next_cursor));
      }).catch(() => {
        t.signal.aborted || P(true);
      }).finally(() => {
        t.signal.aborted || A(false);
      });
    }, S ? 250 : 0);
    return () => {
      clearTimeout(n), q.current?.abort();
    };
  }, [S]), a.useEffect(() => {
    const t = new AbortController();
    return D.current = t, qe(t.signal).then((n) => {
      t.signal.aborted || h(n);
    }).catch((n) => {
      t.signal.aborted || f(n instanceof Error ? n.message : "Could not load connections.");
    }).finally(() => {
      t.signal.aborted || de(true), D.current === t && (D.current = null);
    }), () => t.abort();
  }, [m]);
  const R = a.useCallback(() => u((t) => t + 1), []);
  function Z(t) {
    const n = D.current;
    n?.abort(), t && h((g) => g.map((N) => N.toolkit === t.toolkit ? t : N)), (!t || n) && R();
  }
  async function X(t) {
    v(true), f("");
    try {
      await t(), R();
    } catch (n) {
      n instanceof De && n.code === "zotero_reauthorization_required" && R(), f(n instanceof Error ? n.message : "Could not update the connection.");
    } finally {
      v(false);
    }
  }
  const he = (t) => t.toLowerCase().includes(S.toLowerCase()), V = x.filter((t) => he(t.name)), J = new Set(x.map((t) => t.toolkit)), z = _.filter((t) => ce(t, J)), me = ue ?? (s || S ? z.length : Je), M = z.slice(0, me), xe = !!C || z.length > M.length, fe = !!S && Y && !H && !k && !C && !V.length && !z.length;
  function Q(t) {
    X(() => Me(t.id, t.state === "disabled"));
  }
  function be(t) {
    L((n) => n === t ? null : t);
  }
  async function ee() {
    const t = M.length + Qe;
    if (!s && (z.length >= t || !C)) {
      F(t);
      return;
    }
    const n = new AbortController();
    q.current = n, A(true), P(false);
    let g = C, N = z.length;
    const K = new Map(_.map((I) => [I.id, I])), te = /* @__PURE__ */ new Set();
    try {
      for (; g && (s || N < t); ) {
        te.add(g);
        const I = await ae(S, g, n.signal);
        if (n.signal.aborted) return;
        for (const O of I.toolkits) K.has(O.id) || (K.set(O.id, O), ce(O, J) && N++);
        if (g = I.next_cursor, g && te.has(g)) throw new Error("Repeated connector cursor");
        if (s) break;
      }
      r(Array.from(K.values())), w(g), s || F(t);
    } catch {
      n.signal.aborted || P(true);
    } finally {
      n.signal.aborted || A(false);
    }
  }
  return e.jsxs("div", { className: "space-y-4 font-Geist text-[var(--sidebar-text-primary)]", children: [e.jsxs("div", { className: "relative", children: [e.jsx(we, { size: 16, className: "pointer-events-none absolute left-3 top-2.5 text-[var(--sidebar-text-icon)]", "aria-hidden": "true" }), e.jsx(T, { value: o, onChange: (t) => {
    const n = t.target.value;
    d(n), n.trim() !== S && (q.current?.abort(), w(null), r([]), F(null), A(true));
  }, placeholder: s ? "Search tools" : "Search connections", "aria-label": s ? "Search tools" : "Search connections", maxLength: 80, className: "h-9 rounded-lg border-[var(--border-chrome)] pl-9 text-sm" })] }), p && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: p }), V.length > 0 && e.jsxs("section", { "aria-label": s ? "Connected" : "Your connections", children: [e.jsx("h3", { className: ne, children: s ? "Connected" : "Your connections" }), e.jsx("ul", { className: s ? oe : "", children: V.map((t) => {
    const n = t.state === "connected" || t.state === "disabled", g = t.state === "connected" || t.state === "select_tools", N = E === t.id;
    return e.jsxs("li", { children: [e.jsxs("div", { className: s ? `${le} grid-cols-[minmax(0,1fr)_auto_auto]` : `${G} grid-cols-[minmax(0,1fr)_auto]`, children: [e.jsxs("div", { className: ie, children: [e.jsx("span", { className: "grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[var(--sidebar-hover-bg)]", children: e.jsx(re, { toolkit: t.toolkit, custom: t.custom }) }), e.jsxs("div", { className: "min-w-0", children: [e.jsx("span", { className: "block truncate font-medium", children: t.name }), (s || !n) && e.jsxs("span", { className: `text-xs ${t.state === "expired" ? "text-red-700" : "text-[var(--sidebar-text-nav)]"}`, children: [t.state === "connected" && e.jsx("span", { className: "mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-600", "aria-hidden": "true" }), Xe[t.state], s && t.tools.length > 0 && e.jsxs(e.Fragment, { children: [" ", "\xB7 ", e.jsxs("span", { children: ["Tools (", t.tools.length, ")"] })] })] })] })] }), !s && n && e.jsx(Se, { checked: t.state === "connected", disabled: c, onCheckedChange: () => Q(t), "aria-label": `Enable ${t.name} in AnswerThis`, className: "data-[state=checked]:bg-[var(--accent-primary)]" }), !t.custom && !n && !g && e.jsx(W, { toolkit: t.toolkit, inConnectorRow: true, buttonLabel: "Reconnect", onConnected: R, onConnectionChange: Z }), s && e.jsxs(Re, { children: [e.jsx(Ee, { asChild: true, children: e.jsx(y, { size: "icon", variant: "ghost", className: "col-start-3 row-start-1", "aria-label": `Manage ${t.name}`, disabled: c, children: e.jsx(ke, { size: 18, className: "rotate-90", "aria-hidden": "true" }) }) }), e.jsxs(Te, { align: "end", className: "z-[100002] w-52", children: [g && e.jsx(U, { onSelect: () => be(t.id), children: t.tools.length ? "Edit tools" : "Choose tools" }), n && e.jsx(U, { onSelect: () => Q(t), children: t.state === "disabled" ? "Turn on" : "Turn off" }), e.jsx(U, { className: "text-red-700", onSelect: () => void X(() => Oe(t.id)), children: "Disconnect" })] })] })] }), s && e.jsxs("div", { className: "px-4 empty:hidden", children: [t.custom && t.state !== "disabled" && e.jsx(He, { connection: t, onChange: R, onConnectionChange: Z }), N && e.jsx(Ye, { connection: t, onChange: () => {
      L(null), R();
    } })] })] }, t.toolkit);
  }) })] }), M.length > 0 && e.jsxs("section", { className: s ? "" : "border-t border-[var(--border-light)] pt-3", children: [e.jsx("h3", { className: ne, children: s ? "Add more" : "More connectors" }), e.jsx("ul", { className: s ? oe : "", children: M.map((t) => e.jsxs("li", { className: `${s ? le : G} grid-cols-[minmax(0,1fr)_auto]`, children: [e.jsxs("span", { className: ie, children: [e.jsx("span", { className: "grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[var(--sidebar-hover-bg)]", children: e.jsx(re, { toolkit: t.id, logoUrl: t.logo_url }) }), e.jsx("span", { className: "truncate font-medium", children: t.name })] }), e.jsx(W, { toolkit: t.id, inConnectorRow: true, iconOnly: !s, buttonLabel: s ? "Connect" : `Connect ${t.name}`, onConnected: R })] }, t.id)) })] }), k && e.jsx("p", { role: "status", className: "text-xs text-[var(--sidebar-text-nav)]", children: "Searching connections\u2026" }), H && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: "Could not search connectors." }), fe && e.jsxs("div", { className: "flex flex-col items-center gap-3 py-4 text-center text-sm", children: [e.jsxs("p", { className: "font-semibold", children: ["No tool called \u201C", S, "\u201D yet"] }), e.jsx("p", { className: "text-[var(--sidebar-text-nav)]", children: "Tell us you need it and we\u2019ll let you know when it\u2019s ready." }), e.jsxs(y, { size: "sm", variant: "outline", onClick: () => l(S), children: ["Request ", S] })] }), s ? e.jsxs("div", { className: "border-t border-[var(--border-light)] pt-3", children: [e.jsx(y, { size: "sm", variant: "outline", "aria-expanded": b, onClick: () => j((t) => !t), children: "Add custom MCP server" }), b && e.jsx(Ge, { onChange: () => {
    j(false), R();
  } }), C && e.jsx(y, { size: "sm", variant: "ghost", disabled: k, onClick: ee, children: "More connectors" })] }) : e.jsxs("footer", { className: "flex items-center justify-between gap-2 border-t border-[var(--border-light)] pt-2 text-[13px]", children: [xe && e.jsx("button", { type: "button", className: "rounded px-1 py-1 text-[var(--sidebar-text-nav)] hover:underline disabled:no-underline", onClick: ee, disabled: k || !Y, children: "More connectors" }), e.jsx("button", { type: "button", className: "ml-auto rounded px-1 py-1 font-semibold hover:underline", onClick: i, children: "Manage" })] })] });
}
export { ot as C, Ze as R, et as a };
