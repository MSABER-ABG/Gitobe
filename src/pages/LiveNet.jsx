import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { L } from "../i18n.js";
import { AGENTS, SKILLS, TEAMS, byId } from "../data.js";
import { Avatar, Icon } from "./../components/ui.jsx";
import { STAGES, LANES, STATE_LABEL, stateOf } from "./Flow.jsx";

const T = (ar, en) => ({ ar, en });
const FEEDBACK = [
  { from: "checker", to: "builder", label: T("فروق المظهر ← إعادة الضبط", "Look differences → rebuild"), kind: "feedback" },
  { from: "verifier", to: "builder", label: T("فشل التحقق ← إصلاح", "Failed check → fix"), kind: "feedback" },
  { from: "documenter", to: "triage", label: T("دروس التشغيل ← وكيل التطور", "Run lessons → Evolution agent"), kind: "learn" },
];
const stageName = (s) => (s.agent ? L(byId(AGENTS, s.agent).name) : s.kind === "input" ? L(T("العميل", "Client")) : L(T("المخرجات", "Outputs")));
const fmtMs = (ms) => (ms == null ? "—" : ms < 1000 ? ms + "ms" : ms < 60000 ? (ms / 1000).toFixed(1) + "s" : Math.floor(ms / 60000) + "m " + Math.round((ms % 60000) / 1000) + "s");

// Read the run log: lines after "▶ X" belong to stage X; "✔ X: note" closes it.
function readLog(logs, steps) {
  const order = STAGES.filter((s) => s.step); const feed = []; const byStep = {}; let cur = null;
  const stepByName = (n) => steps.find((x) => x.name === n.trim());
  const stageOf = (id) => order.findIndex((o) => o.step === id);
  for (const raw of logs || []) {
    const m = /^\[([\d:]+)\]\s*(.*)$/.exec(raw); if (!m) continue; const time = m[1], text = m[2];
    const start = /^▶\s*(.+)$/.exec(text), done = /^✔\s*([^:]+):?\s*(.*)$/.exec(text);
    if (start) { const st = stepByName(start[1]); if (st) { cur = st.id; const i = stageOf(st.id); (byStep[st.id] ||= []).push({ time, text: L(T("استلم المهمة وبدأ", "Took the task and started")), kind: "start" }); feed.push({ time, from: i > 0 ? order[i - 1].id : "input", to: order[i]?.id, text: L(T("استلم المهمة وبدأ", "Took the task and started")), kind: "start" }); } continue; }
    if (done) { const st = stepByName(done[1]); if (st) { cur = st.id; const i = stageOf(st.id); const next = order[i + 1]; const tx = done[2] || L(T("أنهى وسلّم", "Finished and handed over")); (byStep[st.id] ||= []).push({ time, text: tx, kind: "done" }); feed.push({ time, from: order[i]?.id, to: next ? next.id : "outputs", text: tx, kind: "done" }); } continue; }
    if (cur) { (byStep[cur] ||= []).push({ time, text, kind: "log" }); const i = stageOf(cur); feed.push({ time, from: order[i]?.id, to: order[i]?.id, text, kind: "log" }); }
  }
  return { feed, byStep };
}

