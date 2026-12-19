const a = (d, r, c) => new Promise((n, i) => {
  try {
    const o = new Blob([d], { type: c }), t = URL.createObjectURL(o), e = document.createElement("a");
    e.style.display = "none", e.href = t, e.download = r, document.body.appendChild(e), e.onclick = () => {
      setTimeout(() => {
        URL.revokeObjectURL(t), e.parentNode === document.body && document.body.removeChild(e), n();
      }, 150);
    }, e.click(), setTimeout(() => {
      e.parentNode === document.body && (document.body.removeChild(e), URL.revokeObjectURL(t), n());
    }, 2e3);
  } catch (o) {
    i(new Error(`Failed to download file: ${o instanceof Error ? o.message : String(o)}`));
  }
});
export { a as d };
