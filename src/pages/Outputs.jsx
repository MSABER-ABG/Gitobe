import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { L, t } from "../i18n.js";
import { Icon, Loader, copyText } from "../components/ui.jsx";
import SignIn from "../components/SignIn.jsx";

const api = (p, opt) => fetch("/api" + p, opt).then((r) => r.json());
const post = (p, b) => api(p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b || {}) });
const queryId = () => new URLSearchParams((window.location.hash.split("?")[1] || "")).get("p");

function buildTree(files, filter) {
  const root = { dirs: {}, files: [] };
  for (const f of files) {
    if (filter && !f.path.toLowerCase().includes(filter.toLowerCase())) continue;
    const parts = f.path.split("/"); let n = root;
    for (const d of parts.slice(0, -1)) n = n.dirs[d] ||= { dirs: {}, files: [] };
    n.files.push({ ...f, name: parts[parts.length - 1] });
  }
  return root;
}

function Tree({ node, depth, open, toggle, sel, pick, prefix, forceOpen }) {
  return (
    <>
      {Object.keys(node.dirs).sort().map((d) => {
        const key = prefix + d + "/"; const isOpen = forceOpen || open[key];
        return (
          <div key={key}>
            <button type="button" className="ft-row dir" style={{ paddingInlineStart: 8 + depth * 14 }} onClick={() => toggle(key)}>
              <span className="ft-caret">{isOpen ? "▾" : "▸"}</span><span dir="auto">{d}</span>
            </button>
            {isOpen && <Tree node={node.dirs[d]} depth={depth + 1} open={open} toggle={toggle} sel={sel} pick={pick} prefix={key} forceOpen={forceOpen} />}
          </div>
        );
      })}
      {node.files.sort((a, b) => a.name.localeCompare(b.name)).map((f) => (
        <button key={f.path} type="button" className={`ft-row file ${sel === f.path ? "on" : ""}`} style={{ paddingInlineStart: 22 + depth * 14 }} onClick={() => pick(f.path)} title={f.path}>
          <span dir="auto">{f.name}</span><span className="ft-size">{f.size > 1024 ? (f.size / 1024).toFixed(0) + "K" : f.size}</span>
        </button>
      ))}
    </>
  );
}

function Code({ file }) {
  if (!file) return <div className="muted pad">{t("out.noFile")}</div>;
  if (file.loading) return <div className="muted pad">…</div>;
  if (file.binary) return <div className="muted pad">{t("out.binary")}</div>;
  if (file.image) return <div className="pad"><img className="shot" src={`/api/projects/${file.id}/raw?path=${encodeURIComponent(file.path)}`} alt={file.path} /></div>;
  const lines = (file.content || "").split("\n"); const shown = lines.slice(0, 4000);
  return (
    <div className="code-view" dir="ltr">
      <div className="code-bar"><b>{file.path}</b><span>{lines.length} {t("out.lines")}</span><button type="button" className="btn sm light" onClick={() => copyText(file.content)}><Icon name="copy" size={14} /></button></div>
      {file.truncated && <div className="alert yellow" style={{ margin: 8 }}>{t("out.truncated")}</div>}
      <pre className="code-pre">{shown.map((ln, i) => <div key={i} className="cl"><i>{i + 1}</i><code>{ln || " "}</code></div>)}</pre>
    </div>
  );
}

