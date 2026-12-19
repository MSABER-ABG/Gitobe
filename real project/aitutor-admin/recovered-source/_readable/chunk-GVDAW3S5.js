function f(n, e = "-") {
  if (!n) return e;
  let a = n.trim(), r = a.match(/^(\d{4}-\d{2}-\d{2})/);
  if (r) return r[1];
  let t = new Date(a);
  if (Number.isNaN(t.getTime())) return e;
  let i = t.getFullYear(), o = String(t.getMonth() + 1).padStart(2, "0"), s = String(t.getDate()).padStart(2, "0");
  return `${i}-${o}-${s}`;
}
function S(n, e = "-") {
  if (!n) return e;
  let a = n.trim(), r = a.match(/^(\d{4}-\d{2}-\d{2})(?:[T\s](\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?/);
  if (r) {
    let c = r[1], d = r[2], g = r[3];
    return d && g ? `${c}, ${d}:${g}` : c;
  }
  let t = new Date(a);
  if (Number.isNaN(t.getTime())) return e;
  let i = t.getFullYear(), o = String(t.getMonth() + 1).padStart(2, "0"), s = String(t.getDate()).padStart(2, "0"), u = String(t.getHours()).padStart(2, "0"), m = String(t.getMinutes()).padStart(2, "0");
  return `${i}-${o}-${s}, ${u}:${m}`;
}
export { f as a, S as b };
