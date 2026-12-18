import React, { useState } from "react";
import { L, t } from "../i18n.js";
import { TEAMS } from "../data.js";
import { AGENTS_KEY, useStored } from "../state.js";
import { Icon } from "../components/ui.jsx";
import { AgentCard, AgentDrawer, allAgents } from "../components/Agents.jsx";

export default function Team() {
  const [custom] = useStored(AGENTS_KEY, []);
  const [open, setOpen] = useState(null);
  const agents = allAgents(custom);
  const rules = ["tm.r1", "tm.r2", "tm.r3", "tm.r4", "tm.r5", "tm.r6"];

  return (
    <div className="page">
      <div className="pagehead">
        <div>
          <h1>{t("tm.title")}</h1>
          <p className="sub">{t("tm.sub")}</p>
        </div>
        <a className="btn" href="#/architect"><Icon name="bulb" size={16} /> {t("tm.toArchitect")}</a>
      </div>

      <section className="card protocol">
        <h2><Icon name="plan" size={18} /> {t("tm.protocol")}</h2>
        <ol className="rules">
          {rules.map((r) => (
            <li key={r}>{t(r)}</li>
          ))}
        </ol>
      </section>

      {Object.entries(TEAMS).map(([id, team]) => {
        const list = agents.filter((a) => a.team === id);
        if (!list.length) return null;
        return (
          <section key={id} className="team" style={{ "--tc": team.color }}>
            <div className="team-h">
              <h2>{L(team.name)}<small>{list.length}</small></h2>
            </div>
            <div className="agents2">
              {list.map((a) => (
                <AgentCard key={a.id} agent={a} onOpen={setOpen} />
              ))}
            </div>
          </section>
        );
      })}
      <AgentDrawer agent={open} onClose={() => setOpen(null)} />
    </div>
  );
}
