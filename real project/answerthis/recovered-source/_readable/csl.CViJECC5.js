import { C as J, d as K, a as V } from "./index.Ctls2Ctb.js";
import { e2 as k, f6 as N, f7 as H, f8 as Y } from "./index.B4KJdnIm.js";
const Q = "http://purl.org/net/xbiblio/csl", _e = (e) => e === "preprint" ? "Preprint" : void 0, d = (e, t) => e.createElementNS(Q, t), D = (e) => (e.getAttribute("variable") || "").split(/\s+/).filter(Boolean), Z = (e) => {
  const t = new Set(D(e));
  return t.has("page") && t.has("volume");
}, ee = (e) => e.localName === "text" && e.getAttribute("value")?.toLowerCase() === "preprint", te = (e) => {
  const t = Array.from(e.children);
  return e.localName === "if" && e.getAttribute("match") === "none" && Z(e) && t.length === 1 && ee(t[0]);
}, re = (e, t) => {
  const r = d(e, "if"), o = d(e, "text");
  r.setAttribute("variable", "genre"), o.setAttribute("variable", "genre");
  for (const n of ["prefix", "suffix"]) t.hasAttribute(n) && o.setAttribute(n, t.getAttribute(n));
  return r.append(o), r;
}, ne = (e) => {
  const t = ["if", "else-if"].includes(e.localName), r = e.getAttribute("match") || "all";
  return t && D(e).join(" ") === "container-title" && r !== "none";
}, oe = (e) => {
  let t = e.parentElement;
  for (; t && !ne(t); ) t = t.parentElement;
  t && (t.setAttribute("variable", "container-title genre"), t.setAttribute("match", "any"));
}, se = (e, t) => {
  const r = t.children[0];
  oe(t), t.replaceWith(re(e, r));
}, z = ";", ae = (e) => {
  const t = Array.from(e.children).find((o) => o.localName === "choose")?.children[0], r = t?.children.length === 1 ? t.children[0] : null;
  return t?.localName === "if" && r?.localName === "group" && r.getAttribute("suffix") === z ? { branch: t, group: r } : null;
}, ie = (e) => {
  const t = new Map(Array.from(e.getElementsByTagName("macro")).map((o) => [o.getAttribute("name"), o])), r = Array.from(e.getElementsByTagName("text")).filter((o) => o.hasAttribute("macro"));
  for (const o of r) {
    const n = o.getAttribute("macro"), a = o.parentElement, c = [];
    for (let u = o.nextElementSibling; u; u = u.nextElementSibling) c.push(u);
    const l = t.get(n) && ae(t.get(n));
    if (!l || !c.length || a?.localName !== "group" || a.hasAttribute("delimiter") || r.filter((u) => u.getAttribute("macro") === n).length !== 1) continue;
    l.group.removeAttribute("suffix");
    const f = d(e, "choose"), s = d(e, "if");
    for (const { name: u, value: g } of Array.from(l.branch.attributes)) s.setAttribute(u, g);
    const i = d(e, "group");
    i.setAttribute("prefix", z), i.append(...c.map((u) => u.cloneNode(true)));
    const m = d(e, "else");
    m.append(...c), s.append(i), f.append(s, m), a.append(f);
  }
}, ce = (e) => {
  const t = e.querySelector("info > id")?.textContent?.split("/").pop();
  if (t === "nature") {
    const r = e.querySelector('macro[name="access"] > choose'), o = e.querySelector('macro[name="issuance"]');
    if (!r || !o || Array.from(r.children).some((s) => s.getAttribute("type") === "article-journal")) return;
    const n = Array.from(o.getElementsByTagName("if")).find((s) => s.getAttribute("variable") === "volume page" && s.getAttribute("match") === "none" && Array.from(s.getElementsByTagName("text")).some((i) => i.getAttribute("variable") === "DOI")), a = Array.from(r.children).find((s) => s.getAttribute("variable") === "DOI");
    if (!n || !a) return;
    const c = d(e, "else-if");
    c.setAttribute("type", "article-journal");
    const l = d(e, "choose"), f = d(e, "if");
    f.setAttribute("variable", "page"), f.append(...Array.from(a.children).map((s) => s.cloneNode(true))), l.append(f), c.append(l), r.insertBefore(c, a);
  } else if (t === "cell") {
    const r = e.querySelector("bibliography > layout");
    if (!r || !Array.from(r.children).some((o) => o.getAttribute("macro") === "access")) return;
    for (const o of Array.from(r.getElementsByTagName("text"))) o.parentElement !== r && o.getAttribute("macro") === "access" && o.remove();
  }
}, le = (e) => {
  const t = new DOMParser().parseFromString(e, "application/xml");
  if (t.getElementsByTagName("parsererror").length) throw new Error("Invalid CSL XML");
  return Array.from(t.getElementsByTagName("if")).filter(te).forEach((o) => se(t, o)), ie(t), ce(t), new XMLSerializer().serializeToString(t);
};
function fe(e, t, r = "en-US", o = "html") {
  const n = K, a = new Map(e.map((s) => [s.id, s]));
  if (a.size !== e.length) throw new Error("Duplicate citation source identity.");
  const c = J;
  if (e.some((s) => s["answerthis-author-elisions"]?.length) && c.PROCESSOR_VERSION !== "1.4.61") throw new Error("The citation processor needs its source-gap compatibility check.");
  const l = new c.Engine({ retrieveItem: (s) => {
    const i = a.get(s);
    if (!i) throw new Error("A citation source identity is missing.");
    return i;
  }, retrieveLocale: (s) => n[s] || n[s.replace("-", "_")] || {} }, t, r, true);
  l.setOutputFormat(o);
  let f;
  return Object.defineProperty(l, "nameOutput", { get: () => f, set(s) {
    if (f = s, typeof s.joinPersons != "function" || typeof s._joinEtAl != "function" || typeof s._joinAnd != "function" || typeof s.outputNames != "function") throw new Error("The citation processor changed its native name-node contract.");
    const i = s.joinPersons, m = s.outputNames;
    s.outputNames = function() {
      if (this.variables.includes("author") && this.Item["answerthis-author-elisions"]?.length && this.name.strings.form === "count") throw new Error("An incomplete original byline does not prove a total creator count.");
      return m.call(this);
    }, s.joinPersons = function(u, g, p, C) {
      const B = this.Item["answerthis-author-elisions"] || [];
      if (this.variables[g - this.nameset_base] !== "author" || this.state.tmp.sort_key_flag || !B.length || p !== void 0) return i.call(this, u, g, p, C);
      const y = this.freeters.author.map((h) => this.Item.author.indexOf(h));
      if (y.length !== u.length || y.some((h, b) => h < 0 || b > 0 && h <= y[b - 1])) throw new Error("Rendered names do not own their original known source slots.");
      const M = this.etal_spec[g].freeters, F = y[y.length - 1], X = y[y.length - 2], R = B.filter((h) => !(M === 1 && h.after >= F || M === 2 && h.after >= X && h.after < F));
      if (!R.length) return i.call(this, u, g, p, C);
      const v = [];
      let w = 0;
      for (const h of R) {
        const b = y.indexOf(h.after);
        if (b < w) throw new Error("Native name suppression cannot represent this original source gap.");
        M === 2 && w < u.length - 1 && b === u.length - 1 && (v.push(...u.slice(w, u.length - 1)), w = u.length - 1), v.push(this._joinEtAl(u.slice(w, b + 1))), w = b + 1;
      }
      return w < u.length && v.push(...u.slice(w)), i.call(this, v, g, p, C);
    };
  } }), l;
}
async function ue(e, t, r) {
  const o = new Set(e.map((l) => l.id)).size !== e.length;
  let n;
  const a = [];
  let c = performance.now();
  for (const l of e) {
    performance.now() - c >= 8 && (await new Promise((f) => setTimeout(f, 0)), c = performance.now()), o && (n = void 0);
    try {
      n ??= fe(o ? [l] : e, t, "en-US", "text"), n.updateItems([l.id], true);
      let f;
      if (r === "bibliography") {
        const s = n.makeBibliography();
        if (!s || s[0].bibliography_errors.length) throw new Error("The bibliography could not be formatted.");
        f = s[1].join("");
      } else f = n.makeCitationCluster([{ id: l.id }]);
      a.push({ status: "fulfilled", value: f });
    } catch (f) {
      n = void 0, a.push({ status: "rejected", reason: f });
    }
  }
  return a;
}
let E, ge = 0;
const S = /* @__PURE__ */ new Map();
function me(e, t, r) {
  if (typeof Worker > "u") return ue(e, t, r);
  if (!E) {
    const n = new Worker(new URL("/assets/csl.worker-Chwf5z1h.js", import.meta.url), { type: "module" });
    E = n, n.onmessage = (c) => {
      if (E !== n) return;
      const l = S.get(c.data.id);
      l && (S.delete(c.data.id), l.resolve(c.data.results.map((f) => f.status === "fulfilled" ? f : { status: "rejected", reason: new Error(f.message) })));
    };
    const a = (c) => {
      if (E !== n) return;
      n.terminate(), E = void 0;
      const l = c instanceof ErrorEvent ? c.message : "", f = new Error(`The citation formatter worker failed. Please try again.${l ? ` ${l}` : ""}`);
      S.forEach((s) => s.reject(f)), S.clear();
    };
    n.onerror = a, n.onmessageerror = a;
  }
  const o = ++ge;
  return new Promise((n, a) => {
    S.set(o, { resolve: n, reject: a });
    const c = { id: o, data: e, xml: t, output: r };
    try {
      E.postMessage(c);
    } catch (l) {
      S.delete(o), a(l);
    }
  });
}
const O = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), he = 512;
function pe(e, t, r) {
  return JSON.stringify([e, r, t]);
}
function de(e, t) {
  const r = A.get(e);
  if (r?.xml === t) return A.delete(e), A.set(e, r), r.text;
}
function ye(e, t, r) {
  A.set(e, { xml: t, text: r }), A.size > he && A.delete(A.keys().next().value);
}
const U = "https://answerthiscdn.nyc3.cdn.digitaloceanspaces.com/csl";
class q extends Error {
  style;
  constructor(t, r) {
    super(`Couldn't load the "${t}" citation style: ${r instanceof Error ? r.message : String(r)}`), this.name = "CitationStyleLoadError", this.style = t;
  }
}
const W = async (e) => {
  if (O.has(e)) return O.get(e);
  if (T.has(e)) return T.get(e);
  const t = new AbortController(), r = setTimeout(() => t.abort(new Error("The citation style download timed out. Please try again.")), H), o = fetch(`${U}/${e}`, { credentials: "omit", signal: t.signal }).then(async (n) => {
    if (!n.ok) throw new Error(`HTTP ${n.status} loading ${e}`);
    const a = le(await n.text());
    return O.set(e, a), a;
  }).catch((n) => {
    const a = t.signal.aborted ? t.signal.reason : n;
    throw console.error(`Failed to load CSL file ${e}:`, a), a;
  }).finally(() => {
    clearTimeout(r), T.delete(e);
  });
  return T.set(e, o), o;
}, we = (e) => {
  const t = new DOMParser().parseFromString(e, "application/xml"), r = t.getElementsByTagName("citation")[0], o = r ? [r, ...Array.from(r.getElementsByTagName("*"))] : [];
  return { numeric: o.some((n) => (n.getAttribute("variable") || "").split(" ").includes("citation-number")), note: t.documentElement.getAttribute("class") === "note", superscript: o.some((n) => n.getAttribute("vertical-align") === "sup") };
}, L = async (e) => {
  const t = V.plugins.config.get("@csl").templates, r = $.get(e);
  if (r && t.has(e)) return r;
  const o = _.get(e);
  if (o) return o;
  const n = (async () => {
    let a;
    try {
      const f = (await N()).find((s) => s.id === e);
      if (!f?.filename) throw new Error(`Citation style "${e}" not found. Available styles: ${k.map((s) => s.id).join(", ")}`);
      a = await W(f.filename);
    } catch (l) {
      throw new q(e, l);
    }
    t.add(e, a), j.set(e, a);
    const c = we(a);
    return $.set(e, c), c;
  })();
  _.set(e, n);
  try {
    return await n;
  } finally {
    _.delete(e);
  }
}, be = async (e) => {
  await L(e);
  const t = new DOMParser().parseFromString(j.get(e), "application/xml");
  return Array.from(t.getElementsByTagName("*")).some((r) => (r.getAttribute("variable") || "").split(" ").includes("abstract"));
}, P = /* @__PURE__ */ new Map();
function G(e, t, r) {
  const o = JSON.stringify([t, r]);
  let n = P.get(o);
  if (!n) {
    n = /* @__PURE__ */ new Map(), P.set(o, n);
    const i = n;
    setTimeout(() => {
      P.delete(o);
      const m = [...i.values()];
      I(m.map((u) => u.data), t, r).then((u) => u.forEach((g, p) => {
        g.status === "fulfilled" ? m[p].resolve(g.value) : m[p].reject(g.reason);
      }), (u) => m.forEach((g) => g.reject(u)));
    }, 0);
  }
  const a = JSON.stringify(e), c = n.get(a);
  if (c) return c.promise;
  let l, f;
  const s = new Promise((i, m) => {
    l = i, f = m;
  });
  return n.set(a, { data: e, promise: s, resolve: l, reject: f }), s;
}
function x(e, t, r) {
  const o = e === "citation" ? "in-text citation" : "bibliography citation", n = r instanceof Error ? r.message : "Unknown error";
  return new Error(`Failed to generate ${o} using CSL style "${t}": ${n}`);
}
const Ae = async (e, t) => {
  try {
    return await G(e, t, "citation");
  } catch (r) {
    throw x("citation", t, r);
  }
}, Ee = 30;
function Se() {
  return new Promise((e) => {
    const t = new MessageChannel();
    t.port1.onmessage = () => {
      t.port1.close(), e();
    }, t.port2.postMessage(null);
  });
}
async function Ce(e, t) {
  const r = [];
  let o = performance.now();
  for (let n = 0; n < e.length; n++) performance.now() - o > Ee && (await Se(), o = performance.now()), r.push(t(e[n], n));
  return r;
}
async function I(e, t, r) {
  if (!e.length) return [];
  const o = new Set(e.map((i) => i.id)).size !== e.length;
  try {
    await L(t);
  } catch (i) {
    return e.map(() => ({ status: "rejected", reason: o ? x(r, t, i) : i }));
  }
  const n = j.get(t), a = e.map((i) => pe(r, i, t)), c = [], l = /* @__PURE__ */ new Map();
  if (a.forEach((i, m) => {
    const u = de(i, n);
    if (u !== void 0) c[m] = { status: "fulfilled", value: u };
    else {
      const g = l.get(i);
      g ? g.push(m) : l.set(i, [m]);
    }
  }), !l.size) return c;
  const f = [...l.entries()];
  let s;
  try {
    s = await me(f.map(([, i]) => e[i[0]]), n, r);
  } catch (i) {
    s = f.map(() => ({ status: "rejected", reason: i }));
  }
  return s.forEach((i, m) => {
    const [u, g] = f[m];
    i.status === "fulfilled" && ye(u, n, i.value);
    const p = i.status === "rejected" && o ? { status: "rejected", reason: x(r, t, i.reason) } : i;
    g.forEach((C) => {
      c[C] = p;
    });
  }), c;
}
function ve(e, t) {
  return I(e, t, "citation");
}
function Te(e, t) {
  return I(e, t, "bibliography");
}
const Ne = async (e, t) => {
  try {
    return await G(e, t, "bibliography");
  } catch (r) {
    throw x("bibliography", t, r);
  }
}, xe = async (e) => {
  try {
    const t = k.find((n) => n.id === e);
    if (t) {
      const a = (await N()).find((c) => c.id === e);
      if (a) return { id: e, name: t.name, filename: a.filename };
    }
    const o = (await N()).find((n) => n.id === e);
    return o ? { id: e, name: o.name.replace(/\b\w/g, (n) => n.toUpperCase()), filename: o.filename } : null;
  } catch (t) {
    return console.error("Failed to get citation style info:", t), null;
  }
}, Pe = Object.freeze(Object.defineProperty({ __proto__: null, CSL_BASE_URL: U, CitationStyleLoadError: q, citationStylePrintsAbstract: be, getBibliographies: Te, getBibliography: Ne, getCitation: Ae, getCitationStyleInfo: xe, getCitations: ve, initCitationStyles: Y, loadCslFile: W, loadCslStyles: N, mapInSlices: Ce, registerCitationStyle: L }, Symbol.toStringTag, { value: "Module" }));
export { q as C, Ae as a, ve as b, Te as c, Ne as d, be as e, Pe as f, xe as g, W as l, Ce as m, _e as p, L as r, fe as s };
