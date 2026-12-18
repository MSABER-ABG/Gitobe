import React, { useState } from "react";
import { L, getLang, t } from "../i18n.js";
import { AGENTS, PHASES, SKILLS, TARGETS, TEAMS, byId } from "../data.js";
import { AGENTS_KEY, DEFAULT_PROGRESS, PROGRESS_KEY, useStored } from "../state.js";
import { Avatar, CopyBtn, Icon, SrcBadge } from "../components/ui.jsx";
import { AgentCard, AgentDrawer, normalizeCustom } from "../components/Agents.jsx";

const EMPTY = { name: "", mission: "", phase: 3, skills: [], outputs: "", done: "" };
const SOURCES = ["all", "rea", "provider", "skill", "ext"];

function toYaml(f) {
  const q = (s) => JSON.stringify(s || "");
  const outs = f.outputs.split("\n").map((s) => s.trim()).filter(Boolean);
  return [
    "agent:",
    `  name: ${q(f.name)}`,
    "  team: custom",
    `  mission: ${q(f.mission)}`,
    `  phase: ${f.phase}`,
    `  skills: [${f.skills.join(", ")}]`,
    "  outputs:",
    ...(outs.length ? outs.map((o) => `    - ${q(o)}`) : ["    - \"\""]),
    `  done_when: ${q(f.done)}`,
    "  reports_to: coordinator",
    "  created_by: architect",
  ].join("\n");
}

