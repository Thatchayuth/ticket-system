import {
  SocketService,
  SoundService
} from "./chunk-ZFDCEQQ3.js";
import "./chunk-EFM2YNA2.js";
import {
  UserService
} from "./chunk-R76K4DD5.js";
import {
  CategoryBadgeComponent,
  StatusBadgeComponent,
  ThaiDatePipe,
  TicketService
} from "./chunk-PKNCMLQX.js";
import {
  RouterLink
} from "./chunk-IZ7Q3XDG.js";
import {
  CategoryService
} from "./chunk-UTZYDVRP.js";
import {
  LoadingSpinnerComponent
} from "./chunk-UYG4XZ35.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-S7TJJ252.js";
import {
  NotificationService
} from "./chunk-B64ZSIGR.js";
import {
  Component,
  SlicePipe,
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/ticket-list/ticket-list.component.ts
var _c0 = (a0) => ["/admin/tickets", a0];
var _forTrack0 = ($index, $item) => $item.id;
function TicketListComponent_For_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", cat_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r1.name);
  }
}
function TicketListComponent_For_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tech_r2 = ctx.$implicit;
    \u0275\u0275property("ngValue", tech_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tech_r2.displayName);
  }
}
function TicketListComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function TicketListComponent_Conditional_74_For_22_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-category-badge", 48);
  }
  if (rf & 2) {
    const ticket_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("category", ticket_r4.category);
  }
}
function TicketListComponent_Conditional_74_For_22_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function TicketListComponent_Conditional_74_For_22_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ticket_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ticket_r4.assignee.displayName);
  }
}
function TicketListComponent_Conditional_74_For_22_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 49);
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function TicketListComponent_Conditional_74_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 37)(1, "td")(2, "div", 42)(3, "span", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td")(8, "div", 45)(9, "span", 46);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 47);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "slice");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td");
    \u0275\u0275template(17, TicketListComponent_Conditional_74_For_22_Conditional_17_Template, 1, 1, "app-category-badge", 48)(18, TicketListComponent_Conditional_74_For_22_Conditional_18_Template, 2, 0, "span", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td");
    \u0275\u0275element(20, "app-status-badge", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td");
    \u0275\u0275template(22, TicketListComponent_Conditional_74_For_22_Conditional_22_Template, 2, 1, "span", 51)(23, TicketListComponent_Conditional_74_For_22_Conditional_23_Template, 2, 0, "span", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "td")(25, "span", 52);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "thaiDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "td")(29, "button", 53);
    \u0275\u0275listener("click", function TicketListComponent_Conditional_74_For_22_Template_button_click_29_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(30, "i", 54);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ticket_r4 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(19, _c0, ticket_r4.id));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-wf", ticket_r4.workflowCode || "WO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ticket_r4.workflowCode || "WO");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r4.ticketNo || "#" + ticket_r4.id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ticket_r4.subject);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(13, 12, ticket_r4.description, 0, 60), "...");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ticket_r4.userName);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ticket_r4.category ? 17 : 18);
    \u0275\u0275advance(3);
    \u0275\u0275property("status", ticket_r4.status);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ticket_r4.assignee ? 22 : 23);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(27, 16, ticket_r4.createdAt, "long"));
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(21, _c0, ticket_r4.id));
  }
}
function TicketListComponent_Conditional_74_ForEmpty_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 55);
    \u0275\u0275element(2, "i", 56);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket");
    \u0275\u0275elementEnd()()();
  }
}
function TicketListComponent_Conditional_74_For_26_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-category-badge", 48);
  }
  if (rf & 2) {
    const ticket_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("category", ticket_r5.category);
  }
}
function TicketListComponent_Conditional_74_For_26_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ticket_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ticket_r5.assignee.displayName, " ");
  }
}
function TicketListComponent_Conditional_74_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 57)(2, "div", 42)(3, "span", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "app-status-badge", 50);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h4", 58);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 59);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "slice");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 60);
    \u0275\u0275template(14, TicketListComponent_Conditional_74_For_26_Conditional_14_Template, 1, 1, "app-category-badge", 48);
    \u0275\u0275elementStart(15, "span", 61);
    \u0275\u0275element(16, "i", 62);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "thaiDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(19, TicketListComponent_Conditional_74_For_26_Conditional_19_Template, 3, 1, "div", 63);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ticket_r5 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(17, _c0, ticket_r5.id));
    \u0275\u0275advance(3);
    \u0275\u0275attribute("data-wf", ticket_r5.workflowCode || "WO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ticket_r5.workflowCode || "WO");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r5.ticketNo || "#" + ticket_r5.id);
    \u0275\u0275advance();
    \u0275\u0275property("status", ticket_r5.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ticket_r5.subject);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind3(12, 10, ticket_r5.description, 0, 80), "...");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ticket_r5.category ? 14 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(18, 14, ticket_r5.createdAt, "short"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ticket_r5.assignee ? 19 : -1);
  }
}
function TicketListComponent_Conditional_74_ForEmpty_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 56);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket");
    \u0275\u0275elementEnd()();
  }
}
function TicketListComponent_Conditional_74_Conditional_28_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 69);
    \u0275\u0275listener("click", function TicketListComponent_Conditional_74_Conditional_28_For_4_Template_button_click_0_listener() {
      const page_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r6 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r6.goToPage(page_r9));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r9 = ctx.$implicit;
    const ctx_r6 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("active", page_r9 === ctx_r6.currentPage());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", page_r9, " ");
  }
}
function TicketListComponent_Conditional_74_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 65);
    \u0275\u0275listener("click", function TicketListComponent_Conditional_74_Conditional_28_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r6 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r6.goToPage(ctx_r6.currentPage() - 1));
    });
    \u0275\u0275element(2, "i", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, TicketListComponent_Conditional_74_Conditional_28_For_4_Template, 2, 3, "button", 67, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementStart(5, "button", 65);
    \u0275\u0275listener("click", function TicketListComponent_Conditional_74_Conditional_28_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r6 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r6.goToPage(ctx_r6.currentPage() + 1));
    });
    \u0275\u0275element(6, "i", 68);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r6.currentPage() === 1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r6.pages());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r6.currentPage() === ctx_r6.totalPages());
  }
}
function TicketListComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "table")(2, "thead")(3, "tr")(4, "th", 33);
    \u0275\u0275text(5, "\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 34);
    \u0275\u0275text(9, "\u0E1C\u0E39\u0E49\u0E41\u0E08\u0E49\u0E07");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 33);
    \u0275\u0275text(11, "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 34);
    \u0275\u0275text(13, "\u0E2A\u0E16\u0E32\u0E19\u0E30");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 34);
    \u0275\u0275text(15, "\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 35);
    \u0275\u0275text(17, "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 36);
    \u0275\u0275text(19, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275repeaterCreate(21, TicketListComponent_Conditional_74_For_22_Template, 31, 23, "tr", 37, _forTrack0, false, TicketListComponent_Conditional_74_ForEmpty_23_Template, 5, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 38);
    \u0275\u0275repeaterCreate(25, TicketListComponent_Conditional_74_For_26_Template, 20, 19, "div", 39, _forTrack0, false, TicketListComponent_Conditional_74_ForEmpty_27_Template, 4, 0, "div", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(28, TicketListComponent_Conditional_74_Conditional_28_Template, 7, 2, "div", 41);
  }
  if (rf & 2) {
    const ctx_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(21);
    \u0275\u0275repeater(ctx_r6.tickets());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r6.tickets());
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r6.totalPages() > 1 ? 28 : -1);
  }
}
var TicketListComponent = class _TicketListComponent {
  ticketService = inject(TicketService);
  categoryService = inject(CategoryService);
  userService = inject(UserService);
  socketService = inject(SocketService);
  soundService = inject(SoundService);
  notificationService = inject(NotificationService);
  tickets = signal([]);
  categories = signal([]);
  technicians = signal([]);
  isLoading = signal(false);
  total = signal(0);
  currentPage = signal(1);
  limit = 10;
  filter = {
    status: "",
    search: "",
    workflowCode: "",
    page: 1,
    limit: this.limit
  };
  filterTimeout;
  totalPages = () => Math.ceil(this.total() / this.limit);
  pages = () => {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages = [];
    let start = Math.max(1, current - 2);
    let end = Math.min(total, current + 2);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };
  ngOnInit() {
    this.loadTickets();
    this.loadCategories();
    this.loadTechnicians();
    this.setupSocketListeners();
  }
  ngOnDestroy() {
    this.socketService.off("ticket:new");
    this.socketService.off("ticket:updated");
  }
  loadTickets() {
    this.isLoading.set(true);
    this.ticketService.getTickets(this.filter).subscribe({
      next: (response) => {
        this.tickets.set(response.data);
        this.total.set(response.total);
        this.currentPage.set(response.page);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E14\u0E49");
      }
    });
  }
  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories)
    });
  }
  loadTechnicians() {
    this.userService.getTechnicians().subscribe({
      next: (users) => this.technicians.set(users)
    });
  }
  setupSocketListeners() {
    this.socketService.connect();
    this.socketService.on("ticket:new", (data) => {
      this.tickets.update((tickets) => [data.ticket, ...tickets]);
      this.total.update((t) => t + 1);
      this.soundService.playNotification();
      this.notificationService.info(`Ticket \u0E43\u0E2B\u0E21\u0E48: ${data.ticket.subject}`);
    });
    this.socketService.on("ticket:updated", (data) => {
      this.tickets.update((tickets) => tickets.map((t) => t.id === data.ticketId ? __spreadValues(__spreadValues({}, t), data.changes) : t));
    });
  }
  onFilterChange() {
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => {
      this.filter.page = 1;
      this.loadTickets();
    }, 300);
  }
  clearFilter() {
    this.filter = {
      status: "",
      search: "",
      workflowCode: "",
      page: 1,
      limit: this.limit
    };
    this.loadTickets();
  }
  goToPage(page) {
    if (page < 1 || page > this.totalPages())
      return;
    this.filter.page = page;
    this.loadTickets();
  }
  static \u0275fac = function TicketListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TicketListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TicketListComponent, selectors: [["app-ticket-list"]], decls: 75, vars: 9, consts: [[1, "page-container"], [1, "page-header"], [1, "page-title"], [1, "title-icon"], [1, "bi", "bi-list-task"], [1, "page-actions"], [1, "total-badge"], [1, "bi", "bi-ticket-detailed"], [1, "btn-refresh", 3, "click"], [1, "bi", "bi-arrow-clockwise"], [1, "filter-card"], [1, "filter-grid"], [1, "filter-item", "filter-search"], [1, "search-input"], [1, "bi", "bi-search"], ["type", "text", "placeholder", "\u0E0A\u0E37\u0E48\u0E2D, \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D, \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48...", 3, "ngModelChange", "input", "ngModel"], [1, "filter-item"], [3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "new"], ["value", "pending_approval"], ["value", "approved"], ["value", "in_progress"], ["value", "done"], ["value", "cancel"], ["value", "WO"], ["value", "WR"], [3, "ngValue"], [1, "filter-item", "filter-actions"], [1, "btn-clear", 3, "click"], [1, "bi", "bi-x-lg"], [1, "hide-mobile"], [1, "data-table", "hide-mobile"], [2, "width", "120px"], [2, "width", "130px"], [2, "width", "140px"], [2, "width", "80px"], [1, "ticket-row", 3, "routerLink"], [1, "mobile-cards", "hide-desktop"], [1, "ticket-card", 3, "routerLink"], [1, "empty-state-card"], [1, "pagination-container"], [1, "ticket-no-cell"], [1, "wf-badge"], [1, "ticket-no"], [1, "ticket-info"], [1, "ticket-subject"], [1, "ticket-desc"], [3, "category"], [1, "text-muted"], [3, "status"], [1, "assignee-name"], [1, "date-text"], [1, "btn-view", 3, "click", "routerLink"], [1, "bi", "bi-eye"], ["colspan", "8", 1, "empty-state"], [1, "bi", "bi-inbox"], [1, "ticket-card-header"], [1, "ticket-card-subject"], [1, "ticket-card-desc"], [1, "ticket-card-meta"], [1, "ticket-card-date"], [1, "bi", "bi-clock"], [1, "ticket-card-assignee"], [1, "bi", "bi-person-check"], [1, "page-btn", 3, "click", "disabled"], [1, "bi", "bi-chevron-left"], [1, "page-btn", 3, "active"], [1, "bi", "bi-chevron-right"], [1, "page-btn", 3, "click"]], template: function TicketListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1");
      \u0275\u0275text(7, "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 Ticket");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E41\u0E25\u0E30\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2A\u0E16\u0E32\u0E19\u0E30 Ticket \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "div", 5)(11, "span", 6);
      \u0275\u0275element(12, "i", 7);
      \u0275\u0275text(13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 8);
      \u0275\u0275listener("click", function TicketListComponent_Template_button_click_14_listener() {
        return ctx.loadTickets();
      });
      \u0275\u0275element(15, "i", 9);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 10)(17, "div", 11)(18, "div", 12)(19, "label");
      \u0275\u0275text(20, "\u0E04\u0E49\u0E19\u0E2B\u0E32");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 13);
      \u0275\u0275element(22, "i", 14);
      \u0275\u0275elementStart(23, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function TicketListComponent_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filter.search, $event) || (ctx.filter.search = $event);
        return $event;
      });
      \u0275\u0275listener("input", function TicketListComponent_Template_input_input_23_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 16)(25, "label");
      \u0275\u0275text(26, "\u0E2A\u0E16\u0E32\u0E19\u0E30");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function TicketListComponent_Template_select_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filter.status, $event) || (ctx.filter.status = $event);
        return $event;
      });
      \u0275\u0275listener("change", function TicketListComponent_Template_select_change_27_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(28, "option", 18);
      \u0275\u0275text(29, "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "option", 19);
      \u0275\u0275text(31, "\u0E43\u0E2B\u0E21\u0E48");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "option", 20);
      \u0275\u0275text(33, "\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "option", 21);
      \u0275\u0275text(35, "\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "option", 22);
      \u0275\u0275text(37, "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "option", 23);
      \u0275\u0275text(39, "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "option", 24);
      \u0275\u0275text(41, "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(42, "div", 16)(43, "label");
      \u0275\u0275text(44, "Workflow");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function TicketListComponent_Template_select_ngModelChange_45_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filter.workflowCode, $event) || (ctx.filter.workflowCode = $event);
        return $event;
      });
      \u0275\u0275listener("change", function TicketListComponent_Template_select_change_45_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(46, "option", 18);
      \u0275\u0275text(47, "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "option", 25);
      \u0275\u0275text(49, "WO - Work Order");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "option", 26);
      \u0275\u0275text(51, "WR - Work Request");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(52, "div", 16)(53, "label");
      \u0275\u0275text(54, "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function TicketListComponent_Template_select_ngModelChange_55_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filter.categoryId, $event) || (ctx.filter.categoryId = $event);
        return $event;
      });
      \u0275\u0275listener("change", function TicketListComponent_Template_select_change_55_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(56, "option", 27);
      \u0275\u0275text(57, "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(58, TicketListComponent_For_59_Template, 2, 2, "option", 27, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(60, "div", 16)(61, "label");
      \u0275\u0275text(62, "\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "select", 17);
      \u0275\u0275twoWayListener("ngModelChange", function TicketListComponent_Template_select_ngModelChange_63_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.filter.assignedTo, $event) || (ctx.filter.assignedTo = $event);
        return $event;
      });
      \u0275\u0275listener("change", function TicketListComponent_Template_select_change_63_listener() {
        return ctx.onFilterChange();
      });
      \u0275\u0275elementStart(64, "option", 27);
      \u0275\u0275text(65, "\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(66, TicketListComponent_For_67_Template, 2, 2, "option", 27, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(68, "div", 28)(69, "button", 29);
      \u0275\u0275listener("click", function TicketListComponent_Template_button_click_69_listener() {
        return ctx.clearFilter();
      });
      \u0275\u0275element(70, "i", 30);
      \u0275\u0275elementStart(71, "span", 31);
      \u0275\u0275text(72, "\u0E25\u0E49\u0E32\u0E07");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275template(73, TicketListComponent_Conditional_73_Template, 1, 0, "app-loading-spinner")(74, TicketListComponent_Conditional_74_Template, 29, 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate1(" \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 ", ctx.total(), " ");
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter.search);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter.status);
      \u0275\u0275advance(18);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter.workflowCode);
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter.categoryId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", void 0);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.categories());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.filter.assignedTo);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", void 0);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.technicians());
      \u0275\u0275advance(7);
      \u0275\u0275conditional(ctx.isLoading() ? 73 : 74);
    }
  }, dependencies: [
    RouterLink,
    FormsModule,
    NgSelectOption,
    \u0275NgSelectMultipleOption,
    DefaultValueAccessor,
    SelectControlValueAccessor,
    NgControlStatus,
    NgModel,
    SlicePipe,
    StatusBadgeComponent,
    CategoryBadgeComponent,
    LoadingSpinnerComponent,
    ThaiDatePipe
  ], styles: ['\n\n.page-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.page-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.total-badge[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  padding: 0.5rem 1rem;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.btn-refresh[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border: none;\n  background: #fff;\n  border-radius: 10px;\n  color: #64748b;\n  cursor: pointer;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s;\n}\n.btn-refresh[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #4f46e5;\n}\n.filter-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.filter-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr 1fr 1fr auto;\n  gap: 1rem;\n  align-items: end;\n}\n.filter-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.search-input[_ngcontent-%COMP%] {\n  position: relative;\n}\n.search-input[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #94a3b8;\n}\n.search-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.625rem 1rem 0.625rem 2.75rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.filter-item[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  background: #fff;\n}\n.btn-clear[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  color: #64748b;\n  cursor: pointer;\n  font-family: "Kanit", sans-serif;\n}\n.btn-clear[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n.data-table[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background: #f8fafc;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 500;\n  color: #64748b;\n  font-size: 0.85rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  vertical-align: middle;\n}\n.ticket-row[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.ticket-row[_ngcontent-%COMP%]:hover {\n  background: #f8fafc;\n}\n.ticket-no[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #4f46e5;\n}\n.ticket-no-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.wf-badge[_ngcontent-%COMP%] {\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 0.15rem 0.4rem;\n  border-radius: 4px;\n  letter-spacing: 0.5px;\n}\n.wf-badge[data-wf=WO][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.15);\n  color: #4f46e5;\n}\n.wf-badge[data-wf=WR][_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n.ticket-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.ticket-subject[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #1e293b;\n}\n.ticket-desc[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.assignee-name[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n}\n.date-text[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: #94a3b8;\n}\n.btn-view[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  color: #4f46e5;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-view[_ngcontent-%COMP%]:hover {\n  background: #4f46e5;\n  color: #fff;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem;\n  color: #94a3b8;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n  display: block;\n}\n.mobile-cards[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.ticket-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.ticket-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.ticket-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n}\n.ticket-card-subject[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  font-weight: 500;\n  margin: 0 0 0.5rem;\n  color: #1e293b;\n}\n.ticket-card-desc[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 0.75rem;\n}\n.ticket-card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.ticket-card-date[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.ticket-card-assignee[_ngcontent-%COMP%] {\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid #f1f5f9;\n  font-size: 0.85rem;\n  color: #4f46e5;\n}\n.empty-state-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.pagination-container[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 0.5rem;\n  margin-top: 1.5rem;\n}\n.page-btn[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  color: #64748b;\n  cursor: pointer;\n  font-family: "Kanit", sans-serif;\n  transition: all 0.2s;\n}\n.page-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n.page-btn.active[_ngcontent-%COMP%] {\n  background: #4f46e5;\n  border-color: #4f46e5;\n  color: #fff;\n}\n.page-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n@media (max-width: 1024px) {\n  .filter-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .filter-search[_ngcontent-%COMP%] {\n    grid-column: span 2;\n  }\n  .filter-actions[_ngcontent-%COMP%] {\n    grid-column: span 2;\n    justify-self: end;\n  }\n}\n@media (max-width: 768px) {\n  .page-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .hide-mobile[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .filter-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .filter-search[_ngcontent-%COMP%], \n   .filter-actions[_ngcontent-%COMP%] {\n    grid-column: 1;\n  }\n  .filter-actions[_ngcontent-%COMP%] {\n    justify-self: stretch;\n  }\n  .btn-clear[_ngcontent-%COMP%] {\n    width: 100%;\n    justify-content: center;\n  }\n}\n@media (min-width: 769px) {\n  .hide-desktop[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=ticket-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TicketListComponent, [{
    type: Component,
    args: [{ selector: "app-ticket-list", standalone: true, imports: [
      RouterLink,
      FormsModule,
      SlicePipe,
      StatusBadgeComponent,
      CategoryBadgeComponent,
      LoadingSpinnerComponent,
      ThaiDatePipe
    ], template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-list-task"></i>
          </div>
          <div>
            <h1>\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 Ticket</h1>
            <p>\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E41\u0E25\u0E30\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2A\u0E16\u0E32\u0E19\u0E30 Ticket \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</p>
          </div>
        </div>
        <div class="page-actions">
          <span class="total-badge">
            <i class="bi bi-ticket-detailed"></i>
            \u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 {{ total() }}
          </span>
          <button class="btn-refresh" (click)="loadTickets()">
            <i class="bi bi-arrow-clockwise"></i>
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="filter-card">
        <div class="filter-grid">
          <div class="filter-item filter-search">
            <label>\u0E04\u0E49\u0E19\u0E2B\u0E32</label>
            <div class="search-input">
              <i class="bi bi-search"></i>
              <input 
                type="text" 
                placeholder="\u0E0A\u0E37\u0E48\u0E2D, \u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D, \u0E40\u0E25\u0E02\u0E17\u0E35\u0E48..."
                [(ngModel)]="filter.search"
                (input)="onFilterChange()"
              >
            </div>
          </div>
          <div class="filter-item">
            <label>\u0E2A\u0E16\u0E32\u0E19\u0E30</label>
            <select [(ngModel)]="filter.status" (change)="onFilterChange()">
              <option value="">\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</option>
              <option value="new">\u0E43\u0E2B\u0E21\u0E48</option>
              <option value="pending_approval">\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34</option>
              <option value="approved">\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27</option>
              <option value="in_progress">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23</option>
              <option value="done">\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19</option>
              <option value="cancel">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</option>
            </select>
          </div>
          <div class="filter-item">
            <label>Workflow</label>
            <select [(ngModel)]="filter.workflowCode" (change)="onFilterChange()">
              <option value="">\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</option>
              <option value="WO">WO - Work Order</option>
              <option value="WR">WR - Work Request</option>
            </select>
          </div>
          <div class="filter-item">
            <label>\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</label>
            <select [(ngModel)]="filter.categoryId" (change)="onFilterChange()">
              <option [ngValue]="undefined">\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</option>
              @for (cat of categories(); track cat.id) {
                <option [ngValue]="cat.id">{{ cat.name }}</option>
              }
            </select>
          </div>
          <div class="filter-item">
            <label>\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A</label>
            <select [(ngModel)]="filter.assignedTo" (change)="onFilterChange()">
              <option [ngValue]="undefined">\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</option>
              @for (tech of technicians(); track tech.id) {
                <option [ngValue]="tech.id">{{ tech.displayName }}</option>
              }
            </select>
          </div>
          <div class="filter-item filter-actions">
            <button class="btn-clear" (click)="clearFilter()">
              <i class="bi bi-x-lg"></i>
              <span class="hide-mobile">\u0E25\u0E49\u0E32\u0E07</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Ticket Table / Cards -->
      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else {
        <!-- Desktop Table -->
        <div class="data-table hide-mobile">
          <table>
            <thead>
              <tr>
                <th style="width: 120px;">\u0E40\u0E25\u0E02\u0E17\u0E35\u0E48</th>
                <th>\u0E2B\u0E31\u0E27\u0E02\u0E49\u0E2D</th>
                <th style="width: 130px;">\u0E1C\u0E39\u0E49\u0E41\u0E08\u0E49\u0E07</th>
                <th style="width: 120px;">\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</th>
                <th style="width: 130px;">\u0E2A\u0E16\u0E32\u0E19\u0E30</th>
                <th style="width: 130px;">\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A</th>
                <th style="width: 140px;">\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07</th>
                <th style="width: 80px;">\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23</th>
              </tr>
            </thead>
            <tbody>
              @for (ticket of tickets(); track ticket.id) {
                <tr class="ticket-row" [routerLink]="['/admin/tickets', ticket.id]">
                  <td>
                    <div class="ticket-no-cell">
                      <span class="wf-badge" [attr.data-wf]="ticket.workflowCode || 'WO'">{{ ticket.workflowCode || 'WO' }}</span>
                      <span class="ticket-no">{{ ticket.ticketNo || '#' + ticket.id }}</span>
                    </div>
                  </td>
                  <td>
                    <div class="ticket-info">
                      <span class="ticket-subject">{{ ticket.subject }}</span>
                      <span class="ticket-desc">{{ ticket.description | slice:0:60 }}...</span>
                    </div>
                  </td>
                  <td>{{ ticket.userName }}</td>
                  <td>
                    @if (ticket.category) {
                      <app-category-badge [category]="ticket.category"></app-category-badge>
                    } @else {
                      <span class="text-muted">-</span>
                    }
                  </td>
                  <td>
                    <app-status-badge [status]="ticket.status"></app-status-badge>
                  </td>
                  <td>
                    @if (ticket.assignee) {
                      <span class="assignee-name">{{ ticket.assignee.displayName }}</span>
                    } @else {
                      <span class="text-muted">-</span>
                    }
                  </td>
                  <td>
                    <span class="date-text">{{ ticket.createdAt | thaiDate:'long' }}</span>
                  </td>
                  <td>
                    <button 
                      class="btn-view" 
                      [routerLink]="['/admin/tickets', ticket.id]"
                      (click)="$event.stopPropagation()"
                    >
                      <i class="bi bi-eye"></i>
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="8" class="empty-state">
                    <i class="bi bi-inbox"></i>
                    <p>\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket</p>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="mobile-cards hide-desktop">
          @for (ticket of tickets(); track ticket.id) {
            <div class="ticket-card" [routerLink]="['/admin/tickets', ticket.id]">
              <div class="ticket-card-header">
                <div class="ticket-no-cell">
                  <span class="wf-badge" [attr.data-wf]="ticket.workflowCode || 'WO'">{{ ticket.workflowCode || 'WO' }}</span>
                  <span class="ticket-no">{{ ticket.ticketNo || '#' + ticket.id }}</span>
                </div>
                <app-status-badge [status]="ticket.status"></app-status-badge>
              </div>
              <h4 class="ticket-card-subject">{{ ticket.subject }}</h4>
              <p class="ticket-card-desc">{{ ticket.description | slice:0:80 }}...</p>
              <div class="ticket-card-meta">
                @if (ticket.category) {
                  <app-category-badge [category]="ticket.category"></app-category-badge>
                }
                <span class="ticket-card-date">
                  <i class="bi bi-clock"></i>
                  {{ ticket.createdAt | thaiDate:'short' }}
                </span>
              </div>
              @if (ticket.assignee) {
                <div class="ticket-card-assignee">
                  <i class="bi bi-person-check"></i>
                  {{ ticket.assignee.displayName }}
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state-card">
              <i class="bi bi-inbox"></i>
              <p>\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket</p>
            </div>
          }
        </div>

        <!-- Pagination -->
        @if (totalPages() > 1) {
          <div class="pagination-container">
            <button 
              class="page-btn" 
              [disabled]="currentPage() === 1"
              (click)="goToPage(currentPage() - 1)"
            >
              <i class="bi bi-chevron-left"></i>
            </button>
            @for (page of pages(); track page) {
              <button 
                class="page-btn" 
                [class.active]="page === currentPage()"
                (click)="goToPage(page)"
              >
                {{ page }}
              </button>
            }
            <button 
              class="page-btn" 
              [disabled]="currentPage() === totalPages()"
              (click)="goToPage(currentPage() + 1)"
            >
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>
        }
      }
    </div>
  `, styles: ['/* angular:styles/component:scss;4e2e548d037a1d401faa4a6b8ea391f4604197f250bd25ba4cd56c60442ade85;E:/program/New folder/ticket-system/frontend/src/app/features/admin/ticket-list/ticket-list.component.ts */\n.page-container {\n  padding: 1.5rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title h1 {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.page-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.total-badge {\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  padding: 0.5rem 1rem;\n  border-radius: 50px;\n  font-size: 0.9rem;\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.btn-refresh {\n  width: 42px;\n  height: 42px;\n  border: none;\n  background: #fff;\n  border-radius: 10px;\n  color: #64748b;\n  cursor: pointer;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s;\n}\n.btn-refresh:hover {\n  background: #f1f5f9;\n  color: #4f46e5;\n}\n.filter-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.filter-grid {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr 1fr 1fr auto;\n  gap: 1rem;\n  align-items: end;\n}\n.filter-item label {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.search-input {\n  position: relative;\n}\n.search-input i {\n  position: absolute;\n  left: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  color: #94a3b8;\n}\n.search-input input {\n  width: 100%;\n  padding: 0.625rem 1rem 0.625rem 2.75rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.filter-item select {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  background: #fff;\n}\n.btn-clear {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  color: #64748b;\n  cursor: pointer;\n  font-family: "Kanit", sans-serif;\n}\n.btn-clear:hover {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n.data-table {\n  background: #fff;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table thead {\n  background: #f8fafc;\n}\n.data-table th {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 500;\n  color: #64748b;\n  font-size: 0.85rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.data-table td {\n  padding: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  vertical-align: middle;\n}\n.ticket-row {\n  cursor: pointer;\n  transition: background 0.2s;\n}\n.ticket-row:hover {\n  background: #f8fafc;\n}\n.ticket-no {\n  font-weight: 600;\n  color: #4f46e5;\n}\n.ticket-no-cell {\n  display: flex;\n  align-items: center;\n  gap: 0.4rem;\n}\n.wf-badge {\n  font-size: 0.65rem;\n  font-weight: 700;\n  padding: 0.15rem 0.4rem;\n  border-radius: 4px;\n  letter-spacing: 0.5px;\n}\n.wf-badge[data-wf=WO] {\n  background: rgba(79, 70, 229, 0.15);\n  color: #4f46e5;\n}\n.wf-badge[data-wf=WR] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n.ticket-info {\n  display: flex;\n  flex-direction: column;\n}\n.ticket-subject {\n  font-weight: 500;\n  color: #1e293b;\n}\n.ticket-desc {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.assignee-name {\n  font-size: 0.875rem;\n}\n.date-text {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.text-muted {\n  color: #94a3b8;\n}\n.btn-view {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  color: #4f46e5;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-view:hover {\n  background: #4f46e5;\n  color: #fff;\n}\n.empty-state {\n  text-align: center;\n  padding: 3rem;\n  color: #94a3b8;\n}\n.empty-state i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n  display: block;\n}\n.mobile-cards {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.ticket-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.ticket-card:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.ticket-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 0.75rem;\n}\n.ticket-card-subject {\n  font-size: 1rem;\n  font-weight: 500;\n  margin: 0 0 0.5rem;\n  color: #1e293b;\n}\n.ticket-card-desc {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 0.75rem;\n}\n.ticket-card-meta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.ticket-card-date {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.ticket-card-assignee {\n  margin-top: 0.75rem;\n  padding-top: 0.75rem;\n  border-top: 1px solid #f1f5f9;\n  font-size: 0.85rem;\n  color: #4f46e5;\n}\n.empty-state-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state-card i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.pagination-container {\n  display: flex;\n  justify-content: center;\n  gap: 0.5rem;\n  margin-top: 1.5rem;\n}\n.page-btn {\n  width: 40px;\n  height: 40px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  color: #64748b;\n  cursor: pointer;\n  font-family: "Kanit", sans-serif;\n  transition: all 0.2s;\n}\n.page-btn:hover:not(:disabled) {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n.page-btn.active {\n  background: #4f46e5;\n  border-color: #4f46e5;\n  color: #fff;\n}\n.page-btn:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n@media (max-width: 1024px) {\n  .filter-grid {\n    grid-template-columns: 1fr 1fr;\n  }\n  .filter-search {\n    grid-column: span 2;\n  }\n  .filter-actions {\n    grid-column: span 2;\n    justify-self: end;\n  }\n}\n@media (max-width: 768px) {\n  .page-container {\n    padding: 1rem;\n  }\n  .hide-mobile {\n    display: none !important;\n  }\n  .filter-grid {\n    grid-template-columns: 1fr;\n  }\n  .filter-search,\n  .filter-actions {\n    grid-column: 1;\n  }\n  .filter-actions {\n    justify-self: stretch;\n  }\n  .btn-clear {\n    width: 100%;\n    justify-content: center;\n  }\n}\n@media (min-width: 769px) {\n  .hide-desktop {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=ticket-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TicketListComponent, { className: "TicketListComponent", filePath: "src/app/features/admin/ticket-list/ticket-list.component.ts", lineNumber: 696 });
})();
export {
  TicketListComponent
};
//# sourceMappingURL=chunk-UAJNSCFF.js.map
