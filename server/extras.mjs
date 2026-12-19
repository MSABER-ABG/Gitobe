// Extra agents for Gitobe.
// - crawl helpers: breadth-first page discovery that never follows destructive links
// - motionProbe: what animates / which widgets exist (idea and approach from REA-Web by Atharv Jadav, MIT)
// - buildBackend: the backend contract observable from the client (endpoints, schemas, samples, GraphQL operations)
// - tileReport: tile-by-tile visual comparison with a heatmap of the worst tile (idea from REA-Web compare.mjs, MIT)
import { mkdirSync, writeFileSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import { apiKey } from "./mirror-handler.mjs";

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

// ---------- features ----------
export async function featureScan(page) {
  return page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const txt = (e) => (e.innerText || e.getAttribute("aria-label") || e.value || "").trim().replace(/\s+/g, " ").slice(0, 60);
    const uniq = (a) => [...new Set(a.filter(Boolean))];
    return {
      title: document.title, path: location.pathname,
      headings: uniq([...document.querySelectorAll("h1,h2,h3")].filter(vis).map(txt)).slice(0, 30),
      nav: uniq([...document.querySelectorAll("nav a,nav button,aside a,aside button,[role=menuitem],[role=tab]")].filter(vis).map(txt)).slice(0, 60),
      buttons: uniq([...document.querySelectorAll("button,[role=button]")].filter(vis).map(txt)).slice(0, 60),
      inputs: uniq([...document.querySelectorAll("input,select,textarea")].filter((e) => e.type !== "hidden" && vis(e)).map((e) => `${e.tagName.toLowerCase()}${e.type ? ":" + e.type : ""} ${e.name || e.placeholder || e.getAttribute("aria-label") || ""}`.trim())).slice(0, 40),
      tables: [...document.querySelectorAll("table")].filter(vis).map((t) => [...t.querySelectorAll("th")].map((h) => h.innerText.trim()).filter(Boolean)).slice(0, 10),
      charts: document.querySelectorAll("canvas,.recharts-wrapper,.apexcharts-canvas,svg[role=img]").length,
      cards: uniq([...document.querySelectorAll("[class*=card i] h2,[class*=card i] h3,[class*=card i] [class*=title i]")].filter(vis).map(txt)).slice(0, 30),
    };
  }).catch(() => null);
}

