import { bc as Se, u as K, av as Ce, ar as Te, b as Ee, fP as De, aH as je, c$ as Ie, A as d, ao as _e, m as ie, ak as F, g_ as ke, g$ as Fe, h0 as se, j as o, D as ae, e as ne, g as oe, g6 as Me, f_ as Pe, a as Re, h1 as Ne, ca as Oe } from "./index.B4KJdnIm.js";
import { r as i, a1 as $e, az as He, I as qe, aH as z, b0 as Ae, bt as Le, R as B } from "./utils.B3KshGJL.js";
import { D as ze, a as Be, b as We, c as S, d as k } from "./dropdown-menu.CmGA4bIr.js";
import { D as Ue } from "./DeleteConfirm.0Ae5wQT-.js";
import { d as Ve } from "./chatHistoryApi.Bw5eBQ4K.js";
import { u as Qe, f as Ke } from "./useProjectTree.BauNg0-I.js";
import { r as Ge } from "./renameDocument.DYA4USLL.js";
import { a as Je } from "./onboardingSession.BvFeQ556.js";
import { e as re } from "./errorMessage.D3IjZyhn.js";
import { u as Ze } from "./useIsMobile.DBACiKZV.js";
import { g as Xe } from "./SearchableProjectList.JuYwrw7e.js";
function jt(e) {
  return e ? `/documents?${new URLSearchParams({ projectId: e }).toString()}` : "/documents";
}
const le = () => ({ projectsOpen: true, recentsOpen: true, collapsedFolders: [], expandedChildren: [], showAllRoots: false, showAllSharedRoots: false }), de = (e) => `answerthis-sidebar:${e}`;
function Ye(e) {
  const t = le();
  if (!e) return t;
  try {
    const s = JSON.parse(localStorage.getItem(de(e)) ?? "{}");
    for (const n of ["projectsOpen", "recentsOpen", "showAllRoots", "showAllSharedRoots"]) typeof s[n] == "boolean" && (t[n] = s[n]);
    typeof s.showAllSharedRoots != "boolean" && (t.showAllSharedRoots = t.showAllRoots);
    for (const n of ["collapsedFolders", "expandedChildren"]) Array.isArray(s[n]) && s[n].every((r) => typeof r == "string") && (t[n] = s[n]);
  } catch {
  }
  return t;
}
const et = Se((e) => ({ userId: null, preferences: le(), selectUser: (t) => e((s) => s.userId === t ? s : { userId: t, preferences: Ye(t) }), update: (t) => e((s) => {
  const n = { ...s.preferences, ...typeof t == "function" ? t(s.preferences) : t };
  if (s.userId) try {
    localStorage.setItem(de(s.userId), JSON.stringify(n));
  } catch {
  }
  return { preferences: n };
}) })), It = 10, _t = 3, kt = 20, tt = 2 * 60 * 1e3, Ft = 2, Mt = 16, Pt = 30, Rt = 28, ce = { canvas: "canvas", doc: "document", "answer/chat": "chat", answer: "query", "answer/summary": "query", "answerthis/answer": "query" };
function ue(e) {
  const t = e.endsWith("/") ? e.slice(0, -1) : e, s = t.lastIndexOf("/"), n = t.slice(0, s), r = t.slice(s + 1), c = Object.keys(ce).find((u) => n.endsWith(`/${u}`));
  return c && r ? { type: ce[c], id: r } : null;
}
function I(e, t) {
  const s = ue(t);
  return !s || s.type !== e.itemType ? false : e.itemType === "canvas" ? s.id === String(e.canvas_id) : e.itemType === "document" ? s.id === String(e.document_id) : e.itemType === "chat" ? s.id === String(e.chatIndex) : s.id === e.query_hash;
}
function Nt() {
  const { pathname: e } = K(), { unifiedItems: t } = Ce(), { activeWorkspace: s } = Te(), n = et((p) => p.userId), r = t?.find((p) => I(p, e)), c = ue(e), u = s?.id, l = Ee({ queryKey: De.activeItem(n, u, e), enabled: !!n && !!u && !!c && !r, staleTime: tt, retry: false, queryFn: async ({ signal: p }) => !n || !c || !u ? null : (await je({ workspace_id: u, type: c.type, item_id: c.id }, p)).items.find((f) => I(f, e)) ?? null });
  return { item: r ?? l.data ?? null, error: r ? null : l.error };
}
const Ot = "min-w-0 truncate transition-opacity duration-150 group-data-[collapsed]/rail:opacity-0", $t = (e) => {
  Ie(e).then((t) => {
    t || d.error(_e.supportUnavailable);
  });
};
function st(e) {
  return e.itemType === "query" ? e.query_text : e.itemType === "canvas" ? e.canvas_name : e.itemType === "document" ? e.document_title : e.lastUserMessage;
}
const at = i.createContext(null), W = "flex w-full items-center gap-2 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 max-md:min-h-11 [@media(pointer:coarse)]:!min-h-11", U = "flex w-full items-center gap-2 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50 max-md:min-h-11 [@media(pointer:coarse)]:!min-h-11", V = (e) => e.itemType === "chat" || e.itemType === "document", nt = (e) => e.itemType === "chat" ? Ve(e.chatIndex) : Me(e.document_id), M = (e) => e.itemType === "chat" ? "Chat" : "Document", ot = async (e) => {
  try {
    return await nt(e), true;
  } catch (t) {
    const s = M(e).toLowerCase();
    return console.error(`Failed to delete ${s}:`, t), d.error(`Failed to delete ${s}`), false;
  }
}, j = (e) => e.itemType === "canvas" || e.itemType === "document", Q = (e) => e.itemType === "document" ? "Document" : "Canvas", rt = (e) => {
  const t = window.matchMedia("(pointer: coarse)");
  return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}, ct = () => window.matchMedia("(pointer: coarse)").matches;
