async function c(o) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(o);
  const e = document.createElement("textarea");
  e.value = o, e.readOnly = true, e.style.position = "fixed", e.style.opacity = "0";
  const t = document.activeElement;
  document.body.appendChild(e);
  let n = false;
  try {
    e.select(), n = document.execCommand("copy");
  } finally {
    e.remove(), t instanceof HTMLElement && t.isConnected && t.focus();
  }
  if (!n) throw new Error("Clipboard copy failed");
}
export { c };