// ---------- click-through discovery of JS-routed pages ----------
// Only navigation-looking controls inside menus/sidebars are clicked; anything that creates, changes, sends or pays is skipped,
// and every non-GET request (except GraphQL queries) is blocked while exploring, so nothing can be modified on the site.
const MUTATING = /(log-?out|sign-?out|delete|remove|destroy|create|new\b|add\b|invite|upgrade|buy|pay|purchase|subscribe|save|publish|send|submit|generate|import|upload|duplicate|share|cancel|trash|archive|deactivate|disconnect|revoke|حذف|إنشاء|انشاء|جديد|إضافة|اضافة|دعوة|ترقية|شراء|دفع|حفظ|نشر|إرسال|ارسال|خروج|arabic|english|french|german|spanish|italian|turkish|العربية|الإنجليزية|الفرنسية|الألمانية|mark all|clear all|unread|^read$|^all$|close sidebar|open sidebar|administrator|abmelden|ausloggen|dunkel|helles|löschen|entfernen|speichern|senden|hinzufügen|erstellen|déconnexion|cerrar sesión|user ?guide|guide|help|hilfe|support|notification|benachrichtigung|^(en|de|ar|fr|es|it|tr)$|deutsch|english|français|español|العربية|language|lang\b|theme|dark|light|appearance|mode\b|اللغة|المظهر)/i;
export async function exploreNav(page, { startUrl, takeSnap, max = 30, log = () => {} }) {
  const origin = new URL(startUrl).origin; const startPath = pathKey(startUrl); const found = [];
  const guard = async (route) => {
    const r = route.request(); const m = r.method();
    if (m === "GET" || m === "HEAD" || m === "OPTIONS") return route.continue();
    const body = r.postData() || "";
    if (m === "POST" && /"query"\s*:/.test(body) && !/\bmutation\b/.test(body)) return route.continue();
    return route.abort("blockedbyclient");
  };
  await page.route("**/*", guard);
  const openMenusRaw = () => page.evaluate(() => {
    let n = 0; const re = /(open|toggle|expand|show)[^a-z]*(side ?bar|menu|navigation|nav|drawer)|hamburger|menu-?toggle|sidebar-?toggle/i;
    for (const el of document.querySelectorAll("button,[role=button],a:not([href])")) { const t = `${el.getAttribute("aria-label") || ""} ${el.title || ""} ${el.innerText || ""} ${el.className || ""}`; if (re.test(t) && el.getBoundingClientRect().width > 0 && !/close/i.test(t)) { el.click(); n++; if (n >= 2) break; } }
    for (const g of document.querySelectorAll("nav [aria-expanded=false],aside [aria-expanded=false],[class*=sidebar i] [aria-expanded=false],[id*=sidebar i] [aria-expanded=false]")) { if (g.getBoundingClientRect().width > 0 && !/(log-?out|sign-?out|خروج)/i.test(g.innerText || "")) { g.click(); n++; } }
    return n;
  }).catch(() => 0);
  // Toggle buttons flip a state the app remembers between loads, so click one only when the sidebar is really closed right now.
  const sideVisible = () => page.evaluate(() => Math.max(0, ...[...document.querySelectorAll("aside,#sidebar-menu,[class*=sidebar-menu i],[class*=sidenav i]")].map((e) => { const r = e.getBoundingClientRect(); const n = (e.innerText || "").trim().length; return r.right > 0 && r.width > 0 && n > 20 ? n : 0; }))).catch(() => 0);
  const openMenus = async () => {
    for (let i = 0; i < 3; i++) {
      if ((await sideVisible()) > 0) return i ? 1 : 0;
      // a real click on the "open sidebar" button (its label flips to "close" once open, so this never closes an open one)
      const btn = page.getByRole("button", { name: /(open|toggle|show|expand)[^a-z]*(side ?bar|menu|navigation|drawer)|hamburger/i }).first();
      if (await btn.count()) await btn.click({ timeout: 2500 }).catch(() => {}); else await openMenusRaw();
      await page.waitForTimeout(900);
    }
    return (await sideVisible()) > 0 ? 1 : 0;
  };
  try {
    if (await openMenus()) await page.waitForTimeout(800);
    found.menuLinks = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin) && !h.includes("#"))).catch(() => []);
    const listLabels = () => page.evaluate((src) => {
      const bad = new RegExp(src, "i"); const out = []; const side = []; const seen = new Set();
      // nearest ancestor that is a sidebar. A whole-page layout root that merely carries a state class ("sidebar-collapsed") is not one.
      const SIDE = "[id*=sidebar i],[class*=sidebar i],[class*=sidenav i],aside";
      const sideOf = (el) => { for (let a = el; a; a = a.parentElement) { if (!a.matches?.(SIDE)) continue; const r = a.getBoundingClientRect(); if (innerWidth && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9) continue; return a; } return null; };
      const roots = document.querySelectorAll("nav,aside,[role=navigation],[role=tablist],[class*=sidebar i],[class*=sidenav i],[class*=menu i],[class*=navbar i],header");
      for (const root of roots) for (const el of root.querySelectorAll("a:not([href]),a[href='#'],a[href^='javascript'],[role=menuitem],[role=tab],[role=link],button,li[tabindex],div[tabindex],li[class*=item i],[class*=nav-item i],[class*=menu-item i]")) {
        const r = el.getBoundingClientRect(); if ((!r.width || !r.height) && !(sideOf(el) || el.closest("nav"))) continue;
        const t = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "); if (!t || t.length > 40 || seen.has(t) || bad.test(t) || bad.test(el.getAttribute("aria-label") || "")) continue;
        if (!sideOf(el) && el.closest("header,[class*=lang i],[class*=theme i],[class*=dropdown i],[class*=topbar i],[class*=profile i],[class*=user i],[class*=setting i]")) continue;
        if (el.closest("form,[class*=ag-chart i],[class*=chart i],[class*=legend i],canvas,svg") || el.matches("[type=submit]")) continue;
        seen.add(t); (sideOf(el) ? side : out).push(t);
      }
      return side.length ? side : ([...document.querySelectorAll(SIDE)].some((e) => { const r = e.getBoundingClientRect(); return !(r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9); }) ? [] : out); // with a sidebar, only sidebar items are clicked (header/user menus hold log-out, language and theme)
    }, MUTATING.source).catch(() => []);
    const done = new Set();
    // A real mouse click on the visible element (inside the sidebar when there is one): Angular/React menus often listen on the
    // inner <a>, so el.click() on the wrapper <li> does nothing. Falls back to a DOM click.
    const clickLabel = async (t) => {
      try {
        for (const scope of [page.locator("aside,#sidebar-menu,[class*=sidebar-menu i],[class*=sidenav i]"), page]) {
          const loc = scope.getByText(t, { exact: true }).filter({ visible: true });
          if (await loc.count()) { await loc.first().click({ timeout: 3000 }); return true; }
        }
      } catch { /* fall through */ }
      return page.evaluate((t) => {
        const els = document.querySelectorAll("a:not([href]),a[href='#'],a[href^='javascript'],[role=menuitem],[role=tab],[role=link],button,li[tabindex],div[tabindex],li,[class*=nav-item i],[class*=menu-item i]");
        for (const el of els) { const x = (el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "); if (x === t) { el.click(); return true; } }
        return false;
      }, t).catch(() => false);
    };
    const reset = async () => { await page.goto(startUrl, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {}); await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(1200); if (await openMenus()) await page.waitForTimeout(800); };
    const waitNav = async (before) => { for (let k = 0; k < 24 && page.url() === before; k++) await page.waitForTimeout(300); await page.waitForTimeout(500); };
    const capture = async (label) => {
      const now = page.url(); let np; try { np = pathKey(now); } catch { np = null; }
      if (!(np && new URL(now).origin === origin && np !== startPath && !found.some((f) => f.path === np) && !UNSAFE_LINK.test(np))) return false;
      await page.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => {});
      const snap = await takeSnap(page); const feat = await featureScan(page);
      const links = await page.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin) && !h.includes("#"))).catch(() => []);
      found.push({ path: np, label, snap, feat, links }); log(`صفحة جديدة بالنقر على «${label}» → ${np}`);
      return true;
    };
    for (let pass = 0; pass < 3; pass++) {
    const labels = (await listLabels()).filter((l) => !done.has(l)); if (!labels.length) break; log(`عناصر تنقّل مرشّحة (جولة ${pass + 1}): ${labels.length} — ${labels.slice(0, 12).join(" | ")}`);
    for (const label of labels.slice(0, max)) {
      done.add(label);
      if (pathKey(page.url()) !== startPath) await reset();
      const known = new Set(await listLabels());
      const before = page.url();
      if (!(await clickLabel(label))) { await reset(); if (!(await clickLabel(label))) { log(`  تعذّر النقر على «${label}»`); continue; } }
      await waitNav(before);
      log(`  «${label}» → ${(() => { try { return pathKey(page.url()); } catch { return "?"; } })()}`);
      if (await capture(label)) { await reset(); continue; }
      if (page.url() === before) {
        // no navigation: a collapsible group? Its children appear as new sidebar labels — click each one inside the expanded group.
        await page.waitForTimeout(500);
        const kids = (await listLabels()).filter((l) => !known.has(l) && !done.has(l));
        if (kids.length) log(`مجموعة «${label}» تحوي ${kids.length}: ${kids.slice(0, 12).join(" | ")}`);
        for (const kid of kids.slice(0, max)) {
          done.add(kid); const b2 = page.url();
          if (!(await clickLabel(kid))) continue;
          await waitNav(b2);
          if (await capture(`${label} › ${kid}`)) { await reset(); await clickLabel(label); await page.waitForTimeout(700); }
          else if (page.url() !== b2) await page.goBack().catch(() => {});
        }
      } else { await page.keyboard.press("Escape").catch(() => {}); if (page.url() !== before) await page.goBack().catch(() => {}); }
    }
    }
  } finally { await page.unroute("**/*", guard).catch(() => {}); }
  return found;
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

