import { a as g } from "./chunk-4XSBQIQD.js";
import { a as t } from "./chunk-PTT3WOP2.js";
import { M as b, ae as f, g as p, ga as c, la as s, qa as o, r as l, x as m } from "./chunk-PUA2KXK5.js";
var n = class a {
  constructor(e) {
    this.http = e;
  }
  getAll() {
    return this.http.get(`${t.baseUrl}${t.systemConfiguration.all}`);
  }
  getById(e) {
    return this.http.get(`${t.baseUrl}${t.systemConfiguration.base}/${e}`);
  }
  getSystemFeatures() {
    let e = t.baseUrl;
    return this.http.get(`${e}${t.systemConfiguration.systemFeaturesAll}`);
  }
  getFeatureFlags() {
    return this.http.get(`${t.baseUrl}${t.systemConfiguration.featureFlags}`);
  }
  getPlatformFeatures() {
    return this.http.get(`${t.baseUrl}${t.systemConfiguration.platformFeatures}`);
  }
  updatePlatformFeatures(e) {
    return this.http.put(`${t.baseUrl}${t.systemConfiguration.platformFeatures}`, e);
  }
  getCommonLookups(e) {
    let r = t.programServiceBaseUrl ?? t.baseUrl;
    return this.http.get(`${r}${t.systemConfiguration.commonLookups}`, { params: { lookupType: e } });
  }
  getTerms(e = true) {
    let r = t.programServiceBaseUrl ?? t.baseUrl;
    return this.http.get(`${r}/system/api/v1/terms`, { params: { activeOnly: e } });
  }
  getTermById(e) {
    let r = t.programServiceBaseUrl ?? t.baseUrl;
    return this.http.get(`${r}/system/api/v1/terms/${e}`);
  }
  createTerm(e) {
    let r = t.programServiceBaseUrl ?? t.baseUrl;
    return this.http.post(`${r}/system/api/v1/terms`, e);
  }
  updateTerm(e, r) {
    let i = t.programServiceBaseUrl ?? t.baseUrl;
    return this.http.put(`${i}/system/api/v1/terms/${e}`, r);
  }
  deleteTerm(e) {
    let r = t.programServiceBaseUrl ?? t.baseUrl;
    return this.http.delete(`${r}/system/api/v1/terms/${e}`);
  }
  save(e) {
    return this.http.post(`${t.baseUrl}${t.systemConfiguration.save}`, e);
  }
  update(e, r) {
    return this.http.put(`${t.baseUrl}${t.systemConfiguration.update}/${e}`, r);
  }
  delete(e) {
    return this.http.delete(`${t.baseUrl}${t.systemConfiguration.delete}/${e}`);
  }
  static \u0275fac = function(r) {
    return new (r || a)(o(f));
  };
  static \u0275prov = s({ token: a, factory: a.\u0275fac, providedIn: "root" });
};
var u = { corporateMode: false, companyPortal: false, parentPortal: false, gamification: false, assessment: false, liveClasses: false, scorm: false }, y = class a2 {
  constructor(e) {
    this.systemConfigurationService = e;
  }
  featuresSubject = new p(u);
  hasLoaded = false;
  load() {
    return this.hasLoaded ? l(this.featuresSubject.value) : this.refresh();
  }
  refresh() {
    return this.systemConfigurationService.getPlatformFeatures().pipe(m((e) => this.toFeatures(e?.data)), c((e) => this.applyFeatures(e)), b(() => (this.applyFeatures(u, false), l(u))));
  }
  applyFeatures(e, r = true) {
    let i = this.hasLoaded && JSON.stringify(this.featuresSubject.value) !== JSON.stringify(e);
    this.featuresSubject.next(e), g(e.corporateMode), this.hasLoaded = r, i && window.location.reload();
  }
  getCompanyPortalEnabled() {
    return this.featuresSubject.value.companyPortal;
  }
  getParentPortalEnabled() {
    return this.featuresSubject.value.parentPortal;
  }
  getCorporateModeEnabled() {
    return this.featuresSubject.value.corporateMode;
  }
  isEnabled(e) {
    return this.featuresSubject.value[e];
  }
  companyPortalEnabled$() {
    return this.featuresSubject.pipe(m((e) => e.companyPortal));
  }
  features$() {
    return this.featuresSubject.asObservable();
  }
  toFeatures(e) {
    let r = e?.corporateMode === true;
    return { corporateMode: r, companyPortal: !r && e?.companyPortal === true, parentPortal: !r && e?.parentPortal === true, gamification: e?.gamification === true, assessment: e?.assessment === true, liveClasses: e?.liveClasses === true, scorm: e?.scorm === true };
  }
  static \u0275fac = function(r) {
    return new (r || a2)(o(n));
  };
  static \u0275prov = s({ token: a2, factory: a2.\u0275fac, providedIn: "root" });
};
export { n as a, y as b };
