import { eJ as Z, hP as ke, dT as m, eF as R, b as re, a as D, y as v, A as ve, j as n, D as ie, e as ce, f as Ne, g as oe, h as le, B as g, hQ as Te, bY as Ee } from "./index.B4KJdnIm.js";
import { r as l, L as O, I as Se, o as de, d as _e } from "./utils.B3KshGJL.js";
import { s as ue, f as Pe } from "./onboardingSession.BvFeQ556.js";
import { c as he } from "./copyText.Ci7iuZoE.js";
import { s as k, i as pe, j as fe, g as A } from "./settingsStyles.CoYZhVn6.js";
const me = (e) => `chatgpt-connected:${e}`, q = (e) => `chatgpt-default-pending:${e}`;
function xe(e) {
  try {
    sessionStorage.removeItem(q(e));
  } catch {
  }
}
function Ae(e) {
  try {
    return sessionStorage.getItem(q(e)) === "1";
  } catch {
    return false;
  }
}
function De(e) {
  try {
    sessionStorage.setItem(q(e), "1");
  } catch {
  }
  window.dispatchEvent(new Event(me(e), { cancelable: true }));
}
function pn(e, s, t = false) {
  l.useEffect(() => {
    if (e == null) return;
    const r = me(e), i = (c) => {
      t && c?.defaultPrevented || s() === true && (c?.preventDefault(), xe(e));
    };
    return window.addEventListener(r, i), t && Ae(e) && i(), () => window.removeEventListener(r, i);
  }, [e, s, t]);
}
const I = (e) => `chatgpt-disconnected:${e}`;
function fn(e) {
  try {
    return sessionStorage.getItem(I(e));
  } catch {
    return null;
  }
}
function Ge(e) {
  xe(e);
  const s = I(e);
  try {
    sessionStorage.setItem(s, crypto.randomUUID());
  } catch {
  }
  window.dispatchEvent(new Event(s));
}
function Re(e, s) {
  l.useEffect(() => {
    if (e == null || e === "") return;
    const t = I(e);
    return window.addEventListener(t, s), () => window.removeEventListener(t, s);
  }, [e, s]);
}
function mn(e) {
  const [s, t] = l.useState(Z);
  return Re(e, () => {
    s.provider === "chatgpt" && t(Z);
  }), [s, t];
}
class C extends Error {
  constructor(s, t = null) {
    super(`ChatGPT connect request failed (${s})`), this.status = s, this.code = t;
  }
}
async function S(e, s = "GET") {
  let t;
  try {
    t = await fetch(`${ue}/api/chatgpt${e}`, { method: s, credentials: "include", cache: "no-store" });
  } catch {
    throw new C(0);
  }
  const r = await t.json().catch(() => null);
  if (!t.ok) throw new C(t.status, r?.code);
  return r;
}
async function K() {
  try {
    return await S("/connection");
  } catch (e) {
    if (e instanceof C && e.status === 404) return null;
    throw e;
  }
}
const Fe = () => S("/connect/start", "POST"), Le = () => S("/connect/poll", "POST"), Me = () => S("/connect/cancel", "POST"), Oe = () => S("/connection", "DELETE");
async function xn(e, s, t) {
  if (!ke(s, t)) return false;
  const r = ["chatgpt-connection", e], i = m.getQueryData(r);
  if (i === void 0 || i?.status === "active") return true;
  const c = R();
  try {
    const u = await m.fetchQuery({ queryKey: r, queryFn: K, staleTime: 0, retry: false });
    return c === R() && u?.status === "active";
  } catch {
    return c === R();
  }
}
async function qe(e, s) {
  const t = ["chatgpt-connection", e];
  await m.cancelQueries({ queryKey: t }), m.setQueryData(t, s), Ge(e);
}
function yn(e, s) {
  const t = e && s != null, { data: r, isFetching: i, refetch: c } = re({ queryKey: ["chatgpt-connection", s], queryFn: K, enabled: t, staleTime: 0, retry: false }, m);
  return { connection: t ? r : void 0, checking: t && i, refresh: () => {
    t && c({ cancelRefetch: false });
  } };
}
const ee = "The code expired before it was approved. Connect again to get a new one.", Ie = "The sign-in was not approved. Connect again to try once more.", ye = "Too many tries. Wait 15 minutes and try again.", Ke = 15 * 60 * 1e3, $e = 3, ze = 2;
function F(e) {
  return e instanceof C ? e.status === 0 ? "Could not reach AnswerThis. Check your connection and try again." : e.code === "rate_limited" ? ye : e.code === "device_login_unavailable" ? "OpenAI\u2019s device code sign-in is not available right now. Try again later." : e.code === "storage_unavailable" ? "ChatGPT sign-in is unavailable on AnswerThis right now. Try again later." : "Could not reach OpenAI. Please try again." : "Something went wrong. Please try again.";
}
const j = (e = null) => ({ kind: "notConnected", busy: false, error: e }), ne = (e, s, t) => ({ kind: "waiting", reconnect: t, code: e?.user_code ?? null, url: e?.verification_url ?? null, delaySeconds: Math.max(s, 1), attempt: 0, failures: 0, busy: false });
function Qe(e, s) {
  switch (s.type) {
    case "loaded": {
      const t = s.connection;
      if (!t) return { kind: "hidden" };
      if (t.status === "active") return { kind: "connected", planType: t.plan_type, busy: false, error: null, confirming: false };
      if (t.status === "needs_reconnect") return { kind: "needsReconnect", busy: false, error: null, confirming: false };
      if (t.status === "pending") {
        if (e.kind === "waiting") return e;
        const r = t.plan_type != null;
        return ne(null, ze, r);
      }
      return j();
    }
    case "busy":
      return "busy" in e ? "error" in e ? { ...e, busy: true, error: null } : { ...e, busy: true } : e;
    case "started":
      return ne(s.login, s.login.interval, e.kind === "needsReconnect");
    case "polled": {
      if (e.kind !== "waiting") return e;
      const { status: t, retry_after: r } = s.poll;
      return t === "connected" ? { kind: "connected", planType: null, busy: false, error: null, confirming: false } : t === "expired" ? j(ee) : t === "denied" ? j(Ie) : { ...e, delaySeconds: Math.max(r ?? e.delaySeconds, 1), attempt: e.attempt + 1, failures: 0 };
    }
    case "failed": {
      const { error: t } = s;
      return t instanceof C && t.status === 404 ? { kind: "hidden" } : e.kind === "waiting" ? t instanceof C && t.status === 409 ? j(ee) : { ...e, attempt: e.attempt + 1, failures: e.failures + 1, busy: false } : "busy" in e ? { ...e, busy: false, error: F(t) } : e;
    }
    case "startFailed": {
      const { error: t } = s;
      return t instanceof C && t.status === 404 ? { kind: "hidden" } : e.kind === "needsReconnect" ? { ...e, busy: false, error: F(t) } : j(F(t));
    }
    case "cancelled":
      return e.kind === "waiting" ? j() : e;
    case "disconnected":
      return j();
    case "confirmDisconnect":
      return e.kind === "connected" || e.kind === "needsReconnect" ? { ...e, confirming: s.confirming, error: null } : e;
  }
}
const Ue = { promax: "Pro Max", free: "Free", go: "Go", plus: "Plus", pro: "Pro", prolite: "Pro Lite", team: "Team", business: "Business", enterprise: "Enterprise", edu: "Edu" }, Be = (e) => {
  if (!e) return null;
  const s = e.toLowerCase();
  return Ue[s] ?? e.charAt(0).toUpperCase() + e.slice(1);
}, We = (e) => e?.toLowerCase() === "free", Ye = "This uses OpenAI\u2019s Codex sign-in. OpenAI has not approved AnswerThis for it, so it can stop working at any time.", He = { notConnected: { label: "Not connected", className: "border-neutral-200 bg-neutral-100 text-neutral-600" }, waiting: { label: "Waiting for approval", className: "border-sky-200 bg-sky-50 text-sky-800" }, connected: { label: "Connected", className: "border-emerald-200 bg-emerald-50 text-emerald-700" }, needsReconnect: { label: "Needs reconnect", className: "border-amber-200 bg-amber-50 text-amber-800" } };
function Je({ kind: e }) {
  const s = He[e];
  return s ? n.jsx("span", { className: v("rounded-full border px-2 py-0.5 text-xs font-medium", s.className), children: s.label }) : null;
}
function E({ children: e, tone: s = "error" }) {
  return n.jsx("p", { role: "alert", className: v("w-full rounded-lg border px-3 py-2 text-[13px] leading-relaxed", s === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-amber-200 bg-amber-50 text-amber-900"), children: e });
}
function L({ n: e, children: s }) {
  return n.jsxs("li", { className: "flex min-w-0 gap-3", children: [n.jsx("span", { "aria-hidden": true, className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5F6F7] text-xs font-semibold text-black", children: e }), n.jsx("div", { className: "flex min-w-0 flex-1 flex-col items-start gap-2", children: s })] });
}
function te({ failures: e, inDialog: s }) {
  return n.jsxs("p", { role: "status", className: v("flex items-center gap-2 text-[13px] text-black", s && "dark:text-neutral-100"), children: [n.jsx(O, { className: "h-4 w-4 shrink-0 animate-spin text-[var(--editor-b300)]", "aria-hidden": true }), e >= $e ? "Cannot reach AnswerThis right now. Still trying\u2026" : s ? "Waiting for approval. Keep this window open." : "Waiting for approval. Keep this page open."] });
}
function gn({ inDialog: e = false, onWaitingChange: s, onConnected: t, onDisconnected: r } = {}) {
  const { user: i, access: c } = D(), u = v("flex flex-col items-start gap-3 text-[13px]", !e && "px-4 py-3"), h = v("leading-relaxed text-[var(--sidebar-text-primary)]", e && "dark:text-neutral-100"), p = v("text-xs leading-relaxed text-[var(--editor-b300)]", e && "dark:text-neutral-400"), [a, o] = l.useReducer(Qe, { kind: "loading" }), [w, f] = l.useState(""), [N, z] = l.useState(false), Q = l.useRef(a.kind);
  l.useEffect(() => {
    Q.current === "waiting" && a.kind === "connected" && (ve.success("ChatGPT connected successfully."), t?.()), Q.current = a.kind;
  }, [a.kind, t]);
  const x = l.useCallback(() => {
    K().then((d) => {
      z(false), o({ type: "loaded", connection: d });
    }, () => {
      z(true), o({ type: "loaded", connection: null });
    });
  }, []);
  l.useEffect(x, [x]);
  const U = a.kind === "waiting" && a.code !== null;
  l.useEffect(() => (s?.(U), () => s?.(false)), [U, s]);
  const B = a.kind === "waiting" && a.reconnect, W = a.kind === "waiting" && !a.busy, be = a.kind === "waiting" ? a.attempt : 0, Y = a.kind === "waiting" ? a.delaySeconds : 0;
  l.useEffect(() => {
    if (!W) return;
    let d = true;
    const je = window.setTimeout(() => {
      Le().then((T) => {
        if (d) {
          if (T.status === "connected" && i?.id != null) {
            const V = ["chatgpt-connection", i.id];
            m.setQueryData(V, { status: "active", plan_type: null }), m.invalidateQueries({ queryKey: V }), B || De(i.id);
          }
          o({ type: "polled", poll: T }), T.status === "connected" && !e && x();
        }
      }, (T) => d && o({ type: "failed", error: T }));
    }, Y * 1e3);
    return () => {
      d = false, window.clearTimeout(je);
    };
  }, [W, B, be, Y, x, e, i?.id]);
  const _ = "error" in a && a.error === ye;
  l.useEffect(() => {
    if (!_) return;
    const d = window.setTimeout(x, Ke);
    return () => window.clearTimeout(d);
  }, [_, x]);
  const G = l.useCallback(async () => {
    o({ type: "busy" }), f("");
    try {
      o({ type: "started", login: await Fe() });
    } catch (d) {
      d instanceof C && d.code === "already_connected" ? x() : o({ type: "startFailed", error: d });
    }
  }, [x]), H = async () => {
    o({ type: "busy" });
    try {
      const d = await Me();
      d.status !== "none" ? o({ type: "loaded", connection: d }) : o({ type: "cancelled" });
    } catch {
      o({ type: "cancelled" });
    }
  }, Ce = async () => {
    o({ type: "busy" });
    try {
      const d = await Oe();
      i?.id != null && d.status === "none" && await qe(i.id, d), o({ type: "disconnected" }), r?.();
    } catch (d) {
      o({ type: "failed", error: d });
    }
  }, we = async (d) => {
    try {
      await he(d), f("Code copied.");
    } catch {
      f("Copy was blocked. Select the code and copy it.");
    }
  };
  if (e && N) return n.jsxs("div", { role: "alert", children: ["Could not load your ChatGPT connection.", " ", n.jsx("button", { type: "button", className: k, onClick: x, children: "Try again" })] });
  if (a.kind === "hidden" || a.kind === "loading") return null;
  const b = !!c?.chatgpt_model;
  if (a.kind === "notConnected" && !b) return null;
  const J = a.kind === "connected" ? Be(a.planType) : null, y = a.kind === "connected" || a.kind === "needsReconnect" ? a : null, P = y?.confirming ?? false, X = () => o({ type: "confirmDisconnect", confirming: true });
  return n.jsxs("section", { "aria-labelledby": e ? void 0 : "chatgpt-connect-title", className: e ? void 0 : pe, children: [!e && n.jsxs("div", { className: fe, children: [n.jsx("h3", { id: "chatgpt-connect-title", children: "ChatGPT plan" }), n.jsx(Je, { kind: a.kind })] }), a.kind === "notConnected" && n.jsxs("div", { className: u, children: [!e && n.jsx("p", { className: h, children: "Choose ChatGPT in the model menu to use your own plan. Normal and Max still use AnswerThis." }), !e && n.jsx("p", { className: p, children: Ye }), a.error && n.jsx(E, { children: a.error }), !_ && n.jsxs("button", { type: "button", className: A, disabled: a.busy, onClick: () => void G(), children: [a.busy && n.jsx(O, { className: "h-4 w-4 animate-spin", "aria-hidden": true }), a.busy ? "Getting a code\u2026" : a.error ? "Try again" : "Connect ChatGPT"] })] }), a.kind === "waiting" && a.code !== null && n.jsxs("div", { className: u, children: [n.jsxs("ol", { className: "flex w-full min-w-0 flex-col gap-4", children: [n.jsxs(L, { n: 1, children: [n.jsx("p", { className: "font-semibold", children: "Enable device code authorization" }), n.jsxs("p", { className: h, children: ["In", " ", n.jsx("a", { href: "https://chatgpt.com/#settings/Security", target: "_blank", rel: "noopener noreferrer", className: "font-medium underline underline-offset-2", children: "ChatGPT Security settings" }), ", turn on device code authorization for Codex."] }), n.jsx("p", { className: p, children: "On Business or Enterprise, ask your admin to enable it in workspace permissions." })] }), n.jsxs(L, { n: 2, children: [n.jsx("p", { className: "font-semibold", children: "Sign in with ChatGPT" }), n.jsxs("a", { href: a.url ?? void 0, target: "_blank", rel: "noopener noreferrer", className: A, children: ["Continue with ChatGPT", n.jsx(Se, { className: "h-4 w-4 shrink-0", "aria-hidden": true }), n.jsx("span", { className: "sr-only", children: "(opens in a new tab)" })] })] }), n.jsxs(L, { n: 3, children: [n.jsx("p", { className: "font-semibold", children: "Enter your verification code" }), n.jsx("p", { className: h, children: "Enter this code only on auth.openai.com, then approve the sign-in." }), n.jsxs("div", { className: "flex max-w-full flex-wrap items-center gap-2", children: [n.jsx("code", { "aria-label": "Your code", className: "break-all rounded-lg border border-[#DFE2E6] bg-[#F5F6F7] px-3 py-1.5 font-Mono text-xl font-semibold tracking-widest text-black", children: a.code }), n.jsxs("button", { type: "button", className: k, onClick: () => void we(a.code ?? ""), children: [n.jsx(de, { className: "h-4 w-4", "aria-hidden": true }), "Copy code"] })] }), w && n.jsx("p", { role: "status", className: p, children: w })] })] }), n.jsx(te, { failures: a.failures, inDialog: e }), n.jsx("p", { className: p, children: "The code expires in 15 minutes." }), n.jsx("button", { type: "button", className: k, disabled: a.busy, onClick: () => void H(), children: "Cancel" })] }), a.kind === "waiting" && a.code === null && n.jsxs("div", { className: u, children: [n.jsx("p", { className: h, children: "You started connecting ChatGPT earlier. If you already entered the code at OpenAI, this finishes by itself." }), n.jsx(te, { failures: a.failures, inDialog: e }), n.jsxs("div", { className: "flex flex-wrap gap-2", children: [b && n.jsx("button", { type: "button", className: A, disabled: a.busy, onClick: () => void G(), children: "Get a new code" }), n.jsx("button", { type: "button", className: k, disabled: a.busy, onClick: () => void H(), children: "Cancel" })] })] }), a.kind === "connected" && n.jsxs("div", { className: u, children: [n.jsxs("p", { className: h, children: [J ? `Connected to ChatGPT ${J}.` : "Connected to ChatGPT.", " ", b ? "Choose ChatGPT in the model menu to use this plan." : "This account cannot use the plan for questions."] }), b && n.jsx("p", { className: p, children: "Max questions, templates and scheduled checks still use AnswerThis models. Search and citation checks always run on AnswerThis." }), b && We(a.planType) && n.jsx(E, { tone: "warning", children: "Free ChatGPT plans have small limits, so questions may stop working sooner. Choose Normal or Max to use AnswerThis." }), a.error && !P && n.jsx(E, { children: a.error }), n.jsx("button", { type: "button", className: k, onClick: X, children: "Disconnect" })] }), a.kind === "needsReconnect" && n.jsxs("div", { className: u, children: [!e && n.jsx(E, { tone: "warning", children: b ? "Reconnect to keep using your ChatGPT plan in AnswerThis." : "Your ChatGPT sign-in stopped working." }), a.error && !P && n.jsx(E, { children: a.error }), n.jsxs("div", { className: "flex flex-wrap gap-2", children: [b && !_ && n.jsx("button", { type: "button", className: A, disabled: a.busy, onClick: () => void G(), children: a.busy ? "Working\u2026" : "Reconnect" }), n.jsx("button", { type: "button", className: k, disabled: a.busy, onClick: X, children: "Disconnect" })] })] }), n.jsx(ie, { open: P, onOpenChange: (d) => {
    !d && !y?.busy && o({ type: "confirmDisconnect", confirming: false });
  }, children: y && P && n.jsxs(ce, { className: "w-[calc(100%-2rem)] rounded-2xl font-Geist", showCloseButton: !y.busy, children: [n.jsxs(Ne, { children: [n.jsx(oe, { children: "Disconnect ChatGPT?" }), n.jsxs(le, { children: [b ? "This switches the ChatGPT picker to AnswerThis Normal for your next question." : "This removes the ChatGPT connection from your account.", " ", "Nothing is sent or retried now."] })] }), y.error && n.jsx("p", { role: "alert", className: "text-sm text-red-700", children: y.error }), n.jsxs("div", { className: "flex justify-end gap-2", children: [n.jsx(g, { variant: "outline", disabled: y.busy, onClick: () => o({ type: "confirmDisconnect", confirming: false }), children: "Keep connected" }), n.jsx(g, { variant: "destructive", disabled: y.busy, onClick: () => void Ce(), children: y.busy ? "Disconnecting\u2026" : "Disconnect" })] })] }) })] });
}
class M extends Error {
  constructor(s, t = null) {
    super(`Claude connect request failed (${s})`), this.status = s, this.code = t;
  }
}
async function $(e, s, t) {
  let r;
  const i = s == null ? "" : `?expected_user_id=${s}`;
  try {
    r = await fetch(`${ue}/api/claude/connection${i}`, { method: e, credentials: "include", cache: "no-store", ...t !== void 0 && { headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token: t }) } });
  } catch {
    throw new M(0);
  }
  const c = await r.json().catch(() => null);
  if (!r.ok) throw new M(r.status, c?.code);
  return c;
}
const Xe = () => $("GET"), Ve = (e, s) => $("PUT", e, s), Ze = (e) => $("DELETE", e), en = { account_changed: "Your account changed. Reload and check your account before trying again.", invalid_token_format: "That is not a Claude setup token. Copy the whole token, starting with sk-ant-oat01-.", token_refused: "Claude refused this token. Run the command again and paste the new token.", claude_unreachable: "AnswerThis couldn\u2019t reach Claude to check the token. Try again.", rate_limited: "Too many tries. Wait 15 minutes, then try again." };
function nn(e) {
  const s = e instanceof M ? e.code : null;
  return en[s ?? ""] ?? "AnswerThis couldn\u2019t save your Claude connection. Try again.";
}
const se = "claude setup-token";
function ge() {
  const { refreshUserInfo: e } = D();
  return async (s) => {
    Pe({ type: "account-changed" }), await e({ preserveOnError: true, disconnectedClaudeUserId: s }).catch(() => {
    });
  };
}
function tn({ userId: e, onConnected: s }) {
  const t = ge(), [r, i] = l.useState("idle"), [c, u] = l.useState(""), [h, p] = l.useState(false), [a, o] = l.useState("");
  async function w(f) {
    if (f.preventDefault(), f.stopPropagation(), !(h || !c.trim())) {
      u(""), p(true), o("");
      try {
        await Ve(e, c), await t(), s();
      } catch (N) {
        o(nn(N)), p(false);
      }
    }
  }
  return n.jsxs("form", { onSubmit: w, className: "min-w-0 space-y-4 text-sm", children: [n.jsxs("ol", { className: "list-decimal space-y-3 pl-5 leading-relaxed", children: [n.jsxs("li", { children: ["On your own computer, with Claude Code installed, run:", n.jsxs("div", { className: "mt-2 flex items-center justify-between gap-2 rounded-lg border border-neutral-200 bg-neutral-50 py-1 pl-3 pr-1 dark:border-neutral-800 dark:bg-neutral-900", children: [n.jsx("code", { className: "select-all break-words text-xs", children: se }), n.jsxs(g, { type: "button", variant: "ghost", size: "sm", className: "gap-1.5 px-2 text-xs", "aria-label": "Copy command", onClick: async () => {
    try {
      await he(se), i("copied");
    } catch {
      i("failed");
    }
  }, children: [r === "copied" ? n.jsx(_e, { size: 14 }) : n.jsx(de, { size: 14 }), n.jsx("span", { "aria-live": "polite", children: r === "copied" ? "Copied" : "Copy" })] })] }), r === "failed" && n.jsx("p", { role: "status", className: "mt-2 text-xs", children: "Select the command and copy it manually." })] }), n.jsx("li", { children: "Sign in to Claude in the browser window it opens." }), n.jsxs("li", { children: [n.jsx("label", { htmlFor: "claude-setup-token", children: "Paste the token it prints here:" }), n.jsx("input", { id: "claude-setup-token", type: "password", autoComplete: "off", spellCheck: false, placeholder: "sk-ant-oat01-\u2026", value: c, disabled: h, "aria-invalid": !!a, "aria-describedby": a ? "claude-setup-error" : void 0, onChange: (f) => u(f.target.value), className: "mt-2 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#A53E5A] focus:ring-1 focus:ring-[#A53E5A] dark:border-neutral-800 dark:bg-neutral-900" })] })] }), a && n.jsx("p", { id: "claude-setup-error", role: "alert", className: "rounded-lg bg-red-50 px-3 py-2 text-red-700 dark:bg-red-950 dark:text-red-100", children: a }), n.jsx("p", { className: "text-xs leading-relaxed text-neutral-600 dark:text-neutral-300", children: "The token lets AnswerThis use your Claude plan. It is stored encrypted and used only for questions you ask with Claude. You can disconnect at any time." }), n.jsxs("div", { className: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", children: [n.jsx(Ee, { asChild: true, children: n.jsx(g, { type: "button", variant: "outline", children: "Close" }) }), n.jsxs(g, { type: "submit", disabled: h || !c.trim(), children: [h && n.jsx(O, { className: "mr-2 size-4 animate-spin" }), h ? "Connecting\u2026" : "Connect"] })] })] });
}
function sn({ returnFocus: e, onClose: s }) {
  const { user: t } = D();
  return t?.id == null ? null : n.jsx(ie, { open: true, onOpenChange: (r) => !r && s(), children: n.jsxs(ce, { className: "max-h-[90dvh] max-w-lg grid-cols-1 overflow-y-auto font-Geist dark:text-neutral-50", onCloseAutoFocus: (r) => {
    e && (r.preventDefault(), e.current?.focus());
  }, children: [n.jsx("img", { src: "/img/mcp/claude-mark.svg", alt: "", className: "size-8" }), n.jsxs("div", { className: "space-y-2", children: [n.jsx(oe, { className: "leading-snug", children: "Connect your Claude subscription" }), n.jsx(le, { children: "Depending on your account, you can use your personal Claude plan in Chat, Writer, or both." })] }), n.jsx(tn, { userId: t.id, onConnected: s }, t.id)] }) });
}
function an({ userId: e }) {
  const s = ge(), [t, r] = l.useState("idle"), [i, c] = l.useState(false);
  async function u() {
    r("busy"), c(false);
    try {
      if ((await Ze(e)).status !== "none") c(true);
      else {
        const p = ["claude-connection", e];
        await m.cancelQueries({ queryKey: p }), m.setQueryData(p, false), await s(e);
      }
    } catch {
      c(true);
    }
    r("idle");
  }
  return t === "idle" ? n.jsxs(n.Fragment, { children: [n.jsx(g, { variant: "outline", size: "sm", onClick: () => r("confirm"), children: "Disconnect" }), i && n.jsx("p", { role: "alert", className: "w-full text-red-700", children: "AnswerThis couldn\u2019t disconnect Claude. Try again." })] }) : n.jsxs("div", { className: "w-full space-y-2", children: [n.jsx("p", { children: "This removes the token from AnswerThis. It does not cancel the token at Claude." }), n.jsxs("div", { className: "flex flex-wrap gap-2", children: [n.jsx(g, { variant: "destructive", size: "sm", disabled: t === "busy", onClick: () => void u(), children: t === "busy" ? "Disconnecting\u2026" : "Disconnect Claude" }), n.jsx(g, { variant: "outline", size: "sm", disabled: t === "busy", onClick: () => r("idle"), children: "Keep connected" })] })] });
}
const ae = "border-amber-200 bg-amber-50 text-amber-800";
function rn(e, s) {
  return re({ queryKey: ["claude-connection", e], queryFn: async () => (await Xe()).status === "needs_reconnect", enabled: s && e != null, staleTime: 0, retry: false }, m);
}
function cn(e) {
  const [, s] = l.useReducer((i) => i + 1, 0), t = Date.now() / 1e3, r = Math.min(...e.filter((i) => i != null && i > t));
  return l.useEffect(() => {
    if (!Number.isFinite(r)) return;
    const i = window.setTimeout(s, Math.min(2147483647, Math.ceil((r - t) * 1e3)));
    return () => window.clearTimeout(i);
  }, [r, t]), t;
}
function bn({ plan: e }) {
  const { access: s, user: t } = D(), r = l.useId(), i = s?.claude_connect_enabled === true, [c, u] = l.useState();
  c !== void 0 && (c !== t?.id || !i) && u(void 0), e ??= s?.claude_plan;
  const { data: h } = rn(t?.id, i && !e), p = cn([e?.limit_reset_at]);
  if (!i) return null;
  const a = e ? "active" : h ? "needs_reconnect" : "none", o = e?.status === "limited" && (e.limit_reset_at == null || e.limit_reset_at > p), w = Te(e), [f, N] = o ? ["Limit reached", ae] : { none: ["Not connected", "border-neutral-200 bg-neutral-100 text-neutral-600"], active: ["Connected", "border-emerald-200 bg-emerald-50 text-emerald-700"], needs_reconnect: ["Needs reconnect", ae] }[a];
  return n.jsxs("section", { "aria-labelledby": r, className: pe, children: [n.jsxs("div", { className: fe, children: [n.jsx("h3", { id: r, children: "Claude plan" }), n.jsx("span", { className: `rounded-full border px-2 py-0.5 text-xs font-medium ${N}`, children: f })] }), n.jsxs("div", { className: "space-y-2 px-4 py-3 text-[13px] leading-relaxed text-[var(--sidebar-text-primary)]", children: [a === "none" && n.jsx("p", { children: "Use your own Claude plan for questions you ask with Claude." }), a === "needs_reconnect" && n.jsx("p", { children: "Claude no longer accepts your token. Reconnect, or choose another model." }), a === "active" && n.jsxs(n.Fragment, { children: [n.jsx("p", { children: o ? "Wait for your Claude limit to reset or select another model." : "Choose Claude in the model menu to use this plan." }), o && w && n.jsx("p", { children: w })] }), n.jsxs("div", { className: "flex flex-wrap gap-2", children: [a !== "active" && n.jsx(g, { variant: "outline", size: "sm", onClick: () => u(t?.id), children: a === "none" ? "Connect Claude" : "Reconnect" }), a !== "none" && t?.id != null && n.jsx(an, { userId: t.id }, t.id)] })] }), c !== void 0 && n.jsx(sn, { onClose: () => u(void 0) })] });
}
export { bn as C, cn as a, rn as b, gn as c, Ye as d, mn as e, xn as f, pn as g, sn as h, xe as i, Re as j, fn as l, Be as p, yn as u };
