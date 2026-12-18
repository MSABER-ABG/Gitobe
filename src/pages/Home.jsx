import React from "react";
import { L, t } from "../i18n.js";
import { AGENTS, ALL_CHECKS, PHASES, SKILLS, TARGETS, TEAMS } from "../data.js";
import { Avatar, Icon } from "../components/ui.jsx";

const DOORS = [
  ["#/pipeline", "plan", "door.pipeline", "violet"],
  ["#/team", "team", "door.team", "pink"],
  ["#/architect", "bulb", "door.architect", "teal"],
  ["#/verify", "flask", "door.verify", "violet"],
];
const STEPS = [
  ["shield", "how.1"],
  ["search", "how.2"],
  ["code", "how.3"],
  ["flask", "how.4"],
];
const PRINCIPLES = ["p1", "p2", "p3", "p4"];

export default function Home() {
  const stats = [
    ["stat.phases", PHASES.length, "plan"],
    ["stat.agents", AGENTS.length, "team"],
    ["stat.skills", SKILLS.length, "star"],
    ["stat.targets", TARGETS.length, "target"],
    ["stat.checks", ALL_CHECKS.length, "check"],
  ];

  return (
    <div className="dash">
      <section className="dash-hero">
        <span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="orb o4" />
        <div className="dash-hero-in">
          <h1 className="dash-brand" aria-label="Gitobe">
            <img src="/logo.svg" alt="" />
            <b>Gitobe</b>
          </h1>
          <span className="dash-pill">{t("home.chip")}</span>
          <p className="dash-tag">{t("home.tag")}</p>
          <div className="dash-cta">
            <a className="cta-main" href="#/"><Icon name="play" size={20} /> {t("nav.run")}</a>
            <a className="cta-ghost" href="#/team"><Icon name="team" size={20} /> {t("home.cta2")}</a>
          </div>
        </div>
      </section>

      <section className="dash-actions">
        {DOORS.map(([href, icon, key, tone]) => (
          <a key={href} href={href} className={`dash-action ${tone}`}>
            <span className="ghost"><Icon name={icon} size={130} /></span>
            <span className="dash-ic"><Icon name={icon} size={26} /></span>
            <b>{t(`${key}.h`)}</b>
            <small>{t(`${key}.d`)}</small>
          </a>
        ))}
      </section>

      <section className="dash-stats">
        {stats.map(([k, v, icon]) => (
          <div key={k} className="card dstat">
            <span className="dash-ic sm"><Icon name={icon} size={18} /></span>
            <div><small>{t(k)}</small><b>{v}</b></div>
          </div>
        ))}
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">{t("home.how")}</h2>
        <div className="lp-grid">
          {STEPS.map(([ic, k], i) => (
            <div key={k} className="lp-card">
              <span className="lp-num">{i + 1}</span>
              <Icon name={ic} size={26} />
              <h3>{t(`${k}.h`)}</h3>
              <p>{t(`${k}.d`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-sec">
        <div className="row between wrap">
          <h2 className="lp-h2">{t("home.team")}</h2>
          <a href="#/team" className="link">{t("home.allTeam")} <Icon name="arrow" size={14} /></a>
        </div>
        <div className="team-prev">
          {Object.entries(TEAMS).filter(([id]) => id !== "custom").map(([id, team]) => (
            <div key={id} className="card tp" style={{ "--tc": team.color }}>
              <b>{L(team.name)}</b>
              <div className="tp-list">
                {AGENTS.filter((a) => a.team === id).map((a) => (
                  <span key={a.id} className="tp-agent"><Avatar icon={a.icon} color={team.color} size={28} />{L(a.name)}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">{t("home.principles")}</h2>
        <div className="lp-grid">
          {PRINCIPLES.map((p) => (
            <div key={p} className="lp-card plain">
              <h3>{t(`pr.${p}.h`)}</h3>
              <p>{t(`pr.${p}.d`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-sec">
        <h2 className="lp-h2">{t("home.targets")}</h2>
        <div className="chips">
          {TARGETS.map((x) => (
            <a key={x.id} className="chip" href="#/architect"><Icon name={x.icon} size={14} /> {L(x.name)}</a>
          ))}
        </div>
      </section>

      <div className="alert red"><b>{t("legal.title")}</b> {t("legal.text")}</div>
    </div>
  );
}