export default function Architect() {
  const [prog, setProg] = useStored(PROGRESS_KEY, DEFAULT_PROGRESS);
  const [custom, setCustom] = useStored(AGENTS_KEY, []);
  const [form, setForm] = useState(EMPTY);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const target = byId(TARGETS, prog.target) || TARGETS[0];
  const spec = target.specialist;
  const spawned = custom.some((c) => c.specialistOf === target.id);

  const recalled = SKILLS.filter((s) => s.covers.includes("*") || s.covers.includes(target.id));
  const core = recalled.filter((s) => s.source !== "ext");
  const added = recalled.filter((s) => s.source === "ext");
  const shown = SKILLS.filter((s) => filter === "all" || s.source === filter);

  const spawn = () => {
    if (spawned) return;
    // Built-in specialist templates keep both languages, so the agent reads well after a language switch.
    setCustom((c) => [...c, { id: `sp-${target.id}`, specialistOf: target.id, name: spec.name, mission: spec.mission, phase: spec.phase, skills: spec.skills, outputs: spec.outputs, done: spec.done }]);
  };
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleSkill = (id) => set("skills", form.skills.includes(id) ? form.skills.filter((x) => x !== id) : [...form.skills, id]);
  const valid = form.name.trim() && form.mission.trim();
  const create = (e) => {
    e.preventDefault();
    if (!valid) return;
    setCustom((c) => [...c, { id: `agent-${Date.now().toString(36)}`, name: form.name.trim(), mission: form.mission.trim(), phase: Number(form.phase), skills: form.skills, outputs: form.outputs.split("\n").map((s) => s.trim()).filter(Boolean), done: form.done.trim() }]);
    setForm(EMPTY);
  };
  const remove = (id) => setCustom((c) => c.filter((x) => x.id !== id));
  const yaml = toYaml(form);
  const steps = ["ar.how1", "ar.how2", "ar.how3", "ar.how4"];

  return (
    <div className="page">
      <div className="pagehead">
        <div>
          <h1>{t("ar.title")}</h1>
          <p className="sub">{t("ar.sub")}</p>
        </div>
      </div>

      <section className="card">
        <div className="row gap wrap how">
          {steps.map((s, i) => (
            <div key={s} className="how-step"><span className="n">{i + 1}</span>{t(s)}</div>
          ))}
        </div>
      </section>

      <h2 className="section-h">{t("ar.step1")}</h2>
      <div className="chips">
        {TARGETS.map((x) => (
          <button key={x.id} type="button" className={`chip ${x.id === target.id ? "on" : ""}`} onClick={() => setProg((p) => ({ ...p, target: x.id }))}>
            {L(x.name)}
          </button>
        ))}
      </div>

      <div className="decision">
        <section className="card">
          <h2><Icon name="download" size={18} /> {t("ar.recalled")}<small>{recalled.length}</small></h2>
          <div className="skillgrid">
            {core.map((s) => (
              <div key={s.id} className="skill">
                <b>{L(s.name)}</b>
                <p>{L(s.desc)}</p>
                <SrcBadge source={s.source} />
              </div>
            ))}
          </div>
          <h4>{t("ar.addOutside")}</h4>
          <div className="chipsrow">
            {added.map((s) => (
              <span key={s.id} className="chip-s cust" title={L(s.desc)}>{L(s.name)}</span>
            ))}
          </div>
        </section>

        <section className={`card gap-card ${spawned ? "ok" : ""}`}>
          <h2><Icon name="bulb" size={18} /> {t("ar.gap")}</h2>
          <p className="muted">{t("ar.gapd", { target: L(target.name) })}</p>
          <div className="spec-box">
            <div className="row gap">
              <Avatar icon="bot" color={TEAMS.custom.color} size={40} />
              <div><b>{L(spec.name)}</b><div className="small muted">{t("ar.f.phase")}: {spec.phase}. {L(PHASES[spec.phase].name)}</div></div>
            </div>
            <p>{L(spec.mission)}</p>
            <div className="chipsrow">
              {spec.skills.map((s) => (
                <span key={s} className="chip-s">{L(byId(SKILLS, s).name)}</span>
              ))}
            </div>
          </div>
          <button type="button" className={`btn ${spawned ? "teal" : ""}`} onClick={spawn} disabled={spawned}>
            <Icon name={spawned ? "check" : "plus"} size={16} /> {spawned ? t("ar.spawned") : t("ar.spawn")}
          </button>
        </section>
      </div>

      <h2 className="section-h">{t("ar.custom")}</h2>
      {custom.length === 0 ? (
        <div className="empty">{t("ar.none")}</div>
      ) : (
        <div className="agents2">
          {custom.map((c) => {
            const a = normalizeCustom(c);
            return (
              <div key={c.id} className="agent-wrap">
                <AgentCard agent={a} onOpen={setOpen} />
                <button type="button" className="btn sm red del" onClick={() => remove(c.id)} aria-label={t("ar.delete")}><Icon name="trash" size={14} /> {t("ar.delete")}</button>
              </div>
            );
          })}
        </div>
      )}

      <h2 className="section-h">{t("ar.builder")}</h2>
      <div className="builder">
        <form className="card form" onSubmit={create}>
          <label><span className="label">{t("ar.f.name")}</span>
            <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder={t("ar.f.namePh")} /></label>
          <label><span className="label">{t("ar.f.mission")}</span>
            <textarea rows={3} value={form.mission} onChange={(e) => set("mission", e.target.value)} placeholder={t("ar.f.missionPh")} /></label>
          <label><span className="label">{t("ar.f.phase")}</span>
            <select value={form.phase} onChange={(e) => set("phase", e.target.value)}>
              {PHASES.map((p) => (
                <option key={p.id} value={p.id}>{p.id}. {L(p.name)}</option>
              ))}
            </select></label>
          <div>
            <span className="label">{t("ar.f.skills")}</span>
            <div className="chips">
              {SKILLS.map((s) => (
                <button key={s.id} type="button" className={`chip ${form.skills.includes(s.id) ? "on" : ""}`} onClick={() => toggleSkill(s.id)}>{L(s.name)}</button>
              ))}
            </div>
          </div>
          <label><span className="label">{t("ar.f.outputs")}</span>
            <textarea rows={3} value={form.outputs} onChange={(e) => set("outputs", e.target.value)} placeholder={t("ar.f.outputsPh")} /></label>
          <label><span className="label">{t("ar.f.done")}</span>
            <input value={form.done} onChange={(e) => set("done", e.target.value)} placeholder={t("ar.f.donePh")} /></label>
          <button type="submit" className="btn lg" disabled={!valid}><Icon name="plus" size={18} /> {t("ar.create")}</button>
        </form>
        <section className="card">
          <div className="row between"><h2>{t("ar.preview")}</h2><CopyBtn text={yaml} /></div>
          <pre className="yaml ltr">{yaml}</pre>
          <p className="note">{t("ar.previewNote")}</p>
        </section>
      </div>

      <h2 className="section-h">{t("ar.registry")}</h2>
      <div className="chips" style={{ marginBottom: 12 }}>
        {SOURCES.map((s) => (
          <button key={s} type="button" className={`chip ${filter === s ? "on" : ""}`} onClick={() => setFilter(s)}>{s === "all" ? t("ar.all") : t(`src.${s}`)}</button>
        ))}
      </div>
      <div className="skillgrid">
        {shown.map((s) => (
          <div key={s.id} className={`skill ${s.source === "ext" ? "custom" : ""}`}>
            <b>{L(s.name)}</b>
            <p>{L(s.desc)}</p>
            <SrcBadge source={s.source} />
          </div>
        ))}
      </div>
      <p className="note">{t("ar.registryNote")}</p>
      <AgentDrawer agent={open} onClose={() => setOpen(null)} />
    </div>
  );
}
