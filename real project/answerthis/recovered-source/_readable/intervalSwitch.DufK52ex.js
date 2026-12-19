import { hL as r, bw as a, d4 as i } from "./index.B4KJdnIm.js";
const e = (t) => {
  const o = t.interval ?? "month";
  return `${t.tier ? `Moves to ${r[t.tier]}` : `Switches to ${o === "year" ? "yearly" : "monthly"}`} on ${a(t.starts_at)}, ${i(t.amount_cents, t.currency)}/${o}`;
};
export { e as i };
