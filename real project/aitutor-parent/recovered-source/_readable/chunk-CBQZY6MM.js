import {
  environment
} from "./chunk-L2HA4C4Y.js";
import "./chunk-N3WNIVRV.js";
import {
  AceTranslatePipe,
  BreadcrumbComponent,
  CommonModule,
  DefaultValueAccessor,
  FormsModule,
  FullCalendarComponent,
  FullCalendarModule,
  HttpClient,
  HttpHeaders,
  NgClass,
  NgControlStatus,
  NgForOf,
  NgIf,
  NgModel,
  RouterModule,
  TranslationService,
  firstValueFrom,
  index,
  index2,
  index3,
  map,
  \u0275setClassDebugInfo,
  \u0275\u0275StandaloneFeature,
  \u0275\u0275advance,
  \u0275\u0275classMap,
  \u0275\u0275classProp,
  \u0275\u0275defineComponent,
  \u0275\u0275defineInjectable,
  \u0275\u0275defineInjector,
  \u0275\u0275defineNgModule,
  \u0275\u0275directiveInject,
  \u0275\u0275element,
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
  \u0275\u0275pureFunction1,
  \u0275\u0275queryRefresh,
  \u0275\u0275reference,
  \u0275\u0275resetView,
  \u0275\u0275restoreView,
  \u0275\u0275sanitizeUrl,
  \u0275\u0275styleProp,
  \u0275\u0275template,
  \u0275\u0275templateRefExtractor,
  \u0275\u0275text,
  \u0275\u0275textInterpolate,
  \u0275\u0275textInterpolate1,
  \u0275\u0275textInterpolate2,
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
var ParentEventsService = class _ParentEventsService {
  http;
  headers = new HttpHeaders({ "X-User-Role": "GUARDIAN" });
  eventBaseUrl = environment.eventBaseUrl || environment.baseUrl;
  eventApi = `${this.eventBaseUrl.replace(/\/$/, "")}/event/api/v1`;
  constructor(http) {
    this.http = http;
  }
  getMyEvents(startDate, endDate) {
    return this.http.get(`${this.eventApi}/events/my`, {
      headers: this.headers,
      params: { startDate, endDate }
    }).pipe(map((response) => this.normalizeList(response)));
  }
  getEventById(eventId) {
    return this.http.get(`${this.eventApi}/events/${encodeURIComponent(eventId)}`, { headers: this.headers }).pipe(map((response) => this.unwrap(response)));
  }
  getEventParticipants(eventId) {
    return this.http.get(`${this.eventApi}/event-participants/event/${encodeURIComponent(eventId)}`, { headers: this.headers }).pipe(map((response) => this.normalizeList(response)));
  }
  updateParticipantStatus(participantId, participantStatus) {
    return this.http.put(`${this.eventApi}/event-participants/update/${encodeURIComponent(participantId)}`, { participantStatus }, { headers: this.headers }).pipe(map((response) => this.unwrap(response)));
  }
  normalizeList(response) {
    if (Array.isArray(response)) {
      return response;
    }
    const payload = response?.data ?? response?.content ?? [];
    return Array.isArray(payload) ? payload : [];
  }
  unwrap(response) {
    const envelope = response;
    return envelope?.data ?? envelope?.content ?? response;
  }
  static \u0275fac = function ParentEventsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ParentEventsService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ParentEventsService, factory: _ParentEventsService.\u0275fac, providedIn: "root" });
};
var _c0 = ["calendarEl"];
var _c1 = (a0) => ({ label: a0 });
var _c2 = (a0) => [a0];
function ParentEventsComponent_div_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "div", 43);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 1, "Loading events..."));
  }
}
function ParentEventsComponent_div_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275element(1, "i", 45);
    \u0275\u0275elementStart(2, "div")(3, "p", 46);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 47);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 2, "Failed to load events"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
