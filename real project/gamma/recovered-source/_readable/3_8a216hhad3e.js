;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "2cd92154-8841-16bf-063c-4d834cdaf62f");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 560226, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(616726), a = e.i(358003);
  let s = (e2) => (0, t.jsx)(a.f.circle, { cx: 50, cy: 50, r: 42, fill: "transparent", ...e2 });
  s.displayName = "Circle";
  var r = e.i(813746);
  let n = (e2) => {
    let { size: i2, isIndeterminate: s2, ...n2 } = e2;
    return (0, t.jsx)(a.f.svg, { viewBox: "0 0 100 100", __css: { width: i2, height: i2, animation: s2 ? `${r.S} 2s linear infinite` : void 0 }, ...n2 });
  };
  n.displayName = "Shape";
  let l = (0, e.i(216912).f)((e2, l2) => {
    let { size: o = "48px", max: m = 100, min: c = 0, valueText: d, getValueText: u, value: g, capIsRound: p, children: x, thickness: b = "10px", color: f = "#0078d4", trackColor: _ = "#edebe9", isIndeterminate: h, ...v } = e2, q = (0, r.Q)({ min: c, max: m, value: g, valueText: d, getValueText: u, isIndeterminate: h }), y = h ? void 0 : (q.percent ?? 0) * 2.64, j = null == y ? void 0 : `${y} ${264 - y}`, k = h ? { css: { animation: `${r.q} 1.5s linear infinite` } } : { strokeDashoffset: 66, strokeDasharray: j, transitionProperty: "stroke-dasharray, stroke", transitionDuration: "0.6s", transitionTimingFunction: "ease" }, w = (0, i.h)({ display: "inline-block", position: "relative", verticalAlign: "middle", fontSize: o });
    return (0, t.jsxs)(a.f.div, { ref: l2, className: "chakra-progress", ...q.bind, ...v, __css: w, children: [(0, t.jsxs)(n, { size: o, isIndeterminate: h, children: [(0, t.jsx)(s, { stroke: _, strokeWidth: b, className: "chakra-progress__track" }), (0, t.jsx)(s, { stroke: f, strokeWidth: b, className: "chakra-progress__indicator", strokeLinecap: p ? "round" : void 0, opacity: 0 !== q.value || h ? void 0 : 0, ...k })] }), x] });
  });
  l.displayName = "CircularProgress", e.s(["f", 0, l], 560226);
}, 91956, 382149, 63120, (e) => {
  "use strict";
  var t = e.i(244735), i = e.i(191788), a = e.i(112600), s = e.i(357126);
  function r(e2) {
    let r2 = (0, s.f)(() => (0, t.o)(e2)), { isStatic: n2 } = (0, i.useContext)(a.f);
    if (n2) {
      let [, t2] = (0, i.useState)(e2);
      (0, i.useEffect)(() => r2.on("change", t2), []);
    }
    return r2;
  }
  e.s(["f", 0, r], 91956);
  var n = e.i(795609);
  function l(...e2) {
    let t2 = !Array.isArray(e2[0]), i2 = t2 ? 0 : -1, a2 = e2[0 + i2], s2 = e2[1 + i2], r2 = e2[2 + i2], o2 = e2[3 + i2], m2 = (0, n.f)(s2, r2, o2);
    return t2 ? m2(a2) : m2;
  }
  e.s(["f", 0, l], 382149);
  var o = e.i(672792), m = e.i(39016);
  function c(e2, t2) {
    let i2 = r(t2()), a2 = () => i2.set(t2());
    return a2(), (0, m.f)(() => {
      let t3 = () => o.y.preRender(a2, false, true), i3 = e2.map((e3) => e3.on("change", t3));
      return () => {
        i3.forEach((e3) => e3()), (0, o.Y)(a2);
      };
    }), i2;
  }
  function d(e2, t2) {
    let i2 = (0, s.f)(() => []);
    return c(e2, () => {
      i2.length = 0;
      let a2 = e2.length;
      for (let t3 = 0; t3 < a2; t3++) i2[t3] = e2[t3].get();
      return t2(i2);
    });
  }
  e.s(["f", 0, function e2(i2, a2, r2, n2) {
    if ("function" == typeof i2) {
      let e3;
      return t.I.current = [], i2(), e3 = c(t.I.current, i2), t.I.current = void 0, e3;
    }
    if (void 0 !== r2 && !Array.isArray(r2) && "function" != typeof a2) {
      var o2 = i2, m2 = a2, u = r2, g = n2;
      let t2 = (0, s.f)(() => Object.keys(u)), l2 = (0, s.f)(() => ({}));
      for (let i3 of t2) l2[i3] = e2(o2, m2, u[i3], g);
      return l2;
    }
    let p = "function" == typeof a2 ? a2 : l(a2, r2, n2), x = Array.isArray(i2) ? d(i2, p) : d([i2], ([e3]) => p(e3)), b = Array.isArray(i2) ? void 0 : i2.accelerate;
    return b && !b.isTransformed && "function" != typeof a2 && Array.isArray(r2) && n2?.clamp !== false && (x.accelerate = { ...b, times: a2, keyframes: r2, isTransformed: true, ...n2?.ease ? { ease: n2.ease } : {} }), x;
  }], 63120);
}, 623056, (e) => {
  e.q("/_next/static/immutable/media/Stars-2.428if8_5uz9hr.svg");
}, 334759, (e) => {
  e.q("/_next/static/immutable/media/Image-card.1-xtq2qlkr0eo.svg");
}, 963613, (e) => {
  e.q("/_next/static/immutable/media/Title-with-2-Column-Image-Left.2as1b9c5sbhzx.svg");
}, 412569, (e) => {
  e.q("/_next/static/immutable/media/Title-with-3-boxes.1zbrqsbt_t0_f.svg");
}, 494829, (e) => {
  e.q("/_next/static/immutable/media/Title-with-3-images.3kns3eirsd4cs.svg");
}, 725312, (e) => {
  e.q("/_next/static/immutable/media/Title-with-Bullets.18b9rkvmpw97c.svg");
}, 82618, (e) => {
  e.q("/_next/static/immutable/media/Title-with-text.2rln4lg-hl9g-.svg");
}, 387767, (e) => {
  e.q("/_next/static/immutable/media/transparent-background.2temh79w5vkvw.png");
}, 816270, (e) => {
  e.q("/_next/static/immutable/media/balloon.04_1268ilod2e.png");
}, 159004, (e) => {
  e.q("/_next/static/immutable/media/cloud.0x-uelhs_l3vr.png");
}, 120022, (e) => {
  e.q("/_next/static/immutable/media/placeholderBackground.0_-1l0izqyvh8.svg");
}, 457387, (e) => {
  e.q("/_next/static/immutable/media/placeholderBackgroundDark.2-ixt8uv_s63c.svg");
}, 437217, (e) => {
  e.q("/_next/static/immutable/media/empty-state.1pp8yda1xg2lz.png");
}, 941529, (e) => {
  e.q("/_next/static/immutable/media/airtable-logo.3rg_nk19aoxw6.svg");
}, 835260, (e) => {
  e.q("/_next/static/immutable/media/amplitude-logo.2bw6j14wby_lp.png");
}, 711368, (e) => {
  e.q("/_next/static/immutable/media/asana-logo.2ptotud2iz0a2.svg");
}, 823908, (e) => {
  e.q("/_next/static/immutable/media/atlassian-logo.2fc67lp3tu_c6.svg");
}, 195682, (e) => {
  e.q("/_next/static/immutable/media/atlassian-rovo-logo.1kbqd-e16hvh9.svg");
}, 717813, (e) => {
  e.q("/_next/static/immutable/media/aws-logo.3o-akm2t-xhm4.svg");
}, 631718, (e) => {
  e.q("/_next/static/immutable/media/blinkfire-logo.1oyxoyv3useqd.png");
}, 673224, (e) => {
  e.q("/_next/static/immutable/media/box-logo.24m49upbddyij.svg");
}, 793014, (e) => {
  e.q("/_next/static/immutable/media/chatgpt-logo.0952l64hc6nbr.svg");
}, 388262, (e) => {
  e.q("/_next/static/immutable/media/claude-logo.1avni5qusyo07.svg");
}, 677905, (e) => {
  e.q("/_next/static/immutable/media/clay-logo.0ldfwd2xxlekj.png");
}, 567324, (e) => {
  e.q("/_next/static/immutable/media/clickup-logo.0_znw8d14mwpe.svg");
}, 48124, (e) => {
  e.q("/_next/static/immutable/media/dropbox-logo.09diedu41hcbu.svg");
}, 856767, (e) => {
  e.q("/_next/static/immutable/media/egnyte-logo.3j7gslnowr8f7.svg");
}, 744482, (e) => {
  e.q("/_next/static/immutable/media/fabric-logo.2c1yptzbcn91u.svg");
}, 70874, (e) => {
  e.q("/_next/static/immutable/media/fathom-logo.2yhl_e6cld-sl.svg");
}, 934752, (e) => {
  e.q("/_next/static/immutable/media/figma-logo.0yh-3sa44psgy.svg");
}, 474574, (e) => {
  e.q("/_next/static/immutable/media/fireflies-logo.2twwseihuhhjr.png");
}, 977863, (e) => {
  e.q("/_next/static/immutable/media/flora-logo.3-hboufg2pbpq.png");
}, 672676, (e) => {
  e.q("/_next/static/immutable/media/frontify-logo.3jqd2zk24mqrc.svg");
}, 406383, (e) => {
  e.q("/_next/static/immutable/media/glean-logo.3aqrrbf7gilq0.svg");
}, 634233, (e) => {
  e.q("/_next/static/immutable/media/gong-logo.30iy--_ehjl8h.svg");
}, 559206, (e) => {
  e.q("/_next/static/immutable/media/google-drive-logo.0m-cx-r1cyx_a.svg");
}, 410859, (e) => {
  e.q("/_next/static/immutable/media/granola-logo.0f5fr-vi2__4p.svg");
}, 516632, (e) => {
  e.q("/_next/static/immutable/media/hex-logo.2q986-x7_hv79.svg");
}, 615680, (e) => {
  e.q("/_next/static/immutable/media/highspot-logo.37lmmf1nx6t5h.png");
}, 875378, (e) => {
  e.q("/_next/static/immutable/media/hubspot-logo.0g-6vh72czj8e.svg");
}, 691987, (e) => {
  e.q("/_next/static/immutable/media/intercom-logo.0qopu33vbfxqz.svg");
}, 383428, (e) => {
  e.q("/_next/static/immutable/media/linear-logo.44k-3xla32nt7.svg");
}, 9749, (e) => {
  e.q("/_next/static/immutable/media/make-logo.083czmvov8x9w.png");
}, 954116, (e) => {
  e.q("/_next/static/immutable/media/microsoft-office-logo.0g67_lbq716id.svg");
}, 64052, (e) => {
  e.q("/_next/static/immutable/media/monday-logo.3p40__lcbgayv.svg");
}, 191494, (e) => {
  e.q("/_next/static/immutable/media/n8n-logo.03bc095f3gueo.png");
}, 833320, (e) => {
  e.q("/_next/static/immutable/media/notion-logo.2kix8nnlhtlc4.svg");
}, 550631, (e) => {
  e.q("/_next/static/immutable/media/orangelogic-logo.0g6qw21_73ujs.png");
}, 28990, (e) => {
  e.q("/_next/static/immutable/media/productnow-logo.3ruz6s-8hn47m.png");
}, 241483, (e) => {
  e.q("/_next/static/immutable/media/profound-logo.43kucbz1b7991.svg");
}, 953593, (e) => {
  e.q("/_next/static/immutable/media/quotient-logo.4121ze713dmx4.png");
}, 680156, (e) => {
  e.q("/_next/static/immutable/media/readai-logo.18e1kalp02csh.png");
}, 46190, (e) => {
  e.q("/_next/static/immutable/media/responsive-logo.23apldiv67mn-.svg");
}, 841340, (e) => {
  e.q("/_next/static/immutable/media/salesforce-logo.14hlzg8sdza09.svg");
}, 804114, (e) => {
  e.q("/_next/static/immutable/media/sentry-logo.007-_5tufmxms.svg");
}, 158675, (e) => {
  e.q("/_next/static/immutable/media/slack-logo.13ngvo-bljjwc.svg");
}, 446317, (e) => {
  e.q("/_next/static/immutable/media/stackone-logo.2y6qar-9lr870.svg");
}, 683655, (e) => {
  e.q("/_next/static/immutable/media/stripe-logo.0ultve8dvtsmq.svg");
}, 899590, (e) => {
  e.q("/_next/static/immutable/media/superhuman-go-logo.3zmb5xyn6aqtc.svg");
}, 537982, (e) => {
  e.q("/_next/static/immutable/media/town-logo.3x8mp_lmnvp18.png");
}, 515179, (e) => {
  e.q("/_next/static/immutable/media/userevidence-logo.2q5tjy7hgt9g2.svg");
}, 336983, (e) => {
  e.q("/_next/static/immutable/media/zapier-logo.2a527z91snbli.svg");
}, 330064, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(832019);
  var i = e.i(736386), a = e.i(418755);
  e.i(615835);
  var s = e.i(25747), r = e.i(275316), n = e.i(731378);
  e.s(["f", 0, (e2) => {
    let l = (0, a.t)(), { currentWorkspace: o } = (0, s.G)(), { subscription: m } = (0, i.l)();
    (0, t.useEffect)(() => {
      if (!e2) return;
      let t2 = e2.id === o?.id ? { subscription: { createdTime: m?.createdTime } } : void 0;
      return r.h.updateWorkspaceInLdContext(e2, t2).then(() => {
        l((0, n.J)({ isDocWorkspaceSet: true }));
      }), () => {
        r.h.updateWorkspaceInLdContext(o, { subscription: { createdTime: m?.createdTime } }).then(() => {
          l((0, n.J)({ isDocWorkspaceSet: false }));
        });
      };
    }, [o, l, e2, m]);
  }]);
}, 256111, (e) => {
  "use strict";
  e.s(["f", 0, 49]);
}, 5e4, (e) => {
  "use strict";
  let t, i, a, s, r;
  var n = e.i(191788), l = e.i(48142), o = e.i(471594), m = e.i(792565), c = e.i(89699), d = e.i(907839);
  let u = (t = 0, a = (e2, t2) => {
    for (let [i2, a2] of t2.entries()) a2 === e2 && t2.delete(i2);
  }, s = (e2) => {
    c.m.setItem(d.f.filePagesMap, JSON.stringify(e2.serialize()));
  }, r = () => {
    if (!i) {
      let e2, r2;
      t > 0 && console.warn("[KeychainManager] ref mismatch"), t = 0, e2 = (0, m.A)(d.f.filePagesMap), r2 = { safeCount: 300, maxCount: 300, onEvict: (e3, t2, i2) => {
        a(t2, i2), s(i2);
      } }, i = e2 ? o.f.hydrate(e2, r2) : new o.f(null, r2);
    }
    return t++, i;
  }, function() {
    let [e2, o2] = (0, m.j)(d.f.gammaDocPasswords, {}), c2 = (0, n.useMemo)(r, []);
    (0, n.useEffect)(() => () => {
      (() => {
        if (!(--t > 0)) {
          if (!i) return console.warn("[KeychainManager] unexpected release");
          i.clear(), i = void 0;
        }
      })();
    }, []);
    let u2 = (0, n.useCallback)((t2) => {
      if (!t2) return;
      if (e2[t2]) return e2[t2];
      if ((0, l.C)(t2)) return;
      let i2 = c2.get(t2);
      if (i2) return e2[i2] || void 0;
    }, [e2, c2]), g = (0, n.useCallback)((e3) => {
      a(e3.id, c2), e3.pages.forEach((t2) => c2.set(t2.id, e3.id)), s(c2);
    }, [c2]);
    return { getPassword: u2, storePassword: (0, n.useCallback)((t2, i2) => {
      o2({ ...e2, [t2.id]: i2 }), g(t2);
    }, [e2, o2, g]), updatePageMap: g };
  });
  e.s(["f", 0, u]);
}, 582276, (e) => {
  "use strict";
  var t = e.i(418755);
  e.i(734710);
  var i = e.i(78387), a = e.i(954431), s = e.i(632560), r = e.i(710776);
  e.s(["f", 0, (e2, n, l) => {
    let o = (0, t.R)(), m = (0, r.p)(o.getState()), c = (0, a.f)(e2, { template: n, insertMethod: i._.FILMSTRIP_CARD_MENU, anchorCardId: l });
    return c ? ((0, s.S)(e2, m), o.dispatch((0, r.r)({ beforeCardId: c.anchorCardId, cardCount: 1 })), c) : null;
  }]);
}, 292888, (e) => {
  e.q("/_next/static/immutable/media/animations-locked.1nz85cjuc1d3s.png");
}, 727178, (e) => {
  e.q("/_next/static/immutable/media/cat-sunglasses.27jertiqj5e9n.png");
}, 63899, (e) => {
  e.q("/_next/static/immutable/media/dall-e-3.1pbpw0c5thld4.jpg");
}, 199147, (e) => {
  e.q("/_next/static/immutable/media/flux-1-pro.2486yylxa-5qh.jpg");
}, 860963, (e) => {
  e.q("/_next/static/immutable/media/flux-1-quick.3yol5z8gvjzo-.jpg");
}, 697473, (e) => {
  e.q("/_next/static/immutable/media/flux-1-ultra.3ys1dz6037m78.jpg");
}, 502397, (e) => {
  e.q("/_next/static/immutable/media/flux-2-pro.0-sjkaaufunux.jpg");
}, 272771, (e) => {
  e.q("/_next/static/immutable/media/flux-kontext-fast.2g_zac087f0xh.jpg");
}, 91947, (e) => {
  e.q("/_next/static/immutable/media/flux-kontext-max.17y6m-frv8h3n.jpg");
}, 438021, (e) => {
  e.q("/_next/static/immutable/media/flux-kontext-pro.2q70ho5t8u9ds.jpg");
}, 513689, (e) => {
  e.q("/_next/static/immutable/media/gemini-2.5-flash-image.2tsz9ex6wmjrt.png");
}, 650424, (e) => {
  e.q("/_next/static/immutable/media/ideogram-v3-quality.0mopgmqypezr3.jpg");
}, 773436, (e) => {
  e.q("/_next/static/immutable/media/ideogram-v3-turbo.0iwlgge6o20_w.jpg");
}, 629181, (e) => {
  e.q("/_next/static/immutable/media/ideogram-v3.0oq0oj4cweth4.jpg");
}, 717072, (e) => {
  e.q("/_next/static/immutable/media/leonardo-phoenix.3qbqsoftes4b-.jpg");
}, 145810, (e) => {
  e.q("/_next/static/immutable/media/nano-banana-pro.3cy-txc9t4cl4.jpg");
}, 85363, (e) => {
  e.q("/_next/static/immutable/media/recraft-v3-svg.3e1ff4oga0z-m.svg");
}, 387134, (e) => {
  e.q("/_next/static/immutable/media/recraft-v3.06olm-n1pkx9a.jpg");
}, 762412, (e) => {
  e.q("/_next/static/immutable/media/polar-bear.27a2bs9jfb4ll.webp");
}, 589470, (e) => {
  e.q("/_next/static/immutable/media/empty_state_cat.3uldtbfy_ao1u.png");
}, 936761, (e) => {
  e.q("/_next/static/immutable/media/error_state_cat.3o6_hapec5vy5.png");
}, 917509, (e) => {
  e.q("/_next/static/immutable/media/chevron.2o-ulwz4hkf56.svg");
}, 91180, (e) => {
  e.q("/_next/static/immutable/media/collage.1qo9ekgs2ayqa.svg");
}, 812359, (e) => {
  e.q("/_next/static/immutable/media/fishbone.22d_gz54xnpku.svg");
}, 928265, (e) => {
  e.q("/_next/static/immutable/media/flow.3rh03emp9epu6.svg");
}, 359062, (e) => {
  e.q("/_next/static/immutable/media/flywheel.3jpuh17yevqzi.svg");
}, 326486, (e) => {
  e.q("/_next/static/immutable/media/funnel.2z-zoic2b8zc5.svg");
}, 590291, (e) => {
  e.q("/_next/static/immutable/media/hub.04u_b2kswmh0e.svg");
}, 281280, (e) => {
  e.q("/_next/static/immutable/media/pie_chart.3bqq-2xwid760.svg");
}, 908484, (e) => {
  e.q("/_next/static/immutable/media/placeholder.2sssf63s5br4q.jpg");
}, 826557, (e) => {
  e.q("/_next/static/immutable/media/pyramid.1e0ov66641quy.svg");
}, 806980, (e) => {
  e.q("/_next/static/immutable/media/quadrant.0k76l3px3g3so.svg");
}, 438302, (e) => {
  e.q("/_next/static/immutable/media/road.1df5altqpl--1.svg");
}, 721476, (e) => {
  e.q("/_next/static/immutable/media/segmented.00kcfowdc74no.svg");
}, 423261, (e) => {
  e.q("/_next/static/immutable/media/split.25w3a7y8b66ly.svg");
}, 788083, (e) => {
  e.q("/_next/static/immutable/media/staircase.3roo_ks86utcm.svg");
}, 190588, (e) => {
  e.q("/_next/static/immutable/media/swimlanes.1umxp94hkc0j7.svg");
}, 616059, (e) => {
  e.q("/_next/static/immutable/media/tile.0wafc5buc773v.svg");
}, 664441, (e) => {
  e.q("/_next/static/immutable/media/timeline.0c99brsn73b3_.svg");
}, 712264, (e) => {
  e.q("/_next/static/immutable/media/tree.2m500-7s0hdt6.svg");
}, 413176, (e) => {
  e.q("/_next/static/immutable/media/venn.04hf5vmaeewk4.svg");
}, 713200, (e) => {
  e.q("/_next/static/immutable/media/google-slides-icon.0qp2pr8b3cgjs.svg");
}, 265680, (e) => {
  e.q("/_next/static/immutable/media/linkedin-icon.1b1xnp6ssg2ne.svg");
}, 789045, (e) => {
  e.q("/_next/static/immutable/media/pdf-icon.2w1ka4yhecmgy.svg");
}, 978284, (e) => {
  e.q("/_next/static/immutable/media/png-icon.2ir5ms879i326.svg");
}, 725516, (e) => {
  e.q("/_next/static/immutable/media/powerpoint-icon.0py5yc42mlfe3.svg");
}, 575932, (e) => {
  e.q("/_next/static/immutable/media/accent_circle.3ezpe-nl9h8w3.svg");
}, 615715, (e) => {
  e.q("/_next/static/immutable/media/arch.43potruj1ylnh.svg");
}, 364122, (e) => {
  e.q("/_next/static/immutable/media/arrow_bars.28hzwb0_uw3r9.svg");
}, 428151, (e) => {
  e.q("/_next/static/immutable/media/bubble-steps.3pq101m1s0pc-.svg");
}, 875862, (e) => {
  e.q("/_next/static/immutable/media/bullseye.198h3gndbr-_q.svg");
}, 785808, (e) => {
  e.q("/_next/static/immutable/media/circle_hero.00m58yonixrq5.svg");
}, 550736, (e) => {
  e.q("/_next/static/immutable/media/concentric_circles.38fyjm8k34ufv.svg");
}, 80683, (e) => {
  e.q("/_next/static/immutable/media/connected_circles.1vktm5dku0em_.svg");
}, 827367, (e) => {
  e.q("/_next/static/immutable/media/diamonds.3qpf0c9u5bvuy.svg");
}, 604697, (e) => {
  e.q("/_next/static/immutable/media/funnel_3d.33skucxcezpr2.svg");
}, 617604, (e) => {
  e.q("/_next/static/immutable/media/gears.2qre0_hodq1j3.svg");
}, 748971, (e) => {
  e.q("/_next/static/immutable/media/hot_air_balloon.2y89oi_ux8hp6.svg");
}, 56078, (e) => {
  e.q("/_next/static/immutable/media/iceberg.0ipf9dz6c4d6c.svg");
}, 973417, (e) => {
  e.q("/_next/static/immutable/media/ideas.1uixg5ayfaryg.svg");
}, 321346, (e) => {
  e.q("/_next/static/immutable/media/image_arc.33eswfyngobmw.svg");
}, 277132, (e) => {
  e.q("/_next/static/immutable/media/impact.27175wyn5wpy0.svg");
}, 157628, (e) => {
  e.q("/_next/static/immutable/media/infinity.1_7qa1ifxd_5o.svg");
}, 319304, (e) => {
  e.q("/_next/static/immutable/media/inputs.1-k-havswei47.svg");
}, 889400, (e) => {
  e.q("/_next/static/immutable/media/isometric_building.2lh76httgg1l0.svg");
}, 982803, (e) => {
  e.q("/_next/static/immutable/media/isometric_dashed_squares.08mm8nok8y9rt.svg");
}, 554790, (e) => {
  e.q("/_next/static/immutable/media/isometric_globe.0gdazpw-x8jfb.svg");
}, 778774, (e) => {
  e.q("/_next/static/immutable/media/leaf.2y3t0gqksjb9y.svg");
}, 252299, (e) => {
  e.q("/_next/static/immutable/media/linear_venn.2mj0gs9n9k84a.svg");
}, 992471, (e) => {
  e.q("/_next/static/immutable/media/linear_venn_filled.2eayhe-twply6.svg");
}, 499601, (e) => {
  e.q("/_next/static/immutable/media/minimal_funnel.29zs48uy1pizs.svg");
}, 568884, (e) => {
  e.q("/_next/static/immutable/media/minimal_road.3a6j1fwvcqn7f.svg");
}, 437196, (e) => {
  e.q("/_next/static/immutable/media/nested_diamonds.0634vzrmx0-sy.svg");
}, 620312, (e) => {
  e.q("/_next/static/immutable/media/orbit.10uc0r-ei1xl4.svg");
}, 673407, (e) => {
  e.q("/_next/static/immutable/media/orbit_fill.3483rkrxy5kho.svg");
}, 561714, (e) => {
  e.q("/_next/static/immutable/media/oval.2_6esrc46wa4z.svg");
}, 808727, (e) => {
  e.q("/_next/static/immutable/media/packed-circles.09_i9y1ecw_ag.svg");
}, 14025, (e) => {
  e.q("/_next/static/immutable/media/parametric_branch_circuit.3tfueer_n_hf_.svg");
}, 437689, (e) => {
  e.q("/_next/static/immutable/media/parametric_branch_pipe.3ud50t67ebiin.svg");
}, 797490, (e) => {
  e.q("/_next/static/immutable/media/parametric_branch_stem.10s8zetsvakyl.svg");
}, 382550, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_arc.3l5m6hxaxvj6j.svg");
}, 201933, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_ring.43qobmulsutup.svg");
}, 301366, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_square.44_ctkhqqexy5.svg");
}, 765179, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_swoosh.31os_tm7qh_a9.svg");
}, 146713, (e) => {
  e.q("/_next/static/immutable/media/parametric_concentric_tangent.2f3aqfvfo6jcg.svg");
}, 881133, (e) => {
  e.q("/_next/static/immutable/media/parametric_fan_orb.3ad-caudgr8ff.svg");
}, 139351, (e) => {
  e.q("/_next/static/immutable/media/parametric_fan_petal.1a0h7udo0j8yz.svg");
}, 921987, (e) => {
  e.q("/_next/static/immutable/media/parametric_fan_wedge.3un_232cv84ri.svg");
}, 78690, (e) => {
  e.q("/_next/static/immutable/media/parametric_funnel_cone.0t3nkn677nz75.svg");
}, 741699, (e) => {
  e.q("/_next/static/immutable/media/parametric_funnel_conedown.2jpm0yjqz45p7.svg");
}, 992654, (e) => {
  e.q("/_next/static/immutable/media/parametric_funnel_coneleft.2s_dxyexeehvs.svg");
}, 945853, (e) => {
  e.q("/_next/static/immutable/media/parametric_isometric_block.2bewdu4hjw30w.svg");
}, 574596, (e) => {
  e.q("/_next/static/immutable/media/parametric_isometric_disc.3x3dkj5p9htwf.svg");
}, 497084, (e) => {
  e.q("/_next/static/immutable/media/parametric_isometric_plate.3fyyvyv_te7wf.svg");
}, 294045, (e) => {
  e.q("/_next/static/immutable/media/parametric_path_dot.1j_5oj1uwqtcf.svg");
}, 672162, (e) => {
  e.q("/_next/static/immutable/media/parametric_path_flag.3o6lbw-ujt533.svg");
}, 443812, (e) => {
  e.q("/_next/static/immutable/media/parametric_path_pin.1lxedord28-lx.svg");
}, 586043, (e) => {
  e.q("/_next/static/immutable/media/parametric_radial_orb.38iroxpnm-b1l.svg");
}, 437628, (e) => {
  e.q("/_next/static/immutable/media/parametric_radial_petal.2ovnecjvv3qc0.svg");
}, 800263, (e) => {
  e.q("/_next/static/immutable/media/parametric_radial_wedge.2ki7jntsnop45.svg");
}, 566759, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_chevron.07f91banhb6ri.svg");
}, 973211, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_circle.1ykpjwpy662yo.svg");
}, 785125, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_hexagon.250e6hj2xdus7.svg");
}, 101035, (e) => {
  e.q("/_next/static/immutable/media/parametric_row_link.1xsys7brel905.svg");
}, 697975, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_balance.0am_-r3jvpft3.svg");
}, 161588, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_iceberg.3f1_0zjm80j-v.svg");
}, 478629, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_slab.29akgmu2_clps.svg");
}, 985639, (e) => {
  e.q("/_next/static/immutable/media/parametric_stack_steps.0_4hn4ujijl6v.svg");
}, 597751, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_circle.0simtt8uesq-v.svg");
}, 60011, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_linear.1i--qj7a0hknt.svg");
}, 858281, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_linearfilled.34qmxrm9uq0xv.svg");
}, 326247, (e) => {
  e.q("/_next/static/immutable/media/parametric_venn_ring.3vk22cbh53b55.svg");
}, 167557, (e) => {
  e.q("/_next/static/immutable/media/pillar.15oh3_j6jxub1.svg");
}, 460022, (e) => {
  e.q("/_next/static/immutable/media/pinwheel.0q2bvk0u5h_wl.svg");
}, 969361, (e) => {
  e.q("/_next/static/immutable/media/postit_collage.0l0__v-e52fq5.svg");
}, 647187, (e) => {
  e.q("/_next/static/immutable/media/puzzle.2la_ll5i9zmr6.svg");
}, 288711, (e) => {
  e.q("/_next/static/immutable/media/quadrant.32lg0j86w617c.svg");
}, 494280, (e) => {
  e.q("/_next/static/immutable/media/ribbon_arrows.1_ffjb7t9j0j-.svg");
}, 798352, (e) => {
  e.q("/_next/static/immutable/media/rings.366xzhcscd013.svg");
}, 940613, (e) => {
  e.q("/_next/static/immutable/media/road.0b3yjgd3am-nq.svg");
}, 692139, (e) => {
  e.q("/_next/static/immutable/media/semi-circle-road.1_9f3md5oxzu6.svg");
}, 590865, (e) => {
  e.q("/_next/static/immutable/media/semi_circle.03p7nrljui5gq.svg");
}, 708159, (e) => {
  e.q("/_next/static/immutable/media/signs.2rkx3txya2e1d.svg");
}, 723328, (e) => {
  e.q("/_next/static/immutable/media/slope.2id9x-7teeazk.svg");
}, 304078, (e) => {
  e.q("/_next/static/immutable/media/solar_system.1f0z6_jvvxde2.svg");
}, 547760, (e) => {
  e.q("/_next/static/immutable/media/square_arrows.1i-eeups954xk.svg");
}, 740406, (e) => {
  e.q("/_next/static/immutable/media/swoosh.22z6p_m9zolc0.svg");
}, 692695, (e) => {
  e.q("/_next/static/immutable/media/target.167_ke0a86mxb.svg");
}, 797092, (e) => {
  e.q("/_next/static/immutable/media/text_box_collage.0q5_jvitvda0g.svg");
}, 828188, (e) => {
  e.q("/_next/static/immutable/media/venn.449065jw0w75s.svg");
}, 826876, (e) => {
  e.q("/_next/static/immutable/media/versus.2xwtrqqfszy7o.svg");
}, 730716, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(428683), a = e.i(191788);
  e.s(["f", 0, ({ onClose: e2, children: s }) => {
    let r = (0, a.useRef)(null), n = (0, a.useRef)(e2);
    n.current = e2;
    let l = (0, a.useRef)((e3) => {
      e3.preventDefault(), e3.stopPropagation(), document.activeElement instanceof HTMLInputElement && document.activeElement.blur(), n.current();
    });
    return (0, a.useEffect)(() => {
      let e3 = (e4) => {
        "Escape" !== e4.key || e4.target instanceof Node && r.current?.contains(e4.target) || l.current(e4);
      };
      return window.addEventListener("keydown", e3, true), () => window.removeEventListener("keydown", e3, true);
    }, []), (0, t.jsx)(i.f, { ref: r, display: "contents", onKeyDown: (e3) => {
      "Escape" === e3.key && l.current(e3);
    }, children: s });
  }]);
}, 24373, (e) => {
  e.q("/_next/static/immutable/media/circle-inverted-left.3b3hewhql158z.svg");
}, 115290, (e) => {
  e.q("/_next/static/immutable/media/circle-inverted-right.19m6vc7r7daxj.svg");
}, 47147, (e) => {
  e.q("/_next/static/immutable/media/circle-inverted-top.0doy80gvdch7l.svg");
}, 770575, (e) => {
  e.q("/_next/static/immutable/media/circle-left.0wrdk0ff467ie.svg");
}, 826283, (e) => {
  e.q("/_next/static/immutable/media/circle-right.0l1lfjyvlolnz.svg");
}, 888618, (e) => {
  e.q("/_next/static/immutable/media/circle-top.43g62nt4agivk.svg");
}, 897234, (e) => {
  e.q("/_next/static/immutable/media/diagonal-left.1n019ftii5xcf.svg");
}, 618975, (e) => {
  e.q("/_next/static/immutable/media/diagonal-right.3zq1w9nhqb7_6.svg");
}, 684533, (e) => {
  e.q("/_next/static/immutable/media/diagonal-top.1mjlvgngneav4.svg");
}, 597096, (e) => {
  e.q("/_next/static/immutable/media/gradient-left.06dxsfo35oh1g.svg");
}, 175197, (e) => {
  e.q("/_next/static/immutable/media/gradient-right.3ahrph3t165gp.svg");
}, 777616, (e) => {
  e.q("/_next/static/immutable/media/gradient-top.1kl9gm_5budfq.svg");
}, 170819, (e) => {
  e.q("/_next/static/immutable/media/wiggle-left.1bvn_s642vrqa.svg");
}, 124856, (e) => {
  e.q("/_next/static/immutable/media/wiggle-right.2k37x7vavw_0t.svg");
}, 629046, (e) => {
  e.q("/_next/static/immutable/media/wiggle-top.3c66v59izhiyd.svg");
}, 995631, (e) => {
  e.q("/_next/static/immutable/media/layout-3-cols.275malwrn6ze8.svg");
}, 900077, (e) => {
  e.q("/_next/static/immutable/media/layout-30-70.07yk8lmvvbojy.svg");
}, 442329, (e) => {
  e.q("/_next/static/immutable/media/layout-4-cols.1rw6k3_dbcf8c.svg");
}, 242021, (e) => {
  e.q("/_next/static/immutable/media/layout-5-cols.3-3h6ij8l51ez.svg");
}, 966953, (e) => {
  e.q("/_next/static/immutable/media/layout-50-50.1ini92kq5g9zl.svg");
}, 625197, (e) => {
  e.q("/_next/static/immutable/media/layout-6-cols.27r9nd_rn-f0g.svg");
}, 253320, (e) => {
  e.q("/_next/static/immutable/media/layout-70-30.2-4hs71gvpszd.svg");
}, 254848, 968924, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(865799), a = e.i(428683), s = e.i(613616), r = e.i(818315), n = e.i(918228), l = e.i(887527), o = e.i(892194), m = e.i(530521), c = e.i(524473), d = e.i(575084), u = e.i(541075);
  e.i(828525);
  var g = e.i(896620), p = e.i(358280), x = e.i(408122), b = e.i(418755);
  e.i(841711);
  var f = e.i(448906), _ = e.i(55158), h = e.i(607400), v = e.i(173953), q = e.i(127789), y = e.i(983053), j = e.i(551880), k = e.i(872894);
  let w = ({ item: e2 }) => {
    let { name: c2, image: d2, icon: g2, key: p2, previewImage: x2, shortcut: k2, badge: w2 } = e2, C2 = (0, h.x)(), { colorMode: z2 } = (0, o.w)(), S2 = (0, b.g)(j.UK), [I2, X2] = (0, m.s)("colors", ["gray.400", "gray.300"]), W2 = (0, o.W)(I2, X2), E2 = (0, q.n)(p2), T2 = S2 ? (0, f.f)((0, _.f)(S2)) : W2, A2 = { iconColor: (0, o.W)("trueblue.600", "trueblue.100"), bgColor: (0, o.W)("white", "elevation.3"), textColor: (0, o.W)("gray.700", "gray.50"), borderColor: (0, o.W)("gray.200", "gray.600"), invertFilter: (0, o.W)("invert(0)", "invert(.7) brightness(1.4) hue-rotate(180deg)"), iconBgColor: (0, o.W)("white", "gray.700"), gripDotsColor: (0, o.W)("gray.500", "gray.500") };
    return (0, t.jsxs)(n.f, { h: "100%", bg: A2.bgColor, p: 2.5, pt: 2, spacing: 1.5, alignItems: "center", justifyContent: "center", shadow: "sm", borderRadius: "xl", border: "1px", borderColor: A2.borderColor, role: "group", position: "relative", children: [(0, t.jsx)(s.f, { justifyContent: "center", alignItems: "center", minH: "7", w: "100%", children: "cardTemplate" === e2.type && C2[p2] ? (0, t.jsx)(v.c, { templateContent: C2[p2].jsonContent, isDark: "dark" === z2 }) : x2 ? (0, t.jsx)(s.f, { bg: A2.iconBgColor, borderRadius: "md", children: (0, t.jsx)(r.f, { filter: A2.invertFilter, src: x2.src, w: "100%", maxW: "100%", alt: c2(), pointerEvents: "none" }) }) : d2 ? (0, t.jsx)(r.f, { src: d2.src, borderRadius: "sm", h: "1.5em", w: "1.5em", objectFit: "contain", pointerEvents: "none" }) : E2 ? (0, t.jsx)(y.f, { spec: E2, color: T2 }) : (0, t.jsx)(a.f, { color: A2.iconColor, fontSize: "xl", children: g2 && (0, t.jsx)(u.f, { icon: g2 }) }) }), w2 && (0, t.jsx)(i.f, { position: "absolute", top: "1", insetEnd: "2", colorScheme: "green", children: w2() }), (0, t.jsxs)(n.f, { spacing: 0, whiteSpace: "break-spaces", textAlign: "center", children: [(0, t.jsx)(l.f, { color: A2.textColor, fontWeight: "600", fontSize: "xs", lineHeight: 1.2, noOfLines: 2, children: c2() }), k2 && (0, t.jsx)(l.f, { fontSize: "xs", color: "gray.500", fontWeight: "500", children: k2 })] })] });
  }, C = ({ item: e2, onDragStart: i2, onDragEnd: s2, onClick: r2 }) => {
    let { isDragging: m2, isMouseDown: b2, handleDragStart: f2, handleDragEnd: _2, handleClick: h2, onMouseDown: v2, onMouseUp: q2 } = (0, k._)(i2, s2, r2), { key: y2, description: j2 } = e2, C2 = { gripDotsBg: (0, o.W)("white", "gray.800"), gripDotsColor: (0, o.W)("gray.500", "gray.500") };
    return (0, t.jsx)(g.f, { closeOnMouseDown: true, closeOnClick: true, label: (0, t.jsxs)(a.f, { as: "span", display: "inline", children: [(0, t.jsx)(u.f, { icon: c.OV }), " ", (0, t.jsx)(l.f, { display: "inline", children: (0, t.jsx)(p.O, { id: "Dd9uag" }) }), j2 && (0, t.jsx)(l.f, { textAlign: "start", color: "gray.300", maxW: "170px", children: j2() })] }), "aria-label": x.X._({ id: "Dd9uag" }), placement: "top", children: (0, t.jsxs)(n.f, { "data-testid": `${y2}-insert-button`, draggable: true, onDragStart: f2, onDragEnd: _2, onClick: h2, onMouseDown: v2, onMouseUp: q2, onMouseLeave: q2, cursor: "grab", _hover: { transform: "scale(1.05) rotate(-0.25deg)", shadow: "lg" }, transitionProperty: "common", transitionDuration: "normal", transform: `rotate(${b2 && !m2 ? -1 : 0}deg) translate(0, 0);`, role: "group", borderRadius: "xl", children: [(0, t.jsx)(w, { item: e2 }), (0, t.jsx)(a.f, { opacity: 0, _groupHover: { opacity: 1 }, transitionProperty: "opacity", transitionDuration: "normal", position: "absolute", top: "1.5", insetStart: "1.5", bg: C2.gripDotsBg, color: C2.gripDotsColor, borderRadius: "sm", fontSize: "sm", children: (0, t.jsx)(u.f, { icon: d.SR, fixedWidth: true }) })] }) });
  };
  e.s(["f", 0, C], 254848);
  var z = e.i(860686), S = e.i(555145), I = e.i(78608), X = e.i(755453), W = e.i(191788);
  e.i(185340);
  var E = e.i(606004);
  e.i(734710);
  var T = e.i(78387);
  e.i(601019);
  var A = e.i(985894), P = e.i(144294), O = e.i(868087), R = e.i(494075), D = e.i(854861), L = e.i(251055), N = e.i(444577), F = e.i(75524), M = e.i(353865), G = e.i(977581);
  let B = (0, W.memo)(({ subcategory: e2, items: a2, editor: s2, badge: r2, itemGroupLength: l2, closeFn: o2, hideTooltips: m2, smallTitle: c2, insertMethod: d2 }) => {
    let { isInOfflineMode: u2 } = (0, E.f)(), g2 = a2.filter((e3) => !(0, A.i)(s2.state, e3, false, u2));
    return 0 === g2.length ? null : (0, t.jsxs)(n.f, { spacing: 2, children: [l2 > 1 && (0, t.jsxs)(S.f, { flex: "1", textAlign: "start", ms: 1, children: [(0, t.jsx)(I.f, { fontSize: c2 ? "xs" : "sm", children: e2 }), "beta" === r2 && (0, t.jsx)(i.f, { colorScheme: "purple", children: (0, t.jsx)(p.O, { id: "YBt9YP" }) }), "new" === r2 && (0, t.jsx)(i.f, { colorScheme: "green", children: (0, t.jsx)(p.O, { id: "isRobC" }) })] }), (0, t.jsx)(z.f, { gap: "1.5", gridTemplateColumns: "1fr 1fr 1fr", maxW: "100%", children: g2.map((e3) => (0, t.jsx)(C, { item: e3, onDragStart: () => $(e3, s2, o2, m2), onDragEnd: (t2) => U(e3, s2, t2, d2), onClick: () => H(e3, s2, o2, u2, d2) }, e3.key)) })] });
  });
  B.displayName = "InsertWidgetSubcategory";
  let H = (e2, t2, i2, a2 = false, s2 = T._.INSERT_WIDGET) => {
    let r2 = (0, O.g)(t2), n2 = r2.insertAfterSelection, l2 = () => {
      i2(), (0, R.X)(e2, s2), "cardTemplate" === e2.type && (0, L.G)(e2.key), e2.execute(t2, r2);
    }, o2 = t2.view, m2 = t2.state.selection, c2 = t2.state.doc.resolve(m2.from), d2 = (0, X.findParentNodeClosestToPos)(c2, M.U), { mostVisible: u2, visibleCards: g2 } = (0, F.W)(t2), p2 = g2.some((e3) => e3.pos === d2?.pos), x2 = (0, A.i)(t2.state, e2, void 0, a2, r2);
    if (p2 && !x2) return void l2();
    if (!(0, A.i)(t2.state, e2, false, a2)) try {
      let i3 = u2?.pos ? (0, D.n)(o2.state.tr, u2.pos) : null, a3 = i3?.body;
      if (a3) {
        let i4 = a3.pos + a3.node.nodeSize - 1;
        if (t2.commands.setTextSelection(i4), !(0, G._)(t2.state, e2.nodeName, { insertsAfterSelection: n2 })) {
          let e3 = a3.pos + 2;
          t2.commands.setTextSelection(e3);
        }
        if (!(0, G._)(t2.state, e2.nodeName, { insertsAfterSelection: n2 })) return;
      }
      l2(), o2.dispatch(o2.state.tr.scrollIntoView());
    } catch (e3) {
      console.error("[InsertWidget] error in click to insert:", e3);
    }
  }, U = (e2, t2, i2, a2 = T._.INSERT_WIDGET) => {
    i2.preventDefault(), i2.stopPropagation();
    let { dragEndFn: s2 } = e2;
    try {
      s2 && s2(t2), (0, R.X)(e2, a2), "cardTemplate" === e2.type && (0, L.G)(e2.key);
    } catch (e3) {
      console.error("[InsertWidget] dragEndFn error:", e3);
    }
  }, $ = (e2, t2, i2, a2) => {
    setTimeout(() => {
      i2();
    });
    let s2 = "card" === e2.nodeName ? (0, N.r)((0, P.f)()[e2.key]) : (0, P.f)()[e2.key], r2 = e2.dragStartFn ? e2.dragStartFn : s2 ? () => (0, R.h)({ editor: t2, content: s2 }) : void 0;
    r2 ? (r2(t2), a2?.()) : console.error("[InsertWidget] dragStartFn undefined", e2);
  };
  e.s(["i", 0, B, "k", 0, H, "G", 0, U, "A", 0, $], 968924);
}, 632826, 204684, 884139, (e) => {
  "use strict";
  e.s(["$", 0, 60, "q", 0, "insert-widget-popover", "B", 0, "0px 1px 0px rgba(0,0,0,0)"], 632826);
  var t = e.i(391398), i = e.i(168578), a = e.i(428683), s = e.i(969641), r = e.i(402818), n = e.i(613616), l = e.i(860686), o = e.i(555145), m = e.i(344233), c = e.i(865639), d = e.i(965837), u = e.i(774314), g = e.i(918228), p = e.i(887527), x = e.i(892194), b = e.i(524473), f = e.i(541075);
  e.i(828525);
  var _ = e.i(78608), h = e.i(358280), v = e.i(408122), q = e.i(191788);
  e.i(185340);
  var y = e.i(606004);
  e.i(144786);
  var j = e.i(275316);
  e.i(601019);
  var k = e.i(985894), w = e.i(254848), C = e.i(968924);
  let z = () => ({ iconColor: (0, x.W)("blue.600", "blue.200"), hoverColor: (0, x.W)("gray.50", "whiteAlpha.100"), activeColor: (0, x.W)("gray.200", "whiteAlpha.200"), popoverBackgroundColor: (0, x.W)("titanium.50", "titanium.900"), popoverBorderColor: (0, x.W)("gray.200", "whiteAlpha.300"), searchInputIconColor: (0, x.W)("gray.500", "gray.500"), searchInputBorderColor: (0, x.W)("gray.200", "whiteAlpha.200"), searchInputBackgroundColor: (0, x.W)("whiteAlpha.900", "blackAlpha.900"), searchInputTextColor: (0, x.W)("gray.800", "gray.50"), searchInputCloseColorScheme: (0, x.W)("blackAlpha", "gray"), scrollGradientStart: (0, x.W)("rgba(249, 246, 246, 0)", "rgba(0,0,0,0)"), scrollGradientEnd: (0, x.W)("rgba(249, 246, 246, 1)", "rgba(0,0,0,0.9)"), attentionColor: (0, x.W)("trueblue.200", "gray.800"), attentionTextColor: (0, x.W)("whiteAlpha.900", "gray.50") });
  e.s(["f", 0, z], 204684);
  let S = (e2, t2) => {
    let i2 = t2.toLowerCase();
    return e2.name().toLowerCase().includes(i2) || (e2.keywords ?? []).some((e3) => e3.startsWith(i2));
  }, I = (0, q.memo)(({ icon: e2, name: I2, subtitle: X, itemGroups: W, editor: E, isOpen: T, closeFn: A, hideTooltips: P, insertMethod: O }) => {
    let R = z(), { isInOfflineMode: D } = (0, y.f)(), L = (0, x.W)("blue.100", "whiteAlpha.200"), N = (0, x.W)("blue.800", "blue.100"), F = (0, q.useRef)(null), [M, G] = (0, q.useState)(""), [B, H] = (0, q.useState)("all"), U = (0, q.useMemo)(() => W.filter((e3) => !e3.featureFlag || j.h.get(e3.featureFlag)), [W]), $ = U.length > 1;
    (0, q.useEffect)(() => {
      T || (G(""), H("all"));
    }, [T]);
    let K = (0, q.useMemo)(() => U.map((e3, t2) => ({ group: e3, index: t2 })).filter(({ index: e3 }) => "all" === B || B === String(e3)).map(({ group: e3, index: t2 }) => ({ index: t2, subcategory: e3.subcategory, items: (M ? e3.items.filter((e4) => S(e4, M)) : e3.items).filter((e4) => !(0, k.i)(E.state, e4, false, D)) })).filter(({ items: e3 }) => e3.length > 0), [U, B, M, E, D]);
    return (0, t.jsxs)(g.f, { spacing: 0, children: [(0, t.jsx)(a.f, { p: 3, children: (0, t.jsxs)(d.H, { size: "md", variant: "outline", children: [(0, t.jsx)(u.K, { pointerEvents: "none", children: (0, t.jsx)(i.f, { color: R.searchInputIconColor }) }), (0, t.jsx)(c.f, { ref: F, placeholder: v.X._({ id: "A1taO8" }), value: M, onChange: (e3) => G(e3.target.value), backgroundColor: R.searchInputBackgroundColor, color: R.searchInputTextColor }), M && (0, t.jsx)(u.w, { children: (0, t.jsx)(m.f, { variant: "ghost", colorScheme: R.searchInputCloseColorScheme, size: "xs", "aria-label": v.X._({ id: "V8yTm6" }), icon: (0, t.jsx)(f.f, { icon: b.gP }), onClick: () => G("") }) })] }) }), (0, t.jsxs)(g.f, { spacing: 0.5, px: 4, pb: 2, children: [(0, t.jsxs)(o.f, { alignItems: "center", children: [(0, t.jsx)(f.f, { icon: e2 }), (0, t.jsx)(_.f, { as: "h2", children: I2 })] }), (0, t.jsx)(p.f, { fontSize: "xs", children: X })] }), (0, t.jsx)(r.f, { borderColor: R.searchInputBorderColor }), (0, t.jsxs)(n.f, { alignItems: "stretch", minH: "0", children: [$ && (0, t.jsxs)(g.f, { as: "nav", spacing: 1, p: 2, minW: "24", flexShrink: 0, alignItems: "stretch", children: [(0, t.jsx)(s.f, { size: "sm", variant: "ghost", justifyContent: "flex-start", fontWeight: "all" === B ? "600" : "400", bg: "all" === B ? L : void 0, color: "all" === B ? N : void 0, onClick: () => H("all"), children: (0, t.jsx)(h.O, { id: "Ln7XIg" }) }), U.map((e3, i2) => (0, t.jsx)(s.f, { size: "sm", variant: "ghost", justifyContent: "flex-start", fontWeight: B === String(i2) ? "600" : "400", bg: B === String(i2) ? L : void 0, color: B === String(i2) ? N : void 0, onClick: () => H(String(i2)), children: e3.subcategory }, i2))] }), (0, t.jsxs)(g.f, { flex: "1", spacing: 3, p: 2, maxH: "360px", overflow: "hidden auto", children: [K.map(({ index: e3, subcategory: i2, items: a2 }) => (0, t.jsxs)(g.f, { spacing: 2, children: [$ && (0, t.jsx)(_.f, { fontSize: "xs", ms: 1, children: i2 }), (0, t.jsx)(l.f, { gap: "1.5", gridTemplateColumns: "1fr 1fr 1fr", maxW: "100%", children: a2.map((e4) => (0, t.jsx)(w.f, { item: e4, onDragStart: () => (0, C.A)(e4, E, A, P), onDragEnd: (t2) => (0, C.G)(e4, E, t2, O), onClick: () => (0, C.k)(e4, E, A, D, O) }, e4.key)) })] }, e3)), 0 === K.length && (0, t.jsx)(p.f, { fontSize: "sm", color: "gray.500", p: 2, children: (0, t.jsx)(h.O, { id: "X-k8ml" }) })] })] })] });
  });
  I.displayName = "InsertWidgetSidebarPanel", e.s(["W", 0, I, "O", 0, S], 884139);
}, 872894, (e) => {
  "use strict";
  var t = e.i(641295), i = e.i(243521), a = e.i(191788);
  e.i(144786);
  var s = e.i(849187), r = e.i(853361), n = e.i(418755), l = e.i(615393), o = e.i(551880), m = e.i(671111);
  e.s(["_", 0, (e2, t2, i2) => {
    let [s2, r2] = (0, a.useState)(false), [n2, l2] = (0, a.useState)(false), o2 = (0, a.useRef)(void 0), m2 = (0, a.useCallback)((t3) => {
      r2(true), e2(t3);
    }, [e2]), c = (0, a.useCallback)((e3) => {
      r2(false), l2(false), t2(e3);
    }, [t2]), d = (0, a.useCallback)((e3) => {
      o2.current instanceof HTMLElement && o2.current.focus(), i2(e3);
    }, [i2]);
    return { isDragging: s2, isMouseDown: n2, handleDragStart: m2, handleDragEnd: c, handleClick: d, onMouseDown: (0, a.useCallback)(() => {
      l2(true), o2.current = document.activeElement || void 0;
    }, []), onMouseUp: (0, a.useCallback)(() => {
      l2(false);
    }, []) };
  }, "o", 0, () => {
    let [e2] = (0, i.f)(["(max-height: 400px)", "(min-height: 401px"]), a2 = (0, n.g)(o.vN), c = (0, n.g)(o.x_), d = (0, n.g)((0, r.g)("right")), u = (0, t.f)({ base: false, lg: true }), g = (0, n.g)(o.C9), p = (0, s.S)("unifiedBlockSearch"), x = (0, m.g)();
    return !p && !x && a2 && !e2 && !c && !d && u && g !== l.f.SLIDE_VIEW;
  }]);
}, 943862, (e) => {
  "use strict";
  var t, i = e.i(391398), a = e.i(500425), s = e.i(358280), r = e.i(408122), n = e.i(418755);
  e.i(601019);
  var l = e.i(144294), o = e.i(985894), m = e.i(860766), c = e.i(196189), d = e.i(296691), u = e.i(787524), g = e.i(809755), p = e.i(152561), x = e.i(494075), b = e.i(300201), f = e.i(127789), _ = e.i(576826), h = e.i(548600), v = e.i(803479), q = e.i(551880), y = ((t = {}).Cards = "cards", t.Images = "images", t.Apps = "apps", t.Videos = "videos", t.Layouts = "layouts", t.Text = "text", t.Forms = "forms", t.Charts = "charts", t.SmartDiagrams = "Smart diagrams", t.Shapes = "shapes", t);
  let j = { Other: (0, i.jsx)(s.O, { id: "_IX_7x" }), Tables: (0, i.jsx)(s.O, { id: "8-4V8D" }), Columns: (0, i.jsx)(s.O, { id: "jEu4bB" }), "Smart layouts": (0, i.jsx)(s.O, { id: "uNnHCK" }), Lists: (0, i.jsx)(s.O, { id: "h16FyT" }), Interactive: (0, i.jsx)(s.O, { id: "jijeT_" }), Text: (0, i.jsx)(s.O, { id: "xeiujy" }), "Smart diagrams": (0, i.jsx)(s.O, { id: "djbazg" }), "Image diagrams": (0, i.jsx)(s.O, { id: "C1utlZ" }), "Drawn diagrams": (0, i.jsx)(s.O, { id: "FZUAn4" }), "Illustration diagrams": (0, i.jsx)(s.O, { id: "dEyY_a" }), New: (0, i.jsx)(s.O, { id: "isRobC" }), "Callout boxes": (0, i.jsx)(s.O, { id: "uJ8xrP" }), Charts: (0, i.jsx)(s.O, { id: "A4tHrb" }), "Graphy charts": (0, i.jsx)(s.O, { id: "YqzHGc" }) }, k = () => {
    let e2 = (0, o.Y)();
    return { cards: { key: "cards", name: r.X._({ id: "iTylMl" }), shortName: "slide" === (0, q.CM)((0, n.R)().getState()) ? r.X._({ id: "Wn7BNn" }) : r.X._({ id: "R4OWFD" }), subtitle: "slide" === (0, q.CM)((0, n.R)().getState()) ? r.X._({ id: "4kCPGX" }) : r.X._({ id: "wC-zC4" }), icon: a.Qp, itemGroups: (0, c.Y)() }, images: { key: "images", name: r.X._({ id: "an5hVd" }), shortName: r.X._({ id: "an5hVd" }), subtitle: r.X._({ id: "BbyCbN" }), icon: a.t$, itemGroups: [{ subcategory: j.Other, items: [...(0, p.f)().filter((e3) => ("image" === e3.nodeName || "graphic" === e3.nodeName) && !e3.categories?.includes("video")), e2.gallery] }] }, charts: { key: "charts", name: r.X._({ id: "2x61T5" }), shortName: r.X._({ id: "A4tHrb" }), subtitle: r.X._({ id: "sp3a5R" }), icon: a.Y2, itemGroups: [{ subcategory: j["Graphy charts"], items: (0, d.f)() }].filter((e3) => e3.items.length > 0) }, apps: { key: "apps", name: r.X._({ id: "Nz7jbx" }), shortName: r.X._({ id: "aTofd0" }), icon: a.b9, subtitle: r.X._({ id: "iC_G6e" }), itemGroups: [{ subcategory: j.Other, items: [...(0, p.f)().filter((e3) => "embed" === e3.nodeName && (!e3.categories || e3.categories.includes("app")))] }] }, videos: { key: "videos", name: r.X._({ id: "86kBVB" }), shortName: r.X._({ id: "RKuImK" }), subtitle: r.X._({ id: "hCcWLL" }), icon: a.q9, itemGroups: [{ subcategory: j.Other, items: [e2.gallery, ...(0, p.f)().filter((e3) => "video" === e3.nodeName || e3.categories?.includes("video"))] }] }, layouts: { key: "layouts", name: r.X._({ id: "uNnHCK" }), shortName: r.X._({ id: "yU0QVO" }), subtitle: r.X._({ id: "HXUYWx" }), icon: a.uX, itemGroups: [{ subcategory: j.Grid, items: (0, g.f)() }, { subcategory: j.Columns, items: [e2.columns2, e2.columns3, e2.columns4, e2.columns5, e2.columns6] }, ...(0, v.$)()] }, text: { key: "text", name: r.X._({ id: "8nVVMR" }), shortName: r.X._({ id: "7s3WlU" }), subtitle: r.X._({ id: "l6pR8S" }), icon: a.Qu, itemGroups: [{ subcategory: j.Text, items: [e2.title, e2.h1, e2.h2, e2.h3, e2.h4, { ...e2.normalText, key: "bodyText", name: () => r.X._({ id: "69q9Hh" }), execute: (e3, t2) => e3.chain().focus().insertContentAndSelect((0, l.f)().bodyText, t2).run() }, { ...e2.caption, key: "captionText", name: () => r.X._({ id: "Ju8jYb" }), execute: (e3, t2) => e3.chain().focus().insertContentAndSelect((0, l.f)().captionText, t2).run() }, { ...e2.eyebrow, key: "labelText", name: () => r.X._({ id: "2xWBzE" }), execute: (e3, t2) => e3.chain().focus().insertContentAndSelect((0, l.f)().labelText, t2).run() }, e2.blockquote, e2.labelGroup] }, { subcategory: j.Tables, items: [e2.table2, e2.table3, e2.table4] }, { subcategory: j.Lists, items: [e2.bulletedList, e2.numberedList, e2.todoList] }, { subcategory: j["Callout boxes"], items: (0, m.m)() }, { subcategory: j.Interactive, items: [e2.buttonGroup, e2.toggle] }, { subcategory: j.Other, items: [e2.codeBlock, e2.htmlBlock, e2.mathBlock, e2.footnote, e2.contributors, e2.tableOfContents, e2.divider, e2.aiDisclosureBadge] }] }, forms: { key: "forms", name: r.X._({ id: "4Kic3M" }), shortName: r.X._({ id: "CiIFml" }), subtitle: r.X._({ id: "Gsox27" }), icon: a.Qh, itemGroups: [{ subcategory: j.Other, items: [e2.buttonGroup, ...(0, p.f)().filter((e3) => "embed" === e3.nodeName && e3.categories?.includes("form"))] }] }, "Smart diagrams": { key: "Smart diagrams", name: r.X._({ id: "djbazg" }), shortName: r.X._({ id: "muZ1GG" }), subtitle: r.X._({ id: "GlXcA3" }), icon: a.Eu, itemGroups: [{ subcategory: j["Smart diagrams"], items: (0, h.g)() }, { subcategory: j["Image diagrams"], items: (0, h.U)() }, { subcategory: j["Drawn diagrams"], items: (0, h.S)(), badge: "beta", featureFlag: "diagramDrawingEditor" }] } };
  }, w = () => [["text", "images", "shapes", "layouts", "Smart diagrams", "charts", "videos", "apps", "forms"]];
  e.s(["Z", 0, "search", "T", () => y, "B", 0, () => {
    let e2, t2, i2 = { ...e2 = k(), layouts: { ...e2.layouts, name: r.X._({ id: "yU0QVO" }), icon: a.Op, subtitle: r.X._({ id: "I3tL79" }), itemGroups: (0, u.K)() }, shapes: { key: "shapes", name: r.X._({ id: "kALRc9" }), shortName: r.X._({ id: "kALRc9" }), subtitle: r.X._({ id: "iqin16" }), icon: a.KF, itemGroups: [{ subcategory: j.Other, items: [(t2 = (e3, t3, i3, a2) => {
      let s2 = f.b[e3];
      return { key: e3, name: t3, nodeName: "shape", icon: i3, execute: (e4) => {
        (0, b.e)(e4, s2);
      }, dragStartFn: (e4) => {
        (0, x.h)({ editor: e4, content: { type: "shape", attrs: (0, f.p)(s2, 0, 0) } });
      }, checkDisabled: (e4) => !(0, _.T)(e4.doc), keywords: ["shape", ...a2] };
    })("shapeSquare", () => r.X._({ id: "1DA6ap" }), a.xl, ["square", "box"]), t2("shapeRectangle", () => r.X._({ id: "30KLDI" }), a.SB, ["rectangle"]), t2("shapeCircle", () => r.X._({ id: "7xMmki" }), a.YH, ["circle", "round"]), t2("shapeOval", () => r.X._({ id: "NAZGMM" }), a.LX, ["oval", "ellipse"]), t2("shapeSemicircle", () => r.X._({ id: "r9sPHK" }), a.s2, ["semicircle", "half"]), t2("shapeLine", () => r.X._({ id: "rjuFFw" }), a.Ak, ["line", "divider"]), t2("shapeArrow", () => r.X._({ id: "zFkhx3" }), a.t6, ["arrow"]), t2("shapeArrowSkinny", () => r.X._({ id: "YURcKh" }), a.Wp, ["arrow", "skinny", "thin"]), t2("shapeChevron", () => r.X._({ id: "oeIPNm" }), a.z1, ["chevron"]), t2("shapeTriangle", () => r.X._({ id: "ucHvJP" }), a.bR, ["triangle"]), t2("shapeDiamond", () => r.X._({ id: "T-jTW_" }), a.en, ["diamond", "rhombus"]), t2("shapeTrapezoid", () => r.X._({ id: "nGW7d5" }), a.zf, ["trapezoid"]), t2("shapePentagon", () => r.X._({ id: "y_4qjU" }), a.zf, ["pentagon"]), t2("shapeStar", () => r.X._({ id: "2vVR4f" }), a._b, ["star"]), t2("shapeHeart", () => r.X._({ id: "FCsb0t" }), a.wt, ["heart", "love"]), t2("shapePlus", () => r.X._({ id: "R0Ldvn" }), a.$E, ["plus", "cross", "add"]), t2("shapeChatBubble", () => r.X._({ id: "MDHSKP" }), a.fL, ["chat", "bubble", "speech", "callout"]), t2("shapeArch", () => r.X._({ id: "DzER9P" }), a.mT, ["arch", "doorway"]), t2("shapeArc", () => r.X._({ id: "BP91kw" }), a.vn, ["arc", "rainbow", "ring"]), t2("shapeLeaf", () => r.X._({ id: "xPwtt9" }), a.Pq, ["leaf", "petal", "teardrop"])] }] } };
    return w().map((e3) => e3.map((e4) => i2[e4]).filter((e4) => void 0 !== e4));
  }, "_", 0, () => {
    let e2 = k();
    return w().map((t2) => t2.map((t3) => e2[t3]).filter((e3) => void 0 !== e3));
  }, "F", 0, k], 943862);
}, 581633, (e) => {
  "use strict";
  let t = new (e.i(175863)).p("animation");
  e.s(["f", 0, t]);
}, 883811, (e) => {
  e.q("/_next/static/immutable/media/sealion.15mf3a0-_tzl2.png");
}, 491511, (e) => {
  "use strict";
  var t = e.i(158417), i = e.i(448906);
  e.i(795399);
  var a = e.i(656546), s = e.i(138220);
  e.s(["f", 0, (e2, r) => {
    let n = e2?.color ?? void 0;
    if (null != n && (0, s.s)(e2?.cellStyle) && e2?.fillStyle !== "none") return (0, a.f)(n) ? (0, i.f)((0, t.a6)(n, r)) : n;
  }]);
}, 983053, (e) => {
  "use strict";
  var t = e.i(391398);
  e.i(795399);
  var i = e.i(874460), a = e.i(577069), s = e.i(191788);
  e.s(["f", 0, ({ spec: e2, color: r }) => {
    let n = e2.h / (1 - (0, i.f)(e2.adjustments)), l = (0, s.useMemo)(() => {
      if (!(0, a.e)(e2.preset)) return null;
      try {
        return (0, a.h)(e2.preset, e2.w, n, e2.adjustments ?? {});
      } catch {
        return null;
      }
    }, [e2, n]);
    if (!l) return null;
    let o = 28 / Math.max(e2.w, e2.h), m = (e2.strokeWidth ?? 0) > 0;
    return (0, t.jsxs)("svg", { width: Math.max(Math.round(e2.w * o), 2), height: Math.max(Math.round(e2.h * o), 2), viewBox: `0 0 ${e2.w} ${e2.h}`, preserveAspectRatio: "none", style: { overflow: "visible" }, role: "presentation", focusable: "false", "aria-hidden": "true", children: [l.paths.map((e3, i2) => "none" !== e3.fill ? (0, t.jsx)("path", { d: e3.d, fill: r }, `fill-${i2}`) : null), m && l.paths.map((e3, i2) => e3.stroked ? (0, t.jsx)("path", { d: e3.d, fill: "none", stroke: r, strokeWidth: 2, vectorEffect: "non-scaling-stroke" }, `stroke-${i2}`) : null)] });
  }]);
}, 236, (e) => {
  "use strict";
  e.i(144786);
  var t = e.i(275316), i = e.i(650292);
  e.s(["f", 0, function(e2) {
    let a = [], s = [], r = i.K ? (0, i.O)()?.enableShrinkContainment ?? false : t.h.get("enableShrinkContainment"), n = e2.querySelectorAll("[data-disable-shrink-item]"), l = /* @__PURE__ */ new Map();
    for (let e3 of n) {
      if ("always" === e3.dataset.disableShrinkItem) {
        e3.dataset.disableShrinkItem = "true", a.push(e3);
        continue;
      }
      let t2 = (function(e4) {
        let t3 = e4.parentElement;
        for (; t3?.classList.contains("react-renderer"); ) t3 = t3.parentElement;
        return t3;
      })(e3);
      t2 && (l.has(t2) || l.set(t2, []), l.get(t2).push(e3));
    }
    for (let [, e3] of l) if (e3.some((e4) => !e4.querySelector(".block-image"))) for (let t2 of e3) t2.querySelector(".block-image") && s.push(t2);
    for (let e3 of s) e3.dataset.disableShrinkItem = r ? "true" : "false";
    return () => {
      for (let e3 of a) e3.dataset.disableShrinkItem = "always";
      for (let e3 of s) e3.dataset.disableShrinkItem = "false";
    };
  }]);
}, 382136, (e) => {
  "use strict";
  var t = e.i(191788), i = e.i(995938);
  let a = (0, t.createContext)(i.H.FULL), s = () => (0, t.useContext)(a);
  e.s(["C", 0, a, "f", 0, () => s() === i.H.EMBEDDED, "c", 0, () => s() === i.H.FULL, "M", 0, () => s() === i.H.MINIMAL]);
}, 910287, (e) => {
  "use strict";
  var t = e.i(391398), i = e.i(969641), a = e.i(349904), s = e.i(887527), r = e.i(620020), n = e.i(654656), l = e.i(272191), o = e.i(358280), m = e.i(203828), c = e.i(191788), d = e.i(367792);
  e.i(185340);
  var u = e.i(976154), g = e.i(727961), p = e.i(72634), x = e.i(849187), b = e.i(330064), f = e.i(126406), _ = e.i(5e4), h = e.i(82050), v = e.i(19408);
  e.i(500711);
  var q = e.i(500190), y = e.i(498682), j = e.i(418755), k = e.i(933278);
  e.i(615835);
  var w = e.i(994633), C = e.i(25747), z = e.i(174329), S = e.i(972785), I = e.i(576897), X = e.i(358146), W = e.i(382136), E = e.i(802237), T = e.i(88279), A = e.i(406112), P = e.i(44850), O = e.i(335799), R = e.i(775493), D = e.i(704077), L = e.i(112010), N = e.i(588183), F = e.i(75495), M = e.i(575329), G = e.i(751827), B = e.i(918228), H = e.i(453216);
  let U = ({ isOpen: e2, onClose: a2, onConfirm: r2 }) => (0, t.jsxs)(R.n, { onClose: a2, isOpen: e2, isCentered: true, children: [(0, t.jsx)(G.f, {}), (0, t.jsxs)(N.f, { children: [(0, t.jsx)(M.f, { children: (0, t.jsx)(o.O, { id: "YeK6T-" }) }), (0, t.jsx)(L.f, {}), (0, t.jsx)(D.f, { children: (0, t.jsxs)(B.f, { spacing: 4, children: [(0, t.jsx)(s.f, { fontWeight: "bold", children: (0, t.jsx)(o.O, { id: "Wr6Y7m" }) }), (0, t.jsx)(s.f, { children: (0, t.jsx)(o.O, { id: "n0Fn6S" }) })] }) }), (0, t.jsx)(F.f, { children: (0, t.jsxs)(O.f, { children: [(0, t.jsx)(i.f, { variant: "ghost", onClick: a2, children: (0, t.jsx)(o.O, { id: "dEgA5A" }) }), (0, t.jsx)(i.f, { variant: "hazardous", onClick: r2, children: (0, t.jsx)(o.O, { id: "QxM8i_" }) })] }) })] })] });
  var $ = e.i(692594), K = e.i(349324);
  let V = ({ children: e2, docId: O2, canonicalizeUrl: R2 = true }) => {
    let D2 = (0, r.f)(), L2 = (0, w.d)(), N2 = (0, j.g)(E.D), { user: F2, userStatus: M2 } = (0, C.G)(), G2 = (0, c.useRef)(null), B2 = (0, x.S)("templateUpgradeButton"), V2 = (0, c.useRef)(null), Y = (0, j.t)(), Q = (0, W.c)(), { push: J, replace: Z } = (0, m.useRouter)(), ee = (0, j.g)(h.Q), et = (0, j.g)(h.o), [ei, ea, es] = (0, I.I)(), { getPassword: er, storePassword: en, updatePageMap: el } = (0, _.f)(), eo = "/embed" === ei, [em, ec] = (0, c.useState)(false), ed = ea && ea.match(I.T), eu = O2 ?? (ed ? ed[0] : null), eg = er(eu), ep = 3 === d.S.SHARE_TOKEN.split(".").length, { confirmNavigationFn: ex, confirmNavigationModalProps: eb } = ((e3) => {
      let t2 = (0, j.g)((0, P.Z)(e3 || "")), i2 = (0, c.useRef)(t2);
      i2.current = t2;
      let [a2, s2] = (0, c.useState)(() => new H.f()), r2 = (0, c.useCallback)(() => {
        a2.resolve();
      }, [a2]), { isOpen: n2, onOpen: l2, onClose: o2 } = (0, A.f)();
      return { confirmNavigationFn: (0, c.useCallback)(() => {
        if (!i2.current) return Promise.resolve();
        let e4 = new H.f();
        return s2(e4), l2(), e4.promise;
      }, [l2]), confirmNavigationModalProps: { isOpen: n2, onClose: o2, onConfirm: r2 } };
    })(eu), [ef, e_] = (0, c.useState)({ isUnauthorized: void 0, isStreaming: void 0, passwordRequired: void 0, setCollaborativeEditorInstance: (e3) => {
      G2.current = e3, e_((t2) => ({ ...t2, editor: e3 }));
    }, getCollaborativeEditorInstance: () => G2.current, confirmNavigation: ex, editor: void 0 });
    (0, p.R)(et), (0, b.f)(et?.workspace);
    let [eh, { data: ev, error: eq, loading: ey, called: ej, subscribeToMore: ek }] = (0, g.Ca)({ variables: { id: eu, password: eg }, returnPartialData: true, fetchPolicy: ep ? "network-only" : void 0, nextFetchPolicy: "cache-only" });
    (({ siteId: e3 }) => {
      let t2 = (0, j.t)(), i2 = (0, $.j)(), a2 = !!(!e3 || !i2), [s2, { data: r2 }] = (0, g.m3)({ returnPartialData: true, nextFetchPolicy: "cache-and-network" }), n2 = r2?.site;
      (0, c.useEffect)(() => {
        a2 || s2({ variables: { id: e3 } });
      }, [a2, e3, s2]), (0, c.useEffect)(() => {
        n2 && i2 && (0, K.$)(t2)({ site: n2 });
      }, [t2, n2, i2]);
    })({ siteId: et?.site?.id }), (0, S.f)(eh), (0, c.useEffect)(() => {
      if (ek && ef.docId && ej) return ek({ document: g.kX, variables: { id: ef.docId }, updateQuery: (e3, { subscriptionData: t2 }) => t2.data && t2.data.doc && e3.currentPage?.page ? { currentPage: { ...e3.currentPage, file: { ...e3.currentPage.file }, page: { ...e3.currentPage.page, ...t2.data.doc, __typename: "Doc" } } } : e3, onError: (e3) => {
      } });
    }, [ef.docId, ek, ej]);
    let ew = (0, c.useCallback)((e3) => eh({ variables: { id: eu, docId: eu, password: e3 } }).then((t2) => {
      let i2 = t2.data?.currentPage?.file;
      return i2 && e3 && (en({ id: i2.id, pages: i2.pages ?? [] }, e3), (0, y.M)({ type: "doc_password_unlocked", fileId: i2.id, pageIds: (i2.pages ?? []).map((e4) => e4.id), password: e3 })), t2;
    }), [eh, eu, en]), eC = (0, c.useCallback)((e3) => ew(e3), [ew]);
    (0, c.useEffect)(() => {
      if (ef.docId !== eu) {
        if (!eu) {
          !O2 && ea && D2({ id: "invalid_doc_id_error", title: (0, t.jsx)(o.O, { id: "742lf1" }), description: "", status: "error", position: "top", isClosable: false, duration: null });
          return;
        }
        ew(eg), e_((e3) => ({ ...e3, onPasswordSubmitted: eC, docId: eu }));
      }
    }, [ef.docId, O2, ea, eu, eg, ew, eC, Y, D2]), (0, c.useEffect)(() => {
      if ("loading" === M2 || !ej || ey || !eu) return;
      let e3 = ev?.currentPage?.page, t2 = ev?.currentPage?.file;
      if (!e3 || !t2) return eq?.graphQLErrors.some((e4) => "unauthorized" === e4.code || e4.extensions?.code === "unauthorized" || "Access denied" === e4.message) ? void e_((e4) => ({ ...e4, isUnauthorized: true, passwordRequired: true })) : ("loggedOut" === M2 && J(`/signin?redirect_to=${encodeURIComponent(window.location.href)}`), void e_((e4) => ({ ...e4, isUnauthorized: true, passwordRequired: false })));
      if ("aurora" === (0, f.J)(t2.contentType)) return void Z(`/aurora/${e3.id}`);
      if (t2.contentType === u.xF.Html && (eo || !O2)) return void ec(true);
      let i2 = L2.cannot("edit", t2);
      if (e3 && i2 && (e3.archived || null === e3.currentSnapshotId)) return void e_((e4) => ({ ...e4, isUnauthorized: true }));
      let a2 = e3.docGenerateInput?.status === "streaming";
      e_((e4) => false === e4.isUnauthorized ? e4 : { ...e4, passwordRequired: false, isStreaming: a2, isUnauthorized: false }), V2.current?.id !== t2.id && (V2.current = t2), Y((0, h.L)({ file: t2 })), Y((0, h.k)({ currentPage: e3 })), eu && (0, k.c)({ docId: eu, userId: F2?.id });
    }, [L2, ev, eq, ey, eu, ej, O2, eo, N2, M2, J, Y, Z, F2]), (0, c.useEffect)(() => () => {
      Y((0, E.X)()), Y((0, h.t)());
    }, [Y]), (0, c.useEffect)(() => {
      if (!R2 || !ee || !eu || ee.id !== eu || (0, I.A)(window.location.pathname)) return;
      let e3 = `${ee.title ? `${(0, l.slugify)(ee.title)}-` : ""}${ee.id}`;
      ea !== e3 && (0, q.K)({ pathname: `${ei}/${e3}${es || ""}`, emitChange: false });
    }, [R2, ee, eu, ea, ei, es]), (0, g.fI)({ variables: { id: et?.id }, skip: et?.id === void 0, onData: ({ data: e3, client: t2 }) => {
      let i2 = e3.data?.file?.file;
      if (i2) {
        Y((0, h.L)({ file: i2 }));
        let e4 = V2.current;
        V2.current = i2, (0, v.q)(e4, i2, { reloadForClassic: B2 }) && X.f.reload();
      }
      t2.refetchQueries({ include: ["GetFileAccessRequests"] });
    }, onError: (e3) => {
      e3.graphQLErrors.some((e4) => e4.extensions?.code === "file_access_lost") && (Q ? X.f.reload() : e_((e4) => ({ ...e4, isUnauthorized: true })));
    } });
    let ez = (et?.pages ?? []).map((e3) => e3.id).sort().join("|");
    (0, c.useEffect)(() => {
      eg && et && el(et);
    }, [eg, ez, el]), (0, z.f)();
    let eS = ev?.currentPage?.page?.id === ef.docId ? ev?.currentPage?.slackEmbedViewerId : void 0, eI = (0, c.useMemo)(() => ({ ...ef, slackEmbedViewerId: eS }), [ef, eS]);
    return ef.docId ? em ? (0, t.jsx)(a.V, { h: "100vh", children: eo ? (0, t.jsx)(o.O, { id: "zvBF1L" }) : (0, t.jsxs)(n.f, { spacing: 4, children: [(0, t.jsx)(s.f, { children: (0, t.jsx)(o.O, { id: "KDr8y8" }) }), (0, t.jsx)(i.f, { onClick: () => X.f.reload(), children: (0, t.jsx)(o.O, { id: "YVkc4G" }) })] }) }) : eo && void 0 === ef.isUnauthorized ? (0, t.jsx)(t.Fragment, {}) : (0, t.jsxs)(T.A.Provider, { value: eI, children: [e2, (0, t.jsx)(U, { ...eb })] }) : (0, t.jsx)(t.Fragment, {});
  };
  e.s(["R", 0, V, "K", 0, function(e2) {
    return (0, c.memo)((i2) => (0, t.jsx)(V, { children: (0, t.jsx)(e2, { ...i2 }) }));
  }], 910287);
}, 628583, (e) => {
  e.q("/_next/static/immutable/media/CustomCursorPointer.1p_6dhzoflfdp.svg");
}, 975952, (e) => {
  "use strict";
  var t = e.i(191788);
  e.i(144786);
  var i = e.i(849187), a = e.i(418755), s = e.i(85547), r = e.i(551880), n = e.i(236), l = e.i(650292);
  let o = "disable-card-size-animations", m = () => {
    let e2 = (0, i.S)("autoZoomToFit"), s2 = (0, a.g)(r.f);
    return (0, t.useEffect)(() => {
      s2 || p();
    }, [s2]), s2 ?? e2;
  }, c = () => new Promise((e2) => requestAnimationFrame(() => requestAnimationFrame(() => e2()))), d = async () => {
    let e2 = document.documentElement.clientHeight, t2 = document.querySelector('[data-animate-value="presentCurrent"][data-card-scroll-element]');
    if (!t2 || t2.querySelector(".gml-card")) return;
    let i2 = await g(t2, e2);
    (0, a.R)().dispatch((0, r.Se)({ zoomLevel: i2 }));
  }, u = async (e2) => {
    let t2 = e2.querySelector(".card-body");
    if (!t2) return;
    let i2 = window.getComputedStyle(e2), a2 = (parseFloat(i2.paddingLeft) || 0) + (parseFloat(i2.paddingRight) || 0), s2 = (parseFloat(i2.paddingTop) || 0) + (parseFloat(i2.paddingBottom) || 0), r2 = e2.clientWidth - a2, n2 = e2.clientHeight - s2, l2 = t2.scrollHeight;
    if (n2 <= 0 || l2 <= 0 || l2 <= n2) {
      t2.style.zoom = "", t2.style.minHeight = "", t2.style.minWidth = "";
      return;
    }
    let o2 = n2 / l2 * 0.99;
    for (let e3 = 0; e3 < 8; e3++) {
      t2.style.zoom = `${o2}`, t2.style.minWidth = `${r2 / o2}px`, t2.style.minHeight = `${n2 / o2}px`, await c();
      let e4 = t2.scrollHeight * o2;
      if (e4 <= n2 + 1) break;
      o2 *= n2 / e4 * 0.99;
    }
  }, g = async (e2, t2) => {
    let i2 = l.r ? 0.5 : s.S;
    if (l.G) {
      let t3 = e2.querySelector(".card-body");
      t3?.style.removeProperty("zoom"), t3?.style.removeProperty("min-height"), t3?.style.removeProperty("min-width");
    }
    let a2 = (0, n.f)(e2);
    if (e2.style.setProperty("--zoom-level", "1"), l.r && await c(), e2.scrollHeight <= t2) return a2(), 1;
    let r2 = 1, o2 = performance.now(), m2 = i2, d2 = 1;
    for (let i3 = 0; i3 < 8 && !(d2 - m2 < 0.02) && !(!l.r && i3 > 0 && performance.now() - o2 >= 10); i3++) {
      let i4 = (m2 + d2) / 2;
      e2.style.setProperty("--zoom-level", i4.toString()), l.r && await c(), e2.scrollHeight <= t2 ? m2 = i4 : d2 = i4;
    }
    r2 = m2;
    let g2 = l.G ? e2.querySelector(".card-body") : null, p2 = false;
    if (g2) {
      let i3, a3, s2;
      e2.style.setProperty("--zoom-level", r2.toString()), await c(), e2.scrollHeight > t2 && (a3 = (parseFloat((i3 = window.getComputedStyle(e2)).paddingLeft) || 0) + (parseFloat(i3.paddingRight) || 0), !((s2 = e2.clientWidth - a3) <= 0) && g2.getBoundingClientRect().width >= 0.99 * s2) && (p2 = true, r2 = 1);
    }
    return a2(), e2.style.setProperty("--zoom-level", r2.toString()), p2 && (await c(), await u(e2)), !l.r && r2 <= i2 && e2.scrollHeight > t2 && (r2 = 0.833, e2.style.setProperty("--zoom-level", r2.toString())), r2;
  }, p = () => {
    document.querySelectorAll("[data-card-scroll-element]").forEach((e2) => {
      e2.style.removeProperty("--zoom-level");
    });
  };
  e.s(["H", 0, o, "k", 0, m, "x", 0, () => {
    let e2 = (0, a.g)(r.US), i2 = (0, t.useRef)(void 0), n2 = m(), c2 = !l.r && n2;
    (0, t.useEffect)(() => {
      let t2 = !i2.current;
      i2.current = e2, e2 && c2 && (document.body.classList.add(o), d(), requestAnimationFrame(() => {
        document.body.classList.remove(o);
      }), t2 && setTimeout(() => {
        document.body.classList.add(o), d(), requestAnimationFrame(() => {
          document.body.classList.remove(o);
        });
      }, s.A));
    }, [e2, c2]), (0, t.useEffect)(() => () => {
      p();
    }, []);
  }, "e", 0, d]);
}]);
