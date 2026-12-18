// Persistence: projects (one job.json per run) and the learning ledger (agent stats, lessons, proposals, evolving config).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

export const RUNS = resolve(process.cwd(), "runs");
mkdirSync(RUNS, { recursive: true });
const LEARN = join(RUNS, "learning.json");

export const saveJob = (job) => {
  const { proc, ...rest } = job;
  try { mkdirSync(join(RUNS, job.id), { recursive: true }); writeFileSync(join(RUNS, job.id, "job.json"), JSON.stringify(rest)); } catch { /* ignore */ }
};
export const loadJob = (id) => { try { return JSON.parse(readFileSync(join(RUNS, id, "job.json"), "utf8")); } catch { return null; } };
export const listJobs = () => readdirSync(RUNS, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(RUNS, d.name, "job.json"))).map((d) => loadJob(d.name)).filter((j) => j && j.name && !j.deleted).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

// agent ids used by the pipeline -> display ids of the agents in the UI
export const STEP_AGENT = { compliance: "compliance", triage: "triage", toolsmith: "toolsmith", capture: "capturer", craft: "craftengine", static: "static", tracer: "tracer", specwriter: "specwriter", builder: "builder", checker: "checker", verifier: "verifier", documenter: "documenter" };

const DEFAULT = () => ({
  config: { browserCapture: true, visualCheck: true, readable: true, apiReplay: false, crawlExtra: 0, settleMs: 1500 },
  agents: {}, lessons: [], proposals: [], history: [],
});
export function learning() {
  try { const l = JSON.parse(readFileSync(LEARN, "utf8")); return { ...DEFAULT(), ...l, config: { ...DEFAULT().config, ...l.config } }; } catch { return DEFAULT(); }
}
export const saveLearning = (l) => writeFileSync(LEARN, JSON.stringify(l, null, 1));

const bump = (v) => { const [a, b] = String(v || "1.0").split(".").map(Number); return `${a}.${(b || 0) + 1}`; };

// After every run: update agent stats, store lessons, and propose upgrades the project manager can approve.
export function recordRun(job) {
  const l = learning(); const m = job.metrics || {};
  for (const st of job.steps || []) {
    const id = STEP_AGENT[st.id]; if (!id || st.status === "skipped" || st.status === "waiting") continue;
    const a = (l.agents[id] ||= { version: "1.0", runs: 0, ok: 0, fail: 0, skills: [] });
    a.runs++; st.status === "done" ? a.ok++ : a.fail++;
  }
  const scores = (job.checks || []).map((c) => c.score);
  const avg = scores.length ? Math.round(scores.reduce((x, y) => x + y, 0) / scores.length) : null;
  l.history.push({ id: job.id, target: job.target, at: Date.now(), status: job.status, avgScore: avg, assets: m.assets || 0, recovered: m.recovered || 0, proxied: m.proxied || 0, config: { ...l.config } });
  l.history = l.history.slice(-50);
  const lesson = (key, ar, en) => { if (!l.lessons.some((x) => x.key === key && x.target === job.target)) l.lessons.push({ key, target: job.target, at: Date.now(), ar, en }); };
  const propose = (key, agent, change, ar, en, whyAr, whyEn) => {
    if (l.proposals.some((p) => p.key === key && (p.status === "pending" || p.status === "approved"))) return;
    l.proposals.push({ id: `${key}-${Date.now().toString(36)}`, key, agent, change, status: "pending", at: Date.now(), title: { ar, en }, why: { ar: whyAr, en: whyEn } });
  };
  if (!m.recovered) lesson("nomaps", `الموقع ${job.target} لا ينشر source maps؛ المتاح كود مقروء معاد تنسيقه فقط.`, `${job.target} ships no public source maps; only reformatted readable code is recoverable.`);
  if (m.proxied > 0 && !l.config.apiReplay) {
    lesson("proxied", `النسخة اعتمدت على ${m.proxied} طلباً يمرّ للموقع الأصلي.`, `The copy relied on ${m.proxied} requests forwarded to the original site.`);
    propose("apiReplay", "capturer", { apiReplay: true }, "تسجيل ردود الـ API لتعمل النسخة بدون اتصال", "Record API responses so the copy works offline", `لوحظ ${m.proxied} طلب يمرّ للأصل.`, `${m.proxied} requests were forwarded to the original.`);
  }
  if (m.internalLinks > 0 && l.config.crawlExtra < 5) propose("crawlExtra", "capturer", { crawlExtra: 5 }, "التقاط حتى 5 صفحات داخلية إضافية في كل مرة", "Capture up to 5 extra internal pages on every run", `وُجد ${m.internalLinks} رابط داخلي لم يُلتقط.`, `${m.internalLinks} internal links were not captured.`);
  if (avg !== null && avg < 90 && l.config.settleMs < 4000) propose("settle", "checker", { settleMs: 4000 }, "انتظار أطول قبل أخذ اللقطات", "Wait longer before taking screenshots", `التطابق البصري ${avg}% — قد يكون العرض لم يكتمل.`, `Visual match ${avg}% — rendering may not have settled.`);
  saveLearning(l);
}

export function decideProposal(id, decision) {
  const l = learning(); const p = l.proposals.find((x) => x.id === id); if (!p || p.status !== "pending") return null;
  p.status = decision === "approve" ? "approved" : "rejected"; p.decidedAt = Date.now();
  if (decision === "approve") {
    Object.assign(l.config, p.change);
    const a = (l.agents[p.agent] ||= { version: "1.0", runs: 0, ok: 0, fail: 0, skills: [] });
    a.version = bump(a.version); (a.skills ||= []).push(Object.keys(p.change)[0]);
  }
  saveLearning(l); return l;
}
