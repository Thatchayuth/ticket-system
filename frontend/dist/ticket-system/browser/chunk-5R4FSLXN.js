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
  HttpClient,
  Injectable,
  __spreadValues,
  environment,
  inject,
  map,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/services/workflow-type.service.ts
var WorkflowTypeService = class _WorkflowTypeService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/workflow-types`;
  getAll(includeInactive = false) {
    const params = includeInactive ? { includeInactive: "true" } : {};
    return this.http.get(this.apiUrl, { params }).pipe(map((res) => res.data || []));
  }
  getOne(id) {
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((res) => res.data));
  }
  getByCode(code) {
    return this.http.get(`${this.apiUrl}/code/${code}`).pipe(map((res) => res.data));
  }
  create(data) {
    return this.http.post(this.apiUrl, data).pipe(map((res) => res.data));
  }
  update(id, data) {
    return this.http.patch(`${this.apiUrl}/${id}`, data).pipe(map((res) => res.data));
  }
  delete(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static \u0275fac = function WorkflowTypeService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WorkflowTypeService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WorkflowTypeService, factory: _WorkflowTypeService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WorkflowTypeService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/features/admin/category-list/category-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function CategoryListComponent_Conditional_14_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const wf_r3 = ctx.$implicit;
    \u0275\u0275property("ngValue", wf_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", wf_r3.code, " - ", wf_r3.name, "");
  }
}
function CategoryListComponent_Conditional_14_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 26);
  }
}
function CategoryListComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 9)(2, "h3");
    \u0275\u0275element(3, "i", 10);
    \u0275\u0275text(4, " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E43\u0E2B\u0E21\u0E48 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 11);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_14_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelAdd());
    });
    \u0275\u0275element(6, "i", 12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 13)(8, "div", 14)(9, "div", 15)(10, "label");
    \u0275\u0275text(11, "\u0E0A\u0E37\u0E48\u0E2D\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_14_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newCategory.name, $event) || (ctx_r1.newCategory.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 17)(14, "label");
    \u0275\u0275text(15, "\u0E2A\u0E35");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 18)(17, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_14_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newCategory.color, $event) || (ctx_r1.newCategory.color = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "span", 20);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 17)(21, "label");
    \u0275\u0275text(22, "Icon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_14_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newCategory.icon, $event) || (ctx_r1.newCategory.icon = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 17)(25, "label");
    \u0275\u0275text(26, "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 Workflow");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "select", 22);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_14_Template_select_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newCategory.workflowTypeId, $event) || (ctx_r1.newCategory.workflowTypeId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(28, "option", 23);
    \u0275\u0275text(29, "-- \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 (WO) --");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(30, CategoryListComponent_Conditional_14_For_31_Template, 2, 3, "option", 23, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(32, "div", 24)(33, "button", 25);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_14_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addCategory());
    });
    \u0275\u0275template(34, CategoryListComponent_Conditional_14_Conditional_34_Template, 1, 0, "span", 26);
    \u0275\u0275element(35, "i", 27);
    \u0275\u0275text(36, " \u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01 ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 28);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_14_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelAdd());
    });
    \u0275\u0275text(38, " \u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 ");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newCategory.name);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newCategory.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.newCategory.color);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newCategory.icon);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newCategory.workflowTypeId);
    \u0275\u0275advance();
    \u0275\u0275property("ngValue", void 0);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.workflowTypes());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.isSaving());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isSaving() ? 34 : -1);
  }
}
function CategoryListComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-loading-spinner");
  }
}
function CategoryListComponent_Conditional_16_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 17)(2, "label");
    \u0275\u0275text(3, "\u0E0A\u0E37\u0E48\u0E2D");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_16_For_2_Conditional_1_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editingCategory.name, $event) || (ctx_r1.editingCategory.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 17)(6, "label");
    \u0275\u0275text(7, "\u0E2A\u0E35");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_16_For_2_Conditional_1_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editingCategory.color, $event) || (ctx_r1.editingCategory.color = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 17)(10, "label");
    \u0275\u0275text(11, "Icon");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function CategoryListComponent_Conditional_16_For_2_Conditional_1_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.editingCategory.icon, $event) || (ctx_r1.editingCategory.icon = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 33)(14, "button", 34);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_16_For_2_Conditional_1_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.saveEdit());
    });
    \u0275\u0275element(15, "i", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 36);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_16_For_2_Conditional_1_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cancelEdit());
    });
    \u0275\u0275element(17, "i", 37);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingCategory.name);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingCategory.color);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.editingCategory.icon);
  }
}
function CategoryListComponent_Conditional_16_For_2_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r7 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275attribute("data-wf", category_r7.workflowType.code);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", category_r7.workflowType.code, " ");
  }
}
function CategoryListComponent_Conditional_16_For_2_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1, "WO");
    \u0275\u0275elementEnd();
  }
}
function CategoryListComponent_Conditional_16_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275element(1, "i", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 40)(3, "h4");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 41)(6, "span", 42);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, CategoryListComponent_Conditional_16_For_2_Conditional_2_Conditional_8_Template, 2, 2, "span", 43)(9, CategoryListComponent_Conditional_16_For_2_Conditional_2_Conditional_9_Template, 2, 0, "span", 44);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 45)(11, "button", 46);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_16_For_2_Conditional_2_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const category_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.startEdit(category_r7));
    });
    \u0275\u0275element(12, "i", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 48);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_16_For_2_Conditional_2_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r6);
      const category_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteCategory(category_r7.id));
    });
    \u0275\u0275element(14, "i", 49);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("background-color", category_r7.color);
    \u0275\u0275advance();
    \u0275\u0275classMap(category_r7.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(category_r7.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("ID: ", category_r7.id, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(category_r7.workflowType ? 8 : 9);
  }
}
function CategoryListComponent_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275template(1, CategoryListComponent_Conditional_16_For_2_Conditional_1_Template, 18, 3, "div", 31)(2, CategoryListComponent_Conditional_16_For_2_Conditional_2_Template, 15, 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.editingId === category_r7.id ? 1 : 2);
  }
}
function CategoryListComponent_Conditional_16_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30);
    \u0275\u0275element(1, "i", 50);
    \u0275\u0275elementStart(2, "p");
    \u0275\u0275text(3, "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E1B\u0E31\u0E0D\u0E2B\u0E32");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 51);
    \u0275\u0275listener("click", function CategoryListComponent_Conditional_16_ForEmpty_3_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.showAddForm = true);
    });
    \u0275\u0275element(5, "i", 52);
    \u0275\u0275text(6, " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E41\u0E23\u0E01 ");
    \u0275\u0275elementEnd()();
  }
}
function CategoryListComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, CategoryListComponent_Conditional_16_For_2_Template, 3, 1, "div", 29, _forTrack0, false, CategoryListComponent_Conditional_16_ForEmpty_3_Template, 7, 0, "div", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.categories());
  }
}
var CategoryListComponent = class _CategoryListComponent {
  categoryService = inject(CategoryService);
  workflowTypeService = inject(WorkflowTypeService);
  notificationService = inject(NotificationService);
  workflowTypes = signal([]);
  categories = signal([]);
  isLoading = signal(true);
  isSaving = signal(false);
  showAddForm = false;
  newCategory = { name: "", color: "#0d6efd", icon: "bi-tag" };
  editingId = null;
  editingCategory = { name: "", color: "", icon: "" };
  ngOnInit() {
    this.loadCategories();
    this.loadWorkflowTypes();
  }
  loadWorkflowTypes() {
    this.workflowTypeService.getAll().subscribe({
      next: (types) => this.workflowTypes.set(types)
    });
  }
  loadCategories() {
    this.isLoading.set(true);
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories.set(categories);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E44\u0E14\u0E49");
      }
    });
  }
  addCategory() {
    if (!this.newCategory.name.trim()) {
      this.notificationService.warning("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E0A\u0E37\u0E48\u0E2D\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
      return;
    }
    this.isSaving.set(true);
    this.categoryService.createCategory(this.newCategory).subscribe({
      next: (category) => {
        this.categories.update((cats) => [...cats, category]);
        this.cancelAdd();
        this.isSaving.set(false);
        this.notificationService.success("\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.isSaving.set(false);
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E44\u0E14\u0E49");
      }
    });
  }
  cancelAdd() {
    this.showAddForm = false;
    this.newCategory = { name: "", color: "#0d6efd", icon: "bi-tag" };
  }
  getWorkflowTypeName(cat) {
    if (cat.workflowType)
      return cat.workflowType.code;
    return "WO";
  }
  startEdit(category) {
    this.editingId = category.id;
    this.editingCategory = __spreadValues({}, category);
  }
  cancelEdit() {
    this.editingId = null;
    this.editingCategory = { name: "", color: "", icon: "" };
  }
  saveEdit() {
    if (!this.editingId)
      return;
    this.categoryService.updateCategory(this.editingId, this.editingCategory).subscribe({
      next: (updated) => {
        this.categories.update((cats) => cats.map((c) => c.id === this.editingId ? updated : c));
        this.cancelEdit();
        this.notificationService.success("\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E2D\u0E31\u0E1E\u0E40\u0E14\u0E15\u0E44\u0E14\u0E49");
      }
    });
  }
  deleteCategory(id) {
    if (!confirm("\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E25\u0E1A\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E19\u0E35\u0E49?"))
      return;
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.categories.update((cats) => cats.filter((c) => c.id !== id));
        this.notificationService.success("\u0E25\u0E1A\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
      },
      error: () => {
        this.notificationService.error("\u0E44\u0E21\u0E48\u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E25\u0E1A\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E44\u0E14\u0E49");
      }
    });
  }
  static \u0275fac = function CategoryListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoryListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryListComponent, selectors: [["app-category-list"]], decls: 17, vars: 2, consts: [[1, "page-container"], [1, "page-header"], [1, "page-title"], [1, "title-icon"], [1, "bi", "bi-tags-fill"], [1, "btn-add", 3, "click"], [1, "bi", "bi-plus-lg"], [1, "form-card"], [1, "category-grid"], [1, "form-card-header"], [1, "bi", "bi-plus-circle", "me-2"], [1, "btn-close-form", 3, "click"], [1, "bi", "bi-x-lg"], [1, "form-card-body"], [1, "form-grid"], [1, "form-group", "form-group-lg"], ["type", "text", "placeholder", "\u0E40\u0E0A\u0E48\u0E19 IT, \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23, \u0E2D\u0E32\u0E04\u0E32\u0E23", 3, "ngModelChange", "ngModel"], [1, "form-group"], [1, "color-input"], ["type", "color", 3, "ngModelChange", "ngModel"], [1, "color-code"], ["type", "text", "placeholder", "bi-pc-display", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], [3, "ngValue"], [1, "form-actions"], [1, "btn-save", 3, "click", "disabled"], [1, "spinner-border", "spinner-border-sm", "me-2"], [1, "bi", "bi-check-lg", "me-1"], [1, "btn-cancel", 3, "click"], [1, "category-card"], [1, "empty-state"], [1, "edit-form"], ["type", "text", 3, "ngModelChange", "ngModel"], [1, "edit-actions"], [1, "btn-save-sm", 3, "click"], [1, "bi", "bi-check"], [1, "btn-cancel-sm", 3, "click"], [1, "bi", "bi-x"], [1, "category-icon"], [1, "bi"], [1, "category-info"], [1, "category-meta"], [1, "category-id"], [1, "workflow-badge"], ["data-wf", "WO", 1, "workflow-badge"], [1, "category-actions"], [1, "btn-edit", 3, "click"], [1, "bi", "bi-pencil"], [1, "btn-delete", 3, "click"], [1, "bi", "bi-trash"], [1, "bi", "bi-tags"], [1, "btn-add-sm", 3, "click"], [1, "bi", "bi-plus-lg", "me-1"]], template: function CategoryListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div")(6, "h1");
      \u0275\u0275text(7, "\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E1B\u0E31\u0E0D\u0E2B\u0E32");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48\u0E02\u0E2D\u0E07 Ticket");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(10, "button", 5);
      \u0275\u0275listener("click", function CategoryListComponent_Template_button_click_10_listener() {
        return ctx.showAddForm = true;
      });
      \u0275\u0275element(11, "i", 6);
      \u0275\u0275elementStart(12, "span");
      \u0275\u0275text(13, "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(14, CategoryListComponent_Conditional_14_Template, 39, 8, "div", 7)(15, CategoryListComponent_Conditional_15_Template, 1, 0, "app-loading-spinner")(16, CategoryListComponent_Conditional_16_Template, 4, 1, "div", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275conditional(ctx.showAddForm ? 14 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 15 : 16);
    }
  }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, LoadingSpinnerComponent], styles: ['\n\n.page-container[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.btn-add[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-add[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);\n}\n.form-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.form-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.form-card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.btn-close-form[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: none;\n  color: #64748b;\n  cursor: pointer;\n  border-radius: 6px;\n}\n.btn-close-form[_ngcontent-%COMP%]:hover {\n  background: #e2e8f0;\n}\n.form-card-body[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.color-input[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.color-input[_ngcontent-%COMP%]   input[type=color][_ngcontent-%COMP%] {\n  width: 50px;\n  height: 40px;\n  padding: 0;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.color-code[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  font-family: monospace;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n}\n.btn-save[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-save[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n}\n.btn-cancel[_ngcontent-%COMP%] {\n  padding: 0.625rem 1.25rem;\n  background: #f1f5f9;\n  color: #64748b;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.category-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 1rem;\n}\n.category-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s;\n}\n.category-card[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.category-icon[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.category-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.category-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  color: #1e293b;\n}\n.category-meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.category-id[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.workflow-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  padding: 0.125rem 0.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n}\n.workflow-badge[data-wf=WO][_ngcontent-%COMP%] {\n  background: rgba(79, 70, 229, 0.1);\n  color: #4f46e5;\n}\n.workflow-badge[data-wf=WR][_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.category-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.btn-edit[_ngcontent-%COMP%], \n.btn-delete[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-edit[_ngcontent-%COMP%] {\n  color: #4f46e5;\n}\n.btn-edit[_ngcontent-%COMP%]:hover {\n  background: #4f46e5;\n  color: #fff;\n  border-color: #4f46e5;\n}\n.btn-delete[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n.btn-delete[_ngcontent-%COMP%]:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n.edit-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  width: 100%;\n}\n.edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 100px;\n}\n.edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  margin-bottom: 0.25rem;\n}\n.edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  font-size: 0.9rem;\n}\n.edit-form[_ngcontent-%COMP%]   input[type=color][_ngcontent-%COMP%] {\n  width: 100%;\n  height: 36px;\n  padding: 0;\n}\n.edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n  align-items: flex-end;\n}\n.btn-save-sm[_ngcontent-%COMP%], \n.btn-cancel-sm[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.btn-save-sm[_ngcontent-%COMP%] {\n  background: #10b981;\n  color: #fff;\n}\n.btn-cancel-sm[_ngcontent-%COMP%] {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.empty-state[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.btn-add-sm[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n@media (max-width: 768px) {\n  .page-container[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .btn-add[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .category-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .edit-form[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .edit-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%] {\n    min-width: 100%;\n  }\n}\n/*# sourceMappingURL=category-list.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryListComponent, [{
    type: Component,
    args: [{ selector: "app-category-list", standalone: true, imports: [FormsModule, LoadingSpinnerComponent], template: `
    <div class="page-container">
      <!-- Header -->
      <div class="page-header">
        <div class="page-title">
          <div class="title-icon">
            <i class="bi bi-tags-fill"></i>
          </div>
          <div>
            <h1>\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E1B\u0E31\u0E0D\u0E2B\u0E32</h1>
            <p>\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48\u0E02\u0E2D\u0E07 Ticket</p>
          </div>
        </div>
        <button class="btn-add" (click)="showAddForm = true">
          <i class="bi bi-plus-lg"></i>
          <span>\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</span>
        </button>
      </div>

      <!-- Add Form -->
      @if (showAddForm) {
        <div class="form-card">
          <div class="form-card-header">
            <h3>
              <i class="bi bi-plus-circle me-2"></i>
              \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E43\u0E2B\u0E21\u0E48
            </h3>
            <button class="btn-close-form" (click)="cancelAdd()">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="form-card-body">
            <div class="form-grid">
              <div class="form-group form-group-lg">
                <label>\u0E0A\u0E37\u0E48\u0E2D\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17</label>
                <input 
                  type="text" 
                  [(ngModel)]="newCategory.name"
                  placeholder="\u0E40\u0E0A\u0E48\u0E19 IT, \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23, \u0E2D\u0E32\u0E04\u0E32\u0E23"
                >
              </div>
              <div class="form-group">
                <label>\u0E2A\u0E35</label>
                <div class="color-input">
                  <input 
                    type="color" 
                    [(ngModel)]="newCategory.color"
                  >
                  <span class="color-code">{{ newCategory.color }}</span>
                </div>
              </div>
              <div class="form-group">
                <label>Icon</label>
                <input 
                  type="text" 
                  [(ngModel)]="newCategory.icon"
                  placeholder="bi-pc-display"
                >
              </div>
              <div class="form-group">
                <label>\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17 Workflow</label>
                <select [(ngModel)]="newCategory.workflowTypeId">
                  <option [ngValue]="undefined">-- \u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38 (WO) --</option>
                  @for (wf of workflowTypes(); track wf.id) {
                    <option [ngValue]="wf.id">{{ wf.code }} - {{ wf.name }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-save" (click)="addCategory()" [disabled]="isSaving()">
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
        <!-- Category Grid -->
        <div class="category-grid">
          @for (category of categories(); track category.id) {
            <div class="category-card">
              @if (editingId === category.id) {
                <!-- Edit Mode -->
                <div class="edit-form">
                  <div class="form-group">
                    <label>\u0E0A\u0E37\u0E48\u0E2D</label>
                    <input 
                      type="text" 
                      [(ngModel)]="editingCategory.name"
                    >
                  </div>
                  <div class="form-group">
                    <label>\u0E2A\u0E35</label>
                    <input 
                      type="color" 
                      [(ngModel)]="editingCategory.color"
                    >
                  </div>
                  <div class="form-group">
                    <label>Icon</label>
                    <input 
                      type="text" 
                      [(ngModel)]="editingCategory.icon"
                    >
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
                <div class="category-icon" [style.background-color]="category.color">
                  <i class="bi" [class]="category.icon"></i>
                </div>
                <div class="category-info">
                  <h4>{{ category.name }}</h4>
                  <div class="category-meta">
                    <span class="category-id">ID: {{ category.id }}</span>
                    @if (category.workflowType) {
                      <span class="workflow-badge" [attr.data-wf]="category.workflowType.code">
                        {{ category.workflowType.code }}
                      </span>
                    } @else {
                      <span class="workflow-badge" data-wf="WO">WO</span>
                    }
                  </div>
                </div>
                <div class="category-actions">
                  <button class="btn-edit" (click)="startEdit(category)">
                    <i class="bi bi-pencil"></i>
                  </button>
                  <button class="btn-delete" (click)="deleteCategory(category.id)">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              }
            </div>
          } @empty {
            <div class="empty-state">
              <i class="bi bi-tags"></i>
              <p>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E1B\u0E31\u0E0D\u0E2B\u0E32</p>
              <button class="btn-add-sm" (click)="showAddForm = true">
                <i class="bi bi-plus-lg me-1"></i>
                \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E41\u0E23\u0E01
              </button>
            </div>
          }
        </div>
      }
    </div>
  `, styles: ['/* angular:styles/component:scss;a0983914ab9cce4be32327915f5eff0cf5fbad73bdb1ac35a79b7645b98bcb95;E:/program/New folder/ticket-system/frontend/src/app/features/admin/category-list/category-list.component.ts */\n.page-container {\n  padding: 1.5rem;\n}\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 1.5rem;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.page-title {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n.title-icon {\n  width: 50px;\n  height: 50px;\n  background:\n    linear-gradient(\n      135deg,\n      #f59e0b,\n      #d97706);\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n}\n.page-title h1 {\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin: 0;\n  color: #1e293b;\n}\n.page-title p {\n  margin: 0;\n  color: #64748b;\n  font-size: 0.9rem;\n}\n.btn-add {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 10px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-add:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);\n}\n.form-card {\n  background: #fff;\n  border-radius: 12px;\n  margin-bottom: 1.5rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  overflow: hidden;\n}\n.form-card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 1.25rem;\n  background: #f8fafc;\n  border-bottom: 1px solid #e2e8f0;\n}\n.form-card-header h3 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n}\n.btn-close-form {\n  width: 32px;\n  height: 32px;\n  border: none;\n  background: none;\n  color: #64748b;\n  cursor: pointer;\n  border-radius: 6px;\n}\n.btn-close-form:hover {\n  background: #e2e8f0;\n}\n.form-card-body {\n  padding: 1.25rem;\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr;\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.form-group label {\n  display: block;\n  font-size: 0.8rem;\n  color: #64748b;\n  margin-bottom: 0.5rem;\n  font-weight: 500;\n}\n.form-group input {\n  width: 100%;\n  padding: 0.625rem 1rem;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n}\n.color-input {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.color-input input[type=color] {\n  width: 50px;\n  height: 40px;\n  padding: 0;\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.color-code {\n  font-size: 0.85rem;\n  color: #64748b;\n  font-family: monospace;\n}\n.form-actions {\n  display: flex;\n  gap: 0.75rem;\n  justify-content: flex-end;\n}\n.btn-save {\n  display: flex;\n  align-items: center;\n  padding: 0.625rem 1.25rem;\n  background:\n    linear-gradient(\n      135deg,\n      #10b981,\n      #059669);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.btn-save:disabled {\n  opacity: 0.7;\n}\n.btn-cancel {\n  padding: 0.625rem 1.25rem;\n  background: #f1f5f9;\n  color: #64748b;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n.category-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 1rem;\n}\n.category-card {\n  background: #fff;\n  border-radius: 12px;\n  padding: 1.25rem;\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  transition: all 0.2s;\n}\n.category-card:hover {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n}\n.category-icon {\n  width: 50px;\n  height: 50px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: #fff;\n  font-size: 1.5rem;\n  flex-shrink: 0;\n}\n.category-info {\n  flex: 1;\n}\n.category-info h4 {\n  margin: 0;\n  font-size: 1rem;\n  font-weight: 500;\n  color: #1e293b;\n}\n.category-meta {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.category-id {\n  font-size: 0.8rem;\n  color: #94a3b8;\n}\n.workflow-badge {\n  font-size: 0.7rem;\n  padding: 0.125rem 0.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n}\n.workflow-badge[data-wf=WO] {\n  background: rgba(79, 70, 229, 0.1);\n  color: #4f46e5;\n}\n.workflow-badge[data-wf=WR] {\n  background: rgba(245, 158, 11, 0.1);\n  color: #d97706;\n}\n.category-actions {\n  display: flex;\n  gap: 0.5rem;\n}\n.btn-edit,\n.btn-delete {\n  width: 36px;\n  height: 36px;\n  border: 1px solid #e2e8f0;\n  background: #fff;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n.btn-edit {\n  color: #4f46e5;\n}\n.btn-edit:hover {\n  background: #4f46e5;\n  color: #fff;\n  border-color: #4f46e5;\n}\n.btn-delete {\n  color: #ef4444;\n}\n.btn-delete:hover {\n  background: #ef4444;\n  color: #fff;\n  border-color: #ef4444;\n}\n.edit-form {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n  width: 100%;\n}\n.edit-form .form-group {\n  flex: 1;\n  min-width: 100px;\n}\n.edit-form .form-group label {\n  font-size: 0.7rem;\n  margin-bottom: 0.25rem;\n}\n.edit-form .form-group input {\n  padding: 0.5rem 0.75rem;\n  font-size: 0.9rem;\n}\n.edit-form input[type=color] {\n  width: 100%;\n  height: 36px;\n  padding: 0;\n}\n.edit-actions {\n  display: flex;\n  gap: 0.5rem;\n  align-items: flex-end;\n}\n.btn-save-sm,\n.btn-cancel-sm {\n  width: 36px;\n  height: 36px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n}\n.btn-save-sm {\n  background: #10b981;\n  color: #fff;\n}\n.btn-cancel-sm {\n  background: #f1f5f9;\n  color: #64748b;\n}\n.empty-state {\n  grid-column: 1/-1;\n  background: #fff;\n  border-radius: 12px;\n  padding: 3rem;\n  text-align: center;\n  color: #94a3b8;\n}\n.empty-state i {\n  font-size: 3rem;\n  margin-bottom: 1rem;\n}\n.btn-add-sm {\n  margin-top: 1rem;\n  padding: 0.5rem 1rem;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #818cf8);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-family: "Kanit", sans-serif;\n  cursor: pointer;\n}\n@media (max-width: 768px) {\n  .page-container {\n    padding: 1rem;\n  }\n  .form-grid {\n    grid-template-columns: 1fr;\n  }\n  .btn-add span {\n    display: none;\n  }\n  .category-grid {\n    grid-template-columns: 1fr;\n  }\n  .edit-form {\n    flex-direction: column;\n  }\n  .edit-form .form-group {\n    min-width: 100%;\n  }\n}\n/*# sourceMappingURL=category-list.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryListComponent, { className: "CategoryListComponent", filePath: "src/app/features/admin/category-list/category-list.component.ts", lineNumber: 580 });
})();
export {
  CategoryListComponent
};
//# sourceMappingURL=chunk-5R4FSLXN.js.map
