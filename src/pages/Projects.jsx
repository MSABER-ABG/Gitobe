import React, { useEffect, useMemo, useState } from "react";
import { L } from "../i18n.js";
import { Icon } from "../components/ui.jsx";

const T = (ar, en) => ({ ar, en });
// folders published in the repo under "real project/"
const IN_REPO = { "aitutor-admin.abg-mynd.com": "aitutor-admin", "aitutor-parent.abg-mynd.com": "aitutor-parent", "app.answerthis.io": "answerthis" };
const fmtMs = (ms) => (ms < 1000 ? ms + "ms" : ms < 60000 ? (ms / 1000).toFixed(1) + "s" : Math.floor(ms / 60000) + "m " + Math.round((ms % 60000) / 1000) + "s");
const fmtDate = (t) => new Date(t).toLocaleString(document.documentElement.lang === "en" ? "en-GB" : "ar-EG", { dateStyle: "medium", timeStyle: "short" });
// "full" = the signed-in fidelity report (look + structure + render over many pages). "basic" = the older single-page pixel check
// against the logged-out page: shown dashed and never counted in the average, because it can read 100% for a login screen.
const fidelity = (p) => p.metrics?.fidelity?.overall ?? null;
const basic = (p) => (p.checks?.length ? Math.round(p.checks.reduce((a, c) => a + c.score, 0) / p.checks.length) : null);
const score = (p) => fidelity(p) ?? basic(p);
const tone = (n) => (n == null ? "#8a94a6" : n >= 85 ? "#0f7b6c" : n >= 65 ? "#b86e00" : "#c4314b");

function Ring({ value, dashed }) {
  const v = value ?? 0, r = 26, c = 2 * Math.PI * r;
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-label={value == null ? "n/a" : value + "%"}>
      <circle cx="32" cy="32" r={r} fill="none" stroke="#e1ecf7" strokeWidth="6" />
      {value != null && <circle cx="32" cy="32" r={r} fill="none" stroke={tone(value)} strokeWidth="6" strokeLinecap="round" strokeDasharray={dashed ? `3 4` : `${(c * v) / 100} ${c}`} transform="rotate(-90 32 32)" />}
      <text x="32" y="37" textAnchor="middle" fontSize="15" fontWeight="700" fill={tone(value)}>{value == null ? "—" : value + "%"}</text>
    </svg>
  );
}

// start the project's local server, then open it in a new browser tab (the tab is opened on the click so popup blockers allow it)
function openInTab(id, setBusy, setErr) {
  const w = window.open("about:blank", "_blank"); setBusy(id); setErr(null);
  fetch(`/api/projects/${id}/preview`, { method: "POST" }).then((r) => r.json()).then((r) => {
    if (r.port) { const u = `http://127.0.0.1:${r.port}/`; if (w) w.location.href = u; else window.location.href = u; } else { w?.close(); setErr(id); }
  }).catch(() => { w?.close(); setErr(id); }).finally(() => setBusy(null));
}

