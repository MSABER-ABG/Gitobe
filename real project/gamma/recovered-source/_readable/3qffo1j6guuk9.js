;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "9bb19e42-1bf7-2f0e-78f9-e637aa417d39");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 100807, (e, t, i) => {
  var r = e.r(507402);
  t.exports = function(e2) {
    return r(e2) ? void 0 : e2;
  };
}, 164273, (e, t, i) => {
  var r = e.r(190835);
  t.exports = function(e2, t2, i2) {
    var n = (i2 = "function" == typeof i2 ? i2 : void 0) ? i2(e2, t2) : void 0;
    return void 0 === n ? r(e2, t2, void 0, i2) : !!n;
  };
}, 18333, (e, t, i) => {
  var r = e.r(648346), n = e.r(259093), s = e.r(179505), o = e.r(478969), l = e.r(863626), a = e.r(100807), d = e.r(648043), c = e.r(410845);
  t.exports = d(function(e2, t2) {
    var i2 = {};
    if (null == e2) return i2;
    var d2 = false;
    t2 = r(t2, function(t3) {
      return t3 = o(t3, e2), d2 || (d2 = t3.length > 1), t3;
    }), l(e2, c(e2), i2), d2 && (i2 = n(i2, 7, a));
    for (var u = t2.length; u--; ) s(i2, t2[u]);
    return i2;
  });
}, 682833, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(794229), r = e.i(408500), n = e.i(75151), s = e.i(713225), o = e.i(18296), l = e.i(40317), a = e.i(531768), d = e.i(865799), c = e.i(428683), u = e.i(969641), f = e.i(819197), h = e.i(402818), p = e.i(613616), g = e.i(555145), m = e.i(344233), x = e.i(818315), j = e.i(865639), b = e.i(382167), v = e.i(775493), y = e.i(704077), w = e.i(112010), C = e.i(588183), S = e.i(75495), k = e.i(575329), O = e.i(751827), E = e.i(775274), I = e.i(957714), _ = e.i(641099), A = e.i(147349), R = e.i(918228), T = e.i(865786), P = e.i(878726), D = e.i(260241), M = e.i(480801), W = e.i(595995), z = e.i(887527), N = e.i(963912), L = e.i(406112), F = e.i(620020), X = e.i(654656), U = e.i(575084), B = e.i(541075);
  e.i(828525);
  var G = e.i(896620), H = e.i(358280), V = e.i(408122), $ = e.i(191788), K = e.i(367792);
  e.i(144786);
  var q = e.i(849187), J = e.i(103104);
  e.i(195305);
  var Q = e.i(25747), Y = e.i(944616), Z = e.i(91729);
  let ee = [{ score: 1, label: "Sucks!", description: "Ignored the template, fabricated content, or broke the file." }, { score: 2, label: "Barely usable", description: "Wrong layout/meaning/format in ways requiring redesign." }, { score: 3, label: "Somewhat usable", description: "After rework; right instincts, sloppy execution." }, { score: 4, label: "Correct", description: "With minor polish notes; no rule violations." }, { score: 5, label: "Amazing", description: "Expert-indistinguishable; a brand reviewer signs off unchanged." }], et = { 1: "Ignored the template inventory", 2: "Wrong recipe for the content", 3: "Right instinct, sloppy fit", 4: "Correct, minor polish notes", 5: "Expert-indistinguishable choice" }, ei = `${K.S.API_HOST}/eval-tools/deck-evaluations/human-reviews`, er = [1, 2, 3, 4, 5], en = [1, 2, 3, 4, 5], es = { 5: U.wt, 4: U.OG, 3: U.I8, 2: U.Rp, 1: U.bw }, eo = { 5: "green.500", 4: "green.400", 3: "yellow.500", 2: "orange.500", 1: "red.500" }, el = () => ({ layoutExpert: null, toneAligned: null, synthesis: null, comment: "" }), ea = ({ scores: e2, value: i2, hints: r2, onSelect: n2 }) => (0, t.jsx)(g.f, { spacing: 2, children: e2.map((e3) => (0, t.jsx)(G.f, { label: r2?.[e3] ?? "", isDisabled: !r2?.[e3], placement: "top", children: (0, t.jsx)(u.f, { size: "sm", variant: i2 === e3 ? "solid" : "outline", colorScheme: i2 === e3 ? "deepocean" : "gray", onClick: () => n2(e3), children: e3 }) }, e3)) }), ed = ({ label: e2, children: i2 }) => (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsx)(z.f, { fontSize: "sm", fontWeight: "semibold", children: e2 }), i2] }), ec = ({ docId: e2, docTitle: i2, slides: r2 }) => {
    let n2 = (0, F.f)(), [s2, o2] = (0, $.useState)(null), [l2, a2] = (0, $.useState)(""), [f2, h2] = (0, $.useState)({}), [m2, j2] = (0, $.useState)(false), [b2, v2] = (0, $.useState)(null), y2 = (0, $.useCallback)((e3) => f2[e3] ?? el(), [f2]), w2 = (0, $.useCallback)((e3, t2) => {
      h2((i3) => ({ ...i3, [e3]: { ...i3[e3] ?? el(), ...t2 } }));
    }, []), C2 = (0, $.useMemo)(() => r2.filter((e3) => {
      let t2 = f2[e3.cardIndex];
      return null != t2 && null !== t2.layoutExpert && null !== t2.toneAligned && null !== t2.synthesis;
    }).length, [f2, r2]), S2 = (0, $.useCallback)(async (t2) => {
      j2(true);
      try {
        let n3 = await fetch(ei, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ docId: e2, docTitle: i2, gammaUrl: `${window.location.origin}/docs/${e2}`, state: t2, rubricVersion: "deck-quality-human-v2", human: { deck: { score: s2, label: ee.find(({ score: e3 }) => e3 === s2)?.label ?? null, comment: l2 }, slides: r2.map((e3) => ({ cardIndex: e3.cardIndex, ...y2(e3.cardIndex) })) } }) });
        if (!n3.ok) throw Error(`${n3.status} ${await n3.text()}`);
        let { revision: o3 } = await n3.json();
        v2(o3);
      } catch (e3) {
        n2({ status: "error", title: "Could not save review", description: e3 instanceof Error ? e3.message : "Unknown error" });
      } finally {
        j2(false);
      }
    }, [y2, l2, s2, e2, i2, r2, n2]), k2 = 0 === r2.length ? 0 : Math.round(C2 / r2.length * 100);
    return (0, t.jsxs)(R.f, { spacing: 6, children: [(0, t.jsxs)(R.f, { spacing: 3, bg: "purple.100", borderWidth: "1px", borderColor: "purple.200", borderRadius: "xl", p: 5, children: [(0, t.jsx)(R.f, { spacing: 1, children: (0, t.jsxs)(z.f, { fontWeight: "semibold", children: ["How would you rate this ", J.rS, "?"] }) }), (0, t.jsx)(R.f, { spacing: 2, children: [...ee].reverse().map(({ score: e3, label: i3, description: r3 }) => {
      let n3 = s2 === e3;
      return (0, t.jsx)(c.f, { as: "button", type: "button", textAlign: "start", borderWidth: "2px", borderRadius: "lg", borderColor: n3 ? "deepocean.500" : "gray.200", bg: n3 ? "deepocean.50" : "white", _hover: { borderColor: n3 ? "deepocean.600" : "deepocean.300" }, p: 3, onClick: () => o2(e3), children: (0, t.jsxs)(g.f, { spacing: 3, align: "center", children: [(0, t.jsx)(c.f, { color: eo[e3], fontSize: "2xl", children: (0, t.jsx)(B.f, { icon: es[e3] }) }), (0, t.jsxs)(z.f, { fontSize: "sm", children: [(0, t.jsxs)(z.f, { as: "span", fontWeight: "semibold", children: [e3, " \u2014 ", i3, i3.endsWith("!") ? "" : "."] }), " ", r3] })] }) }, e3);
    }) }), (0, t.jsx)(N.f, { bg: "white", placeholder: `Overall comments on this ${J.rS}\u2026`, value: l2, onChange: (e3) => a2(e3.target.value) })] }), (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsxs)(g.f, { justify: "space-between", children: [(0, t.jsxs)(z.f, { fontSize: "sm", fontWeight: "semibold", children: [C2, " of ", r2.length, " slides reviewed"] }), (0, t.jsxs)(z.f, { fontSize: "sm", color: "gray.500", children: [k2, "%"] })] }), (0, t.jsx)(E.f, { value: k2, size: "sm", colorScheme: "purple" })] }), r2.map((e3) => {
      let i3 = e3.cardIndex + 1, r3 = y2(e3.cardIndex);
      return (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "lg", overflow: "hidden", children: (0, t.jsxs)(_.f, { columns: { base: 1, xl: 2 }, spacing: 0, children: [(0, t.jsx)(p.f, { bg: "gray.50", align: "flex-start", justify: "center", p: 4, children: e3.src ? (0, t.jsx)(x.f, { src: e3.src, alt: `Rendered slide ${i3}`, maxH: "520px", objectFit: "contain", position: "sticky", top: 4 }) : (0, t.jsx)(z.f, { color: "gray.500", children: "Render unavailable" }) }), (0, t.jsxs)(X.f, { align: "stretch", spacing: 5, p: 5, children: [(0, t.jsxs)(z.f, { fontWeight: "semibold", children: ["Slide ", i3] }), (0, t.jsx)(ed, { label: `Layout selection \u2014 ${Z.O}`, children: (0, t.jsx)(ea, { scores: en, hints: et, value: r3.layoutExpert, onSelect: (t2) => w2(e3.cardIndex, { layoutExpert: t2 }) }) }), (0, t.jsx)(ed, { label: "Brand compliance \u2014 Does this slide align with the brand's tone of voice and visual aesthetics?", children: (0, t.jsxs)(g.f, { spacing: 2, children: [(0, t.jsx)(u.f, { size: "sm", variant: true === r3.toneAligned ? "solid" : "outline", colorScheme: true === r3.toneAligned ? "green" : "gray", onClick: () => w2(e3.cardIndex, { toneAligned: true }), children: "Yes" }), (0, t.jsx)(u.f, { size: "sm", variant: false === r3.toneAligned ? "solid" : "outline", colorScheme: false === r3.toneAligned ? "red" : "gray", onClick: () => w2(e3.cardIndex, { toneAligned: false }), children: "No" })] }) }), (0, t.jsx)(ed, { label: "Content awareness \u2014 Does the slide synthesize the source into the right insights, takeaways, and narrative for the intended audience?", children: (0, t.jsx)(ea, { scores: er, value: r3.synthesis, onSelect: (t2) => w2(e3.cardIndex, { synthesis: t2 }) }) }), (0, t.jsx)(ed, { label: "Comment", children: (0, t.jsx)(N.f, { size: "sm", placeholder: "Notes on this slide (optional)", value: r3.comment, onChange: (t2) => w2(e3.cardIndex, { comment: t2.target.value }) }) })] })] }) }, e3.cardIndex);
    }), (0, t.jsxs)(g.f, { justify: "flex-end", align: "center", spacing: 3, children: [null !== b2 && (0, t.jsxs)(d.f, { colorScheme: "green", children: ["Saved revision ", b2] }), (0, t.jsx)(u.f, { size: "sm", variant: "outline", isLoading: m2, onClick: () => void S2("draft"), children: "Save draft" }), (0, t.jsx)(u.f, { size: "sm", colorScheme: "purple", isLoading: m2, onClick: () => void S2("submitted"), children: "Submit review" })] })] });
  }, eu = `${K.S.API_HOST}/eval-tools/deck-evaluations`, ef = ["contentGroundedness", "contentCompleteness", "templateVisualFidelity", "creativeAdaptation", "imageRelevance", "imageEmotionalFit", "imageStyleCompliance", "imageComposition", "instructionFollowing"], eh = "submitted", ep = "completed", eg = "failed", em = "deck-quality-rubric-v2", ex = (e2) => e2.dataBase64 ? `data:${e2.mimeType};base64,${e2.dataBase64}` : void 0, ej = () => ({ contentScore: null, designScore: null, instructionFollowingScore: null }), eb = (e2) => e2.replace(/[_-]+/g, " ").replace(/([A-Z])/g, " $1").replace(/^./, (e3) => e3.toUpperCase()), ev = (e2) => ({ contentGroundedness: V.X._({ id: "XDy1gU" }), contentCompleteness: V.X._({ id: "pGYVxB" }), templateVisualFidelity: V.X._({ id: "bbJqIJ" }), creativeAdaptation: V.X._({ id: "cTPpVD" }), imageRelevance: V.X._({ id: "vZr0w9" }), imageEmotionalFit: V.X._({ id: "CtOXV3" }), imageStyleCompliance: V.X._({ id: "7q1l0l" }), imageComposition: V.X._({ id: "I279No" }), instructionFollowing: V.X._({ id: "3zhx4c" }) })[e2], ey = (e2) => "string" == typeof e2 ? e2 : JSON.stringify(e2, null, 2) ?? "", ew = ({ run: e2, onRefresh: l2 }) => {
    let a2 = (0, F.f)(), m2 = (0, q.S)("deckEvaluationCalibration"), [v2, y2] = (0, $.useState)(() => ((e3) => {
      if (e3.latestReview) return e3.latestReview.payload;
      let t2 = { cards: (e3.inputBundle.renderedCards ?? []).map((e4) => ({ cardIndex: e4.cardIndex, scores: Object.fromEntries(ef.map((e5) => [e5, null])) })), deckScores: ej() };
      return e3.canCurate && e3.originalResult ? { ...t2, hardFailures: e3.originalResult.hardFailures, instructionLedger: e3.originalResult.instructionLedger } : t2;
    })(e2)), [w2, C2] = (0, $.useState)(false), [S2, k2] = (0, $.useState)(false), [O2, A2] = (0, $.useState)(null), T2 = (0, $.useRef)(false), P2 = e2.inputBundle.renderedCards ?? [], D2 = P2.map((e3) => {
      let t2 = ex(e3), i2 = e3.cardIndex + 1;
      return t2 ? { src: t2, label: V.X._({ id: "HdxV7B", values: { cardNumber: i2 } }), cardIndex: e3.cardIndex } : null;
    }).filter((e3) => null !== e3), M2 = e2.versions.rubric === em ? [{ value: 1, label: V.X._({ id: "2opnUB" }) }, { value: 2, label: V.X._({ id: "hPb6sP" }) }, { value: 3, label: V.X._({ id: "ngYqXU" }) }, { value: 4, label: V.X._({ id: "D8bYrF" }) }, { value: 5, label: V.X._({ id: "-eJBgh" }) }, { value: 6, label: V.X._({ id: "wE8PwR" }) }, { value: 7, label: V.X._({ id: "NevTM_" }) }, { value: 8, label: V.X._({ id: "sNTaXV" }) }, { value: 9, label: V.X._({ id: "JLMwcI" }) }, { value: 10, label: V.X._({ id: "uqu8TF" }) }] : [{ value: 1, label: V.X._({ id: "Y1D_yv" }) }, { value: 2, label: V.X._({ id: "z9xwJQ" }) }, { value: 3, label: V.X._({ id: "K_QSDW" }) }, { value: 4, label: V.X._({ id: "nCfdSS" }) }], W2 = e2.versions.rubric === em, L2 = W2 ? 10 : 4, U2 = (0, $.useMemo)(() => {
      let e3 = v2.cards.reduce((e4, t3) => e4 + ef.filter((e5) => null != t3.scores[e5]).length, 0) + Object.values(v2.deckScores ?? ej()).filter((e4) => null != e4).length, t2 = v2.cards.length * ef.length + 3;
      return { completed: e3, total: t2, percent: 0 === t2 ? 0 : Math.round(e3 / t2 * 100) };
    }, [v2]), B2 = U2.completed, K2 = U2.total, Q2 = (0, $.useCallback)(async (t2) => {
      C2(true);
      try {
        let i2 = await fetch(`${eu}/${e2.id}/reviews`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ state: t2, payload: v2, completion: { completedFields: U2.completed, totalFields: U2.total, percent: U2.percent } }) });
        if (!i2.ok) throw Error(await i2.text());
        T2.current = false, t2 === eh && await l2();
      } catch (e3) {
        a2({ status: "error", title: V.X._({ id: "uV7BRP" }), description: e3 instanceof Error ? e3.message : V.X._({ id: "29VNqC" }) });
      } finally {
        C2(false);
      }
    }, [U2, l2, v2, e2.id, a2]);
    (0, $.useEffect)(() => {
      if (!T2.current || e2.latestReview?.state === eh) return;
      let t2 = window.setTimeout(() => void Q2("draft"), 1200);
      return () => window.clearTimeout(t2);
    }, [v2, e2.latestReview?.state, Q2]);
    let Z2 = (e3, t2) => {
      T2.current = true, y2((i2) => ({ ...i2, cards: i2.cards.map((i3) => i3.cardIndex === e3 ? t2(i3) : i3) }));
    }, ee2 = async () => {
      if (e2.latestReview) {
        k2(true);
        try {
          let t2 = await fetch(`${eu}/${e2.id}/calibrations`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sourceReviewId: e2.latestReview.id }) });
          if (!t2.ok) throw Error(await t2.text());
          await l2(), a2({ status: "success", title: V.X._({ id: "eMCnwt" }) });
        } catch (e3) {
          a2({ status: "error", title: V.X._({ id: "MaSIJG" }), description: e3 instanceof Error ? e3.message : V.X._({ id: "29VNqC" }) });
        } finally {
          k2(false);
        }
      }
    };
    return (0, t.jsxs)(R.f, { spacing: 6, children: [(0, t.jsxs)(g.f, { justify: "space-between", align: "start", children: [(0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsxs)(g.f, { spacing: 2, children: [(0, t.jsx)(d.f, { colorScheme: e2.isBlind ? "purple" : "green", children: e2.isBlind ? (0, t.jsx)(H.O, { id: "uo-tn9" }) : (0, t.jsx)(H.O, { id: "8wmDok" }) }), (0, t.jsx)(d.f, { children: e2.status })] }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: W2 ? (0, t.jsx)(H.O, { id: "0DC1oM" }) : (0, t.jsx)(H.O, { id: "dCVvIb" }) })] }), (0, t.jsx)(b.f, { href: `/docs/${e2.docId}`, isExternal: true, fontSize: "sm", children: (0, t.jsx)(H.O, { id: "KjABa4", values: { GAMMA_ARTIFACT_PROPER_NOUN: J.rS } }) })] }), (0, t.jsxs)(R.f, { spacing: 3, bg: "purple.100", borderWidth: "1px", borderColor: "purple.200", borderRadius: "xl", p: 5, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "lJlQSp" }) }), (0, t.jsxs)(_.f, { columns: { base: 1, lg: 2 }, spacing: 4, children: [(0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "lg", p: 4, bg: "white", children: (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", colorScheme: "purple", children: (0, t.jsx)(H.O, { id: "3783y1" }) }), e2.originalResult ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(_.f, { columns: { base: 1, md: 3 }, spacing: 2, children: [["contentScore", V.X._({ id: "4b3oEV" })], ["designScore", V.X._({ id: "f8fH8W" })], ["instructionFollowingScore", V.X._({ id: "3zhx4c" })]].map(([i2, r2]) => (0, t.jsxs)(c.f, { children: [(0, t.jsx)(z.f, { fontSize: "xs", color: "gray.500", children: r2 }), (0, t.jsxs)(z.f, { fontWeight: "semibold", children: [e2.originalResult?.deck[i2], "/", L2] })] }, i2)) }), (0, t.jsx)(z.f, { fontSize: "sm", children: e2.originalResult.deck.summary })] }) : e2.status === eg ? (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", children: (0, t.jsx)(H.O, { id: "OJx3wK" }) }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "_R4k3A" }) })] }) : (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", children: (0, t.jsx)(H.O, { id: "k3C8x8" }) }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "gTAsRG" }) })] })] }) }), (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "lg", p: 4, bg: "white", children: (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", colorScheme: "blue", children: (0, t.jsx)(H.O, { id: "oEE_om" }) }), (0, t.jsx)(_.f, { columns: { base: 1, md: 3 }, spacing: 3, children: [["contentScore", V.X._({ id: "4b3oEV" })], ["designScore", V.X._({ id: "f8fH8W" })], ["instructionFollowingScore", V.X._({ id: "3zhx4c" })]].map(([e3, i2]) => (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(z.f, { fontSize: "sm", children: i2 }), (0, t.jsxs)(I.f, { "aria-label": V.X._({ id: "bejWW2", values: { label: i2 } }), size: "sm", value: v2.deckScores?.[e3] ?? "", onChange: (t2) => {
      var i3;
      return i3 = "" === t2.target.value ? null : Number(t2.target.value), void (T2.current = true, y2((t3) => ({ ...t3, deckScores: { ...t3.deckScores ?? ej(), [e3]: i3 } })));
    }, children: [(0, t.jsx)("option", { value: "", children: V.X._({ id: "7uaLK1" }) }), M2.map(({ value: e4, label: i3 }) => (0, t.jsx)("option", { value: e4, children: i3 }, e4))] })] }, e3)) }), (0, t.jsx)(N.f, { "aria-label": V.X._({ id: "7OLcoh" }), placeholder: V.X._({ id: "IyMf5F" }), value: v2.deckRationale ?? "", onChange: (e3) => {
      T2.current = true, y2((t2) => ({ ...t2, deckRationale: e3.target.value }));
    } })] }) })] })] }), (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "nboODd" }) }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "pQclpf" }) })] }), (0, t.jsxs)(_.f, { columns: { base: 1, lg: 2 }, spacing: 4, children: [(0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "lg", p: 4, children: (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", colorScheme: "purple", children: (0, t.jsx)(H.O, { id: "YdjQXj" }) }), e2.originalResult ? (0, t.jsx)(R.f, { spacing: 3, children: e2.originalResult.hardFailures.map((e3) => (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsxs)(g.f, { children: [(0, t.jsx)(d.f, { colorScheme: e3.failed ? "red" : "green", children: e3.failed ? (0, t.jsx)(H.O, { id: "7Bj3x9" }) : (0, t.jsx)(H.O, { id: "nqMwPi" }) }), (0, t.jsx)(z.f, { fontSize: "sm", fontWeight: "semibold", children: eb(e3.type) })] }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.600", children: e3.evidence })] }, `${e3.type}-${e3.cardIndex}`)) }) : e2.status === eg ? (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", children: (0, t.jsx)(H.O, { id: "OJx3wK" }) }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "6tN4jo" }) })] }) : (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", children: (0, t.jsx)(H.O, { id: "k3C8x8" }) }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "TvuIpn" }) })] })] }) }), (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "lg", p: 4, children: (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", colorScheme: "blue", children: (0, t.jsx)(H.O, { id: "BewHxw" }) }), e2.canCurate && (v2.hardFailures?.length ?? 0) > 0 ? (0, t.jsx)(R.f, { spacing: 4, children: (v2.hardFailures ?? []).map((e3, i2) => (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsxs)(f.f, { isChecked: e3.failed, onChange: (e4) => {
      T2.current = true, y2((t2) => ({ ...t2, hardFailures: (t2.hardFailures ?? []).map((t3, r2) => r2 === i2 ? { ...t3, failed: e4.target.checked } : t3) }));
    }, children: [eb(e3.type), " failed"] }), (0, t.jsx)(N.f, { size: "sm", placeholder: V.X._({ id: "i8n-Pz" }), value: e3.evidence ?? "", onChange: (e4) => {
      T2.current = true, y2((t2) => ({ ...t2, hardFailures: (t2.hardFailures ?? []).map((t3, r2) => r2 === i2 ? { ...t3, evidence: e4.target.value } : t3) }));
    } })] }, `${e3.type}-${i2}`)) }) : (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: e2.canCurate ? (0, t.jsx)(H.O, { id: "Ycs_UX" }) : (0, t.jsx)(H.O, { id: "7Cj5wR" }) })] }) })] })] }), e2.originalResult && (0, t.jsx)(i.f, { allowToggle: true, children: (0, t.jsxs)(s.f, { children: [(0, t.jsxs)(r.f, { children: [(0, t.jsxs)(c.f, { as: "span", flex: "1", textAlign: "start", children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "deD0Xw" }) }), (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "G3ePxz" }) })] }), (0, t.jsx)(n.f, {})] }), (0, t.jsx)(o.f, { children: (0, t.jsx)(R.f, { divider: (0, t.jsx)(h.f, {}), spacing: 5, children: e2.originalResult.instructionLedger.map((i2, r2) => {
      let n2 = v2.instructionLedger?.[r2];
      return (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(z.f, { fontSize: "sm", fontWeight: "semibold", children: i2.instruction }), (0, t.jsxs)(_.f, { columns: { base: 1, lg: 2 }, spacing: 4, children: [(0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "md", p: 3, children: (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", colorScheme: "purple", children: (0, t.jsx)(H.O, { id: "YdjQXj" }) }), (0, t.jsxs)(g.f, { spacing: 2, flexWrap: "wrap", children: [(0, t.jsx)(d.f, { children: i2.source }), (0, t.jsx)(d.f, { children: i2.inferredHardness }), (0, t.jsx)(d.f, { children: ev(i2.dimension) }), (0, t.jsx)(d.f, { colorScheme: "pass" === i2.compliance ? "green" : "red", children: i2.compliance })] }), i2.conflicts.length > 0 && (0, t.jsxs)(z.f, { fontSize: "xs", color: "gray.500", children: [(0, t.jsx)(H.O, { id: "Nl_Okc" }), " ", i2.conflicts.join("; ")] }), i2.winningInstruction && (0, t.jsxs)(z.f, { fontSize: "xs", color: "gray.500", children: [(0, t.jsx)(H.O, { id: "i_fLsE" }), " ", i2.winningInstruction] }), (0, t.jsx)(z.f, { fontSize: "sm", children: i2.rationale })] }) }), (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "md", p: 3, children: (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", colorScheme: "blue", children: (0, t.jsx)(H.O, { id: "BewHxw" }) }), e2.canCurate && n2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(g.f, { spacing: 2, children: [(0, t.jsxs)(I.f, { "aria-label": V.X._({ id: "jk8VjG" }), size: "sm", value: n2.inferredHardness, onChange: (e3) => {
        T2.current = true, y2((t2) => ({ ...t2, instructionLedger: (t2.instructionLedger ?? []).map((t3, i3) => i3 === r2 ? { ...t3, inferredHardness: e3.target.value } : t3) }));
      }, children: [(0, t.jsx)("option", { value: "hard", children: V.X._({ id: "g5Fk5U" }) }), (0, t.jsx)("option", { value: "soft", children: V.X._({ id: "bgjaGb" }) }), (0, t.jsx)("option", { value: "flexible", children: V.X._({ id: "6815iA" }) })] }), (0, t.jsxs)(I.f, { "aria-label": V.X._({ id: "mZZe1M" }), size: "sm", value: n2.compliance, onChange: (e3) => {
        T2.current = true, y2((t2) => ({ ...t2, instructionLedger: (t2.instructionLedger ?? []).map((t3, i3) => i3 === r2 ? { ...t3, compliance: e3.target.value } : t3) }));
      }, children: [(0, t.jsx)("option", { value: "pass", children: V.X._({ id: "wFwgKk" }) }), (0, t.jsx)("option", { value: "fail", children: V.X._({ id: "qcloGZ" }) }), (0, t.jsx)("option", { value: "unclear", children: V.X._({ id: "c3gwMb" }) })] })] }), (0, t.jsxs)(I.f, { size: "sm", "aria-label": V.X._({ id: "A2NmM1" }), value: n2.dimension ?? "", onChange: (e3) => {
        T2.current = true, y2((t2) => ({ ...t2, instructionLedger: (t2.instructionLedger ?? []).map((t3, i3) => i3 === r2 ? { ...t3, dimension: e3.target.value || void 0 } : t3) }));
      }, children: [(0, t.jsx)("option", { value: "", children: V.X._({ id: "lg5ARc" }) }), ef.map((e3) => (0, t.jsx)("option", { value: e3, children: ev(e3) }, e3))] }), (0, t.jsx)(N.f, { size: "sm", placeholder: V.X._({ id: "fvWlgb" }), value: (n2.conflicts ?? []).join("\n"), onChange: (e3) => {
        T2.current = true, y2((t2) => ({ ...t2, instructionLedger: (t2.instructionLedger ?? []).map((t3, i3) => i3 === r2 ? { ...t3, conflicts: e3.target.value.split("\n").map((e4) => e4.trim()).filter(Boolean) } : t3) }));
      } }), (0, t.jsx)(N.f, { size: "sm", placeholder: V.X._({ id: "nf_MK9" }), value: n2.winningInstruction ?? "", onChange: (e3) => {
        T2.current = true, y2((t2) => ({ ...t2, instructionLedger: (t2.instructionLedger ?? []).map((t3, i3) => i3 === r2 ? { ...t3, winningInstruction: e3.target.value || null } : t3) }));
      } }), (0, t.jsx)(N.f, { size: "sm", placeholder: V.X._({ id: "wkama9" }), value: n2.rationale, onChange: (e3) => {
        T2.current = true, y2((t2) => ({ ...t2, instructionLedger: (t2.instructionLedger ?? []).map((t3, i3) => i3 === r2 ? { ...t3, rationale: e3.target.value } : t3) }));
      } })] }) : (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "AGmfJm" }) })] }) })] })] }, `${i2.source}-${r2}`);
    }) }) })] }) }), (0, t.jsx)(c.f, { children: (0, t.jsx)(i.f, { allowToggle: true, children: (0, t.jsxs)(s.f, { children: [(0, t.jsxs)(r.f, { children: [(0, t.jsx)(c.f, { as: "span", flex: "1", textAlign: "start", fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "90qyWv" }) }), (0, t.jsx)(n.f, {})] }), (0, t.jsx)(o.f, { children: (0, t.jsxs)(R.f, { spacing: 5, children: [e2.inputBundle.plan && (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "WZbmoR" }) }), (0, t.jsx)(z.f, { children: e2.inputBundle.plan.title }), (e2.inputBundle.plan.slides ?? []).map((e3, i2) => (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "md", p: 3, children: (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(z.f, { fontSize: "sm", fontWeight: "semibold", children: e3.title }), (0, t.jsx)(z.f, { fontSize: "sm", whiteSpace: "pre-wrap", children: e3.brief })] }) }, e3.index ?? i2))] }), e2.inputBundle.instructions && (0, t.jsxs)(R.f, { spacing: 3, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "yzrzEH" }) }), Object.entries(e2.inputBundle.instructions).map(([e3, i2]) => (0, t.jsx)(c.f, { children: (0, t.jsxs)(R.f, { spacing: 1, children: [(0, t.jsx)(d.f, { alignSelf: "flex-start", children: e3 }), (0, t.jsx)(z.f, { fontSize: "sm", whiteSpace: "pre-wrap", children: ey(i2) })] }) }, e3))] }), e2.inputBundle.template && (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "3nQtst" }) }), (0, t.jsx)(z.f, { as: "pre", fontFamily: "body", fontSize: "sm", whiteSpace: "pre-wrap", children: ey(e2.inputBundle.template) })] }), (e2.inputBundle.templateReferences?.length ?? 0) > 0 && (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "eMWPDo" }) }), (0, t.jsx)(_.f, { columns: { base: 1, md: 2 }, spacing: 3, children: e2.inputBundle.templateReferences?.map((e3, i2) => {
      let r2 = ex(e3);
      return r2 ? (0, t.jsx)(x.f, { src: r2, alt: V.X._({ id: "HvIjOF", values: { referenceNumber: i2 + 1 } }), borderRadius: "md" }, `${e3.filename}-${i2}`) : (0, t.jsx)(d.f, { alignSelf: "flex-start", children: e3.filename }, `${e3.filename}-${i2}`);
    }) })] })] }) })] }) }) }), (0, t.jsx)(c.f, { children: (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsxs)(g.f, { justify: "space-between", children: [(0, t.jsx)(z.f, { fontSize: "sm", fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "VUN2-z", values: { completedRatings: B2, totalRatings: K2 } }) }), (0, t.jsxs)(z.f, { fontSize: "sm", color: "gray.500", children: [U2.percent, "%"] })] }), (0, t.jsx)(E.f, { value: U2.percent, size: "sm", colorScheme: "purple" })] }) }), v2.cards.map((i2) => {
      let r2 = i2.cardIndex + 1, n2 = P2.find((e3) => e3.cardIndex === i2.cardIndex), s2 = e2.originalResult?.cards.find((e3) => e3.cardIndex === i2.cardIndex);
      return (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "lg", children: (0, t.jsxs)(_.f, { columns: { base: 1, xl: 2 }, spacing: 0, children: [(0, t.jsx)(p.f, { bg: "gray.50", align: "flex-start", justify: "center", p: 4, children: n2 && ex(n2) ? (0, t.jsx)(x.f, { src: ex(n2), alt: V.X._({ id: "ZNkvj1", values: { cardNumber: r2 } }), maxH: "520px", objectFit: "contain", position: "sticky", top: 4, cursor: "zoom-in", onClick: () => A2(D2.findIndex((e3) => e3.cardIndex === i2.cardIndex)) }) : (0, t.jsx)(z.f, { color: "gray.500", children: (0, t.jsx)(H.O, { id: "yren6I" }) }) }), (0, t.jsxs)(X.f, { align: "stretch", spacing: 4, p: 5, children: [(0, t.jsx)(z.f, { fontWeight: "semibold", children: (0, t.jsx)(H.O, { id: "HdxV7B", values: { cardNumber: r2 } }) }), ef.map((r3, n3) => {
        let o2 = ev(r3), l3 = s2?.scores[r3], a3 = s2 ? ((e3, t2, i3) => {
          let r4 = e3.rationales?.[t2];
          if (r4) return r4;
          let n4 = e3.evidence?.[i3];
          return n4 || (e3.rationale ?? "");
        })(s2, r3, n3) : "", u2 = i2.rationales?.[r3] ?? "";
        return (0, t.jsxs)(R.f, { spacing: 2, borderTopWidth: "1px", pt: 3, children: [(0, t.jsx)(z.f, { fontSize: "sm", fontWeight: "semibold", children: o2 }), (0, t.jsxs)(_.f, { columns: { base: 1, md: 2 }, spacing: 3, children: [(0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "md", p: 3, children: (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsxs)(g.f, { justify: "space-between", align: "start", children: [(0, t.jsx)(d.f, { colorScheme: "purple", children: (0, t.jsx)(H.O, { id: "3783y1" }) }), s2 && (0, t.jsx)(d.f, { variant: "subtle", colorScheme: "purple", children: null == l3 ? (0, t.jsx)(H.O, { id: "lgL_ne" }) : (0, t.jsx)(H.O, { id: "FI_x3-", values: { aidenScore: l3, maxScore: L2 } }) })] }), s2 ? (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.600", children: a3 }) : e2.status === eg ? (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "OJx3wK" }) }) : (0, t.jsx)(z.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(H.O, { id: "k3C8x8" }) })] }) }), (0, t.jsx)(c.f, { borderWidth: "1px", borderRadius: "md", p: 3, children: (0, t.jsxs)(R.f, { spacing: 2, children: [(0, t.jsxs)(g.f, { justify: "space-between", align: "center", children: [(0, t.jsx)(d.f, { colorScheme: "blue", children: (0, t.jsx)(H.O, { id: "oEE_om" }) }), (0, t.jsxs)(I.f, { "aria-label": V.X._({ id: "q5s1Ue", values: { label: o2 } }), size: "sm", w: "150px", value: i2.scores[r3] ?? "", onChange: (e3) => Z2(i2.cardIndex, (t2) => ({ ...t2, scores: { ...t2.scores, [r3]: "" === e3.target.value ? null : Number(e3.target.value) } })), children: [(0, t.jsx)("option", { value: "", children: V.X._({ id: "7uaLK1" }) }), M2.map(({ value: e3, label: i3 }) => (0, t.jsx)("option", { value: e3, children: i3 }, e3))] })] }), (0, t.jsx)(j.f, { "aria-label": V.X._({ id: "ZhUbSS", values: { label: o2 } }), size: "sm", placeholder: V.X._({ id: "RS4aXd" }), value: u2, onChange: (e3) => Z2(i2.cardIndex, (t2) => ({ ...t2, rationales: { ...t2.rationales, [r3]: e3.target.value } })) })] }) })] })] }, r3);
      })] })] }) }, i2.cardIndex);
    }), (0, t.jsxs)(g.f, { justify: "flex-end", children: [(0, t.jsx)(u.f, { size: "sm", colorScheme: "purple", isLoading: w2, onClick: () => void Q2(eh), isDisabled: 0 === v2.cards.length, children: e2.latestReview?.state === eh ? V.X._({ id: "RsPfFi" }) : V.X._({ id: "BDpwvS" }) }), e2.canCurate && m2 && (0, t.jsx)(G.f, { label: e2.calibration ? V.X._({ id: "27gI9A" }) : e2.latestReview?.state !== eh ? V.X._({ id: "7rxlaf" }) : void 0, isDisabled: e2.latestReview?.state === eh && !e2.calibration, children: (0, t.jsx)(u.f, { size: "sm", variant: "outline", isLoading: S2, isDisabled: e2.latestReview?.state !== eh || !!e2.calibration, onClick: () => void ee2(), children: e2.calibration ? V.X._({ id: "rZurQn" }) : V.X._({ id: "0ZvyUg" }) }) })] }), null !== O2 && O2 >= 0 && (0, t.jsx)(Y.f, { slides: D2, initialIndex: O2, onClose: () => A2(null) })] });
  };
  e.s(["f", 0, ({ docId: e2 }) => {
    let { isOpen: i2, onOpen: r2, onClose: n2 } = (0, L.f)(), { user: s2 } = (0, Q.G)(), [o2, d2] = (0, $.useState)(null), [c2, f2] = (0, $.useState)(false), [h2, g2] = (0, $.useState)(null), x2 = (0, $.useCallback)(async () => {
      if (s2?.id) {
        f2(true);
        try {
          let t2 = new URLSearchParams({ docId: e2 }), i3 = await fetch(`${eu}?${t2}`, { credentials: "include" });
          if (!i3.ok) throw Error(await i3.text());
          let r3 = await i3.text();
          d2(r3 ? JSON.parse(r3) : null), g2(null);
        } catch (e3) {
          g2(e3 instanceof Error ? e3.message : V.X._({ id: "29VNqC" }));
        } finally {
          f2(false);
        }
      }
    }, [e2, s2?.id]);
    (0, $.useEffect)(() => {
      if (!i2 || o2?.status !== "pending" && o2?.status !== "running") return;
      let e3 = window.setInterval(() => void x2(), 3e3);
      return () => window.clearInterval(e3);
    }, [i2, x2, o2?.status]);
    let j2 = (o2?.inputBundle.renderedCards ?? []).map((e3) => ({ cardIndex: e3.cardIndex, src: ex(e3) }));
    return "production" !== K.S.APPLICATION_ENVIRONMENT && s2?.id ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(G.f, { label: "[EMPLOYEE ONLY] Judge deck quality", placement: "left", children: (0, t.jsx)(m.f, { isRound: true, "aria-label": V.X._({ id: "GD4omo" }), icon: (0, t.jsx)(B.f, { icon: U.P1 }), size: "md", color: "orange.600", onClick: () => {
      r2(), x2();
    } }) }), (0, t.jsxs)(v.n, { isOpen: i2, onClose: n2, size: "full", scrollBehavior: "inside", returnFocusOnClose: false, children: [(0, t.jsx)(O.f, {}), (0, t.jsxs)(C.f, { children: [(0, t.jsx)(k.f, { children: (0, t.jsx)(H.O, { id: "lZq54P" }) }), (0, t.jsx)(w.f, {}), (0, t.jsx)(y.f, { children: (0, t.jsxs)(W.i, { colorScheme: "purple", isLazy: true, children: [(0, t.jsxs)(P.f, { children: [(0, t.jsx)(T.f, { children: (0, t.jsx)(H.O, { id: "rj377N" }) }), (0, t.jsx)(T.f, { children: (0, t.jsx)(H.O, { id: "6G0Pzj" }) })] }), (0, t.jsxs)(M.f, { children: [(0, t.jsx)(D.f, { px: 0, children: c2 && !o2 ? (0, t.jsx)(p.f, { align: "center", justify: "center", minH: "300px", children: (0, t.jsx)(A.f, { color: "purple.500" }) }) : h2 ? (0, t.jsxs)(l.f, { status: "error", children: [(0, t.jsx)(a.f, {}), h2] }) : o2 ? o2.status === eg ? (0, t.jsxs)(R.f, { spacing: 4, children: [(0, t.jsxs)(l.f, { status: "error", children: [(0, t.jsx)(a.f, {}), (0, t.jsx)(H.O, { id: "svEY4L", values: { GAMMA_ARTIFACT_PROPER_NOUN: J.rS } }), o2.failureMessage ? ` ${o2.failureMessage}` : ""] }), (0, t.jsx)(ew, { run: o2, onRefresh: x2 })] }) : o2.status !== ep ? (0, t.jsxs)(X.f, { spacing: 3, py: 20, children: [(0, t.jsx)(A.f, { color: "purple.500" }), (0, t.jsx)(z.f, { children: (0, t.jsx)(H.O, { id: "RmFv0K" }) })] }) : (0, t.jsx)(ew, { run: o2, onRefresh: x2 }) : (0, t.jsxs)(l.f, { status: "info", children: [(0, t.jsx)(a.f, {}), (0, t.jsx)(H.O, { id: "fxah3u" })] }) }), (0, t.jsx)(D.f, { px: 0, children: o2 && (o2.status === ep || o2.status === eg) ? (0, t.jsx)(ec, { docId: o2.docId, docTitle: "", slides: j2 }) : (0, t.jsxs)(l.f, { status: "info", children: [(0, t.jsx)(a.f, {}), (0, t.jsx)(H.O, { id: "PbMkYK" })] }) })] })] }) }), (0, t.jsx)(S.f, { children: (0, t.jsx)(u.f, { size: "sm", variant: "ghost", onClick: n2, children: (0, t.jsx)(H.O, { id: "yz7wBu" }) }) })] })] })] }) : null;
  }], 682833);
}, 944616, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), r = e.i(555145), n = e.i(344233), s = e.i(818315), o = e.i(775493), l = e.i(704077), a = e.i(112010), d = e.i(588183), c = e.i(751827), u = e.i(887527), f = e.i(575084), h = e.i(541075), p = e.i(408122), g = e.i(191788);
  let m = (e2) => Math.min(5, Math.max(1, e2));
  e.s(["f", 0, ({ slides: e2, initialIndex: x, onClose: j }) => {
    let [b, v] = (0, g.useState)(x), [y, w] = (0, g.useState)(1), [C, S] = (0, g.useState)({ x: 0, y: 0 }), k = (0, g.useRef)(null), O = (0, g.useRef)(null), E = e2[b], I = (0, g.useCallback)(() => {
      w(1), S({ x: 0, y: 0 });
    }, []), _ = (0, g.useCallback)((t2) => {
      t2 < 0 || t2 >= e2.length || (v(t2), I());
    }, [I, e2.length]);
    (0, g.useEffect)(() => {
      let e3 = (e4) => {
        "ArrowRight" === e4.key ? _(b + 1) : "ArrowLeft" === e4.key && _(b - 1);
      };
      return window.addEventListener("keydown", e3), () => window.removeEventListener("keydown", e3);
    }, [_, b]);
    let A = (0, g.useCallback)((e3) => {
      if (k.current && (k.current(), k.current = null), !e3) return;
      let t2 = (e4) => {
        e4.ctrlKey && (e4.preventDefault(), w((t3) => m(t3 - 0.01 * e4.deltaY)));
      };
      e3.addEventListener("wheel", t2, { passive: false }), k.current = () => e3.removeEventListener("wheel", t2);
    }, []);
    (0, g.useEffect)(() => {
      1 === y && S({ x: 0, y: 0 });
    }, [y]);
    let R = (e3) => {
      O.current?.pointerId === e3.pointerId && (O.current = null);
    };
    return (0, t.jsxs)(o.n, { isOpen: true, onClose: j, size: "full", isCentered: true, blockScrollOnMount: false, children: [(0, t.jsx)(c.f, { bg: "blackAlpha.800" }), (0, t.jsxs)(d.f, { bg: "transparent", boxShadow: "none", m: 0, children: [(0, t.jsx)(a.f, { color: "white", zIndex: 2 }), (0, t.jsx)(l.f, { p: 0, children: (0, t.jsxs)(i.f, { direction: "column", h: "100vh", children: [(0, t.jsxs)(i.f, { ref: A, flex: "1", align: "center", justify: "center", overflow: "hidden", position: "relative", onPointerDown: (e3) => {
      1 !== y && (O.current = { pointerId: e3.pointerId, startX: e3.clientX, startY: e3.clientY, originX: C.x, originY: C.y }, e3.currentTarget.setPointerCapture(e3.pointerId));
    }, onPointerMove: (e3) => {
      let t2 = O.current;
      t2 && t2.pointerId === e3.pointerId && S({ x: t2.originX + (e3.clientX - t2.startX), y: t2.originY + (e3.clientY - t2.startY) });
    }, onPointerUp: R, onPointerCancel: R, cursor: y > 1 ? "grab" : "default", sx: { touchAction: "none" }, children: [b > 0 && (0, t.jsx)(n.f, { "aria-label": p.X._({ id: "Bi9a68" }), icon: (0, t.jsx)(h.f, { icon: f.GZ }), onClick: () => _(b - 1), position: "absolute", insetStart: 4, top: "50%", transform: "translateY(-50%)", isRound: true, zIndex: 2 }), E && (0, t.jsx)(s.f, { src: E.src, alt: E.label, maxH: "90vh", maxW: "90vw", objectFit: "contain", draggable: false, transform: `translate(${C.x}px, ${C.y}px) scale(${y})`, transformOrigin: "center center", transition: O.current ? "none" : "transform 0.1s ease-out" }), b < e2.length - 1 && (0, t.jsx)(n.f, { "aria-label": p.X._({ id: "78JEJ2" }), icon: (0, t.jsx)(h.f, { icon: f.z1 }), onClick: () => _(b + 1), position: "absolute", insetEnd: 4, top: "50%", transform: "translateY(-50%)", isRound: true, zIndex: 2 })] }), (0, t.jsxs)(r.f, { justify: "center", spacing: 4, py: 4, bg: "blackAlpha.600", color: "white", children: [(0, t.jsx)(n.f, { "aria-label": p.X._({ id: "FjkaiT" }), icon: (0, t.jsx)(h.f, { icon: f.G1 }), size: "sm", variant: "ghost", color: "white", isDisabled: y <= 1, onClick: () => w((e3) => m(e3 - 0.25)) }), (0, t.jsxs)(u.f, { fontSize: "sm", minW: "120px", textAlign: "center", children: [E?.label, " \xB7 ", Math.round(100 * y), "%"] }), (0, t.jsx)(n.f, { "aria-label": p.X._({ id: "AWOSPo" }), icon: (0, t.jsx)(h.f, { icon: f.Wh }), size: "sm", variant: "ghost", color: "white", isDisabled: y >= 5, onClick: () => w((e3) => m(e3 + 0.25)) })] })] }) })] })] });
  }]);
}, 91729, (e) => {
  "use strict";
  e.s(["c", 0, "JEB: Brand Judge", "k", 0, [{ score: 0, label: "Sucks!", description: "Ignored the template, fabricated content, or broke the file." }, { score: 1, label: "Barely usable", description: "Wrong layout/meaning/format in ways requiring redesign." }, { score: 2, label: "Somewhat usable", description: "After rework; right instincts, sloppy execution." }, { score: 3, label: "Correct", description: "With minor polish notes; no rule violations." }, { score: 4, label: "Amazing", description: "Expert-indistinguishable; a brand reviewer signs off unchanged." }], "O", 0, "Would an expert have picked this layout to communicate the content?", "H", 0, { 0: "Ignored the template inventory", 1: "Wrong recipe for the content", 2: "Right instinct, sloppy fit", 3: "Correct, minor polish notes", 4: "Expert-indistinguishable choice" }, "K", 0, "Does the card synthesize the source into the right insights, takeaways, and narrative for the intended audience?", "J", 0, "Does this card align with the brand's tone of voice and visual aesthetics?"]);
}, 353740, 470228, 733468, 92107, 898142, 42292, 674964, 36252, 876415, 953426, 70588, 528193, 807948, 707135, 81845, 779648, (e) => {
  "use strict";
  var t = e.i(620020), i = e.i(191788), r = e.i(82050), n = e.i(418755), s = e.i(275885), o = e.i(385528), l = e.i(195305), a = e.i(904671), d = e.i(224060), c = e.i(104056), u = e.i(377485), f = e.i(765018), h = e.i(308240), p = e.i(389462), g = e.i(602299), m = e.i(13556), x = e.i(417416), j = e.i(235899), b = e.i(46453);
  class v {
    input;
    type;
    messageId;
    previewType;
    firstPos;
    firstRemovedCardId;
    cardBeforeFirstRemovedCard;
    constructor(e10) {
      var t10, i2;
      let r2;
      this.input = e10, this.type = "removeCards", this.previewType = b.f.Doc, this.firstPos = 1, this.messageId = e10.messageId, this.firstRemovedCardId = (t10 = e10.cardIds, r2 = (i2 = e10.originalAllCardIds).findIndex((e11) => t10.includes(e11)), i2[r2]);
      let n2 = this.input.originalAllCardIds, s2 = n2.findIndex((e11) => e11 === this.firstRemovedCardId);
      this.cardBeforeFirstRemovedCard = n2[s2 - 1] ?? null;
    }
    preview(e10, t10) {
      return { previewType: b.f.Doc, originalPreviewCardIds: this.getOriginalPreviewCardIds(e10), modifiedPreviewCardIds: this.getModifiedPreviewCardIds(t10), appliedFirstPos: this.getAppliedFirstPos(t10), originalScrollToCardId: this.originalCardToSelect(), modifiedScrollToCardId: this.modifiedCardToSelect(t10) };
    }
    apply(e10) {
      let { editor: t10 } = e10, { cardIds: i2 } = this.input;
      t10.chain().command(({ tr: e11 }) => (i2.forEach((i3) => {
        let r2 = m.f.checkCardById(t10, i3);
        if (!r2) return;
        let { pos: n2 } = r2, s2 = t10.state.doc.nodeAt(n2), o2 = n2 + s2.nodeSize;
        e11.deleteRange(e11.mapping.map(n2), e11.mapping.map(o2));
      }), true)).run();
    }
    async focus(e10) {
      let t10 = this.cardBeforeFirstRemovedCard ?? (0, j.f)(e10.editor).current();
      t10 && await m.f.ensureCardInView(e10, t10);
    }
    applyOriginal(e10) {
    }
    async focusOriginal(e10) {
      await m.f.ensureCardInView(e10, this.firstRemovedCardId);
    }
    getAppliedFirstPos(e10) {
      if (!this.cardBeforeFirstRemovedCard) return this.firstPos;
      let t10 = m.f.checkCardById(e10.editor, this.cardBeforeFirstRemovedCard);
      return t10 ? t10.pos + t10.node.nodeSize : this.firstPos;
    }
    getOriginalPreviewCardIds(e10) {
      return (0, j.f)(e10.editor).goto(this.firstRemovedCardId, -1).take(3);
    }
    getModifiedPreviewCardIds(e10) {
      let t10 = (0, j.f)(e10.editor);
      return this.cardBeforeFirstRemovedCard && t10.goto(this.cardBeforeFirstRemovedCard), t10.take(3);
    }
    originalCardToSelect() {
      return this.firstRemovedCardId;
    }
    modifiedCardToSelect(e10) {
      return this.cardBeforeFirstRemovedCard ? this.cardBeforeFirstRemovedCard : (0, j.f)(e10.editor).current();
    }
    get id() {
      return this.input.toolCallId;
    }
    mergeInto(e10) {
      return (0, x.o)(e10, { otherSuggestions: [...e10.otherSuggestions, this] });
    }
    serialize() {
      return { type: "removeCards", input: this.input };
    }
  }
  let y = { createCard: (e10) => new u.f(e10), duplicateCard: (e10) => new f.f(e10), editCardById: (e10) => new h.f(e10), removeCards: (e10) => new v(e10), removeCard: (e10) => new g.f(e10), editAllCards: (e10) => {
    let { editedCardJsons: t10, originalCardJsons: i2, messageId: r2, toolCallId: n2 } = e10;
    return t10.map((e11) => {
      let t11 = e11.attrs?.id, s2 = i2.find((e12) => e12.attrs?.id === t11);
      return new h.f({ messageId: r2, toolCallId: `${n2}-${t11}`, cardId: t11, originalCardJson: s2, editedCardJson: e11 });
    });
  }, moveCard: (e10) => new a.f(e10), insertImage: (e10) => new p.a(e10), imageEditContent: (e10) => new d.f(e10), convertCardToImageCard: (e10) => new h.f(e10), suggestThemes: (e10) => new c.f(e10) };
  var w = e.i(745725);
  let C = (0, w.O)("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 8), S = (e10) => `buddy-${e10}-${C()}`;
  var k = e.i(450329), O = e.i(412809), E = e.i(683989), I = e.i(727961), _ = e.i(87959);
  async function A(e10, t10) {
    try {
      let i2 = await (0, E.n)().query({ query: I.Tn, variables: { docId: t10 }, fetchPolicy: "network-only", returnPartialData: false }), r2 = i2.data?.doc?.docGenerateInput?.brief;
      r2 && e10.setBrief(r2);
    } catch {
    }
  }
  e.i(144786);
  var R = e.i(849187);
  e.i(734710);
  var T = e.i(78387), P = e.i(468738), D = e.i(605233), M = e.i(98926), W = e.i(408122), z = e.i(203828);
  e.i(185340);
  var N = e.i(584139), L = e.i(268686), F = e.i(802448), X = e.i(594226), U = e.i(891892), B = e.i(559161), G = e.i(75524), H = e.i(625878), V = e.i(469305), $ = e.i(52834);
  let K = (e10) => {
    let t10, { toolCtx: i2, nodeId: r2, originalImageUrl: n2, newImageUrl: s2, newSavedMediaId: o2, newMeta: l2, operationType: a2, row: c2, selectNode: u2 } = e10, { editor: f2 } = i2;
    try {
      t10 = (0, L.k)(f2, r2);
    } catch {
      t10 = void 0;
    }
    if (!t10) return { ok: false, reason: "node-missing", liveSrc: null, liveNodeType: (0, B.h)(f2, r2) };
    let h2 = t10.attrs.src;
    if (h2 !== n2) return { ok: false, reason: "src-mismatch", liveSrc: h2 };
    let p2 = (0, H.H)(f2.state, t10.relativePosition);
    if (null == p2) return { ok: false, reason: "node-missing", liveSrc: h2 };
    let g2 = (0, G.u)(f2, p2)?.node.attrs.id;
    if (!g2) return { ok: false, reason: "card-missing", liveSrc: h2 };
    let m2 = t10.attrs, x2 = ((e11, t11) => {
      var i3, r3;
      let n3, s3;
      if (t11.newImageUrl === e11.src) return { ...e11 };
      let { meta: o3, aiParams: l3 } = t11.row && (i3 = t11.row.attrs) && "object" == typeof i3 ? { meta: i3.meta && "object" == typeof i3.meta ? i3.meta : void 0, aiParams: i3.aiParams && "object" == typeof i3.aiParams ? i3.aiParams : void 0 } : {}, a3 = t11.row ? (r3 = t11.newMeta, n3 = "number" == typeof o3?.width ? o3.width : r3?.width, s3 = "number" == typeof o3?.height ? o3.height : r3?.height, "number" != typeof n3 || "number" != typeof s3 ? null : { width: n3, height: s3, has_transparency: "boolean" == typeof o3?.has_transparency ? o3.has_transparency : r3?.has_transparency ?? false }) : t11.newMeta, d2 = { ...e11, src: t11.newImageUrl, savedMediaId: t11.newSavedMediaId ?? void 0, attributionUrl: null, ...a3 ? { meta: a3 } : {} };
      if (e11.source === V.s || e11.source === $.x) return d2;
      if (t11.row) {
        if (t11.row.source === V.p || t11.row.source === $.x) {
          let e12 = "string" == typeof l3?.prompt ? l3.prompt : void 0, i4 = "string" == typeof l3?.model ? l3.model : void 0, r4 = "string" == typeof l3?.aspectRatio ? l3.aspectRatio : void 0, n4 = "string" == typeof l3?.interactionId ? l3.interactionId : void 0;
          return { ...d2, source: t11.row.source, query: e12 ?? null, aiParams: { ...e12 ? { prompt: e12 } : {}, ...i4 ? { model: i4 } : {}, ...r4 ? { aspectRatio: r4 } : {}, ...n4 ? { interactionId: n4 } : {} } };
        }
        return { ...d2, source: V.i, aiParams: null, query: null };
      }
      return { ...d2, source: ((e12) => {
        switch (e12) {
          case "web-image-search":
            return "image.web";
          case "upload":
          case "duplicate":
            return "image.custom";
          default:
            return V.i;
        }
      })(t11.operationType), aiParams: null, query: null };
    })(m2, { newImageUrl: s2, newSavedMediaId: o2, newMeta: l2, operationType: a2, row: c2 }), j2 = new d.f({ messageId: (0, w.t)(), toolCallId: (0, w.t)(), cardId: g2, imageId: r2, position: t10.relativePosition, oldAttrs: m2, newAttrs: x2 });
    try {
      j2.apply(i2);
    } catch {
      return { ok: false, reason: "apply-failed", liveSrc: h2 };
    }
    if (u2) try {
      f2.commands.setNodeSelection(p2);
    } catch {
    }
    return { ok: true, data: { suggestion: j2, newAttrs: x2 } };
  }, q = "imagineReturnSession", J = "imagineReturnVersion", Q = (e10) => {
    let t10;
    try {
      t10 = new URL(e10);
    } catch {
      return false;
    }
    return "https:" === t10.protocol;
  }, Y = (e10) => "string" == typeof e10 ? e10 : Array.isArray(e10) && "string" == typeof e10[0] ? e10[0] : null;
  var Z = e.i(882726), ee = e.i(786928);
  e.i(615835);
  var et = e.i(492174), ei = e.i(551880), er = e.i(703136), en = e.i(979021);
  e.i(795399);
  var es = e.i(176149), eo = e.i(657114), el = e.i(492558), ea = e.i(844290), ed = e.i(974994), ec = e.i(702230), eu = e.i(576826), ef = e.i(161385), eh = e.i(275316), ep = e.i(297391), eg = e.i(429693), em = e.i(75572);
  e.i(989619);
  var ex = e.i(180939), ej = e.i(158046), eb = e.i(372764), ev = e.i(838599), ey = e.i(996324), ew = e.i(558084), eC = e.i(31397), eS = e.i(194117), ek = e.i(875748);
  let eO = "current-deck-", eE = "generation-brief-";
  class eI extends ef.f {
    config;
    store;
    _store;
    chat;
    destroyed;
    beforeCheckpoint;
    pendingFirstResultCheckpointId;
    bookmarks;
    _resetChat;
    constructor(e10) {
      var t10;
      super(), this.config = e10, this.destroyed = false, this.beforeCheckpoint = null, this.pendingFirstResultCheckpointId = null, this.bookmarks = (0, es.f)(), this._resetChat = null, this._store = (t10 = { chatId: e10.chatId, ...e10.initialState }, (0, ek.f)()(() => ({ chatId: t10?.chatId ?? "", messages: t10?.messages ?? [], suggestions: t10?.suggestions ?? {}, results: t10?.results ?? {}, chosenResultVariations: t10?.chosenResultVariations ?? {}, selectiveAccept: t10?.selectiveAccept ?? {}, totalTokensUsed: t10?.totalTokensUsed ?? 0, lastMessageTs: t10?.lastMessageTs, checkpoints: t10?.checkpoints ?? {}, status: "ready", error: void 0, editor: null, rollingBack: null, isLoading: false, queuedMessage: null, editorSelection: null, cardsInView: [], selectiveAcceptExpandedId: null, generationProgress: null, brief: null }))), this.store = this._store, this._store.setState({ editor: e10.editor });
      let i2 = (0, eo.f)(this._store), r2 = new Proxy(ev.f, { get: (e11, t11) => Object.hasOwn(e11, t11) ? e11[t11] : (0, ew.W)(t11) ? { available: () => true, execute: void 0 } : void 0 });
      this.chat = new el.f({ chatId: e10.chatId, state: i2, interactionName: "buddy-chat", agentName: "Buddy", connectorApprovalContext: e10.docId ? { agentName: "Buddy", context: { type: "doc", docId: e10.docId } } : void 0, apiContext: "buddy-chat", getWorkspaceId: () => (0, l.x)(), toolRegistry: r2, buildToolContext: () => this.buildToolContext(), buildRequestBody: () => this.buildRequestBody(), api: `${(0, ed.R)("buddy-chat")}/ai/agent/message/v5?agentName=Buddy`, fetch: ec.D, transport: e10.transport }), this.chat.on("connector:updated", () => this.emit("save", { flush: true })), this.chat.on("tool:start", () => {
        if (!this.beforeCheckpoint) {
          let e11 = this.config.editor, t11 = this.buildToolContext().theme?.id ?? "", i3 = (0, F.f)(e11, t11);
          this.beforeCheckpoint = i3, this.pendingFirstResultCheckpointId = i3.id;
        }
      }), this.chat.on("tool:complete", ({ result: e11 }) => {
        !e11 || "object" != typeof e11 || !this.pendingFirstResultCheckpointId || "beforeCheckpointId" in e11 || Object.assign(e11, { beforeCheckpointId: this.pendingFirstResultCheckpointId }), this.pendingFirstResultCheckpointId = null;
      }), this.chat.on("finish", ({ totalUsage: e11 }) => {
        this._store.setState(void 0 === e11 ? { lastMessageTs: Date.now(), isLoading: false } : { totalTokensUsed: e11.totalTokens, lastMessageTs: Date.now(), isLoading: false }), this.beforeCheckpoint = null, queueMicrotask(() => this.emit("save", { flush: true }));
      }), this.chat.on("error", ({ error: e11 }) => {
        this._store.setState({ isLoading: false }), this.beforeCheckpoint = null, this.pendingFirstResultCheckpointId = null, queueMicrotask(() => {
          s.T("buddy chat error", { level: "warning", extra: { chatId: this.config.chatId, docId: this.config.docId, totalTokensUsed: this._store.getState().totalTokensUsed, error: e11 instanceof Error ? e11.message : String(e11) } });
        }), queueMicrotask(() => this.emit("save", { flush: true }));
      }), this.chat.on("stop", () => {
        this._store.setState({ isLoading: false }), this.beforeCheckpoint = null, this.pendingFirstResultCheckpointId = null, queueMicrotask(() => this.emit("save", { flush: true }));
      });
    }
    get chatId() {
      return this.config.chatId;
    }
    get docId() {
      return this.config.docId;
    }
    get editor() {
      return this.config.editor;
    }
    get messages() {
      return this.store.getState().messages;
    }
    get status() {
      return this.store.getState().status;
    }
    get isLoading() {
      return "submitted" === this.status || "streaming" === this.status || (0, o.n)(this.messages) > 0;
    }
    get currentBeforeCheckpoint() {
      return this.beforeCheckpoint;
    }
    get interactionId() {
      return this.chat.interaction.id;
    }
    sendMessage(e10) {
      let { input: t10, uploadedFiles: i2, keepHistory: r2, context: n2 } = e10;
      if (!this.config.editor) return { attachments: [] };
      this.setGenerationProgress(null);
      let s2 = this.buildToolContext(), o2 = this._store.getState(), l2 = m.f.getDeckInfo(s2, n2), a2 = [];
      i2.forEach((e11) => {
        let t11 = { type: "file", mediaType: e11.mimeType, url: e11.src, filename: e11.name, size: e11.size };
        e11.savedMediaId && (t11.providerMetadata = { [eS.f]: { savedMediaId: e11.savedMediaId, ...e11.savedMediaAttrs } }), a2.push(t11);
      }), l2.selection?.type === "image" && l2.selection.imageSelection.src && a2.push({ type: "file", url: l2.selection.imageSelection.src, mediaType: "image/jpeg", filename: "selected-image" });
      let d2 = { id: (0, w.t)(), role: "user", parts: [{ type: "text", text: t10 }, ...a2] };
      return this.chat.setMessages((e11) => {
        o2.rollingBack && (e11 = e11.slice(0, o2.rollingBack.messageIndex + 1), this._store.setState({ rollingBack: null })), r2 || (e11 = []), null != o2.lastMessageTs && o2.lastMessageTs < Date.now() - 3e5 && (e11 = e11.filter((e12) => !e12.id.startsWith(eO)));
        let t11 = `the current deck is ${JSON.stringify(l2)}`, i3 = { id: `${eO}${(0, w.t)()}`, role: "user", parts: [{ type: "text", text: t11 }] }, n3 = [], s3 = this._store.getState().brief, a3 = e11.some((e12) => e12.id.startsWith(eE));
        return s3 && !a3 && n3.push({ id: `${eE}${(0, w.t)()}`, role: "user", parts: [{ type: "text", text: `# Generation Context Brief
The following is context about how this deck was generated. It describes decisions, assumptions, and constraints from the generation conversation. If the brief and the current slides disagree, the slides are the source of truth.

${s3}` }] }), n3.push(i3), [...e11, ...n3, d2];
      }), this._store.setState({ isLoading: true, queuedMessage: null }), this.chat.submit(), { attachments: a2 };
    }
    async stop() {
      let e10 = false, t10 = this.chat.on("stop", () => {
        e10 = true;
      });
      try {
        await this.chat.stop();
      } finally {
        t10();
      }
      e10 || (this._store.setState({ isLoading: false }), this.beforeCheckpoint = null, this.pendingFirstResultCheckpointId = null, this.emit("save", { flush: true }));
    }
    flushSave() {
      this.emit("save", { flush: true });
    }
    _setResetChat(e10) {
      this._resetChat = e10;
    }
    async resetChat() {
      await this._resetChat?.();
    }
    serialize() {
      return (0, eC.f)(this.store.getState());
    }
    destroy() {
      this.chat.destroy(), this.destroyed = true;
    }
    get isDestroyed() {
      return this.destroyed;
    }
    reportWriteOnDestroyed(e10) {
      this.destroyed && s.T("tool result write on destroyed buddy agent", { level: "warning", extra: { chatId: this.config.chatId, docId: this.config.docId, method: e10 } });
    }
    addSuggestion(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("addSuggestion") : this._store.setState((t10) => ({ suggestions: { ...t10.suggestions, [e10.id]: e10 } }));
    }
    addCheckpoint(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("addCheckpoint") : this._store.setState((t10) => ({ checkpoints: { ...t10.checkpoints, [e10.id]: e10 } }));
    }
    addResult(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("addResult") : this._store.setState((t10) => {
        let i2 = { results: { ...t10.results, [e10.messageId]: e10 } };
        return "applied-changes" === e10.type && e10.suggestionIds && e10.suggestionIds.length >= 2 && (i2.selectiveAccept = { ...t10.selectiveAccept, [e10.messageId]: { expanded: null, savedSelections: null, originalModifiedVariation: null } }), i2;
      });
    }
    setChosenResultVariation(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setChosenResultVariation") : this._store.setState((t10) => ({ chosenResultVariations: { ...t10.chosenResultVariations, [e10.messageId]: e10.variationId } }));
    }
    setQueuedMessage(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setQueuedMessage") : this._store.setState({ queuedMessage: e10 });
    }
    setEditorSelection(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setEditorSelection") : this._store.setState({ editorSelection: e10 });
    }
    setCardsInView(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setCardsInView") : this._store.setState({ cardsInView: e10 });
    }
    setTotalTokensUsed(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setTotalTokensUsed") : this._store.setState({ totalTokensUsed: e10 });
    }
    setGenerationProgress(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setGenerationProgress") : this._store.setState({ generationProgress: e10 });
    }
    upsertGenerationMessage(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("upsertGenerationMessage") : null === e10 ? this._store.setState((e11) => ({ messages: e11.messages.filter((e12) => e12.id !== ey.U) })) : this._store.setState((t10) => ({ messages: [e10, ...t10.messages.filter((e11) => e11.id !== ey.U)] }));
    }
    applyPending(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("applyPending") : this._store.setState(e10);
    }
    setBrief(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setBrief") : this._store.setState({ brief: e10 });
    }
    setRollingBack(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setRollingBack") : this._store.setState({ rollingBack: e10 });
    }
    clearRollingBack(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("clearRollingBack") : this._store.setState((t10) => ({ chosenResultVariations: { ...t10.chosenResultVariations, [e10.resultId]: e10.chosenVariationId }, rollingBack: null }));
    }
    getExpandedSelectiveAccept(e10) {
      let t10 = e10.selectiveAcceptExpandedId;
      if (!t10) return null;
      let i2 = e10.selectiveAccept[t10];
      return i2?.expanded ? { messageId: t10, expanded: i2.expanded, msgState: i2 } : null;
    }
    expandSelectiveAccept(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("expandSelectiveAccept") : this._store.setState((t10) => {
        let i2, { messageId: r2, suggestionIds: n2, currentVariationId: s2 } = e10, o2 = t10.selectiveAccept[r2], l2 = o2?.savedSelections, a2 = "original" === s2 ? "original" : "modified";
        l2 ? i2 = { ...l2 } : (i2 = {}, n2.forEach((e11) => {
          i2[e11] = a2;
        }));
        let d2 = o2?.originalModifiedVariation ?? null;
        if (!d2) {
          let e11 = t10.results[r2];
          if (e11?.type === "applied-changes") {
            let t11 = e11.variations.find((e12) => "modified" === e12.id);
            t11 && (d2 = { ...t11 });
          }
        }
        return { selectiveAcceptExpandedId: r2, selectiveAccept: { ...t10.selectiveAccept, [r2]: { expanded: { selections: i2, suggestionIds: n2 }, savedSelections: l2 ?? null, originalModifiedVariation: d2 } } };
      });
    }
    toggleSuggestionSelection(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("toggleSuggestionSelection") : this._store.setState((t10) => {
        let i2 = this.getExpandedSelectiveAccept(t10);
        if (!i2) return t10;
        let { suggestionId: r2 } = e10, n2 = i2.expanded.selections[r2], s2 = { ...i2.expanded.selections, [r2]: "original" === n2 ? "modified" : "original" };
        return { selectiveAccept: { ...t10.selectiveAccept, [i2.messageId]: { ...i2.msgState, expanded: { ...i2.expanded, selections: s2 } } } };
      });
    }
    setAllSelections(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("setAllSelections") : this._store.setState((t10) => {
        let i2 = this.getExpandedSelectiveAccept(t10);
        if (!i2) return t10;
        let { selection: r2 } = e10, n2 = {};
        return i2.expanded.suggestionIds.forEach((e11) => {
          n2[e11] = r2;
        }), { selectiveAccept: { ...t10.selectiveAccept, [i2.messageId]: { ...i2.msgState, expanded: { ...i2.expanded, selections: n2 } } } };
      });
    }
    saveSelectiveAccept() {
      this.destroyed ? this.reportWriteOnDestroyed("saveSelectiveAccept") : this._store.setState((e10) => {
        let t10 = e10.selectiveAcceptExpandedId;
        if (!t10) return e10;
        let i2 = e10.selectiveAccept[t10];
        return i2 ? { selectiveAcceptExpandedId: null, selectiveAccept: { ...e10.selectiveAccept, [t10]: { ...i2, expanded: null } } } : e10;
      });
    }
    syncSelectiveAcceptState(e10) {
      this.destroyed ? this.reportWriteOnDestroyed("syncSelectiveAcceptState") : this._store.setState((t10) => {
        let i2, { messageId: r2, selections: n2, newCheckpointId: s2 } = e10, o2 = t10.selectiveAccept[r2];
        if (!o2) return t10;
        let l2 = Object.values(n2), a2 = l2.every((e11) => "original" === e11), d2 = l2.every((e11) => "modified" === e11), c2 = t10.results[r2], u2 = o2.originalModifiedVariation, f2 = t10.results;
        if (c2 && "applied-changes" === c2.type) {
          let i3 = c2.variations.findIndex((e11) => "modified" === e11.id);
          if (i3 >= 0) {
            let n3 = [...c2.variations];
            a2 || d2 ? u2 && (n3[i3] = u2) : s2 && (e10.updatedModifiedVariation ? n3[i3] = e10.updatedModifiedVariation : n3[i3] = { ...n3[i3], toApplyCheckpointId: s2 }), f2 = { ...t10.results, [r2]: { ...c2, variations: n3 } };
          }
        }
        let h2 = { ...t10.chosenResultVariations, [r2]: a2 ? "original" : "modified" };
        return i2 = a2 || d2 ? null : { ...n2 }, { results: f2, chosenResultVariations: h2, selectiveAccept: { ...t10.selectiveAccept, [r2]: { ...o2, savedSelections: i2 } } };
      });
    }
    _storeForTests() {
      return this._store;
    }
    buildToolContext() {
      var e10, t10;
      let i2, s2, o2, a2, d2, c2, u2, f2, h2, p2, g2, m2, x2, j2, b2, v2, y2, w2, C2, S2, k2, O2, E2, I2, _2 = (0, n.R)().getState(), { aiOptions: A2, imageOptions: R2, imageOptionsForEditCard: T2, theme: P2 } = (e10 = this.config.editor, i2 = (0, ei.UK)(_2), s2 = e10 ? (0, eb._)(e10)?.aiOptions : {}, o2 = (0, r.Q)(_2), a2 = (0, ei.UK)(_2), d2 = (0, r.A)(_2), c2 = o2?.docGenerateInput?.settings?.imageModel, u2 = (0, l.i)(), p2 = (h2 = (f2 = u2?.settings?.preferredAiImageModel) && f2 in ep.z ? ep.z[f2] : f2) && (0, eg._)(h2, d2) ? h2 : (0, ep.x)(), g2 = (0, em.J)({ savedModel: c2, checkModelAvailable: (e11) => (0, eg._)(e11, d2), preferredAiImageModel: p2 }), m2 = o2?.docGenerateInput?.settings?.imageProvider || eh.h.get("aiGeneratorDefaultImageProvider"), (x2 = o2?.docGenerateInput?.settings?.imageStyle) || "aiGenerated" !== m2 || !a2 || (x2 = (0, ej.f)(a2)), j2 = o2?.docGenerateInput?.settings?.artStylePreset ? String(o2?.docGenerateInput?.settings?.artStylePreset) : void 0, b2 = o2?.docGenerateInput?.settings?.artStylePrompt ? String(o2?.docGenerateInput?.settings?.artStylePrompt) : void 0, v2 = o2?.docGenerateInput?.settings?.styleReferenceImages, y2 = { imageProvider: m2, imageOptions: { model: g2, stylePrompt: x2, artStylePrompt: b2, artStylePreset: j2, styleReferenceImages: v2?.length ? v2 : void 0 }, imageModel: g2, imageStyle: x2 }, w2 = s2.imageOptions, C2 = w2?.provider || y2.imageProvider, S2 = w2?.model != null && w2.model in ep.G ? w2.model : y2.imageModel, k2 = w2?.generateStyle || y2.imageStyle, t10 = { imageProvider: C2, imageModel: S2, imageStyle: k2, artStylePreset: w2?.artStylePreset || y2.imageOptions.artStylePreset, artStylePrompt: w2?.artStylePrompt || y2.imageOptions.artStylePrompt, styleReferenceImages: y2.imageOptions.styleReferenceImages, styleReferenceKey: eh.h.get("deckStyledImages") ? w2?.styleReferenceKey ?? void 0 : void 0 }, I2 = ((e11, t11) => {
        let i3 = e11.imageProvider;
        if ("none" !== i3 && "placeholder" !== i3) return e11;
        let { imageStyle: r2, artStylePreset: n2, artStylePrompt: s3, styleReferenceImages: o3, styleReferenceKey: l2 } = e11;
        return { imageProvider: "aiGenerated", imageModel: (0, ep.x)(), imageStyle: r2 || t11.config.stylePrompt, artStylePreset: n2, artStylePrompt: s3, styleReferenceImages: o3, styleReferenceKey: l2 };
      })(E2 = (O2 = ep.G[t10.imageModel]) && (!O2.productFeature || (0, ex.O)(O2.productFeature)) ? t10 : { ...t10, imageModel: (0, ep.x)() }, i2), { aiOptions: s2, imageOptions: E2, imageOptionsForEditCard: I2, theme: i2 });
      return { agent: this, editor: this.config.editor, theme: P2, chatId: this.config.chatId, docId: this.config.docId, imageOptions: R2, imageOptionsForEditCard: T2, aiOptions: A2, bookmarks: this.bookmarks, applyTheme: this.config.applyTheme };
    }
    buildRequestBody() {
      return { blockFlags: (0, ea.N)(this.buildToolContext().aiOptions, (0, eu.T)(this.config.editor.state.doc)), context: { type: "doc", docId: this.config.docId } };
    }
  }
  var e_ = e.i(171084), eA = e.i(96678), eR = e.i(617209), eT = e.i(921679), eP = e.i(308822), eD = e.i(240178);
  let eM = (e10, t10) => {
    if (false === t10(e10)) return false;
    if (!e10.content) return;
    let i2 = false;
    for (let r2 of e10.content) if (false === eM(r2, t10)) {
      i2 = true;
      break;
    }
    if (i2) return false;
  };
  function eW(e10) {
    let a2, d2, c2, u2, f2, h2, p2, g2, m2, x2, j2 = (0, n.g)(r.$), { saveChat: b2, isLoaded: v2, loadedState: w2, chatId: C2, resetChat: E2, registerSaveFence: L2 } = (() => {
      let e11 = (0, n.g)(r.$), [t10, a3] = (0, i.useState)(false), [d3, c3] = (0, i.useState)(null), [u3, f3] = (0, i.useState)(""), h3 = (0, i.useRef)(0), p3 = (0, i.useRef)(null), g3 = (0, i.useCallback)((e12) => {
        p3.current = e12;
      }, []);
      (0, i.useEffect)(() => {
        let t11 = ++h3.current;
        a3(false), c3(null), f3(""), (async () => {
          let i2 = (0, l.i)()?.id, r2 = (0, l.x)();
          if (!i2 || !r2 || !e11) {
            t11 === h3.current && a3(true);
            return;
          }
          try {
            let n2 = await k.k.loadChat({ docId: e11, workspaceId: (0, l.x)(), userId: (0, l.i)().id });
            if (t11 !== h3.current) return void s.T("stale buddy chat load dropped", { level: "info", extra: { docId: e11, workspaceId: r2, userId: i2 } });
            if (n2?.chatData) {
              let { chatData: e12 } = n2, t12 = { chatId: e12.chatId || S(n2.docId), totalTokensUsed: e12.totalTokensUsed ?? 0, initialMessages: (0, o.Y)(e12.messages), checkpoints: e12.checkpoints, chosenResultVariations: e12.chosenResultVariations, results: e12.results, lastMessageTs: e12.lastMessageTs, suggestions: e12.suggestions.reduce((e13, t13) => {
                let i4 = (function(e14) {
                  let t14 = y[e14.type];
                  if (!t14) throw Error(`Unknown suggestion type: ${e14.type}`);
                  try {
                    return t14(e14.input);
                  } catch (t15) {
                    return console.error(`[loadBuddySuggestion] Error loading suggestion ${e14.type}`, t15), null;
                  }
                })(t13);
                if (!i4) return console.warn(`[BuddySlice] Failed to load suggestion ${t13.type}`), e13;
                for (let t14 of Array.isArray(i4) ? i4 : [i4]) e13[t14.id] = t14;
                return e13;
              }, {}) };
              console.log("LOADING BUDDY CHAT", t12);
              let i3 = t12.chatId;
              f3(i3), c3({ chatId: i3, messages: t12.initialMessages, suggestions: t12.suggestions, results: t12.results, checkpoints: t12.checkpoints, chosenResultVariations: t12.chosenResultVariations, selectiveAccept: e12.selectiveAccept ?? {}, totalTokensUsed: t12.totalTokensUsed, lastMessageTs: t12.lastMessageTs });
            } else {
              let t12 = S(e11);
              f3(t12), c3(null);
            }
          } catch (o2) {
            if (console.error("[useBuddyPersistence] Failed to load initial data, potentially corrupt -- Deleting", o2), s.T("failed to hydrate persisted buddy chat", { level: "warning", extra: { docId: e11, workspaceId: r2, userId: i2, error: o2 instanceof Error ? o2.message : String(o2) } }), await k.k.deleteChat({ docId: e11, workspaceId: r2, userId: i2 }), t11 !== h3.current) return;
            let n2 = S(e11);
            f3(n2), c3(null);
          } finally {
            t11 === h3.current && a3(true);
          }
        })();
      }, [e11]);
      let m3 = (0, i.useCallback)(async () => {
        let t11 = h3.current;
        if (await p3.current?.(), t11 !== h3.current) return;
        let i2 = (0, l.i)()?.id, r2 = (0, l.x)();
        if (i2 && r2 && e11 && await k.k.deleteChat({ docId: e11, workspaceId: r2, userId: i2 }), t11 !== h3.current) return;
        let n2 = S(e11 || "");
        c3(null), f3(n2);
      }, [e11]);
      return { saveChat: (0, i.useCallback)(async (t11) => {
        let i2 = (0, l.i)()?.id, r2 = (0, l.x)();
        if (!i2 || !r2 || !e11) return void console.error("[useBuddyPersistence] Missing user, workspace or doc context, skipping save");
        let n2 = (0, k.N)({ userId: i2, workspaceId: r2, docId: e11, chatData: t11 });
        if (n2) try {
          await k.k.saveChat(n2), console.log(`[useBuddyPersistence] Saved chat state for doc: ${n2.docId}`, { messages: t11.messages });
        } catch (e12) {
          console.error("[useBuddyPersistence] Failed to save chat:", e12);
        }
      }, [e11]), isLoaded: t10, loadedState: d3, chatId: u3, resetChat: m3, registerSaveFence: g3 };
    })(), { applyTheme: B2 } = (0, D.f)();
    !(function(e11) {
      let { chatId: t10, editor: r2, persistedState: s2, isLoaded: o2, saveChat: l2, docId: a3, applyTheme: d3, registerSaveFence: c3, resetChat: u3 } = e11, [f3, h3] = (0, i.useState)(null), p3 = (0, n.t)();
      (0, i.useEffect)(() => {
        if (!t10 || !r2 || !o2) return void h3(null);
        let e12 = new eI({ chatId: t10, initialState: s2, editor: r2, applyTheme: d3, docId: a3 });
        e12._setResetChat(u3 ?? (() => Promise.resolve()));
        let i2 = Promise.resolve(), n2 = false, f4 = (0, en.default)(() => {
          n2 || (i2 = i2.catch(() => void 0).then(() => l2((0, eC.f)(e12.store.getState()))));
        }, 500), g3 = e12.on("save", ({ flush: t11 }) => {
          if (!n2) if (t11) {
            f4.cancel();
            let t12 = (0, eC.f)(e12.store.getState());
            i2 = i2.catch(() => void 0).then(() => l2(t12));
          } else f4();
        });
        c3?.(async () => {
          n2 = true, f4.cancel(), await i2.catch(() => void 0);
        });
        let m3 = e12.store.getState().messages.find((e13) => e13.id === ey.U);
        m3 && !m3.parts.some((e13) => "step-start" === e13.type) && e12.upsertGenerationMessage({ ...m3, parts: [...m3.parts, { type: "step-start" }, { type: "text", text: (0, eA.Q)() }] });
        let x3 = (0, eR.f)(r2);
        return x3 && e12.setEditorSelection(x3), e_.f.drainInto(a3, e12), p3((0, O.t)(e12)), h3(e12), () => {
          g3(), f4.flush(), c3?.(null), e12._setResetChat(null), p3((0, O.g)(e12)), e12.destroy(), h3(null);
        };
      }, [t10, r2, o2]);
    })({ chatId: C2, editor: e10, persistedState: w2, isLoaded: v2, saveChat: b2, docId: j2, applyTheme: (0, i.useCallback)((e11) => B2?.(e11), [B2]), registerSaveFence: L2, resetChat: E2 });
    g2 = (0, _.R)(), m2 = !!(0, n.g)((e11) => (0, r.Q)(e11)?.docGenerateInput), (0, i.useEffect)(() => {
      g2 && j2 && m2 && !g2.store.getState().brief && (g2.chat.messages.some((e11) => e11.id.startsWith("generation-brief-")) || A(g2, j2));
    }, [g2, j2, m2]), a2 = (0, n.g)(r.$), d2 = (0, _.l)("totalTokensUsed", 0), c2 = (0, R.S)("agentChatOverrides.model").includes("sonnet"), u2 = (0, P.T)(), f2 = c2 ? 85e4 : 15e4, h2 = "not-full", d2 > (c2 ? 98e4 : 18e4) ? h2 = "full" : d2 > f2 && (h2 = "almost-full"), p2 = (0, i.useRef)("not-full"), (0, i.useEffect)(() => {
      p2.current !== h2 && ("almost-full" === h2 ? u2?.track(T.o.BUDDY_CONTEXT_WINDOW_ALMOST_FULL, { docId: a2, tokensUsed: d2, expandedContextWindow: c2 }) : "full" === h2 && u2?.track(T.o.BUDDY_CONTEXT_WINDOW_FULL, { docId: a2, tokensUsed: d2, expandedContextWindow: c2 }), u2 && (p2.current = h2));
    }, [h2, u2, a2, d2, c2]), (function({ toast: e11 }) {
      let t10 = (0, _.R)(), r2 = (0, i.useRef)(t10?.currentBeforeCheckpoint ?? null);
      (0, i.useEffect)(() => {
        r2.current = t10?.currentBeforeCheckpoint ?? null;
      }, [t10]), (0, i.useEffect)(() => {
        if (!t10) return;
        let i2 = t10.chat.on("tool:start", () => {
          r2.current = t10.currentBeforeCheckpoint;
        }), s2 = t10.chat.on("error", ({ error: i3, interactionId: s3 }) => {
          console.error("[BuddyLifecycleSync] onError:", i3);
          let o3 = r2.current, l3 = t10.messages[t10.messages.length - 1];
          if (o3 && l3) {
            let e12 = (0, ei.UK)((0, n.R)().getState());
            (0, X.E)({ agent: t10, message: l3, beforeCheckpoint: o3, interactionId: s3, themeId: e12.id }), r2.current = null;
          }
          let a3 = true;
          i3.message.includes("AI_APICallError: prompt is too long") || i3.message.includes("AI_APICallError: This model's maximum context length is") ? t10.setTotalTokensUsed(er.K) : (0, et.f)(i3) && (a3 = false), a3 && e11({ title: "Chat error", description: i3.message, position: "top", status: "error", duration: 3e3 });
        }), o2 = t10.chat.on("finish", ({ message: e12, interactionId: i3 }) => {
          let s3 = r2.current;
          if (s3) {
            let o3 = (0, ei.UK)((0, n.R)().getState());
            (0, X.E)({ agent: t10, message: e12, beforeCheckpoint: s3, interactionId: i3, themeId: o3.id }), r2.current = null;
          }
        }), l2 = t10.chat.on("stop", ({ interactionId: e12 }) => {
          let i3 = r2.current;
          if (!i3) return;
          let s3 = t10.messages[t10.messages.length - 1];
          if (!s3) return;
          let o3 = (0, ei.UK)((0, n.R)().getState());
          (0, X.E)({ agent: t10, message: s3, beforeCheckpoint: i3, interactionId: e12, themeId: o3.id }), r2.current = null;
        });
        return () => {
          i2(), s2(), o2(), l2();
        };
      }, [t10, e11]);
    })({ toast: (0, t.f)() }), x2 = (0, _.R)(), (0, i.useEffect)(() => {
      if (x2) return eD.L.on("processed", ({ node: e11, attrs: t10, processor: i2, interactionId: r2 }) => {
        if (!r2) return;
        let n2 = x2.store.getState(), s2 = n2.editor;
        if (!s2) return;
        let o2 = n2.results[r2];
        if (!o2 || "applied-changes" !== o2.type) return;
        let l2 = o2.variations.find((e12) => "modified" === e12.id);
        if (!l2) return;
        let a3 = n2.checkpoints[l2.toApplyCheckpointId];
        if (!a3) return;
        let d3 = false;
        eM((a3 = (0, eT.default)(a3)).jsonContent, (r3) => {
          let n3 = eP.$.fromJSON(s2.schema, r3);
          if (e11.type.name === n3.type.name && i2.getNodeId(n3) === i2.getNodeId(e11)) return r3.attrs = t10, d3 = true, false;
        }), d3 && (x2.addCheckpoint({ ...a3 }), x2.flushSave());
      });
    }, [x2]), ((e11) => {
      let r2 = (0, z.useRouter)(), n2 = (0, t.f)(), s2 = (0, M.f)(), { toggleBuddyChatPanel: o2, isBuddyChatPanelOpen: a3 } = (0, N.C)(), d3 = (0, i.useRef)(a3);
      d3.current = a3;
      let c3 = (0, i.useRef)(false), u3 = (0, i.useRef)(true);
      (0, i.useEffect)(() => (u3.current = true, () => {
        u3.current = false;
      }), []), (0, i.useEffect)(() => {
        var t10;
        let i2, a4;
        if (!e11 || !r2.isReady || c3.current) return;
        let f3 = (i2 = Y((t10 = r2.query)[q]), a4 = Y(t10[J]), !i2 || !a4 || i2.length > 256 || a4.length > 256 ? null : { sessionId: i2, versionId: a4 });
        if (!f3) return;
        c3.current = true;
        let h3 = {};
        for (let [e12, t11] of Object.entries(r2.query)) e12 !== q && e12 !== J && null != t11 && (h3[e12] = t11);
        r2.replace({ pathname: r2.pathname, query: h3 }, void 0, { shallow: true });
        let p3 = (e12) => {
          let t11 = "buddy" === e12 ? W.X._({ id: "tY-E_c" }) : "drawer" === e12 ? W.X._({ id: "JLN9vo" }) : "toolbar" === e12 ? W.X._({ id: "PO_tUK" }) : void 0;
          n2({ title: W.X._({ id: "flTpEj" }), description: t11, status: "warning", position: "top", duration: 8e3, isClosable: true });
        };
        (async () => {
          var t11, i3;
          let r3, a5, c4 = (0, l.x)() ?? void 0, h4 = null;
          try {
            let { data: e12 } = await s2.query({ query: I.hD, variables: { id: f3.sessionId }, fetchPolicy: "network-only", returnPartialData: false });
            h4 = e12?.designSession ?? null;
          } catch {
            h4 = null;
          }
          if (!u3.current) return;
          let g3 = ((e12, t12) => {
            let i4, r4 = {}, n3 = (e13) => ({ ok: false, reason: e13, diag: r4 });
            if (!e12) return n3("no_session");
            let s3 = e12.imagesData ?? [];
            r4.versionCount = s3.reduce((e13, t13) => e13 + (t13.versions?.length ?? 0), 0);
            let o3 = e12.generatorSettings?.launchContext;
            if (!o3 || "editor" !== o3.kind) return n3("no_launch_context");
            if (r4.source = o3.source, r4.nodeId = o3.nodeId, r4.docId = o3.docId, r4.originalUrl = o3.originalImageUrl, "buddy" !== o3.source && "drawer" !== o3.source && "toolbar" !== o3.source) return n3("bad_source");
            if (!o3.nodeId || !o3.originalImageUrl) return n3("incomplete_launch_context");
            if (o3.nodeId.length > 256) return n3("node_id_too_long");
            for (let e13 of s3) {
              let r5 = e13.versions?.find((e14) => e14.id === t12);
              if (r5) {
                i4 = r5;
                break;
              }
            }
            if (!i4) return n3("version_not_found");
            let l2 = i4.imageUrl, a6 = i4.savedMediaId ?? null, d4 = i4.operationParams, c5 = "string" == typeof d4?.type ? d4.type : null;
            if (r4.newUrl = l2 ?? void 0, r4.newSavedMediaId = a6, r4.operationType = c5, !l2) return n3("version_no_url");
            if (a6 && a6.length > 256) return n3("saved_media_id_too_long");
            if (!Q(l2)) return n3("unsafe_new_url");
            if (!Q(o3.originalImageUrl)) return n3("unsafe_original_url");
            let u4 = i4.imageMeta, f4 = u4 && "number" == typeof u4.width && "number" == typeof u4.height ? { width: u4.width, height: u4.height, has_transparency: "boolean" == typeof u4.transparency && u4.transparency } : null;
            return { ok: true, value: { nodeId: o3.nodeId, docId: o3.docId, originalUrl: o3.originalImageUrl, newUrl: l2, source: o3.source, newSavedMediaId: a6, newMeta: f4, operationType: c5 } };
          })(h4, f3.versionId);
          if (!g3.ok) {
            p3(), (0, Z.K)({ status: "error", sessionId: f3.sessionId, versionId: f3.versionId, workspaceId: c4, reason: g3.reason, source: g3.diag.source, nodeId: g3.diag.nodeId, docId: g3.diag.docId, originalUrl: g3.diag.originalUrl, newUrl: g3.diag.newUrl, newSavedMediaId: g3.diag.newSavedMediaId ?? void 0, operationType: g3.diag.operationType ?? void 0, versionCount: g3.diag.versionCount });
            return;
          }
          let m3 = g3.value, x3 = null;
          if (m3.newSavedMediaId) {
            try {
              let { data: e12 } = await s2.query({ query: I.k$, variables: { id: m3.newSavedMediaId }, fetchPolicy: "network-only", returnPartialData: false });
              x3 = e12?.savedMediaById ?? null;
            } catch {
              x3 = null;
            }
            if (!u3.current) return;
          }
          if ("buddy" === m3.source && (t11 = m3.originalUrl, i3 = m3.newUrl, null !== (a5 = (r3 = (e12) => {
            if (!e12) return null;
            try {
              let t12 = new URL(e12);
              return t12.origin + t12.pathname;
            } catch {
              return e12.split("?")[0].split("#")[0];
            }
          })(t11)) && a5 === r3(i3))) {
            n2({ title: W.X._({ id: "WfxkQf" }), status: "info", position: "top", duration: 5e3, isClosable: true }), (0, Z.K)({ status: "success", sessionId: f3.sessionId, versionId: f3.versionId, workspaceId: c4, source: m3.source, interactionId: x3?.interactionId ?? null, newSavedMediaId: m3.newSavedMediaId ?? void 0 }), d3.current || o2({ disableTransition: false, override: "open" });
            return;
          }
          let j3 = { toolCtx: e11.buildToolContext(), nodeId: m3.nodeId, originalImageUrl: m3.originalUrl, newImageUrl: m3.newUrl, newSavedMediaId: m3.newSavedMediaId, newMeta: m3.newMeta, operationType: m3.operationType, row: x3 ? { source: x3.source, attrs: x3.attrs } : null }, b3 = "buddy" === m3.source ? ((e12) => {
            let { agent: t12, toolCtx: i4, originalImageUrl: r4, newImageUrl: n3, nodeId: s3 } = e12, { editor: o3, theme: l2 } = i4, a6 = l2?.id ?? "", d4 = (0, F.f)(o3, a6), c5 = K(e12);
            if (!c5.ok) return c5;
            let { suggestion: u4, newAttrs: f4 } = c5.data, h5 = (0, F.f)(o3, a6), p4 = u4.messageId, g4 = u4.id, m4 = (0, X.R)([u4], p4, d4, h5), x4 = { id: p4, role: "assistant", parts: [{ type: "step-start" }, { type: "tool-imageEditContent", toolCallId: g4, state: "output-available", input: { nodeId: s3, editPrompt: "Edited in Imagine" }, output: { status: "success", inputImageUrl: r4, outputImageUrl: n3, image: { attrs: f4 }, suggestionId: u4.id } }] };
            return t12.chat.setMessages((e13) => [...e13, x4]), t12.addCheckpoint(d4), t12.addCheckpoint(h5), t12.addSuggestion(u4), t12.addResult({ type: "applied-changes", messageId: p4, title: (0, U.f)(u4.type).past(), variations: m4, suggestionIds: [u4.id] }), t12.setChosenResultVariation({ messageId: p4, variationId: m4[1]?.id ?? "modified" }), t12.flushSave(), { ok: true };
          })({ ...j3, agent: e11 }) : K({ ...j3, selectNode: true });
          (0, Z.K)({ status: b3.ok ? "success" : "error", sessionId: f3.sessionId, versionId: f3.versionId, workspaceId: c4, source: m3.source, interactionId: x3?.interactionId ?? null, newSavedMediaId: m3.newSavedMediaId ?? void 0, reason: b3.ok ? void 0 : b3.reason, originalUrl: b3.ok ? void 0 : m3.originalUrl, newUrl: b3.ok ? void 0 : m3.newUrl, ...b3.ok ? {} : { docId: m3.docId, nodeId: m3.nodeId, operationType: m3.operationType ?? void 0, liveSrc: b3.liveSrc, liveNodeType: b3.liveNodeType } }), b3.ok ? "buddy" === m3.source ? d3.current || o2({ disableTransition: false, override: "open" }) : "drawer" === m3.source && (0, ee.X)() : p3(m3.source);
        })();
      }, [e11, r2.isReady, n2, s2]);
    })((0, n.g)(O.I));
  }
  e.s(["f", 0, eW], 470228), e.s(["f", 0, ({ editor: e10 }) => (eW(e10), null)], 353740);
  let ez = (0, i.createContext)({ left: "0px", right: "0px" }), eN = () => (0, i.useContext)(ez);
  e.s(["P", 0, ez, "N", 0, eN], 733468);
  var eL = e.i(391398), eF = e.i(896199), eX = e.i(35585), eU = e.i(576897), eB = e.i(350807), eG = e.i(971393), eH = e.i(480267), eV = e.i(755147), e$ = e.i(175863), eK = e.i(182989), eq = e.i(802818), eJ = e.i(367792), eQ = e.i(945829), eY = e.i(613486), eZ = e.i(654570), e0 = e.i(59554), e1 = e.i(918437), e5 = e.i(869743), e8 = e.i(710776);
  e.i(500711);
  var e2 = e.i(500190), e4 = e.i(166740), e3 = e.i(733502), e7 = e.i(913689), e6 = e.i(218945), e9 = e.i(81882), te = e.i(966792), tt = e.i(264699), ti = e.i(49202), tr = e.i(428624), tn = e.i(200975), ts = e.i(615393), to = e.i(167391);
  let tl = ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "mousemove"], ta = ["keydown", "keyup"], td = (e10) => ({ altKey: e10.altKey, ctrlKey: e10.ctrlKey, metaKey: e10.metaKey, shiftKey: e10.shiftKey }), tc = (e10) => ({ kind: "pointer", type: e10.type, clientX: e10.clientX, clientY: e10.clientY, button: e10.button, buttons: e10.buttons, pointerType: e10 instanceof PointerEvent ? e10.pointerType : "mouse", modifiers: td(e10) }), tu = (e10, t10, i2 = { x: 0, y: 0 }) => {
    let r2 = { bubbles: true, cancelable: true, composed: true };
    if ("key" === e10.kind) return void t10.dispatchEvent(new KeyboardEvent(e10.type, { ...r2, ...e10.modifiers, key: e10.key, code: e10.code, repeat: e10.repeat }));
    let n2 = { ...r2, ...e10.modifiers, clientX: e10.clientX + i2.x, clientY: e10.clientY + i2.y, button: e10.button, buttons: e10.buttons };
    t10.dispatchEvent(e10.type.startsWith("pointer") ? new PointerEvent(e10.type, { ...n2, pointerType: e10.pointerType, isPrimary: true }) : new MouseEvent(e10.type, n2));
  }, tf = (e10, { keys: t10, moves: i2 = false, skip: r2 }) => {
    let n2 = null, s2 = (t11) => {
      !t11.isTrusted || r2?.(t11) || ("mousemove" !== t11.type ? e10(tc(t11)) : i2 && (n2 || requestAnimationFrame(() => {
        n2 && e10(tc(n2)), n2 = null;
      }), n2 = t11));
    }, o2 = (t11) => {
      !t11.isTrusted || r2?.(t11) || queueMicrotask(() => {
        let i3;
        t11.defaultPrevented || e10({ kind: "key", type: t11.type, key: t11.key, code: t11.code, repeat: t11.repeat, editableTarget: (i3 = t11.target) instanceof HTMLElement && (i3.isContentEditable || i3 instanceof HTMLInputElement || i3 instanceof HTMLTextAreaElement || i3 instanceof HTMLSelectElement), modifiers: td(t11) });
      });
    };
    return tl.forEach((e11) => window.addEventListener(e11, s2, true)), t10 && ta.forEach((e11) => window.addEventListener(e11, o2)), () => {
      tl.forEach((e11) => window.removeEventListener(e11, s2, true)), ta.forEach((e11) => window.removeEventListener(e11, o2));
    };
  };
  e.s(["U", 0, tf, "T", 0, tu], 92107);
  var th = e.i(915301);
  let tp = (e10, { editor: t10 }) => {
    if ("string" != typeof e10) return false;
    let i2 = false;
    return t10.state.doc.descendants((t11) => !i2 && (t11.type.name.toLowerCase().includes("mention") && t11.attrs.id === e10 && (i2 = true), !i2)), i2;
  }, tg = (e10, t10) => void 0 !== t10.fileId && e10 === t10.fileId, tm = (e10, t10) => void 0 !== t10.workspaceId && e10 === t10.workspaceId, tx = (e10, t10) => "string" == typeof e10 && t10.commentDocId(e10) === t10.docId, tj = new Map([{ document: I.xE, check: (e10, t10) => e10.id === t10.docId }, { document: I.kX, check: (e10, t10) => e10.id === t10.docId }, { document: I.hR, check: (e10, t10) => tg(e10.id, t10) }, { document: I.fy, check: () => true }, { document: I.XS, check: (e10, t10) => tm(e10.workspaceId, t10) }, { document: I.Sy, check: (e10, t10) => tm(e10.id, t10) }, { document: I.uB, check: (e10, t10) => tm(e10.workspaceId, t10) }, { document: I.BR, check: (e10, t10) => tm(e10.workspaceId, t10) }, { document: I.RM, check: (e10, t10) => null == e10.workspaceId || tm(e10.workspaceId, t10) }, { document: I.sI, check: (e10, t10) => tm(e10.workspaceId, t10) && (void 0 === e10.docId || null === e10.docId || e10.docId === t10.docId) }, { document: I.Mh, check: (e10, t10) => tm(e10.workspaceId, t10) && (void 0 === e10.docId || null === e10.docId || e10.docId === t10.docId) }, { document: I.ln, check: (e10, t10) => {
    let i2 = e10.input ?? {};
    return tm(i2.workspaceId, t10) && (void 0 === i2.docId || null === i2.docId || i2.docId === t10.docId);
  } }, { document: I.b4, check: (e10) => {
    let t10 = Array.isArray(e10.patch) ? e10.patch : [e10.patch];
    return t10.length > 0 && t10.every((e11) => "object" == typeof e11 && null !== e11 && "/preferredAiImageModel" === e11.path);
  } }, { document: I.Sx, check: (e10, t10) => e10.id === t10.docId || !!t10.templateDocId && e10.id === t10.templateDocId }, { document: I.eP, mutation: true, check: (e10, t10) => e10.input?.docId === t10.docId }, { document: I.Cl, mutation: true, check: (e10, t10) => e10.input?.docId === t10.docId && tx(e10.input?.id, t10) }, { document: I.XQ, mutation: true, check: (e10, t10) => e10.input?.docId === t10.docId && tx(e10.input?.id, t10) }, { document: I.lB, mutation: true, check: (e10, t10) => tx(e10.id, t10) }, { document: I.$K, mutation: true, check: (e10, t10) => e10.reactionInput?.docId === t10.docId }, { document: I.Nm, mutation: true, check: (e10, t10) => e10.reactionInput?.docId === t10.docId }, { document: I.lV, check: (e10, t10) => tp(e10.id, t10) }, { document: I.pq, check: (e10, t10) => tm(e10.workspaceId, t10) }, { document: I.eC, check: (e10, t10) => tg(e10.id, t10) || tp(e10.id, t10) }, { document: I.LN, check: (e10, t10) => tg(e10.id, t10) || tp(e10.id, t10) }, { document: I.yg, mutation: true, check: (e10, t10) => tg(e10.duplicatePageInput?.fileId, t10) && e10.duplicatePageInput?.pageId === t10.docId }, { document: I.Fp, mutation: true, check: (e10, t10) => tg(e10.duplicateFileInput?.fileId, t10) && tm(e10.duplicateFileInput?.workspaceId, t10) }, { document: I.x1, mutation: true, check: (e10, t10) => e10.input?.docId === t10.docId }].map((e10) => [(0, th.n)(e10.document), e10]));
  var tb = e.i(101904), tv = e.i(115410);
  let ty = (e10) => e10.toJSON(), tw = (e10, t10) => {
    try {
      return e$.e.fromJSON(e10, t10);
    } catch {
      let i2 = Math.max(0, Math.min("number" == typeof t10.anchor ? t10.anchor : 0, e10.content.size));
      return e$.k.near(e10.resolve(i2));
    }
  };
  e.s(["o", 0, tw, "n", 0, ty], 898142);
  var tC = e.i(479117);
  class tS {
    send;
    undoStack;
    redoStack;
    undoing;
    redoing;
    listeners;
    constructor(e10) {
      this.send = e10, this.undoStack = [], this.redoStack = [], this.undoing = false, this.redoing = false, this.listeners = /* @__PURE__ */ new Map();
    }
    asUndoManager() {
      return this;
    }
    on(e10, t10) {
      let i2 = this.listeners.get(e10);
      i2 || (i2 = /* @__PURE__ */ new Set(), this.listeners.set(e10, i2)), i2.add(t10);
    }
    off(e10, t10) {
      this.listeners.get(e10)?.delete(t10);
    }
    emit(e10, t10) {
      this.listeners.get(e10)?.forEach((e11) => e11(t10));
    }
    handle(e10) {
      if ("cleared" === e10.event) {
        e10.undo && (this.undoStack = []), e10.redo && (this.redoStack = []), this.emit("stack-cleared", { undoStackCleared: e10.undo, redoStackCleared: e10.redo });
        return;
      }
      if ("skipped" === e10.event) return void ("undo" === e10.action ? this.redoStack.pop() : this.undoStack.pop());
      let t10 = this.undoStack[this.undoStack.length - 1];
      if ("updated" === e10.event && t10) return void this.emit("stack-item-updated", { stackItem: t10, type: "undo" });
      let i2 = {};
      this.undoStack.push(i2), this.emit("stack-item-added", { stackItem: i2, type: "undo" });
    }
    reset() {
      this.handle({ type: "undoStack", event: "cleared", undo: true, redo: true });
    }
    undo() {
      return this.move("undo");
    }
    redo() {
      return this.move("redo");
    }
    move(e10) {
      let t10 = ("undo" === e10 ? this.undoStack : this.redoStack).pop();
      return t10 ? (this.send({ type: "historyAction", action: e10 }), ("undo" === e10 ? this.redoStack : this.undoStack).push({}), t10) : null;
    }
    clear(e10 = true, t10 = true) {
      e10 && (this.undoStack = []), t10 && (this.redoStack = []), this.send({ type: "historyClear", undo: e10, redo: t10 });
    }
    stopCapturing() {
      this.send({ type: "historyAction", action: "stopCapturing" });
    }
  }
  var tk = e.i(889229), tO = e.i(526128), tE = e.i(742389), tI = e.i(459889);
  let t_ = [ti.X.CREATE_COMMENT_FROM_SELECTION, ti.X.OPEN_POPUP_COMMENT], tA = "editorFrameSelection", tR = new e$.p("editorFrameOwnedState"), tT = /* @__PURE__ */ new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "PageUp", "PageDown", "Home", "End"]), tP = () => {
    let e10 = (0, tO.l)();
    if (e10) return e10;
    let { origin: t10, hostname: i2 } = window.location;
    return "localhost" === i2 ? t10.replace("//localhost", "//127.0.0.1") : t10;
  }, tD = (e10) => JSON.parse(JSON.stringify(e10)), tM = () => {
    let e10 = (0, n.R)().getState();
    return Object.fromEntries(tE.p.map((t10) => [t10, e10[t10]]));
  }, tW = ({ docId: e10, editor: t10, readOnly: s2, initialCardId: o2, initialCommentId: l2, iframeRef: a2, onReady: d2 }) => {
    let c2 = (0, i.useRef)(null), u2 = (0, i.useRef)(null), f2 = (0, i.useRef)(false), h2 = (0, to.v)(), p2 = (0, i.useRef)(h2);
    p2.current = h2;
    let g2 = (0, i.useRef)(null);
    (0, i.useEffect)(() => {
      if (!h2) return;
      let e11 = (e12) => u2.current?.postMessage(e12), t11 = new tS(e11);
      g2.current = t11;
      let i2 = h2.register(t11.asUndoManager()), r2 = () => e11({ type: "historyState", canUndo: h2.canUndo(), canRedo: h2.canRedo() }), n2 = h2.subscribe(r2);
      return r2(), () => {
        n2(), i2(), g2.current === t11 && (g2.current = null);
      };
    }, [h2]);
    let m2 = (0, i.useRef)(s2), x2 = (0, i.useRef)(d2);
    x2.current = d2, m2.current = s2;
    let j2 = (0, M.f)(), b2 = (0, n.g)(ei.tV), v2 = (0, n.g)(ei.C9) !== ts.f.DOC_VIEW, [y2] = (0, i.useState)(tP), w2 = y2 !== window.location.origin, C2 = (0, e9.x)(), S2 = (0, i.useContext)(e6.B), k2 = (0, eZ.b)(), { left: O2, right: E2 } = eN(), I2 = S2.hasFilmstrip, _2 = (0, e5.F)(), A2 = (0, n.g)(ei.z2), R2 = (0, n.g)(ei.f), T2 = (0, i.useMemo)(() => ({ embeddedHost: { isHostAgentOpen: C2.isHostAgentOpen, canPickCardForAgent: !!C2.canPickCardForAgent, canToggleAgentEditing: !!C2.canToggleAgentEditing, canAddCardWithAgent: !!C2.canAddCardWithAgent && null !== k2, canEditImageWithAgent: !!C2.canEditImageWithAgent && null !== k2 }, surface: { isEmbedded: S2.isEmbedded, paneWidth: S2.paneWidth, hasToolbarActions: S2.hasToolbarActions, hasImagineImageEditing: S2.hasImagineImageEditing, hasCopyCardsToDeck: S2.hasCopyCardsToDeck, hasImageModelPicker: S2.hasImageModelPicker, forceLightChrome: S2.forceLightChrome, showsFilmstrip: I2, showsFormattingBar: S2.hasFormattingBar }, docPadding: { left: O2, right: E2 }, filmstripPreviewWidth: _2, zoom: { level: A2, auto: R2 } }), [C2, S2, k2, O2, E2, I2, _2, A2, R2]), { ydoc: P2, synced: D2 } = (0, e1.A)(), W2 = (0, i.useRef)(P2);
    W2.current = P2;
    let N2 = () => W2.current ? { guid: W2.current.guid, state: eq.encodeStateAsUpdate(W2.current), synced: L2.current } : null, L2 = (0, i.useRef)(D2);
    L2.current = D2;
    let F2 = (0, i.useRef)(T2);
    F2.current = T2;
    let X2 = (0, e7.k)(), U2 = (0, i.useRef)(X2);
    U2.current = X2;
    let B2 = (0, i.useRef)(null), G2 = (0, i.useRef)(null), H2 = (0, i.useRef)(() => {
    }), { openGlobalSearch: V2 } = (0, e4.f)(), $2 = (0, i.useRef)({ embeddedHost: C2, targeting: k2, openGlobalSearch: V2 });
    return $2.current = { embeddedHost: C2, targeting: k2, openGlobalSearch: V2 }, (0, i.useEffect)(() => {
      let i2 = t10.extensionManager.extensions.find((e11) => "collaboration" === e11.name)?.options.document, s3 = b2?.awareness;
      if (!i2) return void console.error("[EditorFrameHost] host editor has no Y.Doc");
      let d3 = [], h3 = () => {
      };
      d3.push(() => h3());
      let v3 = () => {
      };
      d3.push(() => v3());
      let C3 = /* @__PURE__ */ new Map(), S3 = [], k3 = [], O3 = [], E3 = /* @__PURE__ */ new Map(), I3 = async (e11) => {
        let { embeddedHost: i3, targeting: r2 } = $2.current;
        if (!r2) throw Error("Chat is unavailable. Try again.");
        let n2 = i3.isHostAgentOpen, s4 = () => {
          n2 || (n2 = true, i3.onOpenHostAgent?.());
        };
        r2.canSubmitInline() || s4(), "card" === e11.kind ? await (0, eQ.c)(r2, { editor: t10, pos: e11.pos, message: e11.message, kind: e11.requestKind, fitStrategy: e11.fitStrategy, onCaptured: s4 }) : await (0, eY.w)(r2, { editor: t10, pos: e11.pos, kind: e11.imageKind, onCaptured: s4 });
      }, _3 = (e11) => {
        try {
          u2.current?.postMessage(e11);
        } catch (t11) {
          console.error("[EditorFrameHost] could not send", e11.type, t11);
        }
      }, A3 = () => {
        let d4 = a2.current?.contentWindow;
        if (!d4) return;
        u2.current?.close();
        let b3 = new MessageChannel();
        u2.current = b3.port1, f2.current = false, b3.port1.onmessage = (o3) => ((o4) => {
          switch (o4.type) {
            case "yupdate":
              if (m2.current) return;
              eq.applyUpdate(i2, o4.update, tE.$);
              break;
            case "fileYupdate":
              if (m2.current || !W2.current) return;
              eq.applyUpdate(W2.current, o4.update, tE.$);
              break;
            case "selection":
              (0, tb.r)(() => ((e11, t11) => {
                if (e11.isDestroyed) return;
                let { doc: i3, tr: r2 } = e11.state;
                try {
                  let n2 = tw(i3, t11);
                  if (n2.eq(e11.state.selection)) return;
                  e11.view.dispatch(r2.setSelection(n2).setMeta(tA, true));
                } catch (e12) {
                  console.debug("[EditorFrameHost] could not mirror frame selection", e12);
                }
              })(t10, o4.selection));
              break;
            case "undoStack":
              g2.current?.handle(o4);
              break;
            case "historyRequest":
              "undo" === o4.action ? p2.current?.undo() : p2.current?.redo();
              break;
            case "spotlight":
              if (t10.isDestroyed) break;
              (0, tb.r)(() => {
                t10.view.dispatch(t10.state.tr.setMeta(tn.n, o4.spotlight).setMeta(tA, true)), t10.commands.user({ spotlight: o4.spotlight });
              });
              break;
            case "filmstrip":
              (0, tb.r)(() => (0, n.R)().dispatch((0, e8.z)(o4.state)));
              break;
            case "mode":
              (0, ei.C9)((0, n.R)().getState()) !== o4.mode && (0, tb.r)(() => {
                o4.mode === ts.f.DOC_VIEW && t10.commands.turnOffSpotlight(true), (0, n.R)().dispatch((0, ei._r)({ attached: false })), (0, n.R)().dispatch((0, ei.J6)({ mode: o4.mode }));
              });
              break;
            case "ready":
              x2.current?.();
              break;
            case "editorReady":
              f2.current = true;
              break;
            case "sharedUiAction":
              (0, tI.t)((0, n.R)().dispatch, o4.action);
              break;
            case "gql": {
              var l3, d5, u3;
              let i3, s4 = (0, n.R)().getState(), a3 = (l3 = o4.operationName, d5 = o4.variables, u3 = { docId: e10, fileId: (0, r.o)(s4)?.id, workspaceId: (0, r.n)(s4), readOnly: m2.current, editor: t10, templateDocId: (0, r.Q)(s4)?.generationTemplateDocId, commentDocId: (e11) => {
                let t11 = j2.cache.identify({ __typename: "Comment", id: e11 }), i4 = j2.cache.extract(), r2 = t11 ? i4[t11] : void 0;
                if (r2?.docId || !r2?.commentId) return r2?.docId;
                let n2 = j2.cache.identify({ __typename: "Comment", id: r2.commentId });
                return n2 ? i4[n2]?.docId : void 0;
              } }, (i3 = tj.get(l3)) ? i3.mutation && u3.readOnly ? { allowed: false, reason: "read-only" } : i3.check(d5 ?? {}, u3) ? { allowed: true, document: i3.document } : { allowed: false, reason: "variables outside this doc" } : { allowed: false, reason: "not allowed" });
              if (!a3.allowed) {
                k3.push(o4.operationName), console.warn("[EditorFrameHost] refused frame operation", o4.operationName, a3.reason), _3({ type: "gql:rejected", id: o4.id, operationName: o4.operationName, reason: a3.reason });
                break;
              }
              let c3 = (0, eG.f)(j2.link, { query: j2.cache.transformDocument(a3.document), variables: o4.variables, operationName: o4.operationName });
              O3.push(`${o4.id} ${o4.operationName} start`);
              let f3 = c3.subscribe({ next: (e11) => {
                O3.push(`${o4.id} ${o4.operationName} next`), _3({ type: "gql:next", id: o4.id, result: JSON.parse(JSON.stringify(e11)) });
              }, error: (e11) => {
                O3.push(`${o4.id} ${o4.operationName} error ${String(e11)}`), C3.delete(o4.id), _3({ type: "gql:error", id: o4.id, error: String(e11) });
              }, complete: () => {
                O3.push(`${o4.id} ${o4.operationName} complete`), C3.delete(o4.id), _3({ type: "gql:complete", id: o4.id });
              } });
              C3.set(o4.id, f3);
              break;
            }
            case "gql:unsubscribe":
              C3.get(o4.id)?.unsubscribe(), C3.delete(o4.id);
              break;
            case "targeting":
              B2.current = (0, tb.r)(() => (0, te.k)(t10, o4.snapshot)) ? null : o4.snapshot;
              break;
            case "targetRect":
              G2.current = o4.rect, window.dispatchEvent(new Event("resize"));
              break;
            case "escape":
              if ((0, te.b)(t10)) break;
              (0, te.R)(t10.state)?.composerOpen ? (0, te.n)(t10) : (0, tt.V)(t10, "escape");
              break;
            case "aiFetch": {
              let e11 = null;
              try {
                e11 = new URL(o4.url);
              } catch {
                e11 = null;
              }
              let t11 = [eJ.S.API_HOST, eJ.S.AI_API_HOST].flatMap((e12) => {
                try {
                  return [new URL(e12).host];
                } catch {
                  return [];
                }
              });
              if (e11 && (0, tk.S)(e11.pathname, o4.method)) e11 = new URL(e11.pathname, window.location.origin);
              else if (!e11 || !t11.includes(e11.host) || !(0, tk.f)(e11.pathname, o4.method)) {
                k3.push(`fetch ${o4.url}`), _3({ type: "aiFetch:error", id: o4.id, error: "not allowed" });
                break;
              }
              let i3 = new AbortController();
              E3.set(o4.id, i3), fetch(e11.href, { method: o4.method, headers: o4.headers, body: o4.body, credentials: "include", signal: i3.signal }).then(async (e12) => {
                _3({ type: "aiFetch:head", id: o4.id, status: e12.status, headers: [...e12.headers.entries()] });
                let t12 = e12.body?.getReader();
                for (; t12; ) {
                  let { done: e13, value: i4 } = await t12.read();
                  if (e13) break;
                  _3({ type: "aiFetch:chunk", id: o4.id, chunk: i4 });
                }
                _3({ type: "aiFetch:end", id: o4.id });
              }).catch((e12) => _3({ type: "aiFetch:error", id: o4.id, error: String(e12) })).finally(() => E3.delete(o4.id));
              break;
            }
            case "aiFetch:cancel":
              E3.get(o4.id)?.abort(), E3.delete(o4.id);
              break;
            case "navigate":
              o4.url.startsWith("/") && !o4.url.startsWith("//") && (o4.replace ? z.default.replace(o4.url) : z.default.push(o4.url));
              break;
            case "hash":
              void 0 === o4.hash ? (0, e2.K)({ data: o4.data, emitChange: false }) : ("" === o4.hash || o4.hash.startsWith("#")) && ("push" === o4.method ? e2.U : e2.K)({ hash: o4.hash, data: o4.data, emitChange: false });
              break;
            case "domEvent": {
              let e11 = a2.current;
              if (!e11) break;
              let t11 = e11.getBoundingClientRect();
              tu(o4.event, "key" === o4.event.kind && o4.event.editableTarget ? c2.current ?? e11 : e11, { x: t11.x, y: t11.y });
              break;
            }
            case "openHostAgent":
              $2.current.embeddedHost.onOpenHostAgent?.();
              break;
            case "cursor": {
              if (null === o4.cursor) {
                s3?.setLocalStateField("cursor", null);
                break;
              }
              let e11 = eV.d.getState(t10.state);
              if (!e11?.binding) break;
              let { type: r2, binding: n2 } = e11, l4 = t10.state.doc.content.size, a3 = (e12) => {
                try {
                  let t11 = (0, eH.q)(i2, r2, eq.createRelativePositionFromJSON(e12), n2.mapping);
                  if (null === t11 || !Number.isInteger(t11) || t11 < 0 || t11 > l4) return null;
                  return (0, eH.f)(t11, r2, n2.mapping);
                } catch {
                  return null;
                }
              }, d6 = a3(o4.cursor?.anchor), c3 = a3(o4.cursor?.head);
              d6 && c3 && s3?.setLocalStateField("cursor", { anchor: d6, head: c3 });
              break;
            }
            case "openThemeDrawer":
              ti.T.emit(ti.X.OPEN_THEME_DRAWER, {});
              break;
            case "openThemeConfiguration":
              o4.options && "object" == typeof o4.options && e3.f.emit("openThemeConfiguration", o4.options);
              break;
            case "copyCardsToDeck":
              !m2.current && Array.isArray(o4.cards) && o4.cards.length > 0 && (0, e0.o)($2.current.openGlobalSearch, o4.cards);
              break;
            case "agentRequest":
              I3(o4.request).then(() => _3({ type: "agentRequest:done", id: o4.id }), (e11) => _3({ type: "agentRequest:done", id: o4.id, error: e11 instanceof Error ? e11.message : String(e11) }));
              break;
            case "netBlocked":
              S3.push(o4.url), console.warn("[EditorFrameHost] frame tried to reach", o4.url);
          }
        })(o3.data);
        try {
          d4.postMessage({ type: tE.X }, w2 ? y2 : "*", [b3.port2]);
        } catch {
          return;
        }
        _3({ type: "init", version: tE.Y, init: { docId: e10, ydocState: eq.encodeStateAsUpdate(i2), awareness: (() => {
          if (!s3) return null;
          let e11 = Array.from(s3.getStates().keys()).filter((e12) => e12 !== s3.clientID);
          return e11.length ? (0, eK.$)(s3, e11) : null;
        })(), flags: tD(eh.h.all()), slices: tD({ ...tM(), Filmstrip: (0, n.R)().getState().Filmstrip }), readOnly: m2.current, mode: (0, ei.C9)((0, n.R)().getState()), cardId: o2, commentId: l2, host: F2.current, fileYdoc: N2() } }), g2.current?.reset(), H2.current(), h3(), h3 = (0, tb.E)((e11) => _3({ type: "stateRequest", request: e11 })), v3(), v3 = (0, tI.R)((e11) => _3({ type: "sharedUiAction", action: e11 }));
      }, R3 = (e11) => {
        if (e11.source !== a2.current?.contentWindow || e11.data?.type !== tE.W) return;
        let t11 = !!(0, tO.l)();
        if ((0, tO.U)(e11.origin, y2, t11)) {
          if (e11.data.version !== tE.Y) return void console.error("[EditorFrameHost] protocol mismatch", e11.data);
          A3();
        }
      };
      for (let e11 of (window.addEventListener("message", R3), d3.push(() => window.removeEventListener("message", R3)), t_)) {
        let t11 = (t12) => _3({ type: "eventBus", event: e11, payload: JSON.parse(JSON.stringify(t12 ?? null)) });
        ti.T.on(e11, t11), d3.push(() => ti.T.off(e11, t11));
      }
      let T3 = (e11, t11) => {
        t11 !== tE.$ && _3({ type: "yupdate", update: e11 });
      };
      if (i2.on("update", T3), d3.push(() => i2.off("update", T3)), s3) {
        let e11 = ({ added: e12, updated: t11, removed: i3 }, r2) => {
          let n2 = [...e12, ...t11, ...i3].filter((e13) => e13 !== s3.clientID);
          n2.length && "local" !== r2 && _3({ type: "awareness", update: (0, eK.$)(s3, n2) });
        };
        s3.on("update", e11), d3.push(() => s3.off("update", e11));
      }
      let P3 = tM();
      return d3.push((0, n.R)().subscribe(() => {
        let e11 = tM();
        tE.p.some((t11) => e11[t11] !== P3[t11]) && (P3 = e11, _3({ type: "slices", slices: tD(e11) }));
      })), d3.push(eh.h.onChange(() => _3({ type: "flags", flags: tD(eh.h.all()) }))), A3(), window.gammaEditorFrame = { blockedRequests: S3, rejectedOperations: k3, gqlLog: O3 }, () => {
        d3.forEach((e11) => e11()), C3.forEach((e11) => e11.unsubscribe()), u2.current?.close(), u2.current = null, f2.current = false;
      };
    }, [t10, b2, j2, e10, y2, w2]), (0, i.useEffect)(() => {
      v2 && a2.current?.focus();
    }, [v2]), (0, i.useEffect)(() => (0, tC.Q)(() => a2.current?.focus()), []), (0, i.useEffect)(() => {
      let { view: e11 } = t10, i2 = e11.focus;
      return e11.focus = () => a2.current?.focus(), () => {
        e11.focus = i2;
      };
    }, [t10]), (0, i.useEffect)(() => {
      let e11 = false, i2 = new e$.x({ key: tR, filterTransaction: (t11, i3) => {
        if (t11.getMeta(tA) || t11.getMeta("y-sync$") || e11) return true;
        if (t11.docChanged) return !t11.getMeta("appendedTransaction") && !(0, tb.F)(t11);
        if (void 0 !== t11.getMeta(te.j)) {
          let r3;
          e11 = true;
          try {
            r3 = (0, te.p)(i3.apply(t11));
          } finally {
            e11 = false;
          }
          return !(0, tb.h)({ kind: "targeting", snapshot: r3 });
        }
        return !t11.selectionSet || !(0, tb.h)({ kind: "selection", selection: ty(t11.selection), scroll: t11.scrolledIntoView });
      } });
      t10.registerPlugin(i2);
      let r2 = t10.storage.collaborationCursor;
      r2 && (r2.frameOwnsCursor = true);
      let n2 = (0, tb.p)((e12) => {
        let t11 = u2.current;
        return !!t11 && !!f2.current && (t11.postMessage({ type: "editorCommand", command: e12 }), true);
      });
      return () => {
        t10.isDestroyed || t10.unregisterPlugin(tR), r2 && (r2.frameOwnsCursor = false), n2();
      };
    }, [t10]), (0, i.useEffect)(() => {
      let e11 = () => {
        t10.isDestroyed || t10.emit("focus", { editor: t10 });
      };
      return window.addEventListener("blur", e11), window.addEventListener("focus", e11), () => {
        window.removeEventListener("blur", e11), window.removeEventListener("focus", e11);
      };
    }, [t10]), (0, i.useEffect)(() => {
      u2.current?.postMessage({ type: "host", host: T2 });
    }, [T2]), (0, i.useEffect)(() => {
      let e11 = (e12) => u2.current?.postMessage(e12);
      if (e11({ type: "fileYdoc", fileYdoc: N2() }), !P2) return;
      let t11 = (t12, i2) => {
        i2 !== tE.$ && e11({ type: "fileYupdate", update: t12 });
      };
      return P2.on("update", t11), () => P2.off("update", t11);
    }, [P2, D2]), (0, i.useEffect)(() => {
      let e11, i2, r2 = (e12) => u2.current?.postMessage(e12), s3 = "", o3 = (e12 = false) => {
        if (t10.isDestroyed) return;
        let i3 = (0, te.P)(t10.state), n2 = JSON.stringify(i3);
        (e12 || n2 !== s3) && (s3 = n2, r2({ type: "editingMarks", positions: i3 }));
      }, l3 = (t11 = false) => {
        let s4 = (0, n.R)().getState().TipTap.editingProgressByDoc, o4 = U2.current;
        (t11 || s4 !== e11 || o4 !== i2) && (e11 = s4, i2 = o4, r2({ type: "agentProgress", docId: o4, editingProgressByDoc: JSON.parse(JSON.stringify(s4)) }));
      };
      H2.current = () => {
        o3(true), l3(true);
      };
      let d3 = () => {
        let e12 = B2.current;
        e12 && (0, tb.r)(() => (0, te.k)(t10, e12)) && (B2.current = null), o3();
      };
      t10.on("transaction", d3);
      let c3 = (0, n.R)().subscribe(() => l3()), f3 = (0, tv.A)(t10, () => {
        let e12 = G2.current, t11 = a2.current;
        if (!e12 || !t11) return null;
        let i3 = t11.getBoundingClientRect();
        return new DOMRect(i3.x + e12.x, i3.y + e12.y, e12.width, e12.height);
      }), h3 = (0, tv.o)(t10, { show: (e12) => r2({ type: "layoutPreview", preview: JSON.parse(JSON.stringify(e12)) }), hide: () => r2({ type: "layoutPreview", preview: null }) });
      return () => {
        t10.off("transaction", d3), c3(), f3(), h3(), H2.current = () => {
        };
      };
    }, [t10]), (0, i.useEffect)(() => {
      u2.current?.postMessage({ type: "agentProgress", docId: X2, editingProgressByDoc: JSON.parse(JSON.stringify((0, n.R)().getState().TipTap.editingProgressByDoc)) });
    }, [X2]), (0, i.useEffect)(() => {
      u2.current?.postMessage({ type: "readOnly", readOnly: s2 });
    }, [s2]), (0, i.useEffect)(() => tf((e11) => u2.current?.postMessage({ type: "domEvent", event: e11 }), { keys: true, skip: (e11) => e11.target === a2.current || e11 instanceof KeyboardEvent && !((e12) => {
      if ((0, ei.C9)((0, n.R)().getState()) !== ts.f.SLIDE_VIEW || !tT.has(e12.key) || e12.metaKey || e12.ctrlKey || e12.altKey) return false;
      let t11 = e12.target;
      return !(t11 instanceof Element) || !(" " === e12.key && t11.closest("button, a[href]")) && !t11.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="menu"], [role="listbox"], [role="combobox"], [role="dialog"]');
    })(e11) }), []), (0, eL.jsx)(eL.Fragment, { children: (0, eL.jsx)("span", { ref: c2, hidden: true, contentEditable: true, suppressContentEditableWarning: true, "data-editor-frame-key-proxy": true }) });
  }, tz = ({ docId: e10, iframeRef: t10, hidden: r2 }) => {
    let s2 = (0, n.g)(ei.C9) !== ts.f.DOC_VIEW, [o2] = (0, i.useState)(tP), l2 = o2 !== window.location.origin;
    return (0, eL.jsx)("iframe", { ref: t10, title: "Gamma editor", "data-testid": "editor-sandbox-frame", "data-in-editor-focus": "editor", src: `${o2}/editor-frame?docId=${encodeURIComponent(e10)}`, sandbox: `allow-scripts allow-popups allow-forms allow-popups-to-escape-sandbox${l2 ? " allow-same-origin" : ""}`, allow: "fullscreen; clipboard-read; clipboard-write", style: r2 ? { display: "none" } : s2 ? { position: "fixed", inset: 0, width: "100vw", height: "100vh", border: 0, zIndex: tr.f.toolbar - 1, background: "black" } : { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 } });
  }, tN = (e10) => !e10 && !!eh.h.get("editorSandboxFrame");
  e.s(["f", 0, tN], 42292), e.s(["f", 0, (e10) => {
    let t10 = (0, eB.w)(), [s2] = (0, i.useState)(() => {
      let e11 = tN(null !== t10);
      return e11 && (0, tb.N)(true), e11;
    }), [o2] = (0, i.useState)(() => (0, eU.h)(window.location.href));
    (0, i.useEffect)(() => {
      if (s2) return () => (0, tb.N)(false);
    }, [s2]);
    let [l2, a2] = (0, i.useState)(null), { hasInitialized: d2 } = (0, eh.Y)(), c2 = (0, n.g)(r.n), u2 = (0, n.g)(eX.m), f2 = (0, eh.Z)(c2 ?? u2 ?? void 0) && d2, h2 = (0, i.useRef)(null), [p2, g2] = (0, i.useState)(false);
    f2 && !p2 && g2(true);
    let [m2, x2] = (0, i.useState)(false), [j2, b2] = (0, i.useState)(false), v2 = null !== l2;
    (0, i.useEffect)(() => {
      if (!s2 || m2 || !v2) return;
      let e11 = setTimeout(() => {
        console.error("[EditorFrame] frame not ready, using the ordinary editor", { flagsReady: f2 }), (0, tb.N)(false), (0, tb.e)(true), b2(true);
      }, 1e4);
      return () => clearTimeout(e11);
    }, [s2, m2, v2]), (0, i.useEffect)(() => () => (0, tb.e)(false), []);
    let y2 = (0, i.useRef)(e10.onCreate);
    return (y2.current = e10.onCreate, !s2 || j2) ? (0, eL.jsx)(eF.f, { ...e10 }) : (0, eL.jsxs)(eL.Fragment, { children: [(0, eL.jsx)("div", { "aria-hidden": true, inert: true, "data-editor-frame-host-editor": true, style: { position: "fixed", insetInlineStart: 0, top: 0, width: "100%", height: 0, overflow: "clip", visibility: "hidden", pointerEvents: "none" }, children: (0, eL.jsx)(tC.D.Provider, { value: true, children: (0, eL.jsx)(eF.f, { ...e10, onCreate: (e11) => {
      a2(e11), e11.on("destroy", () => a2(null)), y2.current?.(e11);
    } }) }) }), (0, eL.jsx)(tz, { docId: e10.docId, iframeRef: h2, hidden: !!e10.hideForPreview }), l2 && p2 && (0, eL.jsx)(tW, { iframeRef: h2, docId: e10.docId, editor: l2, readOnly: !!e10.readOnly, initialCardId: o2.cardId ?? null, initialCommentId: o2.commentId, onReady: () => x2(true) })] });
  }], 674964);
  var tL = e.i(159859), tF = e.i(256266), tX = e.i(341849);
  let tU = new ef.f();
  e.s(["f", 0, tU], 36252);
  var tB = e.i(428683), tG = e.i(969641), tH = e.i(349904), tV = e.i(676828), t$ = e.i(344233), tK = e.i(306841), tq = e.i(470020), tJ = e.i(891494), tQ = e.i(882255), tY = e.i(935020), tZ = e.i(918228), t0 = e.i(887527), t1 = e.i(892194), t5 = e.i(707065), t8 = e.i(524473), t2 = e.i(541075);
  e.i(828525);
  var t4 = e.i(876533), t3 = e.i(358280), t7 = e.i(113335), t6 = e.i(248606), t9 = e.i(703264), ie = e.i(530824), it = e.i(823995), ii = e.i(434057), ir = e.i(454874), is = e.i(325059);
  e.i(254884);
  var io = e.i(753801), il = e.i(283591), ia = e.i(25747), id = e.i(379457), ic = e.i(103104), iu = e.i(50034), ih = e.i(775274), ip = e.i(44850), ig = e.i(792565), im = e.i(907839), ix = e.i(222625), ij = e.i(971681);
  let ib = { createFirstGamma: false, addCard: false, dragToReorderCards: false, addMedia: false, changeTheme: false, editWithAI: false, tryPresenterView: false, exportPDF: false }, iv = (e10 = "slide") => ({ createFirstGamma: { title: (0, eL.jsx)(t3.O, { id: "cwH_bW", values: { GAMMA_ARTIFACT_PROPER_NOUN: ic.rS } }), detail: (0, eL.jsx)(t3.O, { id: "gPnQTx" }), learnMoreLink: ij.D.CREATE_NEW_GAMMA, webm: "https://static.gamma.app/videos/editor-checklist/v2/CreateNewGamma_c0a1ff03.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/CreateNewGamma_838d509f.mp4" }, addCard: { title: "slide" === e10 ? (0, eL.jsx)(t3.O, { id: "08NngQ" }) : (0, eL.jsx)(t3.O, { id: "2BtpXV" }), detail: "slide" === e10 ? (0, eL.jsx)(t3.O, { id: "O2yina", components: { 0: (0, eL.jsx)(ix.f, {}) } }) : (0, eL.jsx)(t3.O, { id: "ZLVJjz", components: { 0: (0, eL.jsx)(ix.f, {}) } }), webm: "https://static.gamma.app/videos/editor-checklist/v2/AddCard_b581730c.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/AddCard_bafff15e.mp4", maskSelector: '[data-guider-highlight="add-card-button"]' }, dragToReorderCards: { title: "slide" === e10 ? (0, eL.jsx)(t3.O, { id: "mm7NVH" }) : (0, eL.jsx)(t3.O, { id: "9PYHiF" }), detail: "slide" === e10 ? (0, eL.jsx)(t3.O, { id: "2u7g1v" }) : (0, eL.jsx)(t3.O, { id: "W3lFpC" }), webm: "https://static.gamma.app/videos/editor-checklist/v2/DragToReorder_73bf1b69.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/DragToReorder_a5a6c98c.mp4", maskSelector: '[data-guider-highlight="filmstrip-scroller"]', actionBefore: () => {
    t6.f.emit("openFilmStrip", {});
  } }, addMedia: { title: (0, eL.jsx)(t3.O, { id: "upnFWM" }), detail: (0, eL.jsx)(t3.O, { id: "4IBZBD", components: { 0: (0, eL.jsx)(ix.f, {}) } }), learnMoreLink: ij.D.ADD_BLOCKS, webm: "https://static.gamma.app/videos/editor-checklist/v2/AddMedia_a78ee09c.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/AddMedia_85b8aee8.mp4", maskSelector: '[data-guider-highlight="insert-widget"]' }, changeTheme: { title: (0, eL.jsx)(t3.O, { id: "UOE-DR" }), detail: (0, eL.jsx)(t3.O, { id: "MOba58" }), learnMoreLink: ij.D.CHANGE_THEME, webm: "https://static.gamma.app/videos/editor-checklist/v2/ChangeTheme_18381f26.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/ChangeTheme_a7fd3334.mp4", maskSelector: '[data-guider-highlight="toolbar-theme-button"]' }, editWithAI: { title: (0, eL.jsx)(t3.O, { id: "EVnzPs" }), detail: (0, eL.jsx)(t3.O, { id: "t5XFEE" }), learnMoreLink: ij.D.EDIT_WITH_AI, webm: "https://static.gamma.app/videos/editor-checklist/EditWithAI_fba452b9.webm", mp4: "https://static.gamma.app/videos/editor-checklist/EditWithAI_3b8314d6.mp4", maskSelector: '[data-guider-highlight="edit-with-ai-button"]' }, tryPresenterView: { title: (0, eL.jsx)(t3.O, { id: "E3nYWH" }), detail: (0, eL.jsx)(t3.O, { id: "c4vcd2", components: { 0: (0, eL.jsx)(ix.f, {}) } }), learnMoreLink: ij.D.PRESENT_MODE, webm: "https://static.gamma.app/videos/editor-checklist/v2/TryPresenting_44202db8.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/TryPresenting_af27f32c.mp4", maskSelector: '[data-guider-highlight="present-button-group"]' }, exportPDF: { title: (0, eL.jsx)(t3.O, { id: "eW0Hm2" }), detail: (0, eL.jsx)(t3.O, { id: "GZeq1f" }), learnMoreLink: ij.D.EXPORT, webm: "https://static.gamma.app/videos/editor-checklist/v2/ShareAndExport_3b15ca89.webm", mp4: "https://static.gamma.app/videos/editor-checklist/v2/ShareAndExport_41008843.mp4", maskSelector: '[data-guider-highlight="share-button"]', skipCompleteStepOnMaskClick: true } });
  e.s(["P", 0, ib, "U", 0, iv], 876415);
  let iy = iv(), iw = () => {
    let [e10] = (0, ig.j)(im.f.onboardingChecklistSteps, ib), t10 = Object.values(iy).length, i2 = Object.values(e10).filter(Boolean).length;
    return { isChecklistComplete: i2 === t10, progress: i2 / t10 * 100, stepCount: i2, totalSteps: t10 };
  };
  e.s(["f", 0, iw], 953426);
  let iC = "onboardingChecklistWidgetActivator";
  e.s(["O", 0, iC, "z", 0, () => {
    let e10 = (0, n.g)(r.$), t10 = (0, n.g)((0, ip.Z)(e10)), { user: i2, isUserLoading: s2 } = (0, ia.G)(), { progress: o2, stepCount: l2, totalSteps: a2, isChecklistComplete: d2 } = iw(), c2 = (0, t1.W)("gray.700", "gray.200"), u2 = (0, t1.W)("gray.400", "gray.600"), f2 = i2?.settings?.needsEditorOnboarding;
    return t10 || s2 || d2 ? null : (0, eL.jsx)(iu.f, { children: (0, eL.jsx)(tG.f, { onClick: () => {
      t6.f.emit("toggleOpen", { behavior: "toggle" });
    }, width: "fit-content", borderRadius: "full", "data-id": iC, ...f2 || 0 === l2 ? { visibility: "hidden", pointerEvents: "none", px: 0, mx: -3, minW: "0px", maxW: "0px" } : { visibility: "visible", pointerEvents: "auto", px: 4, minW: "150px" }, children: (0, eL.jsxs)(tZ.f, { spacing: 1, w: "100%", children: [(0, eL.jsxs)(tZ.f, { w: "100%", direction: "row", alignItems: "center", justifyContent: "space-between", children: [(0, eL.jsx)(tV.f, { size: "xs", color: c2, children: (0, eL.jsx)(t3.O, { id: "ZDIydz" }) }), (0, eL.jsx)(t0.f, { fontSize: "xxs", color: u2, children: (0, eL.jsx)(t3.O, { id: "sNvodR", values: { 0: String(l2), totalSteps: a2 } }) })] }), (0, eL.jsx)(ih.f, { size: "xs", value: o2, colorScheme: "green", borderRadius: "full" })] }) }) });
  }], 70588);
  let iS = `[data-id="${iC}"]`, ik = ({ editor: e10 }) => {
    let t10 = (0, is.i)(), { setSettings: r2 } = (0, ia.G)(), [s2, o2] = (0, i.useState)(0), l2 = (0, io.a)("editor"), [a2, d2] = (0, i.useState)(false), c2 = (0, n.g)(ei.CM), u2 = (0, i.useMemo)(() => ((e11 = "slide") => [{ heading: (0, eL.jsxs)(eL.Fragment, { children: [(0, eL.jsx)(t3.O, { id: "WywDbS", values: { GAMMA_ARTIFACT_PROPER_NOUN: ic.rS } }), " ", (0, eL.jsx)("span", { role: "img", "aria-label": "party popper", className: "emoji", children: "\u{1F389}" })] }), description: (0, eL.jsx)(t3.O, { id: "qp5_eb", values: { GAMMA_ARTIFACT_PROPER_NOUN: ic.rS } }), cta: (0, eL.jsx)(t3.O, { id: "1K069f" }) }, { heading: (0, eL.jsxs)(eL.Fragment, { children: ["slide" === e11 ? (0, eL.jsx)(t3.O, { id: "wB_Z_k", values: { GAMMA_PROPER_NOUN: ic.Wk } }) : (0, eL.jsx)(t3.O, { id: "qLfmqE", values: { GAMMA_PROPER_NOUN: ic.Wk } }), " ", (0, eL.jsx)("span", { role: "img", "aria-label": "card", className: "emoji", children: "\u{1F0CF}" })] }), description: (0, eL.jsx)(eL.Fragment, { children: "slide" === e11 ? (0, eL.jsx)(t3.O, { id: "M6rPHx" }) : (0, eL.jsx)(t3.O, { id: "3Kl5Rp" }) }), selector: '[data-guider-highlight="card-body"]' }, { heading: (0, eL.jsxs)(eL.Fragment, { children: ["slide" === e11 ? (0, eL.jsx)(t3.O, { id: "WpQhv0" }) : (0, eL.jsx)(t3.O, { id: "cXgOeI" }), " ", (0, eL.jsx)("span", { role: "img", "aria-label": "brick", className: "emoji", children: "\u{1F9F1}" })] }), description: (0, eL.jsx)(eL.Fragment, { children: (0, eL.jsx)(t3.O, { id: "YzLd99", values: { GAMMA_ARTIFACT_PROPER_NOUN: ic.rS } }) }), shouldFocusEditor: true, selector: ".first-block-in-card" }, { heading: (0, eL.jsxs)(eL.Fragment, { children: [(0, eL.jsx)(t3.O, { id: "xL3A5l" }), " ", (0, eL.jsx)("span", { role: "img", "aria-label": "racing flag", className: "emoji", children: "\u{1F3C1}" })] }), description: (0, eL.jsx)(eL.Fragment, { children: (0, eL.jsx)(t3.O, { id: "USbGN7", values: { GAMMA_PROPER_NOUN: ic.Wk } }) }) }])(c2), [c2]), f2 = u2[s2], { rectAttrs: h2 } = (0, ie.f)({ selector: f2.selector }), { rectAttrs: p2 } = (0, ie.f)({ selector: iS }), g2 = f2.selector && h2 || p2;
    (0, i.useEffect)(() => {
      (0, id.F)(iS, 12e4).then(() => {
        l2.scrollTo({ top: 0, behavior: "smooth" }).then(() => {
          requestAnimationFrame(() => {
            (0, t9.f)(T.o.ONBOARDING_WELCOME_TOUR_STARTED), d2(true);
          });
        });
      }).catch(() => {
      });
    }, []);
    let m2 = (0, i.useCallback)(() => {
      (0, t9.f)(T.o.ONBOARDING_WELCOME_TOUR_STEP_COMPLETED, { step: s2 + 1 }), o2(s2 + 1);
    }, [s2]);
    (0, i.useEffect)(() => {
      f2.shouldFocusEditor && e10?.commands.focusDelayed();
    }, [s2, e10, f2.shouldFocusEditor]);
    let x2 = (0, i.useCallback)(() => {
      (0, t9.f)(T.o.ONBOARDING_WELCOME_TOUR_STEP_COMPLETED, { step: s2 + 1 }), d2(false), r2?.({ remove: ["needsEditorOnboarding"] }), t6.f.emit("toggleOpen", { behavior: "open" });
    }, [r2, s2]), j2 = (0, i.useCallback)(() => {
      o2(s2 - 1);
    }, [s2]), b2 = (0, il.N)();
    return !a2 || (0, tF.r)() || !g2 ? null : (0, eL.jsxs)(tY.f, { children: [(0, eL.jsx)(t5.B, { styles: { "[data-editor-toolbar] button": { pointerEvents: "none" } } }), (0, eL.jsx)(t4.f, { isDark: b2, children: (0, eL.jsxs)(tK.f, { isOpen: true, lazyBehavior: "unmount", closeOnBlur: false, isLazy: true, gutter: 8, preventOverflow: true, boundary: "clippingParents", placement: f2.selector && h2 ? "start-start" : "top", modifiers: [{ name: "detectOverflow", phase: "beforeWrite", requiresIfExists: ["offset"], enabled: true, fn: ({ state: e11 }) => {
      if (!f2.selector) return e11.styles.popper = { ...e11.styles.popper, left: t10 ? `${ir.R}` : `-${ir.R}` }, e11;
      let i2 = (0, t7.f)(e11, { boundary: "clippingParents" }), r3 = i2.top > 0 || i2.bottom > 0 || i2.left > 0 || i2.right > 0, n2 = e11.elements.popper.getBoundingClientRect();
      return f2.selector && p2?.top && r3 && (e11.styles.popper = { ...e11.styles.popper, right: t10 ? "auto" : "0px", top: "-8px", left: t10 ? "0px" : "auto", bottom: "auto", transform: `translate3d(0px, ${p2.top - n2.height}px, 0px)`, insetInlineEnd: ir.R }), e11;
    } }], children: [(0, eL.jsx)(tq.f, { children: (0, eL.jsx)(tB.f, { position: "absolute", pointerEvents: "none", top: `${g2?.top}px`, left: `${g2?.left}px`, width: `${g2?.width}px`, height: `${g2?.height}px` }) }), (0, eL.jsx)(tY.f, { children: (0, eL.jsx)(iO, { step: f2, onNextClick: m2, onBackClick: j2, onCompleteClick: x2, stepIndex: s2, stepCount: u2.length }, s2) })] }) }), (0, eL.jsx)(ii.f, { selector: f2.selector, rectAttrs: h2 || null, onClickTargetElement: () => {
    } })] });
  }, iO = ({ step: e10, onNextClick: t10, onBackClick: i2, onCompleteClick: r2, stepIndex: n2, stepCount: s2 }) => {
    let o2 = (0, is.i)(), l2 = o2 ? t8.eI : t8.t6, a2 = o2 ? t8.t6 : t8.eI, d2 = (0, il.N)(), c2 = (0, it.f)(d2), u2 = (0, t1.W)("gray.500", "gray.400"), f2 = (0, t1.W)("gray.300", "gray.600");
    return (0, eL.jsx)(tQ.f, { "data-id": "tour-popover-content", shadow: "2xl", w: "400px", border: "1px solid var(--chakra-colors-gray-200)", className: "tour-popover", ...c2, children: (0, eL.jsx)(tJ.f, { children: (0, eL.jsxs)(tZ.f, { p: 2, pt: 4, spacing: 6, children: [n2 !== s2 - 1 && (0, eL.jsx)(t0.f, { fontSize: "sm", color: f2, fontWeight: "bold", mt: -2, children: (0, eL.jsx)(t3.O, { id: "RfkEBH", values: { 0: n2 + 1, 1: s2 - 1 } }) }), (0, eL.jsxs)(tZ.f, { spacing: 2, children: [(0, eL.jsx)(tB.f, { display: "inline", alignItems: "center", children: (0, eL.jsx)(tV.f, { display: "inline", size: "md", mb: 2, textAlign: "start", lineHeight: "1", children: e10.heading }) }), (0, eL.jsx)(t0.f, { fontSize: "md", children: e10.description }), e10.helperText && (0, eL.jsx)(t0.f, { fontSize: "sm", color: u2, children: e10.helperText })] }), 0 === n2 ? (0, eL.jsx)(tH.V, { children: (0, eL.jsx)(tG.f, { w: "fit-content", variant: "solid", onClick: t10, children: (0, eL.jsx)(t3.O, { id: "1K069f" }) }) }) : n2 === s2 - 1 ? (0, eL.jsx)(tH.V, { children: (0, eL.jsx)(tG.f, { onClick: r2, w: "fit-content", variant: "solid", children: (0, eL.jsx)(t3.O, { id: "O1h2Xs" }) }) }) : (0, eL.jsxs)(tZ.f, { w: "100%", alignItems: "center", justifyContent: "space-between", direction: "row", children: [(0, eL.jsx)(t$.f, { size: "md", variant: "plain", px: 6, colorScheme: "blackAlpha", onClick: i2, "aria-label": W.X._({ id: "iH8pgl" }), icon: (0, eL.jsx)(t2.f, { icon: a2 }) }), (0, eL.jsx)(t$.f, { px: 6, size: "md", variant: "solid", onClick: t10, "aria-label": W.X._({ id: "hXzOVo" }), icon: (0, eL.jsx)(t2.f, { icon: l2 }) })] })] }) }) });
  };
  e.s(["f", 0, ({ editor: e10 }) => {
    let t10, [r2, n2] = (0, i.useState)("off"), { hasInitialized: s2 } = (0, eh.Y)(), o2 = s2 && ("tour" === r2 || "aiGenerate" === r2) && !eJ.S.IS_USER_TESTING_SESSION;
    return ((0, i.useEffect)(() => {
      if (!eJ.S.IS_USER_TESTING_SESSION) return tU.on("triggerOnboarding", ({ reason: e11 }) => {
        (0, tF.r)() || n2(e11);
      });
    }, []), t10 = "true" === (0, eU.X)()[tX.f], (0, tL.R)(tX.f), (0, i.useEffect)(() => {
      t10 && tU.emit("triggerOnboarding", { reason: "tour" });
    }, [t10]), o2) ? (0, eL.jsx)(ik, { editor: e10 }) : null;
  }], 528193);
  var iE = e.i(555145), iI = e.i(427001), i_ = e.i(382167), iA = e.i(835971), iR = e.i(916171), iT = e.i(584710), iP = e.i(812529);
  let iD = () => {
    let e10 = (0, t1.W)("gray.600", "gray.400");
    return (0, eL.jsxs)(iE.f, { spacing: 1, fontSize: "xs", color: e10, children: [(0, eL.jsx)(t2.f, { icon: t8.wP, size: "xs" }), (0, eL.jsx)(t0.f, { fontSize: "xs", children: (0, eL.jsx)(t3.O, { id: "ko46r6" }) })] });
  }, iM = ({ href: e10 }) => {
    let t10 = (0, t1.W)("blue.600", "blue.400");
    return (0, eL.jsxs)(i_.f, { href: e10, isExternal: true, fontSize: "xs", fontWeight: 500, color: t10, display: "inline-flex", alignItems: "center", gap: 1, children: [(0, eL.jsx)(t3.O, { id: "zwWKhA" }), (0, eL.jsx)(iI.f, { as: t2.f, icon: t8.MR, boxSize: 2.5 })] });
  }, iW = { mp4: "https://static.gamma.app/videos/launch-2026-03/Editor_Infographics_d08f6d7c.mp4", webm: "https://static.gamma.app/videos/launch-2026-03/Editor_Infographics_6554dbb5.webm" }, iz = { mp4: "https://static.gamma.app/videos/launch-2026-03/Editor_Graphy_6d37266b.mp4", webm: "https://static.gamma.app/videos/launch-2026-03/Editor_Graphy_2d834b03.webm" }, iN = { mp4: "https://static.gamma.app/videos/launch-2026-03/Editor_MPG_86f17636.mp4", webm: "https://static.gamma.app/videos/launch-2026-03/Editor_MPG_1e2d87b1.webm" }, iL = [{ key: "makeAiInfographics", selector: '[data-guider-highlight="insert-widget-images"]', component: (e10) => (0, eL.jsxs)(iA.f, { ...e10, header: (0, eL.jsx)(t3.O, { id: "s_AaRn" }), video: iW, children: [(0, eL.jsx)(t0.f, { fontSize: "sm", children: (0, eL.jsx)(t3.O, { id: "tfzEl_" }) }), (0, eL.jsx)(iD, {}), (0, eL.jsx)(iM, { href: ij.D.INFOGRAPHICS })] }) }, { key: "powerfulSmartCharts", selector: '[data-guider-highlight="insert-widget-charts"]', component: (e10) => (0, eL.jsxs)(iA.f, { ...e10, header: (0, eL.jsx)(t3.O, { id: "7x9pna" }), video: iz, children: [(0, eL.jsx)(t0.f, { fontSize: "sm", children: (0, eL.jsx)(t3.O, { id: "tVKR70" }) }), (0, eL.jsx)(iM, { href: ij.D.CHARTS_AND_DIAGRAMS })] }) }, { key: "multiPageGammas", selector: '[data-guider-highlight="doc-title-breadcrumb"]', component: (e10) => (0, eL.jsxs)(iA.f, { ...e10, header: (0, eL.jsx)(t3.O, { id: "InSPgY", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: ic.H0 } }), video: iN, children: [(0, eL.jsx)(t0.f, { fontSize: "sm", children: (0, eL.jsx)(t3.O, { id: "GcvWTi", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: ic.H0 } }) }), (0, eL.jsx)(iM, { href: ij.D.MULTI_PAGE_GAMMAS })] }) }], iF = (0, i.memo)(function() {
    let [e10, t10] = (0, i.useState)(false);
    (0, i.useEffect)(() => t6.f.on("isInOnboardingChecklist", t10), []);
    let { user: r2, isUserLoading: n2 } = (0, ia.G)(), s2 = (0, R.S)("announcementMarch2026"), o2 = (0, R.S)("aiInfographics"), l2 = (0, R.S)("multipageEditor"), a2 = !e10 && r2?.settings?.needsEditorOnboarding !== true && s2 && o2 && l2, d2 = (0, il.N)(), { isVisible: c2, onDismiss: u2, onAction: f2 } = (0, iP.f)({ guideKey: iT.M.march_2026_editor_tour, location: "main_ui_popup", isLoading: n2, isEligible: a2 });
    return c2 ? (0, eL.jsx)(iR.f, { steps: iL, isDark: d2, onComplete: () => {
      f2();
    }, onDismiss: u2 }) : null;
  });
  e.s(["f", 0, iF], 807948);
  var iX = e.i(613616), iU = e.i(977790), iB = e.i(896620);
  e.s(["o", 0, 48, "v", 0, ({ onRestore: e10, onClose: t10, isDark: r2 = false }) => {
    let { _: n2 } = (0, t3.z)(), [s2, o2] = (0, i.useState)(false), [l2, a2] = (0, i.useState)(true), d2 = e10 && (0, eL.jsx)(tG.f, { size: "sm", variant: "secondary", leftIcon: (0, eL.jsx)(t2.f, { icon: t8.a7 }), isLoading: s2, onClick: () => {
      a2(false), o2(true), e10().finally(t10);
    }, "data-testid": "gamma5-converted-bar-restore", children: (0, eL.jsx)(t3.O, { id: "yVhmNe" }) });
    return (0, eL.jsx)(t4.f, { isDark: r2, force: true, children: (0, eL.jsxs)(iX.f, { minH: "48px", px: 6, py: 1, gap: 3, align: "center", bg: r2 ? "elevation.2" : "white", borderBottomWidth: "1px", borderColor: r2 ? "gray.700" : "gray.200", "data-testid": "gamma5-converted-bar", children: [(0, eL.jsx)(tB.f, { flex: "1 1 0" }), (0, eL.jsxs)(iX.f, { minW: 0, gap: 2, align: "center", children: [(0, eL.jsx)(tB.f, { color: r2 ? "green.300" : "green.500", fontSize: "md", children: (0, eL.jsx)(t2.f, { icon: t8.BV }) }), (0, eL.jsxs)(t0.f, { fontSize: "sm", lineHeight: "short", color: r2 ? "gray.400" : "gray.600", children: [(0, eL.jsx)(t0.f, { as: "span", fontWeight: "semibold", color: r2 ? "whiteAlpha.900" : "gray.900", children: (0, eL.jsx)(t3.O, { id: "aUmMy3", values: { GAMMA_5_PROPER_NOUN: ic.xa } }) }), " ", e10 ? (0, eL.jsx)(t3.O, { id: "JATrfp" }) : (0, eL.jsx)(t3.O, { id: "bVe5-S" })] })] }), (0, eL.jsxs)(iX.f, { flex: "1 1 0", justify: "flex-end", children: [d2 && (0, eL.jsxs)(tK.f, { isOpen: l2 && !s2, onClose: () => a2(false), placement: "bottom-end", autoFocus: false, closeOnBlur: false, children: [(0, eL.jsx)(tq.f, { children: (0, eL.jsx)(tB.f, { flexShrink: 0, children: (0, eL.jsx)(iB.f, { isDisabled: l2, placement: "bottom", label: (0, eL.jsx)(t3.O, { id: "Unlgt8", values: { GAMMA_5_PROPER_NOUN: ic.xa } }), children: d2 }) }) }), (0, eL.jsxs)(tQ.f, { w: "308px", bg: "gray.900", color: "white", borderWidth: 0, borderRadius: "lg", boxShadow: "xl", "data-testid": "gamma5-converted-bar-callout", children: [(0, eL.jsx)(iU.f, { bg: "gray.900", boxShadow: "none" }), (0, eL.jsxs)(tJ.f, { p: 4, children: [(0, eL.jsx)(t0.f, { fontSize: "sm", fontWeight: "semibold", mb: 1, children: (0, eL.jsx)(t3.O, { id: "g6wldv" }) }), (0, eL.jsx)(t0.f, { fontSize: "sm", color: "whiteAlpha.800", children: (0, eL.jsx)(t3.O, { id: "JW7XY7", values: { GAMMA_ARTIFACT_PROPER_NOUN: ic.rS, GAMMA_5_PROPER_NOUN: ic.xa } }) }), (0, eL.jsx)(iX.f, { justify: "flex-end", mt: 3, children: (0, eL.jsx)(tG.f, { size: "xs", variant: "plain", onClick: () => a2(false), "data-testid": "gamma5-converted-bar-callout-dismiss", children: (0, eL.jsx)(t3.O, { id: "76gPWk" }) }) })] })] })] }), !d2 && (0, eL.jsx)(t$.f, { size: "sm", variant: "ghost", icon: (0, eL.jsx)(t2.f, { icon: t8.gP }), "aria-label": n2({ id: "1QfxQT" }), onClick: t10, "data-testid": "gamma5-converted-bar-dismiss" })] })] }) });
  }], 707135);
  var iG = e.i(79657), iH = e.i(353865);
  let iV = (e10) => new Promise((t10) => setTimeout(t10, e10)), i$ = (e10) => {
    let t10 = e10.view.dom, i2 = true;
    return e10.state.doc.descendants((e11) => !!i2 && (!(0, iH.U)(e11) || (i2 = !!t10.querySelector(`[data-card-id="${e11.attrs.id}"] .gml-card__canvas`), false))), i2;
  }, iK = (e10) => {
    let t10 = (0, eu.l)(e10.state.doc);
    return t10.canvasCards && t10.convertFitPending;
  };
  e.s(["f", 0, (e10) => {
    (0, i.useEffect)(() => {
      if (!e10) return;
      let t10 = false, i2 = false, r2 = false, s2 = async () => {
        i2 = true;
        let r3 = Date.now(), s3 = (0, n.R)();
        s3.dispatch((0, ei.HC)({ suspended: true }));
        try {
          for (; !t10 && !e10.isDestroyed && !i$(e10) && Date.now() - r3 < 3e4; ) await iV(250);
          for (let i3 = 0; i3 < 4 && !t10; i3++) {
            if (e10.isDestroyed || !iK(e10)) return;
            let t11 = e10.state.doc;
            if (await (0, iG.f)({ editor: e10, store: s3 }), e10.isDestroyed || e10.state.doc.eq(t11)) break;
          }
          !t10 && !e10.isDestroyed && iK(e10) && ((e11) => {
            let { state: t11, view: i3 } = e11, r4 = t11.doc.firstChild;
            r4 && i3.dispatch(t11.tr.setNodeMarkup(0, void 0, { ...r4.attrs, docFlags: (0, eu.m)({ ...r4.attrs.docFlags, convertFitPending: false }) }).setMeta("addToHistory", false));
          })(e10);
        } finally {
          s3.dispatch((0, ei.HC)({ suspended: false })), i2 = false;
        }
      }, o2 = () => {
        if (!t10 && !i2 && !e10.isDestroyed && !r2) {
          if ((e10.state.doc.firstChild?.childCount ?? 0) > 0 && !(0, eu.l)(e10.state.doc).canvasCards) {
            r2 = true;
            return;
          }
          e10.isEditable && iK(e10) && s2();
        }
      };
      return e10.on("transaction", o2), e10.on("update", o2), o2(), () => {
        t10 = true, e10.off("transaction", o2), e10.off("update", o2);
      };
    }, [e10]);
  }], 81845);
  var iq = e.i(430378), iJ = e.i(180430), iQ = e.i(609589), iY = e.i(739256);
  let iZ = async (e10, t10) => {
    for (let i2 of e10) {
      let e11 = await t10(i2);
      if (e11?.default && !(0, eu.q)(e11.default)) return { id: i2, content: e11 };
    }
    return null;
  };
  class i0 extends Error {
    constructor() {
      super("File has more than one page");
    }
  }
  let i1 = async (e10, t10, { fileId: i2, docId: r2, inheritedThemeId: n2 }) => {
    let s2, { data: o2 } = await e10.query({ query: I.Sb, variables: { id: i2 }, fetchPolicy: "network-only", returnPartialData: false }), l2 = o2?.file?.pages;
    if (!l2) throw Error("Couldn't check the file's pages");
    if (1 !== l2.filter((e11) => !e11.archived).length) throw new i0();
    let a2 = async (t11) => {
      let i3 = await e10.query({ query: I.ei, variables: { snapshotId: t11 }, returnPartialData: false });
      return i3.data?.snapshot?.content ?? null;
    }, d2 = null;
    for (let t11 = 0; t11 < 10 && !d2; t11++) {
      let { data: t12 } = await e10.query({ query: I.eM, variables: { docId: r2, first: 10, after: s2 }, fetchPolicy: "network-only", returnPartialData: false });
      if (d2 = await iZ((t12?.snapshots?.edges ?? []).map((e11) => e11.node.id), a2), !t12?.snapshots?.pageInfo.hasNextPage) break;
      s2 = t12.snapshots.pageInfo.endCursor;
    }
    if (!d2) throw Error("No Classic snapshot to restore");
    let c2 = await (0, iQ.W)(r2), u2 = c2.ok ? await c2.json().catch(() => null) : null;
    if (!u2 || false === u2.loaded || u2.saveFailed) throw Error("Couldn't save the page before the restore");
    if (t10.isDestroyed) throw Error("Editor closed before the restore");
    return (0, iY.f)(t10, d2.content), { themeRestored: await (n2 ? e10.mutate({ mutation: I.jK, variables: { id: i2, themeId: n2 } }).then((e11) => !!e11.data?.updateFile) : e10.mutate({ mutation: I.jm, variables: { input: { fileId: i2, snapshotId: d2.id } } }).then((e11) => e11.data?.restoreThemeFromSnapshot === true)).catch(() => false) };
  };
  var i5 = e.i(669632);
  e.s(["f", 0, (e10, r2, n2) => {
    let [s2, o2] = (0, i.useState)(null), l2 = (0, R.S)("templateUpgradeButton"), a2 = (0, t.f)(), d2 = (0, M.f)(), c2 = (0, i.useRef)(void 0);
    return (0, i.useEffect)(() => {
      if (!l2 || !r2) return;
      let e11 = `gamma5-converted:${r2}`;
      return (0, i5.t)(r2) && (a2({ id: e11, position: "top", duration: null, render: () => (0, eL.jsx)(iJ.f, {}) }), c2.current = setTimeout(() => a2.close(e11), 6e4)), () => {
        clearTimeout(c2.current), a2.close(e11), o2(null);
      };
    }, [l2, r2, a2]), (0, i.useEffect)(() => {
      if (!l2 || !e10 || !r2 || !n2) return;
      let t10 = `gamma5-converted:${r2}`, i2 = () => {
        if (n2.isDestroyed || !(0, eu.T)(n2.state.doc)) return;
        n2.off("transaction", i2), clearTimeout(c2.current);
        let s3 = (0, i5.i)(r2);
        if (a2.close(t10), !s3 || s3.fileId !== e10) return;
        let l3 = s3.canRestore && n2.isEditable, u2 = (t11, i3) => iq.f.track(t11, { surface: s3.surface, file_id: e10, ...i3 });
        l3 && u2(T.o.GAMMA5_REBUILD_RESTORE_VIEW), o2({ onRestore: l3 ? () => (u2(T.o.GAMMA5_REBUILD_RESTORE_CLICK, { ms_since_convert: Date.now() - s3.convertedAt }), i1(d2, n2, { fileId: e10, docId: r2, inheritedThemeId: s3.inheritedThemeId }).then(({ themeRestored: e11 }) => {
          u2(T.o.GAMMA5_REBUILD_RESTORE_COMPLETE, { theme_restored: e11 }), e11 ? a2({ title: W.X._({ id: "XDrVlK" }), status: "success", duration: 5e3, isClosable: true }) : a2({ title: W.X._({ id: "NvIXAw" }), description: W.X._({ id: "qHW3Vl" }), status: "warning", duration: null, isClosable: true });
        }).catch((e11) => {
          console.error("[restoreClassicAfterConversion] failed", e11);
          let t11 = e11 instanceof i0;
          u2(T.o.GAMMA5_REBUILD_RESTORE_FAIL, { reason: t11 ? "multi_page" : "error", error_message: e11 instanceof Error ? e11.message : String(e11) }), a2({ title: W.X._({ id: "PsNMnD" }), description: t11 ? W.X._({ id: "88yXPm", values: { GAMMA_ARTIFACT_PROPER_NOUN: ic.rS } }) : W.X._({ id: "yEO8sT" }), status: "error", isClosable: true });
        })) : void 0, onClose: () => o2(null) });
      };
      return n2.on("transaction", i2), i2(), () => {
        n2.off("transaction", i2);
      };
    }, [l2, e10, r2, n2, d2, a2]), s2;
  }], 779648);
}, 378003, (e, t, i) => {
  let r, n, s, o, l, a, d, c, u, f, h, p;
  r = { addButton: ".cell-add-control", resizeBar: ":is(.cell-resize-control, .inner-row-column-control)", dragHandle: ".drag-handle:not(.cell-edge-control)", escapedCellFrame: "[data-grid-escaped-frame-visible]", visibleCellHandle: "[data-grid-escaped-handle]", gridHover: "[data-grid-hover]", cellSelected: ".gml-grid-cell-frame.is-focused", dropCue: "[data-grid-drop-cue]", swapHoverPreview: '[data-testid="swap-hover-preview"]', dropCursor: ".ProseMirror-dropcursor", reflowGap: "[data-block-reflow-gap]", alignmentGuide: "[data-grid-alignment-guide]", marqueeBand: ".gml-marquee-band", modeBadge: "[data-drag-intent-badge]", backgroundOverlayButton: '[data-testid$="-background-image-menu"]', backgroundOverlayRow: '[data-testid="card-overlay-row"]' }, n = (e2) => {
    let t2 = e2.getBoundingClientRect();
    return [Math.round(t2.x), Math.round(t2.y), Math.round(t2.width), Math.round(t2.height)];
  }, s = (e2) => {
    if (!e2) return "-";
    let t2 = [...e2.classList].join(".");
    return `${e2.tagName.toLowerCase()}${t2 ? `.${t2}` : ""}`.slice(0, 60);
  }, o = (e2, t2) => ({ color: e2[`${t2}Color`], style: e2[`${t2}Style`], width: e2[`${t2}Width`] }), l = null, a = null, d = 0, c = 0, u = "", f = [], h = [], p = [], window.__pointerObserver = { CHROME_SELECTORS: r, observeFrame: ({ t: e2, x: t2, y: i2, buttons: g, frameMs: m, nowMs: x }) => {
    let j, b, v, y, w, C = document.elementFromPoint(t2, i2), S = {}, k = {}, O = {};
    for (let e3 of Object.keys(r)) {
      let t3 = [...document.querySelectorAll(r[e3])];
      t3.length && (S[e3] = t3, k[e3] = t3.length, O[e3] = t3.filter((e4) => {
        let t4 = getComputedStyle(e4);
        if ("hidden" === t4.visibility || "none" === t4.display || 0 === Number(t4.opacity)) return false;
        let i3 = e4.getBoundingClientRect();
        return i3.width > 0 && i3.height > 0 && i3.bottom > 0 && i3.top < innerHeight;
      }).length);
    }
    let E = Object.keys(k).map((e3) => `${e3}:${k[e3]}`).join("|"), I = x ?? performance.now(), _ = Object.values(O).reduce((e3, t3) => e3 + t3, 0);
    if (E !== u || _ <= 12 || I - c >= 200) {
      let e3;
      f = ((e4, t3, i3) => {
        let r2 = [];
        for (let s2 of Object.keys(i3)) {
          let o2 = 0;
          for (let l2 of i3[s2]) {
            if (o2 >= 6) break;
            let i4 = getComputedStyle(l2);
            if ("hidden" === i4.visibility || "none" === i4.display || 0 === Number(i4.opacity)) continue;
            o2++;
            let a2 = n(l2), d2 = l2.getAttribute?.("data-grid-handle") ?? null, c2 = "grid" === d2 ? l2.closest(".gml-grid") : l2.closest(".gml-grid-cell-frame"), u2 = c2 ? n(c2) : null, f2 = l2.closest(".gml-grid-cell-frame"), h2 = f2 ? n(f2) : null, p2 = null;
            if (h2) {
              let e5 = a2[0] + a2[2] / 2, t4 = a2[1] + a2[3] / 2;
              p2 = Math.round(Math.min(e5 - h2[0], h2[0] + h2[2] - e5, t4 - h2[1], h2[1] + h2[3] - t4));
            }
            r2.push({ kind: s2, ownerKind: d2, ownerBox: u2, box: a2, cellBox: h2, insetFromCellEdge: p2, underPointer: e4 >= a2[0] && e4 <= a2[0] + a2[2] && t3 >= a2[1] && t3 <= a2[1] + a2[3] });
          }
        }
        return r2;
      })(t2, i2, S), h = [...(C?.closest?.(".card-wrapper")?.querySelector(".gml-card__canvas") ?? document).querySelectorAll(".gml-grid")].slice(0, 12).map((e4) => n(e4)), p = (e3 = [...document.querySelectorAll(".gml-grid")]).filter((e4) => e4.hasAttribute("data-editable") && e4.hasAttribute("data-grid-speaks")).slice(0, 12).map((t3) => ({ index: e3.indexOf(t3), box: n(t3), nested: !!t3.parentElement?.closest(".gml-grid"), depth: ((e4) => {
        let t4 = 0, i3 = e4.parentElement?.closest(".gml-grid");
        for (; i3; ) t4++, i3 = i3.parentElement?.closest(".gml-grid");
        return t4;
      })(t3) })), c = I, u = E;
    }
    let A = document.querySelectorAll(".gml-card__canvas"), R = C?.closest?.(".card-wrapper")?.querySelector(".gml-card__canvas") ?? A[0], T = R && Number(getComputedStyle(R).getPropertyValue("--gml-canvas-zoom")) || 1, P = R ? { index: [...A].indexOf(R), box: n(R) } : null, D = (() => {
      try {
        return window.gammaEditorCore?.state;
      } catch {
        return;
      }
    })(), M = ((e3) => {
      let t3 = e3?.selection;
      if (!t3) return { selection: "unknown", selFrom: null, selTo: null, selPath: [] };
      let i3 = t3.constructor?.name ?? "unknown", r2 = t3.node?.type?.name, n2 = [];
      try {
        let e4 = t3.$from;
        if (e4) for (let t4 = 1; t4 <= e4.depth; t4++) n2.push(e4.node(t4).type.name);
      } catch {
      }
      return { selection: r2 ? `${i3}:${r2}` : i3, selFrom: t3.from ?? null, selTo: t3.to ?? null, selPath: n2 };
    })(D);
    return { t: e2, x: t2, y: i2, cursor: C ? getComputedStyle(C).cursor : "none", el: s(C), onControl: !!C?.closest?.(".cell-edge-control"), overCard: !!C?.closest?.(".card-wrapper"), hoverBlock: ((e3, t3) => {
      try {
        if (!e3) return null;
        let i3 = e3.plugins?.find?.((e4) => 0 === String(e4.key).indexOf("BlockHoverKey")), r2 = i3?.getState?.(e3), n2 = r2?.getHoverAbsPos ? r2.getHoverAbsPos(e3) : null;
        if (null == n2) return null;
        let s2 = e3.doc.nodeAt(n2);
        if (!s2) return null;
        if (n2 !== l || t3 - d >= 200) {
          l = n2, d = t3, a = null;
          let e4 = window.gammaEditorCore?.view?.nodeDOM?.(n2);
          if (e4 && e4.getBoundingClientRect) {
            let t4 = e4.getBoundingClientRect();
            a = [Math.round(t4.x), Math.round(t4.y), Math.round(t4.width), Math.round(t4.height)];
          }
        }
        return { pos: n2, type: s2.type.name, box: a };
      } catch {
        return null;
      }
    })(D, I), surface: ((e3, t3) => {
      let i3 = window.__gmlPointerSurface;
      if ("function" != typeof i3) return null;
      try {
        let r2 = i3(e3, t3);
        return r2 ? { kind: r2.kind, reason: r2.reason ?? null } : null;
      } catch {
        return null;
      }
    })(t2, i2), chrome: k, chromeVisible: O, buttons: g, zoom: T, cardCanvas: P, selection: M.selection, selFrom: M.selFrom, selTo: M.selTo, selPath: M.selPath, docSize: D?.doc?.nodeSize ?? 0, structure: ((e3) => {
      let t3 = e3?.doc;
      if (!t3) return "";
      let i3 = (e4) => {
        let t4 = e4.attrs?.options?.direction === "vertical" || e4.attrs?.direction === "vertical" ? "V" : "H", r3 = [];
        return e4.forEach((e5) => {
          let t5 = [];
          e5.forEach((e6) => {
            "grid" === e6.type.name && t5.push(i3(e6));
          }), r3.push(t5.length ? t5.join("") : JSON.stringify((e5.textContent ?? "").trim().slice(0, 12)));
        }), `${t4}[${r3.join(",")}]`;
      }, r2 = [];
      try {
        return t3.descendants((e4) => "grid" !== e4.type.name || (r2.push(i3(e4)), false)), r2.join(" ").slice(0, 400);
      } catch {
        return "";
      }
    })(D), dropCue: (() => {
      let e3 = document.querySelector("[data-grid-drop-cue]");
      if (!e3) return null;
      let t3 = e3.getBoundingClientRect();
      return { kind: e3.getAttribute("data-grid-drop-cue") ?? "none", box: [Math.round(t3.x), Math.round(t3.y), Math.round(t3.width), Math.round(t3.height)] };
    })(), modeBadges: (j = [...document.querySelectorAll("[data-drag-intent-badge]")].filter((e3) => "none" !== e3.style.display)).length ? j.map((e3) => ({ intent: e3.getAttribute("data-drag-intent-badge") || null, box: n(e3) })) : null, dropZones: (() => {
      let e3 = document.getElementById("gml-drop-zone-debug-layer");
      if (!e3) return null;
      let t3 = [], i3 = [], r2 = [];
      for (let s2 of e3.children) {
        let e4 = s2.textContent;
        if (e4) {
          t3.push(e4);
          continue;
        }
        let o2 = s2.style.background || "";
        /34[, ]+197[, ]+94/.test(o2) ? i3.push({ box: n(s2), chosen: /0?\.28/.test(o2) }) : /148[, ]+163[, ]+184/.test(s2.style.outline || "") && r2.push(n(s2));
      }
      return { labels: t3, regions: i3, cells: r2 };
    })(), dragSession: window.__activeEditorDragSession ?? null, dropVerdict: window.__activeEditorDropVerdict ?? null, frameMs: m, chromeBoxes: f, gridBoxes: h, gridPaintBoxes: p, paintOwner: ((e3) => {
      let t3 = document.querySelector(".gml-grid[data-grid-paint-owner]");
      if (!t3) return null;
      let i3 = [...document.querySelectorAll(".gml-grid")].indexOf(t3);
      return e3.find((e4) => e4.index === i3) ?? { index: i3, box: n(t3), nested: !!t3.parentElement?.closest(".gml-grid"), depth: 0 };
    })(p), paintContext: (() => {
      let e3 = document.querySelector(".gml-grid-cell-frame[data-grid-paint-rim-delegate]");
      if (!e3) return null;
      let t3 = e3.querySelector(":scope > .gml-grid-cell__edge-chrome");
      return { box: n(e3), frameBox: t3 ? n(t3) : null, seamEdges: e3.getAttribute("data-seam-edges") ?? "" };
    })(), paintState: (v = (b = [...document.querySelectorAll(".gml-grid")]).filter((e3) => e3.hasAttribute("data-grid-paint-owner") || e3.hasAttribute("data-grid-paint-cells") || e3.hasAttribute("data-grid-paint-rim") || e3.hasAttribute("data-grid-paint-grid-handle")).map((e3) => ({ index: b.indexOf(e3), box: n(e3), owner: e3.hasAttribute("data-grid-paint-owner"), cells: e3.hasAttribute("data-grid-paint-cells"), rim: e3.hasAttribute("data-grid-paint-rim"), gridHandle: e3.hasAttribute("data-grid-paint-grid-handle") })), y = [...document.querySelectorAll(".gml-grid-cell-frame")].filter((e3) => e3.hasAttribute("data-grid-paint-rim-delegate") || e3.hasAttribute("data-grid-paint-cell-handle")).map((e3) => ({ box: n(e3), rimDelegate: e3.hasAttribute("data-grid-paint-rim-delegate"), cellHandle: e3.hasAttribute("data-grid-paint-cell-handle"), seamEdges: e3.getAttribute("data-seam-edges") ?? "" })), w = b.filter((e3) => e3.hasAttribute("data-editable") && (e3.hasAttribute("data-grid-paint-owner") || e3.hasAttribute("data-grid-paint-cells") || e3.hasAttribute("data-grid-paint-rim") || e3.hasAttribute("data-grid-paint-grid-handle") || e3.classList.contains("gml-grid-hover") || e3.classList.contains("is-focused") || e3.classList.contains("ProseMirror-selectednode") || e3.matches(":hover"))).slice(0, 8).map((e3) => {
      let t3 = [...e3.querySelectorAll(":scope > .gml-grid__content > .gml-grid-cell-frame")], i3 = t3.reduce((e4, t4) => {
        let i4 = t4.querySelector(":scope > .gml-grid-cell__seam");
        if (!i4) return e4;
        let r2 = getComputedStyle(i4);
        return e4 + +("none" !== r2.display && "hidden" !== r2.visibility && 0 !== Number(r2.opacity));
      }, 0);
      return { index: b.indexOf(e3), box: n(e3), nativeHover: e3.matches(":hover"), hoverClass: e3.classList.contains("gml-grid-hover"), focused: e3.classList.contains("is-focused"), selected: e3.classList.contains("ProseMirror-selectednode"), divider: e3.hasAttribute("data-divider"), authorizedRim: e3.hasAttribute("data-grid-paint-rim"), authorizedCells: e3.hasAttribute("data-grid-paint-cells"), rim: ((e4) => {
        let t4 = e4.querySelector(":scope > .gml-grid__editing-rim");
        if (!t4) return null;
        let i4 = getComputedStyle(t4);
        return { color: i4.outlineColor, style: i4.outlineStyle, width: i4.outlineWidth, offset: i4.outlineOffset, opacity: i4.opacity, visibility: i4.visibility, display: i4.display };
      })(e3), seamsVisible: i3, cells: t3.map((e4) => ({ box: n(e4), hoverClass: e4.classList.contains("gml-grid-hover"), selected: e4.classList.contains("ProseMirror-selectednode"), rimDelegate: e4.hasAttribute("data-grid-paint-rim-delegate"), frame: ((e5) => {
        let t4 = e5.querySelector(":scope > .gml-grid-cell__edge-chrome");
        if (!t4) return null;
        let i4 = getComputedStyle(t4);
        return { top: o(i4, "borderTop"), right: o(i4, "borderRight"), bottom: o(i4, "borderBottom"), left: o(i4, "borderLeft"), opacity: i4.opacity, visibility: i4.visibility, display: i4.display, zIndex: i4.zIndex };
      })(e4) })) };
    }), { returned: window.__gridPaintStateReturned ?? null, applied: window.__gridPaintStateApplied ?? null, dom: { grids: v, cells: y }, computed: { grids: w } }), tableOutline: ((e3) => {
      let t3 = e3?.closest?.(".gml-table");
      if (!t3) return null;
      let i3 = t3.querySelector(":scope > .gml-table__table"), r2 = e3.closest(".gml-table__cell"), s2 = t3.closest(".gml-grid-cell[data-has-bg]");
      if (!i3 || !r2 || !s2) return null;
      let l2 = getComputedStyle(i3), a2 = getComputedStyle(r2);
      return { box: n(i3), surfaceColor: getComputedStyle(s2).backgroundColor, color: l2.getPropertyValue("--table-border-color").trim(), lines: [o(l2, "borderTop"), o(l2, "borderRight"), o(l2, "borderBottom"), o(l2, "borderLeft"), o(a2, "borderTop"), o(a2, "borderRight"), o(a2, "borderBottom"), o(a2, "borderLeft")] };
    })(C) };
  }, resetObserver: () => {
    c = 0, u = "", f = [], h = [], p = [];
  }, describeElement: s, rectOf: n };
}, 828952, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(969641), n = e.i(402818), s = e.i(676828), o = e.i(555145), l = e.i(222625), a = e.i(641099), d = e.i(918228), c = e.i(887527), u = e.i(524473), f = e.i(575084), h = e.i(541075), p = e.i(358280), g = e.i(418755), m = e.i(551880);
  let x = ({ label: e2, shortcuts: i2 }) => (0, t.jsxs)(o.f, { children: [i2.map((e3, i3) => (0, t.jsx)(l.f, { padding: 1, children: e3 }, i3)), (0, t.jsx)(c.f, { fontSize: "sm", fontWeight: "medium", whiteSpace: "nowrap", children: e2 })] });
  e.s(["f", 0, ({ onClose: e2, showExitPresentMode: l2 = true }) => {
    let c2 = (0, g.g)(m.CM);
    return (0, t.jsx)(i.f, { children: (0, t.jsxs)(d.f, { spacing: 6, children: [(0, t.jsxs)(d.f, { spacing: 1, children: [(0, t.jsxs)(o.f, { color: "gray.500", children: [(0, t.jsx)(h.f, { icon: u.qb }), " ", (0, t.jsx)(s.f, { size: "xs", fontWeight: "normal", children: (0, t.jsx)(p.O, { id: "77Emn0" }) })] }), (0, t.jsx)(s.f, { size: "md", children: (0, t.jsx)(p.O, { id: "UodEcE" }) })] }), (0, t.jsxs)(a.f, { spacing: 3, columns: 1, children: [(0, t.jsx)(x, { label: "slide" === c2 ? (0, t.jsx)(p.O, { id: "7J0Z24" }) : (0, t.jsx)(p.O, { id: "UXIcnX" }), shortcuts: [(0, t.jsx)(h.f, { icon: f.eI }, "left"), (0, t.jsx)(h.f, { icon: f.t6 }, "right")] }), (0, t.jsx)(x, { label: (0, t.jsx)(p.O, { id: "K0Oq_D" }), shortcuts: ["R"] }), (0, t.jsx)(n.f, { borderColor: "gray.300" }), (0, t.jsx)(x, { label: (0, t.jsx)(p.O, { id: "CgmvBu" }), shortcuts: ["S"] }), (0, t.jsx)(x, { label: (0, t.jsx)(p.O, { id: "_5i2oX" }), shortcuts: [(0, t.jsx)(h.f, { icon: f.F_ }, "up"), (0, t.jsx)(h.f, { icon: f.FG }, "down")] }), (0, t.jsx)(x, { label: "slide" === c2 ? (0, t.jsx)(p.O, { id: "Tr52P0" }) : (0, t.jsx)(p.O, { id: "0w5Dev" }), shortcuts: ["Enter"] }), (0, t.jsx)(n.f, { borderColor: "gray.300" }), l2 && (0, t.jsx)(x, { label: (0, t.jsx)(p.O, { id: "IkakN2" }), shortcuts: ["Esc"] })] }), (0, t.jsx)(r.f, { size: "sm", variant: "solid", onClick: e2, children: (0, t.jsx)(p.O, { id: "76gPWk" }) })] }) }, "coach-bar");
  }]);
}, 964253, 786780, 468991, 371801, 697659, 664829, 845448, 322528, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(344233), r = e.i(306841), n = e.i(891494), s = e.i(882255), o = e.i(50034), l = e.i(406112), a = e.i(524473), d = e.i(541075), c = e.i(191788);
  e.i(726469);
  var u = e.i(63884), f = e.i(418755), h = e.i(551880), p = e.i(454874), g = e.i(900910), m = e.i(828952);
  let x = (0, c.memo)(({ forceShow: e2 = false }) => {
    let { isOpen: x2, onToggle: j2, onClose: b2, onOpen: v2 } = (0, l.f)(), y2 = (0, f.g)(h.tK), w2 = (0, u.f)((0, c.useCallback)((e3) => e3.clientX > window.innerWidth - 150 && e3.clientY > window.innerHeight - 150, []));
    return (0, c.useEffect)(() => {
      e2 ? v2() : b2();
    }, [e2, v2, b2]), (0, t.jsx)(g.f, { me: !y2 || x2 || w2 || e2 ? "0px" : "-100%", transitionProperty: "margin-right", transitionDuration: "ultra-slow", transitionTimingFunction: "ease-in-out", children: (0, t.jsxs)(r.f, { returnFocusOnClose: false, isOpen: x2, onClose: b2, closeOnBlur: true, closeOnEsc: false, children: [(0, t.jsx)(o.f, { children: (0, t.jsx)(i.f, { onClick: () => {
      j2();
    }, "aria-label": "Help", isRound: true, size: "md", icon: (0, t.jsx)(d.f, { icon: a.qb }) }) }), (0, t.jsx)(s.f, { ...p.B, children: (0, t.jsx)(n.f, { children: (0, t.jsx)(m.f, { onClose: b2 }) }) })] }) });
  });
  x.displayName = "PresentModeHelpWidget", e.s(["f", 0, x], 786780), e.s([], 964253);
  var j = e.i(428683), b = e.i(969641), v = e.i(335799), y = e.i(613616), w = e.i(555145), C = e.i(892194);
  e.i(828525);
  var S = e.i(896620), k = e.i(358280), O = e.i(408122), E = e.i(203828);
  e.i(312434);
  var I = e.i(151345), _ = e.i(256266), A = e.i(576897), R = e.i(392164);
  e.s(["R", 0, 50, "p", 0, ({ docId: e2 }) => {
    let r2 = (0, f.t)(), n2 = (0, C.W)("gray.300", "gray.700"), s2 = (0, C.W)("white", "gray.800"), o2 = (0, C.W)("transparent", "transparent"), l2 = (0, C.W)("gray.500", "gray.400"), u2 = (0, C.W)("trueblue.50", "trueblue.400"), h2 = (0, C.W)("trueblue.500", "white"), p2 = (0, C.W)("gray.600", "gray.50"), g2 = (0, C.W)("gray.50", "gray.600"), m2 = (0, C.W)("trueblue.50", "trueblue.400"), x2 = (0, C.W)("trueblue.500", "white"), { replace: T2 } = (0, E.useRouter)(), P2 = (0, f.g)(R.L), D2 = (0, c.useCallback)(() => {
      e2 && T2((0, A.K)({ docId: e2 }), void 0, { shallow: true });
    }, [e2, T2]), M2 = (0, c.useCallback)((e3) => {
      r2((0, R.K)({ previewSize: e3 }));
    }, [r2]);
    return (0, c.useEffect)(() => I.f.on("keydown", "SITE_PREVIEW_PANE", (e3) => ("Escape" === e3.key && D2(), true)), [D2]), (0, t.jsx)(y.f, { bg: "white", align: "flex-start", direction: "column", width: "100%", "data-sites-preview-pane": true, children: (0, t.jsxs)(w.f, { w: "100%", spacing: 0, p: 2, py: 2, bg: s2, borderColor: n2, justify: "flex-start", borderBottomWidth: "1px", children: [(0, t.jsx)(w.f, { spacing: 2, flexBasis: "30%", children: !(0, _.r)() && (0, t.jsx)(b.f, { size: "sm", variant: "plain", onClick: D2, children: (0, t.jsx)(w.f, { children: (0, t.jsx)(j.f, { children: (0, t.jsx)(d.f, { icon: a.eI }) }) }) }) }), (0, t.jsxs)(v.f, { size: "sm", ml: 24, flexBasis: "40%", justifyContent: "center", children: [(0, t.jsx)(S.f, { label: (0, t.jsx)(k.O, { id: "58m6Qy" }), children: (0, t.jsx)(i.f, { "aria-label": O.X._({ id: "58m6Qy" }), variant: "ghost", size: "sm", icon: (0, t.jsx)(d.f, { icon: a.QE }), bg: "mobile" === P2 ? u2 : o2, _hover: { color: "mobile" === P2 ? x2 : p2, bg: "mobile" === P2 ? m2 : g2 }, color: "mobile" === P2 ? h2 : l2, onClick: () => {
      M2("mobile");
    } }) }), !(0, _.r)() && (0, t.jsx)(S.f, { label: (0, t.jsx)(k.O, { id: "fpcKeD" }), children: (0, t.jsx)(i.f, { "aria-label": O.X._({ id: "fpcKeD" }), variant: "ghost", size: "sm", icon: (0, t.jsx)(d.f, { icon: a.ZZ }), bg: "tablet" === P2 ? u2 : o2, _hover: { color: "tablet" === P2 ? x2 : p2, bg: "tablet" === P2 ? m2 : g2 }, color: "tablet" === P2 ? h2 : l2, onClick: () => {
      M2("tablet");
    } }) }), !(0, _.r)() && (0, t.jsx)(S.f, { label: (0, t.jsx)(k.O, { id: "K3p0ar" }), children: (0, t.jsx)(i.f, { "aria-label": O.X._({ id: "K3p0ar" }), variant: "ghost", size: "sm", icon: (0, t.jsx)(d.f, { icon: a.qY }), bg: "desktop" === P2 ? u2 : o2, _hover: { color: "desktop" === P2 ? x2 : p2, bg: "desktop" === P2 ? m2 : g2 }, color: "desktop" === P2 ? h2 : l2, onClick: () => {
      M2("desktop");
    } }) })] }), (0, t.jsx)(w.f, { flexBasis: "30%", justifyContent: "flex-end" })] }) });
  }], 468991);
  var T = e.i(44850), P = e.i(379457), D = e.i(820555), M = e.i(753801);
  e.s(["f", 0, (e2) => {
    let t2 = (0, f.g)((0, T.z)(e2 ?? "")), i2 = (0, c.useRef)(null);
    (0, c.useEffect)(() => {
      let e3 = t2?.status === "complete" && i2.current !== t2.id;
      if ((0, _.r)() || (0, D.Q)() || !e3) return;
      i2.current = t2.id;
      let r2 = setTimeout(() => {
        let e4 = (0, M.b)("editor");
        e4.isAtBottom((0, P.G)()) && e4.scrollTo({ top: 0, behavior: "auto", sync: true });
      }, 800);
      return () => clearTimeout(r2);
    }, [t2?.status, t2?.id]);
  }], 371801);
  var W = e.i(979021), z = e.i(82050), N = e.i(349324), L = e.i(378481);
  e.s(["f", 0, (e2, t2) => {
    let i2 = (0, f.t)(), r2 = (0, f.Q)(), n2 = !!(0, f.g)(N.o), s2 = (0, f.g)(h.T0), o2 = (0, f.g)(z.I)?.id, l2 = t2 && n2 && s2;
    (0, c.useEffect)(() => {
      if (!l2 || !e2 || e2.isDestroyed || e2.gammaDocId !== o2) return;
      let t3 = (0, z.Q)(r2.getState()), n3 = t3?.publishedSnapshot?.content?.default;
      if (!n3) return;
      let s3 = !(0, L.K)(e2, n3);
      console.debug(`[useDirtyStateTracking] INITIALIZING DIRTY STATE ${o2} via compareDocJSON`, { isDirty: s3 }), s3 && i2((0, z.i)({ pageId: e2.gammaDocId, lastUpdatedAt: (/* @__PURE__ */ new Date()).toISOString() }));
    }, [i2, r2, e2, l2, o2]), (0, c.useEffect)(() => {
      if (!l2 || !e2) return;
      let t3 = (0, W.default)(() => {
        i2((0, z.i)({ pageId: e2.gammaDocId, lastUpdatedAt: (/* @__PURE__ */ new Date()).toISOString() }));
      }, 500, { leading: true, trailing: true, maxWait: 1e3 });
      return e2.on("update", t3), () => {
        e2.off("update", t3);
      };
    }, [l2, i2, e2]);
  }], 697659);
  var F = e.i(367792), X = e.i(749e3), U = e.i(918437), B = e.i(145806), G = e.i(143972), H = e.i(133896);
  let V = "gamma:file-theme-console-buffer:v1";
  function $(e2) {
    if (!e2.ydoc || !e2.synced || 0 === e2.ydoc.getMap(B.A).size) throw Error("The file theme is not ready. Enable fileThemes, then wait for the file theme to sync.");
  }
  let K = (e2) => {
    let t2 = e2.ydoc.getMap(B.A).toJSON();
    return { ...e2.theme, ...t2, config: t2.config ?? e2.theme.config };
  }, q = () => {
    window.localStorage.removeItem(V);
  };
  e.s(["f", 0, () => {
    let e2 = (0, f.g)(z.o), t2 = (0, f.g)(h.UK), i2 = (0, X.f)("edit", e2), { synced: r2, ydoc: n2 } = (0, U.A)(), s2 = (0, c.useRef)({ canEdit: i2, fileTitle: e2?.title, synced: r2, theme: t2, ydoc: n2 });
    s2.current = { canEdit: i2, fileTitle: e2?.title, synced: r2, theme: t2, ydoc: n2 }, (0, c.useEffect)(() => {
      var e3;
      if (!F.S.DEBUG_ENABLED) return;
      let t3 = (e3 = () => s2.current, { copy() {
        let t4 = e3();
        $(t4);
        var i3 = { copiedAt: Date.now(), sourceFileTitle: t4.fileTitle, themeJson: (0, G.a)(K(t4)) };
        try {
          window.localStorage.setItem(V, JSON.stringify(i3));
        } catch {
          throw Error("Could not copy the file theme to the local console buffer.");
        }
        return true;
      }, getJSON: () => {
        let t4 = e3();
        return $(t4), (0, G.E)(K(t4));
      }, paste() {
        let t4, i3, r3 = e3();
        if ($(r3), !r3.canEdit) throw Error("Edit permission is required to paste a file theme.");
        let n3 = (() => {
          let e4, t5 = window.localStorage.getItem(V);
          if (!t5) throw Error("No file theme has been copied. Run gammaFileTheme.copy() in the source file first.");
          try {
            e4 = JSON.parse(t5);
          } catch {
            throw q(), Error("The copied file theme is invalid. Copy it again from the source file.");
          }
          if (!e4 || "object" != typeof e4 || "number" != typeof e4.copiedAt || "string" != typeof e4.themeJson) throw q(), Error("The copied file theme is invalid. Copy it again from the source file.");
          let i4 = e4;
          if (Date.now() - i4.copiedAt > 6e5) throw q(), Error("The copied file theme expired. Copy it again from the source file.");
          return i4;
        })(), s3 = (0, G.Z)(n3.themeJson);
        if ("confirm" !== window.prompt((t4 = r3.fileTitle, i3 = n3.sourceFileTitle, `Update the theme styles in ${t4 ? `"${t4}"` : "this file"}${i3 ? ` with the theme copied from "${i3}"` : ""}?

This affects all collaborators. You can undo the change.

Type "confirm" to continue:`))) return false;
        let o2 = e3();
        if ($(o2), !o2.canEdit) throw Error("Edit permission is required to paste a file theme.");
        if (o2.ydoc !== r3.ydoc) throw Error("The current file changed before the theme could be pasted.");
        return (0, H.f)(o2.ydoc, s3, B.L), q(), true;
      } });
      return window.gammaFileTheme = t3, () => {
        window.gammaFileTheme === t3 && delete window.gammaFileTheme;
      };
    }, []);
  }], 664829);
  var J = e.i(283591), Q = e.i(731890), Y = e.i(814055), Z = e.i(739076);
  e.s(["f", 0, () => {
    let { ydoc: e2, synced: t2 } = (0, c.useContext)(U.C), i2 = (0, f.t)(), r2 = (0, f.g)(h.XX), n2 = r2 !== Q.f, s2 = (0, c.useRef)(null), o2 = (0, c.useRef)(r2);
    o2.current = r2;
    let { themeFontsMap: l2 } = (0, J.l)(), a2 = (0, c.useRef)(l2);
    a2.current = l2;
    let d2 = (0, c.useRef)(null);
    (0, c.useEffect)(() => {
      if (!e2) {
        null !== s2.current && (s2.current = null, i2((0, z.V)({ theme: null })));
        return;
      }
      let t3 = e2.getMap(B.A), r3 = e2.getMap(Z.f), n3 = () => {
        let e3 = t3.toJSON();
        if (0 === Object.keys(e3).length) {
          null !== s2.current && (s2.current = null, i2((0, z.V)({ theme: null })));
          return;
        }
        let n4 = r3.toJSON(), l3 = JSON.stringify([e3, n4]);
        if (l3 === s2.current) return;
        s2.current = l3;
        let d3 = ((e4, t4, i3 = {}, r4) => {
          var n5;
          let s3, o3, l4;
          return { ...t4, headingFont: e4.headingFont, headingFontWeight: e4.headingFontWeight, bodyFont: e4.bodyFont, bodyFontWeight: e4.bodyFontWeight, fonts: (n5 = e4.fonts ?? t4.fonts ?? [], s3 = (0, Y.collectThemeFontIds)({ ...e4, contentFontIds: r4 }), o3 = new Set(n5.map((e5) => e5.id)), (l4 = s3.filter((e5) => !o3.has(e5)).map((e5) => i3[e5]).filter((e5) => !!e5)).length > 0 ? [...n5, ...l4] : n5), config: e4.config ?? t4.config };
        })(e3, o2.current, a2.current, n4);
        i2((0, z.V)({ theme: d3 }));
      };
      return t3.observeDeep(n3), r3.observeDeep(n3), n3(), d2.current = () => {
        s2.current = null, n3();
      }, () => {
        t3.unobserveDeep(n3), r3.unobserveDeep(n3), d2.current = null, s2.current = null, i2((0, z.V)({ theme: null }));
      };
    }, [e2, i2]), (0, c.useEffect)(() => {
      d2.current?.();
    }, [l2]), (0, c.useEffect)(() => {
      let i3;
      !e2 || (i3 = e2.getMap(B.A).size, t2 && n2 && 0 === i3 && (0, H.f)(e2, o2.current, B.q));
    }, [e2, t2, n2]);
  }], 845448), e.i(734710);
  var ee = e.i(78387), et = e.i(468738), ei = e.i(748761), er = e.i(755453), en = e.i(437994);
  e.i(254884), e.i(75524);
  var es = e.i(353865), eo = e.i(615393);
  e.s(["f", 0, ({ editor: e2, backoffFactor: t2 = 1 }) => {
    let i2 = (0, et.T)(), [r2, n2] = (0, c.useState)(15e3);
    ((e3, t3) => {
      let i3 = (0, M.a)("editor"), [r3, n3] = (0, c.useState)(null), s3 = (0, c.useRef)({ presentingCardId: null, scrollTop: 0, containerHeight: 0, expandedCards: {} }), o2 = (0, f.g)(h.C9), l2 = (0, f.g)(h.US);
      (0, c.useEffect)(() => {
        s3.current.presentingCardId = l2 ?? null;
      }, [l2]);
      let a2 = (0, f.g)(h.vz);
      (0, c.useEffect)(() => {
        s3.current.expandedCards = a2;
      }, [a2]), (0, c.useEffect)(() => {
        let e4 = document.querySelector(i3.scrollSelector);
        if (!e4) return;
        n3(e4);
        let { height: t4 } = e4.getBoundingClientRect();
        s3.current.scrollTop = e4.scrollTop, s3.current.containerHeight = t4;
      }, [i3.scrollSelector, s3]), (0, c.useEffect)(() => {
        let e4 = (0, W.default)(() => {
          r3 && (s3.current.scrollTop = r3.scrollTop);
        }, 250, { trailing: true, maxWait: 500 });
        return window.addEventListener("scroll", e4, true), () => window.removeEventListener("scroll", e4, true);
      }, [r3]), (0, c.useEffect)(() => {
        let e4 = (0, W.default)(() => {
          r3 && (s3.current.containerHeight = r3.getBoundingClientRect().height);
        }, 250, { trailing: true, maxWait: 500 });
        return window.addEventListener("resize", e4), () => window.removeEventListener("resize", e4);
      }, [r3]), (0, c.useEffect)(() => {
        if (!e3) return;
        if (o2 === eo.f.SLIDE_VIEW) {
          let e4 = setInterval(() => {
            t3.emit("cardViewed", { cardId: s3.current.presentingCardId, interval: 1e3 });
          }, 1e3);
          return () => clearInterval(e4);
        }
        let r4 = setInterval(() => {
          if (document.hidden) return;
          let { scrollTop: r5, containerHeight: n4, expandedCards: o3 } = s3.current, l3 = r5 + n4;
          (0, en.default)((0, er.findChildren)(e3.state.doc, es.U), (e4) => e4.node.attrs.id).map((t4) => {
            let n5, s4 = t4.node.attrs.id, a3 = o3[s4];
            if (!a3) return null;
            try {
              n5 = e3.view.nodeDOM(t4.pos);
            } catch (e4) {
              return null;
            }
            if (n5 instanceof HTMLElement) {
              var d2;
              let e4, t5, o4, c2, u2 = (0, P.d)(n5, i3.scrollSelector), { offsetHeight: f2 } = n5;
              return { id: s4, ...(c2 = (o4 = (t5 = Math.max((e4 = (d2 = f2 + u2) - u2) - Math.max(r5 - u2, 0) - Math.max(d2 - l3, 0), 0)) / e4) > 0 && t5 == l3 - r5, { overlap: o4, viewing: a3 && (c2 || o4 > 0.5 || t5 > 400), only: c2 }) };
            }
            return null;
          }).filter((e4) => !!e4?.viewing).forEach((e4) => {
            t3.emit("cardViewed", { cardId: e4.id, interval: 1e3 });
          });
        }, 1e3);
        return () => clearInterval(r4);
      }, [o2, e3, s3, t3, i3.scrollSelector]);
    })(e2, ei.f);
    let s2 = (0, c.useCallback)(() => {
      ei.f.flush(), n2(Math.min(r2 * t2, 12e4));
    }, [t2, r2]);
    return (0, c.useEffect)(() => {
      if (!i2) return;
      ei.f.initialize(), ei.f.on("flush", ({ viewed: e4 }) => {
        for (let [t3, r3] of Object.entries(e4)) i2.trackDocEvent(ee.o.CARD_VIEWED, { card_id: t3, duration: r3 });
      });
      let e3 = setInterval(() => s2(), r2);
      return () => {
        clearInterval(e3), ei.f.destroy();
      };
    }, [i2, r2, s2]), null;
  }], 322528);
}, 685439, 208858, 214064, 731229, 591420, 717930, 156918, 559454, 154615, (e) => {
  "use strict";
  e.s(["f", () => e_], 731229);
  var t, i = e.i(391398), r = e.i(887527), n = e.i(654656), s = e.i(524473), o = e.i(541075);
  e.i(828525);
  var l = e.i(896620), a = e.i(358280), d = e.i(408122), c = e.i(577754), u = e.i(418755), f = e.i(132409), h = e.i(182037);
  e.s(["f", 0, function() {
    let { enabled: e3, active: t2, fileId: p2 } = (0, h.U)(), g2 = (0, u.t)();
    return e3 && p2 ? (0, i.jsx)(l.f, { label: t2 ? (0, i.jsxs)(n.f, { spacing: 0, children: [(0, i.jsx)(r.f, { color: "gray.400", children: (0, i.jsx)(a.O, { id: "gHw8pn", components: { 0: (0, i.jsx)(r.f, { color: "white", as: "span" }) } }) }), (0, i.jsx)(r.f, { color: "gray.400", children: (0, i.jsx)(a.O, { id: "Polxt5", components: { 0: (0, i.jsx)(r.f, { color: "white", as: "span" }) } }) })] }) : d.X._({ id: "C8ZBod" }), children: (0, i.jsx)(c.n, { isSelected: t2, icon: (0, i.jsx)(o.f, { icon: s.fL }), "aria-label": d.X._({ id: "cdUTv3" }), "aria-pressed": t2, "data-testid": "canvas-comment-tool", onClick: (e6) => {
      g2((0, f.N)({ fileId: p2, on: !t2 })), e6.detail > 0 && e6.currentTarget.blur();
    } }) }) : null;
  }], 685439);
  var p = e.i(428683), g = e.i(969641), m = e.i(53158), x = e.i(613616), j = e.i(676828), b = e.i(555145), v = e.i(775493), y = e.i(704077), w = e.i(112010), C = e.i(588183), S = e.i(751827), k = e.i(918228), O = e.i(892194), E = e.i(191788), I = e.i(103104), _ = e.i(534904);
  e.i(832019);
  var A = e.i(736386);
  e.i(734710);
  var R = e.i(78387), T = e.i(551880);
  let P = [["purple.100", "purple.600"], ["blue.100", "blue.600"], ["red.100", "red.600"], ["green.100", "green.600"], ["orange.100", "orange.600"], ["teal.100", "teal.600"], ["yellow.100", "yellow.700"], ["pink.100", "pink.600"]], D = ({ count: e3 }) => {
    let t2 = (0, O.W)("white", "gray.800"), r2 = (0, O.W)("gray.100", "gray.700"), n2 = (0, O.W)("gray.700", "gray.200"), s2 = Math.min(e3, 8), o2 = e3 - s2;
    return (0, i.jsxs)(b.f, { spacing: 0, children: [Array.from({ length: s2 }).map((e6, r3) => {
      let [n3, s3] = P[r3 % P.length];
      return (0, i.jsx)(m.f, { size: 9, bg: n3, color: s3, fontSize: "sm", fontWeight: 600, borderWidth: 2, borderColor: t2, ms: 0 === r3 ? 0 : -2, children: "?" }, r3);
    }), o2 > 0 && (0, i.jsxs)(x.f, { align: "center", justify: "center", h: 9, minW: 9, px: 2, borderRadius: "full", bg: r2, color: n2, fontSize: "xs", fontWeight: 600, borderWidth: 2, borderColor: t2, ms: -2, flexShrink: 0, whiteSpace: "nowrap", children: ["+", o2] })] });
  }, M = ({ icon: e3, iconBg: t2, iconColor: n2, children: s2 }) => {
    let l2 = (0, O.W)("gray.700", "gray.200");
    return (0, i.jsxs)(b.f, { spacing: 3, alignItems: "center", children: [(0, i.jsx)(x.f, { align: "center", justify: "center", flexShrink: 0, boxSize: 10, borderRadius: "lg", bg: t2, color: n2, children: (0, i.jsx)(o.f, { icon: e3, fixedWidth: true }) }), (0, i.jsx)(r.f, { fontSize: "sm", color: l2, children: s2 })] });
  };
  e.s(["f", 0, ({ isOpen: e3, onClose: t2, uniqueViewers: o2 }) => {
    let { openUpsellModal: l2 } = (0, A.l)(), d2 = (0, u.g)(T.CM), c2 = (0, E.useRef)(null), f2 = (0, O.W)("blue.950", "blue.50"), h2 = (0, O.W)("gray.600", "gray.400"), m2 = (0, O.W)("gray.50", "elevation.2"), x2 = (0, O.W)("purple.100", "purple.900"), P2 = (0, O.W)("purple.600", "purple.200"), W2 = (0, O.W)("blue.100", "blue.900"), z2 = (0, O.W)("blue.600", "blue.200");
    return (0, i.jsxs)(v.n, { isOpen: e3, onClose: t2, size: "md", initialFocusRef: c2, children: [(0, i.jsx)(S.f, {}), (0, i.jsxs)(C.f, { overflow: "hidden", children: [(0, i.jsx)(w.f, {}), (0, i.jsx)(y.f, { px: 6, pt: 6, pb: 6, children: (0, i.jsxs)(k.f, { spacing: 5, children: [(0, i.jsxs)(k.f, { spacing: 2, children: [o2 > 0 && (0, i.jsx)(D, { count: o2 }), (0, i.jsx)(j.f, { as: "h2", size: "md", fontWeight: 600, color: f2, children: o2 > 0 ? (0, i.jsx)(a.O, { id: "oY-o_9", values: { uniqueViewers: o2 } }) : (0, i.jsx)(a.O, { id: "h3sCDz" }) }), (0, i.jsx)(r.f, { fontSize: "sm", color: h2, children: (0, i.jsx)(a.O, { id: "TzpCMr", values: { PRO_PROPER_NOUN: I.l } }) })] }), (0, i.jsx)(p.f, { bg: m2, borderRadius: "md", p: 4, children: (0, i.jsxs)(n.f, { spacing: 4, align: "stretch", children: [(0, i.jsx)(M, { icon: s.VX, iconBg: x2, iconColor: P2, children: (0, i.jsx)(a.O, { id: "WfAKNm" }) }), (0, i.jsx)(M, { icon: s.Cu, iconBg: W2, iconColor: z2, children: "slide" === d2 ? (0, i.jsx)(a.O, { id: "yOkILT" }) : (0, i.jsx)(a.O, { id: "QU9gqQ" }) })] }) }), (0, i.jsxs)(k.f, { spacing: 3, children: [(0, i.jsx)(g.f, { ref: c2, variant: "solid", onClick: () => {
      t2(), l2({ segmentEvent: R.o.GAMMA_PRO_UPSELL_PRESENT_MODE_EXIT, upsellLocation: "presentModeExit", targetFeature: "individual_analytics", eventProperties: { uniqueViewers: String(o2) } });
    }, children: (0, i.jsxs)(b.f, { spacing: 1, children: [(0, i.jsx)(a.O, { id: "cKQRnY", values: { PRO_PROPER_NOUN: I.l } }), (0, i.jsx)(_.D, { product: "pro" })] }) }), (0, i.jsx)(g.f, { variant: "plain", onClick: t2, children: (0, i.jsx)(a.O, { id: "PBxg_E" }) })] })] }) })] })] });
  }], 208858);
  var W = e.i(746706), z = e.i(743373), N = e.i(314305), L = e.i(335799), F = e.i(344233), X = e.i(826480), U = e.i(903314), B = e.i(620020), G = e.i(618067), H = e.i(662727), V = e.i(811535);
  let $ = (0, E.createContext)(null);
  var K = e.i(672792), q = e.i(39016);
  let J = (e3) => !e3.isLayoutDirty && e3.willUpdate(false), Q = ({ children: e3, id: t2, inherit: r2 = true }) => {
    let n2 = (0, E.useContext)(V.f), s2 = (0, E.useContext)($), [o2, l2] = (function() {
      let e6, t3 = (e6 = (0, E.useRef)(false), (0, q.f)(() => (e6.current = true, () => {
        e6.current = false;
      }), []), e6), [i2, r3] = (0, E.useState)(0), n3 = (0, E.useCallback)(() => {
        t3.current && r3(i2 + 1);
      }, [i2]);
      return [(0, E.useCallback)(() => K.y.postRender(n3), [n3]), i2];
    })(), a2 = (0, E.useRef)(null), d2 = n2.id || s2;
    if (null === a2.current) {
      let e6, i2, s3, o3;
      (true == (true === (o3 = r2)) || "id" === o3) && d2 && (t2 = t2 ? d2 + "-" + t2 : d2), a2.current = { id: t2, group: true === r2 && n2.group || (e6 = /* @__PURE__ */ new Set(), i2 = /* @__PURE__ */ new WeakMap(), { add: (t3) => {
        e6.add(t3), i2.set(t3, t3.addEventListener("willUpdate", s3));
      }, remove: (t3) => {
        e6.delete(t3);
        let r3 = i2.get(t3);
        r3 && (r3(), i2.delete(t3)), s3();
      }, dirty: s3 = () => e6.forEach(J) }) };
    }
    let c2 = (0, E.useMemo)(() => ({ ...a2.current, forceRender: o2 }), [l2]);
    return (0, i.jsx)(V.f.Provider, { value: c2, children: e3 });
  };
  var Y = e.i(422276), Z = e.i(304521), ee = e.i(625126);
  e.i(615835);
  var et = e.i(25747);
  e.i(910287);
  var ei = e.i(88279), er = e.i(188407), en = e.i(150025), es = ((t = es || {}).FOLLOWERS = "FOLLOWERS", t.COLLABORATORS = "COLLABORATORS", t);
  let eo = ({ collaborators: e3, localCollaborator: t2, localIsAttached: n2, type: s2, max: o2, isEveryone: l2 }) => {
    let c2 = (0, en.h)(), u2 = "FOLLOWERS" === s2, f2 = e3.length > o2, h2 = f2 ? e3.slice(0, o2 - 1) : e3, p2 = f2 ? e3.length - o2 + 1 : 0, g2 = ({ localIsFollowing: e6, collaborator: t3 }) => {
      u2 || c2({ localIsFollowing: e6, localIsAttached: n2, collaborator: t3 });
    };
    return (0, i.jsx)(Q, { children: (0, i.jsxs)(N.f, { size: "sm", spacing: u2 ? -2 : 0, children: [u2 && (0, i.jsx)(el, { isEveryone: l2 }), h2.map((e6, s3) => {
      let o3 = t2?.memoState?.following === e6.sessionId, l3 = !!e6.idleSince, d2 = !u2 && (f2 || h2.length - 1 !== s3);
      return (0, i.jsx)(H.f, { ignoreFallback: true, name: e6.name, label: (0, i.jsxs)(x.f, { direction: "column", justify: "center", align: "center", className: ee.f, children: [(0, i.jsx)(r.f, { children: e6.name }), (0, i.jsx)(r.f, { fontSize: "xs", children: u2 ? (0, i.jsx)(a.O, { id: "iRohzP" }) : o3 && n2 ? (0, i.jsx)(a.O, { id: "1QTvS5" }) : (0, i.jsx)(a.O, { id: "2Ldadb" }) })] }), pointerEvents: l3 ? "none" : "auto", opacity: l3 ? 0.4 : 1, transitionProperty: "common", transitionDuration: "normal", src: e6.profileImageUrl, border: `solid 2px ${e6.color}`, nubbin: o3 && n2, bg: e6.color, shadow: "base", color: (0, Z.default)(e6.color).isDark() ? "white" : "black", cursor: u2 ? "" : "pointer", boxProps: d2 ? { marginEnd: -2 } : {}, onClick: () => g2({ localIsFollowing: o3, collaborator: e6 }) }, e6.sessionId);
    }), p2 > 0 && (0, i.jsxs)(G.f, { tooltipLabel: d.X._({ id: "25VyZX" }), menuListProps: { className: ee.f }, onClick: (i2) => {
      let r2 = e3.find((e6) => e6.id === i2.id);
      g2({ localIsFollowing: !!(r2 && t2?.memoState?.following === r2.sessionId), collaborator: r2 });
    }, avatars: e3, count: p2, disabled: u2, children: [(0, i.jsx)(r.f, { px: 2, children: u2 ? (0, i.jsx)(a.O, { id: "vliZud", values: { 0: e3.length } }) : (0, i.jsx)(a.O, { id: "sC4bhw", values: { 0: e3.length } }) }), !u2 && (0, i.jsx)(r.f, { px: 2, fontSize: "sm", color: "gray.500", children: (0, i.jsx)(a.O, { id: "miJbY4" }) }), (0, i.jsx)(X.f, {})] })] }) });
  }, el = ({ isEveryone: e3 }) => {
    let [t2, r2] = (0, E.useState)(false), [n2, d2] = (0, E.useState)(false), [c2, u2] = (0, E.useState)(false);
    return ((0, E.useEffect)(() => {
      !t2 && e3 && (d2(true), r2(true), setTimeout(() => {
        d2(false);
      }, 3e3));
    }, [e3, t2]), e3) ? (0, i.jsx)(p.f, { fontSize: "sm", color: "", px: 2, mr: 2, children: (0, i.jsx)(l.f, { label: (0, i.jsx)(a.O, { id: "w7dTyp" }), isOpen: c2 || n2, children: (0, i.jsx)(p.f, { mr: 2, px: 1, bg: "green.300", color: "green.900", borderRadius: "full", onMouseEnter: () => u2(true), onMouseLeave: () => u2(false), children: (0, i.jsx)(o.f, { icon: s.E2 }) }) }) }) : (0, i.jsx)(p.f, { fontSize: "sm", color: "gray.600", pr: 4, children: (0, i.jsx)(o.f, { icon: s.E2 }) });
  };
  e.s(["f", 0, () => {
    let { user: e3, anonymousUser: t2 } = (0, et.G)(), n2 = (0, Y.p)(), s2 = (0, B.f)(), { editor: o2 } = (0, ei.U)(), { collaborators: c2, followers: f2 } = (0, u.S)((0, T.R2)(e3?.id || t2.id));
    (0, en.z)({ editor: o2, collaborators: c2, user: e3 });
    let h2 = (0, u.g)(T.PJ), p2 = (0, u.S)(T.OU), m2 = (0, u.g)(T.La), j2 = (0, u.g)(T.ko), v2 = (0, u.g)(T.Pz);
    (0, E.useEffect)(() => {
      h2.forEach((e6) => {
        s2({ duration: 2e3, position: "bottom", render: function() {
          return (0, i.jsxs)(x.f, { bg: "gray.50", p: 3, px: 6, align: "center", borderRadius: "md", shadow: "md", children: [(0, i.jsx)(z.E, { size: "sm", src: e6.profileImageUrl, border: `solid 2px ${e6.color}`, color: (0, Z.default)(e6.color).isDark() ? "white" : "black", bg: e6.color, ignoreFallback: true }), (0, i.jsx)(r.f, { ml: 2, children: (0, i.jsx)(a.O, { id: "DSaSKH", values: { 0: e6.name } }) })] });
        } });
      });
    }, [h2, s2]), (0, E.useEffect)(() => {
      let e6 = !m2 && j2 && !v2;
      if (!o2 || !e6) return;
      s2.closeAll();
      let t3 = s2({ id: "detached-toast", render: () => (0, i.jsxs)(x.f, { bg: "gray.50", p: 3, px: 6, m: 4, justify: "flex-end", align: "center", borderRadius: "md", shadow: "md", children: [(0, i.jsx)(r.f, { size: "sm", mr: 6, children: (0, i.jsx)(a.O, { id: "PjodLp" }) }), (0, i.jsxs)(L.f, { size: "sm", alignItems: "center", children: [(0, i.jsx)(g.f, { onClick: () => {
        n2((0, T._r)({ attached: true }));
      }, variant: "solid", children: (0, i.jsx)(a.O, { id: "f_C2ic" }) }), (0, i.jsx)(l.f, { label: (0, i.jsx)(a.O, { id: "5JWVnj" }), children: (0, i.jsx)(F.f, { isRound: true, variant: "ghost", size: "xs", "aria-label": d.X._({ id: "5JWVnj" }), icon: (0, i.jsx)(W.f, {}), onClick: () => {
        n2((0, T._r)({ attached: false, following: null }));
      } }) })] })] }), position: "bottom", duration: null });
      return () => {
        s2.close(t3);
      };
    }, [o2, m2, j2, v2, s2, n2]), (0, E.useEffect)(() => {
      j2 || o2 && !o2.isDestroyed && n2((0, T._r)({ following: null }));
    }, [o2, j2, n2]);
    let y2 = (0, er.Z)({ base: 4, md: 6, xl: 8 }) || 6, w2 = y2 / (f2.length ? 2 : 1), C2 = y2 / (c2.length ? 2 : 1);
    return (0, i.jsx)(x.f, { className: ee.f, children: (0, i.jsxs)(b.f, { divider: (0, i.jsx)(U.f, { borderColor: "gray.200" }), children: [f2.length && (0, i.jsx)(eo, { type: "FOLLOWERS", collaborators: f2, max: C2, isEveryone: 0 === c2.length, localCollaborator: p2, localIsAttached: m2 }), c2.length && (0, i.jsx)(eo, { type: "COLLABORATORS", collaborators: c2, max: w2, isEveryone: 0 === f2.length, localCollaborator: p2, localIsAttached: m2 })] }) });
  }], 214064);
  var ea = e.i(306841), ed = e.i(977790), ec = e.i(882255), eu = e.i(50034), ef = e.i(935020);
  e.i(185340);
  var eh = e.i(976154), ep = e.i(615393);
  e.i(936221);
  var eg = e.i(261442);
  e.i(905506);
  var em = e.i(512164), ex = e.i(498817), ej = e.i(198311), eb = e.i(685409);
  let ev = ej.f.create(p.f), ey = ({ commentFeedItems: e3, editor: t2, doc: r2, user: n2 }) => t2 && n2 ? (0, i.jsx)(k.f, { p: 2, children: (0, i.jsx)(ex.f, { initial: false, children: e3.map((e6) => (0, i.jsx)(ev, { layout: true, initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.85 }, bg: "gray.50", borderColor: "gray.200", borderWidth: "1px", borderRadius: "md", shadow: "sm", children: (0, i.jsx)(eb.f, { comment: e6, editor: t2, selfUser: n2, docId: r2.id, userCanComment: false, instanceType: "notification" }, e6.id) }, e6.id)) }) }) : null;
  var ew = e.i(367792), eC = e.i(551165), eS = e.i(275885);
  e.i(144786);
  var ek = e.i(849187), eO = e.i(505517);
  let eE = (e3) => !!e3.comment && null !== e3.timeout, eI = 5e3, e_ = ({ toggleCommentsPanel: e3, isCommentsPanelOpen: t2, doc: r2, mode: n2 }) => {
    let { user: l2 } = (0, et.G)(), { editor: a2 } = (0, ei.U)(), [d2, u2] = (0, em.V)(), { comments: f2, reset: h2 } = (({ user: e6, docId: t3, docComments: i2 = [], pauseExpiration: r3 = false, duration: n3 = eI }) => {
      let s2 = (0, B.f)(), o2 = ((e7) => {
        let t4 = (0, ek.S)("knockKillSwitch"), [i3, r4] = (0, E.useState)(null), n4 = (0, E.useRef)(null);
        return (0, E.useEffect)(() => {
          if (!e7 || !ew.S.KNOCK_PUBLIC_KEY || t4) return;
          let i4 = false;
          return (async () => {
            try {
              let t5 = await (0, eO.f)();
              if (i4 || !t5) return;
              let s3 = new eC.f(ew.S.KNOCK_PUBLIC_KEY);
              if (s3.authenticate({ id: e7 }, t5, { onUserTokenExpiring: async function() {
                try {
                  let e9 = await (0, eO.f)();
                  if (i4 || !e9) return;
                  return e9;
                } catch (e9) {
                  eS.y(e9);
                  return;
                }
              } }), i4) return void s3.teardown();
              n4.current = s3, r4(s3);
            } catch (e9) {
              eS.y(e9);
            }
          })(), () => {
            i4 = true, n4.current?.teardown(), n4.current = null, r4(null);
          };
        }, [e7, t4]), i3;
      })(e6?.id), [l3, a3] = (0, E.useState)({}), d3 = (0, E.useRef)(true), c2 = (0, E.useRef)(r3);
      c2.current = r3, (0, E.useEffect)(() => () => {
        d3.current = false;
      }, []);
      let u3 = (0, E.useCallback)(() => a3({}), []), f3 = (0, E.useCallback)((e7) => {
        a3((t4) => Object.entries(t4).reduce((t5, [i3, r4]) => ((true === e7 ? -1 === r4.timeout : i3 === e7) || (t5[i3] = r4), t5), {}));
      }, []);
      return (0, E.useEffect)(() => {
        r3 || f3(true);
      }, [f3, r3]), (0, E.useEffect)(() => {
        Object.entries(l3).forEach(([e7, { entry: t4, timeout: r4 }]) => {
          if (null === r4) {
            let r5 = t4.data.commentId, s3 = i2?.find((e9) => e9.id === r5);
            if (s3) {
              let i3 = setTimeout(() => {
                d3.current && (c2.current ? a3((t5) => {
                  let i4 = { ...t5 };
                  return i4[e7].timeout = -1, i4;
                }) : f3(e7));
              }, n3);
              a3((r6) => ({ ...r6, [e7]: { entry: t4, comment: s3, timeout: i3 } }));
            }
          }
        });
      }, [l3, i2, n3, f3]), (0, E.useEffect)(() => {
        if (!o2 || !t3) return;
        let e7 = o2.feeds.initialize(ew.S.KNOCK_FEED_ID, { source: "new-comment", status: "unseen", mode: "rich" });
        return e7.listenForUpdates(), e7.on("messages.new", ({ entries: i3 }) => {
          let [r4] = i3;
          r4.data.docId === t3 && (a3((e9) => ({ ...e9, [r4.id]: { entry: r4, timeout: null } })), e7.markAsSeen(r4).then(() => {
            console.debug("New notification marked as seen");
          }).catch((e9) => {
            console.error("Unable to mark notification as seen", e9);
          }));
        }), () => {
          e7.teardown();
        };
      }, [t3, s2, o2]), { reset: u3, comments: Object.values(l3).filter(eE).map((e7) => e7.comment) };
    })({ user: l2, docId: r2?.id, docComments: r2?.comments, pauseExpiration: u2 });
    (0, E.useEffect)(() => {
      (t2 || n2 === ep.f.SLIDE_VIEW) && h2();
    }, [t2, h2, n2]);
    let p2 = !!f2.length && !t2 && n2 !== ep.f.SLIDE_VIEW, g2 = r2?.comments?.filter((e6) => e6.status === eh.s1.Open).length || 0;
    return 0 === g2 ? null : (0, i.jsxs)(ea.f, { isLazy: true, lazyBehavior: "keepMounted", returnFocusOnClose: false, isOpen: p2, placement: "bottom", children: [(0, i.jsx)(eu.f, { children: (0, i.jsx)(c.B, { onMouseDown: eg.E, onClick: e3, icon: (0, i.jsx)(o.f, { icon: s.fL }), isActive: t2, "aria-label": t2 ? "Hide comments" : "Show comments", children: g2 }) }), (0, i.jsx)(ef.f, { children: r2 && (0, i.jsxs)(ec.f, { bg: "white", shadow: "lg", border: "none", ref: d2, children: [(0, i.jsx)(ed.f, { bg: "white" }), (0, i.jsx)(ey, { editor: a2, user: l2, commentFeedItems: f2, doc: r2 })] }) })] });
  };
  var eA = e.i(147349), eR = e.i(406112), eT = e.i(876533), eP = e.i(98398), eD = e.i(362129), eM = e.i(584139), eW = e.i(792276), ez = e.i(87959), eN = e.i(849988), eL = e.i(343094), eF = e.i(853361), eX = e.i(349324), eU = e.i(218945), eB = e.i(583389);
  e.s(["f", 0, ({ editor: e3 }) => {
    let t2 = (0, eN.c)(), { isOpen: r2, onOpen: n2, onClose: f2 } = (0, eR.f)(), h2 = (0, eU.C)(), { toggleBuddyChatPanel: p2 } = (0, eM.C)(), m2 = (0, u.g)((0, eF.t)(eM.M)), j2 = (0, ez.l)("isLoading", false), b2 = (0, u.g)(eX.Q), v2 = (0, u.g)(T.CM), { isOpen: y2, onOpen: w2, onClose: C2 } = (0, eR.f)(), S2 = (({ onTranslateOpen: e6 }) => (0, E.useMemo)(() => [{ key: "writing", label: () => d.X._({ id: "4kJRen" }), operations: eB.f.writing.map((t3) => ({ key: t3.key, label: t3.label, icon: t3.icon, checkEnabled: t3.checkEnabled, onQuickAction: (i2, r3) => {
      if ("edit.translate" === r3.key) return void e6();
      let n3 = t3.instructionsTrans();
      i2({ message: d.X._({ id: "-ONYzO", values: { instruction: n3 } }) });
    } })) }], [e6]))({ onTranslateOpen: w2 }), k2 = (0, eL.f)();
    return t2 ? (0, i.jsxs)(eT.f, { isDark: h2, children: [(0, i.jsx)(i.Fragment, { children: (0, i.jsx)(x.f, { direction: "column", children: (0, i.jsxs)(L.f, { isAttached: true, size: "sm", children: [(0, i.jsx)(l.f, { label: (0, i.jsx)(a.O, { id: "iUd9d4", values: { AGENT_PROPER_NOUN: I.Hq } }), shortcut: (0, eP.e)("Mod+E"), children: (0, i.jsx)(g.f, { as: c.B, position: "relative", "aria-label": "slide" === v2 ? d.X._({ id: "pbbNsY" }) : d.X._({ id: "y7_1e5" }), "data-testid": "edit-all-cards-with-ai-button", onClick: () => {
      p2({ disableTransition: true });
    }, leftIcon: j2 ? (0, i.jsx)(eA.f, { size: "xs" }) : (0, i.jsx)(o.f, { icon: s.zz, fixedWidth: true }), borderInlineEndWidth: 0, borderInlineEndRadius: 0, fontWeight: "normal", children: I.Hq }) }), (0, i.jsx)(eW.f, { title: "slide" === v2 ? d.X._({ id: "NmDJA8" }) : d.X._({ id: "SQWxS5" }), placeholder: d.X._({ id: "n64L59" }), editor: e3, placement: "bottom-end", isOpen: r2, onOpen: n2, onClose: f2, trigger: (0, i.jsx)(F.f, { "aria-label": "slide" === v2 ? d.X._({ id: "pbbNsY" }) : d.X._({ id: "y7_1e5" }), icon: (0, i.jsx)(o.f, { icon: s.dH }), size: "sm", borderStartRadius: 0, isDisabled: m2 || j2 }), actionGroups: S2 })] }) }) }), y2 && (0, i.jsx)(eD.f, { isSite: !!b2, isFullDoc: true, onClose: C2, startTranslation: (e6) => {
      let t3 = e6.displayNameLocalized();
      k2({ message: b2 ? d.X._({ id: "DyuWOg", values: { languageName: t3 } }) : d.X._({ id: "m_ucUH", values: { languageName: t3 } }) }), C2();
    } })] }) : null;
  }], 591420);
  var eG = e.i(203828), eH = e.i(248385), eV = e.i(664183), e$ = e.i(135761), eK = e.i(227020), eq = e.i(82050), eJ = e.i(237775);
  e.i(195305);
  var eQ = e.i(865799), eY = e.i(707065), eZ = e.i(994633);
  let e0 = eY.q`
  from { transform: translateX(-101%); }
  to { transform: translateX(101%); }
`, e1 = ({ type: e3 }) => {
    let t2 = (0, ek.S)("editorUpsell"), { product: r2, isProductLoading: n2, openUpsellModal: d2 } = (0, A.l)(), c2 = (0, eZ.X)();
    return t2 === e3 && !n2 && null === r2 && c2 ? "badge" === e3 ? (0, i.jsx)(eQ.f, { colorScheme: "gray", variant: "subtle", fontSize: "xs", px: 1.5, py: 0.5, borderRadius: "md", cursor: "pointer", _hover: { bg: "gray.200" }, onClick: () => {
      d2({ segmentEvent: R.o.GAMMA_PRO_UPSELL_CALLOUT_EDITOR_TOPBAR, upsellLocation: "editorTopbar", targetFeature: null });
    }, children: I.$b }) : "upgrade" === e3 ? (0, i.jsx)(l.f, { placement: "bottom", label: (0, i.jsx)(a.O, { id: "xevJgf" }), children: (0, i.jsx)(g.f, { size: "sm", fontWeight: "normal", borderRadius: "8px", bg: "purple.100", color: "purple.800", borderWidth: "1px", borderStyle: "solid", borderColor: "purple.300", leftIcon: (0, i.jsx)(o.f, { icon: s.LZ }), position: "relative", overflow: "hidden", _hover: { bg: "purple.100", borderColor: "purple.300" }, _active: { bg: "purple.100", borderColor: "purple.300" }, sx: { "&::before": { content: '""', position: "absolute", inset: 0, bg: "purple.200", transform: "translateX(-101%)", zIndex: 0 }, "&:hover::before": { animation: `${e0} 1200ms cubic-bezier(0.22, 1, 0.36, 1) 1` }, "& > *": { position: "relative", zIndex: 1 } }, onClick: () => {
      d2({ segmentEvent: R.o.GAMMA_PRO_UPSELL_CALLOUT_EDITOR_TOPBAR, upsellLocation: "editorTopbar", targetFeature: null });
    }, children: (0, i.jsx)(p.f, { as: "span", position: "relative", zIndex: 1, children: (0, i.jsx)(a.O, { id: "WbNxKP" }) }) }) }) : null : null;
  };
  e.s(["f", 0, e1], 717930);
  var e5 = e.i(908369);
  e.s(["f", 0, ({ file: e3, canEditFile: t2, currentPageId: r2, isPagesPanelOpen: n2, togglePagesPanel: a2, showBadgeUpsell: f2 = false }) => {
    let { isEmbedded: h2 } = (0, eU.L)(), { user: g2 } = (0, et.G)(), { confirmNavigation: m2 } = (0, ei.U)(), { push: j2 } = (0, eG.useRouter)(), v2 = r2 ?? e3.mainPageId, y2 = (0, u.g)(eq.Q), w2 = (0, u.g)(T.U4), C2 = (0, eK.f)(e3.pages.some((e6) => e6.id === v2) && y2?.id === v2 ? y2 : void 0, { allowMissingCanvasCards: true, liveCanvasCards: w2 }), S2 = (0, u.g)(eq.u), k2 = (0, eJ.C)(e3), O2 = (0, u.g)(T.Uf);
    return h2 ? null : (0, i.jsx)(x.f, { flex: 1, h: 8, minW: 0, children: (0, i.jsxs)(b.f, { w: "100%", minW: 0, spacing: [1, 2], px: [2, 3], alignItems: "center", children: [g2 && (0, i.jsx)(e$.f, { onClick: (e6, t3) => {
      !e6.shiftKey && (e6.metaKey || e6.ctrlKey) || (e6.preventDefault(), m2().then(() => {
        j2(t3);
      }));
    } }), (0, e5.f)({ canEditFile: t2, hasMultiplePages: S2, isTemplate: k2, isPresentMode: O2 }) && (0, i.jsx)(p.f, { position: "relative", children: (0, i.jsx)(l.f, { label: d.X._({ id: "XQ2TDt" }), children: (0, i.jsx)(c.n, { "aria-label": d.X._({ id: "NoSuez" }), onClick: () => a2?.({ disableTransition: true }), isSelected: n2, icon: (0, i.jsx)(o.f, { icon: s.zM }), border: "none", "data-guider-highlight": "doc-title-breadcrumb" }) }) }), (0, i.jsx)(eV.f, { file: e3, currentPageId: r2, showLongTitle: !t2, showTitleStack: !n2 && S2 }), C2 && (0, i.jsx)(eH.t, { labelFor: k2 ? "template" : "file", flexShrink: 0, convertSurface: "editor_toolbar", convertFile: { ...e3, isTemplate: k2, canEdit: t2 } }), f2 && (0, i.jsx)(e1, { type: "badge" })] }) });
  }], 156918);
  var e8 = e.i(428624);
  let e2 = ej.f.create(p.f);
  e.s(["f", 0, () => {
    let e3 = (0, u.g)(T.U$), t2 = (0, u.g)(T.La), r2 = e3 && t2;
    return (0, i.jsx)(ex.f, { initial: false, children: r2 && (0, i.jsx)(e2, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, position: "fixed", pointerEvents: "none", bg: e3.color, top: 0, insetStart: 0, insetEnd: 0, h: "4px", zIndex: e8.f.toolbar }) });
  }], 559454);
  var e4 = e.i(575084);
  e.s(["f", 0, (e3, t2 = false) => ({ [ep.f.DOC_VIEW]: { buttonLabel: "present" === e3 ? (0, i.jsx)(a.O, { id: "eZb-lw" }) : (0, i.jsx)(a.O, { id: "rdUucN" }), shortcutIcon: e4.MP, shortcutKeys: (0, eP.e)("Mod+Enter"), shortcutLabel: "present" === e3 ? (0, i.jsx)(a.O, { id: "MF-p5R" }) : (0, i.jsx)(a.O, { id: "V76CPb" }) }, [ep.f.SLIDE_VIEW]: { buttonLabel: (0, i.jsx)(a.O, { id: "ydzS9x" }), shortcutIcon: e4.Qy, shortcutKeys: t2 ? (0, eP.e)("Mod+x") : "Esc", shortcutLabel: t2 ? (0, i.jsx)(a.O, { id: "j90mQF" }) : (0, i.jsx)(a.O, { id: "IkakN2" }) }, [ep.f.DOC_PREVIEW]: { buttonLabel: (0, i.jsx)(a.O, { id: "ydzS9x" }), shortcutIcon: e4.Qy, shortcutKeys: "Esc", shortcutLabel: (0, i.jsx)(a.O, { id: "nN6ipi" }) } })], 154615);
}, 338864, (e) => {
  "use strict";
  e.s(["L", () => O, "M", () => k], 338864);
  var t = e.i(391398), i = e.i(428683), r = e.i(613616);
  e.i(314572);
  var n = e.i(133350), s = e.i(636339), o = e.i(835128), l = e.i(408122), a = e.i(615505), d = e.i(191788), c = e.i(418755), u = e.i(335884), f = e.i(598401), h = e.i(529232), p = e.i(551880), g = e.i(154759), m = e.i(977581);
  e.i(936221);
  var x = e.i(88279);
  let j = { margin: "0 !important", background: "none !important", border: "0 none !important", padding: "0 !important", textAlign: "start" }, b = { fontFamily: "var(--chakra-fonts-body) !important", fontWeight: "500", lineHeight: "1.5 !important", textTransform: "none", letterSpacing: "normal !important", color: "gray.700 !important", background: "none !important", border: "0 none !important", content: '""' }, v = { ".gml-paragraph-wrapper,.gml-heading-wrapper,.gml-title-wrapper,.gml-todo-wrapper,.gml-numbered-wrapper,.gml-bullet-wrapper": { ...j, margin: 0, my: "0.75em", ":first-child": { mt: "0px !important" }, ":last-child": { mb: "0px !important" } }, ".gml-paragraph,.gml-heading,.gml-title,.gml-todo,.gml-numbered,.gml-bullet": b, ".gml-paragraph": { fontSize: "1em" }, ".gml-heading,.gml-title": { fontWeight: "bold" }, ".gml-heading-wrapper,.gml-title-wrapper": { lineHeight: "1.25", "h1.heading": { fontSize: "1.5em" }, "h2.heading": { fontSize: "1.25em" }, "h3.heading": { fontSize: "1.125em" }, "h4.heading": { fontSize: "1em" } }, ".gml-title-wrapper": { ".title": { fontSize: "1.75em" }, '.title[data-size="md"]': { fontSize: "1.75em" }, '.title[data-size="lg"]': { fontSize: "2em" }, '.title[data-size="xl"]': { fontSize: "2.25em" } }, a: { ...b, color: "var(--chakra-colors-blue-500) !important", "&:hover": { textDecoration: "underline" }, '&[href=""]': { textDecorationStyle: "dashed" }, cursor: "pointer" }, ".mention": { bgColor: "trueblue.50", whiteSpace: "break-spaces" }, code: { "--code-inline-bg": "var(--chakra-colors-trueblue-50)" } }, y = { ".gml-paragraph-wrapper,.gml-heading-wrapper,.gml-title-wrapper,.gml-todo-wrapper,.gml-numbered-wrapper,.gml-bullet-wrapper": { ...j, margin: 0, my: "0.75em", ":first-child": { mt: "0px !important" }, ":last-child": { mb: "0px !important" } }, ".gml-paragraph,.gml-heading,.gml-title,.gml-todo,.gml-numbered,.gml-bullet": { ...b, color: "white !important" }, code: { "--code-inline-bg": "var(--chakra-colors-whiteAlpha-100)", "--code-inline-fg": "var(--chakra-colors-gray-200)" }, ".gml-todo .gml-todo__checkbox-control[data-checked]": { backgroundColor: "var(--chakra-colors-whiteAlpha-100)", color: "var(--chakra-colors-white)" } };
  var w = e.i(785872), C = e.i(614361);
  let S = ({ innerEditor: e2, isEditable: i2 }) => {
    let r2 = (0, d.useRef)(false);
    return (0, o.f)((e3) => {
      e3.shouldUseLiteMenus = true, e3.isEditable !== i2 && (e3.setEditable(i2), e3.view.dispatch(e3.state.tr));
    }, [i2]), (0, o.f)((e3) => {
      i2 && !r2.current && (e3.commands.focus("end"), r2.current = true);
    }, [i2]), (0, t.jsx)(n.f, { editor: e2, className: "highlight-mask", style: { height: "100%" } });
  }, k = ({ notesSx: e2, isDark: i2, children: n2, showHint: s2, placeholderText: o2 }) => {
    let a2 = (({ isDark: e3 = false }) => ({ ".ProseMirror": { height: "100%" }, ...v, "--box-border-radius": "var(--chakra-radii-sm)", "--link-color": e3 ? "var(--chakra-colors-trueblue-100)" : "var(--chakra-colors-trueblue-500)", ".gml-todo .gml-todo__checkbox-control:not([data-checked])": { borderColor: e3 ? "whiteAlpha.300" : "gray.200" }, "--body-color-inverted": e3 ? "black" : "white", ".gml-divider__rule": { width: "100%", height: "0.075em", marginInline: 0, borderRadius: 0, backgroundColor: e3 ? "whiteAlpha.500" : "gray.400", backgroundImage: "none" }, ...e3 ? y : {}, ".gml-bullet-wrapper, .gml-numbered-wrapper, .gml-todo-wrapper": { my: "0.35em" }, ".is-selecting-node": { "[data-selection-ring]": { _before: { content: '""', position: "absolute", inset: 0, borderRadius: "inherit", outline: "2px solid", outlineColor: e3 ? "trueblue.100" : "trueblue.300", pointerEvents: "none", zIndex: 1 } }, '[data-selection-ring="padded"]': { _before: { outlineOffset: "0.25em" } } } }))({ isDark: i2 });
    return (0, t.jsx)(r.f, { className: "card-notes-editor", overflowY: "auto", border: "1px solid", borderColor: i2 ? "gray.600" : "gray.200", borderRadius: "md", flex: 1, p: 4, wordBreak: "break-word", sx: { ".gml-paragraph-wrapper.first-block.last-block.is-empty::before": { ...g.h, content: `"${o2}"` }, ...a2, ...e2, _before: s2 ? { ...g.h, top: 4, left: 4, height: "auto", width: "auto", content: `"${l.X._({ id: "CvH5f_" })}"` } : {} }, pos: "relative", children: n2 });
  }, O = (0, d.memo)(({ isEditable: e2, notesSx: n2, node: o2, getPos: g2, canShowEditHint: j2 = false, isDark: b2 = false }) => {
    let v2 = (0, c.g)(p.DZ), y2 = e2 && !v2, O2 = (0, u.T)(), { editor: E } = (0, x.U)(), I = (0, C.f)(E, "cardNotes", ["dropCursor", "smartLayout", "grid", "doc", "document", "card", "embed", "slashMenu", "mediaUpload", "GammaMention"], g2, o2, y2);
    (0, d.useLayoutEffect)(() => {
      let e3 = I?.view;
      if (!(e3 instanceof a.j) || e3.composing) return;
      let t2 = e3.state, i2 = o2.content.findDiffStart(t2.doc.content), r2 = o2.content.findDiffEnd(t2.doc.content);
      if (null !== i2 && null !== r2) {
        let { a: n3, b: s2 } = r2, l2 = i2 - Math.min(n3, s2);
        l2 > 0 && (n3 += l2, s2 += l2), e3.dispatch(t2.tr.replace(i2, s2, o2.slice(i2, n3)).setMeta(w.C, true).setMeta("preventAutolink", true));
      }
    }, [o2, I.view]);
    let _ = y2 ? l.X._({ id: "fnNtuR" }) : "Double click to edit", A = j2 && (0, m.a)(o2), R = (0, d.useMemo)(() => (0, h.x)(), []), T = (0, d.useMemo)(() => (0, h.p)(), []);
    return I ? (0, t.jsxs)(s.f, { editor: I, nodeViewComponents: R, markViewComponents: T, children: [(0, t.jsx)(k, { notesSx: n2, isDark: b2, showHint: A, placeholderText: _, children: (0, t.jsx)(r.f, { flex: 1, flexDirection: "column", children: (0, t.jsx)(S, { isEditable: y2, innerEditor: I }) }) }), I && y2 && !O2 && (0, t.jsx)(i.f, { children: (0, t.jsx)(f.f, { editor: I, appendToSelector: "[data-card-notes-bubble-menu-target]" }) })] }) : null;
  });
  O.displayName = "CardNotesEditor";
}, 76195, (e) => {
  "use strict";
  var t = e.i(82050), i = e.i(418755);
  e.i(195305);
  var r = e.i(994633), n = e.i(25747), s = e.i(576897);
  e.s(["w", 0, () => {
    let e2 = (0, i.g)(t.Q), r2 = e2?.docGenerateInput?.docGeneration;
    return r2?.generationType;
  }, "k", 0, () => {
    let e2 = (0, i.g)(t.Q), o = (0, i.g)(t.o), { user: l } = (0, n.G)(), a = (0, r.r)("manage", o) && !!l, d = e2?.docGenerateInput?.docGeneration;
    if (e2 && d && e2.createdBy?.id === l?.id && a) return (0, s.U)(d);
  }]);
}, 401009, 270308, 775386, 45660, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(918228), n = e.i(406112), s = e.i(191788), o = e.i(267153), l = e.i(682833), a = e.i(591338), d = e.i(344233), c = e.i(575084), u = e.i(541075);
  e.i(828525);
  var f = e.i(896620), h = e.i(203828), p = e.i(367792), g = e.i(76195), m = e.i(195305), x = e.i(25747);
  let j = ({ docId: e10 }) => {
    let i2 = (0, h.useRouter)(), { user: r2 } = (0, x.G)(), n2 = (0, g.w)();
    return "production" !== p.S.APPLICATION_ENVIRONMENT && r2?.id && n2 ? (0, t.jsx)(f.f, { label: "[EMPLOYEE ONLY] Judge brand fidelity", placement: "left", children: (0, t.jsx)(d.f, { isRound: true, size: "md", color: "red.500", "aria-label": "Judge brand fidelity", icon: (0, t.jsx)(u.f, { icon: c.bw }), onClick: () => i2.push(`/docs/${e10}/brand-eval`) }) }) : null;
  };
  var b = e.i(969641), v = e.i(402818), y = e.i(555145), w = e.i(382167), C = e.i(306841), S = e.i(977790), k = e.i(891494), O = e.i(882255), E = e.i(50034), I = e.i(887527), _ = e.i(654656), A = e.i(213548);
  e.i(378003);
  var R = e.i(264981);
  let T = ["chromeBoxes", "structure", "paintState", "dragSession", "dropVerdict", "dropZones", "modeBadges"], P = new class {
    transactions = [];
    consoleTally = /* @__PURE__ */ new Map();
    restoreDispatch = null;
    restoreConsole = null;
    lastFrameAt = 0;
    frameMs = 0;
    path = [];
    frames = [];
    marks = [];
    startedAt = 0;
    finishedMs = 0;
    frame = null;
    pointer = { x: -1, y: -1, buttons: 0 };
    flushTimer = null;
    relaySequence = 0;
    lastBytes = 0;
    input = null;
    scroller = null;
    truncated = false;
    listeners = [];
    get recording() {
      return null !== this.input;
    }
    get elapsedMs() {
      return this.input ? performance.now() - this.startedAt : this.finishedMs;
    }
    get samples() {
      return this.frames.length;
    }
    start() {
      if (this.input) return;
      this.startedAt = performance.now(), this.path = [], this.frames = [], this.marks = [], this.truncated = false, this.lastRecording = null, this.relaySequence = 0, this.scroller = (0, R.n)(), this.transactions = [], this.consoleTally.clear(), this.lastFrameAt = performance.now(), window.__pointerObserver?.resetObserver(), this.hookTransactions(), this.hookConsole();
      let e10 = (/* @__PURE__ */ new Date()).toISOString(), t2 = window.gammaEditorCore?.state?.doc?.toJSON() ?? null, i2 = (() => {
        try {
          let e11 = window.gammaEditorCore?.state?.selection;
          if ("number" != typeof e11?.from || "number" != typeof e11?.to) return null;
          return { kind: e11.constructor?.name === "NodeSelection" ? "node" : "text", from: e11.from, to: e11.to };
        } catch {
          return null;
        }
      })(), r2 = (0, R.$)();
      this.input = { formatVersion: 1, capabilities: { startDocument: !!t2, startSelection: !!i2, recordedTheme: !!r2 }, id: `session-${e10.replace(/[:.]/g, "-")}`, recordedAt: e10, url: window.location.href, docPath: `${window.location.pathname}${window.location.search}`, viewport: { width: window.innerWidth, height: window.innerHeight }, cardId: document.querySelector(".gml-card[data-card-id]")?.getAttribute("data-card-id") ?? null, scrollerSelector: (0, R.X)(this.scroller), startDoc: t2, startSelection: i2, theme: r2 };
      let n2 = (e11, t3) => {
        window.addEventListener(e11, t3, { capture: true, passive: true }), this.listeners.push(() => window.removeEventListener(e11, t3, true));
      };
      for (let e11 of (n2("pointermove", (e12) => {
        this.pointer = { x: e12.clientX, y: e12.clientY, buttons: e12.buttons };
      }), n2("pointerdown", (e12) => {
        this.pointer = { x: e12.clientX, y: e12.clientY, buttons: e12.buttons }, this.mark({ kind: "down", x: e12.clientX, y: e12.clientY });
      }), n2("pointerup", (e12) => {
        this.pointer = { x: e12.clientX, y: e12.clientY, buttons: e12.buttons }, this.mark({ kind: "up", x: e12.clientX, y: e12.clientY });
      }), n2("click", (e12) => this.mark({ kind: "click", x: e12.clientX, y: e12.clientY })), n2("dblclick", (e12) => this.mark({ kind: "dblclick", x: e12.clientX, y: e12.clientY })), n2("keydown", (e12) => this.mark({ kind: "key", key: e12.key, mods: (0, R.b)(e12) })), n2("scroll", () => this.mark({ kind: "scroll" })), n2("paste", (e12) => this.mark({ kind: "paste", text: e12.clipboardData?.getData("text/plain")?.slice(0, 4e3) })), ["dragstart", "dragover", "drop", "dragend"])) n2(e11, (t3) => {
        if ("dragover" === e11) {
          let e12 = this.marks[this.marks.length - 1], t4 = performance.now() - this.startedAt;
          if (e12?.kind === "dragover" && t4 - e12.t < 100) return;
        }
        this.mark({ kind: e11, x: t3.clientX, y: t3.clientY });
      });
      let s2 = () => {
        let e11 = performance.now();
        this.frameMs = Math.round(e11 - this.lastFrameAt), this.lastFrameAt = e11, this.sample(), this.frame = requestAnimationFrame(s2);
      };
      this.frame = requestAnimationFrame(s2), this.flushTimer = window.setInterval(() => void this.flush(false), 4e3);
    }
    async stop() {
      if (!this.input) return null;
      for (let e11 of (this.finishedMs = performance.now() - this.startedAt, null != this.frame && cancelAnimationFrame(this.frame), null != this.flushTimer && window.clearInterval(this.flushTimer), this.frame = null, this.flushTimer = null, this.listeners)) e11();
      this.listeners = [], this.restoreDispatch?.(), this.restoreDispatch = null, this.restoreConsole?.(), this.restoreConsole = null;
      let e10 = await this.flush(true);
      return this.input = null, e10;
    }
    lastRecording = null;
    hookTransactions() {
      let e10 = window.gammaEditorCore?.view;
      if (!e10) return;
      let t2 = e10.dispatch.bind(e10);
      e10.dispatch = (e11) => {
        try {
          let t3 = e11.selection, i2 = t3?.node?.type?.name;
          this.transactions.push({ t: Math.round(performance.now() - this.startedAt), docChanged: !!e11.docChanged, steps: e11.steps?.length ?? 0, stepKinds: (e11.steps ?? []).map((e12) => e12?.constructor?.name ?? "?").slice(0, 6), selection: i2 ? `${t3?.constructor?.name}:${i2}` : t3?.constructor?.name ?? "unknown", meta: Object.keys(e11.meta ?? {}).slice(0, 8) });
        } catch {
        }
        t2(e11);
      }, this.restoreDispatch = () => {
        e10.dispatch = t2;
      };
    }
    hookConsole() {
      let e10 = ["log", "info", "warn", "error"], t2 = {};
      for (let i2 of e10) {
        let e11 = console[i2].bind(console);
        t2[i2] = e11, console[i2] = (...t3) => {
          try {
            let e12 = t3.map((e13) => "string" == typeof e13 ? e13 : e13?.message ?? typeof e13).join(" ").slice(0, 160), r2 = `${i2}:${e12}`, n2 = Math.round(performance.now() - this.startedAt), s2 = this.consoleTally.get(r2);
            s2 ? (s2.count++, s2.lastT = n2) : this.consoleTally.size < 200 && this.consoleTally.set(r2, { text: e12, level: i2, count: 1, firstT: n2, lastT: n2 });
          } catch {
          }
          e11(...t3);
        };
      }
      this.restoreConsole = () => {
        for (let i2 of e10) {
          let e11 = t2[i2];
          e11 && (console[i2] = e11);
        }
      };
    }
    mark(e10) {
      this.input && this.marks.push({ t: Math.round(performance.now() - this.startedAt), ...e10 });
    }
    sample() {
      if (!this.input || this.pointer.x < 0) return;
      if (this.frames.length >= 8e3) {
        this.truncated = true;
        return;
      }
      let e10 = performance.now(), t2 = this.frameMs, i2 = Math.round(e10 - this.startedAt), r2 = Math.round(this.pointer.x), n2 = Math.round(this.pointer.y);
      this.path.push({ t: i2, x: r2, y: n2, buttons: this.pointer.buttons, scrollTop: Math.round(this.scroller?.scrollTop ?? window.scrollY ?? 0), scrollLeft: Math.round(this.scroller?.scrollLeft ?? window.scrollX ?? 0) });
      let s2 = window.__pointerObserver?.observeFrame({ t: i2, x: r2, y: n2, buttons: this.pointer.buttons, frameMs: t2, nowMs: e10 });
      s2 && this.frames.push(s2);
    }
    lastError = null;
    snapshot() {
      return this.input ? this.build(true, this.input, this.relaySequence) : this.lastRecording;
    }
    build(e10, t2, i2) {
      return { input: { ...t2, path: this.path, marks: this.marks, ...this.truncated ? { truncated: true } : {} }, observation: { inputId: t2.id, recordedAt: t2.recordedAt, commit: p.S.GIT_SHA ?? null, source: "hand", complete: e10, relaySequence: i2, frames: this.frames, endDoc: e10 ? window.gammaEditorCore?.state?.doc?.toJSON() ?? null : null, transactions: this.transactions, console: [...this.consoleTally.values()].sort((e11, t3) => t3.count - e11.count), manifest: { origin: window.location.origin, userAgent: navigator.userAgent, apiHost: p.S.API_HOST ?? null, viewport: { width: window.innerWidth, height: window.innerHeight }, devicePixelRatio: window.devicePixelRatio } } };
    }
    async flush(e10) {
      if (!this.input || !this.frames.length && !e10) return null;
      let t2 = ++this.relaySequence, { input: i2, observation: r2 } = this.build(e10, this.input, t2);
      e10 && (this.lastRecording = { input: i2, observation: r2 });
      let n2 = JSON.stringify({ final: e10, input: i2, observation: { ...r2, frames: ((e11) => {
        let t3 = [], i3 = {};
        for (let r3 of e11) {
          let e12 = { ...r3 };
          for (let t4 of T) {
            if (!(t4 in r3)) continue;
            let n3 = JSON.stringify(r3[t4]);
            i3[t4] === n3 && delete e12[t4], i3[t4] = n3;
          }
          t3.push(e12);
        }
        return t3;
      })(r2.frames) } });
      this.lastBytes = n2.length;
      try {
        let e11 = await fetch("/api/dev/pointer-trace", { method: "POST", headers: { "Content-Type": "application/json" }, body: n2 });
        if (!e11.ok) return this.lastError = 413 === e11.status ? `the recording is too big for the dev route (${Math.round(this.lastBytes / 1024)}KB)` : `the dev route answered ${e11.status}`, null;
        return this.lastError = null, (await e11.json()).observation ?? null;
      } catch (e11) {
        return this.lastError = e11 instanceof Error ? e11.message : "the write failed", null;
      }
    }
  }();
  var D = e.i(82050), M = e.i(418755), W = e.i(258518);
  let z = (0, s.lazy)(() => e.A(70035).then((e10) => ({ default: e10.AgentFeedbackModal }))), N = (e10) => {
    let t2 = Math.floor(e10 / 1e3);
    return `${Math.floor(t2 / 60)}:${String(t2 % 60).padStart(2, "0")}`;
  }, L = () => {
    let r2, [n2, o2] = (0, s.useState)(P.recording ? "recording" : "idle"), [l2, a2] = (0, s.useState)(false), [h2, g2] = (0, s.useState)(0), [x2, j2] = (0, s.useState)(0), [R2, T2] = (0, s.useState)(0), [L2, F2] = (0, s.useState)(null), [X2, U2] = (0, s.useState)(false), [B2, G2] = (0, s.useState)(false), [H2, V2] = (0, s.useState)(false), [$2, K2] = (0, s.useState)(null), [q2, J2] = (0, s.useState)(null), Q2 = (r2 = (0, M.Q)(), (0, s.useCallback)(async () => {
      let t2 = P.snapshot();
      if (!t2) return { ok: false, reason: "there is no recording to report" };
      let i2 = (0, D.A)(r2.getState()), n3 = i2?.id ?? (0, m.x)();
      if (!n3) return { ok: false, reason: "no workspace in this context, so there is nowhere to upload it" };
      if (!p.S.TRANSLOADIT_FILE_TEMPLATE_ID) return { ok: false, reason: "NEXT_PUBLIC_TRANSLOADIT_FILE_TEMPLATE_ID is not set in this environment" };
      try {
        await (0, W.f)(p.S.TRANSLOADIT_FILE_TEMPLATE_ID);
      } catch (e10) {
        return { ok: false, reason: `this client cannot sign uploads (${e10 instanceof Error ? e10.message : String(e10)}) \u2014 check that you are logged in and the server has TRANSLOADIT_AUTH_SECRET set.` };
      }
      let s2 = (0, A.y)(t2.input.id), o3 = new File([JSON.stringify((0, A.M)(t2.input, t2.observation))], s2, { type: "application/json" }), { uploadFile: l3 } = await e.A(702469);
      return new Promise((e10) => {
        let t3 = window.setTimeout(() => e10({ ok: false, reason: "the upload timed out after 60s" }), 6e4), i3 = (i4) => {
          window.clearTimeout(t3), e10(i4);
        };
        try {
          l3(o3, n3, { onUploadComplete: (e11) => i3({ ok: true, file: { name: s2, url: e11.src } }), onUploadFailed: (e11) => i3({ ok: false, reason: e11 ?? "the upload failed" }) }, "node", "json", p.S.TRANSLOADIT_FILE_TEMPLATE_ID);
        } catch (e11) {
          i3({ ok: false, reason: e11 instanceof Error ? e11.message : "the upload was rejected" });
        }
      });
    }, [r2]));
    (0, s.useEffect)(() => {
      if ("recording" !== n2) return;
      let e10 = () => {
        g2(P.elapsedMs), j2(P.samples), T2(Math.round(P.lastBytes / 1024)), F2(P.lastError), U2(P.truncated);
      };
      e10();
      let t2 = window.setInterval(e10, 1e3);
      return () => window.clearInterval(t2);
    }, [n2]);
    let Y2 = (0, s.useCallback)(() => {
      a2(false), J2(null), K2(null), F2(null), U2(false), T2(0), g2(0), j2(0), P.start(), o2("recording");
    }, []), Z2 = (0, s.useCallback)(async () => {
      let e10 = await P.stop();
      o2("done"), g2(P.elapsedMs), j2(P.samples), T2(Math.round(P.lastBytes / 1024)), F2(e10 ? null : P.lastError ?? "no file written"), a2(true);
    }, []), ee2 = (0, s.useCallback)(() => {
      var e10;
      let t2, i2, r3 = P.snapshot();
      if (!r3) return void K2("there is no recording to download");
      let n3 = (0, A.y)(r3.input.id);
      e10 = JSON.stringify((0, A.M)(r3.input, r3.observation)), t2 = URL.createObjectURL(new Blob([e10], { type: "application/json" })), (i2 = document.createElement("a")).href = t2, i2.download = n3, i2.style.display = "none", document.body.appendChild(i2), i2.click(), i2.remove(), URL.revokeObjectURL(t2);
    }, []), et2 = (0, s.useCallback)(async () => {
      G2(true), K2(null);
      try {
        let e10 = await Q2();
        J2(e10.ok ? e10.file : null), K2(e10.ok ? null : e10.reason), V2(true);
      } finally {
        G2(false);
      }
    }, [Q2]), ei2 = "recording" === n2;
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(C.f, { isOpen: l2, onClose: () => a2(false), placement: "left", closeOnBlur: false, children: [(0, t.jsx)(E.f, { children: (0, t.jsx)(i.f, { children: ei2 ? (0, t.jsx)(b.f, { size: "md", borderRadius: "full", colorScheme: "red", onClick: Z2, "aria-label": "Stop recording", leftIcon: (0, t.jsx)(u.f, { icon: c.Qy }), children: (0, t.jsxs)(y.f, { spacing: 2, children: [(0, t.jsx)(i.f, { as: "span", w: "8px", h: "8px", borderRadius: "full", bg: "white", sx: { animation: "gamma-rec-pulse 1.4s ease-in-out infinite", "@keyframes gamma-rec-pulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.25 } } } }), (0, t.jsx)(I.f, { sx: { fontVariantNumeric: "tabular-nums" }, children: N(h2) }), R2 > 0 && (0, t.jsxs)(I.f, { fontSize: "xs", opacity: 0.8, children: [R2, " KB"] })] }) }) : (0, t.jsx)(f.f, { label: "[EMPLOYEE ONLY] Record pointer session", placement: "left", children: (0, t.jsx)(d.f, { isRound: true, size: "md", color: "orange.600", "aria-label": "Record pointer session", icon: (0, t.jsx)(u.f, { icon: c.ow }), onClick: "done" === n2 ? () => a2((e10) => !e10) : Y2 }) }) }) }), (0, t.jsxs)(O.f, { width: "320px", fontSize: "sm", children: [(0, t.jsx)(S.f, {}), (0, t.jsx)(k.f, { children: (0, t.jsxs)(_.f, { align: "stretch", spacing: 3, children: [(0, t.jsxs)(i.f, { children: [(0, t.jsx)(I.f, { fontWeight: "bold", children: "Pointer recording" }), (0, t.jsxs)(I.f, { color: "gray.500", fontSize: "xs", children: [N(h2), " \xB7 ", x2, " samples", R2 > 0 ? ` \xB7 ${R2} KB` : ""] })] }), L2 && (0, t.jsxs)(y.f, { align: "start", spacing: 2, color: "orange.500", children: [(0, t.jsx)(i.f, { pt: "2px", children: (0, t.jsx)(u.f, { icon: c.AF }) }), (0, t.jsxs)(I.f, { fontSize: "xs", lineHeight: "short", children: ["Not saved to disk \u2014 ", L2, ". Download or report it before you navigate away; this tab is the only copy."] })] }), X2 && (0, t.jsx)(I.f, { fontSize: "xs", color: "orange.500", lineHeight: "short", children: "Hit the sample ceiling, so the end of the session was not recorded. Record a shorter one." }), (0, t.jsxs)(_.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(b.f, { size: "sm", variant: "outline", justifyContent: "flex-start", leftIcon: (0, t.jsx)(u.f, { icon: c.f4 }), onClick: ee2, children: "Download .json" }), (0, t.jsxs)(I.f, { fontSize: "xs", color: "gray.500", ps: 1, mt: "-1", children: ["Hand to an agent \u2014 ", (0, t.jsx)("code", { children: "import.mjs <file>" })] }), (0, t.jsx)(b.f, { size: "sm", variant: "outline", justifyContent: "flex-start", leftIcon: (0, t.jsx)(u.f, { icon: c.iZ }), onClick: et2, isLoading: B2, loadingText: "Uploading recording", children: "Report to Slack\u2026" }), (0, t.jsx)(I.f, { fontSize: "xs", color: "gray.500", ps: 1, mt: "-1", children: "Asks what you expected to happen" })] }), $2 && (0, t.jsxs)(I.f, { fontSize: "xs", color: "orange.500", lineHeight: "short", children: ["The recording did not upload \u2014 ", $2, ". A report will still send, without it."] }), q2 && (0, t.jsxs)(I.f, { fontSize: "xs", color: "green.500", lineHeight: "short", children: ["Recording uploaded.", " ", (0, t.jsx)(w.f, { href: q2.url, isExternal: true, textDecoration: "underline", children: "link" }), " ", "\u2014 this stays valid even if sending to Slack fails, so it can be pasted anywhere."] }), (0, t.jsx)(v.f, {}), (0, t.jsxs)(y.f, { justify: "space-between", children: [(0, t.jsx)(b.f, { size: "xs", variant: "ghost", leftIcon: (0, t.jsx)(u.f, { icon: c.Xd }), onClick: Y2, children: "Record again" }), (0, t.jsx)(b.f, { size: "xs", variant: "ghost", colorScheme: "gray", leftIcon: (0, t.jsx)(u.f, { icon: c.ff }), onClick: () => {
      o2("idle"), a2(false);
    }, children: "Discard" })] })] }) })] })] }), H2 && (0, t.jsx)(s.Suspense, { fallback: null, children: (0, t.jsx)(z, { isOpen: true, onClose: () => V2(false), source: "editor", initialTitle: "Pointer recording", notesPrompt: { label: "What did you expect to happen?", placeholder: 'The recording already shows what DID happen. Describe what you expected instead \u2014 e.g. "when I hover between two cells I expect a resize handle, and nothing appeared."' }, extraFiles: q2 ? [q2] : void 0 }) })] });
  }, F = () => p.S.DEBUG_ENABLED ? (0, t.jsx)(L, {}) : null;
  var X = e.i(676019), U = e.i(676828), B = e.i(222625), G = e.i(470020), H = e.i(45646), V = e.i(935020), $ = e.i(892194), K = e.i(876533), q = e.i(358280), J = e.i(113335), Q = e.i(501013), Y = e.i(584139), Z = e.i(703264), ee = e.i(530824), et = e.i(823995), ei = e.i(434057), er = e.i(454874), en = e.i(325059), es = e.i(103104), eo = e.i(15464), el = e.i(78387), ea = e.i(283591), ed = e.i(428624), ec = e.i(551880), eu = e.i(792565), ef = e.i(907839), eh = e.i(248606);
  let ep = "onboarding-checklist-popover-content";
  var eg = e.i(953426), em = e.i(876415), ex = e.i(29215), ej = e.i(514791);
  let eb = ({ item: e10, itemKey: i2, onButtonClick: n2 }) => {
    let o2 = (0, $.W)("gray.700", "gray.200"), l2 = (0, $.W)("gray.500", "gray.400"), a2 = (0, $.W)("gray.400", "gray.300"), d2 = (0, s.useCallback)(() => {
      (0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_ITEM_LEARN_MORE_CLICKED, { item: i2 });
    }, [i2]);
    return (0, t.jsx)(k.f, { overflowY: "auto", "data-id": "onboarding-checklist-item-detail", sx: { kbd: { color: "gray.700" } }, children: (0, t.jsxs)(r.f, { spacing: 4, py: 2, children: [(0, t.jsx)(ej.f, { ratio: 16 / 9, children: (0, t.jsxs)("video", { autoPlay: true, loop: true, muted: true, playsInline: true, controls: true, children: [(0, t.jsx)("source", { src: e10.mp4 }), (0, t.jsx)("source", { src: e10.webm })] }) }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)(U.f, { size: "md", children: e10.title }), (0, t.jsxs)(I.f, { fontSize: "sm", color: o2, children: [e10.detail && e10.detail, e10.learnMoreLink && (0, t.jsxs)(t.Fragment, { children: [" ", (0, t.jsxs)(w.f, { href: e10.learnMoreLink, isExternal: true, display: "inline-block", alignItems: "center", color: l2, textDecoration: "underline", _hover: { color: a2 }, verticalAlign: "text-top", fontSize: "xs", onClick: d2, children: [(0, t.jsx)(q.O, { id: "zwWKhA" }), " ", (0, t.jsx)(ex.f, {})] })] })] })] }), (0, t.jsx)(b.f, { variant: "solid", onClick: n2, size: "sm", id: "completeButton", children: (0, t.jsx)(q.O, { id: "76gPWk" }) })] }) });
  };
  var ev = e.i(654949), ey = e.i(775274), ew = e.i(524473);
  let eC = ({ item: e10, onClick: n2, itemKey: s2, isCompleted: o2, showPointer: l2 }) => {
    let a2 = (0, $.W)("gray.700", "white"), d2 = (0, $.W)("gray.700", "white"), c2 = (0, $.W)("blackAlpha.50", "elevation.4"), f2 = (0, $.W)("gray.400", "gray.500"), h2 = o2 ? f2 : a2, p2 = (0, $.W)("trueblue.50", "trueblue.50"), g2 = (0, en.i)();
    return (0, t.jsx)(b.f, { w: "calc(100% + var(--chakra-space-2))", py: 1, px: 1, mx: -1, my: -0.5, borderRadius: "md", variant: "link", alignItems: "flex-start", justifyContent: "flex-start", onClick: (e11) => {
      e11.stopPropagation(), n2();
    }, id: `checklist-item-${s2}`, textDecoration: "none", color: h2, _hover: { textDecoration: "none", color: d2, bgColor: c2 }, fontSize: "sm", fontWeight: "medium", css: { "--checklist-item-highlight-color": p2 }, className: o2 ? "highlight-animation" : "", whiteSpace: "normal", textAlign: "start", children: (0, t.jsxs)(r.f, { direction: "row", alignItems: "flex-start", spacing: 2, w: "100%", position: "relative", children: [(0, t.jsx)(i.f, { w: "fit-content", color: o2 ? f2 : h2, children: o2 ? (0, t.jsx)(u.f, { icon: ew.Ld, fixedWidth: true }) : (0, t.jsx)(u.f, { icon: ew.xl, fixedWidth: true }) }), (0, t.jsxs)(i.f, { children: [(0, t.jsx)(I.f, { pos: "relative", lineHeight: "1.5", display: "inline", ...o2 ? { background: "linear-gradient(currentColor, currentColor)", backgroundRepeat: "no-repeat", textDecoration: "none", backgroundPosition: "0% 50%", backgroundSize: "100% 2px", className: `strike-animation ${g2 ? "strike-animation-rtl" : ""}` } : {}, children: e10.title }), l2 && (0, t.jsx)(i.f, { display: "inline-block", position: "absolute", marginInlineStart: 2, className: g2 ? "pointer-animation-rtl" : "pointer-animation-ltr", lineHeight: 0, fontSize: "2xl", bottom: "10px", children: (0, t.jsx)("span", { role: "img", "aria-label": "show me how", children: g2 ? "\u{1F449}" : "\u{1F448}" }) })] })] }) });
  }, eS = ({ onMinimizeClick: e10, onListItemClick: n2, completedSteps: s2, steps: o2 }) => {
    let { progress: l2, stepCount: a2, totalSteps: f2 } = (0, eg.f)(), h2 = (0, $.W)("gray.400", "gray.600"), p2 = (0, $.W)("blackAlpha", "whiteAlpha");
    return (0, t.jsxs)(i.f, { children: [(0, t.jsx)(i.f, { position: "absolute", top: 1, insetInlineEnd: 2, zIndex: 3, children: (0, t.jsx)(d.f, { variant: "ghost", color: "currentColor", colorScheme: p2, isRound: false, size: "xs", icon: (0, t.jsx)(u.f, { icon: c.SD, fixedWidth: true }), "aria-label": "Minimize", onClick: e10 }) }, "onboarding-checklist-popover-minimize-button"), (0, t.jsx)(ev.f, { border: "0 none", children: (0, t.jsxs)(r.f, { spacing: 2, children: [(0, t.jsxs)(r.f, { direction: "row", alignItems: "baseline", justifyContent: "flex-start", children: [(0, t.jsx)(U.f, { size: "sm", children: (0, t.jsx)(q.O, { id: "ZDIydz" }) }), (0, t.jsx)(I.f, { fontSize: "xs", color: h2, children: (0, t.jsx)(q.O, { id: "llY0P5", values: { 0: String(a2), totalSteps: f2 } }) })] }), (0, t.jsx)(ey.f, { size: "sm", colorScheme: "green", value: l2, isAnimated: true, borderRadius: "full" })] }) }), (0, t.jsx)(k.f, { children: (0, t.jsx)(r.f, { spacing: 4, w: "100%", children: (0, t.jsx)(r.f, { spacing: 1, w: "100%", children: o2.map(([e11, i2]) => {
      let r2 = s2[e11], o3 = Object.entries(s2).find(([e12, t2]) => !t2), l3 = o3 && o3[0] === e11;
      return (0, t.jsx)(eC, { item: i2, onClick: () => {
        n2(e11);
      }, itemKey: e11, isCompleted: r2, showPointer: l3 }, e11);
    }) }) }) })] });
  };
  var ek = e.i(70588);
  let eO = ({ onEditClick: e10 }) => {
    let [o2, l2] = (0, eu.j)(ef.f.onboardingChecklistSteps, em.P), a2 = (0, ea.N)(), d2 = (0, M.g)(ec.CM), c2 = (0, s.useMemo)(() => (0, em.U)(d2), [d2]), u2 = (0, s.useMemo)(() => Object.entries(c2), [c2]), { togglePanel: f2, isPanelOpen: h2 } = (0, eo.U)(Y.M), p2 = (0, en.i)(), { isOpen: g2, onOpen: m2, onClose: x2, onToggle: j2 } = (0, n.f)({ id: "onboarding-checklist-popover" }), { isOpen: v2, onOpen: y2, onClose: S2 } = (0, n.f)({ id: "attached-helper-popover" }), [k2, E2] = (0, s.useState)(null), _2 = null !== k2 && c2[k2] || null, { rectAttrs: A2 } = (0, ee.f)({ selector: _2?.maskSelector }), { rectAttrs: R2 } = (0, ee.f)({ selector: `[data-id="${ek.O}"]` }), T2 = A2 || R2, P2 = (0, s.useCallback)(async (e11) => {
      "addMedia" === e11 && (h2 && f2({ override: "closed", disableTransition: true }), eh.f.emit("bringInsertWidgetToFront", { inFront: true }), await new Promise((e12) => setTimeout(e12, 500))), (0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_ITEM_VIEWED, { item: e11 }), E2(e11);
      let t2 = c2[e11];
      t2?.actionBefore && t2.actionBefore(), requestAnimationFrame(() => {
        y2();
      });
    }, [y2, h2, f2, c2]), D2 = (0, s.useCallback)((e11 = "btn") => {
      k2 && ((0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_ITEM_COMPLETED, { item: k2, method: e11 }), E2(null), S2(), l2({ ...o2, [k2]: true }), "addMedia" === k2 && eh.f.emit("bringInsertWidgetToFront", { inFront: false }));
    }, [o2, S2, k2, l2]), W2 = !!(v2 && _2), { reward: z2 } = (0, Q.f)("confettiOriginator", "confetti"), { reward: N2 } = (0, Q.f)("checklist-item-createFirstGamma", "confetti"), { isChecklistComplete: L2 } = (0, eg.f)();
    (0, s.useEffect)(() => {
      L2 && ((0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_COMPLETED), setTimeout(() => {
        z2();
      }, 500));
    }, [L2, z2]), (0, s.useEffect)(() => eh.f.on("toggleOpen", ({ behavior: e11 = "toggle", skipTracking: t2 = false }) => {
      if (!t2) {
        let t3 = { open: el.o.ONBOARDING_CHECKLIST_WIDGET_OPENED, close: el.o.ONBOARDING_CHECKLIST_WIDGET_CLOSED, toggle: g2 ? el.o.ONBOARDING_CHECKLIST_WIDGET_CLOSED : el.o.ONBOARDING_CHECKLIST_WIDGET_OPENED };
        (0, Z.f)(t3[e11]);
      }
      ({ open: () => {
        m2(), L2 && l2(em.P);
      }, close: x2, toggle: j2 })[e11]();
    }), [L2, g2, x2, m2, j2, l2]), (0, s.useEffect)(() => {
      eh.f.emit("isInOnboardingChecklist", g2);
    }, [g2]), (0, s.useEffect)(() => {
      let e11 = document.querySelector(`[data-id="${ep}"]`), t2 = e11?.closest(".chakra-popover__popper");
      t2 && (A2 ? t2.style.pointerEvents = "none" : t2.style.pointerEvents = "auto", k2 ? t2.style.zIndex = "1" : t2.style.zIndex = `${ed.f.onboardingChecklist}`);
    }, [k2, A2]);
    let F2 = (0, s.useCallback)(() => {
      _2?.skipCompleteStepOnMaskClick || D2("mask");
    }, [D2, _2]);
    (0, s.useEffect)(() => {
      g2 && !o2.createFirstGamma && (l2({ ...em.P, createFirstGamma: true }), (0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_ITEM_COMPLETED, { item: "createFirstGamma", method: "auto" }), N2());
    }, [o2.createFirstGamma, l2, N2, g2]);
    let X2 = (0, s.useCallback)(() => {
      (0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_CLOSED), x2();
    }, [x2]), ex2 = (0, et.f)(a2), ej2 = (0, $.W)("gray.500", "gray.400");
    return (0, t.jsxs)(K.f, { isDark: a2, children: [(0, t.jsxs)(C.f, { isOpen: g2, placement: "top", gutter: 8, children: [(0, t.jsx)(G.f, { children: (0, t.jsx)(ek.z, {}) }), (0, t.jsx)(V.f, { children: (0, t.jsx)(O.f, { "data-id": ep, marginInlineEnd: er.R, ...ex2, children: L2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(H.f, { fontSize: "xxs", zIndex: 3, onClick: x2 }), (0, t.jsxs)(r.f, { align: "center", justify: "flex-start", direction: "column", textAlign: "start", spacing: 4, py: 6, pb: 4, px: 4, children: [(0, t.jsxs)(r.f, { spacing: 2, children: [(0, t.jsx)(U.f, { size: "lg", id: "confettiOriginator", children: (0, t.jsx)("span", { role: "img", "aria-label": "confetti", children: "\u{1F389}" }) }), (0, t.jsx)(U.f, { size: "lg", textAlign: "start", children: (0, t.jsx)(q.O, { id: "KQBnUP" }) }), (0, t.jsx)(I.f, { fontSize: "sm", children: (0, t.jsx)(q.O, { id: "hAMA9K", values: { GAMMA_PROPER_NOUN: es.Wk } }) })] }), (0, t.jsxs)(r.f, { flexDirection: "column", justifyContent: "center", alignContent: "center", spacing: 2, w: "100%", children: [(0, t.jsx)(b.f, { as: w.f, width: "100%", href: "/create", variant: "solid", target: "_blank", size: "sm", textDecoration: "none !important", onClick: () => {
      (0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_COMPLETION_MODAL_CTA_CLICKED, { cta: "create" });
    }, children: (0, t.jsx)(q.O, { id: "WudVHw" }) }), (0, t.jsx)(b.f, { width: "100%", variant: "plain", size: "sm", onClick: () => {
      (0, Z.f)(el.o.ONBOARDING_CHECKLIST_WIDGET_COMPLETION_MODAL_CTA_CLICKED, { cta: "edit" }), x2(), e10();
    }, children: (0, t.jsx)(q.O, { id: "bObOD4" }) })] }), (0, t.jsx)(I.f, { fontSize: "xs", color: ej2, children: (0, t.jsx)(q.O, { id: "sapBOc", components: { 0: (0, t.jsx)(B.f, {}) } }) })] })] }) : (0, t.jsx)(eS, { onMinimizeClick: X2, onListItemClick: P2, completedSteps: o2, steps: u2 }) }) })] }), (0, t.jsxs)(V.f, { children: [(0, t.jsxs)(C.f, { strategy: "fixed", isOpen: W2, lazyBehavior: "unmount", closeOnBlur: false, placement: A2 ? "end-start" : "top", isLazy: true, gutter: 8, modifiers: [{ name: "computeStyles", options: { gpuAcceleration: false } }, { name: "detectOverflow", phase: "beforeWrite", requiresIfExists: ["offset"], enabled: true, fn: ({ state: e11 }) => {
      let t2 = (0, J.f)(e11, { boundary: "clippingParents" }), i2 = t2.top > 0 || t2.bottom > 0 || t2.left > 0 || t2.right > 0, r2 = e11.elements.popper.getBoundingClientRect();
      return R2?.top && i2 && (e11.styles.popper = { ...e11.styles.popper, right: p2 ? "auto" : "0px", top: "-8px", left: p2 ? "0px" : "auto", bottom: "auto", transform: `translate3d(0px, ${R2.top - r2.height}px, 0px)`, marginInlineEnd: er.R }), e11;
    } }], children: [(0, t.jsx)(G.f, { children: (0, t.jsx)(i.f, { position: "absolute", pointerEvents: "none", top: `${T2?.top}px`, left: `${T2?.left}px`, width: `${T2?.width}px`, height: `${T2?.height}px` }) }), _2 && k2 && W2 && (0, t.jsx)(V.f, { children: (0, t.jsx)(O.f, { w: "400px", ...ex2, children: (0, t.jsx)(eb, { item: _2, itemKey: k2, onButtonClick: () => {
      D2("btn");
    } }) }) })] }), k2 && (0, t.jsx)(ei.f, { selector: _2?.maskSelector || "", onClickTargetElement: F2, rectAttrs: A2 || null, lockScroll: true })] })] });
  };
  var eE = e.i(408122), eI = e.i(647031), e_ = e.i(657056), eA = e.i(793741), eR = e.i(293023);
  let eT = () => {
    let e10 = (0, M.g)(ec.CM), { reward: i2 } = (0, Q.f)("overflowConfetti", "confetti");
    return (0, s.useEffect)(() => {
      let e11 = setTimeout(() => {
        i2();
      }, 300);
      return () => clearTimeout(e11);
    }, []), (0, t.jsxs)(r.f, { spacing: 2, align: "center", py: 4, children: [(0, t.jsx)(I.f, { fontSize: "4xl", "aria-hidden": true, id: "overflowConfetti", children: "\u{1F973}" }), (0, t.jsx)(I.f, { fontSize: "sm", fontWeight: "medium", textAlign: "center", children: "slide" === e10 ? (0, t.jsx)(q.O, { id: "3IDMEG" }) : (0, t.jsx)(q.O, { id: "Mru_vF" }) })] });
  };
  var eP = e.i(933926);
  let eD = ({ editor: e10 }) => {
    let n2 = (0, M.t)(), [o2, l2] = (0, eR.f)();
    (0, eA.j)();
    let a2 = (0, M.g)(e_.U), c2 = (0, M.g)(ec.CM), h2 = (0, M.g)(D.$) ?? null, p2 = (0, M.g)(e_.Q), g2 = (0, M.g)(e_.E), m2 = (0, M.g)(e_.Y), x2 = (0, M.g)(e_.h), j2 = (0, M.g)(e_._);
    (0, s.useEffect)(() => {
      o2 || n2((0, e_.R)());
    }, [o2, n2]);
    let v2 = (0, eP.f)(j2), w2 = (0, s.useMemo)(() => new Set(m2), [m2]), S2 = j2.length, _2 = j2.filter((e11) => !w2.has(e11)).length, A2 = S2 > 0 && _2 === S2, R2 = (0, $.W)("gray.400", "gray.600"), T2 = (0, s.useRef)(null);
    (0, s.useEffect)(() => (A2 && (T2.current = setTimeout(() => {
      n2((0, e_.R)());
    }, 7e3)), () => {
      T2.current && (clearTimeout(T2.current), T2.current = null);
    }), [A2, n2]);
    let P2 = (0, s.useCallback)(() => {
      n2((0, e_.q)());
    }, [n2]), W2 = (0, s.useCallback)(() => {
      n2((0, e_.q)()), l2(false);
    }, [n2, l2]), z2 = (0, s.useCallback)(() => {
      x2 ? n2((0, e_.q)()) : n2((0, e_.D)());
    }, [n2, x2]), N2 = (0, s.useCallback)((t2) => {
      e10 && (0, eI.I)({ cardId: t2, editor: e10 });
    }, [e10]), L2 = j2.length > 0;
    return o2 && a2 && p2 === h2 && (g2 || L2) ? (0, t.jsxs)(C.f, { isOpen: x2, onClose: P2, placement: "top-end", closeOnBlur: false, autoFocus: false, returnFocusOnClose: false, children: [(0, t.jsx)(E.f, { children: (0, t.jsx)(b.f, { width: "fit-content", borderRadius: "full", px: 4, minW: "150px", onClick: z2, children: (0, t.jsxs)(r.f, { spacing: 1, w: "100%", children: [(0, t.jsxs)(y.f, { spacing: 2, w: "100%", justifyContent: "space-between", alignItems: "center", children: [(0, t.jsxs)(y.f, { spacing: 2, children: [(0, t.jsx)(i.f, { color: A2 ? "green.500" : "orange.500", children: (0, t.jsx)(u.f, { icon: A2 ? ew.JT : ew.Pr, size: "sm" }) }), (0, t.jsx)(U.f, { size: "xs", children: A2 ? (0, t.jsx)(q.O, { id: "9F_yna" }) : (0, t.jsx)(q.O, { id: "bVyqS0" }) })] }), (0, t.jsx)(I.f, { fontSize: "xxs", color: R2, children: (0, t.jsx)(q.O, { id: "0Smy31", values: { fixedCount: _2, totalCount: S2 } }) })] }), (0, t.jsx)(ey.f, { size: "xs", value: S2 > 0 ? _2 / S2 * 100 : 0, colorScheme: "green", borderRadius: "full" })] }) }) }), (0, t.jsx)(V.f, { children: (0, t.jsxs)(O.f, { w: "300px", children: [(0, t.jsx)(ev.f, { fontWeight: "semibold", fontSize: "sm", children: (0, t.jsxs)(y.f, { justifyContent: "space-between", children: ["slide" === c2 ? (0, t.jsx)(q.O, { id: "uyAL2l" }) : (0, t.jsx)(q.O, { id: "UM9cn5" }), (0, t.jsxs)(y.f, { spacing: 0, children: [(0, t.jsx)(f.f, { label: eE.X._({ id: "XrSlDJ" }), placement: "top", children: (0, t.jsx)(d.f, { "aria-label": eE.X._({ id: "XrSlDJ" }), icon: (0, t.jsx)(u.f, { icon: ew.uu, size: "sm" }), size: "xs", variant: "ghost", onClick: W2 }) }), (0, t.jsx)(f.f, { label: eE.X._({ id: "3TSz9S" }), placement: "top", children: (0, t.jsx)(d.f, { "aria-label": eE.X._({ id: "3TSz9S" }), icon: (0, t.jsx)(u.f, { icon: ew.qw, size: "sm" }), size: "xs", variant: "ghost", onClick: P2 }) })] })] }) }), (0, t.jsx)(k.f, { p: 0, children: A2 ? (0, t.jsx)(i.f, { px: 3, py: 2, children: (0, t.jsx)(eT, {}) }) : (0, t.jsx)(r.f, { spacing: 2, px: 3, py: 2, maxH: 40, overflowY: "auto", children: v2.map((e11) => {
      let r2 = !w2.has(e11.cardId);
      return (0, t.jsxs)(y.f, { spacing: 2, children: [(0, t.jsx)(i.f, { w: 5, h: 5, borderRadius: "full", display: "flex", alignItems: "center", justifyContent: "center", bg: r2 ? "green.100" : "orange.100", color: r2 ? "green.600" : "orange.800", fontSize: "sm", fontWeight: "bold", children: r2 ? (0, t.jsx)(u.f, { icon: ew.Ld }) : e11.number }), (0, t.jsx)(I.f, { fontSize: "sm", noOfLines: 1, flex: 1, textDecoration: r2 ? "line-through" : void 0, color: r2 ? "gray.400" : void 0, children: e11.title || (0, t.jsx)(q.O, { id: "wja8aL" }) }), !r2 && (0, t.jsx)(b.f, { size: "xs", variant: "ghost", onClick: () => N2(e11.cardId), children: "slide" === c2 ? (0, t.jsx)(q.O, { id: "jySYMy" }) : (0, t.jsx)(q.O, { id: "moMsE-" }) })] }, e11.cardId);
    }) }) })] }) })] }) : null;
  };
  e.i(677232);
  var eM = e.i(900910);
  e.i(742004);
  var eW = e.i(529363), ez = e.i(382136), eN = e.i(88279), eL = e.i(721455), eF = e.i(148318), eX = e.i(826480), eU = e.i(182895), eB = e.i(704273), eG = e.i(259658), eH = e.i(218945), eV = e.i(576826), e$ = e.i(707720);
  let eK = [1.4, 1.3, 1.2, 1.1, 1, 0.9, 0.8, 0.7, 0.6, 0.5], eq = ({ editor: e10, editorWrapperDiv: i2, aspectRatioValue: r2 }) => {
    let n2 = (0, eH.C)(), s2 = (0, M.t)(), o2 = (0, M.g)(ec.xR), l2 = (0, M.g)(ec.ja), a2 = (0, M.g)(ec.Gv), d2 = o2.scaleContentToFit, c2 = (0, eV.T)(e10?.state.doc);
    (0, e$.f)({ editor: e10, editorWrapperDiv: i2, aspectRatioValue: r2 });
    let u2 = (e11) => {
      s2((0, ec.c$)({ enabled: e11 }));
    };
    return d2 && !c2 ? null : (0, t.jsx)(K.f, { isDark: n2, children: (0, t.jsxs)(eL.k, { children: [(0, t.jsx)(eF.f, { w: "fit-content", as: b.f, position: "relative", size: "xs", minWidth: "46px", maxW: "46px", borderRadius: "full", fontSize: "11px", px: "1", sx: { fontVariantNumeric: "tabular-nums" }, children: c2 && a2 ? eE.X._({ id: "u4iXQi" }) : `${Math.round(100 * l2)}%` }), (0, t.jsx)(eB.f, { children: (0, t.jsxs)(eG.f, { value: a2 ? "fit" : `${l2}`, onChange: (e11) => {
      var t2;
      "fit" === e11 ? u2(true) : (t2 = parseFloat(e11), s2((0, ec.xu)({ zoomLevel: t2 })), u2(false));
    }, children: [eK.map((e11) => (0, t.jsxs)(eU.f, { value: `${e11}`, children: [Math.round(100 * e11), "%"] }, e11)), (0, t.jsx)(eX.f, {}), (0, t.jsx)(eU.f, { value: "fit", children: eE.X._({ id: "u4iXQi" }) })] }) })] }) });
  }, eJ = (0, s.lazy)(() => e.A(465250).then((e10) => ({ default: e10.EditorReplayReportModal }))), eQ = ({ editor: e10, harnessSessionId: i2, showFeedbackButton: n2 }) => {
    let { docId: s2 } = (0, eN.U)(), d2 = (0, o.f)(), c2 = (0, o.f)({ allowPartnerWorkspaces: true }), u2 = n2 && c2;
    return d2 || u2 ? (0, t.jsxs)(r.f, { direction: "column", alignItems: "flex-end", spacing: 2, mb: 6, children: [d2 && (0, t.jsxs)(t.Fragment, { children: [i2 && s2 && (0, t.jsx)(l.f, { docId: s2 }), s2 && (0, t.jsx)(j, { docId: s2 }), (0, t.jsx)(F, {})] }), u2 && (0, t.jsx)(a.f, { source: "editor", docId: s2, editor: e10 })] }) : null;
  }, eY = ({ embedded: e10, children: r2 }) => e10 ? (0, t.jsx)(i.f, { position: "absolute", bottom: er.C, insetEnd: er.X, zIndex: ed.f.paneBottomEndControls, "data-print-hidden": true, children: r2 }) : (0, t.jsx)(eM.f, { zIndex: ed.f.bottomRightControls, children: r2 });
  e.s(["f", 0, ({ editor: e10, editorWrapperDiv: i2, aspectRatioValue: l2, harnessSessionId: a2 }) => {
    let d2 = (0, o.f)();
    (0, X.o)(e10, { forceArm: d2 });
    let c2 = (0, ez.f)(), u2 = (0, ea.N)() && !c2, { docId: f2 } = (0, eN.U)(), { isOpen: h2, onOpen: p2, onClose: g2 } = (0, n.f)();
    return (0, t.jsxs)(eY, { embedded: c2, children: [(0, t.jsxs)(r.f, { direction: "column", alignItems: "flex-end", spacing: 2, children: [(0, t.jsx)(eQ, { editor: e10, harnessSessionId: a2, showFeedbackButton: !c2 }), (0, t.jsx)(eq, { editor: e10, editorWrapperDiv: i2, aspectRatioValue: l2 }), (0, t.jsxs)(r.f, { direction: "row", spacing: 3, alignItems: "center", children: [(0, t.jsx)(eD, { editor: e10 }), !c2 && (0, t.jsx)(eO, { onEditClick: () => {
      e10?.commands.focusDelayed();
    } }), (0, t.jsx)(eW.f, { showOnboardingChecklist: !c2, onReportEditorProblem: e10 ? p2 : void 0, isDark: u2 })] })] }), h2 && e10 && (0, t.jsx)(s.Suspense, { fallback: null, children: (0, t.jsx)(eJ, { editor: e10, docId: f2, onClose: g2 }) })] });
  }], 401009);
  var eZ = e.i(349904), e0 = e.i(613616), e1 = e.i(147349), e5 = e.i(470645);
  e.i(314572);
  var e8 = e.i(133350), e2 = e.i(636339), e4 = e.i(955312), e3 = e.i(468991), e7 = e.i(422583), e6 = e.i(335884), e9 = e.i(349324), te = e.i(529232), tt = e.i(768050), ti = e.i(171468), tr = e.i(62446), tn = e.i(161268), ts = e.i(261612), to = e.i(256266), tl = e.i(940709), ta = e.i(995938), td = e.i(445976), tc = e.i(641295), tu = e.i(343829), tf = e.i(26087), th = e.i(869743), tp = e.i(710776), tg = e.i(632826), tm = e.i(872894), tx = e.i(809069), tj = e.i(17031), tb = e.i(49350), tv = e.i(188407), ty = e.i(69793);
  let tw = (e10 = null) => {
    let t2 = (0, en.i)(), i2 = (0, eo.M)(), r2 = (0, eo.J)(), n2 = (0, tv.Z)({ base: false, lg: true, "3xl": i2 + r2 > 0 }), o2 = (0, M.g)(ec.VA), l2 = (0, M.g)(ec.x_) && !o2, a2 = (0, M.g)(tp.C), d2 = (0, ty.f)(), c2 = (0, tb.t)(), u2 = (0, tu.f)(), f2 = a2 && d2 && (null !== e10 || n2), h2 = (0, tm.o)(), p2 = (0, tc.f)({ base: "0px", [tx.l]: tj.a }) || "0px", { width: g2 } = (0, th.j)(), m2 = (0, tf.K)()?.docPadding;
    return (0, s.useMemo)(() => {
      let e11 = f2 ? `${g2}px` : !u2 && c2.src && "bottom-left" === c2.position ? `${c2.width + c2.paddingX / 2}px` : "0px", n3 = l2 ? p2 : h2 ? `${tg.$}px` : "0px";
      return m2 ? { "--doc-padding-left": m2.left, "--doc-padding-right": m2.right, "--present-padding-left": `${i2}px`, "--present-padding-right": `${r2}px`, "--comment-slide-margin": p2 } : { "--doc-padding-left": t2 ? n3 : e11, "--doc-padding-right": t2 ? e11 : n3, "--present-padding-left": `${i2}px`, "--present-padding-right": `${r2}px`, "--comment-slide-margin": p2 };
    }, [g2, i2, l2, r2, h2, p2, u2, c2, f2, t2, m2]);
  };
  e.s(["f", 0, tw], 270308);
  let tC = (e10) => "tablet" === e10 ? "768px" : "mobile" === e10 ? (0, to.r)() ? "100vw" : "375px" : "100vw", tS = ({ docId: e10, editor: r2, previewSize: n2, onCreate: o2 }) => {
    let l2 = (0, s.useMemo)(() => (0, te.A)().concat(tt.f), []), a2 = (0, s.useMemo)(() => r2.getJSON(), [r2]), d2 = "mobile" === n2 ? "mobile" : "desktop", c2 = (0, e4.f)({ async onCreate({ editor: e11 }) {
      console.debug("[SimpleEditor][onCreate] TipTap editor is now ready"), o2?.({ editor: e11 });
    }, content: a2, extensions: l2, editable: false, immediatelyRender: true });
    c2.shouldUsePublishedVersion = true;
    let { editorAnimationsClass: u2, editorAnimationsCSSVars: f2 } = (0, ti.G)({ editor: c2, instanceId: d2, scrollingParentSelector: `.${ta.t}` }), h2 = (0, M.g)(e9.Q), p2 = (0, M.g)(ec.UK), g2 = (0, tl.Y)(h2), m2 = g2 ? tn.l : 0, x2 = tC(n2), j2 = tw(), b2 = (0, s.useMemo)(() => (0, te.x)(), []), v2 = (0, s.useMemo)(() => (0, te.p)(), []);
    return (0, t.jsxs)(i.f, { className: (0, e5.f)("preview-editor-root", u2), style: f2, w: x2, h: "100%", css: { ...j2, "--editor-width": x2, "--doc-padding-top": `${m2}px`, "--editor-padding-top": `${e3.R}px` }, position: "relative", shadow: "xl", children: [(0, t.jsx)(tr.f, { scopeSelector: ".preview-editor-root" }), h2 && g2 && (0, t.jsx)(e0.f, { pos: "absolute", top: 0, left: 0, w: "100%", zIndex: "10", children: (0, t.jsx)(ts.f, { theme: p2, content: h2.navContent }, `${e10}__preview-editor-nav__${d2}}`) }), (0, t.jsx)(e2.f, { editor: c2, static: true, nodeViewComponents: b2, markViewComponents: v2, children: (0, t.jsx)(e8.f, { editor: c2 }) }, `${e10}__preview-editor__${d2}}`)] });
  };
  e.s(["f", 0, (e10) => {
    let { loading: n2, ...s2 } = e10, { editor: o2, docId: l2, previewSize: a2 } = s2;
    return (0, t.jsxs)(e7.B, { children: [(0, t.jsx)("style", { id: "global-styles", dangerouslySetInnerHTML: { __html: td.f.toString() } }), (0, t.jsx)(e6.L, { children: (0, t.jsx)(e0.f, { pos: "relative", justifyContent: "center", bg: "#C5C5C5", flex: 1, children: !n2 && o2 && l2 ? (0, t.jsx)(tS, { ...s2, editor: o2, docId: l2 }) : (0, t.jsx)(i.f, { flexDirection: "column", w: tC(a2), h: "var(--100vh)", bg: "gray.50", "data-testid": "preview-editor-loading", inset: 0, children: (0, t.jsx)(eZ.V, { h: "100%", children: (0, t.jsx)(r.f, { align: "center", children: (0, t.jsx)(e1.f, {}) }) }) }) }) })] });
  }], 775386);
  var tk = e.i(576897), tO = e.i(191261);
  let tE = (0, s.createContext)({ openSiteSettings: (e10) => {
  }, openSharePanel: (e10, t2) => {
  } });
  e.s(["w", 0, tE, "I", 0, (e10) => {
    let { push: t2 } = (0, h.useRouter)(), i2 = (0, M.Q)();
    return (0, s.useMemo)(() => ({ openSiteSettings: (e11) => {
      tO.f.emit("openSiteSettings", e11);
    }, openSharePanel: async (r2, n2) => {
      let s2 = () => tO.f.emit("openSharePanel", n2);
      if (r2 !== e10) {
        let e11 = (0, tk.K)({ docId: r2 });
        await t2(e11);
        let n3 = i2.subscribe(() => {
          (0, D.$)(i2.getState()) === r2 && (s2(), n3());
        });
      } else s2();
    } }), [e10, t2, i2]);
  }], 45660);
}, 852126, 317057, 835923, 369740, 333898, 456455, 426005, (e) => {
  "use strict";
  e.s(["f", () => A], 852126);
  var t = e.i(391398), i = e.i(428683), r = e.i(613616), n = e.i(958678), s = e.i(191788);
  e.i(185340);
  var o = e.i(727961);
  e.i(438109);
  var l = e.i(446279), a = e.i(82050), d = e.i(15464), c = e.i(321464), u = e.i(853361), f = e.i(418755), h = e.i(555487), p = e.i(176130), g = e.i(995938), m = e.i(910287), x = e.i(88279), j = e.i(120344), b = e.i(112014), v = e.i(150025), y = e.i(958374), w = e.i(212077), C = e.i(278857), S = e.i(937600), k = e.i(747351), O = e.i(935767), E = e.i(534872), I = e.i(617447);
  let _ = "doc-root", A = (0, m.K)(({ docEditorType: e2 = g.z.COLLABORATIVE }) => {
    let { docId: m2, setCollaborativeEditorInstance: A2, editor: R2 } = (0, x.U)(), T2 = (0, f.g)(a.Q), P2 = (0, f.g)(a.o);
    (0, E.f)(m2, e2), (0, O.f)(), (0, S.v)(), (0, S.C)(), (0, v.e)(R2, `.${_}`), (0, w.f)(R2), (0, h.f)(), (0, I.f)(R2), (0, l.f)(P2, T2, e2 === g.z.COLLABORATIVE);
    let D2 = (0, s.useRef)(null), M2 = P2?.theme, [W2, z2] = (0, s.useState)(() => M2), N2 = (0, f.t)(), L2 = (0, s.useRef)(false), { data: F2 } = (0, o.nc)({ variables: { snapshotId: T2?.currentSnapshotId }, skip: !T2?.currentSnapshotId }), X2 = F2?.snapshot?.content.default;
    console.debug(`%c[DemoDocEditorComponent] RENDER - ${m2}`, "background-color: gold"), (0, s.useEffect)(() => {
      M2 && !L2.current && (z2(M2), L2.current = true);
    }, [M2]), (0, s.useEffect)(() => {
      if (!R2) return;
      let e3 = W2?.config.accentBackgrounds;
      if (!e3 || 0 === e3.length) {
        X2 && R2.commands.setContent(X2, { emitUpdate: false });
        return;
      }
      R2.commands.updateThemeAccentImages(e3);
    }, [R2, W2, X2]);
    let { togglePanel: U2, isPanelOpen: B2, initPanel: G2 } = (0, d.U)(C.f);
    (0, k.f)({ toggleToCPanel: U2, isToCPanelOpen: B2, initializeToCPanel: G2 }), (0, s.useEffect)(() => () => {
      N2((0, u.E)());
    }, [N2]);
    let { leftPanelLifecycle: H2 } = (0, d.w)();
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { id: "editorStyleOverride", children: "body {overflow: hidden;}" }), (0, t.jsx)(n.default, { children: (0, t.jsxs)("title", { children: [`${T2 ? (0, p.J)(T2.title) + " | " : ""}`, "Gamma"] }) }), (0, t.jsxs)(r.f, { id: "doc-main", direction: "row", w: "100%", h: "100%", "data-testid": "doc-editor-root", ref: D2, children: [(0, t.jsx)(c.c, { panelLifecycle: H2 }), (0, t.jsxs)(r.f, { flex: "1", direction: "column", position: "relative", minWidth: "0", h: "100%", children: [R2 && (0, t.jsx)(b.f, { scrollingParentSelector: `.${_}`, editorWrapperEl: D2.current, setTheme: z2, currentThemeId: W2?.id || M2?.id, templateTheme: M2 }), (0, t.jsxs)(i.f, { flex: "1", overflowY: "auto", overflowX: "hidden", minWidth: "0", h: "100%", className: _, children: [(0, t.jsx)(y.f, { docId: m2, snapshotId: T2?.currentSnapshotId, scrollingParentSelector: `.${_}`, showNavigationControls: true, onCreate: A2, theme: W2, hideMadeWithGammaBadge: true }), (0, t.jsx)("div", { id: "slide-view-portal", style: { display: "contents" } })] })] }), (0, t.jsx)(j.f, { setTheme: z2, currentThemeId: W2?.id || M2?.id, templateTheme: M2 })] })] });
  });
  var R = e.i(892194), T = e.i(707065);
  e.i(828525);
  var P = e.i(876533), D = e.i(730943), M = e.i(282854), W = e.i(71015), z = e.i(26272);
  e.i(144786);
  var N = e.i(849187), L = e.i(749e3);
  e.i(734710);
  var F = e.i(78387), X = e.i(468738), U = e.i(283591), B = e.i(435465), G = e.i(836126), H = e.i(87959);
  let V = () => void 0, $ = ({ kbInset: e2 }) => {
    let r2 = (0, H.N)(), n2 = (0, U.N)(), { footerHeightPx: s2 } = (0, W.W)(), o2 = (s2 || B.c) + e2;
    return r2 ? (0, t.jsx)(i.f, { "aria-live": "polite", "aria-atomic": "false", flex: "1 1 0", minH: 0, overflowY: "auto", overscrollBehavior: "contain", pb: `${o2}px`, sx: { WebkitOverflowScrolling: "touch", "& .buddy-scroll > *": { height: "auto !important", minHeight: "100% !important", overflowY: "visible !important" } }, children: (0, t.jsx)(G.f, { closePanel: V, isDark: n2, hideHeaderCloseButton: true, hideFooter: true, headerCompact: true }) }) : null;
  };
  var K = e.i(969641), q = e.i(555145), J = e.i(963912), Q = e.i(575084), Y = e.i(541075), Z = e.i(358280), ee = e.i(408122), et = e.i(303254), ei = e.i(15732), er = e.i(389920), en = e.i(704865), es = e.i(139809), eo = e.i(305078), el = e.i(884302), ea = e.i(215448), ed = e.i(402818), ec = e.i(213312), eu = e.i(344233), ef = e.i(918228), eh = e.i(887527), ep = e.i(654656), eg = e.i(550530), em = e.i(524473), ex = e.i(689720);
  let ej = { src: e.i(778579).default, width: 402, height: 874, blurWidth: 4, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAICAYAAADeM14FAAAAf0lEQVR42g3LSwrCMBgA4f82dekJegcvILpwpSA+QlujBCTk0dpaK5rjTrOcgU+KjWOxdZSHyFr3SJFjufM0cSSlL1LuAyvVMf0m0n9CfOx52DfDMOJsJmPoMKbnbgaq+oV8nh6rA7eqRakWcY3HKE99CahzRKyO6GugOeV5dMxhHE6ABsMt0wAAAABJRU5ErkJggg==" }, eb = ({ isOpen: e2, onClose: r2, handleQuickAction: n2, chipsDisabled: o2 }) => {
    let l2 = (0, s.useRef)(null);
    if ((0, s.useEffect)(() => {
      if (!e2) return;
      let t2 = (e3) => {
        "Escape" === e3.key && r2();
      };
      return document.addEventListener("keydown", t2), () => document.removeEventListener("keydown", t2);
    }, [e2, r2]), !e2) return null;
    let a2 = (0, ex.f)();
    return (0, D.createPortal)((0, t.jsx)(P.f, { isDark: false, children: (0, t.jsx)(ec.f, { initialFocusRef: l2, restoreFocus: true, children: (0, t.jsxs)(i.f, { role: "dialog", "aria-modal": "true", "aria-label": ee.X._({ id: "Sf3kEF" }), position: "fixed", inset: 0, zIndex: "modal", display: "flex", flexDirection: "column", backgroundImage: `url(${ej.src})`, backgroundSize: "cover", backgroundPosition: "center", bgColor: "white", color: "gray.900", children: [(0, t.jsx)(eu.f, { ref: l2, "aria-label": ee.X._({ id: "hF0RXI" }), icon: (0, t.jsx)(Y.f, { icon: em.gP }), onClick: r2, isRound: true, size: "md", position: "absolute", top: "max(env(safe-area-inset-top), 16px)", insetEnd: 4, zIndex: 1, bg: "rgba(61, 68, 76, 0.64)", color: "white", _hover: { bg: "rgba(61, 68, 76, 0.72)" }, _active: { bg: "rgba(61, 68, 76, 0.8)" } }), (0, t.jsx)(i.f, { flex: 1, overflowY: "auto", overscrollBehavior: "contain", sx: { WebkitOverflowScrolling: "touch" }, px: 5, pt: "max(env(safe-area-inset-top), 16px)", pb: "max(env(safe-area-inset-bottom), 16px)", children: (0, t.jsx)(ep.f, { spacing: 6, align: "stretch", divider: (0, t.jsx)(ed.f, { borderColor: "whiteAlpha.400" }), children: a2.map(({ key: e3, icon: s2, title: l3, description: a3, operations: d2 }) => {
      let c2 = d2.filter((e4) => !e4.checkEnabled || e4.checkEnabled());
      return 0 === c2.length ? null : (0, t.jsxs)(ef.f, { spacing: 3, children: [(0, t.jsxs)(ef.f, { spacing: 1, children: [(0, t.jsxs)(q.f, { spacing: 2, align: "center", color: "white", children: [(0, t.jsx)(Y.f, { icon: s2, fixedWidth: true }), (0, t.jsx)(eh.f, { fontSize: "16px", fontWeight: "bold", lineHeight: "24px", children: l3 })] }), (0, t.jsx)(eh.f, { fontSize: "13px", fontWeight: "medium", lineHeight: "16px", color: "whiteAlpha.900", children: a3 })] }), (0, t.jsx)(eg.b, { spacing: 2, children: c2.map((e4) => (0, t.jsx)(eg.Z, { children: (0, t.jsx)(er.f, { operation: e4, handleQuickAction: (e5) => {
        n2(e5), r2();
      }, isDisabled: o2, size: "md", fontSize: "xs", fontWeight: "semibold", lineHeight: "16px", bg: "purple.100", color: "purple.950", isTruncated: false, whiteSpace: "normal", textAlign: "start", h: "auto", py: 2, maxW: "100%", flex: "0 1 auto", minW: 0, leftIcon: (0, t.jsx)(i.f, { as: "span", color: "purple.500", children: (0, t.jsx)(Y.f, { icon: Q.XZ }) }), sx: { "&:hover": { bg: "purple.200" }, "&:disabled:hover": { bg: "purple.100" } } }) }, e4.key)) })] }, e3);
    }) }) })] }) }) }), document.body);
  }, ev = [], ey = `min-height ${el.s}ms ${el.K}`, ew = `min-height ${el.s}ms ${el.K} ${el.v}ms`, eC = ({ kbInset: e2, isCollapsed: r2, onExpand: n2, textareaRef: o2, introBanner: l2 }) => {
    let [d2, c2] = (0, s.useState)(""), [u2, h2] = (0, s.useState)(false), p2 = (0, R.W)("blue.200", "blue.800"), g2 = (0, R.W)("gray.500", "gray.400"), m2 = (0, R.W)("blue.50", "blue.900"), x2 = (0, R.W)("purple.100", "purple.950"), j2 = (0, R.W)("purple.200", "purple.900"), b2 = (0, R.W)("purple.300", "purple.800"), v2 = (0, R.W)("purple.950", "purple.300"), y2 = (0, R.W)("purple.500", "purple.400"), w2 = (0, H.R)(), C2 = (0, H.l)("editor", null), S2 = (0, H.l)("messages", ev), k2 = (0, f.g)(a.$), { disabledReason: O2 } = (0, en.f)(), E2 = (0, s.useCallback)(() => {
      o2.current?.focus();
    }, [o2]), { uploadedFiles: I2, hiddenFileInput: _2, openFilePicker: A2, removeFile: T2, resetFiles: P2, isUploading: M2 } = (0, es.o)({ focusInput: E2 }), W2 = (0, ea.f)({ enabled: true, surface: "buddy_chat_sheet", isCollapsed: r2, getText: () => d2, onTranscript: c2, getScrollEl: (0, s.useCallback)(() => o2.current, [o2]) }), { stop: z2 } = W2, N2 = (0, H.L)(), L2 = !!w2 && !!C2 && !!k2 && null === O2 && !N2 && !M2 && ("" !== d2.trim() || I2.length > 0), F2 = 0 === S2.length, X2 = !w2 || !C2 || !k2 || N2 || null !== O2, U2 = X2 || M2 || I2.length > 0, G2 = (0, s.useMemo)(() => (0, et.e)(), [w2, w2?.chatId]), V2 = (0, s.useCallback)(() => {
      r2 && n2();
    }, [r2, n2]), $2 = (0, s.useCallback)(() => {
      if (!L2 || !w2 || !k2) return;
      z2("buddy_sheet_submit", true), w2.chat.interaction.start({ docId: k2 });
      let { attachments: e3 } = w2.sendMessage({ input: d2, uploadedFiles: I2, keepHistory: true });
      w2.chat.interaction.setAttributes({ input: { content: d2, attachments: e3 } }), c2(""), P2();
    }, [w2, L2, k2, d2, P2, z2, I2]), el2 = (0, s.useCallback)(async () => {
      await w2?.stop();
    }, [w2]), ed2 = (0, s.useCallback)((e3) => {
      "Enter" === e3.key && !e3.shiftKey && (e3.preventDefault(), L2 && $2());
    }, [L2, $2]), ec2 = (0, s.useCallback)((e3) => {
      !U2 && w2 && C2 && k2 && e3.onQuickAction((e4) => {
        w2.chat.interaction.start({ docId: k2 });
        let { attachments: t2 } = w2.sendMessage({ input: e4.message, uploadedFiles: e4.uploadedFiles ?? [], keepHistory: true });
        w2.chat.interaction.setAttributes({ input: { content: e4.message, attachments: t2 } });
      }, e3);
    }, [w2, k2, C2, U2]), eu2 = (0, s.useCallback)(() => {
      o2.current?.blur(), h2(true);
    }, [o2]), ef2 = (0, s.useCallback)(() => {
      h2(false);
    }, []), eh2 = (0, s.useCallback)((e3) => {
      r2 && (e3.stopPropagation(), (0, D.flushSync)(() => n2())), A2();
    }, [r2, n2, A2]), ep2 = r2 ? ey : ew;
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(B.L, { kbInset: e2, isCollapsed: r2, onExpand: n2, focusInput: E2, collapsedCallout: l2, collapsedCalloutBg: l2 ? m2 : void 0, canSubmit: L2, isProcessing: N2, onSubmit: $2, onStop: el2, input: (0, t.jsx)(J.f, { ref: o2, rows: 1, minH: r2 ? "24px" : "48px", py: 0, resize: "none", placeholder: ee.X._({ id: "29HTSd" }), _placeholder: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: "medium" }, value: d2, onChange: (e3) => c2(e3.target.value), onKeyDown: ed2, onFocus: V2, fontSize: "md", borderRadius: "lg", border: "none", bg: "transparent", px: 0, _focus: { boxShadow: "none", outline: "none" }, _focusVisible: { boxShadow: "none", outline: "none" }, pointerEvents: r2 ? "none" : "auto", transition: ep2, isReadOnly: W2.listening }), leadingAction: (0, t.jsx)(eo.f, { isCollapsed: r2, "aria-label": ee.X._({ id: "jlG53V" }), icon: (0, t.jsx)(Y.f, { icon: Q.$E }), pointerEvents: r2 && X2 ? "none" : void 0, onClick: eh2, isDisabled: X2 }), dictation: W2, chips: F2 && !W2.listening ? (0, t.jsx)(q.f, { px: 3, py: 2, spacing: 2, overflowX: "auto", overflowY: "hidden", flexWrap: "nowrap", sx: { WebkitOverflowScrolling: "touch" }, children: G2.map((e3) => (0, t.jsx)(er.f, { operation: e3, handleQuickAction: ec2, isDisabled: U2, size: "md", fontSize: "xs", fontWeight: "semibold", lineHeight: "16px", bg: x2, color: v2, border: "1px solid", borderColor: b2, leftIcon: (0, t.jsx)(i.f, { as: "span", color: y2, children: (0, t.jsx)(Y.f, { icon: e3.icon ?? Q.XZ }) }), sx: { "&:hover": { bg: j2 }, "&:disabled:hover": { bg: x2 } } }, e3.key)) }) : null, secondaryAction: W2.listening ? null : (0, t.jsx)(K.f, { size: "sm", variant: "outline", leftIcon: (0, t.jsx)(Y.f, { icon: Q.A_ }), color: g2, borderColor: p2, fontSize: "xs", fontWeight: "semibold", lineHeight: "16px", borderRadius: "full", isDisabled: U2, _active: { bg: "transparent" }, _hover: { bg: "transparent" }, onClick: eu2, children: (0, t.jsx)(Z.O, { id: "AkVsZM" }) }), attachments: I2.length > 0 ? (0, t.jsx)(q.f, { pt: 2, pb: 2, spacing: 2, overflowX: "auto", overflowY: "hidden", flexWrap: "nowrap", sx: { WebkitOverflowScrolling: "touch" }, children: I2.map((e3) => (0, t.jsx)(ei.a, { file: e3, removeFile: T2, boxSize: "3.5rem", alwaysShowRemove: true }, e3.id)) }) : null, children: _2 }), (0, t.jsx)(eb, { isOpen: u2, onClose: ef2, handleQuickAction: ec2, chipsDisabled: U2 })] });
  };
  var eS = e.i(24790);
  let ek = ({ onDismiss: e2 }) => {
    let i2 = (0, R.W)("gray.900", "gray.50"), r2 = (0, R.W)("gray.600", "gray.300");
    return (0, X.U)((e3) => e3.track(F.o.MUDDY_INTRO_NUX_SHOWN, { surface: "banner" }), []), (0, t.jsxs)(q.f, { spacing: 2.5, align: "flex-start", children: [(0, t.jsx)(eh.f, { fontSize: "sm", fontWeight: "medium", color: i2, flex: 1, minW: 0, children: (0, t.jsx)(Z.O, { id: "ze-8Qq", components: { 0: (0, t.jsx)(eh.f, { as: "span", fontWeight: "bold" }) } }) }), (0, t.jsx)(eS.f, { size: "sm", color: r2, flexShrink: 0, onClick: e2, "aria-label": ee.X._({ id: "vdUgO6" }) })] });
  };
  var eO = e.i(792565), eE = e.i(907839), eI = e.i(470228);
  let e_ = () => {
    let e2 = (0, z.L)(), r2 = (0, R.W)("white", "gray.800"), { isCollapsed: n2, inputRef: o2, handleExpand: l2, handleCollapse: a2 } = (0, M.h)(), { showBanner: d2, dismissBanner: c2 } = (() => {
      let e3 = (0, X.T)(), [t2, i2] = (0, eO.j)(eE.f.muddyIntroNuxBannerDismissed, false), r3 = (0, s.useCallback)(() => {
        t2 || (i2(true), e3?.track(F.o.MUDDY_INTRO_NUX_DISMISSED, { surface: "banner" }));
      }, [t2, i2, e3]);
      return { showBanner: !t2, dismissBanner: r3 };
    })(), u2 = (0, s.useCallback)(() => {
      d2 && c2(), l2();
    }, [d2, c2, l2]);
    return (0, X.U)((e3) => {
      n2 || e3.track(F.o.BUDDY_CHAT_PANEL_OPENED);
    }, [n2]), (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(T.B, { styles: { html: { overscrollBehaviorY: n2 ? "auto" : "contain" } } }), (0, t.jsx)(M.t, { kbInset: e2, isOpen: !n2, onClose: a2, disableScrollLocking: true, children: (0, t.jsx)($, { kbInset: e2 }) }), (0, t.jsx)(eC, { kbInset: e2, isCollapsed: n2, onExpand: u2, textareaRef: o2, introBanner: d2 ? (0, t.jsx)(ek, { onDismiss: c2 }) : null }), (0, D.createPortal)((0, t.jsx)(i.f, { position: "fixed", insetStart: 0, insetEnd: 0, bottom: 0, h: `${e2}px`, bg: r2, zIndex: "sticky", pointerEvents: "none" }), document.body)] });
  }, eA = () => {
    let { bottomInsetPx: e2 } = (0, W.W)();
    return (0, t.jsx)(i.f, { "aria-hidden": true, h: `${e2}px`, flexShrink: 0 });
  };
  e.s(["f", 0, ({ editor: e2, file: i2 }) => {
    let r2 = (0, N.S)("muddy"), n2 = (0, L.f)("edit", i2 ?? void 0), s2 = (0, U.N)();
    return ((0, eI.f)(r2 && n2 ? e2 ?? null : null), r2 && n2 && e2) ? (0, t.jsxs)(W.p, { children: [(0, t.jsx)(T.B, { styles: { "[data-mobile-doc-background-portal]": { backgroundColor: s2 ? "var(--chakra-colors-gray-800)" : "var(--chakra-colors-white)" }, "#doc-main [data-card-id]:not([data-card-id] *)": { backgroundColor: "transparent !important", backgroundImage: "none !important" } } }), (0, t.jsx)(eA, {}), (0, t.jsx)(P.f, { isDark: s2, children: (0, t.jsx)(e_, {}) })] }) : null;
  }], 317057), e.s(["f", 0, "body"], 835923);
  var eR = e.i(44850), eT = e.i(256266);
  e.i(905506);
  var eP = e.i(84723);
  e.s(["f", 0, (e2) => {
    let t2 = (0, f.g)((0, eR.z)(e2)), [i2, r2] = (0, s.useState)(false), n2 = (0, s.useCallback)(() => {
      0 === window.scrollY && r2(true);
    }, []), o2 = (0, eP.m)(n2, 100);
    return (0, s.useEffect)(() => {
      if (!(0, eT.r)() || t2?.status !== "complete" || i2) return;
      let e3 = setTimeout(async () => {
        window.scrollTo({ top: 0, behavior: "smooth" }), window.addEventListener("scroll", o2);
      }, 1200);
      return () => {
        clearTimeout(e3), window.removeEventListener("scroll", o2);
      };
    }, [t2?.status, i2, o2]), i2;
  }], 369740);
  var eD = e.i(78608), eM = e.i(41158), eW = e.i(312074), ez = e.i(218945), eN = e.i(551880);
  e.i(615835);
  var eL = e.i(25747), eF = e.i(664e3), eX = e.i(691755);
  e.s(["f", 0, ({ file: e2, currentPageId: i2, onClose: n2 }) => {
    let { user: s2 } = (0, eL.G)(), o2 = (0, ez.C)(), l2 = (0, f.g)(eN.vN), [a2] = (0, eF.f)(eE.f.lastHomeUrl, "/"), d2 = o2 ? "elevation.3" : "white", c2 = o2 ? "gray.800" : "gray.200";
    return (0, t.jsx)(P.f, { isDark: o2, children: (0, t.jsxs)(r.f, { direction: "column", h: "100%", bg: d2, children: [(0, t.jsxs)(q.f, { py: 2, px: 3, borderBottom: "1px solid", borderColor: c2, children: [s2 && (0, t.jsx)(eM.default, { href: a2, children: (0, t.jsx)(eW.H, { isDark: o2 }) }), (0, t.jsx)(eh.f, { fontWeight: "semibold", flex: 1, noOfLines: 1, color: o2 ? "gray.100" : "gray.800", children: e2.title }), (0, t.jsx)(eS.f, { onClick: n2 })] }), (0, t.jsxs)(ef.f, { p: 4, spacing: 2, overflowY: "auto", flex: 1, children: [(0, t.jsx)(eD.f, { children: (0, t.jsx)(Z.O, { id: "wRR604" }) }), (0, t.jsx)(eX.f, { file: e2, currentPageId: i2, canEdit: l2, hasSiteEnabled: !!e2.site?.enabled, onSelect: n2 })] })] }) });
  }], 333898);
  var eU = e.i(131254);
  e.s(["f", 0, () => {
    let [e2, t2] = (0, s.useState)("up");
    return (0, s.useEffect)(() => {
      if (!window) return;
      let e3 = window.scrollY || 0, i2 = () => {
        let i3 = window.scrollY || 0;
        Math.abs(i3 - e3) > 0 && (t2(!(i3 > e3) || e3 > 0 && 0 === i3 || i3 > 0 && 0 === e3 ? "up" : "down"), e3 = i3 > 0 ? i3 : 0);
      }, r2 = (0, eU.default)(() => window.requestAnimationFrame(i2), 500, { leading: true });
      return window.addEventListener("scroll", r2), () => window.removeEventListener("scroll", r2);
    }, []), e2;
  }], 456455), e.s([], 426005);
}, 62902, (e) => {
  "use strict";
  e.s(["f", () => tc], 62902);
  var t = e.i(391398), i = e.i(428683), r = e.i(613616), n = e.i(406112), s = e.i(470645), o = e.i(145806), l = e.i(408122), a = e.i(191788), d = e.i(422276), c = e.i(593058), u = e.i(402261), f = e.i(240178), h = e.i(606004);
  e.i(438109);
  var p = e.i(72634), g = e.i(446279), m = e.i(353740), x = e.i(849988), j = e.i(350807), b = e.i(733468), v = e.i(26087), y = e.i(674964), w = e.i(101904), C = e.i(42292), S = e.i(248606), k = e.i(528193), O = e.i(807948), E = e.i(707135), I = e.i(256111), _ = e.i(430978), A = e.i(749e3), R = e.i(478795), T = e.i(653741), P = e.i(82050), D = e.i(669632), M = e.i(81845), W = e.i(19408), z = e.i(779648), N = e.i(918437), L = e.i(261234);
  e.i(964253);
  var F = e.i(786780), X = e.i(498682);
  e.i(989619);
  var U = e.i(180939), B = e.i(15464), G = e.i(321464), H = e.i(24316), V = e.i(853361), $ = e.i(468991), K = e.i(392164), q = e.i(418755), J = e.i(371801), Q = e.i(697659), Y = e.i(349324), Z = e.i(609589), ee = e.i(237775), et = e.i(283591), ei = e.i(664829), er = e.i(870248), en = e.i(845448), es = e.i(133896), eo = e.i(106142), el = e.i(671111), ea = e.i(218945), ed = e.i(171468), ec = e.i(929362), eu = e.i(274560), ef = e.i(161268), eh = e.i(547366), ep = e.i(551880), eg = e.i(322528), em = e.i(615393), ex = e.i(167391);
  e.i(615835);
  var ej = e.i(994633), eb = e.i(25747), ev = e.i(638585), ey = e.i(191261), ew = e.i(292632), eC = e.i(820555), eS = e.i(555487), ek = e.i(576897), eO = e.i(995938), eE = e.i(910287), eI = e.i(88279), e_ = e.i(401009), eA = e.i(382136), eR = e.i(775386), eT = e.i(45660), eP = e.i(415276), eD = e.i(876048), eM = e.i(318), eW = e.i(36299), ez = e.i(610362), eN = e.i(839495), eL = e.i(887637), eF = e.i(743912), eX = e.i(150025), eU = e.i(958374), eB = e.i(212077), eG = e.i(480850), eH = e.i(778627), eV = e.i(953260), e$ = e.i(647547), eK = e.i(280589), eq = e.i(695368), eJ = e.i(824335), eQ = e.i(684386), eY = e.i(937600), eZ = e.i(600076), e0 = e.i(69793), e1 = e.i(270308), e5 = e.i(935767), e8 = e.i(589785), e2 = e.i(401318), e4 = e.i(164306), e3 = e.i(270737), e7 = e.i(534872), e6 = e.i(617447);
  e.i(185340);
  var e9 = e.i(727961), te = e.i(428624), tt = e.i(261612);
  e.i(905506);
  var ti = e.i(84723);
  let tr = () => {
    let e10 = (0, q.g)(Y.Q), i2 = (0, q.g)(ep.UK), n2 = (0, q.Q)(), [s2] = (0, e9.kv)(), o2 = (0, a.useCallback)(async ({ editor: e11 }) => {
      let t2 = (0, Y.Q)(n2.getState())?.id;
      t2 && await s2({ variables: { input: { siteId: t2, navContent: e11.state.doc.toJSON() } } });
    }, [s2, n2]), l2 = (0, ti.C)(o2, 500);
    return e10 ? (0, t.jsx)(r.f, { pos: "absolute", top: 0, left: 0, w: "100%", zIndex: te.f.siteNav, children: (0, t.jsx)(tt.f, { theme: i2, onUpdate: l2, content: e10.navContent, scrollingParentSelector: `.${eO.t}` }) }) : null;
  }, tn = "doc-root", ts = ({ onEditorReady: e10 }) => {
    let { editor: t2 } = (0, eI.U)(), i2 = (0, a.useRef)(e10);
    return i2.current = e10, (0, a.useEffect)(() => {
      if (!t2 || t2.isDestroyed) return;
      i2.current(t2);
      let e11 = () => i2.current(null);
      return t2.on("destroy", e11), () => {
        t2.off("destroy", e11), i2.current(null);
      };
    }, [t2]), null;
  }, to = ({ onFileThemeReady: e10 }) => {
    let { synced: t2, ydoc: i2 } = (0, er.f)(), r2 = (0, a.useRef)(e10);
    return r2.current = e10, (0, a.useEffect)(() => {
      if (i2) return r2.current({ synced: t2, readLiveTheme: () => (0, ep.UK)((0, q.R)().getState()), updateTheme: (e11) => !!i2 && !!t2 && ((0, es.f)(i2, e11, o.L), true) }), () => r2.current(null);
    }, [i2, t2]), null;
  }, tl = ({ file: e10, user: i2, docEditorType: r2, editor: n2, editorWrapperDiv: s2, aspectRatioValue: o2 }) => {
    let [l2, c2] = (0, a.useState)(false), u2 = (0, p.d)(e10, i2), f2 = (0, d.H)(ep.C9), h2 = r2 === eO.z.COLLABORATIVE && !u2, g2 = h2 && f2 === em.f.SLIDE_VIEW, m2 = r2 === eO.z.COLLABORATIVE && (!i2 || f2 === em.f.DOC_PREVIEW);
    return (0, a.useEffect)(() => S.f.on("isInOnboardingChecklist", (e11) => {
      c2(e11);
    }), []), m2 ? (0, t.jsx)(ez.f, { docWorkspace: e10?.workspace }) : g2 ? (0, t.jsx)(F.f, { forceShow: l2 }) : h2 ? (0, t.jsx)(e_.f, { editor: n2, editorWrapperDiv: s2, aspectRatioValue: o2, harnessSessionId: e10?.createdByHarnessSessionId }) : null;
  }, ta = ({ docEditorType: e10, isReadOnly: o2, condensedDocumentActions: d2 = false, syncModeWithUrl: p2 = false, viewportScroll: x2 = false }) => {
    let S2 = (0, q.t)(), N2 = x2 ? "body" : `.${tn}`, { docId: F2, isUnauthorized: er2, isStreaming: es2, passwordRequired: eo2, setCollaborativeEditorInstance: ex2, editor: eE2 } = (0, eI.U)(), e_2 = (0, eA.M)(), ez2 = (0, eA.f)(), e92 = (0, eA.c)();
    (0, en.f)(), (0, ei.f)();
    let te2 = (0, q.g)(P.Q), tt2 = (0, q.g)(P.o), ti2 = (0, ee.C)(tt2), ts2 = (0, q.g)(ep.xR), to2 = (0, ec.f)(ts2).aspectRatio ?? void 0, ta2 = (0, q.g)(Y.Q), td2 = (0, q.g)(Y.o), { isInOfflineMode: tc2 } = (0, h.f)(), tu = (0, eT.I)(te2?.id), [tf, th] = (0, a.useState)(null), tp = (0, q.g)(K.L), tg = null !== tp, tm = (0, q.g)(ep.C9), tx = (0, q.g)(ep.vN), tj = (0, q.g)(ep.DZ), tb = (0, el.r)(), tv = (0, A.f)("manage", tt2), [ty] = (0, a.useState)(u.f), tw = (0, ej.r)("manage", tt2), { user: tC } = (0, eb.G)(), tS = (0, R.n)(tt2);
    (0, _.f)(te2, tt2, tw), (0, eZ.f)(F2, tt2?.id, tf === F2 ? eE2 : void 0), (0, J.f)(F2), (0, e4.f)(F2), (0, e7.f)(F2, e10), (0, M.f)(tf === F2 ? eE2 : void 0), (0, W.l)(tt2?.id, F2), (0, D.o)(F2);
    let tk = (0, z.f)(tt2?.id, F2, tf === F2 ? eE2 : void 0), tO = !!tk, tE = (0, a.useMemo)(() => [tO], [tO]), { ref: tI, height: t_ } = (0, ew.Q)(tE);
    (0, Q.f)(eE2, e10 === eO.z.COLLABORATIVE), (0, e5.f)(), (0, e8.f)(), (0, eY.v)();
    let { editorAnimationsClass: tA, editorAnimationsCSSVars: tR } = (0, ed.G)({ editor: eE2, scrollingParentSelector: N2, disabledOverride: tg });
    (0, eY.C)(), (0, eX.e)(eE2, N2), (0, eB.f)(eE2, { disabled: !e92 && !p2 }), (0, eS.f)(), (0, e6.f)(eE2), (0, g.f)(tt2, te2, e10 === eO.z.COLLABORATIVE);
    let tT = (0, a.useRef)(null), { ref: tP, width: tD } = (0, ew.Q)(), tM = (0, et.N)(), tW = (0, v.K)()?.surface, tz = (0, j.w)(), [tN] = (0, a.useState)(() => e10 !== eO.z.PUBLIC_NON_COLLABORATIVE && (0, C.f)(null !== tz)), tL = (0, w.R)(), tF = tM && !(tW?.forceLightChrome ?? ez2), tX = (0, a.useMemo)(() => (0, eu.q)(tF), [tF]);
    console.debug(`%c[DocEditorComponent] RENDER - ${F2}`, "background-color: gold");
    let { togglePagesPanel: tU, isPagesPanelOpen: tB } = (0, eL.f)(tt2, !e_2, eE2), { toggleCommentsPanel: tG, isCommentsPanelOpen: tH } = (0, eP.f)(!e_2);
    (0, e$.f)(), (0, eJ.f)(), (0, ev.f)();
    let { toggleTemplateSettingsPanel: tV, isTemplateSettingsPanelOpen: t$, isTemplateSettingsPanelEnabled: tK } = (0, eV.f)(!e_2);
    (0, e3.f)(F2, tt2?.id, ti2), (0, a.useEffect)(() => () => {
      S2((0, V.E)()), S2((0, Y.X)()), e92 || S2((0, ep.J6)({ mode: em.f.DOC_VIEW }));
    }, [S2, e92]);
    let { isOpen: tq, onOpen: tJ, onClose: tQ } = (0, n.f)({ id: "gamma-mobile-app-toolbar-drawer-ipad" }), tY = e92 && (0, eC.Q)();
    (0, a.useEffect)(() => {
      if (tY) return ey.f.on("openMobileToolbarDrawer", tJ);
    }, [tY, tJ]), (0, a.useEffect)(() => {
      tY && (0, X.V)({ openSharePanel: () => ey.f.emit("openSharePanel", { view: "main", source: "mobileApp" }), openToolbarDrawer: () => ey.f.emit("openMobileToolbarDrawer", void 0) });
    }, [tY]), (0, e2.f)({ togglePagesPanel: tU, isPagesPanelOpen: tB });
    let tZ = (0, Z.l)(ta2) && ta2?.navEnabled && !tg && tm !== em.f.SLIDE_VIEW && !(0, eC.Q)(), t0 = (0, a.useCallback)(() => !!(eE2 && eE2.state.selection.empty), [eE2]), { leftPanelLifecycle: t1, rightPanelLifecycle: t5, globalPanelLifecycle: t8 } = (0, B.w)(), t2 = (0, U.r)(tt2?.workspace), t4 = (0, L.W)((0, T.M)(tt2, te2), t2), t3 = l.X._({ id: "X6YCwz" }), t7 = l.X._({ id: "abr3hR" }), t6 = (0, e1.f)(ez2 ? tD : null), t9 = (0, q.g)((0, V.g)("right")), ie = (0, a.useMemo)(() => {
      let e11 = tZ ? { "--doc-padding-top": ef.D } : void 0;
      return { ...tX, ...t6, ...e11 };
    }, [tX, t6, tZ]), it = (0, a.useMemo)(() => ({ left: t6["--doc-padding-left"], right: t6["--doc-padding-right"] }), [t6]), ii = o2 || (tS ? tt2?.archived || tt2?.disabled || tg || te2?.disabled || te2?.archived : te2?.disabled || te2?.archived || ta2?.archived || tg), ir = !(0, ek.r)(window.location.href) && !(0, eC.Q)(), is = e_2 ? null : tg && td2 ? (0, t.jsx)($.p, { docId: F2 }) : ir && eE2 ? (0, t.jsx)(eq.f, { isDark: tF, editor: eE2, scrollingParentSelector: N2, editorWrapperEl: tT.current, docEditorType: e10, isPagesPanelOpen: tB, togglePagesPanel: tU, isCommentsPanelOpen: tH, toggleCommentsPanel: tG, isTemplateSettingsPanelOpen: t$, toggleTemplateSettingsPanel: tV, isTemplateSettingsPanelEnabled: tK }) : null, io = !e_2 && !(tg && td2) && ir && !!eE2, il = ez2 ? tD : null, ia = (0, e0.f)(), id = ez2 && tm !== em.f.SLIDE_VIEW, ic = (tb || ez2) && null !== is && !e_2 && tx, iu = tW ? tW.showsFormattingBar : ic && !(tN && !tL), ih = (0, a.useMemo)(() => ({ isEmbedded: ez2, hasFilmstrip: ia, hasFormattingBar: ic, hasToolbarActions: !e_2, hasCommentModeToggle: io, hasImagineImageEditing: e92, hasCopyCardsToDeck: e92, hasImageModelPicker: e92, paneWidth: il, forceLightChrome: ez2, documentActionsPlacement: id ? "host" : "toolbar", condensedDocumentActions: ez2 && d2, ...tW }), [d2, tW, ia, ic, id, ez2, e92, e_2, il, io]), ip = (ti2 ? 2 : 1) - !!id, ig = (is ? I.f * (io ? ip : 1) : 0) + 63 * !!te2?.disabled + (iu ? el.N : 0) + (tk ? t_ || E.o : 0), im = tC?.settings?.needsEditorOnboarding;
    return (0, t.jsx)(eT.w.Provider, { value: tu, children: (0, t.jsx)(c.q, { children: (0, t.jsx)(ea.B.Provider, { value: ih, children: (0, t.jsx)(b.P.Provider, { value: it, children: (0, t.jsxs)(r.f, { direction: "column", h: "100%", ref: ez2 ? tP : void 0, children: [e92 && (0, t.jsx)(m.f, { editor: eE2 ?? null }), (0, t.jsx)(eD.f, { disabled: te2?.disabled, docId: F2 }), e92 && (0, t.jsx)(eW.f, { documentTitle: t4, isSearchModalEnabled: t0 }), tx && (0, t.jsx)(eG.t, { editor: eE2 }), (0, t.jsxs)(i.f, { flexShrink: 0, "data-guider-highlight": "editor-top-strip", "data-editor-top-strip": true, children: [is, iu && (0, t.jsx)(el.l, { isDark: tF }), tk && (0, t.jsx)(i.f, { ref: tI, children: (0, t.jsx)(E.v, { ...tk, isDark: tF }) })] }), eo2 ? (0, t.jsx)(eF.f, { docId: F2 }) : er2 ? (0, t.jsx)(eQ.f, { isInOfflineMode: tc2, docId: F2 }) : es2 ? (0, t.jsx)(eH.f, {}) : (0, t.jsxs)(r.f, { id: "doc-main", direction: "row", w: "100%", h: `calc(100% - ${ig}px)`, sx: { "--editor-padding-top": `${ig}px` }, "data-testid": "doc-editor-root", ref: tT, children: [e92 && im && tx && (0, t.jsx)(k.f, { editor: eE2 }), e92 && tx && (0, t.jsx)(O.f, {}), (0, t.jsx)(G.c, { panelLifecycle: t1, editor: eE2, paneLayout: e_2 ? "overlay" : ez2 ? "docked" : void 0, isHidden: tj }), (0, t.jsxs)(r.f, { flex: "1", direction: "column", position: "relative", minWidth: "0", h: "100%", children: [(0, t.jsxs)(i.f, { flex: "1", overflowY: x2 ? "visible" : "auto", overflowX: x2 ? "clip" : "hidden", pos: "relative", minWidth: "0", h: x2 ? void 0 : "100%", className: (0, s.f)(tn, tA), "data-tab-scroller": true, "data-hide-scrollbar": ez2 && t9 ? "" : void 0, style: { "--ai-editing-label": `'${t3}'`, "--ai-generating-label": `'${t7}'`, ...tR }, sx: { ...ie, "&[data-hide-scrollbar]": { scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } } }, children: [tg && (0, t.jsx)(eR.f, { loading: F2 !== tf, docId: F2, editor: eE2, previewSize: tp }, `${F2}__preview-editor`), e10 === eO.z.PUBLIC_NON_COLLABORATIVE ? (0, t.jsx)(eU.f, { docId: F2, snapshotId: te2?.currentSnapshotId, scrollingParentSelector: N2, onCreate: ex2 }) : (0, t.jsxs)(H.Z.Provider, { value: t8, children: [(0, t.jsx)(y.f, { docId: F2, file: tt2, readOnly: ii, hideForPreview: tg, onCreate: (e11) => {
      if (ex2(e11), th(e11.gammaDocId), tv && !tz) {
        let t10 = (0, ep.UK)((0, q.R)().getState());
        (0, f.d)({ editor: e11, rootNode: e11.state.doc, theme: t10, interactionId: ty, cardDimensions: ts2.cardDimensions });
      }
      e11.on("destroy", () => {
        th(null);
      });
    }, scrollingParentSelector: N2, animationsExtensionEnabled: true }, `${F2}__collaborative-editor`), eE2 && (0, t.jsx)(eg.f, { editor: eE2 })] }), tZ && (0, t.jsx)(tr, {}), e92 && !tg && (0, t.jsx)(eM.f, { editor: eE2 }, F2)] }), !e_2 && (0, t.jsx)(eh.f, { editorId: "main", children: (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(tl, { file: tt2, user: tC, docEditorType: e10, editor: eE2, editorWrapperDiv: tT.current, aspectRatioValue: to2 }) }) })] }), (0, t.jsx)("div", { id: "slide-view-portal", style: { display: "contents" } }), (0, t.jsx)(G.p, { panelLifecycle: t5, editor: eE2, paneLayout: e_2 ? "overlay" : ez2 ? "docked" : void 0 }), (0, t.jsx)("div", { id: "filmstrip-portal" }), (0, t.jsx)("div", { id: "diagram-editor-portal" })] }), tY && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(eK.f, { doc: te2, file: tt2, showButton: false }), te2 && (0, t.jsx)(eN.f, { doc: te2, file: tt2, isOpen: tq, onClose: tQ, editingEnabled: tx, commentsEnabled: true, onCommentFeedOpen: () => tG() })] })] }) }) }) }) });
  }, td = ({ docEditorType: e10, isReadOnly: i2, condensedDocumentActions: r2, syncModeWithUrl: n2, viewportScroll: s2 }) => {
    let { docId: o2 } = (0, eI.U)();
    return (0, t.jsx)(ex.m, { historyKey: o2, children: (0, t.jsx)(ta, { docEditorType: e10, isReadOnly: i2, condensedDocumentActions: r2, syncModeWithUrl: n2, viewportScroll: s2 }) });
  }, tc = (0, a.memo)(({ docEditorType: e10, docId: i2, canonicalizeUrl: r2, chrome: n2 = eO.H.FULL, editorStatusPresentation: s2 = "toast", onEditorReady: o2, onFileThemeReady: l2, children: a2, isReadOnly: d2, condensedDocumentActions: c2, syncModeWithUrl: u2, viewportScroll: f2 }) => {
    let h2 = (0, j.w)(), p2 = (0, v.K)()?.surface, g2 = (0, N.x)(e10 !== eO.z.PUBLIC_NON_COLLABORATIVE && !h2), m2 = h2?.fileYdoc ?? g2;
    return (0, t.jsx)(x.h.Provider, { value: n2 === eO.H.FULL, children: (0, t.jsx)(eA.C.Provider, { value: n2, children: (0, t.jsx)(eo.c.Provider, { value: s2, children: (0, t.jsxs)(eE.R, { docId: i2, canonicalizeUrl: r2, children: [o2 && (0, t.jsx)(ts, { onEditorReady: o2 }), a2, (0, t.jsxs)(N.C.Provider, { value: m2, children: [l2 && (0, t.jsx)(to, { onFileThemeReady: l2 }), (0, t.jsx)(el.f, { alwaysUseFixedFormattingBar: n2 === eO.H.EMBEDDED || !!p2?.showsFormattingBar, children: (0, t.jsx)(td, { docEditorType: e10, isReadOnly: d2, condensedDocumentActions: c2, syncModeWithUrl: u2, viewportScroll: f2 }) })] })] }) }) }) });
  });
}, 638585, (e) => {
  "use strict";
  e.s(["f", () => Z], 638585);
  var t = e.i(191788), i = e.i(501098), r = e.i(59614), n = e.i(15464), s = e.i(418755), o = e.i(551880), l = e.i(615393), a = e.i(88279), d = e.i(391398), c = e.i(969641), u = e.i(24790), f = e.i(613616), h = e.i(555145), p = e.i(344233), g = e.i(864860), m = e.i(887527), x = e.i(654656), j = e.i(524473), b = e.i(575084), v = e.i(541075);
  e.i(828525);
  var y = e.i(876533), w = e.i(896620), C = e.i(315261), S = e.i(358280), k = e.i(408122), O = e.i(606004), E = e.i(23917), I = e.i(440721), _ = e.i(241908), A = e.i(218945), R = e.i(338864);
  e.i(936221);
  var T = e.i(949125), P = e.i(703971), D = e.i(101904);
  e.i(254884);
  var M = e.i(753801), W = e.i(398358), z = e.i(75524), N = e.i(979021), L = e.i(647031), F = e.i(164149), X = e.i(853081);
  e.i(929508);
  var U = e.i(402261), B = e.i(675447), G = e.i(389928), H = e.i(360137);
  e.i(144786);
  var V = e.i(849187), $ = e.i(82050), K = e.i(78387), q = e.i(210104), J = e.i(305463);
  e.i(905506);
  var Q = e.i(84723);
  let Y = ({ closePanel: e2 }) => {
    let { editor: i2 } = (0, a.U)(), { getPos: n2, node: l2, activeNoteCardId: Y2 } = (0, s.g)(r.u), Z2 = (0, s.g)(o.vN), ee = (0, s.g)(o.CM), { cardId: et, canGoBack: ei, canGoForward: er, title: en, goToNextCard: es, goToPreviousCard: eo } = ((e3) => {
      let i3 = (0, s.g)(r.v), { title: n3 } = (0, P.f)({ cardId: i3 || void 0 }), l3 = (0, s.g)(o.XR, (...e4) => (0, T.default)(...e4)), a2 = l3.indexOf(i3 || ""), d2 = (0, t.useCallback)((t2) => () => {
        if (!e3) return;
        let i4 = l3[a2 + (t2 ? 1 : -1)] ?? l3[a2], r2 = (0, z.w)(e3, i4)?.pos;
        if (!r2 || ((0, W.c)(e3.state, r2) || e3.commands.selectInsideNodeAtPos(r2), (0, D.Q)({ name: "goToCard", cardId: i4, selectCard: false }))) return;
        let n4 = e3.view.nodeDOM(r2);
        n4 instanceof HTMLElement && (0, M.b)("editor").scrollElementIntoView({ element: n4, delay: 0 });
      }, [a2, e3, l3]);
      return { cardId: i3, title: n3 || "Untitled", canGoForward: a2 < l3.length - 1, canGoBack: a2 > 0, goToNextCard: d2(true), goToPreviousCard: d2(false) };
    })(i2), { isInOfflineMode: el } = (0, O.f)();
    (({ editor: e3, isReadonly: i3 }) => {
      let { selection: n3 } = ((e4) => {
        let [i4, r2] = (0, t.useState)(null);
        return (0, t.useEffect)(() => {
          if (!e4) return;
          let t2 = ({ editor: e5 }) => {
            r2(e5.state.selection);
          };
          t2({ editor: e4 });
          let i5 = (0, N.default)(t2, 200, { leading: true });
          return e4.on("selectionUpdate", i5), () => {
            e4.off("selectionUpdate", i5);
          };
        }, [e4]), { selection: i4 };
      })(e3), o2 = (0, s.t)();
      (0, t.useEffect)(() => {
        if (!e3) return;
        let t2 = (0, L.o)(e3.state.doc, e3.state.selection.from);
        if (t2 && t2.node && !(0, W.U)(t2.node)) {
          if (i3) return void o2((0, r.k)());
          (0, W.Z)(e3, t2.pos);
        }
      }, [o2, e3, i3, n3]);
    })({ editor: i2, isReadonly: !Z2 });
    let ea = (0, A.C)(), ed = ea ? "elevation.3" : "white", ec = ea ? "white" : "gray.800", eu = ea ? "gray.300" : "gray.500", { onClickGenerate: ef, isGenerating: eh, canGenerateCardNotes: ep } = (({ editor: e3, cardId: i3 }) => {
      let r2 = (0, s.g)($.A), n3 = (0, s.g)(o.vN), l3 = (0, V.S)("aiCardNotes"), a2 = (0, t.useCallback)((t2) => {
        if (!e3 || !i3) return;
        let r3 = (0, z.w)(e3, i3);
        if (!r3) return;
        let n4 = e3.state.doc.resolve(r3.pos), s2 = (0, W.g)(n4);
        if (!s2) return;
        let o2 = (0, J.o)(t2, e3.schema), { tr: l4 } = e3.state, a3 = s2.pos + 1, d3 = a3 + s2.node.content.size;
        l4.delete(a3, d3).insert(a3, o2.content), e3.view.dispatch(l4);
      }, [e3, i3]), d2 = (0, Q.m)(a2, 200), [c2, u2] = (0, t.useState)(false), { generate: f2 } = (0, X.C)("GenerateSpeakerNotes", { onStart() {
        u2(true), d2("");
      }, onContent(e4) {
        d2(e4);
      }, onComplete(e4) {
        d2(e4), u2(false);
      }, timeout: 3e4 }), h2 = (0, s.Q)(), p2 = (0, t.useCallback)(async () => {
        if (!r2 || !e3 || !i3) return;
        let t2 = (0, z.w)(e3, i3);
        if (!t2) return;
        let n4 = (0, F.b)(e3, t2.node, { disableBookmarks: true });
        n4.querySelectorAll("notes").forEach((e4) => {
          e4.parentElement?.removeChild(e4);
        });
        let s2 = (0, F.i)(n4), o2 = (0, U.f)(), l4 = (0, q.r)(e3, t2.pos), a3 = (0, B.f)(h2);
        await f2({ variables: { cardHtml: s2, previous: l4, outline: a3 }, workspaceId: r2.id }).promise, (0, H.X)("generateCardNotes", r2, o2);
      }, [f2, r2, e3, i3, h2]);
      return { onClickGenerate: (0, G.S)(p2, "generateCardNotes", K.o.GAMMA_UPSELL_CALLOUT_AI_CREDITS_GENERATE_CARD), isGenerating: c2, canGenerateCardNotes: l3 && n3 };
    })({ editor: i2, cardId: et });
    return (0, d.jsx)(y.f, { isDark: ea, children: (0, d.jsx)(I.f, { bgColor: ed, "data-panelid": "card-notes-panel", color: ec, children: (0, d.jsxs)(f.f, { direction: "column", h: "100%", flex: 1, children: [(0, d.jsxs)(f.f, { px: 6, py: 4, children: [(0, d.jsx)(f.f, { flex: 1, children: (0, d.jsxs)(h.f, { spacing: 4, children: [(0, d.jsx)(_.f, { children: (0, d.jsx)(S.O, { id: "TB1ffT" }) }), Z2 && !el && (0, d.jsx)(C.f, { label: (0, d.jsx)(S.O, { id: "qcPeK2" }) })] }) }), (0, d.jsx)(u.f, { "data-card-notes-close-button": true, onClick: e2 })] }), (0, d.jsxs)(x.f, { px: 6, pb: 4, alignItems: "stretch", flex: 1, overflowY: "hidden", spacing: 4, "data-card-notes-bubble-menu-target": true, children: [(0, d.jsxs)(h.f, { align: "end", children: [(0, d.jsx)(m.f, { fontWeight: "600", color: eu, wordBreak: "break-word", noOfLines: 2, "data-testid": "card-notes-card-title", py: 1, children: en }), (0, d.jsx)(g.f, {}), ep && (0, d.jsx)(w.f, { label: (0, d.jsxs)(h.f, { spacing: 0, children: [(0, d.jsx)(S.O, { id: "GyxUS3" }), (0, d.jsx)(E.i, { type: "generateCardNotes" })] }), placement: "top", children: (0, d.jsx)(c.f, { variant: "ghost", onClick: ef, isLoading: eh, isDisabled: el, size: "sm", "aria-label": k.X._({ id: "ziAjHi" }), rightIcon: (0, d.jsx)(v.f, { icon: b.zz }), flexShrink: 0, children: (0, d.jsx)(S.O, { id: "ziAjHi" }) }) })] }), l2 && (0, d.jsx)(R.L, { isEditable: Z2, isDark: ea, node: l2, getPos: n2 }, Y2), Z2 && (0, d.jsxs)(h.f, { children: [(0, d.jsx)(w.f, { label: ei ? "slide" === ee ? (0, d.jsx)(S.O, { id: "ttsG8P" }) : (0, d.jsx)(S.O, { id: "xIBriL" }) : "slide" === ee ? (0, d.jsx)(S.O, { id: "UEf4xu" }) : (0, d.jsx)(S.O, { id: "qrAJ5i" }), children: (0, d.jsx)(f.f, { flex: 1, children: (0, d.jsx)(p.f, { "aria-label": ei ? "slide" === ee ? k.X._({ id: "ttsG8P" }) : k.X._({ id: "xIBriL" }) : "slide" === ee ? k.X._({ id: "UEf4xu" }) : k.X._({ id: "qrAJ5i" }), icon: (0, d.jsx)(v.f, { icon: j.eI }), onClick: eo, isDisabled: !ei, flex: 1 }) }) }), (0, d.jsx)(w.f, { label: er ? "slide" === ee ? (0, d.jsx)(S.O, { id: "EoXt1H" }) : (0, d.jsx)(S.O, { id: "iVDELR" }) : "slide" === ee ? (0, d.jsx)(S.O, { id: "yi6ttI" }) : (0, d.jsx)(S.O, { id: "0pBmbI" }), children: (0, d.jsx)(f.f, { flex: 1, children: (0, d.jsx)(p.f, { "aria-label": er ? "slide" === ee ? k.X._({ id: "EoXt1H" }) : k.X._({ id: "iVDELR" }) : "slide" === ee ? k.X._({ id: "yi6ttI" }) : k.X._({ id: "0pBmbI" }), icon: (0, d.jsx)(v.f, { icon: j.t6 }), onClick: es, isDisabled: !er, flex: 1 }) }) })] })] })] }) }) });
  };
  Y.panelPosition = "right", Y.panelName = "card-notes";
  let Z = () => {
    let { togglePanel: e2, isPanelOpen: d2 } = (0, n.U)(Y), { editor: c2 } = (0, a.U)(), u2 = (0, s.t)(), f2 = (0, s.g)(o.C9) === l.f.SLIDE_VIEW;
    (0, t.useEffect)(() => {
      d2 && f2 && e2();
    }, [d2, e2, f2]), (0, t.useEffect)(() => {
      !d2 && c2 && (u2((0, r.w)({ isOpen: false })), c2.view.dispatch(c2.state.tr));
    }, [u2, c2, d2, e2]), (0, t.useEffect)(() => {
      if (c2) return i.f.on("toggle", ({ config: t2, clickedCardId: i2, activeNotesCardId: n2 }) => {
        (t2?.override || !d2 || i2 === n2) && (e2({ ...t2, disableTransition: true }), u2((0, r.w)({ isOpen: !d2 })), c2.view.dispatch(c2.state.tr));
      });
    }, [u2, c2, d2, e2]);
  };
}, 351800, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(349904), n = e.i(613616);
  e.i(828525);
  var s = e.i(78608), o = e.i(358280), l = e.i(408122), a = e.i(191788), d = e.i(72382);
  e.i(185340);
  var c = e.i(976154), u = e.i(606004);
  e.i(438109);
  var f = e.i(72634), h = e.i(749e3), p = e.i(82050), g = e.i(307591), m = e.i(418755), x = e.i(830075), j = e.i(685409), b = e.i(985718), v = e.i(551880);
  e.i(615835);
  var y = e.i(25747), w = e.i(644315), C = e.i(969641), S = e.i(24790), k = e.i(555145), O = e.i(721455), E = e.i(148318), I = e.i(182895), _ = e.i(704273), A = e.i(259658), R = e.i(575084), T = e.i(541075), P = e.i(241908);
  let D = ({ count: e2, onClose: i2, commentStatusFilter: r2, setCommentStatusFilter: s2 }) => (0, t.jsxs)(n.f, { width: "100%", px: 6, py: 4, justifyContent: "space-between", alignItems: "center", h: 16, tabIndex: 0, outline: "none", children: [(0, t.jsx)(n.f, { flex: 1, children: (0, t.jsxs)(k.f, { spacing: 4, children: [(0, t.jsx)(P.f, { children: (0, t.jsx)(o.O, { id: "eiUA4k", values: { count: e2 } }) }), (0, t.jsxs)(O.k, { closeOnSelect: true, children: [(0, t.jsx)(E.f, { as: C.f, size: "sm", rightIcon: (0, t.jsx)(T.f, { icon: R.dH, size: "xs", fixedWidth: true }), children: r2 === c.s1.Open ? (0, t.jsx)(o.O, { id: "dXB4UR" }) : (0, t.jsx)(o.O, { id: "jeFwPX" }) }), (0, t.jsx)(_.f, { zIndex: 3, children: (0, t.jsxs)(A.f, { defaultValue: r2, title: l.X._({ id: "0cVgUw" }), type: "radio", children: [(0, t.jsx)(I.f, { onClick: () => s2(c.s1.Open), value: "open", children: (0, t.jsx)(o.O, { id: "dXB4UR" }) }), (0, t.jsx)(I.f, { onClick: () => s2(c.s1.Closed), value: "closed", children: (0, t.jsx)(o.O, { id: "jeFwPX" }) })] }) })] })] }) }), (0, t.jsx)(S.f, { onClick: i2, "data-comment-feed-close-button": true })] });
  var M = e.i(102637), W = e.i(443270), z = e.i(590955), N = e.i(17031);
  let L = ({ user: e2, editor: i2 }) => {
    let [r2, n2] = (0, a.useState)(() => {
      let e3 = (0, W.M)(i2, N.I);
      return e3 && e3.length ? e3[0] : (0, W.g)(N.I, i2, "");
    });
    (0, a.useEffect)(() => {
      if (r2 && i2) return () => {
        i2.isDestroyed || i2.commands.createDraftComment?.(r2);
      };
    }, [r2, i2]);
    let s2 = (0, z.T)({ draftComment: r2, clearDraftComment() {
      r2 && i2.commands.removeDraftComments?.([r2]);
      let e3 = (0, W.g)(N.I, i2, "");
      i2.commands.createDraftComment?.(e3), n2(e3);
    }, editor: i2 }), o2 = (0, a.useCallback)(({ editor: e3 }) => {
      n2((t2) => t2 ? { ...t2, json: e3.view.state.doc.toJSON(), text: e3.view.state.doc.textContent } : t2);
    }, []);
    return (0, t.jsx)(M.f, { draftComment: r2, user: e2, onCommentDraftUpdate: o2, onCommentSave: s2, commentIdToHighlight: null });
  };
  e.s(["f", 0, ({ onClose: e2, editor: C2 }) => {
    let S2 = (0, m.g)(p.Q), { isInOfflineMode: k2 } = (0, u.f)(), [O2, E2] = (0, a.useState)(c.s1.Open), I2 = S2?.comments, _2 = S2?.comments?.filter((e3) => e3.status === O2), A2 = (0, m.g)(v.C9), R2 = (0, m.g)(p.o), T2 = (0, h.f)("comment", R2) && !k2, { user: P2 } = (0, y.G)(), M2 = (0, f.d)(R2, P2), W2 = (0, a.useMemo)(() => (0, w.T)({ items: _2 || [], sortBy: w.C, latestTimeGetterFn: w.M }), [_2]);
    return I2 && S2 && C2 ? (0, t.jsxs)(n.f, { direction: "column", h: "100%", overflowX: "hidden", className: x.J, w: "100%", children: [(0, t.jsx)(D, { commentStatusFilter: O2, setCommentStatusFilter: E2, count: _2?.length || 0, onClose: e2 }), (0, t.jsxs)(n.f, { direction: "column", className: "comments-list", flex: 1, overflowY: "auto", tabIndex: 0, outline: "none", children: [(0, t.jsx)(g.f, { description: (0, t.jsx)(o.O, { id: "pQvCbR" }), isInOfflineMode: k2, mx: 6 }), M2 && !P2 && S2 && (0, t.jsx)(b.f, { doc: S2, accessLink: M2 }), T2 && (0, t.jsx)(i.f, { px: 6, py: 2, children: (0, t.jsx)(L, { user: P2, editor: C2 }) }), !_2?.length && (0, t.jsx)(r.V, { p: 6, children: (0, t.jsx)(d.f, { size: "sm", title: "open" === O2 ? (0, t.jsx)(o.O, { id: "0Bm90s" }) : (0, t.jsx)(o.O, { id: "QnXc6h" }), description: (0, t.jsx)(o.O, { id: "iB9OEi" }) }) }), Object.entries(W2).filter(([, e3]) => e3.length).map(([i2, r2]) => (0, t.jsxs)(n.f, { direction: "column", children: [(0, t.jsx)(s.f, { px: 6, pt: 4, pb: 2, position: "sticky", top: -2, bg: "white", zIndex: 2, children: { today: l.X._({ id: "ecUA8p" }), thisWeek: l.X._({ id: "yByRxz" }), earlier: l.X._({ id: "HPqZkW" }) }[i2] }), (0, t.jsx)(n.f, { direction: "column", children: r2.map((i3) => (0, t.jsx)(j.f, { instanceType: "feed", userCanComment: T2, editor: C2, comment: i3, selfUser: P2, docId: S2?.id, editorMode: A2, onClose: e2, isRootComment: true, pt: 6, px: 6, pb: 4 }, i3.id)) })] }, i2))] })] }) : null;
  }], 351800);
}, 415276, 876048, (e) => {
  "use strict";
  var t = e.i(15464), i = e.i(391398), r = e.i(191788), n = e.i(440721), s = e.i(49202), o = e.i(88279), l = e.i(351800);
  let a = ({ closePanel: e2 }) => {
    let { editor: t2 } = (0, o.U)();
    return (0, r.useEffect)(() => {
      let t3 = ({ open: t4 }) => {
        t4 && e2();
      };
      return s.T.on(s.X.POPUP_COMMENT_TOGGLED, t3), () => {
        s.T.on(s.X.POPUP_COMMENT_TOGGLED, t3);
      };
    }, [e2]), (0, i.jsx)(n.f, { bgColor: "white", "data-panelid": "comment-feed-panel", children: (0, i.jsx)(l.f, { onClose: e2, editor: t2 }) });
  };
  a.panelPosition = "right", a.panelName = "comment-feed", a.minWidth = 340, e.s(["f", 0, (e2 = true) => {
    let { togglePanel: i2, isPanelOpen: r2 } = (0, t.U)(a, e2);
    return { toggleCommentsPanel: i2, isCommentsPanelOpen: r2 };
  }], 415276);
  var d = e.i(613616), c = e.i(654656), u = e.i(887527), f = e.i(969641), h = e.i(524473), p = e.i(541075), g = e.i(103104);
  e.s(["f", 0, ({ disabled: e2 = false, docId: t2 }) => {
    if (!e2) return null;
    let r2 = `https://metabase.internal.gamma.app/question/1558-workspace-lookup-by-id?org_id=none&doc_id=${t2}`;
    return (0, i.jsxs)(d.f, { direction: "row", bg: "red.500", color: "white", py: 3, px: 4, align: "center", fontSize: "sm", children: [(0, i.jsxs)(c.f, { flex: "1", align: "start", spacing: 0, children: [(0, i.jsxs)(u.f, { fontWeight: "bold", children: ["This ", g.rS, " is disabled."] }), (0, i.jsx)(u.f, { opacity: "0.7", fontSize: "xs", children: "It is only visible to Gamma support personnel. For more information, check the admin site." })] }), (0, i.jsx)(f.f, { variant: "plain", size: "sm", mr: 4, rightIcon: (0, i.jsx)(p.f, { icon: h.MR }), onClick: () => {
      window.open(r2, "_blank");
    }, children: "Admin page" })] });
  }], 876048);
}, 120344, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), n = e.i(860686), s = e.i(344233), o = e.i(935020), l = e.i(918228), a = e.i(524473), d = e.i(541075), c = e.i(358280), u = e.i(191788), f = e.i(422276), h = e.i(551880), p = e.i(615393), g = e.i(188407), m = e.i(227909), x = e.i(428683), j = e.i(264333), b = e.i(887527), v = e.i(276137);
  let y = ({ theme: e2, onClick: i2, isChecked: r2, index: n2, startIndex: s2 }) => (0, t.jsxs)(x.f, { gridColumnStart: n2 + 1 - s2, display: s2 > n2 ? "none" : "block", gridRow: 1, as: j.c, p: 2, transition: "all 0.2s ease-in-out", bgColor: r2 ? "blue.100" : "white", textAlign: "left", tabIndex: 0, borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", _focus: { boxShadow: r2 ? void 0 : "outline" }, outline: "none", onClick: i2, _hover: { bgColor: r2 ? "blue.100" : "blue.50" }, onKeyDown: (e3) => {
    ("Enter" === e3.key || " " === e3.key) && i2();
  }, "data-theme-id": e2.id, "data-testid": r2 ? "current-theme-preview" : void 0, cursor: "pointer", children: [(0, t.jsx)(v.f, { theme: e2 }), (0, t.jsxs)(l.f, { direction: "row", spacing: 1, pt: 1, children: [r2 && (0, t.jsx)(m.f, { w: 3, h: "auto", mr: 1, color: "blue.700" }), (0, t.jsx)(b.f, { fontSize: "sm", noOfLines: 1, "data-testid": "theme-name", color: r2 ? "blue.700" : void 0, children: e2.name })] })] });
  y.displayName = "DemoDocThemePreview";
  let w = "white";
  e.s(["f", 0, ({ templateTheme: m2, setTheme: x2, currentThemeId: j2 }) => {
    let b2 = (0, f.H)(h.C9) === p.f.SLIDE_VIEW, [v2, C] = (0, u.useState)([]), [S, k] = (0, u.useState)(false), [O, E] = (0, u.useState)(0), I = (0, g.Z)({ base: 3, md: 4, lg: 5 }) || 3;
    (0, u.useEffect)(() => {
      e.A(633653).then((e2) => {
        C(e2.GLOBAL_THEMES);
      });
    }, []);
    let _ = [...m2 ? [m2] : [], ...v2.filter((e2) => e2.id !== m2?.id)], A = (0, u.useCallback)((e2) => {
      1 === e2 ? E((e3) => e3 + 1) : E((e3) => e3 - 1);
    }, []);
    return b2 ? (0, t.jsx)(t.Fragment, {}) : (0, t.jsx)(o.f, { children: (0, t.jsxs)(r.f, { w: "100%", position: "absolute", bottom: 0, left: 0, bgColor: w, zIndex: "sticky", direction: "column", borderTop: "3px solid var(--chakra-colors-trueblue-500)", minH: 12, p: 2, justifyContent: "center", children: [(0, t.jsx)(r.f, { alignItems: "flex-end", justify: "flex-end", children: (0, t.jsx)(i.f, { variant: "ghost", size: "sm", rightIcon: (0, t.jsx)(d.f, { icon: S ? a.es : a.tn }), onClick: () => k((e2) => !e2), children: S ? (0, t.jsx)(c.O, { id: "yz7wBu" }) : (0, t.jsx)(c.O, { id: "x6tIe-" }) }) }), (0, t.jsx)(r.f, { justify: "flex-start", align: "flex-start", bgColor: w, w: "100%", children: S && (0, t.jsxs)(l.f, { direction: "row", align: "center", justify: "center", w: "100%", children: [(0, t.jsx)(s.f, { "aria-label": "Left", onClick: () => A(-1), variant: "ghost", isDisabled: 0 === O, icon: (0, t.jsx)(d.f, { icon: a.i4 }) }), (0, t.jsx)(n.f, { w: "100%", flex: 1, overflow: "hidden", padding: 2, transition: "all 0.2s ease-in-out", templateColumns: [`repeat(${I}, calc(100% / ${I} - 1em))`], gap: "0 1em", bgColor: w, children: _.map((e2, i2) => (0, t.jsx)(y, { index: i2, startIndex: O, isChecked: e2.id === j2, theme: e2, onClick: () => {
      x2(e2);
    } }, e2.id)) }), (0, t.jsx)(s.f, { "aria-label": "Right", variant: "ghost", isDisabled: O + I > _.length, onClick: () => A(1), icon: (0, t.jsx)(d.f, { icon: a.Vl }) })] }) })] }) });
  }], 120344);
}, 112014, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(613616), r = e.i(191788), n = e.i(82050), s = e.i(418755), o = e.i(969641), l = e.i(335799), a = e.i(402818), d = e.i(555145), c = e.i(344233), u = e.i(306841), f = e.i(977790), h = e.i(891494), p = e.i(45646), g = e.i(882255), m = e.i(50034), x = e.i(524473), j = e.i(541075);
  e.i(828525);
  var b = e.i(896620), v = e.i(358280), y = e.i(408122);
  e.i(855795);
  var w = e.i(206474), C = e.i(103104), S = e.i(551880), k = e.i(615393), O = e.i(658817);
  let E = ({ editorWrapperEl: e2, scrollingParentSelector: i2 }) => {
    let { enterSlideView: n2, exitSlideView: E2, setExitedFullscreenByClick: I2, isFullscreen: _, enterFullscreen: A, exitFullscreen: R } = (0, O.f)({ editorWrapperEl: e2, scrollingParentSelector: i2 }), T = (0, s.g)(S.C9), P = (0, s.g)(S.CM), D = (0, r.useRef)(T);
    return (0, r.useEffect)(() => {
      D.current = T;
    }, [T]), (0, t.jsxs)(d.f, { children: [(0, t.jsxs)(l.f, { isAttached: true, size: "sm", children: [(0, t.jsx)(b.f, { label: T === k.f.DOC_VIEW ? (0, t.jsx)(v.O, { id: "ek5OwP", values: { GAMMA_ARTIFACT_PROPER_NOUN: C.rS } }) : (0, t.jsx)(v.O, { id: "43JI0J", values: { GAMMA_ARTIFACT_PROPER_NOUN: C.rS } }), children: (0, t.jsx)(o.f, { variant: T === k.f.DOC_VIEW ? "solid" : "plain", cursor: T === k.f.SLIDE_VIEW ? "pointer" : "auto", onClick: () => {
      T === k.f.SLIDE_VIEW && E2();
    }, leftIcon: (0, t.jsx)(j.f, { icon: x.aV }), children: (0, t.jsx)(v.O, { id: "7Zdnlq" }) }) }), (0, t.jsx)(b.f, { label: T === k.f.SLIDE_VIEW ? (0, t.jsx)(v.O, { id: "Zfr5aa", values: { GAMMA_ARTIFACT_PROPER_NOUN: C.rS } }) : (0, t.jsx)(v.O, { id: "rK6Cev", values: { GAMMA_ARTIFACT_PROPER_NOUN: C.rS } }), children: (0, t.jsx)(o.f, { variant: T === k.f.SLIDE_VIEW ? "solid" : "plain", cursor: T === k.f.DOC_VIEW ? "pointer" : "auto", onClick: () => {
      T === k.f.DOC_VIEW && n2({ fullscreen: false });
    }, leftIcon: (0, t.jsx)(j.f, { icon: x.bX }), children: (0, t.jsx)(v.O, { id: "FOoDGS" }) }) })] }), T === k.f.SLIDE_VIEW && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(a.f, { orientation: "vertical" }), (0, t.jsx)(b.f, { label: _ ? (0, t.jsx)(v.O, { id: "IkOhTI" }) : (0, t.jsx)(v.O, { id: "q8ARHN" }), children: (0, t.jsx)(c.f, { size: "sm", "aria-label": _ ? y.X._({ id: "IkOhTI" }) : y.X._({ id: "q8ARHN" }), borderRadius: "md", icon: (0, t.jsx)(j.f, { icon: _ ? x.iK : x.CG }), onClick: _ ? () => {
      I2(true), R();
    } : A }) }), (0, t.jsxs)(u.f, { children: [(0, t.jsx)(m.f, { children: (0, t.jsx)(o.f, { size: "sm", variant: "plain", fontWeight: "normal", children: (0, t.jsx)(v.O, { id: "77Emn0" }) }) }), (0, t.jsxs)(g.f, { border: "1px solid #eee !important", children: [(0, t.jsx)(f.f, {}), (0, t.jsx)(p.f, {}), (0, t.jsx)(h.f, { children: (0, t.jsx)(w.H, { list: [{ description: "slide" === P ? (0, t.jsx)(v.O, { id: "GqhvO7" }) : (0, t.jsx)(v.O, { id: "CFOEVk" }), shortcut: ["\u2190", "\u2192"] }, { description: (0, t.jsx)(v.O, { id: "UCxK2S" }), shortcut: ["\u2191", "\u2193"] }, { description: (0, t.jsx)(v.O, { id: "IkakN2" }), shortcut: "Esc" }, { description: (0, t.jsx)(v.O, { id: "CgmvBu" }), shortcut: "S" }, { description: "slide" === P ? (0, t.jsx)(v.O, { id: "Tr52P0" }) : (0, t.jsx)(v.O, { id: "0w5Dev" }), shortcut: "Enter" }, { description: "slide" === P ? (0, t.jsx)(v.O, { id: "zfBRdq" }) : (0, t.jsx)(v.O, { id: "Tbhh4z" }), shortcut: "Mod+Shift+O" }, { description: (0, t.jsx)(v.O, { id: "K0Oq_D" }), shortcut: "R" }] }) })] })] })] })] });
  }, I = (0, r.memo)(function({ scrollingParentSelector: e2, editorWrapperEl: o2 }) {
    (0, s.g)(n.Q);
    let l2 = (0, r.useRef)(null);
    return (0, t.jsx)(i.f, { ref: l2, bg: "white", borderBottom: "3px solid var(--chakra-colors-trueblue-600)", position: "absolute", zIndex: "overlay", top: 0, left: 0, right: 0, p: 2, alignItems: "flex-start", justifyContent: "flex-start", pr: 6, children: (0, t.jsx)(i.f, { direction: "column", w: "100%", children: (0, t.jsx)(E, { editorWrapperEl: o2, scrollingParentSelector: e2 }) }) });
  });
  e.s(["f", 0, I], 112014);
}, 318, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(969641), n = e.i(349904), s = e.i(970346), o = e.i(116734), l = e.i(613616), a = e.i(918228);
  e.i(828525);
  var d = e.i(876533), c = e.i(358280), u = e.i(191788);
  e.i(144786);
  var f = e.i(849187), h = e.i(82050), p = e.i(418755), g = e.i(218945), m = e.i(645315), x = e.i(256266), j = e.i(676828), b = e.i(847092), v = e.i(620020), y = e.i(524473), w = e.i(541075), C = e.i(41158);
  e.i(185340);
  var S = e.i(976154), k = e.i(727961), O = e.i(103104), E = e.i(47735), I = e.i(842368), _ = e.i(989568), A = e.i(854097), R = e.i(84760), T = e.i(349324), P = e.i(609589), D = e.i(76195);
  e.i(615835);
  var M = e.i(25747), W = e.i(52307), z = e.i(387451), N = e.i(96953), L = e.i(281107), F = e.i(285256), X = e.i(986210);
  let U = ({ isOpen: e2, onClose: i2 }) => (0, t.jsx)(d.f, { isDark: false, children: (0, t.jsxs)(W.S, { isOpen: e2, placement: "bottom", onClose: i2, isFullHeight: true, children: [(0, t.jsx)(F.f, {}), (0, t.jsxs)(L.f, { h: "calc(var(--100vh) - 24px)", p: 0, children: [(0, t.jsx)(N.f, { zIndex: "sticky" }), (0, t.jsx)(z.f, { p: 0, children: (0, t.jsx)(X.f, { onGenerateSuccess: i2 }) })] })] }) });
  var B = e.i(576897), G = e.i(887527), H = e.i(736386), V = e.i(274898);
  e.i(734710);
  var $ = e.i(78387), K = e.i(468738);
  let q = () => {
    let { openUpsellModal: e2 } = (0, H.l)(), i2 = (0, K.T)(), n2 = (0, g.C)(), s2 = (0, u.useRef)(false), o2 = (0, V.f)();
    if ((0, u.useEffect)(() => {
      o2 || s2.current || (s2.current = true, i2?.track($.o.POST_GEN_BANNER_SHOWN, {}));
    }, [i2, o2]), o2) return null;
    let l2 = n2 ? { bgGradient: "linear-gradient(0deg, var(--chakra-colors-gray-900) 0%, var(--chakra-colors-gray-950) 100%)", border: "gray.950", title: "gray.50", description: "gray.500" } : { bgGradient: "linear-gradient(180deg, var(--chakra-colors-purple-100) 0%, var(--chakra-colors-purple-50) 70%)", border: "gray.200", title: "gray.800", description: "gray.600" };
    return (0, t.jsxs)(a.f, { direction: { base: "column", sm: "row" }, w: "650px", maxW: "calc(100vw - 32px)", mx: "auto", py: 5, px: { base: 4, sm: 12 }, bgGradient: l2.bgGradient, position: "relative", align: "center", borderRadius: "20px", gap: 4, zIndex: 1, borderWidth: "1px", borderColor: l2.border, children: [(0, t.jsxs)(a.f, { flex: 2, spacing: 2, children: [(0, t.jsx)(j.f, { size: "md", color: l2.title, children: (0, t.jsx)(c.O, { id: "XyEu6R" }) }), (0, t.jsx)(G.f, { color: l2.description, fontSize: "sm", children: (0, t.jsx)(c.O, { id: "2NukJd", values: { GAMMA_PROPER_NOUN: O.Wk } }) })] }), (0, t.jsx)(r.f, { variant: "solid", colorScheme: "blue", size: "md", px: 9, w: { base: "100%", sm: "auto" }, onClick: () => {
      e2({ segmentEvent: $.o.POST_GEN_BANNER_SEE_PLANS_CLICKED, targetFeature: null, upsellLocation: "postGenPaidPlanBanner" });
    }, children: (0, t.jsx)(c.O, { id: "ruKb0q" }) })] });
  }, J = ({ doc: e2, file: i2 }) => {
    let n2 = (0, g.C)(), s2 = e2?.docGenerateInput?.docGeneration?.generationType === S.ee.GenerateV3, o2 = (0, v.f)(), l2 = (0, A.l)(i2), d2 = (0, u.useMemo)(() => (0, B.E)({ docTitle: e2?.title, docId: e2?.id, token: l2?.token, absolute: true }), [e2, l2?.token]), { onCopy: f2 } = (0, b.f)(d2), h2 = (0, u.useCallback)(() => {
      (0, _._)({ docId: e2?.id, source: "docWizardFooter", type: "tokenUrl" }), f2(), o2({ title: (0, t.jsx)(c.O, { id: "pQjjYo" }), status: "success", position: "top", duration: 1e3, isClosable: false });
    }, [e2?.id, f2, o2]), p2 = (0, D.k)();
    return (0, t.jsxs)(a.f, { spacing: 4, textAlign: "center", maxW: "450px", mx: "auto", w: "100%", children: [(0, t.jsx)(j.f, { size: "md", children: (0, t.jsx)(c.O, { id: "bB-DHs" }) }), " ", (0, t.jsx)(r.f, { as: C.default, target: (0, x.O)() ? "_self" : "_blank", variant: "solid", colorScheme: n2 ? "blackAlpha" : "whiteAlpha", leftIcon: (0, t.jsx)(w.f, { icon: y.$E }), href: "/create", children: (0, t.jsx)(c.O, { id: "xFxi2V" }) }), p2 ? (0, t.jsx)(r.f, { leftIcon: (0, t.jsx)(w.f, { icon: y.Wg }), variant: "plain", as: C.default, target: (0, x.O)() ? "_self" : "_blank", href: p2, children: s2 ? (0, t.jsx)(c.O, { id: "NMXpiR" }) : (0, t.jsx)(c.O, { id: "550oRP" }) }) : (0, t.jsx)(r.f, { leftIcon: (0, t.jsx)(w.f, { icon: y.dl }), variant: "plain", onClick: h2, children: (0, t.jsx)(c.O, { id: "RGCCrg" }) })] });
  }, Q = () => {
    let { isOpen: e2, onClose: i2, onOpen: n2 } = (0, E.f)({ id: "add-page-ai-modal" }), s2 = (0, p.g)(T.Q), o2 = (0, P.l)(s2), { publishSite: l2, isPublishing: d2 } = (0, R.f)({ site: s2 }), u2 = (0, g.C)();
    return (0, t.jsxs)(a.f, { spacing: 4, textAlign: "center", maxW: "450px", mx: "auto", w: "100%", children: [(0, t.jsx)(j.f, { size: "md", children: (0, t.jsx)(c.O, { id: "bB-DHs" }) }), (0, t.jsx)(r.f, { variant: "solid", colorScheme: u2 ? "blackAlpha" : "whiteAlpha", leftIcon: (0, t.jsx)(w.f, { icon: y.$E }), onClick: n2, children: (0, t.jsx)(c.O, { id: "K3193W" }) }), o2 && (0, t.jsx)(r.f, { leftIcon: (0, t.jsx)(w.f, { icon: y.Iw }), variant: "plain", onClick: l2, isLoading: d2, children: (0, t.jsx)(c.O, { id: "2uGo_E" }) }), (0, t.jsx)(U, { isOpen: e2, onClose: i2 })] });
  }, Y = () => (0, t.jsx)(a.f, { spacing: 4, textAlign: "center", maxW: "450px", mx: "auto", w: "100%", children: (0, t.jsx)(j.f, { size: "md", children: (0, t.jsx)(c.O, { id: "tL6yYg", values: { GAMMA_PROPER_NOUN: O.Wk } }) }) }), Z = ({ doc: e2, file: i2 }) => (0, f.S)("postGenPaidPlanBanner") ? (0, t.jsx)(q, {}) : (0, t.jsx)(J, { file: i2, doc: e2 }), ee = ({ doc: e2, file: i2 }) => {
    let r2 = e2?.docGenerateInput?.docGeneration?.generationType, { currentWorkspace: n2 } = (0, M.G)(), s2 = !(0, I.r)(n2), { data: o2 } = (0, k.k3)({ variables: { workspaceId: n2?.id, first: 2 }, skip: !s2 || !n2?.id }), l2 = (o2?.docGenerations?.edges?.length ?? 0) >= 2;
    return e2 && i2 ? r2 === S.ee.UploadPptV2 ? (0, t.jsx)(Y, {}) : s2 && l2 && !i2.site ? (0, t.jsx)(Z, { doc: e2, file: i2 }) : i2.site ? i2.site && !(0, x.r)() ? (0, t.jsx)(Q, {}) : null : (0, t.jsx)(J, { file: i2, doc: e2 }) : null;
  };
  var et = e.i(951660), ei = e.i(320037), er = e.i(910656), en = e.i(522003), es = e.i(83002), eo = e.i(929508), el = e.i(49202);
  let ea = ({ docId: e2, isDark: i2, generationType: r2, interactionId: n2 }) => {
    let s2 = (0, u.useMemo)(() => {
      let e3 = r2 === S.ee.UploadPptV2 ? en.n : en.b;
      return (0, et.default)((0, er.default)((0, ei.default)((0, er.default)(e3), "category"))).concat([en.I]);
    }, [r2]), o2 = (0, u.useCallback)((t2) => {
      (0, eo.N)({ rating: t2, doc_id: e2, interactionId: n2, generationType: r2 });
    }, [e2, r2, n2]), l2 = (0, u.useCallback)((t2, i3, s3) => {
      (0, eo.o)({ feedback: i3, tags: s3, rating: t2, doc_id: e2, generationType: r2, interactionId: n2 });
    }, [e2, r2, n2]), a2 = (0, u.useCallback)((e3) => {
      el.T.emit("queueBuddyEditMessage", { message: e3 });
    }, []);
    return (0, t.jsx)(es.q, { feedbackTags: s2, trackRating: o2, trackFeedback: l2, onTalkToAgent: a2, isDark: i2 });
  };
  var ed = e.i(398285), ec = e.i(44850), eu = e.i(341010), ef = e.i(36252);
  e.i(500711);
  var eh = e.i(500190), ep = e.i(372764);
  let eg = (0, u.memo)(({ interactionId: e2 }) => {
    let j2 = (0, p.g)(h.Q), b2 = (0, p.g)(h.o), v2 = (0, f.S)("insertWidgetBottom"), y2 = (0, g.C)(), w2 = j2?.docGenerateInput?.docGeneration?.generationType, C2 = v2 ? m.q : m.F, [S2, k2] = (0, u.useState)(false), O2 = (0, u.useCallback)(() => {
      k2(true);
    }, []), E2 = y2 ? { background: "gray.800", color: "white", borderTop: "2px solid var(--chakra-colors-whiteAlpha-200)" } : { background: "white", color: void 0, borderTop: "2px solid var(--chakra-colors-blackAlpha-200)" };
    return j2 ? (0, t.jsx)(d.f, { isDark: y2, children: (0, t.jsx)(l.f, { className: "chakra-dont-set-collapse", "data-doc-wizard-footer": true, w: "100%", mt: (0, x.r)() ? void 0 : `-${C2}`, children: (0, t.jsx)(s.f, { in: !S2, style: { width: "100%" }, unmountOnExit: true, children: (0, t.jsx)(l.f, { pt: [10, 10, 20], pb: [4, 4, 8], w: "100%", position: "relative", ...E2, children: (0, t.jsx)(o.f, { maxW: "full", children: (0, t.jsxs)(a.f, { spacing: 8, children: [(0, t.jsx)(ee, { file: b2, doc: j2 }), (0, t.jsx)(i.f, { maxW: "450px", mx: "auto", w: "100%", children: (0, t.jsx)(ea, { docId: j2.id, isDark: y2, interactionId: e2, generationType: w2 }) }), (0, t.jsx)(n.V, { pt: [0, 0, 4], w: "100%", children: (0, t.jsx)(r.f, { size: "sm", onClick: O2, variant: "text", colorScheme: "blackAlpha", children: (0, t.jsx)(c.O, { id: "vLyv1R" }) }) })] }) }) }) }) }) }) : null;
  });
  eg.displayName = "DocWizardFooterInner", e.s(["f", 0, ({ editor: e2 }) => {
    let { interactionId: i2 } = (({ editor: e3 }) => {
      let t2 = e3 ? (0, ep._)(e3)?.generateInfo ?? {} : {}, i3 = ((e4) => {
        let [t3] = (0, u.useState)(() => (0, B.X)()[e4]);
        return (0, u.useEffect)(() => {
          setTimeout(() => {
            let t4 = (0, B.X)()[e4];
            void 0 !== t4 && t4 !== eu.r && "export_failure_email" !== t4 && (0, eh.K)({ query: { ...(0, B.X)(), [e4]: void 0 }, emitChange: false });
          });
        }, []), t3;
      })("source"), r2 = (0, p.g)((0, ec.z)(e3?.gammaDocId)), n2 = null, { user: s2 } = (0, M.G)(), o2 = s2?.settings?.needsEditorOnboarding, l2 = eu.L.includes(i3), a2 = i3 === eu.$ || i3 === eu.t;
      return (0, u.useEffect)(() => {
        o2 && a2 && ef.f.emit("triggerOnboarding", { reason: "aiGenerate" });
      }, [o2, a2]), l2 ? r2 && ("complete" === r2.status || "error" === r2.status) && (n2 = r2.id) : i3 === ed.K && (n2 = t2.interactionId ?? null), { interactionId: n2 };
    })({ editor: e2 });
    return i2 ? (0, t.jsx)(eg, { interactionId: i2 }) : null;
  }], 318);
}, 36299, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(958678), r = e.i(926970);
  e.s(["f", 0, ({ documentTitle: e2, isSearchModalEnabled: n }) => (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)("style", { id: "editorStyleOverride", children: "body {overflow: hidden;}" }), (0, t.jsx)(i.default, { children: (0, t.jsx)("title", { children: e2 }) }), (0, t.jsx)(r.f, { isEnabledFn: n })] })]);
}, 999361, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(335799), n = e.i(344233), s = e.i(524473), o = e.i(541075), l = e.i(408122), a = e.i(388419), d = e.i(673707), c = e.i(191261);
  e.s(["f", 0, ({ buttonProps: e2, onEditClick: u, requestAccess: f, showShare: h, pendingRequestLabel: p, onUndo: g, showToc: m, onTocOpen: x, showMenu: j, onMenuOpen: b }) => (0, t.jsxs)(r.f, { variant: "ghost", spacing: 0, children: [u && (0, t.jsx)(n.f, { ...e2, fontSize: "sm", onClick: u, icon: (0, t.jsx)(o.f, { icon: s.j1 }), "aria-label": l.X._({ id: "CnLFZn" }) }), f && (0, t.jsx)(d.s, { file: f.file, currentPermission: f.currentPermission, source: "toolbar", iconOnly: true, buttonProps: { ...e2, size: "md" } }), h && (0, t.jsxs)(i.f, { position: "relative", children: [(0, t.jsx)(n.f, { ...e2, "aria-label": l.X._({ id: "AablUs" }), icon: (0, t.jsx)(o.f, { icon: s.Iw }), onClick: () => {
    c.f.emit("openSharePanel", { view: "main", source: "toolbarShare" });
  } }), p && (0, t.jsx)(a.f, { label: p, placement: "corner", "aria-label": l.X._({ id: "T5FY3N", values: { pendingRequestLabel: p } }) })] }), g && (0, t.jsx)(n.f, { ...e2, "aria-label": l.X._({ id: "VLcql9" }), onClick: g, icon: (0, t.jsx)(o.f, { icon: s.ir }) }), m && (0, t.jsx)(n.f, { ...e2, "aria-label": l.X._({ id: "tQhevP" }), onClick: x, icon: (0, t.jsx)(o.f, { icon: s.JK }) }), j && (0, t.jsx)(n.f, { ...e2, "aria-label": l.X._({ id: "m4TlEL" }), onClick: b, icon: (0, t.jsx)(o.f, { icon: s.vm }) })] })]);
}, 988044, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(52307), r = e.i(387451), n = e.i(281107), s = e.i(285256), o = e.i(613616), l = e.i(406112);
  e.i(828525);
  var a = e.i(209971), d = e.i(191788), c = e.i(593058);
  e.i(144786);
  var u = e.i(849187), f = e.i(749e3), h = e.i(478795), p = e.i(82050), g = e.i(498682), m = e.i(418755), x = e.i(369740);
  e.i(484484);
  var j = e.i(896199), b = e.i(547366), v = e.i(322528), y = e.i(820555), w = e.i(333898), C = e.i(192785), S = e.i(839495), k = e.i(995938);
  e.i(910287);
  var O = e.i(88279), E = e.i(541083), I = e.i(351800), _ = e.i(318), A = e.i(958374), R = e.i(8443), T = e.i(280589), P = e.i(191261), D = e.i(24790), M = e.i(428683), W = e.i(969641), z = e.i(676828), N = e.i(818315), L = e.i(918228), F = e.i(887527), X = e.i(524473), U = e.i(541075), B = e.i(649543), G = e.i(358280), H = e.i(367792), V = e.i(325059), $ = e.i(103104);
  e.i(734710);
  var K = e.i(78387), q = e.i(468738), J = e.i(576897);
  let Q = { src: e.i(349944).default, width: 673, height: 515, blurWidth: 8, blurHeight: 6, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAYAAAD+Bd/7AAAA0UlEQVR42gHGADn/AAAAAAAICQkJYmhuf0lVbo4xOUxkJCkzQiUlJiwICAgJAAEFCAoSKTxKmKi62muIyf5igMT6b4W68ayqsuJ2dHeRAAIUICkZcKzdnLnU/nyMyf91hcj/dojE/1OJsfdATVh4AA0VHytEdKflqr/T/6Gkx/+dnsP/nJ7C/157rfIVITFEADMgIzu/fZzn07vJ/7irvv/ClbL/0oWr/8xql/I6HStEAGBXVHTJwMf32NTW/sa5wOybcIi9jlFupnc6VYceDhUhdrZfg0+sHwMAAAAASUVORK5CYII=" }, Y = "u" > typeof navigator && navigator.share, Z = { logo: (0, t.jsx)(B.f, { w: "120px" }), title: (0, t.jsx)(G.O, { id: "ytdpwT" }), image: Q, body: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(G.O, { id: "w-pzcB", values: { GAMMA_PROPER_NOUN: $.Wk } }), " ", (0, t.jsx)("span", { role: "img", "aria-label": "magic wand", children: "\u{1FA84}" })] }), helpText: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(G.O, { id: "6Y8GST" }), " ", (0, t.jsx)("span", { role: "img", "aria-label": "email", children: "\u2709\uFE0F" })] }) }, ee = { edit: Z, editFromToolbar: { ...Z, helpText: (0, t.jsx)(G.O, { id: "b0JDPO" }) } }, et = ({ variant: e2, onClose: i2 }) => {
    let r2 = (0, V.i)() ? X.eI : X.t6, n2 = (0, m.g)(p.Q) || null, s2 = (0, q.T)(), o2 = (0, d.useCallback)(async () => {
      if (n2) try {
        s2?.track(K.o.MOBILE_EDITOR_SWITCH_TO_DESKTOP_DRAWER_SHARE_BUTTON_TAPPED, { doc_id: n2.id, doc_title: n2.title, source: e2 });
        let t2 = (0, J.E)({ docId: n2.id, docTitle: n2.title, absolute: true });
        await navigator.share({ title: n2.title, url: `${H.S.FRONTEND_URL}/signin?redirect_to=${encodeURIComponent(t2)}` });
      } catch (e3) {
        console.error("Error sharing doc", e3);
      }
    }, [n2, e2, s2]);
    (0, d.useEffect)(() => {
      s2?.track(K.o.MOBILE_EDITOR_SWITCH_TO_DESKTOP_DRAWER_VIEWED, { doc_id: n2?.id, doc_title: n2?.title, source: e2 });
    }, [n2, e2, s2]);
    let l2 = ee[e2];
    return (0, t.jsxs)(L.f, { children: [(0, t.jsxs)(L.f, { spacing: 2, alignItems: "center", children: [(0, t.jsxs)(L.f, { spacing: 4, children: [l2.logo && l2.logo, l2.image && (0, t.jsx)(M.f, { w: "100%", p: 6, children: (0, t.jsx)(N.f, { src: l2.image.src, alt: "Open on desktop" }) })] }), (0, t.jsx)(z.f, { size: "md", textAlign: "center", children: l2.title })] }), (0, t.jsx)(F.f, { textAlign: "center", children: l2.body }), (0, t.jsxs)(L.f, { spacing: 6, alignItems: "center", children: [l2.helpText && (0, t.jsx)(F.f, { fontSize: "sm", color: "gray.500", children: l2.helpText }), (0, t.jsxs)(L.f, { spacing: 2, w: "100%", children: [Y && (0, t.jsx)(W.f, { width: "100%", onClick: o2, size: "md", variant: "plain", leftIcon: (0, t.jsx)(U.f, { icon: X.MV }), children: (0, t.jsx)(G.O, { id: "Z8lGw6" }) }), (0, t.jsx)(W.f, { width: "100%", onClick: i2, size: "sm", variant: "ghost", colorScheme: "gray", rightIcon: (0, t.jsx)(U.f, { icon: r2 }), children: (0, t.jsx)(G.O, { id: "xGe7OC" }) })] })] })] });
  }, ei = (0, d.memo)(({ isOpen: e2, onClose: i2, variant: r2 }) => (0, t.jsxs)(a.J, { isOpen: e2, onClose: i2, drawerProps: { placement: "bottom", isFullHeight: false }, drawerContentProps: { h: "auto", w: "100%", p: 6 }, children: [(0, t.jsx)(et, { variant: r2, onClose: i2 }), (0, t.jsx)(D.f, { position: "absolute", insetEnd: 3, top: 3, onClick: i2, "aria-label": "Close" })] }));
  ei.displayName = "SwitchToDesktopDrawer";
  var er = e.i(203828), en = e.i(44850);
  e.i(905506);
  var es = e.i(84723);
  e.s(["f", 0, ({ doc: e2, file: D2, docEditorType: M2, commentsEnabled: W2 = true, scrollingParentSelector: z2 }) => {
    let [N2, L2] = (0, d.useState)(null), { docId: F2, setCollaborativeEditorInstance: X2, editor: U2 } = (0, O.U)(), { isOpen: B2, onOpen: G2, onClose: H2 } = (0, l.f)({ id: "mobile-comment-feed-panel-drawer" }), { isOpen: V2, onOpen: $2, onClose: K2 } = (0, l.f)({ id: "mobile-toc-drawer" }), { isOpen: q2, onOpen: J2, onClose: Q2 } = (0, l.f)({ id: "mobile-pages-panel-drawer" }), Y2 = (0, h.n)(D2), Z2 = (0, m.g)(p.u), ee2 = Y2 && Z2, [et2, eo] = (0, d.useState)(null), el = (0, x.f)(F2), { isOpen: ea, onOpen: ed, onClose: ec } = (0, l.f)({ id: "switch-to-desktop-drawer" });
    (({ openDrawer: e3, docId: t2, hasScrolledToTop: i2 = false }) => {
      let { isFirstMobileDocGeneration: r2 } = (0, er.useRouter)().query, n2 = (0, d.useRef)(false), s2 = (0, m.g)((0, en.z)(t2)), o2 = !r2 || s2?.status !== "complete" || !i2 || n2.current, l2 = (0, d.useCallback)(() => {
        window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100 > 20 && (e3(), n2.current = true);
      }, [e3]), a2 = (0, es.m)(l2, 100);
      (0, d.useEffect)(() => {
        if (!o2) return window.addEventListener("scroll", a2), () => {
          window.removeEventListener("scroll", a2);
        };
      }, [a2, o2]);
    })({ docId: F2, openDrawer: ed, hasScrolledToTop: el });
    let eu = (0, d.useCallback)(() => {
      ed(), L2("editFromToolbar");
    }, [ed]);
    console.debug(`%c[MobileEditorWrapper] RENDER - ${F2}`, "background-color: gold");
    let ef = (0, u.S)("mobileEditing"), eh = (0, f.f)("edit", D2), ep = ef && eh, { isOpen: eg, onOpen: em, onClose: ex } = (0, l.f)({ id: "gamma-mobile-app-toolbar-drawer" });
    return (0, d.useEffect)(() => {
      if ((0, y.Q)()) return P.f.on("openMobileToolbarDrawer", () => {
        em();
      });
    }, [em]), (0, d.useEffect)(() => {
      (0, y.Q)() && (0, g.V)({ openSharePanel: () => P.f.emit("openSharePanel", { view: "main", source: "mobileApp" }), openToolbarDrawer: () => P.f.emit("openMobileToolbarDrawer", void 0) });
    }, []), (0, E.f)(), (0, t.jsx)(c.q, { children: (0, t.jsxs)(o.f, { ref: (0, d.useCallback)((e3) => eo(e3), []), direction: "column", flex: 1, mt: 12 * !(0, y.Q)(), children: [!(0, y.Q)() && (0, t.jsx)(C.f, { doc: e2, file: D2, editor: U2, onCommentFeedOpen: G2, commentsEnabled: !ep && W2, editingEnabled: ep, onTocOpen: $2, onEditClick: eu, multipageEnabled: ee2, onPagesPanelOpen: J2, fileTitle: D2?.title }), M2 === k.z.PUBLIC_NON_COLLABORATIVE ? (0, t.jsx)(A.f, { docId: F2, snapshotId: e2?.currentSnapshotId, scrollingParentSelector: z2, onCreate: X2 }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(j.f, { file: D2, docId: F2, readOnly: !ep, onCreate: X2, scrollingParentSelector: z2, animationsExtensionEnabled: true }, `${F2}__collaborative-editor`), U2 && (0, t.jsx)(v.f, { editor: U2 })] }), ea && (0, t.jsx)(ei, { isOpen: ea, onClose: ec, variant: N2 ?? "edit" }), W2 && B2 && (0, t.jsx)(a.J, { isOpen: B2, onClose: H2, drawerProps: { autoFocus: false, returnFocusOnClose: false }, children: (0, t.jsx)(I.f, { onClose: H2, editor: U2 }) }), V2 && (0, t.jsx)(a.J, { isOpen: V2, onClose: K2, drawerProps: { returnFocusOnClose: false }, children: (0, t.jsx)(R.f, { rootElement: et2, handleClose: K2 }) }), ee2 && (0, t.jsxs)(i.S, { isOpen: q2, placement: "left", onClose: Q2, blockScrollOnMount: false, children: [(0, t.jsx)(s.f, {}), (0, t.jsx)(n.f, { maxW: "85vw", children: (0, t.jsx)(r.f, { p: 0, children: (0, t.jsx)(w.f, { file: D2, currentPageId: e2?.id, onClose: Q2 }) }) })] }), (0, t.jsx)(T.f, { doc: e2, file: D2, showButton: false }), (0, y.Q)() && e2 && (0, t.jsx)(S.f, { doc: e2, file: D2, isOpen: eg, onClose: ex, editingEnabled: ep, commentsEnabled: !ep && W2, onCommentFeedOpen: G2 }), (0, t.jsx)(b.f, { children: (0, t.jsx)(_.f, { editor: U2 }) })] }) });
  }], 988044);
}, 192785, 541083, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(555145), n = e.i(918228), s = e.i(887527), o = e.i(406112), l = e.i(524473), a = e.i(541075), d = e.i(41158), c = e.i(191788), u = e.i(422276), f = e.i(312074), h = e.i(577754);
  e.i(144786);
  var p = e.i(849187), g = e.i(749e3), m = e.i(180939);
  e.i(426005);
  var x = e.i(456455);
  e.i(841711);
  var j = e.i(64730), b = e.i(551880), v = e.i(914911);
  e.i(615835);
  var y = e.i(25747), w = e.i(664e3), C = e.i(907839), S = e.i(999361), k = e.i(839495), O = e.i(228208), E = e.i(185643);
  let I = ({ onClick: e2, buttonStyles: r2 }) => {
    let n2 = (0, u.H)(b.UK), s2 = (0, j.f)(n2), { separatorColor: o2, borderHoverColor: d2 } = (0, f.N)(s2);
    return (0, t.jsx)(h.n, { ...r2, "aria-label": "Open pages panel", onClick: e2, role: "group", border: "none", borderRadius: "md", icon: (0, t.jsx)(i.f, { boxSize: 8, border: "1px solid", borderColor: o2, display: "flex", alignItems: "center", justifyContent: "center", transitionProperty: "border-color", transitionDuration: "normal", _groupHover: { borderColor: d2 }, borderRadius: "md", children: (0, t.jsx)(a.f, { icon: l.t7 }) }) });
  };
  e.s(["f", 0, ({ doc: e2, file: i2, editor: l2, commentsEnabled: a2, editingEnabled: h2, onCommentFeedOpen: _2, onTocOpen: A2, onEditClick: R2, multipageEnabled: T2, onPagesPanelOpen: P, fileTitle: D }) => {
    let [M] = (0, w.f)(C.f.lastHomeUrl, "/"), { user: W } = (0, y.G)(), z = (0, g.f)("manage", i2), { showShare: N, requestAccess: L, pendingRequestLabel: F } = (0, O.f)(i2), X = z || h2, U = (0, x.f)(), B = (0, u.H)(b.UK), G = (0, v.h)(B), H = (0, j.f)(B), V = H ? "white" : "gray.700", $ = H ? "blue.300" : "blue.700", K = (0, c.useCallback)(() => {
      l2 && l2.commands.undo();
    }, [l2]), { isOpen: q, onOpen: J, onClose: Q } = (0, o.f)(), Y = (0, p.S)("sharedPageActivation"), Z = (0, p.S)("muddy"), ee = (0, m.r)(e2?.organization), et = window !== window.top, ei = z && !Z;
    if (!e2) return null;
    let er = { color: V, _hover: { bg: "transparent", color: $ }, _active: { bg: "transparent", color: $ } };
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(k.f, { doc: e2, file: i2, isOpen: q, onClose: Q, editingEnabled: h2, commentsEnabled: a2, onCommentFeedOpen: _2 }), (0, t.jsxs)(r.f, { p: 1, px: 2, bg: "gray.50", shadow: "lg", w: "100%", position: "fixed", top: 0, transitionProperty: "common", transitionDuration: "normal", transform: "up" == U ? "translate(0px,0px)" : "translate(0px,-100%)", opacity: +("up" == U), zIndex: "sticky", sx: { ...(0, v.N)(G, B, true), border: "none", filter: "none", borderRadius: 0 }, color: V, children: [T2 ? (0, t.jsx)(I, { onClick: P, buttonStyles: er }) : W && (0, t.jsx)(d.default, { href: M, passHref: true, children: (0, t.jsx)(f.H, { isDark: H, iconButtonProps: er }) }), T2 ? (0, t.jsxs)(n.f, { flex: 1, spacing: 0, ms: 2, children: [(0, t.jsx)(s.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, children: D }), (0, t.jsx)(s.f, { fontSize: "sm", noOfLines: 1, color: V, children: e2?.title })] }) : (0, t.jsx)(s.f, { flex: 1, fontSize: "sm", noOfLines: 1, ms: 2, color: V, children: e2?.title }), !W && Y && false === ee && !et && (0, t.jsx)(E.f, {}), (0, t.jsx)(S.f, { buttonProps: er, onEditClick: ei ? R2 : void 0, requestAccess: L, showShare: N, pendingRequestLabel: F, onUndo: h2 ? K : void 0, showToc: !h2, onTocOpen: A2, showMenu: X, onMenuOpen: J })] })] });
  }], 192785);
  var _ = e.i(498682), A = e.i(418755);
  e.i(195305);
  var R = e.i(88279), T = e.i(820555);
  e.s(["f", 0, () => {
    let { user: e2 } = (0, y.G)(), { docId: t2, editor: i2 } = (0, R.U)(), r2 = (0, A.g)((t3) => ((e3, t4) => {
      if (!t4) return null;
      let i3 = (0, b.Kt)(e3), r3 = e3.TipTap.collaborators.find((e4) => e4.id === t4 && e4.sessionId !== i3?.sessionId && !e4.isPresenterView);
      return r3?.sessionId ?? null;
    })(t3, e2?.id));
    (0, c.useEffect)(() => {
      (0, T.Q)() && i2 && (0, _.M)({ type: "presenter_session", sessionId: r2, docId: t2 });
    }, [r2, t2, i2]), (0, c.useEffect)(() => {
      if ((0, T.Q)()) return () => {
        (0, _.M)({ type: "presenter_session", sessionId: null });
      };
    }, []);
  }], 541083);
}, 839495, 58743, 395394, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(865799), r = e.i(428683), n = e.i(613616), s = e.i(555145), o = e.i(918228), l = e.i(524473), a = e.i(541075);
  e.i(828525);
  var d = e.i(209971), c = e.i(358280), u = e.i(408122), f = e.i(792042), h = e.i(523986), p = e.i(191788), g = e.i(430976);
  e.i(185340);
  var m = e.i(976154), x = e.i(727961), j = e.i(606004), b = e.i(749e3), v = e.i(47735);
  e.i(734710);
  var y = e.i(78387), w = e.i(468738), C = e.i(716597);
  e.i(615835);
  var S = e.i(994633), k = e.i(25747), O = e.i(269419);
  e.i(910287);
  var E = e.i(88279), I = e.i(191261), _ = e.i(256266), A = e.i(176130), R = e.i(887527), T = e.i(896620), P = e.i(577754), D = e.i(549158), M = e.i(212206), W = e.i(932178), z = e.i(243521), N = e.i(218945), L = e.i(190872), F = e.i(188863);
  let X = () => {
    let { condensedDocumentActions: e10, documentActionsPlacement: t9, paneWidth: i2 } = (0, N.L)(), [r2, n2] = (0, z.f)([`(max-width: ${L.f}px)`, `(max-width: ${F.e}px)`]);
    if (!e10) return { isCompact: false, isTight: false };
    if ("host" === t9) return { isCompact: r2, isTight: n2 };
    let s2 = i2 ?? 1 / 0;
    return { isCompact: s2 <= L.f, isTight: s2 <= F.e };
  };
  e.s(["f", 0, X], 58743);
  var U = e.i(15464), B = e.i(49202), G = e.i(876533), H = e.i(440721), V = e.i(418755), $ = e.i(219019), K = e.i(701782), q = e.i(551880), J = e.i(24790), Q = e.i(344233), Y = e.i(654656), Z = e.i(241908), ee = e.i(870248), et = e.i(969641), ei = e.i(335799), er = e.i(996651), en = e.i(579650), es = e.i(865639), eo = e.i(775493), el = e.i(704077), ea = e.i(112010), ed = e.i(588183), ec = e.i(75495), eu = e.i(575329), ef = e.i(751827), eh = e.i(995324);
  let ep = ({ isOpen: e10, onClose: i2, onConfirm: r2 }) => {
    let [n2, s2] = (0, p.useState)(() => (0, eh.p)());
    (0, p.useEffect)(() => {
      e10 && s2((0, eh.p)());
    }, [e10]);
    let o2 = 0 === n2.trim().length, l2 = (0, p.useCallback)(() => {
      o2 || r2(n2.trim());
    }, [n2, o2, r2]);
    return (0, t.jsxs)(eo.n, { isOpen: e10, onClose: i2, children: [(0, t.jsx)(ef.f, {}), (0, t.jsxs)(ed.f, { children: [(0, t.jsx)(eu.f, { children: (0, t.jsx)(c.O, { id: "DRxHcN" }) }), (0, t.jsx)(ea.f, {}), (0, t.jsxs)(el.f, { children: [(0, t.jsx)(R.f, { mb: 3, children: (0, t.jsx)(c.O, { id: "vLDXp_" }) }), (0, t.jsxs)(er.K, { isInvalid: o2, children: [(0, t.jsx)(es.f, { value: n2, onChange: (e11) => s2(e11.target.value), placeholder: (0, eh.p)(), autoFocus: true, onFocus: (e11) => e11.target.select(), onKeyDown: (e11) => {
      "Enter" === e11.key && l2();
    } }), (0, t.jsx)(en.f, { children: (0, t.jsx)(c.O, { id: "iwj88Q" }) })] })] }), (0, t.jsx)(ec.f, { children: (0, t.jsxs)(ei.f, { flexWrap: "wrap", gap: "3", justifyContent: "flex-end", spacing: "0", children: [(0, t.jsx)(et.f, { variant: "ghost", onClick: i2, children: (0, t.jsx)(c.O, { id: "dEgA5A" }) }), (0, t.jsx)(et.f, { variant: "solid", onClick: l2, isDisabled: o2, children: (0, t.jsx)(c.O, { id: "DRxHcN" }) })] }) })] })] });
  };
  var eg = e.i(740396), em = e.i(150813), ex = e.i(295651), ej = e.i(957631), eb = e.i(359227), ev = e.i(841711), ey = e.i(64730), ew = e.i(164273), eC = e.i(18333), eS = e.i(408040), ek = e.i(55158), eO = e.i(401789);
  let eE = /^#[0-9a-fA-F]{3,8}$/, eI = (e10, t9) => null == e10 && null == t9 || ("string" == typeof e10 && "string" == typeof t9 && eE.test(e10) && eE.test(t9) ? e10.toLowerCase() === t9.toLowerCase() : void 0), e_ = (e10, t9) => (0, ew.default)((0, eC.default)(e10, "fonts"), (0, eC.default)(t9, "fonts"), eI), eA = ["primaryColor", "secondaryColors", "headingColor", "bodyColor", "linkColor", "buttonColor", "cardColor", "cardBorderColor", "cardMargins", "shapeColors", "disableReadabilityAdjustment", "fontSize", "headingFontSize", "letterSpacingBody", "letterSpacingHeading", "lineHeightBody", "lineHeightHeading", "headingTransform", "typeScale", "roleStyles", "dividerColor", "dividerThickness", "background", "accentBackgrounds", "logoImage", "logoImageDark", "logoImageLight", "customCss"], eR = (e10) => null == e10 || "" === e10, eT = (e10, t9) => {
    if ("string" == typeof t9) return eE.test(t9) ? t9.toLowerCase() : t9;
    if (null !== t9 && "object" == typeof t9 && !Array.isArray(t9)) {
      let e11 = {};
      for (let i2 of Object.keys(t9).sort()) eR(t9[i2]) || (e11[i2] = t9[i2]);
      return e11;
    }
    return t9;
  }, eP = (e10) => {
    let t9;
    return ((e11) => {
      let t10 = 2166136261;
      for (let i2 = 0; i2 < e11.length; i2++) t10 ^= e11.charCodeAt(i2), t10 = Math.imul(t10, 16777619);
      return t10 >>> 0;
    })(JSON.stringify((t9 = (0, ek.f)(e10), { headingFont: e10.headingFont, headingFontWeight: e10.headingFontWeight, bodyFont: e10.bodyFont, bodyFontWeight: e10.bodyFontWeight, config: { ...(0, eS.default)((0, eO.f)(e10), eA), primaryColor: t9 } }), eT)).toString(36);
  };
  var eD = e.i(402818), eM = e.i(892194), eW = e.i(15086), ez = e.i(349904), eN = e.i(843946), eL = e.i(550530), eF = e.i(315261);
  e.i(158417);
  var eX = e.i(565720), eU = e.i(686240), eB = e.i(662072), eG = e.i(572383), eH = e.i(742967), eV = e.i(697748), e$ = e.i(909975), eK = e.i(293857), eq = e.i(448906), eJ = e.i(344510), eQ = e.i(350040), eY = e.i(818315), eZ = e.i(796345), e0 = e.i(856901), e1 = e.i(904109), e5 = e.i(309002), e8 = e.i(899990), e2 = e.i(997533), e4 = e.i(830373), e3 = e.i(854753), e7 = e.i(429623), e7 = e7, e6 = e.i(528069), e9 = e.i(456160), te = e.i(249920);
  e.i(489340);
  var tt = e.i(743164);
  e.i(619444);
  var ti = e.i(691149), tr = e.i(530521);
  let tn = "white", ts = "elevation.3", to = () => (0, tr.s)("colors", (0, eM.W)(tn, ts)), tl = (e10) => (0, e7.G)(e10) ? (0, ti.f)(e10) : (0, eq.f)(e10), ta = (e10) => {
    let t9 = (0, eX.f)(e10.config)?.map(eZ.f), i2 = t9?.length ? [...t9] : [...(0, ev.E)(e10)];
    if (i2.length < 4) for (let t10 of [(0, e2.f)(e10), (0, e5.f)(e10)]) {
      let e11 = tl(t10);
      i2.some((t11) => tl(t11) === e11) || i2.push(t10);
    }
    return i2.slice(0, 8);
  }, td = ["fonts", "colors"], tc = ["logo", "design", "charts", "images"], tu = [35, 50, 42, 60, 55, 75, 70, 92], tf = ({ label: e10, onClick: i2, children: o2 }) => {
    let d2 = (0, eM.W)("gray.600", "gray.300"), c2 = (0, eM.W)("gray.200", "whiteAlpha.300"), u2 = (0, eM.W)("gray.200", "whiteAlpha.500"), f2 = (0, eM.W)("gray.500", "gray.400");
    return (0, t.jsxs)(s.f, { as: "button", onClick: i2, spacing: 2, align: "center", borderWidth: "1px", borderColor: c2, borderRadius: "lg", overflow: "hidden", textAlign: "start", ps: 4, pe: 3, py: 3, transitionProperty: "box-shadow, border-color", transitionDuration: "150ms", _hover: { boxShadow: "md", borderColor: u2 }, children: [(0, t.jsxs)(Y.f, { align: "stretch", spacing: 1.5, flex: 1, minW: 0, children: [(0, t.jsx)(R.f, { fontSize: "sm", color: d2, children: e10 }), (0, t.jsx)(n.f, { direction: "column", justify: "center", h: "56px", children: o2 })] }), (0, t.jsx)(r.f, { color: f2, flexShrink: 0, children: (0, t.jsx)(a.f, { icon: l.z1, size: "sm" }) })] });
  }, th = ({ children: e10 }) => {
    let i2 = (0, eM.W)("gray.500", "gray.400");
    return (0, t.jsx)(R.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", color: i2, children: e10 });
  }, tp = (0, p.memo)(({ theme: e10, onOpenSection: i2 }) => {
    let { isGammaOrgUser: o2 } = (0, k.G)(), d2 = (0, e1.f)(), f2 = (0, V.g)(q.VA), h2 = (0, eM.W)("gray.500", "gray.400"), g2 = (0, eM.W)("gray.700", "gray.200"), m2 = (0, eM.W)("gray.50", "whiteAlpha.100"), x2 = (0, eM.W)("gray.200", "whiteAlpha.300"), j2 = (0, eM.W)("gray.100", "whiteAlpha.200"), b2 = to(), v2 = (0, eq.f)((0, e6.f)((0, e2.f)(e10), b2)), y2 = (0, eq.f)((0, e6.f)({ type: "solid", color: (0, e4.f)(e10) }, b2)), w2 = (0, tt.f)(e10.fonts, e10.headingFont), C2 = (0, tt.f)(e10.fonts, e10.bodyFont), S2 = (0, p.useMemo)(() => ta(e10), [e10]), O2 = (0, eM.W)("light", "dark"), { logoSrc: E2 } = (0, e9.f)(e10, { mode: O2 }), I2 = (0, te.f)(e10), _2 = (0, e8.f)(e10), A2 = (0, e3.f)(_2) ? "#fff" : "#000", P2 = eB.l[I2.buttonRoundness], D2 = eB.T[I2.roundness], M2 = (0, p.useMemo)(() => (e10.config.accentBackgrounds ?? []).map((e11) => "image" === e11.type ? e11.image?.src : void 0).filter((e11) => !!e11).slice(0, 4), [e10]), W2 = (0, p.useMemo)(() => new Map(eg.q.map((e11) => [e11.id, e11])), []), z2 = tl((0, ek.f)(e10)), N2 = S2.length > 1 ? tl(S2[1]) : z2, L2 = { fonts: (0, t.jsxs)(Y.f, { align: "stretch", spacing: 0.5, children: [(0, t.jsx)(R.f, { fontFamily: w2 ? `"${w2}"` : void 0, fontWeight: e10.headingFontWeight ?? 700, color: v2, fontSize: "xl", lineHeight: "short", noOfLines: 1, children: (0, t.jsx)(c.O, { id: "zgPjoD" }) }), (0, t.jsx)(R.f, { fontFamily: C2 ? `"${C2}"` : void 0, fontWeight: e10.bodyFontWeight ?? 400, color: y2, fontSize: "md", noOfLines: 1, children: (0, t.jsx)(c.O, { id: "bGQplw" }) })] }), colors: (0, t.jsx)(s.f, { spacing: 0, borderRadius: "md", overflow: "hidden", children: S2.map((e11, i3) => (0, t.jsx)(r.f, { flex: 1, h: "8", background: tl(e11) }, i3)) }), logo: (0, t.jsx)(n.f, { align: "center", justify: "center", children: E2 ? (0, t.jsx)(eY.f, { src: E2, alt: "", maxH: "46px", maxW: "80%" }) : (0, t.jsx)(R.f, { fontSize: "sm", color: h2, children: (0, t.jsx)(c.O, { id: "v0MIG8" }) }) }), design: (0, t.jsxs)(s.f, { spacing: 3, align: "center", children: [(0, t.jsx)(r.f, { px: 4, py: 1.5, background: tl(_2), borderRadius: P2, fontSize: "sm", fontWeight: "medium", fontFamily: C2 ? `"${C2}"` : void 0, color: A2, children: (0, t.jsx)(c.O, { id: "bjuYAW" }) }), (0, t.jsx)(r.f, { flexShrink: 0, w: "14", h: "9", borderWidth: "1px", borderColor: x2, bg: j2, borderRadius: D2 })] }), charts: (0, t.jsx)(n.f, { align: "flex-end", gap: 1, h: "52px", pb: 1, children: tu.map((e11, i3) => (0, t.jsx)(r.f, { flex: 1, h: `${e11}%`, background: i3 % 2 == 0 ? z2 : N2, borderRadius: "sm" }, i3)) }), images: M2.length ? (0, t.jsx)(s.f, { spacing: 1, h: "52px", children: M2.map((e11, i3) => (0, t.jsx)(eY.f, { src: e11, alt: "", h: "100%", flex: 1, minW: 0, objectFit: "cover", borderRadius: "md" }, i3)) }) : (0, t.jsxs)(n.f, { direction: "column", align: "center", justify: "center", gap: 1, color: h2, children: [(0, t.jsx)(a.f, { icon: l.t$ }), (0, t.jsx)(R.f, { fontSize: "sm", children: (0, t.jsx)(c.O, { id: "RoFUNN" }) })] }) }, F2 = [...f2 ? [{ id: "customStyling", label: u.X._({ id: "XxJL62" }) }] : [], ...["advanced", "json"].flatMap((e11) => {
      let t9 = W2.get(e11);
      return t9 && (!t9.isForGammaOnly || o2) ? [{ id: e11, label: t9.label(), isForGammaOnly: t9.isForGammaOnly }] : [];
    })], X2 = (e11) => {
      let r2 = W2.get(e11);
      return r2 ? (0, t.jsx)(tf, { label: r2.label(), onClick: () => i2(e11), children: L2[e11] }, e11) : null;
    };
    return (0, t.jsxs)(Y.f, { align: "stretch", spacing: 4, px: 4, py: 2, children: [(0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(th, { children: (0, t.jsx)(c.O, { id: "FEr96N" }) }), td.map(X2)] }), (0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(th, { children: (0, t.jsx)(c.O, { id: "oIpm5T" }) }), tc.filter((e11) => "charts" !== e11 || d2).map(X2)] }), F2.map((e11) => (0, t.jsx)(et.f, { onClick: () => i2(e11.id), variant: "ghost", justifyContent: "space-between", rightIcon: (0, t.jsx)(a.f, { icon: l.z1, size: "sm" }), color: g2, fontWeight: "normal", fontSize: "sm", px: 1, borderRadius: "none", _hover: { bg: m2 }, "data-testid": `styles-panel-row-${e11.id}`, children: (0, t.jsxs)(s.f, { spacing: 2, children: [(0, t.jsx)(R.f, { children: e11.label }), e11.isForGammaOnly && (0, t.jsx)(T.f, { label: "Employee only", placement: "top", children: (0, t.jsx)(r.f, { boxSize: "4", color: "yellow.600", children: (0, t.jsx)(e0.f, {}) }) })] }) }, e11.id))] });
  });
  tp.displayName = "StylesHomeView";
  let tg = [e$.T.themePreview, e$.T.primaryAccentColor, e$.T.secondaryAccentColors], tm = "40px", tx = { type: "solid", color: "#CCCCCC" }, tj = (0, p.memo)(({ theme: e10, content: i2 }) => {
    let n2 = (0, p.useMemo)(() => ({ ...e10, logoUrl: void 0, config: { ...e10.config, logoImage: void 0, logoImageDark: void 0, logoImageLight: void 0 } }), [e10]);
    return (0, t.jsx)(r.f, { borderRadius: "lg", overflow: "hidden", bg: "white", pointerEvents: "none", css: { "--editor-width": "100%", "--editor-font-size": "7px", ".doc-content-wrapper": { minHeight: "0 !important" }, ".document-content": { paddingTop: "0 !important" }, ".card-wrapper": { padding: "0 !important", minHeight: "0 !important" }, ".card-body": { minHeight: "0 !important" } }, children: (0, t.jsx)(eQ.f, { initialContent: i2, theme: n2 }) });
  });
  tj.displayName = "ThemeCardThumbnail";
  let tb = (0, p.memo)(({ theme: e10 }) => {
    let i2 = (0, V.t)(), n2 = (0, eM.W)("deepocean.500", "sky.300"), o2 = (0, eM.W)("blackAlpha.200", "whiteAlpha.300"), d2 = (0, eM.W)("gray.600", "gray.300"), f2 = (0, eM.W)("blackAlpha.50", "whiteAlpha.100"), h2 = (0, eX.f)(e10.config) ? e10.config.canvasPalette : void 0, g2 = (0, p.useMemo)(() => (0, e$.R)(tg), []), m2 = (0, ek.f)(e10), x2 = (0, eJ.f)(e10), j2 = (0, eK.f)(e10), [b2, v2] = (0, p.useState)(0), y2 = [m2, ...x2], w2 = Math.min(b2, y2.length - 1), C2 = y2[w2], S2 = 0 === w2;
    return (0, t.jsxs)(Y.f, { align: "stretch", spacing: 5, children: [(0, t.jsxs)(eL.b, { spacing: 2, children: [y2.map((e11, i3) => (0, t.jsx)(eL.Z, { children: (0, t.jsx)(r.f, { as: "button", onClick: () => v2(i3), w: tm, h: tm, borderRadius: "md", background: tl(e11), borderWidth: i3 === w2 ? "2px" : "1px", borderColor: i3 === w2 ? n2 : o2, boxShadow: i3 === w2 ? "0 0 0 2px var(--chakra-colors-white)" : void 0, transitionProperty: "border-color, box-shadow", transitionDuration: "150ms" }) }, i3)), x2.length < eB.H && (0, t.jsx)(eL.Z, { children: (0, t.jsx)(ez.V, { as: "button", "aria-label": u.X._({ id: "DuQvsZ" }), onClick: () => {
      if (h2) {
        let e11 = h2.colors.length + 1;
        i2((0, ex.xX)({ palette: { ...h2, colors: [...h2.colors, { key: (0, eH.w)(h2, "color", h2.colors.length), name: u.X._({ id: "CLVXy5", values: { number: e11 } }), color: tx }] } })), v2(h2.colors.length);
      } else {
        let e11 = [...x2, tx];
        i2((0, ex.at)({ colors: e11 })), v2(e11.length);
      }
    }, w: tm, h: tm, borderRadius: "md", borderWidth: "1px", borderStyle: "dashed", borderColor: o2, color: d2, _hover: { bg: f2 }, transitionProperty: "background", transitionDuration: "150ms", children: (0, t.jsx)(a.f, { icon: l.$E }) }) })] }), (0, t.jsxs)(er.K, { children: [(0, t.jsxs)(s.f, { justify: "space-between", align: "center", mb: 2, children: [(0, t.jsx)(eN.f, { mb: 0, children: S2 ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(c.O, { id: "8mm21j" }), " ", (0, t.jsx)(eF.f, { label: (0, t.jsx)(c.O, { id: "08bJ1u" }) })] }) : (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(c.O, { id: "Bpq5Ut" }), " ", (0, t.jsx)(eF.f, { label: (0, t.jsx)(c.O, { id: "fa1Umx" }) })] }) }), (0, t.jsxs)(s.f, { spacing: 2, children: [(0, t.jsx)(eV.u, { label: S2 ? (0, t.jsx)(c.O, { id: "8mm21j" }) : (0, t.jsx)(c.O, { id: "Bpq5Ut" }), textColor: C2, cardColorSolid: j2, adjustmentRatio: eG.A, aaThreshold: eG.A, aaaThreshold: ev.z, shouldAdjustReadability: false }), !S2 && (0, t.jsx)(Q.f, { "aria-label": u.X._({ id: "DXNS21" }), icon: (0, t.jsx)(a.f, { icon: l.ff }), size: "xs", variant: "ghost", onClick: () => {
      if (h2) {
        let e11 = h2.colors.filter((e12, t9) => t9 !== w2);
        i2((0, ex.xX)({ palette: { ...h2, colors: e11 } }));
      } else {
        let e11 = x2.filter((e12, t9) => t9 !== w2 - 1);
        i2((0, ex.at)({ colors: e11 }));
      }
      v2(Math.max(0, w2 - 1));
    } })] })] }), (0, t.jsx)(eU.O, { theme: e10, color: C2, updateColor: (e11) => {
      if (h2) {
        if ("solid" !== e11.type) return;
        let t9 = [...h2.colors];
        t9[w2] = { ...t9[w2], color: e11 }, i2((0, ex.xX)({ palette: { ...h2, colors: t9 } }));
      } else if (S2) i2((0, ex.sE)({ color: e11 }));
      else {
        let t9 = [...x2];
        t9[w2 - 1] = e11, i2((0, ex.at)({ colors: t9 }));
      }
    }, solidOnly: !!h2, palette: "none" })] }), (0, t.jsxs)(Y.f, { align: "stretch", spacing: 2, children: [(0, t.jsx)(R.f, { fontSize: "xs", fontWeight: "semibold", textTransform: "uppercase", letterSpacing: "wide", color: d2, children: (0, t.jsx)(c.O, { id: "rdUucN" }) }), (0, t.jsx)(r.f, { borderRadius: "xl", p: 3, background: `color-mix(in srgb, ${(0, eq.f)(m2)} 18%, white)`, children: (0, t.jsx)(Y.f, { align: "stretch", spacing: 1, children: g2.map((i3, r2) => (0, t.jsx)(tj, { theme: e10, content: i3 }, tg[r2])) }) })] })] });
  });
  tb.displayName = "ColorsPreviewView";
  let tv = ({ label: e10, detail: i2, onClick: r2 }) => {
    let o2 = (0, eM.W)("gray.700", "gray.200"), d2 = (0, eM.W)("gray.50", "whiteAlpha.100"), c2 = (0, eM.W)("gray.500", "gray.400");
    return (0, t.jsxs)(n.f, { as: "button", onClick: r2, align: "center", justify: "space-between", py: 2.5, px: 2, mx: -2, color: o2, borderRadius: "md", _hover: { bg: d2 }, textAlign: "start", children: [(0, t.jsx)(R.f, { fontSize: "sm", fontWeight: "medium", children: e10 }), (0, t.jsxs)(s.f, { spacing: 2, color: c2, children: [i2, (0, t.jsx)(a.f, { icon: l.z1, size: "sm" })] })] });
  }, ty = (e10) => {
    switch (e10) {
      case "palette":
        return u.X._({ id: "DNUgpN" });
      case "text":
        return u.X._({ id: "wGPolR" });
      case "accessibility":
        return u.X._({ id: "AnNF5e" });
      case "background":
        return u.X._({ id: "GtJbUa" });
    }
  }, tw = ["palette", "text", "background"], tC = (0, p.memo)(({ theme: e10, activeSection: i2, onActiveSectionChange: n2 }) => {
    let o2 = (0, eM.W)("gray.200", "whiteAlpha.300"), l2 = (0, eM.W)("gray.200", "whiteAlpha.500"), a2 = (0, eM.W)("gray.600", "gray.300"), d2 = (0, p.useMemo)(() => ta(e10), [e10]);
    return i2 ? (0, t.jsx)(Y.f, { align: "stretch", spacing: 3, children: "preview" === i2 ? (0, t.jsx)(tb, { theme: e10 }) : (0, t.jsx)(eW.f, { section: i2 }) }) : (0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(r.f, { as: "button", onClick: () => n2("preview"), textAlign: "start", borderWidth: "1px", borderColor: o2, borderRadius: "lg", px: 4, pt: 3, pb: 4, transitionProperty: "box-shadow, border-color", transitionDuration: "150ms", _hover: { boxShadow: "md", borderColor: l2 }, children: (0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(R.f, { fontSize: "sm", color: a2, children: (0, t.jsx)(c.O, { id: "rdUucN" }) }), (0, t.jsx)(s.f, { spacing: 0, borderRadius: "md", overflow: "hidden", children: d2.map((e11, i3) => (0, t.jsx)(r.f, { flex: 1, h: "8", background: tl(e11) }, i3)) })] }) }), (0, t.jsx)(Y.f, { align: "stretch", spacing: 0, divider: (0, t.jsx)(eD.f, {}), children: tw.map((e11) => (0, t.jsx)(tv, { label: ty(e11), onClick: () => n2(e11) }, e11)) }), (0, t.jsx)(eW.f, { section: "accessibility" })] });
  });
  tC.displayName = "ColorsSectionView";
  var tS = e.i(40317), tk = e.i(404529), tO = e.i(531768), tE = e.i(273236), tI = e.i(75524), t_ = e.i(759237), tA = e.i(425884), tR = e.i(922234);
  let tT = (e10) => {
    try {
      return (0, tA.default)((e11) => {
        e11.walkAttributes((e12) => {
          void 0 !== e12.value && (e12.quoteMark = '"');
        });
      }).processSync(e10, { lossless: false });
    } catch {
      return e10.trim();
    }
  }, tP = (e10) => new Map(e10.filter((e11) => !!e11.css).map((e11) => [e11.id, e11.css])), tD = (e10) => {
    let t9 = [], i2 = e10.parent;
    for (; i2 && "root" !== i2.type; ) "atrule" === i2.type ? t9.unshift(`@${i2.name} ${i2.params.trim()}`) : "rule" === i2.type && t9.unshift(tT(i2.selector)), i2 = i2.parent;
    return `${t9.join("|")}|${tT(e10.selector)}{${e10.nodes.filter((e11) => "decl" === e11.type).map((e11) => e11.toString().trim().replace(/;?$/, ";")).join(" ")}}`;
  }, tM = (e10) => e10.map((e11) => e11?.trim() ?? "").filter(Boolean).join("\n\n"), tW = (e10, t9) => `/* ${e10}
${t9.trim().replace(/\*\//g, "* /")}
*/`, tz = (e10, t9) => {
    let i2 = `-${t9.replace(/[^\w-]/g, "")}`, r2 = /* @__PURE__ */ new Map();
    return e10.walkAtRules((e11) => {
      if (!(0, tR.n)(e11)) return;
      let { name: t10, quote: n2 } = (0, tR.N)(e11.params.trim());
      r2.set(t10, t10 + i2), e11.params = n2 + t10 + i2 + n2;
    }), 0 !== r2.size && (e10.walkDecls((e11) => {
      e11.value = (0, tR.K)(e11.prop.toLowerCase(), e11.value, (e12) => r2.get(e12) ?? e12);
    }), true);
  }, tN = (e10) => e10, tL = (e10) => tN((0, tA.default)().astSync(e10).first), tF = (e10) => e10.nodes.some((e11) => "pseudo" === e11.type && (":scope" === e11.value.toLowerCase() || (":is" === e11.value.toLowerCase() || ":where" === e11.value.toLowerCase()) && e11.nodes?.length > 0 && e11.nodes.map(tN).every((e12) => "selector" === e12.type && tF(e12)))), tX = (e10, t9) => {
    let i2 = false;
    return e10.walkPseudos((e11) => {
      if (":scope" !== e11.value.toLowerCase()) return;
      let r2 = t9.map((e12) => e12.clone());
      r2[0].spaces.before = e11.spaces.before, e11.replaceWith(...r2), i2 = true;
    }), i2;
  }, tU = (e10) => ({ pageCss: e10.state.doc.firstChild?.attrs.css, cards: ((0, tI.t)(e10.state.doc) ?? []).filter(({ node: e11 }) => e11.attrs.css).map(({ node: e11 }) => ({ id: String(e11.attrs.id ?? ""), css: e11.attrs.css })) }), tB = (e10, t9, i2) => {
    let r2 = tU(e10);
    return { generation: i2, sources: r2, text: (({ themeCss: e11, pageCss: t10, cards: i3 }) => tM([e11 ? ((e12, t11) => {
      let i4;
      try {
        i4 = t_.f.parse(e12);
      } catch {
        return tW("Theme: this CSS could not be parsed and is not applied.", e12);
      }
      let r3 = tz(i4, "theme"), n2 = /* @__PURE__ */ new Set();
      try {
        t11 && t_.f.parse(t11).walkRules((e13) => {
          n2.add(tD(e13));
        });
      } catch {
        return r3 ? i4.toString() : e12;
      }
      let s2 = r3, o2 = (e13) => {
        let t12 = e13.prev();
        for (; t12?.type === "comment"; ) {
          let e14 = t12.prev();
          t12.remove(), t12 = e14;
        }
      };
      i4.walkRules((e13) => {
        n2.has(tD(e13)) && (o2(e13), e13.remove(), s2 = true);
      });
      let l2 = [];
      for (let e13 of (i4.walkAtRules((e14) => {
        l2.push(e14);
      }), l2.reverse())) !e13.nodes || e13.nodes.some((e14) => "comment" !== e14.type) || (o2(e13), e13.remove());
      return s2 ? i4.toString() : e12;
    })(e11, t10) : null, t10, tM(i3.map(({ id: e12, css: t11 }) => ((e13, t12) => {
      if (!e13?.trim()) return null;
      try {
        var i4;
        let r3, n2 = t_.f.parse(e13);
        for (let e14 of ((r3 = tA.default.attribute({ attribute: "data-card-id", operator: "=", value: "", quoteMark: '"', raws: {} })).setValue(t12, { quoteMark: '"' }), i4 = r3.toString(), n2.walkRules((e15) => {
          if (!(0, tR.n)(e15.parent)) {
            var t13;
            let r4, n3;
            e15.selector = ((e16) => {
              let t14 = e16.parent;
              for (; t14 && "root" !== t14.type; ) {
                if ("rule" === t14.type) return true;
                t14 = t14.parent;
              }
              return false;
            })(e15) ? ((e16, t14) => {
              if (!/:scope/i.test(e16)) return e16;
              let i5 = tL(t14).nodes;
              return (0, tA.default)((e17) => {
                e17.each((e18) => {
                  tX(tN(e18), i5);
                });
              }).processSync(e16);
            })(e15.selector, i4) : (t13 = e15.selector, r4 = tT(i4), n3 = tL(i4).nodes, (0, tA.default)((e16) => {
              e16.each((e17) => {
                let t14 = tN(e17), s2 = tF(t14), o2 = tX(t14, n3);
                if (s2) return;
                if (o2) {
                  let e18 = tL(`:where(${i4}, ${i4} *)`).first.clone(), r5 = t14.nodes.find((e19) => "pseudo" === e19.type && e19.value.startsWith("::"));
                  r5 ? t14.insertBefore(r5, e18) : t14.append(e18);
                  return;
                }
                if (tT(t14.toString()).startsWith(r4)) return;
                let l2 = t14.at(0), a2 = l2?.spaces.before ?? "";
                l2 && (l2.spaces.before = ""), t14.prepend(tA.default.combinator({ value: " " }));
                for (let e18 = n3.length - 1; e18 >= 0; e18--) {
                  let i5 = n3[e18].clone();
                  0 === e18 && (i5.spaces.before = a2), t14.prepend(i5);
                }
              });
            }).processSync(t13));
          }
        }), tz(n2, t12), n2.nodes)) e14.raws.before = e14.raws.before?.replace(/[ \t]+$/, "") ?? "";
        return n2.toString();
      } catch {
        return tW(`Slide ${t12}: this CSS could not be parsed and is not applied.`, e13);
      }
    })(t11, e12))) || null]))({ ...r2, themeCss: t9?.config?.customCss }) };
  }, tG = (0, p.memo)(() => {
    let { editor: e10 } = (0, E.U)(), i2 = (0, V.g)(q.UK), r2 = (0, eM.W)("gray.600", "gray.300"), [n2, s2] = (0, p.useState)(() => e10 ? tB(e10, i2, 0) : { generation: 0, sources: { pageCss: null, cards: [] }, text: "" }), l2 = (0, p.useRef)(n2.generation), a2 = (0, p.useRef)(n2.sources), [d2, f2] = (0, p.useState)(false), h2 = (0, p.useCallback)(() => !!e10 && ((e11, t9) => {
      if (e11.pageCss !== t9.pageCss) return false;
      let i3 = tP(e11.cards), r3 = tP(t9.cards);
      if (i3.size !== r3.size) return false;
      for (let [e12, t10] of i3) if (r3.get(e12) !== t10) return false;
      return true;
    })(tU(e10), a2.current), [e10]);
    (0, p.useEffect)(() => {
      if (!e10) return;
      let t9 = ({ transaction: e11 }) => {
        e11.docChanged && !h2() && f2(true);
      };
      return e10.on("transaction", t9), () => {
        e10.off("transaction", t9);
      };
    }, [e10, h2]);
    let g2 = (0, p.useCallback)((t9, i3) => {
      if (!e10 || i3 !== l2.current) return;
      if (!h2()) return void f2(true);
      let r3 = t9.trim() || null;
      a2.current = { pageCss: r3, cards: [] };
      let n3 = e10.chain().updateNestedAttributesAtPos(0, { css: r3 });
      for (let { node: t10, pos: i4 } of (0, tI.t)(e10.state.doc) ?? []) t10.attrs.css && n3.updateAttributesAtPos(i4, { css: null });
      n3.run();
    }, [e10, h2]), m2 = (0, p.useCallback)(() => {
      if (!e10) return;
      let t9 = tB(e10, i2, l2.current + 1);
      l2.current = t9.generation, a2.current = t9.sources, s2(t9), f2(false);
    }, [e10, i2]);
    return e10 ? (0, t.jsxs)(o.f, { spacing: 3, "data-testid": "custom-styling-section", children: [(0, t.jsx)(R.f, { fontSize: "sm", color: r2, children: (0, t.jsx)(c.O, { id: "ugiG6B" }) }), d2 && (0, t.jsxs)(tS.f, { status: "warning", "data-testid": "custom-styling-stale", children: [(0, t.jsx)(tO.f, {}), (0, t.jsxs)(o.f, { spacing: 2, align: "flex-start", children: [(0, t.jsx)(tk.f, { children: (0, t.jsx)(c.O, { id: "roB4OS" }) }), (0, t.jsx)(et.f, { size: "sm", variant: "secondary", onClick: m2, children: (0, t.jsx)(c.O, { id: "O9xzs9" }) })] })] }), (0, t.jsx)(tE.f, { label: u.X._({ id: "JJcozH" }), helperText: u.X._({ id: "E7FNSW" }), value: n2.text, onChange: (e11) => g2(e11, n2.generation), height: "480px" }, n2.generation)] }) : null;
  });
  tG.displayName = "CustomStylingSectionView";
  var tH = e.i(141501), tV = e.i(426039);
  let t$ = (e10) => {
    switch (e10) {
      case "display":
        return u.X._({ id: "Xm_s-u" });
      case "heading":
        return u.X._({ id: "zgPjoD" });
      case "subheading":
        return u.X._({ id: "r05Ezz" });
      case "body":
        return u.X._({ id: "bGQplw" });
      case "eyebrow":
        return u.X._({ id: "9K4ob0" });
      case "caption":
        return u.X._({ id: "3Z1aAQ" });
      case "label":
        return u.X._({ id: "87a_t_" });
      case "spacing":
        return u.X._({ id: "klzUEQ" });
    }
  }, tK = (0, p.memo)(({ theme: e10, activeGroup: i2, onActiveGroupChange: s2 }) => {
    let o2 = (0, e1.f)(), l2 = (0, eM.W)("gray.200", "whiteAlpha.300"), a2 = (0, eM.W)("gray.600", "gray.300"), d2 = (0, eM.W)("gray.400", "gray.500"), u2 = to(), f2 = (0, eq.f)((0, e6.f)((0, e2.f)(e10), u2)), h2 = (0, eq.f)((0, e6.f)({ type: "solid", color: (0, e4.f)(e10) }, u2)), g2 = (0, tt.f)(e10.fonts, e10.headingFont), m2 = (0, tt.f)(e10.fonts, e10.bodyFont), x2 = e10.config.roleStyles?.display, j2 = x2?.font ? (0, tt.f)(e10.fonts, x2.font) : g2, b2 = x2?.color, v2 = b2 ? (0, eq.f)((0, e6.f)("string" == typeof b2 ? { type: "solid", color: b2 } : b2, u2)) : f2, y2 = (0, tH.f)(e10) * (4 / 3), w2 = (t9, i3) => {
      let r2 = e10.config.roleStyles?.[t9]?.font;
      return r2 ? (0, tt.f)(e10.fonts, r2) : i3;
    }, C2 = (0, p.useMemo)(() => {
      let e11 = [];
      return o2 && e11.push({ id: "display", fontName: j2 }), e11.push({ id: "heading", fontName: g2 }), o2 && e11.push({ id: "subheading", fontName: w2("subheading", g2) }), e11.push({ id: "body", fontName: m2 }), o2 && e11.push({ id: "eyebrow", fontName: w2("eyebrow", m2) }, { id: "caption", fontName: w2("caption", m2) }, { id: "label", fontName: w2("label", m2) }), e11;
    }, [o2, e10, g2, m2, j2]);
    return i2 ? (0, t.jsx)(Y.f, { align: "stretch", spacing: 3, children: (0, t.jsx)(tV.f, { group: i2 }) }) : (0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(r.f, { borderWidth: "1px", borderColor: l2, borderRadius: "lg", px: 4, pt: 3, pb: 6, children: (0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(R.f, { fontSize: "sm", color: a2, children: (0, t.jsx)(c.O, { id: "rdUucN" }) }), (0, t.jsxs)(n.f, { direction: "column", style: { rowGap: y2 }, children: [o2 && (0, t.jsx)(R.f, { fontFamily: j2 ? `"${j2}"` : void 0, fontWeight: x2?.fontWeight ?? e10.headingFontWeight ?? 700, color: v2, fontSize: "2xl", lineHeight: "short", noOfLines: 1, children: (0, t.jsx)(c.O, { id: "Xm_s-u" }) }), (0, t.jsx)(R.f, { fontFamily: g2 ? `"${g2}"` : void 0, fontWeight: e10.headingFontWeight ?? 700, color: f2, fontSize: "xl", lineHeight: "short", noOfLines: 1, children: (0, t.jsx)(c.O, { id: "zgPjoD" }) }), (0, t.jsx)(R.f, { fontFamily: m2 ? `"${m2}"` : void 0, fontWeight: e10.bodyFontWeight ?? 400, color: h2, fontSize: "md", noOfLines: 1, children: (0, t.jsx)(c.O, { id: "2AQZVJ" }) })] })] }) }), o2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(tV.f, { group: "spacing" }), (0, t.jsx)(eD.f, {})] }), (0, t.jsx)(Y.f, { align: "stretch", spacing: 0, divider: (0, t.jsx)(eD.f, {}), children: C2.map((e11) => (0, t.jsx)(tv, { label: t$(e11.id), detail: e11.fontName && (0, t.jsx)(R.f, { fontSize: "sm", color: d2, noOfLines: 1, children: e11.fontName }), onClick: () => s2(e11.id) }, e11.id)) })] });
  });
  tK.displayName = "FontsSectionView";
  var tq = e.i(721455), tJ = e.i(148318), tQ = e.i(285042), tY = e.i(704273), tZ = e.i(935020);
  let t0 = (0, p.memo)(({ panelState: e10, isModifiedFromPreset: i2, onChooseTheme: r2, onSaveAsNewTheme: n2 }) => (0, t.jsxs)(tq.k, { placement: "bottom-end", children: [(0, t.jsx)(tJ.f, { as: et.f, variant: "ghost", size: "sm", rightIcon: (0, t.jsx)(a.f, { icon: l.dH, size: "xs" }), children: (0, t.jsx)(c.O, { id: "fJ3EbT" }) }), (0, t.jsx)(tZ.f, { children: (0, t.jsxs)(tY.f, { children: [(0, t.jsx)(tQ.f, { onClick: r2, children: (0, t.jsx)(c.O, { id: "6Zsbnn" }) }), "theme-active" === e10 && i2 && (0, t.jsx)(tQ.f, { onClick: n2, children: (0, t.jsx)(c.O, { id: "wcAurg" }) })] }) })] }));
  t0.displayName = "StylesDotsMenu";
  let t1 = ({ isOpen: e10, onClose: i2, savedTheme: r2 }) => {
    let s2 = r2?.name, o2 = r2 ? `/?themeId=${r2.id}&editOriginal=true#themes` : void 0;
    return (0, t.jsxs)(eo.n, { isOpen: e10, onClose: i2, size: "md", children: [(0, t.jsx)(ef.f, {}), (0, t.jsxs)(ed.f, { children: [(0, t.jsx)(eu.f, { children: (0, t.jsx)(c.O, { id: "uWbnBB" }) }), (0, t.jsx)(ea.f, {}), (0, t.jsx)(el.f, { children: (0, t.jsxs)(Y.f, { spacing: 4, align: "start", children: [(0, t.jsxs)(n.f, { align: "center", gap: 3, children: [(0, t.jsx)(n.f, { align: "center", justify: "center", color: "green.500", fontSize: "xl", flexShrink: 0, children: (0, t.jsx)(a.f, { icon: l.BV }) }), (0, t.jsx)(R.f, { children: (0, t.jsx)(c.O, { id: "8pMViv", values: { themeName: s2 } }) })] }), (0, t.jsx)(R.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(c.O, { id: "VTJK1L" }) })] }) }), (0, t.jsx)(ec.f, { children: (0, t.jsxs)(n.f, { gap: 3, flexWrap: "wrap", justifyContent: "flex-end", children: [(0, t.jsx)(et.f, { as: "a", href: "/#themes", target: "_blank", rel: "noopener noreferrer", variant: "ghost", children: (0, t.jsx)(c.O, { id: "sr13iu" }) }), (0, t.jsx)(et.f, { as: "a", href: o2, target: "_blank", rel: "noopener noreferrer", variant: "solid", children: (0, t.jsx)(c.O, { id: "SskfJO" }) })] }) })] })] });
  }, t5 = (0, p.memo)(({ closePanel: e10 }) => {
    let i2 = (0, V.t)(), o2 = (0, V.g)(ex.Gk), d2 = (0, V.g)(q.UK), { fileTheme: f2, isFileThemeEnabled: h2 } = (0, D.B)(), { updateTheme: g2, synced: m2, ydoc: j2 } = (0, ee.f)(), b2 = (0, D.z)(), { forceLightChrome: v2 } = (0, N.L)();
    (0, ej.f)();
    let C2 = (0, p.useMemo)(() => !v2 && (h2 && o2 ? (0, ey.f)(o2) : (0, ey.f)(d2)), [v2, h2, o2, d2]), { panelState: S2, isBrowsing: O2, enterBrowse: E2, leaveBrowse: I2 } = (() => {
      let e11 = (0, V.g)(q.UK), { fileTheme: t9, isFileThemeEnabled: i3 } = (0, D.B)(), [r2, n2] = (0, p.useState)(false), s2 = (0, p.useMemo)(() => r2 ? "browse" : i3 ? "theme-active" : "no-theme", [r2, i3]);
      return { panelState: s2, currentTheme: e11, fileTheme: t9, isFileThemeEnabled: i3, isBrowsing: r2, enterBrowse: (0, p.useCallback)(() => {
        n2(true);
      }, []), leaveBrowse: (0, p.useCallback)(() => {
        n2(false);
      }, []) };
    })(), [_2, A2] = (0, p.useState)(null), [P2, W2] = (0, p.useState)(null), [z2, L2] = (0, p.useState)(null), F2 = (0, p.useCallback)((e11) => {
      A2(e11), W2(null), L2(null);
    }, []), X2 = _2 && "customStyling" !== _2 ? _2 : null, U2 = (0, p.useMemo)(() => X2 ? eg.q.find((e11) => e11.id === X2) ?? null : null, [X2]), B2 = X2 ? eg.z[X2] : null, et2 = O2 || !!_2, ei2 = (0, p.useCallback)(() => {
      O2 ? I2() : "fonts" === _2 && P2 ? W2(null) : "colors" === _2 && z2 ? L2(null) : F2(null);
    }, [O2, I2, _2, P2, z2, F2]), er2 = (0, p.useMemo)(() => O2 ? u.X._({ id: "j3bXkc" }) : "fonts" === _2 && P2 ? u.X._({ id: "GZZlhl" }) : "colors" === _2 && z2 ? u.X._({ id: "ZIgb3S" }) : u.X._({ id: "0QrcGx" }), [O2, _2, P2, z2]), en2 = (0, p.useRef)(null);
    (0, p.useEffect)(() => {
      en2.current?.scrollTo({ top: 0 });
    }, [_2, P2, z2]);
    let es2 = (0, p.useRef)(false), eo2 = (0, p.useRef)(null), el2 = (0, p.useCallback)((e11) => {
      es2.current = true, eo2.current = e11, i2((0, ex.e9)()), i2((0, ex.xa)({ baseTheme: e11 })), i2((0, ex.Hc)({ originalTheme: e11 }));
    }, [i2]);
    (0, p.useEffect)(() => {
      el2(d2);
    }, [el2]), (0, p.useEffect)(() => {
      es2.current && o2 && eo2.current && e_(o2, eo2.current) && (es2.current = false);
    }, [o2]);
    let ea2 = (0, p.useRef)(o2);
    (0, p.useEffect)(() => {
      ea2.current = o2;
    }, [o2]), (0, p.useEffect)(() => {
      if (!m2) return;
      let e11 = ea2.current;
      e11 && e_(d2, e11) || el2(d2);
    }, [m2, d2, el2]);
    let ed2 = (0, V.g)(eb.L), ec2 = (0, p.useMemo)(() => {
      let e11 = /* @__PURE__ */ new Map();
      for (let t9 of ed2) e11.set(eP(t9), t9);
      return e11;
    }, [ed2]), { matchingPreset: eu2, matchingPresetName: ef2, isModifiedFromPreset: eh2 } = (0, p.useMemo)(() => {
      if (!o2 || 0 === ec2.size) return { matchingPreset: null, matchingPresetName: null, isModifiedFromPreset: false };
      let e11 = eP(o2), t9 = ec2.get(e11) ?? null;
      return { matchingPreset: t9, matchingPresetName: t9?.name ?? null, isModifiedFromPreset: !t9 };
    }, [o2, ec2]), ev2 = eu2 ?? (h2 ? void 0 : d2), [ew2, eC2] = (0, p.useState)(false), [eS2, ek2] = (0, p.useState)(null), { saveAsWorkspaceTheme: eO2 } = (({ flow: e11 }) => {
      let { currentWorkspace: t9 } = (0, k.G)(), { createTheme: i3 } = (0, em.f)({ flow: "file-preview" === e11 ? "editor" : e11 }), r2 = (0, M.f)(), n2 = (0, w.T)();
      return { saveAsWorkspaceTheme: (0, p.useCallback)((s2, o3) => {
        let l2, a2 = (l2 = t9?.id, { name: o3, id: "new", accentColor: s2.accentColor, bodyFont: s2.bodyFont, bodyFontWeight: s2.bodyFontWeight, config: s2.config, headingFont: s2.headingFont, headingFontWeight: s2.headingFontWeight, logoUrl: s2.logoUrl, workspaceId: l2 });
        return n2?.track(y.o.FILE_THEME_SAVED_AS_WORKSPACE_THEME, { flow: e11 }), i3(a2)?.then((e12) => (e12 && r2(e12), e12));
      }, [i3, r2, t9?.id, n2, e11]) };
    })({ flow: "file-preview" });
    (0, p.useEffect)(() => {
      !o2 || !j2 || !m2 || es2.current || eo2.current && e_(o2, eo2.current) || (eo2.current = o2, g2(o2));
    }, [o2, j2, m2, g2]);
    let [eE2] = (0, x.GQ)({ fetchPolicy: "network-only" }), eI2 = (0, p.useRef)(0), eA2 = (0, p.useCallback)(async (e11) => {
      eI2.current += 1;
      let t9 = eI2.current, { data: i3 } = await eE2({ variables: { id: e11.id } });
      if (t9 !== eI2.current) return;
      let r2 = i3?.theme ?? e11, n2 = ea2.current;
      n2 && e_(n2, r2) || (el2(r2), eo2.current = r2, g2(r2));
    }, [eE2, el2, g2]), eR2 = (0, p.useCallback)((e11) => {
      let t9 = o2 ?? f2;
      t9 && eO2(t9, e11)?.then((e12) => {
        el2(t9), e12 && ek2(e12);
      }), eC2(false);
    }, [o2, f2, eO2, el2]), eT2 = !O2 && "customStyling" !== _2;
    return (0, t.jsxs)(G.f, { isDark: C2, force: true, children: [(0, t.jsx)(H.f, { bgColor: C2 ? ts : tn, w: "100%", "data-panelid": "doc-theme-drawer", pt: 4, position: "relative", "data-doc-theme-drawer": true, children: (0, t.jsxs)(n.f, { direction: "column", "data-testid": "styles-panel", overflowX: "hidden", w: "100%", h: "100%", children: [(0, t.jsxs)(Y.f, { px: 4, pb: 2, spacing: 2, align: "stretch", children: [(0, t.jsxs)(n.f, { align: "center", justify: "space-between", children: [(0, t.jsxs)(s.f, { spacing: 2, flex: 1, minW: 0, children: [et2 && (0, t.jsx)(T.f, { label: er2, placement: "top", children: (0, t.jsx)(Q.f, { variant: "ghost", size: "sm", flexShrink: 0, ms: -2, "aria-label": er2, icon: (0, t.jsx)(a.f, { icon: l.eI, size: "sm" }), onClick: ei2 }) }), (0, t.jsx)(r.f, { minW: 0, children: (0, t.jsx)(Z.f, { children: O2 ? (0, t.jsx)(c.O, { id: "pWxKjS" }) : "fonts" === _2 && P2 ? t$(P2) : "colors" === _2 && z2 ? "preview" === z2 ? u.X._({ id: "rdUucN" }) : ty(z2) : "customStyling" === _2 ? (0, t.jsx)(c.O, { id: "XxJL62" }) : U2 ? U2.label() : b2 ? (0, t.jsx)(c.O, { id: "CWLRQH" }) : (0, t.jsx)(c.O, { id: "FEr96N" }) }) })] }), (0, t.jsxs)(s.f, { spacing: 1, flexShrink: 0, children: [eT2 && (0, t.jsx)(t0, { panelState: S2, isModifiedFromPreset: eh2, onChooseTheme: E2, onSaveAsNewTheme: () => eC2(true) }), (0, t.jsx)(J.f, { size: "sm", onClick: e10 })] })] }), ef2 && eT2 && (0, t.jsx)(R.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, title: u.X._({ id: "InLlIY", values: { matchingPresetName: ef2 } }), children: (0, t.jsx)(c.O, { id: "InLlIY", values: { matchingPresetName: ef2 } }) })] }), O2 && (0, t.jsxs)(n.f, { direction: "column", minH: 0, flex: 1, gap: 4, children: [(0, t.jsx)(r.f, { px: 4, children: (0, t.jsx)(K.f, { currentTheme: ev2, showCreateButtons: false, usePanelHeading: false, defaultActiveView: "custom" }) }), (0, t.jsx)(n.f, { overflowY: "auto", overscrollBehavior: "contain", direction: "column", minH: 0, flex: 1, "data-theme-picker-scroll-container": true, px: 6, children: (0, t.jsx)($.d, { currentTheme: ev2, setTheme: eA2, disableEditing: true }) })] }), (0, t.jsx)(n.f, { direction: "column", minH: 0, flex: 1, display: O2 ? "none" : "flex", children: (0, t.jsx)(n.f, { ref: en2, direction: "column", flex: 1, minH: 0, overflowY: "auto", overscrollBehavior: "contain", w: "100%", children: (0, t.jsx)(r.f, { sx: { label: { fontSize: "sm" } }, children: o2 ? "fonts" === _2 ? (0, t.jsx)(r.f, { px: 4, pt: 2, pb: 8, children: (0, t.jsx)(tK, { theme: o2, activeGroup: P2, onActiveGroupChange: W2 }) }) : "colors" === _2 ? (0, t.jsx)(r.f, { px: 4, pt: 2, pb: 8, children: (0, t.jsx)(tC, { theme: o2, activeSection: z2, onActiveSectionChange: L2 }) }) : "customStyling" === _2 ? (0, t.jsx)(r.f, { px: 4, pt: 2, pb: 8, children: (0, t.jsx)(tG, {}) }) : X2 && B2 ? (0, t.jsxs)(Y.f, { align: "stretch", spacing: 3, px: 4, pt: 2, pb: 8, children: [U2?.description && (0, t.jsx)(R.f, { fontSize: "sm", color: C2 ? "gray.300" : "gray.600", children: U2.description() }), (0, t.jsx)(B2, {})] }) : (0, t.jsx)(tp, { theme: o2, onOpenSection: F2 }) : null }) }) })] }) }), (0, t.jsx)(ep, { isOpen: ew2, onClose: () => eC2(false), onConfirm: eR2 }), (0, t.jsx)(t1, { isOpen: null !== eS2, onClose: () => ek2(null), savedTheme: eS2 })] });
  });
  t5.displayName = "StylesPanel";
  let t8 = (0, p.memo)(({ closePanel: e10 }) => {
    let i2 = (0, M.f)(), r2 = (0, V.g)(q.UK), s2 = (0, N.C)(), o2 = (0, p.useCallback)(() => {
      e10?.(), B.T.emit(B.X.OPEN_PAGE_SETUP, "background");
    }, [e10]);
    return (0, t.jsx)(G.f, { isDark: s2, force: true, children: (0, t.jsx)(H.f, { bgColor: s2 ? "elevation.3" : "white", w: "100%", "data-panelid": "doc-theme-drawer", pt: 4, position: "relative", "data-doc-theme-drawer": true, children: (0, t.jsxs)(n.f, { direction: "column", "data-testid": "doc-theme-drawer", overflowX: "hidden", w: "100%", children: [(0, t.jsx)(n.f, { px: 6, children: (0, t.jsx)(K.f, { title: (0, t.jsx)(c.O, { id: "FEr96N" }), description: (0, t.jsx)(R.f, { fontSize: "sm", fontWeight: "500", mt: "-2", letterSpacing: 0, color: s2 ? "gray.200" : "gray.600", children: (0, t.jsx)(c.O, { id: "S9uQm_" }) }), closePanel: e10, currentTheme: r2, usePanelHeading: true }) }), (0, t.jsx)(n.f, { overflowY: "auto", direction: "column", h: "100%", flex: 1, "data-theme-picker-scroll-container": true, px: 6, mt: 4, children: (0, t.jsx)($.d, { currentTheme: r2, openBackgroundPanel: o2, setTheme: i2 }) })] }) }) });
  });
  t8.displayName = "LegacyDocThemeDrawer";
  let t2 = ({ closePanel: e10 }) => (0, D.z)() ? (0, t.jsx)(t5, { closePanel: e10 }) : (0, t.jsx)(t8, { closePanel: e10 });
  t2.displayName = "DocThemePanel", t2.panelPosition = "right", t2.panelName = "doc-theme-drawer", t2.minWidth = 340;
  let t4 = (0, p.memo)(() => {
    (() => {
      let { togglePanel: e11, isPanelOpen: t9 } = (0, U.U)(t2);
      return (0, p.useEffect)(() => {
        let t10 = I.f.on("toggleThemeBlock", () => {
          e11();
        }), i3 = B.T.on(B.X.OPEN_THEME_DRAWER, () => {
          e11({ override: "open" });
        });
        return () => {
          t10(), i3();
        };
      }, [e11]);
    })();
    let { getCollaborativeEditorInstance: e10 } = (0, E.U)(), i2 = (0, M.f)();
    return (0, t.jsx)(n.f, { children: (0, t.jsx)(W.f, { onThemeCreated: i2, getCollaborativeEditorInstance: e10 }) });
  }), t3 = (0, p.memo)(() => {
    let { isInOfflineMode: e10 } = (0, j.f)(), i2 = (0, D.z)(), { isCompact: n2 } = X(), s2 = i2 ? u.X._({ id: "CWLRQH" }) : u.X._({ id: "FEr96N" });
    return (0, t.jsx)(T.f, { label: e10 ? (0, t.jsxs)(o.f, { children: [(0, t.jsx)(R.f, { children: (0, t.jsx)(c.O, { id: "ysdDIA" }) }), (0, t.jsx)(R.f, { color: "gray.300", children: (0, t.jsx)(c.O, { id: "tyyf8W" }) })] }) : n2 ? s2 : (0, t.jsx)(c.O, { id: "JkEyR8" }), "aria-label": u.X._({ id: "JkEyR8" }), children: (0, t.jsx)(r.f, { children: n2 ? (0, t.jsx)(P.n, { "data-guider-highlight": "toolbar-theme-button", size: "sm", "aria-label": s2, onClick: () => {
      I.f.emit("toggleThemeBlock", true);
    }, isDisabled: e10, icon: (0, t.jsx)(a.f, { icon: l.Js }), "data-testid": "toolbar-theme-button" }) : (0, t.jsx)(P.B, { "data-guider-highlight": "toolbar-theme-button", onClick: () => {
      I.f.emit("toggleThemeBlock", true);
    }, isDisabled: e10, icon: (0, t.jsx)(a.f, { icon: l.Js }), "data-testid": "toolbar-theme-button", children: i2 ? (0, t.jsx)(c.O, { id: "CWLRQH" }) : (0, t.jsx)(c.O, { id: "FEr96N" }) }) }) });
  });
  t3.displayName = "ThemeToolbarButton", t4.displayName = "ThemeDrawers", e.s(["B", 0, () => {
    let { isInOfflineMode: e10 } = (0, j.f)();
    return (0, t.jsxs)(t.Fragment, { children: [!e10 && (0, t.jsx)(t4, {}), (0, t.jsx)(t3, {})] });
  }, "w", 0, t4], 395394);
  let t7 = (0, p.memo)(() => (0, t.jsx)(r.f, { w: "100%", h: "1px", bg: "gray.200", my: 2, mx: -2, flexShrink: 0, sx: { "&:first-child, &:last-child, & + &": { display: "none" } } }));
  t7.displayName = "MenuDivider";
  let t6 = (0, p.memo)(({ icon: e10, children: i2, ...n2 }) => (0, t.jsx)(r.f, { as: "button", w: "100%", textAlign: "start", px: 2, py: 2, fontWeight: "500", color: "gray.600", transition: "all 0.2s", _hover: { bg: "gray.50" }, _focus: { outline: "none" }, _active: { bg: "gray.200" }, borderRadius: "md", ...n2, children: (0, t.jsxs)(s.f, { children: [e10 && (0, t.jsx)(r.f, { children: e10 }), (0, t.jsx)(r.f, { children: i2 })] }) }));
  t6.displayName = "MenuItem", e.s(["f", 0, ({ isOpen: e10, onClose: r2, doc: R2, file: T2, editingEnabled: P2, commentsEnabled: D2, onCommentFeedOpen: M2 }) => {
    let { user: W2, isGammaOrgUser: z2 } = (0, k.G)(), { isInOfflineMode: N2 } = (0, j.f)(), L2 = (0, C.j)(), { editor: F2 } = (0, E.U)(), X2 = (0, p.useRef)(null), U2 = (0, A.J)(R2?.title), B2 = R2?.createdTime && (0, f.f)((0, h.f)(R2.createdTime), "PP"), G2 = R2?.id, H2 = T2?.id, { isOpen: V2, onClose: $2, onOpen: K2 } = (0, v.f)({ id: "analyticsPanelDisclosure" }), [q2] = (0, x._2)(), [J2] = (0, x.Qe)(), Q2 = (0, w.T)(), Y2 = !!W2, Z2 = (0, S.r)("view", T2), ee2 = (0, S.r)("edit", T2), et2 = Y2 && !ee2 && !T2?.archived, ei2 = (0, b.f)("manage", T2) && Y2, er2 = !!(W2 && 0 !== W2.workspaceMemberships.filter((e11) => (0, k.k)(e11)).length), en2 = R2?.comments?.filter((e11) => e11.status === m.s1.Open).length || 0, es2 = Y2 && ei2, eo2 = (0, p.useCallback)(async () => {
      F2 && T2?.id && (await L2({ fileId: T2.id, fileTitle: T2?.title ?? void 0, source: "editor_toolbar_doc_menu_duplicate", newWindow: false, sourceWorkspaceId: T2.workspace?.id, isViewer: Y2 && !P2 }), r2());
    }, [L2, F2, T2, r2, P2, Y2]), el2 = (0, p.useCallback)(() => {
      Q2?.track(y.o.DOC_ANALYTICS_VIEWED, { docId: G2, source: "toolbar_doc_menu", type: "personal", device: (0, _.R)() }), K2();
    }, [Q2, G2, K2]), ea2 = (0, p.useCallback)((e11) => () => {
      if (!H2) return;
      let t9 = { id: H2 };
      e11 ? q2({ variables: t9 }) : J2({ variables: t9 });
    }, [H2, q2, J2]), ed2 = (0, O.C)(R2?.createdBy);
    return (0, t.jsxs)(t.Fragment, { children: [R2 && (0, t.jsx)(d.J, { isOpen: e10, onClose: r2, topMargin: 3, fitContent: true, drawerProps: { initialFocusRef: X2 }, children: (0, t.jsxs)(n.f, { ref: X2, tabIndex: -1, outline: "none", w: "100%", minH: 0, direction: "column", children: [(0, t.jsx)(d.U, { title: U2, subtitle: u.X._({ id: "iCSfB7", values: { createdTime: B2, createdByDisplayName: ed2 } }), onClose: r2, closeLabel: u.X._({ id: "CFF8aa" }) }), (0, t.jsxs)(o.f, { px: 3, pb: 6, flex: 1, minH: 0, overflowY: "auto", children: [(0, t.jsx)(t7, {}), D2 && (0, t.jsx)(t6, { icon: (0, t.jsx)(a.f, { icon: l.fL, fixedWidth: true }), onClick: () => {
      r2(), M2();
    }, children: (0, t.jsxs)(s.f, { spacing: 2, children: [(0, t.jsx)(c.O, { id: "VbyRUy" }), (0, t.jsx)(i.f, { colorScheme: "gray", variant: "solid", borderRadius: "full", lineHeight: 1, children: en2 })] }) }), P2 && (0, t.jsx)(t6, { icon: (0, t.jsx)(a.f, { icon: l.Js, fixedWidth: true }), onClick: () => {
      r2(), I.f.emit("toggleThemeBlock", true);
    }, "data-testid": "mobile-theme-button", children: (0, t.jsx)(c.O, { id: "W15e8B" }) }), (0, t.jsx)(t7, {}), !N2 && (0, t.jsxs)(t.Fragment, { children: [es2 && (0, t.jsx)(t6, { icon: (0, t.jsx)(a.f, { icon: l.UP, fixedWidth: true }), onClick: () => {
      r2(), el2();
    }, children: (0, t.jsx)(c.O, { id: "qcxxQS" }) }), er2 && (0, t.jsx)(t6, { icon: (0, t.jsx)(a.f, { icon: l.ci, fixedWidth: true }), onClick: eo2, children: (0, t.jsx)(c.O, { id: "euc6Ns" }) }), Z2 && (!et2 || z2) && (0, t.jsx)(t6, { icon: (0, t.jsx)(a.f, { icon: l.Hy, fixedWidth: true }), onClick: () => {
      r2(), I.f.emit("openSharePanel", { view: "export", source: "docMenuExport" });
    }, children: (0, t.jsx)(c.O, { id: "U8WPSi" }) }), ei2 && (0, t.jsx)(t7, {}), ei2 ? (T2 ? T2.archived : R2.archived) ? (0, t.jsx)(t6, { icon: (0, t.jsx)(a.f, { icon: l.cJ, fixedWidth: true }), onClick: ea2(false), children: (0, t.jsx)(c.O, { id: "yKu_3Y" }) }) : (0, t.jsx)(t6, { "data-testid": "doc-menu-trash-button", color: "red.500", icon: (0, t.jsx)(a.f, { icon: l.LT, fixedWidth: true }), onClick: ea2(true), children: (0, t.jsx)(c.O, { id: "1C_Yjq" }) }) : null] })] })] }) }), R2 && T2 && V2 && (0, t.jsx)(g.f, { doc: R2, file: T2, isAnalyticsPanelOpen: V2, onAnalyticsPanelClose: $2, mode: "full", isMobileSheet: true }), P2 && (0, t.jsx)(t4, {})] });
  }], 839495);
}, 228208, (e) => {
  "use strict";
  var t = e.i(749e3), i = e.i(933278), r = e.i(921220), n = e.i(465836);
  e.i(615835);
  var s = e.i(25747);
  e.s(["f", 0, (e2) => {
    let { user: o, userStatus: l, isGammaAdminUser: a } = (0, s.G)(), d = (0, t.f)("view", e2), { canOpenSharePanel: c } = (0, n.f)(e2), u = (0, t.f)("manage", e2), f = (0, i.T)(e2), { pendingRequests: h, hasMore: p } = (0, r.F)(e2?.id, { skip: !u }), g = e2 && ("loggedOut" === l || o && d && !c && !a) ? { file: e2, currentPermission: f } : void 0;
    return { showShare: !!(c && o), requestAccess: g, pendingRequestLabel: h.length > 0 ? (0, r.J)({ count: h.length, hasMore: p }) : null };
  }]);
}, 887637, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(749e3), r = e.i(82050), n = e.i(15464), s = e.i(418755), o = e.i(237775), l = e.i(551880), a = e.i(615393), d = e.i(267158), c = e.i(576897), u = e.i(721886);
  e.s(["f", 0, (e2, f = false, h) => {
    let p = (0, o.C)(e2), g = (0, c.r)(window.location.href), m = f && !p && !g, { togglePanel: x, isPanelOpen: j } = (0, n.U)(u.f, m), b = (0, s.g)(l.C9), v = (0, s.g)(r.u), y = (0, i.f)("edit", e2), w = !!(m && v && y && h);
    return (0, d.f)(() => {
      w && x({ override: "open", disableTransition: true });
    }, [x, w], [w]), (0, t.useEffect)(() => {
      b !== a.f.DOC_VIEW && x({ override: "closed", disableTransition: true });
    }, [b, x]), { togglePagesPanel: x, isPagesPanelOpen: j };
  }]);
}, 743912, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(743373), r = e.i(969641), n = e.i(613616), s = e.i(996651), o = e.i(579650), l = e.i(843946), a = e.i(676828), d = e.i(344233), c = e.i(865639), u = e.i(965837), f = e.i(774314), h = e.i(775493), p = e.i(704077), g = e.i(588183), m = e.i(75495), x = e.i(575329), j = e.i(751827), b = e.i(918228), v = e.i(887527), y = e.i(406112), w = e.i(524473), C = e.i(541075), S = e.i(358280), k = e.i(408122), O = e.i(191788);
  e.i(185340);
  var E = e.i(727961), I = e.i(103104);
  let _ = { src: e.i(994764).default, width: 800, height: 800, blurWidth: 8, blurHeight: 8, blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA3ElEQVR42j2Ju0tCYQBHv7+oqa1NCIIaGmtyKEgaIgqiJQiDcPEB10URJwcHB8VFB0F08DUJKiIoeMEHOig+uVf9jvcT9Qdn+J0jfGU4UwJ3YYvH4uikiDYgWgctO+bBmeDqSeMjVOTgLUReh1Rzhe3Zy82Llzd3Ai1ZI6dLVBPtCWSqPS7uvgjEy9js/9w6PNSHBqqJuQnd0Yxr+x+vv2E+XREu779pD6aoJswdGBaVWgfHT5DHdx9Of4zRZIFqQgKK9QYK+oZ0y6A/k5y84Lit9YZziT6VLE3O2wORGdXPEubG8QAAAABJRU5ErkJggg==" };
  var A = e.i(88279);
  let R = [{ transform: "translateX(0px)" }, { transform: "translateX(10px)" }, { transform: "translateX(0px)" }, { transform: "translateX(-10px)" }, { transform: "translateX(0px)" }, { transform: "translateX(10px)" }, { transform: "translateX(0px)" }, { transform: "translateX(-10px)" }, { transform: "translateX(0px)" }], T = { duration: 400, easing: "ease-in-out" };
  e.s(["f", 0, ({ docId: e2 }) => {
    let { onClose: P } = (0, y.f)(), { onPasswordSubmitted: D } = (0, A.U)(), [M, W] = (0, O.useState)(false), [z, N] = (0, O.useState)(""), [L, F] = (0, O.useState)(false), [X, U] = (0, O.useState)(""), B = (0, O.useRef)(null), [G, { data: H }] = (0, E.KA)();
    (0, O.useEffect)(() => {
      G({ variables: { docId: e2 } });
    }, [e2, G]);
    let V = (0, O.useCallback)(() => {
      L || D?.(z).then(({ data: e3 }) => {
        e3?.doc ? F(true) : (B.current && B.current.animate(R, T), U(k.X._({ id: "jvNV6s", values: { GAMMA_ARTIFACT_PROPER_NOUN: I.rS } })));
      });
    }, [z, L, U, F, D]);
    return (0, t.jsxs)(h.n, { isOpen: true, onClose: P, isCentered: true, size: "xl", children: [(0, t.jsx)(j.f, {}), (0, t.jsxs)(g.f, { ref: B, p: 8, children: [(0, t.jsx)(x.f, { children: (0, t.jsxs)(b.f, { alignItems: "center", children: [(0, t.jsx)(i.E, { src: H?.publicDoc?.logoUrl || _.src, size: "lg" }), (0, t.jsx)(a.f, { children: (0, t.jsx)(S.O, { id: "GZ6qi2" }) }), (0, t.jsx)(v.f, { fontSize: "md", letterSpacing: "normal", fontWeight: "500", children: (0, t.jsx)(S.O, { id: "rp_zfh" }) })] }) }), (0, t.jsx)(p.f, { display: "flex", flexDirection: "column", alignItems: "center", children: (0, t.jsx)(b.f, { as: "form", spacing: 4, onSubmit: (e3) => {
      e3.preventDefault(), z.length && V();
    }, w: "100%", children: (0, t.jsxs)(s.K, { isInvalid: !!X, children: [(0, t.jsx)(l.f, { children: (0, t.jsx)(S.O, { id: "8ZsakT" }) }), (0, t.jsxs)(u.H, { children: [(0, t.jsx)(c.f, { type: M ? "text" : "password", placeholder: "Enter the password", value: z, onChange: (e3) => {
      N(e3.target.value);
    }, borderColor: X ? "red" : "gray.200" }), (0, t.jsx)(f.w, { children: (0, t.jsx)(d.f, { variant: "ghost", size: "sm", onClick: () => W(!M), "aria-label": k.X._({ id: "tniYMG" }), icon: M ? (0, t.jsx)(C.f, { icon: w.uu }) : (0, t.jsx)(C.f, { icon: w.E2 }), _focus: { outline: "none" } }) })] }), X && (0, t.jsx)(o.f, { children: X }), !X && (0, t.jsx)(s.v, { color: "gray.600", children: (0, t.jsx)(S.O, { id: "tSTf2H", values: { GAMMA_ARTIFACT_PROPER_NOUN: I.rS } }) })] }) }) }), (0, t.jsx)(m.f, { flex: 1, w: "100%", children: (0, t.jsx)(n.f, { flex: 1, align: "center", justify: "center", textAlign: "center", children: (0, t.jsx)(r.f, { w: "100%", variant: "solid", isDisabled: !z.length, onClick: V, children: (0, t.jsx)(S.O, { id: "xGVfLh" }) }) }) })] })] });
  }], 743912);
}, 778627, 399177, 953260, 647547, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), n = e.i(147349), s = e.i(918228), o = e.i(887527), l = e.i(524473), a = e.i(541075), d = e.i(358280), c = e.i(41158), u = e.i(191788), f = e.i(103104);
  let h = (0, u.memo)(function() {
    return (0, t.jsx)(r.f, { flex: 1, alignItems: "center", justifyContent: "center", color: "gray.500", p: 6, children: (0, t.jsxs)(s.f, { spacing: "4", alignItems: "center", children: [(0, t.jsx)(n.f, { size: "lg" }), (0, t.jsx)(o.f, { fontSize: "2xl", textAlign: "center", children: (0, t.jsx)(d.O, { id: "7G-DBE", values: { GAMMA_ARTIFACT_PROPER_NOUN: f.rS } }) }), (0, t.jsx)(o.f, { textAlign: "center", children: (0, t.jsx)(d.O, { id: "0W9hBM" }) }), (0, t.jsx)(i.f, { onClick: () => window.location.reload(), variant: "plain", alignSelf: "center", size: "lg", children: (0, t.jsx)(d.O, { id: "lCF0wC" }) }), (0, t.jsx)(i.f, { as: c.default, href: "/", variant: "plain", alignSelf: "center", size: "lg", leftIcon: (0, t.jsx)(a.f, { icon: l.jK }), children: (0, t.jsx)(d.O, { id: "RWLG6K" }) })] }) });
  });
  e.s(["f", 0, h], 778627), e.i(144786);
  var p = e.i(849187), g = e.i(82050), m = e.i(15464), x = e.i(418755);
  e.i(734710);
  var j = e.i(78387), b = e.i(468738), v = e.i(237775), y = e.i(372764), w = e.i(551880), C = e.i(615393), S = e.i(88279), k = e.i(267158), O = e.i(40317), E = e.i(531768), I = e.i(428683), _ = e.i(24790), A = e.i(555145), R = e.i(654656), T = e.i(268236), P = e.i(395067), D = e.i(440721), M = e.i(241908), W = e.i(700704), z = e.i(404529), N = e.i(297391), L = e.i(881231), F = e.i(169039), X = e.i(794251);
  let U = (e10) => {
    let t2 = (0, x.g)(w.np) ?? {}, i2 = (0, x.g)(w.UK), r2 = (i2?.config?.accentBackgrounds?.length ?? 0) > 0, n2 = t2.provider ?? "aiGenerated", s2 = t2.model ?? (0, N.x)(), o2 = t2.modelAutoselect ?? true, l2 = t2.artStylePreset ?? "illustration", a2 = t2.artStylePrompt ?? X.k[l2]?.prompt ?? "", d2 = (0, F.f)({ imageProvider: n2, imageOptions: t2 }), c2 = (0, u.useCallback)((t3) => {
      let i3 = (0, y._)(e10), r3 = i3.aiOptions?.imageOptions ?? {};
      e10.commands.updateNestedAttributesAtPos(0, { aiOptions: { ...i3.aiOptions, imageOptions: { ...r3, ...t3 } } });
    }, [e10]), f2 = (0, u.useCallback)((e11) => {
      c2({ provider: e11 });
    }, [c2]), h2 = (0, u.useCallback)((e11) => {
      c2({ model: e11, modelAutoselect: false });
    }, [c2]), p2 = (0, u.useCallback)(() => {
      c2({ modelAutoselect: true });
    }, [c2]), g2 = (0, u.useCallback)((e11) => {
      c2({ artStylePreset: e11, artStylePrompt: X.k[e11]?.prompt ?? "" });
    }, [c2]), m2 = (0, u.useCallback)((e11) => {
      c2({ artStylePrompt: e11 });
    }, [c2]), j2 = t2.styleReferenceKey, b2 = t2.modelOverride, v2 = (0, u.useCallback)((e11) => {
      c2({ modelOverride: e11 });
    }, [c2]), C2 = (0, u.useCallback)((e11) => {
      c2({ styleReferenceKey: e11 });
    }, [c2]);
    return { settings: (0, u.useMemo)(() => ({ provider: { value: n2, onChange: f2 }, hasAccentImages: r2, model: { value: s2, onChange: h2, autoselect: { isActive: o2, onChooseAutoselect: p2, model: d2 } }, artStyle: { preset: l2, prompt: a2, onPresetChange: g2, onPromptChange: "custom" === l2 ? m2 : void 0, styleReferenceKey: j2, onStyleReferenceKeyChange: C2, styledImageModelOverride: b2, onStyledImageModelOverrideChange: v2 } }), [n2, f2, r2, s2, h2, o2, p2, d2, l2, a2, g2, m2, j2, C2, b2, v2]), styleReferenceKey: j2 };
  };
  e.s(["f", 0, U], 399177);
  let B = ({ editor: e10 }) => {
    let { settings: i2, styleReferenceKey: r2 } = U(e10), n2 = (0, p.S)("deckStyledImages"), s2 = (0, x.g)(w.vN);
    return (0, t.jsxs)(R.f, { align: "stretch", spacing: 4, w: "100%", h: "100%", minW: 0, minH: 0, overflowY: "auto", children: [(0, t.jsx)(O.f, { variant: "subtle", colorScheme: "pink", borderRadius: "md", py: 2, fontSize: "xs", children: (0, t.jsx)(z.f, { children: (0, t.jsx)(d.O, { id: "qlZdKo" }) }) }), (0, t.jsx)(L.f, { settings: i2, context: N.Z.TEMPLATE_EDITOR, isDisabled: !s2, deckStyledMode: n2 ? { selectedStyleKey: r2, onStyleKeyChange: i2.artStyle.onStyleReferenceKeyChange, availableStyleKeys: void 0, onAvailableStyleKeysChange: () => {
    } } : void 0 })] });
  };
  e.i(314572);
  var G = e.i(133350), H = e.i(636339), V = e.i(955312), $ = e.i(408122), K = e.i(388773), q = e.i(979021), J = e.i(409539), Q = e.i(583513), Y = e.i(164149), Z = e.i(61143), ee = e.i(531087), et = e.i(408754), ei = e.i(531469), er = e.i(427183), en = e.i(949125), es = e.i(585890), eo = e.i(1763);
  let el = [], ea = (e10) => {
    let t2 = (0, u.useRef)(null);
    return (0, es.f)({ editor: e10 ?? null, selector: ({ editor: e11 }) => {
      if (!e11) return el;
      let { doc: i2 } = e11.state;
      if (t2.current?.doc === i2) return t2.current.entries;
      let r2 = (0, eo.b)(i2);
      return t2.current = { doc: i2, entries: r2 }, r2;
    }, equalityFn: en.default }) ?? el;
  };
  var ed = e.i(576826), ec = e.i(681089), eu = e.i(647031);
  let ef = ({ entry: e10, editor: i2 }) => {
    let r2 = (0, u.useCallback)(() => {
      (0, eu.I)({ cardId: e10.id, editor: i2 });
    }, [i2, e10.id]);
    return (0, t.jsx)(ec.W, { entry: e10, onClick: r2 });
  }, eh = ({ editor: e10, variant: i2 }) => {
    let r2 = ea(e10), n2 = (0, x.g)(w.vN);
    return (0, t.jsx)(ec.L, { count: r2.length, variant: i2, isEditable: n2, children: r2.map((i3) => (0, t.jsx)(ef, { entry: i3, editor: e10 }, i3.id)) });
  }, ep = ({ outerEditor: e10 }) => {
    let r2 = (0, x.g)(w.vN), n2 = (0, x.g)(w.CM), s2 = r2 ? $.X._({ id: "Ehr0uc" }) : $.X._({ id: "gHKGjE" }), c2 = (0, u.useMemo)(() => [...(0, et.f)(), K.W.configure({ placeholder: s2 })], [s2]), f2 = ea(e10), h2 = (0, u.useMemo)(() => f2.map((e11) => e11.instructionHtml).filter((e11) => e11.length > 0).join(" "), [f2]), p2 = (0, u.useMemo)(() => (0, y._)(e10)?.templateInstructions?.body ?? "", [e10]), g2 = (0, u.useMemo)(() => (0, ei.f)(p2), [p2]), [m2, j2] = (0, u.useState)(() => p2), b2 = (0, u.useRef)(p2), v2 = (0, u.useMemo)(() => (0, q.default)((t2) => {
      if (t2.isDestroyed) return;
      let i2 = t2.isEmpty ? null : t2.getHTML();
      b2.current = i2 ?? "", (0, y.o)(e10, i2);
    }, 400, { maxWait: 2e3 }), [e10]), C2 = (0, u.useMemo)(() => (0, q.default)((e11) => {
      j2(e11.isEmpty ? "" : e11.getHTML());
    }, 200), []), [S2, k2] = (0, u.useState)(() => (0, Y.Y)(e10, e10.state.doc, { disableBookmarks: true })), O2 = (0, u.useMemo)(() => (0, q.default)(() => {
      e10.isDestroyed || k2((0, Y.Y)(e10, e10.state.doc, { disableBookmarks: true }));
    }, 200), [e10]);
    (0, u.useEffect)(() => () => {
      v2.flush(), C2.cancel(), O2.cancel();
    }, [v2, C2, O2]), (0, u.useEffect)(() => {
      let t2 = () => O2();
      return e10.on("update", t2), () => {
        e10.off("update", t2);
      };
    }, [e10, O2]);
    let E2 = (0, V.f)({ extensions: c2, content: g2, editable: r2, immediatelyRender: true, onUpdate: ({ editor: e11 }) => {
      C2(e11), v2(e11);
    } }), _2 = (0, u.useMemo)(() => (0, Z.e)(S2) + (0, Z.e)([m2, h2].filter((e11) => e11.length > 0).join(" ")), [S2, m2, h2]), { maxTokens: T2 } = (0, Q.p)(), P2 = (0, ed.T)(e10.state.doc);
    (0, u.useEffect)(() => {
      E2.isEditable !== r2 && E2.setEditable(r2, false);
    }, [E2, r2]);
    let D2 = (0, u.useRef)(p2);
    (0, u.useEffect)(() => {
      let t2 = () => {
        if (E2.isDestroyed) return;
        let t3 = (0, y._)(e10)?.templateInstructions?.body ?? "";
        if (t3 !== D2.current) {
          if (t3 === b2.current) {
            D2.current = t3;
            return;
          }
          if (!E2.isFocused) try {
            E2.commands.setContent((0, ei.f)(t3), { emitUpdate: false }), j2(E2.isEmpty ? "" : E2.getHTML()), D2.current = t3, b2.current = t3;
          } catch {
          }
        }
      };
      return e10.on("update", t2), () => {
        e10.off("update", t2);
      };
    }, [E2, e10]);
    let M2 = (0, u.useRef)(null), z2 = (0, u.useRef)(null), [N2, L2] = (0, u.useState)(false);
    (0, u.useEffect)(() => {
      let e11 = M2.current, t2 = z2.current;
      if (!e11 || !t2) return;
      let i2 = new IntersectionObserver(([e12]) => {
        e12 && e12.rootBounds && L2(!e12.isIntersecting && e12.boundingClientRect.top >= e12.rootBounds.bottom);
      }, { root: e11, threshold: 0 });
      return i2.observe(t2), () => i2.disconnect();
    }, []);
    let F2 = (0, u.useCallback)(() => {
      z2.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, []), X2 = f2.length > 0 && N2, U2 = !r2 && 0 === m2.trim().length;
    return (0, t.jsxs)(R.f, { align: "stretch", h: "100%", minH: 0, spacing: 0, pos: "relative", children: [(0, t.jsx)(I.f, { ref: M2, flex: 1, minH: 0, overflowY: "auto", px: 4, pt: 2, pb: 4, children: (0, t.jsxs)(R.f, { align: "stretch", spacing: 3, children: [(0, t.jsx)(I.f, { minH: "clamp(200px, 30vh, 800px)", bg: "white", border: "1px solid", borderColor: W.f.border, borderRadius: "md", px: 4, py: 4, cursor: r2 ? void 0 : "not-allowed", sx: { ...(0, er.o)("panel"), ".ProseMirror p.is-editor-empty:first-of-type::before": { content: "attr(data-placeholder)", color: "gray.500", float: "left", height: 0, pointerEvents: "none" } }, children: U2 ? (0, t.jsx)(o.f, { fontSize: "sm", color: "gray.500", children: (0, t.jsx)(ee.A, {}) }) : (0, t.jsx)(H.f, { editor: E2, children: (0, t.jsx)(G.f, { editor: E2 }) }) }), (0, t.jsx)(I.f, { ref: z2, children: (0, t.jsx)(eh, { editor: e10, variant: "outline" }) }), r2 && !P2 && (0, t.jsx)(A.f, { justify: "center", align: "center", fontSize: "sm", children: (0, t.jsx)(J.f, { charCount: _2, max: T2, tooltipLabelDoesntExceed: (0, t.jsx)(d.O, { id: "vdPErm" }), tooltipLabelExceeds: (0, t.jsx)(d.O, { id: "5bqGJp" }), shouldShow: true, bg: "transparent", borderColor: "transparent", fontFamily: "mono", p: 0, spacing: 1 }) })] }) }), X2 && (0, t.jsx)(i.f, { pos: "absolute", bottom: 4, insetInlineStart: "50%", transform: "translateX(-50%)", size: "sm", onClick: F2, variant: "plain", bg: W.f.bgEmphasis, color: W.f.textEmphasis, borderColor: W.f.borderEmphasis, _hover: { bg: W.f.borderEmphasis }, _active: { bg: W.f.borderEmphasis }, boxShadow: "md", leftIcon: (0, t.jsx)(a.f, { icon: l.FG }), children: "slide" === n2 ? (0, t.jsx)(d.O, { id: "-U15Ji", values: { 0: f2.length } }) : (0, t.jsx)(d.O, { id: "r1pibK", values: { 0: f2.length } }) })] });
  }, eg = ({ editor: e10, closePanel: i2 }) => {
    let n2 = (0, b.T)(), s2 = (0, x.g)(w.vN), o2 = (0, p.S)("remixTemplatesShowImagePanel"), [c2, f2] = (0, u.useState)("instructions"), h2 = [{ key: "instructions", label: (0, t.jsx)(d.O, { id: "NxHkkp" }), icon: (0, t.jsx)(a.f, { icon: l.XZ, fixedWidth: true }) }, ...o2 ? [{ key: "images", label: (0, t.jsx)(d.O, { id: "an5hVd" }), icon: (0, t.jsx)(a.f, { icon: l.t$, fixedWidth: true }) }] : []], g2 = h2.find((e11) => e11.key === c2) ?? h2[0], m2 = (0, u.useCallback)((e11) => {
      f2(e11.key), n2?.track(j.o.TEMPLATE_SETTINGS_TAB_CHANGED, { tab: e11.key });
    }, [n2]);
    return e10 ? (0, t.jsx)(D.f, { bg: W.f.bgLight, "data-panelid": "template-settings-panel", borderRight: "1px solid", borderColor: W.f.border, color: "gray.900", children: (0, t.jsxs)(r.f, { direction: "column", h: "100%", flex: 1, minW: 0, children: [(0, t.jsxs)(r.f, { px: 4, py: 4, children: [(0, t.jsxs)(A.f, { flex: 1, spacing: 4, children: [(0, t.jsx)(M.f, { children: (0, t.jsx)(d.O, { id: "4-tgrm" }) }), (0, t.jsx)(T.f, { badge: "beta" })] }), (0, t.jsx)(_.f, { "aria-label": "Close template settings", onClick: i2 })] }), (0, t.jsxs)(R.f, { align: "stretch", spacing: 4, flex: 1, minH: 0, maxW: "100%", children: [!s2 && (0, t.jsx)(I.f, { px: 4, children: (0, t.jsxs)(O.f, { status: "info", maxW: "100%", fontSize: "xs", children: [(0, t.jsx)(E.f, { boxSize: 4 }), (0, t.jsx)(d.O, { id: "FLYJOo" })] }) }), (0, t.jsxs)(R.f, { spacing: 2, flex: 1, minH: 0, align: "stretch", children: [(0, t.jsx)(r.f, { w: "100%", px: 4, children: (0, t.jsx)(P.f, { selectedOption: g2, setSelectedOption: m2, options: h2, size: "sm" }) }), "instructions" === c2 ? (0, t.jsx)(r.f, { direction: "column", flex: 1, minH: 0, minW: 0, children: (0, t.jsx)(ep, { outerEditor: e10 }) }) : (0, t.jsx)(r.f, { direction: "column", flex: 1, minH: 0, minW: 0, p: 4, children: (0, t.jsx)(B, { editor: e10 }) })] })] })] }) }) : null;
  };
  eg.panelPosition = "left", eg.panelName = "template-settings", eg.minWidth = 320, eg.staysVisibleWhileTargeting = true, e.s(["f", 0, (e10 = true) => {
    let { editor: t2 } = (0, S.U)(), i2 = (0, x.g)(g.o), r2 = (0, v.C)(i2), n2 = (0, p.S)("templateInstructions"), s2 = e10 && r2 && n2, o2 = (0, b.T)(), { togglePanel: l2, isPanelOpen: a2 } = (0, m.U)(eg, s2), d2 = (0, u.useCallback)((e11, t3) => {
      let i3 = e11?.override === "open" || e11?.override !== "closed" && !a2;
      l2(e11), t3?.skipAnalytics || o2?.track(i3 ? j.o.TEMPLATE_SETTINGS_PANEL_OPENED : j.o.TEMPLATE_SETTINGS_PANEL_CLOSED);
    }, [l2, a2, o2]), c2 = (0, x.g)(w.C9) === C.f.SLIDE_VIEW, f2 = (0, u.useRef)(false), h2 = !!(s2 && !c2 && t2);
    (0, k.f)(() => {
      h2 && !f2.current && (f2.current = true, d2({ override: "open", disableTransition: true }, { skipAnalytics: true }));
    }, [h2, d2], [h2]);
    let O2 = s2 && !c2;
    return (0, u.useEffect)(() => {
      if (!t2 || !O2) return;
      let e11 = () => (0, y._)(t2)?.templateInstructions?.body?.trim() ?? "", i3 = e11(), r3 = () => {
        let t3 = e11(), r4 = "" === i3 && "" !== t3;
        i3 = t3, r4 && d2({ override: "open" }, { skipAnalytics: true });
      };
      return t2.on("update", r3), () => {
        t2.off("update", r3);
      };
    }, [t2, O2, d2]), (0, u.useEffect)(() => {
      a2 && c2 && d2({ override: "closed", disableTransition: true }, { skipAnalytics: true });
    }, [a2, c2, d2]), { toggleTemplateSettingsPanel: d2, isTemplateSettingsPanelOpen: a2, isTemplateSettingsPanelEnabled: s2 };
  }], 953260);
  var em = e.i(49202), ex = e.i(191261), ej = e.i(865786), eb = e.i(878726), ev = e.i(260241), ey = e.i(480801), ew = e.i(595995), eC = e.i(641295);
  e.i(828525);
  var eS = e.i(876533), ek = e.i(485527), eO = e.i(970346), eE = e.i(402818), eI = e.i(843946), e_ = e.i(721455), eA = e.i(148318), eR = e.i(285042), eT = e.i(704273), eP = e.i(259658), eD = e.i(457252), eM = e.i(306841), eW = e.i(891494), ez = e.i(882255), eN = e.i(50034), eL = e.i(7820), eF = e.i(550530);
  e.i(158417);
  var eX = e.i(654597), eU = e.i(102302), eB = e.i(341590), eG = e.i(344233), eH = e.i(818315), eV = e.i(325059), e$ = e.i(297194), eK = e.i(305573), eq = e.i(48735), eJ = e.i(979041), eQ = e.i(219152), eY = e.i(492111), eZ = e.i(875504);
  let e0 = ({ editor: e10 }) => {
    let { cardMarginSettings: i2 } = (0, x.g)(w.xR), { hideFromFirst: r2 } = i2, n2 = (0, eZ.l)(i2), l2 = (0, eZ.n)(i2), { isCardMarginsModalOpen: a2, onOpenCardMarginsModal: c2, onCloseCardMarginsModal: f2, positionToHighlight: h2, setPositionToHighlight: p2 } = (0, eJ.f)(), g2 = (0, u.useCallback)((e11) => () => {
      p2(e11), c2();
    }, [p2, c2]);
    return (0, t.jsxs)(s.f, { dir: "ltr", minH: 40, justifyContent: "space-between", p: 2, bg: "gray.50", borderRadius: "md", cursor: "pointer", role: "group", _hover: { bg: "gray.200", color: "gray.800" }, transitionProperty: "all", transitionDuration: "normal", color: "gray.600", onClick: g2(void 0), children: [(0, t.jsx)(A.f, { justifyContent: "space-between", h: 8, children: ["topLeft", "topCenter", "topRight"].map((e11) => (0, t.jsx)(e1, { position: e11, element: n2[e11], handleClick: g2(e11), hideFromFirst: !!r2 }, e11)) }), (0, t.jsx)(o.f, { textAlign: "center", color: "gray.600", _groupHover: { color: "gray.700" }, children: l2 ? (0, t.jsx)(d.O, { id: "Rl2UTZ" }) : (0, t.jsx)(d.O, { id: "ePK91l" }) }), (0, t.jsx)(A.f, { justifyContent: "space-between", h: 8, children: ["bottomLeft", "bottomCenter", "bottomRight"].map((e11) => (0, t.jsx)(e1, { position: e11, element: n2[e11], handleClick: g2(e11), hideFromFirst: !!r2 }, e11)) }), a2 && (0, t.jsx)(eq.f, { editor: e10, isOpen: a2, onClose: f2, highlightPosition: h2 })] });
  }, e1 = ({ element: e10, position: i2, handleClick: r2, hideFromFirst: n2 }) => {
    let { logoSrc: s2 } = (0, eK.f)({ preferDark: false }), { flex: d2, text: c2 } = (0, eZ.V)(i2), u2 = e10?.type === "image" && e10.imageAttrs?.uploadStatus === e$.f.Error, f2 = !e10 || "text" === e10.type && !e10.content || "image" === e10.type && !u2 && !e10.imageAttrs?.src, h2 = (0, eV.i)(), p2 = (0, eZ.m)(e10), g2 = (0, x.g)(w.CM);
    return (0, t.jsx)(A.f, { justifyContent: d2, w: "100%", children: (0, t.jsx)(I.f, { borderRadius: "sm", children: f2 ? (0, t.jsx)(eG.f, { "aria-label": "slide" === g2 ? $.X._({ id: "nxq8F4" }) : $.X._({ id: "1kyuMi" }), icon: (0, t.jsx)(a.f, { icon: l.$E, fontSize: "md" }), variant: "ghost", size: "sm", bg: "transparent", color: "gray.500", _hover: { bg: "blackAlpha.100", color: "black" }, _groupHover: { color: "gray.600" }, onClick: (e11) => {
      e11.stopPropagation(), r2();
    } }) : (0, t.jsxs)(I.f, { px: 2, py: 1, children: ["text" === e10.type && (0, t.jsx)(o.f, { color: "gray.800", fontSize: "xs", noOfLines: 1, textAlign: c2, dir: h2 ? "rtl" : void 0, children: e10.content }), "cardNumbers" === e10.type && (0, t.jsx)(o.f, { color: "gray.800", fontSize: "xs", dir: h2 ? "rtl" : void 0, children: (0, eZ.h)(e10.startIndex, e10.startNumber, n2) }), "image" === e10.type && (p2 ? (0, t.jsx)(eH.f, { src: p2, h: 4, maxW: "100%", objectFit: "contain" }) : (0, t.jsx)(eQ.f, { imageElement: e10, isLoading: false, isError: u2, isCompact: true })), "themeLogo" === e10.type && (s2 ? (0, t.jsx)(eH.f, { src: s2, h: 4, maxW: "100%", objectFit: "contain" }) : (0, t.jsx)(eY.f, { isCompact: true }))] }) }) });
  };
  var e5 = e.i(293023), e8 = e.i(930807), e2 = e.i(999792), e4 = e.i(929362), e3 = e.i(335799), e7 = e.i(896620), e6 = e.i(451910);
  let e9 = [{ key: "sm", name: () => $.X._({ id: "4Revpc" }), buttonText: () => $.X._({ id: "ZQA8ce" }), description: () => $.X._({ id: "N0rIpR" }) }, { key: "md", name: () => $.X._({ id: "agPptk" }), buttonText: () => $.X._({ id: "Tmu3kA" }), description: () => $.X._({ id: "3JV7Yt" }) }, { key: "lg", name: () => $.X._({ id: "k7rCa_" }), buttonText: () => $.X._({ id: "SMwD6s" }), description: () => $.X._({ id: "edeEjW" }) }], te = ({ fontSize: e10, setFontSize: r2 }) => (0, t.jsx)(e3.f, { isAttached: true, size: "xs", display: "flex", children: e9.map((n2) => {
    let s2 = n2.key === e10 ? "trueblue.100" : void 0;
    return (0, t.jsx)(e7.f, { label: (0, t.jsx)(e6.f, { label: n2.name(), description: n2.description() }), placement: "top", children: (0, t.jsx)(i.f, { "aria-label": n2.name(), px: "2.5", boxShadow: "none", variant: "plain", bg: s2, onClick: () => {
      r2(n2.key);
    }, children: n2.buttonText() }) }, n2.key);
  }) });
  var tt = e.i(209369), ti = e.i(965107), tr = e.i(72030), tn = e.i(514791);
  let ts = ({ hideExtraLines: e10 }) => (0, t.jsxs)(s.f, { w: "100%", py: 2, px: 2.5, children: [(0, t.jsx)(I.f, { w: 20, h: 1.5, bg: "gray.200" }), (0, t.jsxs)(A.f, { flex: "1", alignItems: "flex-start", children: [(0, t.jsx)(tn.f, { ratio: 4 / 3, color: "gray.600", w: 12, bg: "gray.200", children: (0, t.jsx)(I.f, { fontSize: "lg", children: (0, t.jsx)(a.f, { icon: l.t$ }) }) }), (0, t.jsxs)(s.f, { flex: "1", spacing: "1", children: [(0, t.jsx)(I.f, { h: 1, bg: "gray.200" }), (0, t.jsx)(I.f, { h: 1, bg: "gray.200" }), (0, t.jsx)(I.f, { h: 1, bg: "gray.200" }), (0, t.jsx)(I.f, { w: e10 ? "80%" : "100%", h: 1, bg: "gray.200" }), !e10 && (0, t.jsx)(I.f, { w: "80%", h: 1, bg: "gray.200" })] })] })] }), to = ({ cardDimensions: e10, showBackdrop: i2, isWide: n2, label: l2, scaleCardUp: a2, alignment: d2 }) => {
    let c2 = { boxShadow: `${i2 ? "sm" : ""}`, w: `${n2 ? "85%" : "65%"}`, mx: "auto", borderRadius: "sm", bg: "white", transform: `${a2 ? "scale(1.15)" : "none"}` };
    return (0, t.jsxs)(s.f, { flex: "1", alignItems: "center", sx: { "*": { transition: "all 0.2s ease" } }, spacing: 1.5, maxW: "50%", mx: "auto", children: [(0, t.jsx)(r.f, { bg: i2 ? "gray.200" : "white", borderWidth: "1px", borderColor: "gray.200", width: "100%", minH: 32, borderRadius: "sm", alignItems: "center", py: 2, overflow: "hidden", children: e10.aspectRatio ? (0, t.jsx)(tn.f, { ...c2, ratio: e10.aspectRatio, children: (0, t.jsx)(I.f, { display: "flex", alignItems: d2, style: { alignItems: d2 }, children: (0, t.jsx)(ts, { hideExtraLines: n2 }) }) }) : (0, t.jsx)(s.f, { ...c2, children: (0, t.jsx)(ts, { hideExtraLines: n2 }) }) }), (0, t.jsx)(o.f, { fontSize: "xs", color: "gray.600", children: l2 })] });
  };
  var tl = e.i(996651), ta = e.i(579650), td = e.i(865639), tc = e.i(957714), tu = e.i(864860), tf = e.i(315261), th = e.i(955414);
  let tp = (e10, t2) => ({ text: e10, pt: (0, th.A)(Number(e10), t2) }), tg = (e10, t2) => "" !== e10.text.trim() && Number.isFinite(e10.pt) ? { text: String((0, th.B)(e10.pt, t2)), pt: e10.pt } : tp(e10.text, t2), tm = ({ initialSize: e10, appliedSize: r2, onApply: n2 }) => {
    let s2 = (0, th.C)(e10), c2 = (0, th.f)(e10), [f2, h2] = (0, u.useState)(s2.unit), [p2, g2] = (0, u.useState)({ text: String(s2.width), pt: c2.widthPt }), [m2, x2] = (0, u.useState)({ text: String(s2.height), pt: c2.heightPt }), j2 = p2.pt === c2.widthPt && m2.pt === c2.heightPt && r2 ? { size: f2 === s2.unit ? r2 : { ...r2, displayUnit: f2 } } : (0, th.t)(p2.pt, m2.pt, f2), b2 = "size" in j2 ? j2.size : null, v2 = "error" in j2 ? j2.error : null, y2 = b2 ? (0, th.q)(b2.printScale) : null, w2 = b2 ? Math.round(24 * b2.printScale) : null, C2 = $.X._({ id: "adFsNg" });
    return (0, t.jsxs)(R.f, { align: "stretch", spacing: 2, pb: 5, children: [(0, t.jsxs)(tl.K, { isInvalid: !!v2, children: [(0, t.jsxs)(A.f, { spacing: 2, align: "end", children: [(0, t.jsxs)(tl.K, { isInvalid: !!v2, children: [(0, t.jsx)(eI.f, { fontSize: "sm", children: (0, t.jsx)(d.O, { id: "aFWU1n" }) }), (0, t.jsx)(td.f, { size: "sm", type: "number", inputMode: "decimal", min: 0, value: p2.text, onChange: (e11) => g2(tp(e11.target.value, f2)) })] }), (0, t.jsx)(e7.f, { label: C2, placement: "top", children: (0, t.jsx)(eG.f, { size: "sm", variant: "ghost", "aria-label": C2, icon: (0, t.jsx)(a.f, { icon: l.WK }), onClick: () => {
      g2(m2), x2(p2);
    } }) }), (0, t.jsxs)(tl.K, { isInvalid: !!v2, children: [(0, t.jsx)(eI.f, { fontSize: "sm", children: (0, t.jsx)(d.O, { id: "PFFhCT" }) }), (0, t.jsx)(td.f, { size: "sm", type: "number", inputMode: "decimal", min: 0, value: m2.text, onChange: (e11) => x2(tp(e11.target.value, f2)) })] }), (0, t.jsxs)(tl.K, { w: "auto", flexShrink: 0, children: [(0, t.jsx)(eI.f, { fontSize: "sm", children: (0, t.jsx)(d.O, { id: "aSwfbR" }) }), (0, t.jsx)(tc.f, { size: "sm", value: f2, onChange: (e11) => {
      var t2;
      g2(tg(p2, t2 = e11.target.value)), x2(tg(m2, t2)), h2(t2);
    }, children: eU.i.map((e11) => (0, t.jsx)("option", { value: e11, children: e11 }, e11)) })] })] }), v2 && (0, t.jsx)(ta.f, { children: ((e11, t2) => {
      switch (e11) {
        case "missing":
          return $.X._({ id: "fqmg-K" });
        case "aspect":
          return $.X._({ id: "36nn7R" });
        case "tooSmall": {
          let e12 = (0, th.B)(th.e.min, t2);
          return $.X._({ id: "6e3CZU", values: { min: e12, unit: t2 } });
        }
        case "tooLarge": {
          let e12 = (0, th.B)(th.e.max, t2);
          return $.X._({ id: "oQgGrn", values: { max: e12, unit: t2 } });
        }
      }
    })(v2, f2) })] }), (0, t.jsxs)(A.f, { spacing: 2, children: [y2 && b2 && (0, t.jsxs)(A.f, { spacing: 1, children: [(0, t.jsx)(o.f, { fontSize: "xs", color: "gray.600", children: (0, t.jsx)(d.O, { id: "y5yF1k", values: { designScaleRatio: y2 } }) }), (0, t.jsx)(tf.f, { fontSize: "xs", label: $.X._({ id: "eZjaaB", values: { designScaleRatio: y2, printedHeadingPt: w2 } }) })] }), (0, t.jsx)(tu.f, {}), (0, t.jsx)(i.f, { size: "sm", variant: "solid", isDisabled: !b2 || !!r2 && b2.widthPt === r2.widthPt && b2.heightPt === r2.heightPt && b2.printScale === r2.printScale && b2.displayUnit === r2.displayUnit, onClick: () => b2 && n2(b2), children: (0, t.jsx)(d.O, { id: "DB8zMK" }) })] })] });
  }, tx = ({ title: e10, description: i2, icon: r2, customIcon: n2, children: s2, value: l2, onChange: d2, stackProps: c2 }) => (0, t.jsxs)(A.f, { pb: 5, ...c2, children: [r2 && (0, t.jsx)(a.f, { icon: r2, fixedWidth: true }), n2 && n2, (0, t.jsx)(o.f, { ms: 1, fontSize: "sm", children: e10 }), i2 && (0, t.jsx)(tf.f, { label: i2 }), (0, t.jsx)(tu.f, {}), s2, d2 && (0, t.jsx)(eL.f, { isChecked: l2, onChange: (e11) => d2(e11.target.checked) })] }), tj = ({ editor: e10 }) => {
    let r2 = (0, u.useCallback)((t2) => {
      if (e10) return (0, y.$)(e10, t2);
    }, [e10]), n2 = (0, u.useCallback)((t2) => {
      e10 && (0, y.m)(e10, t2);
    }, [e10]), c2 = (0, x.g)(w.xR), { animationsEnabled: h2, defaultContentWidth: g2, verticalAlign: m2, presentBackdrop: j2, fontSize: b2, minFontPt: v2, cardDimensions: C2, defaultFullBleed: S2, scaleContentToFit: k2 } = c2, { format: O2 } = (0, x.g)(w.Fk), E2 = (0, x.g)(w.CM), _2 = (0, ed.T)(e10.state?.doc), R2 = (0, x.g)(w.UK), T2 = Math.round((0, eX.f)(R2)["body-normal"]), P2 = (0, y.H)(), { getStyleTemplateKeys: D2 } = (0, tr.f)(), M2 = O2 || "deck", W2 = (0, y.e)(M2), z2 = (0, y.T)(c2, M2) || "custom", N2 = "fluid" === C2, L2 = "custom" === z2, F2 = (0, p.S)("canvasBackdrops"), X2 = (0, p.S)("customCardSize"), [U2, B2] = (0, u.useState)(false), G2 = X2 && ("custom" === C2 || U2), H2 = "custom" === C2 ? c2.customCardSize ?? null : null, V2 = _2 ? F2 && !("webpage" === O2 && N2) : "full" !== S2 || j2, K2 = _2 || "full" !== S2;
    return (0, t.jsxs)(s.f, { spacing: 5, divider: (0, t.jsx)(eE.f, {}), children: [(0, t.jsxs)(I.f, { w: "100%", children: [(0, t.jsx)(eI.f, { fontSize: "sm", children: (0, t.jsx)(d.O, { id: "kI1qVD" }) }), (0, t.jsxs)(s.f, { spacing: 4, children: [(0, t.jsxs)(e_.k, { children: [(0, t.jsx)(eA.f, { textAlign: "start", as: i.f, variant: "plain", size: "md", boxShadow: "none", minW: "120px", rightIcon: (0, t.jsx)(a.f, { icon: l.es }), leftIcon: (0, t.jsx)(a.f, { icon: W2.icon }), w: "100%", children: W2.name() }), (0, t.jsx)(eT.f, { children: (0, t.jsx)(eP.f, { title: "Format", children: P2.map((i2) => (0, t.jsxs)(eR.f, { onClick: () => {
      let t2 = r2(i2.formatType);
      t2 && (0, y.N)(e10, k2, t2.settings.scaleContentToFit);
    }, children: [(0, t.jsx)(a.f, { icon: i2.icon, fixedWidth: true }), (0, t.jsx)(I.f, { flex: 1, ms: 2, children: (0, t.jsx)(o.f, { children: i2.name() }) }), i2.formatType === M2 && (0, t.jsx)(a.f, { icon: l.Ld })] }, i2.formatType)) }) })] }), (0, t.jsx)(eF.b, { children: (0, t.jsx)(ti.f, { styleTemplateKeys: D2(W2), onSelectNewStyle: function(t2) {
      (0, y.c)(e10, z2, t2, { verticalAlign: m2, defaultContentWidth: g2, fontSize: b2, scaleContentToFit: k2 });
    }, onSelectCustomStyle: function() {
      n2({ stylesDerivedFrom: "custom" });
    }, selectedStyleTemplateKey: z2 }) })] }), (0, t.jsxs)(I.f, { mt: 5, children: [(0, t.jsxs)(eO.f, { in: L2, children: [(0, t.jsx)(tx, { title: $.X._({ id: "iKM2jY" }), description: "slide" === E2 ? $.X._({ id: "kBh8mo" }) : $.X._({ id: "w2dHfe" }), icon: l.fe, children: (0, t.jsx)(e4.T, { cardDimensions: C2, customCardSize: c2.customCardSize, customOption: X2 ? { isOpen: G2, onSelect: () => B2(true) } : void 0, updateCardDimensions: (t2) => {
      B2(false);
      let i2 = "fluid" === t2;
      n2({ cardDimensions: t2, ...i2 ? { scaleContentToFit: false } : {} }), i2 && e10.commands.resetCardSettings({ fontScale: void 0 });
    } }) }), G2 && (0, t.jsx)(tm, { initialSize: H2 ?? { ...(0, eU.H)(c2) ?? eU.v["16x9"], printScale: 1, displayUnit: "px" }, appliedSize: H2, onApply: (e11) => {
      B2(false), n2({ cardDimensions: "custom", customCardSize: e11 });
    } }, JSON.stringify(H2))] }), (0, t.jsx)(eO.f, { in: L2, children: (0, t.jsx)(tx, { title: "slide" === E2 ? $.X._({ id: "sqSVMs" }) : $.X._({ id: "ukMDF6" }), description: "slide" === E2 ? $.X._({ id: "2PGgtG" }) : $.X._({ id: "ZXtvwx" }), icon: l.SC, value: "full" === S2, onChange: (t2) => {
      n2({ defaultFullBleed: t2 ? "full" : void 0 }), e10.commands.resetCardSettings({ cardSize: "default" });
    } }) }), (0, t.jsx)(eO.f, { in: N2 || L2, children: (0, t.jsx)(tx, { title: "slide" === E2 ? $.X._({ id: "O2UUJY" }) : $.X._({ id: "OQI7ze" }), icon: l.l3, children: (0, t.jsx)(tt.f, { contentWidth: g2, setWidth: (e11) => {
      n2({ defaultContentWidth: e11 });
    }, allowedWidths: "social" === O2 ? ["sm", "md", "lg"] : ["md", "lg"] }) }) }), (0, t.jsx)(tx, { title: $.X._({ id: "vUBA_H" }), description: "slide" === E2 ? $.X._({ id: "KMoH3K" }) : $.X._({ id: "BpDhPu" }), icon: l.CS, children: (0, t.jsx)(e2.f, { alignment: m2, setAlignment: (e11) => {
      n2({ verticalAlign: e11 });
    } }) }), !_2 && (0, t.jsx)(tx, { title: (0, t.jsx)(t.Fragment, { children: k2 ? (0, t.jsx)(d.O, { id: "heqtbT" }) : (0, t.jsx)(d.O, { id: "q3il6U" }) }), icon: l.qE, children: (0, t.jsx)(te, { fontSize: b2, setFontSize: (e11) => {
      n2({ fontSize: e11 });
    } }) }), _2 && k2 && (0, t.jsx)(tx, { title: (0, t.jsx)(d.O, { id: "MewUSw" }), description: "slide" === E2 ? $.X._({ id: "4Lxff8" }) : $.X._({ id: "SqIPRP" }), icon: l.Oz, children: (0, t.jsxs)(A.f, { spacing: 2, children: [(0, t.jsxs)(eD.a, { size: "sm", maxW: "20", min: 1, max: T2, step: 1, precision: 0, value: v2 ?? "", onChange: (e11, t2) => {
      n2({ minFontPt: Number.isFinite(t2) ? t2 : void 0 });
    }, children: [(0, t.jsx)(eD.M, { placeholder: String(T2) }), (0, t.jsxs)(eD.k, { children: [(0, t.jsx)(eD.Z, {}), (0, t.jsx)(eD.I, {})] })] }), (0, t.jsx)(o.f, { fontSize: "sm", color: "gray.400", children: "pt" })] }) }), (0, t.jsx)(eO.f, { in: !N2, children: (0, t.jsx)(tx, { title: (0, t.jsx)(d.O, { id: "-BgJPb" }), description: "slide" === E2 ? $.X._({ id: "5Rgz73" }) : $.X._({ id: "QVaxJP" }), icon: l.oc, children: (0, t.jsx)(eL.f, { isChecked: k2, onChange: (t2) => {
      n2({ scaleContentToFit: t2.target.checked }), t2.target.checked || e10.commands.resetCardSettings({ fontScale: void 0 });
    } }) }) }), !_2 && (0, t.jsx)(tb, {}), V2 && (0, t.jsx)(tx, { title: "slide" === E2 ? $.X._({ id: "nIaPKN" }) : $.X._({ id: "yiznZN" }), description: "slide" === E2 ? $.X._({ id: "FP-3sT" }) : $.X._({ id: "PHg_aU" }), icon: l.Qd, children: (0, t.jsxs)(eM.f, { placement: "top", trigger: "hover", openDelay: 200, children: [(0, t.jsx)(eN.f, { children: (0, t.jsx)(eL.f, { isChecked: j2, onChange: (e11) => n2({ presentBackdrop: e11.target.checked }) }) }), (0, t.jsx)(ez.f, { w: "260px", borderRadius: "md", boxShadow: "lg", children: (0, t.jsx)(eW.f, { p: 1, children: (0, t.jsxs)(A.f, { alignItems: "flex-start", spacing: "2", children: [(0, t.jsx)(to, { label: $.X._({ id: "wl99H6" }), alignment: m2, cardDimensions: (0, e4.f)(c2), isWide: "lg" === g2, showBackdrop: K2, scaleCardUp: false }), (0, t.jsx)(to, { label: $.X._({ id: "GWjDlt" }), alignment: m2, cardDimensions: (0, e4.f)(c2), isWide: "lg" === g2, showBackdrop: j2 && K2, scaleCardUp: !j2 || !K2 })] }) }) })] }) }), (0, t.jsx)(tx, { title: $.X._({ id: "HgWdP3" }), description: $.X._({ id: "fkIS5-", values: { GAMMA_ARTIFACT_PROPER_NOUN: f.rS } }), icon: l.mc, stackProps: { pb: 0 }, children: (0, t.jsx)(eL.f, { isChecked: (0, e8.f)({ animationsEnabled: h2 }), onChange: (e11) => n2({ animationsEnabled: e11.target.checked }) }) })] })] }), "webpage" !== O2 && (0, t.jsxs)(s.f, { spacing: 4, pb: 5, children: [(0, t.jsx)(tx, { title: (0, t.jsx)(d.O, { id: "gyjtZO" }), description: "slide" === E2 ? (0, t.jsx)(d.O, { id: "T7RINM" }) : (0, t.jsx)(d.O, { id: "l4g4io" }), customIcon: (0, t.jsx)(eB.f, {}), stackProps: { pb: 0 } }), (0, t.jsx)(e0, { editor: e10 })] })] });
  }, tb = () => {
    let [e10, i2] = (0, e5.f)();
    return (0, t.jsx)(tx, { title: (0, t.jsx)(d.O, { id: "YQ1Wo1" }), description: $.X._({ id: "bFI5ka" }), icon: l.pg, children: (0, t.jsx)(eL.f, { isChecked: e10, onChange: (e11) => i2(e11.target.checked) }) });
  };
  e.i(841711);
  var tv = e.i(64730), ty = e.i(287777), tw = e.i(218945), tC = e.i(338538);
  let tS = ({ editor: e10 }) => {
    let i2 = (0, x.g)(w.UK), r2 = (0, x.g)(w.PI), { forceLightChrome: n2 } = (0, tw.L)(), s2 = (0, u.useCallback)((t2) => {
      e10?.commands.updateNestedAttributesAtPos(0, t2);
    }, [e10]);
    return (0, t.jsx)(ty.f, { editor: e10, background: r2, updateNestedAttributes: s2, defaultMessage: (0, t.jsxs)(O.f, { children: [(0, t.jsx)(E.f, {}), (0, t.jsx)(d.O, { id: "dyXYfJ" })] }), defaultToNoBackgroundSource: r2.type === tC.v.NONE, isDark: !n2 && (0, tv.f)(i2) });
  };
  var tk = e.i(273236);
  let tO = ({ editor: e10 }) => {
    let i2 = (0, x.g)(w.Fk), r2 = (0, u.useCallback)((t2) => {
      (0, y.M)(e10, t2);
    }, [e10]);
    return (0, t.jsx)(s.f, { spacing: 4, children: (0, t.jsx)(tk.f, { value: i2?.css ?? "", onChange: r2, label: $.X._({ id: "QMZ97_" }), helperText: $.X._({ id: "KsBymD" }), height: "480px" }) });
  }, tE = { cards: 0, background: 1, code: 2 }, tI = ({ closePanel: e10, tab: i2, openRequestId: n2 }) => {
    let [s2, o2] = (0, u.useState)(tE[i2]);
    (0, u.useEffect)(() => {
      o2(tE[i2]);
    }, [i2, n2]);
    let { editor: c2 } = (0, S.U)(), f2 = (0, x.g)(g.$), h2 = (0, x.g)(w.CM), p2 = (0, x.g)(w.VA), m2 = (0, ek.f)(c2), j2 = (0, u.useCallback)((e11, t2) => {
      c2 && (0, y.m)(c2, { [e11]: t2 });
    }, [c2]), b2 = (0, eC.f)({ base: "calc(100% - 1rem)", lg: "auto" });
    return c2 ? (0, t.jsx)(eS.f, { isDark: false, children: (0, t.jsx)(D.f, { bgColor: "white", w: "100%", "data-panelid": "page-setup", pt: 4, "data-page-setup": true, children: (0, t.jsxs)(r.f, { direction: "column", "data-testid": "page-setup-drawer", onKeyDown: m2, h: b2, overflowX: "hidden", w: "100%", children: [(0, t.jsxs)(r.f, { position: "relative", pb: 4, px: 6, children: [(0, t.jsx)(r.f, { flex: 1, children: (0, t.jsx)(M.f, { children: (0, t.jsx)(d.O, { id: "fvaOtb" }) }) }), (0, t.jsx)(_.f, { onClick: e10 })] }), (0, t.jsx)(r.f, { overflowY: "auto", direction: "column", h: "100%", flex: 1, pt: 5, children: (0, t.jsxs)(ew.i, { variant: "soft-rounded", size: "sm", isFitted: true, isLazy: true, index: s2, onChange: o2, px: 4, children: [(0, t.jsxs)(eb.f, { children: [(0, t.jsxs)(ej.f, { children: [(0, t.jsx)(I.f, { marginInlineEnd: 2, children: (0, t.jsx)(a.f, { icon: l.Ng }) }), "slide" === h2 ? (0, t.jsx)(d.O, { id: "Wn7BNn" }) : (0, t.jsx)(d.O, { id: "R4OWFD" })] }), (0, t.jsxs)(ej.f, { children: [(0, t.jsx)(I.f, { marginInlineEnd: 2, children: (0, t.jsx)(a.f, { icon: l.Qd }) }), (0, t.jsx)(d.O, { id: "GtJbUa" })] }), p2 && (0, t.jsxs)(ej.f, { children: [(0, t.jsx)(I.f, { marginInlineEnd: 2, children: (0, t.jsx)(a.f, { icon: l.dL }) }), (0, t.jsx)(d.O, { id: "Tfspdu" })] })] }), (0, t.jsxs)(ey.f, { children: [(0, t.jsx)(ev.f, { p: 2, mt: 4, children: (0, t.jsx)(tj, { editor: c2 }, f2) }), (0, t.jsx)(ev.f, { p: 2, mt: 4, children: (0, t.jsx)(tS, { editor: c2, updateDocSetting: j2 }, f2) }), p2 && (0, t.jsx)(ev.f, { p: 2, mt: 4, children: (0, t.jsx)(tO, { editor: c2 }, f2) })] })] }) })] }) }) }) : null;
  };
  tI.panelPosition = "right", tI.panelName = "page-setup", tI.minWidth = 400, e.s(["f", 0, () => {
    let { togglePanel: e10, isPanelOpen: t2 } = (0, m.U)(tI), i2 = (0, u.useRef)(0);
    return (0, u.useEffect)(() => {
      let t3 = (t4) => {
        i2.current += 1, e10({ override: "open", props: { tab: t4, openRequestId: i2.current } });
      }, r2 = ex.f.on("openPageSetup", t3), n2 = em.T.on(em.X.OPEN_PAGE_SETUP, t3);
      return () => {
        r2(), n2();
      };
    }, [e10]), { togglePageSetupPanel: e10, isPageSetupPanelOpen: t2 };
  }], 647547);
}, 8443, (e) => {
  "use strict";
  e.s(["f", () => es], 8443);
  var t = e.i(391398), i = e.i(24790), r = e.i(613616), n = e.i(169802), s = e.i(864860), o = e.i(892194), l = e.i(524473), a = e.i(541075);
  e.i(828525);
  var d = e.i(896620), c = e.i(358280), u = e.i(408122), f = e.i(191788), h = e.i(114902), p = e.i(476058), g = e.i(422276), m = e.i(577754), x = e.i(241908);
  e.i(734710);
  var j = e.i(78387), b = e.i(468738), v = e.i(551880), y = e.i(88279), w = e.i(256266), C = e.i(650292), S = e.i(261442), k = e.i(205632), O = e.i(428683), E = e.i(755453), I = e.i(853361), _ = e.i(418755);
  e.i(75524);
  var A = e.i(353865), R = e.i(136484), T = e.i(278857), P = e.i(153401), D = e.i(745217), M = e.i(703971), W = e.i(749e3), z = e.i(82050), N = e.i(830269), L = e.i(802237), F = e.i(576897), X = e.i(970346), U = e.i(897325), B = e.i(880091), G = e.i(498817), H = e.i(54302), V = e.i(372966);
  e.i(144786);
  var $ = e.i(849187), K = e.i(24316);
  e.i(254884);
  var q = e.i(753801), J = e.i(969641), Q = e.i(344233), Y = e.i(887527), Z = e.i(575084);
  let ee = (0, f.memo)(({ showDragHandles: e2, overlap: i2, onSelectClick: r2, title: n2, hasChildren: d2, isExpanded: u2, setIsExpanded: f2, showDropBorder: h2, previewRef: p2, editorMode: g2, editor: m2, docId: x2, cardId: j2, getPos: b2, onMouseEnter: v2, onMouseLeave: y2, isHovering: w2, isTocPanelOpen: C2 }) => {
    let S2 = "child" === i2, k2 = "self" === i2, { colorMode: E2 } = (0, o.w)(), I2 = "dark" === E2;
    return (0, t.jsxs)(J.f, { ref: p2, onMouseEnter: v2, onMouseLeave: y2, className: "toc-item", w: "100%", p: 1.5, pl: e2 ? 5 : 1.5, height: "auto", textAlign: "left", cursor: "pointer", borderRadius: "md", transitionProperty: "common", transitionDuration: "normal", role: "group", onClick: (e3) => {
      r2(), e3.preventDefault(), e3.stopPropagation();
    }, variant: "ghost", fontWeight: "500", colorScheme: k2 ? void 0 : "inherit", "data-testid": "toc-item-button", ...h2 ? { outline: "2px solid", outlineColor: I2 ? "trueblue.800" : "trueblue.100" } : {}, children: [e2 && (0, t.jsx)(O.f, { opacity: "0", display: "flex", mr: "0", alignItems: "center", color: "gray.400", borderRadius: "md", _groupHover: { opacity: 1, cursor: "grab" }, _hover: { bg: I2 ? "whiteAlpha.100" : "gray.50", color: "gray.700" }, transitionProperty: "common", transitionDuration: "normal", pos: "absolute", top: 0, bottom: 0, left: 0, pl: 2, pr: 1.5, children: (0, t.jsx)(a.f, { icon: Z.SR, size: "sm" }) }), d2 ? (0, t.jsx)(Q.f, { icon: (0, t.jsx)(a.f, { icon: l.dH }), size: "xs", variant: "ghost", "aria-label": "collapse", isRound: true, "data-testid": "toc-item-expand", transform: u2 ? "rotate(0deg)" : "rotate(-90deg)", onClick: (e3) => {
      e3.preventDefault(), e3.stopPropagation(), f2(!u2);
    }, opacity: +!!d2, pointerEvents: d2 ? "auto" : "none", bg: S2 && !u2 ? I2 ? "trueblue.800" : "trueblue.50" : void 0, _hover: { bg: S2 ? I2 ? "trueblue.700" : "trueblue.100" : I2 ? "whiteAlpha.100" : "blackAlpha.100" }, _active: { bg: S2 ? I2 ? "trueblue.700" : "trueblue.100" : I2 ? "whiteAlpha.100" : "blackAlpha.100" } }) : (0, t.jsx)(Q.f, { icon: (0, t.jsx)(a.f, { icon: Z.YH }), size: "xs", variant: "ghost", "aria-label": "Collapse", isRound: true, onClick: (e3) => {
      e3.preventDefault(), e3.stopPropagation();
    }, transform: k2 ? "scale(.6)" : "scale(.4)", pointerEvents: d2 ? "auto" : "none", colorScheme: k2 ? void 0 : "gray" }), (0, t.jsx)(Y.f, { ml: 1, whiteSpace: "normal", noOfLines: 1, wordBreak: "break-all", "data-testid": "toc-item-title", children: n2 || (0, t.jsx)(c.O, { id: "wja8aL" }) }), (0, t.jsx)(s.f, {})] });
  });
  ee.displayName = "TreeItemInnerButton";
  let et = (0, f.memo)(f.default.forwardRef(({ userCanEdit: e2, isRoot: i2, expandBox: r2, overlap: n2, onSelectClick: s2, title: l2, hasChildren: a2, isExpanded: d2, setIsExpanded: c2, children: u2, showDropBorder: h2, previewRef: p2, editorMode: g2, editor: m2, isSelectionOriginTOC: x2, docId: j2, cardId: b2, getPos: v2, screenshotUrl: y2, scrollOffsetFromTop: C2, isTocPanelOpen: S2, ...k2 }, E2) => {
    let I2 = "self" === n2, _2 = (0, q.a)("toc"), A2 = (0, $.S)("screenshotsEnabled"), [R2, T2] = (0, f.useState)(null), [P2, D2] = (0, f.useState)(null), { styles: M2, update: W2, attributes: z2 } = (0, H.f)(R2, P2, { placement: "right-start", strategy: "fixed" });
    (0, f.useEffect)(() => {
      !I2 || !R2 || x2 || (0, w.r)() || _2.scrollElementIntoView({ element: R2, offsetFromTop: C2 });
    }, [_2, I2, x2, R2, C2]);
    let N2 = (0, K.E)();
    (0, f.useEffect)(() => {
      if (W2 && N2) return N2.on("resize", () => {
        W2();
      });
    }, [N2, W2]);
    let [L2, F2] = (0, f.useState)(false), J2 = (0, f.useCallback)(() => {
      W2 && W2(), F2(true);
    }, [F2, W2]), Q2 = (0, f.useCallback)(() => F2(false), [F2]), { colorMode: Y2 } = (0, o.w)();
    return (0, t.jsxs)(O.f, { ms: i2 ? 2 : 4, flex: 1, position: "relative", borderRadius: "md", bg: "transparent", ref: (0, U._)(E2, T2), ...k2, children: [(0, t.jsx)(ee, { showDragHandles: !(0, w.r)() && e2, overlap: n2, onSelectClick: s2, title: l2, hasChildren: a2, isExpanded: d2, setIsExpanded: c2, showDropBorder: h2, previewRef: p2, editorMode: g2, editor: m2, docId: j2, cardId: b2, getPos: v2, onMouseEnter: J2, onMouseLeave: Q2, isHovering: L2, isTocPanelOpen: S2 }), (0, t.jsx)(B.f, { className: "ss-preview", src: A2 ? y2 : V.f.src, fallbackSrc: V.f.src, shouldShow: !(0, w.r)() && !!y2 && L2, ref: D2, style: M2.popper, ...z2.popper, ms: 5, isDark: "dark" === Y2 }), (0, t.jsx)(X.f, { in: d2, children: (0, t.jsx)(G.f, { children: u2 }) }), r2] });
  })), ei = (0, f.memo)(({ position: e2, size: i2 }) => {
    let r2 = "top" === e2 ? { top: `-${i2}px` } : { bottom: `-${i2}px` };
    return (0, t.jsx)(O.f, { width: "100%", bg: "transparent", position: "absolute", zIndex: 2, height: `${i2}px`, ...r2 });
  });
  ei.displayName = "ExpandBox";
  let er = ({ isRoot: e2, node: i2, editorMode: r2, content: n2, editor: s2, docId: o2, selection: l2, isSelectionOriginTOC: a2, hasChildren: d2, isFirst: c2, isLast: u2, children: h2, onClose: p2, scrollOffsetFromTop: m2, isTocPanelOpen: x2 }) => {
    let y2, C2 = (0, b.T)(), S2 = (0, g.p)(), I2 = (0, g.H)(z.o), _2 = (0, W.f)("edit", I2), R2 = (0, g.H)(L.D) && _2, T2 = (0, f.useRef)(void 0), [X2, U2] = (0, f.useState)(d2 && e2), [B2, G2] = (0, f.useState)("none"), H2 = i2.attrs.id, { title: V2 } = (0, M.f)({ node: i2, cardId: H2 }), $2 = (y2 = (0, E.findChildren)(s2.state.doc, (e3) => (0, A.U)(e3) && e3.attrs.id === n2.attrs?.id)) && y2[0] ? s2.state.doc.resolve(y2[0].pos + 1) : null, K2 = (0, k.q)({ editorMode: r2, resolved: $2, selection: l2, node: i2 }), q2 = !!$2, J2 = (0, f.useCallback)(() => {
      if (!q2) return;
      C2?.track(j.o.TOC_CARD_CLICKED, { mode: r2, toc_pinned: x2 }), S2((0, v._r)({ attached: false }));
      let { cardId: e3 } = (0, F.h)();
      (0, w.r)() && p2 && setTimeout(p2, 300), (0, N.f)({ cardId: H2, method: e3 === H2 ? "replace" : "push" });
    }, [q2, C2, r2, x2, S2, p2, H2]), [{ isDragging: Q2 }, Y2, Z2] = (0, P.f)({ type: "card", canDrag: () => !(0, w.r)() && R2, item: () => ({ id: i2.attrs.id, node: i2 }), collect: (e3) => ({ isDragging: e3.isDragging() }) }, [R2]), [{ isOver: ee2, isOverCurrent: er2, draggingItem: en2 }, es2] = (0, D.f)(() => ({ accept: "card", canDrop: () => !(0, w.r)() && R2, hover(e3, t2) {
      if (!T2.current || e3.id === H2) return;
      let i3 = T2.current?.getBoundingClientRect(), r3 = (i3.bottom - i3.top) / 2, n3 = X2 && d2 ? 0 : 20, s3 = [r3 - n3 / 2, r3 + n3 / 2], o3 = t2.getClientOffset().y - i3.top;
      o3 > s3[0] && o3 <= s3[1] ? G2("inside") : o3 > s3[1] ? G2("below") : o3 < s3[0] && G2("above");
    }, drop(e3, t2) {
      if (t2.didDrop() || "none" === B2) return;
      let i3 = (0, E.findChildren)(s2.state.doc, (e4) => (0, A.U)(e4) && e4.attrs.id === H2), n3 = (0, E.findChildren)(s2.state.doc, (t3) => (0, A.U)(t3) && t3.attrs.id === e3.id);
      i3 && n3 && (s2.commands.rearrangeCards({ from: n3[0].pos, to: i3[0].pos, position: B2 }), C2?.track(j.o.TOC_CARD_DRAGGED, { mode: r2, toc_pinned: x2 }), G2("none"));
    }, collect: (e3) => ({ isOver: e3.isOver(), draggingItem: e3.getItem(), isOverCurrent: e3.isOver({ shallow: true }) }) }), [B2, G2, d2, X2, R2, C2, r2, x2]);
    (0, f.useEffect)(() => {
      ee2 || "none" === B2 || G2("none");
    }, [ee2, B2]), Y2(es2(T2));
    let eo = false, el = false, ea = false, ed = false;
    en2 && c2 && e2 && (eo = true), (ee2 && d2 && X2 || en2 && u2 && e2) && (el = true), er2 && ("below" === B2 ? ed = true : "above" === B2 && (ea = true));
    let ec = (0, f.useMemo)(() => {
      let e3 = [];
      return eo && e3.push((0, t.jsx)(ei, { position: "top", size: 10 }, "expand-top-20")), ea && e3.push((0, t.jsx)(ei, { position: "top", size: 4 }, "expand-top-4")), el && e3.push((0, t.jsx)(ei, { position: "bottom", size: 10 }, "expand-bottom-20")), ed && e3.push((0, t.jsx)(ei, { position: "bottom", size: 4 }, "expand-bottom-4")), e3;
    }, [el, ed, eo, ea]), eu = er2 && "above" === B2, ef = er2 && "inside" === B2, eh = er2 && "below" === B2, ep = `${eu ? "toc-box__above" : ""} ${eh ? "toc-box__below" : ""}`, eg = $2?.pos ? $2.pos - 1 : null, em = (0, f.useRef)(eg);
    (0, f.useEffect)(() => {
      em.current = eg;
    }, [eg]);
    let ex = (0, f.useCallback)(() => em.current, [em]);
    return (0, t.jsxs)(O.f, { className: `toc-box ${ep}`, children: [eu && (0, t.jsx)(O.f, { height: "2px", mb: "2px", bgColor: "trueblue.100", ms: e2 ? 2 : 4 }), (0, t.jsx)(et, { userCanEdit: R2, className: "toc-box--inner", overlap: en2 ? "none" : K2, isRoot: e2, onSelectClick: J2, hasChildren: d2, title: V2, ref: T2, previewRef: Z2, expandBox: ec, isExpanded: X2, setIsExpanded: U2, showDropBorder: ef, editorMode: r2, cardId: H2, editor: s2, isSelectionOriginTOC: a2, docId: o2, getPos: ex, scrollOffsetFromTop: m2, isTocPanelOpen: x2, children: X2 && h2 }), eh && (0, t.jsx)(O.f, { height: "2px", mt: "2px", bgColor: "trueblue.100", ms: e2 ? 2 : 4 })] });
  }, en = ({ isRoot: e2, node: i2, editorMode: r2, editor: n2, docId: s2, cards: o2, selection: l2, isSelectionOriginTOC: a2, onClose: d2, scrollOffsetFromTop: c2 }) => {
    let u2 = (0, R.p)("edit"), f2 = (0, _.g)((0, I.t)(T.f));
    return (0, t.jsx)(O.f, { flex: 1, py: 3 * !!e2, ...e2 ? { "data-testid": "toc-cards" } : {}, children: o2.filter((e3) => u2 || !e3?.attrs?.hidden).map(function(u3, h2) {
      let p2, g2 = ((e3) => {
        if (!e3.content) return [];
        let t2 = e3.content.filter((e4) => "card" === e4.type);
        if (t2.length > 0) return t2;
        let i3 = [];
        return e3.content.forEach((e4) => {
          if ("cardLayoutItem" === e4.type && e4.content) {
            let t3 = e4.content.filter((e5) => "card" === e5.type);
            i3 = [...i3, ...t3];
          }
        }), i3;
      })(u3), { id: m2 } = u3.attrs, x2 = (p2 = (0, E.findChildren)(i2, (e3) => (0, A.U)(e3) && e3.attrs?.id === m2)) && 0 !== p2.length ? p2[0] : null;
      if (!x2) return null;
      let { node: j2 } = x2;
      return (0, t.jsx)(er, { editorMode: r2, isRoot: e2, node: j2, selection: l2, isSelectionOriginTOC: a2, editor: n2, docId: s2, content: u3, hasChildren: g2.length > 0, isFirst: 0 === h2, isLast: h2 === o2.length - 1, onClose: d2, scrollOffsetFromTop: c2, isTocPanelOpen: f2, children: g2 && (0, t.jsx)(en, { editorMode: r2, node: j2, isRoot: false, editor: n2, docId: s2, cards: g2, selection: l2, isSelectionOriginTOC: a2, onClose: d2, scrollOffsetFromTop: c2 }) }, m2);
    }) });
  }, es = ({ handleClose: e2, handleOpen: O2, isOpen: E2 = true, rootElement: I2, hasRoomToOpen: _2 = false, hasOpened: A2 = true }) => {
    let { editor: R2, docId: T2 } = (0, y.U)(), P2 = (0, g.H)(v.C9), { colorMode: D2 } = (0, o.w)(), M2 = (0, b.T)(), { content: W2, selection: z2, isSelectionOriginTOC: N2 } = (0, k.l)(R2), L2 = W2?.content, F2 = L2 && A2, X2 = !E2 && O2 && _2 && !(0, w.r)(), U2 = !!E2 && !(0, w.r)(), B2 = (0, f.useCallback)((e3) => {
      e3.stopPropagation(), M2?.track(j.o.TOC_PINNED_OPEN, { mode: P2 }), O2?.();
    }, [M2, P2, O2]);
    return (0, t.jsxs)(r.f, { w: "100%", h: E2 ? "100%" : void 0, direction: "column", className: "highlight-mask", "data-table-of-contents": true, children: [(0, t.jsxs)(r.f, { p: 2, pb: 0, children: [F2 && (0, t.jsx)(r.f, { p: 3, position: "relative", children: (0, t.jsx)(x.f, { children: (0, t.jsx)(c.O, { id: "SVyf2o" }) }) }), (0, t.jsx)(s.f, {}), X2 ? (0, t.jsx)(d.f, { label: (0, t.jsx)(c.O, { id: "MJf5IL" }), shortcut: "Mod+\\", children: (0, t.jsx)(m.n, { variant: "ghost", "aria-label": u.X._({ id: "MJf5IL" }), "data-testid": "expand-toc", icon: (0, t.jsx)(a.f, { icon: l.n_ }), onClick: B2, onMouseDown: S.E }) }) : U2 ? (0, t.jsx)(d.f, { label: (0, t.jsx)(c.O, { id: "AugKWa" }), shortcut: "Mod+\\", children: (0, t.jsx)(m.n, { variant: "ghost", "aria-label": u.X._({ id: "AugKWa" }), icon: (0, t.jsx)(a.f, { icon: l.bm }), onClick: (t2) => {
      t2.stopPropagation(), e2();
    }, onMouseDown: S.E }) }) : null, (0, w.r)() && (0, t.jsx)(i.f, { onClick: (t2) => {
      t2.stopPropagation(), e2();
    } })] }), (0, t.jsxs)(r.f, { className: "toc-root", mr: 1, mb: 1, pr: 1, overflowY: "auto", flex: 1, direction: "column", position: "relative", sx: { ".toc-box > .toc-box--inner": { pb: "2px", pt: "4px" }, ".toc-box__below > .toc-box--inner": { pb: "0px" }, ".toc-box__below + .toc-box > .toc-box--inner": { pt: "2px" }, ".toc-box__above > .toc-box--inner": { pt: "0px" }, "&::-webkit-scrollbar": { opacity: 1, width: "5px" }, "&::-webkit-scrollbar-track": { opacity: 0, width: "5px" }, "&::-webkit-scrollbar-thumb": { background: "dark" === D2 ? "whiteAlpha.500" : "blackAlpha.400", borderRadius: "full" } }, children: [!F2 && (0, t.jsx)(n.f, { p: 6, skeletonHeight: "2rem", mt: 3, w: "100%", noOfLines: 8 }), F2 && I2 && (0, t.jsx)(h.f, { context: (0, C.Z)() ? window : void 0, backend: p.f, options: { rootElement: I2 }, children: L2 && R2 && z2 && L2[0].content && (0, t.jsx)(en, { node: R2.state.doc, editorMode: P2, isRoot: true, editor: R2, docId: T2, cards: L2[0].content, selection: z2, isSelectionOriginTOC: N2, onClose: e2, scrollOffsetFromTop: E2 ? 100 : 200 }) })] })] });
  };
}, 278857, (e) => {
  "use strict";
  e.s(["f", () => A]);
  var t = e.i(391398), i = e.i(613616), r = e.i(147349), n = e.i(524473), s = e.i(541075);
  e.i(828525);
  var o = e.i(876533), l = e.i(198311), a = e.i(28561), d = e.i(191788), c = e.i(422276), u = e.i(44850);
  e.i(312434);
  var f = e.i(151345), h = e.i(440721), p = e.i(392164), g = e.i(418755);
  e.i(254884);
  var m = e.i(753801), x = e.i(218945), j = e.i(485527), b = e.i(551880), v = e.i(397068), y = e.i(914911), w = e.i(615393), C = e.i(88279), S = e.i(256266);
  e.i(905506);
  var k = e.i(512164), O = e.i(8443);
  let E = l.f.create(i.f), I = { type: "spring", duration: 0.3, bounce: 0 }, _ = { open: { x: 0 }, hidden: { x: -316 } }, A = ({ closePanel: e2, openPanel: l2, isDragging: A2, isOpen: R, hasRoomToOpen: T }) => {
    let P = (0, g.g)(p.E), { editor: D } = (0, C.U)(), M = (0, m.a)("toc"), W = (0, j.f)(D), [z, N] = (0, d.useState)(null), L = (0, g.g)(b.C9) === w.f.SLIDE_VIEW, F = (0, c.H)(b.UK), X = (0, x.C)(), U = (0, c.H)(b.PI), B = (0, v.N)(F, U), G = (0, y.h)(F), H = (0, g.g)((0, u.Z)(D?.gammaDocId)), { isHovering: V, ...$ } = (0, k.z)({ disabled: R, enterDelay: 30, leaveDelay: 30 });
    (0, d.useEffect)(() => {
      M.setScrollSelector(".toc-root");
    }, [M]);
    let [K, q] = (0, d.useState)(false), [J, Q] = (0, d.useState)(false);
    (0, d.useEffect)(() => {
      Q((e3) => e3 || K || R);
    }, [K, R]);
    let Y = (0, S.r)();
    (0, d.useEffect)(() => f.f.on("keydown", "TABLE_OF_CONTENTS", (t2) => !!(0, a.default)("Mod+\\")(t2) && !!Y && (R ? e2() : l2(), true)), [R, l2, e2, Y]);
    let Z = R && !H;
    return (0, t.jsxs)(h.f, { ref: (0, d.useCallback)((e3) => N(e3), []), width: "100%", direction: "column", sx: { ".toc-item .ss-preview": A2 ? { display: "none" } : {} }, tabIndex: -1, onKeyDown: W, justify: "center", ...$, children: [Z && (0, t.jsx)(i.f, { inset: "0", ...(0, v.u)(B, X), position: "absolute" }), Y && (0, t.jsx)(i.f, { h: { base: 24, xl: "70vh" }, w: 10, color: X ? "gray.200" : "gray.700", justify: "center", align: "flex-start", direction: "column", position: "absolute", p: 2, className: "toc-hover-target", "data-testid": "toc-hover-target", opacity: L || P ? 0 : 1, transitionProperty: "opacity", transitionDuration: "normal", children: (0, t.jsx)(E, { borderRadius: "xl", sx: (0, y.N)(G, F, (0, S.r)()), direction: "column", align: "center", justify: "center", variants: _, "data-guider-highlight": "table-of-contents-opener", variant: H ? "open" : R || V ? "hidden" : "open", transition: I, w: 10, h: 20, children: H ? (0, t.jsx)(r.f, { size: "sm" }) : (0, t.jsx)(s.f, { icon: n.oq }) }) }), Y && (0, t.jsxs)(E, { position: R ? "relative" : "absolute", w: R ? void 0 : "300px", h: R ? "100%" : "fit-content", color: X ? "gray.200" : "gray.700", variants: _, initial: "hidden", animate: H ? "hidden" : R || V ? "open" : "hidden", onAnimationComplete: (e3) => {
      q("open" === e3);
    }, transition: I, pointerEvents: R || K ? "auto" : "none", maxH: R ? void 0 : "80vh", layout: "position", layoutDependency: !R, children: [!R && (0, t.jsx)(i.f, { position: "absolute", inset: -4, insetEnd: -8 }), (0, t.jsx)(i.f, { inset: R ? -1 : 0, insetEnd: 0, insetStart: 2, borderRadius: R ? "none" : "lg", sx: (0, y.N)(G, F, (0, S.r)()), shadow: "xl", position: "absolute" }), (0, t.jsx)(o.f, { isDark: X, children: (0, t.jsx)(O.f, { hasOpened: J, handleClose: e2, handleOpen: l2, rootElement: z, isOpen: Z, hasRoomToOpen: T }) })] })] });
  };
  A.panelPosition = "left", A.panelName = "table-of-contents", A.canCollapse = true;
}, 205632, (e) => {
  "use strict";
  var t = e.i(979021), i = e.i(191788), r = e.i(418755), n = e.i(913369), s = e.i(551880), o = e.i(615393), l = e.i(755453);
  e.i(75524);
  var a = e.i(353865);
  let d = (e2, t2, i2) => {
    let { to: r2, from: n2 } = i2;
    return e2 === n2 && t2 === r2 || !!(e2 < n2) && !!(n2 < t2) || !!(e2 < r2) && !!(r2 < t2);
  };
  e.s(["q", 0, ({ editorMode: e2, resolved: t2, node: i2, selection: n2 }) => {
    let c = (0, r.g)(s.US);
    if (!t2) return "none";
    if (e2 === o.f.DOC_VIEW) {
      let e3, r2, s2, o2, c2;
      return r2 = (e3 = t2.start()) + t2.node().nodeSize, s2 = ((e4, t3) => {
        let i3 = {}, r3 = (0, l.findChildren)(t3, a.U);
        if (!r3) return [];
        for (let { node: t4, pos: n3 } of r3) i3[t4.attrs.id] = [e4 + n3, e4 + n3 + t4.nodeSize];
        return Object.values(i3);
      })(e3 + 1, i2), o2 = d(e3, r2, n2), c2 = s2.find(([e4, t3]) => d(e4, t3, n2)), o2 ? c2 ? "child" : "self" : "none";
    }
    if (e2 === o.f.SLIDE_VIEW && c) {
      let e3 = (0, l.findChildren)(i2, a.U).map((e4) => e4.node.attrs.id);
      return c === i2.attrs.id ? "self" : e3.includes(c) ? "child" : "none";
    }
    return "none";
  }, "l", 0, (e2) => {
    let [r2, s2] = (0, i.useState)(), [o2, l2] = (0, i.useState)(null), [a2, d2] = (0, i.useState)(false);
    return (0, i.useEffect)(() => {
      if (!e2) return;
      let i2 = ({ editor: e3 }) => {
        s2(e3.getJSON());
      }, r3 = ({ editor: e3, transaction: t2 }) => {
        l2(e3.state.selection), d2(t2?.getMeta(n.f) === "toc");
      };
      i2({ editor: e2 }), r3({ editor: e2 });
      let o3 = (0, t.default)(i2, 200, { leading: true, maxWait: 500 }), a3 = (0, t.default)(r3, 200, { leading: true });
      return e2.on("update", o3), e2.on("selectionUpdate", a3), () => {
        e2.off("update", o3), e2.off("selectionUpdate", a3);
      };
    }, [e2]), { content: r2, selection: o2, isSelectionOriginTOC: a2 };
  }], 205632);
}, 979659, 298460, 368886, 89476, (e) => {
  "use strict";
  e.s(["f", () => tT], 89476);
  var t = e.i(391398), i = e.i(721455), r = e.i(148318), n = e.i(935020), s = e.i(524473), o = e.i(541075), l = e.i(577754), a = e.i(261442), d = e.i(826480), c = e.i(932786), u = e.i(704273), f = e.i(358280), h = e.i(408122), p = e.i(191788);
  e.i(185340);
  var g = e.i(727961), m = e.i(606004);
  e.i(144786);
  var x = e.i(849187), j = e.i(544159), b = e.i(9563), v = e.i(25162), y = e.i(733226), w = e.i(749e3), C = e.i(791935), S = e.i(180939), k = e.i(307591), O = e.i(418755), E = e.i(391663), I = e.i(692594), _ = e.i(349324), A = e.i(609589), R = e.i(378876), T = e.i(237775), P = e.i(551880), D = e.i(615393);
  e.i(615835);
  var M = e.i(994633), W = e.i(25747), z = e.i(88279), N = e.i(285042), L = e.i(154615), F = e.i(658817);
  let X = ({ editorWrapperEl: e10, scrollingParentSelector: i2 }) => {
    let r2 = (0, O.g)(P.C9), n2 = (0, x.S)("presentFullScreen"), { enterSlideView: s2, exitSlideView: l2, isFullscreen: a2 } = (0, F.f)({ editorWrapperEl: e10, scrollingParentSelector: i2 }), { shortcutIcon: d2, shortcutKeys: c2, buttonLabel: u2 } = (0, L.f)("present", a2)[r2];
    return (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: d2, fixedWidth: true }), command: c2, onClick: () => {
      r2 === D.f.SLIDE_VIEW ? l2() : s2({ fullscreen: n2, presentAction: "present" });
    }, children: u2 });
  };
  var U = e.i(430976), B = e.i(47735);
  e.i(734710);
  var G = e.i(78387), H = e.i(468738), V = e.i(256266);
  let $ = ({ doc: e10, file: i2, mode: r2 }) => {
    let n2 = (0, H.T)(), { isOpen: l2, onClose: a2, onOpen: d2 } = (0, B.f)({ id: "analyticsPanelDisclosure" }), c2 = (0, p.useCallback)(() => {
      n2?.track(G.o.DOC_ANALYTICS_VIEWED, { docId: e10?.id, source: "toolbar_doc_menu", type: "personal", device: (0, V.R)() }), d2();
    }, [n2, e10?.id, d2]);
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.UP, fixedWidth: true }), onClick: c2, children: (0, t.jsx)(f.O, { id: "ZlwDi6" }) }), e10 && i2 && l2 && (0, t.jsx)(U.f, { file: i2, doc: e10, isAnalyticsPanelOpen: l2, onAnalyticsPanelClose: a2, mode: r2 })] });
  }, K = ({ toggleCommentsPanel: e10 }) => (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.fL, fixedWidth: true }), onClick: e10, children: (0, t.jsx)(f.O, { id: "VbyRUy" }) });
  var q = e.i(865799), J = e.i(555145), Q = e.i(864860), Y = e.i(969641), Z = e.i(52307), ee = e.i(387451), et = e.i(96953), ei = e.i(281107), er = e.i(321872), en = e.i(279920), es = e.i(285256);
  e.i(828525);
  var eo = e.i(876533), el = e.i(560787), ea = e.i(485527);
  let ed = (0, p.memo)(({ isOpen: e10, onClose: i2, editor: r2 }) => {
    let n2 = (0, ea.f)(r2), { bodyStart: s2 } = (0, O.g)(P.JP), o2 = (0, p.useCallback)((e11) => {
      r2?.commands.updateNestedAttributesAtPos(0, { customCode: { bodyStart: e11 } });
    }, [r2]);
    return (0, t.jsx)(eo.f, { isDark: false, children: (0, t.jsxs)(Z.S, { returnFocusOnClose: false, isOpen: e10, placement: "right", onClose: i2, size: "lg", children: [(0, t.jsx)(es.f, { background: "none" }), (0, t.jsxs)(ei.f, { onKeyDown: n2, "data-testid": "custom-code-drawer", motionProps: { variants: { enter: { x: "0%", transition: { duration: 0.2 } }, exit: { x: "100%", transition: { duration: 0.1 } } } }, children: [(0, t.jsx)(et.f, {}), (0, t.jsx)(en.f, { children: (0, t.jsx)(f.O, { id: "E16GGw" }) }), (0, t.jsx)(ee.f, { overflowX: "hidden", children: (0, t.jsx)(el.f, { label: h.X._({ id: "fC5kYg" }), helperText: h.X._({ id: "0AZNtw" }), initialValue: s2, updateValue: o2, language: "html", height: "600px" }) }), (0, t.jsx)(er.f, { children: (0, t.jsx)(Y.f, { w: "100%", variant: "solid", onClick: i2, children: (0, t.jsx)(f.O, { id: "DPfwMq" }) }) })] })] }) });
  });
  ed.displayName = "CustomCodeDrawer";
  let ec = ({ editor: e10 }) => {
    let { isOpen: i2, onOpen: r2, onClose: n2 } = (0, B.f)({ id: "codeEditor" });
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.dL, fixedWidth: true }), onClick: r2, children: (0, t.jsxs)(J.f, { children: [(0, t.jsx)(f.O, { id: "cnlGIm" }), (0, t.jsx)(Q.f, {}), (0, t.jsx)(q.f, { colorScheme: "green", ml: 2, children: (0, t.jsx)(f.O, { id: "YBt9YP" }) })] }) }), (0, t.jsx)(ed, { editor: e10, isOpen: i2, onClose: n2 })] });
  };
  var eu = e.i(478795), ef = e.i(82050), eh = e.i(202593), ep = e.i(191261);
  let eg = () => {
    let e10 = (0, O.g)(ef.o), i2 = (0, O.t)(), r2 = (0, O.g)(ef.Q), n2 = (0, eu.n)(e10);
    return (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Hy, fixedWidth: true }), onClick: () => {
      n2 && r2 ? i2((0, eh.W)({ file: e10, pageId: r2.id, panel: "sharing", subPanel: "export", source: "docMenuExport" })) : ep.f.emit("openSharePanel", { view: "export", source: "docMenuExport" });
    }, children: (0, t.jsx)(f.O, { id: "U8WPSi" }) });
  }, em = ({ onClick: e10, icon: i2, label: r2 }) => {
    let n2 = (0, O.t)(), l2 = (0, O.g)(ef.o);
    return (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(N.f, { icon: i2 || (0, t.jsx)(o.f, { icon: s.Vo, fixedWidth: true }), onClick: e10 || (() => {
      l2 && n2((0, eh.W)({ file: l2, panel: "settings", subPanel: "general", source: "docMenuSettings" }));
    }), children: r2 || (0, t.jsx)(f.O, { id: "OKk1Jz" }) }) });
  };
  var ex = e.i(428683), ej = e.i(887527), eb = e.i(601583), ev = e.i(344233), ey = e.i(896620), ew = e.i(41158);
  let eC = ({ site: e10, path: i2, domain: r2 }) => {
    let n2 = r2 ? (0, A.B)({ domain: r2, path: i2 }) : (0, A.A)({ site: e10, path: i2 });
    return n2 ? (0, t.jsx)(ey.f, { label: (0, t.jsx)(f.O, { id: "kcKqQj" }), placement: "top", children: (0, t.jsx)(ev.f, { ms: -1, href: n2, as: ew.default, target: "_blank", "aria-label": h.X._({ id: "WklWxF" }), variant: "ghost", color: "gray.500", size: "xs", icon: (0, t.jsx)(o.f, { icon: s.Ob }), pointerEvents: "auto", onClick: (e11) => {
      e11.stopPropagation();
    } }) }) : null;
  };
  var eS = e.i(176130);
  let ek = ({ doc: e10, file: i2, showCreatedInfo: r2 }) => {
    let n2 = (0, eS.J)(e10?.title), s2 = (0, A.t)(e10, i2), o2 = i2.site, l2 = i2?.createdBy?.displayName, a2 = "createdTime" in i2 ? (0, eb.U)(i2.createdTime) : "";
    return (0, t.jsxs)(ex.f, { px: 4, py: 2, maxW: "300px", children: [(0, t.jsxs)(J.f, { align: "start", children: [(0, t.jsx)(ej.f, { noOfLines: 2, children: n2 }), s2 && o2 && (0, t.jsx)(eC, { site: o2, path: e10.path })] }), e10.path && (0, t.jsx)(eO, { path: e10.path }), r2 && "createdTime" in e10 && (0, t.jsx)(ej.f, { fontSize: "xs", color: "gray.500", noOfLines: 1, mt: 2, children: (0, t.jsx)(f.O, { id: "bcSRtV", values: { pageAgeString: a2 } }) }), i2?.createdBy && r2 && (0, t.jsx)(ej.f, { display: "inline-block", fontSize: "xs", color: "gray.500", noOfLines: 1, children: (0, t.jsx)(f.O, { id: "-0rPSB", values: { creatorDisplayName: l2 } }) })] });
  }, eO = ({ path: e10 }) => "/" === e10 ? (0, t.jsx)(ej.f, { fontSize: "xs", color: "gray.500", children: (0, t.jsx)(f.O, { id: "wFCbbC" }) }) : (0, t.jsx)(ej.f, { fontFamily: "mono", fontSize: "xs", color: "gray.500", children: e10 }), eE = ({ onClick: e10, icon: i2, label: r2 }) => {
    let n2 = (0, eu.P)();
    return (0, t.jsx)(t.Fragment, { children: (0, t.jsx)(N.f, { icon: i2 || (0, t.jsx)(o.f, { icon: n2 ? s.rq : s.Vo, fixedWidth: true }), onClick: e10 || (() => {
      ep.f.emit("openPageSetup", "cards");
    }), children: r2 || (0, t.jsx)(f.O, { id: "Kx2GmY" }) }) });
  };
  var eI = e.i(706225);
  let e_ = ({ doc: e10, disabledMessage: i2 }) => {
    let r2 = (0, O.g)(ef.I), n2 = (0, O.g)(ef.u), l2 = (0, O.g)(ef.o), a2 = (0, O.g)(P.VA), d2 = (0, eI.f)(), c2 = r2 ?? e10, u2 = (0, p.useCallback)(() => {
      d2.enabled && a2 && l2 ? d2.startRemix({ fileId: l2.id, pageId: c2.id, name: l2.title ?? null, thumbnailUrl: l2.previewUrl ?? null }) : window.open(`/remix/from/${c2.id}`, "_blank");
    }, [c2.id, d2, a2, l2]), h2 = !!i2;
    return (0, t.jsx)(ey.f, { label: i2, placement: "left", children: (0, t.jsx)(N.f, { onClick: h2 ? void 0 : u2, icon: (0, t.jsx)(o.f, { fixedWidth: true, icon: s.NG }), closeOnSelect: false, isDisabled: h2, children: n2 ? (0, t.jsx)(f.O, { id: "jfKZmc" }) : (0, t.jsx)(f.O, { id: "Qaqur9" }) }) });
  };
  var eA = e.i(406112), eR = e.i(199508), eT = e.i(48142), eP = e.i(415348);
  let eD = ({ doc: e10, file: i2, disabledMessage: r2 }) => {
    let { isOpen: n2, onOpen: l2, onClose: a2 } = (0, eA.f)({ id: "SaveCopyAsTemplateModal" }), d2 = (0, O.g)(ef.u), c2 = (0, w.f)("manage", i2), { currentWorkspace: u2 } = (0, W.G)(), h2 = (0, T.C)(i2) && (0, eT.E)(i2, u2?.id), g2 = (0, T.C)(i2) && !h2, m2 = (0, eR.f)(), x2 = g2 && m2.isEnabled, j2 = x2 && m2.canCopy ? void 0 : r2, b2 = !!j2, v2 = (0, S.u)(), y2 = (0, p.useCallback)(() => {
      l2();
    }, [l2]);
    return (x2 ? m2.canCopy : false !== v2) ? (0, t.jsx)(ey.f, { label: j2, placement: "left", children: (0, t.jsxs)(N.f, { icon: (0, t.jsx)(o.f, { fixedWidth: true, icon: s.j4 }), onClick: b2 ? void 0 : y2, isDisabled: b2, children: [(0, t.jsx)(J.f, { spacing: 2, w: "100%", children: h2 ? (0, t.jsx)(f.O, { id: "6FZXOF" }) : g2 ? (0, t.jsx)(f.O, { id: "ZmzsVd" }) : d2 ? (0, t.jsx)(f.O, { id: "zp7UVS" }) : (0, t.jsx)(f.O, { id: "5StFZf" }) }), n2 && (0, t.jsx)(eP.N, { isOpen: n2, onClose: a2, docPreview: { docId: e10.id, title: e10.title, fileId: i2.id, previewUrl: e10.previewUrl }, isTemplateSource: (0, T.C)(i2), isFromOtherWorkspace: h2, chooseDestination: g2, allowConvert: !(0, T.C)(i2) && !h2 && !d2, canManageFile: c2 })] }) }) : null;
  };
  var eM = e.i(711786), eW = e.i(784964);
  let ez = ({ file: e10 }) => {
    let i2 = (0, x.S)("downloadableGammaFiles"), r2 = (0, M.d)(), n2 = (0, eW.f)();
    return i2 && e10?.id && (0, eM.N)(r2, e10) ? (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.U$, fixedWidth: true }), onClick: () => n2(e10), children: (0, t.jsx)(f.O, { id: "cZnkJv" }) }) : null;
  };
  var eN = t, eL = f, eF = e.i(534904);
  e.i(832019);
  var eX = e.i(736386);
  let eU = ({ label: e10 = (0, eN.jsx)(eL.O, { id: "sAalO9" }), showUpsellBadge: t2, settingsTab: i2 = "website" }) => {
    let { openUpsellModal: r2 } = (0, eX.l)(), n2 = (0, O.t)(), l2 = (0, O.g)(ef.o), a2 = (0, eu.n)(l2), d2 = (0, p.useCallback)(() => r2({ segmentEvent: G.o.GAMMA_PRO_UPSELL_SITE_ADD_CUSTOM_DOMAIN, upsellLocation: "siteAddCustomDomain", targetFeature: "custom_domains" }), [r2]), c2 = (0, p.useCallback)(() => a2 ? n2((0, eh.W)({ file: l2, panel: "settings", subPanel: "publishing", source: "docMenuPublishToSite" })) : ep.f.emit("openSiteSettings", i2), [i2, a2, n2, l2]);
    return (0, eN.jsx)(N.f, { icon: (0, eN.jsx)(o.f, { icon: s.U2, fixedWidth: true }), onClick: t2 ? d2 : c2, children: (0, eN.jsxs)(J.f, { justifyContent: "space-between", alignItems: "center", children: [e10, t2 && (0, eN.jsx)(ex.f, { children: (0, eN.jsx)(eF.D, {}) })] }) });
  };
  var eB = e.i(49120);
  let eG = ({ file: e10 }) => {
    let { isOpen: i2, onClose: r2, onOpen: n2 } = (0, B.f)({ id: "snapshotsDrawer" });
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.FB, fixedWidth: true }), onClick: n2, children: (0, t.jsx)(f.O, { id: "6Z5x06" }) }), e10 && (0, t.jsx)(eB.f, { file: e10, isOpen: i2, onClose: r2 })] });
  };
  var eH = e.i(976154), eV = e.i(382167);
  let e$ = ({ children: e10, href: i2 }) => (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Wg, fixedWidth: true }), as: eV.f, textDecoration: "none !important", href: i2, target: (0, V.O)() ? "_self" : "_blank", children: e10 });
  var eK = e.i(81882), eq = e.i(76195);
  let eJ = ({ file: e10 }) => {
    let i2 = ((e11) => {
      let { user: t2 } = (0, W.G)(), i3 = (0, M.r)("manage", e11), r3 = e11?.createdByHarnessSessionId, n3 = e11?.createdBy?.id === t2?.id;
      if (t2 && r3 && n3 && i3) return `/agents?session=${encodeURIComponent(r3)}`;
    })(e10), r2 = (0, eq.k)(), n2 = (0, eq.w)(), { onOpenHostAgent: s2 } = (0, eK.x)();
    if (s2) return null;
    let o2 = i2 ?? r2;
    if (!o2) return null;
    let l2 = n2 === eH.ee.GenerateV3, a2 = !!i2 || l2;
    return (0, t.jsx)(e$, { href: o2, children: a2 ? (0, t.jsx)(f.O, { id: "OlURud" }) : (0, t.jsx)(f.O, { id: "7U0bM7" }) });
  };
  var eQ = e.i(49202);
  let eY = () => (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Js, fixedWidth: true }), onClick: () => eQ.T.emit(eQ.X.OPEN_THEME_DRAWER, {}), children: (0, t.jsx)(f.O, { id: "90_Rx7" }) });
  var eZ = e.i(98398);
  let e0 = ({ editor: e10 }) => {
    let i2 = (0, p.useCallback)(() => {
      e10 && e10.commands.undo();
    }, [e10]);
    return (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.nU, fixedWidth: true }), onClick: i2, command: (0, eZ.e)("Mod+Z"), children: (0, t.jsx)(f.O, { id: "9uI_rE" }) });
  };
  var e1 = e.i(499210), e5 = e.i(565651), e8 = e.i(19408), e2 = e.i(377364);
  let e4 = ({ canEdit: e10 }) => {
    let i2 = (0, O.g)(ef.o), r2 = (0, O.g)(P.VA), { convert: n2, canConvert: s2 } = (0, e8.U)(i2?.id, "editor_doc_menu", { canEdit: e10 }), { isOpen: o2 } = (0, e1.h)();
    if ((0, e8.R)(i2?.id, "editor_doc_menu", !!(n2 && !r2 && o2)), !n2 || r2) return null;
    let l2 = false === s2, a2 = true !== s2;
    return (0, t.jsx)(e2.f, { fileId: i2?.id, labelFor: "file", source: "classicLabel", needsEdit: l2, placement: "left", triggerProps: { display: "block", tabIndex: -1 }, children: (0, t.jsx)(e5.N, { onClick: a2 ? void 0 : n2, isDisabled: a2, isFocusable: l2, "data-testid": "doc-menu-upgrade-to-gamma-5" }) });
  };
  var e3 = e.i(268236), e7 = e.i(93039);
  let e6 = () => (0, t.jsxs)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.q9, fixedWidth: true }), onClick: () => e7.f.emit("open", void 0), children: [(0, t.jsx)(f.O, { id: "x0QTwb" }), (0, t.jsx)(e3.f, { badge: "beta", ms: 2 })] }), e9 = ({ doc: e10, file: i2, toggleCommentsPanel: r2, editorWrapperEl: n2, scrollingParentSelector: s2 }) => {
    let o2 = (0, T.C)(i2), { isInOfflineMode: l2 } = (0, m.f)(), a2 = (0, x.S)("remix"), { user: k2, isGammaOrgUser: N2 } = (0, W.G)(), L2 = !!k2, F2 = (0, M.r)("view", i2), U2 = (0, w.f)("comment", i2), B2 = (0, w.f)("edit", i2), G2 = (0, w.f)("manage", i2), H2 = (0, O.g)(_.Q), V2 = (0, I.T)(), q2 = (0, S.P)(i2), J2 = i2?.site && !q2 ? h.X._({ id: "jZRVGl" }) : void 0, Q2 = false === (0, S.u)() ? h.X._({ id: "Cj4tLx" }) : void 0, Y2 = (0, O.g)(P.C9) === D.f.SLIDE_VIEW, { editor: Z2 } = (0, z.U)(), ee2 = (0, O.g)(P.vN), et2 = !i2.site, ei2 = !!(k2 && 0 !== k2.workspaceMemberships.filter((e11) => (0, W.k)(e11)).length), er2 = (0, E.f)(), en2 = (0, x.S)("export"), es2 = er2 && en2 && F2 && Z2, eo2 = (0, x.S)("docCustomCode") && B2, el2 = B2 && Z2, ea2 = a2 && !o2, [ed2] = (0, g.MR)(), [eu2] = (0, g.Jr)(), ef2 = i2?.id, eh2 = (0, p.useCallback)(async (e11) => {
      k2 && k2.id && ef2 && (e11 ? await ed2({ variables: { id: ef2 } }) : await eu2({ variables: { id: ef2 } }));
    }, [ed2, eu2, k2, ef2]);
    if (!L2) return (0, t.jsx)(u.f, { zIndex: "popover", maxH: "100vh", minW: "280px", maxW: "360px", overflow: "auto", children: (0, t.jsx)(c.f, { children: (0, A.l)(i2?.site) ? (0, t.jsx)(ek, { doc: e10, file: i2 }) : (0, t.jsx)(y.f, { file: i2, doc: e10 }) }) });
    if (l2) {
      let n3 = el2 && l2 && !H2, s3 = ee2 && l2 && !H2, o3 = U2 && l2 && !H2, a3 = s3 || n3 || o3;
      return (0, t.jsx)(te, { children: (0, t.jsxs)(c.f, { children: [(0, t.jsx)(y.f, { file: i2, doc: e10 }), a3 && (0, t.jsx)(d.f, {}), s3 && (0, t.jsx)(e0, { editor: Z2 }), n3 && (0, t.jsx)(eE, {}), o3 && (0, t.jsx)(K, { toggleCommentsPanel: r2 })] }) });
    }
    let ep2 = L2 && !B2 && !i2.archived, ex2 = { id: i2.id, title: i2.title, archived: i2.archived, workspaceId: i2.workspace?.id };
    if (ep2) return (0, t.jsx)(u.f, { zIndex: "popover", maxH: "100vh", minW: "280px", maxW: "360px", overflow: "auto", children: (0, t.jsxs)(c.f, { children: [(0, A.l)(i2?.site) ? (0, t.jsx)(ek, { doc: e10, file: i2 }) : (0, t.jsx)(y.f, { file: i2, doc: e10 }), (ei2 || N2 && F2) && (0, t.jsx)(d.f, {}), ei2 && !o2 && (0, t.jsx)(b.f, { file: i2, disabledMessage: J2, isViewer: true }), (0, t.jsx)(ez, { file: i2 }), !o2 && (0, t.jsx)(e4, { canEdit: false }), ei2 && o2 && (0, t.jsx)(eD, { doc: e10, file: i2, disabledMessage: Q2 }), N2 && F2 && (0, t.jsx)(eg, {}), o2 && (0, t.jsx)(R.c, { file: ex2, canManage: G2 })] }) });
    let ej2 = (0, A.l)(i2?.site) ? (0, t.jsx)(f.O, { id: "gKmuNS" }) : void 0, eb2 = i2.archived ? (0, t.jsxs)(c.f, { children: [(0, A.l)(i2?.site) ? (0, t.jsx)(ek, { file: i2, doc: e10 }) : (0, t.jsx)(y.f, { file: i2, doc: e10 }), B2 && (0, t.jsx)(eG, { doc: e10, file: i2 }), F2 && (0, t.jsx)(eg, {}), et2 && (0, t.jsx)($, { file: i2, doc: e10, mode: G2 ? "full" : "personal" }), G2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(d.f, {}), (0, t.jsx)(j.f, { doc: e10, file: i2 })] })] }) : null;
    return (0, t.jsx)(u.f, { zIndex: "popover", maxH: "100vh", minW: "280px", maxW: "360px", overflow: "auto", children: eb2 ?? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(c.f, { children: [(0, A.l)(i2?.site) ? (0, t.jsx)(ek, { doc: e10, file: i2 }) : (0, t.jsx)(y.f, { file: i2, doc: e10 }), B2 && (0, t.jsx)(em, {}), (0, t.jsx)(d.f, {}), ee2 && (0, t.jsx)(e0, { editor: Z2 }), (0, t.jsx)(v.f, { file: i2, onFavoritedChange: eh2 }), (0, t.jsx)(C.f, { file: i2 }), B2 && (0, t.jsx)(eG, { doc: e10, file: i2 }), i2.site && (0, t.jsx)(X, { editorWrapperEl: n2, scrollingParentSelector: s2 }), (0, t.jsx)(eJ, { file: i2 }), V2 && !Y2 && (0, t.jsx)(eY, {}), el2 && (0, t.jsx)(eE, {}), F2 && (0, t.jsx)(eg, {}), es2 && (0, t.jsx)(e6, {}), eo2 && (0, t.jsx)(ec, { editor: Z2 })] }), (0, t.jsxs)(c.f, { children: [(0, t.jsx)(d.f, {}), U2 && (0, t.jsx)(K, { toggleCommentsPanel: r2 }), et2 && (0, t.jsx)($, { file: i2, doc: e10, mode: G2 ? "full" : "personal" }), G2 && !o2 && (0, t.jsx)(eU, { label: ej2 }), ei2 && !o2 && (0, t.jsx)(b.f, { file: i2, disabledMessage: J2 }), ei2 && (0, t.jsx)(ez, { file: i2 }), ea2 && (0, t.jsx)(e_, { doc: e10, disabledMessage: J2 }), ei2 && !o2 && (0, t.jsx)(e4, { canEdit: B2 }), (!o2 || ei2) && (0, t.jsx)(eD, { doc: e10, file: i2, disabledMessage: Q2 ?? J2 }), G2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(d.f, {}), (0, t.jsx)(j.f, { doc: e10, file: i2 })] }), o2 && (0, t.jsx)(R.c, { file: ex2, canManage: G2 })] })] }) });
  }, te = ({ children: e10 }) => (0, t.jsxs)(u.f, { zIndex: "popover", maxH: "100vh", minW: "280px", maxW: "360px", overflow: "auto", children: [(0, t.jsx)(k.f, { description: (0, t.jsx)(f.O, { id: "0CAvhs" }), isInOfflineMode: true, maxWidth: "300px" }), e10] });
  e.s(["f", 0, ({ doc: e10, file: d2, toggleCommentsPanel: c2, editorWrapperEl: u2, scrollingParentSelector: f2 }) => (0, t.jsxs)(i.k, { placement: "bottom-end", "data-testid": "doc-toolbar-menu", modifiers: [{ name: "flip", enabled: true, options: { fallbackPlacements: ["left"] } }], children: [(0, t.jsx)(r.f, { as: l.n, icon: (0, t.jsx)(o.f, { icon: s.RN }), onMouseDown: a.E, "data-testid": "doc-toolbar-menu-button" }), (0, t.jsx)(n.f, { children: e10 && d2 && (0, t.jsx)(e9, { file: d2, doc: e10, toggleCommentsPanel: c2, scrollingParentSelector: f2, editorWrapperEl: u2 }) })] })], 979659);
  var tt = e.i(335799), ti = e.i(613616), tr = e.i(918228), tn = e.i(575084), ts = e.i(854097), to = e.i(995938), tl = e.i(40317), ta = e.i(531768), td = e.i(743373), tc = e.i(402818), tu = e.i(775493), tf = e.i(704077), th = e.i(112010), tp = e.i(588183), tg = e.i(75495), tm = e.i(575329), tx = e.i(751827), tj = e.i(707065), tb = e.i(203828), tv = e.i(219279), ty = e.i(325059), tw = e.i(103104), tC = e.i(576897);
  let tS = ({ isOpen: e10, onClose: i2, accessLinkUrl: r2, onPlayClick: n2 }) => {
    let s2 = (0, ty.i)(), { user: l2 } = (0, W.G)(), { replace: a2 } = (0, tb.useRouter)(), d2 = { followOnStart: true, followingId: l2?.id }, [c2] = (0, p.useState)(d2), u2 = (0, tC.F)(r2, c2), { user: g2, color: m2 } = (0, W.G)(), x2 = (0, O.g)(ef.o), j2 = (0, ts.l)(x2)?.permission, b2 = tj.q`
    0% { transform: scale(1.0); filter: brightness(1.0);  }
    3% { transform: scale(1.0); filter: brightness(1.0);  }
    8% {  transform: scale(0.90); filter: brightness(1.30);  }
    18% { transform: scale(1.05); filter: brightness(1.0); }
    30% { transform: scale(1.0); filter: brightness(1.0); }
  `, v2 = `${b2} 2s infinite ease-out`;
    return (0, t.jsx)(eo.f, { isDark: false, children: (0, t.jsxs)(tu.n, { isOpen: e10, onClose: i2, size: "lg", children: [(0, t.jsx)(tx.f, {}), (0, t.jsxs)(tp.f, { children: [(0, t.jsx)(tm.f, { children: (0, t.jsx)(f.O, { id: "88XnIQ" }) }), (0, t.jsx)(th.f, {}), (0, t.jsx)(tc.f, {}), (0, t.jsx)(tf.f, { pt: "6", children: (0, t.jsxs)(tr.f, { spacing: "4", children: [(0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "oYTLJe", values: { 0: ((e11) => {
      switch (e11) {
        case "edit":
          return h.X._({ id: "UZN1cZ" });
        case "comment":
          return h.X._({ id: "jFTs0A" });
        case "view":
          return h.X._({ id: "Ya6CJ0" });
        default:
          return h.X._({ id: "Txd1qM" });
      }
    })(j2), GAMMA_ARTIFACT_PROPER_NOUN: tw.rS }, components: { 0: (0, t.jsx)(ej.f, { as: "span", fontWeight: "bold", borderBottom: "1px dashed", borderColor: "gray.400", display: "inline-block" }), 1: (0, t.jsx)(ey.f, { label: h.X._({ id: "8LnpqL" }), placement: "top" }) } }) }), (0, t.jsx)(ex.f, { mb: "2", children: (0, t.jsx)(tv.f, { url: u2, variant: "solid", paddingLeft: s2 ? 20 : void 0 }) }), (0, t.jsxs)(tl.f, { children: [(0, t.jsx)(ta.f, {}), (0, t.jsxs)(J.f, { flexBasis: "100%", alignItems: "top", children: [(0, t.jsx)(ej.f, { fontSize: "sm", width: "100%", children: (0, t.jsx)(f.O, { id: "EApNIe" }) }), (0, t.jsxs)(ex.f, { position: "relative", textShadow: "sm", children: [(0, t.jsx)(td.E, { animation: v2, name: g2?.displayName, src: g2?.profileImageUrl, size: "md", border: `solid 3px ${m2.value}`, shadow: "lg" }), (0, t.jsx)(ex.f, { position: "absolute", top: "1.75rem", left: "1.75rem", outline: "0 0 2px rgba(255,255,255,1.0)", sx: { path: { stroke: "white", strokeWidth: 48 } }, color: "black", children: (0, t.jsx)(o.f, { icon: tn.Ra, fixedWidth: true }) })] })] })] })] }) }), (0, t.jsx)(tg.f, { children: (0, t.jsxs)(tt.f, { children: [(0, t.jsx)(Y.f, { variant: "ghost", colorScheme: "gray", onClick: () => {
      i2();
    }, children: (0, t.jsx)(f.O, { id: "DPfwMq" }) }), (0, t.jsx)(Y.f, { variant: "solid", onClick: () => {
      i2(), n2(), a2(u2, u2, { shallow: true });
    }, leftIcon: (0, t.jsx)(o.f, { icon: tn.MP }), children: (0, t.jsx)(f.O, { id: "tbDuNX" }) })] }) })] })] }) });
  };
  e.s(["f", 0, ({ file: e10, docEditorType: g2, isCollaborativeEditor: j2, enterSlideView: b2, exitSlideView: v2, handlePresentViewClick: y2, setExitedFullscreenByClick: C2, isFullscreen: S2, enterFullscreen: k2, exitFullscreen: E2, shouldHide: I2 }) => {
    var _2;
    let A2, R2, T2, M2, { onOpen: z2, onClose: F2, isOpen: X2 } = (0, B.f)({ id: "meetModal" }), { user: U2 } = (0, W.G)(), G2 = (0, O.g)(P.C9), H2 = (0, O.g)(P.CM), V2 = (0, p.useRef)(G2), { presentAction: $2, secondaryPresentAction: K2 } = (_2 = g2, A2 = (0, x.S)("docPreview"), R2 = _2 === to.z.COLLABORATIVE && A2, T2 = (0, O.g)(P.Pq).presentAction, R2 || "preview" !== T2 || (T2 = "present"), M2 = "present" === T2 ? "preview" : "present", { presentAction: T2, secondaryPresentAction: M2 }), q2 = (0, x.S)("docPreview");
    (0, p.useEffect)(() => {
      V2.current = G2;
    }, [G2]);
    let { shortcutLabel: J2, shortcutIcon: Q2, shortcutKeys: Y2, buttonLabel: Z2 } = (0, L.f)($2, S2)[G2], ee2 = (0, ts.l)(e10), et2 = ee2?.url, ei2 = !!ee2?.permission, er2 = (0, w.f)("comment", e10), en2 = (0, w.f)("manage", e10), es2 = j2 && U2 && et2 && en2, eo2 = G2 === D.f.SLIDE_VIEW, el2 = G2 === D.f.DOC_VIEW, ea2 = er2 && g2 !== to.z.PUBLIC_NON_COLLABORATIVE, { isInOfflineMode: ed2 } = (0, m.f)(), ec2 = (0, x.S)("presentFullScreen"), eu2 = ["present" === K2 && el2 && (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Ng, fixedWidth: true }), onClick: () => b2({ fullscreen: ec2, presentAction: "present" }), isDisabled: ed2, children: (0, t.jsxs)(tr.f, { spacing: "0", children: [(0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "hXFTMR" }) }), (0, t.jsx)(ej.f, { fontSize: "sm", color: "gray.600", children: "slide" === H2 ? (0, t.jsx)(f.O, { id: "BrDU9G" }) : (0, t.jsx)(f.O, { id: "C0iQG5" }) })] }) }, "other_ways_to_share_present"), "preview" === K2 && el2 && q2 && (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Tt, fixedWidth: true }), onClick: () => b2({ fullscreen: ec2, presentAction: "preview" }), children: (0, t.jsxs)(tr.f, { spacing: "0", children: [(0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "t7wjm2" }) }), (0, t.jsx)(ej.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(f.O, { id: "oVzEKG" }) })] }) }, "other_ways_to_share_preview"), es2 && (0, t.jsxs)(p.default.Fragment, { children: [(0, t.jsx)(ey.f, { isDisabled: ei2, label: (0, t.jsx)(f.O, { id: "zk6wKo" }), children: (0, t.jsx)(ex.f, { children: (0, t.jsx)(N.f, { onClick: () => {
      ee2?.permission && z2();
    }, isDisabled: !ei2 || ed2, icon: (0, t.jsx)(o.f, { icon: s.Yo, fixedWidth: true }), children: (0, t.jsxs)(tr.f, { spacing: "0", children: [(0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "myjBJy" }) }), (0, t.jsx)(ej.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(f.O, { id: "svQKXy" }) })] }) }) }) }), (0, t.jsx)(tS, { isOpen: X2, onClose: F2, accessLinkUrl: et2, onPlayClick: () => {
      b2({ fullscreen: false, presentAction: $2 });
    } })] }, "other_ways_to_share_meet_link")].filter(Boolean);
    return (0, t.jsxs)(ti.f, { display: I2 ? "none" : "flex", children: [(0, t.jsxs)(tt.f, { isAttached: true, size: "sm", "data-guider-highlight": "present-button-group", "data-editor-mode": eo2 ? "slide" : "doc", children: [(0, t.jsx)(ey.f, { closeOnMouseDown: false, closeOnClick: false, label: J2, shortcut: Y2, children: (0, t.jsx)(l.B, { fontWeight: "normal", size: "sm", variant: "solid", onClick: () => {
      el2 ? b2({ fullscreen: ec2, presentAction: $2 }) : v2();
    }, onMouseDown: a.E, icon: (0, t.jsx)(o.f, { icon: Q2 }), "data-present-button": true, children: Z2 }) }), (0, t.jsxs)(i.k, { children: [(0, t.jsx)(r.f, { variant: "solid", as: l.n, icon: (0, t.jsx)(o.f, { icon: s.dH }) }), (0, t.jsx)(n.f, { children: (0, t.jsxs)(u.f, { zIndex: "popover", children: [el2 && (0, t.jsxs)(c.f, { title: "present" === $2 ? h.X._({ id: "tbDuNX" }) : h.X._({ id: "Mn9aLv" }), children: [(0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.y0, fixedWidth: true }), command: (0, eZ.e)("Mod+Enter"), onClick: () => b2({ fullscreen: false, presentAction: $2 }), children: (0, t.jsx)(f.O, { id: "LRFe2O" }) }), (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.qY, fixedWidth: true }), command: (0, eZ.e)("Mod+Shift+Enter"), onClick: () => b2({ fullscreen: true, presentAction: $2 }), children: (0, t.jsx)(f.O, { id: "OwIqiD" }) }), ea2 && (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Tt, fixedWidth: true }), onClick: y2, isDisabled: ed2, children: (0, t.jsxs)(tr.f, { spacing: "0", children: [(0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "T-GUKl" }) }), (0, t.jsx)(ej.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(f.O, { id: "-1Gkho" }) })] }) })] }), eo2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: tn.Qy, fixedWidth: true }), command: S2 ? (0, eZ.e)("Mod+x") : (0, eZ.e)("Esc"), onClick: v2, children: S2 ? (0, t.jsx)(f.O, { id: "j90mQF" }) : (0, t.jsx)(f.O, { id: "IkakN2" }) }), (ea2 || es2) && (0, t.jsx)(d.f, {}), ea2 && (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Tt, fixedWidth: true }), onClick: y2, children: (0, t.jsxs)(tr.f, { spacing: "0", children: [(0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "T-GUKl" }) }), (0, t.jsx)(ej.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(f.O, { id: "-1Gkho" }) })] }) })] }), eu2.length > 0 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(d.f, {}), (0, t.jsx)(c.f, { title: h.X._({ id: "-w9NSz" }), children: eu2 })] })] }) })] })] }), eo2 && (0, t.jsx)(ti.f, { ms: 2, children: (0, t.jsx)(ey.f, { label: S2 ? (0, t.jsx)(f.O, { id: "IkOhTI" }) : (0, t.jsx)(f.O, { id: "q8ARHN" }), children: (0, t.jsx)(l.n, { "aria-label": S2 ? h.X._({ id: "IkOhTI" }) : h.X._({ id: "q8ARHN" }), icon: (0, t.jsx)(o.f, { icon: S2 ? s.iK : s.CG }), onClick: S2 ? () => {
      C2(true), E2();
    } : k2 }) }) })] });
  }], 298460);
  var tk = e.i(654656);
  e.i(989619);
  var tO = e.i(84760), tE = e.i(264441);
  let tI = ({ domain: e10, isLive: i2, site: r2, file: n2, docId: l2 }) => {
    let a2 = (0, A.O)({ file: n2, docId: l2 }), d2 = (0, p.useMemo)(() => ((e11) => {
      switch (e11) {
        case eH.B$.Pending:
          return { icon: s.UM, label: h.X._({ id: "JKsafh" }) };
        case eH.B$.Verified:
          return { icon: s.Ld, label: h.X._({ id: "DKrUGB" }) };
        case eH.B$.Failed:
          return { icon: s.Iu, label: h.X._({ id: "ojSx8e" }) };
      }
    })(e10.status), [e10.status]);
    return r2 && l2 ? (0, t.jsxs)(J.f, { color: "gray.500", pointerEvents: "none", justifyContent: "flex-start", w: "full", children: [(0, t.jsx)(ey.f, { label: d2.label, placement: "left", children: (0, t.jsx)(ev.f, { variant: "ghost", size: "xs", mx: -1, me: -2, color: "gray.500", "aria-label": d2.label, _hover: { bg: "transparent" }, _active: { bg: "transparent" }, children: (0, t.jsx)(o.f, { icon: d2.icon, size: "xs", pointerEvents: "auto", fixedWidth: true, spin: e10.status === eH.B$.Pending }) }) }), (0, t.jsx)(ey.f, { label: e10.name, placement: "top", openDelay: 500, closeOnClick: false, children: (0, t.jsx)(ex.f, { fontSize: "xs", pointerEvents: "auto", children: t_(e10.name, 33) }) }), i2 && e10.status === eH.B$.Verified && (0, t.jsx)(eC, { site: r2, path: (0, A.b)(a2), domain: e10 })] }) : null;
  }, t_ = (e10, t2) => {
    if (e10.length <= t2) return e10;
    let i2 = e10.replace(/^https?:\/\//, "").split("."), r2 = i2.slice(-2).join("."), n2 = i2.slice(0, -2).join("."), s2 = t2 - r2.length - 3;
    if (s2 <= 0) return r2;
    let o2 = n2.slice(0, s2);
    return `${o2}...${r2}`;
  }, tA = ({ onClick: e10, doc: i2, file: r2, isLive: n2 }) => {
    let l2 = r2?.site, a2 = (0, A.T)(l2?.domains) ?? [], d2 = n2 ? (0, t.jsx)(f.O, { id: "3TQHDg", values: { 0: a2.length } }) : (0, t.jsx)(f.O, { id: "1EeNDU" });
    return (0, t.jsxs)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Iw, fixedWidth: true }), onClick: e10, alignItems: "baseline", children: [d2, l2 && i2?.id && a2.map((e11) => (0, t.jsx)(tI, { domain: e11, isLive: n2, site: l2, file: r2, docId: i2.id }, e11.id))] });
  };
  e.s(["f", 0, ({ doc: e10, file: g2 }) => {
    let { replace: x2 } = (0, tb.useRouter)(), { isInOfflineMode: j2 } = (0, m.f)(), b2 = (0, w.f)("manage", g2), v2 = (0, O.g)(_.Q), y2 = e10?.id, C2 = (0, A.O)({ docId: y2, file: g2 }), { publishDoc: k2, publishSite: E2, isPublishing: I2 } = (0, tO.f)({ doc: e10, site: v2, path: C2 }), { statusText: R2, statusIcon: T2, statusColor: P2, lastPublishedTime: D2, needsPublish: M2, publishEnabled: W2 } = (0, tE.f)(g2, I2), z2 = v2 && e10 && g2 && (0, A.t)(e10, g2), L2 = (0, p.useCallback)(() => {
      y2 && x2((0, tC.K)({ docId: y2, preview: true }), void 0, { shallow: true });
    }, [y2, x2]);
    if (!v2) return null;
    let F2 = (0, S.O)("custom_domains");
    return (0, t.jsx)(ti.f, { children: (0, t.jsxs)(tt.f, { isAttached: true, size: "sm", children: [(0, t.jsx)(ey.f, { closeOnMouseDown: false, closeOnClick: false, isDisabled: !W2, label: M2 && !I2 ? (0, t.jsxs)(tr.f, { children: [R2, (0, t.jsx)(ej.f, { color: "gray.400", children: (0, t.jsx)(f.O, { id: "FmP7uY" }) })] }) : (0, t.jsx)(f.O, { id: "o-bOqE" }), children: (0, t.jsx)(l.B, { fontWeight: "normal", size: "sm", variant: "solid", onClick: E2, onMouseDown: a.E, isDisabled: !W2 || j2, isLoading: I2, icon: M2 ? (0, t.jsx)(o.f, { icon: s.Iw }) : (0, t.jsx)(o.f, { icon: s.Ld }), "data-publish-button": true, children: M2 ? (0, t.jsx)(f.O, { id: "EEYbdt" }) : (0, t.jsx)(f.O, { id: "u3wRF-" }) }) }), (0, t.jsxs)(i.k, { children: [(0, t.jsx)(r.f, { variant: "solid", as: l.n, isDisabled: !W2 || j2, icon: (0, t.jsx)(o.f, { icon: s.dH }) }), (0, t.jsx)(n.f, { children: (0, t.jsxs)(u.f, { zIndex: "popover", minW: "320px", maxW: "360px", children: [(0, t.jsx)(c.f, { children: (0, t.jsxs)(tk.f, { alignItems: "flex-start", children: [(0, t.jsxs)(J.f, { px: 3, pt: 2, alignItems: "center", color: P2, children: [T2 && (0, t.jsx)(ex.f, { marginEnd: 1.5, display: "inline-flex", children: T2 }), (0, t.jsx)(ex.f, { children: (0, t.jsx)(ej.f, { fontWeight: "semibold", children: R2 }) })] }), D2 && g2?.site && (0, t.jsxs)(J.f, { pb: 2, mt: -1, children: [(0, t.jsx)(Q.f, { marginEnd: 2, px: 3, w: 13 }), (0, t.jsx)(ej.f, { fontSize: "xs", color: "gray.500", children: z2 ? D2 : (0, t.jsx)(f.O, { id: "0bSVwO" }) })] })] }) }), b2 && e10 && g2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(d.f, {}), (0, t.jsxs)(c.f, { title: h.X._({ id: "1EeNDU" }), children: [(0, t.jsx)(tA, { onClick: E2, doc: e10, file: g2, isLive: !!z2 }), (0, t.jsx)(eU, { label: (0, t.jsx)(f.O, { id: "A_QS9E" }), showUpsellBadge: !F2, settingsTab: "domains" })] })] }), (0, t.jsx)(d.f, {}), (0, t.jsx)(c.f, { title: h.X._({ id: "Pf2dn_" }), children: (0, t.jsx)(N.f, { icon: (0, t.jsx)(o.f, { icon: s.Bv, fixedWidth: true }), onClick: k2, alignItems: "baseline", children: (0, t.jsx)(f.O, { id: "szmTdw" }) }) }), (0, t.jsx)(d.f, {}), (0, t.jsx)(c.f, { title: h.X._({ id: "rdUucN" }), children: (0, t.jsx)(ey.f, { label: (0, t.jsx)(f.O, { id: "aChIoL" }), children: (0, t.jsx)(ex.f, { children: (0, t.jsx)(N.f, { onClick: L2, icon: (0, t.jsx)(o.f, { icon: tn.yf, fixedWidth: true }), alignItems: "baseline", children: (0, t.jsx)(tr.f, { spacing: "0", children: (0, t.jsx)(ej.f, { children: (0, t.jsx)(f.O, { id: "Klm31l" }) }) }) }) }) }) })] }) })] })] }) });
  }], 368886);
  var tR = e.i(101904);
  e.i(936221);
  let tT = ({ spotlightingByBlock: e10 }) => {
    let { editor: i2 } = (0, z.U)(), r2 = (0, p.useCallback)(() => {
      let t2 = e10 ? "turnOffSpotlight" : "spotlightNextBlock";
      (0, tR.Q)({ name: t2 }) || i2?.commands[t2]();
    }, [i2, e10]);
    return (0, t.jsx)(ti.f, { children: (0, t.jsx)(ey.f, { closeOnMouseDown: false, closeOnClick: false, shortcut: "S", label: e10 ? (0, t.jsx)(f.O, { id: "CzYGrQ" }) : (0, t.jsx)(f.O, { id: "X1FNEK" }), children: (0, t.jsx)(l.B, { isSelected: e10, onClick: (e11) => {
      r2(), e11.target.blur();
    }, icon: (0, t.jsx)(o.f, { icon: s.UI }), children: (0, t.jsx)(f.O, { id: "k04a2t" }) }) }) });
  };
}, 280589, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), r = e.i(887527);
  e.i(828525);
  var n = e.i(896620), s = e.i(358280), o = e.i(203828), l = e.i(191788), a = e.i(577754), d = e.i(430976), c = e.i(606004), u = e.i(749e3), f = e.i(159859), h = e.i(103104), p = e.i(47735);
  e.i(734710);
  var g = e.i(78387), m = e.i(468738), x = e.i(989568), j = e.i(161949), b = e.i(854097), v = e.i(681151), y = e.i(465836), w = e.i(406112), C = e.i(326384), S = e.i(49202);
  e.i(615835);
  var k = e.i(25747);
  e.i(910287);
  var O = e.i(88279), E = e.i(256266), I = e.i(820555), _ = e.i(261442), A = e.i(191261);
  e.s(["f", 0, ({ doc: e2, file: R, showButton: T = true }) => {
    let { isOpen: P, onClose: D, onOpen: M } = (0, p.f)({ id: "analyticsModalDisclosure" }), { isSharePanelOpen: W, onSharePanelOpen: z, onSharePanelClose: N } = (() => {
      let { isOpen: e3, onOpen: t2, onClose: i2 } = (0, w.f)({ id: "sharePanelDisclosure" });
      return { isSharePanelOpen: e3, onSharePanelOpen: t2, onSharePanelClose: i2 };
    })(), [L, F] = (0, l.useState)({ screen: "main" }), { isInOfflineMode: X } = (0, c.f)(), { user: U, currentWorkspace: B } = (0, k.G)(), { editor: G } = (0, O.U)(), { canView: H, canOpenSharePanel: V } = (0, y.f)(R), $ = (0, u.f)("manage", R), K = (0, m.T)(), { query: q } = (0, o.useRouter)();
    (0, f.R)("showAnalytics");
    let J = (0, l.useCallback)((t2, i2 = "main") => {
      let r2 = !W;
      F({ screen: i2 }), z(), r2 && (0, x.B)({ fileId: R?.id, docId: e2?.id, source: t2, panel: i2 });
    }, [W, z, R?.id, e2?.id]);
    (0, l.useEffect)(() => {
      let e3 = ({ view: e4, source: t3 }) => {
        J(t3, "export" === e4 ? "export" : "main");
      }, t2 = A.f.on("openSharePanel", e3), i2 = S.T.on(S.X.OPEN_SHARE_PANEL, e3);
      return () => {
        t2(), i2();
      };
    }, [J]);
    let Q = (0, l.useCallback)(() => {
      F({ screen: "main" }), N();
    }, [N]), Y = (0, l.useCallback)(() => {
      K?.track(g.o.DOC_ANALYTICS_VIEWED, { docId: e2?.id, source: "true" === q.showAnalytics ? "query_param" : "share_panel", type: $ ? "full" : "personal", device: (0, E.R)() }), M();
    }, [K, q, $, e2?.id, M]), Z = !!R?.site;
    if ((0, l.useEffect)(() => {
      Z || "true" !== q.showAnalytics || Y();
    }, [q, Z, Y]), !H || !U || !e2) return null;
    let ee = (0, C.z)(R, U), et = ee ? (0, C.W)()[ee] : null, ei = (0, b.K)(R, B);
    if (null === et) return console.error("[SharePanel] Unknown VisibilityValue for doc", e2), null;
    let er = (0, E.r)() || (0, I.Q)();
    return (0, t.jsxs)(t.Fragment, { children: [T && V && (0, t.jsx)(n.f, { label: (0, t.jsxs)(t.Fragment, { children: [ei && (0, t.jsx)(r.f, { fontWeight: "bold", children: (0, t.jsx)(s.O, { id: "OS9x6e", values: { GAMMA_ARTIFACT_PROPER_NOUN: h.rS } }) }), et.title(R?.workspace?.name) ? (0, t.jsx)(r.f, { children: et.title(R?.workspace?.name) }) : null, (0, t.jsx)(r.f, { fontSize: "xs", children: et.subtitle ? et.subtitle() : "" })] }), children: (0, t.jsx)("span", { children: (0, t.jsx)(a.B, { "data-guider-highlight": "share-button", onMouseDown: _.E, icon: (0, t.jsx)(i.f, { children: (0, t.jsx)(v.f, { visibility: et, isFromOtherOrg: ei }) }), isDisabled: X, onClick: () => J("toolbarShare"), children: (0, t.jsx)(s.O, { id: "Z8lGw6" }) }) }) }), er && (0, t.jsx)(j.f, { isSharePanelOpen: W, closeIfReady: Q, screenRequest: L, doc: e2, file: R, editor: G }), P && R && (0, t.jsx)(d.f, { doc: e2, file: R, onSharePanelOpen: z, onAnalyticsPanelClose: D, isAnalyticsPanelOpen: P, mode: $ ? "full" : "personal" })] });
  }], 280589);
}, 185643, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(358280), n = e.i(191788), s = e.i(103104);
  e.i(734710);
  var o = e.i(78387), l = e.i(468738);
  e.i(910287);
  var a = e.i(88279);
  e.s(["f", 0, () => {
    let { docId: e2 } = (0, a.U)(), d = (0, l.T)(), c = (0, n.useCallback)(() => {
      d?.track(o.o.SHARED_PAGE_HEADER_CTA_CLICK, { doc_id: e2 }), window.open("/signup?utm_source=gamma&utm_content=shared_doc_header", "_blank");
    }, [d, e2]);
    return (0, t.jsx)(i.f, { size: "sm", variant: "outline", colorScheme: "blue", fontWeight: "normal", onClick: c, children: (0, t.jsx)(r.O, { id: "5CmaEH", values: { GAMMA_PROPER_NOUN: s.Wk } }) });
  }]);
}, 695368, 824335, (e) => {
  "use strict";
  e.s(["f", () => tl], 695368);
  var t = e.i(391398), i = e.i(613616), r = e.i(555145), n = e.i(918228), s = e.i(243521), o = e.i(865080);
  e.i(828525);
  var l = e.i(876533), a = e.i(203828), d = e.i(191788), c = e.i(9072), u = e.i(248606);
  e.i(144786);
  var f = e.i(849187), h = e.i(749e3), p = e.i(82050);
  e.i(726469);
  var g = e.i(63884), m = e.i(180939), x = e.i(853361), j = e.i(418755), b = e.i(369457), v = e.i(465836), y = e.i(692594), w = e.i(349324), C = e.i(609589), S = e.i(976403), k = e.i(237775), O = e.i(671111), E = e.i(218945), I = e.i(190872), _ = e.i(685439), A = e.i(428624), R = e.i(785580), T = e.i(551880);
  e.i(615835);
  var P = e.i(994633), D = e.i(25747), M = e.i(35585), W = e.i(995938);
  e.i(910287);
  var z = e.i(88279), N = e.i(188407), L = e.i(256266), F = e.i(208858), X = e.i(214064), U = e.i(731229), B = e.i(591420), G = e.i(156918), H = e.i(559454), V = e.i(979659), $ = e.i(298460), K = e.i(368886), q = e.i(89476), J = e.i(185643), Q = e.i(428683), Y = e.i(969641), Z = e.i(335799), ee = e.i(344233), et = e.i(721455), ei = e.i(148318), er = e.i(285042), en = e.i(704273), es = e.i(935020), eo = e.i(887527), el = e.i(620020), ea = e.i(550530), ed = e.i(524473), ec = e.i(541075), eu = e.i(896620), ef = e.i(315261), eh = e.i(358280), ep = e.i(408122), eg = e.i(706225), em = e.i(199141);
  e.i(185340);
  var ex = e.i(976154), ej = e.i(565651), eb = e.i(256111), ev = e.i(19408), ey = e.i(48142), ew = e.i(103104), eC = e.i(377364), eS = e.i(29215), ek = e.i(370379), eO = e.i(306841), eE = e.i(891494), eI = e.i(45646), e_ = e.i(882255), eA = e.i(654949), eR = e.i(50034), eT = e.i(886724);
  let eP = ({ fileId: e10, fileTitle: i2, buttonVariant: r2 = "plain", buttonSize: s2 = "md" }) => {
    let o2 = (0, el.f)();
    if (e10) return (0, t.jsxs)(eO.f, { placement: "top", children: [(0, t.jsx)(eR.f, { children: (0, t.jsx)(Y.f, { variant: r2, size: s2, leftIcon: (0, t.jsx)(ec.f, { icon: ed.dL, fixedWidth: true }), children: (0, t.jsx)(eh.O, { id: "OZtEcz" }) }) }), (0, t.jsx)(es.f, { children: (0, t.jsxs)(e_.f, { children: [(0, t.jsx)(eI.f, { borderRadius: "full" }), (0, t.jsx)(eA.f, { children: (0, t.jsx)(eo.f, { fontWeight: "semibold", children: (0, t.jsx)(eh.O, { id: "WYZC_l" }) }) }), (0, t.jsx)(eE.f, { p: "3", children: (0, t.jsxs)(n.f, { spacing: "3", children: [(0, t.jsx)(eo.f, { fontSize: "sm", children: (0, t.jsx)(eh.O, { id: "_oqjkU", values: { TEMPLATE_API_KEY_PROPER_NOUN: ew.e4, GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: ew.H0 }, components: { 0: (0, t.jsx)(ek.f, { colorScheme: "gray", variant: "subtle" }), 1: (0, t.jsx)(Y.f, { as: "a", size: "sm", display: "inline", href: "https://developers.gamma.app/docs/create-from-template-parameters-explained", variant: "link", fontWeight: "bold", rightIcon: (0, t.jsx)(eS.f, {}), iconSpacing: 1, whiteSpace: "break-spaces", target: "_blank" }) } }) }), (0, t.jsx)(eT.f, { value: e10, buttonLabel: (0, t.jsx)(eh.O, { id: "he3ygx" }), onCopyClick: () => {
      o2({ title: (0, t.jsx)(eh.O, { id: "RqUZ8E", values: { TEMPLATE_API_KEY_PROPER_NOUN: ew.e4, fileTitle: i2 }, components: { 0: (0, t.jsx)(ek.f, { colorScheme: "gray" }) } }), status: "success", duration: 3e3, isClosable: true, position: "top" });
    } })] }) })] }) })] });
  };
  var eD = e.i(700704), eM = e.i(716597), eW = e.i(40317), ez = e.i(404529), eN = e.i(406112), eL = e.i(297391), eF = e.i(881231), eX = e.i(399177);
  let eU = (0, d.memo)(({ editor: e10, buttonVariant: i2 = "plain", buttonSize: r2 = "sm" }) => {
    let { isOpen: n2, onOpen: s2, onClose: l2, onToggle: a2 } = (0, eN.f)(), c2 = (0, d.useRef)(null), { settings: u2, styleReferenceKey: h2 } = (0, eX.f)(e10), p2 = (0, f.S)("deckStyledImages"), g2 = (0, j.g)(T.vN);
    return (0, o.f)({ ref: c2, enabled: n2, handler: (e11) => {
      e11.target.closest('[role="menu"]') || l2();
    } }), (0, t.jsxs)(eO.f, { placement: "bottom-start", closeOnBlur: false, isOpen: n2, onOpen: s2, onClose: l2, children: [(0, t.jsx)(eR.f, { children: (0, t.jsx)(Y.f, { variant: i2, size: r2, leftIcon: (0, t.jsx)(ec.f, { icon: ed.t$, fixedWidth: true }), onClick: a2, children: (0, t.jsx)(eh.O, { id: "pO5YI4" }) }) }), (0, t.jsx)(es.f, { children: (0, t.jsxs)(e_.f, { ref: c2, width: "400px", maxW: "90vw", children: [(0, t.jsx)(eI.f, { borderRadius: "full" }), (0, t.jsx)(eA.f, { children: (0, t.jsx)(eo.f, { fontWeight: "semibold", children: (0, t.jsx)(eh.O, { id: "pO5YI4" }) }) }), (0, t.jsxs)(eE.f, { p: 4, children: [(0, t.jsx)(eW.f, { variant: "subtle", colorScheme: "gray", mb: 4, borderRadius: "md", py: 2, fontSize: "xs", children: (0, t.jsx)(ez.f, { children: (0, t.jsx)(eh.O, { id: "qlZdKo" }) }) }), (0, t.jsx)(eF.f, { settings: u2, context: eL.Z.TEMPLATE_EDITOR, isDisabled: !g2, deckStyledMode: p2 ? { selectedStyleKey: h2, onStyleKeyChange: u2.artStyle.onStyleReferenceKeyChange, availableStyleKeys: void 0, onAvailableStyleKeysChange: () => {
    } } : void 0 })] })] }) })] });
  });
  eU.displayName = "TemplateImageSettingsButton";
  var eB = e.i(415348);
  let eG = ({ file: e10, docId: n2, docTitle: s2, previewUrl: o2, showUseTemplateButton: l2 = false, onUseTemplate: a2, isUseTemplateLoading: d2 = false, onEditACopy: c2, isEditCopyLoading: u2 = false, showSettingsButton: f2 = false, isTemplateSettingsPanelOpen: h2 = false, toggleTemplateSettingsPanel: p2 }) => {
    let g2 = e10?.id, x2 = (0, N.Z)({ base: "xs", md: "sm" }), j2 = (0, m.u)(), b2 = (0, m.P)(e10), { isOpen: v2, onOpen: y2, onClose: w2 } = (0, eN.f)({ id: "TemplateShareModal" }), C2 = false === j2 ? ep.X._({ id: "Cj4tLx" }) : void 0, S2 = e10?.site && !b2 ? ep.X._({ id: "jZRVGl" }) : void 0, k2 = C2 ?? S2, O2 = !!k2;
    return (0, t.jsxs)(i.f, { "data-id": "template-share-banner", role: "banner", "aria-live": "polite", position: "relative", w: "100%", h: eb.f, bg: "linear-gradient(to right, var(--chakra-colors-orange-100), var(--chakra-colors-pink-100))", borderBottomWidth: "1px", borderBottomColor: "pink.100", alignItems: "center", justifyContent: "center", px: 12, gap: 3, children: [f2 && p2 && (0, t.jsx)(Q.f, { position: { base: "static", md: "absolute" }, insetStart: { base: 0, md: 4 }, children: (0, t.jsx)(Y.f, { onClick: () => p2({ disableTransition: true }), size: { base: "xs", md: "sm" }, variant: h2 ? "plainSelected" : "plain", leftIcon: (0, t.jsx)(ec.f, { icon: ed.Vo }), "aria-pressed": h2, "data-testid": "toggle-template-settings", children: (0, t.jsx)(eh.O, { id: "Tz0i8g" }) }) }), (0, t.jsxs)(r.f, { spacing: 3, children: [(0, t.jsx)(eo.f, { fontSize: { base: "xs", md: "sm" }, fontWeight: "semibold", textAlign: "center", color: "blue.950", children: (0, t.jsx)(eh.O, { id: "9fEJPu" }) }), (0, t.jsx)(eu.f, { label: k2, placement: "top", children: (0, t.jsx)(Y.f, { variant: "solid", size: x2, onClick: O2 ? void 0 : y2, isDisabled: O2, leftIcon: (0, t.jsx)(ec.f, { icon: ed.$E }), children: (0, t.jsx)(eh.O, { id: "UfazlA" }) }) })] }), l2 && a2 && (0, t.jsx)(Q.f, { position: { base: "static", md: "absolute" }, insetEnd: { base: 0, md: 4 }, children: (0, t.jsxs)(Z.f, { isAttached: true, variant: "plain", size: x2, children: [(0, t.jsx)(Y.f, { onClick: a2, isLoading: d2, isDisabled: u2, borderInlineEndWidth: 0, borderInlineEndRadius: 0, size: x2, children: (0, t.jsx)(eh.O, { id: "QNtP5M" }) }), (0, t.jsxs)(et.k, { placement: "bottom-end", children: [(0, t.jsx)(ei.f, { as: ee.f, "aria-label": ep.X._({ id: "p8IUo6" }), icon: (0, t.jsx)(ec.f, { icon: ed.dH }), size: x2, isDisabled: d2 || u2 }), (0, t.jsx)(es.f, { children: (0, t.jsx)(en.f, { zIndex: "popover", children: (0, t.jsx)(er.f, { onClick: c2, icon: (0, t.jsx)(ec.f, { icon: ed.vf, fixedWidth: true }), children: (0, t.jsx)(eh.O, { id: "fjEwG9" }) }) }) })] })] }) }), v2 && n2 && (0, t.jsx)(eB.N, { isOpen: v2, onClose: w2, docPreview: { docId: n2, title: s2, fileId: g2, previewUrl: o2 }, isTemplateSource: true, isFromOtherWorkspace: true })] });
  }, eH = { bg: eD.f.bannerBg, borderColor: eD.f.border, textColor: "gray.900" }, eV = ({ isViewOnly: e10, showUseTemplateButton: r2 = false, showTemplateApiButton: n2 = false, docId: s2, docTitle: o2, file: l2, previewUrl: a2, editor: c2, isArchived: u2, showInstructionsButton: p2 = false, isTemplateSettingsPanelOpen: g2 = false, toggleTemplateSettingsPanel: m2 }) => {
    let x2 = l2?.id, { remixThis: b2, isLoading: v2 } = (0, em.f)(), y2 = (0, eg.f)(), w2 = (0, j.g)(T.VA), C2 = (0, eM.j)(), [S2, k2] = (0, d.useState)(false), O2 = (0, el.f)(), { currentWorkspace: E2 } = (0, D.G)(), I2 = (0, ey.E)(l2, E2?.id) && !!(s2 && x2), _2 = (0, N.Z)({ base: "xs", md: "sm" }), A2 = (0, d.useCallback)(async () => {
      if (!s2) return;
      let t10 = y2.enabled && w2 ? x2 : void 0, i2 = t10 ? null : window.open("", "_blank");
      try {
        if (t10) return void await y2.startFromTemplate({ fileId: t10, name: o2 ?? null, thumbnailUrl: a2 ?? null });
        let r3 = await b2({ templateDocId: s2, isRemixingFromTemplate: true, templateType: ex.dl.WorkspaceTemplate, forceFlushPendingEdits: !e10 });
        if (r3) {
          let e11 = `/remix/${r3.id}`;
          i2 ? i2.location.href = e11 : window.open(e11, "_blank");
        } else i2?.close();
      } catch {
        i2?.close(), O2({ title: ep.X._({ id: "4PKUCT" }), status: "error", duration: 4e3, position: "top", isClosable: true });
      }
    }, [s2, x2, o2, a2, y2, w2, e10, b2, O2]), R2 = (0, d.useCallback)(async () => {
      if (x2) {
        k2(true);
        try {
          await C2({ fileId: x2, fileTitle: o2, source: "workspace_template", newWindow: true });
        } finally {
          k2(false);
        }
      }
    }, [x2, o2, C2]), { bannerLabel: P2, tooltipLabel: M2 } = (0, d.useMemo)(() => e10 ? { bannerLabel: (0, t.jsx)(eh.O, { id: "K2mm7q" }), tooltipLabel: (0, t.jsx)(eh.O, { id: "iXqdVb" }) } : { bannerLabel: (0, t.jsx)(eh.O, { id: "mKzqTZ" }), tooltipLabel: (0, t.jsx)(eh.O, { id: "jS-rSi", values: { GAMMA_ARTIFACT_PROPER_NOUN_PLURAL: ew.H0 } }) }, [e10]), W2 = (0, f.S)("remixTemplatesShowImagePanel"), z2 = r2 && s2 && !u2, L2 = n2 && x2, F2 = (0, h.f)("edit", l2), { convert: X2, converting: U2, canConvert: B2 } = (0, ev.U)(x2, "editor_template_banner", { canEdit: F2 }), G2 = !!(X2 && !w2 && !u2);
    (0, ev.R)(x2, "editor_template_banner", G2 && !I2);
    let H2 = false === B2, V2 = true !== B2;
    return I2 ? (0, t.jsx)(eG, { file: l2, docId: s2, docTitle: o2, previewUrl: a2, showUseTemplateButton: !!z2, onUseTemplate: A2, isUseTemplateLoading: v2, onEditACopy: R2, isEditCopyLoading: S2, showSettingsButton: p2, isTemplateSettingsPanelOpen: g2, toggleTemplateSettingsPanel: m2 }) : (0, t.jsxs)(i.f, { "data-id": "template-warning-banner", role: "banner", "aria-live": "polite", position: "relative", w: "100%", h: eb.f, bg: eH.bg, justifyContent: { base: "space-between", md: "center" }, alignItems: "center", px: 2, borderBottomWidth: "1px", borderBottomColor: eH.borderColor, gap: 2, children: [p2 && m2 ? (0, t.jsx)(Q.f, { position: { base: "static", md: "absolute" }, insetStart: { base: 0, md: 4 }, children: (0, t.jsx)(Y.f, { onClick: () => m2({ disableTransition: true }), size: { base: "xs", md: "sm" }, variant: g2 ? "plainSelected" : "plain", leftIcon: (0, t.jsx)(ec.f, { icon: ed.Vo }), "aria-pressed": g2, "data-testid": "toggle-template-settings", children: (0, t.jsx)(eh.O, { id: "Tz0i8g" }) }) }) : !e10 && c2 && W2 && (0, t.jsx)(Q.f, { position: { base: "static", md: "absolute" }, insetStart: { base: 0, md: 4 }, children: (0, t.jsx)(eU, { editor: c2, buttonSize: { base: "xs", md: "sm" } }) }), (0, t.jsxs)(ea.b, { justify: "flex-start", align: "center", gap: 2, children: [(0, t.jsx)(ea.Z, { color: eH.textColor, children: (0, t.jsx)(ec.f, { icon: ed.j4, fixedWidth: true }) }), (0, t.jsx)(ea.Z, { children: (0, t.jsx)(eo.f, { color: eH.textColor, fontSize: { base: "xs", md: "sm" }, fontWeight: "semibold", children: P2 }) }), (0, t.jsx)(ea.Z, { children: (0, t.jsx)(ef.f, { color: eH.textColor, label: M2 }) })] }), (z2 || L2 || G2) && (0, t.jsxs)(Z.f, { position: { base: "static", md: "absolute" }, insetEnd: { base: 0, md: 4 }, children: [G2 && (0, t.jsx)(eC.f, { fileId: x2, labelFor: "template", source: "classicLabel", needsEdit: H2, children: (0, t.jsx)(eu.f, { label: ep.X._({ id: "GvtGjH", values: { GAMMA_PROPER_NOUN: ew.Wk, GAMMA_5_PROPER_NOUN: ew.xa } }), isDisabled: H2, children: (0, t.jsx)(ej.x, { variant: "plain", size: _2, onClick: V2 ? void 0 : X2 ?? void 0, isDisabled: V2, isLoading: U2, "data-testid": "template-banner-upgrade" }) }) }), z2 && (0, t.jsxs)(Z.f, { isAttached: true, variant: "plain", size: _2, children: [(0, t.jsx)(Y.f, { onClick: A2, isLoading: v2, isDisabled: S2, borderInlineEndWidth: 0, borderInlineEndRadius: 0, size: _2, children: (0, t.jsx)(eh.O, { id: "QNtP5M" }) }), (0, t.jsxs)(et.k, { placement: "bottom-end", children: [(0, t.jsx)(ei.f, { as: ee.f, "aria-label": ep.X._({ id: "p8IUo6" }), icon: (0, t.jsx)(ec.f, { icon: ed.dH }), size: _2, isDisabled: v2 || S2 }), (0, t.jsx)(es.f, { children: (0, t.jsx)(en.f, { zIndex: "popover", children: (0, t.jsx)(er.f, { onClick: R2, isDisabled: !x2, icon: (0, t.jsx)(ec.f, { icon: ed.vf, fixedWidth: true }), children: (0, t.jsx)(eh.O, { id: "fjEwG9" }) }) }) })] })] }), L2 && (0, t.jsx)(Q.f, { display: { base: "none", lg: "block" }, children: (0, t.jsx)(eP, { fileTitle: o2, fileId: x2, buttonSize: { base: "xs", md: "sm" } }) })] })] });
  };
  var e$ = e.i(395394), eK = e.i(717930), eq = e.i(826480), eJ = e.i(182895), eQ = e.i(259658), eY = e.i(864860), eZ = e.i(28561), e0 = e.i(422276);
  e.i(312434);
  var e1 = e.i(151345), e5 = e.i(328573);
  e.i(734710);
  var e8 = e.i(78387), e2 = e.i(468738), e4 = e.i(85547), e3 = e.i(977581), e7 = e.i(379457), e6 = e.i(975952);
  let e9 = [0.5, 0.8, 0.9, 1, 1.1, 1.2, 1.5, 2], te = (e10) => `${(100 * e10).toFixed(0)}%`, tt = () => {
    let e10 = (0, f.S)("presentZoom"), { editor: i2 } = (0, z.U)(), n2 = (0, e2.T)(), s2 = (0, e0.p)(), o2 = (0, j.g)(T.z2), l2 = (0, d.useCallback)((e11) => {
      s2((0, T.Se)({ zoomLevel: e11 })), s2((0, T.Ll)({ enabled: false })), n2?.track(e8.o.DOC_ZOOMED, { direction: "set", level: e11 });
    }, [s2, n2]), a2 = (0, d.useCallback)(() => {
      s2((0, T.Ll)({ enabled: true }));
    }, [s2]), c2 = (0, d.useCallback)(() => {
      let e11 = Math.min(e4.F, ti(o2) + 0.1);
      s2((0, T.Se)({ zoomLevel: e11 })), s2((0, T.Ll)({ enabled: false })), n2?.track(e8.o.DOC_ZOOMED, { direction: "in", level: e11 });
    }, [s2, n2, o2]), u2 = (0, d.useCallback)(() => {
      let e11 = Math.max(e4.Q, ti(o2) - 0.1);
      s2((0, T.Se)({ zoomLevel: e11 })), s2((0, T.Ll)({ enabled: false })), n2?.track(e8.o.DOC_ZOOMED, { direction: "in", level: e11 });
    }, [s2, n2, o2]), h2 = (0, d.useCallback)(() => {
      let e11 = e4.C;
      s2((0, T.Se)({ zoomLevel: e11 })), s2((0, T.Ll)({ enabled: false })), n2?.track(e8.o.DOC_ZOOMED, { direction: "reset", level: e11 });
    }, [s2, n2]), p2 = (0, j.g)(e5.v), g2 = (0, e6.k)();
    return ((0, d.useEffect)(() => {
      if (e10) return e1.f.on("keydown", "PRESENT_BLOCK", (e11) => {
        let t10 = e11.target instanceof HTMLElement && (0, e7.c)(e11.target);
        return !(p2 || !i2 || (0, e3.y)(i2)) && !t10 && ((0, eZ.default)("=")(e11) ? (c2(), e11.preventDefault(), true) : (0, eZ.default)("-")(e11) ? (u2(), e11.preventDefault(), true) : (0, eZ.default)("0")(e11) ? (h2(), e11.preventDefault(), true) : !!(0, eZ.default)("9")(e11) && (a2(), e11.preventDefault(), true));
      });
    }, [p2, e10, i2, c2, u2, h2, a2]), e10) ? (0, t.jsxs)(Z.f, { size: "sm", isAttached: true, children: [(0, t.jsx)(eu.f, { closeOnMouseDown: false, closeOnClick: false, shortcut: "-", label: ep.X._({ id: "FjkaiT" }), children: (0, t.jsx)(ee.f, { "aria-label": ep.X._({ id: "FjkaiT" }), fontWeight: "normal", onClick: u2, icon: (0, t.jsx)(ec.f, { icon: ed.qw }), borderEndWidth: 0 }) }), (0, t.jsxs)(et.k, { closeOnSelect: true, children: [(0, t.jsx)(eu.f, { label: ep.X._({ id: "VZ3UQG" }), children: (0, t.jsx)(ei.f, { as: Y.f, minW: 20, fontWeight: "400", size: "sm", rightIcon: (0, t.jsx)(ec.f, { icon: ed.dH }), children: g2 ? (0, t.jsx)(eh.O, { id: "R9Khdg" }) : te(o2) }) }), (0, t.jsxs)(en.f, { maxW: "220px", children: [(0, t.jsx)(eQ.f, { value: g2 ? "auto" : o2.toString(), type: "radio", children: (0, t.jsx)(eJ.f, { value: "auto", onClick: a2, children: (0, t.jsxs)(r.f, { children: [(0, t.jsxs)(eo.f, { children: [(0, t.jsx)(eh.O, { id: "R9Khdg" }), " ", (0, t.jsx)(eo.f, { as: "span", color: "gray.500", children: (0, t.jsx)(eh.O, { id: "P9Cyl9" }) })] }), (0, t.jsx)(eY.f, {}), (0, t.jsx)(eo.f, { as: "span", opacity: "0.6", children: "9" })] }) }) }), (0, t.jsx)(eq.f, {}), (0, t.jsx)(eQ.f, { value: g2 ? "auto" : o2.toString(), type: "radio", children: e9.map((e11) => (0, t.jsx)(eJ.f, { value: (e11 / 100).toString(), onClick: () => {
      l2(e11);
    }, children: (0, t.jsxs)(r.f, { children: [(0, t.jsx)(eo.f, { children: te(e11) }), (0, t.jsx)(eY.f, {}), e11 === e4.C && (0, t.jsx)(eo.f, { as: "span", opacity: "0.6", children: "0" })] }) }, e11)) })] })] }), (0, t.jsx)(eu.f, { closeOnMouseDown: false, closeOnClick: false, shortcut: "+", label: ep.X._({ id: "AWOSPo" }), children: (0, t.jsx)(ee.f, { fontWeight: "normal", "aria-label": ep.X._({ id: "AWOSPo" }), onClick: c2, icon: (0, t.jsx)(ec.f, { icon: ed.$E }), borderStartWidth: 0 }) })] }) : null;
  }, ti = (e10) => Math.round(10 * e10) / 10;
  var tr = e.i(188863), tn = e.i(58743), ts = e.i(576897), to = e.i(658817);
  let tl = (0, d.memo)(function({ editor: Q2, scrollingParentSelector: Y2, toggleCommentsPanel: Z2, isCommentsPanelOpen: ee2, isPagesPanelOpen: et2, togglePagesPanel: ei2, isTemplateSettingsPanelOpen: er2, toggleTemplateSettingsPanel: en2, isTemplateSettingsPanelEnabled: es2, editorWrapperEl: eo2, docEditorType: ea2, isDark: ed2 }) {
    let [ec2] = (0, s.f)(["(max-width: 840px)", "(min-width: 841px)"]), eu2 = (0, N.Z)({ base: false, xl: true }), { isEmbedded: ef2, paneWidth: eh2, documentActionsPlacement: ep2, condensedDocumentActions: eg2 } = (0, E.L)(), { isTight: em2, isCompact: ex2 } = (0, tn.f)(), ej2 = (0, z.U)(), eb2 = (0, O.O)(), ev2 = ef2 && "host" === ep2, ey2 = ef2 ? (eh2 ?? 0) <= I.f : ec2, ew2 = ef2 && (eh2 ?? 0) <= tr.e, eC2 = ev2 ? em2 : ew2, eS2 = !ef2 && eu2, ek2 = !ef2, eO2 = (0, j.g)(T.C9), eE2 = (0, j.g)(p.o), eI2 = (0, j.g)(p.Q), e_2 = eE2?.pages.find((e10) => e10.id === eI2?.id), eA2 = eE2?.workspace, eR2 = (0, j.g)(w.Q), { user: eT2 } = (0, D.G)(), eP2 = (0, h.f)("comment", eE2), eD2 = (0, y.j)(), eM2 = (0, j.g)((0, M.i)(eA2?.id ?? "")), eW2 = (0, y.T)(), { enabled: ez2 } = (0, R.p)(Q2), [eN2, eL2] = (0, d.useState)(void 0), eF2 = (0, C.l)(eR2), eX2 = "SLIDE_VIEW" !== eO2, eU2 = "SLIDE_VIEW" === eO2, eB2 = (0, j.g)(T.vN), eG2 = ea2 === W.z.COLLABORATIVE, eH2 = (0, j.g)(T.tK), eq2 = (0, j.g)((0, x.g)("left")), eJ2 = (0, j.g)((0, x.g)("right")), eQ2 = eX2 && eM2 && eS2, eY2 = (0, h.f)("edit", eE2), eZ2 = (0, P.r)("view", eE2), { canOpenSharePanel: e02 } = (0, v.f)(eE2), { enterSlideView: e12, exitSlideView: e52, setExitedFullscreenByClick: e82, isFullscreen: e22, enterFullscreen: e42, exitFullscreen: e32, postPresentUpsell: e72 } = (0, to.f)({ editorWrapperEl: eo2, scrollingParentSelector: Y2, forceToolbarShownBecauseOnboarding: eN2 }), { handlePresentViewClick: e62 } = (({ docId: e10, enabled: t10, enterSlideView: i2 }) => {
      let r2 = (0, j.g)(T.mx), n2 = (0, d.useRef)(null), s2 = (0, el.f)();
      return (0, d.useEffect)(() => {
        !t10 && n2.current && n2.current.close();
      }, [t10]), (0, d.useEffect)(() => {
        let e11 = () => {
          n2.current?.close();
        };
        return window.addEventListener("beforeunload", e11), () => {
          window.removeEventListener("beforeunload", e11), n2.current?.close();
        };
      }, []), { handlePresentViewClick: (0, d.useCallback)(() => {
        if (!e10 || !r2) return;
        let t11 = (0, ts.q)({ docId: e10, sessionId: r2 }), o2 = window.open(t11, "present-view", "popup,left=0,top=0,width=720,height=580");
        o2 ? n2.current = o2 : (s2({ title: "Failed to open presenter view.", description: "Please allow popups for this site and try again.", status: "error", position: "top", duration: 5e3 }), console.error("[usePresenterViewToggle] Failed to open presenter view")), i2({ fullscreen: false });
      }, [e10, i2, r2, s2]) };
    })({ docId: eI2?.id, enabled: eU2, enterSlideView: e12 });
    window.exportToPptx = async (t10) => {
      if (!Q2) return;
      let { exportToPptx: i2 } = await e.A(319475);
      return i2(Q2, t10);
    }, (0, d.useEffect)(() => u.f.on("isInOnboardingChecklist", (e10) => {
      eL2(e10);
    }), []);
    let e92 = (0, d.useRef)(null), te2 = (0, d.useCallback)(() => {
      if (!e92.current) return false;
      let e10 = eU2 && e92.current?.contains(document.activeElement);
      return !!(e92.current.querySelector("[data-active]") || e92.current.querySelector('[aria-expanded="true"]') || eq2 || eJ2 || e10);
    }, [e92, eq2, eJ2, eU2]), ti2 = (0, g.f)((e10) => te2() || e10.clientY < 100, !eH2, 5e3);
    (0, o.f)({ ref: e92, handler: () => {
      setTimeout(() => {
        eU2 && e92.current?.contains(document.activeElement) && document.activeElement instanceof HTMLElement && document.activeElement.blur();
      }, 10);
    } });
    let tl2 = !eH2 || eH2 && (te2() || ti2) || eN2, ta2 = !(0, L.r)(), td2 = (0, f.S)("sharedPageActivation"), tc2 = (0, m.r)(eE2?.workspace), tu2 = window !== window.top, tf2 = (0, k.C)(eE2), th2 = (0, f.S)("templateAPI"), tp2 = (0, a.useRouter)();
    (0, d.useEffect)(() => {
      if (tf2 || "true" !== tp2.query.useTemplate) return;
      let { useTemplate: e10, ...t10 } = tp2.query;
      tp2.replace({ pathname: tp2.pathname, query: t10 }, void 0, { shallow: true });
    }, [tf2, tp2]);
    let tg2 = eE2 ? (0, t.jsx)(G.f, { file: eE2, canEditFile: eY2, currentPageId: eI2?.id, togglePagesPanel: ei2, isPagesPanelOpen: et2, showBadgeUpsell: eQ2 }) : null, tm2 = (0, t.jsxs)(r.f, { ref: ev2 ? e92 : void 0, "data-editor-toolbar": !!ev2 || void 0, spacing: 2, children: [!ey2 && (0, t.jsx)(X.f, {}), !ey2 && !eX2 && (0, t.jsx)(tt, {}), !ey2 && !eX2 && (0, t.jsx)(q.f, { spotlightingByBlock: ez2 }), (ef2 || !ec2) && eG2 && eB2 && eW2 && (0, t.jsx)(e$.B, {}), (0, t.jsx)(_.f, {}), eE2 && (0, t.jsx)(b.f, { file: eE2, currentPage: eI2, editorCtx: ej2, shareIconOnly: ex2, showButton: (eG2 || e02) && (ef2 || !ec2) && !(eg2 && eC2), showRequestAccess: eA2?.id !== S.a && (ef2 || !ec2) && !(eg2 && eC2) }), eB2 && (0, t.jsx)(B.f, { editor: Q2 }), !eT2 && td2 && false === tc2 && !tu2 && ek2 && (0, t.jsx)(J.f, {}), ta2 && !eF2 && (0, t.jsx)($.f, { file: eE2, isCollaborativeEditor: eG2, editorWrapperEl: eo2, scrollingParentSelector: Y2, enterSlideView: e12, exitSlideView: e52, handlePresentViewClick: e62, setExitedFullscreenByClick: e82, isFullscreen: e22, enterFullscreen: e42, exitFullscreen: e32, shouldHide: !ef2 && ec2, docEditorType: ea2 }), ta2 && eF2 && eD2 && (0, t.jsx)(K.f, { doc: e_2, file: eE2 }), eX2 && eM2 && (ef2 ? !eC2 : eS2) && (0, t.jsx)(eK.f, { type: "upgrade" }), eG2 && eP2 && !eC2 && (0, t.jsx)(U.f, { doc: e_2, mode: eO2, isCommentsPanelOpen: ee2, toggleCommentsPanel: Z2 }), (ef2 || !ec2) && eZ2 && eT2 && (0, t.jsx)(V.f, { file: eE2, doc: e_2, toggleCommentsPanel: Z2, editorWrapperEl: eo2, scrollingParentSelector: Y2 }), ek2 && (0, t.jsx)(i.f, { children: (0, t.jsx)(c.f, { showRing: true }) })] });
    return (0, t.jsxs)(l.f, { isDark: ed2, force: true, children: [(0, t.jsxs)(n.f, { "data-testid": "unified-toolbar", w: "100%", spacing: 0, position: "relative", zIndex: A.f.toolbar, transform: tl2 ? void 0 : "translateY(-100%)", children: [!ev2 && (0, t.jsxs)(i.f, { "data-editor-toolbar": true, ref: e92, bg: ed2 ? "elevation.2" : "white", borderBottomWidth: "1px", borderBottomColor: ed2 ? "gray.700" : "blackAlpha.100", zIndex: A.f.toolbar, insetStart: 0, insetEnd: 0, py: 1.5, alignItems: "center", p: 2, pe: 6, gap: 2, pointerEvents: "none", sx: { "&:focus-within": { marginTop: 0 }, "> *": { pointerEvents: "auto" }, "> #toolbar-spacer": { pointerEvents: "none" } }, transitionProperty: "transform", transitionDuration: "normal", transitionTimingFunction: "ease-in-out", "data-print-hidden": true, children: [(0, t.jsx)(H.f, {}), (0, t.jsx)(r.f, { flex: 1, minW: 0, children: tg2 }), tm2] }), tf2 && (0, t.jsx)(eV, { isViewOnly: !!(!eY2 || eI2?.archived), showUseTemplateButton: eZ2, showTemplateApiButton: eM2 && th2, docId: eI2?.id || "", docTitle: eI2?.title, file: eE2, previewUrl: eI2?.previewUrl, isArchived: !!eE2?.archived, editor: Q2, showInstructionsButton: es2, isTemplateSettingsPanelOpen: er2, toggleTemplateSettingsPanel: en2 })] }), ev2 && eb2 && (0, t.jsx)(O.C, { children: (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(H.f, {}), tm2] }) }), e72.isEligible && (0, t.jsx)(F.f, { isOpen: e72.isUpsellOpen, onClose: e72.onUpsellClose, uniqueViewers: e72.uniqueViewers })] });
  });
  var ta = e.i(15464), td = e.i(93039), tc = e.i(531768), tu = e.i(131669), tf = e.i(24790), th = e.i(809701), tp = e.i(641295), tg = e.i(346903), tm = e.i(78608), tx = e.i(440721), tj = e.i(241908), tb = e.i(725178), tv = e.i(239508), ty = e.i(341277), tw = e.i(592190), tC = e.i(485527), tS = e.i(361183), tk = e.i(214445), tO = e.i(955501), tE = e.i(618069), tI = e.i(654570), t_ = e.i(398358), tA = e.i(353865);
  e.i(723844);
  var tR = e.i(885743);
  e.i(709366);
  var tT = e.i(230565), tP = e.i(415522);
  e.i(574930);
  var tD = e.i(208969);
  let tM = ["written", "unchanged", "declined", "failed"], tW = (e10) => Array.isArray(e10) ? e10.filter((e11) => "string" == typeof e11) : [], tz = (e10) => "string" == typeof e10?.pageId && tM.includes(e10.status) ? { pageId: e10.pageId, status: e10.status, cardIds: tW(e10.cardIds), skippedCardIds: tW(e10.skippedCardIds) } : null, tN = (e10) => e10.filter((e11) => !(0, tR.f)(e11)), tL = "Neutral", tF = () => [{ value: "Solemn", name: ep.X._({ id: "9eaGVH" }), description: ep.X._({ id: "P7hZnw" }) }, { value: "Measured", name: ep.X._({ id: "M0JgCk" }), description: ep.X._({ id: "RumjrT" }) }, { value: "Authoritative", name: ep.X._({ id: "GMwl3g" }), description: ep.X._({ id: "zXvXcj" }) }, { value: "Urgent", name: ep.X._({ id: "duL5ES" }), description: ep.X._({ id: "9hfCST" }) }, { value: "Commanding", name: ep.X._({ id: "1UdQG7" }), description: ep.X._({ id: "o9ZkUJ" }) }, { value: "Reflective", name: ep.X._({ id: "Abu_W6" }), description: ep.X._({ id: "HUisTh" }) }, { value: "Professional", name: ep.X._({ id: "_l5L_a" }), description: ep.X._({ id: "SateOE" }) }, { value: "Confident", name: ep.X._({ id: "NJbnSv" }), description: ep.X._({ id: "AMMdXT" }) }, { value: "Persuasive", name: ep.X._({ id: "vb9ImV" }), description: ep.X._({ id: "uGXw8U" }) }, { value: "Bold", name: ep.X._({ id: "rT8otz" }), description: ep.X._({ id: "1Fdmqf" }) }, { value: "Gentle", name: ep.X._({ id: "jvKfGX" }), description: ep.X._({ id: "X8fVut" }) }, { value: "Friendly", name: ep.X._({ id: "bsw9AD" }), description: ep.X._({ id: "dQ9BaE" }) }, { value: "Neutral", name: ep.X._({ id: "YSizLG" }), description: ep.X._({ id: "nuHVKO" }) }, { value: "Upbeat", name: ep.X._({ id: "O7RWHR" }), description: ep.X._({ id: "QlKaTB" }) }, { value: "Energetic", name: ep.X._({ id: "VXI_Fd" }), description: ep.X._({ id: "025vM1" }) }, { value: "Dreamy", name: ep.X._({ id: "PWurt5" }), description: ep.X._({ id: "KWiFXL" }) }, { value: "Warm", name: ep.X._({ id: "KsiRw6" }), description: ep.X._({ id: "H8iFCz" }) }, { value: "Witty", name: ep.X._({ id: "Jo4x2O" }), description: ep.X._({ id: "iaOwOu" }) }, { value: "Cheeky", name: ep.X._({ id: "umQtqy" }), description: ep.X._({ id: "GF8jZl" }) }, { value: "Hype", name: ep.X._({ id: "41P5hG" }), description: ep.X._({ id: "o8mfxP" }) }, { value: "Whimsical", name: ep.X._({ id: "vq_r-C" }), description: ep.X._({ id: "uIc3ip" }) }, { value: "Cozy", name: ep.X._({ id: "-TvYt7" }), description: ep.X._({ id: "qWHDU8" }) }, { value: "Quirky", name: ep.X._({ id: "vt8aBL" }), description: ep.X._({ id: "KIfRWk" }) }, { value: "Zany", name: ep.X._({ id: "eKf_KC" }), description: ep.X._({ id: "phkBBI" }) }, { value: "Wild", name: ep.X._({ id: "MNlssf" }), description: ep.X._({ id: "cCOUkT" }) }], tX = (e10, t10) => {
    let i2 = e10.findIndex((e11) => e11.value === t10);
    return i2 >= 0 ? i2 : e10.findIndex((e11) => e11.value === tL);
  }, tU = (e10) => ({ x: e10 % 5 / 4, y: Math.floor(e10 / 5) / 4 }), tB = ({ x: e10, y: t10 }) => 5 * Math.round(4 * t10) + Math.round(4 * e10), tG = (e10) => Math.max(0, Math.min(1, (e10 - 20) / 196)), tH = { tl: [79, 106, 214], tr: [232, 66, 75], bl: [22, 178, 160], br: [255, 140, 66] }, tV = ([e10, t10, i2], r2) => `rgba(${e10},${t10},${i2},${r2})`, t$ = ({ x: e10, y: t10 }, i2 = 1) => {
    let { tl: r2, tr: n2, bl: s2, br: o2 } = tH, l2 = (i3) => Math.round(r2[i3] * (1 - e10) * (1 - t10) + n2[i3] * e10 * (1 - t10) + s2[i3] * (1 - e10) * t10 + o2[i3] * e10 * t10);
    return tV([l2(0), l2(1), l2(2)], i2);
  }, tK = `radial-gradient(70% 70% at 0% 0%, ${tV(tH.tl, 0.55)}, transparent 72%), radial-gradient(70% 70% at 100% 0%, ${tV(tH.tr, 0.55)}, transparent 72%), radial-gradient(70% 70% at 0% 100%, ${tV(tH.bl, 0.55)}, transparent 72%), radial-gradient(70% 70% at 100% 100%, ${tV(tH.br, 0.55)}, transparent 72%), white`, tq = "left 160ms cubic-bezier(.2,.8,.2,1), top 160ms cubic-bezier(.2,.8,.2,1)", tJ = (e10) => (0, t.jsx)(eo.f, { fontSize: "2xs", fontWeight: "bold", letterSpacing: "wider", textTransform: "uppercase", color: "gray.500", sx: e10.isVertical ? { writingMode: "vertical-rl", transform: "rotate(180deg)" } : void 0, children: e10.children }), tQ = ({ tone: e10, onChange: i2 }) => (0, t.jsxs)(n.f, { spacing: 2, children: [(0, t.jsx)(eo.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(eh.O, { id: "BYiPnY" }) }), (0, t.jsx)(tY, { tone: e10, onChange: i2 })] }), tY = ({ tone: e10, onChange: i2 }) => {
    let s2 = tF(), o2 = tX(s2, e10), [l2, a2] = (0, d.useState)(null), [c2, u2] = (0, d.useState)(false), [f2, h2] = (0, d.useState)(null), p2 = f2 && (c2 || tB(f2) === o2) ? f2 : tU(o2), g2 = tB(p2), m2 = s2[c2 ? g2 : l2 ?? g2], x2 = (e11) => {
      let t10 = e11.currentTarget.getBoundingClientRect();
      return { x: tG(e11.clientX - t10.left), y: tG(e11.clientY - t10.top) };
    }, j2 = () => {
      c2 && (u2(false), g2 !== o2 && i2(s2[g2].value));
    };
    return (0, t.jsxs)(n.f, { spacing: 2, children: [(0, t.jsxs)(n.f, { spacing: 1, align: "center", children: [(0, t.jsx)(tJ, { children: (0, t.jsx)(eh.O, { id: "-UFLVy" }) }), (0, t.jsxs)(r.f, { spacing: 1, dir: "ltr", children: [(0, t.jsx)(tJ, { isVertical: true, children: (0, t.jsx)(eh.O, { id: "sBWaWp" }) }), (0, t.jsxs)(Q.f, { role: "slider", tabIndex: 0, "aria-label": ep.X._({ id: "BYiPnY" }), "aria-valuemin": 0, "aria-valuemax": s2.length - 1, "aria-valuenow": g2, "aria-valuetext": s2[g2].name, position: "relative", boxSize: "236px", flexShrink: 0, borderRadius: "xl", borderWidth: "1px", overflow: "hidden", cursor: c2 ? "grabbing" : "crosshair", userSelect: "none", bg: tK, sx: { touchAction: "none" }, _focusVisible: { boxShadow: "outline", outline: "none" }, onPointerDown: (e11) => {
      e11.preventDefault(), e11.currentTarget.focus(), e11.currentTarget.setPointerCapture(e11.pointerId), u2(true), a2(null), h2(x2(e11));
    }, onPointerMove: (e11) => {
      let t10 = x2(e11);
      c2 ? h2(t10) : a2(tB(t10));
    }, onPointerUp: j2, onPointerCancel: j2, onPointerLeave: () => a2(null), onKeyDown: (e11) => {
      let { x: t10, y: r2 } = tU(g2), n2 = { ArrowLeft: { x: t10 - 0.25, y: r2 }, ArrowRight: { x: t10 + 0.25, y: r2 }, ArrowUp: { x: t10, y: r2 - 0.25 }, ArrowDown: { x: t10, y: r2 + 0.25 } }[e11.key];
      n2 && (e11.preventDefault(), h2(null), i2(s2[tB({ x: Math.max(0, Math.min(1, n2.x)), y: Math.max(0, Math.min(1, n2.y)) })].value));
    }, children: [(0, t.jsx)(Q.f, { position: "absolute", left: `${118}px`, top: "20px", bottom: "20px", w: "1px", bg: "blackAlpha.200", pointerEvents: "none" }), (0, t.jsx)(Q.f, { position: "absolute", left: "20px", right: "20px", top: `${118}px`, h: "1px", bg: "blackAlpha.200", pointerEvents: "none" }), (0, t.jsx)(Q.f, { position: "absolute", left: `${20 + 196 * p2.x - 44}px`, top: `${20 + 196 * p2.y - 44}px`, boxSize: "88px", borderRadius: "full", bg: `radial-gradient(circle, ${t$(p2, 0.3)} 0%, ${t$(p2, 0.1)} 55%, transparent 72%)`, boxShadow: `inset 0 0 0 1px ${t$(p2, 0.18)}`, pointerEvents: "none", transition: c2 ? "none" : tq }), s2.map(({ value: e11 }, i3) => {
      let r2 = tU(i3), n2 = s2[i3] === m2;
      return (0, t.jsx)(Q.f, { position: "absolute", left: `${20 + 196 * r2.x - 3}px`, top: `${20 + 196 * r2.y - 3}px`, boxSize: "6px", borderRadius: "full", bg: n2 ? t$(r2) : "blackAlpha.300", transform: n2 ? "scale(1.7)" : void 0, transition: "transform 120ms, background 120ms", pointerEvents: "none" }, e11);
    }), (0, t.jsx)(Q.f, { position: "absolute", left: `${20 + 196 * p2.x - 13}px`, top: `${20 + 196 * p2.y - 13}px`, boxSize: "26px", borderRadius: "full", bg: t$(p2), borderWidth: "3px", borderColor: "white", boxShadow: "md", transform: c2 ? "scale(1.08)" : void 0, transition: c2 ? "transform 120ms" : `${tq}, background 160ms, transform 120ms`, pointerEvents: "none" })] }), (0, t.jsx)(tJ, { isVertical: true, children: (0, t.jsx)(eh.O, { id: "ccIbZR" }) })] }), (0, t.jsx)(tJ, { children: (0, t.jsx)(eh.O, { id: "ykSZsR" }) })] }), (0, t.jsxs)(Q.f, { minH: 16, children: [(0, t.jsx)(eo.f, { fontSize: "sm", fontWeight: "bold", children: m2.name }), (0, t.jsx)(eo.f, { fontSize: "xs", color: "gray.600", noOfLines: 2, children: m2.description })] })] });
  };
  var tZ = e.i(349904), t0 = e.i(147349), t1 = e.i(575084), t5 = e.i(127663), t8 = e.i(246393), t2 = e.i(897555);
  let t4 = "video-export-preview", t3 = `
.${t4},
.${t4} * {
  pointer-events: none !important;
  user-select: none !important;
  -webkit-user-select: none !important;
}
`, t7 = () => {
    let e10 = new Audio();
    return e10.preload = "auto", e10;
  }, t6 = (e10, t10 = t7) => {
    let i2 = [];
    for (let r2 = 0; r2 < e10; r2++) {
      let e11 = t10();
      e11.src = "data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==", Promise.resolve(e11.play()).then(() => e11.pause()).catch(() => void 0), i2.push(e11);
    }
    return { take(e11) {
      let r2 = i2.pop() ?? t10();
      return r2.pause(), r2.src = e11, r2.currentTime = 0, r2;
    }, dispose() {
      for (let e11 of i2) e11.pause();
      i2.length = 0;
    } };
  }, t9 = { width: 1920, height: 1080 }, ie = (e10, t10) => {
    let i2 = (0, t2.w)(e10, t10)?.getBoundingClientRect();
    return i2 && i2.width > 0 && i2.height > 0 ? { width: i2.width, height: i2.height } : null;
  };
  var it = e.i(367792);
  let ii = async (e10) => {
    let t10 = { clips: [], failed: [], skipped: [] };
    for (let i2 = 0; i2 < e10.cardIds.length; i2 += 200) {
      let r2 = await ir({ ...e10, cardIds: e10.cardIds.slice(i2, i2 + 200) });
      t10.clips.push(...r2.clips), t10.failed.push(...r2.failed), t10.skipped.push(...r2.skipped);
    }
    return t10;
  }, ir = async ({ docId: e10, cardIds: t10, voiceId: i2, tone: r2, signal: n2 }) => {
    let s2 = AbortSignal.timeout(18e4), o2 = await fetch(`${it.S.API_HOST || ""}/narration/docs/${e10}`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json", "share-token": it.S.SHARE_TOKEN || "" }, body: JSON.stringify({ cardIds: t10, voice: { voiceId: i2, tone: r2 } }), signal: n2 ? AbortSignal.any([n2, s2]) : s2 });
    if (!o2.ok) throw Error(`narration clips ${o2.status}`);
    return await o2.json();
  }, is = (e10) => {
    let t10 = [];
    return e10.state.doc.firstChild?.forEach((e11) => {
      (0, tA.U)(e11) && !e11.attrs.hidden && t10.push(e11.attrs.id);
    }), t10;
  }, io = ({ timeline: e10, playing: i2, seek: r2, play: n2, pause: s2, subscribeTime: o2, onScrubbing: l2 }) => {
    let { duration: a2, marks: c2 } = e10, u2 = (0, d.useRef)(null), f2 = (0, d.useRef)(null), h2 = (0, d.useRef)(null), p2 = (0, d.useRef)(null), g2 = (0, d.useRef)(0), m2 = (0, d.useRef)(null), x2 = (0, d.useCallback)((e11) => {
      g2.current = e11;
      let t10 = `${a2 > 0 ? e11 / a2 * 100 : 0}%`;
      h2.current && (h2.current.style.width = t10), p2.current && (p2.current.style.left = t10), u2.current?.setAttribute("aria-valuenow", e11.toFixed(1));
    }, [a2]);
    (0, d.useEffect)(() => o2(x2), [o2, x2]);
    let j2 = (e11) => {
      let t10 = f2.current?.getBoundingClientRect();
      return !t10 || t10.width <= 0 ? g2.current : Math.min(1, Math.max(0, (e11 - t10.left) / t10.width)) * a2;
    }, b2 = () => {
      let e11 = m2.current;
      e11 && (m2.current = null, e11.timer && clearTimeout(e11.timer), null !== e11.pending && r2(e11.pending), e11.resume && g2.current < a2 && n2(), l2?.(false));
    }, v2 = (0, d.useRef)(l2);
    return v2.current = l2, (0, d.useEffect)(() => () => {
      m2.current && (m2.current.timer && clearTimeout(m2.current.timer), m2.current = null, v2.current?.(false));
    }, []), (0, t.jsx)(Q.f, { ref: u2, role: "slider", tabIndex: 0, "aria-label": ep.X._({ id: "kgcsWm" }), "aria-valuemin": 0, "aria-valuemax": a2, "aria-valuenow": 0, position: "absolute", insetX: 0, bottom: 0, h: "14px", zIndex: 1, cursor: "pointer", sx: { touchAction: "none" }, onPointerDown: (e11) => {
      if (0 !== e11.button) return;
      e11.preventDefault(), e11.currentTarget.focus(), e11.currentTarget.setPointerCapture(e11.pointerId), s2();
      let t10 = j2(e11.clientX);
      x2(t10), r2(t10), m2.current = { pending: null, timer: null, resume: i2 }, l2?.(true);
    }, onPointerMove: (e11) => {
      let t10 = m2.current;
      if (!t10) return;
      let i3 = j2(e11.clientX);
      x2(i3), t10.pending = i3, t10.timer || (t10.timer = setTimeout(() => {
        t10.timer = null, null !== t10.pending && (r2(t10.pending), t10.pending = null);
      }, 100));
    }, onPointerUp: b2, onPointerCancel: b2, onLostPointerCapture: b2, onKeyDown: (e11) => {
      let t10 = "ArrowRight" === e11.key ? 5 : "ArrowLeft" === e11.key ? -5 : "Home" === e11.key ? -a2 : "End" === e11.key ? a2 : 0;
      t10 && (e11.preventDefault(), r2(Math.min(a2, Math.max(0, g2.current + t10))));
    }, "data-testid": "video-scrubber", children: (0, t.jsxs)(Q.f, { ref: f2, position: "absolute", insetX: 2, bottom: "5px", h: "3px", bg: "whiteAlpha.500", borderRadius: "full", children: [(0, t.jsx)(Q.f, { ref: h2, position: "absolute", left: 0, top: 0, bottom: 0, w: 0, bg: "white", borderRadius: "full" }), c2.map((e11) => (0, t.jsx)(Q.f, { position: "absolute", top: 0, bottom: 0, w: "1px", bg: "blackAlpha.700", style: { left: `${e11 / a2 * 100}%` } }, e11)), (0, t.jsx)(Q.f, { ref: p2, position: "absolute", top: "50%", left: 0, boxSize: "11px", bg: "white", borderRadius: "full", boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.3)", transform: "translate(-50%, -50%)" })] }) });
  }, il = ({ blockedReason: e10, ...i2 }) => {
    let { state: s2, boxRef: o2, play: l2, pause: a2, stop: c2, timeline: u2, seek: f2, subscribeTime: h2 } = (({ editor: e11, docId: t10, voiceover: i3 }) => {
      let [r2, n2] = (0, d.useState)(null), [s3, o3] = (0, d.useState)("loading"), [l3, a3] = (0, d.useState)(null), [c3, u3] = (0, d.useState)(false), f3 = (0, d.useRef)(null), h3 = (0, el.f)(), p3 = (0, e2.T)(), g3 = (0, j.t)(), m3 = (0, d.useRef)({ toast: h3, analytics: p3 });
      m3.current = { toast: h3, analytics: p3 }, (0, d.useEffect)(() => (g3((0, T.HC)({ suspended: true })), () => {
        g3((0, T.HC)({ suspended: false }));
      }), [g3]);
      let [x3, b3] = (0, d.useState)(null), v2 = (0, d.useRef)(null);
      (0, d.useEffect)(() => {
        if (!x3 || e11.isDestroyed) return;
        let i4 = (function(e12, t11, i5, { onError: r4 } = {}) {
          let n3 = /* @__PURE__ */ new Set(), s5 = /* @__PURE__ */ new Set(), o4 = "loading", l4 = false, a4 = false, d2 = (e13) => {
            a4 || o4 === e13 || (o4 = e13, n3.forEach((e14) => e14(o4)));
          }, c4 = t11[0], u4 = (t12, r5) => {
            let n4 = null, s6 = null, o5 = () => {
              s6 = ie(e12, c4) ?? t9, n4?.resize(s6);
            }, l5 = (0, t5.f)(e12, t12, { audio: r5, clips: "follow", onStage(e13) {
              let t13, r6, s7, l6, a6, d4, c5;
              e13.el.style.visibility = "hidden", t13 = e13.el, r6 = { width: 1, height: 1 }, s7 = 1, i5.style.position = "relative", i5.style.overflow = "hidden", t13.style.position = "absolute", t13.style.inset = "auto", t13.style.top = "0", t13.style.left = "0", t13.style.transformOrigin = "0 0", t13.style.zIndex = "auto", t13.classList.add(t4), (l6 = document.createElement("style")).textContent = t3, t13.appendChild(l6), i5.appendChild(t13), a6 = () => {
                let e14 = (() => {
                  let e15 = t13.querySelector(t8.A) ?? t13.querySelector(`[${t2.c}]`), i6 = { x: 0, y: 0, width: r6.width, height: r6.height };
                  if (!e15) return { ...i6, measured: false };
                  let n5 = e15.getBoundingClientRect();
                  if (n5.width <= 0 || n5.height <= 0) return { ...i6, measured: false };
                  let o6 = t13.getBoundingClientRect();
                  return { x: (n5.left - o6.left) / s7, y: (n5.top - o6.top) / s7, width: n5.width / s7, height: n5.height / s7, measured: true };
                })();
                (e14.measured || !i5.style.aspectRatio) && (i5.style.aspectRatio = `${e14.width} / ${e14.height}`), s7 = i5.clientWidth / e14.width, t13.style.transform = `scale(${s7})`, t13.style.left = `${-e14.x * s7}px`, t13.style.top = `${-e14.y * s7}px`;
              }, d4 = "u" < typeof ResizeObserver ? null : new ResizeObserver(a6), d4?.observe(i5), c5 = "u" < typeof MutationObserver ? null : new MutationObserver(a6), c5?.observe(t13, { childList: true, subtree: true }), n4 = { resize: (e14) => {
                r6 = { width: Math.max(1, e14.width), height: Math.max(1, e14.height) }, t13.style.width = `${r6.width}px`, t13.style.height = `${r6.height}px`, a6();
              }, dispose() {
                d4?.disconnect(), c5?.disconnect();
              } }, o5();
            } }), a5 = null, d3 = null;
            return { ready: l5.ready.then((t13) => {
              let i6;
              return o5(), t13.stage.el.style.visibility = "", (i6 = (0, t2.w)(e12, c4)) && "u" > typeof ResizeObserver && (a5 = new ResizeObserver(() => {
                d3 && clearTimeout(d3), d3 = setTimeout(() => {
                  let i7;
                  d3 = null;
                  let r6 = ie(e12, c4);
                  !r6 || s6 && (i7 = s6).width === r6.width && i7.height === r6.height || (s6 = r6, n4?.resize(r6), t13.player.remount());
                }, 150);
              })).observe(i6), t13;
            }), dispose() {
              d3 && clearTimeout(d3), a5?.disconnect(), n4?.dispose(), l5.dispose();
            } };
          }, f4 = null, h4 = null, p4 = null, g4 = null, m4 = null, x4 = null, j2 = () => {
            p4?.dispose(), p4 = null, x4 = null, g4?.dispose(), g4 = null, m4?.dispose(), m4 = null, h4?.dispose(), h4 = null;
          };
          void 0 === c4 ? d2("failed") : (f4 = u4([c4])).ready.then((e13) => {
            e13.player.seek(e13.player.duration), e13.player.freeze(), d2("poster");
          }, () => d2("failed"));
          let b4 = () => {
            "hidden" === document.visibilityState && p4?.pause();
          };
          return document.addEventListener("visibilitychange", b4), { get state() {
            return o4;
          }, get audioBlocked() {
            return l4;
          }, play(e13 = t11, i6 = {}) {
            if (!a4) {
              if ("poster" === o4) {
                let t12;
                return void (d2("starting"), l4 = false, h4 = t12 = u4(e13, i6), t12.ready.then((e14) => {
                  var r5, n4;
                  let o5;
                  h4 === t12 && (r5 = e14, n4 = i6, o5 = ((e15, { onBlocked: t13, pool: i7 } = {}) => {
                    let r6 = i7 ?? t6(0), n5 = e15.map((e16) => ({ clip: e16, el: r6.take(e16.url) }));
                    r6.dispose();
                    let s6 = /* @__PURE__ */ new Set(), o6 = (e16, i8, r7) => {
                      if (!r7) {
                        e16.paused || e16.pause(), (e16.ended || Math.abs(e16.currentTime - i8) > 0.35) && (e16.currentTime = i8);
                        return;
                      }
                      if (!e16.ended || !(i8 >= e16.currentTime - 0.35)) {
                        if (e16.paused) {
                          e16.currentTime = i8, Promise.resolve(e16.play()).catch((i9) => {
                            let r8 = "object" == typeof i9 && null !== i9 && "name" in i9 ? String(i9.name) : void 0;
                            "NotAllowedError" === r8 ? t13?.() : "AbortError" !== r8 && (s6.add(e16), console.warn("[video-preview] clip failed to play", i9));
                          });
                          return;
                        }
                        Math.abs(e16.currentTime - i8) > 0.35 && (e16.currentTime = i8);
                      }
                    };
                    return { sync(e16, t14) {
                      for (let { clip: i8, el: r7 } of n5) {
                        if (s6.has(r7)) continue;
                        let n6 = e16 - i8.start;
                        n6 >= 0 && n6 < i8.duration ? o6(r7, n6, t14) : r7.paused || r7.pause();
                      }
                    }, silence() {
                      for (let { el: e16 } of n5) e16.paused || e16.pause();
                    }, dispose() {
                      for (let { el: e16 } of n5) e16.pause(), e16.muted = true;
                      n5.length = 0;
                    } };
                  })(r5.planned.flatMap((e15) => {
                    let t13 = n4[e15.id];
                    return e15.audio && t13 ? [{ start: e15.audio.start, duration: t13.duration, url: t13.url }] : [];
                  }), { pool: m4 ?? void 0, onBlocked() {
                    l4 || p4?.state !== "playing" || (l4 = true, p4.pause());
                  } }), m4 = null, g4 = o5, x4 = { duration: r5.player.duration, marks: r5.planned.slice(1).map((e15) => e15.range.start) }, (p4 = (({ duration: e15, seek: t13, onChange: i7, requestFrame: r6 = requestAnimationFrame, cancelFrame: n5 = cancelAnimationFrame }) => {
                    let s6 = "stopped", o6 = 0, l5 = 0, a5 = 0, d3 = { get state() {
                      return s6;
                    }, get now() {
                      return o6;
                    }, play: function() {
                      "playing" !== s6 && (("ended" === s6 || "stopped" === s6) && (o6 = 0, t13(0, true)), s6 = "playing", l5 = r6((e16) => {
                        a5 = e16, l5 = r6(u5);
                      }), c5());
                    }, pause: function() {
                      "playing" === s6 && (n5(l5), l5 = 0, s6 = "paused", c5());
                    }, stop: function() {
                      n5(l5), l5 = 0, o6 = 0, s6 = "stopped", c5();
                    }, seek: function(i8) {
                      if (o6 = Math.min(Math.max(0, i8), e15), "playing" === s6) {
                        t13(o6, true), c5();
                        return;
                      }
                      t13(o6, false), s6 = o6 >= e15 ? "ended" : "paused", c5();
                    }, dispose: function() {
                      n5(l5), l5 = 0, s6 = "stopped";
                    } }, c5 = () => i7?.(d3), u5 = (i8) => {
                      let n6 = Math.min(Math.max(0, (i8 - a5) / 1e3), 0.1);
                      if (a5 = i8, t13(o6 = Math.min(o6 + n6, e15), true), o6 >= e15) {
                        s6 = "ended", l5 = 0, c5();
                        return;
                      }
                      l5 = r6(u5), c5();
                    };
                    return d3;
                  })({ duration: r5.player.duration, seek(e15, t13) {
                    (r5.player.seek(e15), t13) ? o5.sync(e15, true) : r5.player.settle().catch(() => void 0).then(() => {
                      g4 !== o5 || p4?.state !== "playing" && p4?.now === e15 && (r5.player.seek(e15), r5.player.freeze());
                    });
                  }, onChange(e15) {
                    s5.forEach((t13) => t13(e15.now)), "ended" === e15.state ? (r5.player.freeze(), o5.sync(e15.now, false), d2("ended")) : "paused" === e15.state ? (r5.player.freeze(), o5.sync(e15.now, false), d2("paused")) : "playing" === e15.state && d2("playing");
                  } })).play());
                }, (e14) => {
                  h4 === t12 && (j2(), r4?.(e14), d2(f4 ? "poster" : "failed"));
                }));
              }
              p4 && g4 && ("paused" === o4 ? (l4 = false, g4.sync(p4.now, true), p4.play()) : "ended" === o4 && p4.play());
            }
          }, prime(e13) {
            a4 || "poster" !== o4 || (m4?.dispose(), m4 = t6(e13));
          }, pause() {
            p4?.pause();
          }, get time() {
            return p4?.now ?? 0;
          }, get timeline() {
            return x4;
          }, seek(e13) {
            p4?.seek(e13);
          }, stop() {
            ("starting" === o4 || p4) && (j2(), d2(f4 ? "poster" : "failed"));
          }, subscribe: (e13) => (n3.add(e13), () => n3.delete(e13)), subscribeTime: (e13) => (s5.add(e13), () => s5.delete(e13)), dispose() {
            a4 || (document.removeEventListener("visibilitychange", b4), j2(), f4?.dispose(), f4 = null, a4 = true, n3.clear(), s5.clear());
          } };
        })(e11.view.dom, is(e11), x3, { onError(e12) {
          console.warn("[video-preview] show failed", e12), m3.current.toast({ status: "error", title: ep.X._({ id: "N0SNNu" }), isClosable: true });
        } });
        n2(i4), o3(i4.state), a3(i4.timeline);
        let r3 = i4.state, s4 = i4.subscribe((e12) => {
          "starting" === r3 && "playing" === e12 && v2.current && (m3.current.analytics?.track(e8.o.VIDEO_NARRATION_PREVIEWED, { doc_id: t10, ...v2.current }), v2.current = null), "paused" === e12 && i4.audioBlocked && m3.current.toast({ status: "info", title: ep.X._({ id: "N6Fzn8" }), isClosable: true }), r3 = e12, o3(e12), a3(i4.timeline);
        });
        return () => {
          s4(), f3.current?.abort(), f3.current = null, i4.dispose(), n2(null), a3(null);
        };
      }, [x3, e11, t10]);
      let { enabled: y2, voice: w2, tone: C2 } = i3;
      (0, d.useEffect)(() => {
        f3.current?.abort(), f3.current = null, u3(false), r2?.stop();
      }, [r2, y2, w2]);
      let S2 = (0, d.useCallback)(async () => {
        let i4;
        if (!r2) return;
        if ("ended" === r2.state && r2.stop(), "poster" !== r2.state) return void r2.play();
        let n3 = is(e11);
        if (v2.current = { voiceover: y2, cardCount: n3.length }, !y2) return void r2.play(n3);
        r2.prime(n3.length);
        let s4 = new AbortController();
        f3.current?.abort(), f3.current = s4, u3(true);
        try {
          let e12 = await ii({ docId: t10, cardIds: n3, voiceId: w2, tone: C2, signal: s4.signal });
          i4 = Object.fromEntries(e12.clips.map((e13) => [e13.cardId, { url: e13.url, duration: e13.durationMs / 1e3 }])), e12.failed.length > 0 && h3({ status: "warning", title: ep.X._({ id: "PyqNXm", values: { 0: e12.failed.length } }), isClosable: true });
        } catch (e12) {
          if (s4.signal.aborted) return;
          console.warn("[video-preview] narration clips failed", e12), h3({ status: "error", title: ep.X._({ id: "xg8tV6" }), isClosable: true });
          return;
        } finally {
          f3.current === s4 && (f3.current = null, u3(false));
        }
        s4.signal.aborted || r2.play(n3, i4);
      }, [r2, e11, t10, y2, w2, C2, h3]), k2 = (0, d.useCallback)(() => r2?.pause(), [r2]), O2 = (0, d.useCallback)((e12) => r2?.seek(e12), [r2]), E2 = (0, d.useCallback)((e12) => r2?.subscribeTime(e12) ?? (() => {
      }), [r2]);
      return { state: c3 ? "fetching" : s3, boxRef: b3, play: S2, pause: k2, stop: (0, d.useCallback)(() => {
        f3.current?.abort(), f3.current = null, u3(false), r2?.stop();
      }, [r2]), timeline: l3, seek: O2, subscribeTime: E2 };
    })(i2), p2 = "fetching" === s2 || "starting" === s2, g2 = "playing" === s2 || "paused" === s2, m2 = u2 && (g2 || "ended" === s2), [x2, b2] = (0, d.useState)(false);
    return (0, t.jsxs)(n.f, { spacing: 2, children: [(0, t.jsx)(tm.f, { children: (0, t.jsx)(eh.O, { id: "rdUucN" }) }), (0, t.jsxs)(Q.f, { ref: o2, w: "100%", bg: "black", borderRadius: "md", position: "relative", overflow: "hidden", sx: { aspectRatio: "16 / 9" }, "data-testid": "video-preview", children: ["failed" === s2 ? (0, t.jsx)(tZ.V, { position: "absolute", inset: 0, zIndex: 1, px: 4, children: (0, t.jsx)(eo.f, { color: "whiteAlpha.800", fontSize: "sm", textAlign: "center", children: (0, t.jsx)(eh.O, { id: "cRyE5X", values: { GAMMA_ARTIFACT_PROPER_NOUN: ew.rS } }) }) }) : "loading" === s2 || p2 ? (0, t.jsx)(tZ.V, { position: "absolute", inset: 0, zIndex: 1, children: (0, t.jsx)(tZ.V, { bg: "blackAlpha.600", borderRadius: "full", boxSize: 12, children: (0, t.jsx)(t0.f, { color: "white" }) }) }) : x2 || "poster" !== s2 && "paused" !== s2 && "ended" !== s2 ? null : (0, t.jsx)(tZ.V, { position: "absolute", inset: 0, zIndex: 1, children: (0, t.jsx)(th.f, { label: e10, isDisabled: !e10, shouldWrapChildren: true, children: (0, t.jsx)(ee.f, { "aria-label": "ended" === s2 ? ep.X._({ id: "m290vd" }) : ep.X._({ id: "T91vKp" }), icon: (0, t.jsx)(ec.f, { icon: "ended" === s2 ? t1.sY : t1.MP }), onClick: l2, isDisabled: !!e10, size: "lg", isRound: true, colorScheme: "whiteAlpha", bg: "whiteAlpha.800", color: "black", _hover: { bg: "white" } }) }) }), (g2 || p2) && (0, t.jsxs)(r.f, { position: "absolute", bottom: 4, insetStart: 2, zIndex: 1, spacing: 1, children: ["playing" === s2 && (0, t.jsx)(ee.f, { "aria-label": ep.X._({ id: "IgrLD_" }), icon: (0, t.jsx)(ec.f, { icon: t1.bs }), onClick: a2, size: "sm", isRound: true, colorScheme: "whiteAlpha", bg: "blackAlpha.600", color: "white", borderWidth: 0, boxShadow: "none", _hover: { bg: "blackAlpha.800" }, _active: { bg: "blackAlpha.800" } }), (0, t.jsx)(ee.f, { "aria-label": ep.X._({ id: "ygCKqB" }), icon: (0, t.jsx)(ec.f, { icon: t1.Qy }), onClick: c2, size: "sm", isRound: true, colorScheme: "whiteAlpha", bg: "blackAlpha.600", color: "white", borderWidth: 0, boxShadow: "none", _hover: { bg: "blackAlpha.800" }, _active: { bg: "blackAlpha.800" } })] }), m2 && (0, t.jsx)(io, { timeline: u2, playing: "playing" === s2, seek: f2, play: l2, pause: a2, subscribeTime: h2, onScrubbing: b2 })] })] });
  };
  var ia = e.i(970346), id = e.i(7820), ic = e.i(892194), iu = e.i(372764);
  let ih = () => [{ id: "c6SfcYrb2t09NHXiT80T", name: "Jarnathan", description: ep.X._({ id: "IlzLJQ" }) }, { id: "EkK5I93UQWFDigLMpZcX", name: "James", description: ep.X._({ id: "ElbWF0" }) }, { id: "1SM7GgM6IMuvQlz2BwM3", name: "Mark", description: ep.X._({ id: "VW-aaD" }) }, { id: "Gubgw9l4dtIoQA9YZHgx", name: "Brian", description: ep.X._({ id: "3OaSxw" }) }, { id: "DODLEQrClDo8wCz460ld", name: "Lauren", description: ep.X._({ id: "9JctX6" }) }, { id: "r1KmysJdVYZjJCm4mL3b", name: "Jessica", description: ep.X._({ id: "63q86v" }) }, { id: "OZxMHsGaBmV5pjMIDIn0", name: "Amy", description: ep.X._({ id: "bE6mL4" }) }, { id: "RILOU7YmBhvwJGDGjNmP", name: "Jane", description: ep.X._({ id: "CgeCJA" }) }], ip = { enabled: true, voice: "c6SfcYrb2t09NHXiT80T", tone: tL }, ig = () => (0, f.S)("videoNarration"), im = ({ voiceover: e10, setVoiceover: i2, audioPreview: s2, script: o2, canGenerate: l2, canEdit: a2, onGenerate: c2, isGenerating: u2, stage: f2, needsRun: h2, toneChanged: p2 }) => {
    let g2 = (0, ic.W)("0 0 0 3px var(--chakra-colors-sky-50), 0 2px 4px var(--chakra-colors-whiteAlpha-600)", "0 0 0 3px var(--chakra-colors-sky-900)"), m2 = h2 && l2 && a2, x2 = (0, d.useId)(), [j2, b2] = (0, d.useState)(e10.enabled);
    return (0, t.jsxs)(Q.f, { children: [(0, t.jsxs)(r.f, { children: [(0, t.jsx)(tm.f, { id: x2, children: (0, t.jsx)(eh.O, { id: "DZvr7Z" }) }), (0, t.jsx)(eY.f, {}), (0, t.jsx)(id.f, { "aria-labelledby": x2, isChecked: e10.enabled, onChange: (e11) => {
      b2(false), i2({ enabled: e11.target.checked });
    } })] }), (0, t.jsx)(ia.f, { in: e10.enabled, unmountOnExit: true, style: { overflow: j2 ? "visible" : "hidden" }, onAnimationComplete: () => b2(e10.enabled), children: (0, t.jsxs)(n.f, { spacing: 4, pt: 4, children: [(0, t.jsx)(ij, { voice: e10.voice, onChange: (e11) => i2({ voice: e11 }), audioPreview: s2 }), (0, t.jsx)(tQ, { tone: e10.tone, onChange: (e11) => i2({ tone: e11 }) }), (0, t.jsx)(th.f, { label: a2 ? l2 ? void 0 : ep.X._({ id: "kiCX_p" }) : ep.X._({ id: "OnlD4O", values: { GAMMA_ARTIFACT_PROPER_NOUN: ew.rS } }), isDisabled: l2 && a2, shouldWrapChildren: true, children: (0, t.jsx)(Y.f, { variant: "plain", isLoading: u2, loadingText: ((e11) => {
      switch (e11?.kind) {
        case "asking":
          return ep.X._({ id: "81IekY" });
        case "working":
          return e11.progress ?? ep.X._({ id: "rg35nl" });
        default:
          return ep.X._({ id: "pU56f9" });
      }
    })(f2), isDisabled: !l2 || !a2, onClick: c2, boxShadow: m2 ? g2 : void 0, children: (0, t.jsx)(eh.O, { id: "1nnTi1" }) }) }), (0, t.jsx)(eo.f, { fontSize: "sm", color: "gray.500", visibility: m2 && p2 ? "visible" : "hidden", "aria-hidden": !(m2 && p2), children: (0, t.jsx)(eh.O, { id: "1E-v6w" }) }), !u2 && (0, t.jsx)(ix, { script: o2 })] }) })] });
  }, ix = ({ script: e10 }) => {
    let i2 = (0, j.g)(T.CM);
    if ("all" === e10.state) return null;
    let r2 = e10.total - e10.withNotes;
    return (0, t.jsxs)(eW.f, { status: "none" === e10.state ? "error" : "warning", variant: "subtle", borderRadius: "md", flexDirection: "column", alignItems: "flex-start", children: [(0, t.jsx)(tu.f, { children: "none" === e10.state ? (0, t.jsx)(eh.O, { id: "xoy8hw" }) : "slide" === i2 ? (0, t.jsx)(eh.O, { id: "caupdW" }) : (0, t.jsx)(eh.O, { id: "HnlMo0" }) }), (0, t.jsx)(ez.f, { children: "none" === e10.state ? "slide" === i2 ? (0, t.jsx)(eh.O, { id: "nti8X1" }) : (0, t.jsx)(eh.O, { id: "hhJO_X" }) : "slide" === i2 ? ep.X._({ id: "MZVsgj", values: { missing: r2, 0: e10.total, 1: e10.total } }) : ep.X._({ id: "T5afdX", values: { missing: r2, 0: e10.total, 1: e10.total } }) })] });
  }, ij = ({ voice: e10, onChange: i2, audioPreview: r2 }) => {
    let s2 = ih(), { isOpen: o2, onOpen: l2, onClose: a2 } = (0, eN.f)(), { getRootProps: d2, getRadioProps: c2 } = (0, tg.f)({ name: "videoVoiceoverVoice", value: e10, onChange: (e11) => {
      i2(e11), a2();
    } }), { stop: u2 } = r2;
    return (0, t.jsxs)(n.f, { spacing: 2, children: [(0, t.jsx)(eo.f, { fontSize: "sm", color: "gray.600", children: (0, t.jsx)(eh.O, { id: "M7wAdb" }) }), (0, t.jsxs)(eO.f, { placement: "bottom-start", isLazy: true, matchWidth: true, isOpen: o2, onOpen: l2, onClose: () => {
      u2(), a2();
    }, children: [(0, t.jsx)(eR.f, { children: (0, t.jsx)(Y.f, { variant: "plain", boxShadow: "none", w: "100%", textAlign: "start", rightIcon: (0, t.jsx)(ec.f, { icon: ed.es }), children: (0, t.jsx)(Q.f, { as: "span", flex: 1, children: s2.find(({ id: t10 }) => t10 === e10)?.name }) }) }), (0, t.jsx)(e_.f, { borderRadius: "md", boxShadow: "lg", w: "100%", children: (0, t.jsx)(eE.f, { p: 2, maxH: 80, overflowY: "auto", children: (0, t.jsx)(n.f, { spacing: 2, ...d2(), children: s2.map(({ id: e11, name: i3, description: n2 }) => {
      let s3 = `/media/video-voiceover/${e11}.mp3`, o3 = r2.playing === s3;
      return (0, t.jsxs)(Q.f, { position: "relative", children: [(0, t.jsx)(tv.h, { ...c2({ value: e11 }), label: i3, description: n2 }), (0, t.jsx)(ee.f, { position: "absolute", insetEnd: 2, top: "50%", transform: "translateY(-50%)", variant: "ghost", size: "sm", isRound: true, "aria-label": o3 ? ep.X._({ id: "X2qCcy", values: { name: i3 } }) : ep.X._({ id: "oqbqRl", values: { name: i3 } }), icon: (0, t.jsx)(ec.f, { icon: o3 ? t1.Qy : t1.MP }), onClick: () => r2.toggle(s3) })] }, e11);
    }) }) }) })] })] });
  }, ib = ({ closePanel: e10 }) => {
    let { editor: r2 } = (0, z.U)(), n2 = (0, j.g)(p.Q), s2 = (0, tC.f)(r2), o2 = (0, tp.f)({ base: "calc(100% - 1rem)", lg: "auto" });
    return r2 && n2 ? (0, t.jsx)(l.f, { isDark: false, children: (0, t.jsx)(tx.f, { bgColor: "white", w: "100%", "data-panelid": "video", pt: 4, children: (0, t.jsxs)(i.f, { direction: "column", "data-testid": "video-drawer", onKeyDown: s2, h: o2, overflowX: "hidden", w: "100%", children: [(0, t.jsxs)(i.f, { position: "relative", pb: 4, px: 6, children: [(0, t.jsx)(i.f, { flex: 1, children: (0, t.jsx)(tj.f, { children: (0, t.jsx)(eh.O, { id: "vSJd18" }) }) }), (0, t.jsx)(tf.f, { onClick: e10 })] }), (0, t.jsx)(i.f, { overflowY: "auto", direction: "column", h: "100%", flex: 1, px: 6, children: (0, t.jsx)(iv, { doc: n2, editor: r2 }, n2.id) })] }) }) }) : null;
  };
  ib.panelPosition = "right", ib.panelName = "video", ib.minWidth = 400;
  let iv = ({ doc: e10, editor: i2 }) => {
    let s2 = "basic", { getRootProps: o2, getRadioProps: l2 } = (0, tg.f)({ name: "videoExportType", value: s2 }), [a2, c2] = ((e11) => {
      let t10 = ig(), i3 = (0, j.g)((e12) => (0, T.Fk)(e12).settings?.videoVoiceover), r2 = (0, j.g)(T.T0), [n2, s3] = (0, d.useState)({}), o3 = { ...ip, ...i3, ...r2 ? void 0 : n2 };
      return t10 || (o3.enabled = false), ih().some(({ id: e12 }) => e12 === o3.voice) || (o3.voice = ip.voice), [o3, (t11) => {
        r2 ? (0, iu.m)(e11, { videoVoiceover: { ...ip, ...(0, iu._)(e11).settings?.videoVoiceover, ...t11 } }) : s3((e12) => ({ ...e12, ...t11 }));
      }];
    })(i2), u2 = (0, j.g)(T.T0), f2 = (0, d.useMemo)(() => u2 ? a2 : { ...a2, enabled: false }, [u2, a2]), h2 = ig(), p2 = u2 && h2, g2 = (0, e2.T)(), m2 = (() => {
      let e11 = (0, d.useRef)(null), [t10, i3] = (0, d.useState)(null), r2 = (0, d.useCallback)(() => {
        e11.current?.pause(), e11.current = null, i3(null);
      }, []);
      return (0, d.useEffect)(() => r2, [r2]), { playing: t10, toggle: (n2) => {
        let s3 = t10 === n2;
        if (r2(), s3) return;
        let o3 = new Audio(n2), l3 = () => {
          e11.current === o3 && r2();
        };
        o3.onended = l3, o3.onerror = l3, e11.current = o3, i3(n2), o3.play().catch(l3);
      }, stop: r2 };
    })(), x2 = (({ editor: e11, docId: t10, tone: i3 }) => {
      let r2 = (0, tS.r)({ editor: e11, selector: ({ editor: e12 }) => {
        let t11, i4, r3;
        return t11 = 0, i4 = 0, e12.state.doc.firstChild?.forEach((e13) => {
          if (!(0, tA.U)(e13) || e13.attrs.hidden) return;
          t11++;
          let r4 = e13.lastChild;
          null !== r4 && (0, t_.j)(r4) && r4.textContent.trim().length > 0 && i4++;
        }), r3 = 0 === i4 ? "none" : i4 < t11 ? "some" : "all", { total: t11, withNotes: i4, state: r3, key: `${t11}:${i4}` };
      }, equalityFn: (e12, t11) => e12.key === t11?.key }), n2 = (0, j.g)(T.CM), s3 = (0, j.g)(T.T0), o3 = (0, tI.b)(), { enabled: l3, submitDeck: a3 } = (0, tE.f)(), c3 = (0, e2.T)(), u3 = (0, el.f)(), [f3, h3] = (0, d.useState)(null), [p3, g3] = (0, d.useState)(false), [m3, x3] = (0, d.useState)(null), [b3, v3] = (0, d.useState)(0), y3 = (0, d.useRef)(false), w3 = (0, d.useRef)(null);
      (0, d.useEffect)(() => (y3.current = false, () => {
        y3.current = true, w3.current?.();
      }), []);
      let C3 = (0, tk.s)(), S3 = (0, d.useRef)((({ timeoutMs: e12, setTimer: t11 = setTimeout, clearTimer: i4 = clearTimeout }) => {
        let r3 = null, n3 = [];
        return { set(e13) {
          if (r3 = e13, null === e13) return;
          let t12 = n3;
          n3 = [], t12.forEach((t13) => t13(e13));
        }, wait: () => null !== r3 ? Promise.resolve(r3) : new Promise((r4) => {
          let s4 = t11(() => {
            n3 = n3.filter((e13) => e13 !== o4), r4(null);
          }, e12), o4 = (e13) => {
            i4(s4), r4(e13);
          };
          n3.push(o4);
        }) };
      })({ timeoutMs: 18e4 })).current;
      S3.set(C3?.harnessSessionId ? C3 : null);
      let k3 = l3 && s3 && null !== o3, O3 = (0, d.useRef)(0), E3 = async () => {
        let e12 = ++O3.current, s4 = () => e12 === O3.current && !y3.current;
        w3.current?.(), g3(true), h3(i3), x3({ kind: "starting" });
        try {
          if (!k3) throw Error("the agent chat is not available");
          c3?.track(e8.o.VIDEO_NARRATION_REQUESTED, { doc_id: t10, cards: r2.total, cards_with_notes: r2.withNotes, tone: i3 });
          let e13 = C3?.harnessSessionId ? C3 : null, o4 = e13 ? tN(e13.client.store.getState().agents[e13.harnessSessionId]?.state.messages ?? []).length : 0, l4 = ((e14, t11) => {
            let i4, { name: r3, description: n3 } = (i4 = tF())[tX(i4, t11)];
            return ["slide" === e14 ? ep.X._({ id: "A74nGk" }) : ep.X._({ id: "_7jjjE" }), ep.X._({ id: "c6TTsD", values: { name: r3, description: n3 } })].join("\n");
          })(n2, i3);
          try {
            await a3(l4);
          } catch (e14) {
            if (!s4()) return;
            u3({ status: "warning", title: e14 instanceof Error && e14.message ? e14.message : ep.X._({ id: "7nM8sa" }) });
            return;
          }
          let d2 = await S3.wait();
          if (!s4()) return;
          if (!d2) return void u3({ status: "warning", title: ep.X._({ id: "hMH_MU" }) });
          let f4 = await (({ client: e14, harnessSessionId: i4 }, r3, n3) => new Promise((s5) => {
            let o5 = (({ onStage: e15, onEnd: t11, setTimer: i5 = setTimeout, clearTimer: r4 = clearTimeout }) => {
              let n4, s6 = false, o6 = { kind: "starting" }, l6 = false, a5 = null, d4 = null, c4 = (e16) => {
                s6 || (s6 = true, r4(n4), t11(e16));
              }, u4 = (e16) => {
                r4(n4), n4 = i5(() => c4({ kind: "timeout", stage: o6.kind }), e16);
              }, f5 = (t12) => {
                o6 = t12, e15(t12);
              };
              return u4(6e4), { update(e16) {
                if (!s6) switch (e16.kind) {
                  case "done":
                    c4({ kind: "done", details: e16.details });
                    return;
                  case "asking":
                    "asking" !== o6.kind && (r4(n4), f5({ kind: "asking" }));
                    return;
                  case "working":
                    ("working" !== o6.kind || d4 !== e16.progress) && (d4 = e16.progress, u4(6e5), f5({ kind: "working", progress: e16.progress }));
                    return;
                  case "queued":
                    e16.streaming ? (r4(n4), a5 = null) : e16.activity !== a5 && (a5 = e16.activity, u4(6e4));
                    return;
                  case "idle":
                    "asking" === o6.kind ? (l6 = false, a5 = null, u4(6e4), f5({ kind: "starting" })) : "working" === o6.kind && (l6 = true, a5 = null, u4(6e4), f5({ kind: "starting" })), e16.streaming ? (l6 = true, e16.activity !== a5 && (a5 = e16.activity, u4(6e4))) : l6 && c4({ kind: "ended" });
                }
              }, cancel() {
                c4({ kind: "cancelled" });
              } };
            })({ onStage: (e15) => {
              y3.current || x3(e15);
            }, onEnd: (e15) => {
              d3(), w3.current === l5 && (w3.current = null), s5(e15);
            } }), l5 = () => o5.cancel();
            w3.current = l5;
            let a4 = () => {
              let s6 = e14.store.getState(), l6 = s6.uiSessions[i4], a5 = l6 ? (0, tO.E)(l6) : void 0;
              o5.update((({ agent: e15, since: t11, request: i5, formOpen: r4, docId: n4 }) => {
                if (!e15) return { kind: "queued", streaming: false, activity: "" };
                let s7 = tN(e15.messages).slice(t11);
                e15.streamingMessage && s7.push(e15.streamingMessage);
                let o6 = e15.streamingMessage ? JSON.stringify(e15.streamingMessage.content).length : 0, l7 = `${s7.length}:${o6}`, a6 = s7.findLastIndex((e16) => "user" === e16.role && (0, tT.f)(e16.content).includes(i5));
                if (a6 < 0) return { kind: "queued", streaming: e15.isStreaming, activity: l7 };
                let d4 = s7.slice(a6);
                for (let e16 of d4) {
                  let t12 = (0, tP.f)(e16);
                  if (t12?.type !== "narration") continue;
                  let i6 = tz(t12.details);
                  if (i6?.pageId === n4) return { kind: "done", details: i6 };
                }
                let c4 = new Set(e15.pendingToolCalls);
                for (let t12 of d4) if ("assistant" === t12.role) for (let i6 of t12.content) {
                  if ("toolCall" !== i6.type || "write_narration" !== i6.name || !c4.has(i6.id) || (0, tD.f)(i6).pageId !== n4) continue;
                  let t13 = e15.toolUpdates[i6.id];
                  return { kind: "working", progress: "string" == typeof t13?.text ? t13.text : null };
                }
                return r4 && !e15.isStreaming ? { kind: "asking" } : { kind: "idle", streaming: e15.isStreaming, activity: l7 };
              })({ agent: s6.agents[i4]?.state, since: r3, request: n3, formOpen: a5?.status === "open", docId: t10 }));
            }, d3 = e14.store.subscribe(a4);
            a4();
          }))(d2, o4, l4);
          if (!s4() || (c3?.track(e8.o.VIDEO_NARRATION_COMPLETED, { doc_id: t10, end: f4.kind, status: "done" === f4.kind ? f4.details.status : void 0, written: "done" === f4.kind ? f4.details.cardIds.length : 0, skipped: "done" === f4.kind ? f4.details.skippedCardIds.length : 0 }), "cancelled" === f4.kind)) return;
          if ("done" === f4.kind && f4.details.cardIds.length > 0 && v3((e14) => e14 + 1), "done" !== f4.kind) return void u3({ status: "warning", title: ep.X._({ id: "H1bj7N" }) });
          "failed" === f4.details.status && u3({ status: f4.details.cardIds.length > 0 ? "warning" : "error", title: f4.details.cardIds.length > 0 ? ep.X._({ id: "L3Rxat" }) : ep.X._({ id: "APhZgw" }) });
        } catch (e13) {
          if (!s4()) return;
          console.warn("[narration-script]", e13), u3({ status: "error", title: ep.X._({ id: "7nM8sa" }) });
        } finally {
          s4() && (g3(false), x3(null));
        }
      };
      return { script: r2, canGenerate: k3, canEdit: s3, generating: p3, stage: m3, runs: b3, generate: E3, needsRun: f3 !== i3, toneChanged: null !== f3 && f3 !== i3 };
    })({ editor: i2, docId: e10.id, tone: f2.tone }), b2 = f2.enabled ? x2.generating ? ep.X._({ id: "uY4UhZ" }) : "none" === x2.script.state ? ep.X._({ id: "c8nGLb" }) : void 0 : void 0, v2 = f2.enabled ? [s2, f2.voice, x2.runs].join("|") : [s2, "silent"].join("|"), [y2, w2] = (0, d.useState)([]), [C2, S2] = (0, d.useState)(null), k2 = y2.includes(v2), O2 = null !== C2 && v2 === C2, E2 = b2 ?? (O2 ? ep.X._({ id: "v9f_r1" }) : k2 ? ep.X._({ id: "3ZIwgs" }) : void 0), I2 = ep.X._({ id: "yWAT8D" }), _2 = (0, d.useCallback)(() => {
      w2((e11) => [...e11, v2]), S2(v2);
    }, [v2]), A2 = (0, d.useMemo)(() => ({ videoType: s2, voiceover: f2.enabled }), [s2, f2.enabled]), R2 = (0, d.useMemo)(() => f2.enabled ? { voiceId: f2.voice } : void 0, [f2.enabled, f2.voice]), { handleExport: P2, exportInProgress: D2 } = (0, tw.z)({ doc: e10, source: "video_panel", editor: i2, format: "video", formatLabel: I2, voiceOver: R2, onExportQueued: _2, analyticsProperties: A2 });
    return (0, t.jsxs)(n.f, { spacing: 6, pb: 6, children: [(0, t.jsxs)(n.f, { spacing: 2, children: [(0, t.jsx)(tm.f, { children: (0, t.jsx)(eh.O, { id: "UEOR2s" }) }), (0, t.jsxs)(r.f, { spacing: 2, ...o2(), children: [(0, t.jsx)(tv.h, { ...l2({ value: "basic" }), label: (0, t.jsx)(eh.O, { id: "GkAbuh" }), description: (0, t.jsx)(eh.O, { id: "V6ZYm1" }) }), (0, t.jsx)(tv.h, { ...l2({ value: "cinematic" }), isDisabled: true, label: (0, t.jsx)(eh.O, { id: "4n3AJL" }), description: (0, t.jsx)(eh.O, { id: "OjibyS" }), tooltip: (0, t.jsx)(eh.O, { id: "AUYALh" }) })] })] }), p2 && (0, t.jsx)(im, { voiceover: f2, setVoiceover: (t10) => {
      c2(t10), void 0 !== t10.enabled && g2?.track(e8.o.VIDEO_VOICEOVER_TOGGLED, { doc_id: e10.id, enabled: t10.enabled }), void 0 !== t10.voice && g2?.track(e8.o.VIDEO_VOICEOVER_VOICE_CHANGED, { doc_id: e10.id, voice: t10.voice }), void 0 !== t10.tone && g2?.track(e8.o.VIDEO_VOICEOVER_TONE_CHANGED, { doc_id: e10.id, tone: t10.tone });
    }, audioPreview: m2, script: x2.script, canGenerate: x2.canGenerate, canEdit: x2.canEdit, onGenerate: x2.generate, isGenerating: x2.generating, stage: x2.stage, needsRun: x2.needsRun, toneChanged: x2.toneChanged }), (0, t.jsx)(il, { editor: i2, docId: e10.id, voiceover: f2, blockedReason: b2 }), (0, t.jsxs)(n.f, { spacing: 2, children: [(0, t.jsx)(tm.f, { children: (0, t.jsx)(eh.O, { id: "GS-Mus" }) }), (0, t.jsx)(th.f, { label: E2, isDisabled: !E2, children: (0, t.jsx)(Q.f, { w: "100%", children: (0, t.jsx)(tb.f, { formatLabel: I2, icon: ty.f.video.icon, accentColor: ty.f.video.accentColor, onClick: P2, exportInProgress: D2, isDisabled: !!E2, isFullWidth: true, customLabel: ep.X._({ id: "PZNuMe" }) }) }) }), O2 && (0, t.jsxs)(eW.f, { status: "info", borderRadius: "md", alignItems: "flex-start", mt: 2, children: [(0, t.jsx)(tc.f, {}), (0, t.jsxs)(Q.f, { children: [(0, t.jsx)(tu.f, { children: (0, t.jsx)(eh.O, { id: "v9f_r1" }) }), (0, t.jsx)(ez.f, { children: (0, t.jsx)(eh.O, { id: "Ds1kt8" }) })] })] }), k2 && !O2 && (0, t.jsxs)(eW.f, { status: "info", borderRadius: "md", alignItems: "flex-start", mt: 2, children: [(0, t.jsx)(tc.f, {}), (0, t.jsxs)(Q.f, { children: [(0, t.jsx)(tu.f, { children: (0, t.jsx)(eh.O, { id: "3ZIwgs" }) }), (0, t.jsx)(ez.f, { children: f2.enabled ? (0, t.jsx)(eh.O, { id: "-p1jui" }) : (0, t.jsx)(eh.O, { id: "VxvT-O" }) })] })] })] })] });
  };
  e.s(["f", 0, () => {
    let { togglePanel: e10 } = (0, ta.U)(ib);
    (0, d.useEffect)(() => td.f.on("open", () => e10({ override: "open" })), [e10]);
  }], 824335);
}, 684386, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), r = e.i(613616), n = e.i(892194), s = e.i(524473), o = e.i(541075), l = e.i(358280), a = e.i(41158), d = e.i(191788), c = e.i(72382);
  e.i(677232);
  var u = e.i(900910);
  e.i(742004);
  var f = e.i(529363), h = e.i(103104), p = e.i(307591), g = e.i(61791), m = e.i(379601);
  let x = (0, d.memo)(function({ isInOfflineMode: e2, docId: d2 }) {
    let x2 = (0, n.W)("linear(to-b, sky.50 0%, white 60%)", "linear(to-b, gray.800 0%, gray.900 60%)"), j = (0, t.jsx)(l.O, { id: "fuOhV7", values: { GAMMA_ARTIFACT_PROPER_NOUN: h.rS } }), b = (0, t.jsx)(i.f, { as: a.default, href: "/", variant: "ghost", leftIcon: (0, t.jsx)(o.f, { icon: s.jK }), children: (0, t.jsx)(l.O, { id: "RWLG6K" }) });
    return (0, t.jsxs)(r.f, { flex: 1, alignItems: "center", justifyContent: "center", p: 6, bgGradient: x2, children: [(0, t.jsx)(m.f, { redirectToBestNewUserLandingSpot: true }), e2 ? (0, t.jsx)(p.f, { isInOfflineMode: true, description: (0, t.jsx)(l.O, { id: "BBDdvg", values: { GAMMA_ARTIFACT_PROPER_NOUN: h.rS } }), size: "lg", bg: "none" }) : (0, t.jsxs)(t.Fragment, { children: [d2 ? (0, t.jsx)(g.f, { resourceType: "doc", resourceId: d2, title: j, footer: b }) : (0, t.jsx)(c.f, { size: "md", title: j, children: b }), (0, t.jsx)(u.f, { children: (0, t.jsx)(f.f, { showShortcuts: false }) })] })] });
  });
  e.s(["f", 0, x]);
}, 150025, 958374, 212077, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(743373), r = e.i(613616), n = e.i(887527), s = e.i(620020), o = e.i(358280), l = e.i(979021), a = e.i(949125), d = e.i(191788), c = e.i(304521), u = e.i(15464), f = e.i(418755);
  e.i(254884);
  var h = e.i(753801), p = e.i(551880), g = e.i(977581), m = e.i(746616), x = e.i(379457);
  let j = () => {
    let e2 = (0, s.f)(), l2 = (0, f.t)();
    return (0, d.useCallback)(({ collaborator: s2, localIsFollowing: a2, localIsAttached: d2 }) => {
      let u2 = { attached: true };
      a2 ? d2 ? u2.following = null : e2.closeAll() : (u2.following = s2.sessionId, e2.closeAll(), e2({ duration: 2e3, position: "bottom", render: function() {
        return (0, t.jsxs)(r.f, { bg: "gray.50", p: 3, px: 6, align: "center", borderRadius: "md", shadow: "md", children: [(0, t.jsx)(i.E, { size: "sm", src: s2.profileImageUrl, border: `solid 2px ${s2.color}`, color: (0, c.default)(s2.color).isDark() ? "white" : "black", bg: s2.color }), (0, t.jsx)(n.f, { ml: 2, children: (0, t.jsx)(o.O, { id: "lULvWe", values: { 0: s2.name } }) })] });
      } })), console.debug(`[CollaboratorsPanel] Clicked on collaborator ${s2.name}. Setting following to ${u2}`), l2((0, p._r)(u2));
    }, [e2, l2]);
  };
  e.s(["h", 0, j, "z", 0, ({ editor: e2, collaborators: t2, user: i2 }) => {
    let r2 = (0, d.useRef)(false), n2 = j(), s2 = new URLSearchParams(window.location.search), o2 = s2.get("following_id"), l2 = s2.get("follow_on_start");
    (0, d.useEffect)(() => {
      if (r2.current || !l2 || i2?.id === o2 || !e2) return;
      let s3 = t2.find((e3) => e3.id === o2);
      s3 && (n2({ collaborator: s3, localIsAttached: false, localIsFollowing: false }), r2.current = true);
    }, [o2, l2, e2, t2, i2, n2]);
  }, "e", 0, (e2, t2 = "body") => {
    let i2 = (0, f.t)(), r2 = (0, h.a)("editor"), n2 = (0, u.M)(), s2 = (0, f.g)(p.La, a.default), o2 = (0, f.g)(p.oC, a.default), c2 = !!o2?.pos;
    (0, d.useEffect)(() => {
      if (!e2) return;
      let t3 = (0, l.default)(() => {
        s2 && i2((0, p._r)({ attached: false }));
      }, 500, { leading: true }), r3 = (0, x.x)({ topOffset: 100, requiredCookie: "spotlightScrollDebug=true" });
      return document.addEventListener("wheel", t3, true), () => {
        r3(), t3.cancel(), document.removeEventListener("wheel", t3, true);
      };
    }, [e2, i2, s2, c2, t2]);
    let j2 = (0, f.g)(p.Vu, a.default);
    (0, d.useEffect)(() => {
      if (!e2 || j2) return;
      let t3 = (0, l.default)(() => {
        if (r2.inProgress) return;
        let t4 = (0, g.F)(e2, 100, n2);
        t4 ? i2((0, p.Q2)(t4)) : console.debug("[useHandleScrollAndSelectionChange][handleScroll] Unable to find topPosPct.");
      }, 250, { trailing: true, maxWait: 500 }), s3 = (0, l.default)(() => {
        if (e2.state.selection instanceof m.f) return;
        let t4 = document.querySelector(r2.scrollSelector || ""), n3 = t4?.getBoundingClientRect(), s4 = e2.state.selection.from, o3 = (0, g.Q)(e2, s4);
        if (!t4 || !n3 || !o3) return void console.debug("[useHandleScrollAndSelectionChange][handleSelectionChange] missing data", { domNodeToUse: o3 });
        let l2 = o3.getBoundingClientRect(), a2 = parseFloat(((e2.view.coordsAtPos(s4).top - l2.y) / l2.height).toFixed(2));
        i2((0, p.Q2)({ pos: s4, pct: a2 }));
      }, 250, { trailing: true, maxWait: 500 });
      return t3(), e2.on("selectionUpdate", s3), window.addEventListener("scroll", t3, true), () => {
        e2.off("selectionUpdate", s3), window.removeEventListener("scroll", t3, true);
      };
    }, [e2, i2, r2, j2, n2]);
  }], 150025);
  var b = e.i(428683), v = e.i(349904), y = e.i(147349), w = e.i(755453), C = e.i(708378);
  e.i(185340);
  var S = e.i(727961);
  e.i(144786);
  var k = e.i(849187), O = e.i(5e4), E = e.i(82050), I = e.i(103104), _ = e.i(180939);
  e.i(484484);
  var A = e.i(29704), R = e.i(768050), T = e.i(657729);
  e.i(11821);
  var P = e.i(906857), D = e.i(322528);
  e.i(615835);
  var M = e.i(25747), W = e.i(969641);
  e.i(734710);
  var z = e.i(78387), N = e.i(468738);
  e.i(910287);
  var L = e.i(88279);
  let F = (0, e.i(256266).r)() ? 6 : { base: "220px", lg: 6 }, X = () => {
    let { docId: e2 } = (0, L.U)(), i2 = (0, N.T)(), s2 = (0, d.useCallback)(() => {
      i2?.track(z.o.SHARED_PAGE_END_OF_DECK_CTA_CLICK, { doc_id: e2 }), window.open("/signup?utm_source=gamma&utm_content=shared_doc_end_of_deck", "_blank");
    }, [i2, e2]);
    return (0, t.jsxs)(r.f, { align: "center", justify: "center", flexWrap: "wrap", position: "relative", bg: "blue.800", color: "white", ps: 6, pe: F, py: 4, w: "100%", gap: 3, children: [(0, t.jsx)(n.f, { fontSize: "sm", fontWeight: "medium", textAlign: "center", children: (0, t.jsx)(o.O, { id: "5iq7NF", values: { GAMMA_PROPER_NOUN: I.Wk } }) }), (0, t.jsx)(W.f, { size: "sm", fontWeight: "medium", onClick: s2, variant: "outline", bg: "white", flexShrink: 0, children: (0, t.jsx)(o.O, { id: "XO628f" }) })] });
  };
  var U = e.i(610362);
  let B = "sessionId1", G = w.Extension.create({ addStorage: () => ({ user: {} }), addCommands() {
    return { user: (e2) => () => {
      let t2 = (0, f.R)();
      return this.storage.user = (0, C.default)({}, this.storage.user, e2), t2.dispatch((0, p.G)({ sessionId: B })), t2.dispatch((0, p.Lo)({ collaborators: [this.storage.user] })), true;
    } };
  } });
  e.s(["f", 0, ({ docId: e2, snapshotId: i2, scrollingParentSelector: n2, showNavigationControls: s2, onCreate: l2, theme: a2, hideMadeWithGammaBadge: c2 = false }) => {
    let [u2] = (0, d.useState)(() => [R.f, P.z.configure({ scrollerSelector: n2 }), G, T.y]), { user: h2, isUserLoading: p2, anonymousUser: g2, color: m2 } = (0, M.G)(), { getPassword: x2 } = (0, O.f)(), [j2, w2] = (0, d.useState)(), { data: C2, loading: W2, error: z2 } = (0, S.nc)({ variables: { snapshotId: i2, password: x2(e2) }, skip: !i2 }), N2 = (0, f.g)(E.Q), L2 = (0, f.g)(E.A), F2 = (0, k.S)("sharedPageActivation"), H2 = (0, _.r)(L2), V2 = window !== window.top, $2 = !h2 && F2 && false === H2 && !V2;
    (0, d.useEffect)(() => {
      p2 || !j2 || j2.isDestroyed || j2.commands.user({ id: h2?.id || g2.id, color: m2.value, sessionId: B, idleSince: null, name: h2?.displayName || g2.displayName || "", profileImageUrl: h2?.profileImageUrl || "", isReady: !p2 });
    }, [j2, h2, m2, p2, g2]);
    let K2 = C2 && void 0 !== C2.snapshot && !W2 && N2, q2 = C2?.snapshot?.content?.meta?.format === "html";
    return (0, t.jsxs)(b.f, { flex: "1", height: "100%", children: [!K2 || z2 || q2 ? (0, t.jsxs)(r.f, { direction: "column", height: "100%", flex: "1", bg: "gray.50", alignItems: "center", justifyContent: "center", children: [!K2 && (0, t.jsx)(y.f, {}), K2 && q2 && !z2 && (0, t.jsx)(v.V, { h: "100%", children: (0, t.jsx)(o.O, { id: "zvBF1L" }) }), z2 && (0, t.jsxs)(v.V, { h: "100%", children: ["There was an error loading this ", I.rS, ":", " ", z2.message] })] }) : (0, t.jsx)(b.f, { "data-testid": "public-non-collaborative-editor-wrapper-inner", transitionProperty: "common", transitionDuration: "750ms", transitionTimingFunction: "ease-out", opacity: +!!K2, children: (0, t.jsx)(A.f, { doc: N2, editorId: "main", docId: e2, theme: a2 || void 0, extensions: u2, showNavigationControls: s2, onCreate: ({ editor: e3 }) => {
      w2(e3), setTimeout(() => {
        l2 && l2(e3);
      }, 10);
    }, readOnly: true, initialContent: C2.snapshot?.content.default, scrollingParentSelector: n2 }) }), j2 && (0, t.jsx)(D.f, { editor: j2, backoffFactor: 2 }), !c2 && (0, t.jsx)(U.f, { docWorkspace: L2 }), $2 && (0, t.jsx)(X, {})] });
  }], 958374);
  var H = e.i(441224), V = e.i(422276);
  e.i(500711);
  var $ = e.i(500190), K = e.i(615393);
  e.i(905506);
  var q = e.i(267158), J = e.i(576897);
  let Q = { [K.f.DOC_VIEW]: "doc", [K.f.SLIDE_VIEW]: "present", [K.f.DOC_PREVIEW]: "preview" }, Y = Object.fromEntries(Object.entries(Q).map(([e2, t2]) => [t2, e2]));
  e.s(["f", 0, (e2, { disabled: t2 = false } = {}) => {
    let i2 = (0, V.p)(), r2 = (0, J.X)().mode, n2 = (0, f.g)(p.C9), s2 = (0, d.useRef)(void 0), o2 = (0, d.useCallback)((e3) => {
      if (t2) return;
      let i3 = e3 || n2, { mode: r3 } = (0, J.X)(), s3 = Q[i3];
      r3 !== s3 && (0, $.K)({ query: { ...(0, J.X)(), mode: s3 }, emitChange: false });
    }, [n2, t2]);
    (0, H.f)(() => {
      e2 && s2.current !== e2 || o2();
    }, [n2, t2]), (0, d.useEffect)(() => $.e.on("changed", () => o2()), [o2]), (0, q.f)(function() {
      if (!e2 || t2 || s2.current === e2) return;
      s2.current = e2;
      let n3 = Y[r2], { cardId: l2 } = (0, J.h)();
      n3 === K.f.SLIDE_VIEW && (l2 ? (console.debug("[useQuerySync] initializeModeFromQuery - Entering slide view -> spotlightCardById:", l2), e2.commands.spotlightCardById(l2)) : (console.debug("[useQuerySync] initializeModeFromQuery - Entering slide view -> spotlightCurrentCard"), e2.commands.spotlightCurrentCard())), n3 && i2((0, p.J6)({ mode: n3 })), o2(n3);
    }, [e2, t2, i2, r2, o2], [e2, t2]);
  }], 212077);
}, 937600, (e) => {
  "use strict";
  e.s(["C", () => y, "v", () => v]);
  var t = e.i(391398), i = e.i(620020), r = e.i(358280), n = e.i(28561), s = e.i(191788), o = e.i(103104), l = e.i(418755);
  e.i(254884);
  var a = e.i(753801), d = e.i(131339);
  e.i(75524);
  var c = e.i(353865), u = e.i(622758), f = e.i(265304), h = e.i(551880), p = e.i(977581);
  e.i(936221);
  var g = e.i(88279), m = e.i(382136), x = e.i(379457);
  let j = (0, n.default)("mod+S"), b = (0, n.default)("mod+shift+O"), v = () => {
    let e2 = (0, i.f)(), { editor: n2 } = (0, g.U)(), l2 = !(0, m.c)();
    (0, s.useEffect)(() => {
      let i2 = (i3) => {
        (!l2 || n2 && (0, p.y)(n2)) && j(i3) && (i3.preventDefault(), e2.isActive("save_toast") || e2({ id: "save_toast", title: (0, t.jsx)(r.O, { id: "w0nuvK", values: { GAMMA_PROPER_NOUN: o.Wk } }), status: "success", duration: 5e3, isClosable: true }));
      }, s2 = (0, x.x)({ requiredCookie: "cardCollapseDebug=true" });
      return window.addEventListener("keydown", i2), () => {
        s2?.(), window.removeEventListener("keydown", i2);
      };
    }, [n2, l2, e2]);
  }, y = () => {
    let e2 = (0, l.Q)(), t2 = (0, l.t)(), { editor: i2 } = (0, g.U)(), r2 = !(0, m.c)();
    (0, s.useEffect)(() => {
      if (!i2) return;
      let n2 = (n3) => {
        if (r2 && !(0, p.y)(i2) || !b(n3)) return;
        n3.preventDefault();
        let s2 = e2.getState(), { cardIdMap: o2, cardIds: l2, memoState: { expandedCards: a2 } } = s2.TipTap, c2 = (0, h.US)(s2), { total: u2, expanded: f2, cardIds: g2 } = l2.reduce((e3, t3) => {
          let i3 = true === a2[t3], r3 = o2.parents[t3] || [], n4 = r3.length > 0, s3 = !c2 || r3.includes(c2);
          return n4 && s3 && (e3.cardIds.push(t3), e3.total++, e3.expanded += +!!i3), e3;
        }, { total: 0, expanded: 0, cardIds: [] });
        t2((0, h.Yp)({ disable: true })), setTimeout(() => {
          t2((0, h.Yp)({ disable: false }));
        }, 100);
        let m2 = u2 === f2;
        w(i2, 100, !m2), (0, d.X)(g2, m2);
      };
      return window.addEventListener("keydown", n2), () => {
        window.removeEventListener("keydown", n2);
      };
    }, [t2, i2, r2, e2]);
  }, w = (e2, t2, i2) => {
    let r2, n2 = (0, a.b)("editor");
    for (let t3 = 200; t3 > 0; t3 -= 25) {
      let i3, s3 = (0, p.x)(e2, n2.scrollSelector, t3);
      s3.pos?.pos && (e2.state.doc.nodeAt(s3.pos.pos) ? i3 = s3.pos.pos : e2.state.doc.nodeAt(s3.pos.inside) && (i3 = s3.pos.inside), i3 && (!r2 || i3 > r2) && (r2 = i3));
    }
    if (!r2) return void console.warn("[pinPageDuringAnimation] No result for getTopCenterIshNode");
    let s2 = C(e2, r2, i2);
    if (!s2) return void console.warn("[pinPageDuringAnimation] No element for getElementToPin");
    (0, x.w)({ element: s2, requiredCookie: "cardCollapseDebug=true" });
    let o2 = +/* @__PURE__ */ new Date(), l2 = n2.scroller.scrollTop, d2 = (0, x.d)(s2, n2.scrollSelector), c2 = l2 - d2, u2 = c2 < 0 ? 0 : Math.max(c2 + 200, 0), f2 = () => {
      if (!s2) return;
      let e3 = (0, x.d)(s2, n2.scrollSelector);
      n2.scroller.scroll({ top: l2 + (e3 - d2 - u2) }), /* @__PURE__ */ new Date() - o2 < t2 && requestAnimationFrame(f2);
    };
    f2();
  }, C = (e2, t2, i2) => {
    let r2 = e2.state.doc.resolve(t2), n2 = e2.state.doc.nodeAt(t2), s2 = (0, p.Q)(e2, t2);
    if (!n2) return void console.warn("[getElementToPin] nodeAt null for $pos", r2);
    let o2 = (0, p.i)(r2, () => true).reverse();
    for (o2.push({ start: r2.start(r2.depth + 1), pos: t2, depth: r2.depth, node: n2 }); o2.length; ) {
      let t3 = o2.shift();
      if (!t3) continue;
      let r3 = (0, c.U)(t3.node), n3 = (0, u.R)(t3.node), l2 = (0, f.b)(t3.node), a2 = r3 || t3.node.isAtom ? t3.pos : t3.start;
      if (s2 = (0, p.Q)(e2, a2), !i2 && r3 && t3.depth > 2 || n3 || l2) break;
    }
    for (; s2?.offsetParent === null && s2.parentElement; ) s2 = s2.parentElement;
    return s2;
  };
}, 600076, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(40317), r = e.i(404529), n = e.i(531768), s = e.i(147349), o = e.i(918228), l = e.i(887527), a = e.i(620020), d = e.i(182535), c = e.i(358280), u = e.i(755453), f = e.i(191788), h = e.i(167062), p = e.i(746918), g = e.i(586044), m = e.i(185718), x = e.i(922716), j = e.i(929508), b = e.i(402261);
  let v = `
<HEAD>
  <format>deck</format>
  <page-setup>
    <card-dimensions>16x9</card-dimensions>
    <card-margins>
      <top-left type="text">Test Company</top-left>
      <top-center type="card-numbers" start-index="1" start-number="1" />
      <top-right type="theme-logo" />
      <bottom-center type="text">Confidential - Mock Stream Test</bottom-center>
    </card-margins>
    <theme id="marine" />
  </page-setup>
</HEAD>

<section image-layout="blank">
  <div class="body">
    <h1>Development Process Optimization</h1>
    <p>Modern software development balances multiple priorities to deliver quality products efficiently.</p>
  </div>
</section>


`;
  var y = e.i(44850), w = e.i(339507), C = e.i(687321), S = e.i(544865), k = e.i(240178), O = e.i(308822), E = h, I = e.i(576826), _ = e.i(372764), A = e.i(8098), R = e.i(395993), T = e.i(337332);
  class P extends E.J {
    streamingCardIndex = 0;
    generatePromises = {};
    originalAttrs = {};
    processedResults = {};
    processors = (0, T.f)();
    constructor({ editor: e2, interactionId: t2, traceparent: i2, docId: r2, workspaceId: n2, theme: s2, cardDimensions: o2, interactionName: l2 }) {
      let a2 = new R.f();
      super({ transform: async (d2, c2) => {
        if ("data" !== d2.event) return void c2.enqueue(d2);
        let { index: u2, id: f2, raw: h2 } = d2.data;
        this.streamingCardIndex = u2;
        let p2 = (0, I.T)(e2.state.doc);
        (0, A.Z)(d2.data.content, (c3) => {
          if ("text" !== c3.type) try {
            let d3 = O.$.fromJSON(e2.schema, c3);
            for (let g2 of this.processors) if (this.processAsyncNode({ jsonNode: c3, processor: g2, prosemirrorNode: d3, context: { docId: r2, workspaceId: n2, interactionId: t2, traceparent: i2, cardIndex: u2, cardId: f2, theme: s2, cardDimensions: o2, customCardSize: (0, _.z)(e2), imageStore: a2, interactionName: l2, schema: e2.schema, cardGml: h2, buildPositionedDiagramChildren: p2 }, editor: e2 })) break;
          } catch (e3) {
            d2.data.cardComplete && console.error("[AsyncNodeGenerator] Error creating prosemirror node from jsonNode:", c3, e3);
          }
        }), d2.data.cardComplete && this.streamingCardIndex++, c2.enqueue(d2);
      } });
    }
    processAsyncNode({ jsonNode: e2, prosemirrorNode: t2, processor: i2, context: r2, editor: n2 }) {
      if (!i2.detectNode(t2, r2)) return false;
      let s2 = i2.getNodeId(t2);
      return !!s2 && (this.processedResults[s2] ? D(e2, this.processedResults[s2]) : (this.originalAttrs[s2] || (this.originalAttrs[s2] = { ...e2.attrs }), this.generatePromises[s2] || (this.generatePromises[s2] = this.processNode({ nodeId: s2, prosemirrorNode: t2, processor: i2, context: { ...r2, onProgress: (e3) => {
        this.flushResult(n2, s2, i2, e3, r2.cardIndex);
      } }, editor: n2 }))), true);
    }
    async processNode({ nodeId: e2, prosemirrorNode: t2, processor: i2, context: r2, editor: n2 }) {
      let s2;
      try {
        s2 = await i2.processNode(t2, r2);
      } catch (r3) {
        console.error(`[AsyncNodeGenerator] Error processing ${i2.nodeType}. AsyncNodeProcessors should handle their own error cases; reverting to originalAttrs`, r3), s2 = { attrs: this.originalAttrs[e2] ?? t2.attrs };
      }
      this.flushResult(n2, e2, i2, s2, r2.cardIndex);
    }
    flushResult(e2, t2, i2, r2, n2) {
      this.streamingCardIndex === n2 ? this.processedResults[t2] = r2 : this.updateAsyncNodeAttrs(e2, t2, i2, r2);
    }
    updateAsyncNodeAttrs(e2, t2, i2, r2) {
      requestAnimationFrame(() => {
        let n2 = (0, u.findChildren)(e2.state.doc, (e3) => i2.getNodeId(e3) === t2)[0];
        n2 ? M(e2, n2.pos, r2) : console.error(`[AsyncNodeGenerator] Could not find node with id=${t2}`);
      });
    }
    waitForPendingOperations() {
      let e2 = Object.values(this.generatePromises);
      return 0 === e2.length ? Promise.resolve() : Promise.allSettled(e2).then(() => {
      });
    }
  }
  let D = (e2, t2) => {
    e2.attrs = t2.attrs, void 0 !== t2.children && (e2.content = t2.children);
  }, M = (e2, t2, i2) => {
    let r2 = e2.chain().updateAttributesAtPos(t2, i2.attrs);
    if (void 0 !== i2.children) {
      let n2 = e2.state.doc.nodeAt(t2);
      if (n2 && n2.childCount > 0) {
        let e3 = t2 + 1, i3 = t2 + n2.nodeSize - 1;
        e3 < i3 && (r2 = r2.deleteRange({ from: e3, to: i3 }));
      }
      i2.children.length > 0 && (r2 = r2.insertContentAt(t2 + 1, i2.children));
    }
    r2.noUndo && (r2 = r2.noUndo()), r2.run();
  };
  var W = h, z = e.i(643940), N = e.i(158046);
  class L extends W.J {
    constructor(e2) {
      super({ transform: async (t2, i2) => {
        if ("data" !== t2.event) return void i2.enqueue(t2);
        let { content: r2 } = t2.data, n2 = r2.attrs.id, s2 = r2.content.find((e3) => "cardAccentLayoutItem" === e3.type);
        s2 && !s2.attrs.background && (s2.attrs.background = (0, N.K)(e2.current, n2), (0, z.y)(r2)), i2.enqueue(t2);
      } });
    }
  }
  e.i(795399);
  var F = e.i(501317), X = h, U = e.i(429136), B = e.i(683989), G = e.i(727961);
  class H extends X.J {
    constructor(e2) {
      let { editor: t2, themeRef: i2, fileId: r2 } = e2;
      super({ transform: async (e3, n2) => {
        if ("data" !== e3.event) return void n2.enqueue(e3);
        let s2 = e3.data;
        "headTag" === s2.type ? await this.processHeadTag(t2, r2, s2.raw, i2) : n2.enqueue({ ...e3, data: s2 });
      } });
    }
    async processHeadTag(e2, t2, i2, r2) {
      try {
        let n2 = (0, F.f)(i2), s2 = (0, U.f)(n2);
        this.applyFormatAndSettings(e2, n2, s2), n2.theme?.id && await this.applyTheme(e2, t2, n2.theme.id, r2);
      } catch (e3) {
        console.error("[HeadTagProcessor] Error processing HEAD tag:", e3);
      }
    }
    async applyTheme(e2, t2, i2, r2) {
      let n2 = (0, B.n)(), s2 = null;
      try {
        let { data: e3 } = await n2.mutate({ mutation: G.jK, variables: { id: t2, themeId: i2 } });
        s2 = e3?.updateFile?.theme ?? null;
      } catch (t3) {
        console.warn("[HeadTagProcessor] Failed to persist theme to doc:", t3);
        let { data: e3 } = await n2.query({ query: G.ia, variables: { id: i2 }, fetchPolicy: "cache-first", returnPartialData: false });
        s2 = e3?.theme ?? null;
      }
      s2 && (e2.commands.updateThemeAccentImages(s2.config.accentBackgrounds), r2 && (r2.current = s2));
    }
    applyFormatAndSettings(e2, t2, i2) {
      let r2 = (0, _.S)(e2.state.doc)?.attrs.format, n2 = (0, U.T)(t2);
      n2 && r2 !== n2 && (0, _.$)(e2, n2), Object.keys(i2).length > 0 && (0, _.m)(e2, i2), t2.documentAttrs.css && (0, _.M)(e2, t2.documentAttrs.css), t2.documentAttrs.motion?.length && (0, _.t)(e2, t2.documentAttrs.motion);
    }
  }
  var V = h, $ = e.i(867752);
  let K = (e2, t2, i2, r2 = 0) => {
    if (0 === t2.length) throw Error("Cannot have empty path");
    let n2 = [...t2], s2 = { ...e2 }, o2 = s2, l2 = 0;
    for (; t2.length > 0; ) {
      if (!o2.content) throw Error("Can't surround a node with children");
      let e3 = n2.shift();
      if (0 === n2.length) {
        let t3 = o2.content.slice(0, e3);
        t3.push(i2), o2.content = t3;
        break;
      }
      if (l2 < r2) {
        let t3 = o2.content.slice(0);
        t3.splice(e3, 1, { ...t3[e3] }), o2.content = t3, o2 = o2.content[e3];
      } else {
        let t3 = o2.content.slice(0, e3 + 1);
        t3.splice(e3, 1, { ...t3[e3] }), o2.content = t3, o2 = o2.content[e3];
      }
      l2++;
    }
    return s2;
  };
  var q = e.i(418755);
  class J extends V.J {
    index = 0;
    startTime = performance.now();
    waitTransitionState = null;
    constructor(e2) {
      super({ transform: async (t2, i2) => {
        if ("done" === t2.event || "cancel" === t2.event) return void i2.enqueue(t2);
        let r2 = (0, q.R)(), n2 = null;
        for (let s2 of (function* e3(t3, i3 = 0, r3 = t3, n3 = []) {
          if ("text" === t3.type) {
            if (!t3.text) return;
            let e4 = t3.text.startsWith(" "), s4 = t3.text.split(" ").filter((e5) => e5.length > 0);
            if (0 === s4.length) return;
            for (let o2 = 0; o2 < s4.length; o2++) {
              let l2 = s4.slice(0, o2 + 1).join(" ");
              e4 && (l2 = " " + l2);
              let a2 = { type: "text", text: l2 };
              t3.marks && (a2.marks = t3.marks), yield K(r3, n3, a2, i3);
            }
            return;
          }
          if (!t3.content) return void (yield K(r3, n3, t3, i3));
          let s3 = 0;
          for (let o2 of t3.content) {
            for (let t4 of e3(o2, i3, r3, [...n3, s3])) yield t4;
            s3++;
          }
        })(t2.data.content, 1)) {
          let o2;
          if (!s2) continue;
          n2 && i2.enqueue(n2), n2 = { id: t2.id, event: "data", data: { ...t2.data, content: s2, cardComplete: false } };
          let l2 = r2.getState(), a2 = (0, y.c)(e2)(l2);
          (0, y.v)(e2)(l2) ? (this.waitTransitionState || (this.waitTransitionState = (0, S.e)(a2)), o2 = (0, S.N)(this.waitTransitionState)) : o2 = a2, await Q(o2);
        }
        n2 && i2.enqueue({ ...n2, data: { ...n2.data, cardComplete: true } });
      } });
    }
  }
  let Q = (e2) => new Promise((t2) => $.Q(t2, e2));
  var Y = e.i(341010), Z = e.i(976154), ee = e.i(360137), et = e.i(467224), ei = e.i(372301), er = e.i(65594);
  e.i(144786);
  var en = e.i(275316), es = e.i(849187), eo = e.i(82050), el = e.i(103104), ea = e.i(753801), ed = e.i(84723), ec = e.i(49202), eu = e.i(75524), ef = e.i(983378), eh = e.i(551880), ep = e.i(353865), eg = e.i(509510), em = e.i(267158);
  let ex = "[CONTENT_FILTER]", ej = () => (0, t.jsxs)(i.f, { status: "error", variant: "solid", children: [(0, t.jsx)(n.f, {}), (0, t.jsx)(r.f, { children: (0, t.jsxs)(o.f, { children: [(0, t.jsx)("strong", { children: (0, t.jsx)(c.O, { id: "7g5s_N" }) }), (0, t.jsx)(l.f, { children: (0, t.jsx)(c.O, { id: "Xp43Ei" }) })] }) })] }), eb = ({ docId: e2, aiOptions: t2, store: i2, generateInfo: r2, editor: n2, workspaceId: s2 }) => {
    if (!r2.lastEventId || !r2.streamId || !r2.interactionId) return void console.error(`Trying to resume stream for doc (id=${e2}) without lastEventId or streamId or interactionId`, { lastEventId: r2.lastEventId, streamId: r2.streamId, interactionId: r2.interactionId });
    C.f.trackRequestSent(i2, { interface: "wizard", streaming: true, interactionId: r2.interactionId, isResuming: true });
    let o2 = m.f.traceparent(r2.interactionId), { stream: l2 } = (0, w.x)({ interactionId: r2.interactionId, lastEventId: r2.lastEventId, streamId: r2.streamId, workspaceId: s2, retries: 3, traceparent: o2 }), a2 = (0, _._)(n2), d2 = { preserveLayouts: !!t2.preserveLayouts, imageOptions: t2.imageOptions || {}, docFormatKey: (0, _.I)(a2).formatType, theme: (0, eh.UK)(i2.getState()), cardDimensions: a2.settings?.cardDimensions };
    return (0, x.P)({ stream: l2, docId: e2, interactionId: r2.interactionId, lastCompletedCardId: r2.lastCompletedCardId, lastCompletedCardIndex: r2.lastCompletedCardIndex, options: d2, traceparent: o2, store: i2 });
  };
  e.s(["f", 0, (e2, n2, o2) => {
    let l2 = (0, q.g)(eh.UK), w2 = (0, q.Q)(), O2 = (0, q.t)(), E2 = (0, q.g)(eo.n), I2 = (0, es.S)("streamResumingEnabled"), A2 = (0, f.useRef)(false), { isStreaming: R2, onStreamData: T2, onStreamDone: D2, onStreamError: M2, onStreamStart: W2, onAbortStream: z2 } = (({ docId: e3 }) => {
      let n3 = (0, a.f)(), o3 = (0, q.t)(), l3 = (0, q.Q)(), [h2, g2] = (0, f.useState)(false), x2 = (0, es.S)("debugLogging"), b2 = (0, es.S)("chargeGeneratorCredits"), v2 = (0, f.useRef)(null), [w3] = (0, f.useState)(() => {
        let e4 = new URLSearchParams(window.location.search).get("source");
        return null !== e4 && Y.L.includes(e4);
      });
      (0, f.useEffect)(() => () => {
        v2.current && (n3.close(v2.current), v2.current = null);
      }, [n3]);
      let k2 = (0, f.useCallback)(() => {
        v2.current || (v2.current = n3({ id: "ai-generating-toast", isClosable: false, render: () => (0, t.jsxs)(i.f, { status: "loading", colorScheme: "gray", children: [(0, t.jsx)(s.f, { size: "sm", me: 2 }), (0, t.jsxs)(r.f, { children: [(0, t.jsx)("strong", { children: (0, t.jsx)(c.O, { id: "n2cF1o" }) }), " ", (0, t.jsx)(c.O, { id: "BFGwQA" })] })] }), position: "top", duration: null, onCloseComplete: () => {
          v2.current = null;
        } }));
      }, [n3]), O3 = (0, f.useCallback)(({ editor: t2 }) => {
        t2 && (g2(true), t2.commands.setAIGenerationRunning(true), k2(), ec.T.emit(ec.X.GENERATION_STREAM_START, { docId: e3, isFromAIWizard: w3 }));
      }, [k2, e3, w3]), E3 = (0, f.useCallback)(({ editor: t2, value: i2, streamResponse: r2 }) => {
        if (!r2 || !t2) return;
        let { id: n4, cardComplete: s2, index: o4, content: l4 } = i2;
        if ((({ editor: e4, content: t3, cardId: i3, cardIndex: r3, cardComplete: n5 }) => {
          let s3 = (0, u.findChildren)(e4.state.doc, (e5) => (0, ep.U)(e5))[0], o5 = (0, u.findChildren)(e4.state.doc, (e5) => (0, ep.U)(e5) && e5.attrs.id === i3)[0];
          if (!s3) throw Error("Doc does not have a first card");
          let l5 = o5 ? { from: o5.pos, to: o5.pos + o5.node.nodeSize } : 0 === r3 ? { from: s3.pos, to: s3.pos + s3.node.nodeSize } : e4.state.doc.nodeSize - 3;
          o5 && o5?.node.attrs.fontScale && t3?.attrs && (t3.attrs.fontScale = o5.node.attrs.fontScale);
          try {
            if (e4.commands.insertContentAt(l5, t3, { updateSelection: 0 === r3 }), n5 && 0 === r3) {
              let t4 = (0, eg.V)(e4.state.doc.resolve(s3.pos));
              t4 && e4.commands.command(({ tr: e5 }) => (e5.setSelection(t4), true));
            }
          } catch (e5) {
            console.warn("[useCreateFromStream] ERROR updating card"), console.warn(e5);
          }
        })({ editor: t2, content: l4, cardId: n4, cardIndex: o4, cardComplete: s2 }), s2) {
          let t3 = (0, d.getCardTitle)(l4);
          ec.T.emit(ec.X.GENERATION_CARD_COMPLETE, { docId: e3, cardIndex: o4, cardId: n4, cardTitle: t3 });
        }
      }, [e3]), I3 = (0, f.useCallback)(({ editor: i2, streamResponse: r2, waitForPendingOperations: s2 }) => {
        if (!i2 || !r2) return;
        let a2 = r2.id, { aiOptions: d2 } = (0, _._)(i2);
        g2(false), i2.commands.setAIGenerationRunning(false), i2.commands.updateAttributesAtPos(0, { generateStatus: "done" }), o3((0, y.W)({ id: a2, status: "complete" }));
        let u2 = (0, ef.K)(i2), f2 = new TextEncoder().encode(JSON.stringify(i2.state.doc.toJSON())), h3 = u2 ? u2 / f2.byteLength : void 0, x3 = (0, eu.t)(i2.state.doc);
        m.f.finish(a2, { numCards: x3?.length ?? 0 }), C.f.trackStreamComplete(l3, a2, { imageProvider: d2.imageOptions?.provider, ydocToJsonRatio: h3 });
        let j2 = (0, eo.Q)(l3.getState()), w4 = (0, eo.A)(l3.getState()), S2 = j2?.docGenerateInput?.settings?.cardContentType, k3 = j2?.docGenerateInput?.docGeneration?.generationType, O4 = k3 === Z.ee.Remix || k3 === Z.ee.RemixTemplate, E4 = x3?.length ?? 0;
        if (O4) {
          let e4 = j2?.docGenerateInput?.settings?.remixModel ?? en.h.get("generateDeckFromRemixModel");
          (0, et.f)(ei.f.fromTemplateCard({ interactionId: a2, model: e4, operationCount: E4, source: "generate-remix" }));
        } else if (j2 && j2.docGenerateInput?.id) {
          let e4 = "image" === S2 ? "generateStudio" : d2.imageOptions?.provider === "aiGenerated" ? "generateV2WithImages" : "generateV2";
          if (("generateV2WithImages" === e4 || "generateV2" === e4) && b2) {
            let e5 = j2.docGenerateInput?.settings, { model: t2 } = (0, p.f)({ textMode: e5?.textMode, editorMode: e5?.editorMode, numCards: E4, generationType: k3, promptKey: "GenerateDeckWithLayout", tokenLength: 0 });
            (0, et.f)(ei.f.card({ interactionId: a2, model: t2, operationCount: E4, source: "generate-deck" })).catch((e6) => {
              console.error("[AIStream] Error deducting credits:", e6), (0, er.Q)(e6, { customErrorType: "useCreateFromStream" });
            });
          } else (0, ee.X)(e4, w4, a2);
        } else (0, ee.X)("wizardCreation", w4, a2);
        ec.T.emit(ec.X.GENERATION_STREAM_DONE, { docId: e3 });
        let I4 = v2.current;
        (s2 ? s2() : Promise.resolve()).then(() => {
          I4 && n3.update(I4, { title: (0, t.jsx)(c.O, { id: "nm7VEQ", values: { GAMMA_ARTIFACT_PROPER_NOUN: el.rS } }), status: "success", position: "top", duration: 3e3, isClosable: true });
        }).catch((e4) => {
          console.error("[AIStream] Error waiting for pending operations:", e4), I4 && n3.close(I4);
        });
      }, [o3, l3, n3, e3, b2]);
      return { isStreaming: h2, onStreamStart: O3, onStreamData: E3, onStreamError: (0, f.useCallback)(({ err: i2, editor: r2, streamResponse: s2 }) => {
        let a2 = s2.id, { errorMessage: d2, errorCode: u2 } = (0, S.K)(i2);
        console.error("StreamError: ", { interactionId: a2, errorMessage: d2, errorCode: u2, stack: i2.stack }), x2 && console.log(`StreamError: (${u2}) - ${d2}`, i2.stack), g2(false), r2.isDestroyed || (r2.commands.setAIGenerationRunning(false), r2.commands.updateAttributesAtPos(0, { generateStatus: "done" })), o3((0, y.W)({ id: a2, status: "error" }));
        let f2 = (0, y.M)(a2)(l3.getState());
        if (f2) {
          let { latency: t2, ...i3 } = f2;
          (0, j.J)({ ...i3, errorName: "StreamError", errorMessage: d2, errorCode: u2, outputMessage: "", latency: t2 || performance.now() - i3.startTime, isResuming: s2.isResuming, docId: e3 });
        }
        v2.current && (d2 === ex ? n3.update(v2.current, { render: ej, position: "top", duration: null, isClosable: true }) : (n3.update(v2.current, { title: (0, t.jsx)(c.O, { id: "sbsGk_" }), status: "error", position: "top", duration: null, isClosable: true }), (0, er.Q)(i2, { customErrorType: "useCreateFromStream" }))), m.f.error(a2, i2), ec.T.emit(ec.X.GENERATION_STREAM_ERROR, { docId: e3, error: d2 });
      }, [o3, e3, x2, l3, n3]), onStreamDone: I3, onAbortStream: (0, f.useCallback)(({ editor: e4, streamResponse: t2 }) => {
        let i2 = t2.id;
        g2(false), e4.isDestroyed || e4.commands.setAIGenerationRunning(false);
        let r2 = "leave-editor";
        m.f.abort(i2, r2), C.f.trackStreamAbort(l3, { interactionId: i2, abortReason: r2 }), o3((0, y.p)({ id: i2 }));
      }, [o3, l3]) };
    })({ docId: e2 }), N2 = (({ enabled: e3, type: t2 }) => {
      let i2 = (0, ea.a)(t2), r2 = (0, f.useRef)(true);
      (0, f.useEffect)(() => {
        if (!e3) return;
        let t3 = i2.scroller;
        if (!t3) return;
        let n4 = () => {
          i2.isAtBottom(40) ? r2.current = true : r2.current = false;
        }, s2 = () => {
          r2.current = false;
        };
        return t3.addEventListener("wheel", n4, { passive: true }), t3.addEventListener("touchend", n4, { passive: true }), t3.addEventListener("touchstart", s2, { passive: true }), t3.addEventListener("touchmove", s2, { passive: true }), () => {
          t3.removeEventListener("wheel", n4), t3.removeEventListener("touchend", n4), t3.removeEventListener("touchstart", s2), t3.removeEventListener("touchmove", s2);
        };
      }, [i2, e3]);
      let n3 = (0, f.useCallback)(() => {
        r2.current && i2?.scrollToBottom({ behavior: "auto" });
      }, [i2]);
      return (0, ed.m)(n3, 100);
    })({ enabled: R2, type: "editor" }), F2 = (0, f.useCallback)(async (t2) => {
      let i2, r2;
      if (!o2 || !n2) return;
      W2({ editor: o2 });
      let { stream: s2, waitForPendingOperations: a2 } = (({ streamResponse: e3, editor: t3, store: i3, docId: r3, fileId: n3, workspaceId: s3, theme: o3, cardDimensions: l3 }) => {
        let { id: a3, stream: d3, traceparent: c2 } = e3, u2 = true, f2 = g.f.load(a3)?.name, p2 = new P({ editor: t3, interactionId: a3, traceparent: c2, docId: r3, workspaceId: s3, theme: o3, cardDimensions: l3, interactionName: f2 }), j2 = { current: o3 };
        return { stream: d3.pipeThrough(new H({ editor: t3, themeRef: j2, fileId: n3 })).pipeThrough(new L(j2)).pipeThrough(new J(e3.id)).pipeThrough(p2).pipeThrough(new h.J({ transform(e4, t4) {
          "done" === e4.event && "content_filter" === e4.finishReason ? t4.error(Error(ex)) : t4.enqueue(e4);
        } })).pipeThrough((0, x.I)((n4) => {
          if (u2 && "data" === n4.event) {
            C.f.trackStreamStart(i3, { interactionId: a3, docId: r3 });
            let n5 = (0, y.c)(a3)(i3.getState());
            m.f.firstToken(a3, { streamWordWaitTime: n5 }), e3.isResuming && (m.f.resume(a3), t3.commands.deleteCardsAfter(e3.lastCompletedCardId || null), e3.lastCompletedCardId && (console.log("[AIStream] resumeIncompleteAsyncNodes", e3.lastCompletedCardId), (0, k.Y)({ editor: t3, lastCompletedCardId: e3.lastCompletedCardId, theme: o3, interactionId: a3, docId: r3, workspaceId: s3, cardDimensions: (0, _._)(t3).settings?.cardDimensions, interactionName: f2 }))), u2 = false;
          }
          "data" === n4.event && n4.data.cardComplete && (t3.isDestroyed || t3.commands.updateNestedAttributesAtPos(0, { generateInfo: { lastEventId: n4.id, lastCompletedCardId: n4.data.id, lastCompletedCardIndex: n4.data.index } }), 0 === n4.data.index && m.f.firstCardComplete(a3));
        })), waitForPendingOperations: () => p2.waitForPendingOperations() };
      })({ streamResponse: t2, editor: o2, store: w2, theme: l2, docId: e2, fileId: n2, workspaceId: E2, cardDimensions: (0, _._)(o2).settings?.cardDimensions }), d2 = s2.getReader();
      try {
        for (; !(i2 = await d2.read()).done; ) if (i2.value) {
          if (A2.current) {
            console.log("[AIStream] has aborted -- no longer reading stream");
            break;
          }
          r2 = i2.value, "data" === r2.event && (T2({ value: r2.data, editor: o2, streamResponse: t2 }), N2());
        }
      } catch (e3) {
        M2({ err: e3, streamResponse: t2, editor: o2 });
        return;
      }
      A2.current || (r2 && "done" !== r2.event && console.error('[AIStream] incomplete stream: last message received is not `event="done"`', { lastMessage: r2 }), D2({ editor: o2, streamResponse: t2, waitForPendingOperations: a2 }));
    }, [e2, E2, o2, T2, D2, M2, W2, N2, w2, l2, n2]);
    (0, em.f)(() => {
      if (!n2 || !o2 || !E2 || R2 || !e2) return;
      let t2 = new URLSearchParams(window.location.search);
      if (t2.get("mockStream")) return void F2((function({ docId: e3, theme: t3, store: i3, editor: r3 }) {
        let n3;
        console.log("[createMockStreamResponse] Creating mock visualization stream"), r3.commands.setContent("", { emitUpdate: false });
        let s3 = (0, b.f)(), { stream: o3, cancel: l3 } = (n3 = false, { cancel: () => {
          n3 = true;
        }, stream: new h.F({ start(e4) {
          let t4 = v.split(/(<HEAD>[\s\S]*?<\/HEAD>|<section[^>]*>[\s\S]*?<\/section>)/g).filter((e5) => e5.trim() && "" !== e5).filter((e5) => e5.includes("<HEAD>") || e5.includes("<section") || e5.includes("</HEAD>") || e5.includes("</section>")), i4 = 1;
          (async () => {
            for (let r4 of t4) {
              if (n3) break;
              await new Promise((e5) => setTimeout(e5, 800)), e4.enqueue({ id: i4.toString(), event: "content", data: r4.trim() }), i4++;
            }
            n3 || (await new Promise((e5) => setTimeout(e5, 300)), e4.enqueue({ id: i4.toString(), event: "done", data: "stop" })), e4.close();
          })().catch((t5) => {
            e4.error(t5);
          });
        } }) });
        (0, x.S)({ stream: o3, onCancel: l3, interactionId: s3, options: { preserveLayouts: false, imageOptions: { provider: "aiGenerated", model: "flux-2-klein", license: "All" }, docFormatKey: "deck", theme: t3, promptKey: "GenerateDeckWithLayout" }, bufferCards: 1, docId: e3, store: i3 });
        let a3 = i3.getState().AIStream.streams[s3];
        if (!a3) throw Error("Expected StreamResponse to be created by createWizardStream");
        return a3;
      })({ docId: e2, theme: l2, store: w2, editor: o2 }));
      let i2 = (0, y.z)(e2)(w2.getState()), r2 = (0, y.B)(w2.getState());
      if (i2) {
        "running" === i2.status && F2(i2);
        return;
      }
      if (!I2 || r2) return;
      let { generateInfo: s2, generateStatus: a2, aiOptions: d2 } = (0, _._)(o2);
      if ("streaming" !== a2) {
        if (t2.get("restream")) {
          let t3 = eb({ docId: e2, aiOptions: d2, generateInfo: { ...{ interactionId: s2.interactionId, streamId: s2.streamId }, lastEventId: "0", lastCompletedCardId: null, lastCompletedCardIndex: null }, editor: o2, store: w2, workspaceId: E2 });
          t3 && F2(t3);
        }
        return;
      }
      let c2 = (0, eo.Q)(w2.getState());
      if (c2?.createdTime && Date.now() - new Date(c2.createdTime).getTime() > 36e5) return void o2.commands.updateAttributesAtPos(0, { generateStatus: "done" });
      let u2 = eb({ docId: e2, generateInfo: s2, editor: o2, store: w2, aiOptions: d2, workspaceId: E2 });
      u2 && F2(u2);
    }, [e2, o2, n2, w2, E2, W2, M2, T2, D2, I2, F2, R2, O2, l2], [o2, E2]), (0, f.useEffect)(() => () => {
      let t2 = (0, y.z)(e2)(w2.getState());
      o2 && t2 && "running" === t2.status && (A2.current = true, z2({ editor: o2, streamResponse: t2 }));
    }, [O2, e2, z2, o2, w2]);
  }], 600076);
}, 747351, (e) => {
  "use strict";
  var t = e.i(16120), i = e.i(191788), r = e.i(422276), n = e.i(418755), s = e.i(551880), o = e.i(615393);
  e.i(905506);
  var l = e.i(267158);
  e.s(["f", 0, ({ toggleToCPanel: e2, initializeToCPanel: a, isToCPanelOpen: d }) => {
    let { breakpoints: { xl: c } } = (0, t.f)(), u = (0, n.g)(s.C9), [f, h] = (0, i.useState)(u !== o.f.SLIDE_VIEW), [p, g] = (0, i.useState)(false), m = (0, r.p)();
    (0, l.f)(() => {
      a();
    }, [c, e2, a, m], []), (0, l.f)(() => {
      u === o.f.SLIDE_VIEW ? (h(d), e2({ disableTransition: false, override: "closed" })) : p && u === o.f.DOC_VIEW && e2({ disableTransition: false, override: f ? "open" : "closed" });
    }, [e2, d, f, u, p], [u]);
  }]);
}, 589785, 401318, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(82050), r = e.i(418755), n = e.i(470913), s = e.i(647031);
  e.i(910287);
  var o = e.i(88279), l = e.i(576897);
  e.s(["f", 0, () => {
    let { editor: e2 } = (0, o.U)(), a2 = (0, r.Q)(), d2 = (0, t.useRef)(null);
    (0, t.useEffect)(() => {
      let { commentId: e3 } = (0, l.h)(window.location.href);
      if (e3) return d2.current = e3, (0, n.n)({ commentId: e3, highlightComment: true }), () => (0, n.S)(e3);
    }, []), (0, t.useEffect)(() => {
      let t2 = d2.current;
      if (!e2 || !t2) return;
      let r2 = setTimeout(() => {
        if ((0, n.y)()?.commentId !== t2) return;
        (0, n.S)(t2);
        let r3 = (0, i.Q)(a2.getState()), o2 = r3?.comments?.find((e3) => e3.id === t2 || (e3.replies || []).some((e4) => e4.id === t2));
        o2?.cardId && (0, s.I)({ cardId: o2.cardId, editor: e2 });
      }, 1e4);
      return () => clearTimeout(r2);
    }, [e2, a2]);
  }], 589785);
  var a = e.i(441224), d = e.i(203828), c = e.i(853361), u = e.i(392164), f = e.i(609589), h = e.i(256266);
  e.s(["f", 0, ({ togglePagesPanel: e2, isPagesPanelOpen: i2 }) => {
    let n2 = (0, r.t)(), s2 = (0, r.Q)(), { asPath: o2 } = (0, d.useRouter)(), l2 = (0, r.g)(u.L), p = (0, t.useRef)(i2), g = (0, f.w)(o2), m = (0, t.useRef)(e2);
    m.current = e2, (0, a.f)(() => {
      let e3 = (0, c.y)("pages")(s2.getState()), t2 = m.current;
      g && e3 ? (t2({ override: "closed", disableTransition: false }), p.current = true) : g || t2({ override: p.current ? "open" : "closed", disableTransition: false });
    }, [g]), (0, t.useEffect)(() => {
      let e3 = g ? (0, h.r)() ? "mobile" : l2 || "desktop" : null;
      n2((0, u.K)({ previewSize: e3 }));
    }, [n2, g, l2]);
  }], 401318);
}, 658817, (e) => {
  "use strict";
  var t = e.i(441224), i = e.i(28561), r = e.i(191788), n = e.i(918331), s = e.i(101904), o = e.i(248606);
  e.i(312434);
  var l = e.i(151345), a = e.i(418755);
  e.i(734710);
  var d = e.i(78387), c = e.i(468738), u = e.i(131339), f = e.i(536913), h = e.i(551880), p = e.i(615393), g = e.i(746616);
  e.i(615835);
  var m = e.i(25747);
  e.i(910287);
  var x = e.i(88279), j = e.i(382136), b = e.i(475567), v = e.i(406112);
  e.i(185340);
  var y = e.i(727961);
  e.i(144786);
  var w = e.i(849187), C = e.i(82050), S = e.i(180939), k = e.i(994633), O = e.i(792565), E = e.i(907839);
  let I = (0, i.default)("mod+Enter"), _ = (0, i.default)("Esc"), A = (0, i.default)("mod+Esc"), R = (0, i.default)("shift+mod+Enter"), T = (0, i.default)("mod+x");
  e.s(["f", 0, ({ editorWrapperEl: e2, scrollingParentSelector: i2, forceToolbarShownBecauseOnboarding: P }) => {
    let D = (0, a.t)(), [M, W] = (0, r.useState)(false), [z, N] = (0, r.useState)(false), { editor: L, docId: F } = (0, x.U)(), X = (0, a.g)(h.C9), U = (0, r.useRef)(X);
    (0, r.useEffect)(() => {
      U.current = X;
    }, [X]);
    let B = (0, a.g)(h.BZ), G = (0, a.g)(h.Pz), H = (0, b.f)(), V = (0, j.f)(), $ = (0, c.T)(), { user: K } = (0, m.G)(), { handlePresentModeEnter: q, handlePresentModeExit: J, ...Q } = (({ docId: e3 }) => {
      let t2 = (0, w.S)("presentModeExitUpsell"), { currentWorkspace: i3 } = (0, m.G)(), n2 = (0, a.g)(C.A), s2 = (0, S.m)("individual_analytics", n2 ?? void 0), o2 = (0, k.r)("admin", n2), l2 = !!n2?.id && i3?.id === n2.id, u2 = (0, c.T)(), [f2] = (0, y._Z)(), [h2, p2] = (0, r.useState)(0), g2 = (0, r.useRef)(null), x2 = t2 && !s2 && o2 && l2 && !!e3, [j2, b2] = (0, O.j)(E.f.presentModeExitUpsellAttempts, 0), { isOpen: I2, onOpen: _2, onClose: A2 } = (0, v.f)(), R2 = (0, r.useCallback)(() => {
        g2.current = Date.now();
      }, []), T2 = (0, r.useCallback)(() => {
        if (!x2) return;
        let t3 = g2.current;
        if (g2.current = null, (t3 ? Date.now() - t3 : 0) < 12e4) return;
        let i4 = j2 + 1;
        b2(i4), 2 === i4 && f2({ variables: { memoId: e3 } }).then(({ data: e4 }) => Math.max(0, (e4?.memoStats?.uniqueViewers ?? 0) - 1)).catch(() => 0).then((e4) => {
          p2(e4), u2?.trackDocEvent(d.o.PRESENT_MODE_EXIT_UPSELL_SHOWN, { uniqueViewers: e4 }), _2();
        });
      }, [x2, j2, b2, e3, f2, u2, _2]);
      return (0, r.useMemo)(() => ({ isEligible: x2, isUpsellOpen: I2, onUpsellClose: A2, handlePresentModeEnter: R2, handlePresentModeExit: T2, uniqueViewers: h2 }), [x2, I2, A2, R2, T2, h2]);
    })({ docId: F }), Y = (0, r.useCallback)((e3) => {
      L && !L.isDestroyed && (e3 === p.f.SLIDE_VIEW ? ((0, u.c)(L.state.doc, D), (0, f.k)(L, false), (0, s.$)() || L.commands.spotlightCurrentCard()) : (L.commands.turnOffSpotlight(true), ((e4, t2) => {
        if ((0, s.Q)({ name: "pinTopCenter", offset: 100 })) return;
        let i3 = document.querySelector(t2);
        if (!i3) return;
        let r2 = i3.getBoundingClientRect();
        e4.commands.scrollToNodeWithPin(document.elementFromPoint(r2.width / 2, 100), 100);
      })(L, i2)), D(function(t2) {
        t2((0, h._r)({ attached: false })), t2((0, h.J6)({ mode: e3 }));
      }));
    }, [D, L, i2]), Z = (0, r.useCallback)(() => {
      let e3 = () => {
        document.activeElement && document.activeElement instanceof HTMLElement && document.activeElement.blur();
      };
      try {
        if (document.body?.requestFullscreen) return void document.body?.requestFullscreen().then(e3);
        document.body?.webkitRequestFullscreen && document.body?.webkitRequestFullscreen().then(e3);
      } catch (e4) {
        console.debug("[PresentBlock] Error entering fullscreen:", e4);
      }
    }, []), ee = (0, r.useCallback)(() => {
      try {
        if (document.fullscreenElement) return void document.exitFullscreen();
        document.webkitCurrentFullScreenElement && document.webkitExitFullscreen && document.webkitExitFullscreen();
      } catch (e3) {
        console.debug("[PresentBlock] Error exiting fullscreen:", e3);
      }
    }, []), et = (0, r.useCallback)(({ fullscreen: e3 = false, presentAction: t2 = "present" }) => {
      U.current !== p.f.SLIDE_VIEW && (q(), Y("preview" === t2 ? p.f.DOC_PREVIEW : p.f.SLIDE_VIEW), e3 && Z(), L && !K?.trainingOptOutTime ? requestIdleCallback(() => {
        (0, n.m)(L).then((e4) => {
          $?.trackDocEvent(d.o.PRESENT_MODE_ENTERED, { presentAction: t2, documentHtmlZlib: e4 });
        });
      }, { timeout: 1e3 }) : $?.trackDocEvent(d.o.PRESENT_MODE_ENTERED, { presentAction: t2 }), D((0, h.xu)({ zoomLevel: 1 })), setTimeout(() => {
        document.activeElement && document.activeElement instanceof HTMLElement && document.activeElement.blur();
      }));
    }, [Y, Z, $, L, K?.trainingOptOutTime, D, q]), ei = (0, r.useCallback)(() => {
      U.current !== p.f.DOC_VIEW && (Y(p.f.DOC_VIEW), M && ee(), P && requestAnimationFrame(() => {
        o.f.emit("toggleOpen", { behavior: "open", skipTracking: true });
      }), $?.trackDocEvent(d.o.PRESENT_MODE_EXITED), J());
    }, [Y, M, ee, U, $, P, J]);
    return (0, r.useEffect)(() => {
      let e3 = () => {
        W((e4) => !e4), N(false);
      };
      return document.addEventListener("fullscreenchange", e3), document.addEventListener("webkitfullscreenchange", e3), document.addEventListener("mozfullscreenchange", e3), () => {
        document.removeEventListener("fullscreenchange", e3), document.removeEventListener("webkitfullscreenchange", e3), document.removeEventListener("mozfullscreenchange", e3);
      };
    }, [z, ei, ee]), (0, t.f)(() => {
      L && !L.isDestroyed && X === p.f.DOC_VIEW && requestAnimationFrame(() => {
        let e3 = L.state.selection;
        e3 instanceof g.f && L.commands.command(({ tr: t2 }) => (t2.setSelection(e3.createSelectionNear()), true));
      });
    }, [L, X]), (0, r.useEffect)(() => l.f.on("keydown", "PRESENT_BLOCK", (t2) => {
      let i3 = U.current === p.f.SLIDE_VIEW, r2 = U.current === p.f.DOC_VIEW;
      if (A(t2) && i3) return ei(), true;
      if (!H(t2) && (!(V && (I(t2) || R(t2))) || e2 && e2.contains(document.activeElement))) {
        if (I(t2)) return t2.preventDefault(), et({ fullscreen: false }), true;
        if (R(t2)) return t2.preventDefault(), et({ fullscreen: true }), true;
        if ((_(t2) || T(t2)) && !r2 && !B && !G) return ei(), true;
      }
    }), [et, ei, Z, B, G, e2, H, V]), { enterSlideView: et, exitSlideView: ei, enterFullscreen: Z, exitFullscreen: ee, exitedFullscreenByClick: z, isFullscreen: M, setIsFullscreen: W, setExitedFullscreenByClick: N, postPresentUpsell: Q };
  }], 658817);
}, 164306, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(189938), r = e.i(82050), n = e.i(498682), s = e.i(418755);
  e.s(["f", 0, (e2) => {
    let o = (0, s.g)((0, i.H)(e2)), l = (0, s.g)((t2) => t2.File.file?.pages.find((t3) => t3.id === e2)?.title), a = (0, s.t)();
    (0, t.useEffect)(() => {
      o && a((0, r.w)({ pageId: e2, title: o }));
    }, [o, e2, a]), (0, t.useEffect)(() => {
      l && (0, n.M)({ type: "page_title_change", title: l, pageId: e2 });
    }, [l, e2]);
  }]);
}, 270737, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(40317), r = e.i(404529), n = e.i(531768), s = e.i(131669), o = e.i(969641), l = e.i(918228), a = e.i(654656), d = e.i(620020), c = e.i(524473), u = e.i(541075), f = e.i(358280), h = e.i(191788), p = e.i(103104), g = e.i(418755), m = e.i(49202), x = e.i(716597), j = e.i(995938), b = e.i(802237);
  let v = ({ onDuplicateClick: e2, loading: d2 }) => (0, t.jsxs)(i.f, { status: "error", children: [(0, t.jsx)(n.f, {}), (0, t.jsxs)(l.f, { spacing: "0.5", children: [(0, t.jsx)(s.f, { fontSize: "md", children: (0, t.jsx)(f.O, { id: "fm2PHx", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS } }) }), (0, t.jsx)(r.f, { children: (0, t.jsxs)(a.f, { align: "start", children: [e2 ? (0, t.jsx)(f.O, { id: "8NNo-O", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS }, components: { 0: (0, t.jsx)("br", {}) } }) : (0, t.jsx)(f.O, { id: "OrX0St", values: { GAMMA_ARTIFACT_PROPER_NOUN: p.rS }, components: { 0: (0, t.jsx)("br", {}) } }), e2 && (0, t.jsx)(o.f, { size: "sm", mt: 2, alignSelf: "flex-end", onClick: e2, isLoading: d2, rightIcon: (0, t.jsx)(u.f, { icon: c.MR }), children: (0, t.jsx)(f.O, { id: "euc6Ns" }) })] }) })] })] });
  e.s(["f", 0, (e2, i2, r2 = false) => {
    let n2 = (0, d.f)(), s2 = (0, g.t)(), [o2, l2] = (0, h.useState)(false), [a2, c2] = (0, h.useState)(false), u2 = (0, h.useRef)(null), f2 = (0, x.S)(), p2 = (0, h.useCallback)(() => {
      i2 && (c2(true), f2({ pageId: e2, fileId: i2, source: "editor_y_doc_too_large_duplicate", newWindow: true }).finally(() => {
        c2(false);
      }));
    }, [f2, e2, i2]);
    (0, h.useEffect)(() => m.T.on(m.X.Y_DOC_IS_TOO_LARGE, () => {
      l2(true);
    }), []), (0, h.useEffect)(() => {
      if (!o2) return;
      s2((0, b.O)({ docEditorType: j.z.PUBLIC_NON_COLLABORATIVE }));
      let e3 = () => (0, t.jsx)(v, { onDuplicateClick: r2 ? void 0 : p2, loading: a2 });
      u2.current ? n2.update(u2.current, { render: e3 }) : u2.current = n2({ render: e3, position: "top", duration: null });
    }, [o2, n2, s2, p2, a2, r2]);
  }]);
}, 534872, 617447, (e) => {
  "use strict";
  var t = e.i(97099);
  e.i(734710);
  var i = e.i(78387), r = e.i(468738), n = e.i(88279);
  e.s(["f", 0, (e2, s2) => {
    let { isUnauthorized: o2, slackEmbedViewerId: l2 } = (0, n.U)();
    (0, r.U)((t2) => {
      true !== o2 && void 0 !== o2 && (l2 && t2.identify(l2), t2.track(i.o.DOC_VIEWED, { doc_id: e2 }));
    }, [e2, s2, o2, l2]), (0, t.$)();
  }], 534872);
  var s = e.i(191788), o = e.i(422276), l = e.i(418755), a = e.i(131339), d = e.i(551880);
  e.s(["f", 0, (e2) => {
    let t2 = (0, o.p)(), n2 = (0, r.T)();
    (0, s.useEffect)(() => {
      let r2, s2 = () => {
        let s3 = (0, l.R)().getState();
        r2 = (0, d.vz)(s3), (0, a.t)(e2), t2((0, d.M3)({ isEditingDisabled: true })), n2?.trackDocEvent(i.o.DOC_PRINTED);
      }, o2 = () => {
        t2((0, d.M3)({ isEditingDisabled: false })), t2((0, d.fH)({ expandedCardsMap: r2 }));
      };
      return window.addEventListener("beforeprint", s2), window.addEventListener("afterprint", o2), () => {
        window.removeEventListener("beforeprint", s2), window.removeEventListener("afterprint", o2);
      };
    }, [t2, e2, n2]);
  }], 617447);
}, 936221, 619897, (e) => {
  "use strict";
  e.s([], 936221), e.i(62902), e.i(852126);
  var t = e.i(391398), i = e.i(613616), r = e.i(707065), n = e.i(958678), s = e.i(191788), o = e.i(317057), l = e.i(653741), a = e.i(82050), d = e.i(418755), c = e.i(349324), u = e.i(171468), f = e.i(820555), h = e.i(176130), p = e.i(995938), g = e.i(910287), m = e.i(88279), x = e.i(835923), j = e.i(988044), b = e.i(743912), v = e.i(684386), y = e.i(600076), w = e.i(935767), C = e.i(164306), S = e.i(534872);
  let k = (0, g.K)(({ docEditorType: e2 }) => {
    let { docId: g2, isUnauthorized: k2, passwordRequired: O, editor: E } = (0, m.U)();
    (0, S.f)(g2, e2);
    let I = (0, d.g)(a.o), { editorAnimationsClass: _, editorAnimationsCSSVars: A } = (0, u.G)({ editor: E, scrollingParentSelector: x.f });
    (0, w.f)(), (0, C.f)(g2);
    let R = (0, s.useRef)(null), T = (0, d.g)(a.Q), P = (0, d.t)();
    (0, y.f)(g2, I?.id, E), console.debug(`%c[MobileDocViewerComponent] RENDER - ${g2}`, "background-color: gold"), (0, s.useEffect)(() => () => {
      P((0, c.X)());
    }, [P]);
    let D = e2 === p.z.COLLABORATIVE;
    return (0, t.jsxs)(t.Fragment, { children: [(0, t.jsxs)(n.default, { children: [(0, t.jsxs)("title", { children: [`${T ? (0, h.J)((0, l.M)(I, T)) + " | " : ""}`, "Gamma"] }), (0, t.jsx)("meta", { name: "viewport", content: (0, f.Q)() ? "width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" : "width=device-width, user-scalable=no" })] }), (0, t.jsx)(r.B, { styles: { html: { overflowX: "hidden" }, body: { overflow: "hidden scroll", WebkitOverflowScrolling: "touch" } } }), O ? (0, t.jsx)(b.f, { docId: g2 }) : k2 ? (0, t.jsx)(v.f, { isInOfflineMode: false, docId: g2 }) : (0, t.jsxs)(i.f, { id: "doc-main", direction: "column", w: "100%", h: "100%", "data-testid": "doc-editor-root", ref: R, flex: "1", className: _, style: { ...A }, children: [(0, t.jsx)(j.f, { doc: T, file: I, docEditorType: e2, commentsEnabled: D, scrollingParentSelector: x.f }), (0, t.jsx)(o.f, { editor: E, file: I })] })] });
  });
  e.s(["f", 0, k], 619897);
}, 555487, (e) => {
  "use strict";
  var t = e.i(191788);
  let i = "drag-in-progress";
  e.s(["f", 0, () => {
    (0, t.useEffect)(() => {
      let e2 = () => {
        document.body.classList.add(i);
      }, t2 = () => {
        document.body.classList.remove(i);
      };
      return document.body.addEventListener("dragstart", e2, true), document.body.addEventListener("dragend", t2, true), document.body.addEventListener("drop", t2, true), document.body.addEventListener("mouseup", t2, true), () => {
        document.body.removeEventListener("dragstart", e2, true), document.body.removeEventListener("dragend", t2, true), document.body.removeEventListener("drop", t2, true), document.body.removeEventListener("mouseup", t2, true);
      };
    }, []);
  }]);
}]);
