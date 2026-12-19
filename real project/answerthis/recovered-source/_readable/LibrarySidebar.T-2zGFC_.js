import { c as K, b as se, A as N, j as e, B as M, I as ne, dP as oe, ar as ie, aA as le, eb as ce } from "./index.B4KJdnIm.js";
import { r as f, a2 as Q, X as de, b2 as ue, d as q, aG as pe } from "./utils.B3KshGJL.js";
import { u as me, b as xe, s as fe, m as he } from "./useProjectTree.BauNg0-I.js";
import { u as I } from "./useMutation.BwVCi9gM.js";
import { t as ge, c as be, T as _, d as ye, l as je, a as ve } from "./tagsApi.CjOUV93G.js";
import { s as Ne, u as De, c as we, d as Ce } from "./libraryFolderSort.CCrc2Pc_.js";
import { p as G } from "./dragAndDrop.DeecFdIe.js";
function Le({ selectedTagId: o, onSelectTag: a, workspaceId: s, projectId: u }) {
  const h = K(), [c, p] = f.useState(null), [y, j] = f.useState(/* @__PURE__ */ new Set()), i = f.useRef(false), { data: n = [] } = se({ queryKey: ve({ workspaceId: s, projectId: u }), queryFn: () => je({ workspaceId: s, projectId: u }), staleTime: 2 * 60 * 1e3 }), g = () => {
    h.invalidateQueries({ queryKey: ["library-tags"] }), h.invalidateQueries({ queryKey: ["library-papers"] });
  }, m = I({ mutationFn: (t) => be(t, _[n.length % _.length]), onSuccess: (t) => {
    j((x) => new Set(x).add(t.id)), p(null), g();
  }, onError: (t) => N.error(ge(t, "Could not create that tag")), onSettled: () => {
    i.current = false;
  } }), D = I({ mutationFn: ye, onSuccess: (t, x) => {
    x === o && a(null), g();
  }, onError: () => N.error("Could not delete that tag") }), w = (t) => {
    t.preventDefault();
    const x = c?.trim();
    !x || i.current || (i.current = true, m.mutate(x));
  };
  return e.jsxs("div", { className: "flex flex-col gap-4 border-t border-[#DFE2E6] pt-4", children: [e.jsxs("div", { className: "flex items-center justify-between gap-4", children: [e.jsx("span", { className: "font-Geist text-[11px] font-medium uppercase leading-[1.5] tracking-[-0.11px] text-[#5D6B82]", children: "Tags" }), e.jsxs(M, { type: "button", variant: "ghost", size: "sm", onClick: () => p((t) => t ?? ""), className: "h-auto gap-1 p-0 font-Geist text-[12px] font-medium leading-[1.5] tracking-[-0.12px] text-[#A53E5A] hover:bg-transparent hover:text-[#8A3049]", children: [e.jsx(Q, { size: 16, strokeWidth: 1.5 }), "New tag"] })] }), c !== null && e.jsxs("form", { "aria-label": "Create tag", className: "flex items-center gap-1.5", onSubmit: w, children: [e.jsx(ne, { autoFocus: true, "aria-label": "Tag name", value: c, maxLength: 64, placeholder: "Tag name", disabled: m.isPending, onChange: (t) => p(t.target.value), onKeyDown: (t) => {
    t.key === "Escape" && p(null);
  }, className: "h-8 font-Geist" }), e.jsx(M, { type: "submit", size: "sm", disabled: !c.trim() || m.isPending, children: "Create" })] }), e.jsx("div", { className: "flex flex-wrap gap-2", children: n.filter((t) => t.count > 0 || y.has(t.id)).map((t) => e.jsxs("span", { className: `group flex min-w-0 items-center rounded-[4px] border px-2 py-[3px] ${o === t.id ? "border-[#E3C3CC] bg-[#F6ECEF]" : "border-[#EBEDF0] bg-white"}`, children: [e.jsxs("button", { type: "button", "aria-label": `Filter by tag ${t.name}`, "aria-pressed": o === t.id, onClick: () => a(t), className: "flex min-w-0 items-center gap-1 font-Geist text-[11px] font-medium leading-[1.5] tracking-[-0.11px]", children: [e.jsx("span", { className: "h-1.5 w-1.5 shrink-0 rounded-full", style: { backgroundColor: t.color } }), e.jsx("span", { className: "truncate text-black", children: t.name }), e.jsx("span", { className: "shrink-0 text-[#5D6B82]", children: t.count })] }), e.jsx("button", { type: "button", "aria-label": `Delete tag ${t.name}`, onClick: () => D.mutate(t.id), className: "w-0 shrink-0 overflow-hidden text-[#7A8699] opacity-0 transition-opacity hover:text-[#A53E5A] focus:ml-1 focus:w-3 focus:opacity-100 group-hover:ml-1 group-hover:w-3 group-hover:opacity-100", children: e.jsx(de, { size: 12 }) })] }, t.id)) })] });
}
const E = "flex h-10 w-full items-center gap-2 rounded-[4px] px-3 text-left text-[#15294B]", S = "min-w-0 flex-1 truncate text-sm tracking-[-0.14px]";
function W(o, a = 0) {
  return o.flatMap((s) => [{ folder: s, depth: a }, ...W(s.children ?? [], a + 1)]);
}
function ke({ open: o, onClose: a, folders: s, isLoading: u, activeProjectId: h, isAllLibraryActive: c, onShowAllPapers: p, onSelectNode: y, onNewProject: j }) {
  const i = (n) => () => {
    a(), n();
  };
  return e.jsxs(oe, { open: o, onClose: a, title: "Projects", children: [e.jsxs("button", { type: "button", "aria-current": c ? "page" : void 0, onClick: i(p), className: E, children: [e.jsx(ue, { size: 20, "aria-hidden": true, className: "shrink-0" }), e.jsx("span", { className: S, children: "All Library" }), c && e.jsx(q, { size: 20, "aria-hidden": true, className: "shrink-0 text-[#A53E5A]" })] }), u ? [1, 2, 3].map((n) => e.jsx("div", { className: "h-10 animate-pulse rounded-[4px] bg-[#F5F6F7]" }, n)) : W(s).map(({ folder: n, depth: g }) => {
    const m = String(h) === String(n.id);
    return e.jsxs("button", { type: "button", "aria-current": m ? "page" : void 0, onClick: i(() => y(n)), className: E, style: g ? { paddingLeft: 12 + g * 20 } : void 0, children: [e.jsx(pe, { size: 20, "aria-hidden": true, className: "shrink-0" }), e.jsx("span", { className: S, children: n.project_name }), m ? e.jsx(q, { size: 20, "aria-hidden": true, className: "shrink-0 text-[#A53E5A]" }) : e.jsx("span", { className: "shrink-0 text-sm font-semibold text-[#5D6B82]", children: n.counts.papers })] }, n.id);
  }), e.jsx("div", { className: "mx-2 my-1 border-t border-[#EBEDF0]" }), e.jsxs("button", { type: "button", onClick: i(j), className: `${E} font-medium`, children: [e.jsx(Q, { size: 20, "aria-hidden": true, className: "shrink-0" }), e.jsx("span", { className: S, children: "New project" })] })] });
}
function Ee(o) {
  return [...o].map((a) => ({ ...a, children: Ee(a.children) })).sort((a, s) => {
    const u = a.created_at ? Date.parse(a.created_at) : 0;
    return (s.created_at ? Date.parse(s.created_at) : 0) - u || s.id - a.id;
  });
}
const Re = ({ className: o, projects: a, activeProjectId: s, isInitialScopePending: u = false, isLeftSidebarCollapsed: h, isLoadingProjects: c, selectedTag: p, onSelectTag: y, onFilterByProject: j, onShowAllPapers: i, onCreateProject: n, onEditProject: g, onDeleteProject: m, onZoteroExport: D, onMendeleyExport: w, onMoveItem: t, allLibraryCount: x, sheet: C }) => {
  const { activeWorkspace: $ } = ie(), { refreshProjects: X } = le(), Z = K(), F = $?.id, [H, L] = f.useState(null), [J, k] = f.useState(false), { data: T = [], isLoading: U, isError: A } = me(), P = f.useMemo(() => xe(a), [a]), v = f.useMemo(() => Ne(A ? P : T, "date"), [A, P, T]), { own: V, shared: Y } = f.useMemo(() => fe(v), [v]), ee = () => {
    setTimeout(() => {
      window.scrollTo(0, 0), document.querySelectorAll(".overflow-y-auto, .overflow-auto").forEach((r) => {
        r.scrollTop = 0;
      });
    }, 100);
  }, B = (r) => {
    j(String(r.id)), ee();
  }, b = De({ projects: a, tree: v, activeProjectId: s, onCreateProject: n, onEditProject: g, onDeleteProject: m, onActiveFolderDeleted: i, exports: { onZotero: D, onMendeley: w } }), te = (r, l) => {
    l.preventDefault(), l.stopPropagation(), L(r);
  }, O = async (r, l) => {
    try {
      await he(r, l), N.success("Folder moved"), await X(), await ce(Z);
    } catch (d) {
      N.error(Ce(d, "Failed to move folder"));
    }
  }, ae = (r, l) => {
    l.preventDefault(), l.stopPropagation(), L(null);
    const d = G(l);
    d && (d.type === "folder" ? Number(d.id) !== r.id && O(Number(d.id), r.id) : Number(d.sourceProjectId) !== r.id && t(d.type, String(d.id), String(r.id)));
  }, re = (r) => {
    r.preventDefault(), r.stopPropagation(), k(false);
    const l = G(r);
    l?.type === "folder" && O(Number(l.id), null);
  };
  if (h) return null;
  const R = !s && !u, z = c || U && !!F;
  return e.jsxs(e.Fragment, { children: [C ? e.jsx(ke, { open: C.open, onClose: C.onClose, folders: [...V, ...Y], isLoading: z, activeProjectId: s, isAllLibraryActive: R, onShowAllPapers: i, onSelectNode: B, onNewProject: b.openCreatePopup }) : e.jsx(we, { title: "Library", icon: "library", allLabel: "All Library", className: o, tree: v, activeProjectId: s, isAllActive: R, isLoading: z, count: x, onShowAll: i, onSelectNode: B, onCreateProject: b.openCreatePopup, expandedIds: b.expandedIds, onExpandedIdsChange: b.setExpandedIds, folderActions: { ...b.folderActions, dragOverId: H, onRowDragOver: te, onRowDragLeave: () => L(null), onRowDrop: ae }, projectsDrop: { active: J, onDragOver: (r) => {
    r.preventDefault(), k(true);
  }, onDragLeave: () => k(false), onDrop: re }, footer: e.jsx(Le, { workspaceId: F, projectId: s, selectedTagId: p?.id ?? null, onSelectTag: y }) }), b.dialogs] });
};
export { Re as L, Ee as s };
