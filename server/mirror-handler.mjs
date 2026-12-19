// Shared by the live preview inside Gitobe and by serve.mjs inside every downloaded ZIP.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".wasm": "application/wasm" };

export const apiKey = (method, pq, body) => method === "GET" || !body ? `${method} ${pq}` : `${method} ${pq} #${createHash("md5").update(body).digest("hex").slice(0, 10)}`;

// cookiesFor(url) and inject are only supplied by the local preview (never written into a ZIP).
export function makeHandler({ root, origin, host, api = {}, offline = false, onProxy = () => {}, cookiesFor = null, inject = "", landing = "" }) {
  root = path.resolve(root);
  const isFile = (p) => p.startsWith(root) && fs.existsSync(p) && fs.statSync(p).isFile();
  const send = (s, p) => {
    const ext = path.extname(p.replace(/_[0-9a-f]{6}$/, "")).toLowerCase(); s.setHeader("content-type", T[ext] || "application/octet-stream"); s.setHeader("access-control-allow-origin", "*");
    if (inject && ext === ".html") { let h = fs.readFileSync(p, "utf8"); h = /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, (m) => m + inject) : inject + h; return s.end(h); }
    fs.createReadStream(p).pipe(s);
  };
  return async (q, s) => {
    let u = "/";
    try { u = decodeURIComponent(q.url.split("?")[0]); } catch { /* keep "/" */ }
    // 1) recorded API response (stand-in backend). Non-GET requests are matched by a hash of their body.
    let reqBody = null; const needBody = q.method !== "GET" && q.method !== "HEAD";
    if (needBody) { const chunks = []; for await (const c of q) chunks.push(c); reqBody = Buffer.concat(chunks); }
    const rec = api[apiKey(q.method, q.url, reqBody?.toString("utf8"))] || api[`${q.method} ${q.url}`];
    if (rec) { s.statusCode = rec.status; s.setHeader("content-type", rec.ct || "application/json"); s.setHeader("access-control-allow-origin", "*"); return s.end(Buffer.from(rec.body, "base64")); }
    if (q.method === "OPTIONS") { s.statusCode = 204; s.setHeader("access-control-allow-origin", "*"); s.setHeader("access-control-allow-headers", "*"); s.setHeader("access-control-allow-methods", "*"); return s.end(); }
    // the running copy of a signed-in app opens on its saved landing page (its own "/" would bounce to the login screen)
    if (landing && u === "/" && q.method === "GET" && (q.headers.accept || "").includes("text/html")) { s.statusCode = 302; s.setHeader("location", landing); return s.end(); }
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
