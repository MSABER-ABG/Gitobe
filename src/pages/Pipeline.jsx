import React, { useState } from "react";
import { L, getLang, t } from "../i18n.js";
import { AGENTS, PHASES, TARGETS, TEAMS, byId } from "../data.js";
import { DEFAULT_PROGRESS, PROGRESS_KEY, doneCount, phaseDone, unlocked, useStored } from "../state.js";
import { Avatar, CopyBtn, Icon, Rich } from "../components/ui.jsx";

// The prompt a user pastes into their coding agent (which has REA registered) to run one phase.
export function buildPrompt(ph, target, name) {
  const lang = getLang();
  const owner = byId(AGENTS, ph.owner);
  const steps = ph.steps.map((s, i) => `${i + 1}. ${L(s)}`).join("\n");
  const exit = ph.exit.map((e) => `- ${L(e)}`).join("\n");
  const out = ph.deliverables.map((d) => L(d)).join(lang === "ar" ? "، " : ", ");
  const targetName = name?.trim() || (lang === "ar" ? "(اسم الهدف)" : "(target name)");
  if (lang === "ar") {
    return `أنت «${L(owner.name)}» ضمن فريق Gitobe للهندسة العكسية.
الهدف: ${targetName} — النوع: ${L(target.name)}
المرحلة ${ph.id}: ${L(ph.name)}
الغاية: ${L(ph.goal)}

نفّذ بالترتيب:
${steps}

استخدم REA لفحص الهدف. لا تذكر أي استنتاج بلا دليل (ملف أو عنوان أو طلب شبكة) مع درجة ثقة، واكتب «غير محدد» عند الشك.
المخرجات المطلوبة: ${out}

لا تعتبر المرحلة منتهية قبل استيفاء بوابة الخروج:
${exit}`;
  }
  return `You are the ${L(owner.name)} in the Gitobe reverse-engineering team.
Target: ${targetName} — type: ${L(target.name)}
Phase ${ph.id}: ${L(ph.name)}
Goal: ${L(ph.goal)}

Do the following, in order:
${steps}

Use REA to inspect the target. State no conclusion without evidence (file, address or network request) and a confidence level; write "undetermined" when unsure.
Required deliverables: ${out}

Do not call the phase finished until the exit gate is met:
${exit}`;
}

