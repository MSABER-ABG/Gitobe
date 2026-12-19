import { a as U } from "./chunk-WZX3NKUR.js";
import { a as B } from "./chunk-GHECFN6X.js";
import { a as K } from "./chunk-PTT3WOP2.js";
import { F as A, c as z, h as N, l as C, r as q, w as V, x as R, y as $ } from "./chunk-DHALEJER.js";
import { $b as b, Fa as u, Fd as F, Ga as h, Gd as H, Jb as p, Kc as j, M, Nb as s, O as S, Rd as L, T as O, Zb as l, _b as a, ac as P, bc as E, da as D, dc as v, gc as f, ic as c, jb as _, qb as r, r as w, rb as y, va as k, wc as g, xc as x, yc as I, zc as T } from "./chunk-PUA2KXK5.js";
import "./chunk-UD2GZIDF.js";
function W(o2, n) {
  if (o2 & 1) {
    let e = v();
    l(0, "button", 14), f("click", function() {
      u(e);
      let i = c();
      return h(i.searchControl.setValue(""));
    }), b(1, "i", 15), a();
  }
}
function J(o2, n) {
  if (o2 & 1 && (l(0, "option", 20), g(1), a()), o2 & 2) {
    let e = n.$implicit, t = c(2);
    s("value", e.slug), r(), x(t.categoryName(e));
  }
}
function Q(o2, n) {
  if (o2 & 1 && (l(0, "div", 16)(1, "select", 17)(2, "option", 18), g(3, "All subjects"), a(), p(4, J, 2, 2, "option", 19), a()()), o2 & 2) {
    let e = c();
    r(), s("formControl", e.subjectControl), r(3), s("ngForOf", e.subjects);
  }
}
function X(o2, n) {
  if (o2 & 1 && (l(0, "div", 21), g(1), a()), o2 & 2) {
    let e = c();
    r(), T(" About ", e.results.length, " result", e.results.length === 1 ? "" : "s", " ");
  }
}
function Y(o2, n) {
  o2 & 1 && (l(0, "div", 22), g(1, "Searching\u2026"), a());
}
function Z(o2, n) {
  if (o2 & 1 && (l(0, "div", 23), g(1), a()), o2 & 2) {
    let e = c();
    r(), x(e.errorMessage);
  }
}
function ee(o2, n) {
  o2 & 1 && (l(0, "div", 24), g(1, " Start typing to search help articles \u2014 e.g. "), l(2, "em"), g(3, '"How to upload a lesson"'), a(), g(4, ". "), a());
}
function ne(o2, n) {
  o2 & 1 && (l(0, "div", 25)(1, "p", 26), g(2, "No results found"), a(), l(3, "p", 27), g(4, "Try different or more general keywords."), a()());
}
function te(o2, n) {
  o2 & 1 && (l(0, "span", 39), g(1, "\u203A"), a());
}
function oe(o2, n) {
  if (o2 & 1 && (P(0), l(1, "span"), g(2), a(), p(3, te, 2, 0, "span", 38), E()), o2 & 2) {
    let e = n.$implicit, t = n.last, i = c(4);
    r(2), x(i.categoryName(e)), r(), s("ngIf", !t);
  }
}
function re(o2, n) {
  if (o2 & 1 && (l(0, "div", 36), p(1, oe, 4, 2, "ng-container", 37), a()), o2 & 2) {
    let e = c().$implicit;
    r(), s("ngForOf", e.categories);
  }
}
function ie(o2, n) {
  if (o2 & 1 && b(0, "div", 40), o2 & 2) {
    let e = c().$implicit, t = c(2);
    s("innerHTML", t.highlight(t.snippet(e)), _);
  }
}
function se(o2, n) {
  if (o2 & 1) {
    let e = v();
    l(0, "div", 41), f("click", function(i) {
      u(e);
      let d = c(3);
      return h(d.onAnswerClick(i));
    }), a();
  }
  if (o2 & 2) {
    let e = c().$implicit, t = c(2);
    s("innerHTML", t.answerHtml(e), _);
  }
}
function ae(o2, n) {
  if (o2 & 1) {
    let e = v();
    l(0, "li", 30), p(1, re, 2, 1, "div", 31), l(2, "a", 32), f("click", function() {
      let i = u(e).$implicit, d = c(2);
      return h(d.toggle(i.id));
    })("keydown.enter", function() {
      let i = u(e).$implicit, d = c(2);
      return h(d.toggle(i.id));
    }), a(), p(3, ie, 1, 1, "div", 33)(4, se, 1, 1, "div", 34), l(5, "button", 35), f("click", function() {
      let i = u(e).$implicit, d = c(2);
      return h(d.toggle(i.id));
    }), g(6), a()();
  }
  if (o2 & 2) {
    let e = n.$implicit, t = c(2);
    r(), s("ngIf", e.categories == null ? null : e.categories.length), r(), s("innerHTML", t.highlight(t.question(e)), _), r(), s("ngIf", t.expandedId !== e.id), r(), s("ngIf", t.expandedId === e.id), r(2), I(" ", t.expandedId === e.id ? "Show less" : "Read more", " ");
  }
}
function le(o2, n) {
  if (o2 & 1 && (l(0, "ol", 28), p(1, ae, 7, 5, "li", 29), a()), o2 & 2) {
    let e = c();
    r(), s("ngForOf", e.results);
  }
}
var G = class o {
  constructor(n, e) {
    this.faqService = n;
    this.subjectService = e;
  }
  searchControl = new C("", { nonNullable: true });
  categoryControl = new C(K.docsDefaultCategory ?? "", { nonNullable: true });
  subjectControl = new C("", { nonNullable: true });
  subjects = [];
  results = [];
  expandedId = null;
  lightboxEl = null;
  lightboxDoc = null;
  lightboxKeyHandler = null;
  loading = false;
  searched = false;
  errorMessage = "";
  lang = "en";
  ngOnInit() {
    this.lang = this.resolveLang(), this.subjectService.getActive().subscribe({ next: (n) => this.subjects = n ?? [], error: () => this.subjects = [] }), this.searchControl.valueChanges.pipe(S(300), O(), D((n) => this.runSearch(n))).subscribe((n) => {
      this.results = n, this.loading = false;
    }), this.subjectControl.valueChanges.subscribe(() => this.triggerSearch());
  }
  triggerSearch() {
    this.runSearch(this.searchControl.value).subscribe((n) => {
      this.results = n, this.loading = false;
    });
  }
  toggle(n) {
    this.expandedId = this.expandedId === n ? null : n;
  }
  onAnswerClick(n) {
    let e = n.target;
    if (e && e.tagName === "IMG") {
      let t = e.src;
      t && this.openLightbox(t);
    }
  }
  openLightbox(n) {
    let e = document;
    try {
      window.top && window.top.document && window.top.document.body && (e = window.top.document);
    } catch {
      e = document;
    }
    this.closeLightbox(), this.lightboxDoc = e;
    let t = e.createElement("div");
    Object.assign(t.style, { position: "fixed", inset: "0", zIndex: "2147483647", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "rgba(0, 0, 0, 0.85)", cursor: "zoom-out" });
    let i = e.createElement("img");
    i.src = n, i.alt = "", Object.assign(i.style, { maxWidth: "95%", maxHeight: "95%", objectFit: "contain", borderRadius: "4px", boxShadow: "0 8px 40px rgba(0, 0, 0, 0.5)", cursor: "default" }), i.addEventListener("click", (m) => m.stopPropagation());
    let d = e.createElement("button");
    d.type = "button", d.setAttribute("aria-label", "Close"), d.textContent = "\xD7", Object.assign(d.style, { position: "absolute", top: "1rem", right: "1.25rem", width: "2.5rem", height: "2.5rem", borderRadius: "50%", border: "none", background: "rgba(255, 255, 255, 0.16)", color: "#fff", fontSize: "1.6rem", lineHeight: "1", cursor: "pointer" }), t.addEventListener("click", () => this.closeLightbox()), d.addEventListener("click", () => this.closeLightbox()), this.lightboxKeyHandler = (m) => {
      m.key === "Escape" && this.closeLightbox();
    }, e.addEventListener("keydown", this.lightboxKeyHandler), t.appendChild(i), t.appendChild(d), e.body.appendChild(t), this.lightboxEl = t;
  }
  closeLightbox() {
    this.lightboxDoc && this.lightboxKeyHandler && this.lightboxDoc.removeEventListener("keydown", this.lightboxKeyHandler), this.lightboxEl && this.lightboxEl.remove(), this.lightboxEl = null, this.lightboxDoc = null, this.lightboxKeyHandler = null;
  }
  ngOnDestroy() {
    this.closeLightbox();
  }
  question(n) {
    return this.lang === "en" ? n.questionEn : n.questionNative || n.questionEn;
  }
  answerHtml(n) {
    return this.lang === "en" ? n.answerEn : n.answerNative || n.answerEn;
  }
  categoryName(n) {
    return this.lang === "en" ? n.nameEn : n.nameNative || n.nameEn;
  }
  snippet(n) {
    let t = ((this.lang === "en" ? n.answerEnPlain : n.answerNativePlain) || n.answerEnPlain || "").trim();
    return t.length <= 160 ? t : t.slice(0, 160).trimEnd() + "\u2026";
  }
  highlight(n) {
    let e = this.escapeHtml(n), t = (this.searchControl.value ?? "").trim();
    if (!t || !e) return e;
    let i = t.split(/\s+/).filter((m) => m.length > 1).map((m) => this.escapeRegExp(m));
    if (i.length === 0) return e;
    let d = new RegExp("(" + i.join("|") + ")", "gi");
    return e.replace(d, "<mark>$1</mark>");
  }
  runSearch(n) {
    let e = (n ?? "").trim();
    if (this.searched = e.length > 0, this.errorMessage = "", e.length === 0) return this.results = [], this.loading = false, w([]);
    this.loading = true;
    let t = this.categoryControl.value || void 0, i = this.subjectControl.value || void 0;
    return this.faqService.search(e, t, i, this.lang, 20).pipe(M(() => (this.errorMessage = "Search failed. Please try again.", this.loading = false, w([]))));
  }
  resolveLang() {
    let n = typeof localStorage < "u" && localStorage.getItem("lang") || "", e = typeof navigator < "u" ? navigator.language : "en";
    return (n || e || "en").slice(0, 2).toLowerCase();
  }
  escapeHtml(n) {
    return (n ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  escapeRegExp(n) {
    return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  static \u0275fac = function(e) {
    return new (e || o)(y(U), y(B));
  };
  static \u0275cmp = k({ type: o, selectors: [["app-docs-drawer"]], standalone: true, features: [j], decls: 14, vars: 9, consts: [[1, "docs"], [1, "docs-searchbar-wrap"], [1, "docs-searchbar"], ["aria-hidden", "true", 1, "mdi", "mdi-magnify", "docs-searchbar-icon"], ["type", "text", "placeholder", "Search the user guide", "autocomplete", "off", "spellcheck", "false", 1, "docs-searchbar-input", 3, "formControl"], ["type", "button", "class", "docs-searchbar-clear", "aria-label", "Clear search", 3, "click", 4, "ngIf"], ["class", "docs-filter", 4, "ngIf"], [1, "docs-body"], ["class", "docs-meta", 4, "ngIf"], ["class", "docs-state", 4, "ngIf"], ["class", "docs-state docs-state--error", 4, "ngIf"], ["class", "docs-hint", 4, "ngIf"], ["class", "docs-empty", 4, "ngIf"], ["class", "docs-results", 4, "ngIf"], ["type", "button", "aria-label", "Clear search", 1, "docs-searchbar-clear", 3, "click"], ["aria-hidden", "true", 1, "mdi", "mdi-close"], [1, "docs-filter"], ["aria-label", "Filter by subject", 1, "docs-select", 3, "formControl"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [1, "docs-meta"], [1, "docs-state"], [1, "docs-state", "docs-state--error"], [1, "docs-hint"], [1, "docs-empty"], [1, "docs-empty-title"], [1, "docs-empty-sub"], [1, "docs-results"], ["class", "docs-result", 4, "ngFor", "ngForOf"], [1, "docs-result"], ["class", "docs-result-crumb", 4, "ngIf"], ["role", "button", "tabindex", "0", 1, "docs-result-title", 3, "click", "keydown.enter", "innerHTML"], ["class", "docs-result-snippet", 3, "innerHTML", 4, "ngIf"], ["class", "docs-result-answer", 3, "innerHTML", "click", 4, "ngIf"], ["type", "button", 1, "docs-result-toggle", 3, "click"], [1, "docs-result-crumb"], [4, "ngFor", "ngForOf"], ["class", "docs-crumb-sep", 4, "ngIf"], [1, "docs-crumb-sep"], [1, "docs-result-snippet", 3, "innerHTML"], [1, "docs-result-answer", 3, "click", "innerHTML"]], template: function(e, t) {
    e & 1 && (l(0, "div", 0)(1, "div", 1)(2, "div", 2), b(3, "i", 3)(4, "input", 4), p(5, W, 2, 0, "button", 5), a(), p(6, Q, 5, 2, "div", 6), a(), l(7, "div", 7), p(8, X, 2, 2, "div", 8)(9, Y, 2, 0, "div", 9)(10, Z, 2, 1, "div", 10)(11, ee, 5, 0, "div", 11)(12, ne, 5, 0, "div", 12)(13, le, 2, 1, "ol", 13), a()()), e & 2 && (r(4), s("formControl", t.searchControl), r(), s("ngIf", t.searchControl.value), r(), s("ngIf", t.subjects.length), r(2), s("ngIf", t.searched && !t.loading && !t.errorMessage && t.results.length), r(), s("ngIf", t.loading), r(), s("ngIf", t.errorMessage), r(), s("ngIf", !t.searched && !t.loading), r(), s("ngIf", !t.loading && t.searched && t.results.length === 0 && !t.errorMessage), r(), s("ngIf", t.results.length));
  }, dependencies: [L, F, H, A, R, $, z, V, N, q], styles: [`@charset "UTF-8";



[_nghost-%COMP%] {
  display: block;
  background: #fff;
}
.docs[_ngcontent-%COMP%] {
  --docs-blue: #1a0dab;
  --docs-link: #1a73e8;
  --docs-crumb: #5f6368;
  --docs-snippet: #4d5156;
  --docs-border: #dfe1e5;
  color: #202124;
  font-family: inherit;
  padding-block-end: 2.5rem;
}
.docs-searchbar-wrap[_ngcontent-%COMP%] {
  position: sticky;
  inset-block-start: 0;
  z-index: 2;
  background: #fff;
  padding: 1.25rem 1.5rem 0.85rem;
  border-block-end: 1px solid #ebedf0;
}
.docs-searchbar[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 46px;
  padding-inline: 0.95rem;
  border: 1px solid var(--docs-border);
  border-radius: 24px;
  transition: box-shadow 0.15s ease, border-color 0.15s ease;
}
.docs-searchbar[_ngcontent-%COMP%]:focus-within {
  border-color: rgba(223, 225, 229, 0);
  box-shadow: 0 1px 6px rgba(32, 33, 36, 0.28);
}
.docs-searchbar-icon[_ngcontent-%COMP%] {
  font-size: 1.3rem;
  color: #9aa0a6;
}
.docs-searchbar-input[_ngcontent-%COMP%] {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-size: 1rem;
  color: #202124;
}
.docs-searchbar-input[_ngcontent-%COMP%]::placeholder {
  color: #80868b;
}
.docs-searchbar-clear[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: #70757a;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 50%;
}
.docs-searchbar-clear[_ngcontent-%COMP%]:hover {
  background: #f1f3f4;
}
.docs-filter[_ngcontent-%COMP%] {
  margin-block-start: 0.85rem;
}
.docs-select[_ngcontent-%COMP%] {
  appearance: none;
  border: 1px solid var(--docs-border);
  background: #fff url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%235f6368' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>") no-repeat right 0.75rem center;
  color: #3c4043;
  font-family: inherit;
  font-size: 0.85rem;
  padding: 0.45rem 2.25rem 0.45rem 0.9rem;
  border-radius: 999px;
  cursor: pointer;
  transition: box-shadow 0.15s ease, border-color 0.15s ease;
}
.docs-select[_ngcontent-%COMP%]:hover {
  background-color: #f8f9fa;
}
.docs-select[_ngcontent-%COMP%]:focus {
  outline: none;
  border-color: rgba(223, 225, 229, 0);
  box-shadow: 0 1px 6px rgba(32, 33, 36, 0.28);
}
.docs-body[_ngcontent-%COMP%] {
  padding: 1rem 1.5rem 0;
}
.docs-meta[_ngcontent-%COMP%] {
  color: #70757a;
  font-size: 0.8rem;
  margin-block-end: 1rem;
}
.docs-state[_ngcontent-%COMP%] {
  color: #5f6368;
  font-size: 0.9rem;
  padding-block: 0.75rem;
}
.docs-state--error[_ngcontent-%COMP%] {
  color: #c5221f;
}
.docs-hint[_ngcontent-%COMP%] {
  color: #5f6368;
  font-size: 0.9rem;
  padding-block: 1.5rem;
}
.docs-hint[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {
  color: #3c4043;
  font-style: normal;
  font-weight: 600;
}
.docs-empty[_ngcontent-%COMP%] {
  padding-block: 2rem;
}
.docs-empty-title[_ngcontent-%COMP%] {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 0.25rem;
}
.docs-empty-sub[_ngcontent-%COMP%] {
  color: #5f6368;
  font-size: 0.875rem;
  margin: 0;
}
.docs-results[_ngcontent-%COMP%] {
  list-style: none;
  margin: 0;
  padding: 0;
}
.docs-result[_ngcontent-%COMP%] {
  padding-block: 0.9rem 1.2rem;
}
.docs-result[_ngcontent-%COMP%]    + .docs-result[_ngcontent-%COMP%] {
  border-block-start: 1px solid #f1f3f4;
}
.docs-result-crumb[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  color: var(--docs-crumb);
  font-size: 0.8rem;
  margin-block-end: 0.25rem;
}
.docs-crumb-sep[_ngcontent-%COMP%] {
  margin-inline: 0.4rem;
  color: #bdc1c6;
}
.docs-result-title[_ngcontent-%COMP%] {
  display: inline-block;
  color: var(--docs-blue);
  font-size: 1.2rem;
  line-height: 1.4;
  text-decoration: none;
  cursor: pointer;
  text-wrap: pretty;
}
.docs-result-title[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
.docs-result-title[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--docs-link);
  outline-offset: 2px;
  border-radius: 2px;
}
.docs-result-snippet[_ngcontent-%COMP%] {
  margin-block-start: 0.3rem;
  color: var(--docs-snippet);
  font-size: 0.9rem;
  line-height: 1.58;
  text-wrap: pretty;
}
.docs-result-answer[_ngcontent-%COMP%] {
  margin-block-start: 0.55rem;
  color: #3c4043;
  font-size: 0.92rem;
  line-height: 1.6;
}
.docs-result-toggle[_ngcontent-%COMP%] {
  margin-block-start: 0.45rem;
  border: none;
  background: none;
  color: var(--docs-link);
  font-size: 0.82rem;
  padding: 0;
  cursor: pointer;
}
.docs-result-toggle[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
[_nghost-%COMP%]     mark {
  background: #fde68a;
  color: inherit;
  padding: 0 0.1rem;
  border-radius: 2px;
}
[_nghost-%COMP%]     .docs-result-answer > :first-child {
  margin-top: 0;
}
[_nghost-%COMP%]     .docs-result-answer > :last-child {
  margin-bottom: 0;
}
[_nghost-%COMP%]     .docs-result-answer p {
  margin: 0 0 0.6rem;
}
[_nghost-%COMP%]     .docs-result-answer p:empty, 
[_nghost-%COMP%]     .docs-result-answer p:has(> br:only-child) {
  display: none;
}
[_nghost-%COMP%]     .docs-result-answer ol, 
[_nghost-%COMP%]     .docs-result-answer ul {
  margin: 0 0 0.6rem;
  padding-inline-start: 1.5rem;
}
[_nghost-%COMP%]     .docs-result-answer li {
  margin: 0.2rem 0;
}
[_nghost-%COMP%]     .docs-result-answer li > p {
  margin: 0;
}
[_nghost-%COMP%]     .docs-result-answer a {
  color: #1a73e8;
  text-decoration: none;
}
[_nghost-%COMP%]     .docs-result-answer a:hover {
  text-decoration: underline;
}
[_nghost-%COMP%]     .docs-result-answer img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0.5rem 0;
  border-radius: 4px;
  cursor: zoom-in;
}`] });
};
export { G as DocsDrawerComponent };
