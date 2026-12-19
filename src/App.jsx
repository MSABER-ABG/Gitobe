import React, { useEffect, useState } from "react";
import { setLang, t, useLang } from "./i18n.js";
import { PHASES } from "./data.js";
import { DEFAULT_PROGRESS, PROGRESS_KEY, doneCount, useStored } from "./state.js";
import { Icon } from "./components/ui.jsx";
import Run from "./pages/Run.jsx";
import Outputs from "./pages/Outputs.jsx";
import Network from "./pages/Network.jsx";
import Guide from "./pages/Guide.jsx";

// Hash routes: #/ (run) · #/outputs · #/network (process path + agent network) · #/guide/<tab> (all reference pages)
const GUIDE_TABS = ["about", "pipeline", "team", "architect", "verify", "arch", "start"];
const NAV = [
  ["work", "nav.work", [["/", "play", "nav.run"], ["/outputs", "layers", "nav.outputs"], ["/network", "team", "nav.flow"]]],
  ["ref", "nav.reference", [["/guide", "book", "nav.guide"]]],
];
function resolve(route) {
  if (route === "/network") return { Page: Network, active: "/network" };
  if (route === "/outputs") return { Page: Outputs, active: "/outputs" };
  const seg = route.startsWith("/guide") ? route.split("/")[2] : route.replace(/^\//, "");
  if (route.startsWith("/guide") || GUIDE_TABS.includes(seg)) return { Page: Guide, props: { tab: GUIDE_TABS.includes(seg) ? seg : "about" }, active: "/guide" };
  return { Page: Run, active: "/" };
}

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
  const { Page, props, active } = resolve(route);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  return (
    <div className={`shell ${route === "/outputs" ? "no-side" : ""}`}>
      <aside className="side">
        {NAV.map(([gid, glabel, items]) => (
          <nav key={gid} className="nav-group" aria-label={t(glabel)}>
            <div className="nav-label">{t(glabel)}</div>
            {items.map(([href, icon, key]) => (
              <a key={href} href={`#${href}`} className={active === href ? "on" : ""} aria-current={active === href ? "page" : undefined}>
                <Icon name={icon} />
                <span><b>{t(key)}</b></span>
              </a>
            ))}
          </nav>
        ))}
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
          <a className="tb-tag violet" href="#/guide/pipeline">{t("hdr.progress", { n: doneCount(prog), total: PHASES.length })}</a>
          <a className="tb-tag teal hide-sm" href="https://github.com/morluto/rea" target="_blank" rel="noreferrer noopener">{t("hdr.rea")}</a>
          <div className="langsw" role="group" aria-label="Language">
            <button type="button" className={lang === "ar" ? "on" : ""} onClick={() => setLang("ar")}>العربية</button>
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English</button>
          </div>
        </header>
        <div key={route} className="page-view"><Page {...props} /></div>
        <footer className="foot">{t("foot.credit")}</footer>
      </main>
    </div>
  );
}
