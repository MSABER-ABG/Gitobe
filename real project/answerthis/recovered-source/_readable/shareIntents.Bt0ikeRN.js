import { a as s, s as a } from "./onboardingSession.BvFeQ556.js";
import "./index.B4KJdnIm.js";
function c(e) {
  if (typeof e.firstName == "string" && typeof e.lastName == "string") return { firstName: e.firstName, lastName: e.lastName };
  const [t = "", ...o] = (e.name || "").trim().split(/\s+/);
  return { firstName: t, lastName: o.join(" ") };
}
async function h(e) {
  const t = await s.put(`${a}/profile`, e, { withCredentials: true });
  if (typeof t.data.firstName != "string" || typeof t.data.lastName != "string") throw new Error("Profile response is missing saved names");
  return { firstName: t.data.firstName, lastName: t.data.lastName };
}
const i = 5 * 1024 * 1024;
function d(e) {
  return e.type !== "image/png" && e.type !== "image/jpeg" ? "Choose a PNG or JPG image." : e.size > i ? "Choose an image under 5 MB." : null;
}
const n = { EMPTY_UPLOAD: "That file is empty. Choose another image.", INVALID_IMAGE: "We could not read that image. Choose a PNG or JPG.", IMAGE_TOO_SMALL: "Use a photo at least 256 px wide and tall.", IMAGE_TOO_LARGE: "This photo has too many pixels. Use one under 40 megapixels.", PAYLOAD_TOO_LARGE: "Choose an image under 5 MB.", UNSUPPORTED_MEDIA_TYPE: "Choose a PNG or JPG image." };
function r(e, t) {
  return s.isAxiosError(e) ? e.response?.data?.[t] : void 0;
}
function m(e, t) {
  const o = r(e, "code");
  return typeof o == "string" && n[o] || t;
}
function f(e, t) {
  const o = r(e, "error");
  return typeof o == "string" ? o : t;
}
async function g(e) {
  const t = new FormData();
  t.append("file", e);
  const o = await s.post(`${a}/profile/photo`, t, { withCredentials: true });
  if (typeof o.data.photo_url != "string" || !o.data.photo_url) throw new Error("Photo response is missing the photo URL");
  return o.data.photo_url;
}
async function w() {
  await s.delete(`${a}/profile/photo`, { withCredentials: true });
}
const u = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='logos:linkedin-icon'%20clip-path='url(%23clip0_0_127)'%3e%3cpath%20id='Vector'%20d='M13.6327%2013.6329H11.262V9.92025C11.262%209.03494%2011.2462%207.89525%2010.029%207.89525C8.79425%207.89525%208.60531%208.85987%208.60531%209.85581V13.6327H6.23469V5.99794H8.5105V7.04131H8.54238C8.77015%206.65189%209.09927%206.33153%209.49469%206.11435C9.89012%205.89717%2010.337%205.79129%2010.7879%205.808C13.1907%205.808%2013.6337%207.3885%2013.6337%209.44462L13.6327%2013.6329ZM3.55969%204.95437C2.79988%204.9545%202.18381%204.33863%202.18369%203.57881C2.18356%202.819%202.79938%202.20294%203.55919%202.20281C4.319%202.20263%204.93506%202.8185%204.93519%203.57831C4.93525%203.94319%204.79037%204.29315%204.53242%204.55121C4.27447%204.80927%203.92456%204.95429%203.55969%204.95437ZM4.74506%2013.633H2.37188V5.99794H4.745L4.74506%2013.633ZM14.8146%200.001125H1.18062C0.53625%20-0.006125%200.0078125%200.510062%20-6.25e-05%201.15444V14.8452C0.0075625%2015.4899%200.535937%2016.0066%201.18056%2015.9999H14.8146C15.4606%2016.0079%2015.991%2015.4912%2015.9999%2014.8452V1.15337C15.9907%200.50775%2015.4603%20-0.008375%2014.8146%206.25e-05'%20fill='%230A66C2'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_127'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", C = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='fa7-brands:x-twitter'%3e%3cpath%20id='Vector'%20d='M11.33%202.8H13.095L9.24%207.205L13.775%2013.2H10.225L7.4425%209.565L4.2625%2013.2H2.495L6.6175%208.4875L2.27%202.8H5.91L8.4225%206.1225L11.33%202.8ZM10.71%2012.145H11.6875L5.3775%203.8H4.3275L10.71%2012.145Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e", P = (e) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(e)}`, v = (e, t) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(e)}&text=${encodeURIComponent(t)}`, N = (e) => `https://wa.me/?text=${encodeURIComponent(e)}`, L = (e, t) => `mailto:?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(t)}`;
export { d as a, f as b, m as c, P as d, L as e, v as f, u as l, c as p, w as r, h as s, g as u, N as w, C as x };
