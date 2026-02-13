import {
  HttpClient,
  Injectable,
  environment,
  inject,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-UK5ABDNE.js";

// src/app/features/admin/services/user.service.ts
var UserService = class _UserService {
  http = inject(HttpClient);
  apiUrl = `${environment.apiUrl}/users`;
  getUsers() {
    return this.http.get(this.apiUrl).pipe(map((res) => res.data || res));
  }
  getTechnicians() {
    return this.http.get(`${this.apiUrl}/technicians`).pipe(map((res) => res.data || res));
  }
  getUser(id) {
    return this.http.get(`${this.apiUrl}/${id}`).pipe(map((res) => res.data || res));
  }
  createUser(data) {
    return this.http.post(this.apiUrl, data).pipe(map((res) => res.data || res));
  }
  updateUser(id, data) {
    return this.http.patch(`${this.apiUrl}/${id}`, data).pipe(map((res) => res.data || res));
  }
  deleteUser(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  static \u0275fac = function UserService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  UserService
};
//# sourceMappingURL=chunk-R76K4DD5.js.map
