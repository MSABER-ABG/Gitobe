import React, { useEffect, useState } from "react";
import { setLang, t, useLang } from "./i18n.js";
import { PHASES } from "./data.js";
import { DEFAULT_PROGRESS, PROGRESS_KEY, doneCount, useStored } from "./state.js";
import { Icon } from "./components/ui.jsx";
import Home from "./pages/Home.jsx";
import Pipeline from "./pages/Pipeline.jsx";
import Team from "./pages/Team.jsx";
import Architect from "./pages/Architect.jsx";
import Verify from "./pages/Verify.jsx";
import Run from "./pages/Run.jsx";
import Outputs from "./pages/Outputs.jsx";
import Network from "./pages/Network.jsx";
import Arch from "./pages/Arch.jsx";
import Start from "./pages/Start.jsx";

// Hash routes: #/ · #/pipeline · #/team · #/architect · #/verify · #/start
const ROUTES = { "/": Run, "/about": Home, "/pipeline": Pipeline, "/team": Team, "/architect": Architect, "/verify": Verify, "/start": Start, "/run": Run, "/arch": Arch, "/outputs": Outputs, "/network": Network };
const NAV = [
  ["/", "play", "nav.run"],
  ["/outputs", "layers", "nav.outputs"],
  ["/network", "team", "nav.network"],
  ["/about", "home", "nav.home"],
  ["/pipeline", "plan", "nav.pipeline"],
  ["/team", "team", "nav.team"],
  ["/architect", "bulb", "nav.architect"],
  ["/verify", "flask", "nav.verify"],
  ["/arch", "layers", "nav.arch"],
  ["/start", "terminal", "nav.start"],
];

function useRoute() {
  const read = () => (window.location.hash || "#/").replace(/^#/, "").split("?")[0] || "/";
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export default function App() {
  const lang = useLang();
  return <Shell key={lang} lang={lang} />;
}

function Shell({ lang }) {
  const route = useRoute();
  const [prog] = useStored(PROGRESS_KEY, DEFAULT_PROGRESS);
  const Page = ROUTES[route] || Run;
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  return (
    <div className={`shell ${route === "/outputs" ? "no-side" : ""}`}>
      <aside className="side">
        <div className="nav-label">{t("nav.section")}</div>
        <nav>
          {NAV.map(([href, icon, key]) => (
            <a key={href} href={`#${href}`} className={route === href ? "on" : ""}>
              <Icon name={icon} />
              <span><b>{t(key)}</b></span>
            </a>
          ))}
        </nav>
        <div className="side-foot">
          <div className="foot-note">{t("foot.note")}</div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <a className="hdr-logo" href="#/" aria-label="Gitobe">
            <img src="/logo.svg" alt="" />
            <span className="brand-name">Gitobe</span>
          </a>
          <span className="sp" />
          <a className="btn sm light" href="#/outputs"><Icon name="layers" size={14} /> {t("nav.outputs")}</a>
          <a className="btn sm" href="#/"><Icon name="play" size={14} /> {t("nav.run")}</a>
          <a className="tb-tag violet" href="#/pipeline">{t("hdr.progress", { n: doneCount(prog), total: PHASES.length })}</a>
          <a className="tb-tag teal hide-sm" href="https://github.com/morluto/rea" target="_blank" rel="noreferrer noopener">{t("hdr.rea")}</a>
          <div className="langsw" role="group" aria-label="Language">
            <button type="button" className={lang === "ar" ? "on" : ""} onClick={() => setLang("ar")}>العربية</button>
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English</button>
          </div>
        </header>
        <div key={route} className="page-view"><Page /></div>
        <footer className="foot">{t("foot.credit")}</footer>
      </main>
    </div>
  );
}
