;
!(function() {
  try {
    var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof global ? global : "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
    n && ((e._debugIds || (e._debugIds = {}))[n] = "5ff483ad-9240-06cf-5a28-8c8cdedf669b");
  } catch (e2) {
  }
})();
(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 789255, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(555145), s = e.i(918228), a = e.i(887527), l = e.i(892194), n = e.i(550530), o = e.i(524473), d = e.i(541075), c = e.i(358280), u = e.i(408122), f = e.i(191788);
  e.i(144786);
  var h = e.i(849187), p = e.i(312086), x = e.i(383700), g = e.i(486470), m = e.i(620020), j = e.i(745725), b = e.i(305524), v = e.i(676314), y = e.i(418755), C = e.i(35585);
  let w = ["image/*"];
  e.s(["f", 0, ({ uploadedUrls: e2, onUploaded: S, onRemoved: k, onUploadingChange: O, isDisabled: _ = false, pasteTargetRef: E }) => {
    let D = (0, h.S)("exportFeedbackScreenshots"), { pending: I, isUploading: R, isFull: T, canUpload: W, addFiles: A, abandonPending: L, removeUploaded: X } = (({ uploadedUrls: e3, onUploaded: i2, onRemoved: t2, pasteTargetRef: r2 }) => {
      let s2 = (0, m.f)(), a2 = (0, y.g)(C.m), [l2, n2] = (0, f.useState)([]), o2 = (0, f.useRef)([]), d2 = (0, f.useCallback)((e4) => {
        o2.current = e4, n2(e4);
      }, []), c2 = (0, f.useRef)(/* @__PURE__ */ new Map()), h2 = (0, f.useRef)(/* @__PURE__ */ new Set()), p2 = (0, f.useRef)(/* @__PURE__ */ new Map()), x2 = (0, f.useCallback)((e4, i3, { cancelUpload: t3 = true } = {}) => {
        if (h2.current.has(e4)) return false;
        h2.current.add(e4);
        let r3 = c2.current.get(e4);
        return r3 && clearTimeout(r3), c2.current.delete(e4), t3 && p2.current.get(e4)?.cancel(), p2.current.delete(e4), URL.revokeObjectURL(i3), d2(o2.current.filter((i4) => i4.id !== e4)), true;
      }, [d2]), g2 = (0, f.useCallback)((e4) => {
        let i3 = o2.current.find((i4) => i4.id === e4);
        i3 && x2(e4, i3.previewUrl);
      }, [x2]);
      (0, f.useEffect)(() => {
        let e4 = c2.current, i3 = p2.current;
        return () => {
          o2.current.forEach((e5) => URL.revokeObjectURL(e5.previewUrl)), e4.forEach((e5) => clearTimeout(e5)), e4.clear(), i3.forEach((e5) => e5.cancel()), i3.clear();
        };
      }, []);
      let S2 = (0, f.useCallback)((e4) => {
        s2({ id: "feedback-screenshot-error", title: u.X._({ id: "n7HGQX" }), description: e4, status: "error", position: "top", duration: 5e3, isClosable: true });
      }, [s2]), k2 = (0, f.useCallback)((t3) => {
        if (!a2) return;
        let r3 = [];
        for (let e4 of Array.from(t3)) {
          if (!e4.type.startsWith("image/")) {
            S2(u.X._({ id: "wLX-ix" }));
            continue;
          }
          if (e4.size > 10485760) {
            S2(u.X._({ id: "hr_xI2", values: { MAX_SCREENSHOT_MB: 10 } }));
            continue;
          }
          r3.push(e4);
        }
        let s3 = 3 - e3.length - o2.current.length;
        r3.length > s3 && S2(u.X._({ id: "9E671S", values: { MAX_SCREENSHOTS: 3 } }));
        let l3 = r3.slice(0, Math.max(s3, 0)).map((e4) => ({ file: e4, id: (0, j.t)(10), previewUrl: URL.createObjectURL(e4) }));
        0 !== l3.length && (d2([...o2.current, ...l3.map(({ id: e4, previewUrl: i3 }) => ({ id: e4, previewUrl: i3 }))]), l3.forEach(({ file: e4, id: t4, previewUrl: r4 }) => {
          c2.current.set(t4, setTimeout(() => {
            x2(t4, r4) && S2(u.X._({ id: "fuwKpE" }));
          }, 12e4));
          let s4 = (0, b.uploadFile)(e4, a2, { onUploadComplete: (e5) => {
            x2(t4, r4, { cancelUpload: false }) && i2(e5.src);
          }, onUploadFailed: () => {
            x2(t4, r4) && S2(u.X._({ id: "fuwKpE" }));
          } });
          s4 && p2.current.set(t4, s4);
        }));
      }, [a2, e3.length, S2, i2, d2, x2]), { uploadPastedFiles: O2 } = (0, v.f)({ uploadFiles: k2, acceptedMimeTypes: w });
      return (0, f.useEffect)(() => {
        let e4 = r2?.current;
        if (!e4) return;
        let i3 = (e5) => {
          O2(e5.clipboardData) && e5.preventDefault();
        };
        return e4.addEventListener("paste", i3), () => e4.removeEventListener("paste", i3);
      }, [r2, O2]), { pending: l2, isUploading: l2.length > 0, isFull: e3.length + l2.length >= 3, canUpload: !!a2, addFiles: k2, abandonPending: g2, removeUploaded: t2 };
    })({ uploadedUrls: e2, onUploaded: S, onRemoved: k, pasteTargetRef: D && !_ ? E : void 0 });
    (0, f.useEffect)(() => {
      O?.(R);
    }, [R, O]);
    let [M, F] = (0, f.useState)(false), z = (0, l.W)("gray.200", "gray.700"), U = (0, l.W)("gray.300", "elevation.6"), P = (0, l.W)("blue.400", "blue.300"), B = (0, l.W)("blue.50", "blue.900"), H = (0, l.W)("gray.500", "titanium.300"), { inputElement: G, onClick: K } = (0, p.f)({ handleFilesCallback: A, multiple: true, accept: w.join(",") }), N = (0, g.f)({ uploadFiles: A, acceptedMimeTypes: w, onDragStateChange: F });
    if (!D || !W) return null;
    let Q = e2.length > 0 || I.length > 0;
    return (0, i.jsxs)(s.f, { spacing: 2, w: "100%", children: [(0, i.jsx)(a.f, { fontSize: "sm", fontWeight: "medium", children: (0, i.jsx)(c.O, { id: "VHaRE3" }) }), G, Q && (0, i.jsxs)(n.b, { spacing: 2, children: [e2.map((e3) => (0, i.jsx)(n.Z, { children: (0, i.jsx)(x.f, { src: e3, alt: u.X._({ id: "zZIINu" }), boxSize: 14, borderColor: z, isDisabled: _, onRemove: () => X(e3) }) }, e3)), I.map((e3) => (0, i.jsx)(n.Z, { children: (0, i.jsx)(x.f, { src: e3.previewUrl, boxSize: 14, borderColor: z, isLoading: true, onRemove: () => L(e3.id) }) }, e3.id))] }), !T && (0, i.jsxs)(r.f, { justify: "center", spacing: 2, h: 14, px: 3, borderWidth: "1px", borderStyle: "dashed", borderColor: M ? P : U, borderRadius: "md", bg: M ? B : "transparent", cursor: _ ? "not-allowed" : "pointer", opacity: _ ? 0.6 : 1, transition: "all 0.15s ease", _hover: _ ? void 0 : { borderColor: P }, onClick: _ ? void 0 : K, ..._ ? {} : N, children: [(0, i.jsx)(t.f, { color: H, fontSize: "sm", children: (0, i.jsx)(d.f, { icon: o.lA }) }), (0, i.jsx)(a.f, { fontSize: "xs", color: H, textAlign: "center", children: (0, i.jsx)(c.O, { id: "l4Qy1i", values: { MAX_SCREENSHOTS: 3 } }) })] })] });
  }], 789255);
}, 902362, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(147349), r = e.i(524473), s = e.i(575084), a = e.i(541075);
  e.s(["f", 0, ({ isMainPage: e2 = false, isLoading: l = false, isSelected: n = false }) => {
    let o = n ? s.vB : r.vB, d = n ? s.Ar : r.As;
    return l ? (0, i.jsx)(t.f, { size: "xs" }) : e2 ? (0, i.jsx)(a.f, { icon: d, fixedWidth: true }) : (0, i.jsx)(a.f, { icon: o, fixedWidth: true });
  }]);
}, 516188, 48474, (e) => {
  "use strict";
  var i = e.i(182535), t = e.i(191788), r = e.i(176130);
  e.i(185340);
  var s = e.i(727961);
  e.s(["f", 0, ({ editorCtx: e2, page: a2, useFileWording: l }) => {
    let [n] = ((e3) => {
      let [i2, { loading: r2 }] = (0, s.$h)({ nextFetchPolicy: "network-only" }), a3 = e3?.docId, l2 = e3?.editor;
      return [(0, t.useCallback)(async (e4) => {
        if (e4 === a3 && l2) return { fromEditor: true, content: l2.getJSON().content?.[0] };
        let t2 = await i2({ variables: { id: e4 } });
        return { fromEditor: false, content: t2.data?.doc?.currentSnapshot?.content?.default };
      }, [a3, l2, i2]), { loading: r2 }];
    })(e2), o = a2?.id;
    return (0, t.useCallback)(async () => {
      let e3 = async () => {
        if (!o) return void console.error("Tried to compute title without page");
        let { content: e4 } = await n(o);
        if (!e4) return;
        let t3 = (0, i.findNodeByType)(e4, ["card"]);
        if (t3) return (0, i.getCardTitle)(t3);
      }, t2 = await e3();
      return l ? (0, r.J)(t2) : (0, r.x)(t2);
    }, [n, o, l]);
  }], 516188);
  var a = e.i(408122);
  e.s(["f", 0, (e2) => ({ id: e2, title: a.X._({ id: "edWbV6" }), status: "success", duration: 2e3, position: "top" })], 48474);
}, 103492, 379575, (e) => {
  "use strict";
  var i = e.i(620020), t = e.i(408122), r = e.i(191788);
  e.i(185340);
  var s = e.i(727961), a = e.i(48142);
  e.s(["f", 0, () => {
    let [e2, l2] = (0, s.al)(), n = (0, i.f)();
    return [(0, r.useCallback)(async (i2, r2, s2) => {
      if (r2.trim() === i2.title && void 0 === s2) return;
      let l3 = !r2.trim(), o = (0, a.g)(i2), d = i2.pages.find((e3) => e3.id === i2.mainPageId), c = (0, a.m)(l3 && !o ? d?.title ?? "" : r2), u = o || (s2 ?? !l3);
      return e2({ variables: { id: i2.id, title: c, titleEdited: u }, optimisticResponse: { updateFile: { __typename: "File", id: i2.id, title: c, titleEdited: u } } }).catch((e3) => {
        let i3 = e3 instanceof Error && e3.message;
        n({ title: i3 ? t.X._({ id: "Ty2_Ny", values: { errMessage: i3 } }) : t.X._({ id: "cxcrLk" }), position: "top", status: "error", isClosable: true });
      });
    }, [e2, n]), l2];
  }], 103492);
  var l = e.i(98926);
  e.s(["f", 0, (e2) => {
    let [n, o] = (0, s.xV)(), d = (0, i.f)(), c = (0, l.f)();
    return [(0, r.useCallback)(async (i2, r2, s2) => {
      if (r2.trim() === i2.title && void 0 === s2) return;
      let l2 = !r2.trim(), o2 = (0, a.m)(l2 ? await e2() : r2), u = s2 ?? !l2, f = !!i2.pathEdited, h = f ? i2.path : (0, a.y)(o2);
      return c.cache.modify({ id: c.cache.identify({ __typename: "Doc", id: i2.id }), fields: { title: () => o2, titleEdited: () => u, path: () => h ?? null } }), n({ variables: { id: i2.id, title: o2, titleEdited: u }, optimisticResponse: { updatePage: { __typename: "Page", id: i2.id, title: o2, titleEdited: u, path: h, pathEdited: f, updatedTime: (/* @__PURE__ */ new Date()).toISOString() } } }).catch((e3) => {
        let i3 = e3 instanceof Error && e3.message;
        d({ title: i3 ? t.X._({ id: "Ty2_Ny", values: { errMessage: i3 } }) : t.X._({ id: "cxcrLk" }), position: "top", status: "error", isClosable: true });
      });
    }, [n, d, e2, c.cache]), o];
  }], 379575);
}, 749796, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(156518), r = e.i(809701), s = e.i(892194), a = e.i(524473), l = e.i(541075);
  let n = { sm: "12px", md: "14px", lg: "16px" }, o = () => ({ bg: (0, s.W)("blackAlpha.50", "whiteAlpha.200"), hoverBg: (0, s.W)("blackAlpha.200", "whiteAlpha.300"), color: (0, s.W)("blackAlpha.800", "whiteAlpha.900") });
  e.s(["t", 0, n, "o", 0, ({ name: e2, size: s2 = "sm", onClick: d }) => {
    let { bg: c, hoverBg: u, color: f } = o();
    return (0, i.jsx)(r.f, { label: e2, fontSize: "xs", placement: "top", openDelay: 400, children: (0, i.jsxs)(t.E, { ...d ? { as: "button", onClick: d } : {}, size: s2, maxW: "100%", minW: 0, bg: c, color: f, cursor: d ? "pointer" : void 0, _hover: d ? { bg: u } : void 0, verticalAlign: "-0.15em", children: [(0, i.jsx)(t.l, { boxSize: n[s2], as: l.f, icon: a.Aq, "aria-hidden": true }), (0, i.jsx)(t.w, { isTruncated: true, minW: 0, maxW: "24em", children: e2 })] }) });
  }, "v", 0, o]);
}, 588882, 675134, 165859, 422360, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(969641), r = e.i(349904), s = e.i(555145), a = e.i(775493), l = e.i(704077), n = e.i(112010), o = e.i(588183), d = e.i(75495), c = e.i(575329), u = e.i(751827), f = e.i(147349), h = e.i(918228), p = e.i(887527), x = e.i(892194), g = e.i(358280), m = e.i(437994), j = e.i(191788), b = e.i(996651), v = e.i(865639), y = e.i(408122), C = e.i(162690), w = e.i(47061);
  let S = (e2) => {
    let i2 = e2.trim();
    return i2.length > 0 && i2.length <= w.f;
  }, k = ({ value: e2, onChange: t2, isDisabled: r2 }) => {
    let a2 = (0, j.useRef)(null);
    return (0, j.useEffect)(() => {
      a2.current?.focus();
    }, []), (0, i.jsxs)(b.K, { children: [(0, i.jsx)(s.f, { justify: "flex-end", mb: 1, children: (0, i.jsx)(C.f, { length: e2.length, maxLength: w.f }) }), (0, i.jsx)(v.f, { ref: a2, "aria-label": y.X._({ id: "cqQyPB" }), value: e2, maxLength: w.f, onChange: (e3) => t2(e3.target.value), placeholder: y.X._({ id: "cqQyPB" }), isDisabled: r2, "data-testid": "create-folder-name-input" }), (0, i.jsx)(b.v, { children: (0, i.jsx)(g.O, { id: "L7uv0Y" }) })] });
  };
  e.s(["X", 0, k, "H", 0, S], 675134);
  var O = e.i(191019), _ = e.i(428683), E = e.i(335799), D = e.i(965837), I = e.i(774314), R = e.i(524473), T = e.i(541075);
  e.i(828525);
  var W = e.i(896620), A = e.i(418588), L = e.i(188407);
  let X = [{ name: "eventListeners", options: { scroll: false } }], M = ({ name: e2, disabledReason: t2, isSelected: r2, onSelect: a2, testId: l2 }) => {
    let n2 = (0, x.W)("gray.100", "whiteAlpha.100"), o2 = (0, x.W)("sky.50", "whiteAlpha.200"), d2 = (0, x.W)("sky.400", "sky.300"), c2 = (0, x.W)("gray.500", "gray.400"), u2 = void 0 !== t2;
    return (0, i.jsx)(W.f, { label: u2 ? t2 : e2, placement: "top", openDelay: 500, modifiers: X, allowMobileTouch: u2, children: (0, i.jsxs)(s.f, { as: "button", type: "button", width: "full", minH: 10, textAlign: "start", spacing: 2, px: 3, py: 1.5, borderRadius: "md", borderWidth: "1px", borderColor: r2 ? d2 : "transparent", bg: r2 ? o2 : void 0, cursor: u2 ? "not-allowed" : "pointer", opacity: u2 ? 0.5 : 1, _hover: r2 || u2 ? void 0 : { bg: n2 }, onClick: u2 ? void 0 : a2, "aria-disabled": u2, "aria-pressed": r2, "data-testid": l2, children: [(0, i.jsx)(_.f, { color: c2, fontSize: "sm", flexShrink: 0, children: (0, i.jsx)(T.f, { icon: R.Aq, fixedWidth: true }) }), (0, i.jsx)(p.f, { fontSize: "sm", noOfLines: 1, children: e2 })] }) });
  }, F = ({ query: e2, onQueryChange: r2, isBusy: s2, isNewFolderDisabled: a2, isMoveDisabled: u2, onNewFolder: f2, onClose: p2, onMove: x2, description: m2, children: j2 }) => {
    let b2 = (0, L.Z)({ base: "md", md: "sm" }), { GammaTooltipHiderContext: C2, hideTooltips: w2 } = (0, A.r)();
    return (0, i.jsxs)(o.f, { children: [(0, i.jsx)(c.f, { children: (0, i.jsx)(g.O, { id: "mcfB2A" }) }), (0, i.jsx)(n.f, { isDisabled: s2 }), (0, i.jsx)(l.f, { children: (0, i.jsxs)(h.f, { spacing: 3, children: [m2, (0, i.jsxs)(D.H, { size: b2, children: [(0, i.jsx)(I.K, { pointerEvents: "none", children: (0, i.jsx)(T.f, { icon: R.CL }) }), (0, i.jsx)(v.f, { value: e2, onChange: (e3) => r2(e3.target.value), "aria-label": y.X._({ id: "VbM4Sv" }), placeholder: y.X._({ id: "vZ1XOD" }), borderRadius: "md", "data-testid": "move-to-folder-search-input" })] }), (0, i.jsx)(_.f, { maxH: "min(60vh, 27rem)", overflowY: "auto", onScroll: w2, children: (0, i.jsx)(C2, { children: j2 }) })] }) }), (0, i.jsxs)(d.f, { justifyContent: "space-between", children: [(0, i.jsx)(t.f, { variant: "ghost", isDisabled: s2 || a2, onClick: f2, "data-testid": "move-to-folder-new-folder", children: (0, i.jsx)(g.O, { id: "96G6Re" }) }), (0, i.jsxs)(E.f, { spacing: 2, children: [(0, i.jsx)(t.f, { variant: "ghost", isDisabled: s2, onClick: p2, children: (0, i.jsx)(g.O, { id: "dEgA5A" }) }), (0, i.jsx)(t.f, { variant: "solid", isDisabled: u2, isLoading: s2, onClick: x2, "data-testid": "move-to-folder-submit", children: (0, i.jsx)(g.O, { id: "QWdKwH" }) })] })] })] });
  };
  e.s(["K", 0, F, "v", 0, M], 165859);
  var z = e.i(620020);
  e.i(185340);
  var U = e.i(727961);
  e.i(734710);
  var P = e.i(78387), B = e.i(468738);
  let H = () => {
    let e2 = (0, z.f)(), i2 = (0, B.T)(), [t2, { loading: r2 }] = (0, U.CT)({ refetchQueries: ["GetFolders"], awaitRefetchQueries: true });
    return { createFolder: async ({ workspaceId: r3, name: s2 }) => {
      let a2;
      try {
        let { data: e3 } = await t2({ variables: { input: { name: s2, workspaceId: r3 } } });
        a2 = e3?.createFolder;
      } catch {
      }
      return a2 ? (i2?.track(P.o.FOLDERS_FOLDER_CREATED, { folderId: a2.id, workspaceId: r3 }), a2) : (e2({ title: y.X._({ id: "DsZcz2" }), status: "error", duration: 3e3, position: "top" }), null);
    }, isCreating: r2 };
  };
  e.s(["f", 0, H], 422360);
  var G = e.i(331432), K = e.i(222655), N = e.i(818888);
  e.s(["f", 0, ({ files: e2, fileTitle: b2, workspaceId: v2, isOpen: y2, onClose: C2, onMoved: w2, finalFocusRef: _2 }) => {
    let { overlayProps: E2, contentProps: D2 } = (0, N.H)(), [I2, R2] = (0, j.useState)(""), [T2, W2] = (0, j.useState)(null), [A2, L2] = (0, j.useState)(false), [X2, z2] = (0, j.useState)(""), [U2, P2] = (0, j.useState)(false), [B2, Q] = (0, j.useState)(false), { pinnedFolders: V, recentFolders: Z, allFolders: q, isFoldersLoading: $ } = (0, G.f)({ workspaceId: v2, resourceType: null }), J = (0, m.default)([...V, ...Z, ...q], "id"), { moveFilesToFolder: Y, isMoving: ee } = (0, K.P)(), { createFolder: ei, isCreating: et } = H(), { canMoveChangeAccess: er } = (0, K.D)(), es = (0, x.W)("gray.500", "gray.400"), ea = I2.trim(), el = "" !== ea, en = (0, j.useRef)(false);
    (0, j.useEffect)(() => (en.current = !y2, () => {
      en.current = true;
    }), [y2]);
    let eo = J.filter((e3) => e3.name.toLowerCase().includes(ea.toLowerCase())), ed = eo.find((e3) => e3.id === T2), ec = A2 ? S(X2) : null != ed, eu = () => {
      L2(false);
    }, ef = async () => {
      if (!v2 || !ec) return;
      let i2 = A2 ? await ei({ workspaceId: v2, name: X2.trim() }) : ed;
      if (!i2) return void P2(false);
      if (!await Y({ workspaceId: v2, fileIds: e2.map((e3) => e3.id), folder: i2 })) {
        P2(false), A2 && (eu(), R2(""), W2(i2.id));
        return;
      }
      w2?.(), C2();
    }, eh = async () => {
      if (!v2 || !ec) return;
      Q(true);
      let i2 = await er({ files: e2, folderId: A2 ? void 0 : ed?.id });
      en.current || (Q(false), i2 ? P2(true) : await ef());
    }, ep = B2 || et || ee;
    return (0, i.jsxs)(a.n, { isOpen: y2, onClose: C2, finalFocusRef: _2, closeOnEsc: !ep, closeOnOverlayClick: !ep, isCentered: true, children: [(0, i.jsx)(u.f, { ...E2 }), U2 ? (0, i.jsx)(O.f, { fileCount: e2.length, fileTitle: b2, isLeavingFolder: e2.some((e3) => e3.hasFolder), isMoving: et || ee, onCancel: C2, onConfirm: ef }) : A2 ? (0, i.jsxs)(o.f, { as: "form", onSubmit: (e3) => {
      e3.preventDefault(), eh();
    }, ...D2, children: [(0, i.jsx)(c.f, { children: (0, i.jsx)(g.O, { id: "96G6Re" }) }), (0, i.jsx)(n.f, { isDisabled: ep }), (0, i.jsx)(l.f, { children: (0, i.jsx)(k, { value: X2, onChange: z2, isDisabled: ep }) }), (0, i.jsxs)(d.f, { justifyContent: "space-between", children: [(0, i.jsx)(t.f, { variant: "ghost", isDisabled: ep, onClick: eu, "data-testid": "move-to-folder-back", children: (0, i.jsx)(g.O, { id: "iH8pgl" }) }), (0, i.jsxs)(s.f, { spacing: 2, children: [(0, i.jsx)(t.f, { variant: "ghost", isDisabled: ep, onClick: C2, children: (0, i.jsx)(g.O, { id: "dEgA5A" }) }), (0, i.jsx)(t.f, { type: "submit", variant: "solid", isDisabled: !ec, isLoading: ep, "data-testid": "move-to-folder-submit", children: (0, i.jsx)(g.O, { id: "m6TNKK" }) })] })] })] }) : (0, i.jsx)(F, { query: I2, onQueryChange: R2, isBusy: ep, isNewFolderDisabled: !v2, isMoveDisabled: !ec, onNewFolder: () => {
      L2(true), z2("");
    }, onClose: C2, onMove: eh, children: $ && 0 === J.length ? (0, i.jsx)(r.V, { py: 6, children: (0, i.jsx)(f.f, { size: "sm" }) }) : 0 === eo.length ? (0, i.jsx)(r.V, { py: 6, children: (0, i.jsx)(p.f, { fontSize: "sm", color: es, children: el ? (0, i.jsx)(g.O, { id: "Pc6MJr" }) : (0, i.jsx)(g.O, { id: "KJ9urA" }) }) }) : (0, i.jsx)(h.f, { spacing: 1, children: eo.map((t2) => (0, i.jsx)(M, { name: t2.name, testId: `move-to-folder-row-${t2.id}`, disabledReason: (0, K.A)({ files: e2, fileTitle: b2, canManageFile: true, folder: t2 }), isSelected: t2.id === T2, onSelect: () => {
      B2 || W2(t2.id);
    } }, t2.id)) }) })] });
  }], 588882);
}, 261234, (e) => {
  "use strict";
  var i = e.i(609614);
  e.s(["h", 0, (e2, t = false) => e2?.trim() || (t ? "" : i.F), "W", 0, (e2, i2 = false) => i2 ? e2 || "Untitled" : e2 ? `${e2} | Gamma` : "Gamma"]);
}, 962835, (e) => {
  "use strict";
  e.s(["f", 0, "/media/images"]);
}, 812056, 187150, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(227909), r = e.i(29215), s = e.i(969641), a = e.i(996651), l = e.i(579650), n = e.i(843946), o = e.i(555145), d = e.i(865639), c = e.i(965837), u = e.i(81167), f = e.i(774314), h = e.i(864860), p = e.i(892194);
  e.i(828525);
  var x = e.i(315261), g = e.i(358280);
  let m = (e2) => e2 >= "0" && e2 <= "9" || e2 >= "A" && e2 <= "Z", j = (e2) => "string" == typeof e2 && e2.length > 0 && e2.length <= 10 && [...e2].every(m);
  e.s(["H", 0, ({ gtmContainerId: e2, setGtmContainerId: b2 }) => {
    let v2 = (0, p.W)("green.600", "green.300"), y = j(e2), C = !!e2 && !y;
    return (0, i.jsxs)(a.K, { isInvalid: C, children: [(0, i.jsx)(o.f, { justifyContent: "center", children: (0, i.jsxs)(n.f, { display: "flex", flex: "1", me: "0", children: [(0, i.jsx)(g.O, { id: "d4WWfP" }), (0, i.jsx)(x.f, { ms: 2, label: (0, i.jsx)(g.O, { id: "gmEwbH" }) }), (0, i.jsx)(h.f, {}), (0, i.jsx)(s.f, { "aria-label": "Learn more about Google Tag Manager", as: "a", variant: "link", href: "https://support.google.com/tagmanager/answer/6103696?hl=en", target: "_blank", size: "sm", rightIcon: (0, i.jsx)(r.f, {}), colorScheme: "gray", children: (0, i.jsx)(g.O, { id: "zwWKhA" }) })] }) }), (0, i.jsxs)(c.H, { children: [(0, i.jsx)(u.u, { pe: 3, children: "GTM -" }), (0, i.jsx)(d.f, { placeholder: "XXXXXX", value: e2 || "", onChange: (e3) => {
      b2([...e3.currentTarget.value.toUpperCase()].filter(m).join("").slice(0, 10));
    } }), y && (0, i.jsx)(f.w, { pointerEvents: "none", color: v2, "data-testid": "gtm-container-id-accepted", children: (0, i.jsx)(t.f, { "aria-label": "Google Tag Manager ID accepted" }) })] }), (0, i.jsx)(l.f, { children: (0, i.jsx)(g.O, { id: "1LVY2b" }) })] });
  }, "_", 0, j], 812056);
  let b = (e2) => e2 >= "0" && e2 <= "9", v = (e2) => "string" == typeof e2 && e2.length > 0 && e2.length <= 20 && [...e2].every(b);
  e.s(["$", 0, ({ pixelId: e2, setPixelId: u2 }) => {
    let m2 = (0, p.W)("green.600", "green.300"), j2 = v(e2), y = !!e2 && !j2;
    return (0, i.jsxs)(a.K, { isInvalid: y, children: [(0, i.jsx)(o.f, { justifyContent: "center", children: (0, i.jsxs)(n.f, { display: "flex", flex: "1", me: "0", children: [(0, i.jsx)(g.O, { id: "163jQp" }), (0, i.jsx)(x.f, { ms: 2, label: (0, i.jsx)(g.O, { id: "2ddQRA", components: { 0: (0, i.jsx)("span", { "aria-label": "arrow-right", role: "img" }) } }) }), (0, i.jsx)(h.f, {}), (0, i.jsx)(s.f, { "aria-label": "Learn more about the Meta Pixel", as: "a", variant: "link", href: "https://developers.facebook.com/docs/meta-pixel/get-started", target: "_blank", size: "sm", rightIcon: (0, i.jsx)(r.f, {}), colorScheme: "gray", children: (0, i.jsx)(g.O, { id: "zwWKhA" }) })] }) }), (0, i.jsxs)(c.H, { children: [(0, i.jsx)(d.f, { ps: 4, placeholder: "12345*****67890", value: e2 || "", onChange: (e3) => {
      u2([...e3.currentTarget.value].filter(b).join("").slice(0, 20));
    } }), j2 && (0, i.jsx)(f.w, { pointerEvents: "none", color: m2, "data-testid": "meta-pixel-id-accepted", children: (0, i.jsx)(t.f, { "aria-label": "Meta Pixel ID accepted" }) })] }), (0, i.jsx)(l.f, { children: (0, i.jsx)(g.O, { id: "3VBIeE" }) })] });
  }, "Q", 0, v], 187150);
}, 84760, (e) => {
  "use strict";
  var i = e.i(391398), t = e.i(428683), r = e.i(969641), s = e.i(24790), a = e.i(555145), l = e.i(887527), n = e.i(620020), o = e.i(524473), d = e.i(541075), c = e.i(358280), u = e.i(191788), f = e.i(727961), h = e.i(82050), p = e.i(418755);
  e.i(734710);
  var x = e.i(430378), g = e.i(78387), m = e.i(609589), j = e.i(349324), b = e.i(692594);
  let v = { title: (0, i.jsx)(c.O, { id: "DD5mqk" }), description: (0, i.jsx)(c.O, { id: "8BmWcz" }), status: "error", position: "top", isClosable: true };
  e.s(["f", 0, ({ doc: e2, site: y, path: C }) => {
    let w = (0, n.f)(), S = (0, p.t)(), k = (0, p.g)(j.m), O = (0, b.Q)(), [_] = (0, f.dV)(), [E] = (0, f.lN)(), [D, { loading: I }] = (0, f.JX)(), R = (0, p.g)(h.I)?.id, T = e2?.id, W = (0, m.A)({ site: y, path: (0, m.b)(C) }), A = y?.id, L = (0, u.useCallback)(async () => {
      if (T) {
        if (O) return void w(v);
        (0, j.G)(S)(true), await (0, m.W)(T), await E({ variables: { id: T }, refetchQueries: ["GetDoc", "GetSite"] }).then(() => {
          x.f?.track(g.o.SITE_DOC_PUBLISHED, { doc_id: T, site_id: A, workspace_id: y?.workspaceId, path: (0, m.b)(C) }), w({ render: function() {
            return (0, i.jsx)(t.f, { color: "white", p: 3, bg: "green.500", shadow: "md", borderRadius: "md", children: (0, i.jsxs)(a.f, { spacing: 4, children: [(0, i.jsx)(t.f, { children: (0, i.jsx)(d.f, { icon: o.BV }) }), (0, i.jsx)(l.f, { fontWeight: "semibold", children: (0, i.jsx)(c.O, { id: "V6Byuz" }) }), W && (0, i.jsx)(r.f, { variant: "plain", as: "a", target: "_blank", _hover: { textDecoration: "none", color: "trueblue.500" }, href: W, rightIcon: (0, i.jsx)(d.f, { icon: o.MR }), children: (0, i.jsx)(c.O, { id: "Zel0o2" }) }), (0, i.jsx)(s.f, { onClick: () => w.closeAll() })] }) });
          }, status: "success", position: "top", duration: 5e3, isClosable: true });
        }).catch((e3) => {
          w({ title: (0, i.jsx)(c.O, { id: "DD5mqk" }), status: "error", position: "top", isClosable: true }), console.error("Error publishing site:", e3.message);
        }).finally(() => {
          (0, j.G)(S)(false);
        });
      }
    }, [S, T, O, C, E, y?.workspaceId, A, w, W]);
    return { publishSite: (0, u.useCallback)(async () => {
      if (A) {
        if (O) return void w(v);
        (0, j.G)(S)(true), R && await (0, m.W)(R), await _({ variables: { id: A }, update: (e3, { data: i2 }) => {
          let t2 = i2?.publishSite;
          t2 && e3.batch({ update(e4) {
            e4.modify({ id: `FileSite:${t2.id}`, fields: { currentDeployment: () => t2.currentDeployment } }), (t2.files || []).flatMap((e5) => e5.pages || []).filter((e5) => null != e5).forEach((i3) => {
              e4.updateFragment({ id: `Page:${i3.id}`, fragment: f.E4, fragmentName: "MinimalPageFields" }, (e5) => e5 ? { ...e5, publishedTime: i3.publishedTime, publishedSnapshotId: i3.publishedSnapshotId, currentSnapshotId: i3.currentSnapshotId } : (console.log("%c Publish doc pageData is undefined or null", "color: red; font-size: 16px"), e5)), R === i3.id && e4.updateFragment({ id: `Doc:${i3.id}`, fragment: f.Uu, fragmentName: "PageFields" }, (e5) => e5 ? { ...e5, publishedTime: i3.publishedTime, publishedSnapshotId: i3.publishedSnapshotId, currentSnapshotId: i3.currentSnapshotId } : (console.log("%c Publish doc pageData is undefined or null", "color: red; font-size: 16px"), e5));
            });
          } });
        } }).then(() => {
          x.f?.track(g.o.SITE_PUBLISHED, { site_id: A, workspace_id: y?.workspaceId }), w({ render: function() {
            return (0, i.jsx)(t.f, { color: "white", p: 3, bg: "green.500", shadow: "md", borderRadius: "md", children: (0, i.jsxs)(a.f, { spacing: 4, children: [(0, i.jsx)(t.f, { children: (0, i.jsx)(d.f, { icon: o.BV }) }), (0, i.jsx)(l.f, { fontWeight: "semibold", children: (0, i.jsx)(c.O, { id: "V6Byuz" }) }), W && (0, i.jsx)(r.f, { variant: "plain", as: "a", target: "_blank", _hover: { textDecoration: "none", color: "trueblue.500" }, href: W, rightIcon: (0, i.jsx)(d.f, { icon: o.MR }), children: (0, i.jsx)(c.O, { id: "Zel0o2" }) }), (0, i.jsx)(s.f, { onClick: () => w.closeAll() })] }) });
          }, status: "success", position: "top", duration: 5e3, isClosable: true });
        }).catch((e3) => {
          w({ title: (0, i.jsx)(c.O, { id: "DD5mqk" }), description: (0, i.jsx)(c.O, { id: "R4PZ4k" }), status: "error", position: "top", isClosable: true }), console.error("Error publishing site:", e3.message);
        }).finally(() => {
          (0, j.G)(S)(false);
        });
      }
    }, [A, O, S, R, _, y?.workspaceId, w, W]), publishDoc: L, unpublishSite: (0, u.useCallback)(async () => {
      A && await D({ variables: { id: A }, refetchQueries: ["GetSite", "GetDoc"] }).then(() => {
        x.f?.track(g.o.SITE_PUBLISHED, { site_id: A, workspace_id: y?.workspaceId, unpublished: true }), w({ title: (0, i.jsx)(c.O, { id: "neG42I" }), description: (0, i.jsx)(c.O, { id: "h8NcUK" }), status: "info", position: "top", duration: 3e3, isClosable: true });
      }).catch((e3) => {
        w({ title: (0, i.jsx)(c.O, { id: "uMOlnl" }), description: (0, i.jsx)(c.O, { id: "K5U5H6" }), status: "error", position: "top", duration: 5e3, isClosable: true }), console.error("Error unpublishing site:", e3.message);
      });
    }, [A, D, y?.workspaceId, w]), isPublishing: k, isUnpublishing: I };
  }]);
}]);
