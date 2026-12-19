import React, { useEffect, useState } from "react";
import { setLang, t, useLang } from "./i18n.js";
import { PHASES } from "./data.js";
import { DEFAULT_PROGRESS, PROGRESS_KEY, doneCount, useStored } from "./state.js";
import { Icon } from "./components/ui.jsx";
import Run from "./pages/Run.jsx";
import Outputs from "./pages/Outputs.jsx";
import Network from "./pages/Network.jsx";
import Guide from "./pages/Guide.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";

// Hash routes: #/ (run) · #/outputs · #/network (process path + agent network) · #/guide/<tab> (all reference pages)
const GUIDE_TABS = ["about", "pipeline", "team", "architect", "verify", "arch", "start"];
const NAV = [
  ["/guide", "home", "nav.guide"],
  ["/", "play", "nav.run"],
  ["/outputs", "layers", "nav.outputs"],
  ["/projects", "box", "nav.projects"],
  ["/network", "team", "nav.flow"],
  ["/skills", "tool", "nav.skills"],
];
function resolve(route) {
  if (route === "/network") return { Page: Network, active: "/network" };
  if (route === "/outputs") return { Page: Outputs, active: "/outputs" };
  if (route === "/projects") return { Page: Projects, active: "/projects" };
  if (route === "/skills") return { Page: Skills, active: "/skills" };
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

const NAV_KEY = "gitobe-nav-open";
function useNav() {
  const wide = () => window.matchMedia("(min-width: 960px)").matches;
  const [open, setOpen] = useState(() => { const v = localStorage.getItem(NAV_KEY); return v === null ? wide() : v === "1"; });
  const toggle = () => setOpen((o) => { localStorage.setItem(NAV_KEY, o ? "0" : "1"); return !o; });
  return [open, toggle, setOpen];
}

function Shell({ lang }) {
  const route = useRoute();
  const [prog] = useStored(PROGRESS_KEY, DEFAULT_PROGRESS);
  const [open, toggle, setOpen] = useNav();
  const { Page, props, active } = resolve(route);
  useEffect(() => { window.scrollTo({ top: 0 }); if (window.innerWidth < 960) setOpen(false); }, [route]);

  return (
    <div className={`app ${open ? "nav-open" : "nav-closed"}`}>
      <header className="hdr">
        <button type="button" className="hdr-burger" onClick={toggle} aria-label={t("nav.toggle")} aria-expanded={open}><Icon name="menu" size={20} /></button>
        <a className="hdr-logo" href="#/" aria-label="Gitobe">
          <img src="/logo.svg" alt="" />
          <span className="brand-name">Gitobe</span>
        </a>
        <span className="sp" />
        <a className="tb-tag violet hide-sm" href="#/guide/pipeline">{t("hdr.progress", { n: doneCount(prog), total: PHASES.length })}</a>
        <a className="tb-tag teal hide-sm" href="https://github.com/morluto/rea" target="_blank" rel="noreferrer noopener">{t("hdr.rea")}</a>
        <div className="langsw" role="group" aria-label="Language">
          <button type="button" className={lang === "ar" ? "on" : ""} onClick={() => setLang("ar")}>العربية</button>
          <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English</button>
        </div>
      </header>
      <div className="side-backdrop" onClick={() => setOpen(false)} />
      <aside className="side" aria-label="Gitobe">
        <nav className="nav-group">
          {NAV.map(([href, icon, key]) => (
            <a key={href} href={`#${href}`} title={t(key)} className={active === href ? "on" : ""} aria-current={active === href ? "page" : undefined}>
              <Icon name={icon} />
              <span className="nav-txt"><b>{t(key)}</b></span>
            </a>
          ))}
        </nav>
        <div className="side-foot"><div className="foot-note">{t("foot.note")}</div></div>
      </aside>
      <main className="main">
        <div key={route} className="page-view"><Page {...props} /></div>
        <footer className="foot">{t("foot.credit")}</footer>
      </main>
    </div>
  );
}
