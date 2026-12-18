// Gitobe local runner: a Vite dev middleware that starts real jobs on this machine (127.0.0.1 only).
//  - kind "path": runs the REA CLI (analyze-javascript-application) on a local app folder / .asar
//  - kind "url" : built-in passive recon of a website (HTML, scripts, source maps) saved for REA / your agent
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync, readdirSync, cpSync, createReadStream, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { transformSync } from "esbuild";
import { dirname, join, resolve } from "node:path";
import { randomUUID } from "node:crypto";
import { RUNS, saveJob, loadJob, listJobs, learning, decideProposal } from "./store.mjs";
import { runWeb, applySuggestion, startPreview, findBrowser, isChallenge } from "./webpipe.mjs";
import { craftInfo } from "./craft.mjs";
import { listSessions, startLogin, finishLogin, forgetSession, hasSession } from "./sessions.mjs";
import { stopPreview } from "./webpipe.mjs";
import { readFileSync as rf } from "node:fs";

const jobs = new Map();

const nodeOk = () => {
  const [a, b, c] = process.versions.node.split(".").map(Number);
  return (a === 22 && (b > 23 || (b === 23 && c >= 4))) || (a === 24 && (b > 22 || (b === 22 && c >= 1))) || a > 26 || (a === 26 && (b > 12 || (b === 12 && c >= 1)));
};
const npxCli = () => join(dirname(process.execPath), "node_modules", "npm", "bin", "npx-cli.js");
const log = (job, line) => { job.logs.push(`[${new Date().toLocaleTimeString("en-GB")}] ${line}`); };
const body = (req) => new Promise((ok, no) => { let s = ""; req.on("data", (d) => { s += d; if (s.length > 1e5) no(new Error("too large")); }); req.on("end", () => { try { ok(JSON.parse(s || "{}")); } catch (e) { no(e); } }); });
const send = (res, code, obj) => { res.statusCode = code; res.setHeader("content-type", "application/json"); res.end(JSON.stringify(obj)); };

function runPath(job, target) {
  const dir = join(RUNS, job.id); mkdirSync(dir, { recursive: true });
  const out = join(dir, "evidence.json");
  const args = [npxCli(), "-y", "rea-agents@latest", "analyze-javascript-application", target, "--json"];
  log(job, `npx -y rea-agents@latest analyze-javascript-application "${target}" --json`);
  if (!nodeOk()) log(job, `WARNING: Node ${process.versions.node} is older than REA requires (>=24.22.1). The run may fail.`);
  const p = spawn(process.execPath, args, { cwd: dir, windowsHide: true });
  job.proc = p;
  const chunks = [];
  p.stdout.on("data", (d) => { chunks.push(d); job.bytes += d.length; });
  p.stderr.on("data", (d) => String(d).split(/\r?\n/).filter(Boolean).forEach((l) => log(job, l)));
  p.on("error", (e) => { log(job, "spawn error: " + e.message); job.status = "failed"; });
  p.on("close", (code) => {
    writeFileSync(out, Buffer.concat(chunks));
    job.files.push(out);
    job.status = code === 0 ? "done" : "failed";
    log(job, `exit code ${code}; evidence ${job.bytes} bytes -> ${out}`);
    if (code === 0) {
      try { const j = JSON.parse(Buffer.concat(chunks).toString("utf8")); job.summary = { keys: Object.keys(j).slice(0, 12) }; } catch { /* big or non-JSON */ }
    }
  });
}

