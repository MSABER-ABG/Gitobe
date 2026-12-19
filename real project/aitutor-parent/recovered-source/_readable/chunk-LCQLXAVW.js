import {
  AceNotificationService,
  AppCookieService,
  AppLanguageService,
  ButtonComponent,
  ChangePasswordDTO,
  CommonModule,
  Component,
  DefaultValueAccessor,
  ErrorHandlerService,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  Input,
  InputComponent,
  LucideIconComponent,
  NgControlStatus,
  NgControlStatusGroup,
  NgForOf,
  NgIf,
  ProfileIconComponent,
  RadioControlValueAccessor,
  ReactiveFormsModule,
  SharedService,
  TranslationService,
  UserConfigService,
  Validators,
  ViewChild,
  setClassMetadata,
  \u0275NgNoValidate,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275attribute,
  \u0275\u0275classProp,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275loadQuery,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275queryRefresh,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275sanitizeUrl,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275viewQuery
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async
} from "./chunk-SNAWSAZB.js";
var _c0 = ["fileInput"];
function UserProfileComponent_aside_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aside", 5)(1, "div", 6);
    \u0275\u0275element(2, "app-profile-icon", 7);
    \u0275\u0275elementStart(3, "button", 8);
    \u0275\u0275listener("click", function UserProfileComponent_aside_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openFilePicker());
    });
    \u0275\u0275element(4, "app-lucide-icon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 10, 0);
    \u0275\u0275listener("change", function UserProfileComponent_aside_1_Template_input_change_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onProfileImageSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "h3");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "nav", 11)(12, "button", 12);
    \u0275\u0275listener("click", function UserProfileComponent_aside_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setActiveTab("profile"));
    });
    \u0275\u0275element(13, "i", 13);
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "button", 12);
    \u0275\u0275listener("click", function UserProfileComponent_aside_1_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setActiveTab("preferences"));
    });
    \u0275\u0275element(17, "i", 14);
    \u0275\u0275elementStart(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "button", 12);
    \u0275\u0275listener("click", function UserProfileComponent_aside_1_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.setActiveTab("password"));
    });
    \u0275\u0275element(21, "i", 15);
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("fullName", ctx_r1.fullName)("imageUrl", ctx_r1.profileImageUrl);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", ctx_r1.ts.translate("Upload profile picture"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.fullName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(((tmp_6_0 = ctx_r1.profileForm.get("emailId")) == null ? null : tmp_6_0.value) || ctx_r1.ts.translate("My Account"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.activeTab === "profile");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Profile"));
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activeTab === "preferences");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Preferences"));
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r1.activeTab === "password");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Password"));
  }
}
function UserProfileComponent_form_3_small_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("First name is required."), " ");
  }
}
function UserProfileComponent_form_3_small_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Last name is required."), " ");
  }
}
function UserProfileComponent_form_3_small_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Username is required."), " ");
  }
}
function UserProfileComponent_form_3_small_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Email is required."), " ");
  }
}
function UserProfileComponent_form_3_small_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Enter a valid email address."), " ");
  }
}
function UserProfileComponent_form_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 16);
    \u0275\u0275listener("ngSubmit", function UserProfileComponent_form_3_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveProfile());
    });
    \u0275\u0275elementStart(1, "div", 17)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 18)(7, "label", 19)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 20);
    \u0275\u0275template(11, UserProfileComponent_form_3_small_11_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "label", 19)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 22);
    \u0275\u0275template(16, UserProfileComponent_form_3_small_16_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "label", 19)(18, "span");
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "input", 23);
    \u0275\u0275template(21, UserProfileComponent_form_3_small_21_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "label", 19)(23, "span");
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275element(25, "input", 24);
    \u0275\u0275template(26, UserProfileComponent_form_3_small_26_Template, 2, 1, "small", 21)(27, UserProfileComponent_form_3_small_27_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 25);
    \u0275\u0275element(29, "app-input", 26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 27)(31, "button", 28);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    let tmp_9_0;
    let tmp_11_0;
    let tmp_12_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.profileForm);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Profile Information"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Update the details attached to your logged in account."));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("First Name"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_5_0 = ctx_r1.profileForm.get("firstName")) == null ? null : tmp_5_0.touched) && ((tmp_5_0 = ctx_r1.profileForm.get("firstName")) == null ? null : tmp_5_0.hasError("required")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Last Name"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_7_0 = ctx_r1.profileForm.get("lastName")) == null ? null : tmp_7_0.touched) && ((tmp_7_0 = ctx_r1.profileForm.get("lastName")) == null ? null : tmp_7_0.hasError("required")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Username"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_9_0 = ctx_r1.profileForm.get("userName")) == null ? null : tmp_9_0.touched) && ((tmp_9_0 = ctx_r1.profileForm.get("userName")) == null ? null : tmp_9_0.hasError("required")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Email"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_11_0 = ctx_r1.profileForm.get("emailId")) == null ? null : tmp_11_0.touched) && ((tmp_11_0 = ctx_r1.profileForm.get("emailId")) == null ? null : tmp_11_0.hasError("required")));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_12_0 = ctx_r1.profileForm.get("emailId")) == null ? null : tmp_12_0.touched) && ((tmp_12_0 = ctx_r1.profileForm.get("emailId")) == null ? null : tmp_12_0.hasError("email")));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("parentFormGroup", ctx_r1.profileForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSavingProfile || ctx_r1.isLoadingProfile);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSavingProfile ? ctx_r1.ts.translate("Saving...") : ctx_r1.ts.translate("Save Profile"), " ");
  }
}
function UserProfileComponent_form_4_label_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 37);
    \u0275\u0275element(1, "input", 38)(2, "img", 39);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const language_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("value", language_r5.isoCode);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.languageFlag(language_r5.isoCode), \u0275\u0275sanitizeUrl)("alt", language_r5.languageName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(language_r5.languageName);
  }
}
function UserProfileComponent_form_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 16);
    \u0275\u0275listener("ngSubmit", function UserProfileComponent_form_4_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.savePreferences());
    });
    \u0275\u0275elementStart(1, "div", 17)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 19)(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 29);
    \u0275\u0275template(10, UserProfileComponent_form_4_label_10_Template, 5, 4, "label", 30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 19)(12, "span");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 31);
    \u0275\u0275listener("click", function UserProfileComponent_form_4_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.togglePreferenceTheme());
    });
    \u0275\u0275elementStart(15, "span", 32);
    \u0275\u0275element(16, "i", 33);
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "span", 34);
    \u0275\u0275element(20, "span", 35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 27)(22, "button", 36);
    \u0275\u0275listener("click", function UserProfileComponent_form_4_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelPreferences());
    });
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 28);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_9_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.preferencesForm);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Language and Style"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Choose how the application looks and reads for you."));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Preferred Language"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.availableLanguages);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Style"));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-checked", ((tmp_7_0 = ctx_r1.preferencesForm.get("theme")) == null ? null : tmp_7_0.value) === "theme2");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Dark Mode"));
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ((tmp_9_0 = ctx_r1.preferencesForm.get("theme")) == null ? null : tmp_9_0.value) === "theme2");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Cancel"), " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isSavingPreferences);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isSavingPreferences ? ctx_r1.ts.translate("Saving...") : ctx_r1.ts.translate("Save Preferences"), " ");
  }
}
function UserProfileComponent_form_5_small_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Current password is required."), " ");
  }
}
function UserProfileComponent_form_5_small_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("New password is required."), " ");
  }
}
function UserProfileComponent_form_5_small_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Password does not satisfy the configured password policy."), " ");
  }
}
function UserProfileComponent_form_5_small_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Confirm password is required."), " ");
  }
}
function UserProfileComponent_form_5_small_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "small");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.ts.translate("Password and Confirm Password must match."), " ");
  }
}
function UserProfileComponent_form_5_div_24_li_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const rule_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.ts.translate(rule_r7));
  }
}
function UserProfileComponent_form_5_div_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul");
    \u0275\u0275template(4, UserProfileComponent_form_5_div_24_li_4_Template, 2, 1, "li", 45);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Password requirements"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.passwordPolicyRules);
  }
}
function UserProfileComponent_form_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 16);
    \u0275\u0275listener("ngSubmit", function UserProfileComponent_form_5_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.updatePassword());
    });
    \u0275\u0275elementStart(1, "div", 17)(2, "h4");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 18)(7, "label", 25)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 40);
    \u0275\u0275template(11, UserProfileComponent_form_5_small_11_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "label", 19)(13, "span");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "input", 41);
    \u0275\u0275template(16, UserProfileComponent_form_5_small_16_Template, 2, 1, "small", 21)(17, UserProfileComponent_form_5_small_17_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "label", 19)(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275element(21, "input", 42);
    \u0275\u0275template(22, UserProfileComponent_form_5_small_22_Template, 2, 1, "small", 21)(23, UserProfileComponent_form_5_small_23_Template, 2, 1, "small", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(24, UserProfileComponent_form_5_div_24_Template, 5, 2, "div", 43);
    \u0275\u0275elementStart(25, "div", 27)(26, "button", 28);
    \u0275\u0275text(27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_7_0;
    let tmp_8_0;
    let tmp_10_0;
    let tmp_11_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.passwordForm);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Change Password"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Use your current password to protect this change."));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Current Password"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_5_0 = ctx_r1.passwordForm.get("oldPassword")) == null ? null : tmp_5_0.touched) && ((tmp_5_0 = ctx_r1.passwordForm.get("oldPassword")) == null ? null : tmp_5_0.hasError("required")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("New Password"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_7_0 = ctx_r1.passwordForm.get("newPassword")) == null ? null : tmp_7_0.touched) && ((tmp_7_0 = ctx_r1.passwordForm.get("newPassword")) == null ? null : tmp_7_0.hasError("required")));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_8_0 = ctx_r1.passwordForm.get("newPassword")) == null ? null : tmp_8_0.touched) && ((tmp_8_0 = ctx_r1.passwordForm.get("newPassword")) == null ? null : tmp_8_0.hasError("passwordPolicy")));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.ts.translate("Confirm Password"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ((tmp_10_0 = ctx_r1.passwordForm.get("confirmPassword")) == null ? null : tmp_10_0.touched) && ((tmp_10_0 = ctx_r1.passwordForm.get("confirmPassword")) == null ? null : tmp_10_0.hasError("required")));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ((tmp_11_0 = ctx_r1.passwordForm.get("confirmPassword")) == null ? null : tmp_11_0.touched) && ctx_r1.passwordForm.hasError("passwordMismatch"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.passwordPolicyRules == null ? null : ctx_r1.passwordPolicyRules.length);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isUpdatingPassword);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.isUpdatingPassword ? ctx_r1.ts.translate("Updating...") : ctx_r1.ts.translate("Update Password"), " ");
  }
}
var UserProfileComponent = class _UserProfileComponent {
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
  constructor(formBuilder, appCookieService, userConfigService, errorHandlerService, toastr, appLanguageService, ts, sharedService) {
    this.formBuilder = formBuilder;
    this.appCookieService = appCookieService;
    this.userConfigService = userConfigService;
    this.errorHandlerService = errorHandlerService;
    this.toastr = toastr;
    this.appLanguageService = appLanguageService;
    this.ts = ts;
    this.sharedService = sharedService;
    this.profileForm = this.formBuilder.group({
      userName: ["", [Validators.required, Validators.maxLength(100)]],
      emailId: ["", [Validators.required, Validators.email, Validators.maxLength(255)]],
      mobileNumber: ["", [Validators.maxLength(30)]],
      firstName: ["", [Validators.required, Validators.maxLength(100)]],
      lastName: ["", [Validators.required, Validators.maxLength(100)]]
    });
    this.preferencesForm = this.formBuilder.group({
      languageCode: ["en", Validators.required],
      theme: ["theme1", Validators.required]
    });
    this.passwordForm = this.formBuilder.group({
      oldPassword: ["", Validators.required],
      newPassword: ["", [Validators.required, this.passwordPolicyValidator()]],
      confirmPassword: ["", Validators.required]
    }, {
      validators: _UserProfileComponent.passwordsMatchValidator
    });
    const firstName = this.appCookieService.getCookie("firstName") ?? "";
    const lastName = this.appCookieService.getCookie("lastName") ?? "";
    this.fullName = `${firstName} ${lastName}`.trim() || this.ts.translate("My Account");
    this.profileImageUrl = localStorage.getItem("profileImageUrl") || "";
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.activeTab = this.initialTab;
      this.savedTheme = localStorage.getItem("selectedTheme") || "theme1";
      this.selectedTheme = this.savedTheme;
      this.selectedLanguageCode = localStorage.getItem("appLang") || "en";
      this.preferencesForm.patchValue({
        languageCode: this.selectedLanguageCode,
        theme: this.selectedTheme
      });
      yield this.initializeLanguages();
      this.loadUserProfile();
      this.loadPasswordPolicyRules();
    });
  }
  setActiveTab(tab) {
    this.activeTab = tab;
    if (tab === "password") {
      this.loadPasswordPolicyRules();
    }
  }
  openFilePicker() {
    this.fileInput?.nativeElement.click();
  }
  onProfileImageSelected(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    const supportedTypes = ["image/png", "image/jpeg", "image/webp"];
    if (!supportedTypes.includes(file.type)) {
      this.toastr.error(this.ts.translate("Only PNG, JPG, and WEBP images are allowed."));
      input.value = "";
      return;
    }
    if (file.size > _UserProfileComponent.MAX_PROFILE_IMAGE_BYTES) {
      this.toastr.error(this.ts.translate("Profile picture must be 2 MB or smaller."));
      input.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const profileImage = typeof reader.result === "string" ? reader.result : "";
      if (!profileImage) {
        this.toastr.error(this.ts.translate("Unable to read the selected image."));
        input.value = "";
        return;
      }
      this.userConfigService.updateProfileImage({
        profileImage
      }).subscribe({
        next: (response) => {
          const imageUrl = response?.content?.profileImage || profileImage;
          this.profileImageUrl = imageUrl;
          this.storeProfileImage(imageUrl);
          this.dispatchProfileUpdated();
          this.toastr.success(this.ts.translate("Profile picture updated successfully."));
          input.value = "";
        },
        error: (error) => {
          this.errorHandlerService.getMessage(error);
          input.value = "";
        }
      });
    };
    reader.onerror = () => {
      this.toastr.error(this.ts.translate("Unable to read the selected image."));
      input.value = "";
    };
    reader.readAsDataURL(file);
  }
  saveProfile() {
    this.profileForm.markAllAsTouched();
    if (this.profileForm.invalid || this.isSavingProfile) {
      return;
    }
    this.isSavingProfile = true;
    const requestedProfile = this.profileForm.getRawValue();
    this.userConfigService.updateProfile(requestedProfile).subscribe({
      next: (response) => {
        const profile = response?.content || requestedProfile;
        const verificationRequested = requestedProfile.emailId && profile.emailId && requestedProfile.emailId.toLowerCase() !== profile.emailId.toLowerCase();
        this.applyProfile(profile);
        this.toastr.success(this.ts.translate(verificationRequested ? "Profile updated. A verification link was sent to the new email address." : "Profile updated successfully."));
        this.isSavingProfile = false;
      },
      error: (error) => {
        this.isSavingProfile = false;
        this.errorHandlerService.getMessage(error);
      }
    });
  }
  savePreferences() {
    return __async(this, null, function* () {
      this.preferencesForm.markAllAsTouched();
      if (this.preferencesForm.invalid || this.isSavingPreferences) {
        return;
      }
      const {
        languageCode,
        theme
      } = this.preferencesForm.getRawValue();
      this.isSavingPreferences = true;
      try {
        if (theme !== this.savedTheme) {
          localStorage.setItem("selectedTheme", theme);
          this.savedTheme = theme;
          this.selectedTheme = theme;
          this.sharedService.applyTheme(theme);
        }
        if (languageCode !== this.selectedLanguageCode) {
          yield this.appLanguageService.changeLanguage(languageCode);
          this.selectedLanguageCode = languageCode;
        }
        this.toastr.success(this.ts.translate("Preferences updated successfully."));
      } catch (error) {
        this.errorHandlerService.getMessage(error);
      } finally {
        this.isSavingPreferences = false;
      }
    });
  }
  cancelPreferences() {
    this.selectedTheme = this.savedTheme;
    this.preferencesForm.patchValue({
      languageCode: this.selectedLanguageCode,
      theme: this.savedTheme
    });
  }
  togglePreferenceTheme() {
    const currentTheme = this.preferencesForm.get("theme")?.value;
    const nextTheme = currentTheme === "theme2" ? "theme1" : "theme2";
    this.preferencesForm.patchValue({
      theme: nextTheme
    });
    this.selectedTheme = nextTheme;
    this.savedTheme = nextTheme;
    localStorage.setItem("selectedTheme", nextTheme);
    this.sharedService.applyTheme(nextTheme);
    this.dispatchProfileUpdated();
  }
  updatePassword() {
    this.passwordForm.markAllAsTouched();
    if (this.passwordForm.invalid || this.isUpdatingPassword) {
      return;
    }
    const formValue = this.passwordForm.getRawValue();
    const changePassword = new ChangePasswordDTO();
    changePassword.oldPassword = formValue.oldPassword;
    changePassword.newPassword = formValue.newPassword;
    changePassword.confirmPassword = formValue.confirmPassword;
    changePassword.resetPasswordKey = null;
    this.isUpdatingPassword = true;
    this.userConfigService.forceUpdatePassword(changePassword).subscribe({
      next: (response) => {
        this.persistUpdatedAccessToken(response?.content?.accessToken || response?.content);
        this.passwordForm.reset();
        this.toastr.success(this.ts.translate("Your password has been updated successfully."));
        this.isUpdatingPassword = false;
      },
      error: (error) => {
        this.isUpdatingPassword = false;
        if (this.isPasswordPolicyResponse(error)) {
          this.passwordForm.get("newPassword")?.setErrors({
            passwordPolicy: true
          });
          this.toastr.error(this.ts.translate("Password does not satisfy the configured password policy."));
          this.loadPasswordPolicyRules();
          return;
        }
        this.errorHandlerService.getMessage(error);
      }
    });
  }
  loadPasswordPolicyRules() {
    this.userConfigService.getPasswordPolicy().subscribe({
      next: (response) => {
        this.passwordPolicyRules = Array.isArray(response?.content) ? response.content : [];
        this.passwordForm.get("newPassword")?.updateValueAndValidity({
          emitEvent: false
        });
      },
      error: () => {
        this.passwordPolicyRules = [];
      }
    });
  }
  languageFlag(languageCode) {
    return this.appLanguageService.getFlagUrl(languageCode);
  }
  initializeLanguages() {
    return __async(this, null, function* () {
      try {
        yield this.appLanguageService.initialize();
        this.availableLanguages = this.appLanguageService.getLanguages();
        const selectedLanguage = this.appLanguageService.getSelectedLanguage();
        this.selectedLanguageCode = selectedLanguage?.isoCode || this.selectedLanguageCode;
        this.preferencesForm.patchValue({
          languageCode: this.selectedLanguageCode
        });
      } catch {
        this.availableLanguages = [];
      }
    });
  }
  loadUserProfile() {
    this.isLoadingProfile = true;
    this.userConfigService.getUserProfile().subscribe({
      next: (response) => {
        this.applyProfile(response?.content);
        this.isLoadingProfile = false;
      },
      error: (error) => {
        this.isLoadingProfile = false;
        this.errorHandlerService.getMessage(error);
      }
    });
  }
  applyProfile(profile) {
    if (!profile) {
      return;
    }
    this.profileForm.patchValue({
      userName: profile.userName || "",
      emailId: profile.emailId || "",
      mobileNumber: profile.mobileNumber || "",
      firstName: profile.firstName || "",
      lastName: profile.lastName || ""
    });
    const firstName = profile.firstName || "";
    const lastName = profile.lastName || "";
    this.fullName = `${firstName} ${lastName}`.trim() || profile.userName || this.ts.translate("My Account");
    this.profileImageUrl = profile.profileImage || this.profileImageUrl || "";
    this.appCookieService.setCookie("firstName", firstName, {
      path: "/"
    });
    this.appCookieService.setCookie("lastName", lastName, {
      path: "/"
    });
    this.storeProfileImage(this.profileImageUrl);
    this.dispatchProfileUpdated();
  }
  storeProfileImage(imageUrl) {
    if (imageUrl) {
      localStorage.setItem("profileImageUrl", imageUrl);
    } else {
      localStorage.removeItem("profileImageUrl");
    }
    window.dispatchEvent(new CustomEvent(_UserProfileComponent.PROFILE_IMAGE_EVENT, {
      detail: imageUrl
    }));
  }
  dispatchProfileUpdated() {
    window.dispatchEvent(new CustomEvent(_UserProfileComponent.PROFILE_UPDATED_EVENT, {
      detail: {
        fullName: this.fullName,
        profileImage: this.profileImageUrl,
        theme: localStorage.getItem("selectedTheme") || this.savedTheme
      }
    }));
  }
  persistUpdatedAccessToken(accessToken) {
    if (!accessToken || typeof accessToken !== "string") {
      return;
    }
    this.appCookieService.setCookie("accessToken", accessToken, {
      path: "/"
    });
    if (localStorage.getItem("accessToken")) {
      localStorage.setItem("accessToken", accessToken);
    }
    if (sessionStorage.getItem("accessToken")) {
      sessionStorage.setItem("accessToken", accessToken);
    }
  }
  isPasswordPolicyResponse(error) {
    const responseText = JSON.stringify(error?.error ?? error ?? "").toLowerCase();
    return responseText.includes("password") && (responseText.includes("policy") || responseText.includes("previous") || responseText.includes("history") || responseText.includes("minimum") || responseText.includes("maximum") || responseText.includes("uppercase") || responseText.includes("lowercase") || responseText.includes("numeric") || responseText.includes("special"));
  }
  static passwordsMatchValidator(control) {
    const newPassword = control.get("newPassword")?.value;
    const confirmPassword = control.get("confirmPassword")?.value;
    if (!newPassword || !confirmPassword || newPassword === confirmPassword) {
      return null;
    }
    return {
      passwordMismatch: true
    };
  }
  passwordPolicyValidator() {
    return (control) => {
      const value = String(control.value ?? "");
      if (!value || !this.passwordPolicyRules?.length) {
        return null;
      }
      return this.isPasswordAllowedByDisplayedPolicy(value) ? null : {
        passwordPolicy: true
      };
    };
  }
  isPasswordAllowedByDisplayedPolicy(password) {
    for (const policy of this.passwordPolicyRules) {
      const rule = String(policy ?? "");
      const lowerRule = rule.toLowerCase();
      const count = this.extractPolicyNumber(rule);
      if (lowerRule.includes("minimum") && lowerRule.includes("character") && password.length < count) {
        return false;
      }
      if (lowerRule.includes("maximum") && lowerRule.includes("character") && password.length > count) {
        return false;
      }
      if (lowerRule.includes("uppercase") && this.countMatches(password, /[A-Z]/g) < count) {
        return false;
      }
      if (lowerRule.includes("lowercase") && this.countMatches(password, /[a-z]/g) < count) {
        return false;
      }
      if ((lowerRule.includes("numeric") || lowerRule.includes("number")) && this.countMatches(password, /\d/g) < count) {
        return false;
      }
      if (lowerRule.includes("alphabetic") && this.countMatches(password, /[A-Za-z]/g) < count) {
        return false;
      }
      if (lowerRule.includes("special") && this.countMatches(password, /[^A-Za-z0-9]/g) < count) {
        return false;
      }
      if (lowerRule.includes("repeated") && this.hasRepeatedCharacters(password, count + 1)) {
        return false;
      }
    }
    return true;
  }
  extractPolicyNumber(policy) {
    const match = String(policy ?? "").match(/\d+/);
    return match ? Number(match[0]) : 1;
  }
  countMatches(value, expression) {
    return value.match(expression)?.length ?? 0;
  }
  hasRepeatedCharacters(value, limit) {
    if (limit <= 1) {
      return false;
    }
    let previous = "";
    let count = 0;
    for (const character of value) {
      count = character === previous ? count + 1 : 1;
      previous = character;
      if (count >= limit) {
        return true;
      }
    }
    return false;
  }
  static \u0275fac = function UserProfileComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AppCookieService), \u0275\u0275directiveInject(UserConfigService), \u0275\u0275directiveInject(ErrorHandlerService), \u0275\u0275directiveInject(AceNotificationService), \u0275\u0275directiveInject(AppLanguageService), \u0275\u0275directiveInject(TranslationService), \u0275\u0275directiveInject(SharedService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _UserProfileComponent,
    selectors: [["app-user-profile"]],
    viewQuery: function UserProfileComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.fileInput = _t.first);
      }
    },
    inputs: {
      initialTab: "initialTab",
      passwordOnly: "passwordOnly"
    },
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 6,
    vars: 6,
    consts: [["fileInput", ""], [1, "account-panel"], ["class", "account-summary", 4, "ngIf"], [1, "account-content"], ["class", "account-section", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "account-summary"], [1, "account-avatar"], [3, "fullName", "imageUrl"], ["type", "button", 1, "account-avatar__camera", 3, "click"], ["icon", "lucide~camera~16"], ["type", "file", "accept", "image/png,image/jpeg,image/webp", "hidden", "", 3, "change"], ["aria-label", "Account sections", 1, "account-tabs"], ["type", "button", 3, "click"], [1, "fa-regular", "fa-user"], [1, "fa-solid", "fa-sliders"], [1, "fa-solid", "fa-key"], [1, "account-section", 3, "ngSubmit", "formGroup"], [1, "account-section__header"], [1, "account-form-grid"], [1, "account-field"], ["type", "text", "formControlName", "firstName", "autocomplete", "given-name"], [4, "ngIf"], ["type", "text", "formControlName", "lastName", "autocomplete", "family-name"], ["type", "text", "formControlName", "userName", "autocomplete", "username"], ["type", "email", "formControlName", "emailId", "autocomplete", "email"], [1, "account-field", "account-field--wide"], ["inputLabel", "Mobile Number", "inputType", "intelTelInput", "parentFormControl", "mobileNumber", 3, "hasLabel", "parentFormGroup"], [1, "account-actions"], ["type", "submit", 1, "account-primary", 3, "disabled"], [1, "language-list"], ["class", "language-option", 4, "ngFor", "ngForOf"], ["type", "button", "role", "switch", 1, "account-theme-option", 3, "click"], [1, "account-theme-option__label"], ["aria-hidden", "true", 1, "fa-solid", "fa-moon"], ["aria-hidden", "true", 1, "account-theme-switch"], [1, "account-theme-switch__thumb"], ["type", "button", 1, "account-secondary", 3, "click"], [1, "language-option"], ["type", "radio", "formControlName", "languageCode", 3, "value"], [3, "src", "alt"], ["type", "password", "formControlName", "oldPassword", "autocomplete", "current-password"], ["type", "password", "formControlName", "newPassword", "autocomplete", "new-password"], ["type", "password", "formControlName", "confirmPassword", "autocomplete", "new-password"], ["class", "account-password-policy", 4, "ngIf"], [1, "account-password-policy"], [4, "ngFor", "ngForOf"]],
    template: function UserProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275template(1, UserProfileComponent_aside_1_Template, 24, 14, "aside", 2);
        \u0275\u0275elementStart(2, "main", 3);
        \u0275\u0275template(3, UserProfileComponent_form_3_Template, 33, 16, "form", 4)(4, UserProfileComponent_form_4_Template, 26, 13, "form", 4)(5, UserProfileComponent_form_5_Template, 28, 14, "form", 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("account-panel--password-only", ctx.passwordOnly);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.passwordOnly);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.activeTab === "profile");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab === "preferences");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeTab === "password");
      }
    },
    dependencies: [CommonModule, NgForOf, NgIf, ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, RadioControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, InputComponent, LucideIconComponent, ProfileIconComponent],
    styles: ["[_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}[data-bs-theme=dark][_nghost-%COMP%], [data-bs-theme=dark]   [_nghost-%COMP%]{--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}[_nghost-%COMP%]{display:block;color:var(--ace-text-color);padding:6px 6px 0}[_nghost-%COMP%]     .page, [_nghost-%COMP%]     .content-page, [_nghost-%COMP%]     .layout-page{background:var(--ace-page-bg)}[_nghost-%COMP%]     .box-color, [_nghost-%COMP%]     .section-card, [_nghost-%COMP%]     .card, [_nghost-%COMP%]     .section-container, [_nghost-%COMP%]     .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}[_nghost-%COMP%]     .card .card-header, [_nghost-%COMP%]     .section-card .card-header, [_nghost-%COMP%]     .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}[_nghost-%COMP%]     .section-content{padding:14px}[_nghost-%COMP%]     .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}[_nghost-%COMP%]     .ace-template-container__body{flex:1 1 auto}[_nghost-%COMP%]     .container-fluid{padding-left:6px;padding-right:6px}[_nghost-%COMP%]     .row{--bs-gutter-x: 1rem}[_nghost-%COMP%]     .header-sec.page .py-2, [_nghost-%COMP%]     .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}[_nghost-%COMP%]     .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}[_nghost-%COMP%]     .section-divided-container .section-container .section-content{padding:0}[_nghost-%COMP%]     .header-sec.page .bread-crumbs, [_nghost-%COMP%]     .header-sec.page .bread-crumbs a, [_nghost-%COMP%]     .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}[_nghost-%COMP%]     .header-sec.page, [_nghost-%COMP%]     .page-header{padding:8px 0 14px}[_nghost-%COMP%]     .ace-list-header, [_nghost-%COMP%]     .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}[_nghost-%COMP%]     .ace-list-title, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>span, [_nghost-%COMP%]     .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}[_nghost-%COMP%]     .ace-list-actions, [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-actions, html.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0, body.rtl-layout   [_nghost-%COMP%]     .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb, body.rtl-layout   [_nghost-%COMP%]     .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}[_nghost-%COMP%]     .ace-list-actions app-button, [_nghost-%COMP%]     .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}[_nghost-%COMP%]     .ace-list-actions .add-split-btn, [_nghost-%COMP%]     .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}[_nghost-%COMP%]     .bread-crumbs, [_nghost-%COMP%]     .page-title, [_nghost-%COMP%]     h1, [_nghost-%COMP%]     h2, [_nghost-%COMP%]     h3{color:var(--ace-title-color)}[_nghost-%COMP%]     .btn-primary, [_nghost-%COMP%]     .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary, [_nghost-%COMP%]     .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}[_nghost-%COMP%]     .btn-outline-primary:hover, [_nghost-%COMP%]     .secondary-btn:hover{background:#f5f7ff}[_nghost-%COMP%]     app-button button, [_nghost-%COMP%]     .btn, [_nghost-%COMP%]     .p-button{border-radius:8px!important}[_nghost-%COMP%]     input.form-control, [_nghost-%COMP%]     .p-inputtext, [_nghost-%COMP%]     .p-dropdown, [_nghost-%COMP%]     .p-multiselect, [_nghost-%COMP%]     textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}[_nghost-%COMP%]     input.form-control:focus, [_nghost-%COMP%]     .p-inputtext:focus, [_nghost-%COMP%]     textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}[_nghost-%COMP%]     .p-dropdown .p-dropdown-label, [_nghost-%COMP%]     .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}[_nghost-%COMP%]     .mat-mdc-card, [_nghost-%COMP%]     mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}[_nghost-%COMP%]     .section-divided-container{display:flex;gap:14px;align-items:stretch}[_nghost-%COMP%]     .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}[_nghost-%COMP%]     .form-group{margin-bottom:10px}[_nghost-%COMP%]     .ace-filter-surface, [_nghost-%COMP%]     .filter-card, [_nghost-%COMP%]     .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}[_nghost-%COMP%]     .save_btns, [_nghost-%COMP%]     .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}[_nghost-%COMP%]     app-tablev2{display:block;margin-top:8px}[_nghost-%COMP%]     .alerts-section{display:flex;gap:12px;margin:8px 0 12px}[_nghost-%COMP%]     .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){[_nghost-%COMP%]     .alerts-section{flex-wrap:wrap}}[_nghost-%COMP%]{display:block}.account-panel[_ngcontent-%COMP%]{display:grid;grid-template-columns:260px minmax(0,1fr);gap:20px;padding:4px;color:var(--bs-body-color, #2f384f)}.account-summary[_ngcontent-%COMP%], .account-content[_ngcontent-%COMP%]{border:1px solid var(--bs-border-color, #dfe6f3);border-radius:8px;background:var(--bs-body-bg, #fff)}.account-summary[_ngcontent-%COMP%]{padding:22px 18px;text-align:center}.account-avatar[_ngcontent-%COMP%]{position:relative;width:118px;height:118px;margin:0 auto 18px;border-radius:50%;background:#f3f6fb;border:1px solid #d7e3fb;display:flex;align-items:center;justify-content:center}.account-avatar[_ngcontent-%COMP%]   app-profile-icon[_ngcontent-%COMP%]{transform:scale(2.25)}.account-avatar__camera[_ngcontent-%COMP%]{position:absolute;right:2px;bottom:6px;width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important;border:0;border-radius:50%;background:var(--bs-body-bg, #fff);box-shadow:0 6px 16px #11182729;display:inline-flex;align-items:center;justify-content:center;color:var(--default-color, #3333ff);cursor:pointer;box-sizing:border-box;padding:0!important;z-index:2}.account-avatar__camera[_ngcontent-%COMP%]:hover, .account-avatar__camera[_ngcontent-%COMP%]:focus{background:#f6f8ff}.account-avatar__camera[_ngcontent-%COMP%]   app-lucide-icon[_ngcontent-%COMP%]{width:16px;height:16px;display:inline-flex}[_nghost-%COMP%]     .account-avatar__camera .camera-icon{width:16px!important;height:16px!important}.account-summary[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 6px;font-size:19px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}.account-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--bs-secondary-color, #70829a);font-size:13px;overflow-wrap:anywhere}.account-tabs[_ngcontent-%COMP%]{display:grid;gap:8px;margin-top:24px}.account-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{height:42px;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--bs-body-color, #2f384f);display:flex;align-items:center;gap:10px;padding:0 12px;font-weight:600;text-align:left}.account-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover, .account-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus, .account-tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{border-color:#3333ff2e;background:#3333ff14;color:var(--default-color, #3333ff)}.account-tabs[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:18px;text-align:center}.account-content[_ngcontent-%COMP%]{min-width:0;padding:24px}.account-section[_ngcontent-%COMP%]{min-height:410px;display:flex;flex-direction:column}.account-section__header[_ngcontent-%COMP%]{margin-bottom:22px}.account-section__header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0 0 6px;font-size:20px;font-weight:700}.account-section__header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:var(--bs-secondary-color, #70829a);font-size:14px}.account-form-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.account-field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:7px;margin-bottom:16px;font-size:14px;font-weight:600}.account-field--wide[_ngcontent-%COMP%]{grid-column:1/-1}.account-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .account-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{height:42px;width:100%;padding:8px 12px;border:1px solid var(--bs-border-color, #ced4da);border-radius:6px;background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f);outline:none}.account-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .account-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus{border-color:var(--default-color, #3333ff);box-shadow:0 0 0 3px #3333ff1f}.account-field[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#dc3545;font-size:12px;font-weight:400;line-height:1.35}.account-password-policy[_ngcontent-%COMP%]{margin-top:8px;padding:12px 14px;border:1px solid rgba(51,51,255,.14);border-radius:8px;background:#3333ff0d;color:var(--bs-body-color, #2f384f);font-size:12px}.account-password-policy[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:8px 0 0;padding-left:18px;color:var(--bs-secondary-color, #637083)}.language-list[_ngcontent-%COMP%], .theme-list[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.language-option[_ngcontent-%COMP%], .theme-tile[_ngcontent-%COMP%]{min-height:54px;border:1px solid var(--bs-border-color, #d9e1ef);border-radius:8px;background:var(--bs-body-bg, #fff);display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;font-weight:600}.language-option[_ngcontent-%COMP%]:has(input:checked), .theme-tile.active[_ngcontent-%COMP%]{border-color:var(--default-color, #3333ff);box-shadow:0 0 0 3px #3333ff1a}.language-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .theme-tile[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:16px;height:16px;flex:0 0 auto}.language-option[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:24px;height:18px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px #2538581f}.theme-tile__swatch[_ngcontent-%COMP%]{width:34px;height:34px;border-radius:7px;border:1px solid rgba(0,0,0,.08);flex:0 0 auto}.theme-tile__swatch--light[_ngcontent-%COMP%]{background:linear-gradient(180deg,#f8fbff,#dbe6ff)}.theme-tile__swatch--dark[_ngcontent-%COMP%]{background:linear-gradient(180deg,#2d3340,#0f141e)}.account-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:10px;margin-top:auto;padding-top:18px;border-top:1px solid var(--bs-border-color, #edf1f7)}.account-primary[_ngcontent-%COMP%], .account-secondary[_ngcontent-%COMP%]{min-width:132px;height:40px;padding:0 14px;border-radius:6px;font-size:14px;font-weight:700}.account-primary[_ngcontent-%COMP%]{border:1px solid var(--default-color, #3333ff);background:var(--default-color, #3333ff);color:#fff}.account-secondary[_ngcontent-%COMP%]{border:1px solid var(--bs-border-color, #ced4da);background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f)}.account-primary[_ngcontent-%COMP%]:disabled, .account-secondary[_ngcontent-%COMP%]:disabled{cursor:not-allowed;opacity:.7}@media (max-width: 900px){.account-panel[_ngcontent-%COMP%]{grid-template-columns:1fr}.account-tabs[_ngcontent-%COMP%]{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width: 640px){.account-content[_ngcontent-%COMP%]{padding:18px}.account-form-grid[_ngcontent-%COMP%], .language-list[_ngcontent-%COMP%], .theme-list[_ngcontent-%COMP%], .account-tabs[_ngcontent-%COMP%]{grid-template-columns:1fr}.account-actions[_ngcontent-%COMP%]{flex-direction:column-reverse}.account-primary[_ngcontent-%COMP%], .account-secondary[_ngcontent-%COMP%]{width:100%}}.account-theme-option[_ngcontent-%COMP%]{width:100%;min-height:54px;padding:10px 12px;border:1px solid var(--bs-border-color, #d9e1ef);border-radius:8px;background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.account-theme-option__label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:10px;font-weight:600}.account-theme-option__label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:20px;color:var(--default-color, #3333ff);text-align:center}.account-theme-switch[_ngcontent-%COMP%]{position:relative;display:inline-flex;width:38px;height:22px;flex:0 0 38px;align-items:center;padding:2px;border:1px solid var(--ace-input-border, #cfd6df);border-radius:999px;background:var(--ace-hover-bg, #eef2f7);transition:background-color .18s ease,border-color .18s ease}.account-theme-switch__thumb[_ngcontent-%COMP%]{width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0f172a33;transition:transform .18s ease}.account-theme-switch.active[_ngcontent-%COMP%]{border-color:var(--default-color, #3333ff);background:var(--default-color, #3333ff)}.account-theme-switch.active[_ngcontent-%COMP%]   .account-theme-switch__thumb[_ngcontent-%COMP%]{transform:translate(16px)}.account-panel--password-only[_ngcontent-%COMP%]{display:block;padding:0}.account-panel--password-only[_ngcontent-%COMP%]   .account-content[_ngcontent-%COMP%]{padding:6px 4px 2px}.account-panel--password-only[_ngcontent-%COMP%]   .account-section[_ngcontent-%COMP%]{min-height:0}.account-panel--password-only[_ngcontent-%COMP%]   .account-actions[_ngcontent-%COMP%]{margin-top:4px;border:0;background:transparent}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserProfileComponent, [{
    type: Component,
    args: [{
      selector: "app-user-profile",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, ButtonComponent, InputComponent, LucideIconComponent, ProfileIconComponent],
      template: `<div class="account-panel" [class.account-panel--password-only]="passwordOnly">\r
  <aside class="account-summary" *ngIf="!passwordOnly">\r
    <div class="account-avatar">\r
      <app-profile-icon [fullName]="fullName" [imageUrl]="profileImageUrl"></app-profile-icon>\r
      <button\r
        type="button"\r
        class="account-avatar__camera"\r
        [attr.aria-label]="ts.translate('Upload profile picture')"\r
        (click)="openFilePicker()">\r
        <!-- Legacy icon: <app-svg svgName="camera"></app-svg> -->\r
        <app-lucide-icon icon="lucide~camera~16"></app-lucide-icon>\r
      </button>\r
      <input\r
        #fileInput\r
        type="file"\r
        accept="image/png,image/jpeg,image/webp"\r
        hidden\r
        (change)="onProfileImageSelected($event)">\r
    </div>\r
\r
    <h3>{{ fullName }}</h3>\r
    <p>{{ profileForm.get('emailId')?.value || ts.translate('My Account') }}</p>\r
\r
    <nav class="account-tabs" aria-label="Account sections">\r
      <button type="button" [class.active]="activeTab === 'profile'" (click)="setActiveTab('profile')">\r
        <i class="fa-regular fa-user"></i>\r
        <span>{{ ts.translate('Profile') }}</span>\r
      </button>\r
      <button type="button" [class.active]="activeTab === 'preferences'" (click)="setActiveTab('preferences')">\r
        <i class="fa-solid fa-sliders"></i>\r
        <span>{{ ts.translate('Preferences') }}</span>\r
      </button>\r
      <button type="button" [class.active]="activeTab === 'password'" (click)="setActiveTab('password')">\r
        <i class="fa-solid fa-key"></i>\r
        <span>{{ ts.translate('Password') }}</span>\r
      </button>\r
    </nav>\r
  </aside>\r
\r
  <main class="account-content">\r
    <form *ngIf="activeTab === 'profile'" class="account-section" [formGroup]="profileForm" (ngSubmit)="saveProfile()">\r
      <div class="account-section__header">\r
        <h4>{{ ts.translate('Profile Information') }}</h4>\r
        <p>{{ ts.translate('Update the details attached to your logged in account.') }}</p>\r
      </div>\r
\r
      <div class="account-form-grid">\r
        <label class="account-field">\r
          <span>{{ ts.translate('First Name') }}</span>\r
          <input type="text" formControlName="firstName" autocomplete="given-name">\r
          <small *ngIf="profileForm.get('firstName')?.touched && profileForm.get('firstName')?.hasError('required')">\r
            {{ ts.translate('First name is required.') }}\r
          </small>\r
        </label>\r
\r
        <label class="account-field">\r
          <span>{{ ts.translate('Last Name') }}</span>\r
          <input type="text" formControlName="lastName" autocomplete="family-name">\r
          <small *ngIf="profileForm.get('lastName')?.touched && profileForm.get('lastName')?.hasError('required')">\r
            {{ ts.translate('Last name is required.') }}\r
          </small>\r
        </label>\r
\r
        <label class="account-field">\r
          <span>{{ ts.translate('Username') }}</span>\r
          <input type="text" formControlName="userName" autocomplete="username">\r
          <small *ngIf="profileForm.get('userName')?.touched && profileForm.get('userName')?.hasError('required')">\r
            {{ ts.translate('Username is required.') }}\r
          </small>\r
        </label>\r
\r
        <label class="account-field">\r
          <span>{{ ts.translate('Email') }}</span>\r
          <input type="email" formControlName="emailId" autocomplete="email">\r
          <small *ngIf="profileForm.get('emailId')?.touched && profileForm.get('emailId')?.hasError('required')">\r
            {{ ts.translate('Email is required.') }}\r
          </small>\r
          <small *ngIf="profileForm.get('emailId')?.touched && profileForm.get('emailId')?.hasError('email')">\r
            {{ ts.translate('Enter a valid email address.') }}\r
          </small>\r
        </label>\r
\r
        <div class="account-field account-field--wide">\r
          <app-input\r
            inputLabel="Mobile Number"\r
            [hasLabel]="true"\r
            inputType="intelTelInput"\r
            [parentFormGroup]="profileForm"\r
            parentFormControl="mobileNumber">\r
          </app-input>\r
        </div>\r
      </div>\r
\r
      <div class="account-actions">\r
        <button type="submit" class="account-primary" [disabled]="isSavingProfile || isLoadingProfile">\r
          {{ isSavingProfile ? ts.translate('Saving...') : ts.translate('Save Profile') }}\r
        </button>\r
      </div>\r
    </form>\r
\r
    <form *ngIf="activeTab === 'preferences'" class="account-section" [formGroup]="preferencesForm" (ngSubmit)="savePreferences()">\r
      <div class="account-section__header">\r
        <h4>{{ ts.translate('Language and Style') }}</h4>\r
        <p>{{ ts.translate('Choose how the application looks and reads for you.') }}</p>\r
      </div>\r
\r
      <div class="account-field">\r
        <span>{{ ts.translate('Preferred Language') }}</span>\r
        <div class="language-list">\r
          <label class="language-option" *ngFor="let language of availableLanguages">\r
            <input type="radio" formControlName="languageCode" [value]="language.isoCode">\r
            <img [src]="languageFlag(language.isoCode)" [alt]="language.languageName">\r
            <span>{{ language.languageName }}</span>\r
          </label>\r
        </div>\r
      </div>\r
\r
      <div class="account-field">\r
        <span>{{ ts.translate('Style') }}</span>\r
        <button\r
          type="button"\r
          class="account-theme-option"\r
          role="switch"\r
          [attr.aria-checked]="preferencesForm.get('theme')?.value === 'theme2'"\r
          (click)="togglePreferenceTheme()">\r
          <span class="account-theme-option__label">\r
            <i class="fa-solid fa-moon" aria-hidden="true"></i>\r
            <span>{{ ts.translate('Dark Mode') }}</span>\r
          </span>\r
          <span\r
            class="account-theme-switch"\r
            [class.active]="preferencesForm.get('theme')?.value === 'theme2'"\r
            aria-hidden="true">\r
            <span class="account-theme-switch__thumb"></span>\r
          </span>\r
        </button>\r
      </div>\r
\r
      <div class="account-actions">\r
        <button type="button" class="account-secondary" (click)="cancelPreferences()">\r
          {{ ts.translate('Cancel') }}\r
        </button>\r
        <button type="submit" class="account-primary" [disabled]="isSavingPreferences">\r
          {{ isSavingPreferences ? ts.translate('Saving...') : ts.translate('Save Preferences') }}\r
        </button>\r
      </div>\r
    </form>\r
\r
    <form *ngIf="activeTab === 'password'" class="account-section" [formGroup]="passwordForm" (ngSubmit)="updatePassword()">\r
      <div class="account-section__header">\r
        <h4>{{ ts.translate('Change Password') }}</h4>\r
        <p>{{ ts.translate('Use your current password to protect this change.') }}</p>\r
      </div>\r
\r
      <div class="account-form-grid">\r
        <label class="account-field account-field--wide">\r
          <span>{{ ts.translate('Current Password') }}</span>\r
          <input type="password" formControlName="oldPassword" autocomplete="current-password">\r
          <small *ngIf="passwordForm.get('oldPassword')?.touched && passwordForm.get('oldPassword')?.hasError('required')">\r
            {{ ts.translate('Current password is required.') }}\r
          </small>\r
        </label>\r
\r
        <label class="account-field">\r
          <span>{{ ts.translate('New Password') }}</span>\r
          <input type="password" formControlName="newPassword" autocomplete="new-password">\r
          <small *ngIf="passwordForm.get('newPassword')?.touched && passwordForm.get('newPassword')?.hasError('required')">\r
            {{ ts.translate('New password is required.') }}\r
          </small>\r
          <small *ngIf="passwordForm.get('newPassword')?.touched && passwordForm.get('newPassword')?.hasError('passwordPolicy')">\r
            {{ ts.translate('Password does not satisfy the configured password policy.') }}\r
          </small>\r
        </label>\r
\r
        <label class="account-field">\r
          <span>{{ ts.translate('Confirm Password') }}</span>\r
          <input type="password" formControlName="confirmPassword" autocomplete="new-password">\r
          <small *ngIf="passwordForm.get('confirmPassword')?.touched && passwordForm.get('confirmPassword')?.hasError('required')">\r
            {{ ts.translate('Confirm password is required.') }}\r
          </small>\r
          <small *ngIf="passwordForm.get('confirmPassword')?.touched && passwordForm.hasError('passwordMismatch')">\r
            {{ ts.translate('Password and Confirm Password must match.') }}\r
          </small>\r
        </label>\r
      </div>\r
\r
      <div class="account-password-policy" *ngIf="passwordPolicyRules?.length">\r
        <strong>{{ ts.translate('Password requirements') }}</strong>\r
        <ul>\r
          <li *ngFor="let rule of passwordPolicyRules">{{ ts.translate(rule) }}</li>\r
        </ul>\r
      </div>\r
\r
      <div class="account-actions">\r
        <button type="submit" class="account-primary" [disabled]="isUpdatingPassword">\r
          {{ isUpdatingPassword ? ts.translate('Updating...') : ts.translate('Update Password') }}\r
        </button>\r
      </div>\r
    </form>\r
  </main>\r
</div>\r
`,
      styles: [":host{--ace-page-bg: var(--bs-body-bg, #f5f7fb);--ace-card-bg: var(--bs-card-bg, #ffffff);--ace-card-border: var(--bs-border-color, #e3e7ef);--ace-title-color: var(--bs-heading-color, #3e556e);--ace-text-color: var(--bs-body-color, #5b6573);--ace-accent: var(--default-color, #3333ff);--ace-radius: 12px;--ace-shadow: 0 8px 20px rgba(17, 24, 39, .05)}:host-context([data-bs-theme=dark]){--ace-page-bg: var(--bs-body-bg, #0b1120);--ace-card-bg: var(--bs-card-bg, #111827);--ace-card-border: var(--bs-border-color, #263244);--ace-title-color: var(--bs-heading-color, #e2e8f0);--ace-text-color: var(--bs-body-color, #cbd5e1);--ace-shadow: var(--ace-shadow-md, none)}:host{display:block;color:var(--ace-text-color);padding:6px 6px 0}:host ::ng-deep .page,:host ::ng-deep .content-page,:host ::ng-deep .layout-page{background:var(--ace-page-bg)}:host ::ng-deep .box-color,:host ::ng-deep .section-card,:host ::ng-deep .card,:host ::ng-deep .section-container,:host ::ng-deep .mat-elevation-z8{background:var(--ace-card-bg);border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)}:host ::ng-deep .card .card-header,:host ::ng-deep .section-card .card-header,:host ::ng-deep .section-title{background:var(--bs-tertiary-bg, #f8f9fc);border-bottom:1px solid var(--ace-card-border);color:var(--ace-title-color);font-weight:600;padding:12px 14px}:host ::ng-deep .section-content{padding:14px}:host ::ng-deep .ace-template-container{width:100%;height:100%;display:flex;flex-direction:column}:host ::ng-deep .ace-template-container__body{flex:1 1 auto}:host ::ng-deep .container-fluid{padding-left:6px;padding-right:6px}:host ::ng-deep .row{--bs-gutter-x: 1rem}:host ::ng-deep .header-sec.page .py-2,:host ::ng-deep .page-header-toolbar{background:transparent;border:0;border-radius:0;box-shadow:none;padding:10px 12px!important}:host ::ng-deep .section-divided-container .section-container{background:transparent;border:0;border-radius:0;box-shadow:none}:host ::ng-deep .section-divided-container .section-container .section-content{padding:0}:host ::ng-deep .header-sec.page .bread-crumbs,:host ::ng-deep .header-sec.page .bread-crumbs a,:host ::ng-deep .header-sec.page .bread-crumbs span{font-size:18px;font-weight:600!important;color:var(--ace-title-color);text-decoration:none;white-space:nowrap}:host ::ng-deep .header-sec.page,:host ::ng-deep .page-header{padding:8px 0 14px}:host ::ng-deep .ace-list-header,:host ::ng-deep .header-sec.page .py-2{width:100%!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin-top:7px!important;margin-bottom:7px!important}:host ::ng-deep .ace-list-title,:host ::ng-deep .header-sec.page .bread-crumbs>span,:host ::ng-deep .header-sec.page .bread-crumbs>a{font-size:1.3125rem!important;line-height:1.2!important;margin:0!important;font-weight:500!important}:host ::ng-deep .ace-list-actions,:host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:auto!important;display:inline-flex!important;align-items:center!important;gap:.75rem!important}html.rtl-layout :host ::ng-deep .ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-actions,html.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0,body.rtl-layout :host ::ng-deep .header-sec.page .py-2>.d-flex.align-items-center.gap-2.flex-shrink-0{margin-left:0!important;margin-right:0!important}html.rtl-layout :host ::ng-deep .ace-list-header,body.rtl-layout :host ::ng-deep .ace-list-header{direction:ltr!important;display:flex!important;align-items:center!important;justify-content:space-between!important}html.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs,body.rtl-layout :host ::ng-deep .ace-list-header>.bread-crumbs{order:2!important;margin-left:auto!important;text-align:right!important;flex:0 0 auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions{order:1!important;flex:1 1 auto!important;min-width:0!important;margin:0!important;text-align:left!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important}html.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb,body.rtl-layout :host ::ng-deep .ace-list-header>.ace-list-actions .ace-breadcrumb{justify-content:flex-start!important;width:auto!important;max-width:100%!important}:host ::ng-deep .ace-list-actions app-button,:host ::ng-deep .header-sec.page .py-2 app-button{display:inline-flex;align-items:center;margin:0!important}:host ::ng-deep .ace-list-actions .add-split-btn,:host ::ng-deep .header-sec.page .py-2 .add-split-btn{height:36px!important;margin:0!important}:host ::ng-deep .bread-crumbs,:host ::ng-deep .page-title,:host ::ng-deep h1,:host ::ng-deep h2,:host ::ng-deep h3{color:var(--ace-title-color)}:host ::ng-deep .btn-primary,:host ::ng-deep .primary-btn{background:var(--ace-accent);border-color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary,:host ::ng-deep .secondary-btn{border-color:var(--ace-accent);color:var(--ace-accent)}:host ::ng-deep .btn-outline-primary:hover,:host ::ng-deep .secondary-btn:hover{background:#f5f7ff}:host ::ng-deep app-button button,:host ::ng-deep .btn,:host ::ng-deep .p-button{border-radius:8px!important}:host ::ng-deep input.form-control,:host ::ng-deep .p-inputtext,:host ::ng-deep .p-dropdown,:host ::ng-deep .p-multiselect,:host ::ng-deep textarea.form-control{border-radius:8px!important;border-color:var(--ace-input-border, #cfd6df)!important;background:var(--ace-input-bg, #fff)!important;color:var(--ace-input-text, #334155)!important;min-height:38px}:host ::ng-deep input.form-control:focus,:host ::ng-deep .p-inputtext:focus,:host ::ng-deep textarea.form-control:focus{border-color:var(--ace-accent)!important;box-shadow:0 0 0 .18rem var(--ace-focus-ring, rgba(51, 51, 255, .16))!important}:host ::ng-deep .p-dropdown .p-dropdown-label,:host ::ng-deep .p-multiselect .p-multiselect-label{padding-top:.45rem;padding-bottom:.45rem}:host ::ng-deep .mat-mdc-card,:host ::ng-deep mat-card{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);box-shadow:var(--ace-shadow)!important;background:var(--ace-card-bg)}:host ::ng-deep .section-divided-container{display:flex;gap:14px;align-items:stretch}:host ::ng-deep .section-divider{width:1px;background:var(--ace-card-border);align-self:stretch}:host ::ng-deep .form-group{margin-bottom:10px}:host ::ng-deep .ace-filter-surface,:host ::ng-deep .filter-card,:host ::ng-deep .user-log-filter-card{background:var(--ace-card-bg)!important;border:1px solid var(--ace-card-border)!important;border-radius:var(--ace-radius)!important;color:var(--ace-text-color)!important;box-shadow:var(--ace-shadow)!important}:host ::ng-deep .save_btns,:host ::ng-deep .d-flex.justify-content-center.gap-2.ng-star-inserted.mt-5{margin-top:18px!important}:host ::ng-deep app-tablev2{display:block;margin-top:8px}:host ::ng-deep .alerts-section{display:flex;gap:12px;margin:8px 0 12px}:host ::ng-deep .alerts-section .alert{border:1px solid var(--ace-card-border);border-radius:var(--ace-radius);background:var(--ace-card-bg);box-shadow:var(--ace-shadow)}@media (max-width: 1200px){:host ::ng-deep .alerts-section{flex-wrap:wrap}}:host{display:block}.account-panel{display:grid;grid-template-columns:260px minmax(0,1fr);gap:20px;padding:4px;color:var(--bs-body-color, #2f384f)}.account-summary,.account-content{border:1px solid var(--bs-border-color, #dfe6f3);border-radius:8px;background:var(--bs-body-bg, #fff)}.account-summary{padding:22px 18px;text-align:center}.account-avatar{position:relative;width:118px;height:118px;margin:0 auto 18px;border-radius:50%;background:#f3f6fb;border:1px solid #d7e3fb;display:flex;align-items:center;justify-content:center}.account-avatar app-profile-icon{transform:scale(2.25)}.account-avatar__camera{position:absolute;right:2px;bottom:6px;width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important;border:0;border-radius:50%;background:var(--bs-body-bg, #fff);box-shadow:0 6px 16px #11182729;display:inline-flex;align-items:center;justify-content:center;color:var(--default-color, #3333ff);cursor:pointer;box-sizing:border-box;padding:0!important;z-index:2}.account-avatar__camera:hover,.account-avatar__camera:focus{background:#f6f8ff}.account-avatar__camera app-lucide-icon{width:16px;height:16px;display:inline-flex}:host ::ng-deep .account-avatar__camera .camera-icon{width:16px!important;height:16px!important}.account-summary h3{margin:0 0 6px;font-size:19px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}.account-summary p{margin:0;color:var(--bs-secondary-color, #70829a);font-size:13px;overflow-wrap:anywhere}.account-tabs{display:grid;gap:8px;margin-top:24px}.account-tabs button{height:42px;border:1px solid transparent;border-radius:6px;background:transparent;color:var(--bs-body-color, #2f384f);display:flex;align-items:center;gap:10px;padding:0 12px;font-weight:600;text-align:left}.account-tabs button:hover,.account-tabs button:focus,.account-tabs button.active{border-color:#3333ff2e;background:#3333ff14;color:var(--default-color, #3333ff)}.account-tabs i{width:18px;text-align:center}.account-content{min-width:0;padding:24px}.account-section{min-height:410px;display:flex;flex-direction:column}.account-section__header{margin-bottom:22px}.account-section__header h4{margin:0 0 6px;font-size:20px;font-weight:700}.account-section__header p{margin:0;color:var(--bs-secondary-color, #70829a);font-size:14px}.account-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.account-field{display:flex;flex-direction:column;gap:7px;margin-bottom:16px;font-size:14px;font-weight:600}.account-field--wide{grid-column:1/-1}.account-field input,.account-field select{height:42px;width:100%;padding:8px 12px;border:1px solid var(--bs-border-color, #ced4da);border-radius:6px;background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f);outline:none}.account-field input:focus,.account-field select:focus{border-color:var(--default-color, #3333ff);box-shadow:0 0 0 3px #3333ff1f}.account-field small{color:#dc3545;font-size:12px;font-weight:400;line-height:1.35}.account-password-policy{margin-top:8px;padding:12px 14px;border:1px solid rgba(51,51,255,.14);border-radius:8px;background:#3333ff0d;color:var(--bs-body-color, #2f384f);font-size:12px}.account-password-policy ul{margin:8px 0 0;padding-left:18px;color:var(--bs-secondary-color, #637083)}.language-list,.theme-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.language-option,.theme-tile{min-height:54px;border:1px solid var(--bs-border-color, #d9e1ef);border-radius:8px;background:var(--bs-body-bg, #fff);display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;font-weight:600}.language-option:has(input:checked),.theme-tile.active{border-color:var(--default-color, #3333ff);box-shadow:0 0 0 3px #3333ff1a}.language-option input,.theme-tile input{width:16px;height:16px;flex:0 0 auto}.language-option img{width:24px;height:18px;border-radius:3px;object-fit:cover;box-shadow:0 0 0 1px #2538581f}.theme-tile__swatch{width:34px;height:34px;border-radius:7px;border:1px solid rgba(0,0,0,.08);flex:0 0 auto}.theme-tile__swatch--light{background:linear-gradient(180deg,#f8fbff,#dbe6ff)}.theme-tile__swatch--dark{background:linear-gradient(180deg,#2d3340,#0f141e)}.account-actions{display:flex;justify-content:flex-end;gap:10px;margin-top:auto;padding-top:18px;border-top:1px solid var(--bs-border-color, #edf1f7)}.account-primary,.account-secondary{min-width:132px;height:40px;padding:0 14px;border-radius:6px;font-size:14px;font-weight:700}.account-primary{border:1px solid var(--default-color, #3333ff);background:var(--default-color, #3333ff);color:#fff}.account-secondary{border:1px solid var(--bs-border-color, #ced4da);background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f)}.account-primary:disabled,.account-secondary:disabled{cursor:not-allowed;opacity:.7}@media (max-width: 900px){.account-panel{grid-template-columns:1fr}.account-tabs{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width: 640px){.account-content{padding:18px}.account-form-grid,.language-list,.theme-list,.account-tabs{grid-template-columns:1fr}.account-actions{flex-direction:column-reverse}.account-primary,.account-secondary{width:100%}}.account-theme-option{width:100%;min-height:54px;padding:10px 12px;border:1px solid var(--bs-border-color, #d9e1ef);border-radius:8px;background:var(--bs-body-bg, #fff);color:var(--bs-body-color, #2f384f);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer}.account-theme-option__label{display:inline-flex;align-items:center;gap:10px;font-weight:600}.account-theme-option__label i{width:20px;color:var(--default-color, #3333ff);text-align:center}.account-theme-switch{position:relative;display:inline-flex;width:38px;height:22px;flex:0 0 38px;align-items:center;padding:2px;border:1px solid var(--ace-input-border, #cfd6df);border-radius:999px;background:var(--ace-hover-bg, #eef2f7);transition:background-color .18s ease,border-color .18s ease}.account-theme-switch__thumb{width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0f172a33;transition:transform .18s ease}.account-theme-switch.active{border-color:var(--default-color, #3333ff);background:var(--default-color, #3333ff)}.account-theme-switch.active .account-theme-switch__thumb{transform:translate(16px)}.account-panel--password-only{display:block;padding:0}.account-panel--password-only .account-content{padding:6px 4px 2px}.account-panel--password-only .account-section{min-height:0}.account-panel--password-only .account-actions{margin-top:4px;border:0;background:transparent}\n"]
    }]
  }], () => [{
    type: FormBuilder
  }, {
    type: AppCookieService
  }, {
    type: UserConfigService
  }, {
    type: ErrorHandlerService
  }, {
    type: AceNotificationService
  }, {
    type: AppLanguageService
  }, {
    type: TranslationService
  }, {
    type: SharedService
  }], {
    initialTab: [{
      type: Input
    }],
    passwordOnly: [{
      type: Input
    }],
    fileInput: [{
      type: ViewChild,
      args: ["fileInput"]
    }]
  });
})();
export {
  UserProfileComponent
};
