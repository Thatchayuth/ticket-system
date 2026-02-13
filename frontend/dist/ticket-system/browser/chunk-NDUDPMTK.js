import {
  SocketService,
  SoundService
} from "./chunk-ZFDCEQQ3.js";
import "./chunk-EFM2YNA2.js";
import {
  CategoryBadgeComponent,
  StatusBadgeComponent,
  ThaiDatePipe,
  TicketService
} from "./chunk-PKNCMLQX.js";
import "./chunk-IZ7Q3XDG.js";
import {
  CategoryService
} from "./chunk-UTZYDVRP.js";
import {
  Component,
  DatePipe,
  SlicePipe,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-UK5ABDNE.js";

// src/app/features/dashboard/dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function DashboardComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 41);
    \u0275\u0275elementStart(1, "span", 42);
    \u0275\u0275text(2, "\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E25\u0E49\u0E27");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 43);
    \u0275\u0275elementStart(1, "span", 42);
    \u0275\u0275text(2, "\u0E02\u0E32\u0E14\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_For_70_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-category-badge", 52);
  }
  if (rf & 2) {
    const ticket_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("category", ticket_r1.category);
  }
}
function DashboardComponent_For_70_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ticket_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ticket_r1.assignee.displayName, " ");
  }
}
function DashboardComponent_For_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 45)(2, "span", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "app-status-badge", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 48)(6, "h5", 49);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 50);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 51);
    \u0275\u0275template(12, DashboardComponent_For_70_Conditional_12_Template, 1, 1, "app-category-badge", 52);
    \u0275\u0275elementStart(13, "span", 53);
    \u0275\u0275element(14, "i", 11);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "thaiDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, DashboardComponent_For_70_Conditional_17_Template, 3, 1, "div", 54);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ticket_r1 = ctx.$implicit;
    \u0275\u0275classProp("is-new", ticket_r1.status === "new")("animate-slide-in", ticket_r1.isNew);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", ticket_r1.id, "");
    \u0275\u0275advance();
    \u0275\u0275property("status", ticket_r1.status);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ticket_r1.subject);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind3(10, 12, ticket_r1.description, 0, 80), "", ticket_r1.description.length > 80 ? "..." : "", "");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ticket_r1.category ? 12 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(16, 16, ticket_r1.createdAt, "long"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ticket_r1.assignee ? 17 : -1);
  }
}
function DashboardComponent_ForEmpty_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E44\u0E21\u0E48\u0E21\u0E35 Ticket \u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_For_82_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 56)(2, "span", 46);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 57);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "thaiDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 58);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ticket_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", ticket_r2.id, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(6, 3, ticket_r2.closedAt, "time"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ticket_r2.subject);
  }
}
function DashboardComponent_ForEmpty_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 59);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19");
    \u0275\u0275elementEnd()();
  }
}
var DashboardComponent = class _DashboardComponent {
  ticketService = inject(TicketService);
  categoryService = inject(CategoryService);
  socketService = inject(SocketService);
  soundService = inject(SoundService);
  tickets = signal([]);
  currentTime = signal(/* @__PURE__ */ new Date());
  clockInterval;
  stats = () => {
    const all = this.tickets();
    return {
      new: all.filter((t) => t.status === "new").length,
      inProgress: all.filter((t) => t.status === "in_progress").length,
      done: all.filter((t) => t.status === "done").length,
      total: all.length
    };
  };
  activeTickets = () => this.tickets().filter((t) => t.status === "new" || t.status === "in_progress").sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  completedTickets = () => this.tickets().filter((t) => t.status === "done").sort((a, b) => new Date(b.closedAt || b.updatedAt).getTime() - new Date(a.closedAt || a.updatedAt).getTime()).slice(0, 10);
  ngOnInit() {
    this.loadTodayTickets();
    this.setupSocketListeners();
    this.startClock();
  }
  ngOnDestroy() {
    clearInterval(this.clockInterval);
    this.socketService.off("ticket:new");
    this.socketService.off("ticket:updated");
  }
  loadTodayTickets() {
    this.ticketService.getTickets({ limit: 100 }).subscribe({
      next: (response) => this.tickets.set(response.data)
    });
  }
  setupSocketListeners() {
    this.socketService.connect();
    this.socketService.on("ticket:new", (ticket) => {
      const newTicket = __spreadProps(__spreadValues({}, ticket), { isNew: true });
      this.tickets.update((tickets) => [newTicket, ...tickets]);
      this.soundService.playNotification();
      setTimeout(() => {
        this.tickets.update((tickets) => tickets.map((t) => t.id === newTicket.id ? __spreadProps(__spreadValues({}, t), { isNew: false }) : t));
      }, 3e3);
    });
    this.socketService.on("ticket:updated", (ticket) => {
      this.tickets.update((tickets) => tickets.map((t) => t.id === ticket.id ? __spreadValues(__spreadValues({}, t), ticket) : t));
    });
  }
  startClock() {
    this.clockInterval = setInterval(() => {
      this.currentTime.set(/* @__PURE__ */ new Date());
    }, 1e3);
  }
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 84, vars: 15, consts: [[1, "dashboard-container"], [1, "dashboard-header"], [1, "header-content"], [1, "header-left"], [1, "header-icon"], [1, "bi", "bi-ticket-detailed"], [1, "header-text"], [1, "header-subtitle"], [1, "header-right"], [1, "connection-badge"], [1, "clock"], [1, "bi", "bi-clock"], [1, "stats-section"], [1, "stats-grid"], [1, "stat-card", "stat-new"], [1, "stat-icon"], [1, "bi", "bi-inbox-fill"], [1, "stat-content"], [1, "stat-value"], [1, "stat-label"], [1, "stat-decoration"], [1, "stat-card", "stat-progress"], [1, "bi", "bi-hourglass-split"], [1, "stat-card", "stat-done"], [1, "bi", "bi-check-circle-fill"], [1, "stat-card", "stat-total"], [1, "bi", "bi-clipboard-data-fill"], [1, "tickets-section"], [1, "tickets-grid"], [1, "tickets-column", "active-column"], [1, "column-header"], [1, "column-title"], [1, "bi", "bi-exclamation-circle-fill"], [1, "column-count"], [1, "tickets-scroll"], [1, "ticket-card", 3, "is-new", "animate-slide-in"], [1, "empty-state"], [1, "tickets-column", "completed-column"], [1, "bi", "bi-check2-all"], [1, "completed-item"], [1, "empty-state", "small"], [1, "bi", "bi-wifi"], [1, "hide-mobile"], [1, "bi", "bi-wifi-off", "animate-pulse"], [1, "ticket-card"], [1, "ticket-header"], [1, "ticket-no"], [3, "status"], [1, "ticket-body"], [1, "ticket-subject"], [1, "ticket-desc"], [1, "ticket-meta"], [3, "category"], [1, "ticket-time"], [1, "ticket-assignee"], [1, "bi", "bi-person-check-fill"], [1, "completed-header"], [1, "completed-time"], [1, "completed-subject"], [1, "bi", "bi-inbox"]], template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275element(5, "i", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div", 6)(7, "h1");
      \u0275\u0275text(8, "\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 7);
      \u0275\u0275text(10, "Real-time Dashboard");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 8)(12, "div", 9);
      \u0275\u0275template(13, DashboardComponent_Conditional_13_Template, 3, 0)(14, DashboardComponent_Conditional_14_Template, 3, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 10);
      \u0275\u0275element(16, "i", 11);
      \u0275\u0275elementStart(17, "span");
      \u0275\u0275text(18);
      \u0275\u0275pipe(19, "date");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(20, "section", 12)(21, "div", 13)(22, "div", 14)(23, "div", 15);
      \u0275\u0275element(24, "i", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "div", 17)(26, "span", 18);
      \u0275\u0275text(27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "span", 19);
      \u0275\u0275text(29, "Ticket \u0E43\u0E2B\u0E21\u0E48");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(30, "div", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "div", 21)(32, "div", 15);
      \u0275\u0275element(33, "i", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 17)(35, "span", 18);
      \u0275\u0275text(36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "span", 19);
      \u0275\u0275text(38, "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(39, "div", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 23)(41, "div", 15);
      \u0275\u0275element(42, "i", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "div", 17)(44, "span", 18);
      \u0275\u0275text(45);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "span", 19);
      \u0275\u0275text(47, "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(48, "div", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "div", 25)(50, "div", 15);
      \u0275\u0275element(51, "i", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "div", 17)(53, "span", 18);
      \u0275\u0275text(54);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "span", 19);
      \u0275\u0275text(56, "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(57, "div", 20);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(58, "section", 27)(59, "div", 28)(60, "div", 29)(61, "div", 30)(62, "div", 31);
      \u0275\u0275element(63, "i", 32);
      \u0275\u0275elementStart(64, "span");
      \u0275\u0275text(65, "Ticket \u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "span", 33);
      \u0275\u0275text(67);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "div", 34);
      \u0275\u0275repeaterCreate(69, DashboardComponent_For_70_Template, 18, 19, "div", 35, _forTrack0, false, DashboardComponent_ForEmpty_71_Template, 4, 0, "div", 36);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(72, "div", 37)(73, "div", 30)(74, "div", 31);
      \u0275\u0275element(75, "i", 38);
      \u0275\u0275elementStart(76, "span");
      \u0275\u0275text(77, "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(78, "span", 33);
      \u0275\u0275text(79);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "div", 34);
      \u0275\u0275repeaterCreate(81, DashboardComponent_For_82_Template, 9, 6, "div", 39, _forTrack0, false, DashboardComponent_ForEmpty_83_Template, 4, 0, "div", 40);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275classProp("connected", ctx.socketService.connected());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.socketService.connected() ? 13 : 14);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 12, ctx.currentTime(), "HH:mm:ss"));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.stats().new);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.stats().inProgress);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.stats().done);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.stats().total);
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate(ctx.activeTickets().length);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.activeTickets());
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(ctx.completedTickets().length);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.completedTickets());
    }
  }, dependencies: [StatusBadgeComponent, CategoryBadgeComponent, ThaiDatePipe, DatePipe, SlicePipe], styles: ['\n\n.dashboard-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #1e293b 50%,\n      #0f172a 100%);\n  color: #fff;\n  padding: 1.25rem;\n  font-family: "Kanit", sans-serif;\n}\n.dashboard-header[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.25rem;\n  backdrop-filter: blur(10px);\n}\n.header-content[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.header-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #06b6d4);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n}\n.header-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n}\n.header-subtitle[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  opacity: 0.7;\n}\n.header-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.connection-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 1rem;\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-radius: 50px;\n  font-size: 0.85rem;\n}\n.connection-badge.connected[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n}\n.clock[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 1rem;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50px;\n  font-family: "JetBrains Mono", monospace;\n  font-size: 1.1rem;\n}\n.stats-section[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.stats-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1rem;\n}\n.stat-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  position: relative;\n  overflow: hidden;\n  backdrop-filter: blur(10px);\n  transition: transform 0.2s ease;\n}\n.stat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.stat-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.stat-new[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(6, 182, 212, 0.2);\n  color: #22d3ee;\n}\n.stat-progress[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fbbf24;\n}\n.stat-done[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.2);\n  color: #34d399;\n}\n.stat-total[_ngcontent-%COMP%]   .stat-icon[_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.2);\n  color: #818cf8;\n}\n.stat-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stat-value[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 600;\n  line-height: 1;\n}\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  opacity: 0.7;\n  margin-top: 0.25rem;\n}\n.stat-decoration[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -20px;\n  bottom: -20px;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  opacity: 0.1;\n}\n.stat-new[_ngcontent-%COMP%]   .stat-decoration[_ngcontent-%COMP%] {\n  background: #22d3ee;\n}\n.stat-progress[_ngcontent-%COMP%]   .stat-decoration[_ngcontent-%COMP%] {\n  background: #fbbf24;\n}\n.stat-done[_ngcontent-%COMP%]   .stat-decoration[_ngcontent-%COMP%] {\n  background: #34d399;\n}\n.stat-total[_ngcontent-%COMP%]   .stat-decoration[_ngcontent-%COMP%] {\n  background: #818cf8;\n}\n.tickets-section[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.tickets-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.25rem;\n  height: calc(100vh - 280px);\n}\n.tickets-column[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.03);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 16px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.column-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: rgba(255, 255, 255, 0.05);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.column-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-weight: 500;\n}\n.column-count[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  font-size: 0.85rem;\n}\n.tickets-scroll[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 1rem;\n}\n.ticket-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 12px;\n  padding: 1rem;\n  margin-bottom: 0.75rem;\n  transition: all 0.2s ease;\n}\n.ticket-card[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n  transform: translateX(4px);\n}\n.ticket-card.is-new[_ngcontent-%COMP%] {\n  border-left: 3px solid #22d3ee;\n  animation: _ngcontent-%COMP%_glow 2s infinite;\n}\n@keyframes _ngcontent-%COMP%_glow {\n  0%, 100% {\n    box-shadow: 0 0 10px rgba(34, 211, 238, 0.3);\n  }\n  50% {\n    box-shadow: 0 0 25px rgba(34, 211, 238, 0.5);\n  }\n}\n.ticket-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n}\n.ticket-no[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #22d3ee;\n}\n.ticket-subject[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 500;\n  margin: 0 0 0.5rem;\n  line-height: 1.4;\n}\n.ticket-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  opacity: 0.7;\n  margin: 0 0 0.75rem;\n  line-height: 1.5;\n}\n.ticket-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.ticket-time[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  opacity: 0.6;\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n.ticket-assignee[_ngcontent-%COMP%] {\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  font-size: 0.85rem;\n  color: #60a5fa;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.completed-item[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.03);\n  border-left: 3px solid #34d399;\n  padding: 0.875rem 1rem;\n  border-radius: 0 8px 8px 0;\n  margin-bottom: 0.5rem;\n}\n.completed-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.25rem;\n}\n.completed-time[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  opacity: 0.6;\n}\n.completed-subject[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  opacity: 0.8;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1rem;\n  opacity: 0.5;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.empty-state.small[_ngcontent-%COMP%] {\n  padding: 2rem 1rem;\n}\n.empty-state.small[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n@media (max-width: 1200px) {\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .tickets-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    height: auto;\n  }\n  .tickets-column[_ngcontent-%COMP%] {\n    max-height: 400px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .header-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .header-right[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: space-between;\n  }\n  .stats-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 0.75rem;\n  }\n  .stat-card[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .stat-value[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n  .hide-mobile[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .tickets-column[_ngcontent-%COMP%] {\n    max-height: 350px;\n  }\n}\n@media (max-width: 480px) {\n  .stat-icon[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    font-size: 1.2rem;\n  }\n  .header-icon[_ngcontent-%COMP%] {\n    width: 40px;\n    height: 40px;\n    font-size: 1.2rem;\n  }\n  .header-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n}\n/*# sourceMappingURL=dashboard.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{ selector: "app-dashboard", standalone: true, imports: [StatusBadgeComponent, CategoryBadgeComponent, ThaiDatePipe, DatePipe, SlicePipe], template: `
    <div class="dashboard-container">
      <!-- Header -->
      <header class="dashboard-header">
        <div class="header-content">
          <div class="header-left">
            <div class="header-icon">
              <i class="bi bi-ticket-detailed"></i>
            </div>
            <div class="header-text">
              <h1>\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32</h1>
              <span class="header-subtitle">Real-time Dashboard</span>
            </div>
          </div>
          <div class="header-right">
            <div class="connection-badge" [class.connected]="socketService.connected()">
              @if (socketService.connected()) {
                <i class="bi bi-wifi"></i>
                <span class="hide-mobile">\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D\u0E41\u0E25\u0E49\u0E27</span>
              } @else {
                <i class="bi bi-wifi-off animate-pulse"></i>
                <span class="hide-mobile">\u0E02\u0E32\u0E14\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E15\u0E48\u0E2D</span>
              }
            </div>
            <div class="clock">
              <i class="bi bi-clock"></i>
              <span>{{ currentTime() | date:'HH:mm:ss' }}</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Stats Summary -->
      <section class="stats-section">
        <div class="stats-grid">
          <div class="stat-card stat-new">
            <div class="stat-icon">
              <i class="bi bi-inbox-fill"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().new }}</span>
              <span class="stat-label">Ticket \u0E43\u0E2B\u0E21\u0E48</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
          <div class="stat-card stat-progress">
            <div class="stat-icon">
              <i class="bi bi-hourglass-split"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().inProgress }}</span>
              <span class="stat-label">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
          <div class="stat-card stat-done">
            <div class="stat-icon">
              <i class="bi bi-check-circle-fill"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().done }}</span>
              <span class="stat-label">\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
          <div class="stat-card stat-total">
            <div class="stat-icon">
              <i class="bi bi-clipboard-data-fill"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ stats().total }}</span>
              <span class="stat-label">\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49</span>
            </div>
            <div class="stat-decoration"></div>
          </div>
        </div>
      </section>

      <!-- Ticket List -->
      <section class="tickets-section">
        <div class="tickets-grid">
          <!-- Active Tickets (New + In Progress) -->
          <div class="tickets-column active-column">
            <div class="column-header">
              <div class="column-title">
                <i class="bi bi-exclamation-circle-fill"></i>
                <span>Ticket \u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23</span>
              </div>
              <span class="column-count">{{ activeTickets().length }}</span>
            </div>
            <div class="tickets-scroll">
              @for (ticket of activeTickets(); track ticket.id) {
                <div class="ticket-card" [class.is-new]="ticket.status === 'new'" [class.animate-slide-in]="ticket.isNew">
                  <div class="ticket-header">
                    <span class="ticket-no">#{{ ticket.id }}</span>
                    <app-status-badge [status]="ticket.status"></app-status-badge>
                  </div>
                  <div class="ticket-body">
                    <h5 class="ticket-subject">{{ ticket.subject }}</h5>
                    <p class="ticket-desc">{{ ticket.description | slice:0:80 }}{{ ticket.description.length > 80 ? '...' : '' }}</p>
                    <div class="ticket-meta">
                      @if (ticket.category) {
                        <app-category-badge [category]="ticket.category"></app-category-badge>
                      }
                      <span class="ticket-time">
                        <i class="bi bi-clock"></i>
                        {{ ticket.createdAt | thaiDate:'long' }}
                      </span>
                    </div>
                    @if (ticket.assignee) {
                      <div class="ticket-assignee">
                        <i class="bi bi-person-check-fill"></i>
                        {{ ticket.assignee.displayName }}
                      </div>
                    }
                  </div>
                </div>
              } @empty {
                <div class="empty-state">
                  <i class="bi bi-check2-all"></i>
                  <p>\u0E44\u0E21\u0E48\u0E21\u0E35 Ticket \u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23</p>
                </div>
              }
            </div>
          </div>

          <!-- Recent Completed -->
          <div class="tickets-column completed-column">
            <div class="column-header">
              <div class="column-title">
                <i class="bi bi-check2-all"></i>
                <span>\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14</span>
              </div>
              <span class="column-count">{{ completedTickets().length }}</span>
            </div>
            <div class="tickets-scroll">
              @for (ticket of completedTickets(); track ticket.id) {
                <div class="completed-item">
                  <div class="completed-header">
                    <span class="ticket-no">#{{ ticket.id }}</span>
                    <span class="completed-time">{{ ticket.closedAt | thaiDate:'time' }}</span>
                  </div>
                  <div class="completed-subject">{{ ticket.subject }}</div>
                </div>
              } @empty {
                <div class="empty-state small">
                  <i class="bi bi-inbox"></i>
                  <p>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19</p>
                </div>
              }
            </div>
          </div>
        </div>
      </section>
    </div>
  `, styles: ['/* angular:styles/component:scss;9d430214d90bfa13066a5718cca119932721c97b0797fcc7b9cc2c00964d11be;E:/program/New folder/ticket-system/frontend/src/app/features/dashboard/dashboard.component.ts */\n.dashboard-container {\n  min-height: 100vh;\n  background:\n    linear-gradient(\n      135deg,\n      #0f172a 0%,\n      #1e293b 50%,\n      #0f172a 100%);\n  color: #fff;\n  padding: 1.25rem;\n  font-family: "Kanit", sans-serif;\n}\n.dashboard-header {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  padding: 1rem 1.5rem;\n  margin-bottom: 1.25rem;\n  backdrop-filter: blur(10px);\n}\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.header-icon {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #06b6d4);\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n}\n.header-text h1 {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n}\n.header-subtitle {\n  font-size: 0.8rem;\n  opacity: 0.7;\n}\n.header-right {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.connection-badge {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 1rem;\n  background: rgba(239, 68, 68, 0.2);\n  color: #fca5a5;\n  border-radius: 50px;\n  font-size: 0.85rem;\n}\n.connection-badge.connected {\n  background: rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n}\n.clock {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.5rem 1rem;\n  background: rgba(255, 255, 255, 0.1);\n  border-radius: 50px;\n  font-family: "JetBrains Mono", monospace;\n  font-size: 1.1rem;\n}\n.stats-section {\n  margin-bottom: 1.25rem;\n}\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1rem;\n}\n.stat-card {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 16px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  position: relative;\n  overflow: hidden;\n  backdrop-filter: blur(10px);\n  transition: transform 0.2s ease;\n}\n.stat-card:hover {\n  transform: translateY(-2px);\n}\n.stat-icon {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.stat-new .stat-icon {\n  background: rgba(6, 182, 212, 0.2);\n  color: #22d3ee;\n}\n.stat-progress .stat-icon {\n  background: rgba(245, 158, 11, 0.2);\n  color: #fbbf24;\n}\n.stat-done .stat-icon {\n  background: rgba(16, 185, 129, 0.2);\n  color: #34d399;\n}\n.stat-total .stat-icon {\n  background: rgba(79, 70, 229, 0.2);\n  color: #818cf8;\n}\n.stat-content {\n  display: flex;\n  flex-direction: column;\n}\n.stat-value {\n  font-size: 2rem;\n  font-weight: 600;\n  line-height: 1;\n}\n.stat-label {\n  font-size: 0.85rem;\n  opacity: 0.7;\n  margin-top: 0.25rem;\n}\n.stat-decoration {\n  position: absolute;\n  right: -20px;\n  bottom: -20px;\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  opacity: 0.1;\n}\n.stat-new .stat-decoration {\n  background: #22d3ee;\n}\n.stat-progress .stat-decoration {\n  background: #fbbf24;\n}\n.stat-done .stat-decoration {\n  background: #34d399;\n}\n.stat-total .stat-decoration {\n  background: #818cf8;\n}\n.tickets-section {\n  flex: 1;\n}\n.tickets-grid {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.25rem;\n  height: calc(100vh - 280px);\n}\n.tickets-column {\n  background: rgba(255, 255, 255, 0.03);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 16px;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}\n.column-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: rgba(255, 255, 255, 0.05);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.column-title {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  font-weight: 500;\n}\n.column-count {\n  background: rgba(255, 255, 255, 0.1);\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  font-size: 0.85rem;\n}\n.tickets-scroll {\n  flex: 1;\n  overflow-y: auto;\n  padding: 1rem;\n}\n.ticket-card {\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 12px;\n  padding: 1rem;\n  margin-bottom: 0.75rem;\n  transition: all 0.2s ease;\n}\n.ticket-card:hover {\n  background: rgba(255, 255, 255, 0.08);\n  transform: translateX(4px);\n}\n.ticket-card.is-new {\n  border-left: 3px solid #22d3ee;\n  animation: glow 2s infinite;\n}\n@keyframes glow {\n  0%, 100% {\n    box-shadow: 0 0 10px rgba(34, 211, 238, 0.3);\n  }\n  50% {\n    box-shadow: 0 0 25px rgba(34, 211, 238, 0.5);\n  }\n}\n.ticket-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n}\n.ticket-no {\n  font-weight: 600;\n  color: #22d3ee;\n}\n.ticket-subject {\n  font-size: 1rem;\n  font-weight: 500;\n  margin: 0 0 0.5rem;\n  line-height: 1.4;\n}\n.ticket-desc {\n  font-size: 0.85rem;\n  opacity: 0.7;\n  margin: 0 0 0.75rem;\n  line-height: 1.5;\n}\n.ticket-meta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n.ticket-time {\n  font-size: 0.8rem;\n  opacity: 0.6;\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n.ticket-assignee {\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  font-size: 0.85rem;\n  color: #60a5fa;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.completed-item {\n  background: rgba(255, 255, 255, 0.03);\n  border-left: 3px solid #34d399;\n  padding: 0.875rem 1rem;\n  border-radius: 0 8px 8px 0;\n  margin-bottom: 0.5rem;\n}\n.completed-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.25rem;\n}\n.completed-time {\n  font-size: 0.75rem;\n  opacity: 0.6;\n}\n.completed-subject {\n  font-size: 0.9rem;\n  opacity: 0.8;\n}\n.empty-state {\n  text-align: center;\n  padding: 3rem 1rem;\n  opacity: 0.5;\n}\n.empty-state i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.empty-state.small {\n  padding: 2rem 1rem;\n}\n.empty-state.small i {\n  font-size: 2rem;\n}\n@media (max-width: 1200px) {\n  .stats-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .tickets-grid {\n    grid-template-columns: 1fr;\n    height: auto;\n  }\n  .tickets-column {\n    max-height: 400px;\n  }\n}\n@media (max-width: 768px) {\n  .dashboard-container {\n    padding: 1rem;\n  }\n  .header-content {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n  .header-right {\n    width: 100%;\n    justify-content: space-between;\n  }\n  .stats-grid {\n    grid-template-columns: 1fr 1fr;\n    gap: 0.75rem;\n  }\n  .stat-card {\n    padding: 1rem;\n  }\n  .stat-value {\n    font-size: 1.5rem;\n  }\n  .hide-mobile {\n    display: none;\n  }\n  .tickets-column {\n    max-height: 350px;\n  }\n}\n@media (max-width: 480px) {\n  .stat-icon {\n    width: 40px;\n    height: 40px;\n    font-size: 1.2rem;\n  }\n  .header-icon {\n    width: 40px;\n    height: 40px;\n    font-size: 1.2rem;\n  }\n  .header-text h1 {\n    font-size: 1.25rem;\n  }\n}\n/*# sourceMappingURL=dashboard.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/features/dashboard/dashboard.component.ts", lineNumber: 582 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-NDUDPMTK.js.map
