import {
  Injectable,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-UK5ABDNE.js";

// src/app/core/services/notification.service.ts
var NotificationService = class _NotificationService {
  _toasts = signal([]);
  nextId = 1;
  toasts = this._toasts.asReadonly();
  success(message, duration = 3e3) {
    this.show(message, "success", duration);
  }
  error(message, duration = 5e3) {
    this.show(message, "error", duration);
  }
  warning(message, duration = 4e3) {
    this.show(message, "warning", duration);
  }
  info(message, duration = 3e3) {
    this.show(message, "info", duration);
  }
  show(message, type, duration) {
    const id = this.nextId++;
    const toast = { id, message, type, duration };
    this._toasts.update((toasts) => [...toasts, toast]);
    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }
  remove(id) {
    this._toasts.update((toasts) => toasts.filter((t) => t.id !== id));
  }
  clear() {
    this._toasts.set([]);
  }
  static \u0275fac = function NotificationService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificationService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  NotificationService
};
//# sourceMappingURL=chunk-B64ZSIGR.js.map
