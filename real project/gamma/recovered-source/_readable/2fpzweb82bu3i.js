;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "22cef6ac-58d7-f0c2-6936-5655cf044c62");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 69762, 126082, (e) => {
  "use strict";
  var t = e.i(733618), n = e.i(729865), a = e.i(512442);
  let i = /* @__PURE__ */ new Set([...Object.keys(n.g), ...Object.keys(a.f), ...Object.keys(t.I)]);
  e.s(["f", 0, function(e2) {
    let t2 = e2?.trim();
    if (!t2) return [];
    let n2 = (e3) => {
      let t3 = e3.filter((e4) => i.has(e4)), n3 = e3.filter((e4) => !i.has(e4));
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
  let r = (0, e.i(745725).O)("1234567890abcdefghijklmnopqrstuvwxyz", 8);
  e.s(["f", 0, (e2, t2, n2) => {
    let a2 = { id: r(), messageId: e2, timestamp: (/* @__PURE__ */ new Date()).toISOString(), outlineContent: t2, ...n2 ? { settings: n2 } : {} };
    return console.debug("[gen3] creating checkpoint", a2), a2;
  }], 126082);
}, 362526, 45667, 783444, 209320, (e) => {
  "use strict";
  var t = e.i(683989), n = e.i(159080);
  let a = n.f`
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
`, i = n.f`
  ${a}
  query GetDocGenerationSources($docGenerationId: ID!) {
    docGenerationSources(docGenerationId: $docGenerationId) {
      ...DocGenerationSourceFragment
    }
  }
`, r = n.f`
  ${a}
  mutation CreateDocGenerationSource($input: CreateDocGenerationSourceInput!) {
    createDocGenerationSource(input: $input) {
      ...DocGenerationSourceFragment
    }
  }
`;
  n.f`
  ${a}
  mutation CreateDocGenerationSources(
    $input: CreateDocGenerationSourcesInput!
  ) {
    createDocGenerationSources(input: $input) {
      ...DocGenerationSourceFragment
    }
  }
`;
  let o = n.f`
  ${a}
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
  ${a}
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
`, e.s(["A", 0, r, "o", 0, s, "q", 0, i, "m", 0, o], 45667);
  var d = e.i(242349), c = e.i(582690);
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
      return (0, d.f)(e3.url) && (t2.marks = [{ type: "link", attrs: { href: e3.url } }]), { type: "bullet", content: [t2] };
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
    let n2 = (0, c.t)(e2.state.doc), { sourcesCardAdded: a2 } = t2.getState();
    if (a2 && !h(n2)) return;
    let i2 = g(t2, u(n2));
    if (0 === i2.length) return;
    let r2 = { type: "card", attrs: { role: "sources" }, content: [{ type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: t2.getState().sourcesHeading ?? "Sources" }] }, ...m(i2)] }, o2 = e2.state.schema.nodeFromJSON(r2), { tr: s2 } = e2.state, l2 = p(e2.state.doc);
    l2 && s2.delete(l2.pos, l2.pos + l2.node.nodeSize), s2.insert(s2.doc.content.size, o2), e2.view.dispatch(s2), t2.setState({ outline: (0, c.t)(e2.state.doc), sourcesCardAdded: true });
  }
  e.s(["E", 0, u, "p", 0, y, "Z", 0, function(e2, t2, n2) {
    if (!e2 || e2.isDestroyed) return;
    let a2 = (0, c.t)(e2.state.doc), { sourcesCardAdded: i2 } = t2.getState(), r2 = new Set([...u(a2)].filter((e3) => !n2.has(e3)));
    if (0 === r2.size) return;
    let o2 = g(t2, r2);
    if (0 === o2.length) return;
    if (!i2) return void y(e2, t2);
    let s2 = h(a2);
    if (!s2) return;
    let l2 = (function(e3) {
      let t3 = /* @__PURE__ */ new Set();
      for (let n3 of e3.content ?? []) {
        if ("bullet" !== n3.type) continue;
        let e4 = n3.content?.[0]?.marks?.find((e5) => "link" === e5.type);
        e4?.attrs?.href && t3.add(e4.attrs.href);
      }
      return t3;
    })(s2), d2 = o2.filter((e3) => !l2.has(e3.url));
    if (0 === d2.length) return;
    let f2 = p(e2.state.doc);
    if (!f2) return;
    let S2 = m(d2).map((t3) => e2.state.schema.nodeFromJSON(t3)), { tr: v2 } = e2.state;
    v2.insert(f2.pos + 1 + f2.node.content.size, S2), e2.view.dispatch(v2), t2.setState({ outline: (0, c.t)(e2.state.doc) });
  }, "k", 0, h], 783444), e.i(185340);
  var S = e.i(727961);
  let v = async (e2, t2) => {
    let n2 = await e2.query({ query: S.D2, variables: { docGenerationId: t2 }, fetchPolicy: "network-only", returnPartialData: false });
    return n2.data?.docGenerationSources ?? [];
  };
  async function b(e2, n2, a2) {
    let i2 = u(e2);
    if (0 === i2.size) return;
    let r2 = (0, t.n)();
    if (await Promise.allSettled([...i2].map((e3) => r2.mutate({ mutation: o, variables: { id: e3, docGenerationId: n2, input: { hidden: false } } }))), !a2) return;
    let s2 = new Set(a2.getState().docGenerationSources.map((e3) => e3.id));
    if (![...i2].every((e3) => s2.has(e3))) try {
      let e3 = await v(r2, n2), t2 = a2.getState().docGenerationSources, o2 = new Set(t2.map((e4) => e4.id)), s3 = e3.filter((e4) => i2.has(e4.id) && !o2.has(e4.id));
      s3.length > 0 && a2.getState().setDocGenerationSources([...t2, ...s3]);
    } catch (e3) {
      console.error("[showCitedSources] Failed to sync cited sources:", e3);
    }
  }
  e.s(["f", 0, v], 209320), e.s(["f", 0, b], 362526);
}, 29553, (e) => {
  "use strict";
  e.s(["f", 0, (e2, t) => {
    let n = e2.trim().toLowerCase();
    return n ? t.find((e3) => e3.id.toLowerCase() === n || (e3.name?.toLowerCase() ?? "") === n) ?? null : null;
  }]);
}, 551265, (e) => {
  "use strict";
  let t, n, a, i, r, o, s;
  var l = e.i(25897), d = e.i(961260), c = e.i(439105), u = e.i(802312), f = e.i(69762), h = e.i(650914), m = e.i(820786), p = e.i(844290), g = e.i(853081), y = e.i(683989), S = e.i(727961), v = e.i(561553);
  e.i(144786);
  var b = e.i(275316), I = e.i(126082), C = e.i(582690), k = e.i(297391), w = e.i(75572), G = e.i(376210), x = e.i(418755), D = e.i(484772), R = e.i(283591), E = e.i(359227), M = e.i(444577), F = e.i(509510), q = e.i(195305), K = e.i(820135), A = e.i(379457), $ = e.i(362526), O = e.i(29553), T = e.i(783444), L = e.i(873586), z = e.i(493423), N = e.i(396460), P = e.i(549950);
  let _ = (e2) => {
    let t2 = e2.match(/<\/card\b[^>]*>/gi);
    return t2 ? t2.length : 0;
  };
  function j(e2, t2, n2, a2, i2) {
    if (0 === i2) return e2.commands.setContent(t2), a2;
    let { state: r2 } = e2, { tr: o2 } = r2, s2 = Math.min(i2, r2.doc.childCount), l2 = n2.slice(s2), d2 = 0;
    for (let e3 = 0; e3 < s2; e3++) d2 += r2.doc.child(e3).nodeSize;
    d2 < r2.doc.content.size && o2.delete(d2, r2.doc.content.size);
    let c2 = false;
    for (let e3 of l2) try {
      o2.insert(o2.doc.content.size, r2.schema.nodeFromJSON(e3));
    } catch {
      c2 = true;
    }
    return o2.docChanged && e2.view.dispatch(o2), c2 ? 0 : a2;
  }
  let V = d.z.object({ "Deck style": c.z.enum(["minimal", "visual", "classic", "consultant"]).nullish().catch(null) }), U = { type: "doc", content: [] };
  function Y(e2, t2, n2) {
    let a2 = e2.getState().settings, i2 = e2.getState().outline ?? U, r2 = (0, I.f)(t2, i2, a2);
    e2.getState().addCheckpoint(r2), e2.setState({ settings: n2 });
    let o2 = (0, I.f)(t2, i2, n2);
    return e2.getState().addCheckpoint(o2), { beforeCheckpointId: r2.id, afterCheckpointId: o2.id };
  }
  async function B(e2) {
    let t2 = e2.trim().replace(/\s+/g, " ").toLowerCase();
    if (!t2) return null;
    let n2 = (0, y.n)(), [a2, i2, r2] = await Promise.all([n2.query({ query: S.XS, variables: { workspaceId: (0, q.q)(), archived: false }, returnPartialData: false }), n2.query({ query: S.fy, variables: {}, returnPartialData: false }), fetch(R.k).then((e3) => e3.json()).then((e3) => (e3.default || e3).fonts ?? []).catch(() => [])]), o2 = [...a2.data.fonts ?? [], ...i2.data.fonts ?? [], ...r2].find((e3) => e3.name.trim().replace(/\s+/g, " ").toLowerCase() === t2);
    return o2 ? { id: o2.id, name: o2.name } : null;
  }
  let X = { askUserQuestions: { available: () => true, execute: async function(e2, t2) {
    let { agentStore: n2, docGenerationId: a2 } = t2, i2 = (0, L.L)(e2, (0, P.s)(n2.getState().settings)), r2 = i2.steps.length;
    (0, D.W)({ docGenerationId: a2, questionCount: r2 });
    let o2 = await n2.getState().showMiniform(i2);
    if ((0, D.O)({ docGenerationId: a2, questionCount: r2, resolution: o2 ? "answered" : "dismissed" }), !o2) return { status: "dismissed" };
    let s2 = V.parse(o2), l2 = { status: "success", answers: o2 };
    if (s2["Deck style"]) {
      let e3 = s2["Deck style"];
      n2.setState((t3) => ({ settings: { ...t3.settings, deckStyle: e3 } })), l2.deckStyle = e3, l2.styleGuidance = N.e[e3];
    }
    return l2;
  } }, editOutline: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(r2.state.doc), l2 = (0, T.E)(s2), d2 = (0, I.f)(o2, s2, i2.getState().settings);
    i2.getState().addCheckpoint(d2);
    let c2 = (0, C.V)(s2);
    if (!c2.includes(e2.find)) throw Error("Find string not found in outline");
    let u2 = e2.replaceAll ? c2.replaceAll(e2.find, e2.replace) : c2.replace(e2.find, e2.replace), f2 = (0, C.p)(u2);
    r2 && !r2.isDestroyed && r2.commands.setContent(f2), i2.setState({ outline: f2 }), await (0, $.f)((0, C.t)(r2.state.doc), t2.docGenerationId, i2), (0, T.Z)(r2, i2, l2);
    let h2 = (0, I.f)(o2, i2.getState().outline, i2.getState().settings);
    return i2.getState().addCheckpoint(h2), { status: "success", beforeCheckpointId: d2.id, afterCheckpointId: h2.id };
  } }, webSearch: { available: () => true, execute: void 0 }, readSource: { available: () => true, execute: void 0 }, readGamma: { available: () => true, execute: void 0 }, grepSource: { available: () => true, execute: void 0 }, writeOutline: { available: () => true, onInputStreaming: (t = "", n = 0, a = null, i = 0, r = null, o = 0, s = (e2, l2) => {
    if (a = null, !l2.getState().isStreamingOutline) return;
    if (!e2 || e2.isDestroyed) {
      t = "", n = 0, r = null, o = 0;
      return;
    }
    if (!l2.getState().isStreamingOutline || n >= t.length) return;
    let d2 = performance.now();
    if (d2 - i < 32) {
      a = requestAnimationFrame(() => s(e2, l2));
      return;
    }
    i = d2;
    let c2 = Math.max(3, Math.ceil((t.length - n) / 6));
    n = Math.min(n + c2, t.length);
    let u2 = t.substring(0, n), f2 = (0, C.p)(u2), h2 = f2.content || [];
    o = j(e2, f2, h2, _(u2), o), n < t.length && (a = requestAnimationFrame(() => s(e2, l2)));
  }, (e2, i2, l2) => {
    let d2 = e2.outlineHtml;
    if (!d2 || d2 === t) return;
    l2.toolCallId !== r && (r = l2.toolCallId, n = 0, o = 0), t = d2;
    let { agentStore: c2, editor: u2 } = i2;
    c2.getState().isStreamingOutline || c2.setState({ isStreamingOutline: true }), u2 && !u2.isDestroyed && null === a && (a = requestAnimationFrame(() => s(u2, c2)));
  }), execute: async function(e2, t2, n2, a2) {
    let i2, { agentStore: r2, editor: o2 } = t2, { messageId: s2 } = a2, l2 = false, { outline: d2, pendingBeforeCheckpointId: c2 } = r2.getState();
    if (c2) i2 = c2, l2 = true, r2.setState({ pendingBeforeCheckpointId: null });
    else if (d2) {
      let e3 = (0, I.f)(s2, d2, r2.getState().settings);
      r2.getState().addCheckpoint(e3), i2 = e3.id;
    }
    let u2 = (0, M.r)((0, C.p)(e2.outlineHtml));
    o2 && !o2.isDestroyed && o2.commands.setContent(u2), r2.setState({ outline: u2, isStreamingOutline: false }), e2.preserveContent && r2.setState((e3) => ({ settings: { ...e3.settings, textMode: "preserve" } })), r2.setState({ sourcesCardAdded: false, sourcesHeading: e2.sourcesHeading ?? null }), o2 && !o2.isDestroyed && (await (0, $.f)((0, C.t)(o2.state.doc), t2.docGenerationId, r2), (0, T.p)(o2, r2));
    let f2 = (0, I.f)(s2, r2.getState().outline, r2.getState().settings);
    return r2.getState().addCheckpoint(f2), (0, D.K)({ generatorVersion: h.C.Gen3, docGenerationId: t2.docGenerationId, cardCount: u2.content?.filter((e3) => "card" === e3.type).length ?? 0, interactionId: s2 }), { status: "success", beforeCheckpointId: i2, afterCheckpointId: f2.id, regenerated: l2 };
  } }, addCards: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2, { cards: s2 } = e2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let l2 = (0, C.t)(r2.state.doc), d2 = (0, T.E)(l2), c2 = (0, I.f)(o2, l2, i2.getState().settings);
    i2.getState().addCheckpoint(c2);
    let { tr: u2 } = r2.state, f2 = [], h2 = null;
    for (let { insertBeforeCardId: e3, cardContent: t3 } of s2) {
      let n3 = (0, C.p)(t3), a3 = n3.content?.[0];
      if (!a3 || "card" !== a3.type) throw Error("Failed to parse card content - expected <card> wrapper");
      let i3 = (0, z.d)();
      a3.attrs = { ...a3.attrs, id: i3 }, f2.push(i3);
      let o3 = W(u2.doc, e3), s3 = r2.state.schema.nodeFromJSON(a3);
      u2.insert(o3, s3), h2 = o3;
    }
    if (null !== h2) {
      let e3 = f2[f2.length - 1], t3 = H(u2.doc, e3);
      if (t3) {
        let e4 = t3.pos + t3.node.nodeSize - 1, n3 = (0, F.V)(u2.doc.resolve(e4), -1);
        n3 && u2.setSelection(n3);
      }
    }
    r2.view.dispatch(u2), f2.length > 0 && Z(r2, f2[f2.length - 1]);
    let m2 = (0, C.t)(r2.state.doc);
    i2.setState({ outline: m2 }), await (0, $.f)((0, C.t)(r2.state.doc), t2.docGenerationId, i2), (0, T.Z)(r2, i2, d2);
    let p2 = (0, I.f)(o2, i2.getState().outline, i2.getState().settings);
    return i2.getState().addCheckpoint(p2), { status: "success", cardIds: f2, beforeCheckpointId: c2.id, afterCheckpointId: p2.id };
  } }, removeCards: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2, { cardIds: s2 } = e2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let l2 = (0, C.t)(r2.state.doc), d2 = (0, I.f)(o2, l2, i2.getState().settings);
    i2.getState().addCheckpoint(d2);
    let c2 = [];
    for (let e3 of s2) {
      let t3 = H(r2.state.doc, e3);
      t3 && c2.push(t3);
    }
    if (0 === c2.length) return { status: "success", removedCardIds: [], beforeCheckpointId: d2.id, afterCheckpointId: d2.id };
    c2.sort((e3, t3) => t3.pos - e3.pos);
    let { tr: u2 } = r2.state;
    for (let { pos: e3, node: t3 } of c2) u2.delete(e3, e3 + t3.nodeSize);
    r2.view.dispatch(u2);
    let f2 = (0, C.t)(r2.state.doc);
    i2.setState({ outline: f2 });
    let h2 = (0, I.f)(o2, i2.getState().outline, i2.getState().settings);
    return i2.getState().addCheckpoint(h2), { status: "success", removedCardIds: c2.map((e3) => e3.node.attrs.id), beforeCheckpointId: d2.id, afterCheckpointId: h2.id };
  } }, moveCards: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2, { moves: s2 } = e2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let l2 = (0, C.t)(r2.state.doc), d2 = (0, I.f)(o2, l2, i2.getState().settings);
    i2.getState().addCheckpoint(d2);
    let { tr: c2 } = r2.state, u2 = [];
    for (let { cardId: e3, insertBeforeCardId: t3 } of s2) {
      if (e3 === t3) continue;
      let n3 = H(c2.doc, e3);
      if (!n3) continue;
      let { pos: a3, node: i3 } = n3;
      c2.delete(a3, a3 + i3.nodeSize);
      let r3 = W(c2.doc, t3);
      c2.insert(r3, i3), u2.push(e3);
    }
    r2.view.dispatch(c2), u2.length > 0 && Z(r2, u2[0]);
    let f2 = (0, C.t)(r2.state.doc);
    i2.setState({ outline: f2 });
    let h2 = (0, I.f)(o2, i2.getState().outline, i2.getState().settings);
    return i2.getState().addCheckpoint(h2), { status: "success", movedCardIds: u2, beforeCheckpointId: d2.id, afterCheckpointId: h2.id };
  } }, updateSettings: { available: () => true, execute: async function(e2, t2, n2, a2) {
    let i2, r2, o2, { agent: s2, agentStore: d2 } = t2, c2 = d2.getState().settings, h2 = {};
    if (void 0 !== e2.deckStyle && (h2.deckStyle = e2.deckStyle), void 0 !== e2.textMode && (h2.textMode = e2.textMode), void 0 !== e2.imageProvider && (h2.imageProvider = e2.imageProvider), void 0 !== e2.styleTemplate && (h2.styleTemplate = e2.styleTemplate), void 0 !== e2.styleReferenceKey) if (e2.styleReferenceKey === N.P || e2.styleReferenceKey === N.E) {
      let t3;
      if (e2.styleReferenceKey === N.E && (t3 = (0, u.i)()[0]), !t3) {
        try {
          let e3 = d2.getState().outline, i3 = e3 ? (0, C.V)(e3) : "", r3 = s2.chat.interaction.traceparent, o3 = await (0, g.Y)({ promptKey: "SelectImageStyle", variables: { input: i3, includeAllStyles: true }, workspaceId: (0, q.q)(), opts: { abortController: a2.abortController, traceparent: r3, toolCallId: n2.toolCallId } });
          t3 = (0, f.f)(o3)[0];
        } catch {
        }
        t3 ??= N.Y.styleReferenceKey;
      }
      h2.styleReferenceKey = t3, i2 = G.r[t3]?.name() ?? t3;
    } else {
      if ("none" !== e2.styleReferenceKey && !l.isValidStyleReferenceKey(e2.styleReferenceKey)) return { status: "style_not_found", requestedStyleReferenceKey: e2.styleReferenceKey, availableStyles: l.STYLE_REFERENCE_ENTRIES.map((e3) => ({ key: e3.key, category: e3.category })), message: 'Unknown styleReferenceKey. Call suggestArtStyles or pass one of the keys from availableStyles (or "none" to clear).' };
      "none" === e2.styleReferenceKey ? h2.styleReferenceKey = "" : h2.styleReferenceKey = e2.styleReferenceKey;
    }
    if (void 0 !== e2.imageModel) if (e2.imageModel === N.E) h2.imageModel = (0, w.X)();
    else {
      let t3 = k.z[e2.imageModel] ?? e2.imageModel;
      if (!k.G[t3]) return { status: "image_model_not_found", requestedImageModel: e2.imageModel, availableImageModels: Object.keys(k.G), message: "Unknown imageModel. Pass one of the ids in availableImageModels, or omit this field to keep the current model." };
      h2.imageModel = t3;
    }
    if (void 0 !== e2.artStylePrompt && (h2.artStylePrompt = e2.artStylePrompt, "" !== e2.artStylePrompt && void 0 === e2.styleReferenceKey && (h2.styleReferenceKey = N.z)), void 0 !== e2.styleReferenceImages && (h2.styleReferenceImages = e2.styleReferenceImages, e2.styleReferenceImages.length > 0 && void 0 === e2.styleReferenceKey && (h2.styleReferenceKey = N.z)), void 0 !== e2.imageLicense && (h2.imageLicense = e2.imageLicense), void 0 !== e2.accentColors && (h2.accentColors = e2.accentColors), void 0 !== e2.fontFamily) if ("" === e2.fontFamily) h2.fontFamily = "";
    else if (b.h.get("fileThemes")) {
      let t3 = await B(e2.fontFamily);
      t3 ? (h2.fontFamily = t3.id, r2 = t3.name) : o2 = { reason: "font_not_found", requestedFontFamily: e2.fontFamily, message: 'No uploaded or built-in font matched that name, so the theme fonts stay in place. Tell the user the font is unavailable and that they can upload it from the "Custom fonts" page in the workspace dashboard sidebar. All other settings in this call were applied.' };
    } else o2 = { reason: "font_not_supported", requestedFontFamily: e2.fontFamily, message: "Font overrides aren't available in this workspace yet, so the theme's fonts stay in place. Tell the user their font choice can't be applied here. All other settings in this call were applied." };
    let I2 = null;
    if (void 0 !== e2.themeId) {
      let t3 = (0, E.L)((0, x.R)().getState());
      if (e2.themeId === N.E) {
        let e3 = (0, q.L)()?.defaultThemeId, n3 = (0, m.U)(t3.map((e4) => e4.id), { workspaceDefaultThemeId: e3, recentThemeIds: (0, m.S)() })[0] ?? N.Y.themeId, a3 = t3.find((e4) => e4.id === n3);
        h2.themeId = n3, I2 = { id: n3, name: a3?.name ?? n3 };
      } else if (e2.themeId === N.P) {
        let e3, i3 = t3.map(v.f);
        if (i3.length > 0) try {
          let r4 = d2.getState().outline, o4 = r4 ? (0, C.V)(r4) : "", l2 = s2.chat.interaction.traceparent, c3 = await (0, g.Y)({ promptKey: "SuggestThemes", variables: { docHtml: o4, allThemes: i3, userRequest: "choose a theme that fits this content" }, workspaceId: (0, q.q)(), opts: { abortController: a2.abortController, traceparent: l2, toolCallId: n2.toolCallId } }), u2 = JSON.parse((0, p.t)(c3));
          e3 = u2?.themes?.find((e4) => t3.some((t4) => t4.id === e4.id))?.id;
        } catch {
        }
        let r3 = (0, q.L)()?.defaultThemeId;
        e3 ??= (r3 && t3.some((e4) => e4.id === r3) ? r3 : void 0) ?? N.Y.themeId;
        let o3 = t3.find((t4) => t4.id === e3);
        h2.themeId = e3, I2 = { id: e3, name: o3?.name ?? e3 };
      } else {
        let n3 = (0, O.f)(e2.themeId, t3);
        if (!n3) return { status: "theme_not_found", requestedThemeId: e2.themeId, availableThemes: t3.map((e3) => ({ id: e3.id, name: e3.name })), message: "No theme matched that id or name. Call suggestThemes to pick one from the list, or try again with an exact id/name from availableThemes." };
        h2.themeId = n3.id, I2 = { id: n3.id, name: n3.name };
      }
    }
    let D2 = h2.imageProvider ?? c2.imageProvider ?? "aiGenerated", R2 = void 0 !== h2.imageModel ? h2.imageModel : c2.imageModel;
    R2 && "aiAnimation" === D2 != !!k.G[R2]?.isVideoModel && (h2.imageModel = null);
    let { beforeCheckpointId: M2, afterCheckpointId: F2 } = Y(d2, a2.messageId, { ...d2.getState().settings, ...h2 }), A2 = h2.imageProvider ?? c2.imageProvider ?? "aiGenerated", $2 = h2.styleReferenceKey ?? c2.styleReferenceKey, T2 = (0, N._)(A2), L2 = $2 === N.z, z2 = { themeId: true, accentColors: true, fontFamily: true, imageProvider: true, textMode: true, styleTemplate: true, deckStyle: true, styleReferenceKey: T2, imageModel: L2, imageLicense: "web" === A2, artStylePrompt: L2, styleReferenceImages: L2 }, P2 = {};
    for (let e3 of Object.keys(h2)) {
      if (!z2[e3]) continue;
      let t3 = void 0 === c2[e3], n3 = c2[e3] !== h2[e3];
      (t3 || n3) && (P2[e3] = h2[e3]);
    }
    if (h2.themeId && (0, m.C)(h2.themeId), h2.imageModel && h2.imageModel !== c2.imageModel) try {
      let e3 = (0, K.R)({ set: { preferredAiImageModel: h2.imageModel } });
      (0, y.n)().mutate({ mutation: S.b4, variables: { patch: e3 } }).catch(() => {
      });
    } catch {
    }
    h2.styleReferenceKey && h2.styleReferenceKey !== N.z && (0, u.a)(h2.styleReferenceKey);
    let _2 = d2.getState().settings.styleReferenceKey, j2 = _2 && _2 !== N.z && void 0 === e2.styleReferenceKey, V2 = void 0 !== e2.imageModel && j2 ? `The current art style preset auto-selects its own model, so "${e2.imageModel}" won't take effect unless the user switches to a custom art style.` : void 0;
    return { status: "success", appliedFields: P2, beforeCheckpointId: M2, afterCheckpointId: F2, ...null !== I2 && { themeName: I2.name }, ...V2 && { warning: V2 }, ...void 0 !== i2 && { styleReferenceName: i2 }, ...void 0 !== r2 && { fontName: r2 }, ...o2 && { fontFailure: o2 } };
  } }, suggestThemes: { available: () => true, execute: async function(e2, t2, n2, a2) {
    let i2, r2, o2, { agent: s2, agentStore: l2 } = t2, d2 = (0, x.R)().getState(), c2 = l2.getState().settings.themeId, u2 = (0, E.L)(d2), f2 = u2.map(v.f).filter((e3) => e3.id !== c2);
    if (0 === f2.length) throw Error("No themes are loaded");
    let h2 = l2.getState().outline, m2 = h2 ? (0, C.V)(h2) : "", y2 = s2.chat.interaction.traceparent, S2 = await (0, g.Y)({ promptKey: "SuggestThemes", variables: { docHtml: m2, allThemes: f2, userRequest: e2.userRequest }, workspaceId: (0, q.q)(), opts: { abortController: a2.abortController, traceparent: y2, toolCallId: n2.toolCallId } });
    try {
      i2 = JSON.parse((0, p.t)(S2));
    } catch (e3) {
      throw Error(`suggestThemes: failed to parse LLM response as JSON: ${e3.message}`);
    }
    if (!i2?.themes || !Array.isArray(i2.themes)) throw Error("suggestThemes: LLM response did not contain a themes array");
    let b2 = i2.themes.map(({ id: e3, name: t3 }) => ({ themeId: e3, themeName: t3 })).filter((e3) => u2.some((t3) => t3.id === e3.themeId));
    if (0 === b2.length) throw Error("No valid themes were suggested");
    let I2 = !!e2.autoselectTheme && !a2.abortController?.signal.aborted;
    return I2 && ({ beforeCheckpointId: r2, afterCheckpointId: o2 } = Y(l2, a2.messageId, { ...l2.getState().settings, themeId: b2[0].themeId })), { status: "success", themeId: b2[0].themeId, themeName: b2[0].themeName, applied: I2, suggestedThemes: b2, previousThemeId: c2, ...r2 && { beforeCheckpointId: r2 }, ...o2 && { afterCheckpointId: o2 } };
  } }, suggestArtStyles: { available: () => true, execute: async function(e2, t2, n2, a2) {
    let i2, r2, { agent: o2, agentStore: s2 } = t2, l2 = s2.getState().settings, d2 = l2.styleReferenceKey, c2 = l2.artStylePrompt, u2 = l2.styleReferenceImages ?? [], h2 = s2.getState().outline, m2 = h2 ? (0, C.V)(h2) : "", p2 = o2.chat.interaction.traceparent, y2 = await (0, g.Y)({ promptKey: "SelectImageStyle", variables: { input: m2 || e2.userRequest, tone: e2.userRequest, includeAllStyles: true }, workspaceId: (0, q.q)(), opts: { abortController: a2.abortController, traceparent: p2, toolCallId: n2.toolCallId } }), S2 = (0, f.f)(y2).filter((e3) => e3 !== d2);
    if (0 === S2.length) throw Error("No valid art styles were suggested");
    let v2 = S2.map((e3) => ({ styleReferenceKey: e3, styleName: G.r[e3]?.name() ?? e3 })), b2 = !!e2.autoselectArtStyle && !a2.abortController?.signal.aborted;
    return b2 && ({ beforeCheckpointId: i2, afterCheckpointId: r2 } = Y(s2, a2.messageId, { ...s2.getState().settings, styleReferenceKey: v2[0].styleReferenceKey, artStylePrompt: "", styleReferenceImages: [] })), { status: "success", styleReferenceKey: v2[0].styleReferenceKey, styleName: v2[0].styleName, applied: b2, suggestedStyles: v2, previousStyleReferenceKey: d2, previousArtStylePrompt: c2, previousStyleReferenceImages: u2, ...i2 && { beforeCheckpointId: i2 }, ...r2 && { afterCheckpointId: r2 } };
  } }, revertToCheckpoint: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2) {
    let { agentStore: n2, editor: a2 } = t2, { beforeCheckpointId: i2 } = e2, r2 = n2.getState().checkpoints[i2];
    if (!r2) throw Error(`Checkpoint not found: ${i2}`);
    if (!a2 || a2.isDestroyed) throw Error("Editor not available");
    return a2.commands.setContent(r2.outlineContent), n2.setState({ outline: r2.outlineContent, ...r2.settings && { settings: r2.settings }, sourcesCardAdded: !!(0, T.k)(r2.outlineContent) }), { status: "success", revertedToCheckpointId: i2 };
  } }, addAttachment: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(r2.state.doc), l2 = (0, I.f)(o2, s2, i2.getState().settings);
    i2.getState().addCheckpoint(l2);
    let d2 = H(r2.state.doc, e2.cardId);
    if (!d2) throw Error(`Card ${e2.cardId} not found`);
    let c2 = (0, z.d)(), { tr: u2 } = r2.state, { schema: f2 } = u2.doc.type, h2 = f2.nodes.attachment.create({ id: c2, type: e2.type, display: e2.display, data: e2.data }), m2 = (function(e3, t3) {
      let n3 = e3.nodeAt(t3);
      if (!n3) return null;
      let a3 = null;
      return n3.forEach((e4, n4) => {
        "attachmentList" !== e4.type.name || a3 || (a3 = { pos: t3 + 1 + n4, node: e4 });
      }), a3;
    })(u2.doc, d2.pos);
    if (m2) {
      let e3 = m2.pos + m2.node.nodeSize - 1;
      u2.insert(e3, h2);
    } else {
      let e3 = f2.nodes.attachmentList.create(null, h2), t3 = d2.pos + d2.node.nodeSize - 1;
      u2.insert(t3, e3);
    }
    r2.view.dispatch(u2);
    let p2 = (0, C.t)(r2.state.doc);
    i2.setState({ outline: p2 });
    let g2 = (0, I.f)(o2, p2, i2.getState().settings);
    return i2.getState().addCheckpoint(g2), { status: "success", attachmentId: c2, beforeCheckpointId: l2.id, afterCheckpointId: g2.id };
  } }, editAttachment: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(r2.state.doc), l2 = (0, I.f)(o2, s2, i2.getState().settings);
    i2.getState().addCheckpoint(l2);
    let d2 = J(r2.state.doc, e2.attachmentId);
    if (!d2) throw Error(`Attachment ${e2.attachmentId} not found`);
    let { tr: c2 } = r2.state;
    c2.setNodeMarkup(d2.pos, void 0, { ...d2.node.attrs, ...void 0 !== e2.display && { display: e2.display }, ...void 0 !== e2.data && { data: e2.data }, ...void 0 !== e2.type && { type: e2.type } }), r2.view.dispatch(c2);
    let u2 = (0, C.t)(r2.state.doc);
    i2.setState({ outline: u2 });
    let f2 = (0, I.f)(o2, u2, i2.getState().settings);
    return i2.getState().addCheckpoint(f2), { status: "success", beforeCheckpointId: l2.id, afterCheckpointId: f2.id };
  } }, removeAttachment: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agentStore: i2, editor: r2 } = t2, { messageId: o2 } = a2;
    if (!r2 || r2.isDestroyed) throw Error("Editor not available");
    let s2 = (0, C.t)(r2.state.doc), l2 = (0, I.f)(o2, s2, i2.getState().settings);
    i2.getState().addCheckpoint(l2);
    let d2 = J(r2.state.doc, e2.attachmentId);
    if (!d2) throw Error(`Attachment ${e2.attachmentId} not found`);
    let { tr: c2 } = r2.state;
    c2.delete(d2.pos, d2.pos + d2.node.nodeSize), r2.view.dispatch(c2);
    let u2 = (0, C.t)(r2.state.doc);
    i2.setState({ outline: u2 });
    let f2 = (0, I.f)(o2, u2, i2.getState().settings);
    return i2.getState().addCheckpoint(f2), { status: "success", beforeCheckpointId: l2.id, afterCheckpointId: f2.id };
  } }, generateDeck: { available: ({ agentStore: e2 }) => null !== e2.getState().outline, execute: async function(e2, t2, n2, a2) {
    let { agent: i2 } = t2;
    return i2.generateDeck({ abortSignal: a2.abortController?.signal, brief: e2.brief, locale: e2.locale });
  } } };
  function H(e2, t2) {
    let n2 = null;
    return e2.descendants((e3, a2) => "card" !== e3.type.name || e3.attrs.id !== t2 || (n2 = { pos: a2, node: e3 }, false)), n2;
  }
  function J(e2, t2) {
    let n2 = null;
    return e2.descendants((e3, a2) => "attachment" !== e3.type.name || e3.attrs.id !== t2 || (n2 = { pos: a2, node: e3 }, false)), n2;
  }
  function W(e2, t2) {
    if (!t2) return e2.content.size;
    let n2 = H(e2, t2);
    if (!n2) throw Error(`Target card ${t2} not found`);
    return n2.pos;
  }
  function Z(e2, t2) {
    requestAnimationFrame(() => {
      let n2 = H(e2.state.doc, t2);
      if (!n2) return;
      let a2 = e2.view.nodeDOM(n2.pos);
      if (!(a2 instanceof HTMLElement)) return;
      let i2 = (0, A.M)(a2);
      i2 && (0, A.g)({ container: i2, child: a2, behavior: "smooth", block: "center" });
    });
  }
  e.s(["i", 0, X, "r", 0, j, "w", 0, _]);
}, 840303, (e) => {
  "use strict";
  e.s(["f", 0, { animation: "gen3Entrance 0.3s cubic-bezier(0.4, 0, 0.2, 1) both", "@keyframes gen3Entrance": { from: { opacity: 0, transform: "translateY(8px)" }, to: { opacity: 1, transform: "translateY(0)" } } }]);
}, 115142, (e) => {
  "use strict";
  var t = e.i(391398), n = e.i(613616), a = e.i(344233), i = e.i(892194), r = e.i(524473), o = e.i(541075), s = e.i(408122);
  e.s(["f", 0, ({ visible: e2, onClick: l, bottom: d = "12px" }) => {
    let c = (0, i.W)("white", "elevation.2");
    return (0, t.jsx)(n.f, { justify: "center", position: "absolute", bottom: d, insetStart: 0, insetEnd: 0, zIndex: 20, opacity: +!!e2, visibility: e2 ? "visible" : "hidden", pointerEvents: "none", transition: "opacity 0.2s, visibility 0s 0.2s", children: (0, t.jsx)(a.f, { "aria-label": s.X._({ id: "oOi11l" }), icon: (0, t.jsx)(o.f, { icon: r.FG }), size: "sm", variant: "plain", bg: c, boxShadow: "lg", pointerEvents: e2 ? "auto" : "none", onClick: l }) });
  }]);
}, 873586, (e) => {
  "use strict";
  var t = e.i(408122), n = e.i(181610), a = e.i(396460);
  function i(e2, i2) {
    switch (e2.type) {
      case "textSingle":
        return new n.I({ label: e2.label, question: e2.question, options: e2.options.map((e3) => ({ text: e3 })), auto: e2.auto, selected: 0, ...e2.allowFreeform ? { freeform: { placeholder: t.X._({ id: "_Boggx" }), current: "" } } : {} });
      case "textMulti":
        return new n.G({ label: e2.label, question: e2.question, options: e2.options.map((e3) => ({ text: e3 })), auto: e2.auto, selected: [0], ...e2.allowFreeform ? { freeform: { placeholder: t.X._({ id: "_Boggx" }), current: "" } } : {} });
      case "number":
        return new n.F({ label: e2.label, displayLabel: "Num cards" === e2.label ? "slide" === i2 ? t.X._({ id: "Wn7BNn" }) : t.X._({ id: "R4OWFD" }) : void 0, question: e2.question, options: e2.options, auto: e2.auto, selected: 0, ...e2.allowFreeform ? { freeform: { current: e2.options[0]?.value ?? 10, min: 1, max: e2.freeformMax ?? 100 } } : {} });
      case "deckStyle": {
        let i3 = a.f.map((e3) => ({ key: e3.deckStyle, text: `${e3.label()} - ${e3.description()}` })), r = i3.findIndex((t2) => t2.key === e2.value);
        return new n.I({ label: e2.label, displayLabel: t.X._({ id: "rHDP-j" }), question: t.X._({ id: "MHexfz" }), options: i3, auto: e2.auto, selected: r >= 0 ? r : 2 });
      }
    }
  }
  e.s(["L", 0, function(e2, t2) {
    return { steps: e2.questions.map((e3) => e3.label), initialFormState: () => {
      let n2 = {};
      for (let a2 of e2.questions) n2[a2.label] = i(a2, t2);
      return n2;
    } };
  }, "v", 0, i]);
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
  let a = (e2, t2) => !e2.visible || e2.visible(t2), i = (e2, t2) => {
    let n2 = t2[e2];
    return !!n2 && (!!n2.auto || !a(n2, t2));
  }, r = (e2, t2, n2) => {
    let a2 = t2.indexOf(e2);
    for (let e3 = a2 + 1; e3 < t2.length; e3++) if (!i(t2[e3], n2)) return t2[e3];
    return o;
  }, o = "review";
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
  }, "u", 0, o, "G", 0, class extends n {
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
  }, "B", 0, a, "N", 0, function(e2) {
    let t2 = {};
    for (let [n2, i2] of Object.entries(e2)) i2 && a(i2, e2) && (t2[n2] = i2.value());
    return t2;
  }, "x", 0, function({ steps: e2, initialFormState: n2, startAtReview: a2 }) {
    let [s, l] = (0, t.useState)(n2), [d, c] = (0, t.useState)(() => a2 ? o : e2.find((e3) => !i(e3, s)) ?? o), [u, f] = (0, t.useState)(() => d === o), h = (0, t.useCallback)((e3) => {
      c(e3), e3 === o ? f(true) : l((t2) => {
        let n3 = t2[e3];
        return n3?.auto ? { ...t2, [e3]: n3.setAuto(false) } : t2;
      });
    }, []), m = (0, t.useCallback)(() => {
      d !== o && h(r(d, e2, s));
    }, [d, e2, s, h]), p = (0, t.useCallback)(() => {
      if (d === o) return;
      let t2 = e2.indexOf(d);
      for (let n3 = t2 - 1; n3 >= 0; n3--) if (!i(e2[n3], s)) return void h(e2[n3]);
    }, [d, e2, s, h]), g = (0, t.useCallback)(() => {
      d !== o && (u ? h(o) : m());
    }, [d, u, m, h]), y = (0, t.useCallback)((t2, { autoAdvance: n3 = true } = {}) => {
      d !== o && l((a3) => {
        let i2 = a3[d];
        if (!i2) return a3;
        let s2 = { ...a3, [d]: i2.handleSelect(t2) };
        if (!n3 || i2.multiSelect || -1 === t2) return s2;
        let l2 = u ? o : r(d, e2, s2);
        return c(l2), l2 === o && f(true), s2;
      });
    }, [d, e2, u]), S = (0, t.useCallback)((e3) => {
      d !== o && l((t2) => e3 === t2[d] ? t2 : { ...t2, [d]: e3 });
    }, [d]), v = (0, t.useMemo)(() => e2.filter((e3) => !i(e3, s)), [e2, s]), b = v.indexOf(d), I = d === o || (s[d]?.hasValidSelection() ?? false);
    return { formState: s, setFormState: l, currentStep: d, setCurrentStep: h, hasReachedReview: u, goToNextStep: m, goToPrevStep: p, submitAndAdvance: g, handleSelectOption: y, updateCurrentStep: S, canSubmitCurrentStep: I, questionSteps: e2, visibleQuestionSteps: v, currentVisibleIndex: b };
  }]);
}]);
