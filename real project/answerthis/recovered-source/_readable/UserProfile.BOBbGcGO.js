import { cd as zn, ce as Wn, j as e, D as je, cf as qa, B as X, e as Re, f as ms, g as Ye, h as Ge, I as cs, aY as za, y as I, cg as Fs, ch as Yn, ci as ya, A as E, bw as Fe, aJ as ue, cj as ns, ar as xs, ck as Gn, cl as Vn, cm as va, br as ps, cn as Rs, co as It, C as Wa, bT as Kn, bz as Ya, a as we, aI as mt, cp as Qn, cq as ja, cr as Hn, c9 as ds, bt as zs, cs as Jn, ct as Xn, cu as Zn, cv as er, cw as tr, cx as sr, cy as _s, cz as ar, cA as nr, cB as rr, cC as wa, cD as ir, cE as Na, bj as lr, cF as Ws, c as hs, b as Ga, cG as or, cH as cr, cI as dr, cJ as ur, cK as mr, cL as xr, d as $s, cM as pr, cN as hr, b7 as Va, be as fr, bd as gr, bC as br, cO as Ka, cP as Ys, cQ as yr, cR as vr, cS as jr, m as Gs, cT as wr, cU as Qa, cV as Nr, aQ as Ha, cW as Ca, cX as Ja, i as Cr, cY as _r, cZ as kr, cb as Sr, c_ as Er, c8 as ks, b8 as Pr, c$ as Dr, ao as Ar, d0 as Fr, d1 as Rr, ay as $r, az as Br, c4 as Tr, d2 as Ss, d3 as _a, d4 as Zt, bs as es, bx as Mr, d5 as Ir, d6 as Lr, d7 as Or, bA as Ur, bk as qr, d8 as zr, d9 as Wr } from "./index.B4KJdnIm.js";
import { r as a, U as Yr, W as Gr, n as Xa, az as Vr, aH as Kr, ak as Qr, aJ as Vs, a2 as fs, X as et, l as rs, aK as Hr, aL as Jr, d as Xr, s as Zr, j as Za, B as en, aM as ei, v as ti, aN as si, aO as ts, aj as ai, aP as ni, O as ri, aQ as ii, aC as li, aR as oi, aS as ci, aT as di, aU as ui, aV as mi, aW as xi, I as pi, a8 as hi, aX as fi } from "./utils.B3KshGJL.js";
import { e as pe } from "./errorMessage.D3IjZyhn.js";
import { u as Ks } from "./useIsMobile.DBACiKZV.js";
import { A as tn, u as Qs, U as sn } from "./UserAvatar.CkM2VS6q.js";
import { L as gi, S as bi } from "./LibKeySelector.BgicV7uT.js";
import { s as re, a as us, b as Hs, c as gs, d as tt, e as an, f as Bs, g as $e, h as Js, i as Ts, j as Ms } from "./settingsStyles.CoYZhVn6.js";
import { d as yi, r as vi, e as ji, a as wi } from "./emailChangeMessages.CfRdrEvM.js";
import { p as is, a as Ni, s as Ci, b as _i, u as ki, r as Si, c as Ei, l as Pi, x as Di, w as Ai, e as Fi, d as Ri, f as $i } from "./shareIntents.Bt0ikeRN.js";
import { a as ze, s as bs } from "./onboardingSession.BvFeQ556.js";
import { i as Bi } from "./emailAddress.DcAT7Wlu.js";
import { S as We, P as Xs, s as nn, a as Is, b as Ti, m as Zs, f as ut, c as rn, d as Ls, I as ln, e as Ze, p as ka, g as qe, R as on, h as Mi, i as Ii, j as Sa, k as cn, l as Li, n as Oi, o as Ui, q as qi, r as zi, t as Os, u as Wi } from "./SeatPurchaseConfirmationDialog.CIAE8zKJ.js";
import { D as dn, a as un, b as mn, c as xn } from "./dropdown-menu.CmGA4bIr.js";
import { u as ea } from "./useMutation.BwVCi9gM.js";
import { T as ta } from "./textarea.BopR_LSz.js";
import { S as Yi, a as Gi, b as Vi, c as Ki, d as Qi } from "./select.DdhLulEy.js";
import { T as Hi } from "./TenantsTab.D7Gc7qOT.js";
import { C as Ji, R as Ea, c as Xi, l as Zi } from "./CancellationFlowDialog.B9g60VOV.js";
import { i as el } from "./intervalSwitch.DufK52ex.js";
import { T as tl, a as sl, b as al, c as nl } from "./tabs.DU21cn_S.js";
import "./index.esm.OhUlApiW.js";
import { b as rl } from "./InviteOffersTab.BlkUCslS.js";
import { a as il } from "./adminMetrics.CRdtLr7M.js";
import { f as Us } from "./format.BgBhfe1j.js";
import { p as Pa } from "./parseISO.Dm2yf7bg.js";
import { r as ll, A as ol, C as cl, c as dl, e as ul } from "./CreateApiKeyDialog.DORW93g7.js";
import { p as ml } from "./publicApiBase.cb3BAaBr.js";
import { c as xl, C as pl } from "./ClaudePlanCard.B-u-S8s_.js";
import { s as ss, P as hl, R as fl } from "./billingManagement._nXoXns4.js";
import { C as gl } from "./ConnectionsPanel.DVl2e3Zl.js";
async function bl() {
  return zn();
}
function yl(t) {
  return Wn(t);
}
async function vl(t, s = 20) {
  try {
    return (await ze.get(`${bs}/api/notifications`, { params: { limit: s, ...t === void 0 ? {} : { before: t } }, withCredentials: true })).data;
  } catch (n) {
    if (ze.isAxiosError(n) && n.response?.status === 404) return null;
    throw n;
  }
}
async function xc() {
  try {
    return (await ze.get(`${bs}/api/notifications/unread-count`, { withCredentials: true })).data;
  } catch (t) {
    if (!ze.isAxiosError(t) || t.response?.status !== 404) throw t;
    const s = await vl(void 0, 1);
    return s === null ? null : { unread_count: s.unread_count };
  }
}
async function pc(t) {
  return (await ze.post(`${bs}/api/notifications/read`, t, { withCredentials: true })).data;
}
function jl({ accountId: t, email: s, onRemoved: n }) {
  const [r, i] = a.useState(false), [c, m] = a.useState(""), [o, u] = a.useState(false), [v, x] = a.useState(null), h = a.useRef(false), d = a.useRef(null), w = a.useId();
  async function y() {
    if (!(c !== "DELETE" || h.current)) {
      h.current = true, u(true), x(null);
      try {
        const b = await yi(t);
        if (b === "deleted") {
          n();
          return;
        }
        x(b === "session_changed" ? "Your session changed. Sign in again and reopen Settings." : b === "needs_support" ? "Your account needs a step from our support team before it can be deleted. Email us and we\u2019ll finish it." : b === "reader_connections_blocked" ? "Disconnect your MCP servers in Connections where you added them, then try again." : "We couldn\u2019t delete your account. Try again or contact support.");
      } catch {
        x("We couldn\u2019t confirm the deletion. Check your connection and sign in again to check your account.");
      } finally {
        h.current = false, u(false);
      }
    }
  }
  return e.jsxs(je, { open: r, onOpenChange: (b) => {
    h.current || (m(""), x(null), i(b));
  }, children: [e.jsx(qa, { asChild: true, children: e.jsx(X, { type: "button", variant: "outline", className: "w-fit border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800", children: "Delete my account" }) }), e.jsxs(Re, { className: "max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg font-Geist", restoreFocus: true, showCloseButton: false, onOpenAutoFocus: (b) => {
    b.preventDefault(), d.current?.focus();
  }, children: [e.jsxs(ms, { children: [e.jsx(Ye, { children: "Delete your account?" }), e.jsxs(Ge, { className: "break-words", children: ["This permanently removes the account for ", s, " and its private research, cancels any subscription this account pays for, and signs you out. Collaborators keep shared work. Your public profile and the papers on it go away too."] })] }), e.jsxs("form", { className: "grid gap-4", onSubmit: (b) => {
    b.preventDefault(), y();
  }, children: [e.jsxs("div", { className: "grid gap-2", children: [e.jsx("label", { className: "text-sm font-medium", htmlFor: w, children: "Type DELETE to confirm" }), e.jsx(cs, { id: w, autoComplete: "off", autoCapitalize: "characters", spellCheck: false, value: c, disabled: o, onChange: (b) => m(b.target.value) })] }), v && e.jsxs("p", { role: "alert", className: "text-sm text-red-700", children: [v, " ", e.jsx("a", { className: "underline", href: "mailto:support@answerthis.io", children: "Email support" })] }), e.jsxs(za, { className: "gap-2 sm:gap-0", children: [e.jsx(X, { ref: d, type: "button", variant: "outline", onClick: () => i(false), disabled: o, children: "Cancel" }), e.jsx(X, { type: "submit", variant: "destructive", disabled: c !== "DELETE" || o, children: o ? "Deleting account\u2026" : "Delete my account" })] })] })] })] });
}
const qs = "h-10 w-full min-w-0 rounded-lg border border-[#DFE2E6] bg-white px-3 text-sm text-[#505F79] shadow-[0_0.693px_1.04px_rgba(0,77,167,.06)] focus:border-[#E3C3CC] focus:outline-none focus:ring-2 focus:ring-[#A53E5A]/20", Tt = "grid min-w-0 gap-2.5 md:grid-cols-[minmax(110px,0.8fr)_minmax(0,1fr)] md:items-center md:gap-4 md:p-4", Xe = "text-[13.5px] font-medium text-black", ct = /* @__PURE__ */ new Map();
async function wl(t, s, n) {
  let r = false, i;
  try {
    return i = s ? await ki(s) : null, s || await Si(), r = true, await n(), { url: i, error: null };
  } catch (c) {
    return { url: i, error: r ? `Your photo was ${t === "upload" ? "saved" : "removed"}, but account details could not refresh. Reload this page to update them.` : Ei(c, t === "upload" ? "Could not upload your photo. Please try again." : "Could not remove your photo. Please try again.") };
  }
}
function Nl({ user: t, refreshSavedProfile: s, connectedSchoolName: n = "No library selected", onAccountRemoved: r }) {
  const [i, c] = a.useState(() => is(t)), [m, o] = a.useState(() => is(t)), [u, v] = a.useState(false), [x, h] = a.useState(null), [d, w] = a.useState(false), [y, b] = a.useState(void 0), k = String(t.id ?? t.email), [C, S] = a.useState(() => ct.get(k)?.task ?? null), [U, g] = a.useState(null), A = a.useRef(null), B = a.useRef(false), O = a.useRef(false), $ = t.can_edit_profile === true && typeof t.firstName == "string" && typeof t.lastName == "string", { name: Q, firstName: se, lastName: ne } = t, Z = "photo_url" in t, G = y !== void 0 ? y : t.photo_url, ae = i.firstName !== m.firstName || i.lastName !== m.lastName;
  a.useEffect(() => {
    B.current = true;
    const M = ct.get(k);
    return M && ie(M.done), () => {
      B.current = false;
    };
  }, [k]), a.useEffect(() => {
    const M = is({ name: Q, firstName: se, lastName: ne });
    c(M), o(M);
  }, [se, ne, Q]), a.useEffect(() => {
    b(void 0);
  }, [t.photo_url]);
  function ie(M) {
    M.then(({ url: q, error: H }) => {
      B.current && (q !== void 0 && b(q), g(H), S(null));
    });
  }
  function _(M, q) {
    if (C || ct.has(k)) return;
    S(M), g(null);
    const H = wl(M, q, s), be = { task: M, done: H };
    ct.set(k, be), H.then(() => {
      ct.get(k) === be && ct.delete(k);
    }), ie(H);
  }
  function R(M) {
    const q = M.target.files?.[0];
    if (M.target.value = "", !q) return;
    const H = Ni(q);
    if (H) {
      g(H);
      return;
    }
    _("upload", q);
  }
  function V(M, q) {
    c((H) => ({ ...H, [M]: q })), w(false), h(null);
  }
  async function oe() {
    if (!$ || !ae || O.current) return;
    O.current = true, v(true), h(null), w(false);
    let M = false;
    try {
      const q = await Ci(i);
      M = true, B.current && (c(q), o(q)), await s(), B.current && w(true);
    } catch (q) {
      if (!B.current) return;
      h(M ? "Your names were saved, but account details could not refresh. Reload this page to update them." : _i(q, "Could not save your names. Please try again."));
    } finally {
      O.current = false, B.current && v(false);
    }
  }
  return e.jsxs("div", { className: "space-y-4 md:space-y-0 md:divide-y md:divide-[#EBEDF0] md:overflow-hidden md:rounded-2xl md:border md:border-[#DFE2E6]", children: [e.jsxs("div", { className: Tt, children: [e.jsxs("div", { className: "hidden md:block", children: [e.jsx("span", { className: Xe, children: "Photo" }), Z && e.jsx("p", { className: "mt-1 text-xs leading-[1.8] text-[#5D6B82]", children: "PNG or JPG, at least 256 px." })] }), e.jsxs("div", { className: "flex min-w-0 flex-col items-center gap-3 md:flex-row md:flex-wrap md:gap-4", children: [e.jsx("span", { className: "flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full bg-[#A53E5A] text-[23.7px] font-semibold text-white md:h-[52px] md:w-[52px] md:text-base", children: e.jsx(tn, { photoUrl: G, alt: Q || t.email, children: Qs(Q, t.email) || "U" }) }), Z && e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-4", children: [e.jsx("input", { ref: A, type: "file", accept: "image/png,image/jpeg", className: "hidden", "aria-label": "Choose profile photo", onChange: R }), e.jsxs("button", { type: "button", className: I(re, "text-sm"), disabled: C !== null, onClick: () => A.current?.click(), children: [e.jsx(Yr, { size: 18, "aria-hidden": true }), C === "upload" ? "Uploading\u2026" : "Upload Photo"] }), G && e.jsx(X, { type: "button", size: "sm", variant: "ghost", className: "text-sm", disabled: C !== null, onClick: () => _("remove"), children: C === "remove" ? "Removing\u2026" : "Remove" })] }), e.jsx("p", { className: "text-xs text-black md:hidden", children: "PNG or JPG, at least 256 px" })] }), U && e.jsx("p", { role: "alert", className: "text-xs leading-relaxed text-[#D92D20]", children: U })] })] }), e.jsxs("form", { className: Tt, onSubmit: (M) => {
    M.preventDefault(), oe();
  }, children: [e.jsx("span", { className: `${Xe} hidden md:block`, children: "Name" }), e.jsxs("div", { className: "min-w-0 space-y-3", children: [e.jsxs("div", { className: "grid min-w-0 gap-4 md:grid-cols-2", children: [e.jsxs("label", { className: "grid min-w-0 gap-2.5", children: [e.jsx("span", { className: `${Xe} md:sr-only`, children: "First name" }), e.jsx("input", { className: `${qs} read-only:bg-[#F5F6F7]`, placeholder: "First name", value: i.firstName, maxLength: 120, required: true, readOnly: !$, disabled: u, autoComplete: "given-name", onChange: (M) => V("firstName", M.target.value) })] }), e.jsxs("label", { className: "grid min-w-0 gap-2.5", children: [e.jsx("span", { className: `${Xe} md:sr-only`, children: "Last name" }), e.jsx("input", { className: `${qs} read-only:bg-[#F5F6F7]`, placeholder: "Last name", value: i.lastName, maxLength: 120, readOnly: !$, disabled: u, autoComplete: "family-name", onChange: (M) => V("lastName", M.target.value) })] })] }), $ && e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [e.jsx(X, { type: "submit", size: "sm", disabled: u || !ae || !i.firstName.trim(), children: u ? "Saving\u2026" : "Save names" }), d && e.jsx("span", { role: "status", className: "text-xs text-[#03884C]", children: "Names saved." })] }), x && e.jsx("p", { role: "alert", className: "text-xs leading-relaxed text-[#D92D20]", children: x }), !$ && e.jsx("p", { className: "text-xs text-[#5D6B82]", children: "Name editing is not available on this version." })] })] }), e.jsxs("div", { className: Tt, children: [e.jsxs("div", { children: [e.jsx("label", { htmlFor: "settings-profile-email", className: Xe, children: "Email address" }), e.jsx("p", { className: "mt-1 hidden text-xs leading-[1.8] text-[#5D6B82] md:block", children: "Used to sign in and for notifications." })] }), e.jsxs("div", { className: "flex min-h-10 min-w-0 items-center gap-2 rounded-lg border border-[#EBEDF0] bg-[#F5F6F7] px-3 py-2", children: [e.jsx("input", { id: "settings-profile-email", className: "min-w-0 flex-1 bg-transparent text-sm text-black focus:outline-none", value: t.email, readOnly: true, autoComplete: "email" }), t.email_verified === true && e.jsx("span", { className: "shrink-0 rounded-full border border-[#03884C]/20 bg-[#DDF8E6]/50 px-2 py-1 text-[11px] font-medium text-[#03884C]", children: "Verified" })] })] }), e.jsxs("div", { className: Tt, children: [e.jsxs("div", { children: [e.jsx("span", { className: Xe, children: "Connected school" }), e.jsx("p", { className: "mt-1 hidden text-xs leading-[1.8] text-[#5D6B82] md:block", children: "Use your institution\u2019s library links." })] }), e.jsx(Cl, { name: n })] }), t.id != null && r && e.jsxs("div", { className: Tt, children: [e.jsx("span", { className: Xe, children: "Account deletion" }), e.jsx(jl, { accountId: String(t.id), email: t.email, onRemoved: r })] })] });
}
function Cl({ name: t }) {
  const s = Fs(Yn), n = Fs((o) => o.saveLibrary), [r, i] = a.useState(false), c = s ? "Choose a library" : t, m = async () => {
    i(true);
    try {
      await n(ya), E.success(`Selected ${ya.name}`);
    } catch {
      E.error("Failed to save library preference");
    } finally {
      i(false);
    }
  };
  return e.jsxs("div", { className: "grid min-w-0 gap-2", children: [e.jsx(gi, { customTrigger: e.jsxs("button", { type: "button", "aria-label": `Connected school: ${c}`, className: `${qs} flex items-center gap-2 text-left`, children: [e.jsx(Gr, { size: 18, className: "shrink-0", "aria-hidden": true }), e.jsx("span", { className: "min-w-0 flex-1 truncate", children: c }), e.jsx(Xa, { size: 18, className: "shrink-0", "aria-hidden": true })] }), triggerClassName: "cursor-pointer", dropdownAlign: "end", dropdownSide: "bottom", explainUnlisted: false }), s && e.jsxs(e.Fragment, { children: [e.jsx("p", { role: "status", className: "text-xs leading-relaxed text-orange-700", children: bi }), e.jsx("button", { type: "button", className: I(re, "justify-self-start"), disabled: r, onClick: () => void m(), children: "Use open access" })] })] });
}
function _l(t) {
  return e.jsx(Nl, { ...t }, String(t.user.id ?? t.user.email));
}
function kl(t, s) {
  const n = a.useRef(null);
  return a.useLayoutEffect(() => {
    const r = { accountKey: t, refresh: s };
    return n.current = r, () => {
      n.current === r && (n.current = null);
    };
  }, [t, s]), async () => {
    const r = n.current;
    r?.accountKey === t && await r.refresh({ preserveOnError: true });
  };
}
async function Sl(t, s) {
  try {
    const { data: n } = await ze.post(`${bs}/api/teams/${t}/members/${s}/resend`, {}, { withCredentials: true });
    return n;
  } catch (n) {
    throw new Error(ze.isAxiosError(n) && n.response?.data?.error || "Failed to resend invitation");
  }
}
const El = (t) => t ? t[0].toUpperCase() + t.slice(1) : "Member", Mt = (t) => t.name || t.email, Da = ["bg-[#7048A8]/10 text-[#7048A8]", "bg-[#14965B]/10 text-[#14965B]", "bg-[#B25F0C]/10 text-[#B25F0C]"], pn = (t, s) => !!t.seat.is_self || !!s.selfEmail && t.email.toLowerCase() === s.selfEmail.toLowerCase(), ls = (t) => t.seat.seat_tier ?? t.seat.level;
function hn(t, s) {
  const n = t.seat;
  return s.canManageSeats && !n.is_owner && !pn(t, s) && (s.canChangeSeatRoles || n.role !== "admin");
}
function Pl(t, s, n, r) {
  const i = t.seat;
  if (!hn(t, s) || i.expires_at) return [];
  const c = [];
  if (r && c.push({ label: "Change plan", run: r }), s.canResend && c.push({ label: "Resend welcome email", run: () => n.onResend(t) }), s.canChangeSeatRoles && i.can_change_role !== false) {
    const m = i.role === "admin" ? "member" : "admin";
    c.push({ label: m === "admin" ? "Make admin" : "Make member", run: () => n.onSeatRole(t, m) });
  }
  return c.push({ label: "Remove", run: () => n.onRemoveSeat(t), danger: true }), c;
}
const fn = "grid-cols-[minmax(0,1fr)_auto_32px] md:grid-cols-[242px_144px_minmax(0,1fr)_32px]";
function Dl(t) {
  return e.jsxs(We, { className: "overflow-hidden rounded-2xl", children: [e.jsxs("div", { className: I("grid items-center gap-x-3 border-b border-[#EBEDF0] bg-[#F5F6F7] px-3 py-[15px] text-xs font-medium leading-[1.2] text-[#8993A4] md:gap-x-0 md:pl-4 md:pr-[22px]", fn), children: [e.jsx("span", { children: "Person" }), e.jsx("span", { children: "Plan" }), e.jsx("span", { className: "hidden md:inline", children: "Role" })] }), t.rows.map((s) => e.jsx(Al, { row: s, ...t }, s.key)), !t.rows.length && e.jsx("p", { className: "p-4 text-sm text-[#5D6B82]", children: "No people match your search." })] });
}
function Al(t) {
  const { row: s, perms: n, planPicker: r } = t, i = s.seat, c = Ks(), [m, o] = a.useState(false), u = i.expires_at ? Fe(i.expires_at) : null, v = pn(s, n), x = El(i.is_owner ? "admin" : i.role), h = ls(s), d = hn(s, n), w = !!r && d && !i.expires_at, y = Pl(s, n, t.actions, w && c ? () => o(true) : null), b = t.highlighted?.has(s.email.toLowerCase());
  return e.jsxs("div", { "data-person-row": "", className: I("grid min-w-0 items-center gap-x-3 border-b border-[#EBEDF0] px-3 py-3 last:border-b-0 md:gap-x-0 md:min-h-[79px] md:py-4 md:pl-4 md:pr-[22px]", fn, b && "bg-[rgba(209,250,223,0.5)]"), children: [e.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [e.jsx(Xs, { photoUrl: s.photoUrl, alt: Mt(s), initials: nn(Mt(s)), className: I("text-sm", v ? "bg-[#A53E5A] text-white" : Da[i.id % Da.length]) }), e.jsxs("div", { className: "flex min-w-0 flex-col gap-1 break-words text-xs leading-[1.5] text-[#7A8699]", children: [e.jsxs("div", { className: "text-[13px] font-medium text-[#091E42] [overflow-wrap:anywhere]", children: [Mt(s), v ? " (you)" : ""] }), s.name && e.jsx("div", { className: "[overflow-wrap:anywhere]", children: s.email }), i.seat_tier_next && i.seat_tier_next_at && e.jsxs("div", { className: "flex flex-wrap items-center gap-x-2", children: ["Moves to ", ue(i.seat_tier_next), " on", " ", ns(i.seat_tier_next_at), d && e.jsx(Aa, { label: "Undo move", onClick: () => t.actions.onMove(s, h) })] }), e.jsx("div", { className: "md:hidden", children: x }), u && e.jsxs("div", { className: "flex flex-wrap items-center gap-x-2 text-[#D97707]", children: ["Access until ", u, d && e.jsx(Aa, { label: "Undo removal", busy: t.undoingId === i.id, onClick: () => t.actions.onUndoRemoval(s) })] })] })] }), e.jsx("div", { children: w && r ? e.jsx(Is, { value: h, choices: r.choices, interval: r.interval, title: `${Mt(s)}\u2019s plan`, footer: r.renewsOn && `Upgrades start now. Downgrades start on ${r.renewsOn}.`, reselectable: !!i.seat_tier_next, open: m, onOpenChange: o, onChange: (k) => t.actions.onMove(s, k) }) : e.jsx(Ti, { className: "whitespace-nowrap", plan: ue(h) }) }), e.jsx("div", { className: "hidden text-[13px] leading-[1.5] text-[#15294B] md:block", children: x }), e.jsx("div", { className: "flex justify-end", children: y.length > 0 && e.jsx(gn, { name: Mt(s), items: y }) })] });
}
function Aa(t) {
  return e.jsx("button", { type: "button", "aria-label": t.label, disabled: t.busy, onClick: t.onClick, className: us, children: t.busy ? "Undoing\u2026" : "Undo" });
}
function gn(t) {
  return e.jsxs(dn, { children: [e.jsx(un, { asChild: true, children: e.jsx("button", { type: "button", "aria-label": `Actions for ${t.name}`, className: "flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#F5F6F7]", children: e.jsx(Vr, { className: "h-5 w-5" }) }) }), e.jsx(mn, { align: "end", className: "z-[100002] font-Geist", children: t.items.map((s) => e.jsx(xn, { onSelect: s.run, className: s.danger ? "text-[#D92D20]" : void 0, children: s.label }, s.label)) })] });
}
function bn(t) {
  const s = t.target, n = s ? s.kind === "seat" ? s.row.name || s.row.email : Zs(s.member) : "", r = ut(n);
  return e.jsx(je, { open: s !== null, onOpenChange: (i) => !i && !t.busy && t.onClose(), children: e.jsx(Re, { showCloseButton: false, overlayClassName: gs, className: Hs, children: s && e.jsxs(e.Fragment, { children: [e.jsx(rn, { icon: Kr, title: s.kind === "seat" ? `Remove ${n}?` : `Remove ${n} from ${s.workspaceName}?`, busy: t.busy }), e.jsx(Ge, { className: "text-[13px] leading-[1.8] text-[#15294B]", children: s.kind === "seat" ? `${r} loses access now. Their ${s.planName} seat stays paid and becomes a spare you can give someone else.` : `${r} loses access to this workspace\u2019s projects. Their own library stays with them.${s.endsSeat ? " This is your organisation workspace, so their seat ends too." : ""}` }), e.jsxs("div", { className: "flex gap-2", children: [e.jsxs("button", { type: "button", disabled: t.busy, onClick: t.onRemove, className: I(re, tt, "border-[#A53E5A] text-[#A53E5A] hover:bg-[#F6ECEF]"), children: ["Remove ", r] }), e.jsx("button", { type: "button", disabled: t.busy, onClick: t.onClose, className: an, children: "Cancel" })] })] }) }) });
}
function Fl({ seats: t, onSeatsChanged: s, seatsVersion: n }) {
  const { activeWorkspace: r } = xs(), [i, c] = a.useState(null), [m, o] = a.useState(true), [u, v] = a.useState(""), [x, h] = a.useState("member"), [d, w] = a.useState(false), [y, b] = a.useState(null), [k, C] = a.useState(false), [S, U] = a.useState(null), [g, A] = a.useState(false), B = r?.id, O = a.useRef(0), $ = a.useCallback(async () => {
    const l = ++O.current;
    try {
      const F = B ? await Gn(B) : null;
      l === O.current && c(F);
    } catch (F) {
      if (l !== O.current) return;
      console.error("Failed to load workspace members:", F), c(null), E.error("Failed to load workspace members");
    } finally {
      l === O.current && o(false);
    }
  }, [B]);
  a.useEffect(() => ($(), () => {
    O.current += 1;
  }), [$, n]);
  const Q = r?.my_role, se = Q === "owner", ne = se || Q === "admin", Z = !!(i?.team.subdomain ?? r?.subdomain), G = se && !Z, ae = i?.members ?? [], ie = [...ae.filter((l) => l.status === "accepted"), ...ae.filter((l) => l.status === "pending")], _ = u.trim().toLowerCase(), R = Bi(_), V = async () => {
    if (!B || !R || d) return;
    w(true);
    let l = false;
    await Vn(B, { email: _, role: G ? x : "member" }, () => {
      l = true, E.success(`Invitation sent to ${_}`), v(""), h("member"), $();
    }, (F) => E.error(F || "Failed to send invitation"), (F, j) => {
      se ? b({ preview: F, retry: j }) : E.error(`${_}: the organisation's plan has no free seat. Ask its owner to add one.`);
    }), l && Z && s(), w(false);
  }, oe = (l) => ne && l.role !== "owner" && (se || l.role !== "admin"), M = async (l, F) => {
    B && await va(B, { action: "remove", member_id: l.id }, () => {
      E.success(F), U(null), $(), s();
    }, (j) => E.error(j));
  }, q = async () => {
    S && (A(true), await M(S.member, `${Zs(S.member)} removed from ${S.workspaceName}`), A(false));
  }, H = (l, F) => {
    B && va(B, { action: "update_role", member_id: l.id, role: F }, () => {
      E.success(F === "admin" ? "Member promoted to admin" : "Admin set to member"), $(), s();
    }, (j) => E.error(j || "Failed to update member role"));
  }, be = (l) => {
    if (l.status !== "accepted") return [];
    const F = [];
    if (t && l.role !== "owner" && !ps(l.plan ?? l.subscription_status) && !t.holders.includes(l.email.toLowerCase())) {
      const j = l.email.toLowerCase();
      F.push({ label: "Give a seat", run: () => t.onGive(j) });
    }
    if (!oe(l)) return F;
    if (G) {
      const j = l.role === "admin" ? "member" : "admin";
      F.push({ label: j === "admin" ? "Make admin" : "Make member", run: () => H(l, j) });
    }
    return F.push({ label: "Remove from workspace", danger: true, run: () => U({ kind: "workspace", member: l, workspaceName: r?.name ?? "this workspace", endsSeat: Z }) }), F;
  }, he = async () => {
    if (y) {
      C(true);
      try {
        await Rs(y.preview.target_seat_count, { additionalSeats: y.preview.additional_seats_added, expectedProration: y.preview.proration_amount, prorationDate: y.preview.proration_date }), b(null), await y.retry(), s();
      } catch (l) {
        E.error(l instanceof Error ? l.message : "Failed to confirm seat purchase");
      } finally {
        C(false);
      }
    }
  };
  return e.jsxs("section", { "aria-label": "Workspace members", className: "flex min-w-0 flex-col gap-6", children: [e.jsx("h3", { className: "text-sm font-semibold text-[var(--text-primary)]", children: "Workspace members" }), ne && e.jsxs(We, { className: "flex flex-col gap-3 p-4", children: [e.jsxs("div", { children: [e.jsxs("h3", { className: "text-sm font-semibold text-black", children: ["Invite to ", r?.name ?? "this workspace"] }), e.jsx("p", { className: "mt-1 text-xs leading-[1.8] text-[#5D6B82]", children: Z ? "Each person takes a seat on the organisation\u2019s plan." : "They share this workspace\u2019s projects on their own plan." })] }), e.jsxs("form", { className: "flex flex-col gap-2 md:flex-row", onSubmit: (l) => {
    l.preventDefault(), V();
  }, children: [e.jsx("input", { type: "email", "aria-label": "Email address", value: u, onChange: (l) => v(l.target.value), placeholder: "Email address", disabled: d, className: I(Bs, "md:flex-1") }), G && e.jsxs("select", { "aria-label": "Role", value: x, onChange: (l) => h(l.target.value), disabled: d, className: "h-[38px] rounded-lg border border-[#DFE2E6] bg-white px-2 text-sm text-[#091E42] outline-none focus:border-[#A53E5A]", children: [e.jsx("option", { value: "member", children: "Member" }), e.jsx("option", { value: "admin", children: "Admin" })] }), e.jsx("button", { type: "submit", disabled: d || !R, className: I($e, "px-4 py-2 text-sm"), children: d ? "Sending\u2026" : "Invite" })] })] }), e.jsxs(We, { className: "overflow-hidden rounded-2xl", children: [e.jsxs("div", { className: I("hidden sm:grid items-center gap-x-3 border-b border-[#EBEDF0] bg-[#F5F6F7] px-3 py-[15px] text-xs font-medium leading-[1.2] text-[#8993A4] md:gap-x-0 md:pl-4 md:pr-[22px]", yn), children: [e.jsx("span", { children: "Person" }), e.jsx("span", { children: "Role" })] }), m ? e.jsx($l, {}) : !i && B ? e.jsxs("div", { className: "p-4 text-sm", children: ["Failed to load workspace members.", " ", e.jsx("button", { type: "button", className: us, onClick: () => void $(), children: "Retry" })] }) : ie.length ? ie.map((l) => e.jsx(Rl, { teamId: B, member: l, actions: be(l), canResend: i?.can_resend_invites === true, onResent: $, onCancelInvite: l.status === "pending" && oe(l) ? () => void M(l, `Invitation to ${l.email} cancelled`) : void 0 }, l.id)) : e.jsx("p", { className: "p-4 text-sm text-[#5D6B82]", children: "No members yet." })] }), e.jsx(Ls, { open: y !== null, preview: y?.preview ?? null, isConfirming: k, onOpenChange: (l) => {
    !l && !k && b(null);
  }, onConfirm: he }), e.jsx(bn, { target: S, busy: g, onClose: () => U(null), onRemove: q })] });
}
const yn = "grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_auto_32px] md:grid-cols-[386px_minmax(0,1fr)_32px]";
function Rl({ teamId: t, member: s, onCancelInvite: n, canResend: r, onResent: i, actions: c }) {
  const [m, o] = a.useState(false), u = async () => {
    if (!m) {
      o(true);
      try {
        await Sl(t, s.id), await i(), E.success("Sent");
      } catch (y) {
        E.error(y instanceof Error ? y.message : "Failed to resend invitation");
      } finally {
        o(false);
      }
    }
  }, v = s.status === "pending", x = v ? "" : s.name?.trim(), h = v ? s.email : Zs(s), d = s.plan ?? s.subscription_status, w = n && e.jsxs("div", { className: "flex flex-wrap justify-end items-center gap-x-2 gap-y-1", children: [r && e.jsx("button", { type: "button", onClick: () => void u(), disabled: m, "aria-label": `Resend invite for ${s.email}`, className: I(us, "whitespace-nowrap py-1.5"), children: m ? "Sending\u2026" : "Resend" }), e.jsx("button", { type: "button", onClick: n, "aria-label": `Cancel invite for ${s.email}`, className: I(us, "whitespace-nowrap py-1.5"), children: "Cancel invite" })] });
  return e.jsxs("div", { "data-member-row": "", className: I("grid min-w-0 items-center gap-y-2 gap-x-3 border-b border-[#EBEDF0] px-3 py-3 last:border-b-0 md:min-h-[79px] md:gap-x-0 md:py-4 md:pl-4 md:pr-[22px]", yn), children: [e.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [e.jsx(Xs, { photoUrl: s.photo_url, alt: h, initials: Qs(x, s.email), className: I("text-sm", v ? "bg-[#B25F0C]/10 text-[#B25F0C]" : "bg-[#7048A8]/10 text-[#7048A8]") }), e.jsxs("div", { className: "flex min-w-0 flex-col gap-1 text-xs leading-[1.5] text-[#7A8699]", children: [e.jsx("div", { className: "truncate text-[13px] font-medium text-[#091E42] sm:overflow-visible sm:whitespace-normal sm:[overflow-wrap:anywhere]", children: h }), x && e.jsx("div", { className: "truncate sm:overflow-visible sm:whitespace-normal sm:[overflow-wrap:anywhere]", children: s.email }), e.jsx("span", { className: "capitalize sm:hidden", children: s.role }), v && e.jsxs("div", { children: [e.jsx("span", { className: "font-semibold text-[#D97707]", children: "Invited" }), s.invited_at && ` \xB7 Invite sent ${Fe(s.invited_at)}`] })] })] }), e.jsxs("div", { className: "justify-self-end flex max-w-[140px] flex-col items-end gap-2 text-right text-[13px] text-[#15294B] sm:contents", children: [d && d !== "none" && e.jsx("span", { className: "sm:hidden", children: ue(d) }), e.jsxs("div", { className: I("items-center justify-between gap-3", w ? "flex" : "hidden sm:flex"), children: [e.jsx("span", { className: "hidden sm:inline text-[13px] capitalize leading-[1.5] text-[#15294B]", children: s.role }), w] }), c.length > 0 && e.jsx("div", { className: "flex justify-end", children: e.jsx(gn, { name: h, items: c }) })] })] });
}
function $l() {
  return e.jsx("div", { role: "status", "aria-label": "Loading members", children: [0, 1, 2].map((t) => e.jsxs("div", { "aria-hidden": "true", className: "flex animate-pulse items-center gap-3 p-4", children: [e.jsx("div", { className: "h-8 w-8 rounded-full bg-[var(--border-light)]" }), e.jsxs("div", { className: "flex-1 space-y-2", children: [e.jsx("div", { className: "h-3.5 w-3/5 rounded bg-[var(--border-light)]" }), e.jsx("div", { className: "h-3 w-2/5 rounded bg-[var(--bg-tertiary)]" })] })] }, t)) });
}
const Bl = (t) => t ? Fe(t) : "period end", Tl = (t) => (`${t.firstName?.[0] ?? ""}${t.lastName?.[0] ?? ""}`.trim() || t.email[0]).toUpperCase(), Ml = ({ open: t, preview: s, isConfirming: n, onOpenChange: r, onConfirm: i }) => {
  const [c, m] = a.useState([]);
  a.useEffect(() => m([]), [s]);
  const o = s?.forced_off ?? 0, u = s?.currency ?? "usd", v = c.length === o, x = (h) => m((d) => d.includes(h) ? d.filter((w) => w !== h) : d.length < o ? [...d, h] : d);
  return e.jsx(je, { open: t, onOpenChange: r, children: e.jsxs(Re, { overlayClassName: gs, className: "w-[calc(100%-2rem)] max-w-lg gap-0 overflow-hidden p-0", children: [e.jsx("div", { className: "border-b border-[var(--border-light)] bg-[var(--bg-secondary)] px-6 py-5", children: e.jsxs(ms, { children: [e.jsx(Ye, { className: "text-2xl font-bold tracking-tight text-[var(--text-primary)]", children: "Confirm seat reduction" }), e.jsx(Ge, { className: "text-sm text-[var(--text-tertiary)]", children: "Review the billing adjustment before we update your subscription." })] }) }), s && e.jsxs("div", { className: "px-6 py-6", children: [e.jsxs("div", { className: "overflow-hidden rounded-lg border border-[var(--border-light)]", children: [e.jsxs("div", { className: "grid grid-cols-[1fr_auto] border-b border-[var(--border-light)] px-4 py-3 text-sm", children: [e.jsx("span", { className: "text-[var(--text-tertiary)]", children: "Seats removed" }), e.jsx("span", { className: "font-medium text-[var(--text-primary)]", children: s.seats_to_remove })] }), e.jsxs("div", { className: "grid grid-cols-[1fr_auto] border-b border-[var(--border-light)] px-4 py-3 text-sm", children: [e.jsx("span", { className: "text-[var(--text-tertiary)]", children: "New total seat count" }), e.jsx("span", { className: "font-medium text-[var(--text-primary)]", children: s.new_seat_count })] }), e.jsxs("div", { className: "grid grid-cols-[1fr_auto] items-baseline bg-[var(--bg-secondary)] px-4 py-3", children: [e.jsx("span", { className: "text-sm font-semibold text-[var(--text-primary)]", children: s.refund_as_credit ? "Credit on your next invoice" : "Refund to your card" }), e.jsx("span", { className: "text-lg font-bold text-[var(--text-primary)]", children: It(s.refund_amount, u) })] })] }), o > 0 && e.jsxs("div", { className: "mt-5", children: [e.jsxs("div", { className: "flex gap-3 rounded-lg bg-red-50 px-4 py-3", children: [e.jsx(Qr, { className: "mt-0.5 h-4 w-4 shrink-0 text-red-600" }), e.jsxs("p", { className: "text-sm leading-snug text-red-600", children: [s.empty_seats === 0 ? "No empty seats can absorb this reduction." : `Only ${s.empty_seats} empty seat(s) can absorb this reduction.`, " ", "Choose ", e.jsx("span", { className: "font-semibold", children: o }), " ", "member(s) to remove access from now \u2014 their grace-period seat is the one being removed."] })] }), e.jsxs("div", { className: "mt-3 flex items-center justify-between", children: [e.jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-[var(--text-tertiary)]", children: "Members in grace period" }), e.jsxs("span", { className: "text-xs font-medium text-[var(--text-tertiary)]", children: [c.length, " of ", o, " selected"] })] }), e.jsx("div", { className: "mt-2 flex flex-col gap-2", children: s.grace_members.map((h) => {
    const d = c.includes(h.id);
    return e.jsxs("button", { type: "button", onClick: () => x(h.id), className: `flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${d ? "border-[var(--accent-primary)] bg-[var(--bg-secondary)]" : "border-[var(--border-light)] bg-[var(--bg-primary)] hover:bg-[var(--bg-hover)]"}`, children: [e.jsx(Wa, { checked: d, className: "pointer-events-none" }), e.jsx("span", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary-light)] text-xs font-semibold text-[var(--accent-primary)]", children: Tl(h) }), e.jsxs("span", { className: "flex min-w-0 flex-col", children: [e.jsxs("span", { className: "truncate text-sm font-medium text-[var(--text-primary)]", children: [h.firstName, " ", h.lastName] }), e.jsx("span", { className: "truncate text-xs text-[var(--text-tertiary)]", children: h.email }), e.jsxs("span", { className: "text-xs text-[var(--text-tertiary)]", children: ["Access until ", Bl(h.expires_at)] })] })] }, h.id);
  }) })] }), e.jsxs("p", { className: "mt-4 text-xs leading-relaxed text-[var(--text-tertiary)]", children: [s.refund_as_credit ? "The prorated cost of the removed seat(s) stays as a credit on your next invoice." : "The prorated cost of the removed seat(s) is refunded to your card.", " ", "The lower recurring charge starts at your next billing date."] })] }), e.jsxs(za, { className: "border-t border-[var(--border-light)] bg-[var(--bg-secondary)] px-6 py-4", children: [e.jsx(X, { type: "button", variant: "outline", onClick: () => r(false), disabled: n, children: "Cancel" }), e.jsx(X, { type: "button", variant: "destructive", onClick: () => i(c), disabled: n || !s || !v, children: n ? "Processing..." : "Confirm reduction" })] })] }) });
};
function Il({ info: t, plan: s, payer: n }) {
  return e.jsxs(Ze, { className: "text-[#42526D]", icon: e.jsx(Vs, { className: "my-1 h-[18px] w-[18px] shrink-0" }), children: [e.jsxs("p", { children: ["You are on", " ", e.jsx("strong", { className: "font-semibold text-inherit", children: s }), " through this plan. Only admins", n ? e.jsxs(e.Fragment, { children: [" ", "like ", e.jsx("strong", { className: "font-semibold text-inherit", children: n })] }) : "", " ", "can add people or change plans."] }), t.message && e.jsx("p", { className: "mt-2", children: t.message }), t.seat_expires_at && e.jsxs("p", { className: "mt-2 text-[#D97707]", children: ["Your access ends on ", Fe(t.seat_expires_at)] })] });
}
function Ll(t) {
  const s = t.endsOn ? `ends ${t.endsOn}` : t.renewsOn && `renews ${t.renewsOn}`, n = !!t.bill && t.beforeDiscounts, r = t.spares.filter((o) => o.spare > 0), i = r.reduce((o, u) => o + u.spare, 0), c = `${i} spare: ${r.map((o) => `${o.spare} ${ue(o.tier)}`).join(", ")}`, m = "inline-flex h-[22px] items-center gap-1 rounded border border-[#DFE2E6] bg-[#F5F6F7] px-2 text-xs font-medium tracking-[-0.01em] text-black";
  return e.jsxs("div", { className: "flex min-w-0 flex-col items-start gap-1 text-sm leading-[1.8]", children: [e.jsxs("p", { className: "min-w-0 text-[#7A8699] md:flex md:flex-wrap md:gap-x-1", children: [e.jsxs("span", { className: "block font-semibold text-black md:inline", children: [e.jsx("span", { "data-seat-metric": "total", children: t.total }), " ", t.total === 1 ? "seat" : "seats", (t.bill || s) && e.jsx("span", { className: "hidden md:inline", children: " \xB7" })] }), [t.bill, s].filter(Boolean).join(" \xB7 ")] }), (n || t.onManageBilling) && e.jsxs("p", { className: "text-[13px] text-[#7A8699]", children: [n && "Before discounts", n && t.onManageBilling && " \xB7 ", t.onManageBilling && e.jsx("button", { type: "button", onClick: t.onManageBilling, className: Js, children: "Manage billing" })] }), i > 0 && (t.onRemoveSpare ? e.jsxs(dn, { children: [e.jsx(un, { asChild: true, children: e.jsxs("button", { type: "button", className: I(m, "hover:bg-[#EBEDF0]"), children: [c, e.jsx(Xa, { "aria-hidden": true, className: "h-3.5 w-3.5" })] }) }), e.jsx(mn, { align: "start", className: "z-[100002] font-Geist", children: r.map((o) => e.jsxs(xn, { onSelect: () => t.onRemoveSpare?.(o.tier), children: ["Remove a spare ", ue(o.tier), " seat"] }, o.tier)) })] }) : e.jsx("span", { className: m, children: c }))] });
}
function Ol(t) {
  return e.jsxs("div", { className: "flex flex-col items-center gap-2 rounded-xl border border-[#DFE2E6] bg-white px-4 py-6 text-center md:border-[#EBEDF0]", children: [e.jsx(ln, { icon: Vs }), e.jsx("h4", { className: "text-base font-semibold leading-[1.5] text-black", children: "Add people on a paid plan" }), e.jsx("p", { className: "max-w-[393px] text-[13px] leading-[1.8] text-[#42526D]", children: "You are on Free. Upgrade to add teammates by email and pick Research or Max for each of them." }), e.jsxs("div", { className: "mt-2 flex flex-wrap justify-center gap-2.5", children: [e.jsx("button", { type: "button", onClick: t.onComparePlans, className: I(re, tt), children: "Compare plans" }), e.jsxs("button", { type: "button", onClick: t.onAddPeople, className: I($e, tt), children: [e.jsx(fs, { className: "h-5 w-5" }), "Add people"] })] })] });
}
function Fa(t) {
  const s = Math.max(1, t.used_seats || 0), n = Math.max(s, t.total_seats || 0);
  return { available: n - s, total: n, used: s };
}
function Ra(t, s, n) {
  return t.seat_mode === "per_seat" && t.pools ? t.pools.map((r) => ({ tier: r.tier, spare: Math.max(0, r.spare), shortfall: Math.max(0, r.occupied - r.paid) })) : [{ tier: n, spare: s.available }];
}
function vn(t, s) {
  const n = new Map(s.map((o) => [o.tier, o.spare])), r = [], i = [], c = {};
  for (const o of t) {
    const u = n.get(o.tier) ?? 0;
    u > 0 ? (n.set(o.tier, u - 1), r.push(o)) : (i.push(o), c[o.tier] = (c[o.tier] ?? 0) + 1);
  }
  const m = s.reduce((o, u) => o + (c[u.tier] ? u.shortfall ?? 0 : 0), i.length);
  return { fromSpare: r, toBuy: i, buys: c, newSeats: m };
}
const $a = 400, Ul = "They already have a seat on this plan.";
function ql(t) {
  const { seat: s } = t, [n, r] = a.useState(t.initialEmails ?? []), [i, c] = a.useState(""), [m, o] = a.useState([]), u = s.plans?.choices.some((l) => l.tier === s.ownerTier) ? s.ownerTier : s.plans?.choices[0]?.tier ?? s.ownerTier, [v, x] = a.useState(u), [h, d] = a.useState({}), [w, y] = a.useState({ state: "idle" }), [b, k] = a.useState({}), [C, S] = a.useState(false), U = a.useId(), g = (l) => {
    const F = ka(l);
    r((j) => [...j, ...F.valid.filter((ye) => !j.includes(ye))]), o(F.invalid), c(F.invalid.join(" "));
  }, A = i.trim() ? [...n, ...ka(i).valid.filter((l) => !n.includes(l))] : n, B = A.flatMap((l) => {
    const F = s.holders.includes(l) ? Ul : b[l];
    return F ? [{ email: l, reason: F }] : [];
  }), O = A.filter((l) => !B.some((F) => F.email === l)).map((l) => ({ email: l, tier: h[l] ?? v })), { checkEmails: $ } = s, Q = $ ? O.filter((l) => !(l.email in b)).map((l) => l.email).join(" ") : "", se = Q !== "", { fromSpare: ne, toBuy: Z, buys: G, newSeats: ae } = vn(O, s.spares), ie = Z.length > 0 && s.canBuy, _ = s.canBuy ? O : ne, R = JSON.stringify(G), { quote: V } = s, oe = ie && !!s.plans && !se;
  a.useEffect(() => {
    if (!Q || !$ || C) return;
    let l = true;
    const F = Q.split(" "), j = setTimeout(() => {
      $(F).then((ye) => {
        if (!l) return;
        const me = new Map(ye.map((ke) => [ke.email.toLowerCase(), ke]));
        k((ke) => {
          const st = { ...ke };
          for (const Se of F) {
            const ee = me.get(Se);
            st[Se] = ee && !ee.ok ? ee.message : null;
          }
          return st;
        });
      }).catch(() => l && S(true));
    }, $a);
    return () => {
      l = false, clearTimeout(j);
    };
  }, [Q, $, C]), a.useEffect(() => {
    if (!oe) {
      y({ state: "idle" });
      return;
    }
    let l = true;
    y({ state: "loading" });
    const F = setTimeout(() => {
      V(JSON.parse(R)).then((j) => {
        l && y(j ? { state: "ready", preview: j } : { state: "failed" });
      }).catch(() => l && y({ state: "failed" }));
    }, $a);
    return () => {
      l = false, clearTimeout(F);
    };
  }, [oe, R, V]);
  const M = !_.length || se || m.length > 0 || t.busy, q = () => {
    M || t.onSubmit(_);
  }, H = (l) => r((F) => F.filter((j) => j !== l)), be = (l) => {
    x(l), d({});
  }, he = t.busy ? "Adding\u2026" : ie ? "Review and pay" : _.length ? `Add ${qe(_.length, "person", "people")}` : "Add people";
  return e.jsx(je, { open: t.open, onOpenChange: t.onOpenChange, children: e.jsxs(Re, { showCloseButton: false, overlayClassName: gs, className: I(Hs, "max-h-[90dvh] overflow-y-auto py-6"), children: [e.jsx(rn, { title: "Add people" }), e.jsx(Ge, { className: "sr-only", children: "Add teammates by email and choose a plan for each." }), e.jsxs("div", { className: "flex min-w-0 flex-col gap-3", children: [e.jsx("label", { htmlFor: U, className: "text-sm font-semibold leading-[1.2] text-black", children: "Emails" }), e.jsxs("div", { className: I("flex min-h-[64px] min-w-0 flex-wrap content-start items-center gap-2.5 rounded-xl border bg-white px-2 py-4 focus-within:border-[#A53E5A] focus-within:shadow-[0_0_7px_2px_rgba(165,62,90,0.2)]", m.length ? "border-[#D92D20]" : "border-[#DFE2E6]"), children: [n.map((l) => e.jsxs("span", { className: "inline-flex max-w-full items-center gap-2 rounded bg-[#F5F6F7] px-2 py-1 text-[13px] leading-[1.2] text-[#15294B]", children: [e.jsx("span", { className: "min-w-0 break-all", children: l }), e.jsx("button", { type: "button", "aria-label": `Remove ${l}`, onClick: () => H(l), className: "rounded text-[#15294B] hover:bg-[#DFE2E6]", children: e.jsx(et, { className: "h-4 w-4" }) })] }, l)), e.jsx("input", { id: U, "aria-label": "Email addresses", value: i, autoFocus: true, onChange: (l) => {
    o([]);
    const F = l.target.value;
    /[\s,;]$/.test(F) ? g(F) : c(F);
  }, onPaste: (l) => {
    l.preventDefault(), g(`${i} ${l.clipboardData.getData("text")}`);
  }, onKeyDown: (l) => {
    l.key === "Enter" ? (l.preventDefault(), i.trim() ? g(i) : q()) : l.key === "Backspace" && !i && n.length && r((F) => F.slice(0, -1));
  }, onBlur: () => i.trim() && g(i), placeholder: n.length ? "Paste or type more, separated by commas" : "Paste or type emails, separated by commas", className: "min-w-[140px] flex-1 bg-transparent px-2 py-1 text-[13px] leading-[1.2] outline-none placeholder:text-[#6B788E]" })] }), m.length > 0 && e.jsxs("span", { className: "text-xs text-[#D92D20]", children: [m.join(", "), " ", m.length === 1 ? "isn't" : "aren't", " ", "an email address."] }), B.map((l) => e.jsxs("span", { className: "text-xs text-[#D92D20]", children: ["Skipping ", l.email, ". ", l.reason] }, l.email))] }), s.plans && e.jsxs("div", { className: "flex flex-col gap-3", children: [e.jsxs("div", { className: "flex items-center justify-between gap-3", children: [e.jsx("span", { className: "text-sm font-semibold leading-[1.2] text-black", children: "Plan for everyone" }), e.jsxs("span", { className: "flex items-center gap-2.5", children: [e.jsx(Is, { value: v, choices: s.plans.choices, interval: s.plans.interval, title: "Plan for everyone", onChange: be }), v === s.ownerTier && e.jsx("span", { className: "text-xs leading-[1.2] text-[#15294B]", children: "Your workspace plan" })] })] }), O.length > 0 && e.jsx("ul", { className: "flex flex-col border-t border-[#EBEDF0]", children: O.map((l) => e.jsxs("li", { className: "flex items-center justify-between gap-3 border-b border-[#EBEDF0] py-3", children: [e.jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [e.jsx(Xs, { alt: l.email, initials: nn(l.email), className: "bg-[#7048A8]/10 text-[13px] text-[#7048A8]" }), e.jsx("span", { className: "min-w-0 truncate text-[13px] leading-[1.5] text-[#091E42]", children: l.email })] }), e.jsxs("span", { className: "flex shrink-0 items-center gap-3", children: [e.jsx(Is, { value: l.tier, choices: s.plans.choices, interval: s.plans.interval, title: `${l.email}\u2019s plan`, onChange: (F) => d((j) => ({ ...j, [l.email]: F })) }), e.jsx("button", { type: "button", "aria-label": `Don\u2019t add ${l.email}`, onClick: () => H(l.email), className: "text-[#42526D]", children: e.jsx(et, { className: "h-4 w-4" }) })] })] }, l.email)) })] }), e.jsx("div", { role: "status", className: I("flex flex-col gap-2 rounded-xl px-4 py-3.5 text-xs leading-[1.8] tracking-[-0.01em] shadow-[0_0.347px_0.693px_rgba(0,77,167,0.08),0_0_0_0.173px_rgba(0,41,102,0.12)]", Z.length && !s.canBuy ? "border-[0.5px] border-[#D92D20] bg-[rgba(254,228,226,0.5)] text-[#D92D20]" : "bg-[#F5F6F7] text-[#42526D]"), children: e.jsx(zl, { seat: s, checking: se, checkFailed: C, onRetryCheck: () => S(false), people: O.length, fromSpare: ne.length, toBuy: Z.length, newSeats: ae, quote: w }) }), e.jsxs("div", { className: "flex gap-2", children: [e.jsx("button", { type: "button", onClick: q, disabled: M, className: I($e, tt), children: he }), e.jsx("button", { type: "button", onClick: () => t.onOpenChange(false), className: an, children: "Cancel" })] })] }) });
}
function zl(t) {
  const { seat: s, quote: n } = t, r = s.spares.reduce((c, m) => c + m.spare, 0), i = t.fromSpare > 0 && `${qe(t.fromSpare, "person uses a spare seat", "people use spare seats")}, nothing to pay for them.`;
  return t.people ? t.checkFailed ? e.jsxs("p", { children: ["We could not check these addresses.", " ", e.jsx("button", { type: "button", onClick: t.onRetryCheck, className: Js, children: "Try again" })] }) : t.checking ? e.jsx("p", { children: "Checking the addresses\u2026" }) : t.toBuy ? s.ending ? e.jsxs("p", { children: [i && `${i} `, s.ending.note, " ", e.jsx(on, { onOpen: s.ending.onResume, purpose: "to add people" })] }) : s.canBuy ? e.jsxs(e.Fragment, { children: [i && e.jsx("p", { children: i }), n.state === "ready" ? e.jsx(Mi, { quote: n.preview, interval: s.plans?.interval }) : e.jsxs("p", { children: [e.jsxs("span", { className: "font-semibold text-[#091E42]", children: [qe(t.newSeats, "new seat", "new seats"), " needed."] }), " ", n.state === "loading" ? "Checking the price\u2026" : "You see the exact charge before you pay."] })] }) : e.jsxs("p", { children: [i && `${i} `, "Ask ", s.ownerName, " to add seats for", " ", qe(t.toBuy, "person", "people"), "."] }) : e.jsxs("p", { children: ["Uses ", qe(t.fromSpare, "spare seat", "spare seats"), ". Nothing to pay."] }) : e.jsxs("p", { children: ["You have ", qe(r, "spare seat", "spare seats"), "."] });
}
const Wl = "mailto:support@answerthis.io";
async function Yl() {
  const t = window.open("", "_blank");
  try {
    const { url: s } = await Ya("payment_method_update");
    t ? t.location.href = s : window.location.href = s;
  } catch {
    t?.close(), E.error("Could not open your billing settings. Try again.");
  }
}
function Gl(t) {
  const s = Ks(), n = t.payment !== null, r = (i) => !i && !t.retrying && t.onClose();
  return s ? e.jsx(Ii, { open: n, onOpenChange: r, className: "px-3 pb-[calc(24px+env(safe-area-inset-bottom))] pt-4", children: t.payment && e.jsx(Ba, { ...t, payment: t.payment, title: Kn }) }) : e.jsx(je, { open: n, onOpenChange: r, children: e.jsx(Re, { "aria-describedby": void 0, showCloseButton: false, overlayClassName: gs, className: Hs, children: t.payment && e.jsx(Ba, { ...t, payment: t.payment, title: Ye }) }) });
}
function Ba(t) {
  const [s, n] = a.useState(false), { card: r, message: i } = t.payment.failure, c = t.title, m = async () => {
    n(true), await Yl(), n(false);
  }, o = I(tt, "w-full gap-2.5");
  return e.jsxs("div", { className: "flex flex-col gap-6", children: [e.jsxs("div", { className: "flex items-center justify-between", children: [e.jsx(ln, { icon: rs }), e.jsx("button", { type: "button", "aria-label": "Close", disabled: t.retrying, onClick: t.onClose, className: "text-[#42526D]", children: e.jsx(et, { className: "h-5 w-5" }) })] }), e.jsxs("div", { className: "flex flex-col gap-2", children: [e.jsx(c, { className: "text-base font-semibold leading-[1.5] text-[#091E42]", children: "Your payment didn\u2019t go through" }), e.jsxs("p", { className: "text-sm leading-[1.8] text-[#5D6B82]", children: ["Your bank declined", " ", r ? `the ${Sa(r.brand)} ending ${r.last4}` : "the payment", ". You have not been charged, and you can try again with another card or payment method."] })] }), e.jsxs("div", { className: "overflow-hidden rounded-xl border border-[#EBEDF0] text-sm leading-[1.5]", children: [e.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-[#EBEDF0] px-2.5 py-3", children: [e.jsx("span", { className: "text-[#6B788E]", children: "Plan" }), e.jsx("span", { className: "font-medium text-[#091E42]", children: t.payment.plan })] }), e.jsxs("div", { className: "flex items-center justify-between gap-3 px-2.5 py-3", children: [e.jsx("span", { className: "text-[#6B788E]", children: "Card" }), e.jsxs("span", { className: "flex items-center gap-2 font-medium text-[#091E42]", children: [r && `${Sa(r.brand)} \u2022\u2022\u2022\u2022 ${r.last4}`, e.jsx("span", { className: "rounded bg-[rgba(254,228,226,0.5)] px-2 py-0.5 text-xs text-[#D92D20]", children: "Declined" })] })] })] }), e.jsxs("div", { className: "flex gap-2 rounded-xl border border-[#EBEDF0] px-2.5 py-3 text-sm leading-[1.8] text-[#505F79]", children: [e.jsx(Hr, { "aria-hidden": true, className: "mt-1 h-4 w-4 shrink-0" }), e.jsxs("p", { children: [i || "This usually means the card has a spending limit, not enough funds, or blocks online payments.", " ", "Your bank can tell you the exact reason."] })] }), e.jsxs("div", { className: "flex flex-col items-center gap-4", children: [e.jsxs("div", { className: "flex w-full flex-col gap-2", children: [e.jsxs("button", { type: "button", disabled: s || t.retrying, onClick: m, className: I($e, o), children: [e.jsx(rs, { "aria-hidden": true, className: "h-5 w-5" }), "Try another card"] }), e.jsxs("button", { type: "button", disabled: s || t.retrying, onClick: m, className: I(re, o), children: [e.jsx(rs, { "aria-hidden": true, className: "h-[18px] w-[18px]" }), "Use a different payment method"] })] }), e.jsxs("div", { className: "flex gap-4 text-sm leading-[1.8] text-[#505F79]", children: [e.jsxs("button", { type: "button", disabled: t.retrying, onClick: t.onRetry, className: "inline-flex items-center gap-2 hover:text-[#091E42] disabled:opacity-50", children: [e.jsx(Jr, { "aria-hidden": true, className: "h-4 w-4" }), t.retrying ? "Retrying\u2026" : "Retry this card"] }), e.jsx("a", { href: Wl, className: "hover:text-[#091E42]", children: "Contact support" })] })] })] });
}
const os = (t) => t.length > 1 ? `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}` : t[0] ?? "", Vl = (t) => [...new Set(t.map((s) => s.tier))].map((s) => {
  const n = t.filter((r) => r.tier === s).map((r) => ut(r.email));
  return `${os(n)} ${n.length === 1 ? "gets" : "get"} ${ue(s)}.`;
}).join(" "), Kl = ({ onOpenBilling: t, addPeopleEmails: s, onLoaded: n, actionsRef: r }) => {
  const [i, c] = a.useState(null), [m, o] = a.useState(null), [u, v] = a.useState(true), [x, h] = a.useState(""), [d, w] = a.useState(() => s ? { key: Date.now(), emails: s } : null), [y, b] = a.useState(false), [k, C] = a.useState(null), [S, U] = a.useState(null), [g, A] = a.useState(false), [B, O] = a.useState(null), [$, Q] = a.useState(null), [se, ne] = a.useState(false), [Z, G] = a.useState(null), [ae, ie] = a.useState(false), [_, R] = a.useState(null), [V, oe] = a.useState(null), { closeModal: M } = mt(), { user: q, openUpgradePopup: H } = we(), be = () => {
    M(), H("settings_seats");
  }, he = a.useRef(0), l = async () => {
    const p = ++he.current;
    try {
      const [N, D] = await Promise.all([ds(), zs()]);
      if (p !== he.current) return;
      c(N), o(D), n(N);
    } catch (N) {
      if (p !== he.current) return;
      console.error("Error loading seat info:", N), E.error("Failed to load seat information");
    } finally {
      p === he.current && v(false);
    }
  };
  a.useImperativeHandle(r, () => ({ reload: l, give: (p) => w({ key: Date.now(), emails: [p] }) })), a.useEffect(() => {
    l();
    const p = () => {
      document.visibilityState === "visible" && l();
    };
    return window.addEventListener("focus", p), document.addEventListener("visibilitychange", p), () => {
      window.removeEventListener("focus", p), document.removeEventListener("visibilitychange", p);
    };
  }, []);
  const F = a.useCallback(async (p) => {
    try {
      return await Qn(p), null;
    } catch (N) {
      if (N instanceof ja) return N.preview;
      throw N;
    }
  }, []);
  if (u) return e.jsx("div", { className: "flex h-64 items-center justify-center", children: e.jsx("div", { className: "text-sm text-[#6B788E]", children: "Loading..." }) });
  if (!i) return e.jsx(Ze, { className: "bg-[#FEF3F2] text-[#B42318]", children: "Failed to load seat information." });
  const j = i, ye = Li(j), me = j.can_manage_seats ?? !j.is_seat_holder, ke = m?.is_pro === false && !me && !j.paused, st = j.is_seat_holder && !me, Se = Fa(j), ee = j.seat_mode === "per_seat", fe = ye.find((p) => p.is_owner), xe = ye.find((p) => p.is_self), Ne = j.owner_tier ?? fe?.seat_tier ?? fe?.level ?? q?.level ?? "paid", xt = fe && `${fe.firstName} ${fe.lastName}`.trim() || j.managed_owner_email || j.parent_email || "the plan owner", Be = j.can_buy ?? !!j.is_owner, Te = j.interval ?? m?.plan_type ?? "monthly", pt = j.currency ?? "usd", le = j.renews_at ? ns(j.renews_at) : void 0, Ve = j.ends_at ? ns(j.ends_at) : void 0, ht = j.is_owner && !Be ? { note: Ve ? `Your plan ends ${Ve}.` : "Your plan is set to cancel.", onResume: t } : void 0, Me = Ra(j, Se, Ne), ft = ee ? (j.allowed_tiers ?? []).map((p) => j.pools?.find((N) => N.tier === p) ?? { tier: p }) : [], at = ft.length ? { choices: ft, interval: Te, renewsOn: le } : void 0, Ke = Oi(ye), gt = Ke.filter((p) => Ui(p, x)), nt = (p) => `${os([...new Set(p)].map(ue))}, ${Te}`, bt = async (p) => {
    const N = [];
    for (const D of p) try {
      await ir(D.email, "", "", ee ? D.tier : void 0), N.push(D.email);
    } catch (J) {
      E.error(`${D.email}: ${pe(J, "Failed to assign seat")}`);
    }
    return N;
  }, Lt = async (p, N) => {
    p.length && (w(null), oe({ emails: p, paid: N })), await l();
  }, Qe = (p, N, D, J, te) => {
    if (p instanceof wa) {
      if (p.paymentFailed) {
        O({ payment: { plan: N, failure: p.paymentFailed }, retry: D }), te(false);
        return;
      }
      p.invoiceUrl && window.open(p.invoiceUrl, "_blank"), E.info("Finish the payment on Stripe. The seats you pay for then show as spare."), te(!!p.invoiceUrl);
      return;
    }
    if (p instanceof ja) {
      J(p.preview), E.warning("The price changed. Check the new amount before you pay.");
      return;
    }
    E.error(pe(p, "Payment failed"));
  }, Ee = async (p, N, D) => {
    const { toBuy: J, buys: te } = vn(p, N);
    if (!J.length || !Be) return false;
    let ve;
    try {
      ve = await F(ee ? te : J.length);
    } catch (Ae) {
      if (!(Ae instanceof wa && Ae.waiting)) throw Ae;
      return Ot(Ae, Ae.waiting, p, te), true;
    }
    return ve ? (C({ preview: ve, people: p, buys: te, notice: D }), true) : false;
  }, Ot = (p, N, D, J) => {
    if (!N.isThisPurchase) {
      const te = p.invoiceUrl;
      E.error("An earlier seat payment is still waiting, so nobody was added. Pay it, or try again after Stripe cancels it within a day. Nothing was charged.", te ? { action: { label: "Pay it on Stripe", onClick: () => window.open(te, "_blank") } } : void 0);
      return;
    }
    Ut(p, N.targetSeatCount, D, J);
  }, Ut = (p, N, D, J) => Qe(p, nt(D.map((te) => te.tier)), () => yt(N, D, J), (te) => {
    O(null), C({ preview: te, people: D, buys: J });
  }, (te) => {
    te && (O(null), w(null));
  }), yt = async (p, N, D) => {
    try {
      await Rs(p, { seatsByTier: ee ? D : void 0, retry: true });
    } catch (J) {
      if (J instanceof _s) {
        O(null), await jt(N, J.message);
        return;
      }
      Ut(J, p, N, D);
      return;
    }
    await vt(N, null);
  }, vt = async (p, N) => {
    C(null), O(null), w(null), b(true);
    try {
      const D = await bt(p);
      oe({ emails: D, paid: N, failed: p.map((J) => J.email).filter((J) => !D.includes(J)) }), await l();
    } finally {
      b(false);
    }
  }, qt = async (p) => {
    b(true);
    try {
      if (await Ee(p, Me)) return;
      await Lt(await bt(p), null);
    } catch (N) {
      E.error(`No seats were bought, so nobody was added: ${pe(N, "Failed to add seats")}`);
    } finally {
      b(false);
    }
  }, jt = async (p, N) => {
    try {
      const D = await ds();
      c(D);
      const J = Ra(D, Fa(D), Ne);
      if (await Ee(p, J, N)) return;
      C(null), E.warning(N);
    } catch (D) {
      C(null), E.error(pe(D, N));
    }
  }, zt = async (p = false) => {
    if (!k) return;
    const { preview: N, people: D, buys: J } = k;
    A(true);
    try {
      await Rs(N.target_seat_count, { seatsByTier: ee ? J : void 0, additionalSeats: ee ? void 0 : N.additional_seats_added, expectedProration: N.proration_amount, prorationDate: N.proration_date, retry: p }), await vt(D, It(N.proration_amount, N.currency, true));
    } catch (te) {
      if (te instanceof _s) {
        await jt(D, te.message);
        return;
      }
      Qe(te, nt(D.map((ve) => ve.tier)), () => zt(true), (ve) => C({ ...k, preview: ve, retry: false }), (ve) => {
        ve ? (C(null), w(null)) : C({ ...k, retry: true });
      });
    } finally {
      A(false);
    }
  }, Ie = async (p = false) => {
    if (S) {
      A(true);
      try {
        const N = await ar(S.row.seat.id, S.tier, { expectedProration: S.preview.proration_amount, prorationDate: S.preview.proration_date, retry: p });
        E.success(N.message || `${S.row.name || S.row.email} is moving to ${ue(S.tier)}.`), U(null), O(null), await l();
      } catch (N) {
        Qe(N, nt([S.tier]), () => Ie(true), (D) => U({ ...S, preview: { ...S.preview, ...D }, retry: false }), (D) => U(D ? null : { ...S, retry: true }));
      } finally {
        A(false);
      }
    }
  }, Le = async () => {
    if (B) {
      A(true);
      try {
        await B.retry();
      } finally {
        A(false);
      }
    }
  }, Wt = async (p) => {
    const N = ee ? p : void 0;
    try {
      const D = await Jn(1, N);
      E.success(D.message), await l();
    } catch (D) {
      if (D instanceof Xn) {
        Q({ preview: D.preview, tier: N });
        return;
      }
      E.error(pe(D, "Failed to remove the spare seat"));
    }
  }, Pe = async (p) => {
    if ($) try {
      ne(true);
      const N = await rr($.preview.seats_to_remove, p, $.tier, $.preview);
      E.success(N.message), Q(null), await l();
    } catch (N) {
      E.error(pe(N, "Failed to remove the spare seat")), N instanceof _s && (Q(null), await l());
    } finally {
      ne(false);
    }
  }, Yt = async () => {
    if (Z) {
      ie(true);
      try {
        const p = await nr(Z.row.seat.id, true);
        p.message && E.success(p.message), G(null), oe(null), await l();
      } catch (p) {
        E.error(pe(p, "Failed to remove"));
      } finally {
        ie(false);
      }
    }
  }, rt = { onSeatRole: async (p, N) => {
    try {
      await sr(p.seat.id, N), E.success(N === "admin" ? "Member promoted to admin" : "Admin set to member"), await l();
    } catch (D) {
      E.error(pe(D, "Failed to update member role"));
    }
  }, onRemoveSeat: (p) => G({ kind: "seat", row: p, planName: ue(ls(p)) }), onUndoRemoval: async (p) => {
    const N = p.name || p.email;
    if (confirm(`Cancel the scheduled removal for ${N}? Their seat will be restored.`)) try {
      R(p.seat.id);
      const D = await tr(p.seat.id);
      E.success(D.message), await l();
    } catch (D) {
      E.error(pe(D, "Failed to cancel removal"));
    } finally {
      R(null);
    }
  }, onMove: async (p, N) => {
    try {
      U({ row: p, tier: N, preview: await er(p.seat.id, N) });
    } catch (D) {
      E.error(pe(D, "Failed to price the plan change"));
    }
  }, onResend: async (p) => {
    try {
      await Zn(p.seat.id), E.success(`Welcome email sent to ${p.email}`);
    } catch (N) {
      E.error(pe(N, "Failed to send the email"));
    }
  } }, wt = { holders: cn(j), canBuy: Be, ending: ht, ownerName: xt, ownerTier: Ne, spares: Me, plans: at ? { choices: ft, interval: Te } : null, quote: F, checkEmails: j.seat_mode ? Hn : null }, Gt = () => w({ key: Date.now() });
  if (ke) return e.jsx(Ol, { onComparePlans: be, onAddPeople: be });
  const ge = S && ue(S.tier), Ce = S ? S.row.name || S.row.email : "", Oe = S?.preview.period_end ? ns(S.preview.period_end) : le, De = S && { up_charge: { title: `Move ${Ce} to ${ge}?`, summary: `${ut(Ce)} gets ${ge} right away: ${os(qi(S.tier, true))}.`, primary: `Pay ${It(S.preview.proration_amount, S.preview.currency, true)} and upgrade`, note: `Moving someone down works the same way, but starts on ${Oe} with nothing to pay today.` }, down_at_renewal: { title: `Move ${Ce} to ${ge}?`, summary: `${ut(Ce)} keeps ${ue(ls(S.row))} until ${Oe}, then moves to ${ge}. Nothing to pay today.`, primary: `Move on ${Oe}` }, spare: { title: `Move ${Ce} to ${ge}?`, summary: `${ut(Ce)} moves to a spare ${ge} seat now. Their ${ue(ls(S.row))} seat becomes a spare. Nothing to pay.`, primary: `Move to ${ge}` }, revert_pending: { title: `Keep ${Ce} on ${ge}?`, summary: `${ut(Ce)} stays on ${ge}. The move planned for ${Oe} is cancelled. Nothing to pay.`, primary: `Keep ${ge}` } }[S.preview.kind], ce = S?.preview.kind === "up_charge" || S?.preview.kind === "down_at_renewal";
  return e.jsxs("div", { className: "flex min-w-0 flex-col gap-6 font-Geist", children: [j.managed_owner_email && e.jsx("div", { className: "rounded-lg border border-[#DFE2E6] bg-[#F5F6F7] px-4 py-3", children: e.jsxs("p", { className: "text-sm text-[#6B788E]", children: ["Managing seats for", " ", e.jsx("span", { className: "font-medium text-[#262626]", children: j.managed_owner_email })] }) }), j.paused && e.jsxs(Ze, { className: "text-[#42526D]", children: ["Your plan is paused.", " ", e.jsx(on, { onOpen: t, purpose: "to change seats" })] }), st && e.jsx(Il, { info: j, plan: ue(xe?.seat_tier ?? xe?.level ?? q?.level), payer: fe ? xt : j.parent_email ?? j.managed_owner_email }), V && e.jsxs("div", { role: "status", className: "flex items-center gap-2 rounded-xl border-[0.5px] border-[#039855] bg-[rgba(209,250,223,0.5)] px-4 py-3 text-sm leading-[1.5] tracking-[-0.01em] text-[#039855] shadow-[0_0.347px_0.693px_rgba(0,77,167,0.08),0_0_0_0.173px_rgba(0,41,102,0.12)]", children: [e.jsx(Xr, { "aria-hidden": true, className: "h-5 w-5 shrink-0" }), e.jsxs("span", { children: [e.jsxs("strong", { className: "font-semibold text-inherit", children: [qe(V.emails.length, "person", "people"), " added."] }), " ", V.emails.length > 0 && "We emailed them.", V.paid && ` Paid ${V.paid}.`, !!V.failed?.length && ` Not added: ${os(V.failed)}. Their seats stay spare for you to give.`] })] }), me && e.jsxs("div", { className: "flex min-w-0 flex-wrap items-start justify-between gap-x-2 gap-y-4", children: [e.jsx("div", { className: "min-w-0 flex-1", children: e.jsx(Ll, { total: Se.total, bill: j.bill_cents != null ? `${It(j.bill_cents, pt, true)} a ${zi(Te)}` : void 0, beforeDiscounts: j.has_discount, renewsOn: le, endsOn: Ve, spares: Me, onRemoveSpare: j.is_owner ? Wt : void 0, onManageBilling: j.is_owner ? t : void 0 }) }), e.jsxs("label", { className: "order-last flex w-full min-w-0 items-center gap-2 rounded-lg border border-[#DFE2E6] bg-white px-3 py-2 text-[#505F79] shadow-[0_0.693px_1.04px_rgba(0,77,167,0.06)] md:order-none md:w-[165px]", children: [e.jsx(Zr, { className: "h-4 w-4 shrink-0" }), e.jsx("input", { "aria-label": "Search people", placeholder: "Search people", value: x, onChange: (p) => h(p.target.value), className: "min-w-0 flex-1 bg-transparent text-[13px] leading-[1.5] tracking-[-0.01em] outline-none placeholder:text-[#505F79]" })] }), e.jsxs("button", { type: "button", "data-seat-primary-action": true, onClick: Gt, disabled: y, className: I($e, tt), children: [e.jsx(fs, { className: "h-5 w-5" }), "Add people"] })] }), Ke.length > 0 && e.jsx(Dl, { rows: gt, perms: { canManageSeats: me, canChangeSeatRoles: !!j.is_owner, canResend: me && !!j.seat_mode, selfEmail: q?.email }, actions: rt, planPicker: at, highlighted: new Set(V?.emails.map((p) => p.toLowerCase()) ?? []), undoingId: _ }), me && e.jsxs(Ze, { className: "text-[#42526D]", children: [ee ? "Each person is one paid seat on the plan you pick for them." : `Each person is one paid seat on your ${ue(Ne)} plan.`, " ", "Admins can give spare seats and remove people. Only the owner pays."] }), d && me && e.jsx(ql, { open: !k, onOpenChange: (p) => !p && !y && w(null), seat: wt, initialEmails: d.emails, busy: y, onSubmit: qt }, d.key), e.jsx(Ls, { open: k !== null && B === null, preview: k?.preview ?? null, isConfirming: g, title: k ? `Add ${qe(k.people.length, "person", "people")}?` : void 0, summary: k && `${Vl(k.people)} We email them once you pay.`, interval: Te, notice: k?.notice, cancelLabel: "Back", onOpenChange: (p) => !p && !g && C(null), onConfirm: () => zt(!!k?.retry) }), e.jsx(Ls, { open: S !== null && B === null, preview: S && (ce ? S.preview : { ...S.preview, recurring_delta_cents: void 0 }), isConfirming: g, title: De?.title, summary: De?.summary, people: 1, interval: Te, currentBillCents: j.bill_cents ?? void 0, note: De && "note" in De ? De.note : void 0, primaryLabel: De?.primary, blockedReason: S?.preview.requires_owner && !Be ? ht ? `${ht.note} Resume it in Plan and billing to upgrade.` : `Only ${xt} can pay for upgrades.` : void 0, onOpenChange: (p) => !p && !g && U(null), onConfirm: () => Ie(!!S?.retry) }), e.jsx(Gl, { payment: B?.payment ?? null, retrying: g, onRetry: Le, onClose: () => O(null) }), e.jsx(bn, { target: Z, busy: ae, onClose: () => G(null), onRemove: Yt }), e.jsx(Ml, { open: $ !== null, preview: $?.preview ?? null, isConfirming: se, onOpenChange: (p) => {
    !p && !se && Q(null);
  }, onConfirm: Pe })] });
}, Ql = (t) => {
  const { activeWorkspace: s } = xs(), { user: n } = we(), r = a.useRef(null), [i, c] = a.useState(null), [m, o] = a.useState(0), u = a.useCallback((v) => {
    c(v), o((x) => x + 1);
  }, []);
  return e.jsxs("div", { className: "flex min-w-0 flex-col gap-6", children: [e.jsx(Kl, { ...t, onLoaded: u, actionsRef: r }), (n?.shows_workspace_tabs ?? true) && e.jsx(Fl, { seatsVersion: m, onSeatsChanged: async () => {
    await r.current?.reload();
  }, seats: i?.can_manage_seats ? { holders: cn(i), onGive: (v) => r.current?.give(v) } : void 0 }, s?.id)] });
}, Hl = ({ open: t, onOpenChange: s, hasPassword: n, onReauth: r }) => {
  const [i, c] = a.useState(""), [m, o] = a.useState(""), [u, v] = a.useState(null), [x, h] = a.useState(), [d, w] = a.useState(), [y, b] = a.useState(false), k = a.useRef(0), C = (g) => {
    g || (k.current += 1, b(false), c(""), o(""), v(null), w(void 0), h(void 0)), s(g);
  }, S = async (g) => {
    g.preventDefault(), w(void 0), h(void 0), b(true);
    const A = ++k.current;
    try {
      const B = await vi(i.trim(), n ? m : null);
      A === k.current && v(B.new_email);
    } catch (B) {
      if (A !== k.current) return;
      const O = ji(B);
      h(O), w(wi(O));
    } finally {
      A === k.current && b(false);
    }
  }, U = e.jsx("p", { className: "text-sm text-[#42526D]", children: "After you confirm, sign in with your new email address using the email sign-in link. Your old Google account will no longer sign in to this account." });
  return e.jsx(je, { open: t, onOpenChange: C, children: e.jsxs(Re, { className: "z-[100003] max-w-md", overlayClassName: "z-[100002] bg-black/40", children: [e.jsxs(ms, { className: "min-w-0", children: [e.jsx(Ye, { children: "Change email address" }), e.jsx(Ge, { className: "[overflow-wrap:anywhere]", children: u ? `We sent an email to ${u}. Open the link in it within 1 hour to confirm; your email stays the same until then. After the change, other devices are signed out.` : "We will send a confirmation link to your new email address." })] }), u ? e.jsxs(e.Fragment, { children: [!n && U, e.jsx(X, { onClick: () => C(false), children: "Done" })] }) : e.jsxs("form", { onSubmit: S, className: "flex flex-col gap-4", children: [e.jsxs("div", { className: "flex flex-col gap-1.5", children: [e.jsx(Na, { htmlFor: "change-email-new", children: "New email address" }), e.jsx(cs, { id: "change-email-new", type: "email", required: true, autoComplete: "email", value: i, onChange: (g) => c(g.target.value) })] }), n ? e.jsxs("div", { className: "flex flex-col gap-1.5", children: [e.jsx(Na, { htmlFor: "change-email-password", children: "Password" }), e.jsx(cs, { id: "change-email-password", type: "password", required: true, autoComplete: "current-password", value: m, onChange: (g) => o(g.target.value) })] }) : U, d && e.jsx("p", { role: "alert", className: "text-sm text-[#D92D20]", children: d }), x === "reauth_required" && e.jsx(X, { type: "button", variant: "outline", onClick: r, children: "Sign in again" }), e.jsx(X, { type: "submit", disabled: y, children: y ? "Sending..." : "Send confirmation link" })] })] }) });
}, Jl = [{ title: "Answers", rows: [{ title: "An answer is ready", description: "An email or in-app notice when your answer finishes.", email: "email_on_results", app: "app_on_results" }] }, { title: "Systematic reviews", rows: [{ title: "A step needs your review", description: "Screening conflicts, eligibility questions, low-confidence extractions.", email: "email_on_slr_review", app: "app_on_slr_review" }, { title: "A step finishes", description: "Fetching, screening, extraction and writing.", email: "email_on_slr_finish", app: "app_on_slr_finish" }] }, { title: "Team", rows: [{ title: "Workspace activity", description: "Email for joins; in-app notices for invitations, joins and seats. Invitation emails and pending invitations are not affected.", email: "email_on_team", app: "app_on_team" }] }, { title: "From AnswerThis", rows: [{ title: "Product updates and tips", description: "New features and research tips.", email: "email_on_promo" }] }], Es = /* @__PURE__ */ new Set();
function Xl(t) {
  return e.jsx(lr, { ...t, className: "h-4 w-7 data-[state=checked]:bg-[#A53E5A] data-[state=unchecked]:bg-[#DFE2E6] md:h-5 md:w-[37.7px] [&>span]:h-3 [&>span]:w-3 md:[&>span]:h-4 md:[&>span]:w-4 [&>span[data-state=checked]]:translate-x-3 md:[&>span[data-state=checked]]:translate-x-[17.7px]" });
}
function Zl() {
  const [t, s] = a.useState({}), [n, r] = a.useState(true), [i, c] = a.useState(false), [m, o] = a.useState(/* @__PURE__ */ new Set()), u = a.useRef(/* @__PURE__ */ new Set());
  a.useEffect(() => {
    let h = true;
    return Promise.allSettled([...Es]).then(bl).then((d) => {
      h && s(d);
    }).catch(() => {
      h && (c(true), E.error("Failed to load notification preferences"));
    }).finally(() => {
      h && r(false);
    }), () => {
      h = false;
    };
  }, []);
  async function v(h, d) {
    if (u.current.has(h)) return;
    const w = t[h];
    u.current.add(h), o(new Set(u.current)), s((k) => ({ ...k, [h]: d }));
    const y = yl({ [h]: d }), b = y.then(() => {
    }, () => {
    });
    Es.add(b), b.then(() => Es.delete(b));
    try {
      await y;
    } catch {
      s((k) => ({ ...k, [h]: w })), E.error("Failed to update preference");
    } finally {
      u.current.delete(h), o(new Set(u.current));
    }
  }
  if (n) return e.jsx("p", { className: "text-sm text-[#5D6B82]", children: "Loading preferences..." });
  if (i) return e.jsx("p", { role: "alert", children: "Could not load notification preferences. Please reopen this tab to try again." });
  const x = Jl.map((h) => ({ ...h, rows: h.rows.filter((d) => t[d.email] !== void 0 || d.app !== void 0 && t[d.app] !== void 0) })).filter((h) => h.rows.length > 0);
  return e.jsxs("div", { className: "min-w-0 font-Geist", children: [e.jsx("p", { className: "mb-3 text-sm leading-[1.8] text-black md:hidden", children: "Choose what reaches your inbox and what stays in the app." }), e.jsxs("div", { className: "space-y-4 md:space-y-0 md:overflow-hidden md:rounded-2xl md:border md:border-[#DFE2E6]", children: [e.jsxs("div", { className: "hidden grid-cols-[minmax(0,1fr)_184px] border-b border-[#EBEDF0] bg-[#F5F6F7] py-4 pl-4 pr-8 text-xs font-medium text-[#8993A4] md:grid", children: [e.jsx("span", { children: "Notify me when" }), e.jsxs("div", { className: "flex justify-between", children: [e.jsx("span", { className: "w-[37.7px] whitespace-nowrap text-center", children: "Email" }), e.jsx("span", { className: "w-[37.7px] whitespace-nowrap text-center", children: "In the app" })] })] }), x.map((h) => e.jsxs("section", { className: "md:border-b md:border-[#EBEDF0] md:last:border-b-0", children: [e.jsx("h3", { className: "mb-2 py-1 text-xs font-medium uppercase leading-[1.8] text-[#A6AEBB] md:mb-0 md:border-b md:border-[#EBEDF0] md:px-4 md:py-2", children: h.title }), e.jsx("div", { className: "overflow-hidden rounded-xl border border-[#EBEDF0] md:rounded-none md:border-0", children: h.rows.map((d) => e.jsxs("div", { className: "grid gap-y-2.5 border-b border-[#EBEDF0] px-3 py-4 last:border-b-0 md:grid-cols-[minmax(0,1fr)_184px] md:items-center md:pl-4 md:pr-8", children: [e.jsxs("div", { className: "min-w-0 md:pr-4", children: [e.jsx("h4", { className: "text-[13.5px] font-medium leading-[1.2] text-black", children: d.title }), d.description && e.jsx("p", { id: `notification-${d.email}-description`, className: "mt-2 text-xs leading-[1.8] text-[#5D6B82] md:mt-1", children: d.description }), d.email === "email_on_results" && t.email_on_results !== "never" && e.jsxs("label", { className: "mt-2 flex items-start gap-2 text-[13px] leading-[1.8] text-[#5D6B82]", children: [e.jsx(Wa, { className: "mt-1 border-[#98A1B0] data-[state=checked]:border-[#A53E5A] data-[state=checked]:bg-[#A53E5A]", checked: t.email_on_results === "long_only", disabled: m.has(d.email), onCheckedChange: (w) => void v(d.email, w === true ? "long_only" : "always") }), "Only email me for answers that take longer than 2 minutes"] })] }), e.jsx("div", { className: "grid grid-cols-2 gap-2 md:grid-cols-[37.7px_37.7px] md:justify-between md:gap-0", children: ["Email", "In the app"].map((w, y) => {
    const b = y === 0 ? d.email : d.app;
    if (!b || t[b] === void 0) return null;
    const k = y === 0 ? Za : en;
    return e.jsxs("div", { className: `${y === 1 ? "col-start-2" : "col-start-1"} ${y === 1 && t[d.email] !== void 0 ? "border-l border-[#EBEDF0] pl-2 max-[374px]:pl-1 md:border-0 md:pl-0" : ""} flex min-h-[31px] items-center gap-4 max-[374px]:gap-1 md:justify-center md:gap-0`, children: [e.jsxs("span", { className: "flex items-center gap-1 whitespace-nowrap text-[13px] text-[#5D6B82] md:hidden", children: [e.jsx(k, { size: 16, className: "shrink-0", "aria-hidden": true }), w] }), e.jsx(Xl, { "aria-label": `${d.title}: ${w}`, "aria-describedby": d.description ? `notification-${d.email}-description` : void 0, checked: b === "email_on_results" ? t[b] !== "never" : t[b] === true, disabled: m.has(b), onCheckedChange: (C) => void v(b, b === "email_on_results" ? C ? "long_only" : "never" : C) })] }, b);
  }) })] }, d.email)) })] }, h.title))] })] });
}
async function eo() {
  return (await Ws.get("/memory")).data;
}
async function to(t) {
  return (await Ws.put("/memory", t)).data;
}
async function so(t, s) {
  return (await Ws.put(`/memory/projects/${t}`, { content: s })).data;
}
const ao = ({ queryKey: t, projects: s, maxChars: n }) => {
  const r = hs(), [i, c] = a.useState(null), m = s.find((b) => b.project_id === i) ?? s[0], [o, u] = a.useState(m?.content ?? ""), [v, x] = a.useState(false), h = a.useRef(null), d = m?.project_id, w = m?.content;
  a.useEffect(() => {
    d !== void 0 && d !== i && c(d);
  }, [d, i]), a.useEffect(() => {
    if (d === void 0 || w === void 0) {
      h.current = null, u("");
      return;
    }
    const b = h.current;
    h.current = { id: d, content: w }, b?.id !== d && x(false), u((k) => b?.id !== d || k === b.content ? w : k);
  }, [d, w]);
  const y = ea({ mutationFn: ({ projectId: b, content: k }) => so(b, k), onSuccess: (b) => r.setQueryData(t, b), onError: () => E.error("Could not update this project memory. Please try again.") });
  return e.jsxs("section", { className: "flex flex-col gap-3", children: [e.jsxs("div", { className: "flex flex-col gap-0.5", children: [e.jsx("span", { className: "text-sm font-semibold text-[#091E42]", children: "What AnswerThis remembers about your projects" }), e.jsx("span", { className: "text-xs leading-[1.8] text-[#5D6B82]", children: "For each Library folder you file chats in (by picking it when you ask, or asking from the folder), what you said about the work in it, such as its topic, methods or requirements. It is used only in chats you file in that folder, and never in your default folder or in chats shared with others." })] }), m ? e.jsxs(e.Fragment, { children: [e.jsxs(Yi, { value: String(m.project_id), onValueChange: (b) => c(Number(b)), children: [e.jsx(Gi, { "aria-label": "Project folder", className: "w-full md:max-w-72", children: e.jsx(Vi, {}) }), e.jsx(Ki, { children: s.map((b) => e.jsx(Qi, { value: String(b.project_id), children: b.folder }, b.project_id)) })] }), e.jsx(ta, { value: o, onChange: (b) => u(b.target.value), maxLength: n, rows: 8, "aria-label": "What AnswerThis remembers about this project", className: "rounded-xl border-[#EBEDF0] p-4 font-Geist text-[13px] leading-[1.8] text-[#15294B] focus-visible:ring-[#A53E5A]" }), e.jsxs("div", { className: "flex flex-wrap justify-end gap-2", children: [v ? e.jsxs(e.Fragment, { children: [e.jsx("button", { type: "button", onClick: () => x(false), className: "rounded-lg border border-[#C2C7D0] px-4 py-2 text-sm font-semibold text-[#091E42] hover:bg-[#F5F6F7]", children: "Keep" }), e.jsx("button", { type: "button", onClick: () => y.mutate({ projectId: m.project_id, content: "" }), className: "rounded-lg border border-[#D92D20] px-4 py-2 text-sm font-semibold text-[#D92D20] hover:bg-[#FDECEC]", children: "Delete this project memory" })] }) : e.jsx("button", { type: "button", disabled: y.isPending, onClick: () => x(true), className: "rounded-lg border border-[#D92D20] px-4 py-2 text-sm font-semibold text-[#D92D20] hover:bg-[#FDECEC] disabled:opacity-50", children: "Delete" }), e.jsx("button", { type: "button", disabled: o.trim() === m.content.trim() || y.isPending, onClick: () => y.mutate({ projectId: m.project_id, content: o }), className: "rounded-lg bg-[#A53E5A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#8F324B] disabled:opacity-50", children: "Save" })] })] }) : e.jsx("span", { className: "text-sm text-[#6B788E]", children: "Nothing remembered about a project yet." })] });
}, Ps = (t) => ["reader-memory", t], no = () => {
  const t = hs(), { user: s } = we(), n = String(s?.id ?? ""), r = Ga({ queryKey: Ps(n), queryFn: eo, enabled: !!n }), [i, c] = a.useState(""), [m, o] = a.useState(false), [u, v] = a.useState(false), x = a.useRef(null), h = r.data?.content;
  a.useEffect(() => {
    if (h === void 0) return;
    const g = x.current;
    x.current = h, c((A) => g === null || A === g ? h : A);
  }, [h]);
  const d = a.useRef(n);
  d.current = n;
  const w = a.useRef(i);
  w.current = i;
  const y = ea({ mutationFn: ({ change: g }) => to(g), onSuccess: (g, { readerId: A, change: B }) => {
    t.setQueryData(Ps(A), g), !(B.content === void 0 || A !== d.current) && (x.current = g.content, c((O) => B.content === "" || O === B.content ? g.content : O), w.current === B.content && o(false));
  }, onError: () => E.error("Could not update your memory. Please try again.") }), b = a.useRef(false), k = (g) => {
    b.current || (b.current = true, y.mutateAsync({ readerId: n, change: g }).catch(() => {
    }).finally(() => {
      b.current = false;
    }));
  };
  if (r.isLoading) return e.jsx("div", { className: "flex h-full items-center justify-center", children: e.jsx("span", { className: "text-sm text-[#6B788E]", children: "Loading memory..." }) });
  if (!r.data) return e.jsxs("div", { className: "flex h-full items-center justify-center", children: [e.jsx("span", { role: "alert", className: "text-sm text-[#D92D20]", children: "Could not load your memory." }), e.jsx("button", { type: "button", className: I(re, "ml-3"), onClick: () => void r.refetch(), children: "Retry" })] });
  const { enabled: C, max_chars: S } = r.data, U = i.trim() !== r.data.content.trim();
  return e.jsxs("div", { className: "flex min-w-0 flex-col gap-6 font-Geist", children: [e.jsx(We, { className: "rounded-xl", children: e.jsxs(Os, { className: "flex-row items-center", children: [e.jsxs("div", { className: "min-w-0", children: [e.jsx("h3", { className: "text-[13.5px] font-medium text-black", children: "Use memory in chats" }), e.jsx("p", { className: "mt-1 text-xs leading-[1.8] text-[#5D6B82]", children: "AnswerThis uses what you tell it, like your field, your thesis or the citation style you want." })] }), e.jsx(Wi, { checked: C, disabled: y.isPending, onCheckedChange: (g) => k({ enabled: g }), "aria-label": "Use memory in your chats" })] }) }), e.jsxs("section", { className: "mt-4 flex min-w-0 flex-col gap-4", children: [e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [e.jsx("h3", { className: "text-sm font-semibold text-black", children: "Your memory" }), e.jsxs("button", { type: "button", className: re, disabled: m, onClick: () => o(true), children: [e.jsx(ei, { className: "h-4 w-4" }), "Edit memory"] })] }), m ? e.jsxs("div", { className: "overflow-hidden rounded-xl border border-[#A53E5A] shadow-[0_0_7px_2px_rgba(165,62,90,0.2)]", children: [e.jsx(ta, { autoFocus: true, value: i, onChange: (g) => c(g.target.value), maxLength: S, rows: 9, placeholder: "Nothing remembered yet.", "aria-label": "What AnswerThis remembers about you", className: "min-h-[217px] resize-y rounded-none border-0 p-4 font-Geist text-[13px] leading-[1.8] text-[#15294B] shadow-none focus-visible:ring-0" }), e.jsxs("div", { className: "flex flex-wrap items-center gap-3 border-t border-[#EBEDF0] px-4 py-3", children: [e.jsx("p", { className: "min-w-0 flex-1 basis-full text-xs leading-[1.8] text-[#7A8699] md:basis-40", children: "Write it the way you would brief a colleague. Plain text, one idea per line works best." }), e.jsxs("span", { className: "text-xs text-[#7A8699]", children: [i.length.toLocaleString(), " / ", S.toLocaleString()] }), e.jsx("button", { type: "button", className: re, disabled: y.isPending, onClick: () => {
    c(r.data.content), o(false);
  }, children: "Cancel" }), e.jsx("button", { type: "button", disabled: !U || y.isPending, onClick: () => k({ content: i }), className: $e, children: y.isPending ? "Saving\u2026" : "Save" })] })] }) : e.jsx("div", { className: "min-h-[186px] whitespace-pre-wrap break-words rounded-xl border border-[#EBEDF0] p-4 text-[13px] leading-[1.8] text-[#15294B]", children: r.data.content || "Nothing remembered yet." }), y.isPaused && e.jsx("p", { role: "status", className: "text-xs text-[#D92D20]", children: "You are offline. Your change will save when you reconnect." }), e.jsx(Ze, { children: "AnswerThis also adds to this from your chats. Deleting a chat does not remove what was learned from it, so edit or delete it here. Memory learned in a Library folder stays with that folder\u2019s chats, below." })] }), e.jsx(We, { className: "rounded-xl", children: e.jsxs(Os, { children: [e.jsxs("div", { children: [e.jsx("h3", { className: "text-[13.5px] font-medium text-black", children: "Clear personal memory" }), e.jsx("p", { className: "mt-1 text-xs leading-[1.8] text-[#5D6B82]", children: "Removes your saved personal memory. Chats and project memories are not affected." })] }), e.jsx("div", { className: "flex shrink-0 flex-wrap gap-2", children: u ? e.jsxs(e.Fragment, { children: [e.jsx("button", { type: "button", onClick: () => v(false), className: re, children: "Keep" }), e.jsx("button", { type: "button", disabled: y.isPending, onClick: () => {
    v(false), k({ content: "" });
  }, className: I(re, "border-[#D92D20] text-[#D92D20]"), children: "Delete everything" })] }) : e.jsx("button", { type: "button", disabled: !r.data.content || y.isPending, onClick: () => v(true), className: I(re, "border-[#D92D20] text-[#D92D20]"), children: "Clear Memory" }) })] }) }), e.jsx(ao, { queryKey: Ps(n), projects: r.data.projects ?? [], maxChars: S })] });
};
function ro() {
  const { workspaces: t, activeWorkspace: s, switchWorkspace: n } = xs(), [r, i] = a.useState(false);
  return e.jsxs("div", { className: "flex flex-col gap-6", children: [e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [e.jsxs("p", { className: "text-sm text-[#7A8699]", children: [e.jsxs("span", { className: "font-semibold text-black", children: [t.length, " ", t.length === 1 ? "workspace" : "workspaces"] }), " \xB7 ", "Projects you share with the people you invite."] }), e.jsxs("button", { type: "button", onClick: () => i(true), className: I($e, "px-4 py-2 text-sm"), children: [e.jsx(fs, { className: "h-5 w-5" }), "New workspace"] })] }), e.jsx(We, { className: "overflow-hidden", children: t.length ? t.map((c) => {
    const m = c.id === s?.id;
    return e.jsxs("button", { type: "button", "aria-current": m ? "true" : void 0, onClick: () => n(c.id), className: "flex w-full min-w-0 items-center justify-between gap-3 border-b border-[#EBEDF0] px-3 py-4 text-left last:border-b-0 hover:bg-[#F5F6F7] md:px-4", children: [e.jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [e.jsx("span", { className: "flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#F6ECEF] text-sm font-semibold text-[#A53E5A]", children: Qs(c.name) }), e.jsxs("span", { className: "min-w-0", children: [e.jsx("span", { className: "block text-[13px] font-medium text-[#091E42] [overflow-wrap:anywhere]", children: c.name }), e.jsx("span", { className: "block text-xs capitalize text-[#7A8699]", children: c.my_role })] })] }), m && e.jsx("span", { className: "shrink-0 rounded-full border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 text-[11px] font-semibold leading-tight text-[#A53E5A]", children: "Active" })] }, c.id);
  }) : e.jsx("p", { className: "p-4 text-sm text-[#5D6B82]", children: "No workspaces available" }) }), r && e.jsx(io, { onClose: () => i(false) })] });
}
function io(t) {
  const { refreshWorkspaces: s, switchWorkspace: n } = xs(), [r, i] = a.useState(""), [c, m] = a.useState(""), [o, u] = a.useState(false), v = async () => {
    !r.trim() || o || (u(true), await or({ name: r.trim(), description: c.trim() }, async (x) => {
      E.success("Workspace created"), t.onClose(), x.team?.id && (await s(), n(x.team.id));
    }, (x) => E.error(x)), u(false));
  };
  return e.jsx(je, { open: true, onOpenChange: (x) => !x && !o && t.onClose(), children: e.jsx(Re, { className: "w-[calc(100%-2rem)] max-w-[420px] gap-0 p-0 font-Geist", children: e.jsxs("div", { className: "flex flex-col gap-4 p-5", children: [e.jsxs("div", { children: [e.jsx(Ye, { className: "text-base font-semibold text-black", children: "New workspace" }), e.jsx(Ge, { className: "mt-1 text-[13px] text-[#5D6B82]", children: "A space for projects you share with the people you invite." })] }), e.jsx("input", { "aria-label": "Workspace name", autoFocus: true, value: r, onChange: (x) => i(x.target.value), onKeyDown: (x) => x.key === "Enter" && v(), placeholder: "Workspace name", className: Bs }), e.jsx("textarea", { "aria-label": "Description", value: c, onChange: (x) => m(x.target.value), placeholder: "Description (optional)", rows: 3, className: I(Bs, "resize-none") }), e.jsxs("div", { className: "flex gap-3", children: [e.jsx("button", { type: "button", disabled: !r.trim() || o, onClick: v, className: I($e, "px-4 py-2 text-sm"), children: o ? "Creating\u2026" : "Create workspace" }), e.jsx("button", { type: "button", disabled: o, onClick: t.onClose, className: I(re, "border-transparent px-4 py-2 text-sm shadow-none"), children: "Cancel" })] })] }) }) });
}
function lo({ data: t, source: s, error: n, onRetry: r }) {
  const { link: i } = t;
  if (i === null) return e.jsxs("div", { "aria-label": "Your invite link", className: "flex min-h-12 items-center gap-3 rounded-xl border border-[var(--sidebar-border)] bg-[var(--bg-sidebar-hover)] px-3", children: [e.jsx("p", { role: n ? "alert" : "status", className: "text-sm", children: n ? "Referrals are temporarily unavailable" : "Loading invite link\u2026" }), n && r && e.jsx(X, { variant: "outline", size: "sm", onClick: r, children: "Retry" })] });
  const c = i.replace(/^https?:\/\//, ""), m = c.match(/^(.*(?:[?&](?:fpr|fp_ref)=))([^&#/?]+)(.*)$/);
  return e.jsxs("div", { "aria-label": "Your invite link", className: `referral-link-field flex h-12 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--sidebar-border)] ${s === "popup" ? "bg-[var(--bg-sidebar-hover)] px-3" : "bg-white px-2"}`, children: [e.jsx("span", { title: i, className: "min-w-0 flex-1 select-all truncate text-left text-base text-[var(--text-inactive-tab)] [direction:rtl]", children: e.jsx("bdi", { dir: "ltr", children: m ? e.jsxs(e.Fragment, { children: [m[1], e.jsx("strong", { className: "font-semibold text-[var(--sidebar-text-primary)]", children: m[2] }), m[3]] }) : c }) }), e.jsx(X, { className: "h-[42px] shrink-0 rounded-lg border border-[var(--border-chrome)] px-4 text-sm font-medium", "aria-label": "Copy invite link", onClick: () => void cr(i, t.arm, s), children: "Copy link" })] });
}
const oo = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group'%3e%3cg%20id='Vector'%3e%3c/g%3e%3cpath%20id='Vector_2'%20d='M5.43975%2013.8705L5.98275%2014.1877C6.89845%2014.7218%207.93994%2015.0022%209%2015C10.1867%2015%2011.3467%2014.6481%2012.3334%2013.9888C13.3201%2013.3295%2014.0892%2012.3925%2014.5433%2011.2961C14.9974%2010.1997%2015.1162%208.99334%2014.8847%207.82946C14.6532%206.66557%2014.0818%205.59647%2013.2426%204.75736C12.4035%203.91824%2011.3344%203.3468%2010.1705%203.11529C9.00666%202.88378%207.80026%203.0026%206.7039%203.45672C5.60754%203.91085%204.67047%204.67988%204.01118%205.66658C3.35189%206.65327%203%207.81331%203%209C3%2010.077%203.28275%2011.1097%203.813%2012.018L4.1295%2012.561L3.63975%2014.3617L5.43975%2013.8705ZM1.503%2016.5L2.517%2012.774C1.84885%2011.6286%201.49782%2010.326%201.5%209C1.5%204.85775%204.85775%201.5%209%201.5C13.1422%201.5%2016.5%204.85775%2016.5%209C16.5%2013.1423%2013.1422%2016.5%209%2016.5C7.67458%2016.5021%206.37249%2016.1514%205.2275%2015.4838L1.503%2016.5ZM6.29325%205.481C6.39375%205.4735%206.495%205.4735%206.5955%205.478C6.636%205.481%206.6765%205.4855%206.717%205.49C6.83625%205.5035%206.9675%205.57625%207.01175%205.67675C7.23525%206.18375%207.45275%206.6945%207.66275%207.20675C7.70925%207.32075%207.6815%207.467%207.593%207.6095C7.53213%207.70586%207.4663%207.79898%207.39575%207.8885C7.311%207.99725%207.12875%208.19675%207.12875%208.19675C7.12875%208.19675%207.0545%208.28525%207.083%208.3955C7.0935%208.4375%207.128%208.49825%207.1595%208.54925L7.20375%208.6205C7.39575%208.94075%207.65375%209.2655%207.96875%209.5715C8.05875%209.6585%208.1465%209.74775%208.241%209.831C8.592%2010.1407%208.9895%2010.3935%209.4185%2010.581L9.42225%2010.5825C9.486%2010.6102%209.51825%2010.6252%209.61125%2010.665C9.65775%2010.6845%209.70575%2010.7017%209.7545%2010.7145C9.80488%2010.7273%209.85793%2010.7249%209.90693%2010.7076C9.95594%2010.6902%209.99868%2010.6587%2010.0298%2010.617C10.5727%209.95925%2010.6222%209.9165%2010.6267%209.9165V9.918C10.6645%209.88282%2010.7093%209.85611%2010.7582%209.83968C10.8071%209.82325%2010.8589%209.81748%2010.9103%209.82275C10.9553%209.82575%2011.001%209.834%2011.043%209.85275C11.4413%2010.035%2012.093%2010.3193%2012.093%2010.3193L12.5295%2010.515C12.603%2010.5503%2012.6697%2010.6335%2012.672%2010.7137C12.675%2010.764%2012.6795%2010.845%2012.6622%2010.9935C12.6382%2011.1877%2012.5797%2011.421%2012.5212%2011.5433C12.4812%2011.6267%2012.428%2011.7031%2012.3637%2011.7697C12.2881%2011.8492%2012.2052%2011.9215%2012.1163%2011.9858C12.0855%2012.0089%2012.0542%2012.0314%2012.0225%2012.0532C11.9292%2012.1124%2011.8334%2012.1675%2011.7352%2012.2183C11.5421%2012.3208%2011.3289%2012.3797%2011.1105%2012.3907C10.9717%2012.3982%2010.833%2012.4087%2010.6935%2012.4012C10.6875%2012.4012%2010.2675%2012.336%2010.2675%2012.336C9.20119%2012.0555%208.21504%2011.5301%207.3875%2010.8015C7.218%2010.6523%207.06125%2010.4917%206.90075%2010.332C6.23325%209.66825%205.72925%208.952%205.42325%208.2755C5.26663%207.94347%205.18202%207.58205%205.175%207.215C5.17191%206.75964%205.32076%206.31625%205.598%205.955C5.65275%205.8845%205.7045%205.811%205.79375%205.72625C5.889%205.63625%205.949%205.58825%206.01425%205.55525C6.10101%205.51177%206.19565%205.48626%206.2925%205.48025L6.29325%205.481Z'%20fill='white'/%3e%3c/g%3e%3c/svg%3e";
function co({ data: t, variant: s = "tab", onEmail: n, children: r }) {
  const i = "invites_remaining_today" in t ? n : void 0, c = t.link ?? "", m = dr(t), o = [{ channel: "whatsapp", label: "WhatsApp", icon: oo, href: Ai(m) }, { channel: "email", label: s === "popup" ? "Emails" : "Email", icon: null, href: Fi("Join me on AnswerThis", m) }, { channel: "linkedin", label: "LinkedIn", icon: Pi, href: Ri(c) }, { channel: "x", label: "X", icon: Di, href: $i(c, "Join me on AnswerThis") }];
  return e.jsxs("div", { className: s === "popup" ? "referral-popup-actions flex flex-wrap gap-2.5" : "referral-share-actions flex flex-wrap items-center gap-2", children: [s === "tab" && (t.link || i) && e.jsx("span", { className: "referral-share-heading text-[13px] text-[var(--sidebar-text-icon)]", children: "Share on" }), o.filter(({ channel: u }) => (s === "tab" || u === "whatsapp" || u === "email") && (t.link || u === "email" && i)).map(({ channel: u, label: v, icon: x, href: h }) => {
    const d = e.jsxs(e.Fragment, { children: [e.jsx("span", { className: `referral-share-icon referral-share-icon--${u}`, children: x ? e.jsx("img", { src: x, alt: "", className: `${u === "whatsapp" ? "size-[18px]" : "size-4"} shrink-0` }) : e.jsx(Za, { size: 18, "aria-hidden": "true" }) }), e.jsx("span", { children: v })] }), w = `referral-share-action referral-share-action--${u} ${s === "tab" ? "h-[34px] px-4" : "h-[46px] px-4"} min-w-0 gap-2 rounded-lg text-sm font-medium ${u === "whatsapp" ? "border-[#1FAA59] bg-[#1FAA59] text-white hover:bg-[#1FAA59]/90 hover:text-white" : "border-[var(--border-chrome)] bg-white text-black"}`, y = () => ur("referral_link_shared", { arm: t.arm, channel: u });
    return u === "email" && i ? e.jsx(X, { variant: "outline", className: w, onClick: () => {
      y(), i();
    }, children: d }, u) : e.jsx(X, { variant: "outline", asChild: true, className: w, children: e.jsx("a", { href: h, "aria-label": u === "email" ? "Share by email" : `Share on ${v}`, target: u === "email" ? void 0 : "_blank", rel: u === "email" ? void 0 : "noopener noreferrer", onClick: y, children: d }) }, u);
  }), r] });
}
const Ta = ["All", "Signed up", "Invited"], Ma = (t, s) => t === "All" || (t === "Invited" ? s === "invited" : s !== "invited");
function uo({ data: t }) {
  const [s, n] = a.useState("All"), r = mr(t), i = [...t.referrals.map((o) => ({ ...o, key: `referral-${o.id}` })), ...(t.invites ?? []).map((o) => ({ key: `invite-${o.id}`, id: o.id, name: "", email_masked: o.email, joined_at: o.invited_at, status: "invited", reward_questions: 0 }))], c = i.length === 0, m = i.filter((o) => Ma(s, o.status));
  return e.jsx("section", { "aria-label": "Your invites", children: e.jsxs(tl, { value: s, onValueChange: n, children: [e.jsxs("div", { className: c ? "sr-only" : "referral-invites-heading mb-6 flex flex-wrap items-center justify-between gap-3", children: [e.jsx("h2", { className: "text-base font-semibold", children: "Your invites" }), !c && e.jsx(sl, { "aria-label": "Filter invites", className: "h-10 max-w-full gap-2 rounded-xl bg-[var(--bg-sidebar-hover)] p-1", children: Ta.map((o) => e.jsxs(al, { value: o, className: "min-w-0 gap-1 rounded-lg border border-transparent px-2 text-[13px] font-medium text-[var(--editor-meta)] data-[state=active]:border-[var(--sidebar-border)] data-[state=active]:text-black data-[state=active]:shadow-none", children: [o, " ", i.filter((u) => Ma(o, u.status)).length] }, o)) })] }), Ta.map((o) => e.jsx(nl, { value: o, className: "mt-0", "aria-live": "polite", children: e.jsxs("div", { className: "relative", children: [e.jsxs("table", { className: "referral-offers-table w-full table-fixed text-left text-sm text-[var(--sidebar-text-nav)]", "aria-label": "Your invites", children: [e.jsxs("colgroup", { children: [e.jsx("col", { className: "referral-offers-col-name" }), e.jsx("col", { className: "referral-offers-col-invited" }), e.jsx("col", { className: "referral-offers-col-status" }), e.jsx("col", { className: "referral-offers-col-reward" })] }), e.jsx("thead", { className: "text-[13px] text-[var(--text-inactive-tab)]", children: e.jsx("tr", { children: ["Name", "Invited", "Status", "Your reward"].map((u) => e.jsx("th", { scope: "col", className: "h-[38px] border-b border-[var(--sidebar-border)] font-medium", children: u }, u)) }) }), e.jsxs("tbody", { children: [m.map((u) => e.jsxs("tr", { className: "referral-offers-row", children: [e.jsx("td", { className: "referral-offers-person", children: e.jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [e.jsx(sn, { name: u.name, email: u.email_masked, size: 24, className: "shrink-0" }), e.jsxs("div", { className: "min-w-0", children: [u.name && e.jsx("p", { className: "font-medium text-black", children: u.name }), e.jsx("p", { className: u.name ? "mt-1 text-xs text-[var(--text-inactive-tab)]" : "font-medium text-black", children: u.email_masked })] })] }) }), e.jsx("td", { children: e.jsx("time", { dateTime: u.joined_at, children: new Date(u.joined_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) }) }), e.jsx("td", { children: e.jsxs("span", { className: "inline-flex items-center gap-2", children: [e.jsx("span", { "aria-hidden": "true", className: `size-2 shrink-0 rounded-full ${u.status === "limit_reached" ? "bg-[var(--sidebar-text-icon)]" : u.status === "rewarded" || u.status === "qualified" && t.arm === "offer_1" ? "bg-[#03884C]" : "bg-[var(--status-pending)]"}` }), u.status === "invited" ? "Invited" : r.statusLabels[u.status]] }) }), e.jsx("td", { className: u.reward_questions > 0 ? "font-medium text-[#03884C]" : "text-[var(--sidebar-text-icon)]", children: r.reward(u.reward_questions) })] }, u.key)), c && Array.from({ length: 3 }, (u, v) => e.jsxs("tr", { className: "referral-offers-row referral-offers-skeleton", "aria-hidden": "true", children: [e.jsx("td", { className: "referral-offers-person", children: e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("span", { className: "size-6 shrink-0 rounded-full" }), e.jsx("span", { className: "h-3.5 w-3/5 rounded-full" })] }) }), [0, 1, 2].map((x) => e.jsx("td", { children: e.jsx("span", { className: "block h-3.5 w-4/5 rounded-full" }) }, x))] }, v))] })] }), c ? e.jsx("div", { className: "absolute inset-0 flex items-center justify-center px-3 pt-9", children: e.jsxs("div", { className: "referral-empty-message w-[277px] max-w-full rounded-xl border border-[var(--sidebar-border)] bg-white px-3 py-4 text-sm text-[var(--sidebar-text-primary)]", children: [e.jsx("p", { className: "font-medium", children: "People you invite will appear here" }), e.jsx("p", { className: "mt-2 text-xs", children: "Share your link to get your first free questions." })] }) }) : !m.length && e.jsx("p", { className: "py-12 text-center text-sm text-[var(--text-inactive-tab)]", children: "No invites in this tab yet." })] }) }, o))] }) });
}
function mo({ data: t, variant: s, children: n }) {
  const r = xr(t), i = s === "popup", c = t.arm === "offer_1" && r.filled > 0 && r.filled < r.total ? `${r.filled} of ${r.total}` : null, m = i ? Ye : "h2", o = i ? Ge : "p", u = t.referrals.filter((v) => t.arm === "offer_1" && v.status === "qualified" || v.status === "rewarded").sort((v, x) => Date.parse(v.joined_at) - Date.parse(x.joined_at)).slice(0, r.filled);
  return e.jsxs("div", { className: `referral-offer-card referral-offer-card--${s} flex min-w-0 flex-col ${i ? "gap-4 text-center" : "gap-6 rounded-2xl border border-[var(--sidebar-border)] px-[15px] py-[21px]"}`, children: [e.jsxs("div", { className: "space-y-2", children: [e.jsx("p", { className: "text-sm font-medium text-[var(--accent-primary)]", children: r.eyebrow }), e.jsx(m, { className: `${i ? "text-[32px]" : "text-2xl md:text-[30px]"} font-semibold leading-[1.2] tracking-[-0.01em] text-[var(--color-pure-black)]`, children: r.title })] }), e.jsxs("div", { className: `referral-offer-progress flex min-w-0 ${i ? "flex-col items-center gap-4" : "flex-wrap items-center gap-2"}`, children: [e.jsx("ul", { "aria-label": "Colleague reward slots", role: "list", className: `referral-reward-slots flex max-w-full flex-wrap ${i ? "-space-x-1.5" : "gap-1"}`, children: Array.from({ length: r.total }, (v, x) => {
    const h = u[x];
    return e.jsx("li", { "aria-label": x < r.filled ? h?.name || "Qualified colleague" : "Available invite slot", children: x < r.filled ? e.jsx(sn, { name: h?.name, email: h?.email_masked, size: i ? 36.78 : 40, className: `border-2 border-white ${i ? "!text-[14.7px]" : "!text-base"}` }) : e.jsx("span", { className: `flex ${i ? "size-[36.78px]" : "size-10"} items-center justify-center rounded-full border border-dashed border-[var(--sidebar-btn-bg)] bg-white text-[var(--sidebar-btn-bg)]`, children: e.jsx(fs, { size: 16, "aria-hidden": "true" }) }) }, x);
  }) }), e.jsxs("div", { className: `flex min-w-0 items-center gap-3 ${i ? "w-full" : "flex-1 basis-56"}`, children: [e.jsx(o, { className: `${i ? "text-sm" : "text-[13px]"} flex-1 leading-normal text-[var(--sidebar-text-secondary)]`, children: i && c ? e.jsxs(e.Fragment, { children: [e.jsx("strong", { className: "font-semibold text-[var(--sidebar-text-primary)]", children: c }), r.status.slice(c.length)] }) : r.status }), t.arm === "offer_2" && e.jsxs("span", { className: "shrink-0 text-[13px] font-semibold text-[#03884C]", children: [r.filled, " of ", r.total] })] })] }), n] });
}
const xo = false;
function po({ variant: t, onClick: s }) {
  const { experimentVariants: n } = we();
  return null;
}
const Ia = (t) => t.toLowerCase().split(/[\s,;]+/).filter(Boolean), Ds = (t) => /^[^\s@,;]+@[^\s@,;.]+(?:\.[^\s@,;.]+)+$/.test(t), ho = { already_user: "already on AnswerThis", self: "your own email", already_invited: "already invited", daily_limit: "daily limit", duplicate: "duplicate of another address in this list", invalid: "invalid" };
function fo(t) {
  const { user: s } = we();
  return t.open ? e.jsx(go, { ...t }, `${s?.id}:${t.data.arm}`) : null;
}
function go({ data: t, onOpenChange: s, startWithGoogle: n }) {
  const { user: r, experimentVariants: i } = we(), c = hs(), m = a.useId(), o = a.useRef(null), [u, v] = a.useState([]), [x, h] = a.useState(""), [d, w] = a.useState(""), [y, b] = a.useState(false), [k, C] = a.useState(""), [S, U] = a.useState(""), g = a.useRef(false), A = a.useRef(false);
  a.useEffect(() => (A.current = true, () => {
    A.current = false;
  }), []);
  const B = Math.max(0, t.invites_remaining_today ?? 0), O = Math.min(50, B), $ = new Set((t.invites ?? []).map((_) => _.email.toLowerCase())), Q = [.../* @__PURE__ */ new Set([...u, ...Ia(x)])], se = (_) => Ds(_) && !$.has(_), ne = (_) => {
    let R = 0;
    return _.filter((V) => !se(V) || ++R <= O);
  }, Z = Q.filter(se).slice(0, O), G = (_) => {
    const R = [.../* @__PURE__ */ new Set([...u, ...Ia(_)])];
    v(ne(R)), h(""), U(R.filter(se).length > O ? B < 50 ? `You can invite ${B} more people today.` : "You can send up to 50 invites at a time." : "");
  }, ae = (_) => {
    g.current || s(_);
  }, ie = async () => {
    if (!(g.current || !Z.length)) {
      g.current = true, b(true), C(""), v(ne(Q)), h("");
      try {
        const _ = await hr(Z, d), R = /* @__PURE__ */ new Map(), V = [];
        for (const q of _.skipped) {
          if (q.reason === "try_later") {
            V.push(q.email);
            continue;
          }
          const H = ho[q.reason] ?? "skipped";
          R.set(H, (R.get(H) ?? 0) + 1);
        }
        const oe = R.size ? `Skipped: ${[...R].map(([q, H]) => `${H} ${q}`).join("; ")}.` : void 0;
        _.sent.length ? E.success(`Invited ${_.sent.length} ${_.sent.length === 1 ? "person" : "people"}`, { description: oe }) : R.size && E.info("No invites sent", { description: oe });
        const M = ["referrals", r ? String(r.id) : null];
        if (c.isFetching({ queryKey: M }) && await c.refetchQueries({ queryKey: M }, { cancelRefetch: false }), c.invalidateQueries({ queryKey: M }, { cancelRefetch: false }), !A.current) return;
        V.length ? (v(V), C(`Could not send ${V.length} ${V.length === 1 ? "invite" : "invites"} right now. Please try again in a few minutes.`)) : s(false);
      } catch (_) {
        A.current && C(ze.isAxiosError(_) && _.response?.data?.code === "EMAIL_NOT_VERIFIED" ? "Verify your email address to send invites." : "Could not send invites. Please try again.");
      } finally {
        g.current = false, A.current && b(false);
      }
    }
  };
  return e.jsx(je, { open: true, onOpenChange: ae, children: e.jsxs(Re, { "aria-describedby": void 0, showCloseButton: false, restoreFocus: true, onOpenAutoFocus: (_) => {
    n && o.current && (_.preventDefault(), o.current.focus());
  }, className: "referral-email-dialog z-[100003] flex max-sm:max-h-[75dvh] max-h-[calc(100dvh-32px)] w-[min(493px,calc(100vw-32px))] max-w-[493px] flex-col gap-6 overflow-hidden rounded-xl border-0 px-4 py-6 text-[var(--color-pure-black)] sm:rounded-xl", overlayClassName: "z-[100002] bg-[var(--sidebar-drawer-scrim)] backdrop-blur-[1.5px]", children: [e.jsxs("div", { className: "flex shrink-0 items-center justify-between", children: [e.jsx(Ye, { className: "text-base font-semibold leading-6 tracking-normal", children: "Invite by email" }), e.jsx(X, { variant: "ghost", size: "icon", "aria-label": "Close", disabled: y, onClick: () => ae(false), className: "size-5", children: e.jsx(et, { size: 20 }) })] }), e.jsxs("div", { className: "min-h-0 space-y-6 overflow-y-auto overscroll-contain px-1 py-1 -mx-1", children: [e.jsxs("section", { className: "space-y-3", children: [e.jsx("label", { htmlFor: `${m}-emails`, className: "block text-sm font-semibold", children: "Emails" }), e.jsxs("div", { className: "referral-email-chips flex max-h-40 flex-wrap content-start items-center gap-2.5 overflow-y-auto rounded-xl border border-[var(--border-chrome)] px-2 py-4 focus-within:border-[var(--accent-primary)] focus-within:shadow-[0_0_7px_2px_rgba(165,62,90,0.2)]", children: [u.map((_) => e.jsxs($s, { variant: "secondary", className: `w-fit max-w-full flex-none gap-2 rounded px-2 py-1 text-[13px] font-normal ${Ds(_) ? "bg-[var(--bg-sidebar-hover)] text-[var(--editor-selected)]" : "border-red-600 bg-red-50 text-red-700"}`, children: [e.jsxs("span", { className: "min-w-0 break-all", children: [_, Ds(_) ? $.has(_) ? e.jsx("span", { className: "ml-1", children: "Already invited" }) : null : e.jsx("span", { className: "ml-1", children: "Invalid email" })] }), e.jsx("button", { type: "button", "aria-label": `Remove ${_}`, disabled: y, onClick: () => {
    v(u.filter((R) => R !== _)), U("");
  }, className: "shrink-0 rounded focus-visible:outline focus-visible:outline-[var(--accent-primary)]", children: e.jsx(et, { size: 16, "aria-hidden": "true" }) })] }, _)), e.jsx(cs, { id: `${m}-emails`, value: x, disabled: y, placeholder: "Add more, separated by commas", autoComplete: "off", inputMode: "email", className: "h-7 min-h-7 min-w-0 shrink-0 basis-full border-0 px-2 text-[13px] shadow-none focus-visible:ring-0", onChange: (_) => {
    const R = _.target.value;
    /[\s,;]/.test(R) ? G(R) : h(R);
  }, onBlur: () => {
    x && G(x);
  }, onPaste: (_) => {
    _.preventDefault();
    const R = _.currentTarget;
    G(x.slice(0, R.selectionStart ?? x.length) + _.clipboardData.getData("text") + x.slice(R.selectionEnd ?? x.length));
  }, onKeyDown: (_) => {
    _.nativeEvent.isComposing || (["Enter", ",", ";", " "].includes(_.key) ? (_.preventDefault(), G(x)) : _.key === "Backspace" && !x && (v(u.slice(0, -1)), U("")));
  } })] }), (B < 50 || S) && e.jsx("p", { role: "status", className: "text-xs text-[var(--text-inactive-tab)]", children: S || `You can invite ${B} more people today.` })] }), xo, e.jsxs("section", { className: "space-y-2.5", children: [e.jsxs("label", { htmlFor: `${m}-note`, className: "text-[13px] font-semibold text-[var(--sidebar-text-primary)]", children: ["Add a note", " ", e.jsx("span", { className: "text-xs font-normal text-[var(--text-inactive-tab)]", children: "optional" })] }), e.jsx(ta, { id: `${m}-note`, value: d, maxLength: 500, disabled: y, onChange: (_) => w(_.target.value.slice(0, 500)), rows: 1, placeholder: "I've been using this for my lit review. Thought you'd find it useful.", className: "min-h-10 resize-none rounded-lg border-[0.5px] border-[var(--border-chrome)] text-[13px] leading-[1.8] text-[var(--sidebar-text-secondary)] focus-visible:ring-[var(--accent-primary)]" }), d.length >= 450 && e.jsxs("p", { className: "text-right text-xs text-[var(--text-inactive-tab)]", "aria-live": "polite", children: [d.length, "/500"] }), e.jsx("p", { className: "text-xs leading-[1.8] text-[var(--sidebar-text-icon)]", children: t.arm === "offer_2" ? `They get 10% off Pro. You both get ${pr(t)} free questions when they ask their first question.` : `When ${t.progress.target} colleagues join, you get ${t.progress.questions_max} free questions.` })] }), k && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: k })] }), e.jsxs("div", { className: "flex shrink-0 gap-2", children: [e.jsxs(X, { disabled: !Z.length || y, onClick: () => void ie(), className: "h-auto rounded-lg border border-[var(--sidebar-collapse-border)] px-4 py-2 text-sm font-medium", children: ["Send invites (", Z.length, ")"] }), e.jsx(X, { variant: "ghost", disabled: y, onClick: () => ae(false), className: "h-auto rounded-lg px-4 py-2 text-sm font-medium", children: "Cancel" })] })] }) });
}
function La() {
  const [t, s] = a.useState(null), n = Va(), r = n?.data, i = n?.requestLink, c = !!r, m = a.useRef(false);
  return a.useEffect(() => {
    c && i?.();
  }, [c, i]), a.useEffect(() => {
    const o = r && n?.assignedArm;
    !o || m.current || (m.current = true, fr("referral_invite", o, "referral_page"));
  }, [r, n?.assignedArm]), n?.loading ? e.jsx("p", { className: "p-8", role: "status", children: "Loading referrals\u2026" }) : n?.error && !r ? e.jsxs("div", { className: "p-8", role: "alert", children: [e.jsxs("p", { children: ["Could not load referrals. ", n.error.message] }), e.jsx(X, { variant: "outline", onClick: n.refresh, children: "Retry" })] }) : r ? e.jsxs("div", { className: "referral-offers-container w-full min-w-0 text-black", children: [e.jsxs(mo, { data: r, variant: "tab", children: [e.jsxs("div", { className: "referral-offers-link-row flex min-w-0 items-center gap-2", children: [e.jsx(lo, { data: r, source: "page", error: n?.error, onRetry: n?.refresh }), e.jsx(po, { variant: "tab", onClick: () => s({ startWithGoogle: true }) })] }), e.jsx(co, { data: r, onEmail: () => s({ startWithGoogle: false }) })] }), e.jsx("div", { className: "mt-10", children: e.jsx(uo, { data: r }) }), t && e.jsx(fo, { data: r, open: true, onOpenChange: (o) => {
    o || s(null);
  }, startWithGoogle: t.startWithGoogle }), e.jsxs("details", { className: "mt-6 text-sm text-[var(--sidebar-text-nav)]", children: [e.jsx("summary", { className: "cursor-pointer py-3 font-medium text-black", children: "Referral terms" }), gr(r).map((o) => e.jsx("p", { className: "mt-2.5 leading-[1.8]", children: o }, o))] })] }) : null;
}
const bo = { top_bar: "Top bar", search_bar: "Search bar", first_answer: "First answer", onboarding: "Onboarding", unknown: "Unknown" };
function dt({ label: t, detail: s, value: n }) {
  return e.jsxs("div", { className: "flex items-center justify-between gap-4 border-b border-[#EBEDF0] py-3", children: [e.jsxs("dt", { children: [e.jsx("span", { className: "font-medium text-black", children: t }), e.jsx("span", { className: "mt-1 block text-xs", children: s })] }), e.jsx("dd", { className: "text-lg font-semibold tabular-nums text-black", children: n === null ? "N/A" : n.toLocaleString("en-US") })] });
}
function yo() {
  const { user: t } = we(), [s, n] = a.useState(""), [r, i] = a.useState(""), { data: c, isError: m, refetch: o } = Ga({ queryKey: ["admin-invite-report", t?.id], queryFn: il.getInviteReport, retry: false, gcTime: 0, refetchOnWindowFocus: false });
  if (m) return e.jsxs("div", { role: "alert", className: "mb-6 flex items-center justify-between gap-4 text-sm", children: ["Could not load the invitation report.", e.jsx(X, { variant: "outline", onClick: () => void o(), children: "Retry" })] });
  if (!c) return e.jsx("p", { role: "status", children: "Loading invitation report\u2026" });
  const u = (g) => (!s || g.placement === s) && (!r || g.region === r), v = c.mail.filter(u), x = c.visits?.filter(u) ?? [], h = c.accounts.filter(u), d = [...c.mail, ...c.visits ?? [], ...c.accounts], w = v.reduce((g, A) => g + A.submissions, 0), y = v.reduce((g, A) => g + A.unknown, 0), b = v.reduce((g, A) => g + (A.delivered ?? 0), 0), k = h.reduce((g, A) => g + A.mature, 0), C = Us(Pa(c.start_pt), "MMM d"), S = Us(br(Pa(c.end_exclusive_pt), 1), "MMM d, yyyy"), U = "min-w-0 flex-1 rounded-lg border border-[#DFE2E6] bg-white px-2 h-10 max-md:h-11 text-black";
  return e.jsxs("section", { "aria-label": "Invitation report", className: "mb-8 text-sm text-[var(--editor-b300)]", children: [e.jsxs("div", { className: "space-y-2 rounded-lg bg-[var(--citation-pill-bg)] p-4", children: [e.jsxs("h2", { className: "flex items-center gap-2 text-lg font-semibold text-black", children: [e.jsx(ti, { "aria-hidden": true, size: 20, className: "text-[var(--accent-primary)]" }), "Invitation report"] }), e.jsxs("p", { children: [C, " \u2013 ", S, " \xB7 Pacific time \xB7 Admin only"] })] }), d.length ? e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "my-5 flex gap-3", children: [e.jsxs("select", { "aria-label": "Placement", className: U, value: s, onChange: (g) => n(g.target.value), children: [e.jsx("option", { value: "", children: "All placements" }), [...new Set(d.map((g) => g.placement))].sort().map((g) => e.jsx("option", { value: g, children: bo[g] }, g))] }), e.jsxs("select", { "aria-label": "Country group", className: U, value: r, onChange: (g) => i(g.target.value), children: [e.jsx("option", { value: "", children: "All country groups" }), [...new Set(d.map((g) => g.region))].sort().map((g) => e.jsx("option", { value: g, children: g === "unknown" ? "Unknown" : g }, g))] })] }), !v.length && !x.length && !h.length ? e.jsx("p", { role: "status", children: "No data for these filters." }) : e.jsxs("dl", { "aria-live": "polite", children: [e.jsx(dt, { label: "Submitted", detail: "New email invitations by sender location", value: v.length ? w : null }), e.jsx(dt, { label: "Delivered", detail: w > y ? `${w - y - b} failed \xB7 ${y} unconfirmed` : y ? `${y} unconfirmed` : "No submissions recorded for this group", value: w > y ? b : null }), e.jsx(dt, { label: "Link visits", detail: x.length ? "Consented tab visits by visitor location, including copied links" : "No visits recorded for this group", value: x.length ? x.reduce((g, A) => g + A.visits, 0) : null }), e.jsx(dt, { label: "Verified signups", detail: "New accounts by signup location", value: h.length ? h.reduce((g, A) => g + A.verified, 0) : null }), e.jsx(dt, { label: "First answers", detail: "Verified signups who got their first answer by the end of the week", value: h.length ? h.reduce((g, A) => g + A.first_answers, 0) : null }), e.jsx(dt, { label: "Returned within 7 days", detail: k ? `Asked another question on a later day \xB7 ${k} eligible` : h.length ? "No accounts have reached seven days yet" : "No signup data for this group", value: k ? h.reduce((g, A) => g + (A.returned_7d ?? 0), 0) : null })] }), e.jsx("p", { className: "mt-4 text-xs", children: "Emails, visits and accounts are counted separately. Visits are not unique people." })] }) : e.jsx("p", { className: "mt-6", children: "No invitation activity recorded this week." })] });
}
const vo = { trial: { tier: "pro", features: jr, headline: "Upgrade to Pro for serious research" }, paid: { tier: "research", features: vr, headline: "Upgrade to Research for deeper analysis" }, research: { tier: "max", features: yr, headline: "Explore the Max plan" } }, jo = 4;
function wo(t) {
  if (!t) return "trial";
  const s = t.trim();
  return ["trial", "paid", "research", "max", "entr"].includes(s) ? s : "trial";
}
function No(t, s) {
  const n = vo[wo(t)];
  return n && { ...n, pricing: s[n.tier] };
}
function Co(t) {
  const s = t.map((i) => i.text), n = s[0]?.endsWith(":") ? s.shift() : null, r = s.slice(0, jo).join(" \xB7 ");
  return n ? `${n} ${r}` : r;
}
function _o(t, s) {
  if (s === "monthly") {
    const r = `billed monthly, or $${t.annual}/mo billed annually`;
    return { amount: t.monthly, note: r };
  }
  const n = `billed annually, or $${t.monthly}/mo billed monthly`;
  return { amount: t.annual, note: n };
}
function ko({ upgrade: t, planType: s, upgradeInBanner: n }) {
  const r = Gs(), { closeModal: i } = mt(), { openUpgradePopup: c } = we(), { amount: m, note: o } = _o(t.pricing, s);
  return e.jsxs("div", { className: "space-y-3", children: [e.jsxs("details", { className: "text-xs text-[#5D6B82]", children: [e.jsxs("summary", { className: "cursor-pointer", children: ["Explore ", t.pricing.name] }), e.jsx("p", { className: "font-semibold text-sm text-gray-900 mb-1", children: t.headline }), e.jsx("p", { className: "text-xs text-gray-500 mb-3", children: Co(t.features) }), e.jsxs("p", { className: "mb-4", children: [e.jsxs("span", { className: "text-lg font-bold text-gray-900", children: ["$", m] }), e.jsxs("span", { className: "text-xs text-gray-500", children: ["/mo \xB7 ", o] })] })] }), e.jsxs("div", { className: "flex flex-wrap gap-2", children: [!n && e.jsxs("button", { onClick: () => {
    i(), c("usage_screen");
  }, className: $e, children: ["Upgrade to ", t.pricing.name] }), e.jsx("button", { onClick: () => {
    i(), r("/pricing");
  }, className: re, children: "Compare plans" })] })] });
}
function So({ level: t, planType: s, resetAt: n, upgradeInBanner: r }) {
  const i = No(t, Ka()), c = Ys(n), { openModal: m } = mt();
  return e.jsxs(We, { className: "flex flex-col gap-4 border-[#EBEDF0] p-3 md:p-4 md:flex-row md:items-start md:justify-between", children: [e.jsxs("div", { className: "min-w-0 space-y-2", children: [e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [e.jsxs("h3", { className: "text-sm font-medium text-[#091E42]", children: [ue(t), " plan"] }), c && e.jsxs("span", { className: "rounded border border-[#DFE2E6] bg-[#F5F6F7] px-2 py-0.5 text-xs font-medium text-black", children: ["Resets ", c.formatted] })] }), e.jsx("p", { className: "text-[13px] leading-[1.8] text-[#5D6B82]", children: c ? `Usage allowance resets in ${c.daysUntil} ${c.daysUntil === 1 ? "day" : "days"}` : n === null ? "Usage allowance does not reset" : "Reset time unavailable" })] }), e.jsxs("div", { className: "min-w-0 md:max-w-[260px]", children: [i && e.jsx(ko, { upgrade: i, planType: s, upgradeInBanner: r }), ps(t) && e.jsx("button", { type: "button", className: I(re, "h-[30px] py-0"), onClick: () => m("settings"), children: "Manage plan" })] })] });
}
function Eo({ used: t, limit: s, unit: n }) {
  const r = Math.max(0, Math.min(s, s - t));
  return e.jsx("div", { role: "progressbar", "aria-label": `${wr(r, n)} remaining`, "aria-valuemin": 0, "aria-valuemax": s, "aria-valuenow": r, className: "h-1.5 w-full overflow-hidden rounded-full bg-[#EBEDF0]", children: e.jsx("div", { className: "h-full rounded-full bg-[#A53E5A]", style: { width: `${s > 0 ? r / s * 100 : 0}%` } }) });
}
function Po({ category: t, data: s, isPaidUser: n }) {
  const r = Gs(), { closeModal: i } = mt(), c = Ys(s.reset_at), m = Qa[t];
  if (!m) return null;
  const o = s.limit === 0;
  if (o && n) return null;
  const u = s.limit === null;
  return e.jsxs(Os, { className: `flex-row items-center justify-between gap-4 px-3 md:px-4 ${o ? "bg-[#FAFBFB]" : ""}`, children: [e.jsxs("div", { className: "min-w-0 flex-1", children: [e.jsxs("h4", { className: "flex flex-wrap items-center gap-2 text-sm font-medium text-[#091E42]", children: [m.label, t === "max_queries" && !o && e.jsx("span", { "aria-hidden": "true", className: "hidden rounded-full border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 text-[11px] font-semibold leading-[1.2] text-[#A53E5A] md:inline-flex", children: "Max" })] }), e.jsx("p", { className: "mt-1 text-[13px] leading-[1.5] text-[#7A8699]", children: m.description }), t !== "max_queries" && c && !u && !o && e.jsxs("p", { className: "mt-1 text-xs text-[#5D6B82]", children: ["Resets ", c.formatted] }), s.message && !o && e.jsx("p", { className: "mt-1 text-xs text-[#5D6B82]", children: s.message })] }), e.jsx("div", { className: "w-[108px] shrink-0 space-y-2 text-right md:w-40", children: o ? e.jsxs(e.Fragment, { children: [e.jsxs("span", { className: "inline-flex items-center justify-end gap-1 text-xs text-[#5D6B82]", children: [e.jsx(Vs, { className: "h-4 w-4 shrink-0" }), "Not on your plan"] }), e.jsx("button", { type: "button", className: "ml-auto block text-[13px] font-semibold text-[#A53E5A]", onClick: () => {
    i(), r("/pricing");
  }, children: "View plans" })] }) : u ? e.jsxs("span", { className: "inline-flex items-center gap-1 text-sm font-medium text-[#091E42]", children: [e.jsx(si, { className: "h-4 w-4 shrink-0" }), "Unlimited"] }) : e.jsxs(e.Fragment, { children: [e.jsxs("p", { className: "text-[13px] text-[#5D6B82]", children: [e.jsx("strong", { className: "text-xl font-semibold text-[#091E42]", children: Nr(s.used, s.limit) }), " ", "of ", s.limit, " left"] }), e.jsx(Eo, { used: s.used, limit: s.limit, unit: m.unit })] }) })] });
}
function Do() {
  const { user: t, usage: s, usageError: n, refreshUsage: r, openUpgradePopup: i } = we(), { closeModal: c } = mt(), [m, o] = a.useState(null);
  if (a.useEffect(() => {
    let d = true;
    return o(null), zs().then((w) => {
      d && o(w?.plan_type ?? null);
    }, () => {
      d && o(null);
    }), r(), () => {
      d = false;
    };
  }, [t, r]), n) return e.jsxs("div", { className: "p-6 text-sm text-gray-500", children: ["Unable to load current usage.", " ", e.jsx("button", { type: "button", onClick: r, children: "Retry usage" })] });
  if (!s) return e.jsx("div", { className: "p-6 text-sm text-gray-500", children: "Loading..." });
  if (Ha(s.max_queries)) return e.jsxs("div", { className: "p-6 text-sm text-gray-500", children: ["Refreshing the renewed allowance\u2026", " ", e.jsx("button", { type: "button", onClick: r, children: "Retry usage" })] });
  const u = ps(t?.level), v = u ? s.max_queries?.reset_at : s.research_questions?.reset_at, x = Ca.map((d) => s[d]).find((d) => d && d.limit !== null && d.limit > 0 && d.used >= d.limit && /\b(today|daily)\b/i.test(d.message ?? "")), h = [...Ca].sort((d, w) => {
    const y = (b) => s[b]?.limit === 0 ? 2 : b === "max_queries" && u ? 0 : 1;
    return y(d) - y(w);
  });
  return e.jsxs("div", { className: "flex min-w-0 flex-col gap-6 font-Geist", children: [e.jsx("p", { className: "text-sm font-medium leading-[1.2] text-[#091E42] md:hidden", children: "What your plan includes and what you have left." }), x && e.jsxs(Ze, { role: "alert", className: "border border-[#D92D20] bg-[#FEE4E2]/50 text-[#D92D20]", children: [e.jsx("p", { children: x.message }), e.jsx("button", { type: "button", className: re, onClick: () => {
    c(), i("usage_screen");
  }, children: "Upgrade" })] }), e.jsx(So, { level: t?.level, planType: m, resetAt: v, upgradeInBanner: !!x }), e.jsx(We, { className: "overflow-hidden", children: h.map((d) => {
    if (d === "alerts") return null;
    const w = s[d];
    return w ? e.jsx(Po, { category: d, data: w, isPaidUser: u }, d) : null;
  }) }), u && s.max_queries && s.max_queries.limit !== 0 && e.jsx(Ze, { children: Ja(s.max_queries) })] });
}
const Oa = ["api-keys"], Ao = { Active: "border-emerald-200 bg-emerald-50 text-emerald-700", Revoked: "border-red-200 bg-red-50 text-red-700", Expired: "border-neutral-200 bg-neutral-100 text-neutral-600" }, Fo = (t) => t.revoked_at ? "Revoked" : t.expires_at && new Date(t.expires_at) <= /* @__PURE__ */ new Date() ? "Expired" : "Active", Ua = (t) => `${t.prefix}\u2026${t.last4}`, As = (t) => e.jsx("time", { dateTime: t, children: Us(new Date(t), "MMM d, yyyy") });
function Ro({ accountKey: t }) {
  const s = hs(), n = a.useRef(null), r = a.useRef(null), [i, c] = a.useState(false), [m, o] = a.useState(null), [u, v] = a.useState(""), x = Cr({ queryKey: [...Oa, t], queryFn: ({ pageParam: C }) => ul(C), initialPageParam: null, getNextPageParam: (C) => C?.has_more ? C.next_cursor : null, retry: false, gcTime: 0 }), h = () => s.invalidateQueries({ queryKey: Oa }), d = ea({ mutationFn: (C) => ll(C.id), onSuccess: async (C, S) => {
    await h(), v(`\u201C${S.name}\u201D was revoked.`), o(null);
  } }), w = x.error instanceof ol ? x.error.status : null, y = x.data?.pages, b = y?.includes(null) || x.isPending && x.errorUpdateCount === 0;
  if (b && !i) return null;
  const k = b ? void 0 : y?.flatMap((C) => C?.data ?? []);
  return e.jsxs("section", { "aria-labelledby": "api-keys-title", className: "flex min-w-0 flex-col gap-4 rounded-2xl border border-[#DFE2E6] p-4", children: [e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [e.jsx("h3", { id: "api-keys-title", className: "text-sm font-semibold text-black", children: "API keys" }), (k || i) && e.jsxs(je, { open: i, onOpenChange: c, children: [k && e.jsx(qa, { asChild: true, children: e.jsx(X, { ref: n, size: "sm", children: "Create API key" }) }), i && e.jsx(cl, { onCreated: () => void h(), onClose: () => c(false) })] })] }), e.jsx("p", { role: "status", className: "sr-only", children: u }), x.isPending && e.jsx("p", { role: "status", className: "text-sm text-[#5D6B82]", children: "Loading API keys\u2026" }), x.isError && e.jsxs("div", { role: "alert", className: "flex flex-col items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3", children: [e.jsx("p", { className: "text-sm text-red-700", children: w === 401 ? "Sign in again to manage API keys." : "API keys could not be loaded. Please try again." }), e.jsx(X, { variant: "outline", size: "sm", disabled: x.isFetching, onClick: () => void (x.isFetchNextPageError ? x.fetchNextPage() : x.refetch()), children: "Try again" })] }), k && (k.length === 0 ? e.jsx("p", { className: "rounded-lg border border-[#DFE2E6] px-4 py-3 text-sm text-[#5D6B82]", children: "No API keys yet. Create one to use AnswerThis screening and extraction from your own tools." }) : e.jsx("ul", { className: "divide-y divide-[#EBEDF0] rounded-lg border border-[#DFE2E6]", children: k.map((C) => {
    const S = Fo(C);
    return e.jsxs("li", { className: "flex flex-col gap-2 px-4 py-3", children: [e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [e.jsx("span", { className: "min-w-0 break-words text-sm font-semibold text-black", children: C.name }), e.jsx($s, { variant: C.livemode ? "outline" : "secondary", children: C.livemode ? "Live" : "Test" }), e.jsx($s, { variant: "outline", className: Ao[S], children: S }), S === "Active" && e.jsx(X, { variant: "outline", size: "sm", className: "ml-auto", "aria-label": `Revoke ${C.name}`, onClick: (U) => {
      r.current = U.currentTarget, v(""), d.reset(), o(C);
    }, children: "Revoke" })] }), e.jsx("p", { className: "break-all font-Mono text-xs text-[#5D6B82]", children: Ua(C) }), e.jsxs("dl", { className: "flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5D6B82]", children: [e.jsxs("div", { className: "flex gap-1", children: [e.jsx("dt", { children: "Created" }), e.jsx("dd", { children: As(C.created_at) })] }), e.jsxs("div", { className: "flex gap-1", children: [e.jsx("dt", { children: "Last used" }), e.jsx("dd", { children: C.last_used_at ? As(C.last_used_at) : "Never" })] }), e.jsxs("div", { className: "flex gap-1", children: [e.jsx("dt", { children: S === "Expired" ? "Expired" : "Expires" }), e.jsx("dd", { children: C.expires_at ? As(C.expires_at) : "No expiry" })] }), C.monthly_credit_limit !== null && e.jsxs("div", { className: "flex gap-1", children: [e.jsx("dt", { children: "Limit" }), e.jsxs("dd", { children: [dl(C.monthly_credit_limit), "/month"] })] })] })] }, C.id);
  }) })), x.hasNextPage && e.jsx(X, { variant: "outline", size: "sm", className: "self-start", disabled: x.isFetching, onClick: () => void x.fetchNextPage(), children: x.isFetchingNextPage ? "Loading\u2026" : "Load more" }), k && e.jsxs("div", { className: "rounded-lg border border-[#DFE2E6] bg-[#F5F6F7] p-4", children: [e.jsx("h4", { className: "text-sm font-semibold text-black", children: "Using a key" }), e.jsxs("dl", { className: "mt-3 grid gap-3 text-xs", children: [e.jsxs("div", { className: "grid gap-1", children: [e.jsx("dt", { className: "text-[#5D6B82]", children: "API base URL" }), e.jsx("dd", { className: "break-all font-Mono text-black", children: ml() })] }), e.jsxs("div", { className: "grid gap-1", children: [e.jsx("dt", { className: "text-[#5D6B82]", children: "Send this header with every request" }), e.jsx("dd", { className: "break-all font-Mono text-black", children: "Authorization: Bearer <your key>" })] })] })] }), e.jsx(je, { open: m !== null, onOpenChange: (C) => {
    !C && !d.isPending && o(null);
  }, children: m && e.jsxs(Re, { className: "w-[calc(100%-2rem)] rounded-2xl font-Geist", showCloseButton: !d.isPending, onCloseAutoFocus: (C) => {
    C.preventDefault(), (r.current?.isConnected ? r.current : n.current)?.focus();
  }, children: [e.jsxs(ms, { children: [e.jsxs(Ye, { children: ["Revoke \u201C", m.name, "\u201D?"] }), e.jsx(Ge, { children: "Requests using this key will stop working immediately. This cannot be undone." })] }), e.jsx("p", { className: "break-all font-Mono text-xs text-[#5D6B82]", children: Ua(m) }), d.isError && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: "The key could not be revoked. Please try again." }), e.jsxs("div", { className: "flex justify-end gap-2", children: [e.jsx(X, { variant: "outline", disabled: d.isPending, onClick: () => o(null), children: "Cancel" }), e.jsx(X, { variant: "destructive", disabled: d.isPending, onClick: () => d.mutate(m), children: d.isPending ? "Revoking\u2026" : "Revoke key" })] })] }) })] });
}
function $o() {
  const { usage: t, usageError: s } = we(), n = t?.max_queries;
  if (s || !n || Ha(n)) return null;
  const r = Ys(n.reset_at), i = ["systematic_reviews", "research_questions", "library_uploads"].filter((c) => t?.[c]?.limit === null).map((c) => Qa[c].label);
  return e.jsxs("section", { className: Ts, children: [e.jsxs("div", { className: Ms, children: [e.jsx("h3", { children: r ? "Usage this month" : "Usage" }), r && e.jsxs("span", { className: "text-[13.5px] font-normal text-[var(--editor-b300)]", children: ["Resets ", r.formatted] })] }), e.jsxs("div", { className: "space-y-3 px-4 py-3 text-[13px] text-[var(--sidebar-text-primary)]", children: [e.jsxs("div", { className: "flex justify-between gap-4 font-medium", children: [e.jsx("span", { children: "Max questions" }), e.jsx("span", { children: n.limit === null ? "Unlimited" : `${n.used} of ${n.limit} used` })] }), n.limit !== null && n.limit > 0 && e.jsx("div", { role: "progressbar", "aria-label": "Max questions used", "aria-valuemin": 0, "aria-valuemax": n.limit, "aria-valuenow": Math.min(n.limit, Math.max(0, n.used)), className: "h-1.5 overflow-hidden rounded-full bg-[var(--sidebar-border)]", children: e.jsx("div", { className: "h-full rounded-full bg-brandMaroon", style: { width: `${Math.min(100, Math.max(0, n.used / n.limit * 100))}%` } }) }), e.jsx("p", { className: "text-xs text-[var(--editor-b300)]", children: i.length ? `${i.join(", ")} are unlimited.` : Ja(n) })] })] });
}
const Bo = [{ label: "ACCOUNT", items: [{ key: "profile", label: "Profile", icon: ai }, { key: "public-profile", label: "Public profile", icon: ni }, { key: "notifications", label: "Notifications", icon: en }, { key: "memory", label: "Memory", icon: ri }, { key: "settings", label: "Plan and billing", icon: rs }, { key: "connections", label: "Connections", icon: ii }] }, { label: "TEAM", items: [{ key: "workspaces", label: "Workspaces", icon: li }, { key: "seats", label: "Seats", icon: oi }, { key: "tenants", label: "Tenants", icon: ci }] }, { label: "EARN", items: [{ key: "offers", label: "Offers", icon: di }] }, { label: "USAGE", items: [{ key: "usage", label: "Usage Limits", icon: ui }] }], To = { profile: { title: "Profile", subtitle: "Manage your personal account details." }, notifications: { title: "Notifications", subtitle: "Choose what reaches your inbox and what stays in the app." }, memory: { title: "Memory", subtitle: "What AnswerThis remembers about you and your research." }, settings: { title: "Plan and billing", subtitle: "Your plan, payments and usage." }, connections: { title: "Connections", subtitle: "Connect apps and MCP servers that AnswerThis can use in your chats." }, workspaces: { title: "Workspaces", subtitle: "Switch workspaces or create a new one." }, seats: { title: "Seats", subtitle: "How many people your plan covers." }, tenants: { title: "Tenant", subtitle: "Give your organisation its own sign-in page on AnswerThis." }, usage: { title: "Usage limits", subtitle: "What your plan includes and what you have left." }, offers: { title: "Offers", subtitle: "Invite colleagues and earn rewards together." } }, _e = ({ title: t, value: s, actionLabel: n, onAction: r, disabled: i, showAction: c = true }) => {
  const m = c && n && e.jsx("button", { type: "button", onClick: r, disabled: i, className: t ? "col-start-2 ml-auto min-h-8 text-[var(--editor-b300)] underline disabled:opacity-50" : re, children: n });
  return t ? e.jsxs("div", { className: "grid min-h-[47px] grid-cols-[110px_minmax(0,1fr)] items-center md:flex md:flex-wrap gap-x-4 gap-y-2 border-b border-[var(--sidebar-border)] px-4 py-2 text-[13.5px] leading-[1.5] last:border-b-0", children: [e.jsx("span", { className: "w-[110px] shrink-0 text-[var(--editor-b300)] md:w-[170px]", children: t }), e.jsx("div", { className: "min-w-0 flex-1 break-words font-medium text-[var(--sidebar-text-primary)]", children: s }), m] }) : m || null;
}, as = ({ isCurrent: t, isBusy: s, title: n, savingsPercent: r, detail: i, onSelect: c }) => e.jsxs("button", { type: "button", onClick: (m) => c(m.currentTarget), disabled: s || t, className: `flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4 transition-all ${t ? "border-[#A53E5A] bg-[#F6ECEF]" : "border-[#DFE2E6] hover:border-[#A53E5A]"} ${s || t ? "cursor-not-allowed opacity-60" : ""}`, children: [e.jsxs("div", { className: "flex flex-col items-start", children: [r === void 0 ? e.jsx("span", { className: "text-sm font-semibold text-[#262626]", children: n }) : e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("span", { className: "text-sm font-semibold text-[#262626]", children: n }), e.jsxs("span", { className: "rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700", children: ["Save ", r, "%"] })] }), e.jsx("span", { className: "text-xs text-[#6B788E]", children: i })] }), t && e.jsx("span", { className: "rounded-full bg-[#A53E5A] px-3 py-1 text-xs font-semibold text-white", children: "Current" })] }), hc = () => {
  const t = Gs(), { user: s, loggedIn: n, isAdmin: r, isPro: i, logout: c, completeSignOut: m, refreshUserInfo: o, refreshUsage: u } = we(), v = s?.id ?? s?.email, x = v != null && v !== "" ? String(v) : null, h = a.useRef(null);
  a.useLayoutEffect(() => {
    if (!x) {
      h.current = null;
      return;
    }
    const f = { ownerKey: x, refresh: u };
    return h.current = f, () => {
      h.current === f && (h.current = null);
    };
  }, [u, x]);
  const d = _r(), w = kr(s?.level), y = Sr(s?.level), b = s?.level === "entr", k = d.isIndustry && s?.level === "paid", C = b ? "Enterprise Account" : w ? "Max Account" : y ? "Research Account" : "Pro Account", S = Ka(), U = w ? "max" : y ? "research" : "pro", g = b ? 250 : S[U].monthly, A = b ? 100 : S[U].annual, B = Math.round((1 - A / g) * 100), O = Fs((f) => f.currentLibraryName), { isOpen: $, defaultSection: Q, planSwitchIntent: se, billingAction: ne, openModal: Z, closeModal: G, sectionCounter: ae, showMobileList: ie } = mt(), _ = Ks(), [R, V] = a.useState(Q === "members" ? "seats" : Q), [oe, M] = a.useState(false), [q, H] = a.useState(false), [be, he] = a.useState(ie ?? false), [l, F] = a.useState(null), j = l?.plan_bills ?? null, ye = (f) => It(f, l?.currency ?? "usd", true), [me, ke] = a.useState(false), [st, Se] = a.useState(), [ee, fe] = a.useState(null), [xe, Ne] = a.useState(false), [xt, Be] = a.useState(false), [Te, pt] = a.useState(null), le = xt || !!s?.subscription_paused, Ve = Te || s?.pause_end_date || null, [ht, Me] = a.useState(false), [ft, at] = a.useState(false), [Ke, gt] = a.useState(null), [nt, bt] = a.useState(false), [Lt, Qe] = a.useState(false), [Ee, Ot] = a.useState(null), [Ut, yt] = a.useState(null), [vt, qt] = a.useState(), [jt, zt] = a.useState(null), Ie = Ee?.interval === "monthly" ? Ee : null, Le = Ee?.interval === "yearly" ? Ee : null, Wt = Math.round((1 - (Le ? Le.amount_cents / 1200 : A) / (Ie ? Ie.amount_cents / 100 : g)) * 100), [Pe, Yt] = a.useState(null), rt = s?.level === "paid" && Pe === "yearly", wt = Ut ?? Le, Gt = (f = 1) => {
    if (!wt?.currency) return "Billed yearly";
    const P = Zt(wt.amount_cents * f, wt.currency);
    return f > 1 ? `${P} billed yearly` : `${P}/year per seat`;
  }, [ge, Ce] = a.useState(null), [Oe, De] = a.useState(0), [ce, p] = a.useState(null), [N, D] = a.useState(null), [J, te] = a.useState(0), [ve, Ae] = a.useState(false), [jn, ys] = a.useState(false), T = JSON.stringify([s?.id, s?.email, n === false]), wn = kl(T, o), K = a.useRef(T);
  K.current = T;
  const W = a.useRef(0), [Nn, Cn] = a.useState(null), [Vt, _n] = a.useState(null), He = $ && Nn === T && !ve && !N, Nt = Vt === T && me && l?.is_seat_holder === false, de = He && Nt && ss(ce), [kn, Ct] = a.useState(null), [Sn, vs] = a.useState(null), [sa, _t] = a.useState(false), aa = a.useRef(null), js = a.useRef(null), [it, Je] = a.useState(false), [Ue, Kt] = a.useState(null), [kt, St] = a.useState(null), [na, Et] = a.useState(false), ra = a.useRef(null), [En, Pt] = a.useState(), [Dt, ia] = a.useState(), [Pn, Qt] = a.useState(false), [Dn, At] = a.useState(false), [An, Ft] = a.useState(false), [Fn, Rt] = a.useState(), la = na && He && Nt && (ss(ce) || ce === null && !!Dt), { isRefreshing: Rn, refreshError: $n, refreshQuote: Bn, resetQuoteRefresh: Tn } = Er(T, la);
  a.useEffect(() => {
    V(Q === "members" ? "seats" : Q), Se(void 0), he(ie ?? false);
  }, [Q, ae, ie]);
  const oa = s ? is(s) : { firstName: "", lastName: "" }, ca = async () => {
    try {
      M(true), await c(), t("/login");
    } catch (f) {
      console.error("Logout error:", f);
    } finally {
      M(false), G();
    }
  };
  a.useEffect(() => {
    let f = true;
    return (async () => {
      if ($) {
        _n(T), F(null), ke(false);
        try {
          const z = await ds();
          if (!f) return;
          F(z);
        } catch (z) {
          if (!f) return;
          console.error("Failed to fetch seat info:", z), F(null);
        } finally {
          f && ke(true);
        }
      }
    })(), () => {
      f = false;
    };
  }, [$, T]);
  const ws = async () => {
    const f = T, P = await ds();
    return K.current === f && F(P), P;
  };
  a.useEffect(() => {
    Me(false), at(false), gt(null), Ct(null), _t(false), Et(false), Je(false), Kt(null), St(null);
  }, [T, $]), a.useEffect(() => {
    $ && se && _t(true);
  }, [$, se, ae]), a.useEffect(() => {
    if (!(!$ || !ne || aa.current === ae)) {
      if (js.current?.opening !== ae) {
        js.current = { opening: ae, reads: Oe };
        return;
      }
      Oe <= js.current.reads || !He || Vt !== T || !me || (aa.current = ae, ne === "cancel" && le && de && !xe && (Ct(null), Me(true)));
    }
  }, [$, ne, ae, He, Vt, T, me, le, de, xe, Oe]), a.useEffect(() => {
    let f = true;
    return W.current += 1, Cn(T), Qe(false), fe(null), Ne(false), Be(false), pt(null), Ot(null), yt(null), qt(void 0), (async () => {
      if (!$ || !i && !s?.subscription_paused) {
        p(null), D(null), Ae(false), ys(false), vs(null), De((L) => L + 1);
        return;
      }
      p(null), D(null), Ae(true), ys(false), vs(null);
      try {
        const L = await es();
        if (!f) return;
        fe(L.billing_cycle_end), Ne(L.cancelling), Be(L.subscription_paused ?? false), pt(L.pause_end_date ?? null);
      } catch (L) {
        if (!f) return;
        console.error("Failed to fetch billing info:", L);
      }
      let z;
      for (let L = 0; L < 2; L += 1) try {
        const Y = await zs();
        if (!f) return;
        Yt(Y.plan_type), Ce(Y.paused_plan_tier ?? null), Ot(Y.lower_price ?? null), yt(Y.plan_type === "yearly" ? Y.billed_price ?? null : null), qt(Y.cancel_discount), zt(Y.interval_switch ?? null), p(Y.processor ?? null), ys(Xi(Y)), vs(Y.pause_eligibility ?? null), z = null;
        break;
      } catch (Y) {
        if (!f) return;
        z = Y, console.error("Failed to fetch current plan:", Y);
      }
      z && D("Please retry in a moment."), Ae(false), De((L) => L + 1);
    })(), () => {
      f = false, W.current += 1;
    };
  }, [$, T, i, s?.subscription_paused, J]);
  const da = a.useCallback(() => {
    t("/pricing"), G();
  }, [t, G]), Mn = async () => {
    if (de) try {
      if (E.loading("Resuming subscription..."), await Ur(), Ne(false), o(), !le) try {
        const f = await es();
        fe(f.billing_cycle_end);
      } catch (f) {
        console.error("Failed to refresh billing date:", f);
      }
      E.dismiss(), E.success("Scheduled cancellation removed");
    } catch (f) {
      E.dismiss(), console.error("Failed to resume subscription:", f), E.error(pe(f, "Could not confirm reactivation"));
    }
  }, ua = async (f) => {
    if (!de || nt) return;
    bt(true);
    const P = W.current;
    try {
      const z = await Or(f);
      if (K.current !== T || P !== W.current) return;
      if (z) {
        gt(z);
        return;
      }
      E.success("Subscription resumed successfully"), o();
      const L = await es();
      if (K.current !== T) return;
      fe(L.billing_cycle_end), Ne(L.cancelling), Be(L.subscription_paused ?? false), pt(L.pause_end_date ?? null);
    } catch (z) {
      K.current === T && E.error(pe(z, "Error resuming subscription"));
    } finally {
      bt(false);
    }
  }, ma = async () => {
    if (!s || !ps(s.level) || !de) {
      E.error("Only subscribed users can manage their subscription");
      return;
    }
    Qe(true);
    const f = T, P = W.current;
    try {
      const z = await Ya();
      K.current === f && W.current === P && (window.location.href = z.url);
    } catch (z) {
      if (K.current !== f || W.current !== P) return;
      console.error("Error creating portal session:", z), E.error("Failed to open subscription management portal");
    } finally {
      K.current === f && W.current === P && Qe(false);
    }
  }, In = () => {
    de && (Ct(null), Me(true));
  }, Ln = async () => {
    if (!i || !He || !Nt || ce !== null) return;
    const f = W.current, P = await qr(`I need help cancelling my subscription. My AnswerThis account email is ${s?.email ?? ""}.`);
    if (!(K.current !== T || W.current !== f)) {
      if (!P) {
        E.error("Support chat is unavailable. Please try again later.");
        return;
      }
      try {
        await zr();
      } catch (z) {
        console.error("Failed to record providerless cancellation request:", z), E.error("Support chat is open, but we could not record the support trace.");
      }
    }
  }, Ns = async () => {
    if (!$ || !s) return false;
    const f = W.current, P = await ks();
    return K.current !== T || W.current !== f ? false : P.preview && P.state !== "none" && (P.state !== "paid" || P.needs_reconciliation) ? (St(P.preview), ia(P.plan_type), Kt({ planType: P.preview.new_plan.plan_type, seatQuantity: P.seat_quantity }), Rt(P.payment_url), Pt(P.detail), Ft(P.state === "pending"), At(false), Qt(P.state === "authorized" || P.state === "paid"), Et(true), true) : false;
  };
  a.useEffect(() => {
    let f = true;
    if (!(!$ || !s)) return ks().then((P) => {
      f && (P.state === "pending" || P.state === "authorized" || P.needs_reconciliation) && Ns();
    }).catch(() => {
    }), () => {
      f = false;
    };
  }, [T, $]);
  const Ht = async (f, P, z) => {
    const L = W.current;
    !na && z && (ra.current = z), Je(true);
    try {
      if (await Ns() || K.current !== T || W.current !== L) return;
      const Y = P === "current" ? await ws().then((qn) => qn.total_seats, () => {
      }) : P;
      if (K.current !== T || W.current !== L) return;
      const ot = await Wr(f, Y);
      if (K.current !== T || W.current !== L) return;
      Kt({ planType: f, seatQuantity: Y }), St(ot), ia(void 0), Pt(void 0), Rt(void 0), At(false), Ft(false), Qt(false), Et(true);
    } catch (Y) {
      if (K.current !== T || W.current !== L) return;
      console.error("Error previewing plan switch:", Y);
      const ot = Y instanceof Error ? Y.message : "Failed to preview plan";
      E.error(ot);
    } finally {
      K.current === T && W.current === L && Je(false);
    }
  }, On = async () => {
    if (!Ue || it) return;
    const f = W.current;
    Pt(void 0);
    const P = await Bn(kt?.confirmation_token);
    !P || K.current !== T || W.current !== f || (St(P), Rt(void 0), At(false), Ft(false), Qt(false));
  }, xa = async () => {
    if (K.current !== T || !Ue || !He || !Nt || !ss(ce) && !(ce === null && Dt)) return;
    const f = W.current, P = x, z = !!Ue.seatQuantity && Ue.seatQuantity > 1;
    Je(true);
    try {
      const L = Dt ? await Ir(Dt, Ue.seatQuantity, window.location.href, kt?.confirmation_token).then(() => ({ message: "Plan updated successfully." })) : await Lr(Ue.planType, Ue.seatQuantity, kt?.confirmation_token);
      if (K.current !== T || W.current !== f) return;
      const Y = h.current;
      if (!P || !Y || Y.ownerKey !== P) return;
      if (E.success(L.message), Dt) {
        window.location.reload();
        return;
      }
      if (Y.refresh(), Yt(Ue.planType), yt(null), z && (await ws(), K.current !== T || W.current !== f)) return;
      _t(false);
      const ot = await es();
      if (K.current !== T || W.current !== f) return;
      fe(ot.billing_cycle_end), Ne(ot.cancelling), Et(false), Kt(null), St(null);
    } catch (L) {
      if (K.current !== T || W.current !== f) return;
      console.error("Error switching plan:", L);
      const Y = L instanceof Error ? L.message : "Failed to switch plan";
      E.error(Y), Pt(Y), Rt(L instanceof Ss ? L.paymentUrl : void 0), Ft(L instanceof Ss && (!!L.paymentUrl || L.code === "payment_pending")), At(_a(L));
    } finally {
      K.current === T && W.current === f && Je(false);
    }
  }, Jt = Va()?.data, $t = Pr($ && !Jt), Cs = $t.data?.history_available === true, pa = s?.shows_workspace_tabs ?? true, ha = () => {
    if (R === "offers") return Jt ? e.jsx(La, {}) : Cs ? e.jsx(rl, { offer: $t.data?.offer, inSettings: true }, s?.id) : $t.isLoading ? e.jsx("p", { role: "status", children: "Loading offers\u2026" }) : $t.isError ? e.jsxs("div", { role: "alert", children: ["Could not load offers.", " ", e.jsx("button", { className: re, onClick: () => void $t.refetch(), children: "Retry" })] }) : e.jsx(La, {});
    if (R === "workspaces" && pa) return e.jsx(ro, {});
    if (R === "seats") return e.jsx(Ql, { onOpenBilling: () => Bt("settings"), addPeopleEmails: st });
    if (R === "tenants") return e.jsx("div", { className: "flex h-full flex-col gap-6 overflow-y-auto pr-1", children: e.jsx(Hi, {}) });
    if (R === "notifications") return e.jsx(Zl, {});
    if (R === "memory") return e.jsx(no, {});
    if (R === "connections" && s?.id != null) return e.jsx(gl, { userId: s.id }, s.id);
    if (R === "usage") return e.jsx(Do, {});
    if (R === "settings") return e.jsxs("div", { className: "flex min-w-0 flex-col gap-4", children: [e.jsx(Hl, { open: q, onOpenChange: H, hasPassword: s?.has_password !== false, onReauth: ca }), e.jsxs("section", { className: Ts, children: [e.jsxs("div", { className: Ms, children: [e.jsx("h3", { children: "Your plan" }), e.jsx(_e, { title: "", actionLabel: i ? ce === "stripe" ? k ? "View Plans" : "Change plan" : "Manage Plan" : "Upgrade account", onAction: i ? ce === "stripe" ? k ? da : () => _t(!sa) : ma : da, showAction: !l?.is_seat_holder && (i ? de : !le) })] }), e.jsxs("div", { children: [e.jsx(_e, { title: "Plan", value: i ? e.jsxs("div", { className: "flex flex-col gap-1", children: [e.jsxs("span", { className: "font-medium text-[var(--sidebar-text-primary)]", children: [b ? "Enterprise" : w ? "Max" : y ? "Research" : "Pro", Pe === "yearly" ? ", billed yearly" : Pe === "monthly" ? ", billed monthly" : ce === "paypal" ? " - PayPal" : null] }), l?.total_seats !== void 0 && l.total_seats > 1 && e.jsxs("button", { type: "button", onClick: () => Bt("seats"), className: I("self-start text-sm", Js), children: ["Team Plan (", l.total_seats, " seats)"] })] }) : "Trial" }), l?.is_seat_holder && l?.parent_email && e.jsx(_e, { title: "Managed By", value: l.parent_email, actionLabel: "Contact Admin", showAction: false }), de && (ee || Ve || xe) && e.jsx(_e, { title: !xe && !le ? "Next payment" : "Billing Cycle", value: xe && le ? `Cancellation scheduled${ee ? ` for ${Fe(ee)}` : ""}` : le && Ve ? `Paused until ${Fe(Ve)}` : xe ? `Access until ${ee && Fe(ee)}` : ee && Fe(ee), showAction: false }), de && !xe && Ee && e.jsx(_e, { title: "Price", value: Zi(Ee), showAction: false }), de && !xe && vt && e.jsx(_e, { title: "Discount", value: Mr(vt), showAction: false }), de && !xe && jt && e.jsx(_e, { title: "Billing", value: el(jt), showAction: false })] }), (i || le) && !l?.is_seat_holder && e.jsx("div", { className: "flex flex-col border-t border-[var(--sidebar-border)] [&>p]:p-4 [&>button]:mx-4 [&>button]:my-2", children: N ? e.jsxs("div", { className: "flex flex-col gap-2 p-4", children: [e.jsxs("p", { className: "text-sm text-[var(--text-secondary)]", children: ["We couldn\u2019t load your billing details. ", N] }), e.jsx("button", { type: "button", onClick: () => te((f) => f + 1), className: "self-start text-sm font-semibold text-brandMaroon underline", children: "Retry billing lookup" })] }) : !He || !me || Vt !== T ? e.jsx("p", { className: "text-sm text-[var(--text-secondary)]", children: "Checking billing details\u2026" }) : Nt ? ce === "paypal" ? e.jsx("div", { className: "p-4", children: e.jsx(hl, {}) }) : ss(ce) ? e.jsxs(e.Fragment, { children: [!le && e.jsx(_e, { title: "Payment method", actionLabel: Lt ? "Loading..." : "Update", onAction: ma, disabled: Lt }), le && e.jsx("button", { type: "button", onClick: () => void ua(), disabled: nt, className: "flex h-9 items-center justify-center rounded-lg border border-[#A53E5A] bg-[#A53E5A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#7c2f44]", children: "Resume Subscription" }), xe ? e.jsx("button", { type: "button", onClick: () => at(true), className: "flex h-9 items-center justify-center rounded-lg border border-[#C2C7D0] px-4 text-sm font-semibold text-[#091E42] transition-colors hover:bg-[#F5F6F7]", children: "Undo Cancellation" }) : e.jsx(_e, { title: "Cancel", value: !le && ee ? `Current billing period ends ${Fe(ee)}` : void 0, actionLabel: "Cancel plan", onAction: In })] }) : ce === null && !i ? e.jsx("p", { className: "text-sm text-[var(--text-secondary)]", children: "There\u2019s no active subscription on this account, so there\u2019s nothing to cancel." }) : ce === null ? e.jsx("button", { type: "button", onClick: Ln, className: "text-sm font-semibold text-brandMaroon underline", children: "Contact support to cancel" }) : e.jsxs("p", { className: "text-sm text-[var(--text-secondary)]", children: ["We couldn\u2019t determine your billing provider.", " ", e.jsx("a", { className: "text-brandMaroon underline", href: "mailto:support@answerthis.io", children: "Contact support for subscription help" })] }) : e.jsxs("p", { className: "text-sm text-[var(--text-secondary)]", children: ["We couldn\u2019t confirm billing ownership.", " ", e.jsx("a", { className: "text-brandMaroon underline", href: "mailto:support@answerthis.io", children: "Contact support for subscription help" })] }) })] }), i && de && ce === "stripe" && !k && sa && !l?.is_seat_holder && e.jsxs("section", { className: "rounded-2xl border border-[#DFE2E6] bg-[#FAFBFB] p-4", children: [e.jsx("h4", { className: "mb-4 text-base font-semibold text-[#262626]", children: "Switch Billing Plan" }), e.jsxs("div", { className: "flex flex-col gap-4", children: [l?.total_seats !== void 0 && l.total_seats > 1 ? e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "mb-2 rounded-lg bg-blue-50 p-3", children: e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx("span", { className: "rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700", children: "Team Plan" }), e.jsxs("span", { className: "text-sm text-[#354764]", children: [l.total_seats, " seats"] })] }) }), e.jsxs("div", { className: "flex flex-col gap-3", children: [e.jsx(as, { isCurrent: Pe === "monthly", isBusy: it, title: "Monthly Team Plan", detail: j ? `${ye(j.monthly.monthly_amount_cents)}/month` : `$${g * l.total_seats}/month (${l.total_seats} \xD7 $${g})`, onSelect: (f) => Ht("monthly", "current", f) }), e.jsx(as, { isCurrent: Pe === "yearly", isBusy: it, title: "Annual Team Plan", savingsPercent: j ? Math.round((1 - j.yearly.monthly_amount_cents / j.monthly.monthly_amount_cents) * 100) : rt ? void 0 : B, detail: j ? `${ye(j.yearly.monthly_amount_cents)}/month \xB7 ${ye(j.yearly.recurring_amount_cents)} billed yearly` : rt ? Gt(l.total_seats) : `$${A * l.total_seats}/month (${l.total_seats} \xD7 $${A})`, onSelect: (f) => Ht("yearly", "current", f) })] })] }) : e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: "flex flex-col gap-3", children: [e.jsx(as, { isCurrent: Pe === "monthly", isBusy: it, title: "Monthly Plan", detail: Ie ? `${Zt(Ie.amount_cents, Ie.currency)}/month per seat` : `$${g}/month per seat`, onSelect: (f) => Ht("monthly", void 0, f) }), e.jsx(as, { isCurrent: Pe === "yearly", isBusy: it, title: "Annual Plan", savingsPercent: !rt && Wt > 0 ? Wt : void 0, detail: rt ? Gt() : Le ? `${Zt(Le.amount_cents, Le.currency)}/year per seat` : `$${A}/month per seat (billed yearly)`, onSelect: (f) => Ht("yearly", void 0, f) })] }), l?.can_manage_seats && l.total_seats === 1 && e.jsx("button", { type: "button", onClick: () => Un([]), className: I(re, tt), children: "Add people in Seats" })] }), e.jsx("button", { type: "button", onClick: () => _t(false), className: "text-sm text-[#6B788E] transition-colors hover:text-[#354764]", children: "Cancel" })] })] }), e.jsx($o, {}), s && e.jsx(xl, {}, `chatgpt-${s.id ?? s.email}`), s && e.jsx(pl, {}), s && e.jsx(fl, { compact: true }, `receipts-${s.id ?? s.email}`), e.jsxs("section", { className: Ts, children: [e.jsx("h3", { className: Ms, children: "More" }), e.jsx(_e, { title: "Email address", value: s?.email ?? "user@answerthis.io", actionLabel: s?.can_change_email ? "Change Email" : void 0, onAction: s?.can_change_email ? () => H(true) : void 0 })] }), s && e.jsx(Ro, { accountKey: String(s.id ?? s.email) }, String(s.id ?? s.email))] });
    if (R === "profile" && s) return e.jsx(_l, { user: s, refreshSavedProfile: wn, connectedSchoolName: O || "No library selected", onAccountRemoved: () => {
      K.current === T && (m(), G(), t("/login", { replace: true, state: { accountCleanupPending: true } }));
    } });
  };
  if (!s) return null;
  const fa = To[R], lt = _ && be, Bt = (f) => {
    if (f === "public-profile") {
      G(), t("/researcher-profile");
      return;
    }
    f === "settings" && R !== f && ws().catch((P) => console.error("Failed to fetch seat info:", P)), Se(void 0), V(f), he(false);
  }, Un = (f) => {
    Bt("seats"), Se(f);
  }, Xt = "flex w-full items-center gap-2 px-3 py-3 text-left text-sm tracking-[-0.01em] hover:bg-[#F5F6F7] md:rounded-lg md:px-4 md:py-2", ga = e.jsxs("button", { type: "button", onClick: () => Bt("profile"), "aria-label": `View profile, ${s.name || s.email}`, className: "flex w-full shrink-0 items-center gap-2 rounded-xl border border-[#EBEDF0] p-3 text-left md:rounded-none md:border-0 md:p-0", children: [e.jsx("span", { className: "flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#A53E5A] text-sm font-semibold text-white", children: e.jsx(tn, { photoUrl: s.photo_url, alt: s.name || s.email, children: `${oa.firstName[0] ?? ""}${oa.lastName[0] ?? ""}` || s.email?.[0]?.toUpperCase() }) }), e.jsxs("span", { className: "min-w-0 flex-1 space-y-1", children: [e.jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [e.jsx("span", { title: s.name || void 0, className: "min-w-0 max-w-full truncate text-base font-semibold", children: s.name || "Your account" }), e.jsx("span", { className: "shrink-0 rounded-full border border-[#E3C3CC] bg-[#F6ECEF] px-2 py-1 text-[11px] font-semibold leading-tight text-[#A53E5A]", children: i ? C.replace(" Account", "") : "Free" })] }), e.jsx("span", { title: s.email, className: "block truncate text-sm text-[#7A8699]", children: s.email })] }), _ && e.jsx(ts, { className: "h-5 w-5 shrink-0 text-[#98A1B0]" })] }), ba = e.jsxs(e.Fragment, { children: [e.jsx("nav", { "aria-label": "Settings sections", className: "flex flex-col gap-4 md:min-h-0 md:flex-1 md:gap-6 md:overflow-y-auto md:[@media(max-height:800px)]:gap-3", children: Bo.map((f) => {
    const P = f.items.filter(({ key: z }) => z === "offers" ? r || !!Jt || Cs : z === "workspaces" ? pa : true);
    return P.length ? e.jsxs("div", { children: [e.jsx("h3", { className: "mb-3 text-xs font-medium leading-[18px] text-[#A6AEBB] md:mb-2 md:font-normal md:leading-4", children: f.label }), e.jsx("div", { className: "divide-y divide-[#EBEDF0] overflow-hidden rounded-xl border border-[#EBEDF0] md:divide-y-0 md:rounded-none md:border-0", children: P.map(({ key: z, label: L, icon: Y }) => e.jsxs("button", { type: "button", onClick: () => Bt(z), "aria-current": !lt && z === R ? "page" : void 0, className: I(Xt, !_ && z === R && "bg-[#F6ECEF] font-semibold text-[#A53E5A] hover:bg-[#F6ECEF]"), children: [e.jsx(Y, { className: I("h-[18px] w-[18px] shrink-0", !_ && z !== R && "text-[#98A1B0]") }), e.jsx("span", { className: "min-w-0 flex-1", children: L }), _ && e.jsx(ts, { className: "h-[18px] w-[18px] text-[#98A1B0]" })] }, z)) })] }, f.label) : null;
  }) }), e.jsx("div", { className: "mt-auto shrink-0 pt-6 md:pt-0", children: e.jsxs("div", { className: "divide-y divide-[#EBEDF0] overflow-hidden rounded-xl border border-[#EBEDF0] md:divide-y-0 md:rounded-none md:border-0 md:border-t md:pt-2", children: [e.jsxs("button", { type: "button", className: Xt, onClick: async () => {
    G(), await Dr("home") || E.error(Ar.supportUnavailable);
  }, children: [e.jsx(mi, { className: "h-[18px] w-[18px] shrink-0 md:text-[#98A1B0]" }), e.jsx("span", { className: "flex-1", children: "Support" }), _ && e.jsx(ts, { className: "h-[18px] w-[18px] text-[#98A1B0]" })] }), e.jsxs("a", { className: Xt, href: "https://us06web.zoom.us/webinar/register/WN_f8xuLbAtTQS68XCAgb8q2Q#/registration", target: "_blank", rel: "noopener noreferrer", children: [e.jsx(xi, { className: "h-[18px] w-[18px] shrink-0 md:text-[#98A1B0]" }), e.jsx("span", { className: "flex-1", children: "Tutorial and webinar" }), e.jsx(pi, { className: "h-[18px] w-[18px] shrink-0 md:text-[#98A1B0]" })] }), e.jsxs("button", { type: "button", className: I(Xt, "text-[#D92D20]"), onClick: () => void ca(), children: [e.jsx(hi, { className: "h-[18px] w-[18px] shrink-0" }), e.jsx("span", { className: "flex-1", children: "Log out" }), _ && e.jsx(ts, { className: "h-[18px] w-[18px]" })] })] }) })] });
  return e.jsxs(e.Fragment, { children: [e.jsx(je, { open: $, onOpenChange: (f) => f ? Z() : G(), children: $ && e.jsxs(Fr, { children: [e.jsx(Rr, { className: "bg-[rgba(24,19,43,.3)] backdrop-blur-[1.5px]" }), e.jsxs($r, { "aria-describedby": void 0, className: "fixed inset-0 z-[100001] flex h-[100dvh] w-full overflow-hidden bg-white font-Geist text-black shadow-[0_10px_20px_rgba(5,13,29,.1)] md:left-auto md:right-0 md:top-0 md:w-[min(976px,100vw)]", children: [!_ && e.jsxs("aside", { className: "flex w-[299px] shrink-0 flex-col gap-6 overflow-hidden border-r border-[#DFE2E6] px-4 py-[22px] [@media(max-height:800px)]:gap-4 [@media(max-height:800px)]:py-4", children: [ga, ba] }), e.jsxs("section", { className: "flex min-h-0 min-w-0 flex-1 flex-col", children: [e.jsxs("header", { className: "relative flex h-[59px] shrink-0 items-center justify-center border-b border-[#EBEDF0] px-4 md:h-[102px] md:justify-between md:border-[#DFE2E6] md:px-6", children: [_ && e.jsx("button", { type: "button", onClick: lt ? G : () => he(true), "aria-label": lt ? "Close profile modal" : "Back to Settings", className: "absolute left-2 flex h-11 w-11 items-center justify-center rounded-lg hover:bg-[#F5F6F7]", children: lt ? e.jsx(et, { className: "h-5 w-5" }) : e.jsx(fi, { className: "h-5 w-5" }) }), e.jsxs("div", { className: "min-w-0 px-10 md:px-0", children: [e.jsx(Br, { className: "text-center text-base font-semibold md:text-left md:text-xl", children: lt ? "Settings" : fa.title }), !_ && R !== "offers" && e.jsx("p", { className: "mt-[11px] text-sm leading-tight text-[#505F79]", children: fa.subtitle })] }), !_ && e.jsx("button", { type: "button", onClick: G, "aria-label": "Close profile modal", className: "ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg hover:bg-[#F5F6F7]", children: e.jsx(et, { className: "h-6 w-6" }) })] }), e.jsx("div", { className: I("min-h-0 flex-1 overflow-y-auto px-4", R === "settings" ? "py-4" : "py-6 md:py-5"), children: lt ? e.jsxs("div", { className: "flex min-h-full flex-col gap-6", children: [ga, ba] }) : R === "offers" && r ? e.jsxs(e.Fragment, { children: [e.jsx(yo, {}, s?.id), (Jt || Cs) && ha()] }) : ha() })] }), oe && e.jsx("span", { role: "status", className: "absolute bottom-4 right-4 rounded-full bg-white px-4 py-2 text-xs text-[#5D6B82] shadow", children: "Signing out..." })] })] }) }), e.jsx(Tr, { open: la, restoreFocusTarget: ra.current, preview: kt, isConfirming: it, isRefreshing: Rn, onOpenChange: (f) => {
    f || Tn(), Et(f);
  }, onConfirm: xa, error: En, refreshError: $n, paymentUrl: Fn, requiresRefresh: Dn, retryAuthorized: Pn, onRefresh: On, onCheckStatus: An ? async () => {
    const f = W.current;
    Je(true);
    try {
      const P = await ks(kt?.confirmation_token);
      if (K.current !== T || W.current !== f) return;
      P.state === "paid" ? await xa() : await Ns();
    } catch (P) {
      if (K.current !== T || W.current !== f) return;
      Pt(P instanceof Error ? P.message : "Could not check payment status"), P instanceof Ss && P.code && Rt(void 0), _a(P) && (Ft(false), Qt(false), At(true));
    } finally {
      K.current === T && W.current === f && Je(false);
    }
  } : void 0 }), e.jsx(Ji, { open: ht && $ && n !== false && (de || kn === T), onCompleted: () => {
    K.current === T && Ct(T);
  }, onOpenChange: (f) => {
    Me(f), f || (Ct(null), te((P) => P + 1));
  }, canPause: jn, pauseEligibility: Sn, isPaused: le, pausedPlanTier: ge }, T), Ke && $ && de && le && e.jsx(Ea, { open: true, resumePrice: Zt(Ke.amount_cents, Ke.currency), onOpenChange: (f) => !f && gt(null), onConfirm: () => ua(Ke.token) }), e.jsx(Ea, { open: ft && $ && n !== false && de && xe, onOpenChange: at, onConfirm: Mn })] });
};
export { lo as I, mo as R, hc as U, vl as a, co as b, po as c, fo as d, xc as g, pc as m };
