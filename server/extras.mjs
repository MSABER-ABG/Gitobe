// Extra agents for Gitobe.
// - crawl helpers: breadth-first page discovery that never follows destructive links
// - motionProbe: what animates / which widgets exist (idea and approach from REA-Web by Atharv Jadav, MIT)
// - buildBackend: the backend contract observable from the client (endpoints, schemas, samples, GraphQL operations)
// - tileReport: tile-by-tile visual comparison with a heatmap of the worst tile (idea from REA-Web compare.mjs, MIT)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";

// ---------- crawl ----------
// Links that change state or end the session must never be opened by an automated visit.
export const UNSAFE_LINK = /(log-?out|sign-?out|signoff|delete|remove|destroy|unsubscribe|deactivate|revoke|disconnect|checkout|payment|\/pay\b|purchase|cancel)/i;
export const pathKey = (u) => { const x = new URL(u); return x.pathname.replace(/\/+$/, "") || "/"; };

// ---------- motion & widgets ----------
export async function motionProbe(page) {
  return page.evaluate(() => {
    const anims = document.getAnimations ? document.getAnimations() : [];
    const css = anims.map((a) => ({ type: a.constructor.name, name: a.animationName || a.transitionProperty || "", target: (a.effect?.target?.tagName || "").toLowerCase(), ms: a.effect?.getTiming?.().duration, loop: a.effect?.getTiming?.().iterations === Infinity })).slice(0, 60);
    const frames = new Set(); for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) if (r.type === CSSRule.KEYFRAMES_RULE) frames.add(r.name); } catch { /* cross-origin */ } }
    const libs = []; const w = window;
    for (const [n, t] of [["GSAP", w.gsap], ["Framer Motion", document.querySelector("[data-framer-appear-id],[data-projection-id]")], ["Lottie", w.lottie || document.querySelector("lottie-player,dotlottie-player")], ["Swiper", w.Swiper || document.querySelector(".swiper")], ["Three.js", w.THREE], ["AOS", w.AOS], ["ScrollTrigger", w.ScrollTrigger], ["Chart.js", w.Chart], ["D3", w.d3]]) if (t) libs.push(n);
    const q = (s) => document.querySelectorAll(s).length;
    return {
      animations: css, keyframes: [...frames].slice(0, 80), libraries: libs,
      loops: css.filter((c) => c.loop).length,
      widgets: { tabs: q("[role=tablist]"), accordions: q("[aria-expanded],details"), carousels: q(".swiper,.carousel,.slick-slider,[aria-roledescription=carousel]"), dialogs: q("[role=dialog],dialog"), menus: q("[role=menu],[role=menubar]"), forms: q("form"), tables: q("table,[role=grid]"), charts: q("canvas,svg[role=img],.recharts-wrapper,.apexcharts-canvas"), videos: q("video"), iframes: q("iframe") },
      sticky: [...document.querySelectorAll("header,nav,aside,div")].filter((e) => { const p = getComputedStyle(e).position; return (p === "sticky" || p === "fixed") && e.offsetHeight > 20; }).length,
    };
  }).catch(() => null);
}

