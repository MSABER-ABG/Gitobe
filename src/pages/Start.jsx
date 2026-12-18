import React from "react";
import { t } from "../i18n.js";
import { CodeBox, Icon } from "../components/ui.jsx";

const STEPS = [
  { k: "s1" },
  { k: "s2", cmd: "npx rea-agents setup" },
  { k: "s3" },
  { k: "s4" },
  { k: "s5" },
  { k: "s6", cmd: "npx -y rea-agents@latest analyze-javascript-application /path/to/app --json" },
  { k: "s7", cmd: "npx rea-agents@latest setup" },
];

const LINKS = [
  ["https://rea.tools/get-started/", "st.l1"],
  ["https://rea.tools/first-investigation/", "st.l2"],
  ["https://rea.tools/faq/", "st.l3"],
  ["https://github.com/morluto/rea", "st.l4"],
];

export default function Start() {
  return (
    <div className="page">
      <div className="pagehead">
        <div>
          <h1>{t("st.title")}</h1>
          <p className="sub">{t("st.sub")}</p>
        </div>
      </div>

      <section className="card">
        <h2><Icon name="layers" size={18} /> {t("st.roles")}</h2>
        <div className="two">
          <div className="role-box"><b>Gitobe</b><p>{t("st.roleG")}</p></div>
          <div className="role-box"><b>REA</b><p>{t("st.roleR")}</p></div>
        </div>
      </section>

      <h2 className="section-h">{t("st.stepsTitle")}</h2>
      <div className="start-steps">
        {STEPS.map((s, i) => (
          <section key={s.k} className="card start-step">
            <span className="n">{i + 1}</span>
            <div>
              <h3>{t(`st.${s.k}`)}</h3>
              <p className="muted">{t(`st.${s.k}d`)}</p>
              {s.cmd && <CodeBox text={s.cmd} />}
            </div>
          </section>
        ))}
      </div>

      <div className="row gap wrap" style={{ margin: "18px 0" }}>
        <a className="btn" href="#/pipeline"><Icon name="play" size={16} /> {t("st.go")}</a>
        {LINKS.map(([href, k]) => (
          <a key={href} className="btn gray" href={href} target="_blank" rel="noreferrer noopener"><Icon name="link" size={15} /> {t(k)}</a>
        ))}
      </div>

      <div className="alert red">
        <b>{t("legal.title")}</b> {t("legal.text")}
      </div>
    </div>
  );
}
