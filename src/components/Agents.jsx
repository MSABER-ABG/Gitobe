import React, { useEffect } from "react";
import { L, t } from "../i18n.js";
import { AGENTS, PHASES, SKILLS, TEAMS, byId } from "../data.js";
import { Avatar, Icon, SrcBadge } from "./ui.jsx";

// Agents created by the Architect are stored with free text; turn them into the same shape as built-in agents.
export function normalizeCustom(c) {
  return {
    id: c.id,
    team: "custom",
    custom: true,
    icon: "bot",
    name: c.name,
    role: c.mission,
    phases: c.phase === "" || c.phase == null ? "all" : [Number(c.phase)],
    skills: c.skills || [],
    outputs: c.outputs || [],
    done: c.done,
    handoff: "coordinator",
  };
}

export function allAgents(custom) {
  return [...AGENTS, ...(custom || []).map(normalizeCustom)];
}

export function phaseLabel(agent) {
  if (agent.phases === "all") return t("tm.allPhases");
  const ids = agent.phases.map((p) => PHASES[p]?.id);
  return ids.length > 2 ? `${ids[0]}–${ids[ids.length - 1]}` : ids.join(" · ");
}

export function AgentCard({ agent, onOpen }) {
  const color = TEAMS[agent.team].color;
  return (
    <button type="button" className={`acard2 ${agent.custom ? "dyn" : ""}`} style={{ "--tc": color }} onClick={() => onOpen(agent)}>
      <span className="top">
        <Avatar icon={agent.icon} color={color} />
        <span className="nm">
          <b>{L(agent.name)}</b>
          <span className="en">{agent.custom ? t("tm.custom") : `${t("tm.phases")}: ${phaseLabel(agent)}`}</span>
        </span>
      </span>
      <span className="role">{L(agent.role)}</span>
      <span className="owns">
        {agent.skills.slice(0, 4).map((s) => (
          <span key={s} className="chip-s">{L(byId(SKILLS, s)?.name) || s}</span>
        ))}
      </span>
    </button>
  );
}

export function AgentDrawer({ agent, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  if (!agent) return null;
  const color = TEAMS[agent.team].color;
  const next = byId(AGENTS, agent.handoff);
  return (
    <div className="drawer-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="drawer" style={{ "--tc": color }} role="dialog" aria-modal="true">
        <header>
          <div className="row gap">
            <Avatar icon={agent.icon} color={color} size={48} />
            <div>
              <h2>{L(agent.name)}</h2>
              <span className="badge2 violet">{L(TEAMS[agent.team].name)}</span>
            </div>
          </div>
          <button type="button" className="btn sm gray" onClick={onClose} aria-label={t("close")}><Icon name="x" size={16} /></button>
        </header>
        <section>
          <h3>{t("tm.mission")}</h3>
          <p className="plain">{L(agent.role)}</p>
        </section>
        <section>
          <h3>{t("tm.owns")}</h3>
          {agent.phases === "all" ? (
            <span className="badge2 violet">{t("tm.allPhases")}</span>
          ) : (
            <div className="chipsrow">
              {agent.phases.map((p) => (
                <span key={p} className="chip-s">{p}. {L(PHASES[p].name)}</span>
              ))}
            </div>
          )}
        </section>
        <section>
          <h3>{t("tm.skills")}</h3>
          {agent.skills.length === 0 ? (
            <span className="muted">—</span>
          ) : (
            <div className="skillgrid">
              {agent.skills.map((s) => {
                const sk = byId(SKILLS, s);
                return (
                  <div key={s} className="skill">
                    <b>{L(sk?.name) || s}</b>
                    {sk && <p>{L(sk.desc)}</p>}
                    {sk && <SrcBadge source={sk.source} />}
                  </div>
                );
              })}
            </div>
          )}
        </section>
        <section>
          <h3>{t("tm.outputs")}</h3>
          <ul className="plist-ul">
            {agent.outputs.map((o, i) => (
              <li key={i}>{L(o)}</li>
            ))}
          </ul>
        </section>
        {agent.done && (
          <section>
            <h3>{t("ar.f.done")}</h3>
            <p className="plain">{L(agent.done)}</p>
          </section>
        )}
        {next && (
          <section>
            <h3>{t("tm.handoff")}</h3>
            <div className="row gap">
              <Avatar icon={next.icon} color={TEAMS[next.team].color} size={30} />
              <b>{L(next.name)}</b>
            </div>
          </section>
        )}
      </aside>
    </div>
  );
}