// ---------- Automatic GitHub pipeline: agents run in sequence, final output is a ZIP ----------
const AGENTS = [
  ["compliance", "Compliance Officer"], ["triage", "Triage Analyst"], ["toolsmith", "Toolsmith"], ["static", "Static Analyst"],
  ["tracer", "Feature Tracer"], ["specwriter", "Spec Writer"], ["builder", "Builder"], ["verifier", "Verifier"], ["documenter", "Documenter"],
];
const TAR = process.platform === "win32" ? join(process.env.SystemRoot || "C:\Windows", "System32", "tar.exe") : "tar";
const sh = (cmd, args, cwd) => new Promise((ok, no) => {
  const p = spawn(cmd, args, { cwd, windowsHide: true }); let e = "";
  p.stderr.on("data", (d) => { e += d; }); p.on("error", no); p.on("close", (c) => (c === 0 ? ok() : no(new Error(`${cmd} exit ${c}: ${e.slice(0, 200)}`))));
});
function walk(dir, base = dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const f = join(dir, e.name);
    if (e.isDirectory()) walk(f, base, out); else out.push(f.slice(base.length + 1).replace(/\\/g, "/"));
  }
  return out;
}
const sha = (f) => createHash("sha256").update(readFileSync(f)).digest("hex");
const LANG = { js: "JavaScript", jsx: "JavaScript", mjs: "JavaScript", ts: "TypeScript", tsx: "TypeScript", py: "Python", go: "Go", rs: "Rust", java: "Java", kt: "Kotlin", cs: "C#", c: "C", h: "C/C++", cpp: "C++", rb: "Ruby", php: "PHP", swift: "Swift", html: "HTML", css: "CSS", md: "Markdown", json: "JSON" };

