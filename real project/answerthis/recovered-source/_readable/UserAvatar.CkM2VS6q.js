import { j as o } from "./index.B4KJdnIm.js";
import { r as u } from "./utils.B3KshGJL.js";
function f(e, t) {
  if (e && e.trim()) {
    const r = e.trim().split(/\s+/);
    return r.length >= 2 ? (r[0][0] + r[1][0]).toUpperCase() : r[0][0].toUpperCase();
  }
  return t && t.trim() ? t.trim()[0].toUpperCase() : "";
}
function d({ photoUrl: e, alt: t, children: r }) {
  const [n, i] = u.useState(null);
  return u.useEffect(() => i(null), [e]), u.useEffect(() => {
    if (!n) return;
    const s = () => i(null);
    return window.addEventListener("focus", s), window.addEventListener("online", s), () => {
      window.removeEventListener("focus", s), window.removeEventListener("online", s);
    };
  }, [n]), typeof e == "string" && e && n !== e ? o.jsx("img", { src: e, alt: t, className: "h-full w-full rounded-full object-cover", onError: () => i(e) }) : o.jsx(o.Fragment, { children: r });
}
const a = ["bg-red-200", "bg-blue-200", "bg-green-200", "bg-purple-200", "bg-pink-200", "bg-indigo-200", "bg-orange-200", "bg-teal-200"], m = ({ name: e, email: t, photoUrl: r, size: n = 40, className: i = "" }) => {
  const s = f(e, t) || "U", l = a[s.charCodeAt(0) % a.length], c = n >= 40 ? "text-sm" : "text-xs";
  return o.jsx("div", { className: `flex items-center justify-center rounded-full font-semibold text-gray-800 ${l} ${c} ${i}`, style: { width: `${n}px`, height: `${n}px` }, children: o.jsx(d, { photoUrl: r, alt: e || t || "User", children: s }) });
};
export { d as A, m as U, f as u };
