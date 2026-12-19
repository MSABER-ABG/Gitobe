// Shared by the live preview inside Gitobe and by serve.mjs inside every downloaded ZIP.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".wasm": "application/wasm" };

export const apiKey = (method, pq, body) => method === "GET" || !body ? `${method} ${pq}` : `${method} ${pq} #${createHash("md5").update(body).digest("hex").slice(0, 10)}`;

// cookiesFor(url) and inject are only supplied by the local preview (never written into a ZIP).
export function makeHandler({ root, origin, host, api = {}, offline = false, onProxy = () => {}, cookiesFor = null, inject = "", landing = "", gate = null }) {
  root = path.resolve(root);
  const isFile = (p) => p.startsWith(root) && fs.existsSync(p) && fs.statSync(p).isFile();
  const send = (s, p) => {
    const ext = path.extname(p.replace(/_[0-9a-f]{6}$/, "")).toLowerCase(); s.setHeader("content-type", T[ext] || "application/octet-stream"); s.setHeader("access-control-allow-origin", "*");
    // An offline copy must not talk to the original vendor (telemetry such as Sentry grabs a pristine fetch from a hidden iframe and
    // would bypass the rewrite below). Same-origin requests, blob/data and websockets to this host stay allowed.
    if (offline && ext === ".html") s.setHeader("content-security-policy", "connect-src 'self' blob: data: ws://127.0.0.1:* ws://localhost:*");
    if (inject && ext === ".html") { let h = fs.readFileSync(p, "utf8"); h = /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, (m) => m + inject) : inject + h; return s.end(h); }
    fs.createReadStream(p).pipe(s);
  };

  // Optional demo sign-in gate for copies made from a signed-in session: the copy holds account data, so it asks for a made-up
  // username and password (never the real account's). The gate cookie only says "this browser typed the demo credentials".
  const gatePage = (next, err) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sign in</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f5f9;font-family:system-ui,Segoe UI,Tahoma,sans-serif;color:#1c2536}form{background:#fff;padding:32px;border-radius:14px;box-shadow:0 8px 30px #0001;width:min(380px,92vw)}h1{font-size:20px;margin:0 0 4px}p{margin:0 0 18px;color:#667;font-size:13px}label{display:block;font-size:13px;margin:12px 0 4px}input{width:100%;padding:10px 12px;border:1px solid #cfd6e4;border-radius:8px;font-size:14px}button{margin-top:18px;width:100%;padding:11px;border:0;border-radius:8px;background:#2f5bea;color:#fff;font-size:15px;cursor:pointer}.e{color:#c0392b;font-size:13px;margin-top:10px}</style></head><body><form method="post" action="/__gate"><h1>تسجيل الدخول · Sign in</h1><p>نسخة تجريبية محلية · Local demo copy</p><input type="hidden" name="next" value="${String(next || "/").replace(/[^\w\-./?=&%]/g, "")}"><label>اسم المستخدم · Username</label><input name="user" autocomplete="username" autofocus required><label>كلمة المرور · Password</label><input name="pass" type="password" autocomplete="current-password" required><button>دخول · Sign in</button>${err ? '<div class="e">بيانات غير صحيحة · Wrong username or password</div>' : ""}</form></body></html>`;
  const hasGate = (q) => /(?:^|;\s*)gitobe_gate=ok(?:;|$)/.test(q.headers.cookie || "");
  return async (q, s) => {
    if (gate) {
      const raw = q.url.split("?")[0];
      if (raw === "/__gate/logout") { s.statusCode = 302; s.setHeader("set-cookie", "gitobe_gate=; Path=/; Max-Age=0"); s.setHeader("location", "/"); return s.end(); }
      if (raw === "/__gate" && q.method === "POST") {
        const chunks = []; for await (const c of q) chunks.push(c); const f = new URLSearchParams(Buffer.concat(chunks).toString("utf8"));
        if (f.get("user") === gate.user && f.get("pass") === gate.pass) { s.statusCode = 302; s.setHeader("set-cookie", "gitobe_gate=ok; Path=/; SameSite=Lax; HttpOnly"); s.setHeader("location", f.get("next") || "/"); return s.end(); }
        s.statusCode = 401; s.setHeader("content-type", "text/html; charset=utf-8"); return s.end(gatePage(f.get("next"), true));
      }
      if (!hasGate(q)) {
        if (q.method === "GET" && (q.headers.accept || "").includes("text/html")) { s.statusCode = 200; s.setHeader("content-type", "text/html; charset=utf-8"); return s.end(gatePage(q.url)); }
        s.statusCode = 401; s.setHeader("content-type", "text/plain"); return s.end("sign in first");
      }
    }
    let u = "/";
    try { u = decodeURIComponent(q.url.split("?")[0]); } catch { /* keep "/" */ }
    // 1) recorded API response (stand-in backend). Non-GET requests are matched by a hash of their body.
    let reqBody = null; const needBody = q.method !== "GET" && q.method !== "HEAD";
    if (needBody) { const chunks = []; for await (const c of q) chunks.push(c); reqBody = Buffer.concat(chunks); }
    const rec = api[apiKey(q.method, q.url, reqBody?.toString("utf8"))] || api[`${q.method} ${q.url}`];
    if (rec) { s.statusCode = rec.status; s.setHeader("content-type", rec.ct || "application/json"); s.setHeader("access-control-allow-origin", "*"); return s.end(Buffer.from(rec.body, "base64")); }
    if (q.method === "OPTIONS") { s.statusCode = 204; s.setHeader("access-control-allow-origin", "*"); s.setHeader("access-control-allow-headers", "*"); s.setHeader("access-control-allow-methods", "*"); return s.end(); }
    // the running copy of a signed-in app opens on its saved landing page (its own "/" would bounce to the login screen)
    if (landing && landing !== "/" && u === "/" && q.method === "GET" && (q.headers.accept || "").includes("text/html")) { s.statusCode = 302; s.setHeader("location", landing); return s.end(); }
    // 2) saved file: same path, assets/<host>/<path>, or a saved page <path>/index.html
    if (u !== "/") {
      // assets saved with a query string (e.g. font.woff2?v=7.4) are stored as <name>_<md5(query)[:6]>
      const qs = q.url.includes("?") ? "?" + q.url.split("?").slice(1).join("?") : "";
      const hashed = qs ? "_" + createHash("md5").update(qs).digest("hex").slice(0, 6) : "";
      for (const p of [path.join(root, u), path.join(root, "assets", host, u), path.join(root, u, "index.html"), ...(hashed ? [path.join(root, "assets", host, u + hashed), path.join(root, u + hashed)] : [])]) if (isFile(p)) return send(s, p);
    }
    // 3) not saved and not a page navigation -> forward to the original site (unless offline)
    const proxyHost = u.startsWith("/__proxy/") ? u.split("/")[2] : null;
    const wantsPage = !proxyHost && q.method === "GET" && (q.headers.accept || "").includes("text/html") && !path.extname(u);
    if (u !== "/" && !wantsPage) {
      if (offline) { s.statusCode = 404; return s.end("offline: not captured"); }
      onProxy(q.method + " " + q.url);
      try {
        const target = proxyHost ? `https://${proxyHost}${q.url.slice(("/__proxy/" + proxyHost).length) || "/"}` : origin + q.url;
        const h = { "user-agent": q.headers["user-agent"] || "", accept: q.headers.accept || "*/*", origin, referer: origin + "/" };
        for (const k of ["content-type", "authorization", "x-requested-with", "accept-language"]) if (q.headers[k]) h[k] = q.headers[k];
        for (const k of Object.keys(q.headers)) if (/^x-(?!forwarded)/i.test(k)) h[k] = q.headers[k];
        const ck = cookiesFor?.(target); if (ck) h.cookie = ck;
        const r = await fetch(target, { method: q.method, headers: h, body: needBody ? reqBody : undefined });
        s.statusCode = r.status; s.setHeader("content-type", r.headers.get("content-type") || "application/octet-stream"); s.setHeader("access-control-allow-origin", "*");
        return s.end(Buffer.from(await r.arrayBuffer()));
      } catch { s.statusCode = 502; return s.end("proxy error"); }
    }
    send(s, path.join(root, "index.html"));
  };
}
