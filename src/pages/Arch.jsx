import React from "react";
import { L, t } from "../i18n.js";
import { Icon } from "../components/ui.jsx";
import { TARGETS } from "../data.js";

const STACK = [
  ["React 19 + Vite 7", "UI / dev server"], ["server/runner.mjs (Node)", "Local job runner"],
  ["rea-agents (npm)", "CLI + MCP analysis"], ["Hopper / Ghidra / IDA / Kuna", "Native decompilers"],
  ["Chrome-family browser (CDP)", "Website observation"], ["localStorage", "Progress & custom agents"],
];

export default function Arch() {
  return (
    <div className="page">
      <div className="pagehead"><div><h1>{t("arch.title")}</h1><p className="sub">{t("arch.sub")}</p></div></div>

      <h2 className="section-h">{t("arch.layers")}</h2>
      <div className="start-steps">
        {[1, 2, 3, 4].map((i) => (
          <section key={i} className="card start-step"><span className="n">{i}</span>
            <div><h3>{t(`arch.l${i}h`)}</h3><p className="muted">{t(`arch.l${i}d`)}</p></div></section>
        ))}
      </div>

      <h2 className="section-h">{t("arch.flow")}</h2>
      <section className="card"><ol className="plist-ul">{[1, 2, 3, 4, 5, 6].map((i) => <li key={i}>{t(`arch.f${i}`)}</li>)}</ol></section>

      <h2 className="section-h">{t("arch.stack")}</h2>
      <div className="two">{STACK.map(([a, b]) => <div key={a} className="role-box"><b dir="ltr">{a}</b><p>{b}</p></div>)}</div>

      <h2 className="section-h">{t("arch.tools")}</h2>
      <div className="two">
        {TARGETS.map((x) => (
          <div key={x.id} className="role-box"><b>{L(x.name)}</b><p>{L(x.specialist.mission)}</p></div>
        ))}
      </div>

      <h2 className="section-h"><Icon name="shield" size={18} /> {t("arch.limits")}</h2>
      <section className="card"><ul className="plist-ul">{[1, 2, 3].map((i) => <li key={i}>{t(`arch.lim${i}`)}</li>)}</ul></section>
    </div>
  );
}
