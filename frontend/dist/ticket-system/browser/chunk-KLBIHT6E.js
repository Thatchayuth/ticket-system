import {
  AuthService
} from "./chunk-EFM2YNA2.js";
import {
  Router
} from "./chunk-IZ7Q3XDG.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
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
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-UK5ABDNE.js";

// src/app/features/auth/login/login.component.ts
function LoginComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage(), " ");
  }
}
function LoginComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 32);
    \u0275\u0275text(1, " \u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A... ");
  }
}
function LoginComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 33);
    \u0275\u0275text(1, " \u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A ");
  }
}
var LoginComponent = class _LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);
  notificationService = inject(NotificationService);
  email = "";
  password = "";
  showPassword = signal(false);
  isLoading = signal(false);
  errorMessage = signal("");
  onSubmit() {
    if (!this.email || !this.password) {
      this.errorMessage.set("\u0E01\u0E23\u0E38\u0E13\u0E32\u0E01\u0E23\u0E2D\u0E01\u0E2D\u0E35\u0E40\u0E21\u0E25\u0E41\u0E25\u0E30\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19");
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set("");
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.notificationService.success("\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08");
        this.router.navigate(["/admin"]);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(error.error?.message || "\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08 \u0E01\u0E23\u0E38\u0E13\u0E32\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E2D\u0E35\u0E40\u0E21\u0E25\u0E41\u0E25\u0E30\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19");
      }
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 54, vars: 10, consts: [[1, "login-wrapper"], [1, "login-left"], [1, "brand-section"], [1, "brand-icon"], [1, "bi", "bi-ticket-detailed"], [1, "brand-title"], [1, "brand-subtitle"], [1, "features"], [1, "feature-item"], [1, "bi", "bi-lightning-charge"], [1, "bi", "bi-graph-up"], [1, "bi", "bi-chat-dots"], [1, "login-right"], [1, "login-card"], [1, "login-header"], [1, "login-form", 3, "ngSubmit"], [1, "form-group"], ["for", "email", 1, "form-label"], [1, "bi", "bi-envelope", "me-2"], ["type", "email", "id", "email", "name", "email", "placeholder", "yourname@company.com", "required", "", "autocomplete", "email", 1, "form-control", "form-control-lg", 3, "ngModelChange", "ngModel"], ["for", "password", 1, "form-label"], [1, "bi", "bi-lock", "me-2"], [1, "password-input"], ["id", "password", "name", "password", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", "required", "", "autocomplete", "current-password", 1, "form-control", "form-control-lg", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 1, "password-toggle", 3, "click"], [1, "bi"], [1, "error-alert"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", "w-100", "login-btn", 3, "disabled"], [1, "line-info"], [1, "bi", "bi-line", "me-2"], [1, "login-footer"], [1, "bi", "bi-exclamation-triangle", "me-2"], [1, "spinner-border", "spinner-border-sm", "me-2"], [1, "bi", "bi-box-arrow-in-right", "me-2"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "i", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 5);
      \u0275\u0275text(6, "Ticket System");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 6);
      \u0275\u0275text(8, "\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E41\u0E25\u0E30\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E07\u0E32\u0E19\u0E0B\u0E48\u0E2D\u0E21");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "div", 7)(10, "div", 8);
      \u0275\u0275element(11, "i", 9);
      \u0275\u0275elementStart(12, "span");
      \u0275\u0275text(13, "\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 8);
      \u0275\u0275element(15, "i", 10);
      \u0275\u0275elementStart(16, "span");
      \u0275\u0275text(17, "\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2A\u0E16\u0E32\u0E19\u0E30 Real-time");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 8);
      \u0275\u0275element(19, "i", 11);
      \u0275\u0275elementStart(20, "span");
      \u0275\u0275text(21, "\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A LINE Bot");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(22, "div", 12)(23, "div", 13)(24, "div", 14)(25, "h2");
      \u0275\u0275text(26, "\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "p");
      \u0275\u0275text(28, "\u0E22\u0E34\u0E19\u0E14\u0E35\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "form", 15);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_29_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(30, "div", 16)(31, "label", 17);
      \u0275\u0275element(32, "i", 18);
      \u0275\u0275text(33, "\u0E2D\u0E35\u0E40\u0E21\u0E25 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "input", 19);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_34_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 16)(36, "label", 20);
      \u0275\u0275element(37, "i", 21);
      \u0275\u0275text(38, "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "div", 22)(40, "input", 23);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_40_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "button", 24);
      \u0275\u0275listener("click", function LoginComponent_Template_button_click_41_listener() {
        return ctx.showPassword.set(!ctx.showPassword());
      });
      \u0275\u0275element(42, "i", 25);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(43, LoginComponent_Conditional_43_Template, 3, 1, "div", 26);
      \u0275\u0275elementStart(44, "button", 27);
      \u0275\u0275template(45, LoginComponent_Conditional_45_Template, 2, 0)(46, LoginComponent_Conditional_46_Template, 2, 0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "div", 28);
      \u0275\u0275element(48, "i", 29);
      \u0275\u0275elementStart(49, "span");
      \u0275\u0275text(50, "\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 LINE \u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E01\u0E14\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E08\u0E32\u0E01\u0E41\u0E0A\u0E17 LINE \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E23\u0E30\u0E1A\u0E1A\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "div", 30)(52, "p");
      \u0275\u0275text(53, "\xA9 2026 Ticket System. All rights reserved.");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(34);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(6);
      \u0275\u0275property("type", ctx.showPassword() ? "text" : "password");
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("bi-eye", !ctx.showPassword())("bi-eye-slash", ctx.showPassword());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.errorMessage() ? 43 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isLoading() ? 45 : 46);
    }
  }, dependencies: [FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm], styles: ['\n\n.login-wrapper[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n}\n.login-left[_ngcontent-%COMP%] {\n  flex: 1;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5 0%,\n      #0891b2 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n  position: relative;\n  overflow: hidden;\n}\n.login-left[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 100%;\n  height: 100%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.1) 0%,\n      transparent 70%);\n}\n.login-left[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  bottom: -50%;\n  left: -50%;\n  width: 100%;\n  height: 100%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.05) 0%,\n      transparent 70%);\n}\n.brand-section[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  color: #fff;\n  text-align: center;\n  max-width: 400px;\n}\n.brand-icon[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1.5rem;\n  font-size: 3rem;\n  backdrop-filter: blur(10px);\n}\n.brand-title[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  font-weight: 600;\n  margin-bottom: 0.5rem;\n}\n.brand-subtitle[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  opacity: 0.9;\n  margin-bottom: 3rem;\n}\n.features[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.feature-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: rgba(255, 255, 255, 0.1);\n  padding: 1rem 1.5rem;\n  border-radius: 12px;\n  backdrop-filter: blur(10px);\n}\n.feature-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n.login-right[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n  background: #f8fafc;\n}\n.login-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 420px;\n  background: #fff;\n  border-radius: 20px;\n  padding: 2.5rem;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);\n}\n.login-header[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.login-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 600;\n  color: #1e293b;\n  margin-bottom: 0.5rem;\n}\n.login-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #64748b;\n  margin: 0;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.form-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-weight: 500;\n  color: #374151;\n  margin-bottom: 0.5rem;\n}\n.form-control[_ngcontent-%COMP%] {\n  font-family: "Kanit", sans-serif;\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.875rem 1rem;\n  transition: all 0.2s ease;\n}\n.form-control[_ngcontent-%COMP%]:focus {\n  border-color: #4f46e5;\n  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);\n}\n.form-control[_ngcontent-%COMP%]::placeholder {\n  color: #94a3b8;\n}\n.password-input[_ngcontent-%COMP%] {\n  position: relative;\n}\n.password-input[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] {\n  padding-right: 50px;\n}\n.password-toggle[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #64748b;\n  cursor: pointer;\n  font-size: 1.1rem;\n}\n.password-toggle[_ngcontent-%COMP%]:hover {\n  color: #4f46e5;\n}\n.error-alert[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #dc2626;\n  padding: 0.875rem 1rem;\n  border-radius: 10px;\n  margin-bottom: 1.5rem;\n  font-size: 0.9rem;\n  display: flex;\n  align-items: center;\n}\n.login-btn[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  padding: 0.875rem 1.5rem;\n  border-radius: 12px;\n  font-weight: 500;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #3730a3);\n  border: none;\n  transition: all 0.2s ease;\n}\n.login-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(79, 70, 229, 0.3);\n}\n.login-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n}\n.line-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  border-radius: 10px;\n  padding: 0.75rem 1rem;\n  margin-top: 1.5rem;\n  font-size: 0.85rem;\n  color: #166534;\n}\n.line-info[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: #00B900;\n}\n.login-footer[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 2rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #e2e8f0;\n}\n.login-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.8rem;\n  margin: 0;\n}\n@media (max-width: 992px) {\n  .login-left[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .login-right[_ngcontent-%COMP%] {\n    background:\n      linear-gradient(\n        135deg,\n        #4f46e5 0%,\n        #0891b2 100%);\n    padding: 1.5rem;\n  }\n  .login-card[_ngcontent-%COMP%] {\n    padding: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .login-right[_ngcontent-%COMP%] {\n    padding: 1rem;\n  }\n  .login-card[_ngcontent-%COMP%] {\n    padding: 1.5rem;\n    border-radius: 16px;\n  }\n  .login-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [FormsModule], template: `
    <div class="login-wrapper">
      <div class="login-left">
        <div class="brand-section">
          <div class="brand-icon">
            <i class="bi bi-ticket-detailed"></i>
          </div>
          <h1 class="brand-title">Ticket System</h1>
          <p class="brand-subtitle">\u0E23\u0E30\u0E1A\u0E1A\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E41\u0E25\u0E30\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E07\u0E32\u0E19\u0E0B\u0E48\u0E2D\u0E21</p>
          
          <div class="features">
            <div class="feature-item">
              <i class="bi bi-lightning-charge"></i>
              <span>\u0E41\u0E08\u0E49\u0E07\u0E1B\u0E31\u0E0D\u0E2B\u0E32\u0E44\u0E14\u0E49\u0E17\u0E31\u0E19\u0E17\u0E35</span>
            </div>
            <div class="feature-item">
              <i class="bi bi-graph-up"></i>
              <span>\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E2A\u0E16\u0E32\u0E19\u0E30 Real-time</span>
            </div>
            <div class="feature-item">
              <i class="bi bi-chat-dots"></i>
              <span>\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A LINE Bot</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="login-right">
        <div class="login-card">
          <div class="login-header">
            <h2>\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A</h2>
            <p>\u0E22\u0E34\u0E19\u0E14\u0E35\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32</p>
          </div>

          <form (ngSubmit)="onSubmit()" class="login-form">
            <div class="form-group">
              <label for="email" class="form-label">
                <i class="bi bi-envelope me-2"></i>\u0E2D\u0E35\u0E40\u0E21\u0E25
              </label>
              <input 
                type="email" 
                class="form-control form-control-lg" 
                id="email"
                [(ngModel)]="email"
                name="email"
                placeholder="yourname@company.com"
                required
                autocomplete="email"
              >
            </div>

            <div class="form-group">
              <label for="password" class="form-label">
                <i class="bi bi-lock me-2"></i>\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19
              </label>
              <div class="password-input">
                <input 
                  [type]="showPassword() ? 'text' : 'password'" 
                  class="form-control form-control-lg" 
                  id="password"
                  [(ngModel)]="password"
                  name="password"
                  placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                  required
                  autocomplete="current-password"
                >
                <button 
                  type="button" 
                  class="password-toggle"
                  (click)="showPassword.set(!showPassword())"
                >
                  <i class="bi" [class.bi-eye]="!showPassword()" [class.bi-eye-slash]="showPassword()"></i>
                </button>
              </div>
            </div>

            @if (errorMessage()) {
              <div class="error-alert">
                <i class="bi bi-exclamation-triangle me-2"></i>
                {{ errorMessage() }}
              </div>
            }

            <button 
              type="submit" 
              class="btn btn-primary btn-lg w-100 login-btn"
              [disabled]="isLoading()"
            >
              @if (isLoading()) {
                <span class="spinner-border spinner-border-sm me-2"></span>
                \u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A...
              } @else {
                <i class="bi bi-box-arrow-in-right me-2"></i>
                \u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A
              }
            </button>
          </form>
          
          <div class="line-info">
            <i class="bi bi-line me-2"></i>
            <span>\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49 LINE \u0E2A\u0E32\u0E21\u0E32\u0E23\u0E16\u0E01\u0E14\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E08\u0E32\u0E01\u0E41\u0E0A\u0E17 LINE \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E23\u0E30\u0E1A\u0E1A\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22</span>
          </div>
          
          <div class="login-footer">
            <p>\xA9 2026 Ticket System. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  `, styles: ['/* angular:styles/component:scss;6f48601c59368ded8707d733281652ec953ee6c9ec10b4b6229575351ee3a319;E:/program/New folder/ticket-system/frontend/src/app/features/auth/login/login.component.ts */\n.login-wrapper {\n  min-height: 100vh;\n  display: flex;\n}\n.login-left {\n  flex: 1;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5 0%,\n      #0891b2 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n  position: relative;\n  overflow: hidden;\n}\n.login-left::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  right: -50%;\n  width: 100%;\n  height: 100%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.1) 0%,\n      transparent 70%);\n}\n.login-left::after {\n  content: "";\n  position: absolute;\n  bottom: -50%;\n  left: -50%;\n  width: 100%;\n  height: 100%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.05) 0%,\n      transparent 70%);\n}\n.brand-section {\n  position: relative;\n  z-index: 1;\n  color: #fff;\n  text-align: center;\n  max-width: 400px;\n}\n.brand-icon {\n  width: 100px;\n  height: 100px;\n  background: rgba(255, 255, 255, 0.2);\n  border-radius: 24px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1.5rem;\n  font-size: 3rem;\n  backdrop-filter: blur(10px);\n}\n.brand-title {\n  font-size: 2.5rem;\n  font-weight: 600;\n  margin-bottom: 0.5rem;\n}\n.brand-subtitle {\n  font-size: 1.1rem;\n  opacity: 0.9;\n  margin-bottom: 3rem;\n}\n.features {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.feature-item {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  background: rgba(255, 255, 255, 0.1);\n  padding: 1rem 1.5rem;\n  border-radius: 12px;\n  backdrop-filter: blur(10px);\n}\n.feature-item i {\n  font-size: 1.5rem;\n}\n.login-right {\n  flex: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem;\n  background: #f8fafc;\n}\n.login-card {\n  width: 100%;\n  max-width: 420px;\n  background: #fff;\n  border-radius: 20px;\n  padding: 2.5rem;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);\n}\n.login-header {\n  text-align: center;\n  margin-bottom: 2rem;\n}\n.login-header h2 {\n  font-size: 1.75rem;\n  font-weight: 600;\n  color: #1e293b;\n  margin-bottom: 0.5rem;\n}\n.login-header p {\n  color: #64748b;\n  margin: 0;\n}\n.form-group {\n  margin-bottom: 1.5rem;\n}\n.form-label {\n  display: flex;\n  align-items: center;\n  font-weight: 500;\n  color: #374151;\n  margin-bottom: 0.5rem;\n}\n.form-control {\n  font-family: "Kanit", sans-serif;\n  border: 2px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 0.875rem 1rem;\n  transition: all 0.2s ease;\n}\n.form-control:focus {\n  border-color: #4f46e5;\n  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);\n}\n.form-control::placeholder {\n  color: #94a3b8;\n}\n.password-input {\n  position: relative;\n}\n.password-input .form-control {\n  padding-right: 50px;\n}\n.password-toggle {\n  position: absolute;\n  right: 1rem;\n  top: 50%;\n  transform: translateY(-50%);\n  background: none;\n  border: none;\n  color: #64748b;\n  cursor: pointer;\n  font-size: 1.1rem;\n}\n.password-toggle:hover {\n  color: #4f46e5;\n}\n.error-alert {\n  background: #fef2f2;\n  color: #dc2626;\n  padding: 0.875rem 1rem;\n  border-radius: 10px;\n  margin-bottom: 1.5rem;\n  font-size: 0.9rem;\n  display: flex;\n  align-items: center;\n}\n.login-btn {\n  font-size: 1rem;\n  padding: 0.875rem 1.5rem;\n  border-radius: 12px;\n  font-weight: 500;\n  background:\n    linear-gradient(\n      135deg,\n      #4f46e5,\n      #3730a3);\n  border: none;\n  transition: all 0.2s ease;\n}\n.login-btn:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(79, 70, 229, 0.3);\n}\n.login-btn:disabled {\n  opacity: 0.7;\n}\n.line-info {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  border-radius: 10px;\n  padding: 0.75rem 1rem;\n  margin-top: 1.5rem;\n  font-size: 0.85rem;\n  color: #166534;\n}\n.line-info i {\n  font-size: 1.2rem;\n  color: #00B900;\n}\n.login-footer {\n  text-align: center;\n  margin-top: 2rem;\n  padding-top: 1.5rem;\n  border-top: 1px solid #e2e8f0;\n}\n.login-footer p {\n  color: #94a3b8;\n  font-size: 0.8rem;\n  margin: 0;\n}\n@media (max-width: 992px) {\n  .login-left {\n    display: none;\n  }\n  .login-right {\n    background:\n      linear-gradient(\n        135deg,\n        #4f46e5 0%,\n        #0891b2 100%);\n    padding: 1.5rem;\n  }\n  .login-card {\n    padding: 2rem;\n  }\n}\n@media (max-width: 480px) {\n  .login-right {\n    padding: 1rem;\n  }\n  .login-card {\n    padding: 1.5rem;\n    border-radius: 16px;\n  }\n  .login-header h2 {\n    font-size: 1.5rem;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/features/auth/login/login.component.ts", lineNumber: 392 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-KLBIHT6E.js.map
