import React, { useState } from "react";
import { t } from "../i18n.js";

const ICONS = {
  home: "M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  live: "M3 12h4l3-8 4 16 3-8h4",
  plan: "M9 5h10M9 12h10M9 19h10M4 5h1M4 12h1M4 19h1",
  team: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  star: "M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z",
  play: "M6 4l14 8-14 8z",
  layers: "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  target: "M12 12m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 12m-5 0a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 12m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
  bot: "M12 8V4M8 4h8M5 8h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9 14h0M15 14h0",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  check: "M20 6 9 17l-5-5",
  search: "M11 11m-8 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0M21 21l-4.3-4.3",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  branch: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9",
  cpu: "M4 4h16v16H4zM9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3",
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM20 17v5H6.5A2.5 2.5 0 0 1 4 19.5",
  plus: "M12 5v14M5 12h14",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  flask: "M9 3h6M10 3v6L4 20h16L14 9V3",
  globe: "M12 12m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  file: "M14 3H6v18h12V7zM14 3v4h4",
  compass: "M12 12m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0M16 8l-2 6-6 2 2-6z",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  download: "M12 3v12M7 10l5 5 5-5M4 21h16",
  arrow: "M5 12h14M13 6l6 6-6 6",
  box: "M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8",
  terminal: "M4 17l6-6-6-6M12 19h8",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  link: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
  x: "M6 6l12 12M18 6 6 18",
  menu: "M4 6h16M4 12h16M4 18h16",
  tool: "M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6z",
};

export function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={name === "arrow" ? "ic-arrow" : undefined}>
      <path d={ICONS[name] || ICONS.bot} />
    </svg>
  );
}

export function Avatar({ icon, color, size = 36 }) {
  return (
    <span className="av" style={{ "--tc": color, width: size, height: size }}>
      <Icon name={icon} size={Math.round(size * 0.55)} />
    </span>
  );
}

// Renders `code` spans inside translated text.
export function Rich({ text }) {
  const parts = String(text ?? "").split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.length > 2 && p.startsWith("`") && p.endsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : <React.Fragment key={i}>{p}</React.Fragment>,
      )}
    </>
  );
}

export async function copyText(s) {
  try {
    await navigator.clipboard.writeText(s);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = s;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch { /* ignore */ }
    ta.remove();
  }
}

export function CopyBtn({ text, label, className = "btn sm light" }) {
  const [ok, setOk] = useState(false);
  const click = async () => {
    await copyText(text);
    setOk(true);
    setTimeout(() => setOk(false), 1600);
  };
  return (
    <button type="button" className={className} onClick={click}>
      <Icon name={ok ? "check" : "copy"} size={15} />
      {ok ? t("copied") : label || t("copy")}
    </button>
  );
}

export function CodeBox({ text }) {
  return (
    <div className="codebox">
      <code className="ltr">{text}</code>
      <CopyBtn text={text} />
    </div>
  );
}

const SRC_TONE = { rea: "violet", provider: "blue", skill: "teal", ext: "yellow", craft: "pink", gitobe: "green" };
export function SrcBadge({ source }) {
  return <span className={`badge2 ${SRC_TONE[source] || "gray"}`}>{t(`src.${source}`)}</span>;
}

// Modern centered loading card: glowing ring + gradient progress bar (determinate when `percent` is given).
export function Loader({ title, sub, percent, overlay = false }) {
  return (
    <div className={`loader-wrap ${overlay ? "overlay" : ""}`} role="status" aria-live="polite">
      <div className="loader">
        <div className="ring"><i /></div>
        <div className="ltitle" dir="auto">{title}</div>
        {sub && <div className="lsub" dir="auto">{sub}</div>}
        <div className="lbar"><span className={percent == null ? "indet" : ""} style={percent == null ? undefined : { width: `${percent}%` }} /></div>
        {percent != null && <b className="lpct">{percent}%</b>}
      </div>
    </div>
  );
}
