import { a as c } from "./onboardingSession.BvFeQ556.js";
const o = "writer-document-access-granted";
function a(n) {
  window.dispatchEvent(new CustomEvent(o, { detail: { documentId: n } }));
}
function u(n, e) {
  const t = (s) => {
    s.detail?.documentId === n && e();
  };
  return window.addEventListener(o, t), () => window.removeEventListener(o, t);
}
const i = "writer-document-access-refused";
function d(n) {
  window.dispatchEvent(new CustomEvent(i, { detail: { documentId: n } }));
}
function E(n, e) {
  const t = (s) => {
    s.detail?.documentId === n && e();
  };
  return window.addEventListener(i, t), () => window.removeEventListener(i, t);
}
function f(n, e) {
  const t = c.isAxiosError(e) ? e.response?.status : e instanceof Error && "status" in e ? e.status : void 0;
  typeof t == "number" && [403, 404].includes(t) && d(n);
}
export { a, E as b, f as c, d, u as o };
