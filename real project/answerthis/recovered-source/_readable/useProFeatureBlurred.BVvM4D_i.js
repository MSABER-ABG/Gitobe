import { a as s } from "./index.B4KJdnIm.js";
function t(r = false) {
  const { isPro: e, isLoading: a, user: o } = s();
  return !(e || r && o?.paywall_saved_work_allowed === true) && !a;
}
export { t as u };
