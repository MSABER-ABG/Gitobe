"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[56565], { 56565: (e, t, r) => {
  r.r(t), r.d(t, { DotLottieReact: () => o, DotLottieWorkerReact: () => f, setWasmUrl: () => i, setWorkerUrl: () => d });
  var n = r(422), s = r(53239), u = r(80263);
  let c = ({ animationId: e2, assetResolver: t2, autoplay: r2, backgroundColor: n2, className: c2, createDotLottie: a2, data: o2, dotLottieRefCallback: l2, layout: f2, loop: i2, loopCount: d2, mode: m, playOnHover: p, renderConfig: E, segment: h, speed: v, src: g, stateMachineConfig: y, stateMachineId: L, style: k, themeData: C, themeId: I, useFrameInterpolation: R, volume: M, workerId: b, ...w }) => {
    let T = (0, s.useRef)(null), D = (0, s.useRef)(null), j = (0, s.useRef)(g), S = (0, s.useRef)(l2), U = (0, s.useRef)(null), W = { speed: v, volume: M, assetResolver: t2, mode: m, loop: i2, loopCount: d2, useFrameInterpolation: R, segment: h, backgroundColor: n2, autoplay: r2, themeId: I, workerId: b, src: g, data: o2, layout: f2, renderConfig: E, animationId: e2, stateMachineConfig: y, stateMachineId: L }, N = (0, s.useRef)(C), x = (0, s.useRef)(W);
    S.current = l2, x.current = W, N.current = C;
    let _ = (0, s.useCallback)((e3) => {
      if (D.current = e3, e3) {
        let t3 = U.current;
        if (t3 && t3.canvas === e3) clearTimeout(t3.timer), U.current = null, T.current = t3.instance;
        else if (T.current?.canvas !== e3) {
          T.current = a2({ ...x.current, canvas: e3 });
          let t4 = T.current;
          t4.addEventListener("load", () => {
            N.current && !x.current?.themeId && t4.setThemeData(N.current);
          });
        }
      } else if (T.current) {
        let e4 = T.current, t3 = e4.canvas;
        T.current = null, t3 instanceof HTMLCanvasElement ? U.current = { canvas: t3, instance: e4, timer: setTimeout(() => {
          U.current?.instance === e4 && (U.current = null), e4.destroy();
        }, 0) } : e4.destroy();
      }
      S.current?.(T.current);
    }, []);
    return (0, s.useEffect)(() => {
      let e3 = (e4) => {
        p && ("mouseenter" === e4.type && T.current?.play(), "mouseleave" === e4.type && T.current?.pause());
      };
      return D.current?.addEventListener("mouseenter", e3), D.current?.addEventListener("mouseleave", e3), () => {
        D.current?.removeEventListener("mouseenter", e3), D.current?.removeEventListener("mouseleave", e3);
      };
    }, [p]), (0, s.useEffect)(() => {
      T.current?.setSpeed(v ?? 1);
    }, [v]), (0, s.useEffect)(() => {
      T.current?.setVolume(M ?? 1);
    }, [M]), (0, s.useEffect)(() => {
      T.current?.setMode(m ?? "forward");
    }, [m]), (0, s.useEffect)(() => {
      T.current?.setLoop(i2 ?? false);
    }, [i2]), (0, s.useEffect)(() => {
      T.current?.setLoopCount(d2 ?? 0);
    }, [d2]), (0, s.useEffect)(() => {
      T.current?.setUseFrameInterpolation(R ?? true);
    }, [R]), (0, s.useEffect)(() => {
      "number" == typeof h?.[0] && "number" == typeof h[1] ? T.current?.setSegment(h[0], h[1]) : T.current?.resetSegment();
    }, [h]), (0, s.useEffect)(() => {
      T.current?.setBackgroundColor(n2 ?? "");
    }, [n2]), (0, s.useEffect)(() => {
      T.current?.setRenderConfig(E ?? {});
    }, [JSON.stringify(E)]), (0, s.useEffect)(() => {
      "string" != typeof o2 && "object" != typeof o2 || T.current?.load({ data: o2, ...x.current });
    }, [o2]), (0, s.useEffect)(() => {
      g !== j.current && (j.current = g, "string" == typeof g && T.current?.load({ src: g, ...x.current }));
    }, [g]), (0, s.useEffect)(() => {
      T.current?.setMarker(w.marker ?? "");
    }, [w.marker]), (0, s.useEffect)(() => {
      T.current?.isLoaded && T.current.activeAnimationId !== e2 && T.current.loadAnimation(e2 ?? "");
    }, [e2]), (0, s.useEffect)(() => {
      "string" == typeof I && T.current?.setTheme(I);
    }, [I]), (0, s.useEffect)(() => {
      T.current?.setThemeData(C ?? "");
    }, [C]), (0, s.useEffect)(() => {
      T.current?.setLayout(f2 ?? {});
    }, [f2?.fit, f2?.align?.[0], f2?.align?.[1]]), (0, s.useEffect)(() => {
      T.current?.isLoaded && ("string" == typeof L && L ? T.current.stateMachineLoad(L) && T.current.stateMachineStart() : T.current.stateMachineStop());
    }, [L]), (0, s.useEffect)(() => {
      T.current?.stateMachineSetConfig(y ?? null);
    }, [y]), (0, u.jsx)("div", { className: c2, ...!c2 && { style: { width: "100%", height: "100%", lineHeight: 0, ...k } }, children: (0, u.jsx)("canvas", { ref: _, style: { width: "100%", height: "100%" }, ...w }) });
  }, a = (e2) => new n.j(e2), o = (e2) => (0, u.jsx)(c, { ...e2, createDotLottie: a }), l = (e2) => new n.T(e2), f = (e2) => (0, u.jsx)(c, { ...e2, createDotLottie: l }), i = (e2) => {
    n.T.setWasmUrl(e2), n.j.setWasmUrl(e2);
  }, d = (e2) => {
    n.T.setWorkerUrl(e2);
  };
} }]);
