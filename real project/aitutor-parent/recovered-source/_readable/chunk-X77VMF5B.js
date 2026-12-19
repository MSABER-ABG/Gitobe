import {
  PageHeaderComponent
} from "./chunk-QXQYETHV.js";
import {
  UiButtonComponent
} from "./chunk-SIJHBWIH.js";
import {
  NotificationService
} from "./chunk-SWUYTUQC.js";
import {
  UiLoadingComponent
} from "./chunk-NB2JOAKM.js";
import {
  ActivatedRoute,
  CommonModule,
  Component,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  NgIf,
  ReactiveFormsModule,
  Router,
  Subject,
  Validators,
  catchError,
  finalize,
  of,
  setClassMetadata,
  signal,
  takeUntil,
  tap,
  \u0275NgNoValidate,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275defineComponent,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275listener,
  \u0275\u0275nextContext,
  \u0275\u0275property,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate1
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import "./chunk-SNAWSAZB.js";
function TemplateFormComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "app-ui-loading");
    \u0275\u0275elementEnd();
  }
}
function TemplateFormComponent_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.error(), " ");
  }
}
function TemplateFormComponent_div_4_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1, " Template ID is required. ");
    \u0275\u0275elementEnd();
  }
}
function TemplateFormComponent_div_4_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1, " Subject is required. ");
    \u0275\u0275elementEnd();
  }
}
function TemplateFormComponent_div_4_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1, " At least one channel is required. ");
    \u0275\u0275elementEnd();
  }
}
function TemplateFormComponent_div_4_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1, " Template content is required. ");
    \u0275\u0275elementEnd();
  }
}
function TemplateFormComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275template(1, TemplateFormComponent_div_4_div_1_Template, 2, 1, "div", 7);
    \u0275\u0275elementStart(2, "form", 8);
    \u0275\u0275listener("ngSubmit", function TemplateFormComponent_div_4_Template_form_ngSubmit_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSubmit());
    });
    \u0275\u0275elementStart(3, "div", 9)(4, "h3", 10);
    \u0275\u0275text(5, "Template Details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 11)(7, "div", 12);
    \u0275\u0275element(8, "app-input", 13);
    \u0275\u0275template(9, TemplateFormComponent_div_4_div_9_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 12);
    \u0275\u0275element(11, "app-input", 15);
    \u0275\u0275template(12, TemplateFormComponent_div_4_div_12_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 12);
    \u0275\u0275element(14, "app-input", 16);
    \u0275\u0275elementStart(15, "p", 17);
    \u0275\u0275text(16, "Hold Ctrl/Cmd to select multiple.");
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, TemplateFormComponent_div_4_div_17_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "div", 12);
    \u0275\u0275element(19, "app-input", 18);
    \u0275\u0275template(20, TemplateFormComponent_div_4_div_20_Template, 2, 0, "div", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 19)(22, "app-ui-button", 20);
    \u0275\u0275listener("onClick", function TemplateFormComponent_div_4_Template_app_ui_button_onClick_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCancel());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(23, "app-ui-button", 21);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.error());
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.templateForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("disabledInput", ctx_r1.isEditMode());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("notificationTemplateId"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("subject"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("dropdownData", ctx_r1.channelOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("channel"));
    \u0275\u0275advance(2);
    \u0275\u0275property("hasLabel", true)("isMandatory", true)("rows", "6");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isInvalid("template"));
    \u0275\u0275advance(3);
    \u0275\u0275property("label", ctx_r1.isEditMode() ? "Update Template" : "Create Template")("loading", ctx_r1.submitting());
  }
}
var TemplateFormComponent = class _TemplateFormComponent {
  fb;
  notificationService;
  router;
  route;
  templateForm;
  isEditMode = signal(false);
  loading = signal(false);
  submitting = signal(false);
  error = signal(null);
  templateId = null;
  // Channels
  channels = ["EMAIL", "SMS", "IN_APP", "PUSH"];
  channelOptions = this.channels.map((channel) => ({
    id: channel,
    value: channel
  }));
  destroy$ = new Subject();
  constructor(fb, notificationService, router, route) {
    this.fb = fb;
    this.notificationService = notificationService;
    this.router = router;
    this.route = route;
    this.templateForm = this.fb.group({
      notificationTemplateId: ["", [Validators.required, Validators.maxLength(100)]],
      subject: ["", [Validators.required, Validators.maxLength(200)]],
      channel: [[], Validators.required],
      template: ["", Validators.required]
    });
  }
  ngOnInit() {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      if (params["id"]) {
        this.isEditMode.set(true);
        this.templateId = params["id"];
        this.loadTemplate(this.templateId);
        this.templateForm.get("notificationTemplateId")?.disable();
      }
    });
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadTemplate(id) {
    this.loading.set(true);
    this.notificationService.getTemplateById(id).pipe(tap((template) => {
      if (template) {
        this.templateForm.patchValue({
          notificationTemplateId: template.notificationTemplateId,
          subject: template.subject,
          channel: template.channel,
          // Assuming backend returns array of strings
          template: template.template
        });
      }
      this.loading.set(false);
    }), catchError((err) => {
      this.error.set("Failed to load template details.");
      this.loading.set(false);
      return of(null);
    }), takeUntil(this.destroy$)).subscribe();
  }
  onSubmit() {
    if (this.templateForm.invalid) {
      this.templateForm.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.error.set(null);
    const formValue = this.templateForm.getRawValue();
    if (this.isEditMode()) {
      const request = {
        subject: formValue.subject,
        channel: Array.isArray(formValue.channel) ? formValue.channel : [formValue.channel],
        template: formValue.template
      };
      this.notificationService.updateTemplate(this.templateId, request).pipe(tap(() => {
        this.router.navigate(["/main/sla/config/notification-templates"]);
      }), catchError((err) => {
        this.error.set("Failed to update template. " + (err.error?.message || ""));
        return of(null);
      }), finalize(() => this.submitting.set(false)), takeUntil(this.destroy$)).subscribe();
    } else {
      const request = {
        notificationTemplateId: formValue.notificationTemplateId,
        subject: formValue.subject,
        channel: Array.isArray(formValue.channel) ? formValue.channel : [formValue.channel],
        template: formValue.template
      };
      this.notificationService.createTemplate(request).pipe(tap(() => {
        this.router.navigate(["/main/sla/config/notification-templates"]);
      }), catchError((err) => {
        this.error.set("Failed to create template. " + (err.error?.message || ""));
        return of(null);
      }), finalize(() => this.submitting.set(false)), takeUntil(this.destroy$)).subscribe();
    }
  }
  onCancel() {
    this.router.navigate(["/main/sla/config/notification-templates"]);
  }
  isInvalid(fieldName) {
    const field = this.templateForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }
  static \u0275fac = function TemplateFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TemplateFormComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(ActivatedRoute));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _TemplateFormComponent,
    selectors: [["app-template-form"]],
    standalone: true,
    features: [\u0275\u0275StandaloneFeature],
    decls: 5,
    vars: 4,
    consts: [[1, "h-full", "flex", "flex-col"], ["icon", "pi pi-envelope", 3, "title", "showBreadcrumbs"], [1, "flex-1", "overflow-auto", "p-4"], ["class", "flex justify-center p-8", 4, "ngIf"], ["class", "max-w-4xl mx-auto", 4, "ngIf"], [1, "flex", "justify-center", "p-8"], [1, "max-w-4xl", "mx-auto"], ["class", "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative", 4, "ngIf"], [3, "ngSubmit", "formGroup"], [1, "form-section"], [1, "text-lg", "font-medium", "text-gray-900", "mb-4"], [1, "grid", "grid-cols-1", "gap-4"], [1, "form-group"], ["inputType", "text", "inputLabel", "Template ID", "inputPlaceholder", "e.g. TPL-SLA-BREACH", "formControlName", "notificationTemplateId", 3, "hasLabel", "isMandatory", "disabledInput"], ["class", "error-message", 4, "ngIf"], ["inputType", "text", "inputLabel", "Subject", "inputPlaceholder", "Email Subject", "formControlName", "subject", 3, "hasLabel", "isMandatory"], ["inputType", "multidropdown", "inputLabel", "Channel", "dropdownOptionId", "id", "dropdownOptionValue", "value", "formControlName", "channel", 3, "hasLabel", "isMandatory", "dropdownData"], [1, "text-xs", "text-gray-500", "mt-1"], ["inputType", "textarea", "inputLabel", "Content", "inputPlaceholder", "Enter template content (FreeMarker syntax supported)", "formControlName", "template", 3, "hasLabel", "isMandatory", "rows"], [1, "flex", "items-center", "justify-end", "gap-3", "mt-6"], ["label", "Cancel", "variant", "secondary", "type", "button", 3, "onClick"], ["variant", "primary", "type", "submit", 3, "label", "loading"], [1, "bg-red-50", "border", "border-red-200", "text-red-700", "px-4", "py-3", "rounded", "mb-4", "relative"], [1, "error-message"]],
    template: function TemplateFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275element(1, "app-page-header", 1);
        \u0275\u0275elementStart(2, "div", 2);
        \u0275\u0275template(3, TemplateFormComponent_div_3_Template, 2, 0, "div", 3)(4, TemplateFormComponent_div_4_Template, 24, 19, "div", 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.isEditMode() ? "Edit Template" : "Create Template")("showBreadcrumbs", true);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.loading());
      }
    },
    dependencies: [CommonModule, NgIf, ReactiveFormsModule, \u0275NgNoValidate, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, InputComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
    styles: ["[_nghost-%COMP%]{display:block;height:100%}.form-section[_ngcontent-%COMP%]{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group[_ngcontent-%COMP%]{@apply mb-4;}.form-label[_ngcontent-%COMP%]{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input[_ngcontent-%COMP%], .form-textarea[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-textarea[_ngcontent-%COMP%]{@apply h-32;}.form-select[_ngcontent-%COMP%]{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.error-message[_ngcontent-%COMP%]{@apply mt-1 text-sm text-red-600;}"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TemplateFormComponent, [{
    type: Component,
    args: [{
      selector: "app-template-form",
      standalone: true,
      imports: [CommonModule, ReactiveFormsModule, InputComponent, PageHeaderComponent, UiButtonComponent, UiLoadingComponent],
      template: `<div class="h-full flex flex-col">
    <app-page-header [title]="isEditMode() ? 'Edit Template' : 'Create Template'" icon="pi pi-envelope"
        [showBreadcrumbs]="true">
    </app-page-header>

    <div class="flex-1 overflow-auto p-4">
        <div *ngIf="loading()" class="flex justify-center p-8">
            <app-ui-loading></app-ui-loading>
        </div>

        <div *ngIf="!loading()" class="max-w-4xl mx-auto">
            <div *ngIf="error()" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 relative">
                {{ error() }}
            </div>

            <form [formGroup]="templateForm" (ngSubmit)="onSubmit()">
                <div class="form-section">
                    <h3 class="text-lg font-medium text-gray-900 mb-4">Template Details</h3>

                    <div class="grid grid-cols-1 gap-4">
                        <!-- Template ID -->
                        <div class="form-group">
                            <app-input inputType="text" [hasLabel]="true" inputLabel="Template ID"
                                [isMandatory]="true" inputPlaceholder="e.g. TPL-SLA-BREACH"
                                [disabledInput]="isEditMode()" formControlName="notificationTemplateId"></app-input>
                            <div *ngIf="isInvalid('notificationTemplateId')" class="error-message">
                                Template ID is required.
                            </div>
                        </div>

                        <!-- Subject -->
                        <div class="form-group">
                            <app-input inputType="text" [hasLabel]="true" inputLabel="Subject" [isMandatory]="true"
                                inputPlaceholder="Email Subject" formControlName="subject"></app-input>
                            <div *ngIf="isInvalid('subject')" class="error-message">
                                Subject is required.
                            </div>
                        </div>

                        <!-- Channel -->
                        <div class="form-group">
                            <app-input inputType="multidropdown" [hasLabel]="true" inputLabel="Channel"
                                [isMandatory]="true" [dropdownData]="channelOptions" dropdownOptionId="id" dropdownOptionValue="value"
                                formControlName="channel"></app-input>
                            <p class="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple.</p>
                            <div *ngIf="isInvalid('channel')" class="error-message">
                                At least one channel is required.
                            </div>
                        </div>

                        <!-- Content -->
                        <div class="form-group">
                            <app-input inputType="textarea" [hasLabel]="true" inputLabel="Content"
                                [isMandatory]="true" inputPlaceholder="Enter template content (FreeMarker syntax supported)"
                                [rows]="'6'" formControlName="template"></app-input>
                            <div *ngIf="isInvalid('template')" class="error-message">
                                Template content is required.
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center justify-end gap-3 mt-6">
                    <app-ui-button label="Cancel" variant="secondary" type="button" (onClick)="onCancel()">
                    </app-ui-button>
                    <app-ui-button [label]="isEditMode() ? 'Update Template' : 'Create Template'" variant="primary"
                        type="submit" [loading]="submitting()">
                    </app-ui-button>
                </div>
            </form>
        </div>
    </div>
</div>
`,
      styles: [":host{display:block;height:100%}.form-section{@apply bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6;}.form-group{@apply mb-4;}.form-label{@apply block text-sm font-medium text-gray-700 mb-1;}.form-input,.form-textarea{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500;}.form-textarea{@apply h-32;}.form-select{@apply w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white;}.error-message{@apply mt-1 text-sm text-red-600;}\n"]
    }]
  }], () => [{
    type: FormBuilder
  }, {
    type: NotificationService
  }, {
    type: Router
  }, {
    type: ActivatedRoute
  }], null);
})();
export {
  TemplateFormComponent
};
