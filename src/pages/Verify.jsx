import React from "react";
import { L, t } from "../i18n.js";
import { ALL_CHECKS, CHECKS, PHASES } from "../data.js";
import { DEFAULT_PROGRESS, PROGRESS_KEY, VERIFY_KEY, doneCount, useStored } from "../state.js";
import { Icon } from "../components/ui.jsx";

const W = (it) => (it.must ? 3 : 1);

export default function Verify() {
  const [prog] = useStored(PROGRESS_KEY, DEFAULT_PROGRESS);
  const [marks, setMarks] = useStored(VERIFY_KEY, {});
  const total = ALL_CHECKS.reduce((n, it) => n + W(it), 0);
  const got = ALL_CHECKS.reduce((n, it) => n + (marks[it.id] ? W(it) : 0), 0);
  const pct = Math.round((got / total) * 100);
  const missing = ALL_CHECKS.filter((it) => it.must && !marks[it.id]);
  const verdict = missing.length === 0 && pct >= 90 ? "ok" : pct >= 60 ? "partial" : "no";
  const color = { ok: "#12b886", partial: "#f08c00", no: "#fa5252" }[verdict];
  const phases = doneCount(prog);
  const toggle = (id) => setMarks((m) => ({ ...m, [id]: !m[id] }));

  return (
    <div className="page">
      <div className="pagehead">
        <div>
          <h1>{t("vf.title")}</h1>
          <p className="sub">{t("vf.sub")}</p>
        </div>
        <button type="button" className="btn sm gray" onClick={() => window.confirm(t("pl.resetAsk")) && setMarks({})}>{t("pl.reset")}</button>
      </div>

      <section className={`card verdict-card ${verdict}`} style={{ "--c": color }}>
        <div className="gauge" style={{ "--p": pct }}><b>{pct}%</b></div>
        <div className="verdict-body">
          <span className="badge2" style={{ background: `${color}22`, color }}>{t(`vf.v.${verdict}`)}</span>
          <h2>{t(`vf.v.${verdict}.t`)}</h2>
          <p className="muted">{t(`vf.v.${verdict}.d`)}</p>
          {missing.length > 0 && (
            <div className="alert yellow">
              <b>{t("vf.missing", { n: missing.length })}</b>
              <ul>
                {missing.map((m) => (
                  <li key={m.id}>{L(m.text)}</li>
                ))}
              </ul>
            </div>
          )}
          {phases < PHASES.length && (
            <div className="alert violet">
              {t("vf.phasesWarn", { n: phases, total: PHASES.length })} <a href="#/pipeline">{t("vf.openPipeline")}</a>
            </div>
          )}
        </div>
      </section>

      <div className="vgrid">
        {CHECKS.map((g) => {
          const doneN = g.items.filter((it) => marks[it.id]).length;
          return (
            <section key={g.id} className="card">
              <h2><Icon name={g.icon} size={18} /> {L(g.name)}<small>{doneN}/{g.items.length}</small></h2>
              <ul className="checklist">
                {g.items.map((it) => (
                  <li key={it.id}>
                    <label className={`check ${marks[it.id] ? "on" : ""}`}>
                      <input type="checkbox" checked={!!marks[it.id]} onChange={() => toggle(it.id)} />
                      <span>{L(it.text)} {it.must && <em className="must">{t("vf.must")}</em>}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="note">{t("vf.rule")}</p>
    </div>
  );
}
