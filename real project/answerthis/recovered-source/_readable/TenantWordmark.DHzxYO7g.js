import { V as p, j as u } from "./index.B4KJdnIm.js";
import { r as g } from "./utils.B3KshGJL.js";
const f = ({ className: o, fallbackSrc: e = "/img/logo.svg", fallbackAlt: n = "AnswerThis Logo", onClick: a }) => {
  const { bannerUrl: s, tenantName: c } = p(), [m, i] = g.useState(false), r = !!s && !m, t = r ? s : e;
  return u.jsx("img", { src: t, alt: r ? c ?? "Workspace" : n, className: o, onClick: a, onError: () => {
    r && i(true);
  } }, t);
};
export { f as T };
