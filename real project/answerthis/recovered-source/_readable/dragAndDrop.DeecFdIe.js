const o = (e, a) => {
  const t = document.createElement("div");
  t.style.position = "absolute", t.style.top = "-1000px", t.style.padding = "8px 12px", t.style.backgroundColor = "#A53E5A", t.style.color = "white", t.style.borderRadius = "6px", t.style.fontSize = "14px", t.style.maxWidth = "300px", t.style.whiteSpace = "nowrap", t.style.overflow = "hidden", t.style.textOverflow = "ellipsis", t.style.fontWeight = "600", t.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)", t.textContent = a, document.body.appendChild(t), e.dataTransfer.setDragImage(t, 0, 0), setTimeout(() => {
    document.body.contains(t) && document.body.removeChild(t);
  }, 0);
};
function n(e) {
  try {
    const a = e.dataTransfer.getData("application/json") || e.dataTransfer.getData("text/plain"), t = JSON.parse(a);
    return t.type && t.id != null ? t : t.paperId != null ? { type: "paper", id: t.paperId } : null;
  } catch {
    return null;
  }
}
export { o as c, n as p };
