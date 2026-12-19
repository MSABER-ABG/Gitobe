import { a as t, s as e } from "./onboardingSession.BvFeQ556.js";
import { fY as s } from "./index.B4KJdnIm.js";
async function o(a) {
  await t.post(`${e}/delete_chat`, { chatIndex: a }, { withCredentials: true }), s();
}
async function d(a) {
  await t.post(`${e}/discard_chat_setup`, { chatIndex: a }, { withCredentials: true }), s();
}
export { d as a, o as d };
