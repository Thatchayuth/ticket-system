import {
  Router
} from "./chunk-IZ7Q3XDG.js";
import {
  HttpClient,
  Injectable,
  catchError,
  computed,
  environment,
  inject,
  map,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-UK5ABDNE.js";

// src/app/core/services/auth.service.ts
var AuthService = class _AuthService {
  http = inject(HttpClient);
  router = inject(Router);
  apiUrl = `${environment.apiUrl}/auth`;
  // Signals for reactive state
  _currentUser = signal(null);
  _isLoading = signal(false);
  currentUser = this._currentUser.asReadonly();
  isLoading = this._isLoading.asReadonly();
  isAuthenticated = computed(() => !!this._currentUser());
  constructor() {
    this.loadUserFromStorage();
  }
  login(credentials) {
    this._isLoading.set(true);
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(map((response) => response.data), tap((data) => {
      this.setToken(data.accessToken);
      this._currentUser.set(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      this._isLoading.set(false);
    }), catchError((error) => {
      this._isLoading.set(false);
      throw error;
    }));
  }
  logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    this._currentUser.set(null);
    this.router.navigate(["/login"]);
  }
  getToken() {
    return localStorage.getItem("access_token");
  }
  setToken(token) {
    localStorage.setItem("access_token", token);
  }
  loadUserFromStorage() {
    const userJson = localStorage.getItem("user");
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this._currentUser.set(user);
      } catch {
        this.logout();
      }
    }
  }
  refreshToken() {
    return this.http.post(`${this.apiUrl}/refresh`, {}).pipe(tap((response) => this.setToken(response.access_token)));
  }
  loginWithLine(lineUserId, displayName, pictureUrl) {
    this._isLoading.set(true);
    return this.http.post(`${this.apiUrl}/line-login`, {
      lineUserId,
      displayName,
      pictureUrl
    }).pipe(map((response) => response.data), tap((data) => {
      this.setToken(data.accessToken);
      this._currentUser.set(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      this._isLoading.set(false);
    }), catchError((error) => {
      this._isLoading.set(false);
      throw error;
    }));
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-EFM2YNA2.js.map
