import { j as t, D as d, e as h, g as m, h as g } from "./index.B4KJdnIm.js";
import { r as l } from "./utils.B3KshGJL.js";
import { c as p, d as f } from "./ClaudePlanCard.B-u-S8s_.js";
function D() {
  return t.jsx("img", { src: "/img/mcp/claude-mark.svg", alt: "", className: "h-4 w-4 shrink-0" });
}
function j({ open: n, onClose: e, connected: r, reconnect: s, returnFocus: i }) {
  const o = l.useRef(null), [c, u] = l.useState(false);
  return t.jsx(d, { open: n, onOpenChange: (a) => !a && e(), children: t.jsxs(h, { className: "max-h-[90dvh] overflow-y-auto font-Geist dark:text-neutral-50", onInteractOutside: (a) => {
    c && a.preventDefault();
  }, onOpenAutoFocus: (a) => {
    a.preventDefault(), o.current?.focus();
  }, onCloseAutoFocus: (a) => {
    a.preventDefault(), i.current?.focus();
  }, children: [t.jsxs("div", { className: "space-y-2", children: [t.jsxs(m, { ref: o, tabIndex: -1, className: "pr-5 leading-snug outline-none", children: [r ? "Manage" : s ? "Reconnect" : "Connect", " your ChatGPT subscription"] }), t.jsx(g, { children: r ? "Disconnect this plan to use a different ChatGPT account." : s ? "Sign in again to keep using your ChatGPT plan in AnswerThis." : "In this tab, AnswerThis automatically selects your default ChatGPT model for the next eligible new conversation in Chat or Writer. Saved conversations and restored drafts keep their settings." })] }), t.jsx(p, { inDialog: true, onWaitingChange: u, onConnected: e, onDisconnected: e }), t.jsx("p", { className: "border-t border-neutral-200 pt-3 text-xs leading-relaxed text-neutral-500 dark:border-neutral-800 dark:text-neutral-400", children: f })] }) });
}
function k() {
  return t.jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "h-4 w-4 shrink-0", fill: "currentColor", children: t.jsx("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) });
}
function T(n) {
  for (let e = n.parentElement; e && !(e === document.body || e === document.documentElement); e = e.parentElement) if (/(auto|scroll|overlay)/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight) return e;
  return null;
}
export { j as C, k as G, D as a, T as s };
