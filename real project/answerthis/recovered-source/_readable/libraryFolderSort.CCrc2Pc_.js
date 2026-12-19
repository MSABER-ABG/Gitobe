import { j as e, a as Ce, dr as Ee, y as Y, as as Fe, at as _e, au as Te, ao as ce, aA as Ie, ar as Pe, c as Be, hV as Le, hW as Me, A as W, D as Oe, e as Re, g as Ge } from "./index.B4KJdnIm.js";
import { a1 as ze, r as x, S as Ae, aH as $e, b8 as He } from "./utils.B3KshGJL.js";
import { M } from "./maskIcon.wBCLiiiI.js";
import { C as Q } from "./composerIcons.BHDq9tLM.js";
import { S as We } from "./sidebarIcons.C3jZP0_U.js";
import { s as Ue, i as Ke, c as qe } from "./useProjectTree.BauNg0-I.js";
import { a as Ye } from "./onboardingSession.BvFeQ556.js";
import { C as Ve, p as Qe } from "./CreateProjectPopup.pDt9cf7k.js";
import { S as Xe } from "./ShareResourceModal.iQGvo8fy.js";
import { r as Je } from "./vendor.GQQ2lcjK.js";
import { P as Ze } from "./ProFeatureButton.CaGK7Llh.js";
const A = { chevronRight: { src: "/img/panel-icons/arrow-right-01.svg", inset: "0%", bleed: "0%" }, chevronDown: { src: "/img/panel-icons/arrow-down-01.svg", inset: "0%", bleed: "0%" }, add: { src: "/img/composer-icons/add-01.svg", inset: "13.54%", bleed: "-6%" }, kebab: { src: "/img/panel-icons/more-horizontal.svg", inset: "0%", bleed: "0%" } }, ne = [8, 28, 36, 40], se = 16, et = 5;
function de(t, n) {
  return n === "sheet" ? 12 + t * se : n === "library" ? 8 + t * se : ne[Math.min(t, ne.length - 1)];
}
function tt({ parent: t, depth: n, variant: s, onInlineCreate: r, onCancelInlineCreate: i }) {
  const [u, p] = x.useState(""), l = x.useRef(null);
  x.useEffect(() => l.current?.focus(), []);
  const f = () => {
    const c = u.trim();
    c ? r(c, t.id) : i();
  };
  return e.jsx("div", { className: "py-1 pr-2", style: { paddingLeft: de(n + 1, s) }, children: e.jsx("input", { ref: l, value: u, onChange: (c) => p(c.target.value), onBlur: i, onKeyDown: (c) => {
    c.nativeEvent.isComposing || (c.key === "Enter" && (c.preventDefault(), f()), c.key === "Escape" && (c.stopPropagation(), i()));
  }, "aria-label": "Folder name", autoCapitalize: "off", enterKeyHint: "done", placeholder: "Folder name", className: `w-full px-2 bg-white border border-[#C2C7D0] rounded-[4px] font-Geist tracking-[-0.12px] text-[#091E42] placeholder:text-[#5D6B82] outline-none ${s === "sheet" ? "h-10 text-base" : "h-[26px] text-[12px]"}` }) });
}
function re({ expanded: t, onToggle: n, className: s }) {
  return e.jsx("button", { type: "button", onClick: (r) => {
    r.stopPropagation(), n();
  }, className: s, "aria-label": t ? "Collapse folder" : "Expand folder", "aria-expanded": t, children: e.jsx(M, { ...t ? A.chevronDown : A.chevronRight, size: 14 }) });
}
const xe = (t) => {
  const { node: n, depth: s, expandedIds: r, selectedProjectId: i, dragOverId: u } = t, p = t.variant ?? "drawer", l = p === "library", f = r.has(n.id), c = String(i) === String(n.id), m = u === n.id, y = s === 0, E = n.children.length > 0, k = s + 1 < et, v = n.permission_level !== "view", C = !!t.onOpenMenu && (t.canOpenMenu?.(n) ?? true), F = () => t.onToggleExpand(n.id), j = m ? "border-transparent bg-[#E9F5FE] ring-1 ring-[#2196F3]" : c ? l ? "border-[#EBEDF0] bg-[#F5F6F7]" : "bg-[#EBEDF0]" : l ? "border-transparent hover:bg-[#F5F6F7]" : "hover:bg-[#F5F6F7]", w = l ? `group flex items-center gap-3 rounded-[4px] border py-1 pr-2 cursor-pointer transition-colors ${j}` : `group flex items-center gap-1 pr-2 rounded-[4px] cursor-pointer transition-colors ${j} ${y ? "py-2" : "py-1"}`, T = l ? `min-w-0 flex-1 truncate font-Geist text-[13px] font-medium leading-[1.5] ${c ? "text-[#091E42]" : "text-[#243757]"}` : `truncate font-Geist text-[14px] font-medium ${y ? "text-[#091E42]" : "text-[#5D6B82]"}`, _ = e.jsx("span", { className: T, children: n.project_name }), b = t.renderName ? t.renderName(n, _) : _, I = "flex items-center rounded text-[#5D6B82] hover:bg-[#EBEDF0] hover:text-[#091E42]";
  return e.jsxs("div", { className: `flex flex-col ${l ? "gap-2" : ""}`, children: [e.jsx("div", { className: w, style: { paddingLeft: de(s, p) }, draggable: v && !!t.onRowDrop, onDragStart: (a) => {
    const d = JSON.stringify({ type: "folder", id: n.id });
    a.dataTransfer.setData("application/json", d), a.dataTransfer.setData("text/plain", d);
  }, onDragOver: v && t.onRowDragOver ? (a) => t.onRowDragOver?.(n.id, a) : void 0, onDragLeave: v ? t.onRowDragLeave : void 0, onDrop: v && t.onRowDrop ? (a) => t.onRowDrop?.(n, a) : void 0, onClick: () => t.onSelect(n), role: "button", "aria-label": n.project_name, tabIndex: 0, "aria-current": c ? "page" : void 0, onKeyDown: (a) => {
    a.target === a.currentTarget && (a.key === "Enter" || a.key === " ") && (a.preventDefault(), t.onSelect(n));
  }, children: l ? e.jsxs(e.Fragment, { children: [e.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [e.jsx(Q, { name: "folder", size: 16, className: "text-[#243757]" }), b, n.is_shared && e.jsx("span", { className: "rounded-sm bg-[var(--bg-sidebar-active)] px-1 font-Geist text-[10px] text-[#5D6B82]", children: "Shared" }), n.is_shared && !v && e.jsx("span", { className: "rounded-sm bg-[var(--bg-sidebar-active)] px-1 font-Geist text-[10px] text-[#5D6B82]", children: "View only" }), E && e.jsx(re, { expanded: f, onToggle: F, className: "flex shrink-0 items-center rounded text-[#7A8699] hover:text-[#091E42]" })] }), e.jsxs("span", { className: `${c ? "flex" : "hidden group-hover:flex group-focus-within:flex [@media(hover:none)_and_(pointer:coarse)]:flex"} shrink-0 items-center gap-1`, children: [k && v && t.onStartSubfolder && e.jsx("button", { type: "button", onClick: (a) => {
    a.stopPropagation(), t.onStartSubfolder?.(n);
  }, className: `${I} invisible group-hover:visible group-focus-within:visible [@media(hover:none)_and_(pointer:coarse)]:visible`, title: "New subfolder", "aria-label": "New subfolder", children: e.jsx(M, { ...A.add, size: 14 }) }), C && e.jsx("button", { type: "button", onClick: (a) => {
    a.stopPropagation(), t.onOpenMenu?.(n, a);
  }, className: I, title: "Folder options", "aria-label": "Folder options", children: e.jsx(ze, { size: 16 }) })] })] }) : e.jsxs(e.Fragment, { children: [E ? e.jsx(re, { expanded: f, onToggle: F, className: "shrink-0 text-[#5D6B82] hover:text-[#091E42]" }) : e.jsx("span", { className: "w-[14px] shrink-0" }), e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [b, n.is_shared && e.jsx("span", { className: "rounded-sm bg-[var(--bg-sidebar-active)] px-1 font-Geist text-[10px] text-[#5D6B82]", children: "Shared" }), n.is_shared && !v && e.jsx("span", { className: "rounded-sm bg-[var(--bg-sidebar-active)] px-1 font-Geist text-[10px] text-[#5D6B82]", children: "View only" })] }), e.jsx("span", { className: "shrink-0 font-Geist text-[12px] font-medium text-[#5D6B82] group-hover:hidden", children: n.counts.papers }), e.jsxs("span", { className: "hidden group-hover:flex items-center gap-1 shrink-0", children: [k && v && t.onStartSubfolder && e.jsx("button", { onClick: (a) => {
    a.stopPropagation(), t.onStartSubfolder?.(n);
  }, className: "p-0.5 rounded hover:bg-[#EBEDF0] text-[#5D6B82]", title: "New subfolder", children: e.jsx(M, { ...A.add, size: 14 }) }), C && e.jsx("button", { onClick: (a) => t.onOpenMenu?.(n, a), className: "p-0.5 rounded hover:bg-[#EBEDF0] text-[#5D6B82]", title: "Folder options", children: e.jsx(M, { ...A.kebab, size: 16 }) })] })] }) }), t.inlineCreateParentId === n.id && e.jsx(tt, { parent: n, depth: s, variant: p, onInlineCreate: t.onInlineCreate, onCancelInlineCreate: t.onCancelInlineCreate }), f && n.children.map((a) => x.createElement(xe, { ...t, key: a.id, node: a, depth: s + 1 }))] });
}, ue = 225, nt = 60, U = 8, st = "0 2.08px 8px 1px rgba(0,77,167,0.10)", ae = { rename: { src: "/img/composer-icons/pencil-edit-01.svg", inset: "13.54%", bleed: "-6%" }, subfolder: { src: "/img/composer-icons/folder-02.svg", inset: "12.63% 10.81%", bleed: "-6%" } };
function R({ icon: t, label: n, onSelect: s, onClose: r, destructive: i, proOnly: u, role: p }) {
  const l = `flex w-full items-center gap-3 h-[40px] px-3 rounded-[4px] font-Geist font-medium text-[14px] tracking-[-0.14px] hover:bg-[#F5F6F7] transition-colors ${i ? "text-[#D92D20]" : "text-[#141B34]"}`, f = e.jsxs(e.Fragment, { children: [t, e.jsx("span", { className: u ? "shrink-0" : "truncate", children: n })] }), c = (m) => {
    m.stopPropagation(), r(), s();
  };
  return u ? e.jsx(Ze, { onClick: c, className: l, children: f }) : e.jsx("button", { role: p, tabIndex: p ? -1 : void 0, onClick: c, className: l, children: f });
}
const rt = ({ position: t, portalStyle: n, className: s = "", trigger: r, onClose: i, onRename: u, onNewSubfolder: p, onShare: l, onDelete: f, onZoteroExport: c, onMendeleyExport: m, permissionLevel: y = "owner", isProject: E = false }) => {
  const k = y !== "view", v = y === "owner";
  x.useEffect(() => {
    const d = (N) => {
      N.key === "Escape" && (r && (N.preventDefault(), N.stopPropagation(), r.focus()), i());
    }, D = r ? (N) => {
      r?.contains(N.target) || i();
    } : i;
    document.addEventListener("click", D);
    const S = r ? window : document;
    return S.addEventListener("keydown", d, !!r), () => {
      document.removeEventListener("click", D), S.removeEventListener("keydown", d, !!r);
    };
  }, [i, r]);
  const C = x.useRef(null), [F, j] = x.useState(t.top);
  x.useLayoutEffect(() => {
    const d = C.current?.offsetHeight ?? 0, g = t.top + d > window.innerHeight - U;
    j(g ? Math.max(U, (t.anchorTop ?? t.top) - d - 4) : t.top);
  }, [t.top, t.anchorTop]);
  const { isPro: w } = Ce(), _ = !w && !!(c || m) ? nt : 0, b = ue + _, I = Math.max(U, Math.min(t.left - _, window.innerWidth - b - U)), a = e.jsxs("div", { ref: C, role: r ? "menu" : void 0, "aria-label": r ? "Project options" : void 0, onKeyDown: r ? (d) => {
    if (d.key === "Tab") {
      r.focus(), i();
      return;
    }
    const g = Array.from(C.current?.querySelectorAll("[role=menuitem]") ?? []), D = g.indexOf(document.activeElement), S = d.key === "Home" ? 0 : d.key === "End" ? g.length - 1 : d.key === "ArrowDown" ? (D + 1) % g.length : d.key === "ArrowUp" ? (D - 1 + g.length) % g.length : null;
    S !== null && (d.preventDefault(), g[S]?.focus());
  } : void 0, className: `font-Geist fixed z-50 bg-white border border-[#EBEDF0] rounded-[4px] p-2 ${s}`, style: { top: F, left: I, width: b, boxShadow: st, ...n }, onClickCapture: r ? () => r.focus() : void 0, onClick: (d) => d.stopPropagation(), children: [k && e.jsx(R, { role: r ? "menuitem" : void 0, icon: e.jsx(M, { ...ae.rename, size: 18, className: "text-[#141B34]" }), label: "Rename", onSelect: u, onClose: i }), k && e.jsx(R, { role: r ? "menuitem" : void 0, icon: e.jsx(M, { ...ae.subfolder, size: 18, className: "text-[#141B34]" }), label: "New subfolder", onSelect: p, onClose: i }), v && e.jsx(R, { role: r ? "menuitem" : void 0, icon: e.jsx(Ae, { size: 18, className: "text-[#141B34]" }), label: "Share folder", onSelect: l, onClose: i }), c && e.jsx(R, { role: r ? "menuitem" : void 0, icon: e.jsx("img", { src: "/img/zotero.png", alt: "", className: "w-[18px] h-[18px]" }), label: "Export to Zotero", onSelect: c, proOnly: true, onClose: i }), m && e.jsx(R, { role: r ? "menuitem" : void 0, icon: e.jsx("img", { src: "/img/mendeley.png", alt: "", className: "w-[18px] h-[18px]" }), label: "Export to Mendeley", onSelect: m, proOnly: true, onClose: i }), v && e.jsx(R, { role: r ? "menuitem" : void 0, icon: e.jsx($e, { size: 18, className: "text-[#D92D20]" }), label: E ? "Delete project" : "Delete folder", onSelect: f, onClose: i, destructive: true })] });
  return Je.createPortal(r ? e.jsx(Ee, { asChild: true, onMountAutoFocus: (d) => {
    d.preventDefault(), C.current?.querySelector("[role=menuitem]")?.focus();
  }, onUnmountAutoFocus: (d) => d.preventDefault(), children: a }) : a, document.body);
};
function pe(t, n) {
  if (!n) return [];
  for (const s of t) {
    if (String(s.id) === n) return [s.id];
    const r = pe(s.children, n);
    if (r.length) return [s.id, ...r];
  }
  return [];
}
function yt({ title: t, icon: n, allLabel: s, ariaLabel: r, className: i, tree: u, activeProjectId: p, isAllActive: l = p === null, isLoading: f = false, count: c, countLabel: m, onShowAll: y, onSelectNode: E, onCreateProject: k, footer: v, expandedIds: C, onExpandedIdsChange: F, folderActions: j, projectsDrop: w }) {
  const [T, _] = x.useState(true), [b, I] = x.useState(/* @__PURE__ */ new Set()), a = C ?? b, d = F ?? I, { own: g, shared: D } = x.useMemo(() => Ue(u), [u]), S = pe(u, p).slice(0, -1).join(",");
  x.useEffect(() => {
    const P = S ? S.split(",").map(Number) : [];
    P.some((L) => !a.has(L)) && d(/* @__PURE__ */ new Set([...a, ...P]));
  }, [p, S]);
  const N = (P) => P.map((L) => e.jsx(xe, { variant: "library", node: L, depth: 0, expandedIds: a, selectedProjectId: p, dragOverId: null, inlineCreateParentId: null, onToggleExpand: (z) => {
    const O = new Set(a);
    O.has(z) ? O.delete(z) : O.add(z), d(O);
  }, onSelect: E, onInlineCreate: () => {
  }, onCancelInlineCreate: () => {
  }, ...j }, L.id));
  return e.jsx("aside", { "aria-label": r ?? `${t} projects`, className: Y("w-[232px] xl:w-[272px] shrink-0 flex flex-col overflow-hidden bg-[var(--bg-sidebar)] border-r border-[var(--sidebar-border)] font-Geist", i), children: e.jsxs("div", { className: "flex flex-1 flex-col gap-6 overflow-y-auto px-[11px] py-4", children: [e.jsxs("div", { className: "flex items-center gap-2", children: [e.jsx(We, { name: n, size: 18, className: "text-[var(--sidebar-text-primary)]" }), e.jsx("h2", { className: "font-Geist text-sm font-semibold leading-[1.5] tracking-[-0.14px] text-black", children: t })] }), e.jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-5", children: [e.jsxs("button", { type: "button", onClick: y, "aria-current": l ? "page" : void 0, className: Y("flex w-full items-center justify-between gap-2 rounded-sm border p-2 text-left transition-colors", l ? "border-[var(--sidebar-border)] bg-[var(--bg-sidebar-hover)]" : "border-transparent hover:bg-[var(--bg-sidebar-hover)]"), children: [e.jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [e.jsx(Q, { name: "folder", size: 16, className: "text-[#243757]" }), e.jsx("span", { className: "truncate font-Geist text-xs font-medium leading-[1.5] tracking-[-0.12px] text-[var(--sidebar-text-primary)]", children: s })] }), c !== void 0 && e.jsx("span", { "aria-label": m, className: "shrink-0 font-Geist text-[10px] font-medium leading-[1.5] tracking-[-0.1px] text-[#5D6B82]", children: c })] }), e.jsxs("div", { className: "flex min-h-0 flex-1 flex-col justify-between gap-6", children: [e.jsxs(Fe, { open: T, onOpenChange: _, className: "flex flex-col gap-[14px]", children: [e.jsxs("div", { className: Y("flex items-center justify-between rounded-sm", w?.active && "bg-[#E9F5FE] ring-1 ring-[#2196F3]"), onDragOver: w?.onDragOver, onDragLeave: w?.onDragLeave, onDrop: w?.onDrop, children: [e.jsxs(_e, { className: "flex items-center gap-2 font-Geist text-xs font-medium leading-[1.5] tracking-[-0.12px] text-[#5D6B82] transition-colors hover:text-[var(--sidebar-text-primary)]", children: ["Projects", e.jsx(M, { src: "/img/panel-icons/arrow-down-01.svg", inset: "0%", bleed: "0%", size: 16, transform: T ? void 0 : "rotate(-90deg)" })] }), e.jsx("button", { type: "button", onClick: k, className: "rounded text-[var(--sidebar-text-icon)] transition-colors hover:text-[var(--sidebar-text-primary)]", title: "New project", "aria-label": "New project", children: e.jsx(Q, { name: "add", size: 16 }) })] }), e.jsx(Te, { children: f ? e.jsx("div", { className: "flex flex-col gap-2", "aria-label": "Loading projects", children: [1, 2, 3].map((P) => e.jsx("div", { className: "h-[30px] animate-pulse rounded-sm bg-[var(--bg-sidebar-hover)]" }, P)) }) : u.length === 0 ? e.jsxs("div", { className: "px-2 py-6 text-center", children: [e.jsx(He, { className: "mx-auto mb-2 h-8 w-8 text-[var(--sidebar-collapse-border)]" }), e.jsx("p", { className: "mb-3 font-Geist text-xs text-[#5D6B82]", children: "No projects yet" }), e.jsx("button", { type: "button", onClick: k, className: "rounded-sm bg-brandMaroon px-3 py-1.5 font-Geist text-xs font-semibold text-white transition-colors hover:bg-black", children: "Create First Project" })] }) : e.jsxs("div", { className: "flex flex-col gap-2", children: [N(g), D.length > 0 && e.jsxs(e.Fragment, { children: [e.jsx("h3", { className: "px-2 pt-2 font-Geist text-xs font-medium leading-[1.5] tracking-[-0.12px] text-[#5D6B82]", children: "Shared with me" }), N(D)] })] }) })] }), v] })] })] }) });
}
function at({ libraryName: t, targets: n, isDeleting: s, error: r, projectMode: i, onCancel: u, onConfirm: p }) {
  const [l, f] = x.useState(i ? "" : n[0]?.id ?? ""), c = () => {
    (i === "empty" || l) && p(l);
  };
  return e.jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100003]", children: e.jsxs("div", { className: "relative font-Geist bg-white mx-auto rounded-[8px] p-[16px] flex flex-col gap-[36px]", style: { width: "90vw", maxWidth: "500px" }, children: [e.jsxs("div", { className: "flex items-start justify-between px-0 py-[8px] gap-3", children: [e.jsxs("div", { className: "flex flex-col gap-[4px]", children: [e.jsxs("p", { className: "font-semibold text-[20px] text-black tracking-[-0.6px]", children: ["Delete \u201C", t, "\u201D"] }), e.jsx("p", { className: "text-[13px] text-[#6B788E] leading-snug", children: i === "empty" ? "This empty project will be deleted. This action cannot be undone." : "Choose a project to move the content and subfolders into before deleting." })] }), e.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: "1.6", stroke: "currentColor", className: "w-6 h-6 hover:stroke-2 hover:cursor-pointer duration-300", onClick: u, children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6 18 18 6M6 6l12 12" }) })] }), i !== "empty" && e.jsxs("div", { className: "flex flex-col gap-[8px]", children: [e.jsxs("p", { className: "font-semibold text-[14px] text-black tracking-[-0.14px]", children: ["Move content to ", e.jsx("span", { className: "text-[#d92d20]", children: "*" })] }), n.length === 0 ? e.jsx("p", { className: "text-[13px] text-[#d92d20]", children: ce.project.onlyProjectDelete }) : e.jsxs("div", { className: "relative", children: [e.jsxs("select", { "aria-label": "Move content to", value: l, onChange: (m) => f(m.target.value), className: "w-full h-[40px] bg-white border border-[#dfe2e6] rounded-[4px] px-[8px] outline-none focus:border-[#a53e5a] duration-300 text-[14px] font-medium appearance-none", children: [i && e.jsx("option", { value: "", disabled: true, children: "Choose a project" }), n.map((m) => e.jsx("option", { value: m.id, children: m.project_name }, m.id))] }), e.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: "2", stroke: "currentColor", className: "w-4 h-4 absolute top-1/2 right-2 transform -translate-y-1/2 pointer-events-none", children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "m19.5 8.25-7.5 7.5-7.5-7.5" }) })] })] }), r && e.jsx("p", { role: "alert", className: "text-sm text-[var(--status-error)]", children: r }), e.jsxs("div", { className: "flex gap-[8px]", children: [e.jsx("button", { type: "button", onClick: c, disabled: s || i !== "empty" && !l, className: "bg-[#a53e5a] text-white text-[14px] font-semibold tracking-[-0.42px] h-[40px] px-[16px] rounded-[4px] hover:bg-[#8a3349] transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center", children: s ? e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" }), "Deleting..."] }) : r ? "Try again" : i === "empty" ? "Delete project" : "Move content & delete" }), e.jsx("button", { type: "button", onClick: u, disabled: s, className: "border border-[#b3b9c4] text-[#091e42] text-[14px] font-semibold tracking-[-0.42px] h-[40px] px-[16px] rounded-[4px] hover:bg-gray-50 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed", children: "Cancel" })] })] }) });
}
const V = { title: "", domain: "", projectId: "", otherDomain: "" };
function ot(t, n) {
  return Ye.isAxiosError(t) ? t.response?.data?.error || n : t instanceof Error ? t.message : n;
}
function X(t, n) {
  return n === null ? false : String(t.id) === String(n) ? true : t.children.some((s) => X(s, n));
}
function me(t) {
  return t.children.reduce((n, s) => n + 1 + me(s), 0);
}
const G = (t, n, s = `${n}s`) => `${t.toLocaleString()} ${t === 1 ? n : s}`;
function it({ node: t, isDeleting: n, onCancel: s, onConfirm: r, portal: i = true, error: u }) {
  const p = t.deletion_counts?.scheduled_answers ?? 0, l = t.deletion_counts ? [G(me(t), "subfolder"), G(t.counts.papers, "paper"), G(t.deletion_counts.reviews ?? 0, "systematic review"), G(t.deletion_counts.canvases, "search", "searches"), G(t.deletion_counts.documents, "document"), ...p > 0 ? [G(p, "scheduled answer")] : []] : null, f = t.deletion_counts?.profile_papers ?? 0, c = "font-Geist bg-white rounded-[8px] p-6 w-[90vw] max-w-[400px] flex flex-col gap-4", m = e.jsxs(e.Fragment, { children: [e.jsxs("p", { className: "font-Geist font-semibold text-[16px] tracking-[-0.16px] text-[#091E42]", children: ["Delete \u201C", t.project_name, "\u201D?"] }), e.jsx("p", { className: "font-Geist text-[13px] leading-[1.5] tracking-[-0.13px] text-[#42526D]", children: l ? `This permanently deletes this folder and everything inside it: ${l.join(", ")}. This action cannot be undone.` : "Folder contents could not be loaded. Reload the library before deleting this folder." }), f > 0 && e.jsx("p", { role: "alert", className: "rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900", children: f === 1 ? "1 paper in this folder is on your public profile. Unless another folder of yours holds it, its public page, slides and podcast will stop being available." : `${f} papers in this folder are on your public profile. Unless another folder of yours holds them, their public pages, slides and podcasts will stop being available.` }), u && e.jsx("p", { role: "alert", className: "text-sm text-[var(--status-error)]", children: u }), e.jsxs("div", { className: "flex justify-end gap-2", children: [e.jsx("button", { onClick: s, className: "px-4 py-2 rounded-[8px] bg-white border border-[#B3B9C4] font-Geist font-semibold text-[14px] tracking-[-0.14px] text-[#091E42]", children: "Cancel" }), e.jsx("button", { onClick: r, disabled: n || !l, className: "px-4 py-2 rounded-[8px] bg-[#D92D20] font-Geist font-semibold text-[14px] tracking-[-0.14px] text-white disabled:opacity-60", children: n ? "Deleting\u2026" : u ? "Try again" : "Delete folder" })] })] });
  return i ? e.jsx(Oe, { open: true, onOpenChange: (y) => !y && s(), children: e.jsxs(Re, { showCloseButton: false, overlayClassName: "z-[1100] bg-[rgba(24,19,43,0.6)] backdrop-blur-[5px]", className: `z-[1101] border-0 shadow-none sm:rounded-[8px] ${c}`, "aria-describedby": void 0, children: [e.jsx(Ge, { className: "sr-only", children: "Delete folder" }), m] }) }) : e.jsx("div", { className: "fixed inset-0 z-[1100] flex items-center justify-center", style: { backgroundColor: "rgba(24,19,43,0.6)", backdropFilter: "blur(5px)" }, onClick: s, children: e.jsx("div", { className: c, onClick: (y) => y.stopPropagation(), children: m }) });
}
function wt({ projects: t, tree: n, activeProjectId: s, onCreateProject: r, onEditProject: i, onDeleteProject: u, onActiveFolderDeleted: p, exports: l }) {
  const { refreshProjects: f } = Ie(), { activeWorkspace: c } = Pe(), m = Be(), [y, E] = x.useState(false), [k, v] = x.useState(false), [C, F] = x.useState(false), [j, w] = x.useState(V), [T, _] = x.useState(null), [b, I] = x.useState(null), [a, d] = x.useState(null), [g, D] = x.useState(null), [S, N] = x.useState(false), [P, L] = x.useState(), [z, O] = x.useState(false), [fe, J] = x.useState(/* @__PURE__ */ new Set()), [he, K] = x.useState(null), $ = x.useCallback(() => {
    m.invalidateQueries({ queryKey: ["projectTree"], exact: false }), m.invalidateQueries({ queryKey: ["library-tags"] });
  }, [m]), be = () => {
    v(false), w(V), E(true);
  }, ge = (o) => {
    v(true), w({ title: o.project_name, ...Qe(o.subject), projectId: String(o.id) }), E(true);
  }, ve = (o) => {
    const { name: h, value: B } = o.target;
    w((q) => ({ ...q, [h]: B }));
  }, Z = () => {
    E(false), v(false), F(false), w(V);
  }, je = async (o) => {
    o.preventDefault();
    const h = j.domain === "others" ? j.otherDomain : j.domain;
    F(true);
    try {
      k ? await i(j.projectId, j.title, h) : await r?.(j.title, h), $(), Z();
    } catch (B) {
      console.error("Error creating/updating project:", B);
    } finally {
      F(false);
    }
  }, ee = (o) => {
    J((h) => new Set(h).add(o.id)), K(o.id);
  }, ye = async (o, h) => {
    K(null);
    try {
      await qe(o, h), W.success("Subfolder created"), await f(), $();
    } catch (B) {
      W.error(ot(B, "Failed to create subfolder"));
    }
  }, H = (o) => t.find((h) => String(h.id) === String(o.id)) ?? { id: String(o.id), project_name: o.project_name, subject: o.subject, created_at: o.created_at ?? "" }, we = (o) => {
    _(H(o));
  }, te = async (o) => {
    if (L(void 0), o.parent_project_id !== null) {
      d(o);
      return;
    }
    if (Me(t)) {
      W.error(ce.project.onlyProjectDelete);
      return;
    }
    try {
      O(await Ke(o, c?.id)), D(o);
    } catch (h) {
      console.error("Failed to check project contents:", h), W.error("Could not check project contents. Please try again.");
    }
  }, Ne = async () => {
    if (a) {
      N(true);
      try {
        if (!await u(String(a.id))) {
          L("Couldn't delete this folder. Try again.");
          return;
        }
        d(null), X(a, s) && p(), $();
      } finally {
        N(false);
      }
    }
  }, De = async (o) => {
    if (g) {
      N(true);
      try {
        if (!await u(String(g.id), o || void 0)) {
          L("Couldn't delete this project. Try again.");
          return;
        }
        D(null), X(g, s) && p(), $();
      } finally {
        N(false);
      }
    }
  }, Se = (o, h) => {
    h.stopPropagation(), h.preventDefault();
    const B = h.currentTarget.getBoundingClientRect();
    I((q) => q?.node.id === o.id ? null : { node: o, position: { top: B.bottom + 4, left: B.right - ue, anchorTop: B.top } });
  }, ke = e.jsxs(e.Fragment, { children: [y && e.jsx(Ve, { editMode: k, formData: j, handleChange: ve, handleClick: Z, handleSubmit: je, isLoading: C }), T && e.jsx(Xe, { isOpen: !!T, onClose: () => {
    _(null), Le(m);
  }, resource: T, resourceType: "library" }), b && e.jsx(rt, { position: b.position, portalStyle: { zIndex: 1e3 }, onClose: () => I(null), onRename: () => ge(b.node), onNewSubfolder: () => ee(b.node), onShare: () => we(b.node), onDelete: () => te(b.node), onZoteroExport: l && (() => l.onZotero(H(b.node))), onMendeleyExport: l && (() => l.onMendeley(H(b.node))), permissionLevel: b.node.permission_level, isProject: b.node.parent_project_id === null }), a && e.jsx(it, { error: P, node: a, isDeleting: S, onCancel: () => d(null), onConfirm: Ne }), g && e.jsx(at, { error: P, projectMode: z ? "empty" : void 0, libraryName: g.project_name, targets: n.filter((o) => !o.is_shared && o.parent_project_id === null && t.find((h) => String(h.id) === String(o.id))?.parent_project_id == null && o.id !== g.id).map(H), isDeleting: S, onCancel: () => D(null), onConfirm: De })] });
  return { expandedIds: fe, setExpandedIds: J, openCreatePopup: be, requestDelete: te, folderActions: { inlineCreateParentId: he, onOpenMenu: Se, canOpenMenu: l ? void 0 : (o) => o.permission_level !== "view", onStartSubfolder: ee, onInlineCreate: ye, onCancelInlineCreate: () => K(null) }, dialogs: ke };
}
function oe(t) {
  const n = t.modified_at || t.created_at, s = n ? Date.parse(n) : Number.NaN;
  return Number.isNaN(s) ? Number.NEGATIVE_INFINITY : s;
}
function ie(t, n) {
  return oe(n) - oe(t) || n.id - t.id;
}
function le(t, n) {
  return t.project_name.localeCompare(n.project_name) || t.id - n.id;
}
const lt = { default: ie, date: ie, alphabetical: le, "reverse-alphabetical": (t, n) => le(n, t) };
function ct(t, n) {
  const s = lt[n];
  return s ? [...t].sort(s).map((r) => ({ ...r, children: ct(r.children, n) })) : t;
}
export { it as D, rt as F, tt as I, at as a, ue as b, yt as c, ot as d, ct as s, wt as u };
