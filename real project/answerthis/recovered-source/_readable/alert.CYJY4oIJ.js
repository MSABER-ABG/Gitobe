import { j as a, y as d, dH as o } from "./index.B4KJdnIm.js";
import { r as s } from "./utils.B3KshGJL.js";
const i = o("relative w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-neutral-950 [&>svg~*]:pl-7 dark:border-neutral-800 dark:[&>svg]:text-neutral-50", { variants: { variant: { default: "bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50", destructive: "border-red-500/50 text-red-500 dark:border-red-500 [&>svg]:text-red-500 dark:border-red-900/50 dark:text-red-900 dark:dark:border-red-900 dark:[&>svg]:text-red-900" } }, defaultVariants: { variant: "default" } }), n = s.forwardRef(({ className: r, variant: e, ...t }, l) => a.jsx("div", { ref: l, role: "alert", className: d(i({ variant: e }), r), ...t }));
n.displayName = "Alert";
const x = s.forwardRef(({ className: r, ...e }, t) => a.jsx("h5", { ref: t, className: d("mb-1 font-medium leading-none tracking-tight", r), ...e }));
x.displayName = "AlertTitle";
const v = s.forwardRef(({ className: r, ...e }, t) => a.jsx("div", { ref: t, className: d("text-sm [&_p]:leading-relaxed", r), ...e }));
v.displayName = "AlertDescription";
export { n as A, v as a, x as b };
