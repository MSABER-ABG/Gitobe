import "./index.B4KJdnIm.js";
import { s as o } from "./onboardingSession.BvFeQ556.js";
function d(e) {
  if (e === "https://claude.ai/oauth/mcp-oauth-client-metadata") return "Claude";
  if (e === "https://claude.ai/oauth/claude-code-client-metadata") return "Claude Code";
}
const c = "https://chatgpt.com/oauth/codex/client.json", s = /^https:\/\/chatgpt\.com\/oauth\/(?:(?!codex\/)[\w-]+\/)?client\.json$/;
function u(e) {
  if (e === c) return "Codex";
  if (s.test(e)) return "ChatGPT";
}
function l(e) {
  return { queryKey: ["mcp-connected-apps", e], queryFn: r, retry: false, gcTime: 0 };
}
class a extends Error {
  constructor(t) {
    super(t === 401 ? "Sign in again to manage connected apps." : "Account access could not be loaded. Please try again."), this.status = t;
  }
}
async function r() {
  const e = await fetch(`${o}/api/mcp/connected-apps`, { credentials: "include", cache: "no-store" });
  if (!e.ok) throw new a(e.status);
  const t = await e.json();
  if (!t || typeof t != "object" || !("apps" in t) || !Array.isArray(t.apps) || !t.apps.every((n) => n !== null && typeof n == "object" && "client_id" in n && typeof n.client_id == "string" && "name" in n && typeof n.name == "string" && "hostname" in n && (n.hostname === null || typeof n.hostname == "string"))) throw new Error("Invalid connected apps response");
  return t.apps;
}
async function h(e) {
  const t = await fetch(`${o}/api/mcp/connected-apps/revoke`, { method: "POST", credentials: "include", cache: "no-store", body: new URLSearchParams({ client_id: e }) });
  if (!t.ok) throw new a(t.status);
}
export { a as C, l as a, d as c, u as e, h as r };
