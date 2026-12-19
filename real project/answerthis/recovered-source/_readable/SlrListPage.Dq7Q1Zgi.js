import { i as be, j as e, m as oe, u as ve, c as ye, B as U, A as O, bD as Se, aA as Ne, ar as Ce, l as ie, m8 as Pe, m9 as Fe, ma as ke, a as Ee } from "./index.B4KJdnIm.js";
import { S as re } from "./SeoComp.CgHGLwdi.js";
import { r as s, cn as De, aH as le, az as Me, I as Re, bx as ne, aG as Le, a2 as _e, p as Te, cT as Ae } from "./utils.B3KshGJL.js";
import { s as Ie } from "./projectUtils.B4VM9bps.js";
import { u as $e } from "./useIsMobile.DBACiKZV.js";
import { r as Be } from "./vendor.GQQ2lcjK.js";
import { u as Oe, c as ze, s as qe } from "./libraryFolderSort.CCrc2Pc_.js";
import { u as Ke } from "./useDismissOnEscape.J12FsGWs.js";
import { b as We, a as Ge, u as He, g as Qe } from "./useProjectTree.BauNg0-I.js";
import { C as Ue, p as Ve } from "./CreateProjectPopup.pDt9cf7k.js";
import { s as ce, S as G } from "./slrService.CjJFFT0I.js";
import { Z as V, m as Ze } from "./TruncationTooltip.BsYooMBo.js";
import { D as Xe } from "./DeleteConfirm.0Ae5wQT-.js";
import { D as Je, a as Ye, b as et, c as ae, d as tt } from "./dropdown-menu.CmGA4bIr.js";
import { b as st, a as rt } from "./slrPaths.e8HV5PGA.js";
import { f as nt } from "./formatDistanceToNow.b5JQb3vO.js";
import "./onboardingSession.BvFeQ556.js";
import "./logo.ZQSIlXFm.js";
import "./maskIcon.wBCLiiiI.js";
import "./composerIcons.BHDq9tLM.js";
import "./sidebarIcons.C3jZP0_U.js";
import "./list-clock.ulvDhcnR.js";
import "./ShareResourceModal.iQGvo8fy.js";
import "./PeopleAccessPanel.CZlhXjnU.js";
import "./textarea.BopR_LSz.js";
import "./emailAddress.DcAT7Wlu.js";
import "./differenceInCalendarDays.BiRA6S_K.js";
import "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import "./select.DdhLulEy.js";
import "./index.D17hSi50.js";
import "./index.Bh2LZS88.js";
import "./floating-ui.react-dom.B3eOTRf6.js";
import "./floating-ui.dom.BdpzZI4y.js";
import "./UserAvatar.CkM2VS6q.js";
import "./ProFeatureButton.CaGK7Llh.js";
import "./buttonClasses.Bqm6geVM.js";
import "./slrError.PIgShbWk.js";
import "./AnswerFetcher.GHlkUSkt.js";
import "./authoredBibliography.DvGhVVQ-.js";
import "./marked.esm.GpjnAP1l.js";
import "./editorHtml.CLLzYUMV.js";
import "./index.TrdHsFTl.js";
import "./index.3_FMrBWD.js";
import "./SandboxClient.CwUUhfzt.js";
import "./piClientTelemetry.sEDFdrpr.js";
import "./index.Ctls2Ctb.js";
import "./citationLinkText.BpncadZ3.js";
import "./groupStudyCitations.3Yf-BshB.js";
import "./slrSourceText.zUkardgX.js";
import "./tooltip.C-FHDv81.js";
import "./backStack.0vqtxsY3.js";
import "./constructNow.BA5WPYS_.js";
import "./compareAsc.Bi_zNCh6.js";
import "./endOfMonth.BR6a3TPN.js";
import "./endOfDay.BwZ35w8o.js";
import "./getRoundingMethod.D0I6Z7xl.js";
import "./differenceInMilliseconds.BHLw5nDe.js";
import "./en-US.3LvP7pCn.js";
const at = 25;
function Z(a, c, p = "") {
  const u = p.trim();
  return be({ queryKey: ["slr-runs", a ?? "default", c ?? "all", u], queryFn: ({ pageParam: m }) => ce.listRuns({ projectId: c, search: u, limit: at, offset: m }), initialPageParam: 0, getNextPageParam: (m) => m.nextOffset ?? void 0, placeholderData: (m, N) => N?.queryKey[1] === (a ?? "default") && N.queryKey[2] === (c ?? "all") ? m : void 0, refetchOnMount: "always" });
}
const ot = ({ projects: a, workspaceId: c, tree: p, activeProjectId: u, isLoadingProjects: m, onShowAll: N, onFilterByProject: A, onCreateProject: L, onEditProject: x, onDeleteProject: C }) => {
  const f = Z(c, null).data?.pages[0]?.count, [_, h] = s.useState(false), [T, g] = s.useState(false), [P, k] = s.useState(false), [d, w] = s.useState({ title: "", domain: "", projectId: "", otherDomain: "" }), [i, b] = s.useState(null), [v, E] = s.useState(null), I = s.useMemo(() => u === null, [u]), $ = (r, o) => {
    if (o.stopPropagation(), o.preventDefault(), i === r) {
      b(null), E(null);
      return;
    }
    const y = o.currentTarget.getBoundingClientRect();
    E({ top: y.bottom + 4, left: y.right - 192 }), b(r);
  }, n = () => {
    b(null), E(null);
  };
  s.useEffect(() => {
    if (!i) return;
    const r = () => n();
    return document.addEventListener("click", r), () => document.removeEventListener("click", r);
  }, [i]), Ke(i !== null, n);
  const l = (r) => {
    g(true), w({ title: r.project_name, ...Ve(r.subject), projectId: r.id }), h(true);
  }, j = (r) => {
    const { name: o, value: y } = r.target;
    w((M) => ({ ...M, [o]: y }));
  }, F = () => {
    h(false), g(false), k(false), w({ title: "", domain: "", projectId: "", otherDomain: "" });
  }, D = async (r) => {
    r.preventDefault();
    const o = d.domain === "others" ? d.otherDomain : d.domain;
    k(true);
    try {
      T ? await x(d.projectId, d.title, o) : await L(d.title, o), F();
    } catch (y) {
      console.error("Error creating/updating project:", y);
    } finally {
      k(false);
    }
  }, B = p?.length ? p : We(a), { requestDelete: z, dialogs: q } = Oe({ projects: a, tree: B, activeProjectId: u, onEditProject: x, onDeleteProject: C, onActiveFolderDeleted: () => {
  } });
  return e.jsxs(e.Fragment, { children: [e.jsx(ze, { className: "sticky top-[var(--top-bar-height)] h-[calc(100vh-var(--top-bar-height))] self-start", title: "Systematic Review", icon: "slr", allLabel: "All systematic reviews", count: f, countLabel: f === void 0 ? void 0 : `${f} ${f === 1 ? "review" : "reviews"}`, tree: B, activeProjectId: u, isAllActive: I, isLoading: m, onShowAll: N, onSelectNode: (r) => A(String(r.id)), onCreateProject: () => h(true), folderActions: { onOpenMenu: (r, o) => $(String(r.id), o), canOpenMenu: (r) => r.parent_project_id === null && !r.is_shared, renderName: (r, o) => e.jsx(V, { text: r.project_name, children: o }) } }), q, _ && e.jsx(Ue, { editMode: T, formData: d, handleChange: j, handleClick: F, handleSubmit: D, isLoading: P }), i && v && Be.createPortal(e.jsxs("div", { className: "fixed w-48 bg-white rounded-md shadow-lg border border-[#EBEDF0] py-1 z-[1000]", style: { top: v.top, left: v.left }, onClick: (r) => r.stopPropagation(), children: [e.jsxs("button", { onClick: (r) => {
    r.stopPropagation();
    const o = a.find((y) => y.id === i);
    o && l(o), n();
  }, className: "w-full text-left px-4 py-2 text-sm text-[#091E42] hover:bg-[#F5F6F7] flex items-center gap-3", children: [e.jsx(De, { className: "w-4 h-4" }), "Edit project"] }), e.jsx("hr", { className: "my-1 border-[#EBEDF0]" }), e.jsxs("button", { onClick: (r) => {
    r.stopPropagation();
    const o = Ge(B, i);
    o && z(o), n();
  }, className: "w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3", children: [e.jsx(le, { className: "w-4 h-4" }), "Delete project"] })] }), document.body)] });
}, it = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='search-01'%3e%3cpath%20id='Vector'%20d='M12.75%2012.75L15.75%2015.75'%20stroke-width='1.125'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23141B34'/%3e%3cpath%20id='Vector_2'%20d='M14.25%208.25C14.25%204.93629%2011.5637%202.25%208.25%202.25C4.93629%202.25%202.25%204.93629%202.25%208.25C2.25%2011.5637%204.93629%2014.25%208.25%2014.25C11.5637%2014.25%2014.25%2011.5637%2014.25%208.25Z'%20stroke-width='1.125'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23141B34'/%3e%3c/g%3e%3c/svg%3e", lt = 200, ct = 250;
function dt(a) {
  if (!a) return "\u2014";
  try {
    return nt(new Date(a), { addSuffix: true });
  } catch {
    return "\u2014";
  }
}
const pt = ({ activeProjectId: a, projects: c, workspaceId: p, isLoadingProjects: u = false, showProjectChips: m = false, onShowAll: N, onFilterByProject: A }) => {
  const L = oe(), x = ve(), C = ye(), [f, _] = s.useState(""), [h, T] = s.useState(""), [g, P] = s.useState(null), [k, d] = s.useState(false), w = s.useRef(null), i = s.useRef(/* @__PURE__ */ new Map()), b = s.useRef(null), [v, E] = s.useState(null), [I, $] = s.useState(a);
  I !== a && ($(a), _(""), T("")), s.useEffect(() => {
    const t = window.setTimeout(() => T(f.trim()), ct);
    return () => window.clearTimeout(t);
  }, [f]);
  const n = s.useMemo(() => {
    const t = /* @__PURE__ */ new Map();
    return c.forEach((S) => t.set(String(S.id), S)), t;
  }, [c]), l = a ? n.get(String(a)) ?? null : null, { data: j, isError: F } = Z(p, a), { data: D, isLoading: B, isError: z, isPlaceholderData: q, hasNextPage: r, isFetchingNextPage: o, fetchNextPage: y } = Z(p, a, h), M = s.useMemo(() => D?.pages.flatMap((t) => t.runs) ?? [], [D]);
  s.useEffect(() => {
    !v || M.some((t) => t.runId === v) || (E(null), w.current?.focus());
  }, [v, M]);
  const X = D?.pages ?? [], de = X[X.length - 1]?.count ?? 0, pe = h !== "", ue = l ? l.project_name : a ? "Project reviews" : "Systematic reviews", K = j?.pages[0]?.count, me = K === void 0 && (F || z), he = `${K === void 0 ? "Loading" : K.toLocaleString()} review${K === 1 ? "" : "s"} ${l ? `in ${l.project_name}` : a ? "in this project" : "across all projects"}`, J = () => {
    L(st(x.pathname, a ?? void 0));
  }, Y = (t) => {
    L(rt(x.pathname, t));
  }, xe = async () => {
    if (g) {
      d(true);
      try {
        await ce.deleteRun(g.runId), O.success("Review deleted"), P(null), C.invalidateQueries({ queryKey: ["slr-runs"] }), C.invalidateQueries({ queryKey: Se.page });
      } catch (t) {
        console.error("Failed to delete review", t), O.error("Failed to delete review");
      } finally {
        d(false);
      }
    }
  }, fe = () => e.jsxs("div", { className: "flex flex-col items-center justify-center py-20 px-6 text-center", children: [e.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-[#fdf2f5] text-[#a53e5a]", children: e.jsx(ne, { size: 26, strokeWidth: 1.5 }) }), e.jsx("h3", { className: "mt-5 text-[18px] font-semibold text-[#091E42] tracking-[-0.18px]", children: l ? `No reviews in ${l.project_name} yet` : a ? "No reviews in this project yet" : "No systematic reviews yet" }), e.jsx("p", { className: "mt-2 max-w-[420px] text-[14px] leading-[1.5] text-[var(--text-tertiary)]", children: "Start a review to work through eligibility criteria, search strings, screening, and extraction \u2014 all in one workspace." }), e.jsxs(U, { type: "button", onClick: J, className: "mt-6 gap-2", children: [e.jsx(_e, { size: 16, strokeWidth: 2 }), "Start a new review"] })] }), ge = () => e.jsx("div", { className: "flex flex-col gap-2", children: [1, 2, 3, 4].map((t) => e.jsx("div", { className: "h-[72px] rounded-[8px] bg-[#F5F6F7] animate-pulse" }, t)) }), je = () => e.jsx("div", { className: "slr-runs-project-chips mb-5 -mx-4 overflow-x-auto overscroll-x-contain sm:-mx-6 md:mx-0", children: e.jsx("div", { className: "flex gap-2 px-4 sm:px-6 md:px-0 pb-1", children: u ? [1, 2, 3].map((t) => e.jsx("div", { className: "h-[30px] w-[100px] flex-shrink-0 rounded-full bg-[#F5F6F7] animate-pulse" }, t)) : e.jsxs(e.Fragment, { children: [e.jsxs("button", { type: "button", onClick: () => N?.(), className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors border ${a === null ? "bg-[#091E42] text-white border-[#091E42]" : "bg-white text-[#354764] border-[#DFE2E6] hover:bg-[#F5F6F7]"}`, children: [e.jsx(ne, { size: 12, strokeWidth: 1.5 }), "All"] }), c.map((t) => {
    const S = String(a) === String(t.id);
    return e.jsxs("button", { type: "button", onClick: () => A?.(t.id), className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors border ${S ? "bg-[#091E42] text-white border-[#091E42]" : "bg-white text-[#354764] border-[#DFE2E6] hover:bg-[#F5F6F7]"}`, children: [e.jsx(Le, { size: 12, strokeWidth: 1.5 }), e.jsx(V, { text: t.project_name, children: e.jsx("span", { className: "truncate max-w-[140px]", children: t.project_name }) })] }, t.id);
  })] }) }) });
  return e.jsxs("div", { className: "slr-runs-list min-w-0 flex-1 bg-white", children: [e.jsxs("div", { className: "slr-runs-content", children: [e.jsxs("div", { className: "slr-runs-heading", children: [e.jsxs("div", { className: "min-w-0", children: [e.jsx("h1", { children: ue }), me ? null : e.jsx("p", { children: he })] }), e.jsx(U, { type: "button", onClick: J, className: "slr-create-button", children: "Create review" })] }), m && je(), e.jsxs("div", { className: "slr-runs-search", children: [e.jsx("img", { src: it, alt: "" }), e.jsx("input", { ref: w, type: "search", "aria-label": "Search by question or project", placeholder: "Search by question or project", maxLength: lt, value: f, onChange: (t) => _(t.target.value) })] }), B ? ge() : z ? e.jsx("div", { role: "alert", className: "rounded-[8px] border border-red-100 bg-red-50 px-4 py-3 text-[13px] text-red-700", children: "Failed to load reviews. Please refresh and try again." }) : M.length === 0 && !pe ? fe() : M.length === 0 && !q ? e.jsx("div", { className: "rounded-[8px] border border-[#DFE2E6] bg-[#FAFBFB] px-4 py-8 text-center", children: e.jsxs("p", { className: "text-[14px] text-[var(--text-tertiary)]", children: ["No reviews matched", " ", e.jsxs("span", { className: "font-medium text-[#091E42]", children: ['"', h, '"'] }), "."] }) }) : e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "slr-run-rows", "aria-busy": q, children: M.map((t) => {
    const S = t.projectId ? n.get(String(t.projectId)) : null, we = G.findIndex((R) => R.id === t.currentStep) >= 0 ? Ze(t.currentStep) : "Review", ee = G.filter((R) => t.stepStatuses[R.id] === "completed").length, Q = !t.cancelled && t.stepStatuses.slr_writing === "completed", W = t.title || t.researchQuestion || "Untitled review", te = `${S ? `${S.project_name} \xB7 ` : ""}${t.paperCount.toLocaleString()} paper${t.paperCount === 1 ? "" : "s"} \xB7 ${dt(t.updatedAt)}`;
    return e.jsxs("div", { className: "slr-run-row group", children: [e.jsx(V, { text: e.jsxs(e.Fragment, { children: [e.jsx("span", { className: "block font-medium", children: W }), e.jsx("span", { className: "block", children: te })] }), children: e.jsxs("button", { type: "button", onClick: () => Y(t.runId), className: "slr-run-open", children: [e.jsxs("span", { className: "slr-run-info", children: [e.jsx("span", { className: "slr-run-title", children: W }), e.jsx("span", { className: "slr-run-meta", children: te })] }), Q || t.cancelled ? e.jsx("span", { className: "slr-run-stage", children: e.jsx("span", { className: `slr-run-status ${Q ? "slr-run-complete" : ""}`, children: Q ? "Complete" : "Stopped" }) }) : e.jsxs("span", { className: "slr-run-stage", children: [e.jsxs("span", { children: [ee, " of ", G.length, " done \xB7", " ", we, t.stepStatuses[t.currentStep] === "failed" ? " \xB7 Needs attention" : ""] }), e.jsx("span", { className: "slr-run-progress", "aria-hidden": "true", children: e.jsx("span", { style: { width: `${ee / G.length * 100}%` } }) })] })] }) }), e.jsxs(Je, { modal: false, onOpenChange: (R) => E((se) => R ? t.runId : se === t.runId ? null : se), children: [e.jsx(Ye, { asChild: true, children: e.jsx("button", { ref: (R) => {
      R ? i.current.set(t.runId, R) : i.current.delete(t.runId);
    }, type: "button", className: "slr-run-actions", "aria-label": `Review actions for ${W}`, children: e.jsx(Me, { size: 16 }) }) }), e.jsxs(et, { align: "end", className: "slr-theme slr-run-menu w-[248px] rounded-[8px] border-[var(--border-light)] p-2 shadow-[0_2.08px_8px_1px_rgba(0,77,167,0.10)]", children: [e.jsxs(ae, { onSelect: () => Y(t.runId), children: [e.jsx(Re, { size: 16, "aria-hidden": "true" }), "Open review"] }), e.jsx(tt, {}), e.jsxs(ae, { className: "slr-run-menu-delete", onSelect: () => {
      b.current = t.runId, P({ runId: t.runId, title: W });
    }, children: [e.jsx(le, { size: 16, "aria-hidden": "true" }), "Delete review"] })] })] })] }, t.runId);
  }) }), r && e.jsx("div", { className: "flex justify-center pt-3", children: e.jsx(U, { type: "button", variant: "outline", disabled: o, onClick: () => void y(), children: o ? "Loading\u2026" : `Show more (${Math.max(de - M.length, 0)} remaining)` }) })] })] }), e.jsx(Xe, { open: g !== null, title: "Delete review?", description: `\u201C${g?.title ?? ""}\u201D and its saved work will be permanently deleted. This cannot be undone.`, busy: k, onCancel: () => !k && P(null), onConfirm: () => void xe(), dialogProps: { onCloseAutoFocus: (t) => {
    const S = b.current;
    b.current = null;
    const H = S ? i.current.get(S) : void 0;
    t.preventDefault(), (H?.isConnected ? H : w.current)?.focus();
  } } })] });
}, ut = ({ initialProjectId: a }) => {
  const { projects: c, activeProject: p, createNewProject: u, editExistingProject: m, refreshProjects: N, switchProject: A, isLoading: L } = Ne(), { activeWorkspace: x } = Ce(), [C, f] = ie(), _ = $e(), { data: h = [], isLoading: T } = He(), g = s.useMemo(() => qe(h, "date"), [h]), P = s.useMemo(() => Ie(c, p?.id || null), [c, p?.id]), k = s.useMemo(() => h.length ? Qe(g).map((n) => c.find((l) => l.id === n.id) ?? { id: n.id, project_name: n.project_name, subject: n.subject ?? "", created_at: "" }) : P, [g, h.length, c, P]), [d, w] = s.useState(a || null);
  s.useEffect(() => {
    const n = C.get("projectId");
    w(n || null);
  }, [C]);
  const i = s.useCallback((n) => {
    w(n);
    const l = new URLSearchParams(C);
    n ? l.set("projectId", n) : l.delete("projectId"), f(l, { replace: true });
  }, [C, f]), b = s.useCallback(() => i(null), [i]), v = s.useCallback((n) => i(n), [i]), E = s.useCallback(async (n, l) => {
    const j = await u(n, l, false);
    j?.id && i(j.id);
  }, [u, i]), I = s.useCallback(async (n, l, j) => {
    await m(n, l, j);
  }, [m]), $ = s.useCallback(async (n, l) => {
    const j = x?.id;
    if (!j) return O.error("Select a workspace before deleting a library."), false;
    try {
      const F = await Pe(n, j, l);
      if (await N(), d === n && i(null), p?.id === n) {
        const D = Fe(F);
        D && A(D);
      }
      return O.success("Project deleted"), true;
    } catch (F) {
      return console.error("Failed to delete project", F), O.error(ke(F)), false;
    }
  }, [d, p?.id, x?.id, N, A, i]);
  return e.jsxs("div", { className: "flex min-h-0 w-full flex-col md:grid md:grid-cols-[auto_1fr]", children: [!_ && e.jsx(ot, { projects: P, workspaceId: x?.id ?? null, tree: g, activeProjectId: d, isLoadingProjects: L || !!x?.id && T, onShowAll: b, onFilterByProject: v, onCreateProject: E, onEditProject: I, onDeleteProject: $ }), e.jsx(pt, { activeProjectId: d, projects: k, workspaceId: x?.id ?? null, isLoadingProjects: L, showProjectChips: _, onShowAll: b, onFilterByProject: v })] });
};
function ws() {
  const [a] = ie(), c = oe(), { access: p, can: u } = Ee(), m = a.get("projectId");
  return p ? u("slr") ? e.jsxs("div", { className: "slr-theme min-h-full bg-white font-Geist", children: [e.jsx(re, {}), e.jsx(ut, { initialProjectId: m })] }) : e.jsx("div", { className: "slr-theme min-h-screen bg-[#f7f8fa] px-6 py-10", children: e.jsx("div", { className: "mx-auto max-w-[640px]", children: e.jsx("div", { className: "rounded-[10px] border border-[var(--border-light)] bg-white p-8 shadow-sm", children: e.jsxs("div", { className: "flex items-start gap-4", children: [e.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-[#fdf2f5] text-[#a53e5a]", children: e.jsx(Te, { size: 22 }) }), e.jsxs("div", { children: [e.jsx("p", { className: "text-[12px] font-semibold uppercase tracking-[0.08em] text-[#a53e5a]", children: "Pro, Research & Max feature" }), e.jsx("h1", { className: "mt-1 text-[26px] font-bold text-[var(--text-primary)]", children: "Systematic Review is available on Pro, Research, and Max" }), e.jsx("p", { className: "mt-2 max-w-[560px] text-[15px] leading-relaxed text-[var(--text-tertiary)]", children: "Run end-to-end systematic reviews with eligibility criteria, screening, extraction, and risk-of-bias scoring. Pro includes 2 reviews per month; Research and Max add unlimited reviews and human research support." }), e.jsxs("button", { type: "button", onClick: () => c("/pricing"), className: "mt-6 inline-flex items-center gap-2 rounded-[4px] bg-[#091e42] px-5 py-3 text-[14px] font-semibold text-white", children: ["See pricing", e.jsx(Ae, { size: 16 })] })] })] }) }) }) }) : e.jsxs("div", { className: "slr-theme min-h-full bg-white font-Geist", children: [e.jsx(re, {}), e.jsx("div", { className: "flex min-h-[60vh] items-center justify-center", children: e.jsx("div", { className: "h-6 w-6 animate-spin rounded-full border-2 border-[#DFE2E6] border-t-[#a53e5a]" }) })] });
}
export { ws as default };
