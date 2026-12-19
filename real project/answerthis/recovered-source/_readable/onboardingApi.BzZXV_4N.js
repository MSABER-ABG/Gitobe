import { a as r, s as n } from "./onboardingSession.BvFeQ556.js";
import "./index.B4KJdnIm.js";
const a = async (t, o) => (await r.post(`${n}/user/onboarding${t}`, o, { withCredentials: true })).data;
async function c() {
  return (await r.get(`${n}/user/onboarding`, { withCredentials: true })).data;
}
const d = (t, o) => a(`/journeys/${t}`, o), u = (t) => a("/events", { event: t }), l = (t) => a("/welcome", { outcome: t }), m = (t) => a("/visibility", { hidden: t });
async function p(t, o) {
  const { data: e } = await r.post(`${n}/user/onboarding/doctor-confirmation/lookup`, t, { withCredentials: true, signal: o, timeout: 2700 });
  return e;
}
async function g(t, o) {
  const { data: e } = await r.post(`${n}/user/onboarding/doctor-confirmation/claim`, { token: t }, { withCredentials: true, signal: o, timeout: 5e3 });
  return e;
}
export { d as a, u as b, g as c, c as f, p as l, l as r, m as s };
