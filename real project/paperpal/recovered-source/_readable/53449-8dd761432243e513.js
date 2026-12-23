"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[53449], { 51292: (e, l, s) => {
  s.d(l, { W: () => a });
  var t = s(53239);
  function a(e2) {
    let { enabled: l2, onClickOutside: s2, ref: a2 } = e2;
    (0, t.useEffect)(() => {
      if (!l2) return;
      let e3 = (e4) => {
        a2.current && (a2.current.contains(e4.target) || s2());
      };
      return document.addEventListener("mousedown", e3), document.addEventListener("touchstart", e3), () => {
        document.removeEventListener("mousedown", e3), document.removeEventListener("touchstart", e3);
      };
    }, [l2, a2]);
  }
}, 53449: (e, l, s) => {
  s.r(l), s.d(l, { InviteCollaborationModal: () => R });
  var t = s(80263), a = s(78773), n = s(69939), i = s(73231), r = s(27232), c = s(78370), o = s(51850), d = s(51292), m = s(20417), u = s(89301), x = s(78407), h = s(11757), p = s(77651), g = s(65e3), f = s(16669), v = s(63864), j = s(48883), y = s(53239), b = s(44867), w = s(85753), N = s(7604), k = s(95761);
  let C = (e2) => {
    var l2, s2, n2, c2, h2;
    let { sendInvite: g2, isLoading: j2, documentId: C2, invitedEailLength: R2 } = e2, E2 = (0, y.useRef)(null), [L, S] = (0, y.useState)(false), { showToast: W } = (0, x._)(), _ = (0, a.useQueryClient)(), [D, A] = (0, y.useState)([]), { t: z } = (0, m.B)("tip-tap-web-editor-v3"), B = (e3) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e3), O = D.every(B), { register: M, handleSubmit: T, formState: { errors: F }, reset: V, setValue: $, getValues: Q, setError: Z, setFocus: U } = (0, N.mN)({ defaultValues: { email: "", accessType: "WRITE" } }), G = (e3) => {
      $("email", e3), Z("email", { type: "manual", message: "" });
    }, H = (e3) => {
      $("accessType", e3), S(false);
    };
    (0, d.W)({ enabled: true, ref: E2, onClickOutside: () => {
      S(false);
    } });
    let P = T(async (e3) => {
      if (C2) try {
        await g2({ collaboratorEmail: D.join(","), accessType: e3.accessType, documentId: C2 }), _.invalidateQueries([o.u]), W({ title: "Invitation sent successfully", color: "success" }), V(), A([]);
      } catch (e4) {
        Z("email", { type: "manual", message: (0, u.F)(e4).errorReason || "Failed to send invitation" }), U("email", { shouldSelect: false });
      }
    }), X = () => {
      let e3 = Q("email");
      e3 && (Y(e3), $("email", ""));
    }, Y = (e3) => {
      let l3 = e3.trim().replace(/,$/, "");
      l3 && !D.includes(l3) && A([...D, l3]);
    }, q = (e3) => {
      A(D.filter((l3, s3) => s3 !== e3));
    }, J = (e3) => {
      let l3 = D[e3];
      l3 && (A(D.filter((l4, s3) => s3 !== e3)), $("email", l3, { shouldDirty: true, shouldValidate: true }), Z("email", { type: "manual", message: "" }), U("email", { shouldSelect: false }));
    };
    return (0, t.jsx)("form", { children: (0, t.jsxs)("div", { className: "mt-3", children: [(0, t.jsxs)("div", { className: "relative", children: [(0, t.jsx)("span", { className: "absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400", children: (0, t.jsx)(p.I, { name: "Envelope", variant: "regular" }) }), (0, t.jsxs)("div", { className: "w-full max-w-xl  border-gray-300 rounded-lg p-2 pl-7 flex flex-wrap gap-1 bg-white border-1 border-solid [&>div:not(.cursor-pointer)]:flex-1", children: [D.map((e3, l3) => (0, t.jsxs)("div", { className: "flex items-center px-2 py-0.5 rounded-full text-sm ml-1 hover:bg-gray-300 gap-1 cursor-pointer flex-unset ".concat(B(e3) ? "bg-gray-200 text-gray-800" : "bg-red-100 text-red-600 border border-red-400"), onClick: () => J(l3), children: [(0, t.jsx)("span", { children: e3 }), (0, t.jsx)(i.$n, { type: "button", "aria-label": "Remove ".concat(e3), className: "appearance-none bg-transparent cursor-pointer inline-flex items-center justify-center w-[14px] h-[14px] p-0 shrink-0 border border-solid border-gray-12 hover:border-gray-11 rounded-full text-gray-12 hover:text-gray-11 leading-none", onClick: (e4) => {
      e4.stopPropagation(), q(l3);
    }, "data-id": "remove-email-".concat(l3), children: (0, t.jsx)(k.gz, { className: "w-[10px] h-[10px]" }) })] }, l3)), (D.length < 5 - R2 || !D.length) && (0, t.jsx)(b.pd, { error: null == (s2 = F.email) || null == (l2 = s2.message) ? void 0 : l2.toString(), ...M("email", { required: { value: !D.length, message: "This is a required field." } }), type: "email", noError: true, name: "invite-collaborator", id: "inviteCollaborator", autoComplete: "off", onChange: (e3) => G(e3.target.value), placeholder: z("enter_email_address", "Enter email address"), onKeyDown: (e3) => {
      let l3 = Q("email");
      if (["Enter", ",", " ", ";"].includes(e3.key)) e3.preventDefault(), X();
      else if ("Backspace" === e3.key && "" === l3 && D.length) {
        e3.preventDefault();
        let l4 = [...D], s3 = l4.pop();
        A(l4), s3 && ($("email", s3, { shouldDirty: true, shouldValidate: true }), U("email", { shouldSelect: false }));
      }
    }, onBlur: X, className: "flex-grow min-w-[150px] outline-none border-none text-sm px-2 py-0 shadow-none active:shadow-none focus:shadow-none" })] })] }), (null == (n2 = F.email) ? void 0 : n2.message) && (0, t.jsx)("p", { className: "text-red-11 text-xs mt-1", children: null == (h2 = F.email) || null == (c2 = h2.message) ? void 0 : c2.toString() }), (0, t.jsxs)("div", { className: "mt-4 flex items-center justify-between gap-2", children: [(0, t.jsxs)(I, { className: "flex-1 flex relative", children: [(0, t.jsxs)(w.$, { css: { width: "100%", outline: "none", display: "flex", alignItems: "center", justifyContent: "space-between", color: f.w4.colors.gray12, padding: 10, fontSize: 12, paddingBlock: 9, borderRadius: 6, backgroundColor: f.w4.colors.gray2, border: "1px solid ".concat(f.w4.colors.gray7) }, color: "outlined", fullWidth: true, onClick: () => S(!L), children: [(0, t.jsxs)("span", { className: "flex items-center gap-2", children: [(0, t.jsx)(p.I, { name: "WRITE" === Q("accessType") ? "penClip" : "Eye", variant: "regular" }), "WRITE" === Q("accessType") ? z("can_edit", "Can edit") : "View only"] }), (0, t.jsx)(p.I, { name: "chevronDown", variant: "regular" })] }), L && (0, t.jsx)("div", { ref: E2, children: (0, t.jsx)("div", { className: "w-full absolute z-10 top-[38px] left-0", children: (0, t.jsx)(r.Zp, { className: "py-1", children: (0, t.jsxs)(v.B8, { css: { fontSize: 12, width: "100%", li: { paddingBlock: 0, button: { paddingBlock: 4, marginBlock: 0 } }, div: { minWidth: 1, fontSize: 12 } }, children: [(0, t.jsx)(v.ck, { children: (0, t.jsxs)(v.Wj, { onClick: () => H("WRITE"), children: [(0, t.jsx)(v.HM, { children: (0, t.jsx)(p.I, { name: "penClip", variant: "regular" }) }), (0, t.jsx)(v.u6, { children: z("can_edit", "Can edit") })] }) }), (0, t.jsx)(v.ck, { children: (0, t.jsxs)(v.Wj, { onClick: () => H("READ_ONLY"), children: [(0, t.jsx)(v.HM, { children: (0, t.jsx)(p.I, { name: "Eye", variant: "regular" }) }), (0, t.jsx)(v.u6, { children: "View only" })] }) })] }) }) }) })] }), (0, t.jsx)(w.$, { type: "submit", color: "primary", id: "invite", size: "small", disabled: !D.length || !O || j2, onClick: P, children: j2 ? "Sending..." : z("send", "Send") })] })] }) });
  }, I = (0, f.I4)("div", { "div#option-surface": { display: "none" }, "&:hover": { "> div#option-surface": { display: "flex" } } }), R = (e2) => {
    var l2, s2, b2;
    let { isOpen: w2, onClose: N2, isOwner: k2, documentId: I2, collaborators: R2 } = e2, L = (0, y.useRef)(null), { showToast: S } = (0, x._)(), { t: W } = (0, m.B)("tip-tap-web-editor-v3"), { mutateAsync: _, isLoading: D, modifyCollaborator: A, isModifingCollaborator: z } = (function() {
      let { webApiClient: e3 } = (0, c.p)();
      async function l3(l4) {
        return e3.post("/api/v1/document/collaborate", l4);
      }
      async function s3(l4) {
        return e3.put("/api/v1/document/collaborate", l4);
      }
      let { mutateAsync: t2, isLoading: n2 } = (0, a.useMutation)({ mutationFn: l3 }), { mutateAsync: i2, isLoading: r2 } = (0, a.useMutation)({ mutationFn: s3 });
      return { isLoading: n2, mutateAsync: t2, modifyCollaborator: i2, isModifingCollaborator: r2 };
    })(), [B, O] = (0, y.useState)(""), M = (0, a.useQueryClient)(), { authState: T } = (0, j.Z)();
    (0, d.W)({ enabled: true, ref: L, onClickOutside: () => {
      O("");
    } });
    let F = (e3) => {
      let { collaboratorEmail: l3, isReadOnlyAccess: s3, isRemoveCollaborator: t2 } = e3;
      R2.length && M.setQueryData([o.u, I2], (e4) => {
        var a2, n2;
        return e4 ? { ...e4, collaborators: t2 ? null == (a2 = e4.collaborators) ? void 0 : a2.filter((e5) => e5.email !== l3) : null == (n2 = e4.collaborators) ? void 0 : n2.map((e5) => e5.email === l3 ? { ...e5, isReadOnlyAccess: s3 } : e5) } : e4;
      });
    }, V = async (e3, l3) => {
      if (I2) {
        try {
          F({ collaboratorEmail: B, isReadOnlyAccess: "READ_ONLY" === e3, isRemoveCollaborator: l3 }), await A({ collaboratorEmail: B, accessType: e3, documentId: I2, isRemoveCollaborator: l3 }), M.invalidateQueries([o.u]), S({ title: l3 ? "File access removed successfully" : "File access updated successfully", color: "success" });
        } catch (e4) {
          S({ title: (0, u.F)(e4).errorReason || "Failed to update file access", color: "danger" });
        }
        O("");
      }
    };
    return (0, t.jsx)(h.lG, { isMobileStickyBottom: true, open: w2, closeOnEscape: !D, setOpen: N2, css: { borderRadius: 6 }, children: (0, t.jsxs)("div", { className: "bg-white rounded shadow-lg max-w-md w-full p-4 ", children: [(0, t.jsxs)("div", { className: "mb-4", children: [(0, t.jsxs)("div", { className: "flex items-center gap-2", children: [(0, t.jsx)(p.I, { name: "userGroup", variant: "light" }), (0, t.jsx)("h4", { className: "font-medium", children: k2 ? W("share_document", "Share Document") : "Request the owner to share this document" })] }), k2 ? (0, t.jsx)("p", { className: "text-gray-11 text-sm mt-3", children: W("add_people_by_email", "Add people by email. Only those you share the document with can view or edit.") }) : (0, t.jsx)("p", { className: "text-gray-11 text-sm mt-3", children: "For privacy reasons, only the owner can share a document. \xA0 \xA0 \xA0 \xA0" }), (0, t.jsx)(i.$n, { onClick: N2, id: "cancel-invite", "aria-label": 'Close "Invite Collaboration" modal', className: "!p-0 line-height-1 absolute top-2.5 right-2 cursor-pointer text-gray-11 bg-white hover:text-gray-12 hover:bg-transparent focus:bg-transparent active:bg-transparent border-0", children: (0, t.jsx)(n.U, {}) })] }), k2 && (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(C, { isLoading: D, sendInvite: _, documentId: I2, invitedEailLength: R2.length }), (0, t.jsxs)("div", { className: "mt-8", children: [(0, t.jsxs)("div", { className: "flex align-center gap-2 text-gray-11 text-sm justify-between flex-wrap", children: [(0, t.jsx)("h5", { className: "text-blue-12", children: W("shared_with", "Shared with") }), (0, t.jsxs)("span", { className: "text-gray-11 text-xs", children: [W("document_upload_1", "Up to"), " ", 5, " ", W("document_upload_2", "people per document")] })] }), (0, t.jsxs)("div", { className: "mt-3", children: ["logged in" === T.name && (0, t.jsxs)("div", { className: "flex items-center justify-between p-2 border-b border-gray-3", children: [(0, t.jsxs)("div", { className: "flex items-center gap-2 w-[70%]", children: [(0, t.jsx)("div", { className: "w-6 h-6 rounded-full bg-blue-8 flex items-center justify-center flex-shrink-0", children: (0, t.jsx)("span", { className: "text-white text-sm font-medium", children: null == (b2 = T.user) || null == (s2 = b2.email) || null == (l2 = s2.charAt(0)) ? void 0 : l2.toUpperCase() }) }), (0, t.jsx)("span", { title: T.user.email, className: "text-sm font-medium truncate block", children: T.user.email })] }), (0, t.jsx)("span", { className: "text-xs text-gray-11 font-medium", children: W("owner", "Owner") })] }), !!R2.length && R2.map((e3, l3) => {
      var s3;
      return (0, t.jsxs)("div", { className: "flex items-center justify-between p-2 border-b border-gray-3", children: [(0, t.jsxs)("div", { className: "flex items-center gap-2 w-[70%]", children: [(0, t.jsx)("div", { className: "w-6 h-6 rounded-full bg-blue-8 flex items-center justify-center flex-shrink-0", children: (0, t.jsx)("span", { className: "text-white text-sm font-medium", children: null == (s3 = e3.email) ? void 0 : s3.charAt(0).toUpperCase() }) }), (0, t.jsx)("span", { title: e3.email, className: "text-sm font-medium truncate block", children: e3.email })] }), (0, t.jsx)("span", { className: "text-xs text-gray-9", children: (0, t.jsxs)(E, { className: "flex-1 flex relative", children: [(0, t.jsxs)(i.$n, { className: "flex w-full items-center p-3 text-xs py-0 rounded gap-2 bg-transparent min-w-[120px] justify-end text-gray-11 w-full", onClick: () => O(e3.email), children: [(0, t.jsxs)("span", { className: "flex items-center gap-2", children: [B === e3.email && z && (0, t.jsx)(g.y, { color: f.w4.colors.blue11, size: 12 }), e3.isReadOnlyAccess ? "View only" : "Can edit"] }), (0, t.jsx)(p.I, { name: "chevronDown", variant: "regular" })] }), B === e3.email && !z && (0, t.jsx)("div", { ref: L, children: (0, t.jsx)("div", { className: "w-full min-w-[120px] absolute z-10 ".concat(l3 >= R2.length - 2 ? "top-[-110px]" : "top-[18px]", "  left-[-60px]"), children: (0, t.jsx)(r.Zp, { className: "py-1", children: (0, t.jsxs)(v.B8, { css: { fontSize: 12, li: { paddingBlock: 0, button: { minWidth: 120, paddingBlock: 4, marginBlock: 0 } }, div: { minWidth: 1, fontSize: 12, color: f.w4.colors.gray12 } }, children: [(0, t.jsx)(v.ck, { children: (0, t.jsxs)(v.Wj, { onClick: () => {
        V("WRITE");
      }, children: [(0, t.jsx)(v.u6, { children: W("can_edit", "Can edit") }), !e3.isReadOnlyAccess && (0, t.jsx)(v.MZ, { children: (0, t.jsx)(p.I, { name: "check", variant: "regular" }) })] }) }), (0, t.jsx)(v.ck, { children: (0, t.jsxs)(v.Wj, { onClick: () => {
        V("READ_ONLY");
      }, children: [(0, t.jsx)(v.u6, { children: "View only" }), e3.isReadOnlyAccess && (0, t.jsx)(v.MZ, { children: (0, t.jsx)(p.I, { name: "check", variant: "regular" }) })] }) }), (0, t.jsx)(v.ck, { children: (0, t.jsx)(v.Wj, { onClick: () => {
        V(e3.isReadOnlyAccess ? "READ_ONLY" : "WRITE", true);
      }, children: (0, t.jsx)(v.u6, { children: "Remove Access" }) }) })] }) }) }) })] }) })] }, e3.email);
    })] })] })] })] }) });
  }, E = (0, f.I4)("div", { "div#option-surface": { display: "none" }, "&:hover": { "> div#option-surface": { display: "flex" } } });
}, 63864: (e, l, s) => {
  s.d(l, { B8: () => p, HM: () => f, MZ: () => v, Wj: () => h, ck: () => u, ee: () => j, u6: () => g });
  var t = s(80263), a = s(74356), n = s(53239), i = s(84392), r = s(16669), c = s(50692), o = s(23718), d = s(65e3);
  let m = { textAlign: "left", boxSizing: "border-box", width: "100%", display: "flex", alignItems: "center", gap: (0, c.D)(8), padding: "".concat((0, c.D)(8), " ").concat((0, c.D)(16)) }, u = (0, a.j)((0, r.I4)("li", Object.assign({}, m, { listStyle: "none", margin: 0, fontWeight: 500 })));
  u.displayName = "ListItem";
  let x = (0, r.I4)(i.P, { flex: 1 });
  x.displayName = "ListItemLabelView";
  let h = (0, a.j)((0, r.I4)((0, n.forwardRef)((e2, l2) => {
    var s2;
    let { loading: a2, disabled: n2, children: i2, ...r2 } = e2, c2 = null != (s2 = null != a2 ? a2 : n2) && s2, o2 = (0, t.jsxs)(t.Fragment, { children: [i2, null != a2 && a2 && (0, t.jsx)(v, { children: (0, t.jsx)(d.y, { size: 16 }) })] });
    return (0, t.jsx)("button", { disabled: c2, ...r2, ref: l2, children: o2 });
  }), { ...o.d, ...m, width: "calc(100% + ".concat((0, c.D)(32), ")"), margin: "-".concat((0, c.D)(8), " -").concat((0, c.D)(16)), variants: { selected: { true: { "a&": { color: r.w4.colors.blue12 }, ["& ".concat(x)]: { color: "".concat(r.w4.colors.blue12) }, color: r.w4.colors.blue12, backgroundColor: r.w4.colors.gray4 } } }, "a&": { color: "currentcolor", textDecoration: "none" }, ["&:disabled ".concat(i.P)]: { color: r.w4.colors.gray6, cursor: "default" }, "&:hover:enabled, a&:hover": { backgroundColor: r.w4.colors.gray3 }, "&:active:enabled, a&:active": { backgroundColor: r.w4.colors.gray4 } }));
  h.displayName = "ListItemButton";
  let p = (0, r.I4)("ul", { variants: { size: { big: { display: "flex", flexDirection: "column", alignItems: "stretch", gap: "16px", ["& ".concat(h)]: { borderRadius: "6px" } } } }, defaultVariants: { size: "regular" }, listStyle: "none", padding: 0, margin: 0 });
  p.displayName = "List";
  let g = (e2) => (0, t.jsx)(x, { as: "div", children: e2.children }), f = (0, r.I4)("div", { minWidth: 24, flexShrink: 0 });
  f.displayName = "ListItemLeft";
  let v = (0, r.I4)("div", { marginLeft: "auto", textAlign: "right", minWidth: 40, flexShrink: 0 });
  v.displayName = "ListItemRight";
  let j = (e2) => (0, t.jsx)(u, { children: (0, t.jsx)(i.H4, { children: e2.children }) });
}, 69939: (e, l, s) => {
  s.d(l, { U: () => a });
  var t = s(80263);
  let a = (0, s(53239).memo)((e2) => {
    let { className: l2, ...s2 } = e2;
    return (0, t.jsx)("svg", { width: "24", height: "24", className: l2, viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", ...s2, children: (0, t.jsx)("path", { d: "M18.7071 6.70711C19.0976 6.31658 19.0976 5.68342 18.7071 5.29289C18.3166 4.90237 17.6834 4.90237 17.2929 5.29289L12 10.5858L6.70711 5.29289C6.31658 4.90237 5.68342 4.90237 5.29289 5.29289C4.90237 5.68342 4.90237 6.31658 5.29289 6.70711L10.5858 12L5.29289 17.2929C4.90237 17.6834 4.90237 18.3166 5.29289 18.7071C5.68342 19.0976 6.31658 19.0976 6.70711 18.7071L12 13.4142L17.2929 18.7071C17.6834 19.0976 18.3166 19.0976 18.7071 18.7071C19.0976 18.3166 19.0976 17.6834 18.7071 17.2929L13.4142 12L18.7071 6.70711Z", fill: "currentColor" }) });
  });
  a.displayName = "CloseIcon";
}, 95761: (e, l, s) => {
  s.d(l, { El: () => B, Go: () => j, MR: () => Q, Mu: () => v, NC: () => m, PQ: () => E, Rb: () => u, SR: () => x, Sh: () => C, Tl: () => J, Vj: () => _, WM: () => Z, Wo: () => G, Xu: () => g, ZE: () => U, _v: () => S, aw: () => h, b1: () => p, by: () => F, bz: () => M, dw: () => X, eY: () => k, gu: () => D, gz: () => O, iQ: () => P, j2: () => w, jH: () => L, k5: () => y, ko: () => H, lA: () => o, ls: () => Y, nV: () => d, oJ: () => I, oX: () => f, ow: () => A, r9: () => V, rI: () => W, tH: () => N, uI: () => R, vg: () => $, w7: () => z, x3: () => T, xn: () => b, yf: () => q });
  var t = s(80263), a = s(98594), n = s(64682), i = s(25758), r = s(38926);
  let c = (e2) => (l2) => {
    let { className: s2 } = l2;
    return (0, t.jsx)(r.gc, { icon: e2, className: s2 });
  }, o = c(a.$3Z), d = c(a.rLo), m = c(a.Xbc), u = c(a.v_t), x = c(a.mh), h = c(a.eST), p = c(a.nps), g = c(a.n2$), f = c(a.U1s), v = c(a.el8), j = c(a.c3e), y = c(a.A1W), b = c(a.Pop), w = c(a.vGi), N = c(a.XGd), k = c(a.E4g), C = c(a.GLP), I = c(a.UNK), R = c(a.QLR), E = c(n.tNR), L = c(n.Hzw), S = c(n.okg), W = c(n.Jt$), _ = c(n.XkK), D = c(n.Wzs), A = c(n.w2A), z = c(n.mEO), B = c(n.Yj9), O = c(n.yYc), M = c(n.jPR), T = c(n.jyc), F = c(n.tXf), V = c(n.zLW), $ = c(n.X46), Q = c(n.Jyw), Z = c(n.sjs), U = c(n.lEd), G = c(n.mGv), H = c(i.IMq), P = c(i.QRE), X = c(i.Cyq), Y = c(i.Uec), q = c(i.vmR), J = c(i._$C);
} }]);
