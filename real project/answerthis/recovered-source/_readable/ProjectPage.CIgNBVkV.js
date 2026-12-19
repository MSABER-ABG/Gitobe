import { aj as X, j as e, m as ve, u as ye, aA as we, av as Ne, a as Se, ar as ke, iF as Ce, A as y, h0 as Ae, a$ as Le, L as Y, lS as Ee } from "./index.B4KJdnIm.js";
import { r as s, S as Pe, L as w } from "./utils.B3KshGJL.js";
import { a as Fe } from "./onboardingSession.BvFeQ556.js";
import { L as J } from "./LibraryLoadError.BN_mXDSs.js";
import { S as Ie } from "./ShareResourceModal.iQGvo8fy.js";
import { e as Te, l as De, w as K, S as Ge } from "./homeCapabilityLauncher.Bo-m9vcu.js";
import { a as Me, L as _e, C as Re } from "./useComposerTemplates.CwTPkvko.js";
import { a as qe, A as Be } from "./actionTypes.D4vLSApb.js";
import { g as Qe } from "./documentService.BgLD9Uwk.js";
import "./vendor.GQQ2lcjK.js";
import "./PeopleAccessPanel.CZlhXjnU.js";
import "./textarea.BopR_LSz.js";
import "./emailAddress.DcAT7Wlu.js";
import "./differenceInCalendarDays.BiRA6S_K.js";
import "./getTimezoneOffsetInMilliseconds.Cpx-VEGC.js";
import "./dropdown-menu.CmGA4bIr.js";
import "./index.Bh2LZS88.js";
import "./floating-ui.react-dom.B3eOTRf6.js";
import "./floating-ui.dom.BdpzZI4y.js";
import "./select.DdhLulEy.js";
import "./index.D17hSi50.js";
import "./UserAvatar.CkM2VS6q.js";
import "./DeleteConfirm.0Ae5wQT-.js";
import "./backStack.0vqtxsY3.js";
import "./useIsMobile.DBACiKZV.js";
import "./chatHistoryApi.Bw5eBQ4K.js";
import "./useProjectTree.BauNg0-I.js";
import "./renameDocument.DYA4USLL.js";
import "./errorMessage.D3IjZyhn.js";
import "./SearchableProjectList.JuYwrw7e.js";
import "./contentAnalysisApi.C74ZkQJC.js";
import "./composerIcons.BHDq9tLM.js";
import "./maskIcon.wBCLiiiI.js";
import "./useMutation.BwVCi9gM.js";
import "./LibraryDropzoneBody.KdTyvwlC.js";
import "./methodology.CzNFBmmd.js";
import "./popover.BQOmBcWv.js";
import "./tabs.DU21cn_S.js";
import "./slrError.PIgShbWk.js";
import "./ClaudePlanCard.B-u-S8s_.js";
import "./copyText.Ci7iuZoE.js";
import "./settingsStyles.CoYZhVn6.js";
import "./scrollParent.BQNAKQjl.js";
import "./panelHighlights.DJRZwz_B.js";
import "./editorHtml.CLLzYUMV.js";
import "./index.Vcq4gwWv.js";
import "./upgrade.CEBFf6io.js";
import "./sheet.jU_FYtnh.js";
import "./fileTypes.D4vQD-0P.js";
import "./useFilterOpened.BskHtu0y.js";
import "./citationStyleControl.B-ISBTX3.js";
import "./CitationStylePicker.D6ya8x6E.js";
import "./useFileValidation.cxl3PcG9.js";
import "./droppedFiles.HFPDtP7U.js";
import "./LiteratureReview.CxiMXsYw.js";
import "./SeoComp.CgHGLwdi.js";
import "./logo.ZQSIlXFm.js";
import "./ConversationSkeleton.BMIce-Eg.js";
import "./Loading.DDMDTsiR.js";
import "./styles.Drr4TcpE.js";
import "./useAnswerStatus.CP18DZOo.js";
import "./piClientTelemetry.sEDFdrpr.js";
import "./queryTelemetry.Dmhl015F.js";
import "./ConnectionsPanel.DVl2e3Zl.js";
import "./ReaderAuthorize.Dutvh10t.js";
import "./MovePaperModal.BbVwGtd0.js";
import "./webPage.D4IMis4Z.js";
import "./writableProject.Co83Kjxc.js";
import "./CreateProjectPopup.pDt9cf7k.js";
import "./trialLandscapePaths.BPcwbbaK.js";
import "./slrPaths.e8HV5PGA.js";
import "./MaxJoyrideBase.DFtd8AXb.js";
import "./MaxOnboardingContext.Dtrw3FRA.js";
import "./queryStartupContext.CfeKJGun.js";
import "./useLatestFilterPresetDefault.Jn6OvOjE.js";
import "./SandboxClient.CwUUhfzt.js";
import "./useStagedUploads.DvHdP3ZQ.js";
import "./ContentAnalysisPanel.AdgOBwix.js";
import "./ShareDialog.DRPnFZBr.js";
import "./useCopiedFlag.2RwihcL0.js";
import "./documentAccess.BdmTk9vX.js";
import "./authoredBibliography.DvGhVVQ-.js";
import "./marked.esm.GpjnAP1l.js";
import "./documentExtensions.CkYHcqSz.js";
import "./index.CtSKYQ5H.js";
import "./index.Ctls2Ctb.js";
import "./csl.CViJECC5.js";
import "./groupStudyCitations.3Yf-BshB.js";
import "./AnswerFetcher.GHlkUSkt.js";
import "./index.TrdHsFTl.js";
import "./index.3_FMrBWD.js";
import "./citationLinkText.BpncadZ3.js";
const Ue = [{ id: "searches", label: "Searches" }, { id: "documents", label: "Documents" }, { id: "papers", label: "Papers" }];
async function We(r, o) {
  const c = await Ee({ type: "canvas", project_id: r, workspace_id: o, page: 1, limit: 5 }), d = (x) => x.itemType === "canvas";
  return { items: c.items.filter(d), hasMore: c.pagination.has_more };
}
const $e = () => {
  const { projectId: r } = X(), o = ve(), c = ye(), d = Te(), { projects: x, switchProject: N } = we(), { refreshSidebar: S, projects: Z } = Ne(), { user: k, isLoading: C } = Se(), { activeWorkspace: l } = ke(), [i, ee] = s.useState("searches"), [te, h] = s.useState(""), [f, se] = s.useState(false), [A, L] = s.useState("auto"), [E, P] = s.useState(null), F = Me(), [re, I] = s.useState("quick_qa"), T = (t) => {
    I(t), L(Be.find((a) => a.id === t)?.answerStyle ?? "auto");
  }, [D, G] = s.useState(false), M = c.state?.focusProjectComposer === true, _ = !C && !!k && !f;
  s.useEffect(() => {
    if (!M || !_) return;
    const t = requestAnimationFrame(De);
    return () => cancelAnimationFrame(t);
  }, [c.key, M, _]), s.useEffect(() => {
    r && N(r);
  }, [r, N]);
  const p = s.useMemo(() => x.find((t) => String(t.id) === String(r)) || null, [x, r]), [R, ae] = s.useState([]), [q, oe] = s.useState(0), [ie, B] = s.useState(false), [ne, Q] = s.useState(false), j = s.useCallback(async () => {
    if (r) try {
      B(true);
      const t = await Ce(r, { page: 1, per_page: 5, sort_order: "desc" }, l?.id);
      ae(t.papers || []), oe(t.pagination?.total ?? (t.papers || []).length), Q(false);
    } catch (t) {
      console.error("Error fetching library papers:", t), Q(true);
    } finally {
      B(false);
    }
  }, [r, l?.id]);
  s.useEffect(() => {
    j();
  }, [j]);
  const [g, le] = s.useState([]), [U, ce] = s.useState(0), [pe, W] = s.useState(false), [me, $] = s.useState(false);
  s.useEffect(() => {
    if (!r) return;
    let t = false;
    return (async () => {
      try {
        W(true), $(false);
        const n = await Qe(l?.id, r);
        if (t) return;
        ce(n.length), le(n.slice(0, 5));
      } catch (n) {
        console.error("Error fetching writer documents:", n), !t && Fe.isAxiosError(n) && n.response?.status === 403 && $(true);
      } finally {
        t || W(false);
      }
    })(), () => {
      t = true;
    };
  }, [r, l?.id]);
  const [b, z] = s.useState([]), [de, H] = s.useState(false), [xe, V] = s.useState(false), m = s.useCallback(async () => {
    if (r) try {
      H(true);
      const t = await We(r, l?.id);
      z(t.items), V(t.hasMore);
    } catch (t) {
      console.error("Error fetching project searches:", t), z([]), V(false);
    } finally {
      H(false);
    }
  }, [l?.id, r]);
  s.useEffect(() => {
    m();
  }, [m]);
  const O = s.useMemo(() => {
    const t = `/ask-answerthis?tab=library&projectId=${r}`;
    switch (i) {
      case "papers":
        return `${t}&view=papers`;
      case "documents":
        return K(r);
      case "searches":
      default:
        return `${t}&view=canvas`;
    }
  }, [i, r]), ue = s.useCallback((t) => t.itemType === "canvas" ? e.jsx("svg", { className: "w-5 h-5 text-[#626F86] shrink-0", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" }) }) : e.jsx("svg", { className: "w-5 h-5 text-[#626F86] shrink-0", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" }) }), []), he = s.useCallback((t) => t.itemType === "query" ? t.query_text : t.itemType === "canvas" ? t.canvas_name : t.itemType === "document" ? t.document_title : t.lastUserMessage, []), v = s.useCallback((t) => {
    const a = new Date(t);
    return a.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", " + a.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
  }, []), fe = s.useCallback((t) => {
    const a = t.itemType === "query" ? t.query_madeAt : t.itemType === "document" ? t.updated_at : t.created_at;
    return v(a);
  }, [v]), je = s.useCallback((t) => void d(t), [d]), ge = s.useCallback(async (t) => {
    const a = y.loading("Deleting...");
    try {
      await Ae(t), S(), await m(), y.success("Deleted successfully", { id: a });
    } catch (n) {
      console.error("Error deleting:", n), y.error("Failed to delete search", { id: a });
    }
  }, [m, S]), be = s.useCallback((t) => {
    h(t);
  }, []);
  if (C || !k) return e.jsx(Le, {});
  if (me) return e.jsx("div", { className: "flex min-h-screen items-center justify-center bg-white", children: e.jsx(J, { message: "This project isn't available. It may have been deleted, or you don't have access.", actionLabel: "Back to home", onRetry: () => o("/ask-answerthis?tab=home") }) });
  const u = p?.project_name || "Project";
  return e.jsxs("div", { className: "bg-white min-h-screen", children: [e.jsx("div", { className: "px-4 pb-20 pt-6 md:px-6 lg:px-[72px]", children: e.jsxs("div", { className: "w-full max-w-[878px] mx-auto pt-[10px]", children: [e.jsxs("div", { className: "mb-[24px] md:mb-[40px]", children: [e.jsxs(Y, { to: "/ask-answerthis?tab=home", className: "flex md:hidden items-center gap-2 font-['Geist',sans-serif] text-[14px] leading-[29px] text-[#505F79] hover:text-[#A53E5A] transition-colors", children: [e.jsx("span", { children: "\u2190" }), e.jsx("span", { children: "Back to home" })] }), e.jsxs("nav", { className: "hidden md:flex items-center gap-2 font-['Geist',sans-serif] text-[16px] leading-[29px]", children: [e.jsx(Y, { to: "/ask-answerthis?tab=home", className: "text-[#8993A4] hover:text-[#A53E5A] transition-colors", children: "Home" }), e.jsx("span", { className: "text-[#8993A4]", children: "/" }), e.jsx("span", { className: "text-[#091E42] font-medium", children: u })] }), e.jsxs("div", { className: "flex items-center justify-between mt-[16px]", children: [e.jsx("h1", { className: "m-0 font-['Geist',sans-serif] font-bold text-[20px] md:text-[24px] leading-[29px] text-[#091E42]", children: u }), e.jsx("div", { className: "flex items-center gap-2", children: p && !p.is_shared && e.jsxs("button", { onClick: () => G(true), className: "flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#091E42] border border-[#C2C7D0] rounded-lg hover:bg-[#F5F6F7] transition-colors", children: [e.jsx(Pe, { size: 16 }), e.jsx("span", { className: "hidden sm:inline", children: "Invite" })] }) })] })] }), e.jsx("div", { className: "w-full mt-[16px]", "data-capability-composer": true, hidden: f, children: e.jsx(_e, { showOnlySearchBar: true, onQueryChange: h, initialQuery: te, answerStyle: A, actionId: re, onActionChange: T, skill: E, onSkillChange: P, templates: F, hideModeSelector: true, onPromptSelect: be, isSendingQuery: f, onSendingQueryChange: se, onAnswerStyleChange: (t) => {
    t !== A && (I(qe(t)), L(t));
  }, projectId: r, belowComposer: e.jsx(Re, { skill: E, projectId: r, templates: F, onActionChange: T, onSkillChange: P, onPrompt: h }) }) }), e.jsxs("div", { className: "mt-16", children: [e.jsx("h2", { className: "font-['Geist',sans-serif] font-bold text-[18px] leading-[18px] text-[#091E42]", children: "Recent" }), e.jsx("div", { className: "flex items-center gap-1 border-b border-[#E8E8E8] mt-[24px] overflow-x-auto", children: Ue.map((t) => e.jsxs("button", { onClick: () => ee(t.id), className: `relative px-4 py-2.5 font-['Geist',sans-serif] text-[14px] font-medium transition-colors ${i === t.id ? "text-[#A53E5A]" : "text-[#626F86] hover:text-[#091E42]"}`, children: [t.label, i === t.id && e.jsx("span", { className: "absolute bottom-0 left-0 right-0 h-[2px] bg-[#A53E5A] rounded-t-full" })] }, t.id)) }), e.jsxs("div", { className: "flex items-center justify-between w-full mt-[24px] mb-[10px]", children: [e.jsx("span", { className: "font-['Geist',sans-serif] font-semibold text-[14px] leading-[21px] text-[#8993A4]", children: i === "documents" ? "Recent Documents" : i === "papers" ? "Recent Papers" : "Recent Searches" }), e.jsx("button", { onClick: () => o(O), className: "font-['Geist',sans-serif] font-semibold text-[14px] leading-[21px] text-[#A53E5A] hover:underline", children: "See all" })] }), i === "documents" ? pe ? e.jsx("div", { className: "flex items-center justify-center py-8", children: e.jsx(w, { className: "h-6 w-6 animate-spin text-brandMaroon" }) }) : g.length === 0 ? e.jsx("div", { className: "flex flex-col items-center justify-center py-12 gap-3", children: e.jsx("p", { className: "font-['Geist',sans-serif] text-[14px] text-[#626F86]", children: "No documents in this project" }) }) : e.jsxs("div", { className: "flex flex-col gap-0 w-full", children: [g.map((t) => e.jsxs("div", { className: "flex items-start w-full cursor-pointer group gap-3 py-[12px] mb-[24px] last:mb-0", onClick: () => o(`/doc/${t.id}`), children: [e.jsx("div", { className: "mt-[2px]", children: e.jsxs("svg", { className: "w-5 h-5 text-[#626F86] shrink-0", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: [e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" }), e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" })] }) }), e.jsxs("div", { className: "flex-1 flex flex-col gap-[16px] min-w-0", children: [e.jsx("p", { className: "font-['Geist',sans-serif] font-semibold text-[16px] leading-[24px] text-black line-clamp-2 group-hover:text-[#A53E5A] transition-colors break-words", children: t.title }), e.jsxs("div", { className: "flex items-center gap-[10px] flex-wrap", children: [e.jsx("span", { className: "font-['Geist',sans-serif] font-medium text-[14px] leading-[21px] text-[#505F79]", children: u }), e.jsx("span", { className: "w-[6px] h-[6px] rounded-full bg-[#505F79]" }), e.jsx("span", { className: "font-['Geist',sans-serif] font-medium text-[14px] leading-[21px] text-[#505F79]", children: v(t.created_at) })] })] })] }, t.id)), U > g.length && e.jsxs("button", { onClick: () => o(K(r)), className: "mt-2 w-full py-2.5 rounded-lg bg-[#A53E5A] text-white font-['Geist',sans-serif] font-semibold text-[14px] hover:bg-[#8C3049] transition-colors", children: ["View all ", U, " documents"] })] }) : i === "papers" ? ie ? e.jsx("div", { className: "flex items-center justify-center py-8", children: e.jsx(w, { className: "h-6 w-6 animate-spin text-brandMaroon" }) }) : ne ? e.jsx(J, { onRetry: () => void j() }) : R.length === 0 ? e.jsx("div", { className: "flex flex-col items-center justify-center py-12 gap-3", children: e.jsx("p", { className: "font-['Geist',sans-serif] text-[14px] text-[#626F86]", children: "No papers in this project" }) }) : e.jsxs("div", { className: "border border-[#E8E8E8] rounded-xl p-6", children: [e.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [e.jsx("svg", { className: "w-5 h-5 text-[#626F86] shrink-0", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" }) }), e.jsxs("span", { className: "font-['Geist',sans-serif] font-semibold text-[14px] text-[#091E42]", children: [q, " ", q === 1 ? "paper" : "papers", " in this project"] })] }), e.jsx("ul", { className: "list-disc list-inside mb-5 space-y-1.5", children: R.map((t) => e.jsx("li", { className: "font-['Geist',sans-serif] text-[14px] leading-[21px] text-[#505F79] truncate", children: t.title }, t.id)) }), e.jsx("button", { onClick: () => o(`/ask-answerthis?tab=library&view=papers&projectId=${r}`), className: "w-full py-2.5 rounded-lg bg-[#A53E5A] text-white font-['Geist',sans-serif] font-semibold text-[14px] hover:bg-[#8C3049] transition-colors", children: "View all papers in Library" })] }) : de && b.length === 0 ? e.jsx("div", { className: "flex items-center justify-center py-8", children: e.jsx(w, { className: "h-6 w-6 animate-spin text-brandMaroon" }) }) : b.length === 0 ? e.jsx("div", { className: "flex flex-col items-center justify-center py-12 gap-3", children: e.jsx("p", { className: "font-['Geist',sans-serif] text-[14px] text-[#626F86]", children: "No searches in this project" }) }) : e.jsxs("div", { className: "flex flex-col gap-0 w-full", children: [b.map((t) => e.jsxs("div", { className: "flex items-start w-full cursor-pointer group gap-3 py-[12px] mb-[24px] font-Geist last:mb-0", children: [e.jsx("div", { className: "mt-[2px]", children: ue(t) }), e.jsxs("div", { className: "flex-1 flex flex-col gap-[16px] min-w-0", onClick: () => je(t), children: [e.jsx("p", { className: "font-Geist text-[14px] font-medium leading-[20px] text-black line-clamp-2 group-hover:text-[#A53E5A] transition-colors break-words", children: he(t) }), e.jsxs("div", { className: "flex items-center gap-[10px] flex-wrap", children: [e.jsx("span", { className: "text-[12px] font-normal leading-[16px] text-[#505F79]", children: u }), e.jsx("span", { className: "w-[6px] h-[6px] rounded-full bg-[#505F79]" }), e.jsx("span", { className: "text-[12px] font-normal leading-[16px] text-[#505F79]", children: fe(t) })] })] }), e.jsx(Ge, { item: t, onDelete: ge, projects: Z, size: "md", onActionComplete: m })] }, t.canvas_id)), xe && e.jsx("div", { className: "flex items-center justify-center py-4", children: e.jsx("button", { onClick: () => o(O), className: "px-6 py-2.5 rounded-lg bg-[#A53E5A] text-white font-['Geist',sans-serif] font-semibold text-[14px] hover:bg-[#8C3049] disabled:opacity-50 disabled:cursor-not-allowed transition-colors", children: "View all searches in Library" }) })] })] })] }) }), D && p && e.jsx(Ie, { isOpen: D, onClose: () => G(false), resource: p, resourceType: "library" })] });
}, Es = () => {
  const { projectId: r } = X();
  return e.jsx($e, {}, r);
};
export { Es as default };