export default function Projects() {
  const [busy, setBusy] = useState(null); const [err, setErr] = useState(null); const [del, setDel] = useState(null); const [delBusy, setDelBusy] = useState(false);
  const doDelete = async () => { const id = del; setDelBusy(true); await fetch(`/api/projects/${id}/delete`, { method: "POST" }).catch(() => {}); setDelBusy(false); setDel(null); if (open === id) setOpen(null); fetch("/api/projects").then((r) => r.json()).then(setList).catch(() => {}); };
  const [list, setList] = useState(null); const [view, setView] = useState("real"); const [open, setOpen] = useState(null);
  useEffect(() => { let live = true; const get = () => fetch("/api/projects").then((r) => r.json()).then((d) => live && setList(d)).catch(() => {}); get(); const id = setInterval(get, 5000); return () => { live = false; clearInterval(id); }; }, []);
  const shown = useMemo(() => (list || []).filter((p) => (view === "all" ? true : view === "done" ? p.status === "done" : p.status === "done" && p.projKind === "real")).sort((a, b) => b.createdAt - a.createdAt), [list, view]);
  const latest = useMemo(() => { const m = {}; for (const p of shown) if (!m[p.name]) m[p.name] = p.id; return m; }, [shown]);
  const real = (list || []).filter((p) => p.status === "done" && p.projKind === "real");
  const sc = real.map(fidelity).filter((x) => x != null);
  const sum = (f) => real.reduce((a, p) => a + (f(p) || 0), 0);

  return (
    <div className="stack pj">
      <header className="page-head">
        <h1>{L(T("المشاريع المستخرجة", "Extracted projects"))}</h1>
        <p className="muted">{L(T("كل مشروع اكتمل استخراجه، مع أرقامه ومراحله وحدوده. المشاريع الحقيقية هي المستخرجة من مواقع حقيقية (بجلسة دخول أحيانًا).", "Every project whose extraction finished, with its numbers, steps and limits. Real projects are those extracted from live sites (sometimes with a signed-in session)."))}</p>
        <div className="sk-stats">
          <span><b>{real.length}</b> {L(T("مشروع حقيقي ناجح", "successful real projects"))}</span>
          <span><b>{sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) + "%" : "—"}</b> {L(T(`متوسط التطابق (${sc.length} مشاريع مقيسة)`, `average match (${sc.length} measured)`))}</span>
          <span><b>{sum((p) => p.metrics?.fidelity?.pages)}</b> {L(T("صفحة مقيسة", "pages measured"))}</span>
          <span><b>{sum((p) => p.metrics?.apiRecorded)}</b> {L(T("رد API مسجّل", "API responses recorded"))}</span>
          <span><b>{sum((p) => p.metrics?.assets)}</b> {L(T("أصل محفوظ", "assets saved"))}</span>
        </div>
      </header>

      <div className="tabbar pj-tabs" role="tablist">
        {[["real", T("حقيقية ناجحة", "Real · successful")], ["done", T("كل الناجحة", "All successful")], ["all", T("الكل (بما فيها الفاشلة)", "All (incl. failed)")]].map(([k, n]) => (
          <a key={k} role="tab" aria-selected={view === k} className={view === k ? "on" : ""} href="#/projects" onClick={(e) => { e.preventDefault(); setView(k); }}>{L(n)}</a>))}
      </div>

      {del && (() => { const p = (list || []).find((x) => x.id === del); return (
        <div className="pj-modal" role="dialog" aria-modal="true" onClick={() => !delBusy && setDel(null)}>
          <div className="pj-modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{L(T("مسح هذا المشروع؟", "Delete this project?"))}</h3>
            <p className="small"><b dir="ltr">{p?.name}</b> <span className="muted">#{del}</span></p>
            <p className="small muted">{L(T("يُحذف مجلد المشروع بكل ملفاته (النسخة والتقارير وملف ZIP) من القرص. لا يمكن التراجع. لا يتأثر ما رُفع على GitHub، ولا جلسات الدخول المحفوظة.", "The project folder and all its files (copy, reports, ZIP) are removed from disk. This cannot be undone. Nothing on GitHub and no saved sign-in sessions are touched."))}</p>
            <div className="row gap" style={{ justifyContent: "flex-end" }}>
              <button type="button" className="btn sm gray" disabled={delBusy} onClick={() => setDel(null)}>{L(T("إلغاء", "Cancel"))}</button>
              <button type="button" className="btn sm danger" disabled={delBusy} onClick={doDelete}><Icon name="trash" size={14} /> {delBusy ? "…" : L(T("مسح نهائيًا", "Delete for good"))}</button>
            </div>
          </div>
        </div>); })()}
      {list === null && <p className="muted">…</p>}
      {list && shown.length === 0 && <p className="muted">{L(T("لا مشاريع في هذا العرض.", "No projects in this view."))}</p>}

      <div className="pj-list">
        {shown.map((p) => { const m = p.metrics || {}, f = m.fidelity, s = score(p); const isOpen = open === p.id; const total = (p.steps || []).reduce((a, x) => a + (x.ms || 0), 0); const repo = IN_REPO[p.name]; return (
          <article key={p.id} className={`card pj-card ${p.status}`}>
            <div className="pj-main">
              <div className="pj-ring"><Ring value={s} dashed={fidelity(p) == null && s != null} />
                <span className="pj-ringcap" title={fidelity(p) != null ? "" : s != null ? L(T("مقارنة بصرية بسيطة بصفحة واحدة (استخراج أقدم). لا تُحسب في المتوسط.", "A simple single-page pixel check (older extraction). Not counted in the average.")) : L(T("لم تُقس هذه النسخة: استخراج قديم أو سريع بلا تقرير دقة.", "This copy was not measured: an old or quick extraction without a fidelity report."))}>
                  {fidelity(p) != null ? L(T("دقة كاملة", "full report")) : s != null ? L(T("مقارنة بسيطة", "basic check")) : L(T("لم تُقس", "not measured"))}</span></div>
              <div className="pj-id">
                <div className="row gap wrap"><b className="pj-name" dir="ltr">{p.name}</b>
                  <span className={`pj-tag ${p.projKind}`}>{p.projKind === "real" ? L(T("حقيقي", "Real")) : L(T("تجريبي", "Demo"))}</span>
                  {p.status !== "done" && <span className="pj-tag bad">{p.status}</span>}
                  {latest[p.name] === p.id && <span className="pj-tag new">{L(T("الأحدث", "Latest"))}</span>}
                  {p.useSession && <span className="pj-tag">{L(T("بجلسة دخول", "Signed-in"))}</span>}
                  {repo && latest[p.name] === p.id && <span className="pj-tag repo">{L(T("في المستودع", "In the repo"))}: real project/{repo}</span>}</div>
                <div className="muted small" dir="ltr">{p.target}</div>
                {err === p.id && <div className="small" style={{ color: "#a4262c" }}>{L(T("تعذّر تشغيل المعاينة المحلية لهذا المشروع.", "Could not start the local preview for this project."))}</div>}
                <div className="muted small">{fmtDate(p.createdAt)} · {p.mode === "deep" ? L(T("وضع عميق", "deep mode")) : L(T("وضع سريع", "quick mode"))} · {L(T("المدة", "time"))} {total ? fmtMs(total) : "—"} · #{p.id}</div>
              </div>
              <div className="pj-actions">
                {p.hasPreview && <a className="btn sm pj-open" href="#/projects" onClick={(e) => { e.preventDefault(); openInTab(p.id, setBusy, setErr); }}><Icon name="link" size={14} /> {busy === p.id ? "…" : L(T("فتح المشروع في تبويب", "Open project in a tab"))}</a>}
                <a className="btn sm light" href={`#/outputs?p=${p.id}`}><Icon name="layers" size={14} /> {L(T("المخرجات", "Outputs"))}</a>
                {p.zip && <a className="btn sm" href={`/api/download/${p.id}`}><Icon name="download" size={14} /> ZIP</a>}
                <button type="button" className="btn sm gray" onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen}>{isOpen ? L(T("إخفاء", "Hide")) : L(T("تفاصيل", "Details"))}</button>
                {p.status !== "running" && <button type="button" className="btn sm danger" onClick={() => setDel(p.id)}><Icon name="trash" size={14} /> {L(T("مسح", "Delete"))}</button>}
              </div>
            </div>
            <div className="pj-metrics">
              {f && <><span><b>{f.visual}%</b>{L(T("المظهر", "look"))}</span><span><b>{f.structure}%</b>{L(T("البنية", "structure"))}</span><span><b>{f.rendered}%</b>{L(T("تُعرض", "render"))}</span><span><b>{f.pages}</b>{L(T("صفحة مقيسة", "pages measured"))}</span></>}
              {m.assets != null && <span><b>{m.assets}</b>{L(T("أصل", "assets"))}</span>}
              {m.apiRecorded != null && <span><b>{m.apiRecorded}</b>{L(T("API مسجّل", "API recorded"))}{m.apis ? ` / ${m.apis}` : ""}</span>}
              {m.recovered != null && <span><b>{m.recovered}</b>{L(T("مصدر مستعاد", "sources recovered"))}</span>}
              {m.internalLinks != null && <span><b>{m.internalLinks}</b>{L(T("صفحة داخلية", "inner pages"))}</span>}
              {f?.missingApi != null && <span className={f.missingApi ? "warn" : ""}><b>{f.missingApi}</b>{L(T("API ناقص", "API missing"))}</span>}
            </div>
            {isOpen && (
              <div className="pj-detail">
                <h3>{L(T("المراحل", "Steps"))}</h3>
                <table className="pj-steps"><tbody>
                  {(p.steps || []).map((x) => (<tr key={x.id}><td><span className={`sdot ${x.status === "waiting" ? "idle" : x.status}`} /></td><td><b>{x.name}</b></td><td className="muted small">{x.ms != null ? fmtMs(x.ms) : "—"}</td><td className="small" dir="auto">{x.note}</td></tr>))}
                </tbody></table>
                <h3>{L(T("ما تحويه النسخة", "What the copy contains"))}</h3>
                <ul className="small">
                  <li>{L(T("الواجهة كاملة يعمل تطبيقها الأصلي من الملفات المحفوظة، وكل ردود الـAPI المسجّلة تُعاد منها.", "The whole front end, running the site's own app from saved files, with every recorded API response replayed."))}</li>
                  <li>{L(T("عقد الباك إند المرصود: backend/API.md وopenapi.json وعيّنات الردود، وتحليل البروتوكولات backend/PROTOCOLS.md.", "The observed backend contract: backend/API.md, openapi.json, response samples, and the protocol analysis backend/PROTOCOLS.md."))}</li>
                  <li>{L(T("تقارير: REPORT.md وFEATURES.md وchecks/fidelity.json.", "Reports: REPORT.md, FEATURES.md, checks/fidelity.json."))}</li>
                  {p.useSession && <li>{L(T("استبدلت Gitobe كل البريد والأسماء ومعرّف الحساب بقيم وهمية. جدول الاستبدال محفوظ خارج النسخة ولا يُشارك.", "Gitobe replaced every e-mail, name and account id with fake values. The replacement table is kept outside the copy and is never shared."))}</li>}
                </ul>
                <h3>{L(T("ما لا تحويه", "What it does not contain"))}</h3>
                <ul className="small">
                  <li>{L(T("لا قاعدة بيانات ولا شيفرة خادم: الإنشاء والتعديل والحذف لا يُحفظ، وما لم يظهر أثناء الاستخراج غير موجود.", "No database or server code: create, edit and delete are not saved, and anything not shown during capture is absent."))}</li>
                  <li>{L(T("نسبة التطابق تقدير (المظهر بالبكسل + البنية + العرض) وليست ضمانًا.", "The match figure is an estimate (pixel look + structure + rendering), not a guarantee."))}</li>
                  {p.blocked && <li>{L(T("تنبيه: ", "Note: "))}{String(p.blocked)}</li>}
                </ul>
              </div>
            )}
          </article>); })}
      </div>
    </div>
  );
}
