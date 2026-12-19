import {
  getHttpErrorMessage
} from "./chunk-KM2KU6HN.js";
import {
  environment
} from "./chunk-L2HA4C4Y.js";
import "./chunk-N3WNIVRV.js";
import {
  AceTranslatePipe,
  AppCookieService,
  BreadcrumbComponent,
  ButtonComponent,
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  HttpClient,
  HttpHeaders,
  InputComponent,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  RouterModule,
  ToastrService,
  TranslationService,
  firstValueFrom,
  map,
  \u0275setClassDebugInfo,
  \u0275\u0275advance,
  \u0275\u0275classProp,
  \u0275\u0275defineComponent,
  \u0275\u0275defineInjectable,
  \u0275\u0275defineInjector,
  \u0275\u0275defineNgModule,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
  \u0275\u0275elementContainerEnd,
  \u0275\u0275elementContainerStart,
  \u0275\u0275elementEnd,
  \u0275\u0275elementStart,
  \u0275\u0275getCurrentView,
  \u0275\u0275inject,
  \u0275\u0275listener,
  \u0275\u0275loadQuery,
  \u0275\u0275nextContext,
  \u0275\u0275pipe,
  \u0275\u0275pipeBind1,
  \u0275\u0275property,
  \u0275\u0275queryRefresh,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275template,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275twoWayBindingSet,
  \u0275\u0275twoWayListener,
  \u0275\u0275twoWayProperty,
  \u0275\u0275viewQuery
} from "./chunk-SQ427LGM.js";
import "./chunk-QOSSVT2U.js";
import "./chunk-7YWLATDR.js";
import "./chunk-MKNKTPAN.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-SNAWSAZB.js";
var MessageService = class _MessageService {
  http;
  base = environment.baseUrl + "/messaging/api/v1";
  notificationUrl = `${environment.baseUrl}/ace-common/api/notification/sendNotification`;
  headers = new HttpHeaders({ "X-User-Role": "GUARDIAN" });
  notificationHeaders = new HttpHeaders({
    "Content-Type": "application/json",
    "x-app-var": "ace"
  });
  contactsByConversation = /* @__PURE__ */ new Map();
  currentUserByConversation = /* @__PURE__ */ new Map();
  constructor(http) {
    this.http = http;
  }
  getInbox(_parentId) {
    return firstValueFrom(this.http.get(`${this.base}/conversations?page=0&size=50&sort=lastMessageAt,desc`, { headers: this.headers }).pipe(map((res) => (res.data?.content ?? []).map((conv) => this.toParentMessage(conv)))));
  }
  getTeachers(parentId) {
    return __async(this, null, function* () {
      const response = yield firstValueFrom(this.http.get(`${environment.baseUrl}/learner/api/guardians/${parentId}/learners-instructors`, { headers: this.headers }));
      const payload = response?.data || response || {};
      const guardianId = payload.guardianId || payload.parentId || parentId;
      const learners = Array.isArray(payload.learners) ? payload.learners : [];
      const contacts = [];
      learners.forEach((learner) => {
        const studentId = learner.learnerId || "";
        const learnerName = (learner.learnerName || "").trim();
        const legacyInstructors = Array.isArray(learner.instructors) ? learner.instructors : [];
        const courses = Array.isArray(learner.courses) ? learner.courses : [];
        courses.forEach((course) => {
          const instructor = course?.instructor;
          const instructorId = (instructor?.instructorId || "").trim();
          if (!instructorId) {
            return;
          }
          contacts.push({
            id: this.toNumber(instructorId),
            fullName: (instructor?.instructorName || instructor?.name || "").trim() || instructorId,
            email: (instructor?.instructorEmail || instructor?.emailId || "").trim(),
            studentId,
            guardianId,
            learnerName,
            courseName: (course?.courseName || "").trim(),
            instructorId,
            userId: (instructor?.userId || instructorId).trim()
          });
        });
        legacyInstructors.forEach((instructor) => {
          const instructorId = (instructor?.instructorId || "").trim();
          if (!instructorId) {
            return;
          }
          contacts.push({
            id: this.toNumber(instructorId),
            fullName: (instructor?.instructorName || instructor?.name || "").trim() || instructorId,
            email: (instructor?.instructorEmail || instructor?.emailId || "").trim(),
            studentId,
            guardianId,
            learnerName,
            courseName: "",
            instructorId,
            userId: (instructor?.userId || instructorId).trim()
          });
        });
      });
      return contacts;
    });
  }
  getInstructorUserId(instructorId) {
    const id = (instructorId || "").trim();
    if (!id) {
      return Promise.resolve("");
    }
    return firstValueFrom(this.http.get(`${environment.baseUrl}/instructor/api/instructors/${encodeURIComponent(id)}`, { headers: this.headers }).pipe(map((res) => (res.data?.userId || "").trim())));
  }
  getConversation(conversationId) {
    return firstValueFrom(this.http.get(`${this.base}/conversations/${conversationId}/messages?page=0&size=50&sort=createdAt,asc`, { headers: this.headers }).pipe(map((res) => (res.data?.content ?? []).map((msg) => this.toConversationMessage(msg, conversationId)))));
  }
  markMessageAsRead(messageId) {
    return firstValueFrom(this.http.put(`${this.base}/conversations/${messageId}/messages/read`, {}, { headers: this.headers }).pipe(map(() => void 0)));
  }
  saveMessage(payload) {
    return __async(this, null, function* () {
      if (!payload.conversationId) {
        const created = yield firstValueFrom(this.http.post(`${this.base}/conversations`, {
          callerRole: "GUARDIAN",
          participantId: payload.instructorId || String(payload.teacherId),
          participantRole: "INSTRUCTOR",
          initialMessage: payload.body
        }, { headers: this.headers }).pipe(map((res) => res.data)));
        return {
          id: this.toNumber(`created-${Date.now()}`),
          conversationId: created?.id || "",
          studentScId: payload.studentScId,
          teacherId: payload.teacherId,
          guardianId: payload.guardianId,
          senderType: "PARENT",
          subject: payload.subject,
          body: payload.body,
          isRead: true,
          createdAt: created?.createdAt || created?.lastMessageAt || (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      return firstValueFrom(this.http.post(`${this.base}/conversations/${payload.conversationId}/messages`, { content: payload.body }, { headers: this.headers }).pipe(map((res) => {
        const msg = res.data;
        return {
          id: this.toNumber(msg?.id),
          conversationId: msg?.conversationId || payload.conversationId || "",
          studentScId: payload.studentScId,
          teacherId: payload.teacherId,
          guardianId: payload.guardianId,
          senderType: "PARENT",
          subject: payload.subject,
          body: msg?.content || payload.body,
          isRead: msg?.isRead ?? true,
          createdAt: msg?.createdAt || (/* @__PURE__ */ new Date()).toISOString()
        };
      })));
    });
  }
  sendMessageNotification(payload) {
    const recipientUserId = (payload.recipientUserId || "").trim();
    const messageId = (payload.messageId || "").trim();
    if (!recipientUserId || !messageId) {
      return Promise.resolve();
    }
    const referenceId = `${messageId}_${this.randomSixDigitNumber()}`;
    const parentDisplayName = (payload.parentDisplayName || "").trim() || "Parent";
    return firstValueFrom(this.http.post(this.notificationUrl, {
      referenceId,
      notifiedBy: parentDisplayName,
      sourceService: "Parent-Portal",
      notificationChannels: ["IN_APP"],
      toInAppId: [recipientUserId],
      subject: "Notification",
      body: `${parentDisplayName} sent you a message.`,
      serviceType: "INFO",
      createdBy: "PARENT"
    }, { headers: this.notificationHeaders })).then(() => void 0);
  }
  toParentMessage(conv) {
    this.contactsByConversation.set(conv.id, conv.contact);
    this.currentUserByConversation.set(conv.id, conv.currentUser);
    return {
      id: this.toNumber(conv.id),
      conversationId: conv.id,
      contactId: conv.contact?.id || "",
      studentId: conv.contact?.id || "",
      studentName: conv.contact?.name || "",
      teacherId: this.toNumber(conv.contact?.id),
      guardianId: null,
      teacherName: conv.contact?.name || "",
      senderType: conv.unreadCount > 0 ? "TEACHER" : "PARENT",
      lastMessagePreview: conv.lastMessagePreview || "",
      lastMessageTime: conv.lastMessageAt || "",
      isRead: conv.unreadCount === 0
    };
  }
  toConversationMessage(msg, conversationId) {
    const contact = this.contactsByConversation.get(conversationId);
    const currentUser = this.currentUserByConversation.get(conversationId);
    const sender = (msg.senderId || "").toLowerCase();
    const contactId = (contact?.id || "").toLowerCase();
    const currentUserId = (currentUser?.id || "").toLowerCase();
    const isTeacherSender = sender && contactId ? sender === contactId : sender !== currentUserId;
    return {
      id: this.toNumber(msg.id),
      conversationId: msg.conversationId || conversationId,
      teacherId: this.toNumber(contact?.id),
      guardianId: null,
      senderType: isTeacherSender ? "TEACHER" : "PARENT",
      subject: null,
      body: msg.content || "",
      isRead: msg.isRead ?? false,
      createdAt: msg.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: msg.createdAt || (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  toNumber(value) {
    const raw = (value ?? "").toString().trim();
    const direct = Number(raw);
    if (Number.isFinite(direct) && direct > 0) {
      return direct;
    }
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = hash * 31 + raw.charCodeAt(i) | 0;
    }
    return Math.abs(hash || 1);
  }
  randomSixDigitNumber() {
    return Math.floor(1e5 + Math.random() * 9e5).toString();
  }
  static \u0275fac = function MessageService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MessageService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MessageService, factory: _MessageService.\u0275fac, providedIn: "root" });
};
var _c0 = ["messagesArea"];
function MessageComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 22)(2, "div", 23);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "button", 24);
    \u0275\u0275listener("click", function MessageComponent_div_9_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.errorMessage = "");
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.errorMessage, " ");
  }
}
function MessageComponent_span_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.unreadCount);
  }
}
function MessageComponent_div_22_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "Loading..."));
  }
}
function MessageComponent_div_22_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No conversations yet."), " ");
  }
}
function MessageComponent_div_22_button_3_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const conv_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(conv_r4.unreadCount);
  }
}
function MessageComponent_div_22_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function MessageComponent_div_22_button_3_Template_button_click_0_listener() {
      const conv_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectConversation(conv_r4));
    });
    \u0275\u0275elementStart(1, "div", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 32)(4, "div", 33);
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "span", 34);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 35);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 36)(12, "div", 37);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, MessageComponent_div_22_button_3_div_14_Template, 2, 1, "div", 38);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const conv_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", (ctx_r1.selectedConversation == null ? null : ctx_r1.selectedConversation.id) === conv_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((conv_r4.participantName || "?").slice(0, 1));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", conv_r4.participantName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 8, "Instructor"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(conv_r4.lastMessage || ctx_r1.ts.translate("No messages yet"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatDate(conv_r4.lastMessageTime));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", conv_r4.unreadCount > 0);
  }
}
function MessageComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275template(1, MessageComponent_div_22_div_1_Template, 3, 3, "div", 27)(2, MessageComponent_div_22_div_2_Template, 3, 3, "div", 27)(3, MessageComponent_div_22_button_3_Template, 15, 10, "button", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loadingConversations);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingConversations && ctx_r1.filteredChatConversations.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredChatConversations)("ngForTrackBy", ctx_r1.trackConversation);
  }
}
function MessageComponent_div_23_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "Loading..."));
  }
}
function MessageComponent_div_23_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No contacts found."), " ");
  }
}
function MessageComponent_div_23_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function MessageComponent_div_23_button_3_Template_button_click_0_listener() {
      const contact_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openContactChat(contact_r6));
    });
    \u0275\u0275elementStart(1, "div", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 32)(4, "div", 33);
    \u0275\u0275text(5);
    \u0275\u0275elementStart(6, "span", 34);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 35);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const contact_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", (ctx_r1.activeContact == null ? null : ctx_r1.activeContact.id) === contact_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((contact_r6.fullName || "?").slice(0, 1));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", contact_r6.fullName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(contact_r6.roleLabel);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(contact_r6.email || "-");
  }
}
function MessageComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275template(1, MessageComponent_div_23_div_1_Template, 3, 3, "div", 27)(2, MessageComponent_div_23_div_2_Template, 3, 3, "div", 27)(3, MessageComponent_div_23_button_3_Template, 10, 6, "button", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.loadingContacts);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.loadingContacts && ctx_r1.filteredContacts.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.filteredContacts)("ngForTrackBy", ctx_r1.trackContact);
  }
}
function MessageComponent_div_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 42);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "Select a conversation"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, "Choose a chat from the left, or pick a contact to start a new one."));
  }
}
function MessageComponent_ng_container_26_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "New conversation"));
  }
}
function MessageComponent_ng_container_26_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "Loading messages..."));
  }
}
function MessageComponent_ng_container_26_ng_container_13_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const msg_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDate(msg_r8.createdAt), " ");
  }
}
function MessageComponent_ng_container_26_ng_container_13_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "span", 64);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const msg_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getOutgoingStatusLabel(msg_r8));
  }
}
function MessageComponent_ng_container_26_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, MessageComponent_ng_container_26_ng_container_13_div_1_Template, 2, 1, "div", 55);
    \u0275\u0275elementStart(2, "div", 56)(3, "div", 57)(4, "div", 58);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 59)(7, "span", 60);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(9, MessageComponent_ng_container_26_ng_container_13_div_9_Template, 3, 1, "div", 61);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const msg_r8 = ctx.$implicit;
    const i_r9 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.shouldShowDateLabel(i_r9));
    \u0275\u0275advance();
    \u0275\u0275classProp("msg-row-sent", ctx_r1.isOutgoing(msg_r8));
    \u0275\u0275advance();
    \u0275\u0275classProp("msg-sent", ctx_r1.isOutgoing(msg_r8))("msg-received", !ctx_r1.isOutgoing(msg_r8));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(msg_r8.content);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatTime(msg_r8.createdAt));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isOutgoing(msg_r8) && ctx_r1.shouldShowOutgoingStatus(msg_r8));
  }
}
function MessageComponent_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 43)(2, "div", 44);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 45)(5, "div", 46);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 47);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, MessageComponent_ng_container_26_div_9_Template, 3, 3, "div", 48);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 49, 0);
    \u0275\u0275template(12, MessageComponent_ng_container_26_div_12_Template, 3, 3, "div", 27)(13, MessageComponent_ng_container_26_ng_container_13_Template, 10, 10, "ng-container", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 51)(15, "textarea", 52);
    \u0275\u0275twoWayListener("ngModelChange", function MessageComponent_ng_container_26_Template_textarea_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newMessage, $event) || (ctx_r1.newMessage = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function MessageComponent_ng_container_26_Template_textarea_keydown_enter_15_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      $event.preventDefault();
      return \u0275\u0275resetView(ctx_r1.sendMessage());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 53);
    \u0275\u0275listener("click", function MessageComponent_ng_container_26_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.sendMessage());
    });
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r1.activeDisplayName || "?").slice(0, 1));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.activeDisplayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.activeRoleLabel);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.pendingContact && !ctx_r1.selectedConversation);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.loadingMessages);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.messages)("ngForTrackBy", ctx_r1.trackMessage);
    \u0275\u0275advance(2);
    \u0275\u0275property("placeholder", ctx_r1.ts.translate("Type a message..."));
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newMessage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.isSending || !ctx_r1.newMessage.trim());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 11, "Send"), " ");
  }
}
function MessageComponent_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40)(1, "div", 41);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 42);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 2, "Contact details"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, "Select a conversation to view contact info."));
  }
}
function MessageComponent_div_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 67);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 68);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 69)(8, "div", 70)(9, "span", 71);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 72);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 70)(15, "span", 71);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 72);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 70)(21, "span", 71);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 72);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 70)(27, "span", 71);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span", 72);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 70)(33, "span", 71);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 72);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r1.activeDisplayName || "?").slice(0, 1));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.activeDisplayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.activeRoleLabel);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 13, "Name"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.activeDisplayName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 15, "Email"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r1.activeContact == null ? null : ctx_r1.activeContact.email) || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 17, "Role"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.activeRoleLabel);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(29, 19, "Learner Name"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r1.activeContact == null ? null : ctx_r1.activeContact.learnerName) || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 21, "Course Name"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((ctx_r1.activeContact == null ? null : ctx_r1.activeContact.courseName) || "-");
  }
}
var MessageComponent = class _MessageComponent {
  cookieService;
  messageService;
  toastr;
  ts;
  messagesAreaRef;
  currentUserId = "";
  activeTab = "chats";
  searchTerm = "";
  newMessage = "";
  conversations = [];
  contacts = [];
  selectedConversation = null;
  selectedContact = null;
  pendingContact = null;
  messages = [];
  loadingConversations = false;
  loadingContacts = false;
  loadingMessages = false;
  isSending = false;
  errorMessage = "";
  unreadCount = 0;
  conversationRefreshMs = 1e4;
  messageRefreshMs = 5e3;
  nextMessageId = 1;
  messageStoreByConversation = {};
  conversationMetaById = {};
  conversationPollTimer = null;
  messagePollTimer = null;
  constructor(cookieService, messageService, toastr, ts) {
    this.cookieService = cookieService;
    this.messageService = messageService;
    this.toastr = toastr;
    this.ts = ts;
  }
  ngOnInit() {
    this.currentUserId = this.resolveCurrentUserId() || "guardian";
    this.loadConversations();
    this.conversationPollTimer = setInterval(() => {
      this.loadConversations(true);
    }, this.conversationRefreshMs);
  }
  ngOnDestroy() {
    this.clearPollingTimers();
  }
  reloadPageData() {
    return __async(this, null, function* () {
      this.clearPollingTimers();
      this.currentUserId = this.resolveCurrentUserId() || "guardian";
      yield this.loadConversations();
      this.conversationPollTimer = setInterval(() => {
        void this.loadConversations(true);
      }, this.conversationRefreshMs);
    });
  }
  get filteredChatConversations() {
    const q = this.normalize(this.searchTerm);
    const chatItems = this.conversations.filter((item) => item.hasServerConversation || !!item.lastMessage);
    if (!q) {
      return chatItems;
    }
    return chatItems.filter((item) => this.normalize(item.participantName).includes(q) || this.normalize(item.lastMessage).includes(q) || this.normalize(item.participantId).includes(q) || this.normalize(item.studentId).includes(q));
  }
  get contactItems() {
    return this.contacts;
  }
  get filteredContacts() {
    const q = this.normalize(this.searchTerm);
    const contacts = this.contactItems;
    if (!q) {
      return contacts;
    }
    return contacts.filter((item) => this.normalize(item.fullName).includes(q) || this.normalize(item.id).includes(q) || this.normalize(item.roleLabel).includes(q) || this.normalize(item.email || "").includes(q) || this.normalize(item.learnerName || "").includes(q) || this.normalize(item.courseName || "").includes(q));
  }
  get hasActiveChat() {
    return !!(this.selectedConversation || this.pendingContact);
  }
  get activeDisplayName() {
    if (this.selectedConversation) {
      return this.selectedConversation.participantName || this.selectedConversation.participantId;
    }
    return this.pendingContact?.fullName || "";
  }
  get activeRoleLabel() {
    if (this.selectedConversation) {
      return "Instructor";
    }
    return this.pendingContact?.roleLabel || "Instructor";
  }
  get activeContact() {
    if (this.selectedConversation) {
      return this.selectedContact;
    }
    return this.pendingContact;
  }
  setTab(tab) {
    this.activeTab = tab;
    this.searchTerm = "";
  }
  selectConversation(item, startPolling = true) {
    return __async(this, null, function* () {
      if (!item?.id) {
        return;
      }
      this.pendingContact = null;
      this.selectedConversation = item;
      this.selectedContact = this.contactItems.find((contact) => contact.conversationId === item.id || contact.id === item.conversationKey) || null;
      this.newMessage = "";
      this.errorMessage = "";
      yield this.loadConversationMessages(item);
      item.unreadCount = 0;
      this.scheduleScrollToBottom(true);
      if (startPolling) {
        this.startMessagePolling();
      }
    });
  }
  openContactChat(contact) {
    return __async(this, null, function* () {
      this.selectedContact = contact;
      const existing = this.conversations.find((conv) => conv.conversationKey === contact.id && conv.hasServerConversation);
      if (existing) {
        this.activeTab = "chats";
        yield this.selectConversation(existing);
        return;
      }
      this.pendingContact = contact;
      this.selectedConversation = null;
      this.messages = [];
      if (this.messagePollTimer) {
        clearInterval(this.messagePollTimer);
        this.messagePollTimer = null;
      }
    });
  }
  sendMessage() {
    return __async(this, null, function* () {
      if (this.isSending) {
        return;
      }
      const trimmed = (this.newMessage || "").trim();
      if (!trimmed) {
        return;
      }
      this.isSending = true;
      this.errorMessage = "";
      try {
        let selected = this.selectedConversation;
        if (!selected && this.pendingContact) {
          const pendingConversation = this.conversations.find((item) => item.conversationKey === this.pendingContact?.id);
          if (pendingConversation) {
            selected = pendingConversation;
          } else {
            const draftConversation = {
              id: this.toSyntheticConversationId(this.pendingContact.id),
              conversationKey: this.pendingContact.id,
              participantId: this.pendingContact.instructorId || `teacher-${this.pendingContact.teacherId}`,
              participantName: this.pendingContact.fullName,
              participantEmail: "",
              lastMessage: "",
              lastMessageTime: "",
              unreadCount: 0,
              teacherId: this.pendingContact.teacherId,
              instructorId: this.pendingContact.instructorId,
              instructorProfileId: this.pendingContact.instructorProfileId || this.pendingContact.instructorId,
              recipientUserId: this.pendingContact.recipientUserId,
              studentId: this.pendingContact.studentId,
              hasServerConversation: false
            };
            this.conversations = this.sortConversationsByActivityDesc([...this.conversations, draftConversation]);
            selected = draftConversation;
          }
        }
        if (!selected) {
          return;
        }
        const draftConversationId = selected.id;
        const meta = this.getConversationMeta(draftConversationId, selected);
        const payload = {
          conversationId: selected.hasServerConversation ? draftConversationId : null,
          studentScId: meta.studentScId,
          teacherId: meta.teacherId,
          instructorId: meta.instructorId,
          guardianId: meta.guardianId,
          senderType: "PARENT",
          subject: "Reply",
          body: trimmed
        };
        const savedRaw = yield this.messageService.saveMessage(payload);
        const serverConversationId = this.toSafeString(savedRaw?.conversationId);
        const effectiveConversationId = !selected.hasServerConversation && serverConversationId ? this.promoteConversationToServer(draftConversationId, serverConversationId) : draftConversationId;
        const message = savedRaw?.conversationId ? this.mapConversationMessage(__spreadProps(__spreadValues({}, savedRaw), { conversationId: effectiveConversationId })) : {
          id: this.nextMessageId++,
          content: trimmed,
          senderId: this.currentUserId,
          receiverId: selected.participantId,
          conversationId: effectiveConversationId,
          isRead: false,
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          senderType: "PARENT"
        };
        const thread = this.messageStoreByConversation[effectiveConversationId] || [];
        thread.push(message);
        this.messageStoreByConversation[effectiveConversationId] = thread;
        const conv = this.conversations.find((c) => c.id === effectiveConversationId);
        if (conv) {
          conv.lastMessage = message.content;
          conv.lastMessageTime = message.createdAt;
          conv.unreadCount = 0;
        }
        this.pendingContact = null;
        this.newMessage = "";
        this.messages = this.sortMessagesByDateAsc(thread);
        this.conversations = this.sortConversationsByActivityDesc([...this.conversations]);
        this.scheduleScrollToBottom(true);
        const refreshedSelected = this.conversations.find((item) => item.id === effectiveConversationId);
        if (refreshedSelected) {
          this.selectedConversation = refreshedSelected;
          this.selectedContact = this.contactItems.find((contact) => contact.conversationId === refreshedSelected.id || contact.id === refreshedSelected.conversationKey) || this.selectedContact;
        }
        const notificationPayload = yield this.buildNotificationPayload(savedRaw, selected);
        if (notificationPayload) {
          try {
            yield this.messageService.sendMessageNotification(notificationPayload);
          } catch (error) {
            console.error("Message notification failed.", error);
          }
        } else {
          console.warn("Message notification was not sent because the recipient user ID is unavailable.", {
            conversationId: selected.id,
            recipientName: selected.participantName
          });
        }
        yield this.silentlyRefreshAfterSend(effectiveConversationId);
      } catch {
        this.errorMessage = this.ts.translate("Unable to send message right now.");
      } finally {
        this.isSending = false;
      }
    });
  }
  formatTime(dateText) {
    if (!dateText) {
      return "";
    }
    const date = new Date(dateText);
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  formatDate(dateText) {
    if (!dateText) {
      return "";
    }
    const date = new Date(dateText);
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    const today = /* @__PURE__ */ new Date();
    if (date.toDateString() === today.toDateString()) {
      return this.ts.translate("Today");
    }
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      return this.ts.translate("Yesterday");
    }
    return date.toLocaleDateString();
  }
  shouldShowDateLabel(index) {
    const currentMessage = this.messages[index];
    if (!currentMessage?.createdAt) {
      return false;
    }
    if (index === 0) {
      return true;
    }
    const previousMessage = this.messages[index - 1];
    if (!previousMessage?.createdAt) {
      return true;
    }
    return new Date(currentMessage.createdAt).toDateString() !== new Date(previousMessage.createdAt).toDateString();
  }
  isOutgoing(message) {
    return ["PARENT", "GUARDIAN"].includes((message.senderType || "").toUpperCase());
  }
  shouldShowOutgoingStatus(msg) {
    return this.shouldShowSentStatus(msg) || this.shouldShowReadStatus(msg);
  }
  getOutgoingStatusLabel(msg) {
    if (this.shouldShowReadStatus(msg)) {
      return this.ts.translate("Read");
    }
    return this.ts.translate("Sent");
  }
  trackConversation(_, item) {
    return item.id;
  }
  trackContact(_, item) {
    return item.id;
  }
  trackMessage(_, item) {
    return item.id;
  }
  loadConversations(silent = false) {
    return __async(this, null, function* () {
      if (!silent) {
        this.loadingConversations = true;
      }
      this.loadingContacts = true;
      this.errorMessage = "";
      const parentId = this.resolveParentId();
      const [inboxResult, teachersResult] = yield Promise.allSettled([
        this.messageService.getInbox(parentId),
        this.messageService.getTeachers(parentId)
      ]);
      const inboxItems = this.resolveApiList(inboxResult, true);
      const teacherItems = this.resolveApiList(teachersResult, true);
      if (!inboxItems && !teacherItems) {
        this.errorMessage = "";
        this.showLoadError(inboxResult.status === "rejected" ? inboxResult.reason : teachersResult.status === "rejected" ? teachersResult.reason : null, "Unable to load conversations right now.");
        this.conversations = [];
        this.contacts = [];
        this.messageStoreByConversation = {};
        this.conversationMetaById = {};
        this.unreadCount = 0;
        this.loadingConversations = false;
        this.loadingContacts = false;
        return;
      }
      this.messageStoreByConversation = {};
      this.conversationMetaById = {};
      this.nextMessageId = 1;
      const conversationsByKey = /* @__PURE__ */ new Map();
      (inboxItems || []).forEach((item) => {
        const teacherId = Number(item.teacherId || 0);
        const studentId = this.toSafeString(item.studentId);
        const conversationKey = this.toConversationKey(teacherId, studentId);
        const conversationId = this.toSafeString(item.conversationId) || this.toSyntheticConversationId(conversationKey);
        const mapped = {
          id: conversationId,
          conversationKey,
          participantId: `teacher-${teacherId}`,
          participantName: this.toSafeString(item.teacherName) || `teacher-${teacherId}`,
          participantEmail: "",
          lastMessage: this.toSafeString(item.lastMessagePreview),
          lastMessageTime: this.toSafeString(item.lastMessageTime),
          unreadCount: this.toSafeString(item.senderType).toUpperCase() === "TEACHER" ? item.isRead ? 0 : 1 : 0,
          teacherId,
          instructorId: "",
          instructorProfileId: this.toSafeString(item.contactId),
          recipientUserId: "",
          studentId,
          hasServerConversation: true
        };
        const existing = conversationsByKey.get(conversationKey);
        if (!existing || this.asEpoch(mapped.lastMessageTime) > this.asEpoch(existing.lastMessageTime)) {
          conversationsByKey.set(conversationKey, mapped);
        }
        this.conversationMetaById[conversationId] = {
          studentScId: studentId,
          teacherId,
          instructorId: "",
          instructorProfileId: this.toSafeString(item.contactId),
          recipientUserId: "",
          guardianId: this.resolveGuardianId(item.guardianId, parentId)
        };
        this.messageStoreByConversation[conversationId] = mapped.lastMessage ? [
          {
            id: this.nextMessageId++,
            content: mapped.lastMessage,
            senderId: mapped.participantId,
            receiverId: this.currentUserId,
            conversationId,
            isRead: mapped.unreadCount === 0,
            createdAt: mapped.lastMessageTime || (/* @__PURE__ */ new Date()).toISOString(),
            senderType: "TEACHER"
          }
        ] : [];
      });
      const contactMap = /* @__PURE__ */ new Map();
      (teacherItems || []).forEach((teacher) => {
        const teacherId = Number(teacher.id || 0);
        const studentId = this.toSafeString(teacher.studentId);
        const conversationKey = this.toConversationKey(teacherId, studentId);
        const existingConversation = conversationsByKey.get(conversationKey) || Array.from(conversationsByKey.values()).find((conv) => conv.teacherId === teacherId || this.normalize(conv.participantName) === this.normalize(teacher.fullName));
        contactMap.set(conversationKey, {
          id: conversationKey,
          fullName: this.toSafeString(teacher.fullName) || `teacher-${teacherId}`,
          roleLabel: "Instructor",
          email: teacher.email || "",
          teacherId,
          instructorId: this.toSafeString(teacher.instructorId),
          instructorProfileId: this.toSafeString(teacher.instructorId),
          recipientUserId: this.toSafeString(teacher.userId || teacher.instructorId),
          studentId,
          learnerName: this.toSafeString(teacher.learnerName),
          courseName: this.toSafeString(teacher.courseName),
          conversationId: existingConversation?.id || this.toSyntheticConversationId(conversationKey),
          hasServerConversation: !!existingConversation?.hasServerConversation
        });
        if (existingConversation) {
          if (!existingConversation.participantName || existingConversation.participantName.startsWith("teacher-")) {
            existingConversation.participantName = this.toSafeString(teacher.fullName) || existingConversation.participantName;
          }
          existingConversation.instructorId = this.toSafeString(teacher.instructorId);
          existingConversation.instructorProfileId = existingConversation.instructorProfileId || this.toSafeString(teacher.instructorId);
          existingConversation.recipientUserId = this.toSafeString(teacher.userId || teacher.instructorId);
          const existingMeta = this.conversationMetaById[existingConversation.id];
          if (existingMeta) {
            existingMeta.instructorId = this.toSafeString(teacher.instructorId);
            existingMeta.recipientUserId = this.toSafeString(teacher.userId || teacher.instructorId);
            existingMeta.guardianId = this.resolveGuardianId(teacher.guardianId, existingMeta.guardianId ?? parentId);
          }
        }
      });
      Array.from(conversationsByKey.values()).forEach((conversation) => {
        if (contactMap.has(conversation.conversationKey)) {
          return;
        }
        const existingByTeacher = Array.from(contactMap.values()).find((contact) => contact.teacherId === conversation.teacherId);
        if (existingByTeacher) {
          if (!existingByTeacher.hasServerConversation && conversation.hasServerConversation) {
            existingByTeacher.conversationId = conversation.id;
            existingByTeacher.hasServerConversation = true;
          }
          if (!existingByTeacher.email) {
            existingByTeacher.email = conversation.participantEmail || "";
          }
          if (!existingByTeacher.instructorId) {
            existingByTeacher.instructorId = conversation.instructorId || "";
          }
          return;
        }
        contactMap.set(conversation.conversationKey, {
          id: conversation.conversationKey,
          fullName: conversation.participantName || conversation.participantId,
          roleLabel: "Instructor",
          email: conversation.participantEmail || "",
          teacherId: conversation.teacherId,
          instructorId: conversation.instructorId || "",
          instructorProfileId: conversation.instructorProfileId || conversation.instructorId || "",
          recipientUserId: conversation.recipientUserId || "",
          studentId: conversation.studentId,
          learnerName: "",
          courseName: "",
          conversationId: conversation.id,
          hasServerConversation: conversation.hasServerConversation
        });
      });
      this.contacts = Array.from(contactMap.values()).sort((a, b) => a.fullName.localeCompare(b.fullName));
      this.conversations = this.sortConversationsByActivityDesc(Array.from(conversationsByKey.values()));
      this.unreadCount = this.conversations.reduce((sum, item) => sum + (item.unreadCount || 0), 0);
      this.loadingConversations = false;
      this.loadingContacts = false;
      if (this.conversations.length === 0) {
        this.messages = [];
        this.selectedConversation = null;
        this.pendingContact = null;
        this.selectedContact = null;
        return;
      }
      const previousSelectionKey = this.selectedConversation?.conversationKey;
      const selected = previousSelectionKey ? this.conversations.find((item) => item.conversationKey === previousSelectionKey) : this.filteredChatConversations[0] || this.conversations[0];
      if (selected && !silent) {
        yield this.selectConversation(selected, false);
      } else if (selected && this.selectedConversation) {
        this.selectedConversation = selected;
      }
    });
  }
  loadConversationMessages(conversation) {
    return __async(this, null, function* () {
      this.loadingMessages = true;
      this.errorMessage = "";
      if (!conversation.hasServerConversation) {
        const fallback = this.messageStoreByConversation[conversation.id] || [];
        this.messages = this.sortMessagesByDateAsc(fallback);
        this.loadingMessages = false;
        return;
      }
      try {
        const conversationRes = yield this.messageService.getConversation(conversation.id);
        const apiMessages = Array.isArray(conversationRes) ? conversationRes : [];
        const mapped = apiMessages.map((item) => this.mapConversationMessage(item));
        this.messageStoreByConversation[conversation.id] = mapped;
        const first = apiMessages[0];
        if (first) {
          this.conversationMetaById[conversation.id] = {
            studentScId: first.studentScId || this.conversationMetaById[conversation.id]?.studentScId || conversation.studentId,
            teacherId: Number(first.teacherId || this.conversationMetaById[conversation.id]?.teacherId || conversation.teacherId),
            guardianId: this.resolveGuardianId(first.guardianId, this.conversationMetaById[conversation.id]?.guardianId ?? this.resolveParentId())
          };
        }
        this.messages = this.sortMessagesByDateAsc(mapped);
        const conv = this.conversations.find((c) => c.id === conversation.id);
        const last = this.messages[this.messages.length - 1];
        if (conv && last) {
          conv.lastMessage = last.content;
          conv.lastMessageTime = last.createdAt;
        }
      } catch (error) {
        const status = error?.status ?? error?.response?.status;
        this.errorMessage = "";
        if (status !== 404) {
          this.showLoadError(error, "Unable to load conversation messages right now.");
        }
        const fallback = this.messageStoreByConversation[conversation.id] || [];
        this.messages = this.sortMessagesByDateAsc(fallback);
      } finally {
        this.loadingMessages = false;
      }
    });
  }
  pollMessages() {
    return __async(this, null, function* () {
      if (!this.selectedConversation?.id || !this.selectedConversation.hasServerConversation) {
        return;
      }
      try {
        const conversationRes = yield this.messageService.getConversation(this.selectedConversation.id);
        const nextMessages = this.sortMessagesByDateAsc((Array.isArray(conversationRes) ? conversationRes : []).map((item) => this.mapConversationMessage(item)));
        const shouldKeepBottomPinned = this.isNearBottom();
        const hasChanges = nextMessages.length !== this.messages.length || nextMessages.some((message, index) => message.id !== this.messages[index]?.id || message.createdAt !== this.messages[index]?.createdAt || message.isRead !== this.messages[index]?.isRead);
        if (hasChanges) {
          this.messages = nextMessages;
          this.scheduleScrollToBottom(shouldKeepBottomPinned);
        }
      } catch {
      }
    });
  }
  silentlyRefreshAfterSend(conversationId) {
    return __async(this, null, function* () {
      yield this.loadConversations(true);
      const refreshedConversation = this.conversations.find((item) => item.id === conversationId) || this.conversations.find((item) => item.conversationKey === this.selectedConversation?.conversationKey);
      if (!refreshedConversation) {
        return;
      }
      this.selectedConversation = refreshedConversation;
      this.selectedContact = this.contactItems.find((contact) => contact.conversationId === refreshedConversation.id || contact.id === refreshedConversation.conversationKey) || this.selectedContact;
      if (refreshedConversation.hasServerConversation) {
        yield this.pollMessages();
        this.startMessagePolling();
        this.scheduleScrollToBottom(true);
      }
    });
  }
  isNearBottom(threshold = 80) {
    const container = this.messagesAreaRef?.nativeElement;
    if (!container) {
      return true;
    }
    return container.scrollHeight - container.scrollTop - container.clientHeight <= threshold;
  }
  scheduleScrollToBottom(force = false) {
    if (!force && !this.isNearBottom()) {
      return;
    }
    requestAnimationFrame(() => {
      const container = this.messagesAreaRef?.nativeElement;
      if (!container) {
        return;
      }
      container.scrollTop = container.scrollHeight;
    });
  }
  clearPollingTimers() {
    if (this.conversationPollTimer) {
      clearInterval(this.conversationPollTimer);
      this.conversationPollTimer = null;
    }
    if (this.messagePollTimer) {
      clearInterval(this.messagePollTimer);
      this.messagePollTimer = null;
    }
  }
  startMessagePolling() {
    if (this.messagePollTimer) {
      clearInterval(this.messagePollTimer);
    }
    this.messagePollTimer = setInterval(() => {
      this.pollMessages();
    }, this.messageRefreshMs);
  }
  showLoadError(error, fallback) {
    this.toastr.error(getHttpErrorMessage(error, this.ts.translate(fallback)), "", {
      positionClass: "toast-top-right"
    });
  }
  shouldShowSentStatus(msg) {
    return this.getLastMessageSentByMe()?.id === msg.id;
  }
  shouldShowReadStatus(msg) {
    const lastSentMessage = this.getLastMessageSentByMe();
    if (!lastSentMessage || lastSentMessage.isRead) {
      return false;
    }
    return this.getLastReadMessageSentByMe()?.id === msg.id;
  }
  getLastMessageSentByMe() {
    for (let index = this.messages.length - 1; index >= 0; index -= 1) {
      const message = this.messages[index];
      if (message && this.isOutgoing(message)) {
        return message;
      }
    }
    return void 0;
  }
  getLastReadMessageSentByMe() {
    for (let index = this.messages.length - 1; index >= 0; index -= 1) {
      const message = this.messages[index];
      if (message && this.isOutgoing(message) && message.isRead) {
        return message;
      }
    }
    return void 0;
  }
  resolveCurrentUserId() {
    return (this.cookieService.getCookie("identity") || localStorage.getItem("identity") || sessionStorage.getItem("identity") || "").trim();
  }
  resolveCurrentParentDisplayName() {
    const firstName = (this.cookieService.getCookie("firstName") || localStorage.getItem("firstName") || sessionStorage.getItem("firstName") || "").trim();
    const lastName = (this.cookieService.getCookie("lastName") || localStorage.getItem("lastName") || sessionStorage.getItem("lastName") || "").trim();
    const displayName = (this.cookieService.getCookie("displayName") || localStorage.getItem("displayName") || sessionStorage.getItem("displayName") || "").trim();
    return displayName || [firstName, lastName].filter(Boolean).join(" ").trim() || "Parent";
  }
  normalize(value) {
    return (value || "").toLowerCase().trim();
  }
  resolveParentId() {
    const raw = this.currentUserId || this.resolveCurrentUserId();
    return (raw || "27").trim();
  }
  getConversationMeta(conversationId, selectedConversation) {
    const existing = this.conversationMetaById[conversationId];
    if (existing) {
      return existing;
    }
    const selected = selectedConversation || this.selectedConversation;
    const meta = {
      studentScId: selected?.studentId || "",
      teacherId: Number(selected?.teacherId || 0),
      instructorId: this.toSafeString(selected?.instructorId || this.pendingContact?.instructorId),
      instructorProfileId: this.toSafeString(selected?.instructorProfileId || this.pendingContact?.instructorProfileId),
      recipientUserId: this.toSafeString(selected?.recipientUserId || this.pendingContact?.recipientUserId),
      guardianId: this.resolveParentId()
    };
    this.conversationMetaById[conversationId] = meta;
    return meta;
  }
  buildNotificationPayload(savedMessage, selectedConversation) {
    return __async(this, null, function* () {
      const recipientUserId = (yield this.fetchRecipientUserId(selectedConversation)) || this.resolveRecipientUserId(selectedConversation);
      const messageId = this.toSafeString(savedMessage?.id);
      if (!recipientUserId || !messageId) {
        return null;
      }
      return {
        messageId,
        recipientUserId,
        parentDisplayName: this.resolveCurrentParentDisplayName()
      };
    });
  }
  fetchRecipientUserId(conversation) {
    return __async(this, null, function* () {
      try {
        return yield this.messageService.getInstructorUserId(conversation.instructorProfileId || conversation.instructorId || "");
      } catch (error) {
        console.warn("Unable to resolve the message recipient user ID.", error);
        return "";
      }
    });
  }
  mapConversationMessage(item) {
    const senderType = (item.senderType || "").toUpperCase();
    const senderId = senderType === "TEACHER" ? `teacher-${item.teacherId ?? ""}` : ["PARENT", "GUARDIAN"].includes(senderType) ? `guardian-${item.guardianId ?? ""}` : this.currentUserId;
    const receiverId = senderType === "TEACHER" ? this.currentUserId : `teacher-${item.teacherId ?? ""}`;
    return {
      id: item.id,
      content: item.body || item.subject || "",
      senderId,
      receiverId,
      conversationId: item.conversationId || this.selectedConversation?.id || "",
      isRead: !!item.isRead,
      createdAt: item.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
      senderType: senderType || "UNKNOWN"
    };
  }
  promoteConversationToServer(draftConversationId, serverConversationId) {
    if (!draftConversationId || !serverConversationId || draftConversationId === serverConversationId) {
      return serverConversationId || draftConversationId;
    }
    const conversation = this.conversations.find((item) => item.id === draftConversationId);
    if (conversation) {
      conversation.id = serverConversationId;
      conversation.hasServerConversation = true;
    }
    if (this.selectedConversation?.id === draftConversationId) {
      this.selectedConversation.id = serverConversationId;
      this.selectedConversation.hasServerConversation = true;
    }
    const draftThread = this.messageStoreByConversation[draftConversationId];
    if (draftThread) {
      this.messageStoreByConversation[serverConversationId] = draftThread.map((item) => item.conversationId === draftConversationId ? __spreadProps(__spreadValues({}, item), { conversationId: serverConversationId }) : item);
      delete this.messageStoreByConversation[draftConversationId];
    }
    const draftMeta = this.conversationMetaById[draftConversationId];
    if (draftMeta) {
      this.conversationMetaById[serverConversationId] = draftMeta;
      delete this.conversationMetaById[draftConversationId];
    }
    this.messages = this.messages.map((item) => item.conversationId === draftConversationId ? __spreadProps(__spreadValues({}, item), { conversationId: serverConversationId }) : item);
    return serverConversationId;
  }
  resolveRecipientUserId(conversation) {
    const matchingContact = this.contactItems.find((contact) => contact.conversationId === conversation?.id || contact.id === conversation?.conversationKey);
    const matchingNameContact = this.contactItems.find((contact) => this.normalize(contact.fullName) === this.normalize(conversation?.participantName || ""));
    const conversationMeta = conversation ? this.conversationMetaById[conversation.id] : null;
    return this.toSafeString(matchingContact?.recipientUserId || matchingNameContact?.recipientUserId || conversation?.recipientUserId || conversationMeta?.recipientUserId || matchingContact?.instructorId || matchingNameContact?.instructorId || conversationMeta?.instructorId || conversation?.instructorId || (!conversation ? this.pendingContact?.instructorId : ""));
  }
  sortMessagesByDateAsc(messages) {
    return [...messages].sort((a, b) => this.asEpoch(a.createdAt) - this.asEpoch(b.createdAt));
  }
  sortConversationsByActivityDesc(conversations) {
    return [...conversations].sort((a, b) => {
      const diff = this.asEpoch(b.lastMessageTime) - this.asEpoch(a.lastMessageTime);
      if (diff !== 0) {
        return diff;
      }
      return a.participantName.localeCompare(b.participantName);
    });
  }
  asEpoch(dateText) {
    if (!dateText) {
      return 0;
    }
    const parsed = new Date(dateText).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  toSafeString(value) {
    return (value ?? "").toString().trim();
  }
  resolveGuardianId(fromApi, fallback) {
    if (fromApi !== void 0 && fromApi !== null && this.toSafeString(fromApi)) {
      return fromApi;
    }
    if (fallback !== void 0 && fallback !== null && this.toSafeString(fallback)) {
      return fallback;
    }
    return null;
  }
  toConversationKey(teacherId, studentId) {
    return `teacher-${teacherId}-student-${studentId || "unknown"}`;
  }
  toSyntheticConversationId(conversationKey) {
    return `pending-${conversationKey}`;
  }
  resolveApiList(result, treat404AsEmpty) {
    if (result.status === "fulfilled") {
      return Array.isArray(result.value) ? result.value : [];
    }
    const status = result.reason?.status ?? result.reason?.response?.status;
    if (treat404AsEmpty && status === 404) {
      return [];
    }
    return null;
  }
  static \u0275fac = function MessageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MessageComponent)(\u0275\u0275directiveInject(AppCookieService), \u0275\u0275directiveInject(MessageService), \u0275\u0275directiveInject(ToastrService), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MessageComponent, selectors: [["app-message"]], viewQuery: function MessageComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.messagesAreaRef = _t.first);
    }
  }, decls: 30, vars: 27, consts: [["messagesArea", ""], [1, "container-fluid", "messaging-page"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], ["class", "row mb-2", 4, "ngIf"], [1, "row", "g-2", "messaging-panels"], [1, "col-3", "panel", "panel-left"], [1, "panel-tabs"], ["type", "button", 1, "btn", "btn-sm", "tab-btn", 3, "click"], ["class", "unread-pill", 4, "ngIf"], [1, "panel-search"], ["type", "text", 1, "form-control", "form-control-sm", 3, "ngModelChange", "placeholder", "ngModel"], ["class", "panel-list", 4, "ngIf"], [1, "col-5", "panel", "panel-middle"], ["class", "empty-state", 4, "ngIf"], [4, "ngIf"], [1, "col-4", "panel", "panel-right"], ["class", "contact-info", 4, "ngIf"], [1, "row", "mb-2"], [1, "col-12"], ["role", "alert", 1, "alert", "alert-danger", "alert-dismissible", "mb-0"], ["type", "button", 1, "btn-close", 3, "click"], [1, "unread-pill"], [1, "panel-list"], ["class", "text-center py-3 text-muted small", 4, "ngIf"], ["type", "button", "class", "chat-list-item", 3, "active", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "text-center", "py-3", "text-muted", "small"], ["type", "button", 1, "chat-list-item", 3, "click"], [1, "item-avatar"], [1, "item-body"], [1, "item-name"], [1, "item-role", "badge-role"], [1, "item-preview"], [1, "item-meta"], [1, "item-time"], ["class", "unread-badge", 4, "ngIf"], [1, "unread-badge"], [1, "empty-state"], [1, "empty-title"], [1, "empty-sub"], [1, "chat-header"], [1, "chat-avatar"], [1, "chat-header-info"], [1, "chat-header-name"], [1, "chat-header-role"], ["class", "chat-header-new-label", 4, "ngIf"], [1, "messages-area"], [4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "send-bar"], ["rows", "1", 1, "form-control", "send-input", 3, "ngModelChange", "keydown.enter", "placeholder", "ngModel"], ["type", "button", 1, "btn", "btn-primary", "send-btn", 3, "click", "disabled"], [1, "chat-header-new-label"], ["class", "msg-date-label", 4, "ngIf"], [1, "msg-row"], [1, "msg-bubble"], [1, "msg-content"], [1, "msg-footer"], [1, "msg-time"], ["class", "msg-status-row", 4, "ngIf"], [1, "msg-date-label"], [1, "msg-status-row"], [1, "msg-status-label"], [1, "contact-info"], [1, "contact-avatar"], [1, "contact-name"], [1, "contact-role-badge"], [1, "contact-details"], [1, "detail-row"], [1, "detail-label"], [1, "detail-value"]], template: function MessageComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div", 3)(3, "div", 4)(4, "span", 5);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 6);
      \u0275\u0275element(8, "app-breadcrumb");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(9, MessageComponent_div_9_Template, 5, 1, "div", 7);
      \u0275\u0275elementStart(10, "div", 8)(11, "div", 9)(12, "div", 10)(13, "button", 11);
      \u0275\u0275listener("click", function MessageComponent_Template_button_click_13_listener() {
        return ctx.setTab("chats");
      });
      \u0275\u0275text(14);
      \u0275\u0275pipe(15, "aceTranslate");
      \u0275\u0275template(16, MessageComponent_span_16_Template, 2, 1, "span", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "button", 11);
      \u0275\u0275listener("click", function MessageComponent_Template_button_click_17_listener() {
        return ctx.setTab("contacts");
      });
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 13)(21, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function MessageComponent_Template_input_ngModelChange_21_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(22, MessageComponent_div_22_Template, 4, 4, "div", 15)(23, MessageComponent_div_23_Template, 4, 4, "div", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 16);
      \u0275\u0275template(25, MessageComponent_div_25_Template, 7, 6, "div", 17)(26, MessageComponent_ng_container_26_Template, 19, 13, "ng-container", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "div", 19);
      \u0275\u0275template(28, MessageComponent_div_28_Template, 7, 6, "div", 17)(29, MessageComponent_div_29_Template, 38, 23, "div", 20);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 21, "Messaging"));
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("btn-primary", ctx.activeTab === "chats")("btn-outline-secondary", ctx.activeTab !== "chats");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(15, 23, "Chats"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.unreadCount > 0);
      \u0275\u0275advance();
      \u0275\u0275classProp("btn-primary", ctx.activeTab === "contacts")("btn-outline-secondary", ctx.activeTab !== "contacts");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 25, "Contacts"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("placeholder", ctx.ts.translate("Search..."));
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "chats");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.activeTab === "contacts");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.hasActiveChat);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.hasActiveChat);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.hasActiveChat);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.hasActiveChat);
    }
  }, dependencies: [NgForOf, NgIf, DefaultValueAccessor, NgControlStatus, NgModel, BreadcrumbComponent, AceTranslatePipe], styles: ["/* src/app/layouts/message/message.component.scss */\n.messaging-page {\n  padding-bottom: 0;\n}\n.messaging-panels {\n  height: calc(100vh - 140px);\n  overflow: hidden;\n}\n.panel {\n  height: 100%;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: #ffffff;\n}\n.panel-left {\n  padding: 0;\n}\n.panel-tabs {\n  display: flex;\n  gap: 8px;\n  padding: 12px 12px 8px;\n  border-bottom: 1px solid #e0e0e0;\n  flex-shrink: 0;\n}\n.tab-btn {\n  flex: 1;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.unread-pill {\n  min-width: 18px;\n  height: 18px;\n  border-radius: 9px;\n  padding: 0 6px;\n  font-size: 10px;\n  line-height: 18px;\n  background: #ffffff;\n  color: #0d6efd;\n}\n.panel-search {\n  padding: 8px 12px;\n  flex-shrink: 0;\n  border-bottom: 1px solid #e0e0e0;\n}\n.panel-list {\n  flex: 1;\n  overflow-y: auto;\n}\n.chat-list-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  cursor: pointer;\n  transition: background 0.15s;\n  border: 0;\n  border-bottom: 1px solid #e0e0e0;\n  background: transparent;\n  width: 100%;\n  text-align: left;\n}\n.chat-list-item:hover {\n  background: #f5f7fa;\n}\n.chat-list-item.active {\n  background: #e8f0fe;\n}\n.item-avatar,\n.chat-avatar,\n.contact-avatar {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: #0d6efd;\n  color: #ffffff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 14px;\n  font-weight: 700;\n  text-transform: uppercase;\n  flex-shrink: 0;\n}\n.item-body {\n  flex: 1;\n  min-width: 0;\n}\n.item-name {\n  font-size: 13px;\n  font-weight: 600;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.item-preview {\n  font-size: 12px;\n  color: #888888;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  margin-top: 2px;\n}\n.item-meta {\n  flex-shrink: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 4px;\n}\n.item-time {\n  font-size: 11px;\n  color: #aaaaaa;\n}\n.badge-role {\n  font-size: 10px;\n  font-weight: 500;\n  color: #0d6efd;\n  background: #e8f0fe;\n  border-radius: 4px;\n  padding: 1px 5px;\n  white-space: nowrap;\n}\n.unread-badge {\n  background: #0d6efd;\n  color: #ffffff;\n  border-radius: 50%;\n  width: 18px;\n  height: 18px;\n  font-size: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 700;\n}\n.panel-middle {\n  padding: 0;\n}\n.chat-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  border-bottom: 1px solid #e0e0e0;\n  flex-shrink: 0;\n  background: #fafafa;\n}\n.chat-header-info {\n  flex: 1;\n}\n.chat-header-name {\n  font-size: 14px;\n  font-weight: 600;\n}\n.chat-header-role {\n  font-size: 12px;\n  color: #888888;\n}\n.chat-header-new-label {\n  font-size: 11px;\n  color: #aaaaaa;\n  font-style: italic;\n}\n.messages-area {\n  flex: 1;\n  overflow-y: auto;\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.msg-date-label {\n  align-self: center;\n  font-size: 12px;\n  color: #6c757d;\n  background: #f3f4f6;\n  border: 1px solid #e5e7eb;\n  border-radius: 999px;\n  padding: 4px 12px;\n  margin: 4px 0;\n}\n.msg-row {\n  display: flex;\n  justify-content: flex-start;\n}\n.msg-row.msg-row-sent {\n  justify-content: flex-end;\n}\n.msg-status-row {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: -4px;\n}\n.msg-status-label {\n  max-width: 70%;\n  padding: 0 4px;\n  font-size: 11px;\n  color: #6c757d;\n}\n.msg-bubble {\n  max-width: 70%;\n  border-radius: 12px;\n  padding: 10px 14px;\n}\n.msg-bubble.msg-sent {\n  background: #0d6efd;\n  color: #ffffff;\n  border-bottom-right-radius: 2px;\n}\n.msg-bubble.msg-received {\n  background: #f0f0f0;\n  color: #333333;\n  border-bottom-left-radius: 2px;\n}\n.msg-content {\n  font-size: 14px;\n  line-height: 1.4;\n  word-break: break-word;\n}\n.msg-footer {\n  margin-top: 4px;\n}\n.msg-time {\n  font-size: 10px;\n  opacity: 0.7;\n}\n.send-bar {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n  padding: 10px 12px;\n  border-top: 1px solid #e0e0e0;\n  flex-shrink: 0;\n  background: #fafafa;\n}\n.send-btn {\n  white-space: nowrap;\n}\n.send-input {\n  flex: 1;\n  resize: none;\n  border-radius: 20px;\n  font-size: 13px;\n  padding: 8px 14px;\n  max-height: 100px;\n  overflow-y: auto;\n}\n.panel-right {\n  padding: 0;\n}\n.contact-info {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 24px 16px 16px;\n}\n.contact-name {\n  font-size: 16px;\n  font-weight: 700;\n  text-align: center;\n  margin: 12px 0 4px;\n}\n.contact-role-badge {\n  font-size: 12px;\n  color: #0d6efd;\n  background: #e8f0fe;\n  border-radius: 12px;\n  padding: 2px 10px;\n  margin-bottom: 20px;\n}\n.contact-details {\n  width: 100%;\n  border-top: 1px solid #e0e0e0;\n  padding-top: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.detail-row {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.detail-label {\n  font-size: 11px;\n  color: #aaaaaa;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.detail-value {\n  font-size: 13px;\n  color: #333333;\n  word-break: break-all;\n}\n.empty-state {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 32px;\n  text-align: center;\n}\n.empty-title {\n  font-size: 15px;\n  font-weight: 600;\n  color: #555555;\n  margin-bottom: 6px;\n}\n.empty-sub {\n  font-size: 13px;\n  color: #aaaaaa;\n}\n@media (max-width: 1200px) {\n  .panel-left,\n  .panel-middle,\n  .panel-right {\n    flex: 0 0 100%;\n    max-width: 100%;\n  }\n  .messaging-panels {\n    height: auto;\n  }\n  .panel {\n    min-height: 420px;\n  }\n}\n/*# sourceMappingURL=message.component.css.map */\n"], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MessageComponent, { className: "MessageComponent", filePath: "src/app/layouts/message/message.component.ts", lineNumber: 73 });
})();
var routes = [
  {
    path: "",
    component: MessageComponent
  }
];
var MessageRoutingModule = class _MessageRoutingModule {
  static \u0275fac = function MessageRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MessageRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MessageRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};
var MessageModule = class _MessageModule {
  static \u0275fac = function MessageModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MessageModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MessageModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    FormsModule,
    MessageRoutingModule,
    InputComponent,
    ButtonComponent,
    BreadcrumbComponent
  ] });
};
export {
  MessageModule
};
