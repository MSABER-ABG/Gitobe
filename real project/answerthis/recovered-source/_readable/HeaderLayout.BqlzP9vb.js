import { u as p, m as b, a as j, j as e, K as v, $ as N, a_ as y } from "./index.B4KJdnIm.js";
import { r as i } from "./utils.B3KshGJL.js";
import { N as h, F as k } from "./Footer.Bngcetgj.js";
import { u as A } from "./useIsMobile.DBACiKZV.js";
import "./vendor.GQQ2lcjK.js";
import "./onboardingSession.BvFeQ556.js";
function E() {
  const [a, t] = i.useState(false), [r, x] = i.useState(window.innerWidth), [u, g] = i.useState(false), l = p(), n = b(), { loggedIn: m, logout: f } = j();
  i.useEffect(() => {
    const s = () => x(window.innerWidth), o = () => {
      g(window.scrollY > 0);
    };
    return window.addEventListener("resize", s), window.addEventListener("scroll", o), () => {
      window.removeEventListener("resize", s), window.removeEventListener("scroll", o);
    };
  }, []);
  const d = (s, o) => {
    o.preventDefault(), n(s);
  }, w = async (s) => {
    if (s.preventDefault(), window.confirm("Are you sure you want to log out?")) try {
      await f(), window.location.reload();
    } catch (o) {
      console.error("Error logging out:", o);
    }
  }, c = ({ isMobile: s = false }) => e.jsx("div", { className: s ? "flex flex-col gap-4 w-full" : "flex items-center gap-4", children: m ? e.jsxs(e.Fragment, { children: [!l.pathname.endsWith("ask-answerthis") && e.jsx("button", { onClick: () => {
    s && t(false), v(n);
  }, className: "bg-[#A53E5A] text-white font-bold font-Geist text-base px-6 py-3 rounded-lg hover:bg-[#8A3349] transition-colors w-full md:w-auto", children: "Go to App" }), e.jsx("button", { onClick: (o) => {
    w(o), s && t(false);
  }, className: "border border-gray-200 px-6 py-3 rounded-lg font-Geist text-base hover:bg-gray-50 transition-colors w-full md:w-auto", children: "Log out" })] }) : e.jsxs(e.Fragment, { children: [e.jsx("button", { onClick: (o) => {
    s && t(false), d("/login", o);
  }, className: "border bg-white border-gray-200 px-6 py-3 rounded-lg font-Geist text-base hover:bg-gray-50 transition-colors w-full md:w-auto", children: "Sign in" }), e.jsx("button", { onClick: (o) => {
    s && t(false), d("/signup", o);
  }, className: "bg-[#A53E5A] text-white font-Geist text-base px-6 py-3 rounded-lg hover:bg-[#8A3349] transition-colors w-full md:w-auto", children: "Sign Up" })] }) });
  return e.jsxs(e.Fragment, { children: [e.jsxs("header", { className: `mx-4 my-3 p-3 rounded-2xl flex justify-between items-center  ${u ? "border border-gray-200 bg-white/80 backdrop-blur-sm" : ""}`, children: [e.jsx("a", { href: "/", className: "flex-shrink-0", children: e.jsx("img", { src: r > 1200 ? "/img/logo.svg" : "/img/logos/answerthis_mobile_logo.png", alt: "AnswerThis logo", title: "AnswerThis logo", className: `${r > 1200 ? "w-[268px] h-10" : "w-12 h-12"}` }) }), e.jsx("nav", { className: "hidden md:block", children: e.jsx(h, { location: l, navigate: n, isMobile: false }) }), e.jsxs("div", { className: "flex items-center gap-4", children: [e.jsx("div", { className: "hidden md:flex", children: e.jsx(c, {}) }), e.jsx("button", { onClick: () => t((s) => !s), className: "block md:hidden p-2 hover:bg-gray-100 rounded-lg", children: e.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: "1.5", stroke: "currentColor", className: "w-6 h-6", children: e.jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" }) }) })] })] }), a && e.jsx("div", { className: "fixed inset-x-0 top-[calc(10vh-1rem)] mx-4 p-6 bg-white rounded-2xl rounded-t-none shadow-xl z-20 border border-gray-100 border-t-0", children: e.jsxs("div", { className: "flex flex-col gap-6", children: [e.jsx(h, { location: l, navigate: n, isMobile: true }), e.jsx(c, { isMobile: true })] }) })] });
}
const I = ({ phoneOnly: a = false }) => {
  const t = A(), r = a && !t;
  return e.jsxs("div", { className: r ? void 0 : "min-h-screen relative", children: [!r && e.jsx("div", { className: "fixed top-0 left-0 right-0 z-50", children: e.jsx(E, {}) }), e.jsxs("div", { className: "", children: [!r && e.jsx(N, { closeButton: true, expand: false, richColors: true, position: "top-center" }), e.jsx(y, {})] }), !r && e.jsx(k, {})] });
};
export { I as default };