export default function Outputs() {
  const [list, setList] = useState(null);
  const [frameLoading, setFrameLoading] = useState(true);
  const [confirmDel, setConfirmDel] = useState(null);
  const [useSession, setUseSession] = useState(undefined);
  const [tab, setTab] = useState("demo");
  const [listOpen, setListOpen] = useState(false); const ddRef = useRef(null);
  useEffect(() => { // close the project list on outside click or Escape
    if (!listOpen) return undefined;
    const away = (e) => { if (ddRef.current && !ddRef.current.contains(e.target)) setListOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setListOpen(false); };
    document.addEventListener("mousedown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", esc); };
  }, [listOpen]);
  const [sel, setSel] = useState(queryId());
  const [detail, setDetail] = useState(null);
  const [files, setFiles] = useState([]);
  const [port, setPort] = useState(null);
  const [view, setView] = useState("live");
  const [dev, setDev] = useState("desktop");
  const [file, setFile] = useState(null);
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState({});
  const [showFiles, setShowFiles] = useState(true);
  const [showSug, setShowSug] = useState(true);
  const [reload, setReload] = useState(0);

  const refreshList = useCallback(() => api("/projects").then((l) => { setList(l); setSel((cur) => cur || l[0]?.id || null); }).catch(() => setList((x) => x || [])), []);
  useEffect(() => { refreshList(); const id = setInterval(refreshList, 3000); return () => clearInterval(id); }, [refreshList]);

  const all = list || [];
  const cur = all.find((p) => p.id === sel) || null;
  const progress = (p) => { const st = (p?.steps || []).filter((x) => x.status !== "skipped"); return st.length ? Math.round((100 * st.filter((x) => x.status === "done").length) / st.length) : 0; };
  const activeStep = (p) => (p?.steps || []).find((x) => x.status === "running");
  useEffect(() => { if (cur && cur.projKind !== tab && !queryId()) { /* keep user's tab */ } }, [cur, tab]);
  useEffect(() => { if (cur) setTab(cur.projKind); }, [sel, !!cur]); // jump to the list that holds the selected project
  useEffect(() => { const on = () => { const q = queryId(); if (q) setSel(q); }; window.addEventListener("hashchange", on); return () => window.removeEventListener("hashchange", on); }, []);

  const loadDetail = useCallback(() => sel && api(`/run/${sel}`).then(setDetail).catch(() => {}), [sel]);
  useEffect(() => { setDetail(null); setFiles([]); setPort(null); setFile(null); setView("live"); loadDetail(); }, [sel]);
  const busy = detail?.status === "running" || (detail?.suggestions || []).some((s) => s.status === "running");
  useEffect(() => { if (!busy) return undefined; const id = setInterval(loadDetail, 1500); return () => clearInterval(id); }, [busy, loadDetail]);

  const done = detail?.status === "done" || detail?.status === "failed";
  useEffect(() => {
    if (!sel || !done) return;
    api(`/projects/${sel}/files`).then((f) => Array.isArray(f) && setFiles(f));
    if (cur?.hasPreview) post(`/projects/${sel}/preview`).then((r) => r.port && setPort(r.port));
  }, [sel, done, cur?.hasPreview, detail?.suggestions?.filter((s) => s.status === "done").length]);

  const pickFile = (path) => { setView("code"); setFile({ path, loading: true, id: sel }); api(`/projects/${sel}/file?path=${encodeURIComponent(path)}`).then((f) => setFile({ ...f, id: sel })); };
  const tree = useMemo(() => buildTree(files, filter), [files, filter]);
  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }));
  const decide = (sid, decision) => post(`/projects/${sel}/suggestions/${sid}`, { decision }).then(loadDetail);
  const move = () => post(`/projects/${sel}/kind`, { kind: cur.projKind === "demo" ? "real" : "demo" }).then((p) => { setTab(p.projKind); refreshList(); });
  const askDelete = (ids) => setConfirmDel(ids);
  const doDelete = async () => {
    const ids = confirmDel; setConfirmDel(null);
    for (const id of ids) { await post(`/projects/${id}/delete`); }
    if (ids.includes(sel)) { setSel(null); setDetail(null); window.location.hash = "#/outputs"; }
    refreshList();
  };
  const rerunWithSession = () => post("/run", { kind: "url", target: cur.target, authorized: true, mode: cur.mode, projKind: cur.projKind, useSession: true }).then((r) => r.id && (window.location.hash = `#/outputs?p=${r.id}`));
  const shown = all.filter((p) => p.projKind === tab);
  const count = (k) => all.filter((p) => p.projKind === k).length;
  const avg = (p) => (p.checks?.length ? Math.round(p.checks.reduce((a, c) => a + c.score, 0) / p.checks.length) : null);
  const devW = { desktop: "100%", tablet: 768, mobile: 390 }[dev];
  const sugs = detail?.suggestions || [];
  const pending = sugs.filter((s) => s.status === "pending").length;
  const applying = sugs.find((s) => s.status === "running");
  useEffect(() => { setFrameLoading(true); }, [port, reload]);
  const retryHeaded = () => post("/run", { kind: "url", target: cur.target, authorized: true, mode: cur.mode, projKind: cur.projKind, headed: true }).then((r) => r.id && (window.location.hash = `#/outputs?p=${r.id}`));

  return (
    <div className="out-page">
      <div className="out-top">
        <div className="seg">
          {["demo", "real"].map((k) => <button key={k} type="button" className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t(`out.${k}`)} <b>{count(k)}</b></button>)}
        </div>
        <div className="proj-dd" ref={ddRef}>
        <button type="button" className={`proj-dd-btn ${listOpen ? "on" : ""}`} aria-haspopup="listbox" aria-expanded={listOpen} onClick={() => setListOpen((o) => !o)}>
          {cur ? <><span className={`dot ${cur.status}`} /><b dir="ltr">{cur.name}</b>{avg(cur) !== null && <em>{avg(cur)}%</em>}</> : <span className="muted">{t("out.empty")}</span>}
          <span className="proj-dd-n">{shown.length}</span><span className={`proj-dd-chev ${listOpen ? "up" : ""}`} aria-hidden="true">▾</span>
        </button>
        {listOpen && <div className="chips-scroll" role="listbox">
          {shown.length === 0 && <span className="muted">{t("out.empty")}</span>}
          {shown.map((p) => (
            <button key={p.id} type="button" className={`pchip ${p.id === sel ? "on" : ""}`} onClick={() => { setSel(p.id); setListOpen(false); }} role="option" aria-selected={p.id === sel}>
              <span className={`dot ${p.status}`} /><b dir="ltr">{p.name}</b>
              <span className="pchip-t muted" dir="ltr">{String(p.target || "").replace(/^https?:\/\//, "").slice(0, 60)}</span>
              <span className="pchip-d muted">{new Date(p.createdAt).toLocaleString(document.documentElement.lang === "en" ? "en-GB" : "ar-EG", { dateStyle: "medium", timeStyle: "short" })}</span>
              {avg(p) !== null && <em>{avg(p)}%</em>}{p.suggestions > 0 && <i className="cnt">{p.suggestions}</i>}
              {p.status !== "running" && <span role="button" tabIndex={0} className="chip-x" aria-label={t("del.btn")} onClick={(e) => { e.stopPropagation(); askDelete([p.id]); }}>×</span>}
            </button>
          ))}
        </div>}
        </div>
        {shown.some((p) => p.status !== "running") && <button type="button" className="btn sm danger" onClick={() => askDelete(shown.filter((p) => p.status !== "running").map((p) => p.id))}><Icon name="trash" size={14} /> {t("del.all")}</button>}
        <a className="btn sm" href="#/"><Icon name="plus" size={14} /> {t("run.go")}</a>
      </div>

      {list === null && <Loader title={t("ld.loading")} />}
      {list !== null && !cur && <div className="card muted" style={{ margin: 16 }}>{t("out.empty")}</div>}
      {cur && (
        <>
          <div className="out-actions">
            <b dir="ltr" className="out-name">{cur.name}</b>
            <span className="badge2 violet">{t(`out.mode.${cur.mode || "deep"}`)}</span>
            {cur.status === "running" && <span className="badge2 yellow">{t("out.running")}</span>}
            {cur.status === "failed" && <span className="badge2 red">{t("run.s.failed")}</span>}
            <span className="sp" />
            <button type="button" className="btn sm light" onClick={() => setShowFiles((v) => !v)}>{showFiles ? t("out.hideFiles") : t("out.showFiles")}</button>
            <button type="button" className="btn sm light" onClick={() => setShowSug((v) => !v)}>{showSug ? t("out.hideSug") : t("out.showSug")}{pending > 0 && ` (${pending})`}</button>
            <button type="button" className="btn sm gray" onClick={move}>{cur.projKind === "demo" ? t("out.toReal") : t("out.toDemo")}</button>
            {cur.zip && <a className="btn sm" href={`/api/download/${cur.id}`}><Icon name="download" size={14} /> {t("out.dl")}</a>}
            <button type="button" className="btn sm danger" onClick={() => askDelete([cur.id])} disabled={cur.status === "running"} title={cur.status === "running" ? t("del.running") : undefined}><Icon name="trash" size={14} /> {t("del.btn")}</button>
          </div>

          <div className={`out-grid ${showFiles ? "" : "nofiles"} ${showSug ? "" : "nosug"}`}>
            {showFiles && (
              <aside className="out-files">
                <input className="ft-search" dir="auto" placeholder={t("out.search")} value={filter} onChange={(e) => setFilter(e.target.value)} />
                <div className="ft-tree"><Tree node={tree} depth={0} open={open} toggle={toggle} sel={file?.path} pick={pickFile} prefix="" forceOpen={!!filter} /></div>
              </aside>
            )}

            <section className="out-main">
              <div className="out-tabs">
                {["live", "code", "checks"].map((v) => <button key={v} type="button" className={view === v ? "on" : ""} onClick={() => setView(v)}>{t(`out.${v}`)}</button>)}
                {view === "live" && (
                  <span className="devs">
                    {["desktop", "tablet", "mobile"].map((d) => <button key={d} type="button" className={dev === d ? "on" : ""} onClick={() => setDev(d)}>{t(`out.dev.${d}`)}</button>)}
                    <button type="button" onClick={() => setReload((x) => x + 1)} aria-label={t("out.reload")}>↻</button>
                  </span>
                )}
              </div>

              {view === "live" && (
                <div className="stage">
                  {detail?.blocked && detail.status === "failed" ? (
                    <div className="loader-wrap"><div className="loader blocked">
                      <b className="ltitle">{t("blk.title")}{detail.blocked.vendor ? ` (${detail.blocked.vendor})` : ""}</b>
                      <p className="lsub" dir="auto">{t("blk.text")}</p>
                      {detail.blocked.headed ? <div className="alert red" style={{ margin: 0 }}>{t("blk.headedFail")}</div> : <><button type="button" className="btn" onClick={retryHeaded}><Icon name="play" size={15} /> {t("blk.retry")}</button><p className="lsub">{t("blk.hint")}</p></>}
                    </div></div>
                  ) : cur.status === "running" ? (
                    <Loader title={activeStep(cur) ? t(`ag.${activeStep(cur).id}`) : t("ld.agents")} sub={t("ld.agents")} percent={progress(cur)} />
                  ) : port ? (
                    <div className="devframe" style={{ width: devW }}>
                      <div className="chrome"><i /><i /><i /><span dir="ltr">127.0.0.1:{port}</span><a href={`http://127.0.0.1:${port}/`} target="_blank" rel="noreferrer noopener">{t("out.open")} ↗</a></div>
                      <iframe key={reload} title="preview" src={`http://127.0.0.1:${port}/`} onLoad={() => setFrameLoading(false)} />
                      {(frameLoading || applying) && <Loader overlay title={applying ? t("ld.applying") : t("ld.preview")} sub={applying ? L(applying.title) : undefined} />}
                    </div>
                  ) : detail === null ? <Loader title={t("ld.loading")} /> : <div className="muted pad">{t("out.noPreview")}</div>}
                </div>
              )}
              {view === "code" && <Code file={file} />}
              {view === "checks" && (
                <div className="pad">
                  {(detail?.checks || []).length === 0 && <div className="muted">{t("out.none")}</div>}
                  {(detail?.checks || []).map((c) => (
                    <div key={c.w} className="chk">
                      <div className="row gap"><b>{c.w}px</b><div className="bar"><span style={{ width: `${c.score}%` }} /></div><b>{c.score}%</b></div>
                      <div className="shots">
                        <figure><img className="shot" src={`/api/projects/${sel}/raw?path=checks/original-${c.w}.png`} alt="" /><figcaption>{t("out.original")}</figcaption></figure>
                        <figure><img className="shot" src={`/api/projects/${sel}/raw?path=checks/copy-${c.w}.png`} alt="" /><figcaption>{t("out.copy")}</figcaption></figure>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {showSug && (
              <aside className="out-sug">
                {detail?.needsLogin && !detail?.useSession && (
                  <div className="alert yellow" style={{ margin: "0 0 10px" }}>
                    <b>{t("login.needed")}</b><p className="small" style={{ margin: "4px 0 8px" }}>{t("login.neededText")}</p>
                    <SignIn url={cur.target} useSession={useSession} setUseSession={setUseSession} />
                    <button type="button" className="btn sm" style={{ marginTop: 8 }} onClick={rerunWithSession}>{t("login.rerun")}</button>
                  </div>
                )}
                <h3>{t("out.suggest")}</h3>
                <div className="alert violet" style={{ margin: "0 0 10px" }}>{t("out.honest")}</div>
                {pending > 0 && <div className="muted small">{t("out.pendingHead")}: {pending}</div>}
                {sugs.length === 0 && <div className="muted">{t("out.none")}</div>}
                {sugs.map((s) => (
                  <div key={s.id} className={`sug ${s.status}`}>
                    <div className="row gap"><b dir="auto">{L(s.title)}</b></div>
                    <p className="muted small" dir="auto">{L(s.why)}</p>
                    <p className="small">{t(`out.${s.kind}`)}</p>
                    {s.status === "pending" ? (
                      <div className="row gap"><button type="button" className="btn sm" onClick={() => decide(s.id, "approve")}>{t("out.approve")}</button><button type="button" className="btn sm gray" onClick={() => decide(s.id, "reject")}>{t("out.reject")}</button></div>
                    ) : <span className={`badge2 ${s.status === "done" ? "teal" : s.status === "failed" ? "red" : s.status === "running" ? "yellow" : "gray"}`}>{t(`out.s.${s.status}`)}</span>}
                    {s.note && <p className="small" dir="auto">{s.note}</p>}
                  </div>
                ))}
              </aside>
            )}
          </div>
        </>
      )}
      {confirmDel && (
        <div className="modal-bg" onMouseDown={(e) => e.target === e.currentTarget && setConfirmDel(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <h3>{t("del.title")}</h3>
            <p dir="auto">{t("del.text", { names: confirmDel.map((id) => all.find((p) => p.id === id)?.name || id).join("، ") })}</p>
            <div className="row gap"><button type="button" className="btn danger" onClick={doDelete}>{t("del.confirm")}</button><button type="button" className="btn gray" onClick={() => setConfirmDel(null)}>{t("del.cancel")}</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
