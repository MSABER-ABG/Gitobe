function r(a, e) {
  const s = new URL(a, "https://answerthis.invalid");
  return s.searchParams.set("focusQuery", e), `${s.pathname}${s.search}${s.hash}`;
}
export { r as f };