async function runRepo(job, target) {
  const m = new URL(target).pathname.split("/").filter(Boolean);
  const [owner, repo0] = m; const repo = (repo0 || "").replace(/\.git$/, "");
  if (!owner || !repo) throw new Error("رابط GitHub يجب أن يكون https://github.com/owner/repo");
  const root = join(RUNS, job.id); const raw = join(root, "raw"); const out = join(root, "out");
  mkdirSync(raw, { recursive: true }); mkdirSync(join(out, "project"), { recursive: true });
  job.steps = AGENTS.map(([id, name]) => ({ id, name, status: "waiting", note: "" }));
  const ctx = {};
  const step = async (id, fn) => {
    const st = job.steps.find((x) => x.id === id); st.status = "running"; log(job, `▶ ${st.name}`);
    try { st.note = (await fn()) || ""; st.status = "done"; log(job, `✔ ${st.name}: ${st.note}`); }
    catch (e) { st.status = "failed"; st.note = String(e.message || e); throw e; }
  };
  await step("compliance", async () => {
    const r = await fetch(`https://codeload.github.com/${owner}/${repo}/zip/HEAD`);
    if (!r.ok) throw new Error(`المستودع غير متاح علناً (HTTP ${r.status}). يدعم Gitobe المستودعات العامة فقط.`);
    ctx.buf = Buffer.from(await r.arrayBuffer());
    return `مستودع عام ${owner}/${repo} — تأكد من رخصته قبل إعادة الاستخدام`;
  });
  await step("triage", async () => {
    writeFileSync(join(root, "repo.zip"), ctx.buf);
    try { await sh(TAR, ["-xf", join(root, "repo.zip"), "-C", raw]); } catch (e) { if (!readdirSync(raw).length) throw e; log(job, "تحذير: تعذر استخراج بعض الملفات (روابط رمزية على ويندوز): " + String(e.message).slice(0, 120)); }
    ctx.src = join(raw, readdirSync(raw)[0]); ctx.files = walk(ctx.src);
    ctx.langs = {};
    for (const f of ctx.files) { const l = LANG[f.split(".").pop().toLowerCase()]; if (l) ctx.langs[l] = (ctx.langs[l] || 0) + 1; }
    ctx.license = ctx.files.find((f) => /^licen[sc]e/i.test(f)) || null;
    return `${ctx.files.length} ملف · ${Object.entries(ctx.langs).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${k} ${v}`).join("، ")}`;
  });
  await step("toolsmith", async () => {
    const has = (n) => ctx.files.includes(n);
    ctx.build = [has("package.json") && "npm", has("requirements.txt") && "pip", has("pyproject.toml") && "python-project", has("Cargo.toml") && "cargo", has("go.mod") && "go", has("pom.xml") && "maven", has("Dockerfile") && "docker"].filter(Boolean);
    return ctx.build.length ? `أدوات البناء: ${ctx.build.join(", ")}` : "لا ملف بناء معروف";
  });
  await step("static", async () => {
    ctx.deps = {}; ctx.pkg = null;
    if (ctx.files.includes("package.json")) {
      try { ctx.pkg = JSON.parse(readFileSync(join(ctx.src, "package.json"), "utf8")); ctx.deps = { ...ctx.pkg.dependencies, ...ctx.pkg.devDependencies }; } catch { /* ignore */ }
    }
    if (ctx.files.includes("requirements.txt")) readFileSync(join(ctx.src, "requirements.txt"), "utf8").split(/\r?\n/).filter((l) => l && !l.startsWith("#")).forEach((l) => { ctx.deps[l.split(/[=<>~! ]/)[0]] = l; });
    ctx.entries = ctx.files.filter((f) => /^(src\/)?(index|main|app|server)\.[a-z]+$/i.test(f) || f === "package.json");
    return `${Object.keys(ctx.deps).length} اعتمادية · نقاط دخول: ${ctx.entries.slice(0, 4).join(", ") || "غير محددة"}`;
  });
  await step("tracer", async () => {
    const hits = {};
    for (const f of ctx.files.filter((x) => /\.(m?jsx?|tsx?)$/.test(x)).slice(0, 2000)) {
      const txt = readFileSync(join(ctx.src, f), "utf8");
      for (const mm of txt.matchAll(/(?:from\s+|require\()\s*["'](\.[^"']+)["']/g)) {
        const key = join(f, "..", mm[1]).replace(/\\/g, "/"); hits[key] = (hits[key] || 0) + 1;
      }
    }
    ctx.hot = Object.entries(hits).sort((a, b) => b[1] - a[1]).slice(0, 10);
    return ctx.hot.length ? `أكثر الوحدات استيراداً: ${ctx.hot[0][0]} (${ctx.hot[0][1]})` : "لا رسم استيراد JS/TS";
  });
  await step("specwriter", async () => {
    const top = [...new Set(ctx.files.map((f) => f.split("/")[0]))].slice(0, 30);
    writeFileSync(join(out, "SPEC.md"), `# ${repo} — مواصفة مستخرجة\n\nالمصدر: https://github.com/${owner}/${repo}\n\n## اللغات\n${Object.entries(ctx.langs).map(([k, v]) => `- ${k}: ${v} ملف`).join("\n")}\n\n## أدوات البناء\n${ctx.build.join(", ") || "—"}\n\n## نقاط الدخول\n${ctx.entries.map((e) => `- ${e}`).join("\n") || "—"}\n\n## السكربتات\n${ctx.pkg?.scripts ? Object.entries(ctx.pkg.scripts).map(([k, v]) => `- \`${k}\`: \`${v}\``).join("\n") : "—"}\n\n## الاعتماديات\n${Object.entries(ctx.deps).slice(0, 60).map(([k, v]) => `- ${k} ${typeof v === "string" ? v : ""}`).join("\n") || "—"}\n`);
    writeFileSync(join(out, "ARCHITECTURE.md"), `# المعمارية\n\n## البنية العليا\n${top.map((x) => `- ${x}`).join("\n")}\n\n## أكثر الوحدات استيراداً\n${ctx.hot.map(([k, v]) => `- ${k} ← ${v}`).join("\n") || "—"}\n\nالرخصة: ${ctx.license || "لا يوجد ملف رخصة — لا تعد الاستخدام قبل التأكد"}\n`);
    return "SPEC.md + ARCHITECTURE.md";
  });
  await step("builder", async () => {
    cpSync(ctx.src, join(out, "project"), { recursive: true, filter: (s) => !/[\\/](\.git|node_modules)([\\/]|$)/.test(s) });
    return `نسخة المشروع الكاملة (${ctx.files.length} ملف)`;
  });
  await step("verifier", async () => {
    const copy = walk(join(out, "project")); let bad = 0; const manifest = {};
    for (const f of ctx.files) { const a = sha(join(ctx.src, f)); manifest[f] = a; if (!copy.includes(f) || sha(join(out, "project", f)) !== a) bad++; }
    writeFileSync(join(out, "MANIFEST.sha256.json"), JSON.stringify(manifest, null, 1));
    if (bad) throw new Error(`${bad} ملف لا يطابق الأصل`);
    ctx.verified = `${ctx.files.length}/${ctx.files.length} ملف مطابق بالـ SHA-256`; return ctx.verified;
  });
  await step("documenter", async () => {
    writeFileSync(join(out, "REPORT.md"), `# تقرير Gitobe\n\n- المستودع: https://github.com/${owner}/${repo}\n- التحقق: ${ctx.verified}\n- الرخصة: ${ctx.license || "غير موجودة"}\n\n${job.logs.join("\n")}\n`);
    const zip = join(root, `${repo}-gitobe.zip`);
    await sh(TAR, ["-a", "-cf", zip, "-C", out, "."]);
    job.zip = zip; job.files.push(zip);
    return `${repo}-gitobe.zip (${(statSync(zip).size / 1024).toFixed(0)} KB)`;
  });
  job.status = "done";
}


