import { r } from "./utils.B3KshGJL.js";
import { dI as ze } from "./index.B4KJdnIm.js";
import { s as Je, a as Ce, r as b, b as ce } from "./piClientTelemetry.sEDFdrpr.js";
import { b as Ke } from "./onboardingSession.BvFeQ556.js";
const Qe = "chat_reference,permission_opt_out", we = { written: false, revision: 0 }, We = /* @__PURE__ */ new Set(["streaming_token", "streaming_draft", "streaming_thinking"]), je = 150, ke = 2, Ve = { processing: [5, 85], streaming_thinking: [3, 60], streaming_tool_call: [3, 60], streaming_sources: [3, 60], streaming_token: [1, 90], streaming_draft: [1, 90] }, Pe = (t) => t === "failed" || t === "error", Ze = (t, s) => {
  if (s === "queued") return 10;
  const [_, E] = Ve[s] ?? [0, t];
  return Math.min(t + _, E);
}, qe = (t, s) => s.status === "completed" ? 100 : Pe(s.status) ? s.regenerating || s.retrying ? t : 0 : s.status === "processing" && s.token_metadata?.type === "model_request" ? t : s.progress ?? Ze(t, s.status), He = (t, s, _) => {
  const E = qe(t, s), h = s.status === "completed" || Pe(s.status);
  return _ && !h ? Math.max(t, E) : E;
}, sr = ({ queryHash: t, enabled: s = true, paused: _ = false, onCompleted: E, onError: h, streamUrl: z, legacySandboxStream: ue = false, token: J, turnId: u, onSandboxLost: ie, preserveAttemptHistory: D = false }) => {
  const [K, ae] = r.useState(null), [ye, Q] = r.useState("Initializing..."), [be, x] = r.useState(0), [he, fe] = r.useState([]), i = r.useRef(0), [De, A] = r.useState(false), [xe, k] = r.useState(false), [Ae, W] = r.useState(""), [Me, le] = r.useState(""), p = r.useRef(void 0), [Oe, j] = r.useState(we), V = r.useRef([]), Z = r.useRef(/* @__PURE__ */ new Set()), M = r.useRef(false), O = r.useRef(""), $ = r.useRef([]), d = r.useRef(null), me = r.useRef(), C = r.useRef(_);
  C.current = _;
  const l = JSON.stringify([t, u]), q = r.useRef(), g = r.useRef(), H = r.useRef(), [$e, Ne] = r.useState(0), U = r.useRef(null);
  r.useEffect(() => {
    if (_ || g.current === l) return g.current = q.current ?? g.current, U.current?.();
    H.current === l && Ne((n) => n + 1);
  }, [_]);
  const ve = r.useCallback((n) => (V.current.forEach(n), Z.current.add(n), () => {
    Z.current.delete(n);
  }), []), N = r.useRef(false), v = r.useCallback((n) => {
    n.status === "streaming_token" && M.current || (n.status === "streaming_token" && (M.current = true), !(n.status === "streaming_draft" && N.current) && (n.status === "streaming_draft" && (N.current = true), V.current.push(n), Z.current.forEach((c) => {
      try {
        c(n);
      } catch (te) {
        console.error("stream listener failed:", te);
      }
    })));
  }, []), ge = r.useCallback(() => {
    const n = O.current;
    O.current = "", M.current = false, n.trim() && (W(""), v({ status: "narration", query_hash: t ?? "", message: n, updated_at: (/* @__PURE__ */ new Date()).toISOString() }));
  }, [v, t]), I = r.useCallback(() => {
    d.current && (clearTimeout(d.current), d.current = null), $.current = [];
  }, []), F = r.useCallback(() => {
    I(), W(""), le(""), j(we), p.current = void 0, N.current = false, M.current = false, O.current = "";
  }, [I]), L = r.useCallback(() => {
    F(), V.current = [];
  }, [F]), Ie = 1e3, Fe = 45e3, Le = 3e4, Xe = 8, X = r.useRef(-1), Ye = r.useCallback(() => {
    ae(null), Q("Processing your query..."), x(0), fe([]), L(), i.current = 0, A(false), k(false);
  }, [L]), Se = r.useCallback((n) => {
    if (n.message && typeof n.message == "string") return n.message;
    switch (n.status) {
      case "queued":
        return "Question queued for processing...";
      case "processing":
        return "Analyzing your question...";
      case "pausing":
        return "Saving your progress...";
      case "paused":
        return "Your progress is saved.";
      case "resuming":
        return "Continuing this answer...";
      case "completed":
        return "Answer completed!";
      case "failed":
      case "error":
        return n.error || "Processing failed";
      default:
        return "Processing...";
    }
  }, []), _e = r.useCallback((n) => x((c) => He(c, n, D)), [D]);
  r.useEffect(() => {
    s && t && !K && (x(ke), Q("Processing your query..."));
  }, [s, t, K]);
  const de = r.useRef(E), Re = r.useRef(h), ee = r.useRef(ie), re = r.useRef(null), Be = r.useCallback(() => re.current?.(), []);
  return de.current = E, Re.current = h, ee.current = ie, r.useEffect(() => {
    if (!s || !t) return;
    console.log("queryHash", t);
    const n = Date.now(), c = !!(z && J && (u || ue));
    c && (i.current = 0, X.current = -1);
    const te = me.current !== t;
    me.current = t, !te && D ? F() : (L(), x(ke));
    let T = null, w, P, Y, R = false, y = false, Ee = false, B = false;
    const G = c ? Je("pi.stream.time_to_first_event", { queryHash: t, turnId: u }) : void 0, Te = (e) => {
      B || (B = true, Ce(G, e), G?.end());
    }, pe = (e) => {
      if (!((C.current || g.current === l) && e.status !== "streaming_sources" && e.status !== "pausing" && e.status !== "paused")) {
        if (e.status === "streaming_token" && typeof e.message == "string") {
          const o = e.message;
          O.current += o, W((f) => f + o);
        }
        if ((e.status === "streaming_tool_call" || e.status === "streaming_draft" || e.status === "steering") && ge(), e.status === "streaming_draft" && typeof e.message == "string") {
          const o = e.message, f = e.token_metadata?.draft_id, a = f !== p.current;
          if (a) {
            N.current = false;
            const S = p.current !== void 0;
            j((Ge) => ({ written: false, revision: S ? Ge.revision + 1 : 0 }));
          }
          p.current = f, le((S) => a ? o : S + o);
        }
        e.status === "streaming_tool_call" && e.token_metadata?.type === "tool_result" && p.current !== void 0 && e.token_metadata.tool_call_id === p.current && j((o) => o.written ? o : { ...o, written: true }), v({ ...e, stream_turn_id: u }), ae(e), fe((o) => {
          const f = o[o.length - 1];
          return !f || f.status !== e.status || f.message !== e.message || f.progress !== e.progress ? [...o, e] : o;
        }), _e(e), Q(Se(e)), e.status === "pausing" || e.status === "paused" ? (R = true, m()) : e.status === "completed" ? (c && b("pi.stream.completed", { queryHash: t, turnId: u }), R = true, m(), de.current?.()) : (e.status === "failed" || e.status === "error") && (c && b("pi.stream.terminal_error", { queryHash: t, turnId: u, errorKind: e.status }), c && !e.aborted && !e.retrying && ce("pi_frontend_turn_failed", { queryHash: t, turnId: u, errorKind: e.status }), R = true, m(), Re.current?.(e.error || "Processing failed", e.regenerating, e.auto_recoverable, e.retryable, e.retrying, e.aborted));
      }
    }, ne = () => {
      d.current && (clearTimeout(d.current), d.current = null);
      const e = $.current;
      e.length !== 0 && ($.current = [], e.forEach(pe));
    }, se = () => {
      if (y || R || C.current || g.current === l) return;
      q.current = l, H.current = void 0, console.log(`Setting up SSE connection for queryHash: ${t}, retry: ${i.current}`);
      const e = c ? `${z}/stream?token=${encodeURIComponent(J)}&from_seq=${X.current + 1}${u ? `&turn_id=${encodeURIComponent(u)}` : ""}&cards=${Qe}` : `${Ke}/answer_status_stream/${t}`;
      c && b("pi.stream.open", { queryHash: t, turnId: u, retryCount: i.current });
      const o = new EventSource(e, { withCredentials: !c });
      T = o, A(false), k(false), w = setTimeout(() => {
        console.warn("SSE connection timeout"), k(true), m(), oe();
      }, Fe), o.onmessage = (f) => {
        if (!(y || R || T !== o)) {
          clearTimeout(w), A(true), k(false);
          try {
            const a = JSON.parse(f.data);
            if (c && !Ee && (Ee = true, Te("ok"), b("pi.stream.first_event", { queryHash: t, turnId: u, elapsedMs: Date.now() - n, retryCount: i.current })), c && a.status !== "ping" && a.query_hash !== t) {
              ce("pi_frontend_stream_identity_mismatch", { queryHash: t, turnId: u }), m(), ee.current?.();
              return;
            }
            if (console.log("SSE Status update:", a), c) {
              const { seq: S } = a;
              if (typeof S == "number") {
                if (S <= X.current) return;
                X.current = S;
              }
            } else {
              const S = new Date(a.updated_at).getTime();
              if (!ze(a.status) && S < n - 5e3) {
                console.log("Ignoring old status update");
                return;
              }
            }
            if (i.current > 0 && (i.current = 0), We.has(a.status)) {
              $.current.push(a), d.current || (d.current = setTimeout(ne, je));
              return;
            }
            ne(), pe(a);
          } catch (a) {
            console.error("Error parsing SSE data:", a), m(), oe();
          }
        }
      }, o.onerror = () => {
        if (y || R || T !== o) {
          console.log("SSE connection closed after completion - this is expected");
          return;
        }
        console.error("SSE connection error"), A(false), k(true), oe();
      };
    }, m = () => {
      ne(), w && clearTimeout(w), P && clearTimeout(P), Y && clearTimeout(Y), T && (T.close(), T = null);
    }, oe = () => {
      if (m(), C.current || g.current === l) return;
      if (c && i.current >= Xe) {
        console.warn("Sandbox stream lost after max retries"), Te("unknown_error"), ce("pi_frontend_stream_gave_up", { queryHash: t, turnId: u, retryCount: i.current }), ee.current?.();
        return;
      }
      const e = Math.min(Ie * Math.pow(2, i.current), Le);
      i.current += 1, c && b("pi.stream.reconnect_scheduled", { queryHash: t, turnId: u, retryCount: i.current, elapsedMs: e }), console.log(`SSE retry ${i.current} in ${e}ms`), P = setTimeout(() => {
        se();
      }, e);
    };
    return re.current = () => {
      y || R || C.current || g.current === l || (m(), i.current = 0, se());
    }, U.current = () => (I(), w && clearTimeout(w), P && clearTimeout(P), T ? (Y = setTimeout(() => {
      R = true, m();
    }, 5e3), () => clearTimeout(Y)) : () => {
    }), C.current ? (H.current = l, !q.current && !g.current && (g.current = l)) : se(), () => {
      y = true, U.current = null, re.current = null, m(), B || (B = true, Ce(G, "cancelled"), G?.end());
    };
  }, [s, t, _e, Se, z, ue, J, u, v, ge, F, L, D, I, $e, l]), { reconnect: Be, status: K, statusMessage: ye, progress: be, statusHistory: he, streamedText: Ae, draftText: Me, draftProgress: Oe, subscribeStream: ve, isConnected: De, connectionTimeout: xe, resetStatus: Ye };
};
export { sr as u };
