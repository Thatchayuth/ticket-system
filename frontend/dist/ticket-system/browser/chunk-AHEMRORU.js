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
  MaxLengthValidator,
  NgControlStatus,
  NgModel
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
  ɵɵclassProp,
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

// src/app/features/admin/department-list/department-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function DepartmentListComponent_Conditional_14_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 21);
  }
}
function DepartmentListComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 9)(2, "h3");
    \u0275\u0275element(3, "i", 10);
    \u0275\u0275text(4, " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01\u0E43\u0E2B\u0E21\u0E48 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 11);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_14_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelAdd());
    });
    \u0275\u0275element(6, "i", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 13)(8, "div", 14)(9, "div", 15)(10, "label");
    \u0275\u0275text(11, "\u0E23\u0E2B\u0E31\u0E2A\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_Conditional_14_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newDepartment.code, $event) || (ctx_r1.newDepartment.code = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 17)(14, "label");
    \u0275\u0275text(15, "\u0E0A\u0E37\u0E48\u0E2D\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 18);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_Conditional_14_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newDepartment.name, $event) || (ctx_r1.newDepartment.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 19)(18, "button", 20);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_14_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addDepartment());
    });
    \u0275\u0275template(19, DepartmentListComponent_Conditional_14_Conditional_19_Template, 1, 0, "span", 21);
    \u0275\u0275element(20, "i", 22);
    \u0275\u0275text(21, " \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 23);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_14_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelAdd());
    });
    \u0275\u0275text(23, " \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newDepartment.code);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newDepartment.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isSaving() ? 19 : -1);
  }
}
function DepartmentListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 15)(2, "label");
    \u0275\u0275text(3, "\u0E23\u0E2B\u0E31\u0E2A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editingDepartment.code, $event) || (ctx_r1.editingDepartment.code = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 15)(6, "label");
    \u0275\u0275text(7, "\u0E0A\u0E37\u0E48\u0E2D");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editingDepartment.name, $event) || (ctx_r1.editingDepartment.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 15)(10, "label");
    \u0275\u0275text(11, "\u0E2A\u0E16\u0E32\u0E19\u0E30");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 29)(13, "label", 30)(14, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editingDepartment.isActive, $event) || (ctx_r1.editingDepartment.isActive = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(15, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 33);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "div", 34)(19, "button", 35);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveEdit());
    });
    \u0275\u0275element(20, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 37);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275element(22, "i", 38);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingDepartment.code);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingDepartment.name);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingDepartment.isActive);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.editingDepartment.isActive ? "\u0E40\u0E1B\u0E34\u0E14" : "\u0E1B\u0E34\u0E14");
  }
}
function DepartmentListComponent_Conditional_16_For_2_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1, "\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19");
    \u0275\u0275elementEnd();
  }
}
function DepartmentListComponent_Conditional_16_For_2_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44)(1, "span");
    \u0275\u0275element(2, "i", 50);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275element(5, "i", 51);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dept_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", dept_r6._count.users, " \u0E04\u0E19");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", dept_r6._count.tickets, " ticket");
  }
}
function DepartmentListComponent_Conditional_16_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 40)(3, "h4");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 41)(6, "span", 42);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, DepartmentListComponent_Conditional_16_For_2_Conditional_2_Conditional_8_Template, 2, 0, "span", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, DepartmentListComponent_Conditional_16_For_2_Conditional_2_Conditional_9_Template, 7, 2, "div", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 45)(11, "button", 46);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_16_For_2_Conditional_2_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r5);
      const dept_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startEdit(dept_r6));
    });
    \u0275\u0275element(12, "i", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 48);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_16_For_2_Conditional_2_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r5);
      const dept_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteDepartment(dept_r6.id));
    });
    \u0275\u0275element(14, "i", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dept_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("inactive", !dept_r6.isActive);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(dept_r6.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(dept_r6.code);
    \u0275\u0275advance();
    \u0275\u0275conditional(!dept_r6.isActive ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(dept_r6._count ? 9 : -1);
  }
}
function DepartmentListComponent_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275template(1, DepartmentListComponent_Conditional_16_For_2_Conditional_1_Template, 23, 4, "div", 26)(2, DepartmentListComponent_Conditional_16_For_2_Conditional_2_Template, 15, 6);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dept_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.editingId === dept_r6.id ? 1 : 2);
  }
}
function DepartmentListComponent_Conditional_16_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275element(1, "i", 4);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E41\u0E1C\u0E19\u0E01");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 52);
    \u0275\u0275listener("click", function DepartmentListComponent_Conditional_16_ForEmpty_3_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showAddForm = true);
    });
    \u0275\u0275element(5, "i", 53);
    \u0275\u0275text(6, " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01\u0E41\u0E23\u0E01 ");
    \u0275\u0275elementEnd()();
  }
}
function DepartmentListComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, DepartmentListComponent_Conditional_16_For_2_Template, 3, 1, "div", 24, _forTrack0, false, DepartmentListComponent_Conditional_16_ForEmpty_3_Template, 7, 0, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.departments());
  }
}
var DepartmentListComponent = class _DepartmentListComponent {
  departmentService = inject(DepartmentService);
  notificationService = inject(NotificationService);
  departments = signal([]);
  isLoading = signal(true);
  isSaving = signal(false);
  showAddForm = false;
  newDepartment = { code: "", name: "" };
  editingId = null;
  editingDepartment = { code: "", name: "", isActive: true };
  ngOnInit() {
    this.loadDepartments();
  }
  loadDepartments() {
    this.isLoading.set(true);
    this.departmentService.getAll(true).subscribe({
      next: (departments) => {
        this.departments.set(departments);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E14\u0E49");
      }
    });
  }
  addDepartment() {
    if (!this.newDepartment.code.trim() || !this.newDepartment.name.trim()) {
      this.notificationService.warning("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E23\u0E2B\u0E31\u0E2A\u0E41\u0E25\u0E30\u0E0A\u0E37\u0E48\u0E2D\u0E41\u0E1C\u0E19\u0E01");
      return;
    }
    this.isSaving.set(true);
    this.departmentService.create(this.newDepartment).subscribe({
      next: (dept) => {
        this.departments.update((list) => [...list, dept]);
        this.cancelAdd();
        this.isSaving.set(false);
        this.notificationService.success("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: (err) => {
        this.isSaving.set(false);
        this.notificationService.error(err.error?.message || "\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01\u0E44\u0E14\u0E49");
      }
    });
  }
  cancelAdd() {
    this.showAddForm = false;
    this.newDepartment = { code: "", name: "" };
  }
  startEdit(dept) {
    this.editingId = dept.id;
    this.editingDepartment = { code: dept.code, name: dept.name, isActive: dept.isActive };
  }
  cancelEdit() {
    this.editingId = null;
    this.editingDepartment = { code: "", name: "", isActive: true };
  }
  saveEdit() {
    if (!this.editingId)
      return;
    this.departmentService.update(this.editingId, this.editingDepartment).subscribe({
      next: (updated) => {
        this.departments.update((list) => list.map((d) => d.id === this.editingId ? __spreadValues(__spreadValues({}, d), updated) : d));
        this.cancelEdit();
        this.notificationService.success("\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: (err) => {
        this.notificationService.error(err.error?.message || "\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E44\u0E14\u0E49");
      }
    });
  }
  deleteDepartment(id) {
    if (!confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E25\u0E1A\u0E41\u0E1C\u0E19\u0E01\u0E19\u0E35\u0E49?"))
      return;
    this.departmentService.delete(id).subscribe({
      next: () => {
        this.departments.update((list) => list.filter((d) => d.id !== id));
        this.notificationService.success("\u0E25\u0E1A\u0E41\u0E1C\u0E19\u0E01\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E25\u0E1A\u0E41\u0E1C\u0E19\u0E01\u0E44\u0E14\u0E49");
      }
    });
  }
  static \u0275fac = function DepartmentListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DepartmentListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DepartmentListComponent, selectors: [["app-department-list"]], decls: 17, vars: 2, consts: [[1, "page-container"], [1, "page-header"], [1, "page-title"], [1, "title-icon"], [1, "bi", "bi-building"], [1, "btn-add", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "form-card"], [1, "dept-grid"], [1, "form-card-header"], [1, "bi", "bi-plus-circle", "me-2"], [1, "btn-close-form", 3, "click"], [1, "bi", "bi-x-lg"], [1, "form-card-body"], [1, "form-grid"], [1, "form-group"], ["type", "text", "placeholder", "\u0E40\u0E0A\u0E48\u0E19 IT, HR, PROD", "maxlength", "20", 3, "ngModelChange", "ngModel"], [1, "form-group", "form-group-lg"], ["type", "text", "placeholder", "\u0E40\u0E0A\u0E48\u0E19 \u0E41\u0E1C\u0E19\u0E01\u0E44\u0E2D\u0E17\u0E35, \u0E41\u0E1C\u0E19\u0E01\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E32\u0E01\u0E23\u0E1A\u0E38\u0E04\u0E04\u0E25", 3, "ngModelChange", "ngModel"], [1, "form-actions"], [1, "btn-save", 3, "click", "disabled"], [1, "spinner-border", "spinner-border-sm", "me-2"], [1, "bi", "bi-check-lg", "me-1"], [1, "btn-cancel", 3, "click"], [1, "dept-card"], [1, "empty-state"], [1, "edit-form"], ["type", "text", "maxlength", "20", 3, "ngModelChange", "ngModel"], ["type", "text", 3, "ngModelChange", "ngModel"], [1, "toggle-container"], [1, "toggle"], ["type", "checkbox", 3, "ngModelChange", "ngModel"], [1, "toggle-slider"], [1, "toggle-label"], [1, "edit-actions"], [1, "btn-save-sm", 3, "click"], [1, "bi", "bi-check"], [1, "btn-cancel-sm", 3, "click"], [1, "bi", "bi-x"], [1, "dept-icon"], [1, "dept-info"], [1, "dept-meta"], [1, "dept-code"], [1, "inactive-badge"], [1, "dept-stats"], [1, "dept-actions"], [1, "btn-edit", 3, "click"], [1, "bi", "bi-pencil"], [1, "btn-delete", 3, "click"], [1, "bi", "bi-trash"], [1, "bi", "bi-people", "me-1"], [1, "bi", "bi-ticket-detailed", "me-1"], [1, "btn-add-sm", 3, "click"], [1, "bi", "bi-plus-lg", "me-1"]], template: function DepartmentListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1");
      \u0275\u0275text(7, "\u0E41\u0E1C\u0E19\u0E01 / \u0E1D\u0E48\u0E32\u0E22");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E41\u0E1C\u0E19\u0E01\u0E41\u0E25\u0E30\u0E1D\u0E48\u0E32\u0E22\u0E43\u0E19\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "button", 5);
      \u0275\u0275listener("click", function DepartmentListComponent_Template_button_click_10_listener() {
        return ctx.showAddForm = true;
      });
      \u0275\u0275element(11, "i", 6);
      \u0275\u0275elementStart(12, "span");
      \u0275\u0275text(13, "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(14, DepartmentListComponent_Conditional_14_Template, 24, 4, "div", 7)(15, DepartmentListComponent_Conditional_15_Template, 1, 0, "app-loading-spinner")(16, DepartmentListComponent_Conditional_16_Template, 4, 1, "div", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.showAddForm ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 15 : 16);
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, LoadingSpinnerComponent], styles: ['\n\n.page-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.btn-add[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-add[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);\n}\n.form-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.form-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.form-card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.btn-close-form[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: none;\n  color: #64748b;\n  cursor: pointer;\n  border-radius: 6px;\n}\n.btn-close-form[_ngcontent-%COMP%]:hover {\n  background: #e2e8f0;\n}\n.form-card-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.form-group[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n}\n.btn-save[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  padding: 0.625rem 1.25rem;\n  background: #f1f5f9;\n  color: #64748b;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.dept-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 1rem;\n}\n.dept-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s;\n}\n.dept-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.dept-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.dept-icon.inactive[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #94a3b8,\n      #64748b);\n}\n.dept-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.dept-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  color: #1e293b;\n}\n.dept-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.25rem;\n}\n.dept-code[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #4f46e5;\n  background: rgba(79, 70, 229, 0.1);\n  padding: 0.125rem 0.5rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.inactive-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.1);\n  padding: 0.125rem 0.5rem;\n  border-radius: 4px;\n}\n.dept-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.dept-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.btn-edit[_ngcontent-%COMP%], \n.btn-delete[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-edit[_ngcontent-%COMP%] {\n  color: #4f46e5;\n}\n.btn-edit[_ngcontent-%COMP%]:hover {\n  background: #4f46e5;\n  color: #fff;\n  border-color: #4f46e5;\n}\n.btn-delete[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.btn-delete[_ngcontent-%COMP%]:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n.edit-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  width: 100%;\n}\n.edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 100px;\n}\n.edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  margin-bottom: 0.25rem;\n}\n.edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  font-size: 0.9rem;\n}\n.edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: flex-end;\n}\n.btn-save-sm[_ngcontent-%COMP%], \n.btn-cancel-sm[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.btn-save-sm[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #fff;\n}\n.btn-cancel-sm[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.toggle-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.toggle[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 24px;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-slider[_ngcontent-%COMP%] {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #cbd5e1;\n  transition: 0.3s;\n  border-radius: 24px;\n}\n.toggle-slider[_ngcontent-%COMP%]:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  bottom: 3px;\n  background-color: white;\n  transition: 0.3s;\n  border-radius: 50%;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .toggle-slider[_ngcontent-%COMP%] {\n  background-color: #10b981;\n}\n.toggle[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:checked    + .toggle-slider[_ngcontent-%COMP%]:before {\n  transform: translateX(20px);\n}\n.toggle-label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.empty-state[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.btn-add-sm[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n@media (max-width: 768px) {\n  .page-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .btn-add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .dept-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .edit-form[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n    min-width: 100%;\n  }\n}\n/*# sourceMappingURL=department-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DepartmentListComponent, [{
    type: Component,
    args: [{ selector: "app-department-list", standalone: true, imports: [FormsModule, LoadingSpinnerComponent], template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-building"></i>
          </div>
          <div>
            <h1>\u0E41\u0E1C\u0E19\u0E01 / \u0E1D\u0E48\u0E32\u0E22</h1>
            <p>\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E41\u0E1C\u0E19\u0E01\u0E41\u0E25\u0E30\u0E1D\u0E48\u0E32\u0E22\u0E43\u0E19\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23</p>
          </div>
        </div>
        <button class="btn-add" (click)="showAddForm = true">
          <i class="bi bi-plus-lg"></i>
          <span>\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01</span>
        </button>
      </div>

      <!-- Add Form -->
      @if (showAddForm) {
        <div class="form-card">
          <div class="form-card-header">
            <h3>
              <i class="bi bi-plus-circle me-2"></i>
              \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01\u0E43\u0E2B\u0E21\u0E48
            </h3>
            <button class="btn-close-form" (click)="cancelAdd()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="form-card-body">
            <div class="form-grid">
              <div class="form-group">
                <label>\u0E23\u0E2B\u0E31\u0E2A\u0E41\u0E1C\u0E19\u0E01</label>
                <input 
                  type="text" 
                  [(ngModel)]="newDepartment.code"
                  placeholder="\u0E40\u0E0A\u0E48\u0E19 IT, HR, PROD"
                  maxlength="20"
                >
              </div>
              <div class="form-group form-group-lg">
                <label>\u0E0A\u0E37\u0E48\u0E2D\u0E41\u0E1C\u0E19\u0E01</label>
                <input 
                  type="text" 
                  [(ngModel)]="newDepartment.name"
                  placeholder="\u0E40\u0E0A\u0E48\u0E19 \u0E41\u0E1C\u0E19\u0E01\u0E44\u0E2D\u0E17\u0E35, \u0E41\u0E1C\u0E19\u0E01\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E32\u0E01\u0E23\u0E1A\u0E38\u0E04\u0E04\u0E25"
                >
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-save" (click)="addDepartment()" [disabled]="isSaving()">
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

      @if (isLoading()) {
        <app-loading-spinner></app-loading-spinner>
      } @else {
        <!-- Department Grid -->
        <div class="dept-grid">
          @for (dept of departments(); track dept.id) {
            <div class="dept-card">
              @if (editingId === dept.id) {
                <!-- Edit Mode -->
                <div class="edit-form">
                  <div class="form-group">
                    <label>\u0E23\u0E2B\u0E31\u0E2A</label>
                    <input type="text" [(ngModel)]="editingDepartment.code" maxlength="20">
                  </div>
                  <div class="form-group">
                    <label>\u0E0A\u0E37\u0E48\u0E2D</label>
                    <input type="text" [(ngModel)]="editingDepartment.name">
                  </div>
                  <div class="form-group">
                    <label>\u0E2A\u0E16\u0E32\u0E19\u0E30</label>
                    <div class="toggle-container">
                      <label class="toggle">
                        <input type="checkbox" [(ngModel)]="editingDepartment.isActive">
                        <span class="toggle-slider"></span>
                      </label>
                      <span class="toggle-label">{{ editingDepartment.isActive ? '\u0E40\u0E1B\u0E34\u0E14' : '\u0E1B\u0E34\u0E14' }}</span>
                    </div>
                  </div>
                  <div class="edit-actions">
                    <button class="btn-save-sm" (click)="saveEdit()">
                      <i class="bi bi-check"></i>
                    </button>
                    <button class="btn-cancel-sm" (click)="cancelEdit()">
                      <i class="bi bi-x"></i>
                    </button>
                  </div>
                </div>
              } @else {
                <!-- View Mode -->
                <div class="dept-icon" [class.inactive]="!dept.isActive">
                  <i class="bi bi-building"></i>
                </div>
                <div class="dept-info">
                  <h4>{{ dept.name }}</h4>
                  <div class="dept-meta">
                    <span class="dept-code">{{ dept.code }}</span>
                    @if (!dept.isActive) {
                      <span class="inactive-badge">\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19</span>
                    }
                  </div>
                  @if (dept._count) {
                    <div class="dept-stats">
                      <span><i class="bi bi-people me-1"></i>{{ dept._count.users }} \u0E04\u0E19</span>
                      <span><i class="bi bi-ticket-detailed me-1"></i>{{ dept._count.tickets }} ticket</span>
                    </div>
                  }
                </div>
                <div class="dept-actions">
                  <button class="btn-edit" (click)="startEdit(dept)">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="btn-delete" (click)="deleteDepartment(dept.id)">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state">
              <i class="bi bi-building"></i>
              <p>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E41\u0E1C\u0E19\u0E01</p>
              <button class="btn-add-sm" (click)="showAddForm = true">
                <i class="bi bi-plus-lg me-1"></i>
                \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E41\u0E1C\u0E19\u0E01\u0E41\u0E23\u0E01
              </button>
            </div>
          }
        </div>
      }
    </div>
  `, styles: ['/* angular:styles/component:scss;9f784609ba3b5c60268b5d0f0d7c9c6b856e8dfa9a2fcffa8dd952808f37f65c;E:/program/New folder/ticket-system/frontend/src/app/features/admin/department-list/department-list.component.ts */\n.page-container {\n  padding: 1.5rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title h1 {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.btn-add {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-add:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);\n}\n.form-card {\n  background: #fff;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.form-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.form-card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.btn-close-form {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: none;\n  color: #64748b;\n  cursor: pointer;\n  border-radius: 6px;\n}\n.btn-close-form:hover {\n  background: #e2e8f0;\n}\n.form-card-body {\n  padding: 1.25rem;\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group label {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.form-group input,\n.form-group select {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n}\n.btn-save {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-save:disabled {\n  opacity: 0.7;\n}\n.btn-cancel {\n  padding: 0.625rem 1.25rem;\n  background: #f1f5f9;\n  color: #64748b;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.dept-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 1rem;\n}\n.dept-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s;\n}\n.dept-card:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.dept-icon {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #6366f1,\n      #8b5cf6);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.dept-icon.inactive {\n  background:\n    linear-gradient(\n      135deg,\n      #94a3b8,\n      #64748b);\n}\n.dept-info {\n  flex: 1;\n}\n.dept-info h4 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  color: #1e293b;\n}\n.dept-meta {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  margin-top: 0.25rem;\n}\n.dept-code {\n  font-size: 0.8rem;\n  color: #4f46e5;\n  background: rgba(79, 70, 229, 0.1);\n  padding: 0.125rem 0.5rem;\n  border-radius: 4px;\n  font-family: monospace;\n}\n.inactive-badge {\n  font-size: 0.7rem;\n  color: #ef4444;\n  background: rgba(239, 68, 68, 0.1);\n  padding: 0.125rem 0.5rem;\n  border-radius: 4px;\n}\n.dept-stats {\n  display: flex;\n  gap: 1rem;\n  margin-top: 0.5rem;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.dept-actions {\n  display: flex;\n  gap: 0.5rem;\n}\n.btn-edit,\n.btn-delete {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-edit {\n  color: #4f46e5;\n}\n.btn-edit:hover {\n  background: #4f46e5;\n  color: #fff;\n  border-color: #4f46e5;\n}\n.btn-delete {\n  color: #ef4444;\n}\n.btn-delete:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n.edit-form {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  width: 100%;\n}\n.edit-form .form-group {\n  flex: 1;\n  min-width: 100px;\n}\n.edit-form .form-group label {\n  font-size: 0.7rem;\n  margin-bottom: 0.25rem;\n}\n.edit-form .form-group input {\n  padding: 0.5rem 0.75rem;\n  font-size: 0.9rem;\n}\n.edit-actions {\n  display: flex;\n  gap: 0.5rem;\n  align-items: flex-end;\n}\n.btn-save-sm,\n.btn-cancel-sm {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.btn-save-sm {\n  background: #10b981;\n  color: #fff;\n}\n.btn-cancel-sm {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.toggle-container {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.toggle {\n  position: relative;\n  display: inline-block;\n  width: 44px;\n  height: 24px;\n}\n.toggle input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n.toggle-slider {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: #cbd5e1;\n  transition: 0.3s;\n  border-radius: 24px;\n}\n.toggle-slider:before {\n  position: absolute;\n  content: "";\n  height: 18px;\n  width: 18px;\n  left: 3px;\n  bottom: 3px;\n  background-color: white;\n  transition: 0.3s;\n  border-radius: 50%;\n}\n.toggle input:checked + .toggle-slider {\n  background-color: #10b981;\n}\n.toggle input:checked + .toggle-slider:before {\n  transform: translateX(20px);\n}\n.toggle-label {\n  font-size: 0.8rem;\n  color: #64748b;\n}\n.empty-state {\n  grid-column: 1/-1;\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.btn-add-sm {\n  margin-top: 1rem;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n@media (max-width: 768px) {\n  .page-container {\n    padding: 1rem;\n  }\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n  .btn-add span {\n    display: none;\n  }\n  .dept-grid {\n    grid-template-columns: 1fr;\n  }\n  .edit-form {\n    flex-direction: column;\n  }\n  .edit-form .form-group {\n    min-width: 100%;\n  }\n}\n/*# sourceMappingURL=department-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DepartmentListComponent, { className: "DepartmentListComponent", filePath: "src/app/features/admin/department-list/department-list.component.ts", lineNumber: 379 });
})();
export {
  DepartmentListComponent
};
//# sourceMappingURL=chunk-AHEMRORU.js.map
