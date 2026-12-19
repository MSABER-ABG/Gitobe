import React, { useMemo, useState } from "react";
import { L } from "../i18n.js";
import { AGENTS, SKILLS, TEAMS, byId } from "../data.js";
import { Avatar } from "../components/ui.jsx";
import { STAGES } from "./Flow.jsx";
import { CANDIDATES } from "../vetting.js";

const T = (ar, en) => ({ ar, en });
const SRC = {
  gitobe: { c: "#5b5fc7", n: T("مدمجة في Gitobe", "Built into Gitobe") },
  craft: { c: "#0f7b6c", n: T("Craft Anything", "Craft Anything") },
  rea: { c: "#0f6cbd", n: T("REA", "REA") },
  provider: { c: "#8764b8", n: T("محركات تحليل", "Analysis engines") },
  skill: { c: "#c4501b", n: T("مهارات منشورة", "Published skills") },
  ext: { c: "#69797e", n: T("إضافات", "Extensions") },
};
const VERDICT = {
  review: { c: "#9d5d00", bg: "#fff4ce", n: T("قيد الفحص", "Under review") },
  reject: { c: "#a4262c", bg: "#fde7e9", n: T("مرفوضة", "Rejected") },
  conditional: { c: "#8a5200", bg: "#fff4ce", n: T("مقبولة بشروط", "Conditional") },
  accept: { c: "#107c10", bg: "#dff6dd", n: T("مقبولة", "Accepted") },
};

export default function Skills() {
  const [q, setQ] = useState(""); const [src, setSrc] = useState("all");
  const users = useMemo(() => { const m = {}; for (const a of AGENTS) for (const k of a.skills || []) (m[k] ||= []).push(a); return m; }, []);
  const tools = useMemo(() => { const m = new Map(); for (const s of STAGES) for (const tl of s.tools || []) { const k = L(tl); if (!m.has(k)) m.set(k, []); m.get(k).push(s); } return [...m]; }, []);
  const match = (s) => (src === "all" || s.source === src) && (!q || (L(s.name) + " " + L(s.desc) + " " + s.id).toLowerCase().includes(q.toLowerCase()));
  const list = SKILLS.filter(match); const used = SKILLS.filter((s) => users[s.id]?.length).length;
  const stageName = (s) => (s.agent ? L(byId(AGENTS, s.agent).name) : s.kind === "input" ? L(T("العميل", "Client")) : L(T("المخرجات", "Outputs")));

  return (
    <div className="stack sk-page">
      <header className="page-head">
        <h1>{L(T("المهارات والأدوات", "Skills & tools"))}</h1>
        <p className="muted">{L(T("كل مهارة وأداة يستعملها الوكلاء في المسار، ومن يستعملها. لا تُفعَّل أي مهارة خارجية قبل قراءة شيفرتها بالكامل.", "Every skill and tool the agents use in the path, and who uses it. No external skill is enabled before its code has been fully read."))}</p>
        <div className="sk-stats">
          <span><b>{SKILLS.length}</b> {L(T("مهارة", "skills"))}</span>
          <span><b>{used}</b> {L(T("مستعملة من الوكلاء", "used by agents"))}</span>
          <span><b>{tools.length}</b> {L(T("أداة في المسار", "tools in the path"))}</span>
          <span><b>{CANDIDATES.length}</b> {L(T("مرشّحة قيد الفحص", "candidates vetted"))}</span>
        </div>
      </header>

      <section className="card">
        <div className="row between wrap gap">
          <h2 className="section-h" style={{ margin: 0 }}>{L(T("المهارات", "Skills"))}</h2>
          <div className="sk-filter">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={L(T("ابحث…", "Search…"))} aria-label="search" />
            <select value={src} onChange={(e) => setSrc(e.target.value)} aria-label="source">
              <option value="all">{L(T("كل المصادر", "All sources"))}</option>
              {Object.keys(SRC).map((k) => <option key={k} value={k}>{L(SRC[k].n)}</option>)}
            </select>
          </div>
        </div>
        <div className="sk-grid">
          {list.map((s) => { const c = SRC[s.source] || SRC.ext; const us = users[s.id] || []; return (
            <article key={s.id} className="sk-card" style={{ "--tc": c.c }}>
              <div className="sk-top"><b>{L(s.name)}</b><span className="sk-src">{L(c.n)}</span></div>
              <p dir="auto">{L(s.desc)}</p>
              <div className="sk-meta">
                <span className="fl-k">{L(T("يغطي", "Covers"))}</span>{(s.covers || []).map((k) => <span key={k} className="chip-s">{k === "*" ? L(T("كل الأنواع", "all targets")) : k}</span>)}
              </div>
              <div className="sk-meta">
                <span className="fl-k">{L(T("يستعمله", "Used by"))}</span>
                {us.length ? us.map((a) => <span key={a.id} className="sk-agent" title={L(a.name)}><Avatar icon={a.icon} color={TEAMS[a.team].color} size={20} />{L(a.name)}</span>) : <span className="muted small">{L(T("غير مرتبطة بوكيل بعد", "Not attached to an agent yet"))}</span>}
              </div>
            </article>); })}
          {list.length === 0 && <p className="muted">{L(T("لا نتائج.", "No results."))}</p>}
        </div>
      </section>

      <section className="card">
        <h2 className="section-h">{L(T("الأدوات في مسار العملية", "Tools in the process path"))}</h2>
        <div className="sk-tools">
          {tools.map(([name, stages]) => (
            <div key={name} className="sk-tool"><b>{name}</b>
              <span className="muted small">{stages.map(stageName).join(" · ")}</span></div>))}
        </div>
      </section>

      <section className="card">
        <h2 className="section-h">{L(T("مهارات مرشّحة من SkillsClaude (لم تُفعَّل)", "Candidate skills from SkillsClaude (not enabled)"))}</h2>
        <p className="muted small">{L(T("لا تُعتمد أي مهارة قبل قراءة شيفرتها بالكامل وفحص السكربتات والاتصالات الخارجية.", "No skill is adopted before its full code is read and its scripts and outbound connections are checked."))}</p>
        {CANDIDATES.length === 0 && <p className="muted">{L(T("الفحص جارٍ.", "Vetting in progress."))}</p>}
        <div className="vt-list">
          {CANDIDATES.map((c) => { const v = VERDICT[c.verdict] || VERDICT.review; return (
            <article key={c.id} className="vt-card">
              <div className="vt-top"><b>{c.name}</b>{c.adopted && <span className="vt-ad">{L(T("معتمدة ومربوطة", "Adopted & attached"))}</span>}<span className="muted small">{c.repo}</span><span className="vt-v" style={{ color: v.c, background: v.bg }}>{L(v.n)}</span></div>
              <p dir="auto">{L(c.summary)}</p>
              {c.findings?.length > 0 && <ul>{c.findings.map((f, i) => <li key={i} dir="auto">{L(f)}</li>)}</ul>}
              {c.use && <p className="small"><b>{L(T("القرار", "Decision"))}:</b> {L(c.use)}</p>}
            </article>); })}
        </div>
      </section>
    </div>
  );
}
