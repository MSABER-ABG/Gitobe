const c = (n, t) => n.sort((r, e) => r.id === t ? -1 : e.id === t ? 1 : new Date(e.created_at).getTime() - new Date(r.created_at).getTime()), g = (n, t) => n.find((r) => String(r.id) === String(t)) || null, u = (n, t, r) => {
  const e = c(n, t);
  if (t) {
    const s = g(e, t);
    if (s) {
      const o = e.filter((i) => String(i.id) !== String(t));
      return [s, ...o];
    }
  }
  return r ? e.slice(0, r) : e;
};
export { g, u as s };
