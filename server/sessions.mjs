// Saved sign-ins. The login window is an ORDINARY Chrome process (no automation, no debugging port), so sign-in
// providers such as Google accept it. The person types credentials there; Gitobe never sees them.
// Afterwards only the browser profile (cookies) is kept locally, per site, and it can be forgotten at any time.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { RUNS } from "./store.mjs";

const DIR = join(RUNS, "_profiles");
const open = new Map(); // host -> { pid, child }
const safe = (h) => String(h).toLowerCase().replace(/[^a-z0-9.-]/g, "_").slice(0, 100);
export const profileDir = (host) => join(DIR, safe(host));
const metaFile = (host) => join(profileDir(host), "gitobe-session.json");
const readMeta = (host) => { try { return JSON.parse(readFileSync(metaFile(host), "utf8")); } catch { return null; } };
export const hasSession = (host) => { const m = readMeta(host); return !!m && m.cookies !== 0; };
export const isLoginOpen = (host) => open.has(safe(host));

// Count cookies stored for the site (cookie values stay encrypted; only the count is read).
async function countCookies(host) {
  const site = String(host).replace(/^www\./, "");
  const files = ["Default/Network/Cookies", "Default/Cookies"].map((r) => join(profileDir(host), r)).filter((f) => existsSync(f));
  if (!files.length) return 0; // Chrome never created a cookie store: nothing was signed in
  for (const rel of files.map((f) => f.slice(profileDir(host).length + 1))) {
    const f = join(profileDir(host), rel);
    try {
      const tmp = join(tmpdir(), `gitobe-cookies-${Date.now()}.db`); copyFileSync(f, tmp);
      const { DatabaseSync } = await import("node:sqlite"); const db = new DatabaseSync(tmp, { readOnly: true });
      const n = db.prepare("SELECT COUNT(*) AS c FROM cookies WHERE host_key LIKE ?").get(`%${site}`).c; db.close(); rmSync(tmp, { force: true }); return Number(n);
    } catch { /* try next / unknown */ }
  }
  return null;
}

async function finalize(host) {
  open.delete(host);
  const cookies = await countCookies(host);
  writeFileSync(metaFile(host), JSON.stringify({ host, savedAt: Date.now(), cookies }));
}

export async function listSessions() {
  if (!existsSync(DIR)) return [];
  const dirs = readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory());
  for (const d of dirs) { const m = readMeta(d.name); if (m && m.cookies == null && !open.has(d.name)) { const c = await countCookies(d.name); if (c !== null) writeFileSync(metaFile(d.name), JSON.stringify({ ...m, cookies: c })); } }
  return dirs.map((d) => {
    const m = readMeta(d.name) || {};
    return { host: d.name, savedAt: m.savedAt || null, cookies: m.cookies ?? null, saved: !!m.savedAt && m.cookies !== 0, empty: !!m.savedAt && m.cookies === 0, open: open.has(d.name) };
  });
}

export async function startLogin(url, browserPath) {
  const u = new URL(url); const host = safe(u.hostname); const dir = profileDir(host);
  if (open.has(host)) return { host, already: true };
  mkdirSync(dir, { recursive: true }); rmSync(metaFile(host), { force: true });
  const child = spawn(browserPath, [`--user-data-dir=${dir}`, "--no-first-run", "--no-default-browser-check", "--new-window", u.href], { detached: true, stdio: "ignore", windowsHide: false });
  child.unref();
  open.set(host, { pid: child.pid, child });
  // closing the window by hand counts as "done"
  child.on("exit", () => { if (open.has(host)) finalize(host).catch(() => open.delete(host)); });
  return { host };
}

export async function finishLogin(host) {
  host = safe(host); const e = open.get(host); if (!e) return { host, closed: false, ...(readMeta(host) || {}) };
  // graceful close so Chrome flushes cookies to disk, then force after a few seconds
  if (process.platform === "win32") spawnSync("taskkill", ["/PID", String(e.pid), "/T"], { windowsHide: true }); else { try { process.kill(e.pid, "SIGTERM"); } catch { /* gone */ } }
  for (let i = 0; i < 20 && open.has(host); i++) await new Promise((r) => setTimeout(r, 500));
  if (open.has(host)) { if (process.platform === "win32") spawnSync("taskkill", ["/PID", String(e.pid), "/T", "/F"], { windowsHide: true }); await new Promise((r) => setTimeout(r, 1500)); if (open.has(host)) await finalize(host); }
  return { host, closed: true, ...(readMeta(host) || {}) };
}

export async function forgetSession(host) {
  host = safe(host); const e = open.get(host);
  if (e) { if (process.platform === "win32") spawnSync("taskkill", ["/PID", String(e.pid), "/T", "/F"], { windowsHide: true }); open.delete(host); await new Promise((r) => setTimeout(r, 1000)); }
  rmSync(profileDir(host), { recursive: true, force: true }); return { host, forgotten: true };
}

// Capture from INSIDE the person's real Chrome (same profile, same fingerprint as the window they signed in with).
// Chrome is started normally, with a debugging port only; no automation flags, so bot protection sees the same browser.
export async function openRealChrome(host, browserPath) {
  const dir = profileDir(host); const port = 21000 + Math.floor(Math.random() * 4000);
  const child = spawn(browserPath, [`--user-data-dir=${dir}`, `--remote-debugging-port=${port}`, "--no-first-run", "--no-default-browser-check", "--window-size=1280,900", "about:blank"], { stdio: "ignore", windowsHide: false });
  let ready = false;
  for (let i = 0; i < 50 && !ready; i++) { try { ready = (await fetch(`http://127.0.0.1:${port}/json/version`)).ok; } catch { /* not yet */ } if (!ready) await new Promise((r) => setTimeout(r, 400)); }
  if (!ready) { try { child.kill(); } catch { /* gone */ } throw new Error("تعذر تشغيل Chrome بملف الجلسة (هل هو مفتوح في نافذة أخرى؟)"); }
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`); const ctx = browser.contexts()[0];
  return {
    newPage: () => ctx.newPage(), storageState: (o) => ctx.storageState(o),
    async close() {
      try { await browser.close(); } catch { /* ignore */ }
      if (process.platform === "win32") { spawnSync("taskkill", ["/PID", String(child.pid), "/T"], { windowsHide: true }); await new Promise((r) => setTimeout(r, 2500)); spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { windowsHide: true }); } else { try { child.kill(); } catch { /* gone */ } }
    },
  };
}
