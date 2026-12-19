import { A as Z, j as e, D as kn, e as Cn, f as R, g as Y, h as L, B as T, b1 as Ve, b0 as W, d4 as $, bw as es, a as Sn, hA as ns, eu as ss, br as as, cY as cs, cO as ts, hB as rs, bt as mn, bs as hn, hC as is, by as ls, cJ as Ae, hD as os, hE as us, hF as ds, hG as ms, c1 as hs, c4 as fs, bA as ps, aU as A, hH as X, bu as fn, bv as pn, hI as gs, hJ as ys, hK as xs, hL as He, hM as gn, hN as ye, hO as Fe } from "./index.B4KJdnIm.js";
import { r as t, p as yn } from "./utils.B3KshGJL.js";
import { a as K, s as Ie } from "./onboardingSession.BvFeQ556.js";
import { T as vs } from "./textarea.BopR_LSz.js";
const ze = { status: "unknown", reason: "verification_unavailable", message: "We couldn't verify Pause availability. Please try again." };
function js(s) {
  return s.can_pause === true && (!s.pause_eligibility || s.pause_eligibility.status === "eligible");
}
const Pn = 8e3, ge = (s) => typeof s == "object" && s !== null, bs = (s) => ge(s) && (s.kind === "pause" && ge(s.terms) || s.kind === "downgrade" && ge(s.terms) && (s.terms.tier === "research" || s.terms.tier === "max") && typeof s.terms.amount_cents == "number" && typeof s.terms.current_amount_cents == "number" && typeof s.terms.currency == "string" || s.kind === "pay_less" && ge(s.main) && (s.main.type === "lower_price" || s.main.type === "discount" || s.main.type === "interval_switch" && ["paid", "research", "max"].includes(String(s.main.tier)) && ["monthly", "yearly"].includes(String(s.main.interval)) && typeof s.main.starts_at == "string" && typeof s.main.currency == "string" && typeof s.main.amount_cents == "number" && typeof s.main.regular_amount_cents == "number" && (s.main.bills === null || typeof s.main.bills == "number"))) ? s : null, ws = async (s, a) => (await K.post(`${Ie}/payments/cancel_ladder`, a ? { reason: s, first_offer: true } : { reason: s }, { withCredentials: true, timeout: Pn })).data, _s = async (s) => {
  try {
    const { data: a } = await K.post(`${Ie}/payments/cancel_ladder/step`, s, { withCredentials: true, ...s.action === "decline" && { timeout: Pn } });
    return s.action === "accept" ? { accepted: a.result } : { next: String(a.next) };
  } catch (a) {
    const r = K.isAxiosError(a) ? a.response : void 0;
    if (r?.status === 410) return { expired: true };
    if (r?.status === 409 && ge(r.data)) return { next: String(r.data.next), message: typeof r.data.error == "string" ? r.data.error : void 0 };
    throw a;
  }
}, Ns = 2e4, xe = { id: null, steps: [], at: 0 }, xn = async (s, a) => {
  try {
    const { ladder_id: r, steps: h } = await ws(s, a);
    return h === null ? null : !r || !Array.isArray(h) ? xe : { id: r, steps: h.flatMap((i) => bs(i) ?? []), at: 0 };
  } catch {
    return xe;
  }
}, vn = () => ({ ladder: null, reason: "", refetched: false, waiting: null, slow: false, turn: 0, timer: void 0 }), ks = (s, a) => {
  const r = s.steps.findIndex((h, i) => i > s.at && h.kind === a);
  return { ...s, at: a === "cancel" ? s.steps.length : r >= 0 ? r : s.at + 1 };
};
function Cs(s) {
  const a = t.useRef(vn()), [r, h] = t.useState({ ladder: null, waiting: null, slow: false }), i = t.useCallback(() => {
    const { ladder: N, waiting: g, slow: l } = a.current;
    h({ ladder: N, waiting: g, slow: l });
  }, []), b = t.useCallback(async (N, g) => {
    const l = a.current;
    if (l.waiting && (N !== "decline" || !l.slow)) return;
    const o = ++l.turn;
    clearTimeout(l.timer), l.waiting = N, l.slow = false, N === "accept" && (l.timer = setTimeout(() => {
      l.slow = true, i();
    }, Ns)), i();
    const C = await g();
    if (l !== a.current || l.turn !== o) return;
    if (clearTimeout(l.timer), l.waiting = null, l.slow = false, "accepted" in C) return i(), C;
    const { ladder: I, ...B } = C;
    return l.ladder = I, i(), I ? { step: I.steps[I.at] ?? null, ...B } : { off: true };
  }, [i]), y = t.useCallback((N) => b("open", async () => (a.current.reason = N, { ladder: await xn(N, s) })), [b, s]), k = t.useCallback((N) => b(N.action, async () => {
    const g = a.current, l = g.ladder, o = l?.steps[l.at];
    if (!l?.id || !o) return { ladder: xe };
    try {
      const C = await _s({ ladder_id: l.id, step: o.kind, ...N });
      return "accepted" in C ? C : "next" in C ? { ladder: ks(l, C.next), message: C.message } : g.refetched ? { ladder: xe } : (g.refetched = true, { ladder: await xn(g.reason, s) ?? xe });
    } catch (C) {
      const I = { ...l, at: l.steps.length };
      if (N.action === "decline") return { ladder: I };
      const B = K.isAxiosError(C) ? C.response : void 0;
      if (B?.status === 400) return { ladder: I, failed: true };
      const ee = B?.data?.error;
      return { ladder: l, message: typeof ee == "string" ? ee : void 0, failed: true, stay: true };
    }
  }), [b, s]), _ = t.useCallback((N = {}) => k({ action: "accept", ...N }), [k]), O = t.useCallback(() => k({ action: "decline" }), [k]), G = t.useCallback(() => {
    clearTimeout(a.current.timer), a.current = vn(), i();
  }, [i]), { ladder: F, waiting: q, slow: H } = r;
  return { steps: F?.steps ?? null, at: F?.at ?? 0, id: F?.id ?? null, step: F?.steps[F.at] ?? null, opening: q === "open", busy: q === "accept" || q === "decline", slow: H, start: y, accept: _, decline: O, reset: G };
}
const Ss = { pause: "Failed to pause subscription", discount: "We couldn't add your discount. Please try again.", interval_switch: "We couldn't change your billing. Please try again.", lower_price: "We couldn't change your price. Please try again.", downgrade: "We couldn't move you to Pro. Please try again." };
function Ps({ firstOffer: s, pauseMonths: a, setStep: r, setYearlyPause: h, setPauseMonths: i, setDiscount: b, setAcceptedPrice: y, setApiResult: k, refreshUserInfo: _, onCompleted: O }) {
  const G = Cs(s), { start: F, accept: q, decline: H, step: N, steps: g, at: l } = G, o = t.useCallback((u) => {
    if (!u || !("step" in u) || (u.message && Z.error(u.message), u.stay)) return;
    const f = u.step;
    f ? f.kind === "pause" ? (h(f.terms.mode === "yearly"), i(f.terms.default_months), r("pause-offer")) : f.kind === "downgrade" ? r("downgrade-offer") : f.main.type === "discount" ? (b(f.main), r("discount-offer")) : r("price-offer") : r("cancel-confirm");
  }, [r, h, i, b]), C = t.useCallback(async (u) => {
    const f = await F(u);
    return f && "off" in f ? false : (o(f), true);
  }, [F, o]), I = t.useCallback(async () => o(await H()), [H, o]), B = t.useCallback(async () => {
    const u = N;
    if (!u) return;
    const f = await q(u.kind === "pause" ? { pause_months: a } : {});
    if (f) {
      if (!("accepted" in f)) {
        const V = Ss[u.kind === "pay_less" ? u.main.type : u.kind];
        o("failed" in f && f.failed && !f.message ? { ...f, message: V } : f);
        return;
      }
      if (u.kind === "pause") {
        const V = f.accepted ?? {};
        k({ resumesAt: V.resumes_at, renewsAt: V.renews_at }), r("pause-success"), _();
      } else u.kind === "downgrade" ? (y(f.accepted ?? u.terms), r("downgrade-offer-accepted")) : u.main.type === "discount" ? (b(f.accepted ?? u.main), r("discount-offer-accepted")) : (u.main.type === "lower_price" && y(f.accepted ?? u.main), r("price-offer-accepted"));
      O?.();
    }
  }, [N, q, a, o, k, r, _, b, y, O]);
  return { ...G, open: C, accept: B, decline: I, progress: (u) => {
    if (!g) return null;
    const f = g.length + 2;
    return { number: u === "reason" ? 1 : u === "cancel-confirm" ? f : l + 2, total: f };
  } };
}
const Es = ({ open: s, onOpenChange: a, onConfirm: r, resumePrice: h }) => {
  const i = t.useRef("ready"), [b, y] = t.useState("ready");
  t.useLayoutEffect(() => {
    s && i.current === "settled" && (i.current = "ready", y("ready"));
  }, [s]);
  const k = async () => {
    if (!(!s || i.current !== "ready")) {
      i.current = "pending", y("pending");
      try {
        await r();
      } catch {
      } finally {
        i.current = "settled", y("settled"), a(false);
      }
    }
  };
  return e.jsx(kn, { open: s, onOpenChange: a, children: e.jsxs(Cn, { className: "conversion-cancel-dialog max-sm:!w-full max-sm:!max-w-none max-sm:!max-h-[90dvh] max-sm:!rounded-t-[16px] max-sm:!rounded-b-none max-sm:!pb-[calc(24px+env(safe-area-inset-bottom))] z-[100003]", overlayClassName: "z-[100002]", restoreFocus: true, children: [e.jsxs(R, { children: [e.jsx(Y, { children: h ? "Resume your plan today?" : "Undo your cancellation?" }), e.jsx(L, { children: h ? `We\u2019ll charge your saved card ${h} for a new month starting today. Your plan renews at ${h} each month until you cancel. The old bill stays cancelled.` : "This undoes your cancellation, so your plan will renew and you'll be charged again unless you cancel." })] }), e.jsxs("div", { className: "conversion-cancel-actions", children: [e.jsx(T, { className: Ve, onClick: () => a(false), children: b === "pending" ? "Close" : h ? "Stay paused" : "Keep cancelled" }), e.jsx(T, { className: W, onClick: k, disabled: !s || b !== "ready", children: h ? b === "pending" ? "Confirming\u2026" : `Pay ${h} and resume` : "Undo cancellation" })] })] }) });
}, $s = "cancel_price_offer", Ts = "cancel_offer_step", U = (s) => s.interval === "yearly" ? "year" : "month", Hs = (s) => `${$(s.amount_cents, s.currency)} a ${U(s)} from ${es(s.starts_at)}`, jn = { arm: null, offer: null }, Ds = async () => (await K.post(`${Ie}/payments/cancel_offer`, {}, { withCredentials: true, timeout: 5e3 })).data, As = async (s, a) => {
  try {
    return (await K.post(`${Ie}/payments/cancel_offer/accept`, { reason: s, interval: a.interval, amount_cents: a.amount_cents }, { withCredentials: true })).data;
  } catch (r) {
    const h = K.isAxiosError(r) && typeof r.response?.data?.error == "string" ? r.response.data.error : "We couldn't change your price. Please try again.";
    throw new Error(h);
  }
}, Fs = { reason: 1, "pause-offer": 3, "cancel-confirm": 4 }, Is = [{ value: "too_expensive", title: "Too expensive" }, { value: "not_using", title: "I'm not using it enough" }, { value: "project_ended", title: "My project ended" }, { value: "quality", title: "Answers weren't good enough" }, { value: "other", title: "Something else" }], bn = 500, Rs = [1, 2, 3], wn = 2, Ys = 8e3, _n = (s) => {
  const a = Fe[s];
  return [ye(a.basicQueriesPerMonth, "basic queries"), ye(a.maxQueriesPerMonth, "Max queries"), ...s === "paid" ? [] : [ye(a.slrPerMonth, "systematic reviews")], ...a.conciergeSupport ? ["Concierge support"] : [], "Library, drafts and uploads"];
}, Ls = (s) => {
  const [a, r] = [Fe[s], Fe.paid], h = (i, b) => `${ye(r[b], i)} instead of ${a[b]}`;
  return [h("Max queries", "maxQueriesPerMonth"), h("systematic reviews", "slrPerMonth"), ...a.conciergeSupport ? ["No concierge support"] : []];
}, Ms = [ye(Fe.paid.basicQueriesPerMonth, "basic queries"), "Max queries and Pro answers"], Ge = (s, a) => s === "max" ? a.max : s === "research" ? a.research : a.pro;
function pe(s, a) {
  const r = new Date(a ?? Date.now()), h = r.getUTCDate();
  r.setUTCDate(1), r.setUTCMonth(r.getUTCMonth() + s);
  const i = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth() + 1, 0)).getUTCDate();
  return r.setUTCDate(Math.min(h, i)), r;
}
const Nn = (s, a) => ({ accountKey: s, planType: a.plan_type, canPause: js(a), eligibility: a.pause_eligibility ?? null, lowerPrice: a.lower_price ?? null, cancelDiscount: a.cancel_discount, billedPrice: a.billed_price ?? null, intervalSwitch: a.interval_switch ?? null, endsNow: a.cancel_ends_now === null ? void 0 : a.cancel_ends_now === true });
function Os(s) {
  const { billingNotice: a } = Sn(), r = a?.decision?.payment_notice, h = { open: s.open, account: s.open && !s.startAtPause && !s.isPaused && r?.can_manage_billing && r.recovery_on_cancel === true ? a.accountKey : null }, [i, b] = t.useState(h);
  return i.open !== s.open && b(h), i.account && i.account === a.accountKey ? e.jsx(ns, { source: "cancel", onContinue: () => b({ open: true, account: null }), onAccepted: () => {
    s.onCompleted?.(), a.refresh();
  }, onClose: () => s.onOpenChange(false) }) : e.jsx(Bs, { ...s });
}
const Bs = ({ open: s, onOpenChange: a, canPause: r = false, pauseEligibility: h, isPaused: i = false, pausedPlanTier: b, startAtPause: y = false, onCompleted: k }) => {
  const { user: _, refreshUserInfo: O } = Sn(), G = ss("hard_paywall", "control") === "wall" && !_?.paywall_free_chosen, F = i && !as(_?.level), { isIndustry: q } = cs(), H = ts(), N = !i && !(q && _?.level === "paid"), [g, l] = t.useState("reason"), [o, C] = t.useState(null), [I, B] = t.useState(""), ee = t.useId(), [u, f] = t.useState(wn), [V, M] = t.useState(false), [En, Qe] = t.useState(false), [D, le] = t.useState(null), [S, Re] = t.useState(null), P = `${_?.id ?? ""}:${_?.email ?? ""}`, Je = i ? b ?? _?.level : _?.level, [Ye, $n] = t.useState(() => ({ open: s, accountKey: P, name: Ge(Je, H).name }));
  (Ye.open !== s || Ye.accountKey !== P) && $n({ open: s, accountKey: P, name: Ge(Je, H).name });
  const [Le, Me] = t.useState(null), [Oe, ve] = t.useState(false), [oe, je] = t.useState(false), [be, we] = t.useState(null), [_e, ue] = t.useState(null), x = Ps({ firstOffer: _?.offer_tests?.cancel_first_offer === true, pauseMonths: u, setStep: l, setYearlyPause: je, setPauseMonths: f, setDiscount: ue, setAcceptedPrice: we, setApiResult: le, refreshUserInfo: O, onCompleted: k }), { reset: Xe, open: Ze } = x, Ne = !y && _?.offer_tests?.cancel_ladder === true, Be = x.steps !== null, w = V || x.busy, de = w && !x.slow, [en, ke] = t.useState(false), nn = !y && !i && _?.offer_tests?.cancel_discount_offer === true, Ce = !y && !Ne && rs(_, "cancel_price_offer"), z = Ce && Le?.accountKey === P ? Le.opening : jn, sn = s && !i && Ce && Le?.accountKey !== P, v = t.useRef(0), [an, ne] = t.useState(null), se = an?.accountKey === P ? an : null, p = i ? null : se, cn = s && !F && se === null, me = p?.planType ?? null, ae = p?.cancelDiscount, Tn = se?.endsNow === true, Ue = se?.endsNow === false, Se = s && !i && r && (!h || h.status === "eligible") && p?.canPause === true, he = Se || x.step?.kind === "pause", Dn = (n, c) => oe ? new Date(Date.now() + pe(n, c).getTime() - c.getTime()) : pe(n, c), We = p?.eligibility && p.eligibility.status !== "eligible" ? p.eligibility : h, An = We && We.status !== "eligible" ? We : ze, Fn = !Ne && p !== null && !i && !Se;
  t.useEffect(() => {
    if (Xe(), !s) {
      const n = setTimeout(() => {
        l("reason"), C(null), B(""), f(wn), le(null), M(false), Re(null), ve(false), we(null), ue(null), ke(false), je(false);
      }, 300);
      return () => clearTimeout(n);
    }
    l(y ? "pause-offer" : "reason"), M(false), C(null), B(""), le(null), Re(null), ve(false), we(null), ue(null), ke(false), je(false);
  }, [s, P, y, Xe]), t.useEffect(() => {
    let n = true;
    return Me(null), s && !i && Ce && Ds().then((c) => {
      n && Me({ accountKey: P, opening: c });
    }).catch(() => {
      n && Me({ accountKey: P, opening: jn });
    }), () => {
      n = false;
    };
  }, [s, i, P, Ce]), t.useLayoutEffect(() => {
    let n = true;
    v.current += 1, ne(null);
    const c = { accountKey: P, planType: null, canPause: false, eligibility: ze, lowerPrice: null, billedPrice: null };
    let d;
    return s && !F && (y || (d = setTimeout(() => {
      n && ne((m) => m ?? c);
    }, Ys)), mn().then((m) => {
      n && ne(Nn(P, m));
    }).catch(() => {
      n && ne(c);
    })), () => {
      n = false, clearTimeout(d), v.current += 1;
    };
  }, [s, i, F, P, y]);
  const fe = t.useCallback(() => {
    y ? a(false) : l("reason");
  }, [y, a]);
  t.useEffect(() => {
    s && g === "pause-offer" && !he && (p !== null || !y) && !Be && fe();
  }, [s, g, he, p, y, fe, Be]), t.useEffect(() => {
    let n = true;
    return (g === "pause-offer" || g === "cancel-confirm") && (S || hn().then((c) => {
      if (!n || !c.billing_cycle_end) return;
      const d = new Date(c.billing_cycle_end);
      isNaN(d.getTime()) || Re(d);
    }).catch(() => {
    })), () => {
      n = false;
    };
  }, [g, S, P]);
  const In = t.useCallback(async () => {
    if (!he) {
      fe();
      return;
    }
    const n = v.current;
    M(true);
    try {
      const c = await is(u);
      if (n !== v.current) return;
      le({ resumesAt: c.resumes_at }), l("pause-success"), k?.(), O();
    } catch (c) {
      if (n !== v.current) return;
      const d = K.isAxiosError(c) && c.response?.data?.error ? String(c.response.data.error) : null, m = K.isAxiosError(c) ? c.response?.data?.pause_eligibility : null, E = m && (m.status === "ineligible" || m.status === "unknown") && typeof m.reason == "string" && typeof m.message == "string" ? { status: m.status, reason: m.reason, message: m.message } : ze;
      ne({ accountKey: P, planType: me, canPause: false, eligibility: E, lowerPrice: p?.lowerPrice ?? null, cancelDiscount: ae, billedPrice: p?.billedPrice ?? null, endsNow: se?.endsNow }), fe(), Z.error(d ?? "Failed to pause subscription");
    } finally {
      n === v.current && M(false);
    }
  }, [he, P, me, p?.lowerPrice, ae, p?.billedPrice, se?.endsNow, u, O, k, fe]), Rn = t.useCallback(async () => {
    const n = v.current;
    M(true);
    try {
      const c = await ls({ reason: o ?? "", feedback: I.trim(), ...p?.intervalSwitch?.interval === "year" && !p.intervalSwitch.tier && { reviewed_yearly_switch: p.intervalSwitch.starts_at } }, () => {
      }, () => {
      }, ...x.id ? [x.id] : []);
      if (n !== v.current) return;
      let d = c?.cancellation_effective_at;
      if (!d && !c?.effective_immediately) try {
        d = (await hn()).billing_cycle_end ?? void 0;
      } catch {
      }
      if (n !== v.current) return;
      le({ accessUntil: d, remainsPaused: c?.remains_paused ?? i, effectiveImmediately: c?.effective_immediately ?? false, unpaidRenewal: c?.unpaid_renewal === true, billingReviewRequired: c?.billing_review_required === true, confirmationEmailed: c?.confirmation_emailed === true }), l("cancel-success"), k?.(), O();
    } catch (c) {
      if (n !== v.current) return;
      if (c.code === "review_yearly_switch") {
        const d = await mn().catch(() => null);
        if (n !== v.current) return;
        d && ne(Nn(P, d));
      }
      Z.error(c instanceof Error ? c.message : "Failed to cancel subscription");
    } finally {
      n === v.current && M(false);
    }
  }, [P, o, I, p?.intervalSwitch, O, i, k, x.id]), ce = t.useCallback(() => {
    if (je(false), Se) {
      o && Ae("cancel_pause_shown", { reason: o }), l("pause-offer");
      return;
    }
    l("cancel-confirm");
  }, [Se, o]), tn = { ...Ge(_?.level, H), name: Ye.name }, rn = p?.billedPrice, j = me === "monthly" && rn?.currency === "usd" ? { ...tn, monthly: rn.amount_cents / 100 } : tn, Pe = p?.lowerPrice, Ke = Pe ? `${$(Pe.amount_cents, Pe.currency)} a ${U(Pe)}` : "your current price", Ee = Math.round((j.monthly - j.annual) * 1200) / 100, ln = t.useCallback(() => {
    !i && o === "too_expensive" && me === "monthly" && N && !p?.lowerPrice && !ae && Ee > 0 ? l("annual-offer") : ce();
  }, [o, i, me, N, p?.lowerPrice, ae, Ee, ce]), Yn = t.useCallback(async () => {
    if (Ne && o && await Ze(o)) return;
    const { arm: n, offer: c } = z;
    if (n && o && !Oe) {
      if (ve(true), os({ experiment: $s, variant: n, surface: Ts, context: { reason: o } }), c) {
        Ae("cancel_offer_shown", { reason: o, interval: c.interval }), l("price-offer");
        return;
      }
    } else if (!n && nn && o && us.has(o) && !Oe) {
      ve(true);
      const d = v.current;
      ke(true);
      const m = await ds(o).then((E) => E.offer).catch(() => null);
      if (d !== v.current) return;
      if (ke(false), m) {
        ue(m), l("discount-offer");
        return;
      }
    }
    ln();
  }, [Ne, Ze, z, nn, o, Oe, ln]), Ln = t.useCallback(async () => {
    if (!o || !z.offer) return;
    const n = v.current;
    M(true);
    try {
      const c = await As(o, z.offer);
      if (n !== v.current) return;
      we(c), l("price-offer-accepted"), k?.();
    } catch (c) {
      if (n !== v.current) return;
      Z.error(c instanceof Error ? c.message : "We couldn't change your price. Please try again.");
    } finally {
      n === v.current && M(false);
    }
  }, [o, z.offer, k]), Mn = t.useCallback(() => {
    const { offer: n } = z;
    n && o && Ae("cancel_offer_declined", { reason: o, interval: n.interval }), ce();
  }, [z, o, ce]), on = t.useCallback((n) => {
    o && Ae(n, { reason: o });
  }, [o]), On = t.useCallback(async () => {
    if (!o) return;
    const n = v.current;
    M(true);
    try {
      const c = await ms(o);
      if (n !== v.current) return;
      ue(c), l("discount-offer-accepted"), k?.();
    } catch (c) {
      if (n !== v.current) return;
      Z.error(c instanceof Error ? c.message : "We couldn't add your discount. Please try again.");
    } finally {
      n === v.current && M(false);
    }
  }, [o, k]), te = hs({ existingSubscriberOnly: true }), Bn = t.useCallback(async () => {
    const n = _?.level === "max" ? "maxYearly" : _?.level === "research" ? "researchYearly" : "yearly";
    await te.checkout(n);
  }, [te, _?.level]), re = x.step?.kind === "pay_less" ? x.step.main : null, qe = re?.type === "lower_price" ? re : z.offer, Un = x.step?.kind === "pause" ? x.step.terms.months : null, $e = x.step?.kind === "downgrade" ? x.step.terms : null, Te = x.progress(g) ?? { number: Fs[g] ?? 2, total: 4 }, ie = Be ? { price: x, discount: x, pause: x } : { price: { accept: Ln, decline: Mn }, discount: { accept: On, decline: () => {
    on("cancel_discount_declined"), ce();
  } }, pause: { accept: In, decline: () => {
    if (y) return a(false);
    on("cancel_pause_declined"), l("cancel-confirm");
  } } }, De = g === "pause-success" || g === "cancel-success" || g === "price-offer-accepted" || g === "discount-offer-accepted" || g === "downgrade-offer-accepted", Q = () => e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsx(Y, { children: "Why are you cancelling?" }), e.jsx(L, { className: "sr-only", children: "Choose the reason that best fits. This does not cancel your plan." })] }), e.jsx(fn, { value: o ?? "", onValueChange: C, className: "conversion-cancel-reasons", "aria-label": "Cancellation reason", children: Is.map((n) => e.jsxs("label", { className: "conversion-cancel-reason", "data-selected": o === n.value, children: [e.jsx(pn, { indicator: "dot", value: n.value, "aria-label": n.title, disabled: w }), e.jsx("span", { children: n.title })] }, n.value)) }), e.jsxs("div", { className: "conversion-cancel-feedback", children: [e.jsxs("label", { htmlFor: ee, children: ["Anything else you'd like to tell us? ", e.jsx("span", { children: "optional" })] }), e.jsx(vs, { id: ee, value: I, maxLength: bn, disabled: w, onChange: (n) => B(n.target.value.slice(0, bn)), rows: 3, placeholder: "What could we have done better?" })] }), Fn && e.jsxs("p", { className: "conversion-cancel-hint", children: [An.message, " You can still continue with cancellation."] }), e.jsxs("div", { className: "conversion-cancel-actions", children: [e.jsx(T, { className: Ve, onClick: () => a(false), disabled: w, children: "Back" }), e.jsx(T, { className: W, onClick: Yn, disabled: !o || w || cn || sn || en || x.opening, children: cn || sn || en || x.opening ? "Loading options\u2026" : "Continue" })] })] }), Wn = (n) => {
    const c = $(n.amount_cents, n.currency), d = $(n.current_amount_cents, n.currency), m = U(n);
    return e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsxs("span", { className: "conversion-cancel-badge", children: [e.jsx("img", { src: "/img/conversion/cancel-gift.svg", alt: "" }), "Offer for you"] }), e.jsxs(Y, { className: "conversion-cancel-offer-title text-xl font-bold text-[#262626]", children: ["Stay on Pro for ", c, " a ", m] }), e.jsx(L, { className: "text-sm text-[#6B788E]", children: "Before you go: keep everything you use, for less." })] }), e.jsxs("div", { className: "conversion-cancel-price-card", children: [e.jsxs("div", { className: "conversion-cancel-price-line", children: [e.jsxs("p", { className: "text-sm text-[#354764]", children: [e.jsxs("span", { className: "sr-only", children: ["Instead of ", d, ", "] }), e.jsx("s", { "aria-hidden": "true", className: "mr-2 text-[#6B788E]", children: d }), e.jsx("strong", { className: "conversion-cancel-price-amount text-lg text-[#262626]", children: c }), " ", "a ", m] }), e.jsxs("span", { className: "conversion-cancel-savings", children: ["Save", " ", $(n.current_amount_cents - n.amount_cents, n.currency), " ", "a ", m] })] }), e.jsxs("p", { className: "conversion-cancel-kept", children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), "Nothing is removed. Same Pro plan, same limits."] }), e.jsx("ul", { className: "conversion-cancel-benefits", children: _n("paid").map((E) => e.jsxs("li", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), E] }, E)) })] }), e.jsxs("p", { className: "conversion-cancel-price-note", children: ["The new price starts on your next bill on", " ", X(n.starts_at), " and stays for as long as you keep Pro. Nothing is charged today."] }), e.jsxs("div", { className: "conversion-cancel-offer-actions", children: [e.jsx(T, { onClick: ie.price.accept, disabled: w, className: "bg-[#A53E5A] text-white hover:bg-[#8F324B]", children: w ? "Saving..." : `Keep Pro for ${c} a ${m}` }), e.jsx("button", { type: "button", onClick: ie.price.decline, disabled: de, className: "conversion-cancel-decline", children: "No thanks, continue cancelling" })] })] });
  }, un = (n, c) => {
    const d = c && He[c.tier], m = e.jsxs("strong", { children: [$(n.amount_cents, n.currency), " a", " ", U(n)] }), E = c?.current_amount_cents ?? qe?.current_amount_cents;
    return e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "conversion-cancel-result-icon", children: e.jsx("img", { src: "/img/conversion/cancel-success-check.svg", alt: "" }) }), e.jsxs(R, { children: [e.jsx(Y, { children: d ? "You're moving to Pro" : "You're staying on Pro" }), e.jsx(L, { children: d ? e.jsxs(e.Fragment, { children: ["You keep ", d, " until ", A(n.starts_at), ". Then you're on Pro at ", m, ". Nothing is charged today."] }) : e.jsxs(e.Fragment, { children: ["Your price changes to ", m, " on", " ", A(n.starts_at), ". Nothing is charged today. It stays at this price for as long as you keep Pro."] }) })] }), e.jsxs("dl", { className: "conversion-cancel-receipt", children: [e.jsxs("div", { children: [e.jsx("dt", { children: "Plan" }), e.jsx("dd", { children: d ? `${d}, then Pro` : "Pro" })] }), E !== void 0 && e.jsxs("div", { children: [e.jsx("dt", { children: "Old price" }), e.jsx("dd", { children: e.jsxs("s", { children: [$(E, n.currency), " a", " ", U(n)] }) })] }), e.jsxs("div", { children: [e.jsx("dt", { children: "New price" }), e.jsxs("dd", { children: [$(n.amount_cents, n.currency), " a", " ", U(n)] })] }), e.jsxs("div", { children: [e.jsx("dt", { children: "Starts" }), e.jsx("dd", { children: A(n.starts_at) })] })] }), e.jsx("p", { className: "conversion-cancel-hint conversion-cancel-centered", children: "We've emailed you a receipt of this change." }), e.jsx(T, { className: `${W} conversion-cancel-full`, onClick: () => a(false), children: "Done" })] });
  }, Kn = (n) => {
    const { plan: c, percent: d, bills: m } = gn(n), E = $(n.amount_cents, n.currency);
    return e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsxs("span", { className: "conversion-cancel-badge", children: [e.jsx("img", { src: "/img/conversion/cancel-gift.svg", alt: "" }), "Offer for you"] }), e.jsxs(Y, { className: "conversion-cancel-offer-title text-xl font-bold text-[#262626]", children: ["Stay on ", c, " with ", d, " off your ", m] }), e.jsx(L, { className: "text-sm text-[#6B788E]", children: "Before you go: keep everything you use, for less." })] }), e.jsxs("div", { className: "conversion-cancel-price-card", children: [e.jsxs("div", { className: "conversion-cancel-price-line", children: [e.jsxs("p", { className: "text-sm text-[#354764]", children: [e.jsxs("span", { className: "sr-only", children: ["Instead of ", E, ", "] }), e.jsx("s", { "aria-hidden": "true", className: "mr-2 text-[#6B788E]", children: E }), e.jsx("strong", { className: "conversion-cancel-price-amount text-lg text-[#262626]", children: $(n.discounted_amount_cents, n.currency) }), " ", "a ", U(n)] }), e.jsxs("span", { className: "conversion-cancel-savings", children: ["Save", " ", $((n.amount_cents - n.discounted_amount_cents) * n.bills, n.currency)] })] }), e.jsxs("p", { className: "conversion-cancel-kept", children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), "Nothing is removed. Same ", c, " plan, same limits."] }), e.jsx("ul", { className: "conversion-cancel-benefits", children: _n(n.tier).map((J) => e.jsxs("li", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), J] }, J)) })] }), e.jsxs("p", { className: "conversion-cancel-price-note", children: ["Starts on your next bill on ", X(n.starts_at), ", then", " ", c, " is ", E, " a ", U(n), " again. Nothing is charged today."] }), e.jsxs("div", { className: "conversion-cancel-offer-actions", children: [e.jsx(T, { onClick: ie.discount.accept, disabled: w, className: "bg-[#A53E5A] text-white hover:bg-[#8F324B]", children: w ? "Saving..." : `Keep ${c} with ${d} off` }), e.jsx("button", { type: "button", onClick: ie.discount.decline, disabled: de, className: "conversion-cancel-decline", children: "No thanks, continue cancelling" })] })] });
  }, dn = (n, c) => {
    const d = $(n.amount_cents, n.currency), m = $(n.regular_amount_cents, n.currency), E = U(n), J = He[n.tier];
    return e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsx(Y, { children: c ? "Your billing change is scheduled" : `Keep ${J} and pay ${n.interval}` }), e.jsxs(L, { children: [n.interval === "monthly" && "Pay monthly, with no yearly commitment. ", "Your current bill stays the same. Your ", n.interval, " billing starts on ", A(n.starts_at), ". Nothing is charged or refunded today."] })] }), e.jsxs("div", { className: "conversion-cancel-price-card", children: [e.jsxs("strong", { children: [d, " a ", E] }), e.jsx("p", { children: n.bills === null ? "You keep this price for as long as you keep Pro." : `For ${n.bills === 1 ? "your first bill" : `your first ${n.bills} bills`}. After that, you pay ${m} a ${E}.` })] }), c ? e.jsx(T, { className: W, onClick: () => a(false), children: "Done" }) : e.jsxs("div", { className: "conversion-cancel-offer-actions", children: [e.jsx(T, { onClick: x.accept, disabled: w, className: W, children: w ? "Saving..." : `Switch to ${n.interval} billing` }), e.jsx("button", { type: "button", onClick: x.decline, disabled: de, className: "conversion-cancel-decline", children: "No thanks, continue cancelling" })] })] });
  }, qn = (n) => {
    const c = $(n.amount_cents, n.currency), d = $(n.current_amount_cents, n.currency), m = U(n), E = He[n.tier];
    return e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsxs("span", { className: "conversion-cancel-badge", children: [e.jsx("img", { src: "/img/conversion/cancel-gift.svg", alt: "" }), "Offer for you"] }), e.jsxs(Y, { className: "conversion-cancel-offer-title text-xl font-bold text-[#262626]", children: ["Switch to Pro for ", c, " a ", m] }), e.jsx(L, { className: "text-sm text-[#6B788E]", children: "Before you go: keep AnswerThis on Pro, for less." })] }), e.jsxs("div", { className: "conversion-cancel-price-card", children: [e.jsxs("div", { className: "conversion-cancel-price-line", children: [e.jsxs("p", { className: "text-sm text-[#354764]", children: [e.jsxs("span", { className: "sr-only", children: ["Instead of ", d, ", "] }), e.jsx("s", { "aria-hidden": "true", className: "mr-2 text-[#6B788E]", children: d }), e.jsx("strong", { className: "conversion-cancel-price-amount text-lg text-[#262626]", children: c }), " ", "a ", m] }), e.jsxs("span", { className: "conversion-cancel-savings", children: ["Save", " ", $(n.current_amount_cents - n.amount_cents, n.currency), " ", "a ", m] })] }), e.jsxs("p", { className: "conversion-cancel-kept", children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), "Your Library, drafts and uploads stay. What changes on Pro:"] }), e.jsx("ul", { className: "conversion-cancel-benefits", children: Ls(n.tier).map((J) => e.jsxs("li", { children: [e.jsx("img", { src: "/img/conversion/cancel-cross.svg", alt: "" }), J] }, J)) })] }), e.jsxs("p", { className: "conversion-cancel-price-note", children: ["You keep ", E, " until your next bill on", " ", X(n.starts_at), ". Then Pro is ", c, " a ", m, " for as long as you keep it. Nothing is charged today."] }), e.jsxs("div", { className: "conversion-cancel-offer-actions", children: [e.jsx(T, { onClick: x.accept, disabled: w, className: "bg-[#A53E5A] text-white hover:bg-[#8F324B]", children: w ? "Saving..." : `Switch to Pro for ${c} a ${m}` }), e.jsx("button", { type: "button", onClick: x.decline, disabled: de, className: "conversion-cancel-decline", children: "No thanks, continue cancelling" })] })] });
  }, Hn = (n) => {
    const { plan: c, percent: d, bills: m } = gn(n);
    return e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "conversion-cancel-result-icon", children: e.jsx("img", { src: "/img/conversion/cancel-success-check.svg", alt: "" }) }), e.jsxs(R, { children: [e.jsxs(Y, { children: ["You're staying on ", c] }), e.jsxs(L, { children: ["Your ", m, " ", n.bills > 1 ? "are" : "is", " ", d, " off, starting ", A(n.starts_at), ". Nothing is charged today. We've emailed you a receipt."] })] }), e.jsx(T, { className: `${W} conversion-cancel-full`, onClick: () => a(false), children: "Done" })] });
  }, zn = () => e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [!y && e.jsx("span", { className: "conversion-cancel-badge conversion-cancel-last-option", children: "Last option" }), e.jsx(Y, { children: y ? `Pause ${j.name} while you're away` : `Pause ${j.name} instead of cancelling` }), e.jsx(L, { children: oe ? "Take a break from today. The months you pause are added to your year, so you lose nothing you paid for." : "Take a break. You pay nothing while it is paused, and everything is waiting when you come back." })] }), e.jsx(fn, { className: "conversion-pause-durations", value: String(u), onValueChange: (n) => f(Number(n)), "aria-label": "Pause duration", children: (Un ?? Rs).map((n) => e.jsxs("label", { "data-selected": u === n, children: [e.jsxs("span", { children: [e.jsx(pn, { indicator: "dot", value: String(n), "aria-label": `${n} month${n > 1 ? "s" : ""}`, disabled: w }), e.jsxs("strong", { children: [n, " month", n > 1 ? "s" : ""] })] }), e.jsx("span", { children: S ? `Back on ${X(Dn(n, S))}` : "Resumes automatically" })] }, n)) }), e.jsxs("div", { className: "conversion-cancel-preserved", children: [e.jsxs("p", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), oe ? "Paid questions stop today." : S ? `Billing stops after ${X(S)}.` : "Billing stops at the end of your current billing period.", " ", "Nothing is charged while paused."] }), e.jsxs("p", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), "Your library, drafts, answers and reviews stay as they are."] }), e.jsxs("p", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), oe ? S ? `Your renewal moves from ${A(S)} to ${A(pe(u, S))}.` : "Your renewal moves out by the months you pause." : S ? `${j.name} comes back on ${X(pe(u, S))} at ${Ke}.` : `${j.name} resumes automatically at ${Ke}.`] }), !oe && ae && e.jsx("p", { children: gs(ae) })] }), e.jsx(T, { className: `${W} conversion-cancel-full`, onClick: ie.pause.accept, disabled: w || !he, children: w ? "Pausing..." : `Pause for ${u} month${u > 1 ? "s" : ""}` }), e.jsx("button", { type: "button", className: "conversion-cancel-decline conversion-cancel-decline-tight", onClick: ie.pause.decline, disabled: de, children: y ? "No thanks, keep my plan" : "No thanks, continue cancelling" })] }), Gn = () => e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsxs(Y, { children: ["Cancel your ", j.name, " plan?"] }), e.jsxs(L, { children: [F ? "Your plan is paused. If you cancel, it won't renew and you won't be charged again." : e.jsxs(e.Fragment, { children: [Tn ? e.jsxs(e.Fragment, { children: ["Your last payment didn't go through, so your plan ends as soon as you cancel. We won't try your card again.", " "] }) : Ue ? S ? e.jsxs(e.Fragment, { children: ["You keep ", j.name, " until", " ", e.jsx("strong", { children: A(S) }), ".", " "] }) : e.jsxs(e.Fragment, { children: ["You keep ", j.name, " until your billing period ends.", " "] }) : e.jsxs(e.Fragment, { children: ["Your plan ends when your paid period does, or as soon as you cancel if your last payment didn't go through.", " "] }), G ? "After that you need a plan to start new work." : "After that your account moves to Free."] }), p?.intervalSwitch && p.billedPrice && e.jsxs(e.Fragment, { children: [" ", "Your", " ", p.intervalSwitch.tier ? "move to Pro" : p.intervalSwitch.interval === "year" ? "switch to yearly" : "switch to monthly", " ", "ends too: if you continue your plan, it will renew", " ", p.intervalSwitch.tier ? "" : p.intervalSwitch.interval === "year" ? "monthly " : "yearly ", "at", " ", $(p.billedPrice.amount_cents, p.billedPrice.currency), " ", "on ", A(p.intervalSwitch.starts_at), "."] })] })] }), e.jsxs("div", { className: "conversion-cancel-summary", children: [e.jsxs("section", { children: [e.jsx("strong", { children: S && Ue ? `What stops on ${A(S)}` : "What stops" }), Ms.map((n) => e.jsxs("p", { children: [e.jsx("img", { src: "/img/conversion/cancel-cross.svg", alt: "" }), n] }, n))] }), e.jsxs("section", { children: [e.jsx("strong", { children: "What you keep" }), e.jsxs("p", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), "Your library, drafts and past answers"] }), e.jsxs("p", { children: [e.jsx("img", { src: "/img/conversion/plan-check.svg", alt: "" }), "Reading and exporting everything you made"] })] })] }), e.jsxs("div", { className: "conversion-cancel-actions conversion-cancel-actions-compact", children: [e.jsxs(T, { className: Ve, onClick: () => a(false), disabled: w, children: ["Keep ", j.name] }), e.jsx(T, { className: "conversion-cancel-confirm-button", onClick: Rn, disabled: w, children: w ? "Cancelling..." : "Cancel plan" })] }), e.jsxs("p", { className: "conversion-cancel-hint conversion-cancel-centered", children: [Ue && "No refund for the time left. ", "You can restart", " ", j.name, " any time."] })] }), Vn = () => e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "conversion-cancel-result-icon", children: e.jsx("img", { src: "/img/conversion/cancel-pause.svg", alt: "" }) }), e.jsxs(R, { children: [e.jsxs(Y, { children: [j.name, " is paused"] }), e.jsxs(L, { children: [D?.renewsAt ? e.jsxs(e.Fragment, { children: ["It comes back on", " ", e.jsx("strong", { children: A(D.resumesAt ?? "") }), ". Your renewal moves to", " ", e.jsx("strong", { children: A(D.renewsAt) }), "."] }) : S ? e.jsxs(e.Fragment, { children: ["You keep ", j.name, " until", " ", e.jsx("strong", { children: X(S) }), ". Then it pauses for ", u, " month", u > 1 ? "s" : "", " and comes back on", " "] }) : e.jsx(e.Fragment, { children: "Your subscription resumes automatically on " }), !D?.renewsAt && e.jsxs(e.Fragment, { children: [e.jsx("strong", { children: A(D?.resumesAt ?? pe(u, S)) }), " ", "at ", Ke, "."] })] })] }), e.jsx("p", { className: "conversion-cancel-hint conversion-cancel-centered", children: "Nothing is charged while paused. You can resume early from Plan and billing." }), e.jsx(T, { className: `${W} conversion-cancel-full`, onClick: () => a(false), children: "Done" }), !y && e.jsx("button", { type: "button", className: "conversion-cancel-decline", onClick: () => l("cancel-confirm"), children: "Cancel plan instead" })] }), Qn = async () => {
    M(true);
    try {
      await ps(), O(), Z.success(`${j.name} restarted. It renews as usual.`), a(false);
    } catch (n) {
      Z.error(n instanceof Error ? n.message : "Could not restart your plan. Please try again.");
    } finally {
      M(false);
    }
  }, Jn = () => {
    const n = D?.accessUntil ? A(D.accessUntil) : "the end of your current billing period", c = G ? "Your library, reviews, and drafts stay saved. Choose a plan to start new work again." : "Your library, reviews, and drafts remain available under your current account limits.";
    return e.jsxs(e.Fragment, { children: [e.jsx("div", { className: "conversion-cancel-result-icon", children: e.jsx("img", { src: "/img/conversion/cancel-success-check.svg", alt: "" }) }), e.jsxs(R, { children: [e.jsxs(Y, { children: ["Your ", j.name, " plan is cancelled"] }), e.jsx(L, { children: D?.unpaidRenewal ? e.jsxs(e.Fragment, { children: ["Your last payment didn't go through, so your paid plan has ended now and that payment won't be collected. ", c] }) : D?.effectiveImmediately ? e.jsxs(e.Fragment, { children: ["Your paid subscription has ended. ", c] }) : D?.remainsPaused ? e.jsxs(e.Fragment, { children: ["Your subscription remains paused and will end on", " ", e.jsx("strong", { children: n }), ". It will not renew."] }) : e.jsxs(e.Fragment, { children: ["You still have ", j.name, " until", " ", e.jsx("strong", { children: n }), ".", D?.confirmationEmailed && e.jsxs(e.Fragment, { children: [e.jsx("br", {}), "We'll email you a confirmation."] })] }) })] }), D?.billingReviewRequired && e.jsxs("p", { role: "alert", className: "rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700", children: [D.effectiveImmediately ? "Your subscription is cancelled" : "Cancellation is scheduled", ", but a pending billing adjustment needs review. Please contact support. You do not need to cancel again."] }), e.jsx(T, { className: `${W} conversion-cancel-full`, onClick: () => a(false), children: "Back to AnswerThis" }), D?.effectiveImmediately ? e.jsx("p", { className: "conversion-cancel-hint conversion-cancel-centered", children: "If you change your mind, you can start a new plan any time." }) : e.jsxs("button", { type: "button", className: "conversion-cancel-decline", onClick: () => Qe(true), disabled: w, children: ["Changed your mind? Restart ", j.name] })] });
  }, Xn = () => e.jsxs(e.Fragment, { children: [e.jsxs(R, { children: [e.jsxs(Y, { className: "text-xl font-bold text-[#262626]", children: ["Keep everything for ", ys(j), "% less"] }), e.jsx(L, { className: "text-sm text-[#6B788E]", children: `Switch to annual billing: $${j.annual}/mo ($${xs(j)}/year) instead of $${j.monthly}/mo \u2014 you save $${Ee} a year. You'll be charged today, prorated for the unused part of this month.` })] }), e.jsxs("div", { className: "flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 p-4", children: [e.jsx(yn, { className: "mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" }), e.jsxs("p", { className: "text-sm text-[#354764]", children: ["Same ", j.name, " plan, same features and everything you've built \u2014 just billed once a year instead of monthly."] })] }), e.jsxs("div", { className: "conversion-cancel-offer-actions", children: [e.jsxs(T, { onClick: Bn, disabled: te.isLoading, className: "bg-[#A53E5A] text-white hover:bg-[#8F324B]", children: [e.jsx(yn, { className: "mr-2 h-4 w-4" }), te.isLoading ? "Switching..." : `Switch to annual \u2014 save $${Ee}`] }), e.jsx("button", { type: "button", onClick: ce, disabled: te.isLoading, className: "conversion-cancel-decline", children: "No thanks, continue" })] })] }), Zn = () => {
    switch (g) {
      case "reason":
        return Q();
      case "price-offer":
        return re?.type === "interval_switch" ? dn(re, false) : qe ? Wn(qe) : Q();
      case "price-offer-accepted":
        return re?.type === "interval_switch" ? dn(re, true) : be ? un(be) : Q();
      case "discount-offer":
        return _e ? Kn(_e) : Q();
      case "discount-offer-accepted":
        return _e ? Hn(_e) : Q();
      case "downgrade-offer":
        return $e ? qn($e) : Q();
      case "downgrade-offer-accepted":
        return be && $e ? un(be, $e) : Q();
      case "annual-offer":
        return Xn();
      case "pause-offer":
        return zn();
      case "pause-success":
        return Vn();
      case "cancel-confirm":
        return Gn();
      case "cancel-success":
        return Jn();
    }
  };
  return e.jsx(e.Fragment, { children: e.jsx(kn, { open: s, onOpenChange: a, children: e.jsxs(Cn, { className: `conversion-cancel-dialog max-sm:!w-full max-sm:!max-w-none max-sm:!max-h-[90dvh] max-sm:!rounded-t-[16px] max-sm:!rounded-b-none max-sm:!pb-[calc(24px+env(safe-area-inset-bottom))] z-[100003] ${De ? "conversion-cancel-success" : ""} ${g === "reason" ? "conversion-cancel-reason-step" : ""}`, overlayClassName: "z-[100002]", showCloseButton: false, onInteractOutside: (n) => {
    De || n.preventDefault();
  }, onEscapeKeyDown: (n) => {
    De || n.preventDefault();
  }, children: [e.jsxs("div", { className: "conversion-cancel-top", children: [!De && !y && e.jsxs("div", { className: "conversion-cancel-progress", "aria-label": `Cancel plan: ${g === "reason" ? "your reason" : g === "cancel-confirm" ? "confirm cancellation" : "review your options"}`, children: [Array.from({ length: Te.total }, (n, c) => e.jsx("i", { "data-complete": c < Te.number }, c)), e.jsxs("span", { children: ["Cancel plan \xB7 step ", Te.number, " of ", Te.total] })] }), e.jsx("button", { type: "button", "aria-label": "Close", className: "conversion-cancel-close", onClick: () => a(false), disabled: w, children: e.jsx("img", { src: "/img/conversion/cancel-close.svg", alt: "" }) })] }), Zn(), e.jsx(fs, { ...te.confirmDialogProps }), e.jsx(Es, { open: s && g === "cancel-success" && En, onOpenChange: Qe, onConfirm: Qn })] }) }) });
}, zs = Object.freeze(Object.defineProperty({ __proto__: null, default: Os }, Symbol.toStringTag, { value: "Module" }));
export { Os as C, Es as R, zs as a, js as c, Hs as l };
