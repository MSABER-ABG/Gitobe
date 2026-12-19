// Website reverse-engineering pipeline. Study -> Build -> Check -> Ready (the same four stages Craft Anything uses),
// executed by agents in sequence with a real headless browser, a live preview server and a visual check at three widths.
import { spawn } from "node:child_process";
import http from "node:http";
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, statSync, copyFileSync, cpSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, randomBytes } from "node:crypto";
import { transformSync } from "esbuild";
import { chromium } from "playwright-core";
import { PNG } from "pngjs";
import { RUNS, saveJob, loadJob, learning, recordRun } from "./store.mjs";
import { makeHandler, apiKey } from "./mirror-handler.mjs";
import { analyzeProtocols } from "./protocol.mjs";
import { UNSAFE_LINK, anonymizeOut, DEMO_EMAIL, FAKE_ID, fidelityReport, pathKey, motionProbe, buildBackend, tileReport, exploreNav, featureScan } from "./extras.mjs";
import { craftBin, craftSession, collect } from "./craft.mjs";
import { profileDir, hasSession, isLoginOpen, openRealChrome } from "./sessions.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
const TAR = process.platform === "win32" ? join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe") : "tar";
const WIDTHS = [[1280, 800], [768, 1024], [390, 844]];
export const STEPS = [["compliance", "Compliance Officer"], ["triage", "Triage Analyst"], ["toolsmith", "Toolsmith"], ["capture", "Browser Capture Agent"], ["craft", "Craft Anything Engine"], ["static", "Static Analyst"], ["tracer", "Feature Tracer"], ["specwriter", "Spec Writer"], ["builder", "Builder"], ["checker", "Visual Checker"], ["verifier", "Verifier"], ["documenter", "Documenter"]];

export const findBrowser = () => [process.env.GITOBE_BROWSER, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome", "/usr/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && existsSync(p)) || null;

// Bot-protection interstitials: the page is a small "prove you are human" document, not the site.
const CHALLENGES = [[/awsWafCookieDomainList|gokuProps|awswaf\.com/i, "AWS WAF"], [/Just a moment\.\.\.|cf-chl|challenge-platform|cf_chl_opt|Attention Required! \| Cloudflare/i, "Cloudflare"], [/px-captcha|_pxhd|perimeterx/i, "PerimeterX"], [/captcha-delivery\.com|datadome/i, "DataDome"], [/bm-verify|Reference\s*(&#35;|#)\s*\d+\.[0-9a-f]+/i, "Akamai"]];
export const isChallenge = (html) => {
  if (!html) return null;
  // a rendered snapshot can be huge (inlined styles) and still be nothing but the interstitial: judge those by title + markers
  if (html.length > 70000) return /<title>\s*(Just a moment\.\.\.|Attention Required! \| Cloudflare)/i.test(html) && /challenge-platform|cf-turnstile|_cf_chl|cf-chl/i.test(html) ? "Cloudflare" : null; for (const [re, name] of CHALLENGES) if (re.test(html)) return name; return null; };

const log = (job, line) => { job.logs.push(`[${new Date().toLocaleTimeString("en-GB")}] ${line}`); };
const sh = (cmd, args) => new Promise((ok, no) => { const p = spawn(cmd, args, { windowsHide: true }); let e = ""; p.stderr.on("data", (d) => { e += d; }); p.on("error", no); p.on("close", (c) => (c === 0 ? ok() : no(new Error(`${cmd} exit ${c}: ${e.slice(0, 200)}`)))); });
const sha = (f) => createHash("sha256").update(readFileSync(f)).digest("hex");
function walk(dir, base = dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) { const f = join(dir, e.name); if (e.isDirectory()) walk(f, base, out); else out.push(f.slice(base.length + 1).replace(/\\/g, "/")); }
  return out;
}
const safeName = (u) => { const x = new URL(u); let n = (x.hostname + x.pathname).replace(/[^\w./-]+/g, "_").replace(/\/+$/, ""); if (x.search) n += "_" + createHash("md5").update(x.search).digest("hex").slice(0, 6); return n.replace(/^\/+/, "").slice(0, 160) || "index"; };

// Sign-in state kept by the page itself (non-HttpOnly cookies / sessionStorage). Real tokens are never stored: JWTs keep their
// readable header and payload (expiry pushed out) but get a dummy signature, so the offline copy can start while the real
// server can never accept them.
const CRED_NAME = /token|auth|session|jwt|identity|name|user|login|logged.?in|sid|role|tenant|portal/i;
const OPAQUE_NAME = /session|token|auth|jwt|sid$|secret|key/i;
const EMAIL_ONLY = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function fakeJwt(v, pii) { const m = /^([\w-]+)\.([\w-]+)\.([\w-]*)$/.exec(v); if (!m) return null; try { const pl = JSON.parse(Buffer.from(m[2], "base64url").toString()); if (typeof pl !== "object") return null; pl.exp = 2000000000; for (const k of Object.keys(pl)) { const x = pl[k]; if (typeof x !== "string") continue; if (EMAIL_ONLY.test(x)) { pii?.emails.add(x); pl[k] = DEMO_EMAIL; } else if (/user.?id|identity/i.test(k) && /^[0-9a-f]{32}$/i.test(x)) { pii?.ids.add(x); pl[k] = FAKE_ID; } } return `${m[1]}.${Buffer.from(JSON.stringify(pl)).toString("base64url")}.offline`; } catch { return null; } }
function sanitizeCookies(raw, pii) { const out = {}; for (const kv of String(raw || "").split("; ")) { const i = kv.indexOf("="); if (i < 1) continue; const k = kv.slice(0, i); let v = kv.slice(i + 1); if (!CRED_NAME.test(k) || v.length > 3000) continue; let dv = v; try { dv = decodeURIComponent(v); } catch { /* keep */ } if (/first.?name/i.test(k)) { if (pii) pii.first = dv; v = "Demo"; } else if (/last.?name/i.test(k)) { if (pii) pii.last = dv; v = "User"; } else if (/^[0-9a-f]{32}$/i.test(dv) && /identity|user.?id/i.test(k)) { pii?.ids.add(dv); v = FAKE_ID; } else if (EMAIL_ONLY.test(dv)) { pii?.emails.add(dv); v = DEMO_EMAIL; } let fv = fakeJwt(v, pii);
    // opaque third-party session ids and analytics user ids (Intercom, Segment...) are real identifiers: never keep them
    if (!fv && OPAQUE_NAME.test(k) && v.length >= 16 && !/^(true|false)$/i.test(v)) fv = "offline-placeholder";
    if (!fv && /^ajs_user_id$|user.?id$/i.test(k) && v !== FAKE_ID) { pii?.ids.add(dv); fv = FAKE_ID; }
    out[k] = fv || v; } return out; }

export function rewriteHtml(html, assets, pathPrefix = "") {
  let h = html.replace(/<base[^>]*>/gi, "");
  for (const [u, rel] of Object.entries(assets)) {
    const x = new URL(u);
    for (const v of new Set([u, x.pathname + x.search, x.pathname])) h = h.split(`"${v}"`).join(`"${pathPrefix}${rel}"`).split(`'${v}'`).join(`'${pathPrefix}${rel}'`);
  }
  return h.replace(/\s(integrity|crossorigin)=["'][^"']*["']/gi, "");
}

// ---------- live preview servers (one per project, started on demand) ----------
const previews = new Map();
export async function startPreview(id) {
  if (previews.has(id)) return previews.get(id);
  const job = loadJob(id); if (!job?.outDir || !existsSync(join(job.outDir, "mirror"))) return null;
  const cfg = JSON.parse(readFileSync(join(job.outDir, "serve.config.json"), "utf8"));
  const apiFile = join(job.outDir, "capture", "api.json");
  const api = existsSync(apiFile) ? JSON.parse(readFileSync(apiFile, "utf8")) : {};
  const proxied = new Set();
  const server = http.createServer(makeHandler({ root: join(job.outDir, "mirror"), origin: cfg.origin, host: cfg.host, api, offline: cfg.offline, landing: cfg.landing, gate: cfg.gate || null, onProxy: (x) => proxied.add(x), inject: existsSync(join(job.outDir, "capture", "inject.html")) ? readFileSync(join(job.outDir, "capture", "inject.html"), "utf8") : "" }));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const pv = { server, port: server.address().port, proxied }; previews.set(id, pv); return pv;
}
export const stopPreview = (id) => { const p = previews.get(id); if (p) { p.server.close(); previews.delete(id); } };

export async function zipOut(job) {
  const zip = join(RUNS, job.id, `${job.name.replace(/[^\w.-]/g, "_")}-gitobe.zip`);
  await sh(TAR, ["-a", "-cf", zip, "-C", job.outDir, "."]); job.zip = zip; if (!job.files.includes(zip)) job.files.push(zip);
}

function compare(aBuf, bBuf) {
  const a = PNG.sync.read(aBuf), b = PNG.sync.read(bBuf); const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height); let same = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * a.width + x) * 4, j = (y * b.width + x) * 4;
    if (Math.abs(a.data[i] - b.data[j]) <= 16 && Math.abs(a.data[i + 1] - b.data[j + 1]) <= 16 && Math.abs(a.data[i + 2] - b.data[j + 2]) <= 16) same++;
  }
  return Math.round((100 * same) / (w * h));
}

