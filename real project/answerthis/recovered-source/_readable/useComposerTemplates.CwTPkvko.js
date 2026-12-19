import { a as Se, j as e, d as xr, B as Ft, bh as yn, bi as jn, A as k, y as me, aA as ys, ar as wn, u as js, aB as hr, ao as fr, hX as kn, hY as Nn, m as Pt, hZ as Cn, h_ as Sn, h$ as Fn, b2 as Pn, i0 as An, i1 as En, i2 as _n, i3 as gr, i4 as Dn, i5 as br, i6 as Tn, i7 as Mn, i8 as Rn, av as In, h0 as Bn, aW as Ln, E as Vs, br as On, i9 as ds, ia as Wt, F as Ct, ib as zn, ic as $n, eG as Qs, eF as dt, a9 as Hn, b3 as xs, id as Ks, e0 as Ys, eI as qn, eJ as Gn, eK as Wn, ie as Un, ig as Vn, ih as Qn, ii as Kn, ij as Yn, d_ as Xn, d$ as Jn, ik as Zn, D as vr, e as yr, f as jr, g as wr, il as ea, b as ta, im as kr, c as sa, bG as hs, io as ra, ip as na, iq as aa, g$ as ia, dP as oa } from "./index.B4KJdnIm.js";
import { S as la, t as ca, M as da, a as fs, b as Nr, P as Cr, c as Sr, T as ua, u as pa } from "./contentAnalysisApi.C74ZkQJC.js";
import { a as Zt, U as Yt, i as qe, S as ae, s as ma, w as Fr } from "./upgrade.CEBFf6io.js";
import { r as n, br as xa, U as ha, b8 as fa, $ as gs, X as Re, F as Xt, a2 as es, d as rt, ak as Pr, L as ut, ag as Ar, aK as ga, bB as Xs, n as ba, aL as Js, bC as va, aO as ya, A as ja, o as wa, p as ka, bz as Na, bx as Ca, by as Sa, b6 as Fa, az as Pa } from "./utils.B3KshGJL.js";
import { S as Aa, a as Ea, c as _a, b as Da } from "./sheet.jU_FYtnh.js";
import { Q as tt, f as Ta, S as Er, g as Ma } from "./fileTypes.D4vQD-0P.js";
import { u as ws, O as Ra } from "./useFileValidation.cxl3PcG9.js";
import { e as _r } from "./droppedFiles.HFPDtP7U.js";
import { P as Ia } from "./LiteratureReview.CxiMXsYw.js";
import { S as Ba } from "./SeoComp.CgHGLwdi.js";
import { C as La } from "./ConversationSkeleton.BMIce-Eg.js";
import { L as Oa } from "./Loading.DDMDTsiR.js";
import { S as Zs, m as za, l as $a, n as Ha } from "./homeCapabilityLauncher.Bo-m9vcu.js";
import { e as qa, f as Ga } from "./ClaudePlanCard.B-u-S8s_.js";
import { L as Wa, s as Ua, a as Va, T as Qa, M as Ka, C as er, b as Ya, q as Xa, p as Ja, c as Za } from "./queryTelemetry.Dmhl015F.js";
import { D as Dr, a as Tr, b as Mr, c as St, f as ei, d as ti } from "./dropdown-menu.CmGA4bIr.js";
import { C as se } from "./composerIcons.BHDq9tLM.js";
import { A as Ee, a as tr } from "./actionTypes.D4vLSApb.js";
import { u as At } from "./useIsMobile.DBACiKZV.js";
import { p as si, C as ri, a as ni, b as ai, f as ii, c as oi, d as sr, R as li } from "./SearchableProjectList.JuYwrw7e.js";
import { c as ci, g as Rr } from "./writableProject.Co83Kjxc.js";
import { C as di, a as ui } from "./CreateProjectPopup.pDt9cf7k.js";
import { P as Ir, a as Br, b as Lr, c as pi } from "./popover.BQOmBcWv.js";
import { g as Or } from "./trialLandscapePaths.BPcwbbaK.js";
import { b as zr } from "./slrPaths.e8HV5PGA.js";
import { M as mi } from "./MaxJoyrideBase.DFtd8AXb.js";
import { u as xi } from "./MaxOnboardingContext.Dtrw3FRA.js";
import { q as rr } from "./queryStartupContext.CfeKJGun.js";
import { u as hi } from "./useLatestFilterPresetDefault.Jn6OvOjE.js";
import { n as fi, q as gi } from "./SandboxClient.CwUUhfzt.js";
import { u as bi } from "./useStagedUploads.DvHdP3ZQ.js";
import { C as vi } from "./ContentAnalysisPanel.AdgOBwix.js";
import { T as yi } from "./textarea.BopR_LSz.js";
import { s as ji } from "./scrollParent.BQNAKQjl.js";
import { b as wi, T as ki, a as Ni, c as Ci } from "./tabs.DU21cn_S.js";
import { D as Si } from "./DeleteConfirm.0Ae5wQT-.js";
import { S as Fi } from "./ShareDialog.DRPnFZBr.js";
import { S as Pi } from "./PeopleAccessPanel.CZlhXjnU.js";
import { u as us } from "./useMutation.BwVCi9gM.js";
import { M as Ut } from "./maskIcon.wBCLiiiI.js";
function Ai({ onFilesChange: t, show: r, reverseShow: i, files: a = [] }) {
  const { isPaid: l } = Se(), { validateFiles: f, maxFileSizeLabel: j } = ws(l, tt, 15), [w, S] = n.useState(0), [o, d] = n.useState(a), g = n.useRef(a), u = n.useRef(null);
  n.useEffect(() => {
    g.current = a, d(a);
  }, [a]), n.useEffect(() => {
    r || (S(0), u.current && (u.current.value = ""));
  }, [r]);
  const E = (x) => {
    g.current = x, d(x), t(x);
  }, h = (x) => {
    x.preventDefault(), x.stopPropagation();
  }, C = (x) => {
    x.preventDefault(), x.stopPropagation(), S((O) => O + 1);
  }, _ = (x) => {
    x.preventDefault(), x.stopPropagation(), S((O) => O - 1);
  }, q = async (x) => {
    x.preventDefault(), S(0);
    let O = [];
    if ("dataTransfer" in x) {
      let I;
      try {
        I = await _r(x.nativeEvent);
      } catch (_e) {
        console.error("Failed to read dropped files", _e), k.error("Could not read dropped files. Please try again.");
        return;
      }
      const { errors: z, hadFileItems: U, hadDirectories: F } = I;
      if (I.files.length === 0) {
        z.length > 0 ? k.error("Could not read dropped files. Please try again.") : (U || F) && k.error(F ? "No files found in the dropped folder." : "No files found in the dropped item.");
        return;
      }
      z.length > 0 && k.warning("Some dropped files could not be read."), O = I.files;
    } else x.currentTarget.files && (O = Array.from(x.currentTarget.files));
    const y = f(O, { existingFiles: g.current });
    y.length && E([...g.current, ...y]);
  };
  function G(x) {
    const O = x / 1024;
    return O < 1024 ? O.toFixed(1) + " KB" : (O / 1024).toFixed(1) + " MB";
  }
  const N = (x) => {
    const O = o.filter((y, I) => I !== x);
    E(O);
  }, Y = () => {
    const x = o.reduce((O, y) => O + y.size, 0);
    return G(x);
  };
  return e.jsx(Aa, { open: r, onOpenChange: (x) => {
    x || S(0), i();
  }, children: e.jsxs(Ea, { className: "w-full sm:max-w-lg flex flex-col h-full", children: [e.jsx(_a, { className: "border-b pb-6 mb-0 flex-shrink-0", children: e.jsxs("div", { className: "flex items-center justify-between", children: [e.jsxs("div", { className: "flex items-center gap-3", children: [e.jsx("div", { className: "h-10 w-10 rounded-full bg-[#A53E5A]/10 flex items-center justify-center", children: e.jsx(xa, { className: "h-5 w-5 text-[#A53E5A]" }) }), e.jsxs("div", { children: [e.jsx(Da, { className: "text-xl font-semibold text-gray-900", children: "Upload Documents" }), e.jsx("p", { className: "text-sm text-gray-500 mt-1", children: "Add documents, spreadsheets, and presentations to enhance your research" })] })] }), o.length > 0 && e.jsxs(xr, { variant: "secondary", className: "bg-[#A53E5A]/10 text-[#A53E5A] border-[#A53E5A]/20", children: [o.length, " file", o.length !== 1 ? "s" : ""] })] }) }), e.jsxs("div", { className: "flex-1 flex flex-col gap-6 py-6 overflow-y-auto min-h-0", children: [e.jsxs("div", { className: `relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer group flex-shrink-0 ${w > 0 ? "border-[#A53E5A] bg-[#A53E5A]/5 scale-[1.02]" : "border-gray-200 hover:border-[#A53E5A]/50 hover:bg-gray-50"}`, onDragOver: h, onDragEnter: C, onDragLeave: _, onDrop: q, onClick: () => u.current?.click(), children: [e.jsxs("div", { className: "flex flex-col items-center justify-center text-center", children: [e.jsx("div", { className: `relative mb-4 transition-all duration-300 ${w > 0 ? "scale-110" : "group-hover:scale-105"}`, children: e.jsx("div", { className: `h-16 w-16 rounded-full flex items-center justify-center transition-all duration-300 ${w > 0 ? "bg-[#A53E5A]/20" : "bg-gray-100 group-hover:bg-[#A53E5A]/10"}`, children: e.jsx(ha, { className: `h-8 w-8 transition-all duration-300 ${w > 0 ? "text-[#A53E5A]" : "text-gray-400 group-hover:text-[#A53E5A]"}` }) }) }), e.jsx("h3", { className: "text-lg font-semibold text-gray-900 mb-2", children: w > 0 ? "Drop files here" : o.length > 0 ? "Upload more documents" : "Drag & drop your files" }), e.jsx("p", { className: "text-sm text-gray-500 mb-4", children: o.length > 0 ? "Drag files here or click to browse" : "Or click to browse and select files" }), o.length === 0 && e.jsxs(Ft, { variant: "outline", className: "border-[#A53E5A] text-[#A53E5A] hover:bg-[#A53E5A] hover:text-white transition-all duration-200", onClick: (x) => {
    x.stopPropagation(), u.current?.click();
  }, children: [e.jsx(fa, { className: "h-4 w-4 mr-2" }), "Choose Files"] }), e.jsxs("div", { className: "mt-6 pt-4 border-t border-gray-100", children: [e.jsxs("div", { className: "flex items-center justify-center gap-4 text-xs text-gray-500", children: [e.jsxs("span", { className: "flex items-center gap-1", children: [e.jsx(gs, { className: "h-3 w-3" }), tt.description] }), e.jsx("span", { children: "\u2022" }), e.jsxs("span", { children: ["Max ", j, " per file"] })] }), !l && e.jsx("p", { className: "text-xs text-amber-600 mt-2 bg-amber-50 px-3 py-1 rounded-full inline-block", children: "\u2728 Upgrade to Pro for 100MB files" })] })] }), e.jsx("input", { ref: u, id: "fileInput", type: "file", multiple: true, className: "hidden", accept: tt.inputAccept, onChange: q })] }), o.length > 0 && e.jsxs("div", { className: "flex-1 flex flex-col min-h-0", children: [e.jsxs("div", { className: "flex items-center justify-between mb-4 flex-shrink-0", children: [e.jsxs("h4", { className: "text-sm font-semibold text-gray-900", children: ["Uploaded Files (", o.length, ")"] }), e.jsxs("div", { className: "text-xs text-gray-500", children: ["Total: ", Y()] })] }), e.jsx(yn, { className: "flex-1 border-gray-200 min-h-0", children: e.jsx(jn, { className: "p-0 h-full", children: e.jsx("div", { className: "h-full overflow-y-auto", children: e.jsx("div", { className: "space-y-1 p-2", children: o.map((x, O) => e.jsxs("div", { className: "group flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-transparent hover:border-gray-200", children: [e.jsxs("div", { className: "flex items-center gap-3 min-w-0 flex-1", children: [e.jsx("div", { className: "h-10 w-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0", children: e.jsx(gs, { className: "h-5 w-5 text-red-500" }) }), e.jsxs("div", { className: "min-w-0 flex-1", children: [e.jsx("p", { className: "text-sm font-medium text-gray-900 truncate", children: x.name }), e.jsx("p", { className: "text-xs text-gray-500", children: G(x.size) })] })] }), e.jsxs(Ft, { variant: "ghost", size: "icon", onClick: () => N(O), className: "h-8 w-8 text-gray-400 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-200 flex-shrink-0", children: [e.jsx(Re, { className: "h-4 w-4" }), e.jsxs("span", { className: "sr-only", children: ["Remove ", x.name] })] })] }, x.name + O)) }) }) }) })] })] }), o.length > 0 && e.jsxs("div", { className: "border-t pt-6 flex-shrink-0", children: [e.jsxs(Ft, { className: "w-full bg-[#A53E5A] hover:bg-[#A53E5A]/90 text-white h-12", onClick: i, children: ["Continue with ", o.length, " file", o.length !== 1 ? "s" : ""] }), e.jsx("p", { className: "text-xs text-gray-500 text-center mt-3", children: "Files ready for research. Click continue to proceed." })] })] }) });
}
const Ei = (t) => {
  switch (t.split(".").pop()?.toLowerCase()) {
    case "pdf":
      return { icon: e.jsx("svg", { className: "h-5 w-5", viewBox: "0 0 24 24", fill: "currentColor", children: e.jsx("path", { d: "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18.5,9H13V3.5L18.5,9M6,20V4H12V10H18V20H6Z" }) }), bgColor: "bg-red-50", iconColor: "text-red-600", borderColor: "border-red-200" };
    case "doc":
    case "docx":
      return { icon: e.jsx("svg", { className: "h-5 w-5", viewBox: "0 0 24 24", fill: "currentColor", children: e.jsx("path", { d: "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18.5,9H13V3.5L18.5,9M6,20V4H12V10H18V20H6Z" }) }), bgColor: "bg-blue-50", iconColor: "text-blue-600", borderColor: "border-blue-200" };
    case "csv":
    case "xlsx":
    case "xls":
    case "sav":
    case "dta":
      return { icon: e.jsx("svg", { className: "h-5 w-5", viewBox: "0 0 24 24", fill: "currentColor", children: e.jsx("path", { d: "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18.5,9H13V3.5L18.5,9M7,11H9V13H7V11M15,11H17V13H15V11M11,11H13V13H11V11M7,15H9V17H7V15M15,15H17V17H15V15M11,15H13V17H11V15Z" }) }), bgColor: "bg-green-50", iconColor: "text-green-600", borderColor: "border-green-200" };
    case "txt":
      return { icon: e.jsx(Xt, { className: "h-5 w-5" }), bgColor: "bg-gray-50", iconColor: "text-gray-600", borderColor: "border-gray-200" };
    default:
      return { icon: e.jsx(Xt, { className: "h-5 w-5" }), bgColor: "bg-gray-50", iconColor: "text-gray-600", borderColor: "border-gray-200" };
  }
}, _i = (t) => {
  if (t === 0) return "0 B";
  const r = 1024, i = ["B", "KB", "MB", "GB"], a = Math.floor(Math.log(t) / Math.log(r));
  return Math.round(t / Math.pow(r, a) * 100) / 100 + " " + i[a];
}, Di = ({ files: t, onRemoveFile: r, statusOf: i }) => t.length === 0 ? null : e.jsxs("div", { className: "mt-3 mb-2", children: [e.jsxs("h3", { className: "text-sm font-semibold text-gray-700 mb-3", children: ["Uploaded Files (", t.length, "):"] }), e.jsx("div", { className: "flex flex-wrap gap-3", children: t.map((a, l) => {
  const { icon: f, bgColor: j, iconColor: w, borderColor: S } = Ei(a.name), o = i?.(a);
  return e.jsxs("div", { className: `flex min-w-0 max-w-full items-center ${j} border ${S} rounded-lg px-3 py-2.5 hover:shadow-md transition-shadow duration-200`, children: [e.jsx("div", { className: `${w} mr-2 flex-shrink-0`, children: f }), e.jsxs("div", { className: "flex flex-col min-w-0 mr-3 max-w-xs", children: [e.jsx("span", { className: "text-sm font-medium text-gray-900 truncate max-w-[200px]", title: a.name, children: a.name }), e.jsxs("span", { className: "flex min-w-0 max-w-full flex-wrap items-start gap-2 text-xs text-gray-500", children: [_i(a.size), o && e.jsx(la, { status: o })] })] }), e.jsx("button", { onClick: () => r(l), className: "text-gray-400 hover:text-red-500 focus:outline-none flex-shrink-0 ml-auto transition-colors", "aria-label": `Remove ${a.name}`, children: e.jsx(Re, { size: 16 }) })] }, a.name + l);
}) })] }), Ti = "We couldn\u2019t read this file. Try a text PDF or a Word file.", $r = "We\u2019ll try again when you send.", Mi = `We couldn\u2019t get this file ready yet. ${$r}`, nr = { no_legible_text: "A scanned image with no text. Try a text PDF or a Word file.", empty_pdf: "This PDF is empty. Try a text PDF or a Word file.", encrypted_pdf: "This PDF is password-protected. Try an unlocked copy.", invalid_pdf: "This PDF looks damaged. Try another copy or a Word file.", source_projection: "We couldn\u2019t read all the text in this PDF. Try another copy.", invalid_office: "This Office file looks damaged. Save a new copy and try that.", invalid_ris: "We couldn\u2019t read this reference file. Export it again as RIS.", unsupported_file_type: "This file type isn\u2019t supported. Try a PDF or a Word file.", upload_too_large: "This file is too large. Try one under 100 MB.", image_limit: "This image is too large. Try a smaller one.", document_too_long: "This PDF is too long to read. Try a shorter copy.", document_too_large: "This document is too large to read. Split it into smaller files.", spreadsheet_too_large: "This spreadsheet is too large to read. Split it into smaller files." }, Ri = /* @__PURE__ */ new Set(["spreadsheet_too_large"]), ar = /\s*Reference: \S+/, ir = (t) => /[.!?]$/.test(t) ? t : `${t}.`;
function Ii({ code: t, message: r, retryable: i }) {
  return t && nr[t] && !i ? { unreadable: true, reason: (Ri.has(t) ? r?.replace(ar, "") : void 0) || nr[t], reference: r?.match(ar)?.[0].trim() } : t === "invalid_attachment" && r ? { unreadable: true, reason: r } : i ? { unreadable: false, reason: r ? `${ir(r)} ${$r}` : Mi } : r ? { unreadable: false, reason: ir(r) } : { unreadable: true, reason: Ti };
}
function Bi(t) {
  const r = t / 1024;
  return r < 1 ? `${t} B` : r < 1024 ? `${Math.round(r)} KB` : `${(r / 1024).toFixed(1)} MB`;
}
const ps = "text-[12px] leading-[1.2]";
function Li({ status: t, children: r }) {
  return t.phase === "ready" ? e.jsxs("span", { className: `${ps} flex items-center gap-1 text-[#03884C]`, children: [e.jsx(rt, { size: 16, "aria-hidden": true }), "Ready"] }) : t.phase === "error" ? e.jsxs("span", { className: `${ps} flex items-center gap-1 text-orange-700`, children: [e.jsx(Pr, { size: 16, className: "text-[var(--status-pending)]", "aria-hidden": true }), r] }) : e.jsxs("span", { className: `${ps} flex items-center gap-1 text-[var(--editor-meta)]`, children: [e.jsx(ut, { size: 16, className: "animate-spin", "aria-hidden": true }), t.phase === "uploading" ? "Uploading" : "Reading"] });
}
function Oi({ files: t, onAddFiles: r, onRemoveFile: i, statusOf: a, pdfOnly: l = false }) {
  const { can: f } = Se(), j = Zt(), { validateFiles: w } = ws(f("large_file_upload"), tt, 25, () => j(Yt.FileSize)), S = n.useRef(null), o = n.useRef(null), d = (u = null) => {
    o.current = u, S.current?.click();
  }, g = (u) => {
    const E = t.indexOf(o.current), h = w(Array.from(u.target.files ?? []), { pdfOnly: l, existingFiles: t.filter((C, _) => _ !== E) });
    u.target.value = "", h.length && (E >= 0 && i(E), r(h));
  };
  return t.length === 0 ? null : e.jsxs("section", { "aria-labelledby": "home-uploaded-files-title", className: "mt-10 flex flex-col gap-[39px] rounded-xl border border-[var(--sidebar-border)] bg-white p-4 font-Geist", children: [e.jsxs("div", { className: "flex items-center justify-between gap-3", children: [e.jsxs("h2", { id: "home-uploaded-files-title", className: "m-0 text-[14px] font-semibold leading-[1.5] text-[var(--sidebar-text-primary)]", children: ["Uploaded files (", t.length, ")"] }), e.jsxs("button", { type: "button", onClick: () => d(), className: "flex shrink-0 items-center gap-1 rounded text-[13px] font-medium leading-[1.2] text-[var(--editor-selected)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2", children: [e.jsx(es, { size: 16, "aria-hidden": true }), "Add files"] })] }), e.jsx("ul", { className: "m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2", children: t.map((u, E) => {
    const h = a(u), C = h?.phase === "error" ? Ii(h) : null;
    return e.jsxs("li", { className: `flex min-w-0 items-start justify-between gap-2 rounded-xl border p-3 ${C ? "border-[#F3D5B2] bg-[#FBF1E6]" : "border-[var(--sidebar-border)]"}`, children: [e.jsxs("div", { className: "flex min-w-0 flex-1 items-start gap-2", children: [e.jsx("span", { className: `flex size-8 shrink-0 items-center justify-center rounded text-[var(--sidebar-text-primary)] ${C ? "bg-white" : "bg-[var(--bg-sidebar-hover)]"}`, children: e.jsx(gs, { size: 16, "aria-hidden": true }) }), e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [e.jsx("p", { className: "m-0 text-[13px] font-medium leading-[1.5] text-[var(--sidebar-text-primary)] [overflow-wrap:anywhere]", children: u.name }), e.jsxs("div", { className: "flex flex-wrap items-center gap-1 text-[12px] leading-[1.5] text-[var(--editor-meta)]", role: "status", children: [e.jsx("span", { children: Bi(u.size) }), h && e.jsxs(e.Fragment, { children: [e.jsx("span", { "aria-hidden": true, children: "\xB7" }), e.jsx(Li, { status: h, children: C?.unreadable ? "Couldn\u2019t read" : "Not ready" })] })] }), C && e.jsxs("p", { className: "m-0 text-[12px] leading-[1.8] text-[var(--editor-selected)]", children: [C.reason, " ", e.jsx("button", { type: "button", onClick: () => d(u), className: "rounded font-medium underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]", children: "Try another file" }), C.reference && e.jsx("span", { className: "block text-[var(--editor-meta)] [overflow-wrap:anywhere]", children: C.reference })] })] })] }), e.jsx("button", { type: "button", onClick: () => i(E), "aria-label": `Remove ${u.name}`, className: "-m-1 shrink-0 rounded p-1 text-[var(--editor-selected)] hover:bg-[var(--bg-sidebar-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]", children: e.jsx(Re, { size: 16, "aria-hidden": true }) })] }, `${u.name}-${E}`);
  }) }), e.jsx("input", { ref: S, type: "file", multiple: true, hidden: true, accept: tt.inputAccept, onChange: g, "data-testid": "home-uploaded-files-input" })] });
}
const Kt = (t) => `${t} ${t === 1 ? "file" : "files"}`, zi = (t, r) => t === 0 ? "Creating your research canvas" : r === void 0 ? `Uploading and preparing ${Kt(t)}` : r < t ? `Uploaded ${r} of ${Kt(t)}` : `Attaching ${Kt(t)} to your question`, $i = ({ fileCount: t, uploaded: r }) => {
  const i = r !== void 0 && t > 0, a = i ? Math.min(r, t) : 0;
  return e.jsxs("main", { className: "min-h-screen-header bg-white px-6 py-10", children: [e.jsxs("div", { className: "mx-auto flex max-w-4xl items-center gap-3 font-Geist text-[var(--sidebar-text-secondary)]", role: "status", "aria-live": "polite", children: [e.jsx(ut, { "aria-hidden": "true", className: "h-5 w-5 shrink-0 animate-spin text-brandMaroon" }), e.jsxs("div", { className: "min-w-0 flex-1", children: [e.jsx("p", { className: "text-sm font-medium", children: zi(t, i ? a : void 0) }), e.jsx("p", { className: "text-xs text-[var(--text-tertiary)]", children: "Your research canvas will open as soon as the upload is attached." }), i && e.jsx("div", { role: "progressbar", "aria-label": "Files uploaded", "aria-valuemin": 0, "aria-valuemax": t, "aria-valuenow": a, "aria-valuetext": `${a} of ${Kt(t)} uploaded`, className: "mt-2 h-1 w-full max-w-[320px] overflow-hidden rounded-full bg-[var(--bg-tertiary)]", children: e.jsx("div", { className: "h-full rounded-full bg-[var(--accent-primary)] transition-[width] duration-300 motion-reduce:transition-none", style: { width: `${a / t * 100}%` } }) })] })] }), e.jsx(La, {})] });
};
function Hi({ icon: t, label: r, onRemove: i, tone: a, children: l, removeLabel: f, truncate: j = false }) {
  return e.jsxs("div", { title: r, className: me("flex min-w-0 max-w-full flex-none items-center gap-1 rounded-lg [@media(pointer:coarse)]:min-h-9", a === "neutral" ? "min-h-[30px] w-max min-w-[207px] border border-[var(--sidebar-border)] bg-[var(--bg-primary)] px-2 text-[var(--sidebar-text-primary)]" : "min-h-8 bg-[var(--citation-pill-bg)] pl-2 text-[var(--accent-primary)]", j && "flex-initial"), children: [t, e.jsx("span", { className: me("min-w-0 break-words py-1 font-Geist", a === "neutral" ? "text-[13px] font-semibold" : "text-xs font-medium", j && "truncate"), children: r }), l, e.jsx("button", { type: "button", onClick: i, "aria-label": f, className: me("flex shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] [@media(pointer:coarse)]:h-9 [@media(pointer:coarse)]:w-9", a === "neutral" ? "h-7 w-4 hover:bg-[var(--bg-hover)]" : "h-8 w-7 hover:bg-[var(--citation-pill-border)]"), children: e.jsx(Re, { size: 16, "aria-hidden": true }) })] });
}
function qi({ skill: t, onRemove: r, truncate: i }) {
  const { label: a, icon: l } = qe(t) ? { label: t.name, icon: Ar } : ae[t];
  return e.jsx(Hi, { label: a, tone: "accent", onRemove: r, removeLabel: `Remove ${a} skill`, truncate: i, icon: e.jsx(l, { size: 16, className: "shrink-0", "aria-hidden": true }) });
}
function or({ template: t, format: r, inRow: i }) {
  return e.jsxs("p", { className: me("flex items-center justify-end gap-1.5 font-Geist text-xs text-[var(--editor-meta)]", i ? "ml-auto min-w-0" : "border-t border-[var(--sidebar-border)] px-[15px] py-2"), children: [e.jsx(ga, { size: 16, "aria-hidden": "true", className: "shrink-0" }), ca(t, r)] });
}
const Gi = "shadow-[0px_0px_0px_0.173px_rgba(0,41,102,0.08),0px_0.693px_1.04px_0px_rgba(0,77,167,0.06)]", Hr = (t) => "flex items-center justify-center gap-[4px] px-[12px] py-[8px] rounded-full border font-['Geist',sans-serif] font-semibold text-[12px] leading-[1.5] tracking-[-0.12px] whitespace-nowrap transition-colors " + (t ? `bg-[#A53E5A] border-[#A53E5A] text-white ${Gi}` : "bg-transparent border-transparent text-[#505F79] hover:bg-[#F5F6F7] hover:text-[#091E42]"), Wi = ["quick_qa", "literature_review", "systematic_review", "presentation", "data_analysis", "research_gaps"], Ui = Wi.map((t) => Ee.find((r) => r.id === t)), lr = Ee.filter((t) => t.group === "tools");
function Vi({ selectedId: t, onSelect: r }) {
  const i = lr.find((l) => l.id === t), a = !!i;
  return e.jsxs(Dr, { children: [e.jsxs(Tr, { className: Hr(a), children: [e.jsx(se, { name: "groupItems", size: 16 }), i?.label ?? "Tools", e.jsx(se, { name: "chevronDown", size: 16 })] }), e.jsx(Mr, { align: "center", className: "min-w-[220px]", children: lr.map((l) => e.jsxs(St, { onSelect: () => r(l.id), className: `gap-2 font-['Geist',sans-serif] text-[13px] font-medium cursor-pointer ${t === l.id ? "bg-[#F6ECEF] text-[#A53E5A]" : "text-[#091E42]"}`, children: [e.jsx(se, { name: l.chipIcon, size: 16 }), l.label] }, l.id)) })] });
}
function Qi({ selectedId: t, onSelect: r }) {
  return e.jsxs("div", { id: "tour-answer-style", className: "hidden flex-wrap items-center justify-center gap-x-[2px] gap-y-1 md:flex xl:-mx-[90px] xl:flex-nowrap", children: [Ui.map((i) => {
    const a = t === i.id;
    return e.jsxs("button", { type: "button", onClick: () => r(i.id), className: Hr(a), children: [e.jsx(se, { name: i.chipIcon, size: 16 }), i.label] }, i.id);
  }), e.jsx(Vi, { selectedId: t, onSelect: r })] });
}
let bs = false, vs = false;
const Jt = /* @__PURE__ */ new Set(), cr = "none";
function Vt(t) {
  bs !== t && (bs = t, Jt.forEach((r) => r()));
}
function dr(t) {
  vs !== t && (vs = t, Jt.forEach((r) => r()));
}
function Ki(t) {
  return Jt.add(t), () => {
    Jt.delete(t);
  };
}
function ks() {
  return n.useSyncExternalStore(Ki, () => bs || vs);
}
const ms = "no-project", Yi = "Files and pasted text are saved in a project, so choose one to send your question.";
function Xi({ choosing: t = false, onChoiceEnd: r, focusComposer: i }) {
  const { projects: a, composerProject: l, isLoading: f, hasFetched: j, setComposerProject: w, createNewProject: S } = ys(), o = n.useMemo(() => a.filter(ci), [a]), { user: d } = Se(), { activeWorkspace: g } = wn(), u = js(), E = new URLSearchParams(u.search), C = hr(u.pathname) && (E.get("tab") ?? "home") === "home" && d?.id && g?.id ? `answerthis-home-project:${d.id}:${g.id}` : null, _ = n.useRef(null);
  n.useEffect(() => () => {
    _.current = null, Vt(false), dr(false);
  }, []);
  const q = E.get("projectId");
  n.useEffect(() => {
    if (!C || f || !j || q || _.current === C) return;
    if (_.current === null && l) {
      _.current = C;
      return;
    }
    let b;
    try {
      b = localStorage.getItem(C);
    } catch {
      return;
    }
    const W = b === cr, Q = W ? null : o.find((we) => String(we.id) === b) ?? null;
    (!b || W || Q) && (_.current = C), Vt(W), (Q?.id ?? null) !== (l?.id ?? null) && w(Q);
  }, [C, f, j, q, o, l, w]);
  const G = (b) => {
    if (C) {
      _.current = C;
      try {
        localStorage.setItem(C, b);
      } catch {
      }
    }
  }, N = (b) => {
    t && r?.(b);
  }, Y = (b) => {
    G(String(b.id)), Vt(false), w(b), N(true);
  }, [x, O] = n.useState(null);
  n.useEffect(() => {
    let b = true;
    return Rr().then((W) => {
      b && (O(W.project), dr(W.outsideProject));
    }).catch((W) => console.error("Could not load the default project:", W)), () => {
      b = false;
    };
  }, [o.length]);
  const y = ks() && !l, I = y ? null : l ?? x, [z, U] = n.useState(false), [F, _e] = n.useState(false);
  t !== F && (_e(t), t && U(true));
  const X = n.useRef(false), [fe, m] = n.useState(null), [J, de] = n.useState(false), De = n.useId(), nt = (b) => m((W) => ({ ...W, [b.target.name]: b.target.value })), at = async (b) => {
    if (b.preventDefault(), b.stopPropagation(), !(!fe || J)) {
      de(true);
      try {
        const W = await S(fe.title.trim(), ui(fe), false);
        W && (Y(W), m(null));
      } finally {
        de(false);
      }
    }
  }, ee = () => {
    G(cr), w(null), Vt(true), X.current = t, U(false), N(false);
  }, ge = (b) => {
    U(b), b || N(false);
  }, ie = (b) => {
    if (I?.id === b.id) return ee();
    X.current = t, Y(b), U(false);
  };
  return e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "flex min-w-0 items-center rounded-full border border-[var(--sidebar-border)] bg-[var(--bg-primary)]", children: e.jsxs(Ir, { open: z, onOpenChange: ge, children: [e.jsx(Br, { asChild: true, children: e.jsxs(Ft, { type: "button", variant: "ghost", "data-onboarding": "project_picker", "aria-label": I ? `${fr.entity.project}: ${I.project_name}. Change project` : y ? "No project. Change project" : "Select project", className: "h-6 min-w-0 gap-1 rounded-full px-2 font-Geist text-xs font-medium text-[var(--text-primary)]", children: [y ? e.jsx(Xs, { size: 16, "aria-hidden": true }) : e.jsx(se, { name: "folder", size: 16 }), e.jsx("span", { className: "max-w-[180px] truncate", children: I?.project_name ?? (y ? "No project" : "Select project") }), e.jsx(se, { name: "chevronDown", size: 14 })] }) }), e.jsxs(Lr, { align: "start", sideOffset: 8, onOpenAutoFocus: si, onEscapeKeyDown: () => {
    X.current = t;
  }, onCloseAutoFocus: (b) => {
    X.current && (X.current = false, b.preventDefault(), i?.());
  }, className: "flex max-h-[var(--radix-popover-content-available-height)] w-[240px] flex-col border-[var(--sidebar-border)] p-1.5 shadow-tremor-dropdown", children: [t && e.jsx("p", { id: De, className: "px-2 pb-1.5 pt-1 text-xs leading-[18px] text-[var(--text-secondary)]", children: Yi }), e.jsxs(ri, { label: "Search projects", "aria-describedby": t ? De : void 0, defaultValue: y && !t ? ms : String((y ? void 0 : I?.id) ?? o[0]?.id ?? ""), filter: (b, W, Q) => b === ms ? 0 : li(b, W, Q), className: "min-h-0 font-Geist", onKeyDown: (b) => {
    if (b.key !== "Enter" && b.key !== " ") return;
    const W = !!b.target.value;
    if (b.key === " " && W) return;
    const Q = b.currentTarget.querySelector('[cmdk-item][data-selected="true"]');
    W && Q?.getAttribute("aria-checked") === "true" ? (b.preventDefault(), U(false)) : b.key === " " && (b.preventDefault(), Q?.click());
  }, children: [e.jsx(ni, { placeholder: "Search projects", "aria-label": "Search projects", className: "h-9 text-xs" }), e.jsx(ai, { className: "max-h-[240px] min-h-0", children: f ? e.jsxs("div", { role: "status", className: "flex items-center gap-2 p-3 text-xs", children: [e.jsx(ut, { size: 14, className: "animate-spin", "aria-hidden": true }), "Loading projects\u2026"] }) : e.jsxs(e.Fragment, { children: [e.jsx(ii, { children: "No projects found." }), e.jsxs(oi, { children: [e.jsxs(sr, { value: ms, "aria-checked": y, disabled: t, onSelect: ee, className: "gap-2 text-xs", children: [e.jsx(Xs, { size: 16, "aria-hidden": true }), e.jsx("span", { className: "flex-1 truncate", children: "Don't work in a project" }), y && e.jsx(rt, { size: 14, "aria-hidden": true })] }), o.map((b) => e.jsxs(sr, { value: String(b.id), keywords: [b.project_name], "aria-checked": I?.id === b.id, onSelect: () => ie(b), className: "gap-2 text-xs", children: [e.jsx(se, { name: "folder", size: 16 }), e.jsx("span", { className: "flex-1 truncate", children: b.project_name }), I?.id === b.id && e.jsx(rt, { size: 14, "aria-hidden": true })] }, b.id))] })] }) })] }), e.jsx("div", { className: "shrink-0 border-t border-[var(--sidebar-action-border)] pt-1", children: e.jsxs(Ft, { type: "button", variant: "ghost", "data-onboarding": "project_new", className: "h-8 w-full justify-start gap-2 px-2 font-Geist text-xs font-normal", onClick: () => {
    U(false), m({ title: "", domain: "", projectId: "", otherDomain: "" });
  }, children: [e.jsx(es, { size: 14, "aria-hidden": true }), "New Project"] }) })] })] }) }), fe && e.jsx(di, { editMode: false, formData: fe, handleChange: nt, handleClick: () => {
    m(null), N(false);
  }, handleSubmit: at, isLoading: J })] });
}
const qr = n.createContext(null);
function ur({ papers: t, onRemove: r }) {
  return t.length === 0 ? null : e.jsx("div", { className: "mb-2 flex w-full flex-wrap gap-2", children: t.map((i) => e.jsxs("div", { className: "flex items-center gap-1.5 rounded-lg border border-[#DFE2E6] bg-[#F5F6F7] px-3 py-1.5", title: i.title, children: [e.jsx(se, { name: "archive", size: 14, className: "text-[#505F79]" }), e.jsx("span", { className: "max-w-[200px] truncate font-['Geist',sans-serif] text-[12px] text-[#505F79]", children: i.title }), e.jsx("button", { type: "button", onClick: () => r(i.id), className: "text-[#7A8699] hover:text-red-500", "aria-label": `Remove ${i.title}`, children: e.jsx(Re, { size: 12 }) })] }, i.id)) });
}
const je = { grayB200: "#6B788E", grayB900: "#091E42", borderGray: "#C2C7D0", dividerGray: "#DFE2E6", primary: "#A53E5A" };
function Ji() {
  const [t, r] = n.useState([]), [i, a] = n.useState({ isOpen: false, content: "", isViewMode: false });
  return { textBlocks: t, setTextBlocks: r, pastedContentModal: i, setPastedContentModal: a, handleLargePaste: (o) => {
    a({ isOpen: true, content: o, isViewMode: false });
  }, handleAcceptPastedContent: () => {
    const o = { content: i.content, filename: `text_block_${t.length + 1}` };
    r((d) => [...d, o]), a({ isOpen: false, content: "", isViewMode: false });
  }, handleCancelPastedContent: (o, d) => {
    const g = i.content, u = o + (o ? `
` : "") + g;
    a({ isOpen: false, content: "", isViewMode: false }), setTimeout(() => {
      d(u);
    }, 50);
  }, handleTextBlockClick: (o, d) => {
    a({ isOpen: true, content: o.content, isViewMode: true, filename: o.filename || `Text block ${d + 1}` });
  }, removeTextBlock: (o) => {
    r((d) => d.filter((g, u) => u !== o));
  } };
}
const pr = (t) => t.database?.length === 0 && t.researchPapersFilter?.length === 0;
function Zi(t, r, i) {
  const a = n.useRef(false), l = n.useRef(null);
  return n.useEffect(() => {
    if (t && !a.current) l.current = pr(r) ? null : { ..."database" in r ? { database: r.database } : {}, ..."researchPapersFilter" in r ? { researchPapersFilter: r.researchPapersFilter } : {} }, i((f) => ({ ...f, database: [], researchPapersFilter: [] }));
    else if (l.current && !pr(r)) l.current = null;
    else if (!t && a.current && l.current) {
      const f = l.current;
      l.current = null, i((j) => {
        const w = { ...j };
        return delete w.database, delete w.researchPapersFilter, { ...w, ...f };
      });
    }
    a.current = t;
  }, [t, r, i]), () => {
    l.current = null;
  };
}
const eo = ({ value: t, onChange: r, onUpgrade: i, home: a = false, hideLabelOnPhone: l, chatgptModel: f, claudeEnabled: j, claudeDisabledReason: w, claudePlan: S, selectedClaude: o, selectedOptions: d, hasDocumentContext: g, provider: u }) => {
  const { user: E, access: h } = Se();
  return n.useEffect(() => {
    E && (kn(t, E.level, h?.max_mode_available) || r(Nn));
  }, [E, t, r, h?.max_mode_available]), e.jsx(da, { acceptChatgptDefault: a, chatgptModel: f, claudeEnabled: j, claudeDisabledReason: w, claudePlan: S, selectedClaude: o, onClaudeChange: ({ model: C, effort: _ }) => r("normal", "claude", { claude_model: C, claude_effort: _ }), selectedOptions: d, hasDocumentContext: g, provider: u, value: t, onChange: r, triggerId: "tour-max-mode", onUpgrade: i, hideLabelOnPhone: l, triggerIcon: a && t === "normal" ? e.jsx(se, { name: "filter" }) : void 0 });
};
function to(t) {
  if (t === "simplified") return { headerText: "Explain a paper in plain language", placeholder: "Attach or @mention a paper to explain simply\u2026" };
  if (t === "grant") return { headerText: "Draft a research proposal", placeholder: "Describe your research proposal\u2019s aims, background and methods\u2026" };
}
const so = { "research-answer": "What research question should we answer?", "search-evidence": "What topic should the papers be about?", "research-plan": "Which topic should we find research gaps in?", "reading-sources": "What do you want to know about these papers?", "data-and-figures": "Upload a dataset and say what to analyze\u2026", "literature-review": "What topic should the literature review cover?", "academic-writing": "Say which section to write (introduction, methods, discussion) and its topic\u2026", "grant-and-protocol": "What should the research proposal be about?", "drug-discovery": "Name a target, compound or condition to research\u2026", presentations: "Enter a topic or attach a paper to turn into slides\u2026", documents: "Attach a file, or say what to convert to Word, PDF or LaTeX\u2026", citations: "Paste text or attach a draft to check its citations\u2026", "create-skill": "Describe the skill you want to create\u2026" }, ro = { "research-answer": ["Does intermittent fasting improve insulin sensitivity in adults?", "How effective is cognitive behavioral therapy for insomnia?", "What is the evidence that microplastics harm human health?"], "search-evidence": ["Papers on antidepressant non-response mechanisms", "Recent studies on long COVID persistence", "Clinical trials of fatigue treatments in multiple sclerosis"], "research-plan": ["Research gaps in gut microbiome studies of depression", "What is still unknown about long-term effects of e-cigarettes?", "Where is evidence thin on mental health apps for teenagers?"], "reading-sources": ["Summarize the main findings of these papers", "Compare the methods and sample sizes across these papers", "What limitations do the authors report?"], "data-and-figures": ["Extract sample sizes and effect sizes from RCTs of metformin in PCOS", "Chart HbA1c reductions reported across semaglutide trials", "Build a spreadsheet of LDL reductions in the major statin trials"], "literature-review": ["Literature review on CRISPR gene therapy clinical trials", "Review of machine learning applications in drug discovery", "Systematic analysis of renewable energy policy effectiveness"], "academic-writing": ["Write an introduction on microplastics in freshwater ecosystems", "Write a background section on nurse burnout interventions", "Draft an abstract for a review of sleep and teenage mental health"], "grant-and-protocol": ["Draft a proposal on AI screening for diabetic retinopathy", "Protocol for an RCT of exercise for knee osteoarthritis", "Grant proposal on soil carbon storage on smallholder farms"], "drug-discovery": ["Known inhibitors of KRAS G12C and their clinical status", "Drug repurposing candidates for idiopathic pulmonary fibrosis", "Is NLRP3 a viable target in Parkinson's disease?"], presentations: ["Create a presentation on the latest advances in mRNA vaccines", "Build a slide deck summarizing CRISPR gene editing applications", "Make a 10-slide talk on antibiotic resistance in hospitals"], documents: ["Write a one-page brief on GLP-1 drugs for obesity as a Word file", "Make a LaTeX table of the landmark SGLT2 inhibitor heart failure trials", "Write a two-page summary of CRISPR off-target effects as a PDF"], citations: ["Add citations to: Regular exercise lowers the risk of type 2 diabetes.", "Find sources for: Sleep loss impairs working memory.", "Format in APA: doi.org/10.1056/NEJMoa2034577"], "create-skill": ["A skill that rewrites an abstract in plain words", "A skill that checks a methods section for missing details", "A skill that turns papers into a one-page summary for my lab"] };
function no(t) {
  return t && !qe(t) ? so[t] : void 0;
}
function ao(t) {
  return t ? ro[t] : void 0;
}
const io = {};
function oo(t) {
  return io[t] || void 0;
}
function lo({ handleInputChange: t, handleSearch: r, query: i, filters: a, setFilters: l, onFiltersApplied: f, defaultFiltersStatus: j = "ready", onRetryFilterDefaults: w, onUploadPDFClick: S, hasUploadedFiles: o = false, isPro: d = false, onFilesDropped: g, uploadedFiles: u = [], onClick: E, disableFilterSidebar: h = false, onFilterButtonClick: C, onAnswerStyleChange: _, actionId: q, skill: G, onSkillChange: N, hideModeSelector: Y = false, placeholder: x, onActionChange: O, onPaperChatSubmit: y, onFileDropModeChange: I, defaultLibraryIds: z, belowComposer: U, templates: F }) {
  const _e = Pt(), X = js(), fe = Zt(), m = hr(X.pathname) && (new URLSearchParams(X.search).get("tab") ?? "home") === "home", J = m || Cn(X.pathname), de = At(), De = n.useId(), { isPaid: nt, can: at, access: ee, user: ge } = Se(), { projects: ie, activeProject: b, composerProject: W } = ys(), Q = ks() && m && !z?.length && !W, we = m ? z?.[0] ?? W?.id ?? (Q ? void 0 : b?.id) : b?.id, [xe, Fe] = n.useState(false), Ie = n.useRef(false), [Ge, Et] = n.useState(false), [We, _t] = n.useState(u.length);
  We !== u.length && (_t(u.length), Q && We === 0 && Fe(true));
  const Dt = (s) => {
    Fe(false), Et(s && Ie.current), Ie.current = false;
  }, [ss, Tt] = n.useState(() => q ?? tr(a.answerStyle)), [Pe, pt] = n.useState(G ?? null), te = N ? G ?? null : Pe, Ue = ma(te), Mt = n.useRef(G);
  Mt.current !== G && (Mt.current = G, N || pt(G ?? null));
  const Ve = (s) => {
    pt(s), N?.(s);
  }, it = n.useRef(null), be = n.useRef(null), [Be, Le] = n.useState(false), [B, Te] = n.useState(false), oe = q ?? ss, mt = Ee.find((s) => s.id === oe) ?? Ee[0], P = n.useMemo(() => {
    const s = m && no(te);
    return { ...mt, ...oe === "quick_qa" && m ? { placeholder: "Ask any research question", ...to(a.answerStyle) } : void 0, ...s ? { placeholder: s } : void 0 };
  }, [mt, oe, a.answerStyle, m, te]), Qe = m && !P.isParaphraseMode && P.id !== "trial_landscape" && !(P.id === "paper_chat" && y), { chatgptModel: xt, claudeEnabled: ot } = Sn(Qe ? ee : null), Ke = typeof te == "string" && ee?.claude_full_tools !== true ? "Your Claude plan can\u2019t use this built-in skill. Remove it or choose another model." : void 0, Oe = ot && !Ke ? ee?.claude_plan : void 0, [Ye, ht] = qa(ge?.id), { provider: Rt } = Ye, re = Qe ? Fn(Oe, Ye) : void 0, Xe = !!P.isFileDropMode;
  n.useEffect(() => {
    I?.(Xe);
  }, [Xe, I]);
  const [ve, Je] = n.useState(""), [Z, lt] = n.useState(""), [ze, It] = n.useState("academic"), [ft, Bt] = n.useState(50), [gt, bt] = n.useState(50), [Me, ct] = n.useState(false), Lt = n.useRef(null), [vt, Ot] = n.useState(null), [yt, jt] = n.useState(false), [$e, p] = n.useState(z ?? []), [A, H] = n.useState({ text: "", tags: [], addedProjectIds: [], addedPaperIds: [] });
  n.useEffect(() => {
    m && H((s) => s.text === i ? s : { text: i, tags: [], addedProjectIds: [], addedPaperIds: [] });
  }, [i, m]);
  const [$, L] = n.useState([]), [D, le] = n.useState([]), [ce, R] = n.useState(false), [ye, V] = n.useState(false), He = JSON.stringify(z), [ke, ue] = n.useState(He);
  ke !== He && (ue(He), p(z ?? []));
  const { textBlocks: pe, pastedContentModal: K, setPastedContentModal: rs, handleLargePaste: Kr, handleAcceptPastedContent: Yr, handleCancelPastedContent: Xr, handleTextBlockClick: Jr, removeTextBlock: Zr } = Ji(), { validateFiles: zt } = ws(m ? at("large_file_upload") : d || nt, tt, 25, m ? () => fe(Yt.FileSize) : void 0), en = Zi(!!($e.some((s) => !z?.includes(s)) || A.addedProjectIds.length || A.addedPaperIds.length || $.length || D.length), a, l), tn = (s) => ie.find((v) => String(v.id) === s)?.project_name || `Project ${s}`;
  n.useEffect(() => {
    Tt((s) => q || (Ee.find((v) => v.id === s)?.answerStyle === a.answerStyle ? s : tr(a.answerStyle)));
  }, [q, a.answerStyle]);
  const Cs = n.useCallback((s) => {
    s.preventDefault(), s.stopPropagation(), V(true);
  }, []), Ss = n.useCallback((s) => {
    s.preventDefault(), s.stopPropagation();
    const c = s.currentTarget.getBoundingClientRect(), v = s.clientX, T = s.clientY;
    (v < c.left || v > c.right || T < c.top || T > c.bottom) && V(false);
  }, []), Fs = n.useCallback((s) => {
    s.preventDefault(), s.stopPropagation();
  }, []), Ps = n.useCallback(async (s) => {
    s.preventDefault(), s.stopPropagation(), V(false);
    const c = s.currentTarget;
    let v;
    try {
      v = await _r(s.nativeEvent);
    } catch (et) {
      if (!c.isConnected) return;
      console.error("Failed to read dropped files", et), k.error("Could not read dropped files. Please try again.");
      return;
    }
    if (!c.isConnected) return;
    const { files: T, hadFileItems: Ne, hadDirectories: M, errors: ne } = v;
    if (T.length === 0) {
      ne.length > 0 ? k.error("Could not read dropped files. Please try again.") : (Ne || M) && k.error(M ? "No files found in the dropped folder." : "No files found in the dropped item.");
      return;
    }
    ne.length > 0 && k.warning("Some dropped files could not be read.");
    const Nt = P.isFileDropMode, Ae = zt(T, { pdfOnly: Nt, existingFiles: u });
    Ae.length !== 0 && (g ? g(Ae) : S && S(), k.success(`Added ${Ae.length} file${Ae.length > 1 ? "s" : ""} for upload`));
  }, [zt, g, S, P, u]), sn = n.useCallback((s) => {
    const c = Array.from(s.target.files || []);
    if (s.target.value = "", c.length === 0) return;
    const v = P.isFileDropMode, T = zt(c, { pdfOnly: v, existingFiles: u });
    T.length !== 0 && g && (g(T), k.success(`Added ${T.length} file${T.length > 1 ? "s" : ""}`));
  }, [zt, g, P, u]), ns = () => Lt.current?.click(), As = (s) => {
    L((c) => c.filter((v) => v.id !== s));
  }, $t = n.useRef(null);
  n.useEffect(() => {
    if (m) return Pn("example_picked", ({ box: s, text: c }) => {
      s === "composer" && (t({ target: { value: c } }), $t.current?.querySelector('[contenteditable="true"]')?.focus());
    });
  }, [m, t]);
  const rn = () => {
    const s = $t.current?.querySelector('[contenteditable="true"]');
    if (!s) return;
    s.focus();
    const c = window.getSelection();
    c?.selectAllChildren(s), c?.collapseToEnd();
  }, wt = (s) => {
    t({ target: { value: s } });
  }, nn = (s) => {
    H(s), s.text !== i && t({ target: { value: s.text } });
  }, an = (s) => {
    t({ target: { value: s } });
  }, on = () => {
    Xr(A.text || i, an);
  }, Es = () => {
    h && C ? C() : jt(true);
  }, Ht = P.showFilterButton && j === "loading", qt = P.showFilterButton && j === "unavailable", as = async (s, c) => {
    s.preventDefault();
    const v = c ?? (A.text || i);
    if (Qe && Rt === "chatgpt" && (!xt || F?.chosen || !await Ga(ge?.id, ee, Ye))) {
      k.error(F?.chosen ? An : En);
      return;
    }
    if (re && (F?.chosen || Oe?.status !== "connected" || !_n(Oe.models, re))) {
      k.error(Ke ?? "This Claude selection is unavailable for this question. Choose another model to send.");
      return;
    }
    if (Ht) return;
    if (qt) {
      w?.();
      return;
    }
    const T = $t.current?.querySelector("[data-prompt-blank]");
    if (F?.chosen && T) {
      k.error(`Fill in ${T.dataset.promptBlank} before sending.`), Ua(T);
      return;
    }
    if (P.id === "trial_landscape") {
      const Ce = v.trim();
      if (!Ce) {
        k.error("Enter an indication or intervention first.");
        return;
      }
      _e(Or(X.pathname) + "?query=" + encodeURIComponent(Ce));
      return;
    }
    const Ne = P.id === "paper_chat" && y;
    if (Q && (o || !Ne && pe.length > 0)) {
      Ie.current = true, Fe(true);
      return;
    }
    const M = Array.from(/* @__PURE__ */ new Set([...A.addedPaperIds || [], ...$.map((Ce) => Ce.id)]));
    if (Ne) {
      if (M.length === 0 && !o) {
        k.error("Please upload or select at least one paper first.");
        return;
      }
      const Ce = $.length > 0 || m ? v.trim() : "";
      await (Ce ? y(M, Ce) : y(M)) !== false && (Ve(null), F?.clear());
      return;
    }
    const ne = A.addedProjectIds || [], Nt = $e || [], Ae = D.map((Ce) => Ce.id), et = [.../* @__PURE__ */ new Set([...ne, ...Nt, ...Ae])], vn = !!z?.some((Ce) => !et.includes(Ce)), he = { ...Fr(a, te), addedProjectIds: et.length > 0 ? et : void 0, addedPaperIds: M.length > 0 ? M : void 0, addedDocumentIds: A.addedDocumentIds?.length ? A.addedDocumentIds : void 0, conversationFolderRemoved: vn || void 0 };
    delete he.provider, delete he.chatgpt_model, delete he.chatgpt_effort, delete he.claude_model, delete he.claude_effort, delete he.documentTemplate, F?.chosen && (he.documentTemplate = Nr(F.chosen.template, F.chosen.format)), Object.assign(he, gr(he));
    let ls = v;
    !ls.trim() && P.isFileDropMode && (ls = "Summarize and analyze the uploaded documents"), sessionStorage.setItem("last_query_filters", JSON.stringify(he)), l(he);
    const cs = xt || Oe || re ? { ...he, ...Ye } : he;
    re && (cs.claude_model = re.model, cs.claude_effort = re.effort), await r(ls, pe, cs) !== false && (Ve(null), F?.clear(), Ds(null));
  }, _s = () => {
    as({ preventDefault: () => {
    } });
  };
  n.useEffect(() => {
    !Ge || Q || (Et(false), _s());
  }, [Ge, Q]);
  const [ln, Ds] = n.useState(null), [Ts, Ms] = n.useState(null), cn = async (s) => {
    const c = ge ? oo(s) : void 0;
    if (c) {
      Ms(s);
      try {
        const T = await Tn(c);
        _e(Mn(T));
        return;
      } catch {
        Ms(null);
      }
    }
    Ds(s), wt(s), as({ preventDefault: () => {
    } }, s);
  }, dn = (s) => {
    if (!s.answerStyle) return;
    const c = s.answerStyle;
    l((v) => ({ ...v, answerStyle: c })), O || _?.(c);
  }, kt = (s, c = false) => {
    if (c || (be.current = null, Ve(null)), s.navigateTo) {
      _e(zr(X.pathname, we));
      return;
    }
    Tt(s.id), O?.(s.id), dn(s), Le(false);
  }, Rs = (s) => {
    const c = Ee.find((v) => v.id === s);
    c && kt(c);
  };
  n.useEffect(() => {
    const s = be.current;
    Ue === it.current && Ue && s && (oe !== s.action || a.answerStyle !== s.style) && (be.current = null, Ve(null));
  }, [oe, a.answerStyle]), n.useEffect(() => {
    if (it.current === Ue) return;
    if (it.current = Ue, !te) {
      const v = be.current;
      be.current = null, v?.reset && oe === v.action && a.answerStyle === v.style && kt(Ee.find((T) => T.id === "quick_qa"), true);
      return;
    }
    const s = qe(te) ? {} : ae[te], c = be.current;
    if (be.current = { action: oe, style: a.answerStyle, reset: false }, !s.actionId && c?.reset && oe === c.action && a.answerStyle === c.style) {
      const v = Ee.find((T) => T.id === "quick_qa");
      kt(v, true), be.current = { action: v.id, style: v.answerStyle ?? a.answerStyle, reset: false };
    }
    if (s.actionId) {
      const v = Ee.find((T) => T.id === s.actionId);
      kt(v, true), s.answerStyle && (l((T) => ({ ...T, answerStyle: s.answerStyle })), _?.(s.answerStyle)), be.current = { action: v.id, reset: true, style: s.answerStyle ?? v.answerStyle ?? a.answerStyle };
    }
  }, [Ue]);
  const Ze = n.useRef([]), is = F?.chosen?.template.id;
  n.useEffect(() => {
    const s = F?.chosen;
    if (!s) {
      Ze.current = [];
      return;
    }
    const c = i.trim() && !Ze.current.includes(i);
    if (Ze.current = fs(s.template), !c) {
      const v = Ze.current[0];
      wt(v), Ot({ prompt: v, blank: "topic" });
    }
  }, [is]);
  const os = u[0]?.name;
  n.useEffect(() => {
    if (!F?.chosen || !os || vt?.prompt !== fs(F.chosen.template)[1] || !i.includes("[document]")) return;
    const s = i.replace("[document]", () => os);
    Ze.current.includes(i) && Ze.current.push(s), wt(s);
  }, [os, i, vt, is]);
  const Is = () => {
    Ze.current.includes(i) && wt(""), F?.clear();
  }, Bs = P.showFilterButton;
  n.useEffect(() => {
    Bs || !F?.chosen || (Is(), F.closePanel());
  }, [Bs, is]);
  const Ls = pe.length > 0, Os = $e.length > 0, un = async () => {
    !ve.trim() || Me || (ct(true), lt(""), await Rn({ prompt: ve, style: ze, length: ft, variation: gt }, (s) => {
      lt(s.paraphrased_text), ct(false);
    }, (s) => {
      k.error(s), ct(false);
    }));
  }, pn = [{ label: "Academic", value: "academic", desc: "Scholarly tone" }, { label: "Fluent", value: "fluent", desc: "Natural flow" }, { label: "Formal", value: "formal", desc: "Professional" }, { label: "Creative", value: "creative", desc: "Expressive" }, { label: "Simple", value: "simple", desc: "Plain language" }], Gt = ve.trim() ? ve.trim().split(/\s+/).length : 0, mn = Z.trim() ? Z.trim().split(/\s+/).length : 0, xn = () => {
    const s = (M) => e.jsx("div", { className: "flex items-center gap-[2px] p-[3px] rounded-lg overflow-x-auto", style: { backgroundColor: "#F0F1F3" }, children: pn.map((ne) => e.jsx("button", { type: "button", onClick: () => It(ne.value), title: ne.desc, className: "relative px-3 py-[5px] text-[11.5px] font-semibold tracking-[-0.1px] rounded-md transition-all duration-200 whitespace-nowrap shrink-0", style: { fontFamily: "Geist, sans-serif", color: ze === ne.value ? "#fff" : "#626F86", backgroundColor: ze === ne.value ? "#7A2048" : "transparent", boxShadow: ze === ne.value ? "0 1px 4px rgba(122,32,72,0.3)" : "none" }, children: ne.label }, ne.value)) }), c = (M, ne, Nt, Ae) => e.jsxs("div", { className: m ? "flex flex-1 items-center gap-2 md:flex-none" : `flex items-center gap-2 ${Ae ? "flex-1" : ""}`, children: [e.jsx("span", { className: m ? "text-[11px] md:text-[10px] font-bold text-[var(--sidebar-text-muted)] uppercase tracking-[0.6px]" : `${Ae ? "text-[11px]" : "text-[10px]"} font-bold text-[#98A1B0] uppercase tracking-[0.6px]`, style: { fontFamily: "Geist, sans-serif" }, children: M }), e.jsx("input", { type: "range", min: 0, max: 100, value: ne, onChange: (et) => Nt(Number(et.target.value)), "aria-label": M === "Len" ? "Paraphrase length" : "Paraphrase variation", className: m ? "min-w-0 flex-1 md:flex-none md:w-14 h-[3px] rounded-full appearance-none cursor-pointer" : `${Ae ? "flex-1" : "w-14"} h-[3px] rounded-full appearance-none cursor-pointer`, style: { background: `linear-gradient(to right, #7A2048 0%, #7A2048 ${ne}%, #DFE2E6 ${ne}%, #DFE2E6 100%)` } })] }), v = (M) => e.jsx("button", { type: "button", onClick: un, disabled: !ve.trim() || Me, className: m ? "flex flex-1 md:flex-none items-center justify-center gap-2 px-5 py-[7px] rounded-lg text-[13px] font-bold tracking-[-0.1px] text-white transition-colors duration-200 disabled:opacity-35" : `${M ? "w-full" : ""} flex items-center justify-center gap-2 ${M ? "py-[11px]" : "px-5 py-[7px]"} rounded-xl text-[13px] font-bold tracking-[-0.1px] text-white transition-all duration-200 disabled:opacity-35`, style: { fontFamily: "Geist, sans-serif", background: Me ? "#7A2048" : "linear-gradient(135deg, #8B2252 0%, #6B1A3E 100%)", boxShadow: !ve.trim() || Me ? "none" : "0 3px 12px rgba(107,26,62,0.25)" }, children: Me ? e.jsxs(e.Fragment, { children: [e.jsx(ut, { size: 14, className: "animate-spin" }), "Rephrasing..."] }) : e.jsxs(e.Fragment, { children: ["Rephrase", e.jsx(ja, { size: 14, strokeWidth: 2.5 })] }) }), T = (M) => ve.trim() || Z ? e.jsxs("button", { type: "button", onClick: () => {
      Je(""), lt("");
    }, className: m ? "flex items-center justify-center gap-1.5 px-3 py-[7px] rounded-lg text-[12.5px] font-semibold tracking-[-0.1px] transition-colors duration-200" : `flex items-center justify-center gap-1.5 ${M ? "w-[38px] h-[38px]" : "px-3 py-[7px]"} rounded-xl text-[12.5px] font-semibold tracking-[-0.1px] transition-all duration-200 active:scale-95`, style: { fontFamily: "Geist, sans-serif", color: "#626F86", border: "1px solid #DFE2E6", backgroundColor: "#FAFBFC" }, children: [e.jsx(Re, { size: M ? 14 : 12, strokeWidth: 2.5 }), !M && e.jsx("span", { children: "Clear" })] }) : null, Ne = (M) => Z || Me ? e.jsxs("div", { className: `flex-1 flex flex-col min-h-0 overflow-y-auto relative ${M ? "rounded-xl mx-3 mb-3 mt-1" : ""}`, style: { background: "linear-gradient(180deg, #FBF7F9 0%, #F9F5F7 100%)", borderTop: M ? "none" : "1px solid #F0E4EA", border: M ? "1px solid #F0E4EA" : void 0 }, children: [e.jsx("div", { className: `absolute left-0 top-0 bottom-0 w-[3px] ${M ? "rounded-l-xl" : ""}`, style: { background: "linear-gradient(180deg, #8B2252 0%, #C46B8F 100%)" } }), e.jsxs("div", { className: m ? "flex items-center justify-between pl-4 pr-3 pt-3 pb-1 md:pl-6 md:pr-5" : `flex items-center justify-between ${M ? "pl-4 pr-3 pt-3" : "pl-6 pr-5 pt-3"} pb-1`, children: [e.jsx("span", { className: "text-[10.5px] font-bold uppercase tracking-[1px] text-[#A6707F]", style: { fontFamily: "Geist, sans-serif" }, children: "Rephrased" }), Z && e.jsxs("div", { className: "flex items-center gap-1", children: [e.jsxs("span", { className: "text-[10.5px] tabular-nums text-[#C4A0AD] font-medium mr-0.5", style: { fontFamily: "Geist, sans-serif" }, children: [mn, " words"] }), e.jsx("button", { type: "button", title: "Use as new input", onClick: () => {
      Je(Z), lt("");
    }, className: m ? "p-1.5 md:p-1 rounded-lg hover:bg-[#F0E4EA] active:bg-[#E8D5DD] transition-colors" : `${M ? "p-1.5" : "p-1"} rounded-lg hover:bg-[#F0E4EA] active:bg-[#E8D5DD] transition-colors`, children: e.jsx(Js, { size: m || M ? 14 : 12, className: "text-[#A6707F]" }) }), e.jsx("button", { type: "button", title: "Copy to clipboard", onClick: () => {
      navigator.clipboard.writeText(Z), k.success("Copied!");
    }, className: m ? "p-1.5 md:p-1 rounded-lg hover:bg-[#F0E4EA] active:bg-[#E8D5DD] transition-colors" : `${M ? "p-1.5" : "p-1"} rounded-lg hover:bg-[#F0E4EA] active:bg-[#E8D5DD] transition-colors`, children: e.jsx(wa, { size: m || M ? 14 : 12, className: "text-[#A6707F]" }) })] })] }), e.jsx("div", { className: m ? "flex-1 pl-4 pr-3 pb-3 pt-1 md:pl-6 md:pr-5 md:pb-4" : `flex-1 ${M ? "pl-4 pr-3 pb-3" : "pl-6 pr-5 pb-4"} pt-1`, children: Z ? e.jsx("p", { className: m ? "text-sm md:text-[14.5px] leading-[1.75] whitespace-pre-wrap" : `${M ? "text-[14px]" : "text-[14.5px]"} leading-[1.75] whitespace-pre-wrap`, style: { fontFamily: "Geist, sans-serif", color: "#1A2332" }, children: Z }) : e.jsxs("div", { className: "flex items-center gap-2 py-2", children: [e.jsx(ut, { size: 14, className: "animate-spin text-[#8B2252]" }), e.jsx("span", { className: "text-[12px] text-[#A6707F]", style: { fontFamily: "Geist, sans-serif" }, children: "Generating..." })] }) })] }) : null;
    return !m && de ? e.jsxs("div", { className: "flex flex-col pb-1", children: [e.jsx("div", { className: "px-3 pt-3 pb-2", children: s() }), e.jsxs("div", { className: "flex items-center gap-4 px-4 pb-2", children: [c("Len", ft, Bt, true), c("Var", gt, bt, true)] }), e.jsx("div", { className: "px-3", children: e.jsx("textarea", { value: ve, onChange: (M) => Je(M.target.value), placeholder: "Paste or type text to rephrase...", className: "w-full px-3 pb-2 pt-2.5 text-[14.5px] leading-[1.75] resize-none focus:outline-none placeholder:text-[#BFC5CF] rounded-xl", style: { fontFamily: "Geist, sans-serif", color: "#1A2332", minHeight: Z ? "72px" : "110px", backgroundColor: "#F8F9FA", border: "1px solid #EBEDF0" } }) }), e.jsxs("div", { className: "flex items-center gap-2 px-3 py-2.5", children: [e.jsx("div", { className: "flex-1", children: v(true) }), T(true), Gt > 0 && e.jsxs("span", { className: "text-[11px] tabular-nums text-[#B0B8C4] font-medium shrink-0", style: { fontFamily: "Geist, sans-serif" }, children: [Gt, "w"] })] }), Ne(true)] }) : e.jsxs("div", { className: "flex-1 flex flex-col overflow-hidden h-full", children: [e.jsxs("div", { className: m ? "flex flex-col items-stretch justify-between gap-2 border-b px-3 py-2.5 md:flex-row md:flex-wrap md:items-center md:px-5" : "flex items-center justify-between px-5 py-2.5 border-b flex-wrap gap-y-2", style: { borderColor: "#EBEDF0", backgroundColor: "#FAFBFC" }, children: [s(), e.jsxs("div", { className: m ? "flex items-center justify-between gap-4" : "flex items-center gap-4", children: [c("Len", ft, Bt), c("Var", gt, bt)] })] }), e.jsxs("div", { className: "flex-1 flex flex-col min-h-0", children: [e.jsxs("div", { className: "flex flex-col relative", style: { flex: Z ? "0 0 auto" : "1 1 0%" }, children: [e.jsx("textarea", { value: ve, onChange: (M) => Je(M.target.value), placeholder: "Paste or type text to rephrase...", className: m ? "w-full px-3 pb-2 pt-3 md:px-5 text-[14.5px] leading-[1.75] resize-none focus:outline-none placeholder:text-[var(--text-placeholder)]" : "w-full px-5 pb-2 pt-3 text-[14.5px] leading-[1.75] resize-none focus:outline-none placeholder:text-[#BFC5CF]", style: { fontFamily: "Geist, sans-serif", color: "#1A2332", minHeight: Z ? "80px" : "120px", maxHeight: Z ? "120px" : "100%", flex: Z ? "none" : "1" } }), e.jsxs("div", { className: m ? "flex items-center gap-2 px-3 py-2.5 md:px-5" : "flex items-center gap-2 px-5 py-2.5", style: { borderTop: "1px solid #EBEDF0" }, children: [v(), T(), e.jsx("span", { className: "ml-auto text-[11px] tabular-nums text-[#B0B8C4] font-medium", style: { fontFamily: "Geist, sans-serif" }, children: Gt > 0 ? `${Gt} words` : "" })] })] }), Ne()] })] });
  }, zs = (s = false) => e.jsxs("div", { "data-composer-focus": s ? void 0 : true, tabIndex: s ? void 0 : -1, "aria-label": P.headerText, className: s ? "flex flex-col px-[15px] pb-2" : "flex-1 flex flex-col px-6 py-8", onDragEnter: s ? void 0 : Cs, onDragLeave: s ? void 0 : Ss, onDragOver: s ? void 0 : Fs, onDrop: s ? void 0 : Ps, children: [e.jsx(ur, { papers: $, onRemove: As }), e.jsx("div", { className: "flex w-full flex-1 items-center justify-center", children: ye ? e.jsx("div", { className: "w-full h-full flex items-center justify-center rounded-lg border-2 border-dashed border-blue-400 bg-blue-50/50", children: e.jsxs("div", { className: s ? "flex items-center gap-2 py-3" : "text-center", children: [e.jsx("img", { src: "/img/searchbar/upload.svg", alt: "Upload", className: s ? "w-5 h-5" : "w-10 h-10 mx-auto mb-2" }), e.jsx("p", { className: "text-sm font-medium text-blue-600", children: "Drop PDFs here" })] }) }) : o ? e.jsxs("div", { className: s ? "w-full rounded-lg border flex flex-row gap-2 items-center justify-center py-3 cursor-pointer transition-colors hover:bg-[#FAFBFC]" : "w-full rounded-lg border flex flex-col items-center justify-center py-10 cursor-pointer transition-colors hover:bg-[#FAFBFC]", style: { borderColor: je.primary }, onClick: ns, children: [e.jsx("div", { className: s ? "w-6 h-6 rounded-full flex items-center justify-center" : "w-10 h-10 rounded-full flex items-center justify-center mb-3", style: { backgroundColor: "#F6ECEF" }, children: e.jsx(rt, { size: s ? 16 : 20, style: { color: je.primary } }) }), e.jsx("p", { className: "text-[14px] font-semibold", style: { color: je.grayB900, fontFamily: "Geist, sans-serif" }, children: "PDFs uploaded" }), e.jsxs("p", { className: s ? "text-[12px]" : "text-[12px] mt-1", style: { color: je.grayB200, fontFamily: "Geist, sans-serif" }, children: ["Drop more or", " ", e.jsx("span", { style: { color: je.primary }, className: "underline", children: "browse" }), " ", "to add"] })] }) : e.jsxs("div", { className: s ? "w-full rounded-lg border-2 border-dashed flex flex-row gap-2 items-center justify-center py-3 cursor-pointer transition-colors hover:bg-[#FAFBFC]" : "w-full rounded-lg border-2 border-dashed flex flex-col items-center justify-center py-10 cursor-pointer transition-colors hover:bg-[#FAFBFC]", style: { borderColor: je.borderGray }, onClick: ns, children: [e.jsx("img", { src: "/img/searchbar/upload.svg", alt: "Upload", className: s ? "w-5 h-5 opacity-60" : "w-8 h-8 mb-3 opacity-60" }), e.jsxs("p", { className: "text-[14px] font-semibold", style: { color: je.grayB900, fontFamily: "Geist, sans-serif" }, children: ["Drop PDFs here or", " ", e.jsx("span", { style: { color: je.primary }, className: "underline", children: "browse" })] })] }) })] }), $s = () => {
    const s = m && te ? qe(te) ? [] : ao(te) : P.suggestions;
    return !s?.length || i.trim() && !(m && i === ln) || m && F?.panelOpen ? null : m ? F?.chosen || !Xe && (o || $.length) || Ls || D.length ? null : e.jsxs("div", { className: "overflow-hidden rounded-[12px] border border-[#EBEDF0] bg-[var(--bg-primary)] font-Geist", children: [e.jsx("p", { className: "m-0 border-b border-[#EBEDF0] px-[18px] py-[11px] text-[12px] font-medium leading-[1.5] text-[#6B788E]", children: "Examples. Click one and it starts straight away" }), s.map((c) => e.jsxs("button", { type: "button", disabled: Ht || Ts !== null, onClick: () => cn(c), className: "flex min-h-[43px] w-full items-center justify-between gap-3 border-b border-[#EBEDF0] py-[9px] pl-4 pr-[23px] text-left transition-colors last:border-b-0 [@media(hover:hover)]:hover:bg-[var(--bg-hover)]", children: [e.jsx("span", { className: "min-w-0 text-[13px] leading-[1.5] text-[#091E42]", children: c }), e.jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[13px] font-medium leading-[1.2] text-[#15294B]", children: [Ts === c ? "Opening\u2026" : "Run", e.jsx(ya, { size: 16, "aria-hidden": true })] })] }, c))] }) : e.jsxs("div", { className: "flex flex-col gap-[8px]", children: [e.jsx("span", { className: "text-[11px] md:text-[12px] font-semibold tracking-[-0.12px] leading-[1.5]", style: { color: "#7A8699", fontFamily: "Geist, sans-serif" }, children: "Try searching:" }), e.jsx("div", { className: "flex flex-wrap gap-x-3 gap-y-1", children: s.map((c, v) => e.jsx("button", { type: "button", onClick: () => {
      t({ target: { value: c } });
    }, className: "py-1 text-left font-sans text-[11px] font-medium leading-[1.5] tracking-[-0.2px] text-[#505F79] transition-colors hover:text-[#A53E5A] md:text-[12px]", children: c }, v)) })] });
  }, Hs = Ta(a), qs = () => e.jsxs("div", { className: m ? "flex-1 flex flex-col px-[15px] pt-[18px] pb-2 [&_.mention-input]:!min-h-[60px] md:[&_.mention-input]:!min-h-[60px] [&_.mention-input]:!max-h-[192px] [&_.mention-input]:!text-sm [&_.mention-input.empty:before]:!text-sm [&_.mention-input.empty:before]:!text-[var(--text-placeholder)] [&_.mention-input.empty:focus:before]:!opacity-100" : "flex-1 flex flex-col px-3 py-2 md:px-[15px] md:pt-[18px] md:pb-[8px]", children: [(Ls || Os) && e.jsxs("div", { className: "mb-2 flex flex-wrap gap-2", children: [pe.map((s, c) => {
    const v = (new Blob([s.content]).size / 1024).toFixed(2), T = s.content.split(`
`).length;
    return e.jsxs("div", { className: "flex items-center bg-gray-100 rounded-lg px-3 py-2 text-sm cursor-pointer hover:bg-gray-200 transition-colors", onClick: () => Jr(s, c), children: [e.jsx(Xt, { size: 16, className: "mr-2 text-gray-600" }), e.jsx("span", { className: "text-gray-700", children: s.filename || `Text block ${c + 1}` }), e.jsxs("span", { className: "text-gray-500 ml-2 text-xs", children: [v, " KB \xB7 ", T, " lines"] }), e.jsx("button", { type: "button", onClick: (Ne) => {
      Ne.stopPropagation(), Zr(c);
    }, className: "ml-2 text-gray-400 hover:text-red-500", children: e.jsx(Re, { size: 14 }) })] }, `textblock-${c}`);
  }), Os && $e.map((s) => {
    const c = tn(s), v = c.length > 30 ? c.substring(0, 30) + "..." : c;
    return e.jsxs("div", { className: "flex items-center bg-purple-100 rounded-lg px-3 py-2 text-sm", style: { border: "1px solid rgba(147, 51, 234, 0.2)" }, title: c, children: [e.jsxs("svg", { className: "w-4 h-4 mr-2 text-purple-600", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [e.jsx("path", { d: "M4 19.5A2.5 2.5 0 016.5 17H20", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }), e.jsx("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })] }), e.jsx("span", { className: "text-purple-700 font-medium", children: v }), e.jsx("button", { type: "button", onClick: (T) => {
      T.stopPropagation(), p((Ne) => Ne.filter((M) => M !== s));
    }, className: "ml-2 text-purple-400 hover:text-red-500", children: e.jsx(Re, { size: 14 }) })] }, `library-${s}`);
  })] }), D.length > 0 && e.jsx("div", { className: "flex flex-wrap gap-2 mb-2", children: D.map((s) => e.jsx(Va, { name: s.name, count: s.count, onRemove: () => le((c) => c.filter((v) => v.id !== s.id)) }, `project-${s.id}`)) }), e.jsx(ur, { papers: $, onRemove: As }), F?.chosen && e.jsx("div", { className: "mb-2.5 flex", children: e.jsx(Qa, { template: F.chosen.template, format: F.chosen.format, onFormatChange: F.setFormat, onRemove: Is, onChange: () => F.openPanel() }) }), e.jsx("div", { className: m ? "min-h-[60px]" : "min-h-[140px] md:min-h-[40px]", ref: $t, id: "tour-search-input", "data-onboarding": "composer", "data-onboarding-part": "composer_send", children: e.jsx(Ka, { placeholder: F?.chosen ? "What is the paper about? Describe it, or attach your draft with +" : x ?? P.placeholder, describedBy: P.showFilterButton ? De : void 0, autoFocus: true, value: i, templatePrompt: !!F?.chosen, blankSelection: vt, onContentChange: wt, onMentionDataChange: nn, onSubmit: _s, onLargePaste: Kr, onClick: E }) })] }), Gs = J || !de || !!te, Ws = Ht ? "Checking sources\u2026" : qt ? "Default sources unavailable" : "", hn = () => e.jsxs("div", { className: m ? "home-composer-controls flex min-h-[44px] flex-nowrap max-[359px]:flex-wrap py-1 shrink-0 items-center justify-between gap-2 bg-[var(--bg-primary)] px-[15px] md:min-h-[56px] last:rounded-b-[15px]" : "flex flex-wrap items-center justify-between gap-2 px-[12px] md:px-[15px] py-1 min-h-[44px] md:min-h-[56px] border-t bg-[#FAFBFB]", style: m ? void 0 : { borderColor: "#EBEDF0" }, children: [e.jsxs("div", { className: `flex min-w-0 flex-1 basis-auto items-center gap-1 sm:gap-2 ${m ? "flex-nowrap max-[359px]:flex-wrap" : "flex-wrap"}`, children: [P.allowFileUpload && S ? e.jsx(er, { userId: P.isParaphraseMode ? void 0 : ge?.id, menu: { onUpload: ns, onBrowseLibrary: () => R(true), trigger: e.jsx("button", { type: "button", className: m ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[var(--sidebar-text-nav)] transition-colors hover:bg-[var(--bg-hover)]" : J ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm transition-colors hover:bg-[var(--bg-hover)]" : "w-8 h-8 shrink-0 flex items-center justify-center rounded-[8px] border transition-colors shadow-[0px_0px_0px_0.173px_rgba(0,41,102,0.08),0px_0.693px_1.04px_0px_rgba(0,77,167,0.06)]", style: m ? void 0 : { borderColor: J ? void 0 : "#C2C7D0", backgroundColor: o ? "var(--accent-primary)" : J ? void 0 : "#FFFFFF", color: o ? "#FFFFFF" : "#141B34" }, title: "Add files or library papers", "aria-label": "Add context", children: e.jsx(se, { name: "add", size: 16 }) }) } }) : null, te && e.jsx(qi, { skill: te, onRemove: () => Ve(null), truncate: m }), Gs && P.showFilterButton && e.jsxs("button", { type: "button", id: "tour-filter-button", "data-onboarding": "composer_settings", onClick: Es, className: J ? "flex h-8 shrink-0 items-center gap-1 rounded-sm bg-[var(--bg-primary)] px-1 transition-colors hover:bg-[var(--bg-hover)]" : "flex h-8 shrink-0 items-center gap-1 rounded-lg border bg-white px-2 transition-colors hover:bg-[#F5F6F7] shadow-[0px_0px_0px_0.173px_rgba(0,41,102,0.08),0px_0.693px_1.04px_0px_rgba(0,77,167,0.06)]", style: J ? void 0 : { borderColor: "#C2C7D0" }, title: "Sources, filters and outputs", "aria-label": "Settings", "aria-describedby": De, children: [e.jsx(se, { name: "filter", size: 16, className: "text-black" }), e.jsx("span", { className: `font-Geist text-black ${m ? "text-[13px] font-medium max-sm:sr-only" : "text-xs font-semibold"}`, children: "Settings" }), Hs > 0 && e.jsx("span", { className: "w-[18px] h-[18px] rounded-full bg-[#A53E5A] flex items-center justify-center font-['Geist',sans-serif] font-semibold text-[10px] text-white", children: Hs }), !J && e.jsx(se, { name: "chevronDown", size: 16, className: "text-black" })] }), F && P.showFilterButton && e.jsx(Ya, { open: F.panelOpen, onClick: F.togglePanel, iconOnlyOnPhone: m }), !Gs && P.showFilterButton && e.jsxs("button", { type: "button", id: "tour-filter-button", onClick: Es, className: "flex shrink-0 items-center gap-[4px] p-1 transition-opacity hover:opacity-80", title: "Sources, filters and outputs", "aria-label": "Open filters", "aria-describedby": De, children: [e.jsx(se, { name: "filter", size: 16, className: "text-[#141B34]" }), e.jsx("span", { className: "w-[18px] h-[18px] rounded-full bg-[#A53E5A] flex items-center justify-center font-['Geist',sans-serif] font-semibold text-[10px] text-white", children: Ma(a) }), e.jsx(se, { name: "chevronDown", size: 16, className: "text-[#141B34]" })] }), P.showFilterButton && e.jsx("span", { id: De, role: "status", className: Ws ? `${m ? "min-w-0 truncate" : "whitespace-nowrap"} font-Geist text-xs text-[var(--text-secondary)]` : "sr-only", children: Ws })] }), e.jsxs("div", { className: "ml-auto flex shrink-0 items-center gap-2 md:gap-[14px]", children: [!P.isParaphraseMode && !(P.allowFileUpload && S) && e.jsx(er, { userId: ge?.id, iconOnly: true }), !P.isParaphraseMode && e.jsx(eo, { hasDocumentContext: !!F?.chosen, chatgptModel: xt, claudeEnabled: ot, claudeDisabledReason: Ke, claudePlan: Oe, selectedClaude: re, selectedOptions: Ye, provider: Qe ? Rt : void 0, home: m, hideLabelOnPhone: m && !!te, onUpgrade: m ? () => fe(Yt.ModelPillMax) : void 0, value: br(a.model), onChange: (s, c, v) => {
    ht({ provider: c ?? "answerthis", ...v }), l((T) => ({ ...T, model: Dn(s) }));
  } }), e.jsx("button", { type: "submit", id: "tour-submit-button", "data-onboarding": "composer_send", disabled: Ht, className: J ? "hit-target flex h-6 w-6 items-center justify-center rounded-sm bg-brandMaroon text-white transition-colors duration-200 hover:bg-[var(--accent-primary-dim)] disabled:opacity-50" : "flex h-8 w-8 items-center justify-center rounded-lg bg-[#A53E5A] text-white transition-colors duration-200 hover:bg-[#8A3049] disabled:opacity-50", "aria-label": qt ? "Retry loading default sources" : "Search", children: qt ? e.jsx(Js, { size: 16, "aria-hidden": true }) : J ? e.jsx(va, { size: 16, "aria-hidden": true }) : e.jsx(se, { name: "arrowUpSend", size: 16, className: "text-white" }) })] })] }), Us = m && !z?.length, fn = () => e.jsxs("div", { className: "flex flex-wrap items-center gap-2 rounded-b-[15px] border-t border-[var(--sidebar-border)] bg-[var(--bg-sidebar)] px-[15px] py-2.5", children: [e.jsx(Xi, { choosing: xe, onChoiceEnd: Dt, focusComposer: rn }), F?.chosen && e.jsx(or, { template: F.chosen.template, format: F.chosen.format, inRow: true })] }), gn = () => e.jsxs("div", { className: "relative w-full mb-3", id: "tour-answer-style", children: [e.jsxs("button", { type: "button", onClick: () => Le(!Be), className: "w-full h-11 flex items-center justify-between px-3 rounded-[8px] border border-[#C2C7D0] bg-white transition-colors hover:bg-[#F5F6F7]", style: { fontFamily: "Geist, sans-serif" }, children: [e.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [e.jsx("img", { src: P.iconPath, alt: "", className: "w-4 h-4 shrink-0" }), e.jsx("span", { className: "text-[14px] font-semibold truncate", style: { color: je.grayB900 }, children: P.label }), P.badge && e.jsx("span", { className: "shrink-0 rounded-full bg-lightMaroon/30 px-1.5 py-0.5 text-[10px] font-semibold text-brandMaroon", children: P.badge })] }), e.jsx(ba, { size: 18, className: `text-gray-500 shrink-0 transition-transform ${Be ? "rotate-180" : ""}` })] }), Be && e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "fixed inset-0 z-10", onClick: () => Le(false) }), e.jsx("div", { className: "absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg z-20 overflow-hidden max-h-[60vh] overflow-y-auto", style: { borderColor: je.dividerGray, boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)" }, children: Ee.map((s) => {
    const c = oe === s.id;
    return e.jsxs("button", { type: "button", onClick: () => kt(s), className: `w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${c ? "bg-[#F5F6F7]" : "hover:bg-gray-50"}`, children: [e.jsx("img", { src: s.iconPath, alt: "", className: "w-5 h-5" }), e.jsx("span", { className: "flex-1 text-[14px] font-medium", style: { color: je.grayB900, fontFamily: "Geist, sans-serif" }, children: s.label }), s.badge && e.jsx("span", { className: "rounded-full bg-lightMaroon/30 px-1.5 py-0.5 text-[10px] font-semibold text-brandMaroon", children: s.badge }), c && e.jsx(rt, { size: 16, style: { color: je.primary } })] }, s.id);
  }) })] })] }), bn = () => {
    if (!K.isOpen) return null;
    const c = (new Blob([K.content]).size / 1024).toFixed(2), v = K.content.split(`
`).length;
    return e.jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50", children: e.jsxs("div", { className: "bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] flex flex-col", children: [e.jsxs("div", { className: "flex justify-between items-center mb-4", children: [e.jsx("h3", { className: "text-lg font-semibold", children: K.isViewMode ? K.filename || "Text block content" : "Large content detected" }), e.jsx("button", { onClick: () => rs({ isOpen: false, content: "", isViewMode: false }), className: "text-gray-400 hover:text-gray-600", children: e.jsx(Re, { size: 20 }) })] }), !K.isViewMode && e.jsxs("div", { className: "text-sm text-gray-600 mb-4 p-3 bg-blue-50 rounded-md", children: [e.jsxs("p", { className: "font-medium mb-1", children: ["Large content detected (", c, " KB \xB7 ", v, " lines)"] }), e.jsx("p", { children: "Choose how to handle this content:" }), e.jsxs("ul", { className: "mt-2 space-y-1", children: [e.jsxs("li", { children: ["\u2022 ", e.jsx("strong", { children: "Add as text block:" }), " Create a separate text block for better organization"] }), e.jsxs("li", { children: ["\u2022 ", e.jsx("strong", { children: "Add to search bar:" }), " Paste the content directly into the search field"] })] })] }), K.isViewMode && e.jsxs("div", { className: "text-sm text-gray-500 mb-4", children: [c, " KB \xB7 ", v, " lines \xB7 Formatting may be inconsistent from source"] }), e.jsx("div", { className: "flex-1 overflow-auto mb-4", children: e.jsx("div", { className: "bg-gray-50 rounded-md p-4 max-h-60 overflow-auto", children: e.jsx("pre", { className: "text-sm text-gray-800 whitespace-pre-wrap font-mono", children: K.content.length > 1e3 ? K.content.substring(0, 1e3) + "..." : K.content }) }) }), e.jsxs("div", { className: "flex justify-end space-x-2", children: [e.jsx("button", { onClick: on, className: "px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50", children: K.isViewMode ? "Close" : "Add to search bar" }), !K.isViewMode && e.jsx("button", { onClick: Yr, className: "px-4 py-2 bg-brandMaroon text-white rounded-md hover:bg-brandMaroon/90", children: "Add as text block" })] })] }) });
  };
  return e.jsxs("div", { className: "mx-auto w-full", children: [e.jsx("form", { "data-home-composer": m ? true : void 0, "aria-label": P.headerText, className: "w-full", onSubmit: as, children: e.jsxs("div", { className: m || de ? void 0 : "flex flex-col gap-[20px]", children: [!m && !Y && (de ? gn() : e.jsx(Qi, { selectedId: oe, onSelect: Rs })), e.jsxs("div", { "data-onboarding": "composer_box", className: m ? `flex flex-col rounded-[16px] border border-[var(--border-chrome)] bg-[var(--bg-primary)] shadow-[0px_0px_20px_1px_rgba(0,41,102,0.06)] ${P.isParaphraseMode ? "h-[454px] overflow-hidden" : "min-h-[200px] overflow-visible"}` : de ? "rounded-[8px] border bg-white" : `flex flex-col rounded-lg border bg-white ${P.isParaphraseMode ? "h-[454px] overflow-hidden" : "min-h-[209px] overflow-visible"}`, style: m ? void 0 : { borderColor: "#EBEDF0" }, onDragEnter: P.allowFileUpload ? Cs : void 0, onDragLeave: P.allowFileUpload ? Ss : void 0, onDragOver: P.allowFileUpload ? Fs : void 0, onDrop: P.allowFileUpload ? Ps : void 0, children: [P.isParaphraseMode ? xn() : P.isFileDropMode && $.length === 0 ? m ? e.jsxs(e.Fragment, { children: [qs(), zs(true)] }) : zs() : qs(), !P.isParaphraseMode && e.jsxs(e.Fragment, { children: [hn(), F?.chosen && !Us && e.jsx(or, { template: F.chosen.template, format: F.chosen.format }), Us && fn()] })] }), U && e.jsx("div", { className: F?.chosen && !F.panelOpen ? m || de ? "mt-6" : "mt-1" : m || de ? "mt-4" : void 0, children: e.jsx(qr.Provider, { value: Ot, children: U }) }), $s() && e.jsx("div", { className: m ? "mt-10" : de ? "mt-4 border-t border-dashed border-[#EBEDF0] pt-4" : "border-t border-dashed border-[#EBEDF0] pt-[20px]", children: $s() })] }) }), e.jsx(Ra, { open: B, onClose: () => Te(false), selectedAction: oe, onSelectAction: Rs }), bn(), !h && e.jsx(Er, { open: yt, onClose: () => jt(false), filters: a, setFilters: l, onFiltersApplied: () => {
    en(), f?.();
  }, useSavedDefault: true, journalLibraryContext: { selected: !!($e.length || A.addedProjectIds.length || A.addedPaperIds.length || $.length || D.length), projectIds: [...$e, ...A.addedProjectIds, ...D.map((s) => String(s.id))] }, onShowOutputExample: () => Te(true) }), e.jsx(Wa, { open: ce, onClose: () => R(false), initialProjectId: we, onAddToChat: (s) => {
    L((c) => {
      const v = new Set(c.map((T) => T.id));
      return [...c, ...s.filter((T) => !v.has(T.id))];
    }), R(false);
  }, onAddProject: (s) => {
    le((c) => c.some((v) => v.id === s.id) ? c : [...c, s]), R(false);
  } }), e.jsx("input", { ref: Lt, type: "file", multiple: true, accept: P.isFileDropMode ? ".pdf" : tt.inputAccept, className: "hidden", onChange: sn })] });
}
const co = () => e.jsxs("div", { className: "mb-2 inline-flex items-center gap-1 rounded-full bg-[#F6ECEF] px-2 py-[2px] text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#A53E5A]", children: [e.jsx(ka, { size: 9, strokeWidth: 2.25 }), "Max - Step 2 of 3"] }), uo = [{ target: "#tour-max-mode", content: e.jsxs("div", { children: [e.jsx(co, {}), e.jsx("h2", { className: "max-tour-title", children: "This is Max mode" }), e.jsxs("p", { className: "max-tour-content", children: ["Pick ", e.jsx("b", { children: "Max" }), " here to run queries with ", fr.maxModel, " reasoning, built for long, ambiguous, hard questions where synthesis across many papers matters. Submit a query with Max selected to tick this off your checklist."] })] }), placement: "bottom", disableBeacon: true }];
function po() {
  const { activeMaxTour: t, stopMaxTour: r } = xi();
  return e.jsx(mi, { isActive: t === "mode", steps: uo, onClose: r });
}
const mo = ({ maxItems: t, className: r = "", compact: i = false, onSeeAllClick: a }) => {
  const l = Pt(), { recentSearches: f, refreshSidebar: j, projects: w, isLoading: S } = In(), o = (h) => {
    const C = h.type === "summary" ? `/answer/summary/${h.query_hash}` : `/canvas/${h.query_hash}`;
    l(C);
  }, d = (h) => h.type === "answer" ? { itemType: "canvas", canvas_id: h.query_hash, canvas_name: h.query_text, created_at: h.query_madeAt.toString(), canvas_created_at: h.query_madeAt.toString(), project_id: h.project_id || "", project_name: h.project_name || "", step_count: 0, first_step_type: "" } : { itemType: "query", query_hash: h.query_hash, query_text: h.query_text, query_madeAt: h.query_madeAt.toString(), type: h.type, project_id: h.project_id || "", project_name: h.project_name || "" }, g = async (h) => {
    try {
      const C = k.loading("Deleting...");
      await Bn(h), j(), k.success("Deleted successfully", { id: C });
    } catch (C) {
      console.error("Error deleting:", C), k.error("Failed to delete");
    }
  }, u = t ? f.slice(0, t) : f;
  if (S && u.length === 0) return e.jsxs("div", { className: `flex flex-col gap-[34px] w-full ${r}`, children: [e.jsx("div", { className: "flex items-center justify-between w-full font-['Geist',sans-serif] font-semibold text-[14px] leading-[1.5] tracking-[-0.14px]", children: e.jsx("span", { className: "text-[#8993A4]", children: "Recent Searches" }) }), e.jsx("div", { className: "flex items-center justify-center py-8", children: e.jsx(ut, { className: "h-6 w-6 animate-spin text-brandMaroon" }) })] });
  if (u.length === 0) return null;
  const E = () => {
    l("/recents");
  };
  return i ? e.jsxs("div", { className: `w-full ${r}`, children: [e.jsxs("div", { className: "flex items-center justify-between mb-4", children: [e.jsx("h3", { className: "font-['Geist',sans-serif] font-bold text-[14px] leading-[1.5] tracking-[-0.14px] text-[#091E42]", children: "Recent searches:" }), e.jsx("button", { onClick: E, className: "font-['Geist',sans-serif] font-semibold text-[14px] leading-[1.5] tracking-[-0.14px] text-[#A53E5A] hover:underline", children: "View all" })] }), e.jsx("div", { className: "flex flex-wrap gap-2 items-start w-full", children: u.map((h) => e.jsxs("div", { className: "bg-[#EBEDF0] p-1 rounded-[4px] transition-all duration-200 hover:bg-[#DFE2E6] flex items-center gap-1 group", children: [e.jsx("button", { onClick: () => o(h), className: "flex-1", children: e.jsx("span", { className: "block px-2 py-1 rounded-[4px] font-['Geist',sans-serif] font-medium text-[15px] leading-[1.5] tracking-[-0.15px] text-black truncate max-w-[300px]", style: { boxShadow: "0px 0.693px 1.04px 0px rgba(0,77,167,0.06), 0px 0px 0px 0.173px rgba(0,41,102,0.08)" }, children: h.query_text }) }), e.jsx(Zs, { item: d(h), onDelete: g, projects: w, size: "sm" })] }, h.query_hash)) })] }) : e.jsxs("div", { className: `flex flex-col gap-[34px] w-full ${r}`, children: [e.jsxs("div", { className: "flex items-center justify-between w-full font-['Geist',sans-serif] font-semibold text-[14px] leading-[1.5] tracking-[-0.14px]", children: [e.jsx("span", { className: "text-[#8993A4]", children: "Recent Searches" }), e.jsx("button", { onClick: a || E, className: "text-[#A53E5A] hover:underline", children: "View all" })] }), e.jsx("div", { className: "flex flex-col gap-[43px] w-full", children: u.map((h) => {
    const _ = new Date(h.query_madeAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
    return e.jsxs("div", { className: "flex items-start w-full cursor-pointer group gap-2", children: [e.jsxs("div", { className: "flex-1 flex flex-col gap-2", onClick: () => o(h), children: [e.jsx("p", { className: "font-['Geist',sans-serif] font-semibold text-[16px] leading-[1.5] tracking-[-0.16px] text-black line-clamp-2 group-hover:text-[#A53E5A] transition-colors break-words", children: h.query_text }), e.jsxs("div", { className: "flex items-center gap-[10px] flex-wrap", children: [h.project_name && e.jsxs(e.Fragment, { children: [e.jsx("span", { className: "font-['Geist',sans-serif] font-medium text-[14px] leading-[1.5] tracking-[-0.14px] text-[#505F79]", children: h.project_name }), e.jsx("span", { className: "w-[6px] h-[6px] rounded-full bg-[#505F79]" })] }), e.jsx("span", { className: "font-['Geist',sans-serif] font-medium text-[14px] leading-[1.5] tracking-[-0.14px] text-[#505F79]", children: _ })] })] }), e.jsx(Zs, { item: d(h), onDelete: g, projects: w, size: "md" })] }, h.query_hash);
  }) })] });
}, xo = ({ isOpen: t, onClose: r, onProceed: i }) => e.jsx(vr, { open: t, onOpenChange: r, children: e.jsxs(yr, { className: "sm:max-w-md", children: [e.jsx(jr, { children: e.jsxs(wr, { className: "flex items-center gap-2", children: [e.jsx(Pr, { className: "text-amber-500", size: 24 }), "No Sources Selected"] }) }), e.jsxs("div", { className: "p-4", children: [e.jsx("p", { className: "text-gray-600 mb-4 text-sm", children: "You haven't enabled any sources (research papers, uploaded files, text content, or saved papers). Without sources, you won't receive any citations or references in your answer." }), e.jsx("p", { className: "text-gray-600 text-sm font-semibold", children: "To get citations, please:" }), e.jsxs("ul", { className: "list-disc list-inside text-sm text-gray-600 mt-2 space-y-1", children: [e.jsx("li", { children: 'Enable "Search Papers" to search research databases' }), e.jsx("li", { children: "Upload files from your computer (PDF, DOCX, TXT, CSV)" }), e.jsx("li", { children: "Add text content" }), e.jsx("li", { children: "Tag papers from your library using @" })] })] }), e.jsxs("div", { className: "flex justify-end gap-3 px-4 pb-4", children: [e.jsx("button", { onClick: r, className: "px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors", children: "Go Back" }), e.jsx("button", { onClick: i, className: "px-4 py-2 bg-brandMaroon text-white rounded-lg hover:bg-red-700 transition-colors", children: "Proceed Anyway" })] })] }) }), Fl = ({ showOnlySearchBar: t = false, newChatKey: r, onQueryChange: i, initialQuery: a = "", answerStyle: l = "auto", actionId: f, skill: j, onSkillChange: w, hideModeSelector: S, placeholder: o, onActionChange: d, onPromptSelect: g, isSendingQuery: u, onSendingQueryChange: E, onAnswerStyleChange: h, projectId: C, belowComposer: _, uploadedFilesCard: q = false, templates: G }) => {
  const [N, Y] = n.useState(j ?? null), x = w ? j ?? null : N, O = w ?? Y;
  n.useEffect(() => {
    w || Y(j ?? null);
  }, [j, w]);
  const { composerProject: y, projects: I } = ys(), z = ks() && !C && !y, U = C ?? y?.id, F = !!U, _e = n.useMemo(() => C ? [C] : void 0, [C]), { user: X, requireLoggedIn: fe, guardUsage: m } = Se(), J = X?.id ?? X?.email, { markStepComplete: de } = Ln(), [De] = za(), [nt, at] = n.useState(false), ee = n.useRef(null), ge = n.useRef(/* @__PURE__ */ new Set()), ie = n.useRef();
  n.useLayoutEffect(() => (ie.current = /* @__PURE__ */ Symbol(), () => {
    ie.current = void 0;
  }), [r, J]);
  const b = n.useRef(false), W = n.useRef(/* @__PURE__ */ new Map()), [Q, we] = n.useState(a), [xe, Fe] = n.useState(() => ({ ...Vs, answerStyle: l })), Ie = On(X?.level), [Ge, Et] = n.useState(() => ({ newChatKey: r, account: J, loadDefaults: !X || !ds(Ie) })), We = Ge.newChatKey !== r || Ge.account !== J, _t = We ? { ...Vs, answerStyle: l } : xe;
  We && (Et({ newChatKey: r, account: J, loadDefaults: Ge.newChatKey !== r || !X || !ds(Ie) }), we(a), Fe(_t));
  const { resolveFilterDefaults: Dt, markFiltersExplicitlyApplied: ss, defaultFiltersStatus: Tt } = hi(_t, Fe, We || Ge.loadDefaults, r), Pe = Pt(), pt = Zt(), [te, Ue] = n.useState(l);
  te !== l && (Ue(l), Fe((p) => ({ ...p, answerStyle: l }))), n.useEffect(() => {
    t && h?.(xe.answerStyle);
  }, [xe.answerStyle, h, t]);
  const [Mt, Ve] = n.useState(false), [it, be] = n.useState(), Be = u ?? Mt, Le = n.useCallback((p) => {
    E ? E(p) : Ve(p);
  }, [E]), [B, Te] = n.useState([]), [oe, mt] = n.useState(null);
  We && B.length && (mt(B), Te([])), n.useEffect(() => {
    if (oe) {
      for (const p of oe) W.current.has(p) ? W.current.set(p, true) : Wt(p);
      mt(null);
    }
  }, [oe]);
  const P = B.length > 0 ? `Answering question from: ${B.length} uploaded file${B.length > 1 ? "s" : ""}` : "", [Qe, xt] = n.useState(false), ot = bi(B, { projectId: U }, !!X && !Qe && !z), [Ke, Oe] = n.useState(false), [Ye, ht] = n.useState(false), [Rt, re] = n.useState(false), [Xe, ve] = n.useState(false), [Je, Z] = n.useState(null);
  n.useEffect(() => {
    if (ee.current) {
      const { timeout: p, pendingQuery: A } = ee.current;
      clearTimeout(p), ee.current = null, Ct(A), k.dismiss("pending-query-loading");
    }
    re(false), Z(null);
  }, [r, J]), n.useEffect(() => {
    we(a);
  }, [a]), n.useEffect(() => {
    if (a || r) return;
    let p = true;
    return zn().then((A) => {
      p && A && we((H) => H.replace(/\u200B/g, "").trim() ? H : A);
    }), () => {
      p = false;
    };
  }, [r]);
  function lt(p) {
    we(p), i && i(p), g && g(p);
  }
  const ze = n.useCallback(async (p, A, H = [], $, L) => {
    if (Xe) return false;
    const D = L ?? dt(), le = ie.current, ce = (V) => {
      ie.current === le && Zn(A || Q, V, p.length > 0 || H.length > 0);
    };
    let R = $ || xe;
    if (!$) try {
      const V = sessionStorage.getItem("last_query_filters");
      V && (R = { ...JSON.parse(V), answerStyle: xe.answerStyle });
    } catch (V) {
      console.error("Error parsing session filters:", V);
    }
    if (m({ answerTurn: true, provider: R.provider })) return ce(R), false;
    ve(true);
    let ye = false;
    try {
      if (!fe()) return false;
      const V = k.loading("Sending query...");
      L === void 0 && (R = Fr(R, x), delete R.documentTemplate, G?.chosen && (R.documentTemplate = Nr(G.chosen.template, G.chosen.format)), R = gr(R));
      const He = $n(R, p.length > 0 || H.length > 0);
      console.log("\u{1F4DD} Sending filters to backend:", { numOfHeadings: R.numOfHeadings, numOfSubHeadings: R.numOfSubHeadings, answerStyle: R.answerStyle, customSections: R.customSections });
      const ke = A || Q;
      return p.forEach((ue) => W.current.set(ue, false)), be({ question: ke, fileCount: p.length }), Le(true), await Qs(U, ke, He, R, p, H, async (ue) => {
        if (ye = true, dt() !== D) {
          k.dismiss(V);
          return;
        }
        $ || (O(null), G?.clear()), Te((K) => K.filter((rs) => !p.includes(rs)));
        const pe = ue.query_hash;
        Hn("query_sent", { ...Xa(ke), has_files: p.length > 0 }), xs("question_sent", { skill: qe(x) ? "my-skill" : x }), pe && (Ks(pe, R.answerStyle, true), fi(R) && !ue.startup_attempt_id && gi(pe).catch((K) => console.error("Sandbox preprovision failed:", K)), br(R.model) === "max" && de("max_try_max_mode")), k.dismiss(V), Pe(`/answer/${pe}`, { state: { query: ke, ...rr(R, ue) } });
      }, (ue, pe) => {
        if (console.error(ue), Le(false), Ys(pe)) {
          ce(R), k.dismiss(V);
          return;
        }
        const K = qn(pe, ue);
        if ((R.provider === "chatgpt" || R.provider === "claude") && K) {
          if (k.dismiss(V), !D || dt() !== D) return;
          k.error(K, { id: Wn, action: { label: "Use AnswerThis instead", onClick: async () => {
            if (!(ie.current !== le || dt() !== D || b.current)) {
              b.current = true;
              try {
                await ze(p, ke, H, { ...R, ...Gn }, D);
              } finally {
                b.current = false;
              }
            }
          } } });
          return;
        }
        k.error(ue, { id: V });
      }, { noProject: z, projectChosen: F, expectedUserId: L }), ye;
    } catch {
      return Le(false), false;
    } finally {
      for (const V of p) !ye && W.current.get(V) && Wt(V), W.current.delete(V);
      be(void 0), ve(false);
    }
  }, [Q, xe, x, O, G, Pe, U, z, F, fe, m, de, Xe, Le]), It = async (p, A = [], H) => {
    if (b.current) return false;
    b.current = true;
    try {
      return await ft(p, A, H);
    } finally {
      b.current = false;
    }
  }, ft = async (p, A, H) => {
    const $ = (p ?? Q).trim(), L = dt();
    let D;
    try {
      D = await Dt(H || xe);
    } catch {
      return false;
    }
    return dt() !== L ? false : !ea(D, B.length > 0 || A.length > 0) && $.length > 0 ? (Z(() => () => ze(B, $, A, D)), false) : $.length > 0 ? await ze(B, p, A, D) : (k.error("You need to ask a question first"), at(false), false);
  };
  n.useEffect(() => {
    if (X && !Ye) {
      const p = ds(Ie);
      if (p) {
        if (re(true), k.loading("Processing your saved search...", { id: "pending-query-loading", duration: 5e3 }), Xe) {
          Ct(p), re(false);
          return;
        }
        try {
          const A = Un(xe, p.filters);
          we(p.query), Fe(A), ht(true), ee.current && clearTimeout(ee.current.timeout);
          const H = ie.current, $ = setTimeout(async () => {
            ee.current = null, k.dismiss("pending-query-loading");
            try {
              if (ie.current !== H || !fe()) {
                k.error("Please log in to run your saved search."), Ct(p), re(false);
                return;
              }
              Ct(p), await Qs(U, p.query, true, A, [], [], async (L) => {
                const D = L.query_hash;
                D && Ks(D, A.answerStyle, true), re(false), ie.current === H && (Pe(`/answer/${D}`, { state: { query: p.query, ...rr(A, L) } }), k.success("Your saved search is now running!", { description: "Results will appear shortly" }));
              }, (L, D) => {
                console.error("Error sending pending query:", L), Ys(D) || k.error(`Failed to run your saved search: ${L}`), re(false);
              });
            } catch (L) {
              console.error("Error submitting pending query:", L), k.error("Failed to run your saved search. Please try manually."), re(false);
            }
          }, 1500);
          ee.current = { timeout: $, pendingQuery: p };
        } catch (A) {
          console.error("Error processing pending query:", A), k.dismiss("pending-query-loading"), k.error("Failed to process your saved search. Please try again manually."), Ct(p), ht(true), re(false);
        }
      } else ht(true);
    }
    return () => {
      ee.current && (clearTimeout(ee.current.timeout), ee.current = null);
    };
  }, [J]);
  const Bt = (p) => {
    const { value: A } = p.target;
    we(A), i && i(A);
  }, gt = (p) => {
    B.filter((A) => !p.includes(A)).forEach(Wt), Te(p);
  }, bt = (p) => {
    Wt(B[p]);
    const A = B.filter((H, $) => $ !== p);
    Te(A);
  }, Me = n.useCallback((p) => {
    Te((A) => [...A, ...p]);
  }, []), ct = n.useCallback(async (p, A, H, $) => {
    let L = [...A];
    if (B.length > 0) {
      const D = new DataTransfer();
      B.forEach((ce) => D.items.add(ce));
      const le = await Vn(p, D.files, () => {
      }, (ce) => {
        throw new Error(ce);
      }, () => {
        ie.current === $ && pt(Yt.LegacyReview);
      }, () => {
      }, () => {
      }, void 0, H);
      le.paperIds?.length && (L = [...L, ...le.paperIds]), Te((ce) => ce.filter((R) => !B.includes(R)));
    }
    return L;
  }, [B, pt]), Lt = n.useCallback(async (p, A) => {
    const H = ie.current;
    if (!H || ge.current.has(H)) return false;
    ge.current.add(H);
    const $ = String(U || (t ? "" : (await Rr().catch(() => null))?.project?.id) || "");
    if (!$ && B.length > 0) return k.error("Select a project to store the uploaded papers."), ge.current.delete(H), false;
    const L = k.loading("Setting up paper chat\u2026", { position: "bottom-center" });
    try {
      const D = await Qn(B, $, (ye) => ct($, p, ye, H));
      if (D.length === 0) return k.error("Please upload papers or select papers from your library to chat with.", { id: L }), false;
      k.loading("Preparing chat\u2026", { id: L });
      const le = await Kn(D, $);
      if (le.failed_papers_info?.length) k.warning(`${le.failed_papers_info.length} paper(s) couldn't be processed. Continuing with the rest.`, { id: L });
      else {
        const ye = I.find((V) => V.id === $);
        k.success(Yn(le.project_papers, $, ye?.project_name, B.length > 0), { id: L });
      }
      const ce = `/answer/chat/${le.chatIndex}`, R = A?.replace(/\s+/g, " ").trim();
      if (ie.current !== H) {
        if (R) {
          const ye = await Xn(R, le.chatIndex).catch(() => null);
          if (!ye) return k.error("The first question could not be saved.", { id: L, duration: 1 / 0, action: { label: "Review question", onClick: () => Pe(ce, { state: { draftQuestion: R } }) } }), false;
          const { message_query_hash: V } = ye, He = () => Pe(ce);
          let ke = false;
          const ue = async (pe = false) => {
            if (!ke) {
              ke = true, pe && k.loading("Retrying answer\u2026", { id: L, action: void 0, cancel: void 0, duration: void 0 });
              try {
                await Jn(V), k.success("Answer ready", { id: L, action: { label: "Open paper chat", onClick: He }, cancel: void 0, duration: void 0 });
              } catch {
                k.error("Question saved, but the answer did not finish.", { id: L, duration: 1 / 0, action: { label: "Retry answer", onClick: (K) => {
                  K.preventDefault(), ue(true);
                } }, cancel: { label: "Open paper chat", onClick: He } });
              } finally {
                ke = false;
              }
            }
          };
          await ue();
        }
        return false;
      }
      return R ? Pe(ce, { state: { firstQuestion: R } }) : Pe(ce), true;
    } catch (D) {
      return D && typeof D == "object" && "all_failed" in D && D.all_failed ? k.error("None of the papers could be processed. Please re-upload the PDFs.", { id: L }) : k.error(D instanceof Error ? D.message : "Failed to set up paper chat.", { id: L }), false;
    } finally {
      ge.current.delete(H);
    }
  }, [U, I, t, B, Pe, ct]), vt = () => e.jsxs("div", { className: t ? "w-full" : "px-4", children: [P && e.jsx("div", { className: "text-center mb-4", children: e.jsx("p", { className: "text-sm text-gray-600", children: P }) }), Rt && e.jsx("div", { className: "mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg", children: e.jsxs("div", { className: "flex items-center", children: [e.jsx("div", { className: "animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mr-3" }), e.jsxs("div", { children: [e.jsx("div", { className: "text-blue-800 text-sm font-semibold", children: "Processing your saved search..." }), e.jsx("div", { className: "text-blue-600 text-xs mt-1", children: "Your query from the homepage is being automatically executed" })] })] }) }), e.jsx(lo, { handleInputChange: Bt, handleSearch: It, query: Q, filters: xe, setFilters: Fe, onFiltersApplied: ss, defaultFiltersStatus: Tt, onRetryFilterDefaults: () => {
    Dt(xe).catch(() => {
    });
  }, onUploadPDFClick: () => Oe(!Ke), hasUploadedFiles: B.length > 0, uploadedFiles: B, isPro: Ie, onFilesDropped: Me, onAnswerStyleChange: h, skill: x, onSkillChange: O, hideModeSelector: S, actionId: f, placeholder: o, onActionChange: d, onPaperChatSubmit: Lt, onFileDropModeChange: xt, defaultLibraryIds: _e, belowComposer: _, templates: G }, r), q && e.jsx(Oi, { files: B, onAddFiles: Me, onRemoveFile: bt, statusOf: ot, pdfOnly: Qe }), !q && B.length > 0 && e.jsx("div", { className: "mt-3 bg-white rounded-lg p-4 border border-gray-300 shadow-sm", children: e.jsx(Di, { files: B, onRemoveFile: bt, statusOf: ot }) })] }), Ot = !t, yt = it?.fileCount ?? B.length, jt = B.map((p) => ot(p)), $e = B.length === yt && jt.every((p) => p !== void 0) ? jt.filter((p) => p?.phase !== "uploading").length : void 0;
  return e.jsxs(e.Fragment, { children: [Be && (yt > 0 ? e.jsx($i, { fileCount: yt, uploaded: $e }) : e.jsx(Oa, { question: it?.question ?? Q })), !t && !Be && e.jsx(Ba, {}), e.jsx("div", { hidden: Be, className: `${t ? "w-full" : "mx-auto max-w-4xl bg-white pt-14"} relative`, style: { height: t ? "auto" : De }, children: e.jsx("div", { className: "h-full w-full", children: e.jsxs("div", { className: `${t ? "w-full" : "w-full px-2"} font-Geist text-gray-700`, children: [!t && e.jsx("p", { className: "mb-2 text-xl text-gray-700", children: "Literature Review" }), vt(), !t && e.jsx("div", { className: "mx-4 mt-4", children: e.jsx(Ia, { onSelectPrompt: lt }) }), Ot && e.jsx(mo, {})] }) }) }), !Be && e.jsxs(e.Fragment, { children: [!t && e.jsx(Er, { open: nt, filters: xe, setFilters: Fe, onClose: () => at(!nt), onApplyFilters: (p) => {
    It(null, [], p);
  } }), e.jsx(Ai, { onFilesChange: gt, files: B, show: Ke, reverseShow: () => Oe(!Ke) }), e.jsx(xo, { isOpen: !!Je, onClose: () => {
    Z(null);
  }, onProceed: () => {
    Z(null), Je?.();
  } }), e.jsx(po, {})] })] });
};
function ho({ className: t, ...r }) {
  return e.jsx(wi, { ...r, className: me("h-7 rounded-none border-b-2 border-transparent px-1 py-0 font-Geist text-sm font-medium leading-[21px] tracking-[-0.01em] text-[var(--text-inactive-tab)] data-[state=active]:border-black data-[state=active]:bg-transparent data-[state=active]:font-semibold data-[state=active]:text-black data-[state=active]:shadow-none", t) });
}
function Gr() {
  const { user: t } = Se();
  return ta(kr(t?.id));
}
function Ns() {
  const { user: t } = Se(), r = sa(), { queryKey: i } = kr(t?.id), a = (o) => r.setQueryData(i, (d) => d && { ...d, skills: o(d.skills) }), l = (o, d) => a((g) => g.map((u) => u.id === o ? { ...u, is_rule: d } : u)), f = () => r.invalidateQueries({ queryKey: i }), j = us({ mutationFn: ({ id: o, on: d, confirmed: g }) => ra(o, { is_rule: d, ...g && { confirm_rule: true } }), onMutate: async ({ id: o, on: d }) => {
    await r.cancelQueries({ queryKey: i }), l(o, d);
  }, onError: (o, { id: d, on: g }) => {
    l(d, !g), k.error(hs(o, "Couldn't change this rule"));
  }, onSettled: f }), w = us({ mutationFn: (o) => na(o), onSuccess: (o, d) => (a((g) => g.filter((u) => u.id !== d)), f()), onError: (o) => k.error(hs(o, "Couldn't delete this skill")) }), S = us({ mutationFn: ({ id: o, on: d }) => aa(o, d), onSuccess: (o) => a((d) => d.map((g) => g.id === o.id ? o : g)) });
  return { rule: j, remove: w, publicLink: S };
}
const mr = [{ id: "find", label: "Find" }, { id: "analyse", label: "Analyse" }, { id: "write", label: "Write" }, { id: "check", label: "Check" }], ts = [{ id: "ask-research-question", category: "find", title: "Ask a research question", phoneChipLabel: ae["research-answer"].label, icon: ae["research-answer"].icon, menuIcon: "/img/skill-icons/search.svg", launch: { kind: "skill", skill: "research-answer" } }, { id: "find-papers", category: "find", title: "Find papers", icon: ae["search-evidence"].icon, menuIcon: "/img/skill-icons/file-search.svg", launch: { kind: "skill", skill: "search-evidence" } }, { id: "find-research-gaps", category: "find", title: "Find research gaps", chipLabel: "Research gaps", icon: ae["research-plan"].icon, menuIcon: "/img/skill-icons/globe-search.svg", launch: { kind: "skill", skill: "research-plan" } }, { id: "trial-landscape", category: "find", title: "Trial landscape", icon: Na, menuIcon: "/img/skill-icons/chart-bubble.svg", launch: { kind: "route", path: Or } }, { id: "systematic-review", category: "find", title: "Systematic review", icon: Ca, menuIcon: "/img/skill-icons/experiment.svg", launch: { kind: "route", path: zr }, requiredFeature: "slr" }, { id: "paper-chat", category: "analyse", title: "Chat with papers", icon: ae["reading-sources"].icon, menuIcon: "/img/skill-icons/message-dots.svg", launch: { kind: "skill", skill: "reading-sources" } }, { id: "data-analysis", category: "analyse", title: "Data analysis", icon: ae["data-and-figures"].icon, menuIcon: "/img/skill-icons/chart-bar-vertical.svg", launch: { kind: "skill", skill: "data-and-figures" } }, { id: "drug-discovery", category: "analyse", title: "Drug discovery", icon: ae["drug-discovery"].icon, menuIcon: "/img/skill-icons/experiment.svg", launch: { kind: "skill", skill: "drug-discovery" } }, { id: "literature-review", category: "write", title: "Literature review", icon: ae["literature-review"].icon, menuIcon: "/img/skill-icons/field-edit.svg", launch: { kind: "skill", skill: "literature-review" } }, { id: "write-section", category: "write", title: "Write a section", icon: ae["academic-writing"].icon, menuIcon: "/img/skill-icons/pencil-sparkles.svg", launch: { kind: "skill", skill: "academic-writing" } }, { id: "paraphraser", category: "write", title: "Paraphrase", icon: Sa, menuIcon: "/img/skill-icons/file-stack.svg", launch: { kind: "mode", actionId: "paraphraser" } }, { id: "presentation", category: "write", title: "Presentation", icon: ae.presentations.icon, menuIcon: "/img/skill-icons/powerpoint.png", launch: { kind: "skill", skill: "presentations" } }, { id: "research-proposal", category: "write", title: "Draft a research proposal", icon: ae["grant-and-protocol"].icon, launch: { kind: "skill", skill: "grant-and-protocol" } }, { id: "export-file", category: "write", title: "Convert or export", icon: ae.documents.icon, launch: { kind: "skill", skill: "documents" } }, { id: "check-citations", category: "check", title: "Check my citations", icon: ae.citations.icon, menuIcon: "/img/skill-icons/quotes-up.svg", launch: { kind: "skill", skill: "citations" } }, { id: "plagiarism-check", category: "check", title: "Plagiarism check", icon: Fa, menuIcon: "/img/skill-icons/list-check-rtl.svg", launch: { kind: "dialog", tool: "plagiarism" } }, { id: "ai-detection", category: "check", title: "AI detection", icon: Xt, menuIcon: "/img/skill-icons/list-star.svg", launch: { kind: "dialog", tool: "aiDetector" } }], fo = (t) => t.map((r) => ts.find((i) => i.id === r)), go = fo(["literature-review", "ask-research-question", "check-citations", "systematic-review", "find-research-gaps", "drug-discovery"]);
function bo(t) {
  return ts.filter((r) => r.category === t);
}
function vo({ action: { tool: t }, onClose: r }) {
  const [i, a] = n.useState({ tool: t, scope: "document", text: "", activationId: 0 });
  return e.jsx(vr, { open: true, onOpenChange: (l) => !l && r(), children: e.jsxs(yr, { restoreFocus: true, "aria-describedby": void 0, className: "max-h-[85%] overflow-y-auto sm:max-w-2xl", children: [e.jsx(jr, { children: e.jsx(wr, { children: ts.find((l) => l.launch.kind === "dialog" && l.launch.tool === t)?.title }) }), e.jsx("label", { htmlFor: "home-content-check", className: "text-sm font-medium", children: "Text to check" }), e.jsx(yi, { id: "home-content-check", value: i.text, onChange: (l) => a((f) => ({ ...f, text: l.target.value, activationId: f.activationId + 1 })), placeholder: "Paste your text here", className: "min-h-32" }), e.jsx(vi, { request: i, showHeading: false })] }) });
}
const Wr = "flex w-full items-start rounded-sm hover:bg-[var(--bg-sidebar-hover)] focus-within:bg-[var(--bg-sidebar-hover)]", Ur = "flex min-w-0 flex-1 items-start gap-2 rounded-sm px-2 py-[6px] text-left text-sm font-medium leading-normal text-[var(--sidebar-text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-brandMaroon/40", Vr = "mt-0.5 size-4 shrink-0 text-[var(--sidebar-text-icon)]", Qt = "px-2 text-[13px] leading-normal text-[var(--sidebar-text-meta)]";
function yo({ col: t, skill: r, onSelect: i, onClear: a }) {
  const l = At(), { data: f, isPending: j, isError: w, refetch: S } = Gr(), { remove: o, publicLink: d } = Ns(), { user: g } = Se(), [u, E] = n.useState(null), [h, C] = n.useState(null), _ = f?.skills.find((x) => x.id === h), q = r === "create-skill", G = () => {
    u && o.mutate(u.id, { onSuccess: () => {
      qe(r) && r.id === u.id && a();
    }, onSettled: () => E(null) });
  }, N = f?.skills.filter((x) => x.copied) ?? [], Y = (x) => e.jsx(jo, { skill: x, col: t, selected: qe(r) && r.id === x.id, onUse: () => i({ id: x.id, name: x.name }), onShare: () => {
    d.reset(), C(x.id);
  }, onDelete: () => E(x) }, x.id);
  return e.jsxs("div", { className: me("flex flex-col", l ? "gap-0.5" : "gap-3"), "aria-busy": j, children: [e.jsx("div", { className: me(Wr, q && "bg-[var(--citation-pill-bg)]"), children: e.jsxs("button", { type: "button", "data-skill-col": t, "aria-pressed": q, onClick: () => i("create-skill"), className: me(Ur, l && "min-h-10 items-center"), children: [e.jsx(es, { "aria-hidden": "true", strokeWidth: 1.5, className: me(Vr, "text-brandMaroon") }), e.jsx("span", { className: "min-w-0 flex-1", children: ae["create-skill"].label }), q && e.jsx(Qr, {})] }) }), j && e.jsxs("div", { role: "status", "aria-label": "Loading your skills", className: Qt, children: [e.jsx("div", { className: "mb-3 h-4 w-3/4 animate-pulse rounded bg-[var(--bg-sidebar-hover)]" }), e.jsx("div", { className: "h-4 w-1/2 animate-pulse rounded bg-[var(--bg-sidebar-hover)]" })] }), w && e.jsxs("p", { className: Qt, children: ["Couldn't load your skills.", " ", e.jsx("button", { type: "button", "data-skill-col": t, onClick: () => void S(), className: "font-medium text-brandMaroon underline underline-offset-2", children: "Try again" })] }), f && f.skills.length === 0 && e.jsx("p", { className: Qt, children: "Skills you make appear here." }), f && f.skills.length > 0 && e.jsxs("div", { className: me("flex flex-col", l ? "gap-0.5" : "max-h-[200px] gap-1 overflow-y-auto"), children: [f.skills.filter((x) => !x.copied).map(Y), N.length > 0 && e.jsxs(e.Fragment, { children: [e.jsx("h3", { className: me(Qt, "pb-1 pt-2 font-medium"), children: "Shared with me" }), N.map(Y)] })] }), e.jsx(Si, { open: u !== null, title: `Delete ${u?.name ?? "skill"}?`, description: "You won't be able to use it any more. Its folder stays in your Library.", busy: o.isPending, onCancel: () => E(null), onConfirm: G }), _ && e.jsx(Fi, { open: true, onOpenChange: (x) => !x && C(null), title: _.name, people: { resourceId: _.id, resourceType: "skill", permissionOptions: Pi.skill }, link: g?.community_skills_public_links ? { on: !!_.public_slug, url: _.public_slug && `${window.location.origin}/skills/${_.public_slug}`, note: _.public_slug ? "Can read the skill and add their own copy." : "Only people you invite can open it.", busy: d.isPending, error: d.isError ? hs(d.error, "Couldn't change the link") : void 0, onToggle: (x) => d.mutate({ id: _.id, on: x }) } : void 0, note: "People you invite read the skill, then get their own copy. Your later changes do not reach it." })] });
}
function Qr() {
  return e.jsx(rt, { "aria-hidden": "true", strokeWidth: 1.5, className: "mt-0.5 size-4 shrink-0" });
}
function jo({ skill: t, col: r, selected: i, onUse: a, onShare: l, onDelete: f }) {
  const j = Pt(), w = At(), { rule: S } = Ns(), o = n.useRef(false), d = (u) => () => {
    o.current = true, u();
  }, g = async (u) => {
    const E = u && t.copied;
    E && !await ia({ title: `Use ${t.name} as a rule?`, description: "Someone else wrote this skill. As a rule, it applies to every new chat you start.", confirmLabel: "Use as a rule" }) || S.mutate({ id: t.id, on: u, confirmed: E });
  };
  return e.jsxs("div", { className: me(Wr, "items-center", i && "bg-[var(--citation-pill-bg)]"), children: [e.jsxs("button", { type: "button", "data-skill-col": r, "aria-pressed": i, title: t.name, onClick: a, className: me(Ur, w && "min-h-10 items-center"), children: [e.jsx(Ar, { "aria-hidden": "true", strokeWidth: 1.5, className: Vr }), e.jsx("span", { className: "min-w-0 truncate", children: t.name }), t.is_rule && e.jsx(xr, { variant: "secondary", className: "shrink-0 px-1 py-0", children: "Rule" }), i && e.jsx(Qr, {})] }), e.jsxs(Dr, { children: [e.jsx(Tr, { asChild: true, children: e.jsx("button", { type: "button", "aria-label": `More options for ${t.name}`, className: "flex size-7 shrink-0 items-center justify-center rounded-sm text-[var(--sidebar-text-icon)] outline-none hover:bg-[var(--bg-hover)] focus-visible:ring-2 focus-visible:ring-brandMaroon/40 [@media(pointer:coarse)]:size-10", children: e.jsx(Pa, { "aria-hidden": "true", size: 16 }) }) }), e.jsxs(Mr, { align: "end", className: "font-Geist", onCloseAutoFocus: (u) => {
    o.current && u.preventDefault(), o.current = false;
  }, children: [e.jsx(St, { inset: true, onSelect: d(a), children: "Use" }), e.jsx(St, { inset: true, onSelect: d(l), children: "Share" }), e.jsx(St, { inset: true, onSelect: () => j(`/project/${t.folder_id}`), children: "Open folder" }), e.jsx(ei, { checked: t.is_rule, disabled: S.isPending, onCheckedChange: (u) => void g(u), children: "Use as a rule" }), e.jsx(ti, {}), e.jsx(St, { inset: true, className: "text-[var(--status-error)] focus:text-[var(--status-error)]", onSelect: d(f), children: "Delete" })] })] })] });
}
const wo = { id: "mine", label: "My skills" }, ko = "flex flex-wrap items-center justify-center gap-2", No = "grid grid-flow-dense grid-cols-2 gap-2 [&>button]:h-10 [&>button]:w-full [&>button]:min-w-0 [&>button]:justify-start [&>button]:gap-2 [&>button]:px-3", st = 16, Co = 322, So = 904, Fo = 1131;
function Po(t) {
  const r = t.getBoundingClientRect().bottom + st + Co + st - window.innerHeight;
  r > 0 && (ji(t) ?? window).scrollBy({ top: r });
}
function Ao(t) {
  let r = { left: 0, right: window.innerWidth };
  for (let i = t.parentElement; i && i !== document.body; i = i.parentElement) {
    const a = i.getBoundingClientRect();
    if (a.left <= 0) break;
    r = a;
  }
  return r;
}
function Eo(t, r, i) {
  const a = Ao(t), l = Math.min(i, a.right - a.left - 2 * st), { left: f, right: j } = r.getBoundingClientRect(), w = Math.min(Math.max((f + j) / 2 - l / 2, a.left + st), a.right - l - st);
  return { width: l, offset: w - t.getBoundingClientRect().left };
}
const _o = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] };
function Do(t) {
  t.key === "Enter" && t.stopPropagation();
  const r = _o[t.key], i = t.target.closest("[data-skill-col]");
  if (!r || !i) return;
  t.preventDefault();
  const a = [...t.currentTarget.querySelectorAll("[role=group]")].map((w) => [...w.querySelectorAll("[data-skill-col]:not(:disabled)")]), l = Number(i.dataset.skillCol), f = Math.max(a[l].indexOf(i), 0), j = a[Math.min(Math.max(l + r[0], 0), a.length - 1)];
  j[Math.min(Math.max(f + r[1], 0), j.length - 1)]?.focus();
}
function To({ children: t, cardState: r, onLaunch: i, mySkills: a }) {
  const l = a ? Fo : So, f = a ? [...mr, wo] : mr, j = At(), [w, S] = n.useState(false), o = n.useRef(null), d = n.useRef(null), g = n.useRef(null), [u, E] = n.useState("find"), [h, C] = n.useState({ width: l, offset: 0 }), _ = (y) => {
    if (y) {
      o.current = null;
      const I = qe(a?.skill) || a?.skill === "create-skill";
      E(I ? "mine" : ts.find((z) => r(z).pressed)?.category ?? "find"), d.current && g.current && (Po(g.current), C(Eo(d.current, g.current, l)));
    }
    S(y);
  }, q = (y) => {
    o.current = y, S(false), y.launch.kind !== "dialog" && i(y);
  }, G = (y) => {
    const I = o.current;
    o.current = null, I && (I === "my-skill" ? y.preventDefault() : I.launch.kind === "dialog" ? i(I) : I.launch.kind !== "route" && y.preventDefault());
  }, N = (y, I) => y === "mine" ? a && e.jsx(yo, { col: I, skill: a.skill, onSelect: (z) => {
    o.current = "my-skill", S(false), a.onSelect(z);
  }, onClear: a.onClear }) : bo(y).map((z) => {
    const U = r(z);
    return e.jsxs("button", { type: "button", "data-skill-col": I, "aria-pressed": U.pressed, disabled: U.disabled, onClick: () => q(z), className: me("flex w-full items-start justify-between rounded-sm px-2 py-[6px] text-left outline-none hover:bg-[var(--bg-sidebar-hover)] focus-visible:bg-[var(--bg-sidebar-hover)] focus-visible:ring-2 focus-visible:ring-brandMaroon/40 disabled:pointer-events-none disabled:opacity-50 aria-pressed:pr-1", j && "min-h-10 items-center", U.pressed && "bg-[var(--citation-pill-bg)]"), children: [e.jsxs("span", { className: "flex min-w-0 items-start gap-2", children: [z.menuIcon ? e.jsx("img", { src: z.menuIcon, alt: "", className: "mt-0.5 size-4 shrink-0 object-contain" }) : e.jsx(z.icon, { "aria-hidden": "true", strokeWidth: 1.5, className: "mt-0.5 size-4 shrink-0 text-[var(--sidebar-text-icon)]" }), e.jsxs("span", { className: "text-sm font-medium leading-normal text-[var(--sidebar-text-primary)]", children: [z.title, U.pro && e.jsx(Cr, {})] })] }), U.pressed && e.jsx(rt, { "aria-hidden": "true", strokeWidth: 1.5, className: "mt-0.5 size-4 shrink-0 text-[var(--sidebar-text-primary)]" })] }, z.id);
  }), Y = e.jsx("div", { onKeyDown: Do, className: "flex gap-1 font-Geist", children: f.map((y, I) => e.jsxs("div", { role: "group", "aria-labelledby": `more-skills-${y.id}`, className: "flex min-w-0 flex-1 flex-col gap-1 px-1 py-3 [&:not(:last-child)]:border-r [&:not(:last-child)]:border-[var(--border-chrome)]", children: [e.jsx("p", { id: `more-skills-${y.id}`, className: "pb-4 pl-2 text-[13px] font-semibold leading-normal text-[var(--sidebar-text-meta)]", children: y.label }), e.jsx("div", { className: "flex flex-col gap-3", children: N(y.id, I) })] }, y.id)) }), x = e.jsxs(ki, { value: u, onValueChange: (y) => E(y), className: "font-Geist", children: [e.jsx("div", { className: "-m-1 overflow-x-auto p-1 pl-2", children: e.jsx(Ni, { "aria-label": "Skill groups", className: "h-7 justify-start gap-6 rounded-none bg-transparent p-0", children: f.map((y) => e.jsx(ho, { value: y.id, children: y.label }, y.id)) }) }), f.map((y, I) => e.jsx(Ci, { value: y.id, className: "mt-3 flex flex-col gap-0.5 data-[state=inactive]:hidden", children: N(y.id, I) }, y.id))] }), O = (y) => e.jsxs(Sr, { ref: g, "aria-haspopup": "dialog", "aria-expanded": w, className: "border-transparent bg-[var(--citation-pill-bg)] text-brandMaroon hover:bg-[var(--citation-pill-bg)]", ...y, children: [e.jsx(es, { "aria-hidden": "true", strokeWidth: 1.5 }), "More skills"] });
  return j ? e.jsxs(e.Fragment, { children: [e.jsxs("div", { className: No, children: [t, O({ onClick: () => _(true) })] }), e.jsx(oa, { open: w, onClose: () => _(false), onCloseAutoFocus: G, title: "More skills", children: x })] }) : e.jsxs(Ir, { open: w, onOpenChange: _, children: [e.jsx(pi, { asChild: true, children: e.jsxs("div", { ref: d, className: ko, children: [t, e.jsx(Br, { asChild: true, children: O() })] }) }), e.jsx(Lr, { side: "bottom", align: "start", alignOffset: h.offset, sideOffset: st, avoidCollisions: false, collisionPadding: st, "aria-label": "More skills", onCloseAutoFocus: G, style: { width: h.width }, className: "max-h-[max(var(--radix-popover-content-available-height),322px)] overflow-y-auto rounded-sm border-[var(--sidebar-border)] p-0 shadow-[shadow:var(--editor-overlay-shadow)]", children: Y })] });
}
const Mo = { "literature-review": e.jsx(se, { name: "pencilEdit", size: 18, className: "text-orange-600" }), "ask-research-question": e.jsx(se, { name: "search", size: 18, className: "text-purple-600" }), "check-citations": e.jsx(Ut, { src: "/img/panel-icons/quote-down.svg", inset: "8.33%", bleed: "0", size: 18, className: "text-blue-600" }), "systematic-review": e.jsx(Ut, { src: "/img/action-icons/flask-conical.svg", inset: "0", bleed: "0", size: 18, className: "text-[var(--status-error)]" }), "find-research-gaps": e.jsx(Ut, { src: "/img/searchbar/internet.svg", inset: "0", bleed: "0", size: 18, className: "text-green-600" }), "drug-discovery": e.jsx(Ut, { src: "/img/skill-icons/experiment.svg", inset: "0", bleed: "0", size: 18, className: "text-teal-600" }) };
function Ro({ skill: t, projectId: r, onActionChange: i, onSkillChange: a }) {
  const l = Pt(), f = js(), { access: j, can: w, user: S } = Se(), o = Zt(), d = At(), [g, u] = n.useState(null), [E, h] = n.useState(0);
  n.useEffect(() => {
    if (!E) return;
    const N = requestAnimationFrame($a);
    return () => cancelAnimationFrame(N);
  }, [E]);
  const C = n.useCallback(() => u(null), []), _ = { pathname: f.pathname, projectId: r, canLaunch: (N) => j !== null && w(N), upgrade: o, navigate: (N) => {
    xs("skill_left_walkthrough"), l(N);
  }, selectMode: (N) => {
    xs("skill_left_walkthrough"), i(N);
  }, selectSkill: a, openDialog: u, focusComposer: () => h((N) => N + 1) }, q = (N) => Ha(N, _), G = (N) => ({ pressed: N.launch.kind === "skill" ? N.launch.skill === t : void 0, disabled: !!N.requiredFeature && j === null, pro: j !== null && !!N.requiredFeature && !_.canLaunch(N.requiredFeature) });
  return e.jsxs("section", { "aria-labelledby": "home-skills-heading", className: "min-w-0 max-w-[773px]", "data-onboarding": "home_skills", children: [e.jsx("h2", { id: "home-skills-heading", className: "sr-only", children: "Skills" }), e.jsx(To, { cardState: G, onLaunch: q, mySkills: S?.community_skills ? { skill: t ?? null, onSelect: (N) => {
    a(N), _.focusComposer();
  }, onClear: () => a(null) } : void 0, children: go.map((N) => {
    const Y = G(N), x = d ? N.phoneChipLabel : void 0;
    return e.jsxs(Sr, { "aria-label": x && N.title, "data-onboarding": N.id === "literature-review" ? "literature_review" : void 0, pressed: Y.pressed, disabled: Y.disabled, className: d && Y.pro ? "col-span-2" : void 0, onClick: () => q(N), children: [Mo[N.id] ?? e.jsx(N.icon, { "aria-hidden": "true", strokeWidth: 1.5 }), x ?? N.chipLabel ?? N.title, Y.pro && e.jsx(Cr, {})] }, N.id);
  }) }), g && e.jsx(vo, { action: g, onClose: C }, g.tool)] });
}
function Io() {
  const { data: t } = Gr(), { rule: r } = Ns(), i = t?.skills.filter((a) => a.is_rule) ?? [];
  return i.length ? e.jsxs("p", { className: "mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-Geist text-[13px] leading-normal text-[var(--sidebar-text-meta)]", children: [e.jsx("span", { children: "Rules on:" }), i.map((a) => e.jsxs("span", { className: "flex min-w-0 items-center gap-1.5", children: [e.jsx("span", { className: "max-w-[220px] truncate", title: a.name, children: a.name }), e.jsx("button", { type: "button", "aria-label": `Turn off ${a.name}`, onClick: () => r.mutate({ id: a.id, on: false }), className: "font-medium text-brandMaroon underline underline-offset-2", children: "Turn off" })] }, a.id))] }) : null;
}
function Bo({ prompt: t }) {
  return t.split(/(\[[^\]]+\])/).map((r, i) => r.startsWith("[") ? e.jsx("span", { "data-suggestion-blank": r.slice(1, -1), className: "prompt-blank", children: Ja(r.slice(1, -1)) }, i) : r);
}
function Lo({ template: t, onPrompt: r }) {
  const i = n.useContext(qr);
  return e.jsxs("section", { "aria-label": "Ask for this template", className: "template-suggestions min-w-0", children: [e.jsx("h2", { className: "font-Geist text-xs font-medium text-[var(--sidebar-text-icon)]", children: "Ask for this template" }), e.jsx("ul", { className: "mt-2 flex flex-col", children: fs(t).map((a) => e.jsx("li", { children: e.jsxs("button", { type: "button", onClick: (l) => {
    const f = l.target.closest("[data-suggestion-blank]")?.dataset.suggestionBlank;
    r(a);
    const j = f ?? a.match(/\[([^\]]+)\]/)?.[1];
    j && i?.({ prompt: a, blank: j });
  }, className: "flex min-h-[37px] w-full items-center gap-1.5 px-2 py-2 text-left font-Geist text-sm text-[var(--editor-b400)] hover:bg-[var(--bg-sidebar-hover)] [@media(pointer:coarse)]:min-h-11", children: [e.jsx("img", { src: "/img/editor-icons/arrow-right-02.svg", alt: "", className: "size-4 shrink-0" }), e.jsx("span", { children: e.jsx(Bo, { prompt: a }) })] }) }, a)) })] });
}
function Pl({ skill: t, projectId: r, templates: i, onActionChange: a, onSkillChange: l, onPrompt: f }) {
  const { user: j } = Se(), [w, S] = n.useState(false), [o, d] = n.useState(""), [g, u] = n.useState(false), E = n.useRef(t), { openPanel: h, choose: C } = i;
  return n.useEffect(() => {
    t === "presentations" && E.current !== t && h("presentation"), E.current = t;
  }, [t, h]), e.jsxs(e.Fragment, { children: [j?.community_skills && e.jsx(Io, {}), i.panelOpen ? e.jsx(Za, { allowProvidedGuidelines: true, initialCategory: i.panelCategory, onSelect: C, onViewAll: (_ = "", q = false) => {
    d(_), u(q), S(true);
  }, onClose: i.closePanel }, i.panelCategory) : i.chosen ? e.jsx(Lo, { template: i.chosen.template, onPrompt: f }) : e.jsx(Ro, { skill: t, projectId: r, onActionChange: a, onSkillChange: l }), w && e.jsx(ua, { composer: true, allowProvidedGuidelines: true, initialQuery: o, initialGuidelines: g, open: true, onOpenChange: S, onSelect: (_, q) => {
    S(false), C(_, q);
  } })] });
}
function Al() {
  const [t, r] = n.useState(null), [i, a] = n.useState(null), l = n.useCallback(() => r(null), []), f = n.useCallback((d) => r({ category: d }), []), j = n.useCallback(() => r((d) => d ? null : { category: void 0 }), []), w = n.useCallback((d, g) => {
    a({ template: d, format: pa(d, g) }), r(null);
  }, []), S = n.useCallback((d) => a((g) => g && { ...g, format: d }), []), o = n.useCallback(() => a(null), []);
  return n.useMemo(() => ({ panelOpen: t !== null, panelCategory: t?.category, chosen: i, togglePanel: j, openPanel: f, closePanel: l, choose: w, setFormat: S, clear: o }), [t, i, j, f, l, w, S, o]);
}
export { Pl as C, ho as H, Fl as L, Al as a, Gr as u };
