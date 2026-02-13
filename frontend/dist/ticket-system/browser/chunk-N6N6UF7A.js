import {
  HttpClient,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/services/department.service.ts
var DepartmentService = class _DepartmentService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/departments`;
  getAll(includeInactive = false) {
    const params = includeInactive ? { includeInactive: "true" } : {};
    return this.http.get(this.apiUrl, { params }).pipe(map((res) => res.data || []));
  }
  getOne(id) {
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((res) => res.data));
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
  static \u0275fac = function DepartmentService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DepartmentService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DepartmentService, factory: _DepartmentService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DepartmentService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  DepartmentService
};
//# sourceMappingURL=chunk-N6N6UF7A.js.map