// ---------- backend inventory ----------
const SEG_ID = /^(?:\d+|[0-9a-f]{8}-[0-9a-f-]{27}|[0-9a-f]{16,}|[A-Za-z0-9_-]{20,})$/i;
function parseKey(k) {
  const m = k.match(/^(\w+) (\S+?)(?: #([0-9a-f]+))?$/); if (!m) return null;
  let [, method, pq, hash] = m; let host = "(same origin)";
  if (pq.startsWith("/__proxy/")) { const parts = pq.split("/"); host = parts[2]; pq = "/" + parts.slice(3).join("/"); }
  const [pathname, query = ""] = pq.split("?");
  return { method, host, pathname, query, hash };
}
const normPath = (p) => p.split("/").map((s) => (SEG_ID.test(s) ? "{id}" : s)).join("/");
function infer(v, depth = 0) {
  if (v === null) return { type: "null" };
  if (Array.isArray(v)) { const items = v.slice(0, 20).map((x) => infer(x, depth + 1)); return { type: "array", items: items.length ? mergeSchemas(items) : {} }; }
  if (typeof v === "object") { if (depth > 6) return { type: "object" }; const properties = {}; for (const [k, x] of Object.entries(v).slice(0, 80)) properties[k] = infer(x, depth + 1); return { type: "object", properties }; }
  return { type: typeof v === "number" ? (Number.isInteger(v) ? "integer" : "number") : typeof v };
}
function mergeSchemas(list) {
  const types = [...new Set(list.map((s) => s.type))]; if (types.length > 1) return { oneOf: types.map((t) => list.find((s) => s.type === t)) };
  if (types[0] === "object") { const props = {}; for (const s of list) for (const [k, v] of Object.entries(s.properties || {})) props[k] = props[k] ? mergeSchemas([props[k], v]) : v; return { type: "object", properties: props }; }
  if (types[0] === "array") return { type: "array", items: mergeSchemas(list.map((s) => s.items || {})) };
  return list[0];
}

export function buildBackend(ctx, out, { host }) {
  const dir = join(out, "backend"); mkdirSync(join(dir, "samples"), { recursive: true });
  const groups = new Map(); let n = 0;
  for (const [key, rec] of Object.entries(ctx.apiRec || {})) {
    const k = parseKey(key); if (!k) continue;
    const id = `${k.method} ${k.host} ${normPath(k.pathname)}`;
    const g = groups.get(id) || { ...k, path: normPath(k.pathname), calls: [], statuses: new Set(), queries: new Set(), ops: new Set() };
    g.statuses.add(rec.status); if (k.query) g.queries.add(k.query.split("&").map((p) => p.split("=")[0]).join("&"));
    let json = null; try { if (/json/i.test(rec.ct || "")) json = JSON.parse(Buffer.from(rec.body, "base64").toString("utf8")); } catch { /* not json */ }
    if (rec.req && /graphql/i.test(k.pathname)) { try { const r = JSON.parse(rec.req); const o = r.operationName || (r.query || "").match(/(?:query|mutation|subscription)\s+(\w+)/)?.[1]; if (o) g.ops.add(`${/mutation/.test(r.query || "") ? "mutation" : "query"} ${o}`); } catch { /* ignore */ } }
    g.calls.push({ key, status: rec.status, ct: rec.ct, json, req: rec.req ? rec.req.slice(0, 600) : undefined, bytes: Buffer.from(rec.body, "base64").length });
    groups.set(id, g);
  }
  const paths = {}; const rows = [];
  for (const g of groups.values()) {
    const withJson = g.calls.filter((c) => c.json !== null); const schema = withJson.length ? mergeSchemas(withJson.map((c) => infer(c.json))) : null;
    if (withJson.length) writeFileSync(join(dir, "samples", `${String(++n).padStart(3, "0")}-${g.method}-${(g.host + g.path).replace(/[^\w]+/g, "_").slice(0, 80)}.json`), JSON.stringify({ method: g.method, host: g.host, path: g.path, requestSample: g.calls.find((c) => c.req)?.req, response: withJson[0].json }, null, 1));
    const p = (paths[`${g.host === "(same origin)" ? "" : "/" + g.host}${g.path}`] ||= {});
    p[g.method.toLowerCase()] = { summary: g.ops.size ? [...g.ops].join(", ") : undefined, parameters: [...g.queries].flatMap((q) => q.split("&").filter(Boolean).map((name) => ({ name, in: "query", schema: { type: "string" } }))), responses: Object.fromEntries([...g.statuses].map((s) => [String(s), { description: "observed", ...(schema ? { content: { "application/json": { schema } } } : {}) }])) };
    rows.push(`| ${g.method} | ${g.host} | \`${g.path}\` | ${[...g.statuses].join(",")} | ${g.calls.length} | ${[...g.ops].join("<br>") || "—"} |`);
  }
  writeFileSync(join(dir, "openapi.json"), JSON.stringify({ openapi: "3.0.3", info: { title: `${host} — observed backend contract`, version: "observed", description: "Inferred by Gitobe from traffic seen in the browser. Not the server's own spec." }, paths }, null, 1));
  const cross = [...(ctx.crossApis || [])];
  const md = [`# Backend contract observed for ${host}`, "", "Everything here was **observed from the client** while the site ran: URLs, methods, status codes, response shapes and sample data. It is not the server's source code, database or private logic, which are not reachable from a browser.", "",
    `Endpoints: ${rows.length} · recorded responses: ${Object.keys(ctx.apiRec || {}).length} · external hosts: ${new Set(cross.map((c) => c.split(" ")[1]?.split("/")[2])).size}`, "",
    "| Method | Host | Path | Status | Calls | GraphQL ops |", "|---|---|---|---|---|---|", ...rows.sort(), "",
    "## Files", "- `openapi.json`: inferred OpenAPI 3 description (response schemas merged from the samples).", "- `samples/`: one real response per endpoint, with a request sample when one was sent.", "- `../capture/api.json`: every recorded response; the copy replays it when running (`node serve.mjs`).", "",
    "## What cannot be recovered from the browser", "- Server code, database contents beyond what the pages requested, secrets, background jobs, permissions logic.", "- Endpoints this account never called (other roles' features, admin-only routes).", "- Write operations were not executed: only requests the page made on its own were recorded."].join("\n");
  writeFileSync(join(dir, "API.md"), md);
  return { endpoints: rows.length, hosts: new Set([...groups.values()].map((g) => g.host)).size, graphqlOps: [...groups.values()].reduce((a, g) => a + g.ops.size, 0) };
}

// ---------- tile comparison ----------
export function tileReport(aBuf, bBuf, tile = 900) {
  const a = PNG.sync.read(aBuf), b = PNG.sync.read(bBuf); const w = Math.min(a.width, b.width), H = Math.max(a.height, b.height); const tiles = [];
  let worst = null;
  for (let y0 = 0, i = 0; y0 < H; y0 += tile, i++) {
    let diff = 0, total = 0; const y1 = Math.min(H, y0 + tile);
    for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) {
      total++; if (y >= a.height || y >= b.height) { diff++; continue; }
      const p = (y * a.width + x) * 4, q = (y * b.width + x) * 4;
      if (Math.abs(a.data[p] - b.data[q]) > 24 || Math.abs(a.data[p + 1] - b.data[q + 1]) > 24 || Math.abs(a.data[p + 2] - b.data[q + 2]) > 24) diff++;
    }
    const pct = Math.round((1000 * diff) / Math.max(1, total)) / 10; tiles.push({ i, y: y0, mismatch: pct }); if (!worst || pct > worst.mismatch) worst = { i, y: y0, mismatch: pct };
  }
  let heat = null;
  if (worst && worst.mismatch > 0) {
    const h = Math.min(tile, H - worst.y); const png = new PNG({ width: w, height: h });
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const yy = worst.y + y, o = (y * w + x) * 4; const ok = yy < a.height && yy < b.height; const p = (yy * a.width + x) * 4, q = (yy * b.width + x) * 4;
      const bad = !ok || Math.abs(a.data[p] - b.data[q]) > 24 || Math.abs(a.data[p + 1] - b.data[q + 1]) > 24 || Math.abs(a.data[p + 2] - b.data[q + 2]) > 24;
      png.data[o] = bad ? 236 : 240; png.data[o + 1] = bad ? 72 : 240; png.data[o + 2] = bad ? 153 : 240; png.data[o + 3] = 255;
    }
    heat = PNG.sync.write(png);
  }
  return { tiles, worst, heat, heightA: a.height, heightB: b.height };
}
