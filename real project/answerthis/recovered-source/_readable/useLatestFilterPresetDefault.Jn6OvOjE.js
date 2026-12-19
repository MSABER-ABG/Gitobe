import { r as u } from "./utils.B3KshGJL.js";
import { c as R, a as b, iI as j, A as x } from "./index.B4KJdnIm.js";
import { h as D } from "./fileTypes.D4vQD-0P.js";
const O = (e, t) => Array.isArray(e) && Array.isArray(t) ? e.length === t.length && e.every((r, n) => Object.is(r, t[n])) : Object.is(e, t), w = (e, t, r) => {
  const n = Object.entries(r.fields).filter(([a]) => O(e[a], t[a]));
  return { ...e, ...Object.fromEntries(n) };
};
async function S(e, t) {
  try {
    return (await e.fetchQuery(D(t))).find((r) => r.isDefault) ?? null;
  } catch (r) {
    throw j(r) || x.error("Could not load your default filters"), r;
  }
}
function F(e, t) {
  const r = { pending: true };
  return r.promise = S(e, t).finally(() => {
    r.pending = false;
  }), r;
}
const v = (e, t, r) => {
  if (!e.current) {
    const n = F(t, r);
    n.promise.catch(() => {
      e.current === n && (e.current = void 0);
    }), e.current = n;
  }
  return e.current;
};
function L(e, t, r = true, n) {
  const a = R(), { user: A } = b(), s = A?.id, p = u.useRef(e), g = u.useRef(), i = u.useRef(false), c = u.useRef({ userId: s, composerKey: n }), [E, o] = u.useState("loading");
  (c.current.userId !== s || c.current.composerKey !== n) && (c.current = { userId: s, composerKey: n }, g.current = void 0, p.current = e, i.current = false, o("loading")), u.useEffect(() => {
    if (!r || !s) return;
    let l = true;
    const d = c.current, y = p.current;
    return v(g, a, s).promise.then((h) => {
      !l || c.current !== d || i.current || (h && t((f) => w(f, y, h)), o("ready"));
    }).catch(() => {
      l && c.current === d && !i.current && o("unavailable");
    }), () => {
      l = false;
    };
  }, [r, t, a, s, n]);
  const C = u.useCallback(async (l) => {
    if (!r || !s || i.current) return l;
    const d = c.current, y = v(g, a, s), h = y.pending;
    h && o("loading");
    let f;
    try {
      f = await y.promise;
    } catch (m) {
      throw c.current === d && !i.current && o("unavailable"), m;
    }
    if (c.current !== d) throw new Error("Composer changed while loading default filters");
    return o("ready"), i.current || !h || !f ? l : (t((m) => w(m, p.current, f)), w(l, p.current, f));
  }, [r, t, a, s]), P = u.useCallback(() => {
    i.current = true, o("ready");
  }, []);
  return { resolveFilterDefaults: C, markFiltersExplicitlyApplied: P, defaultFiltersStatus: r && s ? E : "ready" };
}
export { L as u };
