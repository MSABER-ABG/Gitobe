;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "c25952dc-3fcc-fe66-dd97-4294b92b0f24");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 361280, 274501, 563607, 811739, 662102, 837253, 543719, (e) => {
  "use strict";
  var t = e.i(391398), r = e.i(613616), n = e.i(892194), o = e.i(191788), a = e.i(594387), i = e.i(849187), l = e.i(25747), s = e.i(367792), c = e.i(400340);
  let u = (e10, t2 = "") => `${s.S.API_HOST}/harness-sessions/${encodeURIComponent(e10)}/html-page-approvals${t2}`, d = (e10) => {
    if ("object" != typeof e10 || null === e10) return false;
    let { kind: t2, target: r2, tools: n2, scopeHash: o2 } = e10;
    return "connector" === t2 && "string" == typeof r2 && Array.isArray(n2) && n2.every((e11) => "string" == typeof e11) && "string" == typeof o2;
  }, p = async (e10) => {
    if (!e10.ok) throw await c.t.fromResponse(e10);
  }, f = (e10) => {
    let t2 = e10?.approvals;
    if (!Array.isArray(t2)) throw Error("The server answered without the approvals");
    return t2.filter(d);
  }, m = async (e10, t2) => {
    let r2 = new URLSearchParams({ pagePath: t2 }), n2 = await fetch(`${u(e10)}?${r2}`, { credentials: "include" });
    await p(n2);
    let o2 = await n2.json();
    if ("string" != typeof o2.workspaceId) throw Error("The server answered without the workspace");
    return { approvals: f(o2), workspaceId: o2.workspaceId };
  }, h = async (e10, t2, r2) => {
    let n2 = await fetch(u(e10), { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pagePath: t2, approvals: r2.map((e11) => ({ kind: "connector", ...e11 })) }) });
    return await p(n2), f(await n2.json());
  }, g = async (e10, t2) => {
    let r2 = await fetch(u(e10, "/revoke"), { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pagePath: t2, kind: "connector", all: true }) });
    return await p(r2), f(await r2.json());
  }, y = async (e10) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e10))), (e11) => e11.toString(16).padStart(2, "0")).join(""), b = (e10, t2) => e10.every((e11) => {
    let r2 = t2.find((t3) => t3.target === e11.target);
    return !!r2 && r2.scopeHash === e11.scopeHash && e11.tools.every((e12) => r2.tools.includes(e12));
  }), w = (e10) => Object.values({ ...e10.params, ...e10.query }).some((e11) => "pattern" in e11);
  e.i(323641);
  var v = e.i(658580), v = v;
  let x = { approvals: null, workspaceId: null, busy: false, unconfirmed: false, unreadable: false, changeError: null, declinedHash: null }, j = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Set(), A = (e10) => JSON.stringify([e10.sessionId, (0, v.o)(e10.pagePath)]), S = (e10) => ($.add(e10), () => {
    $.delete(e10);
  }), O = (e10) => j.get(A(e10)) ?? x, E = (e10, t2) => {
    j.set(A(e10), { ...O(e10), ...t2 }), $.forEach((e11) => e11());
  }, I = (e10) => {
    let t2 = A(e10), r2 = k.get(t2);
    if (r2) return r2;
    let n2 = m(e10.sessionId, e10.pagePath).then((t3) => E(e10, { ...t3, unconfirmed: false, unreadable: false }), () => E(e10, { unreadable: true, changeError: null })).finally(() => k.delete(t2));
    return k.set(t2, n2), n2;
  }, T = (e10) => {
    O(e10).busy || I(e10);
  }, C = (e10, t2) => E(e10, { declinedHash: t2, changeError: null }), P = (e10) => e10 instanceof c.t && void 0 !== e10.status && e10.status >= 400 && e10.status < 500, L = (e10, t2, r2, n2) => {
    if (O(e10).busy) return;
    let o2 = A(e10);
    E(e10, { busy: true, changeError: null }), r2().then(async (t3) => {
      await k.get(o2), E(e10, { ...n2, approvals: t3, unconfirmed: false, unreadable: false, busy: false, changeError: null });
    }, async (r3) => {
      await k.get(o2);
      let n3 = P(r3) && O(e10).unreadable;
      P(r3) || (E(e10, { unconfirmed: true }), await I(e10));
      let a2 = "save" === t2 && O(e10).unconfirmed;
      E(e10, { busy: false, unreadable: a2 || n3, changeError: a2 ? null : t2 });
    });
  };
  var N = e.i(432171), M = e.i(803972), R = e.i(418755), H = e.i(35585), q = e.i(733534);
  let W = ({ onResolve: e10 }) => {
    let t2 = (0, R.g)(H.m), { data: r2 } = (0, N.t)(M.B, { variables: { workspaceId: t2 ?? "" }, skip: !t2, fetchPolicy: "cache-first", errorPolicy: "all" }), n2 = (0, o.useMemo)(() => z(r2?.mcpIntegrations ?? []), [r2]);
    return (0, o.useEffect)(() => {
      e10(n2);
    }, [n2, e10]), null;
  }, z = (e10) => {
    let t2 = /* @__PURE__ */ new Map();
    for (let { customMcpServerId: r2, displayName: n2 } of e10) r2 && n2 && t2.set(r2, n2);
    return t2;
  };
  e.s(["x", 0, ({ enabled: e10, children: r2 }) => {
    let [n2, a2] = (0, o.useState)(q.o);
    return (0, t.jsxs)(q.M.Provider, { value: n2, children: [e10 ? (0, t.jsx)(W, { onResolve: a2 }) : null, r2] });
  }, "e", 0, z], 274501), e.i(727961);
  var D = e.i(976154), _ = e.i(892578), U = e.i(985960);
  let J = (e10) => e10.customMcpServerId ? (0, U.c)({ kind: "custom", serverId: e10.customMcpServerId }) : e10.provider ? (0, U.c)({ kind: "provider", provider: e10.provider }) : null, F = {};
  var B = e.i(872563);
  let K = (e10) => {
    if (null === e10) return null;
    if ("object" != typeof e10) return;
    let { sourcesKey: t2 } = e10;
    return "string" == typeof t2 ? { sourcesKey: t2 } : void 0;
  }, G = /* @__PURE__ */ new Map(), V = [], Z = (0, B.V)(null);
  var Y = e.i(428683), Q = e.i(969641), X = e.i(335799), ee = e.i(676828), et = e.i(555145), er = e.i(918228), en = e.i(903314), eo = e.i(887527), ea = e.i(524473), ei = e.i(541075), el = e.i(358280), es = e.i(103104), ec = e.i(124779);
  let eu = { color: "gray.600", _dark: { color: "gray.400" } }, ed = { color: "gray.700", _dark: { color: "gray.300" } }, ep = { color: "deepocean.800", _dark: { color: "sky.300" } }, ef = ({ source: e10 }) => (0, t.jsxs)(et.f, { spacing: 3, px: 3, py: 2.5, children: [(0, t.jsx)(ec.f, { name: e10.label, size: "sm", icon: (0, t.jsx)(Y.f, { as: "span", display: "flex", ...ep, children: (0, t.jsx)(ei.f, { icon: ea.U2 }) }) }), (0, t.jsxs)(Y.f, { flex: 1, minW: 0, children: [(0, t.jsx)(eo.f, { fontSize: "sm", fontWeight: "medium", noOfLines: 1, children: e10.label }), (0, t.jsx)(eo.f, { fontSize: "xs", noOfLines: 1, wordBreak: "break-all", ...eu, children: e10.host }), e10.sendsText && (0, t.jsx)(eo.f, { fontSize: "xs", mt: 1, ...ed, children: (0, t.jsx)(el.O, { id: "t7mdzu" }) })] })] }), em = ({ sources: e10, sourcesChanged: a2, onAllow: i2, onUseSampleData: l2 }) => {
    let s2 = (0, n.W)("white", "gray.800"), c2 = (0, n.W)("gray.200", "whiteAlpha.200"), u2 = (0, o.useId)(), d2 = e10.length;
    return (0, t.jsxs)(r.f, { role: "region", "aria-labelledby": u2, direction: "column", w: "full", maxW: "440px", maxH: "full", overflowY: "auto", bg: s2, borderRadius: "xl", boxShadow: "lg", sx: { containerType: "inline-size" }, children: [(0, t.jsxs)(Y.f, { role: "group", "aria-labelledby": u2, flexShrink: 1, minH: 0, overflowY: "auto", tabIndex: 0, children: [(0, t.jsxs)(er.f, { spacing: 1, p: 6, pb: 4, children: [(0, t.jsx)(ee.f, { as: "h2", size: "md", id: u2, children: a2 ? (0, t.jsx)(el.O, { id: "ykehWs" }) : (0, t.jsx)(el.O, { id: "umC_ab" }) }), (0, t.jsx)(eo.f, { fontSize: "sm", ...eu, children: a2 ? (0, t.jsx)(el.O, { id: "QaAWpb" }) : (0, t.jsx)(el.O, { id: "_WtFwM", values: { count: d2 } }) })] }), (0, t.jsx)(Y.f, { px: 6, children: (0, t.jsx)(er.f, { spacing: 0, divider: (0, t.jsx)(en.f, { borderColor: c2 }), borderWidth: "1px", borderColor: c2, borderRadius: "lg", children: e10.map((e11) => (0, t.jsx)(ef, { source: e11 }, e11.name)) }) }), (0, t.jsxs)(et.f, { align: "start", spacing: 2, px: 6, pt: 4, children: [(0, t.jsx)(eo.f, { as: "span", fontSize: "xs", ...eu, children: (0, t.jsx)(ei.f, { icon: ea.yG, fixedWidth: true }) }), (0, t.jsx)(eo.f, { fontSize: "xs", ...eu, children: (0, t.jsx)(el.O, { id: "JUiYbD", values: { GAMMA_PROPER_NOUN: es.Wk } }) })] })] }), (0, t.jsx)(Y.f, { flexShrink: 0, p: 6, pt: 4, children: (0, t.jsxs)(X.f, { w: "full", size: "md", spacing: 0, gap: 2, flexWrap: "wrap", justifyContent: "flex-end", sx: { "@container (max-width: 360px)": { flexDirection: "column-reverse", "& > button": { width: "full" } } }, children: [(0, t.jsx)(Q.f, { variant: "plain", onClick: l2, children: (0, t.jsx)(el.O, { id: "FMatFh" }) }), (0, t.jsx)(Q.f, { variant: "solid", onClick: i2, children: (0, t.jsx)(el.O, { id: "-qbXPG" }) })] }) })] });
  };
  var eh = e.i(721455), eg = e.i(148318), ey = e.i(826480), eb = e.i(932786), ew = e.i(285042), ev = e.i(704273), ex = e.i(408122);
  let ej = ({ state: e10, approvals: r2 }) => {
    let { sources: n2 } = r2, o2 = "approved" === e10.kind;
    return (0, t.jsxs)(eh.k, { placement: "bottom-end", autoSelect: false, isLazy: true, children: [(0, t.jsx)(eg.f, { as: Q.f, size: "xs", variant: "ghost", leftIcon: (0, t.jsx)(ei.f, { icon: o2 ? ea.A_ : ea.A9 }), children: o2 ? (0, t.jsx)(el.O, { id: "N6e7D3" }) : (0, t.jsx)(el.O, { id: "b_zjTD" }) }), (0, t.jsxs)(ev.f, { minW: "16rem", maxW: "20rem", children: [(0, t.jsx)(eb.f, { title: ex.X._({ id: "rzRLuV" }), children: n2.map((e11) => (0, t.jsxs)(ew.f, { as: "div", isDisabled: true, opacity: 1, children: [(0, t.jsx)(eo.f, { fontSize: "sm", noOfLines: 1, children: e11.label }), (0, t.jsx)(eo.f, { fontSize: "xs", color: "gray.600", _dark: { color: "gray.400" }, ms: "auto", ps: 2, noOfLines: 1, children: e11.host })] }, e11.name)) }), (0, t.jsx)(ey.f, {}), o2 ? (0, t.jsx)(ew.f, { onClick: r2.revoke, children: (0, t.jsx)(el.O, { id: "K_u_No" }) }) : (0, t.jsx)(ew.f, { onClick: r2.reconsider, children: (0, t.jsx)(el.O, { id: "glckJC" }) })] })] });
  };
  var ek = e.i(40317), e$ = e.i(404529), eA = e.i(531768);
  let eS = ({ approvals: e10 }) => {
    let { state: r2 } = e10;
    return "declined" === r2.kind ? (0, t.jsxs)(ek.f, { status: "warning", flexShrink: 0, py: 2, children: [(0, t.jsx)(eA.f, { children: (0, t.jsx)(ei.f, { icon: ea.A9, fixedWidth: true }) }), (0, t.jsx)(e$.f, { flex: 1, fontSize: "sm", children: (0, t.jsx)(el.O, { id: "ZKGVu4" }) }), (0, t.jsx)(Q.f, { size: "sm", variant: "plain", onClick: e10.reconsider, children: (0, t.jsx)(el.O, { id: "glckJC" }) })] }) : null;
  }, eO = (e10) => {
    if ("object" != typeof e10 || null === e10) return null;
    switch (e10.type) {
      case "ready":
        return e10;
      case "script-error":
        return "string" == typeof e10.message && "number" == typeof e10.line ? e10 : null;
      case "blocked-request":
        return "string" == typeof e10.directive && "string" == typeof e10.url ? e10 : null;
      default:
        return null;
    }
  }, eE = "gamma-html-sandbox";
  var eI = e.i(85583);
  class eT extends Error {
    code;
    constructor(e10, t2) {
      super(t2), this.code = e10;
    }
  }
  let eC = /^[A-Za-z][A-Za-z0-9_]{0,63}$/, eP = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/, eL = [".localhost", ".local", ".internal", ".lan", ".arpa", ".localdomain", ".home", ".corp", ".intranet", ".private", ".test", ".invalid", ".example", ".svc"], eN = /^\/[A-Za-z0-9._~\-/{}]*$/, eM = /^\w+(\[\d+\])*(\.\w+(\[\d+\])*)*$/, eR = (e10) => "object" == typeof e10 && null !== e10 && !Array.isArray(e10), eH = (e10) => "string" == typeof e10 && e10.length > 0 && e10.length <= 200, eq = (e10, t2) => {
    for (let r2 of e10) {
      let e11 = r2.ops.find((e12) => e12.operationId === t2);
      if (e11) return { source: r2, op: e11 };
    }
    return null;
  }, eW = (e10, t2) => Object.keys(e10).find((e11) => !t2.includes(e11)) ?? null, ez = (e10) => {
    if (!eR(e10)) return "must be an OpenAPI document object";
    let t2 = eW(e10, ["openapi", "info", "servers", "paths"]);
    if (t2) return `${t2} isn't supported`;
    if ("string" != typeof e10.openapi || !/^3\.[01]\.\d+$/.test(e10.openapi)) return 'openapi must be "3.1.0" or another 3.0/3.1 version';
    let { info: r2, servers: n2, paths: o2 } = e10;
    if (!eR(r2) || !eH(r2.title)) return "needs info.title";
    if (!eH(r2.description)) return "needs info.description";
    if (!Array.isArray(n2) || 1 !== n2.length || !eR(n2[0])) return "needs exactly one server";
    let a2 = n2[0], i2 = eW(a2, ["url", "description"]);
    if (i2) return `servers[0].${i2} isn't supported`;
    let l2 = eD(a2.url);
    if ("string" == typeof l2) return l2;
    if (!eR(o2) || 0 === Object.keys(o2).length) return "needs at least one path";
    let s2 = [];
    for (let [e11, t3] of Object.entries(o2)) {
      if (!eR(t3)) return `${e11}: must be an object`;
      let r3 = eW(t3, ["get", "summary", "description"]);
      if (r3) return `${e11}: ${r3} isn't supported; only get operations are`;
      if (void 0 === t3.get) return `${e11}: needs a get operation`;
      if (!e11.startsWith("/")) return `${e11}: paths start with /`;
      let n3 = e_(l2.path + e11, e11, t3.get);
      if ("string" == typeof n3) return n3;
      s2.push(n3);
    }
    return s2.length > 20 ? "at most 20 operations" : { title: r2.title, description: r2.description, host: l2.host, ops: s2 };
  }, eD = (e10) => {
    let t2, r2, n2 = "servers[0].url must be an https URL on a public host, like https://api.example.com/v1";
    if ("string" != typeof e10 || e10.length > 200) return n2;
    try {
      t2 = new URL(e10);
    } catch {
      return n2;
    }
    let o2 = t2.pathname.replace(/\/$/, "");
    return "https:" !== t2.protocol || t2.username || t2.password || t2.port || t2.search || t2.hash || e10.includes("{") || e10.replace(/\/$/, "") !== t2.origin + o2 || (r2 = t2.hostname, !eP.test(r2) || eL.some((e11) => r2.endsWith(e11))) || "" !== o2 && (!eN.test(o2) || o2.includes("..")) ? n2 : { host: t2.hostname, path: o2 };
  }, e_ = (e10, t2, r2) => {
    if (!eR(r2)) return `${t2}: get must be an object`;
    let n2 = eW(r2, ["operationId", "summary", "description", "parameters", "responses", "x-gamma-pick", "x-gamma-cache-seconds"]);
    if (n2) return `${t2}: ${n2} isn't supported`;
    let { operationId: o2, summary: a2, parameters: i2, responses: l2 } = r2;
    if ("string" != typeof o2 || !eC.test(o2)) return `${t2}: needs an operationId of letters, digits and _`;
    if (!eH(a2)) return `${o2}: needs a summary`;
    if (!e10.startsWith("/") || e10.includes("//") || e10.length > 200 || !eN.test(e10) || e10.includes("..") || /[{}]/.test(e10.replace(/\{\w+\}/g, ""))) return `${o2}: bad path`;
    let s2 = {}, c2 = {};
    if (void 0 !== i2 && !Array.isArray(i2)) return `${o2}: parameters must be a list`;
    for (let e11 of i2 ?? []) {
      let t3 = eJ(e11);
      if ("string" == typeof t3) return `${o2}: ${t3}`;
      let r3 = "path" === t3.in ? s2 : c2;
      if (Object.hasOwn(s2, t3.name) || Object.hasOwn(c2, t3.name)) return `${o2}: parameter ${t3.name} is declared twice`;
      r3[t3.name] = t3.spec;
    }
    let u2 = [...e10.matchAll(/\{(\w+)\}/g)].map((e11) => e11[1]);
    for (let e11 of u2) if (!Object.hasOwn(s2, e11)) return `${o2}: path uses undeclared {${e11}}`;
    for (let e11 of Object.keys(s2)) if (!u2.includes(e11)) return `${o2}: path parameter ${e11} isn't in the path`;
    let d2 = r2["x-gamma-pick"];
    if (void 0 !== d2 && (!Array.isArray(d2) || d2.length > 50 || !d2.every((e11) => "string" == typeof e11 && eM.test(e11)))) return `${o2}: x-gamma-pick must list field paths`;
    let p2 = r2["x-gamma-cache-seconds"];
    if (void 0 !== p2 && ("number" != typeof p2 || !(p2 >= 0))) return `${o2}: x-gamma-cache-seconds must be a number`;
    let f2 = eU(l2);
    return "object" == typeof f2 && null !== f2 && "problem" in f2 ? `${o2}: ${f2.problem}` : { operationId: o2, summary: a2, path: e10, params: s2, query: c2, ...void 0 !== d2 && { pick: d2 }, ...void 0 !== p2 && { cacheSeconds: p2 }, ...void 0 !== f2 && { sample: f2.value } };
  }, eU = (e10) => {
    if (void 0 === e10) return;
    let t2 = eR(e10) && eR(e10["200"]) ? e10["200"] : null, r2 = t2 && eR(t2.content) && eR(t2.content["application/json"]) ? t2.content["application/json"] : null;
    if (r2 && void 0 !== r2.example) return JSON.stringify(r2.example).length > 16e3 ? { problem: "the 200 example is too large" } : { value: r2.example };
  }, eJ = (e10) => {
    if (!eR(e10)) return "each parameter must be an object";
    let { name: t2 } = e10;
    if ("string" != typeof t2 || !/^[A-Za-z][A-Za-z0-9_.-]{0,31}$/.test(t2)) return `bad parameter name ${String(t2)}`;
    let r2 = eW(e10, ["name", "in", "required", "description", "schema", "style", "explode"]);
    if (r2) return `${t2}: ${r2} isn't supported`;
    if ("path" !== e10.in && "query" !== e10.in) return `${t2}: in must be path or query`;
    if (void 0 !== e10.required && "boolean" != typeof e10.required) return `${t2}: required must be true or false`;
    let n2 = "path" === e10.in || true === e10.required;
    if ("path" === e10.in && false === e10.required) return `${t2}: path parameters are required`;
    let o2 = eB(e10.schema, n2);
    if ("string" == typeof o2) return `${t2}: ${o2}`;
    if ("list" in o2) {
      if ("query" !== e10.in) return `${t2}: arrays are only allowed in query`;
      if ((e10.style ?? "form") !== "form" || false !== e10.explode) return `${t2}: an array needs style: form and explode: false (sent as a=x,y)`;
    } else if (void 0 !== e10.style || void 0 !== e10.explode) return `${t2}: style and explode are only for arrays`;
    if (void 0 !== o2.default) try {
      eG("default", o2, o2.default);
    } catch {
      return `${t2}: default doesn't match its own schema`;
    }
    return { name: t2, in: e10.in, spec: o2 };
  }, eF = (e10, t2) => Array.isArray(e10) && e10.length > 0 && e10.length <= 200 && e10.every((e11) => "string" == typeof e11 && e11.length > 0 && e11.length <= 200 && !(t2 && e11.includes(","))) ? e10 : null, eB = (e10, t2) => {
    if (!eR(e10)) return "needs a schema";
    let r2 = eW(e10, ["type", "enum", "pattern", "maxLength", "minimum", "maximum", "items", "maxItems", "default", "description"]);
    if (r2) return `schema.${r2} isn't supported`;
    let n2 = e10.default;
    if ("array" === e10.type) {
      let { items: r3, maxItems: o3 } = e10, a2 = eR(r3) && "string" === r3.type ? eF(r3.enum, true) : null;
      return !a2 || eW(r3, ["type", "enum"]) ? "array items must be {type: string, enum: [...]} without commas in the values" : !Number.isSafeInteger(o3) || o3 < 1 || o3 > 50 ? "array needs maxItems from 1 to 50" : { required: t2, list: { enum: a2, maxItems: o3 }, ...void 0 !== n2 && { default: n2 } };
    }
    if ("integer" === e10.type) {
      let { minimum: r3, maximum: o3 } = e10;
      return Number.isSafeInteger(r3) && Number.isSafeInteger(o3) && !(r3 > o3) ? { required: t2, integer: { min: r3, max: o3 }, ...void 0 !== n2 && { default: n2 } } : "an integer needs a minimum and maximum";
    }
    if ("string" !== e10.type) return "type must be string, integer or array";
    if (void 0 !== e10.enum) {
      let r3 = eF(e10.enum, false);
      return r3 ? { required: t2, enum: r3, ...void 0 !== n2 && { default: n2 } } : "enum must list non-empty strings";
    }
    let o2 = eK(e10.pattern, e10.maxLength);
    return o2 || { required: t2, pattern: e10.pattern, ...void 0 !== e10.maxLength && { maxLength: e10.maxLength }, ...void 0 !== n2 && { default: n2 } };
  }, eK = (e10, t2) => {
    if ("string" != typeof e10) return "a string needs an enum or a pattern";
    if (!e10.startsWith("^") || !e10.endsWith("$")) return "pattern must be anchored with ^...$";
    let r2 = e10.replace(/\\./g, "x").replace(/\[[^\]]*\]/g, "x");
    if (e10.length > 200 || /[()|]/.test(r2) || (r2.match(/[*+?]|\{\d/g)?.length ?? 0) > 6) return "pattern may not use groups or |, or more than 6 quantifiers";
    if (void 0 !== t2 && (!Number.isSafeInteger(t2) || t2 < 1)) return "maxLength must be a positive integer";
    try {
      new RegExp(e10);
    } catch {
      return "invalid pattern";
    }
    return null;
  }, eG = (e10, t2, r2) => {
    let n2 = r2 ?? t2.default;
    if (void 0 === n2) {
      if (!t2.required) return;
      throw new eT("bad-args", `${e10} is required`);
    }
    if ("list" in t2) {
      let { enum: r3, maxItems: o3 } = t2.list;
      if (!Array.isArray(n2) || 0 === n2.length || n2.length > o3 || new Set(n2).size !== n2.length || !n2.every((e11) => "string" == typeof e11 && r3.includes(e11))) throw new eT("bad-args", `${e10} must be a list of 1 to ${o3} different values from ${r3.join(", ")}`);
      return n2.join(",");
    }
    if ("enum" in t2) {
      if ("string" != typeof n2 || !t2.enum.includes(n2)) throw new eT("bad-args", `${e10} must be one of ${t2.enum.join(", ")}`);
      return n2;
    }
    if ("integer" in t2) {
      let { min: r3, max: o3 } = t2.integer;
      if ("number" != typeof n2 && "string" != typeof n2) throw new eT("bad-args", `${e10} must be an integer`);
      let a2 = Number(n2);
      if (!Number.isInteger(a2) || a2 < r3 || a2 > o3) throw new eT("bad-args", `${e10} must be an integer from ${r3} to ${o3}`);
      return String(a2);
    }
    let o2 = Math.min(t2.maxLength ?? 32, 32);
    if ("string" != typeof n2 || n2.length > o2 || !RegExp(`^(?:${t2.pattern})$`).test(n2)) throw new eT("bad-args", `${e10} doesn't match ${t2.pattern}`);
    return n2;
  }, eV = (e10, t2, r2) => {
    let { params: n2, query: o2 } = t2;
    for (let e11 of Object.keys(r2)) if (!Object.hasOwn(n2, e11) && !Object.hasOwn(o2, e11)) throw new eT("bad-args", `Unknown argument ${e11}`);
    let a2 = (e11) => Object.hasOwn(r2, e11) ? r2[e11] : void 0, i2 = t2.path.replace(/\{(\w+)\}/g, (e11, t3) => encodeURIComponent(eG(t3, n2[t3], a2(t3)) ?? "")), l2 = new URL(`https://${e10.host}${i2}`);
    if (l2.search = Object.entries(o2).flatMap(([e11, t3]) => {
      let r3 = eG(e11, t3, a2(e11));
      if (void 0 === r3) return [];
      let n3 = "list" in t3 ? r3.split(",") : [r3];
      return `${encodeURIComponent(e11)}=${n3.map(encodeURIComponent).join(",")}`;
    }).join("&"), l2.host !== e10.host || l2.pathname !== i2) throw new eT("bad-args", "The URL left the declared path");
    return l2.toString();
  }, eZ = (e10, t2) => e10.pick?.length ? Object.fromEntries(e10.pick.map((e11) => [e11, ((e12, t3) => {
    let r2 = e12;
    for (let e13 of t3.split(".")) {
      let t4 = e13.match(/^(\w+)((?:\[\d+\])*)$/);
      if (!t4) return null;
      for (let e14 of [t4[1], ...[...t4[2].matchAll(/\[(\d+)\]/g)].map((e15) => Number(e15[1]))]) {
        if ("object" != typeof r2 || null === r2 || !Object.hasOwn(r2, e14)) return null;
        r2 = r2[e14];
      }
    }
    return r2 ?? null;
  })(t2, e11)])) : t2, eY = (e10) => {
    let { type: t2, text: r2, resource: n2 } = e10 ?? {};
    return "text" === t2 && "string" == typeof r2 ? r2 : "resource" === t2 && "string" == typeof n2?.text ? n2.text : void 0;
  }, eQ = /^([A-Za-z0-9_.-]+?)__[A-Za-z0-9_.-]+$/, eX = (e10) => "object" == typeof e10 && null !== e10 && !Array.isArray(e10), e0 = (e10) => "string" == typeof e10 && "" !== e10.trim() && e10.length <= 300, e1 = (e10, t2) => {
    for (let r2 of e10) {
      let e11 = r2.tools.find((e12) => e12.name === t2);
      if (e11) return { connector: r2, tool: e11 };
    }
    return null;
  }, e2 = async ({ source: e10, op: t2, args: r2, cache: n2, signal: o2, fetch: a2 = fetch, now: i2 = Date.now, staleOk: l2 = false }) => {
    let s2 = eV(e10, t2, r2);
    if (o2?.aborted) throw new eT("upstream-error", "Cancelled");
    let c2 = JSON.stringify([t2.operationId, t2.pick ?? null, s2]), u2 = n2.get(c2);
    if (u2 && (l2 || u2.expiresAt > i2())) return u2.value;
    let d2 = new AbortController(), p2 = setTimeout(() => d2.abort(), 5e3), f2 = () => d2.abort();
    o2?.addEventListener("abort", f2);
    try {
      let e11, r3 = await a2(s2, { method: "GET", headers: { accept: "application/json" }, credentials: "omit", redirect: "error", referrerPolicy: "no-referrer", mode: "cors", cache: "no-store", signal: d2.signal }).catch(() => {
        throw d2.signal.aborted && !o2?.aborted ? new eT("timeout", "The data source timed out") : new eT("upstream-error", "The request failed");
      });
      if (!r3.ok) throw new eT("upstream-error", `The data source returned ${r3.status}`);
      if (!(r3.headers.get("content-type") ?? "").includes("json")) throw new eT("upstream-error", "The data source did not return JSON");
      try {
        e11 = JSON.parse(await e3(r3, d2.signal));
      } catch (e12) {
        if (e12 instanceof eT) throw e12;
        if (d2.signal.aborted && !o2?.aborted) throw new eT("timeout", "The data source timed out");
        throw new eT("upstream-error", "The data source returned invalid JSON");
      }
      let l3 = eZ(t2, e11);
      if (JSON.stringify(l3).length > 256e3) throw new eT("too-large", "The result is too large; narrow it with pick");
      let u3 = Math.min(Math.max(t2.cacheSeconds ?? 10, 5), 300);
      return n2.delete(c2), n2.set(c2, { expiresAt: i2() + 1e3 * u3, value: l3 }), n2.size > 200 && n2.delete(n2.keys().next().value), l3;
    } finally {
      clearTimeout(p2), d2.abort(), o2?.removeEventListener("abort", f2);
    }
  }, e3 = async (e10, t2) => {
    if (Number(e10.headers.get("content-length")) > 2e6) throw e4();
    if (!e10.body) return "";
    let r2 = e10.body.getReader(), n2 = () => void r2.cancel();
    t2.addEventListener("abort", n2), t2.aborted && n2();
    try {
      let e11 = await e5(r2);
      if (t2.aborted) throw Error("aborted");
      return e11;
    } finally {
      t2.removeEventListener("abort", n2);
    }
  }, e5 = async (e10) => {
    let t2 = new TextDecoder(), r2 = 0, n2 = "";
    for (; ; ) {
      let { done: o2, value: a2 } = await e10.read();
      if (o2) break;
      if ((r2 += a2.byteLength) > 2e6) throw e10.cancel(), e4();
      n2 += t2.decode(a2, { stream: true });
    }
    return n2 + t2.decode();
  }, e4 = () => new eT("too-large", "The data source response is too large"), e6 = (e10) => {
    if ("object" != typeof e10 || null === e10) return null;
    let { type: t2, id: r2, operationId: n2, args: o2 } = e10;
    return "call" !== t2 || !Number.isSafeInteger(r2) || "string" != typeof n2 || "object" != typeof o2 || null === o2 || Array.isArray(o2) ? null : e10;
  }, e8 = /* @__PURE__ */ new Set(["upstream-error", "timeout", "too-large", "rate-limited"]), e7 = (e10 = Date.now) => {
    let t2 = [];
    return { take() {
      let r2 = e10();
      for (; t2.length > 0 && t2[0] <= r2 - 1e4; ) t2.shift();
      return !(t2.length >= 60) && (t2.push(r2), true);
    } };
  }, e9 = /<script\b[^>]*\btype\s*=\s*["']?application\/gamma-data-sources\+json["']?[^>]*>([\s\S]*?)<\/script\s*>/i, te = /<script\b[^>]*\btype\s*=\s*["']?application\/gamma-connectors\+json["']?[^>]*>([\s\S]*?)<\/script\s*>/i, tt = (e10, t2) => {
    let r2 = e10.exec(t2);
    if (!r2) return { kind: "none" };
    try {
      return { data: JSON.parse(r2[1]) };
    } catch (e11) {
      return { kind: "invalid", error: `not valid JSON (${e11 instanceof Error ? e11.message : String(e11)})` };
    }
  }, tr = (e10) => {
    let t2 = ((e11) => {
      let t3 = tt(te, e11);
      if (!("data" in t3)) return t3;
      let r3 = ((e12) => {
        if (!Array.isArray(e12)) return { error: "The spec must be an array" };
        if (0 === e12.length || e12.length > 20) return { error: "Declare 1 to 20 connectors" };
        let t4 = [], r4 = /* @__PURE__ */ new Set();
        for (let [n2, o2] of e12.entries()) {
          let e13, a2 = `connectors[${n2}]`;
          if (!eX(o2)) return { error: `${a2} must be an object` };
          let { label: i2, reason: l2, tools: s2 } = o2;
          if (!e0(i2) || !e0(l2)) return { error: `${a2}: label and reason are required` };
          if (!eX(s2)) return { error: `${a2}.tools must be an object` };
          let c2 = Object.keys(s2);
          if (0 === c2.length || c2.length > 100) return { error: `${a2}: declare 1 to 100 tools` };
          let u2 = [];
          for (let t5 of c2) {
            let r5 = s2[t5], n3 = t5.length <= 200 ? eQ.exec(t5) : null;
            if (!n3) return { error: `${a2}.tools.${t5}: bad tool name` };
            if (void 0 !== e13 && n3[1] !== e13) return { error: `${a2}: every tool must be from one app` };
            if (e13 = n3[1], !eX(r5) || !e0(r5.summary)) return { error: `${a2}.tools.${t5}: summary is required` };
            if (void 0 !== r5.write && false !== r5.write) return { error: `${a2}.tools.${t5}: pages can only read` };
            u2.push({ name: t5, summary: r5.summary, ...void 0 === r5.sample ? {} : { sample: r5.sample } });
          }
          if (!e13 || r4.has(e13)) return { error: `${a2}: declare each app once` };
          r4.add(e13), t4.push({ app: e13, label: i2, reason: l2, tools: u2 });
        }
        return { spec: t4 };
      })(t3.data);
      return "error" in r3 ? { kind: "invalid", error: r3.error } : { kind: "valid", spec: r3.spec };
    })(e10);
    if ("invalid" === t2.kind) return { kind: "invalid", block: "connectors", error: t2.error };
    let r2 = ((e11) => {
      let t3 = tt(e9, e11);
      if (!("data" in t3)) return t3;
      let r3 = ((e12) => {
        if (!Array.isArray(e12) || 0 === e12.length) return { error: "the block must be a non-empty list of OpenAPI documents" };
        if (e12.length > 10) return { error: "at most 10 OpenAPI documents" };
        let t4 = [], r4 = /* @__PURE__ */ new Set();
        for (let [n2, o2] of e12.entries()) {
          let e13 = eR(o2) && eR(o2.info) && eH(o2.info.title) ? o2.info.title : `document ${n2 + 1}`, a2 = ez(o2);
          if ("string" == typeof a2) return { error: `${e13}: ${a2}` };
          for (let t5 of a2.ops) {
            if (r4.has(t5.operationId)) return { error: `${e13}: operationId ${t5.operationId} is used twice` };
            r4.add(t5.operationId);
          }
          t4.push(a2);
        }
        return { spec: t4 };
      })(t3.data);
      return "error" in r3 ? { kind: "invalid", error: r3.error } : { kind: "valid", spec: r3.spec };
    })(e10);
    return "valid" === t2.kind ? "none" !== r2.kind ? { kind: "invalid", block: "data-sources", error: "a page with connectors can't also declare public data sources; remove this block or put the public data on another page" } : { kind: "connectors", connectors: t2.spec } : "none" === r2.kind ? null : "invalid" === r2.kind ? { kind: "invalid", block: "data-sources", error: r2.error } : { kind: "public", spec: r2.spec, sourcesKey: tn(r2.spec) };
  }, tn = (e10) => to(e10, (e11, t2) => "sample" === e11 && 4 === t2.length && "ops" === t2[1]), to = (e10, t2, r2 = []) => {
    if (Array.isArray(e10)) return `[${e10.map((e11) => to(e11, t2, [...r2, "[]"])).join(",")}]`;
    if ("object" == typeof e10 && null !== e10) {
      let n2 = Object.keys(e10).sort().filter((e11) => !t2(e11, [...r2, e11])).map((n3) => `${JSON.stringify(n3)}:${to(e10[n3], t2, [...r2, n3])}`);
      return `{${n2.join(",")}}`;
    }
    return JSON.stringify(e10) ?? "null";
  };
  e.s(["J", 0, tr, "e", 0, (e10) => {
    let t2 = tr(e10);
    return t2?.kind === "invalid" ? { block: t2.block, error: t2.error } : null;
  }], 563607);
  var ta = e.i(158417);
  let ti = "production" === s.S.APPLICATION_ENVIRONMENT ? "https://gammausercontent.app/agent" : "https://gammausercontent-staging.app/agent", tl = ["https://cdn.gamma.app", "https://cdn-staging.gamma.app"], ts = ["https://static.gamma.app", "https://use.typekit.net"], tc = `default-src 'none'; script-src 'unsafe-inline' https://cdnjs.cloudflare.com; style-src 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com ${["https://assets.api.gamma.app", "https://assets.api.staging.gamma.app", ...ts, "https://p.typekit.net"].join(" ")}; font-src https://fonts.gstatic.com https://cdnjs.cloudflare.com data: ${[...tl, ...ts].join(" ")}; img-src data: blob: ${tl.join(" ")}; media-src data: blob: ${tl.join(" ")}; connect-src 'none'; frame-src 'none'; worker-src 'none'; object-src 'none'; manifest-src 'none'; base-uri 'none'; form-action 'none'`, tu = { sandbox: "allow-scripts allow-forms", allow: "", referrerpolicy: "no-referrer" }, td = (e10) => e10.replace(/&/g, "&amp;").replace(/"/g, "&quot;"), tp = Object.entries(tu).map(([e10, t2]) => `${e10}="${t2}"`).join(" "), tf = (e10, t2) => {
    let r2 = void 0 === t2 ? "" : ` name="${td(t2)}"`;
    return `<!doctype html><meta http-equiv="Content-Security-Policy" content="frame-src 'none'"><style>html,body{margin:0;height:100%}iframe{display:block;border:0;width:100%;height:100%;background:#fff}</style><iframe ${tp}${r2} srcdoc="${td(e10)}"></iframe>`;
  }, tm = (e10) => {
    let t2 = e10?.contentWindow?.frames;
    return t2 && t2.length > 0 ? t2[0] : null;
  };
  e.s(["U", 0, tf, "V", 0, tm], 811739);
  let th = ({ contentFrameDocument: e10, title: r2, contentFrameName: n2, nonce: a2, onChannel: i2, onLoad: l2, hosted: s2 = false, ref: c2 }) => {
    let u2 = (0, o.useRef)(null), d2 = (0, o.useMemo)(() => tf(e10, n2), [e10, n2]);
    (0, o.useImperativeHandle)(c2, () => u2.current);
    let p2 = (0, o.useRef)(i2);
    return p2.current = i2, (0, o.useLayoutEffect)(() => (function({ frameWindow: e11, nonce: t2, onChannel: r3 }) {
      let n3 = [], o2 = () => n3.forEach((e12) => e12.close()), a3 = (a4) => {
        var i3;
        let l3, s3 = e11();
        if (!s3 || a4.source !== s3) return;
        let c3 = "object" == typeof (l3 = i3 = a4.data) && null !== l3 && l3.source === eE && "connect" === i3.type && "string" == typeof i3.nonce ? i3 : null;
        if (!c3 || c3.nonce !== t2) return;
        let [u3, d3 = null] = a4.ports;
        u3 && (o2(), n3 = a4.ports, r3({ main: u3, data: d3 }));
      };
      return window.addEventListener("message", a3), () => {
        window.removeEventListener("message", a3), o2(), n3 = [];
      };
    })({ frameWindow: () => tm(u2.current), nonce: a2, onChannel: (e11) => {
      p2.current ? p2.current(e11) : (e11.main.close(), e11.data?.close());
    } }), [a2]), (0, o.useLayoutEffect)(() => {
      if (!s2) return;
      let e11 = (e12) => {
        let t2 = u2.current?.contentWindow;
        t2 && e12.source === t2 && e12.data?.type === ta.g3 && t2.postMessage({ type: ta.Cu, html: d2 }, "*");
      };
      return window.addEventListener("message", e11), () => window.removeEventListener("message", e11);
    }, [s2, d2]), (0, t.jsx)(Y.f, { as: "iframe", ref: u2, title: r2, ...s2 ? { src: ti } : { srcDoc: d2 }, onLoad: l2, sandbox: tu.sandbox, allow: tu.allow, referrerPolicy: tu.referrerpolicy, w: "100%", h: "100%", border: "0", bg: "white" }, s2 ? d2 : void 0);
  };
  function tg(e10, t2) {
    let r2 = document.currentScript, n2 = r2?.getAttribute("data-nonce") ?? "", o2 = r2?.hasAttribute("data-bridge") ?? false;
    r2?.remove();
    let a2 = parent.parent, [i2, l2] = t2.openHostChannel(a2, e10.messageSource, n2, o2 ? 2 : 1);
    t2.announceReady(i2.send), t2.removeWebRtc(), t2.disableStorage(), t2.keepNavigationInPage(), t2.reportProblems(i2.send), t2.retryGammaImages(e10.retryImageHosts), l2 && t2.installDataBridge(l2), t2.installStreamReceiver?.(i2);
  }
  let ty = { messageSource: eE, retryImageHosts: tl }, tb = `${Object.entries({ openHostChannel: function(e10, t2, r2, n2) {
    let o2 = Reflect.apply, a2 = Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data").get, i2 = [], l2 = [];
    for (let e11 = 0; e11 < n2; e11++) {
      let e12 = new MessageChannel();
      i2.push(e12.port1), l2.push(e12.port2);
    }
    let { postMessage: s2, start: c2, addEventListener: u2 } = i2[0];
    try {
      e10.postMessage({ type: "connect", source: t2, nonce: r2 }, "*", l2);
    } catch {
    }
    return i2.map((e11) => ({ send(t3) {
      try {
        return o2(s2, e11, [t3]), true;
      } catch {
        return false;
      }
    }, listen(t3) {
      o2(u2, e11, ["message", (e12) => t3(o2(a2, e12, []))]), o2(c2, e11, []);
    } }));
  }, announceReady: function(e10) {
    window.addEventListener("load", () => e10({ type: "ready" }));
  }, removeWebRtc: function() {
    let e10 = (e11) => {
      for (let t2 of ["RTCPeerConnection", "webkitRTCPeerConnection", "RTCDataChannel", "RTCSessionDescription", "RTCIceCandidate"]) try {
        Object.defineProperty(e11, t2, { value: void 0, configurable: false, writable: false });
      } catch {
      }
    };
    e10(window);
    try {
      let t2 = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "contentWindow");
      Object.defineProperty(HTMLIFrameElement.prototype, "contentWindow", { configurable: false, get() {
        let r3 = t2.get.call(this);
        return r3 && e10(r3), r3;
      } });
      let r2 = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "contentDocument");
      Object.defineProperty(HTMLIFrameElement.prototype, "contentDocument", { configurable: false, get() {
        let t3 = r2.get.call(this);
        return t3?.defaultView && e10(t3.defaultView), t3;
      } });
    } catch {
    }
  }, disableStorage: function() {
    for (let e10 of ["localStorage", "sessionStorage"]) try {
      Object.defineProperty(window, e10, { value: void 0, configurable: false, writable: false });
    } catch {
    }
  }, keepNavigationInPage: function() {
    window.open = () => null, document.addEventListener("click", (e10) => {
      let t2 = e10.composedPath().find((e11) => e11 instanceof Element && e11.matches("a, area")), r2 = t2?.getAttribute("href") ?? t2?.getAttributeNS("http://www.w3.org/1999/xlink", "href");
      null == r2 || r2.startsWith("#") || e10.preventDefault();
    }, true);
  }, reportProblems: function(e10) {
    window.addEventListener("error", (t3) => {
      e10({ type: "script-error", message: String(t3.message || "Script error"), line: t3.lineno || 0 });
    }), window.addEventListener("unhandledrejection", (t3) => {
      e10({ type: "script-error", message: `Unhandled rejection: ${String(t3.reason)}`, line: 0 });
    });
    let t2 = console.error;
    console.error = function(...r2) {
      let n2;
      try {
        n2 = r2.map(String).join(" ");
      } catch {
        n2 = "an object that cannot be printed";
      }
      return e10({ type: "script-error", message: `console.error: ${n2}`, line: 0 }), t2.apply(console, r2);
    }, document.addEventListener("securitypolicyviolation", (t3) => {
      "enforce" === t3.disposition && e10({ type: "blocked-request", directive: t3.effectiveDirective, url: t3.blockedURI });
    });
  }, retryGammaImages: function(e10) {
    let t2 = [1e3, 2e3, 4e3], r2 = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", n2 = document.createElement("style");
    n2.textContent = "img[data-gamma-retrying]{background:#e8eaed}", (document.head ?? document.documentElement).appendChild(n2), document.addEventListener("error", (n3) => {
      let o2 = n3.target;
      if (!(o2 instanceof HTMLImageElement)) return;
      let a2 = o2.getAttribute("src") ?? "";
      if (a2 === r2) return;
      let i2 = a2 === o2.getAttribute("data-gamma-src") ? Number(o2.getAttribute("data-gamma-retry") ?? 0) : 0, l2 = t2[i2];
      ((t3) => {
        try {
          return e10.includes(new URL(t3).origin);
        } catch {
          return false;
        }
      })(a2) && void 0 !== l2 ? (o2.setAttribute("data-gamma-src", a2), o2.setAttribute("data-gamma-retry", String(i2 + 1)), o2.setAttribute("data-gamma-retrying", ""), o2.setAttribute("src", r2), setTimeout(() => {
        o2.getAttribute("src") === r2 && o2.setAttribute("src", a2);
      }, l2)) : o2.removeAttribute("data-gamma-retrying");
    }, true), document.addEventListener("load", (e11) => {
      let t3 = e11.target;
      t3 instanceof HTMLImageElement && t3.getAttribute("src") !== r2 && t3.removeAttribute("data-gamma-retrying");
    }, true);
  }, installDataBridge: function(e10) {
    let t2 = /* @__PURE__ */ new Map(), r2 = 0;
    e10.listen((e11) => {
      "number" == typeof e11?.id && t2.get(e11.id)?.(e11);
    });
    let n2 = {};
    Object.defineProperty(n2, "connectors", { value: Object.freeze({ call: (n3, o2) => new Promise((a2, i2) => {
      let l2 = (e11, t3) => i2(Object.assign(Error(t3), { code: e11 })), s2 = o2 ?? {};
      if ("object" != typeof s2 || Array.isArray(s2)) return void l2("bad-args", "Arguments must be an object");
      let c2 = ++r2, u2 = setTimeout(() => {
        t2.delete(c2), l2("unavailable", "Live data is not available here");
      }, 15e3);
      t2.set(c2, (e11) => {
        clearTimeout(u2), t2.delete(c2), e11.ok ? a2(e11.value) : l2(String(e11.error.code), String(e11.error.message));
      });
      let d2 = { type: "call", id: c2, operationId: String(n3), args: s2 };
      e10.send(d2) || (clearTimeout(u2), t2.delete(c2), l2("bad-args", "Arguments must be plain data"));
    }) }), enumerable: true }), Object.defineProperty(window, "gamma", { value: n2, writable: true, configurable: true });
  } }).map(([e10, t2]) => `${e10}: ${t2.toString()}`).join(", ")}`, tw = (e10) => `(${tg.toString()})(${JSON.stringify(ty)}, {${tb}${e10 ? `, installStreamReceiver: ${e10}` : ""}});`, tv = tw();
  function tx({ csp: e10, style: t2, preloadAttributes: r2 = "", preloadScript: n2 = tv, rest: o2 }) {
    let a2 = e10.replace(/"/g, "&quot;"), i2 = void 0 === t2 ? "" : `<style>${t2}</style>`;
    return `<!doctype html><base href="about:srcdoc"><meta http-equiv="Content-Security-Policy" content="${a2}">${i2}<script${r2}>${n2}<\/script>${o2}`;
  }
  let tj = /^(?:\s|<!--[\s\S]*?-->|<!doctype[^>]*>)*/i, tk = (e10) => ` data-nonce="${e10.replace(/[^A-Za-z0-9_-]/g, "")}"`, t$ = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e10) => e10.toString(16).padStart(2, "0")).join("");
  e.s(["f", 0, ({ html: e10, title: c2, contentFrameName: u2, onLoad: d2, hosted: p2, onCoreMessage: f2, onDataPort: m2, dataSources: v2, wrapFrame: x2 = (e11) => e11, renderToolbar: j2 = () => null }) => {
    var k2;
    let $2, A2, E2, I2 = void 0 === v2 || "sample" === v2 ? null : v2, P2 = void 0 !== v2, R2 = (0, o.useMemo)(() => {
      if (!P2) return null;
      let t2 = tr(e10);
      return t2?.kind === "public" ? t2 : null;
    }, [e10, P2]), H2 = (k2 = R2 && I2 ? { kind: "public", page: I2, sources: R2.spec.map((e11, t2) => ({ name: `${t2}:${e11.host}`, label: e11.title, host: e11.host, sendsText: e11.ops.some(w) })), sourcesKey: R2.sourcesKey } : null, $2 = ((e11) => {
      let t2 = (0, i.S)("harnessHtmlGeneration"), { user: r2 } = (0, l.G)(), n2 = (0, a.L)(), s2 = (0, o.useCallback)((e12) => n2 ? n2.store.subscribe(e12) : () => {
      }, [n2]), c3 = (0, o.useSyncExternalStore)(s2, () => n2?.store.getState().selectedId ?? null, () => null);
      return ((e12, { userId: t3, sessionId: r3, htmlGeneration: n3 }) => null !== e12 && t3 ? "html-file" === e12.kind ? { ...e12, userId: t3 } : n3 && r3 ? { ...e12, userId: t3, sessionId: r3 } : null : null)(e11, { userId: r2?.id ?? null, sessionId: c3, htmlGeneration: t2 });
    })(k2?.page ?? null), A2 = ((e11, t2) => {
      let r2 = e11?.connectors ?? null, n2 = t2?.sessionId ?? null, a2 = t2?.pagePath ?? null, i2 = ((e12) => {
        let [t3, r3] = (0, o.useState)(null);
        return (0, o.useEffect)(() => {
          if (null === e12) return;
          let t4 = true;
          return y(e12).then((n3) => {
            t4 && r3({ text: e12, hex: n3 });
          }), () => {
            t4 = false;
          };
        }, [e12]), t3?.text === e12 ? t3.hex : null;
      })(r2?.html ?? null), l2 = (0, o.useMemo)(() => r2 ? r2.spec.map((e12) => ({ target: e12.app, tools: e12.tools.map((e13) => e13.name) })) : null, [r2]), s2 = null !== r2, c3 = (0, o.useMemo)(() => s2 && null !== n2 && null !== a2 ? { sessionId: n2, pagePath: a2 } : null, [s2, n2, a2]), u3 = (0, o.useSyncExternalStore)(S, () => c3 ? O(c3) : null, () => null);
      (0, o.useEffect)(() => {
        c3 && T(c3);
      }, [c3]);
      let d3 = ((e12, t3) => {
        let r3 = null === e12 || null === t3, { data: n3, error: a3, refetch: i3 } = (0, N.t)(M.B, { variables: { workspaceId: e12 ?? "" }, skip: r3, fetchPolicy: "cache-and-network" }), l3 = n3 ? new Set(n3.mcpIntegrations.filter((e13) => e13.enabled && e13.status === D.eh.Connected).map(J)) : null, s3 = !r3 && !!a3 && !n3 && t3.some((e13) => e13.startsWith(_.Z)), c4 = r3 || s3 ? null : a3 && !n3 ? [] : l3 && t3.filter((e13) => !l3.has(e13)), u4 = (c4?.length ?? 0) > 0, d4 = (0, o.useCallback)(() => {
          i3().catch(() => void 0);
        }, [i3]);
        (0, o.useEffect)(() => {
          if (u4) return window.addEventListener("focus", d4), () => window.removeEventListener("focus", d4);
        }, [u4, d4]);
        let p4 = (0, o.useMemo)(() => n3 ? Object.fromEntries([...z(n3.mcpIntegrations)].map(([e13, t4]) => [(0, _.U)({ kind: "custom", serverId: e13 }), t4])) : F, [n3]);
        return { missing: c4, names: r3 ? F : p4, failed: s3, refetch: d4 };
      })(u3?.workspaceId ?? null, l2?.map((e12) => e12.target) ?? null), p3 = (0, o.useMemo)(() => r2 && c3 && null !== i2 ? { ...c3, spec: r2.spec, scopeHash: i2 } : null, [r2, c3, i2]);
      if (!e11 || !r2 || !c3 || !u3) return null;
      let f3 = null === i2 ? null : (l2 ?? []).map((e12) => ({ ...e12, scopeHash: i2 })), m3 = u3.unreadable ? "load" : u3.changeError, w2 = m3 ?? (d3.failed ? "load" : null), v3 = (({ wanted: e12, stored: t3, declined: r3, missing: n3, busy: o2, unconfirmed: a3, readFailed: i3 }) => {
        if (o2) return { kind: "loading" };
        let l3 = !a3 && !i3 && null !== e12 && null !== t3 && n3?.length === 0 && b(e12, t3);
        return r3 && !l3 ? { kind: "declined" } : i3 ? { kind: "unreadable" } : !a3 && e12 && t3 && n3 ? n3.length > 0 ? { kind: "needs-connection", missing: n3 } : b(e12, t3) ? { kind: "approved" } : { kind: "needs-approval", sourcesChanged: t3.length > 0 } : { kind: "loading" };
      })({ wanted: f3, stored: u3.approvals, declined: null !== i2 && u3.declinedHash === i2, missing: d3.missing, busy: u3.busy, unconfirmed: u3.unconfirmed, readFailed: "load" === w2 }), x3 = () => L(c3, "revoke", () => g(c3.sessionId, c3.pagePath), { declinedHash: i2 });
      return { state: v3, error: w2, sources: e11.sources.map((e12) => {
        let t3 = e12.connector && d3.names[e12.connector.app];
        return t3 && e12.connector ? { ...e12, connector: { ...e12.connector, name: t3 } } : e12;
      }), approveAll: () => {
        f3 && L(c3, "save", () => h(c3.sessionId, c3.pagePath, f3), { declinedHash: null });
      }, decline: () => {
        null !== i2 && C(c3, i2);
      }, reconsider: () => C(c3, null), revoke: x3, retry: () => {
        "revoke" === m3 ? x3() : (T(c3), d3.failed && d3.refetch());
      }, connectors: p3 };
    })(k2?.kind === "connectors" ? k2 : null, $2?.kind === "workspace-file" ? $2 : null), E2 = ((e11, t2) => {
      var r2;
      let n2, a2, i2 = t2 && e11 ? (n2 = "html-file" === t2.kind ? `agents:html-file-data-approval:v1:${JSON.stringify([t2.userId, t2.docId])}` : `agents:html-data-approval:v1:${JSON.stringify([t2.userId, t2.sessionId, t2.pagePath])}`, (a2 = G.get(n2)) || (a2 = (0, B.K)({ key: n2, defaultValue: null, parse: K }), G.set(n2, a2)), a2) : Z, l2 = i2.useValue(), [s2, c3] = (0, o.useState)(null), u3 = e11 ? JSON.stringify([e11.page, e11.sourcesKey]) : null, d3 = t2 && e11 ? (r2 = s2 === u3, l2?.sourcesKey === e11.sourcesKey ? { kind: "approved" } : r2 ? { kind: "declined" } : { kind: "needs-approval", sourcesChanged: null !== l2 }) : { kind: "off" };
      return { connectors: null, state: d3, error: null, sources: e11?.sources ?? V, approveAll: () => {
        "off" !== d3.kind && e11 && i2.set({ sourcesKey: e11.sourcesKey });
      }, decline: () => {
        c3(u3);
      }, reconsider: () => {
        c3(null);
      }, revoke: () => {
        i2.set(null), c3(u3);
      }, retry: () => {
      } };
    })(k2?.kind === "public" ? k2 : null, $2), A2 ?? E2), { state: q2 } = H2, W2 = "approved" === q2.kind, U2 = ((e11, t2, r2 = null) => {
      let [n2] = (0, o.useState)(e7), a2 = (0, o.useMemo)(() => e11 ? { spec: e11, cache: /* @__PURE__ */ new Map() } : null, [e11]), i2 = (0, o.useMemo)(() => r2 ? { spec: r2.spec, pagePath: r2.pagePath, scopeHash: r2.scopeHash, call: /* @__PURE__ */ ((e12, t3 = fetch) => async (r3, n3) => {
        let o2, a3;
        try {
          o2 = await t3(`${s.S.API_HOST}/harness-sessions/${encodeURIComponent(e12)}/html-page-connector-calls`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(r3), signal: n3 });
        } catch {
          throw new eT("upstream-error", "The connector call failed");
        }
        if (!o2.ok) throw ((e13) => {
          switch (e13) {
            case 403:
              return new eT("not-approved", "The viewer has not allowed this connector tool on this page");
            case 413:
              return new eT("too-large", "The result is too large");
            case 429:
              return new eT("rate-limited", "Too many connector calls");
            default:
              return new eT("upstream-error", "The connector call failed");
          }
        })(o2.status);
        let i3 = await o2.json().catch(() => null);
        if (!i3) throw new eT("upstream-error", "The connector call failed");
        if ("object" == typeof (a3 = i3.result) && null !== a3 && true === a3.isError) throw new eT("upstream-error", "The connector tool failed");
        return ((e13) => {
          if ("object" == typeof e13 && null !== e13) {
            let { structuredContent: t4, content: r4 } = e13;
            if (null != t4) return t4;
            if (Array.isArray(r4) && 1 === r4.length) {
              let e14 = eY(r4[0]);
              if (void 0 !== e14) try {
                return JSON.parse(e14);
              } catch {
                return e14;
              }
            }
          }
          throw new eT("upstream-error", "The connector tool returned no usable result");
        })(i3.result);
      })(r2.sessionId) } : void 0, [r2]), l2 = (0, o.useRef)(t2);
      l2.current = t2;
      let c3 = (0, o.useRef)(null);
      (0, o.useEffect)(() => () => {
        c3.current?.(), c3.current = null;
      }, [a2, i2]);
      let u3 = (0, o.useCallback)((e12) => {
        c3.current?.(), c3.current = (({ port: e13, publicSources: t3, isApproved: r3, limit: n3, fetch: o2, isHidden: a3 = () => "hidden" === document.visibilityState, connectors: i3 }) => {
          let l3 = new AbortController(), s2 = false, c4 = async (e14) => {
            let c5 = e6(e14);
            if (!c5) return null;
            let u4 = null;
            try {
              if (!r3()) throw new eT("not-approved", "The viewer has not allowed live data");
              if (!(u4 = ((e16) => {
                let r4 = i3 && e1(i3.spec, e16);
                if (i3 && r4) return { kind: "connector", ...r4, calls: i3 };
                let n4 = t3 && eq(t3.spec, e16);
                return t3 && n4 ? { kind: "public", ...n4, cache: t3.cache } : null;
              })(c5.operationId))) throw new eT("not-declared", `${c5.operationId} is not declared`);
              if (!n3.take()) throw new eT("rate-limited", "Too many calls");
              if ("connector" === u4.kind) {
                let { calls: e16 } = u4, t4 = await e16.call({ pagePath: e16.pagePath, scopeHash: e16.scopeHash, toolName: u4.tool.name, args: c5.args }, l3.signal);
                return { id: c5.id, ok: true, value: t4 };
              }
              let e15 = await e2({ source: u4.source, op: u4.op, args: c5.args, cache: u4.cache, signal: l3.signal, fetch: o2, staleOk: a3() });
              return { id: c5.id, ok: true, value: e15 };
            } catch (n4) {
              if (l3.signal.aborted) return null;
              let e15 = n4 instanceof eT ? n4.code : "upstream-error", t4 = n4 instanceof eT ? n4.message : "The request failed", r4 = "rate-limited" === e15 && s2;
              return "rate-limited" === e15 && (s2 = true), e8.has(e15) && !r4 && eI.f.logger.warn("agent.html_data_source.call_failed", { code: e15, ...u4?.kind === "connector" ? { connector_app: u4.connector.app } : { source_host: u4?.source.host } }), { id: c5.id, ok: false, error: { code: e15, message: t4 } };
            }
          };
          return e13.onmessage = (t4) => {
            c4(t4.data).then((t5) => {
              t5 && !l3.signal.aborted && e13.postMessage(t5);
            });
          }, e13.start(), () => {
            l3.abort(), e13.onmessage = null, e13.close();
          };
        })({ port: e12, publicSources: a2, isApproved: () => l2.current, limit: n2, connectors: i2 });
      }, [a2, n2, i2]);
      return a2 || i2 ? u3 : void 0;
    })(W2 ? R2?.spec ?? null : null, W2), Y2 = ((e11, t2 = null) => {
      let r2 = (0, o.useRef)(null);
      (0, o.useEffect)(() => () => {
        r2.current?.(), r2.current = null;
      }, [e11, t2]);
      let n2 = (0, o.useCallback)((n3) => {
        r2.current?.(), r2.current = ((e12, t3, r3 = null) => (e12.onmessage = (n4) => {
          let o2 = ((e13, t4, r4) => {
            let n5 = e6(r4);
            if (!n5) return null;
            try {
              let r5 = t4 ? e1(t4, n5.operationId)?.tool : void 0;
              if (r5) {
                if (void 0 === r5.sample) throw new eT("no-sample", `${r5.name} has no sample`);
                return { id: n5.id, ok: true, value: r5.sample };
              }
              let o3 = e13 && eq(e13, n5.operationId);
              if (!o3) throw new eT("not-declared", `${n5.operationId} is not declared`);
              let { source: a2, op: i2 } = o3;
              if (eV(a2, i2, n5.args), void 0 === i2.sample) throw new eT("no-sample", `${n5.operationId} has no 200 response example`);
              return { id: n5.id, ok: true, value: eZ(i2, i2.sample) };
            } catch (r5) {
              let e14 = r5 instanceof eT ? r5.code : "bad-args", t5 = r5 instanceof Error ? r5.message : "The call is not valid";
              return { id: n5.id, ok: false, error: { code: e14, message: t5 } };
            }
          })(t3, r3, n4.data);
          o2 && e12.postMessage(o2);
        }, e12.start(), () => {
          e12.onmessage = null, e12.close();
        }))(n3, e11, t2);
      }, [e11, t2]);
      return e11 || t2 ? n2 : void 0;
    })(W2 ? null : R2?.spec ?? null), Q2 = m2 ?? U2 ?? Y2, X2 = (0, n.W)("whiteAlpha.600", "blackAlpha.500"), ee2 = void 0 !== Q2, et2 = (0, o.useRef)(f2);
    et2.current = f2;
    let er2 = (0, o.useRef)(Q2);
    er2.current = Q2;
    let { contentFrameDocument: en2, nonce: eo2 } = (0, o.useMemo)(() => {
      let t2 = t$();
      return { contentFrameDocument: (function(e11, t3, { dataBridge: r2 = false } = {}) {
        let n2 = e11.replace(tj, "");
        return tx({ csp: tc, preloadAttributes: tk(t3) + (r2 ? " data-bridge" : ""), rest: n2 });
      })(e10, t2, { dataBridge: ee2 }), nonce: t2 };
    }, [e10, ee2]), ea2 = (0, t.jsx)(th, { contentFrameDocument: en2, nonce: eo2, onChannel: ({ main: e11, data: t2 }) => {
      var r2, n2;
      n2 = { ready: r2 = (e12) => et2.current?.(e12), "script-error": r2, "blocked-request": r2 }, e11.onmessage = (e12) => {
        let t3 = eO(e12.data);
        if (!t3) return;
        let r3 = n2[t3.type];
        r3?.(t3);
      }, t2 && (er2.current ? er2.current(t2) : t2.close());
    }, title: c2, contentFrameName: u2, onLoad: d2, hosted: p2 }, W2 ? "live" : "sample");
    if (!I2) return (0, t.jsxs)(t.Fragment, { children: [j2(null), x2(ea2)] });
    let ei2 = "needs-approval" === q2.kind;
    return (0, t.jsxs)(r.f, { direction: "column", h: "100%", w: "100%", children: [j2("approved" === q2.kind || "declined" === q2.kind ? (0, t.jsx)(ej, { state: q2, approvals: H2 }) : null), (0, t.jsx)(eS, { approvals: H2 }), (0, t.jsxs)(r.f, { flex: "1", minH: 0, position: "relative", overflow: "hidden", children: [(0, t.jsx)(r.f, { flex: "1", minW: 0, inert: ei2, "aria-hidden": ei2 || void 0, filter: ei2 ? "blur(12px)" : void 0, transition: "filter 0.25s ease-out", sx: { "@media (prefers-reduced-motion: reduce)": { transition: "none" } }, children: x2(ea2) }), ei2 && (0, t.jsx)(r.f, { position: "absolute", inset: 0, align: "center", justify: "center", p: 4, bg: X2, children: (0, t.jsx)(em, { sources: H2.sources, sourcesChanged: q2.sourcesChanged, onAllow: H2.approveAll, onUseSampleData: H2.decline }) })] })] });
  }], 662102);
  var tA = e.i(292632);
  e.s(["f", 0, ({ size: e10, overlay: r2, children: n2 }) => {
    let { ref: o2, width: a2, height: i2 } = (0, tA.Q)(), l2 = e10 ? Math.max(0, Math.min(1, (a2 - 48) / e10.width, (i2 - 48) / e10.height)) : 1;
    return (0, t.jsx)(Y.f, { ref: o2, position: "relative", flex: "1", minW: 0, alignSelf: "stretch", overflow: "hidden", children: (0, t.jsxs)(Y.f, { position: "absolute", ...e10 ? { top: "50%", left: "50%", w: `${e10.width * l2}px`, h: `${e10.height * l2}px`, transform: "translate(-50%, -50%)", boxShadow: "lg", visibility: l2 > 0 ? void 0 : "hidden" } : { inset: 0 }, children: [(0, t.jsx)(Y.f, { ...e10 ? { w: `${e10.width}px`, h: `${e10.height}px`, transform: `scale(${l2})`, transformOrigin: "top left" } : { w: "100%", h: "100%" }, children: n2 }), r2] }) });
  }], 837253);
  let tS = `{${Object.entries({ isAtEnd: function(e10, t2 = e10.clientHeight) {
    return e10.scrollTop + t2 >= e10.scrollHeight - 48;
  }, followPageEnd: function() {
    let e10 = getComputedStyle(document.documentElement).overflowY + getComputedStyle(document.body).overflowY;
    if (/hidden|clip/.test(e10)) return;
    let t2 = document.scrollingElement ?? document.documentElement;
    t2.scrollTo({ top: t2.scrollHeight, behavior: "instant" });
  }, followInnerBoxes: function(e10) {
    let t2 = [];
    return document.body.querySelectorAll("*").forEach((r2) => {
      if (r2.scrollHeight <= r2.clientHeight + 1) return;
      let { overflowY: n2 } = getComputedStyle(r2);
      ("auto" === n2 || "scroll" === n2) && e10(r2) && t2.push(r2);
    }), () => {
      for (let e11 of t2) e11.scrollTo({ top: e11.scrollHeight, behavior: "instant" });
    };
  }, settleMotion: function(e10) {
    for (let t2 of document.getAnimations()) if (t2.timeline === document.timeline && "paused" !== t2.playState) try {
      t2.effect?.getComputedTiming().endTime === 1 / 0 ? t2.currentTime = e10 : t2.finish();
    } catch {
    }
    document.querySelectorAll("svg").forEach((t2) => {
      t2.ownerSVGElement || t2.setCurrentTime(e10 / 1e3);
    });
  }, createDocumentPatcher: function() {
    let e10 = "data-gamma-stream", t2 = "style, link, meta", r2 = /* @__PURE__ */ new WeakSet();
    function n2(e11, t3) {
      for (let r3 of Array.from(t3.attributes)) e11.hasAttribute(r3.name) || t3.removeAttribute(r3.name);
      for (let r3 of Array.from(e11.attributes)) t3.getAttribute(r3.name) !== r3.value && t3.setAttribute(r3.name, r3.value);
    }
    function o2(e11) {
      let t3 = new DOMParser().parseFromString(e11, "text/html"), r3 = t3.querySelectorAll("style"), n3 = r3[r3.length - 1], o3 = n3?.textContent ?? "";
      return n3 && e11.endsWith(o3) && (n3.textContent = o3.slice(0, o3.lastIndexOf("}") + 1)), t3.querySelectorAll('script, base, noscript, meta:not([name="color-scheme" i])').forEach((e12) => e12.remove()), t3;
    }
    function a2(e11, t3) {
      return e11.cloneNode(false).isEqualNode(t3.cloneNode(false));
    }
    document.addEventListener("change", (e11) => {
      let t3 = e11.target;
      t3 instanceof HTMLSelectElement && r2.add(t3), t3 instanceof HTMLInputElement && "radio" === t3.type && r2.add(t3);
    }, true);
    let i2 = o2("");
    return (l2) => {
      let s2 = o2(l2);
      !(function(t3, r3) {
        let n3 = Array.from(document.head.querySelectorAll(`[${e10}]`)), o3 = 0;
        for (; o3 < r3.length && o3 < t3.length; o3++) {
          let e11 = t3[o3], i3 = r3[o3];
          if (!a2(e11, i3)) break;
          e11.textContent !== i3.textContent && (n3[o3].textContent = i3.textContent);
        }
        for (let e11 of n3.slice(o3)) e11.remove();
        for (let t4 of r3.slice(o3)) {
          let r4 = document.importNode(t4, true);
          r4.setAttribute(e10, ""), document.head.appendChild(r4);
        }
      })(Array.from(i2.head.querySelectorAll(t2)), Array.from(s2.head.querySelectorAll(t2))), n2(s2.documentElement, document.documentElement), n2(s2.body, document.body);
      let c2 = Array.from(document.querySelectorAll('input[type="radio" i]:checked, option:checked')).filter((e11) => r2.has(e11.closest("select") ?? e11));
      for (let e11 of (!(function e12(t3, r3, n3) {
        let o3 = t3.childNodes, i3 = r3.childNodes, l3 = n3.childNodes, s3 = 0;
        for (; s3 < i3.length && s3 < o3.length && s3 < l3.length; s3++) {
          let t4 = o3[s3], r4 = i3[s3], n4 = l3[s3];
          if (t4.nodeType !== r4.nodeType || n4.nodeType !== t4.nodeType) break;
          if (t4 instanceof CharacterData) {
            !(function(e13, t5) {
              let r5 = e13.data;
              if (r5 === t5) return;
              let n5 = 0, o4 = Math.min(r5.length, t5.length);
              for (; n5 < o4 && r5.charCodeAt(n5) === t5.charCodeAt(n5); ) n5++;
              e13.replaceData(n5, r5.length - n5, t5.slice(n5));
            })(n4, r4.data);
            continue;
          }
          if (!(t4 instanceof Element) || !a2(t4, r4) || n4.tagName !== t4.tagName) break;
          t4.isEqualNode(r4) || e12(t4, r4, n4);
        }
        for (; l3.length > s3; ) n3.removeChild(n3.lastChild);
        let c3 = Array.from(i3).slice(s3);
        c3.length && n3.append(...c3.map((e13) => document.importNode(e13, true)));
      })(i2.body, s2.body, document.body), c2)) e11.isConnected && (e11 instanceof HTMLOptionElement ? e11.selected = true : e11.checked = true);
      i2 = s2;
    };
  } }).map(([e10, t2]) => `${e10}: ${t2.toString()}`).join(", ")}}`, tO = `(main) => (${(function(e10, t2) {
    let r2 = performance.now(), n2 = t2.createDocumentPatcher(), o2 = "", a2 = false, i2 = -1 / 0;
    function l2() {
      a2 = false, i2 = performance.now();
      let e11 = document.scrollingElement ?? document.documentElement, l3 = t2.isAtEnd(e11, window.innerHeight), s2 = t2.followInnerBoxes(t2.isAtEnd);
      n2(o2), s2(), t2.settleMotion(performance.now() - r2), l3 && t2.followPageEnd();
    }
    e10.listen((e11) => {
      if ("string" != typeof e11 || (o2 = e11, a2)) return;
      a2 = true;
      let t3 = i2 + 200 - performance.now();
      t3 > 0 ? setTimeout(() => requestAnimationFrame(l2), t3) : requestAnimationFrame(l2);
    });
  }).toString()})(main, ${tS})`;
  e.s(["f", 0, ({ html: e10, title: r2, hosted: n2 }) => {
    let { contentFrameDocument: a2, channelNonce: i2 } = (0, o.useMemo)(() => {
      let e11, t2;
      return e11 = t$(), t2 = t$(), { contentFrameDocument: tx({ csp: tc.split("; ").map((t3) => t3.startsWith("script-src ") ? `script-src 'nonce-${e11}'` : t3).join("; "), style: "*,*::before,*::after{transition:none!important;scroll-behavior:auto!important}head>:not([data-gamma-stream]){display:none!important}", preloadAttributes: ` nonce="${e11}"${tk(t2)}`, preloadScript: tw(tO), rest: "" }), channelNonce: t2 };
    }, []), l2 = ((e11) => {
      let [t2, r3] = (0, o.useState)(null);
      return (0, o.useEffect)(() => {
        t2?.postMessage(e11);
      }, [t2, e11]), ({ main: e12 }) => {
        e12.start(), r3(e12);
      };
    })(e10);
    return (0, t.jsx)(th, { contentFrameDocument: a2, nonce: i2, title: r2, onChannel: l2, hosted: n2 });
  }], 543719), e.s([], 361280);
}]);
