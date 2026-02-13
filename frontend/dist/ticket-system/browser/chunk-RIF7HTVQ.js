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
  ActivatedRoute,
  Router,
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
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/ticket-detail/ticket-detail.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function TicketDetailComponent_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1, "\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34");
    \u0275\u0275elementEnd();
  }
}
function TicketDetailComponent_Conditional_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1, "\u0E16\u0E39\u0E01\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18");
    \u0275\u0275elementEnd();
  }
}
function TicketDetailComponent_Conditional_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1, "\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27");
    \u0275\u0275elementEnd();
  }
}
function TicketDetailComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "app-status-badge", 10);
    \u0275\u0275template(3, TicketDetailComponent_Conditional_9_Conditional_3_Template, 2, 0, "span", 11)(4, TicketDetailComponent_Conditional_9_Conditional_4_Template, 2, 0, "span", 12)(5, TicketDetailComponent_Conditional_9_Conditional_5_Template, 2, 0, "span", 13);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("data-wf", ctx_r0.ticket().workflowCode || "WO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.ticket().workflowCode || "WO", " ");
    \u0275\u0275advance();
    \u0275\u0275property("status", ctx_r0.ticket().status);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ticket().approvalStatus === "pending" ? 3 : ctx_r0.ticket().approvalStatus === "rejected" ? 4 : ctx_r0.ticket().approvalStatus === "approved" ? 5 : -1);
  }
}
function TicketDetailComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function TicketDetailComponent_Conditional_11_Conditional_9_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 61);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Conditional_9_For_6_Template_img_click_0_listener() {
      const image_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openImage(image_r4.imageUrl));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const image_r4 = ctx.$implicit;
    \u0275\u0275property("src", image_r4.imageUrl, \u0275\u0275sanitizeUrl);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "h5");
    \u0275\u0275element(2, "i", 58);
    \u0275\u0275text(3, " \u0E23\u0E39\u0E1B\u0E20\u0E32\u0E1E\u0E41\u0E19\u0E1A ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 59);
    \u0275\u0275repeaterCreate(5, TicketDetailComponent_Conditional_11_Conditional_9_For_6_Template, 1, 1, "img", 60, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r0.ticket().images);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 36);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 62);
    \u0275\u0275text(1, " \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 ");
  }
}
function TicketDetailComponent_Conditional_11_For_57_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tech_r5 = ctx.$implicit;
    \u0275\u0275property("ngValue", tech_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(tech_r5.displayName);
  }
}
function TicketDetailComponent_Conditional_11_For_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r6 = ctx.$implicit;
    \u0275\u0275property("ngValue", cat_r6.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(cat_r6.name);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 44)(1, "div", 63)(2, "h4");
    \u0275\u0275element(3, "i", 64);
    \u0275\u0275text(4, " \u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34 / \u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 17)(6, "p", 65);
    \u0275\u0275text(7, "\u0E04\u0E33\u0E02\u0E2D\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19 WR (\u0E15\u0E49\u0E2D\u0E07\u0E1C\u0E48\u0E32\u0E19\u0E01\u0E32\u0E23\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34) \u0E01\u0E23\u0E38\u0E13\u0E32\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 66)(9, "button", 67);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Conditional_79_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.approveTicket());
    });
    \u0275\u0275element(10, "i", 68);
    \u0275\u0275text(11, " \u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 69)(13, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function TicketDetailComponent_Conditional_11_Conditional_79_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.rejectionReason, $event) || (ctx_r0.rejectionReason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 71);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Conditional_79_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.rejectTicket());
    });
    \u0275\u0275element(15, "i", 43);
    \u0275\u0275text(16, " \u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18 ");
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.rejectionReason);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.isSaving() || !ctx_r0.rejectionReason.trim());
  }
}
function TicketDetailComponent_Conditional_11_Conditional_80_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 75);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u0E42\u0E14\u0E22: ", ctx_r0.ticket().approvedBy.displayName, "");
  }
}
function TicketDetailComponent_Conditional_11_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "div", 72)(2, "h4");
    \u0275\u0275element(3, "i", 73);
    \u0275\u0275text(4, " \u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 17)(6, "p", 74);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, TicketDetailComponent_Conditional_11_Conditional_80_Conditional_8_Template, 2, 1, "span", 75);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.ticket().rejectionReason);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ticket().approvedBy ? 8 : -1);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_81_For_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const log_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(log_r8.reason);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_81_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "div", 79);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 80)(4, "span", 81);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, TicketDetailComponent_Conditional_11_Conditional_81_For_8_Conditional_6_Template, 2, 1, "span", 82);
    \u0275\u0275elementStart(7, "span", 83);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "thaiDate");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const log_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275attribute("data-action", log_r8.action);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", log_r8.action === "approved" ? "\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34" : "\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(log_r8.manager.displayName || "Manager");
    \u0275\u0275advance();
    \u0275\u0275conditional(log_r8.reason ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 5, log_r8.createdAt, "long"));
  }
}
function TicketDetailComponent_Conditional_11_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 16)(2, "h4");
    \u0275\u0275element(3, "i", 76);
    \u0275\u0275text(4, " \u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 17)(6, "div", 77);
    \u0275\u0275repeaterCreate(7, TicketDetailComponent_Conditional_11_Conditional_81_For_8_Template, 10, 8, "div", 78, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r0.ticket().approvalLogs);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 51);
    \u0275\u0275text(2, "\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 52);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.ticket().department.name);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-category-badge", 55);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("category", ctx_r0.ticket().category);
  }
}
function TicketDetailComponent_Conditional_11_Conditional_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1, "-");
    \u0275\u0275elementEnd();
  }
}
function TicketDetailComponent_Conditional_11_Conditional_117_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.ticket().assignee.displayName, " ");
  }
}
function TicketDetailComponent_Conditional_11_Conditional_118_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22");
    \u0275\u0275elementEnd();
  }
}
function TicketDetailComponent_Conditional_11_Conditional_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "span", 51);
    \u0275\u0275text(2, "\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 52);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "thaiDate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(5, 1, ctx_r0.ticket().closedAt, "long"));
  }
}
function TicketDetailComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 14)(2, "div", 15)(3, "div", 16)(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 17)(7, "p", 18);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, TicketDetailComponent_Conditional_11_Conditional_9_Template, 7, 0, "div", 19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 15)(11, "div", 16)(12, "h4");
    \u0275\u0275element(13, "i", 20);
    \u0275\u0275text(14, " \u0E08\u0E31\u0E14\u0E01\u0E32\u0E23 Ticket ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 17)(16, "div", 21)(17, "div", 22)(18, "label");
    \u0275\u0275text(19, "Workflow");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 23)(21, "select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function TicketDetailComponent_Conditional_11_Template_select_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.newWorkflowCode, $event) || (ctx_r0.newWorkflowCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(22, "option", 25);
    \u0275\u0275text(23, "WO - Work Order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option", 26);
    \u0275\u0275text(25, "WR - Work Request");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "button", 27);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Template_button_click_26_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.changeWorkflow());
    });
    \u0275\u0275element(27, "i", 28);
    \u0275\u0275text(28, " \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 22)(30, "label");
    \u0275\u0275text(31, "\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E16\u0E32\u0E19\u0E30");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div", 23)(33, "select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function TicketDetailComponent_Conditional_11_Template_select_ngModelChange_33_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.newStatus, $event) || (ctx_r0.newStatus = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(34, "option", 29);
    \u0275\u0275text(35, "\u0E43\u0E2B\u0E21\u0E48");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "option", 30);
    \u0275\u0275text(37, "\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "option", 31);
    \u0275\u0275text(39, "\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "option", 32);
    \u0275\u0275text(41, "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "option", 33);
    \u0275\u0275text(43, "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "option", 34);
    \u0275\u0275text(45, "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(46, "button", 35);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateStatus());
    });
    \u0275\u0275template(47, TicketDetailComponent_Conditional_11_Conditional_47_Template, 1, 0, "span", 36)(48, TicketDetailComponent_Conditional_11_Conditional_48_Template, 2, 0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(49, "div", 22)(50, "label");
    \u0275\u0275text(51, "\u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22\u0E43\u0E2B\u0E49");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "div", 23)(53, "select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function TicketDetailComponent_Conditional_11_Template_select_ngModelChange_53_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.newAssignee, $event) || (ctx_r0.newAssignee = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(54, "option", 37);
    \u0275\u0275text(55, "-- \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(56, TicketDetailComponent_Conditional_11_For_57_Template, 2, 2, "option", 37, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "button", 38);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Template_button_click_58_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.assignTicket());
    });
    \u0275\u0275element(59, "i", 39);
    \u0275\u0275text(60, " \u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22 ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(61, "div", 22)(62, "label");
    \u0275\u0275text(63, "\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "div", 23)(65, "select", 24);
    \u0275\u0275twoWayListener("ngModelChange", function TicketDetailComponent_Conditional_11_Template_select_ngModelChange_65_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.newCategory, $event) || (ctx_r0.newCategory = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(66, "option", 37);
    \u0275\u0275text(67, "-- \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(68, TicketDetailComponent_Conditional_11_For_69_Template, 2, 2, "option", 37, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "button", 40);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Template_button_click_70_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.updateCategory());
    });
    \u0275\u0275element(71, "i", 41);
    \u0275\u0275text(72, " \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(73, "div", 22)(74, "label");
    \u0275\u0275text(75, "\xA0");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "button", 42);
    \u0275\u0275listener("click", function TicketDetailComponent_Conditional_11_Template_button_click_76_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelTicket());
    });
    \u0275\u0275element(77, "i", 43);
    \u0275\u0275text(78, " \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 Ticket ");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275template(79, TicketDetailComponent_Conditional_11_Conditional_79_Template, 17, 3, "div", 44)(80, TicketDetailComponent_Conditional_11_Conditional_80_Template, 9, 2, "div", 45)(81, TicketDetailComponent_Conditional_11_Conditional_81_Template, 9, 0, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(82, "div", 46)(83, "div", 47)(84, "div", 16)(85, "h4");
    \u0275\u0275element(86, "i", 48);
    \u0275\u0275text(87, " \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(88, "div", 17)(89, "div", 49)(90, "div", 50)(91, "span", 51);
    \u0275\u0275text(92, "Workflow");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(93, "span", 52)(94, "span", 53);
    \u0275\u0275text(95);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(96, TicketDetailComponent_Conditional_11_Conditional_96_Template, 5, 1, "div", 50);
    \u0275\u0275elementStart(97, "div", 50)(98, "span", 51);
    \u0275\u0275text(99, "\u0E1C\u0E39\u0E49\u0E41\u0E08\u0E49\u0E07");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(100, "span", 52);
    \u0275\u0275text(101);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(102, "div", 50)(103, "span", 51);
    \u0275\u0275text(104, "LINE ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "span", 54);
    \u0275\u0275text(106);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(107, "div", 50)(108, "span", 51);
    \u0275\u0275text(109, "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(110, "span", 52);
    \u0275\u0275template(111, TicketDetailComponent_Conditional_11_Conditional_111_Template, 1, 1, "app-category-badge", 55)(112, TicketDetailComponent_Conditional_11_Conditional_112_Template, 2, 0, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(113, "div", 50)(114, "span", 51);
    \u0275\u0275text(115, "\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(116, "span", 52);
    \u0275\u0275template(117, TicketDetailComponent_Conditional_11_Conditional_117_Template, 1, 1)(118, TicketDetailComponent_Conditional_11_Conditional_118_Template, 2, 0, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(119, "div", 50)(120, "span", 51);
    \u0275\u0275text(121, "Priority");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(122, "span", 52)(123, "span", 57);
    \u0275\u0275text(124);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(125, "div", 50)(126, "span", 51);
    \u0275\u0275text(127, "\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "span", 52);
    \u0275\u0275text(129);
    \u0275\u0275pipe(130, "thaiDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(131, "div", 50)(132, "span", 51);
    \u0275\u0275text(133, "\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(134, "span", 52);
    \u0275\u0275text(135);
    \u0275\u0275pipe(136, "thaiDate");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(137, TicketDetailComponent_Conditional_11_Conditional_137_Template, 6, 4, "div", 50);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.ticket().subject);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.ticket().description);
    \u0275\u0275advance();
    \u0275\u0275conditional(((tmp_3_0 = ctx_r0.ticket()) == null ? null : tmp_3_0.images) && ctx_r0.ticket().images.length > 0 ? 9 : -1);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newWorkflowCode);
    \u0275\u0275advance(5);
    \u0275\u0275property("disabled", ctx_r0.isSaving() || ctx_r0.newWorkflowCode === ctx_r0.ticket().workflowCode);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newStatus);
    \u0275\u0275advance(13);
    \u0275\u0275property("disabled", ctx_r0.isSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isSaving() ? 47 : 48);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newAssignee);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.technicians());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSaving() || !ctx_r0.newAssignee);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.newCategory);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.categories());
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.isSaving() || !ctx_r0.newCategory);
    \u0275\u0275advance(6);
    \u0275\u0275property("disabled", ctx_r0.isSaving() || ctx_r0.ticket().status === "cancel");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.ticket().workflowCode === "WR" && ctx_r0.ticket().approvalStatus === "pending" ? 79 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ticket().approvalStatus === "rejected" && ctx_r0.ticket().rejectionReason ? 80 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ticket().approvalLogs && ctx_r0.ticket().approvalLogs.length > 0 ? 81 : -1);
    \u0275\u0275advance(13);
    \u0275\u0275attribute("data-wf", ctx_r0.ticket().workflowCode || "WO");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.ticket().workflowCode || "WO", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.ticket().department ? 96 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.ticket().userName);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.ticket().lineUserId || "-");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.ticket().category ? 111 : 112);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.ticket().assignee ? 117 : 118);
    \u0275\u0275advance(6);
    \u0275\u0275attribute("data-priority", ctx_r0.ticket().priority);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.ticket().priority, " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(130, 30, ctx_r0.ticket().createdAt, "long"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(136, 33, ctx_r0.ticket().updatedAt, "long"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.ticket().closedAt ? 137 : -1);
  }
}
function TicketDetailComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "i", 84);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 85);
    \u0275\u0275text(5, " \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 ");
    \u0275\u0275elementEnd()();
  }
}
var TicketDetailComponent = class _TicketDetailComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  ticketService = inject(TicketService);
  categoryService = inject(CategoryService);
  userService = inject(UserService);
  notificationService = inject(NotificationService);
  ticketId;
  ticket = signal(null);
  categories = signal([]);
  technicians = signal([]);
  isLoading = signal(true);
  isSaving = signal(false);
  newStatus = "";
  newAssignee = null;
  newCategory = null;
  newWorkflowCode = "WO";
  rejectionReason = "";
  ngOnInit() {
    this.ticketId = Number(this.route.snapshot.paramMap.get("id"));
    this.loadTicket();
    this.loadCategories();
    this.loadTechnicians();
  }
  loadTicket() {
    this.isLoading.set(true);
    this.ticketService.getTicket(this.ticketId).subscribe({
      next: (ticket) => {
        this.ticket.set(ticket);
        this.newStatus = ticket.status;
        this.newAssignee = ticket.assignedTo;
        this.newCategory = ticket.categoryId;
        this.newWorkflowCode = ticket.workflowCode || "WO";
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket");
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
  updateStatus() {
    this.isSaving.set(true);
    this.ticketService.updateStatus(this.ticketId, this.newStatus).subscribe({
      next: (updated) => {
        this.ticket.set(__spreadValues(__spreadValues({}, this.ticket()), updated));
        this.isSaving.set(false);
        this.notificationService.success("\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E44\u0E14\u0E49");
      }
    });
  }
  assignTicket() {
    if (!this.newAssignee)
      return;
    this.isSaving.set(true);
    this.ticketService.assignTicket(this.ticketId, this.newAssignee).subscribe({
      next: (updated) => {
        this.ticket.set(__spreadValues(__spreadValues({}, this.ticket()), updated));
        this.isSaving.set(false);
        this.notificationService.success("\u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22\u0E07\u0E32\u0E19\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22\u0E07\u0E32\u0E19\u0E44\u0E14\u0E49");
      }
    });
  }
  updateCategory() {
    if (!this.newCategory)
      return;
    this.isSaving.set(true);
    this.ticketService.updateTicket(this.ticketId, { categoryId: this.newCategory }).subscribe({
      next: (updated) => {
        this.ticket.set(__spreadValues(__spreadValues({}, this.ticket()), updated));
        this.isSaving.set(false);
        this.notificationService.success("\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E44\u0E14\u0E49");
      }
    });
  }
  cancelTicket() {
    if (!confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 Ticket \u0E19\u0E35\u0E49?"))
      return;
    this.isSaving.set(true);
    this.ticketService.cancelTicket(this.ticketId).subscribe({
      next: (updated) => {
        this.ticket.set(__spreadValues(__spreadValues({}, this.ticket()), updated));
        this.newStatus = "cancel";
        this.isSaving.set(false);
        this.notificationService.success("\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 Ticket \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 Ticket \u0E44\u0E14\u0E49");
      }
    });
  }
  changeWorkflow() {
    if (this.newWorkflowCode === this.ticket().workflowCode)
      return;
    if (!confirm(`\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 Workflow \u0E40\u0E1B\u0E47\u0E19 ${this.newWorkflowCode}?`))
      return;
    this.isSaving.set(true);
    this.ticketService.changeWorkflow(this.ticketId, this.newWorkflowCode).subscribe({
      next: () => {
        this.loadTicket();
        this.isSaving.set(false);
        this.notificationService.success("\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 Workflow \u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: (err) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || "\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19 Workflow \u0E44\u0E14\u0E49");
      }
    });
  }
  approveTicket() {
    if (!confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34 Ticket \u0E19\u0E35\u0E49?"))
      return;
    this.isSaving.set(true);
    this.ticketService.approveTicket(this.ticketId).subscribe({
      next: () => {
        this.loadTicket();
        this.isSaving.set(false);
        this.notificationService.success("\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: (err) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || "\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E44\u0E14\u0E49");
      }
    });
  }
  rejectTicket() {
    if (!this.rejectionReason.trim()) {
      this.notificationService.warning("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E23\u0E30\u0E1A\u0E38\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18");
      return;
    }
    if (!confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18 Ticket \u0E19\u0E35\u0E49?"))
      return;
    this.isSaving.set(true);
    this.ticketService.rejectTicket(this.ticketId, this.rejectionReason).subscribe({
      next: () => {
        this.loadTicket();
        this.rejectionReason = "";
        this.isSaving.set(false);
        this.notificationService.success("\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: (err) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || "\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18\u0E44\u0E14\u0E49");
      }
    });
  }
  getPriorityClass(priority) {
    const classMap = {
      "low": "bg-secondary",
      "medium": "bg-info",
      "high": "bg-warning text-dark",
      "urgent": "bg-danger"
    };
    return classMap[priority] || "bg-secondary";
  }
  getImageUrl(url) {
    return url.startsWith("/api") ? `http://localhost:3000${url}` : url;
  }
  openImage(url) {
    const fullUrl = url.startsWith("/api") ? `http://localhost:3000${url}` : url;
    window.open(fullUrl, "_blank");
  }
  static \u0275fac = function TicketDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TicketDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TicketDetailComponent, selectors: [["app-ticket-detail"]], decls: 13, vars: 3, consts: [[1, "page-container"], [1, "page-header"], [1, "header-left"], ["routerLink", "/admin/tickets", 1, "back-btn"], [1, "bi", "bi-arrow-left"], [1, "header-info"], [1, "header-title-row"], [1, "detail-grid"], [1, "not-found"], [1, "wf-badge-lg"], [3, "status"], [1, "approval-pending-badge"], [1, "approval-rejected-badge"], [1, "approval-approved-badge"], [1, "main-section"], [1, "content-card"], [1, "card-header"], [1, "card-body"], [1, "ticket-description"], [1, "images-section"], [1, "bi", "bi-gear", "me-2"], [1, "actions-grid"], [1, "action-item"], [1, "action-input"], [3, "ngModelChange", "ngModel"], ["value", "WO"], ["value", "WR"], [1, "btn-action", "btn-warning", 3, "click", "disabled"], [1, "bi", "bi-arrow-repeat", "me-1"], ["value", "new"], ["value", "pending_approval"], ["value", "approved"], ["value", "in_progress"], ["value", "done"], ["value", "cancel"], [1, "btn-action", "btn-primary", 3, "click", "disabled"], [1, "spinner-border", "spinner-border-sm"], [3, "ngValue"], [1, "btn-action", "btn-success", 3, "click", "disabled"], [1, "bi", "bi-person-check", "me-1"], [1, "btn-action", "btn-info", 3, "click", "disabled"], [1, "bi", "bi-tag", "me-1"], [1, "btn-cancel-ticket", 3, "click", "disabled"], [1, "bi", "bi-x-circle", "me-1"], [1, "content-card", "approval-card"], [1, "content-card", "rejection-card"], [1, "sidebar-section"], [1, "info-card"], [1, "bi", "bi-info-circle", "me-2"], [1, "info-list"], [1, "info-item"], [1, "info-label"], [1, "info-value"], [1, "wf-badge-sm"], [1, "info-value", "code"], [3, "category"], [1, "text-muted"], [1, "priority-badge"], [1, "bi", "bi-images", "me-2"], [1, "images-grid"], [3, "src"], [3, "click", "src"], [1, "bi", "bi-check-lg", "me-1"], [1, "card-header", "approval-header"], [1, "bi", "bi-shield-check", "me-2"], [1, "approval-desc"], [1, "approval-actions"], [1, "btn-approve", 3, "click", "disabled"], [1, "bi", "bi-check-circle", "me-1"], [1, "reject-section"], ["type", "text", "placeholder", "\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18...", 1, "reject-input", 3, "ngModelChange", "ngModel"], [1, "btn-reject", 3, "click", "disabled"], [1, "card-header", "rejection-header"], [1, "bi", "bi-exclamation-triangle", "me-2"], [1, "rejection-reason"], [1, "rejected-by"], [1, "bi", "bi-clock-history", "me-2"], [1, "approval-log-list"], [1, "approval-log-item"], [1, "log-action"], [1, "log-details"], [1, "log-manager"], [1, "log-reason"], [1, "log-date"], [1, "bi", "bi-exclamation-circle"], ["routerLink", "/admin/tickets", 1, "btn-back-list"]], template: function TicketDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "a", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "h1");
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, TicketDetailComponent_Conditional_9_Template, 6, 4);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(10, TicketDetailComponent_Conditional_10_Template, 1, 0, "app-loading-spinner")(11, TicketDetailComponent_Conditional_11_Template, 138, 36, "div", 7)(12, TicketDetailComponent_Conditional_12_Template, 6, 0, "div", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(((tmp_0_0 = ctx.ticket()) == null ? null : tmp_0_0.ticketNo) || "Ticket #" + ctx.ticketId);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.ticket() ? 9 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 10 : ctx.ticket() ? 11 : 12);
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
    StatusBadgeComponent,
    CategoryBadgeComponent,
    LoadingSpinnerComponent,
    ThaiDatePipe
  ], styles: ['\n\n.page-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.back-btn[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #64748b;\n  text-decoration: none;\n  transition: all 0.2s;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: #f1f5f9;\n  color: #4f46e5;\n}\n.header-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.header-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.header-info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n}\n.wf-badge-lg[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  letter-spacing: 0.5px;\n}\n.wf-badge-lg[data-wf=WO][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.15);\n  color: #4f46e5;\n}\n.wf-badge-lg[data-wf=WR][_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n.wf-badge-sm[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n}\n.wf-badge-sm[data-wf=WO][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.15);\n  color: #4f46e5;\n}\n.wf-badge-sm[data-wf=WR][_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n.approval-pending-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n  font-weight: 500;\n}\n.approval-rejected-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  background: rgba(239, 68, 68, 0.15);\n  color: #dc2626;\n  font-weight: 500;\n}\n.approval-approved-badge[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  background: rgba(16, 185, 129, 0.15);\n  color: #059669;\n  font-weight: 500;\n}\n.detail-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 1.5rem;\n}\n.content-card[_ngcontent-%COMP%], \n.info-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.content-card[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.card-header[_ngcontent-%COMP%] {\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 500;\n}\n.card-header[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.ticket-description[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n  line-height: 1.7;\n  color: #475569;\n}\n.images-section[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #e2e8f0;\n}\n.images-section[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 500;\n  margin-bottom: 1rem;\n  color: #64748b;\n}\n.images-grid[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.images-grid[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 120px;\n  height: 120px;\n  object-fit: cover;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: transform 0.2s;\n}\n.images-grid[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: scale(1.05);\n}\n.actions-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.action-item[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.action-input[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.action-input[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.btn-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1rem;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n}\n.btn-success[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n}\n.btn-info[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #06b6d4,\n      #0891b2);\n  color: #fff;\n}\n.btn-warning[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n  color: #fff;\n}\n.btn-action[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.btn-cancel-ticket[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444,\n      #dc2626);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-cancel-ticket[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n}\n.approval-card[_ngcontent-%COMP%] {\n  border: 2px solid #f59e0b;\n}\n.approval-header[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1) !important;\n}\n.approval-desc[_ngcontent-%COMP%] {\n  color: #64748b;\n  margin-bottom: 1rem;\n}\n.approval-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.btn-approve[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.75rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  font-size: 1rem;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-approve[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);\n}\n.btn-approve[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.reject-section[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.reject-input[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.btn-reject[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444,\n      #dc2626);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.btn-reject[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.rejection-card[_ngcontent-%COMP%] {\n  border: 2px solid #ef4444;\n}\n.rejection-header[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1) !important;\n}\n.rejection-reason[_ngcontent-%COMP%] {\n  color: #dc2626;\n  font-weight: 500;\n  margin-bottom: 0.5rem;\n}\n.rejected-by[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.approval-log-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.approval-log-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  padding: 0.75rem;\n  background: #f8fafc;\n  border-radius: 8px;\n}\n.log-action[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.2rem 0.6rem;\n  border-radius: 4px;\n  white-space: nowrap;\n}\n.log-action[data-action=approved][_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  color: #059669;\n}\n.log-action[data-action=rejected][_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #dc2626;\n}\n.log-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.log-manager[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.log-reason[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.log-date[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.info-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.info-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 0.75rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.info-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n  padding-bottom: 0;\n}\n.info-label[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.info-value[_ngcontent-%COMP%] {\n  font-weight: 500;\n  text-align: right;\n}\n.info-value.code[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.8rem;\n  background: #f1f5f9;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-weight: 400;\n}\n.priority-badge[_ngcontent-%COMP%] {\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  font-size: 0.8rem;\n  text-transform: capitalize;\n}\n.priority-badge[data-priority=low][_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #059669;\n}\n.priority-badge[data-priority=medium][_ngcontent-%COMP%] {\n  background: rgba(6, 182, 212, 0.1);\n  color: #0891b2;\n}\n.priority-badge[data-priority=high][_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.priority-badge[data-priority=urgent][_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #dc2626;\n}\n.not-found[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #64748b;\n}\n.not-found[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 4rem;\n  color: #f59e0b;\n  margin-bottom: 1rem;\n}\n.btn-back-list[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-top: 1rem;\n  padding: 0.5rem 1.5rem;\n  background: #4f46e5;\n  color: #fff;\n  border-radius: 8px;\n  text-decoration: none;\n}\n@media (max-width: 1024px) {\n  .detail-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .actions-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .page-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .header-info[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 1.25rem;\n  }\n  .action-input[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .btn-action[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=ticket-detail.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TicketDetailComponent, [{
    type: Component,
    args: [{ selector: "app-ticket-detail", standalone: true, imports: [
      RouterLink,
      FormsModule,
      StatusBadgeComponent,
      CategoryBadgeComponent,
      LoadingSpinnerComponent,
      ThaiDatePipe
    ], template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <a routerLink="/admin/tickets" class="back-btn">
            <i class="bi bi-arrow-left"></i>
          </a>
          <div class="header-info">
            <div class="header-title-row">
              <h1>{{ ticket()?.ticketNo || 'Ticket #' + ticketId }}</h1>
              @if (ticket()) {
                <span class="wf-badge-lg" [attr.data-wf]="ticket()!.workflowCode || 'WO'">
                  {{ ticket()!.workflowCode || 'WO' }}
                </span>
                <app-status-badge [status]="ticket()!.status"></app-status-badge>
                @if (ticket()!.approvalStatus === 'pending') {
                  <span class="approval-pending-badge">\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34</span>
                } @else if (ticket()!.approvalStatus === 'rejected') {
                  <span class="approval-rejected-badge">\u0E16\u0E39\u0E01\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18</span>
                } @else if (ticket()!.approvalStatus === 'approved') {
                  <span class="approval-approved-badge">\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27</span>
                }
              }
            </div>
          </div>
        </div>
      </div>

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else if (ticket()) {
        <div class="detail-grid">
          <!-- Main Content -->
          <div class="main-section">
            <!-- Ticket Info Card -->
            <div class="content-card">
              <div class="card-header">
                <h3>{{ ticket()!.subject }}</h3>
              </div>
              <div class="card-body">
                <p class="ticket-description">{{ ticket()!.description }}</p>
                
                @if (ticket()?.images && ticket()!.images!.length > 0) {
                  <div class="images-section">
                    <h5>
                      <i class="bi bi-images me-2"></i>
                      \u0E23\u0E39\u0E1B\u0E20\u0E32\u0E1E\u0E41\u0E19\u0E1A
                    </h5>
                    <div class="images-grid">
                      @for (image of ticket()!.images!; track image.id) {
                        <img 
                          [src]="image.imageUrl" 
                          (click)="openImage(image.imageUrl)"
                        >
                      }
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- Actions Card -->
            <div class="content-card">
              <div class="card-header">
                <h4>
                  <i class="bi bi-gear me-2"></i>
                  \u0E08\u0E31\u0E14\u0E01\u0E32\u0E23 Ticket
                </h4>
              </div>
              <div class="card-body">
                <div class="actions-grid">
                  <!-- Workflow Switch (Admin only) -->
                  <div class="action-item">
                    <label>Workflow</label>
                    <div class="action-input">
                      <select [(ngModel)]="newWorkflowCode">
                        <option value="WO">WO - Work Order</option>
                        <option value="WR">WR - Work Request</option>
                      </select>
                      <button 
                        class="btn-action btn-warning"
                        (click)="changeWorkflow()"
                        [disabled]="isSaving() || newWorkflowCode === ticket()!.workflowCode"
                      >
                        <i class="bi bi-arrow-repeat me-1"></i>
                        \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19
                      </button>
                    </div>
                  </div>
                  <!-- Status Update -->
                  <div class="action-item">
                    <label>\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E16\u0E32\u0E19\u0E30</label>
                    <div class="action-input">
                      <select [(ngModel)]="newStatus">
                        <option value="new">\u0E43\u0E2B\u0E21\u0E48</option>
                        <option value="pending_approval">\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34</option>
                        <option value="approved">\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27</option>
                        <option value="in_progress">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23</option>
                        <option value="done">\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19</option>
                        <option value="cancel">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</option>
                      </select>
                      <button 
                        class="btn-action btn-primary"
                        (click)="updateStatus()"
                        [disabled]="isSaving()"
                      >
                        @if (isSaving()) {
                          <span class="spinner-border spinner-border-sm"></span>
                        } @else {
                          <i class="bi bi-check-lg me-1"></i>
                          \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01
                        }
                      </button>
                    </div>
                  </div>

                  <!-- Assign -->
                  <div class="action-item">
                    <label>\u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22\u0E43\u0E2B\u0E49</label>
                    <div class="action-input">
                      <select [(ngModel)]="newAssignee">
                        <option [ngValue]="null">-- \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A --</option>
                        @for (tech of technicians(); track tech.id) {
                          <option [ngValue]="tech.id">{{ tech.displayName }}</option>
                        }
                      </select>
                      <button 
                        class="btn-action btn-success"
                        (click)="assignTicket()"
                        [disabled]="isSaving() || !newAssignee"
                      >
                        <i class="bi bi-person-check me-1"></i>
                        \u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22
                      </button>
                    </div>
                  </div>

                  <!-- Category Update -->
                  <div class="action-item">
                    <label>\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</label>
                    <div class="action-input">
                      <select [(ngModel)]="newCategory">
                        <option [ngValue]="null">-- \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 --</option>
                        @for (cat of categories(); track cat.id) {
                          <option [ngValue]="cat.id">{{ cat.name }}</option>
                        }
                      </select>
                      <button 
                        class="btn-action btn-info"
                        (click)="updateCategory()"
                        [disabled]="isSaving() || !newCategory"
                      >
                        <i class="bi bi-tag me-1"></i>
                        \u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19
                      </button>
                    </div>
                  </div>

                  <!-- Cancel -->
                  <div class="action-item">
                    <label>&nbsp;</label>
                    <button 
                      class="btn-cancel-ticket"
                      (click)="cancelTicket()"
                      [disabled]="isSaving() || ticket()!.status === 'cancel'"
                    >
                      <i class="bi bi-x-circle me-1"></i>
                      \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 Ticket
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Manager Approval Card (for WR pending approval) -->
            @if (ticket()!.workflowCode === 'WR' && ticket()!.approvalStatus === 'pending') {
              <div class="content-card approval-card">
                <div class="card-header approval-header">
                  <h4>
                    <i class="bi bi-shield-check me-2"></i>
                    \u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34 / \u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18
                  </h4>
                </div>
                <div class="card-body">
                  <p class="approval-desc">\u0E04\u0E33\u0E02\u0E2D\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E47\u0E19 WR (\u0E15\u0E49\u0E2D\u0E07\u0E1C\u0E48\u0E32\u0E19\u0E01\u0E32\u0E23\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34) \u0E01\u0E23\u0E38\u0E13\u0E32\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23</p>
                  <div class="approval-actions">
                    <button 
                      class="btn-approve"
                      (click)="approveTicket()"
                      [disabled]="isSaving()"
                    >
                      <i class="bi bi-check-circle me-1"></i>
                      \u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34
                    </button>
                    <div class="reject-section">
                      <input 
                        type="text" 
                        [(ngModel)]="rejectionReason" 
                        placeholder="\u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18..."
                        class="reject-input"
                      >
                      <button 
                        class="btn-reject"
                        (click)="rejectTicket()"
                        [disabled]="isSaving() || !rejectionReason.trim()"
                      >
                        <i class="bi bi-x-circle me-1"></i>
                        \u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            }

            <!-- Rejection Info -->
            @if (ticket()!.approvalStatus === 'rejected' && ticket()!.rejectionReason) {
              <div class="content-card rejection-card">
                <div class="card-header rejection-header">
                  <h4>
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    \u0E40\u0E2B\u0E15\u0E38\u0E1C\u0E25\u0E17\u0E35\u0E48\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18
                  </h4>
                </div>
                <div class="card-body">
                  <p class="rejection-reason">{{ ticket()!.rejectionReason }}</p>
                  @if (ticket()!.approvedBy) {
                    <span class="rejected-by">\u0E42\u0E14\u0E22: {{ ticket()!.approvedBy!.displayName }}</span>
                  }
                </div>
              </div>
            }

            <!-- Approval Logs -->
            @if (ticket()!.approvalLogs && ticket()!.approvalLogs!.length > 0) {
              <div class="content-card">
                <div class="card-header">
                  <h4>
                    <i class="bi bi-clock-history me-2"></i>
                    \u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E01\u0E32\u0E23\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34
                  </h4>
                </div>
                <div class="card-body">
                  <div class="approval-log-list">
                    @for (log of ticket()!.approvalLogs!; track log.id) {
                      <div class="approval-log-item">
                        <div class="log-action" [attr.data-action]="log.action">
                          {{ log.action === 'approved' ? '\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34' : '\u0E1B\u0E0F\u0E34\u0E40\u0E2A\u0E18' }}
                        </div>
                        <div class="log-details">
                          <span class="log-manager">{{ log.manager.displayName || 'Manager' }}</span>
                          @if (log.reason) {
                            <span class="log-reason">{{ log.reason }}</span>
                          }
                          <span class="log-date">{{ log.createdAt | thaiDate:'long' }}</span>
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            }
          </div>
          <div class="sidebar-section">
            <div class="info-card">
              <div class="card-header">
                <h4>
                  <i class="bi bi-info-circle me-2"></i>
                  \u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket
                </h4>
              </div>
              <div class="card-body">
                <div class="info-list">
                  <div class="info-item">
                    <span class="info-label">Workflow</span>
                    <span class="info-value">
                      <span class="wf-badge-sm" [attr.data-wf]="ticket()!.workflowCode || 'WO'">
                        {{ ticket()!.workflowCode || 'WO' }}
                      </span>
                    </span>
                  </div>
                  @if (ticket()!.department) {
                    <div class="info-item">
                      <span class="info-label">\u0E41\u0E1C\u0E19\u0E01</span>
                      <span class="info-value">{{ ticket()!.department!.name }}</span>
                    </div>
                  }
                  <div class="info-item">
                    <span class="info-label">\u0E1C\u0E39\u0E49\u0E41\u0E08\u0E49\u0E07</span>
                    <span class="info-value">{{ ticket()!.userName }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">LINE ID</span>
                    <span class="info-value code">{{ ticket()!.lineUserId || '-' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</span>
                    <span class="info-value">
                      @if (ticket()!.category) {
                        <app-category-badge [category]="ticket()!.category!"></app-category-badge>
                      } @else {
                        <span class="text-muted">-</span>
                      }
                    </span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A\u0E1C\u0E34\u0E14\u0E0A\u0E2D\u0E1A</span>
                    <span class="info-value">
                      @if (ticket()!.assignee) {
                        {{ ticket()!.assignee!.displayName }}
                      } @else {
                        <span class="text-muted">\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E2D\u0E1A\u0E2B\u0E21\u0E32\u0E22</span>
                      }
                    </span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Priority</span>
                    <span class="info-value">
                      <span class="priority-badge" [attr.data-priority]="ticket()!.priority">
                        {{ ticket()!.priority }}
                      </span>
                    </span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48\u0E41\u0E08\u0E49\u0E07</span>
                    <span class="info-value">{{ ticket()!.createdAt | thaiDate:'long' }}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14</span>
                    <span class="info-value">{{ ticket()!.updatedAt | thaiDate:'long' }}</span>
                  </div>
                  @if (ticket()!.closedAt) {
                    <div class="info-item">
                      <span class="info-label">\u0E1B\u0E34\u0E14\u0E07\u0E32\u0E19</span>
                      <span class="info-value">{{ ticket()!.closedAt | thaiDate:'long' }}</span>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      } @else {
        <div class="not-found">
          <i class="bi bi-exclamation-circle"></i>
          <p>\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 Ticket</p>
          <a routerLink="/admin/tickets" class="btn-back-list">
            \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23
          </a>
        </div>
      }
    </div>
  `, styles: ['/* angular:styles/component:scss;10a324eeacb5c7e30f725092699946bd4211c3047e718a4fd6a40c5b181465ff;E:/program/New folder/ticket-system/frontend/src/app/features/admin/ticket-detail/ticket-detail.component.ts */\n.page-container {\n  padding: 1.5rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.back-btn {\n  width: 42px;\n  height: 42px;\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #64748b;\n  text-decoration: none;\n  transition: all 0.2s;\n}\n.back-btn:hover {\n  background: #f1f5f9;\n  color: #4f46e5;\n}\n.header-info {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.header-title-row {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.header-info h1 {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n}\n.wf-badge-lg {\n  font-size: 0.8rem;\n  font-weight: 700;\n  padding: 0.25rem 0.75rem;\n  border-radius: 6px;\n  letter-spacing: 0.5px;\n}\n.wf-badge-lg[data-wf=WO] {\n  background: rgba(79, 70, 229, 0.15);\n  color: #4f46e5;\n}\n.wf-badge-lg[data-wf=WR] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n.wf-badge-sm {\n  font-size: 0.7rem;\n  font-weight: 700;\n  padding: 0.15rem 0.5rem;\n  border-radius: 4px;\n}\n.wf-badge-sm[data-wf=WO] {\n  background: rgba(79, 70, 229, 0.15);\n  color: #4f46e5;\n}\n.wf-badge-sm[data-wf=WR] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n.approval-pending-badge {\n  font-size: 0.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n  font-weight: 500;\n}\n.approval-rejected-badge {\n  font-size: 0.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  background: rgba(239, 68, 68, 0.15);\n  color: #dc2626;\n  font-weight: 500;\n}\n.approval-approved-badge {\n  font-size: 0.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  background: rgba(16, 185, 129, 0.15);\n  color: #059669;\n  font-weight: 500;\n}\n.detail-grid {\n  display: grid;\n  grid-template-columns: 1fr 340px;\n  gap: 1.5rem;\n}\n.content-card,\n.info-card {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.content-card {\n  margin-bottom: 1.5rem;\n}\n.card-header {\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.card-header h3 {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 500;\n}\n.card-header h4 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n}\n.card-body {\n  padding: 1.25rem;\n}\n.ticket-description {\n  white-space: pre-wrap;\n  line-height: 1.7;\n  color: #475569;\n}\n.images-section {\n  margin-top: 1.5rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #e2e8f0;\n}\n.images-section h5 {\n  font-size: 0.9rem;\n  font-weight: 500;\n  margin-bottom: 1rem;\n  color: #64748b;\n}\n.images-grid {\n  display: flex;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n.images-grid img {\n  width: 120px;\n  height: 120px;\n  object-fit: cover;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: transform 0.2s;\n}\n.images-grid img:hover {\n  transform: scale(1.05);\n}\n.actions-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n.action-item label {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.action-input {\n  display: flex;\n  gap: 0.5rem;\n}\n.action-input select {\n  flex: 1;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.btn-action {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1rem;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.btn-primary {\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n}\n.btn-success {\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n}\n.btn-info {\n  background:\n    linear-gradient(\n      135deg,\n      #06b6d4,\n      #0891b2);\n  color: #fff;\n}\n.btn-warning {\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n  color: #fff;\n}\n.btn-action:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.btn-cancel-ticket {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444,\n      #dc2626);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-cancel-ticket:disabled {\n  opacity: 0.6;\n}\n.approval-card {\n  border: 2px solid #f59e0b;\n}\n.approval-header {\n  background: rgba(245, 158, 11, 0.1) !important;\n}\n.approval-desc {\n  color: #64748b;\n  margin-bottom: 1rem;\n}\n.approval-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.btn-approve {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.75rem 1.5rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  font-size: 1rem;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-approve:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);\n}\n.btn-approve:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.reject-section {\n  display: flex;\n  gap: 0.5rem;\n}\n.reject-input {\n  flex: 1;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.btn-reject {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444,\n      #dc2626);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.btn-reject:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.rejection-card {\n  border: 2px solid #ef4444;\n}\n.rejection-header {\n  background: rgba(239, 68, 68, 0.1) !important;\n}\n.rejection-reason {\n  color: #dc2626;\n  font-weight: 500;\n  margin-bottom: 0.5rem;\n}\n.rejected-by {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.approval-log-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n.approval-log-item {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.75rem;\n  padding: 0.75rem;\n  background: #f8fafc;\n  border-radius: 8px;\n}\n.log-action {\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.2rem 0.6rem;\n  border-radius: 4px;\n  white-space: nowrap;\n}\n.log-action[data-action=approved] {\n  background: rgba(16, 185, 129, 0.15);\n  color: #059669;\n}\n.log-action[data-action=rejected] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #dc2626;\n}\n.log-details {\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n}\n.log-manager {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.log-reason {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.log-date {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.info-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.info-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 0.75rem;\n  border-bottom: 1px solid #f1f5f9;\n}\n.info-item:last-child {\n  border-bottom: none;\n  padding-bottom: 0;\n}\n.info-label {\n  font-size: 0.85rem;\n  color: #64748b;\n}\n.info-value {\n  font-weight: 500;\n  text-align: right;\n}\n.info-value.code {\n  font-family: monospace;\n  font-size: 0.8rem;\n  background: #f1f5f9;\n  padding: 0.25rem 0.5rem;\n  border-radius: 4px;\n}\n.text-muted {\n  color: #94a3b8;\n  font-weight: 400;\n}\n.priority-badge {\n  padding: 0.25rem 0.75rem;\n  border-radius: 50px;\n  font-size: 0.8rem;\n  text-transform: capitalize;\n}\n.priority-badge[data-priority=low] {\n  background: rgba(16, 185, 129, 0.1);\n  color: #059669;\n}\n.priority-badge[data-priority=medium] {\n  background: rgba(6, 182, 212, 0.1);\n  color: #0891b2;\n}\n.priority-badge[data-priority=high] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.priority-badge[data-priority=urgent] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #dc2626;\n}\n.not-found {\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #64748b;\n}\n.not-found i {\n  font-size: 4rem;\n  color: #f59e0b;\n  margin-bottom: 1rem;\n}\n.btn-back-list {\n  display: inline-block;\n  margin-top: 1rem;\n  padding: 0.5rem 1.5rem;\n  background: #4f46e5;\n  color: #fff;\n  border-radius: 8px;\n  text-decoration: none;\n}\n@media (max-width: 1024px) {\n  .detail-grid {\n    grid-template-columns: 1fr;\n  }\n  .actions-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .page-container {\n    padding: 1rem;\n  }\n  .header-info h1 {\n    font-size: 1.25rem;\n  }\n  .action-input {\n    flex-direction: column;\n  }\n  .btn-action {\n    justify-content: center;\n  }\n}\n/*# sourceMappingURL=ticket-detail.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TicketDetailComponent, { className: "TicketDetailComponent", filePath: "src/app/features/admin/ticket-detail/ticket-detail.component.ts", lineNumber: 914 });
})();
export {
  TicketDetailComponent
};
//# sourceMappingURL=chunk-RIF7HTVQ.js.map