export default function Pipeline() {
  const [prog, setProg] = useStored(PROGRESS_KEY, DEFAULT_PROGRESS);
  const firstOpen = PHASES.findIndex((p) => !phaseDone(prog, p));
  const [sel, setSel] = useState(firstOpen === -1 ? PHASES.length - 1 : firstOpen);
  const ph = PHASES[sel];
  const open = unlocked(prog, sel);
  const target = byId(TARGETS, prog.target) || TARGETS[0];
  const checks = prog.checks?.[ph.id] || [];
  const done = doneCount(prog);
  const owner = byId(AGENTS, ph.owner);
  const prev = sel > 0 ? PHASES[sel - 1] : null;

  const toggle = (i) =>
    setProg((p) => {
      const arr = [...(p.checks?.[ph.id] || [])];
      arr[i] = !arr[i];
      return { ...p, checks: { ...p.checks, [ph.id]: arr } };
    });
  const reset = () => window.confirm(t("pl.resetAsk")) && setProg({ ...DEFAULT_PROGRESS, target: prog.target, name: prog.name });

  return (
    <div className="page">
      <div className="pagehead">
        <div>
          <h1>{t("pl.title")}</h1>
          <p className="sub">{t("pl.sub")}</p>
        </div>
        <button type="button" className="btn sm gray" onClick={reset}>{t("pl.reset")}</button>
      </div>

      <section className="card two-cols">
        <label>
          <span className="label">{t("pl.targetName")}</span>
          <input value={prog.name || ""} onChange={(e) => setProg((p) => ({ ...p, name: e.target.value }))} placeholder={t("pl.targetPh")} />
        </label>
        <label>
          <span className="label">{t("pl.targetType")}</span>
          <select value={prog.target} onChange={(e) => setProg((p) => ({ ...p, target: e.target.value }))}>
            {TARGETS.map((x) => (
              <option key={x.id} value={x.id}>{L(x.name)}</option>
            ))}
          </select>
        </label>
        <div className="full">
          <div className="row between small"><b>{t("pl.progress")}</b><span className="muted">{t("hdr.progress", { n: done, total: PHASES.length })}</span></div>
          <div className="progress"><div style={{ width: `${(done / PHASES.length) * 100}%` }} /></div>
        </div>
      </section>

      <section className="card pline-card">
        <div className="pline">
          {PHASES.map((p, i) => {
            const isDone = phaseDone(prog, p);
            const isOpen = unlocked(prog, i);
            const cls = isDone ? "done" : i === firstOpen ? "running" : "pending";
            return (
              <button key={p.id} type="button" className={`pl ${cls} ${i === sel ? "sel" : ""} ${isOpen ? "" : "locked"}`} onClick={() => setSel(i)}>
                <span className="c">{isDone ? <Icon name="check" size={16} /> : isOpen ? p.id : <Icon name="lock" size={13} />}</span>
                <span className="t">{L(p.name)}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="phase-grid">
        <section className="card">
          <div className="row between wrap">
            <h2><Icon name={ph.icon} size={20} /> {ph.id}. {L(ph.name)}</h2>
            <span className={`badge2 ${ph.gate === "hard" ? "red" : "blue"}`}>{ph.gate === "hard" ? t("pl.gateHard") : t("pl.gateStd")}</span>
          </div>
          <p className="goal">{L(ph.goal)}</p>

          <h4>{t("pl.steps")}</h4>
          <ol className="steps">
            {ph.steps.map((s, i) => (
              <li key={i}>{L(s)}</li>
            ))}
          </ol>

          <div className="rea-note">
            <b><Icon name="terminal" size={15} /> {t("pl.rea")}</b>
            <p><Rich text={L(ph.rea)} /></p>
          </div>

          <h4>{t("pl.deliv")}</h4>
          <div className="chipsrow">
            {ph.deliverables.map((d, i) => (
              <span key={i} className="chip-s" style={{ "--tc": TEAMS[owner.team].color }}>{L(d)}</span>
            ))}
          </div>
        </section>

        <aside className="side-col">
          <section className="card">
            <h2><Icon name="check" size={18} /> {t("pl.exit")}</h2>
            {!open && <div className="alert yellow"><Icon name="lock" size={14} /> {t("pl.locked", { phase: prev ? L(prev.name) : "" })}</div>}
            <ul className="checklist">
              {ph.exit.map((e, i) => (
                <li key={i}>
                  <label className={`check ${checks[i] ? "on" : ""}`}>
                    <input type="checkbox" checked={!!checks[i]} disabled={!open} onChange={() => toggle(i)} />
                    <span>{L(e)}</span>
                  </label>
                </li>
              ))}
            </ul>
            {phaseDone(prog, ph) && (
              <div className="alert teal">
                <Icon name="check" size={14} /> {t("pl.gatePassed")}
                {sel < PHASES.length - 1 ? (
                  <button type="button" className="link" onClick={() => setSel(sel + 1)}> {t("pl.next")} <Icon name="arrow" size={14} /></button>
                ) : (
                  <a href="#/verify"> {t("pl.toVerify")} <Icon name="arrow" size={14} /></a>
                )}
              </div>
            )}
            {sel > 0 && <p className="note">{t("pl.loop", { phase: L(prev.name) })}</p>}
          </section>

          <section className="card">
            <h2>{t("pl.owner")}</h2>
            <div className="row gap">
              <Avatar icon={owner.icon} color={TEAMS[owner.team].color} />
              <div><b>{L(owner.name)}</b><div className="small muted">{L(TEAMS[owner.team].name)}</div></div>
            </div>
            <h4>{t("pl.support")}</h4>
            <div className="chipsrow">
              {ph.support.map((id) => {
                const a = byId(AGENTS, id);
                return <span key={id} className="chip-s" style={{ "--tc": TEAMS[a.team].color }}>{L(a.name)}</span>;
              })}
            </div>
          </section>

          <section className="card use-box">
            <h2>{t("pl.prompt")}</h2>
            <p className="note">{t("pl.promptNote")}</p>
            <pre className="prompt-pre">{buildPrompt(ph, target, prog.name)}</pre>
            <CopyBtn text={buildPrompt(ph, target, prog.name)} label={t("pl.copyPrompt")} className="btn" />
          </section>
        </aside>
      </div>
    </div>
  );
}
