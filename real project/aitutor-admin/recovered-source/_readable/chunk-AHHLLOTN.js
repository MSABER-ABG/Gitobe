import { O as g, S as b, aa as S, f as p, g as u, la as l, r as v } from "./chunk-PUA2KXK5.js";
var L = {};
function h(e3, t = "-") {
  if (e3 == null || e3 === "") return t;
  let r = L[e3];
  return r || e3.split("_").map((n) => n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()).join(" ");
}
var I = [{ value: "Yes", severity: "green" }, { value: "No", severity: "red" }, { value: "YES", severity: "green" }, { value: "NO", severity: "red" }, { value: "True", severity: "green" }, { value: "False", severity: "red" }, { value: "true", severity: "green" }, { value: "false", severity: "red" }, { value: "Ja", severity: "green" }, { value: "Nein", severity: "red" }, { value: "Oui", severity: "green" }, { value: "Non", severity: "red" }, { value: "\u0646\u0639\u0645", severity: "green" }, { value: "\u0644\u0627", severity: "red" }, { value: "\xD9\u2020\xD8\xB9\xD9\u2026", severity: "green" }, { value: "\xD9\u201E\xD8\xA7", severity: "red" }], N = [{ value: "PLANNED", severity: "yellow" }, { value: "ACTIVE", severity: "green" }, { value: "INACTIVE", severity: "red" }, { value: "CLOSED", severity: "red" }, { value: "SUSPENDED", severity: "yellow" }, { value: "Planned", severity: "yellow" }, { value: "Active", severity: "green" }, { value: "Inactive", severity: "red" }, { value: "Closed", severity: "red" }, { value: "Suspended", severity: "yellow" }, { value: "Aktiv", severity: "green" }, { value: "Inaktiv", severity: "red" }, { value: "Actif", severity: "green" }, { value: "Inactif", severity: "red" }, { value: "Planifi\xE9", severity: "yellow" }, { value: "Planifie", severity: "yellow" }, { value: "Ferm\xE9", severity: "red" }, { value: "Ferme", severity: "red" }, { value: "Suspendu", severity: "yellow" }, { value: "\u0646\u0634\u0637", severity: "green" }, { value: "\u063A\u064A\u0631 \u0646\u0634\u0637", severity: "red" }, { value: "\u0645\u062E\u0637\u0637", severity: "yellow" }, { value: "\u0645\u063A\u0644\u0642", severity: "red" }, { value: "\u0645\u0639\u0644\u0651\u0642", severity: "yellow" }, { value: "\xD9\u2026\xD8\xAE\xD8\xB7\xD8\xB7", severity: "yellow" }, { value: "\xD9\u2020\xD8\xB4\xD8\xB7", severity: "green" }, { value: "\xD8\xBA\xD9\u0160\xD8\xB1 \xD9\u2020\xD8\xB4\xD8\xB7", severity: "red" }, { value: "\xD9\u2026\xD8\xBA\xD9\u201E\xD9\u201A", severity: "red" }, { value: "\xD9\u2026\xD8\xB9\xD9\u201E\xD9\u2018\xD9\u201A", severity: "yellow" }], w = [{ value: "ENROLLED", severity: "green" }, { value: "COMPLETED", severity: "green" }, { value: "DROPPED", severity: "red" }, { value: "SUSPENDED", severity: "yellow" }, { value: "Enrolled", severity: "green" }, { value: "Completed", severity: "green" }, { value: "Dropped", severity: "red" }, { value: "Suspended", severity: "yellow" }, { value: "Inscrit", severity: "green" }, { value: "Termin\xE9", severity: "green" }, { value: "Termine", severity: "green" }, { value: "Abandonn\xE9", severity: "red" }, { value: "Abandonne", severity: "red" }, { value: "Eingeschrieben", severity: "green" }, { value: "Abgeschlossen", severity: "green" }, { value: "Abgemeldet", severity: "red" }, { value: "\u0645\u0633\u062C\u0644", severity: "green" }, { value: "\u0645\u064F\u0633\u062C\u0644", severity: "green" }, { value: "\u0645\u0643\u062A\u0645\u0644", severity: "green" }, { value: "\u0645\u0646\u0633\u062D\u0628", severity: "red" }, { value: "\u0645\u0639\u0644\u0651\u0642", severity: "yellow" }, { value: "\xD9\u2026\xD8\xB3\xD8\xAC\xD9\u201E", severity: "green" }, { value: "\xD9\u2026\xD9\u0192\xD8\xAA\xD9\u2026\xD9\u201E", severity: "green" }, { value: "\xD9\u2026\xD9\u2020\xD8\xB3\xD8\xAD\xD8\xA8", severity: "red" }, { value: "\xD9\u2026\xD8\xB9\xD9\u201E\xD9\u2018\xD9\u201A", severity: "yellow" }], D = [{ value: "Easy", severity: "green" }, { value: "Medium", severity: "yellow" }, { value: "Hard", severity: "red" }], C = [{ value: "Basic", severity: "green" }, { value: "Intermediate", severity: "yellow" }, { value: "Advanced", severity: "red" }], O = [{ value: "Confirmed", severity: "yellow" }, { value: "Completed", severity: "green" }, { value: "Requested", severity: "red" }];
function y(e3, t = "--", r) {
  let n = E(e3);
  if (!n) return t;
  let i = _(r);
  return new Intl.DateTimeFormat(i, { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true }).format(n);
}
function A(e3, t = "--", r) {
  if (!e3 || typeof e3 != "object") return t;
  let n = e3.updatedAt ?? e3.updatedDate ?? e3.lastModifiedAt ?? e3.lastUpdatedAt ?? null, i = y(n, "", r).trim();
  if (i) return i;
  let a = e3.lastUpdatedDisplayText;
  if (typeof a == "string" && a.trim()) {
    let s = E(a) ?? x(a);
    if (s) {
      let o = y(s, "", r).trim();
      if (o) return o;
    }
    return a.trim();
  }
  return t;
}
function E(e3) {
  if (e3 == null || e3 === "") return null;
  if (e3 instanceof Date) return Number.isNaN(e3.getTime()) ? null : e3;
  if (typeof e3 == "number") {
    let a = new Date(e3);
    return Number.isNaN(a.getTime()) ? null : a;
  }
  if (typeof e3 != "string") return null;
  let t = e3.trim();
  if (!t) return null;
  let r = R(t), n = new Date(r);
  if (!Number.isNaN(n.getTime())) return n;
  let i = new Date(t);
  return Number.isNaN(i.getTime()) ? null : i;
}
function R(e3) {
  let t = e3.match(/^(.+?\.\d{3})\d+(Z|[+-]\d{2}:\d{2})?$/);
  if (t) return `${t[1]}${t[2] ?? ""}`;
  let r = e3.match(/^(.+?\.\d{3})\d+$/);
  return r ? r[1] : e3;
}
function x(e3) {
  let t = e3.trim();
  if (!t) return null;
  let r = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+at\s+(\d{1,2}):(\d{2})(?:\s*([APMapm]{2}))?$/);
  if (!r) return null;
  let n = Number(r[1]), i = Number(r[2]), a = Number(r[3]), s = Number(r[4]), o = Number(r[5]), m = r[6]?.toLowerCase() ?? null;
  m === "pm" && s < 12 && (s += 12), m === "am" && s === 12 && (s = 0);
  let f = new Date(a, i - 1, n, s, o);
  return Number.isNaN(f.getTime()) ? null : f;
}
function _(e3) {
  if (e3?.trim()) return e3.trim();
  let t = V();
  return t.startsWith("de") ? "de-DE" : t.startsWith("fr") ? "fr-FR" : t.startsWith("ar") ? "ar" : t.startsWith("en") ? "en-GB" : t || "en-GB";
}
function V() {
  try {
    if (typeof window < "u" && window.localStorage) {
      let e3 = window.localStorage.getItem("appLang")?.trim();
      if (e3) return e3;
    }
  } catch {
  }
  return "en";
}
var d = class e {
  layoutSize$ = new p();
  layoutSizeChange$ = this.layoutSize$.pipe(S({ refCount: true }));
  changeLayoutSize() {
    this.layoutSize$.next();
  }
  onChangeLayoutSize() {
    return this.layoutSizeChange$.pipe(b(1));
  }
  onSafeChangeLayoutSize() {
    return this.layoutSizeChange$.pipe(g(350));
  }
  static \u0275fac = function(r) {
    return new (r || e)();
  };
  static \u0275prov = l({ token: e, factory: e.\u0275fac });
};
var c = class e2 {
  alive = true;
  layouts = [{ name: "One Column", icon: "nb-layout-default", id: "one-column", selected: true }, { name: "Two Column", icon: "nb-layout-two-column", id: "two-column" }, { name: "Center Column", icon: "nb-layout-centre", id: "center-column" }];
  sidebars = [{ name: "Sidebar at layout start", icon: "nb-layout-sidebar-left", id: "start", selected: true }, { name: "Sidebar at layout end", icon: "nb-layout-sidebar-right", id: "end" }];
  layoutState$ = new u(this.layouts[0]);
  sidebarState$ = new u(this.sidebars[0]);
  ngOnDestroy() {
    this.alive = false;
  }
  setLayoutState(t) {
    this.layoutState$.next(t);
  }
  getLayoutStates() {
    return v(this.layouts);
  }
  onLayoutState() {
    return this.layoutState$.asObservable();
  }
  setSidebarState(t) {
    this.sidebarState$.next(t);
  }
  getSidebarStates() {
    return v(this.sidebars);
  }
  onSidebarState() {
    return this.sidebarState$.asObservable();
  }
  static \u0275fac = function(r) {
    return new (r || e2)();
  };
  static \u0275prov = l({ token: e2, factory: e2.\u0275fac });
};
var F = [".ng-invalid:not(form)", ".is-invalid", '[aria-invalid="true"]', ".invalid-feedback.d-block", ".text-danger"].join(","), T = ["input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])", "button:not([disabled])", '[tabindex]:not([tabindex="-1"])'].join(",");
function K(e3) {
  setTimeout(() => {
    let r = (e3?.nativeElement ?? document).querySelector(F);
    if (!r) return;
    r.scrollIntoView({ behavior: "smooth", block: "center" }), (r.matches(T) ? r : r.querySelector(T))?.focus({ preventScroll: true });
  }, 0);
}
export { h as a, I as b, N as c, w as d, D as e, C as f, O as g, y as h, A as i, K as j };
