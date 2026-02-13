import {
  HttpClient,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/services/category.service.ts
var CategoryService = class _CategoryService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/categories`;
  getCategories() {
    return this.http.get(this.apiUrl).pipe(map((res) => res.data || res));
  }
  getCategory(id) {
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((res) => res.data || res));
  }
  createCategory(data) {
    return this.http.post(this.apiUrl, data).pipe(map((res) => res.data || res));
  }
  updateCategory(id, data) {
    return this.http.patch(`${this.apiUrl}/${id}`, data).pipe(map((res) => res.data || res));
  }
  deleteCategory(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static \u0275fac = function CategoryService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoryService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CategoryService, factory: _CategoryService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  CategoryService
};
//# sourceMappingURL=chunk-UTZYDVRP.js.map
