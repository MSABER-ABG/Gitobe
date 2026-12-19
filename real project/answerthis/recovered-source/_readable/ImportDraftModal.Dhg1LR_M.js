import { m as ge, c as he, hh as be, ar as je, b as ve, a as we, b3 as B, j as e, B as Ne, hi as ye, bP as De, bQ as ke, bR as Ee, bS as q, D as Pe, e as Se, hj as Te, hk as Ce, hl as _e, hm as Ie, gR as Fe, hn as Re, ho as Me, bT as Le, g as Be, hp as Oe, h as ze, aG as Ae, hq as Ge } from "./index.B4KJdnIm.js";
import { r, L as Ke, U as Qe, F as We, aJ as Xe, n as He, av as $e, X as Ue } from "./utils.B3KshGJL.js";
import { u as Ye, S as Je } from "./samples.Dmwvm71j.js";
import { u as Ve } from "./useMutation.BwVCi9gM.js";
import { P as Ze, a as qe, b as et } from "./popover.BQOmBcWv.js";
import { S as tt } from "./SearchableProjectList.JuYwrw7e.js";
import { u as st, f as at, a as rt } from "./useProjectTree.BauNg0-I.js";
import { u as ot } from "./useIsMobile.DBACiKZV.js";
import { d as nt, u as it, r as ct, a as ee } from "./draftImportActivity.B4F8Zqxu.js";
import { u as lt } from "./backStack.0vqtxsY3.js";
const D = "writer-home:new-document";
function O(o) {
  try {
    return o();
  } catch {
    return null;
  }
}
function Nt(o) {
  O(() => sessionStorage.setItem(D, o));
}
function yt() {
  return O(() => sessionStorage.getItem(D));
}
function dt(o) {
  O(() => {
    (!o || sessionStorage.getItem(D) === o) && sessionStorage.removeItem(D);
  });
}
const te = "Choose a project to import into first.";
function Dt({ isOpen: o, onClose: x, projectId: p, inline: z = false, inputId: se, onImportingChange: A, blankDocumentId: f, backCloses: ae = false }) {
  const k = ge(), E = he(), re = be(), g = ot(), G = g || window.matchMedia?.("(pointer: coarse)").matches === true, h = st(), K = at(h.data ?? []), { activeWorkspace: oe } = je(), P = oe?.id, b = p && rt(h.data ?? [], p)?.permission_level !== "view" ? p : void 0, j = ve({ queryKey: Ae.importDestination(P), queryFn: ({ signal: t }) => Ge(P, t), enabled: o && !b && !!P, staleTime: 0 }), [ne, Q] = r.useState(), [ie, S] = r.useState(false);
  r.useEffect(() => {
    o && Q(void 0);
  }, [o, p]);
  const T = b || !j.isSuccess || j.isFetching ? void 0 : j.data, l = ne ?? b ?? T?.id, ce = K.find((t) => t.id === l)?.project_name ?? (l && l === T?.id ? T.project_name : void 0) ?? (l ? "current project" : j.isFetching ? "Finding a project\u2026" : "Choose a project"), { user: le } = we(), d = nt(le?.id), v = r.useRef(d);
  v.current = d;
  const C = r.useRef(o);
  C.current = o;
  const u = r.useRef(0), m = r.useRef(true);
  r.useEffect(() => (m.current = true, () => {
    m.current = false;
  }), []);
  const W = r.useRef(null), w = r.useRef(false), [de, _] = r.useState(false), [X, c] = r.useState(null), [ue, I] = r.useState(false), [H, F] = r.useState(null);
  r.useEffect(() => (u.current += 1, F(null), c(null), I(false), () => {
    u.current += 1;
  }), [d, o, p]);
  const i = H?.scope === d ? H.id : void 0, a = it(d, i), $ = r.useRef(null), N = Ve({ mutationFn: ({ file: t, projectId: s, signal: L }) => _e(t, s, L), onSuccess: async (t, s) => {
    if (!s.signal?.aborted) {
      if ("operation_id" in t) {
        const L = ct(s.scope, { operationId: t.operation_id, fileName: s.file.name, projectId: s.projectId ?? null, createdAt: Date.now() });
        m.current && s.scope === v.current && s.opening === u.current && (I(!L), F({ scope: s.scope, id: t.operation_id }));
        return;
      }
      Ce(t.library_upload, t.imported_from || s.file.name, E, re, s.signal), await E.invalidateQueries({ predicate: ee }), m.current && C.current && s.scope === v.current && s.opening === u.current && !w.current && (x(), k(`/doc/${t.id}`), f && U(f));
    }
  }, onError: (t, s) => {
    s.signal?.aborted || m.current && s.scope === v.current && s.opening === u.current && (c(Te(t)), B("draft_import_failed"));
  } }), U = (t) => {
    dt(t), Ie(t).catch(() => false).then((s) => {
      s && (Fe("doc", [t]), E.invalidateQueries({ predicate: ee }));
    });
  }, pe = !!(i && !a.isError && a.data?.status !== "failed" && a.data?.status !== "completed"), n = N.isPending || pe, Y = r.useRef(null);
  r.useEffect(() => {
    a.data?.status !== "failed" || !i || Y.current === i || (Y.current = i, B("draft_import_failed"));
  }, [a.data?.status, i]), r.useEffect(() => {
    A?.(n);
  }, [n, A]), r.useEffect(() => {
    a.isError || a.isFetching || !a.isFetchedAfterMount || a.data?.status !== "completed" || !a.data.document || !i || $.current === i || ($.current = i, o && !w.current && (x(), k(`/doc/${a.data.document.id}`), f && U(f)));
  }, [a.data, a.isError, a.isFetching, a.isFetchedAfterMount, i, o, k, x, f]);
  const J = () => {
    c(te), S(true);
  }, R = (t) => {
    if (!d) {
      c("Sign in again before importing a draft.");
      return;
    }
    if (!l) {
      J();
      return;
    }
    const s = Re(t);
    if (s) {
      c(s);
      return;
    }
    c(null), I(false), F(null), w.current = false, B("draft_import_started", { at: Date.now() }), N.mutate({ file: t, scope: d, projectId: l, opening: u.current, signal: Me() });
  };
  Ye("import_dropzone", () => C.current && !n, R, () => c(Je));
  const fe = (t) => {
    if (t.preventDefault(), _(false), n) return;
    const s = t.dataTransfer.files?.[0];
    s && R(s);
  }, y = () => {
    w.current = n, c(null), x();
  };
  lt(ae && o, y);
  const me = g ? Le : Be, xe = g ? Oe : ze, V = e.jsxs(Ze, { open: ie, onOpenChange: S, children: [e.jsx(qe, { asChild: true, children: e.jsxs("button", { type: "button", disabled: n, "aria-label": "Choose import project", className: "flex min-w-0 items-center gap-2 self-start rounded-sm text-xs leading-normal tracking-[-0.12px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-950 disabled:opacity-60", children: [e.jsx("span", { className: "text-[#6B788E]", children: "Into " }), e.jsx("span", { className: "truncate font-medium text-black", children: ce }), e.jsx(He, { size: 12, className: "shrink-0 text-[var(--text-tertiary)]", "aria-hidden": true })] }) }), e.jsx(et, { className: "z-[100010] w-80 max-w-[90vw] p-0 font-Geist", align: "start", children: e.jsx(tt, { projects: K, selectedProjectId: l, loading: h.isLoading, emptyMessage: h.isError ? "Projects could not be loaded. Please try again." : "No writable projects available.", onSelect: (t) => {
    Q(t), S(false), c((s) => s === te ? null : s);
  } }) })] }), Z = e.jsxs("div", { className: "flex shrink-0 items-center gap-2 border-b border-[#DFE2E6] px-4 py-3 md:gap-4 md:px-6", children: [e.jsx($e, { size: 24, className: "shrink-0 text-[#141B34]", "aria-hidden": true }), e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-[7px]", children: [e.jsx(me, { className: "font-Geist text-base font-semibold leading-normal tracking-[-0.16px] text-black", children: "Import a draft" }), e.jsx(xe, { className: "sr-only", children: "Import a file into AI Writer and your project Library." }), V] }), e.jsx("button", { type: "button", "aria-label": "Close", onClick: y, className: "relative shrink-0 rounded-sm text-black before:absolute before:-inset-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-950", children: e.jsx(Ue, { size: 24, "aria-hidden": true }) })] }), M = e.jsxs("div", { className: "flex min-h-0 flex-col gap-[15px] overflow-y-auto px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-[15px] md:px-[25px] md:pb-4", children: [z && !b && V, e.jsx("button", { type: "button", disabled: n, "data-onboarding": n ? "import_progress" : "import_dropzone", "aria-label": G ? "Tap to browse your draft" : "Drag your draft here or browse your files", onClick: () => l ? W.current?.click() : J(), onDragOver: (t) => {
    t.preventDefault(), n || _(true);
  }, onDragLeave: () => _(false), onDrop: fe, className: `flex w-full flex-col items-center gap-4 rounded-lg border border-dashed px-6 py-10 text-center transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-950 ${de ? "border-brandMaroon bg-[var(--citation-pill-bg)]" : "border-[#DFE2E6] bg-[var(--bg-sidebar-hover)]"}`, children: n ? e.jsxs(e.Fragment, { children: [e.jsx(Ke, { size: 24, className: "animate-spin text-gray-600", "aria-hidden": true }), e.jsx("span", { role: "status", className: "text-sm font-semibold text-black", children: N.isPending ? "Uploading your draft\u2026" : "Importing your draft\u2026" }), e.jsx("span", { className: "max-w-[310px] text-xs leading-normal text-[var(--sidebar-text-secondary)]", children: N.isPending ? "Keep this page open until the upload finishes." : "Large papers can take a few minutes. You can close this window; the import will continue. Check its status in your document list." })] }) : e.jsxs(e.Fragment, { children: [e.jsx(Qe, { size: 24, className: "text-[#141B34]", "aria-hidden": true }), e.jsxs("span", { className: "flex flex-col gap-[7px]", children: [e.jsx("span", { className: "text-sm font-semibold leading-normal tracking-[-0.14px] text-black", children: G ? "Tap to browse your draft" : "Drag a draft here or click to browse" }), e.jsx("span", { className: "max-w-[310px] text-xs leading-normal text-[var(--sidebar-text-secondary)]", children: "PDF, DOCX, PPTX, TXT or Markdown \xB7 up to 25 MB" })] }), e.jsxs("span", { className: "flex items-center gap-1.5 text-xs font-medium leading-normal tracking-[-0.12px] text-brandMaroon", children: [e.jsx(We, { size: 16, "aria-hidden": true }), "Choose file"] })] }) }), X && e.jsx("p", { role: "alert", className: "font-Geist text-xs font-medium text-red-700", children: X }), a.data?.status === "failed" && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: a.data.message }), a.isError && e.jsxs("p", { role: "alert", className: "text-sm text-red-700", children: ["Status unavailable. Your import may still be running. Close this window and check its status in your document list.", " ", e.jsx(Ne, { type: "button", variant: "link", size: "sm", disabled: a.isFetching, onClick: () => void a.refetch(), className: "h-9 px-2 font-semibold text-red-700", children: "Check again" })] }), ue && e.jsx("p", { role: "alert", className: "text-sm text-red-700", children: "This browser cannot save import progress. Keep this page open until the import finishes." }), e.jsxs("div", { className: "flex items-start gap-2 text-xs leading-normal text-[var(--sidebar-text-secondary)]", children: [e.jsx(Xe, { size: 16, className: "shrink-0", "aria-hidden": true }), e.jsx("span", { children: "The original is also saved to this project\u2019s Library. Project sharing applies." })] }), e.jsx("input", { ref: W, id: se, type: "file", disabled: n, accept: ye.join(","), className: "hidden", onChange: (t) => {
    const s = t.target.files?.[0];
    t.target.value = "", s && R(s);
  } })] });
  return z ? e.jsx("div", { className: "font-Geist", children: M }) : g ? e.jsx(De, { open: o, onOpenChange: (t) => !t && y(), children: e.jsxs(ke, { overlayClassName: q, className: `${Ee} mx-auto mt-0 max-h-[85dvh] max-w-[480px] rounded-t-[16px] border-0 font-Geist`, children: [Z, M] }) }) : e.jsx(Pe, { open: o, onOpenChange: (t) => !t && y(), children: e.jsxs(Se, { showCloseButton: false, overlayClassName: q, className: "w-[calc(100vw-32px)] max-w-[596px] gap-0 overflow-hidden rounded-lg border-0 p-0 font-Geist shadow-tremor-dropdown", children: [Z, M] }) });
}
export { Dt as I, dt as f, yt as p, Nt as r };