function ParentEventsComponent_div_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "p");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "No events for this day."));
  }
}
function ParentEventsComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49);
    \u0275\u0275listener("click", function ParentEventsComponent_div_58_Template_div_click_0_listener() {
      const event_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectEvent(event_r4));
    });
    \u0275\u0275elementStart(1, "div", 50);
    \u0275\u0275element(2, "i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 51)(4, "div", 52)(5, "h4", 53);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "p", 54);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 55)(10, "span", 56);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 57);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const event_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("events__event-item--cancelled", event_r4.cancelled || ctx_r1.isEventPassed(event_r4))("events__event-item--active", (ctx_r1.selectedEvent == null ? null : ctx_r1.selectedEvent.id) === event_r4.id);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-color", ctx_r1.EVENT_COLORS[event_r4.type || "OTHER"] || ctx_r1.EVENT_COLORS["OTHER"]);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r1.EVENT_ICONS[event_r4.type || "OTHER"] || ctx_r1.EVENT_ICONS["OTHER"]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getEventDisplayTitle(event_r4));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.typeLabel(event_r4), " \xB7 ", ctx_r1.locationLabel(event_r4), "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.eventBadgeClass(event_r4));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 14, ctx_r1.eventBadgeLabel(event_r4)), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatTime(event_r4.startDate, event_r4.endDate), " ");
  }
}
function ParentEventsComponent_div_59_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 72);
    \u0275\u0275element(1, "span", 73);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 1, "Loading event details..."), " ");
  }
}
function ParentEventsComponent_div_59_a_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 74);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("href", ctx_r1.selectedEvent.videoCallLink, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, "Join online session"), " ");
  }
}
function ParentEventsComponent_div_59_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate(ctx_r1.locationLabel(ctx_r1.selectedEvent));
  }
}
function ParentEventsComponent_div_59_div_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 75)(1, "button", 76);
    \u0275\u0275listener("click", function ParentEventsComponent_div_59_div_42_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateStatus("ACCEPTED"));
    });
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 77);
    \u0275\u0275listener("click", function ParentEventsComponent_div_59_div_42_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.updateStatus("DECLINED"));
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r1.updatingStatus);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 4, "Accept"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.updatingStatus);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 6, "Decline"), " ");
  }
}
function ParentEventsComponent_div_59_div_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "aceTranslate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "No participant details available."), " ");
  }
}
function ParentEventsComponent_div_59_ul_48_li_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span")(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "small");
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 56);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "aceTranslate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const participant_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(participant_r7.participantName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, participant_r7.participantType));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.statusClass(participant_r7.participantStatus));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 6, participant_r7.participantStatus), " ");
  }
}
function ParentEventsComponent_div_59_ul_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275template(1, ParentEventsComponent_div_59_ul_48_li_1_Template, 10, 8, "li", 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.participants)("ngForTrackBy", ctx_r1.trackParticipant);
  }
}
function ParentEventsComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275listener("click", function ParentEventsComponent_div_59_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275text(1, "`r`n ");
    \u0275\u0275elementStart(2, "aside", 59);
    \u0275\u0275listener("click", function ParentEventsComponent_div_59_Template_aside_click_2_listener($event) {
      \u0275\u0275restoreView(_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(3, "div", 60)(4, "div")(5, "span", 61);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "h2");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 62);
    \u0275\u0275listener("click", function ParentEventsComponent_div_59_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetails());
    });
    \u0275\u0275element(10, "i", 63);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, ParentEventsComponent_div_59_div_11_Template, 4, 3, "div", 64);
    \u0275\u0275elementStart(12, "dl", 65)(13, "div")(14, "dt");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "dd");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div")(20, "dt");
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "dd");
    \u0275\u0275template(24, ParentEventsComponent_div_59_a_24_Template, 3, 4, "a", 66)(25, ParentEventsComponent_div_59_ng_template_25_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div")(28, "dt");
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "dd")(32, "span", 56);
    \u0275\u0275text(33);
    \u0275\u0275pipe(34, "aceTranslate");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(35, "div", 67)(36, "h3");
    \u0275\u0275text(37);
    \u0275\u0275pipe(38, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p");
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "aceTranslate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(42, ParentEventsComponent_div_59_div_42_Template, 7, 8, "div", 68);
    \u0275\u0275elementStart(43, "div", 69)(44, "h3");
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "aceTranslate");
    \u0275\u0275elementEnd();
    \u0275\u0275template(47, ParentEventsComponent_div_59_div_47_Template, 3, 3, "div", 70)(48, ParentEventsComponent_div_59_ul_48_Template, 2, 2, "ul", 71);
    \u0275\u0275elementEnd()();
    \u0275\u0275text(49, "`r`n ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const locationText_r8 = \u0275\u0275reference(26);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.typeLabel(ctx_r1.selectedEvent));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getEventDisplayTitle(ctx_r1.selectedEvent));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.detailLoading);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 17, "Schedule"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatDateRange(ctx_r1.selectedEvent));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(22, 19, "Location"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r1.selectedEvent.online && ctx_r1.selectedEvent.videoCallLink)("ngIfElse", locationText_r8);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 21, "Status"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.eventBadgeClass(ctx_r1.selectedEvent));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 23, ctx_r1.eventBadgeLabel(ctx_r1.selectedEvent)), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(38, 25, "Description"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.selectedEvent.description || \u0275\u0275pipeBind1(41, 27, "No description provided."));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.canUpdateSelectedStatus);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 29, "Participants"));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r1.participants.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.participants.length > 0);
  }
}
var ParentEventsComponent = class _ParentEventsComponent {
  parentEventsService;
  ts;
  calendarRef;
  events = [];
  participants = [];
  selectedEvent = null;
  selectedDate = /* @__PURE__ */ new Date();
  currentDate = /* @__PURE__ */ new Date();
  searchTerm = "";
  isLoading = false;
  detailLoading = false;
  updatingStatus = false;
  errorMessage = null;
  currentView = "dayGridMonth";
  EVENT_COLORS = {
    WORKSHOP: "#5b4eff",
    MEETING: "#00d4ff",
    OTHER: "#999"
  };
  EVENT_ICONS = {
    WORKSHOP: "ri-calendar-check-line",
    MEETING: "ri-video-chat-line",
    OTHER: "ri-book-open-line"
  };
  calendarOptions = {
    plugins: [index, index2, index3],
    initialView: "dayGridMonth",
    headerToolbar: false,
    selectable: true,
    height: 600,
    datesSet: (info) => {
      this.currentDate = new Date(info.view.currentStart);
    },
    dateClick: (info) => {
      this.selectedDate = info.date;
    },
    eventClick: (info) => {
      const eventDto = info.event.extendedProps["eventDto"];
      if (eventDto) {
        void this.selectEvent(eventDto);
      }
    },
    eventClassNames: (arg) => {
      const eventDto = arg.event.extendedProps["eventDto"];
      return eventDto?.cancelled || eventDto && this.isEventPassed(eventDto) ? ["fc-event--cancelled"] : [];
    },
    eventContent: (arg) => {
      const eventDto = arg.event.extendedProps["eventDto"];
      const type = eventDto?.type ?? "OTHER";
      const icon = this.EVENT_ICONS[type] ?? "ri-calendar-line";
      const start = arg.event.start;
      const timeStr = start ? start.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "";
      const title = this.escapeHtml(this.getEventDisplayTitle(eventDto));
      const statusBadge = eventDto?.participantStatus ? `<span class="fc-evt__badge">${this.escapeHtml(this.ts.translate(eventDto.participantStatus))}</span>` : "";
      const passedBadge = eventDto && this.isEventPassed(eventDto) ? `<span class="fc-evt__badge fc-evt__badge--cancelled">${this.escapeHtml(this.ts.translate("Passed"))}</span>` : "";
      const cancelledBadge = eventDto?.cancelled ? `<span class="fc-evt__badge fc-evt__badge--cancelled">${this.escapeHtml(this.ts.translate("Cancelled"))}</span>` : "";
      return {
        html: `<div class="fc-evt"><i class="${icon} fc-evt__icon"></i><div class="fc-evt__body"><span class="fc-evt__title">${title}</span><span class="fc-evt__time">${timeStr}</span>${cancelledBadge || passedBadge || statusBadge}</div></div>`
      };
    }
  };
  constructor(parentEventsService, ts) {
    this.parentEventsService = parentEventsService;
    this.ts = ts;
  }
  ngOnInit() {
    this.calendarOptions = __spreadProps(__spreadValues({}, this.calendarOptions), {
      events: (info, success, failure) => {
        this.isLoading = true;
        this.errorMessage = null;
        this.parentEventsService.getMyEvents(this.toIso(info.start), this.toIso(info.end)).subscribe({
          next: (data) => {
            this.events = data.filter((event) => event.participantStatus !== "DECLINED");
            success(this.events.map((event) => this.toCalEvent(event)));
            this.isLoading = false;
            if (this.selectedEvent) {
              const refreshed = this.events.find((event) => event.id === this.selectedEvent?.id);
              this.selectedEvent = refreshed ?? null;
            }
          },
          error: () => {
            failure(new Error("Failed to load events"));
            this.events = [];
            this.isLoading = false;
            this.errorMessage = this.ts.translate("Failed to load events.");
          }
        });
      }
    });
  }
  reloadPageData() {
    this.errorMessage = null;
    if (this.calendarRef?.getApi()) {
      this.calendarRef.getApi().refetchEvents();
      return;
    }
    this.ngOnInit();
  }
  get selectedDateEvents() {
    const query = this.searchTerm.trim().toLowerCase();
    return this.events.filter((event) => {
      const start = new Date(event.startDate).getTime();
      const date = new Date(event.startDate);
      return date.getFullYear() === this.selectedDate.getFullYear() && date.getMonth() === this.selectedDate.getMonth() && date.getDate() === this.selectedDate.getDate() && this.getEventSearchText(event).includes(query) && !Number.isNaN(start);
    }).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }
  get upcomingCount() {
    const now = Date.now();
    return this.events.filter((event) => {
      const end = new Date(event.endDate || event.startDate).getTime();
      return !event.cancelled && (Number.isNaN(end) || end >= now);
    }).length;
  }
  get acceptedCount() {
    return this.events.filter((event) => event.participantStatus === "ACCEPTED").length;
  }
  get invitedCount() {
    return this.events.filter((event) => event.participantStatus === "INVITED").length;
  }
  get guardianParticipant() {
    return this.participants.find((participant) => participant.participantType === "GUARDIAN") ?? null;
  }
  get canUpdateSelectedStatus() {
    const participant = this.guardianParticipant;
    return Boolean(this.selectedEvent && this.selectedEvent.participantStatus === "INVITED" && participant && participant.participantStatus === "INVITED" && !participant.owner && !this.selectedEvent.cancelled);
  }
  get currentMonthLabel() {
    return this.currentDate.toLocaleDateString("en-US", { month: "long" });
  }
  get currentYearLabel() {
    return this.currentDate.getFullYear().toString();
  }
  get selectedDateLabel() {
    return this.selectedDate.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });
  }
  today() {
    this.calendarRef?.getApi().today();
    this.selectedDate = /* @__PURE__ */ new Date();
  }
  prev() {
    this.calendarRef?.getApi().prev();
  }
  next() {
    this.calendarRef?.getApi().next();
  }
  setView(view) {
    this.currentView = view;
    this.calendarRef?.getApi().changeView(view);
  }
  selectEvent(event) {
    return __async(this, null, function* () {
      this.selectedEvent = event;
      this.participants = [];
      this.detailLoading = true;
      try {
        const [freshEvent, participants] = yield Promise.all([
          firstValueFrom(this.parentEventsService.getEventById(event.id)),
          firstValueFrom(this.parentEventsService.getEventParticipants(event.id))
        ]);
        this.selectedEvent = freshEvent || event;
        this.participants = participants;
      } catch {
        this.selectedEvent = event;
        this.participants = [];
      } finally {
        this.detailLoading = false;
      }
    });
  }
  closeDetails() {
    this.selectedEvent = null;
    this.participants = [];
  }
  updateStatus(status) {
    return __async(this, null, function* () {
      const participant = this.guardianParticipant;
      if (!participant || !this.selectedEvent || this.updatingStatus) {
        return;
      }
      this.updatingStatus = true;
      try {
        const updated = yield firstValueFrom(this.parentEventsService.updateParticipantStatus(participant.id, status));
        const selectedEventId = this.selectedEvent.id;
        this.participants = this.participants.map((item) => item.id === updated.id ? updated : item);
        this.events = this.events.map((event) => event.id === selectedEventId ? __spreadProps(__spreadValues({}, event), { participantStatus: updated.participantStatus }) : event);
        this.selectedEvent = __spreadProps(__spreadValues({}, this.selectedEvent), {
          participantStatus: updated.participantStatus
        });
        this.calendarRef?.getApi().refetchEvents();
      } finally {
        this.updatingStatus = false;
      }
    });
  }
  statusClass(status) {
    return `parent-events__status--${String(status || "INVITED").toLowerCase()}`;
  }
  eventBadgeLabel(event) {
    if (event.cancelled) {
      return "Cancelled";
    }
    if (this.isEventPassed(event)) {
      return "Passed";
    }
    return event.participantStatus || "Invited";
  }
  eventBadgeClass(event) {
    if (event.cancelled || this.isEventPassed(event)) {
      return "parent-events__status--passed";
    }
    return this.statusClass(event.participantStatus);
  }
  isEventPassed(event) {
    const end = new Date(event.endDate || event.startDate).getTime();
    return !Number.isNaN(end) && end < Date.now();
  }
  typeLabel(event) {
    return this.ts.translate(event.type || "Event");
  }
  locationLabel(event) {
    if (event.online) {
      return this.ts.translate("Online");
    }
    return event.location?.trim() || this.ts.translate("Location to be announced");
  }
  getEventDisplayTitle(event) {
    return event?.title || "";
  }
  formatDateRange(event) {
    const start = new Date(event.startDate);
    const end = new Date(event.endDate || event.startDate);
    if (Number.isNaN(start.getTime())) {
      return event.startDate || "-";
    }
    const date = start.toLocaleDateString(void 0, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    const startTime = start.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
    const endTime = Number.isNaN(end.getTime()) ? "" : end.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
    return endTime ? `${date}, ${startTime} - ${endTime}` : `${date}, ${startTime}`;
  }
  formatTime(startDate, endDate) {
    const fmt = (date) => date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    return `${fmt(new Date(startDate))} - ${fmt(new Date(endDate || startDate))}`;
  }
  trackEvent(_, event) {
    return event.id;
  }
  trackParticipant(_, participant) {
    return participant.id;
  }
  toCalEvent(event) {
    const color = this.EVENT_COLORS[event.type || "OTHER"] ?? "#999";
    const muted = event.cancelled || this.isEventPassed(event);
    const borderColor = muted ? "#bdbdbd" : color;
    const backgroundColor = muted ? "#f0f0f0" : this.hexToRgba(color, 0.18);
    const textColor = muted ? "#666" : "#222";
    return {
      id: event.id,
      title: this.getEventDisplayTitle(event),
      start: event.startDate,
      end: event.endDate,
      backgroundColor,
      borderColor,
      textColor,
      extendedProps: { eventDto: event }
    };
  }
  getEventSearchText(event) {
    return `${event.title ?? ""} ${event.description ?? ""} ${event.type ?? ""}`.toLowerCase();
  }
  toIso(date) {
    return date.toISOString().slice(0, 19);
  }
  hexToRgba(hex, alpha) {
    const value = parseInt(hex.replace("#", ""), 16);
    const r = value >> 16 & 255;
    const g = value >> 8 & 255;
    const b = value & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }
  escapeHtml(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  static \u0275fac = function ParentEventsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ParentEventsComponent)(\u0275\u0275directiveInject(ParentEventsService), \u0275\u0275directiveInject(TranslationService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParentEventsComponent, selectors: [["app-parent-events"]], viewQuery: function ParentEventsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.calendarRef = _t.first);
    }
  }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 62, vars: 45, consts: [["calendarEl", ""], ["locationText", ""], [1, "container-fluid"], [1, "row"], [1, "col-12"], [1, "user-list-cbt", "ace-list-page"], [1, "user-list-header", "ace-list-header"], [1, "bread-crumbs", "project-font"], [1, "users-title", "ace-list-title"], [1, "header-actions", "ace-list-actions"], [3, "items"], [1, "events"], [1, "events__controls"], [1, "events__search-wrapper"], [1, "ri-search-line", "events__search-icon"], ["type", "text", 1, "events__search", 3, "ngModelChange", "placeholder", "ngModel"], [1, "events__controls-right"], ["type", "button", 1, "events__today-btn", 3, "click"], [1, "ri-calendar-line"], ["type", "button", 1, "events__today-btn", 3, "click", "disabled"], ["aria-hidden", "true", 1, "fa", "fa-refresh", "events__button-icon"], [1, "events__view-modes"], ["type", "button", 1, "events__view-btn", 3, "click"], [1, "events__content"], [1, "events__calendar-wrapper"], [1, "events__calendar-header"], [1, "events__calendar-title"], [1, "events__calendar-month"], [1, "events__calendar-year"], [1, "events__calendar-nav"], ["type", "button", 1, "events__nav-btn", 3, "click"], [1, "ri-arrow-left-s-line"], [1, "ri-arrow-right-s-line"], ["class", "events__loading", 4, "ngIf"], ["class", "events__error", 4, "ngIf"], [3, "options"], [1, "events__sidebar"], [1, "events__selected-date"], [1, "events__event-list"], ["class", "events__no-events", 4, "ngIf"], ["class", "events__event-item", 3, "events__event-item--cancelled", "events__event-item--active", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "parent-events__overlay", 3, "click", 4, "ngIf"], [1, "events__loading"], [1, "events__spinner"], [1, "events__error"], [1, "ri-error-warning-line"], [1, "events__error-title"], [1, "events__error-message"], [1, "events__no-events"], [1, "events__event-item", 3, "click"], [1, "events__event-type-icon"], [1, "events__event-details"], [1, "events__event-title-row"], [1, "events__event-title"], [1, "events__event-meta"], [1, "events__event-right"], [1, "parent-events__status", 3, "ngClass"], [1, "events__event-time-right"], [1, "parent-events__overlay", 3, "click"], [1, "parent-events__details", 3, "click"], [1, "parent-events__details-header"], [1, "parent-events__eyebrow"], ["type", "button", "aria-label", "Close details", 1, "parent-events__close", 3, "click"], [1, "ri-close-line"], ["class", "parent-events__detail-loading", "role", "status", 4, "ngIf"], [1, "parent-events__detail-list"], ["target", "_blank", "rel", "noopener", 3, "href", 4, "ngIf", "ngIfElse"], [1, "parent-events__description"], ["class", "parent-events__actions", 4, "ngIf"], [1, "parent-events__participants"], ["class", "parent-events__participant-empty", 4, "ngIf"], [4, "ngIf"], ["role", "status", 1, "parent-events__detail-loading"], [1, "spinner-border", "spinner-border-sm", "text-primary", "me-2"], ["target", "_blank", "rel", "noopener", 3, "href"], [1, "parent-events__actions"], ["type", "button", 1, "parent-events__action", "parent-events__action--accept", 3, "click", "disabled"], ["type", "button", 1, "parent-events__action", "parent-events__action--decline", 3, "click", "disabled"], [1, "parent-events__participant-empty"], [4, "ngFor", "ngForOf", "ngForTrackBy"]], template: function ParentEventsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "div", 7)(6, "span", 8);
      \u0275\u0275text(7);
      \u0275\u0275pipe(8, "aceTranslate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 9);
      \u0275\u0275element(10, "app-breadcrumb", 10);
      \u0275\u0275pipe(11, "aceTranslate");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 11)(13, "div", 12)(14, "div", 13);
      \u0275\u0275element(15, "i", 14);
      \u0275\u0275elementStart(16, "input", 15);
      \u0275\u0275pipe(17, "aceTranslate");
      \u0275\u0275twoWayListener("ngModelChange", function ParentEventsComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 16)(19, "button", 17);
      \u0275\u0275listener("click", function ParentEventsComponent_Template_button_click_19_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.today());
      });
      \u0275\u0275element(20, "i", 18);
      \u0275\u0275text(21);
      \u0275\u0275pipe(22, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "button", 19);
      \u0275\u0275listener("click", function ParentEventsComponent_Template_button_click_23_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.reloadPageData());
      });
      \u0275\u0275element(24, "i", 20);
      \u0275\u0275text(25);
      \u0275\u0275pipe(26, "aceTranslate");
      \u0275\u0275pipe(27, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 21)(29, "button", 22);
      \u0275\u0275listener("click", function ParentEventsComponent_Template_button_click_29_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setView("dayGridMonth"));
      });
      \u0275\u0275text(30);
      \u0275\u0275pipe(31, "aceTranslate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "button", 22);
      \u0275\u0275listener("click", function ParentEventsComponent_Template_button_click_32_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.setView("timeGridWeek"));
      });
      \u0275\u0275text(33);
      \u0275\u0275pipe(34, "aceTranslate");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(35, "div", 23)(36, "div", 24)(37, "div", 25)(38, "div", 26)(39, "span", 27);
      \u0275\u0275text(40);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "span", 28);
      \u0275\u0275text(42);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 29)(44, "button", 30);
      \u0275\u0275listener("click", function ParentEventsComponent_Template_button_click_44_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.prev());
      });
      \u0275\u0275element(45, "i", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "button", 30);
      \u0275\u0275listener("click", function ParentEventsComponent_Template_button_click_46_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.next());
      });
      \u0275\u0275element(47, "i", 32);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(48, ParentEventsComponent_div_48_Template, 5, 3, "div", 33)(49, ParentEventsComponent_div_49_Template, 8, 4, "div", 34);
      \u0275\u0275element(50, "full-calendar", 35, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "div", 36)(53, "div", 37)(54, "h3");
      \u0275\u0275text(55);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 38);
      \u0275\u0275template(57, ParentEventsComponent_div_57_Template, 4, 3, "div", 39)(58, ParentEventsComponent_div_58_Template, 15, 16, "div", 40);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(59, ParentEventsComponent_div_59_Template, 50, 31, "div", 41);
      \u0275\u0275text(60, "`r`n ");
      \u0275\u0275elementEnd();
      \u0275\u0275text(61, "`r`n ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(8, 25, "Events"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275property("items", \u0275\u0275pureFunction1(43, _c2, \u0275\u0275pureFunction1(41, _c1, ctx.getEventDisplayTitle(ctx.selectedEvent) || \u0275\u0275pipeBind1(11, 27, "Events"))));
      \u0275\u0275advance(6);
      \u0275\u0275property("placeholder", \u0275\u0275pipeBind1(17, 29, "Search events..."));
      \u0275\u0275twoWayProperty("ngModel", ctx.searchTerm);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(22, 31, "Today"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isLoading);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.isLoading ? \u0275\u0275pipeBind1(26, 33, "Loading...") : \u0275\u0275pipeBind1(27, 35, "Refresh"), " ");
      \u0275\u0275advance(4);
      \u0275\u0275classProp("events__view-btn--active", ctx.currentView === "dayGridMonth");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 37, "Month"), " ");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("events__view-btn--active", ctx.currentView === "timeGridWeek");
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(34, 39, "Week"), " ");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(ctx.currentMonthLabel);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.currentYearLabel);
      \u0275\u0275advance(6);
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage && !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275classProp("events__cal-hidden", ctx.isLoading);
      \u0275\u0275property("options", ctx.calendarOptions);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.selectedDateLabel);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.selectedDateEvents.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.selectedDateEvents)("ngForTrackBy", ctx.trackEvent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedEvent);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, AceTranslatePipe, BreadcrumbComponent, FullCalendarModule, FullCalendarComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.events[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n.events__controls[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n}\n.events__controls-right[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.events__search-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  min-width: 200px;\n}\n.events__search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #888;\n  pointer-events: none;\n  font-size: 1.1rem;\n}\n.events__search[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.75rem 1rem 0.75rem 2.6rem;\n  border: 1px solid #eef2f7;\n  border-radius: 0.75rem;\n  background-color: #fff;\n  color: #222;\n  font-size: 0.92rem;\n  transition: all 0.2s ease;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n}\n.events__search[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #3366ff;\n  box-shadow: 0 0 0 3px rgba(51, 102, 255, 0.12);\n}\n.events__today-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.7rem 1rem;\n  background-color: #fff;\n  border: 1px solid #eef2f7;\n  border-radius: 0.75rem;\n  color: #222;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 500;\n  white-space: nowrap;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);\n  transition: all 0.2s ease;\n}\n.events__today-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: #3366ff;\n  color: #3366ff;\n}\n.events__today-btn[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n  opacity: 0.65;\n}\n.events__view-modes[_ngcontent-%COMP%] {\n  display: flex;\n  border: 1px solid #eef2f7;\n  border-radius: 0.75rem;\n  overflow: hidden;\n  background-color: #fff;\n}\n.events__view-btn[_ngcontent-%COMP%] {\n  padding: 0.7rem 1.1rem;\n  background-color: transparent;\n  border: none;\n  color: #555;\n  cursor: pointer;\n  font-size: 0.9rem;\n  font-weight: 500;\n  transition: all 0.2s ease;\n}\n.events__view-btn[_ngcontent-%COMP%]    + .events__view-btn[_ngcontent-%COMP%] {\n  border-left: 1px solid #eef2f7;\n}\n.events__view-btn[_ngcontent-%COMP%]:hover {\n  background-color: #f8f9fc;\n}\n.events__view-btn--active[_ngcontent-%COMP%] {\n  background-color: #f8f9fc;\n  color: #3366ff;\n  font-weight: 600;\n}\n.events__content[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 320px;\n  gap: 1.25rem;\n  min-height: 600px;\n}\n.events__calendar-wrapper[_ngcontent-%COMP%], \n.events__sidebar[_ngcontent-%COMP%], \n.parent-events__details[_ngcontent-%COMP%] {\n  background-color: #fff;\n  border: 1px solid #eef2f7;\n  border-radius: 1rem;\n  box-shadow: 0 8px 24px rgba(17, 38, 146, 0.06);\n}\n.events__calendar-wrapper[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.events__cal-hidden[_ngcontent-%COMP%] {\n  visibility: hidden;\n  height: 0;\n  overflow: hidden;\n}\n.events__calendar-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1rem;\n}\n.events__calendar-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.events__calendar-month[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #222;\n}\n.events__calendar-year[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  color: #888;\n}\n.events__calendar-nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.events__nav-btn[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  border: 1px solid #eef2f7;\n  background-color: #fff;\n  color: #888;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  font-size: 1.1rem;\n  transition: all 0.2s ease;\n}\n.events__nav-btn[_ngcontent-%COMP%]:hover {\n  border-color: #3366ff;\n  color: #3366ff;\n}\n[_nghost-%COMP%]     .fc {\n  font-family: inherit;\n}\n[_nghost-%COMP%]     .fc-col-header-cell {\n  padding: 0.85rem 0.5rem;\n  font-weight: 600;\n  font-size: 0.75rem;\n  color: #888;\n  background-color: transparent;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  border-color: #eef2f7;\n}\n[_nghost-%COMP%]     .fc-daygrid-day {\n  background-color: #fff;\n  border-color: #eef2f7;\n}\n[_nghost-%COMP%]     .fc-daygrid-day.fc-day-today {\n  background-color: transparent;\n}\n[_nghost-%COMP%]     .fc-daygrid-day.fc-day-other {\n  background-color: #f8f9fc;\n}\n[_nghost-%COMP%]     .fc-daygrid-day-number {\n  font-weight: 500;\n  color: #333;\n  padding: 0.5rem;\n}\n[_nghost-%COMP%]     .fc-day-today .fc-daygrid-day-number {\n  color: #3366ff;\n  font-weight: 700;\n}\n[_nghost-%COMP%]     .fc-daygrid-day-top {\n  justify-content: center;\n}\n[_nghost-%COMP%]     .fc-event {\n  border-radius: 0.6rem;\n  border-left-width: 3px;\n  border-top: none;\n  border-right: none;\n  border-bottom: none;\n  font-size: 0.8rem;\n  font-weight: 500;\n  padding: 0.3rem 0.45rem 0.3rem 0.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);\n  cursor: pointer;\n  transition:\n    filter 0.15s ease,\n    transform 0.15s ease,\n    box-shadow 0.15s ease;\n  position: relative;\n}\n[_nghost-%COMP%]     .fc-event:hover {\n  filter: brightness(0.96);\n  transform: translateY(-1px);\n  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.14);\n}\n[_nghost-%COMP%]     .fc-event-title, \n[_nghost-%COMP%]     .fc-event-time {\n  display: none;\n}\n[_nghost-%COMP%]     .fc-evt {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.35rem;\n  overflow: hidden;\n  width: 100%;\n}\n[_nghost-%COMP%]     .fc-event.fc-event--cancelled {\n  border-left-color: #bdbdbd !important;\n  color: #666;\n}\n[_nghost-%COMP%]     .fc-evt__icon {\n  font-size: 0.85rem;\n  flex-shrink: 0;\n  margin-top: 0.05rem;\n  opacity: 0.85;\n}\n[_nghost-%COMP%]     .fc-evt__body {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 0.05rem;\n}\n[_nghost-%COMP%]     .fc-evt__title {\n  font-size: 0.8rem;\n  font-weight: 600;\n  color: inherit;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  line-height: 1.3;\n}\n[_nghost-%COMP%]     .fc-evt__time {\n  font-size: 0.7rem;\n  opacity: 0.72;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n[_nghost-%COMP%]     .fc-evt__badge {\n  font-size: 0.5rem;\n  font-weight: 700;\n  padding: 1px 4px;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.2px;\n  margin-top: 1px;\n  width: fit-content;\n  line-height: 1;\n  max-width: 100%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  background: #e0f2fe;\n  color: #075985;\n}\n[_nghost-%COMP%]     .fc-evt__badge--cancelled {\n  background: #e0e0e0;\n  color: #555;\n}\n[_nghost-%COMP%]     .fc-more-link {\n  color: #3366ff;\n  font-weight: 600;\n  font-size: 0.75rem;\n}\n[_nghost-%COMP%]     .fc-scrollgrid {\n  border-color: #eef2f7;\n  border-radius: 0.9rem;\n  overflow: hidden;\n}\n[_nghost-%COMP%]     .fc-scrollgrid td, \n[_nghost-%COMP%]     .fc-scrollgrid th, \n[_nghost-%COMP%]     .fc-timegrid-slot {\n  border-color: #eef2f7;\n}\n[_nghost-%COMP%]     .fc-timegrid-axis {\n  color: #888;\n  font-size: 0.78rem;\n}\n[_nghost-%COMP%]     .fc-popover {\n  background-color: #fff;\n  border: 1px solid #eef2f7;\n  border-radius: 0.5rem;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);\n}\n[_nghost-%COMP%]     .fc-popover-header {\n  background-color: #f8f9fc;\n  border-bottom: 1px solid #eef2f7;\n  color: #222;\n}\n[_nghost-%COMP%]     .fc-toolbar {\n  display: none;\n}\n.events__sidebar[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  align-self: start;\n  position: sticky;\n  top: 16px;\n}\n.events__selected-date[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #eef2f7;\n  padding-bottom: 0.75rem;\n}\n.events__selected-date[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 700;\n  color: #222;\n}\n.events__event-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.85rem;\n  max-height: 480px;\n  overflow-y: auto;\n  scrollbar-width: none;\n}\n.events__event-list[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.events__event-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  align-items: center;\n  padding: 0.85rem;\n  background-color: #f8f9fc;\n  border-radius: 0.75rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n  position: relative;\n}\n.events__event-item[_ngcontent-%COMP%]:hover, \n.events__event-item--active[_ngcontent-%COMP%] {\n  background-color: #fff;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(17, 38, 146, 0.08);\n}\n.events__event-item--cancelled[_ngcontent-%COMP%] {\n  background-color: #f0f0f0;\n}\n.events__event-item--cancelled[_ngcontent-%COMP%]   .events__event-title[_ngcontent-%COMP%], \n.events__event-item--cancelled[_ngcontent-%COMP%]   .events__event-meta[_ngcontent-%COMP%], \n.events__event-item--cancelled[_ngcontent-%COMP%]   .events__event-time-right[_ngcontent-%COMP%] {\n  color: #666;\n}\n.events__event-type-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 0.6rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 0.95rem;\n  flex-shrink: 0;\n}\n.events__event-details[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.events__event-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  min-width: 0;\n}\n.events__event-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.92rem;\n  font-weight: 600;\n  color: #222;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n.events__event-meta[_ngcontent-%COMP%] {\n  margin: 0.2rem 0 0 0;\n  font-size: 0.78rem;\n  color: #888;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.events__event-time-right[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #888;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.events__event-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 0.35rem;\n  flex-shrink: 0;\n}\n.events__no-events[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 2rem 1rem;\n  color: #888;\n}\n.events__no-events[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n}\n.events__loading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1rem;\n  min-height: 300px;\n  color: #888;\n}\n.events__spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid #eef2f7;\n  border-top-color: #3366ff;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.events__error[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  align-items: center;\n  padding: 1.5rem;\n  background-color: #fdecea;\n  border-radius: 0.75rem;\n  color: #e53935;\n}\n.events__error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  flex-shrink: 0;\n}\n.events__error-title[_ngcontent-%COMP%] {\n  margin: 0 0 0.2rem 0;\n  font-size: 0.95rem;\n  font-weight: 600;\n}\n.events__error-message[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: #666;\n}\n.parent-events__overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 1050;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding: 4rem 1rem 1rem;\n  background: rgba(15, 23, 42, 0.36);\n  overflow-y: auto;\n}\n.parent-events__details[_ngcontent-%COMP%] {\n  width: min(920px, 100%);\n  padding: 1.25rem;\n}\n.parent-events__details-header[_ngcontent-%COMP%] {\n  align-items: flex-start;\n  display: flex;\n  justify-content: space-between;\n  gap: 14px;\n}\n.parent-events__eyebrow[_ngcontent-%COMP%] {\n  color: #3366ff;\n  display: block;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  margin-bottom: 6px;\n  text-transform: uppercase;\n}\n.parent-events__details[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #222;\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  overflow-wrap: anywhere;\n}\n.parent-events__close[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #fff;\n  border: 1px solid #eef2f7;\n  border-radius: 50%;\n  color: #888;\n  display: inline-flex;\n  font-size: 1.1rem;\n  height: 34px;\n  justify-content: center;\n  line-height: 1;\n  width: 34px;\n  transition: all 0.2s ease;\n}\n.parent-events__close[_ngcontent-%COMP%]:hover {\n  border-color: #3366ff;\n  color: #3366ff;\n}\n.parent-events__detail-loading[_ngcontent-%COMP%] {\n  color: #555;\n  margin-top: 16px;\n}\n.parent-events__detail-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n  margin: 22px 0;\n}\n.parent-events__detail-list[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  background: #f8f9fc;\n  border-radius: 0.75rem;\n  padding: 12px;\n}\n.parent-events__detail-list[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 12px;\n  font-weight: 800;\n  margin-bottom: 4px;\n  text-transform: uppercase;\n}\n.parent-events__detail-list[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  color: #222;\n  font-size: 14px;\n  margin: 0;\n}\n.parent-events__description[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.parent-events__participants[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #222;\n  font-size: 15px;\n  font-weight: 800;\n  margin: 0 0 8px;\n}\n.parent-events__description[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \n.parent-events__participant-empty[_ngcontent-%COMP%] {\n  color: #555;\n  font-size: 14px;\n  line-height: 1.6;\n}\n.parent-events__actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin: 18px 0;\n}\n.parent-events__action[_ngcontent-%COMP%] {\n  border: 1px solid transparent;\n  border-radius: 0.75rem;\n  font-weight: 700;\n  min-height: 38px;\n  padding: 0 18px;\n  transition: all 0.2s ease;\n}\n.parent-events__action[_ngcontent-%COMP%]:disabled {\n  cursor: default;\n  opacity: 0.65;\n}\n.parent-events__action--accept[_ngcontent-%COMP%] {\n  background: #16a34a;\n  color: #fff;\n}\n.parent-events__action--decline[_ngcontent-%COMP%] {\n  background: #fff;\n  border-color: #fecaca;\n  color: #b91c1c;\n}\n.parent-events__participants[_ngcontent-%COMP%] {\n  margin-top: 18px;\n}\n.parent-events__participants[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 8px;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.parent-events__participants[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  align-items: center;\n  background: #f8f9fc;\n  border-radius: 0.75rem;\n  display: flex;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 10px 12px;\n}\n.parent-events__participants[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.parent-events__participants[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n.parent-events__participants[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 12px;\n}\n.parent-events__status[_ngcontent-%COMP%] {\n  border-radius: 999px;\n  display: inline-flex;\n  font-size: 0.62rem;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n  padding: 2px 8px;\n  text-transform: uppercase;\n  white-space: nowrap;\n}\n.parent-events__status--accepted[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.parent-events__status--declined[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #991b1b;\n}\n.parent-events__status--invited[_ngcontent-%COMP%], \n.parent-events__status--updated[_ngcontent-%COMP%] {\n  background: #e0f2fe;\n  color: #075985;\n}\n@media (max-width: 1024px) {\n  .events__content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .events__sidebar[_ngcontent-%COMP%] {\n    position: static;\n  }\n  .parent-events__detail-list[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .events__controls[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .events__search-wrapper[_ngcontent-%COMP%] {\n    min-width: 100%;\n  }\n  .events__controls-right[_ngcontent-%COMP%] {\n    width: 100%;\n    flex-wrap: wrap;\n  }\n  .events__view-modes[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n  .events__view-btn[_ngcontent-%COMP%] {\n    flex: 1;\n  }\n  .events__today-btn[_ngcontent-%COMP%] {\n    flex: 1;\n    justify-content: center;\n  }\n  .events__event-time-right[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n.events__event-item--cancelled[_ngcontent-%COMP%]   .events__event-type-icon[_ngcontent-%COMP%] {\n  background-color: #bdbdbd !important;\n}\n.parent-events__status--passed[_ngcontent-%COMP%] {\n  background: #e5e7eb;\n  color: #4b5563;\n}\n/*# sourceMappingURL=parent-events.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParentEventsComponent, { className: "ParentEventsComponent", filePath: "src/app/layouts/parent-events/parent-events.component.ts", lineNumber: 27 });
})();
var routes = [
  {
    path: "",
    component: ParentEventsComponent
  }
];
var ParentEventsRoutingModule = class _ParentEventsRoutingModule {
  static \u0275fac = function ParentEventsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ParentEventsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ParentEventsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};
var ParentEventsModule = class _ParentEventsModule {
  static \u0275fac = function ParentEventsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ParentEventsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ParentEventsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, ParentEventsRoutingModule] });
};
export {
  ParentEventsModule
};
