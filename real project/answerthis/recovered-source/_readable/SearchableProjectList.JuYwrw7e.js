import { E as Ve, fX as ge, g3 as be, fY as Oe, fZ as xe, g0 as ye, n as F, P as L, aw as We, ax as Be, gl as Ge, ay as ze, gm as V, j as p, y as I, gn as Te, aU as Ue } from "./index.B4KJdnIm.js";
import { a as we, s as ke } from "./onboardingSession.BvFeQ556.js";
import { r as l, L as Ye, d as He } from "./utils.B3KshGJL.js";
const Ft = async (e, r, t, c) => {
  const n = ye();
  try {
    const o = c || { sources: { result: {} }, unused_sources: { result: {} }, query: "", answer: "", filters: Ve, getPapers: false }, s = await we.post(`${ke}/writer/create-doc`, { title: e, description: r, project_id: t || false, content: o }, { ...ge(n) });
    if (!be(n)) throw new Error("Your account changed while creating this document.");
    return Oe(), xe(s.data.data);
  } catch (o) {
    throw console.error("Error creating document:", o), o;
  }
}, qt = async (e) => {
  const r = ye();
  try {
    const t = await we.post(`${ke}/writer/get-document`, { document_id: e }, { ...ge(r) });
    if (!be(r)) throw new Error("Your account changed while opening this document.");
    return xe(t.data.data);
  } catch (t) {
    throw console.error("Error fetching document:", t), t;
  }
};
var pe = 1, Qe = 0.9, Xe = 0.8, Je = 0.17, ee = 0.1, te = 0.999, Ze = 0.9999, et = 0.99, tt = /[\\\/_+.#"@\[\(\{&]/, rt = /[\\\/_+.#"@\[\(\{&]/g, at = /[\s-]/, je = /[\s-]/g;
function ae(e, r, t, c, n, o, s) {
  if (o === r.length) return n === e.length ? pe : et;
  var m = `${n},${o}`;
  if (s[m] !== void 0) return s[m];
  for (var h = c.charAt(o), u = t.indexOf(h, n), g = 0, b, C, k, N; u >= 0; ) b = ae(e, r, t, c, u + 1, o + 1, s), b > g && (u === n ? b *= pe : tt.test(e.charAt(u - 1)) ? (b *= Xe, k = e.slice(n, u - 1).match(rt), k && n > 0 && (b *= Math.pow(te, k.length))) : at.test(e.charAt(u - 1)) ? (b *= Qe, N = e.slice(n, u - 1).match(je), N && n > 0 && (b *= Math.pow(te, N.length))) : (b *= Je, n > 0 && (b *= Math.pow(te, u - n))), e.charAt(u) !== r.charAt(o) && (b *= Ze)), (b < ee && t.charAt(u - 1) === c.charAt(o + 1) || c.charAt(o + 1) === c.charAt(o) && t.charAt(u - 1) !== c.charAt(o)) && (C = ae(e, r, t, c, u + 1, o + 2, s), C * ee > b && (b = C * ee)), b > g && (g = b), u = t.indexOf(h, u + 1);
  return s[m] = g, g;
}
function he(e) {
  return e.toLowerCase().replace(je, " ");
}
function nt(e, r, t) {
  return e = t && t.length > 0 ? `${e + " " + t.join(" ")}` : e, ae(e, r, he(e), he(r), 0, 0, {});
}
var K = '[cmdk-group=""]', re = '[cmdk-group-items=""]', lt = '[cmdk-group-heading=""]', Ee = '[cmdk-item=""]', ve = `${Ee}:not([aria-disabled="true"])`, ne = "cmdk-item-select", D = "data-value", ot = (e, r, t) => nt(e, r, t), Se = l.createContext(void 0), O = () => l.useContext(Se), Ce = l.createContext(void 0), oe = () => l.useContext(Ce), Ne = l.createContext(void 0), Ie = l.forwardRef((e, r) => {
  let t = A(() => {
    var a, d;
    return { search: "", value: (d = (a = e.value) != null ? a : e.defaultValue) != null ? d : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), c = A(() => /* @__PURE__ */ new Set()), n = A(() => /* @__PURE__ */ new Map()), o = A(() => /* @__PURE__ */ new Map()), s = A(() => /* @__PURE__ */ new Set()), m = Re(e), { label: h, children: u, value: g, onValueChange: b, filter: C, shouldFilter: k, loop: N, disablePointerSelection: z = false, vimBindings: _ = true, ...W } = e, T = F(), ie = F(), U = F(), M = l.useRef(null), y = gt();
  P(() => {
    if (g !== void 0) {
      let a = g.trim();
      t.current.value = a, j.emit();
    }
  }, [g]), P(() => {
    y(6, ce);
  }, []);
  let j = l.useMemo(() => ({ subscribe: (a) => (s.current.add(a), () => s.current.delete(a)), snapshot: () => t.current, setState: (a, d, f) => {
    var i, v, x, S;
    if (!Object.is(t.current[a], d)) {
      if (t.current[a] = d, a === "search") X(), H(), y(1, Q);
      else if (a === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let w = document.getElementById(U);
          w ? w.focus() : (i = document.getElementById(T)) == null || i.focus();
        }
        if (y(7, () => {
          var w;
          t.current.selectedItemId = (w = $()) == null ? void 0 : w.id, j.emit();
        }), f || y(5, ce), ((v = m.current) == null ? void 0 : v.value) !== void 0) {
          let w = d ?? "";
          (S = (x = m.current).onValueChange) == null || S.call(x, w);
          return;
        }
      }
      j.emit();
    }
  }, emit: () => {
    s.current.forEach((a) => a());
  } }), []), Y = l.useMemo(() => ({ value: (a, d, f) => {
    var i;
    d !== ((i = o.current.get(a)) == null ? void 0 : i.value) && (o.current.set(a, { value: d, keywords: f }), t.current.filtered.items.set(a, se(d, f)), y(2, () => {
      H(), j.emit();
    }));
  }, item: (a, d) => (c.current.add(a), d && (n.current.has(d) ? n.current.get(d).add(a) : n.current.set(d, /* @__PURE__ */ new Set([a]))), y(3, () => {
    X(), H(), t.current.value || Q(), j.emit();
  }), () => {
    o.current.delete(a), c.current.delete(a), t.current.filtered.items.delete(a);
    let f = $();
    y(4, () => {
      X(), f?.getAttribute("id") === a && Q(), j.emit();
    });
  }), group: (a) => (n.current.has(a) || n.current.set(a, /* @__PURE__ */ new Set()), () => {
    o.current.delete(a), n.current.delete(a);
  }), filter: () => m.current.shouldFilter, label: h || e["aria-label"], getDisablePointerSelection: () => m.current.disablePointerSelection, listId: T, inputId: U, labelId: ie, listInnerRef: M }), []);
  function se(a, d) {
    var f, i;
    let v = (i = (f = m.current) == null ? void 0 : f.filter) != null ? i : ot;
    return a ? v(a, t.current.search, d) : 0;
  }
  function H() {
    if (!t.current.search || m.current.shouldFilter === false) return;
    let a = t.current.filtered.items, d = [];
    t.current.filtered.groups.forEach((i) => {
      let v = n.current.get(i), x = 0;
      v.forEach((S) => {
        let w = a.get(S);
        x = Math.max(w, x);
      }), d.push([i, x]);
    });
    let f = M.current;
    q().sort((i, v) => {
      var x, S;
      let w = i.getAttribute("id"), B = v.getAttribute("id");
      return ((x = a.get(B)) != null ? x : 0) - ((S = a.get(w)) != null ? S : 0);
    }).forEach((i) => {
      let v = i.closest(re);
      v ? v.appendChild(i.parentElement === v ? i : i.closest(`${re} > *`)) : f.appendChild(i.parentElement === f ? i : i.closest(`${re} > *`));
    }), d.sort((i, v) => v[1] - i[1]).forEach((i) => {
      var v;
      let x = (v = M.current) == null ? void 0 : v.querySelector(`${K}[${D}="${encodeURIComponent(i[0])}"]`);
      x?.parentElement.appendChild(x);
    });
  }
  function Q() {
    let a = q().find((f) => f.getAttribute("aria-disabled") !== "true"), d = a?.getAttribute(D);
    j.setState("value", d || void 0);
  }
  function X() {
    var a, d, f, i;
    if (!t.current.search || m.current.shouldFilter === false) {
      t.current.filtered.count = c.current.size;
      return;
    }
    t.current.filtered.groups = /* @__PURE__ */ new Set();
    let v = 0;
    for (let x of c.current) {
      let S = (d = (a = o.current.get(x)) == null ? void 0 : a.value) != null ? d : "", w = (i = (f = o.current.get(x)) == null ? void 0 : f.keywords) != null ? i : [], B = se(S, w);
      t.current.filtered.items.set(x, B), B > 0 && v++;
    }
    for (let [x, S] of n.current) for (let w of S) if (t.current.filtered.items.get(w) > 0) {
      t.current.filtered.groups.add(x);
      break;
    }
    t.current.filtered.count = v;
  }
  function ce() {
    var a, d, f;
    let i = $();
    i && (((a = i.parentElement) == null ? void 0 : a.firstChild) === i && ((f = (d = i.closest(K)) == null ? void 0 : d.querySelector(lt)) == null || f.scrollIntoView({ block: "nearest" })), i.scrollIntoView({ block: "nearest" }));
  }
  function $() {
    var a;
    return (a = M.current) == null ? void 0 : a.querySelector(`${Ee}[aria-selected="true"]`);
  }
  function q() {
    var a;
    return Array.from(((a = M.current) == null ? void 0 : a.querySelectorAll(ve)) || []);
  }
  function J(a) {
    let d = q()[a];
    d && j.setState("value", d.getAttribute(D));
  }
  function Z(a) {
    var d;
    let f = $(), i = q(), v = i.findIndex((S) => S === f), x = i[v + a];
    (d = m.current) != null && d.loop && (x = v + a < 0 ? i[i.length - 1] : v + a === i.length ? i[0] : i[v + a]), x && j.setState("value", x.getAttribute(D));
  }
  function ue(a) {
    let d = $(), f = d?.closest(K), i;
    for (; f && !i; ) f = a > 0 ? ht(f, K) : vt(f, K), i = f?.querySelector(ve);
    i ? j.setState("value", i.getAttribute(D)) : Z(a);
  }
  let de = () => J(q().length - 1), me = (a) => {
    a.preventDefault(), a.metaKey ? de() : a.altKey ? ue(1) : Z(1);
  }, fe = (a) => {
    a.preventDefault(), a.metaKey ? J(0) : a.altKey ? ue(-1) : Z(-1);
  };
  return l.createElement(L.div, { ref: r, tabIndex: -1, ...W, "cmdk-root": "", onKeyDown: (a) => {
    var d;
    (d = W.onKeyDown) == null || d.call(W, a);
    let f = a.nativeEvent.isComposing || a.keyCode === 229;
    if (!(a.defaultPrevented || f)) switch (a.key) {
      case "n":
      case "j": {
        _ && a.ctrlKey && me(a);
        break;
      }
      case "ArrowDown": {
        me(a);
        break;
      }
      case "p":
      case "k": {
        _ && a.ctrlKey && fe(a);
        break;
      }
      case "ArrowUp": {
        fe(a);
        break;
      }
      case "Home": {
        a.preventDefault(), J(0);
        break;
      }
      case "End": {
        a.preventDefault(), de();
        break;
      }
      case "Enter": {
        a.preventDefault();
        let i = $();
        if (i) {
          let v = new Event(ne);
          i.dispatchEvent(v);
        }
      }
    }
  } }, l.createElement("label", { "cmdk-label": "", htmlFor: Y.inputId, id: Y.labelId, style: xt }, h), G(e, (a) => l.createElement(Ce.Provider, { value: j }, l.createElement(Se.Provider, { value: Y }, a))));
}), it = l.forwardRef((e, r) => {
  var t, c;
  let n = F(), o = l.useRef(null), s = l.useContext(Ne), m = O(), h = Re(e), u = (c = (t = h.current) == null ? void 0 : t.forceMount) != null ? c : s?.forceMount;
  P(() => {
    if (!u) return m.item(n, s?.id);
  }, [u]);
  let g = Le(n, o, [e.value, e.children, o], e.keywords), b = oe(), C = R((y) => y.value && y.value === g.current), k = R((y) => u || m.filter() === false ? true : y.search ? y.filtered.items.get(n) > 0 : true);
  l.useEffect(() => {
    let y = o.current;
    if (!(!y || e.disabled)) return y.addEventListener(ne, N), () => y.removeEventListener(ne, N);
  }, [k, e.onSelect, e.disabled]);
  function N() {
    var y, j;
    z(), (j = (y = h.current).onSelect) == null || j.call(y, g.current);
  }
  function z() {
    b.setState("value", g.current, true);
  }
  if (!k) return null;
  let { disabled: _, value: W, onSelect: T, forceMount: ie, keywords: U, ...M } = e;
  return l.createElement(L.div, { ref: V(o, r), ...M, id: n, "cmdk-item": "", role: "option", "aria-disabled": !!_, "aria-selected": !!C, "data-disabled": !!_, "data-selected": !!C, onPointerMove: _ || m.getDisablePointerSelection() ? void 0 : z, onClick: _ ? void 0 : N }, e.children);
}), st = l.forwardRef((e, r) => {
  let { heading: t, children: c, forceMount: n, ...o } = e, s = F(), m = l.useRef(null), h = l.useRef(null), u = F(), g = O(), b = R((k) => n || g.filter() === false ? true : k.search ? k.filtered.groups.has(s) : true);
  P(() => g.group(s), []), Le(s, m, [e.value, e.heading, h]);
  let C = l.useMemo(() => ({ id: s, forceMount: n }), [n]);
  return l.createElement(L.div, { ref: V(m, r), ...o, "cmdk-group": "", role: "presentation", hidden: b ? void 0 : true }, t && l.createElement("div", { ref: h, "cmdk-group-heading": "", "aria-hidden": true, id: u }, t), G(e, (k) => l.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": t ? u : void 0 }, l.createElement(Ne.Provider, { value: C }, k))));
}), ct = l.forwardRef((e, r) => {
  let { alwaysRender: t, ...c } = e, n = l.useRef(null), o = R((s) => !s.search);
  return !t && !o ? null : l.createElement(L.div, { ref: V(n, r), ...c, "cmdk-separator": "", role: "separator" });
}), ut = l.forwardRef((e, r) => {
  let { onValueChange: t, ...c } = e, n = e.value != null, o = oe(), s = R((u) => u.search), m = R((u) => u.selectedItemId), h = O();
  return l.useEffect(() => {
    e.value != null && o.setState("search", e.value);
  }, [e.value]), l.createElement(L.input, { ref: r, ...c, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: false, "aria-autocomplete": "list", role: "combobox", "aria-expanded": true, "aria-controls": h.listId, "aria-labelledby": h.labelId, "aria-activedescendant": m, id: h.inputId, type: "text", value: n ? e.value : s, onChange: (u) => {
    n || o.setState("search", u.target.value), t?.(u.target.value);
  } });
}), dt = l.forwardRef((e, r) => {
  let { children: t, label: c = "Suggestions", ...n } = e, o = l.useRef(null), s = l.useRef(null), m = R((u) => u.selectedItemId), h = O();
  return l.useEffect(() => {
    if (s.current && o.current) {
      let u = s.current, g = o.current, b, C = new ResizeObserver(() => {
        b = requestAnimationFrame(() => {
          let k = u.offsetHeight;
          g.style.setProperty("--cmdk-list-height", k.toFixed(1) + "px");
        });
      });
      return C.observe(u), () => {
        cancelAnimationFrame(b), C.unobserve(u);
      };
    }
  }, []), l.createElement(L.div, { ref: V(o, r), ...n, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": m, "aria-label": c, id: h.listId }, G(e, (u) => l.createElement("div", { ref: V(s, h.listInnerRef), "cmdk-list-sizer": "" }, u)));
}), mt = l.forwardRef((e, r) => {
  let { open: t, onOpenChange: c, overlayClassName: n, contentClassName: o, container: s, ...m } = e;
  return l.createElement(We, { open: t, onOpenChange: c }, l.createElement(Be, { container: s }, l.createElement(Ge, { "cmdk-overlay": "", className: n }), l.createElement(ze, { "aria-label": e.label, "cmdk-dialog": "", className: o }, l.createElement(Ie, { ref: r, ...m }))));
}), ft = l.forwardRef((e, r) => R((t) => t.filtered.count === 0) ? l.createElement(L.div, { ref: r, ...e, "cmdk-empty": "", role: "presentation" }) : null), pt = l.forwardRef((e, r) => {
  let { progress: t, children: c, label: n = "Loading...", ...o } = e;
  return l.createElement(L.div, { ref: r, ...o, "cmdk-loading": "", role: "progressbar", "aria-valuenow": t, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": n }, G(e, (s) => l.createElement("div", { "aria-hidden": true }, s)));
}), E = Object.assign(Ie, { List: dt, Item: it, Input: ut, Group: st, Separator: ct, Dialog: mt, Empty: ft, Loading: pt });
function ht(e, r) {
  let t = e.nextElementSibling;
  for (; t; ) {
    if (t.matches(r)) return t;
    t = t.nextElementSibling;
  }
}
function vt(e, r) {
  let t = e.previousElementSibling;
  for (; t; ) {
    if (t.matches(r)) return t;
    t = t.previousElementSibling;
  }
}
function Re(e) {
  let r = l.useRef(e);
  return P(() => {
    r.current = e;
  }), r;
}
var P = typeof window > "u" ? l.useEffect : l.useLayoutEffect;
function A(e) {
  let r = l.useRef();
  return r.current === void 0 && (r.current = e()), r;
}
function R(e) {
  let r = oe(), t = () => e(r.snapshot());
  return l.useSyncExternalStore(r.subscribe, t, t);
}
function Le(e, r, t, c = []) {
  let n = l.useRef(), o = O();
  return P(() => {
    var s;
    let m = (() => {
      var u;
      for (let g of t) {
        if (typeof g == "string") return g.trim();
        if (typeof g == "object" && "current" in g) return g.current ? (u = g.current.textContent) == null ? void 0 : u.trim() : n.current;
      }
    })(), h = c.map((u) => u.trim());
    o.value(e, m, h), (s = r.current) == null || s.setAttribute(D, m), n.current = m;
  }), n;
}
var gt = () => {
  let [e, r] = l.useState(), t = A(() => /* @__PURE__ */ new Map());
  return P(() => {
    t.current.forEach((c) => c()), t.current = /* @__PURE__ */ new Map();
  }, [e]), (c, n) => {
    t.current.set(c, n), r({});
  };
};
function bt(e) {
  let r = e.type;
  return typeof r == "function" ? r(e.props) : "render" in r ? r.render(e.props) : e;
}
function G({ asChild: e, children: r }, t) {
  return e && l.isValidElement(r) ? l.cloneElement(bt(r), { ref: r.ref }, t(r.props.children)) : t(r);
}
var xt = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const _e = l.forwardRef(({ className: e, ...r }, t) => p.jsx(E, { ref: t, className: I("flex h-full w-full flex-col overflow-hidden rounded-md bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50", e), ...r }));
_e.displayName = E.displayName;
const Me = l.forwardRef(({ className: e, wrapperClassName: r, iconClassName: t, ...c }, n) => p.jsxs("div", { className: I("flex items-center border-b px-3", r), "cmdk-input-wrapper": "", children: [p.jsx(Te, { className: I("mr-2 h-4 w-4 shrink-0 opacity-50", t) }), p.jsx(E.Input, { ref: n, className: I("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-neutral-500 disabled:cursor-not-allowed disabled:opacity-50 dark:placeholder:text-neutral-400", e), ...c })] }));
Me.displayName = E.Input.displayName;
const Pe = l.forwardRef(({ className: e, ...r }, t) => p.jsx(E.List, { ref: t, className: I("max-h-[300px] overflow-y-auto overflow-x-hidden", e), ...r }));
Pe.displayName = E.List.displayName;
const $e = l.forwardRef((e, r) => p.jsx(E.Empty, { ref: r, className: "py-6 text-center text-sm", ...e }));
$e.displayName = E.Empty.displayName;
const De = l.forwardRef(({ className: e, ...r }, t) => p.jsx(E.Group, { ref: t, className: I("overflow-hidden p-1 text-neutral-950 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-neutral-500 dark:text-neutral-50 dark:[&_[cmdk-group-heading]]:text-neutral-400", e), ...r }));
De.displayName = E.Group.displayName;
const yt = l.forwardRef(({ className: e, ...r }, t) => p.jsx(E.Separator, { ref: t, className: I("-mx-1 h-px bg-neutral-200 dark:bg-neutral-800", e), ...r }));
yt.displayName = E.Separator.displayName;
const Ae = l.forwardRef(({ className: e, ...r }, t) => p.jsx(E.Item, { ref: t, className: I("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-neutral-100 data-[selected=true]:text-neutral-900 data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 dark:data-[selected=true]:bg-neutral-800 dark:data-[selected=true]:text-neutral-50", e), ...r }));
Ae.displayName = E.Item.displayName;
const wt = "(max-width: 767px), (pointer: coarse)";
function kt() {
  return typeof window < "u" && window.matchMedia?.(wt).matches;
}
let le = false;
typeof document < "u" && (document.addEventListener("keydown", () => le = true, true), document.addEventListener("pointerdown", () => le = false, true));
function Fe() {
  return kt() && !le;
}
function Kt(e) {
  Fe() && e.preventDefault();
}
const jt = (e) => e === "sidebar" ? "text-[var(--sidebar-text-primary)]" : "text-[var(--text-primary)]", qe = (e) => e === "sidebar" ? "text-[var(--sidebar-text-helper)]" : "text-[var(--text-secondary)]", Et = (e) => e === "sidebar" ? "text-[var(--sidebar-text-muted)]" : "text-[var(--text-tertiary)]", St = (e) => e === "sidebar" ? "[&_[cmdk-input-wrapper]]:border-[var(--sidebar-border)] [&_[cmdk-input]]:text-[var(--sidebar-text-primary)] [&_[cmdk-input]]:placeholder:text-[var(--sidebar-text-muted)] [&_[cmdk-group-heading]]:!text-[var(--sidebar-text-helper)] [&_[cmdk-empty]]:text-[var(--sidebar-text-helper)] [&_[cmdk-item][data-selected=true]]:!bg-[var(--bg-sidebar-hover)]" : "";
function Ke(e) {
  return [e.project_name, e.subject, e.workspaceName, e.id].filter(Boolean).join(" ");
}
function Ct(e, r) {
  return Ke(e).toLowerCase().includes(r.toLowerCase());
}
function Nt(e, r) {
  return r && e.workspaceName ? e.workspaceName : e.subject;
}
function It(e) {
  const r = new Map(e.map((n) => [n.id, n.project_name])), t = /* @__PURE__ */ new Map();
  for (const n of e) t.set(n.project_name, (t.get(n.project_name) ?? 0) + 1);
  const c = /* @__PURE__ */ new Map();
  for (const n of e) {
    if ((t.get(n.project_name) ?? 0) < 2) continue;
    const o = r.get(String(n.parent_project_id ?? "")), s = n.is_shared && (n.shared_by?.name || n.shared_by?.email), m = n.created_at && !Number.isNaN(Date.parse(n.created_at)), h = o ? `In ${o}` : s ? `Shared by ${s}` : m ? `Created ${Ue(n.created_at)}` : "";
    h && c.set(n.id, h);
  }
  return c;
}
function Rt({ detail: e, surface: r }) {
  return e ? p.jsx("span", { className: `truncate text-[11px] ${qe(r)}`, children: e }) : null;
}
function Lt({ label: e, surface: r }) {
  return e ? p.jsx("span", { className: `shrink-0 text-[10px] font-medium uppercase tracking-wide ${Et(r)}`, children: e }) : null;
}
function _t({ project: e, selected: r, selectedLabel: t, showWorkspaceLabels: c, surface: n, onboarding: o, onSelect: s, parentLabel: m }) {
  const h = [Nt(e, c), m].filter(Boolean).join(" \xB7 ");
  return p.jsxs(Ae, { disabled: e.disabled, style: e.depth ? { paddingLeft: 8 + e.depth * 16 } : void 0, value: Ke(e), onSelect: () => s(e.id), ...o && { "aria-checked": r, "data-onboarding": "save_project_row", "data-onboarding-project": e.id }, className: "min-w-0 gap-2 rounded-sm px-2 py-2.5 font-Geist", children: [p.jsx(He, { className: `h-4 w-4 shrink-0 text-[var(--accent-primary)] ${r ? "opacity-100" : "opacity-0"}` }), p.jsxs("span", { className: `flex min-w-0 flex-1 flex-col ${jt(n)}`, children: [p.jsx("span", { className: "truncate text-[13px]", children: e.project_name }), p.jsx(Rt, { detail: h, surface: n })] }), r && p.jsx(Lt, { label: t, surface: n })] });
}
function Mt({ surface: e }) {
  return p.jsxs("div", { className: `flex items-center justify-center gap-2 py-8 text-[13px] ${qe(e)}`, children: [p.jsx(Ye, { className: "h-4 w-4 animate-spin" }), " Loading projects\u2026"] });
}
function Pt(e) {
  return e.projects.length ? p.jsx(De, { heading: e.groupLabel ?? "Projects", children: e.projects.map((r) => p.jsx(_t, { project: r, selected: r.id === e.selectedProjectId, selectedLabel: e.selectedLabel, showWorkspaceLabels: e.showWorkspaceLabels ?? false, surface: e.surface ?? "app", onboarding: e.onboardingAnchors ?? false, onSelect: e.onSelect, parentLabel: e.parentLabels.get(r.id) }, r.id)) }) : null;
}
function Vt(e) {
  const [r, t] = l.useState(""), c = l.useMemo(() => e.projects.filter((h) => Ct(h, r.trim())), [e.projects, r]), n = l.useMemo(() => It(e.projects), [e.projects]), o = { ...e, projects: c, parentLabels: n }, s = e.projects.length ? e.noResultsMessage || "No matching projects." : e.emptyMessage || "No projects available.", m = e.surface ?? "app";
  return p.jsxs(_e, { shouldFilter: false, className: St(m), children: [p.jsx(Me, { autoFocus: e.autoFocus && !Fe(), value: r, onValueChange: t, placeholder: e.inputPlaceholder ?? "Search projects\u2026", "aria-label": e.inputLabel ?? "Search projects" }), p.jsx(Pe, { className: "max-h-[320px]", ...e.onboardingAnchors && { "data-onboarding": "save_project_list" }, children: e.loading ? p.jsx(Mt, { surface: m }) : p.jsxs(p.Fragment, { children: [p.jsx($e, { children: s }), p.jsx(Pt, { ...o })] }) }), e.footer] });
}
export { _e as C, ot as R, Vt as S, Me as a, Pe as b, De as c, Ae as d, Ft as e, $e as f, qt as g, Kt as p };
