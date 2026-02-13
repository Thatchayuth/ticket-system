import {
  UserService
} from "./chunk-R76K4DD5.js";
import {
  DepartmentService
} from "./chunk-N6N6UF7A.js";
import {
  LoadingSpinnerComponent
} from "./chunk-UYG4XZ35.js";
import {
  CheckboxControlValueAccessor,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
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

// src/app/features/admin/user-list/user-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function UserListComponent_Conditional_14_For_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r3 = ctx.$implicit;
    \u0275\u0275property("ngValue", dept_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dept_r3.name);
  }
}
function UserListComponent_Conditional_14_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 27);
  }
}
function UserListComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 9)(2, "h3");
    \u0275\u0275element(3, "i", 10);
    \u0275\u0275text(4, " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E43\u0E2B\u0E21\u0E48 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 11);
    \u0275\u0275listener("click", function UserListComponent_Conditional_14_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelAdd());
    });
    \u0275\u0275element(6, "i", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 13)(8, "div", 14)(9, "div", 15)(10, "label");
    \u0275\u0275text(11, "\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_14_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newUser.displayName, $event) || (ctx_r1.newUser.displayName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 15)(14, "label");
    \u0275\u0275text(15, "\u0E2D\u0E35\u0E40\u0E21\u0E25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_14_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newUser.email, $event) || (ctx_r1.newUser.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 15)(18, "label");
    \u0275\u0275text(19, "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 18);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_14_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newUser.password, $event) || (ctx_r1.newUser.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 15)(22, "label");
    \u0275\u0275text(23, "\u0E1A\u0E17\u0E1A\u0E32\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "select", 19);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_14_Template_select_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newUser.role, $event) || (ctx_r1.newUser.role = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(25, "option", 20);
    \u0275\u0275text(26, "\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E30\u0E1A\u0E1A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "option", 21);
    \u0275\u0275text(28, "\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32/\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "option", 22);
    \u0275\u0275text(30, "\u0E0A\u0E48\u0E32\u0E07\u0E40\u0E17\u0E04\u0E19\u0E34\u0E04");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "option", 23);
    \u0275\u0275text(32, "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 15)(34, "label");
    \u0275\u0275text(35, "\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "select", 19);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_14_Template_select_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newUser.departmentId, $event) || (ctx_r1.newUser.departmentId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(37, "option", 24);
    \u0275\u0275text(38, "-- \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(39, UserListComponent_Conditional_14_For_40_Template, 2, 2, "option", 24, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 25)(42, "button", 26);
    \u0275\u0275listener("click", function UserListComponent_Conditional_14_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addUser());
    });
    \u0275\u0275template(43, UserListComponent_Conditional_14_Conditional_43_Template, 1, 0, "span", 27);
    \u0275\u0275element(44, "i", 28);
    \u0275\u0275text(45, " \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 29);
    \u0275\u0275listener("click", function UserListComponent_Conditional_14_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelAdd());
    });
    \u0275\u0275text(47, " \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newUser.displayName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newUser.email);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newUser.password);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newUser.role);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newUser.departmentId);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.departments());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isSaving() ? 43 : -1);
  }
}
function UserListComponent_Conditional_15_For_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r5 = ctx.$implicit;
    \u0275\u0275property("ngValue", dept_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(dept_r5.name);
  }
}
function UserListComponent_Conditional_15_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 27);
  }
}
function UserListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275listener("click", function UserListComponent_Conditional_15_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEditModal());
    });
    \u0275\u0275elementStart(1, "div", 31);
    \u0275\u0275listener("click", function UserListComponent_Conditional_15_Template_div_click_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 32)(3, "h3");
    \u0275\u0275element(4, "i", 33);
    \u0275\u0275text(5, " \u0E41\u0E01\u0E49\u0E44\u0E02\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 11);
    \u0275\u0275listener("click", function UserListComponent_Conditional_15_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEditModal());
    });
    \u0275\u0275element(7, "i", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 34)(9, "div", 15)(10, "label");
    \u0275\u0275text(11, "\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_15_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editingUser.displayName, $event) || (ctx_r1.editingUser.displayName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 15)(14, "label");
    \u0275\u0275text(15, "\u0E2D\u0E35\u0E40\u0E21\u0E25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_15_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editingUser.email, $event) || (ctx_r1.editingUser.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 15)(18, "label");
    \u0275\u0275text(19, "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E43\u0E2B\u0E21\u0E48 (\u0E40\u0E27\u0E49\u0E19\u0E27\u0E48\u0E32\u0E07\u0E16\u0E49\u0E32\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 18);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_15_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editingUser.password, $event) || (ctx_r1.editingUser.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 15)(22, "label");
    \u0275\u0275text(23, "\u0E1A\u0E17\u0E1A\u0E32\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "select", 19);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_15_Template_select_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editingUser.role, $event) || (ctx_r1.editingUser.role = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(25, "option", 20);
    \u0275\u0275text(26, "\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E30\u0E1A\u0E1A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "option", 21);
    \u0275\u0275text(28, "\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32/\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "option", 22);
    \u0275\u0275text(30, "\u0E0A\u0E48\u0E32\u0E07\u0E40\u0E17\u0E04\u0E19\u0E34\u0E04");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "option", 23);
    \u0275\u0275text(32, "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 15)(34, "label");
    \u0275\u0275text(35, "\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "select", 19);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_15_Template_select_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editingUser.departmentId, $event) || (ctx_r1.editingUser.departmentId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(37, "option", 24);
    \u0275\u0275text(38, "-- \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(39, UserListComponent_Conditional_15_For_40_Template, 2, 2, "option", 24, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "div", 15)(42, "label");
    \u0275\u0275text(43, "\u0E2A\u0E16\u0E32\u0E19\u0E30");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 35)(45, "label", 36)(46, "input", 37);
    \u0275\u0275twoWayListener("ngModelChange", function UserListComponent_Conditional_15_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.editingUser.isActive, $event) || (ctx_r1.editingUser.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(47, "span", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "span", 39);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(50, "div", 40)(51, "button", 26);
    \u0275\u0275listener("click", function UserListComponent_Conditional_15_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveEditUser());
    });
    \u0275\u0275template(52, UserListComponent_Conditional_15_Conditional_52_Template, 1, 0, "span", 27);
    \u0275\u0275element(53, "i", 28);
    \u0275\u0275text(54, " \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "button", 29);
    \u0275\u0275listener("click", function UserListComponent_Conditional_15_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeEditModal());
    });
    \u0275\u0275text(56, " \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingUser.displayName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingUser.email);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingUser.password);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingUser.role);
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingUser.departmentId);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.departments());
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingUser.isActive);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.editingUser.isActive ? "\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19" : "\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isSaving() ? 52 : -1);
  }
}
function UserListComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function UserListComponent_Conditional_17_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 48);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "div", 49)(6, "div", 50);
    \u0275\u0275element(7, "i", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 52);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "td")(11, "span", 53);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "span", 54);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "span", 55);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "td")(20, "div", 56)(21, "button", 57);
    \u0275\u0275listener("click", function UserListComponent_Conditional_17_For_18_Template_button_click_21_listener() {
      const user_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editUser(user_r7));
    });
    \u0275\u0275element(22, "i", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 59);
    \u0275\u0275listener("click", function UserListComponent_Conditional_17_For_18_Template_button_click_23_listener() {
      const user_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteUser(user_r7.id));
    });
    \u0275\u0275element(24, "i", 60);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const user_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r7.id);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(user_r7.displayName);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(user_r7.email);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((user_r7.department == null ? null : user_r7.department.name) || "-");
    \u0275\u0275advance(2);
    \u0275\u0275attribute("data-role", user_r7.role);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRoleName(user_r7.role), " ");
  }
}
function UserListComponent_Conditional_17_ForEmpty_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 61);
    \u0275\u0275element(2, "i", 62);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
    \u0275\u0275elementEnd()()();
  }
}
function UserListComponent_Conditional_17_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 63)(2, "div", 64);
    \u0275\u0275element(3, "i", 51);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 65)(5, "h4");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 53);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 55);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 66)(12, "button", 57);
    \u0275\u0275listener("click", function UserListComponent_Conditional_17_For_22_Template_button_click_12_listener() {
      const user_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.editUser(user_r9));
    });
    \u0275\u0275element(13, "i", 67);
    \u0275\u0275text(14, " \u0E41\u0E01\u0E49\u0E44\u0E02 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 59);
    \u0275\u0275listener("click", function UserListComponent_Conditional_17_For_22_Template_button_click_15_listener() {
      const user_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteUser(user_r9.id));
    });
    \u0275\u0275element(16, "i", 68);
    \u0275\u0275text(17, " \u0E25\u0E1A ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const user_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(user_r9.displayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(user_r9.email);
    \u0275\u0275advance();
    \u0275\u0275attribute("data-role", user_r9.role);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getRoleName(user_r9.role), " ");
  }
}
function UserListComponent_Conditional_17_ForEmpty_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47);
    \u0275\u0275element(1, "i", 62);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
    \u0275\u0275elementEnd()();
  }
}
function UserListComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41)(1, "table")(2, "thead")(3, "tr")(4, "th", 42);
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "\u0E2D\u0E35\u0E40\u0E21\u0E25");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 43);
    \u0275\u0275text(11, "\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 44);
    \u0275\u0275text(13, "\u0E1A\u0E17\u0E1A\u0E32\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 43);
    \u0275\u0275text(15, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, UserListComponent_Conditional_17_For_18_Template, 25, 6, "tr", null, _forTrack0, false, UserListComponent_Conditional_17_ForEmpty_19_Template, 5, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 45);
    \u0275\u0275repeaterCreate(21, UserListComponent_Conditional_17_For_22_Template, 18, 4, "div", 46, _forTrack0, false, UserListComponent_Conditional_17_ForEmpty_23_Template, 4, 0, "div", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(ctx_r1.users());
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.users());
  }
}
var UserListComponent = class _UserListComponent {
  userService = inject(UserService);
  departmentService = inject(DepartmentService);
  notificationService = inject(NotificationService);
  users = signal([]);
  departments = signal([]);
  isLoading = signal(true);
  isSaving = signal(false);
  showAddForm = false;
  newUser = { displayName: "", email: "", password: "", role: "technician" };
  // Edit modal
  showEditModal = signal(false);
  editingUser = {
    id: 0,
    displayName: "",
    email: "",
    password: "",
    role: "user",
    isActive: true
  };
  ngOnInit() {
    this.loadUsers();
    this.loadDepartments();
  }
  loadDepartments() {
    this.departmentService.getAll().subscribe({
      next: (depts) => this.departments.set(depts)
    });
  }
  loadUsers() {
    this.isLoading.set(true);
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E14\u0E49");
      }
    });
  }
  addUser() {
    if (!this.newUser.displayName || !this.newUser.email || !this.newUser.password) {
      this.notificationService.warning("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A");
      return;
    }
    this.isSaving.set(true);
    this.userService.createUser(this.newUser).subscribe({
      next: (user) => {
        this.users.update((users) => [...users, user]);
        this.cancelAdd();
        this.isSaving.set(false);
        this.notificationService.success("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49");
      }
    });
  }
  cancelAdd() {
    this.showAddForm = false;
    this.newUser = { displayName: "", email: "", password: "", role: "technician" };
  }
  editUser(user) {
    this.editingUser = {
      id: user.id,
      displayName: user.displayName,
      email: user.email || "",
      password: "",
      role: user.role,
      isActive: user.isActive !== false,
      departmentId: user.departmentId || void 0
    };
    this.showEditModal.set(true);
  }
  closeEditModal() {
    this.showEditModal.set(false);
    this.editingUser = { id: 0, displayName: "", email: "", password: "", role: "user", isActive: true };
  }
  saveEditUser() {
    if (!this.editingUser.displayName) {
      this.notificationService.warning("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25");
      return;
    }
    this.isSaving.set(true);
    const updateData = {
      displayName: this.editingUser.displayName,
      email: this.editingUser.email,
      role: this.editingUser.role,
      isActive: this.editingUser.isActive,
      departmentId: this.editingUser.departmentId || null
    };
    if (this.editingUser.password) {
      updateData.password = this.editingUser.password;
    }
    this.userService.updateUser(this.editingUser.id, updateData).subscribe({
      next: (updatedUser) => {
        this.users.update((users) => users.map((u) => u.id === updatedUser.id ? updatedUser : u));
        this.closeEditModal();
        this.isSaving.set(false);
        this.notificationService.success("\u0E41\u0E01\u0E49\u0E44\u0E02\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E41\u0E01\u0E49\u0E44\u0E02\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49");
      }
    });
  }
  deleteUser(id) {
    if (!confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E25\u0E1A\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E19\u0E35\u0E49?"))
      return;
    this.userService.deleteUser(id).subscribe({
      next: () => {
        this.users.update((users) => users.filter((u) => u.id !== id));
        this.notificationService.success("\u0E25\u0E1A\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E25\u0E1A\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49");
      }
    });
  }
  getRoleClass(role) {
    const classMap = {
      "admin": "bg-danger",
      "technician": "bg-primary",
      "user": "bg-secondary"
    };
    return classMap[role] || "bg-secondary";
  }
  getRoleName(role) {
    const nameMap = {
      "admin": "\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E30\u0E1A\u0E1A",
      "manager": "\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32/\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23",
      "technician": "\u0E0A\u0E48\u0E32\u0E07\u0E40\u0E17\u0E04\u0E19\u0E34\u0E04",
      "user": "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19"
    };
    return nameMap[role] || role;
  }
  static \u0275fac = function UserListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserListComponent, selectors: [["app-user-list"]], decls: 18, vars: 3, consts: [[1, "page-container"], [1, "page-header"], [1, "page-title"], [1, "title-icon"], [1, "bi", "bi-people-fill"], [1, "btn-add", 3, "click"], [1, "bi", "bi-person-plus"], [1, "form-card"], [1, "modal-overlay"], [1, "form-card-header"], [1, "bi", "bi-person-plus", "me-2"], [1, "btn-close-form", 3, "click"], [1, "bi", "bi-x-lg"], [1, "form-card-body"], [1, "form-grid"], [1, "form-group"], ["type", "text", "placeholder", "\u0E0A\u0E37\u0E48\u0E2D\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07", 3, "ngModelChange", "ngModel"], ["type", "email", "placeholder", "email@example.com", 3, "ngModelChange", "ngModel"], ["type", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], ["value", "admin"], ["value", "manager"], ["value", "technician"], ["value", "user"], [3, "ngValue"], [1, "form-actions"], [1, "btn-save", 3, "click", "disabled"], [1, "spinner-border", "spinner-border-sm", "me-2"], [1, "bi", "bi-check-lg", "me-1"], [1, "btn-cancel", 3, "click"], [1, "modal-overlay", 3, "click"], [1, "modal-content", 3, "click"], [1, "modal-header"], [1, "bi", "bi-pencil-square", "me-2"], [1, "modal-body"], [1, "toggle-container"], [1, "toggle"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "toggle-slider"], [1, "toggle-label"], [1, "modal-footer"], [1, "data-table", "hide-mobile"], [2, "width", "60px"], [2, "width", "120px"], [2, "width", "140px"], [1, "mobile-cards", "hide-desktop"], [1, "user-card"], [1, "empty-state-card"], [1, "user-id"], [1, "user-info"], [1, "user-avatar"], [1, "bi", "bi-person-circle"], [1, "user-name"], [1, "user-email"], [1, "dept-name"], [1, "role-badge"], [1, "action-buttons"], [1, "btn-edit", 3, "click"], [1, "bi", "bi-pencil"], [1, "btn-delete", 3, "click"], [1, "bi", "bi-trash"], ["colspan", "6", 1, "empty-state"], [1, "bi", "bi-people"], [1, "user-card-header"], [1, "user-avatar-lg"], [1, "user-card-info"], [1, "user-card-actions"], [1, "bi", "bi-pencil", "me-1"], [1, "bi", "bi-trash", "me-1"]], template: function UserListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1");
      \u0275\u0275text(7, "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E43\u0E19\u0E23\u0E30\u0E1A\u0E1A");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "button", 5);
      \u0275\u0275listener("click", function UserListComponent_Template_button_click_10_listener() {
        return ctx.showAddForm = true;
      });
      \u0275\u0275element(11, "i", 6);
      \u0275\u0275elementStart(12, "span");
      \u0275\u0275text(13, "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(14, UserListComponent_Conditional_14_Template, 48, 8, "div", 7)(15, UserListComponent_Conditional_15_Template, 57, 10, "div", 8)(16, UserListComponent_Conditional_16_Template, 1, 0, "app-loading-spinner")(17, UserListComponent_Conditional_17_Template, 24, 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.showAddForm ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showEditModal() ? 15 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 16 : 17);
    }
  }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent], styles: ['\n\n.page-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.btn-add[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-add[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);\n}\n.form-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.form-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.form-card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.btn-close-form[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: none;\n  color: #64748b;\n  cursor: pointer;\n  border-radius: 6px;\n}\n.btn-close-form[_ngcontent-%COMP%]:hover {\n  background: #e2e8f0;\n}\n.form-card-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n}\n.btn-save[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  padding: 0.625rem 1.25rem;\n  background: #f1f5f9;\n  color: #64748b;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.data-table[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background: #f8fafc;\n}\n.data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 500;\n  color: #64748b;\n  font-size: 0.85rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  vertical-align: middle;\n}\n.user-id[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #94a3b8;\n}\n.user-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.user-avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  background: #f1f5f9;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #64748b;\n  font-size: 1.25rem;\n}\n.user-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: #1e293b;\n}\n.user-email[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.role-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.35rem 0.75rem;\n  border-radius: 50px;\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.role-badge[data-role=admin][_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #dc2626;\n}\n.role-badge[data-role=technician][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.1);\n  color: #4f46e5;\n}\n.role-badge[data-role=manager][_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.role-badge[data-role=user][_ngcontent-%COMP%] {\n  background: rgba(100, 116, 139, 0.1);\n  color: #64748b;\n}\n.dept-name[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #475569;\n}\n.action-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.btn-edit[_ngcontent-%COMP%], \n.btn-delete[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-edit[_ngcontent-%COMP%] {\n  color: #4f46e5;\n}\n.btn-edit[_ngcontent-%COMP%]:hover {\n  background: #4f46e5;\n  color: #fff;\n  border-color: #4f46e5;\n}\n.btn-delete[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.btn-delete[_ngcontent-%COMP%]:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n.empty-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem;\n  color: #94a3b8;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n  display: block;\n}\n.mobile-cards[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.user-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.user-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.user-avatar-lg[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  background: #f1f5f9;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #64748b;\n  font-size: 1.75rem;\n}\n.user-card-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.user-card-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.user-card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  padding-top: 1rem;\n  border-top: 1px solid #f1f5f9;\n}\n.user-card-actions[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%], \n.user-card-actions[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%] {\n  flex: 1;\n  width: auto;\n  height: auto;\n  padding: 0.5rem 1rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.empty-state-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state-card[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n}\n.modal-content[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 500px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.25rem 1.5rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.modal-body[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.modal-body[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 0;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n  padding: 1.25rem 1.5rem;\n  border-top: 1px solid #e2e8f0;\n  background: #f8fafc;\n}\n.toggle-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.toggle[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 50px;\n  height: 26px;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #cbd5e1;\n  transition: 0.3s;\n  border-radius: 26px;\n}\n.toggle-slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 20px;\n  width: 20px;\n  left: 3px;\n  bottom: 3px;\n  background-color: white;\n  transition: 0.3s;\n  border-radius: 50%;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .toggle-slider[_ngcontent-%COMP%] {\n  background-color: #10b981;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .toggle-slider[_ngcontent-%COMP%]:before {\n  transform: translateX(24px);\n}\n.toggle-label[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #64748b;\n}\n@media (max-width: 1024px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .page-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .hide-mobile[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .form-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .btn-add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (min-width: 769px) {\n  .hide-desktop[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=user-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserListComponent, [{
    type: Component,
    args: [{ selector: "app-user-list", standalone: true, imports: [FormsModule, LoadingSpinnerComponent], template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-people-fill"></i>
          </div>
          <div>
            <h1>\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</h1>
            <p>\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19\u0E43\u0E19\u0E23\u0E30\u0E1A\u0E1A</p>
          </div>
        </div>
        <button class="btn-add" (click)="showAddForm = true">
          <i class="bi bi-person-plus"></i>
          <span>\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49</span>
        </button>
      </div>

      <!-- Add Form -->
      @if (showAddForm) {
        <div class="form-card">
          <div class="form-card-header">
            <h3>
              <i class="bi bi-person-plus me-2"></i>
              \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E43\u0E2B\u0E21\u0E48
            </h3>
            <button class="btn-close-form" (click)="cancelAdd()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="form-card-body">
            <div class="form-grid">
              <div class="form-group">
                <label>\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25</label>
                <input 
                  type="text" 
                  [(ngModel)]="newUser.displayName"
                  placeholder="\u0E0A\u0E37\u0E48\u0E2D\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07"
                >
              </div>
              <div class="form-group">
                <label>\u0E2D\u0E35\u0E40\u0E21\u0E25</label>
                <input 
                  type="email" 
                  [(ngModel)]="newUser.email"
                  placeholder="email@example.com"
                >
              </div>
              <div class="form-group">
                <label>\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19</label>
                <input 
                  type="password" 
                  [(ngModel)]="newUser.password"
                  placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                >
              </div>
              <div class="form-group">
                <label>\u0E1A\u0E17\u0E1A\u0E32\u0E17</label>
                <select [(ngModel)]="newUser.role">
                  <option value="admin">\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E30\u0E1A\u0E1A</option>
                  <option value="manager">\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32/\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23</option>
                  <option value="technician">\u0E0A\u0E48\u0E32\u0E07\u0E40\u0E17\u0E04\u0E19\u0E34\u0E04</option>
                  <option value="user">\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</option>
                </select>
              </div>
              <div class="form-group">
                <label>\u0E41\u0E1C\u0E19\u0E01</label>
                <select [(ngModel)]="newUser.departmentId">
                  <option [ngValue]="undefined">-- \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 --</option>
                  @for (dept of departments(); track dept.id) {
                    <option [ngValue]="dept.id">{{ dept.name }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-save" (click)="addUser()" [disabled]="isSaving()">
                @if (isSaving()) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                <i class="bi bi-check-lg me-1"></i>
                \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01
              </button>
              <button class="btn-cancel" (click)="cancelAdd()">
                \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01
              </button>
            </div>
          </div>
        </div>
      }

      <!-- Edit Modal -->
      @if (showEditModal()) {
        <div class="modal-overlay" (click)="closeEditModal()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h3>
                <i class="bi bi-pencil-square me-2"></i>
                \u0E41\u0E01\u0E49\u0E44\u0E02\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49
              </h3>
              <button class="btn-close-form" (click)="closeEditModal()">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label>\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25</label>
                <input 
                  type="text" 
                  [(ngModel)]="editingUser.displayName"
                  placeholder="\u0E0A\u0E37\u0E48\u0E2D\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07"
                >
              </div>
              <div class="form-group">
                <label>\u0E2D\u0E35\u0E40\u0E21\u0E25</label>
                <input 
                  type="email" 
                  [(ngModel)]="editingUser.email"
                  placeholder="email@example.com"
                >
              </div>
              <div class="form-group">
                <label>\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E43\u0E2B\u0E21\u0E48 (\u0E40\u0E27\u0E49\u0E19\u0E27\u0E48\u0E32\u0E07\u0E16\u0E49\u0E32\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19)</label>
                <input 
                  type="password" 
                  [(ngModel)]="editingUser.password"
                  placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                >
              </div>
              <div class="form-group">
                <label>\u0E1A\u0E17\u0E1A\u0E32\u0E17</label>
                <select [(ngModel)]="editingUser.role">
                  <option value="admin">\u0E1C\u0E39\u0E49\u0E14\u0E39\u0E41\u0E25\u0E23\u0E30\u0E1A\u0E1A</option>
                  <option value="manager">\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32/\u0E1C\u0E39\u0E49\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23</option>
                  <option value="technician">\u0E0A\u0E48\u0E32\u0E07\u0E40\u0E17\u0E04\u0E19\u0E34\u0E04</option>
                  <option value="user">\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</option>
                </select>
              </div>
              <div class="form-group">
                <label>\u0E41\u0E1C\u0E19\u0E01</label>
                <select [(ngModel)]="editingUser.departmentId">
                  <option [ngValue]="undefined">-- \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 --</option>
                  @for (dept of departments(); track dept.id) {
                    <option [ngValue]="dept.id">{{ dept.name }}</option>
                  }
                </select>
              </div>
              <div class="form-group">
                <label>\u0E2A\u0E16\u0E32\u0E19\u0E30</label>
                <div class="toggle-container">
                  <label class="toggle">
                    <input type="checkbox" [(ngModel)]="editingUser.isActive">
                    <span class="toggle-slider"></span>
                  </label>
                  <span class="toggle-label">{{ editingUser.isActive ? '\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19' : '\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19' }}</span>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-save" (click)="saveEditUser()" [disabled]="isSaving()">
                @if (isSaving()) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                <i class="bi bi-check-lg me-1"></i>
                \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01
              </button>
              <button class="btn-cancel" (click)="closeEditModal()">
                \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01
              </button>
            </div>
          </div>
        </div>
      }

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else {
        <!-- Desktop Table -->
        <div class="data-table hide-mobile">
          <table>
            <thead>
              <tr>
                <th style="width: 60px;">ID</th>
                <th>\u0E0A\u0E37\u0E48\u0E2D-\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25</th>
                <th>\u0E2D\u0E35\u0E40\u0E21\u0E25</th>
                <th style="width: 120px;">\u0E41\u0E1C\u0E19\u0E01</th>
                <th style="width: 140px;">\u0E1A\u0E17\u0E1A\u0E32\u0E17</th>
                <th style="width: 120px;">\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23</th>
              </tr>
            </thead>
            <tbody>
              @for (user of users(); track user.id) {
                <tr>
                  <td>
                    <span class="user-id">{{ user.id }}</span>
                  </td>
                  <td>
                    <div class="user-info">
                      <div class="user-avatar">
                        <i class="bi bi-person-circle"></i>
                      </div>
                      <span class="user-name">{{ user.displayName }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="user-email">{{ user.email }}</span>
                  </td>
                  <td>
                    <span class="dept-name">{{ user.department?.name || '-' }}</span>
                  </td>
                  <td>
                    <span class="role-badge" [attr.data-role]="user.role">
                      {{ getRoleName(user.role) }}
                    </span>
                  </td>
                  <td>
                    <div class="action-buttons">
                      <button class="btn-edit" (click)="editUser(user)">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn-delete" (click)="deleteUser(user.id)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="6" class="empty-state">
                    <i class="bi bi-people"></i>
                    <p>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Mobile Cards -->
        <div class="mobile-cards hide-desktop">
          @for (user of users(); track user.id) {
            <div class="user-card">
              <div class="user-card-header">
                <div class="user-avatar-lg">
                  <i class="bi bi-person-circle"></i>
                </div>
                <div class="user-card-info">
                  <h4>{{ user.displayName }}</h4>
                  <span class="user-email">{{ user.email }}</span>
                </div>
                <span class="role-badge" [attr.data-role]="user.role">
                  {{ getRoleName(user.role) }}
                </span>
              </div>
              <div class="user-card-actions">
                <button class="btn-edit" (click)="editUser(user)">
                  <i class="bi bi-pencil me-1"></i>
                  \u0E41\u0E01\u0E49\u0E44\u0E02
                </button>
                <button class="btn-delete" (click)="deleteUser(user.id)">
                  <i class="bi bi-trash me-1"></i>
                  \u0E25\u0E1A
                </button>
              </div>
            </div>
          } @empty {
            <div class="empty-state-card">
              <i class="bi bi-people"></i>
              <p>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</p>
            </div>
          }
        </div>
      }
    </div>
  `, styles: ['/* angular:styles/component:scss;19f2355f667e92b7b0797a944b17b07bd2c126645445f2bdc6d466fa20190511;E:/program/New folder/ticket-system/frontend/src/app/features/admin/user-list/user-list.component.ts */\n.page-container {\n  padding: 1.5rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title h1 {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.btn-add {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-add:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);\n}\n.form-card {\n  background: #fff;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.form-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.form-card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.btn-close-form {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: none;\n  color: #64748b;\n  cursor: pointer;\n  border-radius: 6px;\n}\n.btn-close-form:hover {\n  background: #e2e8f0;\n}\n.form-card-body {\n  padding: 1.25rem;\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group label {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.form-group input,\n.form-group select {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n}\n.btn-save {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-save:disabled {\n  opacity: 0.7;\n}\n.btn-cancel {\n  padding: 0.625rem 1.25rem;\n  background: #f1f5f9;\n  color: #64748b;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.data-table {\n  background: #fff;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.data-table table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table thead {\n  background: #f8fafc;\n}\n.data-table th {\n  padding: 1rem;\n  text-align: left;\n  font-weight: 500;\n  color: #64748b;\n  font-size: 0.85rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.data-table td {\n  padding: 1rem;\n  border-bottom: 1px solid #f1f5f9;\n  vertical-align: middle;\n}\n.user-id {\n  font-weight: 500;\n  color: #94a3b8;\n}\n.user-info {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.user-avatar {\n  width: 36px;\n  height: 36px;\n  background: #f1f5f9;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #64748b;\n  font-size: 1.25rem;\n}\n.user-name {\n  font-weight: 500;\n  color: #1e293b;\n}\n.user-email {\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.role-badge {\n  display: inline-block;\n  padding: 0.35rem 0.75rem;\n  border-radius: 50px;\n  font-size: 0.8rem;\n  font-weight: 500;\n}\n.role-badge[data-role=admin] {\n  background: rgba(239, 68, 68, 0.1);\n  color: #dc2626;\n}\n.role-badge[data-role=technician] {\n  background: rgba(79, 70, 229, 0.1);\n  color: #4f46e5;\n}\n.role-badge[data-role=manager] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.role-badge[data-role=user] {\n  background: rgba(100, 116, 139, 0.1);\n  color: #64748b;\n}\n.dept-name {\n  font-size: 0.85rem;\n  color: #475569;\n}\n.action-buttons {\n  display: flex;\n  gap: 0.5rem;\n}\n.btn-edit,\n.btn-delete {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-edit {\n  color: #4f46e5;\n}\n.btn-edit:hover {\n  background: #4f46e5;\n  color: #fff;\n  border-color: #4f46e5;\n}\n.btn-delete {\n  color: #ef4444;\n}\n.btn-delete:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n.empty-state {\n  text-align: center;\n  padding: 3rem;\n  color: #94a3b8;\n}\n.empty-state i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n  display: block;\n}\n.mobile-cards {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.user-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n}\n.user-card-header {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.user-avatar-lg {\n  width: 48px;\n  height: 48px;\n  background: #f1f5f9;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #64748b;\n  font-size: 1.75rem;\n}\n.user-card-info {\n  flex: 1;\n}\n.user-card-info h4 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.user-card-actions {\n  display: flex;\n  gap: 0.75rem;\n  padding-top: 1rem;\n  border-top: 1px solid #f1f5f9;\n}\n.user-card-actions .btn-edit,\n.user-card-actions .btn-delete {\n  flex: 1;\n  width: auto;\n  height: auto;\n  padding: 0.5rem 1rem;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.empty-state-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state-card i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.modal-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  padding: 1rem;\n}\n.modal-content {\n  background: #fff;\n  border-radius: 16px;\n  width: 100%;\n  max-width: 500px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1.25rem 1.5rem;\n  border-bottom: 1px solid #e2e8f0;\n}\n.modal-header h3 {\n  margin: 0;\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: #1e293b;\n}\n.modal-body {\n  padding: 1.5rem;\n}\n.modal-body .form-group {\n  margin-bottom: 1.25rem;\n}\n.modal-body .form-group:last-child {\n  margin-bottom: 0;\n}\n.modal-footer {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n  padding: 1.25rem 1.5rem;\n  border-top: 1px solid #e2e8f0;\n  background: #f8fafc;\n}\n.toggle-container {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.toggle {\n  position: relative;\n  display: inline-block;\n  width: 50px;\n  height: 26px;\n}\n.toggle input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-slider {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #cbd5e1;\n  transition: 0.3s;\n  border-radius: 26px;\n}\n.toggle-slider:before {\n  position: absolute;\n  content: "";\n  height: 20px;\n  width: 20px;\n  left: 3px;\n  bottom: 3px;\n  background-color: white;\n  transition: 0.3s;\n  border-radius: 50%;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);\n}\n.toggle input:checked + .toggle-slider {\n  background-color: #10b981;\n}\n.toggle input:checked + .toggle-slider:before {\n  transform: translateX(24px);\n}\n.toggle-label {\n  font-size: 0.9rem;\n  color: #64748b;\n}\n@media (max-width: 1024px) {\n  .form-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 768px) {\n  .page-container {\n    padding: 1rem;\n  }\n  .hide-mobile {\n    display: none !important;\n  }\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n  .form-actions {\n    flex-direction: column;\n  }\n  .btn-add span {\n    display: none;\n  }\n}\n@media (min-width: 769px) {\n  .hide-desktop {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=user-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserListComponent, { className: "UserListComponent", filePath: "src/app/features/admin/user-list/user-list.component.ts", lineNumber: 827 });
})();
export {
  UserListComponent
};
//# sourceMappingURL=chunk-45MWMSKI.js.map
