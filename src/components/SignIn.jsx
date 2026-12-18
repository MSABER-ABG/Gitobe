import React, { useCallback, useEffect, useState } from "react";
import { t } from "../i18n.js";
import { Icon } from "./ui.jsx";

const api = (p, body) => fetch("/api" + p, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : undefined).then((r) => r.json());
const safe = (h) => String(h).toLowerCase().replace(/[^a-z0-9.-]/g, "_").slice(0, 100);

// Sign in from inside the platform: a real Chrome window opens, the person types credentials there, Gitobe keeps only the cookies.
export default function SignIn({ url, useSession, setUseSession }) {
  const [sessions, setSessions] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  let host = ""; try { host = safe(new URL(url).hostname); } catch { /* not a url yet */ }
  const load = useCallback(() => api("/sessions").then(setSessions).catch(() => {}), []);
  useEffect(() => { load(); const id = setInterval(load, 2000); return () => clearInterval(id); }, [load]);
  const mine = sessions.find((s) => s.host === host);
  useEffect(() => { if (mine?.saved && !mine.open && setUseSession) setUseSession((v) => v ?? true); }, [mine?.saved, mine?.open]);
  if (!host) return null;

  const start = async () => { setBusy(true); setErr(""); const r = await api("/sessions/start", { url }); setBusy(false); if (r.error) setErr(t(`login.err.${r.error}`) || r.error); load(); };
  const done = async () => { await api("/sessions/finish", { host }); await load(); setUseSession?.(true); };
  const forget = async () => { await api("/sessions/forget", { host }); setUseSession?.(false); load(); };

  return (
    <div className="signin">
      <div className="row gap wrap" style={{ alignItems: "center" }}>
        <Icon name="lock" size={16} /><b dir="ltr">{host}</b>
        {mine?.open ? <span className="badge2 yellow">{t("login.open")}</span> : mine?.saved ? <span className="badge2 teal">{t("login.saved")}{mine.cookies ? ` · ${mine.cookies}` : ""}</span> : mine?.empty ? <span className="badge2 red">{t("login.empty")}</span> : <span className="badge2 gray">{t("login.none")}</span>}
      </div>
      {mine?.open ? (
        <div className="row gap wrap"><span className="small">{t("login.openHint")}</span><button type="button" className="btn sm" onClick={done}>{t("login.done")}</button></div>
      ) : (
        <div className="row gap wrap">
          <button type="button" className="btn sm light" disabled={busy} onClick={start}>{mine?.saved ? t("login.again") : t("login.start")}</button>
          {mine?.saved && <><label className="row gap small"><input type="checkbox" checked={!!useSession} onChange={(e) => setUseSession?.(e.target.checked)} /> {t("login.use")}</label><button type="button" className="btn sm gray" onClick={forget}>{t("login.forget")}</button></>}
        </div>
      )}
      {mine?.empty && !mine?.open && <div className="alert yellow" style={{ margin: 0 }}>{t("login.emptyHint")}</div>}
      {err && <div className="alert red" style={{ margin: 0 }}>{err}</div>}
      <p className="small muted" style={{ margin: 0 }}>{t("login.privacy")}</p>
    </div>
  );
}