const summary = (j) => ({ id: j.id, name: j.name, target: j.target, status: j.status, projKind: j.projKind || "demo", mode: j.mode, createdAt: j.createdAt, checks: j.checks || [], metrics: j.metrics || {}, zip: !!j.zip, blocked: j.blocked || null, needsLogin: !!j.needsLogin, useSession: !!j.useSession, error: j.error, suggestions: (j.suggestions || []).filter((x) => x.status === "pending").length, hasPreview: !!j.outDir && existsSync(join(j.outDir, "mirror")), steps: j.steps });
const current = (id) => jobs.get(id) || loadJob(id);
const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", svg: "image/svg+xml", gif: "image/gif", webp: "image/webp", ico: "image/x-icon" };
const TEXT_EXT = /\.(m?js|jsx|ts|tsx|css|html?|json|md|txt|map|svg|xml|yml|yaml|mjs|webmanifest|log|csv|toml|rs|py|go|java|c|h|cpp)$/i;

export default function geniRunner() {
  return {
    name: "gitobe-runner",
    configureServer(server) {
      server.middlewares.use("/api", async (req, res) => {
        try {
          const url = new URL(req.url, "http://x"); const path = url.pathname; const M = req.method;
          if (M === "GET" && path === "/env") { return send(res, 200, { node: process.versions.node, nodeOk: nodeOk(), browser: findBrowser(), runs: RUNS, craft: craftInfo(), rust: (() => { try { const r = spawnSync("D:/dev/rust/cargo/bin/rustc.exe", ["--version"], { encoding: "utf8", timeout: 10000, env: { ...process.env, RUSTUP_HOME: "D:/dev/rust/rustup", CARGO_HOME: "D:/dev/rust/cargo" } }); return (r.stdout || "").trim() || null; } catch { return null; } })() }); }

          if (M === "POST" && path === "/run") {
            const { kind, target, authorized, mode, projKind, headed, useSession } = await body(req);
            if (authorized !== true) return send(res, 400, { error: "authorization-required" });
            if (typeof target !== "string" || !target.trim() || /[\0]/.test(target)) return send(res, 400, { error: "bad-target" });
            const job = { id: randomUUID().slice(0, 8), kind, target: target.trim(), status: "running", logs: [], files: [], bytes: 0, summary: null, createdAt: Date.now(), projKind: projKind === "real" ? "real" : "demo", mode: mode === "clean" ? "clean" : "deep" };
            if (kind === "path") {
              const p = resolve(target); if (!existsSync(p)) return send(res, 400, { error: "path-not-found" });
              job.name = p.split(/[\\/]/).pop(); jobs.set(job.id, job); runPath(job, p);
            } else if (kind === "url") {
              let u; try { u = new URL(target); } catch { return send(res, 400, { error: "bad-url" }); }
              if (!/^https?:$/.test(u.protocol)) return send(res, 400, { error: "bad-url" });
              job.name = u.hostname; jobs.set(job.id, job);
              const fin = () => saveJob(job);
              if (u.hostname === "github.com") runRepo(job, target).catch((e) => { log(job, "error: " + e.message); job.status = "failed"; job.error = e.message; }).finally(fin);
              else runWeb(job, target, { mode: job.mode, projKind: job.projKind, headed: headed === true, useSession: useSession === true }).finally(fin);
            } else return send(res, 400, { error: "bad-kind" });
            saveJob(job); return send(res, 200, { id: job.id });
          }

          const dl = path.match(/^\/download\/(\w+)$/);
          if (dl) { const j = current(dl[1]); if (j?.zip && existsSync(j.zip)) { res.setHeader("content-type", "application/zip"); res.setHeader("content-disposition", `attachment; filename="${j.zip.split(/[\\/]/).pop()}"`); return createReadStream(j.zip).pipe(res); } return send(res, 404, { error: "no-zip" }); }

          const m = path.match(/^\/run\/(\w+)(\/cancel)?$/);
          if (m) {
            const j = current(m[1]); if (!j) return send(res, 404, { error: "not-found" });
            if (m[2] && M === "POST") { jobs.get(m[1])?.proc?.kill(); j.status = "cancelled"; log(j, "cancelled"); }
            return send(res, 200, { id: j.id, kind: j.kind, target: j.target, status: j.status, steps: j.steps, zip: !!j.zip, error: j.error, logs: j.logs, files: j.files, summary: j.summary, checks: j.checks, suggestions: j.suggestions, metrics: j.metrics, blocked: j.blocked, needsLogin: !!j.needsLogin, useSession: !!j.useSession, name: j.name, projKind: j.projKind, mode: j.mode });
          }

          // ----- projects -----
          if (M === "GET" && path === "/projects") {
            const live = new Map([...jobs].map(([k, v]) => [k, v]));
            // retroactive guard: a project whose "site" is only a bot-verification page is not a success
            for (const j of listJobs()) {
              if (j.status === "done" && !j.challengeChecked && j.outDir) {
                j.challengeChecked = true; let html = ""; try { html = rf(join(j.outDir, "mirror", "index.html"), "utf8"); } catch { /* none */ }
                const v = isChallenge(html); if (v) { j.status = "failed"; j.blocked = { vendor: v, headed: false }; j.error = `التُقطت صفحة تحقق روبوتات (${v}) وليس الموقع الحقيقي.`; j.checks = []; j.suggestions = []; }
                saveJob(j);
              }
            }
            const list = listJobs().map((j) => summary(live.get(j.id) || j));
            for (const [id, j] of live) if (!list.some((x) => x.id === id) && j.name) list.unshift(summary(j));
            return send(res, 200, list);
          }
          const pr = path.match(/^\/projects\/(\w+)\/(kind|preview|files|file|raw|delete)$/);
          if (pr) {
            const j = current(pr[1]); if (!j) return send(res, 404, { error: "not-found" });
            const live = jobs.get(j.id) || j; const act = pr[2];
            if (act === "kind" && M === "POST") { const { kind } = await body(req); live.projKind = kind === "real" ? "real" : "demo"; saveJob(live); return send(res, 200, summary(live)); }
            if (act === "delete" && M === "POST") { if (live.status === "running") return send(res, 400, { error: "running" }); stopPreview(j.id); jobs.delete(j.id); try { rmSync(join(RUNS, j.id), { recursive: true, force: true }); } catch (e) { live.deleted = true; saveJob(live); return send(res, 200, { ok: true, soft: true }); } return send(res, 200, { ok: true }); }
            if (act === "preview" && M === "POST") { const pv = await startPreview(j.id); return pv ? send(res, 200, { port: pv.port }) : send(res, 404, { error: "no-preview" }); }
            if (!j.outDir) return send(res, 200, act === "files" ? [] : { error: "no-output" });
            if (act === "files") {
              const out = [];
              const rec = (d, base) => { for (const e of readdirSync(d, { withFileTypes: true })) { const f = join(d, e.name); const rel = base ? base + "/" + e.name : e.name; if (e.isDirectory()) { if (out.length < 3000) rec(f, rel); } else out.push({ path: rel, size: statSync(f).size }); } };
              if (existsSync(j.outDir)) rec(j.outDir, ""); return send(res, 200, out);
            }
            const rel = url.searchParams.get("path") || ""; const abs = resolve(j.outDir, rel);
            if (!abs.startsWith(resolve(j.outDir)) || !existsSync(abs) || !statSync(abs).isFile()) return send(res, 404, { error: "not-found" });
            const ext = abs.split(".").pop().toLowerCase();
            if (act === "raw") { res.setHeader("content-type", MIME[ext] || "application/octet-stream"); return createReadStream(abs).pipe(res); }
            const size = statSync(abs).size;
            if (!TEXT_EXT.test(abs) && !MIME[ext]) return send(res, 200, { path: rel, binary: true, size });
            if (MIME[ext] && ext !== "svg") return send(res, 200, { path: rel, image: true, size });
            const LIM = 300000; const buf = rf(abs); return send(res, 200, { path: rel, size, truncated: size > LIM, content: buf.subarray(0, LIM).toString("utf8") });
          }
          const sg = path.match(/^\/projects\/(\w+)\/suggestions\/([\w-]+)$/);
          if (sg && M === "POST") {
            const j = current(sg[1]); if (!j) return send(res, 404, { error: "not-found" }); const live = jobs.get(j.id) || j;
            const s = (live.suggestions || []).find((x) => x.id === sg[2]); if (!s || s.status !== "pending") return send(res, 400, { error: "not-pending" });
            const { decision } = await body(req);
            if (decision !== "approve") { s.status = "rejected"; saveJob(live); return send(res, 200, s); }
            s.status = "running"; saveJob(live);
            applySuggestion(live, s).then((note) => { s.status = "done"; s.note = note; }).catch((e) => { s.status = "failed"; s.note = String(e.message || e); }).finally(() => saveJob(live));
            return send(res, 200, s);
          }
          if (M === "GET" && path === "/sessions") return send(res, 200, await listSessions());
          if (M === "POST" && path === "/sessions/start") { const { url: u } = await body(req); let pu; try { pu = new URL(u); } catch { return send(res, 400, { error: "bad-url" }); } if (!/^https?:$/.test(pu.protocol)) return send(res, 400, { error: "bad-url" }); const bin = findBrowser(); if (!bin) return send(res, 400, { error: "no-browser" }); return send(res, 200, await startLogin(pu.href, bin)); }
          if (M === "POST" && path === "/sessions/finish") { const { host } = await body(req); return send(res, 200, await finishLogin(host)); }
          if (M === "POST" && path === "/sessions/forget") { const { host } = await body(req); return send(res, 200, await forgetSession(host)); }
          if (M === "GET" && path === "/learning") return send(res, 200, learning());
          const lp = path.match(/^\/learning\/proposals\/([\w-]+)$/);
          if (lp && M === "POST") { const { decision } = await body(req); const l = decideProposal(lp[1], decision); return l ? send(res, 200, l) : send(res, 400, { error: "not-pending" }); }
          send(res, 404, { error: "not-found" });
        } catch (e) { send(res, 500, { error: String(e.message || e) }); }
      });
    },
  };
}
