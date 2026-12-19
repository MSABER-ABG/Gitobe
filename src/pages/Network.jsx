import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { L, t } from "../i18n.js";
import { AGENTS, SKILLS, TEAMS, byId } from "../data.js";
import { AGENTS_KEY, useStored } from "../state.js";
import { Avatar, Loader, SrcBadge } from "../components/ui.jsx";
import { AgentDrawer, allAgents } from "../components/Agents.jsx";
import Flow from "./Flow.jsx";

const api = (p, opt) => fetch("/api" + p, opt).then((r) => r.json());
const STEP_AGENT = { compliance: "compliance", triage: "triage", toolsmith: "toolsmith", capture: "capturer", craft: "craftengine", static: "static", tracer: "tracer", specwriter: "specwriter", builder: "builder", checker: "checker", verifier: "verifier", documenter: "documenter" };
const ORDER = ["command", "analysis", "quality", "build"];
const GROUPS = ["craft", "gitobe", "rea", "provider", "skill", "ext"];

function NetworkGraph() {
  const [custom] = useStored(AGENTS_KEY, []);
  const agents = allAgents(custom);
  const [learn, setLearn] = useState(null);
  const [live, setLive] = useState({});
  const [sel, setSel] = useState(null);
  const [drawer, setDrawer] = useState(null);
  const [edges, setEdges] = useState([]);
  const box = useRef(null);

  const load = useCallback(() => {
    api("/learning").then(setLearn).catch(() => {});
    api("/projects").then((l) => {
      const run = l.find((p) => p.status === "running"); const m = {};
      if (run) for (const st of run.steps || []) { const a = STEP_AGENT[st.id]; if (a) m[a] = st; }
      setLive(m);
    }).catch(() => {});
  }, []);
  useEffect(() => { load(); const id = setInterval(load, 2000); return () => clearInterval(id); }, [load]);

  // measure cards and draw relation lines
  useLayoutEffect(() => {
    const draw = () => {
      const el = box.current; if (!el) return; const base = el.getBoundingClientRect(); const pos = (id) => { const n = el.querySelector(`[data-node="${id}"]`); if (!n) return null; const r = n.getBoundingClientRect(); return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2, w: r.width, h: r.height }; };
      const out = [];
      for (const a of agents) {
        const to = a.handoff && pos(a.handoff), from = pos(a.id); if (!from || !to || a.handoff === a.id) continue;
        out.push({ k: `h-${a.id}`, a: a.id, b: a.handoff, from, to, color: TEAMS[a.team].color, kind: "handoff" });
      }
      if (sel) {
        const ag = agents.find((x) => x.id === sel); const from = pos(sel);
        if (ag && from) for (const s of ag.skills || []) { const to = pos("s:" + s); if (to) out.push({ k: `s-${s}`, a: sel, b: s, from, to, color: TEAMS[ag.team].color, kind: "skill" }); }
      }
      setEdges(out);
    };
    draw(); window.addEventListener("resize", draw); const id = setTimeout(draw, 300);
    return () => { window.removeEventListener("resize", draw); clearTimeout(id); };
  }, [sel, custom.length, learn?.agents && Object.keys(learn.agents).length]);

  const path = ({ from, to }) => { const dx = Math.max(60, Math.abs(to.x - from.x) / 2); const sx = to.x >= from.x ? 1 : -1; return `M${from.x},${from.y} C${from.x + sx * dx},${from.y} ${to.x - sx * dx},${to.y} ${to.x},${to.y}`; };
  const selAgent = agents.find((a) => a.id === sel);
  const relIds = new Set(sel ? [sel, selAgent?.handoff, ...agents.filter((a) => a.handoff === sel).map((a) => a.id)] : []);
  const runningCount = Object.values(live).filter((s) => s.status === "running").length;

  const card = (a) => {
    const st = live[a.id]; const stats = learn?.agents?.[a.id]; const color = TEAMS[a.team].color;
    const rate = stats && stats.runs ? Math.round((100 * stats.ok) / stats.runs) : null;
    const state = st?.status === "running" ? "running" : st?.status === "done" ? "done" : st?.status === "failed" ? "failed" : "idle";
    return (
      <button key={a.id} type="button" data-node={a.id} className={`ncard ${a.custom ? "dyn" : ""} ${sel === a.id ? "sel" : ""} ${sel && !relIds.has(a.id) ? "dim" : ""} ${state}`} style={{ "--tc": color }} onClick={() => setSel(sel === a.id ? null : a.id)} onDoubleClick={() => setDrawer(a)}>
        <Avatar icon={a.icon} color={color} size={34} />
        <span className="nm"><b>{L(a.name)}</b><span className="sub">{st?.note ? st.note.slice(0, 38) : state === "running" ? t("net.running") : L(a.role).slice(0, 36)}</span></span>
        <span className={`sdot ${state}`} />
        {stats && <em className="ver">v{stats.version}</em>}
        <span className="pbar"><span style={{ width: state === "running" ? "60%" : state === "done" ? "100%" : rate !== null ? `${rate}%` : "0%" }} /></span>
      </button>
    );
  };

  const prop = (p, d) => api(`/learning/proposals/${p.id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ decision: d }) }).then(setLearn);
  const customAgents = agents.filter((a) => a.custom);

  if (!learn) return <div className="page wide"><Loader title={t("ld.loading")} /></div>;

  return (
    <div className="page wide">
      <div className="pagehead"><div><h1>{t("net.title")}</h1><p className="sub">{t("net.sub")}</p></div><span className="tb-tag violet">{runningCount} {t("net.running")}</span></div>
      <div className="muted small" style={{ marginBottom: 8 }}>{t("net.legend")} · {t("net.select")}</div>

      <div className="net" ref={box}>
        <svg className="net-svg" aria-hidden="true">
          {edges.map((e) => (
            <path key={e.k} d={path(e)} stroke={e.color} className={`edge ${e.kind}`} style={{ opacity: !sel ? 0.28 : e.a === sel || e.b === sel ? 0.95 : 0.06 }} />
          ))}
        </svg>
        <div className="net-grid">
          {ORDER.map((tm) => {
            const list = agents.filter((a) => a.team === tm && !a.custom); const doneN = list.filter((a) => live[a.id]?.status === "done").length;
            return (
              <section key={tm} className="team" style={{ "--tc": TEAMS[tm].color }}>
                <header><b>{L(TEAMS[tm].name)}</b><span>{doneN}/{list.length}</span></header>
                <div className="tgrid">{list.map(card)}</div>
              </section>
            );
          })}
          <section className="team skills-panel" style={{ "--tc": "#868e96" }}>
            <header><b>{t("net.skills")}</b><span>{SKILLS.length}</span></header>
            {GROUPS.map((g) => {
              const items = SKILLS.filter((s) => s.source === g); if (!items.length) return null;
              return (
                <div key={g} className="sgroup"><div className="sg-h"><SrcBadge source={g} /></div>
                  <div className="schips">{items.map((s) => <span key={s.id} data-node={`s:${s.id}`} title={L(s.desc)} className={`schip ${selAgent?.skills?.includes(s.id) ? "hot" : ""}`}>{L(s.name)}</span>)}</div>
                </div>
              );
            })}
          </section>
          <section className="team custom" style={{ "--tc": "#868e96" }}>
            <header><b>{t("net.custom")}</b><span>{customAgents.length}</span></header>
            <div className="tgrid">{customAgents.length ? customAgents.map(card) : <span className="muted small pad">—</span>}</div>
          </section>
        </div>
      </div>

      <h2 className="section-h" style={{ marginTop: 22 }}>{t("net.evolve")}</h2>
      <div className="evo">
        <section className="card">
          <h3>{t("net.proposals")}</h3>
          {(!learn || learn.proposals.length === 0) && <p className="muted">{t("net.noProposals")}</p>}
          {learn?.proposals.slice().reverse().map((p) => {
            const ag = byId(AGENTS, p.agent);
            return (
              <div key={p.id} className={`prop ${p.status}`}>
                <div className="row gap"><b dir="auto">{L(p.title)}</b>{ag && <span className="badge2 violet">{L(ag.name)}</span>}</div>
                <p className="muted small" dir="auto">{L(p.why)}</p>
                {p.status === "pending" ? <div className="row gap"><button type="button" className="btn sm" onClick={() => prop(p, "approve")}>{t("out.approve")}</button><button type="button" className="btn sm gray" onClick={() => prop(p, "reject")}>{t("out.reject")}</button></div>
                  : <span className={`badge2 ${p.status === "approved" ? "teal" : "gray"}`}>{p.status === "approved" ? t("out.s.done") : t("out.s.rejected")}</span>}
              </div>
            );
          })}
        </section>
        <section className="card">
          <h3>{t("net.config")}</h3>
          <div className="cfg">{learn && Object.entries(learn.config).map(([k, v]) => <div key={k}><span>{t(`net.cfg.${k}`)}</span><b>{String(v)}</b></div>)}</div>
          <h3 style={{ marginTop: 14 }}>{t("net.version")}</h3>
          <table className="mini"><thead><tr><th /><th>{t("net.version")}</th><th>{t("net.runs")}</th><th>{t("net.success")}</th></tr></thead><tbody>
            {learn && Object.entries(learn.agents).map(([id, s]) => { const a = byId(AGENTS, id); return <tr key={id}><td dir="auto">{a ? L(a.name) : id}</td><td>v{s.version}</td><td>{s.runs}</td><td>{s.runs ? Math.round((100 * s.ok) / s.runs) : 0}%</td></tr>; })}
          </tbody></table>
        </section>
        <section className="card">
          <h3>{t("net.lessons")}</h3>
          {(!learn || learn.lessons.length === 0) && <p className="muted">—</p>}
          <ul className="plist-ul">{learn?.lessons.slice(-8).reverse().map((x, i) => <li key={i} dir="auto">{L(x)}</li>)}</ul>
        </section>
      </div>
      <AgentDrawer agent={drawer} onClose={() => setDrawer(null)} />
    </div>
  );
}

// Two views of the same agent system: the step-by-step decision path (default) and the full agent/skill graph.
export default function Network() {
  const [tab, setTab] = useState(() => sessionStorage.getItem("gitobe-net-tab") || "flow");
  const go = (x) => { sessionStorage.setItem("gitobe-net-tab", x); setTab(x); };
  return (
    <div>
      <div className="tabbar" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "flow"} className={tab === "flow" ? "on" : ""} onClick={() => go("flow")}>{L({ ar: "مسار العملية", en: "Process path" })}</button>
        <button type="button" role="tab" aria-selected={tab === "graph"} className={tab === "graph" ? "on" : ""} onClick={() => go("graph")}>{L({ ar: "شبكة الوكلاء والمهارات", en: "Agent & skill network" })}</button>
      </div>
      {tab === "flow" ? <Flow /> : <NetworkGraph />}
    </div>
  );
}
