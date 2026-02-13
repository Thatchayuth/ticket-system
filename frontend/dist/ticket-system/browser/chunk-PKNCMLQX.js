import {
  Component,
  HttpClient,
  HttpParams,
  Injectable,
  NgClass,
  Pipe,
  environment,
  inject,
  input,
  map,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefinePipe,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/services/ticket.service.ts
var TicketService = class _TicketService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/tickets`;
  getTickets(filter) {
    let params = new HttpParams();
    if (filter) {
      if (filter.status)
        params = params.set("status", filter.status);
      if (filter.workflowCode)
        params = params.set("workflowCode", filter.workflowCode);
      if (filter.approvalStatus)
        params = params.set("approvalStatus", filter.approvalStatus);
      if (filter.categoryId)
        params = params.set("categoryId", filter.categoryId.toString());
      if (filter.assignedTo)
        params = params.set("assignedTo", filter.assignedTo.toString());
      if (filter.departmentId)
        params = params.set("departmentId", filter.departmentId.toString());
      if (filter.search)
        params = params.set("search", filter.search);
      if (filter.page)
        params = params.set("page", filter.page.toString());
      if (filter.limit)
        params = params.set("limit", filter.limit.toString());
    }
    return this.http.get(this.apiUrl, { params }).pipe(map((res) => ({
      data: res.data,
      total: res.pagination?.total || 0,
      page: res.pagination?.page || 1,
      limit: res.pagination?.limit || 10
    })));
  }
  getTicket(id) {
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((res) => res.data || res));
  }
  getStats() {
    return this.http.get(`${this.apiUrl}/stats`).pipe(map((res) => res.data || res));
  }
  getPendingApprovals(departmentId) {
    let params = new HttpParams();
    if (departmentId)
      params = params.set("departmentId", departmentId.toString());
    return this.http.get(`${this.apiUrl}/pending-approvals`, { params }).pipe(map((res) => res.data || []));
  }
  updateTicket(id, data) {
    return this.http.patch(`${this.apiUrl}/${id}`, data).pipe(map((res) => res.data || res));
  }
  assignTicket(id, assignedTo) {
    return this.http.patch(`${this.apiUrl}/${id}/assign`, { assignedTo }).pipe(map((res) => res.data || res));
  }
  updateStatus(id, status) {
    return this.http.patch(`${this.apiUrl}/${id}/status`, { status }).pipe(map((res) => res.data || res));
  }
  approveTicket(id, note) {
    return this.http.patch(`${this.apiUrl}/${id}/approve`, { note }).pipe(map((res) => res.data || res));
  }
  rejectTicket(id, reason) {
    return this.http.patch(`${this.apiUrl}/${id}/reject`, { reason }).pipe(map((res) => res.data || res));
  }
  changeWorkflow(id, workflowCode) {
    return this.http.patch(`${this.apiUrl}/${id}/workflow`, { workflowCode }).pipe(map((res) => res.data || res));
  }
  cancelTicket(id) {
    return this.updateStatus(id, "cancel");
  }
  static \u0275fac = function TicketService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TicketService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TicketService, factory: _TicketService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TicketService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/shared/components/status-badge/status-badge.component.ts
var StatusBadgeComponent = class _StatusBadgeComponent {
  status = input.required();
  statusClass() {
    const statusMap = {
      "new": "bg-info",
      "pending_approval": "bg-warning text-dark",
      "approved": "bg-success",
      "in_progress": "bg-primary",
      "done": "bg-success",
      "cancel": "bg-secondary"
    };
    return statusMap[this.status()] || "bg-secondary";
  }
  statusText() {
    const textMap = {
      "new": "\u0E43\u0E2B\u0E21\u0E48",
      "pending_approval": "\u0E23\u0E2D\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34",
      "approved": "\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E41\u0E25\u0E49\u0E27",
      "in_progress": "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23",
      "done": "\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19",
      "cancel": "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01"
    };
    return textMap[this.status()] || this.status();
  }
  static \u0275fac = function StatusBadgeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StatusBadgeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatusBadgeComponent, selectors: [["app-status-badge"]], inputs: { status: [1, "status"] }, decls: 2, vars: 2, consts: [[1, "badge", 3, "ngClass"]], template: function StatusBadgeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "span", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("ngClass", ctx.statusClass());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.statusText(), " ");
    }
  }, dependencies: [NgClass], styles: ["\n\n.badge[_ngcontent-%COMP%] {\n  font-size: 0.85em;\n}\n/*# sourceMappingURL=status-badge.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StatusBadgeComponent, [{
    type: Component,
    args: [{ selector: "app-status-badge", standalone: true, imports: [NgClass], template: `
    <span class="badge" [ngClass]="statusClass()">
      {{ statusText() }}
    </span>
  `, styles: ["/* angular:styles/component:scss;4fb762290bdb95866ade638cb9d948aeed8f597ad5fa9d3717b0b4db96376f79;E:/program/New folder/ticket-system/frontend/src/app/shared/components/status-badge/status-badge.component.ts */\n.badge {\n  font-size: 0.85em;\n}\n/*# sourceMappingURL=status-badge.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatusBadgeComponent, { className: "StatusBadgeComponent", filePath: "src/app/shared/components/status-badge/status-badge.component.ts", lineNumber: 17 });
})();

// src/app/shared/components/category-badge/category-badge.component.ts
var CategoryBadgeComponent = class _CategoryBadgeComponent {
  category = input.required();
  categoryClass() {
    const name = this.category().name?.toLowerCase() || "";
    if (name.includes("it"))
      return "bg-primary";
    if (name.includes("\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23") || name.includes("machine"))
      return "bg-warning text-dark";
    if (name.includes("\u0E2D\u0E32\u0E04\u0E32\u0E23") || name.includes("building"))
      return "bg-success";
    return "bg-secondary";
  }
  iconClass() {
    const name = this.category().name?.toLowerCase() || "";
    if (name.includes("it"))
      return "bi-pc-display";
    if (name.includes("\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E31\u0E01\u0E23") || name.includes("machine"))
      return "bi-gear";
    if (name.includes("\u0E2D\u0E32\u0E04\u0E32\u0E23") || name.includes("building"))
      return "bi-building";
    return "bi-tag";
  }
  categoryName() {
    return this.category().name || "\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38";
  }
  static \u0275fac = function CategoryBadgeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoryBadgeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoryBadgeComponent, selectors: [["app-category-badge"]], inputs: { category: [1, "category"] }, decls: 3, vars: 3, consts: [[1, "badge", 3, "ngClass"], [1, "bi", 3, "ngClass"]], template: function CategoryBadgeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "span", 0);
      \u0275\u0275element(1, "i", 1);
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("ngClass", ctx.categoryClass());
      \u0275\u0275advance();
      \u0275\u0275property("ngClass", ctx.iconClass());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.categoryName(), " ");
    }
  }, dependencies: [NgClass], styles: ["\n\n.badge[_ngcontent-%COMP%] {\n  font-size: 0.85em;\n}\n.badge[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  margin-right: 4px;\n}\n/*# sourceMappingURL=category-badge.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryBadgeComponent, [{
    type: Component,
    args: [{ selector: "app-category-badge", standalone: true, imports: [NgClass], template: `
    <span class="badge" [ngClass]="categoryClass()">
      <i class="bi" [ngClass]="iconClass()"></i>
      {{ categoryName() }}
    </span>
  `, styles: ["/* angular:styles/component:scss;58fb603b6e4b5c44224909900624b97311438f0fc181601e04e464226746f21d;E:/program/New folder/ticket-system/frontend/src/app/shared/components/category-badge/category-badge.component.ts */\n.badge {\n  font-size: 0.85em;\n}\n.badge i {\n  margin-right: 4px;\n}\n/*# sourceMappingURL=category-badge.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoryBadgeComponent, { className: "CategoryBadgeComponent", filePath: "src/app/shared/components/category-badge/category-badge.component.ts", lineNumber: 19 });
})();

// src/app/shared/pipes/thai-date.pipe.ts
var ThaiDatePipe = class _ThaiDatePipe {
  thaiMonths = [
    "\u0E21.\u0E04.",
    "\u0E01.\u0E1E.",
    "\u0E21\u0E35.\u0E04.",
    "\u0E40\u0E21.\u0E22.",
    "\u0E1E.\u0E04.",
    "\u0E21\u0E34.\u0E22.",
    "\u0E01.\u0E04.",
    "\u0E2A.\u0E04.",
    "\u0E01.\u0E22.",
    "\u0E15.\u0E04.",
    "\u0E1E.\u0E22.",
    "\u0E18.\u0E04."
  ];
  transform(value, format = "short") {
    if (!value)
      return "-";
    const date = new Date(value);
    if (isNaN(date.getTime()))
      return "-";
    const day = date.getDate();
    const month = this.thaiMonths[date.getMonth()];
    const year = date.getFullYear() + 543;
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    switch (format) {
      case "long":
        return `${day} ${month} ${year} ${hours}:${minutes} \u0E19.`;
      case "time":
        return `${hours}:${minutes} \u0E19.`;
      case "short":
      default:
        return `${day} ${month} ${year}`;
    }
  }
  static \u0275fac = function ThaiDatePipe_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThaiDatePipe)();
  };
  static \u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "thaiDate", type: _ThaiDatePipe, pure: true });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThaiDatePipe, [{
    type: Pipe,
    args: [{
      name: "thaiDate",
      standalone: true
    }]
  }], null, null);
})();

export {
  TicketService,
  StatusBadgeComponent,
  CategoryBadgeComponent,
  ThaiDatePipe
};
//# sourceMappingURL=chunk-PKNCMLQX.js.map