// ---------- privacy: no real person's data leaves a signed-in capture ----------
// Replaces, in every text file of a finished copy: all e-mail addresses (the account's and any other person's seen in API
// data), the account's id, its first/last name, and the first/last-name fields of recorded API data. Run twice = same result.
export const DEMO_EMAIL = "demo.parent@example.test";
export const FAKE_ID = "de0de0de0de0de0de0de0de0de0de0de";
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g;
const BIN_EXT = /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|eot|otf|zip|mp4|webm|mp3|pdf|map|gz|br|bin|avif)$/i;
const CODE_EXT = /\.(m?js|css|scss|ts|cjs)$/i;
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function walkFiles(dir, acc = []) { for (const e of readdirSync(dir, { withFileTypes: true })) { if (e.name === "node_modules" || e.name === ".git") continue; const f = join(dir, e.name); e.isDirectory() ? walkFiles(f, acc) : acc.push(f); } return acc; }
export function anonymizeOut(out, pii = {}, log = () => {}) {
  const files = walkFiles(out).filter((f) => !BIN_EXT.test(f) && !/\.zip$/i.test(f) && !/MANIFEST\.sha256/.test(f));
  const isApi = (f) => /[\\/]capture[\\/]api\.json$/.test(f);
  const decodeApi = (f) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return null; } };
  const textCt = (ct) => /json|text|xml|html|javascript|svg/i.test(ct || "");
  // pass 1: every e-mail address that appears in data files (and in decoded API bodies)
  const emails = new Map(); for (const e of pii.emails || []) emails.set(e.toLowerCase(), DEMO_EMAIL);
  // display names ("displayName":"code ai") and the workspace names built from them ("code ai's Workspace") are personal too
  const displays = new Set(); const DISP_RX = /\\*"(?:displayName|fullName|userName)\\*"\s*:\s*\\*"([^"\\]{3,40})/g;
  const noteDisp = (str) => { for (const m of str.matchAll(DISP_RX)) { const v = m[1].trim(); if (v && !/^(demo|demo user|user|admin|administrator|null|undefined)$/i.test(v) && !/@/.test(v)) displays.add(v); } };
  const note = (str) => { noteDisp(str); for (const m of str.match(EMAIL_RE) || []) { const k = m.toLowerCase(); if (!emails.has(k) && !/@example\.test$/i.test(k)) emails.set(k, `demo.user${emails.size}@example.test`); } };
  const apiDocs = new Map();
  for (const f of files) {
    if (isApi(f)) { const d = decodeApi(f); if (d) { apiDocs.set(f, d); for (const r of Object.values(d)) if (r && r.body && textCt(r.ct)) { try { note(Buffer.from(r.body, "base64").toString("utf8")); } catch { /* skip */ } } } continue; }
    if (CODE_EXT.test(f)) continue; if (statSync(f).size > 20e6) continue;
    try { note(readFileSync(f, "utf8")); } catch { /* skip */ }
  }
  // the same address also travels URL-encoded in request bodies and query strings ("a%40b.com")
  for (const [e, r] of [...emails]) { const ee = encodeURIComponent(e).toLowerCase(), er = encodeURIComponent(r); if (ee !== e && !emails.has(ee)) emails.set(ee, er); }
  const list = [...emails.keys()].sort((a, b) => b.length - a.length);
  const emailRx = list.length ? new RegExp(list.map(esc).join("|"), "gi") : null;
  const ids = [...(pii.ids || [])].filter((x) => x && x !== FAKE_ID);
  const nameRx = (v) => (v && v.length > 1 ? new RegExp(`\\b${esc(v)}\\b`, "g") : null);
  const firstRx = nameRx(pii.first), lastRx = nameRx(pii.last);
  const dispList = [...displays].sort((x, y) => y.length - x.length);
  const dispRx = dispList.length ? new RegExp(dispList.map(esc).join("|"), "g") : null;
  const KEY_RX = /(\\*"\w*?(first|last)[ _-]?name\w*\\*"\s*:\s*\\*")([^"\\]*)/gi;
  const scrub = (s, data) => {
    if (emailRx && /@|%40/i.test(s)) s = s.replace(emailRx, (m) => emails.get(m.toLowerCase()) || m);
    for (const id of ids) if (s.includes(id)) s = s.split(id).join(FAKE_ID);
    if (data) {
      s = s.replace(KEY_RX, (_m, a, w) => a + (/^first/i.test(w) ? "Demo" : "User"));
      if (firstRx) s = s.replace(firstRx, "Demo"); if (lastRx) s = s.replace(lastRx, "User");
      if (dispRx) s = s.replace(dispRx, (m, off, str) => (str[off + m.length] === "'" ? "Demo" : "Demo User"));
    }
    return s;
  };
  let changed = 0;
  for (const f of files) {
    try {
      if (apiDocs.has(f)) {
        let d = apiDocs.get(f); let dirty = false;
        // request keys carry ids and e-mails too (".../guardians/<id>"): rename them so replay still matches the anonymised app
        const d2 = {}; for (const [k, v] of Object.entries(d)) {
          let nk = scrub(k, false);
          if (v && typeof v.req === "string") { const nr = scrub(v.req, true); if (nr !== v.req) { v.req = nr; dirty = true; const m = /^(\S+) (.*?)( #[0-9a-f]+)?$/.exec(k); if (m) nk = apiKey(m[1], scrub(m[2], false), nr); } } // the stored request body holds ids too: rekey so replay matches what the anonymised app sends
          if (nk !== k) dirty = true; d2[nk] = v;
        } d = d2;
        for (const r of Object.values(d)) { if (!(r && r.body && textCt(r.ct))) continue; const t = Buffer.from(r.body, "base64").toString("utf8"); const n = scrub(t, true); if (n !== t) { r.body = Buffer.from(n, "utf8").toString("base64"); dirty = true; } }
        if (dirty) { writeFileSync(f, JSON.stringify(d)); changed++; } continue;
      }
      if (statSync(f).size > 60e6) continue;
      const code = CODE_EXT.test(f); const t = readFileSync(f, "utf8"); const n = scrub(t, !code); if (n !== t) { writeFileSync(f, n); changed++; }
    } catch { /* unreadable: leave */ }
  }
  log(`إخفاء البيانات الشخصية: ${emails.size} بريد إلكتروني استُبدل، ${changed} ملف عُدّل`);
  const map = [["email", "الأصل / original", "البديل / replacement"], ...[...emails.entries()].map(([a, b]) => ["email", a, b])];
  for (const d of dispList) map.push(["display-name", d, "Demo User"]);
  for (const id of ids) map.push(["account-id", id, FAKE_ID]); if (pii.first) map.push(["first-name", pii.first, "Demo"]); if (pii.last) map.push(["last-name", pii.last, "User"]);
  return { emails: emails.size, files: changed, map };
}

// ---------- fidelity: how close is the running copy to the signed-in original, page by page ----------
// For each page whose original screenshot + feature scan were taken from the real signed-in site, load the same path in the copy
// and compare: look (pixels, 1280x800 viewport), structure (headings, menu, buttons, inputs, tables, cards) and "it renders".
const jac = (a, b) => { const A = new Set(a.map((x) => String(x).toLowerCase().trim()).filter(Boolean)), B = new Set(b.map((x) => String(x).toLowerCase().trim()).filter(Boolean)); if (!A.size && !B.size) return null; let i = 0; for (const x of A) if (B.has(x)) i++; return i / (A.size + B.size - i); };
export async function fidelityReport({ browser, base, shots, features, compare, log = () => {}, max = 40 }) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addCookies([{ name: "gitobe_gate", value: "ok", url: base }]).catch(() => {});
  const pages = []; let missing = 0;
  try {
    for (const [key, orig] of [...shots.entries()].slice(0, max)) {
      const W = orig.readUInt32BE(16), H = orig.readUInt32BE(20); if (W < 300 || W > 3000 || H < 300 || H > 3000) continue;
      const pg = await ctx.newPage(); await pg.setViewportSize({ width: W, height: H }); let miss = 0;
      pg.on("response", (r) => { const t = r.request().resourceType(); if ((t === "fetch" || t === "xhr") && (r.status() === 404 || r.status() === 502)) miss++; });
      try {
        await pg.goto(base + key, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
        await pg.waitForLoadState("networkidle", { timeout: 9000 }).catch(() => {}); await pg.waitForTimeout(1500);
        const shot = await pg.screenshot({ type: "png" }); const visual = compare(orig, shot);
        const feat = await featureScan(pg).catch(() => null); const ref = features?.[key];
        const txt = await pg.evaluate(() => document.body.innerText.trim()).catch(() => "");
        const rendered = txt.length > 30 && !/\/(login|signin|sign-in)\b/i.test(new URL(pg.url()).pathname) ? 1 : 0;
        let structure = null;
        if (ref && feat) { const cats = ["headings", "nav", "buttons", "inputs", "cards"].map((c) => jac(ref[c] || [], feat[c] || [])); cats.push(jac((ref.tables || []).flat(), (feat.tables || []).flat())); const v = cats.filter((x) => x !== null); if (v.length) structure = Math.round((100 * v.reduce((a, b) => a + b, 0)) / v.length); }
        const score = structure === null ? Math.round(0.6 * visual + 40 * rendered) : Math.round(0.4 * visual + 0.4 * structure + 20 * rendered);
        pages.push({ path: key, visual, structure, rendered, missingApi: miss, score }); missing += miss;
        log(`  ${key}: مظهر ${visual}% · بنية ${structure ?? "—"}% · ${rendered ? "يُعرض" : "لا يُعرض"} · API ناقص ${miss} → ${score}%`);
      } catch { pages.push({ path: key, visual: 0, structure: null, rendered: 0, missingApi: miss, score: 0 }); }
      finally { await pg.close().catch(() => {}); }
    }
  } finally { await ctx.close().catch(() => {}); }
  const avg = (k) => { const v = pages.map((p) => p[k]).filter((x) => x !== null && x !== undefined); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  return { overall: avg("score"), visual: avg("visual"), structure: avg("structure"), rendered: Math.round(100 * (avg("rendered") ?? 0)), pages, pagesCount: pages.length, missingApi: missing };
}
