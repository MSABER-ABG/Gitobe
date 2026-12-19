import { a as N } from "./chunk-2RCS2FTY.js";
import "./chunk-WJOIPVYG.js";
import { a as p } from "./chunk-PTT3WOP2.js";
import { $a as j, A as U, Ib as z, db as V, eb as k, kf as q, x as E } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { E as $, h as w, m as B } from "./chunk-DHALEJER.js";
import { $b as I, Dc as M, Ec as R, Fc as F, Gd as O, Jb as P, Kc as x, Ma as A, Mc as f, Nb as m, Rd as L, Uc as l, Vc as d, Zb as r, _b as s, ae as D, gc as g, ic as T, la as C, qa as _, qb as n, ra as S, rb as h, va as y, wc as v, xc as u } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import "./chunk-UD2GZIDF.js";
var b = class o {
  constructor(i) {
    this.http = i;
  }
  getAvatars() {
    return this.http.get(`${p.baseUrl}${p.avatarSettings.getAvatars}`);
  }
  getSelectedAvatar() {
    return this.http.get(`${p.baseUrl}${p.avatarSettings.getSelectedAvatar}`);
  }
  getSettings(i) {
    return this.http.get(`${p.baseUrl}${p.avatarSettings.getSettings}/${i}`);
  }
  updateSettings(i) {
    return this.http.put(`${p.baseUrl}${p.avatarSettings.updateSettings}`, i);
  }
  getVoiceSettings() {
    return this.http.get(`${p.baseUrl}${p.avatarSettings.getVoiceSettings}`);
  }
  updateVoiceSetting(i) {
    return this.http.put(`${p.baseUrl}${p.avatarSettings.updateVoiceSetting}`, i);
  }
  static \u0275fac = function(t) {
    return new (t || o)(_(D));
  };
  static \u0275prov = C({ token: o, factory: o.\u0275fac, providedIn: "root" });
};
var Y = (o3) => ({ label: o3 }), Z = (o3) => [o3];
function G(o3, i) {
  if (o3 & 1 && (r(0, "div", 27), v(1), s()), o3 & 2) {
    let t = T();
    n(), u(t.errorMessage);
  }
}
var H = class o2 {
  constructor(i, t, e) {
    this.svc = i;
    this.toastr = t;
    this.translationService = e;
  }
  destroyRef = S(A);
  pageRefreshService = S(N);
  avatars = [];
  avatarDropdownData = [];
  selectedAvatarId = null;
  cameraSettings = "";
  cameraFov = "";
  xPosition = "0";
  yPosition = "0";
  zPosition = "0";
  loading = false;
  saving = false;
  errorMessage = "";
  ngOnInit() {
    this.reloadPageData(), this.pageRefreshService.onMenuRefresh("camera-settings").pipe(U(this.destroyRef)).subscribe(() => this.reloadPageData());
  }
  reloadPageData() {
    this.loadData();
  }
  loadData() {
    this.loading = true, this.errorMessage = "", this.svc.getAvatars().subscribe({ next: (i) => {
      this.avatars = i?.data ?? [], this.avatarDropdownData = this.avatars.map((e) => ({ value: e.id, label: e.name }));
      let t = this.avatars.find((e) => e.isSelected) ?? this.avatars[0];
      t && (this.selectedAvatarId = t.id, this.loadCameraFromAvatar(t)), this.loading = false;
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to load avatars."), this.loading = false;
    } });
  }
  onAvatarSelect(i) {
    this.selectedAvatarId = i;
    let t = this.avatars.find((e) => e.id === i);
    t && this.loadCameraFromAvatar(t);
  }
  loadCameraFromAvatar(i) {
    let t = i.avatarSetting, e = (t?.positionSettings ?? "0,0,0").split(",").map((c) => c.trim());
    this.xPosition = e[0] ?? "0", this.yPosition = e[1] ?? "0", this.zPosition = e[2] ?? "0", this.cameraFov = t?.cameraFov != null ? String(t.cameraFov) : "", this.cameraSettings = t?.cameraSettings ?? "";
  }
  onPositionChange(i, t) {
    i === "x" ? this.xPosition = t : i === "y" ? this.yPosition = t : this.zPosition = t;
  }
  resetPosition() {
    this.xPosition = "0", this.yPosition = "-2.47", this.zPosition = "0";
  }
  save() {
    if (!this.selectedAvatarId) return;
    this.saving = true, this.errorMessage = "";
    let i = { avatarId: this.selectedAvatarId, cameraSettings: this.cameraSettings, cameraFov: Number(this.cameraFov) || 0, positionSettings: `${this.xPosition},${this.yPosition},${this.zPosition}` };
    this.svc.updateSettings(i).subscribe({ next: () => {
      this.toastr.success(this.translationService.translate("Settings updated successfully."), "", { timeOut: 3e3 }), this.saving = false;
    }, error: () => {
      this.errorMessage = this.translationService.translate("Failed to update settings."), this.saving = false;
    } });
  }
  static \u0275fac = function(t) {
    return new (t || o2)(h(b), h(E), h(j));
  };
  static \u0275cmp = y({ type: o2, selectors: [["app-camera-settings"]], standalone: true, features: [x], decls: 50, vars: 51, consts: [[1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], ["class", "alert alert-danger", 4, "ngIf"], [1, "col-md-6", "mb-3"], [1, "card", "h-100"], [1, "card-header"], [1, "mb-0"], [1, "card-body", "row", "g-3"], [1, "col-md-12"], ["inputType", "dropdown", "dropdownOptionId", "value", "dropdownOptionValue", "label", 3, "ngModelChange", "hasLabel", "inputLabel", "inputPlaceholder", "dropdownData", "ngModel"], [1, "col-md-6"], ["inputType", "text", 3, "inputChange", "hasLabel", "inputLabel", "value"], [1, "card-header", "d-flex", "justify-content-between", "align-items-center"], [1, "col-md-4"], ["inputType", "text", "inputLabel", "X", 3, "inputChange", "hasLabel", "value"], ["inputType", "text", "inputLabel", "Y", 3, "inputChange", "hasLabel", "value"], ["inputType", "text", "inputLabel", "Z", 3, "inputChange", "hasLabel", "value"], ["buttonType", "button", "buttonMainStyle", "btn btn-outline-secondary", 3, "btnClick", "buttonText"], [1, "card-body", "d-flex", "justify-content-end"], ["buttonType", "button", "buttonMainStyle", "btn btn-primary", 3, "btnClick", "buttonText", "disabled"], [1, "alert", "alert-danger"]], template: function(t, e) {
    t & 1 && (r(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4)(5, "div", 5)(6, "span", 6), v(7), l(8, "aceTranslate"), s()(), r(9, "div", 7), I(10, "app-breadcrumb", 8), l(11, "aceTranslate"), s()(), P(12, G, 2, 1, "div", 9), r(13, "div", 1)(14, "div", 10)(15, "div", 11)(16, "div", 12)(17, "h6", 13), v(18), l(19, "aceTranslate"), s()(), r(20, "div", 14)(21, "div", 15)(22, "app-input", 16), l(23, "aceTranslate"), l(24, "aceTranslate"), F("ngModelChange", function(a) {
      return R(e.selectedAvatarId, a) || (e.selectedAvatarId = a), a;
    }), g("ngModelChange", function(a) {
      return e.onAvatarSelect(a);
    }), s()(), r(25, "div", 17)(26, "app-input", 18), l(27, "aceTranslate"), g("inputChange", function(a) {
      return e.cameraSettings = a;
    }), s()(), r(28, "div", 17)(29, "app-input", 18), l(30, "aceTranslate"), g("inputChange", function(a) {
      return e.cameraFov = a;
    }), s()()()()(), r(31, "div", 10)(32, "div", 11)(33, "div", 19)(34, "h6", 13), v(35), l(36, "aceTranslate"), s()(), r(37, "div", 14)(38, "div", 20)(39, "app-input", 21), g("inputChange", function(a) {
      return e.onPositionChange("x", a);
    }), s()(), r(40, "div", 20)(41, "app-input", 22), g("inputChange", function(a) {
      return e.onPositionChange("y", a);
    }), s()(), r(42, "div", 20)(43, "app-input", 23), g("inputChange", function(a) {
      return e.onPositionChange("z", a);
    }), s()(), r(44, "app-button", 24), l(45, "aceTranslate"), g("btnClick", function() {
      return e.resetPosition();
    }), s()()()()(), r(46, "div", 25)(47, "app-button", 26), l(48, "aceTranslate"), l(49, "aceTranslate"), g("btnClick", function() {
      return e.save();
    }), s()()()()()()), t & 2 && (n(7), u(d(8, 25, "Camera Settings")), n(3), m("items", f(49, Z, f(47, Y, d(11, 27, "Camera Settings")))), n(2), m("ngIf", e.errorMessage), n(6), u(d(19, 29, "Camera")), n(4), m("hasLabel", true)("inputLabel", d(23, 31, "Select Avatar"))("inputPlaceholder", d(24, 33, "-- Select Avatar --"))("dropdownData", e.avatarDropdownData), M("ngModel", e.selectedAvatarId), n(4), m("hasLabel", true)("inputLabel", d(27, 35, "Camera Settings"))("value", e.cameraSettings), n(3), m("hasLabel", true)("inputLabel", d(30, 37, "Camera FOV"))("value", e.cameraFov), n(6), u(d(36, 39, "Avatar Position")), n(4), m("hasLabel", true)("value", e.xPosition), n(2), m("hasLabel", true)("value", e.yPosition), n(2), m("hasLabel", true)("value", e.zPosition), n(), m("buttonText", d(45, 41, "Reset")), n(3), m("buttonText", e.saving ? d(48, 43, "Saving...") : d(49, 45, "Save"))("disabled", e.saving || e.loading));
  }, dependencies: [L, O, $, w, B, k, z, V, q], styles: [`

.camera-settings-page[_ngcontent-%COMP%]   .position-inputs[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 10px;
  align-items: start;
}
.camera-settings-page[_ngcontent-%COMP%]   .position-inputs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  justify-self: start;
  margin-top: 0;
}
.camera-settings-page[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {
  background-color: #3333ff;
  border-color: #3333ff;
}`] });
};
export { H as CameraSettingsComponent };
