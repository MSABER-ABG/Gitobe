import React, { useCallback, useEffect, useMemo, useState } from "react";
import { L, t } from "../i18n.js";
import { AGENTS, byId, TEAMS } from "../data.js";
import { Avatar, Icon } from "../components/ui.jsx";
import LiveNet from "./LiveNet.jsx";

const api = (p) => fetch("/api" + p).then((r) => r.json());
const T = (ar, en) => ({ ar, en });

// The decision path, in order. `step` is the server step id (so live status can be matched), `agent` an id from data.js.
// `tools` are the skills/tools the step uses, `decisions` the branches it can take, `out` what it hands to the next step.
export const STAGES = [
  { id: "input", kind: "input", lane: "in", icon: "link", title: T("إدخال العميل للرابط", "Client enters the link"),
    desc: T("يلصق العميل رابط موقع أو مستودع GitHub، ويحدد الوضع (سريع/عميق) ويؤكد التفويض، ويختار هل تُستخدم جلسة دخول محفوظة.", "The client pastes a website or GitHub link, picks the mode (quick/deep), confirms authorization and chooses whether a saved sign-in session is used."),
    tools: [T("صفحة التشغيل", "Run page"), T("جلسات الدخول المحفوظة", "Saved sign-in sessions")],
    decisions: [{ q: T("هل الرابط يحتاج دخولًا؟", "Does the link need a sign-in?"), yes: T("يُفتح Chrome حقيقي ويسجّل العميل الدخول مرة واحدة (SSO أو Google)", "A real Chrome opens and the client signs in once (SSO or Google)"), no: T("يبدأ التشغيل مباشرة", "The run starts straight away") }],
    out: [T("الرابط + الخيارات", "Link + options")] },

  { id: "compliance", step: "compliance", lane: "prep", agent: "compliance", skills: [],
    desc: T("يوثّق التفويض والنطاق ويقرأ robots.txt، وله حق النقض إذا غاب التفويض.", "Records authorization and scope, reads robots.txt, and can veto the run if authorization is missing."),
    tools: [T("فحص robots.txt", "robots.txt check"), T("سجل التفويض", "Authorization record")],
    decisions: [{ q: T("هل التفويض مؤكَّد؟", "Is authorization confirmed?"), yes: T("يكمل المسار", "The path continues"), no: T("يتوقف التشغيل", "The run stops") }],
    out: [T("سجل التفويض", "Authorization record")] },

  { id: "triage", step: "triage", lane: "prep", agent: "triage",
    desc: T("يجلب الصفحة مباشرة ويصنّف نوع الهدف (موقع، تطبيق ويب، مستودع).", "Fetches the page directly and classifies the target (site, web app, repository)."),
    tools: [T("جلب HTTP", "HTTP fetch"), T("كشف حماية الروبوتات", "Bot-protection detection")],
    decisions: [{ q: T("هل الجلب المباشر مرفوض؟", "Is the direct fetch refused?"), yes: T("يعتمد المسار على المتصفح", "The path relies on the browser"), no: T("يستخدم HTML المباشر", "Uses the direct HTML") }],
    out: [T("نوع الهدف", "Target type")] },

  { id: "toolsmith", step: "toolsmith", lane: "prep", agent: "toolsmith",
    desc: T("يجهّز البيئة: يحدد التقنية (Vite/Next/Angular…) ويجد المتصفح المناسب.", "Prepares the environment: detects the stack (Vite/Next/Angular…) and finds a usable browser."),
    tools: [T("كشف التقنية", "Stack detection"), T("البحث عن Chrome", "Chrome lookup")], out: [T("بيئة جاهزة", "Ready environment")] },

  { id: "capture", step: "capture", lane: "capture", agent: "capturer",
    desc: T("يفتح Chrome الحقيقي بجلسة العميل ويقرأ الموقع من الداخل: يزحف الصفحات ويفتح القوائم الجانبية ويسجّل كل ردود الـAPI ويحفظ الأصول.", "Opens the real Chrome with the client's session and reads the site from inside: crawls pages, opens sidebar menus, records every API response and saves assets."),
    tools: [T("Chrome حقيقي (CDP)", "Real Chrome (CDP)"), T("نقر SSO / Google", "SSO / Google click"), T("زحف القائمة الجانبية", "Sidebar crawl"), T("استخراج المسارات من الشيفرة", "Route mining from code"), T("تسجيل ردود الـAPI", "API recording"), T("لقطات 3 عروض", "3-width screenshots")],
    decisions: [
      { q: T("هل صفحة الدخول ظاهرة؟", "Is the sign-in page showing?"), yes: T("يضغط SSO أو Google ويكمل", "Clicks SSO or Google and carries on"), no: T("يكمل الزحف داخل الحساب", "Keeps crawling inside the account") },
      { q: T("هل تحتاج Google تحققًا إضافيًا؟", "Does Google ask for extra verification?"), yes: T("يتوقف وينتظر العميل", "Pauses and waits for the client"), no: T("يكمل تلقائيًا", "Continues automatically") },
    ],
    out: [T("صفحات + أصول", "Pages + assets"), T("ردود API", "API responses")] },

  { id: "craft", step: "craft", lane: "capture", agent: "craftengine",
    desc: T("محرك Craft Anything يعيد بناء مشروع نظيف. يعمل فقط للمواقع العامة لأنه لا يشارك جلسة الدخول.", "The Craft Anything engine rebuilds a clean project. It only runs on public sites because it cannot share the sign-in session."),
    tools: [T("Craft Anything CLI", "Craft Anything CLI"), T("وكيل Claude Code", "Claude Code agent")],
    decisions: [{ q: T("هل الموقع عام؟", "Is the site public?"), yes: T("يعمل ويبني مشروعًا نظيفًا", "Runs and builds a clean project"), no: T("يُتخطّى", "Skipped") }],
    out: [T("مشروع نظيف", "Clean project")] },

  { id: "static", step: "static", lane: "analysis", agent: "static",
    desc: T("يحلّل الأصول المحفوظة: يقرأ source maps ويستعيد الشيفرة ويصيّر المصغّر مقروءًا.", "Analyses saved assets: reads source maps, recovers code and makes minified code readable."),
    tools: [T("استعادة من source map", "Source-map recovery"), T("تنسيق الشيفرة المصغّرة", "Beautifier")], out: [T("recovered-source/", "recovered-source/")] },

  { id: "tracer", step: "tracer", lane: "analysis", agent: "tracer",
    desc: T("يتتبع الميزات: روابط الـAPI المحتملة والواجهات الخارجية ومسارات التطبيق.", "Traces features: likely API links, external services and app routes."),
    tools: [T("بحث أنماط API", "API pattern search"), T("رصد الواجهات الخارجية", "External service detection")], out: [T("خريطة الميزات", "Feature map")] },

  { id: "specwriter", step: "specwriter", lane: "build", agent: "specwriter",
    desc: T("يكتب المواصفة: ما الذي يفعله الموقع، بأدلة من الملفات.", "Writes the spec: what the site does, with evidence from the files."),
    tools: [T("سجل الأدلة", "Evidence ledger"), T("تنسيق الشيفرة", "Code formatting")], out: [T("SPEC.md", "SPEC.md")] },

  { id: "builder", step: "builder", lane: "build", agent: "builder",
    desc: T("يبني النسخة: يشغّل تطبيق الموقع نفسه من الملفات المحفوظة مع إعادة ردود الـAPI، ويخفي البيانات الشخصية.", "Builds the copy: runs the site's own app from saved files, replaying API responses, and hides personal data."),
    tools: [T("إعادة تشغيل الـAPI", "API replay"), T("تشغيل حي مُختبَر", "Probed live run"), T("إخفاء البيانات الشخصية", "Personal-data scrub"), T("خلفية مرصودة", "Observed backend")],
    decisions: [{ q: T("هل نجح التشغيل الحي؟", "Did the live run work?"), yes: T("تُسلَّم النسخة الحية", "The live copy is delivered"), no: T("تبقى لقطة ثابتة", "A static snapshot stays") }],
    out: [T("mirror/ + serve.mjs", "mirror/ + serve.mjs"), T("backend/", "backend/")] },

  { id: "checker", step: "checker", lane: "quality", agent: "checker",
    desc: T("يقارن كل صفحة بنسختها المحلية ويحسب نسبة التطابق (مظهر + بنية + هل تُعرض).", "Compares each page with its local copy and computes the match (look + structure + renders)."),
    tools: [T("مقارنة بكسل", "Pixel compare"), T("مقارنة البنية", "Structure compare"), T("تقرير لكل صفحة", "Per-page report")], out: [T("نسبة التطابق", "Match percentage")] },

  { id: "verifier", step: "verifier", lane: "quality", agent: "verifier",
    desc: T("يتحقق من سلامة الملفات ببصمة SHA-256 ويشغّل النسخة فعليًا.", "Verifies file integrity with SHA-256 and actually runs the copy."),
    tools: [T("بصمة SHA-256", "SHA-256 manifest"), T("تشغيل فعلي", "Real run")], out: [T("MANIFEST.sha256.json", "MANIFEST.sha256.json")] },

  { id: "documenter", step: "documenter", lane: "deliver", agent: "documenter",
    desc: T("يكتب التقرير ويحزم كل شيء في ZIP ويقترح الخطوات التالية.", "Writes the report, zips everything and suggests next steps."),
    tools: [T("REPORT.md", "REPORT.md"), T("حزمة ZIP", "ZIP bundle"), T("اقتراحات للموافقة", "Suggestions for approval")], out: [T("ZIP + تقرير", "ZIP + report")] },

  { id: "outputs", lane: "deliver", kind: "output", icon: "layers", title: T("المخرجات", "Outputs"),
    desc: T("النسخة المحلية الجاهزة للتشغيل، والمواصفة، وعقد الباك إند المرصود، وتقرير التطابق، والـZIP. تظهر كلها في صفحة المخرجات.", "The ready-to-run local copy, the spec, the observed backend contract, the match report and the ZIP. All of it appears on the Outputs page."),
    tools: [], out: [] },
];

