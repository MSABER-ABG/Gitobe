import { $a as W, Ib as ne, Ma as Q, Qa as Y, Ra as Z, Va as J, Wa as X, Xa as K, cb as ee, ib as te, lb as ae } from "./chunk-5S4GQOVQ.js";
import "./chunk-TUP6XBKB.js";
import { D as $, F as H, c as R, e as h, h as q, i as j, n as z, p as G, s as B, v as D } from "./chunk-DHALEJER.js";
import { $b as f, Fa as b, Fd as L, Ga as P, Gd as V, Jb as x, Kc as U, Mb as I, Nb as d, Pb as w, Rd as A, Zb as o, _b as i, dc as M, gc as v, ic as p, kb as T, pc as k, qb as n, qc as F, rb as C, rc as N, va as E, wc as l, xc as u, yc as _ } from "./chunk-PUA2KXK5.js";
import "./chunk-A6QF3ANM.js";
import "./chunk-FK6H3RFT.js";
import "./chunk-DBB42WK6.js";
import { k as S } from "./chunk-UD2GZIDF.js";
var ie = ["fileInput"];
function se(r, g) {
  if (r & 1) {
    let e = M();
    o(0, "aside", 5)(1, "div", 6), f(2, "app-profile-icon", 7), o(3, "button", 8), v("click", function() {
      b(e);
      let a = p();
      return P(a.openFilePicker());
    }), f(4, "app-lucide-icon", 9), i(), o(5, "input", 10, 0), v("change", function(a) {
      b(e);
      let c = p();
      return P(c.onProfileImageSelected(a));
    }), i()(), o(7, "h3"), l(8), i(), o(9, "p"), l(10), i(), o(11, "nav", 11)(12, "button", 12), v("click", function() {
      b(e);
      let a = p();
      return P(a.setActiveTab("profile"));
    }), f(13, "i", 13), o(14, "span"), l(15), i()(), o(16, "button", 12), v("click", function() {
      b(e);
      let a = p();
      return P(a.setActiveTab("preferences"));
    }), f(17, "i", 14), o(18, "span"), l(19), i()(), o(20, "button", 12), v("click", function() {
      b(e);
      let a = p();
      return P(a.setActiveTab("password"));
    }), f(21, "i", 15), o(22, "span"), l(23), i()()()();
  }
  if (r & 2) {
    let e, t = p();
    n(2), d("fullName", t.fullName)("imageUrl", t.profileImageUrl), n(), I("aria-label", t.ts.translate("Upload profile picture")), n(5), u(t.fullName), n(2), u(((e = t.profileForm.get("emailId")) == null ? null : e.value) || t.ts.translate("My Account")), n(2), w("active", t.activeTab === "profile"), n(3), u(t.ts.translate("Profile")), n(), w("active", t.activeTab === "preferences"), n(3), u(t.ts.translate("Preferences")), n(), w("active", t.activeTab === "password"), n(3), u(t.ts.translate("Password"));
  }
}
function le(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("First name is required."), " ");
  }
}
function ce(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Last name is required."), " ");
  }
}
function de(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Username is required."), " ");
  }
}
function pe(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Email is required."), " ");
  }
}
function me(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Enter a valid email address."), " ");
  }
}
function ue(r, g) {
  if (r & 1) {
    let e = M();
    o(0, "form", 16), v("ngSubmit", function() {
      b(e);
      let a = p();
      return P(a.saveProfile());
    }), o(1, "div", 17)(2, "h4"), l(3), i(), o(4, "p"), l(5), i()(), o(6, "div", 18)(7, "label", 19)(8, "span"), l(9), i(), f(10, "input", 20), x(11, le, 2, 1, "small", 21), i(), o(12, "label", 19)(13, "span"), l(14), i(), f(15, "input", 22), x(16, ce, 2, 1, "small", 21), i(), o(17, "label", 19)(18, "span"), l(19), i(), f(20, "input", 23), x(21, de, 2, 1, "small", 21), i(), o(22, "label", 19)(23, "span"), l(24), i(), f(25, "input", 24), x(26, pe, 2, 1, "small", 21)(27, me, 2, 1, "small", 21), i(), o(28, "div", 25), f(29, "app-input", 26), i()(), o(30, "div", 27)(31, "button", 28), l(32), i()()();
  }
  if (r & 2) {
    let e, t, a, c, m, s = p();
    d("formGroup", s.profileForm), n(3), u(s.ts.translate("Profile Information")), n(2), u(s.ts.translate("Update the details attached to your logged in account.")), n(4), u(s.ts.translate("First Name")), n(2), d("ngIf", ((e = s.profileForm.get("firstName")) == null ? null : e.touched) && ((e = s.profileForm.get("firstName")) == null ? null : e.hasError("required"))), n(3), u(s.ts.translate("Last Name")), n(2), d("ngIf", ((t = s.profileForm.get("lastName")) == null ? null : t.touched) && ((t = s.profileForm.get("lastName")) == null ? null : t.hasError("required"))), n(3), u(s.ts.translate("Username")), n(2), d("ngIf", ((a = s.profileForm.get("userName")) == null ? null : a.touched) && ((a = s.profileForm.get("userName")) == null ? null : a.hasError("required"))), n(3), u(s.ts.translate("Email")), n(2), d("ngIf", ((c = s.profileForm.get("emailId")) == null ? null : c.touched) && ((c = s.profileForm.get("emailId")) == null ? null : c.hasError("required"))), n(), d("ngIf", ((m = s.profileForm.get("emailId")) == null ? null : m.touched) && ((m = s.profileForm.get("emailId")) == null ? null : m.hasError("email"))), n(2), d("hasLabel", true)("parentFormGroup", s.profileForm), n(2), d("disabled", s.isSavingProfile || s.isLoadingProfile), n(), _(" ", s.isSavingProfile ? s.ts.translate("Saving...") : s.ts.translate("Save Profile"), " ");
  }
}
function ge(r, g) {
  if (r & 1 && (o(0, "label", 37), f(1, "input", 38)(2, "img", 39), o(3, "span"), l(4), i()()), r & 2) {
    let e = g.$implicit, t = p(2);
    n(), d("value", e.isoCode), n(), d("src", t.languageFlag(e.isoCode), T)("alt", e.languageName), n(2), u(e.languageName);
  }
}
function fe(r, g) {
  if (r & 1) {
    let e = M();
    o(0, "form", 16), v("ngSubmit", function() {
      b(e);
      let a = p();
      return P(a.savePreferences());
    }), o(1, "div", 17)(2, "h4"), l(3), i(), o(4, "p"), l(5), i()(), o(6, "div", 19)(7, "span"), l(8), i(), o(9, "div", 29), x(10, ge, 5, 4, "label", 30), i()(), o(11, "div", 19)(12, "span"), l(13), i(), o(14, "button", 31), v("click", function() {
      b(e);
      let a = p();
      return P(a.togglePreferenceTheme());
    }), o(15, "span", 32), f(16, "i", 33), o(17, "span"), l(18), i()(), o(19, "span", 34), f(20, "span", 35), i()()(), o(21, "div", 27)(22, "button", 36), v("click", function() {
      b(e);
      let a = p();
      return P(a.cancelPreferences());
    }), l(23), i(), o(24, "button", 28), l(25), i()()();
  }
  if (r & 2) {
    let e, t, a = p();
    d("formGroup", a.preferencesForm), n(3), u(a.ts.translate("Language and Style")), n(2), u(a.ts.translate("Choose how the application looks and reads for you.")), n(3), u(a.ts.translate("Preferred Language")), n(2), d("ngForOf", a.availableLanguages), n(3), u(a.ts.translate("Style")), n(), I("aria-checked", ((e = a.preferencesForm.get("theme")) == null ? null : e.value) === "theme2"), n(4), u(a.ts.translate("Dark Mode")), n(), w("active", ((t = a.preferencesForm.get("theme")) == null ? null : t.value) === "theme2"), n(4), _(" ", a.ts.translate("Cancel"), " "), n(), d("disabled", a.isSavingPreferences), n(), _(" ", a.isSavingPreferences ? a.ts.translate("Saving...") : a.ts.translate("Save Preferences"), " ");
  }
}
function he(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Current password is required."), " ");
  }
}
function _e(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("New password is required."), " ");
  }
}
function xe(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Password does not satisfy the configured password policy."), " ");
  }
}
function be(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Confirm password is required."), " ");
  }
}
function Pe(r, g) {
  if (r & 1 && (o(0, "small"), l(1), i()), r & 2) {
    let e = p(2);
    n(), _(" ", e.ts.translate("Password and Confirm Password must match."), " ");
  }
}
function ve(r, g) {
  if (r & 1 && (o(0, "li"), l(1), i()), r & 2) {
    let e = g.$implicit, t = p(3);
    n(), u(t.ts.translate(e));
  }
}
function Ce(r, g) {
  if (r & 1 && (o(0, "div", 44)(1, "strong"), l(2), i(), o(3, "ul"), x(4, ve, 2, 1, "li", 45), i()()), r & 2) {
    let e = p(2);
    n(2), u(e.ts.translate("Password requirements")), n(2), d("ngForOf", e.passwordPolicyRules);
  }
}
function we(r, g) {
  if (r & 1) {
    let e = M();
    o(0, "form", 16), v("ngSubmit", function() {
      b(e);
      let a = p();
      return P(a.updatePassword());
    }), o(1, "div", 17)(2, "h4"), l(3), i(), o(4, "p"), l(5), i()(), o(6, "div", 18)(7, "label", 25)(8, "span"), l(9), i(), f(10, "input", 40), x(11, he, 2, 1, "small", 21), i(), o(12, "label", 19)(13, "span"), l(14), i(), f(15, "input", 41), x(16, _e, 2, 1, "small", 21)(17, xe, 2, 1, "small", 21), i(), o(18, "label", 19)(19, "span"), l(20), i(), f(21, "input", 42), x(22, be, 2, 1, "small", 21)(23, Pe, 2, 1, "small", 21), i()(), x(24, Ce, 5, 2, "div", 43), o(25, "div", 27)(26, "button", 28), l(27), i()()();
  }
  if (r & 2) {
    let e, t, a, c, m, s = p();
    d("formGroup", s.passwordForm), n(3), u(s.ts.translate("Change Password")), n(2), u(s.ts.translate("Use your current password to protect this change.")), n(4), u(s.ts.translate("Current Password")), n(2), d("ngIf", ((e = s.passwordForm.get("oldPassword")) == null ? null : e.touched) && ((e = s.passwordForm.get("oldPassword")) == null ? null : e.hasError("required"))), n(3), u(s.ts.translate("New Password")), n(2), d("ngIf", ((t = s.passwordForm.get("newPassword")) == null ? null : t.touched) && ((t = s.passwordForm.get("newPassword")) == null ? null : t.hasError("required"))), n(), d("ngIf", ((a = s.passwordForm.get("newPassword")) == null ? null : a.touched) && ((a = s.passwordForm.get("newPassword")) == null ? null : a.hasError("passwordPolicy"))), n(3), u(s.ts.translate("Confirm Password")), n(2), d("ngIf", ((c = s.passwordForm.get("confirmPassword")) == null ? null : c.touched) && ((c = s.passwordForm.get("confirmPassword")) == null ? null : c.hasError("required"))), n(), d("ngIf", ((m = s.passwordForm.get("confirmPassword")) == null ? null : m.touched) && s.passwordForm.hasError("passwordMismatch")), n(), d("ngIf", s.passwordPolicyRules == null ? null : s.passwordPolicyRules.length), n(2), d("disabled", s.isUpdatingPassword), n(), _(" ", s.isUpdatingPassword ? s.ts.translate("Updating...") : s.ts.translate("Update Password"), " ");
  }
}
var ke = (() => {
  class r {
    formBuilder;
    appCookieService;
    userConfigService;
    errorHandlerService;
    toastr;
    appLanguageService;
    ts;
    sharedService;
    static MAX_PROFILE_IMAGE_BYTES = 2 * 1024 * 1024;
    static PROFILE_IMAGE_EVENT = "ace-profile-image-updated";
    static PROFILE_UPDATED_EVENT = "ace-user-profile-updated";
    initialTab = "profile";
    passwordOnly = false;
    fileInput;
    activeTab = "profile";
    fullName = "";
    profileImageUrl = "";
    selectedTheme = "theme1";
    savedTheme = "theme1";
    availableLanguages = [];
    selectedLanguageCode = "en";
    isLoadingProfile = false;
    isSavingProfile = false;
    isSavingPreferences = false;
    isUpdatingPassword = false;
    passwordPolicyRules = [];
    profileForm;
    preferencesForm;
    passwordForm;
    constructor(e, t, a, c, m, s, y, O) {
      this.formBuilder = e, this.appCookieService = t, this.userConfigService = a, this.errorHandlerService = c, this.toastr = m, this.appLanguageService = s, this.ts = y, this.sharedService = O, this.profileForm = this.formBuilder.group({ userName: ["", [h.required, h.maxLength(100)]], emailId: ["", [h.required, h.email, h.maxLength(255)]], mobileNumber: ["", [h.maxLength(30)]], firstName: ["", [h.required, h.maxLength(100)]], lastName: ["", [h.required, h.maxLength(100)]] }), this.preferencesForm = this.formBuilder.group({ languageCode: ["en", h.required], theme: ["theme1", h.required] }), this.passwordForm = this.formBuilder.group({ oldPassword: ["", h.required], newPassword: ["", [h.required, this.passwordPolicyValidator()]], confirmPassword: ["", h.required] }, { validators: r.passwordsMatchValidator });
      let re = this.appCookieService.getCookie("firstName") ?? "", oe = this.appCookieService.getCookie("lastName") ?? "";
      this.fullName = `${re} ${oe}`.trim() || this.ts.translate("My Account"), this.profileImageUrl = localStorage.getItem("profileImageUrl") || "";
    }
    ngOnInit() {
      return S(this, null, function* () {
        this.activeTab = this.initialTab, this.savedTheme = localStorage.getItem("selectedTheme") || "theme1", this.selectedTheme = this.savedTheme, this.selectedLanguageCode = localStorage.getItem("appLang") || "en", this.preferencesForm.patchValue({ languageCode: this.selectedLanguageCode, theme: this.selectedTheme }), yield this.initializeLanguages(), this.loadUserProfile(), this.loadPasswordPolicyRules();
      });
    }
    setActiveTab(e) {
      this.activeTab = e, e === "password" && this.loadPasswordPolicyRules();
    }
    openFilePicker() {
      this.fileInput?.nativeElement.click();
    }
    onProfileImageSelected(e) {
      let t = e.target, a = t.files?.[0];
      if (!a) return;
      if (!["image/png", "image/jpeg", "image/webp"].includes(a.type)) {
        this.toastr.error(this.ts.translate("Only PNG, JPG, and WEBP images are allowed.")), t.value = "";
        return;
      }
      if (a.size > r.MAX_PROFILE_IMAGE_BYTES) {
        this.toastr.error(this.ts.translate("Profile picture must be 2 MB or smaller.")), t.value = "";
        return;
      }
      let m = new FileReader();
      m.onload = () => {
        let s = typeof m.result == "string" ? m.result : "";
        if (!s) {
          this.toastr.error(this.ts.translate("Unable to read the selected image.")), t.value = "";
          return;
        }
        this.userConfigService.updateProfileImage({ profileImage: s }).subscribe({ next: (y) => {
          let O = y?.content?.profileImage || s;
          this.profileImageUrl = O, this.storeProfileImage(O), this.dispatchProfileUpdated(), this.toastr.success(this.ts.translate("Profile picture updated successfully.")), t.value = "";
        }, error: (y) => {
          this.errorHandlerService.getMessage(y), t.value = "";
        } });
      }, m.onerror = () => {
        this.toastr.error(this.ts.translate("Unable to read the selected image.")), t.value = "";
      }, m.readAsDataURL(a);
    }
    saveProfile() {
      if (this.profileForm.markAllAsTouched(), this.profileForm.invalid || this.isSavingProfile) return;
      this.isSavingProfile = true;
      let e = this.profileForm.getRawValue();
      this.userConfigService.updateProfile(e).subscribe({ next: (t) => {
        let a = t?.content || e, c = e.emailId && a.emailId && e.emailId.toLowerCase() !== a.emailId.toLowerCase();
        this.applyProfile(a), this.toastr.success(this.ts.translate(c ? "Profile updated. A verification link was sent to the new email address." : "Profile updated successfully.")), this.isSavingProfile = false;
      }, error: (t) => {
        this.isSavingProfile = false, this.errorHandlerService.getMessage(t);
      } });
    }
    savePreferences() {
      return S(this, null, function* () {
        if (this.preferencesForm.markAllAsTouched(), this.preferencesForm.invalid || this.isSavingPreferences) return;
        let { languageCode: e, theme: t } = this.preferencesForm.getRawValue();
        this.isSavingPreferences = true;
        try {
          t !== this.savedTheme && (localStorage.setItem("selectedTheme", t), this.savedTheme = t, this.selectedTheme = t, this.sharedService.applyTheme(t)), e !== this.selectedLanguageCode && (yield this.appLanguageService.changeLanguage(e), this.selectedLanguageCode = e), this.toastr.success(this.ts.translate("Preferences updated successfully."));
        } catch (a) {
          this.errorHandlerService.getMessage(a);
        } finally {
          this.isSavingPreferences = false;
        }
      });
    }
    cancelPreferences() {
      this.selectedTheme = this.savedTheme, this.preferencesForm.patchValue({ languageCode: this.selectedLanguageCode, theme: this.savedTheme });
    }
    togglePreferenceTheme() {
      let t = this.preferencesForm.get("theme")?.value === "theme2" ? "theme1" : "theme2";
      this.preferencesForm.patchValue({ theme: t }), this.selectedTheme = t, this.savedTheme = t, localStorage.setItem("selectedTheme", t), this.sharedService.applyTheme(t), this.dispatchProfileUpdated();
    }
    updatePassword() {
      if (this.passwordForm.markAllAsTouched(), this.passwordForm.invalid || this.isUpdatingPassword) return;
      let e = this.passwordForm.getRawValue(), t = new ee();
      t.oldPassword = e.oldPassword, t.newPassword = e.newPassword, t.confirmPassword = e.confirmPassword, t.resetPasswordKey = null, this.isUpdatingPassword = true, this.userConfigService.forceUpdatePassword(t).subscribe({ next: (a) => {
        this.persistUpdatedAccessToken(a?.content?.accessToken || a?.content), this.passwordForm.reset(), this.toastr.success(this.ts.translate("Your password has been updated successfully.")), this.isUpdatingPassword = false;
      }, error: (a) => {
        if (this.isUpdatingPassword = false, this.isPasswordPolicyResponse(a)) {
          this.passwordForm.get("newPassword")?.setErrors({ passwordPolicy: true }), this.toastr.error(this.ts.translate("Password does not satisfy the configured password policy.")), this.loadPasswordPolicyRules();
          return;
        }
        this.errorHandlerService.getMessage(a);
      } });
    }
    loadPasswordPolicyRules() {
      this.userConfigService.getPasswordPolicy().subscribe({ next: (e) => {
        this.passwordPolicyRules = Array.isArray(e?.content) ? e.content : [], this.passwordForm.get("newPassword")?.updateValueAndValidity({ emitEvent: false });
      }, error: () => {
        this.passwordPolicyRules = [];
      } });
    }
    languageFlag(e) {
      return this.appLanguageService.getFlagUrl(e);
    }
    initializeLanguages() {
      return S(this, null, function* () {
        try {
          yield this.appLanguageService.initialize(), this.availableLanguages = this.appLanguageService.getLanguages();
          let e = this.appLanguageService.getSelectedLanguage();
          this.selectedLanguageCode = e?.isoCode || this.selectedLanguageCode, this.preferencesForm.patchValue({ languageCode: this.selectedLanguageCode });
        } catch {
          this.availableLanguages = [];
        }
      });
    }
    loadUserProfile() {
      this.isLoadingProfile = true, this.userConfigService.getUserProfile().subscribe({ next: (e) => {
        this.applyProfile(e?.content), this.isLoadingProfile = false;
      }, error: (e) => {
        this.isLoadingProfile = false, this.errorHandlerService.getMessage(e);
      } });
    }
    applyProfile(e) {
      if (!e) return;
      this.profileForm.patchValue({ userName: e.userName || "", emailId: e.emailId || "", mobileNumber: e.mobileNumber || "", firstName: e.firstName || "", lastName: e.lastName || "" });
      let t = e.firstName || "", a = e.lastName || "";
      this.fullName = `${t} ${a}`.trim() || e.userName || this.ts.translate("My Account"), this.profileImageUrl = e.profileImage || this.profileImageUrl || "", this.appCookieService.setCookie("firstName", t, { path: "/" }), this.appCookieService.setCookie("lastName", a, { path: "/" }), this.storeProfileImage(this.profileImageUrl), this.dispatchProfileUpdated();
    }
    storeProfileImage(e) {
      e ? localStorage.setItem("profileImageUrl", e) : localStorage.removeItem("profileImageUrl"), window.dispatchEvent(new CustomEvent(r.PROFILE_IMAGE_EVENT, { detail: e }));
    }
    dispatchProfileUpdated() {
      window.dispatchEvent(new CustomEvent(r.PROFILE_UPDATED_EVENT, { detail: { fullName: this.fullName, profileImage: this.profileImageUrl, theme: localStorage.getItem("selectedTheme") || this.savedTheme } }));
    }
    persistUpdatedAccessToken(e) {
      !e || typeof e != "string" || (this.appCookieService.setCookie("accessToken", e, { path: "/" }), localStorage.getItem("accessToken") && localStorage.setItem("accessToken", e), sessionStorage.getItem("accessToken") && sessionStorage.setItem("accessToken", e));
    }
    isPasswordPolicyResponse(e) {
      let t = JSON.stringify(e?.error ?? e ?? "").toLowerCase();
      return t.includes("password") && (t.includes("policy") || t.includes("previous") || t.includes("history") || t.includes("minimum") || t.includes("maximum") || t.includes("uppercase") || t.includes("lowercase") || t.includes("numeric") || t.includes("special"));
    }
    static passwordsMatchValidator(e) {
      let t = e.get("newPassword")?.value, a = e.get("confirmPassword")?.value;
      return !t || !a || t === a ? null : { passwordMismatch: true };
    }
    passwordPolicyValidator() {
      return (e) => {
        let t = String(e.value ?? "");
        return !t || !this.passwordPolicyRules?.length || this.isPasswordAllowedByDisplayedPolicy(t) ? null : { passwordPolicy: true };
      };
    }
    isPasswordAllowedByDisplayedPolicy(e) {
      for (let t of this.passwordPolicyRules) {
        let a = String(t ?? ""), c = a.toLowerCase(), m = this.extractPolicyNumber(a);
        if (c.includes("minimum") && c.includes("character") && e.length < m || c.includes("maximum") && c.includes("character") && e.length > m || c.includes("uppercase") && this.countMatches(e, /[A-Z]/g) < m || c.includes("lowercase") && this.countMatches(e, /[a-z]/g) < m || (c.includes("numeric") || c.includes("number")) && this.countMatches(e, /\d/g) < m || c.includes("alphabetic") && this.countMatches(e, /[A-Za-z]/g) < m || c.includes("special") && this.countMatches(e, /[^A-Za-z0-9]/g) < m || c.includes("repeated") && this.hasRepeatedCharacters(e, m + 1)) return false;
      }
      return true;
    }
    extractPolicyNumber(e) {
      let t = String(e ?? "").match(/\d+/);
      return t ? Number(t[0]) : 1;
    }
    countMatches(e, t) {
      return e.match(t)?.length ?? 0;
    }
    hasRepeatedCharacters(e, t) {
      if (t <= 1) return false;
      let a = "", c = 0;
      for (let m of e) if (c = m === a ? c + 1 : 1, a = m, c >= t) return true;
      return false;
    }
    static \u0275fac = function(t) {
      return new (t || r)(C($), C(X), C(J), C(ae), C(Z), C(te), C(W), C(K));
    };
    static \u0275cmp = E({ type: r, selectors: [["app-user-profile"]], viewQuery: function(t, a) {
      if (t & 1 && k(ie, 5), t & 2) {
        let c;
        F(c = N()) && (a.fileInput = c.first);
      }
    }, inputs: { initialTab: "initialTab", passwordOnly: "passwordOnly" }, standalone: true, features: [U], decls: 6, vars: 6, consts: [["fileInput", ""], [1, "account-panel"], ["class", "account-summary", 4, "ngIf"], [1, "account-content"], ["class", "account-section", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "account-summary"], [1, "account-avatar"], [3, "fullName", "imageUrl"], ["type", "button", 1, "account-avatar__camera", 3, "click"], ["icon", "lucide~camera~16"], ["type", "file", "accept", "image/png,image/jpeg,image/webp", "hidden", "", 3, "change"], ["aria-label", "Account sections", 1, "account-tabs"], ["type", "button", 3, "click"], [1, "fa-regular", "fa-user"], [1, "fa-solid", "fa-sliders"], [1, "fa-solid", "fa-key"], [1, "account-section", 3, "ngSubmit", "formGroup"], [1, "account-section__header"], [1, "account-form-grid"], [1, "account-field"], ["type", "text", "formControlName", "firstName", "autocomplete", "given-name"], [4, "ngIf"], ["type", "text", "formControlName", "lastName", "autocomplete", "family-name"], ["type", "text", "formControlName", "userName", "autocomplete", "username"], ["type", "email", "formControlName", "emailId", "autocomplete", "email"], [1, "account-field", "account-field--wide"], ["inputLabel", "Mobile Number", "inputType", "intelTelInput", "parentFormControl", "mobileNumber", 3, "hasLabel", "parentFormGroup"], [1, "account-actions"], ["type", "submit", 1, "account-primary", 3, "disabled"], [1, "language-list"], ["class", "language-option", 4, "ngFor", "ngForOf"], ["type", "button", "role", "switch", 1, "account-theme-option", 3, "click"], [1, "account-theme-option__label"], ["aria-hidden", "true", 1, "fa-solid", "fa-moon"], ["aria-hidden", "true", 1, "account-theme-switch"], [1, "account-theme-switch__thumb"], ["type", "button", 1, "account-secondary", 3, "click"], [1, "language-option"], ["type", "radio", "formControlName", "languageCode", 3, "value"], [3, "src", "alt"], ["type", "password", "formControlName", "oldPassword", "autocomplete", "current-password"], ["type", "password", "formControlName", "newPassword", "autocomplete", "new-password"], ["type", "password", "formControlName", "confirmPassword", "autocomplete", "new-password"], ["class", "account-password-policy", 4, "ngIf"], [1, "account-password-policy"], [4, "ngFor", "ngForOf"]], template: function(t, a) {
      t & 1 && (o(0, "div", 1), x(1, se, 24, 14, "aside", 2), o(2, "main", 3), x(3, ue, 33, 16, "form", 4)(4, fe, 26, 13, "form", 4)(5, we, 28, 14, "form", 4), i()()), t & 2 && (w("account-panel--password-only", a.passwordOnly), n(), d("ngIf", !a.passwordOnly), n(2), d("ngIf", a.activeTab === "profile"), n(), d("ngIf", a.activeTab === "preferences"), n(), d("ngIf", a.activeTab === "password"));
    }, dependencies: [A, L, V, H, z, R, G, q, j, B, D, ne, Y, Q], styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}[_nghost-%COMP%]{display:block}.account-panel[_ngcontent-%COMP%]{display:grid;grid-template-columns:260px minmax(0,1fr);gap:20px;padding:4px;color:var(--bs-body-color, #2f384f)}.account-summary[_ngcontent-%COMP%], .account-content[_ngcontent-%COMP%]{border:1px solid var(--bs-border-color, #dfe6f3);border-radius:8px;background:var(--bs-body-bg, #fff)}.account-summary[_ngcontent-%COMP%]{padding:22px 18px;text-align:center}.account-avatar[_ngcontent-%COMP%]{position:relative;width:118px;height:118px;margin:0 auto 18px;border-radius:50%;background:#f3f6fb;border:1px solid #d7e3fb;display:flex;align-items:center;justify-content:center}.account-avatar[_ngcontent-%COMP%]   app-profile-icon[_ngcontent-%COMP%]{transform:scale(2.25)}.account-avatar__camera[_ngcontent-%COMP%]{position:absolute;right:2px;bottom:6px;width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important;border:0;border-radius:50%;background:var(--bs-body-bg, #fff);box-shadow:0 6px 16px #11182729;display:inline-flex;align-items:center;justify-content:center;color:var(--default-color, #3333ff);cursor:pointer;box-sizing:border-box;padding:0!important;z-index:2}.account-avatar__camera[_ngcontent-%COMP%]:hover, .account-avatar__camera[_ngcontent-%COMP%]:focus{background:#f6f8ff}.account-avatar__camera[_ngcontent-%COMP%]   app-lucide-icon[_ngcontent-%COMP%]{width:16px;height:16px;display:inline-flex}[_nghost-%COMP%]     .account-avatar__camera .camera-icon{width:16px!important;height:16px!important}.account-summary[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 6px;font-size:19px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}.account-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--bs-secondary-color, #70829a);font-size:13px;overflow-wrap:anywhere}.account-tabs[_ngcontent-%COMP%]{display:grid;gap:8px;margin-top:24px}.account-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{height:42px;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--bs-body-color, #2f384f);display:flex;align-items:center;gap:10px;padding:0 12px;font-weight:600;text-align:left}.account-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .account-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus, .account-tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{border-color:#3333ff2e;background:#3333ff14;color:var(--default-color, #3333ff)}.account-tabs[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:18px;text-align:center}.account-content[_ngcontent-%COMP%]{min-width:0;padding:24px}.account-section[_ngcontent-%COMP%]{min-height:410px;display:flex;flex-direction:column}.account-section__header[_ngcontent-%COMP%]{margin-bottom:22px}.account-section__header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0 0 6px;font-size:20px;font-weight:700}.account-section__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--bs-secondary-color, #70829a);font-size:14px}.account-form-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.account-field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:7px;margin-bottom:16px;font-size:14px;font-weight:600}.account-field--wide[_ngcontent-%COMP%]{grid-column:1/-1}.account-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .account-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{height:42px;width:100%;padding:8px 12px;border:1px solid var(--bs-border-color, #ced4da);border-radius:6px;background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f);outline:none}.account-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .account-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus{border-color:var(--default-color, #3333ff);box-shadow:0 0 0 3px #3333ff1f}.account-field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#dc3545;font-size:12px;font-weight:400;line-height:1.35}.account-password-policy[_ngcontent-%COMP%]{margin-top:8px;padding:12px 14px;border:1px solid rgba(51,51,255,.14);border-radius:8px;background:#3333ff0d;color:var(--bs-body-color, #2f384f);font-size:12px}.account-password-policy[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:8px 0 0;padding-left:18px;color:var(--bs-secondary-color, #637083)}.language-list[_ngcontent-%COMP%], .theme-list[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.language-option[_ngcontent-%COMP%], .theme-tile[_ngcontent-%COMP%]{min-height:54px;border:1px solid var(--bs-border-color, #d9e1ef);border-radius:8px;background:var(--bs-body-bg, #fff);display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;font-weight:600}.language-option[_ngcontent-%COMP%]:has(input:checked), .theme-tile.active[_ngcontent-%COMP%]{border-color:var(--default-color, #3333ff);box-shadow:0 0 0 3px #3333ff1a}.language-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .theme-tile[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:16px;height:16px;flex:0 0 auto}.language-option[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:24px;height:18px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px #2538581f}.theme-tile__swatch[_ngcontent-%COMP%]{width:34px;height:34px;border-radius:7px;border:1px solid rgba(0,0,0,.08);flex:0 0 auto}.theme-tile__swatch--light[_ngcontent-%COMP%]{background:linear-gradient(180deg,#f8fbff,#dbe6ff)}.theme-tile__swatch--dark[_ngcontent-%COMP%]{background:linear-gradient(180deg,#2d3340,#0f141e)}.account-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:10px;margin-top:auto;padding-top:18px;border-top:1px solid var(--bs-border-color, #edf1f7)}.account-primary[_ngcontent-%COMP%], .account-secondary[_ngcontent-%COMP%]{min-width:132px;height:40px;padding:0 14px;border-radius:6px;font-size:14px;font-weight:700}.account-primary[_ngcontent-%COMP%]{border:1px solid var(--default-color, #3333ff);background:var(--default-color, #3333ff);color:#fff}.account-secondary[_ngcontent-%COMP%]{border:1px solid var(--bs-border-color, #ced4da);background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f)}.account-primary[_ngcontent-%COMP%]:disabled, .account-secondary[_ngcontent-%COMP%]:disabled{cursor:not-allowed;opacity:.7}@media (max-width: 900px){.account-panel[_ngcontent-%COMP%]{grid-template-columns:1fr}.account-tabs[_ngcontent-%COMP%]{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width: 640px){.account-content[_ngcontent-%COMP%]{padding:18px}.account-form-grid[_ngcontent-%COMP%], .language-list[_ngcontent-%COMP%], .theme-list[_ngcontent-%COMP%], .account-tabs[_ngcontent-%COMP%]{grid-template-columns:1fr}.account-actions[_ngcontent-%COMP%]{flex-direction:column-reverse}.account-primary[_ngcontent-%COMP%], .account-secondary[_ngcontent-%COMP%]{width:100%}}.account-theme-option[_ngcontent-%COMP%]{width:100%;min-height:54px;padding:10px 12px;border:1px solid var(--bs-border-color, #d9e1ef);border-radius:8px;background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.account-theme-option__label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:10px;font-weight:600}.account-theme-option__label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:20px;color:var(--default-color, #3333ff);text-align:center}.account-theme-switch[_ngcontent-%COMP%]{position:relative;display:inline-flex;width:38px;height:22px;flex:0 0 38px;align-items:center;padding:2px;border:1px solid var(--ace-input-border, #cfd6df);border-radius:999px;background:var(--ace-hover-bg, #eef2f7);transition:background-color .18s ease,border-color .18s ease}.account-theme-switch__thumb[_ngcontent-%COMP%]{width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0f172a33;transition:transform .18s ease}.account-theme-switch.active[_ngcontent-%COMP%]{border-color:var(--default-color, #3333ff);background:var(--default-color, #3333ff)}.account-theme-switch.active[_ngcontent-%COMP%]   .account-theme-switch__thumb[_ngcontent-%COMP%]{transform:translate(16px)}.account-panel--password-only[_ngcontent-%COMP%]{display:block;padding:0}.account-panel--password-only[_ngcontent-%COMP%]   .account-content[_ngcontent-%COMP%]{padding:6px 4px 2px}.account-panel--password-only[_ngcontent-%COMP%]   .account-section[_ngcontent-%COMP%]{min-height:0}.account-panel--password-only[_ngcontent-%COMP%]   .account-actions[_ngcontent-%COMP%]{margin-top:4px;border:0;background:transparent}"] });
  }
  return r;
})();
export { ke as UserProfileComponent };
