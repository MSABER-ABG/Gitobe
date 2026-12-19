import { A as h, j as e, hr as U, hs as z, ht as I, I as P, B as C, hu as J, hv as G, hw as R, V as M, d as V, hx as K, hy as W, a as q, m as H, aI as Q, aK as X, hz as Z } from "./index.B4KJdnIm.js";
import { r as l, U as ee, aH as ae, d as se, N as te, I as ne, L as $, p as re, ak as ie } from "./utils.B3KshGJL.js";
function _(a) {
  const [n, s] = l.useState(null);
  return l.useEffect(() => {
    if (!a) {
      s(null);
      return;
    }
    const r = URL.createObjectURL(a);
    return s(r), () => URL.revokeObjectURL(r);
  }, [a]), n;
}
const le = 2 * 1024 * 1024, oe = ["image/png", "image/jpeg"], ce = [137, 80, 78, 71], de = [255, 216, 255];
async function me(a) {
  const n = new Uint8Array(await a.slice(0, 4).arrayBuffer()), s = (r) => r.every((t, i) => n[i] === t);
  return s(ce) || s(de);
}
const F = ({ existingLogoUrl: a, pendingFile: n, onSelect: s, onRemove: r, disabled: t, compact: i, label: o = "logo", wide: d = false }) => {
  const m = o.charAt(0).toUpperCase() + o.slice(1), v = d ? "w-[72px] h-10" : "w-10 h-10", [p, x] = l.useState(false), [k, g] = l.useState(false), N = l.useRef(null), w = _(n) ?? a;
  l.useEffect(() => {
    g(false);
  }, [w]);
  const u = !!w && !k, b = l.useCallback(async (c) => {
    if (!oe.includes(c.type) || !await me(c)) {
      h.error(`${m} must be a PNG or JPG file.`);
      return;
    }
    if (c.size > le) {
      h.error(`${m} must be 2 MB or smaller.`);
      return;
    }
    s(c);
  }, [s, m]), B = (c) => {
    if (c.preventDefault(), x(false), t) return;
    const j = c.dataTransfer.files?.[0];
    j && b(j);
  }, D = (c) => {
    const j = c.target.files?.[0];
    j && b(j), c.target.value = "";
  }, y = () => {
    t || N.current?.click();
  };
  return e.jsxs("div", { className: `font-Geist flex min-w-0 ${i ? "gap-2" : "gap-3"} items-center rounded-lg bg-[#F5F6F7] p-3`, children: [e.jsxs("div", { onDragOver: (c) => {
    c.preventDefault(), t || x(true);
  }, onDragLeave: () => x(false), onDrop: B, onClick: y, className: `relative flex items-center justify-center cursor-pointer shrink-0 rounded-lg border transition-colors
          ${v}
          ${p ? "border-[#A53E5A] bg-[#F6ECEF]" : "border-[#EBEDF0] hover:border-[#A53E5A] bg-white"}
          ${t ? "opacity-60 cursor-not-allowed" : ""}`, tabIndex: t ? -1 : 0, "aria-disabled": t, onKeyDown: (c) => {
    (c.key === "Enter" || c.key === " ") && (c.preventDefault(), y());
  }, role: "button", "aria-label": `Upload tenant ${o}`, children: [u ? e.jsx("img", { src: w, alt: `${m} preview`, className: "max-w-full max-h-full object-contain rounded-lg", onError: () => g(true) }, w) : e.jsx(ee, { className: "w-4 h-4 text-[#8993A4]" }), e.jsx("input", { ref: N, type: "file", "aria-label": `Choose tenant ${o} file`, accept: "image/png,image/jpeg", onChange: D, className: "hidden", disabled: t })] }), e.jsxs("div", { className: "min-w-0 flex flex-col gap-1 text-sm", children: [e.jsx("button", { type: "button", onClick: y, disabled: t, className: "text-black hover:text-[#A53E5A] font-medium text-left disabled:opacity-50", children: u ? `Replace ${o}` : `Upload ${o}` }), r && u && !n && e.jsxs("button", { type: "button", onClick: r, disabled: t, className: "flex items-center gap-1 text-[#5D6B82] hover:text-[#D92D20] disabled:opacity-50", children: [e.jsx(ae, { className: "w-3.5 h-3.5" }), " Remove"] }), e.jsx("span", { className: "text-xs text-[#98A1B0]", children: i ? "or drop it here" : "PNG or JPG, up to 2 MB." })] })] });
}, ue = ({ onCreated: a }) => {
  const n = document.documentElement.hasAttribute("data-local-development"), [s, r] = l.useState(""), [t, i] = l.useState(null), [o, d] = l.useState(null), [m, v] = l.useState(false), [p, x] = l.useState(null), k = l.useMemo(() => s ? U(s) : null, [s]), g = s.trim().toLowerCase(), [N, A] = l.useState(null), [w, u] = l.useState(null), b = _(t), B = _(o);
  l.useEffect(() => {
    if (A(null), u(null), !g) return;
    let E = true;
    const S = window.setTimeout(async () => {
      try {
        const f = await z(g);
        E && A(f);
      } catch (f) {
        if (!E || f instanceof I && f.status === 404) return;
        u(n ? "Unable to check availability. You can still preview your branding." : "Unable to check availability. You can still try creating your tenant.");
      }
    }, 400);
    return () => {
      E = false, window.clearTimeout(S);
    };
  }, [g, n]);
  const D = N?.name === g ? N : null, y = D?.available === false, c = { invalid: "Use 3\u201363 lowercase letters, numbers or dashes", reserved: "That name is reserved", taken: "That name is taken" }, j = p || (k ? c.invalid : null) || (y ? D.reason ? c[D.reason] : "That name is unavailable" : null) || w, T = g || "acmecorp", Y = async (E) => {
    if (E.preventDefault(), n || y || m) return;
    x(null);
    const S = U(s);
    if (S) {
      x(S);
      return;
    }
    v(true);
    try {
      const f = await J(s.trim().toLowerCase());
      if (t) try {
        await G(f.team_id, t);
      } catch {
        h.error("Tenant created, but logo upload failed. Try again from Settings once provisioning completes.");
      }
      if (o) try {
        await R(f.team_id, o);
      } catch {
        h.error("Tenant created, but banner upload failed. Try again from Settings once provisioning completes.");
      }
      h.success(`Tenant "${f.subdomain}" is provisioning.`), await a();
    } catch (f) {
      const L = f instanceof Error ? f.message : "Failed to claim subdomain";
      x(xe(L));
    } finally {
      v(false);
    }
  };
  return e.jsxs("form", { onSubmit: Y, className: "font-Geist grid min-w-0 grid-cols-1 gap-4 text-black md:grid-cols-2 md:items-start", children: [e.jsx("p", { className: "text-sm font-medium leading-[1.8] md:hidden", children: "Give your organisation its own sign-in page on AnswerThis." }), e.jsxs("div", { className: "min-w-0 rounded-2xl border border-[#DFE2E6] bg-white pt-4 md:col-start-1 md:row-start-1", children: [e.jsxs("div", { className: "space-y-2 px-3 pb-4", children: [n && e.jsx("p", { id: "tenant-preview-only", className: "rounded-lg bg-[#F5F6F7] p-3 text-xs leading-[1.8] text-[#354764]", children: "Preview only in this local environment. You can check a name and preview branding; creating a live sign-in page is unavailable here." }), e.jsx("label", { htmlFor: "tenant-subdomain", className: "text-[13.5px] font-medium", children: "Subdomain" }), e.jsx("p", { className: "text-xs leading-[1.8] text-[#5D6B82]", children: "Lowercase letters, numbers and dashes. 3 to 63 characters." }), e.jsxs("div", { className: "flex min-w-0 items-center overflow-hidden rounded-lg border border-[#DFE2E6] focus-within:border-[#E3C3CC] focus-within:shadow-[0_0_7px_2px_rgba(165,62,90,.2)]", children: [e.jsx(P, { id: "tenant-subdomain", value: s, onChange: (E) => {
    r(E.target.value), x(null);
  }, placeholder: "acmecorp", autoCapitalize: "off", spellCheck: false, "aria-describedby": "tenant-availability", className: "min-w-0 flex-1 rounded-none border-0 px-3 text-sm focus-visible:ring-0" }), e.jsx("span", { className: "shrink-0 pr-3 text-xs text-[#98A1B0]", children: ".answerthis.io" })] }), e.jsx("div", { id: "tenant-availability", "aria-live": "polite", className: "break-words text-xs leading-[1.8]", children: j ? e.jsx("p", { className: "text-[#D92D20]", children: j }) : D?.available ? e.jsxs("p", { className: "flex items-start gap-2 text-[#03884C]", children: [e.jsx(se, { className: "mt-0.5 h-4 w-4 shrink-0" }), e.jsxs("span", { className: "min-w-0 break-words", children: [g, ".answerthis.io is available"] })] }) : null })] }), e.jsxs("div", { className: "space-y-2 border-t border-[#EBEDF0] px-3 py-4", children: [e.jsx("h3", { className: "text-[13.5px] font-medium", children: "Logo" }), e.jsx("p", { className: "text-xs leading-[1.8] text-[#5D6B82]", children: "Optional. PNG or JPG, up to 2 MB. Square works best." }), e.jsx(F, { existingLogoUrl: null, pendingFile: t, onSelect: i, disabled: m, compact: true })] }), e.jsxs("div", { className: "space-y-2 border-t border-[#EBEDF0] px-3 py-4", children: [e.jsx("h3", { className: "text-[13.5px] font-medium", children: "Banner" }), e.jsx("p", { className: "text-xs leading-[1.8] text-[#5D6B82]", children: "Optional. PNG or JPG, up to 2 MB. 1600 \xD7 400 works best." }), e.jsx(F, { existingLogoUrl: null, pendingFile: o, onSelect: d, disabled: m, compact: true, wide: true, label: "banner" })] })] }), e.jsxs("section", { "aria-label": "Sign-in preview", className: "min-w-0 space-y-2.5 md:col-start-2 md:row-span-2", children: [e.jsx("h3", { className: "text-xs font-medium text-[#5D6B82]", children: "Preview" }), e.jsxs("div", { className: "overflow-hidden rounded-xl border border-[#DFE2E6] bg-white", children: [e.jsx("div", { className: "h-[108px] bg-[linear-gradient(162deg,#A53E5A_1.5%,#FFC1C9_98%)]", children: B && e.jsx("img", { src: B, alt: "Sign-in banner preview", className: "h-full w-full object-cover" }) }), e.jsxs("div", { className: "space-y-3 px-3 py-4", children: [b && e.jsx("img", { src: b, alt: "Sign-in logo preview", className: "h-10 max-w-full object-contain" }), e.jsxs("div", { className: "break-words", children: [e.jsxs("h4", { className: "text-[13.5px] font-semibold", children: ["Sign in to", " ", T.charAt(0).toUpperCase() + T.slice(1)] }), e.jsxs("p", { className: "text-xs leading-[1.8] text-[#5D6B82]", children: [T, ".answerthis.io"] })] }), e.jsx(P, { "aria-label": "Preview email", placeholder: "Email address", disabled: true, className: "h-8 border-[#E3C3CC] text-xs" }), e.jsx(C, { type: "button", disabled: true, className: "h-[30px] w-full bg-[#A53E5A] text-xs text-white disabled:opacity-100", children: "Continue" })] })] })] }), e.jsxs("footer", { className: "sticky bottom-0 z-10 flex items-center justify-between gap-3 border-t border-[#DFE2E6] bg-white p-3 pb-[max(12px,env(safe-area-inset-bottom))] md:static md:col-start-1 md:row-start-2 md:-mt-4 md:rounded-b-2xl md:border md:border-t-0", children: [e.jsx("p", { className: "text-xs leading-[1.5] text-[#5D6B82]", children: "You can change the logo and banner later." }), e.jsx(C, { type: "submit", disabled: n || y || m || !s || !!k, "aria-describedby": n ? "tenant-preview-only" : "tenant-availability", className: "h-auto shrink-0 rounded-lg border border-[#C2C7D0] bg-[#A53E5A] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#A53E5A]/90", children: m ? "Creating tenant\u2026" : "Create tenant" })] })] });
}, xe = (a) => a.includes("SUBDOMAIN_TAKEN") ? "That subdomain is already taken. Pick another." : a.includes("SUBDOMAIN_RESERVED") ? "That subdomain is reserved. Pick another." : a.includes("INVALID_SUBDOMAIN") ? "Subdomain format is invalid." : a.includes("PLAN_UPGRADE_REQUIRED") ? "Tenants require a Max or Enterprise plan. Upgrade to continue." : a.includes("ALREADY_HAS_TENANT") ? "You already own a tenant." : a, he = ({ tenant: a, onTenantChanged: n }) => {
  const [s, r] = l.useState(false), [t, i] = l.useState(false), { refreshBranding: o, bumpBannerCacheBust: d, bannerNonce: m } = M(), v = a.banner_url ? m ? `${a.banner_url}?v=${m}` : a.banner_url : null, p = a.role === "owner" || a.role === "admin", x = async () => {
    await Promise.all([n(), o()]);
  }, k = async (u) => {
    r(true);
    try {
      await G(a.team_id, u), h.success("Logo updated."), await x();
    } catch (b) {
      h.error(b instanceof Error ? b.message : "Failed to upload logo");
    } finally {
      r(false);
    }
  }, g = async () => {
    if (window.confirm("Remove the tenant logo?")) {
      r(true);
      try {
        await K(a.team_id), h.success("Logo removed."), await x();
      } catch (u) {
        h.error(u instanceof Error ? u.message : "Failed to remove logo");
      } finally {
        r(false);
      }
    }
  }, N = async (u) => {
    i(true);
    try {
      await R(a.team_id, u), h.success("Banner updated."), d(), await x();
    } catch (b) {
      h.error(b instanceof Error ? b.message : "Failed to upload banner");
    } finally {
      i(false);
    }
  }, A = async () => {
    if (window.confirm("Remove the tenant banner?")) {
      i(true);
      try {
        await W(a.team_id), h.success("Banner removed."), d(), await x();
      } catch (u) {
        h.error(u instanceof Error ? u.message : "Failed to remove banner");
      } finally {
        i(false);
      }
    }
  }, w = pe(a.subdomain);
  return e.jsxs("div", { className: "font-Geist min-w-0 flex flex-col gap-4", children: [e.jsxs("section", { className: "font-Geist break-words bg-white rounded-xl border border-[#DFE2E6] p-4 flex flex-col md:flex-row md:items-start gap-4", children: [e.jsx(F, { existingLogoUrl: a.logo_url, pendingFile: null, onSelect: k, onRemove: g, disabled: !p || s }), e.jsxs("div", { className: "flex-1 min-w-0 flex flex-col gap-2", children: [e.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [e.jsx("h3", { className: "font-Geist text-lg font-semibold text-[#A53E5A] break-all", children: a.subdomain }), e.jsxs(V, { className: "bg-[#DDF8E6] text-[#03884C] hover:bg-[#DDF8E6] border border-[#03884C]/20 gap-1 shrink-0", children: [e.jsx(te, { className: "w-3 h-3" }), " Live"] })] }), e.jsxs("a", { href: w, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1.5 text-sm text-[#A53E5A] hover:text-darkMaroon font-medium w-fit max-w-full", children: [e.jsx("span", { className: "min-w-0 break-all", children: w }), e.jsx(ne, { className: "w-3.5 h-3.5 shrink-0" })] }), a.ready_at && e.jsxs("p", { className: "text-xs text-[#7A8699]", children: ["Live since ", new Date(a.ready_at).toLocaleDateString()] }), e.jsx("div", { className: "flex gap-2 mt-2", children: e.jsx("a", { href: w, target: "_blank", rel: "noreferrer", children: e.jsx(C, { type: "button", className: "bg-[#A53E5A] hover:bg-darkMaroon text-white", children: "Visit your tenant" }) }) })] })] }), e.jsx("section", { className: "font-Geist break-words bg-white rounded-xl border border-[#DFE2E6] p-4", children: e.jsx(F, { existingLogoUrl: v, pendingFile: null, onSelect: N, onRemove: A, disabled: !p || t, label: "banner", wide: true }) })] });
}, pe = (a) => `https://${a}.answerthis.io`, Ne = () => {
  const { user: a, isLoading: n } = q(), { memberships: s, isLoading: r, refreshMemberships: t } = M(), i = H(), { closeModal: o } = Q(), d = l.useRef(null), m = s?.some((p) => p.tenant_status === "PROVISIONING") ?? false;
  if (l.useEffect(() => {
    if (!m) {
      d.current && (window.clearInterval(d.current), d.current = null);
      return;
    }
    return d.current = window.setInterval(() => {
      t();
    }, 3e4), () => {
      d.current && (window.clearInterval(d.current), d.current = null);
    };
  }, [m, t]), n || r && s === null) return e.jsxs("div", { className: "flex items-center gap-2 text-[#7A8699] py-10", children: [e.jsx($, { className: "w-4 h-4 animate-spin" }), " Loading workspace\u2026"] });
  const v = s ?? [];
  return v.length === 0 ? X(a?.level) ? e.jsx(ue, { onCreated: t }) : e.jsx(be, { onUpgrade: () => {
    i("/pricing"), o();
  } }) : e.jsx("div", { className: "font-Geist min-w-0 flex flex-col gap-4", children: v.map((p) => e.jsx(ge, { tenant: p, onChanged: t }, p.team_id)) });
}, ge = ({ tenant: a, onChanged: n }) => a.tenant_status === "PROVISIONING" ? e.jsx(fe, { subdomain: a.subdomain, teamId: a.team_id, onCanceled: n }) : a.tenant_status === "FAILED" ? e.jsx(we, { reason: a.failure_reason, subdomain: a.subdomain, teamId: a.team_id, onCanceled: n }) : e.jsx(he, { tenant: a, onTenantChanged: n }), be = ({ onUpgrade: a }) => e.jsxs("div", { className: "font-Geist break-words bg-white rounded-xl border border-[#DFE2E6] p-4 flex flex-col gap-4", children: [e.jsxs("div", { className: "flex items-center gap-2 text-[#A53E5A]", children: [e.jsx(re, { className: "w-5 h-5" }), e.jsx("span", { className: "text-sm font-semibold uppercase tracking-wide", children: "Max or Enterprise" })] }), e.jsx("h3", { className: "font-Geist text-lg font-semibold text-black", children: "Create your organisation's tenant" }), e.jsxs("p", { className: "text-[#5D6B82]", children: ["Tenants are available on Max and Enterprise plans. Claim your organisation's own subdomain on", " ", e.jsx("span", { className: "font-medium", children: "answerthis.io" }), ", invite your team, and brand the login page with your logo."] }), e.jsxs("ul", { className: "list-disc list-inside text-sm text-[#5D6B82] space-y-1", children: [e.jsxs("li", { children: ["Custom subdomain like", " ", e.jsx("span", { className: "font-mono text-[#15294B]", children: "acmecorp.answerthis.io" })] }), e.jsx("li", { children: "Branded login page with your logo" }), e.jsx("li", { children: "Invite teammates by email" })] }), e.jsx("div", { className: "flex justify-start mt-2", children: e.jsx(C, { type: "button", onClick: a, className: "bg-[#A53E5A] hover:bg-darkMaroon text-white px-6 py-2.5 rounded-lg font-medium", children: "Upgrade" }) })] }), O = (a, n) => {
  const [s, r] = l.useState(false), [t, i] = l.useState(null);
  return { cancel: async () => {
    if (!s) {
      r(true), i(null);
      try {
        await Z(a), await n();
      } catch (d) {
        const m = d instanceof I && d.message ? d.message : "Failed to cancel tenant";
        i(m), r(false);
      }
    }
  }, isCanceling: s, cancelError: t };
}, fe = ({ subdomain: a, teamId: n, onCanceled: s }) => {
  const { cancel: r, isCanceling: t, cancelError: i } = O(n, s);
  return e.jsxs("div", { className: "font-Geist break-words bg-white rounded-xl border border-[#DFE2E6] p-4 min-w-0 flex flex-col gap-4", children: [e.jsxs("div", { className: "flex items-center gap-2 text-[#A53E5A]", children: [e.jsx($, { className: "w-5 h-5 animate-spin" }), e.jsx("span", { className: "text-sm font-semibold uppercase tracking-wide", children: "Provisioning" })] }), e.jsxs("h3", { className: "font-Geist text-lg font-semibold text-black", children: ["Setting up ", a, ".answerthis.io"] }), e.jsx("p", { className: "text-[#5D6B82]", children: "We'll email you once your workspace is live." }), i && e.jsx("p", { className: "text-sm text-[#D92D20]", children: i }), e.jsx("div", { className: "flex justify-start mt-2", children: e.jsx(C, { type: "button", variant: "outline", onClick: r, disabled: t, className: "border-[#DFE2E6] text-[#505F79] hover:bg-gray-50", children: t ? "Canceling\u2026" : "Cancel" }) })] });
}, we = ({ reason: a, subdomain: n, teamId: s, onCanceled: r }) => {
  const { cancel: t, isCanceling: i, cancelError: o } = O(s, r);
  return e.jsxs("div", { className: "font-Geist break-words bg-white rounded-xl border border-[#D92D20]/20 bg-[#FEE4E2]/50 p-4 flex flex-col gap-3", children: [e.jsxs("div", { className: "flex items-center gap-2 text-[#D92D20]", children: [e.jsx(ie, { className: "w-5 h-5" }), e.jsx("span", { className: "text-sm font-semibold uppercase tracking-wide", children: "Provisioning failed" })] }), e.jsxs("h3", { className: "font-Geist text-lg font-semibold text-black", children: ["We couldn't set up ", n, ".answerthis.io"] }), a && e.jsx("pre", { className: "text-sm text-[#505F79] bg-white rounded-lg border border-[#DFE2E6] px-3 py-2 whitespace-pre-wrap break-words", children: a }), e.jsx("p", { className: "text-[#5D6B82]", children: "Contact support and we'll get this sorted out, or cancel to release the subdomain." }), o && e.jsx("p", { className: "text-sm text-[#D92D20]", children: o }), e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [e.jsx("a", { href: "mailto:support@answerthis.io", className: "text-[#A53E5A] hover:text-darkMaroon font-medium text-sm", children: "Email support@answerthis.io" }), e.jsx(C, { type: "button", variant: "outline", onClick: t, disabled: i, className: "border-[#DFE2E6] text-[#505F79] hover:bg-gray-50", children: i ? "Canceling\u2026" : "Cancel & rollback" })] })] });
};
export { Ne as T };
