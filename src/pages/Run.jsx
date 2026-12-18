import React, { useEffect, useState } from "react";
import { t } from "../i18n.js";
import { Icon, Loader } from "../components/ui.jsx";
import SignIn from "../components/SignIn.jsx";

export default function Run() {
  const [target, setTarget] = useState("");
  const [err, setErr] = useState("");
  const [job, setJob] = useState(null);
  const [mode, setMode] = useState("deep");
  const [projKind, setProjKind] = useState("demo");
  const [useSession, setUseSession] = useState(undefined);

  useEffect(() => {
    if (!job || job.status !== "running") return undefined;
    const id = setInterval(() => {
      fetch(`/api/run/${job.id}`).then((r) => r.json()).then(setJob).catch(() => {});
    }, 800);
    return () => clearInterval(id);
  }, [job?.id, job?.status]);

  async function start(e) {
    e.preventDefault();
    setErr("");
    try {
      const r = await fetch("/api/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "url", target: target.trim(), authorized: true, mode, projKind, useSession: !!useSession }) });
      const j = await r.json();
      if (!r.ok) return setErr(t(`run.err.${j.error}`) || j.error);
      setJob({ id: j.id, status: "running", steps: [], logs: [] });
    } catch {
      setErr(t("run.noApi"));
    }
  }

  const running = job?.status === "running";
  const real = (job?.steps || []).filter((x) => x.status !== "skipped");
  const pct = real.length ? Math.round((100 * real.filter((x) => x.status === "done").length) / real.length) : 0;
  const cur = (job?.steps || []).find((x) => x.status === "running");
  const retryHeaded = () => fetch("/api/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "url", target: target.trim(), authorized: true, mode, projKind, headed: true }) }).then((r) => r.json()).then((j) => j.id && setJob({ id: j.id, status: "running", steps: [], logs: [] }));
  const mark = { waiting: "○", running: "…", done: "✔", failed: "✖", skipped: "–" };
  useEffect(() => {
    if (job?.status === "done") { const id = setTimeout(() => { window.location.hash = `#/outputs?p=${job.id}`; }, 1500); return () => clearTimeout(id); }
    return undefined;
  }, [job?.status]);

  return (
    <div className="page">
      <div className="pagehead"><div><h1>{t("run.title")}</h1><p className="sub">{t("run.sub")}</p></div></div>

      <form className="card form" onSubmit={start}>
        <input dir="ltr" type="url" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" disabled={running} required />
        <div className="row gap wrap">
          <label className="opt">{t("run.mode")}
            <select value={mode} onChange={(e) => setMode(e.target.value)} disabled={running}><option value="deep">{t("run.deep")}</option><option value="clean">{t("run.clean")}</option></select>
          </label>
          <label className="opt">{t("run.projKind")}
            <select value={projKind} onChange={(e) => setProjKind(e.target.value)} disabled={running}><option value="demo">{t("run.demo")}</option><option value="real">{t("run.real")}</option></select>
          </label>
        </div>
        {/^https?:\/\//i.test(target.trim()) && !/github\.com/i.test(target) && (
          <details className="login-box" open={!!useSession}><summary>{t("login.section")}</summary><SignIn url={target.trim()} useSession={useSession} setUseSession={setUseSession} /></details>
        )}
        {err && <div className="alert red">{err}</div>}
        <button type="submit" className="btn" disabled={!target.trim() || running}><Icon name="play" size={16} /> {t("run.go")}</button>
        <p className="muted">{t("run.legal")}</p>
      </form>

      {job && (
        <section className="card" style={{ marginTop: 14 }}>
          {running && <Loader title={cur ? t(`ag.${cur.id}`) : t("ld.agents")} sub={t("ld.agents")} percent={pct} />}
          <div className="stack">
            {(job.steps || []).map((s) => (
              <div key={s.id} className="row gap" style={{ alignItems: "baseline", opacity: s.status === "waiting" ? 0.45 : 1 }}>
                <b style={{ width: 22 }}>{mark[s.status]}</b>
                <b>{t(`ag.${s.id}`)}</b>
                <span className="muted" dir="auto">{s.status === "skipped" ? `${t("run.skipped")}: ${s.note}` : s.note}</span>
              </div>
            ))}
          </div>
          {job.status === "failed" && <div className="alert red" dir="auto">{job.error || t("run.s.failed")}{job.blocked && !job.blocked.headed && <div style={{ marginTop: 8 }}><button type="button" className="btn sm" onClick={retryHeaded}>{t("blk.retry")}</button> <span className="small">{t("blk.hint")}</span></div>}</div>}
          {job.status === "done" && job.zip && (
            <div className="alert teal">
              <a className="btn" href={`#/outputs?p=${job.id}`}><Icon name="play" size={16} /> {t("run.open")}</a>{" "}
              <a className="btn gray" href={`/api/download/${job.id}`}><Icon name="download" size={16} /> {t("run.dl")}</a>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