function it({ item: e, selectedProjectId: t, onSelect: s, isMoving: n, onCancel: r, onMove: c }) {
  const { data: u = [] } = Qe(), l = Ke(u).filter((m) => j(e) && m.id !== String(e.project_id)), p = l.some((m) => m.id === t);
  return o.jsxs(o.Fragment, { children: [o.jsxs("select", { "aria-label": "Destination project", value: t, onChange: (m) => s(m.target.value), className: "mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brandMaroon focus:outline-none focus:ring-1 focus:ring-brandMaroon", children: [o.jsx("option", { value: "", children: "Select a project" }), l.map((m) => o.jsxs("option", { value: m.id, children: ["\u2014 ".repeat(m.depth), m.project_name] }, m.id))] }), o.jsxs("div", { className: "flex justify-end gap-2", children: [o.jsx("button", { onClick: r, className: "rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100", disabled: n, children: "Cancel" }), o.jsx("button", { onClick: c, disabled: n || !p, className: "rounded-lg bg-brandMaroon px-4 py-2 text-sm font-medium text-white hover:bg-brandMaroon/90 disabled:opacity-50", children: n ? "Moving..." : "Move" })] })] });
}
const Ht = ({ item: e, onDelete: t = se, size: s = "sm", onActionComplete: n, compact: r = false }) => {
  const c = i.useRef(null), u = Ze(), l = ie(), { pathname: p } = K(), m = i.useSyncExternalStore(rt, ct), f = !u && !m, G = st(e), [P, h] = i.useState(false), [R, C] = i.useState(false), [g, J] = i.useState(""), [v, N] = i.useState(false), [O, T] = i.useState(false), [E, Z] = i.useState(""), [$, H] = i.useState(false), [b, _] = i.useState(false), [q, D] = i.useState(false), A = i.useContext(at), L = i.useId(), X = P || R || O || q;
  i.useEffect(() => (A?.(L, X), () => A?.(L, false)), [L, X, A]);
  const x = s === "sm" ? 12 : 14, fe = s === "sm" ? 14 : 16, he = i.useCallback(() => {
    let a = "";
    e.itemType === "query" ? a = `/answer/${e.query_hash}` : e.itemType === "canvas" ? a = `/canvas/${e.canvas_id}` : e.itemType === "chat" ? a = `/answer/chat/${e.chatIndex}` : e.itemType === "document" && (a = `/doc/${e.document_id}`), a && window.open(a, "_blank", "noopener"), h(false);
  }, [e]), ye = i.useCallback(() => {
    j(e) && (J(e.itemType === "canvas" ? e.canvas_name : e.document_title), C(true), h(false));
  }, [e]), Y = i.useCallback(async () => {
    if (!(!j(e) || v)) {
      if (!g.trim()) {
        d.error(`${Q(e)} name is required`);
        return;
      }
      if (N(true), e.itemType === "document") {
        try {
          await Ge(e.document_id, g.trim()), n?.(), d.success("Document renamed successfully"), C(false);
        } catch (a) {
          console.error("Failed to rename document:", a), d.error(re(a, "Failed to rename document"));
        } finally {
          N(false);
        }
        return;
      }
      try {
        const a = await F.renameCanvas(e.canvas_id, g.trim());
        a.success || a.status ? (n?.(), d.success("Canvas renamed successfully"), C(false)) : d.error(a.error || a.message || "Failed to rename canvas");
      } catch (a) {
        console.error("Failed to rename canvas:", a), d.error(Je.isAxiosError(a) && a.response?.data?.error || "Failed to rename canvas");
      } finally {
        N(false);
      }
    }
  }, [e, g, v, n]), ge = i.useCallback(() => {
    j(e) && (Z(""), T(true), h(false));
  }, [e]), ve = i.useCallback(async () => {
    if (!(!j(e) || !E || $)) {
      if (H(true), e.itemType === "document") {
        try {
          const a = await ke(e.document_id, parseInt(E, 10));
          a.status ? (n?.(), d.success("Document moved successfully"), T(false)) : d.error(a.message || "Failed to move document");
        } catch (a) {
          console.error("Failed to move document to project:", a), d.error(re(a, "Failed to move document"));
        } finally {
          H(false);
        }
        return;
      }
      try {
        const a = await F.moveCanvasToProject(e.canvas_id, parseInt(E, 10));
        a.success || a.status ? (n?.(), d.success("Canvas moved successfully"), T(false)) : d.error(a.error || a.message || "Failed to move canvas");
      } catch (a) {
        console.error("Failed to move canvas to project:", a), d.error("Failed to move canvas");
      } finally {
        H(false);
      }
    }
  }, [e, E, $, n]), be = i.useCallback(async () => {
    if (e.itemType === "canvas") {
      h(false), D(true);
      try {
        if (!await Fe({ ...e.research_updates ? { title: "Delete this canvas and its saved versions?", description: "Any scheduled checks for this canvas will stop." } : { title: "Delete this canvas?", description: "This action cannot be undone." }, confirmLabel: "Delete canvas", destructive: true }, { returnFocusElement: c.current })) return;
        _(true);
        const w = await F.deleteCanvas(e.canvas_id);
        w.success || w.status ? (n?.(), d.success("Canvas deleted successfully"), I(e, p) && l("/ask-answerthis")) : d.error(w.error || w.message || "Failed to delete canvas");
      } catch (a) {
        console.error("Failed to delete canvas:", a), d.error("Failed to delete canvas");
      } finally {
        _(false), D(false);
      }
    }
  }, [e, n, p, l]), xe = i.useCallback(async () => {
    if (e.itemType === "query") {
      h(false);
      try {
        await t(e.query_hash), t === se && d.success("Query deleted successfully"), I(e, p) && l("/ask-answerthis");
      } catch (a) {
        console.error("Failed to delete query:", a), d.error("Failed to delete query");
      }
    }
  }, [e, t, p, l]), ee = i.useCallback(async (a) => {
    if (!await ot(a)) return;
    const w = M(a);
    d.success(`${w} deleted successfully`), n?.(), I(a, p) && l("/ask-answerthis");
  }, [n, p, l]), we = i.useCallback(async () => {
    if (V(e)) {
      _(true);
      try {
        await ee(e);
      } finally {
        _(false), D(false);
      }
    }
  }, [e, ee]), te = o.jsxs(o.Fragment, { children: [f && o.jsx(k, {}), o.jsxs(S, { onSelect: (a) => {
    a.stopPropagation(), ye();
  }, className: W, children: [o.jsx(Ae, { size: x }), "Rename"] }), o.jsxs(S, { onSelect: (a) => {
    a.stopPropagation(), ge();
  }, className: W, children: [o.jsx(Le, { size: x }), "Change project"] })] });
  return o.jsxs(o.Fragment, { children: [o.jsxs(ze, { open: P, onOpenChange: h, children: [o.jsx(Be, { asChild: true, children: o.jsx("button", { ref: c, type: "button", "aria-label": `More actions for ${G}`, "aria-expanded": P, onClick: (a) => {
    a.stopPropagation();
  }, className: r ? "sidebar-row-action hit-target flex h-6 w-6 items-center justify-center rounded-sm text-[var(--sidebar-text-icon)] opacity-0 transition-opacity hover:bg-[var(--bg-sidebar-active)] group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100" : "hit-target flex min-h-6 min-w-6 items-center justify-center rounded-md p-1 opacity-0 transition-opacity hover:bg-gray-300 group-hover:opacity-100 focus-visible:opacity-100 max-md:h-11 max-md:w-11 max-md:p-0 max-md:opacity-100 [@media(pointer:coarse)]:!h-11 [@media(pointer:coarse)]:!w-11 [@media(pointer:coarse)]:!p-0 [@media(pointer:coarse)]:!opacity-100", children: r ? o.jsx($e, { size: 12, "aria-hidden": true }) : o.jsx(He, { size: fe, className: "text-gray-500" }) }) }), o.jsxs(We, { "data-sidebar-overlay": true, onCloseAutoFocus: r ? (a) => {
    a.preventDefault(), !R && !O && !q && c.current?.focus();
  } : void 0, align: "end", collisionPadding: r || !f ? 8 : void 0, className: "sidebar-item-menu z-[1200] min-w-[160px] rounded-lg border-gray-200 py-1 shadow-tremor-dropdown", onClick: (a) => a.stopPropagation(), children: [f && o.jsxs(S, { onSelect: (a) => {
    a.stopPropagation(), he();
  }, className: W, children: [o.jsx(qe, { size: x }), "Open in new tab"] }), e.itemType === "query" && o.jsxs(o.Fragment, { children: [f && o.jsx(k, {}), o.jsxs(S, { onSelect: (a) => {
    a.stopPropagation(), xe();
  }, className: U, children: [o.jsx(z, { size: x }), "Delete"] })] }), e.itemType === "document" && te, V(e) && o.jsxs(o.Fragment, { children: [f && o.jsx(k, {}), o.jsxs(S, { onSelect: (a) => {
    a.stopPropagation(), h(false), D(true);
  }, disabled: b, className: U, children: [o.jsx(z, { size: x }), b ? "Deleting..." : "Delete"] })] }), e.itemType === "canvas" && o.jsxs(o.Fragment, { children: [te, f && o.jsx(k, {}), o.jsxs(S, { onSelect: (a) => {
    a.stopPropagation(), be();
  }, disabled: b, className: U, children: [o.jsx(z, { size: x }), b ? "Deleting..." : "Delete"] })] })] })] }), o.jsx(ae, { open: R, onOpenChange: C, children: o.jsxs(ne, { "data-sidebar-overlay": true, "aria-describedby": void 0, onCloseAutoFocus: r ? (a) => {
    a.preventDefault(), c.current?.focus();
  } : void 0, className: "max-w-md rounded-lg", children: [o.jsxs(oe, { className: "mb-4 text-lg font-semibold text-gray-900", children: ["Rename ", Q(e)] }), o.jsx("input", { type: "text", "aria-label": `${Q(e)} name`, value: g, onChange: (a) => J(a.target.value), className: "mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm max-md:text-base focus:border-brandMaroon focus:outline-none focus:ring-1 focus:ring-brandMaroon", placeholder: "Enter new name", autoFocus: true, onKeyDown: (a) => {
    a.key === "Enter" && !a.nativeEvent.isComposing && !v && (a.preventDefault(), Y());
  } }), o.jsxs("div", { className: "flex justify-end gap-2", children: [o.jsx("button", { onClick: () => C(false), className: "rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100", disabled: v, children: "Cancel" }), o.jsx("button", { onClick: Y, disabled: v || !g.trim(), className: "rounded-lg bg-brandMaroon px-4 py-2 text-sm font-medium text-white hover:bg-brandMaroon/90 disabled:opacity-50", children: v ? "Saving..." : "Save" })] })] }) }), V(e) && o.jsx(Ue, { open: q, title: `Delete ${M(e).toLowerCase()}?`, description: `\u201C${G || `Untitled ${M(e).toLowerCase()}`}\u201D will be permanently deleted. This cannot be undone.`, busy: b, onCancel: () => !b && D(false), onConfirm: () => void we(), dialogProps: { "data-sidebar-overlay": true, onCloseAutoFocus: (a) => {
    a.preventDefault(), c.current?.focus();
  } } }), o.jsx(ae, { open: O, onOpenChange: T, children: o.jsxs(ne, { "data-sidebar-overlay": true, "aria-describedby": void 0, onCloseAutoFocus: r ? (a) => {
    a.preventDefault(), c.current?.focus();
  } : void 0, className: "max-w-md rounded-lg", children: [o.jsx(oe, { className: "mb-4 text-lg font-semibold text-gray-900", children: "Move to Project" }), o.jsx(it, { item: e, selectedProjectId: E, onSelect: Z, isMoving: $, onCancel: () => T(false), onMove: ve })] }) })] });
};
var y = ((e) => (e.Navigated = "navigated", e.Current = "current", e.Stale = "stale", e.Failed = "failed", e))(y || {});
const lt = { fetchDocument: Xe, resolveCanvas: F.getOrCreateCanvas };
function pe(e) {
  return e.itemType === "canvas" ? `/canvas/${e.canvas_id}` : e.itemType === "chat" ? `/answer/chat/${e.chatIndex}` : e.itemType === "document" ? `/doc/${e.document_id}` : null;
}
function me(e, t) {
  return { path: e, title: t, kind: "canvas" };
}
async function dt(e, t) {
  const s = await t(e.query_hash);
  if (!s.success || !s.canvas_id) throw new Error(s.error || "Failed to resolve research canvas");
  const n = `/canvas/${s.canvas_id}`;
  return { path: s.focus_query ? `${n}?focusQuery=${encodeURIComponent(s.focus_query)}` : n, tab: me(n, s.canvas_name ?? e.query_text) };
}
async function ut(e, t) {
  const s = Pe(e.document_id), n = await t(s);
  if (n.id !== s) throw new Error("Loaded document did not match the selected item");
  const r = `/doc/${n.id}`;
  return { path: r, tab: { path: r, title: n.title, kind: "doc" }, state: { documentData: n } };
}
async function pt(e, t = lt) {
  if (e.itemType === "query") return dt(e, t.resolveCanvas);
  if (e.itemType === "document") return ut(e, t.fetchDocument);
  const s = pe(e), n = e.itemType === "canvas" ? me(s, e.canvas_name) : void 0;
  return { path: s, tab: n };
}
function mt(e, t) {
  t.state ? e(t.path, { state: t.state }) : e(t.path);
}
function qt() {
  const e = ie(), { pathname: t } = K(), { user: s } = Re(), n = Ne((c) => c.registerTab), r = i.useRef(0);
  return i.useEffect(() => (r.current += 1, () => {
    r.current += 1;
  }), [t]), i.useCallback(async (c) => {
    const u = ++r.current;
    if (pe(c) === t) return y.Current;
    try {
      const l = await pt(c);
      return u !== r.current ? y.Stale : l.path === t ? y.Current : (l.tab && s && n(l.tab, Oe(s)), mt(e, l), y.Navigated);
    } catch (l) {
      return u !== r.current ? y.Stale : (console.error("Failed to open recent item:", l), d.error("Failed to open item"), y.Failed);
    }
  }, [e, t, n, s]);
}
const ft = () => (() => {
  const t = document.getElementById("tabsSection"), s = document.getElementById("tabsSectionDesktop"), n = document.getElementById("headerSection"), r = document.getElementById("headerSectionDesktop"), c = window.innerWidth <= 768, u = c ? t : s, l = c ? n : r, p = u ? u.offsetHeight : 0, m = l ? l.offsetHeight : 0;
  return `calc(100vh - ${p + m}px)`;
})(), ht = () => {
  const e = () => {
    const t = document.getElementById("tabsSection"), s = document.getElementById("tabsSectionDesktop"), n = document.getElementById("headerSection"), r = document.getElementById("headerSectionDesktop"), c = window.innerWidth <= 768, u = c ? t : s, l = c ? n : r, p = u ? u.offsetHeight : 0, m = l ? l.offsetHeight : 0, f = p + m;
    document.documentElement.style.setProperty("--header-height", `${m}px`), document.documentElement.style.setProperty("--tabs-height", `${p}px`), document.documentElement.style.setProperty("--header-tabs-height", `${f}px`), document.documentElement.style.setProperty("--vh-without-header", `calc((100vh - ${m}px) / 100)`), document.documentElement.style.setProperty("--vh-without-header-tabs", `calc((100vh - ${f}px) / 100)`), document.documentElement.style.setProperty("--full-height", "100vh"), document.documentElement.style.setProperty("--full-content-height", "100vh");
  };
  return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
}, At = () => {
  const [e, t] = B.useState("100vh"), s = B.useCallback(() => {
    t(ft());
  }, []);
  return B.useEffect(() => {
    s();
    const n = ht();
    return window.addEventListener("resize", s), () => {
      window.removeEventListener("resize", s), n();
    };
  }, [s]), [e, s];
};
function Lt(e, t) {
  if (e.requiredFeature && !t.canLaunch(e.requiredFeature)) {
    t.upgrade(`home_${e.id}`);
    return;
  }
  t.openDialog(null);
  const s = e.launch;
  switch (s.kind) {
    case "mode":
      t.selectMode(s.actionId), t.focusComposer();
      break;
    case "skill":
      t.selectSkill(s.skill), t.focusComposer();
      break;
    case "route":
      t.navigate(s.path(t.pathname, t.projectId));
      break;
    case "dialog":
      t.openDialog(s);
      break;
  }
}
function zt() {
  const e = document.querySelector('[data-capability-composer] [role="textbox"], [data-capability-composer] textarea, [data-capability-composer] [data-composer-focus]');
  if (!e) return;
  if (e.focus({ preventScroll: true }), e instanceof HTMLTextAreaElement || e instanceof HTMLInputElement) e.setSelectionRange(e.value.length, e.value.length);
  else if (e.isContentEditable) {
    const n = document.createRange();
    n.selectNodeContents(e), n.collapse(false);
    const r = window.getSelection();
    r?.removeAllRanges(), r?.addRange(n);
  }
  const t = e.getBoundingClientRect(), s = document.querySelector(".top-bar")?.getBoundingClientRect().bottom ?? (Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top-bar-height")) || 0);
  (t.top < s || t.bottom > window.innerHeight) && e.scrollIntoView({ behavior: "smooth", block: "center" });
}
export { Ft as M, _t as P, Ot as R, Ht as S, Mt as T, y as U, Pt as a, Rt as b, kt as c, It as d, qt as e, tt as f, Nt as g, $t as h, st as i, at as j, ht as k, zt as l, At as m, Lt as n, I as s, et as u, jt as w };
