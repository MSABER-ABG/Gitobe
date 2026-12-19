;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "f36c65b1-ab8f-62c6-3941-e59fea54b325");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 69762, 126082, (e) => {
  "use strict";
  var t = e.i(733618), n = e.i(729865), r = e.i(512442);
  let o = /* @__PURE__ */ new Set([...Object.keys(n.g), ...Object.keys(r.f), ...Object.keys(t.I)]);
  e.s(["f", 0, function(e2) {
    let t2 = e2?.trim();
    if (!t2) return [];
    let n2 = (e3) => {
      let t3 = e3.filter((e4) => o.has(e4)), n3 = e3.filter((e4) => !o.has(e4));
      return n3.length && console.warn("[selectImageStyle] dropping unknown style keys from LLM:", n3), t3;
    };
    try {
      let e3 = JSON.parse(t2);
      if (Array.isArray(e3)) return n2(e3);
      return n2([t2]);
    } catch {
      return n2(t2.split(/[\n,]+/).map((e3) => e3.trim()).filter(Boolean));
    }
  }], 69762);
  let i = (0, e.i(745725).O)("1234567890abcdefghijklmnopqrstuvwxyz", 8);
  e.s(["f", 0, (e2, t2, n2) => {
    let r2 = { id: i(), messageId: e2, timestamp: (/* @__PURE__ */ new Date()).toISOString(), outlineContent: t2, ...n2 ? { settings: n2 } : {} };
    return console.debug("[gen3] creating checkpoint", r2), r2;
  }], 126082);
}, 362526, 45667, 783444, 209320, (e) => {
  "use strict";
  var t = e.i(683989), n = e.i(159080);
  let r = n.f`
  fragment DocGenerationSourceFragment on DocGenerationSource {
    id
    name
    type
    url
    mediaSourceKey
    savedMediaId
    workspaceId
    userId
    docGenerationId
    hidden
    deleted
    createdAt
    updatedAt
    extraction {
      status
      images {
        url
        caption
      }
      pageCount
      error
    }
  }
`, o = n.f`
  ${r}
  query GetDocGenerationSources($docGenerationId: ID!) {
    docGenerationSources(docGenerationId: $docGenerationId) {
      ...DocGenerationSourceFragment
    }
  }
`, i = n.f`
  ${r}
  mutation CreateDocGenerationSource($input: CreateDocGenerationSourceInput!) {
    createDocGenerationSource(input: $input) {
      ...DocGenerationSourceFragment
    }
  }
`;
  n.f`
  ${r}
  mutation CreateDocGenerationSources(
    $input: CreateDocGenerationSourcesInput!
  ) {
    createDocGenerationSources(input: $input) {
      ...DocGenerationSourceFragment
    }
  }
`;
  let a = n.f`
  ${r}
  mutation UpdateDocGenerationSource(
    $id: ID!
    $docGenerationId: ID!
    $input: UpdateSourceInput!
  ) {
    updateDocGenerationSource(
      id: $id
      docGenerationId: $docGenerationId
      input: $input
    ) {
      ...DocGenerationSourceFragment
    }
  }
`;
  n.f`
  mutation DeleteDocGenerationSource($id: ID!, $docGenerationId: ID!) {
    deleteDocGenerationSource(id: $id, docGenerationId: $docGenerationId)
  }
`;
  let s = n.f`
  ${r}
  subscription DocGenerationSourceUpdated($docGenerationId: ID!) {
    docGenerationSourceUpdated(docGenerationId: $docGenerationId) {
      ...DocGenerationSourceFragment
    }
  }
`, l = n.f`
  fragment Gen3ChatStateFragment on Gen3ChatState {
    docGenerationId
    userId
    workspaceId
    createdAt
    updatedAt
    chatData
  }
`;
  n.f`
  ${l}
  query GetGen3ChatState($docGenerationId: ID!) {
    gen3ChatState(docGenerationId: $docGenerationId) {
      ...Gen3ChatStateFragment
    }
  }
`, n.f`
  mutation SaveGen3ChatState($input: SaveGen3ChatStateInput!) {
    saveGen3ChatState(input: $input) {
      docGenerationId
      updatedAt
    }
  }
`, e.s(["A", 0, i, "o", 0, s, "q", 0, o, "m", 0, a], 45667);
  var c = e.i(242349), d = e.i(582690);
  function u(e2) {
    let t2 = /* @__PURE__ */ new Set(), n2 = (e3) => {
      e3.attrs?.sourceId && t2.add(e3.attrs.sourceId), e3.content?.forEach(n2);
    };
    return n2(e2), t2;
  }
  function f(e2) {
    return "card" === e2.type && e2.attrs?.role === "sources";
  }
  function h(e2) {
    return e2.content?.findLast(f);
  }
  function m(e2) {
    return e2.map((e3) => {
      let t2 = { type: "text", text: e3.name };
      return (0, c.f)(e3.url) && (t2.marks = [{ type: "link", attrs: { href: e3.url } }]), { type: "bullet", content: [t2] };
    });
  }
  function p(e2) {
    let t2 = null;
    return e2.forEach((e3, n2) => {
      "card" === e3.type.name && "sources" === e3.attrs.role && (t2 = { pos: n2, node: e3 });
    }), t2;
  }
  function g(e2, t2) {
    let n2 = new Map(e2.getState().docGenerationSources.map((e3) => [e3.id, e3]));
    return [...t2].map((e3) => n2.get(e3)).filter((e3) => null != e3 && null != e3.url && null != e3.name).map((e3) => ({ name: e3.name, url: e3.url }));
  }
  function y(e2, t2) {
    if (!e2 || e2.isDestroyed) return;
    let n2 = (0, d.t)(e2.state.doc), { sourcesCardAdded: r2 } = t2.getState();
    if (r2 && !h(n2)) return;
    let o2 = g(t2, u(n2));
    if (0 === o2.length) return;
    let i2 = { type: "card", attrs: { role: "sources" }, content: [{ type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: t2.getState().sourcesHeading ?? "Sources" }] }, ...m(o2)] }, a2 = e2.state.schema.nodeFromJSON(i2), { tr: s2 } = e2.state, l2 = p(e2.state.doc);
    l2 && s2.delete(l2.pos, l2.pos + l2.node.nodeSize), s2.insert(s2.doc.content.size, a2), e2.view.dispatch(s2), t2.setState({ outline: (0, d.t)(e2.state.doc), sourcesCardAdded: true });
  }
  e.s(["E", 0, u, "p", 0, y, "Z", 0, function(e2, t2, n2) {
    if (!e2 || e2.isDestroyed) return;
    let r2 = (0, d.t)(e2.state.doc), { sourcesCardAdded: o2 } = t2.getState(), i2 = new Set([...u(r2)].filter((e3) => !n2.has(e3)));
    if (0 === i2.size) return;
    let a2 = g(t2, i2);
    if (0 === a2.length) return;
    if (!o2) return void y(e2, t2);
    let s2 = h(r2);
    if (!s2) return;
    let l2 = (function(e3) {
      let t3 = /* @__PURE__ */ new Set();
      for (let n3 of e3.content ?? []) {
        if ("bullet" !== n3.type) continue;
        let e4 = n3.content?.[0]?.marks?.find((e5) => "link" === e5.type);
        e4?.attrs?.href && t3.add(e4.attrs.href);
      }
      return t3;
    })(s2), c2 = a2.filter((e3) => !l2.has(e3.url));
    if (0 === c2.length) return;
    let f2 = p(e2.state.doc);
    if (!f2) return;
    let S2 = m(c2).map((t3) => e2.state.schema.nodeFromJSON(t3)), { tr: b2 } = e2.state;
    b2.insert(f2.pos + 1 + f2.node.content.size, S2), e2.view.dispatch(b2), t2.setState({ outline: (0, d.t)(e2.state.doc) });
  }, "k", 0, h], 783444), e.i(185340);
  var S = e.i(727961);
  let b = async (e2, t2) => {
    let n2 = await e2.query({ query: S.D2, variables: { docGenerationId: t2 }, fetchPolicy: "network-only", returnPartialData: false });
    return n2.data?.docGenerationSources ?? [];
  };
  async function v(e2, n2, r2) {
    let o2 = u(e2);
    if (0 === o2.size) return;
    let i2 = (0, t.n)();
    if (await Promise.allSettled([...o2].map((e3) => i2.mutate({ mutation: a, variables: { id: e3, docGenerationId: n2, input: { hidden: false } } }))), !r2) return;
    let s2 = new Set(r2.getState().docGenerationSources.map((e3) => e3.id));
    if (![...o2].every((e3) => s2.has(e3))) try {
      let e3 = await b(i2, n2), t2 = r2.getState().docGenerationSources, a2 = new Set(t2.map((e4) => e4.id)), s3 = e3.filter((e4) => o2.has(e4.id) && !a2.has(e4.id));
      s3.length > 0 && r2.getState().setDocGenerationSources([...t2, ...s3]);
    } catch (e3) {
      console.error("[showCitedSources] Failed to sync cited sources:", e3);
    }
  }
  e.s(["f", 0, b], 209320), e.s(["f", 0, v], 362526);
}, 29553, (e) => {
  "use strict";
  e.s(["f", 0, (e2, t) => {
    let n = e2.trim().toLowerCase();
    return n ? t.find((e3) => e3.id.toLowerCase() === n || (e3.name?.toLowerCase() ?? "") === n) ?? null : null;
  }]);
}, 551265, (e) => {
  "use strict";
  let t, n, r, o, i, a, s;
  var l = e.i(25897), c = e.i(961260), d = e.i(439105), u = e.i(802312), f = e.i(69762), h = e.i(650914), m = e.i(820786), p = e.i(844290), g = e.i(853081), y = e.i(683989), S = e.i(727961), b = e.i(561553);
  e.i(144786);
  var v = e.i(275316), I = e.i(126082), C = e.i(582690), k = e.i(297391), x = e.i(75572), w = e.i(376210), G = e.i(418755), E = e.i(484772), R = e.i(283591), D = e.i(359227), F = e.i(444577), M = e.i(509510), A = e.i(195305), j = e.i(820135), $ = e.i(379457), q = e.i(362526), K = e.i(29553), _ = e.i(783444), z = e.i(873586), O = e.i(493423), T = e.i(396460), L = e.i(549950);
  let N = (e2) => {
    let t2 = e2.match(/<\/card\b[^>]*>/gi);
    return t2 ? t2.length : 0;
  };
  function P(e2, t2, n2, r2, o2) {
    if (0 === o2) return e2.commands.setContent(t2), r2;
    let { state: i2 } = e2, { tr: a2 } = i2, s2 = Math.min(o2, i2.doc.childCount), l2 = n2.slice(s2), c2 = 0;
    for (let e3 = 0; e3 < s2; e3++) c2 += i2.doc.child(e3).nodeSize;
    c2 < i2.doc.content.size && a2.delete(c2, i2.doc.content.size);
    let d2 = false;
    for (let e3 of l2) try {
      a2.insert(a2.doc.content.size, i2.schema.nodeFromJSON(e3));
    } catch {
      d2 = true;
    }
    return a2.docChanged && e2.view.dispatch(a2), d2 ? 0 : r2;
  }
  let V = c.z.object({ "Deck style": d.z.enum(["minimal", "visual", "classic", "consultant"]).nullish().catch(null) }), W = { type: "doc", content: [] };
  function H(e2, t2, n2) {
    let r2 = e2.getState().settings, o2 = e2.getState().outline ?? W, i2 = (0, I.f)(t2, o2, r2);
    e2.getState().addCheckpoint(i2), e2.setState({ settings: n2 });
    let a2 = (0, I.f)(t2, o2, n2);
    return e2.getState().addCheckpoint(a2), { beforeCheckpointId: i2.id, afterCheckpointId: a2.id };
  }
  async function B(e2) {
    let t2 = e2.trim().replace(/\s+/g, " ").toLowerCase();
    if (!t2) return null;
    let n2 = (0, y.n)(), [r2, o2, i2] = await Promise.all([n2.query({ query: S.XS, variables: { workspaceId: (0, A.q)(), archived: false }, returnPartialData: false }), n2.query({ query: S.fy, variables: {}, returnPartialData: false }), fetch(R.k).then((e3) => e3.json()).then((e3) => (e3.default || e3).fonts ?? []).catch(() => [])]), a2 = [...r2.data.fonts ?? [], ...o2.data.fonts ?? [], ...i2].find((e3) => e3.name.trim().replace(/\s+/g, " ").toLowerCase() === t2);
    return a2 ? { id: a2.id, name: a2.name } : null;
  }
  let Y = { askUserQuestions: { available: () => true, execute: async function(e2, t2) {
    let { agentStore: n2, docGenerationId: r2 } = t2, o2 = (0, z.L)(e2, (0, L.s)(n2.getState().settings)), i2 = o2.steps.length;
    (0, E.W)({ docGenerationId: r2, questionCount: i2 });
    let a2 = await n2.getState().showMiniform(o2);
    if ((0, E.O)({ docGenerationId: r2, questionCount: i2, resolution: a2 ? "answered" : "dismissed" }), !a2) return { status: "dismissed" };
    let s2 = V.parse(a2), l2 = { status: "success", answers: a2 };
    if (s2["Deck style"]) {
      let e3 = s2["Deck style"];
      n2.setState((t3) => ({ settings: { ...t3.settings, deckStyle: e3 } })), l2.deckStyle = e3, l2.styleGuidance = T.e[e3];
    }
    return l2;
  } }, editOutline: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(i2.state.doc), l2 = (0, _.E)(s2), c2 = (0, I.f)(a2, s2, o2.getState().settings);
    o2.getState().addCheckpoint(c2);
    let d2 = (0, C.V)(s2);
    if (!d2.includes(e2.find)) throw Error("Find string not found in outline");
    let u2 = e2.replaceAll ? d2.replaceAll(e2.find, e2.replace) : d2.replace(e2.find, e2.replace), f2 = (0, C.p)(u2);
    i2 && !i2.isDestroyed && i2.commands.setContent(f2), o2.setState({ outline: f2 }), await (0, q.f)((0, C.t)(i2.state.doc), t2.docGenerationId, o2), (0, _.Z)(i2, o2, l2);
    let h2 = (0, I.f)(a2, o2.getState().outline, o2.getState().settings);
    return o2.getState().addCheckpoint(h2), { status: "success", beforeCheckpointId: c2.id, afterCheckpointId: h2.id };
  } }, webSearch: { available: () => true, execute: void 0 }, readSource: { available: () => true, execute: void 0 }, readGamma: { available: () => true, execute: void 0 }, grepSource: { available: () => true, execute: void 0 }, writeOutline: { available: () => true, onInputStreaming: (t = "", n = 0, r = null, o = 0, i = null, a = 0, s = (e2, l2) => {
    if (r = null, !l2.getState().isStreamingOutline) return;
    if (!e2 || e2.isDestroyed) {
      t = "", n = 0, i = null, a = 0;
      return;
    }
    if (!l2.getState().isStreamingOutline || n >= t.length) return;
    let c2 = performance.now();
    if (c2 - o < 32) {
      r = requestAnimationFrame(() => s(e2, l2));
      return;
    }
    o = c2;
    let d2 = Math.max(3, Math.ceil((t.length - n) / 6));
    n = Math.min(n + d2, t.length);
    let u2 = t.substring(0, n), f2 = (0, C.p)(u2), h2 = f2.content || [];
    a = P(e2, f2, h2, N(u2), a), n < t.length && (r = requestAnimationFrame(() => s(e2, l2)));
  }, (e2, o2, l2) => {
    let c2 = e2.outlineHtml;
    if (!c2 || c2 === t) return;
    l2.toolCallId !== i && (i = l2.toolCallId, n = 0, a = 0), t = c2;
    let { agentStore: d2, editor: u2 } = o2;
    d2.getState().isStreamingOutline || d2.setState({ isStreamingOutline: true }), u2 && !u2.isDestroyed && null === r && (r = requestAnimationFrame(() => s(u2, d2)));
  }), execute: async function(e2, t2, n2, r2) {
    let o2, { agentStore: i2, editor: a2 } = t2, { messageId: s2 } = r2, l2 = false, { outline: c2, pendingBeforeCheckpointId: d2 } = i2.getState();
    if (d2) o2 = d2, l2 = true, i2.setState({ pendingBeforeCheckpointId: null });
    else if (c2) {
      let e3 = (0, I.f)(s2, c2, i2.getState().settings);
      i2.getState().addCheckpoint(e3), o2 = e3.id;
    }
    let u2 = (0, F.r)((0, C.p)(e2.outlineHtml));
    a2 && !a2.isDestroyed && a2.commands.setContent(u2), i2.setState({ outline: u2, isStreamingOutline: false }), e2.preserveContent && i2.setState((e3) => ({ settings: { ...e3.settings, textMode: "preserve" } })), i2.setState({ sourcesCardAdded: false, sourcesHeading: e2.sourcesHeading ?? null }), a2 && !a2.isDestroyed && (await (0, q.f)((0, C.t)(a2.state.doc), t2.docGenerationId, i2), (0, _.p)(a2, i2));
    let f2 = (0, I.f)(s2, i2.getState().outline, i2.getState().settings);
    return i2.getState().addCheckpoint(f2), (0, E.K)({ generatorVersion: h.C.Gen3, docGenerationId: t2.docGenerationId, cardCount: u2.content?.filter((e3) => "card" === e3.type).length ?? 0, interactionId: s2 }), { status: "success", beforeCheckpointId: o2, afterCheckpointId: f2.id, regenerated: l2 };
  } }, addCards: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2, { cards: s2 } = e2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let l2 = (0, C.t)(i2.state.doc), c2 = (0, _.E)(l2), d2 = (0, I.f)(a2, l2, o2.getState().settings);
    o2.getState().addCheckpoint(d2);
    let { tr: u2 } = i2.state, f2 = [], h2 = null;
    for (let { insertBeforeCardId: e3, cardContent: t3 } of s2) {
      let n3 = (0, C.p)(t3), r3 = n3.content?.[0];
      if (!r3 || "card" !== r3.type) throw Error("Failed to parse card content - expected <card> wrapper");
      let o3 = (0, O.d)();
      r3.attrs = { ...r3.attrs, id: o3 }, f2.push(o3);
      let a3 = J(u2.doc, e3), s3 = i2.state.schema.nodeFromJSON(r3);
      u2.insert(a3, s3), h2 = a3;
    }
    if (null !== h2) {
      let e3 = f2[f2.length - 1], t3 = U(u2.doc, e3);
      if (t3) {
        let e4 = t3.pos + t3.node.nodeSize - 1, n3 = (0, M.V)(u2.doc.resolve(e4), -1);
        n3 && u2.setSelection(n3);
      }
    }
    i2.view.dispatch(u2), f2.length > 0 && Z(i2, f2[f2.length - 1]);
    let m2 = (0, C.t)(i2.state.doc);
    o2.setState({ outline: m2 }), await (0, q.f)((0, C.t)(i2.state.doc), t2.docGenerationId, o2), (0, _.Z)(i2, o2, c2);
    let p2 = (0, I.f)(a2, o2.getState().outline, o2.getState().settings);
    return o2.getState().addCheckpoint(p2), { status: "success", cardIds: f2, beforeCheckpointId: d2.id, afterCheckpointId: p2.id };
  } }, removeCards: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2, { cardIds: s2 } = e2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let l2 = (0, C.t)(i2.state.doc), c2 = (0, I.f)(a2, l2, o2.getState().settings);
    o2.getState().addCheckpoint(c2);
    let d2 = [];
    for (let e3 of s2) {
      let t3 = U(i2.state.doc, e3);
      t3 && d2.push(t3);
    }
    if (0 === d2.length) return { status: "success", removedCardIds: [], beforeCheckpointId: c2.id, afterCheckpointId: c2.id };
    d2.sort((e3, t3) => t3.pos - e3.pos);
    let { tr: u2 } = i2.state;
    for (let { pos: e3, node: t3 } of d2) u2.delete(e3, e3 + t3.nodeSize);
    i2.view.dispatch(u2);
    let f2 = (0, C.t)(i2.state.doc);
    o2.setState({ outline: f2 });
    let h2 = (0, I.f)(a2, o2.getState().outline, o2.getState().settings);
    return o2.getState().addCheckpoint(h2), { status: "success", removedCardIds: d2.map((e3) => e3.node.attrs.id), beforeCheckpointId: c2.id, afterCheckpointId: h2.id };
  } }, moveCards: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2, { moves: s2 } = e2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let l2 = (0, C.t)(i2.state.doc), c2 = (0, I.f)(a2, l2, o2.getState().settings);
    o2.getState().addCheckpoint(c2);
    let { tr: d2 } = i2.state, u2 = [];
    for (let { cardId: e3, insertBeforeCardId: t3 } of s2) {
      if (e3 === t3) continue;
      let n3 = U(d2.doc, e3);
      if (!n3) continue;
      let { pos: r3, node: o3 } = n3;
      d2.delete(r3, r3 + o3.nodeSize);
      let i3 = J(d2.doc, t3);
      d2.insert(i3, o3), u2.push(e3);
    }
    i2.view.dispatch(d2), u2.length > 0 && Z(i2, u2[0]);
    let f2 = (0, C.t)(i2.state.doc);
    o2.setState({ outline: f2 });
    let h2 = (0, I.f)(a2, o2.getState().outline, o2.getState().settings);
    return o2.getState().addCheckpoint(h2), { status: "success", movedCardIds: u2, beforeCheckpointId: c2.id, afterCheckpointId: h2.id };
  } }, updateSettings: { available: () => true, execute: async function(e2, t2, n2, r2) {
    let o2, i2, a2, { agent: s2, agentStore: c2 } = t2, d2 = c2.getState().settings, h2 = {};
    if (void 0 !== e2.deckStyle && (h2.deckStyle = e2.deckStyle), void 0 !== e2.textMode && (h2.textMode = e2.textMode), void 0 !== e2.imageProvider && (h2.imageProvider = e2.imageProvider), void 0 !== e2.styleTemplate && (h2.styleTemplate = e2.styleTemplate), void 0 !== e2.styleReferenceKey) if (e2.styleReferenceKey === T.P || e2.styleReferenceKey === T.E) {
      let t3;
      if (e2.styleReferenceKey === T.E && (t3 = (0, u.i)()[0]), !t3) {
        try {
          let e3 = c2.getState().outline, o3 = e3 ? (0, C.V)(e3) : "", i3 = s2.chat.interaction.traceparent, a3 = await (0, g.Y)({ promptKey: "SelectImageStyle", variables: { input: o3, includeAllStyles: true }, workspaceId: (0, A.q)(), opts: { abortController: r2.abortController, traceparent: i3, toolCallId: n2.toolCallId } });
          t3 = (0, f.f)(a3)[0];
        } catch {
        }
        t3 ??= T.Y.styleReferenceKey;
      }
      h2.styleReferenceKey = t3, o2 = w.r[t3]?.name() ?? t3;
    } else {
      if ("none" !== e2.styleReferenceKey && !l.isValidStyleReferenceKey(e2.styleReferenceKey)) return { status: "style_not_found", requestedStyleReferenceKey: e2.styleReferenceKey, availableStyles: l.STYLE_REFERENCE_ENTRIES.map((e3) => ({ key: e3.key, category: e3.category })), message: 'Unknown styleReferenceKey. Call suggestArtStyles or pass one of the keys from availableStyles (or "none" to clear).' };
      "none" === e2.styleReferenceKey ? h2.styleReferenceKey = "" : h2.styleReferenceKey = e2.styleReferenceKey;
    }
    if (void 0 !== e2.imageModel) if (e2.imageModel === T.E) h2.imageModel = (0, x.X)();
    else {
      let t3 = k.z[e2.imageModel] ?? e2.imageModel;
      if (!k.G[t3]) return { status: "image_model_not_found", requestedImageModel: e2.imageModel, availableImageModels: Object.keys(k.G), message: "Unknown imageModel. Pass one of the ids in availableImageModels, or omit this field to keep the current model." };
      h2.imageModel = t3;
    }
    if (void 0 !== e2.artStylePrompt && (h2.artStylePrompt = e2.artStylePrompt, "" !== e2.artStylePrompt && void 0 === e2.styleReferenceKey && (h2.styleReferenceKey = T.z)), void 0 !== e2.styleReferenceImages && (h2.styleReferenceImages = e2.styleReferenceImages, e2.styleReferenceImages.length > 0 && void 0 === e2.styleReferenceKey && (h2.styleReferenceKey = T.z)), void 0 !== e2.imageLicense && (h2.imageLicense = e2.imageLicense), void 0 !== e2.accentColors && (h2.accentColors = e2.accentColors), void 0 !== e2.fontFamily) if ("" === e2.fontFamily) h2.fontFamily = "";
    else if (v.h.get("fileThemes")) {
      let t3 = await B(e2.fontFamily);
      t3 ? (h2.fontFamily = t3.id, i2 = t3.name) : a2 = { reason: "font_not_found", requestedFontFamily: e2.fontFamily, message: 'No uploaded or built-in font matched that name, so the theme fonts stay in place. Tell the user the font is unavailable and that they can upload it from the "Custom fonts" page in the workspace dashboard sidebar. All other settings in this call were applied.' };
    } else a2 = { reason: "font_not_supported", requestedFontFamily: e2.fontFamily, message: "Font overrides aren't available in this workspace yet, so the theme's fonts stay in place. Tell the user their font choice can't be applied here. All other settings in this call were applied." };
    let I2 = null;
    if (void 0 !== e2.themeId) {
      let t3 = (0, D.L)((0, G.R)().getState());
      if (e2.themeId === T.E) {
        let e3 = (0, A.L)()?.defaultThemeId, n3 = (0, m.U)(t3.map((e4) => e4.id), { workspaceDefaultThemeId: e3, recentThemeIds: (0, m.S)() })[0] ?? T.Y.themeId, r3 = t3.find((e4) => e4.id === n3);
        h2.themeId = n3, I2 = { id: n3, name: r3?.name ?? n3 };
      } else if (e2.themeId === T.P) {
        let e3, o3 = t3.map(b.f);
        if (o3.length > 0) try {
          let i4 = c2.getState().outline, a4 = i4 ? (0, C.V)(i4) : "", l2 = s2.chat.interaction.traceparent, d3 = await (0, g.Y)({ promptKey: "SuggestThemes", variables: { docHtml: a4, allThemes: o3, userRequest: "choose a theme that fits this content" }, workspaceId: (0, A.q)(), opts: { abortController: r2.abortController, traceparent: l2, toolCallId: n2.toolCallId } }), u2 = JSON.parse((0, p.t)(d3));
          e3 = u2?.themes?.find((e4) => t3.some((t4) => t4.id === e4.id))?.id;
        } catch {
        }
        let i3 = (0, A.L)()?.defaultThemeId;
        e3 ??= (i3 && t3.some((e4) => e4.id === i3) ? i3 : void 0) ?? T.Y.themeId;
        let a3 = t3.find((t4) => t4.id === e3);
        h2.themeId = e3, I2 = { id: e3, name: a3?.name ?? e3 };
      } else {
        let n3 = (0, K.f)(e2.themeId, t3);
        if (!n3) return { status: "theme_not_found", requestedThemeId: e2.themeId, availableThemes: t3.map((e3) => ({ id: e3.id, name: e3.name })), message: "No theme matched that id or name. Call suggestThemes to pick one from the list, or try again with an exact id/name from availableThemes." };
        h2.themeId = n3.id, I2 = { id: n3.id, name: n3.name };
      }
    }
    let E2 = h2.imageProvider ?? d2.imageProvider ?? "aiGenerated", R2 = void 0 !== h2.imageModel ? h2.imageModel : d2.imageModel;
    R2 && "aiAnimation" === E2 != !!k.G[R2]?.isVideoModel && (h2.imageModel = null);
    let { beforeCheckpointId: F2, afterCheckpointId: M2 } = H(c2, r2.messageId, { ...c2.getState().settings, ...h2 }), $2 = h2.imageProvider ?? d2.imageProvider ?? "aiGenerated", q2 = h2.styleReferenceKey ?? d2.styleReferenceKey, _2 = (0, T._)($2), z2 = q2 === T.z, O2 = { themeId: true, accentColors: true, fontFamily: true, imageProvider: true, textMode: true, styleTemplate: true, deckStyle: true, styleReferenceKey: _2, imageModel: z2, imageLicense: "web" === $2, artStylePrompt: z2, styleReferenceImages: z2 }, L2 = {};
    for (let e3 of Object.keys(h2)) {
      if (!O2[e3]) continue;
      let t3 = void 0 === d2[e3], n3 = d2[e3] !== h2[e3];
      (t3 || n3) && (L2[e3] = h2[e3]);
    }
    if (h2.themeId && (0, m.C)(h2.themeId), h2.imageModel && h2.imageModel !== d2.imageModel) try {
      let e3 = (0, j.R)({ set: { preferredAiImageModel: h2.imageModel } });
      (0, y.n)().mutate({ mutation: S.b4, variables: { patch: e3 } }).catch(() => {
      });
    } catch {
    }
    h2.styleReferenceKey && h2.styleReferenceKey !== T.z && (0, u.a)(h2.styleReferenceKey);
    let N2 = c2.getState().settings.styleReferenceKey, P2 = N2 && N2 !== T.z && void 0 === e2.styleReferenceKey, V2 = void 0 !== e2.imageModel && P2 ? `The current art style preset auto-selects its own model, so "${e2.imageModel}" won't take effect unless the user switches to a custom art style.` : void 0;
    return { status: "success", appliedFields: L2, beforeCheckpointId: F2, afterCheckpointId: M2, ...null !== I2 && { themeName: I2.name }, ...V2 && { warning: V2 }, ...void 0 !== o2 && { styleReferenceName: o2 }, ...void 0 !== i2 && { fontName: i2 }, ...a2 && { fontFailure: a2 } };
  } }, suggestThemes: { available: () => true, execute: async function(e2, t2, n2, r2) {
    let o2, i2, a2, { agent: s2, agentStore: l2 } = t2, c2 = (0, G.R)().getState(), d2 = l2.getState().settings.themeId, u2 = (0, D.L)(c2), f2 = u2.map(b.f).filter((e3) => e3.id !== d2);
    if (0 === f2.length) throw Error("No themes are loaded");
    let h2 = l2.getState().outline, m2 = h2 ? (0, C.V)(h2) : "", y2 = s2.chat.interaction.traceparent, S2 = await (0, g.Y)({ promptKey: "SuggestThemes", variables: { docHtml: m2, allThemes: f2, userRequest: e2.userRequest }, workspaceId: (0, A.q)(), opts: { abortController: r2.abortController, traceparent: y2, toolCallId: n2.toolCallId } });
    try {
      o2 = JSON.parse((0, p.t)(S2));
    } catch (e3) {
      throw Error(`suggestThemes: failed to parse LLM response as JSON: ${e3.message}`);
    }
    if (!o2?.themes || !Array.isArray(o2.themes)) throw Error("suggestThemes: LLM response did not contain a themes array");
    let v2 = o2.themes.map(({ id: e3, name: t3 }) => ({ themeId: e3, themeName: t3 })).filter((e3) => u2.some((t3) => t3.id === e3.themeId));
    if (0 === v2.length) throw Error("No valid themes were suggested");
    let I2 = !!e2.autoselectTheme && !r2.abortController?.signal.aborted;
    return I2 && ({ beforeCheckpointId: i2, afterCheckpointId: a2 } = H(l2, r2.messageId, { ...l2.getState().settings, themeId: v2[0].themeId })), { status: "success", themeId: v2[0].themeId, themeName: v2[0].themeName, applied: I2, suggestedThemes: v2, previousThemeId: d2, ...i2 && { beforeCheckpointId: i2 }, ...a2 && { afterCheckpointId: a2 } };
  } }, suggestArtStyles: { available: () => true, execute: async function(e2, t2, n2, r2) {
    let o2, i2, { agent: a2, agentStore: s2 } = t2, l2 = s2.getState().settings, c2 = l2.styleReferenceKey, d2 = l2.artStylePrompt, u2 = l2.styleReferenceImages ?? [], h2 = s2.getState().outline, m2 = h2 ? (0, C.V)(h2) : "", p2 = a2.chat.interaction.traceparent, y2 = await (0, g.Y)({ promptKey: "SelectImageStyle", variables: { input: m2 || e2.userRequest, tone: e2.userRequest, includeAllStyles: true }, workspaceId: (0, A.q)(), opts: { abortController: r2.abortController, traceparent: p2, toolCallId: n2.toolCallId } }), S2 = (0, f.f)(y2).filter((e3) => e3 !== c2);
    if (0 === S2.length) throw Error("No valid art styles were suggested");
    let b2 = S2.map((e3) => ({ styleReferenceKey: e3, styleName: w.r[e3]?.name() ?? e3 })), v2 = !!e2.autoselectArtStyle && !r2.abortController?.signal.aborted;
    return v2 && ({ beforeCheckpointId: o2, afterCheckpointId: i2 } = H(s2, r2.messageId, { ...s2.getState().settings, styleReferenceKey: b2[0].styleReferenceKey, artStylePrompt: "", styleReferenceImages: [] })), { status: "success", styleReferenceKey: b2[0].styleReferenceKey, styleName: b2[0].styleName, applied: v2, suggestedStyles: b2, previousStyleReferenceKey: c2, previousArtStylePrompt: d2, previousStyleReferenceImages: u2, ...o2 && { beforeCheckpointId: o2 }, ...i2 && { afterCheckpointId: i2 } };
  } }, revertToCheckpoint: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2) {
    let { agentStore: n2, editor: r2 } = t2, { beforeCheckpointId: o2 } = e2, i2 = n2.getState().checkpoints[o2];
    if (!i2) throw Error(`Checkpoint not found: ${o2}`);
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    return r2.commands.setContent(i2.outlineContent), n2.setState({ outline: i2.outlineContent, ...i2.settings && { settings: i2.settings }, sourcesCardAdded: !!(0, _.k)(i2.outlineContent) }), { status: "success", revertedToCheckpointId: o2 };
  } }, addAttachment: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(i2.state.doc), l2 = (0, I.f)(a2, s2, o2.getState().settings);
    o2.getState().addCheckpoint(l2);
    let c2 = U(i2.state.doc, e2.cardId);
    if (!c2) throw Error(`Card ${e2.cardId} not found`);
    let d2 = (0, O.d)(), { tr: u2 } = i2.state, { schema: f2 } = u2.doc.type, h2 = f2.nodes.attachment.create({ id: d2, type: e2.type, display: e2.display, data: e2.data }), m2 = (function(e3, t3) {
      let n3 = e3.nodeAt(t3);
      if (!n3) return null;
      let r3 = null;
      return n3.forEach((e4, n4) => {
        "attachmentList" !== e4.type.name || r3 || (r3 = { pos: t3 + 1 + n4, node: e4 });
      }), r3;
    })(u2.doc, c2.pos);
    if (m2) {
      let e3 = m2.pos + m2.node.nodeSize - 1;
      u2.insert(e3, h2);
    } else {
      let e3 = f2.nodes.attachmentList.create(null, h2), t3 = c2.pos + c2.node.nodeSize - 1;
      u2.insert(t3, e3);
    }
    i2.view.dispatch(u2);
    let p2 = (0, C.t)(i2.state.doc);
    o2.setState({ outline: p2 });
    let g2 = (0, I.f)(a2, p2, o2.getState().settings);
    return o2.getState().addCheckpoint(g2), { status: "success", attachmentId: d2, beforeCheckpointId: l2.id, afterCheckpointId: g2.id };
  } }, editAttachment: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(i2.state.doc), l2 = (0, I.f)(a2, s2, o2.getState().settings);
    o2.getState().addCheckpoint(l2);
    let c2 = X(i2.state.doc, e2.attachmentId);
    if (!c2) throw Error(`Attachment ${e2.attachmentId} not found`);
    let { tr: d2 } = i2.state;
    d2.setNodeMarkup(c2.pos, void 0, { ...c2.node.attrs, ...void 0 !== e2.display && { display: e2.display }, ...void 0 !== e2.data && { data: e2.data }, ...void 0 !== e2.type && { type: e2.type } }), i2.view.dispatch(d2);
    let u2 = (0, C.t)(i2.state.doc);
    o2.setState({ outline: u2 });
    let f2 = (0, I.f)(a2, u2, o2.getState().settings);
    return o2.getState().addCheckpoint(f2), { status: "success", beforeCheckpointId: l2.id, afterCheckpointId: f2.id };
  } }, removeAttachment: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agentStore: o2, editor: i2 } = t2, { messageId: a2 } = r2;
    if (!i2 || i2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(i2.state.doc), l2 = (0, I.f)(a2, s2, o2.getState().settings);
    o2.getState().addCheckpoint(l2);
    let c2 = X(i2.state.doc, e2.attachmentId);
    if (!c2) throw Error(`Attachment ${e2.attachmentId} not found`);
    let { tr: d2 } = i2.state;
    d2.delete(c2.pos, c2.pos + c2.node.nodeSize), i2.view.dispatch(d2);
    let u2 = (0, C.t)(i2.state.doc);
    o2.setState({ outline: u2 });
    let f2 = (0, I.f)(a2, u2, o2.getState().settings);
    return o2.getState().addCheckpoint(f2), { status: "success", beforeCheckpointId: l2.id, afterCheckpointId: f2.id };
  } }, generateDeck: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, r2) {
    let { agent: o2 } = t2;
    return o2.generateDeck({ abortSignal: r2.abortController?.signal, brief: e2.brief, locale: e2.locale });
  } } };
  function U(e2, t2) {
    let n2 = null;
    return e2.descendants((e3, r2) => "card" !== e3.type.name || e3.attrs.id !== t2 || (n2 = { pos: r2, node: e3 }, false)), n2;
  }
  function X(e2, t2) {
    let n2 = null;
    return e2.descendants((e3, r2) => "attachment" !== e3.type.name || e3.attrs.id !== t2 || (n2 = { pos: r2, node: e3 }, false)), n2;
  }
  function J(e2, t2) {
    if (!t2) return e2.content.size;
    let n2 = U(e2, t2);
    if (!n2) throw Error(`Target card ${t2} not found`);
    return n2.pos;
  }
  function Z(e2, t2) {
    requestAnimationFrame(() => {
      let n2 = U(e2.state.doc, t2);
      if (!n2) return;
      let r2 = e2.view.nodeDOM(n2.pos);
      if (!(r2 instanceof HTMLElement)) return;
      let o2 = (0, $.M)(r2);
      o2 && (0, $.g)({ container: o2, child: r2, behavior: "smooth", block: "center" });
    });
  }
  e.s(["i", 0, Y, "r", 0, P, "w", 0, N]);
}, 840303, (e) => {
  "use strict";
  e.s(["f", 0, { animation: "gen3Entrance 0.3s cubic-bezier(0.4, 0, 0.2, 1) both", "@keyframes gen3Entrance": { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 1, transform: "translateY(0)" } } }]);
}, 115142, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(613616), r = e.i(344233), o = e.i(892194), i = e.i(524473), a = e.i(541075), s = e.i(408122);
  e.s(["f", 0, ({ visible: e2, onClick: l, bottom: c = "12px" }) => {
    let d = (0, o.W)("white", "elevation.2");
    return (0, t.jsx)(n.f, { justify: "center", position: "absolute", bottom: c, insetStart: 0, insetEnd: 0, zIndex: 20, opacity: +!!e2, visibility: e2 ? "visible" : "hidden", pointerEvents: "none", transition: "opacity 0.2s, visibility 0s 0.2s", children: (0, t.jsx)(r.f, { "aria-label": s.X._({ id: "oOi11l" }), icon: (0, t.jsx)(a.f, { icon: i.FG }), size: "sm", variant: "plain", bg: d, boxShadow: "lg", pointerEvents: e2 ? "auto" : "none", onClick: l }) });
  }]);
}, 873586, (e) => {
  "use strict";
  var t = e.i(408122), n = e.i(181610), r = e.i(396460);
  function o(e2, o2) {
    switch (e2.type) {
      case "textSingle":
        return new n.I({ label: e2.label, question: e2.question, options: e2.options.map((e3) => ({ text: e3 })), auto: e2.auto, selected: 0, ...e2.allowFreeform ? { freeform: { placeholder: t.X._({ id: "_Boggx" }), current: "" } } : {} });
      case "textMulti":
        return new n.G({ label: e2.label, question: e2.question, options: e2.options.map((e3) => ({ text: e3 })), auto: e2.auto, selected: [0], ...e2.allowFreeform ? { freeform: { placeholder: t.X._({ id: "_Boggx" }), current: "" } } : {} });
      case "number":
        return new n.F({ label: e2.label, displayLabel: "Num cards" === e2.label ? "slide" === o2 ? t.X._({ id: "Wn7BNn" }) : t.X._({ id: "R4OWFD" }) : void 0, question: e2.question, options: e2.options, auto: e2.auto, selected: 0, ...e2.allowFreeform ? { freeform: { current: e2.options[0]?.value ?? 10, min: 1, max: e2.freeformMax ?? 100 } } : {} });
      case "deckStyle": {
        let o3 = r.f.map((e3) => ({ key: e3.deckStyle, text: `${e3.label()} - ${e3.description()}` })), i = o3.findIndex((t2) => t2.key === e2.value);
        return new n.I({ label: e2.label, displayLabel: t.X._({ id: "rHDP-j" }), question: t.X._({ id: "MHexfz" }), options: o3, auto: e2.auto, selected: i >= 0 ? i : 2 });
      }
    }
  }
  e.s(["L", 0, function(e2, t2) {
    return { steps: e2.questions.map((e3) => e3.label), initialFormState: () => {
      let n2 = {};
      for (let r2 of e2.questions) n2[r2.label] = o(r2, t2);
      return n2;
    } };
  }, "v", 0, o]);
}, 833309, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(428683), r = e.i(555145), o = e.i(887527), i = e.i(654656), a = e.i(892194), s = e.i(524473), l = e.i(575084), c = e.i(541075), d = e.i(358280), u = e.i(256266);
  let f = () => (0, u.B)() ? "md" : "sm", h = () => {
    let e2 = { content: '""', position: "absolute", insetStart: 3, insetEnd: 3, height: "1px", bg: (0, a.W)("blue.50", "whiteAlpha.200") };
    return { position: "relative", sx: { "&::after": { ...e2, bottom: 0 }, "&:first-child::before": { ...e2, top: 0 } } };
  }, m = ({ isSelected: e2, children: n2, as: o2 = "button", ...i2 }) => {
    let { hoverBg: s2 } = { hoverBg: (0, a.W)("blue.50", "blue.700") }, l2 = h(), c2 = "button" === o2;
    return (0, t.jsx)(r.f, { as: o2, type: c2 ? "button" : void 0, role: "group", w: "100%", px: 3, py: 3, align: "center", spacing: 3, cursor: c2 ? "pointer" : void 0, outline: "none", bg: e2 ? s2 : void 0, _hover: { bg: s2 }, _focus: { outline: "none", boxShadow: "none", bg: s2 }, _focusVisible: { outline: "none", boxShadow: "none", bg: s2 }, _active: c2 ? { bg: s2 } : void 0, _focusWithin: c2 ? void 0 : { bg: s2 }, borderRadius: "lg", ...l2, ...i2, children: n2 });
  }, p = ({ children: e2, isSelected: r2, variant: o2 = "filled" }) => {
    let i2, s2, l2, c2 = "outlined" === o2, d2 = "radio" === o2, u2 = (0, a.W)("gray.100", "whiteAlpha.200"), f2 = (0, a.W)("blue.100", "blue.800"), h2 = (0, a.W)("gray.300", "whiteAlpha.400");
    return (c2 || d2) && r2 ? (i2 = "blue.600", s2 = "none", l2 = void 0) : c2 ? (i2 = "transparent", s2 = "1px solid", l2 = h2) : (i2 = d2 ? u2 : r2 ? f2 : u2, s2 = "none", l2 = void 0), (0, t.jsx)(n.f, { flexShrink: 0, w: "24px", h: "24px", borderRadius: "md", bg: i2, border: s2, borderColor: l2, _groupHover: r2 ? void 0 : { bg: c2 ? "transparent" : f2, border: c2 ? "1px solid" : "none", borderColor: c2 ? h2 : void 0 }, _groupFocus: r2 ? void 0 : { bg: c2 ? "transparent" : f2, border: c2 ? "1px solid" : "none", borderColor: c2 ? h2 : void 0 }, display: "flex", alignItems: "center", justifyContent: "center", children: e2 });
  }, g = ({ isSelected: e2, emptyIcon: r2 }) => (0, t.jsx)(p, { isSelected: e2, variant: "outlined", children: e2 ? (0, t.jsx)(c.f, { icon: l.Le, color: "white", fontSize: 12 }) : r2 ? (0, t.jsx)(n.f, { color: "gray.500", _dark: { color: "gray.400" }, transform: "translateY(-1px)", children: (0, t.jsx)(c.f, { icon: r2, fontSize: 12 }) }) : null }), y = ({ index: e2, isSelected: r2, emptyIcon: i2 }) => (0, t.jsx)(p, { isSelected: r2, variant: "radio", children: i2 ? r2 ? (0, t.jsx)(c.f, { icon: i2, color: "white", fontSize: 12 }) : (0, t.jsx)(n.f, { color: "gray.500", _dark: { color: "gray.400" }, transform: "translateY(-1px)", children: (0, t.jsx)(c.f, { icon: i2, fontSize: 12 }) }) : (0, t.jsx)(o.f, { fontSize: "xs", fontWeight: "bold", fontFamily: "mono", color: r2 ? "white" : "gray.600", _dark: r2 ? void 0 : { color: "gray.300" }, lineHeight: 1, children: e2 + 1 }) });
  e.s(["a", 0, g, "T", 0, y, "m", 0, m, "K", 0, ({ children: e2 }) => (0, t.jsx)(n.f, { borderRadius: "lg", children: e2 }), "M", 0, ({ label: e2, description: n2, isSelected: r2, multi: s2, index: l2, onSelect: c2 }) => {
    let d2 = (0, a.W)("gray.500", "gray.400"), u2 = (0, a.W)("blue.600", "blue.300"), h2 = (0, a.W)("gray.800", "gray.200");
    return (0, t.jsxs)(m, { "data-option-index": l2, onClick: c2, isSelected: r2 && !s2, children: [s2 ? (0, t.jsx)(g, { isSelected: r2 }) : (0, t.jsx)(y, { index: l2, isSelected: r2 }), (0, t.jsxs)(i.f, { spacing: 0, align: "start", flex: 1, children: [(0, t.jsx)(o.f, { fontSize: f(), fontWeight: "medium", textAlign: "start", color: r2 ? u2 : h2, children: e2 }), n2 && (0, t.jsx)(o.f, { fontSize: "xs", color: d2, textAlign: "start", children: n2 })] })] });
  }, "r", 0, ({ onClick: e2 }) => (0, t.jsxs)(m, { onClick: e2, isSelected: false, children: [(0, t.jsx)(p, { children: (0, t.jsx)(n.f, { color: "gray.500", _dark: { color: "gray.400" }, children: (0, t.jsx)(c.f, { icon: s.$E, fontSize: 12 }) }) }), (0, t.jsx)(o.f, { fontSize: "sm", fontWeight: "medium", color: "gray.400", _dark: { color: "gray.500" }, children: (0, t.jsx)(d.O, { id: "4m3nxQ" }) })] }), "B", 0, f, "C", 0, h]);
}, 181610, (e) => {
  "use strict";
  var t = e.i(191788);
  class n {
    label;
    displayLabel;
    question;
    auto;
    visible;
    constructor(e2) {
      this.label = e2.label, this.displayLabel = e2.displayLabel, this.question = e2.question, this.auto = e2.auto, this.visible = e2.visible;
    }
    clone(e2) {
      return Object.assign(Object.create(Object.getPrototypeOf(this)), this, e2);
    }
    setAuto(e2) {
      return this.auto === e2 ? this : this.clone({ auto: e2 });
    }
    handleSelect(e2) {
      return this.clone({ selected: e2 });
    }
  }
  let r = (e2, t2) => !e2.visible || e2.visible(t2), o = (e2, t2) => {
    let n2 = t2[e2];
    return !!n2 && (!!n2.auto || !r(n2, t2));
  }, i = (e2, t2, n2) => {
    let r2 = t2.indexOf(e2);
    for (let e3 = r2 + 1; e3 < t2.length; e3++) if (!o(t2[e3], n2)) return t2[e3];
    return a;
  }, a = "review";
  e.s(["t", 0, -1, "F", 0, class extends n {
    type = "number";
    multiSelect = false;
    options;
    selected;
    freeform;
    constructor(e2) {
      super(e2), this.options = e2.options, this.selected = e2.selected, this.freeform = e2.freeform;
    }
    value() {
      if (null !== this.selected) return -1 === this.selected ? String(this.freeform?.current ?? 0) : String(this.options[this.selected]?.value);
    }
    displayValue() {
      if (null !== this.selected) return -1 === this.selected ? this.freeform?.current?.toString() : this.options[this.selected]?.label;
    }
    hasValidSelection() {
      return null !== this.selected && (this.freeform && -1 === this.selected ? null != this.freeform.current : this.selected >= 0);
    }
    handleFreeformChange(e2) {
      return this.clone({ selected: -1, freeform: this.freeform && { ...this.freeform, current: e2 } });
    }
  }, "u", 0, a, "G", 0, class extends n {
    type = "text";
    multiSelect = true;
    options;
    selected;
    freeform;
    constructor(e2) {
      super(e2), this.options = e2.options, this.selected = e2.selected, this.freeform = e2.freeform;
    }
    value() {
      if (0 !== this.selected.length) return this.selected.map((e2) => {
        let t2;
        return -1 === e2 ? this.freeform?.current ?? "" : (t2 = this.options[e2]).key ?? t2.text;
      }).filter(Boolean);
    }
    displayValue() {
      if (0 === this.selected.length) return;
      let e2 = [];
      for (let t2 of this.selected) -1 === t2 ? this.freeform?.current && e2.push(this.freeform.current) : this.options[t2] && e2.push(this.options[t2].text);
      return e2.length > 0 ? e2.join(", ") : void 0;
    }
    hasValidSelection() {
      return 0 !== this.selected.length && this.selected.some((e2) => -1 !== e2 || (this.freeform?.current?.length ?? 0) > 0);
    }
    handleSelect(e2) {
      let t2 = this.selected.includes(e2) ? this.selected.filter((t3) => t3 !== e2) : [...this.selected, e2];
      return this.clone({ selected: t2 });
    }
    handleFreeformChange(e2) {
      let t2 = e2 ? this.selected.includes(-1) ? this.selected : [...this.selected, -1] : this.selected.filter((e3) => -1 !== e3);
      return this.clone({ selected: t2, freeform: this.freeform && { ...this.freeform, current: e2 } });
    }
  }, "I", 0, class extends n {
    type = "text";
    multiSelect = false;
    options;
    selected;
    freeform;
    constructor(e2) {
      super(e2), this.options = e2.options, this.selected = e2.selected, this.freeform = e2.freeform;
    }
    value() {
      if (null === this.selected) return;
      if (-1 === this.selected) return this.freeform?.current ?? "";
      let e2 = this.options[this.selected];
      return e2?.key ?? e2?.text;
    }
    displayValue() {
      if (null !== this.selected) return -1 === this.selected ? this.freeform?.current || void 0 : this.options[this.selected]?.text;
    }
    hasValidSelection() {
      return null !== this.selected && (-1 === this.selected ? (this.freeform?.current?.length ?? 0) > 0 : this.selected >= 0);
    }
    handleFreeformChange(e2) {
      return this.clone({ selected: -1, freeform: this.freeform && { ...this.freeform, current: e2 } });
    }
  }, "B", 0, r, "N", 0, function(e2) {
    let t2 = {};
    for (let [n2, o2] of Object.entries(e2)) o2 && r(o2, e2) && (t2[n2] = o2.value());
    return t2;
  }, "x", 0, function({ steps: e2, initialFormState: n2, startAtReview: r2 }) {
    let [s, l] = (0, t.useState)(n2), [c, d] = (0, t.useState)(() => r2 ? a : e2.find((e3) => !o(e3, s)) ?? a), [u, f] = (0, t.useState)(() => c === a), h = (0, t.useCallback)((e3) => {
      d(e3), e3 === a ? f(true) : l((t2) => {
        let n3 = t2[e3];
        return n3?.auto ? { ...t2, [e3]: n3.setAuto(false) } : t2;
      });
    }, []), m = (0, t.useCallback)(() => {
      c !== a && h(i(c, e2, s));
    }, [c, e2, s, h]), p = (0, t.useCallback)(() => {
      if (c === a) return;
      let t2 = e2.indexOf(c);
      for (let n3 = t2 - 1; n3 >= 0; n3--) if (!o(e2[n3], s)) return void h(e2[n3]);
    }, [c, e2, s, h]), g = (0, t.useCallback)(() => {
      c !== a && (u ? h(a) : m());
    }, [c, u, m, h]), y = (0, t.useCallback)((t2, { autoAdvance: n3 = true } = {}) => {
      c !== a && l((r3) => {
        let o2 = r3[c];
        if (!o2) return r3;
        let s2 = { ...r3, [c]: o2.handleSelect(t2) };
        if (!n3 || o2.multiSelect || -1 === t2) return s2;
        let l2 = u ? a : i(c, e2, s2);
        return d(l2), l2 === a && f(true), s2;
      });
    }, [c, e2, u]), S = (0, t.useCallback)((e3) => {
      c !== a && l((t2) => e3 === t2[c] ? t2 : { ...t2, [c]: e3 });
    }, [c]), b = (0, t.useMemo)(() => e2.filter((e3) => !o(e3, s)), [e2, s]), v = b.indexOf(c), I = c === a || (s[c]?.hasValidSelection() ?? false);
    return { formState: s, setFormState: l, currentStep: c, setCurrentStep: h, hasReachedReview: u, goToNextStep: m, goToPrevStep: p, submitAndAdvance: g, handleSelectOption: y, updateCurrentStep: S, canSubmitCurrentStep: I, questionSteps: e2, visibleQuestionSteps: b, currentVisibleIndex: v };
  }]);
}, 870213, (e) => {
  "use strict";
  var t = e.i(191788);
  e.s(["f", 0, (e2) => {
    let [n, r] = (0, t.useState)(false), [o, i] = (0, t.useState)(true), a = (0, t.useRef)(null), s = (0, t.useCallback)(() => {
      let t2 = e2.current;
      if (!t2) return;
      let n2 = t2.scrollHeight - t2.scrollTop - t2.clientHeight;
      r(t2.scrollHeight > t2.clientHeight && n2 >= 8), i(t2.scrollTop < 8);
    }, [e2]), l = (0, t.useCallback)(() => {
      null == a.current && (a.current = requestAnimationFrame(() => {
        a.current = null, s();
      }));
    }, [s]), c = (0, t.useCallback)(() => {
      let t2 = e2.current;
      t2 && t2.scrollTo({ top: t2.scrollHeight, behavior: "smooth" });
    }, [e2]);
    return (0, t.useEffect)(() => {
      let t2 = e2.current;
      if (!t2) return;
      s();
      let n2 = new ResizeObserver(l);
      n2.observe(t2);
      let r2 = new MutationObserver(l);
      return r2.observe(t2, { childList: true, subtree: true }), () => {
        null != a.current && cancelAnimationFrame(a.current), a.current = null, n2.disconnect(), r2.disconnect();
      };
    }, [e2, s, l]), { hasOverflow: n, isAtTop: o, onScroll: l, scrollToBottom: c };
  }]);
}, 589566, (e) => {
  "use strict";
  let t = `transparent 0px, rgba(0,0,0,0.2) ${0.3 * 24}px, rgba(0,0,0,0.5) ${0.55 * 24}px, rgba(0,0,0,0.8) 18px, black 24px`, n = `black calc(100% - 24px), rgba(0,0,0,0.8) calc(100% - 18px), rgba(0,0,0,0.5) calc(100% - ${0.55 * 24}px), rgba(0,0,0,0.2) calc(100% - ${0.3 * 24}px), transparent 100%`, r = "black 0px, black 24px", o = "black calc(100% - 24px), black 100%", i = (e2, t2) => {
    let n2 = `linear-gradient(to bottom, ${e2}, ${t2})`;
    return { maskImage: n2, WebkitMaskImage: n2 };
  }, a = { topFlat_bottomFlat: i(r, o), topFlat_bottomEased: i(r, n), topEased_bottomFlat: i(t, o), topEased_bottomEased: i(t, n) };
  e.s(["f", 0, ({ isAtTop: e2, hasOverflow: t2 }) => e2 ? t2 ? a.topFlat_bottomEased : a.topFlat_bottomFlat : t2 ? a.topEased_bottomEased : a.topEased_bottomFlat]);
}]);
