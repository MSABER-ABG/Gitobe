import { useCallback, useEffect, useRef, useState } from "react";
import { PHASES } from "./data.js";

export const PROGRESS_KEY = "gitobe-progress";
export const VERIFY_KEY = "gitobe-verify";
export const AGENTS_KEY = "gitobe-agents";
export const DEFAULT_PROGRESS = { target: "native", name: "", checks: {} };

// localStorage-backed state, kept in sync across components through a window event.
export function useStored(key, init) {
  const read = () => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : init;
    } catch {
      return init;
    }
  };
  const [val, setVal] = useState(read);
  const ref = useRef(val);
  ref.current = val;
  useEffect(() => {
    const on = (e) => e.detail === key && setVal(read());
    window.addEventListener("gitobe-store", on);
    return () => window.removeEventListener("gitobe-store", on);
  }, [key]); // eslint-disable-line
  const set = useCallback((next) => {
    const v = typeof next === "function" ? next(ref.current) : next;
    ref.current = v;
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ }
    setVal(v);
    window.dispatchEvent(new CustomEvent("gitobe-store", { detail: key }));
  }, [key]);
  return [val, set];
}

export const phaseDone = (prog, ph) => {
  const c = prog.checks?.[ph.id] || [];
  return ph.exit.every((_, i) => !!c[i]);
};
export const doneCount = (prog) => PHASES.filter((ph) => phaseDone(prog, ph)).length;
export const unlocked = (prog, idx) => PHASES.slice(0, idx).every((ph) => phaseDone(prog, ph));
