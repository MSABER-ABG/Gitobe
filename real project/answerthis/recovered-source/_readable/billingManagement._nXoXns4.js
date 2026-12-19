import { da as p, j as e, B as s, db as u } from "./index.B4KJdnIm.js";
import { r } from "./utils.B3KshGJL.js";
import { i as h, j as f } from "./settingsStyles.CoYZhVn6.js";
function w({ compact: t = false }) {
  const l = r.useId(), [i, o] = r.useState(null), [d, c] = r.useState(false), [m, x] = r.useState(0);
  return r.useEffect(() => {
    let a = true;
    return c(false), o(null), p().then((n) => {
      a && o(n);
    }, () => {
      a && c(true);
    }), () => {
      a = false;
    };
  }, [m]), !d && !i?.length ? null : e.jsxs("section", { "aria-labelledby": l, className: t ? h : "flex min-w-0 flex-col gap-4 rounded-2xl border border-[#DFE2E6] p-4", children: [e.jsx("h3", { id: l, className: t ? f : "text-sm font-semibold text-black", children: t ? "Invoices" : "Receipts" }), d ? e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [e.jsx("p", { role: "alert", className: "text-sm text-[#D92D20]", children: "Could not load receipts. Please try again." }), e.jsx(s, { variant: "outline", size: "sm", onClick: () => x((a) => a + 1), children: "Retry" })] }) : e.jsx("div", { className: "min-w-0", children: e.jsxs("table", { className: t ? "block w-full text-left" : "block w-full text-left text-sm text-black md:table", children: [e.jsx("caption", { className: "sr-only", children: "Latest 24 paid invoices" }), e.jsx("thead", { className: t ? "sr-only" : "hidden bg-[#F5F6F7] text-xs text-[#8993A4] md:table-header-group", children: e.jsx("tr", { children: ["Date", "Amount", "Download"].map((a) => e.jsx("th", { scope: "col", className: "px-2 py-2 font-medium", children: a }, a)) }) }), e.jsx("tbody", { className: t ? "block" : "block md:table-row-group", children: i?.map((a) => {
    const n = new Date(a.created * 1e3);
    return e.jsxs("tr", { className: t ? "grid min-h-[47px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-4 border-b border-[var(--sidebar-border)] px-4 py-2 text-[13.5px] last:border-b-0 md:grid-cols-[170px_minmax(0,1fr)_auto]" : "grid grid-cols-2 border-t border-[#EBEDF0] py-2 md:table-row md:py-0", children: [e.jsx("td", { className: t ? "text-[var(--editor-b300)]" : "whitespace-nowrap px-2 py-2", children: e.jsx("time", { dateTime: n.toISOString(), children: n.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) }) }), e.jsxs("td", { className: t ? "font-medium text-[var(--sidebar-text-primary)]" : "whitespace-nowrap px-2 py-2", children: [u(a.amount, a.currency), t && " \xB7 Paid"] }), e.jsx("td", { className: t ? "text-right" : "col-span-2 px-2 py-2", children: a.download_url ? e.jsx(s, { asChild: true, variant: "link", className: t ? "h-auto min-h-8 p-0 text-[13.5px] font-normal text-[var(--editor-b300)] underline" : "h-auto p-0 text-[#A53E5A]", children: e.jsx("a", { href: a.download_url, target: "_blank", rel: "noopener noreferrer", children: t ? "Download" : "Download PDF" }) }) : e.jsx("span", { className: "text-[#5D6B82]", children: "Unavailable" }) })] }, a.id);
  }) })] }) })] });
}
function j() {
  return e.jsxs("div", { className: "flex flex-col gap-3 text-sm text-[var(--text-secondary)]", children: [e.jsx("p", { children: "This account has a PayPal billing record. Its current subscription status has not been confirmed here." }), e.jsx("p", { children: "Sign in to the PayPal account used for payment and find the payment for AnswerThis under Automatic Payments to review payment details or cancellation options. Stopping automatic payments does not by itself confirm cancellation of your AnswerThis subscription. Contact support to confirm your subscription status, or if you cannot find the payment." }), e.jsx(s, { asChild: true, variant: "outline", className: "h-auto whitespace-normal text-center", children: e.jsx("a", { href: "https://www.paypal.com/myaccount/autopay/", target: "_blank", rel: "noopener noreferrer", children: "Manage automatic payments in PayPal" }) }), e.jsxs("div", { className: "flex flex-wrap gap-4", children: [e.jsx("a", { className: "text-brandMaroon underline", href: "https://www.paypal.com/us/cshelp/article/what-is-an-automatic-payment-and-how-do-i-update-or-cancel-one-help240", target: "_blank", rel: "noopener noreferrer", children: "PayPal management and cancellation help" }), e.jsx("a", { className: "text-brandMaroon underline", href: "mailto:support@answerthis.io", children: "Contact AnswerThis support" })] })] });
}
function N(t) {
  return t === "stripe" || t === "chargebee";
}
export { j as P, w as R, N as s };
