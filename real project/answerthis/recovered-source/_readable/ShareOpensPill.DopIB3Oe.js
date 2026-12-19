import { at as a, ah as s, z as t, s as r } from "./utils.B3KshGJL.js";
import { j as i } from "./index.B4KJdnIm.js";
const o = { search: r, chat: t, review: s }, c = (e) => typeof e.share_open_count == "number" && e.share_open_count > 0, d = (e) => c(e) ? a : o[e.kind], l = (e) => e.kind !== "review";
function u(e) {
  const n = e.is_owner && e.kind === "search";
  return { share: n, canShare: !!e.query_hash, move: n, delete: e.is_owner && l(e) };
}
const f = (e) => `+${e} follow up${e === 1 ? "" : "s"}`;
function m({ count: e }) {
  return i.jsxs("span", { "data-testid": "share-opens-pill", className: "inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded-full border border-[var(--citation-pill-border)] bg-[var(--citation-pill-bg)] px-1.5 font-Geist text-[12px] font-medium leading-none text-[var(--citation-pill-text)]", children: ["Opened ", e.toLocaleString()] });
}
export { m as S, u as a, l as c, f, c as h, d as r };