export const LANES = {
  in: T("المدخل", "Input"), prep: T("التهيئة والامتثال", "Setup & compliance"), capture: T("الالتقاط", "Capture"),
  analysis: T("التحليل", "Analysis"), build: T("البناء", "Build"), quality: T("الفحص", "Quality"), deliver: T("التسليم", "Delivery"),
};

export const stateOf = (stage, steps) => {
  if (stage.kind === "input") return steps.length ? "done" : "idle";
  if (stage.kind === "output") { const last = steps.find((s) => s.id === "documenter"); return last?.status === "done" ? "done" : "idle"; }
  const st = steps.find((s) => s.id === stage.step);
  return !st ? "idle" : st.status === "waiting" ? "idle" : st.status;
};

export const STATE_LABEL = { idle: T("بانتظار الدور", "Waiting"), running: T("قيد التنفيذ", "Running"), done: T("اكتمل", "Done"), failed: T("فشل", "Failed"), skipped: T("تخطّاه", "Skipped") };

export default function Flow() {
  const [list, setList] = useState([]);
  const [pick, setPick] = useState("");
  const [open, setOpen] = useState("capture");
  const [logs, setLogs] = useState([]);

  const load = useCallback(() => { api("/projects").then((l) => setList(Array.isArray(l) ? l : [])).catch(() => {}); }, []);
  useEffect(() => { load(); const id = setInterval(load, 2000); return () => clearInterval(id); }, [load]);

  const job = useMemo(() => {
    if (!list.length) return null;
    if (pick) return list.find((p) => p.id === pick) || null;
    return list.find((p) => p.status === "running") || list[0];
  }, [list, pick]);
  const steps = job?.steps || [];
  useEffect(() => {
    if (!job?.id) return undefined; let live = true;
    const get = () => api("/run/" + job.id).then((j) => live && setLogs(j.logs || [])).catch(() => {});
    get(); const id = setInterval(get, 2000); return () => { live = false; clearInterval(id); };
  }, [job?.id]);
  const real = STAGES.filter((s) => s.step);
  const doneN = real.filter((s) => ["done", "skipped"].includes(stateOf(s, steps))).length;
  const pct = Math.round((100 * doneN) / real.length);
  const running = steps.find((s) => s.status === "running");
  const f = job?.metrics?.fidelity;

  let lastLane = null;
  return (
    <div className="page wide flow">
      <div className="pagehead">
        <div><h1>{L(T("مسار عملية اتخاذ القرار", "Decision path"))}</h1>
          <p className="sub">{L(T("من إدخال الرابط إلى المخرجات: كل خطوة لها وكيل ومهارات وأدوات وقرارات يتخذها. يتحدث المسار مباشرة أثناء التشغيل.", "From the link to the outputs: every step has an agent, skills, tools and decisions. The path updates live while a run is going."))}</p></div>
        <div className="flow-pick">
          <label className="muted small">{L(T("المشروع المتابَع", "Following"))}</label>
          <select value={pick || job?.id || ""} onChange={(e) => setPick(e.target.value)}>
            {list.slice(0, 20).map((p) => <option key={p.id} value={p.id}>{(p.status === "running" ? "● " : "") + (p.name || p.target || p.id).toString().slice(0, 44)} · {p.id}</option>)}
          </select>
        </div>
      </div>

      {!job && <div className="card muted">{L(T("لا توجد تشغيلات بعد. ابدأ من صفحة التشغيل وسيظهر المسار هنا.", "No runs yet. Start from the Run page and the path will show here."))} <a href="#/">{L(T("ابدأ", "Start"))}</a></div>}

      {job && (
        <div className="card fl-sum">
          <div className="row between wrap gap">
            <div><b dir="auto">{job.target}</b><div className="muted small">{job.id} · {job.mode} · {L(STATE_LABEL[job.status === "running" ? "running" : job.status === "done" ? "done" : job.status === "failed" ? "failed" : "idle"])}</div></div>
            <div className="fl-pct"><b>{pct}%</b><span className="muted small">{doneN}/{real.length}</span></div>
          </div>
          <div className="fl-bar"><span style={{ width: pct + "%" }} className={job.status === "failed" ? "bad" : ""} /></div>
          {running && <div className="muted small" style={{ marginTop: 6 }}>▶ {running.name}{running.note ? ` — ${running.note.slice(0, 120)}` : ""}</div>}
        </div>
      )}

      {job && <LiveNet steps={steps} logs={logs} job={job} />}

      <h2 className="section-h" style={{ margin: "8px 0 0" }}>{L(T("مسار القرار خطوة بخطوة", "Decision path, step by step"))}</h2>
      <ol className="fl-path">
        {STAGES.map((s, i) => {
          const ag = s.agent ? byId(AGENTS, s.agent) : null; const st = stateOf(s, steps); const live = steps.find((x) => x.id === s.step);
          const color = ag ? TEAMS[ag.team].color : s.kind === "output" ? "#12b886" : "#7048e8";
          const head = s.lane !== lastLane ? (lastLane = s.lane, <li key={"h" + s.lane} className="fl-lane"><span>{L(LANES[s.lane])}</span></li>) : null;
          const isOpen = open === s.id;
          return (
            <React.Fragment key={s.id}>
              {head}
              <li className={`fl-node ${st} ${isOpen ? "open" : ""}`} style={{ "--tc": color }}>
                <span className="fl-dot">{st === "done" ? <Icon name="check" size={14} /> : st === "failed" ? <Icon name="x" size={14} /> : <b>{i + 1}</b>}</span>
                <div className="fl-card">
                  <button type="button" className="fl-head" onClick={() => setOpen(isOpen ? "" : s.id)} aria-expanded={isOpen}>
                    {ag ? <Avatar icon={ag.icon} color={color} size={38} /> : <Avatar icon={s.icon} color={color} size={38} />}
                    <span className="fl-t"><b>{s.title ? L(s.title) : L(ag.name)}</b><span className="muted small">{ag ? L(ag.role).slice(0, 90) : L(s.desc).slice(0, 90)}</span></span>
                    <span className={`fl-state ${st}`}>{L(STATE_LABEL[st])}{live?.ms ? ` · ${(live.ms / 1000).toFixed(1)}s` : ""}</span>
                  </button>
                  {live?.note && <div className="fl-note" dir="auto">{live.note.slice(0, 200)}</div>}
                  {isOpen && (
                    <div className="fl-body">
                      <p>{L(s.desc)}</p>
                      {s.tools?.length > 0 && <div className="fl-row"><span className="fl-k">{L(T("المهارات والأدوات", "Skills & tools"))}</span><span className="fl-chips">{s.tools.map((x, k) => <span key={k} className="chip-s">{L(x)}</span>)}</span></div>}
                      {s.decisions?.map((d, k) => (
                        <div key={k} className="fl-dec"><b>{L(d.q)}</b>
                          <span className="fl-yes">{L(T("نعم", "Yes"))} → {L(d.yes)}</span>
                          {d.no && <span className="fl-no">{L(T("لا", "No"))} → {L(d.no)}</span>}
                        </div>
                      ))}
                      {s.out?.length > 0 && <div className="fl-row"><span className="fl-k">{L(T("يسلّم للتالي", "Hands over"))}</span><span className="fl-chips">{s.out.map((x, k) => <span key={k} className="chip-s out">{L(x)}</span>)}</span></div>}
                      {s.kind === "output" && (
                        <div className="fl-outs">
                          {f && <div className="fl-tile"><b>{f.overall}%</b><span>{L(T("تطابق تقريبي", "Approx. match"))}</span></div>}
                          {f && <div className="fl-tile"><b>{f.pages}</b><span>{L(T("صفحة مقيسة", "Pages measured"))}</span></div>}
                          {job?.metrics?.apiRecorded != null && <div className="fl-tile"><b>{job.metrics.apiRecorded}</b><span>{L(T("ردّ API مسجَّل", "API responses"))}</span></div>}
                          {job?.metrics?.assets != null && <div className="fl-tile"><b>{job.metrics.assets}</b><span>{L(T("أصل محفوظ", "Assets saved"))}</span></div>}
                          <a className="btn sm" href="#/outputs"><Icon name="layers" size={14} /> {t("nav.outputs")}</a>
                        </div>
                      )}
                      {ag && <a className="muted small" href="#/guide/team">{L(T("عن هذا الوكيل في دليل الفريق", "About this agent in the Team guide"))} →</a>}
                    </div>
                  )}
                </div>
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </div>
  );
}
