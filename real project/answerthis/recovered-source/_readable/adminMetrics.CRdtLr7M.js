import { s as r, a } from "./onboardingSession.BvFeQ556.js";
import "./index.B4KJdnIm.js";
const o = `${r}/api/admin/metrics`;
function t(e, n) {
  return a.get(`${o}${e}`, { params: n, withCredentials: true }).then((i) => i.data);
}
const u = { getInviteReport: () => t("/invites"), getFilters: () => t("/filters"), getOverview: (e, n) => t("/overview", { country: e || void 0, occupation: n || void 0 }), getByDimension: (e = 30) => t("/by_dimension", { top: e }), getMatrix: (e = 20) => t("/matrix", { top: e }), getUsageRetention: () => t("/usage_retention"), getFeatureRetention: () => t("/feature_retention"), getFeatureEvents: (e = 8) => t("/feature_events", { weeks: e }), getRevenue: (e = 14) => t("/revenue", { months: e }), getCohortConversion: () => t("/cohort_conversion"), getCohortRetention: (e = 12) => t("/cohort_retention", { months: e }), getSeats: () => t("/seats"), getCancellationReasons: () => t("/cancellations"), getFunnel: (e = 8) => t("/funnel", { weeks: e }), getAdFunnel: (e = 6) => t("/ad_funnel", { weeks: e }), funnelExportUrl: (e) => `${o}/funnel_export?kind=${e}` };
export { u as a };