// Capture one page in a real browser: every script/css/image/font it loads, the API calls it makes, its look and its links.
const SHOTS = new Map(); // path -> viewport screenshot of the ORIGINAL (signed-in) page, for the fidelity report
async function takeSnap(page) {
  const html = await takeSnapHtml(page);
  try { const k = pathKey(page.url()); if (html && !SHOTS.has(k)) SHOTS.set(k, await page.screenshot({ type: "png" })); } catch { /* optional */ }
  return html;
}
async function takeSnapHtml(page) {
  return page.evaluate(() => {
    for (const sh of document.styleSheets) { const n = sh.ownerNode; if (n && n.tagName === "STYLE" && !n.textContent.trim()) { try { n.textContent = [...sh.cssRules].map((r) => r.cssText).join(" "); } catch { /* cross-origin */ } } }
    const c = document.documentElement.cloneNode(true);
    c.querySelectorAll("script,noscript,link[rel=preload],link[rel=modulepreload],link[rel=prefetch]").forEach((e) => e.remove());
    c.querySelectorAll(".dropdown-menu,[class*=dropdown-menu]").forEach((e) => { e.classList.remove("show"); e.style.display = "none"; });
    return "<!DOCTYPE html>" + c.outerHTML;
  }).catch(() => null);
}

async function capturePage(br, url, { settleMs, recordApi, ctx, save, challengeWaitMs = 25000, onWait, explore = 0, onFound }) {
  const page = await br.newPage({ viewport: { width: 1280, height: 800 }, userAgent: UA });
  let docHtml = null; const docs = []; const origin = new URL(url).origin;
  if (recordApi) page.on("websocket", (ws) => {
    const url = ws.url(); const push = (dir) => (e) => { const L = (ctx.wsFrames ||= []); if (L.length >= 600) return; const raw = typeof e.payload === "string" ? Buffer.from(e.payload) : e.payload; L.push({ url, dir, op: typeof e.payload === "string" ? "text" : "binary", data: Buffer.from(raw).subarray(0, 2048).toString("base64") }); };
    ws.on("framereceived", push("in")); ws.on("framesent", push("out"));
  });
  page.on("response", async (r) => {
    try {
      const req = r.request(), u = r.url(), rt = req.resourceType();
      if (!/^https?:/.test(u) || (r.status() >= 400 && !((rt === "fetch" || rt === "xhr") && r.status() < 500 && r.status() !== 401))) return;
      if (rt === "document" && req.frame() === page.mainFrame()) { try { const body = await r.text(); docs.push({ status: r.status(), body: body.slice(0, 4e6), url: r.url() }); } catch { /* redirect */ } return; }
      if (rt === "fetch" || rt === "xhr") {
        const x = new URL(u); const b = await r.body();
        if (recordApi && b.length < 2e6) {
          const same = x.origin === origin, pq = same ? `${x.pathname}${x.search}` : `/__proxy/${x.host}${x.pathname}${x.search}`;
          ctx.apiRec[apiKey(req.method(), pq, req.postData() || "")] = { status: r.status(), ct: r.headers()["content-type"] || "application/json", body: b.toString("base64"), req: (req.postData() || "").slice(0, 4000) || undefined };
          if (!same) { ctx.crossApis.add(`${req.method()} ${x.origin}${x.pathname}`); (ctx.apiHosts ||= new Set()).add(x.host); }
        }
        return;
      }
      if (["script", "stylesheet", "image", "font", "media", "manifest", "other"].includes(rt) && !ctx.assets[u] && ctx.bytes < 300e6) { const b = await r.body(); if (b.length < 80e6) { if (save(u, b)) ctx.bytes += b.length; } }
    } catch { /* body unavailable */ }
  });
  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  // signed-in capture: if the site bounced us to its login page and offers single sign-on, press it once and wait (the identity
  // provider's own session lives in the saved profile; no passwords are typed or stored by Gitobe)
  if (ctx.wantSnap && !ctx.ssoTried && /\/(login|signin|sign-in)\b/i.test(new URL(page.url()).pathname)) {
    ctx.ssoTried = true; const sso = page.getByText(/sso|single sign/i).first();
    if (await sso.isVisible().catch(() => false)) {
      onWait?.(); await sso.click({ timeout: 10000 }).catch(() => {});
      for (let i = 0; i < 40; i++) { await page.waitForTimeout(1500); let u; try { u = new URL(page.url()); } catch { continue; } if (u.origin === new URL(url).origin && !/\/(login|signin|sign-in)\b/i.test(u.pathname)) break; }
      await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
      if (new URL(page.url()).pathname !== new URL(url).pathname) await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
    }
  }
  // signed-in copies are Arabic or English only: if the saved profile holds another UI language, switch the stored preference to English and reload
  if (ctx.wantSnap) {
    const fixed = await page.evaluate(() => { let c = 0; for (const k of Object.keys(localStorage)) if (/^(app)?-?(lang|language|locale)$/i.test(k)) { const v = (localStorage.getItem(k) || "").toLowerCase().replace(/["']/g, ""); if (v && !/^(ar|en)([-_].*)?$/.test(v)) { localStorage.setItem(k, "en"); c++; } } return c; }).catch(() => 0);
    if (fixed) await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  }
  // a challenge page resolves itself in a real browser (non-interactive checks); wait for the real site to replace it
  let blocked = null, told = false; const t0 = Date.now();
  while (Date.now() - t0 < challengeWaitMs) { const cur = await page.content().catch(() => ""); blocked = isChallenge(cur); if (!blocked) break; if (!told) { told = true; onWait?.(); } await page.waitForTimeout(1500); }
  if (blocked) return { page, docHtml: null, info: { title: "", text: "", tokens: {}, links: [], headings: [] }, blocked };
  const okDoc = (d) => d.status < 300 && !isChallenge(d.body) && (() => { try { return new URL(d.url).origin === origin; } catch { return true; } })();
  docHtml = [...docs].reverse().find(okDoc)?.body ?? null; const docCands = [...new Set([...docs].reverse().filter(okDoc).map((d) => d.body))].slice(0, 4);
  if (!docHtml) { const live = await page.content().catch(() => ""); if (live && !isChallenge(live)) docHtml = live; }
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); }).catch(() => {});
  await page.waitForTimeout(settleMs);
  const info = await page.evaluate(() => {
    const pick = (sel) => { const e = document.querySelector(sel); if (!e) return null; const c = getComputedStyle(e); return { font: c.fontFamily, size: c.fontSize, weight: c.fontWeight, color: c.color, background: c.backgroundColor }; };
    const hasLogin = !!document.querySelector("input[type=password]"); const links = [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin) && !h.includes("#") && !/\.(pdf|zip|png|jpe?g|gif|svg)(\?|$)/i.test(h));
    const act = document.querySelector("[aria-current=page], aside a.active, nav a.active, [class*=sidebar i] a.active, [class*=menuitem-active i] a"); const activeNav = act ? (act.getAttribute("title") || act.innerText || "").trim().replace(/\s+/g, " ") : ""; return { hasLogin, activeNav, title: document.title, text: document.body.innerText.slice(0, 4000), tokens: { body: pick("body"), h1: pick("h1"), h2: pick("h2"), a: pick("a"), button: pick("button") }, links: [...new Set(links)].slice(0, 40), headings: [...document.querySelectorAll("h1,h2,h3")].map((h) => h.innerText.trim()).filter(Boolean).slice(0, 30) };
  }).catch(() => ({ title: "", text: "", tokens: {}, links: [], headings: [] }));
  let snap = null; if (ctx.wantSnap) snap = await takeSnap(page);
  let found = []; if (explore) found = await exploreNav(page, { startUrl: url, takeSnap, max: explore, log: (m) => onFound?.(m) });
  return { page, docHtml, docCands, snap, found, info, blocked: null };
}

export async function runWeb(job, target, { mode = "deep", projKind = "demo", headed = false, useSession = false } = {}) {
  const base = new URL(target); const root = join(RUNS, job.id); const out = join(root, "out"); const mir = join(out, "mirror");
  mkdirSync(join(out, "checks"), { recursive: true }); mkdirSync(join(out, "capture"), { recursive: true });
  const clean = mode === "clean"; if (!clean) mkdirSync(mir, { recursive: true });
  const cfg = learning().config;
  useSession = useSession && hasSession(base.hostname);
  Object.assign(job, { name: base.hostname, mode, projKind, headed, useSession, outDir: out, metrics: {}, checks: [], suggestions: [], steps: STEPS.map(([id, name]) => ({ id, name, status: "waiting", note: "" })) });
  saveJob(job);
  const ctx = { assets: {}, bytes: 0, apiRec: {}, crossApis: new Set(), apis: [], routes: [], maps: [], recovered: 0, readable: 0, pages: {}, extraLinks: [] };
  const save = (u, body) => { if (clean) return null; const rel = "assets/" + safeName(u); const f = join(mir, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, body); ctx.assets[u] = rel; return rel; };
  const get = async (u, text = false) => { const r = await fetch(u, { headers: { "user-agent": UA, accept: "*/*" }, redirect: "follow", signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`HTTP ${r.status} ${u}`); return text ? { r, body: await r.text() } : { r, body: Buffer.from(await r.arrayBuffer()) }; };
  const step = async (id, fn, skip) => {
    const st = job.steps.find((x) => x.id === id);
    if (skip) { st.status = "skipped"; st.note = skip; saveJob(job); return; }
    st.status = "running"; log(job, `▶ ${st.name}`); saveJob(job); const t0 = Date.now();
    try { st.note = (await fn()) || ""; st.status = "done"; st.ms = Date.now() - t0; log(job, `✔ ${st.name}: ${st.note}`); }
    catch (e) { st.status = "failed"; st.note = String(e.message || e); saveJob(job); throw e; }
    saveJob(job);
  };
  let br = null;
  try {
    await step("compliance", async () => {
      let robots = "غير موجود";
      try { const { body } = await get(new URL("/robots.txt", base), true); robots = /Disallow:\s*\/\s*$/m.test(body) ? "يمنع الزحف الشامل" : "موجود"; } catch { /* none */ }
      return `${clean ? "الغرفة النظيفة (بصري فقط)" : "الوضع العميق"} · ${base.hostname} · robots.txt: ${robots} · بلا تسجيل دخول`;
    });
    await step("triage", async () => {
      try { const { r, body } = await get(base, true); ctx.html = body; ctx.final = new URL(r.url); ctx.headers = Object.fromEntries(r.headers); }
      catch (e) { ctx.final = base; ctx.headers = {}; log(job, "الجلب المباشر مرفوض، سيعتمد النظام على المتصفح: " + String(e.message).slice(0, 60)); }
      const ch0 = isChallenge(ctx.html); if (ch0) { log(job, `الجلب المباشر أعاد صفحة تحقق (${ch0}) وليس الموقع؛ سيُستخدم المتصفح`); ctx.html = null; ctx.preChallenge = ch0; }
      ctx.title = ((ctx.html || "").match(/<title[^>]*>([^<]*)/i) || [])[1]?.trim() || "";
      return ctx.html ? `${(ctx.html.length / 1024).toFixed(0)} KB · «${ctx.title.slice(0, 60)}»` : "بدون HTML مباشر";
    });
    await step("toolsmith", async () => {
      const bin = findBrowser(); ctx.browser = cfg.browserCapture ? bin : null;
      const h = ctx.html || "", hd = ctx.headers; const tech = [];
      if (/__NEXT_DATA__|_next\/static/.test(h)) tech.push("Next.js"); if (/id=["']root["']/.test(h)) tech.push("React"); if (/ng-version|ng-app/.test(h)) tech.push("Angular");
      if (/data-v-|__vue/.test(h)) tech.push("Vue"); if (/\/_nuxt\//.test(h)) tech.push("Nuxt"); if (/type=["']module["']/.test(h)) tech.push("ES modules/Vite");
      if (hd.server) tech.push("server:" + hd.server); if (/cloudflare/i.test(hd.server || "") || hd["cf-ray"]) tech.push("Cloudflare");
      ctx.tech = tech; return `${tech.join(" · ") || "تقنية غير معروفة"} · المتصفح: ${ctx.browser ? ctx.browser.split(/[\\/]/).pop() : "غير متوفر"}`;
    });
    await step("capture", async () => {
      if (!ctx.browser) { if (!ctx.html) { job.blocked = { vendor: ctx.preChallenge || "unknown", headed }; throw new Error("لا متصفح، والجلب المباشر لم يعطِ الموقع."); } return "لا متصفح — الاعتماد على الجلب المباشر"; }
      if (useSession && isLoginOpen(base.hostname)) throw new Error("أغلق نافذة تسجيل الدخول المفتوحة (اضغط «تم») قبل التشغيل.");
      br = useSession ? (log(job, "نفتح Chrome الحقيقي بملف جلستك (نافذة مرئية) لاستخراج الموقع من الداخل…"), await openRealChrome(base.hostname, ctx.browser)) : headed ? await chromium.launchPersistentContext(join(root, "profile"), { executablePath: ctx.browser, headless: false, viewport: { width: 1280, height: 800 } }) : await chromium.launch({ executablePath: ctx.browser, headless: true });
      SHOTS.clear(); ctx.wantSnap = useSession; const first = await capturePage(br, ctx.final.href, { explore: clean ? 0 : 30, onFound: (m) => log(job, m), settleMs: cfg.settleMs, recordApi: cfg.apiReplay || useSession, ctx, save, challengeWaitMs: headed ? 240000 : 25000, onWait: () => log(job, headed ? "أكمل التحقق في نافذة المتصفح المفتوحة (حتى 4 دقائق)…" : "صفحة تحقق من الروبوتات: ننتظر حلّها التلقائي…") });
      if (first.blocked) { job.blocked = { vendor: first.blocked, headed }; await first.page.close().catch(() => {}); throw new Error(`الموقع محمي بتحقق روبوتات (${first.blocked}) ولم يُجتز. لا يمكن التقاط الموقع الحقيقي، وسيُمنع نسخ صفحة التحقق على أنها الموقع.${headed ? "" : " جرّب «إعادة المحاولة بنافذة مرئية» لتحلّ التحقق بنفسك."}`); }
      const { page, docHtml, info } = first; ctx.snap = first.snap;
      ctx.info = info; ctx.htmlCands = first.docCands || []; ctx.html = docHtml || ctx.html || ""; ctx.title ||= info.title;
      if (!ctx.html || isChallenge(ctx.html)) { job.blocked = { vendor: isChallenge(ctx.html) || ctx.preChallenge || "bot-protection", headed }; throw new Error("لم يُلتقط HTML حقيقي للموقع (صفحة تحقق فقط)."); }
      if (info.hasLogin && !useSession) { job.needsLogin = true; log(job, "الصفحة تحتوي حقل كلمة مرور: غالباً تتطلب تسجيل دخول"); }
      for (const [w, h] of WIDTHS) { await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(500); writeFileSync(join(out, "checks", `original-${w}.png`), await page.screenshot({ fullPage: true }).catch(() => page.screenshot())); }
      ctx.motion = await motionProbe(page); if (ctx.motion) { writeFileSync(join(out, "capture", "motion.json"), JSON.stringify(ctx.motion, null, 1)); log(job, `الحركة والعناصر التفاعلية: ${ctx.motion.animations.length} حركة · ${ctx.motion.libraries.join("، ") || "بلا مكتبات حركة"} · نماذج ${ctx.motion.widgets.forms} · جداول ${ctx.motion.widgets.tables} · رسوم ${ctx.motion.widgets.charts}`); }
      if (useSession) {
        try {
          const st = await br.storageState(); const ls = (st.origins || []).find((o) => o.origin === ctx.final.origin)?.localStorage || [];
          ctx.local = Object.fromEntries(ls.filter((e) => !/token|auth|session|jwt|secret|password|cred/i.test(e.name)).map((e) => [e.name, e.value]));
          for (const k of Object.keys(ctx.local)) { if (/^(app)?-?(lang|language|locale)$/i.test(k) && !/^(ar|en)([-_].*)?$/i.test(String(ctx.local[k]).replace(/["']/g, ""))) ctx.local[k] = "en"; if (/theme|dark/i.test(k)) delete ctx.local[k]; }
          ctx.pii ||= { emails: new Set(), ids: new Set() }; ctx.fakeCookies = sanitizeCookies(await page.evaluate(() => document.cookie).catch(() => ""), ctx.pii);
          ctx.sess = Object.fromEntries(Object.entries(await page.evaluate(() => Object.fromEntries(Object.entries(sessionStorage))).catch(() => ({}))).filter(([k, v]) => !/token|jwt|secret|password|cred/i.test(k) && String(v).length < 2000));
          log(job, `بيانات الواجهة المحفوظة: ${Object.keys(ctx.local).length} مفتاح (استُبعدت مفاتيح الدخول/الرموز) · حالة دخول وهمية التوقيع: ${Object.keys(ctx.fakeCookies).length} كوكي`);
        } catch { /* optional */ }
      }
      ctx.features = {}; ctx.features[pathKey(ctx.final.href)] = await featureScan(page); ctx.exploredLinks = [...(first.found?.menuLinks || [])];
      for (const f of first.found || []) { if (!f.snap) continue; ctx.pages[f.path] = f.snap; (ctx.navMap ||= {})[f.label] = f.path; (ctx.snapPages ||= {})[f.path] = f.snap; ctx.features[f.path] = f.feat; ctx.exploredLinks.push(...f.links); }
      await page.close();
      // breadth-first discovery of every reachable page (never opens log-out / destructive links)
      const seen = new Set([pathKey(ctx.final.href), ...(first.found || []).map((f) => f.path)]); const queue = [];
      const enqueue = (links) => { for (const l of links || []) { try { const k = pathKey(l); if (!seen.has(k) && !UNSAFE_LINK.test(new URL(l).pathname)) { seen.add(k); queue.push(l); } } catch { /* bad url */ } } };
      enqueue([...info.links, ...(ctx.exploredLinks || [])]);
      // route table hidden in the app's own JavaScript: quoted paths under the same first segment as the landing page (e.g. "/main/...")
      let routeHits = 0;
      try {
        const seg = ctx.final.pathname.split("/")[1]; const re = seg ? new RegExp(`["'\`]\\/?(${seg}\\/[A-Za-z0-9_\\/-]{2,80})["'\`]`, "g") : null; const cand = new Set();
        if (re) for (const [u, rel] of Object.entries(ctx.assets)) { if (!/\.m?js(\?|$)/.test(u) || !u.includes(ctx.final.hostname)) continue; let txt = ""; try { txt = readFileSync(join(mir, rel), "utf8"); } catch { continue; } for (const m of txt.matchAll(re)) { const pth = "/" + m[1]; if (!pth.endsWith("/") && !/[:{}$]/.test(pth)) cand.add(pth); } }
        const before = queue.length; enqueue([...cand].map((x) => ctx.final.origin + x)); routeHits = queue.length - before; if (routeHits) log(job, `مسارات مكتشفة من شيفرة التطبيق نفسها: ${routeHits}`);
      } catch { /* optional */ }
      ctx.extraLinks = [...queue];
      const maxPages = clean ? 0 : useSession ? 150 : Math.max(cfg.crawlExtra, 25), t0 = Date.now(); let visited = 0;
      while (queue.length && visited < maxPages && Date.now() - t0 < 12 * 60000) {
        const l = queue.shift(); visited++;
        const p2 = await capturePage(br, l, { settleMs: 1500, recordApi: cfg.apiReplay || useSession, ctx, save });
        const landed = (() => { try { return pathKey(p2.page.url()) === pathKey(l); } catch { return true; } })();
        if (p2.docHtml && !clean && landed) { if (p2.info.activeNav && p2.info.activeNav.length < 40) (ctx.navMap ||= {})[p2.info.activeNav] = new URL(l).pathname; ctx.pages[new URL(l).pathname] = p2.docHtml; if (p2.snap) (ctx.snapPages ||= {})[new URL(l).pathname] = p2.snap; enqueue(p2.info.links); ctx.extraLinks.push(...p2.info.links.filter((x) => !ctx.extraLinks.includes(x))); }
        if (p2.docHtml) ctx.features[pathKey(l)] = await featureScan(p2.page);
        await p2.page.close();
      }
      if (queue.length) log(job, `بقيت ${queue.length} صفحة لم تُزحف (حد ${maxPages} صفحة أو 12 دقيقة)`);
      // lazily loaded app chunks of pages that were never opened (e.g. Angular "chunk-XXXX.js"): fetch every chunk the saved code names, so the copy can open those pages too
      if (useSession && !clean) {
        try {
          const rp = await br.newPage(); const have = new Set(Object.keys(ctx.assets).map((u) => { try { return new URL(u).pathname; } catch { return u; } })); let added = 0;
          for (let round = 0; round < 4; round++) {
            const want = new Set();
            for (const [u, rel] of Object.entries(ctx.assets)) { if (!/\.m?js(\?|$)/.test(u) || new URL(u).origin !== ctx.final.origin) continue; let txt = ""; try { txt = readFileSync(join(mir, rel), "utf8"); } catch { continue; } for (const m of txt.matchAll(/["'`]\.?\/?((?:chunk|main|polyfills|vendor|runtime|scripts)-?[\w-]*\.m?js)["'`]/g)) if (!have.has("/" + m[1])) want.add(m[1]); }
            if (!want.size) break;
            for (const name of want) { have.add("/" + name); try { const r = await rp.request.get(`${ctx.final.origin}/${name}`, { timeout: 30000 }); if (r.ok()) { const body = await r.body(); if (body.length < 80e6 && save(`${ctx.final.origin}/${name}`, body)) { added++; ctx.bytes += body.length; } } } catch { /* optional */ } }
          }
          await rp.close(); if (added) log(job, `جُلبت ${added} ملف تطبيق إضافي (صفحات تُحمَّل عند الطلب)`);
        } catch { /* optional */ }
      }
      log(job, `اللقطات الأصلية: ${WIDTHS.map(([w]) => w).join(" / ")}px`);
      return `${Object.keys(ctx.assets).length} أصل · ${Object.keys(ctx.apiRec).length} رد API مسجّل · ${Object.keys(ctx.pages).length} صفحة إضافية · لقطات بـ3 عروض`;
    });
    await step("craft", async () => {
      const cdir = join(out, "craft"); mkdirSync(cdir, { recursive: true }); const notes = [];
      const sess = await craftSession({ deep: true, allowRun: true });
      try {
        await sess.call("web_site_open", { url: ctx.final.href, settle_ms: 2500, width: 1440 }, 90000); notes.push("فتح الموقع");
        try { await sess.call("web_site_capture", { output_directory: join(cdir, "capture"), widths: [1280, 768, 390], timeout_secs: 120 }, 150000); notes.push("التقاط التصميم"); } catch (e) { log(job, "craft capture: " + String(e.message).slice(0, 120)); }
        try { const js = await sess.call("web_page_js_analyze", { limit: 300, load_source_maps: true }, 120000); writeFileSync(join(cdir, "js-analysis.json"), JSON.stringify(js, null, 1)); const eps = collect(js, /endpoint|route|url/i); ctx.craftEndpoints = [...eps].filter((x) => /^(https?:\/\/|\/)/.test(x)).slice(0, 200); notes.push(`تحليل JS: ${ctx.craftEndpoints.length} مسار/نقطة`); } catch (e) { log(job, "craft js: " + String(e.message).slice(0, 120)); }
        try { const mt = await sess.call("web_modules_trace", { limit: 300 }, 90000); writeFileSync(join(cdir, "modules.json"), JSON.stringify(mt, null, 1)); notes.push("خريطة الوحدات"); } catch (e) { log(job, "craft modules: " + String(e.message).slice(0, 120)); }
        try { await sess.call("web_site_close", {}, 30000); } catch { /* ignore */ }
      } finally { sess.close(); }
      const capReadme = join(cdir, "capture", "README.md"); if (existsSync(capReadme)) ctx.craftReadme = readFileSync(capReadme, "utf8").slice(0, 3500);
      ctx.craftNotes = notes; return `Craft Anything v${sess.version}: ${notes.join(" · ") || "بلا نتائج"}`;
    }, clean ? "الغرفة النظيفة: أدوات الشيفرة غير مسموحة" : useSession ? "جلسة مسجّلة: متصفح Craft لا يشارك الجلسة" : !craftBin() ? "Craft Anything غير مثبّت" : null);
    await step("static", async () => {
      const urls = new Set();
      for (const m of (ctx.html || "").matchAll(/(?:src|href)=["']([^"'#]+)["']/gi)) { try { const u = new URL(m[1], ctx.final); if (/^https?:$/.test(u.protocol) && /\.(m?js|css|png|jpe?g|svg|gif|webp|ico|woff2?|ttf|json|webmanifest)(\?|$)/i.test(u.pathname)) urls.add(u.href); } catch { /* skip */ } }
      const queue = [...urls]; let n = 0;
      while (queue.length && n < 250 && ctx.bytes < 80e6) {
        const u = queue.shift(); if (ctx.assets[u]) continue;
        try {
          const { body } = await get(u); n++; ctx.bytes += body.length; save(u, body);
          const isJs = /\.m?js(\?|$)/i.test(u), isCss = /\.css(\?|$)/i.test(u);
          if (isJs || isCss) {
            const txt = body.toString("utf8"); const m = txt.match(/[#@]\s*sourceMappingURL=([^\s*]+)/); if (m && !m[1].startsWith("data:")) ctx.maps.push(new URL(m[1], u).href);
            if (isJs) for (const c of txt.matchAll(/["']([\w./@-]*[\w-]+\.[\w-]{3,}\.(?:chunk\.)?m?js|[\w./@-]*\.chunk\.js)["']/g)) { try { const cu = new URL(c[1], new URL("./", u).href).href; if (!ctx.assets[cu] && queue.length < 400) queue.push(cu); } catch { /* skip */ } }
            if (isCss) for (const c of txt.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) if (!c[1].startsWith("data:")) try { queue.push(new URL(c[1], u).href); } catch { /* skip */ }
          }
        } catch { /* skip */ }
      }
      for (const u of Object.keys(ctx.assets)) if (/\.(m?js|css)(\?|$)/i.test(u)) { const t = readFileSync(join(mir, ctx.assets[u]), "utf8"); const m = t.match(/[#@]\s*sourceMappingURL=([^\s*]+)/); if (m && !m[1].startsWith("data:")) { try { ctx.maps.push(new URL(m[1], u).href); } catch { /* skip */ } } }
      ctx.maps = [...new Set(ctx.maps)];
      return `${Object.keys(ctx.assets).length} أصلاً (${(ctx.bytes / 1048576).toFixed(1)} MB) · ${ctx.maps.length} خريطة مصدر`;
    }, clean ? "الغرفة النظيفة: لا تُقرأ الشيفرة" : null);
    await step("tracer", async () => {
      const apis = new Set(), routes = new Set(); const texts = [ctx.html || ""];
      for (const [u, rel] of Object.entries(ctx.assets)) if (/\.m?js(\?|$)/i.test(u)) texts.push(readFileSync(join(mir, rel), "utf8"));
      for (const t of texts) {
        for (const m of t.matchAll(/["'`](https?:\/\/[\w.-]+(?:\/[\w\-./%?=&:+]*)?|\/(?:api|v\d|graphql|rest|_next\/data)[\w\-./%?=&:+]*)["'`]/g)) { if (/\.(png|jpe?g|svg|gif|css|woff2?|ico)(\?|$)/i.test(m[1]) || /w3\.org|schema\.org|reactjs\.org|github\.com\/facebook/.test(m[1])) continue; apis.add(m[1]); }
        for (const m of t.matchAll(/path\s*:\s*["'](\/[\w\-/:*]*)["']/g)) routes.add(m[1]);
      }
      ctx.apis = [...apis].slice(0, 200); ctx.routes = [...routes].slice(0, 100);
      return `${ctx.apis.length} رابط API محتمل · ${ctx.routes.length} مسار · ${ctx.crossApis.size} واجهة خارجية مرصودة بالمتصفح`;
    }, clean ? "الغرفة النظيفة: لا تُقرأ الشيفرة" : null);
    await step("specwriter", async () => {
      const srcDir = join(out, "recovered-source"); mkdirSync(srcDir, { recursive: true });
      if (!clean) {
        for (const mu of ctx.maps.slice(0, 60)) { try { const { body } = await get(mu, true); const j = JSON.parse(body); (j.sources || []).forEach((src, i) => { const c = j.sourcesContent?.[i]; if (!c) return; const cl = String(src).replace(/^(webpack:\/\/[^/]*\/|\.\.?\/)+/, "").replace(/[^\w./@-]+/g, "_").replace(/^\/+/, ""); if (cl.includes("node_modules")) return; const f = join(srcDir, cl); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, c); ctx.recovered++; }); } catch { /* no map */ } }
        if (cfg.readable) {
          const rd = join(srcDir, "_readable"); mkdirSync(rd, { recursive: true });
          for (const [u, rel] of Object.entries(ctx.assets)) {
            const isJs = /\.m?js(\?|$)/i.test(u), isCss = /\.css(\?|$)/i.test(u); if (!isJs && !isCss) continue;
            try { const code = readFileSync(join(mir, rel), "utf8"); if (code.length > 12e6) continue; writeFileSync(join(rd, rel.split("/").pop().replace(/[?&=]/g, "_")), transformSync(code, { loader: isCss ? "css" : "js", minify: false, legalComments: "inline", logLevel: "silent" }).code); ctx.readable++; } catch { /* skip */ }
          }
        }
      }
      const tk = ctx.info?.tokens || {};
      writeFileSync(join(out, "SPEC.md"), `# ${ctx.title || base.hostname}\n\nالمصدر: ${ctx.final.href}\nالوضع: ${clean ? "غرفة نظيفة (أدلة بصرية فقط)" : "عميق"}\n\n## التقنيات\n${(ctx.tech || []).map((x) => `- ${x}`).join("\n") || "—"}\n\n## رموز التصميم (من الأنماط المحسوبة)\n${Object.entries(tk).filter(([, v]) => v).map(([k, v]) => `- ${k}: ${v.font} · ${v.size}/${v.weight} · لون ${v.color} · خلفية ${v.background}`).join("\n") || "—"}\n\n## العناوين الظاهرة\n${(ctx.info?.headings || []).map((x) => `- ${x}`).join("\n") || "—"}\n\n## نص الصفحة\n${(ctx.info?.text || "").slice(0, 1500)}\n\n## تحليل Craft Anything\n${ctx.craftNotes ? ctx.craftNotes.join(" · ") : "—"}\n${(ctx.craftEndpoints || []).slice(0, 60).map((x) => `- ${x}`).join("\n")}\n\n${ctx.craftReadme ? "### ملخص الالتقاط\n" + ctx.craftReadme + "\n" : ""}\n## المسارات\n${ctx.routes.map((x) => `- ${x}`).join("\n") || "—"}\n\n## واجهات API\n${ctx.apis.map((x) => `- ${x}`).join("\n") || "—"}\n\n## استعادة الشيفرة\n${ctx.recovered ? ctx.recovered + " ملف أصلي من source maps" : "لا source maps عامة"}${ctx.readable ? `\n${ctx.readable} ملف أُعيد تنسيقه في recovered-source/_readable/` : ""}\n\n## ما لا يمكن استعادته\nكود الخادم وقواعد البيانات لا يظهر للمتصفح.\n`);
      return clean ? "SPEC.md من الأدلة البصرية" : `${ctx.recovered} ملف أصلي · ${ctx.readable} ملف مقروء`;
    });
    await step("builder", async () => {
      const navScript = `<script>(function(){var M=${JSON.stringify(ctx.navMap || {}).replace(/</g, "\\u003c")};document.addEventListener("click",function(e){var t=e.target;while(t&&t!==document.body){var x=(t.innerText||t.getAttribute&&t.getAttribute("aria-label")||"").trim().replace(/\\s+/g," ");if(M[x]){e.preventDefault();location.href=M[x];return;}t=t.parentNode;}},true);})();</script>`;
      // a page index on every saved page: real links to all captured pages (the original sidebar is not rendered in a static snapshot)
      const homePath = ctx.final.pathname.replace(/\/+$/, "") || "/";
      const menuPaths = [...new Set([homePath, ...Object.keys(ctx.snapPages || {}), ...Object.keys(ctx.pages || {})])].filter((x) => x && x !== "/" && !/\/(login|signin|sign-in|forgot-password|reset-password|register|signup)\b/i.test(x));
      const pretty = (x) => x.split("/").filter(Boolean).slice(-1)[0].replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      const menuItems = menuPaths.map((x) => ({ href: x === homePath ? "/" : x, label: x === homePath ? "Home · " + pretty(x) : pretty(x) }));
      const pageMenu = menuItems.length > 1 ? `<div id="gitobe-pages" style="position:fixed;left:14px;bottom:14px;z-index:2147483647;font:13px/1.4 system-ui,sans-serif"><button type="button" onclick="var m=document.getElementById('gitobe-pages-list');m.style.display=m.style.display==='block'?'none':'block'" style="background:#1f2937;color:#fff;border:0;border-radius:999px;padding:9px 15px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)">☰ Pages (${menuItems.length})</button><div id="gitobe-pages-list" style="display:none;margin-bottom:8px;position:absolute;bottom:42px;left:0;min-width:210px;max-height:60vh;overflow:auto;background:#fff;color:#111;border:1px solid #d1d5db;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:6px">${menuItems.map((m) => `<a href="${m.href}" style="display:block;padding:7px 11px;border-radius:7px;color:#111;text-decoration:none" onmouseover="this.style.background='#eef2ff'" onmouseout="this.style.background=''">${m.label.replace(/</g, "&lt;")}</a>`).join("")}</div></div><script>(function(){var c=location.pathname.replace(/\\/+$/,"")||"/";document.querySelectorAll("#gitobe-pages-list a").forEach(function(a){if((a.getAttribute("href").replace(/\\/+$/,"")||"/")===c){a.style.fontWeight="700";a.style.background="#e0e7ff"}})})();</script>` : "";
      const withMenu = (r) => pageMenu ? r.replace(/<\/body>/i, pageMenu + "</body>") : r;
      const localLinks = (h) => { const r = h.split(`"${ctx.final.origin}/`).join('"/').split(`'${ctx.final.origin}/`).join("'/"); return Object.keys(ctx.navMap || {}).length ? r.replace(/<\/body>/i, navScript + "</body>") : r; };
      if (ctx.snap) {
        // signed-in session: the readable copy is the rendered, logged-in page (data baked in, no login or scripts needed)
        writeFileSync(join(mir, "index.html"), withMenu(localLinks(rewriteHtml(ctx.snap, ctx.assets, "/"))));
        { // Turbopack/Next derive each chunk's identity from its URL under "/_next/". Keep those URLs at the site root
          // (the mirror handler serves them from assets/<host>/_next) or the runtime never sees its chunks as loaded
          // and the app stays on its loading screen.
          let lv = rewriteHtml(ctx.html, ctx.assets);
          lv = lv.replace(/(\s(?:src|href)=["'])assets\/[^/"']+\/_next\//g, "$1/_next/");
          writeFileSync(join(mir, "live.html"), lv); }
      } else writeFileSync(join(mir, "index.html"), rewriteHtml(ctx.html, ctx.assets));
      for (const [p, h] of Object.entries(ctx.snapPages || {})) { const f = join(mir, p.replace(/^\/+/, ""), "index.html"); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, withMenu(localLinks(rewriteHtml(h, ctx.assets, "/")))); delete ctx.pages[p]; }
      for (const [p, h] of Object.entries(ctx.pages)) { const f = join(mir, p.replace(/^\/+/, ""), "index.html"); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, ctx.snap ? withMenu(rewriteHtml(h, ctx.assets, "/")) : rewriteHtml(h, ctx.assets, "/")); }
      writeFileSync(join(out, "serve.config.json"), JSON.stringify({ origin: ctx.final.origin, host: ctx.final.hostname, offline: !!useSession }));
      // signed-in copies offer Arabic and English only: trim the recorded list of enabled languages
      if (useSession) for (const [k, v] of Object.entries(ctx.apiRec)) {
        if (!/languages/i.test(k) || !/json/i.test(v.ct || "")) continue;
        try {
          const j = JSON.parse(Buffer.from(v.body, "base64").toString("utf8")); let changed = false;
          const trim = (arr) => { if (!Array.isArray(arr) || arr.length < 3) return arr; const iso = (o) => String(o?.isoCode ?? o?.code ?? o?.iso ?? o?.lang ?? "").toLowerCase(); const keep = arr.filter((o) => /^(ar|en)\b/.test(iso(o))); if (keep.length && keep.length < arr.length) { changed = true; return keep; } return arr; };
          if (Array.isArray(j)) { const r = trim(j); if (changed) v.body = Buffer.from(JSON.stringify(r)).toString("base64"); }
          else if (j && typeof j === "object") { for (const f of Object.keys(j)) if (Array.isArray(j[f])) j[f] = trim(j[f]); if (changed) v.body = Buffer.from(JSON.stringify(j)).toString("base64"); }
        } catch { /* not JSON */ }
      }
      { const hosts = [...(ctx.apiHosts || [])]; const inj = `<script>(function(){var H=${JSON.stringify(hosts)},OWN=${JSON.stringify(ctx.final?.host || "")},L=${JSON.stringify(ctx.local || {}).replace(/</g, "\u003c")},CK=${JSON.stringify(ctx.fakeCookies || {}).replace(/</g, "\u003c")},SS=${JSON.stringify(ctx.sess || {}).replace(/</g, "\u003c")};try{for(var c in CK)document.cookie=c+"="+CK[c]+";path=/;max-age=31536000";for(var j in SS)if(sessionStorage.getItem(j)==null)sessionStorage.setItem(j,SS[j]);}catch(e){}try{for(var k in L)if(localStorage.getItem(k)==null)localStorage.setItem(k,L[k]);}catch(e){}function fx(u){try{var x=new URL(u,location.href);if(H.indexOf(x.host)>-1)return "/__proxy/"+x.host+x.pathname+x.search;if(OWN&&x.host===OWN&&x.host!==location.host)return x.pathname+x.search;}catch(e){}return u;}var f=window.fetch;window.fetch=function(i,o){if(typeof i==="string")i=fx(i);else if(i&&i.url){var n=fx(i.url);if(n!==i.url)i=new Request(n,i);}return f.call(this,i,o);};var oo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){arguments[1]=fx(u);return oo.apply(this,arguments);};})();</script>`; writeFileSync(join(out, "capture", "inject.html"), inj); }
      writeFileSync(join(out, "capture", "api.json"), JSON.stringify(ctx.apiRec)); writeFileSync(join(out, "capture", "assets.json"), JSON.stringify(ctx.assets));
      copyFileSync(join(HERE, "mirror-handler.mjs"), join(out, "mirror-handler.mjs"));
      // Signed-in copy, best form: run the site's OWN app from the saved files, answering its API calls from the recordings.
      // Menus, language/theme switches and navigation then behave like the original. It is kept only if a headless run proves it
      // renders the signed-in page; otherwise the static snapshot stays (menus there cannot work).
      ctx.liveMode = false;
      if (useSession && ctx.html && !clean) {
        const moved = []; let snapIdx = ""; let srv = null, b2 = null;
        try {
          snapIdx = readFileSync(join(mir, "index.html"), "utf8");
          const mkLive = (h) => rewriteHtml(h, ctx.assets).replace(/(\s(?:src|href)=["'])assets\/[^/"']+\/_next\//g, "$1/_next/").replace(/<base[^>]*>/gi, "").replace(/<head[^>]*>/i, (m) => m + '<base href="/">'); const liveHtml = mkLive(ctx.html);
          const tops = new Set([...Object.keys(ctx.snapPages || {}), ...Object.keys(ctx.pages || {})].filter((x) => x && x !== "/"));
          for (const pth of tops) { const from = join(mir, pth.replace(/^\/+/, "")); if (existsSync(from)) { const to = join(mir, "_static", pth.replace(/^\/+/, "")); mkdirSync(dirname(to), { recursive: true }); cpSync(from, to, { recursive: true }); rmSync(from, { recursive: true, force: true }); moved.push([from, to]); } }
          writeFileSync(join(mir, "snapshot.html"), snapIdx); writeFileSync(join(mir, "index.html"), liveHtml);
          srv = http.createServer(makeHandler({ root: mir, origin: ctx.final.origin, host: ctx.final.hostname, api: ctx.apiRec, offline: true, landing: ctx.final.pathname, inject: readFileSync(join(out, "capture", "inject.html"), "utf8") }));
          await new Promise((r) => srv.listen(0, "127.0.0.1", r));
          b2 = await chromium.launch({ executablePath: findBrowser(), headless: true });
          // try the document HTML we captured, then any other same-origin document the browser received
          const cands = [ctx.html, ...(ctx.htmlCands || [])].filter((h, k, arr) => h && arr.indexOf(h) === k).slice(0, 4); let txt = "", why = "";
          for (let ci = 0; ci < cands.length && !ctx.liveMode; ci++) {
            if (ci) writeFileSync(join(mir, "index.html"), mkLive(cands[ci]));
            const pg = await b2.newPage({ viewport: { width: 1280, height: 800 } }); const errs = [];
            pg.on("pageerror", (e) => errs.push(String(e).slice(0, 90)));
            await pg.goto(`http://127.0.0.1:${srv.address().port}/`, { waitUntil: "networkidle", timeout: 40000 }).catch(() => {}); await pg.waitForTimeout(2500);
            // big client-side apps (Next/React) finish drawing a few seconds after the network goes quiet: poll before judging
            const need = Math.max(200, 0.4 * (ctx.info?.text?.length || 0)); const judge = () => txt.length >= need && !/\/(login|signin|sign-in)\b/i.test(new URL(pg.url()).pathname) && !/^loading/i.test(txt);
            for (let w = 0; w < 10; w++) { txt = await pg.evaluate(() => document.body.innerText.trim()).catch(() => ""); if (judge()) break; await pg.waitForTimeout(1000); }
            ctx.liveMode = judge();
            if (!ctx.liveMode) why = `محاولة ${ci + 1}: ${txt.length} حرف · ${new URL(pg.url()).pathname} · «${txt.slice(0, 70).replace(/\s+/g, " ")}»${errs.length ? " · خطأ: " + errs[0] : ""} · المطلوب ${Math.round(0.4 * (ctx.info?.text?.length || 0))}`;
            await pg.close().catch(() => {});
            if (!ctx.liveMode) log(job, why);
          }
          if (ctx.liveMode) writeFileSync(join(out, "serve.config.json"), JSON.stringify({ origin: ctx.final.origin, host: ctx.final.hostname, offline: true, landing: ctx.final.pathname }));
          log(job, ctx.liveMode ? `التشغيل الحي نجح: تطبيق الموقع نفسه يعمل من الملفات المحفوظة (${txt.length} حرف ظاهر)` : `التشغيل الحي لم ينجح (${txt.length} حرف ظاهر): بقيت اللقطة الثابتة`);
        } catch (e) { log(job, "تعذّر اختبار التشغيل الحي: " + String(e.message).slice(0, 80)); }
        finally { try { await b2?.close(); } catch { /* ignore */ } try { srv?.close(); } catch { /* ignore */ } }
        if (!ctx.liveMode) { for (const [from, to] of moved) { try { mkdirSync(dirname(from), { recursive: true }); cpSync(to, from, { recursive: true }); } catch { /* ignore */ } } if (snapIdx) writeFileSync(join(mir, "index.html"), snapIdx); rmSync(join(mir, "snapshot.html"), { force: true }); rmSync(join(mir, "_static"), { recursive: true, force: true }); }
      }
      writeFileSync(join(out, "serve.mjs"), `import http from "node:http";import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";import {makeHandler} from "./mirror-handler.mjs";\nconst d=path.dirname(fileURLToPath(import.meta.url));const cfg=JSON.parse(fs.readFileSync(path.join(d,"serve.config.json"),"utf8"));\nconst af=path.join(d,"capture","api.json");const api=fs.existsSync(af)?JSON.parse(fs.readFileSync(af,"utf8")):{};\nhttp.createServer(makeHandler({root:path.join(d,"mirror"),origin:cfg.origin,host:cfg.host,api,offline:cfg.offline,landing:cfg.landing,gate:cfg.gate||null,inject:fs.existsSync(path.join(d,"capture","inject.html"))?fs.readFileSync(path.join(d,"capture","inject.html"),"utf8"):""})).listen(process.env.PORT||8080,()=>console.log("running on port "+(process.env.PORT||8080)));\n`);
      try {
        const F = ctx.features || {}; const md = [`# الميزات والأدوات المرصودة في ${base.hostname}`, "", `${Object.keys(F).length} صفحة. المصدر: ما ظهر فعلاً للمتصفح (عناوين، قوائم، أزرار، حقول، جداول، رسوم).`, ""];
        for (const [p, f] of Object.entries(F)) { if (!f) continue; md.push(`## ${p}  —  ${f.title || ""}`, f.headings.length ? "**العناوين:** " + f.headings.join(" · ") : "", f.nav.length ? "**القائمة:** " + f.nav.join(" · ") : "", f.buttons.length ? "**الأزرار:** " + f.buttons.join(" · ") : "", f.inputs.length ? "**الحقول:** " + f.inputs.join(" · ") : "", ...f.tables.map((t) => "**جدول:** " + t.join(" | ")), f.charts ? `**رسوم/كانفاس:** ${f.charts}` : "", f.cards.length ? "**بطاقات:** " + f.cards.join(" · ") : "", ""); }
        writeFileSync(join(out, "FEATURES.md"), md.filter((x) => x !== "").join("\n")); writeFileSync(join(out, "capture", "features.json"), JSON.stringify(F, null, 1));
      } catch { /* optional */ }
      try { const pr = analyzeProtocols(ctx, out, { host: base.hostname }); log(job, `البروتوكولات: ${Object.entries(pr.protocols).map(([k, v]) => k + " ×" + v).join(" · ") || "—"}${pr.websockets ? " · WebSocket ×" + pr.websockets : ""}`); } catch (e) { log(job, "protocols: " + String(e.message).slice(0, 80)); }
      try { ctx.backend = buildBackend(ctx, out, { host: base.hostname }); log(job, `الواجهة الخلفية المرصودة: ${ctx.backend.endpoints} نقطة · ${ctx.backend.hosts} مضيف · ${ctx.backend.graphqlOps} عملية GraphQL`); } catch (e) { log(job, "backend: " + String(e.message).slice(0, 100)); }
      writeFileSync(join(out, "README.md"), `# نسخة محلية من ${base.hostname}\n\n\`\`\`\nnode serve.mjs\n\`\`\`\nثم افتح http://localhost:8080\n\nردود الـ API المسجّلة تُعاد من capture/api.json؛ أي طلب غير مسجّل يمرَّر للموقع الأصلي. الخادم الأصلي لا يُنسخ.\n`);
      if (useSession) {
        // a signed-in copy holds account data: hide real personal data, and put a made-up username/password in front of it
        try {
          const r = anonymizeOut(out, ctx.pii, (m) => log(job, m));
          // the original -> replacement table is private: it sits NEXT TO the project, never inside out/ or the ZIP
          const csv = r.map.map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
          writeFileSync(join(RUNS, job.id, "PRIVATE-anonymization-map.csv"), "\ufeff" + csv);
          log(job, `جدول الاستبدال (الأصل ← البديل) محفوظ خارج النسخة والـZIP: ${job.id}/PRIVATE-anonymization-map.csv`);
        } catch (e) { log(job, "anonymize: " + String(e.message).slice(0, 100)); }
        // no sign-in gate: the copy opens straight away (gate support stays in mirror-handler for anyone who wants it)
      }
      return `mirror/ + serve.mjs · ${Object.keys(ctx.pages).length + 1} صفحة` + (ctx.backend ? ` · backend/: ${ctx.backend.endpoints} نقطة` : "");
    }, clean ? "الغرفة النظيفة: لا نسخة من الأصل" : null);
    await step("checker", async () => {
      const pv = await startPreview(job.id); if (!pv) throw new Error("تعذر تشغيل المعاينة");
      if (ctx.liveMode && SHOTS.size && ctx.features) {
        // signed-in copy: compare each page with the screenshot taken from the REAL signed-in page (not a logged-out one)
        const b3 = await chromium.launch({ executablePath: findBrowser(), headless: true });
        try {
          log(job, `نقارن ${SHOTS.size} صفحة من الأصل المسجَّل الدخول بنسختها المحلية…`);
          const fr = await fidelityReport({ browser: b3, base: `http://127.0.0.1:${pv.port}`, shots: SHOTS, features: ctx.features, compare, max: 120, log: (m) => log(job, m) });
          writeFileSync(join(out, "checks", "fidelity.json"), JSON.stringify(fr, null, 1));
          job.metrics.fidelity = { overall: fr.overall, visual: fr.visual, structure: fr.structure, rendered: fr.rendered, pages: fr.pagesCount, missingApi: fr.missingApi };
          job.checks.push({ w: 1280, score: fr.overall ?? 0 }); job.metrics.proxied = pv.proxied.size;
          log(job, `نسبة التطابق التقريبية الكلية: ${fr.overall}% (مظهر ${fr.visual}% · بنية ${fr.structure}% · صفحات تُعرض ${fr.rendered}%) على ${fr.pagesCount} صفحة`);
          return `تطابق ${fr.overall}% على ${fr.pagesCount} صفحة (مظهر ${fr.visual}% · بنية ${fr.structure}% · تُعرض ${fr.rendered}%)`;
        } finally { await b3.close().catch(() => {}); }
      }
      if (!br || !cfg.visualCheck) return "لا متصفح للفحص البصري";
      const page = await br.newPage({ viewport: { width: 1280, height: 800 } });
      await page.goto(`http://127.0.0.1:${pv.port}/`, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {}); await page.waitForTimeout(cfg.settleMs);
      for (const [w, h] of WIDTHS) {
        await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(500);
        const shot = await page.screenshot({ fullPage: true }).catch(() => page.screenshot()); writeFileSync(join(out, "checks", `copy-${w}.png`), shot);
        if (w === 1280) { try { const tr = tileReport(readFileSync(join(out, "checks", "original-1280.png")), shot); writeFileSync(join(out, "checks", "tiles-1280.json"), JSON.stringify({ tiles: tr.tiles, worst: tr.worst, heightOriginal: tr.heightA, heightCopy: tr.heightB }, null, 1)); if (tr.heat) writeFileSync(join(out, "checks", "worst-tile-diff-1280.png"), tr.heat); job.metrics.worstTile = tr.worst; log(job, `أسوأ شريحة 1280px: #${tr.worst?.i} بفارق ${tr.worst?.mismatch}% · ارتفاع الأصل ${tr.heightA} مقابل النسخة ${tr.heightB}`); } catch { /* optional */ } }
        const score = compare(readFileSync(join(out, "checks", `original-${w}.png`)), shot); job.checks.push({ w, score }); log(job, `مطابقة بصرية ${w}px: ${score}%`);
      }
      await page.close(); job.metrics.proxied = pv.proxied.size;
      return job.checks.map((c) => `${c.w}px ${c.score}%`).join(" · ") + ` · ${pv.proxied.size} طلب مُمرَّر للأصل`;
    }, clean ? "لا نسخة للمقارنة" : null);
    await step("verifier", async () => {
      if (useSession) { try { anonymizeOut(out, ctx.pii); } catch { /* optional */ } }
      const files = walk(mir); const manifest = {}; for (const f of files) manifest[f] = sha(join(mir, f));
      writeFileSync(join(out, "MANIFEST.sha256.json"), JSON.stringify(manifest, null, 1));
      const pv = await startPreview(job.id); const refs = [...readFileSync(join(mir, "index.html"), "utf8").matchAll(/(?:src|href)=["'](assets\/[^"']+)["']/g)].map((m) => m[1]); let ok = 0, bad = 0;
      for (const p of ["/", ...refs.map((r) => "/" + r)]) { const r = await fetch(`http://127.0.0.1:${pv.port}${p}`, { headers: { cookie: "gitobe_gate=ok" } }); const ct = r.headers.get("content-type") || ""; (r.ok && (p === "/" || !ct.includes("text/html")) ? ok++ : bad++); }
      ctx.verified = `${files.length} ملف بـ SHA-256 · تشغيل فعلي: ${ok} ناجح، ${bad} فاشل`; return ctx.verified;
    }, clean ? "لا ملفات للتحقق" : null);
    await step("documenter", async () => {
      const m = job.metrics; Object.assign(m, { assets: Object.keys(ctx.assets).length, recovered: ctx.recovered, readable: ctx.readable, apis: ctx.apis.length, apiRecorded: Object.keys(ctx.apiRec).length, internalLinks: Math.max(0, ctx.extraLinks.length - Object.keys(ctx.pages).length) });
      const minScore = job.checks.length ? Math.min(...job.checks.map((c) => c.score)) : null; const S = job.suggestions;
      if (!clean && m.proxied > 0 && !m.apiRecorded) S.push({ id: "record-api", kind: "auto", status: "pending", title: { ar: "تسجيل ردود الـ API لتعمل النسخة بدون اتصال", en: "Record API responses so the copy works offline" }, why: { ar: `${m.proxied} طلباً تمرّ الآن للموقع الأصلي.`, en: `${m.proxied} requests are forwarded to the original site.` } });
      if (!clean && m.internalLinks > 0) S.push({ id: "crawl-more", kind: "auto", status: "pending", title: { ar: `التقاط ${Math.min(8, m.internalLinks)} صفحة داخلية إضافية`, en: `Capture ${Math.min(8, m.internalLinks)} more internal pages` }, why: { ar: "النسخة تحتوي الصفحة الرئيسية فقط.", en: "The copy only holds the home page." } });
      if (minScore !== null && minScore < 95) S.push({ id: "agent-visual", kind: "manual", status: "pending", title: { ar: "مراجعة الفروق البصرية بوكيل برمجة", en: "Review visual differences with a coding agent" }, why: { ar: `أقل مطابقة ${minScore}%. يكتب النظام مهمة جاهزة لوكيل البرمجة.`, en: `Lowest match ${minScore}%. A ready task is written for a coding agent.` } });
      if (!clean && !m.recovered) S.push({ id: "agent-modules", kind: "manual", status: "pending", title: { ar: "إعادة تسمية وتقسيم الشيفرة المقروءة إلى وحدات", en: "Rename and split the readable code into modules" }, why: { ar: "لا source maps: الأسماء مصغّرة. وكيل برمجة يستطيع اقتراح أسماء ووحدات بموافقتك.", en: "No source maps: names are minified. A coding agent can propose names and modules with your approval." } });
      if (!clean && craftBin() && !useSession && !job.needsLogin) S.push({ id: "craft-rebuild", kind: "auto", status: "pending", title: { ar: "إعادة بناء نظيفة بمحرك Craft Anything ووكيل Claude Code", en: "Clean rebuild with Craft Anything and the Claude Code agent" }, why: { ar: "ينتج مشروعاً جديداً في craft-rebuild/ ويقارنه بالأصل. يستهلك حصة حساب Claude الخاص بك ويستغرق عدة دقائق.", en: "Builds a new project in craft-rebuild/ and checks it against the original. Uses your own Claude account quota and takes several minutes." } });
      writeFileSync(join(out, "REPORT.md"), `# تقرير Gitobe\n\n- الموقع: ${ctx.final.href}\n- الوضع: ${mode}\n- التحقق: ${ctx.verified || "—"}\n- المطابقة البصرية: ${job.checks.map((c) => `${c.w}px ${c.score}%`).join(" · ") || "—"}\n\n${job.logs.join("\n")}\n`);
      if (m.fidelity) { const f = m.fidelity, rp = join(out, "REPORT.md"); writeFileSync(rp, readFileSync(rp, "utf8") + `\n\n## التطابق مع الأصل المسجَّل الدخول\n\n- النسبة التقريبية الكلية: **${f.overall}%** على ${f.pages} صفحة\n- المظهر (بكسل): ${f.visual}% · البنية: ${f.structure}% · الصفحات التي تُعرض: ${f.rendered}%\n- نداءات API غير مسجّلة: ${f.missingApi}\n- التفاصيل لكل صفحة: checks/fidelity.json\n- تقدير: استبدال الاسم والبريد ببيانات وهمية، والبيانات الحية، والتوقيت، تخفّض النسبة قليلاً.\n`); }
      if (useSession) { try { anonymizeOut(out, ctx.pii); } catch { /* optional */ } }
      await zipOut(job); return `${job.zip.split(/[\\/]/).pop()} (${(statSync(job.zip).size / 1024).toFixed(0)} KB) · ${S.length} اقتراح بانتظار الموافقة`;
    });
    job.status = "done";
  } catch (e) { job.status = "failed"; job.error = String(e.message || e); log(job, "error: " + job.error); }
  finally { try { await br?.close(); } catch { /* ignore */ } saveJob(job); try { recordRun(job); } catch { /* ignore */ } }
}

// ---------- apply a suggestion after the project manager approves it ----------
export async function applySuggestion(job, sug) {
  const out = job.outDir; const base = new URL(job.target); const cfg = learning().config;
  const assetsFile = join(out, "capture", "assets.json"); const apiFile = join(out, "capture", "api.json");
  const assets = existsSync(assetsFile) ? JSON.parse(readFileSync(assetsFile, "utf8")) : {};
  const apiRec = existsSync(apiFile) ? JSON.parse(readFileSync(apiFile, "utf8")) : {};
  const ctx = { assets, bytes: 0, apiRec, crossApis: new Set() };
  const save = (u, body) => { const rel = "assets/" + safeName(u); const f = join(out, "mirror", rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, body); ctx.assets[u] = rel; return rel; };
  if (sug.id === "record-api" || sug.id === "crawl-more") {
    const bin = findBrowser(); if (!bin) throw new Error("لا يوجد متصفح");
    const br = await chromium.launch({ executablePath: bin, headless: true });
    try {
      const first = await capturePage(br, base.href, { settleMs: cfg.settleMs, recordApi: true, ctx, save });
      let note = `${Object.keys(ctx.apiRec).length} رد API مسجّل`;
      if (sug.id === "crawl-more") {
        const links = first.info.links.filter((l) => new URL(l).pathname !== "/").slice(0, 8); let n = 0;
        for (const l of links) { const p2 = await capturePage(br, l, { settleMs: 800, recordApi: true, ctx, save }); if (p2.docHtml) { const f = join(out, "mirror", new URL(l).pathname.replace(/^\/+/, ""), "index.html"); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, rewriteHtml(p2.docHtml, ctx.assets, "/")); n++; } await p2.page.close(); }
        note = `${n} صفحة داخلية إضافية · ${note}`;
      }
      await first.page.close();
      writeFileSync(apiFile, JSON.stringify(ctx.apiRec)); writeFileSync(assetsFile, JSON.stringify(ctx.assets));
      stopPreview(job.id); await zipOut(job); return note;
    } finally { await br.close(); }
  }
  if (sug.id === "craft-rebuild") {
    const bin = craftBin(); if (!bin) throw new Error("Craft Anything غير مثبّت");
    const dir = join(out, "craft-rebuild"); mkdirSync(dir, { recursive: true });
    const args = ["--deep", "rebuild", job.target, "Recreate this website as a clean, maintainable project", "--backend", "Claude Code", "--unattended", "--rounds", "1", "--projects-dir", dir, "--json"];
    log(job, "craft-anything-cli " + args.slice(0, 5).join(" ") + " …");
    const code = await new Promise((ok) => { const p = spawn(bin, args, { windowsHide: true }); const t = setTimeout(() => p.kill(), 30 * 60 * 1000); p.stdout.on("data", (d) => String(d).split(/\r?\n/).filter(Boolean).slice(-2).forEach((l) => log(job, "craft: " + l.slice(0, 200)))); p.stderr.on("data", (d) => String(d).split(/\r?\n/).filter(Boolean).slice(-1).forEach((l) => log(job, "craft: " + l.slice(0, 200)))); p.on("close", (c) => { clearTimeout(t); ok(c); }); p.on("error", () => ok(-1)); });
    await zipOut(job); const n = walk(dir).length; if (code !== 0 && !n) throw new Error(`فشل craft rebuild (exit ${code})`);
    return `${n} ملف في craft-rebuild/ (exit ${code})`;
  }
  // manual suggestions: write a ready, scoped task for a coding agent
  const task = `# مهمة لوكيل البرمجة — ${job.name}\n\nالاقتراح: ${sug.title.ar}\nالسبب: ${sug.why.ar}\n\nالمدخلات: SPEC.md، recovered-source/_readable/، checks/ (لقطات الأصل والنسخة بـ3 عروض).\nالقيود: لا تنسخ شعارات أو صوراً أو نصوصاً محمية؛ اعمل من الأدلة. اعرض خطتك على مدير المشروع قبل أي تعديل.\n`;
  writeFileSync(join(out, `AGENT_TASK_${sug.id}.md`), task); await zipOut(job);
  return `كُتبت المهمة في AGENT_TASK_${sug.id}.md`;
}