export default function LiveNet({ steps, logs, job }) {
  const box = useRef(null); const [arcs, setArcs] = useState([]); const [sel, setSel] = useState(null); const [openAll, setOpenAll] = useState(true);
  const { feed, byStep } = useMemo(() => readLog(logs, steps), [logs, steps]);
  const state = Object.fromEntries(STAGES.map((s) => [s.id, stateOf(s, steps)]));
  const nm = (id) => { const s = STAGES.find((x) => x.id === id); return s ? stageName(s) : id; };
  const idx = (id) => STAGES.findIndex((s) => s.id === id);
  const anyRunning = Object.values(state).includes("running");

  useLayoutEffect(() => {
    const draw = () => {
      const el = box.current; if (!el) return; const base = el.getBoundingClientRect();
      const rtl = getComputedStyle(el).direction === "rtl";
      const out = FEEDBACK.map((f, k) => {
        const a = el.querySelector(`[data-node="${f.from}"]`), b = el.querySelector(`[data-node="${f.to}"]`); if (!a || !b) return null;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const x0 = rtl ? ra.left - base.left : ra.right - base.left, x1 = rtl ? rb.left - base.left : rb.right - base.left;
        const y0 = ra.top - base.top + 26, y1 = rb.top - base.top + 26; const bulge = (rtl ? -1 : 1) * (22 + k * 16);
        const d = `M${x0},${y0} C${x0 + bulge},${y0} ${x1 + bulge},${y1} ${x1},${y1}`;
        return { ...f, d, mid: { x: Math.max(x0, x1) + bulge * 0.75, y: (y0 + y1) / 2 }, rtl };
      }).filter(Boolean);
      setArcs(out);
    };
    draw(); const id = setTimeout(draw, 300); window.addEventListener("resize", draw);
    return () => { clearTimeout(id); window.removeEventListener("resize", draw); };
  }, [steps.length, feed.length, sel, openAll]);

  const links = (s) => {
    const i = idx(s.id); const prev = i > 0 ? STAGES[i - 1] : null, next = STAGES[i + 1];
    const fin = FEEDBACK.filter((f) => f.to === s.id), fout = FEEDBACK.filter((f) => f.from === s.id);
    return { prev, next, fin, fout };
  };

  const card = (s, i) => {
    const st = state[s.id]; const ag = s.agent ? byId(AGENTS, s.agent) : null; const team = ag ? TEAMS[ag.team] : null;
    const color = team ? team.color : s.kind === "output" ? "#12b886" : "#7048e8"; const live = steps.find((x) => x.id === s.step);
    const { prev, next, fin, fout } = links(s); const mine = (byStep[s.step] || []); const isSel = sel === s.id; const showBody = openAll || isSel;
    const skills = (ag?.skills || []).map((k) => byId(SKILLS, k)).filter(Boolean);
    const hot = st === "running";
    return (
      <React.Fragment key={s.id}>
        {i > 0 && (
          <div className={`lv-link ${state[STAGES[i - 1].id] === "done" && (hot || st === "idle") ? "go" : ""} ${hot ? "hot" : ""}`}>
            <span className="lv-line">{(hot || (state[STAGES[i - 1].id] === "running")) && <i className="lv-pkt" />}</span>
            <span className="lv-lbl"><Icon name="arrow" /> {(STAGES[i - 1].out || []).map((o) => L(o)).join(" · ")}</span>
          </div>
        )}
        <article data-node={s.id} className={`lv-card ${st} ${isSel ? "sel" : ""}`} style={{ "--tc": color }}>
          <header className="lv-head" onClick={() => setSel(isSel ? null : s.id)}>
            <span className="lv-no">{i + 1}</span>
            <Avatar icon={ag ? ag.icon : s.icon} color={color} size={38} />
            <span className="lv-title"><b>{stageName(s)}</b>
              <span className="lv-sub">{L(LANES[s.lane])}{team ? " · " + L(team.name) : ""}{s.step ? "" : ""}</span></span>
            <span className="lv-meta">
              {live?.ms != null && <span className="chip-s">{fmtMs(live.ms)}</span>}
              <span className={`lv-st ${st}`}><span className={`sdot ${st}`} />{L(STATE_LABEL[st])}</span>
            </span>
          </header>
          {(live?.note || mine.length > 0) && (
            <div className="lv-msg"><b>{L(T("آخر رسالة", "Last message"))}</b><span dir="auto">{(mine[mine.length - 1]?.text || live?.note || "").slice(0, 200)}</span></div>
          )}
          {showBody && (
            <div className="lv-body">
              {ag && <p className="lv-role" dir="auto">{L(ag.role)}</p>}
              <p className="lv-desc" dir="auto">{L(s.desc)}</p>
              <div className="lv-grid">
                <div><span className="fl-k">{L(T("يستقبل من", "Receives from"))}</span>
                  {prev ? <span className="chip-s">{nm(prev.id)}{prev.out?.[0] ? " · " + L(prev.out[0]) : ""}</span> : <span className="muted small">—</span>}
                  {fin.map((f) => <span key={f.from} className={`chip-s ${f.kind}`}>{nm(f.from)} · {L(f.label)}</span>)}</div>
                <div><span className="fl-k">{L(T("يرسل إلى", "Sends to"))}</span>
                  {next ? <span className="chip-s">{nm(next.id)}{s.out?.[0] ? " · " + L(s.out[0]) : ""}</span> : <span className="muted small">—</span>}
                  {fout.map((f) => <span key={f.to} className={`chip-s ${f.kind}`}>{nm(f.to)} · {L(f.label)}</span>)}</div>
                {s.out?.length > 0 && <div><span className="fl-k">{L(T("المخرجات", "Outputs"))}</span>{s.out.map((o, k) => <span key={k} className="chip-s">{L(o)}</span>)}</div>}
                {s.tools?.length > 0 && <div><span className="fl-k">{L(T("الأدوات", "Tools"))}</span>{s.tools.map((x, k) => <span key={k} className="chip-s tool">{L(x)}</span>)}</div>}
                {skills.length > 0 && <div><span className="fl-k">{L(T("المهارات", "Skills"))}</span>{skills.map((k) => <span key={k.id} className="chip-s lvsk">{L(k.name)}</span>)}</div>}
                {ag?.outputs?.length > 0 && <div><span className="fl-k">{L(T("ما ينتجه الوكيل", "Agent produces"))}</span>{ag.outputs.map((o, k) => <span key={k} className="chip-s">{L(o)}</span>)}</div>}
              </div>
              {s.decisions?.length > 0 && (
                <div className="lv-dec">{s.decisions.map((d, k) => (
                  <div key={k}><b>? {L(d.q)}</b><span className="fl-yes">{L(T("نعم", "Yes"))}: {L(d.yes)}</span><span className="fl-no">{L(T("لا", "No"))}: {L(d.no)}</span></div>))}
                </div>
              )}
              <div className="lv-log">
                <span className="fl-k">{L(T("رسائل هذه المرحلة", "Messages in this stage"))}</span>
                {mine.length === 0 ? <span className="muted small">{L(T("لا رسائل بعد", "No messages yet"))}</span> :
                  mine.slice(-6).map((e, k) => <div key={k} className={e.kind}><time>{e.time}</time><span dir="auto">{String(e.text).slice(0, 220)}</span></div>)}
              </div>
            </div>
          )}
        </article>
      </React.Fragment>
    );
  };

  return (
    <section className="card ln">
      <div className="row between wrap gap">
        <h2 className="section-h" style={{ margin: 0 }}>{L(T("شبكة الوكلاء · بث حي", "Agent network · live"))} {anyRunning && <span className="live-dot" />}</h2>
        <button type="button" className="btn ghost sm" onClick={() => setOpenAll(!openAll)}>{openAll ? L(T("طيّ التفاصيل", "Collapse details")) : L(T("عرض كل التفاصيل", "Show all details"))}</button>
      </div>
      <span className="muted small">{L(T("كل مرحلة بطاقة بوكيلها ومهاراته وما يستقبله ويرسله ورسائله. الخط الأخضر النازل: تسليم النتائج. المنحنيات على الجانب: تغذية راجعة (أحمر) وتعلّم (أخضر).", "Each stage is a card with its agent, skills, what it receives and sends, and its messages. The vertical line hands results down; side curves are feedback (red) and learning (green)."))}</span>

      <div className="lv" ref={box}>
        <svg className="lv-svg" aria-hidden="true">
          <defs><marker id="lvArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke" /></marker></defs>
          {arcs.map((a) => (
            <g key={a.from + a.to}>
              <path d={a.d} className={`lv-arc ${a.kind}`} markerEnd="url(#lvArr)" />
              <text x={a.mid.x} y={a.mid.y} className="lv-arclbl" textAnchor={a.rtl ? "end" : "start"}>{L(a.label)}</text>
            </g>))}
        </svg>
        <div className="lv-top">
          {["coordinator", "evolver"].map((id) => { const a = byId(AGENTS, id); return (
            <span key={id} className="ln-chip" style={{ "--tc": TEAMS.command.color }}><Avatar icon={a.icon} color={TEAMS.command.color} size={22} /> {L(a.name)} <em>{id === "coordinator" ? L(T("يشرف على كل المراحل", "supervises every phase")) : L(T("يتعلم من كل تشغيل", "learns from every run"))}</em></span>); })}
        </div>
        <div className="lv-col">{STAGES.map(card)}</div>
      </div>

      <h3 style={{ margin: "14px 0 6px" }}>{L(T("البث الحي للرسائل بين الوكلاء", "Live message stream between agents"))}</h3>
      <ul className="ln-feed">
        {feed.length === 0 && <li className="muted">{L(T("لا أحداث بعد. شغّل مشروعًا وستظهر الرسائل هنا لحظة بلحظة.", "No events yet. Start a run and messages will appear here as they happen."))}</li>}
        {feed.slice(-20).reverse().map((e, i) => (
          <li key={i} className={e.kind}><time>{e.time}</time>
            <span className="who">{nm(e.from)}{e.from !== e.to && <> → {nm(e.to)}</>}</span>
            <span className="msg" dir="auto">{String(e.text).slice(0, 170)}</span></li>))}
      </ul>
    </section>
  );
}
